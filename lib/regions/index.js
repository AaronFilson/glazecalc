'use strict';

// Where a potter works: the regions Glazecalc knows, and what each one sets
// by default (docs/i18n-plan.md). The language of the page is a separate
// choice; a region decides the number and date conventions, the temperature
// scale, whether cones are the usual way to fire, and which standard
// materials are sold there. Shared by the server (to check a saved choice)
// and the browser.
//
//   code         ISO 3166-1 alpha-2
//   name         in English, for now
//   languages    official languages there, BCP 47, the most used first
//   eu           a member of the European Union
//   temperature  'F' or 'C'
//   cones        'orton' where potters usually fire to Orton cones,
//                'temperature' where they usually fire by a controller's
//                temperature (most of the EU, where Orton cones are sold
//                but not the norm), 'sk' where they fire to SK cones (JIS R 8101,
//                Japan)
//   library      the standard library's region filter: US, UK, EU, AU or JP
//   density      how glaze density is read: 'sg' (specific gravity), or
//                'baume' (degrees Baumé, read from a hydrometer, as in Italy)
//   currency     the money a potter there prices materials in (ISO 4217): the
//                default for an account's one currency (cost per batch); the
//                euro for the euro area, Bulgaria's since 1 January 2026

const region = (code, name, languages, eu, extra = {}) => ({
  code,
  name,
  languages,
  eu,
  temperature: 'C',
  cones: eu ? 'temperature' : 'orton',
  density: 'sg',
  library: eu ? 'EU' : code,
  currency: eu ? 'EUR' : '',
  ...extra
});

