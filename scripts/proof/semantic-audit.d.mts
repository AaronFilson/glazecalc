export interface BlindEntry {
  id: string;
  surface: 'i18n-json' | 'guide' | 'famous-glaze' | 'mail';
  scope: string;
  key: string;
  text: string;
}

export interface ReferenceEntry extends BlindEntry {
  file: string;
  isSafety: boolean;
  english: string;
  translated: string;
}

export interface AuditBundle {
  language: string;
  priority: 'P0' | 'P1' | 'P2';
  count: number;
  blindBundle: BlindEntry[];
  referenceBundle: ReferenceEntry[];
  glossarySample: Array<{ english: string; target: string; nativeCheck: boolean }>;
}

export interface SemanticFinding {
  id: string;
  surface: string;
  severity: 'critical' | 'major' | 'minor';
  category:
    | 'safety_meaning'
    | 'negation'
    | 'modal_strength'
    | 'terminology'
    | 'omission'
    | 'contamination'
    | 'register'
    | 'grammar'
    | 'naturalness';
  english: string;
  backTranslation: string;
  translated?: string;
  proposedFix?: string;
  rationale?: string;
}

export interface SemanticSummary {
  language: string;
  model: string;
  auditedAt: string;
  total: number;
  counts: { critical: number; major: number; minor: number };
  byCategory: Record<string, number>;
  findings: SemanticFinding[];
}

export function buildAuditBundle(options: {
  language: string;
  priority?: 'P0' | 'P1' | 'P2';
  sampleRate?: number;
  root?: string;
}): AuditBundle;

export function ingestSemanticReport(report: unknown): SemanticSummary;
export function loadSemanticReport(filePath: string): SemanticSummary;
