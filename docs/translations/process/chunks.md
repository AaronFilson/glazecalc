# The parts of Glazecalc to translate

In each path, `<code>` is your language's code. Paths are under {REPO}.

## app

- `client/public/i18n/en.json` → `client/public/i18n/<code>.json` (225 messages): the page titles (`titles`, shown in
  the browser tab, so keep them short), the menu (`nav`), the trial banner, the footer, notices, the oxide names
  (`oxides`: the common names of oxides, such as silica and alumina), the firing log's column names (`firingFields`: a
  kiln log's columns, from the potter's own records: Spy is a reading through the spy hole or peephole; Ring {n} is
  the reading of pyrometric ring n, a Buller's or Holdcroft ring; Probe {n} a thermocouple; Ox Probe an oxygen probe;
  Draw Tile a test ring drawn out of a hot kiln; Pilots a gas kiln's pilot burners; Salt, Soda and Sawdust are kinds
  of firing; keep them short, they head table columns), the glaze colour palettes (`palettes`: names of colour schemes
  for the charts, such as Tenmoku rust and Celadon green), the material categories, the library's regions, a
  material's status, the forms for a material's chemistry, the field checks (form error messages), the shelf ("Match
  with what I have"), the translation notice (`notice`: it says the page was translated by AI; translate it plainly),
  and the unity formula's column heads (`unity`). `meta.description` is the description search engines show (under
  160 characters).
- `client/public/i18n/site/en.json` → `client/public/i18n/site/<code>.json` (89 messages): the landing page, About,
  Privacy (translate faithfully: it describes what the app stores; do not add legal terms the English lacks), the page
  not found, and the advice page.
