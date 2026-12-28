// Fetching an app's Client ID Metadata Document (CIMD; docs/adr/0024): an
// app names itself by an https:// address, and the authorization server
// reads the app's details from it. That makes the server fetch an address a
// stranger chose, so every fetch it makes goes through guardedFetch, which
// lets it reach only the public internet, never this machine, its network
// or the cloud's metadata service (169.254.169.254):
//
//   - https only, on port 443, to a host name (not an IP address, nor this
//     site's own), with a path and no query, user name or password
//     (allowedClientIdUrl);
//   - the name is resolved here, and refused if any address it gives is
//     loopback, private, link-local, CGNAT, unique-local, multicast or
//     otherwise special (publicAddress); the connection then goes to the
//     address checked, with the name only for TLS (SNI) and the Host header,
//     so a second lookup cannot point it elsewhere (DNS rebinding). The name
//     is resolved by c-ares (dns.Resolver: its A and AAAA records at once,
//     each asked once, for LOOKUP_TIMEOUT_MS), never by getaddrinfo
//     (dns.lookup), which runs on libuv's pool of four threads, the pool that
//     also hashes passwords and reads files: four names whose servers never
//     answer would hold all of it. The lookup is part of the fetch, within its
//     time;
//   - no redirects followed; at most 5 seconds for every fetch one request
//     makes, lookups included (Asking); at most 5 kB; JSON only;
//   - at most FETCH_LIMITS a minute: from one address (a /48 for IPv6), for
//     one host, and for everyone together (countFetch).
//
// An app with a working connection never needs a fetch to go on working: its
// document is kept with the connection (server/oauth/client_documents.ts).
//
// oidc-provider checks the rest (the document's client_id is the address, no
// secrets) and keeps a document for CACHE_SECONDS, from 1 to 24 hours.
//
// Apps that sign their token requests (private_key_jwt), as ChatGPT's
// document says it does, only with OAUTH_CIMD_AUTH=private_key_jwt
// (cimdAuthMode; docs/adr/0024, "Amended: ChatGPT's document"). Their public
// keys (a JWKS) are fetched through the same guard, from an address on the
// app's own site (checked in server/oauth/provider.ts checkClientMetadata),
// with a budget of their own (JWKS_FETCH_LIMITS), kept at most 15 minutes
// (JWKS_CACHE_SECONDS) so a key the app replaces stops working soon, and only
// a set of 1 to 5 public signing keys is taken (checkJwks).
import crypto from 'node:crypto';
import dns from 'node:dns';
import https from 'node:https';
import net from 'node:net';
import * as log from '../lib/log.ts';
import { networkKey } from '../lib/rate_limit.ts';
import { isOwnHost } from '../lib/site.ts';

/**
 * How apps named by their address may authenticate at the token endpoint
 * (OAUTH_CIMD_AUTH), off by default:
 *   off              only public apps (token_endpoint_auth_method none), as before;
 *   public           an app whose document also lists none among its
 *                    token_endpoint_auth_methods_supported (ChatGPT's) is
 *                    taken as a public app, and nothing is fetched from its jwks_uri;
 *   private_key_jwt  as public, and an app whose document asks for
 *                    private_key_jwt signs every token request with its own key.
 */
export type CimdAuthMode = 'off' | 'public' | 'private_key_jwt';
export const cimdAuthMode = (): CimdAuthMode => {
  const mode = process.env.OAUTH_CIMD_AUTH;
  return mode === 'public' || mode === 'private_key_jwt' ? mode : 'off';
};

export const FETCH_TIMEOUT_MS = 5000;
/** How long one query of a name's addresses (its A or AAAA records) may take; each is asked once. */
export const LOOKUP_TIMEOUT_MS = 1500;
export const MOST_BYTES = 5 * 1024;
/** Fetches a minute: from one address, for one host named, and for everyone together. */
export const FETCH_LIMITS = { address: 10, host: 10, everyone: 120 } as const;
/** How long a fetched document is kept: its Cache-Control, held between an hour and a day. */
export const CACHE_SECONDS = { min: 60 * 60, max: 24 * 60 * 60 } as const;

