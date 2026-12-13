const KEY="dolka-29142851a6db84",FILES=["./barcode-licenses.txt","./dolka.svg","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./sources.txt","./assets/barcode-B6KH3asM.js","./assets/index-BK7Ggzpp.js","./assets/index-Ca-xu_x4.css","./assets/onest-cyrillic-wght-normal-DayYxulF.woff2","./assets/onest-latin-wght-normal-Dun_Rd-l.woff2"];
self.addEventListener('install', (event) =>
  event.waitUntil(
    (async () => {
      const cache = await caches.open(KEY)
      // A host can canonicalise index.html to the directory URL. A redirected
      // Response cannot be replayed as a top-level navigation in all browsers.
      const doc = await fetch('./index.html', { cache: 'reload', credentials: 'same-origin' })
      const markup = await doc.text()
      const main = FILES.find((f) => f.startsWith('./assets/index-') && f.endsWith('.js'))
      if (!doc.ok || !main || !markup.includes(main)) throw new Error('Diary is not available')
      await cache.addAll(
        FILES.filter((f) => f !== './index.html').map(
          (f) => new Request(f, { cache: 'reload', redirect: 'error' }),
        ),
      )
      await cache.put(
        './index.html',
        new Response(markup, { headers: { 'Content-Type': 'text/html;charset=UTF-8' } }),
      )
      await self.skipWaiting()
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
  if (url.pathname.endsWith('.zip')) return
  const path =
    event.request.mode === 'navigate' ? './index.html' : './' + url.href.slice(base.length).split('?')[0]
  if (!FILES.includes(path)) return
  event.respondWith(caches.open(KEY).then(async (c) => (await c.match(path)) || fetch(event.request)))
})
