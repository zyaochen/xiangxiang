// Offline copy of the little books. Network first, so edits show up right away.
// Print PDFs under print/pdf/ are never listed here: they stay out of the offline cache.
const CACHE = "xiangxiang-little-v3";
const FILES = [
  "./",
  "style.css",
  "art.js",
  "fine.js",
  "books.js",
  "app.js",
  "audio/domestic-cat.mp3",
  "audio/owl.mp3",
  "audio/chinese-edible-frog.mp3",
  "audio/voice/goodnight_1.mp3",
  "audio/voice/goodnight_2.mp3",
  "audio/voice/goodnight_3.mp3",
  "audio/voice/goodnight_4.mp3",
  "audio/voice/goodnight_5.mp3",
  "audio/voice/goodnight_6.mp3",
  "audio/voice/goodnight_7.mp3",
  "audio/voice/peekaboo_1.mp3",
  "audio/voice/peekaboo_2.mp3",
  "audio/voice/peekaboo_3.mp3",
  "audio/voice/peekaboo_4.mp3",
  "audio/voice/peekaboo_5.mp3",
  "audio/voice/peekaboo_6.mp3",
  "audio/voice/peekaboo_7.mp3",
  "audio/voice/myself_1.mp3",
  "audio/voice/myself_2.mp3",
  "audio/voice/myself_3.mp3",
  "audio/voice/myself_4.mp3",
  "audio/voice/myself_5.mp3",
  "audio/voice/myself_6.mp3",
  "audio/voice/myself_7.mp3",
  "audio/voice/myself_8.mp3",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("xiangxiang-little-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request, { ignoreSearch: true })));
});