/** Address blocks that are never fetched from (IANA special-purpose registries, and more). */
const BLOCKED = new net.BlockList();
for (const [prefix, bits] of [
  ['0.0.0.0', 8], // "this network"
  ['10.0.0.0', 8], // private
  ['100.64.0.0', 10], // CGNAT
  ['127.0.0.0', 8], // loopback
  ['169.254.0.0', 16], // link-local, the cloud's metadata service
  ['172.16.0.0', 12], // private
  ['192.0.0.0', 24], // IETF protocol assignments
  ['192.0.2.0', 24], // documentation
  ['192.88.99.0', 24], // 6to4 relay
  ['192.168.0.0', 16], // private
  ['198.18.0.0', 15], // benchmarking
  ['198.51.100.0', 24], // documentation
  ['203.0.113.0', 24], // documentation
  ['224.0.0.0', 4], // multicast
  ['240.0.0.0', 4] // reserved, and broadcast
] as const) {
  BLOCKED.addSubnet(prefix, bits, 'ipv4');
}
for (const [prefix, bits] of [
  ['::', 96], // unspecified, loopback, and IPv4-compatible (::10.0.0.1, deprecated)
  ['::ffff:0:0:0', 96], // SIIT, IPv4-translated (::ffff:0:10.0.0.1)
  ['64:ff9b::', 96], // NAT64, any IPv4 address inside
  ['64:ff9b:1::', 48], // local NAT64
  ['100::', 64], // discard
  ['2001::', 23], // IETF protocol assignments, Teredo (2001::/32) among them
  ['2001:db8::', 32], // documentation
  ['2002::', 16], // 6to4, any IPv4 address inside
  ['3fff::', 20], // documentation
  ['5f00::', 16], // segment routing
  ['fc00::', 7], // unique local
  ['fe80::', 10], // link-local
  ['fec0::', 10], // site-local (deprecated)
  ['ff00::', 8] // multicast
] as const) {
  BLOCKED.addSubnet(prefix, bits, 'ipv6');
}

/** Whether an address is on the public internet: not loopback, private, link-local or otherwise special. */
export const publicAddress = (address: string): boolean => {
  const family = net.isIP(address);
  if (family === 4) return !BLOCKED.check(address, 'ipv4');
  if (family !== 6) return false;
  // An IPv4 address written as IPv6 (::ffff:10.0.0.1) is judged as the IPv4 one; in hex (::ffff:a00:1),
  // refused. (Not a BlockList rule: one for ::ffff:0:0/96 would match every IPv4 address.)
  const mapped = /^::ffff:(.+)$/i.exec(address);
  if (mapped) {
    const rest = mapped[1]!;
    if (net.isIPv4(rest)) return !BLOCKED.check(rest, 'ipv4');
    return false;
  }
  return !BLOCKED.check(address, 'ipv6');
};

/**
 * Whether an app may be named by this address: https, port 443, a host name
 * (never an IP address or localhost), a path beyond "/", and no query, user
 * name, password or fragment; and not on this site, one under it or one above
 * it (site.ts isOwnHost): the server would fetch from itself, and a page of
 * the site would stand for an app.
 */
export const allowedClientIdUrl = (id: string): boolean => {
  const url = URL.parse(id);
  if (!url || url.protocol !== 'https:' || id.includes('#')) return false;
  if (url.port && url.port !== '443') return false;
  if (url.username || url.password || url.search || id.includes('?')) return false;
  if (url.pathname === '/' || !url.pathname) return false;
  const host = url.hostname.replace(/^\[|\]$/g, '');
  if (net.isIP(host) || !host.includes('.') || /^localhost$|\.localhost$|\.local$|\.internal$/i.test(host)) {
    return false;
  }
  return !isOwnHost(host);
};

/** What the network side gives back: kept small so the tests can stand in for it. */
export interface RawAnswer {
  status: number;
  headers: Record<string, string>;
  body: Buffer;
}

