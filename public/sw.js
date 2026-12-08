// Service worker minimal: aset statis cache-first, halaman network-first dengan cadangan offline.
// API tidak pernah di-cache (data siswa tidak disimpan di perangkat lewat SW).
const CACHE = "teduh-v1";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["/icon.svg", "/manifest.webmanifest"])));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/")) return;
  if (url.pathname.startsWith("/_next/static/") || url.pathname === "/icon.svg") {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })));
    return;
  }
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).catch(() =>
        new Response("<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width'><body style='font-family:sans-serif;padding:2rem;background:#F6F1E7'><h1>Kamu sedang offline</h1><p>TEDUH butuh internet untuk menyimpan check-in. Coba lagi nanti ya. Kalau butuh bantuan segera, hubungi 112.</p>", { headers: { "content-type": "text/html; charset=utf-8" } }),
      ),
    );
  }
});
