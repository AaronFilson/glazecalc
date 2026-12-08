import { mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { expect } from 'chai';
import {
  INDIC_SCRIPTS,
  NON_LATIN_SCRIPTS,
  checkFamousGlazes,
  checkGuideTitles,
  checkMail,
  checkMaterialNames,
  checkPersoArabic,
  checkScripts
} from '../../scripts/i18n-check.mjs';
import { auditLanguage } from '../../scripts/proof/glossary-audit.mjs';
import { loadDictionary } from '../../scripts/proof/hunspell.mjs';
import { computeMaturity, loadLedger, saveLedger, upsertLedgerLanguage } from '../../scripts/proof/ledger.mjs';
import { parseGlossary } from '../../scripts/proof/parse-glossary.mjs';
import { generateReviewPacket } from '../../scripts/proof/review-packet.mjs';
import { runProof } from '../../scripts/proof/run.mjs';
import { buildAuditBundle, ingestSemanticReport } from '../../scripts/proof/semantic-audit.mjs';
import { extractWords, spellcheckLanguage, stripIcu, stripMarkdownProse } from '../../scripts/proof/spellcheck.mjs';
import { isSafetyEntry, translatedSurfaces } from '../../scripts/proof/surfaces.mjs';

const ROOT = path.resolve(import.meta.dirname, '..', '..');

describe('4-tier translation proofing system', () => {
  let tmp: string;
  beforeEach(() => {
    tmp = mkdtempSync(path.join(tmpdir(), 'proof-'));
  });
  afterEach(() => rmSync(tmp, { recursive: true, force: true }));

  describe('Tier 0 surfaces and extended checks', () => {
    it('extracts records across all 5 surfaces and tags safety entries', () => {
      const sample = [...translatedSurfaces({ language: 'de' })];
      const surfaces = new Set(sample.map((r) => r.surface));
      expect([...surfaces].sort()).to.eql(['famous-glaze', 'guide', 'i18n-json', 'mail', 'material-names']);
      expect(isSafetyEntry('guide', 'home-safety', 'intro', '')).to.equal(true);
      expect(isSafetyEntry('guide', 'firing', 'cones', '')).to.equal(false);
      expect(isSafetyEntry('mail', 'mail', 'RESET.text', '')).to.equal(true);
      expect(isSafetyEntry('famous-glaze', 'iznik', 'safety', '')).to.equal(true);
      expect(isSafetyEntry('material-names', 'material-names', 'Lead, Red', 'Lead, Red')).to.equal(true);
      expect(isSafetyEntry('material-names', 'material-names', 'Talc', 'Talc')).to.equal(false);
    });

    it('passes checkMail, checkFamousGlazes, checkMaterialNames, checkGuideTitles, checkScripts, and checkPersoArabic on the repo', function () {
      this.timeout(30000);
      expect(checkMail()).to.eql([]);
      expect(checkFamousGlazes()).to.eql([]);
      expect(checkMaterialNames()).to.eql([]);
      expect(checkGuideTitles()).to.eql([]);
      expect(checkScripts()).to.eql([]);
      expect(checkPersoArabic()).to.eql([]);
      expect(INDIC_SCRIPTS.as).to.equal('Beng');
      expect(NON_LATIN_SCRIPTS).to.include({ ru: 'Cyrl', he: 'Hebr', ka: 'Geor', my: 'Mymr' });
    });

    it('checkMaterialNames catches missing languages, cedillas in ro, and SCRIPT_PAIRS violations', () => {
      const matFile = path.join(tmp, 'material-names.json');
      writeFileSync(
        matFile,
        JSON.stringify({
          ro: { Silica: { name: 'Silice', aliases: ['Cuarţ'] } },
          'zh-Hans': { Silica: { name: '矽石', aliases: ['石英'] } }
        })
      );
      const problems = checkMaterialNames(matFile, ['en', 'ro', 'zh-Hans', 'de']);
      expect(problems.some((p) => p.includes('material-names de: missing'))).to.equal(true);
      expect(problems.some((p) => p.includes('material-names ro Silica.aliases[0]') && p.includes('cedilla'))).to.equal(
        true
      );
      expect(
        problems.some((p) => p.includes('material-names zh-Hans Silica.name') && p.includes('Simplified Chinese'))
      ).to.equal(true);
    });

    it('checkMail catches unknown keys, missing placeholders, missing signature, and figure diffs', () => {
      writeFileSync(
        path.join(tmp, 'en.json'),
        JSON.stringify({
          RESET: { subject: 'Reset', text: 'Open {link} within 30 minutes.\n\n-- \nGlazecalc, {app}\n' }
        })
      );
      writeFileSync(
        path.join(tmp, 'de.json'),
        JSON.stringify({
          EXTRA: { subject: 'Oops' },
          RESET: { subject: 'Zurücksetzen', text: 'Öffnen Sie den Link in 45 Minuten.' }
        })
      );
      const problems = checkMail(tmp);
      expect(problems).to.have.length(4);
      expect(problems[0]).to.include('no such key');
      expect(problems[1]).to.include('placeholders');
      expect(problems[2]).to.include('missing standard signature');
      expect(problems[3]).to.include('numbers differ');
    });

    it('checkPersoArabic enforces ی/ک for fa/pa-Arab while allowing Pashto ي and Sorani suffix tatweel', () => {
      writeFileSync(path.join(tmp, 'en.json'), JSON.stringify({ k: 'Glaze 1' }));
      writeFileSync(path.join(tmp, 'fa.json'), JSON.stringify({ k: 'لعابي ك' }));
      writeFileSync(path.join(tmp, 'ps.json'), JSON.stringify({ k: 'اصلي قلعي' }));
      writeFileSync(path.join(tmp, 'ckb.json'), JSON.stringify({ k: 'خشتەی 1ـەوە و گڵەیـز' }));
      const probs = checkPersoArabic(tmp);
      expect(probs.sort()).to.eql(['app ckb k: no tatweel (ـ)', 'app fa k: fa takes ی ک, not Arabic ك ي (ي ك)']);
    });

    it('checkGuideTitles catches mismatched front matter vs JSON titles', () => {
      mkdirSync(path.join(tmp, 'guides', 'firing'), { recursive: true });
      writeFileSync(path.join(tmp, 'guides', 'firing', 'de.md'), '---\ntitle: Brennen\n---\n\nText.\n');
      writeFileSync(path.join(tmp, 'guides', 'de.json'), JSON.stringify({ list: { firing: { title: 'Falsch' } } }));
      writeFileSync(path.join(tmp, 'de.json'), JSON.stringify({ titles: { firing: 'Brennen - Glazecalc' } }));
      expect(checkGuideTitles(tmp)).to.eql([
        'guides/firing/de.md de: guides/de.json list.firing.title ("Falsch") differs from front matter ("Brennen")'
      ]);
    });
  });

  describe('Tier 1 Hunspell and spellcheck tokenizer', () => {
    it('loads .aff/.dic rules, validates PFX/SFX/cross-product, and suggests corrections', () => {
      const aff = [
        'SET UTF-8',
        'TRY esianrtolcdugmphbyfvkw',
        'PFX U Y 1',
        'PFX U 0 un .',
        'SFX S Y 1',
        'SFX S 0 s [^s]',
        'FORBIDDENWORD X',
        'KEEPCASE K'
      ].join('\n');
      const dic = ['4', 'glaze/S', 'fired/U', 'safe/US', 'badword/X', 'pH/K'].join('\n');
      const dict = loadDictionary(aff, dic);
      expect(dict.correct('glaze')).to.equal(true);
      expect(dict.correct('glazes')).to.equal(true);
      expect(dict.correct('unfired')).to.equal(true);
      expect(dict.correct('unsafe')).to.equal(true);
      expect(dict.correct('unsafes')).to.equal(true);
      expect(dict.correct('glaze-safe')).to.equal(true);
      expect(dict.correct('badword')).to.equal(false);
      expect(dict.correct('pH')).to.equal(true);
      expect(dict.correct('PH')).to.equal(false);
      expect(dict.suggest('glzae', 3)).to.include('glaze');
    });

    it('disables cross-affix expansion in suggest() when pfxCrossRules * sfxCrossRules > 100_000 while keeping correct() exact', () => {
      const pfxLines = ['PFX U Y 350', 'PFX U 0 un .'];
      const sfxLines = ['SFX S Y 350', 'SFX S 0 s .'];
      for (let i = 1; i < 350; i++) {
        pfxLines.push(`PFX U p${i % 10} a${i % 20} .`);
        sfxLines.push(`SFX S s${i % 10} z${i % 20} .`);
      }
      const aff = ['SET UTF-8', 'TRY esianrtolcdugmphbyfvkw', ...pfxLines, ...sfxLines].join('\n');
      const dic = ['2', 'safe/US', 'glaze/S'].join('\n');
      const dict = loadDictionary(aff, dic);

      // correct() still supports full cross-affix validation.
      expect(dict.correct('unsafes')).to.equal(true);
      expect(dict.correct('glazes')).to.equal(true);

      // suggest() skips cross-affix pairs when the cross-rule product exceeds 100_000, staying fast.
      const t0 = Date.now();
      expect(dict.suggest('glzae', 3)).to.include('glaze');
      expect(dict.suggest('glazex', 3)).to.include('glazes');
      expect(dict.suggest('unsafex', 3)).to.not.include('unsafes');
      for (let i = 0; i < 20; i++) dict.suggest(`zzunknown${i}`, 3);
      expect(Date.now() - t0).to.be.lessThan(1000);
    });

    it('strips ICU placeholders, <en> glosses, Markdown tokens, and formulas before word segmentation', () => {
      const msg = 'Die <b>Fritte</b><en>frit</en> enthält {count, plural, one {# g SiO2} other {# g SiO₂}}.';
      expect(stripIcu(msg)).to.not.include('frit');
      expect(extractWords(msg, 'de')).to.eql(['Die', 'Fritte', 'enthält']);

      const md = '---\ntitle: Brennen\n---\n\n## Kegel {#cones}\n\nBei {{2232 °F; 1222 °C}} mit `Fe2O3`.';
      expect(stripMarkdownProse(md)).to.not.include('2232');
      expect(extractWords(md, 'de', 'guide')).to.eql(['Brennen', 'Kegel', 'Bei', 'mit']);
    });

    it('flags probable typos against an injected Hunspell dictionary while skipping glossary/allowlist terms', async () => {
      mkdirSync(path.join(tmp, 'client', 'public', 'i18n'), { recursive: true });
      mkdirSync(path.join(tmp, 'docs', 'translations'), { recursive: true });
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'en.json'),
        JSON.stringify({ ok: 'Glaze melts well.', bad: 'Glaze is safe.' })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'de.json'),
        JSON.stringify({ ok: 'Glasur schmilzt gut.', bad: 'Glausr ist sicher.' })
      );
      writeFileSync(
        path.join(tmp, 'docs', 'translations', 'de.md'),
        '## 2. Glossary\n| English | German | Notes |\n| --- | --- | --- |\n| glaze | Glasur | |\n'
      );
      const dict = loadDictionary('SET UTF-8\nTRY abcegilmnorstuz', '4\nschmilzt\ngut\nist\nsicher\nGlasur\n');
      const res = await spellcheckLanguage('de', { root: tmp, dictionary: dict });
      expect(res.status).to.equal('suspects');
      expect(res.probableTypos.map((t) => t.word)).to.eql(['Glausr']);
    });
  });

  describe('Tier 2 glossary parsing and deterministic audit', () => {
    it('parses all 95 style sheets cleanly without crashes', () => {
      const files = readdirSync(path.join(ROOT, 'docs', 'translations'))
        .filter((f) => f.endsWith('.md') && f !== 'README.md' && f !== 'terms.md')
        .map((f) => f.replace(/\.md$/, ''));
      expect(files.length).to.be.at.least(95);
      for (const code of files) {
        const parsed = parseGlossary(code);
        expect(parsed, code).to.not.equal(null);
        expect(parsed!.terms.length, code).to.be.at.least(30);
      }
      expect(parseGlossary('de')!.terms.length).to.be.at.least(200);
    });

    it('detects historical false friends, contamination, dropped prohibitions, and English leaks', () => {
      mkdirSync(path.join(tmp, 'client', 'public', 'i18n', 'safety'), { recursive: true });
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'en.json'),
        JSON.stringify({
          a: 'Fire the stoneware glaze to cone 6.',
          b: 'Read this long warning sentence carefully before mixing materials.'
        })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'de.json'),
        JSON.stringify({
          a: 'Brennen Sie das Steingut bis Kegel 6.',
          b: 'Read this long warning sentence carefully before mixing materials.'
        })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'safety', 'en.json'),
        JSON.stringify({ 'never-dry-sweep-123': 'Never dry-sweep glaze dust.' })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'safety', 'de.json'),
        JSON.stringify({ 'never-dry-sweep-123': 'Kehren Sie Glasurstaub trocken.' })
      );
      const res = auditLanguage('de', { root: tmp });
      expect(res.falseFriends).to.have.length(1);
      expect(res.falseFriends[0]).to.include('Steingut');
      expect(res.englishLeaks).to.have.length(1);
      expect(res.negationWarnings).to.have.length(1);
    });

    it('avoids Danish cognate false positives, checks Round 19 contamination (ms/be/bs), and recognizes Azerbaijani negative imperatives', () => {
      mkdirSync(path.join(tmp, 'client', 'public', 'i18n', 'records'), { recursive: true });
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'en.json'),
        JSON.stringify({
          daCheck: 'A glaze with more than 15% clay should not need bentonite over 1% of the dry weight.',
          msCheck: 'Download your settings and upload them back.',
          beCheck: 'Save your glaze firing temperature settings.',
          bsCheck: 'Updated on January 14 and October 10.'
        })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'da.json'),
        JSON.stringify({
          daCheck: 'En glasur med mere end 15 % ler bør ikke have brug for bentonit ud over 1 % af den tørre vægt.'
        })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'ms.json'),
        JSON.stringify({ msCheck: 'Muat turun pengaturan dan unggah semula.' })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'be.json'),
        JSON.stringify({ beCheck: 'Захавайце налады, только без памылак і тэмпературы или глазурь.' })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'bs.json'),
        JSON.stringify({ bsCheck: 'Ažurirano 14. siječnja i 10. listopada.' })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'records', 'en.json'),
        JSON.stringify({ 'do-not-breathe-dust-1': 'Do not breathe the dust; do not ingest.' })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'records', 'az.json'),
        JSON.stringify({ 'do-not-breathe-dust-1': 'Tozunu nəfəsə çəkməyin; udmayın.' })
      );

      expect(auditLanguage('da', { root: tmp }).englishLeaks).to.eql([]);
      expect(auditLanguage('ms', { root: tmp }).contamination).to.have.length(1);
      expect(auditLanguage('be', { root: tmp }).contamination).to.have.length(1);
      expect(auditLanguage('bs', { root: tmp }).contamination).to.have.length(1);
      expect(auditLanguage('az', { root: tmp }).negationWarnings).to.eql([]);
    });

    it('catches Tier 3 safety false-friend regressions across kk, tg, az, km, hy, and lg', () => {
      mkdirSync(path.join(tmp, 'client', 'public', 'i18n'), { recursive: true });
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'en.json'),
        JSON.stringify({
          kkResp: 'Raw quartz contains respirable crystalline silica.',
          tgGlaze: 'Mix the stoneware glaze well.',
          tgGlazeAccusativeOk: 'Mix the glaze well.',
          tgCaustic: 'Wet wood ash is caustic.',
          azBad: 'This stoneware glaze is lead-free.',
          azDativeOk: 'Add 2% cobalt to the glaze.',
          kmGlaze: 'This celadon glaze is lead-free.',
          hyBorax: 'Borax supplies boron in the batch.',
          lgResp: 'Wear a fitted particulate respirator.',
          lgLead: 'Lead glazes can leach into acidic food.'
        })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'kk.json'),
        JSON.stringify({ kkResp: 'Шикі кварц құрамында тыныс алуға болатын кристалды кремнезем бар.' })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'tg.json'),
        JSON.stringify({
          tgGlaze: 'Сирри сафолиро омезед.',
          tgGlazeAccusativeOk: 'Сирро хуб омезед.',
          tgCaustic: 'Хокистари тар сӯзанда аст.'
        })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'az.json'),
        JSON.stringify({
          azBad: 'Bu daş keramikası şirəsi qurğuşunsuzdur.',
          azDativeOk: 'Şirə 2% kobalt əlavə edin.'
        })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'km.json'),
        JSON.stringify({ kmGlaze: 'ថ្នាំលាបសេឡាដុងនេះគ្មានសំណទេ។' })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'hy.json'),
        JSON.stringify({ hyBorax: 'Բորակ տալիս է բոր խառնուրդում:' })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'lg.json'),
        JSON.stringify({
          lgResp: 'Yambala akawero k’okussa.',
          lgLead: 'Girezi za plomb ziyinza okuseebengerera.'
        })
      );

      expect(auditLanguage('kk', { root: tmp }).falseFriends).to.have.length(1);
      expect(auditLanguage('tg', { root: tmp }).falseFriends).to.have.length(2);
      expect(auditLanguage('az', { root: tmp }).falseFriends).to.have.length(1);
      expect(auditLanguage('km', { root: tmp }).falseFriends).to.have.length(1);
      expect(auditLanguage('hy', { root: tmp }).falseFriends).to.have.length(1);
      expect(auditLanguage('lg', { root: tmp }).falseFriends).to.have.length(2);
    });

    it('checks Round 19 contamination (nb/tk/ky/mk) and negation markers across all 8 languages', () => {
      mkdirSync(path.join(tmp, 'client', 'public', 'i18n', 'safety'), { recursive: true });
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'en.json'),
        JSON.stringify({
          nbContam: 'Bisque firing at cone 04.',
          tkContam: 'Glaze dust is harmful.',
          tkSeizure: 'Call emergency services if they have a seizure.',
          kyContam: 'Wear a respirator when mixing dry glaze.',
          mkContam: 'Fire the glaze in a kiln at 5 percent.'
        })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'nb.json'),
        JSON.stringify({ nbContam: 'Forglødning ved kjegle 04.' })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'tk.json'),
        JSON.stringify({
          tkContam: 'Sırça tozanı zyýanly.',
          tkSeizure: 'Gyzma tutmasy bolsa tiz kömege jaň ediň.'
        })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'ky.json'),
        JSON.stringify({ kyContam: 'Құрғақ глазурь араластырганда респиратор тагыңыз.' })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'mk.json'),
        JSON.stringify({ mkContam: 'Печете ја глазурата во рерна на 5 проценат.' })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'safety', 'en.json'),
        JSON.stringify({ 'never-dry-sweep-r19': 'Never sweep dry dust.' })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'safety', 'nb.json'),
        JSON.stringify({ 'never-dry-sweep-r19': 'Fei tørt støv.' })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'safety', 'ka.json'),
        JSON.stringify({ 'never-dry-sweep-r19': 'არასოდეს დაგავოთ მშრალი მტვერი.' })
      );
      writeFileSync(
        path.join(tmp, 'client', 'public', 'i18n', 'safety', 'mn.json'),
        JSON.stringify({ 'never-dry-sweep-r19': 'Хуурай тоосыг хэзээ ч шүүрдэж болохгүй.' })
      );

      expect(auditLanguage('nb', { root: tmp }).contamination).to.have.length(1);
      expect(auditLanguage('tk', { root: tmp }).contamination).to.have.length(1);
      expect(auditLanguage('tk', { root: tmp }).falseFriends).to.have.length(1);
      expect(auditLanguage('ky', { root: tmp }).contamination).to.have.length(1);
      expect(auditLanguage('mk', { root: tmp }).contamination).to.have.length(1);
      expect(auditLanguage('mk', { root: tmp }).falseFriends).to.have.length(1);
      expect(auditLanguage('nb', { root: tmp }).negationWarnings).to.have.length(1);
      expect(auditLanguage('ka', { root: tmp }).negationWarnings).to.eql([]);
      expect(auditLanguage('mn', { root: tmp }).negationWarnings).to.eql([]);
    });
  });

  describe('Tier 3 semantic bundles and Tier 4 ledger/review packets', () => {
    it('builds a strictly blind P0 bundle containing zero English source strings', () => {
      const bundle = buildAuditBundle({ language: 'de', priority: 'P0' });
      expect(bundle.count).to.be.greaterThan(100);
      expect(bundle.blindBundle[0]).to.not.have.property('english');
      expect(bundle.referenceBundle[0]).to.have.property('english');
    });

    it('validates semantic judge reports and rejects invalid severity/category', () => {
      const ok = ingestSemanticReport({
        language: 'de',
        model: 'gemini-test',
        auditedAt: '2026-12-02',
        findings: [
          {
            id: 'safety:1',
            surface: 'guide',
            severity: 'critical',
            category: 'negation',
            english: 'Never sweep dry dust.',
            backTranslation: 'Always sweep dry dust.'
          }
        ]
      });
      expect(ok.counts.critical).to.equal(1);
      expect(() =>
        ingestSemanticReport({
          language: 'de',
          findings: [{ id: 'x', severity: 'bogus', category: 'negation', english: 'a', backTranslation: 'b' }]
        })
      ).to.throw(/invalid severity/);
    });

    it('computes L0-L4 maturity grades and generates a prioritized native review packet', async () => {
      const ledgerPath = path.join(tmp, 'ledger.json');
      const ledger = loadLedger(ledgerPath);
      const entry = upsertLedgerLanguage(ledger, 'de', {
        tier0: { status: 'pass', problems: 0 },
        tier1: { status: 'clean' },
        tier2: { status: 'clean', englishLeaks: 0, falseFriends: 0, contamination: 0 },
        tier3: { status: 'pass', p0Audited: true, criticalOpen: 0 },
        tier4: { humanReviewedAt: '2026-12-02' }
      });
      expect(entry.maturity).to.equal('L4');
      expect(computeMaturity({ tier0: { status: 'pass' } })).to.equal('L0');
      saveLedger(ledger, ledgerPath);
      expect(loadLedger(ledgerPath).languages.de.maturity).to.equal('L4');

      const packet = await generateReviewPacket('sd');
      expect(packet).to.include('Native-Reading Review Packet: Sindhi (`sd`)');
      expect(packet).to.include('Priority 1 — Safety, Negation & Automated Findings');
      expect(packet).to.include('Priority 2 — Flagged `Native check` Glossary Rows');
    });

    it('ingests docs/translations/proof/reports/<code>-p0.json into runProof ledger tier3 and review packets', async () => {
      const reportsDir = path.join(tmp, 'docs', 'translations', 'proof', 'reports');
      mkdirSync(reportsDir, { recursive: true });
      writeFileSync(
        path.join(reportsDir, 'sd-p0.json'),
        JSON.stringify({
          language: 'sd',
          model: 'gemini-test-judge',
          auditedAt: '2026-12-03',
          findings: [
            {
              id: 'i18n-json:recipe:checks.lead#0',
              surface: 'i18n-json',
              severity: 'minor',
              category: 'naturalness',
              english: 'Lead glaze must be tested.',
              backTranslation: 'Lead glaze needs to be tested.',
              rationale: 'Slightly formal phrasing; safety meaning preserved.'
            }
          ]
        })
      );
      writeFileSync(
        path.join(reportsDir, 'az-p0.json'),
        JSON.stringify({
          language: 'az',
          model: 'gemini-test-judge',
          auditedAt: '2026-12-03',
          findings: [
            {
              id: 'guide:home-safety:if-something-is-swallowed#1',
              surface: 'guide',
              severity: 'critical',
              category: 'negation',
              english: 'Do not make them vomit.',
              backTranslation: 'Make them vomit.'
            }
          ]
        })
      );

      const ledgerPath = path.join(tmp, 'ledger.json');
      const res = await runProof({
        languages: ['sd', 'az'],
        tier: '3',
        writeLedger: true,
        root: tmp,
        ledgerPath
      });
      expect(res.results).to.have.length(2);
      const saved = loadLedger(ledgerPath);
      expect(saved.languages.sd.tier3).to.eql({
        status: 'audited',
        critical: 0,
        major: 0,
        minor: 1,
        model: 'gemini-test-judge',
        lastAuditedAt: '2026-12-03'
      });
      expect(saved.languages.az.tier3).to.eql({
        status: 'fail',
        critical: 1,
        major: 0,
        minor: 0,
        model: 'gemini-test-judge',
        lastAuditedAt: '2026-12-03'
      });
      expect(
        computeMaturity({
          tier0: { status: 'pass' },
          tier1: { status: 'clean' },
          tier2: { englishLeaks: 0, falseFriends: 0, contamination: 0 },
          tier3: saved.languages.sd.tier3
        })
      ).to.equal('L3');

      const packet = await generateReviewPacket('sd', { root: tmp, ledgerPath });
      expect(packet).to.include('Tier 3 Semantic Safety Audit (P0)');
      expect(packet).to.include('gemini-test-judge');
      expect(packet).to.include('[MINOR]');
      expect(packet).to.include('i18n-json:recipe:checks.lead#0');
    });
  });
});
