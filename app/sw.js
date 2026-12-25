const key='ambrazas-abi-v1';
self.addEventListener('install',event=>event.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./style.css','./score.js','./app.js','./app.webmanifest','./192.png','./512.png']))));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return;
  event.respondWith(fetch(event.request).catch(()=>caches.open(key).then(c=>c.match(event.request))));
});
