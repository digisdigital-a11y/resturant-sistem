const CACHE_NAME = 'verona-pos-cache-v1';
const urlsToCache = [
  './index.html',
  './manifest.json',
  './logo.png' // If logo.png exists, it will cache it
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response; // Return cached version
        }
        return fetch(event.request);
      })
  );
});
