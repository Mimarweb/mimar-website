// SEO_MIGRATION.md point 83: service pages link to the articles Google had not indexed.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { serviceDetails } = load('src/lib/service-details.ts');
const { serviceDetailsAr } = load('src/lib/ar/service-details.ar.ts');
const { localizeServiceDetail } = load('src/lib/localized-services.ts');
const { faqJsonLd } = load('src/lib/seo.ts');
const { brandingCopy } = load('src/content/pages/branding.ts');
const { metaContent } = load('src/content/pages/meta.ts');

// One list of links per answer. Array.from: the loaded files have their own Array type, which deepEqual tells apart.
const perAnswer = (faqs) => Array.from(faqs, ([, answer]) => links(answer));
const links = (value) => [...JSON.stringify(value).matchAll(/\]\((\/[^)]+)\)/g)].map((match) => match[1]);

test('English and Arabic service answers link to the same articles', () => {
  for (const slug of ['vr-360-tours', 'web-tours', 'smart-home']) {
    const en = perAnswer(serviceDetails[slug].faqs);
    assert.ok(en.flat().length > 0, slug);
    assert.deepEqual(perAnswer(serviceDetailsAr[slug].faqs), en, slug);
    // Arabic digits must not get into the addresses.
    assert.deepEqual(perAnswer(localizeServiceDetail(serviceDetails[slug], 'ar').faqs), en, slug);
  }
  assert.equal(links(metaContent.en).length, 3);
  assert.deepEqual(links(metaContent.ar), links(metaContent.en));
});

test('every linked phrase on the Branding page is in its answer', () => {
  for (const lang of ['en', 'ar']) {
    const { faqs } = localizeServiceDetail(serviceDetails.branding, lang);
    for (const [index, phrases] of Object.entries(brandingCopy[lang].faqLinks)) for (const { text } of phrases) assert.ok(faqs[index][1].includes(text), `${lang} ${text}`);
  }
});

test('the FAQ data for Google has plain words, not link code', () => {
  const items = serviceDetails['web-tours'].faqs.map(([question, answer]) => ({ question, answer }));
  assert.doesNotMatch(JSON.stringify(faqJsonLd(items)), /\]\(/);
});
