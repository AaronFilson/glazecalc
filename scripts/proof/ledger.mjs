// Tier 4 persistent proofing ledger (`docs/translations/proof/ledger.json`).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
export const LEDGER_PATH = path.join(ROOT, 'docs', 'translations', 'proof', 'ledger.json');

/** Compute maturity grade L0–L4 from per-tier proofing results. */
export function computeMaturity(entry) {
  const t0 = entry.tier0?.status === 'pass';
  const t1 = entry.tier1?.status === 'clean' || entry.tier1?.status === 'not-applicable';
  const t2 =
    entry.tier2 && entry.tier2.englishLeaks === 0 && entry.tier2.falseFriends === 0 && entry.tier2.contamination === 0;
  const t3 =
    (entry.tier3?.p0Audited === true || entry.tier3?.status === 'audited') &&
    (entry.tier3?.criticalOpen ?? entry.tier3?.critical ?? 0) === 0;
  const t4 = !!entry.tier4?.humanReviewedAt;

  if (t0 && t1 && t2 && t3 && t4) return 'L4';
  if (t0 && t1 && t2 && t3) return 'L3';
  if (t0 && t1 && t2) return 'L2';
  if (t0 && t1) return 'L1';
  return 'L0';
}

export function loadLedger(ledgerPath = LEDGER_PATH) {
  if (!existsSync(ledgerPath)) {
    return { generatedAt: null, commit: null, languages: {} };
  }
  return JSON.parse(readFileSync(ledgerPath, 'utf8'));
}

export function saveLedger(ledger, ledgerPath = LEDGER_PATH) {
  mkdirSync(path.dirname(ledgerPath), { recursive: true });
  writeFileSync(ledgerPath, JSON.stringify(ledger, null, 2) + '\n', 'utf8');
}

/** Merge a language's updated tier snapshots into the ledger object. */
export function upsertLedgerLanguage(ledger, code, patch) {
  const prev = ledger.languages[code] ?? { code };
  const next = {
    ...prev,
    ...patch,
    tier0: { ...(prev.tier0 ?? {}), ...(patch.tier0 ?? {}) },
    tier1: { ...(prev.tier1 ?? {}), ...(patch.tier1 ?? {}) },
    tier2: { ...(prev.tier2 ?? {}), ...(patch.tier2 ?? {}) },
    tier3: { ...(prev.tier3 ?? {}), ...(patch.tier3 ?? {}) },
    tier4: { ...(prev.tier4 ?? {}), ...(patch.tier4 ?? {}) }
  };
  next.maturity = computeMaturity(next);
  ledger.languages[code] = next;
  return next;
}
