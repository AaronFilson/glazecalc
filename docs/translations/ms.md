# Bahasa Melayu: panduan gaya dan glosari (ms)

For translating Glazecalc into standard Malay (`ms`, Bahasa Melayu baku as published by Dewan Bahasa dan Pustaka — DBP — for potters in Malaysia and Singapore; regions `MY` and `SG` are already live in `lib/regions/index.js`). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every Malay message, guide, email, and famous-glaze entry follows this page: one Malay word for one thing, with **strict lexical separation from Indonesian (`id.md`)**.

**What the sources gave and did not give.** Malaysian ceramic craft and education have established DBP terminology — **sepuh** (Kamus Dewan Edisi Keempat & UiTM Seni Seramik; _glasir_ also occurs in studio usage), **tanur** (kiln), **fluks** (flux), **pembakaran biskut** (bisque firing), **tembikar tanah** (earthenware), **tembikar batu** (stoneware), **porselin** (porcelain), **graviti tentu** (specific gravity), **pengembangan terma** (thermal expansion), **susut nyalaan** (LOI), and **larut lesap** (leaching). Malaysian statutory wording is verified from official regulations already cited in `lib/regions/`: **Peraturan-Peraturan Makanan 1985** (Peraturan 28 & Jadual Ketiga Belas, P.U. (A) 48/2026: _plumbum_, _kadmium_, _pinggan mangkuk_, _barang cembung kecil/besar_, _perkakas masak_), **Peraturan USECHH 2000** (JKKP/DOSH: _silika kristalin respirabel_, _had pendedahan_), and **Peraturan CLASS 2013** (_Helaian Data Keselamatan (SDS)_, _kata isyarat_: **Bahaya** / **Amaran**). Malaysian and Singaporean Malay software UI terms come from Google, Apple, and Microsoft `ms-MY` localization (`Tetapan`, `Simpan`, `Log masuk`, `Kata laluan`, `Akaun`, `Kunci laluan`, `Pengesahan dua faktor`, `Muat turun`, `Muat naik`, `Padam`, `Buang`). No Malaysian retail raw-material catalogue in Malay was found (`MY` has no listed raw-material shop in `lib/regions/suppliers.js`; `SG`'s two shops publish in English), so kiln-sitter, controller, firing-log, and specialized defect rows are marked **No source** and **Native check** for a Malaysian or Singaporean potter to review.

Main sources, cited below by short name (verified 2026-12-03 unless noted):

- **DBP PRPM**: Dewan Bahasa dan Pustaka, Pusat Rujukan Persuratan Melayu ([prpm.dbp.gov.my](https://prpm.dbp.gov.my/)), Kamus Dewan Edisi Keempat & Kamus Inggeris-Melayu Dewan: _seramik_, _sepuh_ ("bahan yang disapukan pada seramik dsb. untuk menjadikannya licin dan berkilat"; _sepuh legap_, _bersepuh_), _tanur_ (_tanur seramik_), _fluks_, _tembikar batu_, _graviti tentu_, _larut lesap_, _pengembangan terma_, _kuprum oksida_, _plumbum_.
- **UiTM / Kraftangan**: Fakulti Seni Lukis dan Seni Reka UiTM & Kraftangan Malaysia / Institut Kraf Negara (IKN): _sepuh_, _penyepuhan_, _pembakaran biskut_, _tanur elektrik_, _tanur gas_, _tembikar_, _seramik_, _silika_, _feldspar_, _talkum_, _zirkonia_.
- **DOSH / CLASS 2013 / USECHH 2000**: Jabatan Keselamatan dan Kesihatan Pekerjaan (JKKP / DOSH Malaysia), _Peraturan-Peraturan Keselamatan dan Kesihatan Pekerjaan (Penggunaan dan Standard Pendedahan Bahan Kimia Berbahaya kepada Kesihatan) 2000_ (Jadual I) and _Peraturan CLASS 2013_: _silika kristalin respirabel_, _Helaian Data Keselamatan (SDS)_, _kata isyarat_ (**Bahaya**, **Amaran**), _pernyataan bahaya_, _piktogram_, _Kelengkapan Perlindungan Diri (PPE)_.
- **Makanan 1985**: Kementerian Kesihatan Malaysia (KKM), _Peraturan-Peraturan Makanan 1985_, Peraturan 28 dan Jadual Ketiga Belas (P.U. (A) 48/2026, berkuat kuasa 1 Ogos 2026): _plumbum_, _kadmium_, _pinggan mangkuk_, _barang cembung kecil_, _barang cembung besar_, _perkakas masak_, _kadar maksimum pembebasan_.
- **PRN / MERS 999 / SCDF**: Pusat Racun Negara, Universiti Sains Malaysia ([prn.usm.my](https://prn.usm.my/)), MERS 999 (`malaysia.gov.my`), Singapore SCDF 995, MOM, and Singapore Food Regulations reg. 37(3) (all verified in `lib/regions/`).
- **UI (ms-MY)**: Google, Apple, and Microsoft Malay (`ms-MY`) localization: _Log masuk_, _Log keluar_, _Kata laluan_, _Kunci laluan_, _Pengesahan dua faktor_, _Tetapan_, _Akaun_, _Simpan_, _Muat turun_, _Muat naik_, _Batal_, _Padam_, _Peranti dipercayai_, _Kod pemulihan_.
- **CLDR**: Node `v24.22.0` (`Intl` / CLDR 48, `docs/round-19-prep.md`): `Intl.PluralRules('ms')` → `['other']`, decimal point `.`, thousands comma `,`, percent `5%` (no space), `RM 1,234.50` (`MYR`), date `13 Okt 2026` / `13 Oktober 2026`, `latn` digits (`0–9`).

Not reached: Malaysian studio raw-material bag labels in Malay, SIRIM / Malaysian Standard MS ISO 6486-1 full text, and local Malay kiln controller manuals. Unattested studio/kiln terms are marked **No source** and **Native check**.

## Choices for the owner and a Malaysian or Singaporean potter

- **Glaze — `sepuh` vs `glasir`:** Recommended: **sepuh** throughout (with _sepuh seramik_ in titles and SEO metadata), following DBP Kamus Dewan, UiTM, and Kraftangan Malaysia, and keeping crisp separation from Indonesian `glasir`. Marked **Native check** so a Malaysian/Singaporean studio potter can confirm whether studio potters prefer _sepuh_ or _glasir_.
- **Kiln — `tanur`:** DBP PRPM standard (`tanur elektrik`, `tanur gas`). Never Indonesian _tungku_ (flagged in `scripts/proof/false-friends.json`).
- **Lead — `plumbum`:** Official DBP chemistry and _Peraturan-Peraturan Makanan 1985_ term. Never Indonesian _timbal_.
- **Unity formula — `formula Seger (UMF)`:** Write **formula Seger (UMF)** at first mention, then **formula Seger**; UI short form **Formula Seger** / **Uniti**. Marked **Native check**.

## 1. Style sheet

### Register and lexical separation from Indonesian

Write **standard Malaysian/Singaporean Malay (Bahasa Melayu baku)** with polite neutral **anda** (lower case in running text: "resipi anda", "akaun anda"; capital only at sentence start — unlike Indonesian's capitalised _Anda_). Drop the pronoun where Malay is cleaner without it ("Disimpan.", "Ayak sepuh dua kali."). Use **kami** for Glazecalc. Avoid _kamu_, _awak_, _engkau_, _tuan/puan_, and avoid Indonesianisms wherever Malay has its own established word:

- **Use Malay, NOT Indonesian:** `tetapan` (not _pengaturan_ / _setelan_), `simpan salinan` (not _simpan sebagai salinan_), `buang` / `padam` (not _hapus_), `log masuk` (not _masuk_), `kata laluan` (not _kata sandi_), `akaun` (not _akun_), `muat turun` / `muat naik` (not _unduh_ / _unggah_), `tanur` (not _tungku_), `sepuh` (not _glasir_), `kon` (not _kerucut_), `resipi` (not _resep_), `plumbum` (not _timbal_), `kuprum` (not _tembaga_ in oxides), `zink` (not _seng_), `biskut` (not _biskuit_), `minit` (not _menit_), `peranti` (not _perangkat_), `pelayar` (not _peramban_), `fail` (not _berkas_), `pautan` (not _tautan_), `maklumat` (not _informasi_), `butiran` (not _detail_), `cubaan` (not _percobaan_), `buku nota` (not _buku catatan_), `tidak semestinya` (not _belum tentu_), `ambil maklum` / `ingat bahawa` (not _perlu diingat_), `Helaian Data Keselamatan` (not _Lembar Data Keselamatan_), `Amaran` (not _Peringatan_ for GHS Warning).
- **Instructions:** bare verb imperative ("Ayak sepuh dua kali.", "Pakai respirator semasa menimbang serbuk.").
- **Prohibitions:** **jangan** for "do not" ("Jangan menyapu habuk kering."); **jangan sekali-kali** for "never" ("Jangan sekali-kali menyapu serbuk kering."); **tidak boleh** / **dilarang** for "must not" (legal force). Every English prohibition (`never`, `do not`, `must not`) MUST contain a clear Malay negation marker (`jangan`, `tidak`, `bukan`, `tanpa`, `dilarang`).
- **Should, must, may:** keep strictly distinct:
  - `must` → **mesti** ("Barangan mesti diuji."); `must not` → **tidak boleh**
  - `should` → **patut** / **seharusnya** ("Anda patut memakai sarung tangan."); `should not` → **tidak patut**
  - `may` (hazard/possibility) → **boleh** / **mungkin** ("boleh menyebabkan kanser"); `may` (permission) → **boleh**
  - Never use **mesti** for _should_, never use **patut** for _must_. "must be tested" → **mesti diuji** (testing done, not passed). "some fine quartz" → **sebahagian kuarza halus** / **sedikit sebanyak kuarza halus** (never downplayed to negligible).

### Buttons, menus, headings, labels and tabs

- **Buttons and commands:** bare verb ("Simpan", "Simpan salinan", "Cetak", "Bandingkan", "Buang", "Padam", "Tambah bahan", "Batal", "Log masuk", "Log keluar").
- **Headings, tabs, page titles:** noun phrase or _meN-_ / _peN-_ activity noun ("Resipi", "Tetapan", "Log pembakaran", "Kon dan kerja haba", "Cara membuat sepuh").
- **Field labels:** noun phrase with colon where English has one, no space before `:` ("Nama bahan:").
- **Confirmations:** "Disimpan: {name}", "Dibuang".
- **Sentence case** everywhere: only the first word, proper nouns, months, days, and acronyms keep capitals.

### Capitalisation, spaces, hyphens and affixes

- **Sentence case** in headings, buttons, and table headers (never English Title Case). Months (**Januari**, **Februari**, **Mac**, **April**, **Mei**, **Jun**, **Julai**, **Ogos**, **September**, **Oktober**, **November**, **Disember**) and days keep capitals per DBP.
- **di- prefix vs di preposition:** `di-` attaches to verbs (_disepuh_, _dibakar_, _dibuang_), `di` separates before places (_di dalam tanur_, _di Malaysia_, _di {region}_). Never attach `di-` or `-nya` directly to a `{placeholder}`: write `di {region}`, `resipi {name}`.
- **Hyphen (`-`):** used in reduplication (_bahan-bahan_, _peraturan-peraturan_), before capitals/digits (_bukan-Orton_, _ke-13_), and compounds requiring clarity. Do not reduplicate nouns after a numeral (`5 bahan`, never `5 bahan-bahan`).
- **Spacing:** space between number and unit (`10 g`, `1222 °C`, `25 mm`, `0.1 mg/m³`); **no space** before `%` (`5%`, `10–60%`) or `°` in `°C` (`1222 °C`).

### Punctuation

- Standard Latin marks. No serial comma before _dan_ or _atau_.
- Double quotes `"…"` for quotations and `"biru boron"`. Do not wrap UI button names in quotation marks unless English uses quotes or tags.
- En dash `–` without spaces for ranges (`10–60%`, `1222–1240 °C`, `kon 06–04`).

### Numbers, units, dates and times

- **Digits:** ASCII `0–9` only.
- **Decimal point `.` and thousands comma `,`** (CLDR `ms`): `1.5`, `0.025`, `12,500`, `RM 1,234.50`. Four-digit temperatures and weights stay ungrouped (`1222 °C`, `1000 g`), matching English.
- **Percent:** `5%` (no space), range `10–60%`.
- **Units:** keep international symbols (`g`, `kg`, `mg`, `µg`, `mL`, `L`, `mm`, `cm`, `°C`, `°F`, `°Bé`, `%`, `mg/m³`, `µg/mL`, `mg/dm²`). Inches and feet are **inci** and **kaki**, with the metric figure in brackets as in English (`12 inci (30 cm)`).
- **Numbers written as words in English** stay words in Malay (`two coats` → `dua lapisan`, `three tiles` → `tiga jubin`, `once` → `sekali`). Digits stay digits (`3 coats` → `3 lapisan`).
- **Dates:** `13 Oktober 2026`, `Oktober 2026`, `1 Ogos 2026` (Gregorian calendar, month named).
- **Clock times:** 24-hour clock with colon (`08:00`, `17:00`, `20:00`, `22:00`), e.g. `8:00 hingga 22:00` or `08:00 hingga 17:00` (never 12-hour `pukul 8 malam`).
- **No added figures:** never invent conversions, years, or SK/Orton equivalents not in the English.

### Plural forms

Node 24 CLDR (`Intl.PluralRules('ms').resolvedOptions().pluralCategories`) gives Malay **one category only: `['other']`**.

| Category | Numbers                             | Example                                  |
| -------- | ----------------------------------- | ---------------------------------------- |
| `other`  | every number (0, 1, 1.5, 2, 5, 21…) | 1 bahan, 2 bahan, 0.5 g, 5 kon, 3 resipi |

- Drop English's `one` branch in every cardinal plural: `{count, plural, one {# material} other {# materials}}` → `{count, plural, other {# bahan}}`.
- Keep `=0 {…}` wherever English has `=0`.
- Never reduplicate the noun after `#` (`# bahan`, not `# bahan-bahan`).

### Placeholders and names

Malay has no grammatical case or gender. Keep `{name}`, `{count}`, `{region}`, `{library}` intact and preceded by a generic noun where natural (`resipi {name}`, `di {region}`, `pustaka {library}`). Never call `{region}` a country (_negara_) alone where English says _country or region_ (`negara atau wilayah`); `{region}` includes Hong Kong and other non-sovereign territories.

### Cones

- **Orton cones:** `kon Orton` (`kon Orton 6`, then `kon 6`). Keep leading zeros (`kon 06`, `kon 04`).
- **SK cones:** `kon SK` (`kon SK 6a`, JIS R 8101) only where English names SK cones.
- **Seger cones:** `kon Seger` only where English names European Seger cones (distinct from **formula Seger**, the UMF). Never equate Orton and SK numbers.
- **Direction:** "one number hotter" → **satu nombor lebih panas**; "one number cooler" → **satu nombor lebih sejuk**. Never _lebih tinggi_ or _lebih rendah_ (kon 05 is cooler than kon 04).

### The unity formula

**Formula Seger (UMF)** at first mention on a page, then **formula Seger** (or **UMF**); UI short panel heading **Formula Seger** and toggle **Molar / Uniti** (**Native check**). "unity" as the flux-normalised scaling is **uniti** ("dalam uniti": jumlah fluks sama dengan 1). "limit formula" is **formula had** (distinct from legal **had pendedahan** / **had maksimum**).

### Gender-neutral wording

Malay pronouns (_anda_, _dia_, _mereka_) and nouns (_pengguna_, _pembuat tembikar_, _ahli seramik_) are gender-neutral. Avoid _tuan/puan_ or _encik/cik_.

### The reader in the guides

Short, plain sentences in standard Malay. Bare-verb imperatives for steps, passive `di-` or active statements for explanations. Preserve every `{#id}`, `{{…}}`, `:::`, `::`, callout (`> [!NOTE]`, `> [!WARNING]`), heading level, list count, table geometry, and link verbatim. Add `{{en: term}}` on the first use per section of glossary terms marked **show English**.

### The app's feature names

Keep exact UI names, first letter capitalised, without quotation marks (preserve tags like `<b>` or `<settings>` when English has them):

| English                       | Malay (button, label)             | In running text                      |
| ----------------------------- | --------------------------------- | ------------------------------------ |
| Compare                       | Bandingkan                        | perbandingan; ciri Bandingkan        |
| Suggest amounts (and compare) | Cadangkan jumlah (dan bandingkan) | ciri Cadangkan jumlah                |
| Match with what I have        | Padankan dengan bahan sedia ada   | ciri Padankan dengan bahan sedia ada |
| Replace lead                  | Gantikan plumbum                  | ciri Gantikan plumbum                |
| Settings                      | Tetapan                           | tetapan                              |
| Notebook                      | Buku nota                         | buku nota                            |
| Library                       | Pustaka                           | pustaka                              |
| Standard                      | Standard                          | bahan standard                       |
| My materials                  | Bahan saya                        | bahan saya; tab Bahan saya           |
| Trial                         | Cubaan                            | cubaan                               |

### Law in Malaysia and Singapore

Use statutory wording accurately and never shift a legal comparator:

- **Comparators:** `at most` / `no more than` → **tidak melebihi** / **paling banyak** (the limit itself passes); `less than` / `under` → **kurang daripada** / **di bawah** (the limit itself fails); `at least` / `or more` → **sekurang-kurangnya** / **atau lebih**; `more than` / `over` → **lebih daripada** / **melebihi**. Never translate _at most_ as _kurang daripada_.
- **Malaysia silica (USECHH 2000, Jadual I, JKKP/DOSH):** **had pendedahan** (TWA 8 jam): kuarza respirabel `0.1 mg/m³`, kristobalit dan tridimit `0.05 mg/m³`; **silika kristalin respirabel**; garis panduan PPE DOSH 2005 (N95 harian; N99, N100 lebih tinggi; juga menerima AS/NZS 1716, EN 149, piawaian Korea dan Jepun).
- **Malaysia food contact (_Peraturan-Peraturan Makanan 1985_, Peraturan 28 & Jadual Ketiga Belas, P.U. (A) 48/2026, berkuat kuasa 1 Ogos 2026):** **plumbum** dan **kadmium**; kategori _pinggan mangkuk_ (`myFlat`), _barang cembung kecil_ (`mySmall`), _barang cembung besar_ (`myLarge`), _perkakas masak_ (`myCooking`).
- **Malaysia GHS (CLASS 2013):** **Helaian Data Keselamatan (SDS)**, **kata isyarat** (**Bahaya**, **Amaran**), **piktogram**, **pernyataan bahaya**.
- **Malaysia & Singapore emergency / poison lines:** Malaysia **MERS 999** and **Pusat Racun Negara (USM)** `04-6536 999` (Isnin–Jumaat 8:00–22:00, hujung minggu & cuti umum 8:00–17:00, Telegram); Singapore **995** (SCDF, SMS 70995), **Ministry of Health (MOH)**, **Ministry of Manpower (MOM)**, Singapore _Food Regulations_ reg. 37(3).
- **EU directives** where cited in English: write **Arahan EU 84/500/EEC**, **Arahan (EU) 2017/2398**, **Peraturan CLP (EC) No 1272/2008**, keeping exact numbers.

### Pitfalls

- **sepuh vs enamel vs varnis vs cat:** Ceramic glaze is **sepuh** (_sepuh seramik_ in titles/descriptions; _glasir_ noted as alternate). Never **enamel** (metal enamel), **varnis** (varnish), or **cat** (paint).
- **tanur vs ketuhar vs tungku:** Pottery kiln is **tanur** (DBP). Kitchen oven is **ketuhar**. Never Indonesian **tungku** (triggers Tier 2 contamination).
- **plumbum vs timbal:** Lead (Pb) is **plumbum** (DBP & Malaysian law). Never Indonesian _timbal_.
- **silika vs silikon vs kuarza:** Oxide SiO₂ is **silika**; element Si and rubber are **silikon** (never _silikon_ for SiO₂!); mineral is **kuarza**.
- **kalsium karbonat vs kapur:** Whiting (CaCO₃) is **kalsium karbonat**; **kapur** (lime) is used only for CaO / lime frits.
- **boron vs asid borik vs boraks:** B₂O₃ is **boron (B₂O₃)** / **boron oksida**; boric acid is **asid borik**; borax is **boraks**.
- **potasy (K₂O) vs soda (Na₂O):** In UMF use **kalium (K₂O)** and **natrium (Na₂O)** (formal: _kalium oksida_, _natrium oksida_). Soda ash is **abu soda** (natrium karbonat); safety guide's _potash_ (K₂CO₃) is **kalium karbonat**.
- **respirator vs ventilator vs pengudaraan:** Mask is **respirator** (_topeng respirator_); hospital ventilator is **ventilator** (never meant here); room air exchange is **pengudaraan**.
- **panduan vs manual:** The app's six guides are **panduan**; a kiln/controller/sitter manual is **manual** (_manual tanur_).
- **retak halus vs retak seribu vs retak sejuk (dunting):** Unwanted crazing is **retak halus**; intentional crackle is **retak seribu**; cooling crack through clay is **retak dunting**.
- **graviti tentu vs ketumpatan:** Specific gravity is **graviti tentu (SG)** (dimensionless ratio, e.g. `1.45`); **ketumpatan** is glaze density in general (covering SG, °Bé, pint weight).
- **simpan salinan / buang / padam / tetapan:** Never use Indonesian _simpan sebagai_, _hapus_, _setelan_, _belum tentu_, _perlu diingat_, or _tungku_.

## 2. Glossary

Terms marked **show English** receive `<en>…</en>` (in tagged UI messages) or `{{en: …}}` (first use per section in guides). **No source**: chosen from standard Malay/DBP patterns without a Malay studio-pottery supplier catalogue; **Native check**: flag for a Malaysian or Singaporean potter to confirm.

### 2.1 Glaze and its chemistry

| English                                      | Malay                                      | Notes                                                                                                                                    |
| -------------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| glaze                                        | sepuh; menyepuh; bersepuh, disepuh         | **show English**. DBP PRPM, UiTM, Kraftangan. Use "sepuh seramik" in titles/descriptions; _glasir_ also occurs in studios. Native check. |
| glass former                                 | pembentuk kaca                             | **show English**. RO₂ column. UI: "Pembentuk kaca - RO₂". Native check.                                                                  |
| flux                                         | fluks                                      | **show English**. DBP sains bahan & seramik. UI: "Fluks - R₂O dan RO". Not soldering flux.                                               |
| stabilizer                                   | penstabil                                  | **show English**. DBP standard form. UI: "Penstabil - R₂O₃". Native check.                                                               |
| oxide                                        | oksida                                     | Formulas never translated.                                                                                                               |
| R₂O and RO                                   | R₂O dan RO                                 | Symbols kept.                                                                                                                            |
| alkali, alkaline                             | alkali; beralkali                          | "frit beralkali", "tinggi alkali" (R₂O oxides, not pH).                                                                                  |
| unity molecular formula (UMF)                | formula Seger (UMF)                        | **show English**. Write "formula Seger (UMF)" once, then "formula Seger". Native check.                                                  |
| unity                                        | uniti                                      | Fluxes scaled to 1 ("dalam uniti", "Molar / Uniti"). No source. Native check.                                                            |
| limit formula (target formula)               | formula had (formula sasaran)              | **show English**. Keep apart from legal "had pendedahan" / "had maksimum". No source. Native check.                                      |
| silica to alumina ratio                      | nisbah silika kepada alumina               | **show English**. DBP: _nisbah_. UI: "Nisbah silika kepada alumina : {ratio}".                                                           |
| flux balance                                 | imbangan fluks                             | UI: "Imbangan fluks". No source. Native check.                                                                                           |
| oxide analysis (analysis, chemical analysis) | analisis oksida (analisis, analisis kimia) | DBP standard chemistry.                                                                                                                  |
| formula (raw formula, fired)                 | formula (formula mentah; selepas dibakar)  | Raw: _mentah_; fired: _selepas dibakar_ / _dibakar_.                                                                                     |
| loss on ignition (LOI)                       | susut nyalaan (LOI)                        | **show English**. DBP analytical chemistry. Keep "LOI" where UI uses it alone. Native check.                                             |
| mole                                         | mol                                        | SI unit.                                                                                                                                 |
| molecular weight                             | berat molekul                              | DBP chemistry.                                                                                                                           |
| equivalent weight, fired weight              | berat setara; berat selepas dibakar        | UI columns. No source. Native check.                                                                                                     |
| melt (noun)                                  | leburan                                    | Molten glaze in kiln; verb _melebur_.                                                                                                    |
| thermal expansion (expansion)                | pengembangan terma (pengembangan)          | **show English**. DBP PRPM / UKM. UI: "Pengembangan, ×10⁻⁶/°C".                                                                          |
| stiff, fluid, runny (viscosity)              | pekat, cair, mengalir (kelikatan)          | DBP: _kelikatan_ (viscosity).                                                                                                            |
| raw, fired                                   | mentah; dibakar                            | "kaolin mentah", "plumbum mentah", "barangan dibakar".                                                                                   |
| gloss, satin, matte                          | berkilat, satin, kusam (mat)               | DBP: _berkilat_, _kusam_. Native check.                                                                                                  |
| opaque, transparent, translucent, clear      | legap, lut sinar, lut cahaya, jernih       | DBP PRPM ("sepuh legap", _lut sinar_, _lut cahaya_, _jernih_).                                                                           |
| stable, durable                              | stabil; tahan lasak                        | "tahan asid" = acid-resistant.                                                                                                           |
| crystals, crystalline                        | hablur (kristal); berhablur (kristalin)    | Use _kristalin_ in statutory _silika kristalin_; _hablur_ for glaze crystals. Native check.                                              |
| boron blue                                   | "biru boron"                               | Keep quotation marks. No source. Native check.                                                                                           |
| celadon                                      | seladon                                    | Established ceramic loanword; palette "Hijau seladon". Native check.                                                                     |
| tenmoku (temmoku)                            | tenmoku                                    | Japanese loanword; palette "Karat tenmoku".                                                                                              |

### 2.2 Materials and oxides

| English                                           | Malay                                             | Notes                                                                                   |
| ------------------------------------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------- |
| silica (SiO₂)                                     | silika (SiO₂)                                     | **show English**. DBP. Formal: _silikon dioksida_. Never _silikon_ for SiO₂.            |
| alumina (Al₂O₃)                                   | alumina (Al₂O₃)                                   | Formal: _aluminium oksida_.                                                             |
| boron (B₂O₃)                                      | boron (B₂O₃)                                      | Formal: _boron oksida_ / _oksida borik_. Never _asid borik_.                            |
| potash (K₂O)                                      | kalium (K₂O)                                      | **show English**. Formal: _kalium oksida_. Safety guide's _potash_ = _kalium karbonat_. |
| soda (Na₂O)                                       | natrium (Na₂O)                                    | **show English**. Formal: _natrium oksida_. Not _abu soda_ (Na₂CO₃).                    |
| lithium (Li₂O)                                    | litium (Li₂O)                                     | Formal: _litium oksida_.                                                                |
| calcium, lime (CaO)                               | kalsium (CaO); kapur                              | Use _kalsium_ in UMF; _kapur_ only for lime frits / CaO.                                |
| magnesium, magnesia (MgO)                         | magnesium (MgO); magnesia                         | Formal: _magnesium oksida_.                                                             |
| barium (BaO), barium carbonate                    | barium (BaO); barium karbonat                     | DBP chemistry.                                                                          |
| strontium (SrO)                                   | strontium (SrO)                                   | Strontium karbonat.                                                                     |
| zinc (ZnO), zinc oxide                            | zink (ZnO); zink oksida                           | DBP spelling _zink_ (never Indonesian _seng_).                                          |
| lead (PbO)                                        | plumbum (PbO)                                     | DBP & Peraturan-Peraturan Makanan 1985 (never Indonesian _timbal_).                     |
| iron (red iron oxide, black iron oxide)           | besi (oksida besi merah, oksida besi hitam)       | Formal: _ferum oksida_ / _besi oksida_.                                                 |
| titanium, titania (TiO₂)                          | titanium (TiO₂); titanium dioksida                | DBP chemistry.                                                                          |
| raw materials (materials)                         | bahan mentah (bahan)                              | UiTM / DBP.                                                                             |
| feldspar (spar)                                   | feldspar                                          | **show English**. DBP / UiTM.                                                           |
| potash feldspar, soda feldspar                    | feldspar kalium; feldspar natrium                 | Standard mineralogy.                                                                    |
| nepheline syenite                                 | nefelin sienit                                    | **show English**. No source. Native check.                                              |
| Cornish stone (Cornwall stone, china stone)       | batu Cornwall (batu Cornish)                      | Keep name; not pebble. No source. Native check.                                         |
| kaolin (UK: china clay)                           | kaolin (tanah liat porselin)                      | **show English**. DBP. Never country China.                                             |
| calcined                                          | terkalsin (dikalsin)                              | DBP: _kalsin_, _terkalsin_. Native check.                                               |
| ball clay                                         | tanah liat bebola (ball clay)                     | **show English**. DBP / ceramics usage. Native check.                                   |
| bentonite                                         | bentonit                                          | DBP mineralogy.                                                                         |
| slip clay                                         | tanah liat slip                                   | Self-fluxing clay. No source. Native check.                                             |
| whiting                                           | kalsium karbonat (whiting)                        | **show English**. Clear chemical name; avoid bare _kapur_. Native check.                |
| dolomite, talc                                    | dolomit; talkum                                   | DBP / UiTM (_talkum_).                                                                  |
| wollastonite                                      | wolastonit                                        | Standard mineral name. Native check.                                                    |
| flint                                             | flin (batu api)                                   | **show English**. DBP: _flin_. Native check.                                            |
| quartz (free quartz, free silica)                 | kuarza (kuarza bebas, silika bebas)               | DBP.                                                                                    |
| frit                                              | frit                                              | **show English**. DBP ceramics/glass loanword. Native check.                            |
| raw borates (borax, colemanite, ulexite)          | borat mentah (boraks, kolemanit, uleksit)         | Standard chemical names.                                                                |
| soda ash, bone ash, wood ash                      | abu soda; abu tulang; abu kayu                    | DBP chemistry & craft.                                                                  |
| colorant                                          | pewarna                                           | **show English**. DBP.                                                                  |
| stain                                             | pewarna siap bakar (stain)                        | **show English**. Distinct from raw oxide _pewarna_. No source. Native check.           |
| cobalt, copper, chrome, manganese, nickel         | kobalt; kuprum; kromium; mangan; nikel            | DBP chemistry (_kuprum_, not _tembaga_ in oxides).                                      |
| rutile                                            | rutil                                             | Standard mineral name.                                                                  |
| opacifier                                         | pemlegap (bahan pemlegap)                         | From DBP _legap_. No source. Native check.                                              |
| zircon                                            | zirkon (zirkonium silikat)                        | Distinct from _zirkonia_ (ZrO₂).                                                        |
| suspender                                         | bahan ampaian (pengampai)                         | From DBP _ampaian_. No source. Native check.                                            |
| refractory                                        | refraktori (tahan panas)                          | DBP materials science.                                                                  |
| softening point, half-sphere point (fusion, flow) | takat lembut; takat hemisfera (pelakuran, aliran) | DBP: _takat lembut_. No source. Native check.                                           |
| substitute (stand-in, replacement)                | bahan pengganti (pengganti)                       | DBP.                                                                                    |

### 2.3 Clay, ware and firing stages

| English                         | Malay                                                | Notes                                                                  |
| ------------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------- |
| clay body (body)                | jasad tanah liat (jasad)                             | **show English**. DBP / UiTM (_jasad seramik_). Native check.          |
| ware (pot, piece)               | barangan seramik (tembikar, bekas, unit)             | Kraftangan / Makanan 1985.                                             |
| functional ware                 | barangan kegunaan makanan (perkakas kegunaan harian) | Distinct from decorative ware.                                         |
| hollowware, flatware            | barang cembung; pinggan mangkuk                      | Malaysia _Peraturan-Peraturan Makanan 1985_ Jadual Ketiga Belas!       |
| earthenware                     | tembikar tanah                                       | **show English**. DBP. Low-fire porous body.                           |
| stoneware                       | tembikar batu                                        | **show English**. DBP. High-fire vitrified body. Native check.         |
| porcelain                       | porselin                                             | DBP.                                                                   |
| vitreous, vitrification         | berkaca (vitrifikasi); pemvitrifikasian              | DBP: _vitrifikasi_. Native check.                                      |
| porous, porosity                | berliang; keliangan                                  | DBP (_berliang_, _keliangan_).                                         |
| mature, maturity                | matang; kematangan                                   | Reaching firing maturity.                                              |
| plastic, plasticity             | plastik; keplastikan                                 | Clay workability (DBP: _keplastikan_).                                 |
| greenware                       | tembikar mentah (belum dibakar)                      | **show English**. Not green colour. Native check.                      |
| leather-hard                    | separa kering (keras kulit)                          | DBP / ceramics usage. Native check.                                    |
| bone dry                        | kering sepenuhnya                                    | Fully dry before firing.                                               |
| bisque (UK: biscuit)            | biskut (pembakaran biskut)                           | **show English**. DBP / Malaysian ceramics (not Indonesian _biskuit_). |
| glaze firing (UK: glost firing) | pembakaran sepuh                                     | **show English**. Matches _sepuh_. Native check.                       |
| once-firing (single firing)     | pembakaran sekali (pembakaran tunggal)               | **show English**. No source. Native check.                             |
| slip                            | slip (lumpur tanah liat)                             | Clay in water.                                                         |
| engobe                          | engob                                                | Loanword. Native check.                                                |
| underglaze                      | bawah sepuh (underglaze)                             | Decoration under clear glaze. No source. Native check.                 |
| foot                            | tapak (kaki bekas)                                   | Unglazed base rim.                                                     |
| low fire, mid fire, high fire   | suhu rendah, suhu sederhana, suhu tinggi             | Pembakaran suhu rendah/sederhana/tinggi.                               |
| raku                            | raku                                                 | Japanese loanword.                                                     |

### 2.4 Kilns, cones and firing

| English                                                                     | Malay                                                                           | Notes                                                                      |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | tanur elektrik; tanur gas; tanur manual                                         | DBP PRPM (_tanur_). NEVER _tungku_.                                        |
| firing, fire (verb), load                                                   | pembakaran; membakar (bakar); muatan tanur                                      | DBP.                                                                       |
| kiln shelf (shelf)                                                          | rak tanur                                                                       | Refractory slab.                                                           |
| element                                                                     | elemen pemanas (gegelung pemanas)                                               | Electric kiln coil; distinct from chemical _unsur_.                        |
| cone (pyrometric cone)                                                      | kon (kon pirometrik)                                                            | **show English**. DBP (_kon_, not Indonesian _kerucut_). Native check.     |
| cone number, cone chart                                                     | nombor kon; carta kon                                                           | Keep leading zeros (06, 04).                                               |
| self-supporting, large and small (junior) cones, bars                       | kon berdiri sendiri; kon besar dan kon kecil; bar kon                           | No source. Native check.                                                   |
| witness cone                                                                | kon saksi                                                                       | **show English**. No source. Native check.                                 |
| cone pack                                                                   | pek kon (set tiga kon)                                                          | **show English**. No source. Native check.                                 |
| guide cone, firing cone, guard cone                                         | kon panduan; kon sasaran; kon pengawal                                          | No source. Native check.                                                   |
| heatwork                                                                    | kerja haba                                                                      | **show English**. No source. Native check.                                 |
| heating rate (rate, climb), peak                                            | kadar pemanasan (kadar); suhu puncak                                            | DBP physics.                                                               |
| ramp                                                                        | kadar perubahan suhu (ramp)                                                     | **show English**. Firing-log label: "Kadar suhu". No source. Native check. |
| hold (soak)                                                                 | tahan suhu (hold)                                                               | **show English**. Firing-log label: "Tahan". No source. Native check.      |
| schedule (firing schedule, program, preset, segment)                        | jadual pembakaran (program, pratetap, segmen)                                   | Keep controller preset names in English.                                   |
| controller                                                                  | pengawal suhu (pengawal)                                                        | Electronic kiln controller.                                                |
| cone offset (offset)                                                        | pelarasan kon (ofset)                                                           | No source. Native check.                                                   |
| kiln sitter (Kiln-Sitter, sitter)                                           | suis automatik Kiln-Sitter (Kiln-Sitter)                                        | **show English**. Keep Dawson trademark. No source. Native check.          |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | rod pengesan; cakar; pemberat; plat picu; penyokong kon; tiub; tolok pembakaran | No source. Native check.                                                   |
| limit timer                                                                 | pemasa had                                                                      | Backup shutoff timer.                                                      |
| infinite switch (Off, Low, Medium, High)                                    | suis tanpa langkah (Off, Low, Medium, High)                                     | Keep switch position labels clear. No source. Native check.                |
| pyrometer, thermocouple                                                     | pirometer; termogandingan                                                       | DBP physics (_termogandingan_).                                            |
| peephole (spy hole)                                                         | lubang intai                                                                    | Firing-log label: "Lubang intai". No source. Native check.                 |
| vent, downdraft vent, hood vent                                             | pengudaraan tanur; penyedut aliran bawah; hud penyedut                          | Kiln venting.                                                              |
| candling (preheat)                                                          | prapemanasan perlahan (pengeringan awal)                                        | **show English**. No source. Native check.                                 |
| burnout                                                                     | pembakaran bahan organik                                                        | Carbon/organic burnout.                                                    |
| red heat, dull red                                                          | bara merah; merah malap                                                         | Kiln glow stages.                                                          |
| quartz inversion                                                            | penyongsangan kuarza                                                            | **show English**. DBP: _penyongsangan_. Native check.                      |
| oxidation                                                                   | pengoksidaan                                                                    | **show English**. DBP chemistry.                                           |
| reduction                                                                   | penurunan                                                                       | **show English**. DBP chemistry (_tindak balas penurunan_).                |
| atmosphere                                                                  | atmosfera tanur (atmosfera)                                                     | Firing-log label: "Atmosfera".                                             |
| drop-and-hold                                                               | turun-dan-tahan                                                                 | **show English**. No source. Native check.                                 |
| slow cooling (slow cool)                                                    | penyejukan perlahan                                                             | Controlled cooling.                                                        |
| underfired, overfired                                                       | kurang bakar; terlebih bakar                                                    | Standard pottery usage.                                                    |
| kiln wash                                                                   | salutan pelindung rak                                                           | Refractory shelf coating. No source. Native check.                         |
| stilt                                                                       | penyangga berkaki (stilt)                                                       | Low-fire support. No source. Native check.                                 |
| cookie                                                                      | lapik biskut                                                                    | Catch disc; not food biscuit. No source. Native check.                     |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | kon Seger; kon Staffordshire; gelang Bullers; bar Holdcroft                     | Keep proper names.                                                         |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | Peredam; Udara primer; Udara sekunder; Penunu; Api pandu; Penghembus            | Firing-log fields. No source. Native check.                                |
| Ox Probe                                                                    | Prob oksigen                                                                    | Firing-log field. No source. Native check.                                 |
| Draw Tile                                                                   | Jubin tarik                                                                     | Firing-log field. No source. Native check.                                 |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | Delta; Beza suhu; Kon atas; Kon bawah                                           | Firing-log fields.                                                         |
| Salt, Soda, Sawdust                                                         | Garam; Soda; Habuk kayu                                                         | Atmosphere firings.                                                        |
| Ring {n}                                                                    | Gelang {n}                                                                      | Firing-log field (pyrometric ring).                                        |

### 2.5 Defects and glaze fit

| English                     | Malay                              | Notes                                                                                                       |
| --------------------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| glaze fit (fit)             | keserasian sepuh                   | **show English**. Glaze-to-body expansion match. No source. Native check.                                   |
| defect                      | kecacatan                          | DBP.                                                                                                        |
| crazing (craze)             | retak halus                        | **show English**. Unwanted crack network. Native check.                                                     |
| crackle                     | retak seribu                       | Intentional decorative crackle. Native check.                                                               |
| shivering                   | mengelupas (shivering)             | **show English**. Sharp flaking from over-compression. No source. Native check.                             |
| crawling (crawl)            | menguncup (crawling)               | **show English**. Pulling back into bare islands (distinct from baby _merangkak_). No source. Native check. |
| pinholing (pinholes)        | lubang jarum                       | **show English**. Unhealed gas pits. Native check.                                                          |
| blistering (blisters)       | melepuh (lepuh)                    | Sharp burst bubbles.                                                                                        |
| running (run, runny)        | meleleh                            | Glaze flowing down the pot.                                                                                 |
| devitrification             | penyahkacaan                       | **show English**. Unwanted cooling crystals. No source. Native check.                                       |
| dunting                     | retak dunting (retak tegasan haba) | **show English**. Thermal cooling crack in clay. No source. Native check.                                   |
| leaching (leach, leachable) | larut lesap (melarut lesap)        | **show English**. DBP PRPM. Covers all metals, not only Pb/Cd.                                              |
| specks                      | bintik gelap (bintik)              | Coarse dark spots.                                                                                          |
| milky, clouding             | keruh keputihan; mengeruh          | Clouding in pooled glaze.                                                                                   |
| dry, chalky                 | kering; berkapur                   | Rough dull underfired surface.                                                                              |
| breaks (over edges)         | berubah tona pada tepian           | Glaze thinning over edges. No source. Native check.                                                         |
| flashing (flash)            | kilasan wap warna (flashing)       | Volatile copper/chrome transfer. No source. Native check.                                                   |
| thermal shock               | kejutan terma                      | DBP physics.                                                                                                |

### 2.6 Making and applying glaze

| English                                | Malay                                  | Notes                                                        |
| -------------------------------------- | -------------------------------------- | ------------------------------------------------------------ |
| batch                                  | kelompok (adunan)                      | One mixed batch or factory lot.                              |
| batch recipe                           | resipi kelompok                        | Raw materials by weight.                                     |
| base (base glaze), on top              | asas (sepuh asas); tambahan atas asas  | Distinct from chemical base (_bes_).                         |
| percent, parts (parts by weight)       | peratus; bahagian (mengikut berat)     | UI units.                                                    |
| scale (weighing)                       | penimbang                              | Distinct from _skala_ (rescaling).                           |
| tare                                   | tara (sifarkan penimbang)              | DBP lab usage.                                               |
| slurry                                 | buburan (bancuhan sepuh)               | **show English**. DBP (_buburan_). Native check.             |
| slake                                  | rendam (tanpa dikacau)                 | Letting powder soak before mixing.                           |
| sieve (UK also: lawn)                  | ayak (penapis)                         | Verb: _ayak_ / _mengayak_.                                   |
| mesh                                   | mesh                                   | Keep mesh numbers verbatim (`80 mesh`).                      |
| specific gravity (SG)                  | graviti tentu (SG)                     | **show English**. DBP PRPM. Dimensionless ratio (`SG 1.45`). |
| pint weight                            | berat pain (pain imperial)             | Imperial pint (568 mL).                                      |
| degrees Baumé (°Bé), hydrometer        | darjah Baumé (°Bé); hidrometer         | DBP physics.                                                 |
| density (glaze density)                | ketumpatan (ketumpatan sepuh)          | Setting label covering SG, °Bé, pint weight.                 |
| thixotropy (thixotropic, gelled)       | tiksotropi (tiksotropik, bergel)       | **show English**. DBP chemistry. Native check.               |
| flocculant (flocculate)                | flokulan (memflokulat)                 | **show English**. DBP chemistry. Native check.               |
| deflocculant                           | penyahflokulat (deflokulan)            | **show English**. DBP chemistry. Native check.               |
| Epsom salts                            | garam Epsom (magnesium sulfat)         | Standard name.                                               |
| CMC gum (gum, binder, brushing medium) | gam CMC (pengikat, medium berus)       | Keep CMC.                                                    |
| suspension, settle, hard-panning       | ampaian; mendap; mendapan keras        | DBP (_ampaian_, _mendap_).                                   |
| dipping, pouring, brushing, spraying   | mencelup; menuang; memberus; menyembur | Application methods.                                         |
| coat (coating)                         | lapisan (salutan)                      | Not garment.                                                 |
| wax resist                             | lilin penghalang (wax resist)          | **show English**. No source. Native check.                   |
| test tile                              | jubin ujian                            | **show English**.                                            |
| line blend                             | adunan garis                           | **show English**. No source. Native check.                   |
| triaxial blend                         | adunan tiga penjuru (triaksial)        | No source. Native check.                                     |
| lot number                             | nombor lot                             | Supplier sack code.                                          |
| technical data sheet (TDS)             | Helaian Data Teknikal (TDS)            | Distinct from SDS.                                           |

### 2.7 Health and safety

| English                                                | Malay                                                       | Notes                                                                                             |
| ------------------------------------------------------ | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| dust                                                   | habuk (debu)                                                | DBP / DOSH uses _habuk_ for occupational dust.                                                    |
| respirable crystalline silica (RCS)                    | silika kristalin respirabel (RCS)                           | **show English**. DOSH Malaysia USECHH 2000 / CLASS 2013.                                         |
| crystalline silica, amorphous silica, cristobalite     | silika kristalin; silika amorfus; kristobalit               | DBP / DOSH.                                                                                       |
| silicosis, COPD                                        | silikosis; penyakit pulmonari obstruktif kronik (COPD)      | Medical standard Malaysia.                                                                        |
| exposure limit, action level                           | had pendedahan; paras tindakan                              | DOSH USECHH 2000 (_had pendedahan yang dibenarkan_).                                              |
| respirator                                             | respirator (topeng respirator)                              | Filtering mask, never hospital _ventilator_ or surgical mask.                                     |
| N95, P100, FFP2, FFP3, P2, P3                          | N95, P100, FFP2, FFP3, P2, P3                               | Never translated.                                                                                 |
| half mask, powered respirator (PAPR)                   | topeng separuh muka; respirator berkuasa udara (PAPR)       | DOSH PPE guidelines.                                                                              |
| fit test                                               | ujian kesesuaian topeng                                     | Face-seal check.                                                                                  |
| HEPA vacuum (dust Class M)                             | vakum HEPA (habuk Kelas M)                                  | Keep HEPA and Class M.                                                                            |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | pembersihan basah (mop basah, lap basah); menyapu kering    | Wet control vs dry sweeping.                                                                      |
| local exhaust ventilation (LEV)                        | pengudaraan ekzos setempat (LEV)                            | **show English**. DOSH Malaysia official term!                                                    |
| make-up air                                            | udara ganti                                                 | Fresh replacement air.                                                                            |
| spray booth (water-backed booth), overspray            | ruang semburan (ruang semburan tirai air); semburan lebihan | Studio safety.                                                                                    |
| fumes (kiln fumes)                                     | wasap (wasap tanur)                                         | DBP / DOSH (_wasap_ = fumes).                                                                     |
| carbon monoxide (CO), CO alarm                         | karbon monoksida (CO); penggera CO                          | Standard Malay.                                                                                   |
| metal fume fever, manganism                            | demam wasap logam; manganisme                               | Medical terms.                                                                                    |
| safety data sheet (SDS; older: MSDS)                   | Helaian Data Keselamatan (SDS)                              | DOSH CLASS 2013 Malaysia!                                                                         |
| GHS, pictogram, signal word, hazard statement          | GHS; piktogram; kata isyarat; pernyataan bahaya             | DOSH CLASS 2013 ("Bahaya", "Amaran").                                                             |
| Not classified                                         | Tidak dikelaskan                                            | Official CLASS 2013 wording; never "tidak berbahaya".                                             |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | Kumpulan IARC 1, 2A, 2B, 3 (karsinogenik)                   | Keep IARC and numbers.                                                                            |
| toxic, harmful                                         | toksik; memudaratkan                                        | Keep CLASS/GHS severity levels distinct ("Toksik jika tertelan" vs "Memudaratkan jika tertelan"). |
| soluble, insoluble, slightly soluble                   | larut; tidak larut; sedikit larut                           | DBP chemistry.                                                                                    |
| swallow (ingestion), breathe in (inhalation)           | tertelan (pengingesan); tersedut (penyedutan)               | Plain words preferred in guides.                                                                  |
| acute, chronic                                         | akut; kronik                                                | Standard medical Malay.                                                                           |
| poison centre (poison line, poison control)            | pusat racun (talian maklumat racun)                         | Malaysia: _Pusat Racun Negara_ (USM).                                                             |
| blood lead test, blood lead reference value            | ujian plumbum darah; nilai rujukan plumbum darah            | Medical standard.                                                                                 |
| lead-free (leadless)                                   | bebas plumbum (tanpa plumbum)                               | Never equals food-safe automatically.                                                             |
| food safe (food-safe)                                  | selamat untuk makanan                                       | **show English**. Legal acid-leach standard.                                                      |
| leach test (laboratory leach test, metal release test) | ujian larut lesap (ujian makmal pelepasan logam)            | Covers all metals, not only Pb/Cd.                                                                |
| liner glaze                                            | sepuh pelapik dalaman                                       | **show English**. Food-contact interior glaze. Native check.                                      |
| contact dermatitis, barrier cream                      | dermatitis sentuhan; krim penghalang                        | Standard medical Malay.                                                                           |
| infrared (IR), IR-rated welding glasses, shade 3       | inframerah (IR); cermin mata kimpalan bertaraf IR, gred 3   | Kiln viewing safety.                                                                              |
| combustible, clearance, dedicated circuit              | mudah terbakar; jarak kelegaan; litar khusus                | Electrical and fire safety.                                                                       |

### 2.8 The app's own words

| English                                                                                | Malay                                                                                                     | Notes                                                   |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| recipe (Recipes)                                                                       | resipi (Resipi)                                                                                           | DBP (_resipi_, never Indonesian _resep_).               |
| studio notebook (notebook)                                                             | buku nota studio (buku nota)                                                                              | Never Indonesian _buku catatan_.                        |
| material (Materials)                                                                   | bahan (Bahan)                                                                                             |                                                         |
| My materials                                                                           | Bahan saya                                                                                                |                                                         |
| Standard (standard materials)                                                          | Standard (bahan standard)                                                                                 | Built-in list.                                          |
| library                                                                                | pustaka                                                                                                   | Built-in material list.                                 |
| additive (Additives)                                                                   | bahan tambah (Bahan tambah)                                                                               |                                                         |
| amount (Amount)                                                                        | jumlah (Jumlah)                                                                                           |                                                         |
| Share                                                                                  | Bahagian (%)                                                                                              | Column for batch percentage, not sharing.               |
| To percent, To parts, Scale to a batch, Scale                                          | Ke peratus; Ke bahagian; Skala ke kelompok; Skala                                                         | Rescaling buttons.                                      |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | Saiz kelompok; senarai timbangan; Timbang dalam; Timbang; Ditimbang; Jumlah terkumpul; Jumlah keseluruhan | Print batch labels.                                     |
| Unity formula (Unity)                                                                  | Formula Seger (Uniti)                                                                                     | Native check.                                           |
| Wildcards                                                                              | Oksida lain                                                                                               | Colorants/opacifiers column.                            |
| Compare                                                                                | Bandingkan                                                                                                |                                                         |
| Save, Save and add next recipe, Save as a copy, Print                                  | Simpan; Simpan dan tambah resipi seterusnya; Simpan salinan; Cetak                                        | NEVER _Simpan sebagai_ (triggers Tier 2 contamination). |
| swap (Try modern materials and compare, Undo the swap)                                 | tukar ganti (Cuba bahan moden dan bandingkan; Buat asal tukar ganti)                                      |                                                         |
| like for like, gram for gram, one for one, pound for pound                             | satu dengan satu; gram demi gram; paun demi paun                                                          | Idiomatic parity.                                       |
| Suggest amounts and compare                                                            | Cadangkan jumlah dan bandingkan                                                                           |                                                         |
| Replace lead (Replace lead and compare)                                                | Gantikan plumbum (Gantikan plumbum dan bandingkan)                                                        |                                                         |
| Match with what I have (Match and compare)                                             | Padankan dengan bahan sedia ada (Padankan dan bandingkan)                                                 |                                                         |
| materials on hand (the shelf)                                                          | bahan sedia ada (senarai bahan sendiri)                                                                   | Figurative shelf, not kiln shelf.                       |
| Materials to try, Must use                                                             | Bahan untuk dicuba; Mesti guna                                                                            |                                                         |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | Ketepikan; Benarkan lebih; Tambah; Guna sebagai ganti; Kira semula; Perkara untuk diperhatikan            | Report actions.                                         |
| Discontinued, Hard to get, Historical                                                  | Dihentikan; Sukar didapati; Bersejarah                                                                    | Status badges.                                          |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | Guna gantinya; Serupa; Menggantikan; Juga dikenali sebagai; Buatan; Bahaya                                | Material detail labels.                                 |
| Kind (All kinds)                                                                       | Jenis (Semua jenis)                                                                                       | Material category filter.                               |
| Sold in, Where you work                                                                | Dijual di; Tempat anda bekerja                                                                            |                                                         |
| Firing logs (firing record)                                                            | Log pembakaran (rekod pembakaran)                                                                         |                                                         |
| field, row                                                                             | medan; baris                                                                                              | Data table terms.                                       |
| trial (Your trial, Try it now, Discard trial)                                          | cubaan (Cubaan anda; Cuba sekarang; Buang cubaan)                                                         | Never "tetamu" or Indonesian _percobaan_.               |
| Typing amounts                                                                         | Menaip jumlah                                                                                             | Decimal mark setting.                                   |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | Pembakaran (Mengikut kon Orton; Mengikut suhu, seperti program pengawal tanur)                            |                                                         |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | Ketumpatan sepuh (Graviti tentu; Darjah Baumé; Berat pain)                                                |                                                         |
| Light or dark, Colors                                                                  | Cerah atau gelap; Warna                                                                                   | Theme setting.                                          |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | Berat kelompok (Gram; Paun dan auns); Gram pada cetakan kelompok                                          |                                                         |
| Lead (Off, On, Turn lead on, Keep it off)                                              | Plumbum (Dimatikan; Dihidupkan; Hidupkan plumbum; Biarkan mati)                                           |                                                         |
| English terms (Show the English after key terms)                                       | Istilah Inggeris (Tunjukkan bahasa Inggeris selepas istilah utama)                                        |                                                         |
| Translation notice (About this translation, Suggest a correction, Read the English)    | Makluman terjemahan (Mengenai terjemahan ini; Cadangkan pembetulan; Baca bahasa Inggeris)                 |                                                         |
| Trash                                                                                  | Tong sampah                                                                                               |                                                         |
| Remove (Yes, remove), Delete my account                                                | Buang (Ya, buang); Padam akaun saya                                                                       | NEVER Indonesian _hapus_.                               |

### 2.9 Signing in

| English           | Malay                                          | Notes                                                |
| ----------------- | ---------------------------------------------- | ---------------------------------------------------- |
| two-step sign-in  | pengesahan dua langkah (pengesahan dua faktor) | Google / Apple `ms-MY`.                              |
| authenticator app | aplikasi pengesah                              | Standard `ms-MY` UI.                                 |
| setup key         | kunci persediaan                               |                                                      |
| QR code           | kod QR                                         |                                                      |
| passkey           | kunci laluan                                   | Google / Apple `ms-MY`.                              |
| recovery code     | kod pemulihan                                  |                                                      |
| security key      | kunci keselamatan                              |                                                      |
| sign in           | log masuk                                      | Standard `ms-MY` UI (never bare Indonesian _masuk_). |
| sign out          | log keluar                                     | Standard `ms-MY` UI.                                 |
| account           | akaun                                          | DBP / `ms-MY` (never Indonesian _akun_).             |
| password          | kata laluan                                    | DBP / `ms-MY` (never Indonesian _kata sandi_).       |
| trusted device    | peranti dipercayai                             | Standard `ms-MY` UI.                                 |

### 2.10 Round 14+ technical and UI additions

| English                                                                                                                          | Malay                                                                                                                                                                    | Notes                                                              |
| -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| Stull chart (unfused, matte, semi-matte, bright, underfired, crazed)                                                             | carta Stull (tidak terlakur, kusam, separa kusam, cerah, kurang bakar, retak halus)                                                                                      | **show English**. No source. Native check.                         |
| dry SG (SG of the dry materials)                                                                                                 | graviti tentu kering (graviti tentu bahan kering)                                                                                                                        | No source. Native check.                                           |
| cristobalite inversion                                                                                                           | penyongsangan kristobalit                                                                                                                                                | Beside _penyongsangan kuarza_.                                     |
| porcelain stone                                                                                                                  | batu porselin                                                                                                                                                            | Keep Chinese 瓷石 where English gives it.                          |
| synthetic ash                                                                                                                    | pengganti abu sintetik                                                                                                                                                   | Keep Japanese 土灰, 藁灰, 柞灰 where English gives them.           |
| rice-straw ash                                                                                                                   | abu jerami padi                                                                                                                                                          |                                                                    |
| sludge (dried glaze sludge)                                                                                                      | enapan (enapan sepuh)                                                                                                                                                    | DBP (_enapan_).                                                    |
| Famous glazes                                                                                                                    | Sepuh terkenal                                                                                                                                                           | Page & menu title.                                                 |
| Solve for a target                                                                                                               | Kira untuk sasaran                                                                                                                                                       | Tool name.                                                         |
| Blends for test tiles (Line, Biaxial, Triaxial)                                                                                  | Adunan untuk jubin ujian (Garis, Dwiaksial, Triaksial)                                                                                                                   | Tool and modes.                                                    |
| Paste in recipes                                                                                                                 | Tampal resipi                                                                                                                                                            | Import page.                                                       |
| Guide titles (`glazing-basics`, `making-a-glaze`, `safe-mixing`, `home-safety`, `firing`, `teaching-glaze-calculation`)          | Asas penyepuhan dari prinsip pertama; Cara membuat sepuh; Bancuhan selamat dan pengudaraan; Jangan meracuni keluarga anda; Membakar tanur asas; Mengajar pengiraan sepuh | Exact parity across front matter, `guides/ms.json`, and `ms.json`. |
| access token, connected app, revoke                                                                                              | token akses; aplikasi bersambung; batal akses                                                                                                                            | Account & MCP pages.                                               |
| tridymite, diatomite                                                                                                             | tridimit; diatomit                                                                                                                                                       | Silica minerals.                                                   |
| antimony, phosphorus, zirconium, vanadium                                                                                        | antimoni; fosforus; zirkonium; vanadium                                                                                                                                  | DBP chemistry.                                                     |
| fluorspar, cryolite, lepidolite, mullite, aplite, halloysite, smectite, montmorillonite, hectorite, sericite, limonite, ilmenite | fluorspar; kriolit; lepidolit; mulit; aplit; haloisit; smektit; montmorilonit; hektorit; serisit; limonit; ilmenit                                                       | Mineral names.                                                     |
| sensitiser, oxidiser, caustic, stannosis, skeletal fluorosis                                                                     | pemeka; pengoksida; kaustik; stanosis; fluorosis rangka                                                                                                                  | Hazard terms.                                                      |
| home swab kits, lead-test pens                                                                                                   | kit sapuan rumah; pen ujian plumbum                                                                                                                                      | Safety guides.                                                     |
| squirrel-cage fan, propeller fan, turntable, nitrile gloves, didymium glasses                                                    | kipas emparan; kipas bilah; meja pusing; sarung tangan nitril; cermin mata didimium                                                                                      | Studio equipment.                                                  |
| dry-footing, pat, plaque, bending face, plunger, mirror test                                                                     | tapak tanpa sepuh; gumpalan tanah liat; plak; muka lenturan; pelocok; ujian cermin                                                                                       | Kiln & cone terms.                                                 |

## 3. Never translated

From [terms.md](terms.md), unchanged:

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂, ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO; "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), and the "o'clock" bend positions.
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³, µg/dL, µg/mL, µm (inches and feet take **inci** and **kaki**).
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738, ASTM D-4236, EN 1388, ISO 6486, AS 4371, Directives 84/500/EEC and (EU) 2017/2398, CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" beside formula Seger; Seger, Orton (Orton Ceramic Foundation), Staffordshire, Bullers, Holdcroft.
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6"); Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others), Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona F-4, Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas, TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip, Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH, IARC, ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays, Potterycrafts, Valentine Clays, Sibelco, Imerys, Walker Ceramics; poison services in `safety/en.json`.
- **Placeholders and tags:** `{name}`, `{count}`, `{region}` and the rest, and `<b>`, `<settings>` and other tags.

## Clay labels (2026-12)

| English                                                   | Bahasa Melayu                                                                             | Note                                                                                                                                                                              |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| shrinkage (drying, firing, total)                         | pengecutan (pengecutan pengeringan, pengecutan pembakaran, jumlah pengecutan)             | As the clay pages and the clay guide write it. Summary line "shrinkage 12%" → "pengecutan 12%".                                                                                   |
| water absorption (absorption)                             | penyerapan air (penyerapan)                                                               | As the clay pages; summary line "absorption 1%" → "penyerapan 1%".                                                                                                                |
| water of plasticity                                       | air keplastikan                                                                           | Data-sheet heading, as the clay file's other labels.                                                                                                                              |
| particle size                                             | saiz zarah                                                                                | Data-sheet heading, as the records and the root file write it; the sheet's own words beside it stay as printed.                                                                   |
| dry strength                                              | kekuatan kering                                                                           | Data-sheet heading, as the records write it.                                                                                                                                      |
| terra cotta, red earthenware, white earthenware           | terakota; tembikar tanah merah; tembikar tanah putih                                      | Body classes, as the clay guide's table. "Terra cotta or red earthenware" → "Terakota atau tembikar tanah merah".                                                                 |
| flameware                                                 | tembikar tahan nyalaan                                                                    | No source. A body for cooking over a flame; no English gloss in the badge. Kept apart from "tahan api" (fire clay) and refraktori. Native check.                                  |
| paper clay                                                | tanah liat kertas                                                                         | No source.                                                                                                                                                                        |
| sculpture                                                 | arca                                                                                      | DBP. Body class "Sculpture or raku" → "Arca atau raku"; forming method "Membuat arca".                                                                                            |
| throwing, handbuilding, slip casting, pressing, extruding | melarik di roda; membina dengan tangan; menuang slip; menekan ke dalam acuan; menyemperit | Forming methods. Melarik as the clay guide and the clay file ("larikan"); menyemperit as the records and the clay guide ("disemperit", "penyemperitan"). No source. Native check. |
| jiggering, jollying                                       | jigger atau jolly                                                                         | No source; the machine names kept.                                                                                                                                                |
| casting slip                                              | slip tuangan                                                                              | As the clay file.                                                                                                                                                                 |
| terra sigillata                                           | terra sigillata                                                                           |                                                                                                                                                                                   |
| fire clay                                                 | tanah liat tahan api                                                                      | Material class, as the records.                                                                                                                                                   |
| plasticizer                                               | bahan pemplastik (pemplastik)                                                             | As the records and the chemistry warnings. "Bentonite or other plasticizer" → "Bentonit atau bahan pemplastik lain".                                                              |
| grog, molochite                                           | grog; molochite                                                                           | Molochite is a trade name.                                                                                                                                                        |
| kyanite, pyrophyllite                                     | kianit; pirofilit                                                                         | As the records. "Kyanite, pyrophyllite or refractory" → "Kianit, pirofilit atau bahan refraktori".                                                                                |
| pressure cooker, autoclave                                | periuk tekanan; autoklaf                                                                  | Glaze-fit tests; IWCT, BWIW and GBBT keep their names.                                                                                                                            |
| glaze-body bend test (GBBT)                               | ujian lenturan sepuh-jasad (GBBT)                                                         | No source.                                                                                                                                                                        |
| fit result: passed                                        | lulus                                                                                     | Options "Lulus", "Retak halus", "Mengelupas", as the clay guide.                                                                                                                  |
