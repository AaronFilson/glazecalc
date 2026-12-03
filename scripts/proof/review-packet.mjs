// Tier 4 native-potter review packet generator.
//
//   node scripts/proof/review-packet.mjs --language sd [--out path.md]
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { auditLanguage } from './glossary-audit.mjs';
import { LEDGER_PATH, loadLedger } from './ledger.mjs';
import { parseGlossary } from './parse-glossary.mjs';
import { loadSemanticReport } from './semantic-audit.mjs';
import { spellcheckLanguage } from './spellcheck.mjs';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const { languageFor } = createRequire(import.meta.url)('../../lib/regions/languages.js');

/** Generate a prioritized Markdown review packet for one language. */
export async function generateReviewPacket(
  language,
  { root = ROOT, ledgerPath = LEDGER_PATH, includeSpellcheck = false } = {}
) {
  const meta = languageFor(language);
  const langName = meta?.english ?? language;
  const ledger = loadLedger(ledgerPath);
  const entry = ledger.languages[language];
  const glossary = parseGlossary(language, path.join(root, 'docs', 'translations'));
  const tier2 = auditLanguage(language, { root });
  const tier1 = includeSpellcheck ? await spellcheckLanguage(language, { root }) : null;
  const reportPath = path.join(root, 'docs', 'translations', 'proof', 'reports', `${language}-p0.json`);
  const tier3 = existsSync(reportPath) ? loadSemanticReport(reportPath) : null;
  const oneLine = (text) =>
    String(text ?? '')
      .replace(/\s+/g, ' ')
      .trim();

  const nativeRows = (glossary?.terms ?? []).filter((t) => t.nativeCheck);
  const safetyNative = nativeRows.filter((t) =>
    /safety|hazard|dust|silica|lead|poison|respirator/i.test(t.section + ' ' + t.english)
  );
  const otherNative = nativeRows.filter((t) => !safetyNative.includes(t));

  const tier3Summary = tier3
    ? `${tier3.counts.critical > 0 ? 'fail' : 'audited'} (\`${tier3.counts.critical}\` critical, \`${tier3.counts.major}\` major, \`${tier3.counts.minor}\` minor; model \`${tier3.model}\`, audited \`${tier3.auditedAt}\`)`
    : (entry?.tier3?.status ?? 'not yet audited');

  const lines = [
    `# Native-Reading Review Packet: ${langName} (\`${language}\`)`,
    '',
    `- **Script / Direction:** \`${meta?.dir ?? 'ltr'}\` | **Notice:** ${meta?.plainNotice ? 'Plain (`plainNotice: true`)' : 'Standard'} | **Maturity Grade:** ${entry?.maturity ?? 'Unscored'}`,
    `- **Style Sheet:** [\`docs/translations/${language}.md\`](../${language}.md) (\`${glossary?.nativeCheckCount ?? 0}\` \`Native check\` hits, \`${glossary?.noSourceCount ?? 0}\` \`No source\` hits)`,
    `- **Mail Coverage:** ${entry?.tier0?.mailTranslated ?? '?'} / ${entry?.tier0?.mailTotal ?? '?'} strings`,
    `- **Tier 3 P0 Safety Audit:** ${tier3Summary}`,
    '',
    '---',
    '',
    '## Priority 1 — Safety, Negation & Automated Findings',
    ''
  ];

  const p1 = [
    ...tier2.falseFriends,
    ...tier2.contamination,
    ...tier2.englishLeaks,
    ...tier2.negationWarnings.slice(0, 15)
  ];
  if (!p1.length) {
    lines.push('No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.');
  } else {
    for (const item of p1) lines.push(`- ${item}`);
  }

  if (tier3) {
    lines.push(
      '',
      '### Tier 3 Semantic Safety Audit (P0)',
      '',
      `- **Report:** \`docs/translations/proof/reports/${language}-p0.json\` | **Model:** \`${tier3.model}\` | **Audited:** \`${tier3.auditedAt}\``,
      `- **Counts:** ${tier3.counts.critical} critical, ${tier3.counts.major} major, ${tier3.counts.minor} minor (${tier3.total} total open)`
    );
    if (!tier3.findings.length) {
      lines.push('- All P0 safety entries verified clean (0 open semantic findings).');
    } else {
      for (const f of tier3.findings) {
        const parts = [
          `**[${f.severity.toUpperCase()}]** \`${f.id}\` (\`${f.category}\`)`,
          `EN: "${oneLine(f.english)}"`,
          `Back-translation: "${oneLine(f.backTranslation)}"`
        ];
        if (f.rationale) parts.push(`Note: ${oneLine(f.rationale)}`);
        if (f.proposedFix) parts.push(`Suggested fix: \`${oneLine(f.proposedFix)}\``);
        lines.push(`- ${parts.join(' — ')}`);
      }
    }
  }

  lines.push('', '## Priority 2 — Flagged `Native check` Glossary Rows', '');
  if (!nativeRows.length) {
    lines.push('No `Native check` glossary table rows found; check prose notes in the style sheet if any.');
  } else {
    if (safetyNative.length) {
      lines.push('### Safety & Health Terms', '');
      for (const row of safetyNative.slice(0, 25)) {
        lines.push(
          `- **L${row.line}** (\`${row.section}\`): **${row.english}** → \`${row.targetRaw}\` _(${row.notes})_`
        );
      }
      lines.push('');
    }
    lines.push(`### Ceramics, Kiln & UI Terms (${otherNative.length} rows; showing top 40)`, '');
    for (const row of otherNative.slice(0, 40)) {
      lines.push(`- **L${row.line}** (\`${row.section}\`): **${row.english}** → \`${row.targetRaw}\` _(${row.notes})_`);
    }
  }

  lines.push('', '## Priority 3 — Spellcheck & Fit Warnings', '');
  if (tier1?.dictionaryCached) {
    lines.push(
      `- **Spellcheck (` +
        tier1.spellcheckTier +
        `):** ${tier1.probableTypos.length} probable typos, ${tier1.unknownFrequent.length} frequent unknown tokens.`
    );
    for (const typo of tier1.probableTypos.slice(0, 20)) {
      lines.push(
        `  - \`${typo.word}\` (${typo.count}×, e.g. \`${typo.sample}\`) → suggestions: ${(typo.suggestions ?? []).join(', ')}`
      );
    }
  } else {
    lines.push(
      `- **Spellcheck:** ${entry?.tier1?.status ?? 'not cached locally'} (run \`npm run proof:dicts -- --language ${language}\` to populate).`
    );
  }
  if (tier2.lengthWarnings.length) {
    lines.push(`- **UI Length Warnings (${tier2.lengthWarnings.length}):**`);
    for (const w of tier2.lengthWarnings.slice(0, 10)) lines.push(`  - ${w}`);
  }
  if (tier2.famousFigureWarnings.length) {
    lines.push(`- **Famous-Glaze Non-Safety Numeric Warnings (${tier2.famousFigureWarnings.length}):**`);
    for (const w of tier2.famousFigureWarnings.slice(0, 10)) lines.push(`  - ${w}`);
  }
  lines.push('');
  return lines.join('\n');
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const args = process.argv.slice(2);
  const langIdx = args.indexOf('--language');
  const language = langIdx >= 0 ? args[langIdx + 1] : null;
  if (!language) {
    console.error('Usage: node scripts/proof/review-packet.mjs --language <code> [--out <path>] [--spellcheck]');
    process.exit(1);
  }
  const outIdx = args.indexOf('--out');
  const includeSpellcheck = args.includes('--spellcheck');
  const md = await generateReviewPacket(language, { includeSpellcheck });
  if (outIdx >= 0 && args[outIdx + 1]) {
    const outPath = path.resolve(args[outIdx + 1]);
    mkdirSync(path.dirname(outPath), { recursive: true });
    writeFileSync(outPath, md, 'utf8');
    console.log(`Wrote ${outPath}`);
  } else {
    console.log(md);
  }
}
