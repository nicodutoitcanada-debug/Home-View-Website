/* HVS launch freshness. Only the demo HTML navigation is handled.
   Never cache assets, intercept streaming requests, or reload open clients. */
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;
  const url = new URL(request.url);
  const scope = new URL(self.registration.scope);
  if (url.origin !== scope.origin ||
      (url.pathname !== scope.pathname && url.pathname !== scope.pathname + 'index.html')) return;
  event.respondWith(fetch(request, {cache: 'no-store'}));
});
