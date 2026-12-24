/* Dusk Timber offline worker. Built by vite.config.ts from sw.template.js; do not edit dist/sw.js. */
const VERSION = "3e6bba9f7436";
const PRECACHE = [
  "./",
  "apple-touch-icon.png",
  "assets/index--ImHJB85.js",
  "assets/index-HSJdrY5n.css",
  "favicon.svg",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "manifest.webmanifest",
  "sprites/bg.jpg",
  "sprites/book/brute.webp",
  "sprites/book/herd.webp",
  "sprites/book/sprite.webp",
  "sprites/book/stag.webp",
  "sprites/book/stalker.webp",
  "sprites/book/treant.webp",
  "sprites/book/wailer.webp",
  "sprites/chips/0.png",
  "sprites/chips/1.png",
  "sprites/chips/2.png",
  "sprites/chips/3.png",
  "sprites/chips/4.png",
  "sprites/chips/5.png",
  "sprites/chips/6.png",
  "sprites/chips/7.png",
  "sprites/jack-portrait.webp",
  "sprites/jack/0.webp",
  "sprites/jack/1.webp",
  "sprites/jack/2.webp",
  "sprites/jack/3.webp",
  "sprites/jack/blade-0.png",
  "sprites/jack/blade-1.png",
  "sprites/jack/blade-2.png",
  "sprites/jack/blade-3.png",
  "sprites/jack/shirt-0.png",
  "sprites/jack/shirt-1.png",
  "sprites/jack/shirt-2.png",
  "sprites/jack/shirt-3.png",
  "sprites/jill-portrait.webp",
  "sprites/jill/0.webp",
  "sprites/jill/1.webp",
  "sprites/jill/2.webp",
  "sprites/jill/3.webp",
  "sprites/jill/blade-0.png",
  "sprites/jill/blade-1.png",
  "sprites/jill/blade-2.png",
  "sprites/jill/blade-3.png",
  "sprites/jill/shirt-0.png",
  "sprites/jill/shirt-1.png",
  "sprites/jill/shirt-2.png",
  "sprites/jill/shirt-3.png",
  "sprites/night/brute/claw-0.webp",
  "sprites/night/brute/claw-1.webp",
  "sprites/night/brute/hit-0.webp",
  "sprites/night/brute/walk-0.webp",
  "sprites/night/herd/claw-0.webp",
  "sprites/night/herd/claw-1.webp",
  "sprites/night/herd/hit-0.webp",
  "sprites/night/herd/walk-0.webp",
  "sprites/night/sprite/claw-0.webp",
  "sprites/night/sprite/claw-1.webp",
  "sprites/night/sprite/hit-0.webp",
  "sprites/night/sprite/walk-0.webp",
  "sprites/night/stag/claw-0.webp",
  "sprites/night/stag/claw-1.webp",
  "sprites/night/stag/hit-0.webp",
  "sprites/night/stag/walk-0.webp",
  "sprites/night/stalker/claw-0.webp",
  "sprites/night/stalker/claw-1.webp",
  "sprites/night/stalker/hit-0.webp",
  "sprites/night/stalker/walk-0.webp",
  "sprites/night/treant/claw-0.webp",
  "sprites/night/treant/claw-1.webp",
  "sprites/night/treant/hit-0.webp",
  "sprites/night/treant/walk-0.webp",
  "sprites/night/wailer/claw-0.webp",
  "sprites/night/wailer/claw-1.webp",
  "sprites/night/wailer/hit-0.webp",
  "sprites/night/wailer/walk-0.webp",
  "sprites/props/axe-head.webp",
  "sprites/props/axe.webp",
  "sprites/props/bait.webp",
  "sprites/props/ballista.webp",
  "sprites/props/bonfire.webp",
  "sprites/props/brazier.webp",
  "sprites/props/cabin-window.webp",
  "sprites/props/log-trap.webp",
  "sprites/props/palisade.webp",
  "sprites/props/pit.webp",
  "sprites/props/spikes.webp",
  "sprites/props/torch.webp",
  "sprites/props/watchtower.webp",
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
