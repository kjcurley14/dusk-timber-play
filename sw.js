/* Dusk Timber offline worker. Built by vite.config.ts from sw.template.js; do not edit dist/sw.js. */
const VERSION = "3fc83349e811";
const PRECACHE = [
  "./",
  "apple-touch-icon.png",
  "assets/index-AG-6gDex.css",
  "assets/index-mLQuGoqt.js",
  "favicon.svg",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "manifest.webmanifest",
  "sprites/bg.jpg",
  "sprites/branch.png",
  "sprites/chips/0.png",
  "sprites/chips/1.png",
  "sprites/chips/2.png",
  "sprites/chips/3.png",
  "sprites/jack-portrait.png",
  "sprites/jack/0.png",
  "sprites/jack/1.png",
  "sprites/jack/2.png",
  "sprites/jack/3.png",
  "sprites/jill-portrait.png",
  "sprites/jill/0.png",
  "sprites/jill/1.png",
  "sprites/jill/2.png",
  "sprites/jill/3.png",
  "sprites/tree.png"
];
const CACHE = `dusk-timber-${VERSION}`;
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith("dusk-timber-") && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  // The page: network first so a new build shows up, the cached page when offline.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() =>
        caches.match(new URL("./", self.location.href).href).then((hit) => hit || caches.match(request, { ignoreSearch: true })),
      ),
    );
    return;
  }

  const local = url.origin === self.location.origin;
  if (!local && !FONT_HOSTS.includes(url.hostname)) return;

  // Built files are hashed and sprites change only with a build: cache first.
  event.respondWith(
    caches.match(request, { ignoreSearch: local }).then(
      (hit) =>
        hit ||
        fetch(request).then((response) => {
          if (response.ok || response.type === "opaque") {
            const copy = response.clone();
            void caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        }),
    ),
  );
});
