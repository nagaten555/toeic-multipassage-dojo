// オフラインでも使えるようにファイルをキャッシュ（問題を追加したら VERSION を上げる）
const VERSION = 'mpdojoF-2.44.0';
const FILES = ['./', './index.html', './sets.js', './sets-ja.js', './words.js', './words-ext.js', './syn.js', './hear-data.js', './words-f.js', './manifest.json', './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k.split('-')[0] === VERSION.split('-')[0]).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // ネット優先（最新の問題を取得）、オフライン時はキャッシュ
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
