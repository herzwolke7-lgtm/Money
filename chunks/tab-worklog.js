/* Money v61 chunk: worklog (자동 생성 — build_split.py) */
(function (MC) {
MC.__register("worklog", { wlClassify: wlClassify, wlSections: wlSections, wlBuildBars: wlBuildBars, wlToolsStart: wlToolsStart, wlSetFilter: wlSetFilter, wlApplyFilters: wlApplyFilters, wlOpsEntries: wlOpsEntries, wlJump: wlJump, wlHHMM: wlHHMM, wlTodayEntries: wlTodayEntries, wlRoutineItems: wlRoutineItems, wlOpsSync: wlOpsSync, wlTlSync: wlTlSync, wlCatSync: wlCatSync, wlOpsStart: wlOpsStart });

function wlClassify(title, body) {
const T = String(title || ""), B = String(body || "").slice(0, 160);
const score = k => (T.match(WL_RE[k]) || []).length * 3 + (B.match(WL_RE[k]) || []).length;
let best = "improve", bestN = 0;
["seo", "improve", "publish"].forEach(function (k) { if (score(k) > bestN) { bestN = score(k); best = k; } });
return best;
}
function wlSections() {
return Array.prototype.slice.call(document.querySelectorAll("#worklogView [data-wl-date]"));
}
function wlBuildBars() {
const el = document.getElementById("wlBars");
if (!el) return;
const rows = wlSections()
.map(s => ({ date: s.getAttribute("data-wl-date"), n: s.querySelectorAll(".wl-entry").length }))
.filter(r => r.n > 0)
.sort((a, b) => String(b.date).localeCompare(String(a.date)))
.slice(0, 4)
.reverse();
if (!rows.length) { el.innerHTML = ""; return; }
const max = Math.max.apply(null, rows.map(r => r.n)) || 1;
const today = ymd(kstNow());
el.innerHTML = rows.map(r => `<div class="wl-bar-col${r.date === today ? " is-today" : ""}" title="${r.date} · 작업 ${r.n}건">
        <span class="wl-bar-num">${r.n}</span>
        <i class="wl-bar-fill2" style="height:${Math.max(5, Math.round((r.n / max) * 34))}px"></i>
        <span class="wl-bar-day">${String(r.date).slice(5)}</span></div>`).join("");
const meta = document.getElementById("wlBarsMeta");
if (meta) meta.textContent = `최근 ${rows.length}일 작업량 · ${rows.reduce((a, r) => a + r.n, 0)}건`;
}
function wlToolsStart() {
const view = document.getElementById("worklogView");
const row = view && view.querySelector(".wl-date-row");
if (!view || !row || document.getElementById("wlTools")) return;
const box = document.createElement("div");
box.className = "wl-tools";
box.id = "wlTools";
box.innerHTML = `
        <div class="wl-tools-meta" id="wlBarsMeta">최근 4일 작업량</div>
        <div class="wl-bars" id="wlBars"></div>
        <div class="wl-tool-row">
          <div class="pill-row wl-filter-row">
            <button type="button" class="pill-btn active" onclick="wlSetFilter('all', this)">전체</button>
            <button type="button" class="pill-btn" onclick="wlSetFilter('publish', this)">신규 발행</button>
            <button type="button" class="pill-btn" onclick="wlSetFilter('improve', this)">수정·개선</button>
            <button type="button" class="pill-btn" onclick="wlSetFilter('seo', this)">SEO·점검</button>
          </div>
          <input id="wlSearch" class="search-box" type="text" placeholder="작업 제목·내용 검색" oninput="wlApplyFilters()" />
          <span class="wl-tools-meta" id="wlFilterMeta"></span>
        </div>`;
row.insertAdjacentElement("afterend", box);
const sel = document.getElementById("wlDateSel");
if (sel) sel.addEventListener("change", wlApplyFilters);
wlBuildBars();
wlApplyFilters();
}
function wlSetFilter(f, btn) {
wlFilter = f;
if (btn && btn.parentElement) {
Array.prototype.forEach.call(btn.parentElement.querySelectorAll(".pill-btn"), b => b.classList.remove("active"));
btn.classList.add("active");
}
wlApplyFilters();
}
function wlApplyFilters() {
const view = document.getElementById("worklogView");
if (!view) return;
const sel = document.getElementById("wlDateSel");
const dv = sel ? sel.value : "all";
const q = ((document.getElementById("wlSearch") || {}).value || "").trim().toLowerCase();
let shown = 0, total = 0;
wlSections().forEach(function (sec) {
const d = sec.getAttribute("data-wl-date");
const dateOk = dv === "all" || d === dv;
const entries = Array.prototype.slice.call(sec.querySelectorAll(".wl-entry"));
if (!entries.length) { sec.style.display = dateOk ? "" : "none"; return; }
let vis = 0;
entries.forEach(function (en) {
total++;
const title = (en.querySelector(".wl-title") || {}).textContent || "";
const sum = (en.querySelector(".wl-sum") || {}).textContent || "";
const text = en.textContent || "";
const ok = dateOk && (wlFilter === "all" || wlClassify(title, sum) === wlFilter) && (!q || text.toLowerCase().includes(q));
en.style.display = ok ? "" : "none";
if (ok) vis++;
});
sec.style.display = vis ? "" : "none";
shown += vis;
});
const meta = document.getElementById("wlFilterMeta");
if (meta) meta.textContent = `표시 ${shown} / 전체 ${total}건`;
}

    /* ══════════════════════════════════════════════════════════════
       4. 방글이 작업일지 — 에이전트 라이브 오퍼레이션 (24h 리본 · 비중)
       ══════════════════════════════════════════════════════════════ */

function wlOpsEntries() {
const sel = document.getElementById("wlDateSel");
const dv = sel ? sel.value : "all";
const out = [];
Array.prototype.forEach.call(document.querySelectorAll("#worklogView [data-wl-date]"), function (sec) {
const entries = sec.querySelectorAll(".wl-entry");
if (!entries.length) return;
const d = sec.getAttribute("data-wl-date");
if (dv !== "all" && d !== dv) return;
Array.prototype.forEach.call(entries, function (en) {
const t = ((en.querySelector(".wl-time") || {}).textContent || "").trim();
const m = t.match(/(\d{1,2}):(\d{2})/);
const title = ((en.querySelector(".wl-title") || {}).textContent || "").trim();
const sum = ((en.querySelector(".wl-sum") || {}).textContent || "").trim();
out.push({
el: en, date: d, time: t,
min: m ? (+m[1]) * 60 + (+m[2]) : null,
title: title, cat: wlClassify(title, sum),
off: en.style.display === "none",
});
});
});
return out;
}
function wlJump(en) {
if (!en) return;
if (en.style.display === "none") {
        // 카테고리 필터·검색으로 숨겨진 기록 — 필터를 풀고 그 카드로 간다.
try {
const all = document.querySelector("#wlTools .wl-tool-row .pill-btn");
if (typeof wlSetFilter === "function" && all) wlSetFilter("all", all);
const q = document.getElementById("wlSearch");
if (q && q.value) { q.value = ""; if (typeof wlApplyFilters === "function") wlApplyFilters(); }
} catch (e) { MC.warn("tab-worklog.js:134 wlJump", e); }
}
en.scrollIntoView({ behavior: v14Motion() ? "smooth" : "auto", block: "center" });
en.classList.remove("is-flash2");
void en.offsetWidth;
en.classList.add("is-flash2");
setTimeout(function () { en.classList.remove("is-flash2"); }, 1600);
}

function wlHHMM(min) {
return String(Math.floor(min / 60)).padStart(2, "0") + ":" + String(min % 60).padStart(2, "0");
}
function wlTodayEntries() {
const today = ymd(kstNow());
const out = [];
Array.prototype.forEach.call(document.querySelectorAll('#worklogView [data-wl-date="' + today + '"] .wl-entry'), function (en) {
const m = (((en.querySelector(".wl-time") || {}).textContent || "").trim().match(/(\d{1,2}):(\d{2})/));
out.push({
el: en, min: m ? (+m[1]) * 60 + (+m[2]) : null,
title: ((en.querySelector(".wl-title") || {}).textContent || "").trim(),
text: ((en.querySelector(".wl-title") || {}).textContent || "") + " " + ((en.querySelector(".wl-sum") || {}).textContent || ""),
});
});
return out.sort(function (a, b) { return (a.min == null ? 1e9 : a.min) - (b.min == null ? 1e9 : b.min); });
}
function wlRoutineItems() {
return Array.prototype.slice.call(document.querySelectorAll("#wlRt li[data-tl-min]"));
}
    // 리본 — 완료 기록 점(채움) + 아직 기록이 없는 예약 루틴 점(빈 링) + 지금 마커.
function wlOpsSync() {
const rail = document.getElementById("wlRail");
if (!rail) return;
Array.prototype.forEach.call(rail.querySelectorAll(".wl-dot, .wl-rail-now, .wl-plan"), function (x) { x.remove(); });
const sel = document.getElementById("wlDateSel");
const dv = sel ? sel.value : "all";
const now = kstNow();
const today = ymd(now);
const isToday = dv === "all" || dv === today;
const nowMin = now.getHours() * 60 + now.getMinutes();
      // 허브·리본은 '그날의 24시간' 전체를 그린다 — 아래 카테고리 필터/검색은 목록만 거르고,
      // 리본의 점·진행률·구성은 필터와 무관하게 그날 전체를 유지한다(숫자가 필터에 따라 흔들리면 오해를 부른다).
const allEntries = wlOpsEntries() || [];
const shown = dv === "all" ? allEntries.filter(function (e) { return e.date === today; }) : allEntries;
const timed = shown.filter(function (e) { return e.min != null; }).sort(function (a, b) { return a.min - b.min; });

      // 허브 머리 — 오늘(또는 선택일) 기록 건수
const hubMeta = document.getElementById("wlHubMeta");
if (hubMeta) {
const doneN = shown.filter(function (e) {
return /완료/.test(((e.el.querySelector(".badge") || {}).textContent || ""));
}).length;
hubMeta.textContent = isToday
? "오늘 작업 " + shown.length + "건 · 완료 " + doneN + "건"
: dv.slice(5).replace("-", ".") + " 기록 " + shown.length + "건";
}

      // 점 배치 — 레인 3개. 간격 기준은 리본 실제 폭(px)에서 뽑아 좁은 화면에서도 겹치지 않게.
      // 6분 안에 끝난 기록들은 숫자 점 하나로 묶는다(모바일에서 08~12시 기록이 한 덩어리로 뭉치던 문제).
const LANES = [40, 62];       // 완료 기록은 선 위 두 레인
const PLAN_LANE = 88;         // 예약 루틴(빈 링)은 선 아래 한 레인 — 완료와 세로로 갈라 읽힌다
const railW = rail.clientWidth || 360;
const gapPct = Math.max(1.35, (15 / railW) * 100);
const used = [];
const place = function (min) {
const pct = Math.min(100, Math.max(0, (min / 1440) * 100));
let lane = 0;
while (lane < LANES.length - 1 && used.some(function (u) { return u.lane === lane && Math.abs(u.pct - pct) < gapPct; })) lane++;
used.push({ pct: pct, lane: lane });
return { pct: pct, lane: lane };
};
const marks = [];
const MIN_PX = 10;      // 점 사이 최소 간격(px) — 이보다 가까운 기록은 숫자 점으로 묶는다
timed.forEach(function (e) {
const last = marks.length ? marks[marks.length - 1] : null;
const dx = last ? ((e.min - last.min) / 1440) * railW : 1e9;
if (last && !last.plan && dx < MIN_PX) { last.items.push(e); return; }
marks.push({ min: e.min, items: [e] });
});
if (isToday) {
wlRoutineItems().forEach(function (li) {
const min = +li.dataset.tlMin;
if (li.dataset.tlHold === "1") return;
if (li.classList.contains("is-done")) return;   // 완료 루틴은 기록 점이 이미 있다
marks.push({ min: min, plan: li });             // 예약 점은 선 아래 전용 레인 — 기록 점과 세로로 갈라 겹치지 않는다
});
}
marks.sort(function (a, b) { return a.min - b.min || (a.items ? -1 : 1); });
marks.forEach(function (m) {
const pos = m.plan ? { pct: Math.min(100, Math.max(0, (m.min / 1440) * 100)), lane: 0 } : place(m.min);
if (m.plan) {
const nm = ((m.plan.querySelector(".wl-tl-name") || {}).textContent || "").replace(/\s+/g, " ").trim();
const past = m.min <= nowMin;
const p = document.createElement("button");
p.type = "button";
p.className = "wl-plan" + (past ? " is-past" : "");
p.style.left = pos.pct.toFixed(2) + "%";
p.style.top = PLAN_LANE + "%";
p.setAttribute("aria-label", "예약 " + wlHHMM(m.min) + " " + nm);
const ptip = function () {
if (window.V20 && V20.tipPlan) { V20.tipPlan(p, m.min, nm, past); return; }
const r = p.getBoundingClientRect();
v14TipShow('<span class="tt-k">예약 · ' + wlHHMM(m.min) + (past ? " (지남)" : " 예정") + "</span>" + escHtml(nm), r.left + r.width / 2, r.top - 2);
};
p.addEventListener("pointerenter", ptip);
p.addEventListener("pointerleave", v14TipHide);
p.addEventListener("focus", ptip);
p.addEventListener("blur", v14TipHide);
rail.appendChild(p);
return;
}
const list = m.items;
if (list.length > 1) {
const d = document.createElement("button");
d.type = "button";
d.className = "wl-dot is-cluster";
d.style.left = pos.pct.toFixed(2) + "%";
d.style.top = LANES[pos.lane] + "%";
d.textContent = String(list.length);
d.setAttribute("aria-label", list.length + "건 · " + list[0].time + "~" + list[list.length - 1].time);
const ctip = function () {
if (window.V20 && V20.tipCluster) { V20.tipCluster(d, list); return; }
const r = d.getBoundingClientRect();
v14TipShow('<span class="tt-k">' + list.length + "건 · " + escHtml(list[0].time) + "~" + escHtml(list[list.length - 1].time) + "</span>"
+ list.map(function (x) { return escHtml(x.title); }).join(" · "), r.left + r.width / 2, r.top - 2);
};
d.addEventListener("pointerenter", ctip);
d.addEventListener("pointerleave", v14TipHide);
d.addEventListener("focus", ctip);
d.addEventListener("blur", v14TipHide);
d.addEventListener("click", function () { v14TipHide(); wlJump(list[list.length - 1].el); });
rail.appendChild(d);
return;
}
const e = list[0];
const d = document.createElement("button");
d.type = "button";
d.className = "wl-dot" + (e.cat === "publish" ? " is-publish" : e.cat === "seo" ? " is-seo" : "");
d.style.left = pos.pct.toFixed(2) + "%";
d.style.top = LANES[pos.lane] + "%";
d.setAttribute("aria-label", e.time + " " + e.title);
const tip = function () {
if (window.V20 && V20.tipOne) { V20.tipOne(d, e); return; }
const r = d.getBoundingClientRect();
const cat = e.cat === "publish" ? "신규 발행" : e.cat === "seo" ? "SEO·점검" : "수정·개선";
v14TipShow('<span class="tt-k">' + escHtml(e.time) + " · " + cat + "</span>" + escHtml(e.title), r.left + r.width / 2, r.top - 2);
};
d.addEventListener("pointerenter", tip);
d.addEventListener("pointerleave", v14TipHide);
d.addEventListener("focus", tip);
d.addEventListener("blur", v14TipHide);
d.addEventListener("click", function () { v14TipHide(); wlJump(e.el); });
rail.appendChild(d);
});

      // 지금 마커 — 오늘(또는 전체)에서만
if (isToday) {
const pct = Math.min(100, (nowMin / 1440) * 100);
const mk = document.createElement("span");
mk.className = "wl-rail-now" + (pct > 86 ? " is-edge" : "");
mk.style.left = pct.toFixed(2) + "%";
mk.setAttribute("data-lbl", "지금 " + wlHHMM(nowMin));
rail.appendChild(mk);
}
wlCatSync(shown);
try { wlTlSync(); } catch (e) { MC.warn("v14 타임라인 상태 실패:", e); }
}
    // 예약 루틴 상태 + 상태 바(지금·직전 완료·다음 예정) + 오늘 루틴 진행률.
    // 완료 판별: 제목·요약 키워드 + 예정 시각 전후 60분/180분 창 매칭(제목이 바뀌면 매칭이 빗나갈 수 있다).
function wlTlSync() {
const items = wlRoutineItems();
const sel = document.getElementById("wlDateSel");
const dv = sel ? sel.value : "all";
const now = kstNow();
const nowMin = now.getHours() * 60 + now.getMinutes();
const today = ymd(now);
const isToday = dv === "all" || dv === today;
const done = wlTodayEntries();

let next = null, dailyDone = 0, dailyTotal = 0;
items.forEach(function (li) {
const min = +li.dataset.tlMin;
const hold = li.dataset.tlHold === "1";
const keys = (li.dataset.tlKeys || "").split("|").filter(Boolean);
li.classList.remove("is-done", "is-now", "is-past", "is-future");
Array.prototype.forEach.call(li.querySelectorAll(".wl-tl-badge"), function (b) { b.remove(); });
const name = li.querySelector(".wl-tl-name");
if (name && !name.dataset.tlPlain) name.dataset.tlPlain = name.innerHTML;
if (name) name.innerHTML = name.dataset.tlPlain;
let hit = null;
if (!hold && isToday) hit = done.find(function (e) {
return e.min != null && e.min >= min - 60 && e.min <= min + 180 && keys.some(function (k) { return e.text.indexOf(k) !== -1; });
});
        // 시각 창을 놓친 루틴은 제목 키워드로도 확인한다(뮤즈가 계획과 다른 순서로 일해도 기록이 있으면 체크).
if (!hit && !hold && isToday && keys.length) hit = done.find(function (e) {
var t = String(e.title || "");
return keys.some(function (k) { return t.indexOf(k) !== -1; });
});
if (!hold) dailyTotal++;
if (hit) {
if (!hold) dailyDone++;
li.classList.add("is-done");
const b = document.createElement("span");
b.className = "wl-tl-badge wl-tl-badge-done";
b.textContent = "✓ 완료";
li.appendChild(b);
if (name) {
const a = document.createElement("a");
a.href = "javascript:void(0)";
a.innerHTML = name.innerHTML;
a.addEventListener("click", function (ev) { ev.preventDefault(); wlJump(hit.el); });
name.innerHTML = "";
name.appendChild(a);
}
} else if (!isToday) {
          /* 지난 기록일 — 시계 기준 상태는 의미가 없어 그대로 둔다 */
} else if (min <= nowMin) {
li.classList.add("is-past");
li.title = "아직 작업일지 기록이 없습니다";
const b = document.createElement("span");
b.className = "wl-tl-badge wl-tl-badge-miss";
b.textContent = "미기록";
li.appendChild(b);
} else {
li.classList.add("is-future");
}
if (!hold && isToday && !next && min > nowMin) next = { li: li, min: min };
});

      // 오늘 루틴 진행 바
const prog = document.getElementById("wlHubProg");
if (prog) prog.hidden = !isToday;
if (isToday) {
const fill = document.getElementById("wlHubProgFill");
const val = document.getElementById("wlHubProgVal");
const pct = dailyTotal ? Math.round((dailyDone / dailyTotal) * 100) : 0;
if (fill) fill.style.width = pct + "%";
if (val) val.textContent = dailyDone + "/" + dailyTotal + " · " + pct + "%";
}

      // 상태 바 — 지금 / 직전 완료 / 다음 예정
const cellNow = document.getElementById("wlNowCellNow");
const kNow = document.getElementById("wlNowK");
const tEl = document.getElementById("wlNowT");
const dK = document.getElementById("wlNowDoneK"), dEl = document.getElementById("wlNowDone");
const nK = document.getElementById("wlNowNextK"), nEl = document.getElementById("wlNowNext");
const nm = function (li) { return ((li.querySelector(".wl-tl-name") || {}).textContent || "").replace(/\s+/g, " ").trim(); };
if (isToday) {
if (cellNow) cellNow.classList.add("is-live");
if (kNow) kNow.textContent = "지금";
if (tEl) tEl.textContent = wlHHMM(nowMin);
if (dK) dK.textContent = "직전 완료";
const last = done.length ? done[done.length - 1] : null;
if (dEl) dEl.innerHTML = last && last.min != null
? "<b>" + wlHHMM(last.min) + "</b> " + escHtml(last.title)
: "오늘 기록 없음";
if (nK) nK.textContent = "다음 예정";
if (nEl) nEl.innerHTML = next
? "<b>" + wlHHMM(next.min) + "</b> " + escHtml(nm(next.li))
: "오늘 루틴 종료 · 내일 08:08 아침 발행";
} else {
        // 지난 기록일 — 시계 대신 그날의 기록 요약
const dayEntries = Array.prototype.slice.call(document.querySelectorAll('#worklogView [data-wl-date="' + dv + '"] .wl-entry'))
.filter(function (en) { return en.style.display !== "none"; });
const mins = dayEntries.map(function (en) {
const m = (((en.querySelector(".wl-time") || {}).textContent || "").match(/(\d{1,2}):(\d{2})/));
return m ? (+m[1]) * 60 + (+m[2]) : null;
}).filter(function (v) { return v != null; });
const lastEn = dayEntries[dayEntries.length - 1];
if (cellNow) cellNow.classList.remove("is-live");
if (kNow) kNow.textContent = "기록일";
if (tEl) tEl.textContent = dv.slice(5).replace("-", ".");
if (dK) dK.textContent = "마지막 완료";
if (dEl) dEl.innerHTML = lastEn
? "<b>" + (((lastEn.querySelector(".wl-time") || {}).textContent || "").trim().slice(0, 5)) + "</b> " + escHtml(((lastEn.querySelector(".wl-title") || {}).textContent || "").trim())
: "기록 없음";
if (nK) nK.textContent = "총 작업";
if (nEl) nEl.innerHTML = dayEntries.length
? "<b>" + dayEntries.length + "건</b> · " + wlHHMM(Math.min.apply(null, mins)) + "~" + wlHHMM(Math.max.apply(null, mins))
: "-";
}
}
function wlCatSync(list) {
if (!list || typeof list.forEach !== "function") return;
const bar = document.getElementById("wlCatBar");
const leg = document.getElementById("wlCatLegend");
if (!bar || !leg) return;
const cnt = { publish: 0, improve: 0, seo: 0 };
list.forEach(function (e) { cnt[e.cat] = (cnt[e.cat] || 0) + 1; });
const total = list.length || 1;
bar.innerHTML = V14_CAT.map(function (c) {
const w = (cnt[c[0]] / total) * 100;
return '<i class="' + c[2] + '" style="width:' + w.toFixed(1) + '%"></i>';
}).join("");
leg.innerHTML = V14_CAT.map(function (c) {
const pc = Math.round((cnt[c[0]] / total) * 100);
return '<span class="it"><i style="background:' + c[3] + '"></i>' + c[1] +
          ' <b class="odo" data-cat="' + c[0] + '"></b><span class="pct">' + pc + "%</span></span>";
}).join("") + '<span class="it is-total">총 <b>' + list.length + "건</b></span>";
V14_CAT.forEach(function (c) {
const b = leg.querySelector('[data-cat="' + c[0] + '"]');
if (!b) return;
const num = cnt[c[0]] || 0;
const prev = V14.wlPrev[c[0]] == null ? num : V14.wlPrev[c[0]];
odoLoop(b, num, prev, 0);
V14.wlPrev[c[0]] = num;
});
}
function wlOpsStart() {
const view = document.getElementById("worklogView");
if (!view) return;
const tgl = document.getElementById("wlRtToggle");
const rt = document.getElementById("wlRt");
if (tgl && rt && !tgl.__wlBound) {
tgl.__wlBound = true;
const KEY = "money.wl.routine";
try { if (MC.store.get(KEY) === "1") { rt.hidden = false; tgl.setAttribute("aria-expanded", "true"); } } catch (e) { MC.warn("tab-worklog.js:448 wlOpsStart", e); }
tgl.addEventListener("click", function () {
const open = tgl.getAttribute("aria-expanded") === "true";
tgl.setAttribute("aria-expanded", open ? "false" : "true");
rt.hidden = open;
try { MC.store.set(KEY, open ? "0" : "1"); } catch (e) { MC.warn("tab-worklog.js:453 wlOpsStart", e); }
});
}
const cnt = document.getElementById("wlRtCount");
if (cnt) cnt.textContent = document.querySelectorAll("#wlRt li").length + "건";
const sel = document.getElementById("wlDateSel");
if (sel && !sel.__wlBound) {
sel.__wlBound = true;
sel.addEventListener("change", function () { setTimeout(wlOpsSync, 0); });
}
wlOpsSync();
if (!wlOpsStart.__tlTimer) wlOpsStart.__tlTimer = MC.every("wlTl", 60000, wlOpsSync);
}

/* ══════════════════════════════════════════════════════════════════
   v20 (2026-12-14) — 방글이 작업일지 · 컨트롤 타워
   ① 히어로: LIVE 펄스 · 다음 루틴 1초 카운트다운 · KPI 4열
   ② 24시간 리본: 존 배경 · 지금 펄스 · 플로팅 프리뷰 카드
   ③ 날짜별 상세: 세로 타임라인 스레드 + 카테고리 필 + 자세히 토글
   ④ 활동 잔디(날짜 × 시간대)

   원칙: 뮤즈 AI 가 쓰는 .wl-entry 원문은 읽기만 한다.
        노드를 옮겨 감쌀 뿐 텍스트·링크·개수를 바꾸지 않는다(값은 그대로).
   ══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";
var V20 = window.V20 = window.V20 || {};
var doc = document;

  /* ── 도구 ─────────────────────────────────────────────────── */
function $(id) { return doc.getElementById(id); }
function all(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }
function esc(s) {
return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
});
}
function nfmt(v) { return (Number(v) || 0).toLocaleString("ko-KR"); }
function pad2(n) { return String(n).padStart(2, "0"); }
function hhmm(min) { min = ((min % 1440) + 1440) % 1440; return pad2(Math.floor(min / 60)) + ":" + pad2(min % 60); }
function nowKst() { return typeof kstNow === "function" ? kstNow() : new Date(); }
function todayStr() { var d = nowKst(); return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
function motion() {
return !doc.documentElement.classList.contains("no-motion")
&& !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}
var CATLAB = { publish: "신규 발행", improve: "수정·개선", seo: "SEO·점검" };
var CATCLS = { publish: "is-pub", improve: "is-imp", seo: "is-seo" };

  /* ══════════════════════════════════════════════════════════
     ① 히어로 — 컨트롤 타워
     ══════════════════════════════════════════════════════════ */
var TOWER = { built: false, seo: null, seoAsked: false, cdTimer: null };

function towerBuild() {
var view = $("worklogView");
if (!view || TOWER.built || $("wlTower")) return;
var sec = doc.createElement("section");
sec.className = "panel";
sec.id = "wlTower";
sec.setAttribute("aria-label", "방글이 컨트롤 타워");
sec.innerHTML =
      '<div class="tw-head">' +
        '<span class="tw-live"><i class="tw-pulse" aria-hidden="true"></i>뮤즈 AI 가동 중</span>' +
        '<span class="tw-sub">스테이앤플랜 · SEO 자동화</span>' +
        '<span class="tw-meta" id="twMeta">—</span>' +
      '</div>' +
      '<div class="tw-clock">' +
        '<div class="tw-clock-l">' +
          '<span class="tw-k">다음 루틴까지</span>' +
          '<b class="tw-cd" id="twCd">--:--:--</b>' +
        '</div>' +
        '<div class="tw-next">' +
          '<span class="tw-next-t" id="twNextT">—</span>' +
          '<span class="tw-next-s" id="twNextS">예약 루틴을 읽는 중</span>' +
        '</div>' +
        '<div class="tw-up" id="twUp" aria-label="이어지는 루틴"></div>' +
      '</div>' +
      '<div class="tw-kpis" id="twKpis"></div>';
sec.classList.add("is-in");   // js-reveal 은 로드 시점의 .panel 만 관찰한다 — 새 카드는 바로 보이게
view.insertBefore(sec, view.firstChild);
TOWER.built = true;
kpiPaint();
towerTick();
if (!TOWER.cdTimer) {
TOWER.cdTimer = MC.every("towerTick", 1000, towerTick);
}
}

  // 미니 스파크라인 — 값이 평평해도 min/max 로 늘려 '방향'만 보여준다(수치 사칭 없음, 툴팁에 출처).
function sparkSvg(vals, label) {
var v = vals.filter(function (x) { return x != null && !isNaN(x); });
if (v.length < 3) return "";
var W = 300, H = 26, min = Math.min.apply(null, v), max = Math.max.apply(null, v), rng = (max - min) || 1;
var pts = v.map(function (x, i) {
return [(i / (v.length - 1)) * (W - 4) + 2, H - 3 - ((x - min) / rng) * (H - 6)];
});
var d = pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" ");
var last = pts[pts.length - 1];
return '<svg class="tw-spark" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none" role="img" aria-label="' + esc(label) + '">' +
      '<title>' + esc(label) + "</title>" +
      '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<circle cx="' + last[0].toFixed(1) + '" cy="' + last[1].toFixed(1) + '" r="2.2" fill="currentColor"/></svg>';
}

