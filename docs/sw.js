// Keeps the last pages on the phone, so the app opens without internet. New pages always come first when there is internet.
const C = 'ssf-6c1ed3963c';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== C).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('version.txt')) return;
  const page = e.request.mode === 'navigate', keep = (r) => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(C).then((x) => x.put(page ? './' : e.request, c))); } return r; };
  e.respondWith(page ? fetch(e.request, { cache: 'no-cache' }).then(keep).catch(() => caches.match('./')) : caches.match(e.request).then((m) => m || fetch(e.request).then(keep)));
});
