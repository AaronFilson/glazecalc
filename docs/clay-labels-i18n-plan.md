# Translating the clay labels (plan)

Written 2026-12-14; revised the same day after review.

**Status (2026-12-15):** step 0, the region data fix, merged as PR #258. Steps 1–4 are done on `clay-labels-i18n`,
rebased onto master after #258–#260: the code and English (4d190b88; 5ebb64a9 before the rebase), and the 58 messages in
the 104 languages by the normal process. They were translated (45 agent groups, from `make-delta-prompts.js clay`),
reviewed by other agents (`--review 5ebb64a9`, 45 groups), and made consistent across each language's files (26 groups).
The 303 safety-tagged entries that changed (mostly material notes, in 97 languages) were back-translated blind and
compared with the English. The comparison found nothing this work had made wrong, but for one Sindhi lead-frit note, and
fixed about 35 older errors it came across. Among them: a Sindhi cleaning line whose "rather than an abrasive cleaner"
read "or else", Tigrinya "nausea" written "commotion", nine Italian notes with "a little" for "some", and Digitalfire's
barium carbonate quote in safe-mixing, which read "do not mix it with sugar" (or "table salt/sugar") in 16 languages
instead of "do not mistake it for sugar". The fixed lines were back-translated again. `npm run check:i18n`, Tier 0 and
Tier 2 are clean, Tier 1's 110 new suspects were triaged (108 allowlisted, 2 typos fixed), and the server and client
suites pass. Tier 3 (cross-model, run by the owner) is still to do. Step 5: the branch is pushed and its PR opened, with
the end-to-end tests left to CI.

**Tier 3 proofing (2026-12-16):** a full cross-model Tier 3 audit (blind back-translation plus semantic judging against each language's style sheet) covered all 104 non-English languages across the PR's 8,125 changed entries. Verified defects were fixed across 74 languages (356 modified files, 2,303 edited entries), including critical safety and terminology corrections (e.g. Hausa lead-free wording, Sindhi imperative and between-firings wording, Luganda wet-cleanup and respirator/enclosure wording, Wolof `< 1%` silica limits and copper/hazard terms, Xhosa kiln-sitter warning, Kikuyu frit softening and eye-safety terms, Cebuano Tagalog-false-friend `malunok` → `matulon` and kiln-firing verb, Fula lungs and kiln-sitter terms, and Shahmukhi Punjabi untranslated safety/clay terms). All 521 edited safety and safety-critical entries across 40 languages were blindly re-verified to **0 critical / 0 major**, Tier 1 PR-delta spellcheck suspects were triaged to **0**, and the P0 semantic reports (`docs/translations/proof/reports/*-p0.json`) and `docs/translations/proof/ledger.json` were updated.

The rebase met #259, which links the clay pages' cone ranges to the cone chart, and #259 and #260, which added
cone-chart messages to `reference`. The clay pages keep both: the translated labels, linked. In the 24 reference files
where both had changed a message, this branch's wording was kept. Some of their new translations use a stoneware word
the consistency pass had replaced (Afrikaans "klipwerk" beside "steengoed"): a consistency check for a later pass.

What the process should take from this run: a consistency pass that adds words to a `meta.*` description must
keep it to 160 code points (eight went over); and a spec that calls `translate()` must make its own TranslocoService
(`clay-labels.spec.ts` read whatever an earlier spec in the worker had loaded).

What step 4 left open, for the owner:

- **English:** the clay guide's fit-test item 2 calls IWCT "Ice-Water-to-Boiling-Water"; the catalog and Digitalfire
  say 300 °F to ice water. Each language's guide copies it, and its line was left until the English is fixed.
  `fitTests.iwct` shows 300 °F whatever the reader's scale. "Kyanite, pyrophyllite or refractory" reads better as
  "…or other refractory" (the catalog's label). `materialSheet.density` says "Dry specific gravity" where
  `sheet.density` says "Density of the solids" for the same field.
- **The clay safety text** (`recipeFit.warn*`, `info.highIronWarning`, `info.missingCone6`) was not changed; its pass
  is later and lower priority. Found for it: "strong ventilation" softened to "good" in many languages (nl, fr, pl,
  sk, ru, uk, be, ja, ko, zh-Hans, zh-Hant, th), crazed worded unlike the fit result (hy, az, sq, uz, tg, ar, he,
  bs), and single slips (pl adds "always"; ga "Cré dorcha"; ms "dark-iron or manganese body"; rw "cold" for
  moisture; lg, ti "drinking ware" for functional ware; zh "become brittle" for weaken).
- **Owner's choices:** Maltese and Sinhala "clay body" (settled the glossary's way in mt, the clay file's way in si;
  either can be reversed); Assamese loanwords in Assamese or Latin script, and "." or "।"; Bambara "slip" or
  "bɔgɔji"; Tigrinya ክለይ or ክሌይ; Croatian flameware "Vatrostalno posuđe" (the refractory word); the Malayalam
  style sheet's "recommended range" row against its own range rule.
- **Native checks:** Fula's boil word (now the glossary's "ndiyam wulɗam"; ɓuuɓ- read as cool); the Hausa mould word
  (kalibi); the Latvian and Turkmen flameware labels (changed off the refractory word); Turkmen "çarh" for the
  wheel; the terms each translator marked "check" in its style sheet's "Clay labels (2026-12)" section.
