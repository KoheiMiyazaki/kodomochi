/* ==========================================================================
   こどもっち Service Worker (PWA強制クリーン更新・完全オフライン対応)
   ========================================================================== */
const CACHE_VERSION = 'kodomocchi-v1.1.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon.svg',
  './icon-maskable.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(async (cache) => {
        await Promise.all(
          CORE_ASSETS.map(async (assetUrl) => {
            try {
              const res = await fetch(assetUrl, { cache: 'reload' });
              if (res && res.ok) {
                await cache.put(assetUrl, res);
              }
            } catch {
              // fallback to cache.add if reload fetch fails
              await cache.add(assetUrl).catch(() => {});
            }
          })
        );
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION)
          .map((oldKey) => caches.delete(oldKey))
      ))
      .then(() => self.clients.claim())
      .then(async () => {
        const clientList = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
        for (const client of clientList) {
          client.postMessage({ type: 'SW_UPDATED', version: CACHE_VERSION });
        }
      })
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // 外部リソース（Google Fonts等）はキャッシュ優先＋オフライン時も安全にフォールバック
  if (url.origin !== self.location.origin) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      try {
        const networkRes = await fetch(request);
        if (networkRes && networkRes.status === 200) {
          const cache = await caches.open(CACHE_VERSION);
          await cache.put(request, networkRes.clone());
        }
        return networkRes;
      } catch {
        if (request.destination === 'style') {
          return new Response('', { status: 200, headers: { 'Content-Type': 'text/css' } });
        }
        return Response.error();
      }
    })());
    return;
  }

  // 同一オリジン（アプリ本体）：オンライン時は更新を即検知し、オフライン時は確実にキャッシュから返す
  event.respondWith((async () => {
    try {
      const networkResponse = request.mode === 'navigate'
        ? await fetch(request.url, { cache: 'no-store' })
        : await fetch(request, { cache: 'no-store' });

      if (networkResponse && networkResponse.status === 200) {
        const cache = await caches.open(CACHE_VERSION);
        await cache.put(request, networkResponse.clone());
      }
      return networkResponse;
    } catch {
      const cached = await caches.match(request, { ignoreSearch: true });
      if (cached) return cached;

      if (request.mode === 'navigate' || (request.headers.get('accept') || '').includes('text/html')) {
        const fallbackHtml = (await caches.match('./index.html')) || (await caches.match('./'));
        if (fallbackHtml) return fallbackHtml;
      }
      return Response.error();
    }
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
