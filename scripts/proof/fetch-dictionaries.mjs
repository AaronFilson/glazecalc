// Downloads and caches Hunspell .aff / .dic files into gitignored .cache/dictionaries/<code>/.
//
//   node scripts/proof/fetch-dictionaries.mjs [--language de,fr] [--all] [--force]
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
export const REGISTRY_PATH = path.join(import.meta.dirname, 'dictionaries.json');
export const DEFAULT_CACHE_DIR = path.join(ROOT, '.cache', 'dictionaries');

/** Resolve upstream .aff and .dic URLs for a dictionary registry entry. */
export function dictionaryUrls(entry) {
  if (!entry?.hunspell) return null;
  const { source, dict, folder, affUrl, dicUrl } = entry.hunspell;
  if (affUrl && dicUrl) return { affUrl, dicUrl };
  if (source === 'wooorm') {
    const base = `https://raw.githubusercontent.com/wooorm/dictionaries/main/dictionaries/${dict}`;
    return { affUrl: `${base}/index.aff`, dicUrl: `${base}/index.dic` };
  }
  if (source === 'libreoffice') {
    const dir = folder || dict.split('_')[0];
    const base = `https://raw.githubusercontent.com/LibreOffice/dictionaries/master/${dir}`;
    return { affUrl: `${base}/${dict}.aff`, dicUrl: `${base}/${dict}.dic` };
  }
  return null;
}

/** Transcode non-UTF-8 upstream Hunspell files (e.g. ISO8859-1 / ISO8859-2) to UTF-8. */
function normalizeToUtf8(affBuf, dicBuf) {
  const header = affBuf.subarray(0, 4096).toString('latin1');
  const match = header.match(/^\s*SET\s+(\S+)/m);
  const rawSet = match?.[1]?.toUpperCase();
  if (!rawSet || rawSet === 'UTF-8' || rawSet === 'UTF8') {
    return { affBuf, dicBuf };
  }
  const label = rawSet.replace(/^ISO8859-/, 'iso-8859-').toLowerCase();
  try {
    const decoder = new TextDecoder(label);
    const affText = decoder.decode(affBuf).replace(/^(\s*SET\s+)\S+/m, '$1UTF-8');
    const dicText = decoder.decode(dicBuf);
    return { affBuf: Buffer.from(affText, 'utf8'), dicBuf: Buffer.from(dicText, 'utf8') };
  } catch {
    return { affBuf, dicBuf };
  }
}

export function loadRegistry(registryPath = REGISTRY_PATH) {
  return JSON.parse(readFileSync(registryPath, 'utf8')).languages;
}

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');

/** Fetch and cache Hunspell dictionaries for the requested languages. */
export async function fetchDictionaries({
  languages,
  cacheDir = DEFAULT_CACHE_DIR,
  registryPath = REGISTRY_PATH,
  force = false,
  fetcher = fetch
} = {}) {
  const registry = loadRegistry(registryPath);
  const targets = languages?.length
    ? languages
    : Object.keys(registry).filter((code) => registry[code].hunspell !== null);
  mkdirSync(cacheDir, { recursive: true });
  const manifestPath = path.join(cacheDir, 'manifest.json');
  const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};
  const results = [];

  for (const code of targets) {
    const entry = registry[code];
    const urls = dictionaryUrls(entry);
    if (!urls) {
      results.push({ code, status: 'skipped', reason: 'no-hunspell' });
      continue;
    }
    const dir = path.join(cacheDir, code);
    const affPath = path.join(dir, 'index.aff');
    const dicPath = path.join(dir, 'index.dic');
    if (!force && existsSync(affPath) && existsSync(dicPath)) {
      results.push({ code, status: 'cached' });
      continue;
    }
    try {
      const [affRes, dicRes] = await Promise.all([fetcher(urls.affUrl), fetcher(urls.dicUrl)]);
      if (!affRes.ok || !dicRes.ok) {
        results.push({ code, status: 'error', reason: `HTTP ${affRes.status}/${dicRes.status}` });
        continue;
      }
      const [rawAffBuf, rawDicBuf] = [Buffer.from(await affRes.arrayBuffer()), Buffer.from(await dicRes.arrayBuffer())];
      const { affBuf, dicBuf } = normalizeToUtf8(rawAffBuf, rawDicBuf);
      mkdirSync(dir, { recursive: true });
      writeFileSync(affPath, affBuf);
      writeFileSync(dicPath, dicBuf);
      manifest[code] = {
        source: entry.hunspell.source,
        dict: entry.hunspell.dict,
        affSha256: sha256(affBuf),
        dicSha256: sha256(dicBuf),
        fetchedAt: new Date().toISOString()
      };
      results.push({ code, status: 'fetched' });
    } catch (error) {
      results.push({ code, status: 'error', reason: error instanceof Error ? error.message : String(error) });
    }
  }
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  return results;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const args = process.argv.slice(2);
  const force = args.includes('--force');
  const langIdx = args.indexOf('--language');
  const languages = langIdx >= 0 && args[langIdx + 1] ? args[langIdx + 1].split(',').map((s) => s.trim()) : undefined;
  const results = await fetchDictionaries({ languages, force });
  const counts = results.reduce((acc, r) => ({ ...acc, [r.status]: (acc[r.status] ?? 0) + 1 }), {});
  console.log('Dictionary cache summary:', counts);
  for (const r of results.filter((x) => x.status === 'error')) {
    console.error(`  ${r.code}: ${r.reason}`);
  }
}
