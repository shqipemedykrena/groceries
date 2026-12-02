// Keeps the app's own files on the phone so it opens even with bad signal.
// Change VERSION when you publish new files, so phones pick up the update.
const VERSION = "v16";
const FILES = [
  "./", "index.html", "app.css", "app.js", "config.js", "manifest.webmanifest",
  "vendor/firebase-app.js", "vendor/firebase-app-check.js", "vendor/firebase-auth.js", "vendor/firebase-firestore.js",
  "fonts/figtree.woff2", "header.jpg", "banner-baby.jpg", "banner-fridge.jpg", "banner-cosmetics.jpg", "banner-fruit.jpg", "banner-veg.jpg", "banner-bread.jpg", "banner-dairy.jpg", "banner-meat.jpg", "banner-fish.jpg", "banner-frozen.jpg", "banner-pantry.jpg", "banner-drinks.jpg", "banner-snacks.jpg", "banner-house.jpg", "banner-other.jpg", "eagle-1.png", "eagle-2.png",
  "icon-180.png", "icon-192.png", "icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  // Only the app's own files are handled here; sign-in and database traffic go straight to Firebase.
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // Try the network first so updates show up; fall back to the saved copy.
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
