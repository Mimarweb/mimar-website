const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

// SEO_MIGRATION.md points 79 and 80: the three 3D sub-pages and the "3D rendering services" article.
const { threeDVisualizationSubServices } = load('src/lib/three-d-visualization-sub-services.ts');
const { localizeThreeDSubService } = load('src/lib/ar/localized-sub-services.ts');
const { parseBlocks } = load('src/lib/content-blocks.ts');
const change = require('../scripts/article-body-2026-12-30.json');
const built = { en: require('../src/content/legacy-seo.json'), ar: require('../src/content/legacy-seo.ar.json') };

test('each 3D sub-page is about its own service: no web tours, no figures', () => {
  assert.match(threeDVisualizationSubServices['3d-views'].title, /Rendering/);
  assert.match(threeDVisualizationSubServices.aerials.title, /Aerial Rendering/);
  assert.match(threeDVisualizationSubServices.cinematics.title, /Walkthrough/);
  assert.doesNotMatch(threeDVisualizationSubServices['3d-views'].tagline, /walkthrough/i);
  for (const page of Object.values(threeDVisualizationSubServices)) {
    assert.ok(page.seoTitle.length <= 60, page.seoTitle);
    assert.doesNotMatch(JSON.stringify([page.title, page.tagline, page.cta]), /web tour/i);
    assert.doesNotMatch(JSON.stringify(page.sections.map((section) => section.body)), /\d+ ?(days|hours|px|dpi|AED|USD)/i);
  }
});

test('the Arabic pages have every section, written in Arabic', () => {
  for (const en of Object.values(threeDVisualizationSubServices)) {
    const ar = localizeThreeDSubService(en, 'ar');
    assert.ok([...ar.seoTitle].length <= 60, ar.seoTitle);
    assert.equal(ar.sections.length, en.sections.length);
    ar.sections.forEach((section, index) => {
      assert.equal(section.body.length, en.sections[index].body.length, `${en.slug} ${index}`);
      for (const text of [section.heading, ...section.body]) assert.match(text, /[\u0600-\u06FF]/);
    });
    for (const text of [ar.title, ar.tagline, ...ar.cta.heading, ar.cta.body]) assert.match(text, /[\u0600-\u06FF]/);
  }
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
