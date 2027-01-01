// SEO_MIGRATION.md point 81: the heading at the top of a page shows with the first paint, and phones get a small top picture.
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const { load } = require('./load.cjs');

const pagesWithHeading = execFileSync('git', ['grep', '-lE', '<h1', '--', 'src'], { encoding: 'utf8' }).trim().split('\n').filter((file) => !file.includes('admin'));

test('no page heading waits for the scripts: none sits inside Reveal', () => {
  assert.ok(pagesWithHeading.length > 20);
  for (const file of pagesWithHeading) {
    const text = fs.readFileSync(file, 'utf8');
    for (const { index } of text.matchAll(/<h1/g)) {
      const before = text.slice(0, index);
      assert.ok(before.lastIndexOf('<Reveal') <= before.lastIndexOf('</Reveal>'), `${file}: use HeroReveal around the h1`);
    }
  }
});

test('every full-screen top picture has an up-to-date phone version', () => {
  const result = spawnSync(process.execPath, ['scripts/phone-heroes.cjs', '--check'], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  const map = JSON.parse(fs.readFileSync('src/content/phone-heroes.json', 'utf8'));
  const files = Object.values(map);
  // Every `hero: "..."` still picture written in the page data has one, whatever shape the data has.
  for (const name of ['branding-marketing', 'architectural', 'three-d-visualization']) {
    const pages = JSON.stringify(load(`src/lib/${name}-sub-services.ts`));
    for (const [, src] of pages.matchAll(/"hero":"([^"]+\.(?:webp|jpe?g|png))"/g)) assert.ok(map[src], `${src} has no phone version`);
  }
  assert.ok(files.length > 30);
  for (const file of files) assert.ok(fs.statSync(`public${file}`).size < 250 * 1024, `${file} is over 250 KB`);
});

test('every project render has an up-to-date phone copy, and the galleries use it', () => {
  const result = spawnSync(process.execPath, ['scripts/phone-renders.cjs', '--check'], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  const map = JSON.parse(fs.readFileSync('src/content/phone-renders.json', 'utf8'));
  assert.ok(Object.keys(map).length > 80);
  for (const [src, file] of Object.entries(map)) {
    assert.ok(fs.statSync(`public${file}`).size < 250 * 1024, `${file} is over 250 KB`);
    assert.ok(fs.statSync(`public${file}`).size < fs.statSync(`public${src}`).size, `${file} is not smaller than the original`);
  }
  // Both gallery layouts on a project page: with a story and without.
  assert.equal(fs.readFileSync('src/components/pages/ProjectDetailView.tsx', 'utf8').match(/<PhoneRender src=\{image\}>/g)?.length, 2);
});

test('a picture with a phone version is not also preloaded in full', () => {
  const users = execFileSync('git', ['grep', '-l', '<PhoneCrop', '--', 'src/components'], { encoding: 'utf8' }).trim().split('\n');
  assert.ok(users.length >= 6);
  for (const file of users) {
    for (const [block] of fs.readFileSync(file, 'utf8').matchAll(/<PhoneCrop[\s\S]*?<\/PhoneCrop>/g)) {
      assert.match(block, /loading="eager"/, file);
      assert.doesNotMatch(block, /\bpriority\b|\bpreload\b/, file);
    }
  }
});
