const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// 16 Dec 2026: an AI source list showed "Get a quote · Mimar Studios logo · E/ع. Menu." as the
// description of our pages. The header bar is kept out of snippets with data-nosnippet, which
// only works on div, span and section elements.

const header = fs.readFileSync(path.join(__dirname, '..', 'src/components/layout/Header.tsx'), 'utf8');

test('the header bar is excluded from search snippets', () => {
  assert.match(header, /<div data-nosnippet className="container-page relative flex h-14/);
});
