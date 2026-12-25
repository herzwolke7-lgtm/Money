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



# v79 — DOM 바운딩 박스 겹침 전수 검사기.
#   · 컨테이너(sel) 안의 보이는 '글자 있는 잎 요소'끼리 교집합 면적 > 0.5px² 이면 겹침으로 판정
#   · overflow 로 잘려 안 보이는 부분(clip)은 잘린 사각형 기준으로 비교해 오탐 제거
#     (예: .today .r span 의 ellipsis, 스크롤 컨테이너에 가려진 인스펙터 푸터)
#   · #portfolioView .h-top 의 좌(.h-left)/우(.h-right) 칸 사각형도 직접 교차 검사
OVERLAP_JS = r"""
(args) => {
  const sel = args.sel;
  const vis = (el) => { const c=getComputedStyle(el); if(c.display==='none'||c.visibility==='hidden'||parseFloat(c.opacity)<=0.05) return false; const r=el.getBoundingClientRect(); return r.width>0.5&&r.height>0.5; };
  const rect = el => { const r=el.getBoundingClientRect(); return {l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height}; };
  const inter = (a,b) => Math.max(0, Math.min(a.r,b.r)-Math.max(a.l,b.l)) * Math.max(0, Math.min(a.b,b.b)-Math.max(a.t,b.t));
  const SKIP = '.v17-dock, .tape-track, .tape, .tk-view, .tk-track, .pal-veil, .sheet-veil, .ins-veil, .scrim, .scrim2, .bsheet, .help, .fx-pop, .toast-wrap, .ptr, .v21-dhost, #v18HealthPop, .v18-hp, .swp, .dbar, .mprog, .h-range, .h-goal-tr, .h-trace svg, svg';
  // 여러 줄로 감긴 inline 요소의 union rect 는 줄 사이 빈 곳까지 덮어 오탐이 난다 →
  // 텍스트 노드마다 Range.getClientRects() 로 '줄 조각' 사각형을 얻어 비교한다.
  function textRuns(el) {
    const out = [];
    for (const n of el.childNodes) {
      if (n.nodeType !== 3 || !n.textContent.trim()) continue;
      const rg = document.createRange();
      rg.selectNodeContents(n);
      for (const r of rg.getClientRects()) {
        if (r.width > 0.5 && r.height > 0.5) out.push({ l: r.left, t: r.top, r: r.right, b: r.bottom, el });
      }
    }
    return out;
  }
  function clipBox(el, r) {
    let l=r.l, t=r.t, rr=r.r, b=r.b;
    let p=el;
    while (p && p!==document.body) {
      const cs=getComputedStyle(p);
      if (/(auto|scroll|hidden|clip)/.test(cs.overflowY+','+cs.overflowX+','+cs.overflow)) {
        if (cs.display!=='inline' && (cs.position!=='static' || /(auto|scroll|hidden|clip)/.test(cs.overflow))) {
          const pr=rect(p); l=Math.max(l,pr.l); t=Math.max(t,pr.t); rr=Math.min(rr,pr.r); b=Math.min(b,pr.b);
        }
      }
      p=p.parentElement;
    }
    l=Math.max(l,0); t=Math.max(t,0); rr=Math.min(rr,window.innerWidth); b=Math.min(b,window.innerHeight);
    if (rr<=l+0.5 || b<=t+0.5) return null;
    return {l,t,r:rr,b};
  }
  const leaves=[...document.querySelectorAll('body *')].filter(e=>{
    if (!vis(e) || e.closest(SKIP)) return false;
    const det = e.closest('details:not([open])');
    if (det && !e.closest('summary')) return false;   // 닫힌 <details> 안쪽은 화면에 그려지지 않는다
    return [...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length);
  });
  const byCont={};
  leaves.forEach(e=>{
    let p=e.parentElement, c=null;
    while (p && p!==document.body) { if (p.matches && p.matches(sel)) { c=p; break; } p=p.parentElement; }
    if (!c) return;
    const id=c.__v79oid || (c.__v79oid=Math.random().toString(36).slice(2));
    const rec = (byCont[id]=byCont[id]||{c,runs:[]});
    for (const run of textRuns(e)) rec.runs.push({ el: e, box: run });
  });
  const bad=[];
  Object.values(byCont).forEach(({c,runs})=>{
    // clip first
    const clips=[];
    runs.forEach(r=>{
      const cb=clipBox(r.el, r.box); if (cb) clips.push({el:r.el, cb});
    });
    for (let i=0;i<clips.length;i++) {
      const A=clips[i];
      for (let j=i+1;j<clips.length;j++) {
        const B=clips[j];
        if (A.el===B.el || A.el.contains(B.el) || B.el.contains(A.el)) continue;
        const area=inter(A.cb,B.cb);
        if (area>0.5) bad.push({ cont:(c.className||c.tagName).toString().slice(0,26), a:(A.el.className||A.el.tagName).toString().slice(0,32)+':'+A.el.textContent.trim().slice(0,28), b:(B.el.className||B.el.tagName).toString().slice(0,32)+':'+B.el.textContent.trim().slice(0,28), area:+area.toFixed(1) });
      }
    }
  });
  const colBad=[];
  document.querySelectorAll('#portfolioView .h-top').forEach(t=>{
    const L=t.querySelector('.h-left'), R=t.querySelector('.h-right');
    if (!L||!R||!vis(L)||!vis(R)) return;
    const area=inter(rect(L),rect(R));
    if (area>0.5) colBad.push({row:(((t.closest('.holding-row')||{}).querySelector('.h-name')||{}).textContent||'').trim().slice(0,30), area:+area.toFixed(1)});
  });
  return { bad: bad.slice(0,12), colBad, nLeaves: leaves.length };
}
"""


# v83 — 창모드(낮은 높이·좁은 폭) 대시보드 겹침·잘림 검사기
WINDOWED_JS = r"""
() => {
  const q = (s) => document.querySelector(s), qa = (s) => [...document.querySelectorAll(s)];
  const R = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return { l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) }; };
  const tx = (e) => e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : '';
  const ch = q('.ch-head'), chr = ch.getBoundingClientRect();
  const c = q('.center'), cen = c.getBoundingClientRect();
  const rl = q('.rail-l'), rr = q('.rail-r');
  const bkCred = q('#bkCred'), bkFoot = q('#bkFoot'), book = q('.book');
  const rows = qa('#accts .arow');
  const rLast = rows.length ? rows[rows.length - 1].getBoundingClientRect() : null;
  const fbox = bkFoot ? bkFoot.getBoundingClientRect() : null, cbox = bkCred ? bkCred.getBoundingClientRect() : null;
  const go = q('a.go'), topR = q('.top-r');
  const rowEls = qa('#rows .row .c');
  return {
    vw: innerWidth, vh: innerHeight, sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight,
    bodyOvY: getComputedStyle(document.body).overflowY, htmlOvY: getComputedStyle(document.documentElement).overflowY,
    credShown: !!(bkCred && !bkCred.hidden), credTxt: tx(bkCred), credCut: !!(bkCred && !bkCred.hidden && bkCred.scrollWidth > bkCred.clientWidth + 1),
    // v84 — 창모드 가로 잘림: bkFoot · chSub · fcAsOf 은 scrollWidth ≤ clientWidth 여야 한다
    clipBox: (() => { const g = (id) => { const e = q('#' + id); return e ? [e.scrollWidth, e.clientWidth] : null; }; return { bkFoot: g('bkFoot'), chSub: g('chSub'), fcAsOf: g('fcAsOf') }; })(),
    clipBad: ['bkFoot', 'chSub', 'fcAsOf'].filter(id => { const e = q('#' + id); return !!(e && e.scrollWidth > e.clientWidth + 1); }),
    // v84 — 보유 20종목 발견성: 표가 스크롤되면 더보기 버튼이 표 안에 보여야 한다
    rowsMore: (() => {
      const r = q('#rows'), b = q('#rowsMoreBtn');
      if (!r) return null;
      const scrollable = r.scrollHeight > r.clientHeight + 2;
      if (!b) return { scrollable, btn: null, n: qa('#rows .row[data-code]').length };
      const br = b.getBoundingClientRect(), rr = r.getBoundingClientRect();
      return { scrollable, n: qa('#rows .row[data-code]').length, btn: { hidden: !!b.hidden, txt: tx(b), inView: br.width > 1 && br.top < rr.bottom - 1 && br.bottom > rr.top + 1 && br.right <= rr.right + 1.5 && br.left >= rr.left - 1.5 } };
    })(),
    credBox: R(bkCred), footBox: R(bkFoot), bookBox: R(book),
    rowsLastBottom: rLast ? Math.round(rLast.bottom) : null, footTop: fbox ? Math.round(fbox.top) : null, credTop: cbox ? Math.round(cbox.top) : null,
    nAccts: rows.length,
    tabsOut: qa('.ch-tabs button').filter(b => { const r = b.getBoundingClientRect(); return r.width > 1 && (r.right > chr.right + 0.5 || r.left < chr.left - 0.5); }).map(b => tx(b)),
    tabsBox: R(q('.ch-tabs')), tabsScroll: q('.ch-tabs') ? [q('.ch-tabs').scrollWidth, q('.ch-tabs').clientWidth] : null,
    tabsCount: qa('.ch-tabs button[data-rng]').length,
    chHead: R(ch),
    goBox: R(go), topRBox: R(topR), topClip: qa('.top *').filter(e => { const r = e.getBoundingClientRect(); return r.width > 1 && r.right > innerWidth + 0.5; }).length,
    center: { box: R(c), sh: c.scrollHeight, ch: c.clientHeight, ovY: getComputedStyle(c).overflowY },
    rowRightMax: rowEls.length ? Math.max(...rowEls.map(e => Math.round(e.getBoundingClientRect().right))) : null,
    rowClip: qa('#rows .row').slice(0, 5).filter(r => r.getBoundingClientRect().right > cen.right + 0.5).length,
    rowsBox: (() => { const e = q('#rows'); return e ? [e.scrollWidth, e.clientWidth, e.scrollHeight, e.clientHeight] : null; })(),
    railL: { sh: rl.scrollHeight, ch: rl.clientHeight, ovY: getComputedStyle(rl).overflowY, box: R(rl) },
    railR: rr ? { sh: rr.scrollHeight, ch: rr.clientHeight, ovY: getComputedStyle(rr).overflowY, box: R(rr) } : null,
    bottom: R(q('.bottom')),
    gpList: R(q('#gpList')), gpz: R(q('#gpz')),
    overW: qa('.rail-l *, .center *, .rail-r *, .bottom *, .top *').filter(e => { const r = e.getBoundingClientRect(); return r.width > 4 && r.right > innerWidth + 1 && !e.closest('.tape'); }).length,
  };
}
"""


# v81 — 줄맞춤·칸맞춤·단위 표기 검사기 (보유 카드 + dashboard 캐시바).
#   재발 방지 영구 검사:
#   1) 수급(외인·기관): 라벨과 수치가 한 덩어리(.h-sup-p)로 같은 줄에 (라벨만 남는 고아 줄바꿈 금지)
#   2) 종목명(.h-name > .h-nm)과 배지(.h-tags) 2줄 구조 통일 — 배지가 종목명 안에 섞이지 않음
#   3) 현재가(.h-cur) + '원'(.h-won) 간격 0 — 평가금 '24,630원' 표기와 통일
#   4) 거래량: 천 단위 콤마 + '만 주'/'억 주' 띄어쓰기 ('1040.5만주' 금지)
#   5) 배당 줄 항목(.h-div-item) 한 줄 고정
#   6) 카드 안 왼쪽 기준선·오른쪽 정렬선 일치, 같은 줄 카드 폭 일치
#   7) dashboard 캐시바: 숫자와 '원' 사이 공백 없음
ALIGN_JS = r"""
() => {
  const bad = [];
  const vis = (el) => { if(!el) return false; const c=getComputedStyle(el); if(c.display==='none'||c.visibility==='hidden'||parseFloat(c.opacity)<=0.05) return false; const r=el.getBoundingClientRect(); return r.width>0.5&&r.height>0.5; };
  const txt = (el) => ((el && el.innerText) || '').replace(/\s+/g, ' ').trim();
  document.querySelectorAll('#portfolioView .hold-grid .h-sup').forEach(sup => {
    const ps = [...sup.querySelectorAll('.h-sup-p')];
    if (ps.length !== 2) { bad.push('수급 덩어리 수 ' + ps.length + ': ' + txt(sup).slice(0, 24)); return; }
    ps.forEach(p => {
      const k = p.querySelector('.k'), b = p.querySelector('b');
      if (!k || !b) { bad.push('수급 라벨/수치 누락: ' + txt(p).slice(0, 20)); return; }
      const rk = k.getBoundingClientRect(), rb = b.getBoundingClientRect();
      if (Math.abs(rk.top - rb.top) > 2.5) bad.push('수급 라벨·수치 분리: ' + txt(p).slice(0, 20));
      if (b.getClientRects().length > 1) bad.push('수급 수치 줄바꿈: ' + txt(p).slice(0, 20));
    });
  });
  document.querySelectorAll('#portfolioView .hold-grid .holding-row.is-stock[data-k]').forEach(row => {
    const nm = row.querySelector('.h-name'), tg = row.querySelector('.h-tags');
    if (!nm) { bad.push('종목명(.h-name) 없음'); return; }
    if (nm.querySelector('.v17-news-badge, .h-cred, .h-sell, .h-mkt')) bad.push('배지가 종목명 안에 있음: ' + txt(nm).slice(0, 24));
    if (!nm.querySelector('.h-nm')) bad.push('.h-nm 없음: ' + txt(nm).slice(0, 24));
    if (!tg) { bad.push('.h-tags 없음: ' + txt(nm).slice(0, 24)); return; }
    const rn = nm.getBoundingClientRect(), rt = tg.getBoundingClientRect();
    if (rt.top < rn.bottom - 1.5) bad.push('배지 줄이 종목명과 겹침: ' + txt(nm).slice(0, 24));
    if (Math.abs(rt.left - rn.left) > 1.5) bad.push('종목명·배지 줄 왼쪽 기준선 어긋남: ' + txt(nm).slice(0, 24));
    if (vis(tg) && (rt.height < 14 || rt.height > 44)) bad.push('배지 줄 높이 ' + rt.height.toFixed(1) + 'px: ' + txt(nm).slice(0, 24));
  });
  document.querySelectorAll('#portfolioView .hold-grid .h-px').forEach(px => {
    const cur = px.querySelector('.h-cur'), won = px.querySelector('.h-won');
    if (!cur || !won) return;
    const gap = won.getBoundingClientRect().left - cur.getBoundingClientRect().right;
    if (gap > 1.2 || gap < -1.5) bad.push('현재가-원 간격 ' + gap.toFixed(1) + 'px: ' + txt(px).slice(0, 24));
  });
  document.querySelectorAll('#portfolioView .hold-grid .h-vol').forEach(v => {
    const t = txt(v); if (!t) return;
    if (!/^거래량 (?:\d{1,3}(?:,\d{3})+(?:\.\d+)?(?:만|억) 주|[\d,]+주|\d{1,3}(?:\.\d+)?(?:만|억) 주)$/.test(t)) bad.push('거래량 표기: ' + t);
  });
  document.querySelectorAll('#portfolioView .hold-grid .h-div-item').forEach(el => {
    if (el.getBoundingClientRect().height > 24) bad.push('배당 항목 줄바꿈: ' + txt(el).slice(0, 20));
  });
  document.querySelectorAll('#portfolioView .hold-grid > .panel').forEach(panel => {
    if (!vis(panel)) return;
    const Ls = [...panel.querySelectorAll('.h-left')].filter(vis).map(e => Math.round(e.getBoundingClientRect().left));
    const Rs = [...panel.querySelectorAll('.h-right')].filter(vis).map(e => Math.round(e.getBoundingClientRect().right));
    if (Ls.length > 1 && Math.max(...Ls) - Math.min(...Ls) > 1) bad.push('카드 좌측 기준선 ±' + (Math.max(...Ls) - Math.min(...Ls)) + 'px: ' + (panel.id || ''));
    if (Rs.length > 1 && Math.max(...Rs) - Math.min(...Rs) > 1) bad.push('카드 우측 정렬선 ±' + (Math.max(...Rs) - Math.min(...Rs)) + 'px: ' + (panel.id || ''));
  });
  const panels = [...document.querySelectorAll('#portfolioView .hold-grid > .panel')].filter(vis).map(p => ({ id: p.id, r: p.getBoundingClientRect() }));
  for (let i = 0; i < panels.length; i++) for (let j = i + 1; j < panels.length; j++) {
    const A = panels[i], B = panels[j];
    if (Math.abs(A.r.top - B.r.top) <= 2 && Math.abs(A.r.width - B.r.width) > 1.5)
      bad.push('같은 줄 카드 폭 다름: ' + A.id + ' ' + Math.round(A.r.width) + ' vs ' + B.id + ' ' + Math.round(B.r.width));
  }
  document.querySelectorAll('.cashbar > span').forEach(sp => {
    const t = txt(sp);
    if (/\d\s+원/.test(t)) bad.push('캐시바 단위 공백: ' + t.slice(0, 30));
  });
  // 8) 배당 월별 차트: '월 최고' 라벨이 선택 달 띠와 겹치지 않음
  const dmc = document.getElementById('divMonthChart');
  if (dmc && vis(dmc)) {
    const kids = [...dmc.children];
    const band = kids.find(k => k.tagName === 'rect' && k.getAttribute('rx') === '6');
    const label = kids.find(k => k.tagName === 'text' && /월 최고/.test(k.textContent || ''));
    if (band && label) {
      const rb = band.getBoundingClientRect(), rl = label.getBoundingClientRect();
      const ow = Math.min(rb.right, rl.right) - Math.max(rb.left, rl.left);
      const oh = Math.min(rb.bottom, rl.bottom) - Math.max(rb.top, rl.top);
      if (ow > 1 && oh > 1) bad.push('배당 월별 차트 월 최고 라벨-선택 띠 겹침 ' + Math.round(ow) + 'x' + Math.round(oh) + 'px');
    }
  }
  // 9) 현재가·평가금에는 방향 화살표가 붙지 않는다(시세 틱 플래시 뒤 '24,585 ▼원' 깨짐 방지)
  document.querySelectorAll('#portfolioView .hold-grid .h-cur, #portfolioView .hold-grid .h-val').forEach(el => {
    if (el.querySelector('.v50-arr') || /[▲▼]/.test(el.textContent || '')) bad.push('가격·평가금에 화살표 붙음: ' + txt(el).slice(0, 20));
  });
  return { bad: [...new Set(bad)].slice(0, 12), nSup: document.querySelectorAll('#portfolioView .hold-grid .h-sup').length, nRows: document.querySelectorAll('#portfolioView .hold-grid .holding-row.is-stock[data-k]').length };
}
"""


# v82 — 계좌북 기간 연동 검사기(하네스가 DOM·__bookProbe·__feeProbe 대조):
#   · 기간 버튼을 누르면 #bkHint('평가금 · 오늘 · 비중' …)와 계좌별 금액·수익률이 바뀐다
#   · 기준일 기록이 없는 계좌(from_total_krw <= 0)는 v86 부터 추적 시작일부터의 실제 순수 투자수익(+원·%) +
#     이름 아래 추적 시작일(12/08~부터)을 보여 준다(값이 없을 때만 '—' + 시작일)
#   · 칸 잘림(scrollWidth > clientWidth) 0 · 칸끼리 겹침 0 · #accts/.book 넘침 0 · 캐시바 잘림 0
BOOK_JS = r"""
() => {
  const t = (e) => e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : '';
  const box = (e) => { if (!e) return null; const b = e.getBoundingClientRect(); return { l: +b.left.toFixed(1), r: +b.right.toFixed(1), t: +b.top.toFixed(1), b: +b.bottom.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1) }; };
  const cut = (e) => e ? (e.scrollWidth > e.clientWidth + 1) : false;
  const rows = [...document.querySelectorAll('#accts .arow')].map(r => {
    const q = (s) => r.querySelector(s);
    const e = { an: q('.an'), ann: q('.ann'), asince: q('.asince'), av: q('.av'), ap: q('.ap'), apv: q('.apv'), apr: q('.apr'), aw: q('.aw') };
    const sEl = e.asince, sVis = !!(sEl && !sEl.hidden);
    return {
      acc: r.dataset.acc || '', an: t(e.ann || e.an), av: t(e.av), apv: t(e.apv), apr: t(e.apr), aw: t(e.aw),
      sinceTxt: sVis ? t(sEl) : '', sinceHidden: !sVis,
      apCls: e.ap ? e.ap.className : '', aprCls: e.apr ? e.apr.className : '', title: r.title || '',
      bAn: box(e.an), bAnn: box(e.ann), bSince: sVis ? box(sEl) : null, bAv: box(e.av), bAp: box(e.ap), bApv: box(e.apv), bApr: box(e.apr), bAw: box(e.aw),
      cut: { ann: cut(e.ann), since: cut(sEl), av: cut(e.av), apv: cut(e.apv), apr: cut(e.apr), aw: cut(e.aw) }
    };
  }).filter(r => r.acc);
  const accts = document.getElementById('accts'), book = document.querySelector('.book');
  const cb = document.getElementById('cashBar'), hint = document.getElementById('bkHint');
  const on = document.querySelector('#chTabs button[data-rng].on');
  const cbr = cb ? cb.getBoundingClientRect() : null;
  const pfr = document.querySelector('.pfr'), noteRow = document.getElementById('pfNoteRow'), noteLbl = document.getElementById('pfNoteLbl');
  const pfrR = pfr ? pfr.getBoundingClientRect() : null, nr = noteRow ? noteRow.getBoundingClientRect() : null;
  const noteVis = !!(noteRow && !noteRow.hidden && nr && nr.width > 1);
  return {
    rng: on ? on.dataset.rng : null, hint: t(hint), hintHidden: hint ? !!hint.hidden : null,
    pfInvTxt: t(document.getElementById('pfInv')), pfBasisTxt: t(document.getElementById('pfBasis')),
    pfNoteLbl: t(noteLbl), pfNoteTxt: t(document.getElementById('pfNote')), pfNoteHidden: !!(noteRow||{}).hidden,
    pfNoteClip: !!(noteLbl && noteLbl.scrollWidth > noteLbl.clientWidth + 1),
    pfNoteOut: !!(pfrR && noteVis && (nr.right > pfrR.right + 1.5 || nr.left < pfrR.left - 1.5)),
    pfNoteRowClip: !!(noteVis && noteRow.scrollWidth > noteRow.clientWidth + 1),
    cards: document.querySelectorAll('.book .arow').length, rows, n: rows.length,
    acctsOver: accts ? (accts.scrollHeight - accts.clientHeight) : null,
    bookOver: book ? (book.scrollHeight - book.clientHeight) : null,
    cashCut: cb ? (cb.scrollWidth > cb.clientWidth + 1) : null,
    cashSw: cb ? cb.scrollWidth : null, cashCw: cb ? cb.clientWidth : null,
    cashOut: cb ? [...cb.children].filter(s => { if (!s.offsetWidth) return false; const b = s.getBoundingClientRect(); return b.right > cbr.right + 1.5 || b.bottom > cbr.bottom + 1.5; }).map(s => t(s).slice(0, 40)) : [],
    fprobe: (typeof window.__feeProbe === 'function') ? window.__feeProbe() : null,
    probe: (typeof window.__bookProbe === 'function') ? window.__bookProbe() : null
  };
}
"""


