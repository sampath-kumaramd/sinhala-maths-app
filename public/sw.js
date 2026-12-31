// The app used to save itself on the phone with a service worker. That was taken out on 31 December 2026.
// Phones that opened it before then still run the old one and ask for this file, so it must stay here:
// it deletes the saved copy, removes itself and opens the current app. Student progress is stored elsewhere and is not touched.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('gama-')) await caches.delete(k)
  await self.clients.claim()
  const open = await self.clients.matchAll({ type: 'window' })
  await self.registration.unregister()
  for (const c of open) c.navigate(c.url).catch(() => {})
})()))
