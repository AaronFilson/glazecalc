import { LIVE_LANGUAGES } from '../../../lib/regions/languages';

/**
 * Languages in which the `clay` Transloco scope (client/public/i18n/clay/<code>.json) is translated.
 * Kept browser-safe (no node:fs) so /materials/:slug and clay tools only render translated copy.
 */
export const CLAY_SCOPE_LANGUAGES: readonly string[] = LIVE_LANGUAGES;

export const isClayScopeTranslated = (code: string): boolean => CLAY_SCOPE_LANGUAGES.includes(code);
