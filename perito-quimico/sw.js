// Guarda o aplicativo para uso sem internet. Não toca no progresso do aluno.
const V='peritocont-a1aa01c126',PV='peritocont-pdf-a1aa01c126',A=["./", "app.js", "barlow-400.woff2", "barlow-500.woff2", "barlow-600.woff2", "barlow-700.woff2", "barlowsc-600.woff2", "barlowsc-700.woff2", "dados.json", "estilo.css", "icone-180.png", "icone-192.png", "icone-512.png", "manifest.webmanifest"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil((async()=>{const k=await caches.keys();await Promise.all(k.filter(x=>x.startsWith('peritocont-')&&x!==V&&x!==PV).map(x=>caches.delete(x)));await clients.claim()})()));
addEventListener('message',e=>{const l=e.data&&e.data.pdf;if(!l)return;e.waitUntil((async()=>{try{const c=await caches.open(PV);let n=0;for(const u of l){if(!await c.match(u))await c.add(u);e.source.postMessage({pdf:++n,t:l.length})}}catch(x){e.source.postMessage({erro:1})}})())});
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
if(r.mode==='navigate'&&!r.url.split('?')[0].endsWith('.pdf')){e.respondWith(caches.open(V).then(c=>c.match('./')).then(x=>x||fetch(r)));return}
e.respondWith((async()=>(await (await caches.open(V)).match(r))||(await (await caches.open(PV)).match(r))||fetch(r))())});
