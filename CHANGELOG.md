# Changelog

Notable changes to Glazecalc. Versions before 0.3.0 were numbered afterwards, from the history.

## Unreleased

### Changed

- **The AWS resources are managed by CDK** (`deploy/cdk/`): on 2026-11-14 the four stacks imported the live
  resources and deployed, with no drift and no interruption to mail. The deploys added the TLS-only policies on the
  backup and mail buckets, turned on the instance's termination protection, and made the `glazecalc-operator` policy,
  which had never existed. The runbook now records what the import found: check each role's `app=glazecalc` tag first,
  diff in import mode with `--method=template`, read the resource mapping before importing, and expect warnings when
  running as root. The receipt rule's recipients are in alphabetical order, as SES returns them, so drift detection
  finds nothing.

- **The chemistry's core is nameless** ([ADR 30](docs/adr/0030-nameless-chemistry-core.md)): the chemistry,
  cones and recipe tools that Glaze Vault will share move to `lib/core`, which takes records, tells them apart by an
  identity the host chooses, asks the host for what it once read from a material's name (calcined, raw whiting, a
  colorant's kind, the fallback clay), and returns numbers and codes, never words. `lib/chemistry`, `lib/recipe` and
  `lib/cones` keep their paths and exports and put the names, English, labels and sources back, so every result is
  the same. A test holds `lib/core` to requiring only itself, reading no names and writing no words.

- **Materials and additives have UUIDs:** every record has a `uuid`, the standard ones fixed in `data/`, a
  potter's own given one when saved (a copy of another record gets its own) and older ones at the next start, when
  recipe lines get the uuid of the record they name too. The chemistry tells records apart by it, and a record
  without one by its name, as before; results still call each by its name. An import gives each copy in the new
  account its own and points the recipe lines at them.

- **The standard records carry their traits** (`data/`, `traits`): what the chemistry once read from a material's
  name (a theoretical mineral, calcined, raw whiting or dolomite, a colorant's kind, a kaolin or ball clay, the
  fallback clay and silica, its mineral for the dry SG). A potter's own material is still read by its name.

- **The clay pages speak every language** ([plan](docs/clay-labels-i18n-plan.md)): the data-sheet headings
  ("Particle size", "Dry strength"), body classes, forming methods, clay kinds, water bases, material classes and the
  glaze-fit tests and results were the catalog's English on every page. They are now 58 messages in the clay scope,
  translated into the 104 languages by the normal process (translated, reviewed, made consistent, and the safety
  lines they touched back-translated blind), and a firing range, a fired-at-cone row and a clay's one-line summary
  are built from them, with numbers and temperatures in the reader's region. `npm run check:i18n` now wants the whole
  clay scope in every live language. Making each language consistent, and back-translating the safety lines it
  touched, also fixed older words that read as something else, among them Swahili "motor vehicles" for flameware,
  Hausa "ulcer" for a mould, Burmese "bicycle" and Punjabi "chalk" for the potter's wheel, Fula "cool water" for
  boiling water, Italian "a little" for "some" (fine quartz, sulfur, cristobalite), a Sindhi cleaning line that
  allowed an abrasive cleaner, and Digitalfire's warning in the safe-mixing guide, which in 16 languages said not to
  mix barium carbonate with sugar (in one, "table salt/sugar") where it says not to mistake it for sugar. A full
  104-language Tier 3 cross-model proofing pass then audited all changed entries, fixed verified terminology and
  safety defects across 74 languages (including Hausa lead-free wording, Filipino reclaim, Wolof `< 1%` silica
  thresholds and copper/hazard terms, Luganda wet-cleanup and respirator guidance, Sindhi kiln/mixing rules, Xhosa
  kiln-sitter warnings, Kikuyu frit softening, and Cebuano swallowing/firing verbs), and blindly re-verified every
  edited safety entry to zero critical or major findings.

- **A merge waits on staging and production together, with one image:** once Publish image has published a master
  commit, Deploy staging starts by itself beside Deploy and waits for its own approval, with the same `sha-<commit>`
  image, so staging no longer builds its own: approve staging, try the commit there, then approve production. Run by
  hand, Deploy staging also stages a published master commit from its image instead of building it again. A failed
  staging deploy no longer removes the local tag of a `sha-<commit>` image it pulled, which production may be running.

### Fixed

- **Clays popular in your region find you in Britain and the EU:** the standard clays said where they are sold with
  the library's codes UK and EU, which no potter's region is, so the clay picker's "Popular in your region" never
  listed a British clay for a potter in Britain (GB) or a clay sold across the EU for one in France. Britain is now
  GB, and a clay sold across the EU counts as sold in each member's region, in the picker's region filter and in the
  MCP tool `search_clays` too (which still takes UK, as GB). A test holds every code to a region, EU, or a country
  with no region yet (Canada, Switzerland).
- **Cautions show the decimal that agrees with their limits:** raw clay and whiting as 20.3%, not 20%; a small
  amount as 0.96%, not 1.0%; silica to alumina as 4.99:1, not 5.0:1; expansion as 6.06 to 6.27. A caution no longer
  shows a number that seems to be within its limit.
