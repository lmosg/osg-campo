// Cambia el número de versión cada vez que actualices index.html, para que los equipos descarguen la nueva versión.
const CACHE = 'osg-campo-v2.2';
const ARCHIVOS = ['./', './index.html', './manifest.json', './logo-osg.png', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './franja-foto.jpg',
  './fuentes/poppins-400.woff', './fuentes/poppins-500.woff', './fuentes/poppins-700.woff', './fuentes/poppins-700i.woff',
  './inicio/curva.png', './inicio/curva2.png', './inicio/letra-g.png', './inicio/letra-o.png', './inicio/letra-s.png', './inicio/rayo1.png', './inicio/rayo2.png', './inicio/rayo3.png', './inicio/rayo4.png', './inicio/rayo5.png', './inicio/sol.png'];

self.addEventListener('install', e => {
  // cache:'reload' baja los archivos del servidor, no de la memoria temporal del navegador
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, {cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request).catch(() =>
      e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))
  );
});
