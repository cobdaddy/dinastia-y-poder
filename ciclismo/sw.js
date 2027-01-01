/* Guarda el juego entero la primera vez y lo abre sin conexión. Si hay una versión nueva, la baja por detrás y sale la próxima vez. */
const C = 'ciclismo-9a85a497a3', F = ['./', 'manifest.webmanifest', 'icono-180.png', 'icono-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('ciclismo-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return; e.respondWith(caches.open(C).then(c => c.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true })).then(x => x || fetch(r))); });
