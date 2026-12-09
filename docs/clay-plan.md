# Clay & Clay Bodies: End-to-End Plan

This plan incorporates the clay, clay-body, slip, test-bar, and data-sheet research already shipped in `@glazecalc/core` (`lib/core` `v0.2.0` / `v0.2.1`) and `@glazecalc/catalog` (`lib/catalog` `v0.2.0`) from Glaze Vault, and extends it for Glazecalc's full web, SEO, studio-notebook, MCP, and 105-language audience.

Effort is in working days for one person who knows the codebase: `S` = under a day, `M` = 1–3 days, `L` = a week or more. Paths are relative to the repo root. Next free ADR number: **0032** (`docs/adr/0032-clays-and-clay-bodies.md`).

---

## Owner Decisions Recorded (2026-12-08)

1. **Scope to completion:** Plan and ship the entire clay and clay-body feature set end-to-end — library wrappers, `Clay` model & CRUD/notebook plumbing, curated standard commercial clays, material data-sheet rendering & side-by-side comparison, public prerendered clay pages, signed-in `/clay` workbench, glaze-on-clay fit linking & benchmarking in `/recipe`, MCP tools, ADR 0032, GDPR processing-record updates, tests, and the full 105-language translation & proofing wave.
2. **First-class `Clay` model, saving with or without a recipe:** Clay bodies get their own Mongoose model (`server/models/clay.ts`, collection `clays`), API routes (`/api/clays`), studio page (`/clay`), and full record lifecycle (Trash, RecordVersion, Activity, PendingChange, trial quotas, export/import, offline PWA sync, GDPR deletion). A `Clay` record can be saved **without any batch recipe** (bagged commercial clays, studio reclaim, or bodies tracked by specs and SHAB test bars) **or with a full batch recipe** (formulated clay bodies, casting slips, slips, engobes, terra sigillata).
3. **Maximum-coverage native-language standard clay catalog (`data/clays.ndjson`) + robust long-list UX:** Build as comprehensive a primary-TDS-sourced collection of common commercial and reference clays (`ownedBy: 'Standard'`) as fits cleanly in the wave (targeting **100–160+ sourced clays** across global markets). Store clay-specific prose (`name`, `notes`, `color`, `grog`, `hazards`, `manufacturer`, `source.name`) in the **native language of the market where each clay is sold** (`lang` field, rendered with `[attr.lang]="clay.lang"` so browser Google Translate works on demand) — **never multiplied across 104 translation files**. Build a robust, searchable, region-prioritized long-list selection UX (`client/app/shared/clay-picker.ts`) across `/clays`, `/clay`, and `/recipe`.
4. **Dedicated new routes (including standalone SEO calculators & guide):** Clay features live on new public and signed-in routes (`/clays`, `/clays/:slug`, `/shrinkage`, `/vitrification`, `/guides/clay-and-glaze-fit`, `/materials/compare`, and `/clay`) rather than overloading `/recipe`.
5. **Build all features in English before translating; translate tools/guides/help only:** All English features ship together on `clay-features-1` (internal phase order flexible), with one unified 104-language translation & 4-tier proofing wave at the end covering **tools, guides, UI chrome, and help info** — while **clay-specific catalog prose stays in its native market language** and `/clays/:slug` is prerendered/indexed only in each clay's native `lang`.
6. **Nav & cross-tool changes (Approved 2026-12-08):**
   - **Nav & Guides:** Put `Advice` inside `/guides` (featured card on `/guides` + breadcrumb `/ → Guides → Glaze advice` on `/advice`, keeping `/advice` live at its URL, in the footer, and on `/home`), remove `Advice` from top-level `.nav-links` in `client/app/app.ts`, and place **`Clays`** (`/clay` signed in, `/clays` logged out) **at the end** of `.nav-links`.
   - **`/blends` with direct `/clay` link:** Add `Blend: Glazes | Clays & slips` toggle on `/blends`, AND include a direct link from `/clay` (`/blends?kind=clay`) that opens `/blends` straight into `Clays & slips` mode without needing to switch (and similarly `/import?kind=clay` from `/clay`).
   - **`/firing` linked clays & test bars:** Show _"Clays & test bars in this firing"_ directly beneath _"Recipes in this firing"_ on saved firing cards.

---

## What Is Already Built in the Submodules (`lib/core` & `lib/catalog`)

Only `BODIES` on `HOST` (`lib/chemistry/host.js`), `sheet` on `server/models/library_info.ts`, and the six `body-*` chemistry warnings in `client/public/i18n/chemistry/*.json` (already translated in all 105 languages) are wired in Glazecalc today. Ready to consume:

