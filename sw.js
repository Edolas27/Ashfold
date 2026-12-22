/* Ashfold: Offline-Modus (Edo 22.12. 09:54). Zuerst immer das Netz, damit neue Versionen sofort ankommen; ohne Netz die zuletzt geladene Fassung. */
const C='ashfold-v1',DATEIEN=['./','index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png','favicon-32.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(DATEIEN)).catch(()=>{}));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
  e.respondWith(fetch(r).then(a=>{if(a&&a.ok){const k=a.clone();caches.open(C).then(c=>c.put(r,k));}return a;}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));});
