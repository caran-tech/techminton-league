/* 테크민턴 리그·대회 PWA 서비스 워커
   - 화면은 항상 네트워크에서 새로 받는다(대회 자료·Firebase는 실시간).
   - 인터넷이 끊겼을 때만 마지막으로 받아 둔 화면을 보여 준다. */
const CACHE = 'techminton-league-v34';
const SHELL = ['./', './index.html', './manifest.webmanifest', './manifest-qr.webmanifest', './manifest-court.webmanifest', './manifest-board.webmanifest', './icon-192.png', './icon-512.png', './icon-board-192.png', './icon-board-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()).catch(() => {}));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  /* Firebase(실시간 DB·SDK)는 서비스 워커를 거치지 않는다 */
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  e.respondWith(
    fetch(req)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
  );
});
