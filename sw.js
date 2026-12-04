const CACHE='takal-mekal-shell-5.5';
const BASE=self.registration.scope;
const FILES=['index.html','admin.html','css/style.css?v=4.25','js/admin.js?v=5.5','js/app.js?v=5.5','js/questions.js?v=5.5','js/store.js?v=5.5','js/config.js?v=4.26','js/offline.js?v=5.5','js/dialogs.js?v=5.5','manifest.webmanifest','icon-192.png','icon-512.png'];
const urls=FILES.map(p=>new URL(p,BASE).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(urls.map(u=>new Request(u,{cache:'reload'})));})()));
// Activate only when old controlled tabs close, avoiding mixed versions during gameplay.
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('takal-mekal-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(!u.href.startsWith(BASE))return;let key=u.href;if(e.request.mode==='navigate'){const p=u.pathname.slice(new URL(BASE).pathname.length);if(p===''||p==='index.html')key=new URL('index.html',BASE).href;else if(p==='admin.html')key=new URL('admin.html',BASE).href;else return;}if(!urls.includes(key))return;e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(key)||fetch(e.request);})());});
self.addEventListener('message',e=>{if(e.data==='CHECK_OFFLINE'&&e.ports[0])e.waitUntil((async()=>{try{const c=await caches.open(CACHE);const checks=await Promise.all(urls.map(u=>c.match(u)));e.ports[0].postMessage({ready:checks.every(Boolean),version:'5.5'});}catch{e.ports[0].postMessage({ready:false});}})());});
