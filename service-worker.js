self.addEventListener("install", event => {
  console.log("Service Worker 安裝中...");
});

self.addEventListener("activate", event => {
  console.log("Service Worker 啟用！");
});

self.addEventListener("fetch", event => {
  event.respondWith(fetch(event.request));
});