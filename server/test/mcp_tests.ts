// The MCP endpoint (docs/adr/0017-mcp-server.md; docs/integrations-plan.md,
// Phases 2 and 3): the public tools with no account, the read tools with a
// personal access token, who may call it and how often.
import chemistry from '../../lib/chemistry/index.js';
import type { Meter } from '../../lib/chemistry/index.js';
import standardData from '../../data/index.js';
import recipe from '../../lib/recipe/index.js';
import regions from '../../lib/regions/index.js';
import {
  chargeFit,
  countFit,
  CUT_SHORT,
  FIT_WORK_ANYONE_ALL_PER_MINUTE,
  FITS_ANYONE_ALL_PER_MINUTE,
  FITS_PER_MINUTE,
  guarded,
  MOST_LINES,
  MOST_MATERIALS,
  resetFits,
  resolveLines,
  ToolProblem,
  UNEXPECTED
} from '../mcp/common.ts';
import type { MaterialRecord } from '../../lib/recipe/index.js';
import {
  CEILINGS,
  countTokenDelete,
  MCP_LIMITS,
  mcpAnyoneAll,
  TOKEN_DELETES_PER_HOUR,
  TOKEN_WRITE_LIMITS
} from '../lib/rate_limit.ts';
import { READ_ONLY_TOKEN, TOO_MANY_CHANGES, WRITE_TOOLS as STEP_UP_TOOLS } from '../mcp/tools/account_write.ts';
import { materialOut } from '../mcp/tools/public.ts';
import Activity from '../models/activity.ts';
import Note from '../models/note.ts';
import RecordVersion from '../models/record_version.ts';
import ShareLink from '../models/share_link.ts';
import Trash, { TRASH_MAX_ACCOUNT } from '../models/trash.ts';
import { GUIDE_IDS, termsOf } from '../mcp/guides.ts';
import { findMaterial, standardMaterials } from '../mcp/library.ts';
import { MOST_STREAMS, sdkSubscribers, streamsOpen } from '../mcp/index.ts';
import { SERVER_INFO } from '../mcp/server.ts';
import { PLACES } from '../mcp/words.ts';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import mongoose from 'mongoose';
import * as site from '../lib/site.ts';
import { hashToken } from '../lib/token_auth.ts';
import AccessToken from '../models/access_token.ts';
import Firing from '../models/firing.ts';
import Material from '../models/material.ts';
import Recipe from '../models/recipe.ts';
import User, { SHELF_MOST } from '../models/user.ts';
import { api, base, expect, makeUser, sessionToken } from './support/app.ts';
import { makeToken } from './support/tokens.ts';

const PROTOCOL = '2025-06-18';

const plain = (text: string): string => text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
/**
 * A guide file as the server reads it (markdownOf in server/mcp/guides.ts): from the built
 * client where it has the file, else from the sources. Reading the same copy keeps the word
 * picked below right whether a build has run or not, and when that build is stale.
 */
const guideFile = (id: string, file: string): string | null => {
  for (const place of PLACES) {
    try {
      return readFileSync(path.join(place, 'guides', id, file), 'utf8');
    } catch {
      // Not built, or not translated: the next place.
    }
  }
  return null;
};
/** A word in the English guides whose search term is in no guide in the language. */
const onlyInEnglish = (language: string): string => {
  const read = (file: string): string[] =>
    GUIDE_IDS.flatMap((id) => {
      const text = guideFile(id, file);
      return text === null ? [] : [plain(text)];
    });
  const theirs = read(`${language}.md`).join(' ');
  const words = new Set(
    read('en.md')
      .join(' ')
      .match(/\b[a-z]{6,}\b/g)
  );
  const word = ['bucket', ...words].find(
    (candidate) => words.has(candidate) && !theirs.includes(termsOf(candidate)[0]!)
  );
  if (!word) throw new Error(`Every word of the English guides is in the ${language} ones`);
  return word;
};

const DAY = 24 * 60 * 60 * 1000;

interface Answer {
  status: number;
  headers: Headers;
  body: Record<string, unknown> | null;
}

let id = 0;

/** A JSON-RPC request to /mcp, as a 2025 client sends it; the answer from JSON or a one-event stream. */
const rpc = async (method: string, params: object = {}, headers: Record<string, string> = {}): Promise<Answer> => {
  const res = await fetch(base() + '/mcp', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      accept: 'application/json, text/event-stream',
      'mcp-protocol-version': PROTOCOL,
      ...headers
    },
    body: JSON.stringify({ jsonrpc: '2.0', id: ++id, method, params })
  });
  const text = await res.text();
  const data = text.includes('data: ')
    ? text
        .split('\n')
        .find((line) => line.startsWith('data: '))!
        .slice(6)
    : text;
  return {
    status: res.status,
    headers: res.headers,
    body: data ? (JSON.parse(data) as Record<string, unknown>) : null
  };
};

// A tool's data is checked field by field, as JSON: any, as chai takes it.
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- JSON read in the tests
type Json = Record<string, any>;
type ToolResult = { structuredContent?: Json; content: Array<{ text: string }>; isError?: boolean };

/** Calls a tool; the result (structured data, or the refusal's text with isError). */
const call = async (name: string, args: object, headers: Record<string, string> = {}): Promise<ToolResult> => {
  const answer = await rpc('tools/call', { name, arguments: args }, headers);
  expect(answer.status, JSON.stringify(answer.body)).to.equal(200);
  if (answer.body!.error) throw new Error(JSON.stringify(answer.body!.error));
  return answer.body!.result as ToolResult;
};
const data = async (name: string, args: object, headers: Record<string, string> = {}) => {
  const result = await call(name, args, headers);
  expect(result.isError, result.content[0]?.text).to.not.equal(true);
  return result.structuredContent!;
};
const toolNames = async (headers: Record<string, string> = {}): Promise<string[]> =>
  ((await rpc('tools/list', {}, headers)).body!.result as { tools: Array<{ name: string }> }).tools
    .map((tool) => tool.name)
    .sort();
const bearer = (token: string) => ({ authorization: 'Bearer ' + token });

const PUBLIC_TOOLS = [
  'analyze_body',
  'analyze_recipe',
  'blend_recipes',
  'calculate_test_bar',
  'check_limits',
  'compare_materials',
  'compare_recipes',
  'convert_cone_temperature',
  'get_clay',
  'get_famous_glaze',
  'get_material',
  'list_famous_glazes',
  'match_from_materials',
  'search_clays',
  'search_guides',
  'search_materials',
  'solve_target',
  'specific_gravity_water',
  'suggest_substitutes',
  'vary_material'
];
const ACCOUNT_TOOLS = [
  'get_firing',
  'get_my_clay',
  'get_my_settings',
  'get_recipe',
  'get_shelf',
  'list_clays',
  'list_firings',
  'list_my_materials',
  'list_notes',
  'list_recipes',
  'match_with_what_i_have'
];
const WRITE_TOOLS = [
  'add_firing_rows',
  'add_my_material',
  'add_notebook_entry',
  'add_to_shelf',
  'create_clay',
  'create_firing_log',
  'create_recipe',
  'link_firing',
  'move_to_trash',
  'remove_from_shelf',
  'trash_clay',
  'undo_shelf_change',
  'update_clay',
  'update_my_material',
  'update_recipe'
];

const LINES = [
  { material: 'Custer Spar', amount: 40 },
  { material: 'Whiting', amount: 20 },
  { material: 'EPK', amount: 20 },
  { material: 'Silica', amount: 20 }
];

describe('MCP: the endpoint', () => {
  it('starts a session-less exchange, sets no cookie and keeps nothing in caches', async () => {
    const answer = await rpc('initialize', {
      protocolVersion: PROTOCOL,
      capabilities: {},
      clientInfo: { name: 'test', version: '1' }
    });
    expect(answer.status).to.equal(200);
    const result = answer.body!.result as { serverInfo: { name: string }; capabilities: object; instructions: string };
    expect(result.serverInfo.name).to.equal('glazecalc');
    expect(result.capabilities).to.include.keys('tools', 'resources', 'prompts', 'completions');
    expect(result.instructions).to.include('not proof that a glaze is food safe');
    expect(answer.headers.get('set-cookie')).to.equal(null);
    expect(answer.headers.get('mcp-session-id')).to.equal(null);
    expect(answer.headers.get('cache-control')).to.match(/^no-store/);
  });

  it('lists every tool without a token, each with a title and all its hints, as with one', async () => {
    // The person's own tools too, so an app knows they exist and asks to sign in when one is called.
    expect(await toolNames()).to.eql([...PUBLIC_TOOLS, ...ACCOUNT_TOOLS, ...WRITE_TOOLS].sort());
    const tools = ((await rpc('tools/list')).body!.result as { tools: Json[] }).tools;
    const { user } = await makeUser();
    const withToken = (
      (await rpc('tools/list', {}, bearer(await makeToken(user, { scopes: ['data:write'] })))).body!.result as {
        tools: Json[];
      }
    ).tools;
    expect(tools).to.eql(withToken);
    for (const tool of tools) {
      const reads = !WRITE_TOOLS.includes(tool.name);
      // What the directories ask of every tool: a title, and readOnlyHint, destructiveHint and openWorldHint set.
      expect(tool.title, tool.name).to.be.a('string').and.have.length.above(5);
      expect(tool.name.length, tool.name).to.be.at.most(64);
      expect(tool.annotations, tool.name).to.include({ readOnlyHint: reads, openWorldHint: false });
      expect(tool.annotations.destructiveHint, tool.name).to.be.a('boolean');
      if (reads) expect(tool.annotations.destructiveHint, tool.name).to.equal(false);
      expect(tool.description, tool.name).to.be.a('string').and.have.length.above(40);
      expect(tool.inputSchema.type, tool.name).to.equal('object');
    }
  });

  it('asks for sign-in, 401 before the SDK, when a tool for the person’s own records is called with no token', async () => {
    const before = await Recipe.countDocuments();
    for (const name of [...ACCOUNT_TOOLS, ...WRITE_TOOLS]) {
      const answer = await rpc('tools/call', { name, arguments: {} });
      expect(answer.status, name).to.equal(401);
      const challenge = answer.headers.get('www-authenticate')!;
      expect(challenge, name).to.match(/^Bearer realm="glazecalc", error="invalid_token", error_description="[^"]+"/);
      expect(challenge, name).to.include(
        'resource_metadata="https://glazecalc.test/.well-known/oauth-protected-resource/mcp"'
      );
      expect(challenge, name).to.include(
        WRITE_TOOLS.includes(name) ? 'scope="data:read data:write"' : 'scope="data:read"'
      );
      expect(answer.body!.result, name).to.equal(undefined);
    }
    expect(await Recipe.countDocuments()).to.equal(before);
    // The public tools are answered as before.
    expect((await call('search_materials', { query: 'silica' })).isError).to.not.equal(true);
  });

  it('answers only POST: GET, DELETE and the rest are 405', async () => {
    for (const method of ['GET', 'DELETE', 'PUT', 'OPTIONS']) {
      const res = await fetch(base() + '/mcp', { method });
      expect(res.status, method).to.equal(405);
      expect(res.headers.get('allow')).to.equal('POST');
    }
    expect((await fetch(base() + '/mcp/other', { method: 'POST' })).status).to.equal(404);
  });

  it('takes only JSON, and at most 256 kB of it', async () => {
    const plain = await fetch(base() + '/mcp', {
      method: 'POST',
      headers: { 'content-type': 'text/plain' },
      body: 'hi'
    });
    expect(plain.status).to.equal(415);
    const big = await fetch(base() + '/mcp', {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'ping', params: { pad: 'x'.repeat(300 * 1024) } })
    });
    expect(big.status).to.equal(413);
  });

  it('refuses a batch of messages, for any revision, before any is answered', async () => {
    for (const version of [PROTOCOL, '2025-11-25', '2025-03-26']) {
      const batch = Array.from({ length: 100 }, (_, i) => ({ jsonrpc: '2.0', id: i + 1, method: 'ping' }));
      const res = await fetch(base() + '/mcp', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          accept: 'application/json, text/event-stream',
          'mcp-protocol-version': version
        },
        body: JSON.stringify(batch)
      });
      expect(res.status, version).to.equal(400);
      const body = (await res.json()) as { error: { code: number; message: string }; result?: unknown };
      expect(body.error.code).to.equal(-32600);
      expect(body.error.message).to.include('Batches');
    }
    // One message is still answered.
    expect((await rpc('ping')).status).to.equal(200);
  });

  it('refuses another site’s pages and other host names (DNS rebinding)', async () => {
    const elsewhere = await rpc('tools/list', {}, { origin: 'https://evil.example' });
    expect(elsewhere.status).to.equal(403);
    // The site's own pages may.
    expect((await rpc('tools/list', {}, { origin: 'https://glazecalc.test' })).status).to.equal(200);
    // fetch will not set Host, so the request is written by hand.
    const http = await import('node:http');
    const status = await new Promise<number>((resolve, reject) => {
      const req = http.request(
        base() + '/mcp',
        { method: 'POST', headers: { host: 'attacker.example', 'content-type': 'application/json' } },
        (res) => {
          res.resume();
          resolve(res.statusCode!);
        }
      );
      req.on('error', reject);
      req.end(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'ping' }));
    });
    expect(status).to.equal(403);
  });

  it('takes only the site’s own Origin exactly as written, and refuses before any limit counts', async () => {
    for (const origin of [
      'null',
      'https://glazecalc.test/',
      'https://glazecalc.test.evil.example',
      'HTTPS://GLAZECALC.TEST',
      'http://glazecalc.test',
      'https://glazecalc.test:443'
    ]) {
      const answer = await rpc('tools/list', {}, { origin });
      expect(answer.status, origin).to.equal(403);
      expect(answer.body!.error, origin).to.include({ code: -32000 });
      expect(answer.body!.id, origin).to.equal(null);
    }
    // Two Origin headers, even both the site's, arrive joined and are refused. fetch sends one, so by hand.
    const http = await import('node:http');
    const withOrigins = (origins: string[]) =>
      new Promise<number>((resolve, reject) => {
        const req = http.request(
          base() + '/mcp',
          {
            method: 'POST',
            // Written as raw pairs, so Node adds no Host of its own.
            headers: [
              'host',
              new URL(base()).host,
              'content-type',
              'application/json',
              'accept',
              'application/json, text/event-stream',
              'mcp-protocol-version',
              PROTOCOL,
              ...origins.flatMap((origin) => ['origin', origin])
            ]
          },
          (res) => {
            res.resume();
            resolve(res.statusCode!);
          }
        );
        req.on('error', reject);
        req.end(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'ping' }));
      });
    expect(await withOrigins(['https://glazecalc.test'])).to.equal(200);
    expect(await withOrigins(['https://glazecalc.test', 'https://glazecalc.test'])).to.equal(403);
    // No Origin, as assistants and scripts send: answered.
    expect((await rpc('tools/list')).status).to.equal(200);
    // More refusals from one address than its minute allows, and the address is still answered.
    const address = '198.51.100.' + (Math.floor(Math.random() * 200) + 20);
    process.env.RATE_LIMITS = 'on';
    try {
      for (let i = 0; i < MCP_LIMITS.minute.anyone + 5; i++) {
        const refused = await rpc('ping', {}, { origin: 'https://evil.example', 'x-forwarded-for': address });
        expect(refused.status).to.equal(403);
      }
      expect((await rpc('ping', {}, { 'x-forwarded-for': address })).status).to.equal(200);
    } finally {
      process.env.RATE_LIMITS = 'off';
    }
  });

  it('is listed for the MCP Registry as the server it is (server.json)', () => {
    const listing = JSON.parse(readFileSync(new URL('../../server.json', import.meta.url), 'utf8'));
    expect(listing.$schema).to.match(
      /^https:\/\/static\.modelcontextprotocol\.io\/schemas\/[\d-]+\/server\.schema\.json$/
    );
    // The domain the registry checks is the site's own, reversed.
    expect(listing.name).to.equal('com.glazecalcapp/glazecalc');
    expect(listing.version).to.equal(SERVER_INFO.version);
    expect(listing.title).to.equal(SERVER_INFO.title);
    // The registry takes at most 100 characters.
    expect(listing.description.length).to.be.within(1, 100);
    expect(listing.remotes).to.have.length(1);
    expect(listing.remotes[0]).to.include({ type: 'streamable-http', url: SERVER_INFO.websiteUrl + '/mcp' });
    expect(listing.remotes[0].headers[0]).to.include({ name: 'Authorization', isRequired: false, isSecret: true });
  });

  it('publishes its Protected Resource Metadata', async () => {
    for (const path of ['/.well-known/oauth-protected-resource', '/.well-known/oauth-protected-resource/mcp']) {
      const res = await fetch(base() + path);
      expect(res.status, path).to.equal(200);
      expect(await res.json()).to.deep.include({
        resource: 'https://glazecalc.test/mcp',
        authorization_servers: ['https://glazecalc.test'],
        bearer_methods_supported: ['header'],
        // Only data:read: changing records is asked for by stepping up (docs/adr/0024).
        scopes_supported: ['data:read']
      });
    }
  });
});

