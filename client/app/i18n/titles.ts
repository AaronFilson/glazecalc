import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';

const NAME_SENTINEL = '\uE000';
const NATIVE_SENTINEL = '\uE001';

/**
 * Truncates a meta description cleanly at a clause or word boundary so it never exceeds `limit` Unicode codepoints.
 */
export function truncateDescription(text: string, limit = 160): string {
  const chars = [...text.trim()];
  if (chars.length <= limit) return text.trim();
  const slice = chars.slice(0, limit - 1).join('');
  // Prefer ending cleanly at sentence or clause punctuation near the end.
  const clause = /^([\s\S]{80,})[,;，；、।۔]\s*[^\s,;，；、।۔]*$/u.exec(slice);
  if (clause) return clause[1]!.trimEnd() + '…';
  const word = /^([\s\S]{80,})\s+\S*$/u.exec(slice);
  if (word) return word[1]!.trimEnd() + '…';
  return slice.trimEnd() + '…';
}

/** Whether `native` is already equal to or contained inside `name` (ignoring case and surrounding parentheses). */
export function isNativeRedundant(name: string, native: string): boolean {
  const cleanName = name.trim().toLowerCase();
  const cleanNative = native.trim().toLowerCase();
  if (!cleanNative) return true;
  return cleanName === cleanNative || cleanName.includes(cleanNative);
}

/** Strips a long trailing parenthetical subtitle from `name` for `<title>` so titles stay concise (< 60 chars). */
export function shortTitleName(name: string, maxChars = 40): string {
  const trimmed = name.trim();
  if ([...trimmed].length <= maxChars) return trimmed;
  const stripped = trimmed.replace(/\s*[(（][^()（）]+[)）]\s*$/u, '').trim();
  return stripped || trimmed;
}

/**
 * Checks whether `name` already carries the glaze word from `affix` (e.g. "Glaze", "釉", "釉薬", "Glasur",
 * "Esmalte", "Émail", "ग्लेज़") so `titles.famousGlaze` / `meta.famousGlaze` never stutters "Glaze glaze" or "釉釉".
 */
