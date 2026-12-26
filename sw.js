const CACHE = 'prumodev-v10';
const CORE = ['/', '/index.html', '/styles.css', '/app.js', '/manifest.webmanifest',
  '/assets/icons/icon-192.png', '/assets/img/prumo.jpg', '/assets/img/avatar.png', '/assets/img/vibeshield.jpg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  if (request.mode === 'navigate') {
    e.respondWith(fetch(request).then((r) => {
      // só a página inicial vira a cópia offline (um desvio como /estandarte não pode tomar o lugar dela)
      if (r.ok && new URL(request.url).pathname === '/') {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put('/index.html', copy));
      }
      return r;
    }).catch(() => caches.match('/index.html')));
    return;
  }
  e.respondWith(caches.match(request).then((hit) => {
    const rede = fetch(request).then((r) => {
      if (r.ok && new URL(request.url).origin === location.origin) {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put(request, copy));
      }
      return r;
    }).catch(() => hit);
    return hit || rede;
  }));
});
