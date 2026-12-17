const CACHE = 'w4k-v1';
const CORE = [
  './',
  './index.html',
  './app.css',
  './app.js',
  './manifest.webmanifest',
  './units.json',
  './unit01.json',
  './agree.jpg',
  './alcohol.jpg',
  './arrive.jpg',
  './august.jpg',
  './boat.jpg',
  './breakfast.jpg',
  './camera.jpg',
  './capital.jpg',
  './catch.jpg',
  './duck.jpg',
  './enjoy.jpg',
  './invite.jpg',
  './love.jpg',
  './month.jpg',
  './travel.jpg',
  './typical.jpg',
  './visit.jpg',
  './weather.jpg',
  './week.jpg',
  './wine.jpg',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: false }).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => {
        if (req.mode === 'navigate') return caches.match('./index.html');
        return new Response('', { status: 504 });
      });
    })
  );
});
