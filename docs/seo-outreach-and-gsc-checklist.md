# SEO Verification & Community Outreach Checklist

Post-deploy verification targets and owner-ready outreach drafts for the Top-20 Famous Glazes & SEO expansion (`234` public pages across `105` live languages, `196` standard materials in `lib/catalog/data/materials.ndjson`, and `21` published famous glazes in `data/famous-glazes/`).

Production origin: `https://glazecalcapp.com` (English has no prefix; every other live language uses `/<code>/...`, e.g. `/de/famous-glazes/seger-porcelain`).

---

## A. Google Search Console Post-Deploy Verification Checklist

### 1. Sitemaps & `robots.txt`

- [ ] Confirm `https://glazecalcapp.com/robots.txt` returns `200`, allows crawling of public pages, disallows `/api/` and `/mcp`, and declares `Sitemap: https://glazecalcapp.com/sitemap.xml`.
- [ ] Submit `https://glazecalcapp.com/sitemap.xml` in Search Console → **Sitemaps** and verify it resolves as a valid `<sitemapindex>` listing all `105` live-language sitemaps (`/sitemaps/<code>.xml`).
- [ ] Spot-check individual sitemaps for status `200`, `<lastmod>` dates, and `<xhtml:link rel="alternate" ...>` with `x-default`:
  - `https://glazecalcapp.com/sitemaps/en.xml` (`234` URLs, including `/guides/learn-with-john-britt`)
  - `https://glazecalcapp.com/sitemaps/de.xml` (`233` URLs)
  - `https://glazecalcapp.com/sitemaps/fr.xml`
  - `https://glazecalcapp.com/sitemaps/es.xml`
  - `https://glazecalcapp.com/sitemaps/es-419.xml`
  - `https://glazecalcapp.com/sitemaps/pt-BR.xml`
  - `https://glazecalcapp.com/sitemaps/ja.xml`
  - `https://glazecalcapp.com/sitemaps/tr.xml`
  - `https://glazecalcapp.com/sitemaps/zh-Hans.xml`
  - `https://glazecalcapp.com/sitemaps/zh-Hant.xml`
  - `https://glazecalcapp.com/sitemaps/ko.xml`
  - `https://glazecalcapp.com/sitemaps/th.xml`
  - `https://glazecalcapp.com/sitemaps/vi.xml`
  - `https://glazecalcapp.com/sitemaps/id.xml`
  - `https://glazecalcapp.com/sitemaps/hi.xml`
  - `https://glazecalcapp.com/sitemaps/ur.xml`
  - `https://glazecalcapp.com/sitemaps/bn.xml`
  - `https://glazecalcapp.com/sitemaps/ru.xml`
  - `https://glazecalcapp.com/sitemaps/am.xml`
  - `https://glazecalcapp.com/sitemaps/fil.xml`
  - `https://glazecalcapp.com/sitemaps/ar.xml`
  - `https://glazecalcapp.com/sitemaps/fa.xml`

### 2. URL Inspection — `/famous-glazes` & Top-20 Famous Glaze Pages

Use **URL Inspection → Test Live URL** (and **Request Indexing** for newly added URLs) across English and representative live languages:

- **Index page (`/famous-glazes`)**:
  - [ ] `https://glazecalcapp.com/famous-glazes` (`en`)
  - [ ] `https://glazecalcapp.com/de/famous-glazes` (`de`)
  - [ ] `https://glazecalcapp.com/fr/famous-glazes` (`fr`)
  - [ ] `https://glazecalcapp.com/es-419/famous-glazes` (`es-419`)
  - [ ] `https://glazecalcapp.com/pt-BR/famous-glazes` (`pt-BR`)
  - [ ] `https://glazecalcapp.com/ja/famous-glazes` (`ja`)
  - [ ] `https://glazecalcapp.com/zh-Hans/famous-glazes` (`zh-Hans`)
  - [ ] `https://glazecalcapp.com/ko/famous-glazes` (`ko`)
  - [ ] `https://glazecalcapp.com/ar/famous-glazes` (`ar`, RTL)