const REGIONS = [
  region('US', 'United States', ['en'], false, { temperature: 'F', currency: 'USD' }),
  region('GB', 'United Kingdom', ['en'], false, { library: 'UK', currency: 'GBP' }),
  region('AU', 'Australia', ['en'], false, { currency: 'AUD' }),
  region('NZ', 'New Zealand', ['en'], false, { library: 'AU', currency: 'NZD' }),
  region('AT', 'Austria', ['de'], true),
  region('BE', 'Belgium', ['nl', 'fr', 'de'], true),
  region('BG', 'Bulgaria', ['bg'], true),
  region('HR', 'Croatia', ['hr'], true),
  region('CY', 'Cyprus', ['el'], true),
  region('CZ', 'Czechia', ['cs'], true, { currency: 'CZK' }),
  region('DK', 'Denmark', ['da'], true, { currency: 'DKK' }),
  region('EE', 'Estonia', ['et'], true),
  region('FI', 'Finland', ['fi', 'sv'], true),
  region('FR', 'France', ['fr'], true),
  region('DE', 'Germany', ['de'], true),
  region('GR', 'Greece', ['el'], true),
  region('HU', 'Hungary', ['hu'], true, { currency: 'HUF' }),
  // English-speaking, and served by the UK's suppliers as much as the EU's: Orton cones,
  // and the UK's library, since its shops sell the UK's frits and feldspars.
  region('IE', 'Ireland', ['en', 'ga'], true, { cones: 'orton', library: 'UK' }),
  region('IT', 'Italy', ['it'], true, { density: 'baume' }),
  region('LV', 'Latvia', ['lv'], true),
  region('LT', 'Lithuania', ['lt'], true),
  region('LU', 'Luxembourg', ['fr', 'de'], true),
  region('MT', 'Malta', ['mt', 'en'], true),
  region('NL', 'Netherlands', ['nl'], true),
  region('PL', 'Poland', ['pl'], true, { currency: 'PLN' }),
  region('PT', 'Portugal', ['pt'], true),
  region('RO', 'Romania', ['ro'], true, { currency: 'RON' }),
  region('SK', 'Slovakia', ['sk'], true),
  region('SI', 'Slovenia', ['sl'], true),
  region('ES', 'Spain', ['es', 'ca'], true),
  region('SE', 'Sweden', ['sv'], true, { currency: 'SEK' }),
  // East Asia (docs/asia-plan.md, Phase C). Japan fires by SK cones (JIS R 8101), with Orton
  // and temperature a setting away; potters' hydrometers there read Baumé. Its library lists its
  // own materials and, as before they were added, the US set (lib/recipe/library.js).
  region('JP', 'Japan', ['ja'], false, { cones: 'sk', density: 'baume', library: 'JP', currency: 'JPY' }),
  // Türkiye (docs/asia-plan.md, research_notes/Asia/turkey-verification-2026-10-14.md). Potters
  // fire by a controller's temperature (the national ceramics modules and the shops give °C;
  // Orton cones, sold there as "Seger piramidi", are a setting away) and read density as
  // litre weight, which is specific gravity in g/L. Its own materials are not in the library
  // yet, so it lists the EU set.
  region('TR', 'Türkiye', ['tr', 'ku'], false, { cones: 'temperature', library: 'EU', currency: 'TRY' }),
  // South Korea (docs/asia-plan.md, decisions 4 and 6; research_notes/Asia/
  // verification-KR-TW-SG-MY-2026-10-16.md). Fired by temperature until potters' practice there
  // is checked, with cones a setting away; its own materials are not in the library yet, so it
  // lists the US set.
  region('KR', 'South Korea', ['ko'], false, { cones: 'temperature', library: 'US', currency: 'KRW' }),
  // Taiwan (the same notes): as Korea, by temperature and with the US library until checked.
  region('TW', 'Taiwan', ['zh-Hant'], false, { cones: 'temperature', library: 'US', currency: 'TWD' }),
  // Singapore (the same notes), in English (decision 9). How potters there fire was not checked, so
  // by temperature, as for Korea and Taiwan; the US library.
  region('SG', 'Singapore', ['en', 'zh-Hans', 'ms', 'ta'], false, {
    cones: 'temperature',
    library: 'US',
    currency: 'SGD'
  }),
  // Malaysia (the same notes), as Singapore: in English (decision 9), by temperature, the US library.
  // Malay is the official language; English is widely used.
  region('MY', 'Malaysia', ['ms', 'en'], false, { cones: 'temperature', library: 'US', currency: 'MYR' }),
  // China (docs/asia-plan.md, decision 6; research_notes/Asia/regions-CN-HK-ID-TH-VN-PH-2026-10-16.md):
  // by temperature until potters' practice there is checked, as Korea and Taiwan; the US library.
  region('CN', 'China', ['zh-Hans'], false, { cones: 'temperature', library: 'US', currency: 'CNY' }),
  // Hong Kong (the same notes, decision 5): Traditional Chinese, written for Taiwan, and English, with
  // its own region data; numbers and dates as zh-Hant-HK and en-HK. Firing practice not researched,
  // so by temperature, as Singapore. Listed after Taiwan, so Traditional Chinese pages are still
  // prerendered for Taiwan.
  region('HK', 'Hong Kong', ['zh-Hant', 'en'], false, { cones: 'temperature', library: 'US', currency: 'HKD' }),
  // Indonesia and Thailand (the same notes): by temperature, not researched; the US library.
  region('ID', 'Indonesia', ['id'], false, { cones: 'temperature', library: 'US', currency: 'IDR' }),
  region('TH', 'Thailand', ['th'], false, { cones: 'temperature', library: 'US', currency: 'THB' }),
  // The Philippines (the same notes), in English (decision 9): Filipino and English are official.
  // Firing practice not researched, so by temperature; the US library.
  region('PH', 'Philippines', ['fil', 'ceb', 'en'], false, { cones: 'temperature', library: 'US', currency: 'PHP' }),
  // Vietnam (research_notes/Asia/region-VN-2026-10-17.md), in Vietnamese: firing practice not
  // researched, so by temperature; the US library; dates and numbers as vi-VN.
  region('VN', 'Vietnam', ['vi'], false, { cones: 'temperature', library: 'US', currency: 'VND' }),
  // The Indian subcontinent (docs/south-asia-mena-plan.md; scratch/round6/research/in-pk-bd.md), in
  // English first. India: Hindi and English are the Union's official languages. Its studio shops sell
  // Orton cones and label glazes by cone, and sell US frits and feldspars, so it fires by Orton cones
  // (the owner's decision, 2026-10-20), with temperature a setting away, and lists the US library.
  // Hindi and English, then the regional languages whose pages are written for India (wave I1:
  // Tamil, Marathi, Kannada; I2: Telugu, Gujarati, Malayalam; I3: Punjabi, Odia;
  // scratch/round8/in-langs/plan.md).
  region('IN', 'India', ['hi', 'en', 'ta', 'mr', 'kn', 'te', 'gu', 'ml', 'pa', 'or', 'as'], false, {
    cones: 'orton',
    library: 'US',
    currency: 'INR'
  }),
  // Pakistan (Urdu, national; English, official) and Bangladesh (Bengali): firing practice not
  // researched, so by temperature; the US library.
  region('PK', 'Pakistan', ['ur', 'pa-Arab', 'sd', 'en'], false, {
    cones: 'temperature',
    library: 'US',
    currency: 'PKR'
  }),
  region('BD', 'Bangladesh', ['bn'], false, { cones: 'temperature', library: 'US', currency: 'BDT' }),
  // Egypt and North Africa, and the United Arab Emirates (scratch/round6/research/eg-ae-ma-dz.md):
  // firing practice not researched, so by temperature; the US library (the UAE's one shop with a
  // raw-materials list sells US materials). Arabic pages are written for Egypt, listed first of the
  // Arabic-speaking regions (client/app/core/first-render.ts). Morocco and Algeria list French after
  // Arabic, so French pages are still written for France.
  region('EG', 'Egypt', ['ar'], false, { cones: 'temperature', library: 'US', currency: 'EGP' }),
  region('AE', 'United Arab Emirates', ['ar', 'en'], false, { cones: 'temperature', library: 'US', currency: 'AED' }),
  region('MA', 'Morocco', ['ar', 'fr'], false, { cones: 'temperature', library: 'US', currency: 'MAD' }),
  region('DZ', 'Algeria', ['ar', 'fr'], false, { cones: 'temperature', library: 'US', currency: 'DZD' }),
  // Sri Lanka and Nepal (docs/south-asia-mena-plan.md, C3; scratch/round8/india-data/report.md), in
  // their own languages, Sinhala and Nepali live since round 9 (wave I4), Tamil and English beside them. Firing practice not researched, so by
  // temperature, as Pakistan and Bangladesh; the US library. Listed after the earlier regions, so Tamil
  // pages are still written for India and English pages for no region.
  region('LK', 'Sri Lanka', ['si', 'ta', 'en'], false, { cones: 'temperature', library: 'US', currency: 'LKR' }),
  region('NP', 'Nepal', ['ne', 'en'], false, { cones: 'temperature', library: 'US', currency: 'NPR' }),
  // Latin America's first (round 10, scratch/round10/c-africa-latam/plan.md, L0; the lead's defaults of
  // 2026-10-31). Mexico and Brazil fire by Orton cones in °C: Orton cones are sold and taught there beside
  // °C (to be checked against the shops' catalogues); the others by temperature until their practice is
  // checked. Mexico, Argentina and Chile read Latin American Spanish, live since wave L1, so Spanish pages
  // are still written for Spain; Brazil reads Brazilian Portuguese, live since wave L1 (the owner approved
  // its standard sign-up notice on 2026-11-01), while Angola and Mozambique keep Portugal's. Chile's peso
  // has no minor unit: Intl writes it without decimals. Puerto Rico is no region of its own: it takes the
  // United States' data. Colombia and Peru wait: no emergency number was confirmed on an official page
  // (scratch/round10/c-africa-latam/emergency-sources.md), and every region must show one.
  region('MX', 'Mexico', ['es-419'], false, { cones: 'orton', library: 'US', currency: 'MXN' }),
  region('BR', 'Brazil', ['pt-BR'], false, { cones: 'orton', library: 'US', currency: 'BRL' }),
  region('AR', 'Argentina', ['es-419'], false, { cones: 'temperature', library: 'US', currency: 'ARS' }),
  region('CL', 'Chile', ['es-419'], false, { cones: 'temperature', library: 'US', currency: 'CLP' }),
  // Africa's next (the same plan), in English first, as most potters there read it ("Africa is often a region
  // before it is a language", docs/i18n-plan.md), with the languages of their later waves after it. South
  // Africa fires by Orton cones in °C, as Mexico and Brazil do; the others by temperature until checked. The
  // US library everywhere. Nigeria and Ethiopia wait, as Colombia and Peru do.
  region('ZA', 'South Africa', ['en', 'af', 'zu', 'xh', 'st'], false, {
    cones: 'orton',
    library: 'US',
    currency: 'ZAR'
  }),
  region('KE', 'Kenya', ['en', 'sw', 'ki'], false, { cones: 'temperature', library: 'US', currency: 'KES' }),
  region('GH', 'Ghana', ['en', 'ak'], false, { cones: 'temperature', library: 'US', currency: 'GHS' }),
  // Round 11's (scratch/round11/a-regions/plan.md, batch A5): the regions whose emergency number was read on an
  // official page on 2026-11-02, by temperature with the US library, as round 10's. Nigeria is the first region
  // for Hausa, Yoruba and Igbo, so their pages are written for Nigeria; Ecuador the first for Quechua (Kichwa
  // readers there see Southern Quechua). Rwanda and Cameroon list French after English or as their own, after
  // France, so French pages are still written for France. Ethiopia, Tanzania, Peru, Bolivia and the others wait.
  region('NG', 'Nigeria', ['en', 'ha', 'yo', 'ig'], false, { cones: 'temperature', library: 'US', currency: 'NGN' }),
  region('UG', 'Uganda', ['en', 'sw', 'lg'], false, { cones: 'temperature', library: 'US', currency: 'UGX' }),
  region('EC', 'Ecuador', ['es-419', 'qu'], false, { cones: 'temperature', library: 'US', currency: 'USD' }),
  region('CO', 'Colombia', ['es-419'], false, { cones: 'temperature', library: 'US', currency: 'COP' }),
  region('CR', 'Costa Rica', ['es-419'], false, { cones: 'temperature', library: 'US', currency: 'CRC' }),
  region('UY', 'Uruguay', ['es-419'], false, { cones: 'temperature', library: 'US', currency: 'UYU' }),
  region('PY', 'Paraguay', ['es-419'], false, { cones: 'temperature', library: 'US', currency: 'PYG' }),
  region('GT', 'Guatemala', ['es-419'], false, { cones: 'temperature', library: 'US', currency: 'GTQ' }),
  region('RW', 'Rwanda', ['en', 'fr', 'rw'], false, { cones: 'temperature', library: 'US', currency: 'RWF' }),
  region('ZW', 'Zimbabwe', ['en', 'sn'], false, { cones: 'temperature', library: 'US', currency: 'ZWG' }),
  region('BW', 'Botswana', ['en'], false, { cones: 'temperature', library: 'US', currency: 'BWP' }),
  region('CI', "Côte d'Ivoire", ['fr'], false, { cones: 'temperature', library: 'US', currency: 'XOF' }),
  region('CM', 'Cameroon', ['fr', 'en'], false, { cones: 'temperature', library: 'US', currency: 'XAF' }),
  // Round 15b (docs/round-15b-regions.md): Ukraine and Armenia use EU materials in °C; Israel uses Orton cones
  // with the US library; Iraq uses temperature with US; Iran and Syria use temperature with EU (US trade sanctions).
  region('UA', 'Ukraine', ['uk'], false, { cones: 'temperature', library: 'EU', currency: 'UAH' }),
  region('IL', 'Israel', ['he', 'ar'], false, { cones: 'orton', library: 'US', currency: 'ILS' }),
  region('AM', 'Armenia', ['hy'], false, { cones: 'temperature', library: 'EU', currency: 'AMD' }),
  region('IQ', 'Iraq', ['ar', 'ckb', 'ku'], false, { cones: 'temperature', library: 'US', currency: 'IQD' }),
  region('IR', 'Iran', ['fa', 'ckb'], false, { cones: 'temperature', library: 'EU', currency: 'IRR' }),
  region('SY', 'Syria', ['ar', 'ku'], false, { cones: 'temperature', library: 'EU', currency: 'SYP' }),
  // Round 16 Phase 0 (docs/round-16-regions.md): EAEU/Central Asia & Afghanistan, all °C with the EU library.
  region('RU', 'Russia', ['ru'], false, { cones: 'temperature', library: 'EU', currency: 'RUB' }),
  region('KZ', 'Kazakhstan', ['kk', 'ru'], false, { cones: 'temperature', library: 'EU', currency: 'KZT' }),
  region('UZ', 'Uzbekistan', ['uz', 'ru'], false, { cones: 'temperature', library: 'EU', currency: 'UZS' }),
  region('TJ', 'Tajikistan', ['tg', 'ru'], false, { cones: 'temperature', library: 'EU', currency: 'TJS' }),
  region('AF', 'Afghanistan', ['fa-AF', 'ps'], false, { cones: 'temperature', library: 'EU', currency: 'AFN' }),
  // Round 17 Phase 0 (docs/round-17-regions.md): Ethiopia, Madagascar, DR Congo, Myanmar, Cambodia, Azerbaijan.
  // MG and CD list 'fr' after 'FR' above so French stays written for France; ET gives live Amharic its home region.
  region('ET', 'Ethiopia', ['am', 'om', 'ti'], false, { cones: 'temperature', library: 'US', currency: 'ETB' }),
  region('MG', 'Madagascar', ['mg', 'fr'], false, { cones: 'temperature', library: 'EU', currency: 'MGA' }),
  region('CD', 'DR Congo', ['fr', 'ln'], false, { cones: 'temperature', library: 'EU', currency: 'CDF' }),
  region('MM', 'Myanmar', ['my'], false, { cones: 'temperature', library: 'US', currency: 'MMK' }),
  region('KH', 'Cambodia', ['km'], false, { cones: 'temperature', library: 'US', currency: 'KHR' }),
  region('AZ', 'Azerbaijan', ['az'], false, { cones: 'temperature', library: 'EU', currency: 'AZN' }),
  // Round 18 Phase 0 (docs/round-18-regions.md): Senegal, Mali, Guinea, Haiti, Serbia, Albania, Kosovo, Eritrea, Lesotho.
  region('SN', 'Senegal', ['fr', 'wo', 'ff'], false, { cones: 'temperature', library: 'EU', currency: 'XOF' }),
  region('ML', 'Mali', ['bm', 'fr', 'ff'], false, { cones: 'temperature', library: 'EU', currency: 'XOF' }),
  region('GN', 'Guinea', ['fr', 'ff'], false, { cones: 'temperature', library: 'EU', currency: 'GNF' }),
  region('HT', 'Haiti', ['ht', 'fr'], false, { cones: 'temperature', library: 'US', currency: 'HTG' }),
  region('RS', 'Serbia', ['sr', 'sr-Latn'], false, { cones: 'temperature', library: 'EU', currency: 'RSD' }),
  region('AL', 'Albania', ['sq'], false, { cones: 'temperature', library: 'EU', currency: 'ALL' }),
  region('XK', 'Kosovo', ['sq', 'sr', 'sr-Latn'], false, { cones: 'temperature', library: 'EU', currency: 'EUR' }),
  region('ER', 'Eritrea', ['ti'], false, { cones: 'temperature', library: 'EU', currency: 'ERN' }),
  region('LS', 'Lesotho', ['st', 'en'], false, { cones: 'temperature', library: 'US', currency: 'LSL' }),
  // Round 19 Phase 0 (docs/round-19-regions.md): Norway (EEA), Georgia, Belarus, Bosnia and Herzegovina,
  // North Macedonia, Turkmenistan, Mongolia, and Kyrgyzstan. RU, HR, RS and AL precede these so their
  // existing languages keep their prerendered home regions.
  region('NO', 'Norway', ['nb'], false, { cones: 'temperature', library: 'EU', currency: 'NOK' }),
  region('GE', 'Georgia', ['ka'], false, { cones: 'temperature', library: 'EU', currency: 'GEL' }),
  region('BY', 'Belarus', ['be', 'ru'], false, { cones: 'temperature', library: 'EU', currency: 'BYN' }),
  region('BA', 'Bosnia and Herzegovina', ['bs', 'hr', 'sr', 'sr-Latn'], false, {
    cones: 'temperature',
    library: 'EU',
    currency: 'BAM'
  }),
  region('MK', 'North Macedonia', ['mk', 'sq'], false, { cones: 'temperature', library: 'EU', currency: 'MKD' }),
  region('TM', 'Turkmenistan', ['tk'], false, { cones: 'temperature', library: 'EU', currency: 'TMT' }),
  region('MN', 'Mongolia', ['mn'], false, { cones: 'temperature', library: 'US', currency: 'MNT' }),
  region('KG', 'Kyrgyzstan', ['ky', 'ru'], false, { cones: 'temperature', library: 'EU', currency: 'KGS' })
];