- **Native checks on the barium carbonate quote** (safe-mixing, "do not mistake it for sugar", rewritten in 14
  languages): ak, ff, bm, lg and ki; on the same line, Luganda's "label every cup" (container), Kikuyu's "beating
  coffee" and Fula's "every item of equipment" are older. Also older and unchecked: Lingala "kofukama" (kneel) for
  expansion, the Yoruba knife word for bladed kyanite, Tigrinya ንጹር ("clear") for "pure" in about ten records.
- **Found outside this pass:** the Czech clay guide's "donutí vzbouchnout" and the English home-safety guide's "a spare bowl that will be used up" remain open; Filipino "nireklamo" (reclaim), Hausa "mara gubar" (lead-free), and the half-English Shahmukhi Punjabi safety/clay records were fixed in the 2026-12-16 Tier 3 proofing pass.

Changes from the first draft, found while building:

- The firing range and the fired tables' cones use the words the recipe pages already had (`coneText` and
  `rangeText` in `pages/recipe/firing-text.ts`), so `clay.firing.*` was never added. Those five messages moved
  from the `recipe` scope to the root file as `firingScale.*`, translations and fingerprints with them, so the
  clay pages can use them without loading `recipe`. (Not `cones.*`: `cones` is a coded scope's name,
  `i18n/coded.ts`.)
- `clay.vitrification.{drying,firing,total}Shrinkage` and `clay.vitrification.bodyClassLabel` duplicated
  `clay.sheet.*` and `clay.fields.bodyClass`, word for word in every language. They were dropped, and the page
  uses the others.
- Numbers on a data sheet that are numbers go through `upTo`, so they follow the reader's region. Words printed on
  the sheet stay as printed and carry their language (`printed` on a sheet row).
