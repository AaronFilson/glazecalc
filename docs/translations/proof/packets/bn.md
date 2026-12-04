# Native-Reading Review Packet: Bengali (`bn`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L0
- **Style Sheet:** [`docs/translations/bn.md`](../bn.md) (`26` `Native check` hits, `52` `No source` hits)
- **Mail Coverage:** 4 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `5` minor; model `gemini-4-neon-xhigh`, audited `2026-12-04`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/bn-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-04`
- **Counts:** 0 critical, 0 major, 5 minor (5 total open)
- **[MINOR]** `i18n-json:recipe:checks.boronLowFireTends#168` (`naturalness`) — EN: "It tends to melt early and run, so leave a wider foot." — Back-translation: "It usually melts early and runs down, so leave more space unglazed near the bottom of the vessel." — Note: Accurate explanatory paraphrase of "leave a wider foot", slightly longer than needed for a compact recipe check. — Suggested fix: `এটি সাধারণত আগেভাগে গলে গড়িয়ে পড়ে, তাই তলার দিকে বেশি জায়গা গ্লেজহীন রাখুন।`
- **[MINOR]** `i18n-json:regions:read-in-a-copy-of-the-7aidmq#518` (`naturalness`) — EN: "Read in a copy of the state''s gazette on a law firm''s site (Lakshmikumaran & Sridharan), not on the state''s own. Cristobalite and tridymite: half these values." — Back-translation: "Read from a copy of the state gazette on a law firm's site (Lakshmikumaran & Sridharan), not on the state's own site. Cristobalite and tridymite: half these values." — Note: Follows English clause order with trailing "নয়"; reordering the contrast front-first reads more idiomatically in Bengali. — Suggested fix: `রাজ্যের নিজস্ব সাইটে নয়, বরং একটি আইনি প্রতিষ্ঠানের সাইটে (Lakshmikumaran & Sridharan) থাকা রাজ্যের গেজেটের কপি থেকে পড়া। ক্রিস্টোবালাইট ও ট্রিডিমাইট: এই মানগুলোর অর্ধেক।`
- **[MINOR]** `i18n-json:regions:read-in-a-copy-of-the-3d46x0#519` (`naturalness`) — EN: "Read in a copy of the state''s gazette on a consultancy''s site (sgcms.com), not on the state''s own. The limit for respirable dust is cut off at the edge of the page in that copy, so it is not given here. Cristobalite and tridymite: half these values." — Back-translation: "Read from a copy of the state gazette on a consulting firm's site (sgcms.com), not on the state's own site. In that copy the respirable dust limit was cut off at the page margin, so it is not given here. Cristobalite and tridymite: half these values." — Note: Mirrors English appositive order in the first sentence; meaning is exact and safety nuance is intact. — Suggested fix: `রাজ্যের নিজস্ব সাইটে নয়, বরং একটি পরামর্শক প্রতিষ্ঠানের সাইটে (sgcms.com) থাকা রাজ্যের গেজেটের কপি থেকে পড়া। ওই কপিতে শ্বাসের সঙ্গে প্রবেশযোগ্য ধুলার সীমা পাতার কিনারায় কাটা পড়েছে, তাই এখানে দেওয়া হয়নি। ক্রিস্টোবালাইট ও ট্রিডিমাইট: এই মানগুলোর অর্ধেক।`
- **[MINOR]** `guide:safe-mixing:intro#826` (`terminology`) — EN: "--- title: Safe mixing and ventilation lead: How to keep glaze dust out of your lungs and kiln fumes out of your home: the habits, equipment and materials that matter most. ---" — Back-translation: "--- title: Safe mixing and ventilation lead: How to keep glaze dust out of your lungs and kiln fumes out of your room: the habits, equipment, and materials that matter most. ---" — Note: "ঘর" can read as "room" or "home"; "বাড়ি" unambiguously renders "home" in contrast to a workshop room. — Suggested fix: `--- title: নিরাপদে মেশানো ও বায়ুচলাচল lead: গ্লেজের ধুলা কীভাবে আপনার ফুসফুস থেকে আর চুল্লির (কিলন) ধোঁয়া কীভাবে আপনার বাড়ি থেকে দূরে রাখবেন: যে অভ্যাস, সরঞ্জাম ও উপাদান সবচেয়ে গুরুত্বপূর্ণ। ---`
- **[MINOR]** `famous-glaze:longquan-celadon:origin` (`terminology`) — EN: "Longquan (Dayao, Jincun, and Xiaomei kilns), Zhejiang Province, China" — Back-translation: "Longquan (Dayao, Jincun, and Xiaomei kilns), Zhejiang Province, China" — Note: Uses "ভাটি" for "kilns" rather than the style sheet's preferred "চুল্লি"; understood accurately in context. — Suggested fix: `লংচুয়ান (দায়াও, জিনকুন ও শিয়াওমেই চুল্লি), চচিয়াং প্রদেশ, চীন`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L669** (`2.7 Health and safety`): **respirable crystalline silica (RCS)** → `শ্বাসের সঙ্গে প্রবেশযোগ্য ক্রিস্টালাইন সিলিকা (RCS)` _(show English. Wikipedia ("ক্রিস্টালাইন সিলিকার সংস্পর্শে"). Native check.)_
- **L679** (`2.7 Health and safety`): **GHS, pictogram, signal word, hazard statement** → `GHS; প্রতীকচিহ্ন; সংকেত শব্দ; বিপত্তি-বিষয়ক বিবৃতি` _(Wikipedia. Signal words বিপদ / সতর্কতা. Native check.)_
- **L684** (`2.7 Health and safety`): **leach test** → `ধাতু নির্গমন পরীক্ষা` _(show English. Native check.)_
- **L687** (`2.7 Health and safety`): **nuisance dust** → `বিরক্তিকর ধুলা` _(No better term found (round 8). Native check.)_