function kpiPaint() {
var host = $("twKpis");
if (!host) return;
var done = dayStats();
var d = TOWER.seo;
var cell = function (k, v, small, s, meter, cls, spark) {
return '<div class="tw-kpi">' +
        '<span class="tw-kpi-k">' + esc(k) + '</span>' +
        '<span class="tw-kpi-v">' + v + (small ? '<small>' + esc(small) + '</small>' : '') + '</span>' +
(spark || '') +
        '<span class="tw-kpi-s">' + s + '</span>' +
(meter == null ? '' : '<span class="tw-meter ' + (cls || '') + '"><i style="width:' + Math.max(0, Math.min(100, meter)) + '%"></i></span>') +
        '</div>';
};

var c1, c2, c3, c4 = cell(
      "오늘 작업 완료율",
done.total ? done.done + "/" + done.total : "—",
done.total ? Math.round((done.done / done.total) * 100) + "%" : "",
done.total
? (done.done === done.total ? "기록 " + done.total + "건 전부 완료" : "기록 " + done.total + "건 중 " + done.done + "건 완료") +
(done.last ? " · 마지막 " + done.last : "")
: "오늘 기록 없음",
done.total ? (done.done / done.total) * 100 : 0,
done.total && done.done === done.total ? "is-ok" : ""
);

if (!d) {
var why = TOWER.fail ? "seo.json 읽기 실패 · 잠시 후 다시 시도" : "SEO 데이터 확인 중";
c1 = cell("애드센스 일 목표", "$—", "", why, null);
c2 = cell("누적 발행 글", "—", "건", why, null);
c3 = cell("3포털 색인율", "—", "%", why, null);
} else {
var goal = (d.goal || {}).daily_adsense_usd || 100;
var pvGoal = (d.goal || {}).target_daily_pv || 0;
var g = (d.portals || {}).google || {}, n = (d.portals || {}).naver || {};
var nClicks = Number(n.clicks) || 0;
var pvDay = pvGoal ? Math.round((Number(n.impressions) || 0) / 30) : 0;
var hist = (d.history || []).slice(-14);
var clicks = hist.map(function (h) { return Number(h.n_clicks) || 0; });
c1 = cell(
        "애드센스 일 목표",
        "$0",
        "/ $" + nfmt(goal),
        "심사 대기 · 30일 클릭 <b>" + nfmt(nClicks) + "</b>" + (pvDay ? " · 일 노출 <b>" + nfmt(pvDay) + "</b>" : ""),
null, "",
sparkSvg(clicks, "네이버 30일 클릭(롤링) 추이 · seo.json 최근 " + hist.length + "일 기록")
);

var posts = Number(d.total_posts) || 0;
var h = (d.history || []).slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
var prev = h.length > 1 ? Number(h[h.length - 2].posts) || posts : null;
var w7 = h.length > 7 ? Number(h[h.length - 8].posts) || posts : null;
var bits = [];
if (prev != null) bits.push("어제 " + (posts - prev >= 0 ? "+" : "−") + nfmt(Math.abs(posts - prev)) + "건");
if (w7 != null) bits.push("최근 7일 +" + nfmt(posts - w7) + "건");
var postSeries = hist.map(function (h) { return Number(h.posts) || 0; });
c2 = cell("누적 발행 글", nfmt(posts), "건",
bits.length ? bits.join(" · ") : "색인 대기 " + nfmt(Number(d.total_pages) || 0) + "p", null, "",
sparkSvg(postSeries, "발행 글 수 추이 · seo.json 최근 " + hist.length + "일 기록"));

var rows = d.portal_index_table || [];
var rate = function (name) {
var r = rows.filter(function (x) { return String(x.portal || "").toLowerCase().indexOf(name) === 0; })[0];
if (!r) return null;
var v = parseFloat(String(r.rate).replace(/[^\d.]/g, ""));
return isNaN(v) ? null : v;
};
var rg = rate("goog"), rn = rate("naver"), rd = rate("daum");
var vals = [rg, rn, rd].filter(function (v) { return v != null; });
var avg = vals.length ? vals.reduce(function (a, b) { return a + b; }, 0) / vals.length : null;
c3 = cell(
        "3포털 색인율",
avg == null ? "—" : avg.toFixed(1),
        "%",
        "구글 <b>" + (rg == null ? "—" : Math.round(rg)) + "</b> · 네이버 <b>" + (rn == null ? "—" : Math.round(rn)) +
          "</b> · 다음 <b>" + (rd == null ? "—" : Math.round(rd)) + "</b>",
avg, "is-ok"
);
}
host.innerHTML = c1 + c2 + c3 + c4;
}

  // seo.json 은 570KB — 한 번만, 실패하면 60초를 두고 다시 시도한다(옵저버가 도는 동안 요청 폭주 금지).
