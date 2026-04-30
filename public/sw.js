// Cache name — bump this version string to force a cache refresh on deploy
const CACHE_NAME = 'gethelp-v3';

// All assets to pre-cache on install (critical for offline use)
const PRECACHE_URLS = [
  '/',
  '/manifest.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  // Activate immediately — don't wait for old service worker to finish
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  // Remove caches from old versions
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  const isNavigation = event.request.mode === 'navigate';

  // For HTML navigation, always go to network first and do not cache the HTML.
  // Route structure changes can otherwise leave users stuck on stale pages.
  if (isNavigation) {
    event.respondWith(
      fetch(event.request)
        .then((response) => response)
        .catch(async () => {
          return caches.match('/');
        })
    );
    return;
  }

  // For assets, use cache first for speed, then update cache from network.
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request).then((response) => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      });
    })
  );
});
