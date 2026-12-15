/* Network-first: hamesha navu version levanu try kare, offline hoy to cache vapre. Aa file badalvani jarur nathi. */
const CACHE='btcdesk-cache';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return; // Delta / Telegram / fonts direct jaay
  if(u.pathname.endsWith('version.json'))return;
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{
    if(res.ok){const c=res.clone();caches.open(CACHE).then(ch=>ch.put(r,c))}
    return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
});
