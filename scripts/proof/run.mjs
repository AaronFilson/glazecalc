// Unified CLI runner for Glazecalc's 4-tier translation proofing system.
//
//   node scripts/proof/run.mjs [--language de,fr] [--tier 0|1|2|3|all] [--write-ledger] [--languagetool <url>] [--json] [--strict]
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  checkBengali,
  checkDigits,
  checkFamousGlazes,
  checkGuides,
  checkGuideTitles,
  checkHanja,
  checkJoiners,
  checkMail,
  checkMaterialNames,
  checkNormalization,
  checkPersoArabic,
  checkClayLanguages,
  checkReferenceLanguages,
  checkScripts,
  checkTranslations,
  checkUrdu,
  mailCoverage
} from '../i18n-check.mjs';
import { loadRegistry } from './fetch-dictionaries.mjs';
import { auditLanguage } from './glossary-audit.mjs';
import { LEDGER_PATH, loadLedger, saveLedger, upsertLedgerLanguage } from './ledger.mjs';
import { parseGlossary } from './parse-glossary.mjs';
import { loadSemanticReport } from './semantic-audit.mjs';
import { spellcheckLanguage } from './spellcheck.mjs';
import { nonEnglishLiveLanguages } from './surfaces.mjs';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const { languageFor } = createRequire(import.meta.url)('../../lib/regions/languages.js');

const matchesLanguage = (problem, code) =>
  problem.includes(` ${code} `) || problem.includes(`/${code}.md`) || problem.includes(`/${code}.json`);

/** Run Tier 0 structural/script/surface checks once across all target languages. */
export function runTier0({ includeIcu = true, root = ROOT } = {}) {
  const i18nDir = path.join(root, 'client', 'public', 'i18n');
  const famousDir = path.join(root, 'data', 'famous-glazes');
  const materialNamesFile = path.join(root, 'data', 'material-names.json');
  const mailDir = path.join(root, 'server', 'i18n', 'mail');
  const glossaries = path.join(root, 'docs', 'translations');
  const problems = [
    ...(includeIcu ? checkTranslations() : []),
    ...checkGuides(path.join(i18nDir, 'guides')),
    ...checkGuideTitles(i18nDir),
    ...checkFamousGlazes(famousDir),
    ...checkMaterialNames(materialNamesFile),
    ...checkMail(mailDir),
    ...checkHanja({ dir: i18nDir, glossary: path.join(glossaries, 'ko.md'), materialNamesFile }),
    ...checkDigits(i18nDir),
    ...checkScripts({ dir: i18nDir, glossaries, mailDir, famousDir, materialNamesFile }),
    ...checkNormalization(i18nDir),
    ...checkJoiners(i18nDir),
    ...checkUrdu(i18nDir),
    ...checkPersoArabic(i18nDir),
    ...checkBengali(i18nDir),
    ...checkReferenceLanguages(i18nDir),
    ...checkClayLanguages(i18nDir)
  ];
  return { problems, mail: mailCoverage(mailDir) };
}