/** The two network steps, which the tests replace (useNetwork) so that nothing leaves the machine. */
export interface Network {
  /** Every address the name has; given the fetch's signal, which may stop it early. */
  lookup: (hostname: string, signal?: AbortSignal) => Promise<{ address: string; family: number }[]>;
  /** One GET to the checked address, with the name for TLS and Host. Rejects past the time or size limits. */
  get: (
    target: { address: string; family: number; hostname: string; path: string },
    signal?: AbortSignal
  ) => Promise<RawAnswer>;
}

/** A name's records of one kind: none when it has none of them, or no such name; any other failure fails. */
const recordsOf = (asked: Promise<string[]>): Promise<string[]> =>
  asked.catch((err: NodeJS.ErrnoException) => {
    if (err.code === dns.NODATA || err.code === dns.NOTFOUND) return [];
    throw err;
  });

const realNetwork: Network = {
  // c-ares, on the event loop, never the thread pool (see the top of this file); stopped with the fetch.
  lookup: async (hostname, signal) => {
    const resolver = new dns.promises.Resolver({ timeout: LOOKUP_TIMEOUT_MS, tries: 1 });
    const stop = () => resolver.cancel();
    signal?.addEventListener('abort', stop, { once: true });
    try {
      const [v4, v6] = await Promise.all([
        recordsOf(resolver.resolve4(hostname)),
        recordsOf(resolver.resolve6(hostname))
      ]);
      return [...v4.map((address) => ({ address, family: 4 })), ...v6.map((address) => ({ address, family: 6 }))];
    } finally {
      signal?.removeEventListener('abort', stop);
    }
  },
  get: ({ address, family, hostname, path }, signal) =>
    new Promise<RawAnswer>((resolve, reject) => {
      const request = https.request(
        {
          host: address,
          family,
          port: 443,
          path,
          method: 'GET',
          servername: hostname,
          headers: { host: hostname, accept: 'application/json', 'user-agent': 'Glazecalc-CIMD' },
          timeout: FETCH_TIMEOUT_MS,
          signal,
          // No connection pooling: each fetch is to the address just checked.
          agent: false
        },
        (response) => {
          const chunks: Buffer[] = [];
          let size = 0;
          response.on('data', (chunk: Buffer) => {
            size += chunk.length;
            if (size > MOST_BYTES) {
              response.destroy();
              reject(new Error('response too large'));
              return;
            }
            chunks.push(chunk);
          });
          response.on('end', () => {
            const headers: Record<string, string> = {};
            for (const [name, value] of Object.entries(response.headers)) {
              if (typeof value === 'string') headers[name] = value;
            }
            resolve({ status: response.statusCode ?? 0, headers, body: Buffer.concat(chunks) });
          });
          response.on('error', reject);
        }
      );
      request.on('timeout', () => request.destroy(new Error('timed out')));
      request.on('error', reject);
      request.end();
    })
};

/**
 * The browser tests' stand-in (CIMD_TEST_BASE, only with NODE_ENV=test, and
 * only an http address on 127.0.0.1): every name is taken as a public
 * address, and each GET goes to <base>/<host><path> on the tests' own server,
 * so the real server is tested whole with nothing fetched from the internet.
 * It turns the guard above off, so it is never taken unless NODE_ENV says
 * test outright (not merely "not production"), and the server will not start
 * with it set and NODE_ENV production (checkTestBase).
 */
const testNetwork = (base: string): Network => ({
  lookup: async () => [{ address: '93.184.215.14', family: 4 }],
  get: async ({ hostname, path }, signal) => {
    const res = await fetch(base + '/' + hostname + path, { redirect: 'manual', ...(signal && { signal }) });
    const body = Buffer.from(await res.arrayBuffer());
    if (body.length > MOST_BYTES) throw new Error('response too large');
    const headers: Record<string, string> = {};
    res.headers.forEach((value, name) => {
      headers[name] = value;
    });
    return { status: res.status, headers, body };
  }
});

