/* Makes the switcher itself open without internet. It only looks after its own
   files and the app icons it shows; every app keeps its own service worker.
   Online it always loads the newest version, so nothing needs bumping here. */
const CACHE = 'switcher';
const ROOT = new URL('./', self.location).href;
const OWN = /^(index\.html|font\.woff2|manifest\.webmanifest|icons\/.+|previews\/.+)?$/;

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(['./', 'font.woff2', 'icons/icon.svg'].map(u => new Request(u, { cache:'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET' || !request.url.startsWith(self.location.origin)) return;
  const url = request.url.split(/[?#]/)[0], path = url.startsWith(ROOT) ? url.slice(ROOT.length) : null;
  const own = path !== null && OWN.test(path);
  if (!own && !(request.destination === 'image' && url.endsWith('/icons/apple-touch-icon.png'))) return;
  const key = path === 'index.html' ? ROOT : url;
  e.respondWith(fetch(request).then(res => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(key, copy))); }
    return res;
  }).catch(async () => await caches.match(key) || await caches.match(request) || Response.error()));
});
