// Opens from the phone's copy straight away and fetches any update for the next launch.
const CACHE='puzzles-10';
const FILES=['./','index.html','star-grid.html','glow-lines.html','seven-letters.html','seven-letters.csv','five-words.html','five-words.csv','melon-rise.html','bubble-pop.html','sudoku.html','manifest.webmanifest','icon-192.png','icon-512.png','grandstander.woff2','nunito-600.woff2','nunito-800.woff2'];
// Pages that were renamed: a menu still open from before the update lands on the new ones
const MOVED={'star-quilt.html':'star-grid.html','loose-threads.html':'glow-lines.html','button-words.html':'seven-letters.html','button-words.csv':'seven-letters.csv','thread-count.html':'five-words.html','thread-count.csv':'five-words.csv'};
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('puzzles-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const to=MOVED[new URL(e.request.url).pathname.split('/').pop()];if(to){e.respondWith(Response.redirect(new URL(to,self.registration.scope).href,302));return}
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(!hit)return net;
    e.waitUntil(net.catch(()=>{}));return hit;
  }));
});
