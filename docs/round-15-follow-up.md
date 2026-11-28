# Round 15: follow-up

Open items from the Round 15a translation work (2026-11-27 to 2026-11-28), kept here so nothing is lost between sessions. Each item says what is needed and who decides. Nothing in this file is live; no Round 15a language is live yet.

## Decisions the owner needs to make

1. **Poison line and the number 999 (Shona and Kinyarwanda, and any language whose style sheet names a figure).** The style sheet says "call the poison line" becomes 999, but the numbers check rejects a new figure the English does not have. Shona's translator wrote "nhamba yenharaunda yenyu" / "nhamba yekukurumidza" (local emergency number) instead. Decide: keep the English's figures only, or allow 999 where the style sheet names it and fix the check to allow it.
2. **Inches and feet.** The README says write the language's word for them (Zoll, pouces, ...) with the metric figure in brackets. The Shona style sheet keeps them in English. Decide one rule and apply it to every style sheet.
3. **"Nhungamiro:" guide-title prefix (Shona).** The Shona style sheet requires the prefix on guide titles. The English titles for glazing-basics, firing and safe-mixing have no prefix. Decide: drop the prefix from the style sheet, or add it to the English titles (English file changes need your approval).
4. **Free silica (Sindhi).** The style sheet's quartz row gives ڪوارٽز for "free silica", and its crystalline row gives ڪرسٽلائن سليڪا. The translations use آزاد سليڪا. Decide which word the translations use for free silica.
5. **Spraying and sweeping (Cebuano).** The Cebuano style sheet keeps both in English ("show English"). Three translation files use pagwalis for sweeping, and two use pag-spray for spraying. Decide: English kept (the translations change), or Cebuano words (the style sheet changes).
6. **Cebuano 8pm.** The checker wants 20:00 for 8pm. The Cebuano sheet keeps "8pm" as the English writes it. Decide: 20:00, or allow "8pm" in the checker.
7. **Kinyarwanda number rule.** The Kinyarwanda sheet now says decimals are written with a comma (1,5) and thousands with no separator, as CLDR gives them. Confirm that the owner agrees; the translations already follow it.
8. **Glost firing and bending face (Punjabi).** The style sheet gives no word for glost firing (only the combined glaze-firing row), and no translation uses "bending face". Decide the words.
9. **Pilots (Bhojpuri and Saraiki).** The plan runs each pilot only if a sourced glossary can be built. Sourcing checks are in progress; the owner decides whether to run each pilot once the result is in.

## Work still to do (no decision needed)

- **Style sheets for the Kinyarwanda "Settings" row.** It points to a section 8 that does not exist in the sheet. Fix the cross-reference.
- **Glossary rows added by the translators.** The Shona, Kinyarwanda, Punjabi, Sindhi and Cebuano translators each reported terms their glossary lacked. The fix-up commit added those for Punjabi, Sindhi and Cebuano. Shona and Kinyarwanda rows for their own gaps still need adding.
- **Records count.** The briefs said 366 record entries; the files have 389 (the English has 389). The brief count was wrong, not the files.
- **Tridymite and the Punjabi regions note.** The Punjabi regions note on Tridymite ("The Standards count a working week of 48 hours") reads unclearly, and the Sindhi translator flagged a Potclays specific-gravity figure (1.71–1.81 for brushing) that looks too high. Check both against their sources before the next pass.
- **Skutt and CIRMA clearances (English).** The English gives two different kiln clearances (Skutt 18 in, CIRMA 3 ft). Translations keep both as written. Decide which the English should say.
- **Safe-mixing filter wording (English).** The English says Australian P3 filters at least 99% or 99.95%, with a hedge that sources disagree. Cebuano kept the hedge. Check with a native reader.
- **Food-contact punctuation.** "any size, and packaging and storage vessels over 3 L" needs its punctuation to make the 3 L apply only to vessels. Cebuano used a semicolon; check the others.
- **Guide front matter and the "Download my data" label.** Cebuano has no UI text for "Download my data" yet.
- **Remaining English (audited, same in all five languages).** The checker's 125 messages are:
  - 53 famous-glaze messages (the famous-glaze index and pages, local materials, atmosphere names): deliberate until the languages have famous-glaze data in `data/famous-glazes/`; a gap if they go live without it.
  - 72 reference messages (cone chart and materials pages): deliberate English until a language is flagged `reference: true` in `lib/regions/languages.js` (57 languages are; none of the five is). Decide whether Round 15a sets that flag.
  - 2 `notTranslated` notices: a small gap, to translate.
  - The 10 guide sections are the teaching-glaze-calculation guide (intro and nine sections). No file exists for it in any of the five; the docs say each language has six guides, so this is a gap to translate.
  - Full report: scratchpad english-audit.md.
- **Arithmetic in the English teaching guide (needs your approval to change).** `guides/teaching-glaze-calculation/en.md`: Session 4's flux sum is 0.2848 by its own terms, not 0.2847 (rounding); Session 5's feldspar 0.319 × 536.8 is 171.3 g, not 171.4 g, and the batch adds to 378.9, not 379.0. Every translation keeps the English figures until the English is corrected. The Sindhi translator adds: Session 5's 0.3 ÷ 0.94 × 536.8 is 171.3 g (rounding), and Session 4 mentions the feldspar's magnesium as a trace that the table omits.

## Verification still to do

- Native reading of every language, starting with the terms and the notes each translator marked "Native check".
- A clean checker run for each language after any decision above changes a file.
- Going live: none of the Round 15a languages is live. Each goes live one at a time after its native check, with `go-live.mjs --dry` first.

## Pilots

- **Bhojpuri (bho): NO sourced glossary.** About 0 of ~258 terms have a Bhojpuri source (report: scratchpad bho-sourcing.md). Owner decisions: (a) whether a Hindi-based glossary reviewed by a Bhojpuri speaker counts as sourced; (b) whether to commission a native-speaker or potter reviewer to supply the terms; otherwise defer the pilot.
- **Saraiki (skr): NO sourced glossary.** About 0 of ~258 terms have a Saraiki source (report: scratchpad skr-sourcing.md). Owner decisions: (a) accept Shahmukhi plus the Saraiki extension letters as the orthography (sources give 43 vs 45 letters); (b) whether a glossary can come from native-speaker or BZU Multan Saraiki department input, and if not, drop the pilot; (c) whether to approach the TEVTA Multan ceramics centres for glaze vocabulary.
- Pilots run only if a sourced glossary can be built (docs/round-15-plan.md).
