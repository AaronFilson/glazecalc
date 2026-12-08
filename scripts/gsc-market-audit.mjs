// Read-only Google Search Console diagnostic for one or more languages/markets:
//
//   node scripts/gsc-market-audit.mjs --lang ko,zh-Hant --country kor,twn
//   node scripts/gsc-market-audit.mjs --lang de --country deu,aut --inspect /de/,/de/famous-glazes/seger-porcelain
//   node scripts/gsc-market-audit.mjs --lang pt-BR --days 90 --json
//
// Uses local gcloud ADC credentials (`gcloud auth application-default print-access-token`) and
// makes strictly read-only GET/POST calls to searchAnalytics/query and urlInspection/index:inspect.
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const DEFAULT_SITE = 'sc-domain:glazecalcapp.com';
const DEFAULT_ORIGIN = 'https://glazecalcapp.com';

const csv = (value) =>
  (value ?? '')
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);

function parseArgs(argv) {
  const opts = {
    site: DEFAULT_SITE,
    origin: DEFAULT_ORIGIN,
    days: 90,
    langs: [],
    countries: [],
    inspect: [],
    json: false
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--lang' || arg === '--langs') opts.langs.push(...csv(argv[++i]));
    else if (arg === '--country' || arg === '--countries')
      opts.countries.push(...csv(argv[++i]).map((c) => c.toLowerCase()));
    else if (arg === '--inspect') opts.inspect.push(...csv(argv[++i]));
    else if (arg === '--days') opts.days = Math.max(1, Number(argv[++i]) || 90);
    else if (arg === '--site') opts.site = argv[++i] ?? DEFAULT_SITE;
    else if (arg === '--json') opts.json = true;
    else if (arg === '--help' || arg === '-h') opts.help = true;
  }
  return opts;
}

function getAuth() {
  const tryGcloud = (args) => {
    try {
      return execFileSync('gcloud', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
    } catch {
      return '';
    }
  };
  const token =
    tryGcloud(['auth', 'application-default', 'print-access-token']) || tryGcloud(['auth', 'print-access-token']);
  if (!token) {
    throw new Error(
      'No gcloud access token found. Run: gcloud auth application-default login --scopes=https://www.googleapis.com/auth/cloud-platform,https://www.googleapis.com/auth/webmasters.readonly'
    );
  }
  const project = tryGcloud(['config', 'get-value', 'project']);
  return { token, quotaProject: project && project !== '(unset)' ? project : null };
}

function dateRange(days) {
  const end = new Date();
  end.setUTCDate(end.getUTCDate() - 2);
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - days);
  const fmt = (d) => d.toISOString().slice(0, 10);
  return { startDate: fmt(start), endDate: fmt(end) };
}

async function run() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help || (!opts.langs.length && !opts.countries.length && !opts.inspect.length)) {
    console.log(
      'Usage: node scripts/gsc-market-audit.mjs --lang <codes> [--country <iso3s>] [--inspect <paths>] [--days 90] [--json]'
    );
    return;
  }
  const { token, quotaProject } = getAuth();
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...(quotaProject ? { 'x-goog-user-project': quotaProject } : {})
  };
  const encodedSite = encodeURIComponent(opts.site);
  const range = dateRange(opts.days);

  const query = async (body) => {
    const res = await fetch(
      `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodedSite}/searchAnalytics/query`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({ ...range, ...body })
      }
    );
    const data = await res.json();
    if (!res.ok) throw new Error(`GSC query failed (${res.status}): ${JSON.stringify(data)}`);
    return data.rows ?? [];
  };

  const report = { site: opts.site, range, languages: {}, countries: {}, inspections: [] };

  for (const lang of opts.langs) {
    const filter = {
      dimensionFilterGroups: [{ filters: [{ dimension: 'page', operator: 'contains', expression: `/${lang}/` }] }]
    };
    const [pages, queries] = await Promise.all([
      query({ dimensions: ['page'], ...filter, rowLimit: 50 }),
      query({ dimensions: ['query', 'page'], ...filter, rowLimit: 30 })
    ]);
    report.languages[lang] = {
      activePages: pages.length,
      totalClicks: pages.reduce((sum, r) => sum + r.clicks, 0),
      totalImpressions: pages.reduce((sum, r) => sum + r.impressions, 0),
      topPages: pages.slice(0, 10).map((r) => ({
        path: new URL(r.keys[0]).pathname,
        clicks: r.clicks,
        impressions: r.impressions,
        position: Number(r.position.toFixed(1))
      })),
      topQueries: queries.slice(0, 15).map((r) => ({
        query: r.keys[0],
        path: new URL(r.keys[1]).pathname,
        clicks: r.clicks,
        impressions: r.impressions,
        position: Number(r.position.toFixed(1))
      }))
    };
  }

  for (const country of opts.countries) {
    const rows = await query({
      dimensions: ['query', 'page'],
      dimensionFilterGroups: [{ filters: [{ dimension: 'country', operator: 'equals', expression: country }] }],
      rowLimit: 25
    });
    report.countries[country] = rows.map((r) => ({
      query: r.keys[0],
      path: new URL(r.keys[1]).pathname,
      clicks: r.clicks,
      impressions: r.impressions,
      position: Number(r.position.toFixed(1))
    }));
  }

  for (const target of opts.inspect) {
    const inspectionUrl = target.startsWith('http')
      ? target
      : `${opts.origin}${target.startsWith('/') ? '' : '/'}${target}`;
    const res = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
      method: 'POST',
      headers,
      body: JSON.stringify({ inspectionUrl, siteUrl: opts.site })
    });
    const data = await res.json();
    const idx = data?.inspectionResult?.indexStatusResult ?? {};
    report.inspections.push({
      url: inspectionUrl,
      status: res.status,
      verdict: idx.verdict ?? null,
      coverageState: idx.coverageState ?? null,
      lastCrawlTime: idx.lastCrawlTime ?? null
    });
  }

  if (opts.json) {
    console.log(JSON.stringify(report, null, 2));
    return;
  }

  console.log(`GSC Audit: ${opts.site} (${range.startDate} to ${range.endDate})`);
  for (const [lang, data] of Object.entries(report.languages)) {
    console.log(
      `\n=== /${lang}/ (pages=${data.activePages}, clicks=${data.totalClicks}, impr=${data.totalImpressions}) ===`
    );
    for (const p of data.topPages)
      console.log(`  clicks=${p.clicks} impr=${p.impressions} pos=${p.position} ${p.path}`);
    for (const q of data.topQueries)
      console.log(`  query: "${q.query}" (impr=${q.impressions}, clicks=${q.clicks}, pos=${q.position}) -> ${q.path}`);
  }
  for (const [country, rows] of Object.entries(report.countries)) {
    console.log(`\n=== country:${country} (${rows.length} queries) ===`);
    for (const q of rows.slice(0, 15))
      console.log(`  "${q.query}" (impr=${q.impressions}, clicks=${q.clicks}, pos=${q.position}) -> ${q.path}`);
  }
  if (report.inspections.length) {
    console.log('\n=== URL Inspections ===');
    for (const i of report.inspections)
      console.log(`  ${i.url} -> ${i.verdict} | ${i.coverageState} | crawl=${i.lastCrawlTime ?? 'none'}`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  run().catch((err) => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  });
}
