import fs from 'node:fs';
import path from 'node:path';
import { expect } from 'chai';

import { GUIDE_TITLE_KEYS } from '../../scripts/i18n-check.mjs';

const I18N = path.join(import.meta.dirname, '../../client/public/i18n');
const read = (file: string) => JSON.parse(fs.readFileSync(path.join(I18N, file), 'utf8'));

/** A guide's own title, from its Markdown's front matter. */
const guideTitle = (guide: string, language: string) => {
  const text = fs.readFileSync(path.join(I18N, 'guides', guide, language + '.md'), 'utf8');
  return /^---\n[\s\S]*?^title:\s*(.+)$/m
    .exec(text)![1]!
    .trim()
    .replace(/^["']|["']$/g, '');
};

describe('translated guide titles', () => {
  for (const [slug, key] of GUIDE_TITLE_KEYS) {
    const languages = fs
      .readdirSync(path.join(I18N, 'guides', slug))
      .filter((name) => name.endsWith('.md'))
      .map((name) => name.slice(0, -'.md'.length));

    it(`calls ${slug} by its own title in the guides list and the page's title in every language`, () => {
      expect(languages).to.include('en');
      for (const language of languages) {
        const title = guideTitle(slug, language);
        const list = read(path.join('guides', language + '.json')).list?.[key]?.title;
        const page = read(language + '.json').titles?.[key];
        expect(list, `${slug} ${language}`).to.equal(title);
        expect(page, `${slug} ${language}`).to.match(/ [-–] Glazecalc$/);
        expect(page.replace(/ [-–] Glazecalc$/, ''), `${slug} ${language}`).to.equal(title);
      }
    });
  }
});