const REGION_CODES = REGIONS.map((r) => r.code);

/**
 * Named number and date formats a potter may choose over their language and
 * region's: each is a BCP 47 locale the browser's Intl APIs know.
 */
const FORMAT_LOCALES = [
  'en-US',
  'en-GB',
  'en-IE',
  'en-AU',
  'en-NZ',
  'bg-BG',
  'cs-CZ',
  'da-DK',
  'de-DE',
  'de-AT',
  'el-GR',
  'es-ES',
  'et-EE',
  'fi-FI',
  'fr-FR',
  'fr-BE',
  'ga-IE',
  'hr-HR',
  'hu-HU',
  'it-IT',
  'lt-LT',
  'lv-LV',
  'mt-MT',
  'nl-NL',
  'nl-BE',
  'pl-PL',
  'pt-PT',
  'ro-RO',
  'sk-SK',
  'sl-SI',
  'sv-SE',
  'sv-FI',
  // East and Southeast Asia, ahead of their languages and regions (docs/asia-plan.md).
  // Chinese keeps its script: Traditional and Simplified write dates and names differently.
  'ja-JP',
  'ko-KR',
  'zh-Hans-CN',
  'zh-Hans-SG',
  'zh-Hans-MY',
  'zh-Hant-TW',
  'zh-Hant-HK',
  'th-TH',
  'vi-VN',
  'id-ID',
  'tr-TR',
  'en-SG',
  'en-HK',
  'en-MY',
  'en-PH',
  // The Indian subcontinent and the Arabic-speaking countries, ahead of their languages and
  // regions (docs/i18n-plan.md, Digits): each writes its digits as DIGITS below records.
  'hi-IN',
  'en-IN',
  'ta-IN',
  'mr-IN',
  'kn-IN',
  'te-IN',
  'gu-IN',
  'ml-IN',
  'pa-IN',
  'or-IN',
  'ur-PK',
  'en-PK',
  'bn-BD',
  'ar-EG',
  'ar-AE',
  'ar-MA',
  'ar-DZ',
  'ar-IQ',
  'ar-JO',
  'fr-MA',
  'fr-DZ',
  'si-LK',
  'ta-LK',
  'ne-NP',
  // Latin America and Africa (round 10), ahead of their languages: one Latin American Spanish and each
  // region's own, Brazil's Portuguese, and the English and languages of the African regions that every
  // browser tested has data for (Hausa, Yoruba, Zulu, Igbo, Somali and Quechua are written from Node's data
  // on their own pages, but are not offered as a format to choose).
  'es-419',
  'es-MX',
  'es-AR',
  'es-CL',
  'pt-BR',
  'en-ZA',
  'af-ZA',
  'en-KE',
  'sw-KE',
  'en-GH',
  // Round 11's regions: those Chromium 156, Firefox 157 and WebKit 27.2 write as Node does
  // (scratch/round11/a-regions/a5-intl-check.mjs, 2026-11-02); Hausa, Yoruba, Igbo and Quechua as before.
  'en-NG',
  'en-UG',
  'sw-UG',
  'es-EC',
  'es-CO',
  'es-CR',
  'es-UY',
  'es-PY',
  'es-GT',
  'en-RW',
  'fr-RW',
  'en-ZW',
  'en-BW',
  'fr-CI',
  'fr-CM',
  'en-CM',
  // Round 15b (docs/round-15b-regions.md; ar-IQ is already listed above).
  'uk-UA',
  'he-IL',
  'hy-AM',
  'ar-SY',
  'fa-IR',
  // Round 16 Phase 0 (docs/round-16-prep.md).
  'ca-ES',
  'ru-RU',
  'kk-KZ',
  'uz-UZ',
  'tg-TJ',
  'fa-AF',
  'ps-AF',
  // Round 17 Phase 0 (docs/round-17-prep.md).
  'am-ET',
  'om-ET',
  'mg-MG',
  'fr-CD',
  'my-MM',
  'km-KH',
  'az-AZ',
  // Round 18 Phase 0 (docs/round-18-prep.md).
  'fr-SN',
  'fr-ML',
  'fr-GN',
  'fr-HT',
  'sr-RS',
  'sr-Latn-RS',
  'sq-AL',
  'sq-XK',
  'en-LS',
  'ti-ER',
  // Round 19 Phase 0 (docs/round-19-prep.md & docs/round-19-regions.md).
  'ms-MY',
  'ms-SG',
  'nb-NO',
  'ka-GE',
  'be-BY',
  'bs-BA',
  'mk-MK',
  'tk-TM',
  'mn-MN',
  'ky-KG'
];