- **All 21 published glazes (native-market URL + `en` + cross-market live languages)**:
  - [ ] **India (`jaipur-blue-pottery`)**: `https://glazecalcapp.com/famous-glazes/jaipur-blue-pottery`, `https://glazecalcapp.com/hi/famous-glazes/jaipur-blue-pottery`
  - [ ] **China (`longquan-celadon`)**: `https://glazecalcapp.com/famous-glazes/longquan-celadon`, `https://glazecalcapp.com/zh-Hans/famous-glazes/longquan-celadon`, `https://glazecalcapp.com/zh-Hant/famous-glazes/longquan-celadon`, `https://glazecalcapp.com/ja/famous-glazes/longquan-celadon`, `https://glazecalcapp.com/ko/famous-glazes/longquan-celadon`
  - [ ] **United States (`albany-slip`)**: `https://glazecalcapp.com/famous-glazes/albany-slip`, `https://glazecalcapp.com/de/famous-glazes/albany-slip`, `https://glazecalcapp.com/es-419/famous-glazes/albany-slip`
  - [ ] **Indonesia (`ababi-basalt-glaze`)**: `https://glazecalcapp.com/famous-glazes/ababi-basalt-glaze`, `https://glazecalcapp.com/id/famous-glazes/ababi-basalt-glaze`
  - [ ] **Pakistan (`multan-kashi`)**: `https://glazecalcapp.com/famous-glazes/multan-kashi`, `https://glazecalcapp.com/ur/famous-glazes/multan-kashi` (RTL)
  - [ ] **Nigeria (`abuja-stoneware-celadon`)**: `https://glazecalcapp.com/famous-glazes/abuja-stoneware-celadon`, `https://glazecalcapp.com/ha/famous-glazes/abuja-stoneware-celadon`, `https://glazecalcapp.com/yo/famous-glazes/abuja-stoneware-celadon`, `https://glazecalcapp.com/ig/famous-glazes/abuja-stoneware-celadon`
  - [ ] **Brazil (`porcelanato-matte`)**: `https://glazecalcapp.com/famous-glazes/porcelanato-matte`, `https://glazecalcapp.com/pt-BR/famous-glazes/porcelanato-matte`, `https://glazecalcapp.com/es-419/famous-glazes/porcelanato-matte`
  - [ ] **Bangladesh (`bangladesh-porcelain-clear`)**: `https://glazecalcapp.com/famous-glazes/bangladesh-porcelain-clear`, `https://glazecalcapp.com/bn/famous-glazes/bangladesh-porcelain-clear`
  - [ ] **Russia (`gzhel-porcelain`)**: `https://glazecalcapp.com/famous-glazes/gzhel-porcelain`, `https://glazecalcapp.com/ru/famous-glazes/gzhel-porcelain`
  - [ ] **Mexico (`talavera-poblana`)**: `https://glazecalcapp.com/famous-glazes/talavera-poblana`, `https://glazecalcapp.com/es-419/famous-glazes/talavera-poblana`, `https://glazecalcapp.com/es/famous-glazes/talavera-poblana`
  - [ ] **Ethiopia (`harlaa-trade-porcelain`)**: `https://glazecalcapp.com/famous-glazes/harlaa-trade-porcelain`, `https://glazecalcapp.com/am/famous-glazes/harlaa-trade-porcelain`
  - [ ] **Japan (`shino`, `oribe`)**: `https://glazecalcapp.com/famous-glazes/shino`, `https://glazecalcapp.com/ja/famous-glazes/shino`, `https://glazecalcapp.com/famous-glazes/oribe`, `https://glazecalcapp.com/ja/famous-glazes/oribe`, `https://glazecalcapp.com/ko/famous-glazes/shino`, `https://glazecalcapp.com/zh-Hant/famous-glazes/oribe`
  - [ ] **Philippines (`pinatubo-volcanic-ash`)**: `https://glazecalcapp.com/famous-glazes/pinatubo-volcanic-ash`, `https://glazecalcapp.com/fil/famous-glazes/pinatubo-volcanic-ash`
  - [ ] **Egypt (`egyptian-faience`)**: `https://glazecalcapp.com/famous-glazes/egyptian-faience`, `https://glazecalcapp.com/ar/famous-glazes/egyptian-faience` (RTL), `https://glazecalcapp.com/fr/famous-glazes/egyptian-faience`
  - [ ] **DR Congo (`ngongo-mbata-faience`)**: `https://glazecalcapp.com/famous-glazes/ngongo-mbata-faience`, `https://glazecalcapp.com/fr/famous-glazes/ngongo-mbata-faience`, `https://glazecalcapp.com/ln/famous-glazes/ngongo-mbata-faience`
  - [ ] **Vietnam (`bat-trang-men-ran`)**: `https://glazecalcapp.com/famous-glazes/bat-trang-men-ran`, `https://glazecalcapp.com/vi/famous-glazes/bat-trang-men-ran`
  - [ ] **Iran (`kashan-turquoise`)**: `https://glazecalcapp.com/famous-glazes/kashan-turquoise`, `https://glazecalcapp.com/fa/famous-glazes/kashan-turquoise` (RTL)
  - [ ] **Türkiye (`iznik`)**: `https://glazecalcapp.com/famous-glazes/iznik`, `https://glazecalcapp.com/tr/famous-glazes/iznik`, `https://glazecalcapp.com/de/famous-glazes/iznik`
  - [ ] **Germany (`seger-porcelain`)**: `https://glazecalcapp.com/famous-glazes/seger-porcelain`, `https://glazecalcapp.com/de/famous-glazes/seger-porcelain`, `https://glazecalcapp.com/fr/famous-glazes/seger-porcelain`
  - [ ] **Thailand (`sawankhalok-celadon`)**: `https://glazecalcapp.com/famous-glazes/sawankhalok-celadon`, `https://glazecalcapp.com/th/famous-glazes/sawankhalok-celadon`

### 3. URL Inspection — 12 Newly Added Material Pages (`/materials/<slug>`)

Verify indexability (`200`, self-canonical, translated description summary, and links from `/materials`) for all 12 new material slugs in `lib/catalog/data/materials.ndjson`:

