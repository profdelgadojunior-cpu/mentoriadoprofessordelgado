// Guarda o aplicativo para uso sem internet. Não toca no progresso do aluno.
const V='rota-74ee6c038d',A=["./", "manifest.webmanifest", "jspdf.umd.min.js", "icone-180.png", "icone-192.png", "icone-512.png", "icone-m512.png", "barlow-latin-400-normal.woff2", "barlow-latin-500-normal.woff2", "barlow-latin-600-normal.woff2", "barlow-latin-700-normal.woff2", "barlow-semi-condensed-latin-600-normal.woff2", "barlow-semi-condensed-latin-700-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rota-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// página: tenta a versão nova por 4 segundos; sem rede, abre a guardada. Demais arquivos: guardados primeiro
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(V);try{const x=await Promise.race([fetch(r,{cache:'no-cache'}),new Promise((_,n)=>setTimeout(n,4000))]);if(x.ok){c.put('./',x.clone());return x}throw 0}catch(_){return await c.match('./')||fetch(r)}})());return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