function loadSeo20() {
if (TOWER.seo) return Promise.resolve(TOWER.seo);
if (TOWER.busy) return Promise.resolve(null);
if (TOWER.lastTry && Date.now() - TOWER.lastTry < 60000) return Promise.resolve(null);
TOWER.busy = true;
TOWER.lastTry = Date.now();
return fetch("./seo.json?t=" + TOWER.lastTry)
.then(function (r) { return r.json(); })
.then(function (d) { TOWER.seo = d; TOWER.fail = false; TOWER.busy = false; kpiPaint(); return d; },
function () { TOWER.fail = true; TOWER.busy = false; kpiPaint(); return null; });
}

function dayStats() {
var t = todayStr();
var sec = doc.querySelector('#worklogView [data-wl-date="' + t + '"]');
if (!sec) return { total: 0, done: 0, last: "" };
var ens = all(".wl-entry", sec);
var done = ens.filter(function (en) {
var b = en.querySelector(".badge");
return b && /완료/.test(b.textContent || "");
}).length;
var mins = ens.map(function (en) {
var m = ((en.querySelector(".wl-time") || {}).textContent || "").match(/(\d{1,2}):(\d{2})/);
return m ? (+m[1]) * 60 + (+m[2]) : null;
}).filter(function (v) { return v != null; });
return {
total: ens.length,
done: done,
last: mins.length ? hhmm(Math.max.apply(null, mins)) : ""
};
}

