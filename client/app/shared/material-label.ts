import { Material } from '../core/models';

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

/**
 * Concise primary name of a standard material for running prose in `language` (omitting the parenthetical English
 * gloss already shown in the page heading and table caption): `珪石`, `天草陶石`, `Quarzmehl`, or the trade name
 * unchanged (`Ferro Frit 3134`).
 */
export function localizedMaterialShortName(
  material: Pick<Material, 'name'>,
  language: string,
  localizedName?: string
): string {
  const english = material.name;
  if (!language || language === 'en') return english;
  const loc = localizedName?.trim();
  if (loc && loc.toLowerCase() !== english.toLowerCase()) return loc;
  const paren = PAREN_RE.exec(english);
  if (paren) {
    const [, , inner] = paren;
    if (language === 'ja' && JA_SCRIPT_RE.test(inner!)) return inner!;
    if (language === 'vi' && (inner === 'Tro trấu' || inner === 'Đất sét trắng Trúc Thôn')) return inner!;
  }
  return english;
}
