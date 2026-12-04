# Native-Reading Review Packet: Dari (`fa-AF`)

- **Script / Direction:** `rtl` | **Notice:** Standard | **Maturity Grade:** L2
- **Style Sheet:** [`docs/translations/fa-AF.md`](../fa-AF.md) (`21` `Native check` hits, `4` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `8` minor; model `gemini-4-neon-xhigh`, audited `2026-12-03`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/fa-AF-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-03`
- **Counts:** 0 critical, 0 major, 8 minor (8 total open)
- **[MINOR]** `i18n-json:guides:poison.label#16` (`naturalness`) — EN: "Who to call in {region}" — Back-translation: "Emergency contact in region {region}" — Note: Renders "Who to call in {region}" as "تماس عاجل" ("Emergency contact"), slightly narrowing a table that also lists non-emergency poison/medical advice and veterinary numbers (compare poison.caption#17). — Suggested fix: `نمبرهای تماس در منطقه {region}`
- **[MINOR]** `i18n-json:regions:cooking-ware-is-tested-hot-two-1q5qa3v#537` (`contamination`) — EN: "Cooking ware is tested hot, two hours in 4% acetic acid at 98 °C, while other pieces stand 24 hours at 22 °C (pieces for the microwave, 15 minutes at 100 °C), so its limits cannot be compared with the other rows or with other countries'' cooking ware. Read in the standard''s issued text on the site of a Guangdong provincial regulator, as the national database could not be reached." — Back-translation: "Cooking ware is tested hot, two hours in 4% acetic acid at 98 °C, whereas other pieces stay 24 hours at 22 °C (microwave ware, 15 minutes at 100 °C), so its limits cannot be compared with other rows or with cooking ware of other countries. This text was read in a published copy of the standard on a Guangdong provincial regulatory agency website, because accessing the national database was not possible." — Note: Uses Iranian "استان" instead of Afghan Dari "ولایت" (used elsewhere in fa-AF, e.g. safety#660 and records#445); meaning and all test temperatures/durations are preserved. — Suggested fix: `...در ویب‌سایت یک نهاد نظارتی ولایت گوانگ‌دونگ خوانده شده است...`
- **[MINOR]** `i18n-json:safety:police-nationale-short-code-toll-free-rm2j4j#794` (`terminology`) — EN: "Police Nationale short code (toll-free 80 00 11 15; legacy 17 also appears in directories)." — Back-translation: "Police Nationale short code (free 80 00 11 15; former number 17 is also seen in guidelines)." — Note: Renders "directories" as "رهنمودها" ("guidelines"); same wording in safety#795. Emergency numbers and free-call status remain exact. — Suggested fix: `کود کوتاه Police Nationale (رایگان 80 00 11 15؛ شماره سابقه 17 نیز در فهرست‌های تماس دیده می‌شود).`
- **[MINOR]** `i18n-json:safety:protection-civile-fire-and-rescue-short-1w1yob5#795` (`terminology`) — EN: "Protection Civile fire and rescue short code (toll-free 80 00 12 01; legacy 18 for fire and 15 for medical assistance also appear in directories)." — Back-translation: "Protection Civile fire and rescue short code (free 80 00 12 01; former numbers 18 for fire and 15 for health assistance are also seen in guidelines)." — Note: Renders "directories" as "رهنمودها" ("guidelines"); emergency numbers remain exact. — Suggested fix: `کود کوتاه اطفائیه و نجات Protection Civile (رایگان 80 00 12 01؛ شماره‌های سابقه 18 برای اطفائیه و 15 برای کمک صحی نیز در فهرست‌های تماس دیده می‌شوند).`
- **[MINOR]** `i18n-json:safety:police-nationale-d-hai-ti-emergency-1getl54#800` (`naturalness`) — EN: "Police Nationale d’Haïti emergency line (122 also connects to Police; local line reliability is limited)." — Back-translation: "Police Nationale d'Haïti emergency line (number 122 also connects to police; local line reliability [اعتبار خط] is limited)." — Note: Uses "اعتبار خط محلی" (more commonly "credit/validity" in Dari) instead of "قابلیت اطمینان" for "reliability"; same wording in safety#801. — Suggested fix: `خط عاجل Police Nationale d’Haïti (شماره 122 نیز به پولیس وصل می‌شود؛ قابلیت اطمینان خط محلی محدود است).`
- **[MINOR]** `i18n-json:safety:fire-service-emergency-line-local-coverage-dzi9sa#801` (`naturalness`) — EN: "Fire service emergency line (local coverage and reliability are limited)." — Back-translation: "Fire service emergency line (local coverage and reliability [اعتبار] are limited)." — Note: Uses "اعتبار محلی" instead of "قابلیت اطمینان محلی" for "local reliability"; meaning remains clear in context. — Suggested fix: `خط عاجل خدمات اطفائیه (پوشش و قابلیت اطمینان محلی محدود است).`
- **[MINOR]** `guide:home-safety:most-dangerous#818` (`contamination`) — EN: "A university ceramics safety page names lead, cadmium, cobalt and chromium among the especially hazardous glaze ingredients." — Back-translation: "A university [دانشگاهی: Iranianism] ceramics safety page names lead, cadmium, cobalt, and chrome as especially hazardous glaze materials." — Note: Uses Iranian "دانشگاهی" instead of Afghan Dari "پوهنتونی" (same in home-safety#820, #822, #823 and safe-mixing#830, #832, #833, #834); widely understood by Dari readers and preserves exact safety meaning. — Suggested fix: `یک صفحه ایمنی سرامیک پوهنتونی از سرب، کادمیوم، کبالت و کروم به‌عنوان مواد به‌ویژه خطرناک لعاب نام می‌برد.`
- **[MINOR]** `guide:safe-mixing:materials#833` (`naturalness`) — EN: "Group 2B "possibly carcinogenic to humans"" — Back-translation: "Group 2B "possibly carcinogenic to humans"" — Note: Uses somewhat bookish "امکاناً سرطان‌زا برای انسان" for IARC Group 2B "possibly carcinogenic to humans" (and Iranian "دانشگاه یوتا" instead of "پوهنتون یوتا"); distinction between Group 1, 2A, 2B, and 3 remains clear. — Suggested fix: `گروه 2B «ممکن است برای انسان سرطان‌زا باشد»`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L320** (`2.4 Kilns, cones and firing`): **Salt, Soda, Sawdust** → `نمک؛ سودا؛ اره میده (خاک‌اره)` _(Firing-log labels. Native check.)_
- **L400** (`2.7 Health and safety`): **safety data sheet (SDS; older: MSDS)** → `برگه معلومات ایمنی (SDS)` _(No source. Native check.)_
- **L401** (`2.7 Health and safety`): **GHS, pictogram, signal word, hazard statement** → `GHS؛ علامت خطر؛ کلمه هشدار؛ عبارت خطر` _(No official Dari GHS wording; Native check.)_
- **L415** (`2.7 Health and safety`): **infrared (IR), IR-rated welding glasses, shade 3** → `مادون سرخ (IR)؛ عینک ولدینگ محافظ IR با تیرگی درجه 3` _(عینک ولدینگ / جوشکاری. Native check.)_

### Ceramics, Kiln & UI Terms (12 rows; showing top 40)

- **L196** (`2.1 Glaze and its chemistry`): **celadon** → `سلادون` _(Native check.)_
- **L197** (`2.1 Glaze and its chemistry`): **tenmoku (temmoku)** → `تنمکو (tenmoku)` _(Native check.)_
- **L213** (`2.2 Materials and oxides`): **zinc (ZnO), zinc oxide** → `جست / روی (ZnO)؛ اکسید روی` _(Keep chemical clarity with «روی (ZnO)». Native check.)_
- **L243** (`2.2 Materials and oxides`): **softening point, half-sphere point (fusion, flow)** → `نقطه نرم‌شدگی؛ نقطه نیم‌کره (ذوب، جریان)` _(No source. Native check.)_
- **L254** (`2.3 Clay, ware and firing stages`): **earthenware** → `سفال کم‌حرارت (earthenware)` _(show English. Native check.)_
- **L255** (`2.3 Clay, ware and firing stages`): **stoneware** → `استون‌ور (stoneware)` _(show English. Native check.)_
- **L296** (`2.4 Kilns, cones and firing`): **sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge** → `میله حسگر؛ چنگک؛ وزنه؛ صفحه رهاساز؛ تکیه‌گاه مخروط؛ نل؛ سنجه تنظیم` _(No source. Native check.)_
- **L331** (`2.5 Defects and glaze fit`): **shivering** → `لب‌پریدگی و پوسته‌شدن لبه‌ها (شیورینگ)` _(show English. Native check.)_
- **L332** (`2.5 Defects and glaze fit`): **crawling (crawl)** → `جمع‌شدگی لعاب (کرالینگ)` _(show English. Native check.)_
- **L337** (`2.5 Defects and glaze fit`): **dunting** → `ترک تنش حرارتی (دانتینگ)` _(show English. Native check.)_
- **L432** (`2.8 The app's own words`): **Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together** → `اندازه دسته؛ فهرست وزن‌کشی؛ وزن‌کردن در ظرف؛ وزن‌کردن؛ وزن‌شد؛ جمع تجمعی؛ جمع کل` _(Native check.)_
- **L471** (`2.9 Signing in`): **passkey** → `کلید عبور (Passkey)` _(Native check.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck:** not-applicable (run `npm run proof:dicts -- --language fa-AF` to populate).
