// MAHAJYOTISH v16.10.0 Network-First HTML + Immutable Modular Assets Service Worker
const ASSET_CACHE = 'mj-assets-v1610';
const RUNTIME_CACHE = 'mj-runtime-v1610';
const PRECACHE = [
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./assets/css/mj-critical-layout.css?v=1610",
  "./assets/css/mahajyotish-theme.css?v=1610",
  "./assets/css/mj-v10-studio.css?v=1610",
  "./assets/css/mj-v11-sacred.css?v=1610",
  "./assets/css/mj-v12-deities.css?v=1610",
  "./assets/css/mj-v13-daily.css?v=1610",
  "./assets/css/mj-v14-neon.css?v=1610",
  "./assets/css/mj-v151-design.css?v=1610",
  "./assets/css/mj-v152-aarti-singer.css?v=1610",
  "./assets/js/mj-core.js?v=1610",
  "./assets/js/mj-modules.js?v=1610",
  "./assets/js/mj-mandir-ui.js?v=1610",
  "./assets/js/mj-v16-gita-moods.js?v=1610",
  "./assets/js/mj-v10-studio.js?v=1610",
  "./assets/js/mj-v11-sacred.js?v=1610",
  "./assets/js/mj-v12-deities.js?v=1610",
  "./assets/js/mj-v16-quiz500.js?v=1610",
  "./assets/js/mj-v13-daily.js?v=1610",
  "./assets/js/mj-v14-neon.js?v=1610",
  "./assets/js/mj-v15-ephemeris-i18n.js?v=1610",
  "./assets/js/mj-v151-design.js?v=1610",
  "./assets/js/mj-v152-aarti-singer.js?v=1610",
  "./assets/audio/ghanti.mp3?v=1610",
  "./assets/audio/shankh.mp3?v=1610",
  "./assets/img/art_10.webp",
  "./assets/img/art_11.webp",
  "./assets/img/art_12.webp",
  "./assets/img/art_13.webp",
  "./assets/img/art_14.webp",
  "./assets/img/art_15.webp",
  "./assets/img/art_16.webp",
  "./assets/img/art_17.webp"
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    Promise.all([
      caches.open(ASSET_CACHE).then((cache) =>
        Promise.allSettled(PRECACHE.map((url) => cache.add(url)))
      ),
      caches.open(RUNTIME_CACHE).then((cache) =>
        fetch('https://cdn.tailwindcss.com/3.4.17', { mode: 'no-cors' })
          .then((res) => { if (res) return cache.put('https://cdn.tailwindcss.com/3.4.17', res); })
          .catch(() => {})
      )
    ])
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== ASSET_CACHE && k !== RUNTIME_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // ALWAYS Network-First (no-cache) for HTML pages so users IMMEDIATELY see latest UI updates!
  const isHtmlNav = req.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('.html');
  if (isHtmlNav && url.origin === self.location.origin) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(RUNTIME_CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((c) => c || caches.match('./index.html')))
    );
    return;
  }

  // API requests: pure network
  if (url.pathname.startsWith('/api/') || url.pathname === '/version.json') return;

  // Versioned modular assets (/assets/*): Cache-First from ASSET_CACHE then network
  if (url.origin === self.location.origin && url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.match(req).then((hit) => {
        if (hit) return hit;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const cp = res.clone();
            caches.open(ASSET_CACHE).then((c) => c.put(req, cp)).catch(() => {});
          }
          return res;
        });
      })
    );
    return;
  }

  // Other static media / CDN: stale-while-revalidate
  event.respondWith(
    caches.open(RUNTIME_CACHE).then(async (cache) => {
      const cached = await cache.match(req);
      const net = fetch(req).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()).catch(() => {});
        return res;
      }).catch(() => cached);
      return cached || net;
    })
  );
});
