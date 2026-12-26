// Ilova fayllarini telefonda saqlaydi: keyingi ochilish internetni kutmaydi
const C="hifz-62e47c63",A=["./","amiri-quran.woff2","alegreya-sans-Regular.woff2","alegreya-sans-Bold.woff2","alegreya-sans-ExtraBold.woff2","quran.json"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("hifz-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==="navigate"?"./":e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))))});
