#!/usr/bin/env python3
"""Money / Dashboard 라이브 하네스 v78 — 전수 클릭·시각·수치·계약 + CLS/롱태스크(들썩거림·렉) 검증기.

실행 그래프(그래프 엔지니어링):
  [Node 1: 정적/SW 계약 검사]  — sw.js·index.html·dashboard.html·money-app.js 버전/캐시 일치,
                                 CSS calc() 공백·var() 정의, skipWaiting 존재
  [Node 2: Index 동적 검사 × 6컨텍스트]  — PC 1440×900 / M 390×844 / 인앱 390×720 × 다크·라이트
        ├─ 부팅·재방문(SW 배너/대기 없음)
        ├─ v76/v77: data-series.json 병합 · 오늘 자산추이 09:00 실측 시작값(파이썬 독립 산출) · 끝값=총자산 1원 ·
        │           기간별 끝값 1원 일치 · NaN 0
        ├─ 4개 메인 탭(투자·매매일지·복권·메모·SEO·작업일지) + 서브탭 전환
        ├─ 투자: 계좌 6개 필터·기간 7개·차트모드·배당 탭 4개(월별 차트·범례·상세·12개월 표)
        │        ·종목 상세 시트·인사이트 시트·커맨드 팔레트(행·그룹·검색 필터)·전체지표 토글
        ├─ 깊은 카드 회귀(v70+ 단일 파일): 주도주(탭 클릭·빈 상태 안내)·시장 히트맵·젠포트(내일 매매 예상·
        │        요약·일반/ISA/코인 행)·X-Ray·관심종목·전환 요약·리밸런싱 · 스크롤 리빌 공개
        ├─ v69/v76 입출금 마커: 키움 일반 3달/전체 · 전체 계좌 3달/전체 글자 겹침 0 · 경계 이탈 0 ·
        │        같은 날짜 중복 0 · 1만원 미만 0 · 순수 투자수익 모드 0건
        └─ 수치 1원 산식: 5계좌 합산 vs 히어로 vs 자산배분 합, 기준→현재 vs 오늘 손익 배지
  [Node 3: Dashboard 동적 검사 × 6컨텍스트] — 부팅·재방문, 홈/차트/보유/젠포트 세그,
        v76/v77 오늘 자산추이 09:00 실측 시작값(상세=대시보드)·끝값=accTot 1원·기간별 NaN 0·
        입출금 마커(전체 기간) 겹침 0·순수 투자수익 모드 0건, 차트 툴팁·기간 버튼·지표,
        보유 행→상세 시트, 계좌 필터(PC 탭/모바일 시트), 툴바(도움말·알림 로그·금액 가리기)
  [Node 3.5: 안정성 관측 × PC_dark·M844_dark × 2페이지] — 부팅 후 18초 관측:
        layout-shift CLS=0 · 섹션 Y/높이 변동 0px · longtask 0 · index renderAll 0 / dashboard 보유목록 재렌더 0
  [Node 4: SHIP / DO-NOT-SHIP 판정]

v70 440e3b91 복원으로 단일 파일 구조(chunks/ 없음, MoneyCore.__impl 없음) · `.panel` 스크롤 리빌
(html.js-reveal .panel:not(.is-in){opacity:0}) · `#rows .row.more .plf` 푸터 · `window.__lead` 상태를 쓴다.
`op0` 은 '지금 뷰포트 안인데 투명한 패널'만 잡아 스크롤 리빌 대기를 오탐하지 않는다.

외부 네트워크(OKX WebSocket, 시세 중계 Worker 등) 차단·502 는 '외부 제약'으로 따로 세고
판정 실패로 잡지 않는다. 자사 same-origin 4xx/5xx·JS 오류·pageerror 만 실패.

종료 코드: 0 = SHIP, 1 = DO-NOT-SHIP
"""
import argparse
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from playwright.sync_api import sync_playwright

BASE_URL = "https://herzwolke7-lgtm.github.io/Money/"

# v75 — CLS·Long Task(들썩거림·렉) 관측은 대표 2컨텍스트(PC 다크 · 모바일 844 다크)에서 18초씩 본다.
STABILITY_VIEWS = {"PC_dark", "M844_dark"}
STABILITY_SECS = 18

VIEWS = [
    ("PC_dark",    {"width": 1440, "height": 900}, "dark"),
    ("PC_light",   {"width": 1440, "height": 900}, "light"),
    ("M844_dark",  {"width": 390, "height": 844}, "dark"),
    ("M844_light", {"width": 390, "height": 844}, "light"),
    ("M720_dark",  {"width": 390, "height": 720}, "dark"),
    ("M720_light", {"width": 390, "height": 720}, "light"),
]

SNAP_JS = r"""
() => {
  const qa = (s) => [...document.querySelectorAll(s)];
  const tx = (el) => (el && (el.innerText || el.textContent) || '').replace(/\s+/g, ' ').trim();
  const vis = (el) => {
    if (!el) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) <= 0.05 || el.hidden) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  };
  const vw = window.innerWidth;
  const out = { vw, sw: document.documentElement.scrollWidth, theme: document.documentElement.getAttribute('data-theme'), title: document.title };
  const SKIP = '.v17-dock, .tape-track, .tape, .tk-view, .tk-track, .pal-veil, .sheet-veil, .ins-veil, .scrim, .scrim2, .bsheet, .help, .fx-pop, .toast-wrap, .ptr, .v21-dhost, #v18HealthPop, .v18-hp, .swp';
  const over = [];
  for (const el of qa('body *')) {
    if (!vis(el) || el.closest(SKIP)) continue;
    let p = el, scrollable = false;
    while (p && p !== document.body) {
      const s = getComputedStyle(p);
      if (/(auto|scroll)/.test(s.overflowX) && p.scrollWidth > p.clientWidth + 1 && p.clientWidth > 2) { scrollable = true; break; }
      p = p.parentElement;
    }
    if (scrollable) continue;
    const r = el.getBoundingClientRect();
    if ((r.right > vw + 2 || r.left < -2) && el.offsetWidth > 8 && el.offsetHeight > 8) {
      over.push({ tag: el.tagName, id: el.id, cls: (typeof el.className === 'string' ? el.className : '').slice(0, 40), r: Math.round(r.right), t: tx(el).slice(0, 20) });
      if (over.length >= 10) break;
    }
  }
  out.over = over;
  const bodyTxt = document.body.innerText || '';
  const bad = []; const reB = /(NaN|undefined|Infinity|\[object Object\]|Invalid Date|null원|null%|NaN원|null\s*원)/g; let mb;
  while ((mb = reB.exec(bodyTxt)) && bad.length < 8) bad.push(bodyTxt.slice(Math.max(0, mb.index - 24), mb.index + 36).replace(/\s+/g, ' '));
  out.bad = bad;
  const idc = {}; for (const el of qa('[id]')) idc[el.id] = (idc[el.id] || 0) + 1;
  out.dupIds = Object.keys(idc).filter((k) => idc[k] > 1).slice(0, 10);
  // v78 — v70 복원의 스크롤 리빌(html.js-reveal .panel:not(.is-in){opacity:0}) 때문에 화면 밖 패널은 스크롤 전 투명하다.
  //        '지금 뷰포트에 걸쳐 있는데 투명한 패널'(진짜 안 보이는 패널)만 잡는다.
  out.op0 = qa('.panel').filter((p) => { const cs = getComputedStyle(p); if (cs.display === 'none' || cs.visibility === 'hidden' || p.hidden) return false; const r = p.getBoundingClientRect(); if (r.width <= 1 || r.height <= 1) return false; if (r.bottom <= 1 || r.top >= window.innerHeight - 1) return false; return parseFloat(cs.opacity) < 0.05; }).map((p) => p.id || (typeof p.className === 'string' ? p.className : '').slice(0, 30)).slice(0, 8);
  // inline handlers pointing at undefined globals
  const built = new Set(['if','for','while','switch','return','typeof','function','else','var','const','new','void','delete','this','event','document','window','String','Number','parseInt','parseFloat','Math','JSON','Date','Boolean','Array','Object','RegExp','setTimeout','clearTimeout','setInterval','isNaN','isFinite','requestAnimationFrame','encodeURIComponent','decodeURIComponent','alert','confirm','prompt','fetch','navigator','location','history','performance','console','localStorage','sessionStorage']);
  const miss = [];
  for (const el of qa('[onclick],[onkeydown],[oninput],[onchange]')) {
    const code = el.getAttribute('onclick') || el.getAttribute('onkeydown') || el.getAttribute('oninput') || el.getAttribute('onchange') || '';
    const reC = /(^|[^.\w$])([A-Za-z_$][\w$]*)\s*\(/g; let mm;
    while ((mm = reC.exec(code))) {
      const n = mm[2];
      if (built.has(n)) continue;
      if (typeof window[n] !== 'function') miss.push(n + ' @' + (el.id || el.tagName));
    }
  }
  out.missFn = [...new Set(miss)].slice(0, 10);
  // SVG/속성에 NaN·undefined
  const svgBad = [];
  for (const el of qa('svg *')) {
    for (const a of ['d','points','x','y','x1','y1','x2','y2','cx','cy','r','width','height','transform']) {
      const v = el.getAttribute && el.getAttribute(a);
      if (v && /NaN|undefined|Infinity/.test(v)) { svgBad.push(el.tagName + '.' + a); break; }
    }
    if (svgBad.length >= 5) break;
  }
  out.svgBad = svgBad;
  const attrBad = [];
  for (const el of qa('[title],[aria-label],[placeholder],[alt]')) {
    for (const a of ['title','aria-label','placeholder','alt']) {
      const v = el.getAttribute(a);
      if (v && /NaN|undefined|Infinity|\[object Object\]/.test(v)) { attrBad.push(el.tagName + '.' + a); break; }
    }
    if (attrBad.length >= 5) break;
  }
  out.attrBad = attrBad;
  // 핵심 로딩 문구가 남아 있는지(외부 Worker 의존 요소는 별도)
  const CORE_LOAD = ['asOf','insMeta','periodBasis','allocSum','splitSum'];
  out.loading = CORE_LOAD.filter((id) => { const e = document.getElementById(id); return e && vis(e) && /불러오는 중/.test(tx(e)); });
  const gv = (id) => { const e = document.getElementById(id); return e ? tx(e).slice(0, 120) : null; };
  const dv = (id) => { const e = document.getElementById(id); return e ? String(e.dataset.v != null ? e.dataset.v : '') : null; };
  out.nums = { totalV: dv('totalVal'), basis: gv('periodBasis'), pnl: gv('periodPnl'), asOf: gv('asOf'), tot: gv('tot'), totDl: gv('totDl') };
  const dock = document.getElementById('v17Dock');
  if (dock) { const r = dock.getBoundingClientRect(); const cs = getComputedStyle(dock); out.dock = { disp: cs.display, top: Math.round(r.top), bot: Math.round(r.bottom), h: Math.round(r.height), vh: window.innerHeight }; }
  return out;
}
"""

NUM_JS = r"""
() => {
  const q = (id) => document.getElementById(id);
  const txt = (id) => { const e = q(id); return e ? (e.innerText || e.textContent || '').replace(/\s+/g, ' ').trim() : ''; };
  const num = (s) => { const m = String(s || '').replace(/,/g, '').match(/-?\d+/); return m ? Number(m[0]) : null; };
  const out = { warns: (window.__jsWarn || []).slice(0, 10) };
  if (typeof payload === 'undefined' || !payload) return out;
  const L = payload.latest || {};
  const acct = (typeof currentAcct !== 'undefined') ? currentAcct : 'all';
  if (acct !== 'all') return out;
  const kw = Number((L.kiwoom || {}).total_est_krw) || 0, isa = Number((L.kiwoom_isa || {}).total_est_krw) || 0,
        toss = Number((L.toss || {}).total_est_krw) || 0, mirae = Number((L.mirae || {}).total_est_krw) || 0,
        okx = Number((L.okx || {}).total_krw) || 0;
  out.sumLatest = Math.round(kw + isa + toss + mirae + okx);
  out.heroV = num(q('totalVal') && q('totalVal').dataset.v);
  out.basis = txt('periodBasis');
  const bm = out.basis.match(/→\s*현재\s*([\d,]+)원/);
  out.basisCur = bm ? Number(bm[1].replace(/,/g, '')) : null;
  const bf = out.basis.match(/([\d,]+)원\s*→/);
  out.basisFrom = bf ? Number(bf[1].replace(/,/g, '')) : null;
  out.pnl = num(txt('periodPnl'));
  const pt = (((payload.period_summary || {}).today || {}).all) || null;
  out.ptInv = pt ? Math.round(Number(pt.inv_return_krw) || 0) : null;
  out.ptFlow = pt ? Math.round(Number(pt.net_flow_krw) || 0) : null;
  out.ptFrom = pt ? Math.round(Number(pt.from_total_krw) || 0) : null;
  const amts = ['allocKwAmt','allocIsaAmt','allocTossAmt','allocMiraeAmt','allocOkxAmt'].map((id) => num(txt(id))).filter((v) => v != null);
  out.allocSum = amts.length ? amts.reduce((a, b) => a + b, 0) : null;
  return out;
}
"""

