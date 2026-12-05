'use strict';

const { textKey } = require('./languages');

// Who to call, by region (docs/i18n-plan.md): emergency numbers, poison
// lines and animal poison lines. These are facts that differ by country,
// change, and can hurt someone when wrong, so each one carries the page it
// was read on, the date it was checked and a status:
//
//   verified    read on the centre's own page or an official health or
//               government page
//   extract     seen only in a search engine's extract of an official page,
//               which blocked automated reading: to be checked by hand
//   unverified  a lead only
//
// Only verified entries are shown. (Vietnam's emergency numbers were shown as
// "reported", listed on official pages without their roles, from 2026-10-17
// until their roles were read on official pages on 2026-10-19.) Translators
// never touch the digits: the guides take them from here. Checked against the research in
// research_notes/Internationalizing glazecalc for EU languages/eu_poison_centres.md
// and Glazing guides for new potters/children_and_pets.md.
//
//   number   as people there write it; tel for the link (E.164, or the short
//            number where it is dialled as it is, with # written %23)
//   also     another number for the same line, as written; alsoTel, where
//            given, its link (Morocco's poison centre's 0801 number answers
//            only in Morocco, its other number from anywhere)
//   who      'public', or 'children' where only children's calls are taken

const CHECKED = '2026-10-08';
const line = (name, number, tel, status, source, extra = {}) => ({
  name,
  number,
  tel,
  who: 'public',
  status,
  source,
  checked: CHECKED,
  ...extra
});
const EU_112 = line('Emergency', '112', '112', 'verified', 'https://digital-strategy.ec.europa.eu/en/policies/112', {
  note: 'Free from any phone in the EU.'
});

