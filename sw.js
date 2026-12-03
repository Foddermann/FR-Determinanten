/* Bump this cache name on each update. All paths are relative to the repository. */
const CACHE = "parler-determinants-v1.0.0";
const FILES = ["./","./index.html","./style.css","./data.js","./app.js","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png"];
self.addEventListener("install",event=>{
 event.waitUntil(caches.open(CACHE).then(async cache=>{
   await cache.addAll(FILES.map(url=>new Request(url,{cache:"reload"})));
   await self.skipWaiting();
 }));
});
self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
   const keys=await caches.keys();
   await Promise.all(keys.filter(k=>k.startsWith("parler-determinants-")&&k!==CACHE).map(k=>caches.delete(k)));
   await self.clients.claim();
 })());
});
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET")return;
 const url=new URL(event.request.url),scope=new URL(self.registration.scope);
 if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 if(event.request.mode==="navigate"){
   event.respondWith(caches.open(CACHE).then(async cache=>await cache.match("./index.html")||fetch(event.request)));
   return;
 }
 // Cache first for consistent app version. Other requests go to network.
 event.respondWith(caches.open(CACHE).then(async cache=>await cache.match(event.request,{ignoreSearch:true})||fetch(event.request)));
});
