// 앱 껍데기만 캐시(오프라인에서도 마지막으로 본 내용이 열리도록). 데이터는 항상 네트워크 우선.
const C = 'seojae-shell-v2';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'icon.svg', 'manifest.webmanifest']))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('data')) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { caches.open(C).then(c => c.put(e.request, r.clone())); return r; }).catch(() => caches.match(e.request)));
});