function hasGlazeWord(name: string, affix: string): boolean {
  const cleaned = affix
    .replace(/^(?:の|de\s+|d['’]|of\s+)/iu, '')
    .replace(/[\s:：,，()（）-]+/gu, ' ')
    .trim();
  if (!cleaned) return false;
  const lowerName = name.toLowerCase();
  const lowerAffix = cleaned.toLowerCase();
  if (lowerName.includes(lowerAffix)) return true;
  // Japanese "の釉薬" when the glaze name already ends in "釉" (e.g. "アバビ玄武岩釉").
  if (cleaned.startsWith('釉') && name.includes('釉')) return true;
  const firstWord = lowerAffix.split(/\s+/)[0];
  return Boolean(firstWord && firstWord.length >= 3 && lowerName.includes(firstWord));
}

/**
 * Renders `titles.famousGlaze` without repeating "Glaze glaze" / "釉釉" / "Esmalte Esmalte" and keeps `<title>` short.
 */
export function cleanFamousTitle(templateWithSentinel: string, rawName: string): string {
  const name = shortTitleName(rawName);
  if (!templateWithSentinel.includes(NAME_SENTINEL)) return templateWithSentinel;
  const brandMatch = /( [-–] Glazecalc)$/.exec(templateWithSentinel);
  const brand = brandMatch ? brandMatch[1]! : '';
  const body = brand ? templateWithSentinel.slice(0, -brand.length) : templateWithSentinel;
  const [before = '', after = ''] = body.split(NAME_SENTINEL);
  if (hasGlazeWord(name, before) || hasGlazeWord(name, after)) {
    return name + brand;
  }
  return body.replace(NAME_SENTINEL, name) + brand;
}

/**
 * Renders `meta.famousGlaze` without repeating `(native)` when redundant, without repeating "glaze" / "釉",
 * and bounded to `limit` Unicode codepoints.
 */
export function cleanFamousDescription(
  templateWithSentinels: string,
  name: string,
  native: string,
  limit = 160
): string {
  let out = templateWithSentinels;
  if (isNativeRedundant(name, native)) {
    out = out.replace(new RegExp(`\\s*[(（]\\s*${NATIVE_SENTINEL}\\s*[)）]`, 'gu'), '');
  }
  // Strip a duplicate glaze word immediately before or after `{name}` (and optional `({native})`).
  const colonIdx = out.search(/[:：]/u);
  if (colonIdx > 0) {
    const head = out.slice(0, colonIdx);
    const rest = out.slice(colonIdx);
    const probe = head
      .replace(NAME_SENTINEL, '')
      .replace(new RegExp(`[(（]?\\s*${NATIVE_SENTINEL}\\s*[)）]?`, 'gu'), '')
      .trim();
    if (probe && hasGlazeWord(name, probe)) {
      const nativePart = isNativeRedundant(name, native) ? '' : ` (${native})`;
      out = `${name}${nativePart}${rest}`;
    }
  }
  out = out
    .replaceAll(NAME_SENTINEL, name)
    .replaceAll(NATIVE_SENTINEL, native)
    .replace(/\s{2,}/g, ' ')
    .trim();
  return truncateDescription(out, limit);
}

/**
 * Inserts a chemistry summary into a description (after the first occurrence of `name` if present, else at the
 * end; parenthesized unless `name` already ends in `)`, which uses an em dash to avoid `) (`), dropping
 * trailing comma-separated parts until the result fits within `limit` Unicode codepoints.
 */
export function withDescriptionSummary(base: string, summary: string, name?: string, limit = 155): string {
  if (!summary) return base;
  const parts = summary
    .split(', ')
    .map((part) => part.trim())
    .filter(Boolean);
  const at = name ? base.indexOf(name) : -1;
  const useDash = at >= 0 && name!.trimEnd().endsWith(')');
  for (let count = parts.length; count >= 1; count--) {
    const candidate = parts.slice(0, count).join(', ');
    const insert = useDash ? ` — ${candidate}` : ` (${candidate})`;
    const combined =
      at >= 0 ? base.slice(0, at + name!.length) + insert + base.slice(at + name!.length) : base + insert;
    if ([...combined].length <= limit) return combined;
  }
  // Compact single-oxide fallback for verbose locales where full spacing slightly exceeds `limit`.
  if (parts[0]) {
    const compact = parts[0].replace(/\s+/g, '');
    const insert = useDash ? ` — ${compact}` : ` (${compact})`;
    const combined =
      at >= 0 ? base.slice(0, at + name!.length) + insert + base.slice(at + name!.length) : base + insert;
    if ([...combined].length <= limit) return combined;
  }
  return base;
}

/**
 * A route's title is the key of its message (titles.recipe): the tab shows
 * "Recipes - Glazecalc" in the page's language. A public page may also name
 * its description (data: { description: 'meta.guides' }), and the values both
 * have in them (data: { titleParams: { name: 'Silica' } }). The title and
 * description go into the head's tags too, for search results and link
 * previews. The prerender writes them, and in-app navigation keeps them right.
 */
@Injectable({ providedIn: 'root' })
export class TranslatedTitles extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly transloco = inject(TranslocoService);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const key = this.buildTitle(snapshot);
    if (!key) return;
    const params = this.dataOf(snapshot, 'titleParams') as Record<string, string | number> | undefined;
    const title =
      key === 'titles.famousGlaze' && params?.['name']
        ? cleanFamousTitle(this.transloco.translate(key, { ...params, name: NAME_SENTINEL }), String(params['name']))
        : this.transloco.translate(key, params);
    this.title.setTitle(title);
    const description = this.description(snapshot, params);
    // Only tags the page has: the server writes them (server/lib/pages.ts).
    this.set('property="og:title"', title);
    this.set('name="description"', description);
    this.set('property="og:description"', description);
  }

  private set(selector: string, content: string): void {
    if (this.meta.getTag(selector)) this.meta.updateTag({ content }, selector);
  }

  /** What the deepest route that has it gives under a name of its data (a page's values, such as a material's name). */
  private dataOf(snapshot: RouterStateSnapshot, name: string): unknown {
    let route: ActivatedRouteSnapshot | null = snapshot.root;
    let value: unknown;
    while (route) {
      value = route.data[name] ?? value;
      route = route.firstChild;
    }
    return value;
  }

  /**
   * The page's own description. A language that has not translated it yet shows
   * its description of the whole site, not the English one. `params` are the
   * page's values, as for its title (data: { titleParams }).
   */
  private description(snapshot: RouterStateSnapshot, params?: Record<string, string | number>): string {
    const key = this.dataOf(snapshot, 'description') as string | undefined;
    const language = this.transloco.getActiveLang();
    const own = !!key && (language === 'en' || !!this.transloco.getTranslation(language)[key]);
    if (own && key === 'meta.famousGlaze' && params?.['name']) {
      const tpl = this.transloco.translate(key, {
        ...params,
        name: NAME_SENTINEL,
        native: NATIVE_SENTINEL
      });
      return cleanFamousDescription(tpl, String(params['name']), String(params['native'] ?? ''));
    }
    const base = this.transloco.translate(own ? key! : 'meta.description', own ? params : undefined);
    const summary = this.dataOf(snapshot, 'descriptionSummary') as string | undefined;
    if (!own || !summary) return truncateDescription(base);
    const name = params?.['name'] !== undefined ? String(params['name']) : undefined;
    const withSummary = withDescriptionSummary(base, summary, name);
    if (withSummary !== base) return withSummary;
    const fallbackKey = this.dataOf(snapshot, 'descriptionFallback') as string | undefined;
    const hasFallback =
      !!fallbackKey &&
      fallbackKey !== key &&
      (language === 'en' || !!this.transloco.getTranslation(language)[fallbackKey]);
    if (!hasFallback) return truncateDescription(withSummary);
    const fallbackBase = this.transloco.translate(fallbackKey, params);
    return truncateDescription(withDescriptionSummary(fallbackBase, summary, name));
  }
}
