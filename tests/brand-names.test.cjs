const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./load.cjs');

// The studio is called both mimAR and Mimar Studios (owner, 16 Dec 2026). The site keeps
// "Mimar Studios" as the name and declares mimAR as the alternate one.

const { siteJsonLd, siteJsonLdAr } = load('src/lib/seo.ts');

test('the Organization and WebSite nodes declare mimAR as another name, in both languages', () => {
  for (const graph of [siteJsonLd, siteJsonLdAr]) {
    for (const id of ['https://mim.archi/#organization', 'https://mim.archi/#website']) {
      const node = graph['@graph'].find((n) => n['@id'] === id);
      assert.ok(node.alternateName.includes('mimAR'), `${id} has no mimAR`);
    }
  }
});

test('llms.txt says the two names are one studio', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'src/lib/llms-txt.ts'), 'utf8');
  assert.ok(src.includes('"Mimar Studios is also known as mimAR."'));
});
