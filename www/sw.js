const PREFIX='haufenalarm:'+self.registration.scope+':';
const CACHE=PREFIX+'v0.9.0';
const ASSETS=['./','./index.html','./datenschutz.html','./datenschutz-en.html','./impressum.html','./impressum-en.html','./style.css','./app.js','./engine.js','./generator.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(a=>new Request(new URL(a,self.registration.scope),{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='ACTIVATE_UPDATE')self.skipWaiting()});
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(CACHE).then(async c=>{const r=await c.match(e.request);return r||fetch(e.request)}));});