function routines() {
return all('#wlRt li[data-tl-min]')
.filter(function (li) { return li.getAttribute("data-tl-hold") !== "1"; })
.map(function (li) {
return {
min: +li.getAttribute("data-tl-min"),
name: ((li.querySelector(".wl-tl-name") || {}).textContent || "").replace(/\s+/g, " ").trim(),
done: li.classList.contains("is-done"),
el: li
};
})
.sort(function (a, b) { return a.min - b.min; });
}

function relText(sec) {
var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
if (h >= 1) return h + "시간 " + m + "분 후";
if (m >= 1) return m + "분 후";
return "곧 시작";
}

function towerVisible() {
var v = $("worklogView");
return !!v && v.style.display !== "none";
}

  // 이어지는 루틴 2건 — 히어로 오른쪽 빈 자리를 '다음에 무엇이 오는지'로 채운다.
function paintUpcoming(list, nx, sec) {
var box = $("twUp");
if (!box) return;
var rest = list.filter(function (r) { return r.min * 60 > sec && r.min !== (nx.min % 1440); }).slice(0, 2);
if (!rest.length) { box.innerHTML = ""; return; }
box.innerHTML = '<span class="tw-up-k">이어서</span><span class="tw-up-i">' + rest.map(function (r) {
return '<span class="tw-up-i"><b>' + hhmm(r.min) + "</b>" + esc(r.name) + "</span>";
}).join("") + "</span>";
}

