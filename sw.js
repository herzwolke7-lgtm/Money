/**
 * Money 서비스워커 — PWA 설치용 (캐시 없음) · v60.
 *
 * 원칙: **캐시 전면 배제 (No-Cache Pass-through)**.
 *  - 실시간 주식·코인·잔고 사이트이므로 이전 버전 껍데기(index.html)가 브라우저에
 *    남아 숫자가 어긋나는 일을 원천 방지한다. 설치/활성화 때 남은 캐시를 모두 지운다.
 *  - 새 버전(sw.js 내용이 바뀜)은 곧바로 덮어쓰지 않고 '대기' 상태로 둔다.
 *    페이지가 새 버전을 감지하면 원탭 새로고침 배너를 띄우고, 사용자가 누르는 순간
 *    SKIP_WAITING 메시지로 활성화 → controllerchange → 한 번만 새로고침한다.
 *  - dashboard.html 내비게이션만 네트워크 우선(실패 시 캐시 폴백)으로 명시한다.
 *
 *  변경 이력(요약): v43 50건 업그레이드 · v46 모바일 스와이프 · v47~v52 대시보드 v2~v5
 *    · v60 (2026-12-19) 48건 대규모 업데이트 — 통합 코어·데이터 경량화·PWA 갱신 배너 안정화.
 */
const VERSION = "money-v60-nocache";

self.addEventListener("install", (e) => {
  // 새 버전은 '대기(waiting)'로 남아 페이지의 원탭 새로고침 배너를 기다린다.
  // (첫 설치처럼 기존 워커가 없을 때는 브라우저가 바로 활성화한다.)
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
  if (e.data && e.data.type === "VERSION") {
    try { e.ports && e.ports[0] && e.ports[0].postMessage({ version: VERSION }); } catch (err) {}
  }
});

// 내비게이션은 가로채지 않는다(브라우저/서버가 직접 처리 = 항상 최신).
// 예외: dashboard.html 만 네트워크 우선 + 캐시 폴백으로 명시한다.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (!req || req.method !== "GET") return;
  let path = "";
  try { path = new URL(req.url).pathname; } catch (err) { return; }
  if (!/\/dashboard(\.html)?$/.test(path)) return;
  e.respondWith(
    fetch(new Request(req, { cache: "no-store" }))
      .catch(() => caches.match(req).then((r) => r || Response.error()))
  );
});
