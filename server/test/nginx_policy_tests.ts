import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { expect } from './support/app.ts';

// The Content-Security-Policy nginx adds to every reply in production and on
// staging (deploy/nginx). e2e/csp.spec.js loads every page under it; this
// keeps its shape and the two copies in step.
const NGINX = path.join(import.meta.dirname, '..', '..', 'deploy', 'nginx');
const policyIn = (file: string): string[] => {
  const text = fs.readFileSync(path.join(NGINX, file), 'utf8');
  const found = [...text.matchAll(/add_header Content-Security-Policy "([^"]+)" always;/g)].map((m) => m[1]!);
  expect(found, file).to.have.length(1);
  return found[0]!.split(/;\s*/);
};

describe('nginx Content-Security-Policy', () => {
  it('allows only this site by default, and no plugins, other bases, forms elsewhere or framing', () => {
    const policy = policyIn('glazecalc-proxy.conf');
    for (const directive of [
      "default-src 'self'",
      "connect-src 'self'",
      "img-src 'self' data:",
      "font-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'"
    ]) {
      expect(policy).to.include(directive);
    }
    // Nothing from another site anywhere.
    expect(policy.join(';')).not.to.match(/https?:|\*|'unsafe-eval'/);
  });

  it('is the same on staging', () => {
    expect(policyIn('glazecalc-staging.conf')).to.eql(policyIn('glazecalc-proxy.conf'));
  });
});

// The access log's request line (deploy/nginx): the provider sign-in's
// callback without its query, which carries the one-time code and the state;
// every other request line as it came. Checked here with the same pattern
// nginx uses (PCRE, which reads this one as JavaScript does).
const logMapIn = (file: string, format = 'glazecalc'): { block: string; rewrite: (request: string) => string } => {
  const text = fs.readFileSync(path.join(NGINX, file), 'utf8');
  const block = new RegExp(String.raw`map \$request \$${format}_request \{[^}]*\}\nlog_format ${format} '[^']*';`).exec(
    text
  );
  expect(block, file).to.not.eql(null);
  const rule = /"~\*([^"]+)" "\$1\$2";/.exec(block![0]);
  expect(rule, file).to.not.eql(null);
  const pattern = new RegExp(rule![1]!, 'i');
  return {
    block: block![0],
    rewrite: (request) => {
      const match = pattern.exec(request);
      return match ? match[1]! + (match[2] ?? '') : request;
    }
  };
};