function towerTick() {
var cd = $("twCd");
if (!cd) return;
if (!towerVisible()) return;
var d = nowKst();
var sec = d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds();
var list = routines();
var nx = null, tomorrow = false;
for (var i = 0; i < list.length; i++) { if (list[i].min * 60 > sec) { nx = list[i]; break; } }
if (!nx && list.length) { nx = { min: list[0].min + 1440, name: list[0].name, done: false }; tomorrow = true; }
if (nx) {
var left = Math.max(0, nx.min * 60 - sec);
cd.textContent = pad2(Math.floor(left / 3600)) + ":" + pad2(Math.floor((left % 3600) / 60)) + ":" + pad2(left % 60);
cd.classList.toggle("is-soon", left <= 600);
var t = $("twNextT");
if (t) t.innerHTML = '<span class="tw-next-time">' + (tomorrow ? "내일 " : "") + hhmm(nx.min) + "</span>" + esc(nx.name);
var s = $("twNextS");
if (s) {
var dn = list.filter(function (r) { return r.done; }).length;
s.textContent = relText(left) + " · 예약 루틴 " + list.length + "건 중 " + dn + "건 체크";
}
paintUpcoming(list, nx, sec);
}
var meta = $("twMeta");
if (meta) {
var st = dayStats();
meta.innerHTML = "오늘 <b>" + st.total + "건</b> · 완료 <b>" + st.done + "</b>" +
(st.last ? " · 마지막 <b>" + st.last + "</b>" : "");
}
}

  /* ══════════════════════════════════════════════════════════
     ② 리본 — 존 · 프리뷰 카드
     ══════════════════════════════════════════════════════════ */
