const PREFIX='haufenalarm:'+self.registration.scope+':';
const CACHE=PREFIX+'v1.0.0';
const ASSETS=['./','./index.html','./datenschutz.html','./datenschutz-en.html','./impressum.html','./impressum-en.html','./style.css','./app.js','./engine.js','./generator.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(a=>new Request(new URL(a,self.registration.scope),{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='ACTIVATE_UPDATE')self.skipWaiting()});
// Navigation prefers the network; versioned application assets remain coherent in the active cache.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(CACHE).then(async c=>{
 if(e.request.mode==='navigate'){try{const r=await fetch(e.request,{cache:'no-store'});if(r.ok){const html=await r.clone().text();if(!html.includes('© Wisdompeak Apps · v')||html.includes('© Wisdompeak Apps · v1.0.0'))return r;}}catch{}return await c.match(e.request,{ignoreSearch:true})||await c.match('./index.html');}
 return await c.match(e.request)||fetch(e.request);
 }));});
