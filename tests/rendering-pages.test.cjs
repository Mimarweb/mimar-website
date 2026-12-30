const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

// SEO_MIGRATION.md point 79: the interior and exterior rendering page and the "3D rendering services" article.
const { threeDVisualizationSubServices } = load('src/lib/three-d-visualization-sub-services.ts');
const { localizeThreeDSubService } = load('src/lib/ar/localized-sub-services.ts');
const { parseBlocks } = load('src/lib/content-blocks.ts');
const change = require('../scripts/article-body-2026-12-30.json');
const built = { en: require('../src/content/legacy-seo.json'), ar: require('../src/content/legacy-seo.ar.json') };

test('the rendering page speaks of renders, not of walkthroughs or web tours, and gives no figures', () => {
  const page = threeDVisualizationSubServices['3d-views'];
  assert.match(page.title, /Rendering/);
  assert.doesNotMatch(JSON.stringify([page.title, page.tagline, page.cta]), /walkthrough|web tour/i);
  assert.doesNotMatch(JSON.stringify(page.sections.map((section) => section.body)), /\d+ ?(days|hours|px|dpi|AED|USD)/i);
});

test('the Arabic page has every section, written in Arabic', () => {
  const en = threeDVisualizationSubServices['3d-views'];
  const ar = localizeThreeDSubService(en, 'ar');
  assert.equal(ar.sections.length, en.sections.length);
  ar.sections.forEach((section, index) => {
    assert.equal(section.body.length, en.sections[index].body.length);
    for (const text of [section.heading, ...section.body]) assert.match(text, /[\u0600-\u06FF]/);
  });
  assert.match(ar.cta.body, /[\u0600-\u06FF]/);
});

test('the article has the new sections in both languages, with the same links and structure', () => {
  for (const insert of change.inserts) {
    const [en, ar] = ['en', 'ar'].map((lang) => parseBlocks(insert[lang].join('\n\n')));
    assert.deepEqual(en.map((block) => block.type), ar.map((block) => block.type));
    const links = (blocks) => blocks.flatMap((block) => [...block.text.matchAll(/\]\((\/[^)]+)\)/g)].map((match) => match[1])).sort();
    assert.deepEqual(links(en), links(ar));
    for (const [lang, blocks] of [['en', en], ['ar', ar]]) {
      const texts = built[lang].find((article) => article.path === change.path).blocks.map((block) => block.text);
      for (const block of blocks) assert.ok(texts.includes(block.text), `${lang}: ${block.text.slice(0, 40)}`);
    }
  }
  for (const lang of ['en', 'ar']) {
    assert.ok([...change.seoTitle[lang][1]].length <= 60);
    assert.ok([...change.description[lang]].length <= 155);
  }
});
