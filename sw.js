const C='mf-19',F=['./','app.css?v=19','store.js?v=19','app1.js?v=19','app2.js?v=19','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Спершу мережа, щоб приходили оновлення; без інтернету відкривається збережене
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const nav=e.request.mode==='navigate',key=nav?'./':e.request;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(key);
  const net=(nav?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok||r.type==='opaque')c.put(key,r.clone());return r});
  if(!nav&&old){net.catch(()=>{});return old}
  if(old){const t=new Promise(r=>setTimeout(()=>r(old.clone()),2500));return Promise.race([net.then(r=>r.ok?r:old),t]).catch(()=>old)}
  return net})())});
