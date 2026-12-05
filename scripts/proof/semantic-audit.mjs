// Tier 3 risk-tiered semantic audit bundle builder & report validator.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { parseGlossary } from './parse-glossary.mjs';
import { translatedSurfaces } from './surfaces.mjs';

const ROOT = path.resolve(import.meta.dirname, '..', '..');

const VALID_SEVERITIES = new Set(['critical', 'major', 'minor']);
const VALID_CATEGORIES = new Set([
  'safety_meaning',
  'negation',
  'modal_strength',
  'terminology',
  'omission',
  'contamination',
  'register',
  'grammar',
  'naturalness'
]);

/** Deterministic hash for seeded stratified sampling (FNV-1a). */
function stableHash(str) {
  let h = 0x811c9dc5;
  for (const ch of str) h = Math.imul(h ^ ch.codePointAt(0), 0x01000193) >>> 0;
  return h;
}

/**
 * Build Stage A (target-only blind) and Stage B (reference + glossary) audit bundles.
 * @param {{ language: string, priority?: 'P0' | 'P1' | 'P2', sampleRate?: number, root?: string }} options
 */
export function buildAuditBundle({ language, priority = 'P0', sampleRate = 0.05, root = ROOT }) {
  const all = [...translatedSurfaces({ root, language })];
  const glossary = parseGlossary(language, path.join(root, 'docs', 'translations'));
  const nativeCheckTokens = new Set(
    (glossary?.terms ?? [])
      .filter((t) => t.nativeCheck)
      .flatMap((t) => t.targetVariants)
      .filter((v) => v.length >= 3)
  );

  let selected;
  if (priority === 'P0') {
    selected = all.filter((rec) => rec.isSafety);
  } else if (priority === 'P1') {
    selected = all.filter((rec) => {
      if (rec.isSafety) return false;
      for (const tok of nativeCheckTokens) {
        if (rec.translated.includes(tok)) return true;
      }
      return false;
    });
  } else {
    const threshold = Math.max(0, Math.min(1, sampleRate)) * 0xffffffff;
    selected = all.filter((rec) => !rec.isSafety && stableHash(`${language}:${rec.file}:${rec.key}`) <= threshold);
  }

  const blindBundle = selected.map((rec, index) => ({
    id: `${rec.surface}:${rec.scope}:${rec.key}#${index}`,
    surface: rec.surface,
    scope: rec.scope,
    key: rec.key,
    text: rec.translated
  }));

  const referenceBundle = selected.map((rec, index) => ({
    id: `${rec.surface}:${rec.scope}:${rec.key}#${index}`,
    surface: rec.surface,
    scope: rec.scope,
    file: rec.file,
    key: rec.key,
    isSafety: rec.isSafety,
    english: rec.english,
    translated: rec.translated
  }));

  return {
    language,
    priority,
    count: blindBundle.length,
    blindBundle,
    referenceBundle,
    glossarySample: (glossary?.terms ?? []).slice(0, 60).map((t) => ({
      english: t.english,
      target: t.targetRaw,
      nativeCheck: t.nativeCheck
    }))
  };
}

/**
 * Validate and summarize a Stage B semantic judge report JSON.
 * @param {unknown} report
 */
export function ingestSemanticReport(report) {
  if (!report || typeof report !== 'object') throw new Error('Semantic report must be an object.');
  const { language, model, auditedAt, findings } = report;
  if (typeof language !== 'string' || !language) throw new Error('Semantic report missing language.');
  if (!Array.isArray(findings)) throw new Error('Semantic report findings must be an array.');

  const errors = [];
  const counts = { critical: 0, major: 0, minor: 0 };
  const byCategory = {};

  findings.forEach((f, idx) => {
    if (!f || typeof f !== 'object') {
      errors.push(`findings[${idx}] is not an object`);
      return;
    }
    if (!VALID_SEVERITIES.has(f.severity)) errors.push(`findings[${idx}] invalid severity: ${f.severity}`);
    else counts[f.severity]++;
    if (!VALID_CATEGORIES.has(f.category)) errors.push(`findings[${idx}] invalid category: ${f.category}`);
    else byCategory[f.category] = (byCategory[f.category] ?? 0) + 1;
    if (typeof f.id !== 'string' || typeof f.english !== 'string' || typeof f.backTranslation !== 'string') {
      errors.push(`findings[${idx}] missing id, english, or backTranslation`);
    }
  });

  if (errors.length) throw new Error(`Invalid semantic report:\n  ${errors.join('\n  ')}`);
  return {
    language,
    model: typeof model === 'string' ? model : 'unknown',
    auditedAt: typeof auditedAt === 'string' ? auditedAt : new Date().toISOString().slice(0, 10),
    total: findings.length,
    counts,
    byCategory,
    findings
  };
}

export function loadSemanticReport(filePath) {
  return ingestSemanticReport(JSON.parse(readFileSync(filePath, 'utf8')));
}
