/* 채널 반응 · 아이콘 보드 · 오프라인 캐시 (앱 파일을 고치면 CACHE 버전을 올리세요) */
var CACHE = 'sns-stats-board-v17';
var ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './data.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(ASSETS); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function networkFirst(req, cacheKey) {
  return fetch(req).then(function (res) {
    if (res && res.ok) {
      var copy = res.clone();
      caches.open(CACHE).then(function (cache) { cache.put(cacheKey, copy); });
    }
    return res;
  }).catch(function () {
    return caches.match(cacheKey).then(function (cached) { return cached || Response.error(); });
  });
}

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 날짜별 데이터(data.json)는 항상 최신을 먼저 받아요 → 하루 업데이트가 바로 반영
  if (url.pathname.slice(-10) === '/data.json' || url.pathname === '/data.json') {
    event.respondWith(networkFirst(req, './data.json'));
    return;
  }

  // 페이지 열기: 네트워크 우선, 오프라인이면 캐시
  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req, './index.html'));
    return;
  }

  // 나머지 정적 파일: 캐시 우선
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;
      return fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      });
    })
  );
});
