/** A page title without its trailing " - Glazecalc" or " – Glazecalc" brand suffix. */
export const withoutBrand = (title: string): string => title.replace(/ [-–] Glazecalc$/, '');

/** Short label for the cone chart link: the part of titles.cones before the colon (ASCII, full-width, Ethiopic, or Armenian). */
export const conesLabel = (title: string): string =>
  withoutBrand(title)
    .split(/[:：፥։․]/)[0]!
    .trim();
