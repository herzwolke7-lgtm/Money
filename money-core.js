/* ════════════════════════════════════════════════════════════════════════
   Money 공통 코어 — index.html · dashboard.html 이 함께 쓰는 한 벌의 규칙.
     · 5계좌 매도비용률(수수료·거래세)과 순손익·수익률 산식
     · 숫자·금액 포맷 (두 화면이 같은 문자열을 만들게)
     · 테마·프라이버시 상태 키(한 곳에서 읽고 한 곳에 저장 — 화면 이동에도 유지)
   두 화면이 같은 파일을 읽으므로 1원 오차가 생길 자리가 없다.
   ════════════════════════════════════════════════════════════════════════ */
(function (global) {
  "use strict";
  var MC = {};

  /* ── 매도비용(수수료+거래세) 모델 ──────────────────────────────────────
     평가손익 = '지금 팔면 실현되는 손익' — 매도 수수료·거래세를 뺀 순액.
       키움 일반 국내주식 : 증권거래세 0.05% + 농특세 0.15% + 매도수수료 0.015% = 0.215%
       키움 일반 ETF      : 거래세 0%(ETF 면세) + 매도수수료 0.015%
       키움 ISA·토스 연금 : 국내상장 ETF → 매도수수료 0.015%
       미래에셋           : 미국주식 온라인 매도 0.25% (SEC Fee·환전 스프레드는 뺀 값)
       OKX                : 테이커 0.05% (선물 청산 — 지금은 포지션 없음)
     키움 API 는 평가손익에 매도비용을 이미 넣어 준다(내재 ~0.23%) — 기준가에서는 원본 pl 을 그대로 쓴다. */
  MC.FEE = { krStock: 0.00215, krEtf: 0.00015, usStock: 0.0025, okx: 0.0005 };
  MC.ETF_NAME = /^(TIGER|KODEX|ACE|SOL|PLUS|RISE|KB|HANARO|ARIRANG|TIMEFOLIO|TREX|FOCUS|히어로즈|마이다스|파워|WON|SUN|BNK|에스앤피)/;
  MC.NET_SRC = { kiwoom: true, isa: false, toss: false, mirae: false };   // 원본 pl 에 매도비용이 들어 있는 계좌
  MC.normAcct = function (k) { return k === "kiwoom_isa" ? "isa" : k; };
  MC.feeRateOf = function (acct, name) {
    var a = MC.normAcct(acct);
    if (a === "kiwoom") return MC.ETF_NAME.test(String(name || "")) ? MC.FEE.krEtf : MC.FEE.krStock;
    if (a === "isa" || a === "toss") return MC.FEE.krEtf;
    if (a === "mirae") return MC.FEE.usStock;
    return MC.FEE.okx;
  };
  MC.isNetSrc = function (acct) { return !!MC.NET_SRC[MC.normAcct(acct)]; };
  /* 지금 팔면 내는 매도비용 (원 단위 반올림) */
  MC.sellFee = function (px, qty, acct, name) {
    return Math.round((Number(px) || 0) * (Number(qty) || 0) * MC.feeRateOf(acct, name));
  };
  /* 순손익: 기준가(pl0)에서 시세 변동분(evlt-evlt0)을 더하고 매도비용 변동분(fee-fee0)을 뺀다.
     매도비용이 원본에 이미 들어 있는 계좌(키움 일반)는 비용을 다시 빼지 않는다. */
  MC.netPlOf = function (o) {
    var pl0 = Number(o.pl0) || 0, evlt = Number(o.evlt) || 0, evlt0 = Number(o.evlt0) || 0;
    var fee = Number(o.fee) || 0, fee0 = Number(o.fee0) || 0;
    return (MC.isNetSrc(o.acct) ? pl0 : pl0 - fee0) + (evlt - evlt0) - (fee - fee0);
  };
  /* 수익률 = 손익 ÷ 매입금액 (소수 둘째 자리) — 두 화면이 같은 식을 쓴다. */
  MC.retPct = function (pl, buy) { return buy ? +(((Number(pl) || 0) / Number(buy)) * 100).toFixed(2) : 0; };

  /* ── 숫자 포맷 ─────────────────────────────────────────────────────── */
  MC.num = function (v) { var n = Number(v); return isFinite(n) ? n : 0; };
  MC.loc = function (v) { return Math.round(MC.num(v)).toLocaleString("ko-KR"); };
  MC.loc2 = function (v) { return MC.num(v).toLocaleString("ko-KR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  MC.f0 = function (v) { return MC.loc(v); };
  /* 부호 있는 정수 — minusGlyph 를 바꾸면 화면별 기호(−/+/-)를 유지한다 */
  MC.signedInt = function (v, minusGlyph) {
    var n = Math.round(MC.num(v));
    return (n > 0 ? "+" : n < 0 ? (minusGlyph == null ? "-" : minusGlyph) : "") + Math.abs(n).toLocaleString("ko-KR");
  };
  MC.fw = function (v) { return MC.signedInt(v, "\u2212"); };
  MC.fp = function (v, d) {
    var n = MC.num(v), a = Math.abs(n).toFixed(d == null ? 2 : d);
    return (n > 0 ? "+" : n < 0 ? "\u2212" : "") + a + "%";
  };
  MC.fq = function (v) { return MC.loc2(v); };
  /* index.html 의 fmtKrw: "+1,234원" · "-1,234원" · "0원" */
  MC.fmtKrw = function (n) {
    var v = Number(n) || 0;
    return (v > 0 ? "+" : "") + Math.round(v).toLocaleString() + "원";
  };
  MC.fmtPct = function (p) {
    var n = Number(p) || 0;
    return (n > 0 ? "+" : "") + n.toFixed(2) + "%";
  };
  MC.fmtUsd = function (n) {
    var v = Number(n) || 0, sign = v > 0 ? "+" : v < 0 ? "-" : "";
    return sign + "$" + Math.abs(v).toFixed(2);
  };
  MC.fmtQty = function (q) {
    var n = Number(q) || 0;
    if (Number.isInteger(n)) return n.toLocaleString();
    return n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 });
  };
  MC.fmtPx = function (v, maxSmall) {
    var n = Number(v) || 0, a = Math.abs(n);
    if (a >= 1000) return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
    if (a >= 1) return n.toLocaleString(undefined, { maximumFractionDigits: 3 });
    if (a >= 0.01) return n.toLocaleString(undefined, { maximumFractionDigits: 4 });
    return n.toLocaleString(undefined, { maximumFractionDigits: maxSmall == null ? 8 : maxSmall });
  };
  MC.fmtAsOf = function (s) {
    var m = String(s || "").match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
    if (!m) return String(s || "");
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    var wd = ["일", "월", "화", "수", "목", "금", "토"][d.getDay()];
    return m[1] + ". " + m[2] + ". " + m[3] + " " + wd + " " + m[4] + ":" + m[5];
  };
  MC.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  };

  /* ── 테마 상태 — 한 키로 통일 (기존 money.theme → money-theme 이전) ──── */
  MC.THEME_KEY = "money-theme";
  MC.THEME_LEGACY = ["money.theme"];
  MC.migrate = function (canon, legacy) {
    try {
      var cur = localStorage.getItem(canon);
      if (cur != null && cur !== "") return cur;
      for (var i = 0; i < legacy.length; i++) {
        var old = localStorage.getItem(legacy[i]);
        if (old != null && old !== "") { localStorage.setItem(canon, old); return old; }
      }
    } catch (e) { MC.warn("money-core.js:111 global", e); }
    return null;
  };
  MC.themeGet = function () {
    var v = MC.migrate(MC.THEME_KEY, MC.THEME_LEGACY);
    return (v === "light" || v === "dark") ? v : null;
  };
  MC.themeSet = function (t) {
    if (t !== "light" && t !== "dark") return;
    try {
      localStorage.setItem(MC.THEME_KEY, t);
      MC.THEME_LEGACY.forEach(function (k) { try { localStorage.setItem(k, t); } catch (e) { MC.warn("money-core.js:122 global", e); } });
    } catch (e) { MC.warn("money-core.js:123 global", e); }
  };

  /* ── 프라이버시(금액 가리기) — 한 키로 통일 (money.pv.v1, "1"/"0") ───── */
  MC.PV_KEY = "money.pv.v1";
  MC.PV_LEGACY = ["money.privacy.v1", "money.pv"];
  MC.pvGet = function () {
    try {
      var v = localStorage.getItem(MC.PV_KEY);
      if (v === "1" || v === "0") return v === "1";
      if (localStorage.getItem("money.privacy.v1") === "on") return true;
      if (localStorage.getItem("money.privacy.v1") === "off") return false;
      if (localStorage.getItem("money.pv") === "1") return true;
    } catch (e) { MC.warn("money-core.js:136 global", e); }
    return false;
  };
  MC.pvSet = function (on) {
    try {
      localStorage.setItem(MC.PV_KEY, on ? "1" : "0");
      localStorage.setItem("money.privacy.v1", on ? "on" : "off");
    } catch (e) { MC.warn("money-core.js:143 global", e); }
  };


  /* 조용한 경고 수집 — 콘솔을 더럽히지 않고 window.__jsWarn 에만 남긴다(하네스·진단용). */
  MC.warn = function () {
    var g = global;
    g.__jsWarn = g.__jsWarn || [];
    if (g.__jsWarn.length >= 100) return;
    var parts = [];
    for (var i = 0; i < arguments.length; i++) {
      var a = arguments[i];
      parts.push(a && a.message ? a.message : String(a));
    }
    g.__jsWarn.push(parts.join(" "));
  };


  /* ── 단일 타이머 스케줄러 ─────────────────────────────────────────────
     페이지의 모든 반복 작업(시계·시세 폴링·카운트다운·상태 점검 …)을 한 틱 위에서 돌린다.
     · 한 개의 네이티브 setInterval(100ms)만 쓰고, 각 작업은 자기 주기(ms)가 되면 실행한다.
     · document.hidden 이면 반복 작업을 쉬고, 다시 보이면 즉시 한 번 따라잡는다.
     · MC.timers 로 등록된 작업 목록·마지막 실행 시각을 들여다볼 수 있다(진단·검증용). */
  MC.timers = [];
  MC._tickTimer = null;
  MC.every = function (name, ms, fn, opts) {
    opts = opts || {};
    var t = { name: name, ms: Math.max(50, Number(ms) || 1000), fn: fn, last: 0, running: false, dead: false, hidden: opts.hidden === true };
    MC.timers.push(t);
    MC._ensureTick();
    return t;
  };
  MC.offTimer = function (t) {
    if (!t) return;
    if (typeof t === "string") { MC.timers.forEach(function (x) { if (x.name === t) x.dead = true; }); return; }
    t.dead = true;
  };
  MC._pulse = function (force) {
    var now = Date.now(), hidden = document.hidden;
    var list = MC.timers;
    for (var i = list.length - 1; i >= 0; i--) {
      if (list[i].dead) { list.splice(i, 1); continue; }
    }
    for (var j = 0; j < list.length; j++) {
      var t = list[j];
      if (t.running) continue;
      if (hidden && !t.hidden) continue;
      if (!force && now - t.last < t.ms) continue;
      t.last = now; t.running = true;
      try { t.fn(); } catch (e) { MC.warn("timer " + t.name, e); } finally { t.running = false; }
    }
    if (!MC.timers.length && MC._tickTimer) { clearInterval(MC._tickTimer); MC._tickTimer = null; }
  };
  MC._ensureTick = function () {
    if (MC._tickTimer) return;
    MC._tickTimer = setInterval(function () { MC._pulse(false); }, 100);
    if (!MC._visBound) {
      MC._visBound = true;
      document.addEventListener("visibilitychange", function () { if (!document.hidden) MC._pulse(true); });
    }
  };

  /* ── 부팅 단계 등록 ──────────────────────────────────────────────────
     화면 곳곳에 흩어져 있던 DOMContentLoaded 리스너·boot() 함수들을 한 스케줄러로 모은다.
     각 모듈은 자기 준비 단계를 이름·지연(ms)과 함께 등록만 하고, 실제 실행은 여기서 한 번에 한다. */
  MC.bootSteps = [];
  MC._booted = false;
  MC._runStep = function (step) {
    var run = function () {
      if (step.done) return;
      step.done = true;
      try { step.fn(); } catch (e) { MC.warn("boot " + step.name, e); }
    };
    if (step.delay > 0) setTimeout(run, step.delay); else run();
  };
  MC.registerBoot = function (name, fn, delay) {
    var step = { name: name, fn: fn, delay: delay || 0, done: false };
    MC.bootSteps.push(step);
    if (MC._booted) MC._runStep(step);
  };
  MC.registerLoad = function (name, fn) {
    var wrap = function () { try { fn(); } catch (e) { MC.warn("load " + name, e); } };
    if (document.readyState === "complete") setTimeout(wrap, 0);
    else window.addEventListener("load", wrap, { once: true });
  };
  /* 자료 파일(worklog.json 등)을 부팅 전에 기다린다 — 늦어도 2.5초 뒤엔 화면을 띄운다. */
  MC.bootWaiters = [];
  MC.waitBoot = function (p) { MC.bootWaiters.push(Promise.resolve(p).catch(function (er) { MC.warn("promise catch", er); })); };
  MC._runBoot = function () {
    if (MC._booted) return;
    MC._booted = true;
    var start = function () {
      MC.bootSteps.slice().sort(function (a, b) { return (a.delay || 0) - (b.delay || 0); }).forEach(MC._runStep);
    };
    if (!MC.bootWaiters.length) return start();
    var done = false;
    var go = function () { if (done) return; done = true; start(); };
    Promise.all(MC.bootWaiters).then(go, go);
    setTimeout(go, 2500);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", MC._runBoot, { once: true });
  else MC._runBoot();

  /* ══════════════════════════════════════════════════════════════════════
     v61 공통 — 안전 저장소 · 인앱 알림 · API 타임아웃/재시도/서킷브레이커 ·
     부분 패치 헬퍼 · 진단 패널 · 키보드 단축키 안내 · 포커스 트랩
     ══════════════════════════════════════════════════════════════════════ */
  MC.store = {
    get: function (k, d) {
      try { var v = localStorage.getItem(k); return v == null ? (d === undefined ? null : d) : v; }
      catch (e) { MC.warn("store get", e); return d === undefined ? null : d; }
    },
    set: function (k, v) {
      try { localStorage.setItem(k, v); return true; }
      catch (e) { MC.warn("store set (quota/private)", e); return false; }
    },
    remove: function (k) {
      try { localStorage.removeItem(k); return true; }
      catch (e) { MC.warn("store remove", e); return false; }
    },
    json: function (k, d) {
      var v = MC.store.get(k);
      if (v == null) return d;
      try { return JSON.parse(v); } catch (e) { MC.warn("store json", e); return d; }
    }
  };

  /* 이전 innerHTML 과 같으면 다시 쓰지 않는다 — 5초 시세 틱의 재파싱·깜빡임 방지 */
  MC.html = function (el, html) {
    if (!el) return false;
    if (el.__mcH === html) return false;
    el.__mcH = html;
    el.innerHTML = html;
    return true;
  };

  /* 인앱 모달(alert/confirm 대체) — 브라우저 기본 창을 쓰지 않는다 */
  MC.ui = (function () {
    function ov() {
      var o = document.getElementById("mcUiVeil");
      if (o) return o;
      o = document.createElement("div");
      o.id = "mcUiVeil";
      o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true");
      o.style.cssText = "position:fixed;inset:0;z-index:var(--z-toast,130);display:flex;align-items:center;justify-content:center;background:rgba(10,12,18,.46);padding:18px;";
      document.body.appendChild(o);
      o.addEventListener("click", function (e) { if (e.target === o && o.__cancel) o.__cancel(); });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && o.style.display !== "none") { if (o.__cancel) o.__cancel(); else o.style.display = "none"; }
      });
      return o;
    }
    function box(title, msg, buttons) {
      var o = ov();
      o.innerHTML = '<div style="max-width:360px;width:100%;background:var(--surface,#fff);color:var(--ink,#17150f);border-radius:14px;padding:18px 18px 14px;box-shadow:0 18px 48px rgba(0,0,0,.28);font-family:inherit">'
        + '<div style="font-size:13px;font-weight:800;margin-bottom:6px">' + MC.esc(title) + '</div>'
        + '<div style="font-size:13px;line-height:1.55;color:var(--ink-2,#55514a);white-space:pre-wrap">' + MC.esc(msg) + '</div>'
        + '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px"></div></div>';
      var row = o.firstChild.lastChild;
      buttons.forEach(function (b) {
        var btn = document.createElement("button");
        btn.type = "button"; btn.textContent = b.label;
        btn.style.cssText = "font-size:12px;font-weight:700;padding:8px 14px;border-radius:9px;border:1px solid var(--line-2,#ddd);background:" + (b.primary ? "var(--accent,#232B4A)" : "transparent") + ";color:" + (b.primary ? "#fff" : "var(--ink,#17150f)") + ";cursor:pointer";
        btn.onclick = function () { o.style.display = "none"; o.__cancel = null; if (b.onClick) b.onClick(); };
        row.appendChild(btn);
      });
      o.style.display = "flex";
      return o;
    }
    return {
      alert: function (msg, title) { return box(title || "안내", String(msg), [{ label: "확인", primary: true }]); },
      confirm: function (msg, onOk, onCancel, title) {
        var o = box(title || "확인", String(msg), [
          { label: "취소", onClick: onCancel },
          { label: "확인", primary: true, onClick: onOk }
        ]);
        o.__cancel = function () { o.style.display = "none"; o.__cancel = null; if (onCancel) onCancel(); };
        return o;
      },
      close: function () { var o = document.getElementById("mcUiVeil"); if (o) o.style.display = "none"; }
    };
  })();

  /* 외부 API 공통 — 타임아웃 · 지수 백오프 재시도 · 서킷브레이커 · 지연 통계 */
  MC.apiState = {};
  MC.apiStats = { calls: 0, ok: 0, fail: 0, lastMs: 0, byHost: {} };
  MC.apiFetch = function (url, opts, cfg) {
    cfg = cfg || {};
    var timeout = cfg.timeout || 8000, retries = cfg.retries == null ? 1 : cfg.retries;
    var host = "self";
    try { host = new URL(url, location.href).host; } catch (e) { MC.warn("apiFetch url", e); }
    var st = MC.apiState[host] || (MC.apiState[host] = { fail: 0, openUntil: 0, hit: 0 });
    var hs = MC.apiStats.byHost[host] || (MC.apiStats.byHost[host] = { calls: 0, ok: 0, fail: 0, ms: 0 });
    if (st.openUntil > Date.now()) {
      st.hit++;
      MC.warn("circuit-open " + host);
      return Promise.reject(new Error("circuit-open:" + host));
    }
    function once(attempt) {
      var ctl = (typeof AbortController !== "undefined") ? new AbortController() : null;
      var o = {}; for (var k in (opts || {})) o[k] = opts[k];
      if (ctl) o.signal = ctl.signal;
      var t0 = Date.now();
      var tm = setTimeout(function () { try { if (ctl) ctl.abort(); } catch (e) { MC.warn("abort", e); } }, timeout);
      hs.calls++; MC.apiStats.calls++;
      return fetch(url, o).then(function (r) {
        clearTimeout(tm);
        if (!r.ok) throw new Error("http " + r.status);
        st.fail = 0; hs.ok++; MC.apiStats.ok++;
        hs.ms = Date.now() - t0; MC.apiStats.lastMs = hs.ms;
        return r;
      }).catch(function (e) {
        clearTimeout(tm);
        hs.fail++; MC.apiStats.fail++;
        if (attempt < retries) {
          var wait = 300 * Math.pow(2, attempt);
          return new Promise(function (res) { setTimeout(res, wait); }).then(function () { return once(attempt + 1); });
        }
        st.fail++;
        if (st.fail >= 3) { st.openUntil = Date.now() + 30000; st.fail = 0; }
        throw e;
      });
    }
    return once(0);
  };

  /* 진단 패널 (window.__diag) — 경고 · API 지연 · 캐시/전송량 · 청크 상태 */
  MC.diagData = function () {
    var res = (performance && performance.getEntriesByType) ? performance.getEntriesByType("resource") : [];
    var local = res.filter(function (r) { return r.name.indexOf(location.origin) === 0; });
    var hits = local.filter(function (r) { return r.transferSize === 0 && r.decodedBodySize > 0; }).length;
    return {
      warns: (window.__jsWarn || []).slice(-20),
      errors: (window.__jsErrors || []).slice(-10),
      api: JSON.parse(JSON.stringify(MC.apiStats)),
      chunks: Object.keys(MC.__impl || {}),
      timers: (MC.timers || []).map(function (t) { return { name: t.name, ms: t.ms, dead: t.dead }; }),
      resources: { count: res.length, local: local.length, cacheHits: hits, transferKB: Math.round(local.reduce(function (a, r) { return a + (r.transferSize || 0); }, 0) / 1024) },
      lazyCalled: (window.__lazyLog || []).length
    };
  };
  MC.diagPanel = function () {
    var el = document.getElementById("mcDiagPanel");
    if (el) el.remove();
    var d = MC.diagData();
    el = document.createElement("div");
    el.id = "mcDiagPanel";
    el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "진단 패널");
    el.style.cssText = "position:fixed;right:12px;bottom:64px;z-index:var(--z-toast,130);width:min(360px,92vw);max-height:70vh;overflow:auto;background:var(--surface,#fff);color:var(--ink,#17150f);border:1px solid var(--line-2,#ddd);border-radius:14px;box-shadow:0 18px 48px rgba(0,0,0,.25);padding:12px 14px;font-size:11.5px;line-height:1.5;font-variant-numeric:tabular-nums";
    var apiRows = Object.keys(d.api.byHost).map(function (h) {
      var s = d.api.byHost[h];
      return '<div>' + MC.esc(h) + ' · 호출 ' + s.calls + ' · 성공 ' + s.ok + ' · 실패 ' + s.fail + ' · 최근 ' + s.ms + 'ms</div>';
    }).join("") || "<div>외부 API 호출 기록 없음</div>";
    el.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b>진단 패널 · v61</b>'
      + '<button type="button" onclick="MC.diagPanel()" style="border:0;background:transparent;font-size:16px;cursor:pointer;color:inherit" aria-label="진단 패널 닫기">×</button></div>'
      + '<div><b>청크</b> ' + MC.esc(d.chunks.join(", ") || "-") + ' · 지연호출 ' + d.lazyCalled + '</div>'
      + '<div><b>로컬 전송</b> ' + d.resources.transferKB + 'KB (' + d.resources.local + '건 · 캐시적중 ' + d.resources.cacheHits + ')</div>'
      + '<div style="margin-top:4px"><b>API 지연</b> 총 ' + d.api.calls + '회 · 성공 ' + d.api.ok + ' · 실패 ' + d.api.fail + ' · 최근 ' + d.api.lastMs + 'ms</div>'
      + apiRows
      + '<div style="margin-top:4px"><b>타이머</b> ' + d.timers.length + '개</div>'
      + '<div style="margin-top:4px"><b>경고 ' + d.warns.length + '</b></div>'
      + '<div style="max-height:120px;overflow:auto;font-family:monospace;font-size:11px">' + (d.warns.map(function (w) { return MC.esc(w); }).join("<br>") || "없음") + '</div>'
      + (d.errors.length ? '<div><b>오류</b><br>' + d.errors.map(function (x) { return MC.esc(x); }).join("<br>") + '</div>' : '');
    document.body.appendChild(el);
    if (window.__diag && typeof window.__diag === "object") {
      window.__diag.warns = d.warns.length; window.__diag.api = d.api; window.__diag.chunks = d.chunks; window.__diag.resources = d.resources;
    }
    return el;
  };
  window.__diagPanel = MC.diagPanel;

  /* 키보드 단축키 안내 (?) — 두 화면 공통 */
  MC.SHORTCUTS = [
    ["1 ~ 5", "탭 이동 (투자·매매일지·복권·메모·SEO·작업일지)"],
    ["/", "통합 검색 (커맨드 팔레트)"],
    ["R", "새로고침"],
    ["P", "금액 가리기 (프라이버시)"],
    ["T", "다크/라이트 테마 전환"],
    ["?", "이 단축키 안내"]
  ];
  MC.showShortcuts = function () {
    var o = document.getElementById("mcScVeil");
    if (o) { o.remove(); return; }
    o = document.createElement("div");
    o.id = "mcScVeil"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "키보드 단축키");
    o.style.cssText = "position:fixed;inset:0;z-index:var(--z-toast,130);display:flex;align-items:center;justify-content:center;background:rgba(10,12,18,.46);padding:18px";
    o.innerHTML = '<div style="max-width:380px;width:100%;background:var(--surface,#fff);color:var(--ink,#17150f);border-radius:14px;padding:18px;box-shadow:0 18px 48px rgba(0,0,0,.28)">'
      + '<div style="font-size:14px;font-weight:800;margin-bottom:10px">키보드 단축키</div>'
      + MC.SHORTCUTS.map(function (s) { return '<div style="display:flex;justify-content:space-between;gap:12px;padding:6px 0;border-bottom:1px solid var(--line,#eee);font-size:12.5px"><b style="font-family:monospace">' + MC.esc(s[0]) + '</b><span style="color:var(--ink-2,#55514a)">' + MC.esc(s[1]) + '</span></div>'; }).join("")
      + '<div style="margin-top:12px;text-align:right"><button type="button" onclick="MC.showShortcuts()" style="font-size:12px;font-weight:700;padding:8px 14px;border-radius:9px;border:0;background:var(--accent,#232B4A);color:#fff;cursor:pointer">닫기</button></div></div>';
    o.addEventListener("click", function (e) { if (e.target === o) o.remove(); });
    document.body.appendChild(o);
    var btn = o.querySelector("button"); if (btn) btn.focus();
    MC.trapFocus(o, function () { o.remove(); });
  };
  MC.bindShortcuts = function (handler) {
    if (MC._scBound) return; MC._scBound = true;
    document.addEventListener("keydown", function (e) {
      if (/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "")) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "?") { e.preventDefault(); MC.showShortcuts(); return; }
      if (typeof handler === "function") handler(e);
    });
  };

  /* 포커스 트랩 — 모달·드로어 안에서 Tab 이 빠져나가지 않게 */
  MC.trapFocus = function (el, onEsc) {
    if (!el) return;
    var sel = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
    function onKey(e) {
      if (!document.body.contains(el)) { document.removeEventListener("keydown", onKey, true); return; }
      if (e.key === "Escape") { if (onEsc) { e.stopPropagation(); onEsc(); } return; }
      if (e.key !== "Tab") return;
      var items = Array.prototype.slice.call(el.querySelectorAll(sel)).filter(function (x) { return x.offsetParent !== null; });
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    el.addEventListener("keydown", onKey, true);
  };

  /* 이벤트 위임·통합 — visibilitychange / resize 를 한 벌로 모은다 */
  MC._vhHandlers = []; MC._rszHandlers = []; MC._rszTimer = null;
  MC.onVisible = function (fn) {
    if (typeof fn !== "function") return;
    MC._vhHandlers.push(fn);
    if (!MC._vhBound) {
      MC._vhBound = true;
      document.addEventListener("visibilitychange", function () {
        MC._vhHandlers.forEach(function (h) { if (!document.hidden) { try { h(); } catch (e) { MC.warn("visible handler", e); } } });
      });
    }
  };
  MC.onResize = function (fn) {
    if (typeof fn !== "function") return;
    MC._rszHandlers.push(fn);
    if (!MC._rszBound) {
      MC._rszBound = true;
      window.addEventListener("resize", function () {
        clearTimeout(MC._rszTimer);
        MC._rszTimer = setTimeout(function () {
          MC._rszHandlers.forEach(function (h) { try { h(); } catch (e) { MC.warn("resize handler", e); } });
        }, 150);
      });
    }
  };
  MC.delegate = function (root, ev, sel, fn) {
    root = root || document;
    if (!root.__mcDel) {
      root.__mcDel = {};
      root.addEventListener(ev, function (e) {
        var list = root.__mcDel[ev] || [];
        for (var i = 0; i < list.length; i++) {
          var t = e.target && e.target.closest ? e.target.closest(list[i].sel) : null;
          if (t && root.contains(t)) { try { list[i].fn(e, t); } catch (err) { MC.warn("delegate " + list[i].sel, err); } }
        }
      });
    }
    (root.__mcDel[ev] = root.__mcDel[ev] || []).push({ sel: sel, fn: fn });
  };

    global.MoneyCore = MC;
})(window);