### Ceramics, Kiln & UI Terms (11 rows; showing top 40)

- **L501** (`2.1 Glaze and its chemistry`): **flux** → `ফ্লাক্স (বিগলক)` _(show English. Tier 1. Wikipedia ("ধাতুশিল্পে বিগলক ( flux )"; দগ্ধমৃত্তিকা: feldspar "বিগলিত হয়ে"). Native check.)_
- **L506** (`2.1 Glaze and its chemistry`): **unity molecular formula (UMF)** → `সেগার সূত্র (UMF)` _(show English. No source. Native check.)_
- **L513** (`2.1 Glaze and its chemistry`): **loss on ignition (LOI)** → `পোড়ানোয় ওজন হ্রাস (LOI)` _(show English. No source; native check.)_
- **L521** (`2.1 Glaze and its chemistry`): **gloss, satin, matte** → `চকচকে, আধা-চকচকে (স্যাটিন), ম্যাট` _(Usage; native check for ম্যাট.)_
- **L542** (`2.2 Materials and oxides`): **kaolin (china clay)** → `কেওলিন (চায়না ক্লে)` _(show English. Tier 2. Wikipedia (মৃৎশিল্প "কেওলিন", "কেওলিনসমৃদ্ধ"; চীনামাটি writes "কাওলিন"; দগ্ধমৃত্তিকা and import lists "চায়না ক্লে"). Native check on কেওলিন / কাওলিন. Never চীনামাটি.)_
- **L580** (`2.3 Clay, ware and firing stages`): **leather-hard** → `চামড়ার মতো শক্ত` _(No source; native check.)_
- **L585** (`2.3 Clay, ware and firing stages`): **slip, engobe** → `স্লিপ; এনগোব` _(Wikipedia (MT article: "স্লিপ", "এনগোব"): native check.)_
- **L628** (`2.5 Defects and glaze fit`): **crazing** → `ক্রেজিং (সূক্ষ্ম চিড়ের জাল)` _(show English. Tier 1. No source. Native check.)_
- **L631** (`2.5 Defects and glaze fit`): **crawling** → `ক্রলিং (গ্লেজ গুটিয়ে যাওয়া)` _(show English. Tier 1. No source. Native check.)_
- **L632** (`2.5 Defects and glaze fit`): **pinholing** → `পিনহোল (সূক্ষ্ম ছিদ্র)` _(show English. Tier 1. No source. Native check.)_
- **L637** (`2.5 Defects and glaze fit`): **leaching** → `ধাতু নির্গমন (লিচিং)` _(show English. No source; "নির্গমন" (Wikipedia, emissions and release). Native check.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck (1B):** 999 probable typos, 2119 frequent unknown tokens.
  - `Ali` (3×, e.g. `famous-glazes/egyptian-faience bn summary`) → suggestions: Al
  - `অক্সাইডসহ` (3×, e.g. `guides/teaching-glaze-calculation/bn.md tile-maps`) → suggestions: অক্সাইডস
  - `অগলিত` (3×, e.g. `guides bn stull.regions.unfused`) → suggestions: গলিত, আগলিত
  - `অণুর` (3×, e.g. `recipe bn numbers.moleNote`) → suggestions: অসুর, অণু
  - `অনুমানে` (3×, e.g. `guides/glazing-basics/bn.md application`) → suggestions: অনুমান
  - `আমাকে` (3×, e.g. `account bn auth.keepSignedIn`) → suggestions: মাকে, সমাকে, অমাকে
  - `ইথিওপিয়ার` (3×, e.g. `famous-glazes/harlaa-trade-porcelain bn summary`) → suggestions: ইথিওপিয়া, ইথিওপিয়াই, ইথিওপিয়াএর
  - `ইমপোর্টে` (3×, e.g. `account bn import.tooBig`) → suggestions: ইমপোর্ট, ইমপোর্টস, ইমপোর্টই
  - `ইয়র্কের` (3×, e.g. `records bn high-purity-new-york-wollastonite-with-14rjx78`) → suggestions: ইয়র্কএর
  - `উত্তরটি` (3×, e.g. `account bn connect.loopbackWarning`) → suggestions: সত্তরটি, উত্তরি, উত্তরিটি
  - `উপাদানটি` (3×, e.g. `library bn material.saved`) → suggestions: অপাদানটি
  - `উল্লিখিত` (3×, e.g. `guides/home-safety/bn.md most-dangerous`) → suggestions: উল্লেখিত
  - `এটিও` (3×, e.g. `server bn second-step-account-limit`) → suggestions: টিও, শটিও, হটিও
  - `এনেছে` (3×, e.g. `account bn apps.action.restore`) → suggestions: নেছে, আনেছে, এড়েছে
  - `ওপরেরটি` (3×, e.g. `guides/firing/bn.md manual-kilns`) → suggestions: পরেরটি
  - `কমই` (3×, e.g. `recipe bn checks.zincLowFire`) → suggestions: মই, শমই, সমই
  - `কলামের` (3×, e.g. `guides/glazing-basics/bn.md cones`) → suggestions: এলামের
  - `কলের` (3×, e.g. `safety bn the-call-costs-the-same-as-1y23qzh`) → suggestions: লকের, শকলের, সকলের
  - `কাকে` (3×, e.g. `guides bn poison.label`) → suggestions: উকাকে, কশকে, কশাকে
  - `কেন্দ্রে` (3×, e.g. `safety bn for-the-public-as-well-as-1ph0yn1`) → suggestions: কেন্দ্র, কেন্দ্রী
