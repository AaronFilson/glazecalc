import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import {
  asciiDigits,
  englishStandsIn,
  fontFaces,
  fontPreloads,
  inlineScripts,
  MAX_GZIPPED,
  pageProblems,
  problemsWith,
  startDocument,
  textOf,
  urlFor,
  withFontPreloads
} from '../../scripts/prerender.mjs';
import pages from '../../lib/pages.js';
import languages from '../../lib/regions/languages.js';
import { adviceFiles, adviceKeys } from '../../scripts/advice-i18n.mjs';
import {
  coneFiles,
  coneKeys,
  extraConeEntries,
  extraMaterialEntries,
  famousGlazesByMaterial,
  keysOf,
  materialFiles,
  materialKeys,
  materialNameFiles,
  perMaterialFiles,
  standardMaterials
} from '../../scripts/material-i18n.mjs';
import { readPrerendered } from '../lib/prerendered.ts';
import { expect } from './support/app.ts';

// The build's prerender (scripts/prerender.mjs) fails on a page that is not
// right; these are its checks, and the server's reading of the files it writes.
const INDEX = `<!doctype html><html lang="en"><head>
<meta http-equiv="Content-Security-Policy" content="script-src 'sha256-abc'">
<script>window.theme = 1;</script></head><body><gc-root></gc-root></body></html>`;
const START = startDocument(INDEX);
const WORDS = 'Firing a glaze in a small electric kiln, step by step. '.repeat(10);
const page = (body: string, extra = '') =>
  START.replace('</gc-root>', body + '</gc-root>').replace(
    '</head>',
    `<style nonce="__GC_NONCE__">a{}</style>${extra}</head>`
  );

