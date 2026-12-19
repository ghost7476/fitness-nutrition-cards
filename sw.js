// Fitness Muscle & Nutrition Mindmap Cards Offline Service Worker (PWA)
const CACHE_NAME = "fitness-nutrition-cards-pwa-v20261219-1";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./nutrition.html",
  "./programs.html",
  "./reference.html",
  "./manifest.json",
  "./icon.svg",
  "./styles.css",
  "./visuals.css",
  "./site_ux.css",
  "./app.js",
  "./visuals.js",
  "./site_ux.js",
  "./data/muscle_cards.js",
  "./data/muscle_svg_overlay.js",
  "./data/nutrition_cards.js",
  "./data/visuals_overlay.js",
  "./data/programs_data.js",
  "./data/reference_db.js"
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
