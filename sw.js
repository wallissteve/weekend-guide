// Opens the page from the phone first, then refreshes the stored copy in the background.
const C='guide-shell';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add(new Request('./',{cache:'reload'}))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode!='navigate')return;
 const net=fetch(e.request.url,{cache:'reload'}).then(async r=>{if(r.ok)await (await caches.open(C)).put('./',r.clone());return r});
 e.respondWith(caches.open(C).then(c=>c.match('./')).then(m=>m||net));e.waitUntil(net.catch(()=>{}))});