describe('MCP: the public tools', () => {
  it('search_materials and get_material read the library', async () => {
    const found = await data('search_materials', { query: 'gerstley' });
    expect(found.materials.map((m: { name: string }) => m.name)).to.include('Gerstley Borate');
    const colorants = await data('search_materials', { query: 'cobalt', includeColorants: true });
    expect(colorants.materials.some((m: { kind: string }) => m.kind === 'additive')).to.equal(true);

    const epk = await data('get_material', { name: 'epk' });
    expect(epk.material).to.include({ name: 'EPK Kaolin', category: 'clay', oxidesAre: 'weight percent', loi: 13.9 });
    expect(epk.material.oxides.SiO2).to.equal(45.7);
    const missing = await call('get_material', { name: 'Unobtainium' });
    expect(missing.isError).to.equal(true);
  });

  it('list_famous_glazes, get_famous_glaze, and llms.txt stay in sync with the live catalog', async () => {
    const famousList = await data('list_famous_glazes', {});
    expect(famousList.count).to.be.at.least(21);
    expect(famousList.glazes.map((g: { slug: string }) => g.slug)).to.include.members(['oribe', 'iznik', 'shino']);

    const oribe = await data('get_famous_glaze', { slug: 'oribe' });
    expect(oribe.slug).to.equal('oribe');
    expect(oribe.lead).to.equal(false);
    expect(oribe.recipe?.lines?.length).to.be.greaterThan(0);

    const iznik = await data('get_famous_glaze', { slug: 'iznik' });
    expect(iznik.lead).to.equal(true);
    expect(iznik.leadFree?.celsius).to.be.greaterThan(0);

    const missingGlaze = await call('get_famous_glaze', { slug: 'no-such-glaze' });
    expect(missingGlaze.isError).to.equal(true);

    const llms = readFileSync(new URL('../../client/public/llms.txt', import.meta.url), 'utf8');
    expect(llms).to.include('105 languages');
    expect(llms).to.include('196 ceramic raw materials');
    expect(llms).to.include('21 cited famous glazes');
    expect(llms).to.include('com.glazecalcapp/glazecalc');
  });

  it("search_materials lists, in Japan's library, Japan's own materials and the US set, not the EU's", async () => {
    const names = async (query: string, region: string) =>
      (await data('search_materials', { query, region })).materials.map((m: { name: string }) => m.name);
    // The library a potter in Japan has, from the region's data, as the app picks it.
    const japan = regions.regionFor('JP')!.library;
    expect(await names('fukushima', japan)).to.eql(['Fukushima Feldspar (福島長石)']);
    expect(await names('mahavir', japan)).to.eql(['Mahavir Potash Feldspar']);
    expect(await names('FP325', japan)).to.eql([]);
    // The US library does not list Japan's.
    expect(await names('fukushima', 'US')).to.eql([]);
    const listed = ((await rpc('tools/list')).body!.result as { tools: Json[] }).tools;
    const search = listed.find((t) => t.name === 'search_materials')!;
    const region = (search.inputSchema as { properties: Record<string, { enum?: string[] }> }).properties.region!;
    expect(region.enum).to.eql(['US', 'UK', 'EU', 'AU', 'JP']);
  });

  it('analyze_recipe gives the unity formula the app works out', async () => {
    const result = await data('analyze_recipe', { lines: LINES });
    const lines = LINES.map((line) => ({ material: findMaterial(line.material)!, amount: line.amount }));
    const expected = chemistry.calculateUMF(lines);
    expect(result.unityFormula.SiO2).to.equal(Number(expected.umf.SiO2!.toFixed(3)));
    expect(result.groups.R2O + result.groups.RO).to.be.closeTo(1, 0.002);
    expect(result.silicaToAlumina).to.equal(Number(expected.siAlRatio!.toFixed(2)));
    expect(result.expansion).to.be.a('number');
  });

  it('analyze_recipe takes a material by its analysis, and names the ones it cannot find', async () => {
    const custom = await data('analyze_recipe', {
      lines: [
        { material: 'My local feldspar', amount: 60, analysis: { SiO2: 68, Al2O3: 18, K2O: 10, Na2O: 3 }, loi: 0.5 },
        { material: 'Whiting', amount: 20 },
        { material: 'Silica', amount: 20 }
      ]
    });
    expect(custom.unityFormula.K2O).to.be.above(0);
    const unknown = await call('analyze_recipe', { lines: [{ material: 'Custer Feldspar', amount: 50 }] });
    expect(unknown.isError).to.equal(true);
    expect(unknown.content[0]!.text).to.include('Custer Feldspar').and.include('Custer Spar');
  });

  it('reads a trace of a material as the amount it is, in a recipe, a blend and a range', async () => {
    // String(0.0000001) is "1e-7", which the chemistry refuses: analyze_recipe said "Invalid amount".
    const traced = [...LINES, { material: 'Talc', amount: 0.0000001 }];
    const trace = await data('analyze_recipe', { lines: traced });
    expect(trace.unityFormula).to.eql((await data('analyze_recipe', { lines: LINES })).unityFormula);
    // A tile with 1e-6 % of talc or less had no unity formula: here all but the last.
    const blend = await data('blend_recipes', {
      a: [...LINES, { material: 'Talc', amount: 0.000001 }],
      b: LINES,
      steps: 11
    });
    expect(blend.tiles.filter((tile: Json) => tile.problem).map((tile: Json) => tile.number)).to.eql([]);
    const vary = await data('vary_material', { recipe: traced, material: 'Whiting', to: 10, steps: 3 });
    expect(vary.tiles.filter((tile: Json) => tile.problem).map((tile: Json) => tile.number)).to.eql([]);
  });

  it(`takes at most ${MOST_LINES} lines`, async () => {
    const lines = Array.from({ length: MOST_LINES + 1 }, () => ({ material: 'Silica', amount: 1 }));
    const answer = await rpc('tools/call', { name: 'analyze_recipe', arguments: { lines } });
    const result = answer.body!.result as ToolResult | undefined;
    // A refusal either way: a protocol error or a tool error, never an answer.
    expect(Boolean(answer.body!.error) || result?.isError === true).to.equal(true);
  });

  it('check_limits gives the app’s cautions as data and words, in the language asked', async () => {
    const lines = [
      { material: 'Custer Spar', amount: 70 },
      { material: 'Whiting', amount: 10 },
      { material: 'Silica', amount: 20 }
    ];
    const english = await data('check_limits', { lines, firing: { cone: '6' } });
    expect(english).to.include({ band: 'mid', celsius: 1222 });
    expect(english.limitSet.id).to.equal('glazecalc');
    const checks = english.cautions.map((c: { check: string }) => c.check);
    expect(checks).to.include('alkali').and.include('clay-low');
    const alkali = english.cautions.find((c: { check: string }) => c.check === 'alkali');
    expect(alkali).to.include({ severity: 'likely', quantity: 'K2O+Na2O', direction: 'above' });
    expect(alkali.text).to.match(/[a-z]/);

    const german = await data('check_limits', { lines, firing: { fahrenheit: 2232 }, language: 'de-AT' });
    const deAlkali = german.cautions.find((c: { check: string }) => c.check === 'alkali');
    expect(deAlkali.text).to.not.equal(alkali.text);
    // A language not offered is answered in English.
    const other = await data('check_limits', { lines, firing: { cone: '6' }, language: 'xx' });
    expect(other.cautions.find((c: { check: string }) => c.check === 'alkali').text).to.equal(alkali.text);

    const lowFire = await data('check_limits', {
      lines: [
        { material: 'Ferro Frit 3134', amount: 80 },
        { material: 'EPK', amount: 5 },
        { material: 'Silica', amount: 15 }
      ],
      firing: { cone: '04' }
    });
    expect(lowFire.band).to.equal('low');
    expect(lowFire.cautions.map((c: { check: string }) => c.check)).to.include('alumina-low');

    const badCone = await call('check_limits', { lines, firing: { cone: '43' } });
    expect(badCone.isError).to.equal(true);
    expect(badCone.content[0]!.text).to.include('1 … 42');
    // Every half cone it takes, 31½ and 32½ too.
    expect(badCone.content[0]!.text).to.include('05.5, 1.5 to 15.5, 31.5 and 32.5');
    for (const cone of ['05.5', '15.5', '31.5', '32.5']) {
      expect((await call('check_limits', { lines, firing: { cone } })).isError, cone).to.not.equal(true);
    }
    const badSk = await call('check_limits', { lines, firing: { cone: '26', chart: 'sk' } });
    expect(badSk.isError).to.equal(true);
    expect(badSk.content[0]!.text).to.include('SK 022 to SK 20');
    const badSet = await call('check_limits', { lines, limitSet: 'nope' });
    expect(badSet.isError).to.equal(true);
  });

  it('check_limits takes every Orton cone to 42 and SK to 20, in the band the recipe page gives it', async () => {
    const lines = [
      { material: 'Custer Spar', amount: 30 },
      { material: 'Whiting', amount: 20 },
      { material: 'EPK', amount: 25 },
      { material: 'Silica', amount: 25 }
    ];
    // Cone 10 and 11, high fire: the staging test's "Cone 10 is not in Glazecalc's Orton chart" no more.
    const ten = await data('check_limits', { lines, firing: { cone: '10' }, limitSet: 'hesselberth-roy' });
    expect(ten).to.include({ band: 'high', celsius: 1305 });
    expect(ten).to.not.have.property('limitsNote');
    expect(ten.coneFit.verdict).to.not.equal('skipped');
    const eleven = await data('check_limits', { lines, firing: { cone: '11' }, limitSet: 'hesselberth-roy' });
    expect(eleven).to.include({ band: 'high', celsius: 1315 });
    expect(eleven.coneFit).to.include({ verdict: 'skipped', skipped: 'aboveChart' });
    // The app's own set reads cone 10 by its mid fire figures, as before.
    expect((await data('check_limits', { lines, firing: { cone: '10' }, limitSet: 'glazecalc' })).band).to.equal('mid');
    // Cone 12 up, 'top': no limit set has figures, so no range is checked and the answer says why.
    for (const cone of ['12', '14', '14.5', '15', '16', '42']) {
      for (const limitSet of ['hesselberth-roy', 'glazecalc']) {
        const top = await data('check_limits', { lines, firing: { cone }, limitSet });
        expect(top.band, `${cone} ${limitSet}`).to.equal('top');
        expect(top.limitsNote).to.include('cone 12 up');
        const ranged = ['boron-high', 'alumina-low', 'alkali', 'magnesia', 'boron-short'];
        expect(top.cautions.map((c: { check: string }) => c.check).filter((c: string) => ranged.includes(c))).to.eql(
          []
        );
        expect(top.coneFit).to.include({ verdict: 'skipped', skipped: 'aboveChart' });
      }
    }
    // A cone's figure where the chart has one: 14 at 1366 °C, 15 at 1431 °C; none from 16 up.
    expect((await data('check_limits', { lines, firing: { cone: '14' } })).celsius).to.equal(1366);
    expect((await data('check_limits', { lines, firing: { cone: '15' } })).celsius).to.equal(1431);
    expect(await data('check_limits', { lines, firing: { cone: '16' } })).to.not.have.property('celsius');
    // "5½" is read as the half cone; "cone 6" as cone 6.
    expect((await data('check_limits', { lines, firing: { cone: '5½' } })).celsius).to.equal(1209);
    expect((await data('check_limits', { lines, firing: { cone: 'cone 6' } })).celsius).to.equal(1222);
    // And as paste-in and the recipe page read a cone (lib/cones/firing.js): "^6", "Δ6", "C/6", other digits.
    for (const cone of ['^6', 'Δ6', '∆ 6', 'C/6', 'c6', 'Cone ٦', '６']) {
      expect((await data('check_limits', { lines, firing: { cone } })).celsius, cone).to.equal(1222);
    }
    expect((await data('convert_cone_temperature', { cone: '^05½' })).cone).to.equal('05.5');
    expect((await data('check_limits', { lines, firing: { cone: 'SK-8', chart: 'sk' } })).celsius).to.equal(1198);
    // One cone of the chart asked for: never a range, a firing word, or another chart's cone read as this one's.
    for (const cone of ['^6-7', 'Δ6 ox', 'cone 4,5', 'SK 8']) {
      expect((await call('check_limits', { lines, firing: { cone } })).isError, cone).to.equal(true);
    }
    for (const cone of ['SK 8', 'SK8', '6a']) {
      const skAsOrton = await call('convert_cone_temperature', { cone });
      expect(skAsOrton.content[0]!.text, cone).to.include('give chart "sk"');
    }
    expect((await call('check_limits', { lines, firing: { cone: '^6', chart: 'sk' } })).isError).to.equal(true);
    // A temperature that hot is 'top' too, up to 1600 °C (2912 °F).
    expect((await data('check_limits', { lines, firing: { celsius: 1450 } })).band).to.equal('top');
    expect((await data('check_limits', { lines, firing: { fahrenheit: 2900 } })).band).to.equal('top');
    expect((await call('check_limits', { lines, firing: { celsius: 1700 } })).isError).to.equal(true);
  });

  it('check_limits reads an SK cone in the band the recipe page gives it, not by its JIS figure', async () => {
    const lines = [
      { material: 'Custer Spar', amount: 30 },
      { material: 'Whiting', amount: 20 },
      { material: 'EPK', amount: 25 },
      { material: 'Silica', amount: 25 }
    ];
    // SK 8 is 1250 °C by JIS, but bends near Orton 5 in Kyoto's kiln: mid fire, at Kyoto's 1198 °C.
    const sk8 = await data('check_limits', { lines, firing: { cone: '8', chart: 'sk' }, limitSet: 'hesselberth-roy' });
    expect(sk8).to.include({ band: 'mid', celsius: 1198 });
    expect(sk8.coneFit.against.ends[0]).to.include({ scale: 'sk', cone: '8', band: 'mid' });
    // SK 6 is the chart's SK 6a; SK 12 stands for Orton 10; SK 14 up is past every set's figures.
    expect((await data('check_limits', { lines, firing: { cone: '6', chart: 'sk' } })).band).to.equal('mid');
    expect(
      (await data('check_limits', { lines, firing: { cone: '12', chart: 'sk' }, limitSet: 'hesselberth-roy' })).band
    ).to.equal('high');
    for (const cone of ['14', '15', '16', '20']) {
      const sk = await data('check_limits', { lines, firing: { cone, chart: 'sk' } });
      expect(sk.band, 'SK ' + cone).to.equal('top');
      expect(sk.coneFit.skipped, 'SK ' + cone).to.equal('aboveChart');
    }
  });

  it('check_limits follows the account’s own limit set for a token that may read preferences, unless one is asked for', async () => {
    const lines = [
      { material: 'Custer Spar', amount: 70 },
      { material: 'Whiting', amount: 10 },
      { material: 'Silica', amount: 20 }
    ];
    const { user } = await makeUser();
    const headers = bearer(await makeToken(user));
    // Nothing saved: the account's default, the recipe page's (hesselberth-roy).
    expect((await data('check_limits', { lines, firing: { cone: '6' } }, headers)).limitSet.id).to.equal(
      'hesselberth-roy'
    );
    await User.updateOne({ _id: user._id }, { $set: { 'preferences.limitSet': 'glazecalc' } });
    expect((await data('check_limits', { lines, firing: { cone: '6' } }, headers)).limitSet.id).to.equal('glazecalc');
    await User.updateOne({ _id: user._id }, { $set: { 'preferences.limitSet': 'hesselberth-roy' } });
    expect((await data('check_limits', { lines, firing: { cone: '6' } }, headers)).limitSet.id).to.equal(
      'hesselberth-roy'
    );
    // An argument wins.
    const asked = await data('check_limits', { lines, firing: { cone: '6' }, limitSet: 'glazecalc' }, headers);
    expect(asked.limitSet.id).to.equal('glazecalc');
    // No token, or a token that may not read preferences: the tool's own default.
    expect((await data('check_limits', { lines, firing: { cone: '6' } })).limitSet.id).to.equal('glazecalc');
  });

  it('check_limits says whether the chemistry fits the firing given, with its figures and sources', async () => {
    const fritty = [
      { material: 'Ferro Frit 3134', amount: 80 },
      { material: 'EPK', amount: 5 },
      { material: 'Silica', amount: 15 }
    ];
    // A low-fire glaze fired at 1300 °C: more boron than Katz asks for, less silica and alumina than H&R's least.
    const hot = await data('check_limits', { lines: fritty, firing: { celsius: 1300 } });
    expect(hot.coneFit).to.include({ verdict: 'cooler', looksLike: 'low', strength: 'firm' });
    expect(hot.coneFit.against.ends[0]).to.include({ scale: 'temperature', cone: '1300', band: 'high' });
    expect(hot.coneFit.signals.map((s: { oxide: string; source: string }) => [s.oxide, s.source])).to.eql([
      ['B2O3', 'katz'],
      ['SiO2', 'hesselberth-roy'],
      ['Al2O3', 'hesselberth-roy']
    ]);
    expect(hot.coneFit.text).to.include('looks more like a low-fire glaze than one for 1300 °C');
    expect(hot.coneFit.text).to.include('a guide, not a test');
    expect(hot.coneFit.sources.map((s: { title: string }) => s.title).join(' ')).to.include('Katz');
    // The same figures whichever limit set is chosen.
    const set = await data('check_limits', { lines: fritty, firing: { celsius: 1300 }, limitSet: 'glazecalc' });
    expect(set.coneFit.verdict).to.equal('cooler');
    // Much soda and potash: the figures do not reach it. No firing: no check.
    const alkaline = [
      { material: 'Custer Spar', amount: 70 },
      { material: 'Whiting', amount: 10 },
      { material: 'Silica', amount: 20 }
    ];
    const skipped = await data('check_limits', { lines: alkaline, firing: { cone: '6' } });
    expect(skipped.coneFit).to.include({ verdict: 'skipped', skipped: 'alkali' });
    expect(skipped.coneFit.text).to.include("can't compare");
    expect(await data('check_limits', { lines: alkaline })).to.not.have.property('coneFit');
    // An SK cone with no measured bend says so.
    const sk = await data('check_limits', { lines: fritty, firing: { cone: '6a', chart: 'sk' } });
    expect(sk.coneFit).to.include({ verdict: 'skipped', skipped: 'noTemperature' });
  });

  it('judges the cone fit on the unity formula as worked out, not as rounded for the answer', async () => {
    // Lithium carbonate for 0.0997 Li2O: under the 0.1 from which the cone check cannot judge lithium, so the recipe
    // page judges it. Rounded to three places, as the answers give it, it is 0.1, and the tools skipped it.
    const lines = [
      { material: 'Custer Spar', amount: 30 },
      { material: 'Whiting', amount: 20 },
      { material: 'EPK Kaolin', amount: 20 },
      { material: 'Silica', amount: 30 },
      { material: 'Lithium Carbonate', amount: 2.0442 }
    ];
    const worked = chemistry.calculateUMF(
      lines.map((line) => ({ material: findMaterial(line.material)!, amount: line.amount }))
    );
    expect(worked.umf.Li2O).to.be.within(0.0996, 0.0998);
    const checked = await data('check_limits', { lines, firing: { cone: '6' } });
    expect(checked.unityFormula.Li2O).to.equal(0.1);
    expect(checked.coneFit).to.include({ verdict: 'fits' }).and.not.have.property('skipped');
    const blend = await data('blend_recipes', { a: lines, b: lines, steps: 2, firing: { cone: '6' } });
    expect(blend.tiles.map((tile: Json) => tile.coneFit)).to.eql(['fits', 'fits']);
    // A saved recipe, as get_recipe reads it.
    const potter = await makeUser();
    const made = await api()
      .post('/recipe/create')
      .set({ Authorization: 'Bearer ' + potter.token })
      .send({
        title: 'Lithium satin',
        materials: lines.map((line) => ({ ...findMaterial(line.material)!, amount: String(line.amount) }))
      });
    expect(made).to.have.status(200);
    const saved = await data(
      'get_recipe',
      { id: made.body._id, firing: { cone: '6' } },
      bearer(await makeToken(potter.user))
    );
    expect(saved.analysis.unityFormula.Li2O).to.equal(0.1);
    expect(saved.coneFit).to.include({ verdict: 'fits' }).and.not.have.property('skipped');
  });

  it('check_limits names every limit set it takes', async () => {
    const tools = ((await rpc('tools/list')).body!.result as { tools: Json[] }).tools;
    const tool = tools.find((t) => t.name === 'check_limits')!;
    const described = tool.inputSchema.properties.limitSet.description as string;
    for (const id of Object.keys(recipe.LIMIT_SETS)) expect(described).to.include(`"${id}"`);
  });

  it('specific_gravity_water works out the SG, the water to add or pour off, and what a bucket holds', async () => {
    const thick = await data('specific_gravity_water', { gramsPer100ml: 160, litres: 10, target: 1.45 });
    expect(thick.sg).to.equal(1.6);
    // 10 L × (1.6 − 1.45) ÷ 0.45 = 3.33 L of water to add.
    expect(thick.waterToAddLitres).to.equal(3.33);
    // Nothing is assumed for the dry materials, so no dry weights without their SG.
    expect(thick).not.to.have.property('drySg');
    expect(thick).not.to.have.property('dryGlazePerLitreKg');
    expect(thick).not.to.have.property('bucket');
    const given = await data('specific_gravity_water', { gramsPer100ml: 160, litres: 10, target: 1.45, drySg: 2.5 });
    // The same water to add whatever the dry SG.
    expect(given.waterToAddLitres).to.equal(3.33);
    // Brongniart at dry SG 2.5: (1.6 − 1) × 2.5 ÷ 1.5 = 1 kg a litre.
    expect(given.dryGlazePerLitreKg).to.equal(1);
    expect(given.bucket).to.eql({ litres: 10, dryGlazeKg: 10, waterKg: 6 });
    const thin = await data('specific_gravity_water', { sg: 1.3, litres: 10, target: 1.45 });
    expect(thin.waterToAddLitres).to.be.below(0);
    expect(thin.note).to.match(/pour off/);
    const same = await data('specific_gravity_water', { sg: 1.45, litres: 10, target: 1.45 });
    expect(same.waterToAddLitres).to.equal(0);
    expect(same.note).to.match(/already/);
    // The recipe page's figure (lib/recipe/slurry.js), as the page writes it: to the gram under a kilogram, else to 10 g.
    for (const [litres, sg, target, figure] of [
      [10, 1.6, 1.45, 3.33],
      [3.5, 1.38, 1.47, -0.67],
      [2, 1.5, 1.45, 0.222],
      [250, 1.52, 1.5, 10]
    ] as const) {
      const answer = await data('specific_gravity_water', { sg, litres, target });
      const water = recipe.waterToReach(litres, sg, target, null)!;
      expect(answer.waterToAddLitres).to.equal(figure);
      expect(answer.waterToAddLitres).to.equal(Number(water.toFixed(Math.abs(water) < 1 ? 3 : 2)));
    }
    expect((await call('specific_gravity_water', { sg: 1.4, gramsPer100ml: 140 })).isError).to.equal(true);
    expect((await call('specific_gravity_water', {})).isError).to.equal(true);
    expect((await call('specific_gravity_water', { sg: 2.4, drySg: 2.2 })).isError).to.equal(true);
  });

  it('specific_gravity_water says the slurry is at the SG already exactly when the recipe page does', async () => {
    // A litre at SG 1.452 takes 4.4 mL of water to reach 1.45: the page says to add 4 g, and so does the tool, to the
    // gram. Rounded to 0.01 L first, it said the glaze was already there.
    const litre = await data('specific_gravity_water', { sg: 1.452, litres: 1, target: 1.45 });
    expect(litre.waterToAddLitres).to.equal(0.004);
    expect(litre.note).to.match(/^Add the water/);
    // 100 L weighing 145.02 g a 100 mL is 44 mL from 1.45, under half a gram a litre: the page says it is there
    // already, and so does the tool. It said to add 0.04 L.
    const bucket = await data('specific_gravity_water', { gramsPer100ml: 145.02, litres: 100, target: 1.45 });
    expect(bucket.waterToAddLitres).to.equal(0);
    expect(bucket.note).to.match(/already/);
    // On either side of the page's rule, worked out here: the water is litres × (SG − target) ÷ (target − 1), and the
    // slurry is there already under half a gram of it a litre either way, or under half a gram in a bucket under a
    // litre, which the page writes to the gram: it never says to add 0 g, nor the tool 0 L.
    for (const [litres, sg, target, water, note] of [
      // 0.5 × 0.01 ÷ 1 = 5 g.
      [0.5, 2.01, 2, 0.005, /^Add the water/],
      // 0.5 × 0.0004 ÷ 0.45 = 0.44 g: there already. It said to add the water, 0 L of it.
      [0.5, 1.4504, 1.45, 0, /already/],
      // 0.5 × 0.0005 ÷ 0.45 = 0.56 g, a gram to the gram.
      [0.5, 1.4505, 1.45, 0.001, /^Add the water/],
      [0.5, 1.4495, 1.45, -0.001, /pour off/],
      // 0.1 × −0.0014 ÷ 0.3 = −0.47 g: there already. It said to pour off 0 L.
      [0.1, 1.2986, 1.3, 0, /already/],
      // 1 × 0.002 ÷ 0.45 = 4.4 g.
      [1, 1.452, 1.45, 0.004, /^Add the water/],
      // 12 × −0.0002 ÷ 0.4502 = −5.3 g, under 6 g.
      [12, 1.45, 1.4502, 0, /already/],
      // 100 × 0.0002 ÷ 0.45 = 44 g, under 50 g; 100 × 0.0012 ÷ 0.45 = 267 g.
      [100, 1.4502, 1.45, 0, /already/],
      [100, 1.4512, 1.45, 0.267, /^Add the water/],
      [1000, 1.45, 1.45, 0, /already/]
    ] as const) {
      const answer = await data('specific_gravity_water', { sg, litres, target });
      expect(answer.waterToAddLitres, `${litres} L from ${sg} to ${target}`).to.equal(water);
      expect(answer.note, `${litres} L from ${sg} to ${target}`).to.match(note);
    }
  });

  it('specific_gravity_water estimates the dry SG from a recipe, saying how, and a drySg given wins', async () => {
    const lines = [
      { material: 'Custer Spar', amount: 40 },
      { material: 'Whiting', amount: 20 },
      { material: 'EPK Kaolin', amount: 20 },
      { material: 'Silica', amount: 20 }
    ];
    const estimated = await data('specific_gravity_water', { sg: 1.5, litres: 10, target: 1.45, lines });
    expect(estimated.drySg).to.be.closeTo(2.63, 0.01);
    expect(estimated.drySgBasis).to.equal('mixed');
    expect(estimated.drySgNote).to.match(/estimate/i);
    expect(estimated).to.have.property('bucket');
    // The same recipe in hundred-millionths: String(0.0000002) is "2e-7", which the estimate read as no amount
    // ("No estimate: the lines have no amounts").
    const tiny = lines.map((line) => ({ ...line, amount: line.amount / 100000000 }));
    const traced = await data('specific_gravity_water', { sg: 1.5, litres: 10, target: 1.45, lines: tiny });
    expect([traced.drySg, traced.drySgBasis]).to.eql([estimated.drySg, estimated.drySgBasis]);
    const given = await data('specific_gravity_water', { sg: 1.5, litres: 10, drySg: 2.5, lines });
    expect(given.drySg).to.equal(2.5);
    expect(given).not.to.have.property('drySgBasis');
    const unknown = await data('specific_gravity_water', {
      sg: 1.5,
      litres: 10,
      target: 1.45,
      lines: [...lines, { material: 'Gerstley Borate', amount: 30 }]
    });
    expect(unknown.drySgBasis).to.equal('none');
    expect(unknown.drySgNote).to.match(/Gerstley Borate/);
    expect(unknown).not.to.have.property('drySg');
    expect(unknown.waterToAddLitres).to.equal(1.11);
  });

  it('specific_gravity_water reads additives and unknown names into the estimate and never loses the water', async () => {
    const lines = [
      { material: 'Custer Spar', amount: 40 },
      { material: 'Whiting', amount: 20 },
      { material: 'EPK Kaolin', amount: 20 },
      { material: 'Silica', amount: 20 }
    ];
    const base = await data('specific_gravity_water', { sg: 1.5, litres: 10, target: 1.45, lines });
    // Bentonite is an additive: found, left out (2%), and the estimate stands.
    const bentonite = await data('specific_gravity_water', {
      sg: 1.5,
      litres: 10,
      target: 1.45,
      lines: [...lines, { material: 'Bentonite', amount: 2 }]
    });
    expect(bentonite.drySg).to.equal(base.drySg);
    expect(bentonite.drySgNote).to.match(/Bentonite/);
    expect(bentonite.waterToAddLitres).to.equal(1.11);
    // A name in neither library is counted as unknown, not refused.
    const mystery = await data('specific_gravity_water', {
      sg: 1.5,
      litres: 10,
      target: 1.45,
      lines: [...lines, { material: 'Grandad’s mystery ash', amount: 30 }]
    });
    expect(mystery.drySgBasis).to.equal('none');
    expect(mystery.drySgNote).to.match(/mystery ash/);
    expect(mystery.waterToAddLitres).to.equal(1.11);
    // A line with its own analysis is not the standard Whiting: no SG by its name.
    const own = await data('specific_gravity_water', {
      sg: 1.5,
      litres: 10,
      target: 1.45,
      lines: [{ material: 'Whiting', amount: 100, analysis: { CaO: 56, SiO2: 2 } }]
    });
    expect(own.drySgBasis).to.equal('none');
    expect(own).not.to.have.property('drySg');
    expect(own.waterToAddLitres).to.equal(1.11);
  });

  it('specific_gravity_water sets aside an estimate the slurry is not under, but refuses a drySg given', async () => {
    // Borax alone estimates at 1.71: a slurry at 1.8 cannot be over its own dry materials.
    const lines = [{ material: 'Borax', amount: 100 }];
    const over = await data('specific_gravity_water', { sg: 1.8, litres: 10, target: 1.45, lines });
    expect(over).not.to.have.property('drySg');
    expect(over).not.to.have.property('bucket');
    expect(over.drySgNote).to.match(/not under the estimated 1\.71/);
    expect(over.waterToAddLitres).to.equal(7.78);
    const targetOver = await data('specific_gravity_water', { sg: 1.5, litres: 10, target: 1.8, lines });
    expect(targetOver).not.to.have.property('drySg');
    expect(targetOver.drySgNote).to.match(/target SG is not under/);
    expect(targetOver.waterToAddLitres).to.equal(-3.75);
    expect((await call('specific_gravity_water', { sg: 1.8, litres: 10, drySg: 1.71, lines })).isError).to.equal(true);
  });

  it('convert_cone_temperature reads the Orton and SK charts', async () => {
    const six = await data('convert_cone_temperature', { cone: '6' });
    expect(six).to.include({ celsius: 1222, fahrenheit: 2232 });
    expect(six.basis).to.equal("Orton's older chart, large cones at 150 °C an hour");
    // Orton's current figures beside it, by heating rate.
    expect(six.ortonCurrent.selfSupporting).to.eql({ 15: 1185, 60: 1222, 150: 1243 });
    expect(six.ortonCurrent.large).to.eql({ 60: 1220, 150: 1241 });
    const sk = recipe.inScale(1230, 'F');
    expect(await data('convert_cone_temperature', { cone: '7', chart: 'sk' })).to.include({
      celsius: 1230,
      fahrenheit: sk
    });
    const near = await data('convert_cone_temperature', { celsius: 1060 });
    expect(near.nearestOrton[0]).to.eql({ cone: '04', celsius: 1060 });
    expect(near.fahrenheit).to.equal(1940);
    expect((await call('convert_cone_temperature', {})).isError).to.equal(true);
    expect((await call('convert_cone_temperature', { cone: '99' })).isError).to.equal(true);
  });

  it('convert_cone_temperature goes as high as the charts do: Orton to cone 15, SK to SK 20, and says so past them', async () => {
    const fourteen = await data('convert_cone_temperature', { cone: '14' });
    expect(fourteen).to.include({ cone: '14', chart: 'orton', celsius: 1366, fahrenheit: 2491 });
    // Orton's own: self-supporting 1351, 1365, 1384; large 1388 at 60 °C an hour and 1366 at 150, made differently.
    expect(fourteen.ortonCurrent).to.deep.include({
      selfSupporting: { 15: 1351, 60: 1365, 150: 1384 },
      large: { 60: 1388, 150: 1366 },
      largeDiffers: true
    });
    const fifteen = await data('convert_cone_temperature', { cone: '15' });
    expect(fifteen).to.include({ celsius: 1431, fahrenheit: 2608 });
    // Orton publishes nothing for cone 15 today, while highCone carries Olsen's large & PCE figures.
    expect(fifteen).to.not.have.property('ortonCurrent');
    expect(fifteen.highCone).to.deep.include({ large: { 60: 1424, 150: 1431 }, pce150: 1430 });
    const sixteen = await data('convert_cone_temperature', { cone: '16' });
    expect(sixteen).to.include({ cone: '16', celsius: null, fahrenheit: null });
    expect(sixteen.note).to.include('publishes no temperature');
    expect(sixteen.highCone).to.deep.include({ large: { 60: 1455, 150: 1473 }, pce150: 1491 });
    const fortyTwo = await data('convert_cone_temperature', { cone: '42' });
    expect(fortyTwo.highCone).to.deep.include({ pce150: 2015, approximate: true });
    const twentyOne = await data('convert_cone_temperature', { cone: '21' });
    expect(twentyOne).to.not.have.property('highCone');
    expect(twentyOne.note).to.include('publishes no temperature');
    const half = await data('convert_cone_temperature', { cone: '14½' });
    expect(half).to.include({ cone: '14.5', celsius: 1399 });
    expect(half.basis).to.include('halfway');
    // A temperature finds cone 15 at the chart's top.
    const hot = await data('convert_cone_temperature', { celsius: 1431 });
    expect(hot.nearestOrton[0]).to.eql({ cone: '15', celsius: 1431 });
    expect(hot.nearestSk[0]).to.eql({ cone: '15', celsius: 1435 });
    // SK by the standard's nominal figures, to SK 20.
    expect(await data('convert_cone_temperature', { cone: '16', chart: 'sk' })).to.include({ celsius: 1460 });
    expect(await data('convert_cone_temperature', { cone: 'SK 20', chart: 'sk' })).to.include({
      cone: '20',
      celsius: 1530
    });
    expect((await call('convert_cone_temperature', { cone: '26', chart: 'sk' })).isError).to.equal(true);
    expect((await call('convert_cone_temperature', { cone: '43' })).isError).to.equal(true);
    const listed = ((await rpc('tools/list')).body!.result as { tools: Json[] }).tools;
    const described = listed.find((t) => t.name === 'convert_cone_temperature')!.description as string;
    expect(described).to.include('022 to 42').and.include('SK 022 to SK 20');
    expect(described).to.not.include('06 to 6');
  });

  it("convert_cone_temperature says cone 05½ is Orton's 2016 figure, and the other half cones halfway", async () => {
    // 05½ is the one half cone Orton's 2016 chart gives large cones a figure for, 1023 °C at 150 °C an hour, as the
    // recipe page says. It was described as put halfway between its neighbours on the older chart, which has no half
    // cones.
    const half = await data('convert_cone_temperature', { cone: '05½' });
    expect(half).to.include({ cone: '05.5', celsius: 1023 });
    expect(half.basis).to.equal("Orton's 2016 chart, large cones at 150 °C an hour");
    // Every other half cone is halfway on the older chart, as before, and a whole cone is that chart's.
    expect((await data('convert_cone_temperature', { cone: '5½' })).basis).to.equal(
      "Orton's older chart, large cones at 150 °C an hour, a half cone put halfway between its neighbours"
    );
    expect((await data('convert_cone_temperature', { cone: '05' })).basis).to.equal(
      "Orton's older chart, large cones at 150 °C an hour"
    );
    // The tool's description says so too.
    const listed = ((await rpc('tools/list')).body!.result as { tools: Json[] }).tools;
    const described = listed.find((t) => t.name === 'convert_cone_temperature')!.description as string;
    expect(described).to.include("cone 05.5, which that chart lacks, is Orton's 2016 figure");
    expect(described).to.include('the other half cones are put halfway between their neighbours');
  });

  it('suggest_substitutes swaps old materials and suggests amounts', async () => {
    resetFits();
    const result = await data('suggest_substitutes', {
      lines: [
        { material: 'Gerstley Borate', amount: 30 },
        { material: 'Custer Spar', amount: 30 },
        { material: 'EPK', amount: 15 },
        { material: 'Silica', amount: 25 }
      ],
      region: 'US'
    });
    expect(result.swaps.map((s: { from: string }) => s.from))
      .to.include('Gerstley Borate')
      .and.include('Custer Spar');
    const names = result.recipe.map((line: { material: string }) => line.material);
    expect(names).to.not.include('Gerstley Borate');
    expect(new Set(names).size, 'each material once').to.equal(names.length);
    expect(result.changes.join(' ')).to.include('→');
    const modern = await data('suggest_substitutes', {
      lines: [
        { material: 'Silica', amount: 20 },
        { material: 'Whiting', amount: 20 }
      ]
    });
    expect(modern.swaps).to.eql([]);
  });

  it('suggest_substitutes gives the amounts the page gives, even when the plan takes much of the work', async function () {
    this.timeout(60000);
    resetFits();
    // Two old materials leave eight oxides short, and 38 materials given by analysis make every fit
    // the plan ranks with large: the plan alone takes about two thirds of the work allowed.
    const frac = (x: number) => x - Math.floor(x);
    const mixes = Array.from({ length: 38 }, (_, k) => {
      const ti = +(30 + 30 * frac((k + 1) * 0.618034)).toFixed(2);
      const sn = +(10 + 30 * frac((k + 1) * 0.414214)).toFixed(2);
      return {
        material: 'Opacifier mix ' + (k + 1),
        amount: +(0.2 + frac((k + 1) * 0.754878)).toFixed(2),
        analysis: { TiO2: ti, SnO2: sn, CeO2: +(100 - ti - sn).toFixed(2) }
      };
    });
    const lines = [
      { material: 'Lepidolite', amount: 7.62 },
      { material: 'Ferro Frit 9146 (zircon white)', amount: 7.85 },
      ...mixes
    ];
    const result = await data('suggest_substitutes', { lines });
    // As the page works it out: the plan, then the amounts for the first choice of each, each on its own meter.
    const records = resolveLines(lines);
    const plan = recipe.planSuggestion<MaterialRecord>(records, findMaterial, standardMaterials(), '');
    const bringIn = plan.shortfalls
      .map((s) => (s.choices[0] ? findMaterial(s.choices[0].name) : undefined))
      .filter((m): m is NonNullable<typeof m> => Boolean(m))
      .filter((m, i, all) => all.findIndex((other) => other.name === m.name) === i);
    const page = recipe.suggestAmounts<MaterialRecord>(records, findMaterial, bringIn, '');
    expect(result.recipe).to.deep.equal(
      page.materials.map((m) => ({ material: m.name, amount: Number(m.amount ?? 0) }))
    );
  });

  it('match_from_materials remakes a recipe from what is given', async () => {
    resetFits();
    const have = ['Minspar 200', 'Whiting', 'EPK', 'Silica'];
    const result = await data('match_from_materials', { lines: LINES, have });
    const allowed = have.map((name) => findMaterial(name)!.name);
    for (const line of result.recipe) if (line.amount > 0) expect(allowed).to.include(line.material);
    const unknown = await call('match_from_materials', { lines: LINES, have: ['Moon dust'] });
    expect(unknown.isError).to.equal(true);
    // Nothing given with a flux: said of the materials, not "Recipe contains no flux oxides" of the recipe.
    const noFlux = await call('match_from_materials', {
      lines: LINES,
      have: ['Silica', 'Calcined Kaolin (theoretical)']
    });
    expect(noFlux.isError).to.equal(true);
    expect(noFlux.content[0].text).to.equal(
      'None of these materials has a flux, such as CaO, K₂O or Na₂O, so no glaze can be made of them.'
    );
  });

  // The staging session's recipe and shelf: an assistant read the solver's score as a wide miss.
  const GERSTLEY = [
    { material: 'Nepheline Syenite (typical)', amount: 40 },
    { material: 'Silica', amount: 25 },
    { material: 'Gerstley Borate', amount: 15 },
    { material: 'EPK', amount: 20 }
  ];
  const ON_HAND = ['Custer Spar', 'Silica', 'Whiting', 'EPK', 'Ferro Frit 3134', 'Talc'];
  type Row = { oxide: string; old: number; new: number; difference: number; percent?: number; verdict: string };

  it('match_from_materials says how near the match comes, oxide by oxide, and in a sentence', async () => {
    resetFits();
    const { report, cautions } = await data('match_from_materials', { lines: GERSTLEY, have: ON_HAND });
    expect(report.closeness.verdict).to.equal('fair');
    expect(report.closeness.summary).to.match(/^Fair: near the old recipe's unity formula, but .* off by more than/);
    expect(report.closeness.summary).to.include('These materials cannot come much nearer.');
    const rows: Row[] = report.closeness.oxides;
    const alumina = rows.find((row) => row.oxide === 'Al2O3')!;
    expect(alumina).to.include({ old: 1.043, verdict: 'close' });
    expect(alumina.new).to.be.closeTo(1.02, 0.01);
    expect(alumina.percent).to.equal(-2);
    expect(rows.map((row) => row.oxide)).to.include.members(['KNaO', 'B2O3', 'SiO2']);
    // The clay it needs, and the check's fix for it.
    expect(cautions.map((c: { check: string }) => c.check)).to.include('clay-high');
    expect(report.capped).to.eql([]);
    // Nothing given has lithia: said plainly.
    const lithium = await data('match_from_materials', {
      lines: [
        { material: 'Lithium Carbonate', amount: 4 },
        { material: 'Custer Spar', amount: 30 },
        { material: 'Whiting', amount: 16 },
        { material: 'EPK', amount: 20 },
        { material: 'Silica', amount: 30 }
      ],
      have: ['Custer Spar', 'Whiting', 'EPK', 'Silica']
    });
    expect(lithium.report.closeness.verdict).to.equal('poor');
    expect(lithium.report.closeness.summary).to.match(/^Poor: Li2O .* so expect a different glaze\./);
    expect(lithium.report.closeness.summary).to.include('Nothing given supplies Li2O.');
    // The server's instructions say to judge a match by it.
    const init = await rpc('initialize', {
      protocolVersion: PROTOCOL,
      capabilities: {},
      clientInfo: { name: 't', version: '1' }
    });
    expect((init.body!.result as { instructions: string }).instructions).to.include('(report.closeness)');
  });

  it('match_from_materials holds raw clay to 20% where that costs little, and allowMore lifts it', async () => {
    resetFits();
    const lines = [
      { material: 'Nepheline Syenite (typical)', amount: 35 },
      { material: 'Silica', amount: 25 },
      { material: 'Whiting', amount: 10 },
      { material: 'EPK', amount: 15 },
      { material: 'Gerstley Borate', amount: 15 }
    ];
    const held = await data('match_from_materials', { lines, have: ON_HAND });
    const [clay] = held.report.capped;
    expect(clay).to.include({ most: 20 });
    expect(clay.materials).to.eql(['EPK Kaolin']);
    expect(clay.wouldBe).to.be.within(21, 23);
    expect(clay.why).to.match(/^raw clay shrinks as the glaze dries/);
    const epk = (result: Json): number =>
      (result.recipe as Array<{ material: string; amount: number }>).find((line) => line.material === 'EPK Kaolin')!
        .amount;
    // By an alias, as the library knows it.
    const more = await data('match_from_materials', { lines, have: ON_HAND, allowMore: ['EPK'] });
    expect(more.report.capped).to.eql([]);
    expect(epk(more)).to.be.above(epk(held));
    const unknown = await call('match_from_materials', { lines, have: ON_HAND, allowMore: ['Moon dust'] });
    expect(unknown.isError).to.equal(true);
  });

  // A cone 6 glossy base's unity formula (Custer Spar 40, Whiting 20, EPK 20, Silica 20).
  const GLOSSY_UNITY = recipe.unityOf(
    recipe.molesOf(LINES.map((line) => ({ ...findMaterial(line.material)!, amount: String(line.amount) })))
  );

  it('solve_target makes a recipe in percent for a target unity formula, and says how near it comes', async () => {
    resetFits();
    const solved = await data('solve_target', {
      target: { kind: 'unity', oxides: GLOSSY_UNITY },
      materials: ['Custer Spar', 'Whiting', 'EPK', 'Silica', 'Talc', 'Ferro Frit 3134']
    });
    const percent = (name: string) =>
      (solved.recipe as Array<{ material: string; percent: number }>).find((line) => line.material === name)?.percent ??
      0;
    expect(percent('Custer Spar')).to.be.closeTo(40, 1);
    expect(percent('EPK Kaolin')).to.be.closeTo(20, 1);
    expect(percent('Ferro Frit 3134')).to.equal(0);
    const total = (solved.recipe as Array<{ percent: number }>).reduce((sum, line) => sum + line.percent, 0);
    expect(total).to.be.closeTo(100, 0.3);
    expect(solved.closeness.verdict).to.equal('close');
    expect(solved.closeness.summary).to.match(/^Close: every oxide of the recipe's unity formula is within/);
    const silica = solved.closeness.oxides.find((row: { oxide: string }) => row.oxide === 'SiO2');
    expect(silica).to.include.keys('target', 'recipe', 'difference', 'percent', 'verdict');
    expect(solved.unityFormula.SiO2).to.be.closeTo(GLOSSY_UNITY.SiO2!, 0.05);
    expect(solved.target.SiO2).to.be.closeTo(GLOSSY_UNITY.SiO2!, 0.001);
    expect(solved.note).to.include('test-fire');
    expect(solved.uses.map((use: { material: string }) => use.material)).to.include('Custer Spar');
  });

  it('solve_target takes an oxide analysis and a firing, and names what nothing given supplies', async () => {
    resetFits();
    // A cone 6 boron glaze's fired analysis, with no boron among the materials.
    const solved = await data('solve_target', {
      target: { kind: 'analysis', oxides: { SiO2: 58, Al2O3: 14, B2O3: 8, CaO: 10, Na2O: 4, K2O: 3 } },
      materials: ['Custer Spar', 'Whiting', 'EPK', 'Silica'],
      firing: { cone: '6' }
    });
    expect(solved.unreachable).to.eql(['B2O3']);
    expect(solved.closeness.verdict).to.equal('poor');
    expect(solved.closeness.summary).to.include('Nothing given supplies B2O3.');
    expect(solved.cautions).to.be.an('array');
    // A unity formula whose fluxes do not add up to 1 is scaled, and says so.
    const doubled = await data('solve_target', {
      target: { kind: 'unity', oxides: { K2O: 0.6, CaO: 1.4, Al2O3: 0.8, SiO2: 6.4 } },
      materials: ['Custer Spar', 'Whiting', 'EPK', 'Silica']
    });
    expect(doubled.scaled).to.include('added up to 2');
    expect(doubled.target.SiO2).to.be.closeTo(3.2, 0.001);
  });

  it('solve_target refuses with words: unknown materials or oxides, KNaO, no flux, on hand without a token', async () => {
    resetFits();
    const refused = async (args: object) => {
      const result = await call('solve_target', args);
      expect(result.isError, JSON.stringify(args)).to.equal(true);
      return result.content[0]!.text;
    };
    const unity = { kind: 'unity', oxides: GLOSSY_UNITY };
    expect(await refused({ target: unity, materials: ['Moon dust'] })).to.include('Not in the library: Moon dust');
    expect(await refused({ target: { kind: 'unity', oxides: { Xx2O: 1 } }, materials: ['Silica'] })).to.equal(
      'Xx2O is not an oxide Glazecalc knows.'
    );
    expect(
      await refused({ target: { kind: 'unity', oxides: { KNaO: 0.3, CaO: 0.7 } }, materials: ['Silica'] })
    ).to.include('not together as KNaO');
    expect(await refused({ target: { kind: 'unity', oxides: { SiO2: 3 } }, materials: ['Silica'] })).to.include(
      'at least one flux'
    );
    expect(await refused({ target: unity })).to.equal('Name the materials to use.');
    expect(await refused({ target: unity, onHand: true })).to.include('need a token or connected app');
    expect(await refused({ target: unity, materials: ['Silica'], mustUse: ['Whiting'] })).to.include(
      'mustUse names materials not given: Whiting'
    );
  });
});

describe('MCP: blend_recipes', () => {
  const GLOSSY = [
    { material: 'Custer Spar', amount: 40 },
    { material: 'Whiting', amount: 20 },
    { material: 'EPK', amount: 15 },
    { material: 'Silica', amount: 25 }
  ];
  const MATTE = [
    { material: 'Custer Spar', amount: 30 },
    { material: 'Dolomite', amount: 25 },
    { material: 'EPK', amount: 25 },
    { material: 'Silica', amount: 20 }
  ];
  const BORON = [
    { material: 'Ferro Frit 3134', amount: 50 },
    { material: 'EPK', amount: 20 },
    { material: 'Silica', amount: 30 }
  ];
  const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

  it('a line blend gives each tile its shares, percent recipe and chemistry, and says it is no test', async () => {
    const result = await data('blend_recipes', { a: GLOSSY, b: MATTE, steps: 5 });
    expect(result).to.include({ kind: 'line', steps: 5, tileCount: 5 });
    expect(result.tiles).to.have.length(5);
    expect(result.note).to.include('not a test result');
    for (const tile of result.tiles) {
      expect(sum(Object.values(tile.shares)), 'shares').to.be.closeTo(1, 1e-3);
      expect(sum(tile.recipe.map((line: { percent: number }) => line.percent)), 'percent').to.be.closeTo(100, 0.1);
      expect(tile.unity.SiO2).to.be.greaterThan(0);
      expect(tile.cautions).to.be.an('array');
      expect(tile).to.not.have.property('coneFit');
    }
    expect(result.tiles[0].shares).to.eql({ A: 1, B: 0 });
    expect(result.tiles[4].shares).to.eql({ A: 0, B: 1 });
    // The first tile is recipe A, whose chemistry analyze_recipe gives.
    const a = await data('analyze_recipe', { lines: GLOSSY });
    expect(result.tiles[0].unity.SiO2).to.equal(a.unityFormula.SiO2);
    expect(result.tiles[0].silicaToAlumina).to.equal(a.silicaToAlumina);
    expect(result.tiles[0].expansion).to.equal(a.expansion);
    expect(result).to.not.have.property('differences');
  });

  it('keeps two corners’ own analyses under one name apart, so each tile is the corners it mixes', async () => {
    // Two wood ashes, analysed apart and given under the same name.
    const a = [
      { material: 'Wood ash', amount: 40, analysis: { CaO: 50, SiO2: 10, MgO: 5 }, loi: 30 },
      { material: 'Silica', amount: 30 },
      { material: 'EPK', amount: 30 }
    ];
    const b = [
      { material: 'Wood ash', amount: 40, analysis: { K2O: 12, SiO2: 55, Al2O3: 10, CaO: 15 }, loi: 5 },
      { material: 'Silica', amount: 30 },
      { material: 'EPK', amount: 30 }
    ];
    const result = await data('blend_recipes', { a, b, steps: 3 });
    const both = [{ ...a[0]!, amount: 20 }, a[1], a[2], { ...b[0]!, amount: 20 }];
    const [onlyA, half, onlyB] = await Promise.all(
      [a, both, b].map(async (lines) => (await data('analyze_recipe', { lines })).unityFormula)
    );
    // The middle tile has both ashes, 20 each. They were one line with A's chemistry, and all B was A's ash too.
    expect(result.tiles[1].recipe).to.eql([
      { material: 'Wood ash', percent: 20 },
      { material: 'Silica', percent: 30 },
      { material: 'EPK Kaolin', percent: 30 },
      { material: 'Wood ash', percent: 20 }
    ]);
    for (const [i, unity] of [onlyA, half, onlyB].entries()) {
      const tile = result.tiles[i].unity;
      expect([tile.SiO2, tile.Al2O3, tile.fluxes.CaO, tile.fluxes.K2O], 'tile ' + (i + 1)).to.eql([
        unity.SiO2,
        unity.Al2O3,
        unity.CaO,
        unity.K2O
      ]);
    }
  });

  it('a triaxial blend of n rows has n(n+1)/2 tiles with three shares each', async () => {
    const result = await data('blend_recipes', { a: GLOSSY, b: MATTE, c: BORON, steps: 4 });
    expect(result).to.include({ kind: 'triaxial', tileCount: 10 });
    for (const tile of result.tiles) {
      expect(Object.keys(tile.shares)).to.eql(['A', 'B', 'C']);
      expect(sum(Object.values(tile.shares)), 'shares').to.be.closeTo(1, 1e-3);
    }
    expect(result.tiles[0].shares).to.eql({ A: 1, B: 0, C: 0 });
    expect(result.tiles.at(-1).shares).to.eql({ A: 0, B: 0, C: 1 });
    // Boron comes only from corner C, so it rises down the triangle.
    expect(result.tiles[0].unity.B2O3).to.equal(0);
    expect(result.tiles.at(-1).unity.B2O3).to.be.greaterThan(0);
  });

  it('takes a firing: a coneFit verdict on every tile, and the limit set chosen', async () => {
    const result = await data('blend_recipes', {
      a: GLOSSY,
      b: BORON,
      steps: 3,
      firing: { cone: '6' },
      limitSet: 'hesselberth-roy'
    });
    expect(result).to.include({ limitSet: 'hesselberth-roy', celsius: 1222 });
    for (const tile of result.tiles) expect(tile.coneFit, 'tile ' + tile.number).to.be.a('string');
    const other = await data('blend_recipes', { a: GLOSSY, b: BORON, steps: 3, firing: { cone: '6' } });
    expect(other.limitSet).to.equal('glazecalc');
    const bad = await call('blend_recipes', { a: GLOSSY, b: BORON, limitSet: 'nonsense' });
    expect(bad.isError).to.equal(true);
  });

  it('blends for a porcelain firing past cone 11 with no band limits, and says why', async () => {
    const result = await data('blend_recipes', { a: GLOSSY, b: MATTE, steps: 3, firing: { cone: '14' } });
    expect(result).to.include({ limitBand: 'top', celsius: 1366 });
    expect(result.limitsNote).to.include('cone 12 up');
    for (const tile of result.tiles) expect(tile.coneFit, 'tile ' + tile.number).to.equal('skipped');
    const sixteen = await data('blend_recipes', { a: GLOSSY, b: MATTE, steps: 2, firing: { cone: '16' } });
    expect(sixteen.limitBand).to.equal('top');
    expect(sixteen).to.not.have.property('celsius');
  });

  it('names the cautions a tile has against the limits, as check_limits does', async () => {
    const lean = [
      { material: 'Custer Spar', amount: 85 },
      { material: 'Whiting', amount: 15 }
    ];
    const result = await data('blend_recipes', { a: GLOSSY, b: lean, steps: 3, firing: { cone: '6' } });
    const names = result.tiles.flatMap((tile: { cautions: string[] }) => tile.cautions);
    expect(names.length).to.be.greaterThan(0);
    const checked = await data('check_limits', { lines: lean, firing: { cone: '6' } });
    const expected = [...new Set(checked.cautions.map((c: { check: string }) => c.check))];
    expect(result.tiles[2].cautions).to.have.members(expected as string[]);
  });

  it('with two recipes and two steps it compares them, with the differences oxide by oxide', async () => {
    const result = await data('blend_recipes', { a: GLOSSY, b: MATTE, steps: 2 });
    expect(result.tileCount).to.equal(2);
    const mg = result.differences.find((d: { what: string }) => d.what === 'MgO');
    expect(mg.a).to.be.lessThan(0.01);
    expect(mg.change).to.be.greaterThan(0.1);
    for (const d of result.differences) expect(d.change).to.not.equal(0);
    const what = result.differences.map((d: { what: string }) => d.what);
    expect(what).to.include('silicaToAlumina');
    // An oxide by its formula as the other answers write it (unityFormula's keys): K2O, not K₂O.
    expect(what).to.include.members(['K2O', 'Al2O3', 'SiO2']);
    for (const d of result.differences) expect(d.what).to.match(/^[A-Za-z0-9]+$/);
    const a = await data('analyze_recipe', { lines: GLOSSY });
    expect(result.differences.find((d: { what: string }) => d.what === 'Al2O3').a).to.equal(a.unityFormula.Al2O3);
  });

  it('refuses bad input with words: unknown material, steps out of range, no amounts, no flux', async () => {
    const moon = await call('blend_recipes', { a: GLOSSY, b: [{ material: 'Moon dust', amount: 1 }] });
    expect(moon.isError).to.equal(true);
    expect((await call('blend_recipes', { a: GLOSSY, b: MATTE, steps: 12 })).isError).to.equal(true);
    expect((await call('blend_recipes', { a: GLOSSY, b: MATTE, steps: 1 })).isError).to.equal(true);
    const triangle = await call('blend_recipes', { a: GLOSSY, b: MATTE, c: BORON, steps: 7 });
    expect(triangle.isError).to.equal(true);
    expect(triangle.content[0].text).to.include('at most 6');
    const none = await call('blend_recipes', { a: GLOSSY, b: [{ material: 'Silica', amount: 0 }] });
    expect(none.isError).to.equal(true);
    expect(none.content[0].text).to.include('Recipe B');
    const noFlux = await call('blend_recipes', { a: GLOSSY, b: [{ material: 'Silica', amount: 10 }] });
    expect(noFlux.isError).to.equal(true);
    expect(noFlux.content[0].text).to.include('Recipe B');
    expect((await call('blend_recipes', { a: GLOSSY })).isError).to.equal(true);
    expect((await call('blend_recipes', { a: GLOSSY, b: MATTE, firing: { cone: '99' } })).isError).to.equal(true);
  });
});

describe('MCP: a tool that fails', () => {
  it('says what is wrong for a refusal it knows, and nothing about an error it does not, which it logs', async () => {
    const logged: string[] = [];
    const write = process.stderr.write.bind(process.stderr);
    const level = process.env.LOG_LEVEL;
    process.env.LOG_LEVEL = 'error';
    process.stderr.write = ((chunk: string) => {
      logged.push(String(chunk));
      return true;
    }) as typeof process.stderr.write;
    try {
      expect(await guarded(() => Promise.reject(new ToolProblem('No such cone.')))).to.eql({
        content: [{ type: 'text', text: 'No such cone.' }],
        isError: true
      });
      const flux = Object.assign(new Error('The recipe has no flux.'), { code: 'no-flux', params: {} });
      expect(((await guarded(() => Promise.reject(flux))) as ToolResult).content[0]!.text).to.not.equal(UNEXPECTED);
      const secret = 'mongodb://admin:hunter2@db.internal/glazecalc';
      for (const err of [
        new Error('connect failed to ' + secret),
        Object.assign(new Error('getaddrinfo ' + secret), { code: 'ENOTFOUND' }),
        'thrown as a string ' + secret
      ]) {
        const result = (await guarded(() => Promise.reject(err))) as ToolResult;
        expect(result).to.eql({ content: [{ type: 'text', text: UNEXPECTED }], isError: true });
      }
    } finally {
      process.stderr.write = write;
      process.env.LOG_LEVEL = level;
    }
    expect(logged.join('')).to.include('An MCP tool failed').and.include('ENOTFOUND');
    expect(logged.join('')).to.not.include('hunter2');
  });
});

describe('MCP: the guides, resources and prompts', () => {
  const result = async (method: string, params: object = {}): Promise<Json> => {
    const answer = await rpc(method, params);
    expect(answer.status, JSON.stringify(answer.body)).to.equal(200);
    expect(answer.body!.error, JSON.stringify(answer.body!.error)).to.equal(undefined);
    return answer.body!.result as Json;
  };
  const read = async (uri: string): Promise<{ mimeType: string; text: string }> =>
    (await result('resources/read', { uri })).contents[0];

  it('search_guides finds sections, with their excerpts, addresses and resources', async () => {
    const found = await data('search_guides', { query: 'crawling' });
    expect(found.language).to.equal('en');
    expect(found).not.to.have.property('note');
    expect(found.results.length).to.be.within(1, 5);
    const defects = found.results.find((hit: Json) => hit.section === 'fit-and-defects');
    expect(defects).to.include({
      guide: 'glazing-basics',
      guideTitle: 'Glazing from first principles',
      heading: 'Glaze fit and defects',
      language: 'en',
      url: site.siteUrl() + '/guides/glazing-basics#fit-and-defects',
      resource: 'glazecalc://guides/en/glazing-basics/fit-and-defects'
    });
    expect(defects.excerpt.toLowerCase()).to.include('crawl');
    expect(defects.excerpt.length).to.be.below(260);
    // The site's own marks are made plain.
    for (const hit of found.results) expect(hit.excerpt).not.to.match(/\{\{|\*\*|:::/);

    // One guide, and a limit.
    const firing = await data('search_guides', { query: 'cone', guide: 'firing', limit: 2 });
    expect(firing.results).to.have.length(2);
    for (const hit of firing.results) expect(hit.guide).to.equal('firing');
  });

  it('search_guides searches the language asked, and the English guides where it finds nothing', async () => {
    const german = await data('search_guides', { query: 'Kegel', language: 'de-AT' });
    expect(german.language).to.equal('de');
    expect(german.results[0].url.startsWith(site.siteUrl() + '/de/guides/')).to.equal(true);
    expect(german.results[0].resource).to.match(/^glazecalc:\/\/guides\/de\//);

    // A word of the English guides that the German ones do not have. Not a
    // fixed word: a German guide shows a section in English until it is
    // translated again (npm run i18n:sources), and the search finds it there.
    const fallback = await data('search_guides', { query: onlyInEnglish('de'), language: 'de' });
    expect(fallback.language).to.equal('en');
    expect(fallback.note).to.include('English');
    expect(fallback.results[0].url).to.match(/\/de\/guides\//);
    expect(fallback.results[0].resource).to.match(/^glazecalc:\/\/guides\/en\//);

    expect((await data('search_guides', { query: 'zzqxv' })).results).to.eql([]);
    expect((await call('search_guides', { query: '' })).isError).to.equal(true);
    expect((await call('search_guides', { query: 'cone', guide: 'nope' })).isError).to.equal(true);
  });

  it('lists the guides and the cone charts as resources, and the templates for the rest', async () => {
    const { resources } = await result('resources/list');
    expect(resources.map((r: Json) => r.uri).sort()).to.eql([
      'glazecalc://cones',
      'glazecalc://guides/en/clay-and-glaze-fit',
      'glazecalc://guides/en/firing',
      'glazecalc://guides/en/glazing-basics',
      'glazecalc://guides/en/home-safety',
      'glazecalc://guides/en/learn-with-john-britt',
      'glazecalc://guides/en/making-a-glaze',
      'glazecalc://guides/en/safe-mixing',
      'glazecalc://guides/en/teaching-glaze-calculation',
      'glazecalc://skills/glazecalc-dictation'
    ]);
    for (const resource of resources) {
      expect(resource.name, resource.uri).to.be.a('string').and.not.equal('');
      expect(resource.mimeType, resource.uri).to.match(/^(text\/markdown|application\/json)$/);
    }
    const { resourceTemplates } = await result('resources/templates/list');
    expect(resourceTemplates.map((t: Json) => t.uriTemplate).sort()).to.eql([
      'glazecalc://famous-glazes/{slug}',
      'glazecalc://guides/{language}/{guide}',
      'glazecalc://guides/{language}/{guide}/{section}',
      'glazecalc://materials/{name}'
    ]);
  });

  it('reads a guide, a section, a material and the cone charts', async () => {
    const guide = await read('glazecalc://guides/en/firing');
    expect(guide.mimeType).to.equal('text/markdown');
    expect(guide.text).to.match(/^# Firing a basic kiln\n/);
    expect(guide.text).to.include('Source: ' + site.siteUrl() + '/guides/firing');
    expect(guide.text).to.include('## The kiln sitter');
    // Both scales, Orton's parts only, and no marks of the site's own.
    expect(guide.text).to.include('180 °F (100 °C)');
    expect(guide.text).not.to.match(/\{\{|^:::/m);

    const section = await read('glazecalc://guides/de/firing/cone-pack');
    expect(section.text).to.match(/^# Brennen mit einem einfachen Ofen\n\n## Einen Kegelsatz aufstellen\n/);
    expect(section.text).to.include('Source: ' + site.siteUrl() + '/de/guides/firing#cone-pack');

    // Who to call is drawn for the reader's country on the site: the resource says so.
    const swallowed = await read('glazecalc://guides/en/home-safety/if-something-is-swallowed');
    expect(swallowed.text).to.include(
      '(The guide on the website shows who to call for poison advice in your country or region: ' +
        site.siteUrl() +
        '/guides/home-safety#if-something-is-swallowed)'
    );

    // A language not offered is answered in English.
    expect((await read('glazecalc://guides/xx/firing')).text).to.match(/^# Firing a basic kiln/);

    const material = JSON.parse((await read('glazecalc://materials/Custer%20Spar')).text);
    expect(material.name).to.equal(findMaterial('Custer Spar')!.name);
    expect(material.oxides).to.have.property('SiO2');

    const charts = JSON.parse((await read('glazecalc://cones')).text);
    expect(charts.orton.cones).to.deep.include({ cone: '6', celsius: 1222, fahrenheit: 2232 });
    expect(charts.orton.cones.at(-1)).to.eql({ cone: '15', celsius: 1431, fahrenheit: 2608 });
    expect(charts.orton.conesWithoutFigure).to.include.members(['15.5', '16', '21', '42']);
    expect(charts.orton.conesWithoutFigure).to.not.include('15');
    expect(charts.orton.source).to.include('dawson-cones.pdf');
    expect(charts.ortonCurrent.cones.at(-1).cone).to.equal('14');
    expect(charts.ortonCurrent.source).to.include('ortonceramic.com');
    expect(charts.sk.cones.length).to.be.above(30);
    expect(charts.sk.cones.at(-1)).to.include({ cone: '20', celsius: 1530 });

    for (const uri of [
      'glazecalc://guides/en/nope',
      'glazecalc://guides/en/firing/nope',
      'glazecalc://materials/Unobtainium',
      'glazecalc://elsewhere'
    ]) {
      const answer = await rpc('resources/read', { uri });
      expect(answer.body!.error, uri).to.have.property('code');
    }
  });

  it('offers eight prompts, each naming the tools to use', async () => {
    const { prompts } = await result('prompts/list');
    expect(prompts.map((p: Json) => p.name).sort()).to.eql([
      'diagnose_glaze_fault',
      'dictation',
      'explain_recipe',
      'glaze_course_lesson',
      'make_lead_free',
      'replace_discontinued',
      'teach_me',
      'what_does_this_material_do'
    ]);
    // A lesson needs a unit, the material prompt a material and teach_me a topic; the recipe is the learner's own, if they have one.
    const teach = prompts.find((p: Json) => p.name === 'teach_me');
    expect(teach.arguments.find((a: Json) => a.name === 'topic')).to.include({ required: true });
    expect(teach.arguments.find((a: Json) => a.name === 'recipe').required ?? false).to.equal(false);
    // Dictation takes the person's notes instead (server/test/dictation_tests.ts).
    for (const prompt of prompts.filter(
      (p: Json) => !['glaze_course_lesson', 'what_does_this_material_do', 'dictation', 'teach_me'].includes(p.name)
    )) {
      expect(prompt.description, prompt.name).to.have.length.above(40);
      expect(
        prompt.arguments.find((a: Json) => a.name === 'recipe'),
        prompt.name
      ).to.include({ required: true });
    }

    const recipeText = 'Custer Spar 40, Silica 30, Whiting 20, EPK 10';
    const diagnosis = await result('prompts/get', {
      name: 'diagnose_glaze_fault',
      arguments: { recipe: recipeText, fault: 'crawling', cone: '6', language: 'de' }
    });
    const [ask, guide] = diagnosis.messages;
    expect(ask.role).to.equal('user');
    for (const part of [
      recipeText,
      'crawling',
      'fired to 6',
      'analyze_recipe',
      'check_limits',
      'search_guides',
      'language: "de"',
      'leach test'
    ]) {
      expect(ask.content.text).to.include(part);
    }
    expect(guide.content.type).to.equal('resource');
    expect(guide.content.resource).to.include({
      uri: 'glazecalc://guides/de/glazing-basics/fit-and-defects',
      mimeType: 'text/markdown'
    });

    const leadFree = await result('prompts/get', {
      name: 'make_lead_free',
      arguments: { recipe: 'Lead Bisilicate 60, EPK 20, Silica 20', region: 'UK' }
    });
    expect(leadFree.messages[0].content.text).to.include('suggest_substitutes');
    expect(leadFree.messages[0].content.text).to.include('I buy materials in UK.');
    expect(leadFree.messages[0].content.text).not.to.include('Answer in the language');

    for (const name of ['replace_discontinued', 'explain_recipe']) {
      const got = await result('prompts/get', { name, arguments: { recipe: recipeText } });
      expect(got.messages[0].content.text, name).to.include(recipeText);
    }
    // The recipe is required.
    expect((await rpc('prompts/get', { name: 'explain_recipe', arguments: {} })).body!.error).to.have.property('code');
  });

  it("sets up a lesson from John Britt's course: his videos linked and credited, the guide sections attached", async () => {
    const lesson = await result('prompts/get', {
      name: 'glaze_course_lesson',
      arguments: {
        unit: 'blending',
        recipe: 'Custer Spar 40, Silica 30, Whiting 20, EPK 10',
        cone: '6',
        language: 'de'
      }
    });
    expect(lesson.description).to.equal('Unit 5: Blending and testing methods');
    const [ask, ...attached] = lesson.messages;
    const text: string = ask.content.text;
    for (const part of [
      'John Britt',
      'johnbrittpottery.com',
      'Understanding the Triaxial Blend (Free Online Glaze Course Part 9 Practical lab work): https://www.youtube.com/watch?v=PMwi9K6_fOk',
      'Do not retell, summarise or quote',
      'not connected with him',
      'lab work',
      'safe mixing guide',
      'blend_recipes',
      'Custer Spar 40',
      'fired to 6',
      'language: "de"',
      'His videos are in English',
      'leach test'
    ]) {
      expect(text).to.include(part);
    }
    // Twelve of his videos for this unit, the first of the next unit's, and no embedding.
    expect(text.match(/https:\/\/www\.youtube\.com\/watch\?v=/g)).to.have.length(13);
    expect(text).not.to.match(/embed|iframe/i);
    // The unit itself, the safe mixing habits first, then the sections it points to, in the language asked.
    expect(attached.map((m: Json) => m.content.resource.uri)).to.eql([
      'glazecalc://guides/de/learn-with-john-britt/blending',
      'glazecalc://guides/de/safe-mixing/habits',
      'glazecalc://guides/de/making-a-glaze/testing',
      'glazecalc://guides/de/making-a-glaze/weighing'
    ]);
    for (const message of attached) expect(message.content.resource.mimeType).to.equal('text/markdown');

    // By number, with no recipe; a unit that is not lab work starts with what it covers.
    const first = await result('prompts/get', { name: 'glaze_course_lesson', arguments: { unit: '1' } });
    expect(first.description).to.equal('Unit 1: The unity formula');
    expect(first.messages[0].content.text).not.to.include('lab work');
    expect(first.messages[0].content.text).not.to.include('My recipe');
    expect(first.messages[0].content.text).not.to.include('His videos are in English: say so');
    expect(first.messages.slice(1).map((m: Json) => m.content.resource.uri)).to.eql([
      'glazecalc://guides/en/learn-with-john-britt/unity-formula',
      'glazecalc://guides/en/glazing-basics/unity-formula',
      'glazecalc://guides/en/glazing-basics/what-a-glaze-is'
    ]);

    const missing = await rpc('prompts/get', { name: 'glaze_course_lesson', arguments: { unit: 'pottery' } });
    expect(missing.body!.error).to.have.property('code');
    expect(JSON.stringify(missing.body!.error)).to.include('unity-formula');
  });

  it('completes a fault, a guide and a language', async () => {
    const complete = async (ref: object, argument: object) =>
      ((await result('completion/complete', { ref, argument })).completion as Json).values;
    const guides = { type: 'ref/resource', uri: 'glazecalc://guides/{language}/{guide}' };
    expect(await complete({ type: 'ref/prompt', name: 'diagnose_glaze_fault' }, { name: 'fault', value: 'cr' })).to.eql(
      ['crawling', 'crazing']
    );
    expect(await complete(guides, { name: 'guide', value: 'f' })).to.eql(['firing']);
    expect(await complete({ type: 'ref/prompt', name: 'glaze_course_lesson' }, { name: 'unit', value: 'b' })).to.eql([
      'blending'
    ]);
    expect(
      await complete({ type: 'ref/prompt', name: 'glaze_course_lesson' }, { name: 'unit', value: '' })
    ).to.have.length(12);
    expect(await complete(guides, { name: 'language', value: 'zh' })).to.have.members(['zh-Hans', 'zh-Hant']);
  });
});

describe('MCP: personal access tokens', () => {
  it('adds the account tools for a working token, and records its use', async () => {
    const { user } = await makeUser();
    const token = await makeToken(user);
    // The write tools too, so an assistant with a read-only token can say why it changes nothing.
    expect(await toolNames(bearer(token))).to.eql([...PUBLIC_TOOLS, ...ACCOUNT_TOOLS, ...WRITE_TOOLS].sort());
    expect((await AccessToken.findOne({ hash: hashToken(token) }))!.lastUsedAt).to.be.an.instanceOf(Date);
  });

  it('asks a read-only connected app to step up for every tool that changes records, and only those', () => {
    expect([...STEP_UP_TOOLS].sort()).to.eql(WRITE_TOOLS);
  });

  it('answers a list tool that fails with the same plain refusal as the others, never the error', async () => {
    const { user } = await makeUser();
    const headers = bearer(await makeToken(user));
    const secret = 'mongodb://admin:hunter2@db.internal/glazecalc';
    const write = process.stderr.write.bind(process.stderr);
    const counts = [Recipe, Material].map((model) => [model, model.countDocuments] as const);
    process.stderr.write = (() => true) as typeof process.stderr.write;
    for (const [model] of counts) {
      (model as { countDocuments: unknown }).countDocuments = () =>
        Promise.reject(new Error('connect failed to ' + secret));
    }
    try {
      for (const name of ['list_recipes', 'list_my_materials']) {
        const result = await call(name, {}, headers);
        expect(result, name).to.eql({ content: [{ type: 'text', text: UNEXPECTED }], isError: true });
      }
    } finally {
      for (const [model, original] of counts) (model as { countDocuments: unknown }).countDocuments = original;
      process.stderr.write = write;
    }
  });

  it('answers 401 with the metadata for a token that does not work, and never takes the session', async () => {
    const { user, token: session } = await makeUser();
    const trial = sessionToken(await api().post('/guest').send({}))!;
    const trialUser = await User.findOne({ guest: true }).sort({ _id: -1 });
    const tries = {
      unknown: 'glazecalc_pat_' + 'a'.repeat(49),
      expired: await makeToken(user, { expiresAt: new Date(Date.now() - DAY) }),
      revoked: await makeToken(user, { revokedAt: new Date() }),
      trial: await makeToken(trialUser!),
      oauth: await makeToken(user, { kind: 'oauth' }),
      session
    };
    for (const [what, token] of Object.entries(tries)) {
      const answer = await rpc('tools/list', {}, bearer(token));
      expect(answer.status, what).to.equal(401);
      const challenge = answer.headers.get('www-authenticate')!;
      expect(challenge, what).to.match(/^Bearer realm="glazecalc", error="invalid_token"/);
      expect(challenge, what).to.include(
        'resource_metadata="https://glazecalc.test/.well-known/oauth-protected-resource/mcp"'
      );
      expect(answer.headers.get('set-cookie'), what).to.equal(null);
    }
    const basic = await rpc('tools/list', {}, { authorization: 'Basic dXNlcjpwYXNz' });
    expect(basic.status).to.equal(401);
    expect(basic.headers.get('www-authenticate')).to.include('error="invalid_request"');
    // A session cookie riding along is not read: the person's own tools still ask to sign in.
    for (const cookie of [session, trial]) {
      const answer = await rpc(
        'tools/call',
        { name: 'list_recipes', arguments: {} },
        { cookie: 'glazecalc_session=' + cookie }
      );
      expect(answer.status).to.equal(401);
    }
  });

  describe('the read tools', () => {
    let headers: Record<string, string>;
    let recipeId: string;
    let otherRecipeId: string;
    let firingId: string;
    let goneId: string;
    let mine: Awaited<ReturnType<typeof makeUser>>;

    before(async () => {
      mine = await makeUser();
      const other = await makeUser();
      headers = bearer(await makeToken(mine.user));
      const session = { Authorization: 'Bearer ' + mine.token };
      const material = (name: string, amount: number) => ({ ...findMaterial(name)!, amount: String(amount) });
      const made = await api()
        .post('/recipe/create')
        .set(session)
        .send({
          title: 'Satin white',
          materials: [
            material('Custer Spar', 40),
            material('Whiting', 20),
            material('EPK', 20),
            material('Silica', 20)
          ],
          notes: ['Lovely on porcelain']
        });
      expect(made).to.have.status(200);
      recipeId = made.body._id;
      await api()
        .post('/recipe/create')
        .set(session)
        .send({ title: 'Old celadon', materials: [material('Silica', 50), material('Whiting', 50)] });
      const gone = await api()
        .post('/recipe/create')
        .set(session)
        .send({ title: 'In the Trash', materials: [material('Silica', 50)] });
      await api().post('/notes/create').set(session).send({
        title: 'Gone with it',
        content: 'About the recipe in the Trash',
        relatedCollection: 'recipes',
        relatedId: gone.body._id
      });
      goneId = gone.body._id;
      await api()
        .delete('/recipe/delete/' + gone.body._id)
        .set(session);
      const theirs = await api()
        .post('/recipe/create')
        .set({ Authorization: 'Bearer ' + other.token })
        .send({ title: 'Not yours', materials: [material('Silica', 50)] });
      otherRecipeId = theirs.body._id;
      const firing = await api()
        .post('/firing/create')
        .set(session)
        .send({
          title: 'Bisque 04',
          kiln: 'Skutt',
          fieldsIncluded: ['time', 'temperature'],
          rows: [
            ['0:00', '20'],
            ['8:00', '1060']
          ]
        });
      firingId = firing.body._id;
      await api().post('/notes/create').set(session).send({
        title: 'Test tiles',
        content: 'Crawled at the rim',
        relatedCollection: 'recipes',
        relatedId: recipeId
      });
      await api()
        .post('/materials/create')
        .set(session)
        .send({
          name: 'Local red clay',
          fields: [
            { name: 'SiO2', amount: '60' },
            { name: 'Al2O3', amount: '20' },
            { name: 'Fe2O3', amount: '6' }
          ],
          formulaweight: 1,
          loi: 8,
          molecularweight: 1,
          percentmole: 'percent',
          equivalent: 1
        });
      // The shelf keeps a standard material's id, as the app's libraryKey does.
      const standard = standardData.load<{ _id: unknown; name: string }>('materials');
      const shelf = ['Minspar 200', 'Whiting', 'EPK Kaolin', 'Silica'].map((name) =>
        String(standard.find((m) => m.name === name)!._id)
      );
      await User.updateOne({ _id: mine.user._id }, { $set: { shelf, 'preferences.region': 'US' } });
    });

    it('list and get only the account’s own recipes, never one in the Trash', async () => {
      const list = await data('list_recipes', {}, headers);
      expect(list.recipes.map((r: { title: string }) => r.title)).to.eql(['Old celadon', 'Satin white']);
      expect(list.total).to.equal(2);
      const search = await data('list_recipes', { search: 'custer' }, headers);
      expect(search.recipes.map((r: { title: string }) => r.title)).to.eql(['Satin white']);
      const one = await data('get_recipe', { id: recipeId, firing: { cone: '6' } }, headers);
      expect(one).to.include({ title: 'Satin white', notes: 'Lovely on porcelain' });
      expect(one.materials).to.have.length(4);
      expect(one.analysis.unityFormula.SiO2).to.be.above(2);
      expect(one.checks.band).to.equal('mid');
      // The account's limit set (Hesselberth & Roy's until another is chosen); nothing saved, no check.
      expect(one.checks.limitSet.id).to.equal('hesselberth-roy');
      expect(one).to.not.have.property('firing');
      expect(one).to.not.have.property('sgTarget');
      // The chemistry against the firing asked about: a stoneware glaze with no boron at cone 6 fits; at cone 04, it looks hotter.
      expect(one.coneFit).to.include({ verdict: 'fits', looksLike: null });
      const low = await data('get_recipe', { id: recipeId, firing: { cone: '04' } }, headers);
      expect(low.coneFit).to.include({ verdict: 'hotter', strength: 'firm' });
      expect(low.coneFit.text).to.include('where food or drink will touch');
      expect((await data('get_recipe', { id: recipeId }, headers)).checks).to.equal(undefined);
      expect(await data('get_recipe', { id: recipeId }, headers)).to.not.have.property('coneFit');
      const theirs = await call('get_recipe', { id: otherRecipeId }, headers);
      expect(theirs.isError).to.equal(true);
      expect((await call('get_recipe', { id: 'nonsense' }, headers)).isError).to.equal(true);
    });

    it('compare_recipes takes the account’s own saved recipes by id, never someone else’s', async () => {
      const lines = [
        { material: 'Custer Spar', amount: 40 },
        { material: 'Whiting', amount: 20 },
        { material: 'EPK', amount: 20 },
        { material: 'Silica', amount: 20 }
      ];
      const byId = await data('compare_recipes', { aRecipeId: recipeId, b: lines }, headers);
      expect(byId.a).to.include({ label: 'Satin white', recipeId });
      expect(byId.b.label).to.equal('B');
      // The saved recipe is the same as its lines given inline: no differences, an unchanged summary.
      expect(byId.differences).to.eql([]);
      expect(byId.summary.expansion).to.include({ change: 0, fitFlag: false });
      const labelled = await data(
        'compare_recipes',
        { aRecipeId: recipeId, bRecipeId: recipeId, labels: ['Mine', 'Again'] },
        headers
      );
      expect(labelled.a).to.include({ label: 'Mine', recipeId });
      const theirs = await call('compare_recipes', { aRecipeId: otherRecipeId, b: lines }, headers);
      expect(theirs.isError).to.equal(true);
      expect(theirs.content[0]!.text).to.include('No recipe with id');
      expect((await call('compare_recipes', { aRecipeId: goneId, b: lines }, headers)).content[0]!.text).to.include(
        'No recipe with id'
      );
      expect((await call('compare_recipes', { aRecipeId: 'nonsense', b: lines }, headers)).isError).to.equal(true);
      // Signed out, the same call asks to sign in or give the lines.
      const out = await call('compare_recipes', { aRecipeId: recipeId, b: lines });
      expect(out.isError).to.equal(true);
      expect(out.content[0]!.text).to.include('Sign in to Glazecalc');
    });

    it('get_recipe checks a recipe for its saved firing band against the limit set chosen in Settings', async () => {
      await Recipe.updateOne({ _id: recipeId }, { $set: { firing: 'high', sgTarget: 1.45 } });
      await User.updateOne({ _id: mine.user._id }, { $set: { 'preferences.limitSet': 'glazecalc' } });
      try {
        const saved = await data('get_recipe', { id: recipeId }, headers);
        expect(saved).to.include({ firing: 'high', sgTarget: 1.45 });
        expect(saved.checks.limitSet.id).to.equal('glazecalc');
        // The app's own set has no high band: cone 10 is checked as mid fire, as the recipe page does.
        expect(saved.checks.bandUsed).to.equal('mid');
        expect(saved.checks.firingFrom).to.equal('recipe');
        expect(saved.checks).to.not.have.property('celsius');
        // The band chosen on the recipe, read at its cone (10), as the recipe page does.
        expect(saved.coneFit.against).to.deep.include({ bands: ['high'], chosen: 'high' });
        await User.updateOne({ _id: mine.user._id }, { $set: { 'preferences.limitSet': 'hesselberth-roy' } });
        expect((await data('get_recipe', { id: recipeId }, headers)).checks.band).to.equal('high');
        // A firing asked about wins over the saved one.
        const asked = await data('get_recipe', { id: recipeId, firing: { cone: '04' } }, headers);
        expect(asked.checks.band).to.equal('low');
        expect(asked.checks).to.not.have.property('firingFrom');
      } finally {
        await Recipe.updateOne({ _id: recipeId }, { $unset: { firing: 1, sgTarget: 1 } });
        await User.updateOne({ _id: mine.user._id }, { $unset: { 'preferences.limitSet': 1 } });
      }
    });

    it('get_recipe gives the stated firing and checks a range at both its bands; list_recipes filters by cone and atmosphere', async () => {
      await Recipe.updateOne(
        { _id: recipeId },
        {
          $set: {
            firedAt: { scale: 'orton', low: '6', high: '10', tested: ['10'], atmospheres: ['reduction'] },
            foodSurface: true,
            // The second log is gone (in the Trash, or deleted): an assistant is never given its id.
            firings: [
              { firing: firingId, result: 'glossy', cone: '10', atmosphere: 'reduction' },
              { firing: new mongoose.Types.ObjectId().toString() }
            ],
            // A result at a cone outside the range is kept, and given as it is.
            coneResults: [
              { cone: '10', atmosphere: 'reduction', summary: 'Glossy, breaks brown on edges' },
              { cone: '5', summary: 'Underfired' }
            ]
          }
        }
      );
      try {
        const one = await data('get_recipe', { id: recipeId }, headers);
        expect(one.firedAt).to.eql({
          scale: 'orton',
          low: '6',
          high: '10',
          tested: ['10'],
          atmospheres: ['reduction'],
          bands: ['mid', 'high']
        });
        expect(one.foodSurface).to.equal(true);
        expect(one.firings).to.eql([{ firingId, result: 'glossy', cone: '10', atmosphere: 'reduction' }]);
        expect(one.coneResults).to.eql([
          { cone: '10', atmosphere: 'reduction', summary: 'Glossy, breaks brown on edges' },
          { cone: '5', summary: 'Underfired' }
        ]);
        expect(one.checks.band).to.equal('mid');
        expect(one.checks.firingFrom).to.equal('firedAt');
        expect(one.checksAtOtherBands.high.band).to.equal('high');
        expect(one.coneFit.against.bands).to.eql(['mid', 'high']);
        expect(one.coneFit.verdict).to.equal('fits');
        const titles = (list: Json) => list.recipes.map((r: { title: string }) => r.title);
        expect(titles(await data('list_recipes', { cone: '8' }, headers))).to.eql(['Satin white']);
        expect(titles(await data('list_recipes', { cone: '06' }, headers))).to.eql([]);
        expect(titles(await data('list_recipes', { cone: '8', scale: 'sk' }, headers))).to.eql([]);
        // Across scales, approximately: SK 12 is Kyoto's Orton 10; a temperature within 15 °C of the range.
        expect(titles(await data('list_recipes', { cone: '12', scale: 'sk' }, headers))).to.eql(['Satin white']);
        expect(titles(await data('list_recipes', { cone: '1240', scale: 'temperature' }, headers))).to.eql([
          'Satin white'
        ]);
        expect(titles(await data('list_recipes', { cone: '1100', scale: 'temperature' }, headers))).to.eql([]);
        expect(titles(await data('list_recipes', { atmosphere: 'reduction' }, headers))).to.eql(['Satin white']);
        expect(titles(await data('list_recipes', { atmosphere: 'oxidation' }, headers))).to.eql([]);
        expect((await data('list_recipes', { cone: '10' }, headers)).recipes[0].firedAt.tested).to.eql(['10']);
        expect((await call('list_recipes', { cone: '6a' }, headers)).isError).to.equal(true);
      } finally {
        await Recipe.updateOne(
          { _id: recipeId },
          { $unset: { firedAt: 1, foodSurface: 1, firings: 1, coneResults: 1 } }
        );
      }
    });

    it('get_recipe checks a porcelain range to cone 14 at the high band and says the top one is past every set', async () => {
      await Recipe.updateOne({ _id: recipeId }, { $set: { firedAt: { scale: 'orton', low: '10', high: '14' } } });
      await User.updateOne({ _id: mine.user._id }, { $set: { 'preferences.limitSet': 'hesselberth-roy' } });
      try {
        const one = await data('get_recipe', { id: recipeId }, headers);
        expect(one.firedAt.bands).to.eql(['high', 'top']);
        expect(one.checks.band).to.equal('high');
        expect(one.checks).to.not.have.property('limitsNote');
        expect(one.checksAtOtherBands.top.band).to.equal('top');
        expect(one.checksAtOtherBands.top.limitsNote).to.include('cone 12 up');
        expect(one.coneFit.against.bands).to.eql(['high', 'top']);
        const titles = (list: Json) => list.recipes.map((r: { title: string }) => r.title);
        expect(titles(await data('list_recipes', { cone: '14' }, headers))).to.eql(['Satin white']);
        expect(titles(await data('list_recipes', { cone: '15' }, headers))).to.eql([]);
        expect(titles(await data('list_recipes', { cone: '1366', scale: 'temperature' }, headers))).to.eql([
          'Satin white'
        ]);
        expect(titles(await data('list_recipes', { cone: '14', scale: 'sk' }, headers))).to.eql([]);
        // The band chosen by hand may be 'top' too.
        await Recipe.updateOne({ _id: recipeId }, { $set: { firing: 'top' } });
        const chosen = await data('get_recipe', { id: recipeId }, headers);
        expect(chosen.firing).to.equal('top');
        expect(chosen.checks).to.include({ band: 'top', firingFrom: 'recipe' });
        expect(chosen.coneFit).to.include({ verdict: 'skipped', skipped: 'aboveChart' });
      } finally {
        await Recipe.updateOne({ _id: recipeId }, { $unset: { firedAt: 1, firing: 1 } });
        await User.updateOne({ _id: mine.user._id }, { $unset: { 'preferences.limitSet': 1 } });
      }
    });

    it('say a material’s oxides are percent or moles as the chemistry reads them, whatever the case kept', async () => {
      // Kept before the schema lower-cased percentmole: Mongoose's setters run when a record is saved, not read.
      const kept = (name: string, percentmole: string) => ({
        name,
        ownedBy: String(mine.user._id),
        fields: [{ name: 'CaO', amount: '1' }],
        formulaweight: 56.08,
        loi: 43.97,
        molecularweight: 100.09,
        equivalent: 100.09,
        percentmole
      });
      const { insertedIds } = await Material.collection.insertMany([
        kept('Legacy whiting', 'Molecular'),
        kept('Legacy spar', 'Percent')
      ]);
      try {
        const listed = await data('list_my_materials', { search: 'Legacy' }, headers);
        const oxidesAre = Object.fromEntries(
          listed.materials.map((m: { name: string; oxidesAre: string }) => [m.name, m.oxidesAre])
        );
        expect(oxidesAre).to.deep.equal({ 'Legacy spar': 'weight percent', 'Legacy whiting': 'moles in the formula' });
        // A library record says it the same way, and so does a record with none, which the chemistry reads as moles.
        const whiting = standardMaterials().find((m) => m.name === 'Whiting')!;
        expect(materialOut({ ...whiting, percentmole: 'Molecular' }).oxidesAre).to.equal('moles in the formula');
        expect(materialOut({ ...whiting, percentmole: undefined }).oxidesAre).to.equal('moles in the formula');
        expect(materialOut({ ...whiting, percentmole: 'PERCENT' }).oxidesAre).to.equal('weight percent');
      } finally {
        await Material.deleteMany({ _id: { $in: Object.values(insertedIds) } });
      }
    });

    it('read the materials, the shelf, the firing logs, the notebook and the settings', async () => {
      const materials = await data('list_my_materials', {}, headers);
      expect(materials.materials.map((m: { name: string }) => m.name)).to.eql(['Local red clay']);
      expect(materials.materials[0].oxides.Fe2O3).to.equal(6);
      const shelf = await data('get_shelf', {}, headers);
      expect(shelf.materials).to.include('Whiting');
      const firings = await data('list_firings', {}, headers);
      expect(firings.firings[0]).to.include({ title: 'Bisque 04', kiln: 'Skutt', rows: 2 });
      const firing = await data('get_firing', { id: firingId }, headers);
      expect(firing.columns).to.eql(['time', 'temperature']);
      const notes = await data('list_notes', { about: recipeId }, headers);
      expect(notes.notes[0]).to.include({ content: 'Crawled at the rim' });
      // Not the notes about a record in the Trash, asked for or not.
      const all = await data('list_notes', {}, headers);
      expect(all.notes.map((n: { content: string }) => n.content)).to.eql(['Crawled at the rim']);
      expect(all.total).to.equal(1);
      expect((await data('list_notes', { about: goneId }, headers)).total).to.equal(0);
      expect((await data('list_notes', { search: 'Trash' }, headers)).total).to.equal(0);
      const settings = await data('get_my_settings', {}, headers);
      expect(settings.region).to.equal('US');
      expect(settings).to.include({ limitSet: 'hesselberth-roy', currency: '' });
      await User.updateOne(
        { _id: mine.user._id },
        { $set: { 'preferences.currency': 'EUR', prices: [{ key: 'library:whiting', perKg: 1.25 }] } }
      );
      const priced = await data('get_my_settings', {}, headers);
      expect(priced.currency).to.equal('EUR');
      // The currency, never the prices.
      expect(JSON.stringify(priced)).to.not.include('1.25');
      expect(priced).to.not.have.property('prices');
    });

    it('match_with_what_i_have uses the account’s shelf', async () => {
      resetFits();
      const match = await data('match_with_what_i_have', { recipeId }, headers);
      const names = match.recipe
        .filter((line: { amount: number }) => line.amount > 0)
        .map((line: { material: string }) => line.material);
      expect(names).to.not.include('Custer Spar');
      expect(names).to.include('Minspar 200');
      expect((await call('match_with_what_i_have', {}, headers)).isError).to.equal(true);
    });

    it('solve_target makes a recipe from the account’s shelf with onHand', async () => {
      resetFits();
      const target = {
        kind: 'unity',
        oxides: { K2O: 0.15, Na2O: 0.15, CaO: 0.7, Al2O3: 0.4, SiO2: 3.2 }
      };
      const solved = await data('solve_target', { target, onHand: true }, headers);
      const names = solved.recipe.map((line: { material: string }) => line.material);
      expect(names).to.include('Minspar 200');
      expect(names).to.not.include('Custer Spar');
      // Named materials are offered as well.
      const more = await data('solve_target', { target, onHand: true, materials: ['Custer Spar'] }, headers);
      expect(more.closeness.oxides.length).to.be.above(3);
    });
  });
});

/** Opens a subscription stream (subscriptions/listen, 2026-07-28); resolves once its headers come. */
const listen = async (signal: AbortSignal, headers: Record<string, string> = {}): Promise<globalThis.Response> =>
  fetch(base() + '/mcp', {
    method: 'POST',
    signal,
    headers: {
      'content-type': 'application/json',
      accept: 'application/json, text/event-stream',
      'mcp-protocol-version': '2026-07-28',
      'mcp-method': 'subscriptions/listen',
      ...headers
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: ++id,
      method: 'subscriptions/listen',
      params: {
        notifications: { toolsListChanged: true },
        _meta: {
          'io.modelcontextprotocol/protocolVersion': '2026-07-28',
          'io.modelcontextprotocol/clientInfo': { name: 'test', version: '1' },
          'io.modelcontextprotocol/clientCapabilities': {}
        }
      }
    })
  });

const until = async (ok: () => boolean, what: string): Promise<void> => {
  for (let i = 0; i < 100 && !ok(); i++) await new Promise((resolve) => setTimeout(resolve, 20));
  expect(ok(), what).to.equal(true);
};

describe('MCP: the write tools', () => {
  let mine: Awaited<ReturnType<typeof makeUser>>;
  let headers: Record<string, string>;
  let ownedBy: string;
  beforeEach(async () => {
    mine = await makeUser();
    ownedBy = String(mine.user._id);
    headers = bearer(await makeToken(mine.user, { scopes: ['data:write'] }));
  });
  afterEach(() => {
    process.env.RATE_LIMITS = 'off';
  });

  it('say they change things, and need a token that can', async () => {
    const tools = ((await rpc('tools/list', {}, headers)).body!.result as { tools: Json[] }).tools;
    for (const name of WRITE_TOOLS) {
      const tool = tools.find((t) => t.name === name)!;
      expect(tool.annotations, name).to.include({ readOnlyHint: false, openWorldHint: false });
      expect(tool.description, name).to.include('Needs an access token that can read and change your records.');
    }
    const init = await rpc('initialize', {
      protocolVersion: PROTOCOL,
      capabilities: {},
      clientInfo: { name: 't', version: '1' }
    });
    const instructions = (init.body!.result as { instructions: string }).instructions;
    expect(instructions)
      .to.include('move_to_trash')
      .and.include('only when the person allowed changes')
      .and.not.include('never change');
  });

  it('refuse a read-only token, changing nothing', async () => {
    const read = bearer(await makeToken(mine.user, { scopes: ['data:read'] }));
    const id = (
      await api()
        .post('/recipe/create')
        .set('Authorization', 'Bearer ' + mine.token)
        .send({ title: 'Mine', materials: [{ name: 'Silica', amount: '1' }] })
    ).body._id as string;
    const calls: Array<[string, object]> = [
      ['create_recipe', { title: 'New', lines: LINES }],
      ['update_recipe', { id, title: 'Changed' }],
      ['add_notebook_entry', { content: 'Hello' }],
      ['add_my_material', { name: 'Spar', analysis: { SiO2: 70, Al2O3: 18, K2O: 12 } }],
      ['update_my_material', { id, name: 'x' }],
      ['add_to_shelf', { materials: ['Silica'] }],
      ['remove_from_shelf', { materials: ['Silica'] }],
      ['undo_shelf_change', {}],
      ['move_to_trash', { kind: 'recipe', id }]
    ];
    for (const [name, args] of calls) {
      const result = await call(name, args, read);
      expect(result.isError, name).to.equal(true);
      expect(result.content[0]!.text, name).to.equal(READ_ONLY_TOKEN);
    }
    expect(await Recipe.countDocuments({ ownedBy })).to.equal(1);
    expect((await Recipe.findById(id))!.title).to.equal('Mine');
    expect(await Activity.countDocuments({ ownedBy })).to.equal(0);
    expect((await User.findById(mine.user._id))!.shelf ?? []).to.eql([]);
  });

  it('create_recipe saves a recipe with the unity formula the server works out, as the account’s', async () => {
    const made = await data(
      'create_recipe',
      {
        title: 'Satin',
        lines: LINES,
        colorants: [{ name: 'Cobalt Carbonate', amount: 1 }],
        notes: 'From the assistant',
        firing: 'mid'
      },
      headers
    );
    const expected = await data('analyze_recipe', { lines: LINES }, headers);
    expect(made.analysis.unityFormula).to.eql(expected.unityFormula);
    const saved = (await Recipe.findById(made.id).lean())!;
    expect(saved).to.include({ ownedBy, title: 'Satin', firing: 'mid', includeAdditives: false });
    expect(saved.notes).to.eql(['From the assistant']);
    expect(saved.materials).to.have.length(4);
    // A library material keeps the id the app keeps for it.
    expect((saved.materials[0] as { _id?: string })._id).to.be.a('string');
    expect((saved.computed[0] as { uList: Record<string, number> }).uList.SiO2).to.be.closeTo(
      expected.unityFormula.SiO2,
      0.01
    );
    expect(saved.additives).to.have.length(1);
    expect(saved.additives[0]).to.include({ name: 'Cobalt carbonate', amount: '1', unit: 'percent' });
    const [line] = await Activity.find({ ownedBy }).lean();
    expect(line).to.include({ action: 'create', fromCollection: 'recipes', via: 'pat', title: 'Satin' });
    expect(line!.client).to.equal('Test token');
    // It reads as any other.
    expect((await data('list_recipes', {}, headers)).recipes[0].title).to.equal('Satin');
    // A material not found, or a recipe with no flux, is refused and nothing is saved.
    for (const lines of [[{ material: 'Unobtainium', amount: 10 }], [{ material: 'Silica', amount: 10 }]]) {
      const refused = await call('create_recipe', { title: 'Bad', lines }, headers);
      expect(refused.isError).to.equal(true);
    }
    expect(await Recipe.countDocuments({ ownedBy })).to.equal(1);
  });

  it('saves a trace of a colorant or an oxide as a plain decimal, as the pages save an amount', async () => {
    // String(0.0000001) is "1e-7": the recipe page took the colorant's amount for not a number, and the chemistry,
    // counting colorants, refused it.
    const made = await data(
      'create_recipe',
      { title: 'Trace', lines: LINES, colorants: [{ name: 'Cobalt Carbonate', amount: 0.0000001 }] },
      headers
    );
    const saved = (await Recipe.findById(made.id).lean())!;
    expect((saved.additives[0] as { amount: string }).amount).to.equal('0.0000001');
    const material = await data(
      'add_my_material',
      { name: 'Trace spar', analysis: { SiO2: 70, Al2O3: 18, K2O: 12, Fe2O3: 0.0000001 } },
      headers
    );
    const fields = (await Material.findById(material.id).lean())!.fields as Array<{ name: string; amount: string }>;
    expect(fields.find((field) => field.name === 'Fe2O3')?.amount).to.equal('0.0000001');
  });

  it('update tools and move_to_trash refuse a stale rev, changing nothing, and count each change', async () => {
    const { id } = await data('create_recipe', { title: 'Satin', lines: LINES }, headers);
    expect((await Recipe.findById(id).lean())!.rev).to.equal(0);
    // Without a rev the change is made, as always; with the rev it was read at, too.
    const blind = await data('update_recipe', { id, title: 'Satin 2' }, headers);
    expect(blind.rev).to.equal(1);
    const matched = await data('update_recipe', { id, rev: 1, title: 'Satin 3' }, headers);
    expect(matched.rev).to.equal(2);
    const stale = await call('update_recipe', { id, rev: 1, title: 'Lost' }, headers);
    expect(stale.isError).to.equal(true);
    expect(stale.content[0]!.text).to.include('Nothing was changed').and.include('its rev is now 2');
    expect(await Recipe.findById(id).lean()).to.include({ title: 'Satin 3', rev: 2 });
    const kept = await call('move_to_trash', { kind: 'recipe', id, rev: 1 }, headers);
    expect(kept.isError).to.equal(true);
    expect(await Recipe.countDocuments({ _id: id })).to.equal(1);
    expect(await Trash.countDocuments({ ownedBy })).to.equal(0);

    const material = await data(
      'add_my_material',
      { name: 'Spar', analysis: { SiO2: 70, Al2O3: 18, K2O: 12 } },
      headers
    );
    expect((await Material.findById(material.id).lean())!.rev).to.equal(0);
    expect((await data('update_my_material', { id: material.id, rev: 0, notes: 'Mine' }, headers)).rev).to.equal(1);
    const staleMaterial = await call('update_my_material', { id: material.id, rev: 0, notes: 'Lost' }, headers);
    expect(staleMaterial.isError).to.equal(true);
    expect((await Material.findById(material.id).lean())!.notes).to.eql(['Mine']);

    const log = await data('create_firing_log', { title: 'Glaze', columns: ['Time'], rows: [['9:00']] }, headers);
    expect((await Firing.findById(log.id).lean())!.rev).to.equal(0);
    const rows = await data('add_firing_rows', { id: log.id, rev: 0, rows: [['9:30']] }, headers);
    expect(rows.rev).to.equal(1);
    const staleRows = await call('add_firing_rows', { id: log.id, rev: 0, rows: [['10:00']] }, headers);
    expect(staleRows.isError).to.equal(true);
    expect((await Firing.findById(log.id).lean())!.rows).to.have.length(2);

    // The read tools give the rev to pass back.
    expect((await data('get_recipe', { id }, headers)).rev).to.equal(2);
    expect((await data('list_recipes', {}, headers)).recipes[0].rev).to.equal(2);
    expect((await data('list_my_materials', {}, headers)).materials[0].rev).to.equal(1);
    expect((await data('get_firing', { id: log.id }, headers)).rev).to.equal(1);
    expect((await data('list_firings', {}, headers)).firings[0].rev).to.equal(1);
    const entry = await data('add_notebook_entry', { content: 'Hello' }, headers);
    expect((await data('list_notes', {}, headers)).notes.find((n: { id: string }) => n.id === entry.id).rev).to.equal(
      0
    );

    // Linking a log to a recipe is a change to the recipe.
    await data('link_firing', { recipeId: id, firingId: log.id }, headers);
    expect((await Recipe.findById(id).lean())!.rev).to.equal(3);

    // With the rev it has now, the removal goes through.
    expect((await call('move_to_trash', { kind: 'recipe', id, rev: 3 }, headers)).isError).to.not.equal(true);
    expect(await Trash.countDocuments({ ownedBy })).to.equal(1);
  });

  it('keep within the account’s limit on records', async () => {
    process.env.ACCOUNT_MAX_RECORDS = '1';
    try {
      expect((await call('add_notebook_entry', { content: 'One' }, headers)).isError).to.not.equal(true);
      const tries: Array<[string, object]> = [
        ['create_recipe', { title: 'Two', lines: LINES }],
        ['add_notebook_entry', { content: 'Two' }],
        ['add_my_material', { name: 'Spar', analysis: { SiO2: 70, Al2O3: 18, K2O: 12 } }]
      ];
      for (const [name, args] of tries) {
        const refused = await call(name, args, headers);
        expect(refused.isError, name).to.equal(true);
        expect(refused.content[0]!.text, name).to.include('An account can keep up to 1 records');
      }
    } finally {
      delete process.env.ACCOUNT_MAX_RECORDS;
    }
  });

  it('update_recipe changes only the account’s own recipe, keeping a version Undo puts back', async () => {
    const { id } = await data('create_recipe', { title: 'Satin', lines: LINES }, headers);
    const changed = await data(
      'update_recipe',
      { id, title: 'Satin 2', lines: [...LINES.slice(0, 3), { material: 'Silica', amount: 30 }] },
      headers
    );
    expect(changed.changed).to.have.members(['title', 'materials']);
    expect(changed.analysis.unityFormula.SiO2).to.be.above(0);
    const versions = await RecordVersion.find({ ownedBy, recordId: id }).lean();
    expect(versions).to.have.length(1);
    expect(versions[0]).to.include({ by: 'pat', fromCollection: 'recipes' });
    const log = await Activity.find({ ownedBy }).sort({ at: 1, _id: 1 }).lean();
    expect(log.map((l) => [l.action, l.title])).to.eql([
      ['create', 'Satin'],
      ['change', 'Satin 2']
    ]);
    const undone = await api()
      .post('/recipe/undo/' + id)
      .set('Authorization', 'Bearer ' + mine.token);
    expect(undone.body.record.title).to.equal('Satin');

    const other = await makeUser();
    const theirs = (
      await api()
        .post('/recipe/create')
        .set('Authorization', 'Bearer ' + other.token)
        .send({ title: 'Theirs', materials: [{ name: 'Silica', amount: '1' }] })
    ).body._id as string;
    for (const target of [theirs, 'not-an-id', new mongoose.Types.ObjectId().toString()]) {
      const refused = await call('update_recipe', { id: target, title: 'Mine now' }, headers);
      expect(refused.isError, target).to.equal(true);
      expect(refused.content[0]!.text).to.include('No recipe with id');
    }
    expect((await Recipe.findById(theirs))!.title).to.equal('Theirs');
    expect((await call('update_recipe', { id }, headers)).isError).to.equal(true);
  });

  it('add_notebook_entry adds to the Notebook page', async () => {
    const { id } = await data('add_notebook_entry', { title: 'Tiles', content: 'Crawled at the rim' }, headers);
    const note = (await Note.findById(id).lean())!;
    expect(note).to.include({ ownedBy, relatedCollection: 'Notes', relatedId: 'general notes', title: 'Tiles' });
    const listed = await data('list_notes', {}, headers);
    expect(listed.notes.map((n: { id: string }) => n.id)).to.include(id);
  });

  it('add_my_material and update_my_material keep the account’s materials, by name, with versions', async () => {
    const added = await data(
      'add_my_material',
      { name: 'Local spar', analysis: { SiO2: 68, Al2O3: 18, K2O: 10, Na2O: 3 }, loi: 0.5 },
      headers
    );
    const saved = (await Material.findById(added.id).lean())!;
    expect(saved).to.include({ ownedBy, percentmole: 'percent', loi: 0.5 });
    expect(saved.fields).to.have.length(4);
    expect(saved.equivalent).to.be.above(0);
    // Another of the same name is refused; a recipe can use it by name.
    const twice = await call('add_my_material', { name: 'local SPAR', analysis: { SiO2: 1 } }, headers);
    expect(twice.content[0]!.text).to.include('You already have a material named Local spar');
    await data(
      'create_recipe',
      { title: 'With mine', lines: [{ material: 'Local spar', amount: 60 }, ...LINES.slice(1)] },
      headers
    );

    const changed = await data('update_my_material', { id: added.id, name: 'Local spar 2', loi: 1 }, headers);
    expect(changed.changed).to.have.members(['name', 'loi', 'fields']);
    expect((await Material.findById(added.id).lean())!).to.include({ name: 'Local spar 2', loi: 1 });
    expect(await RecordVersion.countDocuments({ ownedBy, recordId: added.id, by: 'pat' })).to.equal(1);
    const other = await makeUser();
    const copy: Record<string, unknown> = { ...saved };
    delete copy._id;
    const theirs = await Material.create({ ...copy, ownedBy: String(other.user._id) });
    const refused = await call('update_my_material', { id: String(theirs._id), name: 'x' }, headers);
    expect(refused.content[0]!.text).to.include('No material with id');
  });

  it('add_to_shelf and remove_from_shelf keep the shelf as the app does', async () => {
    const added = await data('add_to_shelf', { materials: ['Whiting', 'epk', 'Silica'] }, headers);
    expect(added.added).to.have.length(3);
    const shelf = (await User.findById(mine.user._id))!.shelf!;
    const standard = standardData.load<{ _id: unknown; name: string }>('materials');
    expect(shelf).to.include(String(standard.find((m) => m.name === 'Whiting')!._id));
    expect((await data('get_shelf', {}, headers)).materials).to.have.length(3);
    // Twice is once.
    await data('add_to_shelf', { materials: ['Whiting'] }, headers);
    expect((await User.findById(mine.user._id))!.shelf).to.have.length(3);
    const unknown = await call('add_to_shelf', { materials: ['Unobtainium'] }, headers);
    expect(unknown.isError).to.equal(true);

    const removed = await data('remove_from_shelf', { materials: ['Whiting', 'Custer Spar'] }, headers);
    expect(removed.removed).to.eql(['Whiting']);
    expect(removed.notOnShelf).to.eql(['Custer Spar']);
    expect((await User.findById(mine.user._id))!.shelf).to.have.length(2);
  });

  it('keep the shelf as it was before a change, undo_shelf_change puts it back once, and each change is logged', async () => {
    const nothing = await call('undo_shelf_change', {}, headers);
    expect(nothing.isError).to.equal(true);
    expect(nothing.content[0]!.text).to.include('no change to the shelf');
    await data('add_to_shelf', { materials: ['Whiting'] }, headers);
    const first = (await User.findById(mine.user._id))!.shelf!;
    await data('add_to_shelf', { materials: ['Silica', 'EPK'] }, headers);
    const shelf = (await User.findById(mine.user._id))!.shelf!;
    expect(shelf).to.have.length(3);
    // The new materials come after the earlier one, which Undo keeps.
    expect(shelf[0]).to.equal(first[0]);
    expect((await User.findById(mine.user._id))!.shelfPrevious).to.eql(first);
    // Twice is once, and a change that changes nothing keeps the earlier list for Undo.
    await data('add_to_shelf', { materials: ['Whiting'] }, headers);
    expect((await User.findById(mine.user._id))!.shelfPrevious).to.eql(first);
    const removed = await data('remove_from_shelf', { materials: ['Silica'] }, headers);
    expect(removed.undo).to.include('undo_shelf_change');
    expect((await User.findById(mine.user._id))!.shelfPrevious).to.eql(shelf);
    const undone = await data('undo_shelf_change', {}, headers);
    expect(undone).to.eql({ restored: true, materialsOnShelf: 3 });
    expect((await User.findById(mine.user._id))!.shelf).to.eql(shelf);
    expect((await call('undo_shelf_change', {}, headers)).isError).to.equal(true);
    const lines = await Activity.find({ ownedBy, fromCollection: 'shelf' }).sort({ at: 1, _id: 1 }).lean();
    expect(lines.map((l) => [l.action, l.title, l.via])).to.eql([
      ['change', 'Whiting', 'pat'],
      ['change', 'Silica, EPK Kaolin', 'pat'],
      ['change', 'Silica', 'pat'],
      ['undo', 'Shelf', 'pat']
    ]);
  });

  it('move_to_trash moves the account’s own record to the Trash, never deleting it', async () => {
    const { id } = await data('create_recipe', { title: 'Satin', lines: LINES }, headers);
    const shared = await api()
      .post('/share/recipe/' + id)
      .set('Authorization', 'Bearer ' + mine.token);
    const moved = await data('move_to_trash', { kind: 'recipe', id }, headers);
    expect(moved).to.include({ kind: 'recipe', id, title: 'Satin' });
    expect(await Recipe.countDocuments({ _id: id })).to.equal(0);
    const entry = (await Trash.findOne({ ownedBy, recordId: id }).lean())!;
    expect(entry).to.include({ fromCollection: 'recipes', by: 'pat' });
    // Marked with the token that moved it, as the activity line is, so Connected apps can list it.
    const line = (await Activity.findOne({ ownedBy, action: 'trash', recordId: id }).lean())!;
    expect(String(entry.tokenId)).to.equal(String(line.tokenId));
    // Its share link stopped.
    expect(shared).to.have.status(200);
    expect(await ShareLink.countDocuments({ recipeId: id })).to.equal(0);
    expect((await Activity.findOne({ ownedBy, action: 'trash' }).lean())!.title).to.equal('Satin');
    // Put back on the website, it is as it was.
    const back = await api()
      .post('/trash/restore/' + String(entry._id))
      .set('Authorization', 'Bearer ' + mine.token);
    expect(back.body.record.title).to.equal('Satin');

    const other = await makeUser();
    const theirs = (
      await api()
        .post('/notes/create')
        .set('Authorization', 'Bearer ' + other.token)
        .send({ content: 'Theirs', relatedCollection: 'Notes', relatedId: 'general notes' })
    ).body._id as string;
    const refused = await call('move_to_trash', { kind: 'note', id: theirs }, headers);
    expect(refused.content[0]!.text).to.include('No notebook entry with id');
    expect(await Note.countDocuments({ _id: theirs })).to.equal(1);
    // The wrong kind finds nothing either.
    expect((await call('move_to_trash', { kind: 'firing', id }, headers)).isError).to.equal(true);
  });

  it('move_to_trash is refused when the Trash is full, and past the token’s removals an hour', async () => {
    const recipes = await Recipe.insertMany(
      Array.from({ length: 2 }, (_, i) => ({ title: 'R' + i, materials: [{}], ownedBy }))
    );
    await Trash.insertMany(
      Array.from({ length: TRASH_MAX_ACCOUNT }, () => ({
        ownedBy,
        fromCollection: 'notes',
        record: {},
        trashedAt: new Date()
      }))
    );
    const full = await call('move_to_trash', { kind: 'recipe', id: String(recipes[0]!._id) }, headers);
    expect(full.content[0]!.text).to.include('the Trash is full');
    expect(await Recipe.countDocuments({ ownedBy })).to.equal(2);
    await Trash.deleteMany({ ownedBy });

    const row = (await AccessToken.findOne({ userId: mine.user._id }))!;
    process.env.RATE_LIMITS = 'on';
    for (let i = 0; i < TOKEN_DELETES_PER_HOUR; i++) expect(await countTokenDelete(String(row._id))).to.equal(true);
    const over = await call('move_to_trash', { kind: 'recipe', id: String(recipes[1]!._id) }, headers);
    expect(over.content[0]!.text).to.include(`moved ${TOKEN_DELETES_PER_HOUR} records to the Trash`);
    expect(await Recipe.countDocuments({ ownedBy })).to.equal(2);
  });

  it(`count against the account’s ${TOKEN_WRITE_LIMITS.minute} changes a minute, with the record routes`, async function () {
    this.timeout(30000);
    process.env.RATE_LIMITS = 'on';
    for (let i = 0; i < TOKEN_WRITE_LIMITS.minute; i++) {
      expect((await call('add_notebook_entry', { content: 'n' + i }, headers)).isError).to.not.equal(true);
    }
    const over = await call('add_notebook_entry', { content: 'over' }, headers);
    expect(over.content[0]!.text).to.equal(TOO_MANY_CHANGES);
    // The same count as the record routes, for any token of the account; reading goes on.
    const rest = await api()
      .post('/notes/create')
      .set('Authorization', 'Bearer ' + (await makeToken(mine.user, { scopes: ['data:write'] })))
      .send({ content: 'x', relatedCollection: 'Notes', relatedId: 'general notes' });
    expect(rest).to.have.status(429);
    expect((await call('list_notes', {}, headers)).isError).to.not.equal(true);
    expect(await Note.countDocuments({ ownedBy })).to.equal(TOKEN_WRITE_LIMITS.minute);
  });

  it('stop the moment the token is revoked, and never take an OAuth token', async () => {
    expect((await call('add_notebook_entry', { content: 'Before' }, headers)).isError).to.not.equal(true);
    const row = (await AccessToken.findOne({ userId: mine.user._id }))!;
    await api()
      .delete('/tokens/' + String(row._id))
      .set('Authorization', 'Bearer ' + mine.token);
    const after = await rpc('tools/call', { name: 'add_notebook_entry', arguments: { content: 'After' } }, headers);
    expect(after.status).to.equal(401);
    const oauth = await makeToken(mine.user, { kind: 'oauth', scopes: ['data:write'] });
    const viaOauth = await rpc(
      'tools/call',
      { name: 'add_notebook_entry', arguments: { content: 'OAuth' } },
      bearer(oauth)
    );
    expect(viaOauth.status).to.equal(401);
    expect(await Note.countDocuments({ ownedBy })).to.equal(1);
  });
});

describe('MCP: subscription streams', () => {
  it(`keeps at most ${MOST_STREAMS} open from one address without a token, and ends each when its client goes`, async () => {
    const clients = Array.from({ length: MOST_STREAMS }, () => new AbortController());
    const streams = await Promise.all(clients.map((client) => listen(client.signal)));
    for (const stream of streams) {
      expect(stream.status).to.equal(200);
      expect(stream.headers.get('content-type')).to.include('text/event-stream');
    }
    expect(streamsOpen()).to.equal(MOST_STREAMS);
    await until(() => sdkSubscribers() === MOST_STREAMS, 'the SDK serves each stream');
    const over = await listen(new AbortController().signal);
    expect(over.status).to.equal(429);
    expect(((await over.json()) as { error: { message: string } }).error.message).to.include('subscription streams');
    // Other requests from the address are still answered.
    expect((await rpc('ping')).status).to.equal(200);
    // The clients go: the server ends their streams, and the address may open more.
    for (const client of clients) client.abort();
    await until(() => streamsOpen() === 0 && sdkSubscribers() === 0, 'every stream ended, in the SDK too');
    const again = new AbortController();
    const next = await listen(again.signal);
    expect(next.status).to.equal(200);
    again.abort();
    await until(() => streamsOpen() === 0 && sdkSubscribers() === 0, 'the last stream ended');
  });

  it(`keeps ${MOST_STREAMS} for each account, however many accounts share one address`, async () => {
    // Claude's and ChatGPT's servers send many people's requests from a few addresses.
    const first = bearer(await makeToken((await makeUser()).user));
    const second = bearer(await makeToken((await makeUser()).user));
    const clients = Array.from({ length: MOST_STREAMS * 2 }, () => new AbortController());
    const streams = await Promise.all(
      clients.map((client, i) => listen(client.signal, i < MOST_STREAMS ? first : second))
    );
    for (const stream of streams) expect(stream.status).to.equal(200);
    expect(streamsOpen()).to.equal(MOST_STREAMS * 2);
    // Each account's are used up; without a token, the address has its own.
    expect((await listen(new AbortController().signal, first)).status).to.equal(429);
    expect((await listen(new AbortController().signal, second)).status).to.equal(429);
    const anonymous = new AbortController();
    expect((await listen(anonymous.signal)).status).to.equal(200);
    for (const client of [...clients, anonymous]) client.abort();
    await until(() => streamsOpen() === 0 && sdkSubscribers() === 0, 'every stream ended');
  });
});

describe('MCP: limits', () => {
  afterEach(() => {
    process.env.RATE_LIMITS = 'off';
  });

  it('allows 60 requests a minute from one address without a token, more for an account', async function () {
    // About 360 requests: more than the default 5 s on a busy machine.
    this.timeout(30000);
    const { user } = await makeUser();
    const token = await makeToken(user);
    process.env.RATE_LIMITS = 'on';
    let refused: Answer | null = null;
    for (let i = 0; i < 61 && !refused; i++) {
      const answer = await rpc('ping');
      if (answer.status !== 200) refused = answer;
    }
    expect(refused?.status).to.equal(429);
    // The address is used up; a token is counted per account instead, with its own, larger limit.
    for (let i = 0; i < MCP_LIMITS.minute.account; i++) {
      expect((await rpc('ping', {}, bearer(token))).status).to.equal(200);
    }
    expect((await rpc('ping', {}, bearer(token))).status).to.equal(429);
  });

  it('counts a batch as the one request it is, and answers none of its messages', async () => {
    const { user } = await makeUser();
    const headers = bearer(await makeToken(user));
    process.env.RATE_LIMITS = 'on';
    const batch = Array.from({ length: 100 }, (_, i) => ({
      jsonrpc: '2.0',
      id: i + 1,
      method: 'tools/call',
      params: { name: 'match_from_materials', arguments: { lines: LINES, have: ['Whiting'] } }
    }));
    resetFits();
    for (let i = 0; i < 3; i++) {
      const res = await fetch(base() + '/mcp', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json', ...headers },
        body: JSON.stringify(batch)
      });
      expect(res.status).to.equal(400);
    }
    // None of the 300 fits was worked out, so the caller has them all still.
    expect((await call('match_from_materials', { lines: LINES, have: ['Whiting'] }, headers)).isError).to.not.equal(
      true
    );
  });

  it('counts an IPv6 address without a token with its whole /48, so its /56s share one count', async function () {
    this.timeout(30000);
    process.env.RATE_LIMITS = 'on';
    // A /48 of its own for this test (2001:db8:4c::/48), one /56 after another inside it.
    const statuses: number[] = [];
    for (let i = 0; i <= MCP_LIMITS.minute.anyone; i++) {
      const address = `2001:db8:4c:${(i * 256).toString(16)}::1`;
      statuses.push((await rpc('ping', {}, { 'x-forwarded-for': address })).status);
    }
    expect(statuses.slice(0, -1).every((status) => status === 200)).to.equal(true);
    expect(statuses.at(-1)).to.equal(429);
    // Another /48 has its own.
    expect((await rpc('ping', {}, { 'x-forwarded-for': '2001:db8:4d::1' })).status).to.equal(200);
  });

  it('answers tokens that do not work 401 with the challenge, never 429, however many come from one address', async function () {
    this.timeout(30000);
    const { user } = await makeUser();
    const expired = bearer(await makeToken(user, { expiresAt: new Date(Date.now() - 1000) }));
    // One of Claude's or ChatGPT's servers, sending many people's expired tokens.
    const address = '203.0.113.' + (Math.floor(Math.random() * 200) + 20);
    process.env.RATE_LIMITS = 'on';
    for (let i = 0; i < 40; i++) {
      const answer = await rpc(
        'tools/call',
        { name: 'list_recipes', arguments: {} },
        { ...expired, 'x-forwarded-for': address }
      );
      expect(answer.status, 'request ' + i).to.equal(401);
      const challenge = answer.headers.get('www-authenticate')!;
      expect(challenge, 'request ' + i).to.include('error="invalid_token"');
      expect(challenge, 'request ' + i).to.include('resource_metadata="https://glazecalc.test/');
    }
    // A working token from the same address is answered as ever.
    const working = bearer(await makeToken(user));
    expect((await rpc('ping', {}, { ...working, 'x-forwarded-for': address })).status).to.equal(200);
  });

  it('has a ceiling on requests without a token from everyone together, not on those with one', async () => {
    const { user } = await makeUser();
    const headers = bearer(await makeToken(user));
    const before = CEILINGS.mcpAnyone;
    CEILINGS.mcpAnyone = 5;
    await mcpAnyoneAll.resetKey('mcp-anyone-all');
    process.env.RATE_LIMITS = 'on';
    try {
      // Each from its own address, so only the ceiling can stop them.
      const statuses: number[] = [];
      for (let i = 0; i < 6; i++) {
        statuses.push((await rpc('ping', {}, { 'x-forwarded-for': `192.0.2.${100 + i}` })).status);
      }
      expect(statuses).to.eql([200, 200, 200, 200, 200, 429]);
      expect((await rpc('ping', {}, { ...headers, 'x-forwarded-for': '192.0.2.200' })).status).to.equal(200);
    } finally {
      CEILINGS.mcpAnyone = before;
      await mcpAnyoneAll.resetKey('mcp-anyone-all');
    }
  });

  it(`works out at most ${FITS_ANYONE_ALL_PER_MINUTE} fits a minute for everyone without a token together`, () => {
    resetFits();
    process.env.RATE_LIMITS = 'on';
    const now = Date.now();
    for (let i = 0; i < FITS_ANYONE_ALL_PER_MINUTE; i++) countFit({ key: 'ip:198.51.100.' + (i % 100) }, now);
    expect(() => countFit({ key: 'ip:203.0.113.9' }, now)).to.throw(ToolProblem, 'without a Glazecalc account');
    // An account has its own count, and the next minute starts again.
    expect(() => countFit({ key: 'user:1', userId: '1' }, now)).to.not.throw();
    expect(() => countFit({ key: 'ip:203.0.113.9' }, now + 61 * 1000)).to.not.throw();
    resetFits();
  });

  it('does at most ten of the largest fits’ work a minute for everyone without a token together', async () => {
    expect(FIT_WORK_ANYONE_ALL_PER_MINUTE).to.equal(10 * chemistry.WORK);
    resetFits();
    process.env.RATE_LIMITS = 'on';
    const now = Date.now();
    // Ten fits as large as they may be, each from its own address, and the count of fits far from its ceiling.
    for (let i = 0; i < 10; i++) {
      const caller = { key: 'ip:198.51.100.' + i };
      countFit(caller, now);
      chargeFit(caller, chemistry.WORK, now);
    }
    expect(() => countFit({ key: 'ip:203.0.113.9' }, now)).to.throw(ToolProblem, 'without a Glazecalc account');
    // An account's fits are not counted there, and the next minute starts again.
    expect(() => countFit({ key: 'user:1', userId: '1' }, now)).to.not.throw();
    expect(() => countFit({ key: 'ip:203.0.113.9' }, now + 61 * 1000)).to.not.throw();

    // A tool's fit is charged what it did: with all but one unit charged already, one fit fills it.
    resetFits();
    chargeFit({ key: 'ip:198.51.100.1' }, FIT_WORK_ANYONE_ALL_PER_MINUTE - 1);
    const have = ['Minspar 200', 'Whiting', 'EPK', 'Silica'];
    await data('match_from_materials', { lines: LINES, have }, { 'x-forwarded-for': '192.0.2.77' });
    expect(() => countFit({ key: 'ip:203.0.113.9' })).to.throw(ToolProblem, 'without a Glazecalc account');
    resetFits();
  });

  // A list of many materials and a target with many oxides held the server for seconds to minutes
  // (60 of the library's materials and 13 oxides: 7 s; 80: 93 s), anyone's for the asking.
  const MANY_OXIDES = {
    kind: 'unity',
    oxides: {
      K2O: 0.2,
      Na2O: 0.1,
      CaO: 0.5,
      MgO: 0.1,
      ZnO: 0.05,
      BaO: 0.05,
      Al2O3: 0.4,
      B2O3: 0.3,
      SiO2: 3.2,
      TiO2: 0.1,
      Fe2O3: 0.05,
      Li2O: 0.05,
      SrO: 0.05
    }
  };
  /** A tool call, and the work its fits did: the meters fitFor gives them (chemistry.newMeter). */
  const metered = async <T>(run: () => Promise<T>): Promise<{ result: T; work: number }> => {
    const meters: Meter[] = [];
    const lib = chemistry as { newMeter: typeof chemistry.newMeter };
    const original = lib.newMeter;
    lib.newMeter = (most?: number) => {
      const meter = original(most);
      meters.push(meter);
      return meter;
    };
    try {
      const result = await run();
      return { result, work: meters.reduce((sum, meter) => sum + meter.used, 0) };
    } finally {
      lib.newMeter = original;
    }
  };
  /** A shelf at its most: the account's own copies of the library's materials, each named apart. */
  const fullShelf = async (user: { _id: unknown }, token: string) => {
    const library = standardData.load('materials') as Array<Record<string, unknown>>;
    const own = await Material.insertMany(
      Array.from({ length: SHELF_MOST }, (_, i) => {
        const { _id, ...copy } = library[i % library.length]!;
        void _id;
        return { ...copy, name: `${String(copy.name)} (own ${i + 1})`, ownedBy: String(user._id) };
      })
    );
    const shelf = own.map((m) => String(m._id));
    const saved = await api()
      .put('/shelf')
      .set('Authorization', 'Bearer ' + token)
      .send({ shelf });
    expect(saved.status).to.equal(200);
  };

  it('answers the worst fit in about a second, never holding the server longer, and says it stopped short', async function () {
    this.timeout(60000);
    resetFits();
    const materials = (standardData.load('materials') as Array<{ name: string }>).slice(0, 60).map((m) => m.name);
    const started = Date.now();
    const { result: solved, work } = await metered(async () => {
      const solving = data('solve_target', { target: MANY_OXIDES, materials });
      // The tests share the server's event loop: a timer due as the call goes out fires once the loop is free.
      // The bound is the work counted, below; the time only has to be far from the 93 s 80 materials took (3 s
      // allowed was 4 to 12 s on a machine busy with other tests).
      const free = await new Promise<number>((resolve) => setTimeout(() => resolve(Date.now() - started), 50));
      expect(free).to.be.below(30000);
      return solving;
    });
    expect(work).to.be.at.most(1.1 * chemistry.WORK);
    expect(solved.cutShort).to.equal(true);
    expect(solved.closeness.summary).to.include(CUT_SHORT);
    expect(solved.recipe.length).to.be.within(1, 13);
  });

  it(`fits from a shelf at its most, ${SHELF_MOST} materials, for the worst target with the work 60 take`, async function () {
    this.timeout(120000);
    resetFits();
    const { user, token } = await makeUser();
    await fullShelf(user, token);
    const headers = bearer(await makeToken(user));
    const sixty = (standardData.load('materials') as Array<{ name: string }>).slice(0, 60).map((m) => m.name);
    const few = await metered(() => data('solve_target', { target: MANY_OXIDES, materials: sixty }, headers));
    // Every material on the shelf: the first match over them all alone took several times the work allowed.
    const all = await metered(() => data('solve_target', { target: MANY_OXIDES, onHand: true }, headers));
    // Sixty materials and a 13-oxide target are the size WORK is set for: their work is not raised.
    expect(few.work).to.be.at.most(1.25 * chemistry.WORK);
    // Every material takes at most the ceiling's work (lib/chemistry/select.js scaledWork), not 500 materials' worth.
    expect(all.work).to.be.at.most(1.25 * chemistry.WORK * chemistry.WORK_CEILING);
    expect(all.result.cutShort).to.equal(true);
    expect(all.result.recipe.length).to.be.within(1, 13);
    const match = await metered(() => data('match_with_what_i_have', { lines: LINES }, headers));
    expect(match.work).to.be.at.most(1.25 * chemistry.WORK * chemistry.WORK_CEILING);
    expect(match.result.recipe.length).to.be.above(0);
  });

  it(`takes as many materials to fit at once as a shelf holds, ${MOST_MATERIALS}, named or on the shelf`, async function () {
    this.timeout(60000);
    resetFits();
    expect(MOST_MATERIALS).to.equal(SHELF_MOST);
    const names = (standardData.load('materials') as Array<{ name: string }>).map((m) => m.name);
    const unity = { kind: 'unity', oxides: { K2O: 0.3, CaO: 0.7, Al2O3: 0.4, SiO2: 3.2 } };
    // More named than that is refused before any work.
    const tooMany = Array.from({ length: MOST_MATERIALS + 1 }, (_, i) => names[i % names.length]!);
    expect((await call('match_from_materials', { lines: LINES, have: tooMany })).isError).to.equal(true);
    expect((await call('solve_target', { target: unity, materials: tooMany })).isError).to.equal(true);
    // A shelf at its most and another named besides: too many, said in words with how to narrow it, no fit counted.
    const { user, token } = await makeUser();
    await fullShelf(user, token);
    const headers = bearer(await makeToken(user));
    process.env.RATE_LIMITS = 'on';
    const onHand = await call('solve_target', { target: unity, onHand: true, materials: ['Whiting'] }, headers);
    expect(onHand.isError).to.equal(true);
    expect(onHand.content[0]!.text).to.match(
      new RegExp(`^Too many materials to fit at once: ${SHELF_MOST + 1}, .* at most ${SHELF_MOST}\\. Narrow the list`)
    );
    for (let i = 0; i < FITS_PER_MINUTE; i++)
      expect((await call('match_from_materials', { lines: LINES, have: ['Whiting'] }, headers)).isError).to.not.equal(
        true
      );
  });

  it(`works out at most ${FITS_PER_MINUTE} substitutions or matches a minute for one caller`, async () => {
    const { user } = await makeUser();
    const headers = bearer(await makeToken(user));
    resetFits();
    process.env.RATE_LIMITS = 'on';
    const args = { lines: LINES, have: ['Minspar 200', 'Whiting', 'EPK', 'Silica'] };
    for (let i = 0; i < FITS_PER_MINUTE; i++)
      expect((await call('match_from_materials', args, headers)).isError).to.not.equal(true);
    const over = await call('match_from_materials', args, headers);
    expect(over.isError).to.equal(true);
    expect(over.content[0]!.text).to.include('Too many');
    // The other tools still answer.
    expect((await call('analyze_recipe', { lines: LINES }, headers)).isError).to.not.equal(true);
  });

  describe('clay & clay body MCP tools', () => {
    it('searches standard clays, gets details, analyzes bodies, compares materials, and computes test bars publicly', async () => {
      const found = await data('search_clays', { query: 'B-Mix', region: 'US' });
      expect(found.total).to.be.above(0);
      expect(found.clays.some((c: { slug: string }) => c.slug.includes('b-mix'))).to.equal(true);

      const firstSlug = found.clays[0]!.slug as string;
      const detail = await data('get_clay', { clay: firstSlug });
      expect(detail.slug).to.equal(firstSlug);
      expect(detail.disclaimer).to.include('batch to batch');

      const bodyRes = await data('analyze_body', {
        lines: [
          { material: 'EPK', amount: 50 },
          { material: 'Silica', amount: 25 },
          { material: 'Custer Spar', amount: 25 }
        ],
        bodyClass: 'porcelain',
        forming: 'throwing'
      });
      expect(bodyRes.firedAnalysis.SiO2).to.be.above(50);
      expect(bodyRes.silicaToAlumina).to.be.above(1);

      const compared = await data('compare_materials', { materials: ['EPK', 'OM-4 Ball Clay'] });
      expect(compared.materials).to.have.length(2);
      expect(compared.oxideComparison.length).to.be.above(0);

      const bar = await data('calculate_test_bar', {
        mark: 100,
        dry: 94,
        fired: 88,
        firedWeight: 50,
        soakedWeight: 50.6,
        targetFiredSize: 10,
        lidClearance: 0.25,
        targetSlipSg: 1.78
      });
      expect(bar.bar.totalShrinkage).to.be.closeTo(12, 0.01);
      expect(bar.bar.absorption).to.be.closeTo(1.2, 0.01);
      expect(bar.sizing.wetSize).to.be.closeTo(11.3636, 0.01);
      expect(bar.slip.waterPer100gDry).to.be.above(30);
    });

    it('lists, gets, creates, updates (with appendBar), and trashes user clays with scope checks', async () => {
      const { user } = await makeUser();
      const readHeaders = bearer(await makeToken(user, { scopes: ['data:read'] }));
      const writeHeaders = bearer(await makeToken(user, { scopes: ['data:read', 'data:write'] }));

      // Read-only token cannot create a clay.
      const refused = await call('create_clay', { name: 'Studio Reclaim' }, readHeaders);
      expect(refused.isError).to.equal(true);
      expect(refused.content[0]!.text).to.include(READ_ONLY_TOKEN);

      // Name-only clay creation works (no recipe required).
      const created = await data('create_clay', { name: 'Studio Reclaim', bodyClass: 'stoneware' }, writeHeaders);
      expect(created.saved).to.equal(true);
      expect(created.id).to.be.a('string');

      const listed = await data('list_clays', { search: 'Reclaim' }, readHeaders);
      expect(listed.total).to.equal(1);
      expect(listed.clays[0]!.name).to.equal('Studio Reclaim');

      const updated = await data(
        'update_clay',
        {
          id: created.id,
          rev: 0,
          appendBar: { cone: '6', mark: 100, fired: 88, firedWeight: 50, soakedWeight: 50.7 }
        },
        writeHeaders
      );
      expect(updated.rev).to.equal(1);

      const fetched = await data('get_my_clay', { id: created.id }, readHeaders);
      expect(fetched.bars).to.have.length(1);
      expect(fetched.bars[0]!.cone).to.equal('6');

      const trashed = await data('trash_clay', { id: created.id, rev: 1 }, writeHeaders);
      expect(trashed.kind).to.equal('clay');
      expect(trashed.inTrashUntil).to.be.a('string');

      const afterTrash = await data('list_clays', {}, readHeaders);
      expect(afterTrash.total).to.equal(0);
    });
  });
});
