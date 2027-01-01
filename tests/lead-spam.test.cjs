// The AI spam filter for leads (src/lib/ai/lead-spam.ts) and what its verdict may do (src/lib/leads.ts).
// Gemini and Firestore are faked.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const FieldValue = { delete: () => undefined, arrayUnion: (...items) => ({ __union: items }) };

function setup({ reply = '{"verdict":"spam","reason":"Sells SEO."}', allowed = true } = {}) {
  process.env.GEMINI_API_KEY = 'test';
  delete process.env.LEAD_SPAM_CHECK;
  const docs = new Map();
  const calls = [];
  const snapshot = id => ({ id, exists: docs.has(id), data: () => structuredClone(docs.get(id)) });
  const collection = {
    add: async data => { const id = `lead${docs.size + 1}`; docs.set(id, structuredClone(data)); return { id }; },
    select: () => ({ get: async () => ({ docs: [...docs.keys()].map(snapshot) }) }),
    doc: id => ({
      get: async () => snapshot(id),
      update: async patch => {
        for (const [key, value] of Object.entries(patch)) docs.get(id)[key] = value?.__union ? [...docs.get(id)[key], ...value.__union] : value;
      },
    }),
  };
  const firestore = {
    '@/lib/firebase/admin': { adminDb: () => ({ collection: () => collection }), isFirebaseConfigured: true },
    'firebase-admin/firestore': { FieldValue },
  };
  const leads = load('src/lib/leads.ts', firestore);
  const spam = load('src/lib/ai/lead-spam.ts', {
    '@/lib/leads': leads,
    '@/lib/rate-limit': { checkRateLimit: async () => ({ allowed }) },
    '@google/genai': { GoogleGenAI: class { models = { generateContent: async request => { calls.push(request); if (reply instanceof Error) throw reply; return { text: reply }; } }; } },
  });
  return { leads, spam, docs, calls };
}

const person = { firstName: 'Sara', lastName: 'Khan', email: 'sara@example.com', phone: '+923001234567', message: 'We sell SEO.' };

test('clear spam moves to dummy / spam with the reason on its timeline', async () => {
  const { leads, spam, docs, calls } = setup();
  const id = await leads.createLead(person);
  assert.equal(await spam.filterLead(id, person), 'moved');
  const lead = docs.get(id);
  assert.equal(lead.status, 'junk');
  assert.equal(lead.spamCheck.verdict, 'spam');
  assert.match(lead.activities.at(-1).text, /Sells SEO\./);
  assert.ok(!calls[0].contents.includes('3001234567'), 'the phone number is not sent to the AI');
});

test('a doubtful lead stays in new with a label; a genuine one is untouched', async () => {
  const { isPossibleSpam } = load('src/lib/lead-constants.ts');
  for (const [verdict, outcome, label] of [['unsure', 'flagged', true], ['genuine', 'clear', false]]) {
    const { leads, spam, docs } = setup({ reply: JSON.stringify({ verdict, reason: 'Because.' }) });
    const id = await leads.createLead(person);
    assert.equal(await spam.filterLead(id, person), outcome);
    assert.equal(docs.get(id).status, 'new');
    assert.equal(docs.get(id).activities.length, 1);
    assert.equal(isPossibleSpam(docs.get(id)), label);
  }
});

test('a lead staff have worked on is never moved', async () => {
  const touches = [
    (leads, id) => leads.updateLead(id, { assignee: 'a@mim.archi' }, 'a@mim.archi'),
    (leads, id) => leads.updateLead(id, { status: 'qualified' }, 'a@mim.archi'),
    (leads, id) => leads.addActivity(id, { type: 'note', text: 'Real client' }, 'a@mim.archi'),
  ];
  for (const touch of touches) {
    const { leads, spam, docs } = setup();
    const id = await leads.createLead(person);
    await touch(leads, id);
    const before = docs.get(id).status;
    assert.equal(await spam.filterLead(id, person), 'flagged');
    assert.equal(docs.get(id).status, before);
  }
});

test('taking a lead out of spam overrules the AI for good', async () => {
  const { leads, spam, docs, calls } = setup();
  const id = await leads.createLead(person);
  await spam.filterLead(id, person);
  await leads.updateLead(id, { status: 'new' }, 'a@mim.archi');
  assert.equal(docs.get(id).spamCheck.verdict, 'genuine');
  await spam.filterUncheckedLeads();
  assert.equal(docs.get(id).status, 'new');
  assert.equal(calls.length, 1);
});

test('when the AI fails, is over its limit, off or unreadable, the lead stays new and unchecked', async () => {
  for (const options of [{ reply: new Error('down') }, { reply: 'not json' }, { reply: '{"verdict":"maybe","reason":"x"}' }, { allowed: false }, { off: true }]) {
    const { leads, spam, docs } = setup(options);
    if (options.off) process.env.LEAD_SPAM_CHECK = 'false';
    const id = await leads.createLead(person);
    assert.equal(await spam.filterLead(id, person), 'failed');
    assert.equal(docs.get(id).status, 'new');
    assert.equal(docs.get(id).spamCheck, undefined);
  }
  delete process.env.LEAD_SPAM_CHECK;
});

test('the admin button checks only unread website leads in new, 25 at a time', async () => {
  const { leads, spam, calls } = setup();
  await leads.createLead({ ...person, origin: 'manual', by: 'a@mim.archi' });
  for (let i = 0; i < 30; i++) await leads.createLead(person);
  assert.equal((await spam.filterUncheckedLeads()).moved, 25);
  assert.equal((await spam.filterUncheckedLeads()).moved, 5);
  assert.equal(calls.length, 30);
});
