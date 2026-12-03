import type { HunspellDictionary } from './hunspell.d.mts';

export interface SpellcheckFinding {
  word: string;
  count: number;
  suggestions?: string[];
  sample: string;
}

export interface SpellcheckResult {
  language: string;
  spellcheckTier: '1A' | '1B' | '1C';
  dictionaryCached: boolean;
  status: 'clean' | 'suspects' | 'missing-cache' | 'not-applicable';
  totalWords: number;
  probableTypos: SpellcheckFinding[];
  unknownFrequent: SpellcheckFinding[];
  languagetoolMatches: Array<{ ruleId: string; category: string; message: string; context: string }>;
}

export function buildAllowlist(language: string, options?: { root?: string }): Set<string>;
export function stripIcu(message: string): string;
export function stripMarkdownProse(markdown: string): string;
export function extractWords(text: string, language: string, surface?: string): string[];
export function spellcheckLanguage(
  language: string,
  options?: {
    root?: string;
    cacheDir?: string;
    registryPath?: string;
    languagetoolUrl?: string | null;
    dictionary?: HunspellDictionary | null;
  }
): Promise<SpellcheckResult>;