- **Larger searches get more work:** Target & Solve, Match with what I have and Suggest amounts allow work in
  proportion to the problem (materials offered times the target's oxides) above 60 materials and 13 oxides, to four
  times it at the most, so 80 materials for a 13-oxide target finish rather than stop short. The MCP tools charge the
  work a search did.
- **A molecular weight lighter than the fired oxides** is no longer read silently as no LOI: it warns
  (`molecular-weight-low`).
- **vary_material** finds `instead` among the base recipe's own lines before the library's names (a base line of
  the potter's own "Wood ash" was refused), and keeps a tiny step: zinc from 0 to 2e-7 no longer came to 0 in every
  tile.
- **Irish:** names after a preposition outside the material pages take a noun ("ón aip {name}", "don oideas
  {title}"), and a test lists any that come back. The help for Replace lead's Keep the colour says the recipe's own
  clay, not kaolin.

## 1.0.0 (2026-11-12)

The 2017 app, put back online in October, has grown into a glaze chemistry workbench in 57 languages that AI
assistants can use too. In short, with every change in the sections below:

- **For potters:** chemistry for the firing a recipe states, results by cone and a Stull chart; Target & Solve, blends
  for test tiles, specific gravity, cost per batch and a mix ticket with hazards; share links, the Trash with Undo,
  offline mode and dictated studio notes; public pages for each standard material, a cone chart, famous glazes, guides.
- **Languages and regions:** Arabic and Urdu right to left, each language at its own addresses, and regions that set
  the numbers, digits, cones, standard materials, shops and who to call.
- **Accounts:** sign-in with Google, GitHub or Microsoft, and two-step sign-in with passkeys, authenticator apps and
  recovery codes.
- **AI assistants:** Glazecalc's tools over MCP, in the MCP Registry, with access tokens, an OAuth authorization server
  with a consent page, connected apps a person can review and revoke, and, if they choose, changes that wait for a yes.
- **Engineering:** over 3,800 tests in CI on every pull request, with the README's numbers checked against each run;
  CodeQL; an SBOM and signed SLSA provenance on every image; an A+ (120) from Mozilla's HTTP Observatory; the AWS setup
  as CDK stacks; a load test; and Lighthouse in CI. Fixed lists what the 1.0 tests, security review and chemistry review found.

### Added

- **The AWS setup as code** (`deploy/cdk/`, [ADR 29](docs/adr/0029-infrastructure-as-code-with-cdk.md)): AWS CDK stacks
  in TypeScript declare what `deploy/aws/` made by hand, with the same names and permissions: GitHub's deploy roles and
  their SSM documents, the operator policy, the instance with its role, network, backups, snapshots and alarms, and
  SES sending and receiving. Tests hold every policy to its JSON document there and snapshot each template, cdk-nag's
  AWS Solutions rules check them, and the Infrastructure workflow runs both on changes under `deploy/`. Nothing is
  deployed from it yet: its README brings the live resources under it with `cdk import`, one stack at a time.
- **A load test** (`.github/workflows/load.yml`, `scripts/load/`): the production image on an arm64 runner, held to
  the live instance's size (a t4g.micro's 2 vCPUs and 1 GB, MongoDB's cache as in production), under k6 with 50
  visitors at once for a minute. It fails if more than 1% of requests fail or the 95th percentile passes 500 ms, and
  runs when the test changes and by hand. Its first run: about 250 requests a second, a median of 215 ms, a 95th
  percentile of 270 ms, none failed. That is at full CPU, which the t4g.micro gives only while its CPU credits last;
  its baseline is 10% of each vCPU.
- **Usage at a glance** (`scripts/usage-stats.mjs`, in the image too): the number of accounts and trials, what they
  keep, the share links and the AI apps connected to them, and in how many countries and languages, as counts only.
  Calls to the MCP endpoint are counted from nginx's access log, which the script's header shows how to do.
- **A supply chain that can be checked:** the production image is published with an SBOM and SLSA build provenance
  (BuildKit's, in full), and its provenance is signed through GitHub (`actions/attest-build-provenance`), so
  `gh attestation verify oci://ghcr.io/aaronfilson/glazecalc:latest --owner AaronFilson` checks where and how it was
  built. OpenSSF Scorecard rates the repository weekly (`.github/workflows/scorecard.yml`), its findings kept as the
  run's artifact rather than as code scanning alerts.
- **Live checks every day**, not only after a deploy: the live site against master's checks, at about a hundred
  requests, so a fault between deploys is found within a day.
- **A Permissions-Policy** on every reply: the camera, microphone, location, payment, USB, serial, HID, MIDI and
  screen capture are off for every page and anything it frames; passkeys, the clipboard and sharing keep their
  default. Mozilla's HTTP Observatory grades the site A+ (120).
- **CodeQL**, from a workflow with this project's settings (`.github/workflows/codeql.yml`,
  `.github/codeql/codeql-config.yml`) instead of default setup, which takes no configuration: the JavaScript and
  TypeScript and the workflows, on pull requests to master and pushes to it that change code or workflows, and weekly.
  It leaves out the tests and the messages in 57 languages. Default setup must stay off.
- **Lighthouse in CI** (`npm run lighthouse`, `scripts/lighthouse.mjs`): four public pages on a production build, on
  Lighthouse's desktop setting, the median of three runs each. It fails below performance 90, below 100 for
  accessibility, best practices or SEO, or with layout shift over 0.01. Lighthouse CI is installed apart, from its own
  lockfile in `scripts/lighthouse/`, like the MCP conformance tools.
- **The README's numbers are checked against each CI run** (`scripts/readme-numbers.mjs`). The server and Angular
  suites run with coverage in CI, each job keeps what it measured, and a last job fails the run when the README says
  more than the run measured, or gives a number in words the check cannot read, and warns when it says much less.
  The README has badges for the tests, coverage and Lighthouse.
- **A code of conduct** (the Contributor Covenant), a pull request template with the checks, and forms for something
  that does not work and for an idea beside the translation form; the New issue page links the security policy.
- **Famous glazes** (/famous-glazes, docs/famous-glazes.md): a public page per published glaze, from one data file
  each in `data/famous-glazes/`, with the traditional recipe or historic analysis, its unity formula and limits, a
  version from the materials sold in the reader's region (the Target & Solve solver), a button that opens it as a
  trial recipe and a sign-up that comes back to the page. Nothing is published until it meets the publish bar (three
  opened sources, every material in the standard library, no open gaps). İznik is the first: a lead glaze, so it is
  shown as history, with a lead-free version labelled "Calculated, not yet test-fired." Shino (Kamado feldspar alone; no
  firing temperature is documented, and the page says so) and Oribe followed, from Japanese sources, in
  all 57 languages, their local versions labelled "Calculated, not yet test-fired." Oribe's recipe is the Mie
  Prefecture ceramics testing station's 1976 Oribe for reduction (Kamado feldspar 65, limestone 19, kaolin 15, silica
  1, copper oxide 5, calcined talc 5; 1250–1280 °C), and its page says that classic Oribe is fired in oxidation.
  The index is hidden until a glaze is published. The glazes' names and prose are kept per language in the data file,
  and the build writes one file per language (`/i18n/famous-glazes/<code>.json`) so each page stays under the
  prerender's limit. Titles stay short; the search terms go in the description.
- **A Famous glazes card on the guides list** (/guides), under Reference pages after Standard materials, in every
  language with that language's own title and lead for the famous glazes (2026-11-07).
- **A dry SG estimate** (`lib/recipe/density.js`, sources in docs/sources/dry-sg-sources.md). The slurry panel on the
  recipe page now fills in the SG of the dry materials from each material's mineral, its kind or, for a frit, its
  oxides, and the recipe's from them (its weight over the sum of each weight over its SG), saying how it got it and
  what it left out. A dry SG typed is kept over the estimate. The water to add never needed a dry SG, so the
  `specific_gravity_water` tool and the panel no longer assume one (they used 2.5); the dry weights wait for one,
  given or estimated. The making-a-glaze guide shows how to measure your own glaze's dry SG while mixing, from the
  powder's weight, the finished slurry's weight and its SG.
- **New library materials**: synthetic wood, rice-straw and isu ashes, rice-straw and washed chestnut ash, an
  average wood ash, Tsushima and Masuda feldspars and Korean kaolin (from the Arita supplier's table), and, as
  historical records, Jingdezhen porcelain stones (Sanbaopeng, Nangang) and Longquan zijin soil. A material's source
  can now be of kind `research` (a published study). Commercial colemanite has a second note with Eti Maden's ground
  colemanite specification (limits, not a typical analysis).
- **Shops in eight more countries** (`lib/regions/suppliers.js`), each read on its own pages as saved in the owner's
  browsing exports of 2026-11-05 and 2026-11-08: Mexico (CeramiColor), South Africa (Potters Supplies in Randvaal,
  Cape Pottery Supplies in Somerset West), Croatia (Tapiker, and Artist Vito in Split), Brazil (Arte Brasil Cerâmica),
  Argentina (Cezart Cerámica, Arte y Fuego in Ituzaingó, Crecer Poles in Buenos Aires), Chile (La Casa del Ceramista,
  Santiago), Latvia (Keramserviss, Ādaži) and Lithuania (Keramikams.lt, Panevėžys: feldspars, quartz, kaolin, chalk
  and nepheline syenite in 1 kg packs). Keramserviss sells oxides, kaolin and bentonite, but no feldspar or silica was
  seen, so the German shop that delivers to Latvia is still listed. A country's list now shows the shops elsewhere that
  deliver there after its own, not only when it has none, and Malta lists Scarva (Northern Ireland), whose postage
  page names it. Shops, a country's own or ones that deliver there, are listed for 47 of the 72 regions.
- **Egypt's shop**: Clay Supply in Fustat (Old Cairo), whose own site lists a kaolin, glazes, oxides and kilns.
- **The teaching pack in every language** (2026-11-07): /guides/teaching-glaze-calculation in the 55 other languages,
  translated and reviewed as the other guides were, its safety text back-translated blind. The reviews caught the fix
  for pinholes, a hold at peak temperature, written as one at the end of the firing in 14 of them.
  `PARTLY_TRANSLATED_PAGES` is empty, so every copy is offered to search engines as the other guides are. A sum written
  out in a guide ("28.085 + 2 × 15.999 = 60.083 g") reads left to right on a right-to-left page, and the translations
  check takes a weight such as 100.086 g for a number, so a language with a decimal comma writes it its own way. The
  guide now says "Alumina rises down the grid, and silica rises across it" in every language (Thai had it falling), and
  gives the usual cause of pinholes as a "Gas bubble that did not heal over".
- **Teaching glaze calculation** (/guides/teaching-glaze-calculation): a seventh guide, a teaching pack of six
  sessions in the order of the Ibaraki Prefectural Industrial Technology Center's published glaze study group
  (cited; Glazecalc is not connected with it): materials and triaxial tiles, the chemistry, reading a unity formula,
  recipe to formula, formula to recipe with Solve for a target, and the clay body and defects. Each session has aims,
  what to prepare, a worked example with 福島長石, whiting, EPK kaolin and silica from the standard library, the steps
  in Glazecalc, a worksheet and Check questions; it ends with a 42-glaze triaxial map and a 24-glaze Seger grid with
  oxidation and reduction columns. In English and Japanese first (the Japanese awaits a native potter's review), and
  from 2026-11-07 in every language (above). Until then a new list, `PARTLY_TRANSLATED_PAGES` in lib/pages.js,
  offered it to search engines in those two alone, every other language showing the English with the usual notice,
  canonical to the English and noindex; the list is now empty.
- **A breadcrumb trail on the guides and reference pages** (`client/app/shared/structured-data.ts`,
  `client/app/shared/breadcrumb.ts`). Each guide's structured data adds a BreadcrumbList (Glazecalc, Guides, the guide,
  named and addressed in the page's language) in one graph with its Article, as the reference pages had, for search
  results to show in place of the address. The same trail is also drawn above the title of the
  guides list and each guide, the materials list and each material, the famous glazes and the cone chart, to the W3C
  breadcrumb pattern: a labelled navigation list, a link for each step but the current page, and separators drawn by
  the stylesheet, which a screen reader skips and which turn round on a right-to-left page. Both come from one list of
  steps, so what a visitor sees and what search engines read cannot differ. In every language.
- **Each standard material's page in every live language** (docs/prerender-compression-and-material-pages-plan.md,
  Part B). The 182 material pages are prerendered and offered to search engines in all 57 languages: canonical to
  themselves, with hreflang and x-default, in each language's sitemap and with structured data in the language. A
  material whose notes or hazards are not all translated in a language stays noindex there, canonical to the English
  (none is today). `/sitemap.xml` is now a sitemap index of one sitemap per language (`/sitemaps/de.xml`), and IndexNow
  reads them all, 10,000 addresses a request. On the page, the main button opens a new recipe with the material in it,
  starting a trial without asking for a visitor not signed in; below it, "Create a free account" comes back to the page
  after sign-up and after the confirmation email, which is now written in the language of the page the sign-up was
  for; and the beginner guides are linked.
- **Two more layouts for the recipe form, Workbench and Guided steps** (`client/app/pages/recipe/recipe-layout.ts`),
  chosen above the form beside Standard, which stays the default. Each arranges the same parts of the one recipe page,
  so the chemistry and the saving are the same code. Workbench puts Save and More beside the recipe's title and the
  unity formula and limits in a side panel that stays in view on a wide screen; on a narrower one the panel follows the
  recipe, and a bar kept at the top shows the formula in a line, with a button to the panel. The fixes and swaps and
  the details (date, notes, firing, cost, hazards) are folded. Guided steps shows one step at a time, Recipe, Amounts
  (the materials, then the additives), Check and Save, numbered in the reader's digits, with Back and Next. A field
  with a problem opens the fold or step that holds it. The choice is kept in the browser (`recipeLayout`, listed on the
  privacy page), and `?layout=a`, `b` or `today` picks one for a visit. In every language.
- **Settings kept in a browser stay until you clear them** (`client/app/core/settings-expiry.ts`;
  docs/eu-data-plan.md, item 23). Every visit counts as use, and nothing is removed on its own (the owner's rule,
  2026-11-03). Opening Glazecalc in the same browser after 11 months or more away shows a notice that the settings
  there, such as the theme and the language, are kept while it is used, with "Clear my settings", which removes them and
  reloads with the defaults; settings kept with the account are not touched, nor are the sign-in, the trial or the
  offline copy. A closed translation notice shows again only when its wording changes enough to raise its version. The
  privacy page says so for each setting it lists, with a row for the record of dates (`settingsDates`). In every
  language.
- **Import my data** (account page; `server/routes/import_routes.ts`, `server/lib/import_data.ts`; docs/eu-data-plan.md,
  item 25): the records of a Download my data file (JSON) brought into the account, from another account or a copy
  kept. It shows first what the file holds: for each kind of record, how many are new, already there (skipped) or
  named like one of the account's with other content, and for each of those the person chooses Keep both, Skip or
  Replace mine, one by one or for all; a replaced record keeps its old version in its history. Settings, prices and
  materials on hand come in only when ticked; the account, its email, sign-in methods, tokens, share links, history
  and Trash never do. Ids in the file are never trusted: each record gets a new one, and the links between records are
  rewritten to them. The whole file is checked before anything is written, and one bad record refuses it with a list
  of what is wrong. "Undo this import", for 24 hours, removes what it added and puts back what it replaced; an
  `ImportRun` (`server/models/import_run.ts`) lists the ids before the first record is written, so an import that
  fails part way is taken back the same way, as MongoDB here runs without transactions. For the web session of an
  account only, never a trial, token or AI app: one import at a time, 5 an hour, up to 20 MB and 20,000 records a file
  (Express and nginx take the larger body on these routes alone). In every language.
- **Search engines are told when pages change** (`scripts/indexnow.mjs`, the last job of the Deploy workflow). Once a
  production deploy has passed its Live checks, IndexNow (Bing, Yandex, Seznam, Naver) is sent every address in the
  live sitemaps, 10,000 a request, when the commits since the last one sent change anything a page shows (the client,
  `lib/`, `data/` or `server/lib/pages.ts`), and nothing when they do not; the last commit sent is kept in the Actions
  cache. It never fails a deploy: it runs after it, its failure does not fail the run, and it exits 0 whatever IndexNow
  answers. It refuses any site but production, can be left out of a deploy run by hand, and writes what it did to the
  job's summary. The site's key is public by design (`lib/indexnow.js`, served at `/<key>.txt`), and the Live checks
  fetch it.
- **A link preview image in each language** (`scripts/og-images.mjs`, `lib/og-images.json`): 1200 × 630, the logo and
  the home page's heading in the language beside a photo of fired cone packs, drawn by Chromium so that right-to-left
  text, India's scripts and Nastaliq are shaped as a browser shapes them; a letter missing from the app's fonts stops
  the script rather than drawing an empty box. Each page names its language's image in `og:image` and `twitter:image`,
  with its alt text in the language (the English image for a page shown in English), and each file is named for its
  content's hash, so a changed heading is a new address that link previews fetch again. The images are checked in
  (`npm run og-images`, through Docker on Windows and macOS); a server test checks their sizes and names, and the Live
  checks fetch the English and German ones.
- **The teaching companion, continued** (docs/adr/0017-mcp-server.md; MCP server 1.4.0). A new prompt, `teach_me`: a
  short lesson on any glaze topic at the learner's level (new, some, experienced), with up to two guide sections
  attached, one small experiment with one tool, and John Britt's videos linked by his titles with credit only when the
  topic matches a unit of the course companion (`matchTopic`); otherwise no video is named. `compare_recipes` also
  takes the signed-in person's own saved recipes by id (`aRecipeId`, `bRecipeId`) and adds a `summary` of what
  matters: flux ratio, silica to alumina, silica, alumina and boron, expansion with a fit flag at a difference of 0.3
  (a default the owner is to confirm), Stull regions, cautions on one side only and cone fit. `vary_material` adds
  each tile's flux ratio and, in its trend, the first tile with a new caution and the first whose cone fit changes.
  Both tools now declare an output schema. Assistants only: no change on the website.
- **Nigeria, Uganda, Ecuador, Colombia, Costa Rica, Uruguay, Paraguay, Guatemala, Rwanda, Zimbabwe, Botswana, Côte
  d'Ivoire and Cameroon as regions** (2026-11-02), each in the languages it reads, all already offered: who
  to call, each number read on an official page (Guatemala has no single one, so CONRED's two fire and rescue numbers
  are given), Colombia's national toxicology line (018000 916012, free, day and night, for the public too), the only
  poison line among them, the health ministries but Guatemala's, Zimbabwe's and Côte d'Ivoire's, whose sites could not
  be confirmed, and each currency. All fire by temperature and list the US materials until you choose otherwise; no
  silica limit, food rule or shop is shown for them. Nigeria is the first region for Hausa, Yoruba and Igbo, so their
  pages are written for it, and Ecuador the first for Quechua; Uganda reads Swahili beside English, and Rwanda, Côte
  d'Ivoire and Cameroon French. Tanzania, Ethiopia, Peru, Bolivia and seven more wait, as a region must show an
  emergency number read on an official page. The new safety text is in every language. That makes 72 regions.
- **Latin American Spanish** (docs/translations/es-419.md): the app, the password emails and all five guides, live at
  `/es-419/…`, written for Mexico first, with the Southern Cone's forms in the style sheet's notes. Mexico, Argentina
  and Chile now read it (Spain keeps Spain's Spanish), and a browser asking for Spanish of the Americas (es-MX, es-AR …)
  gets it, as does a United States browser's Spanish (es-US); a bare es, es-ES and es-GQ keep Spain's, which stays
  offered and choosable. Safety data sheets are named as Mexico's NOM-018-STPS-2015 names them (HDS). It was translated
  from a sourced glossary in nine parts, reviewed in six groups, made consistent and back-translated blind in two
  halves. The reviews turned 16 places where "should" had become "must" back into advice, and rewrote a garbled
  sign-up notice.
- **Brazilian Portuguese** (docs/translations/pt-BR.md): the app, the password emails and all five guides, live at `/pt-BR/…`,
  by the same process, after the owner read its sign-up notice and approved the standard one. Brazil now reads it, and
  a browser asking for pt-BR gets it; Portugal, Angola and Mozambique keep Portugal's Portuguese. The language picker
  lists both under "Latin America".
- **Swahili and Amharic** (docs/translations/sw.md, am.md; wave L2): the app, the password emails, all five guides and the
  reference pages (cone chart, list of materials, each material's page), live at `/sw/…` and `/am/…`, by the same
  process, with the safety text back-translated blind. Both carry the plain notice, as Irish and Maltese do: AI
  translates them less well than most, so the notice says so, points to the English, and a line of it stays on every
  page (the owner's decision for Swahili, 2026-11-01). Amharic is written in Ethiopic with its own punctuation, digits
  0–9, Gregorian dates and the 24-hour clock. Kenya, which already listed Swahili, now offers it; the language picker
  has an "Africa" group for both.
- **Afrikaans, Hausa, Yoruba, Zulu, Igbo, Somali and Quechua** (docs/translations/af.md, ha.md, yo.md, zu.md, ig.md,
  so.md, qu.md; waves L3 and L4): the app, the password emails, all five guides and the reference pages, live at `/af/…`,
  `/ha/…`, `/yo/…`, `/zu/…`, `/ig/…`, `/so/…` and `/qu/…`, by the same process, with the safety text back-translated
  blind. Afrikaans carries the standard notice; the other six the plain notice. Quechua is Southern Quechua
  (Cusco-Collao) in Peru's official alphabet, with Spanish loans for the glaze terms, and had the owner's extra
  review. South Africa, which already listed Afrikaans and Zulu, now offers them; the picker's "Africa" group lists
  the six and "Latin America" Quechua. Nigeria and Ecuador became regions on 2026-11-02 (above); Peru and Bolivia are
  not regions yet. The README counts 57 languages.
- **Mexico, Brazil, Argentina, Chile, South Africa, Kenya and Ghana as regions**, in English and the languages
  already offered: who to call, each read on an official page (Brazil's and Argentina's national poison lines, South
  Africa's Poisons Information Helpline with its own hours), the health ministries, each currency, and Orton cones
  in °C for Mexico, Brazil and South Africa. No silica limit or food rule is shown for them; all but Kenya and Ghana
  have since had shops listed (above). Brazilian Portuguese, Latin American Spanish, Quechua, Swahili,
  Amharic, Afrikaans, Hausa, Yoruba, Zulu, Igbo and Somali were known but not offered, ahead of their waves (all live
  since: above); the language picker has a "Latin America" group for the first three. Peru and Ethiopia wait for an
  emergency number confirmed on an official page; Colombia and Nigeria became regions on 2026-11-02 (above).
- **The cone chart, the list of standard materials and each material's page can be translated**, language by
  language (no language was switched on with it, and every language is since: above).
  A language in `REFERENCE_LANGUAGES` (lib/regions/languages.js, the `reference: true` flag) gets `/<code>/cones` and
  `/<code>/materials` prerendered, in the sitemap and with hreflang among those languages alone; the others keep the
  English with the notice, noindex and no hreflang. A material's page was drawn in the browser in every language but
  English and stayed English for search engines, until Part B prerendered it in every language (above). Its notes and
  hazards come from the translations the signed-in library already shows (`records/`), through a slim file made at
  each build (`scripts/material-i18n.mjs`, as the advice page has), and a note with no translation shows in English,
  marked `lang="en"`, instead of the page's notice. The cone charts' three notes, which carry the advice to set a
  witness cone, and the "Theoretical formula" label are new keys in `records/en.json` for the translation waves.
  `npm run check:i18n` wants `reference/` and `records/` complete in each language the pages are shown in.
- **Offline mode, stages 3 and 4: your records, and changes made offline** (docs/adr/0028-service-worker.md, amended
  2026-11-02 and 2026-11-03). An account (never a trial) can turn on "Keep my records on this device" on the account
  page, on each device, off by default. Its recipes, materials, additives, firing logs, notes, settings and prices are
  then kept in the browser's IndexedDB (`client/app/core/offline-records.ts`), fetched in full when it is turned on and
  at most once a day after, and shown from that copy only when the network fails, under a banner with the date it was
  saved. A change made with no network waits on the device (`client/app/core/outbox.ts`) and the page goes on at
  once, a new record with a temporary id; each such record says "Waiting to save", and the banner counts them. Once
  the network is back the changes are sent in order (on Chromium, Background Sync wakes the page), each with an
  `Idempotency-Key`, so one sent twice is made once (`server/models/idempotency.ts`), and a change or removal with
  `If-Match` and the version it was made from. Every record an account owns now has that version (`rev`), and every
  route that changes, removes or undoes one takes `If-Match`: a record that has moved on is answered 409
  `record-conflict` with the record as it is now, or 404 `record-gone`; without it the last write wins, as before, so
  tokens and assistants work as they did (the MCP update tools take a `rev` too). A note changed in both places keeps
  both texts; for any other record the person chooses (`client/app/core/outbox-conflict.dialog.ts`): Save mine as a
  copy (the default), Keep mine or Keep theirs, or Save as new or Discard my changes when it is gone. Signing out asks
  whether to keep the copy and the waiting changes on the device (Keep is the default) or delete them; another account
  signing in there never sees or sends them, and they come back when their account signs in again. The account page
  clears them (Clear offline data), sets how long they are kept while Glazecalc is not opened there (until deleted, by
  default, or 1 week to 1 year), and on an iPhone or iPad, outside the Home Screen app, says that Safari may remove
  them after 7 days without use. An account deleted elsewhere is offered an export of its copy before anything is
  cleared. The Trash, the shelf and the token pages say "Not available offline"; undo, sharing,
  firing links and import still need the network. In every language, with the privacy page's rows for the copy and
  the waiting changes.
- **Offline mode, stages 0 to 2** (docs/adr/0028-service-worker.md; the owner's choices, 2026-10-31). The app, the
  guides, the safety pages, the cone chart and the materials open with no network, on a phone that has opened the
  site before: Angular's service worker keeps the app and an offline page (`app-shell.html`, with one style nonce for
  each build), and the app keeps the messages and guides of the reader's language and English in Cache Storage
  (fetched in the background, once a day; any other language's is dropped; a language chosen with no network that is
  not saved says so and the page stays). Online nothing changes: every address is answered by the server, with its
  nonce and headers. The calculator works for a session already on the device (an account or a trial); the recipe
  page reads the standard materials and additives from a copy the build writes (`standard/materials.json`), so
  the worker never keeps a reply from `/api`; the sign-in, account, shared-recipe and connect pages are left to the
  network. A new version shows a banner (Reload, Not now), waits while a recipe has unsaved changes, and is the
  page's version at the next open if ignored. A menu button, "Install app", appears where Chrome or Edge offers
  it, and never a popup. `safety-worker.js` is the kill switch (`KILL_SWITCH` in `scripts/service-worker.mjs`,
  steps in `deploy/README.md`). Urdu text shows at once in the device's font while Nastaliq is on its way (a test
  holds the file back 3 s). The five new messages (`offline.*`), in English at first, are in every language. Records
  on the phone and offline editing came later (above).
- **Nepali and Sinhala** (docs/translations/ne.md, si.md): the app, the password emails and all five guides, live at `/ne/…`
  (Devanagari), written for Nepal, and `/si/…`, written for Sri Lanka, each with that country's law, poison lines and
  number grouping, and the standard notice (the owner's choice, 2026-10-30; Sinhala's plain notice is turned off, so
  no language of waves I2 to I4 has it). Nepali shows Devanagari digits by default, as CLDR has them (the owner kept
  it); Sinhala shows 0–9. Each was translated from a sourced glossary in nine parts, reviewed in six groups, made
  consistent across its files and back-translated blind in two halves (four differences fixed in Nepali, two in
  Sinhala). The reviews caught micrograms written as "thousands" of a gram, "caustic" written as "scratching", a
  peephole's plug written as an electrical one, "at the latest" read as "at least", "should" turned into "must", and
  a ZWJ typed into Sinhala's ‑ත්ය particle that drew a yansaya. The glossaries' "black specks" and "fumes and gas"
  rows, which added words the English does not have, are fixed. The home-safety guide keeps the blunt title "Don't
  poison your family" in both. With them every language Glazecalc knows is offered. Native reviewers are wanted (the
  Native check rows in each style sheet). The README counts 46 languages.
- **Punjabi and Odia** (docs/translations/pa.md, or.md): the app, the password emails and all five guides, live at `/pa/…`
  (Gurmukhi) and `/or/…`, written for India, with the standard notice (the owner's choice, 2026-10-30), under the same
  rules as India's other languages (the potters' loanword first, the Latin full stop and never the danda, 0–9 in the
  text; the page shows 0–9 by default, Gurmukhi or Odia digits only when chosen). Each was translated from a sourced
  glossary in nine parts, reviewed in six groups, made consistent across its files and back-translated blind (one
  difference fixed in Punjabi, five in Odia). The reviews caught a kiln that must "never fire on or near" a wood floor
  written as "near" only, cones read "two or three numbers lower" where the English says cooler, a "glowing" kiln
  written as a burning one, "avoid" turned into "do not", and 141 Odia endings stuck to Latin names in the records.
  The home-safety guide keeps the blunt title "Don't poison your family" in both (Punjabi's softened title is fixed
  in its style sheet). Native reviewers are wanted (the Native check rows in each style sheet). The README counts 44
  languages.
- **Telugu, Gujarati and Malayalam** (docs/translations/te.md, gu.md, ml.md): the app, the password emails and all five guides,
  live at `/te/…`, `/gu/…` and `/ml/…`, written for India, with the standard notice, under the same rules as Tamil,
  Marathi and Kannada (the potters' loanword first, the Latin full stop, 0–9 in the text; the page shows 0–9 by
  default in all three). Each was translated from a sourced glossary (308 to 332 rows), reviewed in six groups, made
  consistent across its files and back-translated blind (one difference fixed in Malayalam, three in Gujarati, one in
  Telugu). The reviews caught a clay body written as the human body, an "Emergency" in the word for India's 1975
  Emergency, "millionths of a gram" that read as millions, and glosses the English does not have ("in a laboratory",
  "and gases", PbO on metallic lead). The home-safety guide keeps the blunt title "Don't poison your family" in all
  three. Native reviewers are wanted (the Native check rows in each style sheet). The README counts 42 languages.
- **Groundwork for Telugu, Gujarati, Malayalam, Punjabi, Odia, Nepali and Sinhala** (India's waves I2 to I4; Telugu,
  Gujarati, Malayalam, Punjabi, Odia, Nepali and Sinhala live since: above): known to the language list, in their own names, with Punjabi, Odia and Sinhala to carry the plain
  notice, as Irish and Maltese do. India lists the five after Kannada, Nepal lists Nepali and Sri Lanka Sinhala, and
  their number and date formats (te-IN, gu-IN, ml-IN, pa-IN, or-IN) can be chosen in Settings. A Malayalam
  pseudo-locale, `/ml-XH/` (wide letters, long words), runs at phone width and at 320 px with the accessibility
  checks, and the Linux test image keeps the Noto fonts for Telugu, Gujarati, Malayalam, Gurmukhi, Oriya and Sinhala.
  The translations check takes Sinhala's ZWJ only in yansaya, rakaransaya and touching letters. Its long words found
  two layout faults, now fixed for every language: the hidden "Skip to content" link, when its text took two lines
  on a phone, hung over the logo, and the firing card's "A range" box could not wrap and made the recipe page
  scroll sideways.
- **Tamil, Marathi and Kannada** (docs/translations/ta.md, mr.md, kn.md): the app, the password emails and all five guides, live
  at `/ta/…`, `/mr/…` and `/kn/…`, written for India, with the standard notice. Each uses the studio potters' loanword
  first with the textbook term in brackets at its first use, ends sentences with the Latin full stop and writes 0–9;
  the page shows numbers as CLDR has them: Marathi in Devanagari digits, Tamil and Kannada in 0–9, Kannada grouped in
  threes (1,234,567) rather than India's lakhs (0–9 or the script's own digits where the reader chose them in
  Settings). Each was translated from sourced terminology, reviewed in six groups, made consistent across its files and
  back-translated blind (the safety guides and every warning: one difference fixed in Marathi, four in Tamil, one in
  Kannada). The reviews caught "soluble" written as "melting" in Kannada (more than 50 places, the lead frits' safety
  notes among them) and "turn off" written with the word that also means "choose". The warnings the English writes in
  capitals (CONTAINS LEAD, LEAD FRIT) start with "Caution:" instead. Native reviewers for Tamil and Marathi are still
  wanted (the Native check rows in each style sheet). The README counts 39 languages.
- **Paste-in reads the additions and base headings in Arabic, Hindi, Urdu, Bengali, Tamil, Marathi and Kannada**
  (`lib/recipe/paste.js`), in the words of each language's glossary and recipe labels. Headings are compared in NFKC,
  without Arabic vowel marks or tatweel, with Urdu and Arabic letter forms taken as one, so a heading typed on either
  keyboard matches.
- **Urdu and Bengali** (docs/translations/ur.md, bn.md): the app, the password emails and all five guides, live at `/ur/…`
  (right to left, in Nastaliq) and `/bn/…`, with the standard notice. Urdu is written for Pakistan: آپ, the potters'
  loanwords (گلیز, فرٹ), sentences ending with ۔, Urdu's own letters (ی ک ہ) and the digits 0–9, as Pakistan writes
  them. Bengali is written for Bangladesh, and West Bengal reads the same page: আপনি, পানি, sentences ending with the
  danda ।, and every figure on the page in Bengali digits, the text's as well as the formatted numbers (0–9 where the
  reader chose them in Settings). The owner chose each language's own word where the loanword collides with an
  everyday one: the kiln (بھٹی, চুল্লি), firing (پکائی, পোড়ানো; never the words for gunfire) and the cone (مخروط,
  শঙ্কু; never "who" or "which"), with "(Orton cone)" at its first use. Each was translated from sourced terminology,
  reviewed in six groups, made consistent across its files and back-translated blind (the safety guides and every
  warning: no difference in Urdu, one fixed in Bengali); a native potter's check of the terms the style sheets mark is
  still welcome. The translations check holds Urdu to ۔ and its own letters and Bengali to the danda (never its
  look-alike ৷), both in Unicode's composed form, and takes Bengali's ZWJ only in র‍্য (ra with ya-phala). The README
  counts 36 languages.
- **Sri Lanka and Nepal** as regions, in English (docs/south-asia-mena-plan.md, C3): who to call (1990 Suwa
  Seriya in Sri Lanka, 102 in Nepal, with the police and fire numbers from the ITU's list, said to be last
  updated in 2012), each health ministry and body for safety at work, firing by temperature, prices in rupees.
  No poison line, silica limit, food rule or shop was found for either, and the guides say so.
- **India by state**: three state poison centres after the national one (CMC Vellore, for all India; JSS
  Mysuru, for Karnataka; Karamsad, for the Charotar region of Gujarat), and, under the note that India has no
  national silica limit, the limits Andhra Pradesh's and Rajasthan's new rules set, marked as read only in
  others' copies and not confirmed; Rajasthan's respirable-dust limit is cut off in the copy read, and the
  guide says so.
- **ChatGPT's client metadata document, behind a setting** (docs/adr/0024-authorization-server.md,
  "Amended: ChatGPT's document, private_key_jwt, shared addresses"). ChatGPT names itself by an
  address whose document asks to sign its token requests (`private_key_jwt`) and also lists `none`; it
  was refused as "only public clients". `OAUTH_CIMD_AUTH`, off by default (off, nothing changes):
  `public` takes such a document as a public app and fetches nothing from its keys; `private_key_jwt`
  also takes signed token requests from an app whose document asks for them, with its public keys
  fetched only from its own site, under limits of their own (per asking address, per site and for
  everyone; an app with a working connection outside them, its last good keys used for up to a day
  if its site cannot be reached), kept at most 15 minutes, RSA of 2048 bits
  or more or EC P-256 only; assertions RS256, PS256 or ES256, `iss` and `sub` the client_id, at most
  5 minutes long, each used once
  even by two requests at once, `aud` the issuer (or for now the token endpoint, logged). Never for an
  app that registered itself. The browser tests run it with a stand-in app (`CIMD_TEST_BASE`, taken
  only with `NODE_ENV=test`; the server will not start with it and `NODE_ENV=production`). To try on
  staging first (docs/integrations/directories.md).
- **The teaching companion, phase 2** (docs/adr/0017-mcp-server.md; MCP server 1.3.0). Two public,
  read-only tools: `vary_material` (what one material does across a range, such as whiting 0 to 20 in
  2 to 11 tiles, put on top of a base recipe or in place of another of its materials, with each tile's
  unity formula, expansion, cautions and cone fit, and a trend of what moves) and `compare_recipes`
  (two recipes side by side: chemistry, oxide-by-oxide differences, which materials are in one or both;
  the same comparison `blend_recipes` makes with two steps). Recipe answers to assistants
  (`analyze_recipe`, `check_limits`, the tiles) now say where the recipe sits on the Stull chart (`stull`:
  silica, alumina, region, crazed); the chart itself is not shown in the assistant yet. A new prompt,
  `what_does_this_material_do`, and `glaze_course_lesson` now uses the new tools and offers to save what
  was made, through the existing write tools and the Confirm changes setting. The companion guide to
  John Britt's free glaze course (English only) has exercises for the new tools, names his publisher as
  Union Square & Co. (first published by Lark Books) and links the two books' publisher pages; his videos
  are still only linked by his titles, never embedded or retold. Its count of 52 videos was last read on
  2026-10-19.
- **Dictate your studio notes** (docs/adr/0027-dictation-skill.md). An Agent Skill, `glazecalc-dictation`,
  that a potter installs in their own AI app (Claude, Claude Code, ChatGPT where skills are offered): they talk
  or type as they work, and the assistant turns it into recipes, firing logs, test tile results and notes,
  reads each one back, and saves it through Glazecalc only after a clear yes, never inventing an amount and
  never calling a change saved while it waits for approval. The skill is in `skills/glazecalc-dictation/`,
  served as a ZIP at `/downloads/glazecalc-dictation.zip` (packed at build time by `scripts/build-skills.mjs`)
  and linked from `/assistants` with how to install it (in English at first, now in every language). For
  assistants without skills, the MCP server has it as the prompt `dictation` and the resource
  `glazecalc://skills/glazecalc-dictation`. Three new MCP write tools, through the same permission, limits and
  confirm-changes step as the others: `create_firing_log`, `add_firing_rows` (at most 500 rows, the log kept
  as it was) and `link_firing` (a recipe's link to a firing log, with its result of at most 500 characters,
  cone and atmosphere, by the recipe routes' own code); `add_notebook_entry` takes `about`, a recipe, material
  or firing log the note is about. The firing log's columns now live in `lib/cones/firing-fields.js`, shared by
  the Firing page and the server. The skill goes in the ChatGPT directory package
  (docs/integrations/directories.md). The course prompt `glaze_course_lesson` may save with them too: a
  firing log of the test firing, a recipe's result in it, or a note `about` a recipe or firing log, each
  read back first and saved only on a yes.
- **Arabic and Hindi** (docs/translations/ar.md, hi.md): the app, the password emails and all five guides, live at
  `/ar/…` (right to left) and `/hi/…`. Arabic is Modern Standard Arabic for the Arab countries, its terms chosen from Arabic
  ceramics sources (Egyptian, Iraqi, Sudanese and Libyan university papers, suppliers, Oman's GHS guide), with all six
  plural forms and impersonal instructions; Hindi uses आप, the potters' loanwords with the formal term in brackets, and
  the Latin full stop (the owner's choice). Each was translated, reviewed in six groups, made consistent across its files
  and back-translated blind (the safety guides and every warning); a native potter's check of the terms marked in the
  style sheets is still welcome. The README counts 34 languages.
- **Groundwork for India's regional languages** (wave I1: Tamil, Marathi, Kannada, live since: above). `ta`, `mr` and
  `kn` are known to the language list, the pickers' groups, India's region and the first render's country; their fonts
  (Nirmala UI, Noto, Sangam MN: none served) and line heights are in `client/styles.scss`, with the Odia and Sinhala
  entries ready for the later waves; the Linux test image keeps the Tamil and Kannada Noto fonts. Two pseudo-locales,
  `/ta-XF/` (Tamil) and `/kn-XG/` (Kannada), made from one table of letters per script like `/hi-XE/`, are laid out at
  phone width in the browser tests. The i18n check reads each Indian language's script, requires Unicode form NFC and no
  stray ZWJ or ZWNJ, keeps their 12-hour times (रात 8 बजे) from passing as numbers, and asks for an `=1` form where a
  language's `one` takes 0 as well as 1 (it found the Hindi and French messages fixed under Fixed below). Style-sheet skeletons
  for the glossary research: docs/translations/ta.md, mr.md, kn.md; wave.js has their entries.
- **Target & Solve** (docs/adr/0026-target-and-solve.md). A new page, Solve for a target (`/solve`,
  linked from the recipe page and from Match with what I have): type a unity formula or an oxide
  analysis, or paste one from another app, and get a recipe in percent from the materials you have
  on hand (or any you choose), with how near each oxide comes (close, off or far, and the whole
  close, fair or poor), what each material does, the cautions the recipe page gives, the limits
  panel and the hazards. "Open as a new recipe" puts it on the recipe page, not saved yet. It runs
  on the same engine as Match with what I have (`solveTarget` in `lib/recipe/solve.js`). The MCP
  server has it as `solve_target`, a public tool: the materials by name, or `onHand` for a caller
  that may read the shelf. In English at first, now in every language.
- **A public page for each standard material, a list of them, and a cone chart** (docs/seo-plan.md,
  item 17), the pages potters search for. `/materials/<name>` (for example
  `/materials/ferro-frit-3134`) says what the library says of one of its 182 standard materials and
  nothing more: its kind, formula, other names, maker, where it is sold, similar materials (linked where
  they have a page), notes, source and status; its oxide analysis and the unity contribution Glazecalc works
  out from it (the same code the recipe page uses), with its equivalent weight, fired weight and loss on
  ignition; and its hazards as the record gives them, with links to the two safety guides, and a link to the
  recipe calculator. `/materials` lists them by kind. `/cones` shows Orton's cones 022 to 15 (the older
  chart Glazecalc checks by, with its heating rate and source), Orton's own current figures by cone kind
  and heating rate, and the SK cones to 20 with their nominal JIS temperatures, in °C and °F, the reader's
  cones and scale first; the firing guide, the guides list and the safety guides link to them. The addresses are
  apart from the signed-in `/material` page of your own materials. Each is prerendered, in the sitemap, with
  its own title, description, canonical address and structured data (a web page with its trail), is
  readable with JavaScript off, and has no sideways scroll at 320 px. In English at first: they were in
  `ENGLISH_ONLY_PAGES`, so other languages' addresses showed the English with a notice and were not indexed, and
  only the English was in the sitemap. Their words, in `client/public/i18n/reference/`, are in every language since,
  and every language's pages are prerendered and indexed (above).
- **Higher cones, for porcelain** (docs/adr/0021-recipe-firing.md, amended
  2026-10-20). Orton cones have a temperature to cone 15 (1431 °C, Orton's older chart for large
  cones at 150 °C an hour, the only Orton figure above 14 we found); cones 16 to 42 are taken
  everywhere and shown with no figure, as Orton publishes none. The picker adds cone 21 and the
  half cones 13½, 14½ and 15½. Orton's own current figures (self-supporting cones at 15, 60 and
  150 °C an hour, large cones at 60 and 150, cone 022 to 14, from its 2016 chart and site) are
  kept beside them, with their source and the date read. A new limits band, "Very high fire,
  cone 12 and up" (1320 °C and hotter, SK 14 up): the published limits stop at cone 10, so no
  set's figures are checked there and the panel says why; the other checks still run. The band
  can be chosen by hand. The firing guide's cone chart goes to cone 14 and says what Orton
  publishes past it. In English at first, now in every language.
- **A Digits setting, and digits that follow each country** (docs/i18n-plan.md, Digits; groundwork for
  the Indian subcontinent and the Arabic-speaking countries). Settings offers digits as usual where you
  are (the default), Western digits 0–9, or the language's own digits where it has them, each with a
  sample number. As usual follows CLDR for each country: Arabic-Indic for Arabic in Egypt, Iraq, Jordan
  and the Gulf but the UAE; 0–9 in the UAE and the Maghreb, and for Hindi, Tamil, Sinhala and Urdu in
  Pakistan; Bengali's own in Bangladesh; Devanagari for Marathi and Nepali. The format locale always
  names its digits and calendar (`ar-EG-u-ca-gregory-nu-arab`), so no browser's own data decides
  them and the prerendered page and the browser agree. The number and date formats add those of India
  (Hindi, English), Pakistan (Urdu, English), Bangladesh (Bengali), Egypt, the UAE, Morocco, Algeria,
  Iraq and Jordan (Arabic), Morocco and Algeria (French), Sri Lanka (Sinhala, Tamil) and Nepal (Nepali). Typed
  numbers may now use Indian digit groups (1,00,000 and 12,34,567.5), the Arabic percent sign (٪) and a
  percent sign before or after (5 %, %5), and may carry the marks `Intl` writes to keep a number's
  direction in Arabic text. The translations check reads all of these and asks translations to write
  0–9. Arabic pages are written for Egypt, Hindi and Tamil for India, Urdu for Pakistan and Bengali
  for Bangladesh, now that those are regions (below); nothing a language live then showed changed. Kept
  with the account (or trial) like the other settings. In English at first, now in every language.
- **Groundwork for Arabic and Hindi** (both live since: above): Hindi joins Arabic as a known language (its pages exist,
  unindexed), both with the standard notice, and the translation prompts know them: Modern Standard Arabic for every
  Arab country, right to left, with six plural forms, and Hindi with आप and the potters' loanwords. Arabic's style
  sheet and glossary (331 rows) are in `docs/translations/ar.md`, from an Egyptian supplier, an Iraqi glaze paper,
  Algeria's Arabic Journal officiel and the Microsoft Arabic style guide, with the rows for a native potter marked.
- **Ready for Arabic, Urdu, Hindi and Bengali** (docs/i18n-plan.md, "Right to left, as built"; all four
  live since: above). Two pseudo-locales test it on every page: `/ar-XD/` writes each
  message in Arabic letters, right to left, with all six of Arabic's plural forms and Arabic-Indic
  digits, so the browser's own bidirectional rules run as they will for Arabic; `/hi-XE/` writes
  them in Devanagari, stacked and marked above and below. On a right-to-left page, values with
  Latin units read left to right as a whole ("1240 °C", not "C° 1240"), names of recipes,
  materials, notes and apps are kept apart from the text around them, arrows point the way the
  text reads, emails, codes, links and numbers are typed left to right, and a guide's web
  addresses and formulas stay left to right. Bootstrap's sides are mirrored for the parts the app
  uses (1.7 kB of stylesheet), the Stull chart stays left to right, and the blends grid mirrors
  with its corners named where they are drawn. Fonts: the system's own for Arabic (Segoe UI, Noto
  Naskh Arabic, Geeza Pro), Hindi and Bengali (Nirmala UI, Kohinoor, Noto Sans), in taller lines,
  never spaced out or slanted; Urdu's Nastaliq is served with the app (Noto Nastaliq Urdu, OFL, cut
  to Urdu's letters, 193 kB) and fetched by Urdu pages only. Emails in a right-to-left language
  start each line with a right-to-left mark. The Linux browser tests' image adds four of Noto's
  fonts (Naskh Arabic, Sans Arabic, Sans Devanagari, Sans Bengali). Its new text, in English at first, is in every
  language.

- **Confirm before changes** (docs/adr/0025-confirm-before-changes.md). On Connected apps, an
  account can choose that changes from assistants, apps and access tokens wait for its approval:
  never (the default), only removals, or every change. It holds back an assistant that misbehaves
  or was led astray by what it read; a token's holder is trusted as the person chose. A waiting
  change has its own page, `/confirm/<id>`, the only place it is approved: signed in, on the
  website. The page shows each field the change sets as it is now and would be (long text cut
  short, with "Show all"); for a removal, what the record was called before this app changed it
  and how long ago; an app that registered itself marked "self-described"; every other change
  waiting from the same app, with "Approve all" and "Decline all" covering exactly those shown;
  and, once decided, what came of it. No token can approve one, and it is made once, after the
  token, its permission and the record are checked again. An assistant whose client supports URL
  elicitation (MCP 2026-07-28) is asked to open the page; any other, including one that offers
  only a form of its own, is told to ask the person to approve it at the link, and a retry never
  makes the change itself. A script on the REST routes gets `202` with the change's id and link,
  and asks `GET /api/pending-changes/:id` for what came of it. Every route a token can change
  records through asks, the recipe's firing links included (taking one off is a removal); a test
  checks every such route and every write tool. At most 5 changes wait from one token or app and
  20 per account; asking counts against the limits on changes; revoking a token or app ends its
  waiting changes; a confirmed removal counts once against its token's removals. A personal token
  can be made with "Changes from this token need no confirmation". Asking less sends the owner an
  email; a change waits 30 minutes at most, and what it would do is removed once it is decided.
  `get_my_settings` shows the choice. In English at first, now in every language; the email is in English in the 25
  languages added from Arabic on, which have only the password emails.
- **The consent page for AI apps, and a notice for each connection** (docs/adr/0024-authorization-server.md).
  An app such as Claude or ChatGPT that asks to connect sends the person to `/connect/<id>`, after
  signing in if needed (the sign-in page now takes `?next=`, this site's pages only). It shows the
  app's name, marked "self-described" when the app registered itself; its checked address; where
  the answer goes, with a warning when that is the person's own computer, an app's own link scheme
  (shown whole: `evilapp://claude.ai/cb` is not claude.ai), or another host than the app's; what
  it can read; and "Also let it change my records", never ticked for the person. Trials and
  unconfirmed emails are told why they cannot connect. Each new connection emails the account,
  naming the app, its host and whether it can change records, with a link to Connected apps,
  which now marks self-described apps. The `/assistants` page explains the two ways to connect.
  The consent API reports a redirect's host for http and https only. In English at first, now in every
  language; the notice email is in English in the 25 languages added from Arabic on, which have only the
  password emails.
- **The shelf over REST, with one Undo.** A token that can change records may add or remove one
  material at a time (`POST /api/shelf/add` and `/remove`, by `key` or `name`) and put back the
  shelf as it was before the last change (`POST /api/shelf/undo`, one step); `GET /api/shelf`
  takes a token that can read the shelf. The website's own changes, and an assistant's
  `add_to_shelf` and `remove_from_shelf`, keep the earlier list for that Undo too; a new MCP tool,
  `undo_shelf_change`, puts it back. A token's shelf changes are written to the activity log, and
  the earlier list goes with the account's export and deletion. The website has no Undo button
  for it yet. In English at first, now in every language.
- **Blend tiles for assistants and a chemistry table on the Blends page.** A new public MCP tool,
  `blend_recipes`, works out the tiles of a line blend between two recipes (2 to 11 steps) or a
  triaxial blend between three (2 to 6 rows): each tile's shares, its recipe in percent, its key
  unity formula figures, silica to alumina, expansion, the names of its limit cautions and, with a
  firing, its cone fit. With two recipes and two steps it compares them oxide by oxide. It says it
  is a calculation, not a test result. On the Blends page, a closed "Chemistry per tile" table
  shows silica to alumina, boron, expansion, the number of cautions and, when a recipe has a
  firing, the cone fit. The comparison of two unity formulas moved to `lib/recipe/compare.js`, so
  the app and the server share it. In English at first, now in every language.
- **An OAuth authorization server for AI assistants** (docs/adr/0024-authorization-server.md), the
  server side: apps such as Claude and ChatGPT will connect to a person's records by asking on the
  website, once the consent page ships. oidc-provider 9.12.2 under `/oauth/`, with its metadata at
  `/.well-known/oauth-authorization-server`; the code flow with PKCE (S256) only, refresh tokens
  that rotate (a second use ends the connection), `iss` in every answer, and tokens for the MCP
  endpoint alone, opaque and for an hour. Apps name themselves by an https address (CIMD, fetched
  only from the public internet, under limits) or register themselves (limited, and gone after 7
  days unused). A connection reads; it may change records only when the app asks and the person
  ticks it, and an app that may only read is asked to step up (403 `insufficient_scope`). Each
  connection is a row beside the access tokens: read-only ones last 60 days from their last use,
  ones that change records 90 days; revoking one, a password reset or "Sign out everywhere" stops
  all its tokens at once. The consent API is `/api/connect/:uid`; the page, the notice email and the
  privacy notice follow.
- **Connected apps** (`/account/apps`, docs/integrations-plan.md items 3 and 27): one page lists
  the account's access tokens and OAuth connections with what each may do (read only, or read and
  change), when it was made and last used, when it stops working, and how many records it made,
  changed, moved to the Trash, put back or undid in the last 90 days. A row opens out to show its
  recent activity (50 lines a page) and the Trash entries it moved, each with Put back, and Put all
  back, which skips any record whose place is already taken. Revoke and Revoke all ask for a
  confirming click; Revoke uses the same revoking as the account page. Making a token stays on the
  account page, whose list of tokens moved here and left a link. `GET /api/connections`,
  `GET /api/connections/:id/activity`, `GET /api/connections/:id/trash`,
  `POST /api/connections/:id/restore-all`, `DELETE /api/connections/:id` and `DELETE
/api/connections`: the web session only, every query the account's own. A Trash entry now
  records which token moved it (`tokenId`, from the REST routes and the `move_to_trash` tool);
  older entries are matched through the activity log. The privacy notice says the activity also
  shows on Connected apps. In English at first, now in every language.
- **A companion to John Britt's free glaze course** (/guides/learn-with-john-britt): a sixth
  guide, in English only, with one section for each of 12 units of his free online Glaze Course on
  YouTube. Each unit links his videos by the titles he gave them (never copied, retold or
  embedded), credits him, his site and his two glaze books, says Glazecalc is not connected with
  him, and adds the Glazecalc guide sections to read and one to three exercises on the recipe page,
  Blends, the specific gravity calculator, firing logs and the MCP tools; the lab units send the
  reader to the safe mixing guide first. Every language shows the English with the "not
  translated" notice; search engines get the English address only (canonical, noindex on the other
  languages' copies, no hreflang, the English alone in the sitemap), and the translation checks
  expect no copies (`ENGLISH_ONLY_PAGES` in lib/pages.js). The MCP prompt `glaze_course_lesson`
  (unit completed from the units' names; recipe, cone and language optional) reads the units from
  the same guide (server/mcp/course.ts) and attaches the unit and its guide sections.
  `node scripts/live-check.mjs --videos` checks by hand that the videos are still on YouTube.
- **Chemistry against the stated cone** (docs/adr/0022-chemistry-against-the-stated-cone.md): one
  line at the top of the recipe page's limits panel says whether the glaze's chemistry fits its
  firing, the recipe's stated cone or the band chosen in the panel. It gives a note only when boron
  (against Matt Katz's rule, _Ceramics Monthly_ 2012) and silica or alumina (against Hesselberth &
  Roy's cone 6 and 10 figures, or the UK limits at low fire) agree that the glaze looks like
  another firing, whatever limit set is chosen; a range across bands is told which end it looks
  closer to; cone 6 against cone 10 is worded softest, since chemistry tells them apart only
  roughly. It says when it can't judge (lead, lithium, much soda and potash or zinc, raku, salt,
  soda, wood and pit firings, ash, cones 01 to 3, SK cones with no measured temperature), never
  calls a glaze a pass, and every note shows its sources and says it is a guide, not a test. Also
  `coneFit` in the MCP tools `get_recipe` and `check_limits` (with a firing); not on print or
  shared pages. Katz's rule now starts from his own 1305 °C for cone 10 (was 1300 °C), so the "too
  little boron" check and replacing lead ask for 0.01 more boron. In English at first, now in every language.
- **Sign in with Microsoft** (docs/adr/0023-microsoft-sign-in.md), beside Google and GitHub, for
  personal and work or school accounts, with Microsoft's own button. Accounts are found by the
  Microsoft tenant and the account's id, never by email: Microsoft's email is not taken on trust,
  so a new account made with it confirms its address with the emailed link, as after signing up,
  and an email another Glazecalc account has is refused, to be linked from the account page once
  signed in. Confirming a change on an account without a password asks Microsoft for the password
  again. Off until its settings exist (deploy/README.md); the privacy notice names Microsoft. The
  provider messages and texts that now name Microsoft, in English at first, are in every language.
- **Access tokens that can change records.** On the account page a token can now be made to
  "Read only" or to "Read and change" (still confirmed with the password and, with two-step
  sign-in on, a second step); one that can change records lasts at most 90 days, and the notice
  email and the token list say what each can do. With it, scripts can create, change, undo and
  move to the Trash every kind of record through the same routes as the website, and AI
  assistants get eight MCP tools: `create_recipe` (Glazecalc works out the unity formula),
  `update_recipe`, `add_notebook_entry`, `add_my_material`, `update_my_material`, `add_to_shelf`,
  `remove_from_shelf` and `move_to_trash` (the Trash only, never deleted). A read-only token is
  refused by them and changes nothing. Every change keeps the record as it was, so it can be
  undone, and is written to the activity log. Safeguards: changes with tokens are limited to 60 a
  minute and 5,000 a day per account (apart from reads), each token still moves at most 100
  records an hour to the Trash, and an account keeps at most 20,000 earlier versions (the oldest
  go first, never the one from before a token's changes). The "Use Glazecalc from your AI
  assistant" page says how to use such a token safely. In English at first, now in every language; the
  notice email is in English in the 25 languages added from Arabic on, which have only the password emails.

- **Terms of use** at `/terms`, linked from every page's footer: Glazecalc is free for your own
  glazes, records and learning, as a hobby, for teaching or in business; the code stays under the
  MIT License, and the terms are for the site. They ask users not to break the shared server
  (no attacks, floods, scraping, getting round limits, spare accounts or unwanted email), welcome
  scripts and AI assistants with an access token, say the site may refuse requests or close an
  account that puts it at risk, and that it is provided as is. In English at first; the next
  translation round brought the other languages.

- **A recipe states its firing** (docs/adr/0021-recipe-firing.md): under the notes, the cone as you give it in Orton, SK
  or a temperature (stored as entered, never converted), or a claimed range with a tick for each cone you have actually
  fired it to (the tested cone shows first); Orton 022 to 13, half cones and 14 to 42; atmosphere (oxidation, reduction,
  neutral) and process (wood, soda, salt, raku, pit); for a temperature, the rate over the last hour and the hold; a
  schedule note and a witness cone. Conversions into your own scale are shown beside it, marked approximate, using
  Kyoto's measured SK bends only (SK 8 and 10 as temperatures; other SK cones show no temperature, never the JIS
  figures); SK and Orton are matched by Kyoto's same-kiln table (see Changed). The limits panel takes its band from the firing and shows both
  bands side by side for a range across them (cone 6–10); the band picker still overrides. A **food surface** flag brings
  a note that food safety depends on firing to the tested cone (test a range at its low end). **Firing logs** link to
  recipes both ways, each with a result note, and can fill in the tested cones. **Duplicate for another cone**, cone and
  atmosphere filters on the saved recipes, the firing on the mix ticket, print and shared page (the author's scale first),
  paste-in reading "Cone 6 ox", "^6", "SK8" (SK 6a's chart number), "1240°C", "6½", "cone 4,5" (cones 4 and 5) or
  "ox/red" (a firing line never splits a recipe, and a title such as "Red" or "Salt" is not read as a firing), Glazy's
  Cone and Atmospheres in the recipes CSV (Orton cones marked Δ, so a spreadsheet keeps "06"), and the firing in the MCP
  tools (`get_recipe`; `list_recipes` by cone, across scales by measured equivalents, and by atmosphere). Firing log
  links change one at a time, so two open pages never undo each other's; a log in the Trash is hidden and comes back
  with it. A shared recipe shows the firing's schedule note only with the notes. Existing recipes show the firing as
  not stated.
- **Results by cone** on the recipe page (docs/adr/0021-recipe-firing.md): a card for each cone and atmosphere a glaze
  was fired at (cone 6 oxidation and cone 6 reduction are two cards), with the cone's approximate temperature, its
  limits band and how many limit cautions the glaze has there, your summary of how it came out, and the firing logs
  fired there with their result notes. A linked log is placed at its cone and atmosphere when it names just one within
  the stated firing (its Atmosphere column read for "ox", "reduction", "red" or "neutral"); otherwise you place it from
  its card. A summary outside a firing stated later is kept and marked outside. The summaries are printed, shown on a
  shared page only with the notes (never the logs), carried by versions, Undo, the Trash and the export, given by the
  MCP `get_recipe` (`coneResults`, and each firing's `cone` and `atmosphere`), and left behind by Save as copy and
  Duplicate for another cone.
- **Analysis, limits and a Stull chart on the recipe page**, under the recipe, as you type: each
  oxide's moles, mole % and fired weight %, the loss on ignition and the calculated thermal
  expansion (an estimate, with the coefficients named); the unity formula against a limit set,
  Hesselberth & Roy's stable glaze limits by default (cone 6 and cone 10, their "Recommended Stable
  Glaze 'Limits'" table of September 2000, linked to their book on Google Books) or Glazecalc's own, chosen there and kept with your settings, shown as
  guidelines rather than pass or fail and not applied at low fire; and Stull's chart (1912) of
  silica against alumina with the glaze's point, Stull's regions and the set's ranges, described
  in words too. A recipe keeps the firing it is for. The recipe help explains them.
- **Recipe numbers, after review.** Choosing the firing "not chosen" on a saved recipe is now kept;
  the limits table and the swap checks agree at a limit (a maximum is reached at its figure, and a
  thin glaze uses the thin boron figure); the SG calculator's sentences follow a language switch and
  are announced to a screen reader once typing pauses; a glaze with less alumina than Stull's lowest
  region is "unclassified", not bright; the note for oxides a set has no range for is short (Glazecalc's
  own set says what it checks, Hesselberth & Roy's names oxides present in a meaningful amount); a
  lead replacement for a cone sets the recipe's firing when it has none; and a limit set that cannot
  be saved goes back to the one before, in the table and in the note under the suggestions.
- **Specific gravity and water** on the recipe page, by Brongniart's formula: what a bucket of
  glaze holds, the water to add (or pour off) to reach the SG you want, and the water for a new
  batch, with densities as SG, Baumé or pint weight as Settings say, volumes in litres or US or
  imperial gallons, and weights in kilograms or pounds and ounces.
- **A target SG kept with the recipe.** The SG calculator can save the SG you want as the recipe's
  `sgTarget` (1 to 2.5, kept, versioned and exported with the recipe, and cleared with one click),
  for the mix ticket to read.
- **Credits.** The Stull chart's regions are credited on the About page and in
  `THIRD-PARTY-NOTICES.md`, with Derek Au's MIT notice as the licence asks.
- **Cost per batch.** The recipe page gives a price box for each material and additive (per kg, or
  per lb with weights in pounds) and shows what a batch of the size entered costs, and the cost per
  kg or lb of dry glaze. A material with no price is named, never guessed. Prices are kept with the
  account, in one currency chosen in Settings (the region's until then; never converted), private
  to it: they are in Download my data, go when the account is deleted, and join the account from a
  trial in the same currency. Shared code in `lib/recipe/cost.js`.
- **Hazards and a safety line** on the recipe page and on the print: each hazard statement the
  recipe's materials and additives carry (the standard library's, from suppliers' safety data
  sheets, as listed in the library), once, with the materials it is for; those with none named; and
  links to the safety guides.
- **A mix ticket** in the batch-list print: a batch number (typed, or a line to write it on), the
  date, the recipe's target SG with a line for the reading when the recipe has one, and lines for
  who weighed and mixed it and who checked it, with the hazards.
- **Batch cost on the print**, optionally: a "Show the batch cost" tick on the print page, off each time, so a
  mix ticket handed to someone shows no prices unless chosen. It gives the cost of the batch size
  printed and the cost per kg or lb, names materials with no price, and fetches no prices unless
  ticked.
- **Paste in recipes** (`/import`, linked from the recipe page). Paste recipes copied from a website
  (Glazy, Digitalfire), a spreadsheet (tab, semicolon or comma columns, CSV quotes) or notes: each
  line is read as a material and its amount, before or after the name, in percent, parts, grams,
  kilograms, pounds or ounces, with decimal commas as the reader's settings write them. Colorants
  marked "+" or under a heading such as "Additions" (in many languages) are additions; titles,
  firing notes, totals and column headings are told apart; several recipes in one paste are split
  at their titles or a line of dashes. Each line shows the material it was taken for (by name,
  another name, or a best guess to check), or asks for a choice where several are close or none is
  found; any line can take another material or amount, or be left out. Nothing is saved until
  Save, and a trial's or an account's limit stops the saving where the server says so. The reading
  and matching are pure functions in `lib/recipe/paste.js`.
  A generic word ("Kaolin", "Ball clay", "Feldspar", "Frit", "Zircopax" and other makers' names for
  zircon) is never matched to one product: the library's products of that kind are offered as a
  choice, most common first, from the table in `lib/recipe/generic-names.js`. A name or alias the
  library has exactly (such as "Silica" or "Whiting") still wins.
- **Home cards for Paste in recipes and Blends for test tiles**, beside the other sections.
- **Blends for test tiles** (`/blends`, from the recipe page and each saved recipe's More). A line
  blend between two saved recipes, a biaxial blend between four or a triaxial blend between three,
  up to 21 tiles in a line, 8 by 8 or 11 rows: the tiles drawn as they are laid out and numbered,
  a list of what to weigh for each tile for a chosen test batch, to print, and the tiles chosen
  saved as recipes in percent. The tiles and their recipes come from `lib/recipe/blends.js`.
- **Share a recipe by link** ([ADR 0020](docs/adr/0020-share-links.md)). Share, under a saved
  recipe's More, makes a read-only link that anyone can open without an account: the recipe as it
  is now, its unity formula and the working, in the viewer's language. The link is 256 random bits
  after `#` (so no log or Referer holds it), shown once and stored only as a hash; a new link
  replaces it, Stop sharing ends it, and moving the recipe to the Trash ends it too. It never shows
  the owner's email or account, ids, material notes or prices, and the recipe's notes only when
  the owner ticks them. Shared pages are never indexed and are rate-limited. Trials cannot share.
  The privacy page, the data download and account deletion include share links.
  The account page lists every recipe the account shares (a link to the recipe, since when, whether
  its notes show) with Stop sharing for each; it never shows a link again. Links do not expire.
  The privacy page's line on print choices now names the worksheet too.
  A password reset and Sign out everywhere stop every share link of the account (the reset's
  notice email says so); a password change keeps them. Restoring a recipe from the Trash never
  shares it again, and a link made as its recipe is trashed is taken back. An additive that
  borrows a chemistry no longer sends the names of the owner's own materials. A shared recipe's
  429 replies carry the no-index headers too.
- **Show the working:** how the unity (Seger) formula comes from a recipe, step by step (grams,
  each material's oxides and their moles, the totals, the fluxes added up, each oxide divided by
  them), with the recipe's own numbers and the same answer as the recipe page. From the unity
  formula's panel, as a third kind of print (a worksheet), and on a shared recipe.
- **Sign in with Google or GitHub** ([ADR 0015](docs/adr/0015-provider-sign-in.md), integrations
  plan Phase 1), on the sign-in and sign-up pages, wherever the owner has set a provider up (off
  until then). An account is found by the provider's own id for the person, never by email. A new
  account is made only from an email the provider has verified, with no password until one is set
  through "Forgot password". When an account already has that email, nothing is joined until the
  person signs in to it once, the usual way, and then only if its own email is confirmed, so an
  account made in someone else's name can never take over their Google or GitHub. Two-step
  sign-in still asks for its second step after the provider. The account page lists Google and
  GitHub, and links or unlinks each after the password (and a second step when it is on), with a
  notice email; the last way into an account is never removed. Linking or unlinking signs the account
  out on its other devices, and keeps this one signed in. A password reset by email unlinks every
  provider (someone who got in may have linked their own), and its notice says they can be linked
  again from the account page; changing the password while signed in keeps them. An account made with a provider, which has no password,
  confirms changing its email, deleting itself, two-step sign-in and linking or unlinking by
  signing in again with one of its providers (Google is asked to sign the person in again, and
  its answer must say it did; GitHub offers no way to ask): that sign-in counts only for the same account, in the
  same sign-in session on the same browser, for one change within 5 minutes, and a second step still follows when
  two-step sign-in is on. Nothing but the provider's id is
  kept: no name, picture or provider token. A trial on the browser comes along into the account.
  The export lists the linked providers, and the privacy notice and the record of processing say
  what is kept. The provider's one-time code and state stay out of nginx's access log and the
  app's error log (`enable-https.sh` is run again for the nginx part, deploy/README.md). Its text, in English at first,
  is in every language; its emails are in English in the 25 languages added from Arabic on, which have only the
  password emails.
- **Access tokens** ([integrations plan](docs/integrations-plan.md), Phase 3): the account page's
  new "Access tokens" section makes a token for your own AI assistant or script, which can read
  your recipes, materials, notebook and firing logs but change nothing. Making one asks for the
  password, and the second step when two-step sign-in is on, and only once the account's email is
  confirmed (the section asks for that first, and sends the link again); the token is shown once, to copy.
  Each stops working after 7, 30, 90 or 365 days (30 unless chosen), up to 10 at once, and can be
  revoked one by one or all together. An email says when one is made and, 7 days ahead, when one
  is about to stop working. After a password change the page lists the tokens still working,
  with "Revoke all". Trials cannot make tokens. In English at first, now in every language; its emails are in
  English in the 25 languages added from Arabic on, which have only the password emails.
- **Glazecalc's tools for AI assistants** ([ADR 0017](docs/adr/0017-mcp-server.md)): `POST /mcp`
  serves the Model Context Protocol, for Claude Code, VS Code, Cursor, Gemini CLI and others. With
  no account: search the library, a material's data, a recipe's unity formula, the limit checks,
  substitutes for old materials, a recipe remade from given materials, and cones and
  temperatures, with cautions in the language asked for. With an access token: your own recipes,
  materials, shelf, notebook, firing logs and settings, and Match with what I have on your shelf.
  `search_guides` finds what the guides say, in the language asked for (English where it has
  nothing), with addresses to cite; the guides, materials and cone charts are also resources, and
  four ready-made prompts diagnose a glaze fault, make a recipe lead-free, replace discontinued
  materials or explain a recipe. Limited to 60 requests a minute and 2,000 a day per address (120
  and 5,000 per account with a token) and 10 substitutions or matches a minute; the privacy page
  says so. CI checks the endpoint with the official MCP conformance suite and the MCP Inspector
  (`npm run test:mcp`), and `server.json` lists it in the MCP Registry as
  `com.glazecalcapp/glazecalc` once the owner publishes it. A new page, "Use Glazecalc from your AI assistant"
  (`/assistants`, in English at first, now in every language), shows how to add it.
- **The Trash and Undo.** Removing a recipe, material, note or other record moves it to the Trash,
  where it waits 30 days; the removal notice has Undo, and the Trash page puts records back, deletes
  them for good or empties the Trash. Each saved change keeps the version before it (the last 20,
  for 90 days), and the recipe page's "Saved" notice offers Undo.
- **Foundations for access tokens** ([integrations plan](docs/integrations-plan.md), Phase 0):
  one table for personal tokens and OAuth grants (hashed, always expiring), a shared check,
  `data:read` and `data:write` scopes with default deny (only the record routes take a token), an
  activity log of what tokens do (90 days, titles only), and revocation of every token by a
  password reset or "Sign out everywhere".
- **A full Content-Security-Policy from nginx** (`default-src 'self'`), on top of the app's
  header and the build's `<meta>` policy; the e2e check loads every page under all three.
- **Groundwork for Indonesian, Vietnamese and Thai** (all three live since: below): the three are known languages (their pages exist, unindexed), with style sheets and glossaries in `docs/translations`, prompts for their translation, and Thai dates in the Gregorian calendar until the Calendar setting (below) came. The landing page's small heading no longer spaces out Thai letters.
- **Two-step sign-in**, optional, on the account page ([ADR 0014](docs/adr/0014-two-step-sign-in.md),
  [plan](docs/mfa-plan.md)). An authenticator app (a QR code or a key to type), passkeys (named,
  renamed and removed, up to ten) and ten recovery codes, shown once. Signing in then takes the
  password and a second step; a passkey alone signs in too, from its button or the email field's
  suggestions. Every change asks for the password and, once two-step sign-in is on, a second step,
  and signs out other devices. It needs a confirmed email, and trials don't have it. Emails tell
  the account when a step is added or removed, when a recovery code is used, when new codes are
  made and when two-step sign-in turns off. Someone who has lost every step and code can ask the
  owner to turn it off after seven days ([data requests](docs/data-requests.md)); signing in or
  confirming a change with any step cancels such a request. Authenticator keys are encrypted with
  a key of their own (`MFA_KEY`), and recovery codes are kept only as keyed hashes.
- **Ready for a staging copy:** `SITE_URL`, `SITE_LABEL`, `NOINDEX` and `MAIL_ALLOWLIST` set,
  from the environment alone, the address passkeys belong to, a "Staging" label, no indexing and
  mail to the owner only.
- **A staging copy on the production instance**, deployed by hand for testing a branch in real
  browsers: `scripts/build-staging.sh` builds any commit on the owner's PC for arm64 and pushes it
  (or uploads it to S3); `deploy/staging.sh` runs it at staging.glazecalcapp.com on port 3001 in
  its own Compose project, with its own MongoDB database and user, secrets and mail allowlist, and
  can stop it, empty its database and report on it; `enable-https.sh --with-staging` adds the name
  to the certificate and nginx. The owner's one-time steps are in deploy/README.md, "Staging".
- **Fewer steps by hand for a release.** A **Deploy staging** workflow puts any pushed branch or
  commit on staging: it builds the arm64 image on GitHub's own arm64 runners and runs `staging.sh`
  through SSM with a role that may run only that, after the owner approves. `staging.sh` takes its
  own files and staging's nginx site from the commit it deploys, and `deploy.sh` backs up MongoDB
  before each production deploy, installs nginx's files from the deployed commit
  (`deploy/install-nginx.sh`, checked with `nginx -t` and put back if rejected), and goes back to
  the previous version if the app logs that it could not build its indexes. After each deploy the
  **Live checks** workflow checks the site from outside: the health check and security headers,
  every language's home page, the public pages in a browser with no Content-Security-Policy
  violation, and the MCP endpoint (`npm run test:live`). **Deploy** now starts by itself once a
  master commit's image is published, and waits for the owner's approval. One script,
  `deploy/aws/setup-github-deploy.sh`, makes or updates the AWS roles and command documents both
  workflows use, and the first production deploy brings staging's scripts up to date.
- **More room for assistants with an access token:** the tools for AI assistants (MCP) allow an
  account using a token 300 requests a minute and 20,000 a day (from 120 and 5,000); without a
  token it stays 60 and 2,000 per address.
- **Pages that search engines and link previews can read.** The public pages (home, guides,
  advice, about, privacy, sign-up) are drawn to plain HTML when the app is built, in every
  language, so the text is there before any script runs; the app then takes the page over in
  place. Each page has its own title and description in every language, the home page and the guides carry structured data, and link
  previews name the page's language and the others offered ([ADR 16](docs/adr/0016-prerendered-public-pages.md),
  [plan](docs/seo-plan.md)).
- **In Turkish.** Türkiye is a region (112, UZEM, silica limit, food-contact limits, shops), and
  Glazecalc is fully translated into Turkish, the password emails included.
- **In Traditional Chinese, Korean and Simplified Chinese** (繁體中文, 한국어, 简体中文), at their own
  addresses (`/zh-Hant/recipe`, `/ko/recipe`, `/zh-Hans/recipe`), made the same way: a style sheet and
  glossary for each (Traditional Chinese as Taiwan writes it, never converted from Simplified),
  reviewed, made consistent and the safety text checked by translating it back. That found Korean
  advice softer than the English ("it is best" where the English says should or never) and a word
  for overfiring that can read as underfiring, both fixed. That makes 29 languages. Every account
  email is in all three.
- **In Thai, Vietnamese and Indonesian** (ภาษาไทย, Tiếng Việt, Bahasa Indonesia), at their own
  addresses (`/th/recipe`, `/vi/recipe`, `/id/recipe`), made the same way, every account email
  included, and the regions of Thailand, Vietnam and Indonesia in their own language. Translating
  the safety text back found the everyday Vietnamese word for a dust mask where the English means a
  rated respirator, fixed (khẩu trang lọc bụi đạt chuẩn), as was the same slip in Chinese. Thai
  pages were checked at phone width for clipped tone marks and labels that cannot wrap; none were
  found. That makes 32 languages. Visitors from all three countries see the sign-up page's notice
  on where accounts are kept.
- **Where your account is kept, and your choice.** The sign-up page tells everyone outside the US
  (and anyone whose region is not known) that Glazecalc is a free, open-source project, that
  accounts are kept on servers in the United States, that the guides and a trial need no account,
  that anyone can run their own copy, and that whether to make an account here is their own
  decision, for which the project accepts no responsibility. A new section of the privacy page says
  the same at more length, for everyone. In every language.
- **Where you work, and numbers your way** (the groundwork for other languages,
  [plan](docs/i18n-plan.md)). Settings gain:
  - **Where you work:** the EU countries, the US, UK, Australia and New Zealand. It sets the
    defaults below and which standard materials are listed; until chosen, your browser's region does.
  - **Numbers and dates:** as your language and region write them (12.345,6 in Germany, 12 345,6
    in France), or a format you choose.
  - **Typing amounts** with a comma or a point for decimals, or only one of them. A recipe typed as
    12,5 in Germany is saved as 12.5 and opens the same anywhere.
  - **Temperatures** in °C or °F, and **firing** to Orton cones or by temperature: both follow your
    region until you choose. Replace lead names firings the same way.
- **Who to call, for your region**, in the home-safety guide: the emergency number, poison lines
  and animal poison lines for each of the 31 regions, each checked on an official page (dated, with
  its source), and only those that could be checked. It says where a country has no public poison
  line.
- **The guides follow where you work**, for each of the 31 regions, each fact checked on the law's,
  the agency's or the shop's own page and dated (and any country can be chosen to compare):
  - **Shops** that sell raw glaze materials to potters (up to four per country, or shops elsewhere that
    deliver there), with what they sell, the packs seen and some materials by the shop's own names.
  - **The materials sold where you buy** closest to those a recipe names from elsewhere, by the
    library's analyses: Custer feldspar, say, against the potash feldspars sold in the EU.
  - **The workplace limit for silica dust** in your country, the law that sets it, and the national
    body for safety at work.
  - **The limits on lead and cadmium** a glazed piece may release, as your country's law states them,
    including the far lower Benelux limits since May 2026.
  - **Who to call** now covers Malta and Portugal, and links the health ministry where no public poison
    line could be confirmed (Lithuania shows 112 alone, as its ministry's site could not be read).
- **In German, French, Spanish, Italian, Polish and Portuguese.** Every page, the five guides,
  the standard materials' notes and hazards, the server's messages and the password emails, in the
  formal register, with each language's potters' terms (a glossary per language, built from
  suppliers' catalogues). Each was translated by AI, reviewed part by part, and its safety text
  translated back into English and compared with the original. Every translated page says it was
  translated by AI and links to a form to suggest a better wording; [CONTRIBUTING.md](CONTRIBUTING.md)
  says how to help.
- **In Bulgarian, Croatian, Czech, Danish, Dutch, Finnish, Greek, Hungarian, Romanian, Slovak,
  Slovenian and Swedish**, the second wave, made the same way, then
  checked for consistency across each language's files: the same word for the guides, never the word
  for a kiln's own manual, and the same guide titles in every link and list.
- **In Estonian, Latvian and Lithuanian**, the third wave, made the same way. The reviews' lessons went into the prompts as
  the wave ran: "may not melt fully" is not "may not melt at all", a rule a translation of the recipe
  checks had broken.
- **In Irish and Maltese**, the fourth wave, made the same way. AI translates them less well than
  most languages, so their notice says so plainly, points to the English, and a line of it stays at
  the top of every page once closed. The numbers check now takes each language's decimal mark from
  CLDR, as both write 1.5 as English does. The back-translations found a cell both had misread ("a
  barium frit or strontium"); checked in every live language, the Portuguese now reads plainly too.
- **In Japanese** (日本語), the first language outside the EU, at its own addresses (`/ja/recipe`),
  made the same way: a style sheet and glossary from suppliers' catalogues (ゼーゲル式, SK cones named
  as SK), the 24-hour clock, reviewed, made consistent and the safety text checked by translating it
  back, which found eight slips in meaning, fixed. That makes 25 languages. The SK firing guide
  section, Japan's poison lines, silica limit and food-contact rules, and the password emails are
  in Japanese too.
- **Every language caught up.** All 25 translations now have everything added since they were
  made: the text on where accounts are kept (sign-up and privacy pages), each page's own title and
  search description (written from research into what potters search for in each language, each
  under 160 characters), and the text for Japan and Türkiye (the SK firing section, their poison
  lines, silica limits and food-contact rules). Reviewed the same way as the waves: the safety text
  and the SK section translated back into English blind and compared, plurals checked, poison lines
  named as their own countries name them, and the Seger formula never confused with SK cones. The
  English was made plainer where translators misread it (the SK guide cone, Kyoto cones, plurals,
  the JSOH line). Every language has 0 messages and 0 guide sections still in English.
- **SK cones (JIS R 8101)** as a third way to fire, in Settings beside Orton cones and temperature,
  and in the firing guide: setting large cones, guide, firing and guard cones, Kyoto cones, and the
  SK 022 to SK 20 chart with each figure marked nominal (JIS), its source and the date checked. SK and
  Orton numbers are never turned into each other. The new guide section is translated into every
  language.
- **Japan as a region** (in Japanese or English). It fires by SK cones and reads glaze density in
  degrees Baumé until you choose otherwise, and listed the US materials until Japan's own were added (its own
  library since: Changed, below).
  The guides give, each from an official page with its date:
  - **Who to call:** 119, and the Japan Poison Information Center's two public lines (Osaka and
    Tsukuba, 24 hours, free), which take only acute poisoning that has happened, not long-term
    exposure; and #8000 for medical advice about a child.
  - **Silica:** the control concentration (管理濃度) as the law gives it, 3.0 / (1.19Q + 1) mg/m³ for
    a work area's air by its free silica content Q, 0.025 mg/m³ for dust that is all free silica,
    the Japan Society for Occupational Health's recommended 0.03 mg/m³ beside it, and the dust mask
    classes sold there (DS2 or RS2; DS3 or RS3).
  - **Lead and cadmium** in the law's own units: µg/cm² for flat ware, three sizes and cooking ware
    in µg/mL, each a most.
  - **Three shops** selling raw glaze materials, by their own names.
- **Türkiye as a region** (in English at first, in Turkish since: above). It fires by temperature and reads glaze
  density as specific gravity until you choose otherwise (Orton cones and Baumé are a setting away), and lists
  the EU's materials. The guides give, each from an official page with its date:
  - **Who to call:** 112 for every emergency service, and the National Poison Information Centre
    (UZEM) on 114, 24 hours, every day.
  - **Silica:** the binding limit as the dust regulation gives it, 10 / (Q + 2) mg/m³ by the dust's
    silica content Q: 0.098 mg/m³ for dust that is all quartz, half that for cristobalite and
    tridymite. Türkiye has not adopted the EU's limit. FFP2 or FFP3 dust masks.
  - **Lead and cadmium:** the Tebliğ's limits, the EU directive's figures, with its rule for three
    samples.
  - **Three shops** selling raw glaze materials, by their own names.
- **South Korea, Taiwan, Singapore and Malaysia as regions** (in Korean, Traditional Chinese or
  English; Singapore and Malaysia stay in English). Each fires by temperature until you choose otherwise and lists the US
  materials. The guides give, each from an official page with its source and date, and leave out
  what could not be checked:
  - **Who to call:** Korea 119, which also gives medical advice (no national public poison line was
    found); Taiwan 119 and the Taipei Veterans General Hospital's poison centre (24 hours, free);
    Singapore 995 (no public poison line on an official page, so the health ministry is linked);
    Malaysia 999 and the National Poison Centre, with its hours.
  - **Silica:** Korea's exposure standard (0.05 mg/m³, indicative), Taiwan's new limit of 0.1 mg/m³
    with the day it applies from (1 January 2027), and Singapore's and Malaysia's binding limits
    (0.1 for quartz, 0.05 for cristobalite); dust mask classes for Korea (1급, 특급), Taiwan (D2, D3)
    and Malaysia (N95).
  - **Lead and cadmium** in each law's units: Korea's five kinds of piece, Taiwan's in ppm (said as
    mg/L), Singapore's lead only, and Malaysia's 2026 limits with four pieces judged.
  - **Shops** by their own names: two in Korea, one in Taiwan, two in Singapore; none was found in
    Malaysia, and the page says so.
- **China, Hong Kong, Indonesia, Thailand and the Philippines as regions** (in English; Hong Kong
  also reads Traditional Chinese, and the Philippines stays in English). Each fires by temperature
  until you choose otherwise and lists the US materials. The guides give, each from an official page
  with its source and date, and leave out what could not be checked:
  - **Who to call:** China 120 (with 119 and 110); Hong Kong 999, with the Department of Health
    linked (its poison centre answers professionals only); Indonesia 119, with the health ministry
    linked; Thailand 1669 and the Ramathibodi Poison Center on 1367, 24 hours; the Philippines 911
    and the National Poison Management and Control Center, 24 hours and free.
  - **Silica:** China's binding limits by the dust's free silica content (0.7, 0.3 and 0.2 mg/m³),
    Hong Kong's guide values (0.1 for quartz, 0.05 for cristobalite), and Indonesia's and Thailand's
    binding 0.025 mg/m³. The Philippines' limit could not be read, and the page says so.
  - **Lead and cadmium:** Indonesia's 2026 limits, with the third of three tests held to them, and
    Thailand's, all in mg/L. China's could not be read, and Hong Kong has none of its own found.
  - **Shops:** none was found in any of the five at first; Hong Kong, Thailand and the Philippines have some since
    (see Changed), and China's and Indonesia's pages say none was found.
- **A Calendar setting.** Dates are shown in the Gregorian calendar by default everywhere, Thai pages
  too; Settings offers the Thai Buddhist era (2569) and Japanese eras (令和8年) for readers who want
  them, each with a sample date. Every date the app shows follows it (firing logs, recipe dates,
  prints, shared recipes, the account's and the trash's dates); numbers do not change, dates are still
  typed in the browser's Gregorian date fields and saved as they were, and emails stay Gregorian. Kept
  with the account (or trial) like the other settings.
- **Three Japanese materials** in the standard library: Amakusa pottery stone (天草陶石), Fukushima
  feldspar (福島長石) and Kamado feldspar (釜戸長石), each a typical analysis from one supplier in
  Arita (佐賀県陶磁器原料) to check against your own supplier's, and each with what makes it differ:
  Amakusa stone's grades by iron, Fukushima feldspar's grades and a research institute's sample, and
  that Kamado feldspar is an aplite with much free quartz, not to be swapped for a feldspar weight for
  weight. They are listed as sold in Japan (the library's regions gain JP), so the local-equivalents
  guide offers their closest match elsewhere. Mikumo feldspar (Digitalfire's analysis only) and
  natural ashes (no analysis found) are not added.
- **Vietnam as a region** (in English at first, in Vietnamese since: above), firing by temperature until
  you choose otherwise, with the US materials, prices in dong, and numbers and dates as vi-VN.
  - **Who to call:** 115 for an ambulance, with 113 (police) and 114 (fire). Official government
    pages list the three numbers but not what each is for, so the roles follow Circular 22/2014 as
    secondary pages quote it, and the page says so plainly; a plan to merge them into 113, from 2027
    at the earliest, may change them. No public poison line could be
    confirmed (Bạch Mai's Poison Control Centre gives no hours or callers for its number).
  - **Silica:** QCVN 02:2019/BYT's binding 0.1 mg/m³ for free silica in respirable dust (0.3 in all
    the dust), and **lead and cadmium** under QCVN 12-4:2015/BYT, six kinds of ceramic piece; both
    read in a legal database's copy of the regulation, as the government's own pages could not be
    read, and the page says that too.
  - **Shops:** none was found, and the page says so.
- **India, Pakistan, Bangladesh, Egypt, the United Arab Emirates, Morocco and Algeria as regions**
  (docs/south-asia-mena-plan.md), in English at first and in their own languages since (above); French pages
  show Morocco's and Algeria's too. India fires by Orton cones, the others by temperature, until you
  choose otherwise; all list the US materials, read °C and specific gravity, and price in their own
  money (rupees, taka, pounds, dirhams, dinars). Arabic pages, offered since (above), are written for Egypt.
  The guides give, each from an official page with its source and date, and leave out what could not
  be checked:
  - **Who to call:** India 112, and the National Poisons Information Centre at AIIMS (1800 116 117,
    toll free, 24 hours, or its Delhi number); Pakistan Rescue 1122, run by each province, with 15 for
    the police in Punjab; Bangladesh 999, with the health directorate's 24-hour call centre (16263) as
    medical advice, not a poison line; Egypt 123 for an ambulance (with 122 and 180); the UAE 998 (with
    999 and 997); Morocco 141, and its poison centre, CAPM, day and night, at the price of a local call,
    on 0801 000 180 or 05 37 68 64 64, both linked; Algeria 14 for civil protection. Where no public
    poison line could be confirmed, the health ministry is linked, except the UAE's and Algeria's, whose
    sites could not be read. Abu Dhabi's poison service is not shown.
  - **Silica:** no national limit is shown for any of them. For India the page says each state sets its own
    under the 2020 OSH Code (two states' limits since: above), and links DGOSH; India's dust masks are FFP2 and
    FFP3 (IS 9473).
    Bangladesh links its factories inspectorate.
  - **Lead and cadmium:** Algeria's order of 16 January 2019, the EU directive's limits, with its rule
    for a piece up to 50% over. India's IS 9806 is a voluntary standard, so it is not shown.
  - **Shops:** two in India and two in Abu Dhabi, and Egypt's one since (above); none was found in the others, and
    the page says so.
  - A poison line's other number can now have its own link (Morocco's), kept on one line and read
    left to right in any language. In English at first, now in every language.
- **Groundwork for East and Southeast Asia**, before any of its languages:
  - **Numbers and dates** can be written as in Japan, Korea, mainland China and Taiwan (Simplified and
    Traditional Chinese each keep their script in any region), Hong Kong, Singapore, Malaysia,
    Thailand, Vietnam, Indonesia, Turkey and the Philippines.
  - **Amounts** typed in full-width digits (１２．５), or with the ideographic full stop (12。5), read
    as 12.5, and a box waits for a Japanese, Chinese or Korean input method to finish before saving.
  - **Lists of materials** sort as the page's language sorts, and their filters find full-width
    letters (ＦＲＩＴ finds Frit).
  - **A language's address in other capitals** (`/DE/guides`) goes to its own (`/de/guides`), and each
    page sends its language in a `Content-Language` header and its `og:locale` for link previews.
- **The firing guide's cone end point** is a 90° bend, the 5 o'clock position, as Orton's chart says (it
  said 6 o'clock, a cone touching the shelf), and its worked heating rate divides the temperature climbed. In every
  language.
- **Ready for other languages** ([ADR 13](docs/adr/0013-translations.md),
  [how to write text](docs/translating.md)). Every piece of text the app shows now comes from a
  messages file, in ICU MessageFormat through Transloco, so a language is added by translating
  files.
  - Each language has its own addresses (`/de/recipe`), with English at the ones it has
    today. Search engines are told about each page's languages, and the sitemap lists them.
  - **Settings:** your language (once there is more than one), and how you read glaze density
    (specific gravity, degrees Baumé, or pint weight). A translated page offers the English
    after key terms, and a notice that it was translated by AI, with a GitHub form to suggest a
    correction.
  - **The guides** are now Markdown, one file per language. Temperatures show in your scale first,
    and the firing guide shows firing to cones or by temperature, as you fire, with the other a
    click away. Glaze densities show your way.
  - The chemistry's and the server's messages, the standard materials' notes and hazards, and who
    to call can all be translated. A translation of a hazard shows only for exactly the English it
    was made from.
  - **Checks in CI:** every key has its English and every English is used; translations keep the
    English's placeholders, tags and the plural forms their language needs; each page tested in a
    pseudo-locale shows no text left unmarked; and a mirrored right-to-left page was tried in
    Arabic.
  - **Ready for Japanese, Chinese, Korean and Thai** (all live since: above): each page in them names
    the device's own serif for its script, so a browser need not fall back to a thin one; emphasis
    is bold, not a slanted copy of the letters; and lines break as the language breaks them. A
    Japanese pseudo-locale (`/ja-XC/`) tests every page in characters with no spaces, at a phone's
    width, and Linux tests install the CJK and Thai fonts to draw it. CI checks that Korean
    translations are in Hangul, and that the app loads nothing from Google, a CDN or a captcha, so
    it stays reachable from China.

- **Compare two recipes side by side**
  ([#6](https://github.com/AaronFilson/glazecalc/issues/6)). **Compare**, beside Save or on a
  saved recipe, lines up their unity formulas oxide by oxide with the change from the first to
  the second, then the silica to alumina ratio, flux balance and LOI, and each recipe's materials.
  - Colorants count as each recipe says, or in both, or in neither, to compare like with like;
    it says when the two count them differently.
  - Prints on one page; Back, or the browser's Back, returns to the recipe as it was.
- **Old recipes with modern materials.** A recipe that uses a material that is discontinued,
  historical or hard to get says what is used now (preferring one sold in your region).
  **Try modern materials and compare** swaps them in, one for one at the same amount, as a new
  recipe, and compares it with the old one; **Undo the swap** puts it back.
  - A swap is called like for like only when the two give much the same oxides gram for gram
    (Custer Spar and G-200 EU). Others, such as niter to a soda frit or red lead to a lead frit,
    say to work the amount out again, and a replacement that still has lead says so.
  - **Suggest amounts and compare,** for a swap that is not like for like, works the amounts out
    again to bring the old recipe's unity formula back, changing as few as it can: red lead 55,
    china clay 15, silica 30 becomes lead bisilicate frit 81.6, china clay 9.7, silica 6.2.
    When the new material cannot bring back something the old one gave (a soda frit has almost
    no potash), it asks which material should, offering the best three sold in your region, or
    none ([ADR 10](docs/adr/0010-suggested-amounts.md)).
- **Lead, off unless chosen** ([ADR 11](docs/adr/0011-replacing-lead.md)). Settings gains Lead,
  off by default: materials with lead are not listed to add or suggested, and turning it on asks
  once, with the handling and food-contact warning. Recipes that already have lead still open,
  with a warning that says how much lead is in the glaze.
  - **Replace lead** asks the cone and which lead-free frit to build on (the three best sold in
    your region), then rebuilds the glaze: its silica and alumina kept, lead's share of the fluxes
    given to soda and potash, calcium and a little zinc, and boron set for the firing (about 0.5
    at cone 04). Or it keeps the colour on a lead-free base of the frit and kaolin, 85 to 15.
  - The new recipe says what to expect: colours that need lead (Naples yellow, chrome reds),
    copper turning bluer, honey glazes less warm, possible clouding and crazing, and that having
    no lead does not by itself make ware safe with food.
- **Choosing materials, and saying why** ([ADR 12](docs/adr/0012-choosing-materials.md)).
  - **Materials to try:** Suggest amounts and Replace lead take any number of materials from the
    library or your own, each perhaps marked **Must use**. The match uses those that help, as few as
    it can.
  - **How the new recipe was made,** beside the comparison and under Materials. It says what each
    material supplies ("all the potash and 71% of the alumina") and whether the match needs it, what
    else would help, near-identical choices, and oxides nothing on offer has. It also says what to
    watch for.
  - Its buttons work the recipe out again from the old one:
    - **Leave it out** (and **Allow them again**);
    - **Add it**;
    - **Use it instead**, for a near-identical material;
    - **Allow more**, past a suggested cap;
    - **Try other materials**.
  - **Replace lead** picks up to four materials beside the base frit, from those sold in your
    region:
    - a partner frit;
    - feldspar or wollastonite;
    - a little whiting, dolomite or zinc where they melt.

    The base frits are ones their makers sell as bases, so calcium borate and craze-cure frits are
    not offered as bases. It keeps at least 10% clay so the glaze stays suspended, and leaves zinc
    out with chrome, iron or copper or below cone 03. To keep the colour, it offers only bases with
    enough alumina.

  - **Past a recommended limit, it says what the glaze will likely do** rather than refuse, in two
    strengths ("tends to", "will probably"), by firing, and only where the old recipe was not
    already past it. Limits cover:
    - boron, alumina, soda and potash, magnesia and zinc;
    - raw whiting at low fire, fluorine and soluble materials, and too much or too little clay;
    - a frit doing the wrong job;
    - expansion;
    - many materials, and amounts too small to weigh.
  - Materials that dissolve in water (borax, soda ash, niter) or give off fluorine (fluorspar,
    cryolite) are no longer suggested, though you can still add them.
- **Match with what I have.** On any recipe, choose the materials you have on hand, from the
  library, your own, or the recipe in one click. The match makes the recipe again from only those,
  as near its fired oxides as they allow, as a new recipe compared with the old one. The list is
  kept with your account for next time.
- **Guides for new potters** (Guides, in the menu), each with its sources and the points where
  they disagree:
  - **Glazing from first principles:** what a glaze is, and every word a recipe, a bag or a cone
    chart uses, with a glossary.
  - **How to make a glaze:** buying, storing, weighing, mixing, sieving, specific gravity, test
    tiles, line blends and records.
  - **Safe mixing and ventilation:** silica dust, respirators by region, wet cleaning, spraying,
    venting the kiln, the materials that need most care, and safety data sheets.
  - **Don't poison your family:** pottery at home with children and pets, with poison lines for
    the US, UK, Ireland, EU, Australia and New Zealand.
  - **Firing a basic kiln:** cones and how to read them, kiln sitters, and manual kilns, with
    published schedules for bisque and glaze firings in °F and °C.
- **Calculated thermal expansion** in Compare, old against new, worked out as Digitalfire's
  Insight and Glazy do it (each fired oxide's weight percent times its coefficient): Leach's 4321
  comes to 7.49, as in Glazy. Replace lead says when the expansion rises, since crazing is the
  commonest failure of a converted glaze.
- **Your own colors** ([#13](https://github.com/AaronFilson/glazecalc/issues/13)): Settings
  chooses light, dark, or as the device is set, and a palette for buttons, links and tabs named
  for glazes: tenmoku rust, celadon green, cobalt blue, oxblood red, shino orange or wood ash
  olive. Each meets WCAG AA contrast in light and dark, checked by axe on every palette.
  - Kept with the account, so they follow it to every device; this browser's copy is applied
    before the page first paints, so it never flashes in the wrong colors.
  - Printed recipes stay black on white.
- **Problems show on the fields themselves**
  ([#9](https://github.com/AaronFilson/glazecalc/issues/9)), on every form: sign-in and sign-up,
  password reset and change, deleting the account, materials, additives, firing logs, notes,
  advice and recipes.
  - A field with a problem is outlined, marked for screen readers (aria-invalid), and says what
    is wrong under it: "Enter an amount (0 is fine).", "The two passwords do not match."
  - Fields are checked when you leave one with something in it, and all of them when you save;
    the focus goes to the first problem. A mark goes as soon as the field is fixed.
  - The server says which field a problem is about, so "An account with that email already
    exists" shows on the email field.
  - Buttons are no longer greyed out without saying why; pressing one says what to fix.
- **Print a recipe for the glaze room** ([#4](https://github.com/AaronFilson/glazecalc/issues/4)).
  - **Print**, beside Save or on a saved recipe, lays it out for paper: one page on Letter or A4,
    black on white whatever the screen's theme.
  - Print the whole recipe, with its unity formula, flux balance, oxide analysis, LOI and notes,
    or just a batch list: what to weigh for a batch of any size, a running total for weighing
    into one bucket, and a box to tick for each.
  - Colorants given as a percent of the base are that percent of the batch; those in parts or
    grams scale with the base. A saved PDF is named after the recipe.
  - Back, or the browser's Back, returns to the recipe just as it was. A saved recipe's print
    view has its own address, so a reload or a bookmark opens it again.
- **Settings, on the account page,** kept with the account so they hold on every device; trials
  have them too.
  - Batch weights in grams, or in pounds and ounces (2 lb 3.5 oz). The print view can change
    this as well, and **Scale to a batch** on the recipe page follows it: the batch is in pounds,
    and each amount shows its weight in pounds and ounces under it. Colorants in grams become
    parts there, since they would now be pounds.
  - Grams to a tenth (4938.2 g, with hundredths under 10 g), or in full (4938.23517 g).
- **A larger standard library: 167 materials and 37 additives**, from manufacturers' data sheets
  where they exist (ADR 0009).
  - **Modern replacements for every discontinued material:** G-200 EU and Mahavir for Custer,
    Oxford and G-200; Minspar 200 for Kona F-4; Alberta Slip for Albany slip; Gillespie Borate
    for Gerstley, Laguna Borate and Boraq; Wilco UPF for EPK; current Cornwall stone
    substitutes.
  - **More US materials:** Ferro (Vibrantz) and Fusion frits, nepheline syenite A270,
    wollastonite, ball clays and others.
  - **An EU set:** German, French, Spanish, Italian, Swiss and Swedish feldspars (Sibelco
    Norflux, Bodmer, Ceradel, Prodesco, Sila); Zettlitz and other European kaolins, a Westerwald
    and a Sibelco ball clay, and two bentonites; and the frits German and Dutch recipes name by
    number: Vibrantz (ex-Degussa) 90xxx (90255 and 90428 from Hans Wolbring's formulas), Mondré & Manz, Reimbold & Strick and Keramikos,
    including clearly marked lead frits. Grolleg, Molochite, Hyplas 71, Sibelco FFF, the
    nepheline syenites, H&G Cornwall Stone and the Ferro frits are marked as sold in the EU too,
    and "Sold in" offers EU.
  - **An Australia and New Zealand set:** the Eckalite kaolins, New Zealand halloysite, Claypro
    ball clay, a Thai potash feldspar and an Indian soda feldspar as sold there, Walker's
    synthetic Cornish stone, Sibelco Lang Lang silica and Trubond bentonite. Also the Ferro
    Australia frits that Australian recipes name (4110, 4124, 4108, 4131, 4113, 4171 and 9146,
    all now replaced by the US frits, and the 4064 lead bisilicate, clearly marked), and the
    Clay Ceram of older recipes. The US frits, Grolleg, EPK, Molochite, nepheline syenite A270,
    Gerstley Borate and others are marked as sold there too, and "Sold in" offers AU and NZ.
  - **A UK set:** Grolleg, Molochite, Hyplas 71, UK feldspars, and borax, alkaline, calcium
    borate, low-expansion and lead frits.
  - **More additives:** bentonite, zircon, Veegum, Macaloid, carbonates and more.
  - **The old entries stay,** marked discontinued or historical with their substitutes, for
    comparing with old recipes.
  - **Your own additives can have no oxide analysis,** such as a commercial stain; recipes leave
    them out of the unity formula.
  - **Every entry shows its source,** linked when it is online and dated when the source is,
    with its other names, status and maker, and hazards where the data sheet gives them.
  - **The materials and additives pages filter** by name or other name, kind and region. The
    recipe page's list matches other names, marks old entries and remembers the region.
- **Count colorants and additives in the unity formula, or not.** Calculators differ, which makes
  recipes hard to compare.
  - A checkbox under the Unity formula heading chooses. Each additive counts at its weight in the batch.
  - The choice is saved with the recipe; new recipes start with the choice made last.
  - To make this possible, additives are now entered as materials are (fired oxides and LOI) and
    carry their chemistry.
- `npm run test:e2e:linux` runs the browser tests on Linux in Docker, in the Ubuntu that CI
  uses (through WSL on Windows), on the working tree as it is; `npm run test:all:linux` runs
  every suite that way. Linux's wider fonts break layouts that pass on Windows.
- **Your data, in your hands** ([plan](docs/eu-data-plan.md)). On the account page:
  - **Download my data:** everything in your account as one JSON file, or your recipes and your own
    materials as spreadsheet-ready CSV files. Trials can download too.
  - **Change your email:** a link goes to the new address, and the change happens only when it is
    opened; the old address is told. Every device is signed out afterwards.
  - **Sign out everywhere,** in one step, on every device.
  - **Confirm your email:** a new account gets a link to confirm its address, so no one can tie
    someone else's address to an account.
- **Keep me signed in on this device**, an unticked box when you sign in or sign up. Without it you
  are signed out when the browser closes; with it, after 7 days, as before. Trials keep their 14 days.
- **Deleting your account sends a confirmation,** saying backup copies are gone within 30 days. If a
  backup is ever restored, accounts deleted since it was made are deleted again before the site goes
  back online.
- **Real addresses for people to write to:** privacy@, security@, abuse@, postmaster@, hello@ and
  contact@glazecalcapp.com reach the owner (the setup is in `deploy/aws/`). `security.txt` and
  `SECURITY.md` say where to report a security problem.

### Changed

- **Japan has its own material library,** which lists the nine Japanese materials (Amakusa pottery stone, the
  Fukushima, Kamado, Tsushima and Masuda feldspars, Korean kaolin and three synthetic ashes) and the US set beside
  them, so a potter in Japan keeps every material they could pick before (`inRegion`, `lib/recipe/library.js`). Japan
  used the US library, chosen before it had materials of its own, so the Japanese ones showed only under All regions
  and were never suggested. "Japan" is now a choice in the library's region filter, in every language, and the library
  a potter in Japan follows. Swaps take Japan's own substitute first (Amakusa stone for Jingdezhen porcelain stone),
  then one from the US set, and the local-equivalents guide names Japan in every language. The MCP server (1.5.0)
  takes `region: "JP"` in `search_materials` and `suggest_substitutes`, and its search filters as the app does.
- **Over 1,550 Angular unit tests, from 1,188, and 99% of the app's statements run by them, from 92%,** across the
  recipe pages, the account and its offline copy, sign-in, the app's frame and every other page, driven through
  each page's own fields and buttons. The client's coverage now counts the app's own code (`client/`), templates
  included; the shared library in `lib/` counts with the server's tests, where its own are. Every test has 15
  seconds (`vitest-base.config.mts`) and the famous glazes' solver 60, as coverage slows them. Runs give the same
  result each time: turning the offline copy on no longer switches to it a second time when the site hears who is
  signed in, a race that could fetch every record twice and that sometimes failed the offline tests; the offline
  copy, the outbox and the install offer stop their work when a test's app is torn down, so nothing reaches the next
  test; a failed check of the fake API no longer fails the spec files after it; the region a test chose ends with
  it; and the connect page's Allow hold is timed by the test's own clock.
- **The recipe page is in parts** a person can hold: `recipe-page.ts` went from 2,362 lines to 982 and its template
  from 1,279 to 546. The saved list, the swaps (modern materials, Suggest amounts, Replace lead, Match with what I
  have and Undo), the print and compare views, the materials and colorants tables and the lists to add from are
  components and classes of their own beside it, behind the recipe area's tests (99% of statements), with the same
  page for anyone using it.
- **The chemistry library's JavaScript is type-checked against its declarations** (`lib/tsconfig.json`, in
  `npm run typecheck` and so in CI; not strict yet): each module's use of another is checked against the `.d.ts` the
  app and the server read. It found drift: `say` (`lib/recipe/messages.js`) and `added`, `changed`, `removed` and
  `scaled` (`lib/recipe/pool.js`), which the recipe tools share, were not declared, so nothing checked their uses.
  They are declared now; `lib/recipe/index.d.ts` still promises only what `index.js` exports, and the test that
  compares each module's exports with its declarations no longer leaves them out. The rest needed only types
  TypeScript could not work out for itself (an object built up step by step, a table of rows), written as JSDoc
  comments: the code does what it did.
- **The account emails' words are data,** one file a language (`server/i18n/mail/<language>.json`), as the app's
  own messages are. `server/lib/account_mail.ts` went from 8,422 lines to about 700, and every export it had is
  the same, checked value for value; a language without an email still gets the English.
- **The README starts with the engineering:** an "At a glance" section for anyone reading the code, then the
  highlights, which now name the standard terms beside the plain ones (MFA, CSRF protection, SSG, PWA, WCAG 2.2 AA,
  CI/CD) and link the privacy records and the live checks. What the app does is folded below them. Its numbers were
  out of date: about 1,000, 700 and 175 tests where CI ran over 1,750, 1,150 and 450, and 92% Angular coverage
  where it measured 91%.
- **1.0.0** is the version that was 0.5.0 (not yet released): the app has been live since October.
- **A cone from a book is not a cone you have tested** (docs/adr/0021-recipe-firing.md, amended 2026-11-08). A single
  stated cone has its own tick, "I've test-fired this at cone 6", off until ticked; before, choosing a cone counted it
  as tested. A range keeps one tick per cone, none ticked at the start, and a pasted recipe's cone is never ticked. A
  stated cone not ticked reads "Stated cone 6; not ticked as tested" in the editor, the saved list, the print and the
  shared page, and its result card stays. What is stored is unchanged (`firedAt.tested` is still a list of cones), so
  the REST routes, the MCP tools, sharing, the export and the offline outbox work as before; a saved recipe keeps its
  ticks, and one with a cone and none ticked now reads as untested. The MCP tools' description says so. In every
  language.
- **Compressed pages** (docs/prerender-compression-and-material-pages-plan.md, Part A). Each page reply is compressed
  in Node after its fresh nonce goes in (`server/lib/compress.ts`: brotli 5, else gzip 5), with `Vary` and
  `Content-Length`; the sitemaps are compressed once each with an ETag. nginx passes these through and gzips the rest
  at level 5 (was 1). The style nonce stays fresh per reply (the owner's choice).
- **The sitemap's dates**: `/sitemap.xml` is an index of one file per language, and each page's `<lastmod>` is the
  day what it says last changed in that language (its guide, its messages, its data), worked out from git when the
  image is built (`lib/page-dates.js`, `scripts/page-dates.mjs`, `.github/workflows/publish.yml`). The alternates
  carry `x-default`, as each page's head does.
- **Page descriptions use the words potters search for**, in 30 languages first and then all; titles are unchanged
  (the owner's rule).
- **About 11,571 prerendered pages** (every material in every language, the famous glazes, the teaching guide), a
  build of about 4 minutes. A page may now be up to 120 kB gzipped (was 100 kB), as the fully translated glazing
  basics guide in the Indic scripts came to just over 100 kB. The CI, publish and staging time-outs are raised.
- **The firing guide**: the cone chart gives Orton's slow-rate figures for cones 018, 015, 07 and 02 (a dash now
  means Orton gives none), and says most low-fire glazes sold are made for cone 06 or 05.
- **A translation catch-up**: all 56 other languages translated the new English (famous glazes, the dry SG
  estimate and guide section, the Stull chart, the teaching guide's card, the new materials' notes and hazards, the
  changed guide sections) in five language groups, each language back-translated blind and the differences fixed
  (docs/translations/process/README.md).
- **The messages still in English, translated** (2026-10-31), in every language then live: Target & Solve, the silica
  limits table, the who-to-call words, the offline and region messages, the AI assistants page and the dictation
  skill's, and the pages' titles and descriptions. Each language's translation was reviewed, and its safety text (the
  silica table, who to call) back-translated blind and compared with the English; services keep their names as they
  write them. The guides list's Standard materials card no longer says "In English.", as every live language had the
  reference pages.
- **"Choose your country or region"**: the guides' region list and the prompts under it ask for a country or region
  (the owner's choice), as Hong Kong and Taiwan are among the places listed. In every language, in the words its
  region list already uses ("countries and regions"). So does the making-a-glaze guide's line on shops ("choose
  another country or region"), in every language, and the MCP server's guide text, in English, says what the
  website shows "in your country or region".
- **The reference pages link the home safety guide by its title, "Don't poison your family"** (in English at first,
  in every language once the reference pages were translated), where they said "Glaze safety at home".
- **Limits that suit AI apps' shared addresses** (ADR 24, the same amendment). Claude's and ChatGPT's
  servers send everyone's requests from a few addresses, so limits are now keyed on what a request has
  proven. The token endpoint counts per address only what it refuses (300 in 15 minutes), per account
  its refreshes (100 in 15 minutes, a `429` that leaves the refresh token working; codes are not
  counted, so none is lost to it, and a copied refresh token still ends its connection), and
  everyone's refusals together (20,000 in 15 minutes); it counted every request per address (300).
  Past a count on refusals, a request whose code or refresh token the server holds still goes
  through, so a flood of junk from many addresses cannot stop a working connection. An IPv6 address
  counts with its whole /48 (was /56) at the token endpoint, for MCP without a token, for apps
  registering themselves and for app documents and keys fetched, so one cheap /48 counts once.
  Subscription streams are 3 per account (were 3 per address, signed in or not). The MCP tools without
  a token keep their limits per address, with ceilings for everyone without a token together: 3,000
  requests and 200 substitutions or matches a minute. Registering (DCR) is otherwise unchanged.
- **The Origin check on `/mcp` is tested to the letter**: `null`, a slash at the end, other letter
  cases, a lookalike host, the port written out and two Origin headers are refused before any limit
  counts, as before; a refusal is logged at debug level with the Origin, for the real-client test.
- **Enter in a recipe amount goes back to the list to add from.** With an amount typed, Enter in a
  material's amount moves the focus to the materials list's filter, ready for the next one (an
  additive's amount to the additives' list). Before, Enter did nothing there, and it still sends no
  form. A missing or unreadable amount keeps the focus, marked, and its problem is said to screen
  readers.
- **The recipe's safety note puts the condition on the home-safety guide only**: "See Safe mixing
  and ventilation. If children or pets are about, see Don't poison your family too." Every live
  language says the same (the translations whose sentence could be read as covering both links are
  rewritten, Arabic and Hindi among them; the others keep their words), and the fingerprints follow
  the new English.
- **Hong Kong is not called a country.** The guides' region messages (shops, the silica limit,
  food-contact rules, poison lines, materials sold nearby) and their labels said "this country" or
  "the country {region}" in many languages; they now put the place after a colon or say "here", as
  the English does, in Czech, Slovak, Slovenian, Polish, Estonian, Irish, Latvian, Turkish, Finnish,
  Italian, French, Croatian, Greek, Hungarian, Lithuanian, Maltese, German, Spanish, Portuguese,
  Dutch and Bulgarian, and Japanese, Korean and Chinese say "country or region". The style sheets
  that told translators to call {region} a country say otherwise now. Also: Slovenian "Velja od
  {date}" follows its own date rule ("Začetek veljavnosti: {date}"), and two Korean safe-mixing
  lines read "should" as "should" again, not "must".
- **Assistants ask you to sign in when they need your records** (docs/adr/0024, "Amended: sign-in
  when a tool needs it"). Without a token, the MCP endpoint now lists the tools that read and change
  your own records too, with the same titles and hints; calling one answers HTTP 401 with the
  challenge that sends the app to Glazecalc's sign-in and consent page (`data:read`, and
  `data:write` too for a tool that changes records, still unticked on the page). Claude starts
  sign-in only on such a 401, so before this a Claude custom connector never offered to connect.
  The public tools still need nothing. Server instructions say so. The directory submissions are
  prepared in `docs/integrations/directories.md`.
- **A match says how near it comes, and keeps raw clay where its own check wants it**
  (docs/adr/0012, "Amended: how near a match comes"). In a staging test an assistant asked to
  replace Gerstley Borate read `match_from_materials`' score (a miss of 20.5) as a wide miss and
  built a recipe by hand whose alumina came out 26% low; the tool's match was within 2% on alumina
  and silica, and nearer on every oxide. Its score was the only measure it gave, and its 27% raw
  clay drew its own "will probably crack" caution. Now a match's report has its closeness: each
  oxide of the new unity formula against the old, as close, off or far, and a verdict (close, fair
  or poor). The MCP tools that fit amounts (`match_from_materials`, `match_with_what_i_have`,
  `suggest_substitutes`) answer it with each oxide's old and new value, difference and percent and a
  sentence, and now also the caps that cost match (`capped`), which `allowMore` lifts. Match with
  what I have and Suggest amounts hold raw clay to 20% of the batch (or the recipe's own share)
  where that costs the match little, a calcined kaolin on hand taking up the rest, and keep at
  least 10% (or what the recipe had) of the recipe's raw clay, so calcined kaolin does not take all
  of it; where only raw clay can bring the alumina back, the chemistry comes first and the caution
  says to swap part of it for calcined kaolin. On the website, Allow more lifts the hold. When
  nothing offered supplies one of the recipe's fluxes (lithia with no lithium on hand), the other
  fluxes make up its share, so silica comes out about 5% high rather than 26%. The clay caution no
  longer repeats what the old recipe already had. Underneath, the fit takes caps on a share of the
  batch, and an amount tried back at its start can no longer break a cap. In English at first, now in every language.

- **The Orton chart says what it is.** Glazecalc's Orton figures from cone 06 up were labelled
  "large cones at 60 °C an hour" but are the large-cone column at 150 °C an hour of Orton's older
  chart (as determined at the US National Bureau of Standards, reprinted by W P Dawson and
  FireRight), the same chart Katz's cone 10 at 1305 °C comes from. The figures are unchanged, so
  no band, check or note changes; the label says so, and cones 022 to 07 now take the same
  column (600 to 984 °C). In English at first, now in every language.
- **The cone check does not judge past cone 10** (docs/adr/0022, amended 2026-10-20). Katz's rule
  and Hesselberth & Roy's figures stop at cone 10, so a firing hotter than that (Orton 10½ up,
  SK 13 up, above 1305 °C, or the new top band) gets "can't compare" rather than being held to
  cone 10's figures. A range from within the figures to past them (cone 9–11) still gets a
  "looks cooler" note, judged at its cool end.
- **MCP: every cone, read as the recipe page reads it.** `check_limits`, `get_recipe` and
  `blend_recipes` take Orton cones 022 to 42 and SK cones SK 022 to 20 (before: Orton 06 to 6
  only, so "Cone 10 is not in Glazecalc's Orton chart"), and temperatures to 1600 °C. A cone is
  checked in its band, not by a converted temperature (SK 8 is mid fire, as on the page, not
  high fire by its JIS 1250 °C); from cone 12 up the answer has `limitsNote`.
  `convert_cone_temperature` gives Orton's current figures by heating rate beside Glazecalc's,
  says when a cone has no figure, and no longer claims SK cones to 42; `glazecalc://cones` has
  both Orton charts. `create_recipe` and `update_recipe` take the band `top`.
- **A searchable, grouped list for the language and the region, and grouped language lists** (for
  45 languages and more, and the right-to-left ones to come). In Settings, the language and the
  region are chosen from a combobox (the WAI-ARIA pattern, no new library) instead of a plain
  `select`: type to narrow it, by a language's own name or its English name (`german`, `deu` or
  `deutsch` finds Deutsch; `turkce` finds Türkçe; `日本` finds 日本語), arrow keys, Page Up and Page Down, Enter
  to choose, Escape to close and put the choice back; the number of matches and "No language
  matches" are said to a screen reader and shown. Each language is named in itself with its English
  name beside it, and the current one is marked (a check mark, and `aria-selected`). Languages are
  grouped by the part of the world they are mostly spoken in (English first, then East Asia, Europe,
  Middle East and North Africa, South Asia, Southeast Asia); regions by continent, named in the
  page's language with the English name beside it, which the search finds too. The guides' "Shops
  in", "Rules in" and similar region lists are the same list. The footer's folded language list and
  the about page's full list are grouped under the same headings and laid out in columns that fit
  the window (two at 320 px). Names are set in `<bdi>` and the styles use logical properties, so
  Arabic and Urdu will mirror correctly. A group is a line in `lib/regions/groups.js`, which a
  server test requires for every language and region. What is saved is unchanged (the language's
  code, the region's code). The headings and "No language matches", in English at first, are in every
  language.
- **Asia's region data, checked again** (2026-10-19, in English at first, now in every language; docs/asia-plan.md,
  Phase C).
  Every value keeps its source, check date and status, and no unconfirmed safety value is shown.
  - **China:** China CDC's national poison hotline, 010-83132345, from China CDC's own page, which
    tells the public to call it; no official page gives its hours or cost, and the page says so.
    Lead and cadmium under GB 4806.4—2016, read in the issued standard on a Guangdong regulator's
    site: six kinds of piece, each "at most", in force since 2017-04-19, cooking ware tested hot
    (3.0 / 0.30 mg/L, not the 0.5 / 0.05 an earlier note gave from memory). Dust masks KN95 and
    KN100 (GB 2626-2019), read secondhand.
  - **Hong Kong:** the food-contact block now says there is no law with figures for ceramic ware
    (the Centre for Food Safety, 2009; Cap. 132 and Cap. 456), with no table. One shop, Hearty
    Ceramic (Tai Kok Tsui).
  - **Taiwan:** the silica limit in force until 31 December 2026, 10 / (Q + 2) mg/m³ for respirable
    dust with 10% or more crystalline silica, read in the law site's own table, is shown above the
    2027 limit, each under its dates, until 2027.
  - **Indonesia:** BPOM 11/2026 in force since 2026-06-30, with a year more for ware already on the
    market.
  - **Thailand:** two shops, Pottery Clay Thailand and Cerawan.
  - **The Philippines:** the OSH Standards' binding silica formula, 10 / (Q + 2) mg/m³ for quartz and
    half for cristobalite and tridymite, read in an archived copy of the Department of Labor and
    Employment's own file, which the page says. Two shops in Quezon City, Tahanan Pottery and
    Odangputik Pottery (clay and ready-made glazes).
  - **Vietnam:** 113, 114 and 115 are read with their roles on official pages, so the caution that
    they were not is gone (the `reported` status with it); calls are free, and while the numbers
    merge into 113 (planned for 2027–2028) all three work. QCVN 12-4:2015/BYT read in the Official
    Gazette, so verified; its note no longer says its test method is required. Dust masks FFP2 and
    FFP3 (TCVN 13409:2021, the same as EN 149), read secondhand.
  - **Japan:** #8000 is answered by nurses or doctors, and the prefectures' pages read say the
    advice is free and the call is paid by the caller. The food note gives the 2025 revision's dates
    and the transition to 2030, and that the 2008 limits did not change. The firing guide adds how
    JIS R 2204, a laboratory standard for refractories, sets SK cones (marked face at 80°, foot about
    4 mm deep), said to be a test, not a rule for pots.
  - **Türkiye:** UZEM (114) is free, around the clock, for the public and health workers, from
    official government pages.
  - **South Korea:** no change; there is still no national public poison line.
- **The privacy notice says what connecting an AI app means** (a new section, "Connecting an AI
  app", with the ADR 0024 notices): what is kept for each connected app (its name and address as
  it gives them, where it sends you back, what it may do, its dates, its codes and tokens only as
  hashes, what it did), that Glazecalc's server fetches an app's details from the app's own
  address and keeps them 1 to 24 hours in memory, how long each part lasts (60 days from the last
  renewal for an app that reads, 90 days from the yes for one that may change records, 7 or 30
  days for an app that registered itself), how to end a connection, and that the app answers for
  what it does with your records under its own privacy policy. It also names the shelf's list
  before its last change, kept for one Undo. The terms of use add that connecting an app is your
  choice and that you answer for what an app you allow does in your account. The record of
  processing (docs/processing-record.md) has a new activity, Connected AI apps, and names AI apps
  as separate controllers, with no new processor. In English at first, now in every language.
- **MCP `check_limits` follows the account's own limit set.** Called with a personal access token
  that may read preferences and no `limitSet`, it checks against the limit set saved in the
  account's settings (the recipe page's own, Hesselberth & Roy's until changed), as `get_recipe`
  does; with no token, or a `limitSet` given, nothing changes ("glazecalc" is still the default
  without an account). Its description says so.
- **SK and Orton cones are matched by Kyoto's same-kiln table** (docs/adr/0021-recipe-firing.md, amended): the
  conversion beside a recipe's cone, and an assistant's search across the two scales, now use the Kyoto municipal
  institute's own Orton column, bent in the same kiln at the same rate as its SK cones, instead of Orton's chart at a
  different heating rate. Orton 4 is now SK 7 (was SK 8) and Orton 6 is SK 9 (was SK 10); SK 7, 9, 11, 13 and 14 and
  Orton 8, 11 and 12 now have a match. The firing guide's Kyoto cones paragraph says so (in English at first, now
  in every language).
- **Guides end with "More guides"**, links to the other guides with their summaries, drawn into the prerendered page so
  search engines follow them. The home safety guide is called by its own title, "Don't poison your family", in the
  guides list, the "More guides" block and its page title too (the owner's choice, in every language: each language's
  own title for the guide).

- **The recipe page's firing, less repeated and shorter on a phone.** When the firing block has a
  cone, the limits panel says "From the recipe's firing: Mid fire" as text, with "Choose another"
  to bring back the picker (now labelled "Limits for"); the cone check line is unchanged. The firing
  block and linked firings fold under a "Firing: cone 6, oxidation" summary ("Firing: not set"
  when empty): open when empty and on wide screens, closed on a phone once a firing is set.
- **A new firing log starts with Time, Temperature (°F or °C as you read temperatures) and Cone**,
  each removable; logs already saved are unchanged. The duplicate "Add a field above" line is gone.
- The settings labels for how you fire read "Orton cones", "SK cones, JIS R 8101" and "Temperature,
  as a kiln controller's program". In English at first, now in every language.
- **One limit on what an account keeps.** An account keeps up to 100,000 records of every kind
  together (recipes, materials, notes, firing logs and the rest), in place of 2,000 of each kind;
  `ACCOUNT_MAX_RECORDS` still sets another. Trials keep their own limits.

- **One email after a password reset.** A reset stops the account's access tokens and connected
  apps, unlinks Google and GitHub, and stops its share links, all in the same step, and its notice
  lists what it stopped, a line for each (with how many tokens, and which providers to link again);
  a reset that stopped nothing sends the changed-password email, in the account's language, as
  before. Sign out everywhere stops the tokens and the share links too.
- **Easier to find your way**, from a review of the app's usability (2026-10-16):
  - **The menu says "Account"** (or "Trial account"), with a round initial and the email in small
    text under it, and turns the palette's color when hovered or on the account page, like the other
    links. On a phone it comes first after the pages, beside Sign out, and the initial shows beside
    Menu too; a long email shortens with an ellipsis, and between a phone and a wide screen
    "Account" stands alone. Home has an "Account and settings" card.
  - **A new account is welcomed on Home**, once, with "Start your first recipe", and asked to open
    the emailed link until it has.
  - **The account page lists its sections at the top**, each a link to its heading, so the
    password, two-step sign-in and deleting are a tap away; and its buttons are plain, the filled
    one kept for the main action of a step under way.
  - **The footer's languages are one line**, "Language: English", that opens the list.
  - **On a phone**, every button and menu link is a finger's height (44px), and text in fields is
    16px, so iPhones no longer zoom into a field.
  - **Two-step sign-in** shows On or Off beside its heading, says "9 of 10 recovery codes left",
    names its two buttons that remove the app apart, and asks for the code in a box the code's size.
  - **Sign-up** no longer shows the password hint under the problem that says the same.
  - **While a sign-in waits for its second step**, the menu no longer offers to sign in again.
  - **The recipe page starts with your saved recipes**, newest first, each with its date, a count
    and a filter once there are more than five (the first eight, then "Show all"). A recipe's name
    opens it; "Show details" shows it, and Print, Compare and Remove (last, in the danger color) are
    under "More". Home's Recipes card opens at them.
  - **The recipe page's help is one line**, "How the recipe calculator works", unless the account
    has no recipes yet; opened or hidden, it stays so on every device, kept with the account's
    settings. The privacy page lists it with the other settings.
  - **Materials and Additives start with your own**, saying so when there are none yet, then
    the form to add one, laid out like the recipe and account forms (labels above the fields, in
    sentence case, without colons), then the standard list: four columns (name, weights,
    analysis), each record's notes, formula, substitutes, source and hazards under "Details", and
    the first 25 until "Show all" or a filter.
  - **Firing logs and Notes look like the rest of the app**: each field's label above it, in
    sentence case and without colons; a saved firing is headed by its title ("Fired in Car kiln on
    …"); and each says what to do while it is empty ("None yet", "Add a field above, then add
    rows", and "Add a field first" beside the row button until there is one).
  - **The editor's heading is the recipe's title** ("New recipe" until it has one), and its button
    says "Start a new recipe".

- **The session cookie is `__Host-glazecalc_session` in production, and the older
  `glazecalc_session` is no longer read there**, so a cookie set for the whole domain by a
  subdomain or a network faking one cannot sign a browser into someone else's account. Everyone
  signed in signs in once more after this release; the older cookie is cleared, as the site set
  it and as set for the site's domain, whenever a session is set or ended.
- **The Docker image's dependency and client build stages run on the build machine's own platform**
  (`--platform=$BUILDPLATFORM`), so a cross build for arm64 needs no emulation for the Angular
  build. CI builds each platform natively, so its images are the same as before.
- **Lora, served with the app**, for every heading and paragraph, with Noto Serif for what Lora lacks
  (Greek, and the subscripts of formulas such as SiO₂). A page now lays out the same on every device
  instead of in each one's own font, and the browser tests measure what people see.
- **The browser tests run in Playwright's own image**, in CI and in `npm run test:e2e:linux` alike, so
  a layout that passes locally passes in CI.
- **Plainer English where translators misread it**, in the guides, and every language with it:
  cooking ware of any size is in the food-contact category (not only over 3 L); small children and pets
  cannot understand a warning sign, so keep them behind a locked door (not only those who cannot);
  be there when the firing ends, rather than for all of it; keep cats out of the studio (read as
  "outdoors"); and a test tile on a kiln-washed shelf.
- **Shave shortly before you work**, the safe-mixing guide now says: shaving that morning does not meet
  the 8- or 12-hour guidance for an evening's work, as the guide had claimed. In every language.
- CI runs on Ubuntu 24.04 (26.04's kernel stops MongoDB 8 and later), image builds and deploys on
  26.04, each named rather than `ubuntu-latest`, so a new Ubuntu (and its fonts) comes by choice.

- **The recipe page, rebuilt for entering recipes quickly:**
  - The unity formula updates as you type, beside the recipe on a computer and in a line under it
    on a phone; there is no Compute button.
  - Materials and additives are added from a library with separate tabs for your own and the
    standard ones, each a whole list with a filter; one click adds, and the cursor goes to the
    amount.
  - Each material shows its share of the batch, with the total under the list.
  - Change the scale: to percent, to the smallest whole parts (3 flint, 2 dolomite, with exact
    amounts kept for the rest), or to the grams of a batch. New amounts keep up to five decimal
    places, so small ones are not rounded away. An amount that is not a number stops it, rather
    than the proportions changing around it.
  - Each colorant or additive is given as a % of the base, in parts or in grams. When the scale
    changes, a percent stays as it is; parts and grams change with the base. Recipes saved
    before read as percent.
  - Save keeps the recipe on the page and saving again updates it; "Save and add next recipe" starts a
    new one; "Save as a copy" keeps the original; Open brings a saved recipe back to change it,
    asking first, at the top of the editor, if there are changes not saved. Why a save did not
    happen shows beside the buttons. Changes made while a save is on its way still count as not
    saved, and a save that returns after another recipe was opened is not tied to it.
  - Instructions at the top of the page, which can be hidden; the browser remembers, and a link
    brings them back.
- On a phone, visitors can sign in from the header without opening the menu.
- **Removing a saved record** (a recipe, material, additive, firing log, note or advice) works
  the same on every list. Each record has its own Remove button, which asks first, in place,
  and says what else changes. The question starts on Cancel, Escape closes it, and once the
  record is gone the focus moves to the next one. Several can be removed at once; if one cannot
  be, the question says why. This replaces a toggle at the bottom of each list that showed a
  button on every record and removed with one click. The messages name the record: Removed
  "Celadon".
- Messages are announced reliably by screen readers, and a new message about saving or removing
  replaces the last one on the same subject instead of clearing the others.
- Chemical formulas show their counts as subscripts everywhere: the oxides of each material and
  additive (P₂O₅, not P2O5), the oxides chosen for a new one, raw formulas, and error messages.
  Formulas can be typed with plain numbers (CaCO3, 2CaO•3B2O3•5H2O) and show as CaCO₃ and
  2CaO•3B₂O₃•5H₂O; coefficients and analysis amounts stay as they are.
- The formula of each of your own additives is shown in your list; it was saved but never shown.
- A test checks every standard material's raw formula against its oxides and LOI.
- Standard materials, checked against manufacturers' data sheets and ceramics references:
  - Custer Spar is Pacer's typical analysis with its iron and LOI, and is marked discontinued
    (Pacer closed in October 2023), with G-200 EU and Mahavir as substitutes.
  - "Magnesium Carbonate" is renamed for what it is, magnesite; Light Magnesium Carbonate,
    which potters usually buy (43.1% MgO, not 47.8%), is added.
  - "Calcium Borate" is renamed Colemanite (theoretical), and Colemanite (commercial) is added
    from Etimine's analysis: about 40% B₂O₃, not 50.8%.
  - Spodumene is labelled theoretical; China Clay is noted as theoretical kaolin; Cornwall
    Stone is noted as no longer quarried.
- Standard additives:
  - Zircon (zirconium silicate: Zircopax, Superpax, Ultrox and others) is added; recipes that
    say Zircopax mean it, not zirconium oxide.
  - Titanium dioxide is added as an additive as well as a material.
  - Cobalt oxide is Co₃O₄, as sold, and black iron oxide is Fe₃O₄ (magnetite). "Magnetic
    iron" was the same product and is merged into black iron oxide.
  - Notes are corrected from ceramics references and safety data sheets. The temperatures
    that came from an older book are replaced: cobalt oxide becomes CoO at 900–950 C, not
    800 C; manganese dioxide never becomes MnO in air; black copper oxide melts at about
    1326 C; copper carbonate decomposes from 290 C rather than melting; tin oxide melts at
    about 1630 C; the 932 C given for praseodymium oxide was the metal's melting point. Cobalt
    oxide is about 1.5 times as strong as cobalt carbonate, not 1.4. Hazards follow current
    classifications: praseodymium oxide is an irritant, not "very toxic"; cobalt and nickel
    compounds are carcinogens by inhalation.
- `npm run seed` removes standard records that are no longer in the data files.
- **Your settings are stored in your browser only when you change them there,** not copied at every
  sign-in. Signing out takes the account's copies off the device, and deleting the account removes
  them all.
- **Stricter security headers:** pages load nothing from other sites, and signed-in answers from the
  server are never cached.
- **Logs are kept for a limited time:** the web server's for 14 days, the system's for 14 days, the
  containers' by size. A failed email logs only its error code, and the database no longer logs
  queries.
- **The database requires a password,** even on the server's own network.
- The unused `settings` field is gone from accounts.
- Dependency updates: Angular 22.2, Playwright 1.64, Mongoose 9.11, nodemailer 10 and others; the
  Node types stay with Node 24, the version the app runs on.

### Fixed

- **Found by the 1.0 tests** (each fixed with a test that fails without the fix):
  - The share link's "Show the recipe's notes too" box, clicked while a link was being made, stayed ticked though the
    link was made without the notes; it now ignores the click until the link is made.
  - Replace lead, Match with what I have and working a swap out again said why they could not go on only in the box
    for discontinued materials, so on most recipes the button did nothing visible; the reason now shows either way,
    and in the compare view too.
  - A price typed while the one before it was being saved was wiped when that save came back, and never saved.
  - "Use it in a recipe" on a material's page and "Open this recipe" on a famous glaze's page passed through the
    sign-in page while a trial started, leaving it in the tab's history.
  - Similar materials and Replaces on a material's page had a space before each comma.
  - The offline copy's "keep for" list showed a time it could not save, until the next visit showed the old one.
  - After signing out, the next account to sign in on the same tab saw the last one's connected apps and token
    count until its own loaded, or for good if that failed; both are forgotten when the session ends.
  - After a sign-in during which the browser could not open the offline copy's database, the account's own copy
    stayed locked at its later sign-ins until it was turned on again; the next sign-in now shows it.
- **Found by the 1.0 review of the chemistry** (four reviews against primary sources: CIAAW's atomic weights,
  Digitalfire, Hesselberth and Roy, Orton's charts and Brongniart's formula; each fixed with a test that fails
  without the fix):
  - A substitution whose alumina was as low as the old recipe's still said there was too little: the check for what
    the old recipe already had compared the wrong way round. It now stays quiet when the new recipe has as much as the
    old, or nearly.
  - A material saved with its oxides as "Percent" was worked out as moles. The server now keeps percent or molecular,
    in lower case, and refuses anything else, and the chemistry reads the two in any case.
  - Barium had no warning: from BaO 0.2 in the unity formula one now shows beside lead's, and from 0.4, after
    Digitalfire, it says the glaze is likely to leach. The "Contains lead" warning looked only at the base materials,
    so lead added as a colorant gave none; it now counts the additives.
  - Katz's "too little boron" warning came up on lead and alkaline glazes, which melt without boron; it now leaves them
    out, as the cone check does. A firing given as null was read as 0 °C, so the boron check asked for 2.61 B₂O₃; a
    firing that is not a number is now unknown.
  - Colorant oxides count as fluxes, so silica and kaolin with 5% cobalt carbonate came to CoO 1 and SiO₂ 32 without a
    word. They stay fluxes (ADR 4 says so now), and the unity formula warns when colorants are most of the flux or
    silica is over 10, which no famous glaze or example reaches.
  - A potter's own clay and whiting have no category, so the clay checks did not count "My EPK" as clay; a material
    with no category is now known by its analysis.
  - The unity formula read "1e1" as 10, "0x10" as 16 and true as 1, though the recipe page calls them invalid, and an
    LOI or molecular weight it could not read ("43,97") was taken as left out, so a whiting typed with a comma lost its
    whole LOI. Both are now refused, and an LOI and molecular weight more than half a point apart give a warning.
  - Material names in Japanese, Chinese or Russian all came to the same empty key, so looking one up found another
    material; names now keep the letters of every script.
  - Target & Solve and the tools worked a recipe with no flux at all to a unity formula of zeros, and two formulas with
    no flux were called close; they now say there is no unity formula, as the recipe page does.
  - When the work allowed ran out while raw clay was being held, a match could keep the answer with more raw clay
    without saying it had been cut short; it now says so. A material used in a match could end under its least
    (about 0.5% of the batch where the app promises at least 1%, in about 1 in 100 solves); every material used now
    keeps its least.
  - Target & Solve's recipes could add up to 99.9 or 100.1, about a quarter of them; they now add up to 100. A
    potter's own material with no oxides became filler under the clay hold, a quarter to half of the batch, and a cap
    on an amount and a cap on a share together could be broken threefold while the report said it held; both are
    fixed.
  - What a material supplies could be named in a different order in Safari than in Chrome and Firefox, and oxides tied
    in the closeness report in a different order in some languages; both are the same everywhere now. The solver gives
    a sound answer for a material with no oxides, where it gave NaN.
  - Suggest amounts' plan ranked choices with no limit on its work, and the tools for AI assistants gave the amounts
    less work than the page did, so the two could differ; the ranking now stops with the work, and both give the
    amounts their own.
  - Paste-in: a long run of spaces froze the import page (50,000 characters, about 14 seconds); lines are now read in
    linear time. "Silica 1 500 g", with the thousands set apart by a space, was read as a material named "Silica 1" at
    500 g: where the reader's language writes thousands that way it is now 1,500 g, and elsewhere the page asks. For a
    reader who writes decimal commas, "Silica,30,5" under a heading row was joined into 30.5; each cell is now its own
    column.
  - Paste-in also lost lines ending in a full stop ("Silica 30."), with the Arabic percent sign or thousands mark, a
    percent sign before the amount ("%20") or the units 克, 公克, 公斤, 千克, 部 and 그램, each splitting the recipe in
    two; read "Fired at 1220–1260 °C" as 1260 °C, "cone 05½" as 05, "Fire to cone 6" as a material and "Bisque to cone
    04, glaze fire to cone 6" as cone 04; and matched a long paste's names at about 14 ms a line. All are read right
    now, ten times faster, and cone 05½, which Orton makes, is a cone everywhere.
  - The tools for AI assistants refused a cone written "^6", "Δ6" or "C/6", and read "SK 8" asked as an Orton cone as
    Orton 8; they now read a cone with the app's own reader. "Potassium carbonate" now finds Pearl Ash.
  - One name meant two materials: the chemistry's built-in formula materials shared eight names with real products in
    the library, so "Potash Feldspar" was K₂O·Al₂O₃·6SiO₂ on the start page and Potclays 3426 in the calculator. They
    and kaolin are now named "(theoretical)". Six generic words in paste-in never offered their choice, because a
    record had the word as a name: that record is now Nepheline Syenite (typical), its old page address goes to the new
    one, and "Sodium feldspar", "Calcined China Clay" and "Zirconia" offer a choice.
  - A material's page said the equivalent weight is the grams that hold 1.0 mole of flux even for silica or China Clay,
    which have none, gave EPK's 9,840 g with no word on why, and called an analysis with no flux "per formula as
    written"; the figures are unchanged, and the sentences now say which each is, in all 57 languages.
  - Zirconium's atomic weight is CIAAW 2024's 91.222, not 91.224, and the tests name CIAAW 2024. New regression tests
    work the README's Leach 4321 out without the library and hold Digitalfire's G1214M to its published unity formula
    and expansion.
  - Found again by an independent verification of these fixes, and fixed: paste-in misread names ending in a number
    where thousands are set apart by a space ("Minspar 200 300 g"), a slow-cool range over the peak, a cone written
    before "bisque", decimals under a two-column heading, "0.500" as 500, fractions, Arabic percents and headings in
    other languages, and now asks only when a line is truly ambiguous; blends kept the first corner's chemistry for two
    lines of one name; shared caps are kept exactly and a cap that cannot be kept is said to be broken; Match and
    Suggest keep a recipe's own small amounts, add up to its total and keep very small batches; whiting, not
    fluorspar, brings calcium; a shelf of more than 60 materials is screened to the 40 that matter, so a whole shelf
    (up to 500) gives a close match; barium is cautioned past BaO 0.10 (Digitalfire's figure) and zinc and the other
    limits are read as shown; a newly crossed limit is no longer hidden as "already"; tiny amounts are never written
    "1e-7"; the Stull chart's edges, slurry under a litre, Keep the colour's clay, cone 05½'s source and the no-flux
    messages are right.
- **Found by the 1.0 security review of the tools for AI assistants and the OAuth server** (each fixed with a test that
  fails without the fix):
  - The tools that fit amounts could hold the server for everyone, with no account: `solve_target` with 60 of the
    library's materials and a 13-oxide target took 7 seconds, with 80 it took 93 seconds, and `suggest_substitutes` took
    30 seconds on a 40-line recipe. A search now does at most about a second's work (`lib/chemistry/fit.js` `WORK`,
    counted, not timed, so the page and the server answer alike) and past it gives the best it found and says so
    (`cutShort`). The same answers come sooner, bit for bit, the famous glazes' versions included (shino from the EU's
    library: 5 s to 0.7 s). `match_from_materials` and `solve_target` take a whole shelf (up to 500 materials; they took 100) within the same
    work, and everyone without an account together may have at most ten such searches' work
    done a minute.
  - The approval page showed a recipe's lines by name and amount only, so a change that kept "Custer Spar 30" but gave it
    the analysis of lead oxide looked like no change. A line whose chemistry changes now shows its oxides before and
    after, a new line given by its own analysis shows them, and an undo of a record or of the shelf shows what it puts
    back.
  - An app's address (CIMD) was looked up on the four threads that also check passwords, and outside the fetch's time
    limits: a name whose server never answered held a thread, and one authorization 18 seconds. Names are now looked up
    with c-ares within the fetch's time, and every fetch one request makes shares 5 seconds.
  - A token's request to take a material off the shelf could name one material for approval and take off another; the
    approval now names the one it changes.
  - `/oauth/authorize` sent a browser straight on to any address a self-registered app gave, with `prompt=none` or a
    start without PKCE. Those errors, and any other before the person's yes, are shown on the site's page unless someone
    has a working connection to the app.
  - Smaller: a connected app's token is refused at `GET /api/pending-changes/:id` (it asks the MCP endpoint), "ask
    before removals" now asks before undoing the shelf's last change, and an app can no longer be named by an address on
    this site.
- **Found by the 1.0 security review of accounts and records** (each fixed with a test that fails without the fix):
  - After a password reset, a passkey alone no longer signs in until a sign-in with the new password and a second step
    (the sign-in page says so), and a passkey alone never cancels a request to turn two-step sign-in off. Someone who
    knew only the password could add a passkey while two-step sign-in was off, keep signing in with it after the owner's
    reset, and so stop `clear_mfa.ts --clear`.
  - One account could hold the server's memory and fill its disk. A record now holds at most 1,000 items in a list,
    100,000 characters in a text, 16 levels and 256 KB (nesting past MongoDB's 100 levels was a server error), and an
    import body at most a million lists and objects. The record lists and Download my data are sent a record at a time,
    and the data file is no longer indented. Changes made on the website are limited to 300 a minute and 10,000 a day
    per account, and production's app is held to 512 MB with a 256 MB heap.
  - The spreadsheet downloads let a formula through in a list (a recipe's notes, a material's analysis) and after a
    minus (`-1+HYPERLINK(...)`).
  - Password sign-in counted an IPv6 address with its /56; it now counts the /48.
  - Reading records had no limit (found by code scanning): every request to the API now counts against a ceiling of
    1,200 a minute per address, under each route's own limits.
  - The import answered 500 for a preference named like something every object has (`toString`, `__proto__`), and a
    crafted `/#//` link stopped the app from starting.
- **Found by the 1.0 security review of the deploy and supply chain:**
  - Deploy started on any successful run named Publish image on a branch named master, so a fork's pull request could
    start a production deploy of an older image (still behind the reviewer's approval). It now starts only on this
    repository's own run of `publish.yml`, and a typed tag is checked before it is used.
  - Deploy staging accepted a pull request's ref (`refs/pull/<n>/head`), so a fork's commit could have been staged, with
    its scripts run as root on the shared instance once approved. Pull request refs are refused, and only commits on
    this repository's branches are staged.
  - IndexNow runs, and keeps its last commit, only for a deployed commit on master, and reads that commit only as a full
    SHA. The sitemap's addresses are decoded once.
  - nginx passed on a client's X-Forwarded-Host and Forwarded headers. X-Forwarded-Host is now the Host and Forwarded is
    dropped, in production and on staging.
  - Docker and containerd, from Docker's own repository, were left out of the automatic security updates. They are in
    them now; an existing instance gets the setting by hand (`deploy/README.md`).
  - The mail forwarder passed on mail with a forged From as if from its sender. Mail that fails DMARC is now dropped
    when the sender's domain asks for that, and otherwise arrives marked "[Failed DMARC]", with SES's results for the
    original kept as `X-Original-Authentication-Results`.
  - The nightly backup and a restore passed MongoDB's password on the command line; it now goes in a config file read
    from the shell, or in mongosh's sign-in script.
  - Smaller: the Dockerfile no longer pulls its frontend by tag, CI's MongoDB is pinned by digest as Compose's is,
    Dependabot's npm updates wait a week, go-live takes only language codes, and the prerender's inline-script check
    reads tags in any case.
- **The tools CI installs apart are past their advisories:** the MCP conformance suite and Inspector take hono 4.13.16
  and @hono/node-server 2.1.6 (Dependabot's two open alerts, and five moderate ones for hono), and Lighthouse CI takes
  basic-ftp 6.2.4. A moderate advisory for the minimatch bundled inside aws-cdk-lib has no fix to take yet; the
  Infrastructure workflow says why it does not reach this setup.
- **The deploy docs say what the AWS setup does**, found while the CDK stacks were held to it: which documents name
  the account and region, the mail documents in the file table, what the operator may create without the
  `app=glazecalc` tag and do to the old servers, the instance role reading dumps to restore one, the staging tags the
  role accepts and the order of build and approval, production deploys starting by themselves after Publish image,
  and the mail bucket aborting unfinished uploads after a day.

- **Numbers and dates in a language the browser lacks**: Google Chrome 156 and Playwright's Chromium have no Intl
  data for Nepali, Sinhala or Odia and only part of Punjabi's, so live Odia and Punjabi pages showed English dates
  ("October 3, 2026", or "2026 M10 3" in Punjabi) and Punjabi numbers grouped 1,234,567.5, and Nepali's Devanagari
  digits did not show. The build now writes what the app formats in those languages from Node's Intl
  (`scripts/locale-fallback.mjs`, 14 kB of data), and the app writes from it wherever the browser lacks the
  language or writes it otherwise than Node (`lib/regions/locale-fallback.js`), so each page shows its own month
  names, digits and grouping, and matches the prerendered page; the Digits setting works as before. A server test
  fails if the data and Node's Intl part.
- **Buttons are named by the words they show** (WCAG 2.5.3, Label in Name; found by axe-core 4.14, 2026-11-02). The
  Add buttons in the recipe page's lists of materials and additives, and the swap report's Add it, were announced as
  "Add Silica" and the like while they showed the name, its status and "+ Add"; each one's name is now its visible
  text. The swap report's "Leave it out" and "Use it instead", and Solve for a target's "Leave it out", are named by
  their own words too, with the line they act on as their description. The five spoken labels are gone from all 57
  languages.
- **Bengali no longer writes dissolving as melting**: two material notes and the glazing basics guide's paragraph on
  leaching said a glaze or frit "melts" where the English says it dissolves. Found by the Kannada review; Hindi, Urdu
  and Marathi were checked and did not have it.
- **Hindi and French messages written for exactly one stay so**: their `one` plural form takes 0 as well as 1, so
  the six messages whose English means a single thing ("your passkey", "your access token", "it") now give that text
  for 1 only (`=1`), and a count of 0 reads as the plural. A server test keeps every such message so in each language
  whose `one` takes 0.
- **Vanadium oxide's H361fd reads as the GHS words it stands for**: "suspected of damaging fertility or the unborn
  child", where the library said only "fertility and unborn child". Every language has its official wording: the
  CLP's Annex III (H361) in the EU's languages (Estonian and Latvian keep H361fd's own two sentences, as their style
  sheets ask), JIS Z 7253 in Japanese, Oman's 2024 GHS guide in Arabic, and the forms the national GHS texts and safety
  data sheets use in the others.
- **The tests' fake sign-in provider (`OAUTH_TEST_BASE`) is taken only with `NODE_ENV=test`.** It
  was taken whenever `NODE_ENV` was not `production`, so a stray setting on a server started another
  way would have sent sign-in, and the ID tokens' keys, to another address. The server now will not
  start with it set and `NODE_ENV=production`, and logs a warning when it is on.
- **An access token that does not work is answered 401, even past its address's limit.** Past 30 in
  15 minutes from one address the answer was `429`, which tells an app to wait, so an assistant
  behind a shared address (Claude's, ChatGPT's) could not refresh or sign in again. It is now `401`
  with the same `WWW-Authenticate` challenge (`/mcp`) or RFC 6750's (`/api`), the words saying to wait.
- **Two ways round the consent page for AI apps closed** (docs/adr/0024-authorization-server.md, "An
  outside report"). An app may no longer send its answer to this site's own addresses, where the page
  would have named glazecalcapp.com as the place the answer goes. And Allow takes a click only once the
  page has been in front for a second, so a click meant for something else (the second half of a
  double-click on another site that brings the page forward) cannot land on it.
- **Sign-in keeps the page you were going to.** "Create a free account" and "Sign in" on the sign-in and
  sign-up pages carry `?next=` (this site's pages only) so an AI app's consent page is not lost; and a
  session that has gone stale sends you to sign-in with the page you were on, which you come back to.
- **A sign-up keeps that page through the menu and the confirmation email.** The menu's "Sign in"
  and "Create a free account" links carry the sign-in or sign-up page's `?next=` as well. A sign-up
  sends it to the server, which puts it in the confirmation email's link after the token
  (`/confirm-email#token=…&next=…`), without its language, and only when it is one of the app's
  pages (checked as for a provider sign-in, `nextPage` in server/lib/pages.ts); the page checks it
  again (`sameSitePath`). Once the address is confirmed, the page goes there: at once when signed
  in, through the sign-in page otherwise. So an AI app's consent page, which needs a confirmed
  email, is not lost on the way. A trial kept as an account, and a provider sign-up whose email
  still needs confirming, do the same; the link sent again from the account page has none.
- **Romanian emails write their counts as Romanian does:** "30 de zile" and "24 de ore", but "7
  zile" and "1 zi". The mailer gives those emails the number and its noun together, chosen by
  Romanian's plural forms; the texts had "{days} zile" and "{hours} ore", wrong from 20 on, and
  "{days} de zile", wrong below 20.
- **English made plain where the translators found it unclear** (each translated again in
  the next wave): the privacy notice says access tokens and connections are kept until they expire
  and then for 30 days more, not "up to" 30; Taiwan's emergency note says plainly what 112 does
  when a mobile phone has no signal; the firing guide's kiln-watch line says to stay nearby and
  check the kiln while it fires, and to fire only when an adult will be home and awake through the
  whole firing, as the home-safety guide does; the recipe page's dust line says you must keep the
  dust out of your lungs; the safe-mixing guide quotes the University of Utah on lead in the kiln
  as its page now reads ("vaporizes at a relatively low temperature"; fired to stoneware
  temperatures, "the lead will vaporize"), instead of "lower temperatures" lower than nothing
  named; and Vietnam's silica note says how a measurement is compared with its limit.
- **Indonesian says "catatan" for a record throughout:** the older server messages, the privacy
  notice's Trash line and the Empty Trash question still said "item".

- **The OAuth authorization server, after its security review** (docs/adr/0024, "Review fixes"):
  addresses under `/oauth/` answer only as written (`/oauth/REGISTER` or `/oauth/register/` no
  longer slip past the registration limits); fetches of apps' documents (CIMD) are limited per
  address and per host as well as for everyone, and an app someone has connected keeps working
  from a copy of its document kept with the connection, whatever else is fetched; refused
  registrations no longer count towards everyone's day; the guard blocks IPv4-compatible and SIIT
  IPv6 addresses; and the consent API hands the authorization server the site's own host and scheme.
- **A test of the sign-in notice email no longer fails now and then under load.** The app sends
  such a notice after its reply, so a busy machine could be slow to write it; the mail helper for
  tests now waits for sends in progress (`mailer.idle`) and for up to 10 s, and the test timeout is
  15 s. Test-only; the app sends the same mail.
- **nginx's logs are rotated and deleted after 14 days, as the privacy notice says.** Debian's cloud
  image has no logrotate, and the instance was set up without it, so nothing was ever rotated:
  `setup-instance.sh` now installs it, and a deploy installs it on an instance that lacks it.

- **Two guide corrections, in every language:** the glazing guide no longer suggests blowing or
  dry-brushing dust off bisque, which puts silica dust in the air; it says to wipe it with a barely
  damp sponge, as the safety guide does. The firing guide's cone clock now reads as Orton's chart
  and FAQ do: the end point is the tip level with the base, a cone touching the shelf is at 6
  o'clock, and Orton counts anywhere from 5 to 6 o'clock as properly fired.
- **The compare table's headings no longer have wide gaps between words** ("Satin white"): the
  numbers' tabular figures are kept to the number cells, as in the printed recipe, the guides'
  tables and the landing page's example.
- **On a phone, setting up an authenticator app** keeps the step's number beside the first line of
  its label when the label wraps.

- **Sign-in email addresses are no longer written to the web server's log.** Signing in sends the
  address as the HTTP Basic user name, which nginx's default log format recorded beside the IP
  address; its own format now leaves the user name out.
- **The example beside "Specific gravity"** in Settings (SG 1.45) is a message, so each language
  writes it its own way (spez. Gewicht 1,45), not in English.
- **From a full review of the project** (eight reviewers by area, each finding checked and given
  a test):
  - **Your work:** the recipe page asks before you leave it with unsaved changes (a link, a
    reload, the language switch, signing out), and says what was lost when a session ends. The
    materials on hand list is no longer emptied after a failed fetch.
  - **Numbers your way:** a print batch, a material's analysis and colorant amounts are typed and
    shown the reader's way (5.000 g in German no longer prints a 5 g batch); "1e3" and "0x10" are
    no longer counted as amounts.
  - **Security:** no open redirect through `/en//`; a path with `$` or many dots can no longer
    rewrite the page or stall the server; a reset link stops working when the email changes; the
    reset limit is per hour as documented; accounts have a cap of 2000 records of each kind.
  - **Pages:** an unknown address answers 404, a trailing slash redirects, and link previews are
    in the page's language. A new page opens at its top with the focus on its heading, and a
    guide's section links can be copied and shared.
  - **Suggestions:** "would bring it a little closer" lists only materials that do, and shared
    caps (whiting and dolomite at low fire) are met exactly.
  - **Library:** common colorants (cobalt, copper, chrome, iron oxide and more) are listed in
    every region, not only the US and UK; Ireland's library follows the UK's; old materials swap
    to one sold in your region; your own material wins over a standard one of the same name.
  - **Deploys:** a failed deploy rolls back to the image that was running; a nightly backup is
    uploaded only once complete; self-hosted email settings reach the container.
  - **Text:** "by 1999" no longer shows inside translated sentences, apostrophes show once, and
    server field checks are translated.
- **Library data, checked against data sheets and safety sheets:**
  - Every material and additive now has a hazard line from its safety data sheet (47 had none),
    and 18 more sources carry their date.
  - Black cobalt oxide counts as 92.7% CoO with 6.3% lost in firing (it was 90.9% and 8.2%).
  - Potclays' low-expansion frit has 1.1% lithium oxide, not 0.1%: Potclays' own 2010 sheet
    prints 0.10, but its formula on the same sheet gives 1.06%. CTM's calcium borate frit uses
    the analysis CTM printed from 2016 on.
  - Better sources: Potclays' own 2010 frit sheet for its four frits, Carl Jäger's data sheet
    for Kaolin 233, and Hans Wolbring's formulas for Vibrantz 90368 and 90328; nine more sources
    carry their date. Potterycrafts' 2025 sheet shows its potash feldspar is now Sibelco's
    Norflux K 11, which is marked as sold in the UK.
  - Veegum T has its own magnesium-rich analysis instead of bentonite's.
  - Discontinued years for Kona F-4 (2009), Oxford Spar and lepidolite (by 1997), Godfrey Spar
    (by 1999, and a potash feldspar, not soda), CTM's calcium borate frit (by 2025), Laguna
    Borate (2012) and Boraq (by 2018).

- Corrected from data sheets:
  - Cobalt carbonate is 58% CoO.
  - Copper carbonate is 70% CuO.
  - Rutile is about 95% TiO₂ with under 1% iron.
  - Manganese dioxide ore gives about 61% MnO.
- The nickel note's unsupported "unstable above 1200 C" is gone.
- The tables of materials and additives styled the text inside each cell as a cell of its own.
- Oxford Spar's analysis had a quarter less silica per unit of flux than the published one;
  it now uses the published analysis, and is marked discontinued.
- A material with a trace oxide, such as 0.04% Fe₂O₃, no longer warns that its stored
  equivalent weight is wrong: the 4-place rounding of tiny amounts set it off.
- Rutile was entered as one FeO to each TiO₂, which is ilmenite. It is now titanium dioxide with
  some iron: 0.05 Fe₂O₃ to each TiO₂, about 9% iron oxide by weight.
- Praseodymium oxide is Pr₆O₁₁, the form sold for stains, not PrO₂.

### Removed

- `Outbox.remove()`, which nothing called: clearing the offline copy deletes its waiting changes itself.

- `.git-blame-ignore-revs`: the reformat it named was squashed into the 0.3.0 merge.

## 0.3.0 (2026-10-05)

### Added

- **Try it now:** visitors can use the whole app as a trial with a generated name ("speckled
  quiet kilns") and no email, then keep their work by creating an account, or discard it. Trials
  are removed after 14 days ([ADR 7](docs/adr/0007-trials-as-real-accounts.md)).
- A new intro page with a live example (Leach's 4321 celadon worked out in the browser), and
  public About, Privacy and Advice pages.
- A new look: a pottery palette with a dark mode that follows the system setting, a navigation
  bar with a phone menu, page titles, a footer, a logo and icons, a web app manifest, a share
  preview image, a sitemap and `robots.txt`.
- Deleting your account from the account page.
- A logo made from a photo of a gas kiln's burners, and a link to Updraft Pottery Studio, the
  author's pottery, in the footer and on the About page.
- A README with screenshots, an architecture diagram and highlights, and a case study.
- Architecture decision records in `docs/adr/`, and this changelog.
- Structured server logs: JSON lines in production, plain text in development (`LOG_LEVEL`).
- Automated accessibility checks (axe) on every page in light and dark mode, in the browser tests.

### Changed

- Plain URL paths (`/recipe` instead of `/#/recipe`); old links, including emailed reset links,
  still work.
- Changing your email or deleting your account needs your current password.
- The standard materials, additives, advice and recipes lists are public and cached for 5 minutes.
- The server tests run against the app in-process, with one database emptied at the start, so no
  server or port is needed and test files no longer depend on each other.
- **The server is TypeScript** (ES modules) that Node 24 runs directly, with no build step;
  `npm run typecheck` checks it in CI. `server/main.ts` starts it and `server/app.ts` is the
  Express app ([ADR 8](docs/adr/0008-typescript-server-without-a-build.md)).
- One route factory serves the seven kinds of record, and every route uses async/await with errors
  handled in one place. `var` is gone from the JavaScript.
- **Sign-in moved to an httpOnly, SameSite=Strict cookie** that scripts on the page cannot read,
  with a check that refuses changes coming from other sites, and `POST /api/signout`. Responses no
  longer contain tokens; scripts send `Authorization: Bearer`, and the old `token` header is gone.
  Everyone signs in again once ([ADR 5](docs/adr/0005-sign-in-tokens.md)).
- Signing in during a trial brings the trial's work into the account.
- Each material or additive in a recipe being built sits on one line: name, amount, remove.
- Seed data moved to `data/*.ndjson`; `MONGOLAB_URI` is now `MONGODB_URI`.
- Strict TypeScript and strict template checking; the whole repository is formatted with
  Prettier, checked in CI.

### Fixed

- The page no longer jumps while loading (layout shift 0.64 to 0 on the intro page).
- Outlined delete buttons had too little contrast on tinted backgrounds.
- After a deploy, links in a tab opened earlier did nothing, because the old page code they asked
  for was gone; the page now loads afresh instead.
- The intro photo shows fired cone packs; its caption called them glaze flow tests.
- "Skip to content" reloaded the app at the start page; it now moves focus to the page.
- A sign-in that expired while the site was closed left a page full of errors; pages that need a
  session now ask the server first and go to the sign-in page.
- Requests sent at the same moment could store more than a trial's 25 records of a kind; the
  count is now taken in one database step.
- Checking the current password (changing the email or password, deleting the account) is limited
  to 10 tries in 15 minutes per account, so a stolen session cannot guess it.

### Removed

- `index.js` (it only loaded `server.js`) and the 292 KB background photo (now a 35-87 KB WebP).

## 0.2.0 (2026-10-05)

The 2017 app rebuilt and put back online.

### Added

- An Angular 22 client (standalone components, signals, no zone.js) replacing AngularJS, with
  Vitest unit tests and Playwright browser tests.
- A glaze chemistry library shared by the client and the tests, checked against values worked out
  by hand ([ADR 4](docs/adr/0004-shared-chemistry.md)).
- Password reset by email through Amazon SES: hashed, single-use links that last 30 minutes, and a
  notice when a password changes ([ADR 6](docs/adr/0006-email-through-ses-smtp.md)).
- Production on one EC2 instance with Docker Compose, nginx and Let's Encrypt, deployed from
  GitHub Actions through OIDC and SSM with no SSH, with backups, snapshots and alarms
  ([ADR 1](docs/adr/0001-one-ec2-instance.md), [ADR 2](docs/adr/0002-keyless-deploys.md),
  [ADR 3](docs/adr/0003-nginx-and-lets-encrypt.md)).
- A health check at `/api/health`, rate limits on sign-in, sign-up and reset, and a content
  security policy with subresource integrity.

### Changed

- Express 5, Mongoose 9, MongoDB 9 and Node 24.
- Sign-in tokens are pinned to HS256 and carry a version, so changing the password signs out every
  other device ([ADR 5](docs/adr/0005-sign-in-tokens.md)). Passwords are hashed without blocking
  the server.
- Every query is limited to the signed-in user's own records, and mistakes in requests get a 400
  with a message instead of a server error.

## 0.1.0 (2017-06-21)

The original app: AngularJS 1, gulp and webpack, Express 4 and MongoDB, with recipes, materials,
additives, firing logs, notes and advice.
