# 32. Clays and clay bodies: first-class model, native-language catalog, and honest glaze fit

Accepted, 2026-12-08, at the owner's direction ([clay plan](../clay-plan.md)).

## Context

Glazecalc's shared chemistry libraries (`@glazecalc/core` `v0.2.0` and `@glazecalc/catalog` `v0.2.0`, shared with Glaze Vault) gained clay-body and slip chemistry (`calculateBody`, `aluminaFormula`, `bodyMakeup`, `bodyChecks`), test-bar and vitrification math (`barResults`, `vitrification`, `maturityRange`), casting-slip arithmetic (`SLIP_RANGES`, `waterPer100`, `convertWaterBasis`, `slipMixTotals`), and side-by-side raw material data-sheet comparison (`compareSheets`, `compareAnalyses`).

Most glaze-calculator users buy commercial bagged clay or use studio reclaim whose recipes are proprietary; a smaller segment mixes clay bodies, casting slips, decorating slips, engobes, and terra sigillata from raw materials. Meanwhile, Glazecalc ships in 105 languages on a single `$13/mo` Graviton instance.

## Decision

1. **First-class `Clay` collection (`server/models/clay.ts`, `/api/clays`).**
   - Clay bodies get their own Mongoose collection (`clays`), CRUD routes, Trash, RecordVersion, Activity, PendingChange, trial quotas, export/import, offline PWA sync, share links, and dedicated routes (`/clay` signed in; `/clays` and `/clays/:slug` public) rather than overloading `Recipe`.
   - A `Clay` record requires only `name`; `materials` is optional so bagged commercial clays and studio reclaim save cleanly alongside formulated bodies and slips.
   - **Boundary between `/recipe` and `/clay`:** Glaze-forming slip glazes (such as Albany Slip, Alberta Slip, and Shino slip glazes) remain in `/recipe`. Clay bodies, casting slips, decorating slips, engobes, and terra sigillata live in `/clay`, with direct deep links (`/blends?kind=clay`, `/import?kind=clay`) into shared tools.

2. **Primary-TDS standard clay catalog in native market languages (`data/clays.ndjson`).**
   - Every standard commercial clay follows [ADR 9](0009-standard-library-from-data-sheets.md): figures come strictly from an opened manufacturer or official distributor technical data sheet (`source`), with multi-cone `sheet.fired` figures preserved verbatim and never interpolated.
   - Clay-specific prose (`name`, `notes`, `color`, `grog`, `hazards`, `manufacturer`) stays in the native language of the market where the clay is sold (`lang`), rendered with `[attr.lang]` so browser translation works on demand, and is **not** multiplied across 104 translation files. Each `/clays/:slug` page is prerendered and indexed in its clay's native `lang` alone.
   - Universal tools (`/shrinkage`, `/vitrification`, `/clay`, `/clays` directory chrome, `/materials/compare`), help text, and `/guides/clay-and-glaze-fit` are translated into all 105 languages in one unified wave after the English build stabilizes.

3. **Scientifically honest glaze-on-clay fit (`Recipe.coneResults[].clayFits[]`).**
   - Glazecalc never predicts glaze fit by subtracting a glaze's calculated glass-factor CTE from a clay body's calculated expansion (crystalline quartz at 573 °C and cristobalite dominate real body contraction).
   - Instead, glaze cone results carry an optional `clayFits[]` list (`clayId`, `clayUuid`, `clayName`, `fitTest`, `fitResult`, `notes`) that persists even without prose `summary`. Glazecalc provides Day-1 deterministic checks (`foodSurface` against high-absorption or crazed clay pairs, high-iron/manganese dark clay cautions) and empirical **glaze-to-glaze** calculated-expansion benchmarking against the potter's own fit-tested glazes on the same clay and cone, with explicit caveats for matte/crystalline, high-boron (`B2O3 >= 0.15`), and lithium (`Li2O > 0.05`) glazes.

4. **Navigation budget.**
   - `Advice` moves inside `/guides` (keeping `/advice` live at its URL, footer, and `/home`) and `Clays` sits at the end of `.nav-links`, keeping the top bar at its existing link count across all 105 languages.

## Consequences

- Bagged-clay potters get 10-second studio clay tracking, throwing/lid shrinkage sizing, quick boil-absorption checks, and glaze-fit logging without facing raw-material chemistry until they open the formulation workbench.
- Standard clay catalog coverage can scale to 100–160+ regional clays without multiplying prerendered HTML files or triggering 104-language re-translation churn when manufacturers reformulate.
- `lib/body/` wraps `@glazecalc/core/body` and `@glazecalc/catalog` with Glazecalc's functional host ([ADR 31](0031-functional-core.md)) while preserving schema portability with Glaze Vault and Ceramic Material Assay.
