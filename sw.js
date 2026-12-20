const CACHE_NAME = 'sanctuary-apply-oss-v3';
const CORE_ASSETS = [
  './', './index.html', './i18n.js', './crypto_auth.js', './companions.js', './tutorial_faq.js',
  './manifest.json', './icon-192.png', './icon-512.png'
];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(CORE_ASSETS)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || u.pathname.endsWith('jobs_feed.json')) return;
  e.respondWith(fetch(e.request).then(r => { const cl = r.clone(); caches.open(CACHE_NAME).then(c => c.put(e.request, cl)).catch(() => {}); return r; }).catch(() => caches.match(e.request)));
});
