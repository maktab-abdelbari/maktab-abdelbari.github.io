/* كاش بسيط: الشبكة الأول، والكاش لو النت قطع. أي نسخة جديدة بتاخد مكان القديمة على طول. */
const CACHE = "maktab-2026-12-11T17:38";
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request, { cache: "no-store" }).then(function (r) {
      const c = r.clone(); caches.open(CACHE).then(function (k) { k.put("/", c); }); return r;
    }).catch(function () { return caches.match("/").then(function (m) { return m || fetch(e.request); }); }));
  }
});
