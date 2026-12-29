const CACHE = "ruina-total-v3.10.0";
const BASICO = ["./", "./index.html", "./manifest.webmanifest", "./icono-192.png", "./icono-512.png", "./en.html"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASICO)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin || /\/audio\//.test(new URL(r.url).pathname)) return; // la música va en streaming, sin caché
  e.respondWith(fetch(r).then((res) => { if (res.ok) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(r, copia)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: true }).then((m) => m || caches.match("./index.html"))));
});
