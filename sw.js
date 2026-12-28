// MAHAJYOTISH v7.2.2 Offline-First Smart Service Worker
const ASSET_CACHE = 'mj-assets-v722';
const RUNTIME_CACHE = 'mj-runtime-v722';
const PRECACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./assets/audio/bhajan_ram.mp3",
  "./assets/audio/bhajan_hanuman.mp3",
  "./assets/audio/bhajan_mahadev.mp3",
  "./assets/audio/bhajan_universal.mp3",
  "./assets/audio/temple_sanctum.mp3",
  "./assets/data/bhakti_tourism_500.json",
  "./assets/audio/ghanti.mp3",
  "./assets/audio/shankh.mp3",
  "./assets/gif/ex_01.gif",
  "./assets/gif/ex_02.gif",
  "./assets/gif/ex_03.gif",
  "./assets/gif/ex_04.gif",
  "./assets/gif/ex_05.gif",
  "./assets/gif/ex_06.gif",
  "./assets/gif/ex_07.gif",
  "./assets/img/art_01.jpg",
  "./assets/img/art_02.jpg",
  "./assets/img/art_03.jpg",
  "./assets/img/art_04.jpg",
  "./assets/img/art_05.jpg",
  "./assets/img/art_06.jpg",
  "./assets/img/art_07.jpg",
  "./assets/img/art_08.jpg",
  "./assets/img/art_09.jpg",
  "./assets/img/art_10.jpg",
  "./assets/img/art_11.jpg",
  "./assets/img/art_12.jpg",
  "./assets/img/art_13.jpg",
  "./assets/img/art_14.jpg",
  "./assets/img/art_15.jpg",
  "./assets/img/art_16.jpg",
  "./assets/img/art_17.jpg"
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(ASSET_CACHE).then((cache) =>
      Promise.allSettled(PRECACHE.map((url) => cache.add(url)))
    )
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

  // Stale-while-revalidate for CDN libs & /api/temple-photo so app works 100% offline after first load
  const isCdn = url.hostname === 'cdn.tailwindcss.com' || url.hostname === 'cdn.jsdelivr.net' || url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  const isTemplePhoto = url.pathname === '/api/temple-photo';
  if (isCdn || isTemplePhoto) {
    event.respondWith(
      caches.open(RUNTIME_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        const net = fetch(req).then((res) => {
          if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
          return res;
        }).catch(() => cached);
        return cached || net;
      })
    );
    return;
  }

  // Skip other API routes (live AI / TTS / upload / sync)
  if (url.pathname.startsWith('/api/')) return;

  // Cache-first for local static assets
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) =>
        cached || fetch(req).then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(ASSET_CACHE).then((c) => c.put(req, clone));
          }
          return res;
        }).catch(() => caches.match('./index.html'))
      )
    );
  }
});
