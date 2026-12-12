/**
 * Money 서비스워커 — PWA 설치용 (캐시 없음).
 *
 *  원칙: **캐시 전면 배제 (No-Cache Pass-through)**.
 *  - 실시간 주식·코인·잔고 사이트이므로 이전 버전 껍데기(index.html)가 브라우저에
 *    남아 숫자가 어긋나는 일을 원천 방지한다.
 *  - 설치 시 구버전 모든 캐시를 즉시 삭제하고, 모든 네트워크 요청은 캐시 없이 통과시킨다.
 */
const VERSION = "money-v13-nocache";

self.addEventListener("install", (e) => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});

// 모든 요청을 가로채지 않고 브라우저/서버가 직접 처리하게 한다 (HTML·JSON 캐시 0)
self.addEventListener("fetch", () => {});
