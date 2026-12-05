export interface GlossaryAuditResult {
  language: string;
  englishLeaks: string[];
  falseFriends: string[];
  negationWarnings: string[];
  contamination: string[];
  lengthWarnings: string[];
  famousFigureWarnings: string[];
}

export const RULES_PATH: string;
export function loadRules(rulesPath?: string): Record<string, unknown>;
export function detectEnglishLeak(
  rec: {
    surface: string;
    scope?: string;
    key: string;
    language: string;
    english: string;
    translated: string;
    label: string;
  },
  allowSet: Set<string>
): string | null;
export function auditLanguage(language: string, options?: { root?: string; rulesPath?: string }): GlossaryAuditResult;
