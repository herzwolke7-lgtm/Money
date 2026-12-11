/**
 * Money 서비스워커 — 홈 화면 앱(PWA)용.
 *
 *  원칙: **네트워크 우선(Network-First)**. 온라인일 때는 언제나 서버에서 새로 받는다.
 *  - index.html·아이콘·manifest 같은 껍데기만 캐시에 남겨 오프라인에서 열리게 한다.
 *  - .json(1분·5초 실시간 데이터)은 **절대 캐시하지 않는다** — 오래된 잔고가 화면에 갇히면
 *    숫자를 믿을 수 없게 된다.
 *  - 다른 출처(시세 Worker·OKX·네이버·폰트 CDN)는 가로채지 않고 그대로 통과시킨다.
 */
const VERSION = "money-v4-2026-12-11-r2";
const CORE = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(VERSION)
      .then((c) => Promise.all(CORE.map((u) => c.add(new Request(u, { cache: "reload" })).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});

function cacheable(url) {
  // 실시간 데이터는 캐시 금지 대상이다.
  return !/\.json$/i.test(url.pathname) && !/\.jsonl$/i.test(url.pathname);
}

async function networkFirst(req) {
  const cache = await caches.open(VERSION);
  try {
    const res = await fetch(req, { cache: "no-store" });
    if (res && res.ok && cacheable(new URL(req.url))) {
      cache.put(req, res.clone()).catch(() => {});
    }
    return res;
  } catch (err) {
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    if (req.mode === "navigate") {
      const shell = await cache.match("./index.html", { ignoreSearch: true });
      if (shell) return shell;
    }
    throw err;
  }
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // 다른 서비스는 손대지 않는다
  e.respondWith(networkFirst(req));
});
