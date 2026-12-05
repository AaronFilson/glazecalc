export interface SurfaceRecord {
  surface: 'i18n-json' | 'guide' | 'famous-glaze' | 'mail' | 'material-names';
  scope: string;
  file: string;
  label: string;
  key: string;
  language: string;
  english: string;
  translated: string;
  isSafety: boolean;
}

export const FAMOUS_PROSE_FIELDS: readonly string[];
export const FAMOUS_NOTE_PATHS: readonly (readonly [string, string])[];
export function flattenMessages(
  messages: Record<string, unknown>,
  prefix?: string,
  into?: Record<string, unknown>
): Record<string, unknown>;
export function isSafetyEntry(surface: string, scopeOrSlug: string, key: string, english?: string): boolean;
export function jsonScopeFiles(i18nDir: string): Record<string, Record<string, string>>;
export function translatedSurfaces(options?: {
  root?: string;
  language?: string;
  surface?: string;
}): Generator<SurfaceRecord>;
export function nonEnglishLiveLanguages(): string[];
