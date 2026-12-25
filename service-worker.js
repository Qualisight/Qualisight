const CACHE_NAME = 'qualisight-v255';

// Cache the app shell: the HTML and its stylesheet
const ASSETS = [
  '/',
  '/index.html',
  '/landing.css?v=2',
  '/app.css?v=183',
  '/vendor/supabase-2.119.0.js',
  '/js/core.js?v=10',
  '/js/app.js?v=45',
  '/js/landing.js?v=31',
  '/js/hunt.js?v=2',
  '/js/events.js?v=10',
  '/js/bridge.js?v=4',
  '/fonts/bricolage-grotesque-latin-opsz-normal.woff2',
  '/fonts/geist-latin-wght-normal.woff2',
  '/fonts/bricolage-grotesque-latin-ext-opsz-normal.woff2',
  '/fonts/geist-latin-ext-wght-normal.woff2',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  // Delete ALL old caches so stale versions are wiped completely
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => {
        console.log('[SW] Deleting old cache:', k);
        return caches.delete(k);
      }))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  // Never intercept Supabase, Stripe, Alpha Vantage or any external API
  const external = [
    'supabase.co',
    'stripe.com',
    'alphavantage.co',
    'financialmodelingprep.com',
    'fonts.googleapis.com',
    'fonts.gstatic.com',
    'cdnjs.cloudflare.com',
  ];
  if(external.some(h => url.hostname.includes(h))) return;

  // Network-first for same-origin requests so the app always gets latest code
  e.respondWith(
    fetch(e.request)
      .then(response => {
        if(response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(e.request, clone));
        }
        return response;
      })
      .catch(() =>
        // Offline fallback — serve cached version
        caches.match(e.request)
          .then(cached => cached || caches.match('/index.html'))
      )
  );
});
