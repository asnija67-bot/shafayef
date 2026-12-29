// Shafayef lightweight Service Worker (PWA installability + live network-first)
self.addEventListener('install', (event) => {
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', (event) => {
  // Always let API, Supabase, LiveKit, and dynamic pages go straight to the live network
  event.respondWith(fetch(event.request));
});
