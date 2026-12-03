export interface GlossaryTerm {
  section: string;
  english: string;
  targetRaw: string;
  targetVariants: string[];
  notes: string;
  showEnglish: boolean;
  nativeCheck: boolean;
  noSource: boolean;
  line: number;
}

export interface ParsedGlossary {
  code: string;
  file: string;
  terms: GlossaryTerm[];
  neverTranslated: string[];
  nativeCheckLines: number[];
  noSourceLines: number[];
  nativeCheckCount: number;
  noSourceCount: number;
}

export function parseGlossary(code: string, glossariesDir?: string): ParsedGlossary | null;
