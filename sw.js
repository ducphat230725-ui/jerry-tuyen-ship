// Nền bản đồ và thư viện lấy từ bản đã lưu cho nhẹ; trang và config luôn lấy bản mới khi có mạng.
const C='jerry-tuyen-ship-v28',NANG=/(nen-ban-do\.json|leaflet\.(js|css)|icon-\d+\.png)$/;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','config.js','manifest.json','icon-192.png','leaflet.js','leaflet.css','nen-ban-do.json'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('jerry-tuyen-ship-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const mang=()=>fetch(u.origin+u.pathname,{cache:'no-cache'}).then(r=>{if(r.ok){const b=r.clone();caches.open(C).then(c=>c.put(e.request,b))}return r});
 e.respondWith(NANG.test(u.pathname)?caches.open(C).then(c=>c.match(e.request)).then(r=>r||mang()):new Promise((ok,loi)=>{const cu=()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?c.match('index.html'):undefined)));/* mạng chậm quá 3 giây thì mở bản đã lưu */const h=setTimeout(()=>cu().then(r=>r&&ok(r)),3e3);mang().then(r=>{clearTimeout(h);ok(r)}).catch(()=>cu().then(r=>r?ok(r):loi(new Error('mat mang'))))}))});
