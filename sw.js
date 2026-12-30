const CACHE_NAME = 'dh-guide-v19';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/subjects.js',
  './js/data.js',
  './js/simulations.js',
  './js/treasures-onelook.js',
  './js/ob-data.js',
  './js/ob.js',
  './js/divine-data.js',
  './js/divine.js',
  './js/visual-lab.js',
  './js/hikam-data.js',
  './js/hikam.js',
  './js/mans-data.js',
  './js/mans.js',
  './js/lock.js',
  './js/app.js',
  './assets/hero-earth.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      // Cache each asset independently: one failed asset must never block
      // the whole update and trap the phone on an old broken version.
      .then(cache => Promise.allSettled(CORE_ASSETS.map(url => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const sameOrigin = url.origin === self.location.origin;
  const isPage = event.request.mode === 'navigate';
  const isCode = sameOrigin && /\.(?:html|css|js|json)$/.test(url.pathname);

  // Pages and app code are NETWORK-FIRST: a phone with an old cached copy
  // (the pre-v15 scroll trap) always receives the newest fix when online,
  // and only falls back to cache when offline. Cache-first here is what
  // kept serving the broken version after fixes were published.
  if (isPage || isCode) {
    event.respondWith(
      fetch(event.request).then(resp => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return resp;
      }).catch(() =>
        caches.match(event.request).then(cached => cached || caches.match('./index.html'))
      )
    );
    return;
  }

  // Images and other static assets: cache-first, refreshed in background.
  event.respondWith(
    caches.match(event.request).then(cached => {
      const network = fetch(event.request).then(resp => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return resp;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
