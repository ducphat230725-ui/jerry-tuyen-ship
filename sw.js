// Nền bản đồ và thư viện lấy từ bản đã lưu cho nhẹ; trang và config luôn lấy bản mới khi có mạng.
const C='jerry-tuyen-ship-v16',NANG=/(nen-ban-do\.json|leaflet\.(js|css)|icon-\d+\.png)$/;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','config.js','manifest.json','icon-192.png','leaflet.js','leaflet.css','nen-ban-do.json'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('jerry-tuyen-ship-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const mang=()=>fetch(e.request).then(r=>{if(r.ok){const b=r.clone();caches.open(C).then(c=>c.put(e.request,b))}return r});
 e.respondWith(NANG.test(u.pathname)?caches.open(C).then(c=>c.match(e.request)).then(r=>r||mang()):mang().catch(()=>caches.open(C).then(c=>c.match(e.request).then(r=>r||c.match('index.html')))))});
