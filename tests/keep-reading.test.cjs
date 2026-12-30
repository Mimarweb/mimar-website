const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

// SEO_MIGRATION.md point 78: "Keep reading" used to show the three newest articles only.
const { keepReadingPicks } = load('src/lib/keep-reading.ts');

const slugs = ['3d-visualization', 'vr-real-estate', 'architecture', 'real-estate-tech'];
const day = (i) => new Date(Date.UTC(2022, 0, 1 + i)).toISOString().slice(0, 10) + ' 08:00:00';
const entries = Array.from({ length: 41 }, (_, i) => ({ path: `/blog/a-${i}`, published: day(i), categories: i === 40 ? [] : [slugs[i % 4]] }));
const links = (list) => {
  const count = Object.fromEntries(list.map((entry) => [entry.path, 0]));
  for (const entry of list) for (const pick of keepReadingPicks(entry.path, list)) count[pick.path] += 1;
  return count;
};

test('every article is linked from at least two others, and none links to itself or twice to one', () => {
  for (const entry of entries) {
    const picks = keepReadingPicks(entry.path, entries).map((pick) => pick.path);
    assert.equal(picks.length, 3);
    assert.equal(new Set(picks).size, 3);
    assert.ok(!picks.includes(entry.path));
  }
  assert.ok(Math.min(...Object.values(links(entries))) >= 2);
});

test('a new article is the first pick across its category', () => {
  const list = [...entries, { path: '/blog/new', published: '2026-12-30 08:00:00', categories: ['architecture'] }];
  for (const entry of entries.filter((item) => item.categories[0] === 'architecture')) {
    assert.equal(keepReadingPicks(entry.path, list)[0].path, '/blog/new');
  }
});

test('short lists and unknown articles do not break it', () => {
  assert.equal(keepReadingPicks('/blog/a-0', entries.slice(0, 1)).length, 0);
  assert.equal(keepReadingPicks('/blog/a-0', entries.slice(0, 2)).length, 1);
  assert.equal(keepReadingPicks('/blog/unknown', entries)[0].path, '/blog/a-40');
});
