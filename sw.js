const CACHE = 'nexus-erp-v3';
const CORE = ['./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  const url=e.request.url;
  if(url.includes(self.location.origin)){
    e.respondWith(caches.match(e.request).then(hit=>{if(hit)return hit;return fetch(e.request).then(res=>{const c=res.clone();caches.open(CACHE).then(ca=>ca.put(e.request,c));return res;}).catch(()=>caches.match('./index.html'));}));return;
  }
  if(url.includes('fonts.googleapis.com')||url.includes('fonts.gstatic.com')){
    e.respondWith(caches.match(e.request).then(hit=>{const nf=fetch(e.request).then(res=>{const c=res.clone();caches.open(CACHE).then(ca=>ca.put(e.request,c));return res;});return hit||nf;}));return;
  }
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});
