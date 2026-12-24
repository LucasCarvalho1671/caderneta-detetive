// Rede primeiro, para as atualizações chegarem; sem internet, usa a última cópia salva.
const C='caderneta-v1',F=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('caderneta-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const put=(r,s)=>{if(s.ok||s.type==='opaque'){const c=s.clone();caches.open(C).then(x=>x.put(r,c))}return s};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(s=>put(r,s))));return}
  if(u.origin!==location.origin)return;
  const k=r.mode==='navigate'?'./':r;
  e.respondWith(fetch(r).then(s=>put(k,s)).catch(()=>caches.match(k).then(h=>h||Response.error())));
});
