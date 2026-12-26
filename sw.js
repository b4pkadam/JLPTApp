const CACHE_NAME = 'jlpt-app-cache-v45';
const ASSETS = [
  './',
  './index.html',
  './mockExamData.js',
  './vocabLocationsData.js',
  './vocabUniqueBank.js',
  './vocabRoomGame.js',
  './verbGamesData.js',
  './verbGames.js',
  './data/lessonsN5_01_05.js',
  './data/lessonsN5_01_05_games.js',
  './data/lessonsN4_26.js',
  './data/lessonsN4_27.js',
  './data/lessonsN4_28.js',
  './data/lessonsN4_29.js',
  './data/lessonsN4_30.js',
  './data/lessonsN4_31.js',
  './data/lessonsN4_32.js',
  './data/lessonsN4_33.js',
  './data/lessonsN4_34.js',
  './data/lessonsN4_35.js',
  './data/lessonsN4_36.js',
  './data/lessonsN4_37.js',
  './data/lessonsN4_38.js',
  './data/lessonsN4_39.js',
  './data/lessonsN4_40.js',
  './lessonsEngine.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : null))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const reqUrl = req.url;
  const isVersionManifest = /\/version\.json(\?.*)?$/i.test(reqUrl);
  const isSwFile = /\/sw\.js(\?.*)?$/i.test(reqUrl);

  // Never serve version metadata or sw.js from cache so APK/PWA update checks always see GitHub Pages changes
  if (isVersionManifest || isSwFile) {
    event.respondWith(
      fetch(req, { cache: 'no-store' }).catch(() => caches.match(req))
    );
    return;
  }

  const isHeavyStaticAsset = /room-[a-z0-9-]+-wide\.jpg|items\/[a-z0-9_-]+\/[a-z0-9_-]+\.(png|webp|jpg)|icon-(192|512)\.png/i.test(reqUrl);

  // Heavy images: cache-first with runtime caching for fast mobile loading
  if (isHeavyStaticAsset) {
    event.respondWith(
      caches.match(req).then((cachedResponse) => {
        if (cachedResponse) return cachedResponse;
        return fetch(req).then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return networkResponse;
        });
      })
    );
    return;
  }

  // App shell (HTML/JS/manifest): network-first so updates arrive reliably, with offline cache fallback
  const isAppShell =
    req.mode === 'navigate' ||
    /\.(html|js|css|json)(\?.*)?$/i.test(reqUrl);

  if (isAppShell) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return networkResponse;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // Default: cache with network fallback
  event.respondWith(
    caches.match(req).then((cachedResponse) => cachedResponse || fetch(req))
  );
});