- New keys beyond the lists: `clay.sheet.coneAt` "{cone} ({temperature})", `clay.sheet.withUnit`
  "{label} ({unit})" (a compare table's heading), and `clay.directory.otherClass` "Other". The cards on
  `/clays` and in the picker use the summary's words ("shrinkage 12%", "absorption 1%") in place of a bare
  "12%" and "1% abs".

The `clay` scope (`client/public/i18n/clay/<code>.json`) is translated in all 105 languages, but the clay
pages still show English in places: data-sheet headings such as **Particle size** and **Dry strength**, body
classes, forming methods and the other option lists, and a few strings built in code ("Cone 5–6", "shrinkage
12%"). They come from the catalog's option lists (`lib/catalog/bodies.ts`, read through `lib/body`) or are
written in TypeScript, so no messages file holds them.

This plan moves them into the `clay` scope, translates them into the 104 other languages and adds checks so a new
catalog value or a new language can't ship them in English.

**Language and region are separate** (`lib/regions/index.js`). The page's language, from its URL, decides the
words. The reader's region, from Settings or else the browser, decides number and date formats, °C or °F, and
whether cones are the usual way to fire. A region has languages, sometimes several, and a language is spoken in many
regions. This plan is about words. Where a label holds a number or a temperature, the value goes through
`shared/format.ts`, which follows the region, and the message holds only a placeholder.

## Where the English shows

| Source                                  | Labels                                                                                                                                                                          | Shown on                                                                                                                                                   |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SHEET_FIELDS` (11)                     | Fired at cone, Drying / Firing / Total shrinkage, Absorption, Water of plasticity, Finer than 1 µm, Finer than 2 µm, **Particle size**, **Dry strength**, Density of the solids | `/clays/:slug` "Published technical data", `/materials/:slug` data sheet, `/clays` compare table, `/materials/compare`, shared clay page                   |
| `BODY_CLASSES` (7)                      | Terra cotta or red earthenware, White earthenware, Stoneware, Porcelain, Flameware, Sculpture or raku, Paper clay                                                               | `/clays/:slug` badges and Overview, `/clays` groups and cards, clay picker chips, `/vitrification` select, `/shrinkage` presets, `/clay`, shared clay page |
| `FORMING_METHODS` (7)                   | Throwing, Handbuilding, Slip casting, Pressing, Jiggering or jollying, Extruding, Sculpture                                                                                     | `/clays/:slug`, `/clay` select, shared clay page                                                                                                           |
| `RECIPE_TYPES` (5 of 6)                 | Clay body, Slip, Engobe, Casting slip, Terra sigillata                                                                                                                          | `/clay` "Type" select and list (line 241 prints the raw code)                                                                                              |
| `WATER_BASES` (2)                       | g per 100 g dry, % of the wet clay                                                                                                                                              | `/clay` water basis select                                                                                                                                 |
| `MATERIAL_CLASSES` (16)                 | Ball clay, Kaolin, Fire clay, … Other                                                                                                                                           | `/materials/:slug` badge (35 standard materials), material edit form                                                                                       |
| `FIT_TESTS` (5), `FIT_RESULTS` (3)      | Pressure cooker or autoclave, Another test, …; Passed, Crazed, Shivered                                                                                                         | `/recipe` "Tested on clay" selects; `/clay` tested-glazes table (lines 593–594 print the raw codes `crazed`, `iwct`)                                       |
| `clayFiringLabel` (`standard-clays.ts`) | "Cone 5–6", "SK 8"                                                                                                                                                              | `/clays/:slug` badge and Overview, `/clays` table, picker, `/clay`, shared clay page                                                                       |
| Fired-row labels                        | "Cone 6 (1222 °C)"                                                                                                                                                              | Fired tables on `clay-info-page.ts:384` and `material-info-page.ts:524`                                                                                    |
| `clayDescriptionSummary`                | raw body-class code ("stoneware"), "shrinkage 12%", "absorption 1%"                                                                                                             | `/clays/:slug` lead line, meta description and JSON-LD description                                                                                         |
| `clay-page.ts:1426`                     | "(std)" after a standard clay's name                                                                                                                                            | `/clay` reclaim-mix selects                                                                                                                                |

Why it matters:

- **Indexed pages.** `showClaySheet` on `/materials/:slug` is true in every language, because the `clay` scope is
  live everywhere. So every language's page for the 25 standard materials with a data sheet shows English headings.
  57 standard clays are written in a language other than English (`lang`: de 14, ja 8, es 7, fr 6, ko 6, pt-BR 5, tr
  4, it 3, es-419 2, nl 2), and each is prerendered only in that language. They show English labels, an English lead
  line and an English part inside their translated meta description.
- **Signed-in tools.** `/recipe`, `/clay` and the shared pages mix English options into translated forms.

**Out of scope, as ADR 0032 decided:** the clays' own words in `data/clays.ndjson` (they stay in `clay.lang`),
manufacturer names, oxide formulas and units. The catalog submodule and its English don't change, because MCP tools
and the server read the English labels.

## Approach

Follow the rule in [translating.md](translating.md) for a label kept in data: a key wrapped in `marker()`,
translated where it's shown.

1. **`client/app/i18n/clay-labels.ts`** (beside `clay-i18n.ts`). One typed map per list, for example
   `const BODY_CLASS_KEYS: Record<BodyClass, string> = { 'terra cotta': marker('clay.bodyClasses.terraCotta'), … }`.
   The same goes for `SheetFieldKey`, `FormingMethod`, `RecipeType` (minus `glaze`), `WaterBasis`, `MaterialClass`,
   `FitTestKind` and `FitResult`. Because each map is a `Record` over the catalog's union type, a value added to the
   catalog fails `npm run typecheck` until it has a key. Templates call `t(key)` and computed signals call
   `translate(key)`. Then `optionLabel(...)` and `meta.label` go away from the client (the catalog keeps them).
2. **Keys in `client/public/i18n/clay/en.json`** (about 60, all short). The English for each key is the catalog's
   English, and a spec holds them together (see Tests).
   - **One key per idea.** `clay.sheet` already has four translated keys: `dryingShrinkage`, `firingShrinkage`,
     `totalShrinkage`, and `absorption` "Water absorption". Reuse them. The scope also repeats the same English
     elsewhere: "total shrinkage" under 4 keys, "drying shrinkage" and "firing shrinkage" under 3 each, "water
     absorption" and "body class" under 2 each. Point the `vitrification.*` duplicates at the `clay.sheet` keys.
     Move their existing translations with a script (the English is the same, so the fingerprints carry over and
     nothing is translated again). Each future language then translates each idea once.
   - `clay.sheet`: add `firedAtCone`, `waterOfPlasticity`, `finer1um`, `finer2um`, `mesh` ("Particle size"),
     `dryStrength` and `density`, plus `coneAt` "{cone} ({temperature})" for the fired tables. The cone comes from
     the firing words (`firingScale.one.orton`), and `{temperature}` from `formatTemperature(celsius, scale)`, so it
     reads °C or °F as the reader's region has it. "°C" is never written into the message.
   - New groups: `clay.bodyClasses` (7), `clay.forming` (7), `clay.kinds` (5), `clay.waterBases` (2),
     `clay.materialClasses` (16), `clay.fitTests` (5) and `clay.fitResults` (3). Keys are camelCase codes:
     `terraCotta`, `sculptureOrRaku`, `clayBody`, `castingSlip`, `ballClay`, `nephelineSyenite`.
   - The firing range uses the firing words the recipe pages already had (`rangeText`), moved to the root file as
     `firingScale.*`. Its scale is the one the data sheet publishes (the clay's data, not the reader's region), and
     a temperature is written in the reader's °C or °F.
   - `clay.summary.shrinkage` "shrinkage {value}%", `clay.summary.absorption` "absorption {value}%" and
     `clay.workspace.standardClay` "{name} (standard)".
3. **Code built from pieces.** Split `clayFiringLabel` into a pure part in `standard-clays.ts` that returns
   `{ scale, low, high }`, plus a translating helper in `clay-labels.ts`. Do the same for `clayDescriptionSummary`,
   which should show the body class's label, not its code. Callers: `clay-info-page`, `clays-page`, `clay-picker`,
   `clay-page` and `shared-page`. In `clay-page.ts` also translate the raw `kind`, `fitResult` and `fitTest` codes
   (lines 241 and 593–594).
4. **Meta description timing.** `clayDescriptionSummaryResolver` (`clay-route.ts`) runs alongside
   `scopeTranslations`, so the `clay` scope may not be loaded yet when it runs. Build the summary's words in
   `i18n/titles.ts`, which runs after the resolvers, or have the resolver wait for the scope. Prove it with a
   prerendered German clay page: its `<meta name="description">` must contain no English. A prerendered page uses
   its language's own region (`core/first-render.ts`), so its temperatures are fixed at build time.
5. **Sheet values keep their language.** On `/materials/:slug` a value such as "1.2% on 325 mesh" is English as
   printed. Give its `<dd>` `lang="en"`. Clay values already carry `[attr.lang]="clayLang()"` on the clay page, but
   the shared page and compare tables need the same.

## Tests and checks

- **Every live language has the whole clay scope.** `CLAY_SCOPE_LANGUAGES` is just `LIVE_LANGUAGES`, and
  `npm run check:i18n` checks for missing keys only in `reference` and `records` (`checkReferenceLanguages`,
  `scripts/i18n-check.mjs:932`). For other scopes it only counts them. Add `clay` to that check. Then neither these
  keys nor a future language can go live with English clay labels. The cost: a catalog bump that adds a value fails
  CI until it's translated. That's the point, because each non-English clay page exists only in its clay's language.
- `client/app/i18n/clay-labels.spec.ts`:
  - Every value in each catalog list maps to a key that has English in `clay/en.json`. (`npm run check:i18n`
    already fails on a key with no English and on English no key uses; `marker()` keys count.)
  - Each key's English equals the catalog's label, apart from a short list of deliberate differences ("Absorption"
    becomes "Water absorption"). Without this, a catalog wording change never reaches the app, and the translations
    are never sent back. With it, the bump fails this test, `en.json` is updated, and `npm run i18n:sources` takes out
    the old translations.
- `clays-pages.spec.ts`: keep the English assertions (`'Particle size'`). Add one render in a translated language
  that checks a sheet heading, a body class badge and the firing label aren't English.
- Look at `/en-XA/clays/<slug>`, `/en-XA/materials/<a material with a sheet>`, `/en-XA/clay` and `/en-XA/recipe`.
  Any label that stays unaccented didn't go through a key.
- Optional safety net: extend `scripts/prerender.mjs` to fail when a catalog English label appears on a
  non-English `/materials/:slug` or `/clays/:slug` page. Build the list of labels from the catalog lists, so labels
  added later are covered too.

## Translating

About 60 short labels for each of 104 languages. Translations follow the normal process
([process/README.md](translations/process/README.md)) wherever and whenever they're done: translate, review, make
consistent, and proof at every tier the process applies. This plan doesn't skip or shorten a step. New English that
goes to every live language at once is sent the way the process sends a correction
(`docs/translations/process/safe-mixing-pass.md` is the example).

**For future waves first:**

1. **Add the clay scope to the wave's parts.** `docs/translations/process/chunks.md`, which `make-translate-prompts.js`
   hands to translators, lists no `clay/` file and no `clay-and-glaze-fit` guide. A new language translated the
   standard way would get none of the clay scope. Add a `## clay` part. Its notes say where each group shows (badge,
   table heading, select option, inside the meta description) and that values and units stay as written. Those
   notes then reach every future wave, and the prompt below quotes them.
2. **Add the clay terms to `docs/translations/terms.md`**, which every language's glossary is built from.
   - It already has slip, engobe, crazing, shivering and glaze fit.
   - Add throwing, jiggering/jollying, slip casting, pressing, terra sigillata, flameware, paper clay, grog,
     molochite, kyanite, water of plasticity, dry strength, particle size, body class, absorption, shrinkage, and
     SK cones.
   - Mark the traps: "throwing" is on the wheel; "Sculpture" as a forming method differs from "Sculpture or raku" as
     a body class; Passed, Crazed and Shivered describe a test's result, so in gendered languages they agree with that
     noun.
   - Put the same traps in the "Pitfalls" line of `glossary-prompt.md`.
3. **A reusable prompt maker**, `docs/translations/process/make-delta-prompts.js <scope> [codes]`. After
   `npm run i18n:sources` has taken out translations of older English, it finds each language's missing messages
   in the scope and writes one prompt per language. The prompt is `translate-prompt.md` itself (the same rules and
   the waves' lessons), with "Your files" listing the messages and pointing at the `chunks.md` part. Each future
   feature adds a handful of keys; this replaces writing a prompt by hand each time. Keep a log of the run, as the
   waves do. Like the other prompt makers, it writes Windows paths: convert them on a Mac.
4. **`make-translate-prompts.js` and `make-review-prompts.js` have a `clay` part and review group**, so a new
   language's wave translates the clay scope and its guide with everything else.

**This change:**

1. Commit the English first: `npm run i18n:sources` refuses to run while translations have uncommitted changes.
2. Run `make-delta-prompts.js clay`. Give each agent a group of languages and run at most six agents at a time. Tell
   every agent to do the work itself and to use no outside services (lessons from Round 19). Each agent writes the
   terms it settles into its languages' glossaries (`docs/translations/<code>.md`).
3. Review each language group (`make-review-prompts.js`, from `translation-review-prompt.md`), with what each
   translator flagged passed in through `review-notes.js`. Then make each language consistent across its files, as the
   process says.
4. Run `npm run i18n:sources` to fingerprint the new translations. Then run `npm run check:i18n` (Tier 0), `npm run
proof:i18n` (Tiers 1–2), and Tier 3 wherever the process calls for it (you run Tier 3 outside Claude). Dump the
   Tier 1 suspects again after any rewording. Malay and Kyrgyz have no Hunspell dictionary, so Tier 1 doesn't apply
   to them.
5. Check the lengths: these labels sit in badges, table headings and selects at a phone's width
   (`e2e/languages.spec.js`). Look at de, fi, ta, ml and ka. The longer summary also lengthens the 57 non-English
   clays' meta descriptions, and Tier 0's 160-character check covers them.

**Lower priority, after the rest of this plan:** the clay scope's food-surface and dark-clay warnings
(`clay.recipeFit.warn*`, `clay.info.highIronWarning`, `clay.info.missingCone6`). `isSafetyEntry` in
`scripts/proof/surfaces.mjs` doesn't mark them as safety text, so the proofing tools don't treat them as safety text
yet. When that's taken up, they follow the normal process for safety text, like any other translation.

## Order of work

0. First, on its own branch (`fix-clay-regions`): the clay region data fix (below).
1. Branch `clay-labels-i18n` from that fix.
2. Code, English keys and tests. Gate: `npm run typecheck`, `npm run lint`, `npm run check:i18n`, `npm test`,
   `NG_BUILD_SASS_EMBEDDED=0 npm run test:client`, `npm run build` (prerender). The clay completeness check fails
   until step 4.
3. `chunks.md`, `terms.md`, `glossary-prompt.md` and `make-delta-prompts.js`.
4. Commit the English, then translate in language groups and proof.
5. Full gates, including `npm run test:e2e:linux` and `npm run format:check`. Open a PR; you merge and deploy.

## Decisions

Decided 2026-12-14:

- Translations follow the normal process wherever and whenever they're done (Translating, above).
- The clay safety text is lower priority (Translating, above).
- Fix the clay region data first, before the rest of this plan (below).

Open, with a recommendation:

1. **IWCT, BWIW, GBBT** stay untranslated: they're the tests' names. (Recommended.)
2. **Sheet values printed in English** on standard material pages: leave them as printed with `lang="en"`
   (recommended), or send the 21 text values through the `records` scope like the materials' notes.
3. **Region names** on clay badges and in the picker's region select. Region names are words, so name them in the
   page's language the way Settings already does: `Intl.DisplayNames`, with the English name beside it
   (`shared/region-items.ts`). No translators are needed. Do the region data fix below first, or the codes it names
   won't be regions.
4. **Number formats** in sheet values (`6.5` or `6,5`) follow the reader's region, through `shared/format.ts`, not
   the page's language. Done here for figures stored as numbers, and for the fired tables' temperatures. A figure
   stored as text ("11-12", "<0.5") stays as printed; reading those as numbers is a separate follow-up.

## Found along the way: clay region data (separate fix)

`data/clays.ndjson` mixes two kinds of code in `region`. Most are regions (ISO 3166-1, as `lib/regions` lists
them). `UK` (25 clays) and `EU` (39 clays) are the standard library's filter codes instead: Britain is the region
`GB`, whose `library` is `UK`. `CA` and `CH` aren't among the app's 106 regions at all. The clay picker's "Popular in
your region" compares the reader's region with these codes (`clay-picker.ts:345`). So a potter in GB never sees the
UK-tagged clays there, and a potter in France or Germany sees an EU-tagged clay only when it also lists FR or DE.
Fix the data, or have the picker treat `UK` and `EU` as a region's `library`, before naming regions on the page.
