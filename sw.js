const CACHE_NAME = 'amante-pin-v20261211190150';
const ASSETS = ['./', './index.html', './amante_cifrado.js?v=20261211190150', './manifest.json', './icon.svg'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => { e.respondWith(fetch(e.request, { cache: 'no-store' }).catch(() => caches.match(e.request))); });