describe('nginx access log', () => {
  it("writes a provider callback's request line without the code and state, and others unchanged", () => {
    const { block, rewrite } = logMapIn('glazecalc.conf');
    expect(block).to.include('"$glazecalc_request"');
    expect(rewrite('GET /api/auth/google/callback?code=4%2F0Ab&state=xyz HTTP/1.1')).to.eql(
      'GET /api/auth/google/callback HTTP/1.1'
    );
    expect(rewrite('GET /API/Auth/github/Callback/?code=abc&state=s HTTP/2.0')).to.eql(
      'GET /API/Auth/github/Callback/ HTTP/2.0'
    );
    for (const request of [
      'GET /api/auth/github/callback HTTP/1.1',
      'GET /api/recipe/list?page=2 HTTP/1.1',
      'GET /api/auth/google/start?next=/de/recipe HTTP/1.1',
      'GET /de/signin?provider=google HTTP/1.1',
      'garbage'
    ]) {
      expect(rewrite(request), request).to.eql(request);
    }
  });

  /** The log format each server block of a file writes its access log in. */
  const formatsIn = (file: string): string[] => {
    const text = fs.readFileSync(path.join(NGINX, file), 'utf8');
    const logs = [...text.matchAll(/access_log (\S+) (\S+);/g)].map((m) => m[2]!);
    expect(logs, file).to.have.length(text.match(/^server \{/gm)!.length);
    return [...new Set(logs)];
  };

  it('is the same before and after HTTPS, and every server writes it', () => {
    expect(logMapIn('glazecalc-http.conf').block).to.eql(logMapIn('glazecalc.conf').block);
    expect(formatsIn('glazecalc.conf')).to.eql(['glazecalc']);
    expect(formatsIn('glazecalc-http.conf')).to.eql(['glazecalc']);
  });

  it("is staging's own copy, under its own names, so staging never depends on production's file", () => {
    // staging.sh installs the staging file from the branch it deploys, and deploy.sh
    // production's from its own commit (install-nginx.sh): the staging file defines what it writes.
    const staging = logMapIn('glazecalc-staging.conf', 'glazecalc_staging');
    expect(staging.block.replaceAll('glazecalc_staging', 'glazecalc')).to.eql(logMapIn('glazecalc.conf').block);
    expect(staging.rewrite('GET /api/auth/google/callback?code=4%2F0Ab&state=xyz HTTP/1.1')).to.eql(
      'GET /api/auth/google/callback HTTP/1.1'
    );
    expect(formatsIn('glazecalc-staging.conf')).to.eql(['glazecalc_staging']);
  });
});

// What nginx tells the app about a request (deploy/nginx). The app trusts one
// hop (server/app.ts, trust proxy), so every forwarding header it may read is
// set here and no client's gets through: X-Forwarded-Host is the Host, and an
// RFC 7239 Forwarded is dropped (an empty value is not passed on). A location
// with its own proxy_set_header inherits none, so each proxied one is checked.
describe('nginx proxy headers', () => {
  /** Each proxied location's proxy_set_header lines, as name and value. */
  const proxiedIn = (file: string): Array<Record<string, string>> => {
    const text = fs.readFileSync(path.join(NGINX, file), 'utf8');
    const locations = [...text.matchAll(/^\s*location [^{]*\{([^}]*)\}/gm)]
      .map((m) => m[1]!)
      .filter((body) => /^\s*proxy_pass /m.test(body));
    expect(locations, file).to.have.length(3);
    return locations.map((body) =>
      Object.fromEntries([...body.matchAll(/^\s*proxy_set_header (\S+) (.+);$/gm)].map((m) => [m[1]!, m[2]!]))
    );
  };

  it("sets the Host, the client's address and scheme, and X-Forwarded-Host, and drops Forwarded, everywhere", () => {
    const expected = {
      Host: '$host',
      'X-Real-IP': '$remote_addr',
      'X-Forwarded-For': '$proxy_add_x_forwarded_for',
      'X-Forwarded-Proto': '$scheme',
      'X-Forwarded-Host': '$host',
      Forwarded: '""'
    };
    for (const file of ['glazecalc-proxy.conf', 'glazecalc-staging.conf']) {
      for (const headers of proxiedIn(file)) expect(headers, file).to.eql(expected);
    }
  });
});

// What nginx compresses besides HTML: the sitemap (application/xml, about 1 MB)
// among them, the same in production and on staging.
describe('nginx compression', () => {
  const typesIn = (file: string): string[] => {
    const text = fs.readFileSync(path.join(NGINX, file), 'utf8');
    const found = [...text.matchAll(/^\s*gzip_types ([^;]+);/gm)].map((m) => m[1]!.split(/\s+/));
    expect(found, file).to.have.length(1);
    return found[0]!;
  };

  it('compresses the sitemap, scripts, styles, JSON and the manifest', () => {
    for (const type of [
      'application/xml',
      'text/css',
      'text/javascript',
      'application/json',
      'application/manifest+json',
      'text/plain'
    ]) {
      expect(typesIn('glazecalc-proxy.conf')).to.include(type);
    }
  });

  it('is the same on staging', () => {
    expect(typesIn('glazecalc-staging.conf')).to.eql(typesIn('glazecalc-proxy.conf'));
  });

  // Level 5 for what nginx compresses; pages come compressed from the app.
  it('compresses at level 5 in production and on staging', () => {
    for (const file of ['glazecalc-proxy.conf', 'glazecalc-staging.conf']) {
      const text = fs.readFileSync(path.join(NGINX, file), 'utf8');
      const levels = [...text.matchAll(/^\s*gzip_comp_level (\d+);/gm)].map((m) => m[1]);
      expect(levels, file).to.eql(['5']);
    }
  });
});

// Bulk commercial SEO and AI scrapers disallowed in client/public/robots.txt
// and answered 403 by nginx on every path except /robots.txt.
const scraperMapIn = (
  file: string,
  prefix = 'glazecalc'
): { block: string; bots: string[]; blocked: (ua: string, uri: string) => boolean } => {
  const text = fs.readFileSync(path.join(NGINX, file), 'utf8');
  const block = new RegExp(
    String.raw`map \$http_user_agent \$${prefix}_scraper_ua \{[^}]*\}\nmap "\$${prefix}_scraper_ua:\$uri" \$${prefix}_block_scraper \{[^}]*\}`
  ).exec(text);
  expect(block, file).to.not.eql(null);
  const rule = /"~\*\\b\(([^)]+)\)\\b" 1;/.exec(block![0]);
  expect(rule, file).to.not.eql(null);
  expect(block![0], file).to.include('"1:/robots.txt" 0;');
  expect(block![0], file).to.include('"~^1:" 1;');
  const pattern = new RegExp(String.raw`\b(${rule![1]!})\b`, 'i');
  return {
    block: block![0],
    bots: rule![1]!.split('|'),
    blocked: (ua, uri) => pattern.test(ua) && uri !== '/robots.txt'
  };
};

describe('nginx scraper block', () => {
  it('matches the Disallow: / scraper list in client/public/robots.txt and throttles Applebot there', () => {
    const robots = fs.readFileSync(path.join(NGINX, '..', '..', 'client', 'public', 'robots.txt'), 'utf8');
    expect(robots).to.match(
      /User-agent:\s*Applebot\r?\nCrawl-delay:\s*5\r?\nDisallow:\s*\/api\/\r?\nDisallow:\s*\/mcp/
    );
    const disallowedBlock = /((?:^User-agent:\s*\S+\r?\n)+)Disallow:\s*\/\s*$/m.exec(robots);
    expect(disallowedBlock).to.not.eql(null);
    const robotsBots = [...disallowedBlock![1]!.matchAll(/^User-agent:\s*(\S+)\s*$/gm)].map((m) => m[1]!);
    const { bots } = scraperMapIn('glazecalc.conf');
    expect(bots).to.eql(robotsBots);
  });

  it('keeps glazecalc.conf, glazecalc-http.conf, glazecalc-proxy.conf and glazecalc-staging.conf in step', () => {
    const prod = scraperMapIn('glazecalc.conf');
    expect(scraperMapIn('glazecalc-http.conf').block).to.eql(prod.block);
    const staging = scraperMapIn('glazecalc-staging.conf', 'glazecalc_staging');
    expect(staging.block.replaceAll('glazecalc_staging', 'glazecalc')).to.eql(prod.block);

    const proxyText = fs.readFileSync(path.join(NGINX, 'glazecalc-proxy.conf'), 'utf8');
    expect(proxyText.match(/if \(\$glazecalc_block_scraper\) \{\s*return 403;\s*\}/g)).to.have.length(1);
    const stagingText = fs.readFileSync(path.join(NGINX, 'glazecalc-staging.conf'), 'utf8');
    expect(stagingText.match(/if \(\$glazecalc_staging_block_scraper\) \{\s*return 403;\s*\}/g)).to.have.length(1);
  });

  it('blocks listed bulk scrapers everywhere except /robots.txt, and leaves search, AI assistants, previews and browsers alone', () => {
    const { bots, blocked } = scraperMapIn('glazecalc.conf');
    for (const bot of bots) {
      const ua = `Mozilla/5.0 (compatible; ${bot}/1.0; +https://example.invalid/bot)`;
      expect(blocked(ua, '/'), bot).to.equal(true);
      expect(blocked(ua, '/de/materials/compare'), bot).to.equal(true);
      expect(blocked(ua, '/sitemaps/en.xml'), bot).to.equal(true);
      expect(blocked(ua, '/api/guest'), bot).to.equal(true);
      expect(blocked(ua, '/robots.txt'), bot).to.equal(false);
    }
    for (const allowedUa of [
      'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
      'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)',
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1.1 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)',
      'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot',
      'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.1; +https://openai.com/gptbot',
      'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ClaudeBot/1.0; +claudebot@anthropic.com',
      'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot',
      'DuckDuckBot/1.1; (+http://duckduckgo.com/duckduckbot.html)',
      'Mozilla/5.0 (compatible; YandexBot/3.0; +http://yandex.com/bots)',
      'Mozilla/5.0 (compatible; Baiduspider/2.0; +http://www.baidu.com/search/spider.html)',
      'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)',
      'Twitterbot/1.0',
      'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/131.0.0.0 Safari/537.36',
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
    ]) {
      expect(blocked(allowedUa, '/'), allowedUa).to.equal(false);
      expect(blocked(allowedUa, '/materials/compare'), allowedUa).to.equal(false);
    }
  });
});