/** CIMD_TEST_BASE when it may be used: with NODE_ENV=test, and only as http://127.0.0.1:<port>; else null. */
export const cimdTestBase = (): string | null => {
  const base = process.env.CIMD_TEST_BASE;
  return process.env.NODE_ENV === 'test' && base && /^http:\/\/127\.0\.0\.1:\d{1,5}$/.test(base) ? base : null;
};

/**
 * At start: throws if CIMD_TEST_BASE is set with NODE_ENV=production (a
 * stray test setting on a real server), and warns when the stand-in is on.
 */
export const checkTestBase = (): void => {
  if (process.env.CIMD_TEST_BASE && process.env.NODE_ENV === 'production') {
    throw new Error('CIMD_TEST_BASE must not be set when NODE_ENV is production');
  }
  if (cimdTestBase()) log.warn('CIMD_TEST_BASE is set: app documents and keys are fetched from the tests’ stand-in');
};
checkTestBase();

const defaultNetwork = (): Network => {
  const base = cimdTestBase();
  return base ? testNetwork(base) : realNetwork;
};

let network: Network = defaultNetwork();

/** Puts a stand-in for the network in place (the tests), or the usual one back with no argument. */
export const useNetwork = (replacement?: Network): void => {
  network = replacement ?? defaultNetwork();
};

// The fetches of the last minute, in memory as the other limits: by address, by host, and all of them.
let fetchTimes = new Map<string, number[]>();

/** Who is asking for a fetch, and of what host: the request's address (Express's, trusting one proxy) and the host named. */
export interface FetchFor {
  address?: string;
  host: string;
}

/** The key for an address: a /48 for IPv6 (rate_limit.ts NETWORK_BITS), so one network counts once. */
export const addressKey = networkKey;

/**
 * The request being answered: its address, for the key-set budget, and when the time for its fetches is
 * up, set by its first fetch, so that every fetch it makes shares FETCH_TIMEOUT_MS (oidc-provider asks
 * again for a document it could not fetch, and each ask had its own time).
 */
export interface Asking {
  address: string | undefined;
  fetchesUntil?: number;
  documentHref?: string;
}
let asking = (): Asking | undefined => undefined;
const outsideRequest: { documentHref?: string } = {};

/** Marks the next fetch of `url` as a client metadata document fetch (provider.ts allowFetch, client_documents.ts). */
export const expectDocumentFetch = (url: string): void => {
  (asking() ?? outsideRequest).documentHref = new URL(url).href;
};

const consumeDocumentFetch = (url: string): boolean => {
  const holder = asking() ?? outsideRequest;
  if (holder.documentHref !== new URL(url).href) return false;
  delete holder.documentHref;
  return true;
};
/** Sets where the request being answered comes from (server/oauth/provider.ts); gives back the one it replaces. */
export const whoIsAsking = (request: () => Asking | undefined): (() => Asking | undefined) => {
  const before = asking;
  asking = request;
  return before;
};

const recent = (key: string, now: number): number[] => {
  const times = (fetchTimes.get(key) ?? []).filter((time) => now - time < 60 * 1000);
  if (times.length) fetchTimes.set(key, times);
  else fetchTimes.delete(key);
  return times;
};

/**
 * Counts one fetch; false (and not counted) once any of FETCH_LIMITS is
 * reached: from this address, for this host, or for everyone. One stranger
 * naming many addresses uses up only their own share, and a host only its
 * own. RATE_LIMITS=off turns it off, as the others.
 */
export const countFetch = ({ address, host }: FetchFor, now = Date.now()): boolean => {
  if (process.env.RATE_LIMITS === 'off') return true;
  // Hosts nobody names again are swept now and then, so the counts stay small.
  if (fetchTimes.size > 1000) for (const key of [...fetchTimes.keys()]) recent(key, now);
  const keys = [
    ['address:' + addressKey(address), FETCH_LIMITS.address],
    ['host:' + host.toLowerCase(), FETCH_LIMITS.host],
    ['everyone', FETCH_LIMITS.everyone]
  ] as const;
  if (keys.some(([key, limit]) => recent(key, now).length >= limit)) return false;
  for (const [key] of keys) fetchTimes.set(key, [...recent(key, now), now]);
  return true;
};

