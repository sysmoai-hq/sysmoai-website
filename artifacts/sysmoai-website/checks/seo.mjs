// Throwaway check of the built site. Never merge.
import fs from 'node:fs'; import path from 'node:path';
const D='dist/public'; const files=[]; (function walk(p){for(const e of fs.readdirSync(p,{withFileTypes:true})){const q=path.join(p,e.name); e.isDirectory()?walk(q):files.push(q)}})(D);
const dec=s=>s.replace(/&amp;/g,'&').replace(/&#x27;|&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&nbsp;/g,' ');
let fail=0; const bad=(...a)=>{fail++;console.log('FAIL',...a)};
const red=new Set(fs.readFileSync(D+'/_redirects','utf8').split('\n').filter(l=>l.trim()&&!l.startsWith('#')).map(l=>l.trim().split(/\s+/)[0]));
let n=0; const T={},DS={},from={};
for(const f of files.filter(f=>f.endsWith('.html')&&!f.endsWith('404.html'))){ const s=fs.readFileSync(f,'utf8'); const u=f.replace(D,'').replace('/index.html','')||'/';
 const t=dec(s.match(/<title>(.*?)<\/title>/)?.[1]??''), d=dec(s.match(/name="description" content="([^"]*)"/)?.[1]??''), c=s.match(/canonical" href="([^"]*)"/)?.[1];
 if(!t||t.length>60)bad('title',u,t.length); if(!d||d.length>160)bad('desc',u,d.length); if(T[t])bad('dup title',u,T[t]); if(DS[d])bad('dup desc',u,DS[d]); T[t]=u;DS[d]=u;
 if(c.replace(/\/$/,'')!==('https://sysmoai.com'+(u==='/'?'':u)))bad('canonical',u,c);
 if((s.match(/<h1[\s>]/g)||[]).length!==1)bad('h1 count',u,(s.match(/<h1[\s>]/g)||[]).length);
 for(const m of s.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)){try{JSON.parse(m[1])}catch{bad('ld+json',u)}}
 for(const m of s.matchAll(/(?:href|src)="(\/[^"\/][^"]*|\/)"/g)){n++;const h=dec(m[1]).split(/[?#]/)[0];(from[h]??=new Set()).add(u);
  if(!(fs.existsSync(D+h)&&fs.statSync(D+h).isFile()||fs.existsSync(path.join(D,h,'index.html')))){bad(red.has(h)?'link to redirect':'broken link',h,'on',u)}}}
console.log('pages',Object.keys(T).length,'links',n,'sitemap',(fs.readFileSync(D+'/sitemap.xml','utf8').match(/<loc>/g)||[]).length);
for(const w of [/ai premium shop/i,/private limited/i,/500\+ projects/i,/results guaranteed/i]) for(const f of files.filter(f=>/\.(html|js|txt|xml)$/.test(f))) if(w.test(fs.readFileSync(f,'utf8')))console.log('WORD',w,f.replace(D,''));
const css=files.filter(f=>f.endsWith('.css')).map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\\([0-9a-f]{1,6}) ?/gi,(_,h)=>String.fromCodePoint(parseInt(h,16))).replace(/\\/g,'');
for(const p of ['/services/executive-ai-training','/services/build-sprint','/pricing','/blog/corporate-ai-training-cost-bangladesh']){ if(!fs.existsSync(D+p+'/index.html')){console.log('no page',p);continue}
 const s=fs.readFileSync(D+p+'/index.html','utf8'); console.log('\n####',p,'| linked from',from[p]?.size??0,'pages | in sitemap',fs.readFileSync(D+'/sitemap.xml','utf8').includes('https://sysmoai.com'+p+'<')); console.log(dec(s.match(/<title>(.*?)<\/title>/)[1]),'|',dec(s.match(/name="description" content="([^"]*)"/)[1]));
 for(const m of s.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)){const j=JSON.parse(m[1]);console.log(j['@type'],j.offers?JSON.stringify(j.offers):'',j.mainEntity?.length??'')}
 const cl=new Set([...s.matchAll(/class="([^"]*)"/g)].flatMap(m=>dec(m[1]).split(/\s+/)).filter(Boolean)); console.log('classes without css:',[...cl].filter(c=>!css.includes('.'+c)).join(' ')||'none');
 const main=s.match(/<main[\s\S]*<\/main>/)?.[0]??''; console.log(dec(main.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<\/(p|h1|h2|h3|li|dt|dd|td|th|tr|summary|a|div)>/g,'\n').replace(/<[^>]+>/g,'')).split('\n').map(x=>x.trim()).filter(Boolean).join('\n')) }
console.log('\nRESULT',fail?fail+' problems':'all checks pass'); process.exit(fail?1:0);
