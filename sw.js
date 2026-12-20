/**
 * Money 서비스워커 — PWA (v65 · 2026-12-20 투명 패널·모바일 복구).
 *
 * 원칙: 실시간 잔고 사이트이므로 **네트워크 우선 + 캐시는 오프라인 폴백 전용**.
 *  - 내비게이션: 네트워크 우선 → 실패 시 캐시(index/dashboard) → 마지막 수단 offline.html.
 *  - 청크(chunks/*)/JSON 데이터: 네트워크 우선, 성공분만 런타임 캐시(money-rt-v61)에 보관해
 *    오프라인일 때 그대로 보여 준다. 실패한 JSON·청크는 재시도 큐(retry queue)에 넣어
 *    'online' 이벤트·다음 요청 때 자동으로 다시 받는다.
 *  - 새 버전은 대기 → 페이지의 원탭 새로고침 배너(SKIP_WAITING) → 한 번만 새로고침.
 */
const VERSION = "money-v65-nocache";
const RT_CACHE = "money-rt-" + VERSION;
const RETRY_KEY = "money-sw-retry-v61";

self.addEventListener("install", (e) => {
  self.skipWaiting && undefined; // 대기 상태 유지(파일이 바뀌면 waiting → 페이지 배너)
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== RT_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
  if (e.data && e.data.type === "VERSION") {
    try { e.ports && e.ports[0] && e.ports[0].postMessage({ version: VERSION }); } catch (err) {}
  }
  if (e.data && e.data.type === "RETRY_NOW") e.waitUntil(retryQueue());
});

function readRetry() {
  return caches.open(RT_CACHE).then((c) => c.match("__retry__").then((r) => r ? r.json() : [])).catch(() => []);
}
function writeRetry(list) {
  return caches.open(RT_CACHE).then((c) => c.put("__retry__", new Response(JSON.stringify(list.slice(-20)), { headers: { "Content-Type": "application/json" } }))).catch(() => {});
}
function queueRetry(req) {
  return readRetry().then((list) => {
    if (!list.includes(req.url)) list.push(req.url);
    return writeRetry(list);
  });
}
function retryQueue() {
  return readRetry().then((list) => Promise.all(list.map((url) =>
    fetch(new Request(url, { cache: "no-store" }))
      .then((r) => {
        if (!r.ok) throw new Error("retry " + r.status);
        return caches.open(RT_CACHE).then((c) => c.put(url, r.clone()));
      }).catch(() => null)
  ))).then((res) => {
    const failed = (res || []).filter((x) => x === null).length;
    if (!failed) return writeRetry([]);
    return null;
  }).catch(() => {});
}

self.addEventListener("sync", (e) => { if (e.tag === "money-retry") e.waitUntil(retryQueue()); });

function isDataOrChunk(url) {
  return /\/chunks\/|\.json(\?|$)|money-app\.js|money-core\.js|dashboard-app\.js|\.css(\?|$)/.test(url);
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (!req || req.method !== "GET") return;
  let u;
  try { u = new URL(req.url); } catch (err) { return; }
  if (u.origin !== self.location.origin && !/cdn\.jsdelivr\.net/.test(u.host)) return;

  // 1) 내비게이션 — 네트워크 우선, 오프라인 폴백(캐시 → offline.html)
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(new Request(req, { cache: "no-store" }))
        .then((r) => {
          if (r && r.ok) { const cp = r.clone(); caches.open(RT_CACHE).then((c) => c.put(req, cp)).catch(() => {}); }
          return r;
        })
        .catch(() => caches.match(req, { ignoreSearch: true })
          .then((r) => r || caches.match("./index.html"))
          .then((r) => r || caches.match("./offline.html"))
          .then((r) => r || new Response("오프라인", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } })))
    );
    return;
  }

  // 2) 청크·데이터·스크립트 — 네트워크 우선 + 런타임 캐시 폴백 + 재시도 큐
  if (isDataOrChunk(u.pathname)) {
    e.respondWith(
      fetch(req).then((r) => {
        if (r && r.ok) { const cp = r.clone(); caches.open(RT_CACHE).then((c) => c.put(req.url, cp)).catch(() => {}); }
        return r;
      }).catch(() =>
        caches.match(req.url, { ignoreSearch: true }).then((hit) => {
          if (hit) return hit;
          queueRetry(req);
          if (/\.json(\?|$)/.test(u.pathname + "?")) {
            return new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } });
          }
          return new Response("/* offline: 재연결 시 자동 재시도 */", { status: 503 });
        })
      )
    );
  }
});

self.addEventListener("online", () => { /* 페이지 쪽 리프레시가 재연결을 처리한다 */ });
