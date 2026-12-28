// MAHAJYOTISH v6.0.0 Smart Offline Service Worker
const ASSET_CACHE = 'mj-assets-v60';
const PRECACHE = [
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
    caches.open(ASSET_CACHE).then((cache) => cache.addAll(PRECACHE).catch(() => {}))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== ASSET_CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.pathname.includes('/assets/')) {
    event.respondWith(
      caches.match(event.request).then((hit) => hit || fetch(event.request).then((res) => {
        const cp = res.clone();
        caches.open(ASSET_CACHE).then((c) => c.put(event.request, cp));
        return res;
      }))
    );
    return;
  }
  event.respondWith(
    fetch(event.request, { cache: 'no-store' }).catch(() => caches.match(event.request))
  );
});
