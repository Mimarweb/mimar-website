const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./load.cjs');

// GEO audit, 15 Dec 2026: llms.txt was 69 KB because it listed the 45 migrated articles in both
// languages. /llms.txt is now the short version, /llms-full.txt the complete one, and robots.txt
// names the extra AI crawlers with the same access as the others.

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('/llms.txt and /llms-full.txt are two routes over one builder', () => {
  assert.match(read('src/app/llms.txt/route.ts'), /buildLlmsTxt\(false\)/);
  assert.match(read('src/app/llms-full.txt/route.ts'), /buildLlmsTxt\(true\)/);
});

test('the short llms.txt points to the full file and keeps the migrated articles and Arabic lists out', () => {
  const src = read('src/lib/llms-txt.ts');
  assert.match(src, /listedArticles = full \? articles : articles\.filter\(\(page\) => !page\.legacy\)\.slice\(0, SHORT_ARTICLE_COUNT\)/);
  assert.match(src, /siteUrl\("\/llms-full\.txt"\)/);
  // The Arabic projects, articles and FAQs are only in the full file.
  assert.match(src, /\.\.\.\(full\s*\?\s*\[\s*\.\.\.localizeProjects/);
  // Everything the older tests look for is still in both.
  for (const heading of ['## Contact', '## Business Profile locations', '## Services', '## Regional pages', '## Selected projects', '## Frequently asked questions']) {
    assert.ok(src.includes(`"${heading}"`), `${heading} missing`);
  }
});

test('robots.txt names every AI crawler with the same blocked list as "*"', () => {
  const { default: robots } = load('src/app/robots.ts');
  const rules = robots().rules;
  const star = rules.find((r) => r.userAgent === '*');
  for (const bot of ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Google-Extended', 'CCBot', 'Applebot-Extended', 'Meta-ExternalAgent', 'Amazonbot']) {
    const rule = rules.find((r) => r.userAgent === bot);
    assert.ok(rule, `${bot} has no group`);
    assert.equal(rule.allow, '/');
    assert.deepEqual(rule.disallow, star.disallow, `${bot} must repeat the "*" blocked list`);
  }
  assert.ok(star.disallow.includes('/admin'));
});
