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
// Once they are translated, the review prompts, from translation-review-prompt.md: each lists the messages of
// the language's file that are new or changed since a commit (the one with the English, before translating),
// with their English and translation side by side. Then review-notes.js adds what the translators flagged.
//   GLAZECALC_SCRATCH=... node make-delta-prompts.js clay --review <commit> [codes]
//   → <scratch>/review/<code>-<scope>.md
// A language that is not in LANGUAGES (wave.js has the later waves') takes its English name from
// lib/regions/languages.js and its readers' countries from lib/regions.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { LANGUAGES, fill, write, chunks, notes } = require('./wave');
const { LIVE_LANGUAGES, languageFor } = require('../../../lib/regions/languages.js');
const { REGIONS } = require('../../../lib/regions/index.js');

const ROOT = path.resolve(__dirname, '..', '..', '..');
const args = process.argv.slice(2);
const reviewAt = args.indexOf('--review');
const since = reviewAt === -1 ? null : args[reviewAt + 1];
if (reviewAt !== -1 && !since) throw new Error('Review since which commit? For example: --review 5ebb64a9');
const [scope, ...asked] = args.filter((_, i) => reviewAt === -1 || (i !== reviewAt && i !== reviewAt + 1));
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
/** The file as it was at a commit; {} where it did not exist. */
const readAt = (commit, relative) => {
  try {
    const text = execFileSync('git', ['show', `${commit}:${relative}`], { cwd: ROOT, encoding: 'utf8', stdio: 'pipe' });
    return flatten(JSON.parse(text));
  } catch {
    return {};
  }
};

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
const where = `Where each shows, and what to keep as it is: the part **${scope}** of\n  ${CHUNKS} (the heading "## ${scope}").`;

/** The translation prompt: the messages the language's file lacks. */
function translatePrompt(code) {
  const theirs = read(fileOf(code));
  const missing = Object.keys(english).filter((key) => !(key in theirs));
  if (!missing.length) return null;
  const { language, country } = about(code);
  const list = missing.map((key) => `  - \`${key}\`: ${JSON.stringify(english[key])}`).join('\n');
  const files = [
    `- \`${fileOf(code)}\`: add the ${missing.length} message(s) below, which the English file \`${fileOf('en')}\``,
    `  has and yours lacks, each at its place in the English's key order. Change no other message: the rest are`,
    `  translated and checked already. ${where}`,
    '',
    list
  ].join('\n');
  return fill('translate-prompt.md', {
    LANGUAGE: language,
    CODE: code,
    COUNTRY: country,
    FILES: files,
    NOTES: LANGUAGES[code] ? notes(code, 'translate') : ''
  });
}

/** The review prompt: the messages new or changed since the commit, English and translation side by side. */
function reviewPrompt(code) {
  const theirs = read(fileOf(code));
  const before = readAt(since, fileOf(code));
  const changed = Object.keys(english).filter((key) => key in theirs && theirs[key] !== before[key]);
  if (!changed.length) return null;
  const { language, country } = about(code);
  const list = changed
    .map((key) => `  - \`${key}\`: ${JSON.stringify(english[key])} → ${JSON.stringify(theirs[key])}`)
    .join('\n');
  const files = [
    `Your files: in \`${fileOf(code)}\`, only the ${changed.length} message(s) below (English → translation), new or`,
    `changed since the rest of the file was reviewed. Review no other message, but read the file's other messages`,
    `that name the same things: the same thing is called the same everywhere. The English is \`${fileOf('en')}\`.`,
    where,
    '',
    list
  ].join('\n');
  const prompt = fill('translation-review-prompt.md', {
    LANGUAGE: language,
    CODE: code,
    COUNTRY: country,
    SECTIONS: `"${scope}"`,
    CHUNKS,
    NOTES: LANGUAGES[code] ? notes(code, 'review') : ''
  });
  const yourFiles = /^Your files \(English → translation[^\n]*\n[^\n]*\n/m;
  if (!yourFiles.test(prompt)) throw new Error('translation-review-prompt.md: its "Your files" lines have changed.');
  return prompt.replace(yourFiles, files + '\n');
}

let count = 0;
for (const code of languages) {
  const prompt = since ? reviewPrompt(code) : translatePrompt(code);
  if (!prompt) continue;
  write(`${since ? 'review' : 'delta'}/${code}-${scope}.md`, prompt);
  count++;
}
console.log(count, 'prompts in', since ? 'review/' : 'delta/');
