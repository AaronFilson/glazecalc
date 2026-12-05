// Structured parser for docs/translations/<code>.md style sheets and glossaries.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', '..');

const stripMarkdown = (text) =>
  text
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_~]/g, '')
    .trim();

/** Extract individual target term variants from a glossary table cell. */
function splitTermVariants(cell) {
  return stripMarkdown(cell)
    .replace(/\{\{en:[^}]+\}\}/g, ' ')
    .replace(/\([^)]*\)/g, ' ')
    .split(/[;،,/]+/)
    .map((part) => part.trim())
    .filter(Boolean);
}

/**
 * Parse one language's style sheet & glossary (`docs/translations/<code>.md`).
 * @param {string} code
 * @param {string} [glossariesDir]
 */
export function parseGlossary(code, glossariesDir = path.join(ROOT, 'docs', 'translations')) {
  const filePath = path.join(glossariesDir, `${code}.md`);
  if (!existsSync(filePath)) return null;
  const text = readFileSync(filePath, 'utf8');
  const lines = text.split('\n');

  let section = 'intro';
  let subSection = '';
  let inGlossary = false;
  let inNeverTranslated = false;
  const terms = [];
  const neverTranslated = [];
  const nativeCheckLines = [];
  const noSourceLines = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lineNo = i + 1;
    if (/native check/i.test(line)) nativeCheckLines.push(lineNo);
    if (/no source/i.test(line)) noSourceLines.push(lineNo);

    if (/^##\s+/.test(line)) {
      section = line.replace(/^##\s+/, '').trim();
      subSection = '';
      inGlossary = /^##\s+2\./.test(line) || /glossary/i.test(line);
      inNeverTranslated = /^##\s+3\./.test(line) || /never translated/i.test(line);
      continue;
    }
    if (/^###\s+/.test(line)) {
      subSection = line.replace(/^###\s+/, '').trim();
      continue;
    }

    if (inGlossary && line.trim().startsWith('|')) {
      const cells = line
        .trim()
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((c) => c.trim());
      if (cells.length >= 2) {
        const english = stripMarkdown(cells[0]);
        const targetRaw = stripMarkdown(cells[1]);
        const notes = stripMarkdown(cells[2] ?? '');
        const isHeader =
          /^English$/i.test(english) || /^-+$/.test(english.replace(/\s+/g, '')) || /^:?-+:?$/.test(cells[0]);
        if (!isHeader && english) {
          const targetVariants = splitTermVariants(cells[1]);
          terms.push({
            section: subSection || section,
            english,
            targetRaw,
            targetVariants,
            notes,
            showEnglish: /show\s+english/i.test(notes) || /\{\{en:/i.test(cells[1]),
            nativeCheck: /native\s+check/i.test(notes) || /native\s+check/i.test(cells[1]),
            noSource: /no\s+source/i.test(notes),
            line: lineNo
          });
        }
      }
    } else if (inNeverTranslated) {
      for (const m of line.matchAll(/`([^`]+)`/g)) neverTranslated.push(m[1]);
      if (line.trim().startsWith('- ')) {
        const cleaned = stripMarkdown(line.replace(/^\s*-\s+/, ''));
        if (cleaned.length <= 40) neverTranslated.push(cleaned);
      }
    }
  }

  return {
    code,
    file: path.relative(ROOT, filePath).replaceAll('\\', '/'),
    terms,
    neverTranslated: [...new Set(neverTranslated)],
    nativeCheckLines,
    noSourceLines,
    nativeCheckCount: nativeCheckLines.length,
    noSourceCount: noSourceLines.length
  };
}