# v76/v77 — 상세보기 오늘 자산추이(__lastChart)와 data-series 병합 상태를 읽는다.
IDX_CHART_JS = r"""
() => {
  const L = window.__lastChart || null;
  const pay = (typeof payload !== 'undefined' && payload) ? payload : null;
  const pts = (L && L.points) || [];
  const num = (v) => { const n = Number(v); return isFinite(n) ? n : null; };
  const cl = pts.map((p) => ({ ts: String(p.ts || p.date || ''), date: String(p.date || ''), total: num(p.total_krw), inv: num(p.inv_krw) }));
  const svg = document.getElementById('chartSvg');
  let svgBad = false;
  if (svg) {
    for (const el of svg.querySelectorAll('*')) {
      for (const a of el.attributes || []) { if (/NaN|undefined|Infinity/.test(a.value || '')) { svgBad = true; break; } }
      if (svgBad) break;
    }
  }
  return {
    label: L ? String(L.label || '') : '', intra: L ? !!L.isIntraday : null, n: cl.length,
    bad: cl.filter((p) => p.total === null || p.inv === null).length, svgBad,
    first: cl[0] || null, last: cl[cl.length - 1] || null,
    hero: Number(((document.getElementById('totalVal') || {}).dataset || {}).v || 0),
    snaps: pay ? (pay.snapshots || []).length : -1,
    live: pay ? (pay.kw_live_series || []).length : -1,
    isaLive: pay ? (pay.kw_isa_live_series || []).length : -1,
    trades: pay ? (pay.trades || []).length : -1,
    note: ((document.getElementById('chartNote') || {}).innerText || '').replace(/\s+/g, ' ').slice(0, 90)
  };
}
"""


def kst_now():
    import datetime as _dt
    return _dt.datetime.now(_dt.timezone(_dt.timedelta(hours=9)))


def _numf(v):
    try:
        n = float(v)
        return n if (n == n and abs(n) != float("inf")) else 0.0
    except Exception:
        return 0.0


def expected_today_series(base, timeout=25):
    """v77 — 오늘 '오늘 자산추이'의 실측 09:00 시작값을 data.json + data-series.json 에서 독립 산출한다.

    `MC.mergeTodayActualSeries` 와 같은 규칙(오늘 kw_live_series · kw_isa_live_series · snapshots 를
    ts 순으로 적용, 09:00 이전은 prePoint )을 브라우저 밖 파이썬에서 다시 계산해
    화면의 09:00 시작값이 490만원대 역산으로 회귀하지 않았는지 검증한다.
    """
    try:
        dj = json.loads(fetch(base, "data.json", timeout=timeout))
    except Exception:
        return None
    series = None
    try:
        series = json.loads(fetch(base, "data-series.json", timeout=timeout))
        try:
            raw = json.loads(fetch("https://raw.githubusercontent.com/", "herzwolke7-lgtm/Money/main/data-series.json?t=%d" % int(time.time() * 1000), timeout=timeout))
            if str(raw.get("updated_at") or "") > str((series or {}).get("updated_at") or ""):
                series = raw
        except Exception:
            pass
    except Exception:
        series = None
    if not series:
        return None
    date0 = kst_now().strftime("%Y-%m-%d")
    ps = ((dj.get("period_summary") or {}).get("today")) or {}
    hist = dj.get("history") or []
    base_row = None
    if ps.get("from_value_ts"):
        for r in hist:
            if str(r.get("value_ts") or r.get("ts") or "") >= str(ps["from_value_ts"]):
                base_row = r; break
    if base_row is None and hist:
        base_row = hist[0]
    TOT = ["kiwoom_krw", "kiwoom_isa_krw", "toss_krw", "mirae_krw", "okx_krw"]
    INV = ["kw_inv_krw", "kw_isa_inv_krw", "toss_inv_krw", "mirae_inv_krw", "okx_inv_krw"]
    st = {k: _numf((base_row or {}).get(k)) for k in TOT + INV}
    kl = [r for r in (series.get("kw_live_series") or []) if str(r.get("date")) == date0 and r.get("ts")]
    il = [r for r in (series.get("kw_isa_live_series") or []) if str(r.get("date")) == date0 and r.get("ts")]
    sn = [r for r in (series.get("snapshots") or []) if str(r.get("date")) == date0 and r.get("ts")]
    events = []
    for r in kl: events.append((str(r["ts"])[:19], "kw", r))
    for r in il: events.append((str(r["ts"])[:19], "isa", r))
    for r in sn: events.append((str(r["ts"])[:19], "snap", r))
    events.sort(key=lambda x: x[0])

    def apply(kind, r):
        if kind == "kw":
            if r.get("kiwoom_krw") is not None: st["kiwoom_krw"] = _numf(r.get("kiwoom_krw"))
            if r.get("kw_inv_krw") is not None: st["kw_inv_krw"] = _numf(r.get("kw_inv_krw"))
        elif kind == "isa":
            if r.get("kiwoom_isa_krw") is not None: st["kiwoom_isa_krw"] = _numf(r.get("kiwoom_isa_krw"))
            if r.get("kw_isa_inv_krw") is not None: st["kw_isa_inv_krw"] = _numf(r.get("kw_isa_inv_krw"))
        else:
            for k in TOT:
                if r.get(k) is not None: st[k] = _numf(r.get(k))
            for k in INV:
                if r.get(k) is not None: st[k] = _numf(r.get(k))

    i = 0; pts = []; start_min = date0 + "T09:00"
    while i < len(events):
        mk = events[i][0][:16]; last = events[i][0]
        while i < len(events) and events[i][0][:16] == mk:
            apply(events[i][1], events[i][2]); last = events[i][0]; i += 1
        o = {k: round(st[k]) for k in TOT + INV}
        o["ts"] = last
        o["total_krw"] = sum(o[k] for k in TOT)
        o["inv_krw"] = sum(o[k] for k in INV)
        if mk >= start_min: pts.append(o)
    out = {
        "date": date0,
        "snapshots": len(series.get("snapshots") or []),
        "kw_live_series": len(series.get("kw_live_series") or []),
        "kw_isa_live_series": len(series.get("kw_isa_live_series") or []),
        "trades": len(series.get("trades") or []),
        "series_updated": str(series.get("updated_at") or ""),
        "today_kw": len(kl), "has_today": len(kl) > 0,
        "first": None,
    }
    if pts:
        # 상세보기·대시보드 차트는 rebasePoints(기간 기준 행의 inv 를 뺀 값)로 그린다 — 화면의 inv_krw 와 같은 기준.
        base_inv = {k: _numf((base_row or {}).get(k)) for k in INV}
        inv_rebased = int(round(sum(pts[0].get(k, 0) - base_inv[k] for k in INV)))
        out["first"] = {"ts": pts[0]["ts"], "total": pts[0]["total_krw"], "inv": pts[0]["inv_krw"], "inv_rebased": inv_rebased}
    return out


# v75 — Core Web Vitals(CLS) + Long Task(렉) + Y좌표·높이 변동(들썩거림) 실시간 관측기.
#   부팅이 끝난 뒤 설치해 5초 시세 틱·30초/60초 자동 갱신을 지켜보며 잰다.
STAB_INSTALL_JS = r"""
() => {
  const S = window.__stab = { cls: 0, clsList: [], shifts: [], maxY: 0, maxH: 0, longtasks: [], slowFrames: 0, frames: 0, mut: 0, renderAll: 0, rowRebuild: 0 };
  const SEL = ['header', '.topbar', '.live-strip', '#tkView', '#heroCard', '.hero', '#heroSparkBox', '#totalVal', '#periodPnl', '#kpiGrid', '#acctCard', '#kiwoomCard', '#isaCard', '#tossCard', '#miraeCard', '#okxCard', '#perfCard', '#divCard', '#genportSection', '#xrayCard', '#accts', '#rows', '#chartWrap', '#gpList', '#insp', '#home', '#segTabs'];
  const snap = () => {
    const o = { _sy: Math.round(window.scrollY), _bh: Math.round(document.body.scrollHeight) };
    SEL.forEach((s, i) => { const el = document.querySelector(s); if (!el) return; const r = el.getBoundingClientRect(); o[i] = [Math.round(r.top * 10) / 10, Math.round(r.height * 10) / 10]; });
    return o;
  };
  let base = snap();
  const cmp = (why) => {
    const cur = snap();
    for (const k in cur) {
      const a = base[k], b = cur[k];
      if (k[0] === '_') { if (a !== b) S.shifts.push({ why, k, a, b }); continue; }
      if (!a || !b) { if (a || b) S.shifts.push({ why, k, a, b }); continue; }
      const dy = Math.abs(a[0] - b[0]), dh = Math.abs(a[1] - b[1]);
      if (dy > S.maxY) S.maxY = dy;
      if (dh > S.maxH) S.maxH = dh;
      if (dy >= 1 || dh >= 1) S.shifts.push({ why, k, a, b });
    }
    base = cur;
    S.shifts = S.shifts.slice(-40);
  };
  let last = performance.now();
  (function raf(t) { const dt = t - last; last = t; S.frames++; if (dt > 50) S.slowFrames++; requestAnimationFrame(raf); })(performance.now());
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) { S.cls += e.value; S.clsList.push(+e.value.toFixed(4)); } }).observe({ type: 'layout-shift' }); } catch (e) {}
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) S.longtasks.push(Math.round(e.duration)); }).observe({ type: 'longtask' }); } catch (e) {}
  const mo = new MutationObserver(ms => {
    S.mut += ms.length;
    for (const m of ms) if (m.type === 'childList' && m.target && m.target.id === 'rows' && (m.removedNodes || []).length > 3) S.rowRebuild++;
    cmp('mut');
  });
  mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'data-v', 'data-px', 'data-arr', 'aria-expanded'] });
  if (window.renderAll && !window.renderAll.__stab) { const o = window.renderAll; window.renderAll = function () { S.renderAll++; return o.apply(this, arguments); }; window.renderAll.__stab = 1; }
  return true;
}
"""


