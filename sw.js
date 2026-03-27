// This tells the browser to allow the app to be installed
self.addEventListener('fetch', function(event) {
  event.respondWith(fetch(event.request));
});