const { languageFor } = require('./languages');

const regionFor = (code) => REGIONS.find((r) => r.code === code);

/**
 * The language of a page, as numbers and dates are written in it: its
 * language and script, without its region (zh-Hant, pt for pt-PT, en for
 * the pseudo-locale en-XA). The script stays, since Traditional Chinese read
 * in China is still written as in Taiwan, not as zh-CN.
 */
const writtenLanguage = (code) => {
  const known = languageFor(code);
  if (known && known.base) return known.base;
  try {
    const { language, script } = new Intl.Locale(code);
    return script ? language + '-' + script : language;
  } catch {
    return 'en';
  }
};

/**
 * The region a language Glazecalc knows is written for, where its code names one: PT for pt-PT, BR for
 * pt-BR, 419 (Latin America) for es-419. None for a pseudo-locale (en-XA is English) or a code not known.
 */
const ownRegion = (code) => {
  const known = languageFor(code);
  if (!known || known.base) return undefined;
  try {
    return new Intl.Locale(code).region;
  } catch {
    return undefined;
  }
};

/**
 * The calendars dates may be shown in (the Calendar setting, docs/asia-plan.md
 * Phase E item 1), as Intl names them: the Gregorian, the default everywhere;
 * the Thai Buddhist era (2569); and Japan's eras (令和8年). Only dates shown
 * change: dates typed stay in the browser's Gregorian date fields, and are
 * saved as YYYY-MM-DD.
 */