/** Forgets the fetches counted (the tests), and the key sets kept. */
export const resetFetchCount = (): void => {
  fetchTimes = new Map();
  keySets.clear();
  delete outsideRequest.documentHref;
};

/** What `work` gives, or the signal's reason as soon as it aborts, whichever comes first. */
const untilAborted = <T>(work: Promise<T>, signal: AbortSignal): Promise<T> =>
  new Promise<T>((resolve, reject) => {
    if (signal.aborted) return reject(signal.reason as Error);
    const stop = () => reject(signal.reason as Error);
    signal.addEventListener('abort', stop, { once: true });
    void work.then(resolve, reject).finally(() => signal.removeEventListener('abort', stop));
  });

/** One GET of an allowed address, through the guard: resolved here, every address public, the checked one used. */
const fetchRaw = async (url: string, init: RequestInit): Promise<RawAnswer> => {
  const target = new URL(url);
  const hostname = target.hostname;
  // One time for the lookup and the GET together, and for every fetch of the request (Asking): ours, and
  // oidc-provider's (2.5 s) when it asks.
  const request = asking();
  const until = request ? (request.fetchesUntil ??= Date.now() + FETCH_TIMEOUT_MS) : Date.now() + FETCH_TIMEOUT_MS;
  const left = until - Date.now();
  if (left <= 0) throw new Error('timed out');
  const signals = [AbortSignal.timeout(left), ...(init.signal ? [init.signal] : [])];
  const signal = AbortSignal.any(signals);
  const addresses = await untilAborted(network.lookup(hostname, signal), signal);
  // Every address the name gives must be public, so that which one is used cannot matter.
  if (!addresses.length || !addresses.every((entry) => publicAddress(entry.address))) {
    throw new Error('address not public');
  }
  const { address, family } = addresses[0]!;
  const answer = await network.get({ address, family, hostname, path: target.pathname }, signal);
  if (answer.body.length > MOST_BYTES) throw new Error('response too large');
  // A redirect is answered as it is (oidc-provider refuses anything but 200), never followed.
  if (answer.status === 200) {
    const type = (answer.headers['content-type'] ?? '').split(';')[0]!.trim().toLowerCase();
    if (type !== 'application/json' && !/^application\/[\w.+-]+\+json$/.test(type)) {
      throw new Error('not JSON');
    }
  }
  return answer;
};

/** A Response for oidc-provider, with only the headers it reads. */
const responseOf = (status: number, body: Buffer | null, headerValues: Record<string, string | undefined>) => {
  const headers = new Headers();
  for (const [name, value] of Object.entries(headerValues)) if (value) headers.set(name, value);
  // A Response has no body for these statuses; the body is not wanted then anyway.
  const empty = status < 200 || status === 204 || status === 304 || status >= 300;
  return new Response(empty || !body ? null : new Uint8Array(body), {
    status: status < 200 || status > 599 ? 502 : status,
    headers
  });
};

/**
 * The fetch oidc-provider makes every outgoing request with (its `fetch`
 * setting): only a GET of an address allowedClientIdUrl takes, to a public
 * address, under the limits above. Rejects otherwise, which oidc-provider
 * answers as a client it cannot use. With OAUTH_CIMD_AUTH=private_key_jwt, a
 * fetch of an app's keys goes on to fetchKeySet.
 */
export const guardedFetch = async (input: string | URL, init: RequestInit = {}): Promise<Response> => {
  const url = String(input);
  if ((init.method ?? 'GET').toUpperCase() !== 'GET') throw new Error('only GET');
  if (!allowedClientIdUrl(url)) throw new Error('address not allowed');
  if (isKeySetFetch(url)) return fetchKeySet(url, init);
  const answer = await fetchRaw(url, init);
  return responseOf(answer.status, answer.body, {
    'content-type': answer.headers['content-type'],
    'cache-control': answer.headers['cache-control'],
    expires: answer.headers['expires']
  });
};

