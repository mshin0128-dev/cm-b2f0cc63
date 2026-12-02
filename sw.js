/* 授業アプリはタスクへ統合したため、このスコープの Service Worker を外す。
   授業側のキャッシュ（course-cache-*）だけ消す。同一オリジンのタスク側キャッシュは触らない。 */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return String(k).indexOf("course-cache") === 0;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.registration.unregister(); })
      .then(function () { return self.clients.claim(); })
  );
});
self.addEventListener("fetch", function (event) {
  event.respondWith(fetch(event.request, { cache: "no-store" }));
});
