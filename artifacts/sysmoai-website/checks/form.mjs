// Throwaway check. Runs the real app in a simulated page (jsdom). Sends nothing.
import { createRequire } from 'node:module';
const { JSDOM, VirtualConsole } = createRequire('/tmp/jt/')('jsdom');
const nav = []; const vc = new VirtualConsole();
vc.on('jsdomError', (e) => nav.push(String(e.message).slice(0, 120))); vc.on('error', (...a) => console.log('PAGE ERROR', String(a[0]).slice(0, 300)));
const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: 'https://sysmoai.com' + (process.argv[2] ?? '/services/build-sprint'), pretendToBeVisual: true, virtualConsole: vc });
const w = dom.window;
w.scrollTo = () => {}; w.matchMedia = (q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
class Obs { observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } }
w.IntersectionObserver = Obs; w.ResizeObserver = Obs;
let opened = []; w.open = (u) => { opened.push(u); return null; };
let clip = null; let clipFails = false;
Object.defineProperty(w.navigator, 'clipboard', { value: { writeText: async (t) => { if (clipFails) throw new Error('no'); clip = t; } } });
let fetches = []; const f = async (u) => { fetches.push(String(u)); throw new Error('blocked by check'); };
for (const k of Object.getOwnPropertyNames(w)) if (!(k in globalThis)) try { globalThis[k] = w[k]; } catch {}
for (const k of ['window', 'document', 'navigator', 'location', 'history', 'Event', 'CustomEvent', 'IntersectionObserver', 'ResizeObserver', 'open', 'addEventListener', 'removeEventListener', 'dispatchEvent']) Object.defineProperty(globalThis, k, { value: k === 'window' ? w : typeof w[k] === 'function' && /Listener|dispatch|open/.test(k) ? w[k].bind(w) : w[k], configurable: true, writable: true });
globalThis.fetch = f; w.fetch = f;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const { mount } = await import(process.env.BUNDLE);
mount(w.document.getElementById('root')); await wait(1500);
const d = w.document; let bad = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
const btn = (t) => [...d.querySelectorAll('button,a')].find((b) => b.textContent.trim() === t);
const set = (el, v) => { const p = Object.getPrototypeOf(el); Object.getOwnPropertyDescriptor(p, 'value').set.call(el, v); el.dispatchEvent(new w.Event('input', { bubbles: true })); el.dispatchEvent(new w.Event('change', { bubbles: true })); };
const status = () => d.querySelector('[role=status].space-y-4')?.textContent ?? '';
for (const [slug, name] of [['build-sprint', 'Build Sprint'], ['executive-ai-training', 'Executive & Team AI Training']]) {
  w.history.pushState({}, '', '/services/' + slug); w.dispatchEvent(new w.PopStateEvent('popstate')); await wait(600);
  ok(/What to send us/.test(d.body.textContent), slug + ': "What to send us" block shows');
  for (const label of ['Discuss this engagement', 'Send an enquiry']) {
    w.history.pushState({}, '', '/services/' + slug); w.dispatchEvent(new w.PopStateEvent('popstate')); await wait(500);
    btn(label)?.dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true })); await wait(600);
    ok(w.location.pathname + w.location.search === '/contact?service=' + slug, slug + ': "' + label + '" goes to ' + w.location.pathname + w.location.search);
    ok(d.querySelector('select[name=service]')?.value === name, slug + ': service already chosen: ' + d.querySelector('select[name=service]')?.value);
  }
}
ok(status() === '', 'no status before a click');
btn('Continue by email').click(); await wait(300);
ok(status() === '' && /Please enter your name/.test(d.body.textContent) && /at least 20 characters/.test(d.body.textContent), 'empty form: two errors, no status');
set(d.querySelector('input[name=name]'), 'Check Person'); set(d.querySelector('input[name=company]'), 'Check Co'); set(d.querySelector('textarea[name=message]'), 'This is a check message, longer than twenty characters.');
await wait(100); nav.length = 0; btn('Continue by email').click(); await wait(400);
ok(/your message is not sent yet/.test(status()) && /Your email app should now be open/.test(status()), 'email: "' + status().slice(0, 150) + '"');
ok(nav.some((n) => /navigation/.test(n)), 'email: tries to open the email app');
const ta = d.querySelector('textarea[readonly]');
ok(/Name: Check Person\nCompany: Check Co\nInterest: Executive & Team AI Training\n\nThis is a check/.test(ta?.value ?? ''), 'prepared text: ' + JSON.stringify(ta?.value));
btn('Copy message').click(); await wait(200); ok(clip === ta.value && /Copied\./.test(status()), 'copy works and says Copied.');
clipFails = true; btn('Copy message').click(); await wait(200); ok(/Could not copy/.test(status()), 'copy failure is told');
btn('Continue on WhatsApp').click(); await wait(400);
ok(/WhatsApp should now be open in a new tab/.test(status()) && !/Copied|Could not copy/.test(status()), 'WhatsApp: "' + status().slice(0, 130) + '"');
ok(opened.length === 1 && opened[0].startsWith('https://wa.me/'), 'WhatsApp link opened once, text carried: ' + /Check%20Person/.test(opened[0] ?? ''));
w.history.pushState({}, '', '/contact?service=nonsense'); w.dispatchEvent(new w.PopStateEvent('popstate')); await wait(300);
console.log('info  network calls made by the page:', fetches.length, fetches.slice(0, 3));
console.log(bad ? bad + ' FAILED' : 'ALL FORM CHECKS PASS'); process.exit(bad ? 1 : 0);