// An app's keys (private_key_jwt). oidc-provider fetches two things only: an
// app's document (always authorized first through allowFetch in provider.ts, or
// re-checked in client_documents.ts, both calling expectDocumentFetch) and the
// keys at the jwks_uri of an app whose document passed checkClientMetadata
// (both with redirect: 'manual' since oidc-provider 9.16.4). Sector identifiers
// and request objects are refused or off. So with the mode on, any fetch not
// preceded by expectDocumentFetch is a key set, and is held to the stricter
// rules here: were oidc-provider ever to fetch a document another way, it would
// fail checkJwks and be refused, never let through.
//
// A stranger can make the server fetch key sets (a token request with a junk
// assertion, for an app whose keys are due), so the fetches have a budget,
// and the set of an app with a working connection is kept apart from it:
//   - a set becomes proven when a code or refresh token is exchanged with it
//     (oidc-provider's grant.success; markKeySetProven), which needs a
//     person's yes on the consent page;
//   - a proven set is fetched again outside the strangers' budget (each at
//     most once a minute, as its time runs out; JWKS_FETCH_LIMITS.proven for
//     all of them together), and when a fetch fails or is over budget, the
//     last good set is used for up to JWKS_STALE_SECONDS more;
//   - the others: per asking address (an IPv6 one with its /48), per site
//     (siteOf: the host's last two labels, so subdomains share one budget)
//     and for everyone, and at most MOST_KEY_SETS kept, the oldest going
//     first; a proven set is never pushed out by them.
// So no stranger, from however many addresses or subdomains, can stop the
// keys of an app that has working connections (ChatGPT's) from being read.

/** The signing algorithms taken for an app's client assertions: asymmetric only, never HS* or none. */
export const CLIENT_KEY_ALGS = ['RS256', 'PS256', 'ES256'] as const;
/**
 * Key-set fetches a minute: of sets not yet proven, from one asking address,
 * for one site and for everyone together; and of proven sets, all together.
 */
export const JWKS_FETCH_LIMITS = { address: 6, site: 6, everyone: 60, proven: 120 } as const;
/** How long a fetched key set is used: its max-age, held between a minute and 15 minutes. */
export const JWKS_CACHE_SECONDS = { min: 60, max: 15 * 60 } as const;
/** How long after its fetch a proven set is still used when it cannot be fetched again. */
export const JWKS_STALE_SECONDS = 24 * 60 * 60;
/** At most this many keys in an app's set. */
export const MOST_KEYS = 5;
/** At most this many key sets kept in memory that are not proven, and that are. */
export const MOST_KEY_SETS = { unproven: 200, proven: 1000 } as const;

const isKeySetFetch = (url: string): boolean => {
  const isDocument = consumeDocumentFetch(url);
  return !isDocument && cimdAuthMode() === 'private_key_jwt';
};

/** Members of a private or symmetric key: never in a public key set. */
const PRIVATE_MEMBERS = ['d', 'p', 'q', 'dp', 'dq', 'qi', 'oth', 'k'];

/**
 * Throws unless `value` is a set of 1 to MOST_KEYS public signing keys, each
 * RSA of at least 2048 bits or EC on P-256, with `use` sig when given, an alg
 * from CLIENT_KEY_ALGS fitting its type when given, and nothing private.
 * One bad key refuses the whole set.
 */
