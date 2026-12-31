// Offline copy of the little books. Network first, so edits show up right away.
// Print PDFs under print/pdf/ are never listed here: they stay out of the offline cache.
const CACHE = "xiangxiang-little-v4";
const FILES = [
  "./",
  "style.css",
  "art.js",
  "fine.js",
  "extra_art.js",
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
  "audio/voice/bath_1.mp3",
  "audio/voice/bath_2.mp3",
  "audio/voice/bath_3.mp3",
  "audio/voice/bath_4.mp3",
  "audio/voice/bath_5.mp3",
  "audio/voice/bath_6.mp3",
  "audio/voice/bath_7.mp3",
  "audio/voice/fruits_1.mp3",
  "audio/voice/fruits_2.mp3",
  "audio/voice/fruits_3.mp3",
  "audio/voice/fruits_4.mp3",
  "audio/voice/fruits_5.mp3",
  "audio/voice/fruits_6.mp3",
  "audio/voice/fruits_7.mp3",
  "audio/voice/vehicles_1.mp3",
  "audio/voice/vehicles_2.mp3",
  "audio/voice/vehicles_3.mp3",
  "audio/voice/vehicles_4.mp3",
  "audio/voice/vehicles_5.mp3",
  "audio/voice/vehicles_6.mp3",
  "audio/voice/vehicles_7.mp3",
  "audio/voice/emotions_1.mp3",
  "audio/voice/emotions_2.mp3",
  "audio/voice/emotions_3.mp3",
  "audio/voice/emotions_4.mp3",
  "audio/voice/emotions_5.mp3",
  "audio/voice/emotions_6.mp3",
  "audio/voice/emotions_7.mp3",
  "audio/voice/seasons_1.mp3",
  "audio/voice/seasons_2.mp3",
  "audio/voice/seasons_3.mp3",
  "audio/voice/seasons_4.mp3",
  "audio/voice/seasons_5.mp3",
  "audio/voice/seasons_6.mp3",
  "audio/voice/seasons_7.mp3",
  "audio/voice/counting_1.mp3",
  "audio/voice/counting_2.mp3",
  "audio/voice/counting_3.mp3",
  "audio/voice/counting_4.mp3",
  "audio/voice/counting_5.mp3",
  "audio/voice/counting_6.mp3",
  "audio/voice/counting_7.mp3",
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