const CALENDARS = ['gregory', 'buddhist', 'japanese'];

/**
 * The digits numbers may be shown in (the Digits setting, docs/i18n-plan.md):
 * as usual where the reader is ('auto', the default: Arabic in Egypt writes
 * ١٢٣, Arabic in Morocco 123), always 0–9 ('western'), or the digits of the
 * language's own script where it has them ('native': Hindi's १२३, Arabic's
 * ١٢٣ in Morocco too). Typed numbers may use any of them (lib/recipe/numbers.js).
 */
const DIGIT_CHOICES = ['auto', 'western', 'native'];

/**
 * The digits each language is written with where they are not 0–9, as Intl's
 * numbering systems name them, so that no browser's own CLDR decides them:
 *   usual    the language's default where no region below says otherwise
 *            (0–9, latn, when not given)
 *   regions  the countries whose default differs from usual
 *   native   its script's own digits, for the Digits setting's 'native'
 * The defaults are CLDR 48's, as Node 24's ICU 78 has them, for every
 * language Glazecalc offers or plans (server/test/regions_tests.ts checks
 * them against Intl): Arabic-Indic in Egypt, Iraq, Jordan, the Gulf but the
 * UAE, and the other countries listed; 0–9 in the UAE and the Maghreb (Morocco,
 * Algeria, Tunisia) and by default; Bengali's own in Bangladesh and India;
 * Devanagari for Marathi and Nepali; 0–9 for Hindi, Tamil, Sinhala and Urdu in
 * Pakistan; Extended Arabic-Indic for Urdu in India, and for Punjabi in
 * Pakistan, which writes it in Shahmukhi. Sinhala's own digits (Sinhala Lith)
 * are historical, and Chinese, Japanese and Korean write their figures 0–9,
 * so none of those has a native choice. Any other language is written 0–9.
 */
