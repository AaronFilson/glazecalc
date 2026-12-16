// npm run test:e2e:linux [-- playwright args]
//
// Runs the browser tests on Linux in Docker, as CI does, on the working tree as
// it is now, uncommitted changes and new files included (ignored files are left
// out), and it can run beside another run, from this checkout or another. On
// Windows it goes through WSL (GLAZECALC_WSL_DISTRO picks a distribution other
// than the default one), which needs Docker running inside it; on Linux and
// macOS it runs Docker directly. What failed is copied to test-results-linux/.
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'glazecalc-linux-'));

// The working tree as a tar, through a temporary index so what is staged is left alone. git archive leaves a
// submodule's files out (only its pointer goes in), so each library (lib/core, lib/catalog) gets a tar of its
// own working tree, the same way, beside it: test-e2e-linux.sh unpacks every submodule-*.tar there too.
const archive = (cwd, name, prefix) => {
  const git = (gitArgs) =>
    execFileSync('git', gitArgs, {
      cwd,
      encoding: 'utf8',
      env: { ...process.env, GIT_INDEX_FILE: path.join(work, `${name}.index`) }
    }).trim();
  git(['read-tree', 'HEAD']);
  git(['add', '--all']);
  const file = path.join(work, `${name}.tar`);
  git(['archive', '--format=tar', ...(prefix ? [`--prefix=${prefix}/`] : []), '-o', file, git(['write-tree'])]);
  return file;
};
const tar = archive(root, 'source');
for (const dir of ['lib/core', 'lib/catalog']) {
  if (!fs.existsSync(path.join(root, dir, '.git'))) continue; // not checked out: the server says what to run
  archive(path.join(root, dir), `submodule-${path.basename(dir)}`, dir);
}

const script = path.join(root, 'scripts', 'test-e2e-linux.sh');
const results = path.join(root, 'test-results-linux');
// C:\Users\me\... is /mnt/c/Users/me/... inside WSL.
const inWsl = (file) => '/mnt/' + file[0].toLowerCase() + file.slice(2).replace(/\\/g, '/');
const distro = process.env.GLAZECALC_WSL_DISTRO;
const [command, commandArgs] =
  process.platform === 'win32'
    ? ['wsl', [...(distro ? ['-d', distro] : []), '--', 'bash', inWsl(script), inWsl(tar), inWsl(results), ...args]]
    : ['bash', [script, tar, results, ...args]];

// E2E_* variables reach the tests (WSLENV carries them into WSL).
const env = {
  ...process.env,
  WSLENV: [
    process.env.WSLENV,
    'E2E_WORKERS',
    'E2E_BLOB',
    'E2E_BLOB_NAME',
    'E2E_PRERENDER',
    'E2E_PREBUILT_DIST',
    'E2E_BUILD'
  ]
    .filter(Boolean)
    .join(':')
};
const run = spawnSync(command, commandArgs, { stdio: 'inherit', env });
fs.rmSync(work, { recursive: true, force: true });
if (run.error) {
  console.error(`Could not start ${command}: ${run.error.message}`);
  process.exit(1);
}
process.exit(run.status ?? 1);