const SAFETY = {
  US: {
    emergency: [
      line(
        'Emergency',
        '911',
        '911',
        'verified',
        'https://911info.wa.gov/uploads/1/5/3/3/153301440/international_visitor_messaging_for_translations_es-us.pdf'
      )
    ],
    poison: [
      line('Poison Help', '1-800-222-1222', '+18002221222', 'verified', 'https://poisoncenters.org/', {
        hours: '24/7, free',
        note: 'Connects you to your regional poison center.',
        online: { name: 'webPOISONCONTROL', url: 'https://www.poison.org/' }
      })
    ],
    animals: [
      line(
        'ASPCA Animal Poison Control',
        '(888) 426-4435',
        '+18884264435',
        'verified',
        'https://www.aspca.org/pet-care/animal-poison-control',
        { hours: '24/7', fee: 'A fee may apply.' }
      ),
      line('Pet Poison Helpline', '(855) 764-7661', '+18557647661', 'verified', 'https://www.petpoisonhelpline.com/', {
        hours: '24/7',
        fee: '$89 per incident.'
      })
    ]
  },
  GB: {
    emergency: [line('Emergency', '999', '999', 'verified', 'https://www.nhs.uk/conditions/poisoning/')],
    advice: [
      line('NHS 111', '111', '111', 'verified', 'https://www.nhs.uk/conditions/poisoning/', {
        note: 'There is no public poisons line in the UK: NHS 111 (NHS 24 in Scotland) gives advice, and 999 is for an emergency.'
      })
    ],
    poison: [],
    animals: [
      line('Animal PoisonLine', '01202 509 000', '+441202509000', 'verified', 'https://www.animalpoisonline.co.uk/', {
        hours: '24 hours',
        fee: '£35 weekdays 8am to 8pm, £45 at other times.'
      })
    ]
  },
  AU: {
    emergency: [line('Emergency', '000', '000', 'verified', 'https://www.healthdirect.gov.au/poisoning')],
    poison: [
      line(
        'Poisons Information Centre',
        '13 11 26',
        '131126',
        'verified',
        'https://www.healthdirect.gov.au/poisoning',
        {
          hours: '24 hours, Australia-wide'
        }
      )
    ],
    animals: [
      line('Animal Poisons Helpline', '1300 869 738', '1300869738', 'verified', 'https://animalpoisons.com.au/', {
        hours: '24/7',
        fee: 'From $75 AUD.'
      })
    ]
  },
  NZ: {
    emergency: [
      line(
        'Emergency',
        '111',
        '111',
        'verified',
        'https://www.newzealand.com/au/feature/new-zealand-emergency-information-and-contacts/'
      )
    ],
    poison: [
      line('National Poisons Centre', '0800 764 766', '0800764766', 'verified', 'https://www.poisons.co.nz/', {
        hours: '24/7, free'
      })
    ],
    animals: [
      line('Animal Poisons Helpline', '0800 869 738', '0800869738', 'verified', 'https://animalpoisons.com.au/', {
        fee: 'Charges apply.',
        note: 'Or call your vet.'
      })
    ]
  },
  AT: {
    emergency: [EU_112],
    poison: [
      line(
        'Vergiftungsinformationszentrale (VIZ)',
        '01 406 43 43',
        '+4314064343',
        'verified',
        'https://goeg.at/Vergiftungsinformation',
        {
          hours: '24 hours'
        }
      )
    ],
    advice: [line('Gesundheitsnummer 1450', '1450', '1450', 'verified', 'https://1450.at/')]
  },
  BE: {
    emergency: [EU_112],
    poison: [
      line(
        'Antigifcentrum / Centre Antipoisons',
        '070 245 245',
        '+3270245245',
        'verified',
        'https://www.centreantipoisons.be/a-propos-de-nous/',
        {
          hours: '24/7, free',
          animals: 'Pet questions weekdays 8:00 to 16:00, weekends 10:00 to 16:00.'
        }
      )
    ]
  },
  BG: {
    emergency: [EU_112],
    poison: [
      line(
        'Emergency number for poisonings',
        '+359 2 9154 233',
        '+35929154233',
        'unverified',
        'https://www.moew.government.bg/en/prevention/chemicals/classification-clp/emergency-number/',
        { note: 'Listed as an "emergency number/fax"; whether the public may call it is not stated.' }
      )
    ]
  },
  HR: {
    emergency: [EU_112],
    poison: [
      line(
        'Centar za kontrolu otrovanja',
        '01 2348 342',
        '+38512348342',
        'verified',
        'https://www.imi.hr/hr/centar-za-kontrolu-otrovanja/',
        {
          hours: '24 hours'
        }
      )
    ]
  },
  CY: { emergency: [EU_112], poison: [line('Poison centre', '1401', '1401', 'unverified', '')] },
  CZ: {
    emergency: [EU_112],
    poison: [
      line(
        'Toxikologické informační středisko',
        '224 91 92 93',
        '+420224919293',
        'verified',
        'https://tis-cz.cz/index.php/informace-o-stredisku/kontakty',
        {
          hours: '24 hours',
          animals: 'Also for animals.',
          also: '224 91 54 02'
        }
      )
    ]
  },
  DK: {
    emergency: [EU_112],
    poison: [
      line(
        'Giftlinjen',
        '82 12 12 12',
        '+4582121212',
        'verified',
        'https://www.sundhed.dk/borger/patienthaandbogen/akutte-sygdomme/foerstehjaelp/forgiftninger/naar-dit-barn-har-spist-giftige-planter/',
        { hours: '24 hours' }
      )
    ]
  },
  EE: {
    emergency: [EU_112],
    poison: [
      line('Mürgistusteabekeskus', '16662', '16662', 'verified', 'https://www.16662.ee/', {
        hours: '24/7, in Estonian, Russian and English',
        note: 'From abroad: +372 794 3794.'
      })
    ]
  },
  FI: {
    emergency: [EU_112],
    poison: [
      line(
        'Myrkytystietokeskus',
        '0800 147 111',
        '0800147111',
        'verified',
        'https://www.hus.fi/en/patient/hospitals-and-other-units/poison-information-center',
        {
          hours: '24 hours, free',
          also: '09 471 977'
        }
      )
    ],
    advice: [line('Medical helpline 116117', '116117', '116117', 'verified', 'https://www.116117.fi/')]
  },
  FR: {
    emergency: [EU_112],
    poison: [
      ['Paris', '01 40 05 48 48', '+33140054848', 'Île-de-France and overseas'],
      ['Angers', '02 41 48 21 21', '+33241482121', 'Bretagne, Centre-Val de Loire, Normandie, Pays de la Loire'],
      // The CHU de Bordeaux's page for its poison centre says it covers Aquitaine and Poitou-Charentes:
      // https://www.chu-bordeaux.fr/Les-services/Centre-Anti-Poison-et-de-toxicologie/D%C3%A9couvrir/
      ['Bordeaux', '05 56 96 40 80', '+33556964080', 'Aquitaine, Poitou-Charentes'],
      ['Lille', '08 00 59 59 59', '0800595959', 'Hauts-de-France'],
      ['Lyon', '04 72 11 69 11', '+33472116911', 'Auvergne-Rhône-Alpes'],
      ['Marseille', '04 91 75 25 25', '+33491752525', "Provence-Alpes-Côte d'Azur, Corse"],
      ['Nancy', '03 83 22 50 50', '+33383225050', 'Grand Est, Bourgogne-Franche-Comté'],
      ['Toulouse', '05 61 77 74 47', '+33561777447', 'Occitanie']
    ].map(([city, number, tel, regions]) =>
      line('Centre antipoison, ' + city, number, tel, 'verified', 'https://centres-antipoison.net/', {
        hours: '24/7',
        area: regions
      })
    ),
    animals: [
      line('CNITV (Lyon)', '04 78 87 10 40', '+33478871040', 'verified', 'https://www.cnitv.fr/Contact', {
        hours: '08:30 to midnight'
      }),
      line('CAPAE-Ouest (Nantes)', '02 40 68 77 40', '+33240687740', 'verified', 'https://www.cnitv.fr/Contact', {
        hours: '08:30 to midnight',
        fee: 'Free.'
      })
    ]
  },
  DE: {
    emergency: [EU_112],
    poison: [
      ['Berlin', '030 19240', '+493019240', 'Berlin, Brandenburg'],
      ['Bonn', '0228 19240', '+4922819240', 'Nordrhein-Westfalen'],
      ['Erfurt', '0361 730 730', '+49361730730', 'Mecklenburg-Vorpommern, Sachsen, Sachsen-Anhalt, Thüringen'],
      ['Freiburg', '0761 19240', '+4976119240', 'Baden-Württemberg'],
      ['Göttingen', '0551 19240', '+4955119240', 'Bremen, Hamburg, Niedersachsen, Schleswig-Holstein'],
      ['Mainz', '06131 19240', '+49613119240', 'Rheinland-Pfalz, Hessen, Saarland'],
      ['München', '089 19240', '+498919240', 'Bayern']
    ].map(([city, number, tel, states]) =>
      line(
        'Giftnotruf ' + city,
        number,
        tel,
        'verified',
        'https://www.bvl.bund.de/DE/Arbeitsbereiche/01_Lebensmittel/03_Verbraucher/09_InfektionenIntoxikationen/02_Giftnotrufzentralen/lm_LMVergiftung_giftnotrufzentralen_node.html',
        { hours: '24 hours', area: states }
      )
    ),
    advice: [line('Ärztlicher Bereitschaftsdienst 116117', '116117', '116117', 'verified', 'https://www.116117.de/')]
  },
  GR: {
    emergency: [EU_112],
    poison: [
      line(
        'Κέντρο Δηλητηριάσεων',
        '210 779 3777',
        '+302107793777',
        'verified',
        'https://www.moh.gov.gr/articles/health/dieythynsh-dhmosias-ygieinhs/metadotika-kai-mh-metadotika-noshmata/c388-egkyklioi/12444-enhmerwsh-toy-koinoy-sxetika-me-dhlhthriash-apo-aithyloglykolh-parafloy'
      )
    ]
  },
  HU: {
    emergency: [EU_112],
    poison: [
      line(
        'Egészségügyi Toxikológiai Tájékoztató Szolgálat (ETTSZ)',
        '06 80 20 11 99',
        '+3680201199',
        'verified',
        'https://nngyk.gov.hu/hu/veszelyes-novenyek/mergezo-novenyek.html',
        {
          hours: 'Day and night, free'
        }
      )
    ]
  },
  IE: {
    emergency: [EU_112],
    poison: [
      line(
        'National Poisons Information Centre',
        '01 809 2166',
        '+35318092166',
        'verified',
        'https://www.poisons.ie/',
        {
          hours: '8am to 10pm only',
          note: 'Outside those hours, call your doctor, or 112 or 999 in an emergency.'
        }
      )
    ]
  },
  IT: {
    emergency: [EU_112],
    poison: [
      line(
        'Centro Antiveleni Milano Niguarda',
        '02 6610 1029',
        '+390266101029',
        'verified',
        'https://www.centroantiveleni.org/',
        {
          hours: '24/7',
          animals: 'Also for animals.'
        }
      ),
      line(
        'Centro Antiveleni Pavia',
        '0382 24444',
        '+39038224444',
        'verified',
        'https://www.icsmaugeri.it/centro-antiveleni-cav-cnit',
        {
          hours: '24/7'
        }
      ),
      line(
        'Centro Antiveleni Bergamo',
        '800 883300',
        '800883300',
        'verified',
        'https://www.asst-pg23.it/2021/04/centro-antiveleni-nuovo-traguardo-500mila-consulenze',
        {
          hours: '24 hours, free'
        }
      ),
      line(
        'Centro Antiveleni Roma Gemelli',
        '06 305 4343',
        '+39063054343',
        'verified',
        'https://www.policlinicogemelli.it/centri-specializzati/centro-antiveleni/',
        {
          hours: '24/7',
          animals: 'Also for animals.'
        }
      )
    ]
  },
  LV: {
    emergency: [EU_112],
    poison: [
      line(
        'Saindēšanās un zāļu informācijas centrs',
        '67042473',
        '+37167042473',
        'verified',
        'https://aslimnica.lv/stacionari/gailezers/intensivas-terapijas-klinika/saindesanas-un-zalu-informacijas-centrs/',
        { hours: '24 hours' }
      )
    ]
  },
  LT: { emergency: [EU_112], poison: [line('Poison centre', '+370 5 236 2052', '+37052362052', 'unverified', '')] },
  LU: {
    emergency: [EU_112],
    poison: [
      line('Centre Antipoisons (Belgium)', '8002 5500', '80025500', 'verified', 'https://www.centreantipoisons.be/', {
        hours: '24 hours, free'
      })
    ]
  },
  MT: {
    emergency: [EU_112],
    poison: [
      // The centre's own pages give 08:00 to 20:00 for the public; EAPCCT's chart says 24 hours,
      // which holds only for doctors.
      line('Malta National Poisons Centre', '1774', '1774', 'verified', 'https://mnpc.gov.mt/en/faqs/general-faqs/', {
        hours: '08:00 to 20:00, every day',
        note: 'Outside those hours, go to a health centre or an emergency department.'
      })
    ]
  },
  NL: {
    emergency: [EU_112],
    poison: [],
    advice: [
      line('Your GP, or the out-of-hours GP post', '', '', 'verified', 'https://nvic.umcutrecht.nl/nvic/nl/', {
        note: 'There is no public poisons line in the Netherlands: the NVIC takes calls from professionals only.'
      })
    ]
  },
  PL: {
    emergency: [EU_112],
    poison: [
      line(
        'Ośrodek Informacji Toksykologicznej, Kraków',
        '12 411 99 99',
        '+48124119999',
        'verified',
        'https://www.su.krakow.pl/jednostki/oddzialy-kliniczne/oddzial-kliniczny-gastroenterologii-hepatologii-toksykologii-i-chorob-wewnetrznych',
        { hours: '24 hours' }
      )
    ]
  },
  PT: {
    emergency: [EU_112],
    poison: [
      line(
        'CIAV',
        '800 250 250',
        '800250250',
        'verified',
        // Read on SNS 24, the health ministry's portal; INEM's own page (with the
        // hours) answered only with a bot check, so the hours are left out.
        'https://www.sns24.gov.pt/pt/tema/intoxicacoes-e-envenenamentos/intoxicacoes/como-agir-em-caso-de-intoxicacao/'
      )
    ]
  },
  RO: {
    emergency: [EU_112],
    poison: [
      line('TOXAPEL', '021 210 62 82', '+40212106282', 'verified', 'https://www.spitaluldecopii.ro/', {
        who: 'children',
        hours: 'Non-stop',
        note: 'For children only; no line for adults was found.'
      })
    ]
  },
  SK: {
    emergency: [EU_112],
    poison: [
      line(
        'Národné toxikologické informačné centrum',
        '02/54 77 41 66',
        '+421254774166',
        'verified',
        'https://www.ntic.sk/',
        {
          hours: '24/7',
          animals: 'Also for animals.',
          also: '+421 911 166 066'
        }
      )
    ]
  },
  SI: {
    emergency: [EU_112],
    poison: [],
    advice: [
      line('Your own or duty doctor', '', '', 'verified', 'https://ktf.si/prva-pomoc/', {
        note: 'There is no public poisons line in Slovenia: the centre takes calls from professionals only.'
      })
    ]
  },
  ES: {
    emergency: [EU_112],
    poison: [
      line(
        'Servicio de Información Toxicológica',
        '91 562 04 20',
        '+34915620420',
        'verified',
        'https://www.mjusticia.gob.es/es/institucional/organismos/instituto-nacional/servicios/servicio-informacion/servicio-informacion1',
        { hours: '24 hours, every day' }
      )
    ]
  },
  SE: {
    emergency: [EU_112],
    poison: [
      line('Giftinformationscentralen', '010-456 6700', '+46104566700', 'verified', 'https://giftinformation.se/', {
        hours: '24 hours',
        note: 'When it is acute, call 112 and ask for Giftinformation; this number is for less urgent questions.'
      })
    ],
    advice: [line('1177 Vårdguiden', '1177', '1177', 'verified', 'https://www.1177.se/')]
  },
  // Japan (research_notes/Asia/japan-verification-2026-10-14.md). The Japan Poison Information
  // Center's two public lines take only acute poisoning that has actually happened, not
  // long-term (chronic) exposure, which the centre names as including work injuries. Its
  // medical lines are for professionals and are left out.
  JP: {
    emergency: [
      line(
        'Emergency',
        '119',
        '119',
        'verified',
        'https://www.fdma.go.jp/mission/enrichment/kyukyumusen_kinkyutuhou/119.html',
        { checked: '2026-10-12', note: 'Ambulance and fire.' }
      )
    ],
    poison: [
      ['Osaka', '大阪中毒110番', '072-727-2499', '+81727272499'],
      ['Tsukuba', 'つくば中毒110番', '029-852-9999', '+81298529999']
    ].map(([city, own, number, tel]) =>
      line(
        'Japan Poison Information Center, ' + city + ' (' + own + ')',
        number,
        tel,
        'verified',
        'https://www.j-poison-ic.jp/110serviece/service-guide-genelal/',
        {
          checked: '2026-10-14',
          hours: '24 hours, every day, free',
          note: 'Only for acute poisoning that has actually happened, such as a swallowed glaze; not for long-term exposure, such as dust at work.'
        }
      )
    ),
    // #8000 (read on 2026-10-19): MHLW's notice 医政地発0418第1号 (2018-04-18,
    // https://www.mhlw.go.jp/topics/2006/10/dl/tp1010-3.pdf) speaks of the "医師、看護師等" working in it,
    // run by each prefecture; MHLW's table (as of 令和８年５月22日) still says every prefecture runs it
    // after midnight. Its cost is not on MHLW's pages; Shiga's and Osaka's say the advice is free and
    // the caller pays for the call ("相談は無料ですが通話料金は利用者負担",
    // https://www.pref.shiga.lg.jp/ippan/kenkouiryouhukushi/iryo/349808.html;
    // https://www.pref.osaka.lg.jp/o100030/iryo/syouni-qq/syouni_qq_tel.html), two prefectures of 47, so
    // the note says the prefectures' pages say so.
    advice: [
      line(
        "Children's medical advice line (子ども医療電話相談)",
        '#8000',
        '%238000',
        'verified',
        'https://www.mhlw.go.jp/topics/2006/10/tp1010-3.html',
        {
          who: 'children',
          checked: '2026-10-19',
          note: "Medical advice about a child, by phone, from nurses or doctors. Hours vary by prefecture; in every prefecture it runs after midnight. The prefectures' pages we read say the advice is free and the caller pays for the call."
        }
      )
    ]
  },
  // Türkiye (research_notes/Asia/turkey-verification-2026-10-14.md). 112 is the one number
  // for every emergency service. The Ministry of Health's UZEM page
  // (https://www.saglik.gov.tr/TR-99659/ulusal-zehir-danisma--merkezi-uzem.html) leads to tel:114,
  // and a ministry hospital's page gives 114 and its hours (7/24,
  // https://divrigisadikozgurdh.saglik.gov.tr/TR-389626/alo-114.html). On 2026-10-19 the ministry's
  // own UZEM pages (hsgm.saglik.gov.tr) did not answer, so the rest is from other official pages:
  // free, Pamukkale's district governorate (İlçe Hıfzıssıhha Kurulu decision of 2024-10-03,
  // https://pamukkalekaymakamligi.gov.tr/mantar-zehirlenmeleriyle-ilgili-ilce-hifzissihha-kurul-karari:
  // "ücretsiz olarak kullanılan 114 nolu telefon hattı"); for the public as well as health workers, 24
  // hours, a family health centre's page (the source) and Amasya's provincial governorate ("7 gün 24
  // saat kesintisiz hizmet ... vatandaşlar 114 numaralı Ulusal Zehir Danışma Merkezi'ni
  // arayabilmektedir"); and the number in BTK's list of short numbers ("114 SAĞLIK BAKANLIĞI Zehir
  // Danışma", https://www.btk.gov.tr/uploads/ntsfiles/KN.pdf). No page limits who may call. The unit
  // that runs it is named differently over the years, so only the ministry is named.
  TR: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://www.112.gov.tr/hakkimizda', {
        checked: '2026-10-14',
        note: 'One number for ambulance, fire, police, gendarmerie and coast guard.'
      })
    ],
    poison: [
      line(
        'National Poison Information Centre (Ulusal Zehir Danışma Merkezi, UZEM)',
        '114',
        '114',
        'verified',
        'https://www.havuzlarasm.gov.tr/114-zehir-danisma-merkezi',
        { checked: '2026-10-19', hours: '24 hours, every day, free', note: 'For the public and for health workers.' }
      )
    ]
  },
  // South Korea (research_notes/Asia/verification-KR-TW-SG-MY-2026-10-16.md). No official page
  // gives a national public poison line: the National Emergency Medical Center's portal
  // (https://www.e-gen.or.kr/egen/toxic_chemicals_addicted.do) says to check with 119, and its
  // poison service is for clinicians only. The Seoul Poison Control Center (weekdays, Seoul only)
  // is known only from a journal report, so it is left out until an official page is read. Read
  // again on 2026-10-19, with no change: E-Gen's poisoning page says "잘 모르거나 증상이 있으면 119에
  // 확인 한다", and NEMC's 중독정보시스템 (https://erpoison.nemc.or.kr/) takes requests only from the
  // clinicians treating a patient in an emergency room. 1342 and the 중독관리통합지원센터 are addiction
  // services, not poison information.
  // 119's medical advice is from the Ministry of Health and Welfare's release of 2013-06-21,
  // when 119 took over the old 1339 line.
  KR: {
    emergency: [
      line('Emergency', '119', '119', 'verified', 'https://world.seoul.go.kr/service/living/medical-facilities/', {
        checked: '2026-10-13',
        note: 'Fire, rescue and ambulance; the ambulance is free.'
      })
    ],
    poison: [],
    advice: [
      line(
        '119 emergency medical advice (응급의료상담)',
        '119',
        '119',
        'verified',
        'https://mohw.go.kr/board.es?act=view&bid=0027&cg_code=&list_no=287774&mid=a10503010100&tag=',
        {
          checked: '2026-10-16',
          hours: '24 hours',
          note: 'We found no national public poison line in South Korea: 119 also gives emergency medical advice, around the clock.'
        }
      )
    ]
  },
  // Taiwan (research_notes/Asia/verification-KR-TW-SG-MY-2026-10-16.md). 119's page (內政部消防署)
  // read with its body text; police (110) are left out, as Japan's are. The poison centre is run
  // by Taipei Veterans General Hospital, not by the ministry: its contact page gives the number and
  // 24 hours, and its page https://www.pcc-vghtpe.tw/active-detail1259.htm says the service is free
  // and all year round (全天候且全年無休的免費諮詢服務). Its other number's extension (85500 or
  // 85519) was not resolved, so only the main number is given.
  TW: {
    emergency: [
      line('Emergency', '119', '119', 'verified', 'https://www.nfa.gov.tw/cht/index.php?code=list&ids=66', {
        checked: '2026-10-16',
        note: 'Fire and ambulance, 24 hours. If a mobile phone has no signal, call 112 instead: it works on any network, even without a SIM card. When 112 answers, press 9 to be put through to 119 where you are.'
      })
    ],
    poison: [
      line(
        'Poison Control Center, Taipei Veterans General Hospital (臺北榮總毒藥物防治諮詢中心)',
        '02-2871-7121',
        '+886228717121',
        'verified',
        'https://www.pcc-vghtpe.tw/contact.htm',
        { checked: '2026-10-16', hours: '24 hours, every day, free' }
      )
    ]
  },
  // Singapore (research_notes/Asia/verification-KR-TW-SG-MY-2026-10-16.md). 995 read on SCDF's
  // page on 2026-10-16; police (999) are left out, as Japan's are. No public poison line is on an
  // official page: the numbers in directories (6423 9119) and a 2004–2008 pilot are not shown,
  // nor NurseFirst (a non-official page only), so the health ministry is linked.
  SG: {
    emergency: [
      line('Emergency', '995', '995', 'verified', 'https://www.scdf.gov.sg/', {
        checked: '2026-10-16',
        note: 'Fire, rescue and emergency ambulance (SCDF). Or SMS 70995.'
      })
    ],
    poison: []
  },
  // Malaysia (research_notes/Asia/verification-KR-TW-SG-MY-2026-10-16.md). 999 (MERS) for police,
  // fire and rescue and the ambulance, read on the government portal on 2026-10-12 (script-rendered
  // on 2026-10-16). 112 from a mobile is on no official page read, so it is not given. The National
  // Poison Centre is a university centre (USM), not a ministry service: its page, read again on
  // 2026-10-16, gives the number, its hours and Telegram, and says most calls come from hospitals and
  // clinics, some from households and workplaces. It does not say the call is free, so that is not said.
  MY: {
    emergency: [
      line(
        'Emergency',
        '999',
        '999',
        'verified',
        'https://www.malaysia.gov.my/en/categories/safety-and-community/public-safety/mers-999-emergency-line',
        { checked: '2026-10-12', note: 'Police, fire and rescue, and ambulance (MERS 999). Only for real emergencies.' }
      )
    ],
    poison: [
      line(
        'National Poison Centre (Pusat Racun Negara)',
        '04-6536 999',
        '+6046536999',
        'verified',
        'https://prn.usm.my/index.php/servicesv2/dpis',
        {
          checked: '2026-10-16',
          hours: 'Monday to Friday 8:00 to 22:00; weekends and public holidays 8:00 to 17:00',
          note: 'Run by Universiti Sains Malaysia. Most calls come from hospitals and clinics, and some from households and workplaces. Outside those hours, call 999 in an emergency.',
          online: { name: 'Telegram', url: 'https://t.me/usm_prn_bot' }
        }
      )
    ]
  },
  // China (research_notes/Asia/regions-CN-HK-ID-TH-VN-PH-2026-10-16.md). 110, 119 and 120 read on the
  // Shanghai government's English page; the national ministries' sites refuse automated reading. The
  // health commission's site (nhc.gov.cn) could not be read, so no ministry is linked.
  // The national poison hotline (全国中毒咨询热线), read on 2026-10-19: China CDC's own article of
  // 2025-08-26, by its occupational health and poison control institute (NIOHP), gives
  // "中国疾病预防控制中心中毒咨询热线：010-83132345" and tells the public to call it if needed
  // ("必要时紧急就医或求助中毒咨询热线"), so the number, its 010 area code and public use are verified;
  // NIOHP's FAQ (https://niohp.chinacdc.cn/zdzx/) and its antidote list (Beijing, 010-83132345) agree.
  // No official page gives its hours, whether it answers at night, or its cost, so the note says so.
  CN: {
    emergency: [
      line(
        'Emergency',
        '120',
        '120',
        'verified',
        'https://english.shanghai.gov.cn/en-EmergencyNumbers/20241210/cbc5280b9f96440a93234bfc5e0c1023.html',
        { checked: '2026-10-16', note: 'Ambulance and medical emergencies. For a fire, call 119; for the police, 110.' }
      )
    ],
    poison: [
      line(
        'National poison information hotline, China CDC (全国中毒咨询热线)',
        '010-83132345',
        '+861083132345',
        'verified',
        'https://www.chinacdc.cn/jkkp/zyjk/zdzs/202508/t20250826_309858.html',
        {
          checked: '2026-10-19',
          note: "Run by China CDC's National Institute for Occupational Health and Poison Control, in Beijing. No official page gives its hours or its cost; in an emergency, call 120."
        }
      )
    ]
  },
  // Hong Kong (the same notes). 999 read on the government's HK Talent Engage page (police, fire and
  // ambulance). The Hong Kong Poison Information Centre (United Christian Hospital; folded into the
  // Hospital Authority's Hong Kong Poison Control Centre in 2023) gives its advice to health care
  // professionals (LegCo paper, 2007) and publishes no public number, so no poison line is shown and
  // the Department of Health is linked.
  HK: {
    emergency: [
      line(
        'Emergency',
        '999',
        '999',
        'verified',
        'https://www.hkengage.gov.hk/en/essentials/basics/emergency-ambulance-services',
        { checked: '2026-10-16', note: 'Police, fire services and ambulance.' }
      )
    ],
    poison: []
  },
  // Indonesia (the same notes). The numbers read on the Ministry of Tourism's site; 119 is the
  // Ministry of Health's medical emergency service (kemkes.go.id, 2024), which states no hours or
  // cost. 118 is the older emergency ambulance number (Ambulans Gawat Darurat 118, national since 1995),
  // which the Ministry of Tourism still lists beside 119 but which has closed in some cities, so the note
  // says only some. HALOBPOM (1500533) was said to take poisoning calls 24 hours only on a 2014 BPOM page, when
  // its number was 500533; that is not confirmed now, so no poison line is shown.
  ID: {
    emergency: [
      line(
        'Emergency',
        '119',
        '119',
        'verified',
        'https://www.indonesia.travel/au/en/general-information/staying-safe-in-indonesia',
        {
          checked: '2026-10-16',
          note: 'Ambulance and medical emergencies. 118 also reaches an ambulance in some cities. For the police, call 110 (or 112 from a mobile); for a fire, 113.'
        }
      )
    ],
    poison: []
  },
  // Thailand (the same notes). 1669, 191 and 199 read on the Ministry of Foreign Affairs' page, which
  // calls 191 "General Emergency" (not the police alone, so the note does not say police)
  // (2025); the emergency medicine institute's own site (niems.go.th) refused the connection. The
  // Ramathibodi Poison Center is a university hospital's centre: its contact page, in the menu for the
  // public, gives 1367 around the clock; it says nothing of cost, so that is not said.
  TH: {
    emergency: [
      line('Emergency', '1669', '1669', 'verified', 'https://www.mfa.go.th/en/content/eq2', {
        checked: '2026-10-16',
        note: 'Emergency medical services. For other emergencies, call 191; for a fire, 199.'
      })
    ],
    poison: [
      line(
        'Ramathibodi Poison Center (ศูนย์พิษวิทยารามาธิบดี)',
        '1367',
        '1367',
        'verified',
        'https://www.rama.mahidol.ac.th/poisoncenter/th/contactus',
        {
          checked: '2026-10-16',
          hours: '24 hours, every day',
          note: 'Run by the Faculty of Medicine Ramathibodi Hospital, Mahidol University.',
          online: { name: 'LINE (@rpc1367)', url: 'https://page.line.me/749ilrut?openQrModal=true' }
        }
      )
    ]
  },
  // Vietnam (research_notes/Asia/region-VN-2026-10-17.md). 113 (police), 114 (fire and rescue) and 115
  // (medical emergencies). Shown as reported from 2026-10-17 (owner's decision), then read with their
  // roles on official pages on 2026-10-19: Điện Biên's provincial police (Ministry of Public Security),
  // 2025-12-16, the source: "113 – Lực lượng Công an …", "114 – Cảnh sát phòng cháy, chữa cháy và cứu
  // nạn, cứu hộ …", "115 – Cấp cứu y tế …", and that calls to emergency numbers are free under the
  // Telecommunications Law ("hoàn toàn miễn phí"), dialled without an area code; and Da Nang's city
  // portal (https://danang.gov.vn/en/so-dien-thoai-can-biet, 2017): 113 Công an, 114 Cứu hỏa, 115 Cấp
  // cứu Y tế. So the status is verified, as Korea's 119 is on Seoul's page. Merger: Tuyên Quang's
  // commune portal (2026-08-10,
  // https://minhthanh.tuyenquang.gov.vn/vi/tin-bai/tich-hop-cac-so-dien-thoai-khan-cap-113-114-115-thanh-mot-tong-dai-113-duy-nhat?type=NEWS&id=249302)
  // gives a provincial plan: the systems joined in 2026, the single 113 launched in 2027–2028, and
  // while that happens people may still call 113, 114 and 115. Bạch Mai Hospital's Poison Control
  // Centre lists a phone number (0869 587 705), but not its hours or whether it is an advice line for
  // the public, so no poison line is shown; the health ministry's site (moh.gov.vn) did not answer, so
  // none is linked.
  VN: {
    emergency: [
      line(
        'Emergency',
        '115',
        '115',
        'verified',
        'https://congan.dienbien.gov.vn/Danh-muc-tin-tuc/tong-hop-cac-so-dien-thoai-khan-cap-quoc-gia-ghi-nho-de-bao-ve-minh-va-ho-tro-nguoi-khac-13182.html',
        {
          checked: '2026-10-19',
          note: 'Medical emergencies; the call is free. For the police, call 113; for a fire or a rescue, 114. These numbers are being merged into 113, with the single number planned for 2027–2028; until then, all three still work.'
        }
      )
    ],
    poison: []
  },
  // The Philippines (the same notes). 911 read on the Department of the Interior and Local
  // Government's regional page (2025-09-05): one number for police, fire, medical and disaster
  // response, free and 24/7. The National Poison Management and Control Center (Philippine General
  // Hospital): its number is in the hospital's Citizen's Charter (updated 2024-01-22), whose service 4
  // is a 24/7 phone consultation for lay persons as well as health workers, with no fee; University of
  // the Philippines Manila's page (2024-07-02) gives the same number for poisonings.
  PH: {
    emergency: [
      line(
        'Emergency',
        '911',
        '911',
        'verified',
        'https://calabarzon.dilg.gov.ph/one-number-for-all-emergencies-unified-911-to-launch-nationwide/',
        { checked: '2026-10-16', note: 'Police, fire, medical and disaster response; free, 24 hours.' }
      )
    ],
    poison: [
      line(
        'National Poison Management and Control Center (UP-PGH)',
        '(02) 8524 1078',
        '+63285241078',
        'verified',
        'https://www.pgh.gov.ph/wp-content/uploads/2025/05/UP-PGH-Citizens-Charter-Handbook-Updated-January-22-2024.pdf',
        {
          checked: '2026-10-16',
          hours: '24 hours, every day, free',
          note: 'Run by the Philippine General Hospital, University of the Philippines Manila.'
        }
      )
    ]
  },
  // India (scratch/round6/research/in-pk-bd.md). 112 (ERSS) read on 112.gov.in's FAQ and About pages
  // and the Ministry of Home Affairs' ERSS page, in the Internet Archive's copies of 2026-05-11 and
  // 2026-04-10, since both sites refused the connection: one number for police, fire and ambulance in
  // every state and union territory, free; the About page says 100, 101 and 108 "will be integrated"
  // into it. The National Poisons Information Centre's own pages at AIIMS give the toll-free number,
  // 24 hours a day, every day, and say it advises the general public as well as health workers; the
  // health ministry's list of poison centres (NCDC, archived 2025-12-07) gives the same numbers.
  IN: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://www.112.gov.in/faq', {
        checked: '2026-10-19',
        note: 'One number for police, fire and ambulance, free, in every state and union territory. The older numbers 100 (police), 101 (fire) and 108 (ambulance) are to be joined to it.'
      })
    ],
    poison: [
      line(
        'National Poisons Information Centre (NPIC), AIIMS New Delhi',
        '1800 116 117',
        '1800116117',
        'verified',
        'https://aiims.edu/index.php/en/npic_intro',
        {
          checked: '2026-10-19',
          hours: '24 hours, every day, toll free',
          also: '011 2658 9391',
          alsoTel: '+911126589391',
          note: 'Run by the All India Institute of Medical Sciences for the whole country. It advises the public as well as health workers.'
        }
      ),
      // The state centres (scratch/round8/india-data/report.md, each centre's own page read on 2026-10-21;
      // the owner's decision of 2026-10-21), after NPIC. CMC Vellore's takes calls from anywhere in India,
      // so it has no area. Amrita (Kochi, no 24-hour number named), Hinduja (Mumbai, doctors only),
      // R. G. Kar (Kolkata, an undated list) and Chennai's 1054 (a 2011 trial) are not shown.
      line(
        'Poisons Information Centre, Christian Medical College (CMC), Vellore',
        '1800 425 1213',
        '18004251213',
        'verified',
        'https://poisoncontrol-cmcvellore.org/poisons-information',
        {
          checked: '2026-10-21',
          hours: '24 hours, every day, toll free',
          note: 'Doctors trained in clinical toxicology answer, for the public as well as health workers, from anywhere in India.'
        }
      ),
      line(
        'Poison Information Centre, JSS College of Pharmacy, Mysuru',
        '1800 425 0207',
        '18004250207',
        'verified',
        'https://jssuni.edu.in/jssaher/cpm-pic/',
        {
          checked: '2026-10-21',
          area: 'Karnataka',
          hours: 'Monday to Friday 9:00 to 17:00, Saturday 9:00 to 13:00, free',
          note: 'For the public as well as health workers. Outside those hours, call the national centre above, or 112 in an emergency.'
        }
      ),
      line(
        '24×7 Poison Information Centre, Pramukhswami Medical College and Shree Krishna Hospital, Karamsad',
        '1800 233 0232',
        '18002330232',
        'verified',
        'https://www.bhaikakauniv.edu.in/News_updates/news_updates_detail/psmc-skh-establishes-gujarats-first-247-poison-information-center',
        {
          checked: '2026-10-21',
          area: 'Charotar region, Gujarat',
          hours: '24 hours, every day, free',
          note: 'For the public in the Charotar region as well as health workers. Opened in March 2026.'
        }
      )
    ]
  },
  // Pakistan (the same notes). Emergency services are run by each province. Rescue 1122's own site is
  // Punjab's Emergency Services Department: ambulance, rescue and fire in all its districts, with
  // expansion to the other provinces "rapidly underway"; Khyber Pakhtunkhwa's Rescue 1122 works in 34
  // districts (APP, the state news agency, 2025-11-24: secondary). One entry, with the provinces in its
  // note (lead's decision, 2026-10-20). Police 15 is read on Punjab Police's pages only, so the note
  // gives it for Punjab. No poison line was found on any official page, so the health ministry is linked.
  PK: {
    emergency: [
      line('Emergency', '1122', '1122', 'verified', 'https://www.rescue.gov.pk/AmbulanceService.aspx', {
        checked: '2026-10-19',
        note: 'Ambulance, rescue and fire. Each province runs its own Rescue 1122 service; it began in Punjab. In Punjab, call 15 for the police.'
      })
    ],
    poison: []
  },
  // Bangladesh (the same notes). 999 read on the national portal as the national emergency service
  // (জরুরি সেবা) and on the Fire Service's site among its toll-free hotlines, beside its own 102. That
  // it reaches the police, fire service and ambulance is only in the ICT Division's entry in the ITU's
  // WSIS list (secondary), so the note says where that comes from. No poison line is on any official
  // page, so the health directorate's 24-hour call centre is given as the medical advice line, not as
  // a poison line, and the ministry is linked.
  BD: {
    emergency: [
      line('Emergency', '999', '999', 'verified', 'https://bangladesh.gov.bd/', {
        checked: '2026-10-19',
        note: "The national emergency service; the call is free. It reaches the police, the fire service and an ambulance, as the government's entry in an ITU list describes it. For a fire, 102 also reaches the fire service."
      })
    ],
    poison: [],
    advice: [
      line('Health Call Centre (হেলথ কল সেন্টার)', '16263', '16263', 'verified', 'https://dghs.gov.bd/', {
        checked: '2026-10-19',
        hours: '24 hours',
        note: 'Health advice from the Directorate General of Health Services, 24 hours. It is not a poison line: we found no public poison line in Bangladesh.'
      })
    ]
  },
  // Egypt (scratch/round6/research/eg-ae-ma-dz.md). 123 read on the Egyptian Ambulance Authority's own
  // site (eao.gov.eg, its texts in /assets/i18n/en.json and ar.json): "call the toll-free number 123",
  // the ambulance free for all citizens and residents. 122 and 180 from Egypt's entries in ITU-T E.129
  // (2012), as the UK's travel advice gives them. 112 and 911, listed in E.129 as a unified number
  // (2023), are on no Egyptian page read, so they are not given. No poison line is shown: Ain Shams
  // University's Clinical Toxicology Center gives an office number but not its hours or that it advises
  // the public by phone, and no official page was found for Kasr Al Ainy's centre.
  EG: {
    emergency: [
      line('Emergency', '123', '123', 'verified', 'https://eao.gov.eg/', {
        checked: '2026-10-19',
        note: 'Ambulance; the call and the ambulance are free. For the police, call 122; for a fire, 180.'
      })
    ],
    poison: []
  },
  // The United Arab Emirates (the same notes). 998, 999 and 997 in the footer of the government portal
  // (u.ae) and on the Ajman government's page, "while anywhere in the UAE". No poison line is shown (the
  // owner's decision, 2026-10-20): Abu Dhabi's Poison and Drug Information Service is one emirate's,
  // and its current page describes it as support for health professionals. The federal ministry's site
  // refused the connection, so no ministry is linked.
  AE: {
    emergency: [
      line('Emergency', '998', '998', 'verified', 'https://u.ae/en/', {
        checked: '2026-10-19',
        note: 'Ambulance. For the police, call 999; for a fire, 997.'
      })
    ],
    poison: []
  },
  // Morocco (the same notes). 141 for medical emergencies, national and free, read on the national
  // tourist office's page (ONMT) and in Morocco's entries in ITU-T E.129 (2024-06-11), which give the
  // others. The Centre Anti Poison et de Pharmacovigilance du Maroc's own posters and brochures on its
  // site (capm-sante.ma, linked from the health ministry's site; capm.ma is no longer its domain) give
  // 0801 000 180 at the price of a local call, and 05 37 68 64 64, day and night every day, with a
  // doctor's advice free. The 0801 number is linked as dialled in Morocco, since such numbers may not
  // answer from abroad; the other in its international form.
  MA: {
    emergency: [
      line('Emergency', '141', '141', 'verified', 'https://www.visitmorocco.com/fr/informations-pratiques', {
        checked: '2026-10-19',
        note: 'Medical emergencies; free. For the police, call 19, or the Gendarmerie Royale on 177; for a fire, the civil protection service on 15 or 150.'
      })
    ],
    poison: [
      line(
        'Poison Control and Pharmacovigilance Centre of Morocco (Centre Anti Poison et de Pharmacovigilance du Maroc, CAPM)',
        '0801 000 180',
        '0801000180',
        'verified',
        'https://www.capm-sante.ma/uploads/documents/103.pdf',
        {
          checked: '2026-10-19',
          hours: '24 hours, every day',
          also: '05 37 68 64 64',
          alsoTel: '+212537686464',
          fee: 'The call costs the same as a local call; the advice is free.',
          note: 'A doctor judges how serious the poisoning is and gives first-aid advice.'
        }
      )
    ]
  },
  // Algeria (the same notes). 14 and 1021 for civil protection (Protection civile), 17 and 1548 for the
  // police, 1055 for the gendarmerie: Algeria's entries in ITU-T E.129 (2024-04-08) and the Ministry of
  // Post and Telecommunications as Radio Algérie reported it (2025-05-27). No official page read says
  // that 14 sends an ambulance, so the note says only civil protection. No poison line is shown:
  // Executive Decree 25-237 (JO 61, 2025-09-15) charges the Centre National de Toxicologie with
  // answering the public's calls day and night and with a free number, but no number has been
  // published on a page we could read. The health ministry's site refused the connection.
  DZ: {
    emergency: [
      line(
        'Emergency',
        '14',
        '14',
        'verified',
        'https://www.itu.int/net/itu-t/inrdb/e129_important_numbers.aspx?country=67&pg_size=50',
        {
          checked: '2026-10-19',
          note: 'Civil protection (Protection civile); also 1021. For the police, call 17 or 1548; for the gendarmerie, 1055.'
        }
      )
    ],
    poison: []
  },
  // Sri Lanka (scratch/round8/india-data/report.md, read on 2026-10-21). 1990 Suwa Seriya, on its own site:
  // island-wide pre-hospital care, free, its call centres open 24/7, set up by an Act of Parliament in 2018
  // and working under the Ministry of Health and Mass Media. 119 (police) and 110 (fire; medical) from Sri
  // Lanka's entries in ITU-T E.129, last updated 2012-04-03: counted as verified with that date said (the
  // owner's decision, 2026-10-21). No poison line is shown: the National Poisons Information Centre at the
  // National Hospital gives no number on the hospital's own site (only news of 2014 and 2016 does), and
  // KidsTox (University of Kelaniya) gives no hours or who may call.
  LK: {
    emergency: [
      line('Emergency', '1990', '1990', 'verified', 'https://1990.lk/', {
        checked: '2026-10-21',
        note: 'Suwa Seriya ambulance: free, around the clock, across the island. For the police, call 119; for a fire, 110. Those two numbers are from an ITU list last updated in 2012.'
      })
    ],
    poison: []
  },
  // Nepal (the same report). 102 (medical), 100 (police) and 101 (fire) from Nepal's entries in ITU-T
  // E.129, last updated 2012-04-03, counted as verified with that date said (the owner's decision); 100 is
  // also on Nepal Police's own site. No poison line is shown: Tribhuvan University Teaching Hospital's
  // centre (01-4502011) is known only from news, the last of 2024 saying it was near closing, and the
  // ministry's 1115 hotline only from news.
  NP: {
    emergency: [
      line(
        'Emergency',
        '102',
        '102',
        'verified',
        'https://www.itu.int/net/itu-t/inrdb/e129_important_numbers.aspx?country=173&pg_size=50',
        {
          checked: '2026-10-21',
          note: 'Ambulance and medical emergencies. For the police, call 100; for a fire, 101. These numbers are from an ITU list last updated in 2012.'
        }
      )
    ],
    poison: []
  },
  // Latin America and Africa's first regions (round 10), each number read on 2026-10-30 on the page named
  // (scratch/round10/c-africa-latam/emergency-sources.md). Not shown: Mexico's SINTOX line (no official
  // page), Brazil's 190 and 193, Argentina's Hospital Gutiérrez line, CITUC in Chile (its page gives no
  // hours), Kenya's 999 and 112, Ghana's 191 to 193 and its poison centre (not read on an official page).
  MX: {
    emergency: [
      line('Emergency', '911', '911', 'verified', 'https://www.gob.mx/911', {
        checked: '2026-10-30',
        note: 'One national number for emergencies.'
      })
    ],
    poison: []
  },
  BR: {
    emergency: [
      line('Emergency', '192', '192', 'verified', 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/samu-192', {
        checked: '2026-10-30',
        note: 'SAMU ambulance: free, 24 hours, every day, from a landline or a mobile.'
      })
    ],
    poison: [
      line(
        'Disque-Intoxicação (Anvisa)',
        '0800 722 6001',
        '08007226001',
        'verified',
        'https://www.gov.br/anvisa/pt-br/assuntos/agrotoxicos/disque-intoxicacao',
        {
          checked: '2026-10-30',
          hours: '24 hours, every day, free',
          note: 'For the public and for health workers. The call goes to the nearest of the national network of poison centres.'
        }
      )
    ]
  },
  AR: {
    emergency: [
      line('Emergency', '911', '911', 'verified', 'https://www.argentina.gob.ar/tema/emergencias', {
        checked: '2026-10-30',
        note: 'The national emergency centre, for an ambulance or the police. For a fire, call 100.'
      })
    ],
    poison: [
      line(
        'Centro Nacional de Intoxicaciones, Hospital Nacional Alejandro Posadas',
        '0800 333 0160',
        '08003330160',
        'verified',
        'https://www.argentina.gob.ar/node/145981',
        {
          checked: '2026-10-30',
          hours: '24 hours, every day, free',
          note: 'The national free line.'
        }
      )
    ]
  },
  // Chile's 131 was read on a health ministry page of 2016, which says it works across the country.
  CL: {
    emergency: [
      line(
        'Emergency',
        '131',
        '131',
        'verified',
        'https://www.minsal.cl/samu-chiloe-crece-y-se-consolida-en-la-provincia/',
        {
          checked: '2026-10-30',
          note: 'SAMU ambulance: free, across the country, from a landline or a mobile.'
        }
      )
    ],
    poison: []
  },
  // South Africa's numbers were read on the Western Cape government's page (no national page was found), the
  // poison line's hours on the University of Cape Town centre's own page.
  ZA: {
    emergency: [
      line(
        'Emergency',
        '10177',
        '10177',
        'verified',
        'https://www.westerncape.gov.za/health-wellness/know-who-you-can-call-emergency',
        {
          checked: '2026-10-30',
          note: 'Ambulance. For the police, call 10111. From a mobile, 112 also works.'
        }
      )
    ],
    poison: [
      line(
        'Poisons Information Helpline',
        '0861 555 777',
        '0861555777',
        'verified',
        'https://www.westerncape.gov.za/health-wellness/know-who-you-can-call-emergency',
        {
          checked: '2026-10-30',
          hours: '8:30 to 1:30 the next morning, every day',
          note: 'For the public as well as doctors. Outside those hours, call 10177 in an emergency.'
        }
      )
    ]
  },
  // Kenya's 922, the national ambulance dispatch centre's number (a government page of 2026-08-11).
  KE: {
    emergency: [
      line(
        'Emergency',
        '922',
        '922',
        'verified',
        'https://gaa.go.ke/national-ambulance-dispatch-centre-revolutionise-emergency-response',
        {
          checked: '2026-10-30',
          note: 'The national ambulance number: free on every network, even without airtime.'
        }
      )
    ],
    poison: []
  },
  GH: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://nas.gov.gh/', {
        checked: '2026-10-30',
        note: 'National Ambulance Service: free, 24 hours, every day.'
      })
    ],
    poison: []
  },
  // Round 11's (scratch/round11/a-regions/a1-, a2-, a3-*-findings.md, re-read in a6-review.md), each read on
  // an official page on 2026-11-02. Nigeria's ministry page shows 122 (its 112 only in a link, never as text).
  NG: {
    emergency: [
      line('Emergency', '122', '122', 'verified', 'https://www.health.gov.ng/', {
        checked: '2026-11-02',
        note: 'Emergency medical care number shown by the Federal Ministry of Health.'
      })
    ],
    poison: []
  },
  UG: {
    emergency: [
      line('Emergency', '999', '999', 'verified', 'https://upf.go.ug/faq/', {
        checked: '2026-11-02',
        note: 'Uganda Police Force emergency number; 112 also works.'
      }),
      line('Emergency', '112', '112', 'verified', 'https://upf.go.ug/faq/', {
        checked: '2026-11-02',
        note: 'Uganda Police Force emergency number, alongside 999.'
      })
    ],
    poison: []
  },
  // Ecuador's 911, the ECU 911 service's page on the national government portal. Its poison line (CIATOX) was
  // read only on an undated ministry page of about 2012, so it is not listed.
  EC: {
    emergency: [
      line('Emergency', '911', '911', 'verified', 'https://www.gob.ec/ecu-911', {
        checked: '2026-11-02',
        note: 'ECU 911: one number for every emergency, anywhere in Ecuador.'
      })
    ],
    poison: []
  },
  // Colombia's 123, the national emergency number in the regulator's (CRC) numbering table.
  CO: {
    emergency: [
      line(
        'Emergency',
        '123',
        '123',
        'verified',
        'https://normograma.mintic.gov.co/mintic/compilacion/docs/resolucion_crc_5937_2020.htm',
        {
          checked: '2026-11-02',
          note: 'The national emergency number, free to call. Assigned nationally; local answering may vary.'
        }
      )
    ],
    poison: [
      line(
        'Línea Nacional de Toxicología',
        '018000 916012',
        '018000916012',
        'verified',
        'https://minsalud.gov.co/salud/prestacion-servicios/Paginas/linea-nacional-de-toxicologia.aspx',
        {
          checked: '2026-11-02',
          hours: '24 hours, every day',
          note: 'Toll-free; for the public as well as doctors.'
        }
      )
    ]
  },
  CR: {
    emergency: [
      line('Emergency', '911', '911', 'verified', 'https://www.911.go.cr/', {
        checked: '2026-11-02',
        note: 'Sistema de Emergencias 9-1-1, covering the whole country.'
      })
    ],
    poison: []
  },
  // Uruguay's 911, on the telecommunications regulator's (URSEC) page on gub.uy.
  UY: {
    emergency: [
      line(
        'Emergency',
        '911',
        '911',
        'verified',
        'https://www.gub.uy/tramites/sanciones-llamadas-maliciosas-servicio-emergencia',
        {
          checked: '2026-11-02',
          note: 'Servicio de Emergencia 911, from a landline or a mobile.'
        }
      )
    ],
    poison: []
  },
  PY: {
    emergency: [
      line('Ambulance', '141', '141', 'verified', 'https://www.mspbs.gov.py/', {
        checked: '2026-11-02',
        note: 'SEME ambulance service of the Ministry of Public Health.'
      })
    ],
    poison: []
  },
  // Guatemala has no single national number: CONRED lists the fire services' (which also run ambulances).
  GT: {
    emergency: [
      line('Bomberos Voluntarios (fire and rescue)', '122', '122', 'verified', 'https://conred.gob.gt/', {
        checked: '2026-11-02',
        note: 'Listed by CONRED, the national disaster agency, among its emergency numbers.'
      }),
      line('Bomberos Municipales (fire and rescue)', '123', '123', 'verified', 'https://conred.gob.gt/', {
        checked: '2026-11-02',
        note: 'Listed by CONRED, the national disaster agency, among its emergency numbers.'
      })
    ],
    poison: []
  },
  RW: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://www.gov.rw/emergency', {
        checked: '2026-11-02',
        note: 'General emergency number listed on the Government of Rwanda portal.'
      }),
      line('Ambulance', '912', '912', 'verified', 'https://www.gov.rw/emergency', {
        checked: '2026-11-02',
        note: 'Ambulance number listed on the Government of Rwanda portal and by the Ministry of Health.'
      })
    ],
    poison: []
  },
  ZW: {
    emergency: [
      line(
        'Emergency',
        '999',
        '999',
        'verified',
        'https://zim.gov.zw/index.php/my-government/government-ministries/about-zimbabwe',
        {
          checked: '2026-11-02',
          note: 'Number for all emergencies on the Government of Zimbabwe portal; it also lists 112 (Econet) and 114 (NetOne) from mobiles.'
        }
      )
    ],
    poison: []
  },
  BW: {
    emergency: [
      line(
        'Ambulance',
        '997',
        '997',
        'verified',
        'https://www.gov.bw/public-health-services/emergency-medical-services-ambulance-services',
        {
          checked: '2026-11-02',
          note: 'Emergency Medical Services of the Ministry of Health and Wellness: 24 hours, every day including public holidays.'
        }
      )
    ],
    poison: []
  },
  CI: {
    emergency: [
      line('SAMU', '185', '185', 'verified', 'https://diplomatie.gouv.ci/numeros-utiles', {
        checked: '2026-11-02',
        note: 'SAMU number listed by the Ministry of Foreign Affairs.'
      }),
      line('Sapeurs-pompiers', '180', '180', 'verified', 'https://diplomatie.gouv.ci/numeros-utiles', {
        checked: '2026-11-02',
        note: 'Fire and rescue number listed by the Ministry of Foreign Affairs.'
      })
    ],
    poison: []
  },
  CM: {
    emergency: [
      line('SAMU', '119', '119', 'verified', 'https://minat.gov.cm/contacts-generaux/', {
        checked: '2026-11-02',
        note: 'SAMU number from mobiles (19 from landlines), listed by the Ministry of Territorial Administration.'
      }),
      line('Sapeurs-pompiers', '118', '118', 'verified', 'https://minat.gov.cm/contacts-generaux/', {
        checked: '2026-11-02',
        note: 'Fire service number from mobiles (18 from landlines), listed by the Ministry of Territorial Administration.'
      })
    ],
    poison: []
  },
  // Round 15b (docs/round-15b-regions.md), checked on 2026-11-29. Armenia's Muratsan 82-82 stays 'extract'
  // (pediatric-only 1–18 and mobile/regional short-code caveats); Iran's DPIC 190 includes its hours and 115 caveat.
  UA: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://dsns.gov.ua/', {
        checked: '2026-11-29',
        note: 'Unified emergency helpline. For an ambulance, call 103; for fire and rescue, 101; for the police, 102.'
      }),
      line('Ambulance', '103', '103', 'verified', 'https://moz.gov.ua/', {
        checked: '2026-11-29',
        note: 'Emergency medical assistance.'
      })
    ],
    poison: []
  },
  IL: {
    emergency: [
      line('Emergency', '101', '101', 'verified', 'https://www.gov.il/en/departments/ministry_of_health', {
        checked: '2026-11-29',
        note: 'Magen David Adom emergency medical services. For the police, call 100; for fire and rescue, 102.'
      })
    ],
    poison: [
      line(
        'Israel Poison Information Center (המכון הארצי למידע בהרעלות)',
        '04-7771900',
        '+97247771900',
        'verified',
        'https://www.rambam.org.il/departmentsandclinics/laboratories-division/clinical-pharmacology-and-toxicology/national-center-for-the-treatment-of-poisoning/',
        {
          checked: '2026-11-29',
          hours: '24/7',
          note: 'Run by Rambam Health Care Campus for the Ministry of Health, for the public and health workers.'
        }
      )
    ]
  },
  AM: {
    emergency: [
      line('Emergency', '911', '911', 'verified', 'https://rescue.mia.gov.am/', {
        checked: '2026-11-29',
        also: '112',
        alsoTel: '112',
        note: 'Rescue Service of the Ministry of Internal Affairs, 24 hours, toll-free. For an ambulance, call 103.'
      }),
      line('Ambulance', '103', '103', 'verified', 'https://health.gov.am/', {
        checked: '2026-11-29',
        hours: '24 hours',
        note: 'Emergency medical services.'
      })
    ],
    poison: [
      line(
        'Muratsan University Hospital Complex, Toxicology Service',
        '82-82',
        '8282',
        'extract',
        'https://muratsan.am/departments/toxicology/',
        {
          checked: '2026-11-29',
          hours: '24 hours',
          also: '+374 11 62 10 62',
          alsoTel: '+37411621062',
          note: '24-hour intoxication information line at a pediatric toxicology center (ages 1–18); short code 82-82 may not work from all mobiles or outside Yerevan.'
        }
      )
    ]
  },
  IQ: {
    emergency: [
      line('Emergency', '911', '911', 'verified', 'https://moi.gov.iq/index.php?name=News&file=article&sid=7147', {
        checked: '2026-11-29',
        hours: '24/7, free',
        note: 'Federal unified emergency helpline. For an ambulance, call 122; in the Kurdistan Region, 122 (ambulance), 104 (police) and 115 (fire and civil defense) apply.'
      }),
      line('Ambulance', '122', '122', 'verified', 'https://moh.gov.iq/', {
        checked: '2026-11-29',
        note: 'Ambulance and emergency medical care (also confirmed via help.krd for the Kurdistan Region).'
      })
    ],
    poison: []
  },
  IR: {
    emergency: [
      line('Emergency', '115', '115', 'verified', 'https://behdasht.gov.ir/', {
        checked: '2026-11-29',
        note: 'Ambulance and medical emergencies. For the police, call 110; for fire, 125; for Red Crescent relief and rescue, 112.'
      })
    ],
    poison: [
      line('Drug and Poison Information Center (DPIC)', '190', '190', 'verified', 'https://fda.gov.ir/', {
        checked: '2026-11-29',
        hours: 'Typically 08:00 to 20:00 (varies by province)',
        note: 'Replaced 1490. Press extension 3, then extension 2 for DPIC (some provinces require a city code prefix such as 021190). For acute emergencies or at night, call 115.'
      })
    ]
  },
  SY: {
    emergency: [
      line('Emergency', '110', '110', 'verified', 'https://www.moh.gov.sy/', {
        checked: '2026-11-29',
        note: 'Ministry of Health ambulance system.'
      })
    ],
    poison: []
  },
  // Round 16 Phase 0 (docs/round-16-regions.md), checked on 2026-11-29.
  RU: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://www.mos.ru/', {
        checked: '2026-11-29',
        hours: '24/7, free',
        note: 'Unified emergency helpline nationwide from mobile and landline phones.'
      }),
      line('Ambulance', '103', '103', 'verified', 'https://sklif.mos.ru/', {
        checked: '2026-11-29',
        also: '03',
        alsoTel: '03',
        note: 'Emergency medical service (03 from fixed landlines); routes severe acute poisonings to regional toxicology departments.'
      })
    ],
    poison: [
      line(
        'Scientific and Practical Toxicological Center (НПТЦ ФМБА России)',
        '+7 (495) 628-16-87',
        '+74956281687',
        'extract',
        'https://rtiac.ru/',
        {
          checked: '2026-11-29',
          hours: '24/7',
          note: 'Acute poisoning consultation line; direct HTTPS verification failed, so held as extract until verified in a browser.'
        }
      )
    ]
  },
  KZ: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://www.gov.kz/', {
        checked: '2026-11-29',
        hours: '24/7, free',
        note: 'Unified emergency dispatch service. Also 101 (fire), 102 (police), 103 (ambulance) and 104 (gas).'
      }),
      line('Ambulance', '103', '103', 'verified', 'https://www.gov.kz/', {
        checked: '2026-11-29',
        note: 'Emergency medical service.'
      })
    ],
    poison: []
  },
  UZ: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://gov.uz/', {
        checked: '2026-11-29',
        hours: '24/7, free',
        note: 'Unified emergency service. Also 101 (fire), 102 (police), 103 (ambulance), 104 (gas) and 1050 (rescue).'
      }),
      line('Ambulance', '103', '103', 'verified', 'https://gov.uz/', {
        checked: '2026-11-29',
        note: 'Emergency medical service.'
      })
    ],
    poison: []
  },
  TJ: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://khf.tj/', {
        checked: '2026-11-29',
        hours: '24/7',
        note: 'Unified rescue and crisis hotline (Committee of Emergency Situations and Civil Defence). From landlines, old 2-digit codes (01 fire, 02 police, 03 ambulance) may still apply.'
      }),
      line('Ambulance', '103', '103', 'verified', 'https://moh.tj/', {
        checked: '2026-11-29',
        also: '03',
        alsoTel: '03',
        note: 'Emergency medical service (03 from landlines; also 101/01 fire and 102/02 police).'
      })
    ],
    poison: []
  },
  AF: {
    emergency: [
      line('Emergency', '119', '119', 'verified', 'https://www.gov.uk/foreign-travel-advice/afghanistan', {
        checked: '2026-11-29',
        note: 'Ministry of Interior police and emergency hotline. Also 101 (fire); regional coverage and telecom routing vary.'
      }),
      line('Ambulance', '102', '102', 'verified', 'https://www.gov.uk/foreign-travel-advice/afghanistan', {
        checked: '2026-11-29',
        note: 'Medical emergency and ambulance line (primarily Kabul; coverage varies by province).'
      })
    ],
    poison: []
  },
  // Round 17 Phase 0 (docs/round-17-regions.md), checked on 2026-11-29.
  ET: {
    emergency: [
      line('Police', '991', '991', 'verified', 'https://www.federalpolice.gov.et/', {
        checked: '2026-11-29',
        note: 'Ethiopian Federal Police emergency line.'
      }),
      line('Fire', '939', '939', 'verified', 'https://addisfire.gov.et/', {
        checked: '2026-11-29',
        note: 'Fire and Disaster Risk Management Commission 24/7 toll-free line.'
      }),
      line('Ambulance', '907', '907', 'verified', 'https://redcrosseth.org/', {
        checked: '2026-11-29',
        note: 'Ethiopian Red Cross Society 24/7 toll-free ambulance line.'
      })
    ],
    poison: []
  },
  MG: {
    emergency: [
      line('Police', '117', '117', 'verified', 'https://www.gov.uk/foreign-travel-advice/madagascar', {
        checked: '2026-11-29',
        note: 'Police emergency line (17 from landlines; 119 for Gendarmerie nationale; coverage and dialing vary outside main cities).'
      }),
      line('Fire', '118', '118', 'verified', 'https://www.gov.uk/foreign-travel-advice/madagascar', {
        checked: '2026-11-29',
        note: 'Fire and emergency line (18 from landlines; local directories also cite 124 for fire and 118 for SAMU ambulance).'
      })
    ],
    poison: []
  },
  CD: {
    emergency: [
      line(
        'Police',
        '112',
        '112',
        'verified',
        'https://www.gov.uk/foreign-travel-advice/democratic-republic-of-the-congo',
        {
          checked: '2026-11-29',
          note: 'Police Nationale Congolaise in Kinshasa (coverage outside Kinshasa is limited; there is no general emergency medical number).'
        }
      ),
      line(
        'Fire',
        '118',
        '118',
        'verified',
        'https://www.gov.uk/foreign-travel-advice/democratic-republic-of-the-congo',
        {
          checked: '2026-11-29',
          note: 'Fire service in Kinshasa (Sapeurs-Pompiers).'
        }
      )
    ],
    poison: []
  },
  MM: {
    emergency: [
      line('Ambulance', '192', '192', 'verified', 'https://www.gov.uk/foreign-travel-advice/myanmar/getting-help', {
        checked: '2026-11-29',
        note: 'Emergency medical and ambulance line.'
      }),
      line('Fire', '191', '191', 'verified', 'https://www.fsd.gov.mm/', {
        checked: '2026-11-29',
        note: 'Myanmar Fire Services Department.'
      }),
      line('Police', '199', '199', 'verified', 'https://www.gov.uk/foreign-travel-advice/myanmar/getting-help', {
        checked: '2026-11-29',
        note: 'Police emergency line.'
      })
    ],
    poison: []
  },
  KH: {
    emergency: [
      line('Ambulance', '119', '119', 'verified', 'https://trc.gov.kh/en/emergency-number/', {
        checked: '2026-11-29',
        note: 'Emergency medical and ambulance line (also 115 for the Ministry of Health hotline).'
      }),
      line('Police', '117', '117', 'verified', 'https://trc.gov.kh/en/emergency-number/', {
        checked: '2026-11-29',
        note: 'Police emergency line.'
      }),
      line('Fire', '118', '118', 'verified', 'https://trc.gov.kh/en/emergency-number/', {
        checked: '2026-11-29',
        note: 'Fire service emergency line.'
      })
    ],
    poison: []
  },
  AZ: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://fhn.gov.az/', {
        checked: '2026-11-29',
        free: true,
        hours: 'around the clock',
        note: 'Unified emergency hotline of the Ministry of Emergency Situations (also 101 fire, 102 police, 104 gas).'
      }),
      line('Ambulance', '103', '103', 'verified', 'https://tabib.gov.az/', {
        checked: '2026-11-29',
        note: 'Emergency medical service.'
      })
    ],
    poison: []
  },
  // Round 18 Phase 0 (docs/round-18-regions.md), checked on 2026-11-30.
  SN: {
    emergency: [
      line('Police', '17', '17', 'verified', 'https://www.gov.uk/foreign-travel-advice/senegal', {
        checked: '2026-11-30',
        note: 'Police Secours emergency line.'
      }),
      line('Fire', '18', '18', 'verified', 'https://www.gov.uk/foreign-travel-advice/senegal', {
        checked: '2026-11-30',
        note: 'Fire and rescue service (Sapeurs-Pompiers).'
      }),
      line('Ambulance', '15 15', '1515', 'verified', 'https://samu.sn/', {
        checked: '2026-11-30',
        also: '15',
        alsoTel: '15',
        note: 'SAMU National emergency medical service (123 is Gendarmerie nationale).'
      })
    ],
    poison: [
      line(
        'Centre Anti Poison du Sénégal (CAPS), CHNU de Fann',
        '+221 818 00 15 15',
        '+221818001515',
        'verified',
        'https://www.who.int/tools/world-directory-of-poisons-centres',
        {
          checked: '2026-11-30',
          hours: '24/7, free',
          note: 'National toll-free poison control helpline listed in the WHO World Directory of Poisons Centres, open to the public and health workers.'
        }
      )
    ]
  },
  ML: {
    emergency: [
      line('Police', '101', '101', 'verified', 'https://www.sante.gov.ml/', {
        checked: '2026-11-30',
        note: 'Police Nationale short code (toll-free 80 00 11 15; legacy 17 also appears in directories).'
      }),
      line('Fire', '122', '122', 'verified', 'https://www.sante.gov.ml/', {
        checked: '2026-11-30',
        note: 'Protection Civile fire and rescue short code (toll-free 80 00 12 01; legacy 18 for fire and 15 for medical assistance also appear in directories).'
      })
    ],
    poison: []
  },
  GN: {
    emergency: [
      line('Police', '117', '117', 'verified', 'https://www.gov.uk/foreign-travel-advice/guinea', {
        checked: '2026-11-30',
        note: 'Police Nationale emergency line (there is no nationwide public SAMU ambulance short code).'
      }),
      line('Fire', '18', '18', 'verified', 'https://www.gov.uk/foreign-travel-advice/guinea', {
        checked: '2026-11-30',
        note: 'Sapeurs-Pompiers / Protection Civile fire and rescue line.'
      }),
      line('Gendarmerie', '122', '122', 'verified', 'https://www.gov.uk/foreign-travel-advice/guinea', {
        checked: '2026-11-30',
        note: 'Gendarmerie Nationale emergency line.'
      })
    ],
    poison: []
  },
  HT: {
    emergency: [
      line('Police', '114', '114', 'verified', 'https://www.gov.uk/foreign-travel-advice/haiti', {
        checked: '2026-11-30',
        also: '122',
        alsoTel: '122',
        note: 'Police Nationale d’Haïti emergency line (122 also connects to Police; local line reliability is limited).'
      }),
      line('Fire', '115', '115', 'verified', 'https://www.gov.uk/foreign-travel-advice/haiti', {
        checked: '2026-11-30',
        note: 'Fire service emergency line (local coverage and reliability are limited).'
      }),
      line('Ambulance', '116', '116', 'verified', 'https://www.gov.uk/foreign-travel-advice/haiti', {
        checked: '2026-11-30',
        note: 'Centre Ambulancier National emergency medical line (118 for Haitian Red Cross).'
      })
    ],
    poison: []
  },
  RS: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://www.srbija.gov.rs/', {
        checked: '2026-11-30',
        note: 'Unified emergency helpline.'
      }),
      line('Ambulance', '194', '194', 'verified', 'https://www.srbija.gov.rs/', {
        checked: '2026-11-30',
        note: 'Emergency medical service (Hitna medicinska pomoć).'
      }),
      line('Police', '192', '192', 'verified', 'https://www.srbija.gov.rs/', {
        checked: '2026-11-30',
        note: 'Police emergency line.'
      }),
      line('Fire', '193', '193', 'verified', 'https://www.srbija.gov.rs/', {
        checked: '2026-11-30',
        note: 'Fire and rescue service.'
      })
    ],
    poison: [
      line(
        'National Poison Control Centre, Military Medical Academy (VMA)',
        '011 360 84 40',
        '+381113608440',
        'verified',
        'https://vma.mod.gov.rs/',
        {
          checked: '2026-11-30',
          hours: '24/7',
          note: '24-hour duty toxicologist for the public and health workers.'
        }
      )
    ]
  },
  AL: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://www.gov.uk/foreign-travel-advice/albania/getting-help', {
        checked: '2026-11-30',
        note: 'Unified emergency helpline (also 129 for State Police).'
      }),
      line('Ambulance', '127', '127', 'verified', 'https://www.gov.uk/foreign-travel-advice/albania/getting-help', {
        checked: '2026-11-30',
        note: 'National Medical Emergency line.'
      }),
      line('Fire', '128', '128', 'verified', 'https://www.gov.uk/foreign-travel-advice/albania/getting-help', {
        checked: '2026-11-30',
        note: 'Fire and rescue service.'
      })
    ],
    poison: []
  },
  XK: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://www.gov.uk/foreign-travel-advice/kosovo/getting-help', {
        checked: '2026-11-30',
        note: 'Unified emergency helpline.'
      }),
      line('Police', '192', '192', 'verified', 'https://www.gov.uk/foreign-travel-advice/kosovo/getting-help', {
        checked: '2026-11-30',
        note: 'Kosovo Police emergency line.'
      }),
      line('Fire', '193', '193', 'verified', 'https://www.gov.uk/foreign-travel-advice/kosovo/getting-help', {
        checked: '2026-11-30',
        note: 'Fire and rescue service.'
      }),
      line('Ambulance', '194', '194', 'verified', 'https://www.gov.uk/foreign-travel-advice/kosovo/getting-help', {
        checked: '2026-11-30',
        note: 'Emergency medical service.'
      })
    ],
    poison: []
  },
  ER: {
    emergency: [
      line('Police', '113', '113', 'verified', 'https://www.gov.uk/foreign-travel-advice/eritrea', {
        checked: '2026-11-30',
        note: 'Police emergency line.'
      }),
      line('Fire', '116', '116', 'verified', 'https://www.gov.uk/foreign-travel-advice/eritrea', {
        checked: '2026-11-30',
        note: 'Fire service emergency line.'
      }),
      line('Ambulance', '122244', '122244', 'verified', 'https://www.gov.uk/foreign-travel-advice/eritrea', {
        checked: '2026-11-30',
        note: 'Ambulance emergency line.'
      })
    ],
    poison: []
  },
  LS: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://www.gov.ls/', {
        checked: '2026-11-30',
        note: 'National emergency line.'
      }),
      line('Ambulance', '121', '121', 'verified', 'https://www.gov.ls/', {
        checked: '2026-11-30',
        hours: '24 hours',
        note: 'National Ambulance line.'
      }),
      line(
        'Fire',
        '122',
        '122',
        'verified',
        'https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/lesotho',
        {
          checked: '2026-11-30',
          note: 'Fire brigade emergency line.'
        }
      ),
      line(
        'Police',
        '123',
        '123',
        'verified',
        'https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/lesotho',
        {
          checked: '2026-11-30',
          note: 'Police emergency line (112 is also primary).'
        }
      )
    ],
    poison: []
  },
  // Round 19 Phase 0 (docs/round-19-regions.md), checked on 2026-12-03.
  NO: {
    emergency: [
      line('Ambulance', '113', '113', 'verified', 'https://www.helsenorge.no/', {
        checked: '2026-12-03',
        note: 'Emergency medical service.'
      }),
      line('Police', '112', '112', 'verified', 'https://www.politiet.no/', {
        checked: '2026-12-03',
        note: 'Police emergency line.'
      }),
      line('Fire', '110', '110', 'verified', 'https://www.nkom.no/', {
        checked: '2026-12-03',
        note: 'Fire and rescue service.'
      })
    ],
    poison: [
      line('Giftinformasjonen', '22 59 13 00', '+4722591300', 'verified', 'https://www.helsenorge.no/', {
        checked: '2026-12-03',
        hours: '24 hours, every day',
        note: 'Norwegian Poisons Information Centre, for the public and health workers.'
      })
    ],
    advice: [
      line('Legevakt', '116 117', '116117', 'verified', 'https://www.helsenorge.no/', {
        checked: '2026-12-03',
        hours: '24 hours, every day',
        note: 'Urgent medical care when it is not life-threatening.'
      })
    ]
  },
  GE: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://112.gov.ge/', {
        checked: '2026-12-03',
        note: 'Unified emergency helpline.'
      })
    ],
    poison: []
  },
  BY: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://mchs.gov.by/', {
        checked: '2026-12-03',
        note: 'Unified emergency helpline.'
      }),
      line('Ambulance', '103', '103', 'verified', 'https://minzdrav.gov.by/', {
        checked: '2026-12-03',
        note: 'Emergency medical service.'
      }),
      line('Fire', '101', '101', 'verified', 'https://mchs.gov.by/', {
        checked: '2026-12-03',
        note: 'Fire and rescue service.'
      }),
      line('Police', '102', '102', 'verified', 'https://www.gov.uk/foreign-travel-advice/belarus', {
        checked: '2026-12-03',
        note: 'Police emergency line.'
      })
    ],
    poison: []
  },
  BA: {
    emergency: [
      line('Ambulance', '124', '124', 'verified', 'https://www.gov.uk/foreign-travel-advice/bosnia-and-herzegovina', {
        checked: '2026-12-03',
        note: 'Emergency medical service.'
      }),
      line('Police', '122', '122', 'verified', 'https://www.gov.uk/foreign-travel-advice/bosnia-and-herzegovina', {
        checked: '2026-12-03',
        note: 'Police emergency line.'
      }),
      line('Fire', '123', '123', 'verified', 'https://www.gov.uk/foreign-travel-advice/bosnia-and-herzegovina', {
        checked: '2026-12-03',
        note: 'Fire and rescue service.'
      })
    ],
    poison: [
      line('Centar za kontrolu trovanja (CKT)', '033 762 606', '+38733762606', 'verified', 'https://medicinarada.ba/', {
        checked: '2026-12-03',
        hours: '24 hours, every day',
        note: 'Sarajevo Canton Institute of Occupational Medicine poison centre, for the public and health workers.'
      })
    ]
  },
  MK: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://www.cuk.gov.mk/', {
        checked: '2026-12-03',
        note: 'Unified emergency helpline.'
      }),
      line('Ambulance', '194', '194', 'verified', 'https://www.gov.uk/foreign-travel-advice/north-macedonia', {
        checked: '2026-12-03',
        note: 'Emergency medical service.'
      }),
      line('Police', '192', '192', 'verified', 'https://www.gov.uk/foreign-travel-advice/north-macedonia', {
        checked: '2026-12-03',
        note: 'Police emergency line.'
      }),
      line('Fire', '193', '193', 'verified', 'https://www.gov.uk/foreign-travel-advice/north-macedonia', {
        checked: '2026-12-03',
        note: 'Fire and rescue service.'
      })
    ],
    poison: []
  },
  TM: {
    emergency: [
      line('Ambulance', '03', '03', 'verified', 'https://saglykhm.gov.tm/', {
        checked: '2026-12-03',
        also: '003',
        alsoTel: '003',
        note: 'Emergency medical service (003 from a mobile phone; 103 is also listed in some directories).'
      }),
      line('Fire', '01', '01', 'verified', 'https://www.gov.uk/foreign-travel-advice/turkmenistan', {
        checked: '2026-12-03',
        also: '001',
        alsoTel: '001',
        note: 'Fire and rescue service (001 from a mobile phone).'
      }),
      line('Police', '02', '02', 'verified', 'https://www.gov.uk/foreign-travel-advice/turkmenistan', {
        checked: '2026-12-03',
        also: '002',
        alsoTel: '002',
        note: 'Police emergency line (002 from a mobile phone).'
      })
    ],
    poison: []
  },
  MN: {
    emergency: [
      line('Ambulance', '103', '103', 'verified', 'https://www.gov.uk/foreign-travel-advice/mongolia', {
        checked: '2026-12-03',
        note: 'Emergency medical service.'
      }),
      line('Fire', '101', '101', 'verified', 'https://www.gov.uk/foreign-travel-advice/mongolia', {
        checked: '2026-12-03',
        note: 'Fire and rescue service.'
      }),
      line('Police', '102', '102', 'verified', 'https://www.gov.uk/foreign-travel-advice/mongolia', {
        checked: '2026-12-03',
        note: 'Police emergency line.'
      }),
      line('Emergency', '105', '105', 'verified', 'https://nema.gov.mn/', {
        checked: '2026-12-03',
        note: 'National Emergency Management Agency (NEMA) disaster and rescue line.'
      })
    ],
    poison: []
  },
  KG: {
    emergency: [
      line('Emergency', '112', '112', 'verified', 'https://mchs.gov.kg/', {
        checked: '2026-12-03',
        note: 'Unified emergency helpline.'
      }),
      line('Ambulance', '103', '103', 'verified', 'https://www.gov.uk/foreign-travel-advice/kyrgyzstan', {
        checked: '2026-12-03',
        note: 'Emergency medical service.'
      }),
      line('Fire', '101', '101', 'verified', 'https://www.gov.uk/foreign-travel-advice/kyrgyzstan', {
        checked: '2026-12-03',
        note: 'Fire and rescue service.'
      }),
      line('Police', '102', '102', 'verified', 'https://www.gov.uk/foreign-travel-advice/kyrgyzstan', {
        checked: '2026-12-03',
        note: 'Police emergency line.'
      })
    ],
    poison: []
  }
};

