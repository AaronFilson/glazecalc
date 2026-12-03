// The pages the build rendered ahead of time (scripts/prerender.mjs), read from
// disk for each reply, as index.html is. Stored gzipped (<key>.gz) on disk so
// 22,000+ pages occupy ~400 MB in the image rather than >4 GB uncompressed;
// read when asked for, the kernel keeps the compressed files in use in its file
// cache and gives that memory back when it is needed. Plain <key> files are
// also read as a fallback for tests and fixtures.
// They are in their own folder, outside the client's, so express.static never
// sends one without its head and nonce.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import { gunzip as gunzipCb } from 'node:zlib';

const gunzip = promisify(gunzipCb);

/**
 * One page as text, by its path from the folder with slashes (de/guides/firing.html, from
 * prerenderedKey, never a path from the request), or undefined where there is none.
 */
export async function readPrerendered(folder: string, key: string): Promise<string | undefined> {
  const base = path.join(folder, ...key.split('/'));
  try {
    const compressed = await readFile(base + '.gz');
    return (await gunzip(compressed)).toString('utf8');
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== 'ENOENT') throw err;
  }
  try {
    return await readFile(base, 'utf8');
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return undefined;
    throw err;
  }
}
