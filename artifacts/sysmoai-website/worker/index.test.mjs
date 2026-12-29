import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker, { TO, toEmail, validate } from './index.mjs';

const good = { name: 'Test Person', email: 'person@example.com', company: 'Example', service: 'Build Sprint', message: 'We copy orders into a sheet by hand every day.' };
const post = (body, headers = {}) =>
  new Request('https://sysmoai.com/api/enquiry', {
    method: 'POST',
    headers: { origin: 'https://sysmoai.com', 'content-type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
const makeEnv = (over = {}) => {
  const sent = [];
  return { sent, EMAIL: { send: async (m) => { sent.push(m); return { messageId: 'x' }; } }, ASSETS: { fetch: async () => new Response('asset', { status: 404 }) }, ...over };
};

test('a good enquiry is emailed to the studio with the visitor as reply-to', async () => {
  const env = makeEnv();
  const res = await worker.fetch(post(good), env);
  assert.equal(res.status, 200);
  assert.equal(env.sent.length, 1);
  assert.equal(env.sent[0].to, TO);
  assert.equal(env.sent[0].replyTo, good.email);
  assert.match(env.sent[0].text, /We copy orders/);
});

test('the visitor cannot choose the recipient', async () => {
  const env = makeEnv();
  await worker.fetch(post({ ...good, to: 'other@example.com', bcc: 'other@example.com' }), env);
  assert.equal(env.sent[0].to, TO);
  assert.equal(env.sent[0].bcc, undefined);
});

test('line breaks cannot add mail headers', () => {
  const { enquiry } = validate({ ...good, name: 'A B\r\nBcc: x@example.com' });
  assert.doesNotMatch(toEmail(enquiry).subject, /[\r\n]/);
  assert.equal(validate({ ...good, email: 'a@example.com\r\nBcc: x@example.com' }).error, 'email');
});

test('bad input is refused and nothing is sent', async () => {
  for (const [body, status] of [[{ ...good, email: 'no' }, 400], [{ ...good, message: 'short' }, 400], [{ ...good, name: '' }, 400], ['{', 400], ['null', 400], ['[]', 400], [{ ...good, message: 'x'.repeat(20000) }, 413]]) {
    const env = makeEnv();
    assert.equal((await worker.fetch(post(body), env)).status, status);
    assert.equal(env.sent.length, 0);
  }
});

test('another site, another method or another type is refused', async () => {
  const env = makeEnv();
  assert.equal((await worker.fetch(post(good, { origin: 'https://evil.example' }), env)).status, 403);
  assert.equal((await worker.fetch(post(good, { 'content-type': 'text/plain' }), env)).status, 415);
  assert.equal((await worker.fetch(new Request('https://sysmoai.com/api/enquiry'), env)).status, 405);
  assert.equal(env.sent.length, 0);
});

test('a filled hidden field looks accepted but sends nothing', async () => {
  const env = makeEnv();
  assert.equal((await worker.fetch(post({ ...good, website: 'spam' }), env)).status, 200);
  assert.equal(env.sent.length, 0);
});

test('a delivery failure is reported, never shown as sent', async () => {
  const env = makeEnv({ EMAIL: { send: async () => { throw Object.assign(new Error('x'), { code: 'E_SENDER_DOMAIN_NOT_AVAILABLE' }); } } });
  const res = await worker.fetch(post(good), env);
  assert.equal(res.status, 502);
  assert.equal((await res.json()).ok, false);
});

test('the rate limit is used when it is configured', async () => {
  const env = makeEnv({ ENQUIRY_LIMIT: { limit: async () => ({ success: false }) } });
  assert.equal((await worker.fetch(post(good), env)).status, 429);
  assert.equal(env.sent.length, 0);
});

test('every other path goes to the static files', async () => {
  const res = await worker.fetch(new Request('https://sysmoai.com/nothing'), makeEnv());
  assert.equal(await res.text(), 'asset');
});
