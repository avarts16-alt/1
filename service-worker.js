
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open('av-arts-cache-v1').then(function(cache) {
      return cache.addAll([
        './',
        './index.html',
        './manifest.json',
        './av.jpg',
        './AV_ARTS_CALENDAR_2026.pdf'
      ]);
    })
  );
});

self.addEventListener('activate', function(event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request).then(function(response) {
      return response || fetch(event.request).then(function(res) {
        if (event.request.method === 'GET') {
          caches.open('av-arts-cache-v1').then(function(cache) {
            try { cache.put(event.request, res.clone()); } catch(e){}
          });
        }
        return res;
      }).catch(function() {
        return new Response('', {status: 503, statusText: 'Offline'});
      });
    })
  );
});