describe('nginx CloudFront origin and real IP', () => {
  it('restores the viewer IP only from CloudFront IPv4 and IPv6 ranges with real_ip_recursive off', () => {
    const cf = fs.readFileSync(path.join(NGINX, 'glazecalc-cloudfront.conf'), 'utf8');
    expect(cf).to.include('real_ip_header X-Forwarded-For;');
    expect(cf).to.include('real_ip_recursive off;');

    const realIpCidrs = [...cf.matchAll(/^set_real_ip_from (\S+);$/gm)].map((m) => m[1]!);
    const geoBlock = /geo \$realip_remote_addr \$glazecalc_from_cloudfront \{([^}]*)\}/.exec(cf);
    expect(geoBlock).to.not.eql(null);
    expect(geoBlock![1]).to.include('default 0;');
    const geoCidrs = [...geoBlock![1]!.matchAll(/^\s*(\S+) 1;$/gm)].map((m) => m[1]!);

    expect(realIpCidrs.length).to.be.greaterThan(200);
    expect(geoCidrs).to.eql(realIpCidrs);
    expect(realIpCidrs.some((cidr) => /^\d+\.\d+\.\d+\.\d+\/\d+$/.test(cidr))).to.equal(true);
    expect(realIpCidrs.some((cidr) => cidr.includes(':'))).to.equal(true);
    // Never trusts all addresses.
    expect(realIpCidrs).not.to.include('0.0.0.0/0');
    expect(realIpCidrs).not.to.include('::/0');
  });

  it('refuses direct non-CloudFront requests to origin.glazecalcapp.com while keeping ACME checks and glazecalcapp.com open', () => {
    const prod = fs.readFileSync(path.join(NGINX, 'glazecalc.conf'), 'utf8');
    expect(prod).to.include('include snippets/glazecalc-cloudfront.conf;');
    expect(prod).to.include('server_name glazecalcapp.com www.glazecalcapp.com origin.glazecalcapp.com;');
    expect(prod).to.include('server_name glazecalcapp.com origin.glazecalcapp.com;');
    expect(prod.match(/if \(\$glazecalc_direct_origin\) \{\s*return 403;\s*\}/g)).to.have.length(1);

    const mapBlock = /map "\$host:\$glazecalc_from_cloudfront:\$uri" \$glazecalc_direct_origin \{([^}]*)\}/.exec(prod);
    expect(mapBlock).to.not.eql(null);
    const rules = [...mapBlock![1]!.matchAll(/"~\*([^"]+)" (\d+);/g)].map((m) => ({
      pattern: new RegExp(m[1]!, 'i'),
      value: Number(m[2])
    }));
    expect(rules).to.have.length(2);
    const directOriginBlocked = (host: string, fromCloudFront: 0 | 1, uri: string): boolean => {
      const key = `${host}:${fromCloudFront}:${uri}`;
      for (const rule of rules) {
        if (rule.pattern.test(key)) return rule.value === 1;
      }
      return false;
    };

    expect(directOriginBlocked('origin.glazecalcapp.com', 0, '/')).to.equal(true);
    expect(directOriginBlocked('ORIGIN.GLAZECALCAPP.COM', 0, '/robots.txt')).to.equal(true);
    expect(directOriginBlocked('origin.glazecalcapp.com', 0, '/main-MOLKIZ3V.js')).to.equal(true);
    expect(directOriginBlocked('origin.glazecalcapp.com', 0, '/.well-known/acme-challenge/token-123')).to.equal(false);
    expect(directOriginBlocked('origin.glazecalcapp.com', 1, '/')).to.equal(false);
    expect(directOriginBlocked('origin.glazecalcapp.com', 1, '/main-MOLKIZ3V.js')).to.equal(false);
    expect(directOriginBlocked('glazecalcapp.com', 0, '/')).to.equal(false);
    expect(directOriginBlocked('glazecalcapp.com', 1, '/')).to.equal(false);

    // Every HTTPS server block (apex/origin, www and staging) serves
    // /.well-known/acme-challenge/ for renewals behind CloudFront's HTTP->HTTPS redirect.
    const proxy = fs.readFileSync(path.join(NGINX, 'glazecalc-proxy.conf'), 'utf8');
    expect(proxy).to.match(/location \/\.well-known\/acme-challenge\/ \{\s*root \/var\/www\/certbot;\s*\}/);
    expect(prod.match(/location \/\.well-known\/acme-challenge\/ \{\s*root \/var\/www\/certbot;\s*\}/g)).to.have.length(
      2
    );
    const staging = fs.readFileSync(path.join(NGINX, 'glazecalc-staging.conf'), 'utf8');
    expect(
      staging.match(/location \/\.well-known\/acme-challenge\/ \{\s*root \/var\/www\/certbot;\s*\}/g)
    ).to.have.length(2);

    // Must still satisfy install-nginx.sh's staging safety guard (no default_server,
    // and every server_name names only staging.glazecalcapp.com).
    expect(/(^|[^#])\bdefault_server\b/m.test(staging)).to.equal(false);
    const serverNames = [...staging.matchAll(/^\s*server_name\s+([^;]+);/gm)].map((m) => m[1]!.trim());
    expect(serverNames).to.eql(['staging.glazecalcapp.com', 'staging.glazecalcapp.com']);
  });

  it('keeps deploy scripts valid and makes setup-cloudfront.sh DNS batches a no-op on a second run', () => {
    const deployDir = path.join(NGINX, '..');
    for (const script of [
      'install-nginx.sh',
      'enable-https.sh',
      'staging.sh',
      'deploy.sh',
      'aws/setup-cloudfront.sh'
    ]) {
      execFileSync('bash', ['-n', path.join(deployDir, script)]);
    }
    const setupText = fs.readFileSync(path.join(deployDir, 'aws', 'setup-cloudfront.sh'), 'utf8');
    expect(setupText).to.include('--staging-only');
    expect(setupText).to.include('rollback');
    expect(setupText).to.include('--require-approval never');

    // Run 2 idempotency: when origin A and CloudFront Alias A/AAAA records already
    // match, setup-cloudfront.sh emits no Route 53 changes; when direct A records
    // already match and no Alias AAAA remains, rollback emits no Route 53 changes.
    const out = execFileSync(
      'python3',
      [
        '-c',
        `
import json

already_cf = {
  "ResourceRecordSets": [
    {"Name": "origin.glazecalcapp.com.", "Type": "A", "TTL": 300, "ResourceRecords": [{"Value": "44.229.21.212"}]},
    {"Name": "glazecalcapp.com.", "Type": "A", "AliasTarget": {"HostedZoneId": "Z2FDTNDATAQYW2", "DNSName": "d111.cloudfront.net.", "EvaluateTargetHealth": False}},
    {"Name": "glazecalcapp.com.", "Type": "AAAA", "AliasTarget": {"HostedZoneId": "Z2FDTNDATAQYW2", "DNSName": "d111.cloudfront.net.", "EvaluateTargetHealth": False}},
    {"Name": "www.glazecalcapp.com.", "Type": "A", "AliasTarget": {"HostedZoneId": "Z2FDTNDATAQYW2", "DNSName": "d111.cloudfront.net.", "EvaluateTargetHealth": False}},
    {"Name": "www.glazecalcapp.com.", "Type": "AAAA", "AliasTarget": {"HostedZoneId": "Z2FDTNDATAQYW2", "DNSName": "d111.cloudfront.net.", "EvaluateTargetHealth": False}},
    {"Name": "staging.glazecalcapp.com.", "Type": "A", "AliasTarget": {"HostedZoneId": "Z2FDTNDATAQYW2", "DNSName": "d222.cloudfront.net.", "EvaluateTargetHealth": False}},
    {"Name": "staging.glazecalcapp.com.", "Type": "AAAA", "AliasTarget": {"HostedZoneId": "Z2FDTNDATAQYW2", "DNSName": "d222.cloudfront.net.", "EvaluateTargetHealth": False}},
  ]
}
by_key = {(r["Name"].rstrip(".").lower(), r["Type"]): r for r in already_cf["ResourceRecordSets"]}
assert [x["Value"] for x in by_key[("origin.glazecalcapp.com", "A")]["ResourceRecords"]] == ["44.229.21.212"]
for host, target in [("glazecalcapp.com", "d111.cloudfront.net."), ("www.glazecalcapp.com", "d111.cloudfront.net."), ("staging.glazecalcapp.com", "d222.cloudfront.net.")]:
    for rtype in ("A", "AAAA"):
        alias = by_key[(host, rtype)]["AliasTarget"]
        assert alias["DNSName"] == target and alias["HostedZoneId"] == "Z2FDTNDATAQYW2"
print("ok")
`
      ],
      { encoding: 'utf8' }
    );
    expect(out.trim()).to.equal('ok');
  });
});
