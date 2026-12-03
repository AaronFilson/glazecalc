// What the prompt makers share: the repo, the scratch folder, the branch, the
// languages of the waves to come, and filling a template's {PLACEHOLDERS}
// ({REPO}, {BRANCH} and {SCRATCH} in every one).
//
// Set GLAZECALC_SCRATCH to the session's scratch folder (absolute) before
// running any maker; the prompts and the agents' work files go there.
// GLAZECALC_BRANCH names the branch in the prompts (default: the current one).
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '../../..');
// The checkout the prompts name as the repo: this one, a worktree's own folder
// when run in a worktree, never the main checkout (docs/asia-plan.md, "Lessons
// from Japan, applied to Türkiye", 1). Written as Windows writes it.
const REPO = ROOT.replace(/\//g, '\\');
const HERE = __dirname;

const scratchDir = process.env.GLAZECALC_SCRATCH;
if (!scratchDir || !path.isAbsolute(scratchDir)) {
  throw new Error('Set GLAZECALC_SCRATCH to the scratch folder, as an absolute path.');
}
/** The scratch folder, with forward slashes (for Node) and as Windows writes it (for the prompts). */
const SCRATCH = path.resolve(scratchDir).replace(/\\/g, '/') + '/';
const SCRATCH_WIN = SCRATCH.replace(/\//g, '\\');

const BRANCH =
  process.env.GLAZECALC_BRANCH ||
  execFileSync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim();

/**
 * The notes of an Indian regional language (Tamil, Marathi, Kannada, then the later waves'), after Hindi's own:
 * the owner's choices of 2026-10-21 (scratch/round8/plan.md) are the potters' English loanwords first with the
 * textbook term in brackets, sentences ending in the Latin full stop, the digits 0 to 9, and CLDR's digits and
 * grouping for the app. `p` gives what differs: the language and its script, the textbook board, the loanword and
 * register wording, the spelling rules, the native digits, lakh words and 12-hour words the check rejects, the
 * calendars never to use, the plural line, the endings after a placeholder, and the law's words for "at most".
 * Nepali and Sinhala (wave I4) are written for Nepal and Sri Lanka, so they also give `country`, `lawTexts`,
 * `grouping` and `poison` in place of India's.
 */
function indianNotes(p) {
  const L = p.language;
  return {
    glossary: [
      `Follow docs/translations/hi.md as the model for an Indian language, and th.md, vi.md, id.md, tr.md and ja.md as well as fi.md and hr.md: they are the models for a language outside the EU. Terms come first from the shops' and makers' names (printed on the bag, in English), then from what ${L}-speaking potters and courses say, then from ${p.board}. Say which source each row rests on, with its link; mark rows with no ${L} source "No source" and rows for a native potter **Native check**.`,
      `The owner's choice (as for Hindi): the studio potters' English loanwords first, ${p.loanwords}. Give both in each such row, say where the bracketed term appears (at a term's first use in each guide section, as \`{{en: …}}\` is used, and never in a button or a short label), and give the gender or class each loanword takes in potters' usage where ${L} marks one.`,
      `Register: ${p.register}. Give examples of a button, an error, a notice and a guide sentence. Keep "must", "should" and "may" (a hedge that must survive) apart, and say that "must be tested" means the test is done, not passed.`,
      `Style sheet: name the subsection "EU law" "Law in ${p.country || 'India'}" (${p.lawTexts || `the ${L} texts of the Acts and BIS standards`}, and how the English's EU names are written); under "Capitalisation" say how ${p.script} treats capitals and how Latin words inside ${L} text are written. Add a subsection "Script and spelling": ${p.spelling}. No ZWJ or ZWNJ unless the script needs one (the check asks).`,
      `Numbers: the digits 0 to 9 (the international form of Indian numerals), never ${p.digits}, which the numbers check does not read. The decimal point (1.5) and the English's figures as it writes them (12,500; 1222 °C ungrouped): the app groups numbers ${p.grouping || 'the Indian way (12,34,567.5)'} when it formats them, so the translations write only the English's figures, never ${p.lakh} for one. 5% with no space; units as the English's symbols (10 g, 1222 °C); inches and feet as the words with the metric figure in brackets as the English gives it. Where the English writes a number as a word (two coats), it stays a word, since a digit would be a figure the English lacks. Dates 14 <month> 2026 (the month named beside the year), Gregorian, never a ${p.calendars}. Times on the 24-hour clock (20:00), never ${p.twelve}, which the check would read as 8.`,
      `Plural forms: ${p.plural}. Every plural message has the forms the check asks for, and \`=0\` stays where the English has it. Give each with a glaze word and the noun's plural, and how a loanword takes the plural.`,
      `Endings after placeholders: ${p.suffix}.`,
      `Cones: Orton cones are named Orton wherever the English says Orton (the trade name in Latin letters, beside the potters' word for a cone); SK cones are SK with the number as printed; Seger only where the English says Seger (the firing guide's older European cones), and the Seger formula (the unity molecular formula, UMF) never names a cone. Never give an SK number for an Orton number or the reverse, nor any equivalence. Give the wording for "one number hotter/cooler", never higher or lower.`,
      `Specific gravity is the relative-density word with the English's figure (a ratio without units), never density in g/cm³ or a litre weight: say which word the sources use and which the app uses (\`guides.density.sg\`, with the figure after it). Baumé as the sources write it (°Bé).`,
      `Law terms, with the English they translate: "at most", "no more than" and "up to" (${p.law}) never "less than" or "under"; "at least" never "more than"; confirm each from the ${L} texts of the Acts and standards, and keep them apart. Respirable dust, crystalline silica and silicosis in the words those texts use.`,
      p.poison ||
        `Poison line: AIIMS's National Poisons Information Centre (1800 116 117, 24 hours, toll free) is verified (the region research): give its ${L} name from AIIMS's pages if it has one, and the words for a poison line.`,
      `Two-step sign-in: add the table "2.10 Signing in" after the last one, with the words Google, Apple and Microsoft use on their own ${L} help pages (link each): two-step sign-in, authenticator app, setup key, QR code, passkey, recovery code, the code from the app, security key, sign in, sign out, account, password, trusted device. The English writes "two-step" as a word, so a digit 2 is a figure the English lacks.`,
      `Pitfalls to settle: glaze vs enamel, varnish and paint; frit vs flux; kiln vs oven or furnace; bisque firing vs raw (unfired) ware; earthenware, terracotta, stoneware and porcelain (and "china clay", which may mean porcelain or kaolin: keep them apart); the material vs the oxide (silica vs silicon vs silicone); whiting (calcium carbonate) vs lime and chalk; boron vs borax vs boric acid; soda and potash as oxides vs soda ash and potassium carbonate; a respirator vs a ventilator vs ventilation; the app's guides vs a kiln's manual: two different words.`,
      `No rule may ask for figures the English lacks: no ${p.digits}, no ${p.lakh}, no calendar years of the region's own, no added SK or Orton equivalents, no converted units, no IS numbers where the English has none. The numbers check rejects every one.`
    ],
    translate: [
      `Style sheet and glossary: docs/translations/${p.code}.md. Every term as it gives it; where a row says Native check, use the row's choice and list the sentence in your flags for the reviewer.`,
      `The potters' loanwords first, with the textbook term in brackets only where the style sheet says; the register the style sheet gives.`,
      `A sentence ends with the Latin full stop "." (no space before it): the owner's choice, as for Hindi.`,
      `Numbers: the digits 0 to 9 only, never ${p.digits} or ${p.lakh}; 1.5 with a point and the English's figures as it writes them; 5% and units as the English writes them (10 g, 1222 °C). A number the English writes as a word stays a word, since a digit would be a figure the English lacks. Dates 14 <month> 2026; times on the 24-hour clock (20:00), never ${p.twelve}.`,
      `Plural forms: ${p.plural}; keep \`=0\` where the English has it.`,
      `Cones: Orton cones are Orton wherever the English says Orton; SK cones are SK with the number as printed; Seger only where the English says Seger; the Seger formula (UMF) is never a cone. Never give an SK number for an Orton number or the reverse, nor say they are equal. "One number hotter/cooler" as the style sheet gives it, never higher or lower.`,
      `Should, must and may as the style sheet gives them, kept apart; no emphasis word (always, never, absolutely, certainly) the English lacks; "must be tested" means the test is done, not passed.`,
      `The food-contact text names Directive 84/500/EEC: it has no official ${L} text, so write the EU categories plainly, so that the 3 L still applies only to packaging and storage vessels.`,
      `Japanese names in the guides and region notes (the firing guide's) are Hepburn romanization with macrons and the English gloss, with the kanji after them where the English writes kanji (Ōsaka chūdoku 110-ban, 大阪中毒110番), as the style sheet settles.`
    ],
    review: [
      `${L}: "at most", "no more than" and "up to" use the law's words for at most (${p.sounds}) and never "less than" or "under"; "at least" never "more than". A slip here moves a legal limit. Check every one in the food-contact, silica and safety text.`,
      `${L}: the digits 0 to 9 only, never ${p.digits} or ${p.lakh}; units and figures as the English writes them; a number the English writes as a word stays a word; times on the 24-hour clock; the plural forms the style sheet gives.`,
      `${L}: the potters' loanwords and the bracketed textbook terms as the style sheet gives them; SK cones written "SK" as printed, Orton cones named Orton, no SK number given for an Orton number or the reverse; specific gravity as the style sheet's relative-density word with the English's figure.`,
      `${L}: should, must and may kept apart; no emphasis the English lacks; no should turned into must and no may dropped.`,
      `${L}: every sentence ends with the Latin full stop "." (the owner's choice), and the script is ${p.script} and Latin only (the check rejects letters of another script and stray joiners).`
    ],
    backtranslate: [
      `${p.sounds}: translate each back exactly as it reads. "At most" means the limit itself passes; "less than" means it does not. A limit that moved from one to the other is a difference in meaning.`,
      `Words of emphasis and obligation are translated back as strongly as they read: one the English lacks is a difference in meaning. "Must", "should" and "may" are kept apart as the style sheet gives them.`,
      `Names of services and bodies stay in ${L}: compare what they refer to.`,
      `Ages and sizes are kept apart: "young" animals or children are not "small" ones (Odia and Nepali both slipped here). Translate back the word as it reads.`
    ]
  };
}

// The languages still to translate. `country` is who reads it, as the prompts
// say it; `region` the region code in lib/regions; `shops` and `termbank` what
// the glossary's research starts from. Add the next wave's languages here.
//
// A language outside the EU (or with needs the European languages lacked) may
// also give `kilns`, `law` and `terms`, which replace the EU's research lines
// of the glossary prompt (EU_SOURCES), and `notes`: { glossary, translate,
// review, backtranslate }, each a list of rules added to that kind of prompt
// for this language only. The other languages' prompts stay as they were.
const LANGUAGES = {
  ga: {
    language: 'Irish',
    country: 'Ireland',
    region: 'IE',
    shops:
      'Irish shops sell in English (lib/regions/suppliers.js lists DBI Pottery Supplies and RPM Supplies): look for Irish-language ceramics teaching, art-school and Gaeltacht craft sources, and Irish-language school texts on art and chemistry.',
    termbank: 'téarma.ie, the National Terminology Database for Irish (Foras na Gaeilge), and focloir.ie'
  },
  mt: {
    language: 'Maltese',
    country: 'Malta',
    region: 'MT',
    shops:
      'The region data found no shop in Malta; Maltese pottery is taught in Maltese and English (MCAST, the University of Malta): look for Maltese-language craft and school sources, and use shops selling into Malta only to see what is on the bag.',
    termbank:
      'the Maltese terminology of the National Council for the Maltese Language (Kunsill Nazzjonali tal-Ilsien Malti) and IATE'
  },
  // Asia's first (docs/asia-plan.md, Phase D). Japan fires by SK cones (JIS R
  // 8101) and measures a glaze in Baumé; its law has its own wording for
  // limits (以下, never 未満, for "at most").
  ja: {
    language: 'Japanese',
    country: 'Japan',
    region: 'JP',
    shops:
      "lib/regions/suppliers.js lists three, each with the page read: 陶芸百貨店, 丸二陶料 and ヤマニファーストセラミック. Read also the catalogues of the makers whose materials and glazes they sell (feldspar, silica, frit and glaze makers' product sheets, which give a material's name as the bag prints it), and 有恒商事 (Yuko Trading)'s SK cone pages, the cone seller the firing guide names.",
    termbank:
      'the Japanese Industrial Standards for terms (JIS Z 8000 for quantities and units; the JIS R ceramics standards, among them JIS R 8101 for SK cones and the vocabulary of fine ceramics and refractories, as the JIS listings on jisc.go.jp show them), and 文部科学省 学術用語集 (化学編 and others; on the J-GLOBAL or the NII term search)',
    kilns:
      "Japanese kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in Japan, and the shops' kiln pages; they give the words for kiln parts, controllers and firing steps (素焼き, 本焼き, 還元).",
    law: 'Japanese law as e-Gov 法令検索 (laws.e-gov.go.jp) writes it, and the official texts of 厚生労働省 (MHLW) and 消費者庁 (CAA, which has set food-contact standards since 2024): 食品衛生法 and 食品、添加物等の規格基準 (ceramic ware, 陶磁器製の器具又は容器包装: its kinds of piece, 加熱調理用器具, and its limits written with 以下), 労働安全衛生法, 粉じん障害防止規則 and 作業環境評価基準 (管理濃度, and its formula for silica dust, written E = 3.0/(1.19Q + 1)), 防じんマスクの規格 (国家検定, DS and RS masks, 区分), the GHS labels and safety data sheets as JIS Z 7252 and JIS Z 7253 word them (危険, 警告, the Japanese H-statements, 安全データシート); the bodies: 日本中毒情報センター (大阪中毒110番, つくば中毒110番), 子ども医療電話相談 (#8000), and 日本産業衛生学会 (JSOH) and its 許容濃度等の勧告. Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Japanese text: say what the Japanese pages of 厚生労働省, JETRO or the EU delegation call it, or describe it plainly with the number kept;',
    terms:
      'the term banks of Japanese ({TERMBANK}); IATE has no Japanese. For software conventions (register, buttons, punctuation, brackets, katakana long vowels, spaces beside Latin letters and digits), the Microsoft Japanese style guide and the JTF 日本語標準スタイルガイド (Japan Translation Federation).',
    notes: {
      glossary: [
        "Terms come first from manufacturers' and shops' catalogues (the names printed on the bag: 福島長石, 釜戸長石, 合成土灰), then from textbooks and the term banks. Say which source each row rests on.",
        'Style sheet: name the subsection "EU law" "Law in Japan"; under "Capitalisation" say that Japanese has none and how Latin words inside Japanese text are written; under "Gender-neutral wording" say what applies (titles, 彼/彼女, job names). Add three subsections: "Script and characters" (常用漢字, kana for words the law and shops write in kana, katakana long vowels, no simplified hanzi: the check rejects 铁, 设), "Spaces" (no spaces between Japanese words; whether a space goes between Japanese and a Latin word, a trade name or a figure, from the style guides, with examples; never a full-width space), and "Japanese and Markdown" (in the guides, `**` and `*` next to 「」, （） or 。 inside the emphasis do not render: keep the brackets and punctuation outside it).',
        'Register: です/ます in messages and guides; buttons, menus, tabs and headings in the forms Japanese software uses (nouns, 保存, 削除; する-verbs without する), from the Microsoft Japanese style guide. Give examples of a button, an error and a guide sentence.',
        'Cones: SK cones are always written "SK" with the number as printed (SK 6a, SK 015a), never named ゼーゲル as a label. ゼーゲル appears only where the English says Seger: the Seger formula (ゼーゲル式, beside "UMF"), the older European Seger cones of the firing guide (say how to keep them apart from SK cones, which Japanese potters often call ゼーゲル), and 立つゼーゲル, the name Orton self-supporting cones are sold under. Orton cones keep the name Orton wherever an SK number could be read instead. Never give an SK number for an Orton number or the reverse, nor any equivalence, in a row or an example. Give the wording for "one number hotter/cooler" that holds for SK 022 to SK 20.',
        'Numbers: half-width digits always, never full-width (１２), kanji numerals (十二) or 万 for a figure the English writes in digits, and never circled numbers (①). Where the English writes a number as a word (two coats, three tiles), the check reads no number there, so a digit would be a figure the English lacks: say how to write it (kanji such as 二度, 三つ, or rewording). Thousands with a comma (1,000), the decimal point (1.5). Units as half-width symbols as the English writes them (1222 °C, 10 g, 5%), keeping the unit of a range where the English has it (10 to 60% is 10～60%, not 10%～60%), inches and feet as インチ and フィート. Dates in the Western calendar, 2026年10月14日, never the era (令和); the check reads 10月 as the English October. Times on the 24-hour clock (20時, 20:00, 8時から17時まで), never 午前 or 午後, which the check rejects.',
        'Plural forms: Japanese has only `other` in CLDR. Every plural message is written `{count, plural, other {…}}`, with the counter inside `other` ({count, plural, other {#種類の原料}}, #件, #回, #枚); `=0` stays where the English has it. Give the counter for each counted noun the app uses.',
        'Punctuation: 。 and 、 (not ．or ，), 「」 for quotations and names of buttons and pages, 『』 inside 「」 or for titles of works, full-width （） around Japanese text and half-width () around Latin text, and the range sign. Say which you chose for each.',
        'Placeholders take particles after them ({region}では, {name}を); say how to build a sentence around {region} (a country name), {count} and {name} so it reads with any value.',
        'Law terms as the law writes them, with the English they translate: "at most", "no more than" and "or less" are 以下, never 未満 (which is "less than", "under"); "or more" and "at least" are 以上; "over" and "more than" are を超える; control concentration is 管理濃度 (a yardstick for the air of a work area, not a personal exposure limit); cooking ware in the food-contact table is 加熱調理用器具; the poison lines are 大阪中毒110番 and つくば中毒110番 (日本中毒情報センター), the children\'s line 子ども医療電話相談 (#8000); JSOH is 日本産業衛生学会. The silica formula keeps the law\'s figures, half-width: 3.0 / (1.19Q + 1).',
        'Specific gravity: 比重 (relative density, a ratio without units, not 密度 in g/cm³); Baumé is ボーメ (°Bé, read on a ボーメ比重計). Give `guides.density.sg` as 比重 with the figure.',
        "Pitfalls to settle: 釉薬 vs 釉 vs うわぐすり; 窯 vs 炉 vs 電気窯 vs オーブン; 素焼き (bisque) vs 本焼き (glaze firing); 陶器 vs 炻器 vs 磁器 (earthenware, stoneware, porcelain); 珪石 vs 硅石 vs ケイ石 (the shops write 硅石, the term bank ケイ素 for silicon); 石灰石 or 炭酸カルシウム for whiting; 溶出試験 for the leach test (not narrowed to lead and cadmium); 防じんマスク vs 呼吸用保護具 vs 換気扇 (respirator vs ventilator); the app's guides (ガイド) vs a kiln's manual (取扱説明書).",
        'No rule may ask for figures the English lacks: no era years, no added SK or Orton equivalents, no converted units, no 万. The numbers check rejects every one.'
      ],
      translate: [
        'Register: です/ます in messages and guides; buttons, menus and headings as the style sheet gives them.',
        'SK cones are written "SK" with the number as printed (SK 6a), never named ゼーゲル; ゼーゲル only where the English says Seger or quotes it in Japanese (京都ゼーゲル, 立つゼーゲル), as the style sheet says. Never give an SK number for an Orton number or the reverse, nor say they are equal.',
        'Numbers: half-width digits wherever the English has digits, never full-width, kanji numerals, 万 or circled numbers; a number the English writes as a word stays a word (二度, 三つ), since a digit would be a figure the English lacks. Units half-width as the English writes them. Dates 2026年10月14日 (Western calendar). Times on the 24-hour clock (20時, 20:00), never 午前 or 午後.',
        'Plural forms: Japanese has only `other`; write `{count, plural, other {…}}` with the counter the style sheet gives inside it (#種類, #件, #回), and keep `=0` where the English has it.',
        'Punctuation: 。 and 、; brackets and quotation marks as the style sheet gives them. No spaces between Japanese words; spaces beside Latin words, trade names and figures as the style sheet says; never a full-width space.',
        'Law terms as the law writes them: "at most", "no more than", "or less" are 以下, never 未満 ("less than", "under" are 未満); 管理濃度 (control concentration); 加熱調理用器具 (cooking ware, in the food-contact table); 大阪中毒110番, つくば中毒110番, 子ども医療電話相談; JSOH is 日本産業衛生学会. `guides.silica.formulaValue` keeps `{numerator} / ({factor}Q + 1) mg/m³` as it is, half-width.',
        'The food-contact bullet above names Directive 84/500/EEC: it has no official Japanese text, so write the EU categories plainly, so that the 3 L still applies only to packaging and storage vessels.',
        'In the guides, keep 「」, （） and 。 outside `**` and `*`: Markdown does not draw the emphasis when a bracket or a stop is just inside it.'
      ],
      review: [
        'Japanese: "at most", "no more than" and "or less" are 以下, never 未満; "less than" and "under" are 未満; "or more" and "at least" 以上. A slip here moves a legal limit. Check every one in the food-contact, silica and safety text.',
        'Japanese: SK cones written "SK" as printed and never called ゼーゲル; no SK number given for an Orton number or the reverse.',
        'Japanese: half-width digits, never full-width, kanji numerals, 万 or circled numbers where the English has digits; dates in the Western calendar; the 24-hour clock, never 午前 or 午後; plural messages with `other` only and the counter inside it.',
        'Japanese: です/ます; 。 and 、; no spaces between Japanese words, and spaces beside Latin text as the style sheet says; no simplified hanzi; no bracket or stop just inside `**` or `*` in the guides.',
        "Japanese: the law's and the bodies' own names: 管理濃度, 加熱調理用器具, 大阪中毒110番, つくば中毒110番, 子ども医療電話相談, 日本産業衛生学会 (JSOH)."
      ],
      backtranslate: [
        '以下 means "at most" (the limit itself passes); 未満 means "less than" (it does not). Translate each back exactly as it reads: a limit that moved from one to the other is a difference in meaning.',
        '管理濃度 (control concentration) is a yardstick for the air of a work area, not a limit on what one person breathes; check that the translation still says so.',
        'Names of Japanese services and bodies (大阪中毒110番, 子ども医療電話相談, 日本産業衛生学会) stay in Japanese: compare what they refer to.'
      ]
    }
  },
  // Phase E's Turkish (docs/asia-plan.md, Phase E, point 5, and "Lessons from
  // Japan, applied to Türkiye"). Türkiye fires by temperature and reads a glaze
  // as specific gravity, litre weight (g/L) or bome; its shops call Orton cones
  // "Seger piramidi"; its law follows the EU's in Turkish (mevzuat.gov.tr).
  tr: {
    language: 'Turkish',
    country: 'Türkiye',
    region: 'TR',
    shops:
      'lib/regions/suppliers.js lists three, each with the page read: Pega Seramik (pegaseramik.com.tr, Hammaddeler ve Oksitler), Tecnodieci Shopping (tecnodiecishopping.com, Ham Maddeler; it sells "Seger Piramidi (Orton)") and Seramiksir (seramiksir.com, Hammaddeler). Read also what the Turkish producers publish (Esan of Eczacıbaşı for feldspar and kaolin, Kaltun for feldspar and quartz, Eti Maden for colemanite, ulexite and the boron products), which give a material\'s name as the bag prints it (sodyum feldspat, kolemanit, üleksit).',
    termbank:
      "the Ministry of National Education's MEGEP modules for ceramics and glass technology (megep.meb.gov.tr; \"Sırlama ve Pişirim\" and its neighbours: sır, astar, bisküvi, sırlı pişirim, litre ağırlığı, boumetre, daldırma, püskürtme), the Turkish Standards (TS, TS EN, as TSE's catalogue names them), and TDK's dictionaries and term lists (sozluk.gov.tr) where they can be reached",
    kilns:
      "Turkish kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in Türkiye, the shops' kiln and kiln-furniture pages, and Aslan & Canduran, Seramik Pişirim Teknikleri ve Fırınları; they give the words for kiln parts, controllers and firing steps (bisküvi pişirimi, sırlı pişirim, indirgen pişirim).",
    law: 'Turkish law as mevzuat.gov.tr and the Resmî Gazete write it: Tozla Mücadele Yönetmeliği (RG 05.11.2013/28812; solunabilir toz, kristal yapıda SiO2, its Ek-1 and the formula 10 mg/m³ / (%SiO2 + 2)), Türk Gıda Kodeksi Gıda ile Temas Eden Seramik Malzemeler Tebliği (2012/30; its kategoriler, kurşun ve kadmiyum migrasyonu and its limits), Kişisel Koruyucu Donanım Yönetmeliği (RG 01.05.2019/30761) and the FFP classes of TS EN 149, the Turkish CLP: Kimyasalların Sınıflandırılması, Etiketlenmesi ve Ambalajlanması Hakkında Yönetmelik (SEA; the signal words (uyarı kelimeleri) Tehlike and Dikkat, zararlılık ifadeleri, the Turkish H-statements) and Güvenlik Bilgi Formları Hakkında Yönetmelik (güvenlik bilgi formu); the bodies: Sağlık Bakanlığı and its Ulusal Zehir Danışma Merkezi (UZEM, 114), 112 Acil Çağrı Merkezi, Çalışma ve Sosyal Güvenlik Bakanlığı İş Sağlığı ve Güvenliği Genel Müdürlüğü. Where the English names EU law (Directive 84/500/EEC, CLP, Directive (EU) 2017/2398), use the name the Turkish regulations or the Turkish pages of the EU delegation give it, keeping the number;',
    terms:
      "the term banks and teaching texts of Turkish ({TERMBANK}); IATE has Turkish for some terms, since Türkiye is a candidate country, but check each against Turkish usage. For software conventions (register, buttons, punctuation, quotation marks, capitals), the Microsoft Turkish style guide and TDK's Yazım Kılavuzu (spelling, capitals, apostrophes before suffixes, numbers).",
    notes: {
      glossary: [
        "Terms come first from the shops' catalogues and the producers' product names (the names printed on the bag: sodyum feldspat, potasyum feldspat, kuvars, kaolen, kolemanit, frit), then from the MEB MEGEP modules, Arcasoy & Başkırkan's Seramik Teknolojisi and the university departments (Hacettepe, Anadolu, Kütahya Dumlupınar), then the term banks. Say which source each row rests on.",
        'Style sheet: name the subsection "EU law" "Law in Türkiye" (the Turkish regulations that follow the EU directives, and how the English\'s EU names are written). Under "Capitalisation", give the dotted and dotless i in capitals (i/İ, ı/I: İSTANBUL, KUVARS, SIR, not ISTANBUL or SİR), that text the app sets in capitals by CSS is cased by the page\'s language, and TDK\'s rules for titles and headings. Add a subsection "Suffixes after names, numbers and placeholders": the apostrophe before a suffix on a proper name, a number or an abbreviation (Türkiye\'de, 1222 °C\'de, SK 6\'da, FFP2\'yi), vowel harmony and consonant changes after a figure read aloud, and why {region}, {name} and {count} cannot take one (the value is unknown): a generic noun beside the placeholder takes the suffix instead ({name} adlı tarif), and {region}, which may be a region such as Hong Kong and is never called a country, follows a colon (Mağazalar: {region}).',
        'Register: siz forms, as Turkish software and the MEB texts use (Kaydedin or Kaydet? say which form buttons take, from the Microsoft Turkish style guide and current Turkish software: buttons and menus are usually the bare verb stem or a noun, Kaydet, Sil, messages and guides use -iniz/-ınız and the polite imperative -in/-ın). Give examples of a button, an error and a guide sentence.',
        'Cones: Turkish shops call Orton cones "Seger piramidi" (Tecnodieci sells "Seger Piramidi (Orton)"). Orton cones are named as Orton wherever the English says Orton (Orton piramidi or Orton konisi, from the sources; "Seger piramidi" may stand beside it once, in brackets, where a potter would look for the shop\'s word). SK cones are SK, named "SK (JIS R 8101)" where the English names the standard, and SK with the number as printed (SK 6a) elsewhere: the numbers check would reject 8101 where the English lacks it. German Seger cones are "Seger" only where the English says Seger (the firing guide\'s older European cones). "Seger formülü" is the unity formula, a different thing: it never names a cone. Never give an SK number for an Orton number or the reverse, nor any equivalence. Give the wording for "one number hotter/cooler" (bir numara daha sıcak/soğuk, or what the sources say).',
        "Numbers: as CLDR's Turkish gives them and the app formats them (Intl, tr): decimal comma (1,5), thousands with a point (1.222) or none (1222 °C), the percent sign before the number (%5, %0,5) and once before a range (%10–60, which the check reads as the English 10–60%), a space before units (1222 °C, 10 g), dates as 14 Ekim 2026 with the month's name kept beside its year (never a numeric date the check cannot match to the English's month name), times on the 24-hour clock written saat 20.00 as TDK writes it (never 20:00, which the check reads as 20 and 00, nor öğleden sonra 8). Digits where the English has digits; a number the English writes as a word (two coats, three tiles) stays a word (iki kat, üç karo), since a digit would be a figure the English lacks. Official names with digits are names: keep 112, 114 and UZEM whole, never as words.",
        'Plural forms: Turkish has `one` and `other` in CLDR (cardinal). A noun after a number stays singular (1 malzeme, 2 malzeme, 5 malzeme), so both forms usually read the same; the check still wants both (`{count, plural, one {# malzeme} other {# malzeme}}`), and `=0` stays where the English has it. Give an example with a glaze word and with a suffix after the count (# malzemeyle).',
        'Specific gravity: özgül ağırlık (relative density, a ratio without units: 1,45), not yoğunluk in g/cm³; `guides.density.sg` writes "özgül ağırlık {value}". Litre weight (litre ağırlığı, g/L, 1450 g/L) is what MEB and potters read by a graduated cylinder, but it is another figure: never give it where the English gives specific gravity, as the check would reject the figure. Baumé is bome (°Bé, read on a boumetre). Say which word the Settings labels use.',
        'Law terms as the regulations write them, with the English they translate: "at most", "no more than" are en fazla or the law\'s own "… değerlerin üstünde olamaz"; "less than", "under" are "-den az" / "altında"; "over", "more than" "üzerinde" / "aşan"; "at least" en az. Keep them apart: a slip moves a legal limit. Respirable dust is solunabilir toz; crystalline silica kristal yapıda SiO2 (or kristal silika, from the sources); the 8-hour TWA is ZAOD (zaman ağırlıklı ortalama değer); lead and cadmium release is kurşun ve kadmiyum migrasyonu; the Tebliğ\'s kinds of piece in its own words (pişirme kapları for cooking ware), without its category numbers, which the English lacks. The poison line is Ulusal Zehir Danışma Merkezi (UZEM), 114; the emergency number 112. Source titles keep their dates and numbers exactly (RG 05.11.2013/28812, Tebliğ No: 2012/30).',
        'No added emphasis: mutlaka, kesinlikle, her zaman, asla only where the English has must/always/never or the like; give the forms that keep "should" (-meli/-malı? or önerilir) and "must" apart, and "may" (-ebilir) as a hedge that must survive.',
        "Pitfalls to settle: sır vs emaye vs vernik (glaze, enamel, varnish); frit vs ergitici (flux); fırın (kiln) vs mutfak fırını (oven); bisküvi pişirimi vs sırlı pişirim; çömlek vs toprak kap vs fayans vs pişmiş toprak (earthenware, faience, terracotta); taş seramik/stoneware (gres?) and porselen; kalsit vs tebeşir vs kireç (whiting is calcium carbonate, not lime); the material vs the oxide (kuvars vs SiO2, silis); toz maskesi vs solunum koruyucu vs havalandırma (respirator vs ventilation); the app's guides (rehber) vs a kiln's manual (kullanım kılavuzu): two different words.",
        'No rule may ask for figures the English lacks: no added SK or Orton equivalents, no litre weight for a specific gravity, no converted units, no standard numbers (JIS R 8101, TS EN 149) where the English has none. The numbers check rejects every one.'
      ],
      translate: [
        'Register: siz forms in messages and guides (the polite imperative -in/-ın, -iniz/-ınız); buttons, menus and headings as the style sheet gives them.',
        'Cones: Orton cones are Orton wherever the English says Orton ("Seger piramidi" only beside it, as the style sheet says); SK cones are SK with the number as printed; Seger only where the English says Seger; "Seger formülü" is the unity formula, never a cone. Never give an SK number for an Orton number or the reverse, nor say they are equal.',
        'Numbers as Turkish writes them: 1,5; 1222 °C (four digits ungrouped, as the app prints them) and 12.500 g; %5, and a range %10–60; 14 Ekim 2026 (the month named, beside its year); the 24-hour clock as saat 20.00, never 20:00. Digits wherever the English has digits; a number the English writes as a word stays a word (iki kat), since a digit would be a figure the English lacks. Official names with digits stay whole (112, UZEM 114).',
        "Capitals: dotted and dotless i keep their own capitals (İ, I): KUVARS, İSTANBUL. A suffix on a name, number or abbreviation takes an apostrophe (Türkiye'de, 1222 °C'de); a placeholder never takes a suffix: put a generic noun beside it, as the style sheet says.",
        'Plural forms: Turkish has `one` and `other`; write both, with the noun singular after the number (# malzeme), and keep `=0` where the English has it.',
        'Specific gravity is özgül ağırlık with the English\'s figure (`guides.density.sg`: "özgül ağırlık {value}"); never turn it into litre weight (g/L), which is another figure. Baumé is bome (°Bé).',
        'No added emphasis: never add mutlaka, kesinlikle, her zaman or asla where the English has no such word; keep should, must and may apart as the style sheet says.',
        'Law terms as the regulations write them: "at most", "no more than" en fazla; "less than", "under" -den az / altında; "over" üzerinde / aşan. Solunabilir toz, kristal yapıda SiO2, ZAOD, kurşun ve kadmiyum migrasyonu as the style sheet gives them. `guides.silica.formulaValue` keeps its placeholders and figures as they are. Source titles keep their dates and numbers exactly (RG 05.11.2013/28812, Tebliğ No: 2012/30).',
        "The food-contact text names Directive 84/500/EEC: Türkiye's Tebliğ (2012/30) follows it with the same categories and figures; name the directive as the style sheet says, keeping its number, so that the 3 L still applies only to packaging and storage vessels."
      ],
      review: [
        'Turkish: "at most" and "no more than" are en fazla (or the law\'s "üstünde olamaz"), never "-den az" or "altında" ("less than", "under"). A slip here moves a legal limit. Check every one in the food-contact, silica and safety text.',
        'Turkish: Orton cones named as Orton (the shops\' "Seger piramidi" only beside it); SK cones as SK; Seger only where the English says Seger; "Seger formülü" never a cone; no SK number for an Orton number or the reverse.',
        "Turkish: 1,5 with a comma, %5 before the number (a range %10–60), dates with the month named beside the year, times as saat 20.00 (never 20:00); a number the English writes as a word stays a word; specific gravity as özgül ağırlık with the English's figure, never litre weight.",
        'Turkish: siz forms; İ and I in capitals; an apostrophe before a suffix on a name or number, and no suffix on a placeholder; plural messages with both `one` and `other`.',
        'Turkish: no mutlaka, kesinlikle, her zaman or asla where the English has none, and no should turned into must or a may dropped.'
      ],
      backtranslate: [
        'en fazla means "at most" (the limit itself passes); "-den az" and "altında" mean "less than" (it does not). Translate each back exactly as it reads: a limit that moved from one to the other is a difference in meaning.',
        'Words of emphasis (mutlaka, kesinlikle, her zaman, asla) and of obligation (-meli, zorunlu) are translated back as strongly as they read: one the English lacks is a difference in meaning.',
        'Names of Turkish services and bodies (Ulusal Zehir Danışma Merkezi, 114, 112, Sağlık Bakanlığı) stay in Turkish: compare what they refer to.'
      ]
    }
  },
  // Wave 1's other three (docs/asia-plan.md, Phase D): Traditional Chinese as
  // Taiwan writes it (Hong Kong reads it too, decision 5), Korean and
  // Simplified Chinese, each with the standard notice. Chinese and Korean
  // fire mostly by temperature, write the Seger formula 塞格式 / 제게르식, and
  // their laws word limits as 以下 / 이하 ("at most"). Traditional and
  // Simplified are written separately, never one converted from the other:
  // silicon is 矽 in Taiwan and 硅 on the mainland.
  'zh-Hant': {
    language: 'Traditional Chinese',
    country: 'Taiwan (Hong Kong reads the same page)',
    region: 'TW',
    shops:
      "lib/regions has no TW region yet (Phase C); the shops are still to find. Look for Taiwan's pottery suppliers (陶藝材料行, many around 鶯歌 in New Taipei) and their category and product pages (釉藥原料, 長石, 矽石 or 石英, 高嶺土, 熔塊, 測溫錐), and the catalogues of the makers whose materials and glazes they sell, which give a material's name as the bag prints it. Read Hong Kong shops' pages too, only to see where Hong Kong's words differ.",
    termbank:
      "國家教育研究院 樂詞網 (terms.naer.edu.tw: its 陶瓷, 化學, 礦物 and 材料 term lists, Taiwan's official bilingual terms), the CNS standards as the 經濟部標準檢驗局 catalogue names them, and 教育部《重編國語辭典修訂本》",
    kilns:
      "kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in Taiwan (電窯, 瓦斯窯), the shops' kiln pages, and the teaching pages of 鶯歌陶瓷博物館 and the universities' ceramics departments (國立臺灣藝術大學, 臺南藝術大學); they give the words for kiln parts, controllers and firing steps (素燒, 釉燒, 還原燒).",
    law: "Taiwan's law as 全國法規資料庫 (law.moj.gov.tw) writes it: 勞工作業場所容許暴露標準 (its silica rows, 可呼吸性粉塵, 結晶型游離二氧化矽 and its formula; the limit from 2027-01-01 in its 附表), 食品器具容器包裝衛生標準 (ceramic ware, 陶瓷器: its kinds of piece and its limits for 鉛 and 鎘, written with 以下), 危害性化學品標示及通識規則 (the GHS labels: 危險, 警告, the Chinese H-statements, 安全資料表 SDS) and CNS 15030; the respirator classes of the CNS standards; the bodies: 衛生福利部, 勞動部職業安全衛生署, 臺北榮民總醫院 毒藥物防治諮詢中心 (02-2871-7121). Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Chinese text: say what Taiwan's official pages (衛福部食藥署, BSMI) or the EU's Taiwan office call it, or describe it plainly with the number kept;",
    terms:
      'the term banks of Taiwan ({TERMBANK}); IATE has no Chinese. For software conventions (register, buttons, punctuation, 「」, spaces beside Latin letters and digits), the Microsoft Traditional Chinese (Taiwan) style guide and 教育部《重訂標點符號手冊》.',
    notes: {
      glossary: [
        "Follow docs/translations/ja.md and tr.md as well as fi.md and hr.md: they are the models for a language outside the EU. Terms come first from manufacturers' and shops' catalogues (the names printed on the bag), then from textbooks, the universities' course pages and 樂詞網. Say which source each row rests on, with its link.",
        "Taiwan's usage throughout, which Hong Kong also reads (docs/asia-plan.md, decision 5): never a mainland word where Taiwan has its own (軟體 not 软件, 設定 not 設置, 檔案 not 文件, 登入 not 登錄, 帳戶 or 帳號, 預設 not 默認, 資訊 not 信息, 程式 not 程序, 列印 not 打印, 網路 not 網絡). Where Hong Kong's word differs a lot (軟件, 登入 vs 登錄), keep Taiwan's and list the pair in the Notes. Write the page from Taiwan's sources, never by converting Simplified Chinese: the zh-Hans page is written separately.",
        'Style sheet: name the subsection "EU law" "Law in Taiwan"; under "Capitalisation" say that Chinese has none and how Latin words inside Chinese text are written; under "Gender-neutral wording" say what applies (他/她, 您). Add three subsections: "Script and characters" (Traditional characters as Taiwan\'s 教育部 standard writes them (臺 or 台: say which), 矽 for silicon, never 硅, and the other pairs the check rejects in scripts/i18n-check.mjs, SCRIPT_PAIRS: 鉀 鈉 鈣 鎂 鋅 鋁 鐵 燒 窯 溫…), "Spaces" (no spaces between Chinese words; whether a space goes between Chinese and a Latin word, a trade name or a figure, from the style guides, with examples; never a full-width space), and "Chinese and Markdown" (in the guides, `**` and `*` next to 「」, （） or 。 inside the emphasis do not render: keep the brackets and punctuation outside it).',
        "Register: 您 or no pronoun, as Taiwan's software does (the Microsoft style guide); buttons, menus, tabs and headings short (儲存, 刪除, 設定), messages and guides in plain polite sentences. Give examples of a button, an error and a guide sentence.",
        'Cones: SK cones are always written "SK" with the number as printed (SK 6a, SK 015a), named "SK (JIS R 8101)" only where the English names the standard; Orton cones keep the name Orton. Give the word for a pyrometric cone as Taiwan\'s shops and teachers use it (測溫錐, 三角錐, 熔錐? say which, from the sources). 塞格 appears only where the English says Seger: the Seger formula (塞格式, beside "UMF"; say whether 塞格式 or 塞格爾式 or 釉式, from the NTUA and NTUE papers on 塞格式) and the older European Seger cones of the firing guide. Never give an SK number for an Orton number or the reverse, nor any equivalence. Give the wording for "one number hotter/cooler".',
        'Numbers: half-width digits always, never full-width (１２), Chinese numerals (十二) or 萬 for a figure the English writes in digits. Where the English writes a number as a word (two coats, three tiles), the check reads no number there, so a digit would be a figure the English lacks: say how to write it (兩層, 三片, or rewording). Thousands with a comma (1,000), the decimal point (1.5). Units as half-width symbols as the English writes them (1222 °C, 10 g, 5%), keeping the unit of a range where the English has it (10 to 60% as 10～60% or 10–60%: say which), inches and feet as 英寸 and 英尺. Dates in the Western calendar, 2026年10月14日, never the 民國 year (民國115年), which is a figure the English lacks; the check reads 10月 as the English October. Times on the 24-hour clock (20:00, 20時, 8:00 至 17:00), never 上午, 下午 or 晚上, which the check rejects.',
        'Plural forms: Chinese has only `other` in CLDR. Every plural message is written `{count, plural, other {…}}`, with the counter inside `other` ({count, plural, other {# 種原料}}, # 個, # 次, # 張); `=0` stays where the English has it. Give the counter for each counted noun the app uses.',
        'Punctuation: full-width ，。、；：！？ in Chinese text; 「」 for quotations and names of buttons and pages, 『』 inside 「」, 《》 for titles of works; full-width （） around Chinese text and half-width () around Latin text; the range sign. Say which you chose for each.',
        'Placeholders: {region} is a country name, {name} a recipe or material, {count} a number; say how to build a sentence around them so it reads with any value (在{region}, 「{name}」).',
        'Law terms as the law writes them, with the English they translate: "at most", "no more than" and "or less" are 以下 (the limit itself passes), never 未滿 or 低於 ("less than", "under"); "or more" and "at least" are 以上; "over" and "more than" are 超過. Respirable dust and crystalline silica in the words of 勞工作業場所容許暴露標準; the poison line is 臺北榮總毒藥物防治諮詢中心. Silicosis is 矽肺症 (from the sources).',
        "Specific gravity: 比重 (relative density, a ratio without units, not 密度 in g/cm³); Baumé as Taiwan's potters write it (波美, 波美度, °Bé; from the sources). Give `guides.density.sg` as 比重 with the figure.",
        'Two-step sign-in: add a table "2.10 Signing in" after the last one, with the words Google, Apple and Microsoft use in Traditional Chinese (Taiwan) on their own help pages (link each): two-step sign-in (two-step verification), authenticator app, setup key, passkey, recovery code (backup code), the code from the app, security key, sign in, sign out, account, password. Say which you chose and why.',
        "Pitfalls to settle: 釉 vs 釉藥 vs 琺瑯 vs 亮光漆 (glaze, enamel, varnish); 熔塊 vs 助熔劑 (frit vs flux); 窯 vs 爐 vs 烤箱; 素燒 vs 釉燒; 陶器 vs 炻器 vs 瓷器 (earthenware, stoneware, porcelain); 矽石 vs 石英 vs 二氧化矽 (the material vs the oxide); 碳酸鈣 vs 石灰石 vs 石灰 (whiting is calcium carbonate, not lime); 溶出試驗 for the leach test (not narrowed to lead and cadmium); 防塵口罩 vs 呼吸防護具 vs 抽風機 (respirator vs ventilation); the app's guides (指南) vs a kiln's manual (使用說明書): two different words.",
        'No rule may ask for figures the English lacks: no 民國 years, no added SK or Orton equivalents, no converted units, no 萬. The numbers check rejects every one.'
      ],
      translate: [
        "Taiwan's usage and Traditional characters as the style sheet gives them (矽, 軟體, 設定, 檔案, 登入); never a mainland word, and never a character the check's SCRIPT_PAIRS rejects.",
        'SK cones are written "SK" with the number as printed (SK 6a); Orton cones keep the name Orton; 塞格 only where the English says Seger. Never give an SK number for an Orton number or the reverse, nor say they are equal.',
        'Numbers: half-width digits wherever the English has digits, never full-width, Chinese numerals or 萬; a number the English writes as a word stays a word (兩層, 三片), since a digit would be a figure the English lacks. Units half-width as the English writes them. Dates 2026年10月14日 (Western calendar, never 民國). Times on the 24-hour clock (20:00, 20時), never 上午, 下午 or 晚上.',
        'Plural forms: Chinese has only `other`; write `{count, plural, other {…}}` with the counter the style sheet gives inside it, and keep `=0` where the English has it.',
        'Punctuation: full-width ，。、 and 「」 as the style sheet gives them. No spaces between Chinese words; spaces beside Latin words, trade names and figures as the style sheet says; never a full-width space.',
        'Law terms as the law writes them: "at most", "no more than", "or less" are 以下, never 未滿 or 低於 ("less than", "under"); "over" is 超過. `guides.silica.formulaValue` keeps its placeholders and figures as they are, half-width.',
        'The food-contact text names Directive 84/500/EEC: it has no official Chinese text, so write the EU categories plainly, so that the 3 L still applies only to packaging and storage vessels.',
        'In the guides, keep 「」, （） and 。 outside `**` and `*`: Markdown does not draw the emphasis when a bracket or a stop is just inside it.',
        'No added emphasis: never add 務必, 一定, 絕對 or 總是 where the English has no such word; keep should (應, 建議), must (必須) and may (可能) apart as the style sheet says.'
      ],
      review: [
        'Traditional Chinese: "at most", "no more than" and "or less" are 以下, never 未滿 or 低於; "less than" and "under" are 未滿 or 低於; "or more" and "at least" 以上. A slip here moves a legal limit. Check every one in the food-contact, silica and safety text.',
        'Traditional Chinese: Taiwan\'s words and characters (矽, never 硅; 軟體, 設定, 檔案, 登入), never a mainland word or a Simplified character; SK cones written "SK" as printed; no SK number given for an Orton number or the reverse.',
        'Traditional Chinese: half-width digits, never full-width, Chinese numerals or 萬 where the English has digits; dates in the Western calendar, never 民國; the 24-hour clock, never 上午, 下午 or 晚上; plural messages with `other` only and the counter inside it.',
        'Traditional Chinese: full-width ，。、 and 「」; no spaces between Chinese words, and spaces beside Latin text as the style sheet says; no bracket or stop just inside `**` or `*` in the guides; no 務必, 一定 or 絕對 the English lacks.'
      ],
      backtranslate: [
        '以下 means "at most" (the limit itself passes); 未滿 and 低於 mean "less than" (it does not). Translate each back exactly as it reads: a limit that moved from one to the other is a difference in meaning.',
        'Words of emphasis and obligation (務必, 一定, 絕對, 必須, 應) are translated back as strongly as they read: one the English lacks is a difference in meaning.',
        "Names of Taiwan's services and bodies (臺北榮總毒藥物防治諮詢中心, 衛生福利部, 勞動部職業安全衛生署) stay in Chinese: compare what they refer to."
      ]
    }
  },
  ko: {
    language: 'Korean',
    country: 'South Korea',
    region: 'KR',
    shops:
      "lib/regions has no KR region yet (Phase C), and its research found no Korean shop: look for Korea's pottery suppliers (도예 재료, 유약 원료, 도자기 재료 쇼핑몰; many around 이천 and 여주) and their category and product pages (장석, 규석, 고령토 or 카올린, 프릿, 유약, 제게르 콘 or 오튼 콘), and the catalogues of the makers whose materials and glazes they sell, which give a material's name as the bag prints it.",
    termbank:
      "국립국어원's 표준국어대사전 and 우리말샘 (stdict.korean.go.kr, opendict.korean.go.kr), 대한화학회's chemistry terms (the 화학술어 and element names), the KS standards for ceramics and refractories (KS L, as the e-나라표준인증 catalogue names them), and 한국세라믹학회 and 한국세라믹기술원 term pages",
    kilns:
      "Korean kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in Korea (전기가마, 가스가마), the shops' kiln pages, and the teaching pages of 한국도자재단 and the universities' ceramics departments; they give the words for kiln parts, controllers and firing steps (초벌, 재벌, 환원 소성).",
    law: 'Korean law as 국가법령정보센터 (law.go.kr) writes it: 산업안전보건법 and 고용노동부 고시 화학물질 및 물리적인자의 노출기준 (its silica rows, 결정체 석영 and 크리스토발라이트, 호흡성), 식품의약품안전처 고시 기구 및 용기·포장의 기준 및 규격 (도자기제: its kinds of piece and its limits for 납 and 카드뮴, written with 이하), 보호구 안전인증 고시 (방진마스크 특급, 1급, 2급), 화학물질의 분류·표시 및 물질안전보건자료에 관한 기준 (the GHS labels: 위험, 경고, the Korean H-statements, 물질안전보건자료 MSDS); the bodies: 고용노동부, 한국산업안전보건공단 (KOSHA), 식품의약품안전처, 보건복지부, 119. Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Korean text: say what Korean official pages (식약처, KOTRA, the EU delegation) call it, or describe it plainly with the number kept;',
    terms:
      "the term banks of Korean ({TERMBANK}); IATE has no Korean. For software conventions (register, buttons, punctuation, spacing, loanword spelling as 국립국어원's 외래어 표기법 gives it), the Microsoft Korean style guide and 국립국어원's 한글 맞춤법.",
    notes: {
      glossary: [
        "Follow docs/translations/ja.md and tr.md as well as fi.md and hr.md: they are the models for a language outside the EU. Terms come first from manufacturers' and shops' catalogues (the names printed on the bag), then from Korean ceramics textbooks, university course pages and the term banks. Say which source each row rests on, with its link.",
        "Hangul only: scripts/i18n-check.mjs (checkHanja) rejects any run of Chinese characters in a Korean message or guide unless it appears somewhere in docs/translations/ko.md, so every hanja written in this page becomes allowed. Write no Chinese or Japanese characters in this page at all, except a term's hanja that a translator may give after it in brackets (say which, if any, and why: usually none). Give Chinese and Japanese sources' titles in English or by their link only, and write the Japanese and Chinese terms you compare with in romanization (zeegerushiki, saigeshi).",
        'Style sheet: name the subsection "EU law" "Law in Korea"; under "Capitalisation" say that Korean has none and how Latin words inside Korean text are written; under "Gender-neutral wording" say what applies (그, 그녀, 사용자, 님). Add three subsections: "Script and spelling" (Hangul only, as above; loanwords as 외래어 표기법 spells them and as the shops write them, where the two differ say which), "Spaces" (띄어쓰기 as 한글 맞춤법 gives it: between words, not before particles; a number and its unit or counter, 10 g, 3개; with examples), and "Korean and Markdown" (in the guides, `**` and `*` with a bracket or a stop just inside the emphasis and a particle just after it (**"유약"**은) do not render: say how to write them).',
        'Register: say which ending each kind of text takes, from the Microsoft Korean style guide and current Korean software (Google, Apple, Samsung, Naver, Kakao): the plan proposes 합쇼체 (-습니다) for notices, warnings and the safety text and 해요체 (-어요) for the interface; confirm or correct it with sources, and keep one choice throughout. Buttons, menus, tabs and headings as nouns or noun forms (저장, 삭제, 설정). Give examples of a button, an error, a notice and a guide sentence.',
        'Particles after placeholders and figures: 은/는, 이/가, 을/를, 와/과, (으)로 depend on whether the word before ends in a consonant, which {name}, {region} and {count} cannot tell. Say how to build a sentence around them: particles that do not alternate (에서, 에, 의, 도), a generic noun after the placeholder ({region} 지역에서, 레시피 {name}을(를)?), or the (이)가 form; give the choice and examples. Read the Microsoft Korean style guide on variables.',
        'Cones: SK cones are always written "SK" with the number as printed (SK 6a, SK 015a), named "SK (JIS R 8101)" only where the English names the standard; Orton cones keep the name Orton. Korean potters may call SK cones 제게르 콘 as Japanese potters say ゼーゲル: say how to keep them apart from the older European Seger cones of the firing guide and from Orton. Give the Korean for the Seger formula (제게르식, 제게르 식 or 세게르식? beside "UMF"; confirm from Korean textbooks and papers, koreascience.kr) and for a pyrometric cone. Never give an SK number for an Orton number or the reverse, nor any equivalence. Give the wording for "one number hotter/cooler".',
        'Numbers: half-width digits always, never full-width or 만 for a figure the English writes in digits. Where the English writes a number as a word (two coats, three tiles), the check reads no number there, so a digit would be a figure the English lacks: say how to write it (두 번, 세 장, or rewording). Thousands with a comma (1,000), the decimal point (1.5). Units as half-width symbols as the English writes them (1222 °C, 10 g, 5%), keeping the unit of a range where the English has it (10 to 60% as 10~60%: say which sign), inches and feet as 인치 and 피트. Dates as 2026년 10월 14일 (the check reads 10월 as the English October). Times on the 24-hour clock (20:00, 20시, 8시부터 17시까지), never 오전 or 오후, which the check rejects.',
        'Plural forms: Korean has only `other` in CLDR. Every plural message is written `{count, plural, other {…}}`, with the counter inside `other` ({count, plural, other {원료 #개}} or {#가지 원료}, #번, #장); `=0` stays where the English has it. Give the counter for each counted noun the app uses.',
        'Punctuation: Korean uses the Latin marks (. , ? ! : ;), with the quotation marks 한글 맞춤법 gives (" " and \' \', or 「」 for titles?) and the range sign; say which you chose for each, and for button and page names.',
        'Law terms as the law writes them, with the English they translate: "at most", "no more than" and "or less" are 이하 (the limit itself passes), never 미만 ("less than", "under"); "or more" and "at least" are 이상; "over" and "more than" are 초과. Respirable crystalline silica and the exposure standard (노출기준, TWA) in the words of the 고용노동부 고시; respirator classes 특급, 1급, 2급; the food-contact limits in the words of 기구 및 용기·포장의 기준 및 규격. Silicosis is 규폐증.',
        'Specific gravity: 비중 (relative density, a ratio without units, not 밀도 in g/cm³); Baumé as Korean potters write it (보메, °Bé; from the sources). Give `guides.density.sg` as 비중 with the figure.',
        'Two-step sign-in: add a table "2.10 Signing in" after the last one, with the words Google, Apple and Microsoft use in Korean on their own help pages (link each): two-step sign-in (2단계 인증?), authenticator app, setup key, passkey, recovery code (backup code), the code from the app, security key, sign in, sign out, account, password. Say which you chose and why.',
        "Pitfalls to settle: 유약 vs 에나멜 vs 바니시 (glaze, enamel, varnish); 프릿 vs 융제 or 매용제 (frit vs flux); 가마 vs 오븐; 초벌 vs 재벌 (bisque vs glaze firing); 도기 vs 석기 vs 자기 (earthenware, stoneware, porcelain; and 옹기, 분청, 청자, 백자 as Korean kinds of ware, only where the English names them); 규석 vs 석영 vs 실리카 (the material vs the oxide); 탄산칼슘 vs 석회석 vs 석회 (whiting is calcium carbonate, not lime); 용출 시험 for the leach test (not narrowed to lead and cadmium); 방진마스크 vs 호흡보호구 vs 환기 (respirator vs ventilation); the app's guides (가이드 or 안내서?) vs a kiln's manual (사용 설명서): two different words.",
        'No rule may ask for figures the English lacks: no added SK or Orton equivalents, no converted units, no 만. The numbers check rejects every one.'
      ],
      translate: [
        'Register as the style sheet gives it (the plan proposes 합쇼체 for notices, warnings and the safety text, 해요체 for the interface); buttons, menus and headings as nouns.',
        "Hangul only: no hanja unless the style sheet gives that term's hanja (the check rejects any other). Spaces between words as 한글 맞춤법 gives them.",
        'Particles after {name}, {region} and {count} as the style sheet says (a particle that does not alternate, or a generic noun beside the placeholder), so the sentence reads with any value.',
        'SK cones are written "SK" with the number as printed (SK 6a); Orton cones keep the name Orton; 제게르 only where the English says Seger or the style sheet allows it. Never give an SK number for an Orton number or the reverse, nor say they are equal.',
        'Numbers: half-width digits wherever the English has digits, never 만; a number the English writes as a word stays a word (두 번, 세 장), since a digit would be a figure the English lacks. Units half-width as the English writes them. Dates 2026년 10월 14일. Times on the 24-hour clock (20:00, 20시), never 오전 or 오후.',
        'Plural forms: Korean has only `other`; write `{count, plural, other {…}}` with the counter the style sheet gives inside it, and keep `=0` where the English has it.',
        'Law terms as the law writes them: "at most", "no more than", "or less" are 이하, never 미만 ("less than", "under"); "over" is 초과. `guides.silica.formulaValue` keeps its placeholders and figures as they are, half-width.',
        'The food-contact text names Directive 84/500/EEC: it has no official Korean text, so write the EU categories plainly, so that the 3 L still applies only to packaging and storage vessels.',
        'In the guides, keep quotation marks, brackets and stops outside `**` and `*`, and a particle straight after the closing mark only where the style sheet says it renders.',
        'No added emphasis: never add 반드시, 꼭, 절대 or 항상 where the English has no such word; keep should (-는 것이 좋습니다, 권장), must (-해야 합니다) and may (-ㄹ 수 있습니다) apart as the style sheet says.'
      ],
      review: [
        'Korean: "at most", "no more than" and "or less" are 이하, never 미만; "less than" and "under" are 미만; "or more" and "at least" 이상; "over" 초과. A slip here moves a legal limit. Check every one in the food-contact, silica and safety text.',
        'Korean: Hangul only (no hanja the style sheet does not give); spaces between words; particles after placeholders that read with any value; the register the style sheet gives for each kind of text.',
        'Korean: SK cones written "SK" as printed; no SK number given for an Orton number or the reverse; half-width digits, never 만; the 24-hour clock, never 오전 or 오후; plural messages with `other` only and the counter inside it.',
        'Korean: no 반드시, 꼭, 절대 or 항상 the English lacks, and no should turned into must or a may dropped.'
      ],
      backtranslate: [
        '이하 means "at most" (the limit itself passes); 미만 means "less than" (it does not). Translate each back exactly as it reads: a limit that moved from one to the other is a difference in meaning.',
        'Words of emphasis and obligation (반드시, 꼭, 절대, 항상, -해야 합니다) are translated back as strongly as they read: one the English lacks is a difference in meaning.',
        'Names of Korean services and bodies (고용노동부, 한국산업안전보건공단, 식품의약품안전처, 119) stay in Korean: compare what they refer to.'
      ]
    }
  },
  'zh-Hans': {
    language: 'Simplified Chinese',
    country: 'mainland China (Singapore and Malaysia read the same page)',
    region: 'CN',
    shops:
      "lib/regions has no CN region yet (Phase C); the shops are still to find. Look for mainland China's pottery suppliers (陶艺材料, 釉料原料; many in 景德镇 and 佛山, and on their own sites rather than marketplaces where possible) and their category and product pages (长石, 石英, 高岭土, 熔块, 釉料, 测温锥), and the catalogues of the makers whose materials and glazes they sell, which give a material's name as the bag prints it. Read 景德镇陶瓷大学's course pages too.",
    termbank:
      "全国科学技术名词审定委员会 (CNTERM, termonline.cn: its 化学, 材料科学 and 硅酸盐 terms), the GB and GB/T standards as SAMR's openstd.samr.gov.cn names them (GB/T 13794-2017 标准测温锥 among them), and 《现代汉语词典》",
    kilns:
      "kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in China (电窑, 气窑), the shops' kiln pages, and the teaching pages of 景德镇陶瓷大学 and other universities' ceramics departments; they give the words for kiln parts, controllers and firing steps (素烧, 釉烧, 还原烧).",
    law: "Chinese law and standards as the official sites write them (the standards' texts on openstd.samr.gov.cn and the copies on China CDC's site): GBZ 2.1-2019 工作场所有害因素职业接触限值 第1部分：化学有害因素 (its silica dust rows, by free-SiO2 content, 呼尘 and 总尘, PC-TWA), GB 4806.4-2016 食品安全国家标准 陶瓷制品 (its kinds of piece and its limits for 铅 and 镉, written with ≤ or 以下), GB 2626-2019 呼吸防护 自吸过滤式防颗粒物呼吸器 (KN90, KN95, KN100; KP), GB 30000 (the GHS labels: 危险, 警告, the Chinese H-statements) and GB/T 16483 (安全技术说明书, SDS); the bodies: 国家卫生健康委员会, 应急管理部, 中国疾病预防控制中心 and its 中毒咨询热线, 120. Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Chinese text: say what Chinese official pages or the EU delegation to China call it, or describe it plainly with the number kept;",
    terms:
      'the term banks of Chinese ({TERMBANK}); IATE has no Chinese. For software conventions (register, buttons, punctuation, spaces beside Latin letters and digits), the Microsoft Simplified Chinese style guide and GB/T 15834-2011 标点符号用法.',
    notes: {
      glossary: [
        "Follow docs/translations/ja.md and tr.md as well as fi.md and hr.md: they are the models for a language outside the EU. Terms come first from manufacturers' and shops' catalogues (the names printed on the bag), then from textbooks, 景德镇陶瓷大学 and other course pages and CNTERM. Say which source each row rests on, with its link.",
        'Mainland usage throughout, which Singapore and Malaysia also read: Simplified characters as 《通用规范汉字表》 gives them and mainland words (软件, 设置, 文件, 登录, 账户, 默认, 信息, 程序, 打印, 网络). Write the page from mainland sources, never by converting Traditional Chinese: the zh-Hant page is written separately.',
        'Style sheet: name the subsection "EU law" "Law in China"; under "Capitalisation" say that Chinese has none and how Latin words inside Chinese text are written; under "Gender-neutral wording" say what applies (他/她, 您). Add three subsections: "Script and characters" (Simplified characters, 硅 for silicon, and the pairs the check rejects in scripts/i18n-check.mjs, SCRIPT_PAIRS: 矽 鉀 鈉 鈣 鋁 鐵 燒 窯 溫…, which a Simplified message must never contain), "Spaces" (no spaces between Chinese words; whether a space goes between Chinese and a Latin word, a trade name or a figure, from the style guides, with examples; never a full-width space), and "Chinese and Markdown" (in the guides, `**` and `*` next to “”, （） or 。 inside the emphasis do not render: keep the brackets and punctuation outside it).',
        "Silicon is 硅 (二氧化硅, 硅酸盐), never 矽, which the check rejects in a Simplified file. GBZ 2.1-2019 still names its row 矽尘 and the disease 矽肺 (硅肺 in other texts): say how the app writes silica dust and silicosis (硅尘, 硅肺), with the sources, and note that the law's own name uses 矽, for the owner to decide.",
        'Register: 您 or no pronoun, as mainland software does (the Microsoft style guide); buttons, menus, tabs and headings short (保存, 删除, 设置), messages and guides in plain polite sentences. Give examples of a button, an error and a guide sentence.',
        'Cones: SK cones are always written "SK" with the number as printed (SK 6a, SK 015a), named "SK (JIS R 8101)" only where the English names the standard; Orton cones keep the name Orton. Give the word for a pyrometric cone (测温锥, as GB/T 13794-2017 标准测温锥 writes it, or 三角锥 as shops do? say which, from the sources). 塞格 appears only where the English says Seger: the Seger formula (塞格式, beside "UMF"; say whether 塞格式, 塞格尔式 or 釉式, from Chinese textbooks and 景德镇 sources) and the older European Seger cones of the firing guide. Never give an SK number for an Orton number or the reverse, nor any equivalence. Give the wording for "one number hotter/cooler".',
        'Numbers: half-width digits always, never full-width (１２), Chinese numerals (十二) or 万 for a figure the English writes in digits. Where the English writes a number as a word (two coats, three tiles), the check reads no number there, so a digit would be a figure the English lacks: say how to write it (两层, 三片, or rewording). Thousands with a comma (1,000), the decimal point (1.5). Units as half-width symbols as the English writes them (1222 °C, 10 g, 5%), keeping the unit of a range where the English has it (10 to 60% as 10%～60% or 10～60%: say which, from GB/T 15835), inches and feet as 英寸 and 英尺. Dates as 2026年10月14日 (the check reads 10月 as the English October). Times on the 24-hour clock (20:00, 20点, 8:00 至 17:00), never 上午, 下午 or 晚上, which the check rejects.',
        'Plural forms: Chinese has only `other` in CLDR. Every plural message is written `{count, plural, other {…}}`, with the counter inside `other` ({count, plural, other {# 种原料}}, # 个, # 次, # 张); `=0` stays where the English has it. Give the counter for each counted noun the app uses.',
        'Punctuation: full-width ，。、；：！？ in Chinese text (GB/T 15834-2011); “” and ‘’ for quotations and names of buttons and pages, 《》 for titles of works; full-width （） around Chinese text and half-width () around Latin text; the range sign. Say which you chose for each.',
        'Placeholders: {region} is a country name, {name} a recipe or material, {count} a number; say how to build a sentence around them so it reads with any value (在{region}, “{name}”).',
        'Law terms as the law writes them, with the English they translate: "at most", "no more than" and "or less" are 不超过 or 以下 or ≤ as the standard writes them (the limit itself passes), never 低于 or 小于 ("less than", "under"); "or more" and "at least" are 以上 or 不低于; "over" and "more than" are 超过. Respirable dust (呼尘), total dust (总尘), PC-TWA and the free-SiO2 bands in GBZ 2.1\'s own words; the respirator classes KN95 and KP as GB 2626 writes them; the poison line is 中国疾控中心 中毒咨询热线.',
        'Specific gravity: 比重 (relative density, a ratio without units, not 密度 in g/cm³); Baumé as Chinese potters write it (波美度, °Bé; from the sources). Give `guides.density.sg` as 比重 with the figure.',
        'Two-step sign-in: add a table "2.10 Signing in" after the last one, with the words Google, Apple and Microsoft use in Simplified Chinese on their own help pages (link each; and the words of mainland apps, WeChat or Alipay, where they differ): two-step sign-in (two-step verification), authenticator app, setup key, passkey (通行密钥?), recovery code (backup code), the code from the app, security key, sign in, sign out, account, password. Say which you chose and why.',
        "Pitfalls to settle: 釉 vs 釉料 vs 搪瓷 vs 清漆 (glaze, enamel, varnish); 熔块 vs 熔剂 (frit vs flux); 窑 vs 炉 vs 烤箱; 素烧 vs 釉烧; 陶器 vs 炻器 vs 瓷器 (earthenware, stoneware, porcelain); 石英 vs 硅石 vs 二氧化硅 (the material vs the oxide); 碳酸钙 vs 石灰石 vs 石灰 (whiting is calcium carbonate, not lime); 溶出试验 for the leach test (not narrowed to lead and cadmium); 防尘口罩 vs 呼吸防护用品 vs 排风扇 (respirator vs ventilation); 釉果 and 釉灰 are Jingdezhen materials, only where the English names them; the app's guides (指南) vs a kiln's manual (使用说明书): two different words.",
        'No rule may ask for figures the English lacks: no added SK or Orton equivalents, no converted units, no 万, no standard numbers (GB 4806.4-2016, GBZ 2.1-2019) where the English has none. The numbers check rejects every one.'
      ],
      translate: [
        "Mainland usage and Simplified characters as the style sheet gives them (硅, 软件, 设置, 文件, 登录); never a Traditional character the check's SCRIPT_PAIRS rejects (矽 among them).",
        'SK cones are written "SK" with the number as printed (SK 6a); Orton cones keep the name Orton; 塞格 only where the English says Seger. Never give an SK number for an Orton number or the reverse, nor say they are equal.',
        'Numbers: half-width digits wherever the English has digits, never full-width, Chinese numerals or 万; a number the English writes as a word stays a word (两层, 三片), since a digit would be a figure the English lacks. Units half-width as the English writes them. Dates 2026年10月14日. Times on the 24-hour clock (20:00, 20点), never 上午, 下午 or 晚上.',
        'Plural forms: Chinese has only `other`; write `{count, plural, other {…}}` with the counter the style sheet gives inside it, and keep `=0` where the English has it.',
        'Punctuation: full-width ，。、 and “” as the style sheet gives them. No spaces between Chinese words; spaces beside Latin words, trade names and figures as the style sheet says; never a full-width space.',
        'Law terms as the standards write them: "at most", "no more than", "or less" are 不超过 or 以下, never 低于 or 小于 ("less than", "under"); "over" is 超过. `guides.silica.formulaValue` keeps its placeholders and figures as they are, half-width.',
        'The food-contact text names Directive 84/500/EEC: it has no official Chinese text, so write the EU categories plainly, so that the 3 L still applies only to packaging and storage vessels.',
        'In the guides, keep “”, （） and 。 outside `**` and `*`: Markdown does not draw the emphasis when a bracket or a stop is just inside it.',
        'No added emphasis: never add 务必, 一定, 绝对 or 总是 where the English has no such word; keep should (应, 建议), must (必须) and may (可能) apart as the style sheet says.'
      ],
      review: [
        'Simplified Chinese: "at most", "no more than" and "or less" are 不超过 or 以下, never 低于 or 小于; "less than" and "under" are 低于 or 小于; "or more" and "at least" 以上 or 不低于. A slip here moves a legal limit. Check every one in the food-contact, silica and safety text.',
        'Simplified Chinese: mainland words and Simplified characters (硅, never 矽; 软件, 设置, 登录), never a Taiwan word or a Traditional character; SK cones written "SK" as printed; no SK number given for an Orton number or the reverse.',
        'Simplified Chinese: half-width digits, never full-width, Chinese numerals or 万 where the English has digits; the 24-hour clock, never 上午, 下午 or 晚上; plural messages with `other` only and the counter inside it.',
        'Simplified Chinese: full-width ，。、 and “”; no spaces between Chinese words, and spaces beside Latin text as the style sheet says; no bracket or stop just inside `**` or `*` in the guides; no 务必, 一定 or 绝对 the English lacks.'
      ],
      backtranslate: [
        '不超过 and 以下 mean "at most" (the limit itself passes); 低于 and 小于 mean "less than" (it does not). Translate each back exactly as it reads: a limit that moved from one to the other is a difference in meaning.',
        'Words of emphasis and obligation (务必, 一定, 绝对, 必须, 应) are translated back as strongly as they read: one the English lacks is a difference in meaning.',
        'Names of Chinese services and bodies (中国疾控中心 中毒咨询热线, 国家卫生健康委员会, 120) stay in Chinese: compare what they refer to.'
      ]
    }
  },
  // Wave 2's other three (docs/asia-plan.md, Phase E), each with the standard notice: Indonesian
  // first (the best-scored), then Vietnamese, then Thai. All three have only `other` in CLDR, write
  // 1,5 (id, vi) or 1.5 (th), and are read by the numbers check for their 24-hour clocks (pukul 20.00,
  // 20:30, 20.00 น.). Thai has no spaces between words and uses Western digits; its dates are Gregorian.
  id: {
    language: 'Indonesian',
    country: 'Indonesia',
    region: 'ID',
    shops:
      "lib/regions has no ID region yet (Phase C), and its research found no Indonesian shop for glaze materials and kilns: look for Indonesia's ceramics suppliers and their category and product pages (bahan glasir keramik, felspar, kaolin, silika, frit, oksida, stain, tungku, kerucut), the mineral suppliers whose pages give a material's name as it is sold (Sathir's Potassium Feldspar), and the catalogues of the makers whose materials and glazes they sell.",
    termbank:
      "Badan Pengembangan dan Pembinaan Bahasa's KBBI Daring and its term bank (Pangkalan Data Istilah, glosarium.kemdikbud.go.id), the SNI standards for ceramics as the BSN catalogue names them, and the school and university ceramics texts (Politeknik, ISI, the Kemdikbud SMK pages)",
    kilns:
      "Indonesian kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in Indonesia (tungku, kiln), the shops' kiln pages, and the vocational ceramics courses' pages; they give the words for kiln parts, controllers and firing steps (bakar biskuit, bakar glasir, oksidasi, reduksi).",
    law: 'Indonesian law as peraturan.go.id and JDIH write it: Peraturan Menteri Ketenagakerjaan No. 5 Tahun 2018 (Keselamatan dan Kesehatan Kerja Lingkungan Kerja: nilai ambang batas, silika kristalin, kuarsa, kristobalit, the "(R)" for respirable), Peraturan BPOM No. 11 Tahun 2026 tentang Kemasan Pangan (Lampiran I.D Keramik: pangan, batas maksimal, the extraction in 4% acetic acid), the SNI for respirators (masker, respirator) as the BSN catalogue names them, the Indonesian GHS and safety data sheets (kata sinyal Bahaya and Peringatan, pernyataan bahaya, lembar data keselamatan); the bodies: Kementerian Ketenagakerjaan, Kementerian Kesehatan (119, the medical emergency service), BPOM. Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Indonesian text: write what Indonesian pages of BPOM, the Ministry of Trade or the EU delegation call it, or describe it plainly with the number kept;',
    terms:
      'the term banks of Indonesian ({TERMBANK}); IATE has no Indonesian. For software conventions (register, buttons, punctuation, spelling, affixes), the Microsoft Indonesian style guide, the Ejaan yang Disempurnakan Edisi V and KBBI.',
    notes: {
      glossary: [
        'Follow docs/translations/tr.md, ko.md and ja.md as well as fi.md and hr.md: they are the models for a language outside the EU. Terms come first from shops\' and makers\' catalogues (the names printed on the bag), then from textbooks, university and vocational course pages and the term banks. Say which source each row rests on, with its link; mark rows with no Indonesian source "No source" and rows for a native potter **Native check**.',
        'Style sheet: name the subsection "EU law" "Law in Indonesia" (and say how the English\'s EU names are written); add the subsections the existing language-specific pages carry (Script, spelling and spaces; Placeholders and names; Choices for the owner). Say which wording of "at most", "less than" and "at least" the law uses, and keep them apart.',
        'No rule may ask for figures the English lacks: no added SK or Orton equivalents, no converted units, no Buddhist-era or other-era years, no standard numbers where the English has none. The numbers check rejects every one.',
        'Cones: Orton cones are named Orton wherever the English says Orton; SK cones are SK with the number as printed where the English has them; Seger only where the English says Seger (the firing guide\'s older European cones), and the Seger formula (the unity molecular formula, UMF) never names a cone. Never give an SK number for an Orton number or the reverse, nor any equivalence. Give the wording for "one number hotter/cooler", never higher or lower.',
        "Specific gravity is the language's relative-density word with the English's figure, never density in kg/m³ or a litre weight; Baumé as the sources write it. Say which word the Settings labels use.",
        'Plural forms: CLDR gives this language only `other`. Every plural message is written `{count, plural, other {…}}` with the classifier inside it; `=0` stays where the English has it. Give a classifier for each counted noun the app uses.',
        "Pitfalls to settle: glaze vs coating/paint/enamel/varnish; frit vs flux; kiln vs oven; bisque vs raw (unfired); earthenware, stoneware, porcelain; the material vs the oxide (silica vs silicon vs silicone); whiting vs lime; boron vs boric acid vs borax; soda and potash as oxides vs soda ash and potassium carbonate; respirator vs ventilator vs ventilation; the app's guides vs a kiln's manual: two different words.",
        'Two-step sign-in: add the table "2.10 Signing in" after the last one, with the words Google and Apple use on their own help pages in the language (link each): two-step sign-in, authenticator app, setup key, QR code, passkey, recovery code, the code from the app, security key, sign in, sign out, account, password, trusted device. The English writes "two-step" as a word, so a digit 2 is a figure the English lacks.',
        'Register: "Anda" and standard Indonesian (baku), as the Microsoft Indonesian style guide, Google and Apple write it; no "kamu". Buttons are the bare verb (Simpan, Cetak, Hapus), headings noun phrases in sentence case; requests are the bare verb or "silakan"; "jangan" for do not, "jangan pernah" for never; harus, sebaiknya, dapat/bisa and boleh kept apart.',
        'Numbers: decimal comma and thousands point (1,5; 12.500), four-digit temperatures ungrouped (1222 °C), 5% with no space, a range 10–60%; dates 14 Oktober 2026 (the month named, capital O); times on the 24-hour clock with a point and pukul before the hour (pukul 20.00, pukul 20.30, 20.00 WIB; "pukul 08.00 sampai pukul 17.00", pukul repeated), never pukul 8 malam (the check keeps it whole and reports it). A number the English writes as a word stays a word (dua lapis).',
        'Affixes and placeholders: di- cannot attach to a placeholder and -nya cannot follow one; put a generic noun beside it (resep {name}, di {region}). No reduplicated plural after a figure (5 bahan, not bahan-bahan).',
        'Law terms: tidak lebih dari, paling banyak or batas maksimal for "at most"; kurang dari for "less than". Silica: nilai ambang batas (NAB), silika kristalin; the food-contact text says pangan.',
        'Specific gravity: berat jenis (relative density), never massa jenis; guides.density.sg writes "berat jenis {value}". Whiting is kalsium karbonat, never kapur. Glasir must be paired with keramik in titles (glasir alone is also a food icing).',
        'Poison line: none is confirmed for Indonesia: where the English says "poison line", the Indonesian text names the emergency number (119 for medical emergencies, 112 general), as the region data will.'
      ],
      translate: [
        "Style sheet and glossary: docs/translations/id.md. Every term as it gives it; where a row says Native check, use the row's choice and list the sentence in your flags for the reviewer.",
        'Cones: Orton cones are Orton wherever the English says Orton; SK cones are SK with the number as printed; Seger only where the English says Seger; the Seger formula (UMF) is never a cone. Never give an SK number for an Orton number or the reverse, nor say they are equal. "One number hotter/cooler" as the style sheet gives it, never higher or lower.',
        'Numbers as the style sheet gives them: decimal mark, thousands, percent, units as the English writes them (1222 °C, 10 g), dates with the month named (or as its number where the style sheet says so), times on the 24-hour clock written as the style sheet says. Digits wherever the English has digits; a number the English writes as a word stays a word, since a digit would be a figure the English lacks.',
        'Plural forms: this language has only `other`; write `{count, plural, other {…}}` with the classifier the style sheet gives inside it, and keep `=0` where the English has it.',
        'Should, must and may as the style sheet gives them, kept apart; no emphasis word (never, always, absolutely) the English lacks; "must be tested" means the test is done, not passed.',
        'The food-contact text names Directive 84/500/EEC: it has no official text in this language, so write the EU categories plainly, so that the 3 L still applies only to packaging and storage vessels.',
        "Japanese names in the guides and region notes (the firing guide's) are Hepburn romanization with the English gloss, never Japanese script.",
        'Register: "Anda" (or no pronoun), bare-verb buttons, sentence case; di- and -nya never on a placeholder; berat jenis (not massa jenis) for specific gravity; pukul 20.00 and pukul 20.30 for times; the decimal comma and the thousands point.'
      ],
      review: [
        'Indonesian: "at most", "no more than" and "up to" use the law\'s word for at most and never the word for "less than" or "under"; "at least" and "or more" never the word for "more than". A slip here moves a legal limit. Check every one in the food-contact, silica and safety text.',
        'Indonesian: SK cones written "SK" as printed; Orton cones named Orton; Seger only where the English says Seger; the Seger formula never a cone; no SK number given for an Orton number or the reverse; "one number hotter/cooler", never higher or lower.',
        "Indonesian: the numbers as the style sheet writes them; a number the English writes as a word stays a word; times on the 24-hour clock in the form the style sheet gives (the numbers check rejects 12-hour forms); specific gravity as the relative-density word with the English's figure.",
        'Indonesian: should, must and may kept apart; no emphasis the English lacks; no should turned into must and no may dropped; plural messages with `other` only and the classifier inside it.',
        'Indonesian: Anda and standard Indonesian throughout; no di- or -nya on a placeholder; the decimal comma (1,5) and thousands point (12.500), 1222 °C unspaced; times as pukul 20.00 (never pukul 8 malam); berat jenis, never massa jenis; glasir paired with keramik in titles.'
      ],
      backtranslate: [
        'The law\'s word for "at most" means "at most" (the limit itself passes); the word for "less than" means "less than" (it does not). Translate each back exactly as it reads: a limit that moved from one to the other is a difference in meaning.',
        'Words of emphasis and obligation are translated back as strongly as they read: one the English lacks is a difference in meaning.',
        'Names of services and bodies stay in the language: compare what they refer to.',
        'tidak lebih dari and paling banyak mean "at most"; kurang dari means "less than"; harus is "must", sebaiknya "should", dapat "may": translate each back exactly as it reads.'
      ]
    }
  },
  fil: {
    language: 'Filipino',
    country: 'Philippines',
    region: 'PH',
    shops:
      "Philippine suppliers of glaze materials, kilns and clay to potters: the shops' category and product pages in Filipino and English, as printed on the bag (materials, frits, oxides, stains, clays, glazes, kilns; Tahanan Pottery's collection pages and Odangputik Pottery's clay and glaze pages, the two shops lib/regions/suppliers.js lists, and any others found), and the makers whose materials they sell. Filipino pottery words come from the shops' own pages, which mostly keep English names (frit, glaze, kiln), so write down what each shop prints.",
    termbank:
      "Komisyon sa Wikang Filipino's term lists and dictionary (diksiyonaryo, KWF), the Tagalog Wikipedia's ceramics articles (Seramika, Palayok), DepEd's and DOST's science texts and their Filipino or Tagalog terms for chemistry and materials, the Philippine National Standards (Bureau of Product Standards, DTI) as the Bureau's catalogue gives them, and university ceramics course material (UP, Philippine art schools and studio pages); for software conventions (register, buttons, spelling), the Filipino and English Google and Microsoft help pages.",
    kilns:
      "Philippine kiln builders' and dealers' catalogues and the DOST-funded kiln projects' own pages (for example the Bacolod pottery kiln grant reported by GMA News), vocational and TESDA course pages on ceramics, and the shops' kiln pages; they give the words for kiln parts, controllers and firing steps (pagpapaputok for firing; hurno and pugon for kiln).",
    law: 'Philippine law as the official sources print it (lawphil.net, the Official Gazette, the DOLE and DOH websites): the Occupational Safety and Health Standards, DOLE (as amended, Rule 1070, Table 8a: the silica limit read in the Internet Archive copy, see lib/regions/workplace.js), the Department of Health (DOH) for the poison services and the National Poison Management and Control Center (UP-PGH, (02) 8524 1078), the 911 emergency number (DILG), and the safety data sheet rules as the DOLE and DTI print them. Where the English names EU law (Directive 84/500/EEC, CLP) there is no Filipino text: name it as the Philippine sources do, or describe it plainly with the number kept. Food-contact rules: no Philippine rule with figures was found (lib/regions/food.js), so the English says none is confirmed.',
    terms:
      'the Filipino and Tagalog terms (KWF, the Tagalog Wikipedia, DepEd and DOST texts) for chemistry and ceramics; the Philippine GHS and OSH texts for safety words; the Google and Microsoft Filipino help and style pages for software conventions. Where a term has no Filipino source, the English is kept (show English), since Filipino technical writing uses English terms often.',
    notes: {
      glossary: [
        "Follow docs/translations/id.md and ko.md as well as fi.md and hr.md: they are the models for a language outside the EU. Terms come first from the shops' and makers' own pages (what is printed on the bag), then from Filipino Wikipedia, KWF, DepEd and DOST texts. Most ceramics words have no Filipino source read: keep the English (show English) and say so in the row's notes. Mark rows with no source \"No source\" and rows for a native potter **Native check**.",
        'Style sheet: name the subsection "EU law" "Law in the Philippines"; add the subsections Script, spelling and spaces (Filipino spelling follows the KWF\'s Ortograpiyang Pambansa), Placeholders and names, and Choices for the owner and a native potter. Say which wording of "at most", "less than" and "at least" the Philippine sources use (hindi hihigit sa, mas mababa sa, hindi bababa sa), and keep them apart.',
        'No rule may ask for figures the English lacks: no added SK or Orton equivalents, no converted units, no Buddhist-era or other-era years, no standard numbers where the English has none. The numbers check rejects every one.',
        'Cones: Orton cones are named Orton wherever the English says Orton; SK cones are SK with the number as printed where the English has them; Seger only where the English says Seger, and the Seger formula (UMF) never names a cone. Never give an SK number for an Orton number or the reverse, nor any equivalence. Give the wording for "one number hotter/cooler", never higher or lower (no source read: Native check).',
        'Specific gravity: no Filipino source read for the term; keep "specific gravity (SG)" in English (show English), with the English\'s figure. Never density in kg/m³ or a litre weight.',
        'Plural forms: CLDR gives Filipino `one` (1, 2, 3, 5, 7, 8, 10 to 13, 15, 20 and 21, and fractions) and `other` (4, 6, 9, 14, 16, 19: Intl.PluralRules gives these). Every plural message is written `{count, plural, one {…} other {…}}`. A number takes no "mga" in front of its noun (2 materyal, not 2 mga materyal): Filipino nouns after a number do not inflect, so the two forms differ only in the figure the English gives.',
        'Numbers: decimal point and thousands comma as English (1.5, 1,000), four-digit temperatures ungrouped (1222 °C), 5% with no space, a range 10–60%; dates as the English writes them with the month named (Oktubre 14, 2026, capitalised as Intl gives it); times as the English writes them (20:00, or 8:00 PM where the English says 8pm), never 8 ng gabi or n.g. forms the check does not know.',
        'Affixes and placeholders: a placeholder takes no affix (no mag- or -in on {name}); put a generic noun beside it (resipe ng {name}, sa {region}). Trade names take no affix either. The linker "na" or "ng" after a name ending in a vowel or n follows the sound: write it as the grammar gives it, with the English figure first.',
        "Pitfalls to settle: glaze vs coating/paint/enamel (show English for glaze; pahid, a coat in Tagalog Wikipedia's Seramika, is not used for glaze); frit vs flux; kiln vs oven (hurno, pugon; oven is oben); bisque vs raw (unfired); earthenware, stoneware, porcelain (show English); the material vs the oxide (silica vs silicon vs silicone); whiting vs lime; boron vs boric acid vs borax; respirator (respirador) vs ventilator (bentilador); the app's guides vs a kiln's manual: two different words (gabay for a guide, manwal for a manual; no source read: Native check).",
        'Two-step sign-in: add the table "2.9 Signing in" after the last one, with the words Google and Apple use on their own Filipino help pages (link each), or show English where no Filipino page was read: two-step sign-in, authenticator app, setup key, QR code, passkey, recovery code, the code from the app, security key, sign in, sign out, account, password, trusted device. The English writes "two-step" as a word, so a digit 2 is a figure the English lacks.',
        'Register: the formal, respectful register in Filipino software is the impersonal form or the focus verb with I-: "I-save", "I-print", "Burahin" (delete), "Kanselahin" (cancel), with "ka" or "kayo" only where a sentence must address the reader. Google and Microsoft Filipino style use the focus verb for buttons (Native check). Headings are noun phrases in sentence case; requests use "pakitingnan" or the bare verb; "huwag" for do not; "dapat" for must and "maaari" for may kept apart from "puwede" (can, informal); "mas mabuting" for should.',
        'Placeholder sentences: when a sentence is built around {name} or {region}, take the generic noun with the English word order and keep the placeholder whole; "{region}" is the country or region in Filipino or English as the browser gives it (the Philippines is a country: say "bansa" for PH).'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/fil.md. Every term as it gives it; where a row says show English, keep the English word as the glossary gives it and list the sentence in your flags for the reviewer.',
        'Cones: Orton cones are Orton wherever the English says Orton; SK cones are SK with the number as printed; Seger only where the English says Seger; the Seger formula (UMF) is never a cone. "One number hotter/cooler" as the style sheet gives it, never higher or lower.',
        'Numbers as the style sheet gives them: decimal point, thousands comma, percent, units as the English writes them (1222 °C, 10 g), dates with the month named, times as the English writes them. A number the English writes as a word stays a word.',
        'Plural forms: `one` and `other` only as the style sheet gives them; keep `=0` where the English has it; no "mga" before a counted noun.',
        'Should, must and may as the style sheet gives them, kept apart; no emphasis word (never, always, absolutely) the English lacks; "must be tested" means the test is done, not passed.',
        'The food-contact text names Directive 84/500/EEC: it has no official Filipino text, so write the EU categories plainly, so that the 3 L still applies only to packaging and storage vessels.',
        'Japanese names in the guides and region notes are Hepburn romanization with the English gloss, never Japanese script.',
        'Register: the impersonal or focus-verb forms of the style sheet; no "ikaw" or "ka" unless the sentence needs it; "I-save" style buttons, sentence case; no "mag-" or "-in" on a placeholder; times as the English writes them; the decimal point and the thousands comma.'
      ],
      review: [
        'Filipino: "at most", "no more than" and "up to" use "hindi hihigit sa" and never "mas mababa sa" or "hindi lalampas" as a synonym for "less than"; "at least" and "or more" never the word for "more than". A slip here moves a legal limit. Check every one in the food-contact, silica and safety text.',
        'Filipino: SK cones written "SK" as printed; Orton cones named Orton; Seger only where the English says Seger; the Seger formula never a cone; no SK number given for an Orton number or the reverse; "one number hotter/cooler", never higher or lower.',
        'Filipino: the numbers as the style sheet writes them; a number the English writes as a word stays a word; times as the English writes them; specific gravity kept in English as the style sheet says.',
        'Filipino: should, must and may kept apart; no emphasis the English lacks; plural messages with `one` and `other` only, no "mga" before a counted noun; placeholders without affixes.',
        'Filipino: the impersonal or focus-verb register throughout; decimal point (1.5) and thousands comma (1,000); 1222 °C unspaced; "I-" focus verbs on buttons; no Tagalog word for glaze where the style sheet says show English.'
      ],
      backtranslate: [
        'The law\'s word for "at most" means "at most" (the limit itself passes); the word for "less than" means "less than" (it does not). Translate each back exactly as it reads: a limit that moved from one to the other is a difference in meaning.',
        'Words of emphasis and obligation are translated back as strongly as they read: one the English lacks is a difference in meaning.',
        'Names of services and bodies stay in the language: compare what they refer to (DOLE, DOH, the 911 service, the National Poison Management and Control Center).',
        'hindi hihigit sa and hindi lalampas sa mean "at most"; mas mababa sa means "less than"; dapat is "must", maaari "may", at mas mabuting "should": translate each back exactly as it reads.'
      ]
    }
  },
  vi: {
    language: 'Vietnamese',
    country: 'Vietnam',
    region: 'VN',
    shops:
      "lib/regions has no VN region yet (Phase C), and its research found no Vietnamese shop with an official price list: look for Vietnam's pottery suppliers (LaTacita, Vườn Nhà Gốm, and the shops of Bát Tràng) and their category and product pages (nguyên liệu men gốm, men, màu oxit, bột màu, frit, trường thạch or fenspat, cao lanh, thạch anh, lò nung, côn), and the catalogues of the makers whose materials they sell (Ceragroup, Ceratech).",
    termbank:
      "Vietnamese Wikipedia's ceramics articles (Men gốm, Gốm, Khuyết tật men), the Vietnamese national standards (TCVN) for ceramics as the STAMEQ catalogue names them, and the university ceramics and silicate-technology courses (Đại học Bách khoa Hà Nội, Đại học Bách khoa TP.HCM)",
    kilns:
      "Vietnamese kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in Vietnam (lò nung điện, lò nung gas), the shops' kiln pages and kiln-rental services (cho thuê lò nung), and the Bát Tràng workshops' pages; they give the words for kiln parts, controllers and firing steps (nung mộc, nung men, oxy hóa, khử).",
    law: 'Vietnamese law as vbpl.vn and thuvienphapluat.vn write it: QCVN 02:2019/BYT (Thông tư 02/2019/TT-BYT: giá trị giới hạn tiếp xúc cho phép đối với bụi, silic tự do, bụi hô hấp), QCVN 12-4:2015/BYT (Thông tư 47/2015/TT-BYT: bao bì, dụng cụ làm bằng thủy tinh, gốm, sứ và tráng men tiếp xúc trực tiếp với thực phẩm, giới hạn thôi nhiễm), the Law on Chemicals and its GHS decrees (từ cảnh báo, câu cảnh báo nguy hiểm, phiếu an toàn hóa chất), the TCVN for respirators (khẩu trang lọc bụi) as the STAMEQ catalogue names them; the bodies: Bộ Y tế, Bộ Lao động - Thương binh và Xã hội, Trung tâm Chống độc Bệnh viện Bạch Mai, the emergency numbers 113, 114 and 115. Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Vietnamese text: write what Vietnamese pages of the Ministry of Industry and Trade or the EU delegation call it, or describe it plainly with the number kept;',
    terms:
      "the term banks of Vietnamese ({TERMBANK}); IATE has no Vietnamese. For software conventions (register, buttons, punctuation, tone-mark style, loanwords), the Microsoft Vietnamese style guide and the Ministry of Education's spelling rules.",
    notes: {
      glossary: [
        'Follow docs/translations/tr.md, ko.md and ja.md as well as fi.md and hr.md: they are the models for a language outside the EU. Terms come first from shops\' and makers\' catalogues (the names printed on the bag), then from textbooks, university and vocational course pages and the term banks. Say which source each row rests on, with its link; mark rows with no Vietnamese source "No source" and rows for a native potter **Native check**.',
        'Style sheet: name the subsection "EU law" "Law in Vietnam" (and say how the English\'s EU names are written); add the subsections the existing language-specific pages carry (Script, spelling and spaces; Placeholders and names; Choices for the owner). Say which wording of "at most", "less than" and "at least" the law uses, and keep them apart.',
        'No rule may ask for figures the English lacks: no added SK or Orton equivalents, no converted units, no Buddhist-era or other-era years, no standard numbers where the English has none. The numbers check rejects every one.',
        'Cones: Orton cones are named Orton wherever the English says Orton; SK cones are SK with the number as printed where the English has them; Seger only where the English says Seger (the firing guide\'s older European cones), and the Seger formula (the unity molecular formula, UMF) never names a cone. Never give an SK number for an Orton number or the reverse, nor any equivalence. Give the wording for "one number hotter/cooler", never higher or lower.',
        "Specific gravity is the language's relative-density word with the English's figure, never density in kg/m³ or a litre weight; Baumé as the sources write it. Say which word the Settings labels use.",
        'Plural forms: CLDR gives this language only `other`. Every plural message is written `{count, plural, other {…}}` with the classifier inside it; `=0` stays where the English has it. Give a classifier for each counted noun the app uses.',
        "Pitfalls to settle: glaze vs coating/paint/enamel/varnish; frit vs flux; kiln vs oven; bisque vs raw (unfired); earthenware, stoneware, porcelain; the material vs the oxide (silica vs silicon vs silicone); whiting vs lime; boron vs boric acid vs borax; soda and potash as oxides vs soda ash and potassium carbonate; respirator vs ventilator vs ventilation; the app's guides vs a kiln's manual: two different words.",
        'Two-step sign-in: add the table "2.10 Signing in" after the last one, with the words Google and Apple use on their own help pages in the language (link each): two-step sign-in, authenticator app, setup key, QR code, passkey, recovery code, the code from the app, security key, sign in, sign out, account, password, trusted device. The English writes "two-step" as a word, so a digit 2 is a figure the English lacks.',
        'Register: "bạn" and standard Vietnamese, as the Microsoft Vietnamese style guide, Google and Apple write it; no quý khách, anh or chị, no sentence-final particles (nhé, ạ). Buttons are the bare verb or noun (Lưu, In, So sánh), requests use hãy or vui lòng; không for do not, tuyệt đối không for never; phải, nên, có thể and không được kept apart.',
        'Script: every Vietnamese text in NFC (precomposed letters), the new tone-mark style (hòa, khóa, thủy), syllables written apart, chemical names by the Vietnamese nomenclature (canxi cacbonat), oxit not ôxít; say which tone-mark style Google and Apple use and why this one is chosen.',
        'Numbers: decimal comma and thousands point (1,5; 12.500), four-digit temperatures ungrouped (1222 °C), 5% with no space, a range 10–60%; dates 14 tháng 10 năm 2026 (the check reads "tháng 10" as the English October, so the month is written as a number); times on the 24-hour clock (20:00 or 20 giờ on the hour, 20:30 with minutes, never 20 giờ 30 and never "8 giờ tối", which the check keeps whole and reports). A number the English writes as a word stays a word (hai lớp).',
        'Law terms: không quá, không vượt quá or tối đa for "at most"; dưới for "less than". Silica: giới hạn tiếp xúc, bụi hô hấp, silic tự do or silica tinh thể; the leach is thôi nhiễm.',
        'Specific gravity: tỷ trọng (relative density), never khối lượng riêng; guides.density.sg writes "tỷ trọng {value}". Whiting is canxi cacbonat, never vôi. "men" must be paired with gốm in titles (men alone is also yeast). A recipe is công thức men, a chemical formula công thức hóa học, the unity formula công thức Seger.',
        'Poison line: no public Vietnamese poison line is confirmed (Bạch Mai\'s Trung tâm Chống độc has a unit page only): where the English says "poison line", the Vietnamese text names the emergency number (115), as the region data will.'
      ],
      translate: [
        "Style sheet and glossary: docs/translations/vi.md. Every term as it gives it; where a row says Native check, use the row's choice and list the sentence in your flags for the reviewer.",
        'Cones: Orton cones are Orton wherever the English says Orton; SK cones are SK with the number as printed; Seger only where the English says Seger; the Seger formula (UMF) is never a cone. Never give an SK number for an Orton number or the reverse, nor say they are equal. "One number hotter/cooler" as the style sheet gives it, never higher or lower.',
        'Numbers as the style sheet gives them: decimal mark, thousands, percent, units as the English writes them (1222 °C, 10 g), dates with the month named (or as its number where the style sheet says so), times on the 24-hour clock written as the style sheet says. Digits wherever the English has digits; a number the English writes as a word stays a word, since a digit would be a figure the English lacks.',
        'Plural forms: this language has only `other`; write `{count, plural, other {…}}` with the classifier the style sheet gives inside it, and keep `=0` where the English has it.',
        'Should, must and may as the style sheet gives them, kept apart; no emphasis word (never, always, absolutely) the English lacks; "must be tested" means the test is done, not passed.',
        'The food-contact text names Directive 84/500/EEC: it has no official text in this language, so write the EU categories plainly, so that the 3 L still applies only to packaging and storage vessels.',
        "Japanese names in the guides and region notes (the firing guide's) are Hepburn romanization with the English gloss, never Japanese script.",
        'Register: "bạn" (or no pronoun), bare-verb buttons, sentence case, no particles; NFC and the new tone-mark style; tỷ trọng (not khối lượng riêng) for specific gravity; dates "14 tháng 10 năm 2026" and times 20:00, 20:30 (never 20 giờ 30, never giờ tối).'
      ],
      review: [
        'Vietnamese: "at most", "no more than" and "up to" use the law\'s word for at most and never the word for "less than" or "under"; "at least" and "or more" never the word for "more than". A slip here moves a legal limit. Check every one in the food-contact, silica and safety text.',
        'Vietnamese: SK cones written "SK" as printed; Orton cones named Orton; Seger only where the English says Seger; the Seger formula never a cone; no SK number given for an Orton number or the reverse; "one number hotter/cooler", never higher or lower.',
        "Vietnamese: the numbers as the style sheet writes them; a number the English writes as a word stays a word; times on the 24-hour clock in the form the style sheet gives (the numbers check rejects 12-hour forms); specific gravity as the relative-density word with the English's figure.",
        'Vietnamese: should, must and may kept apart; no emphasis the English lacks; no should turned into must and no may dropped; plural messages with `other` only and the classifier inside it.',
        'Vietnamese: "bạn" throughout, no particles; every text in NFC with one tone-mark style; the decimal comma (1,5) and thousands point (12.500), 1222 °C unspaced; dates as "14 tháng 10 năm 2026" with the month as a number; times as 20:30 (never 8 giờ tối); tỷ trọng, never khối lượng riêng; men paired with gốm in titles; công thức men, công thức hóa học and công thức Seger kept apart.'
      ],
      backtranslate: [
        'The law\'s word for "at most" means "at most" (the limit itself passes); the word for "less than" means "less than" (it does not). Translate each back exactly as it reads: a limit that moved from one to the other is a difference in meaning.',
        'Words of emphasis and obligation are translated back as strongly as they read: one the English lacks is a difference in meaning.',
        'Names of services and bodies stay in the language: compare what they refer to.',
        'không quá, không vượt quá and tối đa mean "at most"; dưới means "less than"; phải is "must", nên "should", có thể "may": translate each back exactly as it reads.'
      ]
    }
  },
  th: {
    language: 'Thai',
    country: 'Thailand',
    region: 'TH',
    shops:
      "lib/regions has no TH region yet (Phase C), and its research found no Thai shop with a price list it could read: look for Thailand's ceramics suppliers (Cerawan, Siam Ceramic Supply, Potteryclaythailand) and their category and product pages (น้ำเคลือบ, เคมีภัณฑ์ วัตถุดิบในงานเคลือบ, หินฟันม้า, ดินขาว, ควอตซ์, สีสะเตน, เตาเผา, โคน), and the catalogues of the makers whose materials and glazes they sell.",
    termbank:
      "the Royal Society's (Royal Institute's) dictionary and term lists (royin.go.th), the Thai industrial standards (TIS) for ceramics as the TISI catalogue names them, the Thai university ceramics departments' theses and course pages (Srinakharinwirot, Chiang Mai, Rajamangala), and the Thai Ceramic Society",
    kilns:
      "Thai kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in Thailand (เตาเผาไฟฟ้า, เตาเผาแก๊ส), the shops' kiln pages, and the university pages; they give the words for kiln parts, controllers and firing steps (เผาดิบ, เผาเคลือบ, ออกซิเดชัน, รีดักชัน).",
    law: "Thai law as ratchakitcha.soc.go.th and the agencies write it: the Department of Labour Protection and Welfare's notification on ขีดจำกัดความเข้มข้นของสารเคมีอันตราย (2017: ซิลิกา คริสตัลลีน, the average over the normal working time), the Ministry of Public Health's notification No. 92 of 1985 on ceramic ware (ภาชนะแบบแบน, ภาชนะแบบลึก, ภาชนะหุงต้ม, ภาชนะบรรจุอาหารสำหรับทารก, ได้ไม่เกิน), the Industrial Works Department's GHS notification (คำสัญญาณ, ข้อความแสดงความเป็นอันตราย, เอกสารข้อมูลความปลอดภัย), the TIS for respirators as the TISI catalogue names them; the bodies: กรมสวัสดิการและคุ้มครองแรงงาน, กระทรวงสาธารณสุข, สำนักงานคณะกรรมการอาหารและยา (อย.), ศูนย์พิษวิทยารามาธิบดี (1367), the emergency numbers 191, 1669 and 199. Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Thai text: write what Thai pages of อย. or the EU delegation call it, or describe it plainly with the number kept;",
    terms:
      "the term banks and teaching texts of Thai ({TERMBANK}); IATE has no Thai. For software conventions (register, buttons, punctuation, spaces, particles), the Microsoft Thai style guide and the Royal Society's spelling.",
    notes: {
      glossary: [
        'Follow docs/translations/tr.md, ko.md and ja.md as well as fi.md and hr.md: they are the models for a language outside the EU. Terms come first from shops\' and makers\' catalogues (the names printed on the bag), then from textbooks, university and vocational course pages and the term banks. Say which source each row rests on, with its link; mark rows with no Thai source "No source" and rows for a native potter **Native check**.',
        'Style sheet: name the subsection "EU law" "Law in Thailand" (and say how the English\'s EU names are written); add the subsections the existing language-specific pages carry (Script, spelling and spaces; Placeholders and names; Choices for the owner). Say which wording of "at most", "less than" and "at least" the law uses, and keep them apart.',
        'No rule may ask for figures the English lacks: no added SK or Orton equivalents, no converted units, no Buddhist-era or other-era years, no standard numbers where the English has none. The numbers check rejects every one.',
        'Cones: Orton cones are named Orton wherever the English says Orton; SK cones are SK with the number as printed where the English has them; Seger only where the English says Seger (the firing guide\'s older European cones), and the Seger formula (the unity molecular formula, UMF) never names a cone. Never give an SK number for an Orton number or the reverse, nor any equivalence. Give the wording for "one number hotter/cooler", never higher or lower.',
        "Specific gravity is the language's relative-density word with the English's figure, never density in kg/m³ or a litre weight; Baumé as the sources write it. Say which word the Settings labels use.",
        'Plural forms: CLDR gives this language only `other`. Every plural message is written `{count, plural, other {…}}` with the classifier inside it; `=0` stays where the English has it. Give a classifier for each counted noun the app uses.',
        "Pitfalls to settle: glaze vs coating/paint/enamel/varnish; frit vs flux; kiln vs oven; bisque vs raw (unfired); earthenware, stoneware, porcelain; the material vs the oxide (silica vs silicon vs silicone); whiting vs lime; boron vs boric acid vs borax; soda and potash as oxides vs soda ash and potassium carbonate; respirator vs ventilator vs ventilation; the app's guides vs a kiln's manual: two different words.",
        'Two-step sign-in: add the table "2.10 Signing in" after the last one, with the words Google and Apple use on their own help pages in the language (link each): two-step sign-in, authenticator app, setup key, QR code, passkey, recovery code, the code from the app, security key, sign in, sign out, account, password, trusted device. The English writes "two-step" as a word, so a digit 2 is a figure the English lacks.',
        'Register: plain polite Thai with no sentence-final particles (no ครับ, ค่ะ, นะ), a gender-neutral voice; คุณ only where the sentence needs it, dropped elsewhere; กรุณา or โปรด in error text; buttons are the bare verb or noun (บันทึก, พิมพ์, เปรียบเทียบ); ต้อง, ควร, อาจ and ได้ kept apart; ห้าม for must not and do not, never "เด็ดขาด" the English lacks.',
        'Script and spaces: no spaces between Thai words; a space between phrases and sentences, no full stop at the end of a sentence; a space on both sides of Latin text and figures; no space between a Thai word and a placeholder that stands for a Thai name ({region}); no ๆ or ฯ; Western digits only, never Thai digits. Say how U+200B or <wbr> may be used for a loanword that breaks badly, and that none goes in by default.',
        'Numbers: Western digits, decimal point and thousands comma (1.5; 12,500), four-digit temperatures ungrouped (1222 °C), 5% with no space, a range 10–60%; dates 14 ตุลาคม ค.ศ. 2026, Gregorian with ค.ศ., never a Buddhist-era year (พ.ศ. 2569), which the English lacks; times on the 24-hour clock with a point and น. (20.00 น., 20.30 น., "08.00 น. ถึง 17.00 น." with น. repeated), never ตี, บ่าย or ทุ่ม with a figure. A number the English writes as a word stays a word (สองชั้น, ร้อนกว่าหนึ่งเบอร์).',
        'Law terms: ไม่เกิน or ได้ไม่เกิน for "at most"; น้อยกว่า for "less than"; ตั้งแต่ … ขึ้นไป for "at least". Silica: ซิลิกา คริสตัลลีน and ขีดจำกัดความเข้มข้น as the DLPW writes them; the food-contact text uses ภาชนะแบบแบน, ภาชนะแบบลึก and ภาชนะหุงต้ม.',
        'Specific gravity: ความถ่วงจำเพาะ (relative density), never ความหนาแน่น; guides.density.sg writes "ความถ่วงจำเพาะ {value}". Whiting is แคลเซียมคาร์บอเนต, never ปูนขาว or ดินสอพอง. "เคลือบ" must be paired with เซรามิก or สูตรเคลือบ in titles (เคลือบเซรามิก alone is a car coating). "ดิบ" (unfired) and "เผาดิบ" (bisque firing) are never taken for each other. A recipe is สูตรเคลือบ, a chemical formula สูตรเคมี, the unity formula สูตรเซเกอร์.',
        'Poison line: the Ramathibodi Poison Center, 1367, is confirmed and may be named (ศูนย์พิษวิทยารามาธิบดี); where the English says "poison line" without naming one, name 1367 as the region data will.'
      ],
      translate: [
        "Style sheet and glossary: docs/translations/th.md. Every term as it gives it; where a row says Native check, use the row's choice and list the sentence in your flags for the reviewer.",
        'Cones: Orton cones are Orton wherever the English says Orton; SK cones are SK with the number as printed; Seger only where the English says Seger; the Seger formula (UMF) is never a cone. Never give an SK number for an Orton number or the reverse, nor say they are equal. "One number hotter/cooler" as the style sheet gives it, never higher or lower.',
        'Numbers as the style sheet gives them: decimal mark, thousands, percent, units as the English writes them (1222 °C, 10 g), dates with the month named (or as its number where the style sheet says so), times on the 24-hour clock written as the style sheet says. Digits wherever the English has digits; a number the English writes as a word stays a word, since a digit would be a figure the English lacks.',
        'Plural forms: this language has only `other`; write `{count, plural, other {…}}` with the classifier the style sheet gives inside it, and keep `=0` where the English has it.',
        'Should, must and may as the style sheet gives them, kept apart; no emphasis word (never, always, absolutely) the English lacks; "must be tested" means the test is done, not passed.',
        'The food-contact text names Directive 84/500/EEC: it has no official text in this language, so write the EU categories plainly, so that the 3 L still applies only to packaging and storage vessels.',
        "Japanese names in the guides and region notes (the firing guide's) are Hepburn romanization with the English gloss, never Japanese script.",
        'Register: no particles (ครับ, ค่ะ, นะ), คุณ only where needed, bare-verb buttons; no spaces inside words, a space between phrases and sentences, none at the end of a sentence, a space on both sides of Latin text and figures, none between a Thai word and {region}; Western digits only; no ๆ or ฯ.',
        'Dates "14 ตุลาคม ค.ศ. 2026" (never พ.ศ.); times "20.00 น." and "20.30 น." with น. after every hour; ความถ่วงจำเพาะ (not ความหนาแน่น) for specific gravity; no zero-width spaces unless the style sheet says a word needs one.'
      ],
      review: [
        'Thai: "at most", "no more than" and "up to" use the law\'s word for at most and never the word for "less than" or "under"; "at least" and "or more" never the word for "more than". A slip here moves a legal limit. Check every one in the food-contact, silica and safety text.',
        'Thai: SK cones written "SK" as printed; Orton cones named Orton; Seger only where the English says Seger; the Seger formula never a cone; no SK number given for an Orton number or the reverse; "one number hotter/cooler", never higher or lower.',
        "Thai: the numbers as the style sheet writes them; a number the English writes as a word stays a word; times on the 24-hour clock in the form the style sheet gives (the numbers check rejects 12-hour forms); specific gravity as the relative-density word with the English's figure.",
        'Thai: should, must and may kept apart; no emphasis the English lacks; no should turned into must and no may dropped; plural messages with `other` only and the classifier inside it.',
        'Thai: no particles (ครับ, ค่ะ, นะ); spaces only between phrases and sentences, none inside a word, a space on both sides of Latin text and figures; Western digits, never Thai digits; 1.5 with a point and 12,500 with a comma, 1222 °C unspaced; dates with ค.ศ. and never a Buddhist-era year; times as 20.00 น. with น. after each hour; ความถ่วงจำเพาะ, never ความหนาแน่น; เคลือบ paired with เซรามิก in titles; ดิบ and เผาดิบ kept apart.'
      ],
      backtranslate: [
        'The law\'s word for "at most" means "at most" (the limit itself passes); the word for "less than" means "less than" (it does not). Translate each back exactly as it reads: a limit that moved from one to the other is a difference in meaning.',
        'Words of emphasis and obligation are translated back as strongly as they read: one the English lacks is a difference in meaning.',
        'Names of services and bodies stay in the language: compare what they refer to.',
        'ไม่เกิน and ได้ไม่เกิน mean "at most"; น้อยกว่า means "less than"; ต้อง is "must", ควร "should", อาจ "may", ห้าม "must not": translate each back exactly as it reads.'
      ]
    }
  },
  // The Indian subcontinent and Arabic's first two (README.md, "Indian subcontinent and Arabic,
  // Phase D"), each with the standard notice. Arabic is Modern Standard Arabic, one page for more
  // than 20 countries (Egypt's first), right to left, with all six plural forms, the Latin units
  // kept left to right, and impersonal forms where "you" would be masculine or feminine. Hindi is
  // India's, with आप and the studio potters' English loanwords first. Both write the digits 0 to 9:
  // the app gives each region its own digits and grouping when it formats a number.
  ar: {
    language: 'Arabic',
    // One Modern Standard Arabic page for more than 20 countries: Egypt first, then the United Arab
    // Emirates, Morocco and Algeria (the notes say so).
    country: 'the Arab countries',
    region: 'EG',
    shops:
      "lib/regions has no EG, AE, MA or DZ region yet (Phase C), and their research (scratch/round6/research/eg-ae-ma-dz.md in the main checkout) found no shop in Egypt, Morocco or Algeria whose own site shows raw glaze materials; in the UAE, Art Central Pottery (artcentralpottery.com, Abu Dhabi) sells US raw materials under their English names. Look for Arabic-language pottery and ceramics suppliers and their category and product pages (glaze materials, feldspar, kaolin, silica or quartz, frit, oxides, stains, kilns, cones), the Arabic product sheets and catalogues of the makers whose materials they sell, Egyptian and Gulf ceramics producers' pages, and Arabic pottery courses (the ceramics departments of Egypt's faculties of applied arts and fine arts, and of the Gulf's and the Maghreb's art schools), which give the words potters use.",
    termbank:
      "the unified dictionaries of ALECSO's Arabization Coordination Bureau (مكتب تنسيق التعريب, Rabat: chemistry, physics, geology and mineralogy, industrial safety, and any on ceramics and glass), the Arabic Language Academy in Cairo (مجمع اللغة العربية بالقاهرة) and its term lists, the Arabic texts of the Gulf standards (GSO) and of the Saudi Food and Drug Authority (SFDA), the Egyptian standards (ES, as the Egyptian Organization for Standardization's catalogue, eos.org.eg, names them), and Arabic Wikipedia's ceramics articles",
    kilns:
      "Arabic kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in Egypt, the Gulf and the Maghreb (Nabertherm's and other makers' Arabic pages and agents), the shops' kiln pages, and the faculties' course pages; they give the words for kiln parts, controllers and firing steps (the first or biscuit firing, the glaze firing, oxidation, reduction).",
    law: "the law and official texts in Arabic: Egypt's Labour Law 12 of 2003 and Ministerial Decree 211 of 2003 (occupational exposure limits; respirable dust and crystalline silica), the Egyptian standards ES 6528/2008 (respirable crystalline silica) and ES 7809-2/2022 (ceramic cookware: release of lead and cadmium) as eos.org.eg names them in Arabic, the Arabic texts of the Gulf standards (GSO ISO 6486-2, ceramic ware in contact with food) and of SFDA (the GHS: its signal words, hazard statements and safety data sheet), the UAE federal portal's Arabic pages (u.ae/ar), Algeria's Journal officiel in Arabic (joradp.dz: the joint order of 16 January 2019 on ceramic objects in contact with food); the bodies: Egypt's Ministry of Health and Population (وزارة الصحة والسكان) and its Ambulance Authority (123), the UAE's Ministry of Health and Prevention, Morocco's poison centre (Centre Anti Poison et de Pharmacovigilance du Maroc, CAPM, capm-sante.ma: its Arabic name as its own pages write it). Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Arabic text: write what the Arabic pages of the EU delegations or the Gulf standards call it, or describe it plainly with the number kept;",
    terms:
      'the term banks and teaching texts of Arabic ({TERMBANK}); IATE has no Arabic. For software conventions (register, buttons, punctuation, right-to-left text with Latin words and figures inside it, digits), the Microsoft Arabic style guide and the Arabic help pages of Google, Apple and Microsoft.',
    notes: {
      glossary: [
        "Follow docs/translations/th.md, vi.md, id.md, tr.md and ja.md as well as fi.md and hr.md: they are the models for a language outside the EU. Terms come first from shops' and makers' catalogues (the names printed on the bag), then from Arabic ceramics textbooks, the faculties' course pages and Arabic Wikipedia, then from ALECSO's unified dictionaries. Say which source each row rests on, with its link; mark rows with no Arabic source \"No source\" and rows for a native potter **Native check**.",
        "One page in Modern Standard Arabic for every Arab country (more than 20; the regions come as Egypt, then the United Arab Emirates, Morocco and Algeria): no Egyptian, Gulf, Levantine or Maghrebi colloquial word, spelling or grammar (ى and ي, the hamzas and ة as the standard writes them). Where the Mashriq (Egypt, the Levant, Iraq, the Gulf) and the Maghreb (Morocco, Algeria, Tunisia, often from French) name a thing differently, choose the pan-Arab term, ALECSO's unified one where potters would understand it, and give the regional variants in the Notes. Where the pan-Arab sources disagree, Egypt's usage first: its pages are written first.",
        'Style sheet: name the subsection "EU law" "Law in the Arab countries" (Egypt\'s decrees and ES standards, the Gulf standards, Algeria\'s joint order, and how the English\'s EU names are written); under "Capitalisation" say that Arabic has none and how Latin words inside Arabic text are written. Add three subsections: "Script, direction and spaces" (right to left; Latin runs (°C, g, SiO2, Ferro 3134, Orton, addresses) stay as the English writes them and run left to right, which the app isolates; a figure and its unit stay together in the English\'s order; the Arabic comma ، semicolon ؛ and question mark ؟, the full stop as in English; no tatweel (ـ); short vowels only where a word would be misread, such as a passive; a space beside Latin text and figures as the English has it), "Numbers in the translation files" (below) and "Arabic and Markdown" (`**` and `*` around Arabic words, Latin punctuation and brackets kept outside the emphasis, and what direction a list item or paragraph that starts with a Latin word or a figure takes: start it with an Arabic word).',
        'Gender-neutral wording: Arabic marks gender in "you", in verbs and in adjectives, so the reader is never addressed by a masculine or feminine form where it can be avoided: impersonal and passive forms (يُنصح بـ, يجب, يمكن), verbal nouns (المصدر) for instructions, buttons and headings (حفظ, حذف, اختيار المادة), and a sentence about the recipe or the glaze rather than about the reader. Where "you" cannot be avoided, say which form (what Microsoft, Google and Apple Arabic do, from their pages), and never a slash form (ـكَ/ـكِ). Give examples of a button, an error, a notice and a guide sentence.',
        'Register: formal Modern Standard Arabic as Arabic software writes it (the Microsoft Arabic style guide, Google, Apple): buttons, menus and tabs as verbal nouns (حفظ, طباعة, مقارنة), headings as noun phrases, errors as short plain statements. Give the forms that keep "must" (يجب), "should" (يُنصح بـ, ينبغي) and "may" (قد with the present, as a hedge that must survive; يمكن for "can") apart, and that "must be tested" means the test is done, not passed; "some" (some fine quartz) is not "a little" (قليل).',
        "Numbers: the translation files write the digits 0 to 9 only, never Arabic-Indic (٠١٢٣) or Persian (۰۱۲۳) digits: the app writes each country's own digits when it formats a number (Arabic-Indic for Egypt and the Gulf, 0 to 9 for the UAE and the Maghreb), and the numbers check reads 0 to 9. The decimal point and thousands comma as the English writes them (1.5; 12,500; 1222 °C ungrouped), never the Arabic decimal separator ٫ or thousands separator ٬; 5% with the Latin percent sign, never ٪; units as the English's symbols, in Latin letters (10 g, 1222 °C, mg/m³), never Arabic abbreviations (غ, م°); inches and feet as the words بوصة and قدم with the metric figure in brackets as the English gives it. Where the English writes a number as a word (two coats, three tiles), it stays a word (طبقتان, ثلاث بلاطات), since a digit would be a figure the English lacks. Dates with the month named beside the year (14 أكتوبر 2026): give the month names CLDR's Arabic uses (يناير to ديسمبر) and the Levant's and the Maghreb's, and which the text uses; never a Hijri date. Times on the 24-hour clock (20:00), never ص or م (8 م), which the check would read as 8.",
        'Plural forms: Arabic has all six CLDR categories (cardinal): zero (0), one (1), two (2), few (3 to 10, and 103 to 110), many (11 to 99, and 111 to 199), other (100, 101, 102, fractions such as 1.5). Every plural message needs all six, even where it has `=0` (the check asks for them all), and `=0` stays where the English has it. Give each with a glaze word and the form the noun takes: the singular for one (مادة واحدة), the dual for two (مادتان, and مادتين after a preposition or as an object), the plural for few (# مواد), the singular in the accusative for many (# مادة), the singular in the genitive for other (# مادة). Say whether one and two keep `#` (Arabic says مادة واحدة and مادتان, without the figure; the check does not ask for `#`), and what zero reads.',
        'Cones: Orton cones are named Orton wherever the English says Orton (the trade name in Latin letters, beside the Arabic word for a pyrometric cone: give it from the sources, and say whether the shops write مخروط or another word); SK cones are SK with the number as printed; Seger only where the English says Seger (the firing guide\'s older European cones), and the Seger formula (the unity molecular formula, UMF; give its Arabic name and spelling of Seger from textbooks) never names a cone. Never give an SK number for an Orton number or the reverse, nor any equivalence. Give the wording for "one number hotter/cooler", never higher or lower.',
        "Specific gravity is the relative-density word with the English's figure (a ratio without units), never density (الكثافة) in g/cm³ or a litre weight; say which of الكثافة النسبية, الوزن النوعي and الثقل النوعي the sources use and which the app uses (`guides.density.sg`, with the figure after it). Baumé as the sources write it (°Bé).",
        'Law terms, with the English they translate: "at most", "no more than" and "up to" (لا يزيد على, بحد أقصى?) never the words for "less than" or "under" (أقل من); "at least" and "or more" (لا يقل عن, على الأقل?) never "more than" (أكثر من); confirm each from the Egyptian decree, the ES and GSO standards and Algeria\'s joint order, and keep them apart. Respirable dust, crystalline silica, the 8-hour average, the release of lead and cadmium and silicosis in the words those texts use.',
        'Poison line: none is confirmed for Egypt, the UAE or Algeria (the region research); Morocco\'s CAPM is. Where the English says "poison line" without naming one, the text says the words for a poison line plainly, and the region data names the number.',
        'Two-step sign-in: add the table "2.10 Signing in" after the last one, with the words Google, Apple and Microsoft use on their own Arabic help pages (link each): two-step sign-in, authenticator app, setup key, QR code, passkey, recovery code, the code from the app, security key, sign in, sign out, account, password, trusted device. The English writes "two-step" as a word, so a digit 2 is a figure the English lacks.',
        "Pitfalls to settle: glaze vs paint and coating (طلاء alone is paint), enamel (المينا) and varnish; frit vs flux; kiln vs oven (فرن is both: say how the kiln is kept apart); bisque firing vs raw (unfired) ware; earthenware, stoneware, porcelain (فخار, خزف and their Egyptian and Maghrebi senses); the material vs the oxide (silica vs silicon vs silicone, which Arabic may write alike); whiting (calcium carbonate) vs lime; boron vs borax vs boric acid; soda and potash as oxides vs soda ash and potassium carbonate; a respirator vs a ventilator vs ventilation; the app's guides vs a kiln's manual (دليل may be both: give two different words).",
        'No rule may ask for figures the English lacks: no Arabic-Indic digits, no Hijri years, no added SK or Orton equivalents, no converted units, no standard or decree numbers (ES, GSO) where the English has none. The numbers check rejects every one.'
      ],
      translate: [
        "Style sheet and glossary: docs/translations/ar.md. Every term as it gives it; where a row says Native check, use the row's choice and list the sentence in your flags for the reviewer.",
        'Modern Standard Arabic for every Arab country: no colloquial words, spellings or grammar; the pan-Arab terms the style sheet gives.',
        'Gender-neutral wording as the style sheet gives it: impersonal and passive forms and verbal nouns, never a masculine or feminine "you" where it can be avoided, never a slash form.',
        'Numbers: the digits 0 to 9 only, never Arabic-Indic (٠١٢) or Persian (۰۱۲) digits; 1.5 with a point and 12,500 with a comma as the English writes them, never ٫ or ٬; 5% with the Latin sign, never ٪; units in Latin letters as the English writes them (10 g, 1222 °C). A number the English writes as a word stays a word (طبقتان), since a digit would be a figure the English lacks. Dates with the month named beside the year, as the style sheet says; times on the 24-hour clock (20:00), never ص or م.',
        'Plural forms: all six (zero, one, two, few, many, other) in every plural message, with the noun in the form the style sheet gives for each; keep `=0` where the English has it.',
        'Latin runs (units, formulas such as SiO2, trade names, cone numbers, addresses) stay exactly as the English writes them; Arabic punctuation (، ؛ ؟) in Arabic text; no tatweel.',
        'Cones: Orton cones are Orton wherever the English says Orton; SK cones are SK with the number as printed; Seger only where the English says Seger; the Seger formula (UMF) is never a cone. Never give an SK number for an Orton number or the reverse, nor say they are equal. "One number hotter/cooler" as the style sheet gives it, never higher or lower.',
        'Should, must and may as the style sheet gives them, kept apart (يُنصح بـ, يجب, قد); no emphasis word (دائماً, أبداً, إطلاقاً, حتماً) the English lacks; "must be tested" means the test is done, not passed.',
        'The food-contact text names Directive 84/500/EEC: it has no official Arabic text, so write the EU categories plainly, so that the 3 L still applies only to packaging and storage vessels.',
        "Japanese names in the guides and region notes (the firing guide's) are Hepburn romanization with the English gloss, never Japanese script."
      ],
      review: [
        'Arabic: "at most", "no more than" and "up to" use the law\'s words for at most and never the words for "less than" or "under"; "at least" and "or more" never "more than". A slip here moves a legal limit. Check every one in the food-contact, silica and safety text.',
        'Arabic: the digits 0 to 9 only (never ٠١٢ or ۰۱۲), 1.5 with a point, 5% with the Latin sign; units, formulas and trade names in Latin letters exactly as the English writes them; a number the English writes as a word stays a word; times on the 24-hour clock, never ص or م.',
        'Arabic: all six plural forms in every plural message, each with the noun in the right form (singular, dual, plural, accusative and genitive singular); Modern Standard Arabic, no colloquial words; no masculine or feminine "you" where an impersonal form or a verbal noun would do.',
        'Arabic: SK cones written "SK" as printed; Orton cones named Orton; Seger only where the English says Seger; the Seger formula never a cone; no SK number given for an Orton number or the reverse; "one number hotter/cooler", never higher or lower; specific gravity as the style sheet\'s relative-density word with the English\'s figure.',
        'Arabic: should, must and may kept apart; no emphasis the English lacks; no should turned into must and no may dropped.'
      ],
      backtranslate: [
        'The law\'s words for "at most" (لا يزيد على, بحد أقصى) mean "at most" (the limit itself passes); أقل من means "less than" (it does not). Translate each back exactly as it reads: a limit that moved from one to the other is a difference in meaning.',
        'Words of emphasis and obligation are translated back as strongly as they read: one the English lacks is a difference in meaning. يجب is "must", يُنصح بـ and ينبغي "should", قد with the present "may".',
        'Names of services and bodies stay in Arabic: compare what they refer to.'
      ]
    }
  },
  hi: {
    language: 'Hindi',
    country: 'India',
    region: 'IN',
    shops:
      'lib/regions has no IN region yet (Phase C). Its research (scratch/round6/research/in-pk-bd.md in the main checkout) read three Indian shops, which sell in English: Bhoomi Pottery (in.bhoomi.com: its Artha Pottery raw materials, "Soda Feldspar 1 Kg", "China Clay Kaolin Calcined", Ferro frits, Orton cones), Clay Station (online.claystation.in, Bengaluru: "CS Potash Feldspar (G-325)", "CS China Clay (G)", "CS Whiting (G-200)", Ferro frits, Orton cones) and Sara (sarashop.in, Chennai: its glazes labelled by cone). Read their pages for the names on the bag; then look for Hindi pages of Indian studio potters and courses, the pottery clusters (Khurja, Delhi\'s Kumhar Gram), the Khadi and Village Industries Commission\'s and the Development Commissioner (Handicrafts)\'s Hindi pages on pottery, and CSIR-CGCRI\'s Khurja centre, to see which words Hindi-speaking potters use.',
    termbank:
      "the Commission for Scientific and Technical Terminology (CSTT, cstt.education.gov.in: its glossaries of chemistry, ceramics and glass, mineralogy and chemical engineering, and its definitional dictionaries), the NCERT Hindi chemistry textbooks (रसायन विज्ञान, classes 11 and 12, ncert.nic.in), and the Hindi titles of the Bureau of Indian Standards' standards (as BIS's catalogue gives them)",
    kilns:
      "Indian kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in India, the shops' kiln pages (Bhoomi, Clay Station), and the pottery courses' and KVIC's pages (its electric wheels and kilns for potters); they give the words for kiln parts, controllers and firing steps (bisque firing, glaze firing, oxidation, reduction) as Indian potters say them.",
    law: "Indian law in its Hindi texts (the Gazette of India, egazette.gov.in; India Code, indiacode.nic.in; the Legislative Department's Hindi versions): the Occupational Safety, Health and Working Conditions Code, 2020 (s.88 leaves exposure limits to each state; silicosis is a notifiable disease) and the Factories Act, 1948 it replaced, the Hindi titles of BIS's IS 9473 (filtering half masks: FFP1, FFP2, FFP3) and IS 9806 (toxic materials released from ceramic ware in contact with food), the Hazardous Chemicals rules and the GHS labels in Hindi where any (signal words, hazard statements, safety data sheet: say what you found); the bodies: the Ministry of Health and Family Welfare (स्वास्थ्य और परिवार कल्याण मंत्रालय), AIIMS's National Poisons Information Centre (NPIC, 1800 116 117), 112 (ERSS), the Directorate General Occupational Safety and Health (DGOSH), the Bureau of Indian Standards (भारतीय मानक ब्यूरो), each by its own Hindi name where its pages give one. Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Hindi text: write what Indian official Hindi pages call it, or describe it plainly with the number kept;",
    terms:
      "the term banks and teaching texts of Hindi ({TERMBANK}); IATE has no Hindi. For software conventions (register, buttons, punctuation, nukta, anusvara and chandrabindu, loanword spelling), the Microsoft Hindi style guide, the Central Hindi Directorate's standard spelling (मानक हिंदी वर्तनी), and the Hindi help pages of Google, Apple and Microsoft.",
    notes: {
      glossary: [
        'Follow docs/translations/th.md, vi.md, id.md, tr.md and ja.md as well as fi.md and hr.md: they are the models for a language outside the EU. Terms come first from the shops\' and makers\' names (printed on the bag, in English), then from what Hindi-speaking potters and courses say, then from CSTT and NCERT. Say which source each row rests on, with its link; mark rows with no Hindi source "No source" and rows for a native potter **Native check**.',
        "The owner's choice: the studio potters' English loanwords first, in Devanagari as potters say them (ग्लेज़, फ्रिट and the like), with CSTT's term in brackets where it differs. Give both in each such row, say where the bracketed term appears (at a term's first use in each guide section, as `{{en: …}}` is used, and never in a button or a short label), and give the gender each loanword takes in potters' usage (the verb and का/की/के agree with it).",
        'Register: आप, with its verb forms (-इए, -ें), never तुम or तू; buttons, menus and tabs as Hindi software writes them (from the Microsoft Hindi style guide, Google and Apple: सहेजें, हटाएँ, रद्द करें?), headings as noun phrases. Hindi verbs show the subject\'s gender in many tenses: say how the text avoids guessing the reader\'s (the forms Hindi software uses with आप, or impersonal and passive forms). Give examples of a button, an error, a notice and a guide sentence. Keep "must" (ज़रूरी है, अनिवार्य?), "should" (चाहिए) and "may" (सकता है, as a hedge that must survive) apart, and say that "must be tested" means the test is done, not passed.',
        'Style sheet: name the subsection "EU law" "Law in India" (the Hindi texts of the Acts and BIS standards, and how the English\'s EU names are written); under "Capitalisation" say that Devanagari has none and how Latin words inside Hindi text are written. Add a subsection "Script and spelling" (Devanagari as the Central Hindi Directorate standardises it: the nukta in loanwords (ज़, फ़), anusvara and chandrabindu, the danda । at the end of a sentence, the comma and question mark as in English; Latin units, formulas and trade names kept as the English writes them).',
        "Numbers: the digits 0 to 9 (the international form of Indian numerals, Constitution Art. 343(1)), never Devanagari digits (०१२), which the numbers check does not read. The decimal point (1.5) and the English's figures as it writes them (12,500; 1222 °C ungrouped): the app groups numbers the Indian way (12,34,567.5) when it formats them, so the translations write only the English's figures, never लाख or करोड़ for one. 5% with no space; units as the English's symbols (10 g, 1222 °C); inches and feet as इंच and फ़ुट with the metric figure in brackets as the English gives it. Where the English writes a number as a word (two coats), it stays a word (दो परतें), since a digit would be a figure the English lacks. Dates 14 अक्टूबर 2026 (the month named beside the year), Gregorian, never a Vikram Samvat or Saka year. Times on the 24-hour clock (20:00), never सुबह, दोपहर, शाम or रात with a 12-hour figure (रात 8 बजे), which the check would read as 8.",
        "Plural forms: Hindi has `one` and `other` in CLDR (cardinal), and `one` covers 0 and 1 (and fractions below 1), so the `one` form must read right for 0 as well as 1. Every plural message has both, and `=0` stays where the English has it. Give each with a glaze word and the noun's plural (direct and oblique: सामग्री, सामग्रियाँ, सामग्रियों; परत, परतें), and how a loanword takes the plural (ग्लेज़, फ्रिट).",
        'Postpositions after placeholders: {name}, {region} and {count} take में, का/की/के, को and से after them unchanged, but का/की/के agree with the noun that follows; say how to build a sentence around each so it reads with any value ({region} में, रेसिपी {name}).',
        'Cones: Orton cones are named Orton wherever the English says Orton (the trade name in Latin letters, beside the potters\' word for a cone: कोन?); SK cones are SK with the number as printed; Seger only where the English says Seger (the firing guide\'s older European cones), and the Seger formula (the unity molecular formula, UMF) never names a cone. Never give an SK number for an Orton number or the reverse, nor any equivalence. Give the wording for "one number hotter/cooler", never higher or lower.',
        'Specific gravity is the relative-density word with the English\'s figure (a ratio without units), never density (घनत्व) in g/cm³ or a litre weight: say which of विशिष्ट गुरुत्व, आपेक्षिक घनत्व and the potters\' "SG" the sources use and which the app uses (`guides.density.sg`, with the figure after it). Baumé as the sources write it (°Bé).',
        'Law terms, with the English they translate: "at most", "no more than" and "up to" (अधिकतम, से अधिक नहीं?) never "less than" or "under" (से कम); "at least" (कम से कम) never "more than" (से अधिक); confirm each from the Hindi texts of the Acts and standards, and keep them apart. Respirable dust, crystalline silica and silicosis (सिलिकोसिस) in the words those texts use.',
        "Poison line: AIIMS's National Poisons Information Centre (1800 116 117, 24 hours, toll free) is verified (the region research): give its Hindi name from AIIMS's pages, and the words for a poison line.",
        'Two-step sign-in: add the table "2.10 Signing in" after the last one, with the words Google, Apple and Microsoft use on their own Hindi help pages (link each): two-step sign-in, authenticator app, setup key, QR code, passkey, recovery code, the code from the app, security key, sign in, sign out, account, password, trusted device. The English writes "two-step" as a word, so a digit 2 is a figure the English lacks.',
        "Pitfalls to settle: glaze vs enamel (मीनाकारी), varnish and paint; frit vs flux; kiln (भट्ठी, भट्टी, किल्न) vs oven; bisque firing vs raw (unfired) ware (कच्चा); earthenware, terracotta, stoneware and porcelain (चीनी मिट्टी may mean porcelain or china clay: keep them apart); the material vs the oxide (silica vs silicon vs silicone); whiting (calcium carbonate) vs lime (चूना) and chalk (खड़िया); boron vs borax (सुहागा) vs boric acid; soda and potash as oxides vs soda ash and potassium carbonate; a respirator vs a ventilator vs ventilation; the app's guides vs a kiln's manual: two different words.",
        'No rule may ask for figures the English lacks: no Devanagari digits, no लाख or करोड़, no Vikram Samvat or Saka years, no added SK or Orton equivalents, no converted units, no IS numbers where the English has none. The numbers check rejects every one.'
      ],
      translate: [
        "Style sheet and glossary: docs/translations/hi.md. Every term as it gives it; where a row says Native check, use the row's choice and list the sentence in your flags for the reviewer.",
        "आप and its verb forms; the potters' loanwords first, with CSTT's term in brackets only where the style sheet says; the reader's gender never guessed, as the style sheet says.",
        'A sentence ends with the Latin full stop "." (no space before it), never the danda "।": the owner\'s choice.',
        "Numbers: the digits 0 to 9 only, never Devanagari digits (०१२), लाख or करोड़; 1.5 with a point and the English's figures as it writes them; 5% and units as the English writes them (10 g, 1222 °C). A number the English writes as a word stays a word (दो परतें), since a digit would be a figure the English lacks. Dates 14 अक्टूबर 2026; times on the 24-hour clock (20:00), never सुबह, शाम or रात with a 12-hour figure.",
        'Plural forms: `one` and `other` in every plural message, `one` reading right for 0 as well as 1; keep `=0` where the English has it.',
        'Cones: Orton cones are Orton wherever the English says Orton; SK cones are SK with the number as printed; Seger only where the English says Seger; the Seger formula (UMF) is never a cone. Never give an SK number for an Orton number or the reverse, nor say they are equal. "One number hotter/cooler" as the style sheet gives it, never higher or lower.',
        'Should, must and may as the style sheet gives them, kept apart (चाहिए, ज़रूरी, सकता है); no emphasis word (हमेशा, कभी नहीं, बिल्कुल, ज़रूर) the English lacks; "must be tested" means the test is done, not passed.',
        'The food-contact text names Directive 84/500/EEC: it has no official Hindi text, so write the EU categories plainly, so that the 3 L still applies only to packaging and storage vessels.',
        "Japanese names in the guides and region notes (the firing guide's) are Hepburn romanization with the English gloss, never Japanese script."
      ],
      review: [
        'Hindi: "at most", "no more than" and "up to" use the law\'s words for at most (अधिकतम, से अधिक नहीं) and never "less than" or "under" (से कम); "at least" (कम से कम) never "more than". A slip here moves a legal limit. Check every one in the food-contact, silica and safety text.',
        'Hindi: the digits 0 to 9 only, never Devanagari digits, लाख or करोड़; units and figures as the English writes them; a number the English writes as a word stays a word; times on the 24-hour clock; `one` and `other` in every plural message, `one` reading right for 0.',
        "Hindi: आप throughout; the potters' loanwords and CSTT's bracketed terms as the style sheet gives them; no guess at the reader's gender; SK cones written \"SK\" as printed, Orton cones named Orton, no SK number given for an Orton number or the reverse; specific gravity as the style sheet's relative-density word with the English's figure.",
        'Hindi: should, must and may kept apart; no emphasis the English lacks; no should turned into must and no may dropped.',
        'Hindi: every sentence ends with the Latin full stop ".", never the danda "।" (the owner\'s choice).'
      ],
      backtranslate: [
        'अधिकतम and से अधिक नहीं mean "at most" (the limit itself passes); से कम means "less than" (it does not). Translate each back exactly as it reads: a limit that moved from one to the other is a difference in meaning.',
        'Words of emphasis and obligation are translated back as strongly as they read: one the English lacks is a difference in meaning. ज़रूरी and अनिवार्य are "must", चाहिए "should", सकता है "may".',
        'Names of services and bodies stay in Hindi: compare what they refer to.'
      ]
    }
  },
  // The subcontinent's next two (README.md, "Indian subcontinent, Phase D: Urdu and Bengali"), each
  // with the standard notice and the owner's decisions of 2026-10-21: Hindi's model (the potters'
  // loanwords first) but for three words, the kiln, firing and the cone, which take the language's own
  // word, since the loanword collides (کون and কোন are "who" and "which", فائرنگ and ফায়ারিং gunfire).
  // Urdu is Pakistan's, right to left in Nastaliq, ending sentences with ۔ and showing 0 to 9; Bengali is
  // Bangladesh's (West Bengal reads it), ending sentences with the danda । and shown in Bengali digits.
  // Their glossaries are written: docs/translations/ur.md and bn.md.
  ur: {
    language: 'Urdu',
    country: 'Pakistan',
    region: 'PK',
    shops:
      "lib/regions has no PK region yet (Phase C), and its research (scratch/round6/research/in-pk-bd.md in the main checkout) found no Pakistani shop whose own site shows raw glaze materials; Pakistanis search for glazes in English (\"ceramic glaze price in pakistan\"), and the Trade Development Authority's pottery brochure (tdap.gov.pk) names kaolin, china clay, feldspar and quartz in English. Read the Indian shops the Hindi entry names (Bhoomi, Clay Station) for the names on the bag, and look for Pakistani pottery courses (the National College of Arts, Lahore; Multan's and Hala's potters) and Urdu articles on pottery (Dunya, Express, Jang) for the words potters use.",
    termbank:
      "the Urdu Dictionary Board's Urdu Lughat (udb.gov.pk), the National Language Promotion Department's English-Urdu dictionaries and term lists (nlpd.gov.pk), Urdu Wikipedia's chemistry glossary (فرہنگ اصطلاحات کیمیا), the Punjab and Sindh textbook boards' Urdu-medium chemistry, and Platts' dictionary (DSAL)",
    kilns:
      "kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in Pakistan, and the Urdu press on potters (Dunya, Express, Geo): they give the words for kiln parts and firing steps (بھٹی, آوا, پکائی, کچے برتن).",
    law: "Pakistani law in Urdu where any (the Factories Act 1934, Sindh's Occupational Safety and Health Act 2017 and Punjab's of 2019, PSQCA's standards); none was found by the terminology pass, so the safety text is plain Urdu, with the codes kept; the bodies: Rescue 1122 (each province's), 15 (police, Punjab), the Ministry of National Health Services, Regulations and Coordination (by its English name, with an Urdu gloss once). Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Urdu text: describe it plainly with the number kept;",
    terms:
      "the term banks and teaching texts of Urdu ({TERMBANK}); IATE has no Urdu. For software conventions (register, buttons, punctuation, Urdu letters, right-to-left text with Latin words and figures inside it, digits), the Microsoft Urdu style guide, Mozilla's Urdu style guide and Google's Urdu help pages.",
    notes: {
      glossary: [
        "The style sheet and glossary are written (docs/translations/ur.md, 2026-10-21, with the owner's decisions): bring it up to date rather than starting again, keep its sources and its Native check rows, and say which source each new row rests on."
      ],
      translate: [
        "Style sheet and glossary: docs/translations/ur.md. Every term as it gives it; where a row says Native check, use the row's choice and list the sentence in your flags for the reviewer.",
        "آپ and the polite -یں imperative (محفوظ کریں, کھولیں); the potters' loanwords first (گلیز, فرٹ, بسکٹ) as the style sheet gives them; the reader's gender never guessed (the -یں imperative and the passive).",
        'The owner\'s three exceptions to the loanwords: the kiln is بھٹی (never کلن), firing پکائی / پکانا (never فائرنگ, which is gunfire), the cone مخروط (never کون, which is "who"), with "(Orton cone)" in Latin letters after مخروط at its first use in each part, as the style sheet says.',
        'A sentence ends with the Urdu full stop ۔ (U+06D4), never the Latin "."; the Urdu comma ، semicolon ؛ and question mark ؟. The check refuses a Latin "." at the end of an Urdu sentence.',
        'Urdu letters, not Arabic ones: ی ک ہ ھ ے (U+06CC, U+06A9, U+06C1, U+06BE, U+06D2), never ي ى ك ه (U+064A, U+0649, U+0643, U+0647), which the check refuses; no tatweel (U+0640) and no direction marks (the app sets the direction).',
        "Numbers: the digits 0 to 9 only, never Urdu (۰۱۲) or Arabic-Indic (٠١٢) digits; 1.5 with a point and the English's figures as it writes them, never ٫ ٬ or ٪; units in Latin letters as the English writes them (10 g, 1222 °C). A number the English writes as a word stays a word (دو تہیں), since a digit would be a figure the English lacks. Dates 14 اکتوبر 2026; times on the 24-hour clock (20:00), never صبح, شام or رات with a 12-hour figure.",
        'Plural forms: `one` and `other` in every plural message (`one` is exactly 1), the noun in its plural after any number but 1; keep `=0` where the English has it.',
        'Cones: Orton cones are Orton wherever the English says Orton; SK cones are SK with the number as printed; Seger only where the English says Seger; سیگر فارمولا (UMF) is never a cone. Never give an SK number for an Orton number or the reverse, nor say they are equal. "One number hotter/cooler" as ایک نمبر زیادہ گرم / کم گرم, never اونچا or نیچا.',
        'Should, must and may as the style sheet gives them, kept apart (چاہیے, ضروری ہے, سکتا ہے); no emphasis word (ہمیشہ, بالکل, ضرور, کبھی نہیں) the English lacks; "must be tested" means the test is done, not passed.',
        'The food-contact text names Directive 84/500/EEC: it has no official Urdu text, so write the EU categories plainly, so that the 3 L still applies only to packaging and storage vessels.',
        "Japanese names in the guides and region notes (the firing guide's) are Hepburn romanization with the English gloss, never Japanese script."
      ],
      review: [
        'Urdu: "at most", "no more than" and "up to" are زیادہ سے زیادہ / سے زیادہ نہیں, never سے کم ("less than", "under"); "at least" کم از کم, never سے زیادہ. A slip here moves a legal limit. Check every one in the food-contact, silica and safety text.',
        'Urdu: every sentence ends with ۔, never the Latin "."; Urdu letters (ی ک ہ), never the Arabic ي ى ك ه; the digits 0 to 9 only; units and figures as the English writes them; times on the 24-hour clock; `one` and `other` in every plural message.',
        'Urdu: the kiln بھٹی, firing پکائی, the cone مخروط with "(Orton cone)" at its first use (the owner\'s decisions), never کلن, فائرنگ or کون; SK cones written "SK" as printed, Orton cones named Orton, no SK number given for an Orton number or the reverse; specific gravity کثافت اضافی with the English\'s figure, never کثافت alone.',
        "Urdu: آپ and the -یں imperative; no guess at the reader's gender; should, must and may kept apart; no emphasis the English lacks; no should turned into must and no may dropped."
      ],
      backtranslate: [
        'زیادہ سے زیادہ and سے زیادہ نہیں mean "at most" (the limit itself passes); سے کم means "less than" (it does not). Translate each back exactly as it reads: a limit that moved from one to the other is a difference in meaning.',
        'Words of emphasis and obligation are translated back as strongly as they read: one the English lacks is a difference in meaning. ضروری ہے and لازم ہے are "must", چاہیے "should", سکتا ہے "may".',
        'Names of services and bodies (Rescue 1122) stay as written: compare what they refer to.'
      ]
    }
  },
  bn: {
    language: 'Bengali',
    country: 'Bangladesh (West Bengal reads the same page)',
    region: 'BD',
    shops:
      "lib/regions has no BD region yet (Phase C), and its research (scratch/round6/research/in-pk-bd.md in the main checkout) found no Bangladeshi shop whose own site shows raw glaze materials; Bangladeshis search for glazes in English (\"ceramic glaze price in bangladesh\"), and the University of Dhaka's Department of Ceramic teaches in English. Read the Indian shops the Hindi entry names (Bhoomi, Clay Station) for the names on the bag, and Banglapedia's ceramics pages and the Bangladeshi ceramics makers (Shinepukur, Monno) for the industry's Bengali words.",
    termbank:
      "Bangla Academy's dictionaries and its scientific term lists (পরিভাষা), the Bangladesh NCTB school textbooks (chemistry, classes 9 to 12) and BTEB's glass and ceramics diploma books, Banglapedia, and the Bengali Wikipedia's ceramics and chemistry articles",
    kilns:
      "kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in Bangladesh and India, and the Bengali Wikipedia's pottery articles: they give the words for kiln parts and firing steps (চুল্লি, পোড়ানো, বিস্ক, গ্লেজ পোড়ানো).",
    law: "Bangladeshi law in its Bengali text (bdlaws.minlaw.gov.bd: the Bangladesh Labour Act 2006 and the Labour Rules 2015, on dust, masks and workplace health), BSTI's Bengali standards, and the GHS in Bengali (the Bengali Wikipedia's list of hazard statements is not an official text); the bodies: 999 (জরুরি সেবা), DGHS's health line 16263, the Ministry of Health and Family Welfare (স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়), DIFE (কলকারখানা ও প্রতিষ্ঠান পরিদর্শন অধিদপ্তর). Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Bengali text: describe it plainly with the number kept;",
    terms:
      "the term banks and teaching texts of Bengali ({TERMBANK}); IATE has no Bengali. For software conventions (register, buttons, punctuation, the danda, Bangla Academy's spelling), the Microsoft Bangla style guides (Bangladesh and India), Mozilla's bn-BD style guide and Google's Bengali help pages.",
    notes: {
      glossary: [
        "The style sheet and glossary are written (docs/translations/bn.md, 2026-10-21, with the owner's decisions): bring it up to date rather than starting again, keep its sources and its Native check rows, and say which source each new row rests on."
      ],
      translate: [
        "Style sheet and glossary: docs/translations/bn.md. Every term as it gives it; where a row says Native check, use the row's choice and list the sentence in your flags for the reviewer.",
        "আপনি and its verb forms (করুন, দেখুন), standard colloquial Bengali (চলিত ভাষা), never সাধু ভাষা; the potters' loanwords first (গ্লেজ, ফ্রিট, বিস্ক) as the style sheet gives them; Bangla Academy's spelling; পানি for water.",
        'The owner\'s three exceptions to the loanwords: the kiln is চুল্লি, with "(কিলন)" after it once, at its first use in each part; firing is পোড়ানো (never ফায়ারিং, which is gunfire); the cone is শঙ্কু (never কোন, which is "which"), with "(Orton cone)" in Latin letters after it at its first use in each part, as the style sheet says.',
        'A sentence ends with the danda । (U+0964), never the Latin "." and never ৷ (U+09F7, a look-alike): the owner\'s choice. The check refuses both. Text in Unicode\'s composed form (NFC), as the style sheet says.',
        "Numbers: the digits 0 to 9 only, never Bengali digits (০১২), লাখ or কোটি: the app shows every figure in Bengali digits itself unless the reader chose 0 to 9. 1.5 with a point and the English's figures as it writes them; 5% and units as the English writes them (10 g, 1222 °C). A number the English writes as a word stays a word (দুটি স্তর), since a digit would be a figure the English lacks. Dates 14 অক্টোবর 2026; times on the 24-hour clock (20:00), never সকাল, বিকাল or রাত with a 12-hour figure.",
        'Plural forms: `one` and `other` in every plural message, `one` reading right for 0 as well as 1 (#টি রেসিপি); keep `=0` where the English has it.',
        'Cones: Orton cones are Orton wherever the English says Orton; SK cones are SK with the number as printed; Seger only where the English says Seger; সেগার সূত্র (UMF) is never a cone. Never give an SK number for an Orton number or the reverse, nor say they are equal. "One number hotter/cooler" as এক নম্বর বেশি গরম / কম গরম, never উঁচু or নিচু.',
        'Should, must and may as the style sheet gives them, kept apart (উচিত, অবশ্যই … করতে হবে, পারে); no emphasis word (সবসময়, অবশ্যই, একদম, কখনো না) the English lacks; "must be tested" means the test is done, not passed. H301 is "গিলে ফেললে বিষাক্ত", with no "may".',
        'The food-contact text names Directive 84/500/EEC: it has no official Bengali text, so write the EU categories plainly, so that the 3 L still applies only to packaging and storage vessels.',
        "Japanese names in the guides and region notes (the firing guide's) are Hepburn romanization with the English gloss, never Japanese script."
      ],
      review: [
        'Bengali: "at most", "no more than" and "up to" are সর্বোচ্চ / এর বেশি নয়, never এর কম ("less than", "under"); "at least" কমপক্ষে, never এর বেশি. A slip here moves a legal limit. Check every one in the food-contact, silica and safety text.',
        'Bengali: every sentence ends with the danda । (U+0964), never "." or ৷ (U+09F7); the digits 0 to 9 only in the files (the app shows Bengali digits); units and figures as the English writes them; times on the 24-hour clock; `one` and `other` in every plural message, `one` reading right for 0.',
        'Bengali: the kiln চুল্লি with "(কিলন)" once, firing পোড়ানো, the cone শঙ্কু with "(Orton cone)" at its first use (the owner\'s decisions), never ফায়ারিং or কোন; SK cones written "SK" as printed, Orton cones named Orton, no SK number given for an Orton number or the reverse; specific gravity আপেক্ষিক গুরুত্ব with the English\'s figure, never ঘনত্ব.',
        'Bengali: আপনি and চলিত ভাষা; should, must and may kept apart; no emphasis the English lacks; no should turned into must and no may dropped; H301 stronger than H302 (no "may" in H301).'
      ],
      backtranslate: [
        'সর্বোচ্চ and এর বেশি নয় mean "at most" (the limit itself passes); এর কম means "less than" (it does not). Translate each back exactly as it reads: a limit that moved from one to the other is a difference in meaning.',
        'Words of emphasis and obligation are translated back as strongly as they read: one the English lacks is a difference in meaning. অবশ্যই … করতে হবে and বাধ্যতামূলক are "must", উচিত "should", পারে "may".',
        'Names of services and bodies (999, DGHS, DIFE) stay in Bengali as written: compare what they refer to.'
      ]
    }
  },
  // India's regional languages (wave I1: Tamil, Marathi, Kannada; scratch/round8/in-langs/plan.md), modelled on
  // Hindi's and written by indianNotes above. Each is for India's region (IN), fired by Orton cones; the later
  // waves (Telugu, Malayalam, Gujarati, Punjabi, Odia; then Nepali and Sinhala, which wait for their regions)
  // are one entry each, with the same notes.
  ta: {
    language: 'Tamil',
    country: 'India (Tamil Nadu and Puducherry)',
    region: 'IN',
    shops:
      "lib/regions lists Indian shops that sell in English (Bhoomi Pottery, Clay Station in Bengaluru, Sara in Chennai, whose glazes are labelled by cone): read their pages for the names on the bag; then look for Tamil pages of the studios of Puducherry, Auroville and Chennai, Tamil Nadu's terracotta potters and Tamil-medium craft courses, to see which words Tamil-speaking potters use. Sri Lankan Tamil vocabulary differs: the pages are written for India.",
    termbank:
      "the Tamil Nadu Textbook and Educational Services Corporation's Tamil-medium chemistry and physics texts, the state's Sorkuvai term corpus, the Tamil Virtual Academy's glossaries (tamilvu.org), the Commission for Scientific and Technical Terminology (CSTT, cstt.education.gov.in) and the Tamil Wikipedia",
    kilns:
      "Indian kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in India, the shops' kiln pages, and Tamil pottery courses' pages; they give the words for kiln parts, controllers and firing steps (bisque firing, glaze firing, oxidation, reduction) as Tamil-speaking potters say them.",
    law: "Indian law in its Tamil texts (the Gazette of India, India Code, and the Official Languages Wing's Tamil versions of Union Acts where they exist): the Occupational Safety, Health and Working Conditions Code, 2020 (s.88 leaves exposure limits to each state) and the Factories Act, 1948 it replaced, the Tamil Nadu Factories Rules in Tamil where published (silica limits are set by the state), the Tamil titles of BIS's IS 9473 (filtering half masks) and IS 9806 (ceramic ware in contact with food), the GHS labels in Tamil where any; the bodies: the Ministry of Health and Family Welfare, AIIMS's National Poisons Information Centre (1800 116 117), 112 (ERSS), the Directorate General Factory Advice Service and Labour Institutes (DGFASLI), the Bureau of Indian Standards, each by its own Tamil name where its pages give one. Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Tamil text: write what Indian official Tamil pages call it, or describe it plainly with the number kept;",
    terms:
      'the term banks and teaching texts of Tamil ({TERMBANK}); IATE has no Tamil. For software conventions (register, buttons, punctuation, loanword spelling, Grantha letters), the Microsoft Tamil style guide and the Tamil help pages of Google, Apple and Microsoft.',
    notes: indianNotes({
      language: 'Tamil',
      code: 'ta',
      script: 'Tamil',
      board: "the Tamil Nadu textbooks' Tamil, the Sorkuvai corpus and the Tamil Virtual Academy",
      loanwords:
        "in Tamil letters as potters say them (கிளேஸ், ஃப்ரிட், கில்ன், பிஸ்க் and the like), with the textbook's pure-Tamil term in brackets where it differs (Tamil textbooks coin pure-Tamil words that studio potters do not use). The Grantha letters ஜ ஷ ஸ ஹ க்ஷ in loanwords: say which the sources write",
      register:
        'நீங்கள் with its verb forms, never நீ; buttons, menus and tabs as Tamil software writes them (from the Microsoft Tamil style guide, Google and Apple), headings as noun phrases',
      spelling:
        'Tamil letters as the Tamil Nadu government standard writes them, the pulli (்) and the vowel signs before, above and below a letter; Latin units, formulas and trade names kept as the English writes them; the full stop "." and the comma, question mark and colon as in English',
      digits: 'Tamil digits (௧௨௩)',
      lakh: 'இலட்சம் or கோடி',
      twelve: 'காலை, மாலை or இரவு with a 12-hour figure (இரவு 8 மணிக்கு)',
      calendars: 'Tamil-calendar or Saka year',
      plural:
        '`one` and `other` in CLDR; 0 is `other` (unlike Hindi, Kannada and Gujarati), so the `one` form is only for 1',
      suffix:
        'Tamil joins case endings to the word (-இல், -ஐ, -இன், -க்கு) and a placeholder takes none: say how to build a sentence around {name}, {region} and {count} so it reads with any value (a label form, or a word set apart)',
      law: 'அதிகபட்சம் and மிகாமல்? for "at most"; குறைவாக? for "less than"; குறைந்தபட்சம்? for "at least"',
      sounds: 'அதிகபட்சம், மிகாமல், குறைந்தபட்சம்'
    })
  },
  mr: {
    language: 'Marathi',
    country: 'India (Maharashtra)',
    region: 'IN',
    shops:
      "lib/regions lists Indian shops that sell in English (Bhoomi Pottery, Clay Station in Bengaluru, Sara in Chennai): read their pages for the names on the bag; then look for Marathi pages of the studios and classes of Mumbai and Pune (The Pottery Lab, Mumbai), Sir J.J. School of Art's ceramics department and Maharashtra's pottery villages and craft bodies, to see which words Marathi-speaking potters use.",
    termbank:
      "Maharashtra's Balbharati textbooks (ebalbharati.in: the Marathi-medium chemistry and physics), the Commission for Scientific and Technical Terminology (CSTT, cstt.education.gov.in), the Maharashtra Rajya Marathi Vishwakosh Nirmiti Mandal's glossaries, and the Marathi Wikipedia",
    kilns:
      "Indian kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in India, the shops' kiln pages, and the Marathi pottery courses' pages; they give the words for kiln parts, controllers and firing steps (bisque firing, glaze firing, oxidation, reduction) as Marathi-speaking potters say them.",
    law: "Indian law in its Marathi texts (the Gazette of India, India Code, the Official Languages Wing's Marathi versions of Union Acts where they exist, and Maharashtra's own Marathi texts): the Occupational Safety, Health and Working Conditions Code, 2020 (s.88 leaves exposure limits to each state) and the Factories Act, 1948 it replaced, the Maharashtra Factories Rules in Marathi where published (silica limits are set by the state), the Marathi titles of BIS's IS 9473 (filtering half masks) and IS 9806 (ceramic ware in contact with food), the GHS labels in Marathi where any; the bodies: the Ministry of Health and Family Welfare, AIIMS's National Poisons Information Centre (1800 116 117), 112 (ERSS), DGFASLI, the Bureau of Indian Standards, each by its own Marathi name where its pages give one. Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Marathi text: write what Indian official Marathi pages call it, or describe it plainly with the number kept;",
    terms:
      'the term banks and teaching texts of Marathi ({TERMBANK}); IATE has no Marathi. For software conventions (register, buttons, punctuation, loanword spelling), the Microsoft Marathi style guide and the Marathi help pages of Google, Apple and Microsoft. Marathi shares Devanagari with Hindi but not its words: its terms are never copied from docs/translations/hi.md (many Hindi and Marathi words look alike and differ in meaning).',
    notes: indianNotes({
      language: 'Marathi',
      code: 'mr',
      script: 'Devanagari',
      board: "Balbharati's Marathi-medium textbooks and the Marathi Vishwakosh's glossaries",
      loanwords:
        'in Devanagari as Marathi-speaking potters say them (ग्लेझ, फ्रिट, किल्न, बिस्क and the like), with the Marathi technical term in brackets where it differs. Never copy a term from hi.md: say where the Marathi differs (Hindi ग्लेज़ is Marathi ग्लेझ: Marathi writes झ where Hindi has the nukta ज़)',
      register:
        'तुम्ही or आपण? (the Microsoft Marathi style guide settles which Marathi software uses with the reader), with its verb forms, never तू; buttons, menus and tabs as Marathi software writes them (जतन करा, मुद्रित करा?), headings as noun phrases',
      spelling:
        'Devanagari as Marathi writes it (the page is lang="mr", so fonts draw Marathi\'s own forms of ल and श): the anusvara and the chandrabindu as Marathi uses them, the nukta rarely, never Hindi spellings; Latin units, formulas and trade names kept as the English writes them; the Latin full stop "." (Marathi does not use the danda) and the comma, question mark and colon as in English',
      digits:
        'Devanagari digits (०१२; the app shows Marathi readers Devanagari digits by default when it formats a number, but a translation writes 0 to 9)',
      lakh: 'लाख or कोटी',
      twelve: 'सकाळी, दुपारी, संध्याकाळी or रात्री with a 12-hour figure (रात्री 8 वाजता)',
      calendars: 'Shaka or Marathi-calendar year',
      plural: '`one` and `other` in CLDR; 0 is `other` (unlike Hindi), so the `one` form is only for 1',
      suffix:
        'Marathi joins postpositions and case endings to the word (-मध्ये, -चा/ची/चे, -ला, -ने) and the possessive agrees with the noun that follows: say how to build a sentence around {name}, {region} and {count} so it reads with any value',
      law: 'जास्तीत जास्त and पेक्षा जास्त नाही? for "at most"; पेक्षा कमी for "less than"; किमान? for "at least"',
      sounds: 'जास्तीत जास्त, किमान, पेक्षा कमी'
    })
  },
  kn: {
    language: 'Kannada',
    country: 'India (Karnataka)',
    region: 'IN',
    shops:
      'lib/regions lists Indian shops that sell in English, one of them in Bengaluru (Clay Station: "CS Potash Feldspar (G-325)", "CS Whiting (G-200)", Orton cones): read its pages and Bhoomi Pottery\'s for the names on the bag; then look for Kannada pages of Bengaluru\'s studios, the old Kumbarapete potters\' quarter and Karnataka\'s craft bodies, to see which words Kannada-speaking potters use.',
    termbank:
      "the Karnataka Textbook Society's Kannada-medium science textbooks, the Kannada Development Authority's glossaries, the Commission for Scientific and Technical Terminology (CSTT, cstt.education.gov.in) and the Kannada Wikipedia",
    kilns:
      "Indian kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in India, the shops' kiln pages (Clay Station's Skutt kilns), and Kannada pottery courses' pages; they give the words for kiln parts, controllers and firing steps (bisque firing, glaze firing, oxidation, reduction) as Kannada-speaking potters say them.",
    law: "Indian law in its Kannada texts (the Gazette of India, India Code, the Official Languages Wing's Kannada versions of Union Acts where they exist, and Karnataka's own Kannada texts): the Occupational Safety, Health and Working Conditions Code, 2020 (s.88 leaves exposure limits to each state) and the Factories Act, 1948 it replaced, the Karnataka Factories Rules in Kannada where published (silica limits are set by the state), the Kannada titles of BIS's IS 9473 (filtering half masks) and IS 9806 (ceramic ware in contact with food), the GHS labels in Kannada where any; the bodies: the Ministry of Health and Family Welfare, AIIMS's National Poisons Information Centre (1800 116 117), 112 (ERSS), DGFASLI, the Bureau of Indian Standards, each by its own Kannada name where its pages give one. Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Kannada text: write what Indian official Kannada pages call it, or describe it plainly with the number kept;",
    terms:
      'the term banks and teaching texts of Kannada ({TERMBANK}); IATE has no Kannada. For software conventions (register, buttons, punctuation, loanword spelling), the Microsoft Kannada style guide and the Kannada help pages of Google, Apple and Microsoft.',
    notes: indianNotes({
      language: 'Kannada',
      code: 'kn',
      script: 'Kannada',
      board: "the Karnataka Textbook Society's Kannada-medium texts and the Kannada Development Authority's glossaries",
      loanwords:
        'in Kannada letters as potters say them (ಗ್ಲೇಜ್, ಫ್ರಿಟ್, ಕಿಲ್ನ್, ಬಿಸ್ಕ್ and the like), with the Kannada technical term in brackets where it differs',
      register:
        'ನೀವು with its verb forms, never ನೀನು; buttons, menus and tabs as Kannada software writes them (from the Microsoft Kannada style guide, Google and Apple), headings as noun phrases',
      spelling:
        'Kannada letters as the Karnataka standard writes them, with the virama (್) and the stacked conjuncts; no ZWJ or ZWNJ; Latin units, formulas and trade names kept as the English writes them; the Latin full stop "." and the comma, question mark and colon as in English',
      digits: 'Kannada digits (೧೨೩)',
      lakh: 'ಲಕ್ಷ or ಕೋಟಿ',
      twelve: 'ಬೆಳಿಗ್ಗೆ, ಮಧ್ಯಾಹ್ನ, ಸಂಜೆ or ರಾತ್ರಿ with a 12-hour figure (ರಾತ್ರಿ 8 ಗಂಟೆಗೆ)',
      calendars: 'Shaka or Kannada-calendar year',
      plural:
        '`one` and `other` in CLDR, and **`one` covers 0 as well as 1** (like Hindi), so the `one` form must read right for 0 and keeps `#`. Where the English `one` has no `#` ("this passkey", "it"), give an `=1` form for exactly one and a `one` form with `#` (the check asks for it). CLDR formats Kannada numbers with Western grouping (1,234,567); the translations write only the English\'s figures',
      suffix:
        'Kannada joins case endings to the word (-ನಲ್ಲಿ, -ಅನ್ನು, -ಗೆ, -ನ) and a placeholder takes none: say how to build a sentence around {name}, {region} and {count} so it reads with any value (a label form, or a word set apart)',
      law: 'ಗರಿಷ್ಠ and ಮೀರಬಾರದು? for "at most"; ಕಡಿಮೆ? for "less than"; ಕನಿಷ್ಠ? for "at least"',
      sounds: 'ಗರಿಷ್ಠ, ಮೀರಬಾರದು, ಕನಿಷ್ಠ'
    })
  },
  // Wave I2: Telugu, Gujarati, Malayalam (round 9; scratch/round8/in-langs/plan.md). The lessons of wave I1 are
  // in each one's glossary lines: soluble is not melting, "turn off" is not "choose", can and may as possibility.
  te: {
    language: 'Telugu',
    country: 'India (Andhra Pradesh and Telangana)',
    region: 'IN',
    shops:
      "lib/regions lists Indian shops that sell in English (Bhoomi Pottery, Clay Station in Bengaluru, Sara in Chennai): read their pages for the names on the bag; then look for Telugu pages of Hyderabad's studios, the Slow Pottery courses in Andhra Pradesh, and the two states' potters' and craft bodies, to see which words Telugu-speaking potters use.",
    termbank:
      "the Telangana and Andhra Pradesh SCERT Telugu-medium chemistry and physics textbooks, the Telugu Akademi's glossaries, the Commission for Scientific and Technical Terminology (CSTT, cstt.education.gov.in) and the Telugu Wikipedia",
    kilns:
      "Indian kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in India, the shops' kiln pages, and Telugu pottery courses' pages; they give the words for kiln parts, controllers and firing steps (bisque firing, glaze firing, oxidation, reduction) as Telugu-speaking potters say them.",
    law: "Indian law in its Telugu texts (the Gazette of India, India Code, the Official Languages Wing's Telugu versions of Union Acts where they exist, and the two states' own Telugu texts): the Occupational Safety, Health and Working Conditions Code, 2020 (s.88 leaves exposure limits to each state) and the Factories Act, 1948 it replaced, the Andhra Pradesh and Telangana Factories Rules in Telugu where published (silica limits are set by the state; lib/regions shows Andhra Pradesh's as secondary), the Telugu titles of BIS's IS 9473 (filtering half masks) and IS 9806 (ceramic ware in contact with food), the GHS labels in Telugu where any; the bodies: the Ministry of Health and Family Welfare, AIIMS's National Poisons Information Centre (1800 116 117), 112 (ERSS), DGFASLI, the Bureau of Indian Standards, each by its own Telugu name where its pages give one. Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Telugu text: write what Indian official Telugu pages call it, or describe it plainly with the number kept;",
    terms:
      'the term banks and teaching texts of Telugu ({TERMBANK}); IATE has no Telugu. For software conventions (register, buttons, punctuation, loanword spelling), the Microsoft Telugu style guide and the Telugu help pages of Google, Apple and Microsoft.',
    notes: indianNotes({
      language: 'Telugu',
      code: 'te',
      script: 'Telugu',
      board: "the Telugu states' SCERT textbooks and the Telugu Akademi's glossaries",
      loanwords:
        'in Telugu letters as potters say them (గ్లేజ్, ఫ్రిట్, కిల్న్, బిస్క్ and the like), with the Telugu technical term in brackets where it differs. Keep "soluble" (కరిగే / ద్రావణీయ?) apart from "melting" (కరగడం?): say which word means dissolving in water and which melting in the kiln, since a lead frit\'s low solubility must never read as a low melting point; and give "turn off" a verb that cannot read as "choose"',
      register:
        'మీరు with its verb forms, never నువ్వు; buttons, menus and tabs as Telugu software writes them (from the Microsoft Telugu style guide, Google and Apple), headings as noun phrases',
      spelling:
        'Telugu letters as the Andhra Pradesh and Telangana standard writes them, with the virama (్) and the stacked below-base consonants; no ZWJ or ZWNJ; Latin units, formulas and trade names kept as the English writes them; the Latin full stop "." and the comma, question mark and colon as in English',
      digits: 'Telugu digits (౧౨౩)',
      lakh: 'లక్ష or కోటి',
      twelve: 'ఉదయం, మధ్యాహ్నం, సాయంత్రం or రాత్రి with a 12-hour figure (రాత్రి 8 గంటలకు)',
      calendars: 'Shaka or Telugu-calendar year',
      plural: '`one` and `other` in CLDR; 0 is `other` (unlike Hindi and Kannada), so the `one` form is only for 1',
      suffix:
        'Telugu joins case endings to the word (-లో, -ను, -కు, -యొక్క) and a placeholder takes none: say how to build a sentence around {name}, {region} and {count} so it reads with any value (a label form, or a word set apart)',
      law: 'గరిష్ఠంగా and మించకుండా? for "at most"; కంటే తక్కువ? for "less than"; కనీసం? for "at least"',
      sounds: 'గరిష్ఠంగా, మించకుండా, కనీసం'
    })
  },
  gu: {
    language: 'Gujarati',
    country: 'India (Gujarat)',
    region: 'IN',
    shops:
      "lib/regions lists Indian shops that sell in English (Bhoomi Pottery, Clay Station, Sara): read their pages for the names on the bag. Gujarat has India's ceramic industry (Morbi's tile makers, Thangadh's sanitaryware, frit and glaze makers), whose Gujarati trade pages give an industrial vocabulary (frit, glaze, kiln): use it, but say where a studio potter's word differs from a tile factory's. Then look for Gujarati pages of Ahmedabad's and Vadodara's studios and art schools (NID, MSU Baroda's Faculty of Fine Arts) and Kutch's potters.",
    termbank:
      "the Gujarat State School Textbook Board's Gujarati-medium chemistry and physics texts, the Commission for Scientific and Technical Terminology (CSTT, cstt.education.gov.in; its English–Gujarati learner's glossary of mathematics and chemistry), Gujarat Vidyapith's Gujarati dictionary (Sarth Gujarati Jodnikosh) and the Gujarati Wikipedia",
    kilns:
      "Indian kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in India, Morbi's kiln and furnace makers' Gujarati pages, the shops' kiln pages, and Gujarati pottery courses' pages; they give the words for kiln parts, controllers and firing steps (bisque firing, glaze firing, oxidation, reduction) as Gujarati-speaking potters say them.",
    law: "Indian law in its Gujarati texts (the Gazette of India, India Code, the Official Languages Wing's Gujarati versions of Union Acts where they exist, and Gujarat's own Gujarati texts): the Occupational Safety, Health and Working Conditions Code, 2020 (s.88 leaves exposure limits to each state) and the Factories Act, 1948 it replaced, the Gujarat Factories Rules in Gujarati where published (silica limits are set by the state; Gujarat's ceramic industry makes silicosis a known word there), the Gujarati titles of BIS's IS 9473 (filtering half masks) and IS 9806 (ceramic ware in contact with food), the GHS labels in Gujarati where any; the bodies: the Ministry of Health and Family Welfare, AIIMS's National Poisons Information Centre (1800 116 117), 112 (ERSS), DGFASLI, the Bureau of Indian Standards, each by its own Gujarati name where its pages give one. Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Gujarati text: write what Indian official Gujarati pages call it, or describe it plainly with the number kept;",
    terms:
      'the term banks and teaching texts of Gujarati ({TERMBANK}); IATE has no Gujarati. For software conventions (register, buttons, punctuation, loanword spelling), the Microsoft Gujarati style guide and the Gujarati help pages of Google, Apple and Microsoft. Gujarati is close to Hindi but its words are its own: never copy a term from docs/translations/hi.md.',
    notes: indianNotes({
      language: 'Gujarati',
      code: 'gu',
      script: 'Gujarati',
      board: "the Gujarat textbooks' Gujarati, CSTT's Gujarati glossary and Morbi's trade usage",
      loanwords:
        'in Gujarati letters as potters say them (ગ્લેઝ, ફ્રિટ, કિલ્ન, બિસ્ક and the like), with the Gujarati technical term in brackets where it differs. Keep "soluble" (દ્રાવ્ય) apart from "melting" (પીગળવું), since a lead frit\'s low solubility must never read as a low melting point; and give "turn off" a verb that cannot read as "choose"',
      register:
        'આપ or તમે? (the Microsoft Gujarati style guide settles which Gujarati software uses), with its verb forms, never તું; buttons, menus and tabs as Gujarati software writes them, headings as noun phrases',
      spelling:
        'Gujarati letters as the Gujarat standard writes them (no headline), the anusvara and the virama as Gujarati uses them, never Hindi spellings; no ZWJ or ZWNJ; Latin units, formulas and trade names kept as the English writes them; the Latin full stop "." (Gujarati does not use the danda) and the comma, question mark and colon as in English',
      digits:
        "Gujarati digits (૧૨૩; the state's official numerals, which the app offers under Settings, but a translation writes 0 to 9)",
      lakh: 'લાખ or કરોડ',
      twelve: 'સવારે, બપોરે, સાંજે or રાત્રે with a 12-hour figure (રાત્રે 8 વાગ્યે)',
      calendars: 'Vikram Samvat or Shaka year',
      plural:
        '`one` and `other` in CLDR, and **`one` covers 0 as well as 1** (like Hindi and Kannada), so the `one` form must read right for 0 and keeps `#`. Where the English `one` has no `#` ("this passkey", "it"), give an `=1` form for exactly one and a `one` form with `#` (the check asks for it)',
      suffix:
        'Gujarati joins postpositions and case endings to the word (-માં, -નો/ની/નું, -ને, -થી) and the possessive agrees with the noun that follows: say how to build a sentence around {name}, {region} and {count} so it reads with any value',
      law: 'વધુમાં વધુ and થી વધુ નહીં? for "at most"; થી ઓછું? for "less than"; ઓછામાં ઓછું? for "at least"',
      sounds: 'વધુમાં વધુ, થી વધુ નહીં, ઓછામાં ઓછું'
    })
  },
  ml: {
    language: 'Malayalam',
    country: 'India (Kerala)',
    region: 'IN',
    shops:
      "lib/regions lists Indian shops that sell in English (Bhoomi Pottery, Clay Station, Sara): read their pages for the names on the bag; then look for Malayalam pages of Kerala's studios (Clayfingers in Thrissur), its tile and brick tradition, and its craft bodies, to see which words Malayalam-speaking potters use.",
    termbank:
      "Kerala SCERT's Malayalam-medium chemistry and physics textbooks, the Kerala State Institute of Languages' glossaries and dictionaries, the Commission for Scientific and Technical Terminology (CSTT, cstt.education.gov.in) and the Malayalam Wikipedia",
    kilns:
      "Indian kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in India, the shops' kiln pages, and Malayalam pottery courses' pages; they give the words for kiln parts, controllers and firing steps (bisque firing, glaze firing, oxidation, reduction) as Malayalam-speaking potters say them.",
    law: "Indian law in its Malayalam texts (the Gazette of India, India Code, the Official Languages Wing's Malayalam versions of Union Acts where they exist, and Kerala's own Malayalam texts): the Occupational Safety, Health and Working Conditions Code, 2020 (s.88 leaves exposure limits to each state) and the Factories Act, 1948 it replaced, the Kerala Factories Rules in Malayalam where published (silica limits are set by the state), the Malayalam titles of BIS's IS 9473 (filtering half masks) and IS 9806 (ceramic ware in contact with food), the GHS labels in Malayalam where any; the bodies: the Ministry of Health and Family Welfare, AIIMS's National Poisons Information Centre (1800 116 117), 112 (ERSS), DGFASLI, the Bureau of Indian Standards, each by its own Malayalam name where its pages give one. Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Malayalam text: write what Indian official Malayalam pages call it, or describe it plainly with the number kept;",
    terms:
      'the term banks and teaching texts of Malayalam ({TERMBANK}); IATE has no Malayalam. For software conventions (register, buttons, punctuation, loanword spelling), the Microsoft Malayalam style guide and the Malayalam help pages of Google, Apple and Microsoft.',
    notes: indianNotes({
      language: 'Malayalam',
      code: 'ml',
      script: 'Malayalam',
      board: "Kerala SCERT's Malayalam-medium texts and the State Institute of Languages' glossaries",
      loanwords:
        'in Malayalam letters as potters say them (ഗ്ലേസ്, ഫ്രിറ്റ്, കിൽൻ, ബിസ്ക് and the like), with the Malayalam technical term in brackets where it differs. Keep "soluble" (ലയിക്കുന്ന) apart from "melting" (ഉരുകുന്ന), since a lead frit\'s low solubility must never read as a low melting point; and give "turn off" a verb that cannot read as "choose"',
      register:
        'നിങ്ങൾ with its verb forms (or the impersonal forms Malayalam software uses: say which), never നീ; buttons, menus and tabs as Malayalam software writes them (from the Microsoft Malayalam style guide, Google and Apple), headings as noun phrases',
      spelling:
        'Malayalam letters in one orthography (the reformed or the traditional: say which the Kerala government and Microsoft use, and keep to it), the chillu letters as their atomic code points (ൺ ൻ ർ ൽ ൾ, U+0D7A–0D7F), never a consonant with a virama and a ZWJ; no ZWJ or ZWNJ at all; long words joined as Malayalam joins them; Latin units, formulas and trade names kept as the English writes them; the Latin full stop "." and the comma, question mark and colon as in English',
      digits: 'Malayalam digits (൧൨൩)',
      lakh: 'ലക്ഷം or കോടി',
      twelve: 'രാവിലെ, ഉച്ചയ്ക്ക്, വൈകുന്നേരം or രാത്രി with a 12-hour figure (രാത്രി 8 മണിക്ക്)',
      calendars: 'Kollam-era (Malayalam calendar) or Shaka year',
      plural: '`one` and `other` in CLDR; 0 is `other` (unlike Hindi and Kannada), so the `one` form is only for 1',
      suffix:
        'Malayalam joins case endings to the word (-ൽ, -നെ, -ന്, -ന്റെ) and a placeholder takes none: say how to build a sentence around {name}, {region} and {count} so it reads with any value (a label form, or a word set apart). Words grow long: say where a button or tab label may be shortened',
      law: 'പരമാവധി and കവിയാത്ത? for "at most"; കുറവ്? for "less than"; കുറഞ്ഞത്? for "at least"',
      sounds: 'പരമാവധി, കവിയാത്ത, കുറഞ്ഞത്'
    })
  },
  // Wave I3: Punjabi (Gurmukhi) and Odia. Thin sources, but both show the standard notice (owner, 2026-10-30).
  // Sentences end with "." (the owner's choice, as for Hindi).
  pa: {
    language: 'Punjabi',
    country: 'India (Punjab), in Gurmukhi',
    region: 'IN',
    shops:
      "lib/regions lists Indian shops that sell in English (Bhoomi Pottery, Clay Station, Sara): read their pages for the names on the bag; then look for Punjabi (Gurmukhi) pages of Punjab's terracotta centres (Mohali, Ropar, Ludhiana, Hoshiarpur), Chandigarh-area studios (Aura Pottery), Andretta's studio pottery and Punjab's craft bodies, to see which words Punjabi-speaking potters use.",
    termbank:
      "the Punjab School Education Board's Punjabi-medium chemistry and physics texts, Punjabi University Patiala's dictionaries and glossaries, the Commission for Scientific and Technical Terminology (CSTT, cstt.education.gov.in) and the Punjabi Wikipedia",
    kilns:
      "Indian kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in India, the shops' kiln pages, and Punjabi pottery courses' pages; they give the words for kiln parts, controllers and firing steps (bisque firing, glaze firing, oxidation, reduction) as Punjabi-speaking potters say them.",
    law: "Indian law in its Punjabi texts (the Gazette of India, India Code, the Official Languages Wing's Punjabi versions of Union Acts where they exist, and Punjab's own Punjabi texts): the Occupational Safety, Health and Working Conditions Code, 2020 (s.88 leaves exposure limits to each state) and the Factories Act, 1948 it replaced, the Punjab Factory Rules in Punjabi where published (silica limits are set by the state), the Punjabi titles of BIS's IS 9473 (filtering half masks) and IS 9806 (ceramic ware in contact with food), the GHS labels in Punjabi where any; the bodies: the Ministry of Health and Family Welfare, AIIMS's National Poisons Information Centre (1800 116 117), 112 (ERSS), DGFASLI, the Bureau of Indian Standards, each by its own Punjabi name where its pages give one. Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Punjabi text: write what Indian official Punjabi pages call it, or describe it plainly with the number kept;",
    terms:
      'the term banks and teaching texts of Punjabi ({TERMBANK}); IATE has no Punjabi. For software conventions (register, buttons, punctuation, loanword spelling), the Microsoft Punjabi style guide and the Punjabi help pages of Google, Apple and Microsoft. Punjabi is close to Hindi but its words are its own: never copy a term from docs/translations/hi.md.',
    notes: indianNotes({
      language: 'Punjabi',
      code: 'pa',
      script: 'Gurmukhi',
      board: "the Punjab School Education Board's Punjabi texts and Punjabi University Patiala's glossaries",
      loanwords:
        'in Gurmukhi as potters say them (ਗਲੇਜ਼, ਫ਼ਰਿਟ, ਕਿਲਨ, ਬਿਸਕ and the like: say which spelling the sources write), with the Punjabi technical term in brackets where it differs. Keep "soluble" apart from "melting" (ਪਿਘਲਣਾ), since a lead frit\'s low solubility must never read as a low melting point; and give "turn off" a verb that cannot read as "choose"',
      register:
        'ਤੁਸੀਂ (or ਆਪ: say which Punjabi software uses) with its verb forms, never ਤੂੰ; buttons, menus and tabs as Punjabi software writes them (from the Microsoft Punjabi style guide, Google and Apple), headings as noun phrases',
      spelling:
        'Gurmukhi as the Punjab standard writes it: tippi and bindi, the addak (ੱ) where Punjabi doubles a consonant, the nukta letters (ਸ਼ ਖ਼ ਗ਼ ਜ਼ ਫ਼ ਲ਼) written as the letter and a nukta (U+0A3C), which is their NFC form; no ZWJ or ZWNJ; Latin units, formulas and trade names kept as the English writes them; the Latin full stop "." (the owner\'s choice, as for Hindi; never the danda ।) and the comma, question mark and colon as in English',
      digits: 'Gurmukhi digits (੧੨੩)',
      lakh: 'ਲੱਖ or ਕਰੋੜ',
      twelve: 'ਸਵੇਰੇ, ਦੁਪਹਿਰੇ, ਸ਼ਾਮ or ਰਾਤ with a 12-hour figure (ਰਾਤ 8 ਵਜੇ)',
      calendars: 'Nanakshahi or Vikrami (Bikrami) year',
      plural:
        '`one` and `other` in CLDR, and **`one` covers 0 as well as 1** (like Hindi), so the `one` form must read right for 0 and keeps `#`. Where the English `one` has no `#` ("this passkey", "it"), give an `=1` form for exactly one and a `one` form with `#` (the check asks for it)',
      suffix:
        'Punjabi writes its postpositions apart (ਵਿੱਚ, ਦਾ/ਦੀ/ਦੇ, ਨੂੰ, ਤੋਂ) and the possessive agrees with the noun that follows: say how to build a sentence around {name}, {region} and {count} so it reads with any value',
      law: 'ਵੱਧ ਤੋਂ ਵੱਧ and ਤੋਂ ਵੱਧ ਨਹੀਂ? for "at most"; ਤੋਂ ਘੱਟ? for "less than"; ਘੱਟੋ-ਘੱਟ? for "at least"',
      sounds: 'ਵੱਧ ਤੋਂ ਵੱਧ, ਤੋਂ ਵੱਧ ਨਹੀਂ, ਘੱਟੋ-ਘੱਟ'
    })
  },
  or: {
    language: 'Odia',
    country: 'India (Odisha)',
    region: 'IN',
    shops:
      "lib/regions lists Indian shops that sell in English (Bhoomi Pottery, Clay Station, Sara): read their pages for the names on the bag; then look for Odia pages of Odisha's terracotta tradition (Barapali's tiles, as Kala Bhoomi, the Odisha Crafts Museum, describes them), the art colleges of Bhubaneswar and Khallikote, and Odisha's craft bodies, to see which words Odia-speaking potters use. Much Odia text on the web is in old non-Unicode fonts: a term copied from such a page comes out garbled, so take only text that reads as Odia letters.",
    termbank:
      "CSTT's Glossary of Chemistry in Odia (Commission for Scientific and Technical Terminology, cstt.education.gov.in), the Board of Secondary Education, Odisha's Odia-medium science texts, the Odisha Sahitya Akademi's dictionaries, and the Odia Wikipedia",
    kilns:
      "Indian kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in India, the shops' kiln pages, and Odia pottery and craft courses' pages; they give the words for kiln parts, controllers and firing steps (bisque firing, glaze firing, oxidation, reduction) as Odia-speaking potters say them.",
    law: "Indian law in its Odia texts (the Gazette of India, India Code, the Official Languages Wing's Odia versions of Union Acts where they exist, and the Odisha Gazette's Odia texts): the Occupational Safety, Health and Working Conditions Code, 2020 (s.88 leaves exposure limits to each state) and the Factories Act, 1948 it replaced, the Orissa Factories Rules in Odia where published (silica limits are set by the state), the Odia titles of BIS's IS 9473 (filtering half masks) and IS 9806 (ceramic ware in contact with food), the GHS labels in Odia where any; the bodies: the Ministry of Health and Family Welfare, AIIMS's National Poisons Information Centre (1800 116 117), 112 (ERSS), DGFASLI, the Bureau of Indian Standards, each by its own Odia name where its pages give one. Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Odia text: write what Indian official Odia pages call it, or describe it plainly with the number kept;",
    terms:
      'the term banks and teaching texts of Odia ({TERMBANK}); IATE has no Odia. For software conventions (register, buttons, punctuation, loanword spelling), the Microsoft Odia style guide and the Odia help pages of Google, Apple and Microsoft.',
    notes: indianNotes({
      language: 'Odia',
      code: 'or',
      script: 'Odia',
      board: "CSTT's Odia chemistry glossary and Odisha's Odia-medium textbooks",
      loanwords:
        'in Odia letters as potters say them (ଗ୍ଲେଜ୍, ଫ୍ରିଟ୍, କିଲ୍ନ, ବିସ୍କ and the like: say which spelling the sources write), with the Odia technical term in brackets where it differs. Keep "soluble" (ଦ୍ରବଣୀୟ?) apart from "melting" (ତରଳିବା?), since a lead frit\'s low solubility must never read as a low melting point; and give "turn off" a verb that cannot read as "choose"',
      register:
        'ଆପଣ with its verb forms, never ତୁ or ତୁମେ; buttons, menus and tabs as Odia software writes them (from the Microsoft Odia style guide, Google and Apple), headings as noun phrases',
      spelling:
        'Odia letters as the Odisha standard writes them, with the virama (୍) and the conjuncts; ଡ଼ and ଢ଼ written as the letter and a nukta (U+0B3C), which is their NFC form; ଯ, ୟ and ୱ kept apart; no ZWJ or ZWNJ; never text pasted from an old non-Unicode font; Latin units, formulas and trade names kept as the English writes them; the Latin full stop "." (the owner\'s choice, as for Hindi; never the danda ।) and the comma, question mark and colon as in English',
      digits: 'Odia digits (୧୨୩)',
      lakh: 'ଲକ୍ଷ or କୋଟି',
      twelve: 'ସକାଳ, ଅପରାହ୍ନ, ସନ୍ଧ୍ୟା or ରାତି with a 12-hour figure (ରାତି 8 ଟାରେ)',
      calendars: 'Odia-calendar (Anka) or Shaka year',
      plural: '`one` and `other` in CLDR; 0 is `other` (unlike Hindi), so the `one` form is only for 1',
      suffix:
        'Odia joins case endings to the word (-ରେ, -କୁ, -ର, -ଠାରୁ) and a placeholder takes none: say how to build a sentence around {name}, {region} and {count} so it reads with any value (a label form, or a word set apart)',
      law: 'ସର୍ବାଧିକ and ଅଧିକ ନୁହେଁ? for "at most"; ଠାରୁ କମ୍? for "less than"; ସର୍ବନିମ୍ନ? for "at least"',
      sounds: 'ସର୍ବାଧିକ, ଅଧିକ ନୁହେଁ, ସର୍ବନିମ୍ନ'
    })
  },
  // Assamese (round 15a, the owner's request): written for India's Assam, in its own script (Bengali-Assamese, with ৰ and ৱ),
  // so it takes India's region and Indian law, with the Assamese texts and the Assamese-medium textbooks as its sources.
  as: {
    language: 'Assamese',
    country: 'India (Assam)',
    region: 'IN',
    shops:
      "lib/regions lists Indian shops that sell in English (Bhoomi Pottery, Clay Station, Sara): read their pages for the names on the bag; then look for Assamese pages of Assam's pottery tradition (the Kumar and Hira potters of the plain districts, as the Government of Assam's industries pages describe them at industriescom.assam.gov.in, and the Assamese Wikipedia's articles on craft), and the craft bodies and art colleges of Guwahati, to see which words Assamese-speaking potters use. Much Assamese text on the web is in old non-Unicode fonts: a term copied from such a page comes out garbled, so take only text that reads as Assamese letters.",
    termbank:
      "the Commission for Scientific and Technical Terminology's English-Assamese Learner's Glossary (cstt.education.gov.in, a lead not yet read: its status is unconfirmed), the Assam Textbook Production and Publication Corporation's Assamese-medium science textbooks (Ka-sreni to class VIII and the higher classes), the Assam State Board's texts, Hemchandra Barua's Assamese Dictionary (Hemkosh) and the Assamese Wikipedia's chemistry and craft articles",
    kilns:
      "Indian kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in India, the shops' kiln pages, and Assamese pottery and craft courses' pages; they give the words for kiln parts, controllers and firing steps (bisque firing, glaze firing, oxidation, reduction) as Assamese-speaking potters say them.",
    law: "Indian law in its Assamese texts where they exist (the Gazette of India, India Code, the Official Languages Wing's Assamese versions of Union Acts, and the Assam Gazette's Assamese texts): the Occupational Safety, Health and Working Conditions Code, 2020 (s.88 leaves exposure limits to each state) and the Factories Act, 1948 it replaced, the Assam Factories Rules where published (silica limits are set by the state), the Assamese titles of BIS's IS 9473 (filtering half masks) and IS 9806 (ceramic ware in contact with food), the GHS labels in Assamese where any; the bodies: the Ministry of Health and Family Welfare, AIIMS's National Poisons Information Centre (1800 116 117), 112 (ERSS), DGFASLI, the Bureau of Indian Standards, each by its own Assamese name where its pages give one. Where the English names EU law (Directive 84/500/EEC, CLP), there is no official Assamese text: write what Indian official Assamese pages call it, or describe it plainly with the number kept;",
    terms:
      'the term banks and teaching texts of Assamese ({TERMBANK}); IATE has no Assamese. For software conventions (register, buttons, punctuation, loanword spelling), the Microsoft style guides for Indian languages and the Assamese help pages of Google, Apple and Microsoft, where they exist; the sources are thin, so the glossary marks each row that has none.',
    notes: indianNotes({
      language: 'Assamese',
      code: 'as',
      script: 'Bengali-Assamese',
      board:
        "the CSTT's English-Assamese Learner's Glossary (if its terms can be read) and the Assamese-medium science textbooks of the Assam Textbook corporation",
      loanwords:
        'in Assamese letters as potters say them (গ্লেজ, ফ্ৰিট, কিল্ন, বিস্ক and the like: say which spelling the sources write), with the Assamese technical term in brackets where it differs. Keep "soluble" (দ্ৰৱণীয়?) apart from "melting" (গলন?), since a lead frit\'s low solubility must never read as a low melting point; and give "turn off" a verb that cannot read as "choose"',
      register:
        'আপুনি with its verb forms, never তুমি; buttons, menus and tabs as Assamese software writes them (from the Microsoft and Google style guides where Assamese is covered), headings as noun phrases; every Assamese row is a native-check row until a potter reads it',
      spelling:
        'Assamese letters, with ৰ (ra, U+09F0) and ৱ (wa, U+09F1) as Assamese writes them, where Bengali writes র and ও/ব; the virama (্) and the conjuncts; ড় and ঢ় written as the letter and a nukta (U+09BC), which is their NFC form; no ZWJ or ZWNJ; never text pasted from an old non-Unicode font; Latin units, formulas and trade names kept as the English writes them; the Latin full stop "." and the comma, question mark and colon as in English (the owner\'s choice for the Indian languages, not the danda ।: the owner may decide otherwise, see the style sheet)',
      digits: 'Bengali-Assamese digits (০১২), which CLDR gives Assamese as its default',
      lakh: 'লাখ or কোটি',
      twelve: 'পুৱা, দুপৰীয়া, সন্ধিয়া or ৰাতি with a 12-hour figure (ৰাতি ৮ বজাত)',
      calendars:
        'the Gregorian calendar only (the app writes Gregorian dates); the Assamese (Bohag) calendar and the Shaka year are never written',
      plural:
        '`one` and `other` in CLDR; **`one` covers 0 as well as 1** (checked with Intl.PluralRules("as"): 0 and 1 are both one), so the `one` form must read right for 0 and keeps `#`. Where the English `one` has no `#`, give an `=1` form for exactly one',
      suffix:
        'Assamese joins its case endings to the word (-ত, -লৈ, -ৰ, -ৰ পৰা) and a placeholder takes none: say how to build a sentence around {name}, {region} and {count} so it reads with any value (a label form, or a word set apart)',
      law: 'সৰ্বাধিক and অধিক নহয়? for "at most"; তাতকৈ কম? for "less than"; সৰ্বনিম্ন? for "at least" (none of these is confirmed in an Assamese legal text yet: each is marked for a native check)',
      sounds: 'সৰ্বাধিক, অধিক নহয়, সৰ্বনিম্ন'
    })
  },
  // Wave I4: Nepali and Sinhala, for Nepal (NP) and Sri Lanka (LK), regions since round 8 (in English, fired by
  // temperature). Their law, poison lines and grouping are their own countries', not India's.
  ne: {
    language: 'Nepali',
    country: 'Nepal (and India: Sikkim and Darjeeling)',
    region: 'NP',
    shops:
      "lib/regions lists no shop in Nepal yet (round 8 found none with its own page): look for Nepali pages of Thimi's (Madhyapur Thimi) and Bhaktapur's potters, Thimi Ceramics, the Nepal Ceramics Co-operative, and Kathmandu's studios and courses, to see which words Nepali-speaking potters use; India's shops (Bhoomi Pottery, Clay Station) for the names on the bag.",
    termbank:
      "the Curriculum Development Centre's (CDC, Nepal) Nepali-medium science textbooks, the Nepal Academy's Nepali dictionary (नेपाली बृहत् शब्दकोश), Nepal's Kanun Kitab (the Law Commission's Nepali law texts) and the Nepali Wikipedia",
    kilns:
      "kiln makers' and dealers' pages for the electric and gas kilns sold to potters in Nepal and India, Thimi Ceramics' own kilns, and Nepali pottery courses' pages; they give the words for kiln parts, controllers and firing steps (bisque firing, glaze firing, oxidation, reduction) as Nepali-speaking potters say them.",
    law: "Nepal's law in Nepali (the Law Commission's Kanun Kitab, lawcommission.gov.np): the Labour Act, 2074 (2017) and its Labour Rules, with their occupational safety and health sections, the Consumer Protection Act, the Nepal Bureau of Standards and Metrology's Nepal Standards (NS) for masks and ceramic ware if any, the GHS labels in Nepali where any; the bodies: the Ministry of Health and Population, the Department of Labour and Occupational Safety (श्रम तथा व्यवसायजन्य सुरक्षा विभाग, as lib/regions names it), 102 (ambulance), 100 (police) and 101 (fire), each by its own Nepali name. Where the English names EU law (Directive 84/500/EEC, CLP) or Indian law, there is no Nepali text that binds in Nepal: write what Nepal's official Nepali pages call it, or describe it plainly with the number kept;",
    terms:
      'the term banks and teaching texts of Nepali ({TERMBANK}); IATE has no Nepali. For software conventions (register, buttons, punctuation, loanword spelling), the Microsoft Nepali style guide and the Nepali help pages of Google, Apple and Microsoft. Nepali shares Devanagari with Hindi but not its words: never copy a term from docs/translations/hi.md.',
    notes: indianNotes({
      language: 'Nepali',
      code: 'ne',
      script: 'Devanagari',
      country: 'Nepal',
      lawTexts: "the Nepali texts of Nepal's Acts, Rules and Nepal Standards",
      grouping: 'the Indian way (12,34,567.5), as CLDR writes Nepali,',
      poison:
        "Poison line: Nepal has none the app shows (round 8's research found Tribhuvan University Teaching Hospital's centre only in news, near closing in 2024): give the words for a poison line and for 102 (ambulance), and never a number the English lacks.",
      board: "the CDC's Nepali-medium textbooks and the Nepal Academy's dictionary",
      loanwords:
        'in Devanagari as Nepali-speaking potters say them (ग्लेज, फ्रिट, किल्न, बिस्क and the like: say how Nepali writes the nukta sounds, which it mostly does without), with the Nepali technical term in brackets where it differs. Never copy a term from hi.md. Keep "soluble" (घुलनशील) apart from "melting" (पग्लनु), since a lead frit\'s low solubility must never read as a low melting point; and give "turn off" a verb that cannot read as "choose"',
      register:
        'तपाईं with its verb forms, never तँ or तिमी (and हजुर only where Nepali software uses it: say); buttons, menus and tabs as Nepali software writes them (from the Microsoft Nepali style guide, Google and Apple), headings as noun phrases',
      spelling:
        'Devanagari as Nepali writes it (the page is lang="ne", so fonts draw Nepali\'s own forms, such as झ): the chandrabindu and the halanta as Nepali uses them, never Hindi spellings; no ZWJ or ZWNJ; Latin units, formulas and trade names kept as the English writes them; the Latin full stop "." (the owner\'s choice, as for Hindi; never the danda ।) and the comma, question mark and colon as in English',
      digits:
        'Devanagari digits (०१२; the app shows Nepali readers Devanagari digits by default when it formats a number, but a translation writes 0 to 9)',
      lakh: 'लाख or करोड',
      twelve: 'बिहान, दिउँसो, बेलुका or राति with a 12-hour figure (राति 8 बजे)',
      calendars:
        'Bikram Sambat (Nepal\'s official calendar: a real risk here; the app writes Gregorian dates, so "2026" never becomes 2083) or Nepal Sambat',
      plural: '`one` and `other` in CLDR; 0 is `other` (unlike Hindi), so the `one` form is only for 1',
      suffix:
        'Nepali joins its postpositions to the word (-मा, -को/की/का, -लाई, -बाट) and the possessive agrees with the noun that follows: say how to build a sentence around {name}, {region} and {count} so it reads with any value',
      law: 'बढीमा and भन्दा बढी नहुने? for "at most"; भन्दा कम? for "less than"; कम्तीमा? for "at least"',
      sounds: 'बढीमा, भन्दा बढी नहुने, कम्तीमा'
    })
  },
  si: {
    language: 'Sinhala',
    country: 'Sri Lanka',
    region: 'LK',
    shops:
      "lib/regions lists no shop in Sri Lanka yet (round 8 found none with its own page): look for Sinhala pages of Sri Lanka's porcelain and tile makers, the University of the Visual and Performing Arts' Department of Ceramics (Colombo; a four-year BVA in Ceramic Art), the National Crafts Council and the village potters (Molagoda and others), to see which words Sinhala-speaking potters use; India's shops (Bhoomi Pottery, Clay Station) for the names on the bag.",
    termbank:
      "the Department of Official Languages' Sinhala glossaries (its technical term lists, including chemistry), the Educational Publications Department's Sinhala-medium science textbooks, the Sinhala Dictionary of the Department of Cultural Affairs, and the Sinhala Wikipedia",
    kilns:
      "kiln makers' and dealers' pages for the electric and gas kilns sold to potters in Sri Lanka, the porcelain makers' pages, and Sinhala pottery and ceramics courses' pages; they give the words for kiln parts, controllers and firing steps (bisque firing, glaze firing, oxidation, reduction) as Sinhala-speaking potters say them.",
    law: "Sri Lanka's law in Sinhala (the Acts and Ordinances as published in Sinhala by the Government Printer and on the Parliament's and LawNet's pages): the Factories Ordinance and its regulations, the Consumer Affairs Authority Act, the Sri Lanka Standards Institution's SLS standards for masks and ceramic ware if any, the GHS labels in Sinhala where any; the bodies: the Ministry of Health, the National Institute of Occupational Safety and Health (NIOSH, as lib/regions names it), 1990 Suwa Seriya (ambulance), 119 (police) and 110 (fire), each by its own Sinhala name. Where the English names EU law (Directive 84/500/EEC, CLP) or Indian law, there is no Sinhala text that binds in Sri Lanka: write what Sri Lanka's official Sinhala pages call it, or describe it plainly with the number kept;",
    terms:
      "the term banks and teaching texts of Sinhala ({TERMBANK}); IATE has no Sinhala, and Microsoft publishes no Sinhala style guide: for software conventions (register, buttons, punctuation, loanword spelling), the Sinhala help pages of Google and Apple and Microsoft's Sinhala interface where it has one.",
    notes: indianNotes({
      language: 'Sinhala',
      code: 'si',
      script: 'Sinhala',
      country: 'Sri Lanka',
      lawTexts: "the Sinhala texts of Sri Lanka's Acts, Ordinances and SLS standards",
      grouping: 'in threes (1,234,567.5), as CLDR writes Sinhala,',
      poison:
        "Poison line: Sri Lanka has none the app shows (round 8's research found no number for the National Poisons Information Centre on the National Hospital's own site): give the words for a poison line and for 1990 Suwa Seriya (ambulance), and never a number the English lacks.",
      board: "the Department of Official Languages' glossaries and the Educational Publications Department's textbooks",
      loanwords:
        'in Sinhala letters as potters say them (ග්ලේස්, ෆ්‍රිට්, කිල්න්, බිස්ක් and the like: say which spelling the sources write), with the Sinhala technical term in brackets where it differs. Keep "soluble" (ද්‍රාව්‍ය) apart from "melting" (දියවීම?), since a lead frit\'s low solubility must never read as a low melting point; and give "turn off" a verb that cannot read as "choose"',
      register:
        'ඔබ with its verb forms (and the polite imperatives Sinhala software uses for buttons: say which), never ඔයා or උඹ; buttons, menus and tabs as Sinhala software writes them (Google and Apple), headings as noun phrases; written Sinhala, not the spoken forms',
      spelling:
        'Sinhala letters as the Sri Lankan standard writes them, with the al-lakuna (්) and the conjuncts: here **a ZWJ is correct spelling** in the yansaya (්‍ය), the rakaransaya (්‍ර) and the touching letters, so keep it there and nowhere else, never a ZWNJ; Latin units, formulas and trade names kept as the English writes them; the Latin full stop "." and the comma, question mark and colon as in English',
      digits: 'Sinhala Lith digits (෧෨෩, historical only)',
      lakh: 'ලක්ෂ or කෝටි',
      twelve: 'පෙ.ව. or ප.ව., or උදේ, දවල්, හවස or රෑ, with a 12-hour figure (රෑ 8ට)',
      calendars:
        'Buddhist-era year (බුද්ධ වර්ෂ). Month names are the Gregorian ones written in Sinhala (ඔක්තෝබර්), never the traditional months (වප් for October, which CLDR uses in long dates): say which the sources use',
      plural:
        '`one` and `other` in CLDR, and **`one` covers 0 as well as 1** (like Hindi), so the `one` form must read right for 0 and keeps `#`. Where the English `one` has no `#` ("this passkey", "it"), give an `=1` form for exactly one and a `one` form with `#` (the check asks for it)',
      suffix:
        'Sinhala joins case endings to the word (-හි, -ට, -ගේ, -වලින්) and a placeholder takes none: say how to build a sentence around {name}, {region} and {count} so it reads with any value (a label form, or a word set apart)',
      law: 'උපරිම and නොඉක්මවන? for "at most"; ට වඩා අඩු? for "less than"; අවම වශයෙන්? for "at least"',
      sounds: 'උපරිම, නොඉක්මවන, අවම වශයෙන්'
    })
  },
  // Round 10's wave L1 (scratch/round10/c-l1/plan.md): Brazilian Portuguese
  // and one Latin American Spanish, each with the standard notice. Both have
  // a European sibling already (pt-PT, es) whose files are references for
  // terms only: the register and the everyday words differ on nearly every
  // line. Brazil, Mexico, Argentina and Chile buy Orton cones.
  'pt-BR': {
    language: 'Brazilian Portuguese',
    country: 'Brazil',
    region: 'BR',
    shops:
      "lib/regions/suppliers.js lists Brazil's shops where round 10 found them; read also Brazilian makers' and dealers' catalogues (matérias-primas, fritas, esmaltes, corantes) and the product sheets of the mineral producers, which give a material's name as the bag prints it (feldspato potássico, caulim, quartzo moído, carbonato de cálcio).",
    termbank:
      "VOLP (the Academia Brasileira de Letras' Vocabulário Ortográfico) for spelling, ABNT's standards for terms (NBR 14725 for GHS words), and the ceramics teaching texts of Senai and the universities (UNESP, UFRGS)",
    kilns:
      "Brazilian kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters in Brazil, and the shops' kiln-furniture pages; they give the words for kiln parts, controllers and firing steps (queima de biscoito, queima de esmalte, redução).",
    law: "Brazilian law as gov.br and the Diário Oficial write it: Anvisa's resolutions on ceramics in contact with food (the current RDC, number read on gov.br), NR-15 Anexo 12 (sílica livre cristalizada, limite de tolerância), NR-6 (EPI; PFF2 and PFF3, Brazil's names for FFP2 and FFP3), ABNT NBR 14725 (GHS: Perigo, Atenção, FDS/FISPQ); the bodies: Anvisa, Fundacentro, SAMU 192, Disque-Intoxicação 0800 722 6001. Where the English names EU law (Directive 84/500/EEC, CLP), use the Portuguese title on EUR-Lex, keeping the number;",
    terms:
      'the term banks and teaching texts of Brazilian Portuguese ({TERMBANK}); IATE gives European Portuguese, so check each term against Brazilian usage. For software conventions (register, buttons, punctuation), the Microsoft Portuguese (Brazil) style guide and Google and Apple pt-BR interfaces.',
    notes: {
      glossary: [
        'Style sheet: docs/translations/pt-BR.md exists already (start from it; add, do not rewrite). Its "Differences from pt-PT" table comes first.',
        'Translate from the English. The pt-PT files and docs/translations/pt-PT.md are references for terms only: never copy their register (pt-PT avoids você) or their vocabulary (ficheiro, ecrã, utilizador, guardar, palavra-passe).',
        'Register: você with third-person verbs, often left out where the verb is clear; buttons as Brazilian software writes them (Salvar, Excluir, Cancelar).',
        'Numbers as CLDR pt-BR and the app print them: decimal comma (1,5), thousands with a point from four digits (1.240 °C, 12.500 g; unseparated 1240 °C also passes the check), dates as 14 de outubro de 2026, the 24-hour clock as 20:00 (never 20h).',
        'Plural forms: CLDR pt (Brazil) has `one`, `many` and `other`, and **`one` covers 0 and 1** (and 1,5): the `one` form must read right for 0 and keeps `#`. Where the English `one` has no `#`, give an `=1` form for exactly one and a `one` form with `#` (the check asks for it). `many` (compact millions) reads as `other`.',
        'Law terms with the English they translate: "at most", "no more than" no máximo / não mais que; "less than", "under" menos de / abaixo de; "at least" no mínimo. Keep them apart: a slip moves a legal limit.',
        'Cones: Orton wherever the English says Orton (cone Orton 6); never a Seger number for an Orton number, nor any equivalence.',
        'No added emphasis: sempre, nunca, obrigatoriamente only where the English has always, never, must.',
        "Never translate a country's name into Brazil's (or name Brazil) where the English writes generically."
      ],
      translate: [
        'Translate from the English. The pt-PT files are references for terms only: never copy their register or vocabulary.',
        'Register: você with third-person verbs; buttons as the style sheet gives them (Salvar, Excluir).',
        'Numbers: 1,5; 1.240 °C or 1240 °C (never 1.24); 12.500 g; 14 de outubro de 2026; 20:00 on the 24-hour clock. Digits where the English has digits, words where it has words.',
        'Plural forms: `one` covers 0 and 1, so it keeps `#`; where the English `one` has no `#`, add `=1` for exactly one and keep `one` with `#`. Write `one`, `many` and `other`.',
        'Law terms: "at most" no máximo / não mais que, never menos de ("less than"). Cones as Orton. No added sempre or nunca.',
        "Never name Brazil where the English writes generically, and never translate another country's name into Brazil's."
      ],
      review: [
        'Brazilian Portuguese: no pt-PT register or words (ficheiro, ecrã, utilizador, guardar, palavra-passe; no tu forms); você with third-person verbs.',
        'Brazilian Portuguese: "at most" and "no more than" are no máximo / não mais que, never menos de or abaixo de. Check every one in the food-contact, silica and safety text.',
        'Brazilian Portuguese: every plural `one` keeps `#` (it shows for 0), with `=1` where the English `one` has none; 1,5 with a comma, thousands with a point (never 1.24 for 1240); 20:00, never 20h.',
        'Brazilian Portuguese: Orton cones as Orton, no Seger number for an Orton number; no sempre, nunca or obrigatoriamente the English lacks.'
      ],
      backtranslate: [
        'no máximo and não mais que mean "at most" (the limit itself passes); menos de and abaixo de mean "less than" (it does not). Translate each back exactly as it reads.',
        'Words of emphasis and obligation (sempre, nunca, obrigatoriamente, deve) are translated back as strongly as they read.',
        'Names of Brazilian services and bodies (SAMU 192, Disque-Intoxicação, Anvisa, Fundacentro) stay in Portuguese: compare what they refer to.'
      ]
    }
  },
  'es-419': {
    language: 'Latin American Spanish',
    country: 'Latin America (Mexico, Argentina, Chile and the rest)',
    region: 'MX',
    shops:
      "lib/regions/suppliers.js lists the shops of Mexico, Argentina and Chile where round 10 found them; read also Mexican and Argentine makers' and dealers' catalogues (materias primas, fritas, esmaltes) and mineral producers' sheets, which give a material's name as the bag prints it (feldespato potásico, caolín, sílice, carbonato de calcio).",
    termbank:
      "the RAE and ASALE's Diccionario de americanismos and Diccionario panhispánico de dudas for regional forms, and the ceramics teaching texts of UNAM's FAD and INBAL's Escuela de Artesanías",
    kilns:
      "Mexican and Argentine kiln makers' and dealers' catalogues and manuals for the electric and gas kilns sold to potters there; they give the words for kiln parts, controllers and firing steps (quema de sancocho/bizcocho, quema de esmalte, reducción).",
    law: "Latin American law as the official gazettes write it: Mexico's NOM-231-SSA1-2016 (lead and cadmium in glazed ceramics), NOM-010-STPS-2014 (chemical agents at work) and NOM-116-STPS (respirators) on gob.mx and the DOF; Argentina's Código Alimentario Argentino (cap. IV) and the SRT; Chile's DS 594; the emergency numbers 911 and Chile's SAMU 131 and Argentina's Hospital Posadas as lib/regions gives them. These are for the glossary's words, never added figures: the translation names only what the English names. Where the English names EU law (Directive 84/500/EEC, CLP), use the Spanish title on EUR-Lex, keeping the number;",
    terms:
      "the term banks and teaching texts of Latin American Spanish ({TERMBANK}); IATE gives Spain's Spanish, so check each term against Mexican usage first, the Southern Cone's in Notes. For software conventions (register, buttons, punctuation), the Microsoft Spanish (Mexico) style guide (Microsoft has no es-419 guide).",
    notes: {
      glossary: [
        "Style sheet: docs/translations/es-419.md exists already (start from it; add, do not rewrite). Mexico's form first where countries differ, the Southern Cone's in Notes.",
        'Translate from the English. The es files and docs/translations/es.md are references for terms only: never copy their register (usted, vosotros) or Spain-only words (ordenador, móvil, fichero).',
        'Register: tú in the interface and guides, ustedes for the plural; never vosotros, never vos or voseo forms.',
        'Numbers as CLDR es-419 prints them: decimal **point** (1.5), four-digit figures as the English writes them (1222 °C, 1000 g), larger groups with a comma as the app prints them (12,500 g), dates as 14 de octubre de 2026, the 24-hour clock as 20:00. Argentina and Chile write 1,5: owner question, text follows CLDR.',
        "Plural forms: `one`, `many` (compact millions) and `other`, as es; `one` is exactly 1, so it may read without `#`. Follow the es files' handling of `many`.",
        'Law terms with the English they translate: "at most", "no more than" como máximo / no más de; "less than", "under" menos de / por debajo de; "at least" como mínimo. Keep them apart: a slip moves a legal limit.',
        'Cones: Orton wherever the English says Orton (cono Orton 6); never a Seger number for an Orton number, nor any equivalence.',
        "Lead: Mexico's lead-glazed ware (barro vidriado, greta) is a real local hazard; give its words in the glossary so lead warnings read plainly, never softened.",
        'No added emphasis: siempre, nunca, obligatoriamente only where the English has always, never, must.',
        "Never translate a country's name into a Latin American one (or name Mexico) where the English writes generically."
      ],
      translate: [
        'Translate from the English. The es files are references for terms only: never copy their register (usted, vosotros) or Spain-only words.',
        'Register: tú, ustedes for the plural; never vosotros or vos.',
        'Numbers: 1.5 with a point; 1222 °C as the English writes it; 12,500 g; 14 de octubre de 2026; 20:00 on the 24-hour clock. Digits where the English has digits, words where it has words.',
        'Plural forms: `one`, `many` and `other`, as es.',
        'Law terms: "at most" como máximo / no más de, never menos de ("less than"). Cones as Orton. Lead warnings never softened. No added siempre or nunca.',
        'Never name Mexico or another Latin American country where the English writes generically.'
      ],
      review: [
        'Latin American Spanish: no usted, vosotros or vos forms; no Spain-only words (ordenador, móvil, fichero, vale).',
        'Latin American Spanish: "at most" and "no more than" are como máximo / no más de, never menos de or por debajo de. Check every one in the food-contact, silica and safety text.',
        'Latin American Spanish: 1.5 with a point; figures as the English writes them; 20:00 on the 24-hour clock; Orton cones as Orton; lead warnings (barro vidriado, greta) as strong as the English.',
        'Latin American Spanish: no siempre, nunca or obligatoriamente the English lacks.'
      ],
      backtranslate: [
        'como máximo and no más de mean "at most" (the limit itself passes); menos de and por debajo de mean "less than" (it does not). Translate each back exactly as it reads.',
        'Words of emphasis and obligation (siempre, nunca, obligatoriamente, debe) are translated back as strongly as they read.',
        'Names of Latin American services and bodies (911, SAMU 131, Hospital Posadas, Cofepris) stay in Spanish: compare what they refer to.'
      ]
    }
  },
  // Round 10's wave L2 (scratch/round10/c-l2): Swahili, for Kenya, Tanzania and Uganda (standard notice for now:
  // an owner question), and Amharic, for Ethiopia, in Ethiopic script with the plain notice. Both fire by
  // temperature; glaze chemistry is taught in English in both, so most technical terms are English loans.
  sw: {
    language: 'Swahili',
    country: 'Kenya, Tanzania and Uganda',
    region: 'KE',
    shops:
      'lib/regions/suppliers.js has no shop for Kenya yet; shops in Nairobi, Dar es Salaam and Kampala sell in English. Read what the bag prints (feldspar, kaolin, silica: English names) and Swahili craft sources for the everyday words (ufinyanzi, mfinyanzi, udongo wa mfinyanzi, tanuru, kuchoma).',
    termbank:
      "TUKI/TATAKI's Kamusi ya Kiswahili Sanifu and English–Swahili Dictionary (University of Dar es Salaam), BAKITA's (Tanzania) and BAKIKE's (Kenya) approved terms, and Kenyan and Tanzanian secondary-school chemistry textbooks in Swahili for element and oxide names",
    kilns:
      "Kenyan and Tanzanian potters' and technical colleges' pages, which mostly write kiln words in English: give the Swahili everyday word (tanuru, kuchoma, kupoa) and keep the English loan where Swahili has none.",
    law: "Kenya's and Tanzania's laws are published in English (OSHA 2007 Kenya; Tanzania's OSHA): give the Swahili words for their ideas (usalama kazini, vumbi, sumu), never added figures; the emergency numbers only as lib/regions prints them (Kenya 922). Where the English names EU law (Directive 84/500/EEC, CLP), describe it plainly, keeping the number;",
    terms:
      "the term banks of Swahili ({TERMBANK}); IATE has no Swahili. For software conventions (register, buttons, punctuation), the Microsoft Swahili style guide and terminology, and Google's Swahili interface.",
    notes: {
      glossary: [
        'Style sheet: docs/translations/sw.md exists already (start from it; add, do not rewrite). Mark every row with no source read **Native check**.',
        'Glaze chemistry has no Swahili terms: keep the English loan (glaze, frit, feldspar, UMF, LOI, SG, cone names) with a short Swahili gloss at first use, and give each loan its noun class (9/10 for most) and agreement.',
        'Register: wewe through the verb (singular u-), never ninyi for one reader; buttons as Microsoft Swahili writes them (Hifadhi, Futa, Ghairi).',
        'Numbers as CLDR sw: decimal point (1.5), thousands with a comma (12,500 g), dates 14 Oktoba 2026, the 24-hour clock (20:00), never Swahili time (saa mbili usiku), which the check reads as 2.',
        'Plural forms: `one` (1 only) and `other`, as English; Swahili marks the plural on the class prefix, so write both in full.',
        'Law terms: "at most", "no more than" isiyozidi / si zaidi ya; "less than" chini ya; "at least" angalau. Keep them apart.',
        'Lead: madini ya risasi (lead, Pb) at first use; risasi alone also means a bullet. Lead, barium and silica warnings never softened.'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/sw.md; the English loans and their noun classes as it gives them.',
        'Register: wewe through the verb; buttons as the style sheet gives them.',
        'Numbers: 1.5; 12,500 g; 1222 °C as the English writes it; 14 Oktoba 2026; 20:00 on the 24-hour clock, never Swahili time.',
        'Plural forms: `one` and `other`, each written in full with its class prefix.',
        'Law terms: "at most" isiyozidi / si zaidi ya, never chini ya ("less than"). Cones as Orton. Lead (madini ya risasi, Pb), barium and silica warnings as strong as the English; no added lazima, kamwe, daima.'
      ],
      review: [
        'Swahili: "at most" and "no more than" are isiyozidi / si zaidi ya, never chini ya. Check every one in the food-contact, silica and safety text.',
        'Swahili: digits 0–9, decimal point, the 24-hour clock (never Swahili time: saa mbili for 20:00 is a wrong figure); plural forms with the right class agreement.',
        'Swahili: lead named madini ya risasi (lead, Pb), never risasi alone; warnings not softened; no lazima, kamwe or daima the English lacks.'
      ],
      backtranslate: [
        'isiyozidi and si zaidi ya mean "at most" (the limit itself passes); chini ya means "less than" (it does not). Translate each back exactly as it reads.',
        'Words of emphasis and obligation (lazima, kamwe, daima, inapaswa) are translated back as strongly as they read.',
        'A time written in Swahili time (saa mbili) is a difference from the English figure: report it.'
      ]
    }
  },
  am: {
    language: 'Amharic',
    country: 'Ethiopia',
    region: 'ET',
    shops:
      'lib/regions has no Ethiopia region yet (its emergency number is not confirmed). Ethiopian studio supplies are sold in English; read what the bag prints, and Ethiopian craft sources (traditional pottery, ሸክላ ሥራ) for the everyday words (ሸክላ, ሸክላ ሠሪ, እቶን, ማቃጠል).',
    termbank:
      "the Amharic dictionaries (Kesate Birhan Tesema's የአማርኛ መዝገበ ቃላት; Addis Ababa University's Ethiopian Languages Research Center), and Ethiopian school chemistry texts in Amharic for element and oxide names",
    kilns:
      "Ethiopian technical colleges' and Addis Ababa University's Alle School of Fine Arts and Design pages, which write kiln words in English: give the Amharic everyday word (እቶን, never ምድጃ, which is a cooking stove) and keep the English loan where Amharic has none.",
    law: "Ethiopia's laws (Federal Negarit Gazette, published in Amharic and English): the Amharic words for occupational safety, dust and poison as the Gazette writes them, never added figures; no Ethiopian emergency number is confirmed, so name none. Where the English names EU law (Directive 84/500/EEC, CLP), describe it plainly, keeping the number;",
    terms:
      'the term banks of Amharic ({TERMBANK}); IATE has no Amharic. For software conventions (register, buttons, punctuation), the Microsoft Amharic style guide and terminology.',
    notes: {
      glossary: [
        'Style sheet: docs/translations/am.md exists already (start from it; add, do not rewrite). Every row with no source read is **Native check**. Amharic has the plain notice: write that the English stays one click away.',
        'Ethiopic script (U+1200–137F), NFC; words separated by spaces, never the old divider ፡. Punctuation: ። ends every sentence (never a Latin "."), ፣ between items and clauses, ፤ for a semicolon, ? and ! Latin, «…» for quotations.',
        'Glaze chemistry has no Amharic terms: keep the English loan in Ethiopic letters with the English in brackets at first use (ግላዝ (glaze), ፍሪት (frit)), and UMF, LOI, SG, Orton and formulas in Latin.',
        'Register: the polite, gender-neutral እርስዎ forms everywhere (ይምረጡ, ያስቀምጡ), never አንተ/አንቺ.',
        'Numbers: digits 0–9, never Ethiopic numerals (፩ ፪ ፫); decimal point, thousands with a comma; Gregorian dates as the app prints them (14 ኦክቶበር 2026), never the Ethiopian calendar; the 24-hour clock (20:00), never Ethiopian time (ከምሽቱ 2 ሰዓት), which the check reads as 2.',
        'Plural forms: CLDR am `one` covers 0 and 1: `one` keeps `#`; where the English `one` has no `#`, add `=1` and keep `one` with `#`.',
        'Law terms: "at most", "no more than" ቢበዛ / ከ… ያልበለጠ; "less than" ከ… ያነሰ; "at least" ቢያንስ. Keep them apart.',
        'Lead is እርሳስ, which also means a pencil: write እርሳስ (lead, Pb) at first use on each page and keep (Pb) in every warning. Lead, barium and silica warnings never softened.'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/am.md. Ethiopic script; ። ends every sentence, ፣ for commas, ፤ for semicolons; never ፡ between words.',
        'Register: the polite እርስዎ forms; buttons as the style sheet gives them.',
        'Numbers: digits 0–9 only, never Ethiopic numerals; 1.5; 12,500 g; Gregorian dates; 20:00 on the 24-hour clock, never Ethiopian time or the Ethiopian calendar.',
        'Plural forms: `one` keeps `#` (it shows for 0); `=1` where the English `one` has no `#`.',
        'Never put a prefix or suffix (የ-, በ-, -ን) on a placeholder; put a noun before it.',
        'Law terms: "at most" ቢበዛ / ከ… ያልበለጠ, never ከ… ያነሰ ("less than"). Cones as Orton. Lead as እርሳስ (lead, Pb); warnings as strong as the English; no added ሁልጊዜ, በፍጹም, ግዴታ.'
      ],
      review: [
        'Amharic: "at most" and "no more than" are ቢበዛ / ከ… ያልበለጠ, never ከ… ያነሰ. Check every one in the food-contact, silica and safety text.',
        'Amharic: ። at the end of every sentence, never a Latin "."; ፣ and ፤; no ፡ word divider; NFC.',
        'Amharic: digits 0–9 only, never ፩ ፪ ፫; no Ethiopian calendar years or Ethiopian time; plural `one` keeps `#`, with `=1` where needed.',
        'Amharic: lead written እርሳስ (lead, Pb), never እርሳስ alone in a warning; a kiln is እቶን, never ምድጃ; glaze ግላዝ, never ቀለም; polite እርስዎ forms throughout.'
      ],
      backtranslate: [
        'ቢበዛ and ከ… ያልበለጠ mean "at most" (the limit itself passes); ከ… ያነሰ means "less than" (it does not). Translate each back exactly as it reads.',
        'እርሳስ may read as "pencil": if a sentence about lead reads so, report it.',
        'Words of emphasis and obligation (ሁልጊዜ, በፍጹም, ግዴታ, አለበት) are translated back as strongly as they read.',
        'A time in Ethiopian time or a date in the Ethiopian calendar is a difference from the English figure: report it.'
      ]
    }
  },
  // Round 10's waves L3 and L4 (scratch/round10/c-l34): Afrikaans (standard notice), Hausa and Yoruba (L3), Zulu,
  // Igbo and Somali (L4), and Quechua (with extra review, the owner's decision), all but Afrikaans with the plain
  // notice. Glaze chemistry is taught in English in all the African ones (Afrikaans has its own words), and in
  // Spanish for Quechua, so most technical terms are loans.
  af: {
    language: 'Afrikaans',
    country: 'South Africa and Namibia',
    region: 'ZA',
    shops:
      'lib/regions/suppliers.js lists South African shops, which sell in English; read what the bag prints, and Afrikaans pottery books and Ceramics Southern Africa pages for the Afrikaans words (glasuur, oond, erdewerk, steengoed, veldspaat).',
    termbank:
      "the Taalkommissie's Afrikaanse Woordelys en Spelreëls (AWS) and the Verklarende Handwoordeboek van die Afrikaanse Taal (HAT); the Dutch sheet docs/translations/nl.md as a cross-check, never a source",
    kilns:
      "South African potters' and kiln makers' pages (mostly English) and Afrikaans hobby books: the Afrikaans word where one is in use (oond, glasuurbak, biskwietbak), never the Dutch one where Afrikaans differs.",
    law: "South Africa's laws are published in English (the Hazardous Chemical Agents Regulations, Occupational Health and Safety Act): give the Afrikaans words for their ideas, never added figures; who to call only as lib/regions/safety.js prints it for ZA (10177, 10111, 112; Poisons Information Helpline 0861 555 777). Where the English names EU law (Directive 84/500/EEC, CLP), describe it plainly, keeping the number;",
    terms:
      "the term banks of Afrikaans ({TERMBANK}); IATE has no Afrikaans. For software conventions (register, buttons, punctuation), Microsoft's Afrikaans terminology and style guide.",
    notes: {
      glossary: [
        'Style sheet: docs/translations/af.md exists already (start from it; add, do not rewrite). Mark every row with no source read **Native check**.',
        'Afrikaans has its own ceramics words (glasuur, oond, erdewerk, steengoed, porselein, veldspaat, kaolien, kegel): use them; English loans only where Afrikaans has none (frit, UMF, LOI, SG).',
        'Register: jy, never u; buttons in the imperative (Stoor, Skrap, Kanselleer).',
        'Numbers as CLDR af: decimal comma (1,5), thousands with a non-breaking space (U+00A0: 12 500 g), four-digit temperatures as the English writes them (1222 °C), the 24-hour clock.',
        'Plural forms: `one` (1 only) and `other`, as English.',
        'Law terms: "at most" hoogstens / nie meer as … nie; "less than" minder as; "at least" ten minste. Keep them apart.',
        'Lead is lood (pencil is potlood): no (Pb) needed beyond the English. Lead, barium and silica warnings never softened.'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/af.md.',
        'Register: jy; buttons as the style sheet gives them; compounds as one word (glasuurresep), hyphen with abbreviations (UMF-waarde).',
        'Numbers: 1,5; 12 500 g with a non-breaking space (U+00A0; a plain space reads as two numbers); 1222 °C as the English writes it; 20:00 on the 24-hour clock.',
        'The double negative (nie … nie) is correct Afrikaans: keep it.',
        'Law terms: "at most" hoogstens, never minder as ("less than"). Cones as Orton (kegel 6). Lead (lood), barium and silica warnings as strong as the English; no added altyd, nooit, moet.'
      ],
      review: [
        'Afrikaans: "at most" and "no more than" are hoogstens / nie meer as … nie, never minder as. Check every one in the food-contact, silica and safety text.',
        'Afrikaans: decimal comma, space for thousands, the 24-hour clock; Afrikaans words where they exist (not Dutch: glasuur, not glazuur); compounds as one word.',
        'Afrikaans: jy throughout; the double negative present where the sentence is negative; warnings not softened.'
      ],
      backtranslate: [
        'hoogstens and nie meer as … nie mean "at most" (the limit itself passes); minder as means "less than" (it does not). Translate each back exactly as it reads.',
        'Words of emphasis and obligation (altyd, nooit, moet, beslis) are translated back as strongly as they read.'
      ]
    }
  },
  ha: {
    language: 'Hausa',
    country: 'Nigeria and Niger',
    region: 'NG',
    shops:
      'lib/regions has no Nigeria region yet (its emergency number is not confirmed). Nigerian studio supplies are sold in English; read what the bag prints, and Hausa craft sources (tukwane, Kano and Zaria potters) for the everyday words (yumɓu, tukunya, gasa, maginiya).',
    termbank:
      "Paul Newman's Modern Hausa–English Dictionary, Roxana Ma Newman's English–Hausa Dictionary and Bargery's Hausa–English Dictionary; Bayero University Kano's Centre for the Study of Nigerian Languages; BBC Hausa's usage for health and science words",
    kilns:
      'Nigerian polytechnics and Ahmadu Bello University pages, which write kiln words in English: keep kiln and cone as loans with a Hausa gloss at first use, and gasa for firing; never murhu (a cooking hearth) alone for a kiln.',
    law: "Nigeria's and Niger's laws are published in English and French: give the Hausa words for their ideas (lafiya a wurin aiki, ƙura, guba), never added figures; no emergency number for Nigeria or Niger is confirmed, so name none. Where the English names EU law (Directive 84/500/EEC, CLP), describe it plainly, keeping the number;",
    terms:
      "the dictionaries of Hausa ({TERMBANK}); IATE has no Hausa. For software conventions, Microsoft's and Google's Hausa interfaces.",
    notes: {
      glossary: [
        'Style sheet: docs/translations/ha.md exists already (start from it; add, do not rewrite). Every row with no source read is **Native check**. Hausa has the plain notice.',
        "Latin script (boko), NFC, with the hooked letters ɓ ɗ ƙ (never b d k) and Nigeria's ʼy (U+02BC + y); tone and vowel length not written.",
        'Glaze chemistry has no Hausa terms: English loans (glaze, kiln, cone, frit, feldspar, UMF, LOI, SG) with a short Hausa gloss at first use.',
        'Register: the imperative (not marked for gender); the plural ku where a pronoun is needed, never ka or ki alone.',
        'Numbers as CLDR ha: decimal point (1.5), thousands with a comma (12,500 g), the 24-hour clock (20:00), never "ƙarfe takwas na dare".',
        'Plural forms: `one` (1 only) and `other`, each written in full (Hausa plurals are often irregular).',
        'Law terms: "at most" bai wuce … ba; "less than" ƙasa da; "at least" aƙalla. Keep them apart.',
        'Lead is darma, which can also mean tin: write darma (lead, Pb) at first use on each page and keep (Pb) in every warning. Lead, barium and silica warnings never softened.'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/ha.md. Hooked letters ɓ ɗ ƙ and ʼy always; NFC.',
        'Register: the imperative; ku where a pronoun is needed; buttons as the style sheet gives them.',
        'Numbers: digits 0–9; 1.5; 12,500 g; 1222 °C as the English writes it; 20:00 on the 24-hour clock.',
        'Plural forms: `one` and `other`, each in full.',
        'Law terms: "at most" bai wuce … ba, never ƙasa da ("less than"). Lead as darma (lead, Pb); warnings as strong as the English; no added dole, ko kaɗan, kullum.'
      ],
      review: [
        'Hausa: "at most" and "no more than" are bai wuce … ba, never ƙasa da. Check every one in the food-contact, silica and safety text.',
        'Hausa: ɓ ɗ ƙ never written as plain b d k; ʼy with U+02BC; NFC; digits 0–9 and the 24-hour clock.',
        'Hausa: lead written darma (lead, Pb), never darma alone in a warning; a kiln is never murhu alone; glaze never fenti; warnings not softened.'
      ],
      backtranslate: [
        'bai wuce … ba means "at most" (the limit itself passes); ƙasa da means "less than" (it does not). Translate each back exactly as it reads.',
        'darma may read as "tin": if a sentence about lead reads so, report it.',
        'Words of emphasis and obligation (dole, ko kaɗan, kullum, wajibi) are translated back as strongly as they read.'
      ]
    }
  },
  yo: {
    language: 'Yoruba',
    country: 'Nigeria',
    region: 'NG',
    shops:
      'lib/regions has no Nigeria region yet. Nigerian studio supplies are sold in English; read what the bag prints, and Yoruba craft sources (Ìlọrin, Abẹ́òkúta potters) for the everyday words (amọ̀, ìkòkò, amọ̀kòkò, sun).',
    termbank:
      "R. C. Abraham's Dictionary of Modern Yoruba and the University of Lagos and Ìbàdàn Yoruba dictionaries; the Yoruba Orthography Committee's standard as Nigerian schools teach it",
    kilns:
      "Obafemi Awolowo University's and Yaba College of Technology's ceramics pages, which write kiln words in English: keep kiln and cone as loans with a Yoruba gloss at first use, and sun / ìsun for firing; never ààrò (a hearth) for a kiln.",
    law: "Nigeria's laws are published in English: give the Yoruba words for their ideas (ààbò níbi iṣẹ́, eruku, májèlé), never added figures; no Nigerian emergency number is confirmed, so name none. Where the English names EU law (Directive 84/500/EEC, CLP), describe it plainly, keeping the number;",
    terms:
      "the dictionaries of Yoruba ({TERMBANK}); IATE has no Yoruba. For software conventions, Google's and Microsoft's Yoruba interfaces.",
    notes: {
      glossary: [
        'Style sheet: docs/translations/yo.md exists already (start from it; add, do not rewrite). Every row with no source read is **Native check**. Yoruba has the plain notice.',
        'Every tone mark and dot written, always, in every word (òjé lead, oje sap); NFC: precomposed letters where Unicode has them, else the dotted letter then the combining tone mark (ẹ́ = ẹ + U+0301).',
        'Glaze chemistry has no Yoruba terms: English loans (glaze, kiln, cone, frit, feldspar, UMF, LOI, SG) with a short Yoruba gloss at first use.',
        'Register: the honorific ẹ for "you", never o.',
        'Numbers: digits 0–9, decimal point (1.5), thousands with a comma (12,500 g), the 24-hour clock (20:00), never Yoruba counting words for a figure.',
        'Plural forms: CLDR yo has only `other`: one form with `#` (àwọn marks a plural without a number).',
        'Law terms: "at most" kò ju … lọ; "less than" kéré sí; "at least" ó kéré tán. Keep them apart.',
        'Lead is òjé: write òjé (lead, Pb) at first use on each page and keep (Pb) in every warning. Lead, barium and silica warnings never softened.'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/yo.md. Full tone marks and dots on every word, NFC.',
        'Register: ẹ; buttons as the style sheet gives them (Fi pamọ́, Pa rẹ́).',
        'Numbers: digits 0–9; 1.5; 12,500 g; 1222 °C as the English writes it; 20:00 on the 24-hour clock.',
        'Plural forms: only `other`, with `#`.',
        'Law terms: "at most" kò ju … lọ, never kéré sí ("less than"). Lead as òjé (lead, Pb); warnings as strong as the English; no added gbọ́dọ̀, láéláé, nígbà gbogbo.'
      ],
      review: [
        'Yoruba: "at most" and "no more than" are kò ju … lọ, never kéré sí. Check every one in the food-contact, silica and safety text.',
        'Yoruba: every word fully tone-marked and dotted (a missing mark is an error, not a style choice); NFC; no Vietnamese letters (ệ, ộ) for ẹ́ / ọ́.',
        'Yoruba: lead written òjé (lead, Pb) in every warning; a kiln is never ààrò; glaze never àwọ̀; ẹ throughout; warnings not softened.'
      ],
      backtranslate: [
        'kò ju … lọ means "at most" (the limit itself passes); kéré sí means "less than" (it does not). Translate each back exactly as it reads.',
        'A word whose tone marks are missing or wrong may read as another word: translate what the marks say, and report it.',
        'Words of emphasis and obligation (gbọ́dọ̀, láéláé, nígbà gbogbo) are translated back as strongly as they read.'
      ]
    }
  },
  zu: {
    language: 'Zulu',
    country: 'South Africa',
    region: 'ZA',
    shops:
      'lib/regions/suppliers.js lists South African shops, which sell in English; read what the bag prints, and Zulu craft sources (ukhamba, KwaZulu-Natal potters) for the everyday words (ubumba, ukubumba, imbiza, ukushisa).',
    termbank:
      "Doke and Vilakazi's Zulu–English Dictionary and the Oxford isiZulu–English school dictionary; PanSALB's isiZulu National Lexicography Unit and the Department of Sport, Arts and Culture's term lists",
    kilns:
      "Durban University of Technology's and KwaZulu-Natal potters' pages, which write kiln words in English: keep i-kiln and i-cone as prefixed loans with a Zulu gloss at first use; never uhhavini (a kitchen oven) for a kiln.",
    law: "South Africa's laws are published in English: give the Zulu words for their ideas (ukuphepha emsebenzini, uthuli, ushevu), never added figures; who to call only as lib/regions/safety.js prints it for ZA (10177, 10111, 112; 0861 555 777). Where the English names EU law (Directive 84/500/EEC, CLP), describe it plainly, keeping the number;",
    terms:
      "the dictionaries and term lists of Zulu ({TERMBANK}); IATE has no Zulu. For software conventions, Microsoft's isiZulu terminology and Google's interface.",
    notes: {
      glossary: [
        'Style sheet: docs/translations/zu.md exists already (start from it; add, do not rewrite). Every row with no source read is **Native check**. Zulu has the plain notice.',
        'Loans, abbreviations and names take their noun prefix with a hyphen and keep their spelling (i-glaze, ama-glaze, i-UMF, ku-cone 6, eNingizimu Afrika); give each loan its class.',
        'Register: the singular (u-) for one reader; buttons in the imperative (Londoloza, Susa, Khansela).',
        'Numbers: digits 0–9, decimal point (1.5), thousands with a comma (12,500 g), the 24-hour clock (20:00).',
        'Plural forms: CLDR zu `one` covers 0 and 1: `one` keeps `#`; where the English `one` has no `#`, add `=1` and keep `one` with `#`.',
        'Law terms: "at most" okungeqile ku-; "less than" ngaphansi kuka-; "at least" okungenani. Keep them apart.',
        'Lead is umthofu: write umthofu (lead, Pb) at first use on each page and keep (Pb) in every warning. Lead, barium and silica warnings never softened.'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/zu.md. Prefixed loans with a hyphen (i-glaze).',
        'Register: the singular u-; buttons as the style sheet gives them.',
        'Numbers: digits 0–9; 1.5; 12,500 g; 1222 °C as the English writes it; 20:00 on the 24-hour clock.',
        'Plural forms: `one` keeps `#` (it shows for 0); `=1` where the English `one` has no `#`.',
        'Never glue a prefix to a placeholder ({name}); put a noun before it.',
        'Law terms: "at most" okungeqile ku-, never ngaphansi kuka- ("less than"). Lead as umthofu (lead, Pb); warnings as strong as the English; no added kumele, nanini, njalo.'
      ],
      review: [
        'Zulu: "at most" and "no more than" are okungeqile ku-, never ngaphansi kuka-. Check every one in the food-contact, silica and safety text.',
        'Zulu: prefixed loans with a hyphen and the right class agreement; plural `one` keeps `#`, with `=1` where needed; digits 0–9.',
        'Zulu: lead written umthofu (lead, Pb) in every warning; a kiln never uhhavini; glaze never upende; warnings not softened.'
      ],
      backtranslate: [
        'okungeqile ku- means "at most" (the limit itself passes); ngaphansi kuka- means "less than" (it does not). Translate each back exactly as it reads.',
        'Words of emphasis and obligation (kumele, nanini, njalo, akufanele) are translated back as strongly as they read.'
      ]
    }
  },
  // Round 15a: isiXhosa, South Africa's second Nguni language after Zulu (docs/translations/xh.md; not live yet).
  xh: {
    language: 'isiXhosa',
    country: 'South Africa',
    region: 'ZA',
    shops:
      'lib/regions/suppliers.js lists two South African shops (Potters Supplies, Cape Pottery Supplies), which sell in English; read what the bag prints, and Xhosa sources for the few everyday words (udongo, imbiza, ukwenza iimbiza, iziko, udonga).',
    termbank:
      "the Xhosa headwords of the English Wiktionary and the Africa Museum's Comparative Bantu Pottery Vocabulary; PanSALB's isiXhosa National Lexicography Unit term lists (no chemistry list found yet) and the DBE Natural Sciences and Technology English and isiXhosa term list (a PDF that needs a text tool)",
    kilns:
      'South African school and university texts write kiln words in English: keep i-kiln and i-cone as prefixed loans; never isitofu (a stove) or iziko (a hearth) for a kiln.',
    law: "South Africa's laws are published in English: give the Xhosa word for an idea only where the glossary gives one, otherwise show English, never added figures; who to call only as lib/regions/safety.js prints it for ZA (10177, 10111, 112; 0861 555 777). Where the English names EU law (Directive 84/500/EEC, CLP), describe it plainly, keeping the number;",
    terms:
      "the Xhosa headwords and term lists of isiXhosa ({TERMBANK}); IATE has no isiXhosa. For software conventions, Microsoft's and Google's isiXhosa interface, where they exist.",
    notes: {
      glossary: [
        'Style sheet: docs/translations/xh.md exists already (start from it; add, do not rewrite). Every row with no source read is **show English**: keep the English word with its gloss. Xhosa has the plain notice.',
        'Loans take their noun prefix: element names joined (ibhoron, ikhalsiyam); other loans and abbreviations with a hyphen (i-glaze, i-UMF, i-kiln). Give each loan its class.',
        'Plural forms: CLDR xh `one` is 1 alone; 0 is `other`. Where the English `one` has no `#`, add `=1`.',
        'Numbers: keep every figure of the English exactly (1.5, 12,500 g, 1222 °C, 20:00); the decimal point.',
        'Lead, barium and silica warnings never softened; lead written in English as (Pb) until a native check gives a word.'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/xh.md. Show English where the page says show English.',
        'Register: the singular u- for one reader; buttons as the English until the style sheet gives them.',
        'Numbers: keep the English figures exactly; 1.5; 12,500 g; 1222 °C; 20:00.',
        'Plural forms: `one` is 1 alone; 0 falls in `other`.',
        'Never glue a prefix to a placeholder ({name}); put a noun before it.'
      ],
      review: [
        'Xhosa: every term the glossary marks show English stays English; no invented Xhosa word for a term with no source.',
        'Xhosa: udongo for clay, never ubumba (a Zulu word); isitofu and iziko never for a kiln.',
        'Xhosa: lead in English as (Pb) in every warning; warnings not softened.'
      ],
      backtranslate: [
        'Translate each Xhosa word back exactly as it reads; a word left in English stays in English in the back-translation.',
        'Words of emphasis and obligation are translated back as strongly as they read.'
      ]
    }
  },
  ig: {
    language: 'Igbo',
    country: 'Nigeria',
    region: 'NG',
    shops:
      'lib/regions has no Nigeria region yet. Nigerian studio supplies are sold in English; read what the bag prints, and Igbo craft sources (Ishiagu, Inyi, Afikpo potters) for the everyday words (ụrọ, ite, ọkpụ ite).',
    termbank:
      "Echeruo's Igbo–English Dictionary and Kay Williamson's Igbo–English Dictionary; the Society for Promoting Igbo Language and Culture's standard orthography and Igbo Metalanguage",
    kilns:
      "the University of Nigeria, Nsukka's ceramics pages, which write kiln words in English: keep kiln and cone as loans with an Igbo gloss at first use; never ekwu (the cooking hearth) for a kiln.",
    law: "Nigeria's laws are published in English: give the Igbo words for their ideas (nchekwa n'ebe ọrụ, uzuzu, nsí), never added figures; no Nigerian emergency number is confirmed, so name none. Where the English names EU law (Directive 84/500/EEC, CLP), describe it plainly, keeping the number;",
    terms:
      "the dictionaries of Igbo ({TERMBANK}); IATE has no Igbo. For software conventions, Google's and Microsoft's Igbo interfaces.",
    notes: {
      glossary: [
        'Style sheet: docs/translations/ig.md exists already (start from it; add, do not rewrite). Every row with no source read is **Native check**. Igbo has the plain notice.',
        'The dotted letters ị ọ ụ ṅ (precomposed, NFC) are letters of their own, never i o u n; tone marks only where two words would be confused in a warning.',
        'Glaze chemistry has no Igbo terms: English loans (glaze, kiln, cone, frit, feldspar, UMF, LOI, SG) with a short Igbo gloss at first use.',
        'Register: the singular gị / imperative for one reader.',
        'Numbers: digits 0–9, decimal point (1.5), thousands with a comma (12,500 g), the 24-hour clock (20:00).',
        'Plural forms: CLDR ig has only `other`: one form with `#`.',
        'Law terms: "at most" agaghị karịa; "less than" erughị; "at least" opekata mpe. Keep them apart.',
        'No settled Igbo word for the metal lead was found: write lead (Pb) as a loan, the symbol in every warning, unless a source gives one. Lead, barium and silica warnings never softened.'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/ig.md. ị ọ ụ ṅ always (precomposed); NFC.',
        'Register: gị / the imperative; buttons as the style sheet gives them (Chekwaa, Hichapụ, Kagbuo).',
        'Numbers: digits 0–9; 1.5; 12,500 g; 1222 °C as the English writes it; 20:00 on the 24-hour clock.',
        'Plural forms: only `other`, with `#`.',
        'Law terms: "at most" agaghị karịa, never erughị ("less than"). Lead as lead (Pb); warnings as strong as the English; no added ga-adịrịrị, mgbe niile, ọ dịghị mgbe.'
      ],
      review: [
        'Igbo: "at most" and "no more than" are agaghị karịa, never erughị. Check every one in the food-contact, silica and safety text.',
        'Igbo: ị ọ ụ ṅ never written as i o u n; precomposed, NFC; digits 0–9 and the 24-hour clock; plural only `other`.',
        'Igbo: lead written with (Pb) in every warning; a kiln never ekwu; warnings not softened.'
      ],
      backtranslate: [
        'agaghị karịa means "at most" (the limit itself passes); erughị means "less than" (it does not). Translate each back exactly as it reads.',
        'A word missing its dots (o for ọ) may read as another word: translate what is written, and report it.',
        'Words of emphasis and obligation (ga-adịrịrị, mgbe niile, ọ dịghị mgbe) are translated back as strongly as they read.'
      ]
    }
  },
  so: {
    language: 'Somali',
    country: 'Somalia, Djibouti, Ethiopia and Kenya',
    region: 'KE',
    shops:
      'lib/regions has only Kenya (KE) of these countries, and no shop in it; studio supplies there are sold in English. Read what the bag prints, and Somali craft sources for the everyday words (dhoobo, dheri, weel, dabqaad).',
    termbank:
      "Zorc and Osman's Somali–English Dictionary and the Somali Academy's word lists; BBC Somali's usage for health and science words",
    kilns:
      'there are no Somali ceramics pages: keep kiln and cone as loans with a Somali gloss at first use, and gub / gubid for firing; never burjiko (a cooking stove) for a kiln.',
    law: "Somalia's, Djibouti's, Ethiopia's and Kenya's laws are not published in Somali: give the Somali words for their ideas (badbaadada shaqada, boodh, sun), never added figures; who to call only as lib/regions/safety.js prints it (Kenya 922); no number elsewhere is confirmed. Where the English names EU law (Directive 84/500/EEC, CLP), describe it plainly, keeping the number;",
    terms:
      "the dictionaries of Somali ({TERMBANK}); IATE has no Somali. For software conventions, Google's and Microsoft's Somali interfaces.",
    notes: {
      glossary: [
        'Style sheet: docs/translations/so.md exists already (start from it; add, do not rewrite). Every row with no source read is **Native check**. Somali has the plain notice.',
        "The 1972 Latin alphabet (c, x, q, dh, kh, sh; the glottal stop as ASCII '), long vowels doubled; NFC.",
        'Glaze chemistry has no Somali terms: English loans (glaze, kiln, cone, frit, feldspar, UMF, LOI, SG) with a short Somali gloss at first use; the article suffix after a hyphen (glaze-ka, UMF-ta).',
        'Register: the singular imperative for one reader.',
        'Numbers: digits 0–9, decimal point (1.5), thousands with a comma (12,500 g), the 24-hour clock (20:00), never "8-da fiidnimo".',
        'Plural forms: `one` (1 only) and `other`, each in full (Somali plurals change the noun).',
        'Law terms: "at most" ugu badnaan / aan ka badnayn; "less than" ka yar; "at least" ugu yaraan. Keep them apart.',
        'Lead is rasaas, which is also bullets and ammunition: write rasaas (lead, Pb) at first use on each page and keep (Pb) in every warning. Lead, barium and silica warnings never softened.'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/so.md.',
        'Register: the singular imperative; buttons as the style sheet gives them (Kaydi, Tirtir, Jooji).',
        'Numbers: digits 0–9; 1.5; 12,500 g; 1222 °C as the English writes it; 20:00 on the 24-hour clock.',
        'Never put the article suffix on a placeholder ({name}-ka); put a noun before it.',
        'Law terms: "at most" ugu badnaan / aan ka badnayn, never ka yar ("less than"). Lead as rasaas (lead, Pb); warnings as strong as the English; no added waa inaad, marnaba, had iyo jeer.'
      ],
      review: [
        'Somali: "at most" and "no more than" are ugu badnaan / aan ka badnayn, never ka yar. Check every one in the food-contact, silica and safety text.',
        'Somali: the 1972 spelling (c, x, dh; long vowels doubled); digits 0–9 and the 24-hour clock; article suffixes after a hyphen on loans.',
        'Somali: lead written rasaas (lead, Pb) in every warning; a kiln never burjiko; glaze never rinji; warnings not softened.'
      ],
      backtranslate: [
        'ugu badnaan and aan ka badnayn mean "at most" (the limit itself passes); ka yar means "less than" (it does not). Translate each back exactly as it reads.',
        'rasaas may read as "bullets": if a sentence about lead reads so, report it.',
        'Words of emphasis and obligation (waa inaad, marnaba, had iyo jeer) are translated back as strongly as they read.'
      ]
    }
  },
  qu: {
    language: 'Quechua',
    country: 'Peru and Bolivia',
    region: 'PE',
    shops:
      'lib/regions has no Peru or Bolivia region yet. Andean studio supplies are sold in Spanish: read what the bag prints (esmalte, feldespato, caolín, frita), docs/translations/es-419.md for the Spanish terms, and Quechua sources for the everyday words (mitu, manka, saña, ruphachiy).',
    termbank:
      "the Academia Mayor de la Lengua Quechua's Diccionario Quechua–Español–Quechua (Cusco) and Peru's Ministry of Education's Manual de escritura quechua sureño (the official three-vowel alphabet); docs/translations/es-419.md for the Spanish loans",
    kilns:
      "Peruvian and Bolivian potters (Pucará, Quinua, Chulucanas) write kiln words in Spanish: keep horno, cono and the other Spanish terms as loans, with Quechua suffixes joined to them (hornopi); ruphachiy for firing; never q'uncha (the kitchen hearth) for a kiln.",
    law: "Peru's and Bolivia's laws are published in Spanish (Quechua editions exist of the constitutions only): give the Quechua words for their ideas, with the Spanish term in brackets where needed, never added figures; no emergency number for Peru, Bolivia or Ecuador is confirmed, so name none. Where the English names EU law (Directive 84/500/EEC, CLP), describe it plainly, keeping the number;",
    terms:
      "the term banks of Quechua ({TERMBANK}); IATE has no Quechua. For software conventions, Microsoft's Quechua (Peru) language pack and Google's Quechua interface.",
    notes: {
      glossary: [
        "Style sheet: docs/translations/qu.md exists already (start from it; add, do not rewrite). Every row with no source read is **Native check**. Quechua has the plain notice and, by the owner's decision, extra review.",
        "Southern Quechua, Cusco-Collao (aspirates and ejectives written: ph, qh, p', q'), in Peru's official three-vowel alphabet (a i u; e and o only in Spanish loans and names). Ayacucho forms only in Notes.",
        'Glaze chemistry has no Quechua terms: Spanish loans as docs/translations/es-419.md gives them (esmalte, horno, cono, frita, feldespato), never English ones; Quechua suffixes join a loan directly (esmaltekuna) and an abbreviation or number after a hyphen (UMF-ta, cono 6-kama).',
        'Register: the singular imperative -y for buttons (Waqaychay, Pichay); polite -ykuy in requests.',
        'Evidentials: the direct -mi / -n for the app\'s facts; never the reportative -si ("they say") in a safety warning.',
        'Numbers: digits 0–9, figures as the English writes them (1.5; 12,500 g; 1222 °C), the 24-hour clock (20:00).',
        'Plural forms: `one` (1 only) and `other` (CLDR qu); -kuna not after a number.',
        'Law terms: "at most" … kama (aswanqa); "less than" … manta pisi; "at least" pisimanta pisi. Keep them apart, with the Spanish (como máximo, menos de, como mínimo) in brackets where the sentence is a limit.',
        'Lead is titi (also tin in some areas): write titi (plomo, Pb) at first use on each page and keep (Pb) in every warning. Poison is miyu, never bare hampi (medicine). Lead, barium and silica warnings never softened.'
      ],
      translate: [
        "Style sheet and glossary: docs/translations/qu.md. Southern Quechua, Cusco-Collao, three-vowel spelling; the ejectives' apostrophe ASCII '.",
        'Spanish loans for glaze terms (esmalte, horno, cono), never English; suffixes as the style sheet gives them; never a suffix glued to a placeholder.',
        'Numbers: digits 0–9; figures as the English writes them; 20:00 on the 24-hour clock.',
        'Plural forms: `one` and `other`, each in full.',
        'The direct evidential -mi / -n in safety text, never -si.',
        'Law terms: "at most" … kama, never … manta pisi ("less than"), with (como máximo) in brackets. Lead as titi (plomo, Pb); poison miyu; warnings as strong as the English; no added ama hayk\'aqpas, sapa kuti, hinapuni.'
      ],
      review: [
        'Quechua: "at most" and "no more than" are … kama (como máximo), never … manta pisi. Check every one in the food-contact, silica and safety text.',
        "Quechua: Southern Quechua, Cusco-Collao; three vowels (e, o only in Spanish loans); ejectives with ASCII '; Spanish loans, not English; digits 0–9.",
        'Quechua: lead written titi (plomo, Pb) in every warning; poison miyu, never hampi; no reportative -si in a warning; warnings not softened.',
        'Quechua (extra review): a second reviewer reads every safety and food-contact part on its own.'
      ],
      backtranslate: [
        '… kama means "up to, at most" (the limit itself passes); … manta pisi means "less than" (it does not). Translate each back exactly as it reads.',
        'hampi means medicine: if a warning about poison reads so, report it. The reportative -si ("they say") in a warning is a difference: report it.',
        'titi may read as "tin": if a sentence about lead reads so, report it.',
        "Words of emphasis and obligation (ama hayk'aqpas, sapa kuti, -na-n) are translated back as strongly as they read."
      ]
    }
  },
  // Round 15a (docs/round-15-plan.md): Punjabi in Shahmukhi (Pakistan), Sindhi (Pakistan), Cebuano (Philippines).
  'pa-Arab': {
    language: 'Punjabi (Shahmukhi)',
    country: 'Pakistan',
    region: 'PK',
    shops:
      "Pakistani suppliers of glaze materials, kilns and clay to potters: the category and product pages of the shops in Punjabi and Urdu as printed on the bag (materials, frits, oxides, stains, clays, glazes, kilns), and the makers whose materials they sell. Lahore and Multan potters' studio pages and any Punjabi-language pottery pages found. lib/regions/suppliers.js lists no Pakistani shop yet, so the shops must be found first. Most shops print English names (frit, glaze, kiln), so write down what each one prints.",
    termbank:
      "Punjab Textbook Board and the Punjabi (Shahmukhi) science and art texts, the Punjabi Adabi Board (Lahore) and its term lists, the National Language Authority (Qaumi Zaban, Pakistan), the Pakistan Standards and Quality Control Authority, and Punjabi Wikipedia's ceramics articles; for software conventions (register, buttons, punctuation), Microsoft's and Google's Punjabi interface pages for Shahmukhi, where they exist.",
    kilns:
      "Pakistani and Lahore kiln makers' and dealers' catalogues and manuals for electric and gas kilns, the shops' kiln pages, and university and art-school ceramics course pages in Punjab; they give the words for kiln parts, controllers and firing steps. Keep Urdu kiln words (bhatti) only where a Punjabi source uses them.",
    law: "Pakistan's law as its official texts print it (the Gazette of Pakistan, the Punjab OSH rules and the Punjab Occupational Safety and Health Act, the national Pakistan Standards): the Occupational Safety and Health standards for silica and dust (see lib/regions/workplace.js for the figures used), the poison centres and the emergency number lib/regions/safety.js prints for PK. Where the English names EU law (Directive 84/500/EEC, CLP) there is no Punjabi text: describe it plainly with the number kept. Food-contact rules: none confirmed for PK (lib/regions/food.js), so the English says so.",
    terms:
      'the Punjabi (Shahmukhi) term lists and textbooks ({TERMBANK}); Urdu science terms from the National Language Authority are a fallback only where a Punjabi source uses the Urdu word. For software conventions, Microsoft and Google interface guides for Punjabi (Shahmukhi) where they exist. Where a term has no Punjabi source, the English is kept (show English).',
    notes: {
      glossary: [
        'Follow docs/translations/ur.md (Urdu, Pakistan, right to left, Nastaliq) and docs/translations/pa.md (Punjabi in Gurmukhi, India) as the models: the same Pakistani sources where they overlap, with the Shahmukhi terms kept apart from Gurmukhi\'s. Terms come first from what Pakistani shops print, then Punjabi (Shahmukhi) textbooks and Wikipedia, then Urdu sources a Punjabi writer would use. Most ceramics words have no Punjabi source read: keep the English (show English) and say so. Mark rows with no source "No source" and rows for a native potter **Native check**.',
        'Script: Arabic letters as Shahmukhi writes them (the Punjabi letters ݙ, ݜ, ݨ, ݭ, ݯ and the rest of the Shahmukhi set), right to left; Latin words and figures keep their direction in running text. Say which Unicode letters the style sheet uses and which the Urdu page uses.',
        "Digits: write 0 to 9 in the translation (the app writes each region's digits itself when it formats a number), as Urdu does. Intl gives pa-Arab Arabic-Indic digits by default: note that the app's choice is made at go-live, not here.",
        'Plural forms: CLDR gives `one` (0 and 1, as Intl.PluralRules reports) and `other`. Write both forms; the noun after a number follows the style sheet.',
        'Cones, specific gravity, numbers and dates, the formal register, and "at most", "less than" and "at least" as docs/translations/ur.md and fil.md give them: no figure the English lacks, no converted units, no added SK or Orton equivalents, density in g/cm³ only as the English gives it. The numbers check rejects every one.',
        "Pitfalls to settle: glaze vs enamel vs varnish (show English for glaze unless a source gives a word); frit vs flux; kiln vs oven; bisque vs raw; earthenware, stoneware, porcelain; whiting vs lime; the material vs the oxide; respirator vs ventilator; the app's guides vs a kiln's manual: two different words. Punjabi-Shahmukhi and Urdu share many words: where they differ, use the Punjabi one."
      ]
    }
  },
  sd: {
    language: 'Sindhi',
    country: 'Pakistan',
    region: 'PK',
    shops:
      'Pakistani suppliers of glaze materials, kilns and clay to potters, in Sindh (Karachi and Hyderabad studios, and online sellers): the category and product pages of the shops in Sindhi, Urdu or English as printed on the bag (materials, frits, oxides, stains, clays, glazes, kilns), and the makers whose materials they sell. lib/regions/suppliers.js lists no Pakistani shop yet, so the shops must be found first. Most shops print English names (frit, glaze, kiln), so write down what each one prints.',
    termbank:
      "the Sindhi Language Authority (Sindhi Boli Authority, Hyderabad) and its term lists and dictionaries, the Sindhi Adabi Board and its textbooks for Sindhi-medium science, the Sindhi Wikipedia's ceramics articles, and the Pakistan Standards and Quality Control Authority's catalogue; for software conventions (register, buttons, punctuation), Microsoft's and Google's Sindhi interface pages, where they exist.",
    kilns:
      "Pakistani kiln makers' and dealers' catalogues and manuals for electric and gas kilns sold in Sindh, the shops' kiln pages, and pottery and art-school course pages in Sindh; they give the words for kiln parts, controllers and firing steps. Keep Urdu kiln words only where a Sindhi source uses them.",
    law: "Pakistan's law as its official texts print it (the Gazette of Pakistan, the Sindh Occupational Safety and Health Act and the Sindh Gazette, the national Pakistan Standards): the occupational standards for silica and dust (see lib/regions/workplace.js for the figures used), the poison centres and the emergency number lib/regions/safety.js prints for PK. Where the English names EU law (Directive 84/500/EEC, CLP) there is no Sindhi text: describe it plainly with the number kept. Food-contact rules: none confirmed for PK (lib/regions/food.js), so the English says so.",
    terms:
      'the Sindhi term lists and textbooks ({TERMBANK}); Urdu science terms are a fallback only where a Sindhi source uses the Urdu word. For software conventions, Microsoft and Google interface guides for Sindhi where they exist. Where a term has no Sindhi source, the English is kept (show English).',
    notes: {
      glossary: [
        'Follow docs/translations/ur.md (Urdu, Pakistan, right to left) as the model, with the Sindhi sources kept apart from Urdu\'s: Sindhi has letters Urdu lacks (ڄ, ڏ, ڱ, ڳ and the rest of the Sindhi set), so say which letters the style sheet uses. Terms come first from what Sindh\'s shops print, then Sindhi textbooks and Wikipedia, then Urdu sources only where a Sindhi writer would use the word. Most ceramics words have no Sindhi source read: keep the English (show English) and say so. Mark rows with no source "No source" and rows for a native potter **Native check**.',
        'Script: Arabic-based Sindhi letters, right to left; Latin words and figures keep their direction in running text.',
        "Digits: write 0 to 9 in the translation (the app writes each region's digits itself when it formats a number). Intl gives sd Arabic-Indic digits by default: note that the app's choice is made at go-live, not here.",
        'Plural forms: CLDR gives `one` and `other`, each in full, and the noun after a number follows the style sheet.',
        'Cones, specific gravity, numbers and dates, the formal register, and "at most", "less than" and "at least" as docs/translations/ur.md and fil.md give them: no figure the English lacks, no converted units, no added SK or Orton equivalents. The numbers check rejects every one.',
        "Pitfalls to settle: glaze vs enamel vs varnish (show English for glaze unless a source gives a word); frit vs flux; kiln vs oven; bisque vs raw; earthenware, stoneware, porcelain; whiting vs lime; the material vs the oxide; respirator vs ventilator; the app's guides vs a kiln's manual: two different words."
      ]
    }
  },
  ceb: {
    language: 'Cebuano',
    country: 'Philippines',
    region: 'PH',
    shops:
      "Philippine suppliers of glaze materials, kilns and clay to potters in the Visayas and Mindanao, and the Cebu studios: the shops' category and product pages in Cebuano, Filipino or English as printed on the bag (materials, frits, oxides, stains, clays, glazes, kilns). The shops lib/regions/suppliers.js lists for the Philippines (Tahanan Pottery, Odangputik Pottery) are the first to read; then any Cebu or Visayan potters' pages. Most shops print English names (frit, glaze, kiln), so write down what each one prints.",
    termbank:
      "the Sugbo or Cebuano dictionaries and term lists (the Cebuano Wikipedia's ceramics and chemistry articles, the Cebuano Wikipedia's Seramika article, if present), the Komisyon sa Wikang Filipino's dictionary for shared words, DepEd's and DOST's Cebuano-medium or Visayan-medium science texts where they exist, and the Philippine National Standards as the Bureau of Product Standards catalogues them; for software conventions (register, buttons, spelling), the Cebuano pages of Google and Microsoft where they exist.",
    kilns:
      "Philippine kiln builders' and dealers' catalogues and the DOST kiln projects' pages, TESDA course pages on ceramics, and the shops' kiln pages; they give the words for kiln parts, controllers and firing steps. Give each word its Cebuano source, or show English; Filipino kiln words (hurno, pugon) are not Cebuano unless a Cebuano source uses them.",
    law: 'Philippine law as the official sources print it (lawphil.net, the Official Gazette, the DOLE and DOH websites): the Occupational Safety and Health Standards, DOLE (Rule 1070, Table 8a: the silica limit read in the Internet Archive copy, see lib/regions/workplace.js), the Department of Health and the National Poison Management and Control Center (UP-PGH, (02) 8524 1078), the 911 emergency number, and the safety data sheet rules as the DOLE and DTI print them. Where the English names EU law (Directive 84/500/EEC, CLP) there is no Cebuano text: name it as the Philippine sources do, or describe it plainly with the number kept. Food-contact rules: none confirmed for PH (lib/regions/food.js), so the English says so.',
    terms:
      'the Cebuano term lists and dictionaries ({TERMBANK}); the Filipino terms of the Filipino page (docs/translations/fil.md) are a fallback only where a Cebuano source uses the Filipino word. For software conventions, Google and Microsoft help pages in Cebuano where they exist. Where a term has no Cebuano source, the English is kept (show English), since Cebuano technical writing often uses English terms.',
    notes: {
      glossary: [
        'Follow docs/translations/fil.md (Filipino, the Philippines) as the model: the same Philippine law and shops, with Cebuano\'s own words kept apart from Filipino\'s. Where a Cebuano word and its Filipino counterpart differ, use the Cebuano one and note the Filipino in the row. Terms come first from what the shops print, then Cebuano Wikipedia and Cebuano texts, then Filipino only where no Cebuano source exists and a Cebuano writer would use it. Most ceramics words have no Cebuano source read: keep the English (show English) and say so. Mark rows with no source "No source" and rows for a native potter **Native check**.',
        'Plural forms: CLDR gives `one` and `other` for Cebuano, as Intl.PluralRules reports. Write both forms in full; a number takes no article or linker that the English lacks.',
        'Numbers: decimal point and thousands comma as English (1.5, 1,000), four-digit temperatures ungrouped (1222 °C), percent with no space, dates with the month named as the English writes them. No rule may ask for figures the English lacks: no added SK or Orton equivalents, no converted units. The numbers check rejects every one.',
        'Cones: Orton cones are named Orton wherever the English says Orton; SK cones are SK as printed; Seger only where the English says Seger. "One number hotter/cooler", never higher or lower (no source read: Native check).',
        'Specific gravity: no Cebuano source read for the term; show English for "specific gravity (SG)" unless a source gives a word, with the English figure. Never density in kg/m³ or a litre weight.',
        "Pitfalls to settle: glaze vs coating/paint/enamel (show English for glaze); frit vs flux; kiln vs oven; bisque vs raw; earthenware, stoneware, porcelain (show English); the material vs the oxide; whiting vs lime; respirator vs ventilator; the app's guides vs a kiln's manual: two different words (no source read: Native check)."
      ]
    }
  },
  // Round 15a (docs/round-15-plan.md): Kinyarwanda (Rwanda) and Shona (Zimbabwe), with the plain notice.
  rw: {
    language: 'Kinyarwanda',
    country: 'Rwanda',
    region: 'RW',
    shops:
      'Rwandan suppliers of glaze materials, kilns and clay to potters: lib/regions/suppliers.js lists no Rwandan shop yet (RW: none), so the shops must be found first: the studio and craft shops of Kigali and the Rwanda Handicraft shops, and any online seller of ceramics materials that ships to Rwanda. Write down what each one prints, mostly English and French names (frit, glaze, kiln; frite, émail, four).',
    termbank:
      "the Rwanda Language Board (Urwego rw'Ururimi, formerly the Rwanda Academy of Language and Culture) and its Kinyarwanda term lists, the Kinyarwanda Wikipedia's ceramics and chemistry articles, Rwanda Education Board's science textbooks in Kinyarwanda, and the Rwanda Standards Board's catalogue; for software conventions (register, buttons, spelling), the Kinyarwanda pages of Google and Microsoft, where they exist.",
    kilns:
      "kiln makers' and dealers' catalogues for electric and gas kilns sold in East Africa, the shops' kiln pages, and Rwandan vocational and university ceramics course pages; they give the words for kiln parts, controllers and firing steps. Kinyarwanda kiln words only where a Kinyarwanda source uses them.",
    law: "Rwanda's law as its official texts print it (the Official Gazette of the Republic of Rwanda, the Ministry of Labour's occupational safety rules, the Rwanda Standards Board): the occupational silica and dust limits (see lib/regions/workplace.js: Rwanda has none, so the English says so), the Ministry of Health's emergency and ambulance numbers as lib/regions/safety.js prints them for RW. Where the English names EU law (Directive 84/500/EEC, CLP) there is no Kinyarwanda text: describe it plainly with the number kept. Food-contact rules: none confirmed for RW (lib/regions/food.js), so the English says so.",
    terms:
      'the Kinyarwanda term lists and textbooks ({TERMBANK}); French is the second official language and a fallback only where a Kinyarwanda source uses the French word. For software conventions, Google and Microsoft Kinyarwanda interface pages where they exist. Where a term has no Kinyarwanda source, the English is kept (show English).',
    notes: {
      glossary: [
        'Follow docs/translations/xh.md and zu.md (the plain-notice African languages) as the model, with the Kinyarwanda sources kept apart from theirs. Terms come first from the Rwandan shops\' printed names and Kinyarwanda texts, then the Kinyarwanda Wikipedia and the Language Board\'s lists. Most ceramics words have no Kinyarwanda source read: keep the English (show English) and say so. Mark rows with no source "No source" and rows for a native potter **Native check**.',
        'Noun classes: Kinyarwanda nouns take a class prefix (umu-, aba-, ibi-, ama-, ubu-); a loan takes its prefix as the sources give it (for example, the element names), and every row names its class.',
        'Numbers: 0 to 9 digits, CLDR decimal comma (1,5) and grouping dot (1.000, with four-digit temperatures ungrouped: 1222 °C), percent with no space, dates with the month named as the English writes them. No rule may ask for figures the English lacks. The numbers check rejects every one.',
        'Plural forms: CLDR gives `one` and `other` for Kinyarwanda, as Intl.PluralRules reports (check it). Write both forms in full, with an `=1` form where `one` covers 0.',
        'Cones: Orton cones are named Orton wherever the English says Orton; SK cones are SK as printed; Seger only where the English says Seger. "One number hotter/cooler", never higher or lower (no source read: Native check).',
        'Specific gravity: no Kinyarwanda source read for the term; show English for "specific gravity (SG)" unless a source gives a word, with the English figure. Never density in kg/m³ or a litre weight.'
      ]
    }
  },
  sn: {
    language: 'Shona',
    country: 'Zimbabwe',
    region: 'ZW',
    shops:
      'Zimbabwean suppliers of glaze materials, kilns and clay to potters: lib/regions/suppliers.js lists no Zimbabwean shop yet (ZW: none), so the shops must be found first: studios and craft shops in Harare and Bulawayo, and any online seller of ceramics materials that ships to Zimbabwe. Write down what each one prints, mostly English names (frit, glaze, kiln).',
    termbank:
      "the Zimbabwe Ministry of Primary and Secondary Education's Shona-medium science texts and term lists, the Shona Wikipedia's ceramics and chemistry articles, the Zimbabwe Language Council's (Zimbabwe National Language Policy) term lists, the Standards Association of Zimbabwe's catalogue, and the Shona dictionaries (the Shona Dictionary, Mutungamiri); for software conventions (register, buttons, spelling), the Shona pages of Google and Microsoft, where they exist.",
    kilns:
      "kiln makers' and dealers' catalogues for electric and gas kilns sold in southern Africa, the shops' kiln pages, and Zimbabwean vocational and university ceramics course pages; they give the words for kiln parts, controllers and firing steps. Give each word its Shona source, or show English.",
    law: "Zimbabwe's law as its official texts print it (the Government Gazette, the Occupational Safety and Health Act and the Standards Association of Zimbabwe): the occupational silica and dust limits (see lib/regions/workplace.js: Zimbabwe has none, so the English says so), the emergency numbers lib/regions/safety.js prints for ZW. Where the English names EU law (Directive 84/500/EEC, CLP) there is no Shona text: describe it plainly with the number kept. Food-contact rules: none confirmed for ZW (lib/regions/food.js), so the English says so.",
    terms:
      'the Shona term lists and textbooks ({TERMBANK}); English is the official language, so the English term is kept wherever a Shona source does not give one (show English). For software conventions, Google and Microsoft Shona interface pages where they exist.',
    notes: {
      glossary: [
        'Follow docs/translations/zu.md and xh.md (the plain-notice African languages) as the model, with the Shona sources kept apart from theirs. Terms come first from the Zimbabwean shops\' printed names and Shona texts, then the Shona Wikipedia and the term lists. Most ceramics words have no Shona source read: keep the English (show English) and say so. Mark rows with no source "No source" and rows for a native potter **Native check**.',
        'Noun classes: Shona nouns take class prefixes (mu-, va-, chi-, zvi-, ma-); a loan takes its prefix as the sources give it, and every row names its class.',
        'Numbers: 0 to 9 digits, decimal point and thousands comma as the English writes them (1.5, 1,000), four-digit temperatures ungrouped (1222 °C), percent with no space, dates with the month named as the English writes them. No rule may ask for figures the English lacks. The numbers check rejects every one.',
        'Plural forms: CLDR gives `one` and `other` for Shona, as Intl.PluralRules reports (check it). Write both forms in full, with an `=1` form where `one` covers 0.',
        'Cones: Orton cones are named Orton wherever the English says Orton; SK cones are SK as printed; Seger only where the English says Seger. "One number hotter/cooler", never higher or lower (no source read: Native check).',
        'Specific gravity: no Shona source read for the term; show English for "specific gravity (SG)" unless a source gives a word, with the English figure. Never density in kg/m³ or a litre weight.'
      ]
    }
  },
  // Round 15b (docs/round-15-plan.md): Ukrainian (UA to build), Hebrew (IL to build), Armenian (AM to build),
  // Kurmanji Kurdish (TR in app; IQ/IR/SY to build), and Sorani Kurdish (IQ/IR to build).
  uk: {
    language: 'Ukrainian',
    country: 'Ukraine',
    region: 'UA',
    shops:
      'Ukrainian pottery suppliers and raw-material sellers: Ceramist (ceramist.com.ua: глазурі, фрити, каоліни, пігменти, пічне обладнання), ClayLab (claylab.shop: компоненти для мас і глазурей, каолін, глазурі, ангоби), and domestic mineral producers (ДП «Шпат», AKW Ukrainian Kaolin Company); record what is printed on the bag (польовий шпат, кварц, крейда, фрита) and whether cones are sold as піроскопи or конуси Ортона.',
    termbank:
      'Ukrainian Wikipedia ceramics and chemistry articles (Полива, Шлікер, Фрита, Утильний випал), DSTU / ДСТУ ISO ceramic and occupational-safety standards, Ukrainian Technical University (KPI) ceramics teaching pages, and the Ukrainian Language Information Fund dictionaries (lcorp.ulif.org.ua).',
    kilns:
      'Ukrainian kiln dealers (Ceramist пічне обладнання, муфельні печі) and studio guides (Lihtaryk, Rezon): record terms for kiln parts, controllers, thermocouple, утильний/бісквітний випал and политий випал.',
    law: 'Ukrainian law (zakon.rada.gov.ua, moz.gov.ua): Order of the Ministry of Health of Ukraine No. 2373 of 29.12.2022 implementing Directive 84/500/EEC on ceramic articles in contact with food (міграція свинцю та кадмію), occupational hygiene limits (ДСанПіН / ГДК for кристалічний кремнезем / силікоз), GHS / СГС safety data sheets (Паспорт безпеки, сигнальні слова Небезпека / Увага), and Ukrainian emergency numbers (103, 112) when region data for UA is built (mark unverified numbers until confirmed on official pages).',
    terms:
      'Ukrainian ceramics sources and term lists ({TERMBANK}); IATE has no Ukrainian. For software conventions (register, buttons, «…» guillemets, sentence case), the Microsoft Ukrainian Localization Style Guide and Google Ukrainian Help (Двоетапна перевірка).',
    notes: {
      glossary: [
        'Cyrillic script, Unicode NFC. Follow Ukrainian Wikipedia, Ceramist, ClayLab, and Order No. 2373 of 29.12.2022 where attested; mark unattested rows No source and **Native check**.',
        'Plural forms: CLDR `uk` has `one`, `few`, `many`, `other` (0 takes `many`). Write all four forms in every plural message, keeping `=0` where English has it.',
        'Numbers: digits 0–9, decimal comma (1,5), four-digit numbers ungrouped (1222 °C), five+ digits with non-breaking space U+00A0 (12\u00a0500 g), space before units and %, 24-hour clock (20:00).',
        'Pitfalls: полива vs глазур (glaze) vs емаль (enamel on metal) vs лак (varnish); фрита (frit) vs флюс / плавень (flux); піч (kiln) vs духовка (kitchen oven); утильний/бісквітний випал (bisque) vs сирий/невипалений (raw); питома вага (SG, ratio without units, never g/cm³ or g/L); посібник (the app guide) vs інструкція до печі (kiln manual).'
      ]
    }
  },
  he: {
    language: 'Hebrew',
    country: 'Israel',
    region: 'IL',
    shops:
      'Israeli pottery suppliers such as Minerco (minerco.co.il, Netanya: חומרי גלם, קאולין, פלדספר, סיליקה, פריטה, גלזורות, קונוסים של אורטון) and Super Clay: record shop category names and bag labels, noting where Israeli potters use English loanwords in Hebrew script (גלזורה, פריטה, פלדספר, ביסק).',
    termbank:
      'Academy of the Hebrew Language (hebrew-academy.org.il) chemistry and ceramics terms, Hebrew Wikipedia (זיגוג, קדרות, קאולין, ביסקוויט), and Standards Institution of Israel (מכון התקנים, ת"י 1003 for ceramic food-contact ware); for software conventions, Microsoft Hebrew Style Guide and Google Hebrew Help (אימות דו-שלבי).',
    kilns:
      'Israeli kiln dealers and studio pages (כבשן קרמי, תנור קרמיקה, שריפת ביסק, שריפת זיגוג, אורטון קונוסים): check whether studio potters prefer כבשן or תנור and keep kitchen-oven senses apart.',
    law: 'Israeli law (gov.il, osh.org.il, health.gov.il, rambam.org.il): Work Safety Regulations (Hazardous Dust) 1984 (תקנות הבטיחות בעבודה באבק מזיק, התשמ"ד-1984) for crystalline silica and silicosis (סיליקה גבישית, סיליקוזיס), Ministry of Health and Standards Institution (ת"י 1003) for lead and cadmium release (זליגת עופרת וקדמיום), and Israel National Poison Information Center at Rambam (המרכז הארצי למידע בהרעלות); do not hardcode phone numbers in UI text until IL region data is built.',
    terms:
      'Hebrew ceramics and standards sources ({TERMBANK}); IATE has no Hebrew. For software conventions, Google Hebrew Help and Microsoft Hebrew Localization Style Guide.',
    notes: {
      glossary: [
        'Hebrew script, right to left (dir: rtl), Unicode NFC, without niqqud except where needed to disambiguate. Latin formulas, units and trade names keep LTR order.',
        'Plural forms: CLDR `he` in Node 24 has `one`, `two`, `other` (note `2` takes `two`, `0` and `3+` take `other`). Write all three forms in every plural message.',
        'Numbers: digits 0–9, decimal point (1.5), thousands comma (12,500 g), four-digit temperatures ungrouped (1222 °C), space before units, 24-hour clock (20:00).',
        'Pitfalls: גלזורה vs זיגוג vs אמייל (enamel) vs לכה (varnish); פריטה (frit) vs מתך (flux); כבשן (kiln) vs תנור אפייה (kitchen oven); משקל סגולי (SG, ratio without units); מדריך (app guide) vs ספר הוראות / מדריך למשתמש של הכבשן (kiln manual).'
      ]
    }
  },
  hy: {
    language: 'Armenian',
    country: 'Armenia',
    region: 'AM',
    shops:
      'Armenian pottery suppliers and studio pages (Yerevan ceramic workshops, local clay/mineral sellers): record any Armenian material names printed on bags (կավ, կաոլին, քվարց, դաշտային սպաթ / ֆելդսպար, ջնարակ) and note where English or Russian shop terms are used in practice.',
    termbank:
      'Armenian Wikipedia (Կերամիկա, Խեցեգործություն, Ջնարակ, Հախճապակի, Ճենապակի, Սիլիցիում), Armenian National Institute of Standards (SARM / ՀՍՏ), and Armenian Academy of Sciences chemistry/mineralogy dictionaries.',
    kilns:
      'Armenian studio and technical-school ceramics pages: թրծման վառարան / խեցեգործական վառարան (kiln), բիսկվիթային թրծում, ջնարակային թրծում; keep վառարան distinct from խոհանոցային ջեռոց (kitchen oven).',
    law: 'Armenian legislation (arlis.am) and emergency services (911, 103, 112 in Armenia; verify on official pages before adding AM region data): occupational dust/silica rules, GHS safety data sheets, and food-contact limits where published in Armenian. Where EU directives (84/500/EEC, CLP) are named in English, describe plainly with the number kept.',
    terms:
      'Armenian ceramics and dictionary sources ({TERMBANK}); IATE has no Armenian. For software conventions, Microsoft and Google Armenian interfaces (Երկփուլային / երկգործոն նույնականացում); check Armenian font rendering in client/styles.scss before release.',
    notes: {
      glossary: [
        'Eastern Armenian (Armenian script, U+0530–058F, Unicode NFC). Check `client/` font stacks: `client/styles.scss` currently has no Armenian entry in `$gc-script-fonts` (falls back to Lora/Georgia/system font), so note font verification before go-live.',
        'Armenian punctuation: Armenian full stop վերջակետ (։, U+0589) ends sentences, միջակետ (․, U+058A) or comma (,) inside clauses, Armenian question mark (՞, U+055E) over the stressed vowel, «…» guillemets for quotations.',
        'Plural forms: CLDR `hy` has `one` (covers 0, 1, and decimals < 2 such as 1.5!) and `other` (2+). Write both forms, and add `=1` wherever English `one` has no `#` so 0 and 1.5 do not show singular "1" text.',
        'Numbers: digits 0–9, decimal comma (1,5), four-digit numbers ungrouped (1222 °C), five+ digits with U+00A0 (12\u00a0500 g), 24-hour clock (20:00).'
      ]
    }
  },
  ku: {
    language: 'Kurmanji Kurdish',
    country: 'Türkiye (and Iraq, Iran, Syria)',
    region: 'TR',
    shops:
      'Türkiye is already in lib/regions/index.js (`TR`, see docs/translations/tr.md for Pega Seramik, Tecnodieci Shopping, Seramiksir, which sell in Turkish). Search for Kurmanji ceramics pages and studio vocabularies (seramîk, kîl, kûze, firina seramîkê, herî); where Kurmanji has no attested glaze-chemistry term, show English (with Turkish bag names noted only where helpful to potters in TR).',
    termbank:
      'Kurmanji Wikipedia (ku.wikipedia.org: Seramîk, Kîl, Kîmya, Sîlîkon), Enstîtuya Kurdî ya Stenbolê / Amed dictionaries (Ferhenga Kurdî-Tirkî), and Kurdish chemistry glossaries.',
    kilns:
      'Kurmanji craft and pottery texts: firin / firina seramîkê (kiln, kept distinct from firina nan / tendûr for cooking), pêjandin / pijandin (firing). Keep Orton cones and English kiln-controller terms where no Kurmanji source exists.',
    law: 'In Türkiye (`TR`), national workplace silica and food-contact regulations apply (Tozla Mücadele Yönetmeliği, Türk Gıda Kodeksi 2012/30, UZEM 114, emergency 112 — see docs/translations/tr.md and lib/regions/). Describe EU directives plainly with their numbers kept.',
    terms:
      'Kurmanji dictionaries and Wikipedia ({TERMBANK}); IATE has no Kurdish. For software conventions, Mozilla/Google/Apple Kurmanji localisations where present (Tomar bike, Têkeve); mark unattested ceramics rows show English / No source / **Native check**.',
    notes: {
      glossary: [
        'Hawar Latin alphabet (31 letters: a b c ç d e ê f g h i î j k l m n o p q r s ş t u û v w x y z), Unicode NFC; note `i` (dotted) vs `î` (circumflex), distinct from Turkish `ı`/`i`.',
        'Plural forms: CLDR `ku` has `one` (1 only) and `other` (0, 2+, decimals). Write both forms; nouns after numerals take no plural suffix in Kurmanji (1 made, 2 made).',
        'Numbers: digits 0–9, CLDR decimal comma (1,5), thousands dot (12.500 g), four-digit temperatures ungrouped (1222 °C), 24-hour clock (20:00).',
        'Honest sourcing: most glaze-chemistry and safety terms have no attested Kurmanji ceramics source; mark those rows No source / show English / **Native check**.'
      ]
    }
  },
  ckb: {
    language: 'Sorani Kurdish',
    country: 'Iraq and Iran',
    region: 'IQ',
    shops:
      'Iraqi Kurdistan (Erbil, Sulaymaniyah, Duhok) and Iranian Kurdistan pottery studios and ceramic suppliers: search Sorani ceramics articles (گڵکاری، سیرامیک، گڵەیز، فڕنی گڵکاری، سیلیکا) and record what potters and shops print (mostly Arabic, English, or Persian bag names). Mark unattested ceramics terms show English / No source / **Native check**.',
    termbank:
      'Sorani Wikipedia (ckb.wikipedia.org: سێرامیک، گۆزە، سیلیکا), Kurdish Academy of Language (Erîl/Hewlêr), and Kurdish-English technical/chemistry dictionaries (Ferhengî Zanstî / Ferheng.info).',
    kilns:
      'Sorani pottery and craft sources: فڕن / فڕنی گڵکاری (kiln, distinct from تەنوور / فڕنی نان for bread/kitchen oven), سووتاندن / پێژاندن (firing).',
    law: 'Iraq and Iran regions (`IQ`, `IR`) are not built in lib/regions/ yet; do not hardcode unverified emergency or poison numbers. Where English names EU directives (84/500/EEC, CLP), describe plainly with the number kept.',
    terms:
      'Sorani Wikipedia and dictionaries ({TERMBANK}); IATE has no Kurdish. For software conventions, Apple/Google/community Sorani interfaces (پاشەکەوتکردن, چوونەژوورەوە); mark unattested rows No source / **Native check**.',
    notes: {
      glossary: [
        'Sorani Arabic script (33+ letters including پ چ ژ گ ڤ ڕ ڵ ۆ ێ وو ی; note Kurdish ی U+06CC vs ى, ک U+06A9, هـ/ە U+06D5 for the vowel e vs ه U+0647 for h), right to left (dir: rtl), Unicode NFC.',
        'Digits: translations ALWAYS write ASCII 0–9 (never Arabic-Indic ٠–٩ or Extended Arabic-Indic ۰–۹ — `checkDigits` rejects non-ASCII digits). In the app (`lib/regions/languages.js` `textDigits: true` and `lib/regions/index.js` `DIGITS.ckb`), formatted numbers and text digits display in Arabic-Indic (`arab`) by default unless the user picks Western.',
        'Arabic-script punctuation: Arabic comma (،), Arabic semicolon (؛), Arabic question mark (؟), Latin colon (:), full stop (.) as standard in Sorani publishing (note distinction from Urdu/Sindhi `۔`).',
        'Plural forms: CLDR `ckb` has `one` (1 only) and `other` (0, 2+, decimals). Write both forms; nouns after numerals remain singular in Sorani.'
      ]
    }
  },
  // Round 19 (docs/round-19-plan.md, docs/round-19-prep.md, docs/round-19-regions.md):
  // Wave 19a (ms, nb, ka), Wave 19b (be, bs, mk), Wave 19c (tk, mn, ky).
  ms: {
    language: 'Malay',
    country: 'Malaysia and Singapore',
    region: 'MY',
    shops:
      "lib/regions/suppliers.js lists no Malaysian raw-material shop yet (MY: none) and two Singapore shops in English (Sam Mui Kuang Pottery, The Potters' Guilt): read what bags print (kaolin, feldspar, silica, frit), Kraftangan Malaysia / Institut Kraf Negara (IKN) ceramics pages, and Malaysian studio pages to record Malay pottery usage distinct from Indonesian.",
    termbank:
      'Dewan Bahasa dan Pustaka PRPM (prpm.dbp.gov.my) chemistry, materials and ceramics glossaries, Malay Wikipedia (Seramik, Glasir, Tanur, Kaolin), and SIRIM / Malaysian Standards catalogues',
    kilns:
      'Kraftangan Malaysia, Institut Kraf Negara (IKN) ceramics syllabi, and Malaysian/Singaporean kiln dealers; record Malay terms for kiln (tanur / relau), bisque firing (pembakaran biskut), glaze firing, oxidation and reduction, keeping tanur/relau apart from ketuhar (kitchen oven).',
    law: 'Malaysian and Singaporean law already wired in lib/regions/ (MY: MERS 999, Pusat Racun Negara 04-6536 999, JKKP/DOSH USECHH Regulations 2000 silica 0.1/0.05 mg/m³, Food Regulations 1985 P.U. (A) 48/2026 in force 2026-08-01; SG: SCDF 995, MOM silica, Food Regulations reg. 37(3)). Where English names EU law (Directive 84/500/EEC, CLP), describe it plainly in standard Bahasa Melayu with the directive number kept;',
    terms:
      'Dewan Bahasa dan Pustaka PRPM and Malay technical sources ({TERMBANK}); IATE has no Malay. For software conventions (register, buttons, punctuation), Microsoft Malay Style Guide and Apple/Google Malay help pages. Never copy Indonesian terms from docs/translations/id.md where Malay differs (tetapan vs pengaturan, simpan vs simpan/rekam, maklumat vs informasi, muat naik vs unggah, kata laluan vs kata sandi).',
    notes: {
      glossary: [
        'Standard Malaysian Malay (Bahasa Melayu baku, DBP PRPM orthography), Latin script, Unicode NFC; standard notice. Keep strictly distinct from docs/translations/id.md (check Tier 2 ms↔id contamination rules).',
        'Plural forms: CLDR `ms` has ONLY `other` (all numbers take `other`, matching Indonesian). Write `other` with `#` and preserve `=0` where English has it.',
        'Numbers: ASCII digits 0–9, decimal point (1.5), thousands comma (1,234.50), four-digit temperatures ungrouped (1222 °C), percent without space (5%), 24-hour clock (20:00), dates as `13 Okt 2026`.',
        'Pitfalls: glasir / sepuh (glaze) vs enamel vs varnis; tanur / relau (kiln) vs ketuhar (kitchen oven); kon Orton / SK kept exact; graviti tentu (specific gravity, dimensionless ratio, never ketumpatan in kg/m³); "at most" (paling banyak / tidak melebihi) vs "less than" (kurang daripada) vs "at least" (sekurang-kurangnya).'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/ms.md. Standard Bahasa Melayu (DBP PRPM), polite neutral register (Anda / imperative buttons: Simpan, Padam, Batal, Tetapan); never Indonesian lexical forms (pengaturan, unggah, unduh, kata sandi, galat).',
        'Numbers and dates: ASCII digits 0–9, decimal point (1.5), 5%, 1222 °C, 24-hour clock (20:00), dates `13 Okt 2026`.',
        'Plural forms: CLDR `ms` uses `other` only (keep `=0` if present in English).',
        'Legal and safety limits: "at most" / "no more than" as tidak melebihi / selebih-lebihnya, never kurang daripada ("less than"); keep harus/mesti/perlu/boleh obligation levels exact.'
      ],
      review: [
        'Malay: verify 0 Indonesian leaks (`ms`↔`id` false friends and UI terms: tetapan, muat turun, muat naik, kata laluan, ralat, akaun).',
        'Malay: "at most" is tidak melebihi, never kurang daripada; check every food-contact, silica and safety limit.',
        'Malay: ASCII digits 0–9, decimal point (1.5), `other`-only plural messages, and tanur/relau kept apart from ketuhar.'
      ],
      backtranslate: [
        'tidak melebihi means "at most" (limit itself passes); kurang daripada means "less than" (does not). Translate back strictly.',
        'Translate obligation verbs back as strongly as written: mesti/wajib ("must"), harus/sepatutnya ("should"), boleh ("may").'
      ]
    }
  },
  nb: {
    language: 'Norwegian Bokmål',
    country: 'Norway',
    region: 'NO',
    shops:
      'Norwegian pottery raw-material suppliers (docs/round-19-regions.md): Waldm. Ellefsen AS (we.no: kalifeltspat, nefelinsyenitt, kaolin, kvarts), Scan-Form AS (scan-form.no: råstoffer, natronfeldspat, kaolin, kvarts), and Cerama NO (cerama.no: råvarer, kritt, dolomitt, bentonitt); record Norwegian bag labels and workshop vocabulary.',
    termbank:
      'Språkrådet / Bokmålsordboka (ordbokene.no), Termportalen (termportalen.no) chemistry and geology terms, Norwegian Wikipedia (Keramikk, Glasur, Kaolin, Feltspat), and Standard Norge (SN/NS) ceramics standards',
    kilns:
      'Norwegian kiln dealers (we.no, scan-form.no, cerama.no) and Nabertherm/Rohde Norwegian manuals: keramikkovn / brennovn (kiln, distinct from stekeovn for kitchen oven), råbrann / råbrenning (bisque firing), glasurbrann / glasurbrenning, oksidasjon, reduksjon.',
    law: 'Norwegian EEA/national law (lovdata.no, arbeidstilsynet.no, mattilsynet.no, helsenorge.no): Arbeidstilsynet Forskrift om tiltaks- og grenseverdier (FOR-2011-12-06-1358: 0,05 mg/m³ respirabelt krystallinsk silika — kvarts, kristobalitt og tridymitt — and EN 149 FFP2/FFP3), Mattilsynet Matkontaktforskriften (FOR-1993-12-21-1381, Kapittel VI / Vedlegg III implementing 84/500/EEC with Norwegian national provisions), Norwegian CLP (FOR-2012-06-16-622: Fare / Advarsel, sikkerhetsdatablad), and Norway safety lines once wired (110/112/113, Giftinformasjonen 22 59 13 00);',
    terms:
      'Norwegian term banks and dictionaries ({TERMBANK}); EØS/Lovdata Norwegian texts of CLP and food-contact rules. For software conventions (plain Bokmål register, sentence case, compound nouns written closed without English split-compounds), Microsoft Norwegian Bokmål Style Guide and Språkrådet guidelines.',
    notes: {
      glossary: [
        'Norwegian Bokmål (Språkrådet / Bokmålsordboka standard, not Nynorsk or Danish), Latin script with æ ø å, Unicode NFC; standard notice.',
        'Compound nouns: Norwegian writes compounds closed (glasuroppskrift, keramikkovn, sikkerhetsdatablad), never split like English ("glasur oppskrift").',
        'Plural forms: CLDR `nb` has `one` (1 only) and `other` (0, 2+, decimals). Write both forms in full.',
        'Numbers: ASCII digits 0–9, decimal comma (1,5), space/NBSP thousands separator (1\u00a0234,50 kr), four-digit temperatures ungrouped (1222 °C), space before % (5 %) and units, 24-hour clock (20:00), dates `13. okt. 2026`.',
        'Pitfalls: glasur (glaze) vs emalje (enamel) vs lakk (varnish); fritte (frit) vs flussmiddel (flux); keramikkovn / brennovn (kiln) vs stekeovn (kitchen oven); råbrenning (bisque) vs ubrent (raw); egenvekt / spesifikk vekt (SG, dimensionless ratio, never tetthet in g/cm³); "at most" (høyst / maksimalt / ikke over) vs "less than" (under / mindre enn) vs "at least" (minst).'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/nb.md. Plain modern Bokmål software register (du / direct imperative buttons: Lagre, Slett, Avbryt, Innstillinger), closed Norwegian compounds, never Danish or Nynorsk forms.',
        'Numbers and dates: ASCII digits 0–9, decimal comma (1,5), space before % (5 %) and units (1222 °C), 24-hour clock (20:00), dates `13. okt. 2026`.',
        'Plural forms: `one` (1 only) and `other` (0 and 2+).',
        'Obligation and limits: "at most" as høyst / ikke mer enn, never mindre enn / under; keep må ("must"), bør ("should") and kan ("may") strictly aligned with the English.'
      ],
      review: [
        'Norwegian Bokmål: check closed compounds (no særskriving errors like "glasur oppskrift"), no Danishisms or Nynorsk forms.',
        'Norwegian Bokmål: "at most" is høyst / ikke over, never under / mindre enn; check all silica, food-contact and safety limits.',
        'Norwegian Bokmål: decimal comma (1,5), space before % (5 %), keramikkovn distinct from stekeovn, and CLP signal words Fare / Advarsel.'
      ],
      backtranslate: [
        'høyst and ikke over mean "at most" (limit passes); under and mindre enn mean "less than" (fails). Translate back literally.',
        'Translate obligation modals back at full strength: må ("must"), bør ("should"), kan ("may").'
      ]
    }
  },
  ka: {
    language: 'Georgian',
    country: 'Georgia',
    region: 'GE',
    shops:
      'Georgian pottery studios and retail shops in Tbilisi (MODI Ceramic Shop, Artista, Georgian Arts & Culture Center ceramics texts): record Georgian terms for clay (თიხა), glaze (ჭიქური / გლაზური), kaolin (კაოლინი), feldspar (მინდვრის შპატი), quartz (კვარცი), frit (ფრიტა), kiln (ქურა / გამოსაწვავი ღუმელი), noting where potters use Russian or English bag names.',
    termbank:
      'Georgian National Academy of Sciences explanatory and technical dictionaries (ena.ge, ganmarteba.ge, nplg.gov.ge technical dictionary), Georgian Wikipedia (კერამიკა, ჭიქური, თიხა, კაოლინი, კვარცი), and Georgian National Agency for Standards and Metrology (GeoSTM)',
    kilns:
      'Georgian ceramics workshops and art-academy teaching texts: კერამიკული ღუმელი / გამოსაწვავი ღუმელი / ქურა (kiln, kept apart from სამზარეულოს ღუმელი for kitchen oven), ბისკვიტური გამოწვა (bisque firing), ჭიქურის გამოწვა (glaze firing), ჟანგვითი / აღდგენითი გამოწვა.',
    law: 'Georgian legislation on Matsne (matsne.gov.ge), NFA (nfa.gov.ge), LIO (lio.ge) and MoH (moh.gov.ge): Government of Georgia Resolution No. 446 of 14 November 2023 („სურსათთან შეხებისთვის განკუთვნილი კერამიკული ნაწარმის შესახებ“ ტექნიკური რეგლამენტი, transposing 84/500/EEC, effective 2026-01-01), Labor Inspection Service occupational safety rules, GHS safety data sheets, and 112 unified emergency service (do not hardcode region numbers in UI copy until GE region data is wired).',
    terms:
      'Georgian technical dictionaries and Wikipedia ({TERMBANK}); IATE has no Georgian. For software conventions (register, buttons, punctuation), Google and Microsoft Georgian interfaces (შენახვა, წაშლა, გაუქმება, პარამეტრები).',
    notes: {
      glossary: [
        'Modern Georgian (Mkhedruli script, Geor, U+10D0–10F0, Unicode NFC); unicameral script with NO uppercase/lowercase distinction — never force capitalization rules that do not exist in Georgian. Georgian font stack is configured in client/styles.scss (`ka`).',
        'Plural forms: CLDR `ka` has `one` (1 only) and `other` (0, 2+, decimals). Note that in Georgian grammar a noun after a cardinal numeral stays singular (2 რეცეპტი, not 2 რეცეპტები) — check natural idiomatic phrasing.',
        'Numbers: ASCII digits 0–9, decimal comma (1,5), four-digit numbers ungrouped (1222 °C, 1234,50 ₾), five+ digits with NBSP (12\u00a0500 g), percent without space (5%), 24-hour clock (20:00), dates `13 ოქტ. 2026`.',
        'Pitfalls: ჭიქური (ceramic glaze) vs მინანქარი (enamel) vs ლაქი (varnish); ფრიტა (frit) vs ფლუსი / დნობადი (flux); გამოსაწვავი ღუმელი / ქურა (kiln) vs სამზარეულოს ღუმელი (kitchen oven); კუთრი წონა (specific gravity, dimensionless ratio); "at most" (არაუმეტეს / მაქსიმუმ) vs "less than" (ნაკლები) vs "at least" (არანაკლებ / მინიმუმ).'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/ka.md. Polite software register (თქვენ / standard Georgian UI infinitive or imperative forms: შენახვა, წაშლა, გაუქმება); Georgian Mkhedruli script only (plus Latin formulas, units and trade names).',
        'Numbers: ASCII digits 0–9, decimal comma (1,5), 5%, 1222 °C, 24-hour clock (20:00).',
        'Plural forms: `one` (1 only) and `other`; keep Georgian post-numeral singular noun agreement natural.',
        'Legal and safety limits: "at most" as არაუმეტეს, never ნაკლები ("less than"); keep უნდა ("must"), სასურველია/უნდა ("should") and შეიძლება ("may") clear without softening warnings.'
      ],
      review: [
        'Georgian: "at most" is არაუმეტეს, never ნაკლები; check every food-contact, silica and safety limit.',
        'Georgian: check script purity (no stray Russian/Cyrillic letters), ASCII digits 0–9, decimal comma (1,5), and natural post-numeral noun forms.',
        'Georgian: ჭიქური kept distinct from მინანქარი/ლაქი; kiln kept distinct from kitchen oven; warnings not softened.'
      ],
      backtranslate: [
        'არაუმეტეს means "at most" (limit itself passes); ნაკლები means "less than" (does not). Translate back strictly.',
        'Translate obligation and warning strength back literally; flag any softened safety text or Russianisms.'
      ]
    }
  },
  be: {
    language: 'Belarusian',
    country: 'Belarus',
    region: 'BY',
    shops:
      'Belarusian pottery suppliers (ceramik.by, ceramist.by in Minsk: каолін, тальк, шамот, гліназём, глазуры, печы) and Belarusian ceramics traditions (Івянец, Гарадная): record Belarusian terms for raw materials (палявы шпат, кварц, каалін, крэйда, фрыта, паліва / глазура), noting where shops list Russian names on bags.',
    termbank:
      'National Academy of Sciences of Belarus dictionaries (slounik.org, skarnik.by, rbn.by), Belarusian Wikipedia (Кераміка, Паліва, Каалін, Кварц, Палявы шпат), and BelGISS / STB standards',
    kilns:
      'Belarusian ceramics manuals and workshop guides: печ для абпалу / керамічная печ (kiln, distinct from духоўка for kitchen oven), утыльны / бісквітны абпал (bisque firing), паліты / глазурны абпал (glaze firing), акісляльны / аднаўленчы абпал.',
    law: 'Belarusian legislation (pravo.by, minzdrav.gov.by, mchs.gov.by): Council of Ministers Resolution No. 37 of 25 January 2021 (гігіенічныя нарматывы for workplace air dust/crystalline silica), EAEU Decision No. 299 and TR CU 005/2011 (ceramic food-contact Pb/Cd migration), GHS safety data sheets (Пашпарт бяспекі), and emergency numbers 112/103 (do not hardcode region phone numbers in UI text until BY region data is wired).',
    terms:
      'Belarusian dictionaries and technical sources ({TERMBANK}); IATE has no Belarusian. For software conventions (official 2008 Narkamaŭka orthography, «…» guillemets, polite Вы register), Mozilla/Google/Microsoft Belarusian localizations (Захаваць, Выдаліць, Скасаваць, Налады). Never copy Russian terms from docs/translations/ru.md (check Tier 2 be↔ru contamination and LanguageTool be-BY).',
    notes: {
      glossary: [
        'Official standard Belarusian orthography (Наркамаўка, 2008 Law on Belarusian Orthography), Cyrillic script with ў and і (never и or щ), Unicode NFC; standard notice. Tier 1A gated by both Hunspell (`dictionary-be`) and LanguageTool (`be-BY`).',
        'Strict lexical separation from docs/translations/ru.md: check Belarusian vs Russian false friends and software UI terms (націсніце, захаваць, выдаліць, скасаваць, налады, пошук, спасылка, рахунак/уліковы запіс).',
        'Plural forms: CLDR `be` has FOUR forms — `one` (1, 21…), `few` (2–4, 22–24…), `many` (0, 5–20, 25–30…), `other` (decimals like 1,5). Write all four forms in every plural message; 0 takes `many`.',
        'Numbers: ASCII digits 0–9, decimal comma (1,5), four-digit numbers ungrouped (1222 °C, 1234,50 Br), five+ digits with NBSP (12\u00a0500 g), space before % (5 %) and units, 24-hour clock (20:00), dates `13 кас 2026`.',
        'Pitfalls: паліва / глазура (glaze — note паліва also means fuel, so confirm context/glaze usage clearly!) vs эмаль (enamel) vs лак (varnish); фрыта (frit) vs плавень / флюс (flux); печ для абпалу (kiln) vs духоўка (kitchen oven); удзельная вага (SG, dimensionless ratio); "at most" (не больш за / максімум) vs "less than" (менш за) vs "at least" (не менш за).'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/be.md. Standard 2008 Belarusian orthography (ў, і; no Russian и/щ), polite Вы / imperative buttons (Захаваць, Выдаліць, Скасаваць), «…» guillemets.',
        'Numbers and dates: ASCII digits 0–9, decimal comma (1,5), space before % (5 %) and units, 24-hour clock (20:00).',
        'Plural forms: write all four CLDR forms (`one`, `few`, `many`, `other`) with exact Belarusian case agreement (0 takes `many`).',
        'Legal and safety limits: "at most" as не больш за, never менш за ("less than"); keep павінны/неабходна ("must"), варта ("should"), можа ("may") distinct.'
      ],
      review: [
        'Belarusian: verify 0 Russianisms (`be`↔`ru` contamination, no Russian и/щ/ъ) and clean LanguageTool `be-BY` check.',
        'Belarusian: check all four plural forms (`one`, `few`, `many`, `other`) and case endings after numerals.',
        'Belarusian: "at most" is не больш за, never менш за; disambiguate глазура vs паліва (fuel) cleanly; warnings not softened.'
      ],
      backtranslate: [
        'не больш за means "at most" (limit passes); менш за means "less than" (fails). Translate back strictly.',
        'Flag any Russian loan/interference or ambiguity where паліва reads as "fuel" rather than "glaze".'
      ]
    }
  },
  bs: {
    language: 'Bosnian',
    country: 'Bosnia and Herzegovina',
    region: 'BA',
    shops:
      'Bosnian pottery studios (e.g., TAKO studio keramike in Sarajevo) and regional Balkan suppliers shipping to BiH: record Bosnian studio vocabulary for clay (glina), glaze (glazura), kaolin, feldspar (feldspat), quartz (kvarc), frit (frita), kiln (peć za keramiku), keeping Bosnian Ijekavian forms distinct from Croatian and Serbian.',
    termbank:
      'Institut za jezik Univerziteta u Sarajevu (izj.unsa.ba), Pravopis bosanskoga jezika (Halilović), Bosnian Wikipedia (Keramika, Glazura, Kaolin, Kvarc), and Institute for Standardization of BiH (ISBIH / BAS standards)',
    kilns:
      'Bosnian and regional ceramics guides and kiln manuals: peć za keramiku / keramička peć (kiln, distinct from rerna / pećnica for kitchen oven), biskvitno pečenje (bisque firing), glazurno pečenje (glaze firing), oksidacija, redukcija.',
    law: 'Bosnia and Herzegovina legislation (fsa.gov.ba, medicinarada.ba, fmoh.gov.ba): Pravilnik o keramičkim predmetima namijenjenim za kontakt s hranom (Službeni glasnik BiH, br. 42/10, aligned with 84/500/EEC), entity occupational safety laws (Zakon o zaštiti na radu FBiH / RS), CLP/GHS safety data sheets (Sigurnosno-tehnički list), and BiH emergency/poison services once wired (122/123/124; CKT Sarajevo 033 762 606);',
    terms:
      'Bosnian language institute standards and Wikipedia ({TERMBANK}); IATE has no Bosnian. For software conventions (Ijekavian Latin, register, buttons), Microsoft Bosnian Style Guide and Google Bosnian interfaces (Sačuvaj/Spremi, Obriši, Otkaži, Postavke). Keep strictly distinct from docs/translations/hr.md and docs/translations/sr-Latn.md (check Tier 2 bs↔hr/sr contamination).',
    notes: {
      glossary: [
        'Standard Bosnian (Ijekavian, Latin script with č ć đ š ž, dž/lj/nj digraphs, Unicode NFC); standard notice. Do NOT copy Croatian purisms from hr.md (e.g. tisak, datoteka, računalo, tisuća, dušik, kisik, ugljik, kalcij vs Bosnian štampa, fajl/datoteka, računar, hiljada, azot/dušik, kiseonik/kisik — verify Institut za jezik standard!) or Serbian Ekavian forms from sr-Latn.md.',
        'Plural forms: CLDR `bs` has THREE forms — `one` (1, 21…), `few` (2–4, 22–24…), `other` (0, 5–20, 25+, decimals). Write all three forms in every plural message.',
        'Numbers: ASCII digits 0–9, decimal comma (1,5), dot thousands separator (1.234,50 KM), four-digit temperatures ungrouped (1222 °C), percent without space (5%), 24-hour clock (20:00), dates `13. okt 2026.`.',
        'Pitfalls: glazura (glaze) vs emajl (enamel) vs lak (varnish); frita (frit) vs topitelj / fluks (flux); peć za keramiku (kiln) vs rerna / šporet (kitchen oven); specifična težina (SG, dimensionless ratio, never gustoća in g/cm³); "at most" (najviše / ne više od) vs "less than" (manje od) vs "at least" (najmanje).'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/bs.md. Standard Bosnian Ijekavian Latin (polite Vi / standard Bosnian software imperatives), distinct from Croatian purisms and Serbian Ekavian.',
        'Numbers and dates: ASCII digits 0–9, decimal comma (1,5), dot thousands separator (1.234), 5%, 1222 °C, 24-hour clock (20:00), dates `13. okt 2026.`.',
        'Plural forms: write all three CLDR forms (`one`, `few`, `other`) with exact Bosnian agreement.',
        'Legal and safety limits: "at most" as najviše / ne više od, never manje od ("less than"); keep mora ("must"), treba ("should") and može ("may") distinct.'
      ],
      review: [
        'Bosnian: verify Ijekavian standard and 0 Croatian-only or Ekavian Serbian leaks (`bs`↔`hr`/`sr`).',
        'Bosnian: check all three plural forms (`one`, `few`, `other`) and decimal comma + dot thousands formatting.',
        'Bosnian: "at most" is najviše / ne više od, never manje od; peć za keramiku kept apart from rerna; warnings not softened.'
      ],
      backtranslate: [
        'najviše and ne više od mean "at most" (limit passes); manje od means "less than" (fails). Translate back strictly.',
        'Translate obligation verbs back literally: mora ("must"), treba ("should"), može ("may"); flag any Croatian/Ekavian drift.'
      ]
    }
  },
  mk: {
    language: 'Macedonian',
    country: 'North Macedonia',
    region: 'MK',
    shops:
      'Macedonian pottery workshops (Veles, Resen, Ohrid, Skopje studios) and Balkan suppliers: record Macedonian studio terms for clay (глина), glaze (глазура), kaolin (каолин), feldspar (фелдспат), quartz (кварц), frit (фрита), kiln (печка за керамика).',
    termbank:
      'Digital Dictionary of the Macedonian Language (drmj.eu / makedonski.gov.mk), Institute of Macedonian Language (imj.ukim.edu.mk), Macedonian Wikipedia (Керамика, Глазура, Каолин, Кварц), and Standardization Institute of North Macedonia (ISRSM / MKS standards)',
    kilns:
      'Macedonian ceramics courses and kiln guides: печка за керамика / керамичка печка (kiln, distinct from рерна for kitchen oven), бисквитно печење (bisque firing), глазурно печење (glaze firing), оксидација, редукција.',
    law: 'North Macedonia legislation (cuk.gov.mk, zdravstvo.gov.mk, dit.gov.mk, fva.gov.mk): Food and Veterinary Agency Правилник за керамичките производи наменети да дојдат во допир со храна (aligned with 84/500/EEC), chemical-agent occupational safety rulebooks (МТСП / ДИТ), GHS safety data sheets (Безбедносен лист), and 112/194 emergency services once MK region data is wired;',
    terms:
      'Macedonian dictionaries and standards ({TERMBANK}); IATE has no Macedonian. For software conventions (register, buttons, definite article suffixes, punctuation), Microsoft Macedonian Style Guide and Google Macedonian interfaces (Зачувај, Избриши, Откажи, Поставки).',
    notes: {
      glossary: [
        'Standard Macedonian (Pravopis na makedonskiot jazik), Cyrillic script with ѓ ќ љ њ џ ѕ ј (never Bulgarian ъ/ь/й or Serbian ђ/ћ), Unicode NFC; standard notice.',
        'Plural forms: CLDR `mk` has `one` (numbers ending in 1 except 11: 1, 21, 31…) and `other` (0, 2–20, 22+, decimals). Write both forms in full and verify plural agreement with `#`.',
        'Numbers: ASCII digits 0–9, decimal comma (1,5), dot thousands separator (1.234,50 ден.), four-digit temperatures ungrouped (1222 °C), space before % (5 %) and units, 24-hour clock (20:00), dates `13 окт. 2026 г.`.',
        'Pitfalls: глазура (glaze) vs емајл (enamel) vs лак (varnish); фрита (frit) vs флукс / топител (flux); печка за керамика (kiln) vs рерна (kitchen oven); специфична тежина (SG, dimensionless ratio); "at most" (најмногу / не повеќе од) vs "less than" (помалку од) vs "at least" (најмалку).'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/mk.md. Standard Macedonian Cyrillic (ѓ ќ љ њ џ ѕ ј; never Bulgarian or Serbian letters), polite Вие / standard Macedonian UI imperatives (Зачувај, Избриши, Откажи).',
        'Numbers and dates: ASCII digits 0–9, decimal comma (1,5), dot thousands separator (1.234), space before % (5 %), 1222 °C, 24-hour clock (20:00).',
        'Plural forms: `one` and `other` matching CLDR `mk` rules; never attach definite-article suffixes directly to placeholders ({name}).',
        'Legal and safety limits: "at most" as најмногу / не повеќе од, never помалку од ("less than"); keep мора ("must"), треба ("should") and може ("may") distinct.'
      ],
      review: [
        'Macedonian: verify pure Macedonian orthography (no Bulgarian ъ/щ/й or Serbian ђ/ћ leaks) and natural definite-article usage.',
        'Macedonian: "at most" is најмногу / не повеќе од, never помалку од; check every silica, food-contact and safety limit.',
        'Macedonian: decimal comma (1,5), space before % (5 %), печка за керамика distinct from рерна; warnings not softened.'
      ],
      backtranslate: [
        'најмногу and не повеќе од mean "at most" (limit passes); помалку од means "less than" (fails). Translate back strictly.',
        'Translate obligation verbs back literally: мора ("must"), треба ("should"), може ("may").'
      ]
    }
  },
  tk: {
    language: 'Turkmen',
    country: 'Turkmenistan',
    region: 'TM',
    shops:
      'lib/regions/suppliers.js has no Turkmen shop yet (TM: none). Search Turkmen craft and ceramics texts (küýzegärçilik, toýun, syrça, peç) for traditional pottery vocabulary; for specialized glaze-chemistry raw materials with no attested Turkmen source, keep clear loans/English with Turkmen gloss and mark **Native check**.',
    termbank:
      'Academy of Sciences of Turkmenistan dictionaries (Türkmen diliniň düşündirişli sözlügi, enedilim.com), Turkmen Wikipedia (Keramika, Himiýa, Kremniý), and Turkmenstandartlary (tds.gov.tm) standard titles',
    kilns:
      'Turkmen craft and industrial ceramics pages: küýze peji / keramika peji (kiln, distinct from tamdyr / duhowka for baking/cooking oven), bişirmek (firing). Keep Orton cones and English controller terms where no Turkmen source exists.',
    law: 'Turkmenistan legislation (saglykhm.gov.tm, tds.gov.tm): Labor Code safety duties and Turkmenstandartlary (TDS) product certification; emergency numbers are 03/003 (ambulance), 01/001 (fire), 02/002 (police) — do not hardcode phone numbers in UI copy until TM region data is wired. Describe EU directives (84/500/EEC, CLP) plainly with numbers kept;',
    terms:
      'Turkmen dictionaries and Wikipedia ({TERMBANK}); IATE has no Turkmen. For software conventions (register, buttons, punctuation), Google/Apple/community Turkmen interfaces where present. Turkmen carries `plainNotice: true`; mark unattested ceramics rows No source / **Native check**.',
    notes: {
      glossary: [
        'Official 1999 Turkmen Latin alphabet (ä ç ň ö ş ü ý ž — NFC precomposed; never Turkish ğ/ı/İ or old Cyrillic spellings); `plainNotice: true`.',
        'Plural forms: CLDR `tk` has `one` (1 only) and `other` (0, 2+, decimals). Note that in Turkmen grammar nouns after numerals stay singular (2 resept, not 2 reseptler).',
        'Numbers: ASCII digits 0–9, decimal comma (1,5), space/NBSP thousands separator (1\u00a0234,50 TMT), four-digit temperatures ungrouped (1222 °C), space before % (5 %) and units, 24-hour clock (20:00), dates `13 okt 2026`.',
        'Pitfalls: syrça / glazur (glaze) vs emal (enamel) vs lak (varnish); keramika peji (kiln) vs tamdyr / ojak (bread/cooking oven); udel agram / spesifik agram (SG, dimensionless ratio); "at most" (iň köp / köp bolmadyk) vs "less than" (az) vs "at least" (iň az / azyndan). Keep gurşun (Pb) unambiguous in every lead warning.'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/tk.md. Standard Turkmen Latin orthography (ä ç ň ö ş ü ý ž, NFC), polite Siz register; never copy Turkish spellings from tr.md.',
        'Numbers and dates: ASCII digits 0–9, decimal comma (1,5), space before % (5 %), 1222 °C, 24-hour clock (20:00).',
        'Plural forms: `one` and `other`; keep post-numeral singular noun agreement and never glue Turkmen case suffixes directly to placeholders ({name}).',
        'Legal and safety limits: "at most" as iň köp / köp bolmadyk, never az ("less than"); keep hökmany/gerek ("must"), maslahat berilýär ("should"), mümkin ("may") clear; warnings never softened.'
      ],
      review: [
        'Turkmen: verify 1999 Latin letters (ä ç ň ö ş ü ý ž, NFC) with 0 Turkish (ğ, ı) or Russian leaks.',
        'Turkmen: "at most" is iň köp / köp bolmadyk, never az; check every safety, silica and food-contact limit.',
        'Turkmen: decimal comma (1,5), space before % (5 %), kiln kept apart from tamdyr/kitchen oven, and post-numeral singular nouns.'
      ],
      backtranslate: [
        'iň köp / köp bolmadyk means "at most" (limit passes); az means "less than" (fails). Translate back strictly.',
        'Translate obligation and warning strength back literally; flag any Turkish or Russian interference.'
      ]
    }
  },
  mn: {
    language: 'Mongolian',
    country: 'Mongolia',
    region: 'MN',
    shops:
      'lib/regions/suppliers.js has no Mongolian shop yet (MN: none; studios in Ulaanbaatar import clays, glazes and kilns from China, Russia and South Korea). Record Mongolian studio and art-school terms: шавар (clay), паалан (glaze), каолин / цагаан шавар (kaolin), хээрийн жонш (feldspar), кварц (quartz), шатаах зуух (kiln).',
    termbank:
      'Mongolian Academy of Sciences explanatory dictionary (mongoltoli.mn / toli.query.mn), Mongolian Wikipedia (Керамик, Паалан, Шавар, Хээрийн жонш, Кварц), and Mongolian Agency for Standardization and Metrology (MASM, estandard.gov.mn)',
    kilns:
      'Mongolian fine-arts and ceramics teaching texts: шатаах зуух / керамикийн зуух (kiln, distinct from гал тогооны зуух / шарах шүүгээ for kitchen oven), бисквит шатаалт (bisque firing), паалангийн шатаалт (glaze firing), исэлдүүлэх / ангижруулах шатаалт.',
    law: 'Mongolian legislation and standards (moh.gov.mn, mflsp.gov.mn, nema.gov.mn, estandard.gov.mn): MNS 4990 occupational safety dust standards, MASM food-contact MNS standards, GHS safety data sheets (Аюулгүй ажиллагааны лавлах хуудас), and emergency numbers 101/102/103/105 (do not hardcode phone numbers in UI copy until MN region data is wired). Describe EU directives (84/500/EEC, CLP) plainly with numbers kept;',
    terms:
      'Mongolian dictionaries and Wikipedia ({TERMBANK}); IATE has no Mongolian. For software conventions (Cyrillic orthography, polite Та register, buttons), Google and Microsoft Mongolian interfaces (Хадгалах, Устгах, Цуцлах, Тохиргоо).',
    notes: {
      glossary: [
        'Modern Khalkha Mongolian in Cyrillic script with ө (U+04E9) and ү (U+04AF) (never Latin o/u or Russian-only substitutes), Unicode NFC.',
        'Plural forms: CLDR `mn` has `one` (1 only) and `other` (0, 2+, decimals). Nouns after numerals normally stay singular in Mongolian; verify natural phrasing.',
        'Numbers: ASCII digits 0–9, decimal POINT (1.5 — `decimalPoint("mn") === true`), thousands comma (1,234.50, ₮\u00a01,234.50), four-digit temperatures ungrouped (1222 °C), percent without space (5%), 24-hour clock (20:00), dates `2026 оны 10-р сарын 13`.',
        'Pitfalls: паалан (ceramic glaze — also tooth/metal enamel, clarify керамикийн паалан where needed) vs лак (varnish); фритт (frit) vs хайлуулагч (flux); шатаах зуух (kiln) vs шарах шүүгээ (kitchen oven); хувийн жин (SG, dimensionless ratio); "at most" (хамгийн ихдээ / -аас хэтрэхгүй) vs "less than" (-аас бага) vs "at least" (хамгийн багадаа / дор хаяж).'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/mn.md. Standard Mongolian Cyrillic (strict ө and ү codepoints, NFC), polite Та / infinitive UI labels (Хадгалах, Устгах, Цуцлах).',
        'Numbers and dates: ASCII digits 0–9, decimal POINT (1.5), thousands comma (1,234.50), 5%, 1222 °C, 24-hour clock (20:00).',
        'Plural forms: `one` and `other`; avoid attaching vowel-harmony case suffixes directly to variable placeholders ({name}) where vowel harmony depends on the runtime value.',
        'Legal and safety limits: "at most" as хамгийн ихдээ / хэтрэхгүй, never бага ("less than"); keep ёстой ("must"), зохистой/зүйтэй ("should"), болно/боломжтой ("may") distinct.'
      ],
      review: [
        'Mongolian: verify genuine Cyrillic ө/ү (never Latin or ё/у substitutes), decimal point (1.5), and vowel-harmony safety around placeholders.',
        'Mongolian: "at most" is хамгийн ихдээ / хэтрэхгүй, never бага; check every silica, food-contact and safety limit.',
        'Mongolian: шатаах зуух kept apart from kitchen oven; warnings not softened.'
      ],
      backtranslate: [
        'хамгийн ихдээ and хэтрэхгүй mean "at most" (limit passes); бага means "less than" (fails). Translate back strictly.',
        'Translate obligation and warning strength back literally; flag any softened safety warning.'
      ]
    }
  },
  ky: {
    language: 'Kyrgyz',
    country: 'Kyrgyzstan',
    region: 'KG',
    shops:
      'lib/regions/suppliers.js has no Kyrgyz shop yet (KG: none; studios in Bishkek buy commercial glazes via marketplaces or regional EAEU suppliers). Record Kyrgyz craft terms (чопо, карапа, глазурь / сыр, меш) and keep attested Russian/international mineral terms in Kyrgyz Cyrillic where no native term exists, marking unattested rows **Native check**.',
    termbank:
      'Kyrgyz-Russian/English dictionaries (el-sozduk.kg, Yudahin Kyrgyz-Russian Dictionary), National Academy of Sciences of the Kyrgyz Republic terminology lists, and Kyrgyz Wikipedia (Керамика, Чопо, Химия)',
    kilns:
      'Kyrgyz craft and vocational pages: керамика меши / бышыруучу меш (kiln, distinct from духовка / очок for kitchen oven or hearth), бышыруу (firing). Keep Orton cones and technical controller terms clearly glossed.',
    law: 'Kyrgyzstan legislation (med.kg, mlsp.gov.kg, mchs.gov.kg): EAEU Decision No. 299 and TR CU 005/2011 (ceramic food-contact Pb/Cd migration), Ministry of Health/MLSP occupational safety rules, GHS safety data sheets (Коопсуздук паспорту), and 112/103 emergency numbers once KG region data is wired. Describe EU directives (84/500/EEC, CLP) plainly with numbers kept;',
    terms:
      'Kyrgyz dictionaries and Wikipedia ({TERMBANK}); IATE has no Kyrgyz. For software conventions (register, buttons, punctuation), Google and Microsoft Kyrgyz interfaces (Сактоо, Өчүрүү, Жокко чыгаруу, Жөндөөлөр). Kyrgyz carries `plainNotice: true`; mark unattested ceramics rows No source / **Native check**.',
    notes: {
      glossary: [
        'Standard Kyrgyz Cyrillic with ң (U+04A3), ө (U+04E9), ү (U+04AF) (never Kazakh ә/ғ/қ/ұ/һ or bare н/о/у substitutes), Unicode NFC; `plainNotice: true`.',
        'Plural forms: CLDR `ky` has `one` (1 only) and `other` (0, 2+, decimals). Nouns after cardinal numerals remain singular in Kyrgyz (2 рецепт, not 2 рецепттер).',
        'Numbers: ASCII digits 0–9, decimal comma (1,5), space/NBSP thousands separator (1\u00a0234,50 сом), four-digit temperatures ungrouped (1222 °C), percent without space (5%), 24-hour clock (20:00), dates `2026-ж. 13-окт.`.',
        'Pitfalls: глазурь / сыр (glaze — note сыр also means paint/cheese/secret, so clarify керамика глазуру!) vs эмаль (enamel) vs лак (varnish); керамика меши (kiln) vs духовка / очок (kitchen oven/hearth); салыштырма салмак (SG, dimensionless ratio); "at most" (эң көп / ашпашы керек) vs "less than" (аз) vs "at least" (кеминде / эң аз). Keep коргошун (Pb) explicit in lead warnings.'
      ],
      translate: [
        'Style sheet and glossary: docs/translations/ky.md. Standard Kyrgyz Cyrillic (ң ө ү, NFC), polite Сиз register; never copy Kazakh letters (ә ғ қ ұ) from kk.md or leave untranslated Russian phrases.',
        'Numbers and dates: ASCII digits 0–9, decimal comma (1,5), 5%, 1222 °C, 24-hour clock (20:00), dates `2026-ж. 13-окт.`.',
        'Plural forms: `one` and `other`; avoid gluing vowel-harmony suffixes directly to placeholders ({name}).',
        'Legal and safety limits: "at most" as эң көп / ашпаган, never аз ("less than"); keep керек/милдеттүү ("must"), сунушталат ("should"), мүмкүн ("may") distinct; warnings never softened.'
      ],
      review: [
        'Kyrgyz: verify pure Kyrgyz Cyrillic (ң ө ү; 0 Kazakh ә/ғ/қ/ұ leaks and 0 untranslated Russian clauses).',
        'Kyrgyz: "at most" is эң көп / ашпаган, never аз; check every silica, food-contact and safety limit.',
        'Kyrgyz: decimal comma (1,5), glaze disambiguated from paint/cheese, kiln distinct from духовка/очок; warnings not softened.'
      ],
      backtranslate: [
        'эң көп and ашпаган mean "at most" (limit passes); аз means "less than" (fails). Translate back strictly.',
        'Flag any place where сыр reads as "paint" or "cheese" rather than "glaze", and translate obligation strength literally.'
      ]
    }
  }
};

/** The glossary prompt's research lines for an EU language: kiln manuals, EU law, term banks. */
const EU_SOURCES = {
  KILNS: "kiln makers' manuals in {LANGUAGE} (Nabertherm publishes many languages; also Rohde, Uhlig);",
  LAW: 'the {LANGUAGE} texts of EU law on EUR-Lex: Regulation (EC) No 1272/2008 (CLP: hazard words, H-statements, "safety data sheet"), Directive 84/500/EEC (ceramic articles in contact with food: its name and its categories of articles, which the food-contact text must follow), Directive 2004/37/EC (carcinogens; respirable crystalline silica), and the national law on chemical agents at work and its silica limit;',
  TERMS:
    'IATE (iate.europa.eu) and the national term bank of {LANGUAGE} ({TERMBANK}), and the Microsoft {LANGUAGE} style guide for software conventions (register, buttons, punctuation, quotation marks).'
};

/** A language's research lines for the glossary prompt: its own, or the EU's. */
const sources = (code) => {
  const l = LANGUAGES[code];
  return { KILNS: l.kilns || EU_SOURCES.KILNS, LAW: l.law || EU_SOURCES.LAW, TERMS: l.terms || EU_SOURCES.TERMS };
};

/**
 * A language's own rules for one kind of prompt, as {NOTES}: nothing for most
 * languages. In a review prompt they join the list of rulings (item 9); in the
 * others they are a list of their own.
 */
const notes = (code, kind) => {
  const list = (LANGUAGES[code].notes || {})[kind] || [];
  if (!list.length) return '';
  if (kind === 'review') return list.map((note) => `\n   - ${note}`).join('');
  return `\n\nFor {LANGUAGE} in particular:\n\n${list.map((note) => `- ${note}`).join('\n')}`;
};

/** The language codes named on the command line, each one known here. */
const codes = (argv = process.argv.slice(2)) => {
  if (!argv.length) throw new Error('Which languages? For example: ga mt');
  for (const code of argv) {
    if (!LANGUAGES[code]) throw new Error(`${code}: add it to LANGUAGES in wave.js first.`);
  }
  return argv;
};

/** A template from this folder with its {PLACEHOLDERS} filled; fails if one is left. */
const fill = (name, values) => {
  let text = fs.readFileSync(path.join(HERE, name), 'utf8');
  const all = { REPO, BRANCH, SCRATCH: SCRATCH_WIN, ...values };
  // Twice: a value may name another ({LANGUAGE} in a language's notes).
  for (let pass = 0; pass < 2; pass++) {
    for (const [key, value] of Object.entries(all)) text = text.split(`{${key}}`).join(value);
  }
  const left = text.match(/\{[A-Z_]{3,}\}/);
  if (left) throw new Error(`${name}: ${left[0]} is not filled.`);
  return text;
};

/** Writes a file under the scratch folder, making its folder. */
const write = (relative, text) => {
  const file = SCRATCH + relative;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
  return file;
};

/** chunks.md, filled, in the scratch folder: the translation parts and their files. Returns its Windows path. */
const chunks = () => {
  write('chunks.md', fill('chunks.md', {}));
  return SCRATCH_WIN + 'chunks.md';
};

module.exports = {
  ROOT,
  REPO,
  HERE,
  SCRATCH,
  SCRATCH_WIN,
  BRANCH,
  LANGUAGES,
  codes,
  fill,
  write,
  chunks,
  sources,
  notes
};