export const checkJwks = (value: unknown): void => {
  const keys = (value as { keys?: unknown } | null)?.keys;
  if (!value || typeof value !== 'object' || !Array.isArray(keys)) throw new Error('not a key set');
  if (!keys.length || keys.length > MOST_KEYS) throw new Error(`a key set must have 1 to ${MOST_KEYS} keys`);
  for (const key of keys as unknown[]) {
    if (!key || typeof key !== 'object' || Array.isArray(key)) throw new Error('a key is not an object');
    const jwk = key as Record<string, unknown>;
    if (PRIVATE_MEMBERS.some((member) => member in jwk)) throw new Error('a key set must hold public keys only');
    if (jwk.use !== undefined && jwk.use !== 'sig') throw new Error('a key must be for signing');
    if (jwk.kty !== 'RSA' && jwk.kty !== 'EC') throw new Error('a key must be RSA or EC');
    if (jwk.alg !== undefined) {
      const fits = jwk.kty === 'RSA' ? ['RS256', 'PS256'] : ['ES256'];
      if (typeof jwk.alg !== 'string' || !fits.includes(jwk.alg)) throw new Error('a key has an algorithm not taken');
    }
    let details: crypto.AsymmetricKeyDetails | undefined;
    try {
      details = crypto.createPublicKey({ key: jwk as crypto.JsonWebKey, format: 'jwk' }).asymmetricKeyDetails;
    } catch {
      throw new Error('a key cannot be read');
    }
    if (jwk.kty === 'RSA' && !((details?.modulusLength ?? 0) >= 2048)) throw new Error('an RSA key is under 2048 bits');
    if (jwk.kty === 'EC' && details?.namedCurve !== 'prime256v1') throw new Error('an EC key must be on P-256');
  }
};

/** How long a key set may be used: its max-age (or Expires), held to JWKS_CACHE_SECONDS. */
const keySetSeconds = (headers: Record<string, string>, now: number): number => {
  let seconds: number | undefined;
  const maxAge = /(?:^|,)\s*max-age\s*=\s*(\d+)/i.exec(headers['cache-control'] ?? '');
  if (maxAge) seconds = Number(maxAge[1]);
  else {
    const expires = Date.parse(headers['expires'] ?? '');
    if (!Number.isNaN(expires)) seconds = Math.floor((expires - now) / 1000);
  }
  return Math.max(JWKS_CACHE_SECONDS.min, Math.min(JWKS_CACHE_SECONDS.max, seconds ?? JWKS_CACHE_SECONDS.min));
};

// The key sets fetched, by address: used until their time is up, and kept
// after it while proven (above). oidc-provider keeps keys with each app it
// has in memory, but makes a new one (and asks again) whenever it reads an
// app afresh, so they are kept here too. In fetch order, oldest first.
interface KeptSet {
  body: Buffer;
  fetched: number;
  until: number;
  /** When a code or refresh token was last exchanged with it. */
  proven?: number;
}
const keySets = new Map<string, KeptSet>();
let clock = (): number => Date.now();

/** Puts a stand-in clock in place for the key sets kept (the tests), or the real one back with no argument. */
export const useKeySetClock = (replacement?: () => number): void => {
  clock = replacement ?? (() => Date.now());
};

/**
 * The site a host belongs to, for the key-set budget: its last two labels
 * (a1.evil.example and a2.evil.example are both evil.example). Never finer
 * than the name its owner registered, so subdomains cannot each get a budget;
 * coarser for names such as example.co.uk (all of co.uk), which only shares
 * the budget of sets not yet proven more widely. No public suffix list, so
 * no new dependency.
 */
export const siteOf = (host: string): string => host.toLowerCase().replace(/\.+$/, '').split('.').slice(-2).join('.');

/** Who a key-set fetch is for: the set's host, the asking request's address, and whether the set is proven. */
export interface KeySetFetchFor {
  host: string;
  address?: string;
  proven?: boolean;
}

/** Counts one key-set fetch against JWKS_FETCH_LIMITS; false (and not counted) once over. */
export const countKeySetFetch = ({ host, address, proven }: KeySetFetchFor, now = clock()): boolean => {
  if (process.env.RATE_LIMITS === 'off') return true;
  const keys = proven
    ? ([['jwks-proven', JWKS_FETCH_LIMITS.proven]] as const)
    : ([
        ['jwks-address:' + addressKey(address), JWKS_FETCH_LIMITS.address],
        ['jwks-site:' + siteOf(host), JWKS_FETCH_LIMITS.site],
        ['jwks-everyone', JWKS_FETCH_LIMITS.everyone]
      ] as const);
  if (keys.some(([key, limit]) => recent(key, now).length >= limit)) return false;
  for (const [key] of keys) fetchTimes.set(key, [...recent(key, now), now]);
  return true;
};