describe('prerender checks', () => {
  it("reads a cone chart written in a language's own digits (Bengali, Marathi, Arabic) as the figures", () => {
    expect(asciiDigits('১৩০৫ ১,৩০৫')).to.equal('1305 1,305');
    expect(asciiDigits('१३०५')).to.equal('1305');
    expect(asciiDigits('١٬٣٠٥ and 1305')).to.equal('1٬305 and 1305');
    const chart = (figure: string) => page(`<main><h1>Orton</h1><p>SK</p><td>${figure}</td>${WORDS}</main>`);
    for (const figure of ['1305', '1,305', '১৩০৫', '१,३०५', '١٬٣٠٥'])
      expect(pageProblems(chart(figure), '/cones'), figure).not.to.include('it lacks the Orton or SK chart');
    expect(pageProblems(chart('—'), '/cones')).to.include('it lacks the Orton or SK chart');
  });

  it('gives the render a root the server can rewrite, and addresses by language', () => {
    expect(START).to.include('<gc-root ngCspNonce="__GC_NONCE__">');
    expect(() => startDocument('<html></html>')).to.throw('<gc-root>');
    expect(urlFor('en', '/')).to.equal('/');
    expect(urlFor('de', '/')).to.equal('/de/');
    expect(urlFor('de', '/guides/firing')).to.equal('/de/guides/firing');
  });

  it('fails the advice page without all the standard advice, and any page too large', () => {
    const advice = (count: number) =>
      page(`<ul class="general-advice">${'<li><h3>Tip</h3><p>Words</p></li>'.repeat(count)}</ul>`);
    expect(pageProblems(advice(8), '/advice')).to.eql([]);
    expect(pageProblems(advice(0), '/advice')).to.eql(['it shows 0 of the 8 pieces of standard advice']);
    // Other pages have no such list.
    expect(pageProblems(advice(0), '/guides')).to.eql([]);
    // Random text, which compresses as little as any: a page that carries more than it shows.
    const large = page(`<p>${crypto.randomBytes(MAX_GZIPPED).toString('base64')}</p>`);
    expect(pageProblems(large, '/guides')).to.eql(['it is over 120 kB gzipped']);
  });

  it('fails a guide that does not link every other guide, so a search engine can follow them', () => {
    const guides = pages.PUBLIC_PAGES.filter((p) => p.startsWith('/guides/'));
    const links = (list: string[]) => page(list.map((p) => `<a href="${p}">x</a>`).join(''));
    const [first, ...others] = guides;
    expect(pageProblems(links(others), first!)).to.eql([]);
    // In another language the links carry its prefix.
    expect(pageProblems(links(others.map((p) => '/de' + p)), first!)).to.eql([]);
    expect(pageProblems(links(others.slice(1)), first!)).to.eql([`it does not link the guide ${others[0]}`]);
    // Text that only names the address is no link; the list of the guides is not a guide.
    expect(pageProblems(page(`<p>${others[0]}"</p>`), first!)).to.have.length(others.length);
    expect(pageProblems(links([]), '/guides')).to.eql([]);
    // When page-dates has a date for the guide, its Article must carry dateModified.
    expect(pageProblems(links(others), first!, 'en', '2026-11-04')).to.eql(['its Article has no dateModified']);
    const dated = page(
      others.map((p) => `<a href="${p}">x</a>`).join(''),
      '<script type="application/ld+json">{"@type":"Article","dateModified":"2026-11-04"}</script>'
    );
    expect(pageProblems(dated, first!, 'en', '2026-11-04')).to.eql([]);
  });

  it('fails the list of materials without a link to every material page, so a search engine can find them', () => {
    const links = (list: readonly string[]) => page(list.map((p) => `<a href="${p}">x</a>`).join(''));
    expect(pageProblems(links(pages.MATERIAL_PAGES), '/materials')).to.eql([]);
    // In another language the links carry its prefix.
    expect(pageProblems(links(pages.MATERIAL_PAGES.map((p) => '/de' + p)), '/materials')).to.eql([]);
    const [first, ...others] = pages.MATERIAL_PAGES;
    expect(pageProblems(links(others), '/materials')).to.eql([
      `it does not link ${1} material page(s), such as ${first}`
    ]);
    // A page of one material is not the list.
    expect(pageProblems(links([]), pages.MATERIAL_PAGES[0]!)).to.eql([]);
  });

  it('fails a cone chart without its figures', () => {
    const chart = page('<h2>Orton cones</h2><td>1305</td><h2>SK cones</h2> SK 7');
    expect(pageProblems(chart, '/cones')).to.eql([]);
    expect(pageProblems(page('<h2>Orton cones</h2><td>1305</td>'), '/cones')).to.eql([
      'it lacks the Orton or SK chart'
    ]);
    expect(pageProblems(page('<h2>Orton cones</h2> SK'), '/cones')).to.eql(['it lacks the Orton or SK chart']);
  });

  it('renders the reference pages in the languages they are translated into, as the others would show the same English', () => {
    expect(pages.prerenderLanguages('/cones', ['en', 'de'], ['en'])).to.eql(['en']);
    expect(pages.prerenderLanguages('/cones', ['en', 'de'], ['en', 'de'])).to.eql(['en', 'de']);
    // A material's page too, in each language it is translated into.
    expect(pages.prerenderLanguages('/materials/silica', ['en', 'de'], ['en', 'de'])).to.eql(['en', 'de']);
    expect(pages.prerenderLanguages('/materials/silica', ['en', 'de'], ['en'])).to.eql(['en']);
    expect(pages.prerenderLanguages('/guides/firing', ['en', 'de'])).to.eql(['en', 'de']);
  });

  it("finds a material's page where English stands in, without failing the build: the notice, or an English note", () => {
    const material = (body: string) => page(`<main><h1>Silica</h1>${body}${WORDS}</main>`);
    expect(englishStandsIn(material('<p>Quarz, gemahlen.</p>'), '/materials/silica', 'de')).to.equal(null);
    expect(
      englishStandsIn(material('<p _ngcontent-ng-c1="" lang="en">Ground quartz.</p>'), '/materials/silica', 'de')
    ).to.equal('a note is in English');
    expect(englishStandsIn(material('<p class="guide-note">Not translated.</p>'), '/materials/silica', 'de')).to.equal(
      'it carries the notice that it is not translated'
    );
    // English is English; other pages are not checked this way.
    expect(englishStandsIn(material('<p lang="en">Ground quartz.</p>'), '/materials/silica', 'en')).to.equal(null);
    expect(englishStandsIn(material('<p lang="en">x</p>'), '/guides/firing', 'de')).to.equal(null);
    // The footer names each language in itself, English among them: that is no note.
    expect(
      englishStandsIn(material('') + '<footer><a lang="en">English</a></footer>', '/materials/silica', 'de')
    ).to.equal(null);
  });

  it('fails a reference page that says it is not translated, in a language it is translated into', () => {
    const notice = page('<p class="guide-note">Not translated.</p><td>1305</td> Orton SK');
    expect(pageProblems(notice, '/cones', 'en')).to.eql(['it carries the notice that it is not translated']);
    // In a language it is not translated into, the notice is right; other pages have notes of their own.
    // (Taken from lib/regions/languages.js; once every language has them, there is none to try.)
    const untranslated = languages.LANGUAGE_CODES.find((code) => !languages.REFERENCE_LANGUAGES.includes(code));
    if (untranslated) expect(pageProblems(notice, '/cones', untranslated)).to.eql([]);
    const translated = languages.REFERENCE_LANGUAGES.find((code) => code !== 'en');
    if (translated) {
      expect(pageProblems(notice, '/cones', translated)).to.eql(['it carries the notice that it is not translated']);
    }
    expect(pageProblems(notice, '/guides', 'en')).to.eql([]);
  });

  it('accepts a page with its text, the policy <meta> and the placeholder', () => {
    const html = page(`<h1>Firing</h1><p>${WORDS}</p>`, '<script id="ng-state" type="application/json">{}</script>');
    expect(problemsWith(html, START)).to.eql([]);
  });

  it('fails the not-found page, a page with little text and a lost policy', () => {
    expect(problemsWith(page(`<gc-not-found-page><p>${WORDS}</p></gc-not-found-page>`), START)).to.eql([
      'it is the not-found page'
    ]);
    expect(problemsWith(page('<p>Short</p>'), START).join()).to.include('it has only 5 characters of text');
    expect(problemsWith(page(`<p>${WORDS}</p>`).replace('http-equiv="Content-Security-Policy"', ''), START)).to.eql([
      "it has lost the build's policy <meta>"
    ]);
  });

  it('fails an inline script the policy does not know, and a page without the nonce placeholder', () => {
    expect(problemsWith(page(`<p>${WORDS}</p>`, '<script>alert(1)</script>'), START)).to.eql([
      'it has an inline script the policy does not know'
    ]);
    expect(problemsWith(page(`<p>${WORDS}</p>`).replaceAll('__GC_NONCE__', 'x'), START).join()).to.include('no nonce');
  });

  it('fails a page in the wrong language and a style without the nonce', () => {
    const html = page(`<p>${WORDS}</p>`);
    expect(problemsWith(html, START, 'en')).to.eql([]);
    expect(problemsWith(html, START, 'de')).to.eql(['it is not in de']);
    expect(problemsWith(html.replace('</head>', '<style>a{}</style></head>'), START)).to.eql([
      'it has a <style> without the nonce'
    ]);
  });

  it('counts only the text in the root, not its scripts and styles', () => {
    const html = page('<p>One</p><style>.x{}</style><script>var two;</script><p>three</p>');
    expect(textOf(html)).to.equal('One three');
    expect(inlineScripts(html)).to.eql(['window.theme = 1;', 'var two;']);
  });

  it('finds an inline script however its tags are written, as a browser runs it', () => {
    expect(
      inlineScripts('<SCRIPT>one()</SCRIPT><script >two()</script ><Script type="module">three()</sCrIpT\n>')
    ).to.eql(['one()', 'two()', 'three()']);
    expect(inlineScripts('<SCRIPT SRC="/main.js"></SCRIPT><script TYPE="application/json">{}</script>')).to.eql([]);
    expect(problemsWith(page(`<p>${WORDS}</p>`, '<SCRIPT>alert(1)</script >'), START)).to.eql([
      'it has an inline script the policy does not know'
    ]);
  });
});

