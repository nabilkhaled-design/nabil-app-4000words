const CACHE = 'w4k-v4';
const CORE = [
  './',
  './index.html',
  './app.css',
  './app.js',
  './manifest.webmanifest',
  './units.json',
  './unit01.json',
  './unit02.json',
  './unit03.json',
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
  './adventure.jpg',
  './approach.jpg',
  './carefully.jpg',
  './chemical.jpg',
  './create.jpg',
  './evil.jpg',
  './experiment.jpg',
  './kill.jpg',
  './laboratory.jpg',
  './laugh.jpg',
  './loud.jpg',
  './nervous.jpg',
  './noise.jpg',
  './project.jpg',
  './scare.jpg',
  './secret.jpg',
  './shout.jpg',
  './smell.jpg',
  './terrible.jpg',
  './worse.jpg',
  './alien.jpg',
  './among.jpg',
  './chart.jpg',
  './cloud.jpg',
  './describe.jpg',
  './ever.jpg',
  './fail.jpg',
  './grade.jpg',
  './instead.jpg',
  './library.jpg',
  './photograph.jpg',
  './planet.jpg',
  './report.jpg',
  './several.jpg',
  './shape.jpg',
  './solve.jpg',
  './suddenly.jpg',
  './suppose.jpg',
  './understand.jpg',
  './view.jpg',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isShell(url) {
  return /\.(?:html|css|js|json|webmanifest)$/.test(url.pathname) || url.pathname.endsWith('/');
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  // Code and data: network first, so an update lands on the next open. Cache keeps it working offline.
  if (isShell(url) || req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  // Pictures and icons: cache first.
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => new Response('', { status: 504 })))
  );
});
