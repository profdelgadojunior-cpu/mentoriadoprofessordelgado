// Guarda o aplicativo e os áudios para uso sem internet. Não toca no progresso do aluno.
const V='leisus-b7c48edd35',AU='leisus-audio-bd419d49',A=["./", "nunito.woff2", "literata.woff2", "manifest.webmanifest", "icone-180.png", "icone-192.png", "icone-512.png", "icone-m512.png"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('leisus-')&&x!==V&&x!==AU).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// áudio guardado: responde também a pedidos parciais, exigidos pelo iPhone
async function audio(r){const c=await caches.open(AU),x=await c.match(r.url);if(!x)return fetch(r);const g=/bytes=(\d*)-(\d*)/.exec(r.headers.get('range')||'');if(!g)return x;
 const b=await x.blob(),n=b.size,i=g[1]?+g[1]:Math.max(0,n-+g[2]),f=g[1]&&g[2]?Math.min(+g[2],n-1):n-1;if(i>=n)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
 return new Response(b.slice(i,f+1,'audio/mpeg'),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Length':f-i+1,'Content-Range':`bytes ${i}-${f}/${n}`,'Accept-Ranges':'bytes'}})}
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
if(u.pathname.includes('/audio/')){if(r.cache!=='no-store')e.respondWith(audio(r));return}
if(r.mode==='navigate'){e.respondWith(caches.open(V).then(c=>c.match('./')).then(x=>x||fetch(r)));return}
e.respondWith(caches.open(V).then(c=>c.match(r)).then(x=>x||fetch(r)))});