function zonesBuild() {
var rail = $("wlRail");
if (!rail) return;
if (!rail.querySelector(".tw-zones")) {
var z = doc.createElement("div");
z.className = "tw-zones";
z.setAttribute("aria-hidden", "true");
z.innerHTML = '<span class="tw-zone"></span><span class="tw-zone"></span><span class="tw-zone"></span><span class="tw-zone"></span>';
rail.insertBefore(z, rail.firstChild);
}
if (!rail.previousElementSibling || !rail.previousElementSibling.classList.contains("tw-zlbl")) {
var lbl = doc.createElement("div");
lbl.className = "tw-zlbl";
lbl.setAttribute("aria-hidden", "true");
lbl.innerHTML = "<span>새벽</span><span>아침</span><span>오후</span><span>저녁</span>";
rail.parentNode.insertBefore(lbl, rail);
}
}

var PREV = null;
function prevBox() {
if (!PREV) {
PREV = doc.createElement("div");
PREV.className = "tw-prev";
PREV.setAttribute("role", "tooltip");
doc.body.appendChild(PREV);
}
return PREV;
}
function prevShow(html, el) {
if (!el) return;
var box = prevBox();
box.innerHTML = html;
box.classList.add("on");
var r = el.getBoundingClientRect();
var w = box.offsetWidth, h = box.offsetHeight;
var left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
var top = r.top - h - 10;
if (top < 8) top = r.bottom + 12;
box.style.left = Math.round(left) + "px";
box.style.top = Math.round(top) + "px";
}
function prevHide() { if (PREV) PREV.classList.remove("on"); }

function pillOf(cat) {
return '<span class="tw-pill ' + (CATCLS[cat] || CATCLS.improve) + '">' + esc(CATLAB[cat] || CATLAB.improve) + "</span>";
}

V20.tipOne = function (el, e) {
prevShow(
      '<div class="tw-prev-head">' + pillOf(e.cat) + '<span class="tw-prev-t">' + esc(e.time) + "</span>" +
      '<span class="tw-prev-b">기록</span></div>' +
      '<div class="tw-prev-tt">' + esc(e.title) + "</div>" +
      '<div class="tw-prev-h">눌러서 이 기록으로 이동</div>', el);
};
V20.tipCluster = function (el, list) {
var first = list[0], last = list[list.length - 1];
prevShow(
      '<div class="tw-prev-head"><span class="tw-prev-t">' + esc(first.time) + "~" + esc(last.time) + "</span>" +
      '<span class="tw-prev-b">' + list.length + "건</span></div>" +
      '<div class="tw-prev-tt">' + esc(list.map(function (x) { return x.title; }).join(" · ")) + "</div>" +
      '<div class="tw-prev-h">눌러서 마지막 기록으로 이동</div>', el);
};
V20.tipPlan = function (el, min, name, past) {
prevShow(
      '<div class="tw-prev-head"><span class="tw-pill is-imp">예약</span><span class="tw-prev-t">' + hhmm(min) + "</span>" +
      '<span class="tw-prev-b">' + (past ? "지남" : "예정") + "</span></div>" +
      '<div class="tw-prev-tt">' + esc(name) + "</div>" +
      '<div class="tw-prev-h">' + (past ? "예약 시각이 지났지만 기록이 없습니다" : "아직 오지 않은 루틴입니다") + "</div>", el);
};
V20.tipHide = prevHide;

  // 기존 툴팁 숨김(포인터 이탈·blur)도 같이 처리한다.
if (typeof window.v14TipHide === "function") {
var baseHide = window.v14TipHide;
window.v14TipHide = function () { prevHide(); return baseHide.apply(this, arguments); };
}

  /* ══════════════════════════════════════════════════════════
     ③ 날짜별 상세 — 세로 타임라인 스레드
     ══════════════════════════════════════════════════════════ */
function labelLi(li) {
if (li.getAttribute("data-tw-k")) return;
var f = li.firstChild;
if (!f || f.nodeType !== 3) return;
var m = f.nodeValue.match(/^([^\s—][^—]{0,14})\s+—\s+/);
if (!m) return;
li.setAttribute("data-tw-k", "1");
var label = m[1].trim();
var rest = f.nodeValue.slice(m[0].length);
var b = doc.createElement("b");
b.className = "tw-li-k";
b.textContent = label;
li.insertBefore(b, f);
f.nodeValue = " — " + rest;
}

function prepUl(ul, en) {
var lis = Array.prototype.slice.call(ul.children).filter(function (x) { return x.tagName === "LI"; });
lis.forEach(labelLi);
if (lis.length <= 2 || ul.getAttribute("data-tw-fold")) return;
ul.setAttribute("data-tw-fold", "1");
ul.classList.add("is-fold");
var btn = doc.createElement("button");
btn.type = "button";
btn.className = "tw-more";
btn.setAttribute("aria-expanded", "false");
btn.innerHTML = "<span>자세히</span><em>" + lis.length + "개 항목</em><i aria-hidden=\"true\"></i>";
btn.addEventListener("click", function () {
var open = !ul.classList.toggle("is-fold");
btn.setAttribute("aria-expanded", String(open));
btn.querySelector("span").textContent = open ? "접기" : "자세히";
btn.querySelector("em").textContent = open ? "" : lis.length + "개 항목";
btn.classList.toggle("is-open", open);
});
ul.parentNode.insertBefore(btn, ul.nextSibling);
}

function twOne(en) {
if (en.getAttribute("data-tw") === "1") return;
var title = en.querySelector(".wl-title");
var sum = en.querySelector(".wl-sum");
var metaEl = en.querySelector(".wl-meta");
var timeEl = en.querySelector(".wl-time");
var head = en.querySelector(".wl-head");
var ul = en.querySelector(".wl-ul");   // 본문을 옮기기 전에 잡아 둔다
var cat = "improve";
try {
if (typeof wlClassify === "function") cat = wlClassify(title ? title.textContent : "", sum ? sum.textContent : "");
} catch (e) { MC.warn("tab-worklog.js:874 twOne", e); }

var rail = doc.createElement("div");
rail.className = "tw-rail";
if (timeEl) {
rail.appendChild(timeEl);
if (metaEl && !metaEl.children.length) metaEl.remove();
} else {
rail.innerHTML = '<span class="wl-time">—</span>';
}

var spine = doc.createElement("span");
spine.className = "tw-spine";
var dot = doc.createElement("i");
dot.className = "tw-dot";
dot.setAttribute("aria-hidden", "true");
spine.appendChild(dot);

var body = doc.createElement("div");
body.className = "tw-body";
Array.prototype.slice.call(en.children).forEach(function (ch) {
if (ch !== rail && ch !== spine) body.appendChild(ch);
});

if (head && !head.querySelector(".tw-pill")) {
var pill = doc.createElement("span");
pill.className = "tw-pill " + (CATCLS[cat] || CATCLS.improve);
pill.textContent = CATLAB[cat] || CATLAB.improve;
head.appendChild(pill);
}
if (ul) prepUl(ul, en);

en.setAttribute("data-tw", "1");
en.setAttribute("data-cat", cat);
en.appendChild(rail);
en.appendChild(spine);
en.appendChild(body);
}