const ARABIC_INDIC = 'BH DJ EG ER IL IQ JO KM KW LB MR OM PS QA SA SD SO SS SY TD YE'.split(' ');
const DIGITS = {
  ar: { native: 'arab', regions: Object.fromEntries(ARABIC_INDIC.map((code) => [code, 'arab'])) },
  as: { usual: 'beng', native: 'beng' },
  bn: { usual: 'beng', native: 'beng' },
  ckb: { usual: 'arab', native: 'arab' },
  fa: { usual: 'arabext', native: 'arabext' },
  gu: { native: 'gujr' },
  hi: { native: 'deva' },
  km: { native: 'khmr' },
  kn: { native: 'knda' },
  ml: { native: 'mlym' },
  mr: { usual: 'deva', native: 'deva' },
  my: { usual: 'mymr', native: 'mymr' },
  ne: { usual: 'deva', native: 'deva' },
  or: { native: 'orya' },
  pa: { native: 'guru', regions: { PK: 'arabext' } },
  'pa-Arab': { usual: 'arabext', native: 'arabext' },
  ps: { usual: 'arabext', native: 'arabext' },
  sd: { usual: 'arab', native: 'arab', regions: { IN: 'latn' } },
  ta: { native: 'tamldec' },
  te: { native: 'telu' },
  th: { native: 'thai' },
  ur: { native: 'arabext', regions: { IN: 'arabext' } },
  uz: { regions: { AF: 'arabext' } }
};

