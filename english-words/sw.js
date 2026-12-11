/* 词源漫游 · Service Worker（离线优先） */
const VERSION = 'v1';
const CACHE = 'word-roam-' + VERSION;
const ASSETS = [
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon-180.png",
  "./Images/cover00225.jpeg",
  "./Images/image00208.jpeg",
  "./Images/image00209.jpeg",
  "./Images/image00210.jpeg",
  "./Images/image00211.jpeg",
  "./Images/image00212.gif",
  "./Images/image00213.gif",
  "./Images/image00214.jpeg",
  "./Images/image00215.jpeg",
  "./Images/image00216.jpeg",
  "./Images/image00217.jpeg",
  "./Images/image00218.jpeg",
  "./Images/image00219.jpeg",
  "./Images/image00220.gif",
  "./Images/image00221.jpeg",
  "./Images/image00222.gif",
  "./Images/image00223.jpeg",
  "./Images/image00224.jpeg"
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // 页面导航：联网优先（保证内容可更新），失败时回退到缓存的 index.html
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await fetch(req);
        if (res.ok) cache.put('./index.html', res.clone());
        return res;
      } catch (err) {
        const cached = await cache.match('./index.html');
        if (cached) return cached;
        return new Response('离线状态下暂时无法打开，请先联网访问一次。', {
          status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      }
    })());
    return;
  }

  // 其余静态资源：缓存优先，未命中再请求并写入缓存
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      return Response.error();
    }
  })());
});
