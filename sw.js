const V="sharks-nk9JqA0jcZ",D="sharks-data",CORE=["./","index.html","fflate.js","fonts5.js","jspdf.js","manifest.webmanifest","icon.svg","icon-192.png","d5/x.txt","d5/d.txt","d5/study-S.txt","d5/study-E.txt","d5/study-M.txt","d5/study-T.txt","d5/y1-01.txt","d5/y2-01.txt","d5/y3-01.txt"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||u.pathname.includes("/books/"))return;
 if(e.request.mode==="navigate"){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();if(r.ok)caches.open(V).then(x=>x.put("index.html",c));return r}).catch(()=>caches.match("index.html")));return}
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(h=>h||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}))))});
