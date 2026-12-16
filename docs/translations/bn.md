# বাংলা: style sheet and glossary

Written by the round-8 terminology pass (2026-10-21), with the owner's decisions of 2026-10-21 applied (see "The
owner's decisions and the native check" below), and brought up to date by the round-8 consistency pass after
translation and review (see "Terms settled in review (round 8)"). For translating Glazecalc into Bengali (`bn`), in standard written Bengali (প্রমিত
বাংলা) for potters in Bangladesh (region `BD`), the page Bengali is written for (`COUNTRY_OF`,
docs/south-asia-mena-plan.md); West Bengal and the other Bengali readers of India read the same page. Read
[README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every Bengali message and
guide follows this page: one Bengali word for one thing. Bangladesh fires by temperature by default, with Orton cones one
tap away (lib/regions), so the pages must read well with temperatures and Orton cones and say nothing about SK cones that
the English does not say. Bangladesh has region data in English (999, DGHS's 16263, DIFE), but no silica limit, food rule,
poison line or shop was found (scratch/round6/research/in-pk-bd.md in the main checkout). The raw material of this page
(extracted PDFs, Wikipedia counts, Google suggestions) is in scratch/round8/urbn-terms/ in the main checkout.

**What the sources could and could not give.** Bengali has more written about ceramics than Urdu, but little about studio
glazes. The Bengali Wikipedia's pottery article (মৃৎশিল্প (কারিগরি পেশা)) is a real Bengali text with the potters' words
(গ্লেজ, বিস্ক, ভাটা, ভাটি, পোড়ানো, কাদামাটি, কেওলিন, পোর্সেলিন, স্টোনওয়্যার, ক্রিস্টালাইন সিলিকা, সিলিকোসিস); its
article on ceramics (দগ্ধমৃত্তিকা) follows the Bangladesh HSC chemistry chapter "কাচ ও সিরামিক শিল্প" (গ্লেজিং, গ্লেজ
মিশ্রণ, চায়না ক্লে, ফেলস্পার); Banglapedia gives the industry's words (সাদা মাটি, পোড়ামাটির বাসনপত্র, চীনামাটির বাসন,
স্টোনওয়্যার, বোন চায়না). The chemistry is the Bangladesh school textbooks' (জারণ, বিজারণ, আপেক্ষিক গুরুত্ব, সান্দ্রতা,
মোল, আণবিক ভর), as the Bengali Wikipedia uses them and Google's suggestions show ("আপেক্ষিক গুরুত্ব কাকে বলে class
9"). The Bengali Wikipedia also has a full list of the GHS hazard statements in Bengali (not an official text). Dhaka
University's Department of Ceramic teaches in English ("Glaze Making and Decoration", "Firing and Kiln Management"), and
Bangladeshis search for glaze recipes in English ("ceramic glaze price in bangladesh"), so the studio words for glaze
chemistry, defects and kiln parts rest on the potters' English and on no Bengali source; those rows are marked **No
source**. The rows a native potter should check first are marked **Native check**: সেগার সূত্র (UMF), কেওলিন's
spelling, the defect loanwords, ধাতু নির্গমন (leaching), the GHS sentences (from Wikipedia, not a law), পানি against জল,
and how an electric kiln reads in a title. The kiln (চুল্লি), firing (পোড়ানো) and cone (শঙ্কু) are the owner's decisions.

Main sources, cited below by short name (all read 21 October 2026 unless said):

