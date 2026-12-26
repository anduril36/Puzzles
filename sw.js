// Opens from the phone's copy straight away and fetches any update for the next launch.
const CACHE='puzzles-4';
const FILES=['./','index.html','star-quilt.html','loose-threads.html','button-words.html','button-words.csv','thread-count.html','thread-count.csv','manifest.webmanifest','icon-192.png','icon-512.png','grandstander.woff2','nunito-600.woff2','nunito-800.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('puzzles-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(!hit)return net;
    e.waitUntil(net.catch(()=>{}));return hit;
  }));
});