// Each EU country's health ministry, linked where no public poison line could
// be confirmed (docs/i18n-plan.md, Phase 4): never a guessed number.
//
//   name     in its own language
//   url      its own home page, or its page on poisoning

// Lithuania's ministry site answered only with a bot check, so it is not linked.
const MINISTRIES = {
  AT: {
    name: 'Bundesministerium für Arbeit, Soziales, Gesundheit, Pflege und Konsumentenschutz',
    url: 'https://www.gesundheit.gv.at/krankheiten/vergiftungsinformation/vergiftung-vorgehen-notfall.html',
    status: 'verified',
    checked: CHECKED
  },
  BE: {
    name: 'FOD Volksgezondheid / SPF Santé publique',
    url: 'https://www.health.belgium.be/fr',
    status: 'verified',
    checked: CHECKED
  },
  BG: {
    name: 'Министерство на здравеопазването',
    url: 'https://www.mh.government.bg/',
    status: 'verified',
    checked: CHECKED
  },
  HR: { name: 'Ministarstvo zdravstva', url: 'https://zdravlje.gov.hr/', status: 'verified', checked: CHECKED },
  CY: { name: 'Υπουργείο Υγείας', url: 'https://www.gov.cy/moh/', status: 'verified', checked: CHECKED },
  CZ: { name: 'Ministerstvo zdravotnictví', url: 'https://mzd.gov.cz/', status: 'verified', checked: CHECKED },
  DK: { name: 'Sundheds- og Kirkeministeriet', url: 'https://www.ism.dk/', status: 'verified', checked: CHECKED },
  EE: { name: 'Sotsiaalministeerium', url: 'https://www.sm.ee/', status: 'verified', checked: CHECKED },
  FI: { name: 'Sosiaali- ja terveysministeriö', url: 'https://stm.fi/', status: 'verified', checked: CHECKED },
  FR: { name: 'Ministère chargé de la santé', url: 'https://sante.gouv.fr/', status: 'verified', checked: CHECKED },
  DE: {
    name: 'Bundesministerium für Gesundheit',
    url: 'https://www.bundesgesundheitsministerium.de/',
    status: 'verified',
    checked: CHECKED
  },
  GR: { name: 'Υπουργείο Υγείας', url: 'https://www.moh.gov.gr/', status: 'verified', checked: CHECKED },
  HU: {
    name: 'Egészségügyi Minisztérium',
    url: 'https://kormany.hu/kormanyzat/egeszsegugyi-miniszterium',
    status: 'verified',
    checked: CHECKED
  },
  IE: {
    name: 'Department of Health',
    url: 'https://www.gov.ie/en/department-of-health/',
    status: 'verified',
    checked: CHECKED
  },
  IT: { name: 'Ministero della Salute', url: 'https://www.salute.gov.it/', status: 'verified', checked: CHECKED },
  LV: { name: 'Veselības ministrija', url: 'https://www.vm.gov.lv/', status: 'verified', checked: CHECKED },
  LT: { name: 'Sveikatos apsaugos ministerija', url: 'https://sam.lrv.lt/lt/', status: 'unverified', checked: CHECKED },
  LU: {
    name: 'Ministère de la Santé et de la Sécurité sociale',
    url: 'https://m3s.gouvernement.lu/fr.html',
    status: 'verified',
    checked: CHECKED
  },
  MT: { name: 'Ministry for Health', url: 'https://health.gov.mt/', status: 'verified', checked: CHECKED },
  NL: {
    name: 'Ministerie van Volksgezondheid, Welzijn en Sport',
    url: 'https://www.rijksoverheid.nl/ministeries/ministerie-van-volksgezondheid-welzijn-en-sport',
    status: 'verified',
    checked: CHECKED
  },
  PL: { name: 'Ministerstwo Zdrowia', url: 'https://www.gov.pl/web/zdrowie', status: 'verified', checked: CHECKED },
  PT: {
    name: 'Ministério da Saúde',
    url: 'https://www.sns24.gov.pt/pt/tema/intoxicacoes-e-envenenamentos/intoxicacoes/como-agir-em-caso-de-intoxicacao/',
    status: 'verified',
    checked: CHECKED
  },
  RO: { name: 'Ministerul Sănătății', url: 'https://www.ms.ro/', status: 'verified', checked: CHECKED },
  SK: {
    name: 'Ministerstvo zdravotníctva Slovenskej republiky',
    url: 'https://www.health.gov.sk/',
    status: 'verified',
    checked: CHECKED
  },
  SI: {
    name: 'Ministrstvo za zdravje',
    url: 'https://www.gov.si/drzavni-organi/ministrstva/ministrstvo-za-zdravje/',
    status: 'verified',
    checked: CHECKED
  },
  ES: { name: 'Ministerio de Sanidad', url: 'https://www.sanidad.gob.es/', status: 'verified', checked: CHECKED },
  SE: {
    name: 'Socialdepartementet',
    url: 'https://www.regeringen.se/sveriges-regering/socialdepartementet/',
    status: 'verified',
    checked: CHECKED
  },
  JP: { name: '厚生労働省', url: 'https://www.mhlw.go.jp/', status: 'verified', checked: '2026-10-14' },
  TR: { name: 'Sağlık Bakanlığı', url: 'https://www.saglik.gov.tr/', status: 'verified', checked: '2026-10-14' },
  KR: { name: '보건복지부', url: 'https://www.mohw.go.kr/', status: 'verified', checked: '2026-10-13' },
  TW: { name: '衛生福利部', url: 'https://www.mohw.gov.tw/', status: 'verified', checked: '2026-10-12' },
  SG: { name: 'Ministry of Health', url: 'https://www.moh.gov.sg/', status: 'verified', checked: '2026-10-12' },
  // www.moh.gov.my answers 403; the ministry's name was read on its food safety division's site.
  MY: {
    name: 'Kementerian Kesihatan Malaysia',
    url: 'https://hq.moh.gov.my/fsq/',
    status: 'verified',
    checked: '2026-10-16'
  },
  HK: {
    name: 'Department of Health (衞生署)',
    url: 'https://www.dh.gov.hk/',
    status: 'verified',
    checked: '2026-10-16'
  },
  ID: { name: 'Kementerian Kesehatan', url: 'https://kemkes.go.id/', status: 'verified', checked: '2026-10-16' },
  // The subcontinent's and the Arab world's (scratch/round6/research/in-pk-bd.md and eg-ae-ma-dz.md).
  // India's own site renders its text in script, so its name was read on the National Portal of India.
  IN: {
    name: 'Ministry of Health and Family Welfare',
    url: 'https://mohfw.gov.in/',
    status: 'verified',
    checked: '2026-10-19'
  },
  PK: {
    name: 'Ministry of National Health Services, Regulations and Coordination',
    url: 'https://www.nhsrc.gov.pk/',
    status: 'verified',
    checked: '2026-10-19'
  },
  BD: {
    name: 'স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়',
    url: 'https://mohfw.gov.bd/',
    status: 'verified',
    checked: '2026-10-19'
  },
  EG: { name: 'وزارة الصحة والسكان', url: 'https://www.mohp.gov.eg/', status: 'verified', checked: '2026-10-19' },
  // The UAE's federal ministry and Algeria's refused the connection; each was read only in the
  // Internet Archive (2026-07-12 and 2022-08-24), so neither is linked.
  AE: { name: 'وزارة الصحة ووقاية المجتمع', url: 'https://mohap.gov.ae/', status: 'unverified', checked: '2026-10-19' },
  MA: {
    name: 'Ministère de la Santé et de la Protection Sociale',
    url: 'https://www.sante.gov.ma/',
    status: 'verified',
    checked: '2026-10-19'
  },
  DZ: { name: 'Ministère de la Santé', url: 'https://www.sante.gov.dz/', status: 'unverified', checked: '2026-10-19' },
  // Sri Lanka's and Nepal's, as their own sites name them (scratch/round8/india-data/report.md).
  LK: {
    name: 'Ministry of Health and Mass Media',
    url: 'https://www.health.gov.lk/',
    status: 'verified',
    checked: '2026-10-21'
  },
  NP: {
    name: 'स्वास्थ्य तथा खाद्य स्वच्छता मन्त्रालय',
    url: 'https://mohp.gov.np/',
    status: 'verified',
    checked: '2026-10-21'
  },
  // Round 10's, as their own sites name them (scratch/round10/c-africa-latam/emergency-sources.md).
  MX: { name: 'Secretaría de Salud', url: 'https://www.gob.mx/salud', status: 'verified', checked: '2026-10-30' },
  BR: { name: 'Ministério da Saúde', url: 'https://www.gov.br/saude/pt-br', status: 'verified', checked: '2026-10-30' },
  AR: {
    name: 'Ministerio de Salud',
    url: 'https://www.argentina.gob.ar/salud',
    status: 'verified',
    checked: '2026-10-30'
  },
  CL: { name: 'Ministerio de Salud', url: 'https://www.minsal.cl/', status: 'verified', checked: '2026-10-30' },
  ZA: {
    name: 'National Department of Health',
    url: 'https://www.health.gov.za/',
    status: 'verified',
    checked: '2026-10-30'
  },
  KE: { name: 'Ministry of Health', url: 'https://www.health.go.ke/', status: 'verified', checked: '2026-10-30' },
  GH: { name: 'Ministry of Health', url: 'https://www.moh.gov.gh/', status: 'verified', checked: '2026-10-30' },
  // Round 11's (scratch/round11/a-regions/*-findings.md). Guatemala's ministry refused the fetch, Zimbabwe's
  // has a self-signed certificate and Côte d'Ivoire's shows no name: none of the three is linked.
  NG: {
    name: 'Federal Ministry of Health and Social Welfare',
    url: 'https://www.health.gov.ng/',
    status: 'verified',
    checked: '2026-11-02'
  },
  UG: { name: 'Ministry of Health', url: 'https://health.go.ug/', status: 'verified', checked: '2026-11-02' },
  EC: {
    name: 'Ministerio de Salud Pública',
    url: 'https://www.salud.gob.ec/',
    status: 'verified',
    checked: '2026-11-02'
  },
  CO: {
    name: 'Ministerio de Salud y Protección Social',
    url: 'https://www.minsalud.gov.co/',
    status: 'verified',
    checked: '2026-11-02'
  },
  CR: {
    name: 'Ministerio de Salud',
    url: 'https://www.ministeriodesalud.go.cr/',
    status: 'verified',
    checked: '2026-11-02'
  },
  UY: {
    name: 'Ministerio de Salud Pública',
    url: 'https://www.gub.uy/ministerio-salud-publica/',
    status: 'verified',
    checked: '2026-11-02'
  },
  PY: {
    name: 'Ministerio de Salud Pública y Bienestar Social',
    url: 'https://www.mspbs.gov.py/',
    status: 'verified',
    checked: '2026-11-02'
  },
  GT: {
    name: 'Ministerio de Salud Pública y Asistencia Social',
    url: 'https://www.mspas.gob.gt/',
    status: 'unverified',
    checked: '2026-11-02'
  },
  RW: { name: 'Ministry of Health', url: 'https://www.moh.gov.rw/', status: 'verified', checked: '2026-11-02' },
  BW: {
    name: 'Ministry of Health and Wellness',
    url: 'https://www.moh.gov.bw/',
    status: 'verified',
    checked: '2026-11-02'
  },
  CM: {
    name: 'Ministère de la Santé Publique',
    url: 'https://www.minsante.cm/',
    status: 'verified',
    checked: '2026-11-02'
  },
  // Round 15b (docs/round-15b-regions.md), checked on 2026-11-29.
  UA: {
    name: 'Міністерство охорони здоров’я України',
    url: 'https://moz.gov.ua/',
    status: 'verified',
    checked: '2026-11-29'
  },
  IL: {
    name: 'משרד הבריאות',
    url: 'https://www.gov.il/en/departments/ministry_of_health',
    status: 'verified',
    checked: '2026-11-29'
  },
  AM: {
    name: 'Հայաստանի Հանրապետության առողջապահության նախարարություն',
    url: 'https://health.gov.am/',
    status: 'verified',
    checked: '2026-11-29'
  },
  IQ: {
    name: 'وزارة الصحة العراقية',
    url: 'https://moh.gov.iq/',
    status: 'verified',
    checked: '2026-11-29'
  },
  IR: {
    name: 'وزارت بهداشت، درمان و آموزش پزشکی',
    url: 'https://behdasht.gov.ir/',
    status: 'verified',
    checked: '2026-11-29'
  },
  SY: {
    name: 'وزارة الصحة',
    url: 'https://www.moh.gov.sy/',
    status: 'verified',
    checked: '2026-11-29'
  },
  // Round 17 Phase 0 (docs/round-17-regions.md), checked on 2026-11-29.
  ET: { name: 'Ministry of Health', url: 'https://moh.gov.et/', status: 'verified', checked: '2026-11-29' },
  MG: {
    name: 'Ministère de la Santé Publique',
    url: 'https://www.msanp.gov.mg/',
    status: 'verified',
    checked: '2026-11-29'
  },
  CD: {
    name: 'Ministère de la Santé Publique, Hygiène et Prévoyance Sociale',
    url: 'https://sante.gouv.cd/',
    status: 'verified',
    checked: '2026-11-29'
  },
  MM: { name: 'Ministry of Health', url: 'https://moh.gov.mm/', status: 'unverified', checked: '2026-11-29' },
  KH: { name: 'ក្រសួងសុខាភិបាល', url: 'https://moh.gov.kh/', status: 'verified', checked: '2026-11-29' },
  AZ: {
    name: 'Azərbaycan Respublikası Səhiyyə Nazirliyi',
    url: 'https://sehiyye.gov.az/',
    status: 'verified',
    checked: '2026-11-29'
  },
  // Round 18 Phase 0 (docs/round-18-regions.md), checked on 2026-11-30.
  SN: {
    name: "Ministère de la Santé et de l'Hygiène Publique",
    url: 'https://www.sante.gouv.sn/',
    status: 'verified',
    checked: '2026-11-30'
  },
  ML: {
    name: 'Ministère de la Santé et du Développement Social',
    url: 'https://www.sante.gov.ml/',
    status: 'verified',
    checked: '2026-11-30'
  },
  GN: {
    name: "Ministère de la Santé et de l'Hygiène Publique",
    url: 'https://sante.gov.gn/',
    status: 'verified',
    checked: '2026-11-30'
  },
  HT: {
    name: 'Ministère de la Santé Publique et de la Population',
    url: 'https://www.mspp.gouv.ht/',
    status: 'verified',
    checked: '2026-11-30'
  },
  RS: {
    name: 'Министарство здравља Републике Србије',
    url: 'https://www.zdravlje.gov.rs/',
    status: 'verified',
    checked: '2026-11-30'
  },
  AL: {
    name: 'Ministria e Shëndetësisë dhe Mirëqenies Sociale',
    url: 'https://shendetesia.gov.al/',
    status: 'verified',
    checked: '2026-11-30'
  },
  XK: {
    name: 'Ministria e Shëndetësisë',
    url: 'https://msh.rks-gov.net/',
    status: 'verified',
    checked: '2026-11-30'
  },
  ER: { name: 'Ministry of Health', url: 'https://moh.gov.er/', status: 'unverified', checked: '2026-11-30' },
  LS: { name: 'Ministry of Health', url: 'https://health.gov.ls/', status: 'verified', checked: '2026-11-30' },
  // Round 19 Phase 0 (docs/round-19-regions.md), checked on 2026-12-03.
  NO: {
    name: 'Helse- og omsorgsdepartementet',
    url: 'https://www.helsenorge.no/',
    status: 'verified',
    checked: '2026-12-03'
  },
  GE: {
    name: 'საქართველოს ოკუპირებული ტერიტორიებიდან დევნილთა, შრომის, ჯანმრთელობისა და სოციალური დაცვის სამინისტრო',
    url: 'https://www.moh.gov.ge/',
    status: 'verified',
    checked: '2026-12-03'
  },
  BY: {
    name: 'Міністэрства аховы здароўя Рэспублікі Беларусь',
    url: 'https://minzdrav.gov.by/',
    status: 'verified',
    checked: '2026-12-03'
  },
  BA: {
    name: 'Federalno ministarstvo zdravstva',
    url: 'https://fmoh.gov.ba/',
    status: 'verified',
    checked: '2026-12-03'
  },
  MK: {
    name: 'Министерство за здравство',
    url: 'https://zdravstvo.gov.mk/',
    status: 'verified',
    checked: '2026-12-03'
  },
  TM: {
    name: 'Türkmenistanyň Saglygy goraýyş we derman senagaty ministrligi',
    url: 'https://saglykhm.gov.tm/',
    status: 'verified',
    checked: '2026-12-03'
  },
  MN: {
    name: 'Эрүүл мэндийн яам',
    url: 'https://moh.gov.mn/',
    status: 'verified',
    checked: '2026-12-03'
  },
  KG: {
    name: 'Кыргыз Республикасынын Саламаттык сактоо министрлиги',
    url: 'https://med.kg/',
    status: 'verified',
    checked: '2026-12-03'
  }
};

