// Guarda la app en el teléfono para que abra sin internet.
// b3eb57cbe7 y ["./", "app.js", "dibujos.js", "ejercicios.js", "estilo.css", "figtree.woff2", "instalar.js", "manifest.webmanifest", "icono-180.png", "icono-192.png", "icono-512.png"] los pone armar.py.
const CACHE = 'fierro-b3eb57cbe7';
const ARCHIVOS = ["./", "app.js", "dibujos.js", "ejercicios.js", "estilo.css", "figtree.woff2", "instalar.js", "manifest.webmanifest", "icono-180.png", "icono-192.png", "icono-512.png"];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('fierro-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c =>
    await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' && await c.match('./')) || fetch(e.request)));
});
