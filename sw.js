// Fitness Muscle & Nutrition Mindmap Cards Offline Service Worker (PWA)
const CACHE_NAME = "fitness-nutrition-cards-pwa-v20261223-1-pwa-mob";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./muscles.html",
  "./nutrition.html",
  "./programs.html",
  "./reference.html",
  "./manifest.json",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./styles.css",
  "./visuals.css",
  "./site_ux.css",
  "./home.css",
  "./app.js",
  "./visuals.js",
  "./site_ux.js",
  "./home.js",
  "./data/muscle_cards.js",
  "./data/muscle_svg_overlay.js",
  "./data/nutrition_cards.js",
  "./data/visuals_overlay.js",
  "./data/programs_data.js",
  "./data/reference_db.js",
  "./assets/muscles/M1-01.jpg",
  "./assets/muscles/M2-01.png",
  "./assets/muscles/M2-02.png",
  "./assets/muscles/M3-01.jpg",
  "./assets/muscles/M4-01.jpg",
  "./assets/muscles/M4-02.jpg",
  "./assets/muscles/M4-03.jpg",
  "./assets/muscles/M4-04.png",
  "./assets/muscles/M5-01.png",
  "./assets/muscles/M5-02.png",
  "./assets/muscles/M6-01.png",
  "./assets/muscles/M6-02.png",
  "./assets/muscles/M7-01.png",
  "./assets/muscles/M7-02.png",
  "./assets/muscles/M7-03.png",
  "./assets/muscles/M7-04.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML pages so fresh updates show immediately (fallback to cache when offline)
  if (req.mode === "navigate" || url.pathname.endsWith(".html")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }))
    );
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          const cacheKey = new Request(url.origin + url.pathname);
          caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
