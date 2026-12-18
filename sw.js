// بيخلي الموقع يفتح بسرعة من تاني زيارة. مش محتاج تعدل فيه.
const CACHE="smart-design-20";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request, u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin||r.headers.has("range")||u.pathname.endsWith(".mp4")) return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE), old=await cache.match(r);
    // the work list is checked with the server every time, so changes from the control panel show at once
    const fresh=fetch(u.pathname.endsWith("content.js")?new Request(r,{cache:"no-cache"}):r).then(x=>{if(x.ok)cache.put(r,x.clone());return x});
    // the page and the work list: newest first, the saved copy only if the network is slow or down
    if(r.mode==="navigate"||u.pathname.endsWith("content.js")){
      if(!old) return fresh;
      return Promise.race([fresh.catch(()=>old),new Promise(f=>setTimeout(f,2500,old))]);
    }
    // everything else: the saved copy now, refreshed quietly for next time
    if(old){e.waitUntil(fresh.catch(()=>{}));return old}
    return fresh;
  })());
});
