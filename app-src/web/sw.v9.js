/* Service worker: offline shell + safe updates. Bump VERSION to force a refresh. */
const VERSION = 'v11';
const CACHE = 'barmegny-' + VERSION;
const PRECACHE = [
  '/', '/app.css?v=10', '/app.v2.js?v=10', '/features.v9.js?v=10', '/videos.js?v=10', '/about.html', '/privacy.html',
  '/icon.png', '/icon-192.png', '/icon-512.png', '/manifest.webmanifest'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(PRECACHE.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('barmegny-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;            // APIs / CDN: leave to the network
  if (url.pathname.startsWith('/meshwar/')) return;           // separate game page
  if (url.pathname.startsWith('/kolwahed/')) return;          // separate app with its own service worker
  if (url.pathname.endsWith('.apk')) return;                  // big downloads
  if (url.pathname === '/sw.js' || url.pathname.indexOf('/sw.') === 0) return;

  if (req.mode === 'navigate') {
    // Network first so users always get the latest page; cache is the offline fallback.
    e.respondWith(
      fetch(req, { cache: 'reload' }).then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() =>
        caches.match(req).then((r) => r || caches.match('/') )
      )
    );
    return;
  }

  // Static assets: serve cache fast, refresh in the background.
  e.respondWith(
    caches.match(req).then((cached) => {
      const net = fetch(req).then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => cached);
      return cached || net;
    })
  );
});