- **Wikipedia (bn)**: Bengali Wikipedia, read through its API (pages, first sentences, full-text hit counts and snippets):
  - মৃৎশিল্প (কারিগরি পেশা): "মৃৎশিল্পের প্রধান উপাদান কাদামাটি।", "অতঃপর তা ভাটার আগুনে উচ্চ তাপমাত্রায় (৬০০ - ১৬০০°সে)
    পোড়ানো হয়।", "ভাটিতে পোড়ানোর মাধ্যমে তৈরি করা হয়।", "যেকোনো গ্লেজ বিস্ক অবস্থায় প্রয়োগ করা যেতে পারে", "এরপরে
    গ্লেজটি গলতে থাকে এবং আস্তরণ সৃষ্টি করে।", "বিস্কুট (অথবা বিস্ক) বলতে সেই কাদামাটির তালকে বোঝানো হয় যা যথাযথ আকার
    দেয়ার পর প্রথমবারের মতো পোড়ানো হয়েছে", "চীনে সর্বপ্রথম আবিষ্কৃত হওয়ায় কখনো কখনো একে চীনামাটিও বলা হয়" (kaolin),
    "কাদামাটির একটি সাধারন খনিজ উপাদান হলো কেওলিনাইট", "পোর্সেলিন সাধারণত কেওলিনসমৃদ্ধ উপাদানকে ১,২০০ থেকে ১,৪০০ ডিগ্রি
    সেলসিয়াস …", "প্রস্তরপাত্র" (stoneware), "এঁটেলমাটি", "অত্যন্ত তাপ সহনীয় কাদামাটি" (fire clay), "লালচে রঙের বস্তুগুলোকে
    টেরাকোটা বলা হয়", "যারা মাটি দিয়ে বিভিন্ন জিনিসপত্র তৈরি করেন তাদেরকে কুম্ভকার", "দীর্ঘমেয়াদে ক্রিস্টালাইন সিলিকার
    সংস্পর্শে থাকার ফলে … সিলিকোসিস রোগের সৃষ্টি হওয়া। যথাযথ বায়ু পরিচালন এই ঝুঁকি কমাতে পারে".
  - চীনামাটি (the langlink of Porcelain): "চীনামাটি একধরনের কুমোরের মাটি।", "কাওলিন … বৃহৎ চুল্লী বা ভাটিতে", "উচ্চ
    তাপমাত্রায় পোড়ানোর ফলে", "এর উপরে চকচকে প্রলেপ ও রঙ প্রয়োগ করা সহজ".
  - ভাটা (the langlink of Kiln): "একটি ভাটা হল একটি তাপ নিরোধক চেম্বার, এক ধরনের ওভেন".
  - দগ্ধমৃত্তিকা (the langlink of Ceramic; its sources are Banglapedia and 10 Minute School's HSC page "কাচ ও সিরামিক
    শিল্প"): "দ্রব্য মসৃণ ও উজ্জ্বল করার জন্য গ্লেজিং করা হয়।", "সাধারণ গ্লেজ মিশ্রণ হল- সিলিকা, এলুমিনা এবং পর্যায়
    সারণির গ্রুপ-IIA এর ধাতুর অক্সাইড।", "উচ্চ তাপমাত্রায় NaCl ছিটিয়ে গ্লেজ করা যায়।", "ফেলস্পারের উপস্থিতিতে বিগলিত হয়ে
    মুলাইট গঠন করে।", "চায়না ক্লের পানি শুকিয়ে", "সিরামিক পণ্যের প্রধান কাঁচামাল হচ্ছে সাদা মাটি ও বালি।"
  - আপেক্ষিক গুরুত্ব (the langlink of Relative density; symbol SG): "আপেক্ষিক গুরুত্ব বলতে কোন বস্তুর ঘনত্ব এবং অন্য একটি
    প্রসঙ্গ বস্তুর ঘনত্বের অনুপাত", "দুটি ঘনত্বের অনুপাত হওয়ার কারণে আপেক্ষিক গুরুত্ব একটি এককহীন রাশি", unit "একক নেই".
  - জিএইচএস বিপত্তি-বিষয়ক বিবৃতি (the GHS hazard statements in Bengali; a Wikipedia list, not an official text): H272
    "আগুনের তীব্রতা বাড়াতে পারে: অক্সিডাইজার", H300 "গিলে ফেললে মৃত্যু হতে পারে", H301 "গিলে ফেললে বিষক্রিয়া হতে পারে",
    H302 "গিলে ফেললে ক্ষতিকর হতে পারে", H315 "ত্বকে জ্বালা সৃষ্টি করে", H317 "ত্বকে অ্যালার্জি প্রতিক্রিয়া ঘটাতে পারে",
    H319 "চোখে তীব্র জ্বালা সৃষ্টি করে", H332 "শ্বাসপ্রশ্বাসের মাধ্যমে গ্রহণ করলে ক্ষতিকর হতে পারে", H335 "শ্বাসতন্ত্রে জ্বালা
    সৃষ্টি করতে পারে", H350 "ক্যান্সার সৃষ্টি করতে পারে", H350i "শ্বাসপ্রশ্বাসের মাধ্যমে ক্যান্সার সৃষ্টি করতে পারে", H351
    "ক্যান্সার সৃষ্টি করার সন্দেহ রয়েছে", H360 "প্রজনন ক্ষমতা বা ভ্রূণের ক্ষতি করতে পারে", H360FD "প্রজনন ক্ষমতা ও ভ্রূণের
    ক্ষতি করতে পারে", H360D, H360F, H361fd "প্রজনন ক্ষমতা ও ভ্রূণের ক্ষতির সন্দেহ রয়েছে", H370 "অঙ্গপ্রত্যঙ্গে ক্ষতি
    করে", H372 "দীর্ঘমেয়াদি বা বারবার সংস্পর্শে অঙ্গপ্রত্যঙ্গে ক্ষতি করে", H373 "দীর্ঘমেয়াদি বা বারবার সংস্পর্শে
    অঙ্গপ্রত্যঙ্গে ক্ষতি করতে পারে", H400–H412; "বিপত্তি-বিষয়ক বিবৃতি". The GHS article: "সংকেত শব্দ", "বিপদ" (Danger),
    "সতর্কতা" (Warning), "প্রতীকচিহ্ন", "নিরাপত্তা তথ্যপত্র".
  - Titles: জারণ-বিজারণ, সান্দ্রতা, মোল (একক), সীসা, সীসা বিষক্রিয়া, ফেল্ডস্পার, সাদামাটি (Kaolinite), মৃৎপাত্র
    (Earthenware), অ্যালুমিনিয়াম অক্সাইড, সিলিকন ডাই অক্সাইড, বোরাক্স, রুটাইল, জিরকন, জিঙ্ক অক্সাইড, ক্যালসিয়াম কার্বনেট,
    টেরাকোটা, বারিমান-যন্ত্র (Hydrometer), কাঠের ছাই, এন৯৫ মাস্ক, কৃত্রিম শ্বাসযন্ত্র (ventilator).
  - Full-text snippets: "একটি চুল্লিতে পোড়ানো হতো। এরপর এটি দ্বিতীয়বার একটি রিডাকশন কিলন বা বিজারণ চুল্লিতে পোড়ানো
    হতো", "একটি বিশেষায়িত চুল্লি বা কিলন(Kiln)-এ ১৪০০ ডিগ্রি সেলসিয়াসে", "কিলন বা ভাটা", "ধাতুশিল্পে বিগলক ( flux )
    হিসাবে", "এন৯৫ মাস্ক বা এন৯৫ রেসপিরেটর", "টাইট-ফিটিং রেসপিরেটর … শ্বাসযন্ত্রের সুরক্ষা ব্যবস্থার ক্ষেত্রে ফিট
    টেস্ট", "বায়ুচলাচল আছে এমন স্থানে কাজ করা উচিত", "গ্লেজ করা মাটির পাত্র থেকে ফলের রস পানকারীদের ক্ষেত্রে ৩৩০ μg/dL"
    (lead poisoning), "নেত্রকোণা জেলা থেকে সাদা কাদামাটি এবং সিলেট জেলা থেকে বল ক্লে" (the state insulator and
    sanitaryware factory), "চায়না ক্লে, বল ক্লে, কোয়ার্টজ" (land-port import lists), "আন্ডারগ্লেজ", "স্বচ্ছ গ্লেজযুক্ত".
    Counts: গ্লেজ 42, চকচকে প্রলেপ 5, ফ্রিট 10, ফ্লাক্স 173 (magnetic and electric flux), বিগলক 3, কেওলিন 4, কাওলিন 9,
    ফেল্ডস্পার 48, চুল্লি 289 (mostly nuclear reactors), চুল্লিতে পোড়ানো 3 (pottery), ভাটিতে পোড়ানো 2, কিলন 16 (mostly
    the town Kollam), বিস্ক 8, স্টোনওয়্যার 3, পোর্সেলিন 37, পোরসেলিন 54, সিলিকোসিস 14, রেসপিরেটর 15, বায়ুচলাচল 118,
    আপেক্ষিক গুরুত্ব 79, আপেক্ষিক ঘনত্ব 9, জারণ 390, বিজারণ 122, তাপীয় প্রসারণ 25, সান্দ্রতা 182, আণবিক ভর 562,
    জোয়ার-ভাটা 127, পারমাণবিক চুল্লি 90, বৈদ্যুতিক চুল্লি 6 (a crematorium among them).
  - Not used: মৃৎশিল্প (শিল্পকলা), machine-translated ("হাড় চীন" for bone china, "সিরামিক গ্লিজ", "মৃত্তিকা শরীর").
- **Banglapedia**: [সিরামিক শিল্প](http://bn.banglapedia.org/index.php?title=%E0%A6%B8%E0%A6%BF%E0%A6%B0%E0%A6%BE%E0%A6%AE%E0%A6%BF%E0%A6%95_%E0%A6%B6%E0%A6%BF%E0%A6%B2%E0%A7%8D%E0%A6%AA):
  "সিরামিক পণ্যের প্রধান কাঁচামাল হচ্ছে সাদা মাটি ও বালি", "পোড়ামাটির বাসনপত্র", "চীনামাটির বাসন", "কোম্পানি এগুলির নাম
  দিয়েছে স্টোনওয়্যার।", "বিশ্বখ্যাত বোন চায়না", "শাইনপুকুর সিরামিক ইন্ডাস্ট্রিজ", "মুন্নু সিরামিক ইন্ডাস্ট্রিজ", "ময়মনসিংহের
  বিজয়পুর এলাকায়"; Bengali digits ("১৯৫৮"). English Banglapedia, [Pottery](https://en.banglapedia.org/index.php/Pottery):
  "Both the term kumar and pal denote people who are potters by profession".
- **DU Ceramic**: University of Dhaka, Department of Ceramic ([du.ac.bd/undergrad/DCER](https://www.du.ac.bd/undergrad/DCER)),
  its BFA curriculum 2023 ([PDF](https://ssl.du.ac.bd/storage/private/fontView/images/syllabus/1770620538BFACurriculum2023_July2024finalfinalfinal-29June2025.pdf),
  its text extracted): in English, "Glaze Making and Decoration", "Firing and Kiln Management", "From Clay to Kiln",
  "oxide colour". Google suggests "মৃৎশিল্প বিভাগ ঢাকা বিশ্ববিদ্যালয়" for the department's Bengali name.
- **MS (IN)**: [Microsoft Bangla (India) style guide](https://aka.ms/bangla-india-styleguide) (its text extracted):
  Period: "A punctuation mark (৷) indicating a full stop, placed at the end of declarative sentences … There is no space
  between the last letter and the period. Use one space between the period and the first letter of the next sentence";
  "Please use curly double quotation marks"; the guide types the danda both as U+0964 (32 times) and as the look-alike
  U+09F7 BENGALI CURRENCY NUMERATOR FOUR (34 times).
- **MS (BD)**: the older [Microsoft Bangla (Bangladesh) style guide](https://download.microsoft.com/download/4/5/b/45b699fe-91a3-4405-ab3e-fdae2d196b32/ben-bgd-styleguide.pdf)
  (its English text could not be extracted; the Bengali examples read): sentences end in "।"; "অনুষ্ঠান ১০ ২০ মিনিটে শুরু
  হবে" with Bengali digits. Microsoft's current list has no Bangladesh guide.
- **Mozilla**: [Mozilla bn-BD style guide](https://wiki.mozilla.org/L10n:Teams:bn-BD/StyleGuide): the danda ("the
  downstroke দাড়ি dari (|), the Bengali equivalent of a full stop"); "Numbers should not be translated" but its examples
  are Bengali ("২৭/১২/২০১৬", "১২ জুন, ২০১৬"); "10,00,000"; users addressed as "আপনি"; "The language should not be too much
  formal and bookish"; where a Bengali word would sound unusual, "keep the English word (in Bangla script)"; short unit
  forms ("km") unchanged.
- **Google**: [২-ধাপে যাচাইকরণ](https://support.google.com/accounts/answer/185839?hl=bn): "২-ধাপে যাচাইকরণ" (also
  "দুই-ধাপে যাচাইকরণ"), "পাসকী", "ব্যাক-আপ কোড", "যাচাইকরণ কোড", "নিরাপত্তা কী", "সাইন-ইন", "Google অ্যাকাউন্ট",
  "পাসওয়ার্ড", "বিশ্বস্ত ডিভাইস", "QR কোড"; sentences end in "।"; Bengali digits in the body ("৬-ডিজিটের কোড", "৭ দিন"),
  0 to 9 in the navigation; আপনি with "করুন".
- **Prothom Alo** and **DGHS**: [prothomalo.com](https://www.prothomalo.com/) ("১ ঘণ্টা আগে", "১৪ অক্টোবর"; sentences end in
  "।") and [dghs.gov.bd](https://dghs.gov.bd/) ("৪৯৫টি উপজেলা", "(২০/১০/২০২৬)", "২১ অক্টোবর, ২০২৬ এ ১৩:৫৫:৫৭"; "…
  হালনাগাদ করা হয়।"): Bangladesh writes Bengali digits and the danda, and the 24-hour clock on a government page.
- **Google suggest**: suggestqueries.google.com, hl=bn, gl=BD (21 October 2026): "সিরামিক গ্লেজ" → "ceramic glaze price
  in bangladesh", "ceramic glaze recipes cone 6"; "গ্লেজ" → "গ্লেজ কি", "গ্লেজিং পাউডার"; "কিলন" → kiln drying and a TV
  brand ("কিলন ড্রাইং কি", "কিলন স্মার্ট টিভি"); "চুল্লি" → "চুল্লি মানে কি"; "বৈদ্যুতিক চুল্লি" → "বৈদ্যুতিক আর্ক চুল্লি";
  "ফায়ারিং" → gunfire ("ফায়ারিং রেঞ্জ", "ফায়ারিং স্কোয়াড কি"); "কোন আইসক্রিম" (an ice-cream cone); "শঙ্কু" → geometry
  ("শঙ্কুর আয়তন"); "রেসিপি" → cooking; "আপেক্ষিক গুরুত্ব" → "আপেক্ষিক গুরুত্ব কাকে বলে class 9", "আপেক্ষিক গুরুত্বের একক
  কি"; "চীনামাটি" → "চীনামাটির পাত্র", "চীনামাটির বাসন".
- **Region research**: `scratch/round6/research/in-pk-bd.md` (19 October 2026; quoted, not re-read): the national portal's
  "৯৯৯ জরুরি সেবা", DGHS's "২৪ ঘন্টা স্বাস্থ্য সেবা পেতে কল করুন - ১৬২৬৩", DIFE's "কলকারখানা ও প্রতিষ্ঠান পরিদর্শন
  অধিদপ্তর"; no BSTI rule for ceramic ware or masks.
- **CLDR**: Node 24.21 (ICU 78.3, CLDR 48) for `bn`, `bn-BD` and `bn-IN`: plural categories `one`, `other`, with `one`
  for 0 and 1 (and fractions below 1: 1.5 is `other`); Bengali digits by default, Indian grouping ("১২,৩৪,৫৬৭.৫"), "৫%",
  "১৪ অক্টোবর, ২০২৬", "২০:৩০"; unit patterns "০ ঘণ্টা", "১ ঘণ্টা", "২ ঘণ্টা", "৫ গ্রাম" (the noun does not change); month
  names জানুয়ারি … ডিসেম্বর.

Not reached: the Bangladesh Labour Act 2006 and Labour Rules 2015 in Bengali (bdlaws.minlaw.gov.bd refused the connection;
the archive is not reachable from here); the NCTB and BTEB textbooks as text (BTEB's glass and ceramic diploma books, e.g.
"Body and Glaze Preparing, Glazing", are listed on book sites but not online as text; NCTB's PDFs use legacy fonts); 10
Minute School's HSC page (403); Bangla Academy's dictionaries and its scientific term lists (পরিভাষা); any Bengali page of
the Bangladesh Institute of Glass and Ceramics (bigc.polytech.gov.bd) beyond its name; Visva-Bharati's and Rabindra
Bharati's ceramics pages in Bengali; BSTI's Bengali standards; any Bengali kiln manual or pottery shop.

## The owner's decisions and the native check

The owner decided the tiers, the kiln, firing and cone words, the digits and the sentence end on 2026-10-21
(scratch/round8/plan.md, "urbn-terms", in the main checkout); they are settled and not asked again. The rest are
recommendations this sheet could not settle from sources, used below until a native potter answers; their rows are
marked **Native check**, and a translator lists each sentence that uses one in the flags for the reviewer.

- **The tiers (decided: the Hindi model):** as the owner chose for Hindi, (1) craft words the studio potters say in
  English are loanwords in Bengali script (গ্লেজ, ফ্রিট, বিস্ক, স্লিপ: the Bengali Wikipedia writes them so, and Mozilla
  asks for the English word in Bangla script where a Bengali one would sound unusual); (2) materials are the name on the
  bag (ফেল্ডস্পার, চায়না ক্লে, বল ক্লে); (3) chemistry is the Bangladesh textbooks' (জারণ, আপেক্ষিক গুরুত্ব, সান্দ্রতা);
  (4) safety and law in plain Bengali. **Three exceptions**, where Bengali sources use a Bengali word and the loanword
  collides: the kiln is **চুল্লি** (not কিলন, which Google reads as kiln drying and a TV brand), firing is **পোড়ানো**
  (never ফায়ারিং, which is gunfire), and the cone is **শঙ্কু** (not কোন, which is the everyday "which").
- **Kiln (decided):** **চুল্লি**, with "(কিলন)" once, at its first use in each message group or guide, never in a button
  or a short label: the Bengali Wikipedia writes "চুল্লিতে পোড়ানো" for
  pottery and "রিডাকশন কিলন বা বিজারণ চুল্লি", "চুল্লি বা কিলন(Kiln)". Its own Kiln article is titled **ভাটা**, and the
  pottery article writes ভাটা and ভাটি; but ভাটা is also the ebb tide and the brick kiln (ইটের ভাটা), and ভাটি the lowlands,
  so they are kept for a brick kiln or a village kiln. চুল্লি alone is also a reactor (পারমাণবিক চুল্লি) and, as
  "বৈদ্যুতিক চুল্লি", an electric crematorium: so an electric kiln is **বৈদ্যুতিক চুল্লি (কিলন)** at its first use, the
  bracket telling it apart, and **বৈদ্যুতিক চুল্লি** once a pottery context is set. A native potter may still say how a
  title reads best (**Native check** on titles only).
- **Firing (decided):** **পোড়ানো**, never ফায়ারিং (gunfire).
- **Cone (decided):** **শঙ্কু** (the Bengali word for a cone; Google: "শঙ্কুর আয়তন"), with Orton and the number: "Orton
  শঙ্কু 6", and at its first use in each message group or guide "শঙ্কু (Orton cone)", the English in Latin letters so the
  reader knows the thing the shops sell. Hindi wrote कोन (शंकु), but Bengali কোন is the interrogative "which" (and কোণ an
  angle); potters say "কোন", and an ice-cream cone is "কোন আইসক্রিম".
- **Recipe:** **রেসিপি**, as Hindi रेसिपी and as Bangladesh writes a cooking recipe (Google suggest); a glaze mixture in the
  chemistry sense is "গ্লেজ মিশ্রণ" (Wikipedia) only where the English says mixture.
- **Specific gravity:** **আপেক্ষিক গুরুত্ব**, the school word (class 9; Wikipedia: unitless, symbol SG), never ঘনত্ব
  (density).
- **Water:** **পানি**, as Bangladesh writes it (the Wikipedia ceramics article: "চায়না ক্লের পানি শুকিয়ে"); West Bengal
  writes জল and reads পানি. Recommended; **Native check**.
- **Digits (decided):** the translation files write 0 to 9 only (the numbers check reads them, and checkDigits refuses
  Bengali digits in them). The app shows Bengali digits, as Prothom Alo, DGHS, Banglapedia, Google's Bengali help and
  CLDR do: it formats numbers for Bangladesh and India in them (lib/regions `DIGITS`: bn usual and native `beng`), and on
  a Bengali page it also writes the figures of the messages and guides in them when it shows them (`textDigits` in
  lib/regions/languages.js; client/app/shared/text-digits.ts), so a page never mixes 0 to 9 with Bengali digits. Where the
  reader chose 0 to 9 in Settings (Digits, or a number format written in 0 to 9), every figure stays 0 to 9. Formulas
  and codes with Latin letters in them (Al2O3, H361fd, FFP2, 84/500/EEC), the number of a name or a standard written
  straight after its Latin word (Ferro 3134, ISO 6486, (EC) No 1272/2008), web addresses, email addresses and what the
  reader typed keep 0 to 9. So the translation writes "Orton শঙ্কু 6" (shown "Orton শঙ্কু ৬") and "Ferro 3134" (shown as
  it is).
- **Sentence end (decided):** the danda **।** (U+0964), never the Latin "." and never U+09F7 (৷), its look-alike: unlike
  Hindi, where the owner chose ".", every Bengali source read ends sentences with the danda: Microsoft (both guides),
  Mozilla, Google's Bengali help, Prothom Alo and the government's pages. The translations check
  (scripts/i18n-check.mjs, checkBengali) refuses U+09F7 anywhere and a Latin "." that ends a Bengali sentence.
- **Poison line:** none in Bangladesh (region research): the text names 999 and DGHS's 16263 as health advice.

## Terms settled in review (round 8)

The translators and reviewers of round 8 (2026-10-21) and the consistency pass after them settled these; every bn file
uses them, and the glossary below has their rows.

- **Guide titles**, the same in each guide's front matter, in links to it, in `titles.*`, in the guides list
  (guides/bn.json) and in recipe's `hazards.safety`: home-safety **আপনার পরিবারকে বিষ খাওয়াবেন না**; safe-mixing
  **নিরাপদে মেশানো ও বায়ুচলাচল**; making-a-glaze **কীভাবে গ্লেজ তৈরি করবেন**; glazing-basics **মূল নীতি থেকে গ্লেজ
  করা**; firing **একটি সাধারণ চুল্লি পোড়ানো**. A link's text is the title, never a made-up one ("পোড়ানোর গাইড").
- **Source** (of information) **উৎস**, never সূত্র, which is a formula (সেগার সূত্র).
- **Kiln** **চুল্লি**, with "(কিলন)" once per guide or message group (not again for "বৈদ্যুতিক চুল্লি" once it is
  there); **firing** **পোড়ানো**; **cone** **শঙ্কু**, with "(Orton cone)" once per guide or message group.
- **Kiln sitter**: **কিলন সিটার** for the device in general (the English "kiln sitter", lower case), and
  "সিটার" after it; the brand **Kiln-Sitter** only where the English names Dawson's device or quotes a maker who does
  ("Dawson Kiln-Sitter", "Kiln-Sitter-এর শঙ্কু", the manual's title). কিলন সিটার is the device's name, so it does not
  break the kiln rule (চুল্লি with "(কিলন)" once).
- **Guide, firing and guard cones** **গাইড শঙ্কু**, **পোড়ানোর শঙ্কু**, **গার্ড শঙ্কু**; self-supporting cone
  **সেল্ফ-সাপোর্টিং শঙ্কু** (never স্বয়ংসমর্থ); witness cone **সাক্ষী শঙ্কু**.
- **Switch settings** **বন্ধ / নিম্ন / মাঝারি / উচ্চ** (Off, Low, Medium, High); "switch settings" **সুইচের সেটিং**.
- **Ramp** **তাপ বাড়ানো** for now (bn.json `firingFields.ramp` and the guides), with "{{en: ramp}}" at the guide's
  first use. র‍্যাম্প is written র, ZWJ, ্, য (ra with ya-phala), and the translations check accepts that ZWJ (and no
  other) since round 8's go-live; তাপ বাড়ানো stays, as the reviews settled it.
- **Liner** **লাইনার গ্লেজ**; **triaxial / biaxial** **ট্রাইঅ্যাক্সিয়াল / বাইঅ্যাক্সিয়াল** (blend: ট্রাইঅ্যাক্সিয়াল
  ব্লেন্ড; never ত্রিমুখী).
- **Pint weight** **পিন্ট ওজন**; **pint** **পিন্ট** (never পাইন্ট).
- **Potter** **মৃৎশিল্পী** or **কুম্ভকার**, never কুমোর or কুমার.
- **Iron** **লোহা** for the element in prose ("4% লোহাসহ"); the materials keep their bag names (লাল আয়রন
  অক্সাইড).
- **Colorant**: two words, by what the English means. **রঞ্জক উপাদান** for colorants in general, oxides and stains
  alike: the app's "Colorants and additives" (রঞ্জক উপাদান ও সংযোজন), the library's category, and the guides'
  general uses. **রং দেওয়ার অক্সাইড** only where the English means an oxide: glazing-basics' definition ("a metal oxide
  or carbonate that colors a glaze"), "coloring oxides", and a record that calls one oxide "a colorant". A pigment is
  **রঞ্জক** ("লাল আয়রন অক্সাইড রঞ্জক").
- **Decline** (a change an app asks for) **প্রত্যাখ্যান করুন**; **data controller** **ডেটা নিয়ন্ত্রক**; **hard water**
  **খর পানি**.
- **Button names** in a guide or a help text are the labels exactly as recipe/bn.json and bn.json give them, in bold
  or in quotation marks: **তুলনা করুন**, **পরিমাণ প্রস্তাব করুন ও তুলনা করুন**, **আধুনিক উপাদান চেষ্টা করুন ও তুলনা
  করুন**, **আমার যা আছে তার সঙ্গে মেলান**, **সীসা বদলান**, **ব্যাচের মাপে আনুন**, **প্রিন্ট করুন**, **কপি হিসেবে
  সংরক্ষণ করুন**.
- **Japanese names** (grades, standards, makers, cone names): Hepburn romanization with the kanji in brackets at the
  first use, as the English writes the kanji: "tokutō (特等)", "Fukushima chōseki (福島長石; …)", "Yuko Trading (Yūkō
  Shōji, 有恒商事)", "Kyōto zēgeru, 京都ゼーゲル".
- **GHS without a "may" the English lacks**: H302 **গিলে ফেললে ক্ষতিকর**, H332 **শ্বাসের সঙ্গে গ্রহণ করলে ক্ষতিকর**,
  H301 **গিলে ফেললে বিষাক্ত**; "হতে পারে" only where the English says may ("may be harmful if swallowed").
- **Nuisance dust** **বিরক্তিকর ধুলা** (records), kept: no better Bengali term was found; the occupational-health
  sense (dust with no specific toxicity, still to be kept out of the lungs) is plain from its sentence. **Native
  check**.

## Terms added in round 14 (2026-11-04)

Chosen by the round-14 translator for the famous-glazes pages, the Stull chart, the dry-SG estimate and the new
materials' notes; none was found in a Bengali ceramics source, so each is **No source** and a **Native check**.

- **Stull chart** **Stull চার্ট** (already in recipe/bn.json and guides/bn.json since round 13); its regions as there
  (অগলিত, ম্যাট, আধা-ম্যাট, উজ্জ্বল, কম পোড়া, ক্রেজিং হওয়া). Limits (the section title) **সীমা**.
- **Cristobalite inversion** **ক্রিস্টোবালাইট রূপান্তর**, beside the sheet's কোয়ার্টজ রূপান্তর.
- **Dry SG** (of a glaze's dry powder) **শুকনো আপেক্ষিক গুরুত্ব**; the app's field stays "শুকনো উপাদানের আপেক্ষিক
  গুরুত্ব" (recipe/bn.json `slurry.drySg`).
- **Synthetic ash** **কৃত্রিম ছাই** ("… ছাইয়ের একটি কৃত্রিম বিকল্প" for "a synthetic stand-in for …"); **wood ash**
  কাঠের ছাই (the sheet's row). Japanese ash names in Hepburn with the kanji, as the sheet's Japanese-names rule says:
  **tsuchibai (土灰)**, **warabai (藁灰)**, **isu ছাই (柞灰)** (the English's "isu ash"), **gōsei tsuchibai (合成土灰)**,
  **gōsei warabai (合成藁灰)**, **Masuda chōseki (益田長石)**. Rice-straw ash **ধানের খড়ের ছাই** (খড়, straw: the
  everyday word).
- **Porcelain stone (瓷石)** **পোর্সেলিন পাথর (瓷石)**, as the records already write "Amakusa পাথর"; **紫金土** kept with
  the English's gloss, **লোহাসমৃদ্ধ একটি স্থানীয় কাদামাটি (紫金土)**; Chinese place names in Latin letters as the English
  writes them (Jingdezhen, San Bao, Longquan, Dayao, Gaojitou).
- **Colemanite** **কোলম্যানাইট** (the sheet's row; records since round 8). A specification's "Rev." **সংশোধনী** (the
  check refuses the Latin "." after it).
- **Caustic** (wet ash) **ক্ষয়কারী**, as records/bn.json `water-soluble-caustic-veze6m` writes it.
- **Famous glazes** **বিখ্যাত গ্লেজ**; traditional recipe **প্রচলিত রেসিপি**; historic analysis **ঐতিহাসিক বিশ্লেষণ**;
  a version (of a glaze) **রূপ**; lead-free version **সীসামুক্ত রূপ**; native name **স্থানীয় নাম**. The famous pages'
  link "Firing a kiln" is written as the firing guide's title, **একটি সাধারণ চুল্লি পোড়ানো**.
- **Teaching glaze calculation** **গ্লেজের হিসাব শেখানো**; worksheet **ওয়ার্কশিট**; session **সেশন**.
- Atmospheres: neutral **নিরপেক্ষ**; wood, salt, soda firing **কাঠে পোড়ানো**, **লবণে পোড়ানো**, **সোডায় পোড়ানো**.

## 1. Style sheet

### Register

**আপনি**, polite and plain, everywhere, with its verb forms (করুন, দেখুন, বেছে নিন), as Google and Mozilla write; never
তুমি or তুই. Standard colloquial Bengali (চলিত ভাষা), never the old literary সাধু ভাষা (Mozilla: not "too much formal and
bookish": করিয়া, হইবে are out). Plain words over Sanskrit coinages where both are known (বেছে নিন over নির্বাচন করুন is
optional: both are used in software; keep one per screen).

- **Buttons:** the -উন imperative, short: **সংরক্ষণ করুন**, **প্রিন্ট করুন**, **তুলনা করুন**, **সরান**, **বাতিল করুন**,
  **উপাদান যোগ করুন**.
- **Errors:** a plain statement in the passive: "রেসিপি সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।", "ফাইলটি পড়া যায়নি।"
- **Notices:** "সংরক্ষিত হয়েছে।", "এটি আর ফেরানো যাবে না।"
- **Guide sentences:** the imperative and plain statements: "গ্লেজটি 80 মেশ চালনি দিয়ে দুবার ছেঁকে নিন।", "শুকনো উপাদান
  ওজন করার সময় রেসপিরেটর পরুন।", "খুব পুরু গ্লেজ পোড়ানোর সময় গড়িয়ে পড়ে।"
- **Should, must, may:** "must" → **অবশ্যই … করতে হবে**, **-তে হবে** ("পরীক্ষা করাতে হবে"); a legal duty →
  **বাধ্যতামূলক**. "must not" → **করবেন না** in an instruction, **নিষিদ্ধ** only in a legal text. "should" → **উচিত**
  ("মাস্ক পরা উচিত"); "should not" → **উচিত নয়**. "may" (a hazard, a hedge) → **পারে** ("ক্যান্সার সৃষ্টি করতে পারে",
  "এতে কিছু সূক্ষ্ম কোয়ার্টজ থাকতে পারে"); "may" (permission) → **পারেন**. Never হবে for "should", never উচিত for "must".
  "must be tested" → **পরীক্ষা করাতে হবে** (done, not passed). "some" → **কিছু**, never **একটু**. "never" → **কখনো না**
  only where the English says never; no সবসময়, অবশ্যই or একদম the English lacks.

### Buttons, menus, headings, labels and tabs

- **Buttons and menu commands:** "সংরক্ষণ করুন", "প্রিন্ট করুন", "মুছুন", "বাতিল করুন", "কপি হিসেবে সংরক্ষণ করুন".
- **Headings, tabs, page titles:** a noun phrase: "রেসিপি", "সেটিংস", "পোড়ানোর রেকর্ড", "শঙ্কু ও তাপকার্য". A heading that
  names an activity is the verbal noun: "Mixing the glaze" → "গ্লেজ মেশানো". A question stays one: "গ্লেজ গড়িয়ে পড়ে
  কেন?"
- **Field labels:** a noun; the colon where the English has one, no space before it: "উপাদানের নাম:".
- **Confirmations:** "Saved: {name}" → "সংরক্ষিত: {name}"; "Removed" → "সরানো হয়েছে".
- **Progress:** "Saving…" → "সংরক্ষণ করা হচ্ছে…".

### Capitalisation

Bengali has no capitals. Latin words inside Bengali text keep the English's case where they are names, codes, units or
formulas (Orton, SK, UMF, LOI, Ferro 3134, N95, SiO₂). An English loanword is written in Bengali script (গ্লেজ, ফ্রিট),
never in Latin letters, unless it is a trade name, a brand, a code or a unit.

### Script and spelling

- **Bengali script as Bangla Academy's standard spelling (প্রমিত বাংলা বানান) writes it:** loanwords take ই-কার (ি), not
  ঈ-কার (ী) (সিলিকা, রেসিপি, পোর্সেলিন, ডিভাইস), and ন, not ণ (কেওলিন); অ্যা (য-ফলা with আ-কার) for the English open a
  (অ্যালুমিনা, অ্যাকাউন্ট, সোডা অ্যাশ); ৎ (খণ্ড ত) where the standard writes it (মৃৎশিল্প). Bengali words of Sanskrit
  origin keep their spelling (চীন, শ্রেণি, ঘণ্টা).
- **Conjuncts and joiners:** type conjuncts with the hasant (্); the য-ফলা after র (র‍্য, as in র‍্যাম্প, র‍্যাব) is
  standard spelling with a ZWJ (U+200D) between র and the hasant (U+09B0 U+200D U+09CD U+09AF), which the translations
  check accepts (checkJoiners); a ZWJ anywhere else, and any ZWNJ, it refuses. Ramp stays তাপ বাড়ানো. No other control characters (no U+200E, U+200F, U+2066–U+2069, U+2060).
- **Danda:** U+0964 (।), never U+09F7 (৷), which looks the same but is a currency numerator (MS's own guide mixes them),
  and never "|" (U+007C, Mozilla's picture of it). The translations check refuses U+09F7.
- **Composed forms (NFC):** text as Unicode's composed form writes it: ো and ৌ as one character each (U+09CB, U+09CC), not
  ে with া or ৗ typed apart; and ড়, ঢ়, য় as two characters each (ড, ঢ, য with the nukta ়, U+09BC), since NFC never
  writes them as the single characters U+09DC, U+09DD and U+09DF. The check refuses text that NFC would change.
- **Latin runs** (units, formulas, trade names, codes) stay exactly as the English writes them; a figure and its unit
  together: "1222 °C", "10 g". The app's fonts are the system's (Nirmala UI, Kohinoor Bangla, Noto Sans Bengali).
- **Bangladesh's words where Bangladesh and West Bengal differ:** such pairs are few in this app's text; the one that
  matters is water, **পানি** (not জল). Otherwise both read the same standard text.

### Punctuation

The danda **।** at the end of every sentence (no space before it, one after); the comma, semicolon, colon, question mark
and exclamation mark as in English. Quotation marks “…” (MS: curly double quotation marks; they need no escaping in
JSON); single ‘…’ inside them. Parentheses as in English. Ranges between figures with the en dash and no spaces (10–60%,
cone 06–04). The ellipsis "…" only where the English has one. Never "।" inside a number, and never a danda after a URL or
an email address without a space. The translations check refuses a Latin "." that ends a sentence with Bengali words in
it (after a word, a figure, a unit or a closing quotation mark or bracket), but not the point in a figure (1.5), a web
address or a numbered list's "1.".

### Numbers in the translation files

- **The digits 0 to 9 only**, never Bengali digits (০১২৩৪৫৬৭৮৯), in every message and guide: the numbers check reads 0 to
  9 (checkDigits refuses the others), and the app shows them in Bengali digits itself, the formatted numbers and the
  figures of the text alike, unless the reader chose 0 to 9 (see "The owner's decisions"). A figure that must stay 0 to
  9 (a code, a trade name's number) stays so when it touches a Latin letter or follows a Latin word: keep it so, as the
  English writes it.
- **Decimal point and thousands comma** as the English writes them: 1.5; 0.025; 12,500; four-digit temperatures ungrouped
  (1222 °C). Never লাখ or কোটি for a figure: the app groups the Indian way (১২,৩৪,৫৬৭.৫) when it formats.
- **Percent:** "5%", no space.
- **Units:** the English's symbols in Latin letters (g, kg, mg, mL, L, mm, cm, °C, °F, °Bé, mg/m³); never গ্রাম or সে.
  (°সে) spelled out where the English has a symbol (Mozilla: short forms unchanged). Inches and feet are **ইঞ্চি** and
  **ফুট**, with the metric figure in brackets as the English gives it.
- **A number the English writes as a word** stays a word ("two coats" → "দুটি স্তর"); a digit stays a digit ("3 coats" → "3টি
  স্তর"). The classifier টি/টা joins the figure: "3টি", "{count}টি" where a count is followed by a noun that needs it.
- **Dates:** "14 অক্টোবর 2026" (CLDR writes "১৪ অক্টোবর, ২০২৬"; the files write 0 to 9). Month names CLDR's: জানুয়ারি,
  ফেব্রুয়ারি, মার্চ, এপ্রিল, মে, জুন, জুলাই, আগস্ট, সেপ্টেম্বর, অক্টোবর, নভেম্বর, ডিসেম্বর. Never a Bengali calendar year
  (১৪৩৩) or a Hijri date.
- **Clock times:** the 24-hour clock, "20:00" (DGHS writes "১৩:৫৫:৫৭"); never সকাল, দুপুর, বিকাল or রাত with a 12-hour
  figure ("রাত 8টা"), which the check would read as 8.
- **No figures the English lacks.**

### Plural forms

CLDR gives Bengali `one` and `other`, and `one` covers 0 and 1 (and fractions below 1), so the `one` form must read right
for 0 too. A Bengali noun after a number does not change ("১ ঘণ্টা", "৫ ঘণ্টা"), so both forms are usually the same:
`{count, plural, one {# উপাদান} other {# উপাদান}}`. Write the classifier where Bengali needs one: "#টি রেসিপি". Where the
English has `=0`, keep it; a `one` form that would read wrong for 0 ("1টি …") is avoided by writing the noun only ("#টি
রেসিপি", which reads "0টি রেসিপি" correctly).

| Counted thing | one / other |
| ------------- | ----------- |
| materials     | #টি উপাদান  |
| recipes       | #টি রেসিপি  |
| firings       | #বার পোড়ানো |
| coats         | #টি স্তর     |
| tiles         | #টি টাইল    |
| pieces        | #টি পাত্র    |
| cones         | #টি শঙ্কু     |
| minutes       | # মিনিট     |
| hours         | # ঘণ্টা      |
| days          | # দিন       |
| characters    | #টি অক্ষর    |
| codes         | #টি কোড     |
| devices       | #টি ডিভাইস  |
| passkeys      | #টি পাসকী   |

### Placeholders and names

- **{region}** is the country's Bengali name from the browser ("বাংলাদেশ", "জার্মানি", "যুক্তরাষ্ট্র"). Case endings
  attach in Bengali (-এ, -এর, -কে), and a placeholder cannot take them: write a noun before it or a separate postposition
  ("{region} দেশে", "{region}-এর" only with a hyphen, as Google writes "4-এর মধ্যে 1"). Prefer "{region} অঞ্চলে" where it
  reads.
- **{name}**: put the noun before it: "রেসিপি {name} সংরক্ষিত হয়েছে", "উপাদান {name}". Never an ending glued to the name.
- **{count}**: as Plural forms says. **{library}**: "{library} লাইব্রেরি".
- **Tags** stay around the words that mean the same.

### Cones

The pyrometric cone is **শঙ্কু**, the owner's choice (titles and the first use in a guide: "পাইরোমেট্রিক শঙ্কু"; and at
the first use in each message group or guide "শঙ্কু (Orton cone)", the English in Latin letters in brackets, once, never
in a button or a short label); Orton cones are "Orton" wherever the English says Orton: **Orton শঙ্কু 6**. SK cones "SK" with the number as printed, only where the English has
them. **Seger** (সেগার) only where the English says Seger: the firing guide's older cones (**সেগার শঙ্কু**) and **সেগার
সূত্র** (the UMF), which never names a cone. Never an SK number for an Orton number or the reverse. "one number hotter" →
**এক নম্বর বেশি গরম**, "one number cooler" → **এক নম্বর কম গরম**, never উঁচু or নিচু. "cone 06" keeps its zero.

### The unity formula

**সেগার সূত্র (UMF)**: "সেগার সূত্র (Seger, UMF)" once in a text, then "সেগার সূত্র"; UMF stays Latin. সূত্র as the
textbooks' word for a formula; "রাসায়নিক সংকেত" is the textbooks' chemical formula (Wikipedia: 312 hits) and is used for
"formula" in the chemistry sense. The app's "Unity formula" and "Unity" become "সেগার সূত্র" and "সেগার"; "unity" as the
scaling is **এককে আনা** ("ফ্লাক্সগুলোর যোগফল এক"). The three columns are **ফ্লাক্স** (RO and R₂O), **স্টেবিলাইজার**
(R₂O₃) and **গ্লাস ফর্মার** (RO₂), with the chemistry words in brackets once: ক্ষারীয় অক্সাইড, উভধর্মী অক্সাইড, অম্লীয়
অক্সাইড (the textbooks' ক্ষারীয়, অম্লীয়, উভধর্মী). No source for the ceramics use: **Native check**.

### Gender-neutral wording

Bengali verbs and pronouns do not mark gender (সে, তিনি, আপনি), so the reader's gender never needs a guess. Keep it so:
no gendered nouns for the user or the potter where the English has none (কুমার is also a man's word: write **কুম্ভকার**
or **মৃৎশিল্পী** for potters in general, never কুমোর or কুমার).

### The reader in the guides

The imperative for instructions, plain statements for explanations, "আমরা" for the app where the English says we. One
English paragraph is one Bengali paragraph.

### The app's feature names

| English                          | Bengali (button, label)           | In running text       |
| -------------------------------- | --------------------------------- | --------------------- |
| Compare                          | তুলনা করুন                          | “তুলনা” সুবিধা          |
| Suggest amounts and compare      | পরিমাণ প্রস্তাব করুন ও তুলনা করুন      | “পরিমাণ প্রস্তাব” সুবিধা |
| Try modern materials and compare | আধুনিক উপাদান চেষ্টা করুন ও তুলনা করুন | “আধুনিক উপাদান” সুবিধা  |
| Match with what I have           | আমার যা আছে তার সঙ্গে মেলান        | “আমার যা আছে” সুবিধা   |
| Replace lead                     | সীসা বদলান                        | “সীসা বদলান” সুবিধা    |
| Settings                         | সেটিংস                            | সেটিংস                |
| Notebook                         | নোটবুক                             | স্টুডিওর নোটবুক          |
| Library                          | উপাদানের লাইব্রেরি                 | উপাদানের লাইব্রেরি     |
| Standard                         | মানক                              | মানক উপাদান           |
| My materials                     | আমার উপাদান                       | “আমার উপাদান” ট্যাব    |
| Trial                            | ট্রায়াল                            | ট্রায়াল                |

### Law in Bangladesh

As the law writes it, never paraphrased. The Bengali texts of the Labour Act 2006 and the Labour Rules 2015 could not be
read (connection refused), and no Bengali rule on silica, masks or lead in ceramic ware was found. So:

- **Limits:** "at most", "no more than", "up to" → **সর্বোচ্চ**, **এর বেশি নয়**; "less than", "under" → **এর কম** (it does
  not pass); "at least" → **কমপক্ষে**; "more than", "over" → **এর বেশি**. Never "এর কম" for "at most". **Native check** on
  the law's own words when the Labour Act is read.
- **Silica:** **শ্বাসের সঙ্গে প্রবেশযোগ্য ক্রিস্টালাইন সিলিকা** (respirable crystalline silica; Wikipedia: "ক্রিস্টালাইন
  সিলিকা"); silicosis **সিলিকোসিস**; the 8-hour average "8 ঘণ্টার গড়".
- **GHS:** the Bengali Wikipedia's list (not an official text; **Native check**): signal words **বিপদ** (Danger) and
  **সতর্কতা** (Warning); **সংকেত শব্দ**, **প্রতীকচিহ্ন** (pictogram), **বিপত্তি-বিষয়ক বিবৃতি** (hazard statement),
  **নিরাপত্তা তথ্যপত্র (SDS)**. H301 (see below), H302 **"গিলে ফেললে ক্ষতিকর"** and H332 **"শ্বাসের সঙ্গে গ্রহণ
  করলে ক্ষতিকর"** (the list writes "… ক্ষতিকর হতে পারে", a "may" the UN's "Harmful if swallowed / inhaled" lacks, so
  the app leaves it out; it writes হতে পারে only where the English says "may be harmful"), H350
  "ক্যান্সার সৃষ্টি করতে পারে", H360FD "প্রজনন ক্ষমতা ও ভ্রূণের ক্ষতি করতে পারে" (split into two sentences only where the
  English splits it: "প্রজনন ক্ষমতার ক্ষতি করতে পারে। ভ্রূণের ক্ষতি করতে পারে।"), H361fd "প্রজনন ক্ষমতা ও ভ্রূণের ক্ষতির
  সন্দেহ রয়েছে", H372, H373, H335 as the list gives them. Note: the list's H301 ("বিষক্রিয়া হতে পারে") weakens the UN's
  "Toxic if swallowed" into a "may"; the app should write **"গিলে ফেললে বিষাক্ত"** for H301 so that H301 stays stronger than
  H302 and has no "may" the English lacks (a choice for the native check).
- **Who to call:** **999** ("৯৯৯ জরুরি সেবা", the national portal), **16263** (DGHS's health call centre); the ministry
  **স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়**; **কলকারখানা ও প্রতিষ্ঠান পরিদর্শন অধিদপ্তর** (DIFE). No poison line.
- **EU law**: no Bengali text; "ইউরোপীয় নির্দেশনা 84/500/EEC", "ইউরোপীয় CLP প্রবিধান (EC) No 1272/2008", numbers kept,
  so the 3 L still applies only to packaging and storage vessels. OSHA, HSE and FDA keep their names, with a Bengali gloss
  once.

### Pitfalls

- **গ্লেজ, প্রলেপ, রং, এনামেল, বার্নিশ:** a glaze is **গ্লেজ** (in plain text "চকচকে কাচের মতো প্রলেপ" once, as the
  Wikipedia's চীনামাটি article writes "চকচকে প্রলেপ"); প্রলেপ alone is any coating; **রং** is paint or colour; **এনামেল**
  (মিনা) is enamel on metal; **বার্নিশ** is varnish. "গ্লেজ" alone is also a cake glaze and a cosmetic gel ("গ্লেজি জেল":
  Google): titles say "সিরামিক গ্লেজ".
- **পোড়ানো, ফায়ারিং:** firing is **পোড়ানো** ("চুল্লিতে পোড়ানো"); **ফায়ারিং** is gunfire (Google suggest): never written.
- **চুল্লি, ভাটা, ভাটি, ওভেন:** see "The owner's decisions"; the kitchen oven is **ওভেন**, only where the English says oven.
- **কাঁচা, বিস্ক, গ্লেজ পোড়ানো:** unfired ware **কাঁচা পাত্র**; bisque **বিস্ক (প্রথম পোড়ানো)**, its ware **বিস্ক করা পাত্র**
  (Wikipedia: "বিস্কুট (অথবা বিস্ক)"; never বিস্কুট alone, the sweet biscuit); the glaze firing **গ্লেজ পোড়ানো**. Never
  mixed up.
- **চীনামাটি, কেওলিন, পোর্সেলিন, সাদামাটি:** চীনামাটি is porcelain and china ware (Wikipedia's Porcelain article,
  "চীনামাটির বাসন") and also china clay ("কুমোরের মাটি"): never written for either. Kaolin is **কেওলিন (চায়না ক্লে)**,
  porcelain **পোর্সেলিন**; **সাদামাটি** is Bangladesh's white clay (Bijoypur) and Wikipedia's kaolinite, written only
  for it.
- **মৃৎপাত্র, পোড়ামাটি, টেরাকোটা:** earthenware **পোড়ামাটির পাত্র** (Banglapedia "পোড়ামাটির বাসনপত্র"); **মৃৎপাত্র**
  (the Wikipedia langlink of Earthenware) is any clay pot, so it is not used for the class of ware; **টেরাকোটা** is
  terracotta.
- **সিলিকা, সিলিকন, সিলিকোন, বালি:** silica **সিলিকা** (SiO₂); the element **সিলিকন**; the rubber **সিলিকোন রাবার**;
  sand **বালি**; silica sand **সিলিকা বালি**. "সিলিকা জেল" (Google) is a desiccant, not meant.
- **হোয়াইটিং, চুন, চক:** whiting **হোয়াইটিং (ক্যালসিয়াম কার্বনেট)**; **চুন** is lime; **চক/চকখড়ি** chalk.
- **বোরন, বোরিক অ্যাসিড, বোরাক্স:** B₂O₃ **বোরন (B₂O₃)**; boric acid **বোরিক অ্যাসিড**; borax **বোরাক্স** (Wikipedia; the
  older সোহাগা only in brackets once).
- **ফ্লাক্স:** **ফ্লাক্স (বিগলক)** in glaze chemistry (Wikipedia: "ধাতুশিল্পে বিগলক ( flux )"); the Wikipedia's ফ্লাক্স is
  magnetic and electric flux: the glaze sense is always clear from the column or "গ্লেজের ফ্লাক্স".
- **রেসপিরেটর, কৃত্রিম শ্বাসযন্ত্র, বায়ুচলাচল:** a respirator is **রেসপিরেটর** (Wikipedia: "এন৯৫ রেসপিরেটর"); a hospital
  ventilator is **কৃত্রিম শ্বাসযন্ত্র**, never meant here; ventilation is **বায়ুচলাচল**. A cloth or surgical mask is
  **কাপড়ের মাস্ক / সার্জিক্যাল মাস্ক**: say which.
- **গাইড, ম্যানুয়াল:** the app's guides are **গাইড**; a kiln's manual **নির্দেশিকা পুস্তিকা** (ব্যবহারবিধি). Never the same
  word, and never ম্যানুয়াল for a manual kiln (হাতে নিয়ন্ত্রিত চুল্লি).
- **ক্রেজিং, ক্র্যাকল, ফাটল:** crazing **ক্রেজিং (সূক্ষ্ম চিড়)** (a defect); crackle **ক্র্যাকল** (wanted); a crack
  through the pot **ফাটল**.
- **আপেক্ষিক গুরুত্ব, ঘনত্ব:** SG is **আপেক্ষিক গুরুত্ব** (no unit, 1.45); **ঘনত্ব** is density (g/cm³).
- **ধাতু নির্গমন:** leaching is **ধাতু নির্গমন** (metals released into food or drink: "সীসা নির্গমন"); নির্গমন alone is
  also emissions, so it always has its noun.
- **সীসা, সিসা:** lead is **সীসা** (Wikipedia's title); "সিসা" is a variant spelling, not used.

### Search terms

Google suggest (Bangladesh, 21 October 2026): Bangladeshis search "ceramic glaze price in bangladesh", "ceramic glaze
recipes", "pottery tools", "pottery bangladesh" in English; in Bengali, "সিরামিক গ্লেজ", "গ্লেজ কি", "মৃৎশিল্প তৈরির
পদ্ধতি", "মাটির জিনিস তৈরি", "চীনামাটির পাত্র". **Proposed title**: "Glazecalc: সিরামিক গ্লেজ ক্যালকুলেটর, বিনামূল্যে"
(shorter: "Glazecalc: সিরামিক গ্লেজের রেসিপি হিসাব"). **Description terms:** সিরামিক গ্লেজ, গ্লেজ রেসিপি, মৃৎশিল্প,
চুল্লি, 1250 °C, সেগার সূত্র (UMF).

## 2. Glossary

"show English" marks the terms whose English a reader can ask to see. **Usage**: the common Bengali word, not read in a
source today; **No source**: a best choice with no Bengali source; **MT**: seen only on machine-translated pages, not
relied on.

### 2.1 Glaze and its chemistry

| English                                 | Bengali                                                             | Notes                                                                                                                                                                                                                                                      |
| --------------------------------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| glaze                                   | গ্লেজ; to glaze গ্লেজ করা; glazed গ্লেজ করা, গ্লেজযুক্ত; unglazed গ্লেজহীন | **show English**. Tier 1. Wikipedia (মৃৎশিল্প: "যেকোনো গ্লেজ বিস্ক অবস্থায় প্রয়োগ করা যেতে পারে"; দগ্ধমৃত্তিকা: "গ্লেজিং করা হয়", "গ্লেজ মিশ্রণ"; "গ্লেজ করা মাটির পাত্র", "গ্লেজযুক্ত"); Google suggest ("সিরামিক গ্লেজ"). Plain gloss "চকচকে প্রলেপ" (Wikipedia, চীনামাটি). |
| glass former                            | গ্লাস ফর্মার (অম্লীয় অক্সাইড)                                           | **show English**. Tier 1. No source for the loanword. UI "গ্লাস ফর্মার - RO₂".                                                                                                                                                                               |
| flux                                    | ফ্লাক্স (বিগলক)                                                       | **show English**. Tier 1. Wikipedia ("ধাতুশিল্পে বিগলক ( flux )"; দগ্ধমৃত্তিকা: feldspar "বিগলিত হয়ে"). Native check.                                                                                                                                           |
| stabilizer                              | স্টেবিলাইজার (উভধর্মী অক্সাইড)                                         | **show English**. No source.                                                                                                                                                                                                                               |
| oxide                                   | অক্সাইড                                                              | Wikipedia (1065 hits; "অক্সাইড").                                                                                                                                                                                                                           |
| R₂O and RO                              | R₂O ও RO                                                            | Symbols kept.                                                                                                                                                                                                                                              |
| alkali, alkaline                        | ক্ষার; ক্ষারীয়                                                        | Wikipedia ("ক্ষার ধাতু", "ক্ষারীয়").                                                                                                                                                                                                                          |
| unity molecular formula (UMF)           | সেগার সূত্র (UMF)                                                     | **show English**. No source. Native check.                                                                                                                                                                                                                 |
| unity                                   | এককে আনা                                                            | No source; "এক" as a word.                                                                                                                                                                                                                                 |
| limit formula (target formula)          | সীমা সূত্র (লক্ষ্য সূত্র)                                                 | **show English**. No source. Not a legal limit.                                                                                                                                                                                                            |
| silica to alumina ratio                 | সিলিকা ও অ্যালুমিনার অনুপাত                                            | **show English**. Usage.                                                                                                                                                                                                                                   |
| flux balance                            | ফ্লাক্সের ভারসাম্য                                                     | No source.                                                                                                                                                                                                                                                 |
| oxide analysis                          | অক্সাইড বিশ্লেষণ (রাসায়নিক বিশ্লেষণ)                                   | Usage.                                                                                                                                                                                                                                                     |
| formula (raw, fired)                    | রাসায়নিক সংকেত (কাঁচা; পোড়ানোর পর)                                   | Wikipedia ("রাসায়নিক সংকেত"). Not রেসিপি.                                                                                                                                                                                                                  |
| loss on ignition (LOI)                  | পোড়ানোয় ওজন হ্রাস (LOI)                                              | **show English**. No source; native check.                                                                                                                                                                                                                 |
| mole                                    | মোল                                                                 | Wikipedia ("মোল (একক)").                                                                                                                                                                                                                                   |
| molecular weight                        | আণবিক ভর                                                            | Wikipedia (562 hits); "আণবিক ওজন" (55) also seen.                                                                                                                                                                                                          |
| equivalent weight, fired weight         | তুল্য ভর; পোড়ানোর পর ওজন                                              | No source.                                                                                                                                                                                                                                                 |
| melt (noun)                             | গলিত গ্লেজ                                                           | Wikipedia ("গ্লেজটি গলতে থাকে").                                                                                                                                                                                                                            |
| thermal expansion                       | তাপীয় প্রসারণ                                                        | **show English**. Wikipedia (25 hits).                                                                                                                                                                                                                     |
| stiff, fluid, runny (viscosity)         | ঘন, তরল, গড়িয়ে পড়া (সান্দ্রতা)                                        | Wikipedia ("সান্দ্রতা").                                                                                                                                                                                                                                     |
| raw, fired                              | কাঁচা; পোড়ানো                                                        | Wikipedia ("পোড়ানো"). "কাঁচামাল" is a material as sold (Banglapedia).                                                                                                                                                                                       |
| gloss, satin, matte                     | চকচকে, আধা-চকচকে (স্যাটিন), ম্যাট                                     | Usage; native check for ম্যাট.                                                                                                                                                                                                                              |
| opaque, transparent, translucent, clear | অস্বচ্ছ, স্বচ্ছ, অর্ধস্বচ্ছ, স্বচ্ছ                                          | Wikipedia ("স্বচ্ছ গ্লেজযুক্ত").                                                                                                                                                                                                                                |
| crystals, crystalline                   | কেলাস; কেলাসিত (ক্রিস্টালাইন)                                         | Wikipedia ("কেলাস", "কেলাসিত"; "ক্রিস্টালাইন সিলিকা" in the safety sense).                                                                                                                                                                                   |
| celadon, tenmoku                        | সেলাডন; টেনমোকু                                                      | Wikipedia ("সেলাডন নামে পরিচিত"); tenmoku no source.                                                                                                                                                                                                       |

### 2.2 Materials and oxides

| English                                              | Bengali                                                   | Notes                                                                                                                                                                                   |
| ---------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| silica (SiO₂)                                        | সিলিকা (SiO₂)                                             | **show English**. Wikipedia (171 hits; দগ্ধমৃত্তিকা "সিলিকা").                                                                                                                             |
| alumina (Al₂O₃)                                      | অ্যালুমিনা (Al₂O₃)                                          | Wikipedia (41 hits; দগ্ধমৃত্তিকা writes "এলুমিনা": not used).                                                                                                                               |
| boron (B₂O₃)                                         | বোরন (B₂O₃)                                               | Wikipedia ("বোরন").                                                                                                                                                                     |
| potash (K₂O), soda (Na₂O)                            | পটাশ (K₂O); সোডা (Na₂O)                                   | **show English**. Wikipedia ("পটাশ", "সোডা অ্যাশ").                                                                                                                                      |
| lithium, calcium, magnesium, barium, strontium, zinc | লিথিয়াম, ক্যালসিয়াম, ম্যাগনেসিয়াম, বেরিয়াম, স্ট্রনশিয়াম, জিঙ্ক | Wikipedia (each).                                                                                                                                                                       |
| lead (PbO)                                           | সীসা (PbO)                                                | Wikipedia ("সীসা", "সীসা বিষক্রিয়া").                                                                                                                                                    |
| iron (red, black iron oxide)                         | লোহা (লাল আয়রন অক্সাইড, কালো আয়রন অক্সাইড)                  | Usage; Wikipedia "লোহার অক্সাইড" (4). লোহা for the element in prose; the bag names for the materials.                                                                                    |
| titanium (TiO₂)                                      | টাইটানিয়াম (TiO₂)                                         | Usage.                                                                                                                                                                                  |
| raw materials                                        | কাঁচামাল                                                   | Banglapedia ("প্রধান কাঁচামাল").                                                                                                                                                          |
| feldspar                                             | ফেল্ডস্পার                                                  | **show English**. Tier 2. Wikipedia (its article; 48 hits).                                                                                                                             |
| potash feldspar, soda feldspar                       | পটাশ ফেল্ডস্পার; সোডা ফেল্ডস্পার                              | Tier 2. The bag's names.                                                                                                                                                                |
| nepheline syenite                                    | নেফেলিন সায়েনাইট                                          | **show English**. No source.                                                                                                                                                            |
| kaolin (china clay)                                  | কেওলিন (চায়না ক্লে)                                        | **show English**. Tier 2. Wikipedia (মৃৎশিল্প "কেওলিন", "কেওলিনসমৃদ্ধ"; চীনামাটি writes "কাওলিন"; দগ্ধমৃত্তিকা and import lists "চায়না ক্লে"). Native check on কেওলিন / কাওলিন. Never চীনামাটি. |
| calcined                                             | ক্যালসাইন্ড (পোড়ানো)                                        | No source.                                                                                                                                                                              |
| ball clay                                            | বল ক্লে                                                    | **show English**. Tier 2. Wikipedia (the sanitaryware factory "সিলেট জেলা থেকে বল ক্লে"; land-port lists).                                                                               |
| fire clay                                            | ফায়ার ক্লে (তাপসহ কাদামাটি)                                | Wikipedia ("অত্যন্ত তাপ সহনীয় কাদামাটি").                                                                                                                                                 |
| bentonite                                            | বেন্টোনাইট                                                 | Wikipedia (মৃৎশিল্প: "অত্যন্ত নমনীয় একধরনের কাদামাটি").                                                                                                                                     |
| whiting                                              | হোয়াইটিং (ক্যালসিয়াম কার্বনেট)                              | **show English**. Wikipedia ("ক্যালসিয়াম কার্বনেট").                                                                                                                                      |
| dolomite, talc                                       | ডলোমাইট; ট্যালক                                            | Wikipedia (42; 8).                                                                                                                                                                      |
| wollastonite                                         | ওলাস্টোনাইট                                                | No source.                                                                                                                                                                              |
| flint                                                | ফ্লিন্ট                                                     | **show English**. Usage.                                                                                                                                                                |
| quartz                                               | কোয়ার্টজ                                                   | Wikipedia (193 hits; import lists).                                                                                                                                                     |
| frit                                                 | ফ্রিট                                                      | **show English**. Tier 1. Wikipedia ("'ফ্রিট' হিসাবে উল্লেখ করা হয়", "সিরামিক পণ্য … ফ্রিট").                                                                                               |
| raw borates (borax, colemanite)                      | কাঁচা বোরেট (বোরাক্স, কোলম্যানাইট)                           | Wikipedia ("বোরাক্স").                                                                                                                                                                   |
| soda ash, bone ash, wood ash                         | সোডা অ্যাশ, হাড়ের ছাই, কাঠের ছাই                           | Wikipedia ("সোডা অ্যাশ" 19, "হাড়ের ছাই" 5, "কাঠের ছাই" article).                                                                                                                         |
| colorant (in general: oxides and stains)             | রঞ্জক উপাদান                                               | **show English**. Round 8: the app's "Colorants and additives", the library category, the guides' general uses. Pigment: রঞ্জক. No source.                                               |
| colorant (meaning an oxide), coloring oxide          | রং দেওয়ার অক্সাইড                                          | **show English**. Only where the English means an oxide (glazing-basics' definition, "coloring oxides"). DU Ceramic ("oxide colour", English). No source.                               |
| stain                                                | সিরামিক স্টেইন                                             | **show English**. Tier 1. No source.                                                                                                                                                    |
| cobalt, copper, chrome, manganese, nickel            | কোবাল্ট, তামা, ক্রোম, ম্যাঙ্গানিজ, নিকেল                      | Wikipedia (each). Copper oxide কপার অক্সাইড in material names.                                                                                                                           |
| rutile, zircon, tin oxide                            | রুটাইল, জিরকন, টিন অক্সাইড                                  | Wikipedia ("রুটাইল", "জিরকন", "টিন অক্সাইড").                                                                                                                                             |
| opacifier                                            | অস্বচ্ছকারক                                                 | No source.                                                                                                                                                                              |
| suspender                                            | ভাসমান রাখার উপাদান                                       | No source.                                                                                                                                                                              |
| refractory                                           | তাপসহ (রিফ্র্যাক্টরি)                                        | Wikipedia ("তাপ সহনীয়").                                                                                                                                                                |
| substitute                                           | বিকল্প                                                     | Usage.                                                                                                                                                                                  |

### 2.3 Clay, ware and firing stages

| English                       | Bengali                         | Notes                                                                             |
| ----------------------------- | ------------------------------- | --------------------------------------------------------------------------------- |
| clay, clay body               | কাদামাটি; ক্লে বডি (মাটির মিশ্রণ) | **show English**. Wikipedia ("মৃৎশিল্পের প্রধান উপাদান কাদামাটি").                   |
| ware (pot, piece)             | পাত্র                            | Wikipedia.                                                                        |
| earthenware                   | পোড়ামাটির পাত্র (আর্দেনওয়্যার)     | **show English**. Banglapedia ("পোড়ামাটির বাসনপত্র").                              |
| stoneware                     | স্টোনওয়্যার                       | **show English**. Banglapedia, Wikipedia ("স্টোনওয়্যার"; "প্রস্তরপাত্র" rare).         |
| porcelain                     | পোর্সেলিন                        | Wikipedia (মৃৎশিল্প "পোর্সেলিন"; "পোরসেলিন" more hits, not used).                    |
| bone china                    | বোন চায়না                       | Banglapedia.                                                                      |
| terracotta                    | টেরাকোটা                        | Wikipedia (243 hits).                                                             |
| vitreous, vitrification       | কাচসদৃশ; কাচীভবন                 | No source.                                                                        |
| porous                        | সছিদ্র                           | Usage.                                                                            |
| plastic, plasticity           | নমনীয়; নমনীয়তা                  | Wikipedia ("অত্যন্ত নমনীয় … কাদামাটি").                                             |
| greenware                     | কাঁচা পাত্র                       | **show English**. Usage.                                                          |
| leather-hard                  | চামড়ার মতো শক্ত                  | No source; native check.                                                          |
| bone dry                      | পুরোপুরি শুকনো                     | No source.                                                                        |
| bisque                        | বিস্ক (প্রথম পোড়ানো)              | **show English**. Tier 1. Wikipedia ("বিস্কুট (অথবা বিস্ক) … প্রথমবারের মতো পোড়ানো"). |
| glaze firing                  | গ্লেজ পোড়ানো                     | **show English**. No source (Wikipedia's "চাকচিক্য দহন" is not used).              |
| once-firing                   | একবার পোড়ানো                    | No source.                                                                        |
| slip, engobe                  | স্লিপ; এনগোব                     | Wikipedia (MT article: "স্লিপ", "এনগোব"): native check.                            |
| underglaze                    | আন্ডারগ্লেজ                       | Wikipedia ("আন্ডারগ্লেজ অলংকরণ").                                                   |
| foot                          | পাত্রের তলা                      | Usage.                                                                            |
| low fire, mid fire, high fire | নিম্ন, মাঝারি, উচ্চ তাপমাত্রা      | Wikipedia ("উচ্চ তাপমাত্রায় পোড়ানো").                                               |
| raku                          | রাকু                             |                                                                                   |

### 2.4 Kilns, cones and firing

| English                                                   | Bengali                                                          | Notes                                                                                                                                                  |
| --------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| kiln (electric, gas)                                      | চুল্লি, "চুল্লি (কিলন)" at the first use (বৈদ্যুতিক চুল্লি, গ্যাস চুল্লি)   | **show English**. Wikipedia ("চুল্লিতে পোড়ানো", "চুল্লি বা কিলন(Kiln)", "রিডাকশন কিলন বা বিজারণ চুল্লি"). The owner's decision; see "The owner's decisions". |
| firing, to fire, load                                     | পোড়ানো; পোড়ানো; চুল্লি ভর্তি                                        | Wikipedia ("পোড়ানো হয়"). Never ফায়ারিং. The owner's decision.                                                                                          |
| kiln shelf                                                | চুল্লির তাক                                                        | Usage.                                                                                                                                                 |
| element                                                   | হিটিং এলিমেন্ট                                                    | Usage.                                                                                                                                                 |
| cone (pyrometric cone)                                    | শঙ্কু (পাইরোমেট্রিক শঙ্কু)                                            | **show English**. No source. The owner's decision; "শঙ্কু (Orton cone)" at the first use (see Cones).                                                    |
| cone chart, witness cone, cone pack                       | শঙ্কুর তালিকা; সাক্ষী শঙ্কু; শঙ্কুর সেট                                 | No source.                                                                                                                                             |
| heatwork                                                  | তাপকার্য (heatwork)                                               | **show English**. No source.                                                                                                                           |
| heating rate, peak                                        | তাপ বাড়ার হার; সর্বোচ্চ তাপমাত্রা                                   | Usage.                                                                                                                                                 |
| ramp, hold, soak                                          | তাপ বাড়ানো; হোল্ড (তাপমাত্রা ধরে রাখা); সোক                        | **show English**. No source. Ramp is তাপ বাড়ানো, as round 8 settled (the check now accepts the ZWJ of র‍্যাম্প).                                         |
| guide, firing, guard cone; self-supporting cone           | গাইড শঙ্কু; পোড়ানোর শঙ্কু; গার্ড শঙ্কু; সেল্ফ-সাপোর্টিং শঙ্কু               | Round 8. Never স্বয়ংসমর্থ.                                                                                                                               |
| switch settings (Off, Low, Medium, High)                  | সুইচের সেটিং (বন্ধ, নিম্ন, মাঝারি, উচ্চ)                             | Round 8 (firing review).                                                                                                                               |
| schedule (program, segment)                               | পোড়ানোর প্রোগ্রাম (সেগমেন্ট)                                        | Usage.                                                                                                                                                 |
| controller                                                | কন্ট্রোলার                                                         | Usage.                                                                                                                                                 |
| pyrometer, thermocouple                                   | পাইরোমিটার; থার্মোকাপল                                            | Wikipedia ("পাইরোমিটার" 1, "থার্মোকাপল" 10).                                                                                                            |
| peephole                                                  | উঁকি দেওয়ার ছিদ্র                                                  | No source.                                                                                                                                             |
| vent                                                      | ভেন্ট (বায়ু নিষ্কাশন)                                               | No source.                                                                                                                                             |
| candling, burnout                                         | হালকা তাপে শুকানো; জৈব পদার্থ পুড়ে যাওয়া                            | No source.                                                                                                                                             |
| quartz inversion                                          | কোয়ার্টজ রূপান্তর (573 °C)                                          | **show English**. No source.                                                                                                                           |
| oxidation, reduction                                      | জারণ; বিজারণ (জারণ পোড়ানো, বিজারণ পোড়ানো)                        | **show English**. Wikipedia ("জারণ-বিজারণ"; "রিডাকশন কিলন বা বিজারণ চুল্লি").                                                                            |
| atmosphere                                                | চুল্লির বায়ুমণ্ডল                                                    | Usage.                                                                                                                                                 |
| slow cooling, drop-and-hold                               | ধীরে ঠান্ডা করা; নামিয়ে ধরে রাখা                                  | No source.                                                                                                                                             |
| underfired, overfired                                     | কম পোড়া; বেশি পোড়া                                               | Usage.                                                                                                                                                 |
| kiln wash, stilt, cookie                                  | কিলন ওয়াশ; স্টিল্ট; সুরক্ষা চাকতি                                    | No source.                                                                                                                                             |
| kiln sitter; Kiln-Sitter                                  | কিলন সিটার (then সিটার); Kiln-Sitter                             | Round 8. কিলন সিটার for the device in general; the brand Kiln-Sitter only where the English names Dawson's device or quotes it.                        |
| Seger cones, Staffordshire, Bullers rings, Holdcroft bars | সেগার শঙ্কু (Seger), Staffordshire শঙ্কু, Bullers রিং, Holdcroft বার | Never converted to Orton numbers.                                                                                                                      |
| Damper, Primary Air, Secondary Air, Burner                | ড্যাম্পার, প্রাথমিক বায়ু, মাধ্যমিক বায়ু, বার্নার                        | Firing-log fields.                                                                                                                                     |

### 2.5 Defects and glaze fit

| English         | Bengali                  | Notes                                                                                   |
| --------------- | ------------------------ | --------------------------------------------------------------------------------------- |
| glaze fit       | গ্লেজ ও বডির মিল          | **show English**. No source.                                                            |
| defect          | ত্রুটি                     | Usage.                                                                                  |
| crazing         | ক্রেজিং (সূক্ষ্ম চিড়ের জাল)  | **show English**. Tier 1. No source. Native check.                                      |
| crackle         | ক্র্যাকল                   | No source.                                                                              |
| shivering       | শিভারিং (গ্লেজ খসে পড়া)   | **show English**. Tier 1. No source.                                                    |
| crawling        | ক্রলিং (গ্লেজ গুটিয়ে যাওয়া) | **show English**. Tier 1. No source. Native check.                                      |
| pinholing       | পিনহোল (সূক্ষ্ম ছিদ্র)       | **show English**. Tier 1. No source. Native check.                                      |
| blistering      | ফোসকা (বুদবুদ)             | No source.                                                                              |
| running         | গ্লেজ গড়িয়ে পড়া           | Usage.                                                                                  |
| devitrification | ডিভিট্রিফিকেশন            | **show English**. No source.                                                            |
| dunting         | ডান্টিং (তাপে ফাটল)       | **show English**. No source.                                                            |
| leaching        | ধাতু নির্গমন (লিচিং)       | **show English**. No source; "নির্গমন" (Wikipedia, emissions and release). Native check. |
| thermal shock   | তাপীয় আঘাত               | No source.                                                                              |

### 2.6 Making and applying glaze

| English                              | Bengali                                | Notes                                                                                                                       |
| ------------------------------------ | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| batch                                | ব্যাচ                                   | Usage.                                                                                                                      |
| recipe                               | রেসিপি                                 | See "The owner's decisions".                                                                                                |
| base glaze, on top                   | মূল গ্লেজ; উপরে যোগ                      | Usage.                                                                                                                      |
| percent, parts by weight             | শতাংশ; ওজনের অংশ                       | Wikipedia ("শতাংশ").                                                                                                        |
| scale, tare                          | দাঁড়িপাল্লা (স্কেল); পাত্রের ওজন বাদ দেওয়া | Usage.                                                                                                                      |
| slurry                               | গ্লেজের গোলা                            | **show English**. No source.                                                                                                |
| sieve, mesh                          | চালনি; মেশ ("80 মেশ")                  | Wikipedia ("চালুনি"/"চালনি").                                                                                                |
| specific gravity (SG)                | আপেক্ষিক গুরুত্ব                           | **show English**. Wikipedia (unitless, SG); the class 9 term (Google suggest). `guides.density.sg`: "আপেক্ষিক গুরুত্ব {value}". |
| degrees Baumé, hydrometer            | বোমে ডিগ্রি (°Bé); হাইড্রোমিটার          | Wikipedia ("হাইড্রোমিটার" 15; its title "বারিমান-যন্ত্র" not used).                                                            |
| thixotropy, flocculant, deflocculant | থিক্সোট্রপি; ফ্লকুলেন্ট; ডিফ্লকুলেন্ট          | **show English**. No source.                                                                                                |
| Epsom salts, CMC gum                 | এপসম সল্ট; CMC আঠা                      | Usage.                                                                                                                      |
| dipping, pouring, brushing, spraying | ডোবানো, ঢালা, তুলি দিয়ে লাগানো, স্প্রে    | Usage.                                                                                                                      |
| coat                                 | স্তর                                    | Usage.                                                                                                                      |
| wax resist                           | মোমের প্রলেপ                            | No source.                                                                                                                  |
| test tile, line blend                | টেস্ট টাইল; লাইন ব্লেন্ড                  | **show English**. Tier 1. No source.                                                                                        |
| triaxial, biaxial (blend)            | ট্রাইঅ্যাক্সিয়াল; বাইঅ্যাক্সিয়াল            | Round 8. Never ত্রিমুখী.                                                                                                      |
| pint weight; pint                    | পিন্ট ওজন; পিন্ট                         | Round 8 (imperial pint: ইম্পেরিয়াল পিন্ট). Never পাইন্ট.                                                                       |
| hard water                           | খর পানি                                | Round 8 (basics review).                                                                                                    |
| liner glaze                          | লাইনার গ্লেজ                            | Round 8. Not ভেতরের প্রলেপ.                                                                                                  |

### 2.7 Health and safety

| English                                       | Bengali                                          | Notes                                                                         |
| --------------------------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------- |
| dust                                          | ধুলা (ধূলিকণা)                                     | Wikipedia ("ধুলাবালি", "ধূলিকণা").                                              |
| respirable crystalline silica (RCS)           | শ্বাসের সঙ্গে প্রবেশযোগ্য ক্রিস্টালাইন সিলিকা (RCS)    | **show English**. Wikipedia ("ক্রিস্টালাইন সিলিকার সংস্পর্শে"). Native check.     |
| silicosis                                     | সিলিকোসিস                                        | Wikipedia (14 hits).                                                          |
| exposure limit                                | সংস্পর্শের সীমা                                    | No source.                                                                    |
| respirator                                    | রেসপিরেটর                                        | Wikipedia ("এন৯৫ রেসপিরেটর", "টাইট-ফিটিং রেসপিরেটর"). Not কৃত্রিম শ্বাসযন্ত্র.     |
| N95, FFP2, FFP3, P2, P3                       | as written                                       | Never translated (Wikipedia writes "এন৯৫": not used).                         |
| respiratory protection, fit test, PPE         | শ্বাসযন্ত্রের সুরক্ষা; ফিট টেস্ট; ব্যক্তিগত সুরক্ষা সরঞ্জাম | Wikipedia (each).                                                             |
| HEPA vacuum, wet cleaning, dry sweeping       | HEPA ভ্যাকুয়াম; ভেজা পরিষ্কার; শুকনো ঝাড়ু             | Usage.                                                                        |
| ventilation, local exhaust ventilation (LEV)  | বায়ুচলাচল; স্থানীয় বায়ু নিষ্কাশন (LEV)               | **show English**. Wikipedia ("বায়ুচলাচল", "যথাযথ বায়ু পরিচালন"). LEV no source. |
| fumes, carbon monoxide                        | ধোঁয়া; কার্বন মনোক্সাইড (CO)                        | Wikipedia ("কার্বন মনোক্সাইড").                                                 |
| safety data sheet (SDS)                       | নিরাপত্তা তথ্যপত্র (SDS)                            | Wikipedia (GHS article).                                                      |
| GHS, pictogram, signal word, hazard statement | GHS; প্রতীকচিহ্ন; সংকেত শব্দ; বিপত্তি-বিষয়ক বিবৃতি    | Wikipedia. Signal words বিপদ / সতর্কতা. Native check.                          |
| toxic, harmful                                | বিষাক্ত; ক্ষতিকর                                   | Wikipedia ("জলজ জীবের জন্য বিষাক্ত", "ক্ষতিকর"). See Law: H301.                  |
| carcinogenic (IARC Group 1)                   | ক্যান্সার সৃষ্টিকারী (IARC গ্রুপ 1)                    | Wikipedia ("ক্যান্সার সৃষ্টিকারী" 49; "কার্সিনোজেন" 41).                           |
| swallow, breathe in                           | গিলে ফেলা; শ্বাসের সঙ্গে গ্রহণ                      | Wikipedia (GHS list).                                                         |
| lead-free, food safe                          | সীসামুক্ত; খাবারের জন্য নিরাপদ                      | **show English**. Wikipedia ("সীসামুক্ত").                                      |
| leach test                                    | ধাতু নির্গমন পরীক্ষা                                | **show English**. Native check.                                               |
| emergency number                              | জরুরি নম্বর (999)                                  | Region research ("৯৯৯ জরুরি সেবা").                                            |
| manual (a kiln's)                             | নির্দেশিকা পুস্তিকা                                 | Not গাইড.                                                                     |
| nuisance dust                                 | বিরক্তিকর ধুলা                                     | No better term found (round 8). Native check.                                 |

### 2.8 The app's own words

| English                              | Bengali                                          | Notes                         |
| ------------------------------------ | ------------------------------------------------ | ----------------------------- |
| recipe (Recipes)                     | রেসিপি                                           |                               |
| material (Materials), My materials   | উপাদান; আমার উপাদান                              |                               |
| library                              | উপাদানের লাইব্রেরি                                | Always with উপাদান.           |
| additive, amount, Share              | সংযোজন; পরিমাণ; অংশ                              |                               |
| Batch size, Weigh, Running total     | ব্যাচের আকার; ওজন করুন; চলতি মোট                   |                               |
| Unity formula (Unity)                | সেগার সূত্র (সেগার)                                |                               |
| Save, Print, Compare, Remove, Cancel | সংরক্ষণ করুন; প্রিন্ট করুন; তুলনা করুন; সরান; বাতিল করুন | Usage, in Google's করুন form.  |
| Trash, Put back                      | ট্র্যাশ; ফিরিয়ে আনুন                                |                               |
| guide (Guides)                       | গাইড                                             | Not the kiln's manual.        |
| Firing logs                          | পোড়ানোর রেকর্ড                                    |                               |
| calculator                           | গ্লেজ ক্যালকুলেটর                                   |                               |
| English terms                        | ইংরেজি পরিভাষা                                   |                               |
| revoke, connected apps               | প্রত্যাহার করুন; সংযুক্ত অ্যাপ                         | Revoke ≠ Cancel.              |
| Decline (a change an app asks for)   | প্রত্যাখ্যান করুন                                    | Round 8.                      |
| data controller                      | ডেটা নিয়ন্ত্রক                                     | Round 8 (privacy notice).     |
| source (of information), Sources     | উৎস; উৎস                                         | Round 8. Never সূত্র (formula). |
| potter                               | মৃৎশিল্পী, কুম্ভকার                                  | Never কুমোর, কুমার.             |
| Ramp (firing log field)              | তাপ বাড়ানো                                       | Round 8; see 2.4.             |

### 2.9 Signing in

| English                           | Bengali                               | Notes                                                                                                  |
| --------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| two-step sign-in                  | দুই-ধাপে যাচাইকরণ                      | Google ("২-ধাপে যাচাইকরণ", "দুই-ধাপে যাচাইকরণ"); the English writes "two-step" as a word, so দুই.        |
| authenticator app                 | অথেন্টিকেটর অ্যাপ (যাচাইকরণ কোডের অ্যাপ) | Google ("যাচাইকরণ কোডের অ্যাপ").                                                                        |
| setup key                         | সেট-আপ কী                             | Usage.                                                                                                 |
| QR code                           | QR কোড                                | Google.                                                                                                |
| passkey                           | পাসকী                                 | Google ("পাসকী"; Bangla Academy would write পাসকি: Google's spelling kept, as users see it).           |
| recovery code                     | পুনরুদ্ধার কোড                           | Google writes "ব্যাক-আপ কোড" for its backup codes; the app's recovery code is "পুনরুদ্ধার কোড" every time. |
| verification code                 | যাচাইকরণ কোড                          | Google.                                                                                                |
| security key                      | নিরাপত্তা কী                           | Google.                                                                                                |
| sign in, sign out                 | সাইন-ইন করুন; সাইন-আউট করুন             | Google ("সাইন-ইন").                                                                                    |
| account, password, trusted device | অ্যাকাউন্ট; পাসওয়ার্ড; বিশ্বস্ত ডিভাইস     | Google.                                                                                                |

## 3. Never translated

As terms.md (formulas, cone numbers, mesh numbers, units, codes and standards, trade names, makers, sources, placeholders
and tags), and for Bengali: 999 and 16263; Bangladeshi bodies by the Bengali names their pages give (কলকারখানা ও প্রতিষ্ঠান
পরিদর্শন অধিদপ্তর, স্বাস্থ্য অধিদপ্তর); company names as published (Shinepukur, Monno); Japanese names (grades,
standards, makers, cone names) in Hepburn romanization with the kanji in brackets at their first use, where the English
writes the kanji ("tokutō (特等)", "Yuko Trading (Yūkō Shōji, 有恒商事)"), never the kanji alone; Chinese names keep the
characters the English gives, beside the Bengali or English name.

## Clay labels (2026-12)

| English                                    | Bengali                                                     | Note                                                                                                                                                     |
| ------------------------------------------ | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| fired at cone (data-sheet heading)         | শঙ্কুতে পোড়ানো                                                | The cone a maker's sheet was fired at; a short label, so no "(Orton cone)". No source.                                                                   |
| water of plasticity                        | নমনীয়তার পানি                                               | As the clay file's `materialSheet.waterOfPlasticity`.                                                                                                    |
| particle size                              | কণার আকার                                                   | As `meta.materialsCompare` and the records.                                                                                                              |
| finer than (1 µm, 2 µm)                    | …-এর চেয়ে মিহি                                              | "1 µm-এর চেয়ে মিহি"; মিহি as the records ("বেশি মিহি").                                                                                                  |
| dry strength                               | শুকনো শক্তি                                                   | As the records ("শুকনো শক্তি বাড়ানোর"). No source.                                                                                                         |
| density of the solids                      | কঠিন অংশের ঘনত্ব                                             | Density in g/cm³ (ঘনত্ব), never আপেক্ষিক গুরুত্ব; কঠিন অংশ as `vitrification.solidsSg`.                                                                       |
| shrinkage, absorption                      | সংকোচন; পানি শোষণ                                           | As the clay file's `sheet.*`; "absorption" alone is পানি শোষণ there too ("পানি শোষণ {value}%").                                                          |
| red earthenware, white earthenware         | লাল পোড়ামাটির পাত্র; সাদা পোড়ামাটির পাত্র                     | The glossary's earthenware, no gloss in a badge; the clay guide's table keeps the glossary's bracket ("সাদা পোড়ামাটির পাত্র (আর্দেনওয়্যার)"). Native check. |
| flameware                                  | ফ্লেমওয়্যার                                                   | Tier 1, as the records. No source; Native check.                                                                                                         |
| sculpture                                  | ভাস্কর্য                                                      | Body class ("ভাস্কর্য বা রাকু") and forming method, as the records.                                                                                         |
| paper clay                                 | পেপার ক্লে                                                   | Tier 1, like বল ক্লে. No source.                                                                                                                          |
| throwing                                   | চাকায় গড়া                                                   | Forming method, as the clay guide ("চাকায় গড়ার সময়").                                                                                                    |
| handbuilding                               | হাতে গড়া                                                    | Forming method. No source.                                                                                                                               |
| slip casting, casting slip                 | স্লিপ কাস্টিং; কাস্টিং স্লিপ                                    | Tier 1; কাস্টিং স্লিপ as the clay file. Cast ware is "কাস্টিং করা পাত্র" (the clay guide), not ঢালাই.                                                        |
| pressing (press moulding)                  | ছাঁচে চেপে গড়া                                               | Forming method. No source; Native check.                                                                                                                 |
| jiggering, jollying                        | জিগারিং; জলিইং                                              | Tier 1. No source; Native check.                                                                                                                         |
| extruding                                  | এক্সট্রুড করা                                                  | Tier 1, as the records ("এক্সট্রুড করা যায়") and the clay guide.                                                                                            |
| terra sigillata                            | টেরা সিগিলাটা                                               | Tier 1. No source.                                                                                                                                       |
| stoneware clay, earthenware clay, red clay | স্টোনওয়্যার কাদামাটি; পোড়ামাটির পাত্রের কাদামাটি; লাল কাদামাটি | As the records and the recipe file ("লাল কাদামাটির ওপর").                                                                                                |
| plasticizer                                | প্লাস্টিসাইজার                                                | As the chemistry file and the records. No source.                                                                                                        |
| grog, molochite                            | গ্রগ; Molochite                                              | গ্রগ as `fields.grog`; Molochite is Imerys' trade name, in Latin letters.                                                                                 |
| kyanite, pyrophyllite                      | কায়ানাইট; পাইরোফিলাইট                                       | As the records. "or refractory" is "বা তাপসহ উপাদান", the glossary's তাপসহ.                                                                              |
| ice water, boiling water (fit tests)       | বরফ পানি; ফুটন্ত পানি                                         | As the clay guide ("ফুটন্ত পানি থেকে বরফ পানি (BWIW)"). IWCT, BWIW and GBBT kept.                                                                          |
| pressure cooker, autoclave                 | প্রেশার কুকার; অটোক্লেভ                                        | অটোক্লেভ as the clay guide.                                                                                                                               |
| bend test (GBBT)                           | বাঁক পরীক্ষা                                                  | "গ্লেজ-বডি বাঁক পরীক্ষা (GBBT)"; বাঁক as `vitrification.bowMm`. No source.                                                                                   |
| fit result: passed, crazed, shivered       | সফল; ক্রেজিং হওয়া; শিভারিং হওয়া                              | Agree with ফলাফল, as the clay guide ("সফল, ক্রেজিং হওয়া ও শিভারিং হওয়া") and `recipeFit.benchmark.*`.                                                     |
