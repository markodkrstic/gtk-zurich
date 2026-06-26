const CACHE = 'gtk-v1';
const ASSETS = [
  '/gtk-zurich/',
  '/gtk-zurich/index.html',
  '/gtk-zurich/manifest.json',
  '/gtk-zurich/icon-192.png',
  '/gtk-zurich/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).catch(() =>
      caches.match('/gtk-zurich/index.html')
    ))
  );
});