describe('font preloads', () => {
  // As the build writes the stylesheet: Lora's files by script, Noto Serif's for what Lora lacks.
  const CSS = [
    '@font-face{font-family:Lora Variable;font-style:normal;src:url("./media/lora-cyrillic-1.woff2") format("woff2");unicode-range:U+0400-045F}',
    '@font-face{font-family:Lora Variable;font-style:normal;src:url("./media/lora-latin-ext-2.woff2") format("woff2");unicode-range:U+0100-02BA}',
    '@font-face{font-family:Lora Variable;font-style:normal;src:url("./media/lora-latin-3.woff2") format("woff2");unicode-range:U+0000-00FF,U+2000-206F}',
    '@font-face{font-family:Lora Variable;font-style:italic;src:url("./media/lora-latin-italic-4.woff2") format("woff2");unicode-range:U+0000-00FF}',
    "@font-face{font-family:'Noto Serif Sub';font-style:normal;src:url('./media/noto-math-5.woff2') format('woff2');unicode-range:U+2070-2071,U+2074-208E}",
    '@font-face{font-family:Bootstrap Icons;src:url("./media/icons-6.woff2")}'
  ].join('');
  const FACES = fontFaces(CSS);
  const files = (html: string) => [...fontPreloads(html, FACES).matchAll(/href="([^"]+)"/g)].map((match) => match[1]);

  it('reads the upright faces of the text fonts, with their files and ranges', () => {
    expect(FACES.map((face) => face.url)).to.eql([
      'media/lora-cyrillic-1.woff2',
      'media/lora-latin-ext-2.woff2',
      'media/lora-latin-3.woff2',
      'media/noto-math-5.woff2'
    ]);
    expect(FACES[2]!.ranges).to.eql([
      [0, 255],
      [0x2000, 0x206f]
    ]);
  });

  it('preloads the files the opening of the page is set in, and not the footer', () => {
    expect(files(page('<h1>Brennen</h1><p>Kegel im Ofen</p>'))).to.eql(['media/lora-latin-3.woff2']);
    expect(files(page('<h1>Пещ</h1><p>Конуси: SiO₂</p>'))).to.eql([
      'media/lora-cyrillic-1.woff2',
      'media/lora-latin-3.woff2',
      'media/noto-math-5.woff2'
    ]);
    expect(files(page('<p>Kegel</p><footer><a lang="bg">Български</a><a lang="cs">Čeština</a></footer>'))).to.eql([
      'media/lora-latin-3.woff2'
    ]);
    // Japanese is set in the device's own font (client/styles.scss): only its Latin, spaces and signs need a file.
    expect(files(page('<h1>基本の窯焚き</h1><p>ゼーゲル式</p>'))).to.eql(['media/lora-latin-3.woff2']);
    expect(files(page('<h1>Glazecalc の釉薬</h1><p>SiO₂ と Al₂O₃</p>'))).to.eql([
      'media/lora-latin-3.woff2',
      'media/noto-math-5.woff2'
    ]);
    // A sign far down the page loads when it is drawn.
    expect(files(page(`<p>${'Kegel '.repeat(400)} SiO₂</p>`))).to.eql(['media/lora-latin-3.woff2']);
  });

  it('puts the preloads ahead of the stylesheet, as fonts fetched without credentials', () => {
    const html = page('<p>Kegel</p>').replace('</head>', '<link rel="stylesheet" href="styles.css"></head>');
    expect(withFontPreloads(html, FACES)).to.include(
      '<link rel="preload" href="media/lora-latin-3.woff2" as="font" type="font/woff2" crossorigin="anonymous"><link rel="stylesheet"'
    );
  });
});