1. `https://glazecalcapp.com/materials/jaipur-soda-lime-glass-cullet-powdered-glass` (also inspect `/hi/materials/jaipur-soda-lime-glass-cullet-powdered-glass`)
2. `https://glazecalcapp.com/materials/lampang-kaolin` (also inspect `/th/materials/lampang-kaolin`)
3. `https://glazecalcapp.com/materials/vietnam-rice-husk-ash-tro-trau` (also inspect `/vi/materials/vietnam-rice-husk-ash-tro-trau`)
4. `https://glazecalcapp.com/materials/truc-thon-white-clay-at-set-trang-truc-thon` (also inspect `/vi/materials/truc-thon-white-clay-at-set-trang-truc-thon`)
5. `https://glazecalcapp.com/materials/slaked-lime-calcium-hydroxide` (also inspect `/vi/materials/slaked-lime-calcium-hydroxide`)
6. `https://glazecalcapp.com/materials/mount-pinatubo-volcanic-ash-lahar` (also inspect `/fil/materials/mount-pinatubo-volcanic-ash-lahar`)
7. `https://glazecalcapp.com/materials/bijoypur-white-clay-netrokona` (also inspect `/bn/materials/bijoypur-white-clay-netrokona`)
8. `https://glazecalcapp.com/materials/matari-potash-feldspar-nigeria` (also inspect `/ha/materials/matari-potash-feldspar-nigeria`)
9. `https://glazecalcapp.com/materials/abuja-clay` (also inspect `/yo/materials/abuja-clay`)
10. `https://glazecalcapp.com/materials/ababi-basalt-bali` (also inspect `/id/materials/ababi-basalt-bali`)
11. `https://glazecalcapp.com/materials/bangka-kaolin-indonesia` (also inspect `/id/materials/bangka-kaolin-indonesia`)
12. `https://glazecalcapp.com/materials/minas-gerais-spodumene-albite-pegmatite` (also inspect `/pt-BR/materials/minas-gerais-spodumene-albite-pegmatite`)

Also verify `https://glazecalcapp.com/materials` (and localized views such as `/de/materials`, `/ja/materials`, `/ko/materials`, `/es-419/materials`) lists and links all `196` materials.

### 4. `hreflang`, `x-default`, Canonical & Structured Data Checks

- [ ] **Canonical**: Every indexed page declares a self-referencing `<link rel="canonical" href="https://glazecalcapp.com/...">` matching the URL in its sitemap.
- [ ] **`hreflang` & `x-default`**: Every translated page declares `<link rel="alternate" hreflang="<code>">` for all offered live languages plus `<link rel="alternate" hreflang="x-default" href="https://glazecalcapp.com/<page>">` pointing to English, matching `<xhtml:link rel="alternate">` in `/sitemaps/<code>.xml`.
- [ ] **BCP 47 & `og:locale` tags**: Verify exact casing in `hreflang` and `<html lang="<code>" dir="...">` for multi-subtag and RTL codes (`zh-Hans`, `zh-Hant`, `es-419` with `og:locale="es_MX"`, `pt-BR`, `pt-PT`, `sr-Latn`, `pa-Arab`, `fa-AF`, `ar`, `ur`, `fa`).
- [ ] **JSON-LD / Breadcrumbs**: In GSC **View Tested Page** and **Enhancements → Breadcrumbs**:
  - `/` (`en`): `WebSite` + `WebApplication` in `@graph`
  - `/famous-glazes`: `CollectionPage` + `BreadcrumbList`
  - `/famous-glazes/<slug>`: `WebPage` + `BreadcrumbList`
  - `/materials/<slug>`: `WebPage` + `BreadcrumbList`
  - `/guides/<slug>`: `Article` (with `dateModified`) + `BreadcrumbList`
- [ ] **Content parity & negative checks**:
  - No `<p class="guide-note">` ("not translated yet") on any indexed famous-glaze or material page.
  - Non-English `/guides/learn-with-john-britt` (e.g. `https://glazecalcapp.com/de/guides/learn-with-john-britt`) still returns `noindex`, canonical to `https://glazecalcapp.com/guides/learn-with-john-britt`, and no `hreflang`.
  - App-only/private pages (`/recipe`, `/signin`, `/signup`, `/shared/...`) stay `noindex` and absent from sitemaps.

---

## B. Community Outreach Drafts (Drafts for Owner to Post)

> **Status:** Ready-to-post drafts — **not yet posted**. Review links, tone, and local test-tile disclaimers before publishing.

### 1. Ceramic Arts Daily Forum

**Suggested topic:** `Free open-source glaze calculator + 21 source-verified historical glazes solved for local studio materials`

**Draft:**

