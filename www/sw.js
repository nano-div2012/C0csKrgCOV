/* Ambil versi terbaru dari internet; pakai simpanan bila sedang offline. */
const S='audivra-9',F=['./','index.html','info-pembuat.js','manifest.webmanifest','aset/jszip.min.js','aset/bricolage.woff2','aset/instrument.woff2','aset/ikon-192.png','aset/ikon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(S).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('audivra-')&&x!==S).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/musik/'))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(S).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