/**
 * The numbering system a locale's numbers are shown in, by the Digits setting:
 * latn (0–9), arab (١٢٣), deva (१२३) and so on, as Intl names them. A region
 * whose usual digits are not 0–9 keeps them as its native ones (Urdu in India,
 * Punjabi in Pakistan); otherwise native is the language's script's.
 */
function numberingSystemFor(locale, digits = 'auto') {
  if (digits === 'western') return 'latn';
  let tag;
  try {
    tag = new Intl.Locale(locale);
  } catch {
    return 'latn';
  }
  const known = (tag.script && DIGITS[tag.language + '-' + tag.script]) ?? DIGITS[tag.language] ?? {};
  const usual = known.regions?.[tag.region] ?? known.usual ?? 'latn';
  if (digits === 'native') return usual !== 'latn' ? usual : (known.native ?? 'latn');
  return usual;
}

/**
 * The locale for numbers and dates: the one chosen, or else the page's
 * language with the region's conventions (en with DE gives en-DE: English,
 * with a decimal comma; zh-Hant with IE gives zh-Hant-IE), or the language
 * alone where no region is chosen. Portuguese is always European
 * Portuguese, since bare pt means Brazil's, but for a language written for
 * a region of its own, which takes that region's where none is chosen
 * (pt-BR, es-419; pt-PT as before). The locale always names its
 * calendar and its digits (en-US-u-ca-gregory-nu-latn, ar-EG-u-ca-gregory-nu-arab,
 * th-TH-u-ca-buddhist-nu-latn), so they never depend on the browser's own CLDR,
 * and the prerendered page and the browser's first render write the same. A
 * language that pins its digits (the pseudo-locale ar-XD, Arabic-Indic) keeps
 * them while the Digits setting is the usual: ar-u-ca-gregory-nu-arab.
 */