def fetch(base, path, timeout=25):
    url = urllib.parse.urljoin(base if base.endswith("/") else base + "/", path)
    req = urllib.request.Request(url, headers={"Cache-Control": "no-cache", "User-Agent": "money-live-harness"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", "replace")


def calc_bad(top):
    """CSS calc() 안 +,- 연산자 좌우 공백 누락 검사(식별자 내부 하이픈 제외)."""
    tc = re.sub(r"/\*[\s\S]*?\*/", "", top)
    bad = []
    for m in re.finditer(r"calc\(", tc):
        i = m.end(); depth = 1; j = i
        while j < len(tc) and depth:
            if tc[j] == "(": depth += 1
            elif tc[j] == ")": depth -= 1
            j += 1
        expr = tc[i:j - 1]
        k = 0; n = len(expr)
        while k < n:
            c = expr[k]
            if c in "+-":
                prev = expr[k - 1] if k else ""
                nxt = expr[k + 1] if k + 1 < n else ""
                # 식별자/단위/변수명 속 하이픈은 건너뛴다
                if c == "-" and ((prev.isalnum() or prev in "_-)") and (nxt.isalnum() or nxt in "_-.")):
                    k += 1; continue
                if c == "-" and (prev.isalpha() or prev == "-" or nxt == "-"):
                    k += 1; continue
                if prev == c or nxt == c:
                    k += 1; continue
                # 단항 부호(앞쪽 마지막 비공백 문자가 연산자/괄호/쉼표)는 유효하다
                ls = k - 1
                while ls >= 0 and expr[ls] in " \t\n": ls -= 1
                if ls < 0 or expr[ls] in "(*/+-,":
                    k += 1; continue
                if prev not in " \t\n" or nxt not in " \t\n":
                    bad.append(expr.strip()[:70])
                k += 1; continue
            k += 1
    return sorted(set(bad))[:5]


def check_static(base, failures, checks):
    try:
        sw = fetch(base, "sw.js")
        idx = fetch(base, "index.html")
        dash = fetch(base, "dashboard.html")
        app = fetch(base, "money-app.js")
        mcss = fetch(base, "money.css")
        dcss = fetch(base, "dashboard.css")
    except Exception as e:
        failures.append(f"[static] 계약 파일을 받지 못함: {e}")
        return {}
    ver_m = re.search(r'const VERSION\s*=\s*"money-v(\d+)-nocache"', sw)
    sw_ver = ver_m.group(1) if ver_m else None
    app_ver_m = re.search(r'MC\.__VER\s*=\s*"(\d+)"', app)
    app_ver = app_ver_m.group(1) if app_ver_m else None
    idx_vs = sorted(set(re.findall(r"\?v=(\d+)", idx)))
    dash_vs = sorted(set(re.findall(r"\?v=(\d+)", dash)))
    if not sw_ver: failures.append("[static] sw.js VERSION 패턴 없음")
    if sw_ver and app_ver != sw_ver:
        failures.append(f"[static] 버전 불일치: sw.js v{sw_ver} vs money-app MC.__VER={app_ver}")
    if sw_ver and idx_vs != [sw_ver]:
        failures.append(f"[static] index.html 자산 ?v={idx_vs} ≠ sw.js v{sw_ver}")
    if sw_ver and dash_vs and dash_vs != [sw_ver]:
        failures.append(f"[static] dashboard.html 자산 ?v={dash_vs} ≠ sw.js v{sw_ver}")
    if "self.skipWaiting()" not in sw:
        failures.append("[static] sw.js: install skipWaiting() 누락")
    for name, css in (("money.css", mcss), ("dashboard.css", dcss)):
        cb = calc_bad(css)
        if cb:
            failures.append(f"[static] {name} calc() 공백 누락: {cb[:3]}")
    # :root 변수 자기참조
    for name, css in (("money.css", mcss), ("dashboard.css", dcss)):
        tc = re.sub(r"/\*[\s\S]*?\*/", "", css)
        for dm in re.finditer(r"(--[\w-]+)\s*:\s*([^;{}]+);", tc):
            if re.search(r"var\(\s*" + re.escape(dm.group(1)) + r"\b", dm.group(2)):
                failures.append(f"[static] {name}: {dm.group(1)} 자기참조")
                break
    checks.append(f"[static] sw v{sw_ver} · MC.__VER={app_ver} · index ?v={idx_vs} · dashboard ?v={dash_vs} · calc/vars ok")
    return {"sw_ver": sw_ver}


class Runner:
    def __init__(self, base, shots=None):
        self.base = base if base.endswith("/") else base + "/"
        self.shots = shots
        self.failures = []
        self.checks = []
        self.states = 0
        self.ext_warn = set()
        self.today_first = {}   # v77 — 컨텍스트별 상세보기 오늘 자산추이 09:00 시작값(대시보드와 대조)
        self._exp_series = False

    def fail(self, msg):
        if msg not in self.failures:
            self.failures.append(msg)

    def shot(self, page, name):
        if not self.shots:
            return
        import os
        os.makedirs(self.shots, exist_ok=True)
        try:
            page.screenshot(path=f"{self.shots}/{name}.png")
        except Exception:
            pass

    def wait_fn(self, page, js, timeout=9000):
        t0 = time.time()
        while (time.time() - t0) * 1000 < timeout:
            try:
                if page.evaluate(js):
                    return True
            except Exception:
                pass
            page.wait_for_timeout(120)
        return False

    def expected_series(self):
        if self._exp_series is False:
            try:
                self._exp_series = expected_today_series(self.base)
            except Exception:
                self._exp_series = None
        return self._exp_series

    def snap(self, page, label, state, expect_no_loading=True, expect_no_op0=True):
        try:
            d = page.evaluate(SNAP_JS)
        except Exception as e:
            self.fail(f"[{label}] snapshot 실패 @{state}: {str(e)[:120]}")
            return None
        if expect_no_op0 and d.get("op0"):
            # v78 — 스크롤 리빌(is-in) 전환(0.35s) 중이거나 첫 시세 렌더 직후일 수 있어 한 번 더 기다려 재본다.
            page.wait_for_timeout(550)
            try:
                d2 = page.evaluate(SNAP_JS)
                d["op0"] = d2.get("op0") or []
            except Exception:
                pass
        self.states += 1
        if d["sw"] > d["vw"] + 1:
            self.fail(f"[{label}] 가로 넘침 @{state}: scrollWidth {d['sw']} > {d['vw']}")
        if d["over"]:
            self.fail(f"[{label}] 화면 밖 요소 @{state}: {d['over'][:2]}")
        if d["bad"]:
            self.fail(f"[{label}] NaN/undefined/Invalid Date @{state}: {d['bad'][:2]}")
        if d["dupIds"]:
            self.fail(f"[{label}] 중복 id @{state}: {d['dupIds']}")
        if expect_no_op0 and d["op0"]:
            self.fail(f"[{label}] 투명(.panel opacity 0) @{state}: {d['op0']}")
        if d["missFn"]:
            self.fail(f"[{label}] 정의 안 된 onclick 함수 @{state}: {d['missFn'][:3]}")
        if d["svgBad"]:
            self.fail(f"[{label}] SVG NaN/undefined @{state}: {d['svgBad'][:2]}")
        if d["attrBad"]:
            self.fail(f"[{label}] title/aria NaN/undefined @{state}: {d['attrBad'][:2]}")
        if expect_no_loading and d["loading"]:
            self.fail(f"[{label}] '불러오는 중' 잔존 @{state}: {d['loading']}")
        if d.get("dock") and d["dock"]["disp"] != "none":
            dr = d["dock"]
            if dr["h"] < 30 or dr["bot"] > dr["vh"] + 2:
                self.fail(f"[{label}] 모바일 독 가시성 이상 @{state}: {dr}")
        return d

    def stability(self, page, label, kind, secs=STABILITY_SECS):
        """v75 — 5초 틱·자동 갱신 중 CLS=0 · Y/H 변동 0px · 롱태스크 0 · 불필요한 전체 렌더 0."""
        if label not in STABILITY_VIEWS:
            return
        # v75 — 부팅 직후의 첫 시세·첫 차트 렌더를 기다린 뒤(안정 상태)부터 18초를 관측한다.
        if kind == "index":
            self.wait_fn(page, "()=>window.__qt && Object.keys(window.__qt.charts||{}).length>0 && document.querySelectorAll('#portfolioView .h-spark:not(.is-empty)').length>0 && document.querySelectorAll('#portfolioView .holding-row .h-day').length>0", 20000)
        else:
            self.wait_fn(page, "()=>document.querySelectorAll('#chart path').length>0 && document.querySelectorAll('#rows .row[data-code]').length>0", 15000)
        page.wait_for_timeout(2000)   # 첫 차트·뉴스 자리 잡기까지 기다린 뒤 관측
        try:
            page.evaluate(STAB_INSTALL_JS)
        except Exception as e:
            self.fail(f"[{label}] {kind} v75 안정성 관측기 설치 실패: {str(e)[:120]}")
            return
        page.wait_for_timeout(int(secs * 1000))
        try:
            s = page.evaluate("() => window.__stab")
        except Exception as e:
            self.fail(f"[{label}] {kind} v75 안정성 결과 읽기 실패: {str(e)[:120]}")
            return
        cls = round(float(s.get("cls") or 0), 5)
        maxy, maxh = float(s.get("maxY") or 0), float(s.get("maxH") or 0)
        shifts, lt = s.get("shifts") or [], s.get("longtasks") or []
        slow = int(s.get("slowFrames") or 0)
        ra, rr = int(s.get("renderAll") or 0), int(s.get("rowRebuild") or 0)
        if cls > 0.001:
            self.fail(f"[{label}] {kind} v75 {secs}s 관측 CLS {cls:.4f} > 0.001: {s.get('clsList')[:5]}")
        if maxy > 0.5 or maxh > 0.5 or shifts:
            self.fail(f"[{label}] {kind} v75 {secs}s 관측 레이아웃 들썩 {len(shifts)}건 · maxY {maxy}px · maxH {maxh}px: {shifts[:2]}")
        if lt:
            self.fail(f"[{label}] {kind} v75 {secs}s 관측 롱태스크 {len(lt)}건: {lt[:5]}")
        if kind == "index" and ra > 0:
            self.fail(f"[{label}] index v75 관측 중 불필요한 renderAll {ra}회")
        if kind == "dash" and rr > 0:
            self.fail(f"[{label}] dashboard v75 관측 중 보유목록 전체 재렌더 {rr}회")
        self.checks.append(
            f"[{label}] {kind} v75 안정성 {secs}s: CLS={cls} · Y변동 max {maxy}px · H변동 max {maxh}px · 들썩 {len(shifts)}건 · 롱태스크 {len(lt)}건 · 느린프레임 {slow} · mut {s.get('mut')} · renderAll {ra} · rowRebuild {rr}"
        )

    def click_text(self, page, sel, text, wait=250):
        ok = page.evaluate(
            "([sel,t])=>{const b=[...document.querySelectorAll(sel)].find(x=>(x.innerText||x.textContent||'').replace(/\\s+/g,' ').trim().includes(t)); if(!b) return false; b.click(); return true;}",
            [sel, text])
        page.wait_for_timeout(wait)
        return ok

    def click_id(self, page, id_, wait=250):
        ok = page.evaluate("(id)=>{const b=document.getElementById(id); if(!b) return false; b.click(); return true;}", id_)
        page.wait_for_timeout(wait)
        return ok

    # ───────────────────────── Index ─────────────────────────
    def run_index(self, browser, label, vp, theme):
        mobile = vp["width"] < 600
        wk_has_data = None
        ctx = browser.new_context(viewport=vp, is_mobile=mobile, has_touch=mobile, color_scheme=theme)
        ctx.add_init_script("try{localStorage.setItem('money-theme',%s)}catch(e){}" % json.dumps(theme))
        page = ctx.new_page()
        pg_err, cons, own_http = [], [], []
        page.on("pageerror", lambda e: pg_err.append(str(e)[:200]))
        page.on("console", lambda m: cons.append(m.text[:200]) if m.type == "error" else None)
        page.on("response", lambda r: own_http.append(f"{r.status} {r.url[:120]}") if r.status >= 400 and r.url.startswith(self.base) else (self.ext_warn.add(r.url.split('/')[2] + " " + str(r.status)) if r.status >= 400 else None))

        page.goto(self.base, wait_until="load", timeout=45000)
        self.wait_fn(page, "()=>!!(window.MoneyCore&&window.MoneyCore.__VER)&&!!document.getElementById('asOf')&&!/불러오는 중/.test(document.getElementById('asOf').textContent)&&document.getElementById('totalVal')&&document.getElementById('totalVal').dataset.v", 15000)
        page.wait_for_timeout(600)
        d = self.snap(page, f"{label}/index", "boot")
        self.shot(page, f"live_{label}_index_initial")

        # SW 재방문 — 새 버전 배너/대기 상태 없어야
        page.reload(wait_until="load", timeout=45000)
        self.wait_fn(page, "()=>!!document.getElementById('totalVal')&&document.getElementById('totalVal').dataset.v", 12000)
        page.wait_for_timeout(600)
        sw_info = page.evaluate("""async()=>{const reg=await navigator.serviceWorker.getRegistration(); const bar=document.getElementById('swReloadBar'); return {hasBar:!!bar, waiting:!!(reg&&reg.waiting), ver:window.MoneyCore&&window.MoneyCore.__VER};}""")
        if sw_info["hasBar"]: self.fail(f"[{label}] index 재방문 후 #swReloadBar 노출")
        if sw_info["waiting"]: self.fail(f"[{label}] index SW waiting 잔존")
        self.checks.append(f"[{label}] index SW ver={sw_info['ver']} bar={sw_info['hasBar']} waiting={sw_info['waiting']}")

        # 숫자 1원 산식 (전체 계좌)
        nm = page.evaluate(NUM_JS)
        if nm.get("warns"): self.fail(f"[{label}] MC.warn 누적(boot): {nm['warns'][:3]}")
        if nm.get("heroV") is None or nm.get("sumLatest") is None:
            self.fail(f"[{label}] index 수치 점검 불가: {nm}")
        else:
            if abs(nm["heroV"] - nm["sumLatest"]) > 1:
                self.fail(f"[{label}] 히어로 총자산({nm['heroV']}) ≠ 5계좌 합({nm['sumLatest']})")
            if nm.get("allocSum") is not None and abs(nm["allocSum"] - nm["heroV"]) > 1:
                self.fail(f"[{label}] 자산배분 합({nm['allocSum']}) ≠ 히어로({nm['heroV']})")
            if nm.get("basisCur") is not None and abs(nm["basisCur"] - nm["heroV"]) > 1:
                self.fail(f"[{label}] 기준→현재 현재값({nm['basisCur']}) ≠ 히어로({nm['heroV']})")
            if nm.get("ptInv") is not None and nm.get("pnl") is not None and abs(nm["pnl"] - nm["ptInv"]) > 1:
                self.fail(f"[{label}] 오늘 손익 배지({nm['pnl']}) ≠ 기간요약({nm['ptInv']})")
            if nm.get("ptInv") is not None and nm.get("basisFrom") is not None and nm.get("basisCur") is not None:
                expect = nm["basisCur"] - nm["basisFrom"] - (nm.get("ptFlow") or 0)
                if abs(expect - nm["ptInv"]) > 1:
                    self.fail(f"[{label}] 오늘 손익 산식 불일치: 현재−기준−순입금={expect} vs 요약 {nm['ptInv']}")

        # ── v76/v77 — data-series.json 병합 + 오늘 자산추이 09:00 실측 시작값(파이썬 독립 산출) · 끝값=힐어로 1원 ──
        exp = self.expected_series()
        self.wait_fn(page, "()=>{try{return !!(window.__lastChart && (window.__lastChart.points||[]).length>50 && typeof payload!=='undefined' && payload && (payload.snapshots||[]).length>0 && (payload.kw_live_series||[]).length>0);}catch(e){return false;}}", 12000)
        page.wait_for_timeout(300)
        ic = page.evaluate(IDX_CHART_JS)
        if ic["snaps"] <= 0 or ic["live"] <= 0 or ic["isaLive"] <= 0:
            self.fail(f"[{label}] v76 data-series.json 병합 누락: snapshots={ic['snaps']} kw_live={ic['live']} isa_live={ic['isaLive']}")
        elif exp and (ic["snaps"] < exp["snapshots"] or ic["live"] < exp["kw_live_series"] or ic["isaLive"] < exp["kw_isa_live_series"]):
            self.fail(f"[{label}] v76 data-series.json 병합 건수 부족: 화면 {ic['snaps']}/{ic['live']}/{ic['isaLive']} < 파일 {exp['snapshots']}/{exp['kw_live_series']}/{exp['kw_isa_live_series']}")
        if ic["bad"] > 0 or ic["svgBad"]:
            self.fail(f"[{label}] v77 오늘 자산추이 NaN/undefined: bad={ic['bad']} svgBad={ic['svgBad']}")
        if ic["n"] < 100:
            self.fail(f"[{label}] v77 오늘 자산추이 점 부족: n={ic['n']} label={ic['label'][:40]}")
        f0, l0 = ic.get("first") or {}, ic.get("last") or {}
        if not str(f0.get("ts") or "").startswith(kst_now().strftime("%Y-%m-%d") + "T09:0"):
            self.fail(f"[{label}] v77 오늘 자산추이 시작 시각이 09:00대가 아님: {f0.get('ts')}")
        if exp and exp.get("has_today") and exp.get("first"):
            e0 = exp["first"]
            if f0.get("total") is None or abs(int(f0["total"]) - int(e0["total"])) > 1:
                self.fail(f"[{label}] v77 오늘 09:00 실측 시작값 불일치: 화면 {f0.get('total')}원 vs data-series 실측 {e0['total']}원 (490만 역산 회귀 의심)")
            if f0.get("inv") is not None and abs(int(f0["inv"]) - int(e0["inv_rebased"])) > 1:
                self.fail(f"[{label}] v77 오늘 09:00 순수수익 불일치: 화면 {f0.get('inv')} vs 실측(rebase) {e0['inv_rebased']}")
        if l0.get("total") is None or abs(int(l0["total"]) - int(ic["hero"])) > 1:
            self.fail(f"[{label}] v77 오늘 자산추이 끝값({l0.get('total')}) ≠ 현재 총자산({ic['hero']}) 1원 일치 아님")
        try:
            import datetime as _dt
            lts = str(l0.get("ts") or "")
            t_end = _dt.datetime.fromisoformat(lts[:19]).replace(tzinfo=_dt.timezone(_dt.timedelta(hours=9)))
            age = abs((kst_now() - t_end).total_seconds())
            if age > 180:
                self.fail(f"[{label}] v77 오늘 자산추이 끝 시각이 현재와 {int(age)}s 차이(>180s): {lts}")
        except Exception:
            self.fail(f"[{label}] v77 오늘 자산추이 끝 시각 파싱 실패: {l0.get('ts')}")
        self.today_first[label] = {"first_ts": f0.get("ts"), "first_total": f0.get("total"), "last": l0.get("total"), "hero": ic["hero"]}
        self.checks.append(f"[{label}] v77 오늘 자산추이 시작 {f0.get('ts')} {f0.get('total')}원(실측 {exp['first']['total'] if exp and exp.get('first') else '—'}) · n={ic['n']} · 끝 {l0.get('total')}원=총자산 {ic['hero']}원 · snapshots {ic['snaps']}/kw_live {ic['live']}/isa {ic['isaLive']}")

        # ── v69 — 키움 실시간: 경량 요약본이 아니라 kiwoom_live.json 전체를 읽어 화면에 반영하는지 ──
        try:
            # v75 — 상세보기·대시보드처럼 Pages 와 raw 중 updated_at 이 더 새로운 파일을 기준으로 본다
            kl = json.loads(fetch(self.base, "kiwoom_live.json", timeout=25))
            try:
                kl_raw = json.loads(fetch("https://raw.githubusercontent.com/", "herzwolke7-lgtm/Money/main/kiwoom_live.json?t=%d" % int(time.time() * 1000), timeout=25))
                if str(kl_raw.get("updated_at") or "") > str(kl.get("updated_at") or ""):
                    kl = kl_raw
            except Exception:
                pass
            live_at = str(kl.get("updated_at") or "")
            live_names = [str(s.get("name") or "") for s in ((kl.get("kiwoom") or {}).get("stocks") or [])]
            il = page.evaluate("""()=>({
                rawAt: (typeof kwLiveRaw !== 'undefined' && kwLiveRaw) ? String(kwLiveRaw.updated_at || '') : '',
                rawNames: (typeof kwLiveRaw !== 'undefined' && kwLiveRaw && kwLiveRaw.kiwoom) ? (kwLiveRaw.kiwoom.stocks || []).map(s => String(s.name || '')) : null,
                hasFull: (typeof kwLiveRaw !== 'undefined' && kwLiveRaw) ? (kwLiveRaw.kw_transfers !== undefined) : false,
                syncV: ((document.getElementById('lsSyncV')||{}).innerText || '').replace(/\\s+/g,' ').trim(),
                kwTxt: ((document.getElementById('kwRows')||{}).innerText || ''),
                kwRows: document.querySelectorAll('#kwRows .holding-row').length
            })""")
            def _minute(s):
                m = re.search(r"(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})", str(s or ""))
                if not m:
                    return None
                import datetime as _dt
                return int(_dt.datetime(int(m.group(1)), int(m.group(2)), int(m.group(3)), int(m.group(4)), int(m.group(5))).timestamp()) // 60
            dmin = None; dlag = None
            if il["rawAt"] and live_at:
                a, b = _minute(il["rawAt"]), _minute(live_at)
                if a is not None and b is not None:
                    dmin = abs(a - b)
                    dlag = b - a   # 기준 파일 시각 − 화면 시각: 양수면 화면이 뒤처짐, 음수면 화면이 더 새 파일을 받음
            if not il["hasFull"]:
                self.fail(f"[{label}] index 키움 실시간 데이터가 kiwoom_live.json 전체가 아님(요약본 의심): rawAt={il['rawAt']}")
            if live_at and (dmin is None or dlag > 2):
                self.fail(f"[{label}] index 키움 실시간 시각이 kiwoom_live.json 보다 2분 이상 뒤처짐: 화면 {il['rawAt']} vs 파일 {live_at}")
            if live_at and (dmin is None or dlag > 2) and live_at[11:16] not in il["syncV"]:
                self.fail(f"[{label}] index 라이브 스트립 동기화 시각 불일치: 화면 '{il['syncV']}' vs 파일 {live_at[11:16]}")
            exp_names = (il["rawNames"] or live_names) if (dmin is None or dlag <= 0) else live_names
            missing = [n for n in exp_names if n and n.replace('*', '') not in il["kwTxt"].replace('*', '')]
            if missing:
                self.fail(f"[{label}] index 화면에 kiwoom_live.json 보유 종목 누락: {missing} (화면 {il['kwRows']}종목 / 파일 {len(exp_names)}종목)")
            if il["kwRows"] < len(exp_names):
                self.fail(f"[{label}] index 키움 보유 종목 수 불일치: 화면 {il['kwRows']} < kiwoom_live {len(exp_names)}")
            if il["rawNames"] is not None and live_names and dmin is not None and dmin <= 1 and len(il["rawNames"]) != len(live_names):
                self.fail(f"[{label}] index kiwoom_live.json 보유 종목 수 불일치: 화면 {len(il['rawNames'])} vs 파일 {len(live_names)}")
            self.checks.append(f"[{label}] v69 키움 실시간 full={il['hasFull']} at={il['rawAt']} 종목 화면 {il['kwRows']}/파일 {len(live_names)} 누락 {len(missing)}")
        except Exception as e:
            self.fail(f"[{label}] kiwoom_live.json 반영 검증 실패: {str(e)[:140]}")

        # ── v75 — 5초 시세 틱·자동 갱신 중 CLS·들썩거림·렉 관측 ──
        self.stability(page, label, "index")

        # ── 탭 순회 ──
        def main_tab(key):
            if mobile:
                page.evaluate("(k)=>{const b=document.querySelector('#v17Dock button[data-v17tab=\"'+k+'\"]'); if(b) b.click();}", key)
            else:
                txt = {"portfolio": "투자", "journal": "매매일지", "lottery": "복권", "notes": "메모", "worklog": "방글이"}[key]
                if key == "journal":
                    self.click_text(page, ".seg-nav .seg-btn", "투자", 150)
                else:
                    self.click_text(page, ".seg-nav .seg-btn", txt, 150)
                if key in ("portfolio", "journal"):
                    self.click_text(page, "#investSubNav .pill-btn", "자산 현황" if key == "portfolio" else "매매일지", 150)
            page.wait_for_timeout(650)

        main_tab("journal"); self.snap(page, f"{label}/index", "tab_journal")
        main_tab("lottery"); self.wait_fn(page, "()=>{const v=document.getElementById('lotteryView'); return v && v.offsetHeight>50 && (v.innerText||'').length>200;}", 6000); self.snap(page, f"{label}/index", "tab_lottery"); self.shot(page, f"live_{label}_index_lottery")
        main_tab("notes"); self.wait_fn(page, "()=>{const v=document.getElementById('notesView'); return v && v.offsetHeight>50;}", 6000); self.snap(page, f"{label}/index", "tab_notes"); self.shot(page, f"live_{label}_index_notes")
        # SEO (ops 서브탭)
        self.click_text(page, "#opsSubNav .pill-btn", "SEO", 600)
        self.wait_fn(page, "()=>{const v=document.getElementById('seoView'); return v && v.offsetHeight>50 && (v.innerText||'').length>500;}", 8000)
        self.snap(page, f"{label}/index", "tab_seo"); self.shot(page, f"live_{label}_index_seo")
        # SEO 필터
        for f in ("미색인만", "구글 X", "네이버 X", "다음 X", "전체"):
            if self.click_text(page, "#smxFilter button", f, 180):
                self.snap(page, f"{label}/index", "seo_filter_" + f.replace(" ", "_"))
        # 메모 검색·카테고리
        self.click_text(page, "#opsSubNav .pill-btn", "알림 메모장", 500)
        self.click_text(page, "#notesView .pill-btn", "주식", 250); self.snap(page, f"{label}/index", "note_cat")
        self.click_text(page, "#notesView .pill-btn", "전체", 250)
        self.click_text(page, "#notesView button", "순차 보기", 450)
        self.snap(page, f"{label}/index", "note_reader")
        self.click_text(page, "#noteReader button", "닫기", 300)
        main_tab("worklog"); self.wait_fn(page, "()=>{const v=document.getElementById('worklogView'); return v && v.offsetHeight>50 && (v.innerText||'').length>500;}", 9000)
        self.snap(page, f"{label}/index", "tab_worklog"); self.shot(page, f"live_{label}_index_worklog")

        # ── 투자 탭 복귀 ──
        main_tab("portfolio")
        self.wait_fn(page, "()=>{const v=document.getElementById('portfolioView'); return v && v.offsetHeight>100;}", 6000)
        page.evaluate("()=>window.scrollTo(0,0)"); page.wait_for_timeout(200)

        # 계좌 필터
        for acc, name in (("kiwoom", "키움 일반"), ("isa", "키움 ISA"), ("toss", "토스 연금"), ("mirae", "미래에셋"), ("okx", "OKX"), ("all", "전체")):
            self.click_text(page, "#acctTabs .pill-btn", name, 350)
            self.snap(page, f"{label}/index", "acct_" + acc, expect_no_loading=(acc == "all"))
        # 기간 버튼 · 차트 모드
        for pl in ("오늘", "1주", "1달", "3달", "6개월", "1년", "전체"):
            self.click_text(page, ".p-btn", pl, 140)
        # v77 — 기간별 끝점 = 현재 총자산 1원 일치 · NaN/SVG NaN 0 · 오늘 시작값 재조회 일치
        for per_name in ("오늘", "1주", "3달", "전체"):
            self.click_text(page, ".p-btn", per_name, 420)
            self.wait_fn(page, "()=>{const L=window.__lastChart; return !!L && String(L.label||'').indexOf(%s)===0 && (L.points||[]).length>0;}" % json.dumps(per_name), 4000)
            page.wait_for_timeout(250)
            pc = page.evaluate(IDX_CHART_JS)
            if pc["bad"] > 0 or pc["svgBad"]:
                self.fail(f"[{label}] v77 {per_name} 자산추이 NaN/undefined: bad={pc['bad']} svgBad={pc['svgBad']}")
            if per_name != "오늘" and pc["n"] < 2:
                self.fail(f"[{label}] v77 {per_name} 자산추이 점 부족: n={pc['n']}")
            if not pc.get("last") or pc["last"].get("total") is None or abs(int(pc["last"]["total"]) - int(pc["hero"])) > 1:
                self.fail(f"[{label}] v77 {per_name} 자산추이 끝값({(pc.get('last') or {}).get('total')}) ≠ 현재 총자산({pc['hero']}) 1원 일치 아님")
            if per_name == "오늘" and pc.get("first") and (self.today_first.get(label) or {}).get("first_total") is not None:
                if abs(int(pc["first"]["total"]) - int(self.today_first[label]["first_total"])) > 1:
                    self.fail(f"[{label}] v77 오늘 자산추이 재조회 시작값 변동: {pc['first']['total']} vs {self.today_first[label]['first_total']}")
            if per_name == "전체":
                self.checks.append(f"[{label}] v77 기간별 자산추이: 오늘/1주/3달/전체 NaN 0 · 끝값=현재 총자산 1원 일치 (전체 n={pc['n']}, 끝 {pc['last']['total'] if pc.get('last') else None}={pc['hero']})")
        self.click_text(page, ".p-btn", "전체", 200)
        self.click_text(page, "#chartModeSeg button", "순수 투자수익", 150)
        self.click_text(page, "#chartModeSeg button", "총자산", 150)
        self.snap(page, f"{label}/index", "periods_chartmode")

        # 전체 지표 펼치기 (모바일)
        if mobile:
            self.click_id(page, "lsToggle", 250); self.snap(page, f"{label}/index", "live_strip_open")
        # 종목 상세 시트
        opened = page.evaluate("()=>{const r=document.querySelector('#kwRows .holding-row, .holding-row'); if(!r) return false; r.click(); return true;}")
        if not opened:
            self.fail(f"[{label}] 보유 종목 행을 찾지 못함")
        else:
            self.wait_fn(page, "()=>{const s=document.getElementById('stockSheet'); return s && s.classList.contains('on');}", 4000)
            page.wait_for_timeout(450)
            sh = page.evaluate("()=>({on:(document.getElementById('stockSheet')||{}).classList?.contains('on'), name:(document.getElementById('shName')||{}).textContent, len:((document.getElementById('shBody')||{}).innerText||'').length})")
            if not sh["on"] or not sh["name"] or sh["len"] < 30:
                self.fail(f"[{label}] 종목 상세 시트 이상: {sh}")
            self.snap(page, f"{label}/index", "stock_sheet")
            self.click_id(page, "shClose", 300)
        # 인사이트 시트
        opened = page.evaluate("()=>{const c=document.querySelector('#insGrid > *'); if(!c) return false; c.click(); return true;}")
        if opened:
            self.wait_fn(page, "()=>{const s=document.getElementById('insSheet'); return s && s.classList.contains('on');}", 3000)
            page.wait_for_timeout(450)
            self.snap(page, f"{label}/index", "ins_sheet")
            page.evaluate("()=>{try{insClose()}catch(e){}}"); page.wait_for_timeout(250)
        # 커맨드 팔레트 — v70+ 단일 파일 팔레트: 행·그룹(이동/동작) 생성 · 검색 필터 (v61PalCats 칩 없음)
        page.evaluate("()=>{try{palOpen()}catch(e){}}"); page.wait_for_timeout(350)
        pal = page.evaluate("()=>({rows:document.querySelectorAll('#palList .pal-row').length, grps:[...document.querySelectorAll('#palList .pal-grp')].map(e=>(e.textContent||'').trim()), veil:!!(document.getElementById('palVeil')||{}).classList?.contains('on')})")
        if pal["rows"] < 6 or len(pal["grps"]) < 2 or not pal["veil"]:
            self.fail(f"[{label}] 커맨드 팔레트 행/그룹 이상: {pal}")
        else:
            page.evaluate("()=>{try{palInputChange('배당')}catch(e){}}"); page.wait_for_timeout(120)
            visn = page.evaluate("()=>document.querySelectorAll('#palList .pal-row').length")
            if not (1 <= visn < pal["rows"]):
                self.fail(f"[{label}] 팔레트 검색 필터 미작동: {visn}/{pal['rows']}")
            page.evaluate("()=>{try{palInputChange('')}catch(e){}}"); page.wait_for_timeout(150)
        page.evaluate("()=>{try{palClose()}catch(e){}}"); page.wait_for_timeout(150)

        # 배당 탭 — v77 월별·일정: 막대 차트 · 머리글 · 범례 · 선택 달 상세 · 12개월 표 (v68 #divNetNote 없음)
        page.evaluate("()=>{const c=document.getElementById('divCard'); if(c) c.scrollIntoView({block:'start'});}"); page.wait_for_timeout(900)
        self.click_text(page, "#dvSeg .dv-seg-btn", "월별", 500)
        self.wait_fn(page, "()=>{const s=document.getElementById('divMonthChart'); return !!s && s.children.length>0 && ((document.getElementById('divMonthLegend')||{}).innerText||'').trim().length>8;}", 5000)
        dv = page.evaluate("""()=>({
            kids:(document.getElementById('divMonthChart')||{}).children?.length||0,
            head:((document.getElementById('divMonthHead')||{}).innerText||'').replace(/\\s+/g,' ').trim().slice(0,40),
            legend:((document.getElementById('divMonthLegend')||{}).innerText||'').replace(/\\s+/g,' ').trim().length,
            detail:((document.getElementById('divMonthDetail')||{}).innerText||'').replace(/\\s+/g,' ').trim().length,
            rows:document.querySelectorAll('#divMonthTable .dv-mrow').length,
            sub:((document.getElementById('divCardSub')||{}).innerText||'').trim(),
            model:!!window.__dvMonthModel
        })""")
        if dv["kids"] < 5 or not dv["head"] or dv["legend"] < 8 or dv["detail"] < 8 or dv["rows"] < 12 or not dv["model"]:
            self.fail(f"[{label}] 배당 월별 차트/머리글/범례/상세/표 누락: {dv}")
        for t in ("배당 성장", "시뮬", "종목 구성"):
            self.click_text(page, "#dvSeg .dv-seg-btn", t, 250)
        self.snap(page, f"{label}/index", "dividend_tabs")

        # 깊은 카드 회귀 (v70+ 단일 파일) — 끝까지 스크롤해 리빌 공개 + 아래 카드들이 실제 내용을 그리는지
        for i in range(1, 25):
            page.evaluate("(y)=>window.scrollTo(0,y)", i * 420); page.wait_for_timeout(110)
        page.evaluate("()=>{const e=document.getElementById('perfCard'); if(e) e.scrollIntoView({block:'center'});}")
        self.wait_fn(page, "()=>{const n=document.getElementById('chartNote'); return !!n && !/불러오는 중/.test(n.textContent||'') && document.querySelectorAll('#chartSvg path').length>0;}", 6000)
        page.evaluate("()=>{const e=document.getElementById('genportSection'); if(e) e.scrollIntoView({block:'center'});}")
        self.wait_fn(page, "()=>{const t=(document.getElementById('gpForecast')||{}).innerText||''; return t.length>20 && !/계산 중/.test(t) && ((document.getElementById('gpfAsOf')||{}).textContent||'').length>0 && !/불러오는 중/.test((document.getElementById('gpfAsOf')||{}).textContent||'');}", 9000)
        page.wait_for_timeout(500)   # 리빌 전환(0.35s) 완료 대기
        deep = page.evaluate("""()=>({
            gp:((document.getElementById('gpForecast')||{}).innerText||'').replace(/\\s+/g,' ').slice(0,40),
            gpfAsOf:((document.getElementById('gpfAsOf')||{}).innerText||'').trim(),
            gpSummary:((document.getElementById('gpSummary')||{}).innerText||'').replace(/\\s+/g,' ').trim().slice(0,60),
            kwRows:((document.getElementById('kwGenportRows')||{}).innerText||'').trim().length,
            isaRows:((document.getElementById('isaGenportRows')||{}).innerText||'').trim().length,
            cnRows:((document.getElementById('cnGenportList')||{}).innerText||'').trim().length,
            kwMeta:((document.getElementById('kwGenportMeta')||{}).innerText||'').trim(),
            isaMeta:((document.getElementById('isaGenportMeta')||{}).innerText||'').trim(),
            cnMeta:((document.getElementById('cnGenportMeta')||{}).innerText||'').trim(),
            leadMeta:((document.getElementById('leadMeta')||{}).textContent||''),
            xray:((document.getElementById('xrayCard')||{}).innerText||'').length,
            watch:((document.getElementById('watchCard')||{}).innerText||'').length,
            mkt:((document.getElementById('mktCard')||{}).innerText||'').length,
            rebal:((document.getElementById('rebalCard')||{}).innerText||'').length,
            transfer:((document.getElementById('transferSummaryCard')||{}).innerText||'').length,
            chartPaths:document.querySelectorAll('#chartSvg path').length,
            chartNote:((document.getElementById('chartNote')||{}).textContent||''),
            warns:(window.__jsWarn||[]).slice(0,8)
        })""")
        if deep["gp"] and "계산 중" in deep["gp"]:
            self.fail(f"[{label}] 젠포트 내일 매매 예상이 계속 '계산 중': {deep['gp'][:40]}")
        if not deep["gp"] or not deep["gpfAsOf"] or "불러오는 중" in deep["gpfAsOf"]:
            self.fail(f"[{label}] 젠포트 내일 매매 예상(#gpForecast) 비어 있음: gp={deep['gp']!r} asOf={deep['gpfAsOf']!r}")
        if not deep["gpSummary"] or deep["kwRows"] < 12 or deep["isaRows"] < 12 or deep["cnRows"] < 8:
            self.fail(f"[{label}] 젠포트 카드 내용 누락: summary={deep['gpSummary']!r} kw={deep['kwRows']} isa={deep['isaRows']} cn={deep['cnRows']}")
        for k in ("kwMeta", "isaMeta", "cnMeta"):
            if "불러오는 중" in str(deep[k] or ""):
                self.fail(f"[{label}] 젠포트 {k} 가 계속 '불러오는 중': {deep[k]!r}")
        if deep["leadMeta"] and "불러오는 중" in deep["leadMeta"]:
            self.fail(f"[{label}] 주도주 메타가 계속 '불러오는 중'")
        if deep["xray"] < 30 or deep["watch"] < 20 or deep["mkt"] < 30 or deep["rebal"] < 30 or deep["transfer"] < 30:
            self.fail(f"[{label}] 깊은 카드 내용 누락: xray={deep['xray']} watch={deep['watch']} mkt={deep['mkt']} rebal={deep['rebal']} transfer={deep['transfer']}")
        if deep["warns"]:
            self.fail(f"[{label}] MC.warn(깊은 카드): {deep['warns'][:3]}")
        if (not deep["chartNote"]) or "불러오는 중" in deep["chartNote"] or deep["chartPaths"] < 1:
            self.fail(f"[{label}] 자산추이 chartNote/차트 미갱신: paths={deep['chartPaths']} note={deep['chartNote'][:60]}")
        self.snap(page, f"{label}/index", "deep_cards", expect_no_loading=False)
        self.shot(page, f"live_{label}_index_deep")

        # ── 주도주 (v70+ 단일 파일): #leadRows .lead-row 실제 노출 · 활성 탭=window.__lead · 탭 클릭 · 빈 상태 안내 ──
        page.evaluate("()=>{const e=document.getElementById('leadCard'); if(e) e.scrollIntoView({block:'center'});}")
        self.wait_fn(page, "()=>document.querySelectorAll('#leadRows .lead-row').length>0 || !!document.querySelector('#leadRows .sh-empty')", 9000)
        page.wait_for_timeout(250)
        lead = page.evaluate("""()=>({
            rows: document.querySelectorAll('#leadRows .lead-row').length,
            meta: ((document.getElementById('leadMeta')||{}).textContent||'').trim(),
            empty: ((document.querySelector('#leadRows .sh-empty')||{}).textContent||'').trim(),
            marketOn: ['leadKospi','leadKosdaq','leadUs'].filter(id=>document.getElementById(id)&&document.getElementById(id).classList.contains('is-on')).length,
            kindOn: ['leadUp','leadValue'].filter(id=>document.getElementById(id)&&document.getElementById(id).classList.contains('is-on')).length,
            lead: window.__lead || null,
            counts: (window.__fd && window.__fd.leaders) ? Object.fromEntries(Object.entries(window.__fd.leaders).map(([m,v])=>[m,{up:(v.up||[]).length,value:(v.value||[]).length}])) : null
        })""")
        if wk_has_data is None:
            wk_has_data = False
            try:
                wj = json.loads(fetch(self.base, "https://kr-stock-quote.money-quotes.workers.dev/?leaders=1", timeout=15))
                wl = wj.get("leaders") or wj
                for m, v in wl.items():
                    if isinstance(v, dict) and (len(v.get("up") or []) or len(v.get("value") or [])):
                        wk_has_data = True
            except Exception as e:
                self.ext_warn.add("leaders-worker " + str(e)[:40])
        if wk_has_data and lead["rows"] < 1:
            self.fail(f"[{label}] 시장 주도주 #leadRows .lead-row 0건 (Worker에 데이터 있음: {lead.get('counts')}, meta={lead['meta'][:40]})")
        if lead["rows"] >= 1:
            cur = lead.get("lead") or {}
            want_m = {"kospi": "leadKospi", "kosdaq": "leadKosdaq", "us": "leadUs"}.get(cur.get("market"))
            want_k = "leadValue" if cur.get("kind") == "value" else "leadUp"
            on_ids = page.evaluate("()=>[...document.querySelectorAll('.lead-btn.is-on')].map(b=>b.id)")
            if lead["marketOn"] != 1 or lead["kindOn"] != 1 or want_m not in on_ids or want_k not in on_ids:
                self.fail(f"[{label}] 주도주 활성 탭 불일치: lead={cur} on={on_ids} marketOn={lead['marketOn']} kindOn={lead['kindOn']}")
            # 탭 클릭 → window.__lead 상태 · active · 행 갱신 (v77은 자동 폴백 없이 고른 탭만 그린다)
            tgt_kind = "value" if cur.get("kind") != "value" else "up"
            tgt_kind_id = "leadValue" if tgt_kind == "value" else "leadUp"
            tgt_market = "kospi" if cur.get("market") != "kospi" else "us"
            tgt_market_id = {"kospi": "leadKospi", "kosdaq": "leadKosdaq", "us": "leadUs"}[tgt_market]
            page.evaluate("(id)=>{const b=document.getElementById(id); if(b) b.click();}", tgt_kind_id); page.wait_for_timeout(220)
            st1 = page.evaluate("()=>({lead:window.__lead||null, rows:document.querySelectorAll('#leadRows .lead-row').length, empty:((document.querySelector('#leadRows .sh-empty')||{}).textContent||'').trim(), on:[...document.querySelectorAll('.lead-btn.is-on')].map(b=>b.id), meta:((document.getElementById('leadMeta')||{}).textContent||'').trim()})")
            if (st1["lead"] or {}).get("kind") != tgt_kind or tgt_kind_id not in st1["on"]:
                self.fail(f"[{label}] 주도주 종류 탭 클릭 미반영: {st1}")
            if st1["rows"] < 1 and not st1["empty"]:
                self.fail(f"[{label}] 주도주 종류 탭 변경 후 행·빈 안내 모두 없음: {st1}")
            page.evaluate("(id)=>{const b=document.getElementById(id); if(b) b.click();}", tgt_market_id); page.wait_for_timeout(250)
            st2 = page.evaluate("()=>({lead:window.__lead||null, rows:document.querySelectorAll('#leadRows .lead-row').length, empty:((document.querySelector('#leadRows .sh-empty')||{}).textContent||'').trim(), on:[...document.querySelectorAll('.lead-btn.is-on')].map(b=>b.id)})")
            if (st2["lead"] or {}).get("market") != tgt_market or (st2["lead"] or {}).get("touched") is not True or tgt_market_id not in st2["on"]:
                self.fail(f"[{label}] 주도주 시장 탭 클릭/수동선택(touched) 미반영: {st2}")
            if st2["rows"] < 1 and not st2["empty"]:
                self.fail(f"[{label}] 주도주 시장 탭 변경 후 행·빈 안내 모두 없음: {st2}")
            # 빈 데이터 상태 — v77은 자동 폴백 없이 .sh-empty 안내를 보여 준다. 끝나면 원래 상태로 원복.
            eb = page.evaluate("""()=>{
                if (!window.__fd || !window.__fd.leaders || typeof renderLeaders !== 'function') return null;
                const FD = window.__fd, LEAD = window.__lead;
                const origData = FD.leaders, o = { market: LEAD.market, kind: LEAD.kind, touched: LEAD.touched };
                FD.leaders = { kospi: {up: [], value: []}, kosdaq: {up: [], value: []}, us: {up: [], value: []} };
                renderLeaders(false);
                const out = { empty: ((document.querySelector('#leadRows .sh-empty')||{}).textContent||'').trim().slice(0, 40), rows: document.querySelectorAll('#leadRows .lead-row').length, meta: ((document.getElementById('leadMeta')||{}).textContent||'').trim() };
                FD.leaders = origData; LEAD.market = o.market; LEAD.kind = o.kind; LEAD.touched = o.touched;
                renderLeaders(false);
                out.restore = document.querySelectorAll('#leadRows .lead-row').length;
                return out;
            }""")
            if eb is not None:
                if eb["rows"] != 0 or not eb["empty"]:
                    self.fail(f"[{label}] 주도주 빈 데이터 상태 안내(.sh-empty) 누락: {eb}")
                if eb["restore"] < 1:
                    self.fail(f"[{label}] 주도주 빈 상태 검증 후 원복 실패: {eb}")
            # 원래 시장·종류 탭으로 되돌리기
            page.evaluate("(ids)=>{ids.forEach(id=>{const b=document.getElementById(id); if(b) b.click();});}", [{"kospi": "leadKospi", "kosdaq": "leadKosdaq", "us": "leadUs"}.get(cur.get("market"), "leadUs"), "leadValue" if cur.get("kind") == "value" else "leadUp"])
            page.wait_for_timeout(200)
        self.checks.append(f"[{label}] 주도주(v77) rows={lead['rows']} lead={lead.get('lead')} meta={lead['meta'][:30]} worker_data={wk_has_data}")
        self.shot(page, f"live_{label}_v69_lead")
        self.snap(page, f"{label}/index", "v69_lead", expect_no_loading=False)

        # ── v69 ② 자산 추이 차트 입출금 마커(.tr-mk text) 겹침 0건 — 키움 일반 3달/전체 + 순수수익 모드 0건 ──
        def chart_overlap():
            return page.evaluate("""()=>{
                const svg = document.getElementById('chartSvg');
                if (!svg) return { err: 'no svg' };
                const vb = svg.viewBox.baseVal || { width: 0, height: 0 };
                const txts = [...svg.querySelectorAll('.tr-mk text')];
                const rects = txts.map(t => { const r = t.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, t: t.textContent }; });
                const overlaps = [];
                for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) {
                    const a = rects[i], b = rects[j];
                    const ix = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
                    const iy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
                    if (ix > 0.2 && iy > 0.2) overlaps.push([a.t, b.t, Math.round(ix), Math.round(iy)]);
                }
                const oob = [];
                for (const t of txts) {
                    try { const b = t.getBBox(); if (b.x < -0.5 || b.x + b.width > vb.width + 0.5 || b.y < -0.5 || b.y + b.height > vb.height + 0.5) oob.push(t.textContent); } catch (e) {}
                }
                const mks = [...svg.querySelectorAll('.tr-mk')];
                const dates = mks.map(g => g.getAttribute('data-date'));
                return { markers: mks.length, texts: txts.map(t => t.textContent), overlaps, oob,
                    dates, dupDates: dates.length - new Set(dates).size,
                    nets: (window.__trMarkers || []).map(m => m.net),
                    note: (document.getElementById('chartNote') || {}).textContent || '' };
            }""")
        self.click_text(page, "#acctTabs .pill-btn", "키움 일반", 400)
        self.click_text(page, ".p-btn", "3달", 250)
        self.click_text(page, "#chartModeSeg button", "총자산", 250)
        page.evaluate("()=>{const e=document.getElementById('perfCard'); if(e) e.scrollIntoView({block:'center'});}")
        self.wait_fn(page, "()=>{const n=document.getElementById('chartNote'); return n && /총자산/.test(n.textContent||'') && window.__trMarkers;}", 6000)
        page.wait_for_timeout(350)
        for per_name in ("3달", "전체"):
            if per_name == "전체":
                self.click_text(page, ".p-btn", "전체", 300)
                page.wait_for_timeout(400)
            ch = chart_overlap()
            if ch.get("err"):
                self.fail(f"[{label}] v69 자산추이 차트 SVG 없음: {ch}")
                continue
            if ch["overlaps"]:
                self.fail(f"[{label}] v69 입출금 마커 글자 겹침 {len(ch['overlaps'])}건 ({per_name}): {ch['overlaps'][:3]}")
            if ch["oob"]:
                self.fail(f"[{label}] v69 입출금 마커 글자 차트 경계 이탈 ({per_name}): {ch['oob'][:3]}")
            if ch["dupDates"] > 0:
                self.fail(f"[{label}] v69 입출금 마커 같은 날짜 중복 ({per_name}): {ch['dates']}")
            if any(abs(n) < 10000 for n in ch["nets"]):
                self.fail(f"[{label}] v69 1만원 미만 소액 마커 잔존 ({per_name}): {ch['nets']}")
            if per_name == "3달" and ch["markers"] < 1:
                self.fail(f"[{label}] v69 키움 일반 3달 입출금 마커 0건(데이터 기대): note={ch['note'][:50]}")
            if per_name == "3달":
                self.shot(page, f"live_{label}_v69_chart_kiwoom_3m")
            self.checks.append(f"[{label}] v69 마커({per_name}) markers={ch['markers']} texts={ch['texts']} overlaps=0")
        # v76 — 전체 계좌 · 전체 기간에서도 입출금 마커 글자 겹침 0 · 경계 이탈 0 · 날짜 중복 0
        self.click_text(page, "#acctTabs .pill-btn", "전체", 400)
        self.click_text(page, ".p-btn", "전체", 400)
        self.wait_fn(page, "()=>{const n=document.getElementById('chartNote'); return n && /총자산/.test(n.textContent||'') && Array.isArray(window.__trMarkers);}", 6000)
        page.wait_for_timeout(350)
        all_ch = chart_overlap()
        if all_ch.get("err"):
            self.fail(f"[{label}] v76 전체 계좌 자산추이 차트 SVG 없음: {all_ch}")
        else:
            if all_ch["overlaps"]:
                self.fail(f"[{label}] v76 전체 계좌 입출금 마커 글자 겹침 {len(all_ch['overlaps'])}건: {all_ch['overlaps'][:3]}")
            if all_ch["oob"]:
                self.fail(f"[{label}] v76 전체 계좌 입출금 마커 글자 차트 경계 이탈: {all_ch['oob'][:3]}")
            if all_ch["dupDates"] > 0:
                self.fail(f"[{label}] v76 전체 계좌 입출금 마커 같은 날짜 중복: {all_ch['dates']}")
            if any(abs(n) < 10000 for n in all_ch["nets"]):
                self.fail(f"[{label}] v76 1만원 미만 소액 마커 잔존(전체 계좌): {all_ch['nets']}")
            if all_ch["markers"] < 1:
                self.fail(f"[{label}] v76 전체 계좌 전체 기간 입출금 마커 0건(데이터 기대): note={all_ch['note'][:50]}")
            self.checks.append(f"[{label}] v76 마커(전체 계좌·전체) markers={all_ch['markers']} texts={all_ch['texts']} overlaps=0")
        # 순수 투자수익(입출금 제외) 모드 — 입출금 마커 없음
        self.click_text(page, "#chartModeSeg button", "순수 투자수익", 300)
        self.wait_fn(page, "()=>{const n=document.getElementById('chartNote'); return n && /순수 투자수익/.test(n.textContent||'');}", 4000)
        page.wait_for_timeout(250)
        inv_ch = chart_overlap()
        if inv_ch.get("markers", 0) != 0:
            self.fail(f"[{label}] v69 순수 투자수익 모드에 입출금 마커 {inv_ch['markers']}건 잔존")
        self.click_text(page, "#chartModeSeg button", "총자산", 250)
        self.click_text(page, ".p-btn", "3달", 200)
        self.snap(page, f"{label}/index", "v69_chart_markers", expect_no_loading=False)

        # 에러 집계
        own_cons = [c for c in cons if "okx" not in c.lower() and "websocket" not in c.lower() and "failed to load resource" not in c.lower()]
        if pg_err: self.fail(f"[{label}] index pageerror: {pg_err[:2]}")
        if own_cons: self.fail(f"[{label}] index console.error: {own_cons[:2]}")
        if own_http: self.fail(f"[{label}] index 자사 HTTP>=400: {own_http[:2]}")
        ctx.close()

    # ───────────────────────── Dashboard ─────────────────────────
    def run_dashboard(self, browser, label, vp, theme):
        mobile = vp["width"] < 600
        ctx = browser.new_context(viewport=vp, is_mobile=mobile, has_touch=mobile, color_scheme=theme)
        ctx.add_init_script("try{localStorage.setItem('money-theme',%s)}catch(e){}" % json.dumps(theme))
        page = ctx.new_page()
        pg_err, cons, own_http = [], [], []
        page.on("pageerror", lambda e: pg_err.append(str(e)[:200]))
        page.on("console", lambda m: cons.append(m.text[:200]) if m.type == "error" else None)
        page.on("response", lambda r: own_http.append(f"{r.status} {r.url[:120]}") if r.status >= 400 and r.url.startswith(self.base) else (self.ext_warn.add(r.url.split('/')[2] + " " + str(r.status)) if r.status >= 400 else None))
        page.goto(self.base + "dashboard.html", wait_until="load", timeout=45000)
        self.wait_fn(page, "()=>{const t=document.getElementById('tot'); return t && /원/.test(t.textContent||'');}", 15000)
        page.wait_for_timeout(700)
        self.snap(page, f"{label}/dash", "boot", expect_no_loading=False)
        self.shot(page, f"live_{label}_dashboard")
        # 재방문 SW
        page.reload(wait_until="load", timeout=45000)
        self.wait_fn(page, "()=>{const t=document.getElementById('tot'); return t && /원/.test(t.textContent||'');}", 12000)
        page.wait_for_timeout(600)
        if page.evaluate("()=>!!document.getElementById('swReloadBar')"):
            self.fail(f"[{label}] dashboard 재방문 후 #swReloadBar 노출")

        # ── v69 — 보유 요약 손익 = 오늘 순수 투자수익(히어로) 통일 검증 ──
        uni = page.evaluate("""()=>{
            const T = id => { const e=document.getElementById(id); return e ? (e.innerText||e.textContent||'').replace(/\\s+/g,' ').trim() : ''; };
            const num = s => { const m=String(s||'').replace(/[−–]/g,'-').replace(/,/g,'').match(/-?\\d+(?:\\.\\d+)?/); return m ? Number(m[0]) : null; };
            const plf = (document.querySelector('#rows .row.more .plf')||{}).innerText || '';
            const tPlP = document.getElementById('tPl'), cbP = document.getElementById('cbPl');
            const probe = (typeof window.__feeProbe === 'function') ? window.__feeProbe() : null;
            return {
              hero: T('totDl'), heroN: num(T('totDl')),
              tPl: T('tPl'), tPlN: num(T('tPl')), tPlLbl: tPlP && tPlP.parentNode ? ((tPlP.parentNode.innerText||'').split('\\n')[0]||'') : '',
              cbPl: T('cbPl'), cbPlN: num(T('cbPl')), cashLbl: cbP && cbP.parentNode ? (cbP.parentNode.innerText||'') : '',
              hmTopPl: T('hmTopPl'), hmTopN: num(T('hmTopPl')),
              plf: plf.replace(/\\s+/g,' ').trim(), plfN: num(plf),
              hsLbl: T('hsPlLbl'), hsN: num(T('hsPlv')), hsR: T('hsPlr'),
              probeInv: probe && probe.today ? probe.today.inv : null
            };
        }""")
        if uni["heroN"] is None:
            self.fail(f"[{label}] dashboard 히어로 오늘 순수 투자수익을 읽지 못함: {uni['hero']}")
        else:
            for key in ("tPlN", "cbPlN", "hmTopN", "plfN", "hsN"):
                if uni[key] is None or abs(uni[key] - uni["heroN"]) > 1:
                    self.fail(f"[{label}] v69 대시보드 {key}({uni[key]}) ≠ 히어로 오늘 순수 투자수익({uni['heroN']}) — {uni}")
            if uni.get("probeInv") is not None and abs(uni["probeInv"] - uni["heroN"]) > 1:
                self.fail(f"[{label}] dashboard 히어로({uni['heroN']}) ≠ 기간요약 오늘 순수 투자수익({uni['probeInv']})")
        for key, lab in (("tPlLbl", "왼쪽 오늘 요약"), ("cashLbl", "캐시바"), ("plf", "보유 푸터"), ("hsLbl", "모바일 보유 요약"), ("hmTopPl", "TOP3 배지")):
            if "오늘" not in str(uni.get(key) or ""):
                self.fail(f"[{label}] v69 {lab} 라벨에 '오늘' 표기 없음: {uni.get(key)!r}")
        if "평가손익" in (str(uni.get("tPlLbl") or "") + str(uni.get("cashLbl") or "") + str(uni.get("plf") or "") + str(uni.get("hsLbl") or "")):
            self.fail(f"[{label}] v69 요약 영역에 '평가손익' 라벨 잔존")
        self.checks.append(f"[{label}] v69 대시보드 손익통일 hero={uni['hero']} tPl={uni['tPl']} cbPl={uni['cbPl']} plf={uni['plf'][:44]} hmTop={uni['hmTopPl']}")
        self.shot(page, f"live_{label}_v69_dashboard_top")

        # ── v69 — 키움 실시간(kiwoom_live.json) updated_at·보유 종목 수가 dashboard 화면에 반영 ──
        try:
            # v75 — Pages CDN 지연을 피해 raw 쪽이 더 새로우면 그 파일을 기준으로 기대값을 잡는다
            kl = json.loads(fetch(self.base, "kiwoom_live.json", timeout=25))
            try:
                kl_raw = json.loads(fetch("https://raw.githubusercontent.com/", "herzwolke7-lgtm/Money/main/kiwoom_live.json?t=%d" % int(time.time() * 1000), timeout=25))
                if str(kl_raw.get("updated_at") or "") > str(kl.get("updated_at") or ""):
                    kl = kl_raw
            except Exception:
                pass
            dj = json.loads(fetch(self.base, "data.json", timeout=25))
            live_at = str(kl.get("updated_at") or "")
            data_at = str(dj.get("updated_at") or "")
            use_live = bool(live_at) and (not data_at or live_at >= data_at)
            exp_names = [str(s.get("name") or "") for s in ((kl.get("kiwoom") or {}).get("stocks") or [])] if use_live \
                else [str(s.get("name") or "") for s in ((((dj.get("latest") or {}).get("kiwoom") or {}).get("stocks")) or [])]
            exp_ts = (live_at[5:16] if use_live else data_at[5:16])
            ds = page.evaluate("""()=>{ const p = (typeof window.__feeProbe==='function') ? window.__feeProbe() : null; return {
                srcTs: ((document.getElementById('srcTs')||{}).textContent||'').trim(),
                rowsTxt: ((document.getElementById('rows')||{}).innerText||''),
                probeRows: p ? p.rows.filter(r=>r.acct==='kiwoom').map(r=>r.name) : null,
                probeAt: p ? String(p.at||'') : '' }; }""")
            if use_live and live_at:
                # 화면 srcTs("MM-DD HH:MM")가 기준 파일보다 2분 넘게 뒤처질 때만 실패 — 화면이 더 새 파일(1분 sync)을 받은 것은 통과.
                def _disp_min(s):
                    m = re.search(r"(\d{1,2})-(\d{1,2})\s+(\d{2}):(\d{2})", str(s or ""))
                    return None if not m else ((int(m.group(1)) * 31 + int(m.group(2))) * 24 + int(m.group(3))) * 60 + int(m.group(4))
                em, sm = _disp_min(exp_ts), _disp_min(ds["srcTs"])
                lag = None if (em is None or sm is None) else (em - sm)
                if sm is None or (lag is not None and lag > 2) or (exp_ts[:5] not in ds["srcTs"]):
                    self.fail(f"[{label}] dashboard 기준 시각(srcTs)에 키움 실시간 {exp_ts} 미반영: '{ds['srcTs']}' (live {live_at} / data {data_at})")
            elif exp_ts and exp_ts not in ds["srcTs"]:
                self.fail(f"[{label}] dashboard 기준 시각(srcTs)에 키움 실시간 {exp_ts} 미반영: '{ds['srcTs']}' (live {live_at} / data {data_at})")
            pr = ds["probeRows"] or []
            missing = [n for n in exp_names if n and n.replace('*', '') not in ds["rowsTxt"].replace('*', '') and n not in pr]
            if missing:
                self.fail(f"[{label}] dashboard 화면에 키움 보유 종목 누락: {missing} (화면 {len(pr)}종목 / 파일 {len(exp_names)}종목)")
            if exp_names and len(pr) < len(exp_names):
                self.fail(f"[{label}] dashboard 키움 보유 종목 수 불일치: 화면 {len(pr)} < kiwoom_live {len(exp_names)}")
            self.checks.append(f"[{label}] v69 dashboard 키움 실시간 {'live' if use_live else 'data'} {exp_ts} · 종목 화면 {len(pr)}/파일 {len(exp_names)} · srcTs={ds['srcTs']}")
        except Exception as e:
            self.fail(f"[{label}] dashboard kiwoom_live.json 반영 검증 실패: {str(e)[:140]}")

        # ── v75 — 5초 시세 틱·60초 자동 갱신 중 CLS·들썩거림·렉 관측 ──
        self.stability(page, label, "dash")

        # 세그먼트: 홈 → 차트 → 보유 → 젠포트
        for seg in ("chart", "hold", "gp", "home"):
            page.evaluate("(s)=>{const b=document.querySelector('#segTabs button[data-seg=\"'+s+'\"]'); if(b) b.click();}", seg)
            page.wait_for_timeout(600)
            self.snap(page, f"{label}/dash", "seg_" + seg, expect_no_loading=False)
            if seg == "hold": self.shot(page, f"live_{label}_v69_dashboard_hold")

        # 차트: 기간 버튼·모드·툴팁
        page.evaluate("()=>{const b=document.querySelector('#segTabs button[data-seg=\"chart\"]'); if(b) b.click();}")
        self.wait_fn(page, "()=>{const p=window.__assetProbe&&window.__assetProbe(); return !!(p&&p.charts>=5&&p.n>=2);}", 15000)
        page.evaluate("()=>{const b=document.querySelector('[data-rng=\"today\"]'); if(b) b.click();}")
        self.wait_fn(page, "()=>{const p=window.__assetProbe&&window.__assetProbe(); return !!(p&&p.n>=100);}", 15000)
        page.wait_for_timeout(400)
        # ── v76/v77 — 대시보드 오늘 자산추이: data-series 병합 · 09:00 실측 시작값(상세=대시보드) · 끝값=accTot 1원 ──
        exp = self.expected_series()
        dt = page.evaluate("()=>window.__assetProbe?window.__assetProbe():null")
        if not dt:
            self.fail(f"[{label}] dashboard v76 자산추이 probe(__assetProbe) 없음")
        else:
            f0, l0 = dt.get("first") or {}, dt.get("last") or {}
            if dt.get("hasNaN") or dt.get("n", 0) < 100:
                self.fail(f"[{label}] dashboard v77 오늘 자산추이 이상: n={dt.get('n')} hasNaN={dt.get('hasNaN')} bad={dt.get('badPts')[:1]}")
            if not str(f0.get("ts") or "").startswith(kst_now().strftime("%Y-%m-%d") + "T09:0"):
                self.fail(f"[{label}] dashboard 오늘 자산추이 시작 시각이 09:00대가 아님: {f0.get('ts')}")
            if exp and exp.get("has_today") and exp.get("first"):
                e0 = exp["first"]
                if f0.get("v") is None or abs(int(f0["v"]) - int(e0["total"])) > 1:
                    self.fail(f"[{label}] dashboard 오늘 09:00 실측 시작값 불일치: 화면 {f0.get('v')}원 vs data-series 실측 {e0['total']}원 (490만 역산 회귀 의심)")
            idx_t = self.today_first.get(label) or {}
            if idx_t.get("first_total") is not None and (f0.get("v") is None or abs(int(f0["v"]) - int(idx_t["first_total"])) > 1):
                self.fail(f"[{label}] 오늘 09:00 시작값 상세({idx_t['first_total']}) ≠ 대시보드({f0.get('v')})")
            if l0.get("v") is None or abs(int(l0["v"]) - int(dt["accTot"])) > 1 or (l0.get("raw") is not None and abs(int(l0["raw"]) - int(dt["accTot"])) > 1):
                self.fail(f"[{label}] dashboard v77 오늘 자산추이 끝값(v={l0.get('v')} raw={l0.get('raw')}) ≠ 현재 총자산 accTot({dt['accTot']}) 1원 일치 아님")
            try:
                import datetime as _dt
                lts = str(l0.get("ts") or "")
                t_end = _dt.datetime.fromisoformat(lts[:19]).replace(tzinfo=_dt.timezone(_dt.timedelta(hours=9)))
                age = abs((kst_now() - t_end).total_seconds())
                if age > 180:
                    self.fail(f"[{label}] dashboard 오늘 자산추이 끝 시각이 현재와 {int(age)}s 차이(>180s): {lts}")
            except Exception:
                self.fail(f"[{label}] dashboard 오늘 자산추이 끝 시각 파싱 실패: {l0.get('ts')}")
            self.checks.append(f"[{label}] v77 dashboard 오늘 자산추이 시작 {f0.get('ts')} {f0.get('v')}원 · n={dt['n']} · 끝 {l0.get('v')}원=accTot {dt['accTot']}원 · 상세 시작 {idx_t.get('first_total')}원")
        for rg in ("1w", "1m", "3m", "6m", "1y", "all", "today"):
            page.evaluate("(r)=>{const b=document.querySelector('[data-rng=\"'+r+'\"]'); if(b) b.click();}", rg); page.wait_for_timeout(250)
            rp = page.evaluate("()=>window.__assetProbe?window.__assetProbe():null")
            if not rp or rp.get("n", 0) < 2 or rp.get("hasNaN"):
                self.fail(f"[{label}] dashboard 기간 {rg} 자산추이 이상: n={(rp or {}).get('n')} hasNaN={(rp or {}).get('hasNaN')} bad={((rp or {}).get('badPts') or [])[:1]}")
        for md in ("asset", "inv"):
            page.evaluate("(m)=>{const b=document.querySelector('#chTabs button[data-mode=\"'+m+'\"]'); if(b) b.click();}", md); page.wait_for_timeout(200)
        page.evaluate("(m)=>{const b=document.querySelector('#chTabs button[data-mode=\"asset\"]'); if(b) b.click();}", md); page.wait_for_timeout(200)
        page.evaluate("()=>{const c=document.getElementById('chartWrap')||document.getElementById('chart'); if(c) c.scrollIntoView({block:'center'});}"); page.wait_for_timeout(400)
        box = page.evaluate("()=>{const e=document.getElementById('chartWrap')||document.getElementById('chart'); if(!e) return null; const r=e.getBoundingClientRect(); return {x:r.left,y:r.top,w:r.width,h:r.height};}")
        tip = {}
        if box and box["w"] > 20:
            page.mouse.move(box["x"] + box["w"] * 0.5, box["y"] + box["h"] * 0.5)
            page.wait_for_timeout(350)
            tip = page.evaluate("()=>{const t=document.getElementById('tip'); if(!t) return {}; const cs=getComputedStyle(t); return {disp:cs.display, vis:cs.visibility, op:cs.opacity, txt:(t.innerText||'').replace(/\\s+/g,' ').slice(0,60)};}")
            if tip.get("disp") == "none" or not tip.get("txt"):
                self.fail(f"[{label}] dashboard 차트 툴팁 미표시: {tip}")
        else:
            self.fail(f"[{label}] dashboard 차트 영역 없음")
        self.snap(page, f"{label}/dash", "chart_tip", expect_no_loading=False)
        self.shot(page, f"live_{label}_dashboard_chart")

        # ── v76 — 대시보드 입출금 마커(전체 기간): 글자 겹침 0 · 경계 이탈 0 · 같은 날짜 중복 0 · 1만원 미만 0 ──
        page.evaluate("()=>{const b=document.querySelector('#chTabs button[data-mode=\"asset\"]'); if(b) b.click();}")
        page.evaluate("()=>{const b=document.querySelector('[data-rng=\"all\"]'); if(b) b.click();}")
        self.wait_fn(page, "()=>{const g=document.querySelectorAll('#chart .tr-mk').length; const p=window.__assetProbe&&window.__assetProbe(); return g>=1 && !!(p&&p.markers&&p.markers.length>=1);}", 6000)
        page.wait_for_timeout(300)
        dmark = page.evaluate("""()=>{
            const svg = document.getElementById('chart'); if (!svg) return { err: 'no svg' };
            const vb = svg.viewBox.baseVal || { width: 0, height: 0 };
            const txts = [...svg.querySelectorAll('.tr-mk text')];
            const rects = txts.map(t => { const r = t.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, t: t.textContent }; });
            const overlaps = [];
            for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) {
                const a = rects[i], b = rects[j];
                const ix = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
                const iy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
                if (ix > 0.2 && iy > 0.2) overlaps.push([a.t, b.t]);
            }
            const oob = [];
            for (const t of txts) { try { const b = t.getBBox(); if (b.x < -0.5 || b.x + b.width > vb.width + 0.5 || b.y < -0.5 || b.y + b.height > vb.height + 0.5) oob.push(t.textContent); } catch (e) {} }
            const mks = [...svg.querySelectorAll('.tr-mk')];
            const dates = mks.map(g => g.getAttribute('data-date'));
            const p = window.__assetProbe ? window.__assetProbe() : null;
            return { markers: mks.length, texts: txts.map(t => t.textContent), overlaps, oob, dates,
                dupDates: dates.length - new Set(dates).size,
                nets: p && p.markers ? p.markers.map(m => m.net) : [] };
        }""")
        if dmark.get("err"):
            self.fail(f"[{label}] dashboard 입출금 마커 SVG 없음: {dmark}")
        else:
            if dmark["overlaps"]:
                self.fail(f"[{label}] dashboard 입출금 마커 글자 겹침 {len(dmark['overlaps'])}건: {dmark['overlaps'][:3]}")
            if dmark["oob"]:
                self.fail(f"[{label}] dashboard 입출금 마커 글자 차트 경계 이탈: {dmark['oob'][:3]}")
            if dmark["dupDates"] > 0:
                self.fail(f"[{label}] dashboard 입출금 마커 같은 날짜 중복: {dmark['dates']}")
            if any(abs(n) < 10000 for n in dmark["nets"]):
                self.fail(f"[{label}] dashboard 1만원 미만 소액 마커 잔존: {dmark['nets']}")
            if dmark["markers"] < 1:
                self.fail(f"[{label}] dashboard 전체 기간 입출금 마커 0건(데이터 기대)")
            self.checks.append(f"[{label}] v76 dashboard 마커(전체) markers={dmark['markers']} texts={dmark['texts']} overlaps=0")

        # 보유: 행·더보기·상세 시트
        page.evaluate("()=>{const b=document.querySelector('#segTabs button[data-seg=\"hold\"]'); if(b) b.click();}"); page.wait_for_timeout(700)
        hold = page.evaluate("()=>({rows:document.querySelectorAll('#rows .row[data-code]').length, more:((document.querySelector('#rows .row.more')||{}).innerText||'').replace(/\\s+/g,' ').trim().slice(0,80), plf:((document.querySelector('#rows .row.more .plf')||{}).innerText||'').replace(/\\s+/g,' ').trim()})")
        if hold["rows"] < 1 or not hold["more"] or "오늘" not in hold["plf"]:
            self.fail(f"[{label}] dashboard 보유 탭 행/합계 이상: {hold}")
        else:
            page.evaluate("()=>{const r=document.querySelector('#rows .row, #rows tr'); if(r) r.click();}"); page.wait_for_timeout(700)
            insp = page.evaluate("()=>{const i=document.getElementById('insp'); return {on:i?i.classList.contains('on'):false, name:(document.getElementById('inspName')||{}).textContent, rows:(document.getElementById('inspRows')||{}).children?.length||0};}")
            if not insp["on"] or not insp["name"]:
                self.fail(f"[{label}] dashboard 보유 행 상세 시트 미열림: {insp}")
            self.snap(page, f"{label}/dash", "insp_sheet", expect_no_loading=False)
            self.click_id(page, "inspX", 300)
        # 계좌 필터
        if mobile:
            self.click_id(page, "accBtn", 350)
            for acc in ("kiwoom", "isa", "toss", "mirae", "okx", "all"):
                page.evaluate("(a)=>{const b=document.querySelector('#bsBody .bs-item[data-acc=\"'+a+'\"]'); if(b) b.click();}", acc); page.wait_for_timeout(250)
                page.evaluate("()=>{const b=document.getElementById('bsX'); if(b) b.click();}"); page.wait_for_timeout(150)
        else:
            for acc in ("kiwoom", "isa", "toss", "mirae", "okx", "all"):
                page.evaluate("(a)=>{const b=document.querySelector('#tabs button[data-acc=\"'+a+'\"]'); if(b) b.click();}", acc); page.wait_for_timeout(250)
        self.snap(page, f"{label}/dash", "acct_filters", expect_no_loading=False)

        # 툴바: 전체보기 전환·도움말·금액 가리기
        page.evaluate("()=>{const b=document.querySelector('#modeSw button[data-view=\"all\"]'); if(b) b.click();}"); page.wait_for_timeout(400)
        page.evaluate("()=>{const b=document.querySelector('#modeSw button[data-view=\"glance\"]'); if(b) b.click();}"); page.wait_for_timeout(400)
        self.click_id(page, "btnHelp", 250)
        page.keyboard.press("Escape"); page.wait_for_timeout(150)
        self.click_id(page, "btnAlertLog", 300); page.keyboard.press("Escape"); page.wait_for_timeout(150)
        self.click_id(page, "btnPv", 250); self.click_id(page, "btnPv", 250)
        self.snap(page, f"{label}/dash", "toolbar", expect_no_loading=False)

        own_cons = [c for c in cons if "okx" not in c.lower() and "websocket" not in c.lower() and "failed to load resource" not in c.lower()]
        if pg_err: self.fail(f"[{label}] dashboard pageerror: {pg_err[:2]}")
        if own_cons: self.fail(f"[{label}] dashboard console.error: {own_cons[:2]}")
        if own_http: self.fail(f"[{label}] dashboard 자사 HTTP>=400: {own_http[:2]}")
        ctx.close()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--url", default=BASE_URL)
    ap.add_argument("--shots", default=None, help="스크린샷 저장 디렉터리(선택)")
    ap.add_argument("--views", default="", help="예: PC_dark,PC_light (기본: 전부)")
    args = ap.parse_args()

    runner = Runner(args.url, args.shots)
    static = check_static(runner.base, runner.failures, runner.checks)
    want = [v for v in args.views.split(",") if v.strip()] if args.views else None

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        for label, vp, theme in VIEWS:
            if want and label not in want:
                continue
            try:
                runner.run_index(browser, label, vp, theme)
            except Exception as e:
                runner.fail(f"[{label}] index 실행 예외: {str(e)[:200]}")
            try:
                runner.run_dashboard(browser, label, vp, theme)
            except Exception as e:
                runner.fail(f"[{label}] dashboard 실행 예외: {str(e)[:200]}")
        browser.close()

    for c in runner.checks:
        print("CHECK:", c)
    if runner.ext_warn:
        print("EXTERNAL:", " · ".join(sorted(runner.ext_warn))[:200])
    print(f"STATES: {runner.states} · contexts: {sum(1 for v in VIEWS if not want or v[0] in want)} × 2 pages")
    if runner.failures:
        for f in runner.failures:
            print("FAIL:", f)
        print(f"VERDICT: DO-NOT-SHIP ({len(runner.failures)} failures)")
        return 1
    print("VERDICT: SHIP (0 failures · static/SW · 6 viewports × index+dashboard · tabs/계좌/기간/차트/모달/팔레트/수치/1원산식 · v77 오늘 자산추이 09:00 실측·끝값 1원·data-series 병합·입출금 마커 0겹침 · v75 CLS=0/들썩 0px/롱태스크 0)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
