// Keeps the app available offline; live arrivals always come from the network.
// Bump CACHE with every release so phones pick up the new version.
const CACHE = 'nsl-v21';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './lib/leaflet.js', './lib/leaflet.css'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))));
  self.skipWaiting();
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // TfL, map tiles, fonts: straight to network
  // always ask GitHub for the newest copy, fall back to the saved one when offline
  e.respondWith(fetch(u.href, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(u.href, c)); }
    return r;
  }).catch(() => caches.match(u.href, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