/**
 * Marks the key set at `url` proven: a code or refresh token was just
 * exchanged with an assertion its keys checked (provider.ts, grant.success).
 */
export const markKeySetProven = (url: string, now = clock()): void => {
  const kept = keySets.get(url);
  if (kept) kept.proven = now;
};

/** Keeps at most MOST_KEY_SETS: of the sets not proven the oldest fetched go, and of the proven the longest unused. */
const trimKeySets = (): void => {
  const unproven = [...keySets].filter(([, set]) => !set.proven);
  for (const [url] of unproven.slice(0, Math.max(0, unproven.length - MOST_KEY_SETS.unproven))) keySets.delete(url);
  const proven = [...keySets].filter(([, set]) => set.proven).sort(([, a], [, b]) => a.proven! - b.proven!);
  for (const [url] of proven.slice(0, Math.max(0, proven.length - MOST_KEY_SETS.proven))) keySets.delete(url);
};

const keySetResponse = (body: Buffer, seconds: number): Response =>
  // max-age only, never Expires: oidc-provider takes the longest of the two (and a minute).
  responseOf(200, body, { 'content-type': 'application/json', 'cache-control': `max-age=${seconds}` });

/** A key set fetched and checked, or why not. */
const fetchAndCheck = async (url: string, init: RequestInit): Promise<{ answer: RawAnswer } | { status: number }> => {
  const answer = await fetchRaw(url, init);
  if (answer.status !== 200) return { status: answer.status };
  let body: unknown;
  try {
    body = JSON.parse(answer.body.toString('utf8'));
  } catch {
    throw new Error('not JSON');
  }
  checkJwks(body);
  return { answer };
};

/**
 * An app's key set: the one kept, while its time lasts; otherwise fetched
 * within JWKS_FETCH_LIMITS, checked (checkJwks) and kept for keySetSeconds.
 * An answer that is not a key set is never kept, and is refused; but for a
 * proven set, the last good one is used instead (for a minute at a time) for
 * up to JWKS_STALE_SECONDS after it was fetched.
 */
const fetchKeySet = async (url: string, init: RequestInit): Promise<Response> => {
  const now = clock();
  const kept = keySets.get(url);
  if (kept && kept.until > now) return keySetResponse(kept.body, Math.ceil((kept.until - now) / 1000));
  const proven = Boolean(kept?.proven);
  const lastGood = (why: string): Response | undefined => {
    if (!kept?.proven || now - kept.fetched > JWKS_STALE_SECONDS * 1000) return undefined;
    // Tried again in a minute, not at every request before then.
    kept.until = now + JWKS_CACHE_SECONDS.min * 1000;
    log.warn('An app’s keys could not be fetched again; the last ones are used for now', {
      host: new URL(url).host,
      why
    });
    return keySetResponse(kept.body, JWKS_CACHE_SECONDS.min);
  };
  if (!countKeySetFetch({ host: new URL(url).hostname, address: asking()?.address, proven }, now)) {
    const stale = lastGood('over the limit');
    if (stale) return stale;
    throw new Error('key set fetches over the limit');
  }
  let got: Awaited<ReturnType<typeof fetchAndCheck>>;
  try {
    got = await fetchAndCheck(url, init);
  } catch (err) {
    const stale = lastGood(err instanceof Error ? err.message : 'failed');
    if (stale) return stale;
    throw err;
  }
  if ('status' in got) {
    // Not kept, and no cache headers passed on: an error is never cached.
    return lastGood('answered ' + got.status) ?? responseOf(got.status, null, {});
  }
  const { answer } = got;
  const seconds = keySetSeconds(answer.headers, now);
  keySets.delete(url);
  keySets.set(url, {
    body: answer.body,
    fetched: now,
    until: now + seconds * 1000,
    ...(kept?.proven && { proven: kept.proven })
  });
  trimKeySets();
  return keySetResponse(answer.body, seconds);
};
