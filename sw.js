const PREFIX='onestate-v8-shell-',CACHE=PREFIX+'v1-motion-audio-dictionary-20261130';
const SHELL=['./index.html','./manifest.webmanifest','./app.js','./icon-192.png','./icon-512.png','./icon-maskable.png'];
const URLS=SHELL.map(x=>new URL(x,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(URLS.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const req=e.request,u=new URL(req.url),base=new URL(self.registration.scope);if(req.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(base.pathname))return;
if(req.mode==='navigate'&&(u.pathname===base.pathname||u.pathname===base.pathname+'index.html')){e.respondWith((async()=>{const c=await caches.open(CACHE);try{const ctrl=new AbortController(),t=setTimeout(()=>ctrl.abort(),4500);let r;try{r=await fetch(req,{cache:'no-cache',signal:ctrl.signal})}finally{clearTimeout(t)}if(!r.ok)throw Error('HTTP '+r.status);await c.put(URLS[0],r.clone());return r}catch{return await c.match(URLS[0])||new Response('Offline',{status:503})}})());return}
if(URLS.includes(u.href))e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(req)||fetch(req)})())});