- `client/public/i18n/account/en.json` → `client/public/i18n/account/<code>.json` (146 messages): signing in and up,
  forgotten and reset passwords, the account page, and Settings (each setting's name, its choices, what saving one
  says, and its help; the lead setting's warning is safety text).

## parts

- `client/public/i18n/library/en.json` → `client/public/i18n/library/<code>.json` (42): the pages for the potter's
  own materials and additives.
- `client/public/i18n/notebook/en.json` → `client/public/i18n/notebook/<code>.json` (62): the home page once signed
  in, the firing logs, notes and the trash.
- `client/public/i18n/guides/en.json` → `client/public/i18n/guides/<code>.json` (118): the list of guides, the notes
  on a guide page, the who-to-call table's headings and labels (`poison`: safety text), how a glaze's density is
  written (`density`: `sg` writes a specific gravity in your language's words or abbreviation, as the glossary gives it (German "spez. Gewicht {value}", Spanish "densidad {value}"); keep `°Bé` and the units as they are; "oz per imperial pint" may be translated), and
  the guides' parts for the reader's country: shops (`shops`), the workplace limit for silica dust (`silica`: safety
  text), the limits on lead and cadmium a glazed piece may release (`food`: safety text; the kinds of piece in
  `food.category` follow your language's official text of Directive 84/500/EEC where it names them) and the closest
  materials sold where the potter buys (`equivalents`, whose `{library}` select takes a code: keep its branches).
  `{region}` is a country's or region's name in the page's language (Hong Kong is a region, not a country): write each sentence so it reads with any of them, and never call {region} a country.
- `client/public/i18n/server/en.json` → `client/public/i18n/server/<code>.json` (63): the server's messages, shown as
  plain text (no tags). The `…-choices` messages answer a setting saved with a value not on its list.
- `client/public/i18n/chemistry/en.json` → `client/public/i18n/chemistry/<code>.json` (21): the calculation's errors
  and warnings, plain text.
- `client/public/i18n/safety/en.json` → `client/public/i18n/safety/<code>.json` (100): the words in the who-to-call
  table for each country (services, hours, notes), plain text. Names of services keep their own language (the
  German Giftnotruf stays German in every translation); translate only the English words around them, such as
  "24 hours" or "children only". Phone numbers are not in this file.
- `client/public/i18n/regions/en.json` → `client/public/i18n/regions/<code>.json` (14): notes in the region data
  (on shops, the silica limits and food-contact rules), plain text; the EU directive's name takes its official form
  in your language. Safety text.
- **The two emails**, `RESET` and `CHANGED` in `server/i18n/mail/en.json` (read them there, but do not edit that
  folder; go-live.mjs writes the language's file):
  write your translation as JSON to
  `{SCRATCH}emails\<code>.json`,
  shaped `{ "reset": { "subject": "…", "text": "…" }, "changed": { "subject": "…", "text": "…" } }`, with the
  values written as placeholders: `{account}`, `{link}`, `{minutes}`, `{app}` in the reset email, and `{account}`,
  `{forgot}`, `{app}` in the other. Keep the line breaks (`\n`) where the English has them, and the signature as it
  is: `\n-- \nGlazecalc, {app}\n`.

## recipe

- `client/public/i18n/recipe/en.json` → `client/public/i18n/recipe/<code>.json` (425 messages): the recipe page, the
  heart of the app: the recipe table, the unity formula and analysis, the library of materials beside it, "Try modern
  materials", help, printing, Compare, Replace lead (safety text), the checks on a recipe, the report of a
  substitution, and the pool of materials it may use. Many messages have plural forms and tags: keep them exactly.

## records

- `client/public/i18n/records/en.json` → `client/public/i18n/records/<code>.json` (389 messages, 93 KB): the notes
  and hazards of the standard materials and additives, and the advice page's articles, keyed by a hash of their
  English. Plain text, no tags. Material, mineral, mine, company and product names stay as they are (Custer Feldspar,
  Minspar 200, Gerstley Borate, Ferro 3134, EPK); chemical formulas too. The hazards are safety text: translate them
  exactly. Work through the file in batches (say 60 entries at a time) and make sure every key is there at the end.

## glazing-basics

- `client/public/i18n/guides/glazing-basics/en.md` → `client/public/i18n/guides/glazing-basics/<code>.md`: the guide
  "Glazing from first principles": what a glaze is, and a glossary of every term a new potter meets (a definition
  list). This guide sets the terms for the rest, so follow the glossary exactly, and give each defined term its
  English in brackets where it differs, as `Fritte (frit)` in the term line.

## making-a-glaze

- `client/public/i18n/guides/making-a-glaze/en.md` → `client/public/i18n/guides/making-a-glaze/<code>.md`: "How to
  make a glaze": buying, storing, weighing, mixing, sieving, testing, records. Its `{{SG …}}` values stay exactly.

## safe-mixing

- `client/public/i18n/guides/safe-mixing/en.md` → `client/public/i18n/guides/safe-mixing/<code>.md`: "Safe mixing
  and ventilation". Safety text throughout: translate exactly, keep every limit, filter class (FFP2, N95, P100) and
  agency name (OSHA, HSE, NIOSH: keep the names, and translate a description of what they are where the English gives
  one). It will be translated back into English and compared with the original.

## home-safety

- `client/public/i18n/guides/home-safety/en.md` → `client/public/i18n/guides/home-safety/<code>.md`: "Don't poison
  your family": pottery at home with children and pets. Safety text throughout; the title is deliberately blunt, keep
  that. Phone numbers stay exactly as written. It will be translated back into English and compared with the
  original.

## firing

- `client/public/i18n/guides/firing/en.md` → `client/public/i18n/guides/firing/<code>.md` (55 KB, the longest): "Firing
  a basic kiln": cones, kiln sitters, manual kilns, schedules. Its many `{{… °F; … °C}}` values, tables and
  `:::orton` / `:::temperature` parts stay exactly; the switch settings (Low, Medium, High) are translated as the
  glossary says. Work through it section by section.

## clay

- `client/public/i18n/clay/en.json` → `client/public/i18n/clay/<code>.json` (355 messages): the clay pages and tools:
  the standard clays' directory and each clay's page, the shrinkage and vitrification calculators, the potter's own
  clays (`workspace`), a glaze tested on a clay (`recipeFit`), and the clay words the other pages share. Each group
  shows in one kind of place: `sheet` heads the rows and columns of a maker's data sheet (keep them short; the
  sheet's own figures and words beside them stay as printed, and are not in this file); `bodyClasses` are badges,
  filter chips and select options, and one sits inside a clay's one-line summary (`summary`, "Maker · Stoneware ·
  cone 5–6 · shrinkage 12%"), so each must read on its own and in that line; `forming`, `kinds`, `waterBases`,
  `materialClasses`, `fitTests` and `fitResults` are select options (`fitResults` is a test's result: agree with
  "result", the same form everywhere); the cone in `{cone}` and the temperatures come written already, in the
  reader's scale. IWCT, BWIW and GBBT are the tests' names: keep them. The food-surface and dark-clay cautions
  (`recipeFit.warn*`, `info.highIronWarning`, `info.missingCone6`) are safety text: translate them exactly.
- `client/public/i18n/guides/clay-and-glaze-fit/en.md` → `client/public/i18n/guides/clay-and-glaze-fit/<code>.md`
  (11 KB): "Clay bodies and glaze fit": shrinkage, vitrification and weeping mugs, crazing and shivering tests, dark
  clays. Keep every `{#section-id}`, figure and unit, and the Markdown's structure, as the English has them.
- Not in this part: the standard clays' own names, notes, colours and grog (`data/clays.ndjson`) stay in the language
  each clay is sold in (ADR 32).

## additional files (all live languages)

All live languages also translate these files (added alongside or since Round 14):

- `client/public/i18n/reference/en.json` → `client/public/i18n/reference/<code>.json` (72 messages): standard
  materials pages (`/materials`, `/materials/<slug>`) and the cone chart (`/cones`). Required for `reference: true` in
  `lib/regions/languages.js`.
- `client/public/i18n/famous/en.json` → `client/public/i18n/famous/<code>.json` (53 messages): the famous glazes index
  and glaze pages (`/famous-glazes`, `/famous-glazes/<slug>`).
- `data/famous-glazes/{iznik,oribe,shino}.json`: localized fields (`names`, `origin`, `period`, `summary`, `safety`,
  `firing.note`, `recipe.note` / `analysis.note`, `leadFree.note`) for each published glaze, per language inside each
  file.
- `client/public/i18n/guides/teaching-glaze-calculation/en.md` →
  `client/public/i18n/guides/teaching-glaze-calculation/<code>.md`: "Teaching glaze calculation", the sixth translated
  guide. Keep all `{#section-id}` anchors, math/figures/units, code/recipe blocks, and markdown structure identical to
  `en.md`.
