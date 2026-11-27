/*
 * 自毁型 Service Worker（Kill-Switch）：
 * 用于自动接管并注销根作用域 `/` 下遗留的旧版 Service Worker 及其缓存，
 * 确保曾访问过旧站点的浏览器自动恢复加载最新的 kikock OS。
 */
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.registration.unregister())
  );
});
