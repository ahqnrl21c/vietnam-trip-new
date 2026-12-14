const CACHE='vn-guide-network-first-20261214-v1';
const HOME=new URL('./index.html',self.registration.scope).href;
self.addEventListener('install',event=>{event.waitUntil((async()=>{const response=await fetch(HOME,{cache:'reload'});if(!response.ok)throw Error('offline');await (await caches.open(CACHE)).put(HOME,response);await self.skipWaiting();})());});
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')event.waitUntil(self.skipWaiting());});
self.addEventListener('fetch',event=>{const req=event.request;const url=new URL(req.url);if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope)||req.mode!=='navigate')return;event.respondWith((async()=>{try{const response=await fetch(req,{cache:'no-store'});if(response.ok){const cache=await caches.open(CACHE);await cache.put(HOME,response.clone());}return response;}catch(e){return (await (await caches.open(CACHE)).match(HOME))||Response.error();}})());});