describe('prerendered files', () => {
  it('are read from .html.gz (and plain .html fallback) by their path from the folder, each time', async () => {
    const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'prerendered-'));
    try {
      fs.mkdirSync(path.join(folder, 'de', 'guides'), { recursive: true });
      fs.writeFileSync(path.join(folder, 'de', 'index.html.gz'), zlib.gzipSync('home'));
      fs.writeFileSync(path.join(folder, 'de', 'guides', 'firing.html.gz'), zlib.gzipSync('Brennen – ελληνικά'));
      fs.writeFileSync(path.join(folder, 'de', 'guides', 'plain.html'), 'plain fallback');
      expect(await readPrerendered(folder, 'de/index.html')).to.equal('home');
      expect(await readPrerendered(folder, 'de/guides/firing.html')).to.equal('Brennen – ελληνικά');
      expect(await readPrerendered(folder, 'de/guides/plain.html')).to.equal('plain fallback');
      expect(await readPrerendered(folder, 'de/guides/glazes.html')).to.equal(undefined);
      // A new build's file is sent from the next reply on: nothing is kept.
      fs.writeFileSync(path.join(folder, 'de', 'index.html.gz'), zlib.gzipSync('home, rebuilt'));
      expect(await readPrerendered(folder, 'de/index.html')).to.equal('home, rebuilt');
    } finally {
      fs.rmSync(folder, { recursive: true, force: true });
    }
  });

  it('are none where the folder is missing, and rethrow corrupt or non-missing errors', async () => {
    expect(await readPrerendered(path.join(os.tmpdir(), 'no-such-prerendered-folder'), 'de/index.html')).to.equal(
      undefined
    );
    const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'prerendered-err-'));
    try {
      fs.mkdirSync(path.join(folder, 'de'), { recursive: true });
      fs.writeFileSync(path.join(folder, 'de', 'bad.html.gz'), 'not-gzip');
      let caught: unknown;
      try {
        await readPrerendered(folder, 'de/bad.html');
      } catch (err) {
        caught = err;
      }
      expect(caught).to.be.an('error');
    } finally {
      fs.rmSync(folder, { recursive: true, force: true });
    }
  });
});

