const KEY="dolka-04f33e3daf3c84",FILES=["./barcode-licenses.txt","./dolka.svg","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./sources.txt","./assets/barcode-B6KH3asM.js","./assets/index-CuOf3YGh.js","./assets/index-bnUOqzA0.css","./assets/onest-cyrillic-wght-normal-DayYxulF.woff2","./assets/onest-latin-wght-normal-Dun_Rd-l.woff2"];
self.addEventListener('install', (event) =>
  event.waitUntil(
    (async () => {
      const cache = await caches.open(KEY)
      await cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))
    })(),
  ),
)
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      for (const k of await caches.keys()) if (k.startsWith('dolka-') && k !== KEY) await caches.delete(k)
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url),
    base = self.registration.scope
  if (event.request.method !== 'GET' || !url.href.startsWith(base)) return
  const path =
    event.request.mode === 'navigate' ? './index.html' : './' + url.href.slice(base.length).split('?')[0]
  if (!FILES.includes(path)) return
  event.respondWith(caches.open(KEY).then(async (c) => (await c.match(path)) || fetch(event.request)))
})
