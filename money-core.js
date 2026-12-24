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

  /* ── v83 — 데이터 직독: raw.githubusercontent.com 1순위 → 같은 사이트(./) 폴백 ──────
     자동매매 PC 가 1~2분마다 올리는 data.json·kiwoom_live.json·notes.json 등은 GitHub Pages
     빌드가 밀리면(github.io) 통째로 옛 파일에 갇힌다(2026-12-23 07:52 사고).
     raw.githubusercontent.com 은 커밋 즉시 반영되므로 먼저 짧은 타임아웃(3.5초)·캐시 버스트(?t=)로
     읽고, 타임아웃·HTTP 오류(404/429/5xx)·오프라인·JSON 파싱 실패면 기존 상대경로(./name)로
     자동 폴백한다. 둘 다 실패하면 null — 화면의 기존 빈 상태 처리를 그대로 쓴다. */
  MC.RAW_BASE = "https://raw.githubusercontent.com/herzwolke7-lgtm/Money/main/";
  MC.RAW_TIMEOUT_MS = 3500;
  MC.RAW_STATS = { raw: 0, fallback: 0, miss: 0 };
  MC.stampMs = function (s) {
    var m = String(s || "").match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
    return m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime() : 0;
  };
  MC.fetchJSONBust = function (url, cacheMode) {
    var sep = url.indexOf("?") >= 0 ? "&" : "?";
    return fetch(url + sep + "t=" + Date.now(), { cache: cacheMode || "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  };
  /* v83 — 모든 JSON 데이터 파일의 공통 로더. name 은 "data.json" 처럼 저장소 루트 기준 파일명.
     opts.timeout(ms) · opts.relativeOnly(raw 건너뛰고 ./ 만) · opts.cache. */
  MC.fetchJSON = function (name, opts) {
    opts = opts || {};
    var clean = String(name || "").replace(/^\.\//, "").replace(/^\/+/, "");
    var rawP;
    if (MC.RAW_BASE && !opts.relativeOnly) {
      var ctl = (typeof AbortController !== "undefined") ? new AbortController() : null;
      var tm = null;
      if (ctl) tm = setTimeout(function () { try { ctl.abort(); } catch (e) { MC.warn("raw timeout abort", e); } }, opts.timeout || MC.RAW_TIMEOUT_MS);
      var ro = { cache: "no-store" };
      if (ctl) ro.signal = ctl.signal;
      rawP = fetch(MC.RAW_BASE + clean + "?t=" + Date.now(), ro)
        .then(function (r) {
          if (tm) clearTimeout(tm);
          if (!r.ok) return null;
          return r.json().catch(function () { return null; });
        })
        .catch(function () { if (tm) clearTimeout(tm); return null; });
    } else {
      rawP = Promise.resolve(null);
    }
    return rawP.then(function (j) {
      if (j && typeof j === "object") { MC.RAW_STATS.raw++; return j; }
      MC.RAW_STATS.fallback++;
      return fetch("./" + clean + "?t=" + Date.now(), { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .catch(function () { MC.RAW_STATS.miss++; return null; });
    });
  };
  /* v75 이름 유지 — v83 부터 raw 1순위 + Pages 폴백 */
  MC.fetchNewestJSON = function (name) {
    return MC.fetchJSON(name, { timeout: 4000 });
  };

  /* ── v76 — data-series.json(최근 시계열)을 data.json payload 에 병합 ──────────
     v70 데이터 분리 이후 data.json 에서 비워진 snapshots·kw_*_series·trades 는
     data-series.json 에 따로 있다. 두 화면(index.html · dashboard.html)이 같은 규칙으로 합친다.
     기존에 이미 있는 ts/id 는 건드리지 않고, 빠진 것만 ts 오름차순으로 채운다. */
  MC.mergeDataSeries = function (payload, series) {
    if (!payload || !series) return payload;
    ["snapshots", "kw_cash_series", "kw_live_series", "kw_isa_live_series"].forEach(function (k) {
      var add = Array.isArray(series[k]) ? series[k] : [];
      if (!add.length) return;
      var cur = Array.isArray(payload[k]) ? payload[k] : [], seen = {}, out = [];
      cur.forEach(function (x) { if (x && x.ts) { seen[x.ts] = 1; out.push(x); } });
      add.forEach(function (x) { if (x && x.ts && !seen[x.ts]) { seen[x.ts] = 1; out.push(x); } });
      out.sort(function (a, b) { return String(a.ts || "").localeCompare(String(b.ts || "")); });
      payload[k] = out;
    });
    var addT = Array.isArray(series.trades) ? series.trades : [];
    if (addT.length) {
      var curT = Array.isArray(payload.trades) ? payload.trades.slice() : [], seenT = {};
      curT.forEach(function (x) { if (x && x.id) seenT[x.id] = 1; });
      addT.forEach(function (x) { if (x && x.id && !seenT[x.id]) { seenT[x.id] = 1; curT.push(x); } });
      curT.sort(function (a, b) {
        return (String(b.date || "") + String(b.time || "")).localeCompare(String(a.date || "") + String(a.time || ""));
      });
      payload.trades = curT;
    }
    return payload;
  };
  /* data-series.json — v83 부터 raw 1순위 + Pages 폴백(MC.fetchJSON). */
  MC.fetchDataSeries = function () {
    return MC.fetchJSON("data-series.json", { timeout: 4000 });
  };

  /* ── v77 — 오늘 자산추이: 실제 시계열 우선 + 1분봉 델타 접속 ─────────────
     data-series.json 의 kw_live_series · kw_isa_live_series · snapshots 에는
     실제 계좌 총자산과 누적 inv 가 들어 있다. 기존 qtMinuteCurve/assetMinuteCurve 는
     '현재 보유수량 × 과거 1분봉'으로 09:00 을 역산해 장중 매매 뒤 시작값이 망가졌다.
     그래서 오늘 실측 시리즈가 있으면 09:00~lastRealTs 는 그 값을 그대로 쓰고,
     lastRealTs 이후만 1분봉의 '변화량'을 더해(realLast + curve[t] − curve[lastRealTs])
     현재 시각까지 잇는다. index · dashboard 가 이 함수 하나를 공유한다. */
  MC.mergeTodayActualSeries = function (payload, day, minuteCurve) {
    var curve = Array.isArray(minuteCurve) ? minuteCurve : [];
    if (!payload || !day) return curve;
    var date0 = String(day);
    function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
    function normTs(s) { return String(s || "").slice(0, 19); }
    function isSyntheticLive(r, isIsa) {
      if (!r) return false;
      var flowKey = isIsa ? "kw_isa_net_flow_krw" : "kw_net_flow_krw";
      // applyKiwoomLive 가 지금 값을 차트용으로 끼워 넣은 행(label 있고 entr 없음)은
      // 두 화면의 원천(data-series raw)이 달라지므로 실측 타임라인에서 뺀다.
      return r.entr_krw == null && r.label != null && r[flowKey] == null;
    }
    var kl = (payload.kw_live_series || []).filter(function (r) {
      return r && String(r.date) === date0 && r.ts && !isSyntheticLive(r, false);
    });
    if (!kl.length) return curve;   // 오늘 실측 시리즈가 없으면 기존 1분봉 폴백
    var il = (payload.kw_isa_live_series || []).filter(function (r) {
      return r && String(r.date) === date0 && r.ts && !isSyntheticLive(r, true);
    });
    var sn = (payload.snapshots || []).filter(function (r) {
      return r && String(r.date) === date0 && r.ts;
    });

    var ps = ((payload.period_summary || {}).today) || {};
    var hist = payload.history || [];
    var baseRow = null;
    if (ps.from_value_ts) {
      for (var bi = 0; bi < hist.length; bi++) {
        if (String(hist[bi].value_ts || hist[bi].ts) >= ps.from_value_ts) { baseRow = hist[bi]; break; }
      }
    }
    if (!baseRow) baseRow = hist[0] || null;

    var TOT = ["kiwoom_krw", "kiwoom_isa_krw", "toss_krw", "mirae_krw", "okx_krw"];
    var INV = ["kw_inv_krw", "kw_isa_inv_krw", "toss_inv_krw", "mirae_inv_krw", "okx_inv_krw"];
    var st = {};
    TOT.forEach(function (k) { st[k] = baseRow ? num(baseRow[k]) : 0; });
    INV.forEach(function (k) { st[k] = baseRow ? num(baseRow[k]) : 0; });
    st.okx_usd = baseRow && baseRow.okx_usd != null ? num(baseRow.okx_usd) : 0;
    st.okx_inv_usd = baseRow && baseRow.okx_inv_usd != null ? num(baseRow.okx_inv_usd) : 0;
    st.kw_net_flow_krw = baseRow ? num(baseRow.kw_net_flow_krw) : 0;
    st.kw_isa_net_flow_krw = baseRow ? num(baseRow.kw_isa_net_flow_krw) : 0;
    var hasOkxUsd = !!(baseRow && baseRow.okx_usd != null);
    var hasOkxInvUsd = !!(baseRow && baseRow.okx_inv_usd != null);

    var events = [];
    kl.forEach(function (r) { events.push({ ts: normTs(r.ts), kind: "kw", r: r }); });
    il.forEach(function (r) { events.push({ ts: normTs(r.ts), kind: "isa", r: r }); });
    sn.forEach(function (r) { events.push({ ts: normTs(r.ts), kind: "snap", r: r }); });
    events.sort(function (a, b) { return a.ts.localeCompare(b.ts); });

    function applyEvent(ev) {
      var r = ev.r;
      if (ev.kind === "kw") {
        if (r.kiwoom_krw != null) st.kiwoom_krw = num(r.kiwoom_krw);
        if (r.kw_inv_krw != null) st.kw_inv_krw = num(r.kw_inv_krw);
        if (r.kw_net_flow_krw != null) st.kw_net_flow_krw = num(r.kw_net_flow_krw);
      } else if (ev.kind === "isa") {
        if (r.kiwoom_isa_krw != null) st.kiwoom_isa_krw = num(r.kiwoom_isa_krw);
        if (r.kw_isa_inv_krw != null) st.kw_isa_inv_krw = num(r.kw_isa_inv_krw);
        if (r.kw_isa_net_flow_krw != null) st.kw_isa_net_flow_krw = num(r.kw_isa_net_flow_krw);
      } else {
        TOT.forEach(function (k) { if (r[k] != null) st[k] = num(r[k]); });
        INV.forEach(function (k) { if (r[k] != null) st[k] = num(r[k]); });
        if (r.okx_usd != null) st.okx_usd = num(r.okx_usd);
        if (r.okx_inv_usd != null) st.okx_inv_usd = num(r.okx_inv_usd);
        if (r.kw_net_flow_krw != null) st.kw_net_flow_krw = num(r.kw_net_flow_krw);
        if (r.kw_isa_net_flow_krw != null) st.kw_isa_net_flow_krw = num(r.kw_isa_net_flow_krw);
      }
    }
    function makePoint(ts) {
      var o = { ts: ts, date: date0, label: ts.slice(11, 16) };
      TOT.forEach(function (k) { o[k] = Math.round(st[k]); });
      INV.forEach(function (k) { o[k] = Math.round(st[k]); });
      o.total_krw = TOT.reduce(function (a, k) { return a + o[k]; }, 0);
      o.inv_krw = INV.reduce(function (a, k) { return a + o[k]; }, 0);
      if (hasOkxUsd) o.okx_usd = st.okx_usd;
      if (hasOkxInvUsd) o.okx_inv_usd = st.okx_inv_usd;
      o.kw_net_flow_krw = Math.round(st.kw_net_flow_krw);
      o.kw_isa_net_flow_krw = Math.round(st.kw_isa_net_flow_krw);
      return o;
    }

    var startMin = date0 + "T09:00";
    var points = [], prePoint = null;
    var i = 0;
    while (i < events.length) {
      var minKey = events[i].ts.slice(0, 16);
      var lastTs = events[i].ts;
      while (i < events.length && events[i].ts.slice(0, 16) === minKey) {
        applyEvent(events[i]);
        lastTs = events[i].ts;
        i += 1;
      }
      if (minKey < startMin) prePoint = makePoint(lastTs);
      else points.push(makePoint(lastTs));
    }
    if (!points.length) {
      if (!prePoint) return curve;
      points = [prePoint];
    }

    var lastReal = points[points.length - 1];
    var lastMin = String(lastReal.ts || "").slice(0, 16);
    var out = points.slice();
    // v84 — 분이 빠진 구간(예: 09:01→09:16)을 선형 보간으로 메운다.
    //   띄엄띄엄한 점 사이를 곡선이 수직으로 잇느라 '거짓 낙하'처럼 보이던 문제를 막는다.
    //   양 끝점 값은 그대로 둔다(마지막 점 = 현재 총자산 1원 일치 유지).
    (function fillMinuteGaps() {
      if (out.length < 2) return;
      var filled = [out[0]], MAXGAP = 20;
      for (var gi = 1; gi < out.length; gi++) {
        var prevP = filled[filled.length - 1], curP = out[gi];
        var pm = String(prevP.ts || "").slice(0, 16), cm2 = String(curP.ts || "").slice(0, 16);
        var pt = new Date(pm + ":00").getTime(), ct = new Date(cm2 + ":00").getTime();
        var mins = Math.round((ct - pt) / 60000);
        if (mins > 1 && mins <= MAXGAP) {
          for (var k = 1; k < mins; k++) {
            var frac = k / mins;
            var ts2 = new Date(pt + k * 60000);
            var hh = String(ts2.getHours()).padStart(2, "0"), mm = String(ts2.getMinutes()).padStart(2, "0");
            var op = { ts: pm.slice(0, 11) + hh + ":" + mm + ":00", date: date0, label: hh + ":" + mm, interp: 1 };
            TOT.forEach(function (kx) { op[kx] = Math.round(num(prevP[kx]) + (num(curP[kx]) - num(prevP[kx])) * frac); });
            INV.forEach(function (kx) { op[kx] = Math.round(num(prevP[kx]) + (num(curP[kx]) - num(prevP[kx])) * frac); });
            op.total_krw = TOT.reduce(function (a, kx) { return a + op[kx]; }, 0);
            op.inv_krw = INV.reduce(function (a, kx) { return a + op[kx]; }, 0);
            if (hasOkxUsd && prevP.okx_usd != null && curP.okx_usd != null) op.okx_usd = +(num(prevP.okx_usd) + (num(curP.okx_usd) - num(prevP.okx_usd)) * frac).toFixed(4);
            if (hasOkxInvUsd && prevP.okx_inv_usd != null && curP.okx_inv_usd != null) op.okx_inv_usd = +(num(prevP.okx_inv_usd) + (num(curP.okx_inv_usd) - num(prevP.okx_inv_usd)) * frac).toFixed(4);
            op.kw_net_flow_krw = Math.round(num(prevP.kw_net_flow_krw));
            op.kw_isa_net_flow_krw = Math.round(num(prevP.kw_isa_net_flow_krw));
            filled.push(op);
          }
        }
        filled.push(curP);
      }
      out = filled;
    })();
    if (curve.length) {
      var baseIdx = -1;
      for (var ci = 0; ci < curve.length; ci++) {
        if (String(curve[ci].ts || "").slice(0, 16) <= lastMin) baseIdx = ci;
        else break;
      }
      var startIdx = baseIdx + 1;
      var base = baseIdx >= 0 ? curve[baseIdx] : curve[0];
      if (baseIdx < 0) startIdx = 1;
      for (var cj = startIdx; cj < curve.length; cj++) {
        var cp = curve[cj];
        var cts = normTs(cp.ts);
        var cm = cts.slice(0, 16);
        if (cm <= lastMin) continue;
        if (out.length && String(out[out.length - 1].ts || "").slice(0, 16) === cm) continue;
        var o = { ts: cts, date: date0, label: cp.label || cts.slice(11, 16) };
        TOT.forEach(function (k) { o[k] = Math.round(num(lastReal[k]) + (num(cp[k]) - num(base[k]))); });
        INV.forEach(function (k) { o[k] = Math.round(num(lastReal[k]) + (num(cp[k]) - num(base[k]))); });
        o.total_krw = TOT.reduce(function (a, k) { return a + o[k]; }, 0);
        o.inv_krw = INV.reduce(function (a, k) { return a + o[k]; }, 0);
        if (hasOkxUsd) o.okx_usd = cp.okx_usd != null && base.okx_usd != null ? num(lastReal.okx_usd) + (num(cp.okx_usd) - num(base.okx_usd)) : num(lastReal.okx_usd);
        if (hasOkxInvUsd) o.okx_inv_usd = cp.okx_inv_usd != null && base.okx_inv_usd != null ? num(lastReal.okx_inv_usd) + (num(cp.okx_inv_usd) - num(base.okx_inv_usd)) : num(lastReal.okx_inv_usd);
        if (lastReal.kw_net_flow_krw != null) o.kw_net_flow_krw = lastReal.kw_net_flow_krw;
        if (lastReal.kw_isa_net_flow_krw != null) o.kw_isa_net_flow_krw = lastReal.kw_isa_net_flow_krw;
        out.push(o);
      }
    }
    return out;
  };

  /* ── v80 — 종목명·종목코드·신용매매 공통 규칙 ─────────────────────────
     키움 잔고의 종목명(stk_nm)은 신용·미수 종목에 '*' 접두사가 붙는다(*삼미금속).
     화면·시세·집계는 '*'를 뗀 이름으로 맞추고, PC 동기화(kiwoom_sync.ps1 v80)가
     종목별 code·credit(crd_tp·crd_loan_dt 등)과 계좌 credit_summary를 올려 주면 그대로 보여 준다.
     신용 필드가 아직 없을 때는 주식 + 현금 − 추정자산 차이로 계좌 단위
     '신용/미수 차감(추정)'만 정직하게 표시한다 — 대출일·만기는 지어내지 않는다. */
  MC.normStockName = function (name) { return String(name == null ? "" : name).replace(/\*/g, "").trim(); };
  MC.numVal = function (v) {
    if (v == null) return 0;
    var n = Number(String(v).replace(/[,\s원%]/g, ""));
    return isFinite(n) ? n : 0;
  };
  MC.normStockCode = function (c) {
    return String(c == null ? "" : c).trim().toUpperCase().replace(/^A(?=[0-9A-Z]{6}$)/, "");
  };
  function mcYmd(v) {
    var s = String(v == null ? "" : v).replace(/[^0-9]/g, "");
    if (s.length === 8) return s.slice(0, 4) + "." + s.slice(4, 6) + "." + s.slice(6, 8);
    return "";
  }
  var MC_CREDIT_LABELS = { "00": "현금잔고", "01": "유통융자", "02": "자기대주", "03": "자기융자", "04": "유통대주" };

  /* 종목별 credit 객체(또는 펼쳐진 crd_* 필드) → 표준 형태. 값이 없으면 isCredit=false. */
  MC.creditOf = function (stock) {
    var raw = (stock && (stock.credit || stock.credit_info)) || null;
    if (!raw && stock && typeof stock === "object") {
      var loose = {};
      Object.keys(stock).forEach(function (k) {
        if (/^(crd_|loan_|grnt_|exp_dt|expr_dt|mat_dt|maturity|due_dt)/i.test(k)) loose[k] = stock[k];
      });
      if (Object.keys(loose).length) raw = loose;
    }
    if (!raw || typeof raw !== "object") {
      return { isCredit: false, label: "", crdTp: "", loanDate: "", expiryDate: "", loanAmt: 0, collateralPct: 0, raw: null };
    }
    var get = function (re) {
      var hit = null;
      Object.keys(raw).forEach(function (k) { if (hit == null && re.test(k)) hit = raw[k]; });
      return hit;
    };
    var crdTp = String(get(/^crd_tp$/i) || "").trim();
    var crdNm = String(get(/^crd_tp_nm$/i) || "").trim();
    var loanDate = mcYmd(get(/loan.*dt|loan.*date|대출일/i));
    var expiryDate = mcYmd(get(/exp.*dt|expr_dt|mat.*dt|maturity|due.*dt|만기/i));
    var collateralPct = MC.numVal(get(/grnt.*rt|grnt.*ratio|담보.*율|담보.*비율/i));
    var loanAmt = 0;
    ["crd_amt", "loan_amt", "loan_bal", "crd_bal", "crd_loan_amt", "grnt_loan_amt", "dpst_grnt_use_amt_amt", "crd_grnt_amt"].forEach(function (k) {
      if (!loanAmt && raw[k] != null) loanAmt = MC.numVal(raw[k]);
    });
    if (!loanAmt) {
      Object.keys(raw).forEach(function (k) {
        if (loanAmt) return;
        if (/(crd|loan|grnt).*(amt|bal|sum)/i.test(k) && !/(rt|pct|rate|ratio|qty)/i.test(k)) loanAmt = MC.numVal(raw[k]);
      });
    }
    var isCash = crdTp === "00" || /현금/.test(crdNm);
    var isCredit = !isCash && (!!crdTp || !!crdNm || !!loanDate || !!expiryDate || loanAmt > 0 || collateralPct > 0);
    var label = crdNm || MC_CREDIT_LABELS[crdTp] || (crdTp ? "신용(" + crdTp + ")" : (isCredit ? "신용" : ""));
    return { isCredit: isCredit, label: label, crdTp: crdTp, loanDate: loanDate || "", expiryDate: expiryDate || "", loanAmt: loanAmt || 0, collateralPct: collateralPct || 0, raw: raw };
  };

  /* 계좌 단위 신용 해석 — 명시 필드(credit_summary)가 있으면 실제 값, 없으면
     주식평가 + 현금 − 추정예탁자산 > 10,000원일 때만 '추정'으로. */
  MC.acctCredit = function (acct) {
    var empty = { kind: "none", amount: 0, gap: 0, loan: 0, unpaid: 0, interestUnpaid: 0, collateralPct: 0, gross: 0, ownPct: 100, creditPct: 0, label: "", raw: null };
    if (!acct || typeof acct !== "object") return empty;
    var evlt = MC.numVal(acct.tot_evlt_krw);
    // 현금은 D+2 추정예수금을 우선 쓴다 — 예수금(entr)에는 미결제 매수·매도 대금이 섞여 있어
    //   신용융자 = 주식평가 + D+2 추정예수금 − 추정예탁자산 이 실제 차감액과 맞는다
    //   (거래 중에도 일정하던 융자금이 매도 대금 정산 뒤 0으로 떨어지는 것으로 확인).
    var cash = MC.numVal(acct.d2_deposit_krw != null ? acct.d2_deposit_krw : (acct.cash_krw != null ? acct.cash_krw : acct.deposit_krw));
    var est = MC.numVal(acct.total_est_krw);
    var gap = (est > 0) ? Math.max(0, Math.round(evlt + cash - est)) : 0;
    var cs = (acct.credit_summary && typeof acct.credit_summary === "object") ? acct.credit_summary : null;
    var pick = function (keys) {
      if (!cs) return 0;
      for (var i = 0; i < keys.length; i++) {
        if (cs[keys[i]] != null) {
          var v = MC.numVal(cs[keys[i]]);
          if (v > 0) return v;
        }
      }
      return 0;
    };
    var loan = pick(["tot_crd_loan_amt", "tot_loan_amt", "loan_sum", "nrpy_loan", "crd_loan_tot", "crd_loan_ls_tot", "loan_amt", "crd_amt", "loan_bal", "grnt_loan_amt", "dpst_grnt_use_amt_amt"]);
    var unpaid = pick(["ch_uncla_tot", "ch_uncla", "uncl_stk_amt"]);
    var interest = pick(["crd_int_npay", "int_npay_amt_tot", "ch_uncla_dlfe"]);
    var coll = cs ? MC.numVal(cs.crd_grnt_rt != null ? cs.crd_grnt_rt : (cs.grnt_rt != null ? cs.grnt_rt : 0)) : 0;
    var explicit = loan > 0 ? loan : (unpaid > 0 ? unpaid : 0);
    var kind = explicit > 0 ? "explicit" : (gap > 10000 ? "estimated" : "none");
    var amount = explicit > 0 ? explicit : (kind === "estimated" ? gap : 0);
    var gross = evlt + cash;
    var creditPct = (amount > 0 && gross > 0) ? Math.min(100, (amount / gross) * 100) : 0;
    var ownPct = 100 - creditPct;
    var label = kind === "explicit" ? (loan > 0 ? "신용융자" : "미수금") : (kind === "estimated" ? "신용/미수 차감(추정)" : "");
    return { kind: kind, amount: Math.round(amount), gap: gap, loan: Math.round(loan), unpaid: Math.round(unpaid), interestUnpaid: Math.round(interest), collateralPct: coll, gross: Math.round(gross), ownPct: ownPct, creditPct: creditPct, label: label, raw: cs };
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
    } catch (e) {}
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
      MC.THEME_LEGACY.forEach(function (k) { try { localStorage.setItem(k, t); } catch (e) {} });
    } catch (e) {}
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
    } catch (e) {}
    return false;
  };
  MC.pvSet = function (on) {
    try {
      localStorage.setItem(MC.PV_KEY, on ? "1" : "0");
      localStorage.setItem("money.privacy.v1", on ? "on" : "off");
    } catch (e) {}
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
  MC.waitBoot = function (p) { MC.bootWaiters.push(Promise.resolve(p).catch(function () {})); };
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
  /* ── v85 — '오늘' 기준점 검증 ──────────────────────────────────────────
     '오늘 순수 투자수익'은 period_summary.today 의 from(직전 거래일 마감) ~ 지금 하루치다.
     data.json 이 멈춰 from_date 가 그 전날(이틀 전)이거나 오늘 스냅샷이 없으면
     그 숫자는 이틀치 합산이 된다 — 화면에 '오늘'로 쓰면 안 된다(2026-12-24 v85). */
  MC.prevRecordedDate = function (history, evalDate) {
    var h = history || [];
    for (var i = h.length - 1; i >= 0; i--) {
      var d = String((h[i] || {}).date || "");
      if (d && d < evalDate) return d;
    }
    return "";
  };
  MC.todayBaseline = function (payload, evalDate) {
    var p = payload || {};
    var ps = ((p.period_summary || {}).today) || {};
    var hist = p.history || [];
    var prevDate = MC.prevRecordedDate(hist, evalDate);
    var fromDate = String(ps.from_date || "");
    var toDate = String(ps.to_ts || p.updated_at || "").slice(0, 10);
    var lastDate = hist.length ? String((hist[hist.length - 1] || {}).date || "") : "";
    var hasToday = !!evalDate && lastDate === evalDate && toDate === evalDate;
    var ok = !!evalDate && !!fromDate && !!prevDate && fromDate === prevDate && hasToday;
    return { stale: !ok, fromDate: fromDate, prevDate: prevDate, toDate: toDate, lastDate: lastDate,
             hasToday: hasToday, fromLabel: String(ps.from_label || fromDate || "") };
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", MC._runBoot, { once: true });
  else MC._runBoot();
  global.MoneyCore = MC;
})(window);
