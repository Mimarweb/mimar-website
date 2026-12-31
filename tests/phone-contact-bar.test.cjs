// SEO_MIGRATION.md point 82: the WhatsApp and quote bar at the bottom of phone screens.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { load } = require('./load.cjs');

const bar = fs.readFileSync('src/components/contact-fab/PhoneContactBar.tsx', 'utf8');
const fab = fs.readFileSync('src/components/contact-fab/FloatingContact.tsx', 'utf8');

test('the bar has its words in English and Arabic', () => {
  const en = load('src/i18n/dictionaries/en.ts').default.contactFab;
  const ar = load('src/i18n/dictionaries/ar.ts').default.contactFab;
  for (const key of ['barLabel', 'barWhatsapp', 'barQuote']) {
    assert.ok(en[key], key);
    assert.match(ar[key], /[\u0600-\u06FF]/, key);
  }
});

test('the bar shows on client pages and not on booking and careers pages', () => {
  const { hasPhoneBar } = load('src/components/contact-fab/PhoneContactBar.tsx');
  for (const path of ['/', '/ar/', '/contact/', '/services/3d-visualization/', '/ar/3d-visualization-services-uae/', '/blog/']) assert.equal(hasPhoneBar(path), true, path);
  for (const path of ['/booking/', '/ar/booking/', '/careers/', '/careers/apply/', '/ar/careers/', '/my-bookings/', '/visualization-proposal/']) assert.equal(hasPhoneBar(path), false, path);
});

test('the bar is for phones, waits for the first screen to pass and is counted in Analytics', () => {
  assert.match(bar, /md:hidden/);
  assert.match(bar, /inert=\{!shown\}/);
  assert.match(bar, /data-quote="phone-bar"/);
  // No CTA in the home page hero (owner rule), and the other heroes have their own quote button.
  assert.match(fab, /const barShown = barOnPage && pastHero/);
  // The Tag Manager trigger matches contact_fab_*.
  assert.match(fab, /trackEvent\("contact_fab_whatsapp", \{ lang, place: "phone-bar" \}\)/);
});
