// Compressed replies for the app's pages and the sitemap
// (docs/prerender-compression-and-material-pages-plan.md, Part A). Each page
// carries a fresh style nonce, so it is compressed for each reply: brotli at
// quality 5 (2 to 10 ms for a page, about half of what brotli 11 saves over
// gzip 1, which is far too slow per reply), gzip 5 for clients without brotli
// (6 saves under 1% more for 20 to 60% more time),
// and the plain bytes for the rare client that takes neither. nginx sees the
// Content-Encoding and does not compress the reply again.
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import type { Request, Response } from 'express';

export type Encoding = 'br' | 'gzip' | 'identity';

export const BROTLI_QUALITY = 5;
export const GZIP_LEVEL = 5;

// Below this a reply is sent as it is: compressing would save next to nothing.
const SMALL = 1024;

// The encoding to send for an Accept-Encoding header: brotli if the client
// takes it, else gzip, else none. The client's own order is not followed
// (curl and some browsers list gzip first); a q of 0 refuses one, and * stands
// for any not named.
export const chooseEncoding = (header: string | undefined): Encoding => {
  if (!header) return 'identity';
  const q = new Map<string, number>();
  for (const part of header.split(',')) {
    const [name, ...params] = part.trim().toLowerCase().split(';');
    if (!name) continue;
    let weight = 1;
    for (const param of params) {
      const m = /^\s*q\s*=\s*([0-9.]+)\s*$/.exec(param);
      if (m) weight = Number(m[1]);
    }
    q.set(name, Number.isFinite(weight) ? weight : 0);
  }
  const takes = (name: string): boolean => (q.get(name) ?? q.get('*') ?? 0) > 0;
  if (takes('br')) return 'br';
  if (takes('gzip') || takes('x-gzip')) return 'gzip';
  return 'identity';
};

export const compress = (body: Buffer, encoding: Encoding): Buffer => {
  if (encoding === 'br') {
    return zlib.brotliCompressSync(body, {
      params: {
        [zlib.constants.BROTLI_PARAM_QUALITY]: BROTLI_QUALITY,
        [zlib.constants.BROTLI_PARAM_MODE]: zlib.constants.BROTLI_MODE_TEXT,
        [zlib.constants.BROTLI_PARAM_SIZE_HINT]: body.length
      }
    });
  }
  if (encoding === 'gzip') return zlib.gzipSync(body, { level: GZIP_LEVEL });
  return body;
};

export interface Compressed {
  encoding: Encoding;
  body: Buffer;
}

/**
 * Compressed bytes and hash for a static document such as a sitemap, kept without the plain UTF-8 string
 * so all live languages' sitemaps do not sit uncompressed in Node's heap.
 */
export interface PreparedBody {
  readonly size: number;
  readonly hash: string;
  readonly gzip: Buffer;
  br?: Buffer;
}

/**
 * Compresses a static text once for caching and keeps its ETag hash and plain byte length; Brotli is
 * built on demand if `initialEncoding` is not `'br'`.
 */
export const prepareCompressed = (text: string | Buffer, initialEncoding?: Encoding): PreparedBody => {
  const plain = typeof text === 'string' ? Buffer.from(text, 'utf8') : text;
  const hash = crypto.createHash('sha256').update(plain).digest('base64url').slice(0, 27);
  const prepared: PreparedBody = { size: plain.length, hash, gzip: compress(plain, 'gzip') };
  if (initialEncoding === 'br' && plain.length >= SMALL) prepared.br = compress(plain, 'br');
  return prepared;
};

/**
 * Sends a document prepared by `prepareCompressed`, with Vary, Content-Encoding, Content-Length, and
 * ETag/304 handling, decompressing gzip only for rare clients that accept neither Brotli nor gzip.
 */
export const sendPrepared = (req: Request, res: Response, prepared: PreparedBody): void => {
  res.vary('Accept-Encoding');
  const encoding = prepared.size < SMALL ? 'identity' : chooseEncoding(req.get('Accept-Encoding'));
  if (encoding !== 'identity') res.set('Content-Encoding', encoding);
  res.set('ETag', `"${prepared.hash}${encoding === 'identity' ? '' : '-' + encoding}"`);
  if (req.fresh) {
    res.removeHeader('Content-Length');
    res.status(304).end();
    return;
  }
  if (encoding === 'identity') {
    res.set('Content-Length', String(prepared.size));
    if (req.method === 'HEAD') res.end();
    else res.end(zlib.gunzipSync(prepared.gzip));
    return;
  }
  let body: Buffer;
  if (encoding === 'br') {
    prepared.br ??= compress(zlib.gunzipSync(prepared.gzip), 'br');
    body = prepared.br;
  } else {
    body = prepared.gzip;
  }
  res.set('Content-Length', String(body.length));
  if (req.method === 'HEAD') res.end();
  else res.end(body);
};

// Sends a text reply compressed for the client, with Vary, Content-Encoding and
// Content-Length; the status, type and other headers are set by the caller.
// A HEAD gets the same headers and no body. With etag, the reply gets a strong
// ETag (the plain text's hash and the encoding) and a 304 when the client
// already has it; a page with a fresh nonce never would match, so it has none.
// `cached` lets a caller keep the compressed bytes of a text that never changes.
export const sendCompressed = (
  req: Request,
  res: Response,
  text: string | Buffer,
  options: { etag?: boolean; cached?: (encoding: Encoding, make: () => Buffer) => Buffer } = {}
): void => {
  const plain = typeof text === 'string' ? Buffer.from(text, 'utf8') : text;
  res.vary('Accept-Encoding');
  const encoding = plain.length < SMALL ? 'identity' : chooseEncoding(req.get('Accept-Encoding'));
  const make = (): Buffer => compress(plain, encoding);
  const body = options.cached ? options.cached(encoding, make) : make();
  if (encoding !== 'identity') res.set('Content-Encoding', encoding);
  if (options.etag) {
    const hash = crypto.createHash('sha256').update(plain).digest('base64url').slice(0, 27);
    res.set('ETag', `"${hash}${encoding === 'identity' ? '' : '-' + encoding}"`);
    if (req.fresh) {
      res.removeHeader('Content-Length');
      res.status(304).end();
      return;
    }
  }
  res.set('Content-Length', String(body.length));
  if (req.method === 'HEAD') res.end();
  else res.end(body);
};