describe("the advice page's translations (scripts/advice-i18n.mjs)", () => {
  it("are the standard advice's words from each language's records, and no others", () => {
    const keys = adviceKeys();
    // A title, a text and a list of tags for each of the 8.
    expect(keys.size).to.equal(24);
    const files = adviceFiles();
    const records = path.join(import.meta.dirname, '..', '..', 'client', 'public', 'i18n', 'records');
    expect(Object.keys(files).sort()).to.eql(fs.readdirSync(records).sort());
    const english = JSON.parse(files['en.json']!) as Record<string, string>;
    expect(Object.keys(english).sort()).to.eql([...keys].sort());
    expect(Object.values(english)).to.include('Have a system');
    for (const [name, text] of Object.entries(files)) {
      const all = JSON.parse(fs.readFileSync(path.join(records, name), 'utf8')) as Record<string, string>;
      for (const [key, value] of Object.entries(JSON.parse(text) as Record<string, string>)) {
        expect(keys.has(key), `${name} ${key}`).to.equal(true);
        expect(value, `${name} ${key}`).to.equal(all[key]);
      }
    }
  });
});

describe("the standard materials' and the cone charts' translations (scripts/material-i18n.mjs)", () => {
  const records = path.join(import.meta.dirname, '..', '..', 'client', 'public', 'i18n', 'records');

  it("are the materials' notes and hazards, and the charts' notes, from each language's records, and no others", () => {
    const material = materialKeys();
    const cones = coneKeys();
    // Three notes, one for each chart, and none of them a material's.
    expect(cones.size).to.equal(3);
    for (const key of cones) expect(material.has(key), key).to.equal(false);
    expect(material.size).to.be.above(250);
    const famousBySlug = famousGlazesByMaterial();
    for (const [files, keys, extrasOf] of [
      [materialFiles(), material, (lang: string) => extraMaterialEntries(lang, { famousBySlug })],
      [coneFiles(), cones, (lang: string) => extraConeEntries(lang)]
    ] as const) {
      expect(Object.keys(files).sort()).to.eql(fs.readdirSync(records).sort());
      for (const [name, text] of Object.entries(files)) {
        const language = name.slice(0, -'.json'.length);
        const all = JSON.parse(fs.readFileSync(path.join(records, name), 'utf8')) as Record<string, string>;
        const extras = extrasOf(language);
        for (const [key, value] of Object.entries(JSON.parse(text) as Record<string, string>)) {
          if (key in extras) {
            expect(value, `${name} ${key}`).to.equal(extras[key]);
          } else {
            expect(keys.has(key), `${name} ${key}`).to.equal(true);
            expect(value, `${name} ${key}`).to.equal(all[key]);
          }
        }
      }
    }
  });

  it("give each material's page its own words alone, in each language but English, and keep FAMOUS_BY_MATERIAL in sync", () => {
    const files = perMaterialFiles();
    expect(Object.keys(files)).not.to.include('en');
    expect(Object.keys(files)).to.include('de');
    const silica = JSON.parse(files['de']!['silica']!) as Record<string, string>;
    const silicaRecord = standardMaterials().find((m) => m.name === 'Silica')!;
    const extras = extraMaterialEntries('de', {
      famousBySlug: famousGlazesByMaterial(),
      materials: [silicaRecord]
    });
    const keys = [...keysOf(silicaRecord), ...Object.keys(extras)];
    expect(Object.keys(silica).sort()).to.eql(keys.sort());
    expect(Object.keys(files['de']!)).to.have.length(pages.MATERIAL_PAGES.length);
    const liveFamous = Object.fromEntries(
      Object.entries(famousGlazesByMaterial()).map(([slug, list]) => [
        slug,
        list.map((g) => ({ slug: g.slug, name: g.names['en'] }))
      ])
    );
    const stdSource = fs.readFileSync(
      path.join(import.meta.dirname, '..', '..', 'client', 'app', 'pages', 'materials', 'standard-materials.ts'),
      'utf8'
    );
    const blockMatch = /export const FAMOUS_BY_MATERIAL[^=]*=\s*(\{[\s\S]*?\n\});/.exec(stdSource);
    expect(blockMatch, 'FAMOUS_BY_MATERIAL block').to.not.equal(null);
    const parsedFamous = JSON.parse(
      blockMatch![1]!
        .replace(/([{,]\s*)([a-zA-Z0-9_-]+)\s*:/g, '$1"$2":')
        .replace(/'([^'\\]*(?:\\.[^'\\]*)*)'/g, (_m, s: string) => JSON.stringify(s.replace(/\\'/g, "'")))
        .replace(/,(\s*[}\]])/g, '$1')
    ) as Record<string, Array<{ slug: string; name: string }>>;
    expect(parsedFamous).to.deep.equal(liveFamous);
    const nameFiles = materialNameFiles();
    expect(Object.keys(nameFiles)).not.to.include('en.json');
    expect(JSON.parse(nameFiles['de.json']!)['name.silica']).to.equal('Quarzmehl');
  });

  it('hold every key in English, and the cone notes (which carry the witness cone advice) in English too', () => {
    const english = JSON.parse(materialFiles()['en.json']!) as Record<string, string>;
    expect(Object.keys(english).sort()).to.eql([...materialKeys()].sort());
    const notes = Object.values(JSON.parse(coneFiles()['en.json']!) as Record<string, string>);
    expect(notes).to.have.length(3);
    for (const note of notes) expect(note).to.match(/witness cone|Orton publishes no figure above cone 14/);
    expect(Object.values(english)).to.include('Theoretical formula');
  });
});