function threadify() {
var view = $("worklogView");
if (!view) return;
all(".wl-entry", view).forEach(function (en) {
      // 뮤즈가 원문을 통째로 다시 쓴 경우 — 감싼 틀이 사라졌으면 표시를 지우고 다시 감싼다.
if (en.getAttribute("data-tw") === "1" && !en.querySelector(".tw-body")) en.removeAttribute("data-tw");
twOne(en);
});
foldAllBtn();
}

function foldAllBtn() {
var row = doc.querySelector("#wlTools .wl-tool-row");
if (!row || $("twFoldAll")) return;
var b = doc.createElement("button");
b.type = "button";
b.id = "twFoldAll";
b.className = "tw-foldall";
b.textContent = "모두 펼치기";
b.addEventListener("click", function () {
var opened = b.getAttribute("data-open") === "1";
all("#worklogView .wl-ul[data-tw-fold]").forEach(function (ul) {
ul.classList.toggle("is-fold", opened);
var btn = ul.nextElementSibling;
if (btn && btn.classList.contains("tw-more")) {
btn.setAttribute("aria-expanded", String(!opened));
btn.querySelector("span").textContent = opened ? "자세히" : "접기";
btn.querySelector("em").textContent = opened ? (ul.children.length) + "개 항목" : "";
}
});
b.setAttribute("data-open", opened ? "0" : "1");
b.textContent = opened ? "모두 펼치기" : "모두 접기";
});
row.appendChild(b);
}

  /* ══════════════════════════════════════════════════════════
     ④ 활동 잔디 — 날짜 × 시간대
     ══════════════════════════════════════════════════════════ */
var BANDS = [
{ k: "새벽", a: 0, b: 6 }, { k: "아침", a: 6, b: 10 }, { k: "오전", a: 10, b: 13 },
{ k: "오후", a: 13, b: 18 }, { k: "저녁", a: 18, b: 22 }, { k: "밤", a: 22, b: 24 }
];
var RHY = { sig: "" };

function rhythmHost() {
var host = $("wlRhythm");
if (host) return host;
var tools = $("wlTools");
var anchor = tools || doc.querySelector("#wlPanel .wl-date-row");
if (!anchor || !anchor.parentNode) return null;
host = doc.createElement("div");
host.id = "wlRhythm";
anchor.parentNode.insertBefore(host, anchor.nextSibling);
return host;
}

function level(n) { return n <= 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 5 ? 3 : 4; }

function rhythm() {
var view = $("worklogView");
if (!view) return;
var secs = all("[data-wl-date]", view).filter(function (s) { return s.classList.contains("panel") && s.querySelector(".wl-entry"); });
if (!secs.length) return;
var rows = secs.map(function (s) {
var date = s.getAttribute("data-wl-date");
var cells = BANDS.map(function () { return 0; });
var n = 0;
all(".wl-entry .wl-time", s).forEach(function (t) {
var m = (t.textContent || "").match(/(\d{1,2}):(\d{2})/);
if (!m) return;
var min = (+m[1]) * 60 + (+m[2]);
n++;
for (var i = 0; i < BANDS.length; i++) {
if (min >= BANDS[i].a * 60 && min < BANDS[i].b * 60) { cells[i]++; break; }
}
});
return { date: date, cells: cells, n: n };
}).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }).slice(0, 5).reverse();

var sig = rows.map(function (r) { return r.date + ":" + r.cells.join(","); }).join("|");
if (sig === RHY.sig) return;
RHY.sig = sig;

var host = rhythmHost();
if (!host) return;
var total = rows.reduce(function (a, r) { return a + r.n; }, 0);
var bandTot = BANDS.map(function (_, i) { return rows.reduce(function (a, r) { return a + r.cells[i]; }, 0); });
var peak = 0;
bandTot.forEach(function (v, i) { if (v > bandTot[peak]) peak = i; });
var today = todayStr();

var html = '<div class="tw-rh-head">' +
      '<span class="tw-rh-t">활동 잔디</span>' +
      '<span class="tw-rh-meta">최근 ' + rows.length + '일 <b>' + total + "건</b></span>" +
      '<span class="tw-rh-leg">적음 <i style="background:var(--surface);border:1px solid var(--line)"></i>' +
        '<i style="background:color-mix(in srgb,var(--accent) 16%,var(--surface))"></i>' +
        '<i style="background:color-mix(in srgb,var(--accent) 40%,var(--surface))"></i>' +
        '<i style="background:color-mix(in srgb,var(--accent) 64%,var(--surface))"></i>' +
        '<i style="background:color-mix(in srgb,var(--accent) 82%,var(--surface))"></i> 많음</span>' +
      "</div><div class=\"tw-grass\">" +
      '<span class="gh"></span>' + BANDS.map(function (b) { return '<span class="gh">' + b.k + "</span>"; }).join("") +
      '<span class="gh is-tot">합계</span>';
rows.forEach(function (r) {
html += '<span class="tw-gd' + (r.date === today ? " is-today" : "") + '">' + r.date.slice(5) + "</span>";
r.cells.forEach(function (c, i) {
var lv = level(c);
html += '<span class="tw-cell' + (c ? "" : " is-zero") + '" data-lv="' + lv + '" title="' +
esc(r.date + " " + BANDS[i].k + " · " + c + "건") + '" aria-label="' + esc(r.date + " " + BANDS[i].k + " " + c + "건") + '"></span>';
});
html += '<span class="tw-tot">' + r.n + "</span>";
});
html += "</div>";
html += '<div class="tw-rh-note">가장 활발한 시간대 <b>' + BANDS[peak].k + " " + BANDS[peak].a + "~" + BANDS[peak].b + "시 · " + bandTot[peak] +
      "건</b> · 기록 시각 기준(분 단위), 최근 5일 합계 " + total + "건.</div>";
host.innerHTML = html;
}

  /* ══════════════════════════════════════════════════════════
     부팅 · 갱신
     ══════════════════════════════════════════════════════════ */
var pending = null;
function refreshAll() {
towerBuild();
zonesBuild();
threadify();
rhythm();
towerTick();
    // seo.json(570KB)은 작업일지 탭을 실제로 열었을 때만 읽는다 — 첫 화면 로딩을 무겁게 하지 않는다.
if (towerVisible()) loadSeo20();
}
function scheduleRefresh() {
if (pending) return;
pending = setTimeout(function () { pending = null; refreshAll(); }, 260);
}

function bootV20() {
refreshAll();
    // 탭을 열 때마다(값이 바뀌었을 수 있으므로) 다시 맞춘다.
var baseSetMode = window.setMode;
if (typeof baseSetMode === "function" && !baseSetMode.__v20) {
window.setMode = function (mode) {
var r = baseSetMode.apply(this, arguments);
if (mode === "worklog") setTimeout(refreshAll, 30);
return r;
};
window.setMode.__v20 = true;
}
var view = $("worklogView");
if (view && window.MutationObserver && !view.__v20mo) {
      // 내가 그린 노드(히어로 카운트다운·잔디)의 초 단위 갱신으로 다시 전체를 훑지 않는다.
view.__v20mo = new MutationObserver(function (muts) {
var outer = muts.some(function (m) {
if (m.type !== "childList") return false;
var t = m.target;
return !(t.closest && (t.closest("#wlTower") || t.closest("#wlRhythm")));
});
if (outer) scheduleRefresh();
});
view.__v20mo.observe(view, { childList: true, subtree: true });
}
var sel = $("wlDateSel");
if (sel && !sel.__v20) {
sel.__v20 = true;
sel.addEventListener("change", function () { setTimeout(refreshAll, 40); });
}
    // 리본의 점·예약 링은 60초마다 다시 그려지므로 존이 지워지지 않았는지 확인한다.
MC.every("wlZones", 30000, function () { if (!$("wlRail") || !doc.querySelector("#wlRail .tw-zones")) zonesBuild(); });
}

