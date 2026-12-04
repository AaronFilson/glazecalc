import { formatFormula, oxidesGivenIn } from '../../../../lib/chemistry';
import text from '../../../../lib/catalog/data/materials.ndjson';
import { materialSlug } from '../../../../lib/material-slug';
import { Material } from '../../core/models';

/**
 * The standard materials, from the file the database is seeded from
 * (lib/catalog/data/materials.ndjson, scripts/seed-standard.js), in the bundle, so each
 * material's public page is rendered with its data at build time and needs no
 * request. The pages list the same materials as lib/pages.js (MATERIAL_PAGES).
 */
export const STANDARD_MATERIALS: readonly Material[] = text
  .split('\n')
  .filter((line) => line.trim())
  .map((line) => {
    const record = JSON.parse(line) as Omit<Material, '_id'> & { _id: string | { $oid: string } };
    const { _id, ...rest } = record;
    return { ...rest, _id: typeof _id === 'string' ? _id : _id.$oid };
  });

const BY_SLUG = new Map(STANDARD_MATERIALS.map((material) => [materialSlug(material.name), material]));

/** A material's address part, from its name: "Ferro Frit 3134" is ferro-frit-3134. */
export { materialSlug };

/** The standard material at an address part, or undefined. */
export const materialBySlug = (slug: string | null | undefined): Material | undefined =>
  slug ? BY_SLUG.get(slug) : undefined;

/** The address of a material's page, as the router writes it: /materials/ferro-frit-3134. */
export const materialPath = (material: Pick<Material, 'name'>): string => '/materials/' + materialSlug(material.name);

/** The page of a material by its name or one of its other names, if the library has one; otherwise undefined. */
export const materialNamed = (name: string): Material | undefined => BY_SLUG.get(materialSlug(name));

const PAREN_RE = /^(.+?) \(([^)]+)\)$/;
const JA_SCRIPT_RE = /[\u3040-\u30ff\u4e00-\u9fff]/;

/**
 * Formats a standard material's display label in `language`:
 * leads with the localized generic name + English name in parentheses (`Quarzmehl (Silica)`, `珪石 (Silica)`),
 * flips embedded Japanese/Vietnamese native parentheticals (`天草陶石 (Amakusa Pottery Stone)`),
 * and leaves supplier/trade names (`Ferro Frit 3134`, `EPK Kaolin`) untouched.
 */
export function localizedMaterialLabel(
  material: Pick<Material, 'name'>,
  language: string,
  localizedName?: string
): string {
  const english = material.name;
  if (!language || language === 'en') return english;
  const loc = localizedName?.trim();
  if (loc && loc.toLowerCase() !== english.toLowerCase()) {
    const baseEnglish = english.replace(/ \([^)]+\)$/, '');
    if (loc.toLowerCase() === baseEnglish.toLowerCase()) return loc;
    const locParen = PAREN_RE.exec(loc);
    if (locParen) {
      const [, locOuter, locInner] = locParen;
      if (locOuter!.trim().toLowerCase() === baseEnglish.toLowerCase()) return loc;
      return `${locOuter!.trim()} — ${locInner!.trim()} (${baseEnglish})`;
    }
    return `${loc} (${baseEnglish})`;
  }
  const paren = PAREN_RE.exec(english);
  if (paren) {
    const [, outer, inner] = paren;
    if (language === 'ja' && JA_SCRIPT_RE.test(inner!)) {
      return `${inner} (${outer})`;
    }
    if (language === 'vi' && (inner === 'Tro trấu' || inner === 'Đất sét trắng Trúc Thôn')) {
      return `${inner} (${outer})`;
    }
  }
  return english;
}

