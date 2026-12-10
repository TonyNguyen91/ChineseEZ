/* Service Worker — chạy offline. Khi đổi bản app: tăng VERSION (cùng số với file VERSION). */
const VERSION = '1.9.0';
const CACHE = 'chineseez-' + VERSION;
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css',
  'img/landscape.svg', 'img/icon-192.png', 'img/icon-512.png', 'img/icon-maskable-512.png', 'img/apple-touch-icon.png',
  'js/data/course.js', 'js/data/course-hsk2.js', 'js/data/course-hsk3.js', 'js/data/lessons-extra.js', 'js/data/lessons-extra-hsk2.js', 'js/data/lessons-extra-hsk3.js', 'js/data/videos.js', 'js/data/pron.js', 'js/data/strokes.js',
  'js/pinyin.js', 'js/store.js', 'js/tts.js', 'js/sfx.js', 'js/characters.js',
  'js/exercises.js', 'js/review.js', 'js/speech.js', 'js/speak.js', 'js/video.js', 'js/writer.js', 'js/words.js', 'js/pron.js', 'js/app.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('chineseez-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => {
  if (e.data === 'skipWaiting') self.skipWaiting();
});

// Ưu tiên bộ nhớ đệm, không có thì lấy mạng rồi lưu lại
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match('index.html')))
  );
});
