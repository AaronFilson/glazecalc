# Famous glazes

A public page for each famous glaze, such as `/famous-glazes/iznik` (and `/de/famous-glazes/iznik` in each live
language), so that people who search for the glaze find its recipe or historic analysis and can make it from the
materials sold where they live. Each page starts from the glaze's **native** materials, the traditional local ones.
**Nothing is published until the glaze's materials and claims are sourced.**

## Data

There is one file per glaze, `data/famous-glazes/<slug>.json`. It is read and checked by `lib/famous-glazes.js`,
whose types are in `lib/famous-glazes.d.ts`.

| Field                                   | What                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `slug`, `published`                     | The address part, and the owner's flag. The flag alone publishes nothing (see the bar).                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `names`, `native`                       | The usual name per language (`{ en, ja, tr, … }`), and the name in its own script with its language (`志野`, `ja`).                                                                                                                                                                                                                                                                                                                                                                                                     |
| `origin`, `period`, `summary`, `safety` | Prose, as `{ en, … }` per language. A missing language shows the English, marked `lang="en"`.                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `firing`                                | `cone` and/or `celsius` (a number or `[from, to]`), or `temperatureUnknown: true` when no source gives one (the `note` must then say so), `atmosphere` (one of `ATMOSPHERES`), an optional `note`, and `sources`.                                                                                                                                                                                                                                                                                                       |
| `recipe`                                | `lines` and `additives` as `{ material, amount }`. A material is named from the standard library (`lib/catalog/data/materials.ndjson`, `lib/catalog/data/additives.ndjson`, by name or alias) **only**: the owner's decision is that there is no separate materials set. Native materials that are no longer sold go into the library as `historical`, with notes on how they were mined or made, and a glaze whose native materials are not there yet cannot be published. The recipe also has a `note` and `sources`. |
| `analysis`                              | A historic analysis, `{ oxides: { SiO2: 46, … } (weight %), additives?: [{ material, amount }], note, sources }`.                                                                                                                                                                                                                                                                                                                                                                                                       |
| `history`, `leadFree`                   | For a lead glaze: history only, with a lead-free version. `leadFree` has `tested` (true or false), `note`, `celsius`, `additives` and `prefer` (the proposal's own materials).                                                                                                                                                                                                                                                                                                                                          |
| `sources`                               | Full citations: `{ id, citation, url or isbn, opened: YYYY-MM-DD }`.                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `gaps`                                  | What blocks publication. `openQuestions` holds things that do not block it.                                                                                                                                                                                                                                                                                                                                                                                                                                             |

Sourcing notes and downloads stay in the working folder (`scratch/round14/famous-glazes/sources.md`). Only the
claims a page makes, and their citations, go into the data file.

## The publish bar (`publishProblems`)

A glaze is on the site only when it is `published: true`, it is not the fixture, and it meets every one of these:

- at least **3 sources** with a citation, an address or ISBN, and the date they were actually **opened**
  (search snippets never count);
- every source the file cites is listed, and every material is in the standard library;
- a firing (a temperature or cone, and an atmosphere) that cites a source, and a recipe or analysis that cites one.
  When no source documents a temperature (Shino), the firing has `temperatureUnknown: true` and a note that says
  so; a temperature is never guessed;
- a recipe with `tested: false` (Shino, Oribe) shows its local version labelled **"Calculated, not yet
  test-fired."**, as the lead-free version and a non-lead glaze known only by an analysis do;
- origin, period, summary and safety in English;
- **no open `gaps`**;
- **lead** (owner's decision): a glaze whose recipe or analysis has PbO is shown as `history` only. It has no
  mixable recipe, only its analysis, and it must carry a `leadFree` version that says whether it was `tested`. While
  `tested` is false, the page labels that version **"Calculated, not yet test-fired."** and tells the reader to fire
  test tiles before using it (owner's decision).

`scripts/famous-glazes.mjs` (run by `npm run build`, `watch` and `dev`) writes the published glazes, with every
material resolved to its full record and the glaze's **versions** (below), into per-language files under
`dist/i18n-generated/famous-glazes/`:

- `<language>.json` (served as `/i18n/famous-glazes/<language>.json`): a lightweight index array (`slug`, `lead`,
  `history`, `names`, `native`, `origin`, `period`, `summary`) used for the index page and route matching.
- `<language>/<slug>.json` (served as `/i18n/famous-glazes/<language>/<slug>.json`): the single-glaze full object
  with its resolved records and `versions`.

Each file keeps every piece of the glazes' prose in English and that language only (`glazeIn`), so the page shows
the language's words or the English, marked as such. A page loads the file of its own language (`PAGE_LANGUAGE`),
and the prerender reads it the same way. Splitting the full glazes out of the index keeps every prerendered page
under the prerender's size limit as the catalog grows. The script **stops the build** if a glaze is marked
published but fails the bar, and then if any of its versions cannot be made (nothing to aim at, no materials
offered, or the solver's refusal) or its search would be cut short, naming the glaze, the materials and why.

## Pages and addresses

- `/famous-glazes/<slug>`: one page per published glaze. Any other slug is the not-found page with status 404.
  The client's route has a `canMatch`, and the server's `isPage` follows `lib/pages.js FAMOUS_GLAZE_PAGES`.
- `/famous-glazes`: the index. **It is hidden (404) until at least one glaze is published.** Once one is, it lists
  them and says more are coming.
- Both are in `PUBLIC_PAGES` only while published, so they are prerendered, listed in the sitemap with hreflang, and
  given a lastmod (`lib/page-dates.js`: the `famous` scope, the glaze's file and the library) only then.
- Titles stay **short** (owner's decision): "İznik glaze - Glazecalc" and "Famous glazes - Glazecalc". The search
  terms go in the description, the headings and the native name.

## The glaze page

1. **About.** The summary, the native name (marked with its `lang`), where, when, and the firing.
2. **The traditional recipe**, with its unity formula and the recipe page's limits panel (`gc-recipe-limits`). For a
   lead glaze this section is replaced by the **historic analysis** and a "history only" notice.
3. **With your local materials** (the lead-free version, for a lead glaze). The **build** works out a version from
   each region's materials (US, UK, EU, AU, JP) and, for a lead glaze, one from its proposal's own (`prefer`), with
   `lib/famous-versions.js`, and ships them in the glaze's file as `versions`: by region, `''` for the proposal, each
   line `[material name, percent]` with the closeness verdict the page shows. The page shows the one for the reader's
   region and solves nothing. The target is the native recipe's unity formula, or for a non-lead glaze with only an
   analysis, its analysis with colorant oxides (`COLORANT_OXIDES`) and any `analysis.additives` oxides left out
   (`targetUnity` / `targetOf`). For a lead glaze it is the analysis
   with the colorants' oxides left out and the lead's share of the fluxes handed to other fluxes, with boron by
   Katz's rule for the version's firing (`leadFreeTarget`). The offered materials are the standard library's base
   materials sold there that are not lead, not soluble and still current (`suggestable`), in the order of
   `lib/catalog/data/materials.ndjson`, which settles the solver's ties as the app's bundle did. The solver is the same one Target
   & Solve uses (`lib/recipe/solve.js solveTarget`), on a meter that never cuts. Until 2026-11-13 the browser solved
   each version within about a second's work (`WORK`, [ADR 12](adr/0012-choosing-materials.md)), which a heavier glaze
   could have outgrown and come out different. The recipe's (or analysis's) colorants are kept as additives. The reader's region
   comes from Settings (`regionFor(region).library`) or the library filter, and can be changed on the page; with no
   region chosen, a lead-free version shows its proposal. The region is the browser's choice, so the build's render
   leaves the version out, and the browser shows it once it has adopted that HTML (`FIRST_RENDER`). When a glaze has a
   native recipe and a regional version is shown, `#famous-open-local` opens that regional version in `/recipe`; for a
   lead or analysis-only glaze, the main button (`#famous-open`) opens the regional version (falling back to `'US'` when
   no region was picked on a non-lead analysis-only glaze). Opening a regional or lead-free version reads the standard
   materials in only then, for the records the recipe takes.
4. **Try it.** The main button opens the native recipe (or the lead-free / regional version when there is no native
   recipe) on `/recipe`, starting a trial first for a visitor, as a material page does. Below it is sign-up with `?next=`
   back to this page.
5. **Safety**, with links to the guides, and **Sources**, each with the date it was read.

## i18n and SEO

The English strings are in the `famous` scope (`client/public/i18n/famous/en.json`). The title and description
keys are in `en.json` (`titles.famousGlaze(s)`, `meta.famousGlaze(s)`). A glaze's own prose is in its data file,
per language. A page is offered to search engines in a language (`famousTranslatedIn`, used by `englishOnlyIn`)
only when that language has the whole scope translated **and** the glaze's prose. Otherwise the language's copy is
still prerendered for readers, shows a notice, names the English as canonical and is noindex. Translations follow
docs/translations/process: commit them before running `npm run i18n:sources`. The `famous` scope
(`client/public/i18n/famous/<code>.json`) and all three published glazes (`iznik`, `oribe`, `shino`) are translated in
all 95 other live languages (96 total), so their pages are indexed in every live language.

## Tests

- **Server** (`server/test/famous_glazes_tests.ts`): every file is sound. Published glazes meet the bar, and the
  build refuses a failing one. The drafts stay off the site. The fixture is never published. The lead rules hold,
  including `tested`. Materials resolve. Pages exist only while published, unpublished addresses get 404 and stay
  out of the sitemap, the hreflang and canonical rules apply, and page dates are set. Every published glaze has a
  version for each region (and İznik its proposal), the same in every language's file. Each is the one a fresh
  search makes the way the page made it in the browser, with no bound, and the one the browser's bounded search made
  wherever that was not cut short (all 16 on 2026-11-13). The build stops for a version cut short or one it cannot
  make. The lead-free target has no PbO or SnO2, and has boron.
- **Client** (`famous-glazes.spec.ts`): the unity formula, the shipped versions shown for the region chosen and kept
  out of the first render, opening the recipe (a region's lead-free version with the standard records, the
  proposal's with its own), the route, the page (recipe, limits, sources, sign-up `next`, the history notice, the
  "not yet test-fired" label) and the index.
- **e2e** (`e2e/famous-glazes.spec.js`): the published İznik page renders, with its label and its lead-free
  version. An unpublished glaze, the fixture and an unknown slug get 404. The fixture page renders from a stubbed
  `en.json`.
- **Fixture**: `data/famous-glazes/fixtures/fixture-celadon.json` meets the bar with library materials. It is for
  tests only and is never published (`fixture: true`).