const formatLocaleFor = function (language, regionCode, format, calendar, digits) {
  let locale;
  if (format && format !== 'auto') {
    locale = format;
  } else {
    const lang = writtenLanguage(language || 'en');
    if (regionFor(regionCode)) locale = lang + '-' + regionCode;
    else locale = ownRegion(language) ? lang + '-' + ownRegion(language) : lang === 'pt' ? 'pt-PT' : lang;
    const ownDigits = (languageFor(language) || {}).digits;
    if (ownDigits) locale = new Intl.Locale(locale, { numberingSystem: ownDigits }).toString();
  }
  return pinned(
    locale,
    CALENDARS.includes(calendar) ? calendar : 'gregory',
    DIGIT_CHOICES.includes(digits) ? digits : 'auto'
  );
};

/**
 * The locale with its calendar and digits named. Gregorian is the default
 * everywhere, Thai too, which Intl writes in the Buddhist era (2569) unless
 * told. A locale that names its own calendar or digits keeps them unless
 * another calendar, or digits other than the usual, are chosen.
 */
function pinned(locale, calendar, digits) {
  try {
    const tag = new Intl.Locale(locale);
    return new Intl.Locale(tag, {
      calendar: calendar === 'gregory' ? (tag.calendar ?? calendar) : calendar,
      numberingSystem: digits === 'auto' && tag.numberingSystem ? tag.numberingSystem : numberingSystemFor(tag, digits)
    }).toString();
  } catch {
    return locale;
  }
}

/** The currencies an account may price materials in: each region's, once, in the regions' order. */
const CURRENCIES = [...new Set(REGIONS.map((r) => r.currency))];

/**
 * The currency to price in when none is chosen: the region's, or else that of
 * the region in the locale numbers are written in (de-DE gives the euro), or
 * else the US dollar.
 */
const currencyFor = (regionCode, locale) => {
  const chosen = regionFor(regionCode);
  if (chosen) return chosen.currency;
  try {
    const fromLocale = regionFor(new Intl.Locale(locale || 'en').region);
    if (fromLocale) return fromLocale.currency;
  } catch {
    // Not a locale: the default.
  }
  return 'USD';
};

module.exports = {
  REGIONS,
  REGION_CODES,
  FORMAT_LOCALES,
  CALENDARS,
  DIGIT_CHOICES,
  CURRENCIES,
  regionFor,
  formatLocaleFor,
  numberingSystemFor,
  currencyFor
};
