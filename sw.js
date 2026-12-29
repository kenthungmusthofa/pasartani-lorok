const CACHE_NAME = "pasartani-lorok-v16";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./harga.html",
  "./desa.html",
  "./pasar.html",
  "./kalkulator.html",
  "./manifest.webmanifest",
  "./assets/css/styles.css?v=16",
  "./assets/js/data.js?v=16",
  "./assets/js/app.js?v=16",
  "./assets/img/icon.svg",
  "./assets/img/hero-komoditas.jpg",
  "./assets/img/petani-panen.jpg",
  "./assets/img/pasar-subuh.jpg",
  "./assets/img/hasil-bumi.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.pathname.startsWith("/api/") && reqUrl.searchParams.get("force") === "1") {
    event.respondWith(fetch(event.request));
    return;
  }
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
