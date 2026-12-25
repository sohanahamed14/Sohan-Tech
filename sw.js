// SOHAN TECH — Service Worker v6 (instant repeat loads + offline shell)
const CACHE_NAME = 'st-cache-v6';
const SHELL_ASSETS = [
  '/',
  '/index.html',
  '/404.html',
  '/manifest.json',
  '/css/style.css?v=6',
  '/js/api.js?v=6',
  '/js/db.js?v=6',
  '/js/app.js?v=6',
  '/images/icons/icon.svg',
  '/images/icons/admin-avatar.webp',
  '/images/banners/exchange-offer.webp',
  '/images/mobiles/s26-ultra.webp'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS).catch(() => {}))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Never intercept cross-origin requests (Supabase, CDNs, fonts)
  if (url.origin !== self.location.origin) return;

  const isHtml = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  if (isHtml) {
    // Network-first for HTML pages with offline fallback
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('/index.html')))
    );
    return;
  }

  // Stale-while-revalidate for same-origin static assets
  if (/\.(?:webp|jpg|jpeg|png|svg|css|js|json)$/i.test(url.pathname)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const networkFetch = fetch(req).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            return caches.open(CACHE_NAME).then((c) => c.put(req, copy)).then(() => res).catch(() => res);
          }
          return res;
        }).catch(() => cached);

        if (cached) {
          event.waitUntil(networkFetch);
          return cached;
        }
        return networkFetch;
      })
    );
  }
});
