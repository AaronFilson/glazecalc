// One translation prompt per language for the messages of one part of the app that its English has and the
// language's file lacks: English added since the language was translated, or changed since (npm run
// i18n:sources takes out a translation made from older English, so run it first). The prompt is
// translate-prompt.md, with the same rules and the waves' lessons, its "Your files" naming the messages, and
// chunks.md's part saying where they show. The other steps of the process follow as for any translation:
// review, make consistent, the proofing tiers (README.md).
//   GLAZECALC_SCRATCH=... node make-delta-prompts.js clay          every live language that lacks some
//   GLAZECALC_SCRATCH=... node make-delta-prompts.js clay de fr    those languages
//   GLAZECALC_SCRATCH=... node make-delta-prompts.js app ...       the root file, client/public/i18n/<code>.json
//   → <scratch>/delta/<code>-<scope>.md
// A language that is not in LANGUAGES (wave.js has the later waves') takes its English name from
// lib/regions/languages.js and its readers' countries from lib/regions.
const fs = require('node:fs');
const path = require('node:path');
const { LANGUAGES, fill, write, chunks, notes } = require('./wave');
const { LIVE_LANGUAGES, languageFor } = require('../../../lib/regions/languages.js');
const { REGIONS } = require('../../../lib/regions/index.js');

const ROOT = path.resolve(__dirname, '..', '..', '..');
const [scope, ...asked] = process.argv.slice(2);
if (!scope) throw new Error('Which part? For example: node make-delta-prompts.js clay');
const folder = scope === 'app' ? '' : scope;
const fileOf = (code) => path.posix.join('client/public/i18n', folder, code + '.json');

/** { a: { b: 'x' } } as { 'a.b': 'x' }. */
const flatten = (messages, prefix = '', into = {}) => {
  for (const [key, value] of Object.entries(messages)) {
    const name = prefix ? prefix + '.' + key : key;
    if (value && typeof value === 'object') flatten(value, name, into);
    else into[name] = value;
  }
  return into;
};
const read = (relative) =>
  fs.existsSync(path.join(ROOT, relative))
    ? flatten(JSON.parse(fs.readFileSync(path.join(ROOT, relative), 'utf8')))
    : {};

const english = read(fileOf('en'));
if (!Object.keys(english).length) throw new Error(`${fileOf('en')}: no English to translate from.`);
for (const code of asked) {
  if (!languageFor(code) || code === 'en') throw new Error(`${code}: not a language of the app.`);
}
const languages = asked.length ? asked : LIVE_LANGUAGES.filter((code) => code !== 'en');

/** The language's name and its readers' countries, from wave.js or else from lib/regions. */
function about(code) {
  if (LANGUAGES[code]) return { language: LANGUAGES[code].language, country: LANGUAGES[code].country };
  const countries = REGIONS.filter((region) => region.languages.includes(code)).map((region) => region.name);
  const country =
    countries.length > 1
      ? countries.slice(0, -1).join(', ') + ' and ' + countries.at(-1)
      : (countries[0] ?? `the places ${languageFor(code).english} is spoken`);
  return { language: languageFor(code).english, country };
}

const CHUNKS = chunks();
let count = 0;
for (const code of languages) {
  const theirs = read(fileOf(code));
  const missing = Object.keys(english).filter((key) => !(key in theirs));
  if (!missing.length) continue;
  const { language, country } = about(code);
  const list = missing.map((key) => `  - \`${key}\`: ${JSON.stringify(english[key])}`).join('\n');
  const files = [
    `- \`${fileOf(code)}\`: add the ${missing.length} message(s) below, which the English file \`${fileOf('en')}\``,
    `  has and yours lacks, each at its place in the English's key order. Change no other message: the rest are`,
    `  translated and checked already. Where each shows, and what to keep as it is: the part **${scope}** of`,
    `  ${CHUNKS} (the heading "## ${scope}").`,
    '',
    list
  ].join('\n');
  write(
    `delta/${code}-${scope}.md`,
    fill('translate-prompt.md', {
      LANGUAGE: language,
      CODE: code,
      COUNTRY: country,
      FILES: files,
      NOTES: LANGUAGES[code] ? notes(code, 'translate') : ''
    })
  );
  count++;
}
console.log(count, 'prompts in delta/');