> Hi everyone,
>
> I've been building **Glazecalc** ([glazecalcapp.com](https://glazecalcapp.com)), a free, open-source (MIT), zero-tracking UMF / Seger glaze chemistry calculator and reference library.
>
> We just expanded the **Famous Glazes** reference section ([glazecalcapp.com/famous-glazes](https://glazecalcapp.com/famous-glazes)) to **21 source-verified historical and regional glazes** — covering classics like [Albany Slip](https://glazecalcapp.com/famous-glazes/albany-slip), [Seger Porcelain](https://glazecalcapp.com/famous-glazes/seger-porcelain), [Shino](https://glazecalcapp.com/famous-glazes/shino), [Oribe](https://glazecalcapp.com/famous-glazes/oribe), [Longquan Celadon](https://glazecalcapp.com/famous-glazes/longquan-celadon), [İznik](https://glazecalcapp.com/famous-glazes/iznik), [Talavera Poblana](https://glazecalcapp.com/famous-glazes/talavera-poblana), [Jaipur Blue Pottery](https://glazecalcapp.com/famous-glazes/jaipur-blue-pottery), [Sawankhalok Celadon](https://glazecalcapp.com/famous-glazes/sawankhalok-celadon), and [Mount Pinatubo Volcanic Ash](https://glazecalcapp.com/famous-glazes/pinatubo-volcanic-ash).
>
> Each page shows:
>
> - The traditional local recipe and UMF (or, for historical lead glazes like İznik, Talavera Poblana, Multan Kashi, Kashan Turquoise, Egyptian Faience, and Ngongo Mbata, the archaeometric oxide analysis marked **history-only** alongside a calculated **lead-free** version)
> - A solved version using standard materials sold in your region (US, UK, EU, AU, or JP), clearly marked where it is calculated and not yet test-fired
> - Direct links to the [196-material catalog](https://glazecalcapp.com/materials), the [Orton & SK cone chart](https://glazecalcapp.com/cones), and our [safety guides](https://glazecalcapp.com/guides/safe-mixing)
> - Full primary citations with dates read
>
> Everything is available in 105 languages and opens straight into the calculator without requiring an account. If anyone spots a regional material analysis we should refine or tests any of the calculated local versions, I'd really appreciate the feedback.

---

### 2. Glazy Community Notes / Forum

**Suggested topic:** `Open-source UMF calculator & 21 sourced regional/historical glaze references (Glazecalc)`

**Draft:**

> Sharing a complementary open-source project for anyone working with glaze chemistry across different material regions: **Glazecalc** ([glazecalcapp.com](https://glazecalcapp.com)).
>
> Glazy is the gold standard for shared studio recipes and test tiles. Glazecalc focuses on a fast offline/online UMF calculator, classroom/beginner guides, and a source-cited reference set — we recently added **12 regional/historical materials** (e.g. `Lampang Kaolin`, `Ababi Basalt (Bali)`, `Vietnam Rice Husk Ash (Tro trấu)`, `Mount Pinatubo Volcanic Ash (Lahar)`, `Matari Potash Feldspar (Nigeria)`, `Minas Gerais Spodumene-Albite Pegmatite`) bringing the standard library to **196 materials** ([glazecalcapp.com/materials](https://glazecalcapp.com/materials)), alongside **21 famous glazes** ([glazecalcapp.com/famous-glazes](https://glazecalcapp.com/famous-glazes)).
>
> A few design choices that might interest folks here:
>
> - Lead glazes never get a mixable recipe — only their historical oxide analysis plus a boron/alkali lead-free solver target labelled as calculated until test-fired.
> - Every historical glaze includes solved regional equivalents for US, UK, EU, AU, and JP raw materials, and opens directly in the UMF editor.
> - All guides, materials, cone tables, and glaze pages are translated across **105 languages** for studios and students outside English-speaking markets, and we also expose an HTTP MCP endpoint ([glazecalcapp.com/assistants](https://glazecalcapp.com/assistants)).
>
> Source code and material NDJSON files are MIT-licensed on GitHub (`AaronFilson/glazecalc`). Always happy to take corrections on oxide analyses or citations.

---

### 3. Reddit `r/Pottery` (and `r/Ceramics`)

**Suggested title:** `I built a free, ad-free glaze calculator with 21 sourced historical glazes (Shino, Celadon, Talavera, İznik, etc.) adapted to US/UK/EU/AU/JP materials`

**Draft:**

> Hey r/Pottery — sharing a free open-source tool I've been building for potters, students, and studio techs: **[Glazecalc](https://glazecalcapp.com)** (no ads, no tracking, works without an account).
>
> I just finished a big update to the **[Famous Glazes](https://glazecalcapp.com/famous-glazes)** section with **21 historical and regional glazes** backed by museum/archaeometry papers and supplier data, including:
>
> - [Longquan Celadon](https://glazecalcapp.com/famous-glazes/longquan-celadon), [Shino](https://glazecalcapp.com/famous-glazes/shino), [Oribe](https://glazecalcapp.com/famous-glazes/oribe), [Sawankhalok Celadon](https://glazecalcapp.com/famous-glazes/sawankhalok-celadon), and [Bát Tràng Men Rạn](https://glazecalcapp.com/famous-glazes/bat-trang-men-ran)
> - [Albany Slip](https://glazecalcapp.com/famous-glazes/albany-slip), [Seger Porcelain](https://glazecalcapp.com/famous-glazes/seger-porcelain), and [Ababi Basalt Glaze](https://glazecalcapp.com/famous-glazes/ababi-basalt-glaze)
> - [İznik](https://glazecalcapp.com/famous-glazes/iznik), [Talavera Poblana](https://glazecalcapp.com/famous-glazes/talavera-poblana), [Jaipur Blue Pottery](https://glazecalcapp.com/famous-glazes/jaipur-blue-pottery), and [Multan Kashi](https://glazecalcapp.com/famous-glazes/multan-kashi) (historical lead glazes are shown as history-only analyses paired with a calculated lead-free version — always fire test tiles and test food surfaces for leaching!)
>
> For each glaze, you can pick where you buy materials (US, UK, EU, AU, or JP) to see a version solved from local standard materials, then click **Open** to tweak the unity formula, silica:alumina ratio, or line blends yourself.
>
> If you're newer to glaze chemistry or teaching a class, there are also plain-language guides on [glazing from first principles](https://glazecalcapp.com/guides/glazing-basics), [safe mixing & silica dust](https://glazecalcapp.com/guides/safe-mixing), [firing a kiln](https://glazecalcapp.com/guides/firing), and a [6-session teaching guide](https://glazecalcapp.com/guides/teaching-glaze-calculation) — all translated into 105 languages.
>
> Would love to hear what regional materials or historical glazes you'd like to see added next!

---

### 4. Regional Ceramics Associations, Guilds & Suppliers

Use this localized template when emailing national ceramics guilds, university ceramics departments, or regional clay/glaze suppliers. Replace `<LANG>`, `<LOCAL_GLAZE_NAME>`, `<LOCAL_GLAZE_SLUG>`, and `<LOCAL_LANGUAGE_NAME>` from the table below.

**Email / Newsletter Draft:**

> **Subject:** Free `<LOCAL_LANGUAGE_NAME>` glaze chemistry guides & `<LOCAL_GLAZE_NAME>` reference (open-source, no ads)
>
> Hello `<Association / Department / Supplier>` team,
>
> I maintain **Glazecalc** (`https://glazecalcapp.com/<LANG>/`), a free, open-source ceramic glaze chemistry calculator and teaching resource with no ads or tracking.
>
> We recently published a **`<LOCAL_LANGUAGE_NAME>`** edition of our glaze guides, cone charts, 196-material catalog, and **21 historical & regional glazes** — including **`<LOCAL_GLAZE_NAME>`** (`https://glazecalcapp.com/<LANG>/famous-glazes/<LOCAL_GLAZE_SLUG>`), complete with primary citations, oxide/unity analysis, safety notes, and a version calculated for modern studio raw materials.
>
> If your members, students, or customers ask for glaze calculation tools or safety references in `<LOCAL_LANGUAGE_NAME>`, these pages may be useful to link from your resources page:
>
> - **Regional glaze reference:** `https://glazecalcapp.com/<LANG>/famous-glazes/<LOCAL_GLAZE_SLUG>`
> - **All 21 famous glazes:** `https://glazecalcapp.com/<LANG>/famous-glazes`
> - **Classroom / study-group curriculum (6 sessions):** `https://glazecalcapp.com/<LANG>/guides/teaching-glaze-calculation`
> - **Safe mixing & studio ventilation:** `https://glazecalcapp.com/<LANG>/guides/safe-mixing`
> - **Orton & SK cone chart:** `https://glazecalcapp.com/<LANG>/cones`
>
> Thank you for everything you do for the local ceramics community — and please let me know if there are local supplier materials we should add to the standard catalog.
>
> Best regards,
> Aaron Filson (`https://glazecalcapp.com/<LANG>/about`)

**Target regional pairings (verified live URLs):**

| Market / Guild Focus   | `<LANG>`              | `<LOCAL_GLAZE_NAME>`            | `<LOCAL_GLAZE_SLUG>`    | Direct URL                                                         |
| ---------------------- | --------------------- | ------------------------------- | ----------------------- | ------------------------------------------------------------------ |
| Germany / DACH         | `de`                  | Seger-Porzellanglasur           | `seger-porcelain`       | `https://glazecalcapp.com/de/famous-glazes/seger-porcelain`        |
| Japan                  | `ja`                  | 志野釉・織部釉                  | `shino`, `oribe`        | `https://glazecalcapp.com/ja/famous-glazes/shino`                  |
| China / Taiwan         | `zh-Hans` / `zh-Hant` | 龙泉青瓷釉 / 龍泉青瓷釉         | `longquan-celadon`      | `https://glazecalcapp.com/zh-Hans/famous-glazes/longquan-celadon`  |
| Korea                  | `ko`                  | 한국어 가이드 & 청자/시노       | `longquan-celadon`      | `https://glazecalcapp.com/ko/guides/teaching-glaze-calculation`    |
| Latin America / Mexico | `es-419`              | Talavera Poblana                | `talavera-poblana`      | `https://glazecalcapp.com/es-419/famous-glazes/talavera-poblana`   |
| Spain                  | `es`                  | Talavera Poblana                | `talavera-poblana`      | `https://glazecalcapp.com/es/famous-glazes/talavera-poblana`       |
| Brazil                 | `pt-BR`               | Esmalte Mate para Porcelanato   | `porcelanato-matte`     | `https://glazecalcapp.com/pt-BR/famous-glazes/porcelanato-matte`   |
| France / Francophone   | `fr`                  | Faïence de Ngongo Mbata / Seger | `ngongo-mbata-faience`  | `https://glazecalcapp.com/fr/famous-glazes/ngongo-mbata-faience`   |
| Türkiye                | `tr`                  | İznik çinisi                    | `iznik`                 | `https://glazecalcapp.com/tr/famous-glazes/iznik`                  |
| Thailand               | `th`                  | สังคโลก (Sawankhalok)            | `sawankhalok-celadon`   | `https://glazecalcapp.com/th/famous-glazes/sawankhalok-celadon`    |
| Vietnam                | `vi`                  | Men rạn Bát Tràng               | `bat-trang-men-ran`     | `https://glazecalcapp.com/vi/famous-glazes/bat-trang-men-ran`      |
| Indonesia              | `id`                  | Glasir Basalt Ababi             | `ababi-basalt-glaze`    | `https://glazecalcapp.com/id/famous-glazes/ababi-basalt-glaze`     |
| India                  | `hi`                  | जयपुर की नीली पॉटरी              | `jaipur-blue-pottery`   | `https://glazecalcapp.com/hi/famous-glazes/jaipur-blue-pottery`    |
| Philippines            | `fil`                 | Mount Pinatubo Volcanic Ash     | `pinatubo-volcanic-ash` | `https://glazecalcapp.com/fil/famous-glazes/pinatubo-volcanic-ash` |

---

### 5. Japan Outreach Playbook (日本の陶芸コミュニティ・原料販売店・教育機関向け案内文)

> **Status:** Ready-to-post Japanese (`敬語`) drafts — **not yet posted**. Review links, tone, and contact names before sending.

#### 5.0 Immediate GSC "Request Indexing" Targets (from December 2026 GSC Audit)

During the December 2026 live Search Console audit (`sc-domain:glazecalcapp.com`), 9 of 13 inspected `/ja/` pages were `Submitted and indexed`, while 4 high-value Japanese flagship pages were still `Discovered - currently not indexed` in the 21,903-URL pre-Round-19 sitemap crawl queue (~24,466 URLs across 105 languages in Round 19). After deploying Round 19 + Japan SEO (PR #238) and running **URL Inspection → Request Indexing**, all 4 were verified **`Submitted and indexed`** on `2026-12-08`:

- [x] `https://glazecalcapp.com/ja/materials/fukushima-feldspar` (`福島長石`)
- [x] `https://glazecalcapp.com/ja/materials/amakusa-pottery-stone` (`天草陶石`)
- [x] `https://glazecalcapp.com/ja/materials/kamado-feldspar` (`釜戸長石`)
- [x] `https://glazecalcapp.com/ja/famous-glazes/oribe` (`織部釉`)

#### 5a. Japanese Ceramic Raw-Material Suppliers & Online Shops (陶芸原料販売店・陶料店向け)

**Target examples (already cited in Glazecalc's JP material records and `lib/regions/suppliers.js`):** 佐賀県陶磁器原料、陶芸百貨店、ヤマニファーストセラミック、丸二陶料など。

**件名案:** `無料の日本語ゼーゲル式計算ツール「Glazecalc」のご紹介と化学分析値掲載のお礼`

> `<販売店・ご担当者様名>` 様
>
> はじめまして。陶芸家・学習者向けの無料オープンソース釉薬計算ツール **Glazecalc**（`https://glazecalcapp.com/ja/`）を開発・運営している Aaron Filson と申します。広告やアクセス解析を一切置かず、登録不要・ブラウザ上でそのまま使えるツールとして公開しています。
>
> 日本の陶芸家の皆さまが普段お使いの原料でそのままゼーゲル式の計算・逆算ができるよう、標準ライブラリ（`https://glazecalcapp.com/ja/materials`）に福島長石・釜戸長石・天草陶石・韓国カオリン・合成灰などの国内原料を収録し、出典を明記しております。日頃より化学分析値を公開してくださっていることに心より御礼申し上げます。
>
> もしお客さまからゼーゲル式計算や原料の置き換え、SK コーン（JIS R 8101）・オルトンコーンの温度表についてお問い合わせがありましたら、参考リンクとしてご活用いただけますと幸いです。
>
> - 日本語トップ・ゼーゲル式計算ツール: `https://glazecalcapp.com/ja/`
> - 標準原料の化学分析値一覧: `https://glazecalcapp.com/ja/materials`
> - オルトンコーン・SK コーン温度表（標準溶倒温度を含む）: `https://glazecalcapp.com/ja/cones`
> - 志野釉・織部釉のリファレンス: `https://glazecalcapp.com/ja/famous-glazes/shino` / `https://glazecalcapp.com/ja/famous-glazes/oribe`
>
> 掲載している化学分析値の訂正や、新たに追加を希望される定番原料などがございましたら、どうぞお気軽にご連絡ください。
>
> 何卒よろしくお願い申し上げます。
>
> Aaron Filson（`https://glazecalcapp.com/ja/about`）

#### 5b. Ceramic Schools, University Departments, Study Groups & 陶芸教室 (陶芸大学校・美大・公設試験場勉強会・陶芸教室向け)

**件名案:** `無料・印刷用ワークシート付き「釉薬計算の教え方（全6回）」日本語教材のご案内`

> `<学校・教室・研究会名>` ご担当者様
>
> はじめまして。無料のオープンソース釉薬化学計算ツール **Glazecalc**（`https://glazecalcapp.com/ja/`）を運営している Aaron Filson と申します。
>
> 陶芸を学ぶ学生の方や若手陶芸家の勉強会向けに、三角座標のテストピースから、調合からゼーゲル式への計算（順算）、目標のゼーゲル式からの逆算、釉薬の欠陥までを全6回で学べる無料ガイドを公開いたしました。国内の定番原料（福島長石・石灰石・カオリン・珪石）を用いた計算例と、そのまま印刷できるワークシートを備えています（なお、Glazecalc はいずれの公設試験場・教育機関とも提携関係のない独立したオープンソースプロジェクトです）。
>
> 授業や勉強会、生徒さまの自習用資料としてお役立ていただけましたら幸いです。
>
> - 釉薬計算の教え方（全6回・ワークシート付き）: `https://glazecalcapp.com/ja/guides/teaching-glaze-calculation`
> - 基礎から学ぶ釉薬（ゼーゲル式・スタルチャート・食品衛生法の溶出限度値）: `https://glazecalcapp.com/ja/guides/glazing-basics`
> - 安全な調合と換気（日本の作業環境評価基準・管理濃度を含む）: `https://glazecalcapp.com/ja/guides/safe-mixing`
> - コーンの温度表（SK コーン JIS R 8101・オルトンコーン）: `https://glazecalcapp.com/ja/cones`
>
> ご意見や授業で扱いやすい機能のご要望などがございましたら、ぜひお知らせください。
>
> よろしくお願い申し上げます。
>
> Aaron Filson（`https://glazecalcapp.com/ja/about`）

#### 5c. Japanese Potter & Developer Community Posts (`note.com`, X / Instagram, Zenn / Qiita)

**Recommended tags:** `#陶芸` `#釉薬` `#ゼーゲル式` `#釉薬調合` `#陶芸教室` `#オープンソース`

**Short post draft (X / Instagram / community threads):**

> 登録不要・無料でブラウザからすぐ使える釉薬のゼーゲル式（UMF）計算ツール **Glazecalc** の日本語版を公開しています。
>
> - 調合からゼーゲル式（順算）＆目標の式から調合を求める逆算に対応
> - 福島長石・釜戸長石・天草陶石・韓国カオリンなど国内原料の化学分析値を収録
> - SK コーン（JIS R 8101）溶倒温度表・スタルチャート・志野釉／織部釉のリファレンス付き
> - 広告なし・トラッキングなし・MIT オープンソース（AI アシスタント連携 MCP 対応）
>
> トップページ: `https://glazecalcapp.com/ja/`
> 全6回の釉薬計算ガイド（ワークシート付き）: `https://glazecalcapp.com/ja/guides/teaching-glaze-calculation`
> AI アシスタント連携（MCP）: `https://glazecalcapp.com/ja/assistants`
>
> 「この国内原料の分析値も入れてほしい」などのご要望があれば、ぜひ教えてください！

**Long-form article outline for `note.com` / Zenn:**

1. 日本の陶芸でゼーゲル式を計算するときに困りがちな点（Excel シートや OS 依存ソフト、手持ちの国内原料での置き換え・逆算の手間）
2. Glazecalc（`https://glazecalcapp.com/ja/`）でできること：順算・逆算、手持ち原料での代替計算、スタルチャート、SK コーン温度表
3. 福島長石・釜戸長石・天草陶石を使った志野釉／織部釉の実例（`https://glazecalcapp.com/ja/famous-glazes/shino`、`https://glazecalcapp.com/ja/famous-glazes/oribe`）
4. 教室・独学向けの全6回ガイドと印刷ワークシート（`https://glazecalcapp.com/ja/guides/teaching-glaze-calculation`）
5. （Zenn / Qiita 向け補足）オープンソース（MIT）の構成と、Claude / Gemini 等から釉薬計算を呼び出せる MCP エンドポイント（`https://glazecalcapp.com/ja/assistants`）

---

### 6. Wave 1 GSC Indexing Targets (`pt-BR`, `es-419`, `ko`, `zh-Hant`, `de`)

During the December 2026 live Search Console audit (`node scripts/gsc-market-audit.mjs`), several high-value Wave 1 flagship pages were still `URL is unknown to Google` or `Discovered - currently not indexed`. After deploying Wave 1, run **URL Inspection → Request Indexing** on:

- [ ] `https://glazecalcapp.com/zh-Hant/famous-glazes/longquan-celadon` (`龍泉青瓷釉` — previously `URL is unknown to Google`)
- [ ] `https://glazecalcapp.com/es-419/famous-glazes/talavera-poblana` (`Talavera poblana` — previously `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/de/famous-glazes/seger-porcelain` (`Seger-Porzellanglasur` — previously `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/pt-BR/materials/minas-gerais-spodumene-albite-pegmatite` (Brazil local pegmatite flagship)
- [ ] `https://glazecalcapp.com/ko/guides/teaching-glaze-calculation` (Korea teaching & self-study guide)

---

### 7. Wave 2 GSC Indexing Targets (`es`, `fr`, `it`, `tr`, `zh-Hans`)

During the December 2026 live Search Console audit (`node scripts/gsc-market-audit.mjs`), these Wave 2 flagship pages were unindexed (`URL is unknown to Google`, `Discovered - currently not indexed`, or last crawled pre-launch under `noindex`). After deploying Wave 2, run **URL Inspection → Request Indexing** on:

- [ ] `https://glazecalcapp.com/es/famous-glazes/talavera-poblana` (`Talavera poblana` — `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/es/materials/feldespato-potasico-m-prodesco` (Spain Prodesco feldspar flagship)
- [ ] `https://glazecalcapp.com/fr/famous-glazes/seger-porcelain` (`Émail de porcelaine de Seger` — `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/fr/materials/feldspath-potassique-fp325-ceradel` (`URL is unknown to Google`)
- [ ] `https://glazecalcapp.com/it/famous-glazes/talavera-poblana` (`Talavera poblana` — `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/it/materials/feldspato-potassico-sila-argille` (`Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/tr/materials/ulexite-etimine` (last crawled `2026-10-21` pre-launch under `Excluded by 'noindex' tag`; ready for live recrawl)
- [ ] `https://glazecalcapp.com/zh-Hans/famous-glazes/longquan-celadon` (`龙泉青瓷釉` — `URL is unknown to Google`)

---

### 8. Wave 2b GSC Indexing Targets (`sv`, `da`, `fi`, `nb`, `nl`, `pt-PT`)

During the December 2026 live Search Console audit (`node scripts/gsc-market-audit.mjs`), all 6 inspected Wave 2b flagship pages were `Discovered - currently not indexed` (including `/nb/` with `0` impressions since Round 19 launch). After deploying Wave 2b, run **URL Inspection → Request Indexing** on:

- [ ] `https://glazecalcapp.com/sv/famous-glazes/seger-porcelain` (`Segers porslinsglasyr` — `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/sv/materials/forshammar-feldspar-sibelco-sweden` (Swedish Forshammar feldspar flagship)
- [ ] `https://glazecalcapp.com/da/famous-glazes/seger-porcelain` (`Segers porcelænsglasur` — `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/fi/famous-glazes/seger-porcelain` (`Segerin posliinilasite` — `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/fi/materials/fff-feldspar-sibelco-fff-k7-60` (Finnish FFF feldspar flagship)
- [ ] `https://glazecalcapp.com/nb/` (Norwegian Bokmål landing page — `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/nl/famous-glazes/seger-porcelain` (`Seger-porseleinglazuur` — `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/pt-PT/famous-glazes/porcelanato-matte` (`Vidrado acetinado-mate brasileiro para grés porcelânico` — `Discovered - currently not indexed`)

---

### 9. Wave 3 GSC Indexing Targets (`en`, `hi`)

During the December 2026 live Search Console audit (`node scripts/gsc-market-audit.mjs`), these flagship English and Hindi pages were still `URL is unknown to Google` or `Discovered - currently not indexed`. After deploying Wave 3, run **URL Inspection → Request Indexing** on:

- [ ] `https://glazecalcapp.com/famous-glazes/albany-slip` (`Albany Slip` — `URL is unknown to Google`)
- [ ] `https://glazecalcapp.com/famous-glazes/seger-porcelain` (`Seger Porcelain Glaze` — `URL is unknown to Google`)
- [ ] `https://glazecalcapp.com/famous-glazes/jaipur-blue-pottery` (`Jaipur Blue Pottery` — `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/materials/new-zealand-halloysite` (NZ Halloysite flagship — `URL is unknown to Google`)
- [ ] `https://glazecalcapp.com/hi/famous-glazes/jaipur-blue-pottery` (`जयपुर ब्लू पॉटरी` — `Discovered - currently not indexed`)

---

### 10. Wave 4a GSC Indexing Targets (`cs`, `sk`, `pl`, `hu`, `ru`, `uk`)

During the December 2026 live Search Console audit (`node scripts/gsc-market-audit.mjs`), these Central & Eastern European flagship pages were `URL is unknown to Google` or `Discovered - currently not indexed` (including both `/ru/` and `/uk/` landing pages). After deploying Wave 4a, run **URL Inspection → Request Indexing** on:

- [ ] `https://glazecalcapp.com/cs/famous-glazes/seger-porcelain` (`Segerova porcelánová glazura` — `URL is unknown to Google`)
- [ ] `https://glazecalcapp.com/cs/materials/zettlitz-kaolin` (Zettlitz / Sedlec kaolin flagship — `URL is unknown to Google`)
- [ ] `https://glazecalcapp.com/pl/famous-glazes/seger-porcelain` (`Szkliwo porcelanowe Segera` — `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/ru/` (Russian landing page — `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/ru/famous-glazes/gzhel-porcelain` (`Гжельская фарфоровая глазурь` — `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/uk/` (Ukrainian landing page — `URL is unknown to Google`)
- [ ] `https://glazecalcapp.com/uk/famous-glazes/gzhel-porcelain` (`Гжельська порцелянова глазур` — `Discovered - currently not indexed`)

---

### 11. Wave 4b GSC Indexing Targets (`ms`, `id`, `vi`, `th`, `fil`, `ar`, `fa`)

During the December 2026 live Search Console audit (`node scripts/gsc-market-audit.mjs`), these Southeast Asian and MENA flagship pages were `URL is unknown to Google` or `Discovered - currently not indexed` (including both `/ms/` and `/fa/` landing pages). After deploying Wave 4b, run **URL Inspection → Request Indexing** on:

- [ ] `https://glazecalcapp.com/ms/` (Malay landing page — `URL is unknown to Google`)
- [ ] `https://glazecalcapp.com/id/famous-glazes/ababi-basalt-glaze` (`Glasir Basalt Ababi` — `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/vi/famous-glazes/bat-trang-men-ran` (`Men rạn Bát Tràng` — `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/th/famous-glazes/sawankhalok-celadon` (`เคลือบสังคโลก` — `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/fil/famous-glazes/pinatubo-volcanic-ash` (`Glaze mula sa Abong Bulkan ng Bundok Pinatubo` — `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/ar/famous-glazes/egyptian-faience` (`طلاء الفاينس المصري الفيروزي الزجاجي` — `Discovered - currently not indexed`)
- [ ] `https://glazecalcapp.com/fa/` (Persian landing page — `URL is unknown to Google`)
- [ ] `https://glazecalcapp.com/fa/famous-glazes/kashan-turquoise` (`لعاب فیروزه‌ای سنگ‌خمیر ایرانی` — `URL is unknown to Google`)
