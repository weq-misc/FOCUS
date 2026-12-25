const CACHE='focus-v4-7-shell';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg'];

self.addEventListener('install',event=>{
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)));
});

self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith('focus-')&&key!==CACHE).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET') return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin) return;

  event.respondWith((async()=>{
    try{
      const response=await fetch(request,{cache:'no-cache'});
      if(response&&response.ok){
        const cache=await caches.open(CACHE);
        const key=request.mode==='navigate'?'./index.html':request;
        await cache.put(key,response.clone());
      }
      return response;
    }catch(error){
      const cached=await caches.match(request);
      if(cached) return cached;
      if(request.mode==='navigate') return caches.match('./index.html');
      throw error;
    }
  })());
});