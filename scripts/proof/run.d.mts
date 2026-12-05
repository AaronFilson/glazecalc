export function runTier0(options?: { includeIcu?: boolean; root?: string }): {
  problems: string[];
  mail: Record<string, { translated: number; total: number; missing: number }>;
};

export function runProof(options?: {
  languages?: string[];
  tier?: string;
  writeLedger?: boolean;
  languagetoolUrl?: string | null;
  includeIcu?: boolean;
  root?: string;
  ledgerPath?: string;
}): Promise<{ tier: string; count: number; results: Array<Record<string, unknown>> }>;
