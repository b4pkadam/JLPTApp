const CACHE_NAME = 'jlpt-app-cache-v13';
const ASSETS = [
  './',
  './index.html',
  './mockExamData.js',
  './vocabLocationsData.js',
  './vocabUniqueBank.js',
  './vocabRoomGame.js',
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
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
});

self.addEventListener('fetch', (event) => {
  const reqUrl = event.request.url;
  const isRoomImage = /room-[a-z0-9-]+-wide\.jpg|items\/[a-z0-9_-]+\/[a-z0-9_-]+\.(png|webp|jpg)/i.test(reqUrl);

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request).then((networkResponse) => {
        // Runtime cache-on-demand for 60+ high-res room backgrounds so install stays fast
        if (isRoomImage && networkResponse && networkResponse.ok) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return networkResponse;
      });
    })
  );
});
