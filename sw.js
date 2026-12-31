// Dual-cache Service Worker for Xiangxiang Hub root (/xiangxiang/).
// SHELL_CACHE updates cleanly on deploy; MEDIA_CACHE persists offline voice & audio across updates.
const SHELL_CACHE = "xiangxiang-hub-shell-v9";
const MEDIA_CACHE = "xiangxiang-hub-media-v1";

const SHELL_URLS = [
  "./",
  "./app.html",
  "./index.html",
  "./home-minimal.js",
  "./library.html",
  "./hub-games.js",
  "./manifest.json",
  "./icon.svg",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./assets/bedtime-cover.webp",
  "./shared/xx_core.css",
  "./shared/xx_core.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (k) =>
                k.startsWith("xiangxiang-hub-") &&
                k !== SHELL_CACHE &&
                k !== MEDIA_CACHE
            )
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes("/print/pdf/")) return;

  const isMedia =
    url.pathname.includes("/audio/") ||
    url.pathname.includes("/assets/audio/") ||
    url.pathname.endsWith(".mp3") ||
    url.pathname.endsWith(".webp");

  if (isMedia) {
    event.respondWith(
      caches.open(MEDIA_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res.ok) cache.put(req, res.clone());
            return res;
          });
        })
      )
    );
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const clone = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put(req, clone));
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match("./index.html")))
  );
});