/** Run the requested proofing tiers and optionally update `docs/translations/proof/ledger.json`. */
export async function runProof({
  languages,
  tier = 'all',
  writeLedger = false,
  languagetoolUrl = null,
  includeIcu = true,
  root = ROOT,
  ledgerPath = LEDGER_PATH
} = {}) {
  const targetLangs = languages?.length ? languages : nonEnglishLiveLanguages();
  const wantTier = (t) => tier === 'all' || tier === String(t);
  const now = new Date().toISOString();
  const registry = loadRegistry();
  const ledger = writeLedger ? loadLedger(ledgerPath) : null;

  const tier0Data = wantTier(0) ? runTier0({ includeIcu, root }) : null;
  const results = [];

  for (const code of targetLangs) {
    const meta = languageFor(code);
    const reg = registry[code];
    const glossary = parseGlossary(code, path.join(root, 'docs', 'translations'));
    const entry = { code };

    if (tier0Data) {
      const langProblems = tier0Data.problems.filter((p) => matchesLanguage(p, code));
      const mailInfo = tier0Data.mail[code] ?? { translated: 0, total: 59, missing: 59 };
      entry.tier0 = {
        status: langProblems.length ? 'fail' : 'pass',
        problems: langProblems.length,
        details: langProblems,
        mailTranslated: mailInfo.translated,
        mailTotal: mailInfo.total,
        lastRun: now
      };
    }

    if (wantTier(1)) {
      const t1 = await spellcheckLanguage(code, { root, languagetoolUrl });
      entry.tier1 = {
        status: t1.status,
        dictionaryCached: t1.dictionaryCached,
        probableTypos: t1.probableTypos.length,
        unknownFrequent: t1.unknownFrequent.length,
        languagetoolMatches: t1.languagetoolMatches.length,
        sampleTypos: t1.probableTypos.slice(0, 5),
        lastRun: now
      };
    }

    if (wantTier(2)) {
      const t2 = auditLanguage(code, { root });
      const hasFail = t2.falseFriends.length > 0 || t2.contamination.length > 0;
      const hasWarn =
        t2.englishLeaks.length > 0 ||
        t2.negationWarnings.length > 0 ||
        t2.lengthWarnings.length > 0 ||
        t2.famousFigureWarnings.length > 0;
      entry.tier2 = {
        status: hasFail ? 'fail' : hasWarn ? 'warnings' : 'clean',
        englishLeaks: t2.englishLeaks.length,
        falseFriends: t2.falseFriends.length,
        negationWarnings: t2.negationWarnings.length,
        contamination: t2.contamination.length,
        lengthWarnings: t2.lengthWarnings.length,
        famousFigureWarnings: t2.famousFigureWarnings.length,
        details: t2,
        lastRun: now
      };
    }

    if (wantTier(3) || writeLedger) {
      const reportPath = path.join(root, 'docs', 'translations', 'proof', 'reports', `${code}-p0.json`);
      if (existsSync(reportPath)) {
        const report = loadSemanticReport(reportPath);
        entry.tier3 = {
          status: report.counts.critical > 0 ? 'fail' : 'audited',
          critical: report.counts.critical,
          major: report.counts.major,
          minor: report.counts.minor,
          model: report.model,
          lastAuditedAt: report.auditedAt,
          findings: report.findings
        };
      }
    }

    if (ledger) {
      let lastCommit;
      try {
        lastCommit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], {
          cwd: root,
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'ignore']
        }).trim();
      } catch {
        lastCommit = null;
      }
      upsertLedgerLanguage(ledger, code, {
        english: meta?.english ?? code,
        plainNotice: !!meta?.plainNotice,
        spellcheckTier: reg?.tier ?? '1C',
        ...(entry.tier0 && {
          tier0: {
            status: entry.tier0.status,
            problems: entry.tier0.problems,
            mailTranslated: entry.tier0.mailTranslated,
            mailTotal: entry.tier0.mailTotal,
            lastCommit,
            lastRun: now
          }
        }),
        ...(entry.tier1 && {
          tier1: {
            status: entry.tier1.status,
            dictionaryCached: entry.tier1.dictionaryCached,
            probableTypos: entry.tier1.probableTypos,
            unknownFrequent: entry.tier1.unknownFrequent,
            lastRun: now
          }
        }),
        ...(entry.tier2 && {
          tier2: {
            status: entry.tier2.status,
            englishLeaks: entry.tier2.englishLeaks,
            falseFriends: entry.tier2.falseFriends,
            negationWarnings: entry.tier2.negationWarnings,
            contamination: entry.tier2.contamination,
            lengthWarnings: entry.tier2.lengthWarnings,
            famousFigureWarnings: entry.tier2.famousFigureWarnings,
            lastRun: now
          }
        }),
        ...(entry.tier3 && {
          tier3: {
            status: entry.tier3.status,
            critical: entry.tier3.critical,
            major: entry.tier3.major,
            minor: entry.tier3.minor,
            model: entry.tier3.model,
            lastAuditedAt: entry.tier3.lastAuditedAt
          }
        }),
        tier4: {
          nativeCheckOpen: glossary?.nativeCheckCount ?? 0,
          noSourceOpen: glossary?.noSourceCount ?? 0
        }
      });
    }

    results.push(entry);
  }

  if (ledger) {
    ledger.generatedAt = now;
    try {
      ledger.commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], {
        cwd: root,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore']
      }).trim();
    } catch {
      ledger.commit = null;
    }
    saveLedger(ledger, ledgerPath);
  }

  return { tier, count: results.length, results };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const args = process.argv.slice(2);
  const argVal = (flag) => {
    const i = args.indexOf(flag);
    return i >= 0 && args[i + 1] ? args[i + 1] : null;
  };
  const langArg = argVal('--language');
  const languages = langArg ? langArg.split(',').map((s) => s.trim()) : undefined;
  const tier = argVal('--tier') ?? 'all';
  const writeLedger = args.includes('--write-ledger');
  const includeIcu = !args.includes('--skip-icu');
  const languagetoolUrl = argVal('--languagetool');
  const jsonOut = args.includes('--json');
  const strict = args.includes('--strict');

  const report = await runProof({ languages, tier, writeLedger, languagetoolUrl, includeIcu });

  if (jsonOut) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    for (const r of report.results) {
      const parts = [r.code.padEnd(8)];
      if (r.tier0) parts.push(`T0:${r.tier0.status}(${r.tier0.problems})`);
      if (r.tier1) parts.push(`T1:${r.tier1.status}(${r.tier1.probableTypos})`);
      if (r.tier2) {
        parts.push(
          `T2:${r.tier2.status}(leak:${r.tier2.englishLeaks},ff:${r.tier2.falseFriends},neg:${r.tier2.negationWarnings},contam:${r.tier2.contamination},fg:${r.tier2.famousFigureWarnings})`
        );
      }
      if (r.tier3) {
        parts.push(`T3:${r.tier3.status}(crit:${r.tier3.critical},maj:${r.tier3.major},min:${r.tier3.minor})`);
      }
      console.log(parts.join(' | '));
      for (const d of r.tier0?.details ?? []) console.log(`  [T0] ${d}`);
      for (const d of r.tier2?.details?.falseFriends ?? []) console.log(`  [T2-FF] ${d}`);
      for (const d of r.tier2?.details?.contamination ?? []) console.log(`  [T2-CONTAM] ${d}`);
      for (const d of r.tier2?.details?.englishLeaks ?? []) console.log(`  [T2-LEAK] ${d}`);
      for (const f of r.tier3?.findings ?? []) {
        if (f.severity === 'critical' || f.severity === 'major') {
          console.log(
            `  [T3-${f.severity.toUpperCase()}] ${f.id} (${f.category}): ${f.rationale ?? f.backTranslation}`
          );
        }
      }
    }
  }

  const hardFailures = report.results.filter(
    (r) =>
      (r.tier0?.problems ?? 0) > 0 ||
      (r.tier2?.falseFriends ?? 0) > 0 ||
      (r.tier2?.contamination ?? 0) > 0 ||
      (r.tier3?.critical ?? 0) > 0 ||
      (strict && ((r.tier2?.englishLeaks ?? 0) > 0 || (r.tier1?.probableTypos ?? 0) > 0))
  );
  if (hardFailures.length) {
    console.error(`\nProofing failed for ${hardFailures.length} language(s).`);
    process.exit(1);
  }
}
