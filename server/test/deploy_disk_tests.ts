import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { expect } from './support/app.ts';

// Safeguards that keep Docker images, exited containers and systemd journals
// from filling the 30 GB root disk on the instance (deploy/deploy.sh,
// deploy/staging.sh, deploy/backup.sh, deploy/journald/glazecalc.conf).
const ROOT = path.join(import.meta.dirname, '..', '..');
const DEPLOY = path.join(ROOT, 'deploy');

const findBash = (): string | null => {
  const candidates =
    process.platform === 'win32'
      ? ['C:\\Program Files\\Git\\bin\\bash.exe', 'C:\\Program Files\\Git\\usr\\bin\\bash.exe', 'bash']
      : ['bash'];
  for (const bin of candidates) {
    const res = spawnSync(bin, ['--version'], { stdio: 'ignore' });
    if (res.status === 0) return bin;
  }
  return null;
};

describe('disk safety on the instance', () => {
  const bash = findBash();

  it('keeps every shell script syntactically valid bash', function () {
    if (!bash) this.skip();
    const scripts = [
      ...fs
        .readdirSync(DEPLOY)
        .filter((f) => f.endsWith('.sh'))
        .map((f) => path.join(DEPLOY, f)),
      ...fs
        .readdirSync(path.join(DEPLOY, 'aws'))
        .filter((f) => f.endsWith('.sh'))
        .map((f) => path.join(DEPLOY, 'aws', f)),
      ...fs
        .readdirSync(path.join(ROOT, 'scripts'))
        .filter((f) => f.endsWith('.sh'))
        .map((f) => path.join(ROOT, 'scripts', f)),
      path.join(ROOT, '.github', 'scripts', 'ssm-run.sh')
    ];
    for (const script of scripts) {
      const check = spawnSync(bash, ['-n', script], { encoding: 'utf8' });
      expect(check.status, `${path.basename(script)}: ${check.stderr}`).to.equal(0);
    }
  });

  it('caps the systemd journal by size as well as age', () => {
    const conf = fs.readFileSync(path.join(DEPLOY, 'journald', 'glazecalc.conf'), 'utf8');
    const match = /^SystemMaxUse=(\d+)M$/m.exec(conf);
    expect(match, 'journald config sets SystemMaxUse in MB').to.not.equal(null);
    expect(Number(match![1])).to.be.at.most(500);
  });

  it('prunes before pulling, enforces a free-space floor, and cleans failed pulls in deploy.sh', () => {
    const deploy = fs.readFileSync(path.join(DEPLOY, 'deploy.sh'), 'utf8');
    const pullAt = deploy.indexOf('docker pull --quiet "$image:$tag"');
    expect(pullAt).to.be.greaterThan(0);

    const beforePull = deploy.slice(0, pullAt);
    expect(beforePull).to.include('docker container prune -f');
    expect(beforePull).to.include("docker image prune -af --filter 'label!=com.glazecalcapp.staging'");
    expect(beforePull).to.include('GLAZECALC_MIN_FREE_MB:-4096');

    // Failed pulls are removed in put_back_tag when the deploy aborts.
    const trapBlock = deploy.slice(deploy.indexOf('put_back_tag()'), pullAt);
    expect(trapBlock).to.include('docker image rm -f "$pulled_image"');
  });

  it('gives staging a stricter free-space floor than production, keeps one staging image, and cleans failed pulls', () => {
    const deploy = fs.readFileSync(path.join(DEPLOY, 'deploy.sh'), 'utf8');
    const staging = fs.readFileSync(path.join(DEPLOY, 'staging.sh'), 'utf8');

    const prodFloor = Number(/GLAZECALC_MIN_FREE_MB:-(\d+)/.exec(deploy)?.[1]);
    const stagingFloor = Number(/GLAZECALC_STAGING_MIN_FREE_MB:-(\d+)/.exec(staging)?.[1]);
    expect(prodFloor).to.be.at.least(4096);
    expect(stagingFloor).to.be.greaterThan(prodFloor);

    const pullAt = staging.indexOf('docker pull --quiet "$image:$tag"');
    expect(pullAt).to.be.greaterThan(0);
    expect(staging.slice(0, pullAt)).to.include('docker container prune -f');

    // Failed staging deploys remove the newly pulled image on exit, and stop removes local staging images.
    expect(staging).to.include('docker image rm -f "$image:$tag"');
    // Only a staging-<sha> one: a sha-<sha> image is production's build (the Deploy staging workflow stages
    // master's published image), which production may be running.
    const exitBlock = staging.slice(
      staging.indexOf('cleanup_on_exit() {'),
      staging.indexOf('trap cleanup_on_exit EXIT')
    );
    expect(exitBlock).to.include('[[ "${tag:-}" == staging-* ]]');
    expect(exitBlock).to.include('docker image rm -f "$image:$tag"');
    const stopBlock = staging.slice(staging.indexOf('  stop)'), staging.indexOf('  reset-db)'));
    expect(stopBlock).to.include('xargs -r docker image rm');

    // Steady-state cleanup keeps only $image:$tag, not two copies.
    const endBlock = staging.slice(staging.lastIndexOf('# Older staging images'));
    expect(endBlock).to.include('grep -vxF -e "$image:$tag"');
    expect(endBlock).to.not.include('-e "$image:${previous');
  });

  it('prunes old containers and images during nightly backups and checks /var/tmp space first', () => {
    const backup = fs.readFileSync(path.join(DEPLOY, 'backup.sh'), 'utf8');
    const dumpAt = backup.indexOf('as_app mongodump');
    expect(dumpAt).to.be.greaterThan(0);
    const beforeDump = backup.slice(0, dumpAt);
    expect(beforeDump).to.include("docker container prune -f --filter 'until=24h'");
    expect(beforeDump).to.include("docker image prune -af --filter 'until=24h'");
    expect(beforeDump).to.include('df -Pm /var/tmp');
  });

  it('aborts deploy.sh before docker pull when free disk space is below the floor', function () {
    if (!bash || process.platform === 'win32') this.skip();
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'deploy-disk-'));
    try {
      const bin = path.join(tmp, 'bin');
      const opt = path.join(tmp, 'opt', 'glazecalc');
      fs.mkdirSync(bin, { recursive: true });
      fs.mkdirSync(opt, { recursive: true });
      const logFile = path.join(tmp, 'calls.log');

      // Stub df reporting only 512 MB free, and stub docker recording every call.
      fs.writeFileSync(
        path.join(bin, 'df'),
        '#!/usr/bin/env bash\necho "Filesystem 1048576-blocks Used Available Capacity Mounted on"\necho "/dev/nvme0n1p1 30000 29488 512 99% /"\n',
        { mode: 0o755 }
      );
      fs.writeFileSync(path.join(bin, 'docker'), `#!/usr/bin/env bash\necho "docker $*" >> "${logFile}"\nexit 0\n`, {
        mode: 0o755
      });
      fs.writeFileSync(path.join(bin, 'flock'), '#!/usr/bin/env bash\nexit 0\n', { mode: 0o755 });

      let script = fs.readFileSync(path.join(DEPLOY, 'deploy.sh'), 'utf8');
      script = script
        .replace('dir=/opt/glazecalc', `dir="${opt}"`)
        .replace('/run/glazecalc-prod.lock', path.join(tmp, 'prod.lock'));
      const scriptPath = path.join(opt, 'deploy.sh');
      fs.writeFileSync(scriptPath, script, { mode: 0o755 });

      const sha = '4ca56f14f3aa5a3f7147aa4128637e8fe4e77529';
      const run = spawnSync(bash, [scriptPath, `sha-${sha}`], {
        encoding: 'utf8',
        env: {
          ...process.env,
          PATH: `${bin}:${process.env.PATH}`,
          GLAZECALC_DOCKER_LOCK: path.join(tmp, 'docker.lock')
        }
      });
      expect(run.status).to.equal(1);
      expect(run.stderr).to.include('Only 512 MB free on /');
      const calls = fs.readFileSync(logFile, 'utf8');
      expect(calls).to.include('docker container prune -f');
      expect(calls).to.not.include('docker pull');
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('serializes deploy, backup, restore and mongo-users with flock and syncs systemd units on deploy', () => {
    const deploy = fs.readFileSync(path.join(DEPLOY, 'deploy.sh'), 'utf8');
    const staging = fs.readFileSync(path.join(DEPLOY, 'staging.sh'), 'utf8');
    const backup = fs.readFileSync(path.join(DEPLOY, 'backup.sh'), 'utf8');
    const restore = fs.readFileSync(path.join(DEPLOY, 'restore.sh'), 'utf8');
    const mongoUsers = fs.readFileSync(path.join(DEPLOY, 'mongo-users.sh'), 'utf8');

    expect(deploy).to.include('/run/glazecalc-prod.lock');
    expect(deploy.slice(0, deploy.indexOf('docker pull --quiet "$image:$tag"'))).to.include(
      '/run/glazecalc-docker.lock'
    );
    expect(staging).to.include('/run/glazecalc-staging.lock');
    expect(staging.slice(0, staging.indexOf('docker pull --quiet "$image:$tag"'))).to.include(
      '/run/glazecalc-docker.lock'
    );
    expect(deploy).to.include('systemctl daemon-reload');
    expect(deploy).to.include('glazecalc-watchdog.timer');
    expect(deploy).to.not.include('staging.tag');
    expect(backup).to.include('/run/glazecalc-backup.lock');
    expect(restore).to.include('/run/glazecalc-prod.lock');
    expect(restore).to.include('/run/glazecalc-backup.lock');
    expect(mongoUsers).to.include('/run/glazecalc-prod.lock');
  });

  it('runs production mongosh healthchecks every 5 minutes after fast startup and keeps mongo digests in step', () => {
    const prodCompose = fs.readFileSync(path.join(DEPLOY, 'compose.prod.yaml'), 'utf8');
    expect(prodCompose).to.include('interval: 5m');
    expect(prodCompose).to.include('start_interval: 2s');
    expect(prodCompose).to.include('oom_score_adj: -300');
    expect(prodCompose).to.include('GLIBC_TUNABLES: glibc.pthread.rseq=1');

    const digestOf = (rel: string): string[] => {
      const text = fs.readFileSync(path.join(ROOT, rel), 'utf8');
      return [...text.matchAll(/mongo:9\.0@sha256:[0-9a-f]{64}/g)].map((m) => m[0]);
    };
    const [expected] = digestOf('compose.yaml');
    expect(expected, 'compose.yaml pins mongo:9.0 by digest').to.be.a('string');
    expect(digestOf('deploy/compose.prod.yaml')).to.eql([expected]);
    expect(digestOf('scripts/test-e2e-linux.sh')).to.eql([expected]);
    expect(digestOf('.github/workflows/ci.yml')).to.eql([expected, expected]);
  });
});