/** A region's health ministry, where it may be shown (verified); null otherwise. */
const ministryFor = (code) => {
  const ministry = MINISTRIES[code];
  return ministry && ministry.status === 'verified' ? ministry : null;
};

/** A region's entries that may be shown: verified ones. */
const shownFor = (code) => {
  const entry = SAFETY[code];
  if (!entry) return null;
  const shown = (list) => (list || []).filter((item) => item.status === 'verified');
  return {
    emergency: shown(entry.emergency),
    poison: shown(entry.poison),
    animals: shown(entry.animals),
    advice: shown(entry.advice)
  };
};

/** The words in a line that a translation may change; numbers and addresses never. */
const TEXT_FIELDS = ['name', 'hours', 'note', 'fee', 'animals', 'area'];

/** Every piece of text shown, once, for translators. */
const texts = () => {
  const all = new Set();
  for (const code of Object.keys(SAFETY)) {
    const shown = shownFor(code);
    for (const line of [...shown.emergency, ...shown.poison, ...shown.animals, ...shown.advice]) {
      for (const field of TEXT_FIELDS) if (line[field]) all.add(line[field]);
    }
  }
  return [...all];
};

module.exports = { SAFETY, MINISTRIES, shownFor, ministryFor, CHECKED, textKey, texts };
