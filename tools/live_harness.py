#!/usr/bin/env python3
"""Money / Dashboard 라이브 하네스 v75 — 전수 클릭·시각·수치·계약 + CLS/롱태스크(들썩거림·렉) 검증기.

실행 그래프(그래프 엔지니어링):
  [Node 1: 정적/SW 계약 검사]  — sw.js·index.html·dashboard.html·money-app.js 버전/캐시 일치,
                                 CSS calc() 공백·var() 정의, skipWaiting 존재
  [Node 2: Index 동적 검사 × 6컨텍스트]  — PC 1440×900 / M 390×844 / 인앱 390×720 × 다크·라이트
        ├─ 부팅·재방문(SW 배너/대기 없음)
        ├─ 4개 메인 탭(투자·매매일지·복권·메모·SEO·작업일지) + 서브탭 전환
        ├─ 투자: 계좌 6개 필터·기간 7개·차트모드·배당 탭 4개(월별 세후 실수령 포함)
        │        ·종목 상세 시트·인사이트 시트·커맨드 팔레트(칩·분류 필터)·전체지표 토글
        ├─ 깊은 카드 회귀: 주도주 meta·시장 히트맵·젠포트 3단 비교·코인젠포트 진입 여유폭
        └─ 수치 1원 산식: 5계좌 합산 vs 히어로 vs 자산배분 합, 기준→현재 vs 오늘 손익 배지
  [Node 3: Dashboard 동적 검사 × 6컨텍스트] — 부팅·재방문, 홈/차트/보유/젠포트 세그,
        자산추이 차트 툴팁·기간 버튼·지표, 보유 행→상세 시트, 계좌 필터(PC 탭/모바일 시트),
        툴바(도움말·알림 로그·금액 가리기)
  [Node 3.5: 안정성 관측 × PC_dark·M844_dark × 2페이지] — 부팅 후 18초 관측:
        layout-shift CLS=0 · 섹션 Y/높이 변동 0px · longtask 0 · index renderAll 0 / dashboard 보유목록 재렌더 0
  [Node 4: SHIP / DO-NOT-SHIP 판정]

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
  out.op0 = qa('.panel').filter((p) => { const cs = getComputedStyle(p); if (cs.display === 'none' || cs.visibility === 'hidden' || p.hidden) return false; const r = p.getBoundingClientRect(); return r.width > 1 && r.height > 1 && parseFloat(cs.opacity) < 0.05; }).map((p) => p.id || (typeof p.className === 'string' ? p.className : '').slice(0, 30)).slice(0, 8);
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

    def snap(self, page, label, state, expect_no_loading=True, expect_no_op0=True):
        try:
            d = page.evaluate(SNAP_JS)
        except Exception as e:
            self.fail(f"[{label}] snapshot 실패 @{state}: {str(e)[:120]}")
            return None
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

        # ── v69 — 키움 실시간: 경량 요약본이 아니라 kiwoom_live.json 전체를 읽어 화면에 반영하는지 ──
        try:
            # v75 — 상세보기·대시보드처럼 Pages 와 raw 중 updated_at 이 더 새로운 파일을 기준으로 본다
            kl = json.loads(fetch(self.base, "kiwoom_live.json", timeout=25))
            try:
                kl_raw = json.loads(fetch("https://raw.githubusercontent.com/", "herzwolke7-lgtm/Money/main/kiwoom_live.json", timeout=25))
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
            dmin = None
            if il["rawAt"] and live_at:
                a, b = _minute(il["rawAt"]), _minute(live_at)
                if a is not None and b is not None:
                    dmin = abs(a - b)
            if not il["hasFull"]:
                self.fail(f"[{label}] index 키움 실시간 데이터가 kiwoom_live.json 전체가 아님(요약본 의심): rawAt={il['rawAt']}")
            if live_at and (dmin is None or dmin > 2):
                self.fail(f"[{label}] index 키움 실시간 시각이 kiwoom_live.json 과 2분 이상 차이: 화면 {il['rawAt']} vs 파일 {live_at}")
            if live_at and (dmin is None or dmin > 2) and live_at[11:16] not in il["syncV"]:
                self.fail(f"[{label}] index 라이브 스트립 동기화 시각 불일치: 화면 '{il['syncV']}' vs 파일 {live_at[11:16]}")
            exp_names = live_names if (dmin is not None and dmin <= 2) else (il["rawNames"] or live_names)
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
        # 커맨드 팔레트 — 칩 생성·분류 필터·검색 (v68 버그 수정 회귀)
        page.evaluate("()=>{try{palOpen()}catch(e){}}"); page.wait_for_timeout(350)
        pal = page.evaluate("()=>({chips:document.querySelectorAll('#v61PalCats button').length, rows:document.querySelectorAll('#palList .pal-row').length})")
        if pal["chips"] < 5 or pal["rows"] < 3:
            self.fail(f"[{label}] 커맨드 팔레트 칩/행 이상: {pal}")
        else:
            page.evaluate("()=>{const b=document.querySelector('#v61PalCats button[data-cat=\"동작\"]'); if(b) b.click();}"); page.wait_for_timeout(200)
            visn = page.evaluate("()=>[...document.querySelectorAll('#palList .pal-row')].filter(r=>r.style.display!=='none').length")
            if not (1 <= visn < pal["rows"]):
                self.fail(f"[{label}] 팔레트 분류 필터 미작동: {visn}/{pal['rows']}")
            page.evaluate("()=>{const b=document.querySelector('#v61PalCats button[data-cat=\"전체\"]'); if(b) b.click();}"); page.wait_for_timeout(150)
        page.evaluate("()=>{try{palClose()}catch(e){}}"); page.wait_for_timeout(150)

        # 배당 탭 — 월별 캘린더 + 세후 실수령(v68 회귀)
        page.evaluate("()=>{const c=document.getElementById('divCard'); if(c) c.scrollIntoView({block:'start'});}"); page.wait_for_timeout(900)
        self.click_text(page, "#dvSeg .dv-seg-btn", "월별", 500)
        self.wait_fn(page, "()=>{const s=document.getElementById('divMonthChart'); return s && s.children.length>0;}", 5000)
        dv = page.evaluate("()=>({kids:(document.getElementById('divMonthChart')||{}).children?.length||0, net:(document.getElementById('divNetNote')||{}).innerText?.slice(0,60)||'', model:!!window.__dvMonthModel})")
        if dv["kids"] < 5 or not dv["net"]:
            self.fail(f"[{label}] 배당 월별 차트/세후 실수령 누락: {dv}")
        for t in ("배당 성장", "시뮬", "종목 구성"):
            self.click_text(page, "#dvSeg .dv-seg-btn", t, 250)
        self.snap(page, f"{label}/index", "dividend_tabs")

        # 깊은 카드 회귀 — 스크롤해서 lazy 청크 로드
        for i in range(1, 13):
            page.evaluate("(y)=>window.scrollTo(0,y)", i * 420); page.wait_for_timeout(140)
        self.wait_fn(page, "()=>{const e=document.getElementById('gp3cmp'); return e && (e.innerText||'').length>20;}", 7000)
        # v69 — 주도주가 채워지며 레이아웃이 밀려도 차트 카드를 화면에 올려 lazy 렌더를 확실히 트리거
        page.evaluate("()=>{const e=document.getElementById('perfCard'); if(e) e.scrollIntoView({block:'center'});}")
        self.wait_fn(page, "()=>{const n=document.getElementById('chartNote'); return n && !/불러오는 중/.test(n.textContent||'');}", 5000)
        deep = page.evaluate("""()=>({deep:!!(window.MoneyCore&&MoneyCore.__impl&&MoneyCore.__impl.deep),
            gp3:((document.getElementById('gp3cmp')||{}).innerText||'').length,
            leadMeta:(document.getElementById('leadMeta')||{}).textContent,
            cnMargin:!!document.getElementById('cnMargin'),
            cnTxt:(document.getElementById('cnMargin')||{}).textContent||'',
            chartNote:((document.getElementById('chartNote')||{}).textContent||''),
            warns:(window.__jsWarn||[]).slice(0,8)})""")
        if not deep["deep"]:
            self.fail(f"[{label}] deep 청크가 스크롤 후에도 로드되지 않음")
        if deep["gp3"] < 20:
            self.fail(f"[{label}] 젠포트 3단 비교(#gp3cmp) 비어 있음")
        if deep["leadMeta"] and "불러오는 중" in deep["leadMeta"]:
            self.fail(f"[{label}] 주도주 메타가 계속 '불러오는 중'")
        if deep["warns"]:
            self.fail(f"[{label}] MC.warn(깊은 카드): {deep['warns'][:3]}")
        if (not deep["chartNote"]) or "불러오는 중" in deep["chartNote"]:
            self.fail(f"[{label}] 자산추이 chartNote 미갱신: {deep['chartNote'][:60]}")
        self.snap(page, f"{label}/index", "deep_cards", expect_no_loading=False)
        self.shot(page, f"live_{label}_index_deep")

        # ── v69 ① 시장 주도주: #leadRows .lead-row 실제 1건 이상 노출 (자동 폴백 포함) ──
        page.evaluate("()=>{const e=document.getElementById('leadCard'); if(e) e.scrollIntoView({block:'center'});}")
        self.wait_fn(page, "()=>document.querySelectorAll('#leadRows .lead-row').length>0 || !!document.querySelector('#leadRows .sh-empty')", 9000)
        page.wait_for_timeout(250)
        lead = page.evaluate("""()=>({
            rows: document.querySelectorAll('#leadRows .lead-row').length,
            meta: (document.getElementById('leadMeta')||{}).textContent || '',
            empty: (document.querySelector('#leadRows .sh-empty')||{}).textContent || '',
            marketOn: ['leadKospi','leadKosdaq','leadUs'].filter(id=>document.getElementById(id)&&document.getElementById(id).classList.contains('is-on')).length,
            kindOn: ['leadUp','leadValue'].filter(id=>document.getElementById(id)&&document.getElementById(id).classList.contains('is-on')).length,
            eff: (typeof window.leadEffective==='function') ? window.leadEffective() : null,
            counts: (window.__fd && window.__fd.leaders) ? Object.fromEntries(Object.entries(window.__fd.leaders).map(([m,v])=>[m,{up:(v.up||[]).length,value:(v.value||[]).length}])) : null,
            deep: !!(window.MoneyCore && MoneyCore.__impl && MoneyCore.__impl.deep)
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
            if lead["marketOn"] != 1 or lead["kindOn"] != 1:
                self.fail(f"[{label}] 주도주 활성 탭 이상: marketOn={lead['marketOn']} kindOn={lead['kindOn']}")
            if lead["eff"]:
                want_m = {"kospi": "leadKospi", "kosdaq": "leadKosdaq", "us": "leadUs"}[lead["eff"]["market"]]
                want_k = "leadValue" if lead["eff"]["kind"] == "value" else "leadUp"
                on_ids = page.evaluate("()=>[...document.querySelectorAll('.lead-btn.is-on')].map(b=>b.id)")
                if want_m not in on_ids or want_k not in on_ids:
                    self.fail(f"[{label}] 주도주 버튼 active 불일치: eff={lead['eff']} on={on_ids}")
            # 자동 폴백 합성 검증 — kospi.up 0건이어도 데이터가 있는 탭으로 즉시 폴백, touched 면 유지
            fb = page.evaluate("""()=>{
                if (!window.__fd || !window.__fd.leaders || typeof renderLeaders !== 'function') return null;
                const FD = window.__fd, LEAD = window.__lead;
                const snap = { market: LEAD.market, kind: LEAD.kind, touched: LEAD.touched };
                const orig = JSON.parse(JSON.stringify(FD.leaders));
                const out = {};
                const a = JSON.parse(JSON.stringify(orig)); a.kospi.up = [];
                FD.leaders = a; LEAD.market = 'kospi'; LEAD.kind = 'up'; LEAD.touched = false; renderLeaders(false);
                out.a = { rows: document.querySelectorAll('#leadRows .lead-row').length, valueOn: document.getElementById('leadValue').classList.contains('is-on'), eff: window.leadEffective() };
                const b = JSON.parse(JSON.stringify(orig)); b.kospi.up = []; b.kospi.value = []; b.kosdaq.up = []; b.kosdaq.value = [];
                if ((b.us.up || []).length || (b.us.value || []).length) {
                    FD.leaders = b; LEAD.market = 'kospi'; LEAD.kind = 'up'; LEAD.touched = false; renderLeaders(false);
                    out.b = { rows: document.querySelectorAll('#leadRows .lead-row').length, usOn: document.getElementById('leadUs').classList.contains('is-on'), eff: window.leadEffective() };
                }
                FD.leaders = a; LEAD.market = 'kospi'; LEAD.kind = 'up'; LEAD.touched = true; renderLeaders(false);
                out.c = { rows: document.querySelectorAll('#leadRows .lead-row').length, kospiOn: document.getElementById('leadKospi').classList.contains('is-on') };
                FD.leaders = orig; LEAD.market = snap.market; LEAD.kind = snap.kind; LEAD.touched = snap.touched; renderLeaders(false);
                out.restore = document.querySelectorAll('#leadRows .lead-row').length;
                return out;
            }""")
            if fb:
                if not (fb["a"]["rows"] > 0 and fb["a"]["valueOn"]):
                    self.fail(f"[{label}] 주도주 자동 폴백(코스피 상승 0건→거래대금) 실패: {fb['a']}")
                if fb.get("b") and not (fb["b"]["rows"] > 0 and fb["b"]["usOn"]):
                    self.fail(f"[{label}] 주도주 자동 폴백(코스피 빈 탭→미국) 실패: {fb['b']}")
                if not (fb["c"]["rows"] == 0 and fb["c"]["kospiOn"]):
                    self.fail(f"[{label}] 주도주 직접 선택(touched) 유지 실패: {fb['c']}")
                if fb["restore"] < 1:
                    self.fail(f"[{label}] 주도주 폴백 검증 후 원복 실패")
        self.checks.append(f"[{label}] v69 주도주 rows={lead['rows']} eff={lead['eff']} meta={lead['meta'][:28]} worker_data={wk_has_data}")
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
            const plf = (document.querySelector('#rowsMore .plf')||{}).innerText || '';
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
                kl_raw = json.loads(fetch("https://raw.githubusercontent.com/", "herzwolke7-lgtm/Money/main/kiwoom_live.json", timeout=25))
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
            if exp_ts and exp_ts not in ds["srcTs"]:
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
        page.evaluate("()=>{const b=document.querySelector('#segTabs button[data-seg=\"chart\"]'); if(b) b.click();}"); page.wait_for_timeout(700)
        for rg in ("1w", "1m", "3m", "6m", "1y", "all", "today"):
            page.evaluate("(r)=>{const b=document.querySelector('[data-rng=\"'+r+'\"]'); if(b) b.click();}", rg); page.wait_for_timeout(250)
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

        # 보유: 행·더보기·상세 시트
        page.evaluate("()=>{const b=document.querySelector('#segTabs button[data-seg=\"hold\"]'); if(b) b.click();}"); page.wait_for_timeout(700)
        hold = page.evaluate("()=>({rows:document.querySelectorAll('#rows .row, #rows tr').length, more:((document.getElementById('rowsMore')||{}).innerText||'').replace(/\\s+/g,' ').slice(0,60)})")
        if hold["rows"] < 1 or not hold["more"]:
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
    print("VERDICT: SHIP (0 failures · static/SW · 6 viewports × index+dashboard · tabs/계좌/기간/차트/모달/팔레트/수치/1원산식 · v75 CLS=0/들썩 0px/롱태스크 0)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
