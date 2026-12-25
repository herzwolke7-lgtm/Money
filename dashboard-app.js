(function () {
  "use strict";
  var D = window.__diag = { errors: [], ticks: 0, fit: null, cls: 0, ready: false };
  window.addEventListener("error", function (e) { D.errors.push(String(e.message || e)); });
  window.addEventListener("unhandledrejection", function (e) { D.errors.push("promise: " + String(e.reason)); });
  try {
    new PerformanceObserver(function (l) {
      l.getEntries().forEach(function (e) { if (!e.hadRecentInput) D.cls += e.value; });
    }).observe({ type: "layout-shift", buffered: true });
  } catch (e) {}

  var W = "https://kr-stock-quote.money-quotes.workers.dev";
  var CODES = {
    "삼미금속": "012210",
    "나노신소재": "121600", "에이비엘바이오": "298380", "샌즈랩": "411080",
    "TIGER 미국S&P500": "360750", "KODEX 미국나스닥100": "379810",
    "ACE KRX금현물": "411060", "SOL 미국배당다우존스": "446720",
    "PLUS 글로벌휴머노이드로봇액티브": "0035T0",
    "TIGER 미국배당다우존스타겟데일리커버드콜": "0008S0",
    "ACE 미국S&P500": "360200", "TIGER 미국배당다우존스": "458730"
  };
  var ACCT = {
    kiwoom: { key: "kiwoom_krw", ps: "kiwoom", label: "키움 일반", sub: "5280", short: "키움", color: "#F04452", src: "키움" },
    isa:    { key: "kiwoom_isa_krw", ps: "kiwoom_isa", label: "키움 ISA", sub: "6689", short: "ISA", color: "#E8B34B", src: "키움ISA" },
    toss:   { key: "toss_krw", ps: "toss", label: "토스 연금", sub: "연금", short: "토스", color: "#4CAF7D", src: "토스연금" },
    okx:    { key: "okx_krw", ps: "okx", label: "OKX", sub: "USDT", short: "OKX", color: "#3182F6", src: "OKX" },
    mirae:  { key: "mirae_krw", ps: "mirae", label: "미래에셋", sub: "웰스", short: "미래", color: "#9B7BD6", src: "미래에셋" }
  };
  var ORD = ["kiwoom", "isa", "toss", "okx", "mirae"];
  // 계좌 키 ↔ data.json latest·period_summary 키
  var PSKEY = { kiwoom: "kiwoom", isa: "kiwoom_isa", toss: "toss", okx: "okx", mirae: "mirae" };
  var REDUCED = false; try { REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  function calm() { return REDUCED; }
  function sMask(t) { return (S.pv && /[0-9]/.test(String(t))) ? "\u2022\u2022\u2022" : t; }
  function pulse(el) { if (!el || calm()) return; el.classList.remove("valpulse"); void el.offsetWidth; el.classList.add("valpulse"); }
  function normName(x) { return String(x == null ? "" : x).replace(/\*/g, "").replace(/\s+/g, "").trim(); }
  function gpCode(name) {
    var nn = normName(name), out = "";
    ["genport", "genport_isa"].forEach(function (pk) {
      var p = (S.GP || {})[pk] || {};
      ["holdings", "buy_targets", "sell_targets"].forEach(function (k) {
        (p[k] || []).forEach(function (r) {
          if (!out && r && normName(r["종목명"] || r.name) === nn)
            out = String(r["종목코드"] || r.code || "").replace(/^A(?=\d)/, "");
        });
      });
    });
    if (!out) {
      var L = (S.payload || {}).latest || {};
      ["kiwoom", "kiwoom_isa", "toss", "mirae"].forEach(function (k) {
        ((L[k] || {}).stocks || []).forEach(function (st) {
          if (!out && normName(st.name) === nn && st.code) out = String(st.code);
        });
      });
    }
    // v80 — PC 신용 동기화(kiwoom_live.json)의 종목별 code 도 본다(실시간 파일이 data.json 보다 새로울 때).
    if (!out) {
      var KWl = S.KW || {};
      ["kiwoom", "kiwoom_isa"].forEach(function (k) {
        ((KWl[k] || {}).stocks || []).forEach(function (st) {
          if (!out && normName(st.name) === nn && st.code) out = String(MC.normStockCode(st.code));
        });
      });
    }
    if (out) CODES[name] = out;
    return out;
  }

  var S = {
    payload: null, KW: null, GP: null, SEO: null, NOTES: null, LOT: null,
    hold: [], rows: [], byAcct: {}, base: {}, quotes: {}, us: {}, idx: {}, fx: null, creditAcct: {},
    okx: { px: 0, bars: null }, mode: "asset", chartMode: "asset", rng: "today", sel: null, filter: "all", mkt: "all",
    candleCache: {}, tot: 0, totBase: 0, totLive: 0, holdSum: 0, stockPl: 0,
    prevPx: {}, chartSig: "", feedTimer: null, rz: null, ro: null,
    charts: {}, chartsAt: {},   // v76 — 자산추이 '오늘' 1분봉(QT charts) · 갱신 시각
    pv: false, sort: "base", query: "", insp: false, bars: "day",
    intra: {}, intraAt: {}, intraTried: {}, candleAt: {}, tapeSig: "",
    /* v42 · 하이브리드 — 보기 모드·중앙 세그먼트·메모·가격알림·연결 상태 */
    view: "glance", seg: "home", memo: {}, calert: {}, pushed: false, bc: null, bcAt: 0,
    /* v43 — 줌·보조지표·정렬·필터·히트맵·홈·시트·알림로그 */
    zoom: null, sortDir: -1, hfilter: {}, cols: null, hmapOn: false,
    ind: { bb: false, rsi: false, macd: false, week: false },
    hmMode: "acct", wcPeriod: "today", homeSeg: "acct", homeSig: "",
    rowsSig: "", gpSig: "", sheet: null, sheetPushed: false, restoring: false,
    gPending: false, keySel: null, deadAccts: [], _totSeen: false, sparkTried: {}, jFilter: "all", tq: {}
  };

  function n0(v) { var n = Number(v); return isFinite(n) ? n : 0; }

  /* v80 — 보유 행 신용 뱃지: 실제 credit 필드 → '신용', 없어도 키움 '*' 종목이 계좌 신용 추정 대상이면 '신용 추정' */
  function credBadgeHtml(h) {
    var c = MC.creditOf(h);
    var ac = (S.creditAcct || {})[h.acct] || { kind: "none" };
    var est = !c.isCredit && h.acct === "kiwoom" && ac.kind !== "none" && /^\*/.test(String(h.name || ""));
    if (!c.isCredit && !est) return "";
    if (c.isCredit) {
      var tip = "신용매매" + (c.label ? " · " + c.label : "") + (c.crdTp ? " (" + c.crdTp + ")" : "") + (c.loanDate ? " · 대출일 " + c.loanDate : "") + (c.expiryDate ? " · 만기 " + c.expiryDate : "") + (c.loanAmt > 0 ? " · 융자금 " + f0(c.loanAmt) + "원" : "");
      return '<b class="cred-b" title="' + esc(tip) + '">신용</b>';
    }
    return '<b class="cred-b is-est" title="' + esc("키움 '*' 표시 종목 · 계좌 " + ac.label + " 약 " + f0(ac.amount) + "원 (신용 상세 필드 수신 전 추정)") + '">신용 추정</b>';
  }

  /* ── 매도비용(수수료+거래세) 모델 — index.html 과 같은 식 — 2026-12-17 ─────
     평가손익 = '지금 팔면 실현되는 손익' — 매도 수수료·거래세를 뺀 순액.
       키움 일반 국내주식 : 증권거래세 0.05% + 농특세 0.15% + 매도수수료 0.015% = 0.215%
       키움 일반 ETF      : 거래세 0% + 매도수수료 0.015%
       키움 ISA·토스 연금 : 국내상장 ETF → 0.015%
       미래에셋           : 미국주식 온라인 매도 0.25% (SEC Fee·환전 스프레드 제외)
       OKX                : 테이커 0.05% (선물 청산 — 지금은 포지션 없음)
     키움 API 는 평가손익에 매도비용을 이미 넣어 준다(내재 ~0.23%) — 기준가에서는 원본 pl 을 그대로. */
  /* 매도비용률·순손익·수익률·포맷 산식은 money-core.js 한 벌만 쓴다(index.html 과 공유). */
  var MC = window.MoneyCore;
  if (MC) MC.__VER = "87";   // v87 — dashboard 도 버전을 들고 있다(sw.js·HTML ?v=87 과 함께 올린다)
  var FEE = MC.FEE;
  var ETF_NAME = MC.ETF_NAME;
  function feeRateOf(acct, name) { return MC.feeRateOf(acct, name); }
  var NET_SRC = MC.NET_SRC;   // 원본 pl 에 매도비용이 들어 있는 계좌
  function f0(v) { return MC.f0(v); }
  function fq(v) { return MC.loc2(v); }
  function fw(v) { return MC.fw(v); }
  function fp(v, d) { return MC.fp(v, d); }
  function cls(v) { var n = n0(v); return n > 0 ? "up" : n < 0 ? "dn" : "flat"; }
  /* 프라이버시(P) — 금액만 ••• 로 가리고 수익률·등락률·종목명·차트 곡선은 그대로 둔다.
     포맷 함수 자체를 갈아 끼우지 않고 mAmt/mSgn 만 태우므로 5초 틱에도 마스킹이 풀리지 않는다. */
  var PVK = MC.PV_KEY;
  function mAmt(v) { return S.pv ? "\u2022\u2022\u2022" : f0(v); }
  function mSgn(v) { return S.pv ? "\u2022\u2022\u2022" : fw(v); }
  // 소수점 수량(미래에셋 0.031952주)은 0으로 반올림되지 않게 그대로 보여 준다.
  function fqty(v) { var n = n0(v); return n % 1 ? String(+n.toFixed(6)) : f0(n); }
  function mQty(v) { return S.pv ? "\u2022\u2022\u2022" : fqty(v); }
  // 비중 — 1% 이상은 0.1%, 그 아래는 0.01%(작은 종목이 0.0%로 뭉치면 합계가 100%에서 멀어진다)
  function wpct(w) { var n = n0(w); return n >= 1 ? n.toFixed(1) : n > 0 ? n.toFixed(2) : "0.0"; }
  // 브리핑 제목처럼 사람이 쓴 자유 텍스트 안의 금액도 가린다(프라이버시 ON 일 때만).
  function maskMoney(t) {
    return !S.pv ? t : String(t).replace(/([\u2212-]?\d[\d,]*(?:\.\d+)?)\s*(원|억)/g, "\u2022\u2022\u2022$2")
      .replace(/\$\s?\d[\d,.]*/g, "$\u2022\u2022\u2022");
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function $id(id) { return document.getElementById(id); }
  function p2(n) { return String(n).padStart(2, "0"); }
  function kst() { var d = new Date(); return new Date(d.getTime() + (d.getTimezoneOffset() * 60000) + 9 * 3600000); }
  function setTxt(el, t) { if (el && el.textContent !== t) el.textContent = t; }
  /* 같은 그림이면 DOM을 다시 만들지 않는다 — 5초 틱마다 innerHTML 재구성하던 곳에 쓴다 */
  function setHtml(el, h) { if (el && el.innerHTML !== h) el.innerHTML = h; }
  /* v83 — 데이터 JSON 은 전부 raw.githubusercontent.com 1순위 + 실패 시 상대경로(./) 폴백(MC.fetchJSON).
     GitHub Pages 빌드가 밀려 사이트가 옛 파일에 갇혀도 화면은 커밋 즉시 반영분을 읽는다. */
  function getJSON(f) {
    if (MC.fetchJSON) return MC.fetchJSON(f);
    return fetch(f + "?ts=" + Date.now(), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }
  /* B14 이름 유지 — v83 부터 raw 1순위 + Pages 폴백(MC.fetchJSON) */
  function getJSONReval(f) {
    if (MC.fetchJSON) return MC.fetchJSON(f, { timeout: 4000 });
    return fetch(f, { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }

  /* ── 시계 · 장 상태 ─────────────────────────────────── */
  function paintClock() {
    var t = kst(), m = t.getHours() * 60 + t.getMinutes(), day = t.getDay(), phase, next;
    setTxt($id("clock"), p2(t.getHours()) + ":" + p2(t.getMinutes()) + ":" + p2(t.getSeconds()));
    if (day === 0 || day === 6) { phase = "휴장"; next = "월 09:00 개장"; }
    else if (m < 510) { phase = "개장 전"; next = "09:00 개장"; }
    else if (m < 930) { phase = "정규장"; next = "15:30 마감"; }
    else if (m < 940) { phase = "동시호가"; next = "15:40 시간외"; }
    else if (m < 1080) { phase = "시간외"; next = "18:00 종료"; }
    else { phase = "장 마감"; next = "익일 09:00"; }
    var mkt = $id("mkt");
    if (mkt) mkt.innerHTML = "<b>KRX</b> " + phase + " · " + next;
  }
  setInterval(paintClock, 1000);

  /* ── 데이터 → 포트폴리오 ────────────────────────────── */
  function tsMs(s) {
    var m = String(s || "").match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
    return m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime() : 0;
  }
  function build() {
    var hist = ((S.payload || {}).history || []).slice();
    var last = hist[hist.length - 1] || {}, L = (S.payload || {}).latest || {};
    // index.html 과 같은 기준 — history(이전 시각 스냅샷)가 아니라 지금 계좌 합으로 총자산을 낸다.
    // (장중 체결로 수량·현금이 바뀌면 스냅샷은 옛날 값에 묶여 계좌·총자산이 어긋났다)
    ORD.forEach(function (k) { S.base[k] = n0((L[PSKEY[k]] || {})[k === "okx" ? "total_krw" : "total_est_krw"]); });
    S.liveOn = { kiwoom: false, isa: false };
    S.baseTs = String(last.ts || "").slice(5, 16).replace("T", " ");
    // 키움·ISA 는 자동매매 PC 의 1분 동기화(kiwoom_live.json)가 data.json 보다 새로울 때 그 값.
    // v87 — 날짜가 달라도(data.json 이 어제에서 멈춘 경우) 최신 kiwoom_live 보유·총자산을 쓴다.
    //   예전에는 같은 날 기록일 때만 써서 어제 보유(*삼미금속)가 오늘까지 남았다(2026-12-25).
    //   날짜 불일치면 '오늘' 기간 손익은 v85 지연 가드(S.staleToday)로 막는다.
    var live = S.KW || {}, liveAt = tsMs(live.updated_at), dataAt = tsMs((S.payload || {}).updated_at);
    S.liveDayMismatch = false;
    var _Ldata = (S.payload || {}).latest || {};
    var _liveFlag = !!(live.kiwoom_live_partial_at || live.partial_at || live.partial === true || _Ldata.kiwoom_partial_at);
    // v79 — 계좌별 부분 실패(빈 stocks + 현금 불변)를 거르고, data.json 이 비어 있을 때 낡은 kiwoom_live 보유를 되살리지 않는다.
    var _livePartial = function (lk, dk) {
      if (!live[lk]) return true;
      if (_liveFlag) return true;
      var lSt = Array.isArray(live[lk].stocks) ? live[lk].stocks : [];
      var dSt = Array.isArray((_Ldata[dk] || {}).stocks) ? _Ldata[dk].stocks : [];
      if (lSt.length === 0 && dSt.length > 0) {
        var lc = n0(live[lk].cash_krw != null ? live[lk].cash_krw : (live[lk].d2_deposit_krw || 0));
        var dc = n0((_Ldata[dk] || {}).cash_krw != null ? _Ldata[dk].cash_krw : ((_Ldata[dk] || {}).d2_deposit_krw || 0));
        if (Math.abs(lc - dc) <= Math.max(1000, dc * 0.001)) return true;
      }
      return false;
    };
    if (liveAt && (!dataAt || liveAt > dataAt)) {
      if (live.kiwoom && !_livePartial("kiwoom", "kiwoom")) { S.base.kiwoom = n0(live.kiwoom.total_est_krw); S.liveOn.kiwoom = true; }
      if (live.kiwoom_isa && !_livePartial("kiwoom_isa", "kiwoom_isa")) { S.base.isa = n0(live.kiwoom_isa.total_est_krw); S.liveOn.isa = true; }
      if (S.liveOn.kiwoom || S.liveOn.isa) {
        S.baseTs = String(live.updated_at).slice(5, 16).replace("T", " ");
        // v87 — 기록 마지막 날짜와 kiwoom_live 날짜가 다르면 '오늘' 손익은 기준 지연으로 막는다.
        S.liveDayMismatch = String(last.date || "") !== String(live.updated_at).slice(0, 10);
      }
    }
    // v85 — data.json 의 '오늘' 기준점이 낡았는지(이틀치 합산이 되는지) 매 빌드에서 점검한다.
    S.todayBase = (MC.todayBaseline ? MC.todayBaseline(S.payload, localYmd(kst().getTime())) : { stale: false });
    S.staleToday = !!S.todayBase.stale || !!S.liveDayMismatch;
    S.totBase = 0;
    ORD.forEach(function (k) { S.totBase += S.base[k]; });

    var hold = [];
    ["kiwoom", "kiwoom_isa"].forEach(function (k) {
      var acct = k === "kiwoom" ? "kiwoom" : "isa";
      holdStocks(k).forEach(function (s) {
        var nm = String(s.name || ""), cleanNm = nm.replace(/^\*/, "");
        hold.push({ acct: acct, name: nm, code: CODES[nm] || CODES[cleanNm] || (s.code ? String(MC.normStockCode(s.code)) : ""),
          credit: s.credit || null,
          qty: n0(s.qty), avg: n0(s.avg), cur: n0(s.cur), pl0: n0(s.pl),
          evlt0: n0(s.evlt) || Math.round(n0(s.cur) * n0(s.qty)) });
      });
    });
    ((S.payload || {}).latest || {}).toss && (((S.payload || {}).latest.toss || {}).stocks || []).forEach(function (s) {
      hold.push({ acct: "toss", name: String(s.name || ""), code: String(s.code || ""),
        qty: n0(s.qty), avg: n0(s.avg), cur: n0(s.cur), pl0: n0(s.pl),
        evlt0: n0(s.evlt) || Math.round(n0(s.cur) * n0(s.qty)) });
    });
    // 미래에셋 미국주식 — 소수점 수량(0.031952주)과 원화 평단·현재가는 data.json 그대로 쓰고,
    // 현재가만 실시간 달러 시세 × 원/달러로 다시 잡는다(파일 원화값과 섞이지 않게).
    (((S.payload || {}).latest || {}).mirae || {}).stocks && (((S.payload || {}).latest || {}).mirae.stocks || []).forEach(function (s) {
      hold.push({ acct: "mirae", name: String(s.name || ""), code: String(s.code || ""),
        qty: n0(s.qty), avg: n0(s.avg), cur: n0(s.cur), pl0: n0(s.pl),
        evlt0: n0(s.evlt) || Math.round(n0(s.cur) * n0(s.qty)), us: true });
    });
    hold = hold.filter(function (h) { return h.name && h.qty > 0; });
    // 종목별 매도비용(기준가 기준) — 손익은 이 비용을 뺀 순액, 계좌 금액은 이만큼 빼서 '정산 예상'으로.
    S.cost0 = {};
    hold.forEach(function (h) {
      h.buy = h.avg * h.qty;
      h.fee0 = MC.sellFee(h.cur, h.qty, h.acct, h.name);
      S.cost0[h.acct] = (S.cost0[h.acct] || 0) + h.fee0;
    });
    ORD.forEach(function (k) {
      if (!NET_SRC[k] && hold.some(function (h) { return h.acct === k; })) S.base[k] = n0(S.base[k]) - (S.cost0[k] || 0);
    });
    // 계좌별 현금 — index.html 계좌 줄과 같은 식(주식 + 현금 − 계좌금액)으로 매도비용 차감액을 보여 준다.
    var kwS = S.liveOn.kiwoom ? ((S.KW || {}).kiwoom || {}) : (((S.payload || {}).latest || {}).kiwoom || {});
    var isaS = S.liveOn.isa ? ((S.KW || {}).kiwoom_isa || {}) : (((S.payload || {}).latest || {}).kiwoom_isa || {});
    S.cashAcc = {
      kiwoom: n0(kwS.d2_deposit_krw), isa: n0(isaS.d2_deposit_krw),
      toss: n0((((S.payload || {}).latest || {}).toss || {}).cash_krw),
      mirae: n0((((S.payload || {}).latest || {}).mirae || {}).cash_krw)
    };
    // 원본에 매도비용이 없는 계좌는 파일의 계좌 합계 대신 '종목 합 + 현금 − 매도비용'으로 기준을 잡는다 —
    //   캡처 파일의 계좌 합계가 종목 평가금(시세 생신분)과 어긋나 있으면 두 사이트 합계가 갈라졌다.
    ORD.forEach(function (k) {
      if (NET_SRC[k]) return;
      var ev0 = 0, has = false;
      hold.forEach(function (h) { if (h.acct === k) { ev0 += h.evlt0; has = true; } });
      if (has) S.base[k] = ev0 + n0(S.cashAcc[k]) - n0(S.cost0[k]);
    });
    S.totBase = 0;
    ORD.forEach(function (k) { S.totBase += S.base[k]; });
    // B15 — CODES 하드코딩에 없는 종목은 젠포트 표·data.json·kiwoom_live 코드로 폴백(v80)
    hold.forEach(function (h) {
      if (!h.code && !h.us) { var cc = gpCode(h.name); if (cc) h.code = cc; else h.nocode = true; }
    });
    // v80 — 계좌 단위 신용(명시 credit_summary → 실제, 없으면 주식+현금−추정자산 > 1만원 → 추정)
    var _kwLiveAcct = (S.liveOn && S.liveOn.kiwoom) ? ((S.KW || {}).kiwoom || {}) : (((S.payload || {}).latest || {}).kiwoom || {});
    var _isaLiveAcct = (S.liveOn && S.liveOn.isa) ? ((S.KW || {}).kiwoom_isa || {}) : (((S.payload || {}).latest || {}).kiwoom_isa || {});
    S.creditAcct = { kiwoom: MC.acctCredit(_kwLiveAcct), isa: MC.acctCredit(_isaLiveAcct) };
    hold.forEach(function (h, i) { h.ord = i; });   // '기본' 정렬 = 계좌 순서(키움→ISA→토스→미래)
    hold.sort(function (a, b) { return (b.cur * b.qty) - (a.cur * a.qty); });
    S.hold = hold;
    rememberCodes();   // B6 — 오늘 한 번이라도 본 보유 코드(빈 잔고 덮어쓰기 감지용)
    compute();
  }

  /* 계좌 기준값(S.base)과 보유 종목은 **같은 출처**여야 한다.
     data.json 이 더 새로우면 data.json 종목, 자동매매 PC 동기화(kiwoom_live)가 더 새로우면 그 종목.
     (기준은 data.json 값인데 종목 현재가만 kiwoom_live 값이면 5초 시세 델타가 어긋나
      상세보기와 총자산이 1원 단위로 갈라졌다 — 14:00~14:01 사이 10,100원) */
  function holdStocks(k) {
    var live = (S.KW || {})[k] || {};
    var data = ((S.payload || {}).latest || {})[k] || {};
    if ((S.liveOn || {})[k === "kiwoom" ? "kiwoom" : "isa"]) return live.stocks || [];
    // v79 — data.json 이 기준일 때는 data.json 보유만 쓴다. 낡은 kiwoom_live 보유를 되살리면
    //   전량 매도·0종목 계좌가 유령 평가금으로 잡혀 상세보기와 총자산이 갈라졌다.
    return Array.isArray(data.stocks) ? data.stocks : [];
  }

  function compute() {
    var byAcct = {}, plBy = {}, plNBy = {}, fx = fxRate(), stockPl = 0, stockPlN = 0, holdSum = 0;
    ORD.forEach(function (k) { byAcct[k] = 0; });
    S.hold.forEach(function (h) {
      // 해외는 달러 시세 × 실시간 원/달러, 국내는 워커 5초 시세. 없으면 파일 값 그대로.
      var q = h.us ? (S.us[h.code] || null) : S.quotes[h.code];
      var px = h.cur;
      if (q && n0(q.price) > 0 && (!h.us || fx > 0)) px = h.us ? Math.round(n0(q.price) * fx) : n0(q.price);
      h.px = px;
      // 평가금은 index.html 과 같은 1원 반올림 — 계좌 합계가 1원도 어긋나지 않게.
      h.evlt = px === h.cur ? h.evlt0 : Math.round(px * h.qty);
      // 매도 수수료·거래세를 뺀 순손익(기준가에서는 파일 원본 그대로 — 키움 HTS 와 1원 일치).
      h.fee = MC.sellFee(px, h.qty, h.acct, h.name);
      h.pl = MC.netPlOf({ acct: h.acct, pl0: h.pl0, evlt: h.evlt, evlt0: h.evlt0, fee: h.fee, fee0: h.fee0 });
      // 수익률 = 손익 / 매입금액 (파일·index.html 과 같은 기준 — 두 사이트 같은 소수 둘째 자리)
      h.rt = MC.retPct(h.pl, h.buy);
      h.pct = h.us ? null : (q && q.pct != null ? n0(q.pct) : null);
      h.diff = (!h.us && q && q.diff != null) ? n0(q.diff) : null;
      if (h.diff != null) { var dl = h.diff * h.qty; stockPl += dl; stockPlN += 1; plBy[h.acct] = (plBy[h.acct] || 0) + dl; plNBy[h.acct] = (plNBy[h.acct] || 0) + 1; }
      byAcct[h.acct] += (h.evlt - h.evlt0) - (h.fee - h.fee0);
      holdSum += h.evlt;
    });
    ORD.forEach(function (k) { byAcct[k] = Math.round((S.base[k] || 0) + byAcct[k]); });
    // 화면에 보이는 매도비용·세금 — index.html 계좌 줄과 같은 식(주식 + 현금 − 계좌금액).
    S.costLive = {};
    ORD.forEach(function (k) {
      if (k === "okx") return;
      var ev = 0;
      S.hold.forEach(function (h) { if (h.acct === k) ev += h.evlt; });
      S.costLive[k] = Math.round(ev + n0((S.cashAcc || {})[k]) - n0(byAcct[k]));
    });
    // OKX 선물 포지션은 index.html 만 마크가격으로 실시간 반영한다(대시보드는 파일 값 그대로).
    // shortcut: 포지션이 열리면 OKX 계좌가 어긋난다 — 필요해지면 /okx 폴링을 이식.
    S.byAcct = byAcct;
    S.holdSum = holdSum;
    S.stockPl = stockPl;
    S.plBy = plBy;
    S.stockPlN = stockPlN;
    S.plNBy = plNBy;
    var tot = 0;
    ORD.forEach(function (k) { tot += byAcct[k] || 0; });
    S.tot = tot;
    S.totLive = tot - S.totBase;
    S.since = {};
    ORD.forEach(function (k) { S.since[k] = acctFirstSeen(k); });   // v82 — 계좌별 추적 시작일(기준일 없는 계좌 표시용)
    syncPeriod();
    D.snap = {
      total: tot, base: S.totBase, baseAccts: S.base, live: S.totLive, accounts: byAcct, holdSum: holdSum,
      holdings: S.hold.map(function (h) { return [h.name, h.code, h.qty, h.avg, h.px, h.evlt]; })
    };
  }

  /* 검증용(v76) — 자산추이 차트가 실제로 그린 점(시각·값·순수수익)과 입출금 마커(하네스가 읽는다). */
  window.__assetProbe = function () {
    if (!S.payload) return null;
    var pts = assetPoints();
    var last = pts[pts.length - 1] || null;
    var bad = pts.filter(function (q) { return !isFinite(q.t) || !isFinite(q.v); });
    var sampleIdx = [];
    [0, 0.125, 0.25, 0.5, 0.75, 0.875, 1].forEach(function (f) {
      var ix = Math.max(0, Math.min(pts.length - 1, Math.round((pts.length - 1) * f)));
      if (sampleIdx.indexOf(ix) < 0) sampleIdx.push(ix);
    });
    return {
      rng: S.rng, filter: S.filter, mode: S.chartMode || "asset", n: pts.length,
      samples: sampleIdx.map(function (ix) {
        var q = pts[ix];
        return { t: q.t, v: Math.round(q.v), inv: Math.round(q.inv), raw: Math.round(q.raw), ts: q.ts || "", date: q.date || "", label: q.label || "" };
      }),
      first: pts[0] ? { t: pts[0].t, v: Math.round(pts[0].v), inv: Math.round(pts[0].inv), raw: pts[0].raw != null ? Math.round(pts[0].raw) : null, ts: pts[0].ts || "", date: pts[0].date || "" } : null,
      last: last ? { t: last.t, v: Math.round(last.v), inv: Math.round(last.inv), raw: Math.round(last.raw), ts: last.ts || "", date: last.date || "", label: last.label || "" } : null,
      hasNaN: bad.length > 0, badN: bad.length,
      badPts: bad.slice(0, 5).map(function (q) { return { t: q.t, v: q.v, inv: q.inv, ts: q.ts || "", date: q.date || "", label: q.label || "" }; }),
      accTot: Math.round(accTot()),
      markers: (window.__trMarkers || []).map(function (m) { return { date: m.date, net: m.net }; }),
      charts: Object.keys(S.charts).length
    };
  };

  /* 검증용 — 5초 틱 뒤 화면에 실제로 쓰이는 값을 index.html 과 1원 단위로 대조한다(하네스가 읽는다). */
  window.__feeProbe = function () {
    if (!S.payload) return null;
    var out = { at: String(S.payload.updated_at || ""), tot: S.tot, base: S.totBase, accts: {}, rows: [] };
    ORD.forEach(function (k) {
      out.accts[k] = { total: n0(S.byAcct[k]), cost0: n0((S.cost0 || {})[k]) };
    });
    S.hold.forEach(function (h) {
      out.rows.push({ acct: h.acct, name: h.name, code: h.code || "", qty: h.qty, avg: h.avg, px: h.px, evlt: h.evlt, pl: h.pl, rt: h.rt, us: !!h.us });
    });
    var td = ((S.payload.period_summary || {}).today || {}).all || {};
    out.today = { from: n0(td.from_total_krw), flow: n0(td.net_flow_krw), chg: n0(td.asset_change_krw), inv: n0(td.inv_return_krw), pct: n0(td.inv_pct) };
    return out;
  };
  /* 검증용(v82) — 계좌북이 지금 기간(S.rng)에 보여 주는 계좌별 순수 투자손익과 그 근거 값(하네스가 DOM·data.json 과 대조). */
  window.__bookProbe = function () {
    if (!S.payload) return null;
    var ps = ((S.payload || {}).period_summary || {})[S.rng] || {};
    var rows = ORD.map(function (k) {
      var row = ps[PSKEY[k]] || null, bs = bookState(k);
      return {
        acc: k, psKey: PSKEY[k], label: ACCT[k].label, ok: !!bs.ok, track: !!bs.track, why: bs.ok ? "ok" : (bs.why || "none"), since: bs.since || "",
        inv: (bs.ok || bs.track) ? n0(bs.inv) : null, pct: (bs.ok || bs.track) ? n0(bs.pct) : null,
        from: row ? n0(row.from_total_krw) : null, flow: row ? n0(row.net_flow_krw) : null,
        cur: row ? n0(row.cur_total_krw) : null, avg: row ? n0(row.avg_total_krw) : null, has: !!row
      };
    });
    var pf = perfOf(S.rng);
    return {
      rng: S.rng, label: RNG_LABEL[S.rng] || "", filter: S.filter, at: String(S.payload.updated_at || ""), pv: !!S.pv,
      hint: (($id("bkHint") || {}).textContent || "").trim(),
      rows: rows,
      sumOk: Math.round(rows.reduce(function (s, r) { return s + (r.ok ? r.inv : 0); }, 0)),
      nOk: rows.filter(function (r) { return r.ok; }).length, nNew: rows.filter(function (r) { return !r.ok && r.why === "new"; }).length,
      perfOk: !!pf.ok, perfInv: pf.ok ? pf.inv : null, perfPct: pf.ok ? pf.pct : null, perfFrom: pf.from_label || "",
      perfWhy: pf.why || "", perfSince: pf.since || "", perfTrack: !!pf.track, perfChg: pf.ok ? pf.chg : null, perfFlow: pf.ok ? pf.flow : null,
      perfExcluded: pf.excluded || 0, perfExcList: pf.excList || []
    };
  };
  /* 검증용 — 선택 종목(보유·타점)의 해석값과 시세 표본(하네스가 DOM과 대조한다). */
  window.__selProbe = function () {
    if (!S.payload) return null;
    var sj = S.sel ? selSubject(S.sel) : null;
    return {
      sel: S.sel, mode: S.mode, insp: S.insp, ticks: D.ticks,
      targetCodes: gpTargetCodes(), quotes: S.quotes,
      subject: sj ? { code: sj.code, name: sj.name, px: sj.px, diff: sj.diff, pct: sj.pct,
        held: !!sj.g, target: sj.t, quote: sj.quote } : null
    };
  };

  /* 기간 요약의 '현재자산'도 파일에 적힌 값이 아니라 지금 계좌 합으로 다시 계산한다 —
     index.html syncPeriodSummaryNow 와 같은 식(자산변화 − 순입금 = 순수 투자수익). */
  function syncPeriod() {
    var ps = ((S.payload || {}).period_summary) || {}, now = { all: S.tot };
    ORD.forEach(function (k) { now[PSKEY[k]] = S.byAcct[k] || 0; });
    Object.keys(ps).forEach(function (pk) {
      var e = ps[pk] || {};
      // v85 — data.json 기준점이 낡았으면 '오늘'을 낡은 기준으로 다시 계산하지 않는다(이틀치 합산 금지).
      if (pk === "today" && S.staleToday) return;
      Object.keys(now).forEach(function (k) {
        var a = e[k];
        if (!a) return;
        a.cur_total_krw = Math.round(now[k]);
        a.asset_change_krw = Math.round(a.cur_total_krw - (a.from_total_krw || 0));
        a.inv_return_krw = Math.round(a.asset_change_krw - (a.net_flow_krw || 0));
        if (Number.isFinite(a.avg_total_krw) && a.avg_total_krw) a.inv_pct = +((a.inv_return_krw / a.avg_total_krw) * 100).toFixed(2);
      });
    });
    if (!S.staleToday && ps.today && S.KW && S.KW.updated_at) {
      var ld = String(S.KW.updated_at).slice(0, 10);
      var kwR = Array.isArray(S.KW.daily_pnl) ? S.KW.daily_pnl.find(function (d) { return d && d.date === ld; }) : null;
      var isaR = Array.isArray(S.KW.daily_pnl_isa) ? S.KW.daily_pnl_isa.find(function (d) { return d && d.date === ld; }) : null;
      if (kwR && ps.today.kiwoom) ps.today.kiwoom.realized_krw = Math.round(n0(kwR.realized_pl));
      if (isaR && ps.today.kiwoom_isa) ps.today.kiwoom_isa.realized_krw = Math.round(n0(isaR.realized_pl));
      if (ps.today.all) ps.today.all.realized_krw = Math.round(n0((ps.today.kiwoom || {}).realized_krw) + n0((ps.today.kiwoom_isa || {}).realized_krw) + n0((ps.today.okx || {}).realized_krw));
    }
  }

  /* v85 — data.json 기준점이 낡았을 때 '오늘' 표시용 대체값: 5초 시세의 전일 종가 대비 보유주식 등락.
     이틀치 합산(구 기준일 ~ 지금)을 '오늘 순수 투자수익'으로 절대 보여 주지 않는다. */
  function staleTodayOf(k) {
    if (!S.stockPlN) return { pct: 0, krw: null, stale: true };
    if (k !== "all" && !n0((S.plNBy || {})[k])) return { pct: 0, krw: null, stale: true };
    var sp = k === "all" ? S.stockPl : n0((S.plBy || {})[k]);
    var hv = k === "all" ? S.holdSum : acctHoldSum(k);
    var base = hv - sp;
    return { pct: base ? sp / base * 100 : 0, krw: Math.round(sp), stale: true };
  }
  function todayOf(k) {
    if (S.staleToday) return staleTodayOf(k);
    var ps = ((S.payload || {}).period_summary || {}).today || {};
    var row = ps[(ACCT[k] || {}).ps || k] || {};
    return { pct: n0(row.inv_pct), krw: n0(row.inv_return_krw) };
  }

  /* ── 계좌 필터가 고른 계좌의 값 — 상단 금액·자산추이·기간 성과·홈 미니 차트가 같은 숫자를 쓰게 한 곳에 모은다 ── */
  function accTot() { return S.filter === "all" ? S.tot : n0(S.byAcct[S.filter]); }
  function accFld() { return S.filter === "all" ? "total_krw" : (ACCT[S.filter] || {}).key; }   // history·snapshots 의 계좌 필드
  function psRow(rng) {
    var ps = ((S.payload || {}).period_summary || {})[rng] || {};
    return ps[S.filter === "all" ? "all" : PSKEY[S.filter]] || {};
  }
  function assetTitle() { return S.filter === "all" ? "총자산 추이" : (ACCT[S.filter] || {}).label + " 자산 추이"; }

  /* ── v82 — 계좌북: 선택 기간(S.rng) 동안 계좌마다 얼마를 벌었는지(입출금 제외 순수 투자손익) ──
     period_summary[rng][계좌] 의 inv_return_krw·inv_pct 를 그대로 쓴다(5초 시세 반영분도 syncPeriod 가
     cur_total_krw·inv_return_krw·inv_pct 를 다시 계산해 넣는다).
     기간 기준일 자산(from_total_krw)이 없는 계좌(기간 중에 새로 추적을 시작: ISA 12/08 · 토스 12/10 ·
     미래에셋 12/16)는 기준일이 0이라 입출금을 수익으로 부풀리게 된다 — 그래서 금액·수익률을 지어내지 않고
     '—' 와 추적 시작일(12/08~)만 보여 준다. */
  function acctFirstSeen(k) {
    var fld = (ACCT[k] || {}).key;
    var hist = ((S.payload || {}).history) || [];
    for (var i = 0; i < hist.length; i++) {
      if (n0(hist[i][fld]) > 0) {
        var d = String(hist[i].date || hist[i].ts || "");
        return d.length >= 10 ? d.slice(5, 10).replace("-", "/") : "";
      }
    }
    return "";
  }
  function bookState(k, rng) {
    var R0 = rng || S.rng;
    if (R0 === "today" && S.staleToday) return { ok: false, why: "stale", since: "" };
    var ps = ((S.payload || {}).period_summary || {})[R0] || {};
    var row = ps[PSKEY[k]] || null;
    if (!row || row.inv_return_krw == null || !isFinite(Number(row.inv_return_krw)))
      return { ok: false, why: "none", since: "" };
    if (n0(row.from_total_krw) <= 0) {
      // v86 — 기간 기준일이 없는(기간 중 추적 시작) 계좌: '—' 대신 추적 시작일부터의 실제 순수 투자수익·수익률을 보여 준다.
      //   5초 시세 반영분은 syncPeriod 가 row.inv_return_krw·inv_pct 에 다시 계산해 넣는다.
      return { ok: false, why: "new", track: true, since: (S.since && S.since[k]) || acctFirstSeen(k),
        inv: Math.round(n0(row.inv_return_krw)), pct: n0(row.inv_pct) };
    }
    return { ok: true, inv: n0(row.inv_return_krw), pct: n0(row.inv_pct) };
  }
  /* v84 — 기간 성과: 계좌북에 보이는(기준일이 있는) 행의 합만 센다.
     기준일(from_total_krw)이 없는 계좌(ISA 12/08~ · 토스 12/10~ · 미래에셋 12/16~)는 계좌북에 '—'로
     숨기므로 기간 성과에서도 빼고, 뺀 금액을 excList 에 남겨 화면에 함께 밝힌다(1원 일치).
     계좌 하나를 고른 경우 그 계좌에 기준일이 없으면 ok:false(표시는 '—' + 추적 시작일). */
  function perfAll(rng) {
    var R0 = rng || S.rng;
    if (R0 === "today" && S.staleToday) return { ok: false, why: "stale", inv: 0, pct: 0, chg: 0, flow: 0, avg: 0, from_label: (S.todayBase || {}).fromLabel || "", excluded: 0, excList: [], nOk: 0 };
    var ps = ((S.payload || {}).period_summary || {})[R0] || {};
    var inv = 0, chg = 0, flow = 0, avg = 0, nOk = 0, excluded = 0, excList = [];
    ORD.forEach(function (k2) {
      var r = ps[PSKEY[k2]] || null; if (!r) return;
      if (n0(r.from_total_krw) > 0) {
        inv += n0(r.inv_return_krw); chg += n0(r.cur_total_krw) - n0(r.from_total_krw);
        flow += n0(r.net_flow_krw); avg += n0(r.avg_total_krw); nOk++;
      } else {
        var ev = Math.round(n0(r.inv_return_krw) || 0);
        excluded += ev;
        excList.push({ acc: k2, label: ACCT[k2].label, inv: ev, since: (S.since && S.since[k2]) || acctFirstSeen(k2) });
      }
    });
    return { ok: nOk > 0, inv: Math.round(inv), pct: avg ? +((inv / avg) * 100).toFixed(2) : 0, chg: Math.round(chg), flow: Math.round(flow),
      avg: Math.round(avg), from_label: ps.from_label || "", excluded: Math.round(excluded), excList: excList, nOk: nOk };
  }
  function perfOf(rng) {
    var R0 = rng || S.rng;
    if (S.filter === "all") return perfAll(R0);
    if (R0 === "today" && S.staleToday) return { ok: false, why: "stale", since: "", from_label: (S.todayBase || {}).fromLabel || "" };
    var ps = ((S.payload || {}).period_summary || {})[R0] || {};
    var k = S.filter, row = ps[PSKEY[k]] || null, bs = bookState(k, R0);
    if (!bs.ok && bs.track) {
      // v86 — 계좌 하나를 고른 상태에서 그 계좌의 기간 기준일이 없으면, 추적 시작일부터의 실제 수익으로 보여 준다.
      return { ok: true, track: true, since: bs.since || "", inv: Math.round(bs.inv), pct: bs.pct,
        chg: Math.round(n0(row.cur_total_krw) - n0(row.from_total_krw)), flow: Math.round(n0(row.net_flow_krw)),
        avg: Math.round(n0(row.avg_total_krw)), from_label: (bs.since ? bs.since + "~ 추적 시작" : (ps.from_label || "")), excluded: 0, excList: [] };
    }
    if (!bs.ok) return { ok: false, why: bs.why || "none", since: bs.since || "", from_label: ps.from_label || "" };
    return { ok: true, inv: Math.round(bs.inv), pct: bs.pct, chg: Math.round(n0(row.cur_total_krw) - n0(row.from_total_krw)),
      flow: Math.round(n0(row.net_flow_krw)), avg: Math.round(n0(row.avg_total_krw)), from_label: ps.from_label || "", excluded: 0, excList: [] };
  }

  /* ── 티커 테이프 (값만 갱신 — DOM 재생성 없음) ───────── */
  var TAPE = [
    { k: "코스피", t: "idx", id: "KOSPI" }, { k: "코스닥", t: "idx", id: "KOSDAQ" },
    { k: "나스닥", t: "idx", id: "NASDAQ" }, { k: "S&P500", t: "idx", id: "SP500" },
    { k: "BTC", t: "btc" }, { k: "원/달러", t: "fx" }
  ];
  function paintTapeStatic() {
    var items = TAPE.slice(), seenCode = {};
    S.hold.forEach(function (h) {
      if (h.code && !h.us && !seenCode[h.code]) {
        seenCode[h.code] = true;
        items.push({ k: h.name.replace(/^\*/, ""), t: "stock", code: h.code });
      }
    });
    // 종목 구성이 같으면 다시 그리지 않는다(수동 새로고침이 테이프를 '—'로 되돌리지 않게)
    var sig = items.map(function (it) { return it.t + ":" + (it.code || it.id || it.t); }).join(",");
    if (sig === S.tapeSig) return;
    S.tapeSig = sig;
    var html = items.map(function (it) {
      var key = it.t === "stock" ? it.code : (it.id || it.t);
      return '<span class="tick" data-t="' + it.t + '" data-k="' + esc(key) + '">'
        + '<span class="k">' + esc(it.k) + "</span>"
        + '<span class="v">—</span><span class="c num">—</span>'
        + '<span class="rg"><s style="transform:translateX(11px)"></s></span></span>';
    }).join("");
    $id("tapeTrack").innerHTML = html + html;
  }
  function setTape(kind, key, val, pct, range) {
    var nodes = document.querySelectorAll('.tick[data-t="' + kind + '"][data-k="' + esc(key) + '"]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i], v = el.querySelector(".v"), c = el.querySelector(".c");
      if (v && v.textContent !== val) {
        v.textContent = val;
        el.classList.remove("fl", "fd");
        void el.offsetWidth;
        if (n0(pct) > 0) el.classList.add("fl");
        else if (n0(pct) < 0) el.classList.add("fd");
        (function (e) { setTimeout(function () { e.classList.remove("fl", "fd"); }, 650); })(el);
      }
      if (c) { setTxt(c, fp(pct, 2)); c.className = "c num " + cls(pct); }
      var mark = el.querySelector(".rg s");
      if (mark) {
        var pos = 50;
        if (range && range[1] > range[0]) pos = Math.max(0, Math.min(100, (range[2] - range[0]) / (range[1] - range[0]) * 100));
        var rw = mark.parentNode.clientWidth || 28;
        mark.style.transform = "translateX(" + Math.round(pos / 100 * (rw - 2)) + "px)";
      }
    }
  }

  /* ── 좌측: 총자산 · 계좌북 · 오늘 ───────────────────── */
  function paintTotal() {
    // 계좌를 고르면 큰 금액·오늘 등락·5초 시세 반영분도 그 계좌 값 (기준값도 계좌 기준)
    var val = accTot(), base = S.filter === "all" ? S.totBase : n0(S.base[S.filter]), liveD = val - base;
    var totEl = $id("tot"), totTxt = mAmt(val) + "<s>원</s>";
    if (totEl && totEl.innerHTML !== totTxt) {
      totEl.innerHTML = totTxt;
      if (S._totSeen) pulse(totEl);
    }
    S._totSeen = true;
    if (totEl) {
      var ccl = S.filter === "all"
        ? ORD.reduce(function (s, k) { return s + n0((S.costLive || {})[k]); }, 0)
        : n0((S.costLive || {})[S.filter]);
      totEl.title = "평가금 + 현금 − 예상 매도비용·세금 = 지금 팔면 받는 금액(정산 예상)"
        + (ccl ? " · 매도비용·세금 " + mAmt(ccl) + "원" : "");
    }
    var td = todayOf(S.filter), sp = $id("totDl") ? $id("totDl").querySelector("span") : null;
    if (sp) {
      setTxt(sp, S.payload ? (td.krw == null ? "\u2014 (\uae30\uc900 \uc9c0\uc5f0)" : (mSgn(td.krw) + "\uc6d0 (" + fp(td.pct, 2) + ")")) : "\u2014");
      sp.className = cls(td.krw);
    }
    var dlEm = $id("totDl") ? $id("totDl").querySelector("em") : null;
    if (dlEm) setTxt(dlEm, S.staleToday ? "\uc624\ub298 \ubcf4\uc720\uc8fc\uc2dd \ub4f1\ub77d(\uae30\uc900 \uc9c0\uc5f0)" : "\uc624\ub298 \uc21c\uc218 \ud22c\uc790\uc218\uc775");
    var tdBox = $id("totDl");
    if (tdBox) tdBox.title = S.staleToday
      ? ("\uae30\uc900 \ub370\uc774\ud130(" + ((S.todayBase || {}).fromLabel || "") + ")가 낡아 오늘 하루 손익을 계산할 수 없습니다 — 5초 시세 전일 종가 대비 보유주식 등락으로 표시합니다")
      : "";
    setTxt($id("totLbl"), S.filter === "all" ? "내 총자산(5계좌)" : (ACCT[S.filter] || {}).label + " 자산");
    setTxt($id("srcTs"), (S.baseTs || "\u2014") + (S.staleToday ? " (\uc9c0\uc5f0)" : ""));
    setTxt($id("todayNote"), S.staleToday ? "\uae30\uc900 \uc9c0\uc5f0 · \ubcf4\uc720\uc8fc\uc2dd \ub4f1\ub77d" : "\uc785\ucd9c\uae08 \uc81c\uc678");
    var sb = $id("srcBase"); if (sb) setTxt(sb, mAmt(base));
    var lv = $id("srcLive");
    if (lv) { setTxt(lv, mSgn(liveD)); lv.className = cls(liveD); }
    var bd = $id("dataBadge");
    if (bd) {
      var warn = (S.deadAccts && S.deadAccts.length) || NET.fail >= 2;
      setTxt(bd, S.staleToday ? "\uae30\uc900 \uc9c0\uc5f0" : ((S.deadAccts && S.deadAccts.length) ? "잔고 미수신" : (NET.fail >= 2 ? "오프라인" : "실시간")));
      bd.className = "dbadge" + ((warn || S.staleToday) ? " warn" : "");
    }
  }
  function paintAccts() {
    var tot = S.tot || 1;
    var rngLab = RNG_LABEL[S.rng] || "오늘";
    var hint = $id("bkHint");
    if (hint) {
      var hintTxt = "평가금 · " + rngLab + " · 비중";
      if (hint.textContent !== hintTxt) hint.textContent = hintTxt;
      hint.title = "선택한 기간(" + rngLab + ") 동안 계좌별 입출금 제외 순수 투자손익(원·%) · — 는 기간 기준일에 기록이 없어 추적 시작일만 표시"
        + (S.rng === "today" ? " · 5계좌 합계 = 기간 성과 오늘 순수 투자수익" : "");
    }
    var rows = $id("accts").querySelectorAll(".arow");
    for (var i = 0; i < rows.length; i++) {
      var k = rows[i].dataset.acc, a = ACCT[k];
      var v = S.byAcct[k] || 0, bs = bookState(k);
      var w = v > 0 ? Math.max(0.4, Math.min(100, v / tot * 100)) : 0;
      setTxt(rows[i].querySelector(".av"), S.payload ? mAmt(v) : "\u2014");
      var ap = rows[i].querySelector(".ap"), apv = rows[i].querySelector(".apv"), apr = rows[i].querySelector(".apr");
      var asinceEl = rows[i].querySelector(".asince");
      if (asinceEl && !asinceEl.hidden) { asinceEl.hidden = true; asinceEl.textContent = ""; }
      var plTxt = "";
      if (!S.payload) {
        ap.className = "ap flat none";
        if (apv) setTxt(apv, "\u2014");
        if (apr) { setTxt(apr, ""); apr.className = "apr"; }
      } else if (bs.ok) {
        ap.className = "ap " + cls(bs.inv);
        if (apv) setTxt(apv, mSgn(bs.inv) + "\uc6d0");
        if (apr) { setTxt(apr, fp(bs.pct, 2)); apr.className = "apr"; }
        plTxt = rngLab + " 순수 투자손익 " + mSgn(bs.inv) + "\uc6d0 (" + fp(bs.pct, 2) + ")";
      } else if (bs.why === "stale") {
        // v85 — data.json 기준점 지연: 이틀치 합산 대신 '지연'만 표시한다.
        ap.className = "ap flat none";
        if (apv) setTxt(apv, "\u2014");
        if (apr) { setTxt(apr, "지연"); apr.className = "apr since"; }
        plTxt = rngLab + " 기준 지연 — 데이터 갱신 필요";
      } else if (bs.why === "new") {
        // v86 — 추적 시작일부터의 실제 순수 투자손익(+원 · %)을 이름 아래 시작일(12/08~부터)과 함께 보여 준다.
        var sinceTxt = bs.since ? bs.since + "~부터" : "";
        if (asinceEl && sinceTxt) { if (asinceEl.textContent !== sinceTxt) asinceEl.textContent = sinceTxt; asinceEl.hidden = false; }
        if (bs.track) {
          ap.className = "ap " + cls(bs.inv);
          if (apv) setTxt(apv, mSgn(bs.inv) + "\uc6d0");
          if (apr) { setTxt(apr, fp(bs.pct, 2)); apr.className = "apr"; }
          plTxt = rngLab + " 기준일 이전 기록 없음" + (bs.since ? " · " + bs.since + "~ 추적 시작" : "") + " — 추적 시작일부터의 순수 투자손익 " + mSgn(bs.inv) + "\uc6d0 (" + fp(bs.pct, 2) + ")";
        } else {
          ap.className = "ap flat none";
          if (apv) setTxt(apv, "\u2014");
          if (apr) { setTxt(apr, ""); apr.className = "apr"; }
          plTxt = rngLab + " 기준일 이전 기록 없음" + (bs.since ? " · " + bs.since + " 추적 시작" : "") + " — 기간 손익 —";
        }
      } else {
        ap.className = "ap flat none";
        if (apv) setTxt(apv, "\u2014");
        if (apr) { setTxt(apr, ""); apr.className = "apr"; }
        plTxt = rngLab + " 기간 기록 없음";
      }
      setTxt(rows[i].querySelector(".aw"), S.payload ? w.toFixed(1) + "%" : "\u2014");
      rows[i].querySelector(".bar i").style.width = w.toFixed(1) + "%";
      var costTip = "";
      if (S.costLive && S.costLive[k]) {
        var cac = (S.creditAcct || {})[k];
        if (k === "kiwoom" && cac && cac.kind !== "none") {
          costTip = " · " + cac.label + (cac.kind === "estimated" ? " 약 " : " ") + mAmt(cac.amount) + "\uc6d0 반영" + (cac.kind === "estimated" ? "(추정)" : "");
        } else {
          costTip = " · 매도비용·세금 " + mAmt(S.costLive[k]) + "\uc6d0 반영(정산 예상)";
        }
      }
      rows[i].title = a.label + " " + mAmt(v) + "\uc6d0 · " + plTxt + " · 입출금 제외" + costTip;
    }
    var spec = "";
    ORD.forEach(function (k) {
      var p = (S.byAcct[k] || 0) / tot * 100;
      spec += '<i style="width:' + Math.max(0.4, p).toFixed(2) + "%;background:" + ACCT[k].color + '"></i>';
      var cell = $id("lg").querySelector('[data-lg="' + k + '"]');
      if (cell) setTxt(cell.lastChild, ACCT[k].short + " " + p.toFixed(1) + "%");
    });
    $id("spec").innerHTML = spec;
    paintFoot();
  }
  /* 순현금/미수 + 주식 + 코인 = 총자산 — 계좌 필터를 고르면 그 계좌 기준으로 다시 나눈다.
     (전체 보기에서는 필터와 상관없이 같은 숫자만 보여 주면 필터가 뭐 하는 건지 알 수 없었다) */
  function paintFoot() {
    var foot = $id("bkFoot");
    if (!foot) return;
    if (!S.payload) { foot.textContent = "\u2014"; return; }
    var f = S.filter === "all" ? null : S.filter;
    var tot = f ? n0(S.byAcct[f]) : S.tot;
    var stock = f ? (f === "okx" ? 0 : acctHoldSum(f)) : S.holdSum;
    var coin = f ? (f === "okx" ? tot : 0) : n0(S.byAcct.okx);
    var netCash = Math.round(tot - stock - coin);
    foot.textContent = (netCash < 0 ? "미수/차입 " + mSgn(netCash) : "순현금 " + mAmt(netCash))
      + " · 주식 " + mAmt(stock) + " · 코인 " + mAmt(coin) + (f ? " · " + ACCT[f].short + " 기준" : "");
    var kwD2 = n0(((((S.payload || {}).latest || {}).kiwoom || {}).d2_deposit_krw));
    var acCr = (S.creditAcct || {}).kiwoom;
    var footCredTxt = "";
    if (acCr && acCr.kind === "explicit") {
      var netKwDebt = Math.round(acctHoldSum("kiwoom") - n0(S.byAcct.kiwoom));
      var crMinusD2 = Math.round(acCr.amount - kwD2);
      var crGap = Math.round(netKwDebt - crMinusD2);
      footCredTxt = "미수/차입 " + mAmt(netKwDebt) + "원 = 신용융자 " + mAmt(acCr.amount) + "원 − D+2 예수금 " + mAmt(kwD2) + "원" + (Math.abs(crGap) >= 10 ? (crGap > 0 ? " + " : " − ") + mAmt(Math.abs(crGap)) + "원 차이(정산·수수료)" : "");
    }
    foot.title = "순현금(또는 미수/차입) + 주식 평가금 + 코인 = " + (f ? ACCT[f].label + " " : "") + "총자산 " + mAmt(tot) + "\uc6d0"
      + (footCredTxt ? "\n" + footCredTxt : "");
    // v80 — 신용매매 계좌(키움 일반)는 별도 줄에 신용/미수 차감(실제 또는 추정)을 정직하게 적는다.
    // v84 — '미수/차입'과 신용융자 숫자가 다른 이유(신용융자 − D+2 예수금 ± 정산 차이)를 같은 줄에 밝힌다.
    var bkCred = $id("bkCred");
    if (bkCred) {
      var cnote = "";
      if (!f || f === "kiwoom") {
        var ac = (S.creditAcct || {}).kiwoom;
        if (ac && ac.kind !== "none") {
          cnote = ac.label + (ac.kind === "estimated" ? " 약 " : " ") + mAmt(ac.amount) + "원"
            + (ac.amount > 0 && ac.gross > 0 ? " · 내 돈 " + ac.ownPct.toFixed(1) + "% · 신용 " + ac.creditPct.toFixed(1) + "%" : "")
            + (ac.kind === "estimated" ? " · 대출일·만기 미확인" : "")
            + (ac.kind === "explicit" && kwD2 ? " · D+2 예수금 " + mAmt(kwD2) + "원 차감 ± 정산 차이 = 미수/차입" : "")
            + (f ? "" : " · 키움 일반");
        }
      }
      if (cnote) { bkCred.hidden = false; bkCred.textContent = cnote; } else { bkCred.hidden = true; bkCred.textContent = ""; }
    }
  }
  /* ── 우측 레일: 기간 성과 (차트 탭이 고른 기간의 숫자) ─────── */
  function paintPerf() {
    var pf = perfOf(S.rng);
    setTxt($id("pfRng"), (RNG_LABEL[S.rng] || "—") + (S.filter === "all" ? "" : " · " + (ACCT[S.filter] || {}).label));
    var basisTxt = pf.ok ? (pf.from_label ? pf.from_label + " 기준" : "기록 없음")
      : (pf.why === "stale" ? ("기준 지연 · " + (pf.from_label || "기준") + " — 데이터 갱신 필요")
        : (pf.why === "new" ? "기준일 없음" + (pf.since ? " · " + pf.since + "~ 추적 시작" : "") : "기록 없음"));
    setTxt($id("pfBasis"), basisTxt);
    var inv = pf.ok ? pf.inv : null, pct = pf.ok ? pf.pct : null, chg = pf.ok ? pf.chg : null, flow = pf.ok ? pf.flow : null;
    var setP = function (id, txt, v) {
      var el = $id(id);
      if (!el) return;
      setTxt(el, txt);
      el.className = v == null ? "" : cls(v);
    };
    setP("pfInv", pf.ok ? mSgn(inv) + "원" : "\u2014", inv);
    setP("pfPct", pf.ok ? fp(pct, 2) : "\u2014", pct);
    setP("pfChg", pf.ok ? mSgn(chg) + "원" : "\u2014", chg);
    setP("pfFlow", pf.ok ? mSgn(flow) + "원" : "\u2014", null);
    // v84 — 기준일이 없어 계좌북에 '—'로 숨긴 계좌의 수익은 기간 성과에서도 빼고, 뺀 금액을 여기에 밝힌다.
    var noteRow = $id("pfNoteRow"), noteEl = $id("pfNote");
    if (noteRow && noteEl) {
      var exc = pf.excList || [];
      if (S.filter === "all" && pf.ok && (pf.excluded || exc.length)) {
        noteRow.hidden = false;
        // v86 — 추적 시작이 늦은 계좌의 수익은 합계에서 빼고 '추적중 N계좌 별도 +원'으로 옆에 밝힌다(내역은 툴팁).
        var lblEl = $id("pfNoteLbl");
        if (lblEl) setTxt(lblEl, "추적중 " + exc.length + "계좌 별도");
        noteEl.textContent = mSgn(pf.excluded || 0) + "원";
        noteEl.className = (pf.excluded || 0) ? cls(pf.excluded) : "";
        noteRow.title = "기간 기준일이 없어 기간 성과 합계에서 뺀 계좌 — 각 계좌의 추적 시작일부터의 순수 투자수익을 따로 셉니다: "
          + exc.map(function (x) { return x.label + " " + mSgn(x.inv) + "원" + (x.since ? " (" + x.since + "~)" : ""); }).join(" · ");
      } else noteRow.hidden = true;
    }
    // 수익률의 분모(기간 평균자산)는 tooltip 으로만 — 좁은 폭에서 값이 잘리지 않게
    var bp = $id("pfPct");
    if (bp && bp.parentNode) bp.parentNode.title = pf.ok ? "수익률 = 순수 투자수익 / 기간 평균자산 " + mAmt(n0(pf.avg)) + "원" : "기준일 기록 없음 — 추적 시작일만 표시";
  }

  function paintToday() {
    // 위 큰 금액과 같은 계좌 기준 — '오늘' 카드만 총자산으로 남으면 같은 이름의 숫자가 두 개가 된다
    var f = S.filter === "all" ? null : S.filter, t = todayOf(S.filter);
    var liveD = accTot() - (f ? n0(S.base[f]) : S.totBase);
    var spl = f ? n0(S.plBy[f]) : S.stockPl;
    // v70 — '오늘' 요약의 손익 줄(#tPl)이 오늘 순수 투자수익을 보여 준다(중복 행 정리)
    var inv = $id("tInv");
    if (inv) {
      inv.textContent = t.krw == null ? "\u2014 (\uae30\uc900 \uc9c0\uc5f0)" : (mSgn(t.krw) + "\uc6d0 (" + fp(t.pct, 2) + ")");
      inv.className = cls(t.krw);
    }
    var lv = $id("tLive");
    lv.textContent = mSgn(liveD) + "원";
    lv.className = cls(liveD);
    var sp = $id("tStock");
    sp.textContent = mSgn(spl) + "원";
    sp.className = cls(spl);
    var k = S.idx.KOSPI, ke = $id("tKospi");
    if (k) { ke.textContent = fq(k.price) + " " + fp(k.pct, 2); ke.className = cls(k.pct); }
  }

  /* ── 보유 표 (행은 한 번만 그린다) ───────────────────── */
  /* 비중 기준 — 계좌를 고르면 그 계좌 총액(주식 평가금 + 예수금) 대비, 전체면 보유 주식 합 대비.
     전체 화면의 숫자는 그대로 두고, 계좌를 눌렀을 때만 그 계좌 안에서의 몫을 보여 준다.
     미수로 주식 평가금이 계좌 총액보다 큰 계좌(키움 일반)는 분모를 주식 평가금 합으로 올려
     합계가 145%처럼 100%를 넘지 않게 한다. */
  function acctHoldSum(k) {
    var s = 0;
    S.hold.forEach(function (h) { if (h.acct === k) s += h.evlt; });
    return s;
  }
  /* v46 — 총 평가손익: 지금 화면에 보이는 종목 묶음의 (현재가−평단)×수량 합계.
     행마다 보여 주는 값(mSgn(h.pl) = 반올림)을 그대로 더해야 푸터·좌측 합계가 행 합과 1원까지 맞는다 —
     평가금(1원 반올림) 기준으로 더하면 소수점 수량(미래에셋)에서 몇 원이 갈렸다. */
  function plSum(list) {
    var pl = 0, buy = 0, ev = 0;
    list.forEach(function (h) { pl += Math.round(n0(h.pl)); buy += n0(h.avg) * n0(h.qty); ev += n0(h.evlt); });
    return { pl: pl, buy: Math.round(buy), ev: Math.round(ev), rt: buy ? pl / buy * 100 : 0 };
  }
  function plScope() {
    var list = S.filter === "all" ? S.hold.slice() : S.hold.filter(function (h) { return h.acct === S.filter; });
    return list.filter(hPass);
  }
  function plText(a) { return mSgn(a.pl) + "원 (" + fp(a.rt, 2) + ")"; }
  /* v70 — 보유 요약 손익을 '오늘 순수 투자수익'(상단 히어로와 같은 값)으로 통일.
     검색·시장·필터로 목록을 좁힌 경우에만 보이는 종목들의 '오늘 등락' 합계를 쓴다. */
  function todayFullScope() {
    return !S.query && S.mkt === "all" && !Object.keys(S.hfilter || {}).some(function (k) { return S.hfilter[k]; });
  }
  function todayOfList(list) {
    var t = todayOf(S.filter);
    if (todayFullScope()) return { krw: t.krw, pct: t.pct, full: true };
    var sum = 0, prev = 0, got = 0;
    list.forEach(function (h) {
      var q = h.us ? (S.us[h.code] || null) : (S.quotes[h.code] || null), chg = null;
      if (!h.us && q && q.diff != null) chg = n0(q.diff) * n0(h.qty);
      else if (q && q.pct != null && h.evlt) { var p = n0(q.pct); if (p > -100) chg = n0(h.evlt) - n0(h.evlt) / (1 + p / 100); }
      if (chg != null) { sum += chg; prev += (n0(h.evlt) - chg); got += 1; }
    });
    if (S.staleToday && !got) return { krw: null, pct: 0, full: false };
    sum = Math.round(sum);
    return { krw: sum, pct: prev ? sum / prev * 100 : 0, full: false };
  }
  function todayDisp(list) {
    var td = todayOfList(list);
    var lbl = td.full ? (S.staleToday ? "오늘 보유주식 등락(지연)" : "오늘 순수 수익") : (S.staleToday ? "오늘 등락(지연)" : "오늘 등락");
    return { krw: td.krw, pct: td.pct, full: td.full, label: lbl };
  }
  /* 좌측 오늘 · 예수금 바 · 모바일 홈 · 보유 푸터(= 검색 결과 포함)를 같은 식으로 다시 쓴다 */
  function paintPl() {
    if (!S.payload || !S.hold) return;
    /* v70 — 왼쪽 '오늘' 요약 · 예수금 바 · 모바일 홈 배지 · 보유 푸터/요약 바를 모두
       '오늘 순수 투자수익'(상단 히어로와 같은 값)으로 통일한다. */
    var tw = todayOf(S.filter), wTxt = tw.krw == null ? "\u2014 (\uae30\uc900 \uc9c0\uc5f0)" : (mSgn(tw.krw) + "\uc6d0 (" + fp(tw.pct, 2) + ")");
    var tTip = S.staleToday ? "오늘 보유주식 등락(기준 지연) — 5초 시세 전일 종가 대비" : "오늘 순수 투자수익 — 자산 변화 − 순입금(상단 히어로와 같은 값)";
    var t = $id("tPl");
    if (t) { setTxt(t, wTxt); t.className = tw.krw ? cls(tw.krw) : ""; t.title = tTip; }
    var c = $id("cbPl");
    if (c) { setTxt(c, wTxt); c.className = "pl num " + (tw.krw ? cls(tw.krw) : ""); c.title = tTip; }
    var h = $id("hmTopPl");
    if (h) { setTxt(h, "오늘 " + wTxt); h.className = "hm-pl " + (tw.krw ? cls(tw.krw) : ""); h.title = tTip; }
    // 푸터는 검색 중이면 검색 결과 기준 — 평가금은 5초 틱에 함께 맞추고, 손익은 오늘 기준으로 표시
    var list = visibleHold(), v = plSum(list), e = document.querySelector("#rows .row.more .evf");
    if (e) setTxt(e, mAmt(v.ev));
    var f = document.querySelector("#rows .row.more .plf"), td = todayDisp(list);
    if (f) setHtml(f, td.label + " <b class=\"" + (td.krw ? cls(td.krw) : "") + "\">" + (td.krw == null ? "—" : (mSgn(td.krw) + "원")) + "</b>" + (td.krw == null ? "" : " (" + fp(td.pct, 2) + ")"));
    // v48 — 모바일 보유 탭 상단 요약 바: 푸터와 같은 list·같은 todayDisp → 두 곳 숫자가 1원까지 같다
    var sp = $id("hsP");
    if (sp) {
      var td2 = todayDisp(list), lbl = $id("hsPlLbl");
      setTxt($id("hsN"), list.length + "종목");
      setTxt($id("hsEv"), mAmt(v.ev));
      if (lbl) setTxt(lbl, td2.label);
      setTxt($id("hsPlv"), td2.krw == null ? "—" : mSgn(td2.krw));
      setTxt($id("hsPlr"), td2.krw == null ? "" : ("(" + fp(td2.pct, 2) + ")"));
      $id("hsPlv").className = td2.krw ? cls(td2.krw) : "";   // 부호는 숫자에만 물들인다(라벨은 tx2 — 푸터와 같은 결)
    }
  }
  function weightBase() {
    // 시장을 골랐으면 그 시장 종목들 안에서의 비중(합 100%) — 해외만 볼 때 0.06% 같은 값이 되지 않게
    if (S.mkt !== "all") {
      var s = 0;
      S.hold.forEach(function (h) {
        if (S.filter !== "all" && h.acct !== S.filter) return;
        if (S.mkt === "us" ? !h.us : h.us) return;
        s += h.evlt;
      });
      return s || 1;
    }
    if (S.filter === "all") return S.holdSum || 1;
    return Math.max(n0(S.byAcct[S.filter]), acctHoldSum(S.filter)) || 1;
  }
  function hPass(h) {
    var f = S.hfilter || {};
    if (f.up && !(h.rt > 0)) return false;
    if (f.down && !(h.rt < 0)) return false;
    if (f.isa && h.acct !== "isa") return false;
    if (f.pen && !(h.acct === "toss" || h.acct === "mirae")) return false;
    return true;
  }
  function holdKeyVal(h, k) {
    if (k === "avg") return n0(h.avg); if (k === "px") return n0(h.px);
    if (k === "pct") return h.pct == null ? -1e9 : n0(h.pct);
    if (k === "rt") return n0(h.rt); if (k === "pl") return n0(h.pl);
    if (k === "ev") return n0(h.evlt); if (k === "wt") return n0(h.evlt);
    return 0;
  }
  function visibleHold() {
    var list = S.filter === "all" ? S.hold.slice() : S.hold.filter(function (h) { return h.acct === S.filter; });
    // v51 — 시장 필터: 국내(!h.us) / 해외(!!h.us). 행·푸터·요약 바·히트맵·인스펙터가 모두 이 목록을 쓴다.
    if (S.mkt !== "all") list = list.filter(function (h) { return S.mkt === "us" ? !!h.us : !h.us; });
    list = list.filter(hPass);
    var q = S.query.trim().toLowerCase();
    if (q) list = list.filter(function (h) {
      return h.name.toLowerCase().indexOf(q) >= 0 || String(h.code).toLowerCase().indexOf(q) >= 0;
    });
    var k = S.sort || "base";
    if (k !== "base") {
      var dir = S.sortDir == null ? -1 : S.sortDir;
      list.sort(function (a, b) { return ((holdKeyVal(a, k) - holdKeyVal(b, k)) || 0) * dir; });
    } else list.sort(function (a, b) { return (a.ord || 0) - (b.ord || 0); });
    return list;
  }
  function rowTarget(h) {
    var avg = n0(h.avg), px = n0(h.px);
    if (!(avg > 0)) return { tgt: 0, label: "" };
    if (h.acct === "kiwoom") {
      var tgt = 0, gp = (S.GP || {}).genport || {};
      (gp.holdings || []).forEach(function (r) {
        if (!tgt && normName(r["종목명"]) === normName(h.name)) {
          var tt = n0(String(r["목표가(원)"] || "").replace(/,/g, "")); if (tt > 0) tgt = tt;
        }
      });
      if (!tgt) tgt = Math.round(avg * 1.07);
      return { tgt: tgt, label: "목표까지 " + fp(px ? (tgt / px - 1) * 100 : 0, 1) };
    }
    if (h.acct === "isa") {
      var mm = "", g = (S.GP || {}).genport_isa || {};
      (g.holdings || []).forEach(function (r) {
        if (!mm && normName(r["종목명"]) === normName(h.name)) mm = String(r["최대보유일"] || "").replace(/\./g, "-");
      });
      return { tgt: 0, label: mm ? "ISA 만기 " + mm.replace(/-/g, ".") : "ISA 계좌" };
    }
    return { tgt: 0, label: "평단 대비 " + fp(h.rt, 2) };
  }
  function drawMiniSpark(svg, days, lastPx) {
    if (!svg || !days || !days.length) return;
    var W0 = svg.clientWidth || 76, H0 = svg.clientHeight || 26;
    var closes = days.map(function (r) { return n0(r[4]); });
    if (lastPx > 0) closes[closes.length - 1] = lastPx;
    // 5초 틱마다 같은 그림을 다시 그리지 않는다(테이프·행 스파크의 DOM 재생성 제거)
    var sig = W0 + "x" + H0 + ":" + closes.join(",");
    if (svg.__sig === sig) return;
    svg.__sig = sig;
    svg.setAttribute("viewBox", "0 0 " + W0 + " " + H0);
    svg.innerHTML = "";
    var hi = Math.max.apply(null, closes), lo = Math.min.apply(null, closes);
    if (!(hi > 0)) return;
    var span = hi - lo || hi * 0.01, bw = (W0 - 2) / closes.length;
    var up = closes[closes.length - 1] >= closes[0], col = up ? "#F04452" : "#3182F6";
    for (var i = 0; i < closes.length; i++) {
      var y = 2 + (1 - (closes[i] - lo) / span) * (H0 - 4);
      svg.appendChild(el("rect", { x: (1 + i * bw).toFixed(1), y: y.toFixed(1),
        width: Math.max(1, bw * 0.62).toFixed(1), height: Math.max(1, H0 - y - 1).toFixed(1),
        fill: col, opacity: (0.35 + 0.55 * i / closes.length).toFixed(2) }));
    }
  }
  function refreshSparks() {
    S.rows.forEach(function (r) {
      var c = S.candleCache[r.h.code];
      if (r.mspark && c && c.day) drawMiniSpark(r.mspark, c.day.slice(-20), r.h.px);
    });
    ["#hmTop [data-code]"].forEach(function () {});
    S.hold.slice(0, 3).forEach(function (h, i) {
      var svg = document.querySelector("#hmTop .hmtop[data-code='" + h.code + "'] .tspark");
      var c = S.candleCache[h.code];
      if (svg && c && c.day) drawMiniSpark(svg, c.day.slice(-20), h.px);
    });
  }
  function loadVisibleSparks() {
    if (!mob()) return;
    if (S.seg !== "hold" && S.seg !== "home" && S.view !== "all") return;
    var lim = Math.min(5, S.rows.length);
    for (var i = 0; i < lim; i++) {
      var h = S.rows[i].h;
      if (!h.code || h.us) continue;
      var c = S.candleCache[h.code];
      if (!c && !S.sparkTried[h.code]) { S.sparkTried[h.code] = Date.now(); loadCandles(h.code); }
      else if (c) drawMiniSpark(S.rows[i].mspark, c.day.slice(-20), h.px);
    }
    if (S.seg === "home" || S.view === "all") {
      S.hold.slice(0, 3).forEach(function (h) {
        if (!h.code || h.us) return;
        var c = S.candleCache[h.code];
        if (!c && !S.sparkTried[h.code]) { S.sparkTried[h.code] = Date.now(); loadCandles(h.code); }
      });
    }
  }
  function applySortHeads() {
    var hs = document.querySelectorAll(".th > span[data-sort]");
    for (var i = 0; i < hs.length; i++) {
      var h = hs[i], k = h.dataset.sort, on = S.sort === k;
      h.classList.toggle("act", on);
      var lab = { avg: "평단", px: "현재가", pct: "오늘", rt: "수익률", ev: "평가금", wt: "비중" }[k] || k;
      h.textContent = lab + (on ? (S.sortDir > 0 ? " ▲" : " ▼") : "");
    }
    var b = $id("btnSort");
    if (b) b.textContent = S.sort === "base" ? "기본" : (({ avg: "평단", px: "현재가", pct: "오늘", rt: "수익률", pl: "손익", ev: "평가금", wt: "비중" }[S.sort] || "정렬") + (S.sortDir > 0 ? "↑" : "↓"));
  }
  function paintRows() {
    paintPl();   // v48 — 상단 요약 바도 같은 필터·검색 기준으로 따라간다(빈 결과 포함)
    var list = visibleHold(), tot = weightBase(), wbase = tot, html = "";
    S.rows = [];
    var th0 = $id("thName");
    if (th0) th0.textContent = S.query ? "“" + S.query + "” " + list.length + "종목"
      : (S.filter === "all" ? "보유 종목" : ACCT[S.filter].label);
    var box = $id("rows"), th = document.querySelector(".th");
    ["avg", "px", "pct", "rt", "ev", "wt"].forEach(function (k) {
      var show = !S.cols || S.cols[k] !== false;
      if (box) box.classList.toggle("hide-" + k, !show);
      if (th) th.classList.toggle("hide-" + k, !show);
    });
    if (!list.length) {
      html = '<div class="row empty"><span>' + (S.query ? "“" + esc(S.query) + "” 검색 결과 없음"
        : (S.filter === "okx" && !S.query ? "OKX 잔고 $" + mAmt(n0(S.byAcct.okx) / (fxRate() || 1340))
          : (S.filter === "all" && !Object.keys(S.hfilter || {}).some(function (k) { return S.hfilter[k]; }) ? "보유 종목을 불러오는 중"
            : (S.mkt !== "all" ? (S.filter === "all" ? "" : ACCT[S.filter].label + " · ") + (S.mkt === "us" ? "해외" : "국내") + " 시장 보유종목이 없습니다"
              : (ACCT[S.filter] ? ACCT[S.filter].label + "에 해당하는 보유 종목이 없습니다" : "보유 종목 없음")))))
        + "</span></div>";
      box.innerHTML = html; box.classList.remove("sk");
      if (S.hmapOn) paintHeatmap();
      return;
    }
    list.forEach(function (h) {
      var w = tot ? h.evlt / tot * 100 : 0;
      var tk = rowTarget(h), avg = n0(h.avg), px = n0(h.px) || avg;
      var tgt = tk.tgt || Math.round(avg * 1.07) || px || 1;
      var lo = Math.min(avg, px, tgt) * 0.995, hi = Math.max(avg, px, tgt) * 1.005;
      var at = function (v) { return Math.max(0, Math.min(100, (v - lo) / ((hi - lo) || 1) * 100)); };
      var cb = credBadgeHtml(h);
      html += '<div class="row' + (S.sel === h.code ? " on" : "") + '" data-code="' + esc(h.code) + '">'
        + '<div class="dbar" style="width:' + w.toFixed(1) + '%"></div><div class="swp"></div>'
        + '<div class="c nm"><span>' + esc(h.name) + '</span><s>' + esc(h.code || "코드없음") + "</s><em>" + esc(ACCT[h.acct].short) + "</em>" + cb + "</div>"
        + '<div class="c av num">' + mAmt(h.avg) + "</div>"
        + '<div class="c px num">' + mAmt(h.px) + "</div>"
        + '<div class="c td num">' + (h.pct == null ? "—" : fp(h.pct, 2)) + "</div>"
        + '<div class="c rt num"><b class="' + cls(h.rt) + '">' + fp(h.rt, 2) + "</b><s>" + mSgn(h.pl) + "</s></div>"
        + '<div class="c ev num">' + mAmt(h.evlt) + "</div>"
        + '<div class="c wt num">' + wpct(w) + "%</div>"
        + '<div class="mc1"><span class="mnm"><span>' + esc(h.name) + "</span><em>" + esc(ACCT[h.acct].short) + "</em><s>" + esc(h.code || "") + "</s>" + cb + "</span>"
        +   '<b class="mpx num">' + mAmt(h.px) + '</b><span class="mtd ' + cls(h.pct == null ? h.rt : h.pct) + '">' + (h.pct == null ? fp(h.rt, 2) : fp(h.pct, 2)) + "</span></div>"
        + '<div class="mc2"><svg class="mspark" data-code="' + esc(h.code) + '" preserveAspectRatio="none"></svg>'
        +   '<div class="mprog"><i style="width:' + Math.abs(at(px) - at(avg)).toFixed(1) + "%;left:" + at(Math.min(avg, px)).toFixed(1) + '%"></i>'
        +   '<s style="left:' + at(avg).toFixed(1) + '%"></s><u style="left:' + at(tgt).toFixed(1) + '%"></u></div>'
        +   '<span class="mtg">' + esc(tk.label || ("평단 대비 " + fp(h.rt, 2))) + "</span></div>"
        + '<div class="mc3"><span>평단 <b class="mavg num">' + mAmt(h.avg) + '</b></span><span>평가금 <b class="mev num">' + mAmt(h.evlt)
        +   '</b></span><span class="mrt ' + cls(h.rt) + '"><b>' + mSgn(h.pl) + "</b><em>(" + fp(h.rt, 2) + ")</em></span></div>"
        + "</div>";
    });
    var sum = list.reduce(function (a, h) { return a + h.evlt; }, 0);
    var tdList = todayDisp(list), mkLbl = S.mkt === "kr" ? "국내" : S.mkt === "us" ? "해외" : "";
    html += '<div class="row more"><span>' + (S.query ? "검색 " + list.length + "종목"
      : (S.filter === "all" ? (mkLbl || "전체") + " " + list.length + "종목" : ACCT[S.filter].label + (mkLbl ? " · " + mkLbl : "") + " " + list.length + "종목"))
      + " · 평가금 <b class=\"evf\">" + mAmt(sum) + '</b>원<em class="plf">' + tdList.label + ' <b class="' + (tdList.krw ? cls(tdList.krw) : "") + '">'
      + mSgn(tdList.krw) + "원</b> (" + fp(tdList.pct, 2) + ')</em></span><span class="wtnote">비중 = '
      + (mkLbl ? mkLbl + " 주식" : "보유주식") + " " + mAmt(wbase) + "원 대비</span><button type='button' class='rows-more-btn' id='rowsMoreBtn' hidden>더보기 ▾</button></div>";
    box.classList.remove("sk");
    box.innerHTML = html;
    bindRowsMore();
    var nodes = box.querySelectorAll(".row[data-code]");
    for (var i = 0; i < nodes.length && i < list.length; i++) {
      var n = nodes[i], hh = list[i];
      S.rows.push({ h: hh, el: n, px: n.querySelector(".px"), td: n.querySelector(".td"), rt: n.querySelector(".rt"),
        ev: n.querySelector(".ev"), wt: n.querySelector(".wt"), mpx: n.querySelector(".mpx"), mtd: n.querySelector(".mtd"),
        mavg: n.querySelector(".mavg"), mev: n.querySelector(".mev"), mrt: n.querySelector(".mrt"),
        mprog: n.querySelector(".mprog"), mtg: n.querySelector(".mtg"), mspark: n.querySelector(".mspark") });
    }
    applySortHeads();
    paintChartSwitch();
    if (S.hmapOn) paintHeatmap();
    loadVisibleSparks();
  }
  /* v84 — 데스크톱 보유 표: 스크롤로 잘린 종목을 '더보기' 버튼으로 한눈에 보이게 한다.
     버튼과 '표시 N / 전체 M'은 표 하단 sticky 푸터에 둔다(스크롤을 내려야 푸터를 보던 문제). */
  function bindRowsMore() {
    var box = $id("rows");
    if (!box) return;
    if (!box.__moreBound) {
      box.__moreBound = true;
      box.addEventListener("scroll", function () { updateRowsMore(); }, { passive: true });
    }
    updateRowsMore();
  }
  function updateRowsMore() {
    var box = $id("rows"), btn = $id("rowsMoreBtn");
    if (!box || !btn) return;
    var nodes = box.querySelectorAll(".row[data-code]");
    var total = nodes.length;
    if (!total) { btn.hidden = true; return; }
    var br = box.getBoundingClientRect();
    var vis = 0, first = -1, last = -1;
    for (var i = 0; i < total; i++) {
      var r = nodes[i].getBoundingClientRect();
      if (r.bottom > br.top + 1 && r.top < br.bottom - 1) { vis++; if (first < 0) first = i; last = i; }
    }
    var scrollable = box.scrollHeight > box.clientHeight + 2;
    var atEnd = box.scrollTop + box.clientHeight >= box.scrollHeight - 3;
    btn.hidden = !scrollable;
    btn.textContent = atEnd ? "처음으로 ↑ (" + total + "종목)" : "더보기 ▾ 아래 " + Math.max(0, total - (last + 1)) + "종목 (표시 " + vis + " / 전체 " + total + ")";
    btn.title = atEnd ? "보유 표 맨 위로" : "누르면 다음 종목을 보여 줍니다 — 스크롤로도 전체 " + total + "종목을 볼 수 있습니다";
  }
  function rowsMoreStep() {
    var box = $id("rows"); if (!box) return;
    var atEnd = box.scrollTop + box.clientHeight >= box.scrollHeight - 3;
    if (atEnd) box.scrollTop = 0;
    else box.scrollTop = Math.min(box.scrollHeight - box.clientHeight, box.scrollTop + Math.max(80, box.clientHeight - 34));
    setTimeout(updateRowsMore, 30);
  }
  function updateRows() {
    var tot = weightBase();
    S.rows.forEach(function (r) {
      var h = r.h;
      setTxt(r.px, mAmt(h.px));
      setTxt(r.td, h.pct == null ? "—" : fp(h.pct, 2));
      if (r.td) { var tdc = "c td num " + cls(h.pct); if (r.td.className !== tdc) r.td.className = tdc; }
      if (r.rt) setHtml(r.rt, '<b class="' + cls(h.rt) + '">' + fp(h.rt, 2) + "</b><s>" + mSgn(h.pl) + "</s>");
      var w = tot ? h.evlt / tot * 100 : 0;
      setTxt(r.ev, mAmt(h.evlt)); setTxt(r.wt, wpct(w) + "%");
      if (r.mpx) setTxt(r.mpx, mAmt(h.px));
      if (r.mtd) { setTxt(r.mtd, h.pct == null ? fp(h.rt, 2) : fp(h.pct, 2)); var mdc = "mtd " + cls(h.pct == null ? h.rt : h.pct); if (r.mtd.className !== mdc) r.mtd.className = mdc; }
      if (r.mavg) setTxt(r.mavg, mAmt(h.avg));
      if (r.mev) setTxt(r.mev, mAmt(h.evlt));
      if (r.mrt) { setHtml(r.mrt, "<b>" + mSgn(h.pl) + "</b><em>(" + fp(h.rt, 2) + ")</em>"); var mrc = "mrt " + cls(h.rt); if (r.mrt.className !== mrc) r.mrt.className = mrc; }
      var avg = n0(h.avg), px = n0(h.px) || avg, tk = rowTarget(h);
      var tgt = tk.tgt || Math.round(avg * 1.07) || px || 1;
      if (r.mtg) setTxt(r.mtg, tk.label || ("평단 대비 " + fp(h.rt, 2)));
      if (r.mprog) {
        var lo = Math.min(avg, px, tgt) * 0.995, hi = Math.max(avg, px, tgt) * 1.005;
        var at = function (v) { return Math.max(0, Math.min(100, (v - lo) / ((hi - lo) || 1) * 100)); };
        var fi = r.mprog.querySelector("i"), fs = r.mprog.querySelector("s"), fu = r.mprog.querySelector("u");
        if (fi) { fi.style.left = at(Math.min(avg, px)).toFixed(1) + "%"; fi.style.width = Math.abs(at(px) - at(avg)).toFixed(1) + "%"; }
        if (fs) fs.style.left = at(avg).toFixed(1) + "%";
        if (fu) fu.style.left = at(tgt).toFixed(1) + "%";
      }
      var prev = S.prevPx[h.code];
      if (prev != null && Math.abs(h.px - prev) >= 0.0001) {
        r.el.classList.remove("fu", "fd"); void r.el.offsetWidth; r.el.classList.add(h.px > prev ? "fu" : "fd");
        (function (node) { setTimeout(function () { node.classList.remove("fu", "fd"); }, 900); })(r.el);
      }
      S.prevPx[h.code] = h.px;
      if (r.mspark) { var mc = S.candleCache[h.code]; if (mc && mc.day) drawMiniSpark(r.mspark, mc.day.slice(-20), h.px); }
    });
  }
  var NS = "http://www.w3.org/2000/svg";
  function el(tag, attrs) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    return e;
  }
  function box() {
    var w = $id("chartWrap");
    return { W: Math.max(200, w.clientWidth), H: Math.max(96, w.clientHeight) };
  }
  /* ══ v76 — 자산추이: 상세페이지(money-app.js renderAssetChart)와 같은 기준·기능 ══
     · 기준일 총자산 + 순수 투자수익(입출금 제외) 곡선 — 입금·출금은 마커로만 알린다(수직 점프 없음)
     · 오늘은 Worker 1분봉 × 보유수량 + 현금 + OKX/미래에셋으로 09:00~지금을 빈틈없이 잇는다
     · 입출금 마커(날짜 합산 · 1만원 미만 제외 · 겹침 회피 · +54만/−20만) · 십자선/툴팁 */
  function localYmd(ms) { var d = new Date(ms); return d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate()); }
  function localIso(ms) {
    var d = new Date(ms);
    return localYmd(ms) + "T" + p2(d.getHours()) + ":" + p2(d.getMinutes()) + ":" + p2(d.getSeconds());
  }
  function invFldOf(filter) {
    var f = filter || S.filter;
    if (f === "all") return "inv_krw";
    return { kiwoom: "kw_inv_krw", isa: "kw_isa_inv_krw", toss: "toss_inv_krw", mirae: "mirae_inv_krw", okx: "okx_inv_krw" }[f] || "inv_krw";
  }
  function accValOf(r, filter) {
    if (!r) return 0;
    var f = filter || S.filter;
    var k = f === "all" ? "total_krw" : (ACCT[f] || {}).key;
    return n0(r[k]);
  }
  function periodBaseRow(rng) {
    var hist = ((S.payload || {}).history || []);
    if (!hist.length) return null;
    var e = ((S.payload || {}).period_summary || {})[rng];
    if (!e || !e.from_value_ts) return hist[0];
    for (var k = 0; k < hist.length; k++) if (String(hist[k].value_ts || hist[k].ts) >= e.from_value_ts) return hist[k];
    return hist[0];
  }
  function historyRowsFor(rng) {
    var hist = ((S.payload || {}).history || []);
    var rows = hist.slice();
    var days = RNG[rng] || 0;
    if (days && hist.length) {
      var lastD = String(hist[hist.length - 1].date || "");
      var cut = localYmd(new Date(lastD + "T00:00:00").getTime() - days * 86400000);
      rows = rows.filter(function (r) { return String(r.date || "") >= cut; });
    }
    return rows;
  }
  /* Worker 1분봉(/?charts=) — 보유 종목 분봉을 30초 TTL 로 받아 둔다(상세페이지 qtPollCharts 와 같은 응답). */
  function assetChartCodes() {
    var codes = [];
    S.hold.forEach(function (h) { if (h.code && !h.us && codes.indexOf(h.code) < 0) codes.push(h.code); });
    return codes;
  }
  function pollAssetCharts(force) {
    if (document.hidden) return Promise.resolve();
    var codes = assetChartCodes();
    if (!codes.length) return Promise.resolve();
    var now = Date.now();
    var want = codes.filter(function (c) { return force || !S.charts[c] || now - (S.chartsAt[c] || 0) > 30000; });
    if (!want.length) return Promise.resolve();
    var jobs = [];
    for (var i = 0; i < want.length; i += 8) {
      (function (batch) {
        jobs.push(fetch(W + "/?charts=" + batch.join(","), { cache: "no-store" })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (j) {
            if (!j || !j.charts) return;
            var got = 0;
            Object.keys(j.charts).forEach(function (c) {
              var ch = j.charts[c];
              if (!ch || ch.error) return;
              S.charts[c] = ch; S.chartsAt[c] = now; got++;
            });
            if (got && S.mode === "asset" && S.rng === "today") { S.chartSig = ""; drawChart(false); }
          }).catch(function () {}));
      })(want.slice(i, i + 8));
    }
    return Promise.all(jobs);
  }
  /* 장중 1분 자산 곡선 — 상세페이지 qtMinuteCurve 와 같은 원리:
     종목 1분봉 가격 × 보유수량 + 현금(계좌 총액 − 평가금) + OKX · 미래에셋 현재 평가액.
     마지막 점은 지금 계좌 총액(S.byAcct)에 1원까지 맞춘다. */
  function assetMinuteCurve(day) {
    if (!S.payload || !day) return [];
    if (day !== localYmd(Date.now())) return [];
    var finishCurve = function (raw) { return MC.mergeTodayActualSeries ? MC.mergeTodayActualSeries(S.payload, day, raw) : raw; };
    var codes = assetChartCodes();
    if (!codes.length) return finishCurve([]);
    var haveChart = codes.some(function (c) { return S.charts[c] && Array.isArray(S.charts[c].points) && S.charts[c].points.length; });
    if (!haveChart) return finishCurve([]);
    var nowK = kst();
    var endMin = Math.min(1530, nowK.getHours() * 100 + nowK.getMinutes());
    if (endMin <= 901) return finishCurve([]);
    var accts = [
      { key: "kiwoom", totalKey: "kiwoom_krw", invKey: "kw_inv_krw", acct: "kiwoom" },
      { key: "kiwoom_isa", totalKey: "kiwoom_isa_krw", invKey: "kw_isa_inv_krw", acct: "isa" },
      { key: "toss", totalKey: "toss_krw", invKey: "toss_inv_krw", acct: "toss" }
    ];
    var lastChartMin = 0;
    var accs = accts.map(function (a) {
      var stocks = S.hold.filter(function (h) { return h.acct === a.acct && !h.us && h.qty > 0; }).map(function (h) {
        var ch = S.charts[h.code];
        var px = {}, keys = [];
        if (ch && Array.isArray(ch.points)) {
          ch.points.forEach(function (pt) {
            var mm = String((pt && pt[0]) || "").replace(/\D/g, "").padStart(4, "0");
            var v = n0(pt && pt[1]);
            if (v > 0 && mm >= "0900" && mm <= "1530") {
              px[mm] = v;
              var num = Number(mm);
              if (num > lastChartMin) lastChartMin = num;
            }
          });
        }
        keys = Object.keys(px).sort();
        return { qty: n0(h.qty), cur: n0(h.px || h.cur), px: px, keys: keys };
      });
      var evNow = 0;
      S.hold.forEach(function (h) { if (h.acct === a.acct) evNow += n0(h.evlt); });
      var totalNow = n0(S.byAcct[a.acct]);
      return { key: a.key, totalKey: a.totalKey, invKey: a.invKey, acct: a.acct, stocks: stocks, cashNet: totalNow - evNow, now: totalNow };
    });
    if (!lastChartMin) return finishCurve([]);
    var end = Math.min(endMin, lastChartMin);
    var mins = [];
    for (var hm = 900; hm <= end; hm = (hm % 100 === 59 ? hm + 41 : hm + 1)) mins.push(String(hm).padStart(4, "0"));
    if (mins.length < 2) return finishCurve([]);
    accs.forEach(function (a) {
      var arr = new Array(mins.length).fill(0);
      a.stocks.forEach(function (st) {
        if (!st.qty) return;
        var k = 0, last = st.keys.length ? st.px[st.keys[0]] : st.cur;
        for (var i = 0; i < mins.length; i++) {
          while (k < st.keys.length && st.keys[k] <= mins[i]) { last = st.px[st.keys[k]]; k += 1; }
          arr[i] += last * st.qty;
        }
      });
      a.arr = arr.map(function (v) { return v + a.cashNet; });
      // 마지막 점을 지금 계좌 총액에 정확히 붙인다 — 잔차 보정
      var resid = a.now - a.arr[a.arr.length - 1];
      if (resid) a.arr = a.arr.map(function (v) { return v + resid; });
    });
    var ps = ((S.payload || {}).period_summary || {}).today || {};
    var baseRow = periodBaseRow("today");
    accs.forEach(function (a) {
      var st = ps[a.key] || null;
      var invBase = baseRow ? n0(baseRow[a.invKey]) : 0;
      var invLast = (st && Number.isFinite(Number(st.inv_return_krw)))
        ? invBase + Number(st.inv_return_krw)
        : invBase + (a.arr[a.arr.length - 1] - (baseRow ? accValOf(baseRow, a.acct) : 0));
      a.invLast = invLast;
      a.inv = a.arr.map(function (v) { return invLast - (a.arr[a.arr.length - 1] - v); });
    });
    var miraeNow = n0(S.byAcct.mirae), okxNow = n0(S.byAcct.okx);
    var stM = ps.mirae || null, stO = ps.okx || null;
    var miraeInvBase = baseRow ? n0(baseRow.mirae_inv_krw) : 0;
    var okxInvBase = baseRow ? n0(baseRow.okx_inv_krw) : 0;
    var miraeInv = (stM && Number.isFinite(Number(stM.inv_return_krw))) ? miraeInvBase + Number(stM.inv_return_krw) : miraeInvBase;
    var okxInv = (stO && Number.isFinite(Number(stO.inv_return_krw))) ? okxInvBase + Number(stO.inv_return_krw) : okxInvBase;
    return finishCurve(mins.map(function (mm, i) {
      var hh = mm.slice(0, 2), mi = mm.slice(2);
      var o = { ts: day + "T" + hh + ":" + mi + ":00", date: day, label: hh + ":" + mi,
        okx_krw: okxNow, okx_inv_krw: okxInv, mirae_krw: miraeNow, mirae_inv_krw: miraeInv };
      var total = okxNow + miraeNow, inv = okxInv + miraeInv;
      accs.forEach(function (a) {
        o[a.totalKey] = Math.round(a.arr[i]);
        o[a.invKey] = Math.round(a.inv[i]);
        total += a.arr[i]; inv += a.inv[i];
      });
      o.total_krw = Math.round(total);
      o.inv_krw = Math.round(inv);
      return o;
    }));
  }
  /* 1분봉이 없을 때 — data-series.json 의 snapshots · kw_live_series · kw_isa_live_series 를
     분 단위로 합친다(상세페이지 todayIntradayPoints 와 같은 규칙: 빠진 계좌는 직전 값 이어 쓰기). */
  function dashTodaySeriesPoints(day) {
    var p = S.payload || {};
    var map = {};
    var slotOf = function (ts) {
      var k = String(ts || "").slice(0, 16);
      if (!k) return null;
      if (!map[k]) map[k] = { ts: ts };
      return map[k];
    };
    (p.kw_live_series || []).forEach(function (r) {
      if (String(r.date) !== day) return;
      var s = slotOf(r.ts); if (!s) return;
      s.kiwoom_krw = n0(r.kiwoom_krw); s.kw_inv_krw = n0(r.kw_inv_krw);
    });
    (p.kw_isa_live_series || []).forEach(function (r) {
      if (String(r.date) !== day) return;
      var s = slotOf(r.ts); if (!s) return;
      s.kiwoom_isa_krw = n0(r.kiwoom_isa_krw); s.kw_isa_inv_krw = n0(r.kw_isa_inv_krw);
    });
    (p.snapshots || []).forEach(function (r) {
      if (String(r.date) !== day) return;
      var s = slotOf(r.ts); if (!s) return;
      s.kiwoom_krw = n0(r.kiwoom_krw); s.kw_inv_krw = n0(r.kw_inv_krw);
      s.kiwoom_isa_krw = n0(r.kiwoom_isa_krw); s.kw_isa_inv_krw = n0(r.kw_isa_inv_krw);
      s.toss_krw = n0(r.toss_krw); s.toss_inv_krw = n0(r.toss_inv_krw);
      s.mirae_krw = n0(r.mirae_krw); s.mirae_inv_krw = n0(r.mirae_inv_krw);
      s.okx_krw = n0(r.okx_krw); s.okx_inv_krw = n0(r.okx_inv_krw);
    });
    var keys = Object.keys(map).sort();
    if (!keys.length) return [];
    var baseRow = periodBaseRow("today");
    var carry = {
      kiwoom_krw: null, kw_inv_krw: 0, kiwoom_isa_krw: null, kw_isa_inv_krw: 0,
      toss_krw: baseRow ? accValOf(baseRow, "toss") : 0, toss_inv_krw: baseRow ? n0(baseRow.toss_inv_krw) : 0,
      mirae_krw: baseRow ? accValOf(baseRow, "mirae") : 0, mirae_inv_krw: baseRow ? n0(baseRow.mirae_inv_krw) : 0,
      okx_krw: baseRow ? accValOf(baseRow, "okx") : 0, okx_inv_krw: baseRow ? n0(baseRow.okx_inv_krw) : 0
    };
    var pairs = [["kiwoom_krw", "kw_inv_krw"], ["kiwoom_isa_krw", "kw_isa_inv_krw"], ["toss_krw", "toss_inv_krw"], ["mirae_krw", "mirae_inv_krw"], ["okx_krw", "okx_inv_krw"]];
    var out = [];
    keys.forEach(function (k) {
      var r = map[k];
      var o = { ts: r.ts, date: day, label: String(r.ts).slice(11, 16) };
      pairs.forEach(function (pr) {
        if (r[pr[0]] != null) { carry[pr[0]] = n0(r[pr[0]]); carry[pr[1]] = n0(r[pr[1]]); }
        if (carry[pr[0]] == null) return;
        o[pr[0]] = carry[pr[0]]; o[pr[1]] = carry[pr[1]];
      });
      o.total_krw = n0(o.kiwoom_krw) + n0(o.kiwoom_isa_krw) + n0(o.toss_krw) + n0(o.mirae_krw) + n0(o.okx_krw);
      o.inv_krw = n0(o.kw_inv_krw) + n0(o.kw_isa_inv_krw) + n0(o.toss_inv_krw) + n0(o.mirae_inv_krw) + n0(o.okx_inv_krw);
      out.push(o);
    });
    return out;
  }
  function invNowOfDash(acct) {
    var baseRow = periodBaseRow("today");
    var ps = (((S.payload || {}).period_summary || {}).today) || {};
    var key = acct === "all" ? "all" : (PSKEY[acct] || acct);
    var st = ps[key] || null;
    var invBase = baseRow ? n0(baseRow[invFldOf(acct)]) : 0;
    if (S.staleToday) return invBase;   // v85 — 지연 기준의 '오늘' 손익을 차트에 얹지 않는다
    if (st && Number.isFinite(Number(st.inv_return_krw))) return invBase + Number(st.inv_return_krw);
    return invBase;
  }
  /* 지금 이 순간의 한 행 — 현재 시각 · 현재 계좌 자산 · 현재 순수수익(5초 시세 반영분) */
  function liveDashRow(day, iso) {
    var kw = n0(S.byAcct.kiwoom), isa = n0(S.byAcct.isa), toss = n0(S.byAcct.toss), mirae = n0(S.byAcct.mirae), okx = n0(S.byAcct.okx);
    var kwI = invNowOfDash("kiwoom"), isaI = invNowOfDash("isa"), tossI = invNowOfDash("toss"), miraeI = invNowOfDash("mirae"), okxI = invNowOfDash("okx");
    return { ts: iso, date: day, label: String(iso).slice(11, 16),
      kiwoom_krw: kw, kiwoom_isa_krw: isa, toss_krw: toss, mirae_krw: mirae, okx_krw: okx,
      kw_inv_krw: kwI, kw_isa_inv_krw: isaI, toss_inv_krw: tossI, mirae_inv_krw: miraeI, okx_inv_krw: okxI,
      total_krw: kw + isa + toss + mirae + okx, inv_krw: kwI + isaI + tossI + miraeI + okxI };
  }
  function appendLiveDash(pts, day) {
    if (!pts || !pts.length) return pts || [];
    var out = pts.slice();
    var iso = localIso(Date.now());
    if (String(day) !== iso.slice(0, 10)) return out;
    var live = liveDashRow(day, iso);
    var last = out[out.length - 1];
    var lastTs = String(last.ts || "");
    if (iso < lastTs) return out;
    if (lastTs.slice(0, 16) === iso.slice(0, 16)) {
      out[out.length - 1] = Object.assign({}, last, live, { ts: iso, label: iso.slice(11, 16) });
    } else {
      out.push(live);
    }
    return out;
  }

  function assetPoints() {
    // v85 — 기준점이 지연된 상태면 '오늘' 곡선은 그리지 않는다(이틀치 합산 곡선 금지).
    if (S.rng === "today" && S.staleToday) return [];
    // v76 — '기준일 총자산 + 순수 투자수익(입출금 제외)' 곡선. 입금·출금은 마커로만 알린다.
    var hist = ((S.payload || {}).history || []);
    var body = [], baseRow = null;
    if (S.rng === "today") {
      baseRow = periodBaseRow("today");
      var invF0 = invFldOf();
      // 분봉·시계열 점은 ts(ISO) 만 들고 있으니 ms 좌표 t 와 계좌 기준값(total · inv)을 채운다
      body = todayPoints().map(function (q) {
        return Object.assign({}, q, {
          t: q.t != null ? q.t : new Date(q.ts).getTime(),
          total: q.total != null ? q.total : accValOf(q),
          inv: q.inv != null ? q.inv : n0(q[invF0])
        });
      }).filter(function (q) { return isFinite(q.t) && q.t > 0; });
    } else {
      baseRow = periodBaseRow(S.rng);
      var rows = historyRowsFor(S.rng);
      if (rows.length < 2) rows = hist.slice(-2);
      var invF = invFldOf();
      body = rows.map(function (h) {
        var d = String(h.date || "");
        return { t: new Date(d + "T00:00:00").getTime(), total: accValOf(h), inv: n0(h[invF]), ts: h.ts, date: d, label: d.slice(5).replace("-", "/"), rawRow: h };
      }).filter(function (q) { return q.total > 0 && isFinite(q.t); });
      // 오늘(마지막 점)은 현재 시각·실시간 자산으로 이어 그린다 — v77: 오늘 곡선 끝점은 실측+1분봉 델타라
      // 실시간 잔고와 다를 수 있으므로, 기간 차트의 오늘 점은 현재 live 행으로 1원 맞춘다.
      var lastD = hist.length ? String(hist[hist.length - 1].date || "") : "";
      if (body.length && lastD && String(body[body.length - 1].date) === lastD) {
        var liveTail = liveDashRow(lastD, localIso(Date.now()));
        body[body.length - 1] = { t: body[body.length - 1].t, total: accValOf(liveTail), inv: n0(liveTail[invF]), ts: liveTail.ts, date: lastD, label: lastD.slice(5).replace("-", "/"), rawRow: liveTail };
      }
    }
    var baseAsset = baseRow ? accValOf(baseRow) : (body[0] ? body[0].total : 0);
    var baseInv = baseRow ? n0(baseRow[invFldOf()]) : (body[0] ? body[0].inv : 0);
    // v84 — 차트 정의 통일: 기본은 '실제 총자산'(입출금 반영) 곡선이라 끝점이 히어로 총자산과 1원까지 같다.
    //       '순수 투자수익' 모드(S.chartMode === 'inv')만 기준일 0원에서 누적 순수수익을 그린다.
    var invMode = S.chartMode === "inv";
    // v85 — 전체 계좌에서 기준일(from_total_krw)이 없는 계좌는 계좌북·기간 성과가 뺀다(v84).
    //       순수 투자수익 곡선도 같은 계좌만 더해 차트 끝점 = 기간 성과 1원 일치.
    var visAccts = null;
    if (S.filter === "all") {
      var psR = ((S.payload || {}).period_summary || {})[S.rng] || {};
      visAccts = ORD.filter(function (k) { var row = psR[PSKEY[k]]; return !row || n0(row.from_total_krw) > 0; });
    }
    var invFldMap = { kiwoom: "kw_inv_krw", isa: "kw_isa_inv_krw", toss: "toss_inv_krw", mirae: "mirae_inv_krw", okx: "okx_inv_krw" };
    var out = body.map(function (q) {
      var cumInv = q.inv - baseInv, tot = n0(q.total);
      if (S.filter === "all" && visAccts && baseRow && visAccts.length < ORD.length) {
        var srcRow = q.rawRow || q, accI = 0;
        visAccts.forEach(function (k) { var fld = invFldMap[k]; accI += n0(srcRow[fld]) - n0(baseRow[fld]); });
        cumInv = accI;
      }
      return { t: q.t, v: invMode ? cumInv : tot, total: tot, inv: cumInv, raw: tot, ts: q.ts || "", date: q.date || "", label: q.label || "", chg: 0 };
    });
    for (var i = 0; i < out.length; i++) {
      // 장중(오늘)은 첫 점(09:00) 대비, 기간은 직전 날 대비 — 상세페이지 크로스헤어와 같은 뜻
      out[i].chg = S.rng === "today" ? (out[i].v - out[0].v) : (i > 0 ? out[i].v - out[i - 1].v : 0);
    }
    return out;
  }
  function tagText(v, compact) {
    if (S.pv) return "\u2022\u2022\u2022";   // 차트 Y축은 금액 — 프라이버시에서는 가린다(곱선 모양은 그대로)
    if (!compact) return f0(v);
    return v >= 1e8 ? (v / 1e8).toFixed(1) + "억" : Math.round(v / 1e4) + "만";
  }
  // 종목 가격 축은 '만'으로 줄이지 않는다 — 83,200원이 '8만'으로 보이면 주가를 읽을 수 없다.
  function pAxis(v) {
    if (S.pv) return "\u2022\u2022\u2022";
    return Math.abs(v) >= 1000 ? f0(v) : fq(v);
  }
  function priceTag(svg, x, y, txt, kind, W0, H0, padR) {
    var col = kind === "up" ? "#F04452" : kind === "dn" ? "#3182F6" : "#4A505A";
    var g = padR || 62, w = Math.max(40, g - 6), rx = W0 - g + 3;
    var cy = Math.max(9, Math.min(H0 - 9, y));
    svg.appendChild(el("rect", { x: rx, y: cy - 9, width: w, height: 18, rx: 3, fill: col }));
    var t = el("text", { x: rx + w / 2, y: cy + 3.8, fill: "#fff", "font-size": 10.5, "font-weight": 700,
      "text-anchor": "middle" });
    t.textContent = txt;
    svg.appendChild(t);
  }
  var RNG = { today: 0, "1w": 7, "1m": 30, "3m": 90, "6m": 180, "1y": 365, all: 0 };
  var RNG_LABEL = { today: "오늘", "1w": "1주", "1m": "1달", "3m": "3달", "6m": "6개월", "1y": "1년", all: "전체" };
  function todayPoints() {
    var p = S.payload || {};
    var hist = p.history || [];
    var last = hist[hist.length - 1];
    if (!last) return [];
    var day = String(last.date || "");
    var out = [];
    // ① 1분봉 곡선(09:00 ~ 지금/15:30) — OKX 계좌는 1분봉이 없어 스냅샷 경로로 간다
    if (S.filter !== "okx") {
      var curve = assetMinuteCurve(day);
      if (curve && curve.length >= 2) out = curve;
    }
    // ② 1분봉이 없으면 data-series.json 의 snapshots + kw_live_series + kw_isa_live_series
    if (out.length < 2) {
      var merged = dashTodaySeriesPoints(day);
      if (merged.length >= 1) out = merged;
    }
    // ③ 기록이 거의 없을 때(장 시작 전·시계열 누락) — 오늘 마지막 history 점에서 이어 간다
    if (!out.length && last) out = [Object.assign({}, last)];
    // ④ 실시간 끝점(현재 시각 · 현재 계좌 자산) — 12:01에 멈추지 않게
    return appendLiveDash(out, day);
  }
  function axisY(svg, W0, H0, pad, vmin, vmax, fmt) {
    for (var i = 0; i <= 3; i++) {
      var yy = pad.t + (H0 - pad.t - pad.b) * i / 3;
      svg.appendChild(el("line", { x1: pad.l, x2: W0 - pad.r, y1: yy, y2: yy, stroke: "#23232B", "stroke-width": 1 }));
      // 눈금은 플롯 안쪽에 오른쪽 정렬 — 우측 현재가 태그(pad.r)와 x영역이 겹치지 않는다.
      var tx = el("text", { x: W0 - pad.r - 5, y: yy + 4, fill: "#7E8590", "font-size": 11, "text-anchor": "end" });
      tx.textContent = fmt(vmax - (vmax - vmin) * i / 3);
      svg.appendChild(tx);
    }
  }

  /* Fritsch-Carlson 단조 큐빅 보간 — 상세페이지 smoothPath 와 같은 식(뒤로 꺾임·오버슈트 0). */
  function smoothPathD(coords) {
    if (!coords.length) return "";
    var n = coords.length;
    if (n < 3) return coords.map(function (c, i) { return (i ? "L" : "M") + c.x.toFixed(1) + "," + c.y.toFixed(1); }).join(" ");
    var dx = [], dy = [], m = [];
    for (var i = 0; i < n - 1; i++) {
      dx[i] = Math.max(0.001, coords[i + 1].x - coords[i].x);
      dy[i] = coords[i + 1].y - coords[i].y;
      m[i] = dy[i] / dx[i];
    }
    var c1 = new Array(n).fill(0);
    c1[0] = m[0]; c1[n - 1] = m[n - 2];
    for (var j = 1; j < n - 1; j++) {
      if (m[j - 1] * m[j] <= 0) c1[j] = 0;
      else {
        var w1 = dx[j - 1] + 2 * dx[j], w2 = 2 * dx[j - 1] + dx[j];
        c1[j] = (w1 + w2) / (w1 / m[j - 1] + w2 / m[j]);
      }
    }
    var d = "M" + coords[0].x.toFixed(1) + "," + coords[0].y.toFixed(1);
    for (var k = 0; k < n - 1; k++) {
      var h = dx[k] / 3;
      var c1x = coords[k].x + h, c1y = coords[k].y + c1[k] * h;
      var c2x = coords[k + 1].x - h, c2y = coords[k + 1].y - c1[k + 1] * h;
      d += " C" + c1x.toFixed(1) + "," + c1y.toFixed(1) + " " + c2x.toFixed(1) + "," + c2y.toFixed(1) + " " + coords[k + 1].x.toFixed(1) + "," + coords[k + 1].y.toFixed(1);
    }
    return d;
  }

  function drawAsset() {
    var svg = $id("chart"), b = box();
    var W0 = b.W, H0 = b.H, small = W0 < 520;
    svg.innerHTML = "";
    svg.setAttribute("viewBox", "0 0 " + W0 + " " + H0);
    var pad = { l: 10, r: small ? 56 : 66, t: 16, b: 22 };
    var pts = zoomSlice(assetPoints());
    if (pts.length < 2) {
      var d0 = "", mid = H0 / 2;
      for (var i = 0; i <= 40; i++) {
        var xx = pad.l + (W0 - pad.l - pad.r) * i / 40;
        var yy = mid + Math.sin(i * 0.55) * Math.min(18, H0 * 0.12) * Math.sin(i * 0.17 + 0.6);
        d0 += (i ? "L" : "M") + xx.toFixed(1) + " " + yy.toFixed(1);
      }
      svg.appendChild(el("path", { d: d0, fill: "none", stroke: "var(--line2)", "stroke-width": 1.4, "class": "skwave" }));
      var t = el("text", { x: W0 / 2, y: H0 / 2 + 4, fill: "var(--tx3)", "font-size": 11, "text-anchor": "middle" });
      t.textContent = S.payload ? (S.staleToday ? "기준 데이터 지연 · 갱신 필요" : "기록 대기 · 장 시작 전") : "불러오는 중…";
      svg.appendChild(t);
      S.chartGeo = null;
      return;
    }
    var isIntraday = S.rng === "today";
    var vals = pts.map(function (p) { return p.v; });
    var rawMin = Math.min.apply(null, vals), rawMax = Math.max.apply(null, vals);
    var rawSpan = (rawMax - rawMin) || Math.abs(rawMax) * 0.01 || 1000;
    var vmin = rawMin - rawSpan * 0.14, vmax = rawMax + rawSpan * 0.14;
    var t0 = pts[0].t, t1 = pts[pts.length - 1].t || t0 + 1;
    if (t1 <= t0) t1 = t0 + 60000;
    var X = function (t) { return pad.l + Math.max(0, Math.min(1, (t - t0) / (t1 - t0 || 1))) * (W0 - pad.l - pad.r); };
    var Y = function (v) { return pad.t + (1 - (v - vmin) / (vmax - vmin || 1)) * (H0 - pad.t - pad.b); };

    axisY(svg, W0, H0, pad, vmin, vmax, function (v) { return tagText(v, small); });

    var coords = pts.map(function (p) { return { x: X(p.t), y: Y(p.v), t: p.t, point: p, val: p.v }; });
    var linePts = coords.map(function (c) { return c.x.toFixed(1) + "," + c.y.toFixed(1); }).join(" ");
    var areaPts = coords[0].x.toFixed(1) + "," + (H0 - pad.b) + " " + linePts + " " + coords[coords.length - 1].x.toFixed(1) + "," + (H0 - pad.b);
    var defs = el("defs", {}), g = el("linearGradient", { id: "ag", x1: 0, y1: 0, x2: 0, y2: 1 });
    g.appendChild(el("stop", { offset: "0%", "stop-color": "#3182F6", "stop-opacity": .26 }));
    g.appendChild(el("stop", { offset: "100%", "stop-color": "#3182F6", "stop-opacity": 0 }));
    defs.appendChild(g); svg.appendChild(defs);
    svg.appendChild(el("polygon", { points: areaPts, fill: "url(#ag)" }));
    svg.appendChild(el("path", { d: smoothPathD(coords), fill: "none", stroke: "#3C8CFF", "stroke-width": 1.7, "stroke-linejoin": "round", "stroke-linecap": "round" }));

    if (pts.length <= 12) {
      coords.forEach(function (c) { svg.appendChild(el("circle", { cx: c.x.toFixed(1), cy: c.y.toFixed(1), r: 2.4, fill: "#3C8CFF" })); });
    }

    // x축 라벨 3개 — 오늘은 시각, 기간은 날짜
    [0, 0.5, 1].forEach(function (f) {
      var tt = t0 + (t1 - t0) * f, dt = new Date(tt);
      var tx = el("text", { x: f === 0 ? pad.l : f === 1 ? W0 - pad.r : X(tt), y: H0 - 5, fill: "#7E8590",
        "font-size": 11, "text-anchor": f === 0 ? "start" : f === 1 ? "end" : "middle" });
      tx.textContent = isIntraday
        ? p2(dt.getHours()) + ":" + p2(dt.getMinutes())
        : (dt.getMonth() + 1) + "/" + dt.getDate();
      svg.appendChild(tx);
    });

    // 입출금 마커 — 상세페이지 v69 와 같은 규칙(날짜 합산 · 1만원 미만 제외 · 겹침 회피) · 실제 총자산 모드에서만
    if (S.chartMode === "inv") { window.__trMarkers = []; }
    else { try { drawTransferPins(svg, coords, X, pad, H0, W0, t0, t1, isIntraday); } catch (e) { MC.warn("drawTransferPins", e); } }

    var lp = pts[pts.length - 1], lx = X(lp.t), ly = Y(lp.v);
    svg.appendChild(el("circle", { cx: lx, cy: ly, r: 3, fill: "#3C8CFF", "class": "pulse-ring" }));
    svg.appendChild(el("circle", { cx: lx, cy: ly, r: 2.4, fill: "#C3DAFF" }));
    priceTag(svg, W0 - 2, ly, tagText(lp.v, small), cls(lp.v - pts[0].v), W0, H0, pad.r);
    S.chartGeo = { kind: "asset", X: X, Y: Y, pts: pts, pad: pad, W: W0, H: H0, t0: t0, t1: t1, isIntraday: isIntraday };
  }

  function posLevel(code) {
    var qs = 0, vs = 0, gen = false, us = false, px = 0, n = 0;
    S.hold.forEach(function (x) {
      if (x.code !== code) return;
      n++;
      if (x.qty > 0) { qs += x.qty; vs += n0(x.avg) * x.qty; }
      if (x.acct === "kiwoom") gen = true;   // 젠포트 +7% 익절 목표는 키움 일반만
      if (x.us) us = true;
      if (!(px > 0) && x.px > 0) px = x.px;   // 원화 현재가(차트 통화 판별용)
    });
    if (!n || !(qs > 0) || !(vs > 0)) return null;
    var avg = vs / qs;
    return { avg: avg, tgt: gen ? Math.round(avg * 1.07) : 0, gen: gen, us: us, px: px };
  }
  /* 수준선 계획 — 가격 범위(hi0·lo0)와 현재가를 받아 '축에 넣을지'를 먼저 정한다.
     축을 넓혀 캔들 고저폭이 플롯의 55% 아래로 눌리면 선을 그리지 않고 배지로 돌린다.
     목표가는 현재가 ±15% 안일 때만 축을 넓힌다(멀면 캔들만 찌그러진다). */
  function levelPlan(code, hi0, lo0, curPx) {
    var p = posLevel(code), tg = p ? null : gpTargetInfo(code);
    if (!p && !tg) return null;
    var scl = 1;
    if (p && p.us) {   // 미국 종목 차트가 달러 기준이면 평단도 달러로 — 원화 평단과 섞지 않는다
      var fx = fxRate();
      if (fx > 0 && curPx > 0 && p.px / curPx > 50) scl = 1 / fx;
    }
    var room = ((hi0 - lo0) || hi0 * 0.004 || 1) / 0.55;   // 캔들 몫 55% 를 남기는 상한
    var plan = { lines: [], hi: hi0, lo: lo0, out: 0 };
    function add(px0, txt, color, dash, wid, band) {
      var v = px0 * scl;
      if (!(v > 0)) return;
      var it = { v: v, txt: txt, color: color, dash: dash, wid: wid, on: false };
      var inside = v >= plan.lo && v <= plan.hi;
      var far = band > 0 && curPx > 0 && Math.abs(v / curPx - 1) > band;
      if (inside || (!far && Math.max(plan.hi, v) - Math.min(plan.lo, v) <= room)) {
        plan.hi = Math.max(plan.hi, v);
        plan.lo = Math.min(plan.lo, v);
        it.on = true;
      } else plan.out++;
      plan.lines.push(it);
    }
    if (p) {
      add(p.avg, "평단 " + mAmt(p.avg), "#E8B34B", "4 3", 1.2, 0);
      if (p.tgt) add(p.tgt, "목표(+7%) " + mAmt(p.tgt), "#2EC4B6", "3 3", 1.1, 0.15);
    } else {
      // 미보유 타점 종목은 젠포트 기준 매수가와 목표가를 수준선으로 보여 준다
      if (tg.base > 0) add(tg.base, "매수타점 " + mAmt(tg.base), "#E8B34B", "4 3", 1.2, 0);
      if (tg.goal > 0) add(tg.goal, "목표 " + mAmt(tg.goal), "#2EC4B6", "3 3", 1.1, 0.15);
    }
    return plan;
  }
  /* 글자 폭 어림 — SVG 에는 글자 폭을 재는 API 가 없어 한글·영숫자를 나눠 센다 */
  function txtW(s) {
    var w = 0;
    for (var i = 0; i < s.length; i++) w += s.charCodeAt(i) < 128 ? 6.1 : 10.4;
    return w;
  }
  /* 수준선 · 라벨 · 배지 — 라벨은 플롯 좌측, 18px 안으로 겹치면 아래로 밀어 놓는다 */
  function paintLevels(svg, plan, Y, pad, W0, H0) {
    if (!plan || !plan.lines.length) return;
    var labs = [], bx = W0 - pad.r - 4;
    for (var i = plan.lines.length - 1; i >= 0; i--) {   // 축 밖 배지는 오른쪽부터 왼쪽으로
      var it = plan.lines[i];
      if (it.on) continue;
      var btxt = it.txt + (it.v > plan.hi ? " ↑" : " ↓");
      var bt = el("text", { x: bx, y: pad.t - 8, fill: it.color, "font-size": 10.5,
        "font-weight": 700, "text-anchor": "end", opacity: .95 });
      bt.textContent = btxt;
      svg.appendChild(bt);
      bx -= txtW(btxt) + 14;
    }
    plan.lines.forEach(function (it) {
      if (!it.on) return;
      var y = Y(it.v);
      if (!(y > pad.t - 1 && y < H0 - pad.b + 1)) return;
      svg.appendChild(el("line", { x1: pad.l, x2: W0 - pad.r, y1: y, y2: y, stroke: it.color,
        "stroke-width": it.wid, "stroke-dasharray": it.dash, opacity: .92 }));
      labs.push({ y: y, it: it });
    });
    labs.sort(function (a, b) { return a.y - b.y; });
    var pv = -1e9;
    labs.forEach(function (o) {
      var ly = Math.max(o.y, pv + 18);
      ly = Math.max(pad.t + 8, Math.min(H0 - pad.b - 6, ly));
      pv = ly;
      var w = txtW(o.it.txt) + 12;
      svg.appendChild(el("rect", { x: pad.l + 1, y: ly - 8.5, width: w, height: 17, rx: 3,
        fill: "#0F0F13", "fill-opacity": .88, stroke: o.it.color, "stroke-opacity": .5, "stroke-width": .9 }));
      var t = el("text", { x: pad.l + 7, y: ly + 3.5, fill: o.it.color, "font-size": 10.5, "font-weight": 700 });
      t.textContent = o.it.txt;
      svg.appendChild(t);
    });
  }

  function zoomSlice(arr) {
    if (!S.zoom || arr.length < 8) return arr;
    var a = Math.max(0, Math.min(arr.length - 2, Math.round(S.zoom[0] * arr.length)));
    var b = Math.max(a + 2, Math.min(arr.length, Math.round(S.zoom[1] * arr.length)));
    return arr.slice(a, b);
  }
  /* ── v76 · 입출금 마커 — 상세페이지 renderAssetChart(v69)와 같은 규칙 ────────────
     날짜별 순액 1건 · 1만원 미만 제외 · '→' 계좌 간 이체는 짝이 있을 때만 ·
     글자(+54만/−20만)는 getBBox 로 경계·겹침을 피해 금액이 큰 순서로만 남긴다. */
  function drawTransferPins(svg, coords, X, pad, H0, W0, t0, t1, isIntraday) {
    window.__trMarkers = [];
    if (!S.payload || !coords.length) return;
    var srcWant = S.filter === "all" ? null : (ACCT[S.filter] || {}).src;
    var trList = ((S.payload.transfers) || []).filter(function (t) { return t && !t.baseline && t.date; });
    var isArrowTr = function (t) { return /(→|->|⇒)/.test(String(t.name || "")); };
    var trAmt = function (t) { return Math.abs(Number(t.krw != null ? t.krw : t.qty) || 0); };
    var trSign = function (t) { return t.kind === "출금" ? -1 : 1; };
    var pairedArrow = [];
    trList.forEach(function (t) {
      if (!isArrowTr(t)) return;
      var amt = trAmt(t), sg = trSign(t);
      if (!amt) return;
      var hasPair = trList.some(function (u) { return u !== t && !isArrowTr(u) && String(u.date) === String(t.date) && trSign(u) === -sg && trAmt(u) === amt; });
      if (hasPair) pairedArrow.push(t);
    });
    var dayAgg = {};
    trList.forEach(function (t) {
      if (srcWant && t.source !== srcWant) return;
      if (!srcWant && isArrowTr(t) && pairedArrow.indexOf(t) < 0) return;   // 짝 없는 명시적 계좌 간 이체만 제외
      var amt = Number(t.krw != null ? t.krw : t.qty) || 0;
      if (!amt) return;
      var sign = t.kind === "출금" ? -1 : 1;
      var day = String(t.date);
      if (!dayAgg[day]) dayAgg[day] = { date: day, net: 0, n: 0, time: "", items: [] };
      var a = dayAgg[day];
      a.net += sign * amt; a.n += 1;
      var hhmmss = t.time && t.time.length >= 8 ? t.time : "00:00:00";
      if (hhmmss > a.time) a.time = hhmmss;
      a.items.push((sign < 0 ? "출금 −" : "입금 +") + Math.round(amt).toLocaleString() + "원" + (t.name ? "(" + t.name + ")" : ""));
    });
    var markers = [];
    Object.keys(dayAgg).sort().forEach(function (d) {
      var a = dayAgg[d];
      if (Math.abs(a.net) < 10000) return;    // 1만 원 미만 소액은 마커에서 제외
      var ms = isIntraday ? new Date(d + "T" + a.time).getTime() : new Date(d + "T00:00:00").getTime();
      if (!(ms >= t0 && ms <= t1)) return;
      var x = X(ms);
      var y = coords[coords.length - 1].y;
      if (ms <= coords[0].t) y = coords[0].y;
      else if (ms >= coords[coords.length - 1].t) y = coords[coords.length - 1].y;
      else {
        for (var i = 0; i < coords.length - 1; i++) {
          var c1 = coords[i], c2 = coords[i + 1];
          if (ms >= c1.t && ms <= c2.t) { var k = c2.t > c1.t ? (ms - c1.t) / (c2.t - c1.t) : 0; y = c1.y + (c2.y - c1.y) * k; break; }
        }
      }
      markers.push({ date: d, net: a.net, x: x, y: y, n: a.n, items: a.items, time: a.time });
    });
    if (!markers.length) return;
    var fmtMk = function (n) {
      var abs = Math.abs(n);
      var txt = abs >= 10000 ? Math.max(1, Math.round(abs / 10000)).toLocaleString() + "만" : Math.round(abs).toLocaleString();
      return (n > 0 ? "+" : "−") + txt;
    };
    var placed = [];
    markers.forEach(function (mk) {
      var isW = mk.net < 0;
      var col = isW ? "#3182F6" : "#F04452";
      var gM = el("g", { "class": "tr-mk", "data-kind": isW ? "출금" : "입금", "data-date": mk.date });
      gM.appendChild(el("line", { x1: mk.x.toFixed(1), x2: mk.x.toFixed(1), y1: mk.y.toFixed(1), y2: (H0 - pad.b).toFixed(1),
        stroke: col, "stroke-width": 1, "stroke-dasharray": "3 3" }));
      gM.appendChild(el("circle", { cx: mk.x.toFixed(1), cy: mk.y.toFixed(1), r: 3.2, fill: "#fff", stroke: col, "stroke-width": 1.8 }));
      var tt = el("title", {});
      tt.textContent = mk.date + " 순입금 " + fmtMk(mk.net) + " (" + (mk.net > 0 ? "+" : "−") + Math.abs(Math.round(mk.net)).toLocaleString() + "원) · " + mk.items.join(" / ");
      gM.appendChild(tt);
      svg.appendChild(gM);
      mk._g = gM; mk._col = col;
    });
    var rectHit = function (a, b) { return a.x < b.x + b.w + 3 && a.x + a.w + 3 > b.x && a.y < b.y + b.h + 3 && a.y + a.h + 3 > b.y; };
    markers.slice().sort(function (p, q) { return Math.abs(q.net) - Math.abs(p.net); }).forEach(function (mk) {
      var tm = el("text", { "text-anchor": "middle", "font-size": 10, "font-weight": 700, fill: mk._col });
      var txt = fmtMk(mk.net);
      tm.textContent = txt;
      tm.setAttribute("x", mk.x.toFixed(1));
      tm.setAttribute("y", Math.max(pad.t + 10, mk.y - 8).toFixed(1));
      mk._g.appendChild(tm);
      var estW = Math.max(18, txt.length * 6.2), estH = 11;
      var measure = function () {
        try { var b = tm.getBBox(); if (b && b.width > 0.5 && b.height > 0.5) return { x: b.x, y: b.y, w: b.width, h: b.height }; } catch (e) {}
        var cxm = parseFloat(tm.getAttribute("x")) || 0, cym = parseFloat(tm.getAttribute("y")) || 0;
        return { x: cxm - estW / 2, y: cym - 9, w: estW, h: estH };
      };
      var bw = measure().w;
      var minCx = pad.l + 2 + bw / 2, maxCx = W0 - pad.r - 2 - bw / 2;
      var cx = maxCx < minCx ? (pad.l + W0 - pad.r) / 2 : Math.max(minCx, Math.min(maxCx, mk.x));
      tm.setAttribute("x", cx.toFixed(1));
      var yCands = [Math.max(pad.t + 10, mk.y - 8), Math.min(H0 - pad.b - 4, mk.y + 17), Math.max(pad.t + 10, mk.y - 22)];
      var keep = false;
      for (var yi = 0; yi < yCands.length; yi++) {
        tm.setAttribute("y", yCands[yi].toFixed(1));
        var r = measure();
        if (r.x < pad.l - 0.5 || r.x + r.w > W0 - pad.r + 0.5 || r.y < 0 || r.y + r.h > H0 - pad.b + 2) continue;
        if (placed.some(function (p) { return rectHit(p, r); })) continue;
        placed.push(r); keep = true; break;
      }
      if (!keep) { if (tm.parentNode) tm.parentNode.removeChild(tm); }
    });
    window.__trMarkers = markers.map(function (mk) { return { date: mk.date, net: mk.net, x: Number(mk.x.toFixed(1)), y: Number(mk.y.toFixed(1)) }; });
  }

  function weeklyAgg(rows) {
    var out = [], cur = null, curKey = "";
    rows.forEach(function (r) {
      var s0 = String(r[0]);
      var d = new Date(Date.UTC(+s0.slice(0, 4), +s0.slice(4, 6) - 1, +s0.slice(6, 8)));
      var dow = (d.getUTCDay() + 6) % 7;
      var key = new Date(d.getTime() - dow * 86400000).toISOString().slice(0, 10).replace(/-/g, "");
      if (!cur || key !== curKey) {
        cur = [key, n0(r[1]), n0(r[2]), n0(r[3]), n0(r[4]), n0(r[5])];
        curKey = key; out.push(cur);
      } else {
        cur[2] = Math.max(cur[2], n0(r[2])); cur[3] = Math.min(cur[3], n0(r[3]));
        cur[4] = n0(r[4]); cur[5] += n0(r[5]);
      }
    });
    return out;
  }
  function calcBB(closes, n, k) {
    var mid = [], up = [], lo = [];
    for (var i = 0; i < closes.length; i++) {
      if (i < n - 1) { mid.push(null); up.push(null); lo.push(null); continue; }
      var s = 0; for (var j = i - n + 1; j <= i; j++) s += closes[j];
      var m = s / n, v = 0;
      for (var j2 = i - n + 1; j2 <= i; j2++) v += Math.pow(closes[j2] - m, 2);
      var sd = Math.sqrt(v / n);
      mid.push(m); up.push(m + k * sd); lo.push(m - k * sd);
    }
    return { mid: mid, up: up, lo: lo };
  }
  function calcRSI(closes, n) {
    var out = []; for (var i = 0; i < closes.length; i++) out.push(null);
    if (closes.length <= n) return out;
    var g = 0, l = 0;
    for (var i1 = 1; i1 <= n; i1++) { var d0 = closes[i1] - closes[i1 - 1]; if (d0 >= 0) g += d0; else l -= d0; }
    var ag = g / n, al = l / n;
    out[n] = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
    for (var i2 = n + 1; i2 < closes.length; i2++) {
      var d = closes[i2] - closes[i2 - 1];
      ag = (ag * (n - 1) + Math.max(d, 0)) / n; al = (al * (n - 1) + Math.max(-d, 0)) / n;
      out[i2] = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
    }
    return out;
  }
  function emaSeries(arr, n) {
    var k = 2 / (n + 1), out = [], prev = null;
    for (var i = 0; i < arr.length; i++) {
      var v = arr[i]; if (v == null) { out.push(null); continue; }
      prev = prev == null ? v : v * k + prev * (1 - k); out.push(prev);
    }
    return out;
  }
  function calcMACD(closes) {
    var e12 = emaSeries(closes, 12), e26 = emaSeries(closes, 26);
    var dif = closes.map(function (_, i) { return e12[i] == null || e26[i] == null ? null : e12[i] - e26[i]; });
    var dea = emaSeries(dif, 9);
    var hist = dif.map(function (v, i) { return v == null || dea[i] == null ? null : (v - dea[i]) * 2; });
    return { dif: dif, dea: dea, hist: hist };
  }
  function tradesForCode(code) {
    var names = {};
    S.hold.forEach(function (h) { if (h.code === code) names[normName(h.name)] = 1; });
    var gp = (S.GP || {}).genport || {};
    ["holdings", "buy_targets", "sell_targets"].forEach(function (k) {
      (gp[k] || []).forEach(function (r) { if (String(r["종목코드"] || "").replace(/^A/, "") === code) names[normName(r["종목명"])] = 1; });
    });
    var arr = ((S.payload || {}).trades) || [], map = {};
    arr.forEach(function (t) {
      if (String(t.currency || "KRW") !== "KRW") return;
      var sym = normName(t.symbol);
      if (!names[sym] && String(t.symbol || "") !== code) return;
      var d = String(t.date || ""); if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return;
      var e = map[d] || (map[d] = { buy: 0, sell: 0, buyAmt: 0, sellAmt: 0, pnl: 0, n: 0 });
      var qty = n0(t.qty), px = n0(t.price) || (qty ? n0(t.amount) / qty : 0);
      if (String(t.side || "").indexOf("매수") >= 0) { e.buy += qty; e.buyAmt += n0(t.amount) || px * qty; }
      else if (String(t.side || "").indexOf("매도") >= 0) { e.sell += qty; e.sellAmt += n0(t.amount) || px * qty; e.pnl += n0(t.pnl); }
      e.n++;
    });
    return map;
  }

  function drawCandles(code) {
    var svg = $id("chart"), b = box(), c = S.candleCache[code];
    var W0 = b.W, H0 = b.H, small = W0 < 520;
    svg.innerHTML = "";
    svg.setAttribute("viewBox", "0 0 " + W0 + " " + H0);
    if (!c || !c.day || !c.day.length) {
      var t = el("text", { x: W0 / 2, y: H0 / 2, fill: "#8A9099", "font-size": 11, "text-anchor": "middle" });
      t.textContent = "일봉 불러오는 중";
      svg.appendChild(t);
      S.chartGeo = null;
      return;
    }
    var n = S.rng === "1w" ? 20 : S.rng === "1m" ? 60 : 120;
    var base = c.day.slice(-n);
    if (S.ind.week) base = weeklyAgg(base);
    var rows = zoomSlice(base.slice());
    var lv = null;
    S.hold.forEach(function (x) { if (x.code === code && !lv) lv = x; });
    // 미보유 타점 종목도 5초 시세로 오늘 마지막 봉을 움직인다(보유 종목은 h.px 그대로).
    var livePx = lv && lv.px > 0 ? lv.px : n0((S.quotes[code] || {}).price);
    var liveUs = lv ? !!lv.us : false;
    if (livePx > 0 && !liveUs && !S.ind.week && rows.length) {
      var kd = kst(), ymd = kd.getFullYear() + p2(kd.getMonth() + 1) + p2(kd.getDate());
      var lr = rows[rows.length - 1];
      if (String(lr[0]) === ymd) {
        lr = lr.slice();
        lr[4] = livePx; lr[2] = Math.max(n0(lr[2]), livePx); lr[3] = Math.min(n0(lr[3]) || livePx, livePx);
        rows[rows.length - 1] = lr;
      }
    }
    var pad = { l: 10, r: small ? 58 : 70, t: 18, b: 20 };
    var closes = rows.map(function (r) { return n0(r[4]); });
    var bb = null, rsi = null, macd = null;
    if (S.ind.bb) bb = calcBB(closes, 20, 2);
    if (S.ind.rsi) rsi = calcRSI(closes, 14);
    if (S.ind.macd) macd = calcMACD(closes);
    var volH = Math.round((H0 - pad.t - pad.b) * 0.15);
    var subType = S.ind.rsi ? "rsi" : (S.ind.macd ? "macd" : null);
    var subH = subType ? Math.min(72, Math.max(44, Math.round((H0 - pad.t - pad.b) * 0.2))) : 0;
    var priceBottom = pad.t + ((H0 - pad.t - pad.b) - volH - 8 - (subType ? subH + 8 : 0));
    var volTop = priceBottom + 8, volBottom = volTop + volH;
    var subTop = volBottom + 8, subBottom = H0 - pad.b;
    var hi = 0, lo = 1e12, vmax = 0;
    rows.forEach(function (r) {
      hi = Math.max(hi, n0(r[2]), n0(r[4])); lo = Math.min(lo, n0(r[3]), n0(r[4]));
      vmax = Math.max(vmax, n0(r[5]));
    });
    if (bb) {
      bb.up.forEach(function (v) { if (v != null) hi = Math.max(hi, v); });
      bb.lo.forEach(function (v) { if (v != null) lo = Math.min(lo, v); });
    }
    if (!(hi > 0) || !(lo > 0)) return;
    function ma(k) {
      return closes.map(function (_, i) {
        if (i < k - 1) return null;
        var s = 0; for (var j = i - k + 1; j <= i; j++) s += closes[j];
        return s / k;
      });
    }
    var m5 = ma(5), m20 = ma(20);
    var plan = levelPlan(code, hi, lo, closes[closes.length - 1]);
    if (plan) { hi = plan.hi; lo = plan.lo; if (plan.out) { pad.t += 15; priceBottom = pad.t + ((H0 - pad.t - pad.b) - volH - 8 - (subType ? subH + 8 : 0)); volTop = priceBottom + 8; volBottom = volTop + volH; subTop = volBottom + 8; } }
    var span = (hi - lo) || hi * 0.02;
    hi += span * 0.06; lo -= span * 0.06;
    var pw = W0 - pad.l - pad.r;
    var bw = pw / rows.length;
    var X = function (i) { return pad.l + bw * (i + 0.5); };
    var priceH = priceBottom - pad.t;
    var Y = function (v) { return pad.t + (1 - (v - lo) / (hi - lo)) * priceH; };
    var clipY = function (y) { return Math.max(pad.t + 1, Math.min(priceBottom - 1, y)); };

    for (var i = 0; i <= 3; i++) {
      var yy = pad.t + priceH * i / 3;
      svg.appendChild(el("line", { x1: pad.l, x2: W0 - pad.r, y1: yy, y2: yy, stroke: "#23232B", "stroke-width": 1 }));
      var tx = el("text", { x: W0 - pad.r - 5, y: yy + 4, fill: "#7E8590", "font-size": 11, "text-anchor": "end" });
      tx.textContent = pAxis(hi - (hi - lo) * i / 3);
      svg.appendChild(tx);
    }
    // 볼린저밴드
    if (bb) {
      var upD = "", loD = "", midD = "", upOn = false, loOn = false, mOn = false;
      for (var bi = 0; bi < rows.length; bi++) {
        if (bb.mid[bi] == null) continue;
        upD += (upOn ? "L" : "M") + X(bi).toFixed(1) + " " + clipY(Y(bb.up[bi])).toFixed(1); upOn = true;
        loD += (loOn ? "L" : "M") + X(bi).toFixed(1) + " " + clipY(Y(bb.lo[bi])).toFixed(1); loOn = true;
        midD += (mOn ? "L" : "M") + X(bi).toFixed(1) + " " + clipY(Y(bb.mid[bi])).toFixed(1); mOn = true;
      }
      if (upOn) {
        svg.appendChild(el("path", { d: upD + loD.replace(/^M/, "L") + "Z", fill: "rgba(155,194,230,.08)", stroke: "none" }));
        svg.appendChild(el("path", { d: upD, fill: "none", stroke: "#9BC2E6", "stroke-width": 1, opacity: .75, "stroke-dasharray": "3 2" }));
        svg.appendChild(el("path", { d: loD, fill: "none", stroke: "#9BC2E6", "stroke-width": 1, opacity: .75, "stroke-dasharray": "3 2" }));
        svg.appendChild(el("path", { d: midD, fill: "none", stroke: "#6C7C92", "stroke-width": 1, opacity: .7 }));
      }
    }
    rows.forEach(function (r, i) {
      var o = n0(r[1]), h = n0(r[2]), l = n0(r[3]), cl = n0(r[4]);
      var up = cl >= o, col = up ? "#F04452" : "#3182F6";
      var x = X(i), w = Math.max(1, Math.min(bw * 0.66, small ? 4 : 9));
      svg.appendChild(el("line", { x1: x, x2: x, y1: Y(h), y2: Y(l), stroke: col, "stroke-width": 1, opacity: .85 }));
      var y1 = Y(Math.max(o, cl)), y2 = Y(Math.min(o, cl));
      svg.appendChild(el("rect", { x: x - w / 2, y: y1, width: w, height: Math.max(1, y2 - y1), fill: col }));
      var vh = n0(r[5]) / (vmax || 1) * volH;
      svg.appendChild(el("rect", { x: x - w / 2, y: volBottom - vh, width: w, height: Math.max(.6, vh), fill: col, opacity: .28 }));
    });
    [["#E8B34B", m5], ["#9BC2E6", m20]].forEach(function (pair) {
      var dd = "", started = false;
      pair[1].forEach(function (v, idx) {
        if (v == null) return;
        dd += (started ? "L" : "M") + X(idx).toFixed(1) + " " + Y(v).toFixed(1);
        started = true;
      });
      if (dd) {
        // v78 — v66 에서 고친 clipPath 중복 id(pclip 둘) 복원: 두 이평선이 서로 다른 clipPath 를 쓰게 한다.
        var cid = "pclip" + (pair[0] === "#E8B34B" ? "a" : "b");
        var cp = el("clipPath", { id: cid });
        cp.appendChild(el("rect", { x: pad.l, y: pad.t, width: pw, height: priceH }));
        svg.appendChild(cp);
        svg.appendChild(el("path", { d: dd, fill: "none", stroke: pair[0], "stroke-width": 1.1, opacity: .92, "clip-path": "url(#" + cid + ")" }));
      }
    });
    var lx0 = pad.l + 1;
    [[ "MA5", "#E8B34B" ], [ "MA20", "#9BC2E6" ]].forEach(function (p) {
      var t2 = el("text", { x: lx0, y: pad.t - 5, fill: p[1], "font-size": 11 });
      t2.textContent = p[0]; svg.appendChild(t2); lx0 += 34;
    });
    if (S.ind.bb) {
      var tb = el("text", { x: lx0, y: pad.t - 5, fill: "#9BC2E6", "font-size": 11 });
      tb.textContent = "BB20"; svg.appendChild(tb); lx0 += 36;
    }
    // RSI / MACD 보조 서브차트
    if (subType && subType === "rsi" && rsi) {
      var sy0 = subTop, sh = subBottom - subTop;
      svg.appendChild(el("line", { x1: pad.l, x2: W0 - pad.r, y1: sy0, y2: sy0, stroke: "#23232B", "stroke-width": 1 }));
      [30, 70].forEach(function (lvl) {
        var yy2 = sy0 + (1 - lvl / 100) * sh;
        svg.appendChild(el("line", { x1: pad.l, x2: W0 - pad.r, y1: yy2, y2: yy2, stroke: "#454B56", "stroke-width": .8, "stroke-dasharray": "3 3", opacity: .6 }));
      });
      var rd = "", rOn = false, lastR = null;
      rsi.forEach(function (v, idx) {
        if (v == null) return;
        var yy3 = sy0 + (1 - Math.max(0, Math.min(100, v)) / 100) * sh;
        rd += (rOn ? "L" : "M") + X(idx).toFixed(1) + " " + yy3.toFixed(1); rOn = true; lastR = v;
      });
      if (rd) svg.appendChild(el("path", { d: rd, fill: "none", stroke: "#C58AF9", "stroke-width": 1.2 }));
      var rl = el("text", { x: pad.l + 2, y: sy0 + 10, fill: "#C58AF9", "font-size": 10.5, "font-weight": 700 });
      rl.textContent = "RSI14 " + (lastR != null ? lastR.toFixed(1) : "—"); svg.appendChild(rl);
    } else if (subType && subType === "macd" && macd) {
      var my0 = subTop, mh = subBottom - subTop;
      svg.appendChild(el("line", { x1: pad.l, x2: W0 - pad.r, y1: my0, y2: my0, stroke: "#23232B", "stroke-width": 1 }));
      var vals = [];
      macd.dif.forEach(function (v) { if (v != null) vals.push(v); });
      macd.dea.forEach(function (v) { if (v != null) vals.push(v); });
      macd.hist.forEach(function (v) { if (v != null) vals.push(v); });
      var mx = Math.max.apply(null, vals.map(Math.abs)) || 1;
      var MY = function (v) { return my0 + mh / 2 - v / mx * (mh / 2 - 2); };
      svg.appendChild(el("line", { x1: pad.l, x2: W0 - pad.r, y1: MY(0), y2: MY(0), stroke: "#454B56", "stroke-width": .8 }));
      var dd1 = "", d1On = false, dd2 = "", d2On = false;
      macd.hist.forEach(function (v, idx) {
        if (v == null) return;
        var yy4 = MY(v);
        svg.appendChild(el("rect", { x: X(idx) - 1, y: Math.min(yy4, MY(0)), width: 2.2, height: Math.max(.6, Math.abs(MY(0) - yy4)), fill: v >= 0 ? "#F04452" : "#3182F6", opacity: .55 }));
      });
      macd.dif.forEach(function (v, idx) { if (v == null) return; dd1 += (d1On ? "L" : "M") + X(idx).toFixed(1) + " " + MY(v).toFixed(1); d1On = true; });
      macd.dea.forEach(function (v, idx) { if (v == null) return; dd2 += (d2On ? "L" : "M") + X(idx).toFixed(1) + " " + MY(v).toFixed(1); d2On = true; });
      if (dd1) svg.appendChild(el("path", { d: dd1, fill: "none", stroke: "#E8B34B", "stroke-width": 1.1 }));
      if (dd2) svg.appendChild(el("path", { d: dd2, fill: "none", stroke: "#6CB4FF", "stroke-width": 1.1 }));
      var ml = el("text", { x: pad.l + 2, y: my0 + 10, fill: "#9BC2E6", "font-size": 10.5, "font-weight": 700 });
      ml.textContent = "MACD 12·26·9"; svg.appendChild(ml);
    }
    // D2 · 체결 마커 (매수 ▲ / 매도 ▼)
    var tmap = tradesForCode(code), markCount = 0;
    rows.forEach(function (r, i) {
      var d0 = String(r[0]);
      var dk = d0.length === 8 ? d0.slice(0, 4) + "-" + d0.slice(4, 6) + "-" + d0.slice(6, 8) : d0;
      var dm = tmap[dk] || tmap[d0]; if (!dm) return;
      var cx = X(i), lowY = Y(n0(r[3])), highY = Y(n0(r[2]));
      if (dm.buy > 0) {
        var by = Math.min(priceBottom - 6, lowY + 9);
        var pth = el("path", { d: "M" + cx.toFixed(1) + " " + (by + 5).toFixed(1) + "l-4.5 -7h9z", fill: "#F04452", "class": "tmk tmk-b", "data-date": dk });
        var tt = el("title", {}); tt.textContent = dk + " 매수 " + fqty(dm.buy) + "주 · " + f0(dm.buyAmt) + "원"; pth.appendChild(tt);
        svg.appendChild(pth); markCount++;
      }
      if (dm.sell > 0) {
        var sy = Math.max(pad.t + 6, highY - 9);
        var pth2 = el("path", { d: "M" + cx.toFixed(1) + " " + (sy - 5).toFixed(1) + "l-4.5 7h9z", fill: "#3182F6", "class": "tmk tmk-s", "data-date": dk });
        var tt2 = el("title", {}); tt2.textContent = dk + " 매도 " + fqty(dm.sell) + "주" + (dm.pnl ? " · 실현 " + fw(dm.pnl) : ""); pth2.appendChild(tt2);
        svg.appendChild(pth2); markCount++;
      }
    });
    paintLevels(svg, plan, Y, pad, W0, H0);
    var lastC = closes[closes.length - 1];
    svg.appendChild(el("circle", { cx: X(rows.length - 1), cy: Y(lastC), r: 3, fill: "#3C8CFF", "class": "pulse-ring" }));
    svg.appendChild(el("circle", { cx: X(rows.length - 1), cy: Y(lastC), r: 2.2, fill: "#C9DBFF" }));
    priceTag(svg, W0 - 2, Y(lastC), pAxis(lastC), lastC >= closes[0] ? "up" : "dn", W0, H0, pad.r);
    S.chartGeo = { kind: "candle", X: X, Y: Y, rows: rows, pad: pad, W: W0, H: H0, bw: bw, marks: tmap, markCount: markCount, sub: subType };
    D.tm = { code: code, n: markCount, tmap: Object.keys(tmap).length, rows: rows.length, first: rows[0] && rows[0][0], last: rows[rows.length - 1] && rows[rows.length - 1][0], keys: Object.keys(tmap).slice(0, 5) };
  }
  function intraSeries(code, group) {
    var d = S.intra[code];
    if (!d || !d.points || d.points.length < 2) return null;
    var pts = [];
    d.points.forEach(function (p) {
      var t = String((p && p[0]) || "").replace(/[^0-9]/g, "");
      var v = n0(p && p[1]);
      if (t.length < 3 || !(v > 0)) return;
      pts.push({ t: n0(t.slice(-4, -2)) * 60 + n0(t.slice(-2)), v: v });
    });
    if (pts.length < 2) return null;
    pts.sort(function (a, b) { return a.t - b.t; });
    var hh = null;
    S.hold.forEach(function (x) { if (x.code === code) hh = x; });
    var live = hh && hh.px > 0 && !hh.us ? hh.px : n0(d.price);   // 미국 종목의 원화 평가액은 섞지 않는다
    var now = kst(), nowMin = now.getHours() * 60 + now.getMinutes(), last = pts[pts.length - 1];
    // 장중 마지막 분만 이어 붙인다 — 장 마감 뒤나 오래된 자료에 지금 가격을 걸지 않는다
    if (live > 0 && nowMin >= last.t && nowMin - last.t <= 6) {
      if (nowMin > last.t) pts.push({ t: nowMin, v: live });
      else last.v = live;
    }
    var prev = n0(d.prevClose) || pts[0].v;
    if (group !== "5m") return { kind: "line", pts: pts, prev: prev, cur: String(d.currency || "") };
    var bars = [];
    pts.forEach(function (p) {
      var key = Math.floor(p.t / 5) * 5, b = bars[bars.length - 1];
      if (!b || b.t !== key) bars.push({ t: key, o: p.v, h: p.v, l: p.v, c: p.v });
      else { b.h = Math.max(b.h, p.v); b.l = Math.min(b.l, p.v); b.c = p.v; }
    });
    return { kind: "candle", bars: bars, prev: prev, cur: String(d.currency || "") };
  }
  function intraLabel(min) { return p2(Math.floor(min / 60) % 24) + ":" + p2(min % 60); }

  function drawIntraday(code, group) {
    var svg = $id("chart"), b = box(), W0 = b.W, H0 = b.H, small = W0 < 520;
    svg.innerHTML = "";
    svg.setAttribute("viewBox", "0 0 " + W0 + " " + H0);
    var s = intraSeries(code, group);
    if (!s) {
      var d0 = S.intra[code] || {};
      var msg = el("text", { x: W0 / 2, y: H0 / 2, fill: "#8A9099", "font-size": 11, "text-anchor": "middle" });
      msg.textContent = !S.intraTried[code] ? "분봉 불러오는 중"
        : (String(d0.status || "") === "CLOSED" ? "장 마감 — 분봉 자료 없음" : "분봉 자료 없음(장 전·휴장)");
      svg.appendChild(msg);
      S.chartGeo = null;
      return;
    }
    var pad = { l: 10, r: small ? 56 : 66, t: 16, b: 20 };
    var n = s.kind === "line" ? s.pts.length : s.bars.length;
    var vals = s.kind === "line" ? s.pts.map(function (p) { return p.v; }) : s.bars.map(function (r) { return r.c; });
    var hi = Math.max.apply(null, vals), lo = Math.min.apply(null, vals);
    if (s.prev > 0) { hi = Math.max(hi, s.prev); lo = Math.min(lo, s.prev); }
    var plan = levelPlan(code, hi, lo, vals.length ? vals[vals.length - 1] : s.prev);
    if (plan) { hi = plan.hi; lo = plan.lo; if (plan.out) pad.t += 15; }
    var span = (hi - lo) || hi * 0.004 || 1;
    hi += span * 0.07; lo -= span * 0.07;
    var pw = W0 - pad.l - pad.r, step = pw / Math.max(1, n - 1);
    var X = function (i) { return pad.l + step * i; };
    var Y = function (v) { return pad.t + (1 - (v - lo) / (hi - lo)) * (H0 - pad.t - pad.b); };
    for (var g = 0; g <= 3; g++) {
      var yy = pad.t + (H0 - pad.t - pad.b) * g / 3;
      svg.appendChild(el("line", { x1: pad.l, x2: W0 - pad.r, y1: yy, y2: yy, stroke: "#23232B", "stroke-width": 1 }));
      var tx = el("text", { x: W0 - pad.r - 5, y: yy + 4, fill: "#7E8590", "font-size": 11, "text-anchor": "end" });
      tx.textContent = pAxis(hi - (hi - lo) * g / 3);
      svg.appendChild(tx);
    }
    if (s.prev > 0) {
      svg.appendChild(el("line", { x1: pad.l, x2: W0 - pad.r, y1: Y(s.prev), y2: Y(s.prev),
        stroke: "#4A505A", "stroke-width": 1, "stroke-dasharray": "3 3", opacity: .8 }));
      var pt = el("text", { x: pad.l + 2, y: Y(s.prev) - 3, fill: "#6C7889", "font-size": 10.5 });
      pt.textContent = "전일";
      svg.appendChild(pt);
    }
    var lastV, firstV, i1;
    if (s.kind === "line") {
      var d = "";
      s.pts.forEach(function (p, i) { d += (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(p.v).toFixed(1); });
      lastV = s.pts[s.pts.length - 1].v;
      firstV = s.pts[0].v;
      i1 = s.pts.length - 1;
      var col = lastV >= s.prev ? "#F04452" : "#3182F6";
      var ad = d + "L" + X(i1).toFixed(1) + " " + (H0 - pad.b) + "L" + X(0).toFixed(1) + " " + (H0 - pad.b) + "Z";
      var defs = el("defs", {}), gr = el("linearGradient", { id: "ig", x1: 0, y1: 0, x2: 0, y2: 1 });
      gr.appendChild(el("stop", { offset: "0%", "stop-color": col, "stop-opacity": .22 }));
      gr.appendChild(el("stop", { offset: "100%", "stop-color": col, "stop-opacity": 0 }));
      defs.appendChild(gr); svg.appendChild(defs);
      svg.appendChild(el("path", { d: ad, fill: "url(#ig)" }));
      svg.appendChild(el("path", { d: d, fill: "none", stroke: col, "stroke-width": 1.5, "stroke-linejoin": "round" }));
    } else {
      var bw = Math.max(2, Math.min(step * 0.62, 16));   // 5분봉은 장 초반에 몇 개뿐이라 간격을 넓게 쓴다
      s.bars.forEach(function (r, i) {
        var up = r.c >= r.o, c2 = up ? "#F04452" : "#3182F6", x = X(i);
        svg.appendChild(el("line", { x1: x, x2: x, y1: Y(r.h), y2: Y(r.l), stroke: c2, "stroke-width": 1, opacity: .85 }));
        var y1 = Y(Math.max(r.o, r.c)), y2 = Y(Math.min(r.o, r.c));
        svg.appendChild(el("rect", { x: x - bw / 2, y: y1, width: bw, height: Math.max(1, y2 - y1), fill: c2 }));
      });
      lastV = s.bars[s.bars.length - 1].c;
      firstV = s.bars[0].o;
      i1 = s.bars.length - 1;
    }
    [0, 0.5, 1].forEach(function (f) {
      var i = Math.max(0, Math.min(n - 1, Math.round((n - 1) * f)));
      var m = s.kind === "line" ? s.pts[i].t : s.bars[i].t;
      var t2 = el("text", { x: X(i), y: H0 - 5, fill: "#7E8590", "font-size": 11,
        "text-anchor": f === 0 ? "start" : f === 1 ? "end" : "middle" });
      t2.textContent = intraLabel(m);
      svg.appendChild(t2);
    });
    paintLevels(svg, plan, Y, pad, W0, H0);
    var lx = X(i1), ly = Y(lastV), pc = lastV >= s.prev ? "#F04452" : "#3182F6";
    svg.appendChild(el("circle", { cx: lx, cy: ly, r: 3, fill: pc, "class": "pulse-ring" }));
    svg.appendChild(el("circle", { cx: lx, cy: ly, r: 2.2, fill: "#F2F4F6" }));
    priceTag(svg, W0 - 2, ly, pAxis(lastV), lastV >= firstV ? "up" : "dn", W0, H0, pad.r);
    svg.appendChild(el("line", { x1: pad.l, x2: W0 - pad.r, y1: H0 - pad.b, y2: H0 - pad.b,
      stroke: "#23232B", "stroke-width": 1 }));
    S.chartGeo = { kind: "intra", s: s, X: X, Y: Y, pad: pad, W: W0, H: H0, n: n, step: step };
  }

  function selHold() {
    var h = null;
    S.hold.forEach(function (x) { if (x.code === S.sel) h = x; });
    return h;
  }
  function drawChart(force) {
    var cw = $id("chartWrap");
    // 숨겨진 탭(보유·홈)에서는 그리지 않는다 — 0 높이로 분봉·지표를 그리면 음수 사각형이 나온다
    if (cw && (cw.clientWidth < 40 || cw.clientHeight < 40)) { paintChartHead(); return; }
    var h = S.mode === "stock" ? selHold() : null;
    // 타점 종목(미보유)도 5초 시세로 마지막 봉·헤더가 갱신되게 현재가를 서명에 넣는다
    var hpx = h ? Math.round(h.px) : (S.mode === "stock" && S.sel ? Math.round(n0((S.quotes[S.sel] || {}).price)) : 0);
    // 5초 틱마다 오늘 마지막 봉·분봉 꼬리가 움직이도록 현재가도 서명에 넣는다
    // v76 — 자산추이는 실시간 자산(accTot)이 바뀌거나 분이 바뀔 때마다 끝점·시각을 다시 그린다.
    var sig = [S.mode, S.chartMode, S.bars, S.rng, S.filter, S.sel, Math.round(accTot()), hpx,
      S.sel && S.candleCache[S.sel] ? S.candleCache[S.sel].day.length : 0,
      S.sel && S.intra[S.sel] && S.intra[S.sel].points ? S.intra[S.sel].points.length : 0,
      S.mode === "asset" ? Math.floor(Date.now() / 60000) : 0,
      S.mode === "asset" && S.rng === "today" ? assetChartCodes().map(function (c) { return S.charts[c] ? 1 : 0; }).join("") : ""].join("|");
    if (!force && sig === S.chartSig) { paintChartHead(); return; }
    S.chartSig = sig;
    if (S.mode === "stock" && S.sel) {
      if (S.bars === "day") drawCandles(S.sel); else drawIntraday(S.sel, S.bars);
    } else drawAsset();
    paintChartHead();
  }
  function syncRngTabs() {
    var hist = ((S.payload || {}).history) || [];
    var bs = document.querySelectorAll("#chTabs button[data-rng]");
    if (hist.length < 2) return;
    var d0 = new Date(hist[0].date + "T00:00:00"), d1 = new Date(hist[hist.length - 1].date + "T00:00:00");
    var avail = Math.max(1, Math.round((d1 - d0) / 86400000) + 1);
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i], days = RNG[b.dataset.rng] || 0;
      // v76 — 상세페이지처럼 기록보다 긴 기간(1달·3달·6개월…)도 누를 수 있게 둔다. 가진 기록 전체를 그려 준다.
      var short = S.mode === "asset" && days > 0 && days > avail;
      b.setAttribute("aria-disabled", "false");
      b.classList.toggle("na", short);
      b.title = short ? ("기록은 " + hist[0].date.slice(5).replace("-", "/") + " 이후 · " + avail + "일분 — 가진 기록 전체를 보여 줍니다") : "";
    }
  }
  function paintChartHead() {
    var sub = $id("chSub"), codeEl = $id("chCode"), nameEl = $id("chName");
    if (S.mode === "stock" && S.sel) {
      var subj = selSubject(S.sel);
      var g = subj ? subj.g : null, tg = subj ? subj.t : null;
      var nm = subj ? subj.name : String(S.sel);
      if (nameEl) nameEl.textContent = nm;
      if (codeEl) codeEl.textContent = S.sel;
      var intr = S.intra[S.sel] || {};
      var ncnt = S.rng === "1w" ? 20 : S.rng === "1m" ? 60 : 120;
      if (S.ind.week) ncnt = Math.max(2, Math.round(ncnt / 5));
      var subTxt = S.bars === "day"
        ? "일봉 " + ncnt + "봉" + (S.ind.week ? " · 주봉" : "") + " · MA5·MA20 · 거래량"
          + (S.ind.bb ? " · BB" : "") + (S.ind.rsi ? " · RSI" : "") + (S.ind.macd ? " · MACD" : "")
        : (S.bars === "5m" ? "5분봉" : "1분봉") + (intr.points ? " " + intr.points.length + "개" : "")
          + " · 5초 실시간" + (String(intr.currency || "") === "USD" ? " · USD" : "");
      if (!g && tg) subTxt += " · 젠포트 " + (tg.kind === "buy" ? "매수 타점" : "매도 타점");
      setTxt(sub, (mob() && S.sel ? S.sel + " · " : "") + subTxt);
      setTxt($id("chVal"), subj && subj.px > 0 ? mAmt(subj.px) + "원" : "\u2014");
      var pct = $id("chPct");
      if (g) {
        pct.textContent = (g.pct == null ? "" : fp(g.pct, 2) + "  ") + fp(g.rt, 2) + " (평단)";
        pct.className = cls(g.pct == null ? g.rt : g.pct);
      } else if (subj && subj.pct != null) {
        // 미보유 타점 종목: 전일 종가 대비 오늘 등락금액·등락률을 보유 종목과 같은 헤더에 표시
        pct.textContent = (subj.diff != null ? mSgn(subj.diff) + "원 · " : "") + fp(subj.pct, 2);
        pct.className = cls(subj.diff != null ? subj.diff : subj.pct);
      } else {
        pct.textContent = subj && subj.px > 0 ? "오늘 \u2014" : "";
        pct.className = "";
      }
    } else {
      var lab = RNG_LABEL[S.rng] || "";
      var ps = ((S.payload || {}).period_summary || {})[S.rng] || {};
      var a = psRow(S.rng);
      if (nameEl) nameEl.textContent = assetTitle();
      if (codeEl) codeEl.textContent = "";
      var subTxt = (S.rng === "today" ? "오늘 장중 분 단위" : lab + " · " + (ps.from_label ? ps.from_label + "부터" : "기록 없음"));
      if (S.rng === "today" && S.staleToday) subTxt = "기준 지연 · 데이터 갱신 필요";
      if (S.rng !== "today") {
        var histL = ((S.payload || {}).history || []);
        var rngDays = RNG[S.rng] || 0;
        if (rngDays > 0 && histL.length > 1) {
          var a0 = new Date(String(histL[0].date) + "T00:00:00").getTime(), a1 = new Date(String(histL[histL.length - 1].date) + "T00:00:00").getTime();
          var availD = Math.max(1, Math.round((a1 - a0) / 86400000) + 1);
          if (rngDays > availD) subTxt += " · 기록 " + availD + "일";
        }
      }
      // v84 — 그래프가 무엇을 그리는지 부제와 헤더 금액이 같은 정의를 말한다.
      var modeSub = S.chartMode === "inv" ? "순수 투자수익(입출금 제외 · 기준일 0원)" : "실제 총자산(입출금 반영)";
      setTxt(sub, subTxt + " · " + modeSub + " · 5초 갱신");
      var pf = perfOf(S.rng);
      setTxt($id("chVal"), S.chartMode === "inv" ? (pf.ok ? mSgn(pf.inv) + "원" : "\u2014") : mAmt(accTot()) + "원");
      var p2el = $id("chPct");
      if (S.chartMode === "inv") {
        p2el.textContent = pf.ok ? "(" + fp(pf.pct, 2) + ")" : (pf.why === "stale" ? "지연" : (pf.why === "new" ? "기준일 없음" : "\u2014"));
        p2el.className = pf.ok ? cls(pf.inv) : "";
      } else {
        p2el.textContent = pf.ok ? mSgn(pf.inv) + "원 (" + fp(pf.pct, 2) + ")" : (pf.why === "stale" ? "\u2014 · 기준 지연" : (pf.why === "new" ? "\u2014 · " + (pf.since || "") + "~ 추적" : "\u2014"));
        p2el.className = pf.ok ? cls(pf.inv) : "";
      }
      paintPerf();
    }
    var tabs = $id("chTabs").querySelectorAll("button");
    for (var i = 0; i < tabs.length; i++) {
      var bt = tabs[i];
      if (bt.dataset.mode) bt.classList.toggle("on", S.mode === "asset" && bt.dataset.mode === (S.chartMode || "asset"));
      if (bt.dataset.rng) bt.classList.toggle("on", S.mode === "asset" && bt.dataset.rng === S.rng);
      if (bt.dataset.bars) bt.classList.toggle("on", S.mode === "stock" && bt.dataset.bars === S.bars);
    }
    var bar = $id("barTabs");
    if (bar) bar.hidden = !(S.mode === "stock" && S.sel);
    var ibs = $id("inspBars");
    if (ibs) {
      var ib = ibs.querySelectorAll("button");
      for (var j = 0; j < ib.length; j++) ib[j].classList.toggle("on", S.mode === "stock" && ib[j].dataset.bars === S.bars);
    }
    var ct = $id("chTabs");
    ct.classList.toggle("intra", S.mode === "stock" && S.bars !== "day");
    ct.classList.toggle("stock", S.mode === "stock");
    syncRngTabs();
    var indt = $id("indTabs");
    if (indt) {
      indt.hidden = !(S.mode === "stock" && S.sel && S.bars === "day");
      var ibt = indt.querySelectorAll("button");
      for (var k = 0; k < ibt.length; k++) ibt[k].classList.toggle("on", !!S.ind[ibt[k].dataset.ind]);
    }
    paintChartSwitch();
  }
  function paintSelRows() {
    var rows = $id("rows").querySelectorAll(".row[data-code]");
    for (var i = 0; i < rows.length; i++) rows[i].classList.toggle("on", rows[i].dataset.code === S.sel);
  }
  function selectStock(code) {
    if (!code) return;
    S.sel = code;
    S.mode = "stock";
    paintSelRows();
    S.chartSig = "";
    drawChart(true);
    if (S.bars === "day") loadCandles(code); else loadIntraday(code);
    ensureQuote(code);   // 타점 종목: 5초 폴링을 기다리지 않고 즉시 시세를 채운다
    openInspector(code);
    paintBar();
  }
  /* v45 — 모바일 차트 탭 전환 바: 현재 필터·정렬 순서대로 종목만 바꾸고 인스펙터는 열지 않는다 */
  function chartList() {
    var seen = {}, out = [];
    visibleHold().forEach(function (h) { if (h.code && !seen[h.code]) { seen[h.code] = 1; out.push(h); } });
    return out;
  }
  function paintChartSwitch() {
    var pk = $id("chPickName"), pv = $id("chSwitchPrev"), nx = $id("chSwitchNext"), pb = $id("chPick");
    if (!pk) return;
    var list = chartList(), nm = assetTitle();
    var onStock = S.mode === "stock" && !!S.sel;
    if (onStock) { var sj = selSubject(S.sel); nm = sj ? sj.name : String(S.sel); }
    setTxt(pk, nm);
    if (pb) pb.setAttribute("aria-label", nm + " — 차트 종목 선택");
    if (pv) pv.disabled = !onStock || list.length < 2;
    if (nx) nx.disabled = (!list.length) || (onStock && list.length < 2);
  }
  function chartPick(code) {
    if (code) {
      if (!selSubject(code)) return;
      S.sel = code;
      S.mode = "stock";
    } else {
      S.sel = null;
      S.mode = "asset";
    }
    paintSelRows();
    S.chartSig = "";
    drawChart(true);
    if (S.mode === "stock") { if (S.bars === "day") loadCandles(S.sel); else loadIntraday(S.sel); }
    paintBar();
  }
  function chartStep(dir) {
    var list = chartList(); if (!list.length) return;
    if (S.mode !== "stock" || !S.sel) { if (dir > 0) chartPick(list[0].code); return; }
    var i = -1;
    for (var k = 0; k < list.length; k++) if (list[k].code === S.sel) { i = k; break; }
    var j = i < 0 ? (dir > 0 ? 0 : list.length - 1) : (i + dir + list.length) % list.length;
    chartPick(list[j].code);
  }
  function openChartPicker() {
    var list = chartList(), n = list.length;
    var assetOn = !(S.mode === "stock" && S.sel);
    var html = '<button class="bs-item cpk' + (assetOn ? " on" : "") + '" data-pick=""><span class="bi-chk">' + (assetOn ? "✓" : "") + '</span><span class="bi-l"><span class="bi-t">' + esc(assetTitle()) + '</span><span class="bi-s">' + (S.filter === "all" ? "전체 계좌 합산" : esc(ACCT[S.filter].label) + " 기준") + ' · 오늘 장중</span></span><span class="bi-v">' + mAmt(accTot()) + '원</span></button>';
    if (!n) html += '<div class="bs-note">보유 종목이 없습니다.</div>';
    list.forEach(function (h, i) {
      var on = S.mode === "stock" && S.sel === h.code;
      var g = selGroup(h.code), nm = g ? g.name : String(h.name).replace(/^\*/, "");
      html += '<button class="bs-item cpk' + (on ? " on" : "") + '" data-pick="' + esc(h.code) + '"><span class="bi-chk">' + (on ? "✓" : "") + '</span><span class="bi-l"><span class="bi-t">' + esc(nm) + '</span><span class="bi-s">' + (i + 1) + ' / ' + n + ' · ' + esc(ACCT[h.acct].short) + ' · ' + esc(h.code || "") + '</span></span><span class="bi-v ' + cls(h.pct == null ? h.rt : h.pct) + '">' + (h.pct == null ? fp(h.rt, 2) : fp(h.pct, 2)) + '</span></button>';
    });
    bsheetOpen("picker", "차트 종목 선택", html);
  }
  function loadCandles(code, force) {
    if (!code) return;
    // 60초 TTL — 한 번 받고 영원히 쓰지 않는다(장중 일봉·MA가 최신으로 유지된다)
    if (!force && S.candleCache[code] && Date.now() - (S.candleAt[code] || 0) < 60000) return;
    fetch(W + "/?candles=" + encodeURIComponent(code), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("candles " + r.status); return r.json(); })
      .then(function (j) {
        var c = j && j.candles ? j.candles[code] : null;
        if (!c || !c.day || !c.day.length) throw new Error("no candles");
        S.candleCache[code] = c;
        S.candleAt[code] = Date.now();
        D.lastCandle = code + ":" + c.day.length;
        if (S.mode === "stock" && S.sel === code) drawChart(true);
        if (S.insp && S.sel === code) drawInspChart();
        if (mob()) refreshSparks();
        if (S.wcPeriod !== "today") { try { paintWinners(); } catch (e) {} }
      })
      .catch(function (e) {
        S.candleAt[code] = Date.now();   // 실패해도 60초는 쉰다(5초 틱마다 재요청 금지)
        D.errors.push("candle " + code + ": " + e.message);
      });
  }
  function loadIntraday(code, force) {
    if (!code) return;
    if (!force && Date.now() - (S.intraAt[code] || 0) < 30000) return;
    fetch(W + "/?chart=" + encodeURIComponent(code) + "&bars=1m", { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("chart " + r.status); return r.json(); })
      .then(function (j) {
        S.intra[code] = (j && j.charts ? j.charts[code] : null) || null;
        S.intraAt[code] = Date.now();
        S.intraTried[code] = true;
        if (S.mode === "stock" && S.sel === code) { S.chartSig = ""; drawChart(true); }
      })
      .catch(function () {
        // 분봉이 없어도 화면은 살아 있어야 한다 — 안내 문구만 남기고 콘솔은 건드리지 않는다
        S.intraTried[code] = true;
        S.intraAt[code] = Date.now();
        if (S.mode === "stock" && S.sel === code) { S.chartSig = ""; drawChart(true); }
      });
  }

  function bindChart() {
    var wrap = $id("chartWrap"), svg = $id("chart"), tip = $id("tip");
    function clear() {
      tip.hidden = true;
      tip.className = "tip";
      var old = svg.querySelectorAll(".xh");
      for (var k = 0; k < old.length; k++) old[k].remove();
    }
    /* 차트 기준 좌표를 화면 기준 translate 로 — left/top 을 움직이면 그 자체가 레이아웃 시프트로 잡힌다 */
    function placeTip() {
      var r = svg.getBoundingClientRect();
      var l = parseFloat(tip.style.left || 0), t = parseFloat(tip.style.top || 0);
      tip.style.left = "0px"; tip.style.top = "0px";
      var x = Math.max(4, Math.min(innerWidth - (tip.offsetWidth || 140) - 4, r.left + l));
      var y = Math.max(4, Math.min(innerHeight - (tip.offsetHeight || 72) - 4, r.top + t));
      tip.style.transform = "translate3d(" + Math.round(x) + "px," + Math.round(y) + "px,0)";
    }
    /* 마우스·터치 공통 스크러빙 — 폰에서도 차트를 짚으면 같은 HUD 가 뜬다 */
    function hover(mx, my) {
      var g = S.chartGeo;
      if (!g) return;
      var rect = svg.getBoundingClientRect();
      var x = mx - rect.left, y = my - rect.top;
      var old = svg.querySelectorAll(".xh");
      for (var k = 0; k < old.length; k++) old[k].remove();
      if (g.kind === "asset") {
        var pts = g.pts, best = 0, bd = 1e9;
        pts.forEach(function (p, i) { var d = Math.abs(g.X(p.t) - x); if (d < bd) { bd = d; best = i; } });
        var p = pts[best], px = g.X(p.t), py = g.Y(p.v);
        svg.appendChild(el("line", { x1: px, x2: px, y1: g.pad.t, y2: g.H - g.pad.b, stroke: "#454B56",
          "stroke-width": 1, "class": "xh" }));
        svg.appendChild(el("circle", { cx: px, cy: py, r: 3, fill: "#C3DAFF", "class": "xh" }));
        // v76 — 상세페이지 크로스헤어처럼 시각·날짜 + 자산(입출금 제외) + 순수수익 + 장중/일간 변동
        var dtxt = g.isIntraday
          ? (p.label || (p.ts ? String(p.ts).slice(11, 16) : ""))
          : (p.date ? String(p.date).slice(5).replace("-", "/") : "");
        var dv = n0(p.chg);
        var invMode = S.chartMode === "inv";
        tip.className = "tip atip";
        tip.hidden = false;
        tip.innerHTML = "<b>" + dtxt + "</b>"
          + '<div class="tr"><span>' + (invMode ? "순수수익" : "총자산") + '</span><i>' + mAmt(p.v) + "</i></div>"
          + (invMode ? '' : '<div class="tr"><span>순수수익</span><i class="' + cls(p.inv) + '">' + mSgn(p.inv) + "</i></div>")
          + '<div class="tr"><span>' + (g.isIntraday ? "장중" : "일간") + '</span><i class="' + cls(dv) + '">' + mSgn(dv) + "</i></div>";
        tip.style.left = Math.max(2, Math.min(g.W - 150, px + 12)) + "px";
        tip.style.top = Math.max(2, Math.min(g.H - 62, py - 46)) + "px";
        placeTip();
      } else if (g.kind === "intra") {
        tip.className = "tip";
        var is = g.s;
        var ii = Math.max(0, Math.min(g.n - 1, Math.round((x - g.pad.l) / (g.step || 1))));
        var ix = g.X(ii);
        svg.appendChild(el("line", { x1: ix, x2: ix, y1: g.pad.t, y2: g.H - g.pad.b, stroke: "#454B56",
          "stroke-width": 1, "class": "xh" }));
        var ih = "";
        if (is.kind === "line") {
          var ip = is.pts[ii];
          ih = "<b>" + intraLabel(ip.t) + "</b><div class=\"tr\"><span>가격</span><i class=\""
            + cls(ip.v - is.prev) + "\">" + mAmt(ip.v) + "</i></div>";
        } else {
          var ib = is.bars[ii];
          ih = "<b>" + intraLabel(ib.t) + "</b>"
            + '<div class="tr"><span>시가</span><i>' + mAmt(ib.o) + "</i></div>"
            + '<div class="tr"><span>고가</span><i class="up">' + mAmt(ib.h) + "</i></div>"
            + '<div class="tr"><span>저가</span><i class="dn">' + mAmt(ib.l) + "</i></div>"
            + '<div class="tr"><span>종가</span><i class="' + cls(ib.c - ib.o) + '">' + mAmt(ib.c) + "</i></div>";
        }
        tip.hidden = false;
        tip.innerHTML = ih;
        tip.style.left = Math.max(2, Math.min(g.W - 140, ix + 14)) + "px";
        tip.style.top = Math.max(2, Math.min(g.H - 96, y - 40)) + "px";
        placeTip();
      } else {
        tip.className = "tip";
        var idx = Math.floor((x - g.pad.l) / g.bw);
        // 오른쪽 가격 태그 여백까지는 마지막 봉으로 붙잡아 준다(차트 끝에서 HUD 가 사라지지 않게)
        idx = Math.max(0, Math.min(g.rows.length - 1, idx));
        var r = g.rows[idx], cx = g.X(idx);
        var up = n0(r[4]) >= n0(r[1]);
        svg.appendChild(el("line", { x1: cx, x2: cx, y1: g.pad.t, y2: g.H - g.pad.b, stroke: "#454B56",
          "stroke-width": 1, "class": "xh" }));
        tip.hidden = false;
        tip.innerHTML = "<b>" + String(r[0]).slice(4, 6) + "/" + String(r[0]).slice(6, 8) + "</b>"
          + '<div class="tr"><span>시가</span><i>' + mAmt(r[1]) + "</i></div>"
          + '<div class="tr"><span>고가</span><i class="up">' + mAmt(r[2]) + "</i></div>"
          + '<div class="tr"><span>저가</span><i class="dn">' + mAmt(r[3]) + "</i></div>"
          + '<div class="tr"><span>종가</span><i class="' + (up ? "up" : "dn") + '">' + mAmt(r[4]) + "</i></div>"
          + '<div class="tr"><span>거래량</span><i>' + f0(r[5]) + "</i></div>";
        var rr0 = String(r[0]);
        var rrk = rr0.length === 8 ? rr0.slice(0, 4) + "-" + rr0.slice(4, 6) + "-" + rr0.slice(6, 8) : rr0;
        var mk = g.marks ? (g.marks[rrk] || g.marks[rr0]) : null;
        if (mk) {
          tip.innerHTML += '<div class="tr"><span>체결</span><i>' + (mk.buy ? "매수 " + fqty(mk.buy) + "주" : "") + (mk.buy && mk.sell ? " · " : "") + (mk.sell ? "매도 " + fqty(mk.sell) + "주" : "") + "</i></div>"
            + (mk.pnl ? '<div class="tr"><span>실현</span><i class="' + cls(mk.pnl) + '">' + mSgn(mk.pnl) + "</i></div>" : "");
        }
        tip.style.left = Math.max(2, Math.min(g.W - 140, cx + 14)) + "px";
        tip.style.top = Math.max(2, Math.min(g.H - 96, y - 40)) + "px";
        placeTip();
      }
    }
    wrap.addEventListener("mousemove", function (e) { hover(e.clientX, e.clientY); });
    var touchAt = 0;   // 터치로 띄운 HUD 를 브라우저가 합성한 mouseleave 가 바로 지우지 않게
    wrap.addEventListener("mouseleave", function () { if (Date.now() - touchAt > 2500) clear(); });
    wrap.addEventListener("touchstart", function (e) {
      if (e.touches && e.touches.length > 1) return;
      touchAt = Date.now();
      var t = e.touches && e.touches[0]; if (t) hover(t.clientX, t.clientY);
    }, { passive: true });
    wrap.addEventListener("touchmove", function (e) {
      if (e.touches && e.touches.length > 1) return;
      touchAt = Date.now();
      var t = e.touches && e.touches[0]; if (t) hover(t.clientX, t.clientY);
    }, { passive: true });
    wrap.addEventListener("touchend", function () { setTimeout(function () { if (Date.now() - touchAt > 2400) clear(); }, 2600); }, { passive: true });
  }

  /* ── 젠포트 타점 레이더 ─────────────────────────────── */
  function paintGp() {
    var g = (S.GP || {}).genport || {}, isa = (S.GP || {}).genport_isa || {};
    var buys = [], sells = [];
    (g.buy_targets || []).forEach(function (t) { buys.push({ t: t, acct: "키움" }); });
    (isa.buy_targets || []).forEach(function (t) { buys.push({ t: t, acct: "ISA" }); });
    (g.sell_targets || []).forEach(function (t) { sells.push({ t: t, acct: "키움" }); });
    (isa.sell_targets || []).forEach(function (t) { sells.push({ t: t, acct: "ISA" }); });
    setTxt($id("gpMeta"), g.target_date ? "· " + String(g.target_date).replace(/-/g, ".").slice(5) : "· 동기화 전");
    var gsum = $id("gpSum");
    if (gsum) gsum.innerHTML = "매수 <b class=\"up\">" + buys.length + "</b> · 매도 <b class=\"dn\">" + sells.length + "</b>"
      + (g.target_date ? " · " + String(g.target_date).replace(/-/g, ".").slice(5) + " 발표" : "");
    var box = $id("gpList");
    function codeOf(t) { return String(t["종목코드"] || t.code || "").replace(/^A(?=\d)/, ""); }
    var sig = buys.map(function (x) { return "B" + codeOf(x.t) + ":" + (x.t["매수가격(원)"] || x.t["매수목표가(원)"] || x.t["기준가(원)"] || "") + ":" + (x.t["목표가(원)"] || ""); }).join("|")
      + "##" + sells.map(function (x) { return "S" + codeOf(x.t) + ":" + (x.t["수량(주)"] || x.t["수량"] || "") + ":" + (x.t["사유"] || ""); }).join("|");
    if (S.gpSig !== sig || !box.querySelector(".rp,.rps,.gps")) {
      S.gpSig = sig;
      var html = '<div class="gps">매수 타점 <span>' + buys.length + "</span></div>";
      if (!buys.length) html += '<div class="gps gps-empty">' + (sells.length ? "오늘 매수 타점 없음 · 매도 " + sells.length + "건은 아래" : "오늘 매수·매도 타점 없음") + "</div>";
      buys.forEach(function (x, i) {
        var t = x.t, code = codeOf(t);
        var base0 = n0(String(t["매수가격(원)"] || t["매수목표가(원)"] || t["기준가(원)"] || "0").replace(/,/g, ""));
        var goal0 = n0(String(t["목표가(원)"] || "0").replace(/,/g, ""));
        html += '<div class="rp" data-i="' + i + '" data-kind="buy" data-code="' + esc(code) + '">'
          + '<div class="t"><span>' + esc(String(t["종목명"] || "")) + "</span><s>" + esc(code) + '</s><u>—</u><b>—</b></div>'
          + '<div class="trk"><div class="rail"></div><div class="fill"></div><div class="cur"></div><div class="base"></div><div class="goal"></div></div>'
          + '<div class="meta"><span>기준 <b>' + mAmt(base0) + "</b> · 목표 <b>" + mAmt(goal0) + "</b></span><span>—</span></div></div>";
      });
      html += '<div class="gps">매도 타점 <span>' + sells.length + "</span></div>";
      if (!sells.length) html += '<div class="gps gps-empty">오늘 매도 신호 없음</div>';
      sells.forEach(function (x) {
        var t = x.t, code = codeOf(t);
        html += '<div class="rps" data-kind="sell" data-code="' + esc(code) + '">'
          + '<span class="sn">' + esc(String(t["종목명"] || "")) + "<s>" + esc(code) + '</s><span class="swhy">' + esc(String(t["사유"] || "조건만족")) + "</span></span>"
          + '<span class="sq">' + f0(String(t["수량(주)"] || t["수량"] || "0").replace(/,/g, "")) + '주</span><b class="sx">—</b>'
          + '<span class="sr"><span>매도가 <b>' + esc(sMask(String(t["매도가격(원)"] || "시장가"))) + '</b></span><span>현재가 <b class="snow">—</b> · <b class="srt">—</b></span></span></div>';
      });
      box.innerHTML = html;
    }
    var rows = box.querySelectorAll(".rp");
    for (var i = 0; i < rows.length && i < buys.length; i++) {
      var row = rows[i], t = buys[i].t, code = codeOf(t);
      var base = n0(String(t["매수가격(원)"] || t["매수목표가(원)"] || t["기준가(원)"] || "0").replace(/,/g, ""));
      var goal = n0(String(t["목표가(원)"] || "0").replace(/,/g, ""));
      var q = S.quotes[code] || {}, qpx = n0(q.price), hasQ = qpx > 0;
      var px = hasQ ? qpx : base, pct = hasQ && q.pct != null ? n0(q.pct) : null;
      var lo = Math.min(base, px) * 0.998, hi = Math.max(goal || base * 1.07, px) * 1.002;
      var at = function (v) { return Math.max(0, Math.min(100, (v - lo) / ((hi - lo) || 1) * 100)); };
      var pPx = at(px), pBase = at(base), pGoal = at(goal || base * 1.07);
      var u = row.querySelector(".t u");
      if (u) { setTxt(u, hasQ ? mAmt(qpx) : "\u2014"); u.title = "현재가"; }
      var pc = row.querySelector(".t b");
      if (pc) { setTxt(pc, pct == null ? "\u2014" : fp(pct, 2)); pc.className = pct == null ? "" : cls(pct); }
      var tw = row.querySelector(".trk").clientWidth || 280;
      var px2 = function (p) { return (p / 100 * tw).toFixed(1) + "px"; };
      var fill = row.querySelector(".fill");
      fill.style.transform = "translateX(" + px2(Math.min(pBase, pPx)) + ")";
      fill.style.width = Math.abs(pPx - pBase).toFixed(1) + "%";
      row.querySelector(".cur").style.transform = "translateX(" + px2(pPx) + ")";
      row.querySelector(".base").style.transform = "translateX(" + px2(pBase) + ")";
      row.querySelector(".goal").style.transform = "translateX(" + px2(pGoal) + ")";
      setTxt(row.querySelectorAll(".meta span")[1], hasQ ? "목표까지 " + fp(((goal || base * 1.07) / qpx - 1) * 100, 1) : "목표까지 \u2014");
    }
    var srows = box.querySelectorAll(".rps");
    for (var j = 0; j < srows.length && j < sells.length; j++) {
      var sr = srows[j], code2 = codeOf(sells[j].t);
      var hh = null; S.hold.forEach(function (x) { if (x.code === code2 && !hh) hh = x; });
      var q2 = S.quotes[code2] || {}, qpx2 = n0(q2.price), px3 = qpx2 || (hh ? n0(hh.px) : 0);
      var pct2 = hh ? hh.rt : (qpx2 > 0 && q2.pct != null ? n0(q2.pct) : null);
      var snow = sr.querySelector(".snow"), srt = sr.querySelector(".srt"), sx = sr.querySelector(".sx");
      if (snow) setTxt(snow, px3 > 0 ? mAmt(px3) : "—");
      if (srt) { setTxt(srt, pct2 == null ? "—" : fp(pct2, 2)); srt.className = "srt" + (pct2 == null ? "" : " " + cls(pct2)); }
      if (sx) setTxt(sx, pct2 == null ? "—" : fp(pct2, 0));
    }
  }
  function loadOkx() {
    fetch("https://www.okx.com/api/v5/market/candles?instId=BTC-USDT&bar=1Dutc&limit=40", { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("okx " + r.status); return r.json(); })
      .then(function (j) {
        var rows = (j.data || []).filter(function (x) { return Array.isArray(x) && String(x[8]) === "1"; });
        if (rows.length < 15) throw new Error("okx rows " + rows.length);
        var closes = rows.map(function (x) { return n0(x[4]); });
        var ma = function (n) { return closes.slice(0, n).reduce(function (a, c) { return a + c; }, 0) / n; };
        var hi = function (n) { return Math.max.apply(null, rows.slice(0, n).map(function (x) { return n0(x[2]); })); };
        var lo = function (n) { return Math.min.apply(null, rows.slice(0, n).map(function (x) { return n0(x[3]); })); };
        S.okx.bars = {
          ma15: ma(15), ma28: ma(28), ma38: ma(38),
          hi15: hi(15), hi28: hi(28), hi38: hi(38),
          lo38: lo(38),
          asOf: new Date(n0(rows[0][0])).toISOString().slice(5, 10),
          rows: rows.slice(0, 40).reverse()
        };
        D.okxBars = rows.length;
        paintCoin(); drawBtcMini(); gpfTick();
      })
      .catch(function (e) { D.errors.push("okx candles: " + e.message); });
    pollBtc();
    setInterval(pollBtc, 15000);   // B9 — 4초→15초(21초에 DOM 변이 1,045건 유발하던 폴링)
  }
  function pollBtc() {
    if (document.hidden) return;
    fetch("https://www.okx.com/api/v5/market/ticker?instId=BTC-USDT", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var d = (j.data || [])[0];
        if (!d) return;
        S.okx.px = n0(d.last);
        S.okx.open24 = n0(d.open24h);
        S.okx.lo24 = n0(d.low24h);
        S.okx.hi24 = n0(d.high24h);
        paintCoin(); btcLive(); gpfTick();
        tapeBtc();
      })
      .catch(function () {});
  }
  function tapeBtc() {
    if (!S.okx.px) return;
    setTape("btc", "btc", "$" + mAmt(S.okx.px),
      S.okx.open24 ? (S.okx.px / S.okx.open24 - 1) * 100 : 0,
      [S.okx.lo24, S.okx.hi24, S.okx.px]);
  }
  function paintCoin() {
    var b = S.okx.bars, px = S.okx.px;
    setTxt($id("cnPx"), px ? "$" + mAmt(px) : "—");
    var pct = S.okx.open24 && px ? (px / S.okx.open24 - 1) * 100 : 0;
    var pe = $id("cnPct");
    pe.textContent = fp(pct, 2);
    pe.className = cls(pct);
    setTxt($id("cnAsOf"), b ? "일봉 " + b.asOf + " 확정" : "일봉 계산 중");
    if (!b || !px) return;
    var lo = b.lo38 || 0, span = (b.hi38 - lo) || 1, html = "";
    [["15봉", b.ma15], ["28봉", b.ma28], ["38봉", b.ma38]].forEach(function (pair) {
      var v = pair[1];
      var pos = Math.max(0, Math.min(100, (px - lo) / span * 100));
      var mpos = Math.max(0, Math.min(100, (v - lo) / span * 100));
      var dist = (px / v - 1) * 100;
      html += '<div class="r"><span>' + pair[0] + " <s>$" + mAmt(v) + "</s></span>"        + '<div class="m"><u style="width:' + pos.toFixed(1) + '%"></u><s style="left:' + mpos.toFixed(1) + '%"></s>'
        + '<em style="left:' + pos.toFixed(1) + '%"></em></div>'
        + '<b class="' + cls(dist) + '">' + fp(dist, 1) + "</b></div>";
    });
    $id("cnRows").innerHTML = html;
    var above = [b.ma15, b.ma28, b.ma38].filter(function (v) { return px >= v; }).length;
    // v34 — 판정은 제목 옆 배지 하나로, 발문은 38봉 저·고만(같은 '관망 n/3'을 두 번 쓰지 않게).
    var st = $id("cnState");
    if (st) {
      setTxt(st, above === 3 ? "매수 허용" : "관망 " + above + "/3");
      st.style.color = above === 3 ? "var(--up)" : "";
    }
    setTxt($id("cnNote"), "38봉 저 $" + mAmt(lo) + " / 고 $" + mAmt(b.hi38) + " · 3선 위 = 매수 허용");
  }
  function drawBtcMini() {
    var svg = $id("btcMini"), b = S.okx.bars;
    if (!svg || !b || !b.rows || !b.rows.length) return;
    var W0 = svg.clientWidth || 288, H0 = svg.clientHeight || 120;
    if (W0 < 40 || H0 < 30) return;
    svg.innerHTML = "";
    svg.setAttribute("viewBox", "0 0 " + W0 + " " + H0);
    var rows = b.rows, pad = { t: 8, b: 14, l: 2, r: 34 };
    S.btcGeo = null;
    var hi = 0, lo = 1e12;
    rows.forEach(function (r) { hi = Math.max(hi, n0(r[2])); lo = Math.min(lo, n0(r[3])); });
    [b.ma15, b.ma28, b.ma38].forEach(function (v) { hi = Math.max(hi, v); lo = Math.min(lo, v); });
    var span = (hi - lo) || 1;
    hi += span * .04; lo -= span * .04;
    var pw = W0 - pad.l - pad.r, bw = pw / rows.length;
    var X = function (i) { return pad.l + bw * (i + .5); };
    var Y = function (v) { return pad.t + (1 - (v - lo) / (hi - lo)) * (H0 - pad.t - pad.b); };
    for (var g = 0; g <= 2; g++) {
      var yy = pad.t + (H0 - pad.t - pad.b) * g / 2;
      svg.appendChild(el("line", { x1: pad.l, x2: W0 - pad.r, y1: yy, y2: yy, stroke: "#23232B", "stroke-width": 1 }));
      var tx = el("text", { x: W0 - pad.r + 4, y: yy + 4, fill: "#7E8590", "font-size": 11 });
      tx.textContent = S.pv ? "\u2022\u2022\u2022" : ((hi - (hi - lo) * g / 2) / 1000).toFixed(1) + "k";
      svg.appendChild(tx);
    }
    var geo = { ok: false, Y: Y, pad: pad, H: H0 };
    rows.forEach(function (r, i) {
      var o = n0(r[1]), h = n0(r[2]), l = n0(r[3]), c = n0(r[4]);
      var col = c >= o ? "#F04452" : "#3182F6", w = Math.max(1, Math.min(bw * .6, 6));
      var ln = svg.appendChild(el("line", { x1: X(i), x2: X(i), y1: Y(h), y2: Y(l), stroke: col, "stroke-width": .9, opacity: .8 }));
      var rc = svg.appendChild(el("rect", { x: X(i) - w / 2, y: Y(Math.max(o, c)), width: w,
        height: Math.max(.8, Y(Math.min(o, c)) - Y(Math.max(o, c))), fill: col, opacity: .95 }));
      if (i === rows.length - 1) {
        geo.lastLine = ln; geo.lastRect = rc; geo.lastO = o; geo.w = w; geo.x = X(i);
      }
    });
    [[b.ma15, "#6C7889", "15"], [b.ma28, "#8A95A4", "28"], [b.ma38, "#E8B34B", "38"]].forEach(function (p) {
      svg.appendChild(el("line", { x1: pad.l, x2: W0 - pad.r, y1: Y(p[0]), y2: Y(p[0]), stroke: p[1],
        "stroke-width": .9, "stroke-dasharray": p[2] === "38" ? "5 2" : "4 3", opacity: .9 }));
    });
    var lastC = n0(rows[rows.length - 1][4]);
    geo.dot = svg.appendChild(el("circle", { cx: X(rows.length - 1), cy: Y(n0(S.okx.px) || lastC), r: 2,
      fill: "#4DD0E1", "class": "pulse-ring" }));
    geo.dot2 = svg.appendChild(el("circle", { cx: X(rows.length - 1), cy: Y(n0(S.okx.px) || lastC), r: 1.7, fill: "#E6FAFD" }));
    geo.ok = !!(geo.lastLine && geo.lastRect && geo.dot);
    S.btcGeo = geo;
  }
  /* B9 — 15초 틱에서 40봉을 통째로 다시 그리지 않고 마지막 봉·현재가 점만 바꾸다 */
  function btcLive() {
    var b = S.okx.bars, g = S.btcGeo, px = n0(S.okx.px);
    if (!b || !b.rows || !b.rows.length || !g || !g.ok || !(px > 0)) { drawBtcMini(); return; }
    var last = b.rows[b.rows.length - 1].slice();
    var o = n0(last[1]);
    last[2] = Math.max(n0(last[2]), px);
    last[3] = Math.min(n0(last[3]) || px, px);
    last[4] = px;
    b.rows[b.rows.length - 1] = last;
    var up = px >= o, col = up ? "#F04452" : "#3182F6";
    var y1 = g.Y(Math.max(o, px)), y2 = g.Y(Math.min(o, px));
    g.lastLine.setAttribute("y1", g.Y(n0(last[2])));
    g.lastLine.setAttribute("y2", g.Y(n0(last[3])));
    g.lastLine.setAttribute("stroke", col);
    g.lastRect.setAttribute("y", y1.toFixed(1));
    g.lastRect.setAttribute("height", Math.max(.8, y2 - y1).toFixed(1));
    g.lastRect.setAttribute("fill", col);
    var cy = Math.max(g.pad.t, Math.min(g.H - g.pad.b, g.Y(px)));
    g.dot.setAttribute("cy", cy);
    g.dot2.setAttribute("cy", cy);
  }

  /* ── SEO + 방글이 ───────────────────────────────────── */
  function paintSeo() {
    if (!S.SEO) return;
    var s = S.SEO || {}, p = s.portals || {};
    var g = p.google || {}, nv = p.naver || {}, ga = s.ga4 || {};
    var posts = n0(s.total_posts);
    var idxRate = g.index_rate != null ? n0(g.index_rate) : (posts ? n0(g.indexed) / posts * 100 : 0);
    setTxt($id("seoAsOf"), "staynplan.com · " + String(s.updated_at || "").slice(5, 16) + " 기준");
    var eng = String(ga.avg_engagement_time || "");
    var kpis = [
      { k: "구글 클릭 · 3개월", v: f0(g.clicks), s: "노출 " + f0(g.impressions) + " · CTR " + n0(g.ctr).toFixed(1) + "%" },
      { k: "구글 색인율 · GSC 전체 페이지", v: idxRate.toFixed(1) + "<s>%</s>", s: "색인 " + f0(g.indexed) + " · 미생성 " + f0(g.not_indexed) + " · 전체 " + f0(n0(g.indexed) + n0(g.not_indexed)), bar: idxRate },
      { k: "네이버 노출", v: f0(nv.impressions), s: "30일 · 클릭 " + f0(nv.clicks) + " · CTR " + n0(nv.ctr).toFixed(1) + "%" },
      { k: "GA4 사용자 · 7일", v: f0(ga.active_users_kr), s: "세션 " + f0(ga.total_sessions) + (eng && eng !== "—" && eng !== "-" ? " · 체류 " + eng : "") }
    ];
    $id("seoKpis").innerHTML = kpis.map(function (k, i) {
      return '<div class="kpi" data-kpi="' + i + '" role="button" tabindex="0"><div class="k">' + k.k + '</div><div class="v num">' + k.v + "</div>"
        + (k.bar != null ? '<div class="idbar"><i style="width:' + Math.min(100, k.bar).toFixed(1) + '%"></i></div>' : "")
        + '<div class="s">' + esc(k.s) + "</div></div>";
    }).join("");
  }
  /* v46 — 작업일지 카테고리: 뮤즈 AI 가 올린 note 는 notes.json 에 category:"stock" 으로
     들어와 피드·시트에서 전부 '주식'으로 보였다. id/title 로 SEO 작업임을 되찾아 표시만 바꾼다. */
  var NCAT = { stock: "주식", crypto: "코인", seo: "SEO", lottery: "복권", system: "시스템", briefing: "브리핑", morning: "아침" };
  function noteCat(n) {
    var id = String((n || {}).id || ""), ti = String((n || {}).title || "");
    if (id.indexOf("_muse") >= 0 || ti.indexOf("[뮤즈 AI]") >= 0) return "seo";
    return String((n || {}).category || "");
  }
  function paintFeed() {
    if (!S.NOTES) return;
    var all = ((S.NOTES || {}).notes || []);
    var notes = all.slice(0, 12);
    setTxt($id("feedAsOf"), String((S.NOTES || {}).updated_at || "").slice(5, 16) + " · " + all.length + "건");
    var cat = NCAT;
    $id("feedList").innerHTML = notes.map(function (n, idx) {
      var t = String(n.created_at || "");
      var hhmm = t.length >= 16 ? t.slice(11, 16) : (t.length >= 10 ? t.slice(5, 10) : "");
      if (!hhmm) { var mm = String(n.id || "").match(/_(\d{2})(\d{2})(?:_|$)/); if (mm) hhmm = mm[1] + ":" + mm[2]; }
      if (!hhmm) hhmm = "—";
      var title = maskMoney(String(n.title || "").replace(/^\s*\[[^\]]*\]\s*/, ""));
      return '<div class="fitem" data-idx="' + idx + '" role="button" tabindex="0"><time>' + esc(hhmm) + '</time><span class="cat">' + esc(cat[noteCat(n)] || noteCat(n) || "")
        + '</span><span class="tx" title="' + esc(title) + '">' + esc(title) + "</span></div>";
    }).join("");
    if (S.feedTimer) clearInterval(S.feedTimer);
    var idx = 0, box = $id("feedList");
    // PC: 마우스를 올리거나 포커스하면 회전을 멈춰 항목을 누르기 쉽게 한다
    // v84 — 피드가 저절로 올라가는 중에 누르면 다른 항목이 열리던 문제:
    //   누르는 순간(pointerdown/touchstart) 바로 회전을 멈추고, 그때 짚은 항목을 기억해 그 항목을 연다.
    var fl = box.parentNode;
    if (fl && !fl._feedHover) {
      fl._feedHover = true;
      var pauseFeed = function () { S.feedHold = true; fl.classList.add("paused"); };
      var resumeFeed = function (ms) {
        clearTimeout(fl._feedResumeT);
        fl._feedResumeT = setTimeout(function () { S.feedHold = false; fl.classList.remove("paused"); }, ms || 0);
      };
      fl.addEventListener("mouseenter", pauseFeed);
      fl.addEventListener("mouseleave", function () { resumeFeed(0); });
      fl.addEventListener("focusin", pauseFeed);
      fl.addEventListener("focusout", function () { resumeFeed(0); });
      fl.addEventListener("pointerdown", function (e) {
        var f = e.target && e.target.closest ? e.target.closest(".fitem") : null;
        S.feedPressed = f ? f.dataset.idx : null;
        pauseFeed();
      });
      fl.addEventListener("touchstart", function (e) {
        var f = e.target && e.target.closest ? e.target.closest(".fitem") : null;
        S.feedPressed = f ? f.dataset.idx : null;
        pauseFeed();
      }, { passive: true });
      fl.addEventListener("pointerup", function () { resumeFeed(2600); });
      fl.addEventListener("pointercancel", function () { S.feedPressed = null; resumeFeed(600); });
      fl.addEventListener("touchend", function () { resumeFeed(2600); }, { passive: true });
      fl.addEventListener("touchcancel", function () { S.feedPressed = null; resumeFeed(600); }, { passive: true });
    }
    S.feedTimer = setInterval(function () {
      if (document.hidden || S.feedHold || !box.children.length) return;
      idx = (idx + 1) % Math.max(1, box.children.length - 2);
      box.style.transform = "translate3d(0," + (-idx * 26) + "px,0)";
    }, 4600);
    paintHome(true);
  }
  function ballCls(n) { n = n0(n); return n <= 10 ? "by" : n <= 20 ? "bb" : n <= 30 ? "br" : n <= 40 ? "bg" : "bx"; }
  function paintLot() {
    if (!S.LOT) return;
    var L = S.LOT || {};
    var draw = ((L.lotto || {}).draws || [])[0] || {};
    var rec = (L.recommended || {}).lotto || [], pens = (L.recommended || {}).pension || [];
    var nextR = rec.length ? rec[0].round : "";
    var pR = pens.length ? pens[0].round : "";
    var balls = (draw.nums || []).map(function (n) { return '<span class="ball ' + ballCls(n) + '">' + p2(n) + "</span>"; }).join("");
    var el0 = $id("lot");
    el0.innerHTML =
      '<span class="hideM"><b>모의투자</b> 주 ' + mAmt(10000) + '원</span><span class="sep hideM"></span>'
      + "<span><b>로또</b> " + f0(nextR) + '회</span><span class="cd" data-cd="lot">—</span>'
      + '<span class="sep"></span>'
      + "<span><b>연금</b> " + f0(pR) + '회</span><span class="cd" data-cd="pen">—</span>'
      + '<span class="sep hideM"></span>'
      + '<span class="hideM"><b>' + f0(draw.round) + "회</b></span>"
      + '<span class="balls">' + balls + '<span class="bonus">보너스 <span class="ball bx">' + p2(draw.bonus) + "</span></span></span>"
      + '<span class="sep hideM"></span>'
      + '<span class="hideM">1등 ' + (draw.first_cnt ? f0(draw.first_cnt) + "명 · " + (S.pv ? "•••" : (n0(draw.first_amt) / 1e8).toFixed(1)) + "억" : "—") + "</span>";
    paintCd();
    paintHome(true);
  }
  function nextSlot(dow, hh, mm) {
    var now = kst();
    var t = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh, mm, 0, 0);
    var add = (dow - t.getDay() + 7) % 7;
    if (add === 0 && now.getTime() >= t.getTime()) add = 7;
    t.setDate(t.getDate() + add);
    return t.getTime();
  }
  function paintCd() {
    var now = kst().getTime(), els = document.querySelectorAll(".cd");
    for (var i = 0; i < els.length; i++) {
      var pen = els[i].getAttribute("data-cd") === "pen";
      var ms = Math.max(0, nextSlot(pen ? 4 : 6, pen ? 19 : 20, pen ? 5 : 45) - now);
      var narrow = window.innerWidth <= 900;
      els[i].textContent = "D-" + Math.floor(ms / 86400000) + " "
        + p2(Math.floor(ms % 86400000 / 3600000)) + ":" + p2(Math.floor(ms % 3600000 / 60000))
        + (narrow ? "" : ":" + p2(Math.floor(ms % 60000 / 1000)));
    }
  }
  setInterval(paintCd, 1000);

  /* ── 🔮 내일(다음 거래일) 매매 예상 ──────────────────
     index.html과 같은 판정식: 1번 = 코스닥 3·5·10일선 게이트(A/B/C)·코스피 -5% 급락(S) 매수,
     매도 = MT합≤1·손실 -1%&보유>4일·최대보유 3일·목표 +7%·월말. 3번 = 추천종목/만기만.
     코인 = BTC 15·28·38봉 이평 위 여부. 지수 일봉은 genport_forecast.json + 현재 지수(5초)로 덮어쓴다. */
  var GPF_HOL = ["2026-12-25", "2026-12-31", "2027-01-01"];
  var GPF = { seed: null, busy: false, triedAt: 0, store: null, key: "gpf.hist.v1" };

  function gpfKstNow() {
    var p = {};
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit",
        day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false })
        .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      return { ymd: p.year + "-" + p.month + "-" + p.day, mins: (Number(p.hour) % 24) * 60 + (Number(p.minute) || 0) };
    } catch (e) {
      var d = new Date(Date.now() + 9 * 3600000);
      return { ymd: d.toISOString().slice(0, 10), mins: d.getUTCHours() * 60 + d.getUTCMinutes() };
    }
  }
  function gpfDay(ymd) { return new Date(ymd + "T00:00:00Z"); }
  function gpfShift(ymd, n) { var d = gpfDay(ymd); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function gpfIsTd(ymd, hol) { var w = gpfDay(ymd).getUTCDay(); return w > 0 && w < 6 && (hol || []).indexOf(ymd) < 0; }
  function gpfNextTd(ymd, hol, n) {
    var d = ymd, left = n || 1;
    for (var i = 0; i < 45 && left > 0; i++) { d = gpfShift(d, 1); if (gpfIsTd(d, hol)) left--; }
    return d;
  }
  function gpfTdGap(from, to, hol) {
    var n = 0, d = from;
    for (var i = 0; i < 90; i++) { d = gpfShift(d, 1); if (d >= to) break; if (gpfIsTd(d, hol)) n++; }
    return n;
  }
  function gpfMonthEnd(ymd, hol) {
    var d0 = gpfDay(ymd);
    var d = new Date(Date.UTC(d0.getUTCFullYear(), d0.getUTCMonth() + 1, 0)).toISOString().slice(0, 10);
    for (var i = 0; i < 10 && !gpfIsTd(d, hol); i++) d = gpfShift(d, -1);
    return d;
  }
  function gpfSmaLast(bars, n) {
    if (!bars || bars.length < n) return null;
    var s = 0;
    for (var i = bars.length - n; i < bars.length; i++) s += bars[i].c;
    return s / n;
  }
  function gpfP1(v) { return (Number(v) > 0 ? "+" : "") + Number(v).toFixed(1); }
  function gpfMd(ymd) { return String(ymd || "").slice(5).replace("-", "/"); }
  function gpfHistStore() {
    if (!GPF.store) {
      try { var _gs = JSON.parse(localStorage.getItem(GPF.key) || "{}"); GPF.store = (_gs && typeof _gs === "object" && !Array.isArray(_gs)) ? _gs : {}; } catch (e) { GPF.store = {}; }
    }
    return GPF.store;
  }
  function gpfHistKeep(key, rows) {
    var st = gpfHistStore();
    st[key] = st[key] || {};
    var dirty = false;
    rows.forEach(function (r) { if (st[key][r.d] !== r.c) { st[key][r.d] = r.c; dirty = true; } });
    if (dirty) { try { localStorage.setItem(GPF.key, JSON.stringify(st)); } catch (e) {} }
  }
  function gpfBars(key, now) {
    var hol = (GPF.seed && Array.isArray(GPF.seed.holidays) && GPF.seed.holidays.length) ? GPF.seed.holidays.slice() : GPF_HOL;
    var seedRows = (GPF.seed && Array.isArray(GPF.seed[key])) ? GPF.seed[key] : [];
    var map = {};
    seedRows.forEach(function (r) { var d = String((r && r[0]) || ""), c = Number(r && r[1]); if (d && c > 0) map[d] = c; });
    var keep = gpfHistStore()[key] || {};
    Object.keys(keep).forEach(function (d) { var c = Number(keep[d]); if (c > 0) map[d] = c; });
    var bars = Object.keys(map).sort().map(function (d) { return { d: d, c: map[d] }; });
    if (!bars.length) return { bars: bars, hol: hol, live: false, stale: false };
    var seedLast = seedRows.length ? String(seedRows[seedRows.length - 1][0]) : "";
    var q = (S.idx || {})[key === "kospi" ? "KOSPI" : "KOSDAQ"] || {};
    var px = Number(q.price), prev = px - Number(q.diff);
    var stt = String(q.marketStatus || "").toUpperCase();
    var liveOk = gpfIsTd(now.ymd, hol) && px > 0 && now.mins >= 540 && (now.mins >= 930 || stt === "OPEN");
    var last = bars[bars.length - 1].d;
    var stale = false, live = false, final = false;
    if (liveOk) {
      if (last === now.ymd) {
        bars[bars.length - 1].c = +px.toFixed(2);
        live = now.mins < 930; final = now.mins >= 930;
      } else if (now.ymd > last) {
        var gap = gpfTdGap(last, now.ymd, hol);
        if (gap > 1) stale = true;
        else {
          if (gap === 1 && prev > 0) bars.push({ d: gpfNextTd(last, hol, 1), c: +prev.toFixed(2) });
          bars.push({ d: now.ymd, c: +px.toFixed(2) });
          live = now.mins < 930; final = now.mins >= 930;
        }
      }
    }
    gpfHistKeep(key, bars.filter(function (b) { return b.d > seedLast && (b.d !== now.ymd || now.mins >= 930); }));
    return { bars: bars, hol: hol, live: live, final: final, stale: stale };
  }

  // 젠포트 표는 [머리글, ...행] 2차원 배열과 객체 배열 둘 다 온다.
  function gpRows(port, key) {
    var raw = port && Array.isArray(port[key]) ? port[key] : [];
    if (!raw.length) return [];
    var isObj = raw.every(function (r) { return r && typeof r === "object" && !Array.isArray(r); });
    var idx = isObj ? [] : (raw[0] || []).map(function (h) { return String(h).replace(/\s+/g, ""); });
    function pick(row, cols) {
      if (isObj) {
        var keys = Object.keys(row);
        for (var c = 0; c < cols.length; c++) {
          var k = keys.find(function (x) { return x === cols[c]; }) || keys.find(function (x) { return x.indexOf(cols[c]) >= 0; });
          if (k && row[k] !== "" && row[k] != null) return row[k];
        }
        return "";
      }
      for (var i = 0; i < cols.length; i++) {
        for (var j = 0; j < idx.length; j++) {
          if (idx[j].indexOf(cols[i]) >= 0 && row[j] !== "" && row[j] != null) return row[j];
        }
      }
      return "";
    }
    var COL = {
      name: ["코인명", "종목명", "name"], code: ["종목코드", "code"], qty: ["수량", "qty"],
      avg: ["매수가격", "매수가", "avg"], target: ["목표가", "target"], weight: ["비중", "weight"],
      buyDate: ["매수일", "buy_date"], rate: ["수익률", "rate"], maxHold: ["최대보유일", "max_hold"],
      reason: ["사유", "reason"], sellPrice: ["매도가격", "매도가", "sell_price"]
    };
    var body = isObj ? raw : raw.slice(1);
    return body.map(function (row) {
      var o = {};
      Object.keys(COL).forEach(function (k) { o[k] = pick(row, COL[k]); });
      var name = String(o.name || "").trim();
      if (!name || name === "종목명") return null;
      var num = function (v) { var n = Number(String(v == null ? "" : v).replace(/[,\s원주%]/g, "")); return isFinite(n) ? n : null; };
      return {
        name: name,
        code: String(o.code || "").replace(/^A(?=\d)/, ""),
        qty: num(o.qty), avg: num(o.avg), target: num(o.target), weight: num(o.weight),
        buyDate: String(o.buyDate || "").replace(/\./g, "-"),
        rate: num(o.rate), maxHold: String(o.maxHold || "").replace(/\./g, "-"),
        reason: String(o.reason || "").trim(), sellPrice: o.sellPrice
      };
    }).filter(Boolean);
  }

  function gpfJudge() {
    if (!S.payload) return null;
    var now = gpfKstNow();
    var qs = gpfBars("kosdaq", now), ps = gpfBars("kospi", now);
    var bq = qs.bars, bp = ps.bars;
    if (bq.length < 12 || bp.length < 12) return null;
    var c = bq[bq.length - 1].c;
    var kc = bp[bp.length - 1].c, kc1 = bp[bp.length - 2].c;
    var qMa2 = gpfSmaLast(bq, 2), qMa3 = gpfSmaLast(bq, 3), qMa5 = gpfSmaLast(bq, 5), qMa10 = gpfSmaLast(bq, 10);
    var pMa3 = gpfSmaLast(bp, 3), pMa5 = gpfSmaLast(bp, 5), pMa10 = gpfSmaLast(bp, 10);
    if (qMa3 == null || qMa5 == null || qMa10 == null || pMa10 == null) return null;
    var A = c - qMa5 > 0.2, B = c - qMa10 > 0.2, C = c - qMa3 > 0.3;
    var kPct = kc1 > 0 ? (kc / kc1 - 1) * 100 : 0;
    var SS = kPct <= -5;
    var pAnd = (kc - pMa3 > 0.3) && (kc - pMa5 > 0.2) && (kc - pMa10 > 0.2);
    var qAnd = A && B && C;
    var mt = (pAnd ? 1 : 0) + (qAnd ? 1 : 0);
    var sig = bq[bq.length - 1].d;
    var next = gpfNextTd(sig, qs.hol, 1);
    var monthEnd = gpfMonthEnd(next, qs.hol) === next;

    var port = S.GP && S.GP.genport ? S.GP.genport : null;
    var tgt = (port && port.target_date) ? String(port.target_date).replace(/\./g, "-") : "";
    var bdMap = {};
    (port ? gpRows(port, "holdings") : []).forEach(function (r) { if (r.buyDate) bdMap[r.name] = r.buyDate; });
    (port ? gpRows(port, "buy_targets") : []).forEach(function (r) { if (tgt && !bdMap[r.name]) bdMap[r.name] = tgt; });
    var sess = {};
    bq.forEach(function (b, i) { sess[b.d] = i; });
    var items = [];
    (((S.KW || {}).kiwoom || {}).stocks || []).forEach(function (s) {
      var qty = n0(s.qty);
      if (!(qty > 0)) return;
      var px = n0(s.cur) || n0((S.quotes[CODES[s.name]] || {}).price) || 0;
      var avg = n0(s.avg);
      var rt = (px > 0 && avg > 0) ? (px / avg - 1) * 100 : null;
      var bd = bdMap[s.name] || "";
      var held = sess[bd] == null ? null : bq.length - sess[bd];
      var rs = [];
      if (mt <= 1) rs.push("매도 B(MT " + (pAnd ? 1 : 0) + "+" + (qAnd ? 1 : 0) + "=" + mt + ")");
      if (rt != null && rt <= -1 && held != null && held > 4) rs.push("손실 " + rt.toFixed(1) + "%·보유 " + held + "일");
      if (held != null && held + 1 > 3) rs.push("최대보유 3일(내일 " + (held + 1) + "일)");
      if (rt != null && rt >= 7) rs.push("목표 +" + rt.toFixed(1) + "%");
      if (monthEnd) rs.push("월말");
      items.push({ name: s.name, qty: qty, avg: avg, px: px, rt: rt, held: held, why: rs });
    });
    var sells = items.filter(function (x) { return x.why.length; });
    var gpSells = gpRows(port, "sell_targets");
    var gateTxt = [];
    if (C) gateTxt.push("MA3 " + gpfP1(c - qMa3));
    if (A) gateTxt.push("MA5 " + gpfP1(c - qMa5));
    if (B) gateTxt.push("MA10 " + gpfP1(c - qMa10));
    if (SS) gateTxt.push("코스피 " + gpfP1(kPct) + "% 급락");
    var stockBuy = A || B || C || SS;
    var stockBuyWhy = stockBuy
      ? "게이트 열림 · " + gateTxt.join(" · ")
      : "게이트 닫힘 · 코스닥 " + gpfP1(c - qMa3) + "/" + gpfP1(c - qMa5) + "/" + gpfP1(c - qMa10) + " · 코스피 " + gpfP1(kPct) + "%";
    var sellNames = sells.slice().sort(function (a, b) { return (a.rt == null ? 1e9 : a.rt) - (b.rt == null ? 1e9 : b.rt); })
      .map(function (x) { return x.name + (x.rt == null ? "" : " " + gpfP1(x.rt) + "%"); });
    var gpSellWhy = gpSells.length ? "매도 " + gpSells.map(function (x) { return x.name + (x.qty ? " " + f0(x.qty) + "주" : "") + (x.reason ? " · " + x.reason : ""); }).join(" / ") : "";
    var stockSell = sells.length > 0 || gpSells.length > 0;
    var stockSellWhy = gpSells.length ? gpSellWhy : (sells.length ? sells[0].why[0] + " · " + sellNames.join(" · ") : "매도 조건 없음 · 보유 " + items.length + "종목");

    var isa = S.GP && S.GP.genport_isa ? S.GP.genport_isa : null;
    var isaBuys = isa ? gpRows(isa, "buy_targets") : [];
    var isaSells = isa ? gpRows(isa, "sell_targets") : [];
    var isaHolds = isa ? gpRows(isa, "holdings") : [];
    var isaMax = isaHolds.map(function (r) { return r.maxHold; }).filter(function (d) { return /^\d{4}-\d{2}-\d{2}$/.test(d); }).sort()[0] || "";
    var isaExp = !!isaMax && isaMax <= next;
    var isaBuy = isa ? isaBuys.length > 0 : null;
    var isaSell = isa ? (isaSells.length > 0 || isaExp) : null;
    var isaWhy = !isa ? "젠포트 자료 대기"
      : (isaBuy ? "추천 " + isaBuys.length + "종목" : "추천 종목 0") + " · 보유 " + isaHolds.length + "종목"
        + (isaMax ? " · 만기 " + isaMax.replace(/-/g, ".") : "") + (isaExp ? " (내일 만기)" : " 유지")
        + (isa.target_date ? " · " + gpfMd(String(isa.target_date).replace(/\./g, "-")) + " 발표" : "");

    var ma = S.okx.bars, bx = n0(S.okx.px);
    var cMa = [Number(ma && ma.ma15), Number(ma && ma.ma28), Number(ma && ma.ma38)];
    var above = cMa.filter(function (v) { return v > 0 && bx >= v; }).length;
    var coinHold = (((S.GP || {}).coingenport || {}).holdings || []).length;
    var coinKnown = !!(ma && bx > 0);
    var coinBuy = coinKnown ? above === 3 : null;
    var coinSell = coinKnown ? (coinHold > 0 && above < 3) : null;
    // v34 — BTC 가격·3선 괴리·관망 판정은 아래 '코인젠포트 3선'이 보여 준다. 여기는 보유만.
    var coinWhy = coinKnown ? "보유 " + coinHold + "종목" : "BTC 일봉 계산 중";

    return {
      sig: sig, next: next, live: qs.live || ps.live, final: qs.final || ps.final, stale: qs.stale || ps.stale,
      kosdaq: { c: c, ma3: qMa3, ma5: qMa5, ma10: qMa10, diff: { ma3: c - qMa3, ma5: c - qMa5, ma10: c - qMa10 } },
      kospi: { c: kc, pct: kPct, ma3: pMa3, ma5: pMa5, ma10: pMa10 },
      flags: { A: A, B: B, C: C, S: SS }, gate: stockBuy, mt: { kospi: pAnd, kosdaq: qAnd, sum: mt, sell: mt <= 1 },
      stock: { buy: stockBuy, why: stockBuyWhy, sell: stockSell, sellWhy: stockSellWhy,
        items: items.map(function (x) { return { name: x.name, rt: x.rt == null ? null : +x.rt.toFixed(1), held: x.held, why: x.why }; }) },
      isa: { buy: isaBuy, sell: isaSell, why: isaWhy, n: isaHolds.length, maxHold: isaMax },
      coin: { buy: coinBuy, sell: coinSell, why: coinWhy, px: bx, ma15: cMa[0], ma28: cMa[1], ma38: cMa[2], above: above, hold: coinHold }
    };
  }

  async function gpfLoad() {
    if (GPF.busy) return;
    GPF.busy = true;
    GPF.triedAt = Date.now();
    try {
      var j = await MC.fetchJSON("genport_forecast.json");
      if (!j || !Array.isArray(j.kosdaq) || j.kosdaq.length < 12) throw new Error("payload");
      GPF.seed = j;
    } catch (e) {
      GPF.seed = null;
    } finally {
      GPF.busy = false;
    }
  }

  function paintFcRow(kind, buy, sell, why, why2) {
    var row = document.querySelector('.fc-row[data-k="' + kind + '"]');
    if (!row) return;
    var cb = row.querySelector('.chip[data-chip="buy"]'), cs = row.querySelector('.chip[data-chip="sell"]');
    if (cb) cb.classList.toggle("on", buy === true);
    if (cs) cs.classList.toggle("on", sell === true);
    var what = row.querySelector(".fc-why");
    if (what) {
      setTxt(what, why);
      if (what.title !== why) what.title = why;
    }
    var what2 = row.querySelectorAll(".fc-why")[1];
    if (what2) {
      setTxt(what2, why2 || "");
      if (what2.title !== (why2 || "")) what2.title = why2 || "";
    }
  }
  function gpMaintNote() {
    var GP = S.GP || {}, hit = "";
    ["genport", "genport_isa", "coingenport"].forEach(function (k) {
      var p = GP[k] || {}, st = String(p.summary_text || "");
      if (!hit && /점검/.test(st)) {
        var m = st.match(/(\d{4})\s*년\s*(\d{1,2})\s*월\s*(\d{1,2})\s*일\s*(\d{1,2})\s*시\s*~\s*([^\n]+)/);
        hit = "뉴지스탁 서비스 점검 중" + (m ? "(" + (+m[2]) + "/" + (+m[3]) + " " + m[4] + "시~" + String(m[5]).replace(/작업\s*/, "").trim() + ")" : "");
      }
    });
    return hit;
  }
  function gpfPaint(out) {
    var nextEl = $id("fcNext"), asOf = $id("fcAsOf");
    if (!out) {
      setTxt(nextEl, "—");
      if (asOf) asOf.textContent = (!GPF.seed && GPF.triedAt) ? "지수 이력 없음" : "계산 중";
      return;
    }
    var wd = "일월화수목금토".charAt(gpfDay(out.next).getUTCDay());
    var todayYmd = localYmd(Date.now());
    var past = String(out.next) < todayYmd;   // 다음 거래일이 오늘보다 이전 = 지난 예상
    var maint = gpMaintNote();
    setTxt(nextEl, (past ? "지난 예상 " : "") + "(" + gpfMd(out.next) + " " + wd + ")");
    setTxt(asOf, "기준 " + gpfMd(out.sig) + (out.live ? " 장중" : " 종가") + (out.stale ? " · 이력 갱신" : "") + (maint ? " · 점검 중" : ""));
    // v84 — 점검·오래된 이력일 때 '내일'이라고 단정하지 않고 사실대로 알린다.
    var nEl = $id("fcNotice");
    if (!nEl && nextEl && nextEl.closest) {
      var bh = nextEl.closest(".bh");
      if (bh) { nEl = document.createElement("div"); nEl.id = "fcNotice"; nEl.className = "fc-notice"; bh.parentNode.insertBefore(nEl, bh.nextSibling); }
    }
    if (nEl) {
      var showN = !!(maint || past || out.stale);
      nEl.hidden = !showN;
      if (showN) nEl.textContent = (maint || "젠포트 지수 이력이 오래되었습니다") + (past ? " · " + gpfMd(out.next) + " 예상이 마지막 발표이므로 지난 예상입니다" : "");
    }
    paintFcRow("stock", out.stock.buy, out.stock.sell,
      (out.stock.buy ? "매수 " : "매수 없음 · ") + out.stock.why,
      out.stock.sell ? (out.stock.sellWhy.indexOf("매도") === 0 ? out.stock.sellWhy : "매도 " + out.stock.sellWhy) : "매도 조건 없음");
    paintFcRow("isa", out.isa.buy, out.isa.sell, out.isa.why);
    paintFcRow("coin", out.coin.buy, out.coin.sell, out.coin.why);
  }
  function gpfTick() {
    if (!GPF.seed && !GPF.busy && Date.now() - GPF.triedAt > 120000) gpfLoad();
    var out = null;
    try { out = gpfJudge(); } catch (e) { out = null; }
    window.__gpfOut = out;
    gpfPaint(out);
  }

  /* ── 윈도우 알림 — 매수·매도 체결 · 목표 +7% ────────────────────────────
     머니사이트 탭이 열려 있는 동안에만 감시한다(탭을 닫으면 스크립트째로 끝난다).
     숨은 탭에서도 30초 가벼운 확인(잔고 파일 + 티커)은 돌고, 무거운 화면 렌더는 기존처럼 쉰다. */
  var NT = { on: false, primed: false, timer: null, kw: null, kwAt: 0, kwUp: 0, sent: {}, sentDay: "", hit: {}, actx: null, icon: null, tmr: null };
  var NTK = "money.noti.v1", NTH = "money.noti.hit.v1", NTS = "money.noti.sent.v1";

  function ntSave() { try { localStorage.setItem(NTK, NT.on ? "1" : "0"); } catch (e) {} }
  function ntSaveHit() { try { localStorage.setItem(NTH, JSON.stringify(NT.hit)); } catch (e) {} }
  /* v71 — 이미 알림을 보낸 체결(trade.id) 목록을 하루 단위로 저장해 1건당 정확히 1회만 알린다. */
  function ntLoadSent() {
    try {
      var j = JSON.parse(localStorage.getItem(NTS) || "null");
      if (j && j.day === dayKey() && j.ids && typeof j.ids === "object") { NT.sentDay = j.day; NT.sent = j.ids; }
      else { NT.sentDay = dayKey(); NT.sent = {}; }
    } catch (e) { NT.sentDay = dayKey(); NT.sent = {}; }
  }
  function ntSaveSent() {
    try { localStorage.setItem(NTS, JSON.stringify({ day: NT.sentDay || dayKey(), ids: NT.sent || {} })); } catch (e) {}
  }
  function ntDenied() { return ("Notification" in window) && Notification.permission === "denied"; }
  function ntBtn() {
    var b = $id("alertBtn"), l = $id("alertLbl");
    if (!b) return;
    b.classList.toggle("on", NT.on);
    b.classList.toggle("deny", !NT.on && ntDenied());
    b.setAttribute("aria-pressed", NT.on ? "true" : "false");
    setTxt(l, NT.on ? "알림 ON" : ntDenied() ? "알림 차단" : "알림 켜기");
    // M25 — 하단 엄지 바의 알림 버튼도 같은 상태를 보여 준다
    var tb = $id("thumbAlert");
    if (tb) {
      tb.setAttribute("aria-pressed", NT.on ? "true" : "false");
      tb.classList.toggle("on", NT.on);
    }
    b.title = NT.on ? "윈도우 알림 끄기 (매수·매도·목표 +7%)"
      : ntDenied() ? "브라우저에서 알림이 차단됨 · 주소창 자물쇠 → 알림 허용" : "윈도우 알림 켜기 (매수·매도·목표 +7%)";
  }
  /* 알림 아이콘 — 인디고 카드에 흰 상승선 + 빨간 라이브 점. 캔버스 PNG 라 어떤 알림창에서도 깨지지 않는다 */
  function ntIconImg() {
    if (NT.icon != null) return NT.icon;
    try {
      var cv = document.createElement("canvas");
      cv.width = cv.height = 128;
      var g = cv.getContext("2d"), r = 28;
      var gr = g.createLinearGradient(0, 0, 128, 128);
      gr.addColorStop(0, "#5561F0"); gr.addColorStop(1, "#141A46");
      g.beginPath();
      g.moveTo(r, 0); g.lineTo(128 - r, 0); g.quadraticCurveTo(128, 0, 128, r);
      g.lineTo(128, 128 - r); g.quadraticCurveTo(128, 128, 128 - r, 128);
      g.lineTo(r, 128); g.quadraticCurveTo(0, 128, 0, 128 - r);
      g.lineTo(0, r); g.quadraticCurveTo(0, 0, r, 0);
      g.closePath(); g.fillStyle = gr; g.fill();
      g.strokeStyle = "#FFFFFF"; g.lineWidth = 9; g.lineJoin = "round"; g.lineCap = "round";
      g.beginPath(); g.moveTo(22, 92); g.lineTo(50, 64); g.lineTo(68, 78); g.lineTo(94, 44); g.stroke();
      g.beginPath(); g.arc(99, 28, 11, 0, Math.PI * 2); g.fillStyle = "#F04452"; g.fill();
      g.lineWidth = 4; g.strokeStyle = "#141A46"; g.stroke();
      NT.icon = cv.toDataURL("image/png");
    } catch (e) { NT.icon = ""; }
    return NT.icon;
  }
  /* 딩동 — 매수는 높은 음부터, 매도는 낮은 음으로, 목표 도달은 세 음 */
  function ntDing(kind) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!NT.actx) NT.actx = new AC();
      var a = NT.actx;
      if (a.state === "suspended") a.resume();
      var t0 = a.currentTime + 0.02;
      var notes = kind === "sell" ? [[660, 0], [523.25, 0.12]]
        : kind === "tgt" ? [[880, 0], [1174.66, 0.11], [1567.98, 0.22]]
          : [[987.77, 0], [783.99, 0.12]];
      notes.forEach(function (n) {
        var o = a.createOscillator(), g = a.createGain();
        o.type = "sine"; o.frequency.value = n[0];
        g.gain.setValueAtTime(0.0001, t0 + n[1]);
        g.gain.exponentialRampToValueAtTime(0.09, t0 + n[1] + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + n[1] + 0.36);
        o.connect(g); g.connect(a.destination);
        o.start(t0 + n[1]); o.stop(t0 + n[1] + 0.38);
      });
    } catch (e) {}
  }
  function ntToast(kind, title, body) {
    var el = $id("ntoast");
    if (!el) return;
    el.className = "ntoast " + kind;
    setTxt($id("ntTitle"), title);
    setTxt($id("ntBody"), body);
    el.hidden = false;
    void el.offsetWidth;
    el.classList.add("on");
    clearTimeout(NT.tmr);
    NT.tmr = setTimeout(function () {
      el.classList.remove("on");
      setTimeout(function () { if (!el.classList.contains("on")) el.hidden = true; }, 220);
    }, 4200);
  }
  function ntFire(kind, title, body, tag) {
    ntToast(kind, title, body);
    ntDing(kind);
    try { ntLogPush(kind, title, body); } catch (e) {}
    D.nt = D.nt || { kw: 0, tick: 0, fire: 0 };
    D.nt.fire++;
    if (!NT.on || !("Notification" in window) || Notification.permission !== "granted") return;
    try {
      var n = new Notification(title, { body: body, icon: ntIconImg(), tag: tag || "money-" + kind,
        lang: "ko-KR", silent: true });
      setTimeout(function () { try { n.close(); } catch (e) {} }, 15000);
      n.onclick = function () { try { window.focus(); } catch (e) {} try { n.close(); } catch (e) {} };
    } catch (e) { D.errors.push("noti: " + e.message); }
  }
  /* 이름(* 제거) 기준 합산 — 미수 표시(*나노신소재)가 붙었다 떨어져도 같은 종목으로 본다 */
  function ntSnap(kw) {
    var out = {};
    (((kw || {}).kiwoom || {}).stocks || []).forEach(function (s) {
      var nm = String(s.name || "").replace(/^\*/, "").trim();
      if (!nm) return;
      var e = out[nm] || (out[nm] = { qty: 0, px: 0, w: 0, avg: 0 });
      e.qty += n0(s.qty);
      if (n0(s.cur) > 0) e.px = n0(s.cur);
      if (n0(s.qty) > 0) e.w += n0(s.avg) * n0(s.qty);
    });
    Object.keys(out).forEach(function (k) { out[k].avg = out[k].qty > 0 ? out[k].w / out[k].qty : 0; });
    return out;
  }
  /* v71 — 매수·매도 완료 알림은 잔고 수량 차이가 아니라 kiwoom_live.json 의 오늘 실제 체결(trades)만 보고 판단한다.
     - updated_at 이 이전에 본 시각보다 과거이거나 같으면 무시(캐시·이전 스냅샷 역전 방어)
     - 이미 알린 trade.id 는 localStorage 에 저장해 실제 체결 1건당 정확히 1회만 알림
     - 최초 로드·알림 켜기 첫 스냅샷은 기준(seen)만 잡고 지나간 과거 체결을 도배하지 않는다 */
  function ntTradeIsToday(t, today) {
    if (!t || !t.id) return false;
    var d = String(t.date || "");
    if (d) return d === today;
    return /^kw_today_/.test(String(t.id));
  }
  function ntProcessKw(kw) {
    if (!kw || kw.partial === true) return;
    var upMs = tsMs(kw.updated_at);
    if (!upMs || upMs <= (NT.kwUp || 0)) return;
    NT.kwUp = upMs;
    var today = dayKey();
    if (NT.sentDay !== today) { NT.sentDay = today; NT.sent = {}; }
    NT.sent = NT.sent || {};
    var snap = ntSnap(kw);
    NT.kw = snap;
    var trades = Array.isArray(kw.trades) ? kw.trades : [];
    if (!NT.primed) {
      trades.forEach(function (t) { if (ntTradeIsToday(t, today)) NT.sent[String(t.id)] = 1; });
      NT.primed = true;
      ntSaveSent();
      return;
    }
    trades.filter(function (t) { return ntTradeIsToday(t, today) && !NT.sent[String(t.id)]; })
      .sort(function (a, b) {
        return String((a.date || "") + " " + (a.time || "") + " " + a.id).localeCompare(String((b.date || "") + " " + (b.time || "") + " " + b.id));
      })
      .forEach(function (t) {
        var id = String(t.id), nm = String(t.symbol || "").replace(/^\*/, "").trim();
        NT.sent[id] = 1;
        if (!nm) return;
        var qty = n0(t.qty), a = snap[nm] || null, side = String(t.side || "");
        var isBuy = side.indexOf("매수") >= 0 || side === "buy";
        var isSell = side.indexOf("매도") >= 0 || side === "sell";
        if (isBuy) {
          ntFire("buy", "[매수 완료] " + nm,
            "+" + f0(qty) + "주 (총 " + f0(a ? a.qty : qty) + "주)"
            + (a && a.avg > 0 ? " · 평단 " + mAmt(a.avg) + "원 · +7% " + mAmt(Math.round(a.avg * 1.07)) + "원" : ""),
            "kw-tr-" + id);
        } else if (isSell) {
          ntFire("sell", "[매도 완료] " + nm,
            "-" + f0(qty) + "주 (" + (a && a.qty > 0 ? "잔여 " + f0(a.qty) + "주" : "전량 매도") + ")"
            + (a && a.qty > 0 && a.avg > 0 ? " · 평단 " + mAmt(a.avg) + "원" : ""),
            "kw-tr-" + id);
        }
      });
    ntSaveSent();
  }
  function ntApplyKw(kw) {
    if (!NT.on || !kw) return;
    NT.kwAt = Date.now();
    ntProcessKw(kw);
  }
  /* 검증용 — 하네스가 NT.on 없이도 체결 판정(역전 방어·중복 방지·최초 기준)을 그대로 시험한다 */
  window.__ntProcess = ntProcessKw;
  window.__ntProbe = function () {
    return { on: NT.on, primed: NT.primed, kwUp: NT.kwUp, sentDay: NT.sentDay, sent: Object.keys(NT.sent || {}) };
  };
  function ntFetchKw() {
    NT.kwAt = Date.now();
    D.nt = D.nt || { kw: 0, tick: 0, fire: 0 };
    D.nt.kw++;
    MC.fetchJSON("kiwoom_live.json", { timeout: 4000 })
      .then(function (j) { if (j) ntApplyKw(j); })
      .catch(function () {});
  }
  /* 목표 +7% — 키움 일반 보유 종목의 수량 가중 평단 대비. 종목·목표가당 한 번만 알린다 */
  function ntCheckTargets(seed) {
    if (!NT.on || !S.hold.length) return;
    var grp = {};
    S.hold.forEach(function (h) {
      if (h.acct !== "kiwoom" || !h.code) return;
      var q = S.quotes[h.code], px = (q && n0(q.price) > 0) ? n0(q.price) : h.px;
      var g = grp[h.code] || (grp[h.code] = { nm: String(h.name).replace(/^\*/, ""), qty: 0, w: 0, px: 0 });
      g.qty += h.qty; g.w += n0(h.avg) * h.qty;
      if (px > 0) g.px = px;
    });
    Object.keys(grp).forEach(function (code) {
      var g = grp[code], avg = g.qty > 0 ? g.w / g.qty : 0;
      if (!(avg > 0) || !(g.px > 0)) return;
      var tgt = Math.round(avg * 1.07);
      if (g.px < tgt || NT.hit[code] === tgt) return;
      NT.hit[code] = tgt;
      ntSaveHit();
      if (seed) return;
      ntFire("tgt", "[목표가 +7% 도달] " + g.nm,
        mAmt(g.px) + "원 · 목표 " + mAmt(tgt) + "원 · " + fp((g.px / avg - 1) * 100, 2)
        + " · " + f0(g.qty) + "주 " + mAmt(g.px * g.qty) + "원", "tgt-" + code + "-" + tgt);
    });
  }
  function ntQuotes() {
    var codes = [];
    S.hold.forEach(function (h) { if (h.acct === "kiwoom" && h.code && codes.indexOf(h.code) < 0) codes.push(h.code); });
    if (!codes.length) return;
    fetch(W + "/?codes=" + codes.join(","), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && j.quotes) { Object.assign(S.quotes, j.quotes); ntCheckTargets(false); } })
      .catch(function () {});
  }
  function ntTick() {
    if (!NT.on) return;
    D.nt = D.nt || { kw: 0, tick: 0, fire: 0 };
    D.nt.tick++;
    if (Date.now() - NT.kwAt > 20000) ntFetchKw();   // 20초 안에 이미 받았으면 건너뛴다(새로고침과 겹치지 않게)
    if (document.hidden) ntQuotes(); else ntCheckTargets(false);
  }
  function ntStop() { if (NT.timer) { clearInterval(NT.timer); NT.timer = null; } }
  function ntStart() {
    ntStop();
    NT.primed = false;
    ntCheckTargets(true);   // 켜는 순간 이미 목표가 위인 종목은 다시 알리지 않게 기준만 잡는다
    ntFetchKw();
    NT.timer = setInterval(ntTick, 30000);
  }
  function setNoti(on) {
    if (!on) {
      NT.on = false; ntStop(); ntSave(); ntBtn();
      ntToast("warn", "알림을 껐습니다", "머니사이트를 보는 동안만 알려 드립니다");
      return;
    }
    if (!("Notification" in window)) {
      ntToast("warn", "알림을 켤 수 없습니다", "이 브라우저는 윈도우 알림을 지원하지 않습니다");
      return;
    }
    var go = function (perm) {
      if (perm !== "granted") {
        NT.on = false; ntSave(); ntBtn();
        ntToast("warn", "알림이 차단되어 있습니다", "주소창 왼쪽 자물쇠 → 알림 → 허용으로 바꾼 뒤 다시 눌러 주세요");
        return;
      }
      NT.on = true; ntSave(); ntBtn(); ntStart();
      ntFire("tgt", "알림을 켰습니다", "머니사이트가 열려 있는 동안 매수·매도·목표 +7%를 알려 드립니다", "money-on");
    };
    if (Notification.permission === "granted") go("granted");
    else Notification.requestPermission().then(go).catch(function () { go("denied"); });
  }

  /* ── 시세 폴링 · 틱 반영 ────────────────────────────── */
  function poll() {
    if (document.hidden) return;
    pollAssetCharts();   // v76 — 오늘 1분봉 곡선용 분봉(30초 TTL · 바뀌면 drawChart)
    // 국내 코드만 codes 로, 미국 티커는 us 로 따로 보낸다(섞으면 워커가 400).
    // 같은 코드가 두 행(나노신소재 / *나노신소재)이어도 한 번만 싣는다.
    var codes = [], us = [];
    S.hold.forEach(function (h) {
      if (!h.code) return;
      var arr = h.us ? us : codes;
      if (arr.indexOf(h.code) < 0) arr.push(h.code);
    });
    // 젠포트 매수·매도 타점(일반+ISA) 종목도 같은 5초 시세를 구독한다(보유 코드와 중복 제거)
    gpTargetCodes().forEach(function (c) { if (codes.indexOf(c) < 0) codes.push(c); });
    if (!codes.length && !us.length) return;
    fetch(W + "/?" + (codes.length ? "codes=" + codes.join(",") + "&" : "") + "indices=1"
      + (us.length ? "&us=" + us.join(",") : ""), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("quote " + r.status); return r.json(); })
      .then(function (j) {
        if (!j || j.ok !== true) throw new Error("quote payload");
        Object.assign(S.quotes, j.quotes || {});
        if (j.us) Object.assign(S.us, j.us);
        S.idx = j.indices || S.idx;
        // index.html 과 같게 — 워커의 fx, 없으면 지수 응답의 원/달러.
        S.fx = j.fx || (j.indices || {}).USDKRW || S.fx;
        D.ticks++;
        netOk();
        applyTicks();
        bcSend();   // B13 — index.html 탭과 같은 시세를 쓰게
      })
      .catch(function (e) { netFail(e.message); });
  }
  function applyTicks() {
    compute();
    paintTotal(); paintAccts(); paintToday(); updateRows();
    paintPl();
    ["KOSPI", "KOSDAQ", "NASDAQ", "SP500"].forEach(function (k) {
      var q = S.idx[k];
      if (q) setTape("idx", k, fq(q.price), q.pct, [q.low, q.high, q.price]);
    });
    if (S.fx) setTape("fx", "fx", fq(S.fx.price), S.fx.pct, [S.fx.low, S.fx.high, S.fx.price]);
    S.hold.forEach(function (h) {
      if (h.code) setTape("stock", h.code, mAmt(h.px), h.pct, [n0((S.quotes[h.code] || {}).low),
        n0((S.quotes[h.code] || {}).high), h.px]);
    });
    drawChart(false);
    if (S.mode === "stock" && S.sel) { if (S.bars === "day") loadCandles(S.sel); else loadIntraday(S.sel); }
    paintGp();
    gpfTick();
    paintInspector();
    paintCash();
    paintPl();
    paintInsights();
    if (S.seg === "home" || S.view === "all") paintHome(false);
    checkCalert();
    if (NT.on) ntCheckTargets(false);
  }
  function fxRate() { return n0((S.fx || {}).price) || n0(((S.idx || {}).USDKRW || {}).price); }

  /* ── 이벤트 · 부팅 ─────────────────────────────────── */
  function bind() {
    $id("rows").addEventListener("click", function (e) {
      var mb = e.target.closest ? e.target.closest("#rowsMoreBtn") : null;
      if (mb) { rowsMoreStep(); return; }
      var row = e.target.closest ? e.target.closest(".row") : null;
      if (!row || !row.dataset.code) return;
      // v84 — 폰에서는 이미 고른 종목을 다시 눌러도 인스펙터가 열린다(초기화로 전체가 풀리지 않게).
      //       PC 는 기존대로 재탭 = 전체 초기화(선택 해제).
      if (row.dataset.code === S.sel) { if (mob()) { selectStock(row.dataset.code); return; } resetAll(); return; }
      selectStock(row.dataset.code);
    });
    $id("gpList").addEventListener("click", function (e) {
      var row = e.target.closest ? e.target.closest(".rp,.rps") : null;
      if (!row || !row.dataset.code) return;
      if (row.dataset.code === S.sel) { if (mob()) { selectStock(row.dataset.code); return; } resetAll(); return; }
      selectStock(row.dataset.code);
    });
    $id("accts").addEventListener("click", function (e) {
      var row = e.target.closest ? e.target.closest(".arow") : null;
      if (!row) return;
      setFilter(row.dataset.acc);
    });
    $id("chTabs").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button") : null;
      if (!b) return;
      if (b.dataset.mode === "asset" || b.dataset.mode === "inv") {
        S.mode = "asset"; S.chartMode = b.dataset.mode; S.chartSig = "";
        if (!S.insp) { S.sel = null; paintSelRows(); paintBar(); }
        drawChart(true); return;
      }
      if (b.dataset.bars) { setBars(b.dataset.bars); return; }
      if (b.dataset.rng) {
        setRng(b.dataset.rng);
      }
    });
    if ($id("chSwitchPrev")) $id("chSwitchPrev").addEventListener("click", function () { chartStep(-1); });
    if ($id("chSwitchNext")) $id("chSwitchNext").addEventListener("click", function () { chartStep(1); });
    if ($id("chPick")) $id("chPick").addEventListener("click", openChartPicker);
    $id("tabs").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button") : null;
      if (!b) return;
      setFilter(b.dataset.acc || "all");
    });
    // v36 — 프라이버시 · 새로고침 · 정렬 · 검색 · 초기화 · 인스펙터
    $id("btnPv").addEventListener("click", function () { setPv(!S.pv); });
    $id("btnRefresh").addEventListener("click", refreshNow);
    $id("alertBtn").addEventListener("click", function () { setNoti(!NT.on); });
    $id("btnSort").addEventListener("click", cycleSort);
    $id("btnReset").addEventListener("click", resetAll);
    $id("bkReset").addEventListener("click", resetAll);
    $id("btnFind").addEventListener("click", function () { openFind(true); });
    $id("btnQClear").addEventListener("click", function () {
      var q = $id("q");
      if (q) q.value = "";
      openFind(false);   // 검색창을 닫고 툴바 버튼을 되돌린다(검색 중에는 아이콘이 숨어 다시 열 수 없다)
      paintBar();
    });
    $id("q").addEventListener("input", function (e) { setQuery(e.target.value); });
    $id("q").addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); e.target.blur(); }
    });
    $id("inspBars").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button") : null;
      if (b && b.dataset.bars) setBars(b.dataset.bars);
    });
    $id("inspX").addEventListener("click", closeSheet);
    if ($id("inspAsset")) $id("inspAsset").addEventListener("click", closeAndAsset);
    if ($id("inspAll")) $id("inspAll").addEventListener("click", resetAll);
    if ($id("scrim")) $id("scrim").addEventListener("click", closeSheet);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", function () {
      clearTimeout(S.rz);
      S.rz = setTimeout(function () { drawChart(true); drawBtcMini(); }, 120);
    });
    if (window.ResizeObserver) {
      S.ro = new ResizeObserver(function () {
        clearTimeout(S.roT);
        S.roT = setTimeout(function () { drawChart(true); drawBtcMini(); }, 120);
      });
      S.ro.observe($id("chartWrap"));
      S.ro.observe($id("btcMini"));
    }
    window.addEventListener("visibilitychange", function () { if (!document.hidden) { poll(); gpfTick(); } });
    // 탭을 닫거나 다른 페이지로 가면 감시 타이머도 같이 끝난다
    window.addEventListener("pagehide", ntStop);
    /* ── v42 · 하이브리드 조작부 ───────────────────────────────── */
    $id("btnTheme").addEventListener("click", toggleTheme);
    $id("modeSw").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button") : null;
      if (b) setView(b.dataset.view);
    });
    $id("segTabs").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button") : null;
      if (b) setSeg(b.dataset.seg);
    });
    $id("tabsM").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button") : null;
      if (b) setFilter(b.dataset.acc || "all");
    });
    $id("thumbBar").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button") : null;
      if (!b) return;
      var a = b.dataset.act;
      if (a === "refresh") { b.classList.add("spin"); setTimeout(function () { b.classList.remove("spin"); }, 620); refreshNow(); }
      else if (a === "pv") setPv(!S.pv);
      else if (a === "alert") setNoti(!NT.on);
      else if (a === "find") { setSeg("hold"); setTimeout(function () { openFind(true); }, 60); }
    });
    $id("offRetry").addEventListener("click", function () { netOk(); refreshNow(); poll(); });
    window.addEventListener("online", function () { netOk(); poll(); gpfTick(); });
    window.addEventListener("offline", function () { netFail("offline"); });
    // M7 — 인스펙터를 연 뒤 뒤로가기 한 번은 화면 이동이 아니라 시트 닫기
    window.addEventListener("popstate", onPop);
    $id("inspPrev").addEventListener("click", function () { inspStep(-1); });
    $id("inspNext").addEventListener("click", function () { inspStep(1); });
    $id("inspMemoBtn").addEventListener("click", function () {
      var b = $id("inspMemo");
      if (!b) return;
      b.hidden = !b.hidden;
      if (!b.hidden) {
        var ta = $id("inspMemoTa");
        if (ta) { ta.value = (S.sel && S.memo[S.sel]) || ""; setTimeout(function () { try { ta.focus({ preventScroll: true }); b.scrollIntoView({ block: "nearest" }); } catch (e) {} }, 20); }
      }
    });
    $id("inspAlertBtn").addEventListener("click", function () {
      var b = $id("inspMemo");
      if (b) b.hidden = false;
      var ta = $id("inspMemoTa");
      if (ta && S.sel) ta.value = S.memo[S.sel] || "";
      if (b) setTimeout(function () { try { b.scrollIntoView({ block: "nearest" }); } catch (e) {} }, 20);
    });
    $id("inspMemoSave").addEventListener("click", function () {
      if (!S.sel) return;
      var ta = $id("inspMemoTa"), v = ta ? ta.value.trim() : "";
      if (v) S.memo[S.sel] = v; else delete S.memo[S.sel];
      saveMemo();
      paintInspector();
      ntToast("tgt", "메모 저장", (selGroup(S.sel) || {}).name || S.sel);
    });
    $id("inspAlertSet").addEventListener("click", function () { if (S.sel) setCalert(S.sel, 5); });
    var imta = $id("inspMemoTa");
    if (imta) imta.addEventListener("focus", function () {
      // 모바일 키보드가 올라와도 메모 입력란이 가려지지 않게 시트 안에서 가운데로
      setTimeout(function () { try { imta.scrollIntoView({ block: "center" }); } catch (e) {} }, 260);
    });
    $id("inspAlertClear").addEventListener("click", function () {
      if (!S.sel) return;
      delete S.calert[S.sel];
      saveCalert(); paintInspector();
      ntToast("warn", "알림 해제", "이 종목의 가격 알림을 해제했습니다");
    });
    bindChart();
  }
  function syncFilterUI() {
    ["tabs", "tabsM"].forEach(function (id) {
      var n = $id(id);
      if (!n) return;
      var bs = n.querySelectorAll("button");
      for (var i = 0; i < bs.length; i++) bs[i].classList.toggle("on", bs[i].dataset.acc === S.filter);
    });
    var rows = $id("accts").querySelectorAll(".arow");
    for (var j = 0; j < rows.length; j++) rows[j].classList.toggle("on", rows[j].dataset.acc === S.filter);
    var abt = $id("accBtnTxt");
    if (abt) abt.textContent = S.filter === "all" ? "전체 " + ORD.length + "계좌" : (ACCT[S.filter] || {}).label || "계좌";
  }
  /* v51 — 보유 시장 필터: 전체 / 국내(!us) / 해외(us). 행·푸터·요약 바·히트맵이 visibleHold() 하나로 같이 움직인다. */
  function paintMkt() {
    var bs = document.querySelectorAll("#mktSeg button[data-mkt]");
    for (var i = 0; i < bs.length; i++) {
      var on = bs[i].dataset.mkt === S.mkt;
      bs[i].classList.toggle("on", on);
      bs[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }
  function setMkt(v) {
    S.mkt = v === "kr" || v === "us" ? v : "all";
    paintMkt(); paintRows(); paintBar();
    if (S.insp) setInspPos();   // 필터에 빠진 종목을 보고 있었다면 < N/M > 을 — 로
  }
  function setFilter(acc) {
    var next = acc || "all";
    if (next !== "all" && next === S.filter) next = "all";
    S.filter = next;
    // 계좌를 누르면 그 계좌의 자산추이로 — 종목 차트를 보던 중이면 종목 선택을 풀고 인스펙터도 닫는다
    if (S.mode === "stock") { S.sel = null; S.mode = "asset"; S.bars = "day"; closeInspector(); paintSelRows(); }
    S.zoom = null;   // 확대 배율은 계열 길이에 붙은 값 — 계좌를 바꾸면 처음 배율부터
    syncFilterUI();
    paintTotal(); paintRows(); paintFoot(); paintBar(); paintCash(); paintToday();
    paintHome(true); paintInsights(); paintPl();
    if (S.hmapOn) paintHeatmap();
    S.chartSig = ""; drawChart(true);
    pushNav();
  }
  function paintBar() {
    var d = !!(S.filter !== "all" || S.sel || S.query);
    var r = $id("btnReset");
    if (r) r.hidden = !d;
    var hint = $id("bkHint"), bk = $id("bkReset");
    if (hint) hint.hidden = d;
    if (bk) bk.hidden = !d;
  }
  function closeInspector() {
    S.insp = false;
    document.body.classList.remove("insp-open");
    var el2 = $id("insp"), sc = $id("scrim");
    if (el2) el2.classList.remove("on");
    if (sc) sc.classList.remove("on");
    setTimeout(function () {
      if (S.insp) return;
      if (el2) { el2.hidden = true; el2.setAttribute("aria-modal", "false"); }
      if (sc) sc.hidden = true;
      var lf = S.lastFocus;
      if (lf && lf.focus) { try { lf.focus({ preventScroll: true }); } catch (e) {} }
    }, 230);
    try { syncUrl(); } catch (e) {}
    paintInspector(true);
  }
  /* M28 — 시트만 내린다(고른 종목·차트는 그대로). '↺ 자산추이로' 만 선택을 푼다 */
  function closeSheet() {
    var back = S.pushed;
    closeInspector();
    paintBar();
    if (back) closeByBack(function () {});
  }
  function closeAndAsset() {
    var back = S.pushed;
    S.sel = null;
    S.mode = "asset";
    S.chartSig = "";
    closeInspector();
    paintSelRows();
    drawChart(true);
    paintBar();
    if (back) closeByBack(function () {});   // M7 — 우리가 쌓은 history 한 칸을 돌려놓는다
  }
  function resetAll() {
    var back = S.pushed;
    S.pushed = false;
    S.sel = null;
    S.mode = "asset";
    S.bars = "day";
    S.rng = "today";   // ↺ 는 처음 화면(오늘)으로 — 기간만 남아 있으면 초기화가 반만 된 것처럼 보인다
    S.zoom = null; S.query = ""; S.sort = "base"; S.sortDir = -1; S.keySel = null;
    S.mkt = "all"; paintMkt();
    S.chartSig = "";
    openFind(false);
    setFilter("all");
    closeInspector();
    if (back) { try { history.back(); } catch (e) {} }
    paintSelRows();
    drawChart(true);
    paintAccts();   // v82 — 기간을 오늘로 되돌린 계좌북
    paintBar();
  }
  function openInspector(code) {
    if (!selSubject(code)) { closeInspector(); return; }
    var was = S.insp;
    S.insp = true;
    var el2 = $id("insp"), sc = $id("scrim");
    // PC는 드로어만(뒤 화면의 차트·단축키를 계속 쓴다), 폰은 막을 뚫는 하단 시트
    var modal = mob();
    if (sc) { sc.hidden = !modal; sc.classList.toggle("on", modal); }
    if (el2) {
      el2.hidden = false;
      el2.setAttribute("aria-modal", modal ? "true" : "false");
      void el2.offsetWidth;
      el2.classList.add("on");
    }
    document.body.classList.toggle("insp-open", !modal);
    paintInspector();
    if (mob() && S.seg !== "chart" && S.seg !== "hold") setSeg("chart", true);
    if (!was) {
      S.lastFocus = document.activeElement;
      // M7/M11 — 뒤로가기는 시트만 닫고, URL 에 ?code= 를 남겨 딥링크로 재진입한다
      if (!S.restoring) { try { history.pushState({ insp: code, m: 1 }, "", urlState()); S.pushed = true; } catch (e) {} }
      if (modal) setTimeout(function () { var x = $id("inspX"); if (x) { try { x.focus({ preventScroll: true }); } catch (e) {} } }, 40);
    }
  }
  /* 같은 종목코드가 여러 행(나노신소재 / *나노신소재)일 수 있다 — 인스펙터는 그 코드 전체를 수량 가중으로 합쳐
     한 종목처럼 보여 준다(한 행만 보여 주면 수량·평단이 반쪽이 되고 표의 하이라이트와 어긋난다). */
  function selGroup(code) {
    var g = null;
    S.hold.forEach(function (h) {
      if (h.code !== code) return;
      if (!g) g = { code: code, name: String(h.name).replace(/^\*/, ""), acct: h.acct,
        label: ACCT[h.acct].label, n: 0, qty: 0, w: 0, evlt: 0, px: 0, pct: null, chg: 0, us: !!h.us, accts: [], credits: [] };
      if (g.accts.indexOf(h.acct) < 0) g.accts.push(h.acct);
      if (h.credit) g.credits.push({ acct: h.acct, credit: MC.creditOf(h) });
      g.n++;
      g.qty += h.qty;
      g.w += n0(h.avg) * h.qty;
      g.evlt += h.evlt;
      if (h.px > 0) g.px = h.px;
      if (h.pct != null) g.pct = h.pct;
      if (h.diff != null) g.chg += h.diff * h.qty;
      else if (h.pct != null) g.chg += (h.px - h.px / (1 + h.pct / 100)) * h.qty;
    });
    if (!g || !(g.qty > 0)) return null;
    g.avg = g.w / g.qty;
    g.pl = g.evlt - g.w;
    g.rt = g.avg ? (g.px / g.avg - 1) * 100 : 0;
    return g;
  }
  /* ── 젠포트 타점(미보유) 종목 해석 ───────────────────────────────
     매수·매도 타점은 보유 행이 없어 selGroup 이 null 이다. 코드로 타점을 찾아
     종목명·기준 매수가·목표가를 제공하고, 5초 시세·캔들 종가로 현재가·오늘 등락을 채운다. */
  function gpNum(v) { return n0(String(v == null ? "" : v).replace(/,/g, "")); }
  function gpTargetInfo(code) {
    var out = null;
    [["genport", "키움"], ["genport_isa", "ISA"]].forEach(function (pk) {
      var p = (S.GP || {})[pk[0]] || {};
      ["buy_targets", "sell_targets"].forEach(function (k) {
        (p[k] || []).forEach(function (r) {
          if (out || !r) return;
          var c = String(r["종목코드"] || r.code || "").replace(/^A(?=\d)/, "");
          if (c !== code) return;
          out = {
            code: code, name: String(r["종목명"] || r.name || "").replace(/^\*/, ""),
            kind: k === "buy_targets" ? "buy" : "sell", acct: pk[1],
            base: gpNum(r["매수가격(원)"] || r["매수목표가(원)"] || r["기준가(원)"] || r["매도가격(원)"] || r["기준가격(원)"]),
            goal: gpNum(r["목표가(원)"]), stop: gpNum(r["손절가(원)"]),
            qty: gpNum(r["수량(주)"] || r["수량"])
          };
        });
      });
    });
    return out;
  }
  function gpTargetCodes() {
    var out = [];
    ["genport", "genport_isa"].forEach(function (pk) {
      var p = (S.GP || {})[pk] || {};
      ["buy_targets", "sell_targets"].forEach(function (k) {
        (p[k] || []).forEach(function (r) {
          var c = String((r || {})["종목코드"] || (r || {}).code || "").replace(/^A(?=\d)/, "");
          if (c && out.indexOf(c) < 0) out.push(c);
        });
      });
    });
    return out;
  }
  /* 5초 시세가 아직 없을 때의 임시값 — 일봉 마지막 봉 종가와 전일 종가(prevClose)로 현재가·등락을 만든다. */
  function candleFallback(code) {
    var c = S.candleCache[code];
    if (!c || !c.day || !c.day.length) return null;
    var last = c.day[c.day.length - 1], px = n0(last[4]);
    if (!(px > 0)) return null;
    var prev = n0(c.prevClose) || (c.day.length > 1 ? n0(c.day[c.day.length - 2][4]) : 0);
    return { price: px, diff: prev > 0 ? px - prev : null, pct: prev > 0 ? (px / prev - 1) * 100 : null };
  }
  /* 차트·헤더·인스펙터가 함께 보는 선택 종목 정보 — 보유 종목(g) 또는 미보유 타점(t). */
  function selSubject(code) {
    if (!code) return null;
    var g = selGroup(code), t = gpTargetInfo(code);
    if (!g && !t) return null;
    var q = S.quotes[code] || null, hasQ = !!(q && n0(q.price) > 0);
    var name = (g && g.name) || (t && t.name) || (q && q.name) || String(code);
    var px = 0, diff = null, pct = null;
    if (g) {
      px = n0(g.px);
      if (hasQ) {
        px = n0(q.price) || px;
        if (q.diff != null) diff = n0(q.diff);
        if (q.pct != null) pct = n0(q.pct);
      } else pct = g.pct;
    } else {
      var e = hasQ ? q : candleFallback(code);
      if (e) {
        px = n0(e.price);
        if (e.diff != null) diff = n0(e.diff);
        if (e.pct != null) pct = n0(e.pct);
        if (diff == null && pct != null && px > 0) diff = px - px / (1 + pct / 100);
        if (pct == null && diff != null && px - diff > 0) pct = diff / (px - diff) * 100;
      }
      if (!name && e && e.name) name = e.name;
    }
    if (!name) name = String(code);
    return { code: String(code), name: name, g: g, t: t, px: px, diff: diff, pct: pct, quote: hasQ ? q : null };
  }
  /* 타점 종목을 처음 눌렀을 때 5초 폴링을 기다리지 않고 그 코드만 즉시 시세를 받아 온다 */
  function ensureQuote(code) {
    if (!code) return;
    var q = S.quotes[code];
    if (q && n0(q.price) > 0) return;
    if (S.tq[code]) return;
    S.tq[code] = 1;
    fetch(W + "/?codes=" + encodeURIComponent(code), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        delete S.tq[code];
        if (j && j.quotes && j.quotes[code]) {
          Object.assign(S.quotes, j.quotes);
          applyTicks();
        }
      })
      .catch(function (e) { delete S.tq[code]; D.errors.push("tquote " + code + ": " + e.message); });
  }
  /* 미보유 타점 종목 인스펙터 — 현재가·오늘 등락·젠포트 기준/목표 대비 위치 */
  function paintTargetInspector(subj) {
    var t = subj.t, px = subj.px;
    setTxt($id("inspName"), subj.name);
    setTxt($id("inspCode"), (t.code ? t.code + " · " : "") + (t.kind === "buy" ? "젠포트 매수 타점" : "젠포트 매도 타점") + (t.acct ? " · " + t.acct : ""));
    setTxt($id("inspPx"), px > 0 ? mAmt(px) + "원" : "\u2014");
    var pc = $id("inspPct");
    if (subj.pct != null) {
      pc.textContent = "오늘 " + (subj.diff != null ? mSgn(subj.diff) + "원 " : "") + "(" + fp(subj.pct, 2) + ")";
      pc.className = cls(subj.diff != null ? subj.diff : subj.pct);
    } else { pc.textContent = "오늘 \u2014"; pc.className = ""; }
    var vsBase = (t.base > 0 && px > 0) ? (px / t.base - 1) * 100 : null;
    var vsGoal = (t.goal > 0 && px > 0) ? (px / t.goal - 1) * 100 : null;
    var tiles = [
      ["기준 매수가", t.base > 0 ? mAmt(t.base) + "원" : "\u2014", ""],
      ["목표가", t.goal > 0 ? mAmt(t.goal) + "원" : "\u2014", ""],
      ["기준가 대비", vsBase == null ? "\u2014" : fp(vsBase, 2), cls(vsBase)]
    ];
    var it = $id("inspTiles");
    if (it) it.innerHTML = tiles.map(function (x) {
      return '<div class="insp-tile"><div class="k">' + x[0] + '</div><div class="v ' + x[2] + '">' + x[1] + "</div></div>";
    }).join("");
    var ip = $id("inspProg");
    if (ip) {
      if (t.base > 0 && px > 0) {
        var goalP = t.goal > 0 ? t.goal : t.base * 1.07;
        var lo = Math.min(t.base, px, goalP) * 0.995, hi = Math.max(t.base, px, goalP) * 1.005;
        var at = function (v) { return Math.max(0, Math.min(100, (v - lo) / ((hi - lo) || 1) * 100)); };
        var tail = "기준 대비 " + fp(vsBase, 2);
        if (t.goal > 0) tail += px >= t.goal ? " · 목표 돌파 " + fp((px / t.goal - 1) * 100, 1) : " · 목표까지 " + fp((t.goal / px - 1) * 100, 1);
        ip.innerHTML = '<div class="ip-bar"><i style="left:' + at(Math.min(t.base, px)).toFixed(1) + "%;width:" + Math.abs(at(px) - at(t.base)).toFixed(1) + '%"></i>'
          + '<s style="left:' + at(t.base).toFixed(1) + '%"></s><u style="left:' + at(goalP).toFixed(1) + '%"></u></div>'
          + "<span>" + esc(tail) + "</span>";
      } else ip.innerHTML = "<span>매수가·현재가 대기</span>";
    }
    var rows = [
      ["젠포트 타점", (t.kind === "buy" ? "매수 타점" : "매도 타점") + (t.acct ? " · " + t.acct : ""), ""],
      ["기준 매수가", t.base > 0 ? mAmt(t.base) + "원" : "\u2014", ""],
      ["목표가", t.goal > 0 ? mAmt(t.goal) + "원" : "\u2014", ""],
      ["손절가", t.stop > 0 ? mAmt(t.stop) + "원" : "\u2014", ""],
      ["목표 수량", t.qty > 0 ? f0(t.qty) + "주" : "\u2014", ""],
      ["현재가", px > 0 ? mAmt(px) + "원" : "\u2014", ""],
      ["오늘 등락", subj.pct == null ? "\u2014" : (subj.diff != null ? mSgn(subj.diff) + "원 " : "") + "(" + fp(subj.pct, 2) + ")", cls(subj.pct)],
      ["기준가 대비", vsBase == null ? "\u2014" : fp(vsBase, 2), cls(vsBase)],
      ["목표가 대비", vsGoal == null ? "\u2014" : fp(vsGoal, 2), cls(vsGoal)],
      ["비중", "미보유 (타점 대기)", ""]
    ];
    $id("inspRows").innerHTML = rows.map(function (r) {
      return '<div class="r"><span>' + r[0] + '</span><b class="' + r[2] + '">' + r[1] + "</b></div>";
    }).join("");
    setInspPos();
    var mb = $id("inspMemoBtn"), ab = $id("inspAlertBtn");
    if (mb) { mb.classList.toggle("on", !!S.memo[t.code]); mb.title = S.memo[t.code] ? "메모 있음" : "빠른 메모"; }
    if (ab) {
      var ca = S.calert[t.code];
      ab.classList.toggle("on", !!ca && !ca.done);
      ab.title = ca ? (mAmt(Math.abs(n0(ca.px))) + "원 " + (n0(ca.px) >= 0 ? "이상" : "이하")) : "이 가격 알림";
    }
    var mbox = $id("inspMemo");
    if (mbox && !mbox.hidden) {
      var ta = $id("inspMemoTa");
      if (ta && document.activeElement !== ta) ta.value = S.memo[t.code] || "";
    }
    drawInspChart();
    var ch = $id("inspChart");
    if (ch && ch.clientWidth < 40) setTimeout(drawInspChart, 40);
  }
  function paintInspector(force) {
    var subj = S.sel ? selSubject(S.sel) : null;
    var g = subj ? subj.g : null;
    if (!S.insp) {
      if (!force) return;
      setTxt($id("inspPx"), "\u2014");
      setTxt($id("inspPct"), "");
      var ir = $id("inspRows"); if (ir) ir.innerHTML = "";
      var it0 = $id("inspTiles"); if (it0) it0.innerHTML = "";
      var ip0 = $id("inspProg"); if (ip0) ip0.innerHTML = "";
      return;
    }
    if (!subj) { closeInspector(); return; }
    if (!g && subj.t) { paintTargetInspector(subj); return; }
    if (!g) { closeInspector(); return; }
    var wt = weightBase(), w = wt ? g.evlt / wt * 100 : 0;
    setTxt($id("inspName"), g.name);
    setTxt($id("inspCode"), (g.code ? g.code + " · " : "") + g.label + (g.n > 1 ? " · " + g.n + "행 합산" : ""));
    setTxt($id("inspPx"), mAmt(g.px) + "원");
    var pc = $id("inspPct");
    // v71 — 종목을 누르면 오늘 등락금액·등락률을 맨 위에 바로 보여 준다 (예: 오늘 -280원 (-5.04%))
    pc.textContent = g.pct == null ? "오늘 \u2014" : "오늘 " + mSgn(g.chg) + "원 (" + fp(g.pct, 2) + ")";
    pc.className = cls(g.pct == null ? g.rt : g.pct);
    var tiles = [
      ["평가금", mAmt(g.evlt) + "원", ""],
      ["평단 대비 평가손익", mSgn(g.pl) + "원", cls(g.pl)],
      ["수익률", fp(g.rt, 2), cls(g.rt)]
    ];
    var it = $id("inspTiles");
    if (it) it.innerHTML = tiles.map(function (t) {
      return '<div class="insp-tile"><div class="k">' + t[0] + '</div><div class="v ' + t[2] + '">' + t[1] + "</div></div>";
    }).join("");
    var hRow = null;
    S.hold.forEach(function (x) { if (x.code === g.code && !hRow) hRow = x; });
    var tk = rowTarget(hRow || { acct: g.acct, avg: g.avg, px: g.px, name: g.name, rt: g.rt });
    var ip = $id("inspProg");
    if (ip) {
      if (tk.tgt && g.avg > 0) {
        var lo = Math.min(g.avg, g.px, tk.tgt) * 0.995, hi = Math.max(g.avg, g.px, tk.tgt) * 1.005;
        var at = function (v) { return Math.max(0, Math.min(100, (v - lo) / ((hi - lo) || 1) * 100)); };
        ip.innerHTML = '<div class="ip-bar"><i style="left:' + at(Math.min(g.avg, g.px)).toFixed(1) + "%;width:" + Math.abs(at(g.px) - at(g.avg)).toFixed(1) + '%"></i>'
          + '<s style="left:' + at(g.avg).toFixed(1) + '%"></s><u style="left:' + at(tk.tgt).toFixed(1) + '%"></u></div>'
          + "<span>" + esc(tk.label) + "</span>";
      } else ip.innerHTML = "<span>" + esc(tk.label || "") + "</span>";
    }
    var rows = [
      ["계좌", g.label + (g.n > 1 ? " · " + g.n + "행" : ""), ""],
      ["평단가", mAmt(g.avg) + "원", ""],
      ["현재가", mAmt(g.px) + "원", ""],
      ["수량", mQty(g.qty) + (g.us ? "" : "주"), ""],
      ["매입금", mAmt(g.w) + "원", ""],
      ["평가금", mAmt(g.evlt) + "원", ""],
      ["평가손익", mSgn(g.pl) + "원 (" + fp(g.rt, 2) + ")", cls(g.pl)],
      ["오늘 등락", g.pct == null ? "\u2014" : mSgn(g.chg) + "원 (" + fp(g.pct, 2) + ")", cls(g.pct)],
      ["비중", wpct(w) + "% (주식 내 비중)", ""]
    ];
    var tmap = tradesForCode(g.code), tds = Object.keys(tmap).sort().reverse().slice(0, 3);
    tds.forEach(function (d) {
      var m = tmap[d];
      rows.push(["체결 " + d.slice(5).replace("-", "/"), (m.buy ? "매수 " + fqty(m.buy) + "주" : "") + (m.buy && m.sell ? " · " : "") + (m.sell ? "매도 " + fqty(m.sell) + "주" : ""), ""]);
    });
    var ptxt = "", gp = (S.GP || {}).genport || {};
    (gp.holdings || []).forEach(function (r) {
      if (!ptxt && normName(r["종목명"]) === normName(g.name)) ptxt = "젠포트 1번" + (r["최대보유일"] ? " · 최대보유 " + String(r["최대보유일"]).replace(/\./g, ".") : "");
    });
    if (ptxt) rows.push(["소속 포트", ptxt, ""]);
    // v80 — 신용매매: 종목 credit 필드(실제) + 계좌 단위 신용(명시/추정). 없는 대출일·만기는 지어내지 않는다.
    (g.credits || []).forEach(function (x) {
      var c = x.credit; if (!c || !c.isCredit) return;
      if (c.label) rows.push(["종목 신용구분", c.label + (c.crdTp ? " (" + c.crdTp + ")" : ""), ""]);
      if (c.loanDate) rows.push(["대출일", c.loanDate, ""]);
      if (c.expiryDate) rows.push(["만기일", c.expiryDate, ""]);
      if (c.loanAmt > 0) rows.push(["종목 융자금", mAmt(c.loanAmt) + "원", ""]);
      if (c.collateralPct > 0) rows.push(["담보비율", c.collateralPct.toFixed(2) + "%", ""]);
    });
    (g.accts || []).forEach(function (ak) {
      var ac = (S.creditAcct || {})[ak]; if (!ac || ac.kind === "none") return;
      rows.push([ac.label + (ac.kind === "explicit" ? " (실제)" : ""), (ac.kind === "estimated" ? "약 " : "") + mAmt(ac.amount) + "원", ""]);
      if (ac.kind === "explicit" && ac.interestUnpaid > 0) rows.push(["신용이자 미납", mAmt(ac.interestUnpaid) + "원", ""]);
      if (ac.collateralPct > 0) rows.push(["신용담보비율", ac.collateralPct.toFixed(2) + "%", ""]);
      if (ac.amount > 0 && ac.gross > 0) rows.push(["내 돈 vs 신용", "내 돈 " + ac.ownPct.toFixed(1) + "% · 신용 " + ac.creditPct.toFixed(1) + "%", ""]);
    });
    $id("inspRows").innerHTML = rows.map(function (r) {
      return '<div class="r"><span>' + r[0] + '</span><b class="' + r[2] + '">' + r[1] + "</b></div>";
    }).join("");
    setInspPos();
    var mb = $id("inspMemoBtn"), ab = $id("inspAlertBtn");
    if (mb) { mb.classList.toggle("on", !!S.memo[g.code]); mb.title = S.memo[g.code] ? "메모 있음" : "빠른 메모"; }
    if (ab) {
      var ca = S.calert[g.code];
      ab.classList.toggle("on", !!ca && !ca.done);
      ab.title = ca ? (mAmt(Math.abs(n0(ca.px))) + "원 " + (n0(ca.px) >= 0 ? "이상" : "이하")) : "이 가격 알림";
    }
    var mbox = $id("inspMemo");
    if (mbox && !mbox.hidden) {
      var ta = $id("inspMemoTa");
      if (ta && document.activeElement !== ta) ta.value = S.memo[g.code] || "";
    }
    drawInspChart();
    var ch = $id("inspChart");
    if (ch && ch.clientWidth < 40) setTimeout(drawInspChart, 40);
  }
  var SORTS = [["base", "기본"], ["ev", "평가금↓"], ["rt", "수익률↓"], ["pl", "손익금↓"]];
  function cycleSort() {
    var i = 0;
    SORTS.forEach(function (s, k) { if (s[0] === S.sort) i = k; });
    var nx = SORTS[(i + 1) % SORTS.length];
    S.sort = nx[0]; S.sortDir = -1;
    paintRows();
  }
  function setQuery(v) {
    S.query = String(v == null ? "" : v);
    paintRows();
    paintBar();
  }
  function openFind(on) {
    var box = $id("findBox");
    if (!box) return;
    box.hidden = !on;
    $id("thBar").classList.toggle("searching", on);
    if (on) setTimeout(function () { var q = $id("q"); if (q) q.focus(); }, 0);
    else { var q2 = $id("q"); if (q2) q2.value = ""; setQuery(""); }
  }
  function setBars(v) {
    S.bars = v;
    S.mode = "stock";
    S.chartSig = "";
    drawChart(true);
    if (S.sel) { if (S.bars === "day") loadCandles(S.sel); else loadIntraday(S.sel, true); }
  }
  /* 파일을 다시 읽은 뒤 화면 전체를 한 번 그린다 — boot · 손 새로고침 · 60초 자동 새로고침이 같이 쓴다. */
  function renderAll() {
    build();
    paintTapeStatic();
    paintTotal(); paintAccts(); paintToday(); paintRows(); paintCash();
    paintPl();
    drawChart(true); paintGp(); paintBar();
    if (S.SEO) paintSeo();
    if (S.NOTES) paintFeed();
    if (S.LOT) paintLot();
    paintInspector();
    paintInsights();
    paintHome(true);
    updateAlertBadge();
  }
  function partialKw(j) {
    if (!j) return true;
    if (j.partial === true) return true;
    var hasHold = false;
    for (var i = 0; i < S.hold.length; i++) if (S.hold[i].acct === "kiwoom" || S.hold[i].acct === "isa") { hasHold = true; break; }
    if (!hasHold) return false;
    var k = j.kiwoom || {}, i2 = j.kiwoom_isa || {};
    return !(k.stocks || []).length && !(i2.stocks || []).length;   // 14:16 이후 반복된 '빈 잔고 덮어쓰기'
  }
  /* ── 경량 data.json + 지연 아카이브(data-archive.json) ─────────────────
     첫 화면은 최근 창(스냅샷 7일·체결 30일)만으로 그린 뒤, 과거분을 받아 합쳐 다시 그린다. */
  var ARC = { state: 0, data: null };
  function applyArchive() {
    if (!ARC.data || !S.payload) return;
    var arc = ARC.data, p = S.payload;
    ["snapshots", "kw_cash_series", "kw_live_series", "kw_isa_live_series"].forEach(function (k) {
      var cur = p[k] || [], seen = {}, old = [];
      cur.forEach(function (x) { seen[x.ts] = 1; });
      (arc[k] || []).forEach(function (x) { if (!seen[x.ts]) old.push(x); });
      if (old.length) p[k] = old.concat(cur);
    });
    var tr = p.trades || [], ts = {}, otr = [];
    tr.forEach(function (x) { ts[x.id] = 1; });
    (arc.trades || []).forEach(function (x) { if (!ts[x.id]) otr.push(x); });
    if (otr.length) p.trades = tr.concat(otr);
  }
  function loadArchive() {
    if (ARC.state || !S.payload || !S.payload.archive) return;
    ARC.state = 1;
    MC.fetchJSON("data-archive.json")
      .then(function (j) {
        if (!j) { ARC.state = 0; return; }
        ARC.data = j; ARC.state = 2;
        applyArchive();
        renderAll();
      })
      .catch(function () { ARC.state = 0; });
  }
  function scheduleArchive() {
    if (ARC.state || !S.payload || !S.payload.archive) return;
    setTimeout(function () {
      if (window.requestIdleCallback) requestIdleCallback(loadArchive, { timeout: 2500 });
      else loadArchive();
    }, 400);
  }
  function refreshNow(quiet) {
    var b = $id("btnRefresh");
    if (b && !quiet) {
      b.classList.add("spin");
      setTimeout(function () { b.classList.remove("spin"); }, 620);
    }
    // B14 — 큰 파일은 HTTP 재검증(ETag)으로 받는다. v75 — kiwoom_live.json 은
    //   GitHub Pages CDN 지연(1~3분)을 피해 raw.githubusercontent.com 과 updated_at 을 비교해 최신본을 쓴다.
    Promise.all([getJSONReval("data.json"), getJSONReval("kiwoom_live.json"), getJSON("genport_live.json"),
      getJSONReval("data-series.json")])
      .then(function (r) {
        if (r[0]) S.payload = r[0];
        if (r[3]) S.series = r[3];
        if (S.payload && S.series) { try { MC.mergeDataSeries(S.payload, S.series); } catch (e) { MC.warn("mergeDataSeries", e); } }
        if (r[1] && !partialKw(r[1])) S.KW = r[1];
        if (r[2]) S.GP = r[2];
        if (NT.on && r[1]) ntApplyKw(r[1]);   // 새로고침이 이미 읽은 잔고로 체결 감지(추가 다운로드 없음)
        // v75 — 파일 시각이 하나도 안 바뀌었으면 전체 재렌더를 건너뛴다(60초마다 화면 들썩·렉 방지).
        var sig = fileSig();
        if (sig !== S.fileSig) {
          S.fileSig = sig;
          applyArchive();                    // 매분 새 data.json 으로 갈아도 합쳐 둔 과거분이 유지되게
          renderAll();
          scheduleArchive();
          if (S.sel) { if (S.bars === "day") loadCandles(S.sel, true); else loadIntraday(S.sel, true); }
        }
        poll();
      });
  }
  function fileSig() {
    return [S.payload && S.payload.updated_at, S.KW && S.KW.updated_at, S.GP && S.GP.updated_at, S.series && S.series.updated_at].join("|");
  }
  function setPv(on) {
    S.pv = !!on;
    MC.pvSet(S.pv);
    var b = $id("btnPv");
    if (b) {
      b.classList.toggle("on", S.pv);
      b.setAttribute("aria-pressed", S.pv ? "true" : "false");
    }
    var tp = $id("thumbPv");
    if (tp) {
      tp.classList.toggle("on", S.pv);
      tp.setAttribute("aria-pressed", S.pv ? "true" : "false");
    }
    repaint();
  }
  function repaint() {
    paintRows();
    applyTicks();
    drawChart(true);
    paintCoin(); drawBtcMini(); tapeBtc(); if (S.NOTES) paintFeed(); if (S.LOT) paintLot();
    paintInspector(true);
    paintInsights();
    paintHome(true);
  }
  function onKey(e) {
    var t = e.target || {}, tag = String(t.tagName || "").toUpperCase();
    var typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || t.isContentEditable;
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === "Escape") {
      e.preventDefault();
      var hb = $id("helpBox"); if (hb && !hb.hidden) { hb.hidden = true; return; }
      if (S.sheet) { bsheetClose(); return; }
      if (S.insp) { closeSheet(); return; }
      if (S.zoom) { S.zoom = null; S.chartSig = ""; drawChart(true); return; }
      resetAll();
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey || typing) return;
    var k = String(e.key || "").toLowerCase();
    if (e.key === "?") { e.preventDefault(); openHelp(); return; }
    if (S.gPending && /^[1-4]$/.test(k)) { e.preventDefault(); S.gPending = false; setSeg(["home", "chart", "hold", "gp"][+k - 1]); return; }
    if (k === "g") { e.preventDefault(); S.gPending = true; setTimeout(function () { S.gPending = false; }, 900); return; }
    if (/^[1-7]$/.test(k)) { e.preventDefault(); setRng(["today", "1w", "1m", "3m", "6m", "1y", "all"][+k - 1]); return; }
    if (k === "p" || k === "m") { e.preventDefault(); setPv(!S.pv); }
    else if (k === "r") { e.preventDefault(); refreshNow(); }
    else if (k === "/") { e.preventDefault(); if (mob()) setSeg("hold"); openFind(true); }
    else if (k === "t") { e.preventDefault(); toggleTheme(); }
    else if (k === "[") { e.preventDefault(); inspStep(-1); }
    else if (k === "]") { e.preventDefault(); inspStep(1); }
    else if (k === "b") { e.preventDefault(); toggleHeatmap(); }
    else if (k === "n") { e.preventDefault(); openAlertSheet(); }
    else if (k === "j" || k === "k") { e.preventDefault(); keyMove(k === "j" ? 1 : -1); }
    else if (k === "enter" || e.key === "Enter") { if (S.keySel && selGroup(S.keySel)) { e.preventDefault(); selectStock(S.keySel); } }
  }
  var VW = "money.view.v1", SGK = "money.seg.v1", THK = "money.theme", MOK = "money.memo.v1",
    CAK = "money.calert.v1", SEEN = "money.seen.v1";
  function mob() { try { return matchMedia("(max-width:900px)").matches; } catch (e) { return innerWidth <= 900; } }

  /* ── B1 · 보기 모드(한눈에 | 전체) ────────────────────────────── */
  function setView(v, quiet) {
    S.view = v === "all" ? "all" : "glance";
    var app = document.querySelector(".app");
    if (app) app.classList.toggle("view-all", S.view === "all");
    document.documentElement.classList.toggle("view-all", S.view === "all");
    document.body.classList.toggle("view-all", S.view === "all");
    var bs = $id("modeSw").querySelectorAll("button");
    for (var i = 0; i < bs.length; i++) {
      var on = bs[i].dataset.view === S.view;
      bs[i].classList.toggle("on", on);
      bs[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
    try { localStorage.setItem(VW, S.view); } catch (e) {}
    syncUrl();
    if (!quiet) {
      try { if (S.view === "glance") window.scrollTo(0, 0); else window.scrollTo(0, 0); } catch (e) {}
      setTimeout(function () {
        S.chartSig = ""; drawChart(true); drawBtcMini(); paintCd();
        moveSegInk();
        if (S.view === "all") { paintHeatmap(); drawHomeSpark(); }
        if (S.seg === "home") paintHome(true);
      }, 0);
    }
  }
  function setSeg(sg, quiet) {
    if (sg === "seo" || sg === "chart" && false) sg = "home";
    var order = ["home", "chart", "hold", "gp"];
    S.seg = order.indexOf(sg) >= 0 ? sg : "home";
    var app = document.querySelector(".app");
    if (app) app.setAttribute("data-seg", S.seg);
    var bs = $id("segTabs").querySelectorAll("button");
    for (var i = 0; i < bs.length; i++) {
      var on = bs[i].dataset.seg === S.seg;
      bs[i].classList.toggle("on", on);
      bs[i].setAttribute("aria-selected", on ? "true" : "false");
    }
    moveSegInk();
    try { localStorage.setItem(SGK, S.seg); } catch (e) {}
    if (!quiet) { pushNav(); animateSeg(); }
    setTimeout(function () {
      S.chartSig = "";
      if (S.seg === "chart" || S.seg === "hold") drawChart(true);
      if (S.seg === "gp") { drawBtcMini(); paintGp(); }
      if (S.seg === "hold") { paintRows(); if (S.hmapOn) paintHeatmap(); }
      if (S.seg === "home") { paintHome(true); moveSegInk(); }
      loadVisibleSparks();
    }, 0);
  }
  function syncUrl() {
    try {
      var u = urlState();
      history.replaceState(history.state || null, "", u);
      sessionStorage.setItem("money.acc", S.filter);
      sessionStorage.setItem("money.rng", S.rng);
      sessionStorage.setItem("money.seg", S.seg);
      sessionStorage.setItem("money.view", S.view);
    } catch (e) {}
  }
  function applyTheme(t, quiet) {
    t = t === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    document.documentElement.style.background = t === "light" ? "#F3F4F7" : "#101012";
    var m = $id("metaTheme");
    if (m) m.setAttribute("content", t === "light" ? "#F3F4F7" : "#101012");
    MC.themeSet(t);
    if (!quiet) { S.chartSig = ""; drawChart(true); drawBtcMini(); }
  }
  function toggleTheme() { applyTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light"); }

  /* ── M30 · 첫 로딩 스켈레톤(실제 행 높이·열을 그대로 쓴다) ──────── */
  function paintSkeleton() {
    var box = $id("rows");
    if (!box) return;
    var h = "";
    for (var i = 0; i < 7; i++) {
      h += '<div class="row skrow"><div class="c nm"></div><div class="c av"></div><div class="c px"></div>'
        + '<div class="c td"></div><div class="c rt"></div><div class="c ev"></div><div class="c wt"></div></div>';
    }
    box.innerHTML = h;
    box.classList.add("sk");
    setTxt($id("chSub"), "불러오는 중…");
  }
  /* ── B6 · B12 · 현금/예수금 · 잔고 미수신 경고 바 ──────────────── */
  function dayKey() { var t = kst(); return t.getFullYear() + "-" + p2(t.getMonth() + 1) + "-" + p2(t.getDate()); }
  function seenCodes() {
    try { var j = JSON.parse(localStorage.getItem(SEEN) || "{}"); return j.d === dayKey() ? (j.codes || []) : []; }
    catch (e) { return []; }
  }
  function rememberCodes() {
    var codes = [];
    S.hold.forEach(function (h) { if (h.acct === "kiwoom" || h.acct === "isa") codes.push(h.code); });
    if (!codes.length) return;
    try { localStorage.setItem(SEEN, JSON.stringify({ d: dayKey(), codes: codes })); } catch (e) {}
  }
  function paintCash() {
    var bar = $id("cashBar");
    if (!bar) return;
    bar.hidden = false;
    if (!S.payload) { bar.innerHTML = "<span>예수금 —</span>"; return; }
    var L = S.payload.latest || {};
    var keys = S.filter === "all" ? ["kiwoom", "kiwoom_isa", "toss", "mirae"] : [PSKEY[S.filter] || S.filter];
    var cash = 0;
    keys.forEach(function (k) {
      var a = L[k] || {};
      cash += n0(a.d2_deposit_krw != null ? a.d2_deposit_krw : a.cash_krw);
    });
    var stock = S.filter === "all" ? S.holdSum : (S.filter === "okx" ? 0 : acctHoldSum(S.filter));
    var coin = S.filter === "all" ? n0(S.byAcct.okx) : (S.filter === "okx" ? n0(S.byAcct.okx) : 0);
    var netCash = S.filter === "all" ? Math.round(S.tot - stock - coin) : Math.round((S.byAcct[S.filter] || 0) - stock);
    if (!isFinite(netCash)) netCash = Math.round(cash);
    var seen = seenCodes(), dead = [];
    [["kiwoom", "키움"], ["kiwoom_isa", "ISA"]].forEach(function (p) {
      var a = L[p[0]] || {};
      var dep = n0(a.d2_deposit_krw != null ? a.d2_deposit_krw : a.cash_krw);
      // 빈 잔고 덮어쓰기: 종목 0인데 D+2 예수금보다 총액이 작다 — 전량 매도로 정말 0종목이면 같아진다
      var broken = n0(a.total_est_krw) < dep - 1;
      if (broken && !((a.stocks || []).length) && seen.length) dead.push(p[1]);
    });
    S.deadAccts = dead;
    var warnSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 9.5v5M12 17.5h.01"/></svg>';
    var warn = dead.length ? '<span class="warn">' + warnSvg + dead.join("·") + " 잔고 미수신</span>" : "";
    var dot = dead.length ? "" : '<span class="okdot"></span>';
    var cashHead = netCash < 0 ? "미수/차입" : "예수금(D+2)";
    // v81 — 금액과 '원'을 한 덩어리로(예: '6,527,372원'). flex gap(4px)이 숫자와 '원' 사이에 끼어
    //   '6,527,372 원'처럼 벌어지던 표기를 '오늘 순수 수익 +668,675원'과 통일한다.
    bar.innerHTML = "<span>" + dot + cashHead + " <b>" + mAmt(netCash) + '원</b></span><span class="sepv"></span>'
      + "<span>주식 <b>" + mAmt(stock) + '원</b></span><span class="sepv"></span>'
      + "<span>코인 <b>" + mAmt(coin) + '원</b></span><span class="sepv"></span>'
      + "<span>오늘 순수 수익 <b id=\"cbPl\" class=\"pl num\">—</b></span>" + warn;
    bar.title = "예수금 = D+2 추정예수금 합계 · 주식 평가금 + 코인 + 예수금 = "
      + (S.filter === "all" ? "총자산 " : (ACCT[S.filter] || {}).label + " 총자산 ") + mAmt(accTot()) + "원 (index.html과 같은 기준)";
    var bd = $id("dataBadge");
    if (bd) {
      setTxt(bd, S.staleToday ? "기준 지연" : (dead.length ? "잔고 미수신" : (NET.fail >= 2 ? "오프라인" : "실시간")));
      bd.className = "dbadge" + ((dead.length || NET.fail >= 2 || S.staleToday) ? " warn" : "");
    }
  }
  var NET = { fail: 0, since: 0, timer: null };
  function netFail(msg) {
    NET.fail++;
    D.errors.push("quote: " + msg);
    if (NET.fail < 2) return;
    if (!NET.since) NET.since = Date.now();
    var bar = $id("offBanner");
    if (bar) bar.hidden = false;
    var pill = document.querySelector(".pill");
    if (pill) pill.classList.add("off");
    if (!NET.timer) NET.timer = setInterval(paintOff, 1000);
    paintOff();
  }
  function netOk() {
    NET.fail = 0; NET.since = 0;
    var bar = $id("offBanner");
    if (bar) bar.hidden = true;
    var pill = document.querySelector(".pill");
    if (pill) pill.classList.remove("off");
    if (NET.timer) { clearInterval(NET.timer); NET.timer = null; }
  }
  function paintOff() {
    var m = $id("offMin");
    if (m && NET.since) setTxt(m, String(Math.max(0, Math.round((Date.now() - NET.since) / 60000))));
  }
  /* ── B13 · BroadcastChannel — 다른 탭(index.html)과 시세 공유 ──── */
  function bcInit() {
    try {
      if (!("BroadcastChannel" in window)) return;
      S.bc = new BroadcastChannel("money-quotes-v1");
      S.bc.onmessage = function (ev) {
        var d = ev.data || {};
        if (d.type !== "quotes" || !d.quotes || !d.at || d.at <= (S.bcAt || 0)) return;
        S.bcAt = d.at;
        Object.assign(S.quotes, d.quotes);
        if (d.us) Object.assign(S.us, d.us);
        if (d.idx) S.idx = d.idx;
        if (d.fx) S.fx = d.fx;
        applyTicks();
      };
    } catch (e) {}
  }
  function bcSend() {
    if (!S.bc) return;
    try { S.bc.postMessage({ type: "quotes", at: Date.now(), quotes: S.quotes, us: S.us, idx: S.idx, fx: S.fx }); }
    catch (e) {}
  }
  /* ── M32 · 종목 메모 · 이 가격 알림 ──────────────────────────── */
  function loadStore() {
    try { var _mo = JSON.parse(localStorage.getItem(MOK) || "{}"); S.memo = (_mo && typeof _mo === "object" && !Array.isArray(_mo)) ? _mo : {}; } catch (e) { S.memo = {}; }
    try { var _ca = JSON.parse(localStorage.getItem(CAK) || "{}"); S.calert = (_ca && typeof _ca === "object" && !Array.isArray(_ca)) ? _ca : {}; } catch (e) { S.calert = {}; }
  }
  function saveMemo() { try { localStorage.setItem(MOK, JSON.stringify(S.memo)); } catch (e) {} }
  function saveCalert() { try { localStorage.setItem(CAK, JSON.stringify(S.calert)); } catch (e) {} }
  function setCalert(code, pct) {
    var sj = selSubject(code);
    if (!sj || !(sj.px > 0)) return;
    var px = Math.round(sj.px * (1 + pct / 100));
    S.calert[code] = { px: pct >= 0 ? px : -px, at: Date.now(), done: false };
    saveCalert();
    ntToast("tgt", "가격 알림 설정", sj.name + " " + mAmt(px) + "원 " + (pct >= 0 ? "이상" : "이하") + " · 켜져 있는 동안 알려 드립니다");
    paintInspector();
  }
  function checkCalert() {
    var fired = 0;
    function hit(code, nm, px) {
      var a = S.calert[code];
      if (!a || a.done || !(px > 0)) return;
      var tgt = Math.abs(n0(a.px)), up = n0(a.px) >= 0;
      if (up ? px >= tgt : px <= tgt) {
        a.done = true; fired++;
        ntFire(up ? "tgt" : "sell", "[가격 알림] " + nm,
          mAmt(px) + "원 · 목표 " + mAmt(tgt) + "원 " + (up ? "이상" : "이하"), "ca-" + code);
      }
    }
    S.hold.forEach(function (h) { hit(h.code, String(h.name).replace(/^\*/, ""), h.px); });
    // 미보유 타점 종목의 가격 알림도 5초 시세로 확인한다.
    gpTargetCodes().forEach(function (code) {
      if (S.hold.some(function (h) { return h.code === code; })) return;
      var q = S.quotes[code], px = q && n0(q.price);
      if (!(px > 0)) return;
      var t = gpTargetInfo(code), nm = (t && t.name) || q.name || code;
      hit(code, nm, px);
    });
    if (fired) saveCalert();
  }
  /* ── M28 · M29 · 인스펙터 안 150px 차트 · 이전/다음 종목 ────────── */
  function inspList() { return visibleHold(); }
  function inspIdx() {
    var list = inspList();
    for (var k = 0; k < list.length; k++) if (list[k].code === S.sel) return k;
    return -1;
  }
  function setInspPos() {
    var i = inspIdx(), n = inspList().length;
    setTxt($id("inspPos"), i >= 0 ? (i + 1) + " / " + n : "—");
    var pv = $id("inspPrev"), nx = $id("inspNext");
    if (pv) pv.disabled = i <= 0;
    if (nx) nx.disabled = i < 0 || i >= n - 1;
  }
  function inspStep(d) {
    var list = inspList(), i = inspIdx();
    if (i < 0) return;
    var j = Math.max(0, Math.min(list.length - 1, i + d));
    if (j !== i) selectStock(list[j].code);
  }
  function drawInspChart() {
    var svg = $id("inspChart");
    if (!svg || !S.insp || !S.sel) return;
    if (typeof svg.clientWidth !== "number" || svg.clientWidth < 40) return;
    var W0 = svg.clientWidth, H0 = svg.clientHeight || 150;
    svg.innerHTML = "";
    svg.setAttribute("viewBox", "0 0 " + W0 + " " + H0);
    var c = S.candleCache[S.sel], rows = (c && c.day) ? c.day.slice(-45) : [];
    if (rows.length < 3) {
      var t0 = el("text", { x: W0 / 2, y: H0 / 2, fill: "#8A9099", "font-size": 11, "text-anchor": "middle" });
      t0.textContent = "차트 불러오는 중";
      svg.appendChild(t0);
      return;
    }
    var sj = selSubject(S.sel), px = sj ? sj.px : 0;
    var closes = rows.map(function (r) { return n0(r[4]); });
    if (px > 0) closes[closes.length - 1] = px;   // 마지막 점은 5초 시세로
    var hi = Math.max.apply(null, closes), lo = Math.min.apply(null, closes);
    var plan = levelPlan(S.sel, hi, lo, closes[closes.length - 1]);
    if (plan) { hi = plan.hi; lo = plan.lo; }
    var span = (hi - lo) || hi * 0.01;
    hi += span * 0.06; lo -= span * 0.06;
    var pad = { l: 6, r: 54, t: 12, b: 12 };
    var pw = W0 - pad.l - pad.r, step = pw / Math.max(1, rows.length - 1);
    var X = function (i) { return pad.l + step * i; };
    var Y = function (v) { return pad.t + (1 - (v - lo) / (hi - lo)) * (H0 - pad.t - pad.b); };
    var d = "";
    closes.forEach(function (v, i) { d += (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1); });
    svg.appendChild(el("path", { d: d, fill: "none", stroke: "#3C8CFF", "stroke-width": 1.4, "stroke-linejoin": "round" }));
    if (plan) paintLevels(svg, plan, Y, pad, W0, H0);
    var lv = closes[closes.length - 1];
    svg.appendChild(el("circle", { cx: X(rows.length - 1), cy: Y(lv), r: 2.6, fill: "#C9DBFF" }));
  }
  /* ── M33 · 당겨서 새로고침 ──────────────────────────────────── */
  function bindPull() {
    var y0 = null, ind = null, armed = false;
    function hint(on, txt) {
      if (!ind) {
        ind = document.createElement("div");
        ind.className = "pullind";
        document.body.appendChild(ind);
      }
      ind.textContent = txt || "";
      ind.classList.toggle("on", !!on);
    }
    document.addEventListener("touchstart", function (e) {
      if (!mob() || e.touches.length !== 1) { y0 = null; return; }
      var sc = window.pageYOffset || document.documentElement.scrollTop || 0;
      y0 = sc > 0 ? null : e.touches[0].clientY;
      armed = false;
    }, { passive: true });
    document.addEventListener("touchmove", function (e) {
      if (y0 == null) return;
      var dy = e.touches[0].clientY - y0;
      if (dy < 8) return;
      armed = dy > 62;
      hint(dy > 24, armed ? "놓으면 새로고침" : "↓ 당겨서 새로고침");
    }, { passive: true });
    document.addEventListener("touchend", function () {
      hint(false);
      if (armed) refreshNow();
      y0 = null; armed = false;
    }, { passive: true });
  }
  /* ── M7 · 안드로이드 뒤로가기 = 인스펙터만 닫기 ───────────────── */
  function closeByBack(fn) {
    if (S.pushed) { S.pushed = false; try { history.back(); } catch (e) {} }
    fn();
  }
  /* M32 — 목표가 % 프리셋(4개)을 시트에 붙인다 */
  function initInspMemo() {
    var box = $id("inspMemo");
    if (!box || box.querySelector(".pre")) return;
    var row = document.createElement("div");
    row.className = "row2 pre";
    [["+3%", 3], ["+5%", 5], ["+7%", 7], ["-3%", -3]].forEach(function (p) {
      var b = document.createElement("button");
      b.textContent = p[0] + " 알림";
      b.dataset.pct = p[1];
      b.addEventListener("click", function () { if (S.sel) setCalert(S.sel, p[1]); });
      row.appendChild(b);
    });
    box.insertBefore(row, box.firstChild);
  }
  /* M28 — 시트 헤더·핸들을 아래로 쓸어 닫기, 좌우로 쓸어 이전/다음 종목 */
  function bindInspSwipe() {
    var insp = $id("insp");
    if (!insp) return;
    var targets = [$id("inspGrab"), insp.querySelector(".insp-h"), $id("inspNav")];
    targets.forEach(function (t) {
      if (!t) return;
      var x0 = 0, y0 = 0, act = false;
      t.addEventListener("touchstart", function (e) {
        if (!mob() || e.touches.length !== 1) return;
        x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; act = true;
      }, { passive: true });
      t.addEventListener("touchmove", function (e) {
        if (!act) return;
        var dx = e.touches[0].clientX - x0, dy = e.touches[0].clientY - y0;
        if (dy > 48 && Math.abs(dy) > Math.abs(dx)) { act = false; closeSheet(); return; }
        if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) { act = false; inspStep(dx < 0 ? 1 : -1); }
      }, { passive: true });
      t.addEventListener("touchend", function () { act = false; }, { passive: true });
    });
  }


  /* ══ v43 · 인사이트 · 홈 · 시트 · 제스처 · 내비게이션 ═════════════════ */
  function savePrefs() {
    try {
      localStorage.setItem("money.hf.v1", JSON.stringify(S.hfilter || {}));
      localStorage.setItem("money.cols.v1", JSON.stringify(S.cols || {}));
    } catch (e) {}
  }
  function loadPrefs() {
    try { var hf = JSON.parse(localStorage.getItem("money.hf.v1") || "{}"); if (hf && typeof hf === "object" && !Array.isArray(hf)) S.hfilter = hf; } catch (e) {}
    delete S.hfilter.dom; delete S.hfilter.us;   // v51 — 저장된 옛 국내/해외 토글이 보이지 않는 필터로 남지 않게
    try { var cl = JSON.parse(localStorage.getItem("money.cols.v1") || "null"); if (cl && typeof cl === "object" && !Array.isArray(cl)) S.cols = cl; } catch (e) {}
    try {
      if (localStorage.getItem("money.hview.v1") === "hmap") {
        S.hmapOn = true;
        var app = document.querySelector(".app"); if (app) app.classList.add("hmap-on");
        var hb = $id("hmap"); if (hb) hb.classList.add("on");
        var b = $id("btnView"); if (b) b.textContent = "표";
      }
    } catch (e) {}
  }
  function ntLogs() {
    try {
      var v = JSON.parse(localStorage.getItem("money.ntlog.v1") || "[]");
      return Array.isArray(v) ? v.filter(function (x) { return x && typeof x === "object"; }) : [];
    } catch (e) { return []; }
  }
  function ntLogPush(kind, title, body) {
    var l = ntLogs();
    l.unshift({ k: kind, t: title, b: body, a: Date.now(), r: false });
    l = l.slice(0, 60);
    try { localStorage.setItem("money.ntlog.v1", JSON.stringify(l)); } catch (e) {}
    updateAlertBadge();
    if (S.sheet === "alert") openAlertSheet(true);
  }
  function updateAlertBadge() {
    var b = $id("alertBadge"); if (!b) return;
    var n = ntLogs().filter(function (x) { return !x.r; }).length;
    b.hidden = !n;
    b.textContent = n > 9 ? "9+" : String(n);
  }

  /* ── 시트 ── */
  function bsheetOpen(name, title, html, onBody, keep) {
    var sc = $id("bsScrim"), sh = $id("bsheet");
    if (!sh) return;
    var was = S.sheet;
    S.sheet = name;
    setTxt($id("bsTitle"), title);
    $id("bsBody").innerHTML = html;
    $id("bsBody").scrollTop = 0;
    if (onBody) onBody($id("bsBody"));
    sh.hidden = false; sc.hidden = false;
    void sh.offsetWidth;
    sc.classList.add("on"); sh.classList.add("on");
    if (!keep && !was && !S.restoring && !S.sheetPushed) {
      try { history.pushState({ sheet: name, m: 1 }, "", urlState()); S.sheetPushed = true; } catch (e) {}
    }
  }
  function bsheetClose(fromPop) {
    S.sheet = null;
    var sc = $id("bsScrim"), sh = $id("bsheet");
    if (sc) sc.classList.remove("on");
    if (sh) sh.classList.remove("on");
    setTimeout(function () {
      if (S.sheet) return;
      if (sh) sh.hidden = true;
      if (sc) sc.hidden = true;
    }, 230);
    if (fromPop) { S.sheetPushed = false; return; }
    if (S.sheetPushed) { S.sheetPushed = false; S.ignorePop = true; try { history.back(); } catch (e) {} }
  }
  function openAccSheet() {
    var html = '<button class="bs-item' + (S.filter === "all" ? " on" : "") + '" data-acc="all"><span class="bi-chk">' + (S.filter === "all" ? "✓" : "") + '</span><span class="bi-l"><span class="bi-t">전체 ' + ORD.length + '계좌</span><span class="bi-s">모든 계좌 합산</span></span><span class="bi-v">' + mAmt(S.tot) + '원</span></button>';
    ORD.forEach(function (k) {
      var v = S.byAcct[k] || 0, t = todayOf(k), w = S.tot ? v / S.tot * 100 : 0;
      html += '<button class="bs-item' + (S.filter === k ? " on" : "") + '" data-acc="' + k + '"><span class="bi-chk">' + (S.filter === k ? "✓" : "") + '</span><span class="bi-l"><span class="bi-t">' + esc(ACCT[k].label) + '</span><span class="bi-s">오늘 ' + fp(t.pct, 2) + ' · 비중 ' + w.toFixed(1) + '%</span></span><span class="bi-v ' + cls(t.krw) + '">' + mAmt(v) + '원</span></button>';
    });
    html += '<div class="bs-note">계좌를 고르면 홈·보유·차트가 이 계좌 기준으로 바뀝니다.</div>';
    bsheetOpen("acc", "계좌 선택", html);
  }
  function openActionSheet(code) {
    var g = selGroup(code); if (!g) return;
    S.sheetCode = code;
    var html = '<div class="bs-sec">' + esc(g.name) + ' · ' + esc(g.code || "") + ' · ' + esc(g.label) + '</div>'
      + '<button class="bs-item" data-act="chart"><span class="bi-l"><span class="bi-t">차트 보기</span><span class="bi-s">일봉 · 평단선 · 목표선</span></span></button>'
      + '<button class="bs-item" data-act="memo"><span class="bi-l"><span class="bi-t">메모</span><span class="bi-s">' + (S.memo[code] ? "메모 있음" : "이 기기에 저장") + '</span></span></button>'
      + '<button class="bs-item" data-act="alert3"><span class="bi-l"><span class="bi-t">가격 알림 +3%</span><span class="bi-s">' + mAmt(Math.round(g.px * 1.03)) + '원 이상</span></span></button>'
      + '<button class="bs-item" data-act="alert5"><span class="bi-l"><span class="bi-t">가격 알림 +5%</span><span class="bi-s">' + mAmt(Math.round(g.px * 1.05)) + '원 이상</span></span></button>'
      + '<button class="bs-item" data-act="alert7"><span class="bi-l"><span class="bi-t">가격 알림 +7%</span><span class="bi-s">' + mAmt(Math.round(g.px * 1.07)) + '원 이상</span></span></button>'
      + '<button class="bs-item" data-act="copy"><span class="bi-l"><span class="bi-t">종목 코드 복사</span><span class="bi-s">' + esc(g.code || "") + '</span></span></button>'
      + '<a class="bs-item" href="index.html?code=' + encodeURIComponent(g.code || "") + '"><span class="bi-l"><span class="bi-t">상세보기</span><span class="bi-s">index.html 새 화면</span></span></a>';
    bsheetOpen("action", "빠른 작업", html);
  }
  function settingsHtml() {
    // v51 — 국내/해외는 보유 표의 [전체|국내|해외] 칩으로 옮겼다(여기 있던 같은 필터는 중복이었다)
    var hf = [["up", "수익 중"], ["down", "손실 중"], ["isa", "ISA"], ["pen", "연금(토스·미래)"]];
    var cols = [["avg", "평단"], ["px", "현재가"], ["pct", "오늘"], ["rt", "수익률"], ["ev", "평가금"], ["wt", "비중"]];
    return '<div class="bs-sec">필터</div><div class="bs-grid">' + hf.map(function (x) {
        return '<button class="bs-btn ' + (S.hfilter[x[0]] ? "on" : "") + '" data-hf="' + x[0] + '">' + x[1] + "</button>";
      }).join("") + "</div>"
      + '<div class="bs-sec">열 선택</div><div class="bs-grid">' + cols.map(function (x) {
        return '<button class="bs-btn ' + ((!S.cols || S.cols[x[0]] !== false) ? "on" : "") + '" data-col="' + x[0] + '">' + x[1] + "</button>";
      }).join("") + "</div>"
      + '<div class="bs-note">정렬은 표 헤더(평단·현재가·오늘·수익률·평가금·비중)를 눌러 바꿉니다. 설정은 이 기기에 저장됩니다.</div>';
  }
  function openSettingsSheet(keep) { bsheetOpen("settings", "필터 · 열 설정", settingsHtml(), null, !!keep); }
  function sparkSvg(vals, w, h, col) {
    if (!vals.length) return "";
    var mx = Math.max.apply(null, vals), mn = Math.min.apply(null, vals), sp = (mx - mn) || 1;
    var d = vals.map(function (v, i) {
      var x = 4 + i * (w - 8) / Math.max(1, vals.length - 1);
      var y = h - 4 - (v - mn) / sp * (h - 8);
      return (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    }).join("");
    return '<svg width="100%" height="' + h + '" viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="none" role="img"><path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="1.7" stroke-linejoin="round"/></svg>';
  }
  function openJournalSheet(idx) {
    if (!S.NOTES) { bsheetOpen("journal", "방글이 작업일지", '<div class="bs-note">불러오는 중…</div>', null, S.sheet === "journal"); return; }
    var all = S.NOTES.notes || [];
    if (idx == null || !all[idx]) {
      var cats = [["all", "전체"], ["stock", "주식"], ["crypto", "코인"], ["seo", "SEO"], ["lottery", "복권"], ["system", "시스템"], ["briefing", "브리핑"]];
      var catName = NCAT;
      var html = '<div class="bs-sec" style="display:flex;gap:5px;flex-wrap:wrap">' + cats.map(function (c) {
        return '<button class="bs-btn ' + (S.jFilter === c[0] ? "on" : "") + '" style="min-height:38px;padding:0 9px;font-size:12px" data-jcat="' + c[0] + '">' + c[1] + "</button>";
      }).join("") + "</div>";
      var filtered = [];
      all.forEach(function (n, i) { if (S.jFilter === "all" || noteCat(n) === S.jFilter) filtered.push({ n: n, i: i }); });
      html += '<div class="bs-sec">' + (S.jFilter === "all" ? "전체" : esc(catName[S.jFilter] || S.jFilter)) + " " + filtered.length + "건</div>";
      filtered.slice(0, 60).forEach(function (o) {
        var n = o.n, i = o.i, t = String(n.created_at || ""), hm = t.length >= 16 ? t.slice(5, 10) + " " + t.slice(11, 16) : "";
        var title = maskMoney(String(n.title || "").replace(/^\s*\[[^\]]*\]\s*/, ""));
        html += '<button class="bs-item bs-jlist" data-jidx="' + i + '"><span class="bi-l"><span class="bi-t">' + esc(title) + '</span><span class="bi-s">' + esc(hm) + " · " + esc(catName[noteCat(n)] || noteCat(n)) + "</span></span></button>";
      });
      bsheetOpen("journal", "방글이 작업일지", html, null, S.sheet === "journal");
      return;
    }
    var n2 = all[idx], t2 = String(n2.created_at || "");
    var title2 = maskMoney(String(n2.title || "").replace(/^\s*\[[^\]]*\]\s*/, ""));
    var body = String(n2.full_text || n2.body || n2.text || "").replace(/^\s*\[[^\]]*\]\s*/, "");
    var html2 = '<div class="bs-detail"><h4>' + esc(title2) + '</h4><div class="bm">' + esc(t2.replace("T", " ").slice(0, 16)) + " · " + esc(NCAT[noteCat(n2)] || noteCat(n2)) + "</div><p>" + esc(maskMoney(body)) + '</p><div class="tags"><button class="bs-btn" data-jidx="list" style="min-height:40px">← 목록으로</button></div></div>';
    bsheetOpen("journal", "작업일지 상세", html2, null, S.sheet === "journal");
  }
  function openSeoSheet() {
    if (!S.SEO) { bsheetOpen("seo", "스테이앤플랜 SEO", '<div class="bs-note">불러오는 중…</div>', null, S.sheet === "seo"); return; }
    var s = S.SEO, p = s.portals || {}, g = p.google || {}, nv = p.naver || {}, ga = s.ga4 || {}, h = (s.history || []).slice(-14);
    var clicks = h.map(function (x) { return n0(x.g_clicks); });
    var idxr = n0(g.index_rate);
    var html = '<div class="bs-sec">구글 클릭 추이 · 최근 ' + h.length + "일</div>"
      + '<div style="padding:4px 0">' + sparkSvg(clicks, 320, 56, "#E8B34B") + "</div>"
      + '<div class="bs-kv"><span>구글 클릭(3개월)</span><b>' + f0(g.clicks) + "</b></div>"
      + '<div class="bs-kv"><span>노출(3개월)</span><b>' + f0(g.impressions) + "</b></div>"
      + '<div class="bs-kv"><span>CTR</span><b>' + n0(g.ctr).toFixed(1) + "%</b></div>"
      + '<div class="bs-sec">구글 색인율 · GSC 색인 보고서 전체 페이지</div><div class="idbar" style="height:8px;border-radius:4px"><i style="width:' + Math.min(100, idxr).toFixed(1) + '%;border-radius:4px"></i></div>'
      + '<div class="bs-kv"><span>색인</span><b>' + f0(g.indexed) + " 페이지</b></div>"
      + '<div class="bs-kv"><span>미생성</span><b>' + f0(g.not_indexed) + " 페이지</b></div>"
      + '<div class="bs-kv"><span>전체 페이지</span><b>' + f0(n0(g.indexed) + n0(g.not_indexed)) + "(" + idxr.toFixed(1) + "%)</b></div>"
      + '<div class="bs-kv"><span>네이버 노출(30일)</span><b>' + f0(nv.impressions) + " · 클릭 " + f0(nv.clicks) + "</b></div>"
      + '<div class="bs-kv"><span>GA4 사용자(7일)</span><b>' + f0(ga.active_users_kr) + " · 세션 " + f0(ga.total_sessions) + "</b></div>"
      + '<div class="bs-note">' + esc(String(s.updated_at || "").slice(0, 16)) + " 기준 · staynplan.com</div>";
    bsheetOpen("seo", "스테이앤플랜 SEO 추세", html, null, S.sheet === "seo");
  }
  function matchLotto(nums, draw) {
    if (!draw || !draw.nums) return null;
    var m = 0; nums.forEach(function (n) { if (draw.nums.indexOf(n) >= 0) m++; });
    var bonus = draw.bonus && nums.indexOf(draw.bonus) >= 0;
    var grade = m === 6 ? 1 : (m === 5 && bonus ? 2 : m === 5 ? 3 : m === 4 ? 4 : m === 3 ? 5 : 0);
    return { m: m, bonus: bonus, grade: grade };
  }
  function ballHtml(n) { return '<span class="ball ' + ballCls(n) + '">' + p2(n) + "</span>"; }
  function openLotSheet() {
    if (!S.LOT) { bsheetOpen("lottery", "내 복권", '<div class="bs-note">불러오는 중…</div>', null, S.sheet === "lottery"); return; }
    var L = S.LOT, ldraws = (L.lotto || {}).draws || [], pdraws = (L.pension || {}).draws || [];
    var ld = ldraws[0] || {}, pd = pdraws[0] || {};
    var rec = (L.recommended || {}).lotto || [], pren = (L.recommended || {}).pension || [];
    var hist = (L.history_picks || {}).lotto || [], maxR = 0;
    hist.forEach(function (x) { if (x.round > maxR) maxR = x.round; });
    var drawMap = {}; ldraws.forEach(function (d) { drawMap[d.round] = d; });
    var my = hist.filter(function (x) { return x.round === maxR; }).slice(0, 5);
    if (!my.length) my = hist.slice(0, 5);
    var html = '<div class="bs-sec">로또 ' + f0(ld.round) + "회 당첨번호 · " + esc(ld.date || "") + "</div>"
      + '<div class="hm-lot" style="min-height:0;cursor:default">' + (ld.nums || []).map(ballHtml).join("") + '<span style="font-size:12px">+ 보너스</span><span class="ball bx">' + p2(ld.bonus) + "</span></div>"
      + '<div class="bs-kv"><span>1등</span><b>' + (ld.first_cnt ? f0(ld.first_cnt) + "명 · " + (S.pv ? "•••" : (n0(ld.first_amt) / 1e8).toFixed(1)) + "억" : "—") + "</b></div>";
    if (my.length) {
      html += '<div class="bs-sec">내 픽 · ' + f0(maxR) + "회 (" + my.length + "게임)</div>";
      my.forEach(function (p, i) {
        var d = drawMap[p.round], mt = d ? matchLotto(p.nums || [], d) : null;
        html += '<div class="bs-kv"><span>' + (i + 1) + "게임 " + (p.nums || []).map(function (n) { return p2(n); }).join(" ") + "</span><b>" + (mt ? (mt.m + "개" + (mt.bonus ? "+보너스" : "") + (mt.grade ? " · " + mt.grade + "등" : " · 낙첨")) : "결과 대기") + "</b></div>";
      });
    } else if (rec.length) {
      html += '<div class="bs-sec">다음 회차 추천 픽 · ' + f0(rec[0].round) + "회</div>";
      rec.slice(0, 5).forEach(function (p, i) { html += '<div class="bs-kv"><span>' + (i + 1) + "게임</span><b>" + (p.nums || []).map(function (n) { return p2(n); }).join(" ") + "</b></div>"; });
    }
    html += '<div class="bs-sec">연금복권 ' + f0(pd.round) + "회 · " + esc(String(pd.group || "") + "조") + '</div><div class="bs-kv"><span>당첨번호</span><b>' + esc(String(pd.num || "—").replace(/(\d{3})(\d{3})/, "$1-$2")) + (pd.bonus ? " · 보너스 " + esc(String(pd.bonus).replace(/(\d{3})(\d{3})/, "$1-$2")) : "") + "</b></div>";
    if (pren.length) {
      html += '<div class="bs-sec">다음 연금 픽 · ' + f0(pren[0].round) + "회</div>";
      pren.slice(0, 5).forEach(function (p) { html += '<div class="bs-kv"><span>' + String(p.group) + "조</span><b>" + esc(String(p.num).replace(/(\d{3})(\d{3})/, "$1-$2")) + "</b></div>"; });
    }
    html += '<div class="bs-note">모의투자 기준 · 당첨금은 추정치이며 실제 지급액과 다를 수 있습니다.</div>';
    bsheetOpen("lottery", "내 복권 · 당첨 대조", html, null, S.sheet === "lottery");
  }
  function openAlertSheet(keep) {
    var logs = ntLogs();
    var html = '<div class="bs-grid"><button class="bs-btn ' + (NT.on ? "on" : "") + '" data-act="nToggle">윈도우 알림 ' + (NT.on ? "ON" : "OFF") + '</button><button class="bs-btn" data-act="nTest">테스트 알림</button></div>';
    var ca = Object.keys(S.calert || {});
    html += '<div class="bs-sec">가격 알림 (' + ca.length + ")</div>";
    if (!ca.length) html += '<div class="bs-note">설정된 가격 알림이 없습니다. 종목 시트의 ‘가격 알림’에서 +3/+5/+7%로 걸 수 있습니다.</div>';
    ca.forEach(function (code) {
      var a = S.calert[code], g = null;
      S.hold.forEach(function (h) { if (h.code === code && !g) g = h; });
      var nm = g ? g.name : code, px = Math.abs(n0(a.px));
      html += '<div class="bs-kv"><span>' + esc(nm) + " · " + mAmt(px) + "원 " + (n0(a.px) >= 0 ? "이상" : "이하") + (a.done ? " (완료)" : "") + '</span><button class="bs-btn" style="min-height:36px" data-ca="' + esc(code) + '">해제</button></div>';
    });
    html += '<div class="bs-sec">알림 기록 (' + logs.length + ")" + (logs.length ? ' <button class="bs-btn" style="min-height:30px;padding:0 8px;font-size:11px" data-act="nRead">모두 읽음</button>' : "") + "</div>";
    if (!logs.length) html += '<div class="bs-note">아직 기록이 없습니다. 매수·매도 체결, 목표 +7% 도달, 가격 알림이 여기에 쌓입니다.</div>';
    logs.slice(0, 30).forEach(function (x) {
      var d = new Date(x.a), hm = p2(d.getHours()) + ":" + p2(d.getMinutes());
      html += '<div class="bs-kv"><span>' + (x.r ? "" : '<b style="color:var(--am)">●</b> ') + esc(x.t) + '<br><s style="text-decoration:none;font-size:11.5px;color:var(--tx3)">' + esc(x.b || "") + "</s></span><b>" + hm + "</b></div>";
    });
    html += '<div class="bs-note">기록은 이 기기에만 저장됩니다 · 숨은 탭에서도 30초마다 확인합니다.</div>';
    bsheetOpen("alert", "알림 센터", html, null, !!keep);
  }
  function openGateSheet() {
    var html = '<div class="bs-detail"><h4>젠포트 매수 게이트</h4><div class="bm">1번 키움 · 다음 거래일 발표 기준</div>'
      + "<p>• 코스닥 MA3 이격 +0.3 이상 → C\n• 코스닥 MA5 이격 +0.2 이상 → A\n• 코스닥 MA10 이격 +0.2 이상 → B\n• 코스피 −5% 이하 급락 → S 배지로 매수 허용\n• MT = 코스피 AND + 코스닥 AND 합 0~2 · MT ≤ 1이면 매도 B 조건\n• 장중엔 5초 지수로 오늘 봉을 덮어쓰고, 마감 뒤 종가를 이 기기에 보관합니다.</p></div>";
    bsheetOpen("gate", "매수 게이트 판정식", html);
  }
  function openHelp() { var h = $id("helpBox"); if (!h) return; h.hidden = false; }
  function onSheetClick(e) {
    var el0 = e.target.closest ? e.target.closest("[data-pick],[data-acc],[data-act],[data-ca],[data-hf],[data-col],[data-jidx],[data-jcat]") : null;
    if (!el0) return;
    if (el0.dataset.pick !== undefined) { var pc = el0.dataset.pick; bsheetClose(); chartPick(pc); return; }
    var act = el0.dataset.act;
    if (el0.dataset.jcat) { S.jFilter = el0.dataset.jcat; openJournalSheet(null); return; }
    if (el0.dataset.acc !== undefined) { var acc = el0.dataset.acc; bsheetClose(true); setFilter(acc); return; }
    if (el0.dataset.hf) { S.hfilter[el0.dataset.hf] = !S.hfilter[el0.dataset.hf]; savePrefs(); paintRows(); openSettingsSheet(true); return; }
    if (el0.dataset.col) { if (!S.cols) S.cols = {}; var ck = el0.dataset.col; var cur = S.cols[ck] !== false; S.cols[ck] = !cur; savePrefs(); paintRows(); openSettingsSheet(true); return; }
    if (el0.dataset.ca) { var code = el0.dataset.ca; delete S.calert[code]; saveCalert(); paintInspector(true); openAlertSheet(true); ntToast("warn", "알림 해제", "가격 알림을 해제했습니다"); return; }
    if (el0.dataset.jidx !== undefined) {
      if (el0.dataset.jidx === "list") { openJournalSheet(null); return; }
      if (el0.classList.contains("bs-jlist")) { openJournalSheet(+el0.dataset.jidx); return; }
    }
    if (act === "nToggle") { setNoti(!NT.on); openAlertSheet(true); return; }
    if (act === "nTest") { ntFire("tgt", "알림 테스트", "이렇게 알려 드립니다 · 목표 +7% 도달 예시"); openAlertSheet(true); return; }
    if (act === "nRead") { var l = ntLogs(); l.forEach(function (x) { x.r = true; }); try { localStorage.setItem("money.ntlog.v1", JSON.stringify(l)); } catch (e2) {} updateAlertBadge(); openAlertSheet(true); return; }
    if (act === "chart") { var c1 = S.sheetCode; bsheetClose(true); if (c1) selectStock(c1); return; }
    if (act === "memo") {
      var c2 = S.sheetCode; bsheetClose(true);
      if (c2) { selectStock(c2); setTimeout(function () { var b = $id("inspMemo"); if (b && b.hidden) { var mb = $id("inspMemoBtn"); if (mb) mb.click(); } }, 90); }
      return;
    }
    if (act === "alert3" || act === "alert5" || act === "alert7") { if (S.sheetCode) { setCalert(S.sheetCode, +act.slice(5)); } return; }
    if (act === "copy") { var cc = S.sheetCode || ""; try { navigator.clipboard && navigator.clipboard.writeText(cc); } catch (e3) {} ntToast("tgt", "코드 복사", cc); return; }
  }

  /* ── 인사이트 ── */
  function paintGate() {
    var body = $id("gateBody"), badge = $id("gateBadge"); if (!body) return;
    var out = window.__gpfOut;
    if (!out) { body.innerHTML = '<div class="gate-note">게이트 계산 중…</div>'; if (badge) badge.textContent = "—"; return; }
    if (badge) badge.textContent = (out.live ? "장중" : (out.final ? "종가" : "확정")) + (out.stale ? " · 이력갱신" : "");
    var A = out.flags.A, B = out.flags.B, C = out.flags.C, Sf = out.flags.S;
    var lamp = function (nm, on, cls) { return '<span class="lamp' + (on ? " on" : "") + (cls ? " " + cls : "") + '"><i></i>' + nm + "</span>"; };
    var d = out.kosdaq.diff;
    var pos = function (v) { return Math.max(0, Math.min(100, (Math.max(-1, Math.min(1, v)) + 1) / 2 * 100)); };
    var gp3 = pos(d.ma3), gp5 = pos(d.ma5), gp10 = pos(d.ma10), gpos = [gp3, gp5, gp10];
    var glo = gpos.map(function (v, i) { for (var k = 0; k < i; k++) if (Math.abs(gpos[k] - v) < 7) return " lo"; return ""; });
    var hasLo = glo.some(function (x) { return !!x; });
    var html = '<div class="gate-row"><div class="gate-lamps">' + lamp("MA3", C) + lamp("MA5", A) + lamp("MA10", B) + lamp("S", Sf, "s") + "</div>"
      + '<span class="gate-mt' + (out.mt.sell ? " open" : "") + '">MT ' + out.mt.sum + " · " + (out.mt.sell ? "매도 열림" : "매도 닫힘") + "</span></div>"
      + '<div class="gate-scale' + (hasLo ? " has-lo" : "") + '"><div class="gate-track"></div><div class="gate-zero" style="left:50%"></div>'
      + '<div class="gate-thr" style="left:60%"></div><div class="gate-thr" style="left:65%"></div>'
      + '<div class="gate-pin' + glo[0] + '" data-l="3" style="left:' + gp3.toFixed(1) + '%;background:#C58AF9"></div>'
      + '<div class="gate-pin' + glo[1] + '" data-l="5" style="left:' + gp5.toFixed(1) + '%;background:#E8B34B"></div>'
      + '<div class="gate-pin' + glo[2] + '" data-l="10" style="left:' + gp10.toFixed(1) + '%;background:#6CB4FF"></div></div>'
      + '<div class="gate-pins"><span>−1</span><span>이격도(코스닥−이평) · 기준 +0.2/+0.3</span><span>+1</span></div>'
      + '<div class="gate-note">' + esc(out.stock.buy ? out.stock.why : "게이트 닫힘 · 코스닥 " + gpfP1(d.ma3) + "/" + gpfP1(d.ma5) + "/" + gpfP1(d.ma10) + " · 코스피 " + gpfP1(out.kospi.pct) + "%") + "</div>";
    setHtml(body, html);
  }
  function paintRadar() {
    var body = $id("radarBody"), badge = $id("radarBadge"); if (!body) return;
    var items = [];
    [["genport", "키움 1번"], ["genport_isa", "ISA 3번"]].forEach(function (pk) {
      var p = (S.GP || {})[pk[0]] || {};
      (p.holdings || []).forEach(function (r) {
        var nm = String(r["종목명"] || ""), code = String(r["종목코드"] || "").replace(/^A(?=\d)/, "");
        var avg = n0(String(r["매수가격(원)"] || "0").replace(/,/g, ""));
        var tgtRaw = n0(String(r["목표가(원)"] || "").replace(/,/g, ""));
        var isa = pk[0] === "genport_isa";
        var tgt = tgtRaw > 0 ? tgtRaw : (isa ? 0 : Math.round(avg * 1.07));
        var h = null; S.hold.forEach(function (x) { if (x.code === code && !h) h = x; });
        var q = S.quotes[code] || {}, px = n0(q.price) || (h ? h.px : 0);
        if (!(px > 0)) { var rt0 = n0(String(r["수익률(%)"] || "0").replace(/[,%]/g, "")); px = avg > 0 ? Math.round(avg * (1 + rt0 / 100)) : 0; }
        var mh = String(r["최대보유일"] || "").replace(/\./g, "-"), days = null;
        if (/^\d{4}-\d{2}-\d{2}$/.test(mh)) {
          var nd = kst(), t0 = new Date(nd.getFullYear(), nd.getMonth(), nd.getDate()), t1 = new Date(mh + "T00:00:00");
          days = Math.round((t1 - t0) / 86400000);
        }
        items.push({ nm: nm, code: code, avg: avg, px: px, tgt: tgt, isa: isa, days: days, mh: mh });
      });
    });
    if (!items.length) { setHtml(body, '<div class="gate-note">젠포트 보유 종목 대기</div>'); if (badge) badge.textContent = "—"; return; }
    if (badge) badge.textContent = "젠포트 기준 · PC 5초";
    items.sort(function (a, b) {
      if (a.isa !== b.isa) return a.isa ? 1 : -1;
      var da = a.days == null ? 99999 : a.days, db = b.days == null ? 99999 : b.days;
      return da - db || (b.px / (b.avg || 1)) - (a.px / (a.avg || 1));
    });
    setHtml(body, items.slice(0, 4).map(function (it) {
      var lo = Math.min(it.avg, it.px, it.tgt || it.avg) * 0.99, hi = Math.max(it.avg, it.px, it.tgt || it.avg) * 1.01;
      var at = function (v) { return Math.max(0, Math.min(100, (v - lo) / ((hi - lo) || 1) * 100)); };
      var left = it.tgt ? Math.min(at(it.avg), at(it.px)).toFixed(1) : at(it.avg).toFixed(1);
      var wid = it.tgt ? Math.abs(at(it.px) - at(it.avg)).toFixed(1) : "0";
      var dayTxt = it.days != null ? (it.days >= 0 ? "D-" + it.days : "만료 D+" + (-it.days)) : "—";
      var dayCls = it.days != null && it.days <= 3 ? "rday soon" : "rday";
      var toGo = it.tgt && it.px ? "목표까지 " + fp((it.tgt / it.px - 1) * 100, 1) : (it.isa ? "만기 " + String(it.mh).slice(2) : "");
      return '<div class="rd" data-code="' + esc(it.code) + '">'
        + '<span class="rn">' + esc(it.nm) + '</span><span class="' + dayCls + '">' + dayTxt + "</span>"
        + '<div class="rbar"><i style="left:' + left + "%;width:" + wid + '%"></i><s style="left:' + at(it.avg).toFixed(1) + '%"></s>' + (it.tgt ? '<u style="left:' + at(it.tgt).toFixed(1) + '%"></u>' : "") + "</div>"
        + '<div class="rmeta"><span>' + esc(toGo) + '</span><b class="' + cls(it.px - it.avg) + '">' + fp(it.avg ? (it.px / it.avg - 1) * 100 : 0, 2) + "</b></div></div>";
    }).join(""));
  }
  function paintWinners() {
    var body = $id("winBody"); if (!body) return;
    var tbs = document.querySelectorAll("#wcToggle button");
    for (var i = 0; i < tbs.length; i++) tbs[i].classList.toggle("on", tbs[i].dataset.wc === S.wcPeriod);
    var perMode = S.wcPeriod !== "today";
    var days = S.wcPeriod === "1w" ? 5 : 20;
    var per = perfAll(S.wcPeriod);
    var perRows = ((S.payload || {}).period_summary || {})[S.wcPeriod] || {};
    // v84 — 종목 승자·패자도 고른 기간으로 계산한다(일봉 N거래일 전 종가 대비 × 수량).
    //       일봉이 아직 없으면 받고, 데이터가 없으면 '오늘 등락 기준'임을 라벨로 밝힌다.
    var items = [], need = [];
    S.hold.forEach(function (h) {
      if (!h.code || !(h.qty > 0)) return;
      if (!perMode) {
        if (h.pct == null) return;
        var chg = (h.px - h.px / (1 + h.pct / 100)) * h.qty;
        items.push({ h: h, chg: chg });
        return;
      }
      var c = S.candleCache[h.code];
      if (c && c.day && c.day.length > days) {
        var bc = n0(c.day[c.day.length - 1 - days][4]);
        if (bc > 0 && h.px > 0) { items.push({ h: h, chg: (h.px - bc) * h.qty, pct: (h.px / bc - 1) * 100 }); return; }
      }
      need.push(h.code);
    });
    if (need.length) need.forEach(function (code) { loadCandles(code); });
    items.sort(function (a, b) { return b.chg - a.chg; });
    var winners = items.filter(function (x) { return x.chg > 0; }).slice(0, 3);
    var losers = items.filter(function (x) { return x.chg < 0; }).slice(-3).reverse();
    var html = '<div class="wl-cap">종목 · ' + (perMode ? (S.wcPeriod === "1w" ? "1주" : "1달") + " 등락 (" + days + "거래일 전 종가 대비)" : "오늘 등락률 기준") + "</div>";
    if (!items.length) html += '<div class="wl-row"><span class="wn">' + (perMode ? (need.length ? "기간 등락 데이터 불러오는 중…" : "기간 등락 데이터 없음") : "오늘 등락 데이터 대기") + "</span></div>";
    winners.concat(losers).forEach(function (x) {
      html += '<div class="wl-row"><span>' + (x.chg > 0 ? "▲" : "▼") + '</span><span class="wn">' + esc(x.h.name) + '</span><b class="' + cls(x.chg) + '">' + mSgn(x.chg) + "</b></div>";
    });
    var accts = [["kiwoom", "키움"], ["isa", "ISA"], ["toss", "토스"], ["mirae", "미래"], ["okx", "OKX"]];
    // 계좌별 막대도 계좌북과 같은 규칙 — 기준일이 없어 '—'로 숨긴 계좌는 그리지 않고 합계도 보이는 행의 합이다.
    var maxAll = Math.abs(per.inv) || 1;
    accts.forEach(function (a) { var bs = bookState(a[0], S.wcPeriod); if (bs.ok) maxAll = Math.max(maxAll, Math.abs(bs.inv)); });
    accts.forEach(function (a) {
      var bs = bookState(a[0], S.wcPeriod); if (!bs.ok) return;
      var v = bs.inv;
      var w = Math.abs(v) / maxAll * 50;
      var style = v >= 0 ? "left:50%;width:" + w.toFixed(1) + "%;background:#F04452" : "left:" + (50 - w).toFixed(1) + "%;width:" + w.toFixed(1) + "%;background:#3182F6";
      html += '<div class="wf"><span class="wfl">' + a[1] + '</span><div class="wfb"><i style="' + style + '"></i></div><span class="wfv ' + cls(v) + '">' + mSgn(v) + "</span></div>";
    });
    var tot = per.inv, tw = Math.min(50, Math.abs(tot) / maxAll * 50);
    html += '<div class="wf wf-tot"><span class="wfl">합계</span><div class="wfb"><i style="left:' + (tot >= 0 ? 50 : 50 - tw).toFixed(1) + "%;width:" + tw.toFixed(1) + "%;background:" + (tot >= 0 ? "#F04452" : "#3182F6") + '"></i></div><span class="wfv ' + cls(tot) + '">' + mSgn(tot) + "</span></div>";
    var rz = n0((perRows.all || {}).realized_krw), rw = Math.min(50, Math.abs(rz) / maxAll * 50);
    html += '<div class="wf"><span class="wfl">실현손익</span><div class="wfb"><i style="left:' + (rz >= 0 ? 50 : 50 - rw).toFixed(1) + "%;width:" + rw.toFixed(1) + "%;background:" + (rz >= 0 ? "#F04452" : "#3182F6") + '"></i></div><span class="wfv ' + cls(rz) + '">' + mSgn(rz) + "</span></div>";
    setHtml(body, html);
  }
  function heatColor(pct) {
    if (pct == null) return "rgba(108,120,137,.55)";
    var mag = Math.min(1, Math.abs(pct) / 8), a = 0.28 + mag * 0.58;
    return pct >= 0 ? "rgba(240,68,82," + a.toFixed(2) + ")" : "rgba(49,130,246," + a.toFixed(2) + ")";
  }
  function paintHeatmap() {
    var box = $id("hmap"); if (!box) return;
    if (!S.hmapOn) { box.classList.remove("on"); return; }
    if (mob() && S.seg !== "hold" && S.view !== "all") return;
    box.classList.add("on");
    var list = visibleHold().filter(function (h) { return h.evlt > 0; });
    if (!list.length) { box.innerHTML = '<div class="row empty"><span>히트맵에 표시할 보유 종목이 없습니다</span></div>'; return; }
    var isMob = mob();
    box.classList.toggle("grid", isMob);
    var items = list.map(function (h) { return { h: h, v: Math.max(1, Math.round(h.evlt)) }; }).sort(function (a, b) { return b.v - a.v; });
    if (isMob) {
      // 폰에서는 작은 셀을 누르기 어렵다 — 비중 순 2열 타일(최소 64px)로 보여 준다
      box.innerHTML = items.map(function (it) {
        var h = it.h, pct = h.pct;
        return '<div class="hcell g" data-code="' + esc(h.code) + '" title="' + esc(h.name + " " + fp(h.rt, 2) + " · " + mAmt(h.evlt) + "원") + '" style="background:' + heatColor(pct) + '">'
          + '<div class="hg-top"><div class="hn">' + esc(h.name) + '</div><div class="hp">' + (pct == null ? fp(h.rt, 1) : fp(pct, 1)) + '</div></div>'
          + '<div class="hg-bot"><span class="hv">' + mAmt(h.evlt) + '</span><span class="hs">' + esc(ACCT[h.acct].short) + '</span></div></div>';
      }).join("");
      return;
    }
    var W0 = box.clientWidth || 760, H0 = box.clientHeight || 340;
    if (W0 < 50) { setTimeout(paintHeatmap, 60); return; }
    var out = [];
    (function rec(arr, x, y, w, h) {
      if (!arr.length) return;
      if (arr.length === 1) { out.push({ hold: arr[0].h, x: x, y: y, w: w, h: h }); return; }
      var tot = arr.reduce(function (a, it) { return a + it.v; }, 0), acc = 0, idx = 0;
      while (idx < arr.length - 1 && acc + arr[idx].v < tot * 0.5) { acc += arr[idx].v; idx++; }
      if (idx === 0) { acc = arr[0].v; idx = 1; }
      var frac = acc / tot, left = arr.slice(0, idx), right = arr.slice(idx);
      if (w >= h) { rec(left, x, y, w * frac, h); rec(right, x + w * frac, y, w * (1 - frac), h); }
      else { rec(left, x, y, w, h * frac); rec(right, x, y + h * frac, w, h * (1 - frac)); }
    })(items, 0, 0, W0, H0);
    box.innerHTML = out.map(function (c) {
      var h = c.hold, pct = h.pct, col = heatColor(pct);
      var small = c.w < 70 || c.h < 58, tiny = c.w < 48 || c.h < 30, flat = c.h < 40;
      return '<div class="hcell' + (small ? " small" : "") + (tiny ? " tiny" : "") + (flat ? " flat" : "") + '" data-code="' + esc(h.code) + '" title="' + esc(h.name + " " + fp(h.rt, 2) + " · " + mAmt(h.evlt) + "원") + '" style="left:' + c.x.toFixed(1) + "px;top:" + c.y.toFixed(1) + "px;width:" + Math.max(1, c.w - 2).toFixed(1) + "px;height:" + Math.max(1, c.h - 2).toFixed(1) + "px;background:" + col + '">'
        + '<div class="hn">' + esc(h.name) + '</div><div class="hp">' + (pct == null ? fp(h.rt, 1) : fp(pct, 1)) + "</div>" + (tiny ? "" : '<div class="hv">' + mAmt(h.evlt) + "</div>") + "</div>";
    }).join("");
  }
  function toggleHeatmap(v) {
    S.hmapOn = v == null ? !S.hmapOn : !!v;
    var app = document.querySelector(".app"); if (app) app.classList.toggle("hmap-on", S.hmapOn);
    var b = $id("btnView"); if (b) b.textContent = S.hmapOn ? "표" : "히트맵";
    var box = $id("hmap"); if (box) box.classList.toggle("on", S.hmapOn);
    try { localStorage.setItem("money.hview.v1", S.hmapOn ? "hmap" : "table"); } catch (e) {}
    if (S.hmapOn) { paintHeatmap(); setTimeout(paintHeatmap, 60); } else { if (box) box.innerHTML = ""; }
  }
  function paintInsights() {
    try { paintGate(); } catch (e) {}
    try { paintRadar(); } catch (e) {}
    try { paintWinners(); } catch (e) {}
    if (S.hmapOn) paintHeatmap();
  }

  /* ── 모바일 홈 ── */
  function homeTopList() {
    var list = S.filter === "all" ? S.hold : S.hold.filter(function (h) { return h.acct === S.filter; });
    return list.slice().sort(function (a, b) { return b.evlt - a.evlt; }).slice(0, 3);
  }
  function drawHomeSpark() {
    var svg = $id("hmSpark"); if (!svg) return;
    var W0 = svg.clientWidth || 340, H0 = svg.clientHeight || 42;
    if (W0 < 40 || H0 < 16) return;
    svg.setAttribute("viewBox", "0 0 " + W0 + " " + H0);
    svg.innerHTML = "";
    // v76 — todayPoints 는 원본 계좌 필드 행을 돌려준다(차트용 v 를 안 가진다)
    var tpts = todayPoints().map(function (q) { return { v: accValOf(q) }; }).filter(function (q) { return isFinite(q.v); });
    var pts = tpts.length >= 2 ? tpts : assetPoints();
    if (pts.length < 2) { svg.appendChild(el("line", { x1: 2, x2: W0 - 2, y1: H0 - 6, y2: H0 - 6, stroke: "var(--line2)", "stroke-width": 1 })); return; }
    var vs = pts.map(function (p) { return p.v; });
    var hi = Math.max.apply(null, vs), lo = Math.min.apply(null, vs), span = (hi - lo) || hi * 0.01;
    var X = function (i) { return 2 + i * (W0 - 4) / Math.max(1, pts.length - 1); };
    var Y = function (v) { return 3 + (1 - (v - lo) / span) * (H0 - 6); };
    var d = pts.map(function (p, i) { return (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(p.v).toFixed(1); }).join("");
    var col = vs[vs.length - 1] >= vs[0] ? "#F04452" : "#3182F6";
    svg.appendChild(el("path", { d: d + "L" + X(pts.length - 1).toFixed(1) + " " + H0 + "L" + X(0).toFixed(1) + " " + H0 + "Z", fill: col, opacity: .10, stroke: "none" }));
    svg.appendChild(el("path", { d: d, fill: "none", stroke: col, "stroke-width": 1.6, "stroke-linejoin": "round" }));
  }
  function donutParts() {
    if (S.homeSeg === "mix") return [
      { l: "현금", v: Math.max(0, S.tot - S.holdSum - n0(S.byAcct.okx)), c: "#6B7280" },
      { l: "주식", v: S.holdSum, c: "#F04452" },
      { l: "코인", v: n0(S.byAcct.okx), c: "#3182F6" }
    ];
    if (S.homeSeg === "market") {
      var dom = 0, ovs = 0;
      S.hold.forEach(function (h) { if (h.us) ovs += h.evlt; else dom += h.evlt; });
      if (!dom && !ovs) { var sp = (S.payload || {}).asset_split || {}; dom = n0(sp.domestic_krw); ovs = n0(sp.overseas_krw); }
      return [{ l: "국내", v: dom, c: "#E8B34B" }, { l: "해외", v: ovs, c: "#9B7BD6" }];
    }
    return ORD.map(function (k) { return { l: ACCT[k].short, v: Math.max(0, S.byAcct[k] || 0), c: ACCT[k].color }; });
  }
  function drawHomeDonut() {
    var svg = $id("hmDonut"), lg = $id("hmLegend"); if (!svg) return;
    var parts = donutParts(), tot = parts.reduce(function (a, p) { return a + n0(p.v); }, 0) || 1;
    var R = 31, C = 2 * Math.PI * R, cx = 42, cy = 42;
    svg.setAttribute("viewBox", "0 0 84 84");
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="var(--track)" stroke-width="12"/>';
    var acc = 0;
    parts.forEach(function (p) {
      var frac = Math.max(0, n0(p.v)) / tot, len = frac * C; if (len <= 0) return;
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + p.c + '" stroke-width="12" stroke-dasharray="' + len.toFixed(1) + " " + (C - len).toFixed(1) + '" stroke-dashoffset="' + (-acc * C).toFixed(1) + '" transform="rotate(-90 ' + cx + " " + cy + ')"/>';
      acc += frac;
    });
    s += '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" fill="var(--tx)" font-size="12" font-weight="800">' + (S.homeSeg === "acct" ? ORD.length + "계좌" : (S.homeSeg === "mix" ? "자산" : "시장")) + "</text>";
    svg.innerHTML = s;
    if (lg) lg.innerHTML = parts.map(function (p) {
      var pct = n0(p.v) / tot * 100;
      return '<span><i style="background:' + p.c + '"></i>' + esc(p.l) + "<b>" + pct.toFixed(1) + "%</b></span>";
    }).join("");
    var segs = document.querySelectorAll("#hmSeg button");
    for (var i = 0; i < segs.length; i++) segs[i].classList.toggle("on", segs[i].dataset.hs === S.homeSeg);
  }
  function paintHomeGp() {
    var box = $id("hmGp"); if (!box) return;
    var out = window.__gpfOut;
    var g = (S.GP || {}).genport || {}, isa = (S.GP || {}).genport_isa || {};
    var buys = (g.buy_targets || []).length + (isa.buy_targets || []).length;
    var sells = (g.sell_targets || []).length + (isa.sell_targets || []).length;
    var gate = out ? (out.stock.buy ? "게이트 열림" : "게이트 닫힘") : "게이트 계산 중";
    var mt = out ? ("MT " + out.mt.sum + (out.mt.sell ? " · 매도 열림" : " · 매도 닫힘")) : "MT —";
    var lines = '<div class="ln"><span>1번 키움 · ' + esc(gate) + '</span><b class="' + (out && out.stock.buy ? "up" : "") + '">' + esc(mt) + "</b></div>"
      + '<div class="ln"><span>오늘 타점</span><b>매수 ' + buys + " · 매도 " + sells + "</b></div>";
    if (sells) {
      var sn = [];
      (g.sell_targets || []).forEach(function (t) { sn.push(String(t["종목명"] || "") + " " + f0(String(t["수량(주)"] || "0")) + "주"); });
      lines += '<div class="ln"><span title="매도 신호">매도</span><b style="font-weight:600;font-size:12px">' + esc(sn.join(" · ")) + "</b></div>";
    }
    box.innerHTML = lines;
  }
  function paintHomeFeed() {
    var box = $id("hmFeed"); if (!box) return;
    if (!S.NOTES) { box.innerHTML = '<div class="ln"><span>불러오는 중…</span></div>'; return; }
    var notes = (S.NOTES.notes || []).slice(0, 3);
    box.innerHTML = notes.map(function (n, i) {
      var t = String(n.created_at || ""), hm = t.length >= 16 ? t.slice(11, 16) : (t.length >= 10 ? t.slice(5, 10) : "");
      var title = maskMoney(String(n.title || "").replace(/^\s*\[[^\]]*\]\s*/, ""));
      return '<div class="ln tap" data-jidx="' + i + '"><span>' + esc(hm) + " · " + esc(title) + "</span><b>›</b></div>";
    }).join("") || '<div class="ln"><span>작업일지가 없습니다</span></div>';
  }
  function paintHomeLot() {
    var box = $id("hmLot"); if (!box) return;
    if (!S.LOT) { box.innerHTML = "<span>불러오는 중…</span>"; return; }
    var L = S.LOT, draw = ((L.lotto || {}).draws || [])[0] || {}, rec = ((L.recommended || {}).lotto || [])[0] || {};
    var balls = (draw.nums || []).map(function (n) { return '<span class="ball ' + ballCls(n) + '">' + p2(n) + "</span>"; }).join("");
    box.innerHTML = "<span><b>로또 " + f0(draw.round) + '회</b></span><span class="balls" style="display:flex;gap:3px;align-items:center">' + balls + '<span style="font-size:12px;margin-left:2px">보너스</span><span class="ball bx">' + p2(draw.bonus) + '</span></span><span class="cd" data-cd="lot">—</span><span>다음 ' + f0(rec.round) + "회</span>";
    paintCd();
  }
  function paintHomeCashDiv() {
    var box = $id("hmCashDiv"); if (!box) return;
    if (!S.payload) { box.innerHTML = ""; return; }
    var dv = ((S.payload.dividends || {}).items) || [];
    var qty = {};
    S.hold.forEach(function (h) { if (h.acct === "kiwoom") return; if (S.filter !== "all" && h.acct !== S.filter) return; qty[h.code] = (qty[h.code] || 0) + h.qty; });
    var now = kst(), ym = now.getFullYear() + "-" + p2(now.getMonth() + 1);
    var monthEst = 0, next = null;
    dv.forEach(function (it) {
      var q = qty[it.code]; if (!q || !it.next || !it.next.pay_date) return;
      var amt = n0(it.next.dps_est) * q;
      if (String(it.next.pay_date).slice(0, 7) === ym) monthEst += amt;
      if (!next || String(it.next.pay_date) < String(next.pay_date)) next = { pay_date: it.next.pay_date, amt: amt };
    });
    // 계좌를 고를 땐 현금 비중·오늘 순입금·분배금 수량도 그 계좌 기준 (홈 미니 차트와 같은 화면)
    var f = S.filter === "all" ? null : S.filter;
    var flow = n0(psRow("today").net_flow_krw);
    var tot = accTot(), stock = f ? (f === "okx" ? 0 : acctHoldSum(f)) : S.holdSum;
    var coin = f ? (f === "okx" ? tot : 0) : n0(S.byAcct.okx);
    var cash = Math.round(tot - stock - coin);
    var cashPct = tot ? cash / tot * 100 : 0;
    var dday = "";
    if (next) { var dt = new Date(next.pay_date + "T00:00:00"), days = Math.ceil((dt - now) / 86400000); dday = " D-" + Math.max(0, days); }
    var hcd = '<div class="ln"><span>현금 비중</span><b>' + cashPct.toFixed(1) + "% · " + mAmt(cash) + "원</b></div>"
      + '<div class="ln"><span>이번 달 예상 분배금(세전)</span><b>' + mAmt(Math.round(monthEst)) + "원</b></div>"
      + '<div class="ln"><span>다음 지급일</span><b>' + (next ? esc(String(next.pay_date).slice(5).replace("-", "/")) + dday + " · " + mAmt(Math.round(next.amt)) + "원" : "—") + "</b></div>"
      + '<div class="ln"><span>오늘 순입금(수익 제외)</span><b class="' + cls(flow) + '">' + mSgn(flow) + "원</b></div>";
    setHtml(box, hcd);
    var dbox = $id("cashDivBody"); if (dbox) setHtml(dbox, hcd);
  }
  function paintHomeSeo() {
    var box = $id("hmSeo"); if (!box) return;
    if (!S.SEO) { box.innerHTML = '<div class="ln"><span>불러오는 중…</span></div>'; return; }
    var s = S.SEO, p = s.portals || {}, g = p.google || {}, nv = p.naver || {}, ga = s.ga4 || {};
    box.innerHTML = '<div class="ln"><span>구글 클릭(3개월)</span><b>' + f0(g.clicks) + "</b></div>"
      + '<div class="ln"><span>구글 색인율(GSC 전체)</span><b>' + n0(g.index_rate).toFixed(1) + "%</b></div>"
      + '<div class="ln"><span>네이버 노출(30일)</span><b>' + f0(nv.impressions) + "</b></div>"
      + '<div class="ln"><span>GA4 사용자(7일)</span><b>' + f0(ga.active_users_kr) + "</b></div>";
  }
  function paintHome(force) {
    var top = homeTopList();
    var sig = top.map(function (h) { return h.code + ":" + h.acct; }).join("|") + "|" + (S.LOT ? "l" : "") + (S.NOTES ? "n" : "") + (S.SEO ? "s" : "") + "|" + S.homeSeg + "|" + S.filter;
    if (force || S.homeSig !== sig) {
      S.homeSig = sig;
      var ht = $id("hmTop");
      if (ht) ht.innerHTML = top.length ? top.map(function (h) {
        return '<div class="hmtop" data-code="' + esc(h.code) + '">'
          + '<span class="tnm"><span>' + esc(h.name) + "</span><em>" + esc(ACCT[h.acct].short) + '</em></span><b class="tpx">' + mAmt(h.px) + "</b>"
          + '<span class="tsub"><span class="trt ' + cls(h.rt) + '">' + fp(h.rt, 2) + '</span> · 목표 <span class="ttg">—</span></span>'
          + '<svg class="tspark" preserveAspectRatio="none"></svg>'
          + '<div class="tprog"><i></i><s></s><u></u></div></div>';
      }).join("") : '<div class="ln"><span>보유 종목이 없습니다</span></div>';
    }
    var cards = document.querySelectorAll("#hmTop .hmtop");
    for (var i = 0; i < cards.length && i < top.length; i++) {
      var h = top[i], c = cards[i], tk = rowTarget(h);
      var avg = n0(h.avg), px = n0(h.px) || avg, tgt = tk.tgt || Math.round(avg * 1.07) || px || 1;
      var rtEl = c.querySelector(".trt"); if (rtEl) { setTxt(rtEl, fp(h.rt, 2)); rtEl.className = "trt " + cls(h.rt); }
      setTxt(c.querySelector(".tpx"), mAmt(h.px));
      var ttg = c.querySelector(".ttg"); if (ttg) setTxt(ttg, tk.tgt ? fp((tk.tgt / px - 1) * 100, 1) : (tk.label || "—"));
      var pr = c.querySelector(".tprog");
      if (pr) {
        var lo = Math.min(avg, px, tgt) * 0.995, hi = Math.max(avg, px, tgt) * 1.005;
        var at = function (v) { return Math.max(0, Math.min(100, (v - lo) / ((hi - lo) || 1) * 100)); };
        var fi = pr.querySelector("i"), fs = pr.querySelector("s"), fu = pr.querySelector("u");
        if (fi) { fi.style.left = at(Math.min(avg, px)).toFixed(1) + "%"; fi.style.width = Math.abs(at(px) - at(avg)).toFixed(1) + "%"; }
        if (fs) fs.style.left = at(avg).toFixed(1) + "%";
        if (fu) fu.style.left = at(tgt).toFixed(1) + "%";
      }
      var sp = c.querySelector(".tspark"), cc = S.candleCache[h.code];
      if (sp && cc && cc.day) drawMiniSpark(sp, cc.day.slice(-20), h.px);
      if (h.code && !h.us && !S.candleCache[h.code] && !S.sparkTried[h.code]) { S.sparkTried[h.code] = Date.now(); loadCandles(h.code); }
    }
    setTxt($id("hmSparkVal"), S.payload ? mAmt(accTot()) + "원" : "—");
    var slab = S.filter === "all" ? "오늘 총자산 추이" : "오늘 " + (ACCT[S.filter] || {}).label + " 추이";
    setTxt($id("hmSparkLbl"), slab);
    var hc = $id("hmSparkCard"); if (hc) hc.setAttribute("aria-label", slab + " — 차트 탭으로 이동");
    var hsv = $id("hmSpark"); if (hsv) hsv.setAttribute("aria-label", slab + " 미니 차트");
    drawHomeSpark(); drawHomeDonut(); paintHomeGp(); paintHomeFeed(); paintHomeLot(); paintHomeCashDiv(); paintHomeSeo();
  }

  /* ── 내비게이션 · history ── */
  function urlState() {
    var p = new URLSearchParams(location.search);
    S.filter === "all" ? p.delete("acc") : p.set("acc", S.filter);
    S.rng === "today" ? p.delete("rng") : p.set("rng", S.rng);
    S.view === "glance" ? p.delete("view") : p.set("view", S.view);
    (S.seg === "home" || S.seg === "chart") ? p.delete("seg") : p.set("seg", S.seg);
    if (S.insp && S.sel) p.set("code", S.sel); else p.delete("code");
    var q = p.toString();
    return location.pathname + (q ? "?" + q : "") + location.hash;
  }
  function pushNav() {
    if (S.restoring || !mob()) { syncUrl(); return; }
    try { history.pushState({ m: 1, seg: S.seg, acc: S.filter, rng: S.rng, view: S.view }, "", urlState()); } catch (e) {}
  }
  function applyFromUrl() {
    var qs = new URLSearchParams(location.search);
    S.restoring = true;
    var v = qs.get("view") || "glance";
    var sg = qs.get("seg") || "home"; if (sg === "seo") sg = "home";
    var ac = qs.get("acc") || "all";
    var rg = qs.get("rng") || "today";
    S.filter = ACCT[ac] ? ac : "all";
    S.rng = RNG[rg] == null ? "today" : rg;
    setView(v, true); setSeg(sg, true);
    syncFilterUI(); paintRows(); paintFoot(); paintBar(); paintCash(); paintToday(); paintPl(); paintAccts();
    S.zoom = null; S.chartSig = ""; drawChart(true);
    var code = qs.get("code");
    if (code && selSubject(code) && !S.insp) { selectStock(code); }
    else if (!code && S.insp) { closeInspector(); }
    S.restoring = false;
  }
  function onPop() {
    if (S.ignorePop) { S.ignorePop = false; return; }
    if (S.sheet) { bsheetClose(true); return; }
    if (S.insp) { S.pushed = false; closeInspector(); paintBar(); return; }
    applyFromUrl();
  }
  function moveSegInk() {
    var ink = $id("segInk"), nav = $id("segTabs"); if (!ink || !nav) return;
    var b = nav.querySelector('button[data-seg="' + S.seg + '"]'); if (!b) return;
    var nr = nav.getBoundingClientRect(), br = b.getBoundingClientRect();
    if (!nr.width) { ink.style.width = "0px"; return; }
    ink.style.width = Math.max(0, br.width - 2) + "px";
    ink.style.transform = "translateX(" + (br.left - nr.left + 1) + "px)";
  }
  function animateSeg() {
    var box = S.seg === "home" ? $id("home") : document.querySelector(".center");
    if (!box) return;
    box.classList.remove("seg-anim-l", "seg-anim-r"); void box.offsetWidth;
    box.classList.add((S.slideDir || 1) > 0 ? "seg-anim-l" : "seg-anim-r");
    setTimeout(function () { box.classList.remove("seg-anim-l", "seg-anim-r"); }, 260);
  }
  function setRng(v) {
    if (!v || RNG[v] == null) return;
    S.rng = v; S.zoom = null; S.chartSig = "";
    paintAccts();   // v82 — 기간 버튼을 누르면 계좌북 헤더(평가금 · {기간} · 비중)와 계좌별 손익이 곧바로 바뀐다
    drawChart(true);
    if (S.mode === "stock" && S.sel) loadCandles(S.sel);
    pushNav();
  }
  function keyMove(d) {
    var list = visibleHold(); if (!list.length) return;
    var i = -1; list.forEach(function (h, k) { if (h.code === S.keySel) i = k; });
    var j = Math.max(0, Math.min(list.length - 1, i < 0 ? (d > 0 ? 0 : list.length - 1) : i + d));
    S.keySel = list[j].code;
    var nodes = document.querySelectorAll("#rows .row[data-code]");
    for (var n = 0; n < nodes.length; n++) nodes[n].classList.toggle("kfocus", nodes[n].dataset.code === S.keySel);
    var sel = document.querySelector('#rows .row[data-code="' + S.keySel + '"]');
    if (sel && sel.scrollIntoView) sel.scrollIntoView({ block: "nearest" });
  }
  var SUPPRESS_CLICK = 0;
  function bindLongPress() {
    var timer = null, sx = 0, sy = 0, target = null, fired = false;
    document.addEventListener("touchstart", function (e) {
      if (!mob() || e.touches.length !== 1) { clearTimeout(timer); target = null; return; }
      var row = e.target.closest ? e.target.closest(".row[data-code], .rps[data-code], .hmtop[data-code], .hcell[data-code]") : null;
      if (!row) return;
      target = row; sx = e.touches[0].clientX; sy = e.touches[0].clientY; fired = false;
      clearTimeout(timer);
      timer = setTimeout(function () {
        fired = true; SUPPRESS_CLICK = Date.now() + 800;
        try { if (navigator.vibrate) navigator.vibrate(8); } catch (e2) {}
        openActionSheet(row.dataset.code);
      }, 420);
    }, { passive: true });
    document.addEventListener("touchmove", function (e) {
      if (!target) return;
      var t = e.touches[0];
      if (Math.abs(t.clientX - sx) > 10 || Math.abs(t.clientY - sy) > 10) { clearTimeout(timer); target = null; }
    }, { passive: true });
    document.addEventListener("touchend", function () {
      clearTimeout(timer);
      if (fired) { fired = false; SUPPRESS_CLICK = Date.now() + 140; }
      target = null;
    }, { passive: true });
    document.addEventListener("click", function (e) {
      if (Date.now() < SUPPRESS_CLICK) { SUPPRESS_CLICK = 0; e.stopPropagation(); e.preventDefault(); }
    }, true);
  }
  /* ── v46 · 좌우 스와이프 탭 전환 ──────────────────────────────────────
     홈 → 차트 → 보유 → 젠포트 → 전체. 차트 그림 위 드래그는 십자선을 보는
     제스처라, 거기서는 '짧게 튕기기'만 탭 전환으로 본다(느린 끌기는 십자선). */
  var SWIPE_NO = "button, a, input, textarea, select, [contenteditable], .ch-switch, .ch-tabs, .indtabs, "
    + ".hm-seg, #hmSeg, #wcToggle, .insp-bars, .bs-b, .jf, .insp, .bsheet, .help, .scrim, .scrim2, .lot";
  function swipeStep(dir) {
    var order = ["home", "chart", "hold", "gp", "all"];
    var cur = S.view === "all" ? 4 : order.indexOf(S.seg);
    if (cur < 0) cur = 0;
    var j = cur + dir;
    if (j < 0 || j >= order.length) return;
    if (j === 4) { setView("all"); return; }
    if (S.view === "all") setView("glance", true);
    S.slideDir = dir; setSeg(order[j]);
  }
  function bindSegSwipe() {
    var x0 = 0, y0 = 0, t0 = 0, act = false, fromChart = false;
    document.addEventListener("touchstart", function (e) {
      act = false;
      if (!mob() || e.touches.length !== 1) return;
      var t = e.target;
      if (!t.closest || !t.closest(".center, #segTabs, .rail-l, .rail-r, .bottom")) return;
      if (t.closest(SWIPE_NO)) return;
      fromChart = !!t.closest(".chart-wrap");
      act = true; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now();
    }, { passive: true });
    document.addEventListener("touchend", function (e) {
      if (!act) return; act = false;
      var t = e.changedTouches && e.changedTouches[0]; if (!t) return;
      var dx = t.clientX - x0, dy = t.clientY - y0, dt = Math.max(1, Date.now() - t0);
      // 차트 그림은 끌면 십자선이므로 '큰 거리 + 빠른 속도'일 때만 탭 전환으로 본다
      var need = fromChart ? 90 : 60, ratio = fromChart ? 2 : 1.4;
      var fast = fromChart ? (Math.abs(dx) / dt > 0.28) : (dt < 800);
      if (!(Math.abs(dx) > need && Math.abs(dx) > Math.abs(dy) * ratio && fast)) return;
      var tip = $id("tip"); if (fromChart && tip) tip.hidden = true;
      swipeStep(dx < 0 ? 1 : -1);
      SUPPRESS_CLICK = Date.now() + 240;   // 스와이프 직후 따라오는 탭(종목 선택)을 막는다
    }, { passive: true });
  }
  function bindChartZoom() {
    var wrap = $id("chartWrap"); if (!wrap) return;
    var pinch = null, pan = null, lastTap = 0, moved = false;
    function dist(e) { var a = e.touches[0], b = e.touches[1]; return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1; }
    wrap.addEventListener("touchstart", function (e) {
      if (!mob()) return;
      moved = false;
      if (e.touches.length === 2) {
        e.preventDefault();
        pinch = { d: dist(e), z: S.zoom ? S.zoom.slice() : [0, 1] };
        pan = null;
      } else if (e.touches.length === 1) {
        var now = Date.now();
        if (now - lastTap < 300 && S.zoom) { S.zoom = null; S.chartSig = ""; drawChart(true); lastTap = 0; return; }
        lastTap = now;
        pan = { x: e.touches[0].clientX, y: e.touches[0].clientY, z: S.zoom ? S.zoom.slice() : null, t: now };
      }
    }, { passive: false });
    wrap.addEventListener("touchmove", function (e) {
      if (!mob()) return;
      if (e.touches.length === 2 && pinch) {
        e.preventDefault();
        var scale = pinch.d / dist(e);
        var a = pinch.z[0], b = pinch.z[1], mid = (a + b) / 2;
        var half = Math.max(0.04, Math.min(0.5, (b - a) / 2 * scale));
        var na = Math.max(0, Math.min(1 - 2 * half, mid - half)), nb = Math.min(1, Math.max(na + 0.08, mid + half));
        S.zoom = [na, nb]; S.chartSig = ""; drawChart(true);
      } else if (pan && pan.z && e.touches.length === 1) {
        e.preventDefault();
        var dx = (e.touches[0].clientX - pan.x) / Math.max(120, wrap.clientWidth);
        var w = pan.z[1] - pan.z[0];
        var na2 = Math.max(0, Math.min(1 - w, pan.z[0] - dx));
        S.zoom = [na2, na2 + w]; S.chartSig = ""; drawChart(true); moved = true;
      }
    }, { passive: false });
    wrap.addEventListener("touchend", function (e) {
      if (e.touches.length === 0) { pinch = null; pan = null; }
      else if (e.touches.length === 1 && pinch) { pinch = null; }
    }, { passive: true });
    wrap.addEventListener("dblclick", function () { if (S.zoom) { S.zoom = null; S.chartSig = ""; drawChart(true); } });
  }
  function bindV43() {
    var ab = $id("accBtn"); if (ab) ab.addEventListener("click", openAccSheet);
    var bh = $id("btnHelp"); if (bh) bh.addEventListener("click", openHelp);
    var bl = $id("btnAlertLog"); if (bl) bl.addEventListener("click", function () { openAlertSheet(); });
    var bv = $id("btnView"); if (bv) bv.addEventListener("click", function () { toggleHeatmap(); });
    var msc = $id("mktSeg");
    if (msc) msc.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button[data-mkt]") : null;
      if (b) setMkt(b.dataset.mkt);
    });
    var bc = $id("btnCols"); if (bc) bc.addEventListener("click", function () { openSettingsSheet(); });
    var th = document.querySelector(".th");
    if (th) th.addEventListener("click", function (e) {
      var s = e.target.closest ? e.target.closest("span[data-sort]") : null; if (!s) return;
      var k = s.dataset.sort;
      if (S.sort === k) S.sortDir = -S.sortDir; else { S.sort = k; S.sortDir = -1; }
      paintRows();
    });
    var indt = $id("indTabs");
    if (indt) indt.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button[data-ind]") : null; if (!b) return;
      var k = b.dataset.ind;
      if (k === "rsi" && !S.ind.rsi) S.ind.macd = false;
      if (k === "macd" && !S.ind.macd) S.ind.rsi = false;
      S.ind[k] = !S.ind[k];
      S.chartSig = ""; drawChart(true);
    });
    var seoK = $id("seoKpis"); if (seoK) seoK.addEventListener("click", openSeoSheet);
    var fl = $id("feedList"); if (fl) fl.addEventListener("click", function (e) {
      var f = e.target.closest ? e.target.closest(".fitem") : null;
      var idx = f ? f.dataset.idx : S.feedPressed;
      S.feedPressed = null;
      if (idx != null && idx !== "") openJournalSheet(+idx);
    });
    if (fl) fl.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { var f = e.target.closest ? e.target.closest(".fitem") : null; if (f) { e.preventDefault(); openJournalSheet(+f.dataset.idx); } } });
    var lot = $id("lot");
    if (lot) {
      lot.addEventListener("click", openLotSheet);
      lot.addEventListener("keydown", function (e) { if (e.key === "Enter") openLotSheet(); });
    }
    var home = $id("home");
    if (home) home.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && e.target && e.target.id === "hmSparkCard") { e.preventDefault(); setSeg("chart"); }
    });
    if (home) home.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-hs],[data-seg-jump],[data-open],[data-jidx],#hmSparkCard,.hmtop") : null; if (!t) return;
      if (t.id === "hmSparkCard") { setSeg("chart"); return; }
      if (t.dataset.hs) { S.homeSeg = t.dataset.hs; S.homeSig = ""; drawHomeDonut(); return; }
      if (t.dataset.segJump) {
        var jg = t.dataset.segJump; setSeg(jg);
        var jb = jg === "hold" ? $id("rows") : (jg === "gp" ? $id("gpz") : null);
        if (jb) jb.scrollTop = 0;
        return;
      }
      if (t.dataset.open === "journal") { openJournalSheet(null); return; }
      if (t.dataset.open === "lottery") { openLotSheet(); return; }
      if (t.dataset.open === "seo") { openSeoSheet(); return; }
      if (t.dataset.jidx !== undefined) { openJournalSheet(+t.dataset.jidx); return; }
      if (t.classList.contains("hmtop") && t.dataset.code) { selectStock(t.dataset.code); return; }
    });
    var gpL = $id("gpList");
    if (gpL) gpL.addEventListener("click", function (e) {
      var r = e.target.closest ? e.target.closest(".rps,.rp") : null;
      if (r && r.dataset.code && r.dataset.code !== S.sel) selectStock(r.dataset.code);
    });
    var rad = $id("radarBody");
    if (rad) rad.addEventListener("click", function (e) {
      var r = e.target.closest ? e.target.closest(".rd") : null; if (!r || !r.dataset.code) return;
      var h = null; S.hold.forEach(function (x) { if (x.code === r.dataset.code && !h) h = x; });
      if (h) selectStock(r.dataset.code);
      else ntToast("warn", "보유 종목 아님", "젠포트 보유 기준 · 실제 이 계좌에 보유가 없습니다");
    });
    var hmap = $id("hmap");
    if (hmap) hmap.addEventListener("click", function (e) { var c = e.target.closest ? e.target.closest(".hcell") : null; if (c && c.dataset.code) selectStock(c.dataset.code); });
    var wct = $id("wcToggle");
    if (wct) wct.addEventListener("click", function (e) { var b = e.target.closest ? e.target.closest("button[data-wc]") : null; if (!b) return; S.wcPeriod = b.dataset.wc; paintWinners(); });
    var gc = $id("gateCard");
    if (gc) { gc.addEventListener("click", openGateSheet); gc.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openGateSheet(); } }); }
    var bsx = $id("bsX"); if (bsx) bsx.addEventListener("click", function () { bsheetClose(); });
    var bsc = $id("bsScrim"); if (bsc) bsc.addEventListener("click", function () { bsheetClose(); });
    var bsb = $id("bsBody"); if (bsb) bsb.addEventListener("click", onSheetClick);
    var hb = $id("helpBox"); if (hb) hb.addEventListener("click", function (e) { if (e.target.id === "helpBox") hb.hidden = true; });
    var hmSegEl = $id("hmSeg");
    if (hmSegEl) hmSegEl.addEventListener("click", function (e) { var b = e.target.closest ? e.target.closest("button[data-hs]") : null; if (b) { S.homeSeg = b.dataset.hs; S.homeSig = ""; drawHomeDonut(); } });
    (function () {
      var ab = $id("alertBtn"); if (!ab) return; var tm = null, fired = false;
      ab.addEventListener("touchstart", function () {
        if (!mob()) return; fired = false;
        tm = setTimeout(function () { fired = true; SUPPRESS_CLICK = Date.now() + 200; openAlertSheet(); }, 500);
      }, { passive: true });
      ["touchend", "touchmove", "touchcancel"].forEach(function (ev) {
        ab.addEventListener(ev, function () { clearTimeout(tm); if (ev === "touchend" && fired) { fired = false; SUPPRESS_CLICK = Date.now() + 140; } }, { passive: true });
      });
    })();
    bindSegSwipe(); bindLongPress(); bindChartZoom();
    window.addEventListener("resize", function () {
      clearTimeout(S.inkT);
      S.inkT = setTimeout(function () { moveSegInk(); if (S.hmapOn) paintHeatmap(); if (S.seg === "home" || S.view === "all") drawHomeSpark(); }, 120);
    });
  }
  function loadDeferred() {
    if (S._defBusy) return; S._defBusy = true;
    Promise.all([getJSON("seo.json"), getJSON("notes.json"), getJSON("lottery.json")]).then(function (r) {
      S._defBusy = false;
      if (r[0]) S.SEO = r[0];
      if (r[1]) S.NOTES = r[1];
      if (r[2]) S.LOT = r[2];
      paintSeo(); paintFeed(); paintLot(); paintInsights(); paintHome(true);
      D.ready = true;
      setTimeout(measureFit, 400);
    });
  }

  function measureFit() {
    D.fit = {
      inner: window.innerHeight, scroll: document.documentElement.scrollHeight,
      width: window.innerWidth, sw: document.documentElement.scrollWidth, cls: D.cls
    };
  }

  function boot() {
    // 프라이버시는 첫 페인트 전에 복원한다(잠깐이라도 진짜 숫자가 스치지 않게)
    S.pv = MC.pvGet();
    if (S.pv) {
      var pb = $id("btnPv");
      if (pb) { pb.classList.add("on"); pb.setAttribute("aria-pressed", "true"); }
    }
    try {
      NT.on = localStorage.getItem(NTK) === "1" && ("Notification" in window) && Notification.permission === "granted";
      var _hit = JSON.parse(localStorage.getItem(NTH) || "{}");
      NT.hit = (_hit && typeof _hit === "object" && !Array.isArray(_hit)) ? _hit : {};
      ntLoadSent();
    } catch (e) { NT.on = false; NT.hit = {}; NT.sent = {}; NT.sentDay = dayKey(); }
    ntBtn(); updateAlertBadge();
    loadStore(); loadPrefs();
    var qs = new URLSearchParams(location.search);
    var _view = qs.get("view") || localStorage.getItem(VW) || sessionStorage.getItem("money.view") || "glance";
    var _seg = qs.get("seg") || localStorage.getItem(SGK) || sessionStorage.getItem("money.seg") || "home";
    if (_seg === "seo") _seg = "home";
    var _acc = qs.get("acc") || sessionStorage.getItem("money.acc") || "all";
    var _rng = qs.get("rng") || sessionStorage.getItem("money.rng") || "today";
    S.filter = ACCT[_acc] ? _acc : "all";
    S.rng = RNG[_rng] == null ? "today" : _rng;
    applyTheme(document.documentElement.getAttribute("data-theme") || "dark", true);
    setView(_view, true);
    setSeg(_seg, true);
    syncFilterUI();
    paintMkt();
    paintSkeleton();
    initInspMemo();
    bcInit();
    bindPull();
    bindInspSwipe();
    // B17 — 첫 페인트엔 핵심 3파일만(약 1.75MB). seo/notes/lottery(1.5MB)는 렌더 뒤 지연 로드.
    Promise.all([getJSONReval("data.json"), getJSONReval("kiwoom_live.json"), getJSON("genport_live.json"),
      getJSONReval("data-series.json").catch(function () { return null; })])
      .then(function (r) {
        S.payload = r[0]; S.KW = r[1]; S.GP = r[2];
        // v76 — v70 분리된 장중 시계열(data-series.json)을 payload 에 합친다(snapshots·kw_*_series·trades).
        if (r[3]) { S.series = r[3]; try { MC.mergeDataSeries(S.payload, r[3]); } catch (e) { MC.warn("mergeDataSeries", e); } }
        if (r[1] && partialKw(r[1])) S.KW = null;
        S.fileSig = fileSig();
        renderAll();
        bind();
        bindV43();
        poll();
        pollAssetCharts(true);   // v76 — 오늘 1분봉 곡선용 보유 종목 1분봉
        setInterval(poll, 5000);
        setInterval(function () { refreshNow(true); }, 60000);
        loadOkx();
        gpfLoad().then(function () {
          gpfTick(); paintInsights();
          setTimeout(function () { var app = document.querySelector(".app"); if (app) app.classList.remove("pre"); }, 20);
        });
        setTimeout(loadDeferred, 30);
        D.ready = true;
        if (NT.on) ntStart();
        setTimeout(measureFit, 600);
        setTimeout(measureFit, 2600);
        var dl = qs.get("code");
        if (dl && selSubject(dl)) setTimeout(function () { selectStock(dl); }, 60);
        setTimeout(function () { moveSegInk(); drawHomeSpark(); if (S.seg === "home") paintHome(true); }, 140);
      })
      .catch(function (e) { D.errors.push("boot: " + e.message); });
  }

  boot();
})();
