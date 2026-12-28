// Keeps the lock page and any opened program (still encrypted) for use without internet.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),base=new URL(self.registration.scope);
  if(e.request.method!=='GET'||u.origin!==base.origin||!u.pathname.startsWith(base.pathname))return;
  if(u.pathname.includes('/data/'))e.respondWith(caches.open('goda-data').then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r}));
  else if(e.request.mode==='navigate')e.respondWith(caches.open('goda-page').then(async c=>{try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok)await c.put(base.href,r.clone());return r}catch(x){return await c.match(base.href)||Response.error()}}));
});
