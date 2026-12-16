# తెలుగు: style sheet and glossary

For translating Glazecalc into Telugu (`te`), in standard written Telugu as the schools and press of Andhra Pradesh and
Telangana write it, for potters in India (region `IN`: Andhra Pradesh and Telangana). Read [README.md](README.md) first;
[terms.md](terms.md) gives the meaning of every English term below. [hi.md](hi.md) is the model for the shape of this
page, and [kn.md](kn.md) and [ta.md](ta.md), wave I1's finished pages, are its nearest neighbours: where a choice here
differs from theirs, the row says why. Every Telugu message and guide follows this page: one Telugu word for one thing.
Telugu is not offered yet: `te` is known to `lib/regions` ahead of its files. India fires by Orton cones by default, with
temperatures one tap away, and its shops sell Orton cones and label glazes by cone, so the Telugu pages must read well
with Orton cones and temperatures and say nothing about SK cones that the English does not say. Written by the round-9
glossary research (wave I2, 21 October 2026); nothing here is translated yet. The research scripts and what they fetched
are in `scratch/round9/indic/` in the main checkout (`te-cldr.mjs`, `te-suggest.mjs`, `te-pdf.mjs`).

**The owner's choices** (`scratch/round8/plan.md`), as for Hindi, applied in four tiers; every row says its tier:

1. **Craft words** that Indian studio potters say in English (glaze, frit, kiln, bisque, cone, slip, slurry, crazing,
   pinholing): the loanword in Telugu letters as potters say it (గ్లేజ్, ఫ్రిట్, కిల్న్, బిస్క్), with the Telugu term in
   brackets at its first use in each guide section (గ్లేజ్ (గాజు పూత), కిల్న్ (బట్టీ)).
2. **Materials**: the name on the bag. Indian shops sell in English (Clay Station's "CS Potash Feldspar (G-325)", "CS
   Whiting (G-200)", Bhoomi's "Soda Feldspar 1 Kg"), so the material is that English name in Telugu letters (పొటాష్
   ఫెల్డ్స్పార్, వైటింగ్), trade names and grades in Latin letters (Ferro 3134, G-325).
3. **Chemistry and physics** (oxide, mole, formula, oxidation, thermal expansion, viscosity, relative density): the
   Telugu of the school science books as the Telugu Wikipedia writes it (ఆక్సైడ్, మోల్, అణుభారం, ఆక్సీకరణ, క్షయకరణ, ఉష్ణ
   వ్యాకోచం, స్నిగ్ధత, విశిష్ట గురుత్వం), with the potters' loanword first where they use one (ఆక్సిడేషన్ (ఆక్సీకరణ) for an
   oxidation firing is tier 1).
4. **Health, safety and law**: plain Telugu (దుమ్ము, విషపూరితం, సిలికోసిస్, మించకుండా), so that every reader understands
   it; a loanword only where Telugu has no plain word (రెస్పిరేటర్, HEPA).

Other decisions already taken: a sentence ends with the Latin full stop "." (Telugu has no danda in modern print, and
Microsoft's guide says the period is "same as English"); the translations write the digits 0 to 9 only; CLDR groups
Telugu numbers the Indian way (12,34,567.5) when the app formats them, and the translations write only the English's
figures; Telugu's `one` is only 1, so 0 takes `other` (unlike Kannada and Hindi). **No web font**: the page is drawn in the
device's own font (Nirmala UI or Gautami on Windows, Noto Sans Telugu on Android and Linux, Kohinoor Telugu or Telugu
Sangam MN on Apple). Telugu's letters stack below the line (the vattu), so its lines are taller, as Kannada's.

**What the sources could and could not give.** Telugu has almost nothing written about studio glazes. The Indian shops sell
in English; the Hyderabad studios found (Claysutra in Secunderabad, MK Pottery in Gachibowli, Studio Myraa, Jojo's,
House of Clay, Thigulla's in ECIL) have English pages only. Google's suggestions for India in Telugu (21 October 2026)
show that Telugu speakers search for cones in English (కోన్ 6 completes to "cone 6 glazes", "cone 6 temperature celsius",
"cone 6 clay"), that గ్లేజ్ and గ్లేజింగ్ complete only to "అర్థం" (word meaning), and that కిల్న్ completes to nothing.
The Telugu Wikipedia's article **సిరామిక్** gives the modern words (బట్టీ for the kiln, కాల్చిన for fired, బంకమట్టి,
పింగాణీ, మట్టి సామాను, కయోలినైట్, "చైన మట్టి", అల్యూమినా, ఆక్సైడ్లు, గాజు, గ్లేజింగ్), its chemistry and physics articles give
the textbook terms, and the Telugu Wiktionary (from C. P. Brown's dictionary) gives the potter's old word for the kiln,
**ఆవము** ("కుమ్మరి కుండలను కాల్చే పొయ్యి"). Microsoft's Telugu style guide was read in its English text (its Telugu text layer
is scrambled), and Google's and Apple's Telugu help pages give the sign-in words. **Not reached**: CSTT's Telugu glossaries
and the Telugu Akademi's (no page found to read), the Telangana and Andhra Pradesh SCERT Telugu-medium chemistry books (no
direct link found), the Telugu texts of the OSH Code, the Factories Act and the two states' Factories or OSH Rules (no
Telugu text found; PIB's pages found were English), BIS's Telugu titles of IS 9473 and IS 9806 (none found), any Telugu GHS
label text, AIIMS's pages in Telugu (AIIMS has none), Microsoft's Telugu help page for two-step verification (served in
English), the Telugu pages of the Slow Pottery courses and of the two states' craft bodies (none found), and PARI's Telugu
pottery stories (the pages fetched were the English versions). **The kiln-part, controller, firing-log and defect rows rest
on the potters' English and on no Telugu source; the law rows rest on standard Telugu usage and on no Telugu legal text;
the "must/should" forms, the button form and the loanwords' endings rest on Microsoft's guide and standard usage, not on a
Telugu teaching source.**

**The rows a native Telugu potter should check first** (each marked **Native check** below): కిల్న్ and its bracket బట్టీ
against ఆవం (Choices, 2.4); గ్లేజ్ and its bracket గాజు పూత (2.1); కరిగే for melting and ద్రావణీయ for soluble (2.7); the
forms for must, should and may (Register); the button form -ండి (Register); the loanwords' endings through ఉ (Choices);
విశిష్ట గురుత్వం for SG and గ్లేజ్ చిక్కదనం for glaze density (2.6); పచ్చి for unfired and ముడి for raw (2.3); సెగర్ సూత్రం
for the UMF (2.1); సీసం for lead (2.2); మార్గదర్శి for the app's guides and కరదీపిక for a kiln's manual (2.8); the defect
loanwords (2.5); రెస్పిరేటర్ మాస్క్ and the GHS words (2.7); the five guide titles (2.8).

Main sources, cited below by short name (all read 21 October 2026 unless a date is given):

