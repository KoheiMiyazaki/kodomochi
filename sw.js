/* ==========================================================================
   こどもっち Service Worker (PWA強制クリーン更新・完全オフライン対応)
   ========================================================================== */
const CACHE_VERSION = 'kodomocchi-v1.8.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon.svg',
  './icon-maskable.svg',
  './audio/peekaboo_wait.mp3',
  './audio/peekaboo_bear.mp3',
  './audio/peekaboo_rabbit.mp3',
  './audio/peekaboo_cat.mp3',
  './audio/peekaboo_panda.mp3',
  './audio/peekaboo_frog.mp3',
  './audio/egg_chick.mp3',
  './audio/egg_dinosaur.mp3',
  './audio/egg_apple.mp3',
  './audio/egg_strawberry.mp3',
  './audio/egg_rabbit.mp3',
  './audio/egg_penguin.mp3',
  './audio/egg_turtle.mp3',
  './audio/egg_banana.mp3',
  './audio/egg_pig.mp3',
  './audio/egg_rocket.mp3',
  './audio/complete_thanks.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(async (cache) => {
        await Promise.all(
          CORE_ASSETS.map(async (assetUrl) => {
            try {
              const res = await fetch(assetUrl, { cache: 'reload' });
              if (!res || !res.ok || res.redirected) return;
              const ct = (res.headers.get('content-type') || '').toLowerCase();
              // Viteビルド環境(dist)で存在しないJS/CSSにHTMLフォールバックが返る場合はキャッシュしない
              if ((assetUrl.endsWith('.js') || assetUrl.endsWith('.css')) && ct.includes('text/html')) {
                return;
              }
              await cache.put(assetUrl, res);
            } catch {
              // ignore unavailable optional root asset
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

function shouldBypassSW(url) {
  const p = url.pathname;
  return (
    p.startsWith('/__') ||
    p.startsWith('/_aistudio') ||
    p.startsWith('/@vite') ||
    p.startsWith('/@fs') ||
    p.startsWith('/@id') ||
    p.startsWith('/node_modules')
  );
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin === self.location.origin && shouldBypassSW(url)) {
    return;
  }

  // 外部リソース（Google Fonts等）はキャッシュ優先＋オフライン時も安全にフォールバック
  if (url.origin !== self.location.origin) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      try {
        const networkRes = await fetch(request);
        if (networkRes && networkRes.status === 200 && !networkRes.redirected) {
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

  // 同一オリジン（アプリ本体）：リダイレクト応答はそのままブラウザへ委譲し、オフライン時はキャッシュを返す
  event.respondWith((async () => {
    const isNavigate = request.mode === 'navigate';
    try {
      const networkResponse = isNavigate
        ? await fetch(request.url, { cache: 'no-store', credentials: 'same-origin', redirect: 'manual' })
        : await fetch(request, { cache: 'no-store' });

      // 認証や末尾スラッシュ等のリダイレクト(opaqueredirect)はブラウザに処理させる
      if (networkResponse.type === 'opaqueredirect' || (networkResponse.status >= 300 && networkResponse.status < 400)) {
        return networkResponse;
      }

      if (networkResponse.ok && !networkResponse.redirected) {
        const ct = (networkResponse.headers.get('content-type') || '').toLowerCase();
        const isAssetReq =
          url.pathname.endsWith('.js') ||
          url.pathname.endsWith('.css') ||
          url.pathname.endsWith('.svg') ||
          url.pathname.endsWith('.mp3');
        if (!(isAssetReq && ct.includes('text/html'))) {
          const cache = await caches.open(CACHE_VERSION);
          await cache.put(request, networkResponse.clone());
        }
      }
      return networkResponse;
    } catch {
      const cached = await caches.match(request, { ignoreSearch: true });
      if (cached) return cached;

      if (isNavigate || (request.headers.get('accept') || '').includes('text/html')) {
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
