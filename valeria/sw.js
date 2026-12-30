// Guarda o aplicativo para uso sem internet. Não toca no progresso da aluna (salvo no próprio aparelho).
const V='valeria-v1',A=['./','app.js?v=1','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png','icone-m512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('valeria-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(k=>k.put('./',c));return x}).catch(()=>caches.open(V).then(c=>c.match('./'))));return}
 e.respondWith(caches.open(V).then(c=>c.match(r)).then(x=>x||fetch(r)))});
