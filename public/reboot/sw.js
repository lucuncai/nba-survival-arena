/* eslint-disable */
// Offline play: network first, cache fallback, for everything this folder serves. No remote dependencies.
const CACHE = 'court-survivors-m0-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', './index.html']))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET' || !req.url.startsWith(self.location.origin)) return;
  const key = req.url.split('?')[0];
  e.respondWith(caches.open(CACHE).then(async c => {
    try { const res = await fetch(req); if (res.ok) c.put(key, res.clone()); return res; }
    catch (err) { const hit = await c.match(key); if (hit) return hit; throw err; }
  }));
});
