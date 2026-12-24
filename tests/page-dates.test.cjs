const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs');

const shallow = () => {
  try { return execFileSync('git', ['rev-parse', '--is-shallow-repository'], { encoding: 'utf8' }).trim() !== 'false'; } catch { return true; }
};

test('every sitemap page date is a real day, and none is in the future', () => {
  const dates = JSON.parse(fs.readFileSync('src/content/page-dates.json', 'utf8'));
  const today = new Date().toISOString().slice(0, 10);
  for (const [key, value] of Object.entries(dates)) {
    assert.match(value, /^\d{4}-\d{2}-\d{2}$/, key);
    assert.ok(value <= today, `${key} is dated ${value}, after today`);
  }
});

test('every date key the sitemap asks for exists', () => {
  const dates = JSON.parse(fs.readFileSync('src/content/page-dates.json', 'utf8'));
  const sitemap = fs.readFileSync('src/app/sitemap.ts', 'utf8');
  const asked = [...sitemap.matchAll(/dated(?:WithArticles)?\("([^"]+)"/g), ...sitemap.matchAll(/return "(tour:[^"]+)"/g)].map((m) => m[1]);
  assert.ok(asked.length > 20, 'the sitemap reads the page dates');
  for (const key of asked) assert.ok(key in dates, `${key} is missing from page-dates.json`);
  for (const region of ['uae', 'usa', 'saudi-arabia', 'pakistan', 'middle-east']) assert.ok(Object.keys(dates).some((key) => key.startsWith('region:') && key.endsWith(region)), region);
});

test('page-dates.json matches the git history of each page\'s files (run npm run page-dates if this fails)', { skip: shallow() && 'no full git history here' }, () => {
  const result = spawnSync(process.execPath, ['scripts/page-dates.mjs', '--check'], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});
