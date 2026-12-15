/** One SK large cone: its number as printed ('022', '015a', '7') and its nominal melt-down temperature. */
export interface SkCone {
  cone: string;
  /** The standard's reference temperature in °C: nominal (JIS), not a measured bend. */
  celsius: number;
}

/** The SK (JIS R 8101) chart and where it was read (lib/cones/index.js). */
export interface SkChart {
  /** What the figures are: 'nominal (JIS)'. */
  basis: string;
  standard: string;
  size: 'large';
  /** The seller whose table the figures are read from, in Japanese. */
  seller: string;
  source: string;
  standardUrl: string;
  standardStatus: string;
  /** YYYY-MM-DD */
  standardReconfirmed: string;
  status: 'verified' | 'secondary' | 'extract' | 'unverified';
  /** YYYY-MM-DD */
  checked: string;
  note: string;
  cones: ReadonlyArray<SkCone>;
}

export const SK: SkChart;

/** One cone of the chart Glazecalc uses: its figure for large cones at 150 °C an hour, Orton's older chart. */
export interface OrtonCone {
  cone: string;
  celsius: number;
}

/** One cone of Orton's current chart: °C by heating rate (°C an hour over the last 100 °C), where Orton prints one. */
export interface OrtonPublishedCone {
  /** As printed; half cones as '05.5' and '5.5'. */
  cone: string;
  /** Self-supporting regular cones (SSB), at 15, 60 and 150 °C an hour. */
  selfSupporting: Readonly<Partial<Record<15 | 60 | 150, number>>>;
  /** Large regular cones (LRB), at 60 and 150 °C an hour. */
  large?: Readonly<Partial<Record<60 | 150, number>>>;
  /** Large cones Orton makes with another composition and other equivalents (13 and 14). */
  largeDiffers?: true;
}

/** One high-temperature cone (15 to 42) from Fred Olsen, The Kiln Book (Table A-11, after Beerman, NBS 1956, and empirical PCE data). */
export interface OrtonHighCone {
  /** As stored; half cones as '31.5' and '32.5'. */
  cone: string;
  /** Large cones heated at 60 and 150 °C an hour, where determined (15 to 36, except 31.5). */
  large?: Readonly<{ 60: number; 150: number }>;
  /** PCE (Pyrometric Cone Equivalent) refractory test cones heated at 150 °C an hour. */
  pce150: number;
  /** Marked * in Olsen's Table A-11 as approximate empirical figures outside Beerman's NBS calibration (38 to 42). */
  approximate?: true;
}

/** The Orton charts and where they were read (lib/cones/index.js). */
export interface OrtonCharts {
  /** What Glazecalc shows and checks by: Orton's older chart, large cones at 150 °C an hour, 022 to 15. */
  chart: {
    basis: string;
    size: 'large';
    rate: number;
    title: string;
    source: string;
    reprintedBy: string;
    alsoIn: string;
    status: 'verified' | 'secondary' | 'extract' | 'unverified';
    /** YYYY-MM-DD */
    checked: string;
    note: string;
    cones: ReadonlyArray<OrtonCone>;
  };
  /** Orton's own current figures, 022 to 14. */
  published: {
    title: string;
    publisher: string;
    year: number;
    source: string;
    current: string;
    products: string;
    status: 'verified' | 'secondary' | 'extract' | 'unverified';
    /** YYYY-MM-DD */
    checked: string;
    note: string;
    cones: ReadonlyArray<OrtonPublishedCone>;
  };
  /** Historical NBS and empirical high-temperature figures for cones 15 to 42 (Fred Olsen, The Kiln Book, Table A-11). */
  highCones: {
    book: string;
    author: string;
    primarySource: string;
    status: 'verified' | 'secondary' | 'extract' | 'unverified';
    /** YYYY-MM-DD */
    checked: string;
    cones: ReadonlyArray<OrtonHighCone>;
  };
}

export const ORTON: OrtonCharts;

/** The charts' notes, which the cone chart shows in the page's language where there is a translation (lib/cones/index.js). */
export function texts(): string[];
