/* eslint-disable */
// Offline play (PRD §10): cache-first for everything this origin serves; the game has no remote dependencies.
const CACHE = 'buzzer-beater-m0-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', './index.html']))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET' || !req.url.startsWith(self.location.origin)) return;
  const key = req.url.split('?')[0];
  e.respondWith(caches.open(CACHE).then(async c => {
    try { const res = await fetch(req); if (res.ok) c.put(key, res.clone()); return res; }
    catch (err) { const hit = await c.match(key); if (hit) return hit; throw err; }
  }));
});