/** Published famous glazes that use each standard material (English titles; localized titles come from `materials.famous.<slug>`). */
export const FAMOUS_BY_MATERIAL: Readonly<Record<string, ReadonlyArray<{ slug: string; name: string }>>> = {
  'ababi-basalt-bali': [{ slug: 'ababi-basalt-glaze', name: 'Ababi Basalt Glaze' }],
  'abuja-clay': [{ slug: 'abuja-stoneware-celadon', name: 'Abuja Stoneware Celadon (A.4)' }],
  'albany-slip': [{ slug: 'albany-slip', name: 'Albany Slip' }],
  'alumina-hydrate': [{ slug: 'multan-kashi', name: 'Multan Kashi' }],
  'bangka-kaolin-indonesia': [{ slug: 'ababi-basalt-glaze', name: 'Ababi Basalt Glaze' }],
  borax: [{ slug: 'jaipur-blue-pottery', name: 'Jaipur Blue Pottery' }],
  'boric-acid': [{ slug: 'jaipur-blue-pottery', name: 'Jaipur Blue Pottery' }],
  dolomite: [{ slug: 'multan-kashi', name: 'Multan Kashi' }],
  'epk-kaolin': [
    { slug: 'bangladesh-porcelain-clear', name: 'Bangladeshi Porcelain Tableware Clear Glaze' },
    { slug: 'egyptian-faience', name: 'Egyptian Faience Turquoise Glaze' },
    { slug: 'iznik', name: 'İznik' },
    { slug: 'kashan-turquoise', name: 'Iranian Stonepaste Turquoise Glaze (Kashan / Persian Fritware)' },
    { slug: 'ngongo-mbata-faience', name: 'Ngongo Mbata Trade Faience' },
    { slug: 'talavera-poblana', name: 'Talavera Poblana' }
  ],
  'ferro-frit-3110': [
    { slug: 'egyptian-faience', name: 'Egyptian Faience Turquoise Glaze' },
    { slug: 'iznik', name: 'İznik' },
    { slug: 'kashan-turquoise', name: 'Iranian Stonepaste Turquoise Glaze (Kashan / Persian Fritware)' },
    { slug: 'multan-kashi', name: 'Multan Kashi' },
    { slug: 'ngongo-mbata-faience', name: 'Ngongo Mbata Trade Faience' },
    { slug: 'talavera-poblana', name: 'Talavera Poblana' }
  ],
  'ferro-frit-3124': [
    { slug: 'iznik', name: 'İznik' },
    { slug: 'kashan-turquoise', name: 'Iranian Stonepaste Turquoise Glaze (Kashan / Persian Fritware)' },
    { slug: 'multan-kashi', name: 'Multan Kashi' },
    { slug: 'ngongo-mbata-faience', name: 'Ngongo Mbata Trade Faience' },
    { slug: 'talavera-poblana', name: 'Talavera Poblana' }
  ],
  'ferro-frit-3134': [
    { slug: 'bangladesh-porcelain-clear', name: 'Bangladeshi Porcelain Tableware Clear Glaze' },
    { slug: 'ngongo-mbata-faience', name: 'Ngongo Mbata Trade Faience' },
    { slug: 'talavera-poblana', name: 'Talavera Poblana' }
  ],
  'g-200-2r-feldspar': [{ slug: 'ababi-basalt-glaze', name: 'Ababi Basalt Glaze' }],
  'jaipur-soda-lime-glass-cullet-powdered-glass': [{ slug: 'jaipur-blue-pottery', name: 'Jaipur Blue Pottery' }],
  'jingdezhen-porcelain-stone-nangang': [{ slug: 'longquan-celadon', name: 'Longquan Celadon' }],
  'kalifeldspat-bodmer-537': [{ slug: 'seger-porcelain', name: 'Seger Porcelain Glaze' }],
  'kamado-feldspar': [
    { slug: 'oribe', name: 'Oribe' },
    { slug: 'shino', name: 'Shino' }
  ],
  'korean-kaolin': [{ slug: 'oribe', name: 'Oribe' }],
  'lampang-kaolin': [{ slug: 'sawankhalok-celadon', name: 'Sawankhalok Celadon' }],
  'longquan-zijin-soil-gaojitou': [{ slug: 'longquan-celadon', name: 'Longquan Celadon' }],
  'matari-potash-feldspar-nigeria': [{ slug: 'abuja-stoneware-celadon', name: 'Abuja Stoneware Celadon (A.4)' }],
  'mount-pinatubo-volcanic-ash-lahar': [{ slug: 'pinatubo-volcanic-ash', name: 'Mount Pinatubo Volcanic Ash Glaze' }],
  'nepheline-syenite-typical': [
    { slug: 'bangladesh-porcelain-clear', name: 'Bangladeshi Porcelain Tableware Clear Glaze' },
    { slug: 'multan-kashi', name: 'Multan Kashi' }
  ],
  niter: [{ slug: 'jaipur-blue-pottery', name: 'Jaipur Blue Pottery' }],
  silica: [
    { slug: 'abuja-stoneware-celadon', name: 'Abuja Stoneware Celadon (A.4)' },
    { slug: 'bangladesh-porcelain-clear', name: 'Bangladeshi Porcelain Tableware Clear Glaze' },
    { slug: 'egyptian-faience', name: 'Egyptian Faience Turquoise Glaze' },
    { slug: 'iznik', name: 'İznik' },
    { slug: 'kashan-turquoise', name: 'Iranian Stonepaste Turquoise Glaze (Kashan / Persian Fritware)' },
    { slug: 'multan-kashi', name: 'Multan Kashi' },
    { slug: 'ngongo-mbata-faience', name: 'Ngongo Mbata Trade Faience' },
    { slug: 'oribe', name: 'Oribe' },
    { slug: 'seger-porcelain', name: 'Seger Porcelain Glaze' },
    { slug: 'talavera-poblana', name: 'Talavera Poblana' }
  ],
  'slaked-lime-calcium-hydroxide': [{ slug: 'bat-trang-men-ran', name: 'Bát Tràng men rạn' }],
  'standard-alkaline-frit-potterycrafts-p2961': [
    { slug: 'egyptian-faience', name: 'Egyptian Faience Turquoise Glaze' },
    { slug: 'kashan-turquoise', name: 'Iranian Stonepaste Turquoise Glaze (Kashan / Persian Fritware)' },
    { slug: 'multan-kashi', name: 'Multan Kashi' }
  ],
  talc: [
    { slug: 'bangladesh-porcelain-clear', name: 'Bangladeshi Porcelain Tableware Clear Glaze' },
    { slug: 'egyptian-faience', name: 'Egyptian Faience Turquoise Glaze' },
    { slug: 'oribe', name: 'Oribe' }
  ],
  'truc-thon-white-clay-at-set-trang-truc-thon': [{ slug: 'bat-trang-men-ran', name: 'Bát Tràng men rạn' }],
  'ulexite-etimine': [{ slug: 'multan-kashi', name: 'Multan Kashi' }],
  'vietnam-rice-husk-ash-tro-trau': [{ slug: 'bat-trang-men-ran', name: 'Bát Tràng men rạn' }],
  whiting: [
    { slug: 'abuja-stoneware-celadon', name: 'Abuja Stoneware Celadon (A.4)' },
    { slug: 'egyptian-faience', name: 'Egyptian Faience Turquoise Glaze' },
    { slug: 'kashan-turquoise', name: 'Iranian Stonepaste Turquoise Glaze (Kashan / Persian Fritware)' },
    { slug: 'longquan-celadon', name: 'Longquan Celadon' },
    { slug: 'ngongo-mbata-faience', name: 'Ngongo Mbata Trade Faience' },
    { slug: 'oribe', name: 'Oribe' },
    { slug: 'seger-porcelain', name: 'Seger Porcelain Glaze' },
    { slug: 'talavera-poblana', name: 'Talavera Poblana' }
  ],
  'wollastonite-vansil-w': [
    { slug: 'bangladesh-porcelain-clear', name: 'Bangladeshi Porcelain Tableware Clear Glaze' }
  ],
  'wood-ash-average-of-six': [{ slug: 'sawankhalok-celadon', name: 'Sawankhalok Celadon' }],
  'zettlitz-kaolin-sedlec-ia': [{ slug: 'seger-porcelain', name: 'Seger Porcelain Glaze' }],
  'zinc-oxide': [
    { slug: 'ababi-basalt-glaze', name: 'Ababi Basalt Glaze' },
    { slug: 'jaipur-blue-pottery', name: 'Jaipur Blue Pottery' }
  ]
};

/** Short chemistry summary for a material's meta description: top oxides (wt% or moles) or simple formula. */
export function materialDescriptionSummary(material: Material): string {
  const fields = material.fields ?? [];
  if (oxidesGivenIn(material) === 'percent') {
    const major = fields.filter((field) => Number(field.amount) >= 1);
    const chosen = (major.length ? major : fields.filter((field) => Number(field.amount) > 0))
      .slice()
      .sort((a, b) => Number(b.amount) - Number(a.amount))
      .slice(0, 4);
    return chosen
      .map((field) => `${formatFormula(field.name)} ${Number(field.amount).toFixed(1).replace(/\.0$/, '')}%`)
      .join(', ');
  }
  const raw = (material.rawformula ?? '').trim();
  if (raw && raw.length <= 24 && !/[:;]/.test(raw)) return raw;
  return fields
    .filter((field) => Number(field.amount) > 0)
    .slice()
    .sort((a, b) => Number(b.amount) - Number(a.amount))
    .slice(0, 4)
    .map(
      (field) =>
        `${formatFormula(field.name)} ${Number(field.amount)
          .toFixed(2)
          .replace(/\.?0+$/, '')}`
    )
    .join(', ');
}
