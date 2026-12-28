// Keeps the game's pictures on the device. Only a/<hash>.<ext> is handled: the name is made from the content, so a stored file can never be
// out of date. The page itself always comes from the network, and is
// checked there every time (no-cache), so that no link opens an old build. Registered by load28.js in the online build only.
const NAME='cl-art-1',ART=/\/a\/[0-9a-f]{16}\.(webp|jpg|png)$/;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode==='navigate'){let q;try{q=new Request(e.request,{cache:'no-cache'});}catch(x){return;}e.respondWith(fetch(q).catch(()=>fetch(e.request)));return;}
  if(e.request.method!=='GET'||!ART.test(new URL(e.request.url).pathname))return;
  e.respondWith((async()=>{let c=null;try{c=await caches.open(NAME);const hit=await c.match(e.request.url);if(hit)return hit;}catch(x){}
    const r=await fetch(e.request);if(c&&r.ok&&r.status===200&&r.type==='basic')e.waitUntil(c.put(e.request.url,r.clone()).catch(()=>{}));return r;})());});
// pictures of old versions: the oldest go when there are far more than one version holds
self.addEventListener('message',e=>{if(e.data!=='trim')return;e.waitUntil((async()=>{try{const c=await caches.open(NAME),k=await c.keys();if(k.length>1000)for(const r of k.slice(0,k.length-700))await c.delete(r);}catch(x){}})());});
