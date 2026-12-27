/* Nit.fm открывается без интернета: страница берётся из сети, а если сети нет, то из кэша */
const SHELL='nit-shell-v1',CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('nit-shell')&&n!==SHELL).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const own=u.origin===location.origin,font=u.host==='fonts.googleapis.com'||u.host==='fonts.gstatic.com';if(!own&&!font)return;
 const save=res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(SHELL).then(c=>c.put(r,copy))}return res};
 e.respondWith(font?caches.match(r).then(hit=>hit||fetch(r).then(save)):fetch(r).then(save).catch(()=>caches.match(r,{ignoreSearch:true}).then(hit=>hit||(r.mode==='navigate'?caches.match('./'):Response.error()))))});