- **Clay Station**: Clay Station, Bengaluru, [flux menu](https://online.claystation.in/collections/flux-menu), as kn.md
  cites it (read the same day by wave I1): "CS Potash Feldspar (G-325)", "CS Soda Feldspar (G-325)", "CS Nepheline Syenite
  (G-325)", "CS Whiting (G-200)", "CS Dolomite (G-325)", "CS Talc (G1-200)", "CS Zinc Oxide (G-325)", "CS Barium Carbonate
  (G)", "CS Wollastonite (G-325)", "Lithium Carbonate (G-200)", "CS Strontium Carbonate (G-200)", "Ferro Frit 3134"; menus
  "Raw Materials" (Clay Minerals, Flux, Opacifier, Silica and Grog, Oxides and Carbonates), "Glazes" (Transparent,
  Translucent, Shino, Celadon), "Underglazes", "Skutt Kilns", "Kiln Accessories", "Orton Cones", "Firing Services", "Clay"
  (Low Fire, Mid Range, High Fire). No Telugu on the site.
- **Bhoomi**: Bhoomi Pottery, [Artha Pottery raw materials](https://in.bhoomi.com/collections/artha-pottery-raw-materials-india)
  and its menus, as ta.md cites them: "Ball Clay 1 Kg", "China Clay Kaolin Calcined 1 Kg", "Frit 1009 Lead Based 1 Kg",
  "Calcium Borate 100 gms", "Iron Oxide Red 100 gms", "Iron Oxide Black 100 gms", "Copper Oxide 100 Gms", "Chrome Oxide 100
  Gms", "Rutile 100 gms", "Soda Feldspar 1 Kg", "Wollastonite 1 Kg"; "Kilns" (Electric Kilns, Gas-fired Kilns, Raku Kilns),
  "Kiln Supplies" (Cones Pyrometric, Cone Plaques, Controllers, Kiln Bat Wash, Pyrometers, Shelves, Vent Systems),
  "Glazes" (Earthenware Glaze, Terracotta Glaze, Stoneware Glaze, Underglaze, Stains, Engobes, Satin Glazes, Crackle
  Glazes), "Firing Range (Cone)". No Telugu.
- **Hyderabad studios**: [Claysutra, Secunderabad](https://lbb.in/hyderabad/claysutra-studio-secunderabad) ("fired and
  glazed, in-house"), and the directory listings of MK Pottery Studio, Studio Myraa, Jojo's Pottery Studio, House of Clay
  and Thigulla's Pottery Studio on [discover.lyfskills.com](https://discover.lyfskills.com/listing/33817): English only.
  They show that Hyderabad's studio potters say glaze, kiln, firing, wheel throwing and hand building in English.
- **Te Wikipedia**: the Telugu Wikipedia, read through its pages and search API:
  [సిరామిక్](https://te.wikipedia.org/wiki/సిరామిక్) ("బట్టీలో అధిక ఉష్ణోగ్రత", "బాగా కాల్చిన", "బంకమట్టి", "పింగాణీగా మారుతుంది",
  "మట్టి సామాను", "కయోలినైట్", "చైన మట్టి", "అల్యూమినా", "మెటల్ ఆక్సైడ్లు", "గాజు", "గ్లేజింగ్", and "వక్రీభవన మెటల్ ఆక్సైడ్లు",
  where వక్రీభవన, the optics word for refraction, stands for refractory: not followed);
  [కుమ్మరి](https://te.wikipedia.org/wiki/కుమ్మరి) ("మట్టితో కుండలను చేయువారిని కుమ్మరి (Potter) అంటారు", "కుమ్మరం (Pottery)");
  [సిలికోసిస్](https://te.wikipedia.org/wiki/సిలికోసిస్) ("వృత్తి సంబంధ శ్వాసకోశ వ్యాధి", "సిలికా ధూళి పీల్చడం", "దుమ్ము",
  "ఊపిరితిత్తులు", "దీర్ఘకాలిక"); [హైడ్రోమీటర్](https://te.wikipedia.org/wiki/హైడ్రోమీటర్) ("ద్రవముల విశిష్టగురుత్వము",
  "సాపేక్ష సాంద్రత", "విశిష్ట గురుత్వం"); [భౌతిక శాస్త్ర నిఘంటువు](https://te.wikipedia.org/wiki/భౌతిక_శాస్త్ర_నిఘంటువు)
  (the physics glossary: "ఉష్ణ వ్యాకోచం", "ద్రవీభవన స్థానం", "ఉష్ణ సంలీనం", "కేంద్రక సంలీనం", "వక్రీభవనం", "స్ఫటికము",
  "పారదర్శక", "అసంపూర్ణ పారదర్శకాలు", "పరారుణ వికిరణాలు", "ఉష్ణోగ్రత"); search snippets: "ఆక్సీకరణ-క్షయకరణ" (9 pages),
  "ద్రావణీయత" (288 pages; "నీటిలో కరుగుతుంది", "ఆల్కహాల్లో కరుగదు": the plain verb కరుగు for dissolving),
  "ద్రవీభవన స్థానం", "స్నిగ్ధత", "అణుభారం … గ్రాములు/మోల్" (158 pages), "మోల్", "క్షార లోహాలు", "క్షార మృత్తిక లోహాలు",
  "లెడ్ లేదా సీసం", "సీసం విషప్రయోగం", "విషప్రభావం", "బ్యూరో ఆఫ్ ఇండియన్ స్టాండర్డ్స్ (BIS)", "అఖిల భారత వైద్య విజ్ఞాన సంస్థ,
  న్యూఢిల్లీ" (84 pages), the title "పింగాణి" hits (32) on cobalt, barium carbonate, lithium and copper oxide in "glass,
  porcelain and glazes", and కిల్న్ in four pages, all brick kilns or a theatre.
- **Te Wiktionary**: [ఆవము](https://te.wiktionary.org/wiki/ఆవము) ("కుమ్మరి కుండలను కాల్చే పొయ్యిని ఆవము అని అంటారు", "a potters
  kiln"); [kiln](https://te.wiktionary.org/wiki/kiln) (Brown: "ఆవము", "a brick kiln" "ఇటిక రాళ్ల సూళ", "kiln of lime stone"
  "సున్నపు అవము"); [glaze](https://te.wiktionary.org/wiki/glaze) (Brown: "అద్దము వేసుట", and for varnish "మెరుగునూనె వేసుట").
- **MS**: [Microsoft Telugu Localization Style Guide](https://download.microsoft.com/download/3/9/2/39283c08-4592-4de9-b0fa-bccce6535cef/tel-ind-StyleGuide.pdf)
  (from aka.ms/telugu-styleguide; created 28 September 2023, revised 5 September 2024), read through its English text, since
  its Telugu text layer comes out scrambled: 3.1 (gender-neutral: plural nouns, వారు for one person, never అతను/ఆమె for a
  generic person; Select → "ఎంచుకోండి"), 4.1.4 ("Microsoft 365లో": an ending joins a Latin name directly), 4.1.5 ("2-D",
  "24 బిట్", "3D", "MFA" kept), 4.1.9 (loanwords take Telugu endings and plurals in -లు: "సర్వర్ నుండి దీనిని తొలగించండి"),
  4.1.11 (మీరు, never నువ్వు: "మీరు మీ సెట్టింగ్లను ఎప్పుడైనా మార్చవచ్చు"), 4.1.12 (punctuation as English; the period "same as
  English"; “ ” for quotations; a hyphen may join an English loanword to a Telugu word; the en dash and em dash "usually not
  used", kept where the source has them; parentheses with no space inside), 4.1.15 ("may + verb" as "verb + possibly":
  "-వచ్చు"), 5.2 (version numbers "4.4", never Telugu digits "౪.౪": marked incorrect), 5.4.2 (errors: "… సాధ్యం కాదు",
  "… విఫలమైంది", "… కనుగొనడం సాధ్యం కాదు", "… అందుబాటులో లేదు", "ఏదో పొరపాటు జరిగింది"; "%s ఇప్పటికే ఉంది"), 5.5.2
  (active voice; passive only where the subject is unknown or the user might feel blamed). Its menu table gives commands
  in the bare stem ("సేవ్ చేయి", "తొలగించు", "కనుగొను"), which is the నువ్వు imperative: not followed (see Register).
- **Google**: Google's Telugu help pages [2-దశల వెరిఫికేషన్ను ఆన్ చేయండి](https://support.google.com/accounts/answer/185839?hl=te)
  ("2-దశల వెరిఫికేషన్", "సైన్ ఇన్", "Google ఖాతా", "పాస్వర్డ్", "హార్డ్వేర్ సెక్యూరిటీ కీ", "బ్యాకప్ కోడ్లు", "పాస్-కీ",
  "వెరిఫికేషన్ కోడ్", "QR కోడ్", "ఈ కంప్యూటర్లో మళ్లీ అడగవద్దు", "నమ్మదగ్గ డివైజ్లలో", "ఆన్ చేయండి", "స్క్రీన్పై కనిపించే
  దశలను ఫాలో అవ్వండి.") and [బ్యాకప్ కోడ్లతో సైన్ ఇన్ చేయండి](https://support.google.com/accounts/answer/1187538?hl=te).
  Google writes a ZWNJ after the virama before most endings ("password", "codes"); every quotation of Google, Apple and
  CLDR on this page has the joiner taken out, and this page's own Telugu has none (Script and spelling).
- **Apple**: Apple's [iPhone User Guide in Telugu](https://support.apple.com/te-in/guide/iphone/iph3d110f84/ios): "సైన్ ఇన్
  చేసి, మీ Apple ఖాతాను నిర్వహించండి", "పాస్వర్డ్లను ఉపయోగించడం", "రెండు-దశల ప్రామాణీకరణను ఉపయోగించడం", "ధృవీకరణ కోడ్లను
  ఆటోమేటిక్గా పూరించడం", "పాస్కీలను ఉపయోగించడం", "సెక్యూరిటీ కీలను ఉపయోగించడం", "సెట్టింగ్స్ను కనుగొనడం",
  "డివైజ్లను కనుగొనడం", "డివైజ్ను తొలగించడం". Microsoft's [two-step verification page](https://support.microsoft.com/te-in/account-billing/how-to-use-two-step-verification-with-your-microsoft-account-c7910146-672f-01e9-50a0-93b4585e7eb4)
  is served in English under te-in.
- **Google suggest**: suggestqueries.google.com with hl=te and gl=IN, web and YouTube (`te-suggest.mjs`): see Search
  terms.
- **CLDR**: Node 24.21's ICU 78.3 (CLDR 48) for `te` (`te-cldr.mjs`): plural categories `one`, `other` (only 1 is `one`;
  0, 0.5, 1.5, 2, 21 are `other`); no ordinal categories but `other`; 12,34,567.5 and 12,500 with Latin digits (numbering
  system `latn`); 5%; the long date "14 అక్టోబర్, 2026", "అక్టోబర్ 2026"; 20:00 on the 24-hour clock (the default short
  time is "8:00 PM"); the months జనవరి, ఫిబ్రవరి, మార్చి, ఏప్రిల్, మే, జూన్, జులై, ఆగస్టు, సెప్టెంబర్, అక్టోబర్, నవంబర్, డిసెంబర్;
  the region names IN భారతదేశం, US యునైటెడ్ స్టేట్స్, DE జర్మనీ, JP జపాన్, HK "హాంకాంగ్ SAR చైనా", AU ఆస్ట్రేలియా, LK శ్రీలంక
  (GB's name, యునైటెడ్ కింగ్డమ్, contains a ZWNJ); English is ఇంగ్లీష్; a list "అ, ఆ మరియు ఇ".
- **IN data**: India's region data in `lib/regions` (safety.js: 112; NPIC at AIIMS New Delhi, 1800 116 117, 24 hours,
  toll free; CMC Vellore's Poisons Information Centre, 1800 425 1213, from anywhere in India; no centre in Andhra Pradesh or
  Telangana is listed; workplace.js: no national silica limit under section 88 of the Code, and Andhra Pradesh's OSH Rules,
  2026, rule 136, Table 2, shown as a state's limit, read in a law firm's copy of the Gazette: secondary; DGOSH; IS
  9473:2002; health ministry: Ministry of Health and Family Welfare).

## Choices for the owner and a native potter

These are the questions this sheet cannot settle from sources; each has a recommendation, used below until answered.

- **Kiln:** **కిల్న్**, with (బట్టీ) at its first use in each guide section. బట్టీ is the Telugu Wikipedia's word and the
  one most readers know, but it is first a brick or lime kiln (Google suggest: "ఇటుక బట్టీలు") and, as బట్టీ పట్టు, rote
  learning (Google suggest: "బట్టీపట్టే విధానం"); **ఆవం** (ఆవము, Te Wiktionary, Brown) is exactly the potter's kiln but rare
  today (Google suggest completes it to names). A native potter may prefer ఆవం as the bracket. Never కొలిమి (a smith's forge
  or a furnace) or ఓవెన్ for a kiln.
- **Glaze:** **గ్లేజ్**, with (గాజు పూత), "a glass coat", at first use per section (No source: a description, since no
  Telugu word for a ceramic glaze was found). **మెరుగు** is shine and polish, and మెరుగుపరచు is "to improve": a glaze in
  మెరుగు would read as "an improvement"; మెరుగునూనె is varnish (Brown). Brown's "అద్దము వేసుట" (to glaze) is archaic.
- **Melting and dissolving:** everyday Telugu says **కరుగు** for both ("నీటిలో కరుగుతుంది", Te Wikipedia; "గ్లేజ్
  కరుగుతుంది"). The page keeps them apart: **soluble ద్రావణీయ, insoluble అద్రావణీయ, solubility ద్రావణీయత** (Te Wikipedia's
  ద్రావణీయత, 288 pages), always; **melt కరుగు** only for heat ("బట్టీలో కరుగుతుంది"), melting point **ద్రవీభవన స్థానం**; and
  dissolving, where a verb is needed, **"నీటిలో కరుగు", "ఆమ్లంలో కరుగు"** with the water or acid always named. A
  "low-solubility lead frit" is "తక్కువ ద్రావణీయత గల సీసం ఫ్రిట్", never "తక్కువగా కరిగే", which reads "low-melting". Native
  check that ద్రావణీయ reads plainly to a potter.
- **Specific gravity:** **విశిష్ట గురుత్వం** (Te Wikipedia's హైడ్రోమీటర్, the textbook term for a ratio), never సాంద్రత
  (density in g/cm³). The setting "Glaze density" is **గ్లేజ్ చిక్కదనం** (thickness of a liquid), so that సాంద్రత never names
  it. Native check.
- **Porcelain and పింగాణీ:** porcelain is **పోర్సిలెయిన్ (పింగాణీ)**. In everyday Telugu పింగాణీ is any china crockery
  ("పింగాణీ పాత్రలు", "పింగాణీ జాడీ", Google suggest), so it never stands alone for porcelain.
- **Buttons:** the polite imperative in **-ండి** (సేవ్ చేయండి, ముద్రించండి, పోల్చండి, తొలగించండి), as Google and Apple write
  their steps ("ఆన్ చేయండి", "సైన్ ఇన్ చేసి … నిర్వహించండి") and as MS writes its own examples ("ఎంచుకోండి",
  "తొలగించండి"). MS's menu table gives the bare stem (సేవ్ చేయి, తొలగించు), which read as a command is the నువ్వు form: not
  used. Native check: Telugu Android writes some short buttons in the stem.
- **Loanwords' endings:** a loanword ending in a consonant takes Telugu endings and the plural through the vowel ఉ, as
  Telugu adapts English nouns (బస్ → బస్సు, బస్సులు, బస్సులో): గ్లేజులు, గ్లేజును, గ్లేజులో; కిల్నులో, కిల్నును; కోనులు;
  ఫ్రిట్టులు, ఫ్రిట్టును (a short closed syllable doubles its last consonant); కంట్రోలరును; ఆక్సైడులు. Never a ZWNJ before the
  ending (as Google and Apple write "పాస్వర్డ్లను"), which the check rejects, and never a spaced ending after a
  Telugu-letter loanword ("గ్లేజ్ ను"). The bare form with the virama (గ్లేజ్, కిల్న్) stands where no ending follows: in a
  label, a heading, before another word. A spaced or joined ending is right only after Latin letters, a figure or a
  placeholder (Placeholders and names). The Te Wikipedia writes "ఆక్సైడ్లు" (the plural joined as a conjunct); the ఉ form is
  chosen because it works for every ending, not only -లు. Native check, ఫ్రిట్టు and కిల్ను first.
- **Guide and manual:** the app's guides are **మార్గదర్శి** (plural మార్గదర్శులు; మార్గదర్శకాలు is "guidelines"), a kiln's
  manual **కరదీపిక** (a handbook). Never the same word, and never మాన్యువల్ for a manual, which would collide with the
  manual kiln. గైడ్ కోన్ is a cone's name.
- **Lead, సీసం, సీసా:** lead is **సీసం** (Te Wikipedia: "లెడ్ లేదా సీసం"); **సీసా** is a bottle, and **సీస పద్యం** a verse
  metre (Google suggest: "సీసం పద్యం లక్షణాలు"). Check every one; the metal always with PbO or ఫ్రిట్ near it at first use.
- **Poison line:** AIIMS's National Poisons Information Centre (1800 116 117) is verified (IN data). AIIMS has no Telugu
  pages, so the name stays as published, in English, with a Telugu description once: "జాతీయ విష సమాచార కేంద్రం" (No
  source), and AIIMS as **అఖిల భారత వైద్య విజ్ఞాన సంస్థ (AIIMS), న్యూఢిల్లీ** (Te Wikipedia).
- **Unfired and raw:** **పచ్చి** is unfired ware and clay (పచ్చి కుండ: Telugu's own word for an unfired pot); **ముడి** is raw
  in the materials' sense (ముడి పదార్థాలు, ముడి వైటింగ్). Never పచ్చి for a raw material, never ముడి for greenware. Native
  check.
- **Unity formula:** **సెగర్ సూత్రం (UMF)**, as kn.md. No Telugu name for the UMF was found. Native check.
- **Leach test:** **లీచింగ్ పరీక్ష (లోహ విడుదల పరీక్ష)**; "ప్రయోగశాలలో" only where the English says laboratory. Native check.
- **Unborn child:** **గర్భస్థ శిశువు** in every hazard line (2.11). Native check.
- **Kiln dial labels** stay in Latin (Off, Low, Medium, High) with a Telugu gloss at first use, as Indian kilns print them.
  Native check.
- **Studio potter:** **కుమ్మరి** is the potter in general and also a caste's name (Google suggest: "కుమ్మరి కులం"); a
  studio potter in the guides is **కుండల కళాకారులు** (pottery artists) where the English means studio potters, **కుమ్మరులు**
  only where it means traditional potters. Native check.

## 1. Style sheet

### Register

**మీరు**, with its verb forms, in the interface, errors, notices, emails, the safety text and the guides alike; never
నువ్వు (నీవు) and its forms (చేయి, చూడు as a command). MS 4.1.11: "you" is "meeru (respect) not nuvvu (non-respect)"; Google
and Apple address the reader so ("మీ Apple ఖాతాను నిర్వహించండి"). Plain everyday words rather than Sanskrit ones where
both exist: ఎంచుకోండి, మార్చండి, చూడండి, మళ్లీ ప్రయత్నించండి. "దయచేసి" (please) only where the English says please.

- **Button:** "సేవ్ చేయండి" (Save), "పోల్చండి" (Compare), "తొలగించండి" (Remove, as Apple writes it).
- **Error:** the computer never speaks in the first person; MS's patterns: "రెసిపీని సేవ్ చేయడం సాధ్యం కాలేదు. మళ్లీ
  ప్రయత్నించండి.", "ఈ ఫైలును చదవడం సాధ్యం కాలేదు.", "ఏదో పొరపాటు జరిగింది."
- **Notice:** a plain statement: "ఈ పేజీని AI అనువదించింది. ఇంగ్లీష్ పేజీని చదవడానికి ఇక్కడ చూడండి."
- **Guide sentence:** an impersonal statement or the -ండి imperative: "గ్లేజును 80 మెష్ జల్లెడ ద్వారా రెండుసార్లు వడకట్టండి.",
  "పదార్థాలను తూకం వేసేటప్పుడు రెస్పిరేటర్ ధరించండి.", "గ్లేజ్ మరీ మందంగా ఉంటే ఫైరింగులో కారిపోతుంది."
- **Should, must, may** stay apart, as the English has them. Telugu's -ఆలి (చేయాలి) alone covers both "should" and
  "must", so "must" takes a marker:
  - "must" → **తప్పనిసరిగా … -ఆలి** ("తప్పనిసరిగా పరీక్షించాలి"); a legal duty ("shall",
    "is required") → **తప్పనిసరి**. "must not" → **-రాదు** ("పొడిగా ఊడ్చరాదు"), the firm prohibition of notices and law;
    in a short step **-కండి** ("పొడిగా ఊడ్చకండి") where the English's "don't" is an instruction.
  - "should" → **-ఆలి** ("మాస్క్ ధరించాలి") or **-డం మంచిది** ("మాస్క్ ధరించడం మంచిది"); "should not" → **-కూడదు**. Never
    తప్పనిసరిగా or తప్పనిసరి for "should", never మంచిది for "must".
  - "may" (a hazard, a hedge that must survive) → **-వచ్చు** with the material as subject ("క్యాన్సర్ కలిగించవచ్చు",
    "ఇందులో కొంత సన్నని క్వార్ట్జ్ ఉండవచ్చు"), or **-అవకాశం ఉంది** where -వచ్చు could read as permission (MS 4.1.15: "may
    - verb" as "verb + possibly"). "may" (permission) → **-వచ్చు** with మీరు ("మీరు … ఉపయోగించవచ్చు"). The hedge is never
      dropped to a plain statement.
  - "must be tested" → **తప్పనిసరిగా పరీక్షించాలి** / **తప్పనిసరిగా పరీక్ష చేయించాలి**: the test is done, not passed; never
    "పరీక్షలో ఉత్తీర్ణం కావాలి".
  - "some" (some fine quartz) → **కొంత** (a quantity, unstated), never **కొద్దిగా** or **కొంచెం** (a little). "never" →
    **ఎప్పుడూ … కూడదు / ఎన్నడూ … లేదు** only where the English says never; no ఎల్లప్పుడూ, ఖచ్చితంగా or పూర్తిగా the English
    lacks.
  - The other hedges survive too: "mainly" → **ప్రధానంగా**, never మాత్రమే (only); "tend to" → **…ే అవకాశం ఎక్కువ** or
    **…ే ధోరణి ఉంది**; "about", "usually", "often" → **సుమారు**, **సాధారణంగా**, **తరచుగా**; "can" (a possibility) →
    **-వచ్చు**; "part way" → **కొంతవరకు**, not సగం. "only" is మాత్రమే only where the English says only.
  - **"unless … or …"** keeps the "or" (లేదా): the US decorative-ware rule (a label and a notice, or a hole) once read
    "and" in Kannada. Check every unless, or, not and without in a safety sentence against the English.
  - **"have it tested", "should be tested"** (by a laboratory) → **పరీక్ష చేయించండి**, **పరీక్ష చేయించాలి**: someone else
    does the test; **పరీక్షించండి** is a test you do yourself (a test tile).

### Buttons, menus, headings, labels and tabs

- **Buttons and menu commands:** the -ండి imperative, short, the verb last: సేవ్ చేయండి, ముద్రించండి, పోల్చండి, తొలగించండి,
  రద్దు చేయండి, పదార్థాన్ని జోడించండి. A loanword verb takes చేయండి: స్కాన్ చేయండి, సైన్ ఇన్ చేయండి (Google, Apple). Not
  "దయచేసి సేవ్ చేయండి", not the stem సేవ్ చేయి.
- **Headings, tabs, page titles:** a noun phrase: "రెసిపీలు", "సెట్టింగ్స్", "ఫైరింగ్ లాగ్", "కోనులు, హీట్వర్క్". A heading that names an activity takes the verbal noun in **-డం** (Apple: "పాస్కీలను ఉపయోగించడం"):
  "Mixing the glaze" → "గ్లేజ్ కలపడం", "Typing amounts" → "పరిమాణాలు టైప్ చేయడం". A question stays one: "గ్లేజ్ ఎందుకు
  కారుతుంది?"
- **Field labels:** a noun; the colon where the English has one, no space before it: "పదార్థం పేరు:".
- **Confirmations:** the passive in **-బడింది** or the plain past of a loanword verb, which agree with nothing: "Saved:
  {name}" → "సేవ్ అయింది: {name}"; "Removed" → "తొలగించబడింది".
- **Progress:** "Saving…" → "సేవ్ అవుతోంది…".
- **Settings** as a page or tab is "సెట్టింగ్స్" (Apple's English plural); with an ending through ఉ, సెట్టింగ్సులో, సెట్టింగ్సును (Choices).

### Capitalisation

Telugu has no capitals; the English's Title Case and sentence case go with the English words. Latin words inside Telugu
text keep the English's case where they are names, codes, units or formulas (Orton, SK, UMF, LOI, Ferro 3134, N95,
mg/m³, SiO₂), with a space on each side ("Orton కోన్ 6", "Ferro 3134 లో") unless an ending joins them (Placeholders and
names). An English loanword is written in Telugu letters (గ్లేజ్, ఫ్రిట్, కిల్న్), never in Latin ones, unless it is a trade
name, a trademark (Kiln-Sitter, Zircopax), a company or brand (Google, Apple, Skutt), a code or a unit. MS 5.2 keeps product
names in Latin; Apple and Google keep their own ("Apple ఖాతా", "Google ఖాతా"), and so does this page. MS 4.1.2: common
acronyms (ISO, ANSI) stay in Latin letters, never spelled out; so do SG, LOI, UMF, SDS, CO, HEPA.

### Script and spelling

- **Telugu letters as the Andhra Pradesh and Telangana schools and press write them**, with the virama (్) at the end of a
  loanword (గ్లేజ్, కిల్న్, కోన్) and the stacked below-base consonants (the vattu) inside a word (ఫెల్డ్స్పార్, క్వార్ట్జ్,
  స్ప్రే, ఫ్రిట్టు). Both states write the same standard; no dialect forms (MS 5.5.2).
- **No ZWJ and no ZWNJ** (the i18n check rejects both; every file is NFC). Google and Apple write a ZWNJ after the virama
  to keep a letter from stacking ("పాస్వర్డ్", "కోడ్లు", "డివైజ్లను", "పాస్కీలను"); every Telugu word on this page is
  written without it, and so are the translations: inside a word, the conjunct (పాస్వర్డ్, పాస్కీ, హీట్వర్క్, స్టోన్వేర్);
  before an ending, the ఉ link (కోడులు, డివైజులు; Choices); between two words, a space (సైన్ ఇన్). A browser's own region
  name may contain a ZWNJ (CLDR's యునైటెడ్ కింగ్డమ్): that is the value of `{region}` at run time, never typed into a
  translation.
- **Spellings of chemical names** as the Te Wikipedia writes them: కాల్షియం, సోడియం, పొటాషియం, మెగ్నీషియం, బేరియం,
  లిథియం, స్ట్రాన్షియం, టైటానియం, జిర్కోనియం (the -ియం ending); ఆక్సైడ్, కార్బొనేట్, సిలికేట్, బోరేట్.
- **Long vowels for the English long sounds**: గ్లేజ్ (ē), కోన్ (ō), క్లే, స్టోన్వేర్; ా with య for the a of "cat" (మ్యాట్,
  బ్యాచ్, శాటిన్, క్యాల్సిన్డ్). **సిరామిక్** with ి, as the Te Wikipedia's title and Google's suggestions write it ("సిరామిక్
  టైల్స్"), not సెరామిక్.
- **Latin text** inside Telugu: units, formulas, trade names, codes and cone numbers exactly as the English writes them (10
  g, 1222 °C, Ferro 3134, Orton కోన్ 6, SiO₂).
- **Digits** are 0 to 9 only (see Numbers and units).

### Punctuation

- **The full stop "."** ends a sentence (MS 4.1.12: "same as English"), with no space before it and one after. A heading,
  a button and a list item that is not a sentence end with nothing. Never the danda "।", which modern Telugu does not use.
- **Comma, question mark, colon, semicolon, exclamation mark** as in English, no space before them (MS 4.1.12). No "!"
  in the app's own voice.
- **Quotation marks:** “ ” for quotations and for a word quoted (“బోరాన్ బ్లూ”; MS: Telugu “” for speech or a quotation),
  ‘ ’ inside them. **UI names in running text** (buttons, tabs, settings) in single curly quotes: "‘పోల్చండి’ ఎంచుకోండి".
  Never the straight ' around a name: before `{`, `}` or `#` ICU reads it as a quote (README).
- **Parentheses** as English, no space inside them (MS).
- **Dashes:** the en dash for ranges with no spaces (10–60%, కోన్ 06–04; MS keeps it where the source has it: "15–20");
  no em dash in the app's own text (MS: "usually does not use em dash"): a comma, a colon or a new sentence instead. A
  hyphen in compounds as the English has it (డ్రాప్-అండ్-హోల్డ్, లెదర్-హార్డ్), and as Apple writes "రెండు-దశల". MS's hyphen
  between a loanword and a Telugu ending is not used (Choices: Loanwords' endings).
- **Ellipsis** "…" where the English has one.

### Numbers and units

- **The digits 0 to 9** wherever the English has digits (the international form of Indian numerals; CLDR's `te` uses
  them, numbering system `latn`, and MS 5.2 marks "౪.౪" incorrect). Never Telugu digits (౧ ౨ ౩), which the numbers check
  does not read, never spelled-out figures where the English has digits.
- **The decimal point and the English's figures as the English writes them:** 1.5; 0.025; 12,500; 1222 °C and 1000 g
  ungrouped. The app formats numbers itself, the Indian way (12,34,567.5); a translation writes only the English's figures,
  never లక్ష or కోటి for one ("12,500" stays 12,500, never "పన్నెండు వేల ఐదు వందలు").
- **Percent:** 5%, no space (CLDR); a range 10–60%. "percent" in a sentence is **శాతం** only where the English spells
  out "percent" ("5 శాతం" is not used for "5%").
- **Units:** the English's symbols in Latin letters, with the English's spacing: g, kg, mg, µg, mL, L, mm, cm, °C, °F, °Bé,
  %, mg/m³, µg/cm²; never గ్రా., కి.గ్రా., సెం.మీ. or the word for the symbol (the numbers check does not read them). The unit's
  name in running text where the English spells it ("grams" → గ్రాములు, as the Te Wikipedia's "గ్రాములు/మోల్"). Inches and
  feet are the words **అంగుళాలు** and **అడుగులు** (one: అంగుళం, అడుగు), with the metric figure in brackets as the English
  gives it: "12 అంగుళాలు (30 cm)".
- **Postpositions after a figure:** Telugu's postpositions for limits and ranges are separate words, so a figure needs no
  ending: "కోన్ 6 వరకు", "9:00 నుండి 17:00 వరకు", "2.5 cm కంటే తక్కువ", "25 mm మించని". A case ending that joins the figure
  is joined without a space, as MS writes it after a Latin name ("1948లో", "6లో"); after a unit symbol it is set apart
  ("ప్రతి 100 g లో").
- **A number the English writes as a word** ("two coats", "three tiles", "once", "one number hotter") stays a word, since
  a digit would be a figure the English lacks and the check rejects it: "రెండు పొరలు", "మూడు టైల్స్", "ఒకసారి", "ఒక నంబరు
  ఎక్కువ వేడి". Where the English has the digit, the digit stays: "3 coats" → "3 పొరలు".
- **Dates:** "14 అక్టోబర్ 2026", "అక్టోబర్ 2026": the day, the month named beside the year, the Gregorian calendar, never a
  Shaka or Telugu-calendar year (no ఉగాది year, no తెలుగు సంవత్సరం name). CLDR's own long form is "14 అక్టోబర్, 2026"; the
  app formats the dates it prints, so this rule is for dates written in a sentence. The month names are CLDR's (see CLDR
  above).
- **Clock times:** the 24-hour clock, **20:00**, with గంటలకు if the sentence needs it ("20:00 గంటలకు"). "8am to 8pm" →
  "8:00 నుండి 20:00 వరకు"; "Monday to Friday 9:00 to 17:00" → "సోమవారం నుండి శుక్రవారం వరకు 9:00 నుండి 17:00 వరకు". Never
  ఉదయం, మధ్యాహ్నం, సాయంత్రం or రాత్రి with a 12-hour figure ("రాత్రి 8 గంటలకు"), which the check reads as 8, and never AM or
  PM. "24 hours" → "24 గంటలు"; "24/7" → "24/7" or "రోజుకు 24 గంటలు, వారానికి 7 రోజులు" (both figures kept).
- **No figures the English lacks:** no Telugu digits, no లక్ష or కోటి, no Shaka years, no SK or Orton equivalents, no
  converted units, no IS numbers (IS 9473, IS 9806) where the English names none.

### Plural forms

CLDR gives Telugu two cardinal categories (ICU 78.3: `[ 'one', 'other' ]`). **`one` is only the integer 1** (`n = 1`):
0, 0.5, 1.5, 2 and 21 are `other`. This differs from Hindi and Kannada, whose `one` covers 0. Telugu has no ordinal
categories but `other`.

| Category | Numbers                    | Example                                                                          |
| -------- | -------------------------- | -------------------------------------------------------------------------------- |
| `one`    | 1                          | 1 పదార్థం, 1 పొర, 1 రెసిపీ, 1 గ్లేజ్, 1 కోన్                                                |
| `other`  | 0, 0.5, 1.5, 2, 3, 21, 100 | 0 పదార్థాలు, 2 పదార్థాలు, 3 పొరలు, 21 రెసిపీలు, 2 టైల్స్, 5 గ్లేజులు, 3 ఫ్రిట్టులు, 2 కోనులు, 0.5 g |

Every plural message has both forms, and `=0 {…}` stays where the English has it:
`{count, plural, one {# material} other {# materials}}` → `{count, plural, one {# పదార్థం} other {# పదార్థాలు}}`. The
`other` form must read right for 0 ("0 పదార్థాలు" is good Telugu). Where the English's `one` has no `#` ("this passkey",
"it"), the `one` form may drop `#` too, since `one` is only 1 in Telugu, but keep `#` where the check asks for it:
`{count, plural, one {ఈ పాస్కీ} other {ఈ # పాస్కీలు}}`.

How the noun takes the number: after a figure Telugu writes the plural noun in **-లు** (MS 4.1.9: "డౌన్లోడ్లు",
"వెబ్సైట్లు"); the case ending follows -లు (పదార్థాలను, పదార్థాలలో). Telugu marks gender in the verb: things (and all
loanwords for things) are అమహత్ (non-masculine, in the grammar's terms), so a finite verb takes the neuter forms:
singular -ఉంది / -తుంది, plural -ఉన్నాయి / -తాయి.

| Noun                    | `one`   | `other`   | `other`, with an ending |
| ----------------------- | ------- | --------- | ----------------------- |
| పదార్థం (material)        | # పదార్థం | # పదార్థాలు  | # పదార్థాలలో                |
| పొర (coat)               | # పొర    | # పొరలు    | # పొరలలో                  |
| రెసిపీ (recipe)            | # రెసిపీ   | # రెసిపీలు   | # రెసిపీలను                |
| టైల్ (tile)               | # టైల్    | # టైల్స్     | # టైల్స్ మీద                |
| గ్లేజ్ (glaze)             | # గ్లేజ్   | # గ్లేజులు  | # గ్లేజులలో                |
| ఫ్రిట్ (frit)              | # ఫ్రిట్   | # ఫ్రిట్టులు | # ఫ్రిట్టులలో               |
| కోన్ (cone)               | # కోన్    | # కోనులు   | # కోనులతో                 |
| ఫైరింగ్ (firing)           | # ఫైరింగ్  | # ఫైరింగులు | # ఫైరింగులలో               |
| గంట (hour)              | # గంట   | # గంటలు   | # గంటలలో                 |
| నిమిషం, రోజు (minute, day) | # నిమిషం  | # నిమిషాలు   | # రోజులలో                 |
| అక్షరం (character)       | # అక్షరం | # అక్షరాలు  | # అక్షరాల                 |
| కోడ్ (code)               | # కోడ్    | # కోడులు   | # కోడులలో                 |
| పాస్కీ (passkey)           | # పాస్కీ   | # పాస్కీలు   | # పాస్కీలను                |
| పాత్ర (piece, pot)        | # పాత్ర   | # పాత్రలు   | # పాత్రల మీద               |

A Telugu noun in -ం takes -ాలు (పదార్థం → పదార్థాలు, నిమిషం → నిమిషాలు); a loanword ending in a vowel takes -లు directly
(రెసిపీలు, పాస్కీలు); one ending in a consonant takes -ులు (గ్లేజులు, కోనులు), a short closed syllable doubling its last
consonant (ఫ్రిట్ → ఫ్రిట్టులు); "tile" keeps the shops' English plural టైల్స్ (Google suggest: "సిరామిక్ టైల్స్"). The
passive needs no agreement, so prefer it in plural messages: `one {# పదార్థం జోడించబడింది} other {# పదార్థాలు
జోడించబడ్డాయి}`. A weight or temperature takes no noun: `{n} g`.

### Placeholders and names

Telugu joins its case endings to the word (-ను / -ని, -కు / -కి, -లో, -తో, -యొక్క), and some change with the word's last
sound (ఇంటికి, ఊరికి, ఫైలుకు), so a placeholder whose value is a word cannot take one that changes. Four ways, in this
order:

1. **The అనే construction** ("called"), with a generic noun that takes the ending: "{name} అనే రెసిపీని సేవ్ చేశారు"
   ({name} was saved), "{name} అనే పదార్థం ఇప్పుడు తయారు కావడం లేదు" ({name} is no longer made), "{library} అనే
   లైబ్రరీలో".
2. **The label form**, where the English allows it: "Saved: {name}" → "సేవ్ అయింది: {name}"; "Shops in {region}" →
   "దుకాణాలు: {region}".
3. **An ending that never changes, joined with no space**, as MS joins it after a Latin name ("Microsoft 365లో", "%s
   ఇప్పటికే ఉంది"): -లో, -లోని, -తో, -యొక్క, and the postpositions నుండి, వరకు, కోసం, కంటే, మీద written apart: "{region}లో",
   "{name}తో", "{year} నుండి", "{count} వరకు". Never -ను/-ని or -కు/-కి on a placeholder (they change with its last sound);
   use 1 for those.
4. A trade name in Latin letters is like a placeholder: "Ferro 3134 అనే ఫ్రిట్", "ఫ్రిట్ Ferro 3134", "Ferro 3134లో".

`{count}`, `{year}` and other numbers take the invariant endings and postpositions ("{year}లో", "{year} నుండి"; see Numbers
and units). `{region}` is a country's or region's name in Telugu from the browser (భారతదేశం, యునైటెడ్ స్టేట్స్, జర్మనీ, జపాన్;
Hong Kong is "హాంకాంగ్ SAR చైనా", a region): **never call it a country** (never "{region} దేశం", and note భారతదేశం already
ends in దేశం). Where a noun is needed, ప్రాంతం (region) or ప్రదేశం (place): "మీరు పని చేసే ప్రాంతం: {region}".

### Cones

Orton cones are written **Orton** in Latin letters wherever the English says Orton, beside **కోన్** (the potters' word:
Clay Station's "Orton Cones", Bhoomi's "Cones Pyrometric"; Google suggest: కోన్ 6 completes to "cone 6 glazes", "cone 6
temperature celsius"), with the Telugu **శంకువు** in brackets at the first use in each guide section: "కోన్ (శంకువు)".
"Orton కోన్ 6", "కోన్ 06", "Orton కోనులు". కోన్ is neuter: "కోన్ వంగుతుంది", "కోన్ 6 వరకు కాల్చండి". **SK cones** are written
SK with the number as printed (SK 6a) where the English has them; India does not use them. **Seger** is **సెగర్** only where
the English says Seger: the firing guide's older European Seger cones (సెగర్ కోనులు) and the **సెగర్ సూత్రం** (the unity
molecular formula, UMF), which is another thing and never names a cone. Never give an SK number for an Orton number or the
reverse, nor say they are equal, nor add a cone to "mid fire" or "high fire" where the English has none.

- **One number hotter, one number cooler:** "ఒక నంబరు ఎక్కువ వేడి" and "ఒక నంబరు తక్కువ వేడి" (the guard cone is "ఒక నంబరు
  ఎక్కువ వేడి కోన్"); never ఎత్తైన, కింది, పెద్ద or చిన్న, and never "a higher number": cone 05 is cooler than 04 ("కోన్
  05, కోన్ 04 కంటే ఒక నంబరు తక్కువ వేడి").
- **cone 06** is written 06 with its zero and read "సున్నా ఆరు"; never 6.
- **A range's ends:** "upper cone", "next higher cone number" → "ఎక్కువ వేడి కోన్", "ఒక నంబరు ఎక్కువ వేడి తర్వాతి కోన్", even
  inside a quotation; never "పెద్ద నంబరు కోన్".
- **A share:** "{percent}% of the {oxide}" is the share of all of that oxide: "మొత్తం {oxide}లో {percent}%", never the
  other way round.
- Not శంకువు alone in running text (the geometric cone), and "పైరోమెట్రిక్ కోన్" only for the English's "pyrometric cone".

### The unity formula

**సెగర్ సూత్రం (UMF)**: written so at its first use in each guide section and in the setting, "సెగర్ సూత్రం" afterwards. The
app's short "Unity formula" is "సెగర్ సూత్రం", the label "Unity:" is "సెగర్:". "unity" as the scaling is **యూనిటీ**,
explained once as "ఫ్లక్సుల మొత్తాన్ని ఒకటిగా చేయడం" (ఒకటి as a word: the English has no digit). The three columns: గ్లాస్
ఫార్మర్ (RO₂), స్టెబిలైజర్ (R₂O₃), ఫ్లక్స్ (R₂O, RO). "formula" alone in a chemical sense is **సూత్రం**; a glaze recipe is
**రెసిపీ**: never సూత్రం for a recipe. No Telugu name for the UMF was found (No source; Native check). Where the English
names both ("unity molecular formula, also called the Seger formula"): "యూనిటీ అణు సూత్రం, దీనినే సెగర్ సూత్రం అని కూడా
అంటారు". Avoid "మూల సూత్రాలు" for "first principles" (it would read "basic formulas"): ప్రాథమిక సిద్ధాంతాలు.

### Gender-neutral wording

Telugu marks gender in the third person and in the verb: a man is మహత్ (అతను, చేశాడు), a woman and things share the
non-masculine forms (ఆమె చేసింది, అది చేసింది), and the respectful plural (వారు, చేశారు) covers anyone. So:

- **మీరు forms** carry no gender: "మీరు సేవ్ చేశారు", "మీరు ఉపయోగించవచ్చు".
- **Imperatives** (-ండి) and the **passive** (-బడింది) carry no gender: "సేవ్ అయింది", "మాస్క్ ధరించాలి".
- **Things** are neuter, loanwords included: "గ్లేజ్ కరుగుతుంది", "కిల్న్ ఆఫ్ అవుతుంది", "కోనులు వంగుతాయి".
- **A person in general** is plural or the respectful వారు, never అతను or ఆమె (MS 3.1: "Don't use gendered pronouns … in
  generic references"; "use plural noun forms (ప్రజలు, వ్యక్తులు, విద్యార్థులు)"): "కుండల కళాకారులు", "వినియోగదారులు",
  "ప్రజలు"; MS's own example: "సముచితమైన హక్కులు కలిగి ఉన్న వినియోగదారు …".
- **Companies, makers, suppliers and agencies** are neuter singular: "Orton చెబుతుంది", "HSE చెబుతుంది", "Digitalfire
  వివరిస్తుంది"; several together take the neuter plural ("Potclays, Bath Potters అమ్ముతాయి"); a named person takes the
  respectful plural ("Derek Au … చెబుతారు").

### The reader in the guides

మీరు where the sentence needs a subject; steps are -ండి imperatives; explanations are impersonal ("గ్లేజ్ మరీ మందంగా ఉంటే
కారిపోతుంది"). Short plain sentences, as the English, one Telugu sentence for one English sentence where Telugu allows;
active voice (MS 5.5.2). Quotations from sources are translated into “…” and keep their figures as the English writes
them. **The bracketed Telugu term** (tier 1 and 2 rows below) goes right after the loanword at its first use in each guide
section, before the `{{en: …}}` mark where the term has one: "ఫ్లక్స్ (ద్రవీకారి){{en: flux}}". Never in a button, a label,
a table heading or a message of the JSON files; in the glossary of glazing-basics (the definition list), each term line may
give it once.

### The app's feature names

Written exactly as on the button or tab; in running text in single curly quotes, ‘…’, unless the English wraps the name in
`<b>` or another tag: then the tag, without quotes. A quoted label in a guide or a help text must be the real label in
te.json, recipe/te.json, library/te.json or account/te.json (the Glob tool does not list these files; open them by path),
and a quoted section title the real heading. A name takes no ending, so attach a generic noun that takes it: "‘పోల్చండి’
సౌకర్యాన్ని ఉపయోగించండి", "‘నా పదార్థాలు’ ట్యాబులో", "‘సీసాన్ని మార్చండి’ సౌకర్యం". Inside `<settings>…</settings>` write the
word the sentence needs ("<settings>సెట్టింగ్స్</settings>లో" or "<settings>సెట్టింగ్స్లో</settings>").

| English                     | Telugu (button, label) | In running text            |
| --------------------------- | ---------------------- | -------------------------- |
| Compare                     | పోల్చండి                  | పోలిక; ‘పోల్చండి’ సౌకర్యం         |
| Suggest amounts and compare | పరిమాణాలు సూచించి పోల్చండి     | ‘పరిమాణాలు సూచించి పోల్చండి’ సౌకర్యం |
| Match with what I have      | నా దగ్గర ఉన్నవాటితో సరిపోల్చండి  | ‘నా దగ్గర ఉన్నవాటితో సరిపోల్చండి’    |
| Replace lead                | సీసాన్ని మార్చండి             | ‘సీసాన్ని మార్చండి’ సౌకర్యం         |
| Settings                    | సెట్టింగ్స్                 | సెట్టింగ్స్                     |
| Notebook                    | నోట్బుక్                  | స్టూడియో నోట్బుక్                |
| Notes (the page, the menu)  | నోట్స్                    | [నోట్స్](/notes)              |
| Library                     | లైబ్రరీ                   | పదార్థాల లైబ్రరీ                 |
| Standard                    | ప్రామాణిక                  | ప్రామాణిక పదార్థాలు               |
| My materials                | నా పదార్థాలు               | ‘నా పదార్థాలు’ ట్యాబ్             |
| Trial                       | ట్రయల్                   | ట్రయల్                       |

### Law in India

As the law writes it, never paraphrased. **No Telugu text of the Acts or standards was read** (see the opening), so the
words below are standard Telugu usage, kept apart by the rules here; a reader with the Telugu Gazette of either state
should confirm them. India's Acts are in Hindi and English; the region data cites the English, so a Telugu title is given
once beside it.

- **Limits:** "at most", "no more than", "up to" → **గరిష్ఠంగా** or **… మించకుండా** / **… మించని** (the limit itself
  passes), in the safety, regions and records files and the guides alike: "up to 25% nepheline syenite" in a hazard line →
  "గరిష్ఠంగా 25%", "babies up to 12 months old" → "12 నెలలు మించని వయసు గల పసిపిల్లలు". **వరకు** only where "up to" is no
  limit: a usage range ("60% వరకు ఉపయోగిస్తారు"), a temperature reached ("కోన్ 6 వరకు కాల్చండి"), a time ("{date} వరకు").
  "less than", "under", "below" → **… కంటే తక్కువ** (it does not pass); "at least", "or more" → **కనీసం** or **… కంటే
  తక్కువ కాకుండా**; "more than", "over", "above" → **… కంటే ఎక్కువ**. Never తక్కువ for "at most", never ఎక్కువ for "at
  least": a slip moves a legal limit. Check every one in the food-contact, silica and mask texts. గరిష్ఠ is kept for the law;
  a firing's peak is పీక్.
- **The Code:** the Occupational Safety, Health and Working Conditions Code, 2020 → **వృత్తిపరమైన భద్రత, ఆరోగ్యం మరియు పని
  పరిస్థితుల కోడ్, 2020** (No source: a literal title; keep the English name beside it once). Section 88 leaves the limits to
  the states: "each state sets its own limit" → "ప్రతి రాష్ట్రం తన పరిమితిని తానే నిర్ణయిస్తుంది"; "We could not confirm a
  national limit" → "జాతీయ పరిమితిని మేము నిర్ధారించలేకపోయాం". Andhra Pradesh's rules, which the region data shows, are the
  **Occupational Safety, Health and Working Conditions (Andhra Pradesh) Rules, 2026**, named in English with "ఆంధ్రప్రదేశ్"
  once. An exposure limit → **ఎక్స్పోజర్ పరిమితి**; a permissible limit where the English quotes a law → **అనుమతించదగిన
  పరిమితి**. The Factories Act, 1948 → **కర్మాగారాల చట్టం, 1948** (No source: the Te Wikipedia writes "కర్మాగారాల" but does
  not name the Act). Occupational disease → **వృత్తి సంబంధ వ్యాధి** (Te Wikipedia: "వృత్తి సంబంధ శ్వాసకోశ వ్యాధి").
  Silicosis → **సిలికోసిస్** (Te Wikipedia).
- **Masks:** IS 9473:2002 (filtering half masks against particles, classes FFP1, FFP2, FFP3), from the **బ్యూరో ఆఫ్
  ఇండియన్ స్టాండర్డ్స్ (BIS)** (Te Wikipedia; "భారతీయ ప్రమాణాల బ్యూరో" is a literal form not found in use); no Telugu title
  found: describe it as "కణాల నుండి రక్షించే ఫిల్టర్ హాఫ్ మాస్కుల భారతీయ ప్రమాణం" and keep the number and the classes as the
  English gives them.
- **Food contact:** India has no mandatory rule for ceramic ware (IS 9806:2001 is voluntary; none is shown). The English's
  food-contact categories are written plainly (2.9).
- **GHS:** no Telugu GHS label text was found. The words in 2.7 (సంకేత పదం, ప్రమాదం, హెచ్చరిక, వర్గీకరించబడలేదు) are best
  choices; Native check.
- **Who to call:** **112** ("అత్యవసర నంబరు 112": police, fire and ambulance, ERSS); the **National Poisons Information
  Centre (NPIC)**, **అఖిల భారత వైద్య విజ్ఞాన సంస్థ (AIIMS), న్యూఢిల్లీ** (Te Wikipedia), **1800 116 117**, రోజుకు 24 గంటలు,
  ఉచితం (the centre's name as AIIMS publishes it, in English; a Telugu description once: "జాతీయ విష సమాచార కేంద్రం"); also the
  Poisons Information Centre, Christian Medical College (CMC), Vellore (1800 425 1213), which takes calls from anywhere in
  India. No centre in Andhra Pradesh or Telangana is in the region data: none may be named. Bodies: **కేంద్ర ఆరోగ్య, కుటుంబ
  సంక్షేమ మంత్రిత్వ శాఖ** (Ministry of Health and Family Welfare; No source read today: the usual Telugu press form), **కార్మిక,
  ఉపాధి మంత్రిత్వ శాఖ** (No source), **DGOSH** (kept with its English name).
- **EU law**, where the English names it (Directive 84/500/EEC, Directive (EU) 2017/2398, CLP): there is no official Telugu
  text; write **యూరోపియన్ యూనియన్ (EU) ఆదేశం 84/500/EEC**, **CLP నియంత్రణ (EC) No 1272/2008**, with the number kept. US and
  UK bodies keep their English names with a Telugu gloss once: OSHA (అమెరికా వృత్తిపరమైన భద్రతా సంస్థ), HSE (బ్రిటన్ ఆరోగ్య,
  భద్రతా సంస్థ), NHS (బ్రిటన్ ప్రభుత్వ ఆరోగ్య సేవ), CDC (అమెరికా వ్యాధి నియంత్రణ సంస్థ), FDA (అమెరికా ఆహార, ఔషధ సంస్థ), EPA
  (అమెరికా పర్యావరణ పరిరక్షణ సంస్థ), IARC (ప్రపంచ ఆరోగ్య సంస్థ యొక్క క్యాన్సర్ పరిశోధన సంస్థ), ECHA (యూరోపియన్ రసాయనాల సంస్థ).

### Agencies, organisations and companies

Agencies, companies, makers, suppliers and websites are neuter singular, glossed once as above: "HSE చెబుతుంది", "Orton
చెబుతుంది", "Dawson సూచిస్తుంది", "Glazy చెబుతుంది". Their names stay in Latin letters (section 3). A data sheet (షీట్, SDS)
is neuter whoever made it. A person takes the respectful plural.

### Pitfalls

- **గ్లేజ్, ఎనామెల్, వార్నిష్, పెయింట్, మెరుగు:** a glaze is **గ్లేజ్ (గాజు పూత)** (the material and the coat); "to glaze"
  **గ్లేజ్ వేయు / గ్లేజ్ చేయు**. Enamel on metal or enamel paint is **ఎనామెల్**; varnish **వార్నిష్** (Brown's మెరుగునూనె);
  paint **రంగు / పెయింట్**: none is a glaze. **మెరుగు** is shine, and మెరుగుపరచు "improve": never for a glaze. Titles say
  **సిరామిక్ గ్లేజ్** or **పాటరీ గ్లేజ్** (Search terms).
- **ఫ్రిట్ and ఫ్లక్స్:** a frit is **ఫ్రిట్** (a factory glass); a flux is **ఫ్లక్స్** (the oxide's role). Not the soldering
  flux, not the magnetic flux (అయస్కాంత అభివాహం).
- **కిల్న్, బట్టీ, ఆవం, కొలిమి, ఓవెన్:** a potter's kiln is **కిల్న్** (బట్టీ at the first use per section); **బట్టీ** alone is
  a brick or lime kiln and, in బట్టీ పట్టు, rote learning; **ఆవం** the old potter's kiln (Choices); **కొలిమి** a smith's forge
  or a furnace; **ఓవెన్** a kitchen oven, used only where the English says oven. Never "ఫర్నేస్" for a kiln.
- **ఫైరింగ్, కాల్చు, పేల్చు:** firing is **ఫైరింగ్** (the noun) and **కాల్చు** (the verb: "కోన్ 6 వరకు కాల్చండి"; Te
  Wikipedia: "బాగా కాల్చిన"). కాల్చు is also "to shoot" (a gun) and "to roast": in a pottery sentence it is unambiguous, but
  never write "తుపాకీ", "పేల్చు" (to explode, to fire a gun) or "ఫైర్ చేయు", which reads as dismissing someone or shooting.
  వండు (to cook) is not used for firing.
- **బిస్క్ and పచ్చి:** **పచ్చి** is unfired (పచ్చి కుండ, greenware; పచ్చి మట్టి, unfired clay); **బిస్క్** is the first firing and
  its ware (బిస్క్ ఫైరింగ్, బిస్క్ అయిన పాత్ర). Never పచ్చి for bisque, never బిస్క్ for unfired ware, never బిస్కెట్. **ముడి** is
  raw in the materials' sense (ముడి పదార్థాలు; ముడి వైటింగ్), not unfired ware.
- **ఎర్తెన్వేర్, టెర్రకోట, స్టోన్వేర్, పోర్సిలెయిన్, పింగాణీ, చైనా క్లే:** earthenware is **ఎర్తెన్వేర్ (మట్టి పాత్రలు)**
  (Te Wikipedia: "మట్టి సామాను"; Google suggest: "మట్టి పాత్రలు", cooking pots); **టెర్రకోట** is the red, usually unglazed
  low-fired ware, only where the English says terracotta; stoneware **స్టోన్వేర్ (రాతి పాత్రలు)**; porcelain **పోర్సిలెయిన్
  (పింగాణీ)**; bone china **బోన్ చైనా**. **పింగాణీ** alone is any crockery; **చైన మట్టి** (Te Wikipedia) is kaolin, but "china"
  also reads as porcelain: kaolin is **కయోలిన్ (చైనా క్లే)**, never చైన మట్టి in running text.
- **సిలికా, సిలికాన్, సిలికోన్, ఇసుక:** silica is the oxide **సిలికా** (SiO₂); the element is **సిలికాన్**; silicone rubber
  **సిలికోన్**: never either for silica. **సిలికా జెల్** is the drying sachet. Sand is **ఇసుక**; silica sand **సిలికా ఇసుక**.
- **వైటింగ్, సున్నం, సుద్ద:** whiting is **వైటింగ్ (కాల్షియం కార్బొనేట్)** (Clay Station's "CS Whiting"); **సున్నం** is lime
  (quicklime, slaked lime, the lime eaten with betel and the whitewash); **సుద్ద** is chalk. Neither is used for whiting;
  "lime" in a frit's name is సున్నం only there ("సోడా-పొటాష్-సున్నం ఫ్రిట్").
- **బోరాన్, బోరాక్స్, బోరిక్ ఆమ్లం:** B₂O₃ is **బోరాన్ (B₂O₃)**, formally బోరాన్ ఆక్సైడ్; borax is **బోరాక్స్** (Telugu
  homes know it as వెలిగారం, not used); boric acid is **బోరిక్ ఆమ్లం** (sold as a household powder). In the safety text,
  name each as the English does: borax and boric acid are reproductive toxins.
- **పొటాష్ and సోడా:** "potash" (K₂O) is **పొటాష్ (K₂O)**, formally పొటాషియం ఆక్సైడ్; in India పొటాష్ is also the fertiliser
  (MOP), so the oxide is written with K₂O at its first use in a section. The safety guide's potash (potassium carbonate) is
  **పొటాషియం కార్బొనేట్**. "soda" (Na₂O) is **సోడా (Na₂O)**, formally సోడియం ఆక్సైడ్; soda ash is **సోడా యాష్**; సోడా alone is
  also soda water and baking or washing soda (వంట సోడా, బట్టల సోడా): the oxide always with Na₂O at first use.
- **స్టెయిన్ and కలరెంట్:** a stain (factory-made) is **స్టెయిన్ (తయారు రంగు)**: స్టెయిన్ is also a mark or dirt (మరక). A
  colorant (any oxide that colours) is **కలరెంట్ (రంగునిచ్చే పదార్థం)**.
- **రెస్పిరేటర్, వెంటిలేటర్, గాలి ప్రసరణ:** a respirator is **రెస్పిరేటర్ మాస్క్** at first use, then రెస్పిరేటర్; a hospital
  ventilator is **వెంటిలేటర్**, never meant here; ventilation of a room is **గాలి ప్రసరణ** (వెంటిలేషన్ in LEV only). ముసుగు (a
  veil, a disguise) is not a respirator.
- **మార్గదర్శి and కరదీపిక:** the app's five guides are **మార్గదర్శి**; a kiln's, controller's or sitter's manual is
  **కరదీపిక**. Never the same word. A maker's, supplier's or school's own "guide" is **పుస్తిక** (a booklet), **వ్యాసం** (an
  article) or **పత్రం** (a document), never మార్గదర్శి; "a guide, not a prediction" is "సూచన మాత్రమే, జోస్యం కాదు". **గైడ్
  కోన్** is a cone's name.
- **క్రేజింగ్ and క్రాకిల్:** crazing is **క్రేజింగ్** (a defect); crackle is **క్రాకిల్** (wanted); a crack through the pot
  from heating or cooling is **డంటింగ్**.
- **విశిష్ట గురుత్వం, సాంద్రత, చిక్కదనం:** specific gravity is **విశిష్ట గురుత్వం**, a ratio with no unit (1.45); **సాంద్రత**
  is density (g/cm³) or a concentration and is never used for a glaze's thickness, which is **చిక్కదనం**; never లీటరు బరువు
  (litre weight), another measure.
- **లీచింగ్:** leaching is **లీచింగ్ (లోహాలు బయటకు రావడం)**; the leach test is a test of the metals a fired piece releases,
  not narrowed to lead and cadmium.
- **వక్రీభవన:** the optics word for refraction; the Te Wikipedia's సిరామిక్ article uses it for refractory, a slip: refractory
  is **రిఫ్రాక్టరీ (ఉష్ణ నిరోధక)**.
- **సూత్రం and రెసిపీ:** a recipe is **రెసిపీ**, a chemical formula **సూత్రం**, the unity formula **సెగర్ సూత్రం**.
- **సీసం, సీసా, సీస పద్యం, తగరం:** lead is **సీసం**; **సీసా** is a bottle; **సీస పద్యం** a verse. Tin is **తగరం** in plain
  Telugu, but the oxide is టిన్ ఆక్సైడ్ as sold.
- **క్షయకరణ:** the chemistry word for reduction; క్షయ alone is tuberculosis or decay, so it is always the full word, and the
  firing is **రిడక్షన్ (క్షయకరణ)**.
- **స్టెబిలైజర్, సస్పెండర్, కుకీ, ప్లాస్టిక్, మాన్యువల్:** loanwords that mean something else in Indian homes (a voltage
  stabiliser, braces, a biscuit, the polymer, a manual): see their rows for the wording that avoids them.
- **కట్టేయి:** colloquial "switch off" (లైట్ కట్టేయి), but కట్టు is also tie, build and pay: "turn off" is **ఆఫ్ చేయండి**
  (2.4).
- **పారదర్శక:** transparent; translucent is **అర్ధపారదర్శక** (the physics glossary's "అసంపూర్ణ పారదర్శకాలు" is longer).
- **Placeholders:** see Placeholders and names.

### Search terms (docs/seo-plan.md, item 9)

Google's suggestions for India in Telugu (hl=te, gl=IN, web and YouTube, 21 October 2026): **కోన్ 6** completes to **cone
6 glazes**, **cone 6 temperature**, **cone 6 temperature celsius**, **cone 6 clay**, **cone 6 ceramics** (in Latin
letters); **సెరామిక్** to **సిరామిక్**, **సిరామిక్స్**, **సిరామిక్ టైల్స్**, "సిరామిక్ మీనింగ్ ఇన్ తెలుగు"; **పింగాణీ** to
crockery ("పింగాణీ పాత్రలు", "పింగాణీ జాడీ") and "పింగాణీ in english"; **మట్టి పాత్రలు** to clay cooking pots ("matti patralu for
cooking", "matti patralu in hyderabad"); **కుండల తయారీ** to school questions ("కుండల తయారీలో ఎన్ని దశలు ఉంటాయి", "kundala
tayari vidhanam"); **గ్లేజ్** and **గ్లేజింగ్** to "అర్థం" (word meaning) and a trading company; **బట్టీ** to brick kilns
and rote learning; **సీసం** to word meanings and a verse metre; **కిల్న్**, **ఆవం** (to names), **పాటరీ**, **ఫ్రిట్** and
**ఫెల్డ్స్పార్** to nothing about pottery; **సిలికోసిస్** to "సిలికోసిస్ వ్యాధి". Telugu-speaking potters search in English.
**Proposed title**: "Glazecalc: సిరామిక్ గ్లేజ్ క్యాలిక్యులేటర్, కుండల కళాకారులకు ఉచితం". **Description terms:** సిరామిక్
గ్లేజ్ రెసిపీ, పాటరీ గ్లేజ్, ఫ్రిట్, ఫెల్డ్స్పార్, కోన్ 6, సెగర్ సూత్రం (UMF), మట్టి పాత్రలు, and the English "glaze
calculator" and "cone 6" once in brackets, since that is what potters type. Every Telugu title and description that says
గ్లేజ్ carries సిరామిక్ or పాటరీ with it.

## 2. Glossary

"show English" marks the terms whose English a reader can ask to see after them (`<en>…</en>`, `{{en: …}}`). **Tier** in
the Notes: 1 craft loanword, 2 material by its bag name, 3 textbook chemistry and physics, 4 plain Telugu and the law (see
the opening). All the nouns below are neuter (అమహత్: Telugu gives the masculine only to men), so no row gives a gender; a
row gives the plural or an oblique form where it is not regular. **Usage**: the word Indian shops, Google's suggestions or
Telugu articles use, in no Telugu teaching source; **No source**: a best choice with no Telugu source; **Native check**: a
row for a Telugu-speaking potter to confirm first. A term in brackets after the Telugu is the Telugu term for the guides'
first use per section (see The reader in the guides).

### 2.1 Glaze and its chemistry

| English                                      | Telugu                                                         | Notes                                                                                                                                                                                                             |
| -------------------------------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| glaze                                        | గ్లేజ్ (గాజు పూత); to glaze గ్లేజ్ వేయు; glazed గ్లేజ్ వేసిన; glazing గ్లేజింగ్ | **show English**. Tier 1. Te Wikipedia ("గ్లేజింగ్"); the bracket: No source (a description). Plural గ్లేజులు; గ్లేజును, గ్లేజులో. Unglazed: గ్లేజ్ లేని. Not మెరుగు (shine, "improve"), not వార్నిష్. **Native check**: Choices.      |
| glass former                                 | గ్లాస్ ఫార్మర్ (గాజును ఏర్పరిచే ఆక్సైడ్)                                    | **show English**. Tier 1. No source; Native check. The RO₂ column, silica. UI "గ్లాస్ ఫార్మరులు - RO₂".                                                                                                                |
| flux                                         | ఫ్లక్స్ (ద్రవీకారి)                                                   | **show English**. Tier 1. Clay Station's menu "Flux"; the bracket coined from ద్రవీభవన (melting; No source; Native check). Plural ఫ్లక్సులు; "ఫ్లక్స్ శక్తి" (fluxing power), "బలమైన ఫ్లక్స్". Not soldering or magnetic flux. |
| stabilizer                                   | స్టెబిలైజర్ (స్థిరీకారి)                                                 | **show English**. Tier 1. No source; Native check. In Indian homes a స్టెబిలైజర్ is a voltage stabiliser: at first use say "గ్లేజ్ స్టెబిలైజర్" or "స్టెబిలైజర్ ఆక్సైడ్". UI "స్టెబిలైజరులు - R₂O₃".                                       |
| oxide                                        | ఆక్సైడ్                                                           | Tier 3. Te Wikipedia ("మెటల్ ఆక్సైడ్లు"; written here ఆక్సైడులు, Choices). Formulas never translated; the app's two names: formal "కాల్షియం ఆక్సైడ్", the potters' "కాల్షియం".                                                    |
| R₂O and RO                                   | R₂O, RO                                                        | Symbols kept. UI "ఫ్లక్సులు - RO".                                                                                                                                                                                  |
| alkali, alkaline                             | క్షారం; alkaline క్షార                                             | Tier 3. Te Wikipedia ("క్షార లోహాలు", "క్షార మృత్తిక లోహాలు" for the alkaline earths). "క్షార ఫ్రిట్", "క్షార కాపర్ నీలం"; "ఎక్కువ క్షారం". The R₂O oxides, not the pH sense.                                                            |
| unity molecular formula (UMF)                | సెగర్ సూత్రం (UMF)                                                | **show English**. Tier 3. No Telugu name found; Native check. "సెగర్ సూత్రం (UMF)" at first use, then "సెగర్ సూత్రం". The app's "Unity formula" → "సెగర్ సూత్రం", "Unity:" → "సెగర్:".                                       |
| unity                                        | యూనిటీ (ఫ్లక్సుల మొత్తం ఒకటిగా)                                        | Tier 1. No source; Native check. "in unity" → "యూనిటీలో"; ఒకటి as a word. Not ఐక్యత (togetherness).                                                                                                                    |
| limit formula (target formula)               | లిమిట్ సూత్రం (లక్ష్య సూత్రం)                                         | **show English**. Tier 1. No source. Not a legal limit: never పరిమితి, which the law and the silica text use.                                                                                                        |
| silica to alumina ratio                      | సిలికా-అల్యూమినా నిష్పత్తి                                               | **show English**. No source (నిష్పత్తి is the school word for ratio). UI "సిలికా, అల్యూమినాల నిష్పత్తి: {ratio}", "సిలికా-అల్యూమినా {ratio}:1".                                                                                       |
| flux balance                                 | ఫ్లక్స్ సమతుల్యత                                                   | No source. UI "ఫ్లక్స్ సమతుల్యత", "సమతుల్యత", "ఫ్లక్సుల సమతుల్యత".                                                                                                                                                        |
| oxide analysis (analysis, chemical analysis) | ఆక్సైడ్ విశ్లేషణ (విశ్లేషణ, రసాయన విశ్లేషణ)                                 | Tier 3. Usage. UI "ఆక్సైడ్ విశ్లేషణ, కాల్చిన తర్వాత, బరువు ప్రకారం".                                                                                                                                                           |
| formula (raw formula, fired)                 | సూత్రం (ముడి సూత్రం; కాల్చిన తర్వాత)                                   | Tier 3. Usage. UI "ముడి సూత్రం:", "సూత్రాన్ని నమోదు చేయండి (కాల్చిన తర్వాత):", "సూత్రం, అమ్మిన రూపంలో:". Never రెసిపీ.                                                                                                                 |
| loss on ignition (LOI)                       | జ్వలన నష్టం (LOI)                                                | **show English**. Tier 3. No source; Native check: Indian shops and labs write "LOI". "జ్వలన నష్టం (LOI)" at first use, explained once as "కాల్చినప్పుడు తగ్గే బరువు"; the UI's bare "LOI" stays LOI.                     |
| mole                                         | మోల్                                                             | Tier 3. Te Wikipedia (article మోల్: "ఒక పదార్థపు పరిమాణానికి ప్రమాణం"). Not the animal or a mark on the skin (పుట్టుమచ్చ).                                                                                                     |
| molecular weight                             | అణుభారం                                                         | Tier 3. Te Wikipedia ("అణుభారం 89.075 గ్రాములు/మోల్", 158 pages). UI "సూత్రం యొక్క ముడి అణుభారం".                                                                                                                           |
| equivalent weight, fired weight              | సమాన బరువు; కాల్చిన తర్వాతి బరువు                                     | Tier 3. No source; Native check. UI columns "సమాన బరువు", "కాల్చిన బరువు".                                                                                                                                            |
| melt (noun)                                  | కరిగిన గ్లేజ్                                                       | Tier 4. No source. "కరిగిన గ్లేజును గట్టిపరుస్తుంది", "కరిగిన గ్లేజు నుండి వాయువు బుడగలు". కరుగు here is melting by heat (2.7).                                                                                                 |
| thermal expansion (expansion)                | ఉష్ణ వ్యాకోచం (వ్యాకోచం)                                              | **show English**. Tier 3. Te Wikipedia (physics glossary: "ఉష్ణ వ్యాకోచం", "వ్యాకోచ గుణకం"). UI "వ్యాకోచం, ×10⁻⁶/°C"; "CTE" and "x 10^-7/K" kept. Plain "వేడికి పెరగడం" may explain it once.                                    |
| stiff, fluid, runny (viscosity)              | గట్టిగా (తక్కువగా ప్రవహించే), ద్రవంలా, కారే (స్నిగ్ధత)                        | Tier 3. Te Wikipedia ("స్నిగ్ధత"). "కారే" also describes a thin slurry: context decides.                                                                                                                               |
| raw, fired                                   | ముడి; కాల్చిన                                                      | Tier 4. Te Wikipedia ("బాగా కాల్చిన"). "ముడి వైటింగ్", "ముడి సీసం", "కాల్చిన ఆక్సైడులు", "కాల్చిన పాత్ర". Raw clay and unfired ware are పచ్చి (2.3).                                                                                     |
| gloss, satin, matte                          | గ్లాసీ, శాటిన్, మ్యాట్                                                  | Tier 1. Usage (Bhoomi's "Satin Glazes"). "మెరిసే" for gloss in running text where the English says shiny. శాటిన్ is not the fabric here.                                                                                |
| opaque, transparent, translucent, clear      | అపారదర్శక, పారదర్శక, అర్ధపారదర్శక, క్లియర్                               | Tier 3 and 1. Te Wikipedia (physics glossary: "పారదర్శక"); Clay Station's "Transparent", "Translucent". "క్లియర్ గ్లేజ్" is a glaze type, not "స్పష్టమైన".                                                                   |
| stable, durable                              | స్థిరమైన; మన్నికైన                                                   | Tier 4. Usage. "స్థిరమైన గ్లేజ్" (balanced, resists leaching), not "నిలకడైన".                                                                                                                                             |
| crystals, crystalline                        | స్ఫటికాలు; స్ఫటిక                                                   | Tier 3. Te Wikipedia ("స్ఫటికము"). "స్ఫటిక సిలికా" is the dust hazard (2.7). A crystalline glaze is "క్రిస్టలైన్ గ్లేజ్ (స్ఫటిక గ్లేజ్)" (No source).                                                                                 |
| boron blue                                   | “బోరాన్ బ్లూ”                                                      | Keep the quotes; translate the sense (పాలలాంటి నీలి-తెలుపు) where the English explains it. No source.                                                                                                                   |
| celadon                                      | సెలడాన్                                                           | Tier 1. Clay Station's "Celadon". Palette "సెలడాన్ ఆకుపచ్చ".                                                                                                                                                          |
| tenmoku (temmoku)                            | టెన్మోకు                                                          | Tier 1. No source; Native check on the spelling. Palette "టెన్మోకు రస్ట్".                                                                                                                                             |

### 2.2 Materials and oxides

| English                                                         | Telugu                                                                         | Notes                                                                                                                                                                                                                                                                                        |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| silica (SiO₂)                                                   | సిలికా (SiO₂)                                                                     | **show English**. Tier 2. Te Wikipedia ("సిలికా ధూళి"), Clay Station's "Silica and Grog". Not సిలికాన్ (the element), సిలికోన్ (the rubber) or సిలికా జెల్. Category "సిలికా".                                                                                                                                   |
| alumina (Al₂O₃)                                                 | అల్యూమినా (Al₂O₃)                                                                 | Tier 2. Te Wikipedia ("అల్యూమినా"). Category "అల్యూమినా"; formal "అల్యూమినియం ఆక్సైడ్".                                                                                                                                                                                                                  |
| boron (B₂O₃)                                                    | బోరాన్ (B₂O₃)                                                                     | Tier 3. Usage. Category "బోరాన్ మూలాలు"; formal "బోరాన్ ఆక్సైడ్".                                                                                                                                                                                                                                      |
| potash (K₂O)                                                    | పొటాష్ (K₂O)                                                                      | **show English**. Tier 1. Clay Station ("CS Potash Feldspar"). Formal పొటాషియం ఆక్సైడ్. Also the fertiliser: always with K₂O at first use. The safety guide's potash is పొటాషియం కార్బొనేట్: check which. KNaO kept.                                                                                       |
| soda (Na₂O)                                                     | సోడా (Na₂O)                                                                      | **show English**. Tier 1. Clay Station ("CS Soda Feldspar"). Formal సోడియం ఆక్సైడ్. Soda ash is సోడా యాష్; in firing logs "Soda" is a soda firing (2.4). Not soda water or వంట సోడా.                                                                                                                    |
| lithium (Li₂O)                                                  | లిథియం (Li₂O)                                                                    | Tier 2. Clay Station ("Lithium Carbonate (G-200)"); Te Wikipedia (లిథియం, "glass, ceramics"). Records' "lithia" → లిథియా.                                                                                                                                                                         |
| calcium, lime (CaO)                                             | కాల్షియం; lime సున్నం (CaO)                                                        | Tier 3. Te Wikipedia ("కాల్షియం"). The UI says "కాల్షియం"; సున్నం only in frit names. Not the fruit (నిమ్మ); "lime green" → "లేత ఆకుపచ్చ".                                                                                                                                                              |
| magnesium, magnesia (MgO)                                       | మెగ్నీషియం; మెగ్నీషియా (MgO)                                                            | Tier 3. Usage. Formal "మెగ్నీషియం ఆక్సైడ్".                                                                                                                                                                                                                                                         |
| barium (BaO), barium carbonate                                  | బేరియం (BaO), బేరియం కార్బొనేట్                                                         | Tier 2. Clay Station ("CS Barium Carbonate (G)"); Te Wikipedia (బేరియం కార్బొనేట్: glass and ceramics). విషపూరితం (2.7).                                                                                                                                                                              |
| strontium (SrO)                                                 | స్ట్రాన్షియం (SrO)                                                                  | Tier 2. Clay Station ("CS Strontium Carbonate (G-200)").                                                                                                                                                                                                                                     |
| zinc (ZnO), zinc oxide                                          | జింక్ (ZnO), జింక్ ఆక్సైడ్                                                            | Tier 2. Clay Station ("CS Zinc Oxide (G-325)"); Telugu తుత్తునాగం (the metal) not used. "క్యాల్సిన్డ్ జింక్".                                                                                                                                                                                          |
| lead (PbO)                                                      | సీసం (PbO); its compounds సీసపు ఆక్సైడ్, సీసం ఫ్రిట్                                    | Tier 3 and 4. Te Wikipedia ("లెడ్ లేదా సీసం", "సీసం విషప్రయోగం"). Never సీసా (a bottle) or సీస పద్యం. Setting "సీసం". Native check: Choices.                                                                                                                                                               |
| iron (red iron oxide, black iron oxide)                         | ఐరన్ (రెడ్ ఐరన్ ఆక్సైడ్, బ్లాక్ ఐరన్ ఆక్సైడ్)                                                | Tier 2. Bhoomi ("Iron Oxide Red", "Iron Oxide Black"); "ఇనుము" in the bracket at first use ("ఇనుము ఆక్సైడ్"). Fe₂O₃ red, Fe₃O₄ black. "Crocus martis" kept. Native check: ఐరన్ against ఇనుము.                                                                                                    |
| titanium, titania (TiO₂)                                        | టైటానియం; టైటానియా (TiO₂)                                                             | Tier 3. Usage. Formal టైటానియం డయాక్సైడ్.                                                                                                                                                                                                                                                           |
| raw materials (materials)                                       | ముడి పదార్థాలు (పదార్థాలు)                                                            | Tier 4. Usage (the everyday word for an industry's raw materials); Clay Station's menu "Raw Materials". UI page "పదార్థాలు".                                                                                                                                                                    |
| feldspar (spar)                                                 | ఫెల్డ్స్పార్                                                                         | **show English**. Tier 2. Clay Station; Google suggest has the word. "spar" in names stays ("Custer Spar"). Category "ఫెల్డ్స్పారులు, స్టోనులు".                                                                                                                                                    |
| potash feldspar, soda feldspar                                  | పొటాష్ ఫెల్డ్స్పార్; సోడా ఫెల్డ్స్పార్                                                          | Tier 2. Clay Station ("CS Potash Feldspar", "CS Soda Feldspar"), Bhoomi ("Soda Feldspar 1 Kg"). ఆర్థోక్లేస్, ఆల్బైట్.                                                                                                                                                                                |
| nepheline syenite                                               | నెఫెలిన్ సైనైట్                                                                       | **show English**. Tier 2. Clay Station ("CS Nepheline Syenite (G-325)"). No Telugu source.                                                                                                                                                                                                   |
| Cornish stone (Cornwall stone, china stone)                     | కార్నిష్ స్టోన్ (కార్న్వాల్ స్టోన్, చైనా స్టోన్)                                                   | Tier 2. No source. "స్టోన్" is a material, not a రాయి (pebble).                                                                                                                                                                                                                                   |
| kaolin (UK: china clay)                                         | కయోలిన్ (చైనా క్లే)                                                                   | **show English**. Tier 2. Bhoomi ("China Clay Kaolin Calcined"); Te Wikipedia "కయోలినైట్", "చైన మట్టి" (not used: "china" reads as porcelain). Native check on the spelling.                                                                                                                        |
| calcined                                                        | క్యాల్సిన్డ్ (ముందే కాల్చిన)                                                             | Tier 2. Bhoomi ("Calcined"). No Telugu source for the bracket. "క్యాల్సిన్డ్ కయోలిన్", "క్యాల్సిన్డ్ ఫ్లింట్", "క్యాల్సిన్డ్ జింక్".                                                                                                                                                                                   |
| ball clay                                                       | బాల్ క్లే                                                                          | **show English**. Tier 2. Bhoomi ("Ball Clay 1 Kg"). "బాల్" is part of the name.                                                                                                                                                                                                               |
| bentonite                                                       | బెంటోనైట్                                                                          | Tier 2. Usage (Clay Station's "Clay Minerals").                                                                                                                                                                                                                                              |
| slip clay                                                       | స్లిప్ క్లే                                                                         | Tier 2. No source. Not స్లిప్ (2.3).                                                                                                                                                                                                                                                            |
| whiting                                                         | వైటింగ్ (కాల్షియం కార్బొనేట్)                                                             | **show English**. Tier 2. Clay Station ("CS Whiting (G-200)"). Not సున్నం (lime) or సుద్ద (chalk). Native check.                                                                                                                                                                               |
| dolomite, talc                                                  | డోలమైట్; టాల్క్                                                                      | Tier 2. Clay Station ("CS Dolomite", "CS Talc"). Both supply MgO. Not బలపం (a slate pencil).                                                                                                                                                                                                 |
| wollastonite                                                    | వొలాస్టొనైట్                                                                         | Tier 2. Clay Station ("CS Wollastonite (G-325)"), Bhoomi.                                                                                                                                                                                                                                    |
| flint                                                           | ఫ్లింట్                                                                           | **show English**. Tier 2. No source. UK: calcined flint; US recipes: ground quartz.                                                                                                                                                                                                          |
| quartz (free quartz, free silica)                               | క్వార్ట్జ్ (స్ఫటిక శిల) (ఫ్రీ క్వార్ట్జ్, స్వేచ్ఛా సిలికా)                                           | Tier 2. No Telugu source for the bracket. "స్వేచ్ఛా సిలికా" is free silica (2.7): loose, not bound in another mineral.                                                                                                                                                                              |
| frit                                                            | ఫ్రిట్                                                                            | **show English**. Tier 1. Clay Station ("Ferro Frit 3134"), Bhoomi ("Frit 1009 Lead Based"). Plural ఫ్రిట్టులు, ఫ్రిట్టును (Native check). "ఫ్రిట్ చేసిన" (fritted); "బేస్ ఫ్రిట్", "బోరాన్ ఫ్రిట్", "సీసం లేని ఫ్రిట్", "సీసం ఫ్రిట్ (లెడ్ బైసిలికేట్)", "కాల్షియం బోరేట్ ఫ్రిట్" (calcium and boron, not a borosilicate).                  |
| raw borates (borax, colemanite, ulexite)                        | ముడి బోరేటులు (బోరాక్స్, కోల్మనైట్, యులెక్సైట్)                                               | Tier 2. Usage. Gerstley Borate, Gillespie Borate kept.                                                                                                                                                                                                                                       |
| soda ash, bone ash, wood ash                                    | సోడా యాష్, బోన్ యాష్ (ఎముకల బూడిద), కట్టెల బూడిద                                           | Tier 2. No source. Only wood ash is బూడిద in the plain sense.                                                                                                                                                                                                                                 |
| synthetic ash (合成土灰), rice-straw ash (藁灰), isu ash (柞灰) | 土灰 (… మిశ్రమ కట్టెల బూడిద) కు సింథటిక్ ప్రత్యామ్నాయం; 藁灰 (వరి గడ్డి బూడిద); 柞灰 (isu బూడిద) | Tier 2. Round 14; no Telugu source (none of the sources above names these Japanese materials). The CJK name kept as the English gives it, with the plain Telugu beside it: వరి గడ్డి (rice straw) and బూడిద as in the wood-ash row; "సింథటిక్" as the Indian shops write "synthetic". Native check. |
| porcelain stone (瓷石), 紫金土                                  | పోర్సిలెయిన్ రాయి (瓷石); ఐరన్ ఎక్కువగా ఉన్న స్థానిక బంకమట్టి (紫金土)                          | Tier 2. Round 14; no Telugu source. పోర్సిలెయిన్ as in the porcelain row, రాయి the plain word for stone (as in "చైనా స్టోన్" the English loan is kept only for China/Cornish stone, which are sold under those names). Native check.                                                                      |
| caustic (wood ash)                                              | దాహకం (చర్మాన్ని కాల్చేది)                                                              | Tier 4. Round 14; standard Telugu usage (దాహక = burning, corrosive), not checked against a source this round. Plain gloss in brackets so every reader understands it. Native check.                                                                                                           |
| Stull chart                                                     | Stull చార్ట్                                                                      | Tier 1. Round 14, as recipe/te.json's existing stull.heading. Regions: కరగని, మ్యాట్, సెమీ-మ్యాట్, మెరిసే, తక్కువగా కాలిన, క్రేజింగ్ వచ్చిన (as the app's stull.regions).                                                                                                                                          |
| colorant                                                        | కలరెంట్ (రంగునిచ్చే పదార్థం)                                                          | **show English**. Tier 1. No source; Native check. Category "కలరెంటులు"; UI "కలరెంటులు, అడిటివులు".                                                                                                                                                                                              |
| stain                                                           | స్టెయిన్ (తయారు రంగు)                                                               | **show English**. Tier 2. Bhoomi ("Stains"). స్టెయిన్ is also a mark: "(తయారు రంగు)" at first use. The verb "stain" (a glaze stops staining) → "మరక పడటం".                                                                                                                                        |
| cobalt, copper, chrome, manganese, nickel                       | కోబాల్ట్, కాపర్ (రాగి), క్రోమ్, మాంగనీస్, నికెల్                                                | Tier 2. Te Wikipedia (కోబాల్ట్: "glass, porcelain and glazes"; "కాపర్(II) ఆక్సైడ్"); bags "Copper Oxide", "Chrome Oxide". "క్రోమ్" is chromium oxide, not chrome plating.                                                                                                                                |
| rutile                                                          | రూటైల్                                                                           | Tier 2. Bhoomi ("Rutile 100 gms").                                                                                                                                                                                                                                                           |
| opacifier                                                       | ఒపాసిఫైయర్ (అపారదర్శకం చేసేది)                                                          | Tier 1. Clay Station's menu "Opacifier". జిర్కాన్, టిన్ ఆక్సైడ్, టైటానియం డయాక్సైడ్.                                                                                                                                                                                                                         |
| zircon                                                          | జిర్కాన్                                                                           | Tier 2. Usage. Zirconium silicate; not జిర్కోనియా (ZrO₂).                                                                                                                                                                                                                                         |
| suspender                                                       | సస్పెండర్ (గ్లేజును నీటిలో తేలి ఉంచే పదార్థం)                                               | Tier 1. No source; Native check. సస్పెండర్ alone is braces: give the bracket at first use. Category "సస్పెండరులు".                                                                                                                                                                                |
| refractory                                                      | రిఫ్రాక్టరీ (ఉష్ణ నిరోధక)                                                              | Tier 1. No source. Of materials and kiln parts. Never వక్రీభవన (refraction), which the Te Wikipedia's సిరామిక్ article uses (Pitfalls).                                                                                                                                                            |
| softening point, half-sphere point (fusion, flow)               | సాఫ్టెనింగ్ పాయింట్, హాఫ్-స్ఫియర్ పాయింట్ (ఫ్యూజన్, ఫ్లో)                                          | Tier 1. No source; the frit makers' English. The verb and the bare noun "softening" are మెత్తబడటం; సాఫ్టెనింగ్ పాయింట్ only for the term. "Fusion" on a Ferro sheet is a melting point (ద్రవీభవన స్థానం), not nuclear fusion (కేంద్రక సంలీనం, physics glossary).                                              |
| substitute (stand-in, replacement)                              | ప్రత్యామ్నాయం                                                                       | Tier 4. Usage. See "like for like" (2.8).                                                                                                                                                                                                                                                    |

### 2.3 Clay, ware and firing stages

| English                         | Telugu                                                 | Notes                                                                                                                                                                                                             |
| ------------------------------- | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| clay body (body)                | క్లే బాడీ (మట్టి మిశ్రమం)                                      | **show English**. Tier 1. No source; Native check. Not a human or a car's body: "గ్లేజ్ బాడీలోకి కరిగి కలుస్తుంది", "బాడీ స్టెయిన్". బంకమట్టి is clay in general.                                                                    |
| clay (in general; your clay)    | బంకమట్టి (మట్టి)                                           | Tier 4. Te Wikipedia ("బంకమట్టి", "మట్టి"). "మీ మట్టి, గ్లేజ్ లేబులులు", "ఈ మట్టి మీద". క్లే stays in names (బాల్ క్లే, చైనా క్లే, స్లిప్ క్లే, క్లే బాడీ), the materials category (క్లేలు) and a shop's goods.                                      |
| ware (pot, piece)               | పాత్రలు (కుండ, పీస్)                                       | Tier 4. Te Wikipedia ("మట్టి సామాను", "కుండ"). "పచ్చి పాత్రలు", "బిస్క్ అయిన పాత్రలు", "గ్లేజ్ వేసిన పాత్రలు"; a piece is "పాత్ర" or "పీస్". Not software or merchandise.                                                                  |
| functional ware                 | భోజనానికి, పానీయాలకు వాడే పాత్రలు                                 | Tier 4. No source. Not "పనిచేసే".                                                                                                                                                                                    |
| hollowware, flatware            | లోతైన పాత్రలు (కప్పులు, గిన్నెలు, జగ్గులు); చదునైన పాత్రలు (ప్లేట్లు) | Tier 4. No source. "flatware" here is plates, not cutlery (చెంచాలు, ఫోర్కులు).                                                                                                                                        |
| earthenware                     | ఎర్తెన్వేర్ (మట్టి పాత్రలు)                                     | **show English**. Tier 1. Te Wikipedia ("మట్టి సామాను"), Google suggest ("మట్టి పాత్రలు"), Bhoomi ("Earthenware Glaze"). Not టెర్రకోట (Pitfalls). Native check on the spelling.                                              |
| stoneware                       | స్టోన్వేర్ (రాతి పాత్రలు)                                       | **show English**. Tier 1. Bhoomi ("Stoneware Glaze"); the bracket: No source (రాతి, "of stone", a literal gloss).                                                                                                   |
| porcelain                       | పోర్సిలెయిన్ (పింగాణీ)                                          | Tier 1. Te Wikipedia ("పింగాణీగా మారుతుంది"). Never పింగాణీ alone, which is any crockery (Google suggest). Native check: Choices.                                                                                          |
| vitreous, vitrification         | విట్రియస్ (గాజులాంటి); విట్రిఫికేషన్ (గాజులా మారడం)                    | Tier 1. No source.                                                                                                                                                                                                |
| porous, porosity                | రంధ్రాలు గల (సచ్ఛిద్ర); సచ్ఛిద్రత                              | Tier 3. No source; Native check. "బిస్క్ రంధ్రాలు గలదిగానే ఉండాలి".                                                                                                                                                         |
| mature, maturity                | మెచ్యూర్ అవ్వు (పూర్తిగా పక్వమవ్వు); పక్వత                       | Tier 1. No source; Native check. Not age.                                                                                                                                                                         |
| plastic, plasticity             | మెత్తగా ఆకారమిచ్చే; సుఘట్యత                                    | Tier 3, an exception to tier 1: ప్లాస్టిక్ means the polymer. No source; Native check (సుఘట్యత is the physics word for malleability).                                                                                   |
| greenware                       | గ్రీన్వేర్ (పచ్చి పాత్ర)                                        | **show English**. Tier 1. No source. Not green (ఆకుపచ్చ); not బిస్క్.                                                                                                                                                 |
| leather-hard                    | లెదర్-హార్డ్ (సగం ఆరిన)                                      | Tier 1. No source; Native check.                                                                                                                                                                                  |
| bone dry                        | బోన్-డ్రై (పూర్తిగా ఆరిన)                                      | Tier 1. No source.                                                                                                                                                                                                |
| bisque (UK: biscuit)            | బిస్క్ (మొదటి కాల్పు)                                         | **show English**. Tier 1. No source. "బిస్క్ ఫైరింగ్", "బిస్క్ అయిన", "సాఫ్ట్/హార్డ్ బిస్క్". Not బిస్కెట్; not పచ్చి (unfired).                                                                                                           |
| glaze firing (UK: glost firing) | గ్లేజ్ ఫైరింగ్ (రెండో కాల్పు)                                    | **show English**. Tier 1. Usage (Clay Station's "Firing Services").                                                                                                                                               |
| once-firing (single firing)     | సింగిల్ ఫైరింగ్ (ఒక్కసారే కాల్చడం)                                | **show English**. Tier 1. No source. "ఒక్కసారే" as a word.                                                                                                                                                           |
| slip                            | స్లిప్ (నీటిలో కలిపిన మట్టి)                                     | Tier 1. No source. Not slipping (జారడం).                                                                                                                                                                           |
| engobe                          | ఎంగోబ్                                                   | Tier 1. Bhoomi ("Engobes").                                                                                                                                                                                       |
| underglaze                      | అండర్గ్లేజ్                                                | Tier 1. Clay Station's menu "Underglazes". "అండర్గ్లేజ్ పెన్సిల్".                                                                                                                                                        |
| foot                            | అడుగు భాగం (పాత్ర అడుగు)                                  | Tier 4. No source. "అడుగు భాగానికి గ్లేజ్ వేయకండి" (dry-footing); "అడుగు భాగాన్ని ఇంకా వెడల్పుగా వదలండి" = a wider unglazed band. Not కాలు, పాదం (the body part); అడుగు is also "foot" the unit and "step", so always అడుగు భాగం here. |
| low fire, mid fire, high fire   | లో ఫైర్, మిడ్ ఫైర్, హై ఫైర్                                      | Tier 1. Clay Station's clay menu ("Low Fire, Mid Range, High Fire"). Nouns and adjectives ("మిడ్-ఫైర్ గ్లేజులు"). Never add a cone the English lacks.                                                                   |
| raku                            | రాకు                                                    | Tier 1. Bhoomi ("Raku Kilns").                                                                                                                                                                                    |

### 2.4 Kilns, cones and firing

| English                                                                     | Telugu                                                          | Notes                                                                                                                                                                                                                                                                                                     |
| --------------------------------------------------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| kiln (in general)                                                           | కిల్న్ (బట్టీ)                                                       | Tier 1. Te Wikipedia (సిరామిక్: "బట్టీలో"), Te Wiktionary (ఆవము), Bhoomi ("Kilns"). Plural కిల్నులు; కిల్నులో, కిల్నును. **Native check**: Choices.                                                                                                                                                                     |
| electric kiln, gas kiln, manual kiln                                        | ఎలక్ట్రిక్ కిల్న్, గ్యాస్ కిల్న్, చేతితో నడిపే కిల్న్                                | Tier 1. Bhoomi ("Electric Kilns", "Gas-fired Kilns"), Clay Station ("Skutt Kilns"). Never మాన్యువల్ కిల్న్ (a manual is కరదీపిక).                                                                                                                                                                                 |
| firing, fire (verb), load                                                   | ఫైరింగ్; కాల్చు; లోడ్                                                  | Tier 1 and 4. Te Wikipedia ("బాగా కాల్చిన"), Te Wiktionary ("కుండలను కాల్చే"). "కోన్ 6 వరకు కాల్చండి"; "ఒక ఫైరింగ్" = one load fired; loading, unloading → కిల్నులో పాత్రలు పెట్టడం, కిల్ను ఖాళీ చేయడం. Never పేల్చు or ఫైర్ చేయు (Pitfalls).                                                                                              |
| kiln shelf (shelf)                                                          | కిల్న్ షెల్ఫ్ (షెల్ఫ్)                                                   | Tier 1. Bhoomi ("Shelves"). "షెల్ఫ్" also means the materials on hand (2.8).                                                                                                                                                                                                                                 |
| element                                                                     | ఎలిమెంట్ (వేడిచేసే చుట్ట)                                               | Tier 1. No source. Chemical elements in the Materials form are మూలకాలు (Te Wikipedia).                                                                                                                                                                                                                     |
| cone (pyrometric cone)                                                      | కోన్ (శంకువు)                                                     | **show English**. Tier 1. Clay Station ("Orton Cones"), Bhoomi ("Cones Pyrometric"), Google suggest. Not an ice-cream cone or a mehndi cone (Google suggest: "కోన్ ఎలా పెట్టుకోవాలి").                                                                                                                            |
| cone number, cone chart                                                     | కోన్ నంబరు, కోన్ చార్ట్                                                | Tier 1. Usage. 022 to 42; leading zeros kept; "06" read "సున్నా ఆరు". Orton's chart.                                                                                                                                                                                                                        |
| self-supporting, large and small (junior) cones, bars                       | సెల్ఫ్-సపోర్టింగ్ కోనులు; పెద్ద, చిన్న (జూనియర్) కోనులు; బారులు                 | Tier 1. Bhoomi ("Cones Pyrometric", "Cone Plaques").                                                                                                                                                                                                                                                      |
| witness cone                                                                | విట్నెస్ కోన్                                                         | **show English**. Tier 1. No source.                                                                                                                                                                                                                                                                      |
| cone pack                                                                   | కోన్ ప్యాక్                                                          | **show English**. Tier 1. No source.                                                                                                                                                                                                                                                                      |
| guide cone, firing cone, guard cone                                         | గైడ్ కోన్, ఫైరింగ్ కోన్, గార్డ్ కోన్                                          | Tier 1. No source. గైడ్ here is part of the cone's name, not the app's guides (మార్గదర్శి).                                                                                                                                                                                                                     |
| heatwork                                                                    | హీట్వర్క్ (ఉష్ణోగ్రత, సమయాల మొత్తం ప్రభావం)                                 | **show English**. Tier 1. No source.                                                                                                                                                                                                                                                                      |
| heating rate (rate, climb), peak                                            | ఉష్ణోగ్రత పెరిగే రేటు (రేటు); పీక్ (అత్యధిక ఉష్ణోగ్రత)                         | Tier 4. No source. Chart columns "నెమ్మది", "మధ్యస్థం", "వేగం"; log field "రేటు". Not గరిష్ఠ, which the law keeps.                                                                                                                                                                                                 |
| ramp                                                                        | ర్యాంప్                                                            | **show English**. Tier 1. No source. Log field "ర్యాంప్".                                                                                                                                                                                                                                                    |
| hold (soak)                                                                 | హోల్డ్ (ఒకే ఉష్ణోగ్రత వద్ద ఉంచడం); soak సోక్ (హోల్డ్)                        | **show English**. Tier 1. No source. "10 నిమిషాల హోల్డ్"; where the English says soak, "సోక్ (హోల్డ్)". Never నానబెట్టు for a firing (soaking in water, slaking or an acid test, where it is right).                                                                                                                    |
| glow, glowing (a kiln, a peephole)                                          | ఎర్రని కాంతి; ఎర్రగా వెలిగే                                              | Tier 4. "ఏ ఎర్రని కాంతి కనిపించినా", "ఇంకా ఎర్రగా వెలుగుతున్న కిల్న్". Not మెరిసే (shiny, the gloss of a glaze).                                                                                                                                                                                                             |
| schedule (firing schedule, program, preset, segment)                        | ఫైరింగ్ షెడ్యూల్ (ప్రోగ్రామ్, ప్రీసెట్, సెగ్మెంట్)                                 | Tier 1. No source. Preset names stay as on the controller ("Slow Bisque"). Log field "సెగ్మెంట్".                                                                                                                                                                                                             |
| controller                                                                  | కంట్రోలర్                                                          | Tier 1. Bhoomi ("Controllers"). Setting: "ఉష్ణోగ్రత ప్రకారం, కిల్న్ కంట్రోలరు ప్రోగ్రామ్ లాగా".                                                                                                                                                                                                                            |
| cone offset (offset)                                                        | కోన్ ఆఫ్సెట్                                                         | Tier 1. No source.                                                                                                                                                                                                                                                                                        |
| kiln sitter (Kiln-Sitter, sitter)                                           | కిల్న్ సిట్టర్ (Kiln-Sitter)                                          | **show English**. Tier 1. No source. Kiln-Sitter is Dawson's trademark, kept in Latin. Not a babysitter.                                                                                                                                                                                                  |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | సెన్సింగ్ రాడ్, క్లా, వెయిట్, ట్రిగ్గర్ ప్లేట్, కోన్ సపోర్టులు, ట్యూబ్, ఫైరింగ్ గేజ్         | Tier 1. No source; the parts as a Kiln-Sitter manual names them. The sitter's weight is "వెయిట్ (బరువు)".                                                                                                                                                                                                    |
| limit timer                                                                 | లిమిట్ టైమర్                                                         | Tier 1. No source.                                                                                                                                                                                                                                                                                        |
| infinite switch (Off, Low, Medium, High)                                    | ఇన్ఫినిట్ స్విచ్ (Off, Low, Medium, High)                              | Tier 1. No source. The positions are the labels printed on the switch, kept in Latin as Indian kilns print them, with a Telugu gloss at the first use in each guide section: Off (ఆఫ్), Low (తక్కువ), Medium (మధ్యస్థం), High (ఎక్కువ); controller presets (Slow Bisque) stay as printed. Native check.        |
| turn off, switch off, shut off (a kiln, a switch, a breaker, a setting)     | ఆఫ్ చేయి; it turns off ఆఫ్ అవ్వు; turn on ఆన్ చేయి                      | Tier 1. Google ("ఆన్ చేయండి"). "అన్ని స్విచ్చులను ఆఫ్ చేయండి", "కిల్న్ ఆఫ్ అవుతుంది", "రెండు దశల సైన్ ఇన్ ఆఫ్ చేయండి". **Never ఎంచుకో** (choose) or కట్టేయి (also tie, build, pay): the Kannada firing guide once read "turn all switches off" as "select all switches". ఎంచుకోండి only where the English says choose, select or pick. |
| pyrometer, thermocouple                                                     | పైరోమీటర్; థర్మోకపుల్                                                  | Tier 1. Bhoomi ("Pyrometers"). Log fields "ప్రోబ్ {n}".                                                                                                                                                                                                                                                      |
| peephole (spy hole)                                                         | పీప్హోల్ (చూపు రంధ్రం)                                               | Tier 1. No source. Log field "పీప్హోల్".                                                                                                                                                                                                                                                                      |
| vent, downdraft vent, hood vent                                             | వెంట్; డౌన్డ్రాఫ్ట్ వెంట్; హుడ్ వెంట్                                        | Tier 1. Bhoomi ("Vent Systems"). "కిల్నును వెంట్ చేయండి"; a vent hole is "వెంట్ రంధ్రం".                                                                                                                                                                                                                           |
| candling (preheat)                                                          | క్యాండ్లింగ్ (తేమ పోవడానికి నెమ్మదిగా వేడి)                                     | **show English**. Tier 1. No source. The "mirror test" → "అద్దం పరీక్ష".                                                                                                                                                                                                                                     |
| burnout                                                                     | బర్న్అవుట్ (కర్బనం, సేంద్రియ పదార్థం కాలిపోవడం)                             | Tier 1. No source. "అసంపూర్ణ బర్న్అవుట్".                                                                                                                                                                                                                                                                     |
| red heat, dull red                                                          | ఎర్రని వేడి; మసక ఎరుపు                                              | Tier 4. No source.                                                                                                                                                                                                                                                                                        |
| quartz inversion                                                            | క్వార్ట్జ్ ఇన్వర్షన్                                                    | **show English**. Tier 1. No source. At 573 °C (1063 °F).                                                                                                                                                                                                                                                 |
| oxidation                                                                   | ఆక్సిడేషన్ (ఆక్సీకరణ)                                                 | **show English**. Tier 1. Te Wikipedia ("ఆక్సీకరణ-క్షయకరణ"). "ఆక్సిడేషన్ ఫైరింగ్".                                                                                                                                                                                                                                  |
| reduction                                                                   | రిడక్షన్ (క్షయకరణ)                                                  | **show English**. Tier 1. Te Wikipedia ("ఆక్సీకరణ-క్షయకరణ"). Not a discount or a decrease (తగ్గింపు, డిస్కౌంట్); never క్షయ alone (Pitfalls).                                                                                                                                                                       |
| atmosphere                                                                  | కిల్నులోని వాతావరణం                                                   | Tier 4. No source. Log field "వాతావరణం".                                                                                                                                                                                                                                                                    |
| drop-and-hold                                                               | డ్రాప్-అండ్-హోల్డ్                                                     | **show English**. Tier 1. No source.                                                                                                                                                                                                                                                                      |
| slow cooling (slow cool)                                                    | నెమ్మదిగా చల్లబరచడం (స్లో కూలింగ్)                                       | Tier 4. No source.                                                                                                                                                                                                                                                                                        |
| underfired, overfired                                                       | తక్కువగా కాలిన; ఎక్కువగా కాలిన                                          | Tier 4. No source. Never పచ్చి (unfired).                                                                                                                                                                                                                                                                   |
| kiln wash                                                                   | కిల్న్ వాష్                                                          | Tier 1. Bhoomi ("Kiln Bat Wash"). Not washing.                                                                                                                                                                                                                                                            |
| stilt                                                                       | స్టిల్ట్                                                            | Tier 1. No source.                                                                                                                                                                                                                                                                                        |
| cookie                                                                      | కుకీ (కారే గ్లేజును పట్టే బిస్క్ పళ్లెం)                                    | Tier 1. No source. కుకీ is also a biscuit and a web cookie: the bracket at first use.                                                                                                                                                                                                                      |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | సెగర్ కోనులు, Staffordshire కోనులు, Bullers రింగులు, Holdcroft బారులు | Never converted to Orton numbers. Seger in Telugu letters (Cones); the other names in Latin (section 3); "rings" and "bars" translated.                                                                                                                                                                   |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | డ్యాంపర్, ప్రైమరీ ఎయిర్, సెకండరీ ఎయిర్, బర్నర్, పైలటులు, బ్లోయర్                  | Tier 1. Firing-log fields. "పైలటులు" are pilot flames, not people.                                                                                                                                                                                                                                         |
| Ox Probe                                                                    | ఆక్సిజన్ ప్రోబ్                                                       | Tier 1.                                                                                                                                                                                                                                                                                                   |
| Draw Tile                                                                   | డ్రా టైల్                                                           | Tier 1. No source; a test piece pulled out during the firing.                                                                                                                                                                                                                                             |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | డెల్టా, ఉష్ణోగ్రత తేడా, పైన కోనులు, కింద కోనులు                             | Tier 1 and 4.                                                                                                                                                                                                                                                                                             |
| Salt, Soda, Sawdust                                                         | ఉప్పు, సోడా, రంపపు పొట్టు                                            | Tier 4. "సోడా" here is a soda firing, not Na₂O.                                                                                                                                                                                                                                                             |
| Ring {n}                                                                    | రింగ్ {n}                                                         | A pyrometric (Bullers or Holdcroft) ring reading, not a jewellery ring (ఉంగరం).                                                                                                                                                                                                                           |
| plaque, pat of clay, bending face, dry-footing                              | ప్లాక్; మట్టి ముద్ద; వంగే ముఖం; డ్రై-ఫుటింగ్                               | Tier 1 and 4. Bhoomi ("Cone Plaques"). Not a plaque on a wall.                                                                                                                                                                                                                                            |
| preheat, plunger, relay                                                     | ప్రీహీట్; ప్లంజర్; రిలే                                                 | Tier 1. No source.                                                                                                                                                                                                                                                                                        |

### 2.5 Defects and glaze fit

| English                     | Telugu                                  | Notes                                                                                                                                                  |
| --------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| glaze fit (fit)             | గ్లేజ్ ఫిట్ (గ్లేజ్, బాడీల మధ్య పొందిక)              | **show English**. Tier 1. No source. Not fitness or a seizure (ఫిట్స్): "మీ క్లే బాడీకి సరిగ్గా సరిపోయింది". "Over-compressed" → "అవసరానికి మించి ఒత్తిడిలో ఉన్న".               |
| defect                      | లోపం                                     | Tier 4. Usage.                                                                                                                                         |
| crazing (craze)             | క్రేజింగ్ (సన్నని పగుళ్ల అల్లిక)                 | **show English**. Tier 1. No source; Native check. Not "crazy" (క్రేజీ).                                                                                  |
| crackle                     | క్రాకిల్                                    | Tier 1. Bhoomi ("Crackle Glazes"). Crazing made on purpose (raku).                                                                                     |
| shivering                   | షివరింగ్ (అంచుల నుండి గ్లేజ్ పెచ్చులుగా ఊడడం)     | **show English**. Tier 1. No source; Native check. Not shivering with cold (వణుకు). The flakes are sharp.                                              |
| crawling (crawl)            | క్రాలింగ్ (గ్లేజ్ వెనక్కి ముడుచుకుని ముద్దలు కట్టడం) | **show English**. Tier 1. Clay Station's glaze menu ("Crawls"). Native check. The home-safety guide's crawling babies → "పాకే పిల్లలు".                    |
| pinholing (pinholes)        | పిన్హోల్స్ (సూది రంధ్రాలు)                      | **show English**. Tier 1. No source; Native check.                                                                                                     |
| blistering (blisters)       | బ్లిస్టరింగ్ (బుడగలు)                        | Tier 1. No source.                                                                                                                                     |
| running (run, runny)        | గ్లేజ్ కారడం (కారే)                           | Tier 4. No source. Not running as in operating ("వెంట్ నడుస్తోంది"): both occur.                                                                            |
| devitrification             | డీవిట్రిఫికేషన్ (చల్లబడేటప్పుడు స్ఫటికాలు పెరగడం)     | **show English**. Tier 1. No source.                                                                                                                   |
| dunting                     | డంటింగ్ (వేడి లేదా చల్లదనం వల్ల పగులు)          | **show English**. Tier 1. No source; Native check.                                                                                                     |
| leaching (leach, leachable) | లీచింగ్ (లోహాలు బయటకు రావడం)                  | **show English**. Tier 1. No source; Native check. Metals dissolving out of a fired glaze into food or drink ("ఆహారంలోకి కరిగి చేరడం"). Not the leech (జలగ). |
| specks                      | చిన్న చుక్కలు (చుక్కలు)                     | Tier 4. No source. Never నల్లని ("black"): specks can be any colour.                                                                                     |
| milky, clouding             | పాలలాంటి; మసకబారడం                          | Tier 4. No source.                                                                                                                                     |
| dry, chalky                 | గరుకైన, సుద్దలాంటి                          | Tier 4. No source.                                                                                                                                     |
| breaks (over edges)         | అంచుల మీద రంగు మారడం (బ్రేక్)                | Tier 4. No source. Not పగలడం (breaking apart).                                                                                                         |
| flashing (flash)            | ఫ్లాషింగ్                                   | Tier 1. No source. Not a camera flash.                                                                                                                 |
| thermal shock               | థర్మల్ షాక్ (ఉష్ణ ఆఘాతం)                      | Tier 1. No source.                                                                                                                                     |

### 2.6 Making and applying glaze

| English                                              | Telugu                                              | Notes                                                                                                                                                                                                                                               |
| ---------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| batch                                                | బ్యాచ్                                                 | Tier 1. Usage. "బ్యాచుకు సరిపడా మార్చండి", "బ్యాచ్ బరువు", "బ్యాచ్ పరిమాణం", "బ్యాచ్ జాబితా". A supplier's run: "బ్యాచ్ నుండి బ్యాచుకు". Not baking.                                                                                                                           |
| batch recipe                                         | బ్యాచ్ రెసిపీ                                             | Tier 1. Usage (Google suggest in Kannada and Tamil: "cone 6 glaze recipes"). Never సూత్రం.                                                                                                                                                           |
| base (base glaze), on top                            | బేస్ గ్లేజ్ (బేస్); బేస్ మీద                                  | Tier 1. No source. Not a chemical base (క్షారం). "బేస్ ఫ్రిట్"; UI "బేస్ మీద", "బేస్ యొక్క %".                                                                                                                                                                    |
| percent, parts (parts by weight)                     | శాతం, భాగాలు (బరువు ప్రకారం భాగాలు)                        | Tier 4. Usage. UI "బేస్ యొక్క %", "భాగాలు", "గ్రాములు"; column "భాగాలు".                                                                                                                                                                                      |
| scale (weighing)                                     | త్రాసు (తూకం యంత్రం)                                   | Tier 4. Usage; a digital scale is "డిజిటల్ త్రాసు". "0.01 g వరకు చూపే త్రాసు". Scaling a recipe is another word (2.8).                                                                                                                                      |
| tare                                                 | టేర్ (ఖాళీ పాత్రతో సున్నా చేయడం)                              | Tier 1. No source.                                                                                                                                                                                                                                  |
| slurry                                               | స్లర్రీ (నీటిలో కలిపిన గ్లేజ్)                                 | **show English**. Tier 1. No source.                                                                                                                                                                                                                |
| slake                                                | కలపకుండా నీటిలో నాననివ్వడం                                 | Tier 4. No source. Not quenching thirst (దాహం తీర్చడం).                                                                                                                                                                                                |
| sieve (UK also: lawn)                                | జల్లెడ                                                | Tier 4. Usage. "జల్లెడ ద్వారా వడకట్టండి". "lawn" is not grass.                                                                                                                                                                                             |
| mesh                                                 | మెష్                                                  | Tier 1. Clay Station's grades ("G-325"). "80 మెష్". Mesh numbers never translated.                                                                                                                                                                    |
| specific gravity (SG)                                | విశిష్ట గురుత్వం                                        | **show English**. Tier 3. Te Wikipedia (హైడ్రోమీటర్: "ద్రవముల విశిష్టగురుత్వము", beside "సాపేక్ష సాంద్రత"). Relative density, a ratio without units (1.45), never సాంద్రత (g/cm³) or లీటరు బరువు. `guides.density.sg`: "విశిష్ట గురుత్వం {value}". Native check: Choices. |
| pint weight                                          | పింట్ బరువు                                           | Tier 1. No source. An imperial pint (568 ml). Setting "పింట్ బరువు, ఒక ఇంపీరియల్ పింటులోని ఔన్సులు".                                                                                                                                                         |
| degrees Baumé (°Bé), hydrometer                      | బోమే డిగ్రీలు (°Bé); హైడ్రోమీటర్                              | Tier 3. Te Wikipedia ("హైడ్రోమీటర్"). Setting "బోమే డిగ్రీలు, హైడ్రోమీటర్ నుండి".                                                                                                                                                                                   |
| density (glaze density)                              | చిక్కదనం (గ్లేజ్ చిక్కదనం)                                 | Tier 4. No source; Native check. Never సాంద్రత for a glaze. Setting "గ్లేజ్ చిక్కదనం".                                                                                                                                                                     |
| thixotropy (thixotropic, gelled)                     | థిక్సోట్రోపీ (థిక్సోట్రోపిక్, జెల్లీలా మారిన)                          | **show English**. Tier 1. No source.                                                                                                                                                                                                                |
| flocculant (flocculate)                              | ఫ్లాక్యులెంట్ (ఫ్లాక్యులేట్ చేయు)                              | **show English**. Tier 1. No source.                                                                                                                                                                                                                |
| deflocculant                                         | డిఫ్లాక్యులెంట్                                           | **show English**. Tier 1. No source.                                                                                                                                                                                                                |
| Epsom salts                                          | ఎప్సమ్ సాల్ట్                                            | Tier 2. Usage (sold in Indian pharmacies). Magnesium sulfate.                                                                                                                                                                                       |
| CMC gum (gum, binder, brushing medium)               | CMC గమ్ (జిగురు, బైండర్, బ్రషింగ్ మీడియం)                    | Tier 1. No source. "CMC" kept.                                                                                                                                                                                                                      |
| suspension, settle, hard-panning                     | నీటిలో తేలి ఉండడం; అడుగుకు చేరడం; బకెట్ అడుగున గట్టి పొర కట్టడం | Tier 4. No source.                                                                                                                                                                                                                                  |
| dipping, pouring, brushing, spraying                 | ముంచడం, పోయడం, బ్రష్తో పూయడం, స్ప్రే చేయడం                  | Tier 4. No source. "ముంచే సమయం", "ఒకసారి ముంచడం", "రెండుసార్లు ముంచడం"; "dipping glaze" → "డిప్పింగ్ గ్లేజ్". Write "బ్రషుతో" (Choices).                                                                                                                           |
| coat (coating)                                       | పొర (పూత)                                            | Tier 4. Te Wiktionary ("పూత", coating). "పొరను పలుచగా చేయండి", "రెండు లేదా మూడు పొరలు". Not a garment (కోటు).                                                                                                                                                |
| wax resist                                           | వ్యాక్స్ రెసిస్ట్ (మైనం)                                     | **show English**. Tier 1. Te Wikipedia ("మైనం", wax). No source for the whole.                                                                                                                                                                       |
| test tile                                            | టెస్ట్ టైల్                                              | **show English**. Tier 1. No source.                                                                                                                                                                                                                |
| line blend                                           | లైన్ బ్లెండ్                                             | **show English**. Tier 1. No source. Not a queue or a drawn line.                                                                                                                                                                                   |
| triaxial blend                                       | ట్రైయాక్సియల్ బ్లెండ్                                        | Tier 1. No source.                                                                                                                                                                                                                                  |
| lot number                                           | లాట్ నంబరు                                            | Tier 1. Usage.                                                                                                                                                                                                                                      |
| technical data sheet (TDS)                           | టెక్నికల్ డేటా షీట్ (TDS)                                   | Tier 4. Usage. Not the safety data sheet.                                                                                                                                                                                                           |
| container; tub, jar                                  | డబ్బా; జాడీ                                             | Tier 4. "మూత ఉన్న డబ్బాలు", "గ్లేజ్ డబ్బాలు", "ఖాళీ డబ్బా"; జాడీ only for a small tub or jar (Google suggest: "పింగాణీ జాడీ"). Food containers in the law's categories are పాత్రలు.                                                                                      |
| resolution (of a scale), calibration weight, default | రిజల్యూషన్; క్యాలిబ్రేషన్ బరువు; డిఫాల్ట్                        | Tier 1. From kn.md's lessons. "cups" are కప్పులు.                                                                                                                                                                                                    |

### 2.7 Health and safety

| English                                                                  | Telugu                                                               | Notes                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| dust                                                                     | దుమ్ము                                                                | Tier 4. Te Wikipedia (సిలికోసిస్: "చాలా దుమ్ము ఏర్పడుతుంది"; also "సిలికా ధూళి", the only place ధూళి is used: "సిలికా ధూళి").                                                                                                                                                                                                                                                                                       |
| respirable crystalline silica (RCS)                                      | శ్వాసించదగిన స్ఫటిక సిలికా (RCS)                                              | **show English**. Tier 4. No Telugu legal text read (India has no national limit); explained once as "ఊపిరితిత్తుల లోతుకు చేరే సన్నని స్ఫటిక సిలికా" (Te Wikipedia's "ఊపిరితిత్తులు"). Native check.                                                                                                                                                                                                               |
| crystalline silica, amorphous silica, cristobalite                       | స్ఫటిక సిలికా, అస్ఫటిక సిలికా, క్రిస్టోబలైట్                                         | Tier 3. No source; Native check.                                                                                                                                                                                                                                                                                                                                                                 |
| silicosis, COPD                                                          | సిలికోసిస్; COPD (దీర్ఘకాలిక అవరోధక ఊపిరితిత్తుల వ్యాధి)                              | Tier 4. Te Wikipedia ("సిలికోసిస్ అనేది దీర్ఘకాలిక ఊపిరితిత్తుల వ్యాధి", "వృత్తి సంబంధ శ్వాసకోశ వ్యాధి"). "తీవ్రమైన, నయం కాని ఊపిరితిత్తుల వ్యాధి". COPD kept with a Telugu gloss once; Native check on the gloss.                                                                                                                                                                                                                     |
| exposure limit, action level                                             | ఎక్స్పోజర్ పరిమితి; యాక్షన్ లెవెల్ (చర్య తీసుకోవలసిన స్థాయి)                             | Tier 4. No source; Native check. "అనుమతించదగిన పరిమితి" only where the English quotes a law (Law in India).                                                                                                                                                                                                                                                                                           |
| respirator                                                               | రెస్పిరేటర్ మాస్క్ (రెస్పిరేటర్)                                                  | Tier 4. Usage. Not a వెంటిలేటర్; not a surgical, cloth or "nuisance dust" mask (గుడ్డ మాస్క్, సర్జికల్ మాస్క్); not ముసుగు.                                                                                                                                                                                                                                                                                    |
| N95, P100, FFP2, FFP3, P2, P3                                            | N95, P100, FFP2, FFP3, P2, P3                                        | Never translated. India: FFP1, FFP2, FFP3 under IS 9473:2002 (IN data).                                                                                                                                                                                                                                                                                                                          |
| half mask, powered respirator (PAPR)                                     | హాఫ్ మాస్క్; పవర్డ్ రెస్పిరేటర్ (PAPR)                                           | Tier 4. No source.                                                                                                                                                                                                                                                                                                                                                                               |
| fit test                                                                 | ఫిట్ టెస్ట్ (మాస్క్ ముఖానికి సరిగ్గా అమరుతుందో లేదో పరీక్ష)                             | Tier 1. No source.                                                                                                                                                                                                                                                                                                                                                                               |
| HEPA vacuum (dust Class M)                                               | HEPA వాక్యూమ్ క్లీనర్; దుమ్ము తరగతి Class M                                  | Tier 4. "HEPA" and "Class M" kept; never the English "dust" left in.                                                                                                                                                                                                                                                                                                                             |
| wet cleaning (wet mop, wet-wipe), dry sweeping                           | తడి శుభ్రత (తడి మాప్, తడి గుడ్డతో తుడవడం); పొడిగా ఊడ్చడం                         | Tier 4. Usage.                                                                                                                                                                                                                                                                                                                                                                                   |
| local exhaust ventilation (LEV)                                          | లోకల్ ఎగ్జాస్ట్ వెంటిలేషన్ (LEV)                                               | **show English**. Tier 1. No source; explained once as "దుమ్మును అక్కడికక్కడే లాగేసే హుడ్, ఫ్యాన్".                                                                                                                                                                                                                                                                                                          |
| make-up air                                                              | మేకప్ ఎయిర్ (బయటి నుండి వచ్చే తాజా గాలి)                                         | Tier 1. No source. Not cosmetics (మేకప్): the bracket at first use.                                                                                                                                                                                                                                                                                                                                |
| spray booth (water-backed booth), overspray                              | స్ప్రే బూత్ (నీటి బూత్); ఓవర్స్ప్రే                                             | Tier 1. No source.                                                                                                                                                                                                                                                                                                                                                                               |
| fumes (kiln fumes)                                                       | పొగలు, వాయువులు (కిల్ను నుండి వచ్చే వాయువులు)                                | Tier 4. Usage.                                                                                                                                                                                                                                                                                                                                                                                   |
| carbon monoxide (CO), CO alarm                                           | కార్బన్ మోనాక్సైడ్ (CO); CO అలారం                                             | Tier 3. Usage. "కనిపించని, వాసన లేని విష వాయువు".                                                                                                                                                                                                                                                                                                                                                        |
| metal fume fever, manganism                                              | మెటల్ ఫ్యూమ్ ఫీవర్ (లోహపు పొగల జ్వరం); మాంగనీస్ విషప్రభావం                          | Tier 4. Te Wikipedia ("విషప్రభావం"). No source for the whole.                                                                                                                                                                                                                                                                                                                                       |
| safety data sheet (SDS; older: MSDS)                                     | సేఫ్టీ డేటా షీట్ (SDS; పాత పేరు MSDS)                                         | Tier 4. Usage: India's chemical rules say "Material Safety Data Sheet" in English. Native check.                                                                                                                                                                                                                                                                                                 |
| GHS, pictogram, signal word, hazard statement                            | GHS; చిత్ర సంకేతం; సంకేత పదం; ప్రమాద ప్రకటన                                 | Tier 4. No Telugu GHS text found; Native check. Signal words "ప్రమాదం" (Danger) and "హెచ్చరిక" (Warning); H-codes kept. "Toxic if swallowed" → "మింగితే విషపూరితం", "Harmful if swallowed" → "మింగితే హానికరం"; "suspected of" → "…అని అనుమానం ఉంది" (అనుమానం, never -వచ్చు).                                                                                                                                        |
| Not classified                                                           | వర్గీకరించబడలేదు                                                         | Tier 4. Not హానిరహితం (harmless). No official Telugu text found.                                                                                                                                                                                                                                                                                                                                    |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                                   | IARC గ్రూప్ 1, 2A, 2B, 3 (క్యాన్సర్ కారకం)                                  | Tier 4. Group 1: "మనుషులకు క్యాన్సర్ కారకం"; 2A: "మనుషులకు బహుశా క్యాన్సర్ కారకం"; 2B: "మనుషులకు క్యాన్సర్ కారకం అయ్యే అవకాశం ఉంది".                                                                                                                                                                                                                                                                                 |
| toxic, harmful                                                           | విషపూరితం; హానికరం                                                       | Tier 4. Te Wikipedia ("విషప్రభావం", "విషప్రయోగం"). "మింగితే విషపూరితం" is stronger than "మింగితే హానికరం": keep them apart.                                                                                                                                                                                                                                                                                      |
| soluble, insoluble, slightly soluble                                     | ద్రావణీయ, అద్రావణీయ, కొద్దిగా ద్రావణీయ; solubility ద్రావణీయత                         | Tier 3 and 4. Te Wikipedia ("ద్రావణీయత", 288 pages). **Never కరిగే / కరగని alone, which is also melting** (Kannada's glossary made "low-solubility lead frit" read "low-melting"). "నీటిలో ద్రావణీయం", "తక్కువ ద్రావణీయత గల సీసం ఫ్రిట్", "ద్రావణీయ పదార్థాలు", "దాదాపు అద్రావణీయం". Here కొద్దిగా is the English's "slightly". Native check: Choices.                                                                              |
| dissolve (in water, acid or a melt), melt, molten                        | (నీటిలో, ఆమ్లంలో) కరుగు; కరుగు (బట్టీలో, వేడికి); కరిగిన                          | Tier 4. Te Wikipedia ("నీటిలో కరుగుతుంది", "ద్రవీభవన స్థానం"). Dissolving always names what it dissolves in: "నీటిలో కరుగుతుంది", "కడుపులోని ఆమ్లంలో కరుగుతుంది", "గ్లేజులో పూర్తిగా కలిసిపోతాయి" (a solid going into the melt); melting is by heat: "గ్లేజ్ కరుగుతుంది", "కరిగిన గ్లేజ్"; a melting point ద్రవీభవన స్థానం. Leaching is metals "ఆహారంలోకి కరిగి చేరడం". Check every soluble, dissolve, leach, melt and fusion in a translation. |
| swallow (ingestion), breathe in (inhalation)                             | మింగడం; పీల్చడం                                                         | Tier 4. Te Wikipedia ("సిలికా ధూళి పీల్చడం"). Plain words, as the guides.                                                                                                                                                                                                                                                                                                                              |
| acute, chronic                                                           | తీవ్ర (ఒకే మోతాదుతో); దీర్ఘకాలిక (చాలాకాలం చిన్న మోతాదులతో)                            | Tier 4. Te Wikipedia ("దీర్ఘకాలిక").                                                                                                                                                                                                                                                                                                                                                                 |
| poison centre (poison line, poison control)                              | విష సమాచార కేంద్రం (విషం గురించి సలహా ఇచ్చే హెల్ప్లైన్)                              | Tier 4. India's: National Poisons Information Centre (NPIC), AIIMS న్యూఢిల్లీ, 1800 116 117; also CMC Vellore, 1800 425 1213 (IN data). No source for the Telugu description; Native check.                                                                                                                                                                                                          |
| blood lead test, blood lead reference value                              | రక్తంలో సీసం పరీక్ష; రక్తంలో సీసం సూచన విలువ                                  | Tier 4. No source. CDC's 3.5 µg/dL kept.                                                                                                                                                                                                                                                                                                                                                         |
| lead-free (leadless)                                                     | సీసం లేని                                                               | Tier 4. Not the same as ఆహారానికి సురక్షితం. Both English words → సీసం లేని.                                                                                                                                                                                                                                                                                                                              |
| food safe (food-safe)                                                    | ఆహారానికి సురక్షితం                                                        | **show English**. Tier 4. No source. In law: releases less lead and cadmium than the limits.                                                                                                                                                                                                                                                                                                     |
| leach test (laboratory leach test, metal release test)                   | లీచింగ్ పరీక్ష (లోహ విడుదల పరీక్ష)                                            | **show English**. Tier 1 and 4. No source. A test of the metals a fired piece releases, not narrowed to lead and cadmium; codes kept.                                                                                                                                                                                                                                                            |
| liner glaze                                                              | లైనర్ గ్లేజ్                                                              | **show English**. Tier 1. No source.                                                                                                                                                                                                                                                                                                                                                             |
| contact dermatitis, barrier cream                                        | కాంటాక్ట్ డెర్మటైటిస్ (తాకడం వల్ల చర్మవ్యాధి); బ్యారియర్ క్రీమ్                            | Tier 4. No source. "బ్యారియర్ క్రీమ్ చేతి తొడుగు కాదు".                                                                                                                                                                                                                                                                                                                                                     |
| infrared (IR), IR-rated welding glasses, shade 3                         | పరారుణ (IR); IRను అడ్డుకునే వెల్డింగ్ కళ్లద్దాలు; షేడ్ 3                         | Tier 4. Te Wikipedia (physics glossary: "పరారుణ వికిరణాలు"). Sunglasses (నల్ల కళ్లద్దాలు) and didymium glasses do not block it.                                                                                                                                                                                                                                                                          |
| combustible, clearance, dedicated circuit                                | మండే పదార్థం; దూరం; ప్రత్యేక సర్క్యూట్                                        | Tier 4. Usage.                                                                                                                                                                                                                                                                                                                                                                                   |
| nuisance dust, sensitiser, caustic, benign                               | చికాకు దుమ్ము (న్యూసెన్స్ డస్ట్); అలర్జీ కారకం (సెన్సిటైజర్); దాహక; హానిరహిత              | Tier 4. From kn.md's lessons. "“న్యూసెన్స్ డస్ట్” (చికాకు దుమ్ము) మాస్కులు". Harmonised classification: సమన్వయ వర్గీకరణ.                                                                                                                                                                                                                                                                                       |
| ventilated, extracted, enclosure, duct, stubble, trivalent               | గాలి ప్రసరించే; గాలి బయటకు లాగే; ఆవరణ; డక్ట్ (గొట్టం); మొండి గడ్డం; త్రిసంయోజక          | Tier 4. From kn.md's lessons. Cataract: కంటిశుక్లం (క్యాటరాక్ట్).                                                                                                                                                                                                                                                                                                                                       |
| paralysis, seizures, antidote, midwife, toddler, sparkler, local council | పక్షవాతం; మూర్ఛ (ఫిట్స్); విరుగుడు; మంత్రసాని; చిన్నపిల్లలు; కాకర పువ్వొత్తి; స్థానిక సంస్థ | Tier 4. From kn.md's lessons. Native check on కాకర పువ్వొత్తి (the Diwali sparkler).                                                                                                                                                                                                                                                                                                                  |

### 2.8 The app's own words

| English                                                                                | Telugu                                                                                                         | Notes                                                                                                                                                                                                                                                                                                        |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| recipe (Recipes)                                                                       | రెసిపీ (రెసిపీలు)                                                                                                    | Usage (Telugu cooking sites and Google suggest: "boondi laddu recipe in telugu"). "కొత్త రెసిపీ", "సేవ్ చేసిన రెసిపీ", "నేను సేవ్ చేసిన రెసిపీలు", "రెసిపీ క్యాలిక్యులేటర్". Never సూత్రం; not వంటకం (a dish). Native check.                                                                                                               |
| studio notebook (notebook)                                                             | స్టూడియో నోట్బుక్ (నోట్బుక్)                                                                                            | "మీ స్టూడియో నోట్బుక్", "గ్లేజ్ నోట్బుక్".                                                                                                                                                                                                                                                                                |
| material (Materials)                                                                   | పదార్థం (పదార్థాలు)                                                                                                 | Te Wikipedia (passim). "పదార్థం పేరు:", "పదార్థాలను జోడించండి", "పదార్థాల పేజీ". Native check: పదార్థం is also "a substance" and "a dish", which reads naturally here.                                                                                                                                                       |
| My materials                                                                           | నా పదార్థాలు                                                                                                       | "నా సర్వర్ పదార్థాలు:".                                                                                                                                                                                                                                                                                            |
| Standard (standard materials)                                                          | ప్రామాణిక (ప్రామాణిక పదార్థాలు)                                                                                           | Tab "ప్రామాణిక ({count})"; "ప్రామాణిక పదార్థాలు:", "అంతర్నిర్మిత జాబితా", "లైబ్రరీ". Not సాధారణ (ordinary).                                                                                                                                                                                                                         |
| library                                                                                | లైబ్రరీ                                                                                                           | "మీ ప్రాంతంలో అమ్మే సీసం లేని ఫ్రిట్ ఏదీ లైబ్రరీలో లేదు." Not a గ్రంథాలయం. The About page's "shared library" is code.                                                                                                                                                                                                            |
| additive (Additives)                                                                   | అడిటివ్ (అడిటివులు)                                                                                                 | Nav "అడిటివులు"; page "అడిటివులు, కలరెంటులు"; recipe "కలరెంటులు, అడిటివులు", "కలరెంట్ లేదా అడిటివ్". No source; Native check (సంకలితం is the textbook word).                                                                                                                                                                 |
| amount (Amount)                                                                        | పరిమాణం                                                                                                          | Column "పరిమాణం"; "పరిమాణాన్ని నమోదు చేయండి (0 అయినా సరే)."                                                                                                                                                                                                                                                               |
| Share                                                                                  | వాటా                                                                                                             | Column: each material's percent of the batch. Not షేర్ చేయండి (sharing).                                                                                                                                                                                                                                         |
| To percent, To parts, Scale to a batch, Scale                                          | శాతాలుగా, భాగాలుగా, బ్యాచుకు సరిపడా మార్చండి, స్కేల్ మార్చండి                                                                     | "స్కేల్ మార్చండి:". Resizing, not the త్రాసు.                                                                                                                                                                                                                                                                        |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | బ్యాచ్ పరిమాణం, బ్యాచ్ జాబితా, తూకం యూనిట్, తూకం వేయండి, తూకం వేశారు, ఇప్పటివరకు మొత్తం, అన్నీ కలిపి                                    | "కేవలం బ్యాచ్ జాబితా: ఏమి తూకం వేయాలో, టిక్ చేయడానికి పెట్టెలతో".                                                                                                                                                                                                                                                                 |
| Unity formula (Unity)                                                                  | సెగర్ సూత్రం (సెగర్)                                                                                                | "కలరెంటులు, అడిటివులను కూడా అందులో లెక్కించండి". The column "Unity" → "సెగర్", "UMF" → "సెగర్ సూత్రం (UMF)".                                                                                                                                                                                                               |
| Wildcards                                                                              | ఇతర ఆక్సైడులు                                                                                                    | Column for oxides outside the three groups. Not జోకర్.                                                                                                                                                                                                                                                         |
| Compare                                                                                | పోల్చండి                                                                                                          | "రెండు రెసిపీలను పోల్చండి", "మొదటి రెసిపీ", "రెండో రెసిపీ", "మార్చండి", "ఒకటే".                                                                                                                                                                                                                                                   |
| Save, Save and add next recipe, Save as a copy, Print                                  | సేవ్ చేయండి; సేవ్ చేసి తర్వాతి రెసిపీ జోడించండి; కాపీగా సేవ్ చేయండి; ముద్రించండి                                                          | MS ("సేవ్ చేయి", "ఇలా సేవ్ చేయి", in the -ండి form here). ముద్రించండి for Print (MS's ముద్రణ).                                                                                                                                                                                                                             |
| swap (Try modern materials and compare, Undo the swap)                                 | మార్పిడి (ఆధునిక పదార్థాలు ప్రయత్నించి పోల్చండి, మార్పిడిని రద్దు చేయండి)                                                             | "ఆధునిక పదార్థాలతో మార్చబడింది".                                                                                                                                                                                                                                                                                      |
| like for like, gram for gram, one for one, pound for pound                             | సమానంగా; గ్రాముకు గ్రాము; ఒకదానికి ఒకటి; పౌండుకు పౌండు                                                                     | Idioms: the sense, with words, not digits.                                                                                                                                                                                                                                                                   |
| Suggest amounts and compare                                                            | పరిమాణాలు సూచించి పోల్చండి                                                                                             | "పాత పదార్థాలు ఇచ్చినదాన్ని తిరిగి తీసుకురండి".                                                                                                                                                                                                                                                                            |
| Replace lead (Replace lead and compare)                                                | సీసాన్ని మార్చండి (సీసాన్ని మార్చి పోల్చండి)                                                                                    | సీసాన్ని is the accusative of సీసం, not సీసా (a bottle): check. "కోన్ వరకు కాల్చినది", "గ్లేజును మళ్లీ నిర్మించండి", "రంగులను సీసం లేని బేస్ మీద ఉంచండి".                                                                                                                                                                                |
| Match with what I have (Match and compare)                                             | నా దగ్గర ఉన్నవాటితో సరిపోల్చండి (సరిపోల్చి పోల్చండి)                                                                            | "మీ దగ్గర ఉన్నవాటితోనే తయారు చేయండి".                                                                                                                                                                                                                                                                                  |
| materials on hand (the shelf)                                                          | నా దగ్గర ఉన్న పదార్థాలు (షెల్ఫ్)                                                                                        | "షెల్ఫ్" is a figure of speech, not a kiln shelf. Server: "షెల్ఫ్ అంటే గరిష్ఠంగా {most} పదార్థాల జాబితా." (గరిష్ఠంగా = at most).                                                                                                                                                                                                |
| Materials to try, Must use                                                             | ప్రయత్నించాల్సిన పదార్థాలు; తప్పనిసరిగా వాడాలి                                                                                 | తప్పనిసరిగా here is the English's "must": the label's own word.                                                                                                                                                                                                                                                  |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | దీన్ని వదిలేయండి; ఇంకా అనుమతించండి; దీన్ని జోడించండి; బదులుగా దీన్ని వాడండి; మళ్లీ లెక్కించండి; గమనించాల్సినవి                                 |                                                                                                                                                                                                                                                                                                              |
| Discontinued, Hard to get, Historical                                                  | తయారీ ఆగిపోయింది; దొరకడం కష్టం; పాతది                                                                                    | "Discontinued {year}" → "{year}లో తయారీ ఆగిపోయింది"; "Hard to get since {year}" → "{year} నుండి దొరకడం కష్టం".                                                                                                                                                                                                         |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | బదులుగా వాడండి; ఇలాంటిది; దీని స్థానంలో వస్తుంది; మరో పేరు; తయారీదారు; ప్రమాదాలు                                                    | "రసాయన విలువ లేదు: సెగర్ సూత్రం నుండి మినహాయించబడింది", "{name} అనే పదార్థంగా లెక్కించబడింది" (Placeholders and names: no -గా on a placeholder).                                                                                                                                                                                   |
| Kind (All kinds)                                                                       | రకం (అన్ని రకాలు)                                                                                                 | ఫెల్డ్స్పారులు, స్టోనులు; క్లేలు; ఫ్రిట్టులు; బోరాన్ మూలాలు; ఫ్లక్సులు; సిలికా; అల్యూమినా; ఒపాసిఫైయరులు; కలరెంటులు; సస్పెండరులు; ఇతరాలు.                                                                                                                                                                                                    |
| Sold in, Where you work                                                                | అమ్మే ప్రాంతం; మీరు పని చేసే ప్రాంతం                                                                                     | All regions → "అన్ని ప్రాంతాలు".                                                                                                                                                                                                                                                                                  |
| Firing logs (firing record)                                                            | ఫైరింగ్ లాగ్                                                                                                        | "ఫైరింగ్ శీర్షిక:", "ఫైరింగును నమోదు చేయండి", "నేను నిల్వ చేసిన ఫైరింగులు:". Plural లాగులు.                                                                                                                                                                                                                                     |
| field, row                                                                             | కాలమ్; వరుస                                                                                                      | "కాలమ్ జోడించండి", "ఫైరింగ్ పట్టికకు వరుస జోడించండి". Not a పొలం (meadow).                                                                                                                                                                                                                                                 |
| trial (Your trial, Try it now, Discard trial)                                          | ట్రయల్ (మీ ట్రయల్, ఇప్పుడే ప్రయత్నించండి, ట్రయల్ తొలగించండి)                                                                   | Never అతిథి (guest).                                                                                                                                                                                                                                                                                           |
| Typing amounts                                                                         | పరిమాణాలు టైప్ చేయడం                                                                                                 | "దశాంశాలకు కామా లేదా బిందువు", "దశాంశాలకు కామా", "దశాంశాలకు బిందువు". Server: "దశాంశ చిహ్నం".                                                                                                                                                                                                                                 |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | ఫైరింగ్ (Orton కోనుల ప్రకారం, ఉష్ణోగ్రత ప్రకారం, కిల్న్ కంట్రోలరు ప్రోగ్రామ్ లాగా)                                                    | "కోనుల ప్రకారం ఫైరింగుకు చూపించండి", "ఉష్ణోగ్రత ప్రకారం ఫైరింగుకు చూపించండి".                                                                                                                                                                                                                                                |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | గ్లేజ్ చిక్కదనం (విశిష్ట గురుత్వం, బోమే డిగ్రీలు, పింట్ బరువు)                                                                 | See 2.6.                                                                                                                                                                                                                                                                                                     |
| Light or dark, Colors                                                                  | లేత లేదా ముదురు; రంగులు                                                                                           | Palette: టెన్మోకు రస్ట్, సెలడాన్ ఆకుపచ్చ, కోబాల్ట్ నీలం, ఆక్స్బ్లడ్ ఎరుపు, షినో నారింజ, వుడ్ యాష్ ఆలివ్.                                                                                                                                                                                                                                |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | బ్యాచ్ బరువులు (గ్రాములు, పౌండ్లు, ఔన్సులు), ముద్రించిన బ్యాచులలో గ్రాములు                                                     | "గ్రాములో పదో వంతు వరకు", "పూర్తి ఖచ్చితత్వం". పౌండ్లు as the press writes it.                                                                                                                                                                                                                                          |
| Lead (Off, On, Turn lead on, Keep it off)                                              | సీసం (ఆఫ్, ఆన్, సీసాన్ని ఆన్ చేయండి, ఆఫ్ చేసే ఉంచండి)                                                                        | The metal.                                                                                                                                                                                                                                                                                                   |
| English terms (Show the English after key terms)                                       | ఇంగ్లీష్ పదాలు (ముఖ్య పదాల తర్వాత ఇంగ్లీష్ చూపించండి)                                                                       | The setting that shows `<en>`/`{{en: …}}`. ఇంగ్లీష్ as CLDR names the language.                                                                                                                                                                                                                                 |
| Translation notice (About this translation, Suggest a correction, Read the English)    | అనువాద సూచన (ఈ అనువాదం గురించి, సవరణను సూచించండి, ఇంగ్లీష్ చదవండి)                                                       |                                                                                                                                                                                                                                                                                                              |
| Trash                                                                                  | ట్రాష్                                                                                                            | Usage (Gmail's Telugu folder name, not read today); Native check. "move to the Trash" → "ట్రాషుకు తరలించండి"; "delete for good" → "శాశ్వతంగా తొలగించండి".                                                                                                                                                              |
| Remove (Yes, remove), Delete my account                                                | తొలగించండి (అవును, తొలగించండి); నా ఖాతాను తొలగించండి                                                                       | Apple ("డివైజ్ను తొలగించడం"), MS ("తొలగించండి"). "దీన్ని రద్దు చేయడం సాధ్యం కాదు."                                                                                                                                                                                                                                           |
| guide (Guides)                                                                         | మార్గదర్శి (మార్గదర్శులు)                                                                                             | No source; Native check. Every link, page title and list. A kiln's manual is "కరదీపిక"; a maker's or school's guide పుస్తిక, వ్యాసం or పత్రం (Pitfalls).                                                                                                                                                            |
| the five guides' titles                                                                | సాధారణ కిల్నులో ఫైరింగ్; ప్రాథమిక సిద్ధాంతాల నుండి గ్లేజింగ్; సురక్షితంగా కలపడం, గాలి ప్రసరణ; మీ కుటుంబాన్ని విషానికి గురిచేయకండి; గ్లేజ్ తయారు చేయడం ఎలా | Firing a basic kiln; Glazing from first principles; Safe mixing and ventilation; Don't poison your family; How to make a glaze. Proposed: identical in each front matter, te.json `titles`, guides/te.json `list` and every link text. Native check (not "విషం పెట్టకండి", which reads as deliberate poisoning). |
| revoke (a token, a connected app)                                                      | ఉపసంహరించు (ఉపసంహరించండి; ఉపసంహరించబడింది)                                                                           | The button "Revoke" is ఉపసంహరించండి. రద్దు చేయండి is Cancel and Undo, never revoke.                                                                                                                                                                                                                               |
| confirm (it is you, an email, a change)                                                | నిర్ధారించు                                                                                                        | "అది మీరేనని నిర్ధారించండి", "మీ ఇమెయిలును నిర్ధారించండి". Checking a fact ("We could not confirm a national limit") is నిర్ధారించు too; a witness cone "చూపిస్తుంది".                                                                                                                                                               |
| reset (a password)                                                                     | రీసెట్ చేయు                                                                                                        | Usage (Google's and Apple's Telugu say "రీసెట్"). "మీ పాస్వర్డ్ రీసెట్ చేయండి"; a kiln's timer also రీసెట్.                                                                                                                                                                                                                  |
| device; tool                                                                           | డివైజ్; సాధనం                                                                                                      | Google, Apple ("డివైజ్లను", here డివైజులు, డివైజులను). A device signed in, a safety device, a fail-safe shut-off device (ఫెయిల్-సేఫ్ షట్-ఆఫ్ డివైజ్) is డివైజ్; a glaze tool, a potter's tools are సాధనం / పనిముట్లు. The AI assistants' "tools" (MCP) are టూల్స్.                                                                    |
| John Britt                                                                             | John Britt                                                                                                     | In Latin letters, as every file has it; "John Britt గారి ఉచిత గ్లేజ్ కోర్సు".                                                                                                                                                                                                                                        |
| records (a user's saved items), approve, decline, provider                             | రికార్డులు; ఆమోదించు; తిరస్కరించు; ప్రొవైడర్                                                                               | A sign-in provider is ప్రొవైడర్; a material's supplier సరఫరాదారు.                                                                                                                                                                                                                                                  |
| connected apps, access token, assistant, cookie                                        | కనెక్ట్ అయిన యాపులు; యాక్సెస్ టోకెన్; అసిస్టెంట్; కుకీ                                                                          | Plurals టోకెనులు, అసిస్టెంటులు. "యాప్" as Google writes it ("యాప్స్").                                                                                                                                                                                                                                                 |
| Solve for a target; limits, limit set; cone scale                                      | లక్ష్యం కోసం పరిష్కరించండి; లిమిటులు, లిమిట్ సెట్; కొలమాన పద్ధతి                                                                 | Recipe page. లిమిట్ for the glaze limits (guidelines), పరిమితి for a legal limit. The print form's "Weigh in" (grams or pounds) is a unit: తూకం యూనిట్.                                                                                                                                                              |
| manual (a kiln's, controller's or sitter's)                                            | కరదీపిక                                                                                                          | No source; Native check. Never మార్గదర్శి, never మాన్యువల్.                                                                                                                                                                                                                                                         |
| calculator (glaze calculator)                                                          | క్యాలిక్యులేటర్ (సిరామిక్ గ్లేజ్ క్యాలిక్యులేటర్)                                                                                 | Usage. Never without సిరామిక్/పాటరీ in a title.                                                                                                                                                                                                                                                                    |
| About (the page)                                                                       | పరిచయం                                                                                                          |                                                                                                                                                                                                                                                                                                              |

### 2.9 Where the potter works

The region texts' recurring labels (guides and regions files), as in hi.md 2.9.

| English                                                                                | Telugu                                                                                                  | Notes                                                                                                                              |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Shops in (the label before a list of countries)                                        | దుకాణాలు:                                                                                                 | guides: shops.shopsIn (the label form; Placeholders and names).                                                                    |
| raw glaze materials (what a shop sells)                                                | గ్లేజ్ ముడి పదార్థాలు                                                                                          | guides: shops.what.materials (Clay Station: "Raw Materials").                                                                      |
| ready-made glazes                                                                      | తయారుగా ఉన్న గ్లేజులు                                                                                        | guides: shops.what.glazes (Clay Station's and Bhoomi's menus "Glazes").                                                            |
| Packs seen                                                                             | చూసిన ప్యాకులు                                                                                             | guides: shops.packs                                                                                                                |
| A binding limit.                                                                       | చట్టప్రకారం తప్పనిసరి పరిమితి.                                                                                   | guides: silica.kind.binding                                                                                                        |
| An indicative limit: a guide value, not a legal ceiling.                               | సూచనాత్మక పరిమితి: మార్గదర్శక విలువ, చట్టపరమైన గరిష్ఠ పరిమితి కాదు.                                                      | guides: silica.kind.indicative                                                                                                     |
| An assessment criterion, not a binding limit. (Germany)                                | మూల్యాంకన ప్రమాణం, తప్పనిసరి పరిమితి కాదు.                                                                         | guides: silica.kind.assessment                                                                                                     |
| A control concentration (kanri noudo, in Japanese characters) … (Japan)                | నియంత్రణ గాఢత (kanri nōdo, 管理濃度): పని ప్రదేశపు గాలిని అక్కడి కొలతలతో అంచనా వేసే ప్రమాణం, ఒక వ్యక్తి పీల్చే మోతాదుకు పరిమితి కాదు. | guides: silica.kind.control: Hepburn with macrons plus the kanji (the Urdu/Bengali ruling). గాఢత (concentration) here, never సాంద్రత. |
| action level (US)                                                                      | యాక్షన్ లెవెల్                                                                                                | guides: silica.actionLevel                                                                                                         |
| quartz and cristobalite                                                                | క్వార్ట్జ్, క్రిస్టోబలైట్                                                                                          | guides: silica.both                                                                                                                |
| Recommended by {abbr}                                                                  | సిఫార్సు: {abbr}                                                                                           | guides: silica.recommended (the label form).                                                                                       |
| The national body for safety at work: <link>{name}</link>.                             | పని ప్రదేశ భద్రత కోసం జాతీయ సంస్థ: <link>{name}</link>.                                                         | guides: silica.agency. India's: DGOSH.                                                                                             |
| Kind of piece (food-contact rules)                                                     | పాత్ర రకం                                                                                                 | guides: food.article                                                                                                               |
| pieces that cannot be filled, or no deeper than 25 mm                                  | ఏమీ నింపలేని పాత్రలు, లేదా 25 mm మించని లోతు గల పాత్రలు                                                              | guides: food.category.flat ("మించని" = at most).                                                                                     |
| Pieces that cannot be filled, or less than 2.5 cm deep                                 | ఏమీ నింపలేని పాత్రలు, లేదా 2.5 cm కంటే తక్కువ లోతు గల పాత్రలు                                                        | guides: food.category.jpFlat ("కంటే తక్కువ" = less than).                                                                            |
| Other pieces under 1.1 L, not for cooking                                              | 1.1 L కంటే తక్కువ గల ఇతర పాత్రలు, వంటకు కాదు                                                                 | guides: food.category.jpSmall                                                                                                      |
| Other pieces from 1.1 L to under 3 L, not for cooking                                  | 1.1 L లేదా అంతకంటే ఎక్కువ, 3 L కంటే తక్కువ గల ఇతర పాత్రలు, వంటకు కాదు                                            | guides: food.category.jpLarge                                                                                                      |
| Other pieces of 3 L or more, not for cooking                                           | 3 L లేదా అంతకంటే ఎక్కువ గల ఇతర పాత్రలు, వంటకు కాదు                                                             | guides: food.category.jpStorage                                                                                                    |
| other pieces that can be filled                                                        | నింపగలిగే ఇతర పాత్రలు                                                                                        | guides: food.category.fillable                                                                                                     |
| cooking ware                                                                           | వంట పాత్రలు                                                                                               | guides: food.category.auCooking, jpCooking, myCooking                                                                              |
| The rim of a piece for drinking from: a 2 cm band, inside and out                      | తాగే పాత్ర అంచు: లోపల, బయట 2 cm పట్టీ                                                                          | guides: food.category.rimBand                                                                                                      |
| Flatware, no deeper than 25 mm (US)                                                    | చదునైన పాత్రలు, 25 mm మించని లోతు                                                                             | guides: food.category.flatware                                                                                                     |
| Small hollowware, under 1.1 L, other than cups and mugs (US)                           | చిన్న లోతైన పాత్రలు, 1.1 L కంటే తక్కువ, కప్పులు, మగ్గులు తప్ప                                                      | guides: food.category.smallHollow                                                                                                  |
| Large hollowware, 1.1 L or more, other than pitchers (US)                              | పెద్ద లోతైన పాత్రలు, 1.1 L లేదా అంతకంటే ఎక్కువ, జగ్గులు తప్ప                                                        | guides: food.category.largeHollow                                                                                                  |
| average of 6 pieces / any one of 6                                                     | 6 పాత్రల సగటు / 6లో ఏదైనా ఒకటి                                                                                | guides: food.judged.average, food.judged.each                                                                                      |
| A piece passes if it releases no more than the limit: the law says “at most”.          | పాత్ర పరిమితిని మించి విడుదల చేయకపోతే అది ఉత్తీర్ణం: చట్టం “గరిష్ఠంగా” అంటుంది.                                              | guides: food.atMost. "గరిష్ఠంగా", "మించని" = at most; "కంటే తక్కువ" = under.                                                              |
| Buying in (the label before a list of countries)                                       | కొనుగోలు:                                                                                                 | guides: equivalents.buyingIn                                                                                                       |
| differs by {grams} g per 100 g                                                         | ప్రతి 100 g లో {grams} g తేడా                                                                                | guides: equivalents.apart                                                                                                          |
| Directive 84/500/EEC (its official name)                                               | యూరోపియన్ యూనియన్ (EU) ఆదేశం 84/500/EEC                                                                       | regions: no official Telugu text; the number kept. Native check on ఆదేశం.                                                           |
| Dust masks in Japan pass a national test (kokka kentei, in Japanese characters). …     | జపానులో దుమ్ము మాస్కులు జాతీయ పరీక్షలో (kokka kentei, 国家検定) ఉత్తీర్ణమవుతాయి. …                                     | regions: Japan's masks: "(kokka kentei, 国家検定)", Hepburn plus kanji. Here "pass" is the English's own word.                     |
| Japan Poison Information Center, Osaka (Osaka chudoku 110-ban, in Japanese characters) | జపాన్ విష సమాచార కేంద్రం, ఒసాకా (Ōsaka chūdoku 110-ban, 大阪中毒110番)                                           | safety: Japan's lines, Hepburn with macrons plus kanji (the check accepts the repeated 110).                                       |
| emergency number; Emergency (a heading); calling the emergency number                  | అత్యవసర నంబరు; అత్యవసరం (heading); అత్యవసర నంబరుకు కాల్ చేయడం                                                 | India's: 112 (IN data). "అత్యవసర నంబరు (112)" only where the English gives the number.                                              |
| 24 hours, every day, toll free                                                         | రోజుకు 24 గంటలు, ప్రతి రోజు, ఉచిత కాల్                                                                         | safety: hours. The 24 is the English's figure.                                                                                     |

### 2.10 Signing in

The words Google and Apple use on their Telugu pages (Microsoft's help page for two-step verification is served in English),
and the choice:

| English                                   | Telugu                   | Notes                                                                                                                                                                              |
| ----------------------------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| two-step sign-in (2-step verification)    | రెండు దశల సైన్ ఇన్           | Native check. Google: "2-దశల వెరిఫికేషన్"; Apple: "రెండు-దశల ప్రామాణీకరణ". The English writes "two-step" as a word, so a digit 2 is a figure the check rejects: write "రెండు", as Apple does. |
| authenticator app                         | ఆథెంటికేటర్ యాప్               | Google ("Google Authenticator", "వెరిఫికేషన్ కోడ్ యాప్స్"). "ఆథెంటికేటర్ యాప్ కోడ్". Native check on యాప్ (Google's spelling; ఆప్ also seen).                                                           |
| setup key (the key typed in)              | సెటప్ కీ                    | Usage; Google's and Apple's "సెక్యూరిటీ కీ" give కీ. "కీని కాపీ చేయండి".                                                                                                                       |
| QR code                                   | QR కోడ్                    | Google ("QR కోడ్"): QR stays in Latin letters.                                                                                                                                       |
| passkey                                   | పాస్కీ                      | Apple ("పాస్కీలను", written here without the ZWNJ); Google "పాస్-కీ". Plural పాస్కీలు.                                                                                                      |
| recovery code (backup code)               | రికవరీ కోడ్                  | Google: "బ్యాకప్ కోడ్లు" (backup codes). The app's "Recovery code" is "రికవరీ కోడ్" every time, never బ్యాకప్ కోడ్. Plural రికవరీ కోడులు.                                                           |
| the code from the app (verification code) | వెరిఫికేషన్ కోడ్                | Google ("వెరిఫికేషన్ కోడ్"); Apple "ధృవీకరణ కోడ్లను". Google's word is chosen for the app's code, since the app names Google Authenticator beside it. Plural వెరిఫికేషన్ కోడులు. Native check.     |
| security key                              | సెక్యూరిటీ కీ                 | Google ("హార్డ్వేర్ సెక్యూరిటీ కీ"), Apple ("సెక్యూరిటీ కీలను ఉపయోగించడం").                                                                                                                         |
| sign in, sign out                         | సైన్ ఇన్ చేయండి, సైన్ అవుట్ చేయండి | Google ("సైన్ ఇన్"), Apple ("సైన్ ఇన్ చేసి"); సైన్ అవుట్: Usage (not on the pages read).                                                                                                      |
| account                                   | ఖాతా                       | Google ("Google ఖాతా"), Apple ("Apple ఖాతాను"). Plural ఖాతాలు.                                                                                                                           |
| password                                  | పాస్వర్డ్                    | Google, Apple ("పాస్వర్డ్", written here without the ZWNJ). Plural పాస్వర్డులు; పాస్వర్డును. Native check on the conjunct.                                                                   |
| trusted device                            | నమ్మదగిన డివైజ్               | Google ("నమ్మదగ్గ డివైజ్లలో"); నమ్మదగిన is the written form of నమ్మదగ్గ. Native check.                                                                                                       |

### 2.11 Terms the reviews kept

Words the translators chose and the reviews kept, to be used the same way in every file.

| English                        | Telugu          | Notes                                                                              |
| ------------------------------ | --------------- | ---------------------------------------------------------------------------------- |
| oxidizer (records)             | ఆక్సిడైజర్          | Tier 1. Records.                                                                   |
| fatal if inhaled               | పీల్చితే ప్రాణాంతకం    | Records. A hazard statement: never softened.                                       |
| aquatic life                   | జలచరాలు          | Records.                                                                           |
| the unborn child               | గర్భస్థ శిశువు     | Records, guides, safety: the one word everywhere. Native check.                    |
| fertility                      | సంతానోత్పత్తి సామర్థ్యం | Records, guides.                                                                   |
| do not breathe (dust)          | పీల్చకండి          | Records.                                                                           |
| flotation                      | ఫ్లోటేషన్           | Tier 1. Records.                                                                   |
| surface tension                | ఉపరితల తన్యత      | Records.                                                                           |
| stoichiometric                 | స్టాయికియోమెట్రిక్       | Tier 1. Records.                                                                   |
| insoluble                      | కరగని            | Recipe, where a short label needs it; అద్రావణీయ in running text. Never "not melting". |
| glossy                         | మెరిసే             | Recipe.                                                                            |
| crazed                         | క్రేజింగ్ వచ్చిన      | Recipe.                                                                            |
| volume                         | ఘనపరిమాణం         | Recipe, guides.                                                                    |
| molar mass                     | మోలార్ ద్రవ్యరాశి      | Recipe.                                                                            |
| Duplicate (button)             | నకలు చేయండి       | Recipe.                                                                            |
| Role (a material's, column)    | పని              | Recipe.                                                                            |
| mist (spray)                   | తుంపర           | Safety.                                                                            |
| airtight                       | గాలి చొరబడని        | Safety.                                                                            |
| rat poison                     | ఎలుకల మందు      | Safety.                                                                            |
| bottles                        | బాటిళ్లు           | Safety. Not సీసా (which sits too near సీసం, lead).                                    |
| sparkler                       | కాకర పువ్వొత్తి      | Safety.                                                                            |
| risk assessment (the document) | ప్రమాద అంచనా పత్రం  | Safety.                                                                            |
| flea market, yard sale         | పాత సామాన్ల సంత     | Safety.                                                                            |
| lawn                           | లాన్              | Guides.                                                                            |
| hard water                     | హార్డ్ వాటర్         | Guides.                                                                            |
| bin                            | బిన్              | Guides.                                                                            |
| whisk                          | విస్క్             | Guides.                                                                            |
| measuring cylinder             | కొలత సిలిండర్       | Guides.                                                                            |
| rough test (a quick check)     | అంచనా పరీక్ష       | Guides.                                                                            |
| ice water test                 | ఐస్ వాటర్ పరీక్ష     | Guides.                                                                            |
| swab kit                       | స్వాబ్ కిట్టు        | Guides.                                                                            |
| calcine (verb)                 | క్యాల్సిన్ చేయండి      | Guides.                                                                            |

## 3. Never translated

From terms.md, unchanged:

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂,
  ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO;
  "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), SK numbers as printed
  (SK 022, SK 015a, SK 6a, SK 20), and the "o'clock" bend positions (the words around them change; the clock figure
  stays).
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³, µg/dL,
  µg/mL, µg/cm², µm (inches and feet take the language's word: see Numbers and units).
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, KF94, KF80, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM
  C738, ASTM D-4236, EN 1388, ISO 6486, AS 4371, JIS R 8101, the numbers of Directives 84/500/EEC and (EU) 2017/2398,
  CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" as an abbreviation; Seger, Orton (Orton Ceramic Foundation), Staffordshire, Bullers,
  Holdcroft (in Latin letters; Seger is సెగర్ in running text, as the Cones subsection says).
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson
  (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6");
  Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others),
  Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona F-4,
  Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas, TWVA, HVAR,
  Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip, Albany slip,
  Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH, IARC,
  ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays, Potterycrafts,
  Valentine Clays, Sibelco, Imerys, Walker Ceramics and the other suppliers named; the poison services in
  `safety/en.json` (the Japanese ones in Hepburn romanization, as 2.9 gives them).
- **Placeholders and tags:** `{name}`, `{count}` and the rest, and `<b>`, `<settings>` and other tags.

Added for Telugu:

- **Indian product names** as on the bag or list, in Latin letters where the shop writes them so ("CS Potash Feldspar
  (G-325)", "Ferro Frit 3134", "Frit 1009 Lead Based"), never "corrected" to this page's spelling; the shops' grades (G-325,
  G-200) kept.
- **Indian bodies and services:** National Poisons Information Centre (NPIC), AIIMS (అఖిల భారత వైద్య విజ్ఞాన సంస్థ),
  Poisons Information Centre, Christian Medical College (CMC), Vellore, 112, 1800 116 117, 1800 425 1213, DGOSH, BIS
  (బ్యూరో ఆఫ్ ఇండియన్ స్టాండర్డ్స్).
- **The law's names and numbers:** IS 9473:2002, IS 9806:2001, the Code's title and section numbers, the Andhra Pradesh
  Rules' title, G.O. and rule numbers, with their years as the English writes them.
- **Apple, Google and Microsoft** in Latin letters ("Apple ఖాతా", "Google ఖాతా").

## Clay labels (2026-12)

| English                                     | Telugu                         | Note                                                                                                                                                                                       |
| ------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| shrinkage, absorption                       | సంకోచం; శోషణ (నీటి శోషణ)            | As the clay file's `sheet.*`: "సంకోచం {value}%", "శోషణ {value}%" in a clay's summary line.                                                                                                   |
| fired at cone (data sheet)                  | కాల్చిన కోన్                        | Data-sheet heading: the cone the sheet's figures were fired at. No source.                                                                                                                 |
| water of plasticity                         | సుఘట్యత నీరు                     | As `materialSheet.waterOfPlasticity`.                                                                                                                                                      |
| finer than 1 µm                             | 1 µm కంటే సన్నని కణాలు             | Data-sheet heading (particles). సన్నని as "fine" in "సన్నని క్వార్ట్జ్". No source.                                                                                                                 |
| particle size                               | కణ పరిమాణం                       | Data-sheet heading, as the root file's `meta.materialsCompare` (the records write కణాల పరిమాణం).                                                                                              |
| dry strength                                | పొడి బలం                         | Data-sheet heading, as the records ("పొడి బలాన్ని"). No source.                                                                                                                                 |
| density of the solids                       | ఘనపదార్థాల సాంద్రత                  | In g/cm³, so సాంద్రత (2.6); ఘనపదార్థాల as `vitrification.solidsSg`.                                                                                                                             |
| red earthenware, white earthenware          | ఎరుపు ఎర్తెన్వేర్; తెలుపు ఎర్తెన్వేర్     | Body classes; తెలుపు ఎర్తెన్వేర్ as the clay guide's table. Terra cotta is టెర్రకోట (Pitfalls).                                                                                                     |
| flameware                                   | ఫ్లేమ్వేర్                          | Tier 1. Body class, like స్టోన్వేర్. No source; Native check. The kyanite record writes "ఫ్లేమ్వేర్ (నేరుగా మంటపై వండే పాత్రలు)" (consistency pass; it wrote "వేడిని తట్టుకునే వంటపాత్రలు", too near refractory). |
| sculpture                                   | శిల్పం                           | Body class ("శిల్పం లేదా రాకు") and forming method, as the records.                                                                                                                             |
| paper clay                                  | పేపర్ క్లే                         | Tier 1. Body class, like బాల్ క్లే. No source.                                                                                                                                                 |
| throwing, handbuilding                      | చక్రంపై తయారు చేయడం; చేతితో తయారు చేయడం | Forming methods. No source; Native check (Hyderabad's studios say "wheel throwing" and "hand building" in English; the clay guide too since the consistency pass).                         |
| slip casting, casting slip                  | స్లిప్ కాస్టింగ్; కాస్టింగ్ స్లిప్           | Tier 1. The forming method, and the kind as the clay file has it.                                                                                                                          |
| pressing (press moulding)                   | అచ్చులో ఒత్తడం                    | Forming method. No source; Native check.                                                                                                                                                   |
| jiggering, jollying                         | జిగ్గరింగ్; జాలీయింగ్                  | Tier 1. Forming method. No source.                                                                                                                                                         |
| extruding                                   | ఎక్స్ట్రూడ్ చేయడం                   | Tier 1. Forming method, as the records and the clay guide ("ఎక్స్ట్రూడ్ … చేసిన").                                                                                                               |
| terra sigillata                             | టెర్రా సిగిలాటా                       | Tier 1. Kind. No source.                                                                                                                                                                   |
| fire clay, stoneware clay, earthenware clay | ఫైర్ క్లే; స్టోన్వేర్ క్లే; ఎర్తెన్వేర్ క్లే     | Tier 2. Material classes, క్లే as in బాల్ క్లే. The records too since the consistency pass (they wrote ఫైర్క్లే, స్టోన్వేర్ మట్టి, ఎర్తెన్వేర్ మట్టి).                                                             |
| red clay                                    | ఎర్ర మట్టి                        | As the recipe file (`page.leadGloss`).                                                                                                                                                     |
| plasticizer                                 | సుఘట్యత పెంచే పదార్థం               | Tier 3, from సుఘట్యత (2.3), since ప్లాస్టిక్ is the polymer. The chemistry file and the records too since the consistency pass (they wrote ప్లాస్టిసైజర్). Native check.                               |
| grog, molochite                             | గ్రాగ్; Molochite                 | గ్రాగ్ as `fields.grog`; Molochite is Imerys' trade name, in Latin letters.                                                                                                                   |
| kyanite, pyrophyllite                       | కైనైట్; పైరోఫిలైట్                     | Tier 2. As the records.                                                                                                                                                                    |
| refractory (a material)                     | రిఫ్రాక్టరీ పదార్థం                   | రిఫ్రాక్టరీ (2.2) with పదార్థం for the noun.                                                                                                                                                      |
| boiling water                               | మరుగుతున్న నీరు                  | Fit test BWIW, as the clay guide. Ice water is ఐస్ వాటర్, as 2.11's ice water test (the clay guide writes మంచు నీరు).                                                                          |
| pressure cooker, autoclave                  | ప్రెషర్ కుక్కర్; ఆటోక్లేవ్              | Fit test; ఆటోక్లేవ్ as the clay guide.                                                                                                                                                         |
| glaze-body bend test (GBBT)                 | గ్లేజ్-బాడీ వంపు పరీక్ష (GBBT)        | Fit test. GBBT, IWCT and BWIW kept. No source.                                                                                                                                             |
| fit result: passed, shivered                | పాస్ అయింది; షివరింగ్ వచ్చింది           | The finite past, so each stands alone under "ఫిట్ ఫలితం", with crazed క్రేజింగ్ వచ్చింది (2.11); as the clay guide's "పాస్ అయిన", "షివరింగ్ వచ్చిన".                                                         |
