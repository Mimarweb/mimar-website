// The guided website chat: every service has its questions in both languages, the summary fills in the
// quote form, and /api/assistant only passes on answers the chat can use.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const flow = load('src/lib/chat-flow.ts');
const { services } = load('src/lib/site-config.ts');

test('all 21 services have two questions, and a title the quote form accepts', () => {
  const titles = services.map(s => s.title);
  assert.equal(flow.chatServices.length, 21);
  assert.equal(new Set(flow.chatServices.map(s => s.id)).size, 21);
  for (const service of flow.chatServices) {
    assert.ok(titles.includes(service.quote), service.id);
    assert.equal(service.questions.length, 2, service.id);
    for (const q of service.questions) assert.ok(q.options.length >= 2, service.id);
  }
  // Every service the quote form lists can be reached from the chat.
  assert.equal(titles.filter(t => !flow.chatServices.some(s => s.quote === t)).length, 0);
  for (const group of flow.chatGroupIds) assert.ok(flow.servicesInGroup(group).length >= 3);
});

test('every text has an Arabic version', () => {
  const walk = value => {
    if (Array.isArray(value) && value.length === 2 && value.every(v => typeof v === 'string')) {
      assert.match(value[1], /[\u0600-\u06FF]/, value[0]);
      assert.doesNotMatch(value[1], /ميمار/);
    } else if (value && typeof value === 'object') Object.values(value).forEach(walk);
  };
  [flow.chatGroups, flow.chatServices, flow.helpHave, flow.helpWant, flow.chatUi, flow.chatCountries].forEach(walk);
});

test('the summary names the exact service and ticks the matching one in the quote form', () => {
  let brief = flow.pickService(flow.emptyBrief, 'stationery');
  brief = flow.addAnswer(brief, 'stationery', { label: 'Logo', value: 'Not yet' });
  brief = flow.pickService(brief, 'cinematics');
  assert.equal(flow.briefText(brief, 'en'), 'Service: Stationery\nLogo: Not yet\nService: Cinematics & animation');
  assert.deepEqual([...flow.briefQuoteServices(brief)], ['Branding', 'Cinematics']);
  assert.equal(flow.briefText(flow.emptyBrief, 'en'), '');
});

test('drawings are not asked about twice after "Not sure"', () => {
  const service = flow.findChatService('building-design');
  assert.equal(flow.nextQuestion(service, 1, flow.emptyBrief), 1);
  assert.equal(flow.nextQuestion(service, 1, { notes: [{ label: 'a', value: 'b' }], picks: [] }), null);
});

function assistant(text) {
  process.env.GEMINI_API_KEY = 'test';
  const calls = [];
  const route = load('src/app/api/assistant/route.ts', {
    'next/server': { NextResponse: { json: (body, init = {}) => ({ status: init.status ?? 200, body }) } },
    '@google/genai': { GoogleGenAI: class { models = { generateContent: async args => { calls.push(args); return { text }; } }; } },
    '@/lib/rate-limit': { checkRateLimit: async () => ({ allowed: true }) },
  });
  const headers = new Headers({ origin: 'https://mim.archi', host: 'mim.archi' });
  const post = messages => route.POST({ headers, json: async () => ({ lang: 'en', messages }) });
  return { calls, post };
}
const hello = [{ role: 'user', text: 'I have a plot and want a house' }];

test('the agent answer keeps known services only and drops malformed extras', async () => {
  const { post, calls } = assistant(JSON.stringify({ reply: 'Architectural design fits.', options: ['Yes', 'Yes', ' No '], services: ['building-design', 'made-up'], summary: 5, done: 'x' }));
  const res = await post(hello);
  assert.equal(res.status, 200);
  assert.deepEqual(JSON.parse(JSON.stringify(res.body)), { reply: 'Architectural design fits.', options: ['Yes', 'No'], services: ['building-design'], summary: '', done: false, contact: false });
  for (const service of flow.chatServices) assert.ok(calls[0].config.systemInstruction.includes(`- ${service.id}: `));
});

test('an unreadable answer is an error, and a conversation over 40 turns is refused', async () => {
  assert.equal((await assistant('not json').post(hello)).status, 502);
  assert.equal((await assistant('{}').post(Array(41).fill(hello[0]))).status, 422);
});
