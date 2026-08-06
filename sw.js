const CACHE = 'parksafe-v2';
const ASSETS = ['/', '/index.html', '/manifest.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request).catch(() => caches.match(e.request))); });
self.addEventListener('push', e => {
  const d = e.data?.json() || { title:'ParkSafe', body:'Parking alert!' };
  e.waitUntil(self.registration.showNotification(d.title, { body:d.body, icon:'/icons/icon-192.png', vibrate:[200,100,200] }));
});
