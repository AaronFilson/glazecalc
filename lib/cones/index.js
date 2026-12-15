'use strict';

// The cone charts as the app shows them (docs/adr/0030-nameless-chemistry-core.md): what each chart is,
// its sources and its notes, with the figures of the catalog's charts (lib/catalog/cones.ts), whose
// comments say where each comes from.
const { SK_CONES, ORTON_CHART_CONES, ORTON_PUBLISHED_CONES } = require('../catalog/host/index.ts');

const SK = {
  /** What the figures are: the standard's reference values, not a measured bend. */
  basis: 'nominal (JIS)',
  standard: 'JIS R 8101:1999',
  size: 'large',
  /** The seller whose table the figures are read from. */
  seller: '有恒商事株式会社',
  source: 'http://www.yukotrading.co.jp/pdf/segercone_table.pdf',
  /** The JSA's listing of the standard: in force, reconfirmed 2023-10-20. */
  standardUrl: 'https://webdesk.jsa.or.jp/books/W11M0090/index/?bunsyo_id=JIS+R+8101:1999',
  standardStatus: '有効',
  standardReconfirmed: '2023-10-20',
  status: 'verified',
  /** Read again on 2026-10-19 (the same PDF, Last-Modified 2017-12-20): large cones end at SK 20; SK 26 to 42 are small cones for refractories. */
  checked: '2026-10-19',
  /** The plan's wording (docs/asia-plan.md, Phase B item 3), for the chart to carry. */
  note:
    "The standard gives reference temperatures. At a potter's rate of about 100 °C/h, Kyoto's municipal institute " +
    'measured its own Kyoto cones bending 47–79 °C cooler than the JIS figure for the same number; we found no such ' +
    'measurements for SK cones to JIS. Set a witness cone and compare.',
  cones: SK_CONES
};

const ORTON = {
  chart: {
    /** What the figures are, in a few words. */
    basis: "Orton's older chart, large cones at 150 °C an hour",
    size: 'large',
    /** °C an hour over the last 100 °C. */
    rate: 150,
    title:
      'Temperature equivalents for Orton standard pyrometric cones (as determined at the National Bureau of Standards)',
    /** A reprint by a kiln maker, not Orton's own copy. */
    source: 'https://hotkilns.com/sites/default/files/pdf/dawson-cones.pdf',
    reprintedBy: 'W P Dawson Inc (©2000)',
    alsoIn: 'https://www.fireright.com/docs/general/pcomecharts.pdf',
    status: 'secondary',
    checked: '2026-10-19',
    note:
      "Orton's older chart for large cones heated at 150 °C an hour over the last 100 °C, as kiln makers reprint it; " +
      "Orton's current figures for large cones at that rate differ from it by up to 19 °C. Orton publishes no figure " +
      'above cone 14, and this chart none above cone 15. Cones measure heatwork, not temperature: set a witness cone.',
    cones: ORTON_CHART_CONES
  },
  published: {
    title: 'Temperature Equivalents for Orton Pyrometric Cones (°C), Cone Numbers 022-14',
    publisher: 'The Edward Orton Jr. Ceramic Foundation',
    year: 2016,
    source: 'https://www.ortonceramic.com/files/2676/File/Orton-Cone-Chart-C-022-14-2016.pdf',
    /** The chart on Orton's site today: cones 022 to 12, the same figures. */
    current: 'https://www.ortonceramic.com/_files/ugd/7c9d79_655ff5f02f474711ad75e37f7f5bd03b.pdf',
    /** Orton's pages for each cone, which give 13 and 14 as the 2016 chart does. */
    products: 'https://www.ortonceramic.com/large-cones',
    status: 'verified',
    checked: '2026-10-19',
    note:
      'Rates are over the last 100 °C of the firing. Large cones 13 and 14 have different compositions and ' +
      'different temperature equivalents; Orton publishes no figure above cone 14.',
    cones: ORTON_PUBLISHED_CONES
  },
  /**
   * High-temperature and refractory cones 15 to 42 (Fred Olsen, The Kiln Book, Appendix Table A-11, pp. 307–308):
   * large cones heated at 60 and 150 °C an hour and PCE (Pyrometric Cone Equivalent) refractory test cones heated
   * at 150 °C an hour, from H.P. Beerman's calibrations at the National Bureau of Standards (Journal of the American
   * Ceramic Society, Vol. 39, 1956) together with approximate empirical PCE values (marked *) for cones 38 to 42.
   * Stored in °C so °F is computed consistently without carrying two typeset misprints in the printed °F columns
   * (PCE 27 printed 1984°F for 1640°C = 2984°F; PCE 36 printed 3308°F from row 37 for 1804°C = 3279°F).
   */
  highCones: {
    book: 'The Kiln Book, Table A-11',
    author: 'Fred Olsen',
    primarySource: 'H.P. Beerman, NBS (J. Am. Ceram. Soc., Vol. 39, 1956)',
    status: 'secondary',
    checked: '2026-12-15',
    cones: Object.freeze(
      [
        ['15', 1424, 1431, 1430, false],
        ['16', 1455, 1473, 1491, false],
        ['17', 1477, 1485, 1512, false],
        ['18', 1500, 1506, 1522, false],
        ['19', 1520, 1528, 1541, false],
        ['20', 1542, 1549, 1564, false],
        ['23', 1586, 1590, 1605, false],
        ['26', 1589, 1605, 1621, false],
        ['27', 1614, 1627, 1640, false],
        ['28', 1614, 1633, 1646, false],
        ['29', 1624, 1645, 1659, false],
        ['30', 1636, 1654, 1665, false],
        ['31', 1661, 1679, 1683, false],
        ['31.5', null, null, 1699, false],
        ['32', 1706, 1717, 1717, false],
        ['32.5', 1718, 1730, 1724, false],
        ['33', 1732, 1741, 1743, false],
        ['34', 1757, 1759, 1763, false],
        ['35', 1784, 1784, 1785, false],
        ['36', 1798, 1796, 1804, false],
        ['37', null, null, 1820, false],
        ['38', null, null, 1850, true],
        ['39', null, null, 1865, true],
        ['40', null, null, 1885, true],
        ['41', null, null, 1970, true],
        ['42', null, null, 2015, true]
      ].map(([cone, large60, large150, pce150, approximate]) =>
        Object.freeze({
          cone,
          ...(large60 !== null && { large: Object.freeze({ 60: large60, 150: large150 }) }),
          pce150,
          ...(approximate && { approximate: true })
        })
      )
    )
  }
};

/**
 * The charts' notes, the words the cone chart shows beside the figures. They are
 * translated under their textKey (lib/regions/languages.js), like a material's
 * hazards, so a translation shows only for exactly the English it was made from
 * (scripts/i18n-sources.mjs writes them into records/en.json).
 * @returns {string[]}
 */
const texts = () => [SK.note, ORTON.chart.note, ORTON.published.note];

module.exports = { SK, ORTON, texts };
