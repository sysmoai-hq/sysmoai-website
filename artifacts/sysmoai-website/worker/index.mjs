/**
 * Worker for sysmoai.com. Static files are still served directly; this script
 * answers POST /api/enquiry, which emails a contact-form message to the studio.
 *
 * Needs a set-up step in Cloudflare before the first deploy: docs/ENQUIRY-DELIVERY.md.
 * Until then send() fails, the form gets a 502 and falls back to email or WhatsApp.
 */
export const TO = 'hello@sysmoai.com';
export const FROM = { email: 'website@sysmoai.com', name: 'SYSmoAI website' };
const ALLOWED_ORIGINS = new Set(['https://sysmoai.com', 'https://www.sysmoai.com']);
const MAX_BYTES = 12_000;

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
    },
  });

/** One line of plain text: no line breaks or control characters, so it cannot add mail headers. */
const line = (value, max) =>
  typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ').trim().slice(0, max) : '';

export function validate(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return { error: 'invalid' };
  const name = line(data.name, 100);
  const email = line(data.email, 254);
  const company = line(data.company, 150);
  const service = line(data.service, 100);
  const message = typeof data.message === 'string' ? data.message.trim() : '';
  if (name.length < 2) return { error: 'name' };
  if (!/^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[^\s@<>(),;:"\\[\]]{2,}$/.test(email)) return { error: 'email' };
  if (message.length < 20 || message.length > 5000) return { error: 'message' };
  return { enquiry: { name, email, company, service, message } };
}

export function toEmail(e) {
  return {
    to: TO,
    from: FROM,
    replyTo: e.email,
    subject: `Website enquiry: ${e.service || 'not sure yet'} (${e.name})`,
    text: [
      `Name: ${e.name}`,
      `Email: ${e.email}`,
      `Company: ${e.company || '-'}`,
      `Interest: ${e.service || '-'}`,
      '',
      e.message,
      '',
      'Sent from the contact form on sysmoai.com. The sender typed this address; it is not verified.',
    ].join('\n'),
  };
}

export async function handleEnquiry(request, env) {
  if (request.method !== 'POST') return json(405, { ok: false, error: 'method' });
  if (!ALLOWED_ORIGINS.has(request.headers.get('origin') ?? '')) return json(403, { ok: false, error: 'origin' });
  if (!(request.headers.get('content-type') ?? '').startsWith('application/json')) return json(415, { ok: false, error: 'type' });
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BYTES) return json(413, { ok: false, error: 'size' });

  if (env.ENQUIRY_LIMIT) {
    const { success } = await env.ENQUIRY_LIMIT.limit({ key: request.headers.get('cf-connecting-ip') ?? 'unknown' });
    if (!success) return json(429, { ok: false, error: 'limit' });
  }

  let data;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BYTES) return json(413, { ok: false, error: 'size' });
    data = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: 'invalid' });
  }

  // Hidden field that people never see. A bot that fills it gets a normal answer and nothing is sent.
  if (typeof data?.website === 'string' && data.website.trim() !== '') return json(200, { ok: true });

  const { enquiry, error } = validate(data);
  if (error) return json(400, { ok: false, error });

  try {
    await env.EMAIL.send(toEmail(enquiry));
  } catch (err) {
    // The code only: the message may hold what the visitor wrote.
    console.error('enquiry email failed', err?.code ?? err?.name ?? 'unknown');
    return json(502, { ok: false, error: 'delivery' });
  }
  return json(200, { ok: true });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/enquiry') return handleEnquiry(request, env);
    // Everything else, 404 page and redirects included, stays with the static files.
    return env.ASSETS.fetch(request);
  },
};