- **`lib/core/body/` (`@glazecalc/core/body`):**
  - `chemistry.ts`: `calculateBody`, `bodyChemistry`, `aluminaFormula` (`BODY_TRACE`). Works with `fluxMoles === 0`; returns fired oxide wt% (`percent`, `analysis`), `Al2O3 = 1` formula (`alumina`), `SiO2:Al2O3` (`siAlRatio`), `KNaO` and total-flux `mol%`, `Fe2O3 + TiO2` wt%, LOI, calculated glass-factor expansion, and optional Seger `umf` / `groups`.
  - `makeup.ts`: `bodyMakeup`, `bodyPart`, `isPlasticClass` (`PLASTIC_CLASSES`). Computes plastic, non-plastic, swelling plasticizer, added silica, and unclassified custom-material shares; treats calcined clays as non-plastic.
  - `checks.ts`: `bodyChecks` returning `body-expansion-quartz`, `body-unclassified-materials`, `body-porcelain-low-silica`, `body-drying-shrinkage-high`, `body-casting-plastic-range`, `body-casting-bentonite-high`.
  - `bars.ts`: `barResults` (SHAB drying/firing/total linear shrinkage, boil absorption %, ASTM C373 apparent porosity % & bulk density, pyroplastic deformation `bow + sag` in mm).
  - `vitrification.ts`: `vitrification`, `insideTargets`, `maturityRange`, `coneSortKey` across Orton or SK cones.
  - `slip.ts`, `recipe/slurry.ts`, `recipe/density.ts`: `slipMixTotals`, `daysBetween`, `waterPer100`, `sgFromWaterPer100`, `convertWaterBasis` (`dry` ↔ `wet`), `lineSolidsSg`, `bodySolidsSg`, and explicit `sheet` SG (`basis: 'sheet'`).
  - `compare.ts`: `compareSheets`, `effectiveSheet`, `sheetCones`, `rawAnalysis`, `compareAnalyses`.
- **`lib/catalog/bodies.ts` & `lib/catalog/data/`:**
  - Tables: `BODIES`, `RECIPE_TYPES` (`glaze`, `clay body`, `slip`, `engobe`, `casting slip`, `terra sigillata`), `BODY_CLASSES` (7 classes with cone, absorption & shrinkage windows), `FORMING_METHODS`, `WATER_BASES`, `MATERIAL_CLASSES` (16 classes + fallback densities), `SLIP_RANGES`, `BODY_CHECKS`, `FIT_TESTS` (`iwct`, `bwiw`, `pressure`, `gbbt`, `other`), `FIT_RESULTS` (`passed`, `crazed`, `shivered`), `SHEET_FIELDS`, `optionNamed`, `optionLabel`.
  - Data (`lib/catalog/docs/sources/clay-bodies.md`): 25 standard clays/minerals with primary-TDS `sheet` figures (including multi-cone `fired` readings), 46 standard records with `traits.materialClass`, and 6 body/slip records (`Kyanite`, `Pyrophyllite`, `Darvan 7`, `Darvan 811`, `Sodium Silicate`, `Lignosulfonate (Additive A)`).

---

## Architecture Overview

### 1. Data Model (`server/models/clay.ts`, collection `clays`)

Aligned with `@glazecalc/core/body` and `@glazecalc/catalog` types so records round-trip cleanly with Glaze Vault and Ceramic Material Assay:

- **Identity & metadata:** `name` (required), `ownedBy` (`'Standard'` or user id), `...uuidField`, `rev`, `...idemKeyField`, `updatedAt`, `date`, `notes: [String]`.
- **Classification & origin:**
  - `kind`: enum `['clay body', 'casting slip', 'slip', 'engobe', 'terra sigillata']` (default `'clay body'`).
  - `bodyClass`: optional enum of `BODY_CLASSES` values (`terra cotta`, `white earthenware`, `stoneware`, `porcelain`, `flameware`, `sculpture or raku`, `paper clay`).
  - `forming`: optional enum of `FORMING_METHODS` values (`throwing`, `handbuilding`, `casting`, `pressing`, `jiggering`, `extruding`, `sculpture`).
  - `standardUuid`: optional UUID of the standard commercial clay this user record was cloned from / tracks.
  - `firedAt`: optional firing block (`lib/cones/firing.js`, same validator/cleaner as `Recipe.firedAt`).
  - `color`: optional fired color / texture note (e.g., oxidation vs. reduction color, iron/manganese speckle).
  - `grog`: optional grog / chamotte description (mesh & %).
