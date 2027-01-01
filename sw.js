const CACHE_NAME = "ielts-shenxian-v25";
const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/styles.css",
  "./js/app.js",
  "./js/tasks.js",
  "./js/ai.js",
  "./js/core.js",
  "./js/store.js",
  "./js/plan.js",
  "./js/plan-legacy.js",
  "./js/words.js",
  "./js/ui.js",
  "./js/charts.js",
  "./js/audio.js",
  "./js/recorder.js",
  "./js/content/index.js",
  "./js/content/listening.js",
  "./js/content/reading.js",
  "./js/content/writing.js",
  "./js/content/speaking.js",
  "./js/content/vocab.js",
  "./js/content/words.js",
  "./js/content/words-full.js",
  "./js/content/words-a.js",
  "./js/content/words-b.js",
  "./js/content/articles.js",
  "./js/content/mocks.js",
  "./js/content/papers.js",
  "./js/content/resources.js",
  "./js/content/booking.js",
  "./js/content/focus.js",
  "./js/content/strategies.js",
  "./js/content/exam.js",
  "./assets/butterfly.svg",
  "./assets/apple-touch-icon.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-512.png",
  "./assets/splash-1290x2796.png",
  "./assets/maps/garden.svg",
  "./assets/maps/town-centre.svg",
  "./assets/maps/library.svg",
  "./assets/audio/l1.m4a",
  "./assets/audio/l2.m4a",
  "./assets/audio/l3.m4a",
  "./assets/audio/l4.m4a",
  "./assets/audio/l5.m4a",
  "./assets/audio/l6.m4a",
  "./assets/audio/l7.m4a",
  "./assets/audio/l8.m4a"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const hadOldCache = keys.some((key) => key !== CACHE_NAME);
    await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
    // A cache from a previous version means this is an upgrade. Reload open
    // windows so they pick up the new HTML/JS instead of continuing to run the
    // old in-memory app after the new worker activates.
    if (hadOldCache) {
      const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      for (const client of windows) {
        if (typeof client.navigate !== "function") continue;
        // Do not await navigation here: waiting for the page inside activate can
        // deadlock while the new worker is still completing activation.
        client.navigate(client.url).catch(() => {});
      }
    }
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes("/api/")) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy)).catch(() => {});
        return response;
      }).catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      }).catch(() => new Response("", { status: 503, statusText: "offline" }));
    })
  );
});
