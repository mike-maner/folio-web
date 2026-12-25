const cache = "folio-1798238315566";
self.oninstall = (e) =>
  e.waitUntil(
    caches
      .open(cache)
      .then((c) =>
        c.addAll(["./","./android-version.json","./app.webmanifest","./bread.jpg","./icon.png","./icon.svg","./index.html","./lake.jpg","./small.png","./studio.jpg","./theme-start.js","./assets/ai-CDKnDOVk.js","./assets/index-Bv3S2vAx.js","./assets/index-D2YqJm64.css","./assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","./assets/inter-cyrillic-wght-normal-2agz58b6.woff2","./assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","./assets/inter-greek-wght-normal-Cya7PFu9.woff2","./assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","./assets/inter-latin-wght-normal-B-_oQOMI.woff2","./assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","./assets/rolldown-runtime-DUjHZjTj.js","./assets/src-Ddbt2wQ4.js","./ocr/eng.traineddata.gz","./ocr/tesseract-core-lstm.wasm.js","./ocr/worker.min.js"].map((path) => new Request(path, { cache: "reload" }))),
      )
      .then(() => self.skipWaiting()),
  );
self.onactivate = (e) => e.waitUntil(self.clients.claim());
self.onfetch = (e) => {
  if (
    e.request.url.startsWith(self.registration.scope) &&
    new URL(e.request.url).pathname != "/vault" &&
    e.request.method === "GET"
  )
    e.respondWith(
      caches.open(cache).then(async (c) => {
        if (e.request.mode === "navigate") {
          try {
            const response = await fetch(e.request, { cache: "no-store" });
            if (response.ok) return response;
          } catch {}
          return (await c.match("./")) || Response.error();
        }
        let r = await c.match(e.request, { ignoreSearch: true });
        if (r) return r;
        r = await fetch(e.request);
        if (r.ok && r.type === "basic") await c.put(e.request, r.clone());
        return r;
      }),
    );
};