- **Physical data sheet & targets (works with zero recipe lines):**
  - `sheet`: optional `DataSheet` (`cone`, `dryingShrinkage`, `firingShrinkage`, `totalShrinkage`, `absorption`, `waterOfPlasticity`, `finer1um`, `finer2um`, `mesh`, `dryStrength`, `density`, `fired?: FiredReading[]`, plus optional `wak?: { value: number; range: string }` for primary-TDS dilatometric CTE such as Witgert's 20–400 °C WAK).
  - `targets`: optional `{ absorption?: { min?, max? }, shrinkage?: { min?, max? } }` (defaults to `BODY_CLASSES` window when absent).
  - `bars`: optional bounded array (max 100) of studio test-bar entries `{ date?, cone?, atmosphere?, firingId?, label?, notes?, ...BarInput }` (`mark`, `dry`, `fired`, `firedWeight`, `soakedWeight`, `suspendedWeight`, `span`, `bow`, `sag`).
- **Optional batch recipe, chemistry & slip fields (all optional — saving without `materials` is valid):**
  - `materials`: optional bounded array (max 40) of recipe lines (same shape as `Recipe.materials`).
  - `additives`: optional bounded array (max 40) of colorants/stains/deflocculants/flocculants/binders (same shape as `Recipe.additives`).
  - `water`: optional `{ amount?: number; basis?: WaterBasis }` (`dry` = g/100 g dry, `wet` = % of wet clay).
  - `sgTarget`: optional number (`1.01`–`2.5`, checked against `SLIP_RANGES[kind]` for advisory feedback).
  - `slipSteps`: optional bounded array (max 50) of `{ date?, water?, deflocculant?, sg?, viscosity?, notes? }` fed to `slipMixTotals` and `daysBetween`.
  - `baseClay`: optional `{ clayId?, clayUuid?, name }` for decorating slips / engobes / terra sigillata tested _on_ a base clay body.
  - `computed`: optional cached `BodyResult` summary.
- **Standard-record library metadata (`ownedBy: 'Standard'`):** `lang` (BCP 47 code of the market language the clay is sold in, e.g. `'en'`, `'de'`, `'es'`, `'fr'`, `'ja'`, `'ko'`, `'pt-BR'`, `'tr'`), `aliases`, `region`, `manufacturer`, `status`, `statusSince`, `substitutes`, `replaces`, `hazards`, `source` (primary manufacturer TDS), optional `analysis` (calcined wt% _only_ where printed on the opened TDS), `highIronOrMn` flag (or derived from `Fe2O3 + TiO2` / MnO notes for bloat/bleed cautions).

### 2. Glaze-to-Clay Linking (`server/models/recipe.ts` & `lib/cones/results.js`)

Extend `Recipe.coneResults` entries (and optional `Recipe.firings` links) with optional clay & fit fields — backwards compatible with every existing recipe:

- Keep `coneResults` keyed by `cone|atmosphere` (avoiding duplicate cone accordions) and add an optional nested **`clayFits`** array: `[{ clayId?, clayUuid?, clayName, fitTest?: FitTestKind, fitResult?: FitResult, notes? }]`.
- Update `cleanConeResults()` in `lib/cones/results.js` and `ConeSummaries` in `client/app/pages/recipe/recipe-cone-cards.ts` so entries carrying `clayFits` persist and render even when prose `summary` is empty.
- Add optional `clayId` / `clayUuid` / `clayName` on `FiringLink` (`server/models/recipe.ts`) so kiln firing logs and glaze test cards stay aligned.

This lets a potter record how **one glaze at Cone 6 oxidation** behaved on **Laguna B-Mix 5** (`crazed`), **Plainsman M370** (`passed`), and **Standard 266** (`passed`, iron-speckled) without duplicating firing cards or losing prose-free fit tests.

### 3. Routing & Navigation Plan

- **Public prerendered routes (`lib/pages.js`, `client/app/app.routes.ts`, `scripts/prerender.mjs`):**
  - `/shrinkage` — standalone, zero-account Wet ↔ Fired **Shrinkage & Lid/Gallery Sizing Calculator** (with clay-class presets and 1-click _"Save to my clay notebook"_ trial hand-off).
  - `/vitrification` — standalone, zero-account **Boil Absorption & Weeping Check** (2-weight kitchen-scale mode + expandable SHAB / ASTM C373 bar & casting-slip SG calculator).
  - `/guides/clay-and-glaze-fit` — plain-language guide covering shrinkage, vitrification/weeping mugs, BWIW/IWCT glaze-fit testing, and dark-clay bloating/bleed.
  - `/clays` — filterable standard clay directory with a robust long-list selector (`client/app/shared/clay-picker.ts`: region-first ordering, instant search by name/maker/code/alias, filter chips for `bodyClass`/cone/region, windowed/capped rendering) and a prominent _"Not listed? Add your studio or reclaim clay in 10 seconds"_ CTA.
  - `/clays/:slug` — individual standard clay reference page rendered in its native market language (`[attr.lang]="clay.lang"`, browser translation allowed; prerendered & indexed in `clay.lang` alone, with other `/<lang>/clays/:slug` URLs canonical to `/<clay.lang>/clays/:slug` + `noindex`), with TDS figures, `TDS date` + batch-variability + non-affiliation disclaimer, multi-cone maturity table (flagging missing Cone 6 data on "Cone 5–10" bags), hydrated wet↔fired sizing preview, and 1-click _"Track tests & glazes on this clay"_ CTA.
  - `/materials/:slug` — enhanced with primary-TDS `sheet` table (including multi-cone `fired` rows) and `materialClass` badge (gated behind `clayScopeTranslated(language)` so non-English material pages never leak English before Phase 7).
  - `/materials/compare` — side-by-side raw material / clay sheet + raw-oxide comparison (`compareSheets`, `sheetCones`, `compareAnalyses`), linked from `/materials` and `/materials/:slug`.
- **Signed-in studio routes (`client/app/app.routes.ts`):**
  - `/clay` — lazy-loaded Clay & Body studio page (`signedInGuard`, `askBeforeLeaving`), using progressive disclosure (Tier 1 spec-first profile, sizing, quick boil check & tested glazes; Tier 2 SHAB/ASTM C373 bars & vitrification; Tier 3 formulation, body chemistry & casting-slip workbench) and the shared `clay-picker` for long clay lists.
  - `/material` — add `materialClass` selector and collapsible physical data-sheet (`sheet`) inputs for custom clays and wild-clay assays.
  - `/import` — add per-draft `Save as Glaze | Clay/Slip` target so pasted body/slip/engobe recipes save directly to `/clay`.
  - `/shared` — support read-only share links for formulated `Clay` records (reusing `ShareLink` with `recordKind: 'recipe' | 'clay'`).
  - `/blends` — add `Blend: Glazes | Clays & slips` toggle, reading `?kind=clay` so clicking **Blends** directly from `/clay` opens straight into `Clays & slips` mode without switching.
  - `/firing` — show _"Clays & test bars in this firing"_ directly beneath _"Recipes in this firing"_ on saved firing cards.
  - `/guides` & `/advice` — put `Advice` inside `/guides` (card + breadcrumb under `/guides`), remove `Advice` from top-level `.nav-links`, and place **`Clays`** at the end of `.nav-links` in `client/app/app.ts`.

### 4. English-First i18n Strategy (Keeping CI Green Through Phase 6)

`scripts/i18n-check.mjs` runs `checkReferenceLanguages` on `reference/` and `records/` across all 104 `REFERENCE_LANGUAGES`, and `scripts/prerender.mjs` rejects untranslated notices on `REFERENCE_PAGES` and `MATERIAL_PAGES` (while its `englishStandsIn` check does not inspect arbitrary untranslated tables). To build all features in English before translating without weakening any CI gate or leaking English onto indexed pages:

- Put all new clay tool, help, and directory UI strings into a dedicated **`clay` Transloco scope** (`client/public/i18n/clay/en.json`), and gate the `sheet` table and compare link on `/materials/:slug` behind `clayScopeTranslated(language)` so the 2,600+ indexed non-English material pages stay 100% native until the translation wave runs.
- Gate `/clays`, `/shrinkage`, `/vitrification`, and `/guides/clay-and-glaze-fit` in `lib/pages.js` with `clayTranslatedIn(page, code)` (mirroring `famousTranslatedIn`): until Phase 7 completes, English pages are prerendered and indexed while non-English locales render with the standard notice, `noindex`, and canonical pointing to English; in Phase 7 all four ship translated in all **105 languages**.
- Keep **clay-specific catalog prose (`data/clays.ndjson`) untranslated** in each clay's native market language (`clay.lang`): prerender and index each `/clays/:slug` page **only in `clay.lang`** (keeping prerender count at `1 × catalog size`, zero 104-language re-translation churn on TDS updates, and clean browser Google Translate support via `[attr.lang]="clay.lang"`).
- Reuse the six already-translated `body-*` warnings in `client/public/i18n/chemistry/*.json` immediately.

### 5. Explicitly Out of Scope

To keep Glazecalc fast, private, honest, and sustainable on a `$13/mo` Graviton instance:

- **No photo hosting** (no test-tile or pot photos; Glazy and ClayLab own visual browsing).
- **No piece/pot/commission inventory tracking** (stay a chemistry, fit, and studio-materials notebook).
- **No public crowdsourced commercial clay reviews or unverified crowd recipes** (primary TDS + private studio records only).
- **No fake "Guaranteed Fit" green checkmarks from raw CTE subtraction** against quartz-bearing clay bodies.

---

## Phased Delivery Plan

### Phase 0 — Contract, Wrappers & ADR 0032 (`S–M`, 1–2 days)

- Add `lib/body/` (`index.js`, `index.d.ts`, `clay-slug.js`, `clay-slug.d.ts`) binding `HOST` from `lib/chemistry/host.js` around `@glazecalc/core/body` (`calculateBody`, `bodyChemistry`, `aluminaFormula`, `bodyMakeup`, `bodyPart`, `isPlasticClass`, `barResults`, `vitrification`, `insideTargets`, `maturityRange`, `slipMixTotals`, `daysBetween`, `compareSheets`, `effectiveSheet`, `sheetCones`, `rawAnalysis`, `compareAnalyses`, `bodyChecks`) and re-exporting `@glazecalc/catalog/bodies.ts` tables plus `waterPer100`, `sgFromWaterPer100`, `convertWaterBasis`, `lineSolidsSg`, `bodySolidsSg`.
- Add pure wet↔fired linear sizing & lid-clearance helpers (`wetFromFired`, `firedFromWet`, `shrinkagePercent`) and empirical clay-fit benchmark helper (`clayFitBenchmark`, with explicit caveats for matte/crystalline, high-`B2O3`, and `Li2O` glazes) in `lib/body/`.
- Draft `docs/adr/0032-clays-and-clay-bodies.md` (recording the `/clay` vs `/recipe` boundary — glaze-forming slip glazes stay in `/recipe`) and update `docs/adr/README.md`.
- Add contract tests in `server/test/core_chemistry_tests.ts` and `lib/tsconfig.json` typecheck verification.
- **Gate:** `npm run typecheck`, `npm run test:core`, `npm run test:catalog`, `npm run check:outputs`, `npm test`.

### Phase 1 — `Clay` Server Model, Record Plumbing & Offline PWA Sync (`M`, 2–3 days)

- Create `server/models/clay.ts` (schema, indexes, `keepUuidOwn`, validation against `@glazecalc/catalog` enums and `RECORD_MOST` array bounds). Store slim material snapshots and compute `computed` server-side/on-read so trial write payloads stay well below `server/lib/guest_limits.ts`'s `32kb` JSON ceiling.
- Wire `clays` into:
  - `server/lib/record_fields.ts` (`RECORD_FIELDS.clays`, `required: ['name']` — no `materials` required!),
  - `server/routes/records.ts` (`clays` at `/api/clays` with `standard: true`, `onTrash: stopSharing`), `server/lib/scopes.ts` (`AREAS` + `'clays:write'`), `server/lib/trash_restore.ts` (`LABELS.clays = 'clay'`), and `server/app.ts`,
  - `server/lib/guest_limits.ts` (`COUNTED` includes `Clay`),
  - `server/lib/account_data.ts` (`OWNED_KINDS.clays = Clay`, trial merge, deletion),
  - `server/routes/export_routes.ts` & `server/lib/import_data.ts`,
  - `server/models/trash.ts`, `server/models/record_version.ts`, `server/models/activity.ts`, `server/models/pending_change.ts`, `server/models/share_link.ts` (`recordKind: 'recipe' | 'clay'`),
  - `data/index.js` (`COLLECTIONS` includes `'clays'`, loaded from `data/clays.ndjson`),
  - Offline PWA plumbing: `client/app/core/offline-records.ts` (`RECORD_COLLECTIONS`), `outbox.ts`, `offline-export.ts`, `records-db.ts`,
  - `docs/processing-record.md` (Article 30) and `client/public/i18n/site/en.json` (`privacy.storedSaved`, `privacy.keys.offlineRecords`, `terms.useOwn`).
- Extend `lib/cones/results.js` (`cleanConeResults` preserving entries with `clayFits` even when `summary` is empty) and `server/models/recipe.ts` (`coneResults[].clayFits[]` and optional `firings[].clayId`).
- Add comprehensive Mocha tests (`server/test/clay_routes_tests.ts`) covering spec-only create/update, recipe-backed create/update, `32kb` trial payload headroom, ownership, trial quota (25), Trash/restore, RecordVersion undo, export/import round-trip, GDPR deletion, and `coneResults` clay-fit validation.
- **Gate:** `npm test`, `npm run typecheck`, `npm run lint`.

### Phase 2 — Material Data Sheets & Clay Comparison (`M`, 2–3 days)

- Render `sheet` physical properties (including multi-cone `fired` table) and `traits.materialClass` on `client/app/pages/materials/material-info-page.ts`, strictly gated behind `clayScopeTranslated(language)` so the 2,600+ indexed non-English material pages never leak English before Phase 7.
- Add `materialClass` selector and collapsible physical `sheet` fields to `client/app/pages/material/material-page.html` / `material-page.ts` and `RECORD_FIELDS.materials` (`traits`, `sheet` validated cleanly).
- Build lazy-loaded `/materials/compare` (`client/app/pages/materials/material-compare-page.ts`) powered by `compareSheets`, `sheetCones`, and `compareAnalyses`, with deep links from `/materials/:slug` (e.g., _"Compare EPK Kaolin with Wilco UPF Kaolin & Tile #6"_).
- **Gate:** `npm run test:client`, `npm run check:i18n`, `npm run build`, Playwright + axe check.

### Phase 3 — Standalone Public Calculators, Standard Clays & Public `/clays` Pages (`L`, 4–5 days)

- Build standalone, zero-account, prerendered public utility calculators (following `/cones`):
  - **`/shrinkage`**: Wet ↔ Fired sizing + **Lid & Gallery clearance calculator** + clay-class presets + 1-click _"Save to my clay notebook"_ trial hand-off.
  - **`/vitrification`**: 2-weight kitchen-scale **Boil Absorption & Weeping Check** + expandable full SHAB / ASTM C373 bar & casting-slip SG calculator.
  - **`/guides/clay-and-glaze-fit`**: Plain-language guide to shrinkage, vitrification/weeping mugs, BWIW/IWCT crazing tests, and dark-clay bloating/pinholing.
- Research and author `data/clays.ndjson` at **maximum practical coverage** for the wave (targeting **100–160+ primary-TDS-sourced commercial clays + canonical reference archetypes**, each written in the native market language `lang` it is sold in: North America national & regional makers — Laguna, Standard, Plainsman, Tucker's, Seattle Pottery Supply, Clay Art Center, IMCO, Georgies, Armadillo, Kentucky Mudworks, Aardvark, Sheffield, New Mexico Clay; UK/IE — Valentine, Potclays, Scarva, Potterycrafts, Keanes; Continental Europe — Witgert, Goerg & Schneider, Sio-2 / Cerámica Collet, Solargil, Sibelco, Carl Jäger, Bodmer; AU/NZ — Walker, Keane, Clayworks, Mac's Mud; East Asia — Japan, South Korea, China/Taiwan; Latin America — Brazil, Mexico; Türkiye), with opened primary manufacturer TDS links and source dates in `docs/sources/clays.md`.
- Build reusable long-list **`client/app/shared/clay-picker.ts`** (region-first grouping, instant search across name/maker/code/aliases, `bodyClass`/cone/region filter chips, windowed/capped rendering for 150–300+ items, keyboard navigation, and inline custom-clay creation) and `/clays` + `/clays/:slug` (`client/app/pages/clays/`):
  - Regional & body-class filtering, prominent _"Not listed? Add your studio or reclaim clay in 10 seconds"_ CTA, side-by-side commercial clay comparison, multi-cone maturity table compared to `BODY_CLASSES` vitrification windows (flagging missing Cone 6 data on "Cone 5–10" bags), `TDS date` + batch-variability + non-affiliation disclaimers, native `[attr.lang]="clay.lang"` markup (Google Translate friendly), hydrated **Wet ↔ Fired Sizing Preview**, JSON-LD `CollectionPage` / `WebPage` + `BreadcrumbList`, and 1-click _"Track my tests & glazes on this clay"_ CTA.
- Wire new public routes into `lib/pages.js` (`CLAY_PAGES` prerendered/indexed in each clay's native `lang`; `/clays`, `/shrinkage`, `/vitrification`, `/guides/clay-and-glaze-fit` gated via `clayTranslatedIn`), `lib/page-dates.js`, `server/lib/pages.ts`, `scripts/prerender.mjs`, footer & landing links (updating sub-positioning copy to _"Free glaze chemistry, clay fit, and studio notebook for potters"_), and `client/public/llms.txt`.
- **Gate:** `npm run build` (prerender checks, `MAX_GZIPPED`, `MIN_TEXT`), `npm test`, `npm run test:client`, `e2e/prerender.spec.js`, Lighthouse check.

### Phase 4 — Signed-In `/clay` Studio Workbench (`L`, 5–7 days)

- Build lazy-loaded `/clay` (`client/app/pages/clay/`) and `ClayService` (`client/app/core/clay.service.ts`) with progressive disclosure:
  - **Quick Start:** My Clays list (searchable/filterable by `kind` & `bodyClass`) + 2-tap **"Add from Standard Clays"** picker (filtered to user's region) + 10-second **"Add studio/reclaim clay"** (name + optional cone/shrinkage) + simple **2-Clay / Reclaim Mix estimator**.
  - **Tier 1 — Spec-First Studio View (default for bagged & studio clays):**
    - Profile card (manufacturer/origin, `bodyClass`, `forming`, cone range, fired color/grog, TDS `sheet` figures, notes).
    - **Throwing & Lid Size Calculator** (uses measured test-bar shrinkage when present, else TDS shrinkage, with clear source badge).
    - **Quick Boil Absorption Check** (2 weights: dry g, soaked g → clear watertight/weeping badge).
    - **Glazes Tested on This Clay** (live reverse list from user's `Recipe.coneResults`, grouped by cone/atmosphere with `Passed` / `Crazed` / `Shivered` badges and direct link to open the glaze).
  - **Tier 2 — Full Test Bars & Vitrification (expandable):**
    - SHAB / ASTM C373 test-bar table (`barResults`: drying/firing/total shrinkage, boil absorption, suspended-weight porosity & bulk density, pyroplastic bow/sag) and multi-cone vitrification curve (`vitrification`, `insideTargets`, `maturityRange` against `BODY_CLASSES` or custom targets).
  - **Tier 3 — Formulation & Slip Workbench (expandable, or open by default when `materials.length > 0` or `kind` is slip/engobe/casting slip/terra sigillata):**
    - Recipe line editor (materials + optional additives/stains), batch scaling (%, g, lb/oz), cost per batch, hazards, mix ticket print, read-only share link.
    - Live body chemistry (`calculateBody`: fired wt%, `Al2O3 = 1`, `SiO2:Al2O3`, `KNaO` & total flux `mol%`, `Fe2O3 + TiO2`, LOI, optional Seger UMF; suppresses glaze-only Stull/limit checks).
    - Physical makeup bar (`bodyMakeup`) and coded cautions (`bodyChecks`, rendered via `chemistry/*.json`).
    - Plastic-water & slip/deflocculation calculator (`convertWaterBasis`, `SLIP_RANGES`, `waterPer100`, `sgFromWaterPer100`, `bodySolidsSg`, `slipMixTotals`, `daysBetween`) and target `baseClay` link for decorating slips/engobes/terra sigillata.
- Wire `/import` (`Save as Glaze | Clay/Slip`, reading `?kind=clay`), `/blends` (`Glazes | Clays & slips`, reading `?kind=clay` via direct link from `/clay`), `/firing` (_"Clays & test bars in this firing"_), `/guides` (including `Advice` card + `/advice` breadcrumb), `client/app/app.ts` (removing `Advice` from top `.nav-links` and placing `Clays` at the end), `/home`, and `/trash`.
- **Gate:** `npm run test:client` (99% statement / 91% branch targets), Playwright e2e + axe WCAG 2.2 AA (light & dark, desktop & phone width).

### Phase 5 — Glaze-on-Clay Fit & Empirical Benchmarking in `/recipe` (`M`, 3–4 days)

- Surface a lightweight **"Tested on clay"** quick-picker directly on `/recipe` (not buried 3 clicks deep inside `#firing-fold`) and extend `client/app/pages/recipe/recipe-cone-cards.ts` to manage `clayFits[]` (`FIT_TESTS` + `FIT_RESULTS`: `Passed`, `Crazed`, `Shivered`, preserving prose-free fit tests).
- Add **Day-1 & Calibrated Clay-Aware Glaze Feedback** (scientifically honest — never faking CTE subtraction against quartz-bearing bodies):
  1. **Day-1 Checks (0 fit tests required):** Flag `foodSurface` when linked clay absorption at that cone is `> 3%` (or Cone 6 absorption is missing on a "Cone 5–10" clay) or fit is `crazed`; warn on high-iron/manganese dark clays regarding glaze bleed and bisque burnout; offer an honest BWIW calibration prompt linking to `/guides/clay-and-glaze-fit`.
  2. **Empirical Glaze-to-Glaze CTE Benchmark:** Once at least one other glaze is fit-tested on the same clay and cone, compare calculated expansion against the potter's own `Passed` / `Crazed` / `Shivered` glazes — explicitly caveating matte/crystalline, high-`B2O3`, and `Li2O` glazes where linear glass-factor CTE breaks down.
  3. **Actionable Fit Guidance:** When marked `Crazed` or `Shivered`, highlight high-`KNaO` / expansion drivers in the current recipe and offer a 1-click _"Adjust in Compare"_ / _"Solve lower expansion"_ path.
- **Gate:** `npm test`, `npm run test:client`, Playwright glaze-fit workflow spec.

### Phase 6 — MCP Server Tools & Resources (`/mcp`) (`M`, 2–3 days)

- Update `get_material`, `create_material`, `update_material` in `server/mcp/tools/` to return and accept `sheet` and `materialClass`.
- Add public MCP tools (`server/mcp/tools/clays.ts`): `search_clays`, `get_clay`, `analyze_body`, `compare_materials`, `calculate_test_bar`.
- Add authenticated account read/write MCP tools (same OAuth scopes, `Confirm before changes` ADR 0025 support, Activity logging, Trash soft-delete, and rate limits): `list_clays`, `get_my_clay`, `create_clay`, `update_clay`, plus clay-fit fields on recipe tools and hands-free wet-hands dictation support in `skills/glazecalc-dictation`.
- Update `server/test/mcp_tests.ts`, `tools/list` snapshot, and run `npm run test:mcp` conformance suite.
- **Gate:** `npm test`, `npm run test:mcp`.

### Phase 7 — Unified 105-Language Translation (Tools, Guides & Help Only), 4-Tier Proofing & Launch (`L`, batched waves)

- Register `clay/` and `/guides/clay-and-glaze-fit` in `scripts/i18n-sources.mjs`, `scripts/i18n-check.mjs`, and `scripts/proof/`.
- Translate `client/public/i18n/clay/*.json` (all tools, directory chrome, labels, and help info), `/guides/clay-and-glaze-fit`, and any new root/nav/privacy/server keys across all 104 non-English live languages using each language's glossary in `docs/translations/<code>.md`. **Do not translate clay-specific catalog records in `data/clays.ndjson`** (each stays in its native market `lang`).
- Run 4-tier proofing gates: Tier 0 (`npm run check:i18n` — 0 problems, 0 English leaks), Tier 1 (Hunspell + LanguageTool), Tier 2 (false friends / cross-language contamination), Tier 3 (P0 safety/food-surface/silica-dust semantic back-translation).
- Update `README.md`, `client/public/llms.txt`, `docs/seo-plan.md`, and run `npm run test:all:linux`, `npm run lighthouse`, and `npm run format:check`.

---

## Market-Fit Guardrails & Amendments (from Adversarial Review)

An independent adversarial market-fit review is recorded in [`reports/clay-plan-market-fit-review.md`](../reports/clay-plan-market-fit-review.md). Engineering and UX guardrails already folded into the architecture and phases above:

- **Offline PWA sync wired from Phase 1:** Added `offline-records.ts`, `outbox.ts`, `offline-export.ts`, and `records-db.ts` so studio basement/kiln-room use works offline like every other record kind.
- **No silent `cleanConeResults` data loss or duplicate cone cards:** Glaze-on-clay fit tests live in a nested `coneResults[].clayFits[]` array that persists even without prose `summary`.
- **No English leak onto 2,600+ indexed non-English `/materials/:slug` pages:** `sheet` tables and compare links stay hidden on non-English locales via `clayScopeTranslated(language)` until Phase 7.
- **Trial `32kb` JSON headroom:** Strip `computed` from client writes and keep slim material snapshots on `Clay.materials`.
- **Day-1 glaze-fit utility + honest linear-CTE caveats:** Surface clay linking directly on `/recipe` (outside collapsed `#firing-fold`), deliver immediate absorption/iron-bleed/BWIW value at 0 tests, and explicitly caveat matte/crystalline, high-`B2O3`, and `Li2O` glazes on CTE benchmarks.
- **Progressive disclosure on `/clay`:** Tier 1 serves bagged/reclaim throwers in 5 seconds (profile, throwing/lid sizing, 2-weight boil check, tested glazes); Tier 2 reveals SHAB/ASTM C373 bars; Tier 3 reveals raw-material formulation & slip titration.
- **Explicit Out of Scope + TDS disclaimers:** No photo hosting, piece inventory, or crowdsourced reviews; mandatory `TDS date` + batch-variability + non-affiliation disclaimers on `/clays/:slug`.

### Tactical Decisions Recorded (2026-12-08)

1. **Maximum-coverage native-language clay catalog + long-list UX (Approved):** Target 100–160+ primary-TDS-sourced clays in their native market languages (`lang`), zero 104-language translation multiplication, and a robust searchable/filterable `clay-picker` built for long lists.
2. **Translation scope (Approved):** Translate tools, guides, UI chrome, and help info across all 105 languages at the end; do **not** translate clay-specific catalog records.
3. **Standalone public SEO routes (Approved):** Ship `/shrinkage`, `/vitrification`, and `/guides/clay-and-glaze-fit` alongside `/clays`, `/clays/:slug`, `/materials/compare`, and `/clay`.
4. **Shipping & ordering (Approved):** Everything ships together on `clay-features-1`; build order is flexible except translation happens once at the end.

5. **Nav, `/guides`, `/blends` & `/firing` (Approved 2026-12-08):**
   - **Nav & Guides:** Put `Advice` inside `/guides` (card on `guides-page.ts`, breadcrumb `/ → Guides → Glaze advice` on `advice-page.ts`, `/advice` stays live at its URL, footer, and `/home`); remove `Advice` from top-level `.nav-links` in `client/app/app.ts` and place **`Clays`** (`/clay` signed in, `/clays` logged out) **at the end** of `.nav-links`.
   - **`/blends`:** Add `Blend: Glazes | Clays & slips` toggle (default `Glazes`) AND read `?kind=clay` so a direct **Blends** link on `/clay` (`/blends?kind=clay`) opens right into `Clays & slips` mode without switching.
   - **`/firing`:** Show **"Clays & test bars in this firing"** directly beneath _"Recipes in this firing"_ on each saved firing card.

---

## Verification Gates (Every PR)

- `npm run typecheck`
- `npm run lint`
- `npm run format:check`
- `npm run check:i18n`
- `npm test`
- `NG_BUILD_SASS_EMBEDDED=0 npm run test:client`
- `npm run build` (including prerender checks)
- `npm run test:e2e:linux` (before merging each phase)
