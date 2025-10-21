self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('pairpick-v1').then((c) => c.addAll(['/','/home','/manifest.webmanifest']))
  )
})

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  )
})

