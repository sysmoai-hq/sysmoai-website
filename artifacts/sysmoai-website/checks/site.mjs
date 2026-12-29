// Throwaway check of the built site: leftovers, links, classes, page text.
import fs from 'node:fs'; import path from 'node:path';
const D = 'dist/public'; const files = []; (function walk(p) { for (const e of fs.readdirSync(p, { withFileTypes: true })) { const q = path.join(p, e.name); e.isDirectory() ? walk(q) : files.push(q); } })(D);
const text = files.filter((f) => /\.(html|js|css|json|txt|xml|webmanifest)$|_redirects$|_headers$/.test(f));
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
console.log('== files', files.length, 'searched', text.length);
const pats = { 'old package prices': /3,750|0-25,000/g, 'AI Quick Win': /quick[\s-]*win/gi, 'AI Sprint': /\bai[\s-]*sprint/gi, 'AI Retainer': /retainer/gi, 'Sprint package': /sprint package/gi, 'Free AI Audit': /free[\s-]*ai[\s-]*audit/gi, 'money back / full refund': /money[\s-]*back|full(y)? refund|100% refund|refund(ed)? in full/gi, 'free rebuild': /re-?build[^.]{0,40}free|free[^.]{0,30}re-?build|no extra cost/gi, 'guarantee': /guarantee/gi, '100% advance': /100% (upfront|advance)|50% (upfront|advance)/gi };
for (const [k, re] of Object.entries(pats)) { console.log('\n== ' + k); for (const f of text) { const s = fs.readFileSync(f, 'utf8'); const m = [...s.matchAll(re)]; if (m.length) console.log(' ', f.replace(D, ''), m.length, '|', m.slice(0, 3).map((x) => dec(s.slice(Math.max(0, x.index - 50), x.index + 70)).replace(/\s+/g, ' ')).join(' || ')); } }
const red = fs.readFileSync(D + '/_redirects', 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#')).map((l) => l.trim().split(/\s+/)[0]);
console.log('\n== broken internal links'); let n = 0, b = 0; const from = {};
for (const f of files.filter((f) => f.endsWith('.html'))) { const s = fs.readFileSync(f, 'utf8'); for (const m of s.matchAll(/(?:href|src)="(\/[^"\/][^"]*|\/)"/g)) { n++; const u = dec(m[1]).split(/[?#]/)[0]; const hit = fs.existsSync(D + u) && fs.statSync(D + u).isFile() || fs.existsSync(path.join(D, u, 'index.html')) || fs.existsSync(D + u + '.html'); if (!hit) { b++; console.log('  MISSING', u, 'on', f.replace(D, ''), red.includes(u) ? '(redirect)' : ''); } (from[u] ??= new Set()).add(f.replace(D, '').replace('/index.html', '') || '/'); } }
console.log('  links', n, 'broken', b);
for (const f of text) for (const m of fs.readFileSync(f,'utf8').matchAll(/(BDT|৳) ?(24,999|35,000)/g)) console.log('PRICE', f.replace(D,''), m[0]);
const pages = ['faq', 'refund-policy', 'terms-of-service', 'services/build-sprint', 'services/executive-ai-training', 'contact', 'pricing'];
for (const p of pages) console.log('  linked from', '/' + p, from['/' + p]?.size ?? 0, 'pages');
const css = files.filter((f) => f.endsWith('.css')).map((f) => fs.readFileSync(f, 'utf8')).join('\n'); const cssU = css.replace(/\\([0-9a-f]{1,6}) ?/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/\\/g, '');
for (const p of pages) { const s = fs.readFileSync(`${D}/${p}/index.html`, 'utf8'); const cl = new Set([...s.matchAll(/class="([^"]*)"/g)].flatMap((m) => dec(m[1]).split(/\s+/)).filter(Boolean));
  console.log('\n######## /' + p); console.log('title:', s.match(/<title>(.*?)<\/title>/)?.[1], '| desc:', s.match(/name="description" content="([^"]*)"/)?.[1], '| canonical:', s.match(/canonical" href="([^"]*)"/)?.[1], '| lang:', s.match(/<html[^>]*lang="([^"]*)"/)?.[1], '| h1:', (s.match(/<h1/g) || []).length);
  for (const m of s.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); console.log('ld+json ok:', m[1].slice(0, 1800)); } catch (e) { console.log('LD+JSON BROKEN'); } }
  console.log('classes without css:', [...cl].filter((c) => !cssU.includes('.' + c)).join(' ') || 'none');
  const main = s.match(/<main[\s\S]*<\/main>/)?.[0] ?? ''; console.log(dec(main.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<\/(p|h1|h2|h3|li|dt|dd|td|th|tr|summary|a|label|button|option)>/g, '\n').replace(/<[^>]+>/g, '')).split('\n').map((x) => x.trim()).filter(Boolean).join('\n')); }
const S = JSON.parse(JSON.stringify(cssU.match(/\.(space-y-4|bg-blue-50|sm\\?:grid-cols-2)[^}]*}/g)?.slice(0, 5) ?? [])); console.log('\ncss sample', S);
for (const c of ['bg-blue-50', 'space-y-4', 'rounded-lg', 'gap-4', 'underline', 'text-[15px]', 'hover:border-ink/40', 'border-ink/15', 'mt-8', 'max-w-md']) console.log('css has', c, cssU.includes('.' + c));
