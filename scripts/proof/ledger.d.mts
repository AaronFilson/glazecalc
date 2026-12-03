export interface LedgerLanguageEntry {
  code: string;
  english?: string;
  plainNotice?: boolean;
  spellcheckTier?: '1A' | '1B' | '1C';
  maturity: 'L0' | 'L1' | 'L2' | 'L3' | 'L4';
  tier0?: {
    status?: 'pass' | 'fail';
    problems?: number;
    mailTranslated?: number;
    mailTotal?: number;
    lastCommit?: string | null;
    lastRun?: string;
  };
  tier1?: {
    status?: 'clean' | 'suspects' | 'missing-cache' | 'not-applicable';
    dictionaryCached?: boolean;
    probableTypos?: number;
    unknownFrequent?: number;
    lastRun?: string;
  };
  tier2?: {
    status?: 'clean' | 'warnings' | 'fail';
    englishLeaks?: number;
    falseFriends?: number;
    negationWarnings?: number;
    contamination?: number;
    lengthWarnings?: number;
    famousFigureWarnings?: number;
    lastRun?: string;
  };
  tier3?: {
    status?: 'pending' | 'pass' | 'open' | 'audited' | 'fail';
    p0Audited?: boolean;
    critical?: number;
    major?: number;
    minor?: number;
    criticalOpen?: number;
    majorOpen?: number;
    model?: string | null;
    lastAuditedAt?: string | null;
    lastRun?: string | null;
  };
  tier4?: {
    nativeCheckOpen?: number;
    noSourceOpen?: number;
    humanReviewedAt?: string | null;
  };
}

export interface ProofLedger {
  generatedAt: string | null;
  commit: string | null;
  languages: Record<string, LedgerLanguageEntry>;
}

export const LEDGER_PATH: string;
export function computeMaturity(entry: Partial<LedgerLanguageEntry>): 'L0' | 'L1' | 'L2' | 'L3' | 'L4';
export function loadLedger(ledgerPath?: string): ProofLedger;
export function saveLedger(ledger: ProofLedger, ledgerPath?: string): void;
export function upsertLedgerLanguage(
  ledger: ProofLedger,
  code: string,
  patch: Partial<LedgerLanguageEntry>
): LedgerLanguageEntry;