V20.refresh = refreshAll;
V20.towerTick = towerTick;
MC.registerBoot("v20", bootV20, 60);
})();
  /* v61 청크 시작 — 작업일지 탭 진입 시: 최근 2일 데이터를 먼저 받은 뒤 그린다 */
(function () {
var run = function () {
try { wlToolsStart(); } catch (e) { MC.warn("wl init tools", e); }
try { wlOpsStart(); } catch (e) { MC.warn("wl init ops", e); }
try { wlCatSync(wlOpsEntries()); } catch (e) { MC.warn("wl init cat", e); }
};
if (typeof loadWorklog === "function") Promise.resolve(loadWorklog()).then(run, run); else run();
})();

})(window.MoneyCore);

/* ═══ v61 extras · tab-worklog — 80~81 작업일지 성과 타임라인 · 터치 툴팁 ═══ */
(function () {
  var MC = window.MoneyCore;
  if (!MC || window.__v61Wl) return; window.__v61Wl = true;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return MC.esc(s); };
  function host() { var v = $("worklogView"); if (!v) return null; var h = $("v61WlHost"); if (!h) { h = document.createElement("div"); h.id = "v61WlHost"; v.appendChild(h); } return h; }
  function card(id, title, kicker, html) {
    var el = $(id);
    if (!el) { el = document.createElement("section"); el.className = "panel v61-card"; el.id = id; el.innerHTML = '<div class="sec-head"><span class="sec-title">' + esc(title) + (kicker ? ' <span class="sec-title-k">' + esc(kicker) + '</span>' : '') + '</span></div><div class="v61-body" id="' + id + 'Body"></div>'; var h = host(); if (h) h.appendChild(el); }
    var b = $(id + "Body"); if (b) b.innerHTML = html; return el;
  }
  function wlDays() { try { var d = ((typeof WL_DATA!=="undefined"?WL_DATA:null) && WL_DATA.days) || []; return d.slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); }); } catch (e) { MC.warn("wlDays", e); return []; } }
  /* #80 방글이 작업일지 성과 타임라인 — 작업일지 ↔ SEO 발행 연결 */
  function r80() {
    var days = wlDays(); if (!days.length) { card("v61WlPerf", "방글이 작업일지 성과 타임라인", "작업일지 ↔ SEO 발행", '<div class="v61-note">작업일지 데이터를 불러오는 중입니다.</div>'); return; }
    var sd = null; try { sd = (typeof seoData !== "undefined") ? seoData : null; } catch (e) { sd = null; }
    var hist = []; try { hist = (sd && sd.history) || window.__v61SeoHist || []; } catch (e) { MC.warn("seo hist", e); }
    // v66 — 작업일지를 바로 열면 seoData 가 아직 없어 막대가 통째로 비던 것: seo.json 의 history 만 따로 받아 온다.
    if (!(sd && sd.history) && !window.__v61SeoHist && !window.__v61SeoFetch) {
      window.__v61SeoFetch = true;
      fetch("./seo.json?t=" + Date.now(), { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { if (j && Array.isArray(j.history)) { window.__v61SeoHist = j.history; window.__v61WlStamp = ""; } })
        .catch(function (e) { MC.warn("v61 seo hist fetch", e); });
    }
    var byDate = {}; hist.forEach(function (h) { byDate[h.date] = h; });
    var rows = days.slice(-10).map(function (d) {
      var html = String(d.html || ""); var entries = (html.match(/class="wl-entry/g) || []).length;
      var h = byDate[d.date]; var gi = h ? h.g_indexed : null;
      return '<li><b>' + esc(String(d.date).slice(5)) + '</b> 작업 <b>' + entries + '건</b>' + (gi != null ? ' · 구글 색인 ' + gi : '') + '</li>';
    }).join("");
    var line = []; for (var i = 1; i < hist.length; i++) { if (hist[i].g_indexed == null || hist[i - 1].g_indexed == null) continue; line.push((Number(hist[i].g_indexed) - Number(hist[i - 1].g_indexed))); }
    var bars = line.slice(-10).map(function (v, i) { var hi = hist[hist.length - line.slice(-10).length + i] || {}; return '<div class="v61-bar-item" title="' + esc(String(hi.date || "")) + ' 구글 색인 증감 ' + (v >= 0 ? "+" : "") + v + '"><i class="' + (v > 0 ? "up" : v < 0 ? "off" : "on") + '" style="height:' + Math.max(4, Math.min(44, Math.abs(v) * 8 + 6)) + 'px"></i><span>' + esc(String(hi.date || "").slice(5)) + '</span></div>'; }).join("");
    // 색인 증감 기록이 없으면 빈 막대 상자(64px)를 그리지 않고 안내 문구만 깔끔하게 남긴다.
    var barsHtml = bars ? '<div class="v61-bars">' + bars + '</div><div class="v61-note">막대 = 전일 대비 구글 색인 증감 · 작업일지는 이 시점 데이터 기준</div>' : '<div class="v61-note">구글 색인 일별 증감 기록이 아직 없습니다 — 기록이 쌓이면 막대로 표시됩니다.</div>';
    card("v61WlPerf", "방글이 작업일지 성과 타임라인", "작업일지 ↔ SEO 색인 증가", barsHtml + '<ul class="v61-list">' + rows + '</ul>');
  }
  /* #81 작업일지 24시간 리본 · 잔디 모바일 터치 툴팁 */
  function r81() {
    var doors = document.querySelectorAll("#worklogView .wl24-bar, #worklogView .wl-grass i, #worklogView [data-wl-h], #worklogView .wl-entry");
    var n = 0;
    doors.forEach(function (el) {
      if (el.__v61tip) return; el.__v61tip = true; n++;
      var tip = el.getAttribute("title") || el.getAttribute("aria-label") || (el.innerText || "").trim().slice(0, 60);
      if (tip) { el.setAttribute("data-tip", tip); el.setAttribute("tabindex", "0"); el.setAttribute("aria-label", tip); }
      el.addEventListener("touchstart", function () { var old = document.querySelector(".v61-touch-tip"); if (old) old.remove(); if (!tip) return; var t = document.createElement("div"); t.className = "v61-touch-tip"; t.textContent = tip; t.style.left = (el.getBoundingClientRect().left + 8) + "px"; t.style.top = (el.getBoundingClientRect().top - 34 + window.scrollY) + "px"; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2200); }, { passive: true });
    });
    var v = $("worklogView"); if (v && !$("v61WlTipNote")) { var note = document.createElement("div"); note.id = "v61WlTipNote"; note.className = "v61-note"; note.textContent = "24시간 리본·활동 잔디는 모바일에서 길게 누르거나 살짝 탭하면 설명이 뜹니다 (" + n + "칸)."; var h = host(); if (h) h.appendChild(note); }
  }
  function render() { try { r80(); r81(); } catch (e) { MC.warn("v61wl render", e); } }
  MC.every("v61WlRefresh", 1500, function () { if ((typeof WL_DATA!=="undefined"?WL_DATA:null) && currentMode === "worklog") { var stamp = String(WL_DATA.updated_at || "") + (WL_DATA.days || []).length + ((typeof seoData!=="undefined"?seoData:null) ? seoData.updated_at : "") + ":" + ((window.__v61SeoHist || []).length); if (stamp !== window.__v61WlStamp) { window.__v61WlStamp = stamp; render(); } } });
  document.addEventListener("worklog:full", function () { try { render(); } catch (e) { MC.warn("wl full", e); } });
})();

