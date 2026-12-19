// Cache v1.1: model/ảnh (GLB/PNG/JPG) cache-first để chuyển trang không tải lại hàng chục MB;
// code/html network-first để luôn nhận bản mới, mất mạng mới dùng bản cache.
const VER = "mvl-v231";
const ASSET = /\.(glb|png|jpg|jpeg|webp)$/i;
self.addEventListener("install", (e) => { self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VER).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/")) return; // v2.2: không cache health online
  if (ASSET.test(u.pathname)) {
    e.respondWith(caches.open(VER).then(async (c) => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok) c.put(e.request, r.clone());
      return r;
    }));
  } else {
    e.respondWith(fetch(e.request).then((r) => {
      if (r.ok) { const cl = r.clone(); caches.open(VER).then((c) => c.put(e.request, cl)); }
      return r;
    }).catch(() => caches.match(e.request)));
  }
});