def _v82_signed(n):
    n = int(round(float(n or 0)))
    return ("+" if n > 0 else "\u2212" if n < 0 else "") + f"{abs(n):,}"


def _v82_money(n):
    return _v82_signed(n) + "원"


def _v82_pct(p):
    p = float(p or 0)
    s = "\u2212" if p < 0 else ("+" if p > 0 else "")
    return s + f"{abs(p):.2f}%"


def _v82_num(s):
    m = re.search(r"-?\d+(?:\.\d+)?", str(s or "").replace("\u2212", "-").replace("\u2013", "-").replace(",", ""))
    return None if not m else float(m.group(0))


def kst_now():
    import datetime as _dt
    return _dt.datetime.now(_dt.timezone(_dt.timedelta(hours=9)))


def min_today_points():
    """v83 — 오늘 자산추이(분봉) 최소 기대 점 수: 09:00 이후 경과 분의 70%(20~100).
    장 초반(09:00~10:30)에 하네스를 돌리면 100점 기준은 구조적으로 못 채운다."""
    n = kst_now()
    if n.weekday() >= 5:
        return 1
    mins = (n.hour * 60 + n.minute) - 9 * 60
    if mins < 5:
        return 1
    return max(20, min(100, int(mins * 0.7)))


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
        dj = fetch_newest_json(base, "data.json", timeout=timeout)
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
    try:
        _base_tot = int(round(float(((dj.get("period_summary") or {}).get("today") or {}).get("all", {}).get("from_total_krw") or 0)))
    except Exception:
        _base_tot = 0
    out = {
        "date": date0,
        "base_total": _base_tot,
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


def fetch_newest_json(base, path, timeout=25):
    """v83 — 화면과 같은 규칙(raw 1순위·updated_at 최신)으로 기대값 파일을 읽는다.
    사이트(Pages)가 raw 보다 옛 파일에 갇혀 있어도 화면(raw 직독)과 기대값이 어긋나지 않는다."""
    j = None
    try:
        j = json.loads(fetch(base, path, timeout=timeout))
    except Exception:
        j = None
    raw = None
    try:
        raw = json.loads(fetch("https://raw.githubusercontent.com/",
                               "herzwolke7-lgtm/Money/main/%s?t=%d" % (path, int(time.time() * 1000)), timeout=timeout))
    except Exception:
        raw = None
    if j is None and raw is None:
        raise RuntimeError("fetch_newest_json 실패: " + path)
    if raw is not None and (j is None or str(raw.get("updated_at") or "") > str(j.get("updated_at") or "")):
        return raw if isinstance(raw, dict) else j
    return j if isinstance(j, dict) else raw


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
        dapp = fetch(base, "dashboard-app.js")
        core = fetch(base, "money-core.js")
        mcss = fetch(base, "money.css")
        dcss = fetch(base, "dashboard.css")
    except Exception as e:
        failures.append(f"[static] 계약 파일을 받지 못함: {e}")
        return {}
    ver_m = re.search(r'const VERSION\s*=\s*"money-v(\d+)-nocache"', sw)
    sw_ver = ver_m.group(1) if ver_m else None
    app_ver_m = re.search(r'MC\.__VER\s*=\s*"(\d+)"', app)
    app_ver = app_ver_m.group(1) if app_ver_m else None
    dapp_ver_m = re.search(r'MC\.__VER\s*=\s*"(\d+)"', dapp)
    dapp_ver = dapp_ver_m.group(1) if dapp_ver_m else None
    idx_vs = sorted(set(re.findall(r"\?v=(\d+)", idx)))
    dash_vs = sorted(set(re.findall(r"\?v=(\d+)", dash)))
    if not sw_ver: failures.append("[static] sw.js VERSION 패턴 없음")
    if sw_ver and app_ver != sw_ver:
        failures.append(f"[static] 버전 불일치: sw.js v{sw_ver} vs money-app MC.__VER={app_ver}")
    if sw_ver and dapp_ver != sw_ver:
        failures.append(f"[static] 버전 불일치: sw.js v{sw_ver} vs dashboard-app MC.__VER={dapp_ver}")
    if sw_ver and idx_vs != [sw_ver]:
        failures.append(f"[static] index.html 자산 ?v={idx_vs} ≠ sw.js v{sw_ver}")
    if sw_ver and dash_vs and dash_vs != [sw_ver]:
        failures.append(f"[static] dashboard.html 자산 ?v={dash_vs} ≠ sw.js v{sw_ver}")
    if "self.skipWaiting()" not in sw:
        failures.append("[static] sw.js: install skipWaiting() 누락")
    # v83 — 창모드 계좌북 겹침·잘림 영구 가드(CSS 계약)
    if ".rail-l .book{flex:1 0 auto" not in dcss or "minmax(calc(100dvh - 208px),auto)" not in dcss:
        failures.append("[static] v83 창모드 계좌북 비수축(flex:1 0 auto)/2단 주 행 minmax(auto) 누락")
    if ".ch-tabs{flex:0 1 auto;min-width:0;margin-left:0;overflow-x:auto" not in dcss:
        failures.append("[static] v83 창모드 기간 버튼 가로 스크롤(.ch-tabs overflow-x:auto) 누락")
    # v83 — raw 직독 영구 가드: 공통 로더 MC.fetchJSON(raw 1순위 + Pages 폴백)이 두 화면의 데이터 경로다
    if "MC.fetchJSON" not in core or "raw.githubusercontent.com/herzwolke7-lgtm/Money/main/" not in core:
        failures.append("[static] v83 money-core.js 공통 로더 MC.fetchJSON · RAW_BASE 누락")
    if "AbortController" not in core:
        failures.append("[static] v83 money-core.js raw 타임아웃(AbortController) 누락")
    if 'MC.fetchJSON("data.json")' not in app:
        failures.append("[static] v83 money-app.js: data.json 이 raw 직독(MC.fetchJSON) 경로가 아님")
    if 'getJSONReval("data.json")' not in dapp or "MC.fetchJSON(f" not in dapp:
        failures.append("[static] v83 dashboard-app.js: data.json 이 raw 직독(MC.fetchJSON) 경로가 아님")
    for nm, src in (("money-app.js", app), ("dashboard-app.js", dapp)):
        if re.search(r'fetch\(\s*"\./(?:data|kiwoom_live|genport_live|notes|seo|lottery|worklog)[^"]*\.json', src):
            failures.append(f"[static] v83 {nm}: 상대경로 JSON 직접 fetch 잔존")
    # v82 — 계좌북 기간 연동 영구 가드(마크업·CSS·probe·헤더 라벨 코드 누락 방지)
    if dash.count('class="apv"') < 5 or dash.count('class="apr"') < 5:
        failures.append("[static] v82 계좌북 행 .apv/.apr 마크업 누락")
    if ".arow .ap .apv" not in dcss or ".arow .ap .apr" not in dcss:
        failures.append("[static] v82 계좌북 .apv/.apr CSS 누락")
    if "__bookProbe" not in dapp or "function bookState" not in dapp:
        failures.append("[static] v82 __bookProbe/bookState 누락")
    if '"평가금 · " + rngLab + " · 비중"' not in dapp:
        failures.append("[static] v82 계좌북 헤더 기간 라벨 코드 누락")
    # v86 — 단기 추적 계좌(ISA 12/08~·토스 12/10~·미래에셋 12/16~) 추적 수익·시작일 표시 영구 가드
    if dash.count('class="asince"') < 5:
        failures.append("[static] v86 dashboard 계좌북 .asince(추적 시작일) 마크업 5행 누락")
    if ".arow .an .asince" not in dcss:
        failures.append("[static] v86 dashboard.css .asince 스타일 누락")
    if 'why: "new", track: true' not in dapp:
        failures.append("[static] v86 dashboard-app.js bookState 추적(track) 처리 누락")
    if "pfNoteLbl" not in dash or "pfNoteLbl" not in dapp:
        failures.append("[static] v86 dashboard 추적중 계좌 별도 라벨(pfNoteLbl) 누락")
    if "tracking: true" not in app:
        failures.append("[static] v86 money-app.js periodVisibleStat 추적(tracking) 처리 누락")
    if "is-track" not in app:
        failures.append("[static] v86 money-app.js 기간별 비교표 추적 행(is-track) 누락")
    # v84 — 영구 가드: notes.json 정합(total = notes + archive, recent.total = total) · 차트 모드 토글 · Ctrl+K · 1분→2분 문구 · sticky bar top:0
    try:
        nj = json.loads(fetch(base, "notes.json"))
        aj = json.loads(fetch(base, "notes-archive.json"))
        rj = json.loads(fetch(base, "notes-recent.json"))
        n_n = len(nj.get("notes") or []); n_a = len(aj.get("notes") or []); n_t = int(nj.get("total") or -1)
        if n_t != n_n + n_a:
            failures.append(f"[static] v84 notes.json total({n_t}) ≠ notes({n_n})+archive({n_a})")
        if int(aj.get("total") or -1) != n_t:
            failures.append(f"[static] v84 notes-archive.json total({aj.get('total')}) ≠ notes.json total({n_t})")
        if int(rj.get("total") or -1) != n_t:
            failures.append(f"[static] v84 notes-recent.json total({rj.get('total')}) ≠ {n_t}")
        if int(nj.get("archive", {}).get("count") or -1) != n_a:
            failures.append(f"[static] v84 notes.json archive.count({nj.get('archive', {}).get('count')}) ≠ archive 노트 수({n_a})")
        ids_all = {str(x.get("id")) for x in (nj.get("notes") or []) + (aj.get("notes") or [])}
        if len(ids_all) != n_t:
            failures.append(f"[static] v84 notes id 중복/누락: 고유 {len(ids_all)} ≠ total {n_t}")
        checks.append(f"[static] v84 notes 정합: total {n_t} = notes {n_n} + archive {n_a} · recent {len(rj.get('notes') or [])} · 고유 id {len(ids_all)}")
    except Exception as e:
        failures.append(f"[static] v84 notes.json 정합 검사 실패: {str(e)[:80]}")
    if 'data-mode="inv"' not in dash or 'data-mode="asset"' not in dash:
        failures.append("[static] v84 dashboard 차트 모드 토글(총자산/순수 투자수익) 버튼 누락")
    if "V21.jumpNotes()" in app and re.search(r'metaKey\s*\|\|\s*e\.ctrlKey\)\s*&&\s*\(e\.key === "k"', app):
        failures.append("[static] v84 Ctrl+K 가 아직 V21.jumpNotes 로 메모 탭을 강제 이동")
    if "1분 자동" in app:
        failures.append("[static] v84 '1분 자동' 옛 문구 잔존(PC 동기화는 2분 주기)")
    if "#v50AcctBar {" in mcss and "top: 0" not in mcss.split("#v50AcctBar {", 1)[1].split("}", 1)[0]:
        failures.append("[static] v84 #v50AcctBar CSS 에 top: 0 누락(화면 밖으로 밀림)")
    if "acct-bar-on" not in mcss or "acct-bar-on" not in app:
        failures.append("[static] v84 계좌바 표시 중 섹션 바로가기 내림(acct-bar-on) 누락")
    for cid in ("pfNoteRow", "rowsMoreBtn", "fcNotice"):
        if cid not in dash and cid not in dapp:
            failures.append(f"[static] v84 dashboard {cid} 누락")
    if "genportMaintNote" not in app or ("gpMaintNote" not in dapp and "genportMaintNote" not in dapp):
        failures.append("[static] v84 젠포트 점검 안내(genportMaintNote/gpMaintNote) 누락")
    # v81 — 줄맞춤 구조(.h-sup-p·.h-tags) 영구 가드: 수급 라벨/수치 분리 · 종목명 줄에 배지가 섞이는 회귀 금지
    if ".h-sup-p" not in mcss or "h-sup-p" not in app:
        failures.append("[static] v81 수급 덩어리(.h-sup-p) 마크업/CSS 누락")
    if ".h-tags" not in mcss or "h-tags" not in app:
        failures.append("[static] v81 배지 줄(.h-tags) 마크업/CSS 누락")
    if re.search(r'기준 \(단위 주\)">`\s*\+\s*`<span class="k">', app):
        failures.append("[static] v81 옛 수급 마크업(라벨·수치 따로) 잔존")
    if "만 주" not in app:
        failures.append("[static] v81 거래량 '만 주' 표기 누락")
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

    # v79 — 글자/요소 겹침 전수 검사 (index 보유 카드 · dashboard 카드/행/인스펙터)
    OVERLAP_INDEX_SEL = ".panel, .ins-sheet, .stock-sheet, #rows .row"
    OVERLAP_DASH_SEL = ".blk, .hm-card, #rows .row[data-code], #rows .row.more, #gpList .rp, #gpList .rps, #insp, .bsheet .bs-item"

    def overlap(self, page, label, state, sel=None, tag="겹침"):
        if sel is None:
            sel = self.OVERLAP_INDEX_SEL if "/index" in label else self.OVERLAP_DASH_SEL
        try:
            r = page.evaluate(OVERLAP_JS, {"sel": sel})
        except Exception as e:
            self.fail(f"[{label}] {tag} 검사 실패 @{state}: {str(e)[:120]}")
            return None
        bad = r.get("bad") or []
        col = r.get("colBad") or []
        if bad:
            self.fail(f"[{label}] v79 {tag} @{state}: {len(bad)}건 — {bad[:3]}")
        if col:
            self.fail(f"[{label}] v79 보유 카드 좌/우 칸 겹침 @{state}: {col[:3]}")
        self.checks.append(f"[{label}] v79 {tag} @{state}: leaves={r.get('nLeaves')} overlaps={len(bad)} colBad={len(col)}")
        return r

    def align_check(self, page, label, state):
        """v81 — 줄맞춤·칸맞춤·단위 표기 검사(수급 라벨·수치 분리 · 배지 줄 · 현재가-원 · 거래량 · 카드 기준선 · 캐시바)."""
        try:
            r = page.evaluate(ALIGN_JS)
        except Exception as e:
            self.fail(f"[{label}] v81 정렬 검사 실패 @{state}: {str(e)[:120]}")
            return None
        bad = r.get("bad") or []
        if bad:
            self.fail(f"[{label}] v81 줄맞춤·칸맞춤 @{state}: {len(bad)}건 — {bad[:4]}")
        self.checks.append(f"[{label}] v81 줄맞춤·칸맞춤 @{state}: 수급 {r.get('nSup')} · 보유행 {r.get('nRows')} · 위반 {len(bad)}건")
        return r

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
        # v79 — 모든 상태에서 보이는 카드·행 내부 글자 겹침을 전수 검사한다.
        if state not in ("chart_tip",):
            self.overlap(page, label, state)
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

    # ══════════════════════════════════════════════════════════════
    #  v82 — 계좌북 × 자산추이 기간 연동 검사
    # ══════════════════════════════════════════════════════════════
    V82_LABELS = {"today": "오늘", "1w": "1주", "1m": "1달", "3m": "3달", "6m": "6개월", "1y": "1년", "all": "전체"}

    def book_check(self, page, label, rngs=("today", "1w", "1m", "3m", "6m", "1y", "all"),
                   snap_states=("today", "1w", "1m", "all"), toggle_view=False):
        """v82 — 계좌북 헤더 라벨 · 계좌별 순수 투자손익(원·%) · 기준일 없음 '—' · 5계좌 합 1원 일치 · 겹침/잘림 0."""
        if toggle_view:
            page.evaluate("()=>{const b=document.querySelector('#modeSw button[data-view=\"all\"]'); if(b) b.click();}")
            page.wait_for_timeout(450)
            page.evaluate("()=>{const e=document.querySelector('.book'); if(e) e.scrollIntoView({block:'center'});}")
            page.wait_for_timeout(300)
        try:
            fp = page.evaluate("()=>{const p=(typeof window.__feeProbe==='function')?window.__feeProbe():null; return p ? {tot:p.tot, accts:p.accts} : null;}")
            prev = None
            for rng in rngs:
                page.evaluate("(r)=>{const b=document.querySelector('#chTabs button[data-rng=\"'+r+'\"]'); if(b) b.click();}", rng)
                page.wait_for_timeout(220)
                d = page.evaluate(BOOK_JS)
                pr = d.get("probe")
                exp_label = self.V82_LABELS.get(rng, rng)
                exp_hint = f"평가금 · {exp_label} · 비중"
                if d.get("rng") != rng:
                    self.fail(f"[{label}] v82 기간 {rng} 버튼 활성 아님: active={d.get('rng')}")
                if d.get("hint") != exp_hint:
                    self.fail(f"[{label}] v82 계좌북 헤더 라벨 불일치 ({rng}): '{d.get('hint')}' ≠ '{exp_hint}'")
                if d.get("hintHidden"):
                    self.fail(f"[{label}] v82 계좌북 헤더 라벨이 숨겨짐 ({rng})")
                if d.get("n") != 5:
                    self.fail(f"[{label}] v82 계좌북 행 수 {d.get('n')} ≠ 5 ({rng})")
                if not pr:
                    self.fail(f"[{label}] v82 __bookProbe 없음 ({rng})")
                    continue
                if pr.get("rng") != rng or pr.get("label") != exp_label:
                    self.fail(f"[{label}] v82 probe 기간 불일치: {pr.get('rng')}/{pr.get('label')} ≠ {rng}/{exp_label}")
                prow = {r["acc"]: r for r in (pr.get("rows") or [])}
                ok_sum, implied_sum, pv = 0, 0, bool(pr.get("pv"))
                track_n, track_sum = 0, 0
                sig = []
                for r in d["rows"]:
                    acc = r["acc"]
                    e = prow.get(acc)
                    if not e:
                        self.fail(f"[{label}] v82 probe 에 계좌 {acc} 없음 ({rng})")
                        continue
                    if r["an"] != e["label"]:
                        self.fail(f"[{label}] v82 계좌명 불일치 ({rng}/{acc}): '{r['an']}' ≠ '{e['label']}'")
                    if not r["av"]:
                        self.fail(f"[{label}] v82 평가금 빈칸 ({rng}/{acc})")
                    if e["ok"]:
                        ok_sum += e["inv"]
                        if pv:
                            if "•" not in r["apv"]:
                                self.fail(f"[{label}] v82 금액 감추기 중 apv 마스킹 누락 ({rng}/{acc}): '{r['apv']}'")
                        else:
                            em, ep = _v82_money(e["inv"]), _v82_pct(e["pct"])
                            if r["apv"] != em or r["apr"] != ep:
                                self.fail(f"[{label}] v82 계좌 손익 표기 불일치 ({rng}/{acc}): '{r['apv']} {r['apr']}' ≠ '{em} {ep}'")
                            want_cls = "up" if e["inv"] > 0 else ("dn" if e["inv"] < 0 else "flat")
                            if want_cls not in r["apCls"].split():
                                self.fail(f"[{label}] v82 손익 색상 클래스 불일치 ({rng}/{acc}): '{r['apCls']}' inv={e['inv']}")
                        # 산식 검증: inv = cur − from − flow · pct = inv ÷ avg × 100 (입출금 제외)
                        if e["from"] is None or e["from"] <= 0:
                            self.fail(f"[{label}] v82 ok 행인데 from_total_krw={e['from']} ({rng}/{acc})")
                        fp_now = (d.get("fprobe") or fp) or {}
                        f_tot = (fp_now.get("accts") or {}).get(acc, {}).get("total")
                        if f_tot is not None and e["cur"] is not None and abs(f_tot - e["cur"]) > 1:
                            self.fail(f"[{label}] v82 cur_total_krw({e['cur']}) ≠ 5초 반영 계좌총액({f_tot}) ({rng}/{acc})")
                        exp_inv = round((e["cur"] or 0) - (e["from"] or 0) - (e["flow"] or 0))
                        if abs(exp_inv - e["inv"]) > 1:
                            self.fail(f"[{label}] v82 산식 불일치 ({rng}/{acc}): inv {e['inv']} ≠ cur {e['cur']} − from {e['from']} − flow {e['flow']} = {exp_inv}")
                        if e["avg"] and abs(e["pct"] - round(e["inv"] / e["avg"] * 100, 2)) > 0.011:
                            self.fail(f"[{label}] v82 수익률 산식 불일치 ({rng}/{acc}): pct {e['pct']} ≠ inv {e['inv']} ÷ avg {e['avg']} × 100")
                        sig.append(r["apv"] + "|" + r["apr"])
                    else:
                        if e.get("track"):
                            # v86 — 기준일보다 늦게 추적을 시작한 계좌: '—' 대신 추적 시작일부터의 실제 순수 투자손익(+원·%)과
                            #   이름 아래 추적 시작일(12/08~부터)을 함께 보여 준다.
                            em, ep = _v82_money(e["inv"]), _v82_pct(e["pct"])
                            if r["apv"] != em or r["apr"] != ep:
                                self.fail(f"[{label}] v86 추적 수익 표기 불일치 ({rng}/{acc}): '{r['apv']} {r['apr']}' ≠ '{em} {ep}'")
                            want_cls = "up" if e["inv"] > 0 else ("dn" if e["inv"] < 0 else "flat")
                            if want_cls not in r["apCls"].split():
                                self.fail(f"[{label}] v86 추적 수익 색상 클래스 불일치 ({rng}/{acc}): '{r['apCls']}' inv={e['inv']}")
                            if not e.get("since"):
                                self.fail(f"[{label}] v86 추적 계좌인데 since 없음 ({rng}/{acc})")
                            elif r["sinceHidden"] or r["sinceTxt"] != e["since"] + "~부터":
                                self.fail(f"[{label}] v86 추적 시작일 표기 불일치 ({rng}/{acc}): '{r['sinceTxt']}' ≠ '{e['since']}~부터'")
                            if e["from"] is None or e["from"] > 0:
                                self.fail(f"[{label}] v86 추적 행인데 from_total_krw={e['from']} ({rng}/{acc})")
                            fp_now = (d.get("fprobe") or fp) or {}
                            f_tot = (fp_now.get("accts") or {}).get(acc, {}).get("total")
                            if f_tot is not None and e["cur"] is not None and abs(f_tot - e["cur"]) > 1:
                                self.fail(f"[{label}] v86 추적 cur_total_krw({e['cur']}) ≠ 5초 반영 계좌총액({f_tot}) ({rng}/{acc})")
                            exp_inv = round((e["cur"] or 0) - (e["from"] or 0) - (e["flow"] or 0))
                            if abs(exp_inv - e["inv"]) > 1:
                                self.fail(f"[{label}] v86 추적 산식 불일치 ({rng}/{acc}): inv {e['inv']} ≠ cur {e['cur']} − from {e['from']} − flow {e['flow']} = {exp_inv}")
                            if e["avg"] and abs(e["pct"] - round(e["inv"] / e["avg"] * 100, 2)) > 0.011:
                                self.fail(f"[{label}] v86 추적 수익률 산식 불일치 ({rng}/{acc}): pct {e['pct']} ≠ inv {e['inv']} ÷ avg {e['avg']} × 100")
                            implied_sum += e["inv"]
                            sig.append(r["apv"] + "|" + r["apr"])
                            track_n += 1; track_sum += e["inv"]
                        else:
                            if r["apv"] != "—":
                                self.fail(f"[{label}] v82 기준일 없는 계좌({rng}/{acc}) 금액이 '—'가 아님: '{r['apv']}' (from={e['from']})")
                            if e["why"] == "new":
                                if e["since"]:
                                    if r["sinceTxt"] != e["since"] + "~부터":
                                        self.fail(f"[{label}] v86 추적 시작일 표기 불일치 ({rng}/{acc}): '{r['sinceTxt']}' ≠ '{e['since']}~부터'")
                                elif r["sinceTxt"] not in ("",):
                                    self.fail(f"[{label}] v86 추적 시작일 표기 이상 ({rng}/{acc}): '{r['sinceTxt']}'")
                            elif r["apr"] not in ("", "—"):
                                self.fail(f"[{label}] v82 기록 없음 계좌 apr '{r['apr']}' ({rng}/{acc})")
                            if e["from"] is not None and e["from"] > 0:
                                self.fail(f"[{label}] v82 '—' 행인데 from_total_krw={e['from']} > 0 ({rng}/{acc})")
                            implied_sum += round((e["cur"] or 0) - (e["from"] or 0) - (e["flow"] or 0))
                            sig.append("—|" + r["apv"] + "|" + r["sinceTxt"])
                    # 레이아웃: 칸 잘림 0 · 가로 분리 · ap 두 줄 세로 분리 · 이름·시작일 세로 분리
                    cr = [k for k, v in (r["cut"] or {}).items() if v]
                    if cr:
                        self.fail(f"[{label}] v82 계좌북 칸 잘림 ({rng}/{acc}): {cr}")
                    bAn, bAv, bAp, bAw = r["bAn"], r["bAv"], r["bAp"], r["bAw"]
                    if bAn and bAv and bAn["r"] > bAv["l"] + 0.5:
                        self.fail(f"[{label}] v82 이름·평가금 겹침 ({rng}/{acc}): {bAn['r']} > {bAv['l']}")
                    if bAv and bAp and bAv["r"] > bAp["l"] + 0.5:
                        self.fail(f"[{label}] v82 평가금·손익 겹침 ({rng}/{acc}): {bAv['r']} > {bAp['l']}")
                    if bAp and bAw and bAp["r"] > bAw["l"] + 0.5:
                        self.fail(f"[{label}] v82 손익·비중 겹침 ({rng}/{acc}): {bAp['r']} > {bAw['l']}")
                    if r["bApv"] and r["bApr"] and r["bApr"]["h"] > 0.5 and r["bApv"]["b"] > r["bApr"]["t"] + 0.5:
                        self.fail(f"[{label}] v82 금액·수익률 두 줄 겹침 ({rng}/{acc}): apv.b {r['bApv']['b']} > apr.t {r['bApr']['t']}")
                    if r["bSince"]:
                        if r["bAnn"] and r["bSince"]["t"] < r["bAnn"]["b"] - 0.5:
                            self.fail(f"[{label}] v86 이름·시작일 줄 겹침 ({rng}/{acc}): since.t {r['bSince']['t']} < ann.b {r['bAnn']['b']}")
                        if r["bAv"] and r["bSince"]["r"] > r["bAv"]["l"] + 0.5:
                            self.fail(f"[{label}] v86 시작일·평가금 가로 겹침 ({rng}/{acc}): since.r {r['bSince']['r']} > av.l {r['bAv']['l']}")
                        if r["bAn"] and r["bSince"]["b"] > r["bAn"]["b"] + 0.5:
                            self.fail(f"[{label}] v86 시작일이 이름 칸 밖으로 넘침 ({rng}/{acc}): since.b {r['bSince']['b']} > an.b {r['bAn']['b']}")
                if d.get("acctsOver") and d["acctsOver"] > 1:
                    self.fail(f"[{label}] v82 계좌북 행 넘침 ({rng}): #accts scrollHeight−clientHeight={d['acctsOver']}px")
                if d.get("bookOver") and d["bookOver"] > 1:
                    self.fail(f"[{label}] v82 계좌북 블록 넘침 ({rng}): .book {d['bookOver']}px")
                if d.get("cashCut"):
                    self.fail(f"[{label}] v82 캐시바 잘림 ({rng}): scrollWidth {d.get('cashSw')} > clientWidth {d.get('cashCw')}")
                if d.get("cashOut"):
                    self.fail(f"[{label}] v82 캐시바 자식 잘림 ({rng}): {d['cashOut'][:3]}")
                # v84 — 기간 성과 == 계좌북에 보이는(기준일 있는) 행의 합. 기준일 없는 계좌(implied_sum)는 합에서 뺀다.
                p_ok = bool(pr.get("perfOk"))
                if p_ok:
                    if pr.get("perfInv") is None or abs(ok_sum - int(pr["perfInv"])) > 1:
                        self.fail(f"[{label}] v84 기간 성과({pr.get('perfInv')}) ≠ 계좌북 보이는 행 합({ok_sum}) ({rng})")
                    if pr.get("nNew", 0) > 0 and abs(int(pr.get("perfExcluded") or 0) - implied_sum) > pr.get("nNew", 0) * 2 + 2:
                        self.fail(f"[{label}] v84 기간 성과에서 뺀 금액({pr.get('perfExcluded')}) ≠ 숨긴 계좌 합({implied_sum}) ({rng})")
                else:
                    self.fail(f"[{label}] v84 기간 성과 perfOk=false (전체 보기에서는 참이어야 함) ({rng})")
                # v84 — 표시된 기간 성과 텍스트(같은 순간에 읽은 pfInvTxt)가 __bookProbe.perfInv 와 1원 일치
                if p_ok:
                    pf_txt = str(d.get("pfInvTxt") or "").strip()
                    pf_n = _v82_num(pf_txt)
                    if pf_n is None or abs(pf_n - int(pr["perfInv"])) > 1:
                        self.fail(f"[{label}] v84 기간 성과 표시('{pf_txt}') ≠ probe({pr.get('perfInv')}) ({rng})")
                if rng == "today" and pr.get("nNew", 0) == 0:
                    pf_txt0 = str(d.get("pfInvTxt") or "").strip()
                    pf_n0 = _v82_num(pf_txt0)
                    if pf_n0 is None or abs(pf_n0 - ok_sum) > 1:
                        self.fail(f"[{label}] v82 오늘 계좌북 합계({ok_sum}) ≠ 기간 성과 순수 투자수익({pf_txt0})")
                # v86 — 추적중 N계좌 별도 안내: 값 = 기준일 없는 계좌의 추적 수익 합(합계·차트와 분리),
                #   문구가 잘리거나 띠 밖으로 넘치지 않으며, 합계에 섞이지 않는다(perfInv == ok_sum).
                if p_ok:
                    if track_n:
                        if d.get("pfNoteHidden"):
                            self.fail(f"[{label}] v86 추적중 계좌 별도 안내가 숨겨짐 ({rng}): 추적 {track_n}계좌")
                        else:
                            lbl = str(d.get("pfNoteLbl") or "")
                            if "추적중" not in lbl or f"{track_n}계좌" not in lbl or "별도" not in lbl:
                                self.fail(f"[{label}] v86 추적 안내 라벨 불일치 ({rng}): '{lbl}' (기대 추적중 {track_n}계좌 별도)")
                            note_n = _v82_num(d.get("pfNoteTxt"))
                            if note_n is None or abs(note_n - track_sum) > 2:
                                self.fail(f"[{label}] v86 추적중 계좌 별도 금액({d.get('pfNoteTxt')!r}) ≠ 추적 수익 합({track_sum}) ({rng})")
                            if d.get("pfNoteClip") or d.get("pfNoteOut") or d.get("pfNoteRowClip"):
                                self.fail(f"[{label}] v86 추적 안내 잘림 ({rng}): clip={d.get('pfNoteClip')} out={d.get('pfNoteOut')} rowClip={d.get('pfNoteRowClip')}")
                            if abs(int(pr["perfInv"]) - (ok_sum + track_sum)) <= 1 and track_sum != 0:
                                self.fail(f"[{label}] v86 기간 성과({pr['perfInv']})에 추적 수익({track_sum})이 섞였다 — 합계=완주 계좌만({ok_sum})")
                            exc_p = pr.get("perfExcList") or []
                            if abs(sum(int(x.get("inv") or 0) for x in exc_p) - track_sum) > 2:
                                self.fail(f"[{label}] v86 excList 합({sum(int(x.get('inv') or 0) for x in exc_p)}) ≠ 추적 수익 합({track_sum}) ({rng})")
                    elif not d.get("pfNoteHidden"):
                        self.fail(f"[{label}] v86 추적 계좌 없는데 별도 안내가 보임 ({rng}): '{d.get('pfNoteLbl')} {d.get('pfNoteTxt')}'")
                # 기간 전환(오늘→1주→1달) 때 계좌북 값이 실제로 바뀌는지
                if prev is not None and rng in ("1w", "1m") and sig == prev[1]:
                    self.fail(f"[{label}] v82 기간 {prev[0]}→{rng} 전환 시 계좌북 값이 바뀌지 않음: {sig}")
                prev = (rng, sig)
                self.checks.append(
                    f"[{label}] v82 계좌북 {rng}({exp_label}): 헤더='{d['hint']}' · "
                    + " · ".join((f"{r['acc']} {r['apv']} {r['apr']}" + (f" [{r['sinceTxt']}]" if r['sinceTxt'] else "")).strip() for r in d["rows"])
                    + f" · 합계 {ok_sum}(+추적 {track_sum}/{track_n}계좌 별도) = 성과 {pr['perfInv']} · 겹침/잘림 0"
                    + (f" · 별도안내 '{d.get('pfNoteLbl')} {d.get('pfNoteTxt')}'" if track_n else ""))
                if rng in snap_states:
                    self.snap(page, label, "book_" + rng, expect_no_loading=False)
            page.evaluate("()=>{const b=document.querySelector('#chTabs button[data-rng=\"today\"]'); if(b) b.click();}")
            page.wait_for_timeout(200)
        finally:
            if toggle_view:
                page.evaluate("()=>{const b=document.querySelector('#modeSw button[data-view=\"glance\"]'); if(b) b.click();}")
                page.wait_for_timeout(350)

    # ───────────────────────── v84 가드 ─────────────────────────
    V84_ACCTS = (("all", "전체"), ("kiwoom", "키움 일반"), ("isa", "키움 ISA"), ("toss", "토스 연금"), ("mirae", "미래에셋"), ("okx", "OKX"))
    V84_RNGS = ("today", "1w", "1m", "3m", "6m", "1y", "all")

    def dash_parity42(self, page, label):
        """v84 — 대시보드 42조합(6계좌 × 7기간): 자산추이 끝점 == 히어로 총자산(±1원) · 단일계좌 기간 성과 == 계좌북 행."""
        bad = 0
        for acc, acc_lab in self.V84_ACCTS:
            page.evaluate("(a)=>{const b=document.querySelector('#tabs button[data-acc=\"'+a+'\"]'); if(b) b.click();}", acc)
            page.wait_for_timeout(260)
            for rng in self.V84_RNGS:
                page.evaluate("(r)=>{const b=document.querySelector('#chTabs button[data-rng=\"'+r+'\"]'); if(b) b.click();}", rng)
                page.wait_for_timeout(220)
                d = page.evaluate("""()=>{const p=(typeof window.__assetProbe==='function')?window.__assetProbe():null; const bp=(typeof window.__bookProbe==='function')?window.__bookProbe():null;
                  const e=document.getElementById('pfInv'); const row=(bp&&bp.rows)?(bp.rows.find(r=>r.acc===bp.filter)||null):null;
                  return p?{v:(p.last&&p.last.v), raw:(p.last&&p.last.raw), accTot:p.accTot, mode:p.mode, n:p.n, filter:p.filter, perfOk:!!(bp&&bp.perfOk), perfInv:(bp?bp.perfInv:null), perfTrack:!!(bp&&bp.perfTrack), row: row?{acc:row.acc, ok:!!row.ok, track:!!row.track, inv:row.inv}:null, pfInv:e?(e.textContent||'').trim():''}:null;}""")
                if not d:
                    self.fail(f"[{label}] v84 42조합 {acc}/{rng}: __assetProbe 없음")
                    continue
                if d.get("v") is None or d.get("accTot") is None or abs(int(d["v"]) - int(d["accTot"])) > 1:
                    bad += 1
                    self.fail(f"[{label}] v84 42조합 자산추이 끝점≠히어로: {acc}/{rng} 끝점={d.get('v')} vs 총자산={d.get('accTot')} (mode={d.get('mode')} n={d.get('n')})")
                if d.get("raw") is not None and abs(int(d["raw"]) - int(d["accTot"])) > 1:
                    bad += 1
                    self.fail(f"[{label}] v84 42조합 실측 끝점≠히어로: {acc}/{rng} raw={d.get('raw')} vs {d.get('accTot')}")
                if acc != "all":
                    row = d.get("row") or {}
                    if d.get("perfOk"):
                        if (row.get("ok") or row.get("track")) and (d.get("perfInv") is None or abs(int(d["perfInv"]) - int(row["inv"])) > 1):
                            self.fail(f"[{label}] v84 단일계좌 기간 성과≠계좌북 행: {acc}/{rng} 성과={d.get('perfInv')} 행={row.get('inv')}")
                        if row.get("track"):
                            # v86 — 단일계좌 추적 행: 기간 성과 패널도 같은 추적 수익(+원)을 보여 준다.
                            if _v82_num(str(d.get("pfInv") or "")) is None or abs(_v82_num(str(d.get("pfInv") or "")) - int(row["inv"])) > 1:
                                self.fail(f"[{label}] v86 단일계좌 추적 기간 성과 표시('{d.get('pfInv')}') ≠ 행 inv({row.get('inv')}): {acc}/{rng}")
                    elif str(d.get("pfInv") or "") not in ("—", "-", ""):
                        self.fail(f"[{label}] v84 기준일 없는 계좌({acc}/{rng}) 기간 성과가 '—'가 아님: '{d.get('pfInv')}'")
                    elif row.get("track"):
                        self.fail(f"[{label}] v86 추적 행({acc}/{rng})인데 기간 성과가 비어 있음: perfOk={d.get('perfOk')} pfInv='{d.get('pfInv')}'")
        page.evaluate("()=>{const b=document.querySelector('#tabs button[data-acc=\"all\"]'); if(b) b.click();}")
        page.wait_for_timeout(200)
        page.evaluate("()=>{const b=document.querySelector('#chTabs button[data-rng=\"today\"]'); if(b) b.click();}")
        page.wait_for_timeout(200)
        self.checks.append(f"[{label}] v84 42조합(6계좌×7기간): 자산추이 끝점 = 히어로 총자산 1원 일치 · 실패 {bad}건")

    def v84_mobile_sticky(self, page, label):
        """v84 — 모바일 #v50AcctBar: 스크롤 중 뷰포트 안에 떠 있고 6개 버튼이 눌러진다."""
        page.evaluate("()=>window.scrollTo(0,0)")
        page.wait_for_timeout(200)
        page.evaluate("()=>window.scrollTo(0, 1200)")
        page.wait_for_timeout(650)
        sb = page.evaluate("""()=>{const b=document.getElementById('v50AcctBar'); if(!b) return null; const cs=getComputedStyle(b); const r=b.getBoundingClientRect();
          const btns=[...b.querySelectorAll('button')]; const vis=btns.filter(x=>{const rr=x.getBoundingClientRect(); return rr.width>2&&rr.height>2;});
          return {on:b.classList.contains('is-on'), disp:cs.display, top:Math.round(r.top), bottom:Math.round(r.bottom), vh:innerHeight, vw:innerWidth, sy:window.scrollY, n:btns.length,
            inView: r.top>=-1 && r.bottom<=innerHeight+1 && r.height>10,
            inside: vis.length>0 && vis.every(x=>{const rr=x.getBoundingClientRect(); return rr.width>2 && rr.bottom<=innerHeight && rr.top>=0 && (rr.right<=innerWidth+1 || b.scrollWidth>b.clientWidth+2);}),
            lastReach: (() => { const lb=btns[btns.length-1]; if(!lb) return false; try{ lb.scrollIntoView({inline:'end', block:'nearest'}); }catch(e){} const rr=lb.getBoundingClientRect(); return rr.width>2 && rr.right<=innerWidth+1 && rr.left>=0; })(),
            labels: btns.map(x=>x.textContent.trim())};}""")
        if not sb:
            self.fail(f"[{label}] v84 모바일 계좌바 #v50AcctBar 없음")
            return
        if not sb.get("on"):
            self.fail(f"[{label}] v84 모바일 계좌바가 스크롤 {sb.get('sy')}px에서 켜지지 않음: disp={sb.get('disp')}")
            return
        if not sb.get("inView"):
            self.fail(f"[{label}] v84 모바일 계좌바가 뷰포트 밖: top={sb.get('top')} bottom={sb.get('bottom')} vh={sb.get('vh')}")
            return
        if sb.get("n", 0) < 6 or not sb.get("inside"):
            self.fail(f"[{label}] v84 모바일 계좌바 버튼 {sb.get('n')}개 중 뷰포트 밖 존재: labels={sb.get('labels')}")
        if not sb.get("lastReach"):
            self.fail(f"[{label}] v84 모바일 계좌바 마지막 버튼이 가로 스크롤로도 닿지 않음: labels={sb.get('labels')}")
        # v84.2 — 실제 포인터 타격: 계좌바 버튼이 다른 고정 바(섹션 바로가기)에 가리지 않고 클릭되는가
        hit = page.evaluate("""()=>{const b=document.getElementById('v50AcctBar'); const bs=[...b.querySelectorAll('button')]; if(bs.length<2) return null;
          const r=b.getBoundingClientRect(); const br=bs[1].getBoundingClientRect();
          const el=document.elementFromPoint(br.left+br.width/2, br.top+br.height/2);
          const sg=document.getElementById('v50SegNav'); const sgr=sg?sg.getBoundingClientRect():null;
          const xy=(i)=>{const x=bs[i].getBoundingClientRect(); return {x:x.left+x.width/2, y:x.top+x.height/2};};
          return {hitInBar: !!(el && b.contains(el)), hitEl: el ? (el.tagName+'.'+(el.className||'')) : null,
            barTop: Math.round(r.top), barBottom: Math.round(r.bottom), segTop: sgr?Math.round(sgr.top):null,
            segOverlap: !!(sgr && r.bottom > sgr.top + 1 && r.top < sgr.bottom - 1), xy1: xy(1), xy0: xy(0)};}""")
        if not hit or not hit.get("hitInBar"):
            self.fail(f"[{label}] v84 모바일 계좌바 버튼이 다른 요소에 가림: {hit}")
            return
        if hit.get("segOverlap"):
            self.fail(f"[{label}] v84 모바일 계좌바가 섹션 바로가기와 겹침: bar {hit.get('barTop')}~{hit.get('barBottom')} segTop={hit.get('segTop')}")
        page.mouse.click(hit["xy1"]["x"], hit["xy1"]["y"])
        page.wait_for_timeout(550)
        act = page.evaluate("()=>{const a=document.querySelector('#acctTabs .pill-btn.active'); return a?a.textContent.trim():'';}")
        page.mouse.click(hit["xy0"]["x"], hit["xy0"]["y"])
        page.wait_for_timeout(550)
        act2 = page.evaluate("()=>{const a=document.querySelector('#acctTabs .pill-btn.active'); return a?a.textContent.trim():'';}")
        if not act or act == act2 or act2 != "전체":
            self.fail(f"[{label}] v84 모바일 계좌바 버튼 클릭이 계좌를 바꾸지 못함: 키움→'{act}' / 전체→'{act2}'")
        self.checks.append(f"[{label}] v84 모바일 계좌바: 스크롤 {sb.get('sy')}px에서 top {sb.get('top')}~{sb.get('bottom')} (vh {sb.get('vh')}) · 포인터 클릭 OK ('{act}' → '{act2}') · segTop {hit.get('segTop')} 겹침 0")
        page.evaluate("()=>window.scrollTo(0,0)")
        page.wait_for_timeout(300)

    def v84_index_extra(self, page, label, mobile):
        """v84 — Ctrl+K(팔레트만 열기 · 탭 유지) · 매도신호 0 필터 0행 · 모바일 계좌바."""
        if not mobile:
            before = page.evaluate("()=>{const a=document.querySelector('.seg-nav .seg-btn.active'); return a?a.textContent.trim():'';}")
            page.keyboard.press("Control+k")
            page.wait_for_timeout(400)
            pal = page.evaluate("()=>{const v=document.getElementById('palVeil'); const a=document.querySelector('.seg-nav .seg-btn.active'); return {open:!!(v&&v.classList.contains('on')), active:a?a.textContent.trim():''};}")
            if not pal.get("open"):
                self.fail(f"[{label}] v84 Ctrl+K 가 커맨드 팔레트를 열지 않음: {pal}")
            elif pal.get("active") != before:
                self.fail(f"[{label}] v84 Ctrl+K 가 상단 탭을 바꿈: '{before}' → '{pal.get('active')}'")
            else:
                page.keyboard.press("Escape")
                page.wait_for_timeout(250)
                still = page.evaluate("()=>{const v=document.getElementById('palVeil'); return !!(v&&v.classList.contains('on'));}")
                if still: self.fail(f"[{label}] v84 ESC 로 팔레트가 닫히지 않음")
                self.checks.append(f"[{label}] v84 Ctrl+K: 팔레트 열림 · 탭 유지('{before}') · ESC 닫힘")
        # 매도신호 필터
        page.evaluate("()=>{const b=document.querySelector('[data-hs=\"sell\"]'); if(b) b.click();}")
        page.wait_for_timeout(500)
        sf = page.evaluate("""()=>{const vis=(e)=>{const c=getComputedStyle(e); if(c.display==='none'||c.visibility==='hidden') return false; const r=e.getBoundingClientRect(); return r.width>0.5&&r.height>0.5;};
          const rows=[...document.querySelectorAll('#portfolioView .hold-grid .holding-row')].filter(vis);
          return {n: rows.length, names: rows.map(r=>((r.querySelector('.h-name')||{}).textContent||'').trim()).slice(0,6), count:(document.getElementById('holdViewCount')||{}).textContent||'', sellN:(document.getElementById('holdSellN')||{}).textContent||''};}""")
        try:
            sell_n = int(re.sub(r"[^0-9]", "", str(sf.get("sellN") or "0")) or 0)
        except Exception:
            sell_n = 0
        if sell_n == 0:
            if sf.get("n") != 0:
                self.fail(f"[{label}] v84 매도신호 0 필터인데 보유 행 {sf.get('n')}개 남음: {sf.get('names')}")
            if "매도신호 0종목" not in str(sf.get("count") or ""):
                self.fail(f"[{label}] v84 매도신호 0 필터 헤더 문구 불일치: '{str(sf.get('count'))[:40]}'")
        elif sf.get("n") != sell_n:
            self.fail(f"[{label}] v84 매도신호 필터 행 수({sf.get('n')}) ≠ 신호 종목 수({sell_n})")
        self.checks.append(f"[{label}] v84 매도신호 필터(sellN={sell_n}): 보유 행 {sf.get('n')}개 · 헤더 '{str(sf.get('count'))[:36]}'")
        page.evaluate("()=>{const b=document.querySelector('[data-hs=\"value\"]'); if(b) b.click();}")
        page.wait_for_timeout(400)
        if mobile:
            self.v84_mobile_sticky(page, label)

    # ───────────────────────── v86 — 단기 추적 계좌 표시 ─────────────────────────
    V86_TRACK_ACCTS = (("isa", "키움 ISA", "kw_isa_inv_krw"), ("toss", "토스 연금", "toss_inv_krw"), ("mirae", "미래에셋", "mirae_inv_krw"))
    V86_TRACK_JS = r"""
() => {
  // 5초 시세 틱이 배지·기준줄만 갱신하고 비교표는 마지막 renderAll 상태일 수 있어, 읽기 전에 한 번 다시 그려 같은 순간 값으로 맞춘다.
  try { if (typeof window.renderAll === 'function') window.renderAll(); } catch (e) {}
  const t = (id) => (document.getElementById(id)||{}).innerText || '';
  const comp = document.getElementById('periodCompRows');
  const rows = comp ? [...comp.querySelectorAll('.pnl-comp-row[data-p]')].map(r => ({
    p: r.getAttribute('data-p'), cls: r.className, txt: (r.innerText||'').replace(/\s+/g,' ').trim(),
    cells: [...r.children].map(c => (c.innerText||'').replace(/\s+/g,' ').trim()) })) : [];
  const metaEl = comp ? comp.querySelector('.meta-time') : null;
  const L = window.__lastChart || null;
  const pts = (L && L.points) || [];
  const last = pts[pts.length - 1] || {};
  const st = (L && L.stat) ? { ok: !!L.stat.ok, tracking: !!L.stat.tracking, since: L.stat.since || '', inv: L.stat.inv_return_krw, pct: L.stat.inv_pct,
    missing: !!L.stat.missing, excluded: L.stat.excluded, excList: (L.stat.excList||[]).map(x => ({ acc: x.acc, label: x.label, inv: x.inv, since: x.since })) } : null;
  const act = document.querySelector('#acctTabs .pill-btn.active');
  return { acct: act ? (act.textContent||'').trim() : '', pnl: t('periodPnl'), pnlLabel: t('periodPnlLabel'), basis: t('periodBasis'), chartMeta: t('chartMeta'),
    compRows: rows, compMeta: metaEl ? (metaEl.innerText||'') : '',
    last: { label: L ? String(L.label||'') : '', n: pts.length, kw_isa_inv_krw: last.kw_isa_inv_krw, toss_inv_krw: last.toss_inv_krw, mirae_inv_krw: last.mirae_inv_krw, inv_krw: last.inv_krw, total_krw: last.total_krw },
    stat: st, mode: (document.querySelector('#chartModeSeg .hv-btn.is-on')||{}).textContent ? document.querySelector('#chartModeSeg .hv-btn.is-on').textContent.trim() : '' };
}
"""

    def v86_index_track(self, page, label):
        """v86 — index 상세보기: 기록이 짧은 3계좌(ISA 12/08~·토스 12/10~·미래에셋 12/16~) 1달 탭 =
        '—' 대신 추적 시작일부터의 실제 순수 투자수익(+원·%)·시작일을 배지·기준줄·비교표 각 줄·차트 끝점에 표시.
        전체 탭 1달 합계는 기존 완주 계좌만(추적 수익 미합산) + '추적중 3계좌 별도 +원' 안내."""
        try:
            page.evaluate("()=>{const d=document.querySelector('#perfCard details.v50-perf-fold'); if(d) d.open=true;}")
            # 1) 전체 탭 1달 — 합계는 완주 계좌만, 추적 수익은 별도 안내
            self.click_text(page, "#acctTabs .pill-btn", "전체", 300)
            self.click_text(page, ".p-btn", "1달", 350)
            self.wait_fn(page, "()=>{const L=window.__lastChart; return !!L && /1달/.test(L.label||'') && !!L.stat && !L.stat.tracking;}", 4000)
            d = page.evaluate(self.V86_TRACK_JS)
            st = d.get("stat") or {}
            inv = int(round(float(st.get("inv") or 0))); exc = int(round(float(st.get("excluded") or 0)))
            pnl_n = _v82_num(d.get("pnl"))
            if not st.get("ok") or st.get("tracking"):
                self.fail(f"[{label}] v86 전체/1달 stat 이상: {st}")
            if pnl_n is None or abs(pnl_n - inv) > 1:
                self.fail(f"[{label}] v86 전체/1달 배지('{(d.get('pnl') or '').splitlines()[0]}') ≠ 완주 계좌 합({inv})")
            if exc and pnl_n is not None and abs(pnl_n - (inv + exc)) <= 1:
                self.fail(f"[{label}] v86 전체/1달 배지에 추적 수익이 합산됨: 배지={pnl_n} 완주={inv} 추적={exc}")
            exc_list = st.get("excList") or []
            if abs(exc - sum(int(round(float(x.get("inv") or 0))) for x in exc_list)) > 1:
                self.fail(f"[{label}] v86 전체/1달 excluded({exc}) ≠ excList 합({exc_list})")
            ex = [x for x in exc_list if int(round(float(x.get("inv") or 0)))]
            meta = str(d.get("compMeta") or "")
            if ex:
                if "추적중" not in meta or "계좌 별도" not in meta:
                    self.fail(f"[{label}] v86 전체/1달 비교표 아래 '추적중 N계좌 별도' 안내 없음: '{meta[:140]}'")
                if _v82_signed(exc) not in meta and f"{exc:,}" not in meta:
                    self.fail(f"[{label}] v86 전체/1달 별도 합계({_v82_signed(exc)}원)가 안내에 없음: '{meta[:180]}'")
                for x in ex:
                    if x.get("since") and str(x.get("since")) not in meta:
                        self.fail(f"[{label}] v86 전체/1달 별도 안내에 {x.get('label')} 시작일({x.get('since')}) 누락")
            # 전체 탭 비교표의 1달 행은 기존 합계와 1원 일치(1m 행의 값)
            r1m = next((r for r in (d.get("compRows") or []) if r.get("p") == "1m"), None)
            r1m_v = _v82_num((r1m or {}).get("cells", [None, None])[1] if r1m else None)
            if r1m is None or r1m_v is None or abs(r1m_v - inv) > 1:
                self.fail(f"[{label}] v86 전체/1달 비교표 1달 행('{((r1m or {}).get('cells') or ['', ''])[1][:40]}') ≠ 배지({inv})")
            self.checks.append(f"[{label}] v86 index 전체/1달: 배지 {inv}원(완주 계좌만) · 추적 {len(ex)}계좌 별도 {exc}원 · 별도 안내·비교표 1원 일치")
            # 2) 짧은 계좌 3개 각각 1달 — 추적 수익(+원·%)·시작일이 배지·기준줄·비교표·차트 끝점에 표시
            for key, name, fld in self.V86_TRACK_ACCTS:
                self.click_text(page, "#acctTabs .pill-btn", name, 350)
                self.click_text(page, ".p-btn", "1달", 350)
                self.wait_fn(page, "()=>{const L=window.__lastChart; return !!L && !!L.stat && L.stat.tracking===true;}", 4000)
                d = page.evaluate(self.V86_TRACK_JS)
                st = d.get("stat") or {}
                if not st.get("tracking") or st.get("missing") or not st.get("ok"):
                    self.fail(f"[{label}] v86 {key}/1달 추적 stat 아님: {st}")
                    continue
                since = str(st.get("since") or "")
                inv = int(round(float(st.get("inv") or 0))); pct = float(st.get("pct") or 0)
                pnl_txt = str(d.get("pnl") or ""); basis = str(d.get("basis") or "")
                if not since:
                    self.fail(f"[{label}] v86 {key}/1달 since 없음")
                if "—" in pnl_txt:
                    self.fail(f"[{label}] v86 {key}/1달 배지가 아직 '—': '{pnl_txt[:30]}'")
                if _v82_num(pnl_txt) is None or abs(_v82_num(pnl_txt) - inv) > 1:
                    self.fail(f"[{label}] v86 {key}/1달 배지('{pnl_txt.splitlines()[0] if pnl_txt else ''}') ≠ 추적 수익({_v82_signed(inv)}원)")
                nums = re.findall(r"-?\d+(?:\.\d+)?", pnl_txt.replace("\u2212", "-").replace(",", ""))
                if len(nums) < 2 or abs(abs(float(nums[1])) - abs(round(pct, 2))) > 0.02:
                    self.fail(f"[{label}] v86 {key}/1달 배지 수익률 불일치: '{pnl_txt[:30]}' pct={pct:.2f}")
                if since not in str(d.get("pnlLabel") or ""):
                    self.fail(f"[{label}] v86 {key}/1달 배지 라벨에 시작일 없음: '{d.get('pnlLabel')}' (기대 {since}~ 손익)")
                if "추적 시작" not in basis or since not in basis:
                    self.fail(f"[{label}] v86 {key}/1달 기준줄에 추적 시작일 없음: '{basis[:80]}'")
                if since not in str(d.get("chartMeta") or "") or f"{since}~ 추적 시작" not in str(d.get("chartMeta") or ""):
                    self.fail(f"[{label}] v86 {key}/1달 차트 머리글에 추적 시작 기준 없음: '{str(d.get('chartMeta') or '')[:80]}'")
                # 비교표: 1m·3m·all 행이 is-track + 시작일 + 금액 + 수익률, 1주 행은 기존 기준일
                rows = {r.get("p"): r for r in (d.get("compRows") or [])}
                for pk in ("1m", "3m", "all"):
                    rr = rows.get(pk)
                    if not rr:
                        self.fail(f"[{label}] v86 {key}/1달 비교표에 {pk} 행 없음")
                        continue
                    if "is-track" not in str(rr.get("cls") or ""):
                        self.fail(f"[{label}] v86 {key} 비교표 {pk} 행이 추적 행이 아님: '{rr.get('txt','')[:60]}'")
                    if "—" in str(rr.get("txt") or ""):
                        self.fail(f"[{label}] v86 {key} 비교표 {pk} 행에 '—' 잔존: '{rr.get('txt','')[:60]}'")
                    if _v82_money(inv) not in str(rr.get("txt") or ""):
                        self.fail(f"[{label}] v86 {key} 비교표 {pk} 행 금액 불일치: '{rr.get('txt','')[:70]}' ≠ {_v82_money(inv)}")
                    if since and f"{since}~" not in str(rr.get("txt") or ""):
                        self.fail(f"[{label}] v86 {key} 비교표 {pk} 행에 시작일({since}~) 없음: '{rr.get('txt','')[:70]}'")
                r1w = rows.get("1w")
                if r1w and "is-track" in str(r1w.get("cls") or ""):
                    self.fail(f"[{label}] v86 {key} 1주 행이 추적 행으로 바뀜(기준일 있음): '{r1w.get('txt','')[:60]}'")
                # 순수 투자수익 차트 끝점 == 이 계좌의 추적 수익(±1원)
                self.click_text(page, "#chartModeSeg button", "순수 투자수익", 300)
                self.wait_fn(page, "()=>{const L=window.__lastChart; return !!L && !!L.points && L.points.length>0 && L.label && /추적 시작/.test(L.label||'');}", 3000)
                page.wait_for_timeout(200)
                d2 = page.evaluate(self.V86_TRACK_JS)
                end_v = (d2.get("last") or {}).get(fld)
                if end_v is None or abs(int(round(float(end_v))) - inv) > 1:
                    self.fail(f"[{label}] v86 {key}/1달 순수 투자수익 차트 끝점({end_v}) ≠ 추적 수익({inv})")
                if str(d2.get("mode") or "") != "순수 투자수익":
                    self.fail(f"[{label}] v86 {key}/1달 차트 모드 전환 실패: '{d2.get('mode')}'")
                self.click_text(page, "#chartModeSeg button", "총자산", 250)
                # 겹침 전수 검사 (기간별 비교표가 펼쳐진 상태)
                self.overlap(page, label, f"v86_track_{key}", sel="#perfCard", tag="v86 추적카드 겹침")
                self.checks.append(f"[{label}] v86 index {key}/1달: 배지 {_v82_signed(inv)}원 {_v82_pct(pct)} · 라벨 '{d.get('pnlLabel')}' · 기준 '{basis[:44]}' · 비교표 1m/3m/all 추적행 + {since}~ · 차트 끝점 {int(round(float(end_v)))}원")
        except Exception as e:
            self.fail(f"[{label}] v86 index 추적 표시 검사 예외: {str(e)[:180]}")
        finally:
            try:
                self.click_text(page, "#acctTabs .pill-btn", "전체", 300)
                self.click_text(page, ".p-btn", "전체", 300)
                page.evaluate("()=>{const b=[...document.querySelectorAll('#chartModeSeg button')].find(x=>x.textContent.includes('총자산')); if(b) b.click(); const d=document.querySelector('#perfCard details.v50-perf-fold'); if(d) d.open=false;}")
                page.wait_for_timeout(200)
            except Exception:
                pass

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
        if ic["n"] < min_today_points():
            self.fail(f"[{label}] v77 오늘 자산추이 점 부족: n={ic['n']} < {min_today_points()} label={ic['label'][:40]}")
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
            if live_at and (dmin is None or dlag > 5):
                self.fail(f"[{label}] index 키움 실시간 시각이 kiwoom_live.json 보다 5분 이상 뒤처짐: 화면 {il['rawAt']} vs 파일 {live_at}")
            if live_at and (dmin is None or dlag > 5) and live_at[11:16] not in il["syncV"]:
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
        # v81 — 전체 계좌 보유 카드 줄맞춤·칸맞춤·단위 표기 검사
        page.wait_for_timeout(350)
        self.align_check(page, f"{label}/index", "acct_all")
        # v84 — Ctrl+K · 매도신호 0 필터 · 모바일 고정 계좌바
        self.v84_index_extra(page, f"{label}/index", mobile)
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
        # v86 — 단기 추적 계좌(ISA·토스·미래에셋) 1달 탭: 추적 수익(+원·%)·시작일·비교표 각 줄·차트 끝점·별도 합계
        self.v86_index_track(page, f"{label}/index")

        # v79 — 차트 호버(십자선·호버 수치) 동작: NaN/undefined 없음
        page.evaluate("()=>{const e=document.getElementById('chartSvg'); if(e) e.scrollIntoView({block:'center'});}")
        page.wait_for_timeout(250)
        hb = page.evaluate("()=>{const e=document.getElementById('chartSvg'); if(!e) return null; const r=e.getBoundingClientRect(); return {x:r.left,y:r.top,w:r.width,h:r.height};}")
        if hb and hb["w"] > 20 and hb["h"] > 20:
            page.mouse.move(hb["x"] + hb["w"] * 0.55, hb["y"] + hb["h"] * 0.5)
            page.wait_for_timeout(250)
            hv = page.evaluate("()=>({d:(document.getElementById('hoverDate')||{}).textContent||'', v:(document.getElementById('hoverVal')||{}).innerText||'', bad:/NaN|undefined|Infinity/.test((document.getElementById('hoverVal')||{}).innerText||'')})")
            if hv["bad"] or "총자산" not in hv["v"]:
                self.fail(f"[{label}] v79 차트 호버 수치 이상: {hv}")
            self.checks.append(f"[{label}] v79 차트 호버: date='{hv['d'][:24]}' val={'ok' if '총자산' in hv['v'] and not hv['bad'] else 'BAD'}")
        else:
            self.fail(f"[{label}] v79 차트 호버: 차트 영역 없음 {hb}")
        # v79 — 새로고침(loadData) 버튼 클릭 → 다시 로드되고 NaN/오류 없음
        clicked_ref = page.evaluate("()=>{const b=[...document.querySelectorAll('header button')].find(x=>(x.getAttribute('onclick')||'')==='loadData()'); if(!b) return false; b.click(); return true;}")
        if not clicked_ref:
            self.fail(f"[{label}] v79 새로고침(loadData) 버튼 미발견")
        else:
            self.wait_fn(page, "()=>{const a=document.getElementById('asOf'); return a && a.textContent && !/불러오는 중/.test(a.textContent);}", 8000)
            page.wait_for_timeout(500)
            self.snap(page, f"{label}/index", "refresh_click", expect_no_loading=False)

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

        # v81 — dashboard 캐시바 단위 표기('6,527,372원') 검사
        self.align_check(page, f"{label}/dash", "boot")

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
            dj = fetch_newest_json(self.base, "data.json", timeout=25)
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
                # v83 — PC 동기화가 2분 주기(NoSpam)라 페이지 로드(10:25)와 이 대조(10:29) 사이 파일이 2번 넘어갈 수 있다 → 5분 허용
                if sm is None or (lag is not None and lag > 5) or (exp_ts[:5] not in ds["srcTs"]):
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
            if dt.get("hasNaN") or dt.get("n", 0) < min_today_points():
                self.fail(f"[{label}] dashboard v77 오늘 자산추이 이상: n={dt.get('n')} < {min_today_points()} hasNaN={dt.get('hasNaN')} bad={dt.get('badPts')[:1]}")
            if not str(f0.get("ts") or "").startswith(kst_now().strftime("%Y-%m-%d") + "T09:0"):
                self.fail(f"[{label}] dashboard 오늘 자산추이 시작 시각이 09:00대가 아님: {f0.get('ts')}")
            # v84 — 차트 정의 통일: 기본(총자산 모드)은 '실제 총자산' 곡선 — 첫 점 v = 실측 총자산과 1원 일치,
            #        순수수익(inv)은 기준일 0원 기준 누적값. (예전: v = 기준일 총자산 + inv 라 히어로와 어긍렀다)
            if dt.get("mode") != "asset":
                self.fail(f"[{label}] dashboard v84 기본 차트 모드가 asset 이 아님: {dt.get('mode')}")
            if exp and exp.get("has_today") and exp.get("first"):
                e0 = exp["first"]
                if f0.get("v") is None or abs(int(f0["v"]) - int(e0["total"])) > 1:
                    self.fail(f"[{label}] dashboard v84 오늘 09:00 곡선 시작값(총자산) 불일치: 화면 v={f0.get('v')}원 vs data-series 실측 {e0['total']}원")
                if f0.get("raw") is not None and abs(int(f0["raw"]) - int(e0["total"])) > 1:
                    self.fail(f"[{label}] dashboard 오늘 09:00 실측 총자산 불일치: 화면 raw={f0.get('raw')}원 vs data-series 실측 {e0['total']}원")
                if f0.get("inv") is not None and abs(int(f0["inv"]) - int(e0["inv_rebased"])) > 1:
                    self.fail(f"[{label}] dashboard 오늘 09:00 순수수익 불일치: 화면 {f0.get('inv')} vs 실측(rebase) {e0['inv_rebased']}")
            idx_t = self.today_first.get(label) or {}
            d0_actual = f0.get("raw") if f0.get("raw") is not None else f0.get("v")
            if idx_t.get("first_total") is not None and (d0_actual is None or abs(int(d0_actual) - int(idx_t["first_total"])) > 1):
                self.fail(f"[{label}] 오늘 09:00 시작값 상세({idx_t['first_total']}) ≠ 대시보드 실측({d0_actual})")
            if l0.get("v") is None or l0.get("raw") is None:
                self.fail(f"[{label}] dashboard v77 오늘 자산추이 끝값(v={l0.get('v')} raw={l0.get('raw')}) 누락")
            else:
                if abs(int(l0["raw"]) - int(dt["accTot"])) > 1:
                    self.fail(f"[{label}] dashboard v77 오늘 자산추이 끝값 raw={l0.get('raw')} ≠ 현재 총자산 accTot({dt['accTot']}) 1원 일치 아님")
                if abs(int(l0["v"]) - int(dt["accTot"])) > 1:
                    self.fail(f"[{label}] dashboard v84 오늘 자산추이 끝값 v={l0.get('v')} ≠ 현재 총자산 accTot({dt['accTot']})")
                if abs(int(l0["v"]) - int(l0["raw"])) > 1:
                    self.fail(f"[{label}] dashboard v84 오늘 곡선 v={l0.get('v')} ≠ 실측 raw={l0.get('raw')}")
            try:
                import datetime as _dt
                lts = str(l0.get("ts") or "")
                t_end = _dt.datetime.fromisoformat(lts[:19]).replace(tzinfo=_dt.timezone(_dt.timedelta(hours=9)))
                age = abs((kst_now() - t_end).total_seconds())
                if age > 180:
                    self.fail(f"[{label}] dashboard 오늘 자산추이 끝 시각이 현재와 {int(age)}s 차이(>180s): {lts}")
            except Exception:
                self.fail(f"[{label}] dashboard 오늘 자산추이 끝 시각 파싱 실패: {l0.get('ts')}")
            self.checks.append(f"[{label}] v77 dashboard 오늘 자산추이 시작 {f0.get('ts')} v={f0.get('v')}원 raw={f0.get('raw')}원 · n={dt['n']} · 끝 v={l0.get('v')} raw={l0.get('raw')}=accTot {dt['accTot']}원 · 상세 시작 {idx_t.get('first_total')}원")
        for rg in ("1w", "1m", "3m", "6m", "1y", "all", "today"):
            page.evaluate("(r)=>{const b=document.querySelector('[data-rng=\"'+r+'\"]'); if(b) b.click();}", rg); page.wait_for_timeout(250)
            rp = page.evaluate("()=>window.__assetProbe?window.__assetProbe():null")
            if not rp or rp.get("n", 0) < 2 or rp.get("hasNaN"):
                self.fail(f"[{label}] dashboard 기간 {rg} 자산추이 이상: n={(rp or {}).get('n')} hasNaN={(rp or {}).get('hasNaN')} bad={((rp or {}).get('badPts') or [])[:1]}")
        # v82 — 계좌북 기간 연동: 헤더 라벨·계좌별 순수 손익·기준일 없음 '—'·겹침/잘림 0(모바일은 전체 모드에서 검사)
        self.book_check(page, f"{label}/dash", toggle_view=mobile)
        # v84 — 42조합(6계좌 × 7기간) 자산추이 끝점 == 히어로 총자산 · 단일계좌 기간 성과 == 계좌북 행
        if vp["width"] >= 900:
            self.dash_parity42(page, f"{label}/dash")
        for md in ("asset", "inv"):
            page.evaluate("(m)=>{const b=document.querySelector('#chTabs button[data-mode=\"'+m+'\"]'); if(b) b.click();}", md); page.wait_for_timeout(200)
        page.evaluate("()=>{const b=document.querySelector('#chTabs button[data-mode=\"asset\"]'); if(b) b.click();}"); page.wait_for_timeout(200)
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

        # v79 — 검색(찾기): 종목명 일부 입력 → 필터 · 지우기 복원 · NaN/오류 없음
        before_n = page.evaluate("()=>document.querySelectorAll('#rows .row[data-code]').length")
        qq = page.evaluate("()=>{const s=document.querySelector('#rows .row[data-code] .nm span'); return s ? s.textContent.trim().slice(0,3) : '';}")
        if qq and before_n >= 1:
            clicked_f = page.evaluate("()=>{const b=document.getElementById('btnFind'); if(b && b.offsetParent) { b.click(); return true; } const m=document.querySelector('button[data-act=\"find\"]'); if(m) { m.click(); return true; } return false;}")
            if not clicked_f:
                self.fail(f"[{label}] v79 검색: 찾기 버튼 미발견")
            else:
                page.wait_for_timeout(350)
                page.evaluate("(q)=>{const i=document.getElementById('q'); if(i){ i.value=q; i.dispatchEvent(new Event('input',{bubbles:true})); }}", qq)
                page.wait_for_timeout(350)
                fr = page.evaluate("()=>({n:document.querySelectorAll('#rows .row[data-code]').length, q:(document.getElementById('q')||{}).value||'', names:[...document.querySelectorAll('#rows .row[data-code] .nm span')].map(x=>x.textContent.trim())})")
                if fr["n"] < 1 or (before_n > 1 and fr["n"] >= before_n) or (fr["n"] > 0 and not all(qq in nm for nm in fr["names"])):
                    self.fail(f"[{label}] v79 검색 필터 이상: q='{qq}' before={before_n} → {fr['n']} {fr['names'][:3]}")
                self.snap(page, f"{label}/dash", "search_filter", expect_no_loading=False)
                self.click_id(page, "btnQClear", 300)
                after_n = page.evaluate("()=>document.querySelectorAll('#rows .row[data-code]').length")
                if after_n != before_n:
                    self.fail(f"[{label}] v79 검색 지우기 후 행 수 복원 실패: {before_n} → {after_n}")
                page.keyboard.press("Escape"); page.wait_for_timeout(200)
                self.checks.append(f"[{label}] v79 검색: '{qq}' {before_n}→{fr['n']}종목 → 지우기 복원 {after_n}")
        else:
            self.fail(f"[{label}] v79 검색 테스트: 보유 행 없음")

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


    # ══════════════════════════════════════════════════════════════
    #  v79 — 겹침 스트레스 검사 (사용자 제보 *삼미금속 +1,600 (+18.80%) + 긴 이름/금액)
    # ══════════════════════════════════════════════════════════════
    def _stress_fixture(self):
        if getattr(self, "_stress_fx", None):
            return self._stress_fx
        try:
            data = fetch_newest_json(self.base, "data.json")
        except Exception:
            return None
        if not isinstance(data, dict) or not isinstance(data.get("latest"), dict):
            return None
        d = json.loads(json.dumps(data))
        L = d.setdefault("latest", {})
        kw = L.setdefault("kiwoom", {})
        # 사용자 제보 상태(*삼미금속 10,110원 +1,600 (+18.80%)) + 오른쪽 평가손익 글자가 길어지는 종목
        # — 계좌 합계(total_est_krw)는 실데이터 그대로 둬 오늘 손익·비중이 비현실적으로 커지지 않게 한다.
        kw["stocks"] = [
            {"name": "*삼미금속", "qty": 926, "avg": 10475, "cur": 10110, "evlt": 9361860, "pl": -359742, "rt": -3.71},
            {"name": "넥스아이", "qty": 26000, "avg": 5445, "cur": 5320, "evlt": 138320000, "pl": -3250000, "rt": -2.30},
        ]
        toss = L.setdefault("toss", {})
        tst = toss.setdefault("stocks", [])
        # 종목 정렬은 평가금 내림차순 — 모바일에서도 첫 줄에 보이도록 가장 큰 종목의 이름을 길게 바꾼다.
        long_name = "TIGER 미국배당다우존스타겟데일리커버드콜 장기배당성장형"
        if tst:
            big = max(tst, key=lambda r: float((r or {}).get("evlt") or 0))
            big["name"] = long_name
        else:
            tst.append({"name": long_name, "code": "0008S0", "qty": 4, "avg": 9359, "cur": 9280,
                        "evlt": 37120, "pl": -316, "rt": -0.84})
        stale = {"updated_at": "2020-01-01 00:00", "kiwoom": {"stocks": []}, "kiwoom_isa": {"stocks": []}}
        codes = ["012210", "493410"]
        for k in ("toss",):
            for st in (L.get(k) or {}).get("stocks", []) or []:
                c = str(st.get("code") or "")
                if c and len(c) == 6 and c not in codes:
                    codes.append(c)
        us_codes = [str(st.get("code")).upper() for st in ((L.get("mirae") or {}).get("stocks") or []) if st.get("code")]
        base_worker = {"ok": True, "quotes": {}, "indices": {}, "fx": None, "us": {}, "us_session": None, "charts": {}}
        try:
            q = "?codes=%s&indices=1%s" % (",".join(codes), ("&us=" + ",".join(us_codes)) if us_codes else "")
            j = json.loads(fetch("https://kr-stock-quote.money-quotes.workers.dev/", q, timeout=15))
            if j.get("ok") is True:
                for k in ("quotes", "indices", "fx", "us", "us_session", "charts"):
                    if j.get(k) is not None:
                        base_worker[k] = j.get(k)
        except Exception:
            pass
        quotes = base_worker.get("quotes") or {}
        quotes["012210"] = {"price": 10110, "diff": 1600, "pct": 18.80, "open": 9500, "high": 11000, "low": 9000,
                            "volume": 1234567, "name": "삼미금속", "marketStatus": "OPEN", "tradedAt": "2026-12-21T16:30:00+09:00"}
        quotes["493410"] = {"price": 5320, "diff": -12345, "pct": -12.34, "open": 9500, "high": 11000, "low": 9000,
                            "volume": 1234567, "name": "넥스아이", "marketStatus": "OPEN", "tradedAt": "2026-12-21T16:30:00+09:00"}
        base_worker["quotes"] = quotes
        if not base_worker.get("fx"):
            fx = (base_worker.get("indices") or {}).get("USDKRW") or {"price": 1332.56, "diff": 5.2, "pct": 0.39, "high": 1400, "low": 1300}
            base_worker["fx"] = fx
            base_worker.setdefault("indices", {})["USDKRW"] = fx
        self._stress_fx = (json.dumps(d, ensure_ascii=False), json.dumps(stale), json.dumps(base_worker, ensure_ascii=False))
        return self._stress_fx

    def run_overlap_stress(self, browser, label, vp, theme):
        fx = self._stress_fixture()
        if not fx:
            self.checks.append(f"[{label}] v79 겹침 스트레스 건너뜀(data.json 없음)")
            return
        payload_s, stale_s, worker_s = fx
        mobile = vp["width"] < 600
        ctx = browser.new_context(viewport=vp, is_mobile=mobile, has_touch=mobile, color_scheme=theme)
        ctx.add_init_script("try{localStorage.setItem('money-theme',%s)}catch(e){}" % json.dumps(theme))
        empty_series = json.dumps({"updated_at": "2020-01-01 00:00", "snapshots": [], "trades": [],
                                   "kw_cash_series": [], "kw_live_series": [], "kw_isa_live_series": []})
        empty_ok = json.dumps({"ok": True, "quotes": {}, "indices": {}, "charts": {}, "us": {}})

        def handler(route):
            u = route.request.url
            try:
                if "kr-stock-quote.money-quotes.workers.dev" in u:
                    if any(k in u for k in ("charts=", "candles=", "chart=", "supply=", "leaders=", "heatmap=",
                                            "news=", "search=", "orderbook=")):
                        route.fulfill(status=200, body=empty_ok, content_type="application/json"); return
                    route.fulfill(status=200, body=worker_s, content_type="application/json"); return
                if "okx.com" in u or "yahoo" in u or "deribit" in u:
                    route.abort("failed"); return
                if u.startswith(self.base):
                    p = u.split("?", 1)[0]
                    if p.endswith("/data.json"): route.fulfill(status=200, body=payload_s, content_type="application/json"); return
                    if p.endswith("/kiwoom_live.json"): route.fulfill(status=200, body=stale_s, content_type="application/json"); return
                    if p.endswith("/data-series.json"): route.fulfill(status=200, body=empty_series, content_type="application/json"); return
                    if p.endswith("/data-archive.json"): route.fulfill(status=200, body="{}", content_type="application/json"); return
                    route.continue_(); return
                if u.startswith("https://raw.githubusercontent.com/"):
                    fn = u.split("/Money/main/")[-1].split("?")[0]
                    if fn == "data.json": route.fulfill(status=200, body=payload_s, content_type="application/json"); return
                    if fn == "kiwoom_live.json": route.fulfill(status=200, body=stale_s, content_type="application/json"); return
                    if fn == "data-series.json": route.fulfill(status=200, body=empty_series, content_type="application/json"); return
                    if fn == "data-archive.json": route.fulfill(status=200, body="{}", content_type="application/json"); return
                    route.continue_(); return
                route.abort("failed")
            except Exception:
                try: route.abort("failed")
                except Exception: pass

        ctx.route("**/*", handler)
        # index
        page = ctx.new_page()
        errs = []
        page.on("pageerror", lambda e: errs.append(str(e)[:200]))
        try:
            page.goto(self.base, wait_until="load", timeout=45000)
            self.wait_fn(page, "()=>!!document.querySelector('#kiwoomCard .h-day') && /18\\.80%/.test(document.body.innerText||'') && document.getElementById('totalVal') && document.getElementById('totalVal').dataset.v!==undefined", 18000)
            page.wait_for_timeout(700)
            page.evaluate("()=>{const e=document.getElementById('kiwoomCard'); if(e) e.scrollIntoView({block:'center'});}")
            page.wait_for_timeout(400)
            r = self.overlap(page, f"{label}/stress", "index", "#portfolioView .holding-row.is-stock", tag="겹침 스트레스(index)")
            has_day = page.evaluate("()=>{const c=document.getElementById('kiwoomCard'); return !!(c && /\\+1,600 \\(\\+18\\.80%\\)/.test((c.innerText||'').replace(/\\s+/g,' ')));}")
            if not has_day:
                self.fail(f"[{label}] v79 겹침 스트레스: 키움 일반 카드에 '+1,600 (+18.80%)' 등락 칩 미표시")
            has_long = page.evaluate("()=>/장기배당성장형/.test(document.body.innerText||'')")
            if not has_long:
                self.fail(f"[{label}] v79 겹침 스트레스: 긴 종목명 행 미표시")
            if errs:
                self.fail(f"[{label}] v79 겹침 스트레스 index pageerror: {errs[:2]}")
            self.shot(page, f"v79_overlap_fixed_{label}_index")
            if r is not None:
                self.checks.append(f"[{label}] v79 겹침 스트레스 index: '+1,600 (+18.80%)' 칩·긴 종목명 표시 · overlaps={len(r.get('bad') or [])} · colBad={len(r.get('colBad') or [])}")
        except Exception as e:
            self.fail(f"[{label}] v79 겹침 스트레스 index 예외: {str(e)[:160]}")
        page.close()
        # dashboard
        page = ctx.new_page()
        errs2 = []
        page.on("pageerror", lambda e: errs2.append(str(e)[:200]))
        try:
            page.goto(self.base + "dashboard.html", wait_until="load", timeout=45000)
            self.wait_fn(page, "()=>document.querySelectorAll('#rows .row[data-code]').length>0", 18000)
            page.wait_for_timeout(600)
            if mobile:
                page.evaluate("()=>{const b=document.querySelector('#segTabs button[data-seg=\"hold\"]'); if(b) b.click();}")
                page.wait_for_timeout(600)
            self.overlap(page, f"{label}/stress", "dashboard", "#rows .row[data-code], #rows .row.more, .hm-card, .blk, #gpList .rp, #gpList .rps", tag="겹침 스트레스(dashboard)")
            clicked = page.evaluate("()=>{const r=document.querySelector('#rows .row[data-code=\"012210\"]') || document.querySelector('#rows .row[data-code]'); if(!r) return false; r.click(); return true;}")
            page.wait_for_timeout(800)
            if clicked:
                self.overlap(page, f"{label}/stress", "dashboard-insp", "#insp .insp-rows .r, #insp .insp-big, #insp .insp-note, #insp .insp-h", tag="겹침 스트레스(인스펙터)")
                page.evaluate("()=>{const b=document.getElementById('inspX'); if(b) b.click();}")
                page.wait_for_timeout(250)
            else:
                self.fail(f"[{label}] v79 겹침 스트레스 dashboard: 보유 행이 없어 인스펙터 검사 불가")
            if errs2:
                self.fail(f"[{label}] v79 겹침 스트레스 dashboard pageerror: {errs2[:2]}")
            self.shot(page, f"v79_overlap_fixed_{label}_dashboard")
        except Exception as e:
            self.fail(f"[{label}] v79 겹침 스트레스 dashboard 예외: {str(e)[:160]}")
        page.close()
        ctx.close()

    # ══════════════════════════════════════════════════════════════
    #  v79 — 엣지케이스 모킹 회귀 검증 (page.route 로 실데이터 변형 주입)
    #   partial kiwoom_live · 낡은 live 유령 보유 · 계좌/히스토리 누락 · 전액 0원
    #   · worker 502 · data-series 502 · 깨진 localStorage · 장전/주말 시계
    # ══════════════════════════════════════════════════════════════
    def _edge_live(self):
        if getattr(self, "_edge_live_fx", None):
            return self._edge_live_fx
        data = fetch_newest_json(self.base, "data.json")
        try:
            kl = json.loads(fetch("https://raw.githubusercontent.com/",
                                  "herzwolke7-lgtm/Money/main/kiwoom_live.json?t=%d" % int(time.time() * 1000), timeout=20))
        except Exception:
            try: kl = json.loads(fetch(self.base, "kiwoom_live.json?t=%d" % int(time.time() * 1000)))
            except Exception: kl = None
        self._edge_live_fx = (data, kl)
        return self._edge_live_fx

    def run_edge_mocks(self, browser):
        """v79 — 엣지케이스 10종을 PC 컨텍스트에서 모킹 검증. 실패 1건도 VERDICT FAIL."""
        try:
            data, kl = self._edge_live()
        except Exception as e:
            self.fail(f"[edge] 기준 데이터 조회 실패: {str(e)[:140]}")
            return
        import copy as _copy
        def add_min(s, m):
            import datetime as _dt
            try:
                t = _dt.datetime.strptime(str(s)[:16], "%Y-%m-%d %H:%M") + _dt.timedelta(minutes=m)
                return t.strftime("%Y-%m-%d %H:%M")
            except Exception:
                return str(s)
        stale = {"updated_at": "2020-01-01 00:00", "kiwoom": {"stocks": []}, "kiwoom_isa": {"stocks": []}}
        empty_series = json.dumps({"updated_at": "2020-01-01 00:00", "snapshots": [], "trades": [], "kw_cash_series": [], "kw_live_series": [], "kw_isa_live_series": []})
        empty_ok = json.dumps({"ok": True, "quotes": {}, "indices": {}, "charts": {}, "us": {}})
        bad_re = re.compile(r"(NaN|undefined|Infinity|\[object Object\]|Invalid Date)")

        def run_case(name, d, k, worker="empty", series="empty", worker_status=0, clock=None, seed=None, expect_parity=True, expect=None):
            ctx = browser.new_context(viewport={"width": 1440, "height": 900}, timezone_id="Asia/Seoul", locale="ko-KR")
            ctx.add_init_script("try{localStorage.setItem('money-theme','dark')}catch(e){}")
            if clock:
                ctx.add_init_script("""(function(){const FIXED=new Date(%s).getTime();const RD=Date;class FD extends RD{constructor(...a){if(a.length===0)super(FIXED);else super(...a);}static now(){return FIXED;}}window.Date=FD;})();""" % json.dumps(clock))
            if seed:
                ctx.add_init_script("(function(){const s=%s;for(const k in s){try{localStorage.setItem(k,s[k]);}catch(e){}}})(window);" % json.dumps(seed))
            def handler(route):
                u = route.request.url
                try:
                    if "kr-stock-quote.money-quotes.workers.dev" in u:
                        if worker == "502":
                            route.fulfill(status=502, body="bad gateway", content_type="text/plain")
                        elif worker == "timeout":
                            route.abort("timedout")
                        else:
                            route.fulfill(status=200, body=empty_ok, content_type="application/json")
                        return
                    if "okx.com" in u or "yahoo" in u or "deribit" in u:
                        route.abort("failed"); return
                    if u.startswith(self.base):
                        p = u.split("?", 1)[0]
                        if p.endswith("/data.json"):
                            route.fulfill(status=200, body=json.dumps(d), content_type="application/json"); return
                        if p.endswith("/kiwoom_live.json"):
                            route.fulfill(status=200, body=json.dumps(k if k is not None else stale), content_type="application/json"); return
                        if p.endswith("/data-series.json"):
                            if series == "502": route.fulfill(status=502, body="bad gateway", content_type="text/plain")
                            else: route.fulfill(status=200, body=empty_series, content_type="application/json")
                            return
                        if p.endswith("/data-archive.json"):
                            route.fulfill(status=200, body="{}", content_type="application/json"); return
                        route.continue_(); return
                    if u.startswith("https://raw.githubusercontent.com/"):
                        fn = u.split("/Money/main/")[-1].split("?")[0]
                        if fn == "data.json": route.fulfill(status=200, body=json.dumps(d), content_type="application/json"); return
                        if fn == "kiwoom_live.json": route.fulfill(status=200, body=json.dumps(k if k is not None else stale), content_type="application/json"); return
                        if fn == "data-series.json":
                            if series == "502": route.fulfill(status=502, body="bad gateway", content_type="text/plain")
                            else: route.fulfill(status=200, body=empty_series, content_type="application/json")
                            return
                        if fn == "data-archive.json": route.fulfill(status=200, body="{}", content_type="application/json"); return
                        route.continue_(); return
                    route.abort("failed")
                except Exception:
                    try: route.abort("failed")
                    except Exception: pass
            ctx.route("**/*", handler)
            res = {}
            for pgname in ("index", "dash"):
                pg = ctx.new_page()
                errs, cons = [], []
                pg.on("pageerror", lambda e: errs.append(str(e)[:180]))
                def _con(m):
                    if m.type == "error" and "Failed to load resource" not in m.text and "WebSocket" not in m.text:
                        cons.append(m.text[:180])
                pg.on("console", _con)
                url = self.base if pgname == "index" else self.base + "dashboard.html"
                pg.goto(url, wait_until="load", timeout=45000)
                if pgname == "index":
                    ok = self.wait_fn(pg, "()=>!!window.MoneyCore&&!!document.getElementById('totalVal')&&document.getElementById('totalVal').dataset.v!==undefined&&document.getElementById('asOf')&&!/불러오는 중/.test(document.getElementById('asOf').textContent||'')", 12000)
                    pg.wait_for_timeout(350)
                    r = pg.evaluate("""()=>({tot:Number(document.getElementById('totalVal').dataset.v||0),
                        bad:(document.body.innerText.match(/NaN|undefined|Infinity|\\[object Object\\]|Invalid Date/g)||[]).slice(0,3),
                        basis:((document.getElementById('periodBasis')||{}).textContent||'').trim().slice(0,50),
                        warns:(window.__jsWarn||[]).slice(0,4),
                        note:((document.getElementById('chartNote')||{}).textContent||'').trim().slice(0,60),
                        kwTotal:(typeof payload!=='undefined'&&payload&&payload.latest&&payload.latest.kiwoom)?Number(payload.latest.kiwoom.total_est_krw||0):null,
                        isaStocks:(typeof payload!=='undefined'&&payload&&payload.latest&&payload.latest.kiwoom_isa&&Array.isArray(payload.latest.kiwoom_isa.stocks))?payload.latest.kiwoom_isa.stocks.length:-1})""")
                else:
                    ok = self.wait_fn(pg, "()=>{const p=window.__feeProbe&&window.__feeProbe();const t=document.getElementById('tot');return !!p && t && /원/.test(t.textContent||'');}", 12000)
                    pg.wait_for_timeout(350)
                    r = pg.evaluate("""()=>{const p=window.__feeProbe?window.__feeProbe():null;return {tot:p?p.tot:null,accts:p?p.accts:null,
                        bad:(document.body.innerText.match(/NaN|undefined|Infinity|\\[object Object\\]|Invalid Date/g)||[]).slice(0,3),
                        warns:(window.__jsWarn||[]).slice(0,4),diag:(window.__diag&&window.__diag.errors||[]).slice(0,4)};}""")
                r.update({"errs": errs, "cons": cons, "ok": ok})
                if errs: self.fail(f"[edge:{name}] {pgname} pageerror: {errs[:2]}")
                if cons: self.fail(f"[edge:{name}] {pgname} console.error: {cons[:2]}")
                if r.get("bad"): self.fail(f"[edge:{name}] {pgname} NaN/undefined: {r.get('bad')}")
                if r.get("warns"): self.fail(f"[edge:{name}] {pgname} MC.warn: {r.get('warns')[:3]}")
                if not ok: self.fail(f"[edge:{name}] {pgname} 로딩 미완료")
                res[pgname] = r
                pg.close()
            ctx.close()
            idx, dash = res["index"]["tot"], res["dash"]["tot"]
            if expect_parity and idx is not None and dash is not None and abs(idx - dash) > 1:
                self.fail(f"[edge:{name}] 상세({idx}) ≠ 대시보드({dash}) 1원 초과")
            if expect:
                expect(res, idx, dash)
            self.checks.append(f"[edge:{name}] index tot={idx} · dash tot={dash} · parity={'ok' if (not expect_parity or (idx is not None and dash is not None and abs(idx-dash)<=1)) else 'FAIL'}")
            return res

        # 1) partial kiwoom_live: 빈 stocks + 부분실패 플래그 → 두 화면 모두 data.json 보유 유지
        kpart = _copy.deepcopy(kl) if kl else _copy.deepcopy(stale)
        if kl:
            kpart["updated_at"] = add_min(data.get("updated_at"), 3)
            kpart["kiwoom"]["stocks"] = []
            kpart["kiwoom_live_partial_at"] = kpart["updated_at"]
        def _chk_partial(res, idx, dash):
            kwt = res["index"].get("kwTotal")
            exp = float((data.get("latest") or {}).get("kiwoom", {}).get("total_est_krw") or 0)
            if kwt is None or abs(kwt - exp) > 0.5:
                self.fail(f"[edge:partial_kl] 부분실패인데 키움 일반이 live 빈 잔고로 덮임: 화면 {kwt} vs data {exp}")
        run_case("partial_kl", data, kpart, expect=_chk_partial)

        # 2) 낡은 kiwoom_live 가 data.json 의 0주 ISA 보유를 되살리지 않는다 (유령 보유 금지)
        dz = _copy.deepcopy(data)
        dz["latest"]["kiwoom_isa"] = {"total_est_krw": 0, "tot_pur_krw": 0, "tot_evlt_krw": 0, "tot_pl_krw": 0, "tot_prft_rt": 0, "cash_krw": 0, "d2_deposit_krw": 0, "stocks": []}
        if dz.get("history"):
            dz["history"][-1].update({"kiwoom_isa_krw": 0, "kw_isa_inv_krw": 0})
        kold = _copy.deepcopy(kl) if kl else _copy.deepcopy(stale)
        if kl:
            kold["updated_at"] = add_min(data.get("updated_at"), -30)
            # kold 에는 ISA 보유가 남아 있음(낡은 파일)
        def _chk_stale(res, idx, dash):
            ac = (res["dash"].get("accts") or {}).get("isa") or {}
            if abs(float(ac.get("total") or 0)) > 0.5:
                self.fail(f"[edge:stale_kl] 낡은 live 로 ISA 유령 보유 부활: dashboard isa total={ac.get('total')}")
        run_case("stale_kl_zero_isa", dz, kold, expect=_chk_stale)

        # 3) latest.okx 누락
        dno = _copy.deepcopy(data); dno["latest"].pop("okx", None)
        run_case("missing_okx", dno, stale)
        # 4) latest.kiwoom 누락
        dnk = _copy.deepcopy(data); dnk["latest"].pop("kiwoom", None)
        run_case("missing_kiwoom", dnk, stale)
        # 5) history·period_summary 누락
        dnh = _copy.deepcopy(data); dnh.pop("history", None); dnh.pop("period_summary", None)
        def _chk_nohist(res, idx, dash):
            b = res["index"].get("basis") or ""
            if "불러오는 중" in b or not b:
                self.fail(f"[edge:missing_history] 기준 문구 미갱신: '{b}'")
        run_case("missing_history", dnh, stale, expect=_chk_nohist)
        # 6) 전액 0원 (모든 계좌 0)
        dz0 = _copy.deepcopy(data)
        dz0["history"] = []; dz0["period_summary"] = {}; dz0["transfers"] = []; dz0["dividends"] = []
        dz0["trades"] = []; dz0["symbol_summaries"] = []
        dz0["latest"] = {"kiwoom": {"total_est_krw": 0, "stocks": [], "d2_deposit_krw": 0, "cash_krw": 0},
                         "kiwoom_isa": {"total_est_krw": 0, "stocks": []}, "toss": {"total_est_krw": 0, "stocks": []},
                         "mirae": {"total_est_krw": 0, "stocks": []}, "okx": {"total_krw": 0, "total_usd": 0, "holdings": [], "positions": []}}
        def _chk_zero(res, idx, dash):
            if abs(float(idx or 0)) > 0.5 or abs(float(dash or 0)) > 0.5:
                self.fail(f"[edge:zero_all] 전액 0원인데 총자산 0 아님: index {idx} / dash {dash}")
        run_case("zero_all", dz0, stale, expect=_chk_zero)
        # 7) worker 502 (시세 폴백)
        run_case("worker_502", data, stale, worker="502")
        # 8) data-series 502
        run_case("series_502", data, stale, series="502")
        # 9) 깨진 localStorage
        seed = {"money.noteStars.v1": "123", "money.noti.hit.v1": "123", "money.noti.sent.v1": "[[[",
                "money.divPlanMonthly.v1": "abc", "money.lot.mode": "???", "money-theme": "neon",
                "money.pv.v1": "x", "money.lot.sim.v1": "bad", "money.hf.v1": "123", "money.cols.v1": "123",
                "money.ntlog.v1": "123", "money.memo.v1": "123", "money.calert.v1": "123",
                "gpf.hist.v1": "123", "money.leaders.v1": "123", "money.alerts.v1": "123", "money.alerts.v1.seen": "123",
                "money.oi.v1": "123", "money_lottery_tickets_v1": "123", "money.spot.v1": "123",
                "money.view": "badview", "money.seg": "badseg"}
        run_case("corrupt_ls", data, stale, seed=seed)
        # 10) 장전 시계 (오늘 08:30) — 오늘 차트·appendLivePoint 가 미래 시각 점을 만들지 않고 오류 없음
        today = kst_now().strftime("%Y-%m-%d")
        run_case("clock_premarket", data, stale, clock=today + "T08:30:00+09:00")
        # 11) 주말 시계 (지난 토요일 12:00) — 휴장 상태에서 차트·시세 틱이 오류 없이 돈다
        import datetime as _dt2
        _now = kst_now()
        _sat = (_now - _dt2.timedelta(days=(_now.weekday() - 5) % 7 + (0 if _now.weekday() == 5 else 7 if _now.weekday() < 5 else 0))).strftime("%Y-%m-%d")
        if _now.weekday() == 5: _sat = _now.strftime("%Y-%m-%d")
        elif _now.weekday() == 6: _sat = (_now - _dt2.timedelta(days=1)).strftime("%Y-%m-%d")
        elif _now.weekday() < 5: _sat = (_now - _dt2.timedelta(days=_now.weekday() + 2)).strftime("%Y-%m-%d")
        run_case("clock_weekend", data, stale, clock=_sat + "T12:00:00+09:00")

        # 12) ISA 부분 실패(빈 stocks + 현금 불변) — 두 화면 모두 data.json ISA 보유 유지
        kisa = _copy.deepcopy(kl) if kl else _copy.deepcopy(stale)
        if kl:
            kisa["updated_at"] = add_min(data.get("updated_at"), 3)
            kisa["kiwoom_isa"]["stocks"] = []
            di = (data.get("latest") or {}).get("kiwoom_isa") or {}
            for ck in ("cash_krw", "d2_deposit_krw"):
                if ck in di: kisa["kiwoom_isa"][ck] = di.get(ck)
        def _chk_partial_isa(res, idx, dash):
            exp_n = len(((data.get("latest") or {}).get("kiwoom_isa") or {}).get("stocks") or [])
            got_n = res["index"].get("isaStocks")
            if exp_n > 0 and got_n != exp_n:
                self.fail(f"[edge:partial_kl_isa] ISA 부분실패인데 빈 live 로 덮임: 화면 {got_n}종목 vs data {exp_n}종목")
        run_case("partial_kl_isa", data, kisa, expect=_chk_partial_isa)

        # 13) 미수(예수금 음수) + OKX 0원 — NaN 없이 두 화면 일치
        dcr = _copy.deepcopy(data)
        dcr["latest"]["kiwoom"]["d2_deposit_krw"] = -350000
        dcr["latest"]["kiwoom"]["cash_krw"] = -350000
        dcr["latest"]["okx"] = {"total_krw": 0, "total_usd": 0, "holdings": [], "positions": [], "trading_usd": 0, "funding_usd": 0, "earn_usd": 0, "pnl_usd": 0, "pnl_pct": 0}
        run_case("credit_negative_okx0", dcr, stale)

        # 14) worker 타임아웃 — data.json 값으로 폴백
        run_case("worker_timeout", data, stale, worker="timeout")

        # 15) 입출금 0건 · 같은 날짜 복수/내부 이체 중복 — 마커 계산 오류 없음
        dtr = _copy.deepcopy(data)
        dtr["transfers"] = []
        run_case("transfers_zero", dtr, stale)
        dtr2 = _copy.deepcopy(data)
        base_t = (data.get("transfers") or [{}])[0]
        dup = []
        for i, (src, kind, qty, nm) in enumerate([("키움", "출금", 200000, "키움 일반 출금 → 토스 연금저축 입금"),
                                                  ("토스연금", "입금", 200000, "키움 일반계좌 출금 → 토스 연금저축 입금"),
                                                  ("키움", "출금", 300000, "키움 일반 출금 → 미래에셋 이체"),
                                                  ("미래에셋", "입금", 300000, "키움 일반 출금 → 미래에셋 이체")]):
            r = dict(base_t); r.update({"id": f"edge_dup_{i}", "source": src, "kind": kind, "qty": qty, "krw": qty, "name": nm, "date": "2026-12-18", "time": "10:00:00", "baseline": False})
            dup.append(r)
        dtr2["transfers"] = dup
        run_case("transfers_dup_internal", dtr2, stale)

        # 16) 알림 로직 — 최초 기준(prime) · 같은/역전 updated_at 무시 · 새 체결 1건당 1회 · 중복 방지
        try:
            ctx = browser.new_context(viewport={"width": 1440, "height": 900}, timezone_id="Asia/Seoul", locale="ko-KR")
            ctx.route("**/*", lambda route: (route.fulfill(status=200, body=empty_ok, content_type="application/json") if "workers.dev" in route.request.url else (route.abort("failed") if "okx.com" in route.request.url else (route.fulfill(status=200, body=json.dumps(stale), content_type="application/json") if (route.request.url.split("?", 1)[0].endswith("/kiwoom_live.json") or (route.request.url.startswith("https://raw.githubusercontent.com/") and "kiwoom_live.json" in route.request.url)) else route.continue_()))))
            pg = ctx.new_page()
            pg.goto(self.base + "dashboard.html", wait_until="load", timeout=45000)
            self.wait_fn(pg, "()=>!!(window.__ntProcess&&window.__ntProbe)", 10000)
            pg.wait_for_timeout(300)
            nt = pg.evaluate("""() => {
              const day = (()=>{const d=new Date(); const z=n=>String(n).padStart(2,'0'); return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate());})();
              const mk = (at, trades) => ({updated_at: day+' '+at, kiwoom:{stocks:[{name:'나노신소재',qty:10,cur:100,avg:90}]}, trades});
              const T = (id, side) => ({id, date: day, time:'10:00', symbol:'나노신소재', side, qty:1});
              const before = (window.__diag.nt && window.__diag.nt.fire) || 0;
              window.__ntProcess(mk('10:00',[T('t1','매수')]));
              const afterPrime = (window.__diag.nt && window.__diag.nt.fire) || 0;
              window.__ntProcess(mk('10:00',[T('t1','매수')]));
              window.__ntProcess(mk('09:00',[T('t2','매도')]));
              const afterOld = (window.__diag.nt && window.__diag.nt.fire) || 0;
              window.__ntProcess(mk('10:05',[T('t1','매수'),T('t2','매도')]));
              const afterNew = (window.__diag.nt && window.__diag.nt.fire) || 0;
              window.__ntProcess(mk('10:05',[T('t1','매수'),T('t2','매도')]));
              window.__ntProcess(mk('10:06',[T('t3','매수')]));
              const afterT3 = (window.__diag.nt && window.__diag.nt.fire) || 0;
              return {before, afterPrime, afterOld, afterNew, afterT3, probe: window.__ntProbe()};
            }""")
            ok = (nt["afterPrime"] == nt["before"] and nt["afterOld"] == nt["before"]
                  and nt["afterNew"] == nt["before"] + 1 and nt["afterT3"] == nt["before"] + 2
                  and set(["t1", "t2", "t3"]).issubset(set(nt["probe"].get("sent") or [])))
            if not ok:
                self.fail(f"[edge:notification_dedupe] 알림 기준/중복/역전 판정 이상: {nt}")
            self.checks.append(f"[edge:notification_dedupe] prime/old/new/dup fires={nt['before']}→{nt['afterPrime']}/{nt['afterOld']}→{nt['afterNew']}→{nt['afterT3']} sent={len(nt['probe'].get('sent') or [])}")
            pg.close(); ctx.close()
        except Exception as e:
            self.fail(f"[edge:notification_dedupe] 예외: {str(e)[:160]}")


    # ══════════════════════════════════════════════════════════════
    #  v85 — '오늘 순수 투자수익' 이틀치 합산(stale data.json) 영구 가드
    #   data.json 이 어제 기록에서 멈춘 채 '오늘' 요약 기준일이 이틀 전으로 남은 상황을 모킹해
    #   두 화면 모두 이틀치 합산 숫자를 '오늘'로 보여 주지 않고 '기준 지연'으로 막는지 검증한다.
    # ══════════════════════════════════════════════════════════════
    def run_v85_stale_checks(self, browser):
        try:
            data = fetch_newest_json(self.base, "data.json")
        except Exception as e:
            self.fail(f"[v85] stale 모킹 data.json 조회 실패: {str(e)[:120]}")
            return
        hist = (data or {}).get("history") or []
        ps = (data or {}).get("period_summary") or {}
        if len(hist) < 3 or not ps.get("today"):
            self.checks.append("[v85] stale 모킹 건너뜀(history/summary 부족)")
            return
        empty_ok = json.dumps({"ok": True, "quotes": {}, "indices": {}, "charts": {}, "us": {}})
        stale_live = json.dumps({"updated_at": "2020-01-01 00:00", "kiwoom": {"stocks": []}, "kiwoom_isa": {"stocks": []}})
        empty_series = json.dumps({"updated_at": "2020-01-01 00:00", "snapshots": [], "trades": [], "kw_cash_series": [], "kw_live_series": [], "kw_isa_live_series": []})
        d = json.loads(json.dumps(data))
        today = kst_now().strftime("%Y-%m-%d")
        keep = list(d["history"])
        if str(keep[-1].get("date")) == today:
            keep = keep[:-1]      # data.json 이 '오늘 스냅샷 없이 어제에서 멈춘' 상태
        if len(keep) < 3:
            self.checks.append("[v85] stale 모킹 건너뜀(이전 기록 2일 미만)")
            return
        lastrow, prev2 = keep[-1], keep[-2]
        d["history"] = keep
        td = d["period_summary"]["today"]
        td["from_date"] = prev2.get("date")
        td["from_value_ts"] = prev2.get("value_ts") or prev2.get("ts")
        td["from_ts"] = prev2.get("ts")
        vt = str(prev2.get("value_ts") or prev2.get("ts") or "")
        td["from_label"] = vt[5:10].replace("-", "/") + " " + vt[11:16]
        td["to_ts"] = lastrow.get("ts") or lastrow.get("value_ts")
        flds = {"all": "total_krw", "kiwoom": "kiwoom_krw", "kiwoom_isa": "kiwoom_isa_krw", "toss": "toss_krw", "mirae": "mirae_krw", "okx": "okx_krw"}
        for k, f in flds.items():
            row = td.get(k) or {}
            cur = int(row.get("cur_total_krw") or 0)
            row["from_total_krw"] = int(prev2.get(f) or 0)
            row["asset_change_krw"] = cur - row["from_total_krw"]
            row["inv_return_krw"] = row["asset_change_krw"] - int(row.get("net_flow_krw") or 0)
        d["updated_at"] = str(lastrow.get("ts") or "")[:16].replace("T", " ")
        two_day = int((td.get("all") or {}).get("inv_return_krw") or 0)
        needle = f"{abs(two_day):,}"
        payload_s = json.dumps(d, ensure_ascii=False)

        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, timezone_id="Asia/Seoul", locale="ko-KR")
        ctx.add_init_script("try{localStorage.setItem('money-theme','dark')}catch(e){}")
        def handler(route):
            u = route.request.url
            try:
                if "kr-stock-quote.money-quotes.workers.dev" in u:
                    route.fulfill(status=200, body=empty_ok, content_type="application/json"); return
                if "okx.com" in u or "yahoo" in u or "deribit" in u:
                    route.abort("failed"); return
                if u.startswith(self.base):
                    p = u.split("?", 1)[0]
                    if p.endswith("/data.json"): route.fulfill(status=200, body=payload_s, content_type="application/json"); return
                    if p.endswith("/kiwoom_live.json"): route.fulfill(status=200, body=stale_live, content_type="application/json"); return
                    if p.endswith("/data-series.json"): route.fulfill(status=200, body=empty_series, content_type="application/json"); return
                    if p.endswith("/data-archive.json"): route.fulfill(status=200, body="{}", content_type="application/json"); return
                    route.continue_(); return
                if u.startswith("https://raw.githubusercontent.com/"):
                    fn = u.split("/Money/main/")[-1].split("?")[0]
                    if fn == "data.json": route.fulfill(status=200, body=payload_s, content_type="application/json"); return
                    if fn == "kiwoom_live.json": route.fulfill(status=200, body=stale_live, content_type="application/json"); return
                    if fn == "data-series.json": route.fulfill(status=200, body=empty_series, content_type="application/json"); return
                    if fn == "data-archive.json": route.fulfill(status=200, body="{}", content_type="application/json"); return
                    route.continue_(); return
                route.abort("failed")
            except Exception:
                try: route.abort("failed")
                except Exception: pass
        ctx.route("**/*", handler)
        res = {}
        for pgname in ("index", "dash"):
            pg = ctx.new_page(); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)[:180]))
            try:
                url = self.base if pgname == "index" else self.base + "dashboard.html"
                pg.goto(url, wait_until="load", timeout=45000)
                if pgname == "index":
                    ok = self.wait_fn(pg, "()=>!!window.MoneyCore&&!!document.getElementById('totalVal')&&document.getElementById('totalVal').dataset.v!==undefined&&document.getElementById('periodBasis')&&!/불러오는 중/.test(document.getElementById('periodBasis').textContent||'')", 12000)
                    pg.wait_for_timeout(400)
                    r = pg.evaluate("""()=>{const t=id=>(document.getElementById(id)||{}).innerText||''; const body=document.body.innerText||''; return {
                        pnl:t('periodPnl'), label:t('periodPnlLabel'), basis:t('periodBasis'), note:t('chartNote'),
                        hasNum:/\\d/.test(t('periodPnl')), body:body.slice(0, 200000)};}""")
                else:
                    ok = self.wait_fn(pg, "()=>{const p=window.__feeProbe&&window.__feeProbe(); const t=document.getElementById('tot'); return !!p && t && /원/.test(t.textContent||'');}", 12000)
                    pg.wait_for_timeout(400)
                    r = pg.evaluate("""()=>{const t=id=>(document.getElementById(id)||{}).innerText||''; const bp=window.__bookProbe?window.__bookProbe():null; return {
                        dl:t('totDl'), src:t('totSrc'), badge:t('dataBadge'), pfInv:t('pfInv'), pfBasis:t('pfBasis'), todayNote:t('todayNote'),
                        bookWhy:(bp&&bp.rows||[]).map(x=>x.why), body:(document.body.innerText||'').slice(0,200000)};}""")
                if not ok:
                    self.fail(f"[v85:stale] {pgname} 로딩 미완료")
                if errs:
                    self.fail(f"[v85:stale] {pgname} pageerror: {errs[:2]}")
                if needle and needle in (r.get("body") or ""):
                    self.fail(f"[v85:stale] {pgname} 화면에 이틀치 합산 금액({needle}원)이 보인다 — 오늘 순수 투자수익으로 표시됨")
                if pgname == "index":
                    if r.get("hasNum"):
                        self.fail(f"[v85:stale] index 오늘 손익 배지에 숫자가 남음: {r.get('pnl')!r}")
                    if "지연" not in (r.get("label") or "") and "지연" not in (r.get("basis") or ""):
                        self.fail(f"[v85:stale] index 기준 지연 표기 없음: label={r.get('label')!r} basis={r.get('basis')!r}")
                    self.checks.append(f"[v85:stale] index 오늘 손익 '{r.get('label')}' · {r.get('basis')[:40]} · 이틀치 합산 {needle} 미표시")
                else:
                    if "지연" not in (r.get("dl") or "") or (r.get("pfInv") or "").strip() not in ("—", "-"):
                        self.fail(f"[v85:stale] dashboard 오늘 손익 지연 가드 미작동: dl={r.get('dl')!r} pfInv={r.get('pfInv')!r}")
                    if "지연" not in (r.get("src") or "") or "지연" not in (r.get("badge") or ""):
                        self.fail(f"[v85:stale] dashboard 기준 시각/배지에 지연 표기 없음: src={r.get('src')!r} badge={r.get('badge')!r}")
                    if any(w not in ("stale",) for w in (r.get("bookWhy") or ["?"])):
                        self.fail(f"[v85:stale] dashboard 계좌북 '오늘' 이 지연 처리되지 않음: {r.get('bookWhy')}")
                    self.checks.append(f"[v85:stale] dashboard '{r.get('dl')[:34]}' · {r.get('src')[:28]} · {r.get('badge')} · 오늘 계좌북 지연 · 이틀치 합산 {needle} 미표시")
                res[pgname] = r
            except Exception as e:
                self.fail(f"[v85:stale] {pgname} 예외: {str(e)[:160]}")
            pg.close()
        ctx.close()

    # ══════════════════════════════════════════════════════════════
    #  v87 — 날짜 불일치(어제에서 멈춘 data.json + 오늘 최신 kiwoom_live) 모킹 검증
    # ══════════════════════════════════════════════════════════════
    def run_v87_date_mismatch_checks(self, browser):
        """v87 — data.json 기록 날짜가 kiwoom_live 날짜와 달라도(12-25 *삼미금속이 남았던 사고)
        보유·평가손익·예수금·신용/담보·총자산은 최신 kiwoom_live 로 덮고, '오늘 손익' 은
        이틀치 합산이 아니라 '기준 지연 —' 으로 막는지 두 화면 실화면으로 검증한다."""
        try:
            data = fetch_newest_json(self.base, "data.json")
            live = fetch_newest_json(self.base, "kiwoom_live.json")
        except Exception as e:
            self.fail(f"[v87] data.json/kiwoom_live 조회 실패: {str(e)[:120]}")
            return
        hist = (data or {}).get("history") or []
        lkw = (live or {}).get("kiwoom") or {}
        lst = [s for s in (lkw.get("stocks") or []) if float(s.get("qty") or 0) > 0 and s.get("name")]
        if len(hist) < 4 or not lst:
            self.checks.append("[v87] 날짜 불일치 모킹 건너뜀(history 4일 미만 또는 실보유 없음)")
            return
        live_name = str(lst[0].get("name") or "")
        live_code = str(lst[0].get("code") or "").lstrip("A")
        live_total = int(float(lkw.get("total_est_krw") or 0))
        live_day = str(live.get("updated_at") or "")[:10]
        # data.json 을 '어제에서 멈춘' 상태로 되돌린다: kiwoom_live 와 같은 날 기록을 잘라 마지막 기록을 전날로.
        keep = [r for r in hist if str(r.get("date") or "") < live_day]
        if len(keep) < 3:
            keep = hist[:-1]
        d = json.loads(json.dumps(data))
        last = keep[-1]
        d["history"] = keep
        d["updated_at"] = str(last.get("ts") or "")[:16].replace("T", " ")
        old_kw = (d.get("latest") or {}).get("kiwoom") or {}
        old_names = [str(s.get("name")) for s in (old_kw.get("stocks") or []) if s.get("name")]
        old_names = [n for n in old_names if n != live_name]
        if not old_names:
            # data.json 이 이미 오늘 종목이면 모킹용 '어제 보유'(사라진 종목)를 심는다 — 실제 12-25 사고 모양 그대로.
            old_kw["stocks"] = [{"name": "*모킹어제보유", "code": "999999", "qty": 10, "avg": 1000,
                                 "cur": 1000, "evlt": 10000, "pl": 0, "rt": 0}]
            old_kw["total_est_krw"] = 10000
            old_names = ["*모킹어제보유"]
        d.setdefault("latest", {})["kiwoom"] = old_kw
        # 오늘 손익 이틀치 합산 금지 — 낡은 기준의 today 손익을 센티널로 두고 화면에 나오는지 본다.
        sentinel = 9876543
        td = ((d.get("period_summary") or {}).get("today") or {})
        for k2, row in td.items():
            if isinstance(row, dict) and "inv_return_krw" in row:
                row["inv_return_krw"] = -sentinel
                row["asset_change_krw"] = -sentinel
                row["inv_pct"] = -99.99
        payload_s = json.dumps(d, ensure_ascii=False)
        live_s = json.dumps(live, ensure_ascii=False)
        empty_series = json.dumps({"updated_at": "2020-01-01 00:00", "snapshots": [], "trades": [],
                                   "kw_cash_series": [], "kw_live_series": [], "kw_isa_live_series": []})
        empty_ok = json.dumps({"ok": True, "quotes": {}, "indices": {}, "charts": {}, "us": {}})

        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, timezone_id="Asia/Seoul", locale="ko-KR")
        ctx.add_init_script("try{localStorage.setItem('money-theme','dark')}catch(e){}")
        def handler(route):
            u = route.request.url
            try:
                if "kr-stock-quote.money-quotes.workers.dev" in u:
                    route.fulfill(status=200, body=empty_ok, content_type="application/json"); return
                if "okx.com" in u or "yahoo" in u or "deribit" in u:
                    route.abort("failed"); return
                if u.startswith(self.base):
                    p = u.split("?", 1)[0]
                    if p.endswith("/data.json"): route.fulfill(status=200, body=payload_s, content_type="application/json"); return
                    if p.endswith("/kiwoom_live.json"): route.fulfill(status=200, body=live_s, content_type="application/json"); return
                    if p.endswith("/data-series.json"): route.fulfill(status=200, body=empty_series, content_type="application/json"); return
                    if p.endswith("/data-archive.json"): route.fulfill(status=200, body="{}", content_type="application/json"); return
                    route.continue_(); return
                if u.startswith("https://raw.githubusercontent.com/"):
                    fn = u.split("/Money/main/")[-1].split("?")[0]
                    if fn == "data.json": route.fulfill(status=200, body=payload_s, content_type="application/json"); return
                    if fn == "kiwoom_live.json": route.fulfill(status=200, body=live_s, content_type="application/json"); return
                    if fn == "data-series.json": route.fulfill(status=200, body=empty_series, content_type="application/json"); return
                    if fn == "data-archive.json": route.fulfill(status=200, body="{}", content_type="application/json"); return
                    route.continue_(); return
                route.abort("failed")
            except Exception:
                try: route.abort("failed")
                except Exception: pass
        ctx.route("**/*", handler)
        try:
            # ── index ──
            pg = ctx.new_page(); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)[:180]))
            pg.goto(self.base, wait_until="load", timeout=45000)
            ok = self.wait_fn(pg, "()=>!!window.MoneyCore&&!!document.getElementById('totalVal')&&document.getElementById('totalVal').dataset.v!==undefined&&document.getElementById('periodBasis')&&!/불러오는 중/.test(document.getElementById('periodBasis').textContent||'')", 12000)
            pg.wait_for_timeout(500)
            r = pg.evaluate("""()=>{const t=id=>(document.getElementById(id)||{}).innerText||''; const tx=s=>[...document.querySelectorAll(s)].map(e=>e.innerText.replace(/\\s+/g,' ')); return {
                pnl:t('periodPnl'), label:t('periodPnlLabel'), basis:t('periodBasis'), kpi:(document.getElementById('kpiGrid')||{}).innerText||'',
                rows:tx('#kwRows .holding-row'), val:document.getElementById('totalVal').dataset.v, body:(document.body.innerText||'').slice(0,200000)};}""")
            live_txt = f"{live_total:,}"
            if not ok:
                self.fail("[v87] index 로딩 미완료")
            if errs:
                self.fail(f"[v87] index pageerror: {errs[:2]}")
            if not any(live_name in x for x in (r.get("rows") or [])):
                self.fail(f"[v87] index 키움 보유행에 최신 kiwoom_live 종목({live_name}) 없음: {(r.get('rows') or [])[:2]}")
            for onm in old_names:
                if any(onm in x for x in (r.get("rows") or [])) or onm in (r.get("kpi") or "") or onm in (r.get("body") or ""):
                    self.fail(f"[v87] index 화면에 어제 종목({onm})이 남음 — 최신 kiwoom_live 보유를 덮지 못함")
            if live_txt not in (r.get("kpi") or ""):
                self.fail(f"[v87] index 계좌 카드에 최신 키움 총자산({live_txt}원) 없음")
            if any(ch.isdigit() for ch in (r.get("pnl") or "")):
                self.fail(f"[v87] index 오늘 손익 배지에 숫자가 남음: {r.get('pnl')!r}")
            if "지연" not in (r.get("label") or "") and "지연" not in (r.get("basis") or ""):
                self.fail(f"[v87] index 기준 지연 표기 없음: label={r.get('label')!r} basis={r.get('basis')!r}")
            if f"{sentinel:,}" in (r.get("body") or ""):
                self.fail(f"[v87] index 화면에 이틀치 합산 센티널({sentinel:,}원)이 보임")
            self.checks.append(f"[v87] index 날짜 불일치: {live_name} 표시 · 어제 종목 {old_names[:1]} 0건 · 키움 {live_txt}원 · '{r.get('label') or r.get('basis')[:24]}' · 이틀치 합산 미표시")
            self.shot(pg, "v87_mismatch_index")
            pg.close()

            # ── dashboard ──
            pg = ctx.new_page(); errs2 = []
            pg.on("pageerror", lambda e: errs2.append(str(e)[:180]))
            pg.goto(self.base + "dashboard.html", wait_until="load", timeout=45000)
            ok2 = self.wait_fn(pg, "()=>{const p=window.__feeProbe&&window.__feeProbe(); const t=document.getElementById('tot'); return !!p && t && /원/.test(t.textContent||'');}", 12000)
            pg.wait_for_timeout(500)
            d2 = pg.evaluate("""()=>{const t=id=>(document.getElementById(id)||{}).innerText||''; return {
                tot:t('tot'), dl:t('totDl'), src:t('totSrc'), badge:t('dataBadge'), pfInv:t('pfInv'), pfBasis:t('pfBasis'),
                rows:[...document.querySelectorAll('#rows .row')].map(e=>e.innerText.replace(/\\s+/g,' ')),
                totProbe:(window.__feeProbe?window.__feeProbe().tot:null), body:(document.body.innerText||'').slice(0,200000)};}""")
            if not ok2:
                self.fail("[v87] dashboard 로딩 미완료")
            if errs2:
                self.fail(f"[v87] dashboard pageerror: {errs2[:2]}")
            if not any(live_name in x or (live_code and live_code in x) for x in (d2.get("rows") or [])):
                self.fail(f"[v87] dashboard 보유행에 최신 kiwoom_live 종목({live_name}) 없음")
            for onm in old_names:
                if any(onm in x for x in (d2.get("rows") or [])) or onm in (d2.get("body") or ""):
                    self.fail(f"[v87] dashboard 화면에 어제 종목({onm})이 남음")
            if "지연" not in (d2.get("dl") or ""):
                self.fail(f"[v87] dashboard 오늘 손익 지연 가드 미작동: dl={d2.get('dl')!r}")
            if (d2.get("pfInv") or "").strip() not in ("—", "-"):
                self.fail(f"[v87] dashboard 오늘 기간 성과가 지연 처리되지 않음: pfInv={d2.get('pfInv')!r}")
            if "지연" not in (d2.get("src") or "") or "지연" not in (d2.get("badge") or ""):
                self.fail(f"[v87] dashboard 기준 시각/배지에 지연 표기 없음: src={d2.get('src')!r} badge={d2.get('badge')!r}")
            if f"{sentinel:,}" in (d2.get("body") or ""):
                self.fail(f"[v87] dashboard 화면에 이틀치 합산 센티널({sentinel:,}원)이 보임")
            self.checks.append(f"[v87] dashboard 날짜 불일치: {live_name} 표시 · 어제 종목 {old_names[:1]} 0건 · {d2.get('dl')[:28]} · 오늘 성과 '—' · 총 {int(d2.get('totProbe') or 0):,}원")
            self.shot(pg, "v87_mismatch_dashboard")
            pg.close()
        except Exception as e:
            self.fail(f"[v87] 예외: {str(e)[:160]}")
        ctx.close()

    # ══════════════════════════════════════════════════════════════
    #  v80 — *삼미금속 종목코드 매핑·신용매매 UI (모킹 2케이스: 추정 / 실제 credit)
    # ══════════════════════════════════════════════════════════════
    def run_credit_checks(self, browser):
        try:
            data = fetch_newest_json(self.base, "data.json")
        except Exception as e:
            self.fail(f"[credit] data.json 조회 실패: {str(e)[:120]}")
            return
        stale = json.dumps({"updated_at": "2020-01-01 00:00", "kiwoom": {"stocks": []}, "kiwoom_isa": {"stocks": []}})
        empty_series = json.dumps({"updated_at": "2020-01-01 00:00", "snapshots": [], "trades": [],
                                   "kw_cash_series": [], "kw_live_series": [], "kw_isa_live_series": []})
        quote = {"ok": True, "ts": int(time.time() * 1000),
                 "quotes": {"012210": {"price": 10700, "diff": 200, "pct": 1.9, "open": 10500, "high": 10800,
                                       "low": 10300, "volume": 1234567, "name": "삼미금속", "marketStatus": "OPEN",
                                       "tradedAt": "2026-12-22T10:50:00+09:00"}},
                 "indices": {"USDKRW": {"price": 1332.56, "diff": 5.2, "pct": 0.39, "high": 1400, "low": 1300}},
                 "fx": {"price": 1332.56, "diff": 5.2, "pct": 0.39}, "us": {}, "us_session": None, "charts": {}}
        quote_s = json.dumps(quote, ensure_ascii=False)
        empty_ok = json.dumps({"ok": True, "quotes": {}, "indices": {}, "charts": {}, "us": {}})

        def build_payload(explicit=False):
            d = json.loads(json.dumps(data))
            L = d.setdefault("latest", {})
            kw = L.setdefault("kiwoom", {})
            st = {"name": "*삼미금속", "qty": 927, "avg": 10474, "cur": 10700, "evlt": 9918900, "pl": 186063, "rt": 1.92}
            kw.update({"total_est_krw": 6488880, "tot_pur_krw": 9710070, "tot_evlt_krw": 9918900, "tot_pl_krw": 186063,
                       "tot_prft_rt": 1.92, "deposit_krw": 5777979, "d2_deposit_krw": 1455583, "ord_alow_krw": 0,
                       "cash_krw": 5777979})
            kw.pop("credit_summary", None)
            if explicit:
                st["code"] = "012210"
                st["credit"] = {"crd_tp": "03", "crd_tp_nm": "자기융자", "crd_loan_dt": "20261218",
                                "loan_amt": "00000005000000"}
                kw["credit_summary"] = {"tot_crd_loan_amt": "00000009000000", "tot_loan_amt": "00000009000000",
                                        "crd_grnt_rt": "45.00", "crd_int_npay": "00000000012340"}
            kw["stocks"] = [st]
            return d

        for tag, explicit in (("estimated", False), ("explicit", True)):
            payload_s = json.dumps(build_payload(explicit), ensure_ascii=False)
            ctx = browser.new_context(viewport={"width": 1440, "height": 900}, timezone_id="Asia/Seoul", locale="ko-KR")

            def handler(route):
                u = route.request.url
                try:
                    if "kr-stock-quote.money-quotes.workers.dev" in u:
                        if any(k in u for k in ("charts=", "candles=", "chart=", "supply=", "leaders=", "heatmap=",
                                                "news=", "search=", "orderbook=", "info=")):
                            route.fulfill(status=200, body=empty_ok, content_type="application/json")
                            return
                        route.fulfill(status=200, body=quote_s, content_type="application/json")
                        return
                    if "okx.com" in u or "yahoo" in u or "deribit" in u:
                        route.abort("failed")
                        return
                    if u.startswith(self.base):
                        p = u.split("?", 1)[0]
                        if p.endswith("/data.json"):
                            route.fulfill(status=200, body=payload_s, content_type="application/json"); return
                        if p.endswith("/kiwoom_live.json"):
                            route.fulfill(status=200, body=stale, content_type="application/json"); return
                        if p.endswith("/data-series.json"):
                            route.fulfill(status=200, body=empty_series, content_type="application/json"); return
                        if p.endswith("/data-archive.json"):
                            route.fulfill(status=200, body="{}", content_type="application/json"); return
                        route.continue_()
                        return
                    if u.startswith("https://raw.githubusercontent.com/"):
                        fn = u.split("/Money/main/")[-1].split("?")[0]
                        if fn == "data.json":
                            route.fulfill(status=200, body=payload_s, content_type="application/json"); return
                        if fn == "kiwoom_live.json":
                            route.fulfill(status=200, body=stale, content_type="application/json"); return
                        if fn == "data-series.json":
                            route.fulfill(status=200, body=empty_series, content_type="application/json"); return
                        if fn == "data-archive.json":
                            route.fulfill(status=200, body="{}", content_type="application/json"); return
                        route.continue_()
                        return
                    route.abort("failed")
                except Exception:
                    try: route.abort("failed")
                    except Exception: pass

            ctx.route("**/*", handler)
            try:
                # ── index ──
                pg = ctx.new_page(); errs = []
                pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
                pg.goto(self.base, wait_until="load", timeout=45000)
                self.wait_fn(pg, "()=>!!(document.querySelector('#kiwoomCard .holding-row') && document.querySelector('#kiwoomCard .h-day'))", 18000)
                pg.wait_for_timeout(500)
                rowtxt = pg.evaluate("()=>{const e=document.querySelector('#kiwoomCard .holding-row'); return e?e.innerText.replace(/\\s+/g,' '):'';}")
                if "삼미금속" not in rowtxt:
                    self.fail(f"[credit:{tag}] index 삼미금속 행 없음: {rowtxt[:80]}")
                if explicit and ("신용" not in rowtxt or "신용 추정" in rowtxt):
                    self.fail(f"[credit:{tag}] index 신용 뱃지 이상: {rowtxt[:120]}")
                if not explicit and "신용 추정" not in rowtxt:
                    self.fail(f"[credit:{tag}] index 신용 추정 뱃지 없음: {rowtxt[:120]}")
                has_day = pg.evaluate("()=>!!document.querySelector('#kiwoomCard .holding-row .h-day')")
                if not has_day:
                    self.fail(f"[credit:{tag}] index 삼미금속 시세 등락 칩 없음(코드 012210 매핑 실패)")
                pg.evaluate("()=>{const e=document.querySelector('#kiwoomCard .holding-row'); if(e) e.click();}")
                pg.wait_for_timeout(1600)
                sheet = pg.evaluate("()=>{const s=document.getElementById('stockSheet'); return s?s.innerText.replace(/\\s+/g,' '):'';}")
                code_in_sheet = ("012210" in sheet)
                if not code_in_sheet:
                    self.fail(f"[credit:{tag}] index 시트에 종목코드 012210 없음: {sheet[:100]}")
                if explicit:
                    for needle in ["자기융자", "2026.12.18", "5,000,000원", "신용융자", "9,000,000원", "내 돈 vs 신용", "45.00%"]:
                        if needle not in sheet:
                            self.fail(f"[credit:{tag}] index 시트 '{needle}' 누락: {sheet[:160]}")
                    if "만기일" in sheet:
                        self.fail(f"[credit:{tag}] index 시트에 응답에 없는 만기일을 생성함")
                else:
                    for needle in ["신용/미수 차감(추정)", "4,885,603원", "내 돈 vs 신용", "대출일·만기는 확인되지 않았습니다"]:
                        if needle not in sheet:
                            self.fail(f"[credit:{tag}] index 시트 '{needle}' 누락: {sheet[:160]}")
                    if "대출일 20" in sheet or "만기일 20" in sheet:
                        self.fail(f"[credit:{tag}] index 시트에 없는 대출일/만기를 생성함")
                if errs:
                    self.fail(f"[credit:{tag}] index pageerror: {errs[:2]}")
                self.shot(pg, f"v80_credit_{tag}_index")
                pg.close()

                # ── dashboard ──
                pg = ctx.new_page(); errs2 = []
                pg.on("pageerror", lambda e: errs2.append(str(e)[:200]))
                pg.goto(self.base + "dashboard.html", wait_until="load", timeout=45000)
                self.wait_fn(pg, "()=>document.querySelectorAll('#rows .row[data-code]').length>0", 18000)
                pg.wait_for_timeout(800)
                dr = pg.evaluate("()=>{const e=document.querySelector('#rows .row[data-code=\"012210\"]'); return e?e.innerText.replace(/\\s+/g,' '):'';}")
                if not dr:
                    self.fail(f"[credit:{tag}] dashboard 012210 행 없음(코드 매핑 실패)")
                elif explicit and "신용" not in dr:
                    self.fail(f"[credit:{tag}] dashboard 신용 뱃지 없음: {dr[:120]}")
                elif (not explicit) and "신용 추정" not in dr:
                    self.fail(f"[credit:{tag}] dashboard 신용 추정 뱃지 없음: {dr[:120]}")
                bkc = pg.evaluate("()=>{const e=document.getElementById('bkCred'); return e && !e.hidden ? e.innerText.replace(/\\s+/g,' ') : '';}")
                if explicit:
                    if "신용융자 9,000,000원" not in bkc:
                        self.fail(f"[credit:{tag}] dashboard bkCred 실제 신용융자 누락: {bkc[:120]}")
                else:
                    if "신용/미수 차감(추정) 약 4,885,603원" not in bkc:
                        self.fail(f"[credit:{tag}] dashboard bkCred 추정 금액 불일치: {bkc[:120]}")
                pg.evaluate("()=>{const e=document.querySelector('#rows .row[data-code=\"012210\"]'); if(e) e.click();}")
                pg.wait_for_timeout(700)
                insp = pg.evaluate("()=>{const e=document.getElementById('insp'); return e?e.innerText.replace(/\\s+/g,' '):'';}")
                if explicit:
                    for needle in ["자기융자 (03)", "대출일", "2026.12.18", "종목 융자금", "신용융자 (실제)", "9,000,000원", "내 돈 vs 신용"]:
                        if needle not in insp:
                            self.fail(f"[credit:{tag}] dashboard 인스펙터 '{needle}' 누락: {insp[:160]}")
                    if "만기일" in insp:
                        self.fail(f"[credit:{tag}] dashboard 인스펙터에 없는 만기일 생성")
                else:
                    for needle in ["신용/미수 차감(추정)", "약 4,885,603원", "내 돈 vs 신용"]:
                        if needle not in insp:
                            self.fail(f"[credit:{tag}] dashboard 인스펙터 '{needle}' 누락: {insp[:160]}")
                    if "대출일 20" in insp or "만기일 20" in insp:
                        self.fail(f"[credit:{tag}] dashboard 인스펙터에 없는 대출일/만기 생성")
                if errs2:
                    self.fail(f"[credit:{tag}] dashboard pageerror: {errs2[:2]}")
                self.shot(pg, f"v80_credit_{tag}_dashboard")
                self.checks.append(f"[credit:{tag}] index/dashboard: 012210 매핑·{'실제 credit' if explicit else '신용/미수 차감(추정)'} 표시 OK")
                pg.close()
            except Exception as e:
                self.fail(f"[credit:{tag}] 예외: {str(e)[:160]}")
            ctx.close()


    # ══════════════════════════════════════════════════════════════
    #  v83 — raw 직독(1순위) · raw 실패 시 Pages 폴백 · raw 타임아웃 폴백 모의 검증
    # ══════════════════════════════════════════════════════════════
    def run_raw_checks(self, browser):
        """v83 — MC.fetchJSON 이 raw.githubusercontent.com 을 먼저 읽고(최신 데이터 반영),
        raw 가 429/오류일 때 같은 사이트 ./ 로 폴백하며, raw 가 멈추면 짧은 타임아웃 뒤 폴백하는지 검증."""
        try:
            data = fetch_newest_json(self.base, "data.json")
        except Exception as e:
            self.fail(f"[raw83] data.json 조회 실패: {str(e)[:120]}")
            return
        stale = json.dumps({"updated_at": "2020-01-01 00:00", "kiwoom": {"stocks": []}, "kiwoom_isa": {"stocks": []}})
        empty_series = json.dumps({"updated_at": "2020-01-01 00:00", "snapshots": [], "trades": [],
                                   "kw_cash_series": [], "kw_live_series": [], "kw_isa_live_series": []})
        empty_ok = json.dumps({"ok": True, "quotes": {}, "indices": {}, "charts": {}, "us": {}})

        def payload_bump(bump, at):
            # okx.total_krw 는 qtApply(종목 평가금 재계산)가 건드리지 않는 값 — +bump 가 총자산에 그대로 반영된다.
            # updated_at 마커(2099/2098/2097)로 화면이 어느 응답(raw vs Pages)을 썼는지 확정한다.
            d = json.loads(json.dumps(data))
            L = d.setdefault("latest", {})
            okx = L.setdefault("okx", {})
            okx["total_krw"] = float(okx.get("total_krw") or 0) + bump
            d["updated_at"] = at
            total = 0.0
            for k in ("kiwoom", "kiwoom_isa", "toss", "mirae"):
                total += float((L.get(k) or {}).get("total_est_krw") or 0)
            total += float(okx["total_krw"])
            return json.dumps(d, ensure_ascii=False), round(total)

        def run(tag, raw_payload, page_payload, raw_mode):
            ctx = browser.new_context(viewport={"width": 1440, "height": 900}, color_scheme="dark",
                                      timezone_id="Asia/Seoul", locale="ko-KR")
            ctx.add_init_script("try{localStorage.setItem('money-theme','dark')}catch(e){}")
            raw_hits, page_hits = [], []

            def handler(route):
                u = route.request.url
                try:
                    if "kr-stock-quote.money-quotes.workers.dev" in u:
                        route.fulfill(status=200, body=empty_ok, content_type="application/json"); return
                    if "okx.com" in u or "yahoo" in u or "deribit" in u:
                        route.abort("failed"); return
                    if u.startswith(self.base):
                        p = u.split("?", 1)[0]
                        page_hits.append(p.split("/Money/")[-1])
                        if p.endswith("/data.json"):
                            route.fulfill(status=200, body=page_payload, content_type="application/json"); return
                        if p.endswith("/kiwoom_live.json"):
                            route.fulfill(status=200, body=stale, content_type="application/json"); return
                        if p.endswith("/data-series.json"):
                            route.fulfill(status=200, body=empty_series, content_type="application/json"); return
                        if p.endswith("/data-archive.json"):
                            route.fulfill(status=200, body="{}", content_type="application/json"); return
                        route.continue_(); return
                    if u.startswith("https://raw.githubusercontent.com/"):
                        fn = u.split("/Money/main/")[-1].split("?")[0]
                        raw_hits.append(fn)
                        if raw_mode != "ok":
                            route.fulfill(status=429, body="rate limited", content_type="text/plain"); return
                        if fn == "data.json":
                            route.fulfill(status=200, body=raw_payload, content_type="application/json"); return
                        if fn == "kiwoom_live.json":
                            route.fulfill(status=200, body=stale, content_type="application/json"); return
                        if fn == "data-series.json":
                            route.fulfill(status=200, body=empty_series, content_type="application/json"); return
                        if fn == "data-archive.json":
                            route.fulfill(status=200, body="{}", content_type="application/json"); return
                        route.continue_(); return
                    route.abort("failed")
                except Exception:
                    try: route.abort("failed")
                    except Exception: pass

            ctx.route("**/*", handler)
            pg = ctx.new_page()
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)[:180]))
            out = {"errs": errs}
            try:
                pg.goto(self.base, wait_until="load", timeout=45000)
                ok = self.wait_fn(pg, "()=>!!(window.MoneyCore&&window.MoneyCore.RAW_STATS)&&!!document.getElementById('totalVal')&&document.getElementById('totalVal').dataset.v!==undefined&&document.getElementById('asOf')&&!/불러오는 중/.test(document.getElementById('asOf').textContent||'')", 15000)
                pg.wait_for_timeout(400)
                out.update(pg.evaluate("""()=>({hero: Number((document.getElementById('totalVal')||{dataset:{}}).dataset.v||NaN),
                    payAt: (typeof payload!=='undefined'&&payload)?String(payload.updated_at||''):'',
                    stats: (window.MoneyCore.RAW_STATS||{raw:-1,fallback:-1,miss:-1}),
                    bad: (document.body.innerText.match(/NaN|undefined|Infinity|\\[object Object\\]/g)||[]).slice(0,3)})"""))
                out["ok"] = ok
            except Exception as e:
                out["exc"] = str(e)[:160]
            pg.close(); ctx.close()
            out["raw_hits"] = raw_hits; out["page_hits"] = page_hits
            return out

        # A) raw 성공 — raw 가 Pages 보다 새 데이터(+1,000,000원, updated_at 2099)를 주면 화면은 raw 값을 보여야 한다
        raw_a, exp_raw = payload_bump(1000000, "2099-01-01 00:00")
        page_a, exp_page = payload_bump(500000, "2098-01-01 00:00")
        a = run("raw_priority", raw_a, page_a, "ok")
        if a.get("exc") or a.get("errs") or not a.get("ok"):
            self.fail(f"[raw83:raw_priority] 로딩/오류: exc={a.get('exc')} errs={a.get('errs')[:2]} ok={a.get('ok')}")
        else:
            st = a.get("stats") or {}
            # qtApply 가 계좌 합계를 종목평가+현금−매도비용으로 재계산하며 원 파일과 수백원 차이가 난다 → ±1,000원 허용
            # (bump 1,000,000 vs Pages 500,000 차이는 그대로 구분된다)
            if a.get("hero") is None or abs(int(a["hero"]) - exp_raw) > 1000:
                self.fail(f"[raw83:raw_priority] raw 최신 데이터 미반영: 화면 총자산 {a.get('hero')}원 vs raw 기대 {exp_raw}원 (Pages 기대 {exp_page}원)")
            if str(a.get("payAt") or "") != "2099-01-01 00:00":
                self.fail(f"[raw83:raw_priority] data.json 원본이 raw 응답(2099)이 아님: payAt='{a.get('payAt')}'")
            if st.get("raw", 0) <= 0:
                self.fail(f"[raw83:raw_priority] MC.RAW_STATS.raw=0 — raw 를 읽지 않음: {st}")
            if "data.json" not in a.get("raw_hits", []):
                self.fail(f"[raw83:raw_priority] raw data.json 요청 없음: {a.get('raw_hits')[:6]}")
            if a.get("bad"):
                self.fail(f"[raw83:raw_priority] NaN/undefined: {a.get('bad')}")
            self.checks.append(f"[raw83:raw_priority] raw 성공: 총자산 {a.get('hero')}원=raw 기대 {exp_raw}원(≠Pages {exp_page}원) · RAW_STATS={st} · raw_hits={len(a.get('raw_hits', []))}")
        self.shot_a = a

        # B) raw 429 실패 — 같은 사이트(./) Pages 값(+2,000,000원, updated_at 2097)으로 폴백해 화면이 떠야 한다
        page_b, exp_page_b = payload_bump(2000000, "2097-01-01 00:00")
        b = run("raw_fail_pages", raw_a, page_b, "rate_limit")
        if b.get("exc") or b.get("errs") or not b.get("ok"):
            self.fail(f"[raw83:raw_fail_pages] 로딩/오류: exc={b.get('exc')} errs={b.get('errs')[:2]} ok={b.get('ok')}")
        else:
            st = b.get("stats") or {}
            if b.get("hero") is None or abs(int(b["hero"]) - exp_page_b) > 1000:
                self.fail(f"[raw83:raw_fail_pages] raw 실패 시 Pages 폴백 실패: 화면 총자산 {b.get('hero')}원 vs Pages 기대 {exp_page_b}원")
            if str(b.get("payAt") or "") != "2097-01-01 00:00":
                self.fail(f"[raw83:raw_fail_pages] data.json 원본이 Pages 폴백 응답(2097)이 아님: payAt='{b.get('payAt')}'")
            if st.get("fallback", 0) <= 0:
                self.fail(f"[raw83:raw_fail_pages] MC.RAW_STATS.fallback=0 — 폴백이 일어나지 않음: {st}")
            if not any(h.endswith("/data.json") or h == "data.json" for h in b.get("page_hits", [])):
                self.fail(f"[raw83:raw_fail_pages] Pages data.json 폴백 요청 없음: {b.get('page_hits')[:8]}")
            if b.get("bad"):
                self.fail(f"[raw83:raw_fail_pages] NaN/undefined: {b.get('bad')}")
            self.checks.append(f"[raw83:raw_fail_pages] raw 429 → Pages 폴백: 총자산 {b.get('hero')}원=Pages 기대 {exp_page_b}원 · RAW_STATS={st} · raw_hits={len(b.get('raw_hits', []))}")
        self.shot_b = b

        # C) raw 무응답(멈춤) — 짧은 타임아웃 뒤 Pages 로 폴백해야 한다(브라우저 안에서 타임아웃 500ms 로 단축 검증)
        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, color_scheme="dark",
                                  timezone_id="Asia/Seoul", locale="ko-KR")
        pg = ctx.new_page()
        try:
            pg.goto(self.base, wait_until="load", timeout=45000)
            self.wait_fn(pg, "()=>!!(window.MoneyCore&&window.MoneyCore.fetchJSON)&&!!document.getElementById('totalVal')&&document.getElementById('totalVal').dataset.v!==undefined", 15000)
            c = pg.evaluate("""async () => {
                const orig = window.fetch.bind(window);
                let rawN = 0;
                window.fetch = function (u, o) {
                    if (String(u).indexOf('raw.githubusercontent.com') >= 0) {
                        rawN++;
                        // 멈춘(raw 무응답) 요청 흉내 — AbortController 신호가 오면 AbortError 로 거부된다
                        return new Promise(function (res, rej) {
                            var sig = o && o.signal;
                            var ab = function () { try { rej(new DOMException('Aborted', 'AbortError')); } catch (e) { rej(new Error('aborted')); } };
                            if (sig) { if (sig.aborted) { ab(); return; } sig.addEventListener('abort', ab); }
                        });
                    }
                    return orig(u, o);
                };
                const st0 = MoneyCore.RAW_STATS.fallback;
                const t0 = performance.now();
                let j = null, err = '';
                try { j = await MoneyCore.fetchJSON('data.json', { timeout: 500 }); } catch (e) { err = String(e && e.message || e); }
                const dt = Math.round(performance.now() - t0);
                window.fetch = orig;
                return { got: !!(j && j.latest), dt: dt, rawN: rawN, fbDelta: MoneyCore.RAW_STATS.fallback - st0, err: err };
            }""")
            if not c.get("got") or c.get("rawN", 0) < 1:
                self.fail(f"[raw83:raw_timeout] raw 무응답 타임아웃 폴백 실패: {c}")
            elif c.get("dt", 9999) > 3000:
                self.fail(f"[raw83:raw_timeout] 타임아웃 폴백이 너무 늦음: {c.get('dt')}ms (기준 <3000ms)")
            elif c.get("fbDelta", 0) < 1:
                self.fail(f"[raw83:raw_timeout] 폴백 카운터 증가 없음: {c}")
            else:
                self.checks.append(f"[raw83:raw_timeout] raw 무응답 → {c.get('dt')}ms 만에 Pages 폴백(JSON 수신, fallback+{c.get('fbDelta')})")
        except Exception as e:
            self.fail(f"[raw83:raw_timeout] 예외: {str(e)[:160]}")
        pg.close(); ctx.close()

    # ══════════════════════════════════════════════════════════════
    #  v83 — 창모드(낮은 높이·좁은 폭) 계좌북 신용 줄 겹침·가로 잘림 검사
    # ══════════════════════════════════════════════════════════════
    WIN_SIZES = (("1024x560", 1024, 560), ("1150x620", 1150, 620), ("1280x680", 1280, 680), ("1366x680", 1366, 680))

    def run_windowed_checks(self, browser):
        """v83 — 창모드 4종(1024×560 · 1150×620 · 1280×680 · 1366×680)에서 신용융자 줄 표시 상태의
        DOM 겹침 0 · 가로 잘림 0(상세보기·기간 버튼·평가금 열) · 내용이 이웃을 침범하지 않음(모자라면 스크롤) 검사."""
        try:
            data = fetch_newest_json(self.base, "data.json")
        except Exception as e:
            self.fail(f"[win83] data.json 조회 실패: {str(e)[:120]}")
            return
        ks = ((data.get("latest") or {}).get("kiwoom") or {})
        cs = ks.get("credit_summary") or {}
        has_credit = bool(cs) and any(str(cs.get(k) or "0").lstrip("0") for k in ("tot_crd_loan_amt", "tot_loan_amt"))
        mock_s = None
        if not has_credit:
            d = json.loads(json.dumps(data))
            kw = d.setdefault("latest", {}).setdefault("kiwoom", {})
            kw["credit_summary"] = {"tot_crd_loan_amt": "000000005698525", "tot_loan_amt": "000000000000000", "crd_grnt_rt": "192.34"}
            st = (kw.get("stocks") or [{}])[0]
            if st:
                st["credit"] = {"crd_tp": "03", "crd_tp_nm": "융자", "loan_dt": "20261228"}
            mock_s = json.dumps(d, ensure_ascii=False)
        stale = json.dumps({"updated_at": "2020-01-01 00:00", "kiwoom": {"stocks": []}, "kiwoom_isa": {"stocks": []}})
        empty_series = json.dumps({"updated_at": "2020-01-01 00:00", "snapshots": [], "trades": [],
                                   "kw_cash_series": [], "kw_live_series": [], "kw_isa_live_series": []})
        empty_ok = json.dumps({"ok": True, "quotes": {}, "indices": {}, "charts": {}, "us": {}})
        for tag, w, h in self.WIN_SIZES:
            ctx = browser.new_context(viewport={"width": w, "height": h}, color_scheme="dark", timezone_id="Asia/Seoul", locale="ko-KR")
            ctx.add_init_script("try{localStorage.setItem('money-theme','dark')}catch(e){}")
            if mock_s:
                def handler(route):
                    u = route.request.url
                    try:
                        if "kr-stock-quote.money-quotes.workers.dev" in u:
                            route.fulfill(status=200, body=empty_ok, content_type="application/json"); return
                        if "okx.com" in u or "yahoo" in u or "deribit" in u:
                            route.abort("failed"); return
                        if u.startswith(self.base) or u.startswith("https://raw.githubusercontent.com/"):
                            fn = u.split("?", 1)[0].rsplit("/", 1)[-1]
                            if fn == "data.json": route.fulfill(status=200, body=mock_s, content_type="application/json"); return
                            if fn == "kiwoom_live.json": route.fulfill(status=200, body=stale, content_type="application/json"); return
                            if fn == "data-series.json": route.fulfill(status=200, body=empty_series, content_type="application/json"); return
                            if fn == "data-archive.json": route.fulfill(status=200, body="{}", content_type="application/json"); return
                            route.continue_(); return
                        route.abort("failed")
                    except Exception:
                        try: route.abort("failed")
                        except Exception: pass
                ctx.route("**/*", handler)
            page = ctx.new_page()
            errs, cons = [], []
            page.on("pageerror", lambda e: errs.append(str(e)[:200]))
            page.on("console", lambda m: cons.append(m.text[:200]) if m.type == "error" else None)
            try:
                page.goto(self.base + "dashboard.html", wait_until="load", timeout=45000)
                ok = self.wait_fn(page, "()=>!!(document.getElementById('bkCred')&&!document.getElementById('bkCred').hidden&&document.getElementById('tot')&&/원/.test(document.getElementById('tot').textContent||'')&&typeof window.__bookProbe==='function')", 18000)
                page.wait_for_timeout(700)
                if not ok:
                    self.fail(f"[win83:{tag}] 창모드 대시보드 부팅/신용융자 줄 미표시")
                else:
                    d = page.evaluate(WINDOWED_JS)
                    if not d.get("credShown") or "신용" not in str(d.get("credTxt") or ""):
                        self.fail(f"[win83:{tag}] 신용융자 줄 미표시: credShown={d.get('credShown')} txt='{str(d.get('credTxt'))[:40]}'")
                    if d.get("credCut"):
                        self.fail(f"[win83:{tag}] 신용융자 줄 가로 잘림(scrollWidth > clientWidth)")
                    # v84 — bkFoot · chSub · fcAsOf 가로 잘림 0
                    if d.get("clipBad"):
                        self.fail(f"[win84:{tag}] 창모드 가로 잘림: {d.get('clipBad')} vals={d.get('clipBox')}")
                    rm = d.get("rowsMore") or {}
                    if rm.get("scrollable") and (not rm.get("btn") or rm["btn"].get("hidden") or not rm["btn"].get("inView")):
                        self.fail(f"[win84:{tag}] 보유 표가 잘려 있는데 더보기 버튼이 보이지 않음: {rm}")
                    if rm.get("btn") and not rm["btn"].get("hidden") and "전체 " not in str(rm["btn"].get("txt") or ""):
                        self.fail(f"[win84:{tag}] 더보기 버튼에 표시/전체 수 없음: {rm['btn'].get('txt')!r}")
                    if d.get("rowsLastBottom") is not None and d.get("footTop") is not None and d["rowsLastBottom"] > d["footTop"] + 1:
                        self.fail(f"[win83:{tag}] 계좌북 마지막 행({d['rowsLastBottom']}) 이 bkFoot({d['footTop']}) 와 겹침")
                    if d.get("credShown") and d.get("footBox") and d.get("credBox") and d["footBox"]["b"] > d["credBox"]["t"] + 1:
                        self.fail(f"[win83:{tag}] bkFoot({d['footBox']['b']}) 가 신용융자 줄({d['credBox']['t']}) 과 겹침")
                    sel = ".rail-l .blk, .rail-l .book, .rail-r > *, .bottom > *, .ch-head, .pf, .cashbar, .th, .chart-wrap, #rows .row[data-code], #rows .row.more"
                    self.overlap(page, f"{tag}/win", "windowed", sel=sel, tag="창모드 겹침")
                    if d.get("topClip", 0) > 0 or (d.get("goBox") and d["goBox"]["r"] > d["vw"] + 0.5):
                        self.fail(f"[win83:{tag}] 상단(상세보기) 가로 잘림: topClip={d.get('topClip')} go={d.get('goBox')} vw={d['vw']}")
                    if d.get("tabsOut"):
                        self.fail(f"[win83:{tag}] 자산추이 기간 버튼 잘림: {d.get('tabsOut')} (chHead {d.get('chHead')})")
                    if d.get("tabsCount", 0) < 7:
                        self.fail(f"[win83:{tag}] 기간 버튼 수 부족: {d.get('tabsCount')}")
                    if d.get("rowClip"):
                        self.fail(f"[win83:{tag}] 보유 표 행이 중앙 컬럼 밖으로 잘림: {d.get('rowClip')}건")
                    cb = d.get("center", {}).get("box") or {}
                    if d.get("rowRightMax") is not None and cb and d["rowRightMax"] > cb.get("r", 0) + 1:
                        self.fail(f"[win83:{tag}] 표 마지막 열(평가금·비중)이 컬럼 밖: {d['rowRightMax']} > {cb.get('r')}")
                    if d.get("overW", 0) > 0:
                        self.fail(f"[win83:{tag}] 화면 밖(>vw)으로 넘친 조각 {d.get('overW')}개")
                    c = d.get("center", {})
                    if c.get("sh", 0) > c.get("ch", 0) + 1 and c.get("ovY") not in ("auto", "scroll"):
                        self.fail(f"[win83:{tag}] 중앙 컬럼 내용이 상자를 넘침(스크롤 불가): {c.get('sh')}>{c.get('ch')} ovY={c.get('ovY')}")
                    rl = d.get("railL", {})
                    if rl.get("sh", 0) > rl.get("ch", 0) + 1 and rl.get("ovY") not in ("auto", "scroll"):
                        self.fail(f"[win83:{tag}] 왼쪽 레일 내용이 상자를 넘침(스크롤 불가): {rl.get('sh')}>{rl.get('ch')} ovY={rl.get('ovY')}")
                    if d.get("sh", 0) > d.get("vh", 0) + 1 and d.get("bodyOvY") == "hidden" and d.get("htmlOvY") == "hidden":
                        self.fail(f"[win83:{tag}] 페이지가 창보다 긴데 스크롤 불가(html/body overflow:hidden): sh={d.get('sh')} vh={d.get('vh')}")
                    if d.get("sw", 0) > d.get("vw", 0) + 1:
                        self.fail(f"[win83:{tag}] 가로 스크롤 발생: scrollWidth {d.get('sw')} > {d.get('vw')}")
                    self.shot(page, f"v83_window_{tag}_dashboard")
                    self.checks.append(f"[win83:{tag}] 신용융자 줄 표시 · 계좌북 겹침 0 · 기간 버튼 8개 안잘림(tabsOut={d.get('tabsOut')}) · 상단 잘림 0 · 표 오른쪽 {d.get('rowRightMax')}≤{cb.get('r')} · center {c.get('sh')}/{c.get('ch')} {c.get('ovY')} · railL {rl.get('sh')}/{rl.get('ch')} {rl.get('ovY')} · sh {d.get('sh')} · accts {d.get('nAccts')}")
                if errs: self.fail(f"[win83:{tag}] pageerror: {errs[:2]}")
                own = [c for c in cons if "okx" not in c.lower() and "websocket" not in c.lower() and "failed to load resource" not in c.lower()]
                if own: self.fail(f"[win83:{tag}] console.error: {own[:2]}")
            except Exception as e:
                self.fail(f"[win83:{tag}] 예외: {str(e)[:180]}")
            ctx.close()

    # ══════════════════════════════════════════════════════════════
    #  v82 — 좁은 PC 창(1024×768 · 1280×800 · 1366×768) 계좌북·캐시바 검사
    # ══════════════════════════════════════════════════════════════
    def run_narrow_checks(self, browser):
        """v82 — 사용자 PC 창 폭(약 1024~1366px)에서 계좌북 헤더·계좌별 손익·겹침/잘림 0 + 캐시바 잘림 0."""
        for tag, w, h in (("PC1024", 1024, 768), ("PC1280", 1280, 800), ("PC1366", 1366, 768)):
            ctx = browser.new_context(viewport={"width": w, "height": h}, color_scheme="dark", timezone_id="Asia/Seoul", locale="ko-KR")
            ctx.add_init_script("try{localStorage.setItem('money-theme','dark')}catch(e){}")
            page = ctx.new_page()
            errs, cons, own_http = [], [], []
            page.on("pageerror", lambda e: errs.append(str(e)[:200]))
            page.on("console", lambda m: cons.append(m.text[:200]) if m.type == "error" else None)
            page.on("response", lambda r: own_http.append(f"{r.status} {r.url[:120]}") if r.status >= 400 and r.url.startswith(self.base) else None)
            try:
                page.goto(self.base + "dashboard.html", wait_until="load", timeout=45000)
                ok = self.wait_fn(page, "()=>{const t=document.getElementById('tot'); return !!(t && /원/.test(t.textContent||'') && typeof window.__bookProbe==='function');}", 15000)
                page.wait_for_timeout(700)
                if not ok:
                    self.fail(f"[{tag}] v82 좁은 PC 대시보드 부팅/bookProbe 실패")
                else:
                    self.book_check(page, f"{tag}/dash", rngs=("today", "1w", "1m"), snap_states=("today",))
                    self.shot(page, f"v82_narrow_{tag}_dashboard")
                if errs: self.fail(f"[{tag}] v82 좁은 PC pageerror: {errs[:2]}")
                own = [c for c in cons if "okx" not in c.lower() and "websocket" not in c.lower() and "failed to load resource" not in c.lower()]
                if own: self.fail(f"[{tag}] v82 좁은 PC console.error: {own[:2]}")
                if own_http: self.fail(f"[{tag}] v82 좁은 PC 자사 HTTP>=400: {own_http[:2]}")
            except Exception as e:
                self.fail(f"[{tag}] v82 좁은 PC 검사 예외: {str(e)[:200]}")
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
            try:
                runner.run_overlap_stress(browser, label, vp, theme)
            except Exception as e:
                runner.fail(f"[{label}] v79 겹침 스트레스 실행 예외: {str(e)[:200]}")
        # v79 엣지케이스 모킹 회귀는 대표 PC 컨텍스트 1회만 실행한다.
        if not want or "PC_dark" in want:
            try:
                runner.run_edge_mocks(browser)
            except Exception as e:
                runner.fail(f"[edge] 엣지케이스 모킹 실행 예외: {str(e)[:200]}")
            try:
                runner.run_credit_checks(browser)
            except Exception as e:
                runner.fail(f"[credit] 신용·종목코드 모킹 실행 예외: {str(e)[:200]}")
            try:
                runner.run_v85_stale_checks(browser)
            except Exception as e:
                runner.fail(f"[v85] stale data.json 가드 실행 예외: {str(e)[:200]}")
            try:
                runner.run_v87_date_mismatch_checks(browser)
            except Exception as e:
                runner.fail(f"[v87] 날짜 불일치 가드 실행 예외: {str(e)[:200]}")
            try:
                runner.run_raw_checks(browser)
            except Exception as e:
                runner.fail(f"[raw83] raw 직독·폴백 검사 실행 예외: {str(e)[:200]}")
            try:
                runner.run_narrow_checks(browser)
            except Exception as e:
                runner.fail(f"[narrow] v82 좁은 PC 실행 예외: {str(e)[:200]}")
            try:
                runner.run_windowed_checks(browser)
            except Exception as e:
                runner.fail(f"[win83] 창모드 검사 실행 예외: {str(e)[:200]}")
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
    print("VERDICT: SHIP (0 failures · static/SW · 6 viewports × index+dashboard · tabs/계좌/기간/차트/모달/팔레트/수치/1원산식 · v77 오늘 자산추이 09:00 실측·끝값 1원·data-series 병합·입출금 마커 0겹침 · v75 CLS=0/들썩 0px/롱태스크 0 · v79 DOM 겹침 전수 0·겹침 스트레스 6뷰·엣지케이스 17종 · v80 *삼미금속 012210 코드·신용매매(추정/실제) 모킹 검증 · v81 줄맞춤·칸맞춤(수급 라벨·수치 분리 0·배지 줄·현재가-원·거래량 표기·카드 기준선·캐시바) 검증 · v82 계좌북 기간 연동(헤더 라벨·계좌별 순수 손익 원/%·기준일 없음 '—'+추적 시작일·오늘 5계좌 합 1원·겹침/잘림 0·좁은 PC 1024/1280/1366 캐시바 포함) 검증 · v83 raw 직독(1순위 raw 최신 데이터 반영·raw 429 시 Pages 폴백·raw 무응답 짧은 타임아웃 폴백) 모킹 검증 · v83 창모드 4종(1024×560·1150×620·1280×680·1366×680) 신용융자 줄·계좌북 겹침 0·기간 버튼/상세보기/평가금 열 잘림 0·내부 스크롤 안전) · v85 stale data.json 이틀치 합산 가드(기준 지연·—·보유주식 등락 대체) · v86 단기 추적 계좌(ISA·토스·미래에셋) 1달~전체 추적 수익(+원·%)·시작일 표시·'추적중 N계좌 별도' 합계·비교표 각 줄·차트 끝점 1원·겹침 0 · 기간별 순수수익/수익률/총자산변화/순입금/차트 끝점 일치 검증)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
