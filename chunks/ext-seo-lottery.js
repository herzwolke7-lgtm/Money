/* Money v61 chunk: ext (자동 생성 — build_split.py) */
(function (MC) {
MC.__register("ext", {  });

    /* ══════════════════════════════════════════════════════════════
       v17 — C. 복권 · 메모 · SEO · 진단 · 시스템 (38~51)
       ══════════════════════════════════════════════════════════════ */
(function () {
      "use strict";
const V = window.V17;
if (!V) return;
const esc = V.esc;
const num = v => Math.round(Number(v) || 0).toLocaleString();

      /* ── 로또 등수 ─────────────────────────────────────────── */
function rankOf(hits, bonusHit) {
if (hits === 6) return 1;
if (hits === 5 && bonusHit) return 2;
if (hits === 5) return 3;
if (hits === 4) return 4;
if (hits === 3) return 5;
return 0;
}
const RANK_NAME = { 1: "1등", 2: "2등", 3: "3등", 4: "4등", 5: "5등", 0: "낙첨" };

      /* ── 38 — 내 번호 즉시 당첨 체커 ───────────────────────── */
const PICK = { set: [], result: null };
function buildChecker() {
if (document.getElementById("v17MyNum")) return;
const ref = document.getElementById("lotInsPanel") || document.getElementById("lotLabPanel");
const sec = V.section("v17MyNum", "내 번호 즉시 체커", "이번 주 · 역대 전 회차", "—");
sec.innerHTML += `<div class="v17-body">
          <div class="v17-row" style="justify-content:space-between;">
            <span class="v17-note" id="v17PickMeta">번호 6개를 고르면 이번 주와 역대 전 회차를 한 번에 대조합니다.</span>
            <button class="v17-btn" type="button" data-pick-clear>지우기</button>
          </div>
          <div class="v17-lpicks" id="v17PickGrid" role="group" aria-label="로또 번호 선택"></div>
          <div id="v17PickOut" class="v17-body"></div>
        </div>`;
V.after(ref, sec);
const grid = sec.querySelector("#v17PickGrid");
grid.innerHTML = Array.from({ length: 45 }, (_, i) => `<button class="v17-pick" type="button" data-pick="${i + 1}" aria-pressed="false">${i + 1}</button>`).join("");
grid.addEventListener("click", e => {
const b = e.target.closest("[data-pick]");
if (!b) return;
const n = Number(b.getAttribute("data-pick"));
const i = PICK.set.indexOf(n);
if (i >= 0) PICK.set.splice(i, 1);
else if (PICK.set.length < 6) PICK.set.push(n); else return;
PICK.set.sort((a, b2) => a - b2);
V.haptic(6);
paintPicks();
if (PICK.set.length === 6) checkNow();
});
sec.addEventListener("click", e => {
if (e.target.closest("[data-pick-clear]")) {
PICK.set = []; paintPicks();
const out = document.getElementById("v17PickOut");
if (out) out.innerHTML = "";
}
});
}
function paintPicks() {
const grid = document.getElementById("v17PickGrid");
if (!grid) return;
grid.querySelectorAll("[data-pick]").forEach(b => {
const on = PICK.set.indexOf(Number(b.getAttribute("data-pick"))) >= 0;
b.classList.toggle("is-on", on);
b.setAttribute("aria-pressed", on ? "true" : "false");
});
const meta = document.getElementById("v17PickMeta");
if (meta) meta.textContent = PICK.set.length
? `${PICK.set.join(" · ")} (${PICK.set.length}/6)`
: "번호 6개를 고르면 이번 주와 역대 전 회차를 한 번에 대조합니다.";
}
function ballOf(n) {
const c = typeof ballColor === "function" ? ballColor(n) : "#555";
return `<span class="v17-ball" style="background:${c}">${n}</span>`;
}
function checkNow() {
if (!lotData || !lotData.lotto) return;
const draws = (lotData.lotto.draws || []).slice().sort((a, b) => b.round - a.round);
if (!draws.length) return;
const mine = PICK.set.slice().sort((a, b) => a - b);
const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 0: 0 };
let best = null;
const hitsList = [];
draws.forEach(d => {
const nums = Array.isArray(d.nums) ? d.nums : [];
let hits = 0;
mine.forEach(n => { if (nums.indexOf(n) >= 0) hits++; });
const bonusHit = Number(d.bonus) > 0 && mine.indexOf(Number(d.bonus)) >= 0;
const rk = rankOf(hits, bonusHit);
counts[rk] += 1;
if (rk > 0) hitsList.push({ round: d.round, date: d.date, rk, hits, bonusHit });
if (rk > 0 && (!best || rk < best.rk)) best = { round: d.round, date: d.date, rk, hits };
});
const cur = draws[0];
const curNums = Array.isArray(cur.nums) ? cur.nums : [];
const curHits = mine.filter(n => curNums.indexOf(n) >= 0).length;
const curBonus = mine.indexOf(Number(cur.bonus)) >= 0;
const curRank = rankOf(curHits, curBonus);
const out = document.getElementById("v17PickOut");
if (!out) return;
out.innerHTML = `<div class="v17-grid2">
            <div class="v17-kpi" style="grid-column:1/-1;">
              <span class="k">${cur.round}회 (${esc(cur.date)}) 이번 주 결과</span>
              <span class="v ${curRank ? "c-up" : ""}">${RANK_NAME[curRank]}<small>${curHits}개 일치${curBonus ? " + 보너스" : ""}</small></span>
              <span class="s">당첨번호 ${curNums.map(ballOf).join("")}${cur.bonus ? ` + 보너스 ${ballOf(Number(cur.bonus))}` : ""}</span>
            </div>
            <div class="v17-kpi"><span class="k">역대 ${draws.length}회 최고 성적</span><span class="v">${best ? RANK_NAME[best.rk] : "낙첨"}</span><span class="s">${best ? `${best.round}회 (${esc(best.date)}) · ${best.hits}개` : "5등(3개) 이상 일치 없음"}</span></div>
            <div class="v17-kpi"><span class="k">당첨 횟수</span><span class="v">${hitsList.length}<small>회</small></span><span class="s">전 회차 ${draws.length}회 대조</span></div>
          </div>
          <div class="v17-k" style="margin-top:4px;">등수별 일치 횟수</div>
          ${[1, 2, 3, 4, 5].map(r => `<div class="v17-hitrow"><span class="rk">${RANK_NAME[r]}</span><span class="cnt">${counts[r]}회</span></div>`).join("")}
          ${hitsList.length ? `<div class="v17-k" style="margin-top:8px;">당첨된 회차</div>` + hitsList.slice(0, 10).map(h => `<div class="v17-hitrow"><span class="rk">${h.round}회 <span class="v17-tag ${h.rk <= 3 ? "live" : ""}">${RANK_NAME[h.rk]}</span></span><span class="cnt">${esc(h.date)} · ${h.hits}개${h.bonusHit ? " +보너스" : ""}</span></div>`).join("") : ""}
          <div class="v17-note">로또 6/45 실제 당첨번호 ${draws.length}회 전수와 대조한 결과입니다. 2등은 5개 + 보너스, 3등은 5개입니다.</div>`;
}

      /* ── 39 — 1등 당첨금 현실 환산 ─────────────────────────── */
function buildJackpot() {
if (document.getElementById("v17Jack")) return;
const ref = document.getElementById("lotTaxPanel") || document.getElementById("lotInsPanel");
const sec = V.section("v17Jack", "1등 당첨금 현실 환산", "세후 · 월 이자 · 아파트", "—");
sec.innerHTML += `<div class="v17-body">
          <div class="v17-fields">
            <label for="v17JackRate">연 수익률 (%)<input class="v17-in" id="v17JackRate" type="number" min="0" max="20" step="0.1" value="3.0" inputmode="decimal"></label>
            <label for="v17JackApt">서울 아파트 (억 원)<input class="v17-in" id="v17JackApt" type="number" min="1" step="0.5" value="12" inputmode="decimal"></label>
          </div>
          <div class="v17-jack" id="v17JackOut"></div>
          <div class="v17-note" id="v17JackNote"></div>
        </div>`;
V.after(ref, sec);
sec.addEventListener("input", jackRender);
}
function jackRender() {
const out = document.getElementById("v17JackOut");
if (!out || !lotData || !lotData.lotto) return;
const d = (lotData.lotto.draws || [])[0];
if (!d) { out.innerHTML = V.empty("회차 데이터 없음", "lottery.json 의 최신 회차를 읽지 못했습니다."); return; }
const gross = Number(d.first_amt) || 0;
        // lotTaxOf 는 '세금'을 돌려준다 — 실수령은 당첨금에서 뺀 값이다.
const tax = typeof lotTaxOf === "function" ? Math.max(0, Number(lotTaxOf(gross)) || 0) : Math.round(gross * 0.33);
const net = Math.max(0, gross - tax);
const rate = Math.max(0, Number((document.getElementById("v17JackRate") || {}).value) || 3);
const apt = Math.max(0, (Number((document.getElementById("v17JackApt") || {}).value) || 0) * 100000000);
const monthly = net * (rate / 100) / 12;
const bond = net * 0.029 / 12;
out.innerHTML = `<div class="v17-kpi"><span class="k">${d.round}회 1등 · 1인당</span><span class="v">${(gross / 100000000).toFixed(2)}<small>억 원</small></span><span class="s">당첨자 ${Number(d.first_cnt) || 0}명 기준</span></div>
          <div class="v17-kpi"><span class="k">세후 실수령</span><span class="v">${(net / 100000000).toFixed(2)}<small>억 원</small></span><span class="s">세금 ${num(tax)}원 (${gross ? ((tax / gross) * 100).toFixed(1) : "0"}%)</span></div>
          <div class="v17-kpi"><span class="k">월 이자 (연 ${rate}%)</span><span class="v">${num(monthly)}<small>원</small></span><span class="s">원금 그대로 두고 이자만 쓸 때</span></div>
          <div class="v17-kpi"><span class="k">국고채 이자 (연 2.9%)</span><span class="v">${num(bond)}<small>원</small></span><span class="s">월 기준 · 세전</span></div>
          <div class="v17-kpi"><span class="k">서울 아파트 환산</span><span class="v">${apt ? (net / apt).toFixed(2) : "—"}<small>채</small></span><span class="s">${apt ? `기준 ${(apt / 100000000).toFixed(1).replace(/\.0$/, "")}억 원 · 직접 수정` : "가격을 입력하세요"}</span></div>
          <div class="v17-kpi"><span class="k">하루 이자</span><span class="v">${num(monthly * 12 / 365)}<small>원</small></span><span class="s">연 ${num(net * rate / 100)}원 ÷ 365</span></div>`;
const note = document.getElementById("v17JackNote");
if (note) note.innerHTML = `세금은 2023-01-01 세법(3억 초과 33%) 기준 실제 계산값입니다. 수익률 ${rate}%와 아파트 가격은 <b>가정값</b>이며, 배당·이자에는 15.4% 세금이 따로 붙습니다.`;
}

      /* ── 40 — 45번호 5구간 · 홀짝 · 총합 ───────────────────── */
function buildZones() {
if (document.getElementById("v17Zones")) return;
const ref = document.getElementById("lotHeatPanel");
const sec = V.section("v17Zones", "번호 5구간 · 홀짝 · 총합", "1,254회 실측", "—");
sec.innerHTML += `<div class="v17-body" id="v17ZonesBody"></div>`;
V.after(ref, sec);
}
function zonesRender() {
buildZones();
const box = document.getElementById("v17ZonesBody");
if (!box || !lotData || !lotData.lotto) return;
const st = lotData.lotto.stats || {};
const freq = st.freq || {};
const total = Number(st.total_draws) || 0;
const meta = document.getElementById("v17ZonesMeta");
if (meta) meta.textContent = `${total}회 · ${total * 6}개 번호`;
const Z = [["1~9", 1, 9], ["10~19", 10, 19], ["20~29", 20, 29], ["30~39", 30, 39], ["40~45", 40, 45]];
const zsum = Z.map(([lab, a, b]) => {
let c = 0;
for (let n = a; n <= b; n++) c += Number(freq[n] || 0);
return { lab, c, n: b - a + 1 };
});
const allC = zsum.reduce((x, z) => x + z.c, 0) || 1;
const maxZ = Math.max(...zsum.map(z => z.c / z.n));
let odd = 0, even = 0;
Object.keys(freq).forEach(k => { (Number(k) % 2 ? (odd += Number(freq[k]) || 0) : (even += Number(freq[k]) || 0)); });
const draws = lotData.lotto.draws || [];
const sumOf = d => (d.nums || []).reduce((a, b) => a + b, 0);
const sums2 = draws.map(sumOf).filter(v => v > 0);
const avgSum = sums2.length ? sums2.reduce((a, b) => a + b, 0) / sums2.length : 0;
const buckets = [["~99", 0, 99], ["100~139", 100, 139], ["140~179", 140, 179], ["180~219", 180, 219], ["220~", 220, 999]];
const bcnt = buckets.map(([lab, a, b]) => ({ lab, c: sums2.filter(v => v >= a && v <= b).length }));
const recent = draws.slice(0, 20);
const rOdd = recent.reduce((a, d) => a + (d.nums || []).filter(n => n % 2).length, 0);
const rTot = recent.length * 6 || 1;
box.innerHTML = `<div class="v17-zones">${zsum.map(z => `<div class="v17-zone">
            <span class="z">${z.lab}번대</span>
            <span class="v17-track"><i style="width:${Math.max(2, (z.c / z.n / maxZ) * 100).toFixed(1)}%"></i></span>
            <span class="v">${((z.c / allC) * 100).toFixed(1)}%</span></div>`).join("")}</div>
          <div class="v17-grid3" style="margin-top:10px;">
            <div class="v17-kpi"><span class="k">홀수 비중</span><span class="v">${((odd / (odd + even || 1)) * 100).toFixed(1)}<small>%</small></span><span class="s">최근 20회 ${((rOdd / rTot) * 100).toFixed(1)}%</span></div>
            <div class="v17-kpi"><span class="k">평균 총합</span><span class="v">${Math.round(avgSum)}</span><span class="s">6개 합 · ${sums2.length}회 평균</span></div>
            <div class="v17-kpi"><span class="k">가장 흔한 총합대</span><span class="v">${bcnt.slice().sort((a, b) => b.c - a.c)[0].lab}</span><span class="s">${bcnt.slice().sort((a, b) => b.c - a.c)[0].c}회</span></div>
          </div>
          <div class="v17-bars" style="margin-top:12px;">${bcnt.map(b => `<i style="height:${Math.max(3, (b.c / Math.max(1, ...bcnt.map(x => x.c))) * 100)}%" title="${b.lab} · ${b.c}회"></i>`).join("")}</div>
          <div class="v17-bars-x">${bcnt.map(b => `<span>${b.lab}</span>`).join("")}</div>
          <div class="v17-note" style="margin-top:4px;">총합 분포 · 각 막대는 해당 총합 구간이 나온 횟수입니다.</div>`;
}

      /* ── 41 — 연금복권 720+ 조·끝자리 분포 ─────────────────── */
function buildPen() {
if (document.getElementById("v17Pen")) return;
const ref = document.getElementById("v17Zones");
const sec = V.section("v17Pen", "연금복권 720+ 조 · 끝자리", "345회 실측", "—");
sec.innerHTML += `<div class="v17-body" id="v17PenBody"></div>`;
V.after(ref, sec);
}
function penRender() {
buildPen();
const box = document.getElementById("v17PenBody");
if (!box || !lotData || !lotData.pension) return;
const st = lotData.pension.stats || {};
const g = st.group_freq || {};
const total = Number(st.total_draws) || 0;
const meta = document.getElementById("v17PenMeta");
if (meta) meta.textContent = `${total}회`;
const groups = [1, 2, 3, 4, 5].map(n => ({ n, c: Number(g[n] || 0) }));
const maxG = Math.max(1, ...groups.map(x => x.c));
const pos = Array.isArray(st.pos_freq) ? st.pos_freq : [];
const last = pos[5] || {};
const lastArr = Array.from({ length: 10 }, (_, i) => ({ d: i, c: Number(last[i] || 0) }));
const maxL = Math.max(1, ...lastArr.map(x => x.c));
box.innerHTML = `<div class="v17-zones">${groups.map(x => `<div class="v17-zone">
            <span class="z">${x.n}조</span>
            <span class="v17-track"><i style="width:${Math.max(2, (x.c / maxG) * 100).toFixed(1)}%"></i></span>
            <span class="v">${x.c}회</span></div>`).join("")}</div>
          <div class="v17-k" style="margin-top:12px;">끝자리(1의 자리) 출현</div>
          <div class="v17-bars" style="margin-top:6px;">${lastArr.map(x => `<i class="${x.c === Math.max(...lastArr.map(y => y.c)) ? "hot" : ""}" style="height:${Math.max(3, (x.c / maxL) * 100)}%" title="${x.d} · ${x.c}회"></i>`).join("")}</div>
          <div class="v17-bars-x">${lastArr.map(x => `<span>${x.d}</span>`).join("")}</div>
          <div class="v17-note" style="margin-top:6px;">가장 많이 나온 끝자리 <b>${lastArr.slice().sort((a, b) => b.c - a.c)[0].d}</b> · 가장 적은 끝자리 <b>${lastArr.slice().sort((a, b) => a.c - b.c)[0].d}</b> (${total}회 기준). 조별 1등은 조+번호 전부 일치입니다.</div>`;
}

V.lotteryPanels = function () {
if (typeof lotData === "undefined" || !lotData) return;
buildChecker(); paintPicks();
buildJackpot(); jackRender();
buildZones(); zonesRender();
buildPen(); penRender();
};

      /* ── 42 · 43 — 메모 태그 · 북마크 ──────────────────────── */
const NOTE = { tag: "", star: false };
const STAR_KEY = "money.noteStars.v1";
function stars() { return V.store.get(STAR_KEY, []) || []; }
function starSet(id) {
const arr = stars();
const i = arr.indexOf(id);
if (i >= 0) arr.splice(i, 1); else arr.push(id);
V.store.set(STAR_KEY, arr);
return i < 0;
}
const STOCK_TAGS = ["이랜시스", "삼현", "젠포트", "비트코인", "이더리움", "키움", "토스", "ISA", "OKX", "애드센스", "네이버", "구글", "다음"];
function tagCounts() {
if (typeof notesData === "undefined" || !notesData) return [];
const cnt = {};
const add = k => { cnt[k] = (cnt[k] || 0) + 1; };
(notesData.notes || []).forEach(n => {
const text = [n.title, n.summary, n.full_text].join(" ");
const hs = text.match(/#[가-힣A-Za-z0-9]{2,12}/g) || [];
hs.forEach(h => add(h.replace("#", "")));
STOCK_TAGS.forEach(t => { if (text.indexOf(t) >= 0) add(t); });
});
return Object.keys(cnt).map(k => ({ k, c: cnt[k] }))
.filter(x => x.c >= 2)
.sort((a, b) => b.c - a.c)
.slice(0, 12);
}
function buildTagbar() {
const view = document.getElementById("notesView");
if (!view || document.getElementById("v17TagBar")) return;
const catRow = view.querySelector(".pill-row");
if (!catRow) return;
const bar = V.el("div", "v17-tagbar");
bar.id = "v17TagBar";
catRow.insertAdjacentElement("afterend", bar);
bar.addEventListener("click", e => {
const t = e.target.closest("[data-ntag]");
if (t) {
const k = t.getAttribute("data-ntag");
NOTE.tag = NOTE.tag === k ? "" : k;
V.noteFilters();
return;
}
if (e.target.closest("[data-nstar]")) {
NOTE.star = !NOTE.star;
V.noteFilters();
}
});
}
V.noteFilters = function () {
buildTagbar();
const bar = document.getElementById("v17TagBar");
if (!bar || typeof notesData === "undefined" || !notesData) return;
const tags = tagCounts();
const st = stars().length;
bar.innerHTML = `<button class="v17-chip ${NOTE.star ? "is-on" : ""}" type="button" data-nstar>★ 저장 <b>${st}</b></button>`
+ tags.map(t => `<button class="v17-chip ${NOTE.tag === t.k ? "is-on" : ""}" type="button" data-ntag="${esc(t.k)}">${esc(t.k)} <b>${t.c}</b></button>`).join("");
        // 별표 버튼을 각 메모 줄에 붙인다
const starred = stars();
document.querySelectorAll("#notesList .note-row[data-nid]").forEach(row => {
const id = row.getAttribute("data-nid");
const top = row.querySelector(".note-top");
if (!top) return;
let b = top.querySelector(".v17-star");
if (!b) {
b = V.el("button", "v17-star");
b.type = "button";
b.setAttribute("aria-label", "브리핑 메모 북마크");
b.innerHTML = `<svg viewBox="0 0 24 24" fill="${starred.indexOf(id) >= 0 ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.5 9.8l5.9-.8z"/></svg>`;
b.setAttribute("data-star-id", id);
const meta = top.querySelector(".note-meta");
if (meta) meta.insertAdjacentElement("afterend", b); else top.appendChild(b);
b.addEventListener("click", ev => {
ev.stopPropagation();
const on = starSet(id);
b.classList.toggle("on", on);
b.querySelector("svg").setAttribute("fill", on ? "currentColor" : "none");
V.haptic(8);
V.noteFilters();
});
}
b.classList.toggle("on", starred.indexOf(id) >= 0);
b.querySelector("svg").setAttribute("fill", starred.indexOf(id) >= 0 ? "currentColor" : "none");
});
        // 필터 적용 — 태그·북마크로 줄을 숨긴다(기존 검색·분류 필터는 renderNotes 가 이미 처리)
const notes = (notesData.notes || []);
const byId = new Map(notes.map(n => [String(n.id), n]));
const starred2 = stars();
let shown = 0, total = 0;
document.querySelectorAll("#notesList .note-row[data-nid]").forEach(row => {
const id = row.getAttribute("data-nid");
const n = byId.get(id);
if (!n) return;
total++;
let ok = true;
if (NOTE.tag) {
const text = [n.title, n.summary, n.full_text].join(" ");
ok = text.indexOf(NOTE.tag) >= 0;
}
if (ok && NOTE.star) ok = starred2.indexOf(id) >= 0;
row.style.display = ok ? "" : "none";
if (ok) shown++;
});
document.querySelectorAll("#notesList .note-date-group").forEach(g => {
const any = [...g.querySelectorAll(".note-row")].some(r => r.style.display !== "none");
g.style.display = any ? "" : "none";
});
const cntEl = document.getElementById("notesCount");
if (cntEl && (NOTE.tag || NOTE.star)) cntEl.textContent = `${shown}/${total}건 필터`;
else if (cntEl) cntEl.textContent = `${total}건`;
};

      /* ── 44 — SEO 185글 통합 검색 ──────────────────────────── */
const SEOS = { q: "", f: "all" };
function buildSeoSearch() {
if (document.getElementById("v17SeoFind")) return;
const ref = document.getElementById("smxPanel");
const sec = V.section("v17SeoFind", "글 통합 검색", "185편 · 포털 미색인", "—");
sec.innerHTML += `<div class="v17-body">
          <input class="v17-in" id="v17SeoQ" type="text" placeholder="글 제목 · 클러스터 검색 (예: 퇴직금, 계산기)" aria-label="SEO 글 검색">
          <div class="v17-chips">
            ${[["all", "전체"], ["g", "구글 미색인"], ["n", "네이버 미색인"], ["d", "다음 미색인"], ["none", "3포털 모두 미색인"]]
              .map(([k, lab], i) => `<button class="v17-chip ${i === 0 ? "is-on" : ""}" type="button" data-sf="${k}">${lab}</button>`).join("")}
          </div>
          <div id="v17SeoList"></div>
        </div>`;
V.after(ref, sec);
const q = sec.querySelector("#v17SeoQ");
q.addEventListener("input", () => { SEOS.q = q.value; seoListRender(); });
sec.addEventListener("click", e => {
const b = e.target.closest("[data-sf]");
if (b) {
SEOS.f = b.getAttribute("data-sf");
sec.querySelectorAll("[data-sf]").forEach(x => x.classList.toggle("is-on", x === b));
seoListRender();
}
});
}
function seoListRender() {
buildSeoSearch();
const box = document.getElementById("v17SeoList");
if (!box || typeof seoData === "undefined" || !seoData || !seoData.posts) return;
const q = SEOS.q.trim().toLowerCase();
const un = s => String(s || "").indexOf("미색인") >= 0;
let rows = seoData.posts.filter(p => {
if (q && [p.title, p.cluster, p.decoded_url].join(" ").toLowerCase().indexOf(q) < 0) return false;
if (SEOS.f === "g") return un(p.google);
if (SEOS.f === "n") return un(p.naver);
if (SEOS.f === "d") return un(p.daum);
if (SEOS.f === "none") return un(p.google) && un(p.naver) && un(p.daum);
return true;
});
const all = rows.length;
const active = !!q || SEOS.f !== "all";
rows = rows.slice(0, active ? 40 : 8);
const meta = document.getElementById("v17SeoFindMeta");
if (meta) meta.textContent = active ? `${all}편 중 ${rows.length}편 표시` : `전체 ${all}편 · 검색하면 더 좁혀집니다`;
if (!rows.length) { box.innerHTML = V.empty("조건에 맞는 글이 없습니다", "검색어를 줄이거나 포털 필터를 ‘전체’로 바꿔 보세요."); return; }
box.innerHTML = rows.map(p => `<div class="v17-seo-row">
          <div class="t"><b class="v17-ellip" title="${esc(p.title)}">${esc(p.title)}</b><span>${esc(p.cluster || "")} · ${esc(p.lastmod || "")}</span></div>
          <div class="m"><span class="v17-tag ${un(p.google) ? "warn" : "live"}">G</span><span class="v17-tag ${un(p.naver) ? "warn" : "live"}">N</span><span class="v17-tag ${un(p.daum) ? "warn" : "live"}">D</span>
            <a class="v17-btn" href="${esc(p.decoded_url || p.url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">열기</a></div>
        </div>`).join("");
}

      /* ── 45 — 네이버 AI 브리핑 인용 보드 ───────────────────── */
function buildAi() {
if (document.getElementById("v17NaverAI")) return;
const ref = document.getElementById("v17SeoFind") || document.getElementById("smxPanel");
const sec = V.section("v17NaverAI", "네이버 AI 브리핑 인용", "실측 기록", "—");
sec.innerHTML += `<div class="v17-body" id="v17AiBody"></div>`;
V.after(ref, sec);
}
function aiRender() {
buildAi();
const box = document.getElementById("v17AiBody");
if (!box || typeof seoData === "undefined" || !seoData) return;
const hist = (seoData.history || []).filter(h => h.ai_briefing_keywords != null);
const last = hist[hist.length - 1];
const nav = (seoData.portals || {}).naver || {};
const docs = nav.top_documents || [];
if (!last) {
box.innerHTML = V.empty("아직 AI 브리핑 기록이 없습니다",
            "매일 09:30 SEO 루틴이 네이버 AI 브리핑의 타깃 키워드 수와 우리 글 인용 건수를 기록하면 여기에 쌓입니다.");
return;
}
const kw = Number(last.ai_briefing_keywords) || 0;
const cites = Number(last.ai_briefing_our_citations) || 0;
const maxK = Math.max(1, ...hist.map(h => Number(h.ai_briefing_keywords) || 0));
box.innerHTML = `<div class="v17-ai-grid">
            <div class="v17-kpi"><span class="k">타깃 키워드</span><span class="v">${kw}<small>개</small></span><span class="s">${esc(last.date)} 기준</span></div>
            <div class="v17-kpi"><span class="k">우리 글 인용</span><span class="v">${cites}<small>건</small></span><span class="s">키워드 ${kw}개 중 ${kw ? ((cites / kw) * 100).toFixed(0) : 0}%</span></div>
            <div class="v17-kpi"><span class="k">기록 일수</span><span class="v">${hist.length}<small>일</small></span><span class="s">${esc(hist[0].date)} ~ ${esc(last.date)}</span></div>
          </div>
          <div class="v17-bars" style="margin-top:10px;">${hist.slice(-14).map(h => `<i title="${esc(h.date)} · 키워드 ${h.ai_briefing_keywords} · 인용 ${h.ai_briefing_our_citations || 0}" style="height:${Math.max(4, ((Number(h.ai_briefing_keywords) || 0) / maxK) * 100)}%"></i>`).join("")}</div>
          <div class="v17-note" style="margin-top:4px;">최근 ${Math.min(14, hist.length)}회 기록 · 막대 높이 = 타깃 키워드 수</div>
          <div class="v17-k" style="margin-top:12px;">인용 후보 상위 문서 (네이버 실측 클릭·노출)</div>
          ${docs.length ? docs.slice(0, 6).map(d => `<div class="v17-seo-row"><div class="t"><b class="v17-ellip" title="${esc(d.name || d.title || "")}">${esc(d.name || d.title || "")}</b><span>클릭 ${num(d.clicks)} · 노출 ${num(d.impr || d.impressions)} · CTR ${d.ctr != null ? d.ctr + "%" : "-"}</span></div></div>`).join("") : `<div class="v17-note">상위 문서 자료가 없습니다.</div>`}
          <div class="v17-note" style="margin-top:8px;">네이버는 어떤 글이 인용됐는지 목록을 공개하지 않습니다 — <b>건수는 저장된 실측값</b>, 위 문서는 실제 클릭·노출 상위 글입니다. 인용 목록을 지어내지 않습니다.</div>`;
}

      /* ── 46 — 뮤즈 AI 활동 타임라인 ────────────────────────── */
function buildMuse() {
const view = document.getElementById("worklogView");
if (!view || document.getElementById("v17Muse")) return;
const sec = V.section("v17Muse", "뮤즈 AI 실시간 피드", "최신 완료 내역", "—");
sec.innerHTML += `<div class="v17-body">
          <div class="v18-legend" id="v17MuseLegend" aria-label="타임라인 점 색 안내">
            <span><i class="pub"></i><b>신규 발행</b></span>
            <span><i></i><b>수정·개선</b></span>
            <span><i class="seo"></i><b>SEO·점검</b></span>
            <span style="color:var(--ink-4);">점 색 = 작업 종류 · 최근 6건</span>
          </div>
          <div class="v17-muse" id="v17MuseList"></div>
          <div class="v17-note" id="v17MuseNote"></div></div>`;
        // 허브(24시간 통합 타임라인) 바로 뒤 = 두 번째 중요도
const hub = document.getElementById("wlHub");
if (hub && hub.parentElement === view) hub.insertAdjacentElement("afterend", sec);
else view.insertBefore(sec, view.firstChild);
V.reveal(sec);
}
V.museRender = function () {
buildMuse();
const box = document.getElementById("v17MuseList");
if (!box) return;
const sel = (document.getElementById("wlDateSel") || {}).value || "";
const secs = [...document.querySelectorAll("#worklogView [data-wl-date]")].filter(s => s.querySelector(".wl-entry"));
let target = sel && sel !== "all" ? secs.find(s => s.getAttribute("data-wl-date") === sel) : secs[0];
if (!target) target = secs[0];
if (!target) { box.innerHTML = V.empty("작업일지가 아직 없습니다", "뮤즈 AI가 날짜별 기록을 남기면 여기에 최근 작업이 흐릅니다."); return; }
const date = target.getAttribute("data-wl-date");
const entries = [...target.querySelectorAll(".wl-entry")];
const meta = document.getElementById("v17MuseMeta");
const rows = entries.slice(-6).reverse().map(en => {
const t = ((en.querySelector(".wl-time") || {}).textContent || "").trim();
const title = ((en.querySelector(".wl-title") || {}).textContent || "").trim();
const badge = ((en.querySelector(".badge") || {}).textContent || "").trim();
const sum = ((en.querySelector(".wl-sum") || {}).textContent || "").trim();
const cls = typeof wlClassify === "function" ? wlClassify(title, sum) : "improve";
const kind = cls === "publish" ? "pub" : cls === "seo" ? "seo" : "";
const kindLab = cls === "publish" ? "발행" : cls === "seo" ? "SEO" : "개선";
return `<div class="v17-muse-row" data-i="${entries.indexOf(en)}" role="button" tabindex="0" aria-label="${esc(title)} — 작업일지에서 보기">
            <span class="v17-muse-t">${esc(t || "—")}</span>
            <span class="v17-muse-i ${kind}" title="${kindLab}" aria-label="${kindLab}"></span>
            <div class="v17-muse-b"><b class="v17-ellip" title="${esc(title)}">${esc(title)}</b><span>${esc(sum.slice(0, 78))}${sum.length > 78 ? "…" : ""}</span></div>
            <span class="v17-tag ${badge === "완료" ? "live" : "warn"}">${esc(kindLab)} · ${esc(badge || "기록")}</span>
          </div>`;
});
const counts = { publish: 0, improve: 0, seo: 0 };
entries.forEach(en => {
const t = ((en.querySelector(".wl-title") || {}).textContent || "");
const s = ((en.querySelector(".wl-sum") || {}).textContent || "");
counts[typeof wlClassify === "function" ? wlClassify(t, s) : "improve"]++;
});
const done = entries.filter(en => /완료/.test(((en.querySelector(".badge") || {}).textContent || ""))).length;
if (meta) meta.textContent = `${date} · ${entries.length}건 (완료 ${done})`;
box.innerHTML = rows.length ? rows.join("") : V.empty("이 날짜에는 기록이 없습니다", "다른 날짜를 고르면 그날의 작업이 여기 표시됩니다.");
if (!box.__jump) {
box.__jump = true;
const jump = row => {
const i = Number(row.getAttribute("data-i"));
const arr = [...target.querySelectorAll(".wl-entry")];
if (arr[i] && typeof wlJump === "function") wlJump(arr[i]);
};
box.addEventListener("click", ev => { const row = ev.target.closest(".v17-muse-row"); if (row) jump(row); });
box.addEventListener("keydown", ev => {
if (ev.key !== "Enter" && ev.key !== " ") return;
const row = ev.target.closest(".v17-muse-row");
if (row) { ev.preventDefault(); jump(row); }
});
}
const note = document.getElementById("v17MuseNote");
if (note) note.innerHTML = `<b style="color:var(--ink-2);white-space:nowrap;">${esc(date)}</b> 요약 · 신규 발행 <b>${counts.publish}건</b> · 수정·개선 <b>${counts.improve}건</b> · SEO·점검 <b>${counts.seo}건</b> <span style="white-space:nowrap;color:var(--ink-4);">(제목 우선 분류)</span>`;
};

      /* ── 47 — 집중도(HHI) · 방어력(베타) 진단 ──────────────── */
const DIAG = { beta: null, at: 0, busy: false, cover: "", mkt: V17.store.get("money.v17.mkt", "") || "", cov: 0 };
function buildDiag() {
if (document.getElementById("v17Diag")) return;
const ref = document.getElementById("xrayCard");
const sec = V.section("v17Diag", "포트폴리오 진단", "집중도 · 시장 민감도", "—");
sec.innerHTML += `<div class="v17-body"><div class="v17-diag" id="v17DiagGrid"></div>
          <div class="v17-chips" id="v17MktChips" role="group" aria-label="베타 시장 기준">
            <button class="v17-chip" type="button" data-mkt="kr">시장 기준 · 코스피</button>
            <button class="v17-chip" type="button" data-mkt="us">시장 기준 · S&amp;P500</button>
          </div>
          <div class="v17-note" id="v17DiagNote"></div></div>`;
V.after(ref, sec);
sec.addEventListener("click", e => {
const b = e.target.closest("[data-mkt]");
if (!b) return;
DIAG.mkt = b.getAttribute("data-mkt");
V17.store.set("money.v17.mkt", DIAG.mkt);
DIAG.at = 0; DIAG.beta = null;
diagPaint();
});
}
function holdingsNow() {
if (typeof payload === "undefined" || !payload) return [];
        // v50 D1 — X-Ray(moHoldList)와 같은 원천·같은 현재가를 쓴다(OKX 현금은 종목이 아니라 현금으로 센다).
if (typeof moHoldList === "function") {
const label = { kiwoom: "키움 일반", isa: "키움 ISA", toss: "토스 연금", mirae: "미래에셋" };
return moHoldList().map(s => ({
name: s.name, code: String(s.code || qtCodeOf(s.name) || ""),
qty: Number(s.qty) || 0, amt: Number(s.evlt) || 0,
acct: label[s.acct] || s.acct, isUS: !!s.isUS,
})).filter(h => h.amt > 0);
}
return [];
}
function diagHHI() {
const hs = holdingsNow();
const tot = hs.reduce((a, h) => a + h.amt, 0);
if (!tot) return null;
const shares = hs.map(h => ({ ...h, w: h.amt / tot }));
const hhi = shares.reduce((a, h) => a + h.w * h.w, 0);
const top = shares.slice().sort((a, b) => b.w - a.w);
return { hhi, n: shares.length, top1: top[0], eff: hhi > 0 ? 1 / hhi : 0, tot };
}
async function loadBeta() {
if (DIAG.busy || (DIAG.at && Date.now() - DIAG.at < 600000)) return;
DIAG.busy = true;
try {
const all = holdingsNow().slice().sort((a, b) => b.amt - a.amt);
const tot0 = all.reduce((a, h) => a + h.amt, 0) || 1;
const hs = all.filter(h => /^\d{6}$|^[0-9A-Za-z]{6}$/.test(String(h.code)) && h.amt / tot0 >= 0.01).slice(0, 6);
const codes = [...new Set(hs.map(h => h.code).filter(Boolean))];
if (!codes.length) { DIAG.beta = null; DIAG.busy = false; return; }
          // 시장 기준 — 미국 추종 ETF·해외 종목이 다수면 S&P500(SPY)을 기본으로 쓴다.
if (!DIAG.mkt) {
const covAmt = hs.reduce((a, h) => a + h.amt, 0) || 1;
const usW = hs.filter(h => /미국|US|S&P|나스닥|배당다우|커버드콜|합성/i.test(h.name)).reduce((a, h) => a + h.amt, 0) / covAmt;
DIAG.mkt = usW > 0.5 ? "us" : "kr";
}
const MKCODE = DIAG.mkt === "us" ? "SPY" : "069500";
const fetchCandles = async code => {
const j = await (typeof csGet === "function" ? csGet("?candles=" + code) : V.json(QT.url + "/?candles=" + code));
const c = j && j.candles ? j.candles[code] : null;
return c && Array.isArray(c.day) ? c.day : null;
};
const [mkt, ...arrs] = await Promise.all([fetchCandles(MKCODE), ...codes.map(fetchCandles)]);
if (!mkt || mkt.length < 25) { DIAG.beta = null; DIAG.note = `시장 대용 지수(${MKCODE}) 일봉을 받지 못했습니다.`; DIAG.busy = false; return; }
const closes = bars => bars.map(b => Number(b[4]) || 0);
const rets = arr => arr.slice(1).map((v, i) => (arr[i] ? v / arr[i] - 1 : 0));
const mRet = rets(closes(mkt));
const mDates = mkt.slice(1).map(b => String(b[0]));
const idxOf = {}; mDates.forEach((d, i) => { idxOf[d] = i; });
let wSum = 0, bSum = 0, r2sum = 0, done = 0;
DIAG.detail = [];
const totAmt = holdingsNow().reduce((a, h) => a + h.amt, 0) || 1;
codes.forEach((code, i) => {
const bars = arrs[i];
if (!bars || bars.length < 25) return;
const c = closes(bars);
const d = bars.slice(1).map(b => String(b[0]));
const sr = rets(c);
const pairs = [];
d.forEach((dt, j) => { const mi = idxOf[dt]; if (mi != null && sr[j] != null && mRet[mi] != null) pairs.push([sr[j], mRet[mi]]); });
if (pairs.length < 15) return;
const n = pairs.length;
const mx = pairs.reduce((a, p) => a + p[1], 0) / n;
const my = pairs.reduce((a, p) => a + p[0], 0) / n;
const cov = pairs.reduce((a, p) => a + (p[1] - mx) * (p[0] - my), 0) / n;
const vx = pairs.reduce((a, p) => a + (p[1] - mx) * (p[1] - mx), 0) / n;
const vy = pairs.reduce((a, p) => a + (p[0] - my) * (p[0] - my), 0) / n;
const beta = vx ? cov / vx : 1;
const r2 = vx && vy ? (cov * cov) / (vx * vy) : 0;
const w = holdingsNow().filter(h => h.code === code).reduce((a, h) => a + h.amt, 0) / totAmt;
DIAG.detail.push({ code, beta: +beta.toFixed(3), r2: +r2.toFixed(3), n: pairs.length, w: +w.toFixed(3) });
bSum += beta * w; wSum += w; r2sum += r2 * w; done++;
});
DIAG.beta = wSum > 0 ? bSum / wSum : null;
DIAG.r2 = wSum > 0 ? r2sum / wSum : null;
DIAG.cover = `${done}/${codes.length} 종목`;
DIAG.cov = wSum * 100;
DIAG.note = "";
DIAG.at = Date.now();
} catch (e) {
DIAG.beta = null;
}
DIAG.busy = false;
diagPaint();
}
window.__diag = DIAG;
function diagPaint() {
buildDiag();
const grid = document.getElementById("v17DiagGrid");
if (!grid) return;
const h = diagHHI();
if (!h) {
grid.innerHTML = V.empty("진단할 보유 종목이 없습니다", "전체 탭에서 종목이 잡히면 집중도와 시장 민감도를 계산합니다.");
return;
}
const cash = (typeof holdingsCashNow === "function" ? holdingsCashNow() : { cash: 0 }).cash || 0;
const cashPct = h.tot + cash > 0 ? (cash / (h.tot + cash)) * 100 : 0;
const hhiLabel = h.hhi >= 0.25 ? "매우 집중" : h.hhi >= 0.15 ? "집중" : h.hhi >= 0.08 ? "보통" : "분산";
const beta = DIAG.beta;
const cov = DIAG.cov || 0;
const betaLabel = beta == null ? "계산 중"
: (cov < 25 ? "커버 부족 · 참고용" : beta >= 1.3 ? "공격적" : beta >= 0.9 ? "시장 수준" : beta >= 0.6 ? "방어적" : "저민감");
const defense = Math.max(0, Math.min(100, Math.round(
100 - Math.min(60, h.hhi / 0.25 * 45) - (beta == null ? 15 : Math.min(40, Math.max(0, beta - 0.6) * 40)) + Math.min(15, cashPct * 0.6)
)));
const meta = document.getElementById("v17DiagMeta");
if (meta) meta.textContent = `${h.n}종목 · 평가 ${V.wonShort(h.tot)}원`;
grid.innerHTML = `<div class="v17-diag-card">
            <span class="k">집중도 HHI</span><span class="v">${h.hhi.toFixed(3)}</span>
            <div class="v17-track g"><i style="width:${Math.min(100, h.hhi / 0.5 * 100)}%"></i></div>
            <span class="s">${hhiLabel} · 1위 ${esc(h.top1.name)} ${(h.top1.w * 100).toFixed(1)}% · 실효 종목수 ${h.eff.toFixed(1)}개</span></div>
          <div class="v17-diag-card">
            <span class="k">시장 베타 (${DIAG.mkt === "us" ? "S&P500" : "코스피"} 대비)</span><span class="v">${beta == null ? "—" : (Math.abs(beta) < 0.005 ? 0 : beta).toFixed(2)}</span>
            <div class="v17-track g"><i style="width:${beta == null ? 0 : Math.min(100, Math.max(2, (beta / 2) * 100))}%"></i></div>
            <span class="s">${betaLabel}${DIAG.r2 ? ` · R² ${(DIAG.r2 * 100).toFixed(0)}%` : ""}${DIAG.cover ? ` · ${DIAG.cover}` : ""}${cov ? ` · 가중 커버 ${cov.toFixed(0)}%` : ""}</span></div>
          <div class="v17-diag-card">
            <span class="k">방어력 점수</span><span class="v">${defense}<small>점</small></span>
            <div class="v17-track g"><i style="width:${defense}%"></i></div>
            <span class="s">현금 비중 ${cashPct.toFixed(1)}% · 집중도·베타·현금을 100점으로 환산한 자체 지표</span></div>`;
const note = document.getElementById("v17DiagNote");
if (note) note.innerHTML = `베타는 보유 상위 ${DIAG.cover || "—"}의 일봉 수익률을 ${DIAG.mkt === "us" ? "S&P500(SPY)" : "코스피(KODEX 200 · 069500)"} 일봉과 대조해 계산합니다(최근 60거래일 공분산 ÷ 시장 분산). ${DIAG.note || ""} 가중 커버가 낮으면(현금·시세 미확보) 참고용입니다. 방어력은 HHI·베타·현금 비중을 합성한 자체 산식이며 투자 권유가 아닙니다.`;
document.querySelectorAll("#v17MktChips [data-mkt]").forEach(b => b.classList.toggle("is-on", b.getAttribute("data-mkt") === DIAG.mkt));
if (beta == null && !DIAG.busy) loadBeta();
}
V.diagRefresh = function () { diagPaint(); };

      /* ── 48 — OKX 청산가 시뮬레이터 고도화 ─────────────────── */
function buildOkxSim() {
const pane = document.querySelector('#spotBoard .spot-pane[data-pane="okx"]');
if (!pane || document.getElementById("v17OkxSim")) return;
const sim = pane.querySelector(".sim");
if (!sim) return;
const box = V.el("div", "v17");
box.id = "v17OkxSim";
box.innerHTML = `<div class="spot-h" style="margin-top:16px">정밀 청산 시뮬레이터 <em>유지증거금 · 수수료 반영</em></div>
          <div class="v17-lev-chips" id="v17LevChips">
            ${[1, 3, 5, 10, 20, 25, 50, 75, 100, 125].map(n => `<button type="button" data-vlev="${n}"${n === 10 ? ' class="on"' : ""}>${n}x</button>`).join("")}
          </div>
          <input class="v17-slider" type="range" id="v17Lev" min="1" max="125" step="1" value="10" aria-label="레버리지">
          <div class="v17-row" style="gap:8px;margin-top:2px;">
            <label class="v17-note" for="v17Mmr">유지증거금</label>
            <input class="v17-in" id="v17Mmr" type="number" min="0.1" max="5" step="0.1" value="0.4" style="width:70px;" inputmode="decimal"><span class="v17-note">%</span>
            <label class="v17-note" for="v17Fee">수수료</label>
            <input class="v17-in" id="v17Fee" type="number" min="0" max="0.2" step="0.01" value="0.05" style="width:70px;" inputmode="decimal"><span class="v17-note">%</span>
          </div>
          <div class="v17-liq" id="v17LiqOut"></div>
          <div class="v17-note" id="v17LiqNote" style="margin-top:6px;"></div>`;
sim.insertAdjacentElement("afterend", box);
V.reveal(box);
const range = box.querySelector("#v17Lev");
range.addEventListener("input", () => { setLev(Number(range.value)); });
box.querySelector("#v17LevChips").addEventListener("click", e => {
const b = e.target.closest("[data-vlev]");
if (b) { setLev(Number(b.getAttribute("data-vlev"))); V.haptic(6); }
});
["#v17Mmr", "#v17Fee"].forEach(id => box.querySelector(id).addEventListener("input", okxPaint));
function setLev(n) {
range.value = String(n);
box.querySelectorAll("[data-vlev]").forEach(b => b.classList.toggle("on", Number(b.getAttribute("data-vlev")) === n));
okxPaint();
}
V.okxSetLev = setLev;
okxPaint();
}
function okxPaint() {
const out = document.getElementById("v17LiqOut");
if (!out) return;
const lev = Math.max(1, Math.min(125, Number((document.getElementById("v17Lev") || {}).value) || 10));
const mmr = Math.max(0.1, Math.min(5, Number((document.getElementById("v17Mmr") || {}).value) || 0.4));
const fee = Math.max(0, Math.min(0.2, Number((document.getElementById("v17Fee") || {}).value) || 0.05));
const px = Number((typeof MKT !== "undefined" && MKT.last) || 0);
const seed = Math.max(0, Number((typeof SPOT !== "undefined" && SPOT.seed) || 0));
const side = (typeof SPOT !== "undefined" && SPOT.side) === "short" ? "short" : "long";
const notional = seed * lev;
const distPct = Math.max(0, (1 / lev) * 100 - mmr - fee * 2);
const liq = px > 0 ? (side === "long" ? px * (1 - distPct / 100) : px * (1 + distPct / 100)) : 0;
const fees = notional * (fee / 100) * 2;
const onePct = notional * 0.01;
const roe = 100;   // 1% 역행 시 시드 대비 손실률 = lev
out.innerHTML = `<div class="v17-kpi"><span class="k">청산 거리</span><span class="v">${distPct.toFixed(2)}<small>%</small></span><span class="s">${side === "long" ? "아래로" : "위로"} 이만큼</span></div>
          <div class="v17-kpi"><span class="k">청산가</span><span class="v">${liq > 0 ? "$" + Math.round(liq).toLocaleString() : "—"}</span><span class="s">진입 ${px > 0 ? "$" + Math.round(px).toLocaleString() : "시세 대기"} · ${lev}x ${side === "long" ? "롱" : "숏"}</span></div>
          <div class="v17-kpi"><span class="k">포지션 규모</span><span class="v">${notional ? "$" + Math.round(notional).toLocaleString() : "—"}</span><span class="s">시드 ${seed ? "$" + Math.round(seed).toLocaleString() : "0"} × ${lev}x</span></div>
          <div class="v17-kpi"><span class="k">왕복 수수료</span><span class="v">${fees ? "$" + fees.toFixed(2) : "—"}</span><span class="s">${fee}% × 2 · 시드의 ${seed ? ((fees / seed) * 100).toFixed(1) : "0"}%</span></div>
          <div class="v17-kpi"><span class="k">1% 역행 손실</span><span class="v">${onePct ? "$" + Math.round(onePct).toLocaleString() : "—"}</span><span class="s">시드 대비 ${roe}%</span></div>`;
const note = document.getElementById("v17LiqNote");
if (note) note.innerHTML = `청산 거리 ≈ 100/레버리지 − 유지증거금 − 왕복 수수료 = ${(100 / lev).toFixed(2)}% − ${mmr}% − ${(fee * 2).toFixed(2)}% · 격리(isolated) 가정, 펀딩비 제외. 시드는 OKX 스포트라이트의 시드 값을 그대로 씁니다.`;
}
function okxSimBind() {
const spot = document.getElementById("spotBoard");
if (!spot || spot.__v17okx) return;
spot.__v17okx = true;
const mo = new MutationObserver(() => {
if (document.getElementById("spotBoard").style.display !== "none") {
if (!document.getElementById("v17OkxSim")) buildOkxSim();
else okxPaint();
}
});
mo.observe(spot, { attributes: true, attributeFilter: ["style"] });
if (spot.style.display !== "none") buildOkxSim();
const baseSim = typeof spotSim === "function" ? spotSim : null;
if (baseSim && !baseSim.__v17) {
const w = function () { const r = baseSim.apply(this, arguments); try { if (document.getElementById("v17OkxSim")) okxPaint(); } catch (e) { MC.warn("ext-seo-lottery.js:749 okxSimBind", e); } return r; };
w.__v17 = true;
spotSim = w;
}
}

      /* ── 49 — 내 목표·손절을 게이지에 반영 ─────────────────── */
V.paintTargets = function () {
if (typeof QT === "undefined" || !QT.nameCode || typeof UA === "undefined" || !UA.map) return;
const rev = {};
Object.keys(QT.nameCode).forEach(nm => { rev[QT.nameCode[nm]] = nm; });
Object.keys(UA.map).forEach(code => {
const a = UA.map[code] || {};
const nm = rev[String(code).toUpperCase()] || rev[code];
if (!nm) return;
if (Number(a.tgt) > 0) QT.targets[nm] = Number(a.tgt);
if (Number(a.stop) > 0) QT.stops[nm] = Number(a.stop);
});
};
function targetsBind() {
if (typeof qtBuildMap === "function" && !qtBuildMap.__v17) {
const b = qtBuildMap;
const w = function () { const r = b.apply(this, arguments); try { V.paintTargets(); } catch (e) { MC.warn("ext-seo-lottery.js:771 targetsBind", e); } return r; };
w.__v17 = true;
qtBuildMap = w;
}
if (typeof uaSave === "function" && !uaSave.__v17) {
const b = uaSave;
const w = function () {
const r = b.apply(this, arguments);
try {
V.paintTargets();
if (payload && currentMode === "portfolio") renderAll();
} catch (e) { MC.warn("ext-seo-lottery.js:782 targetsBind", e); }
return r;
};
w.__v17 = true;
uaSave = w;
}
V.paintTargets();
}

      /* ── 50 · 51 — 시스템 · 데이터 패널 ───────────────────── */
function buildSystem() {
if (document.getElementById("v17System")) return;
const ref = document.getElementById("genportSection") || document.getElementById("acctCard");
const sec = V.section("v17System", "데이터 · 백업", "JSON · CSV", "브라우저가 읽은 실제 파일");
sec.innerHTML += `<div class="v17-body">
          <div class="v17-backup">
            <button class="v17-btn" type="button" data-bk="json">JSON 전체 백업</button>
            <button class="v17-btn" type="button" data-bk="csv">거래내역 CSV</button>
          </div>
          <div class="v17-note" id="v17BkNote">백업은 이 브라우저가 지금 읽은 실제 파일을 그대로 묶습니다(수정·업로드 없음).</div>
        </div>`;
V.after(ref, sec);
sec.addEventListener("click", async e => {
const b = e.target.closest("[data-bk]");
if (!b) return;
const k = b.getAttribute("data-bk");
if (k === "json") await backupJson();
else if (k === "csv") backupCsv();
else { HEALTH.at = 0; healthRun(); }
});
}
function download(name, text, type) {
const blob = new Blob([text], { type: type || "application/json;charset=utf-8" });
const a = document.createElement("a");
a.href = URL.createObjectURL(blob);
a.download = name;
document.body.appendChild(a);
a.click();
setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}
async function backupJson() {
const note = document.getElementById("v17BkNote");
if (note) note.textContent = "파일을 모으는 중입니다…";
const files = ["data.json", "kiwoom_live.json", "genport_live.json", "target_portfolio.json", "toss_pension.json",
          "mirae_wealthtech.json", "dividend_cache.json", "lottery.json", "notes.json", "seo.json", "naver_seo_live.json"];
const out = { generated_at: new Date().toISOString(), source: location.origin + location.pathname, files: {} };
let ok = 0;
for (const f of files) {
const j = await V.json("./" + f + "?t=" + Date.now());
if (j) { out.files[f] = j; ok++; }
}
const stamp = V.today().replace(/-/g, "");
download(`money-backup-${stamp}.json`, JSON.stringify(out, null, 1));
if (note) note.textContent = `${ok}개 파일 · ${(JSON.stringify(out).length / 1024).toFixed(0)}KB 백업을 내려받았습니다 (${new Date().toLocaleTimeString("ko-KR")})`;
if (typeof toast === "function") toast("백업 완료", `${ok}개 파일을 하나의 JSON으로 내려받았습니다.`, "hit", 3200);
}
function backupCsv() {
if (typeof payload === "undefined" || !payload) return;
const rows = typeof mergedTradeList === "function" ? mergedTradeList() : (payload.trades || []);
const head = ["date", "time", "source", "symbol", "side", "qty", "price", "amount", "fee", "tax", "pnl", "currency", "id"];
const esc2 = v => {
const s = String(v == null ? "" : v);
return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
};
const csv = [head.join(",")].concat(rows.map(t => head.map(k => esc2(t[k])).join(","))).join("\r\n");
download(`money-trades-${V.today().replace(/-/g, "")}.csv`, "\uFEFF" + csv, "text/csv;charset=utf-8");
const note = document.getElementById("v17BkNote");
if (note) note.textContent = `거래 ${rows.length}건 CSV를 내려받았습니다 (엑셀 한글 깨짐 방지 BOM 포함)`;
if (typeof toast === "function") toast("거래내역 CSV", `${rows.length}건을 내려받았습니다.`, "hit", 3000);
}
const HEALTH = { at: 0, busy: false, stamp: "", pending: false };
function healthPaint(rows) {
const box = document.getElementById("v17Health");
if (!box) return;
box.innerHTML = rows.map(r => `<div class="v17-health-row">
          <span class="v17-health-dot ${r.state}"></span>
          <div class="v17-health-nm">${esc(r.name)}<span>${esc(r.sub || "")}</span></div>
          <span class="v17-health-ms">${esc(r.ms || "—")}</span>
        </div>`).join("");
}
async function timed(url) {
const t0 = performance.now();
try {
const r = await MC.apiFetch(url, { cache: "no-store" });
const ms = Math.round(performance.now() - t0);
return { ok: r.ok, ms, status: r.status };
} catch (e) {
return { ok: false, ms: Math.round(performance.now() - t0), status: 0 };
}
}
async function healthRun() {
if (HEALTH.busy) return;
if (typeof payload === "undefined" || !payload) {
HEALTH.retry = (HEALTH.retry || 0) + 1;
if (HEALTH.retry < 30) setTimeout(healthRun, 600);
return;
}
HEALTH.retry = 0;
HEALTH.busy = true;
const now = Date.now();
        // PC 동기화 파일 시각 — 아직 안 읽었으면 파일에서 직접 확인한다.
if (typeof kwLiveRaw === "undefined" || !kwLiveRaw) {
const kl = await V.json("./kiwoom_live.json?t=" + Date.now());
if (kl && kl.updated_at) { try { kwLiveRaw = Object.assign(kwLiveRaw || {}, { updated_at: kl.updated_at }); } catch (e) { MC.warn("ext-seo-lottery.js:885 healthRun", e); } }
}
const syncStamp = (typeof payload !== "undefined" && payload && payload.updated_at) || "";
const liveStamp = (typeof kwLiveRaw !== "undefined" && kwLiveRaw && kwLiveRaw.updated_at) || "";
const ageMin = s => {
const m = String(s || "").match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
if (!m) return null;
const d = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
return Math.round((now - d.getTime()) / 60000);
};
const age = ageMin(liveStamp || syncStamp);
const st = (typeof krSessionNow === "function" ? krSessionNow() : { open: false }).open;
healthPaint([
{ name: "PC 동기화 (키움 1분)", sub: liveStamp ? `마지막 ${liveStamp}${age != null ? ` · ${age}분 전` : ""}` : "동기화 파일 없음",
state: age == null ? "bad" : (st ? (age <= 3 ? "ok" : age <= 10 ? "warn" : "bad") : (age <= 60 ? "ok" : "warn")),
ms: age == null ? "—" : age + "분" },
{ name: "실시간 데이터", sub: syncStamp ? `data.json ${syncStamp}` : "기준 시각 없음",
state: syncStamp ? "ok" : "warn", ms: ageMin(syncStamp) != null ? ageMin(syncStamp) + "분" : "—" },
{ name: "시세 중계 Worker", sub: "kr-stock-quote · indices", state: "busy", ms: "측정 중" },
{ name: "OKX 공개 API", sub: "BTC-USDT ticker", state: "busy", ms: "측정 중" },
{ name: "GitHub Pages", sub: "herzwolke7-lgtm/Money", state: "busy", ms: "측정 중" },
]);
const [w, o, g] = await Promise.all([
timed(QT.url + "/?indices=1"),
timed("https://www.okx.com/api/v5/market/ticker?instId=BTC-USDT"),
timed("https://herzwolke7-lgtm.github.io/Money/manifest.json?t=" + Date.now()),
]);
healthPaint([
{ name: "PC 동기화 (키움 1분)", sub: liveStamp ? `마지막 ${liveStamp}${age != null ? ` · ${age}분 전` : ""}` : "동기화 파일 없음",
state: age == null ? "bad" : (st ? (age <= 3 ? "ok" : age <= 10 ? "warn" : "bad") : (age <= 60 ? "ok" : "warn")),
ms: age == null ? "—" : age + "분" },
{ name: "실시간 데이터", sub: syncStamp ? `data.json ${syncStamp}` : "기준 시각 없음",
state: syncStamp ? "ok" : "warn", ms: ageMin(syncStamp) != null ? ageMin(syncStamp) + "분" : "—" },
{ name: "시세 중계 Worker", sub: w.ok ? "정상 응답" : `응답 실패 (${w.status || "네트워크"})`,
state: w.ok ? (w.ms < 1500 ? "ok" : "warn") : "bad", ms: w.ms + "ms" },
{ name: "OKX 공개 API", sub: o.ok ? "정상 응답" : `응답 실패 (${o.status || "CORS·네트워크"})`,
state: o.ok ? (o.ms < 1500 ? "ok" : "warn") : "bad", ms: o.ms + "ms" },
{ name: "GitHub Pages", sub: g.ok ? "사이트 응답" : `응답 실패 (${g.status || "네트워크"})`,
state: g.ok ? (g.ms < 2000 ? "ok" : "warn") : "warn", ms: g.ms + "ms" },
]);
const meta = document.getElementById("v17SystemMeta");
if (meta) meta.textContent = `Worker ${w.ms}ms · OKX ${o.ms}ms · GitHub ${g.ms}ms`;
HEALTH.at = Date.now();
HEALTH.stamp = (typeof payload !== "undefined" && payload && payload.updated_at) || "";
HEALTH.busy = false;
if (HEALTH.pending) { HEALTH.pending = false; setTimeout(healthRun, 200); }
}
function healthBindV17C() {
buildSystem();
window.__v18Health = healthRun;   // v18 연결 상태 팝오버의 '다시 측정'이 같은 측정기를 쓴다
if (!HEALTH.at || Date.now() - HEALTH.at > 60000) healthRun();
document.addEventListener("v17:sync", () => {
const stamp = (typeof payload !== "undefined" && payload && payload.updated_at) || "";
const stale = !HEALTH.at || Date.now() - HEALTH.at > 60000;
if (HEALTH.busy) { HEALTH.pending = true; return; }
if (stale || (stamp && stamp !== HEALTH.stamp)) healthRun();
});
}

      /* ── 초기 연결 ────────────────────────────────────────── */
function bootV17C() {
buildChecker(); paintPicks();
buildJackpot(); jackRender();
buildZones(); zonesRender();
buildPen(); penRender();
buildSeoSearch(); seoListRender();
buildAi(); aiRender();
buildMuse(); V.museRender();
buildDiag(); diagPaint();
buildSystem(); healthBindV17C();
okxSimBind();
targetsBind();
document.querySelectorAll("#notesView .pill-row").length && V.noteFilters();
if (typeof renderNotes === "function" && !renderNotes.__v17) {
const b = renderNotes;
const w = function () { const r = b.apply(this, arguments); try { V.noteFilters(); } catch (e) { MC.warn("ext-seo-lottery.js:960 bootV17C", e); } return r; };
w.__v17 = true;
renderNotes = w;
}
if (typeof renderSeo === "function" && !renderSeo.__v17) {
const b = renderSeo;
const w = function () { const r = b.apply(this, arguments); try { seoListRender(); aiRender(); } catch (e) { MC.warn("ext-seo-lottery.js:966 bootV17C", e); } return r; };
w.__v17 = true;
renderSeo = w;
}
if (typeof renderLottery === "function" && !renderLottery.__v17l) {
const b = renderLottery;
const w = function () { const r = b.apply(this, arguments); try { V.lotteryPanels(); } catch (e) { MC.warn("ext-seo-lottery.js:972 bootV17C", e); } return r; };
w.__v17l = true;
renderLottery = w;
}
if (typeof renderDividends === "function" && !renderDividends.__v17) {
const b = renderDividends;
const w = function () { const r = b.apply(this, arguments); try { V.dividendPanels(); } catch (e) { MC.warn("ext-seo-lottery.js:978 bootV17C", e); } return r; };
w.__v17 = true;
renderDividends = w;
}
if (typeof renderJournal === "function" && !renderJournal.__v17) {
const b = renderJournal;
const w = function () { const r = b.apply(this, arguments); try { if (V.jcalHook) V.jcalHook(); } catch (e) { MC.warn("ext-seo-lottery.js:984 bootV17C", e); } return r; };
w.__v17 = true;
renderJournal = w;
}
if (typeof wlApplyFilters === "function" && !wlApplyFilters.__v17) {
const b = wlApplyFilters;
const w = function () { const r = b.apply(this, arguments); try { if (currentMode === "worklog") V.museRender(); } catch (e) { MC.warn("ext-seo-lottery.js:990 bootV17C", e); } return r; };
w.__v17 = true;
wlApplyFilters = w;
}
if (typeof wlPickDate === "function" && !wlPickDate.__v17) {
const b = wlPickDate;
const w = function () { const r = b.apply(this, arguments); try { V.museRender(); } catch (e) { MC.warn("ext-seo-lottery.js:996 bootV17C", e); } return r; };
w.__v17 = true;
wlPickDate = w;
}
}
MC.registerBoot("v17C", bootV17C, 0);
})();
/* ══════════════════════════════════════════════════════════════════
   v21 (2026-12-14) — 복권 · 메모 · SEO 하이엔드 고도화 (스크립트)
   기존 함수는 감싸기만 하고(원본 보존), 새 화면은 이 파일에서 그린다.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";
var V21 = (window.V21 = window.V21 || {});
var $ = function (id) { return document.getElementById(id); };
var esc = function (s) {
return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
});
};
var nInt = function (v) { return Math.round(Number(v) || 0).toLocaleString("ko-KR"); };
var short = function (v) {
var n = Math.abs(Number(v) || 0);
if (n >= 10000) return String(Math.round(n / 1000) / 10).replace(/\.0$/, "") + "만";
if (n >= 1000) return String(Math.round(n / 100) / 10).replace(/\.0$/, "") + "천";
return nInt(n);
};
var won = function (v) { return nInt(v) + "원"; };
var jsStr = function (s) {
return String(s == null ? "" : s).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, "&quot;");
};

  /* ══════════════════════════════════════════════════════════════
     ① 복권 — 모의투자 상태 보드
     ══════════════════════════════════════════════════════════════ */
function simStats() {
var list = [];
try { list = (getTickets() || []).filter(function (t) { return t && t.simulated; }); } catch (e) { list = []; }
var spentSettled = 0, wonSum = 0, wins = 0, settled = 0, pending = 0, best = null;
list.forEach(function (t) {
var g;
try { g = gradeTicket(t); } catch (e) { return; }
if (!g || g.status === "추첨 대기") { pending++; return; }
settled++; spentSettled += 1000;
if (g.prize > 0) {
wins++; wonSum += g.prize;
if (!best || g.prize > best.prize) best = { prize: g.prize, round: t.round };
}
});
return {
games: list.length, settled: settled, pending: pending, spent: spentSettled,
won: wonSum, wins: wins, best: best,
net: wonSum - spentSettled,
rate: spentSettled ? (wonSum / spentSettled) * 100 : null
};
}
V21.simStats = simStats;

V21.simRender = function () {
var host = $("v21Sim");
if (!host || typeof lotData === "undefined" || !lotData) return;
var s = simStats();
var rt = [];
if (lotData.lotto && lotData.lotto.stats) rt.push("로또 제 " + (Number(lotData.lotto.stats.latest_round) + 1) + "회");
if (lotData.pension && lotData.pension.stats) rt.push("연금 제 " + (Number(lotData.pension.stats.latest_round) + 1) + "회");
var roundEl = $("v21SimRound");
if (roundEl) roundEl.textContent = rt.join(" · ");
var netTxt = (s.net > 0 ? "+" : "") + nInt(s.net) + "원";
var netCls = s.net > 0 ? "c-up" : s.net < 0 ? "c-down" : "c-flat";
var rateTxt = s.rate == null ? "—" : (Math.round(s.rate * 10) / 10).toFixed(1);
var barW = Math.max(0, Math.min(100, s.rate == null ? 0 : s.rate));
var bestTxt = s.best ? ("최고 " + won(s.best.prize) + " · " + s.best.round + "회") : "아직 당첨 없음";
var grid = $("v21SimStats");
if (grid) {
grid.innerHTML =
        '<div class="v21-sim-cell">' +
          '<div class="v21-sim-k">누적 모의 손익</div>' +
          '<div class="v21-sim-v ' + netCls + '">' + netTxt + "</div>" +
          '<div class="v21-sim-s">추첨 완료 ' + s.settled + "게임 · 투자 " + won(s.spent) + "</div>" +
        "</div>" +
        '<div class="v21-sim-cell">' +
          '<div class="v21-sim-k">누적 모의 당첨금</div>' +
          '<div class="v21-sim-v ' + (s.won > 0 ? "c-up" : "") + '">' + won(s.won) + "</div>" +
          '<div class="v21-sim-s">당첨 ' + s.wins + "게임 · " + bestTxt + "</div>" +
        "</div>" +
        '<div class="v21-sim-cell">' +
          '<div class="v21-sim-k">모의 회수율</div>' +
          '<div class="v21-sim-v">' + rateTxt + "<small>%</small></div>" +
          '<div class="v21-sim-s">회수 ' + won(s.won) + " ÷ 투자 " + won(s.spent) + "</div>" +
          '<div class="v21-sim-bar" role="img" aria-label="모의 회수율 ' + rateTxt + '%"><i style="width:' + barW.toFixed(1) + '%"></i></div>' +
        "</div>";
}
var note = $("v21SimNote");
if (note) {
note.innerHTML = "로또 5게임(<b>5,000원</b>) + 연금 5게임(<b>5,000원</b>)을 실제 구매 없이 기록만 남기는 검증 모드입니다. " +
        "추첨 전 <b>" + s.pending + "게임</b>은 손익·회수율에서 제외하고 추첨이 끝난 회차만 채점합니다. 실전 전환은 각 게임 <b>구매 저장</b>으로.";
}
host.setAttribute("data-sim-games", String(s.games));
};

  /* ══════════════════════════════════════════════════════════════
     ① 복권 — 구매 기록 (회차 · 모의/실전 · 번호 · 채점 · 삭제를 한 줄에)
     ══════════════════════════════════════════════════════════════ */
V21.renderTickets = function () {
var host = $("lotTicketRows");
if (!host || typeof getTickets !== "function") return;
var all = getTickets().filter(function (tk) { return tk.type === lotType; });
var list = all.filter(function (tk) {
return lotScope === "all" || (lotScope === "real" ? !tk.simulated : !!tk.simulated);
});
var realCnt = all.filter(function (t) { return !t.simulated; }).length;
var simCnt = all.length - realCnt;
var cnt = $("lotTicketCount");
if (cnt) cnt.textContent = "표시 " + list.length + "건 · 실전 " + realCnt + " · 모의 " + simCnt;
if (!list.length) {
host.innerHTML = '<div style="padding:12px 0;color:var(--ink-3);font-size:13px;">저장된 구매 내역이 없습니다. 위 추천 번호에서 <strong>구매 저장</strong>을 눌러보세요!</div>';
return;
}
host.innerHTML = list.map(function (tk) {
var g;
try { g = gradeTicket(tk); } catch (e) { g = { status: "-", prize: 0 }; }
var cls = g.prize > 0 ? "c-up" : (g.status === "추첨 대기" ? "c-flat" : "c-down");
var balls = tk.type === "lotto"
? (typeof renderLottoBalls === "function" ? renderLottoBalls(tk.nums) : "")
: (typeof renderPensionBalls === "function" ? renderPensionBalls(tk.group, tk.num) : "");
var id = jsStr(tk.id);
return '<div class="v21-tk">' +
        '<span class="v21-tk-r">' + esc(tk.round) + "회</span>" +
        '<span class="v21-tk-b ' + (tk.simulated ? "is-sim" : "is-real") + '">' + (tk.simulated ? "모의" : "실전") + "</span>" +
        '<span class="v21-tk-balls">' + balls + "</span>" +
        '<span class="v21-tk-st ' + cls + '">' + esc(g.status) + (g.prize > 0 ? "<small>" + won(g.prize) + "</small>" : "") + "</span>" +
        '<button type="button" class="v21-tk-x" aria-label="' + esc(tk.round) + '회 기록 삭제" onclick="deleteTicket(\'' + id + '\')">×</button>' +
        "</div>";
}).join("");
};

  /* ══════════════════════════════════════════════════════════════
     ① 복권 — 30번호 분산 레이더
     ══════════════════════════════════════════════════════════════ */
var RD = { sel: 0 };
function radarData() {
if (typeof lotData === "undefined" || !lotData || !lotData.lotto) return null;
var src = (typeof generatedPicks !== "undefined" && generatedPicks && generatedPicks.length)
? generatedPicks
: ((lotData.recommended || {}).lotto || []);
var games = src.filter(function (p) { return p && p.nums && p.nums.length === 6; }).slice(0, 5);
var cover = {};
games.forEach(function (p, i) { p.nums.forEach(function (n) { if (cover[n] == null) cover[n] = i; }); });
var draws = (lotData.lotto.draws || []).slice(0, 10);
var recent = {};
draws.forEach(function (d) { (d.nums || []).forEach(function (n) { recent[n] = (recent[n] || 0) + 1; }); });
var freq = (lotData.lotto.stats || {}).freq || {};
var ranks = {};
Object.keys(freq).map(function (k) { return [Number(k), Number(freq[k]) || 0]; })
.sort(function (a, b) { return b[1] - a[1]; })
.forEach(function (x, i) { ranks[x[0]] = i + 1; });
return { games: games, cover: cover, recent: recent, recentN: draws.length, freq: freq, ranks: ranks, round: games[0] && games[0].round };
}
V21.radarData = radarData;

V21.radarRender = function () {
var panel = $("v21Radar");
if (!panel) return;
var isLotto = (typeof lotType === "undefined" || lotType === "lotto");
panel.style.display = isLotto ? "" : "none";
if (!isLotto) return;
var d = radarData();
var grid = $("v21RadarGrid");
if (!d || !grid) return;
var coverN = Object.keys(d.cover).length;
var pct = coverN / 45 * 100;

var ring = $("v21RadarRing");
if (ring) ring.style.setProperty("--p", pct.toFixed(2));
var cov = $("v21RadarCover");
if (cov) cov.textContent = String(coverN);
var meta = $("v21RadarMeta");
if (meta) meta.textContent = (d.round ? "제 " + d.round + "회 · " : "") + "커버리지 " + (Math.round(pct * 10) / 10).toFixed(1) + "%";

var maxR = 1;
for (var i = 1; i <= 45; i++) maxR = Math.max(maxR, d.recent[i] || 0);
var cells = "";
for (var n = 1; n <= 45; n++) {
var on = d.cover[n] != null;
var f = (d.recent[n] || 0) / maxR;
cells += '<button type="button" class="v21-num' + (on ? " is-on" : "") + (RD.sel === n ? " is-sel" : "") + '"' +
        ' data-n="' + n + '" style="--f:' + f.toFixed(3) + '"' +
        ' aria-label="' + n + "번 · " + (on ? (d.cover[n] + 1) + "게임 추천" : "추천 제외") +
        " · 최근 " + d.recentN + "회 " + (d.recent[n] || 0) + '회 출현"' +
        ' onclick="V21.radarPick(' + n + ')">' +
        "<b>" + n + "</b>" + (on ? "<i>" + (d.cover[n] + 1) + "</i>" : "") +
        "</button>";
}
grid.innerHTML = cells;

var gamesNote = $("v21RadarGames");
if (gamesNote) {
gamesNote.innerHTML = d.games.length
? d.games.length + "게임 × 6 = <b>" + coverN + "개</b>" + (coverN === d.games.length * 6 ? " · 중복 0" : "")
: "추천 5게임을 불러오지 못했습니다";
}
V21.radarDetail();
};

V21.radarPick = function (n) {
RD.sel = (RD.sel === n) ? 0 : n;
var grid = $("v21RadarGrid");
if (grid) {
Array.prototype.forEach.call(grid.querySelectorAll(".v21-num"), function (b) {
b.classList.toggle("is-sel", Number(b.getAttribute("data-n")) === RD.sel);
});
}
V21.radarDetail();
};

V21.radarDetail = function () {
var el = $("v21RadarDetail");
if (!el) return;
var d = radarData();
if (!d) { el.textContent = ""; return; }
if (!RD.sel) {
el.innerHTML = "번호를 누르면 <b>이번 회차 몇 게임에 담겼는지</b>, 최근 10회 출현과 역대 순위를 보여줍니다.";
return;
}
var n = RD.sel;
var game = d.cover[n] != null ? (d.cover[n] + 1) + "게임" : "제외";
el.innerHTML = "<b>" + n + "번</b> · 이번 회차 <b>" + game + "</b> · 최근 " + d.recentN + "회 <b>" + (d.recent[n] || 0) + "회</b> 출현" +
      " · 역대 <b>" + nInt(d.freq[n] || 0) + "회</b>" + (d.ranks[n] ? " (" + d.ranks[n] + "위)" : "");
};

  /* ══════════════════════════════════════════════════════════════
     ① 복권 — 연금복권 720+ 끝자리 5개 분산 카드
     ══════════════════════════════════════════════════════════════ */
V21.penRender = function () {
var host = $("v21Pen");
if (!host || typeof lotData === "undefined" || !lotData || !lotData.pension) return;
var src = ((typeof lotType !== "undefined" && lotType === "pension") && typeof generatedPicks !== "undefined" && generatedPicks && generatedPicks.length)
? generatedPicks
: ((lotData.recommended || {}).pension || []);
var games = src.filter(function (p) { return p && p.num; }).slice(0, 5);
if (!games.length) return;
var round = games[0].round;
var meta = $("v21PenMeta");
if (meta) meta.textContent = (round ? "제 " + round + "회 · " : "") + games.length + "게임";

var ends = games.map(function (g) { return String(g.num).slice(-1); });
var uniq = {};
ends.forEach(function (x) { uniq[x] = 1; });
var uniqN = Object.keys(uniq).length;
var groups = {};
games.forEach(function (g) { groups[String(g.group)] = g; });
var groupN = Object.keys(groups).length;

var slots = "";
for (var d0 = 0; d0 <= 9; d0++) slots += '<span class="v21-dslot' + (uniq[String(d0)] ? " on" : "") + '">' + d0 + "</span>";
var ds = $("v21DigitSlots"); if (ds) ds.innerHTML = slots;

var bars = $("v21PenBars");
if (bars) {
bars.innerHTML =
        '<div class="v21-pen-bar"><span class="k">1~5조 커버</span><span class="track"><i style="width:' + (groupN / 5 * 100) + '%"></i></span><span class="v">' + groupN + "/5조</span></div>" +
        '<div class="v21-pen-bar"><span class="k">끝자리 분산</span><span class="track"><i style="width:' + (uniqN / 10 * 100) + '%"></i></span><span class="v">' + uniqN + "/10개</span></div>";
}

var tickets = [];
try { tickets = getTickets() || []; } catch (e) { tickets = []; }
var rows = [1, 2, 3, 4, 5].map(function (g) {
var gm = groups[String(g)];
if (!gm) {
return '<div class="v21-pen-row"><span class="v21-pen-g">' + g + '조</span><span class="v21-pen-mid">이 조 게임이 없습니다</span><span></span><span class="v21-pen-st">—</span></div>';
}
var digits = String(gm.num).split("");
var boxes = digits.map(function (ch, i) {
return '<span class="v21-pd' + (i === digits.length - 1 ? " is-end" : "") + '">' + esc(ch) + "</span>";
}).join("");
var st = "추첨 대기";
var tk = tickets.filter(function (t) {
return t.type === "pension" && Number(t.round) === Number(gm.round) && String(t.group) === String(g) && String(t.num) === String(gm.num);
})[0];
if (tk) {
try { var gr = gradeTicket(tk); if (gr && gr.status) st = gr.status; } catch (e) { MC.warn("ext-seo-lottery.js:1276 radarData", e); }
}
var win = st.indexOf("당첨") >= 0;
return '<div class="v21-pen-row">' +
        '<span class="v21-pen-g">' + g + "조</span>" +
        '<span class="v21-pen-digits">' + boxes + "</span>" +
        '<span class="v21-pen-mid">끝자리 <b>' + esc(digits[5]) + "</b> · 앞 5자리는 자리별 전이 12배 가중</span>" +
        '<span class="v21-pen-st' + (win ? " is-win" : "") + '">' + esc(st) + "</span>" +
        "</div>";
}).join("");
var rowsEl = $("v21PenRows"); if (rowsEl) rowsEl.innerHTML = rows;

var gauge = $("v21PenGauge");
if (gauge) {
gauge.style.setProperty("--p", (uniqN / 10 * 100).toFixed(1));
var b = gauge.querySelector("b");
if (b) b.innerHTML = (uniqN * 10) + "<small>%</small>";
}
var foot = $("v21PenFoot");
if (foot) {
foot.innerHTML = "끝자리 <b>" + uniqN + "개</b>가 서로 달라 7등(1,000원) 이상을 <b>" + (uniqN * 10) + "%</b> 확률로 노립니다. " +
        "1~5조를 모두 담아 조(1/5) 조건은 <b>100%</b> 커버하고, 나머지 자리는 자리별 전이 12배·최근 20회 2배 가중으로 채웁니다. " +
        "1등(조+6자리 일치)은 월 700만원 × 20년입니다.";
}
};

  /* ══════════════════════════════════════════════════════════════
     ① 복권 — 세후 실수령 계산기 (로또 모드)
     ══════════════════════════════════════════════════════════════ */
function taxBar(v) {
var tax = (typeof lotTaxOf === "function") ? lotTaxOf(v) : 0;
var pct = v > 0 ? Math.min(100, tax / v * 100) : 0;
var label = (typeof lotTaxRateLabel === "function") ? lotTaxRateLabel(v) : (tax > 0 ? "22%" : "—");
return '<span class="bar"><span class="track"><i style="width:' + pct.toFixed(1) + '%"></i></span>' +
      '<span class="rate' + (v > 0 && tax === 0 ? " is-free" : "") + '">' + esc(label) + "</span></span>";
}
function netHtml(v) {
if (!(v > 0)) return '<span style="color:var(--ink-4);">—</span>';
var tax = (typeof lotTaxOf === "function") ? lotTaxOf(v) : 0;
return won(v - tax) + "<small>세금 " + (tax > 0 ? won(tax) : "없음") + "</small>";
}

V21.taxLotto = function () {
var body = $("lotTaxBody");
if (!body) return;
if (typeof lotTaxPills === "function") { try { lotTaxPills(); } catch (e) { MC.warn("ext-seo-lottery.js:1321 netHtml", e); } }
var meta = $("lotTaxMeta");
if (meta) meta.textContent = "기타소득세 22% / 33% · 200만원 이하 비과세";
var note = $("lotTaxNote");
if (note) { note.textContent = ""; note.style.display = "none"; }

var amt = Math.max(0, Math.round(Number(LOT_TAX.amounts[1]) || 0));
var d = (typeof lotInsCurrent === "function") ? lotInsCurrent() : null;
    // 비어 있으면 그 회차 실제 1인당 당첨금으로 채운다 — 빈 계산기보다 바로 쓸 수 있는 값이 낫다.
if (!amt && d && Number(d.first_amt) > 0) {
amt = Math.round(Number(d.first_amt));
LOT_TAX.amounts[1] = amt;
}
var tax = (typeof lotTaxOf === "function") ? lotTaxOf(amt) : 0;
var net = amt - tax;
var share = amt ? (net / amt * 100) : 0;
var max = Math.max(2000000000, amt);
var fill = max ? Math.min(100, amt / max * 100) : 0;
var chips = [100000000, 300000000, 500000000, 1000000000, 2000000000];
var chipLabels = ["1억", "3억", "5억", "10억", "20억"];

var chipHtml = chips.map(function (v, i) {
return '<button type="button" class="v21-tax-chip' + (amt === v ? " is-on" : "") + '" onclick="V21.taxSet(' + v + ')">' + chipLabels[i] + "</button>";
}).join("");
if (d && d.first_amt) {
chipHtml += '<button type="button" class="v21-tax-chip' + (amt === Number(d.first_amt) ? " is-on" : "") + '" onclick="V21.taxSet(' + Number(d.first_amt) + ')">' + d.round + "회 실제</button>";
}
var rowHtml = [2, 3].map(function (r) {
var v = Math.max(0, Math.round(Number(LOT_TAX.amounts[r]) || 0));
return '<div class="v21-tax-row">' +
        '<span class="rk">' + r + "등</span>" +
        '<input class="in" type="text" inputmode="numeric" data-tk="' + r + '" value="' + (v > 0 ? nInt(v) : "") + '" placeholder="세전 당첨금 입력" aria-label="' + r + '등 세전 당첨금" oninput="V21.taxEdit(this)">' +
        '<span id="v21TaxBar' + r + '">' + taxBar(v) + "</span>" +
        '<span class="net" id="v21TaxNet' + r + '">' + netHtml(v) + "</span>" +
        "</div>";
}).join("");

body.innerHTML =
      '<div class="v21-tax-top">' +
        '<div class="v21-tax-l">' +
          '<div class="v21-tax-k">1등 세전 당첨금 — 직접 입력하거나 슬라이더로 조정</div>' +
          '<div class="v21-tax-inline">' +
            '<input class="v21-tax-in" id="v21TaxAmt" type="text" inputmode="numeric" value="' + (amt > 0 ? nInt(amt) : "") + '" placeholder="예: 1,465,062,394" aria-label="1등 세전 당첨금">' +
            '<span class="v21-tax-unit">원</span>' +
          "</div>" +
          '<input class="v21-tax-range" id="v21TaxRange" type="range" min="0" max="' + max + '" step="10000000" value="' + amt + '"' +
            ' style="--fill:' + fill.toFixed(2) + '%" aria-label="1등 세전 당첨금 슬라이더 (1천만원 단위)">' +
          '<div class="v21-tax-chips">' + chipHtml + "</div>" +
        "</div>" +
        '<div class="v21-tax-r">' +
          '<div class="v21-dial" style="--p:' + Math.max(0, Math.min(100, share)).toFixed(1) + '">' +
            '<span class="v21-dial-b"><b>' + (Math.round(share * 10) / 10).toFixed(1) + '<small style="font-size:9px;">%</small></b><span>실수령 비중</span></span>' +
          "</div>" +
          '<div class="v21-tax-sum">' +
            '<div class="k">세후 실수령</div>' +
            '<div class="v" id="v21TaxNet">' + (amt > 0 ? won(net) : "—") + "</div>" +
            '<div class="s" id="v21TaxTax">' + (amt > 0 ? "세금 <b>" + won(tax) + "</b> · " + esc(lotTaxRateLabel(amt)) : "금액을 넣으면 바로 계산합니다") + "</div>" +
          "</div>" +
        "</div>" +
      "</div>" +
      '<div class="v21-tax-rows">' +
        '<div class="v21-tax-row is-lead">' +
          '<span class="rk">1등</span>' +
          '<span class="fix" id="v21TaxFix1">' + (amt > 0 ? nInt(amt) + "원" : "위에서 입력") + "</span>" +
taxBar(amt) +
          '<span class="net" id="v21TaxNet1">' + netHtml(amt) + "</span>" +
        "</div>" +
rowHtml +
        '<div class="v21-tax-row"><span class="rk">4등</span><span class="fix">50,000원 (고정)</span><span class="free-pill"><span>비과세</span></span><span class="net">50,000원</span></div>' +
        '<div class="v21-tax-row"><span class="rk">5등</span><span class="fix">5,000원 (고정)</span><span class="free-pill"><span>비과세</span></span><span class="net">5,000원</span></div>' +
      "</div>" +
      '<p class="v21-tax-foot">복권 당첨금은 <b>기타소득</b>입니다. 200만원 이하 <b>비과세</b>, 3억원 이하 <b>22%</b>(소득세 20% + 지방소득세 2%), ' +
        "3억원 초과분은 <b>33%</b>(초과분에만 적용). 1등은 그 회차 실제 1인당 당첨금으로 채워지고, 2·3등은 판매량에 따라 매주 달라져 직접 입력하면 바로 계산합니다. " +
        "원 단위 반올림이라 실제 지급 시 10원 미만 절사로 몇 원 차이가 날 수 있습니다.</p>";

var inp = $("v21TaxAmt"), rng = $("v21TaxRange");
if (inp) inp.addEventListener("input", function () { V21.taxInput(inp); });
if (rng) rng.addEventListener("input", function () {
LOT_TAX.amounts[1] = Number(rng.value) || 0;
if (inp) inp.value = nInt(LOT_TAX.amounts[1]);
V21.taxSync();
});
};

V21.taxSet = function (v) {
LOT_TAX.amounts[1] = Math.max(0, Number(v) || 0);
var inp = $("v21TaxAmt"), rng = $("v21TaxRange");
if (inp) inp.value = nInt(LOT_TAX.amounts[1]);
if (rng) rng.value = String(LOT_TAX.amounts[1]);
V21.taxSync();
};

V21.taxInput = function (el) {
var v = Math.max(0, Number(String(el.value || "").replace(/[^0-9]/g, "")) || 0);
LOT_TAX.amounts[1] = v;
var fmt = v > 0 ? nInt(v) : "";
if (el.value !== fmt) el.value = fmt;
var rng = $("v21TaxRange");
if (rng) {
if (Number(rng.max) < v) rng.max = String(v);
rng.value = String(v);
}
V21.taxSync();
};

V21.taxEdit = function (el) {
var r = Number(el.getAttribute("data-tk"));
var v = Math.max(0, Number(String(el.value || "").replace(/[^0-9]/g, "")) || 0);
LOT_TAX.amounts[r] = v;
var fmt = v > 0 ? nInt(v) : "";
if (el.value !== fmt) el.value = fmt;
var bar = $("v21TaxBar" + r), net = $("v21TaxNet" + r);
if (bar) bar.innerHTML = taxBar(v);
if (net) net.innerHTML = netHtml(v);
};

V21.taxSync = function () {
var amt = Math.max(0, Math.round(Number(LOT_TAX.amounts[1]) || 0));
var tax = (typeof lotTaxOf === "function") ? lotTaxOf(amt) : 0;
var net = amt - tax;
var share = amt ? (net / amt * 100) : 0;
var d = (typeof lotInsCurrent === "function") ? lotInsCurrent() : null;
var dial = document.querySelector("#lotTaxBody .v21-dial");
if (dial) {
dial.style.setProperty("--p", Math.max(0, Math.min(100, share)).toFixed(1));
var b = dial.querySelector("b");
if (b) b.innerHTML = (Math.round(share * 10) / 10).toFixed(1) + '<small style="font-size:9px;">%</small>';
}
var netEl = $("v21TaxNet");
if (netEl) netEl.textContent = amt > 0 ? won(net) : "—";
var taxEl = $("v21TaxTax");
if (taxEl) taxEl.innerHTML = amt > 0 ? "세금 <b>" + won(tax) + "</b> · " + esc(lotTaxRateLabel(amt)) : "금액을 넣으면 바로 계산합니다";
var fix1 = $("v21TaxFix1");
if (fix1) fix1.textContent = amt > 0 ? nInt(amt) + "원" : "위에서 입력";
var row1 = document.querySelector("#lotTaxBody .v21-tax-row");
if (row1) {
var barHost = row1.querySelector(".bar");
if (barHost) barHost.outerHTML = taxBar(amt);
var n1 = $("v21TaxNet1");
if (n1) n1.innerHTML = netHtml(amt);
}
var rng = $("v21TaxRange");
if (rng) {
var max = Math.max(2000000000, amt);
if (String(rng.max) !== String(max)) rng.max = String(max);
rng.value = String(amt);
rng.style.setProperty("--fill", (max ? Math.min(100, amt / max * 100) : 0).toFixed(2) + "%");
}
Array.prototype.forEach.call(document.querySelectorAll("#lotTaxBody .v21-tax-chip"), function (btn) {
var label = btn.textContent, val = -1;
if (label === "1억") val = 1e8;
else if (label === "3억") val = 3e8;
else if (label === "5억") val = 5e8;
else if (label === "10억") val = 1e9;
else if (label === "20억") val = 2e9;
else if (d && d.first_amt) val = Number(d.first_amt);
btn.classList.toggle("is-on", amt > 0 && val === amt);
});
};

  /* ══════════════════════════════════════════════════════════════
     ③ SEO — 3포털 색인 링 요약 + 30일 트래픽
     ══════════════════════════════════════════════════════════════ */
V21.seoTopRender = function () {
var host = $("v21SeoTop");
if (!host || typeof seoData === "undefined" || !seoData) return;
var posts = seoData.posts || [];
var total = posts.length;
if (!total) return;
var isOk = function (v) { return String(v || "").trim() === "색인됨"; };
var g = 0, n = 0, d = 0, allOk = 0;
posts.forEach(function (p) {
var a = isOk(p.google), b = isOk(p.naver), c = isOk(p.daum);
if (a) g++;
if (b) n++;
if (c) d++;
if (a && b && c) allOk++;
});
var all = (g + n + d) / (total * 3) * 100;
var pct = function (x) { return x / total * 100; };
var cell = function (name, cls, p, v, basis, c) {
return '<div class="v21-gcell' + (cls ? " " + cls : "") + '">' +
        '<div class="v21-gauge" style="--p:' + p.toFixed(1) + ';--c:var(' + c + ')">' +
          "<b>" + (Math.round(p * 10) / 10).toFixed(1) + "<small>%</small></b>" +
        "</div>" +
        '<div class="n">' + name + "</div>" +
        '<div class="s">' + basis + "</div>" +
        "</div>";
};
var rings = $("v21SeoRings");
if (rings) {
rings.innerHTML =
cell("구글", "", pct(g), g, nInt(g) + "/" + nInt(total) + "글", "--v21-g") +
cell("네이버", "", pct(n), n, nInt(n) + "/" + nInt(total) + "글", "--v21-n") +
cell("다음", "", pct(d), d, nInt(d) + "/" + nInt(total) + "글", "--v21-d") +
cell("통합", "is-all", all, g + n + d, nInt(g + n + d) + "/" + nInt(total * 3) + "칸", "--accent");
}
var meta = $("v21SeoMeta");
if (meta) meta.textContent = "통합 " + (Math.round(all * 10) / 10).toFixed(1) + "% · " + nInt(total) + "글 × 3포털";

var P = seoData.portals || {};
var nv = P.naver || {}, gg = P.google || {}, dm = P.daum || {};
var g28 = gg.period_28d || {};
var tc = $("v21SeoTraffic");
if (tc) {
tc.innerHTML =
        '<div class="v21-tcell is-n"><div class="k"><i></i>네이버 · 최근 30일</div>' +
          '<div class="v">' + short(nv.clicks || 0) + "<small>클릭</small></div>" +
          '<div class="s">노출 ' + short(nv.impressions || 0) + " · CTR " + (nv.ctr != null ? nv.ctr + "%" : "-") + "</div></div>" +
        '<div class="v21-tcell"><div class="k"><i></i>구글 · 최근 28일</div>' +
          '<div class="v">' + short(g28.clicks || 0) + "<small>클릭</small></div>" +
          '<div class="s">노출 ' + short(g28.impressions || 0) + " · CTR " + (g28.ctr != null ? g28.ctr + "%" : "-") + "</div></div>" +
        '<div class="v21-tcell is-d"><div class="k"><i></i>다음 · 10주 평균</div>' +
          '<div class="v">' + short(dm.weekly_impr || 0) + "<small>노출</small></div>" +
          '<div class="s">주간 수집 ' + short(dm.weekly_crawl || 0) + " · 오늘 검색 " + nInt(dm.today_impr || 0) + "</div></div>";
}
var foot = $("v21SeoFoot");
if (foot) {
var g3 = seoData.portals && seoData.portals.google ? seoData.portals.google : {};
foot.innerHTML = "3포털 모두 색인 <b>" + nInt(allOk) + "편</b> · 한 곳이라도 빠진 글 <b>" + nInt(total - allOk) + "편</b> · " +
        "구글 3개월 <b>" + nInt(g3.clicks || 0) + "클릭</b>" + (g3.avg_pos != null ? " (평균 " + g3.avg_pos + "위)" : "") + " · " +
        "네이버 30일 클릭 전월 대비 <b>" + esc(nv.growth_clicks || "-") + "</b> · " +
        "목표 <b>" + esc("일 $" + ((seoData.goal || {}).daily_adsense_usd != null ? seoData.goal.daily_adsense_usd : 100)) + "</b>" +
((seoData.goal || {}).target_daily_pv ? " · 일 PV " + nInt(seoData.goal.target_daily_pv) : "") +
        " — 값은 seo.json · naver_seo_live.json 실측 기록 그대로입니다.";
}

    // 옛 카드 3개는 새 요약과 같은 숫자를 되풀이했다 — AI 브리핑 배지만 옮겨오고 카드는 접는다.
try {
var ai = $("seoAiBadge");
if (ai && ai.parentElement !== host) {
var anchor = foot && foot.parentElement === host ? foot : null;
if (anchor) host.insertBefore(ai, anchor); else host.appendChild(ai);
}
["seoKpiGrid", "seoGaugeRows"].forEach(function (id) {
var el = $(id);
var sec = el && el.closest("section");
if (sec && sec !== host) sec.classList.add("v21-merged");
});
} catch (e) { MC.warn("ext-seo-lottery.js:1560 netHtml", e); }
};

  /* ══════════════════════════════════════════════════════════════
     ③ SEO — 색인 레이더 매트릭스 (마이크로 인디케이터)
     ══════════════════════════════════════════════════════════════ */
V21.smxRender = function () {
var grid = $("smxGrid");
if (!grid) return;
var rows = (typeof smxRows === "function") ? smxRows() : [];
if (!rows.length) {
var m0 = $("smxMeta");
if (m0) m0.textContent = "SEO 데이터를 아직 읽지 못했습니다";
return;
}
V14.smx.rows = rows;
var ok = 0, one = 0, two = 0, unidx = 0;
rows.forEach(function (r) {
if (r.miss === 0) ok++; else if (r.miss === 1) one++; else two++;
if (r.miss) unidx++;
});
var total = rows.length;
grid.innerHTML = rows.map(function (r) {
var cls = r.miss === 0 ? "" : r.miss === 1 ? " is-one" : " is-two";
var dots = '<i class="' + (r.g ? "on" : "off") + '"></i><i class="' + (r.n ? "on" : "off") + '"></i><i class="' + (r.d ? "on" : "off") + '"></i>';
return '<button type="button" class="smx-t' + cls + '" data-i="' + r.i + '"' +
        ' aria-label="' + esc(r.title) + " · 구글 " + (r.g ? "색인" : "미색인") + " · 네이버 " + (r.n ? "색인" : "미색인") + " · 다음 " + (r.d ? "색인" : "미색인") + '">' +
dots + "</button>";
}).join("");
var totalEl = $("smxTotal");
if (totalEl) totalEl.textContent = total + "글 × 3포털";
var leg = $("smxLegend");
if (leg) {
var p = function (x) { return (x / total * 100).toFixed(0); };
leg.innerHTML =
        '<span class="it"><i style="background:var(--smx-ok)"></i>3포털 모두 <b>' + ok + "</b> · " + p(ok) + "%</span>" +
        '<span class="it"><i style="background:var(--smx-one)"></i>1곳 미색인 <b>' + one + "</b> · " + p(one) + "%</span>" +
        '<span class="it"><i style="background:var(--smx-two)"></i>2곳 이상 <b>' + two + "</b> · " + p(two) + "%</span>" +
        '<span class="it is-sum">미색인 누계 <b>' + unidx + "</b></span>";
}
if (typeof smxPaintFilter === "function") smxPaintFilter();
if (typeof smxInsp === "function") smxInsp(V14.smx.lock >= 0 ? V14.smx.lock : null);
};

  /* ══════════════════════════════════════════════════════════════
     ② 메모 — 카드 목록 · 고정 · 더 보기 · 드로어
     ══════════════════════════════════════════════════════════════ */
var N = { limit: 24, sig: "" };
var PIN_KEY = "money.noteStars.v1";
var WD = ["일", "월", "화", "수", "목", "금", "토"];

function pins() {
try {
var a = JSON.parse(MC.store.get(PIN_KEY) || "[]");
return Array.isArray(a) ? a.map(String) : [];
} catch (e) { return []; }
}
function pinHas(id) { return pins().indexOf(String(id)) >= 0; }
function pinToggle(id) {
var a = pins(), i = a.indexOf(String(id));
if (i >= 0) a.splice(i, 1); else a.unshift(String(id));
try { MC.store.set(PIN_KEY, JSON.stringify(a)); } catch (e) { MC.warn("ext-seo-lottery.js:1621 pinToggle", e); }
return i < 0;
}
V21.pins = pins;

function tagOfChip() {
var c = document.querySelector("#v17TagBar .v17-chip.is-on[data-ntag]");
return c ? String(c.getAttribute("data-ntag") || "") : "";
}
function starOnly() {
return !!document.querySelector("#v17TagBar .v17-chip.is-on[data-nstar]");
}

function noteList() {
if (typeof notesData === "undefined" || !notesData) return [];
var el = $("noteSearch");
var q = (el && el.value ? el.value : "").trim().toLowerCase();
var tag = tagOfChip();
var onlyStar = starOnly();
var pinIds = onlyStar ? pins() : null;
return (notesData.notes || [])
.filter(function (n) {
if (typeof noteCat !== "undefined" && noteCat !== "all") {
if (noteCat === "high" ? n.priority !== "high" : n.category !== noteCat) return false;
}
if (tag && [n.title, n.summary, n.full_text].join(" ").indexOf(tag) < 0) return false;
if (onlyStar && pinIds.indexOf(String(n.id)) < 0) return false;
if (!q) return true;
return [n.title, n.summary, n.full_text].join(" ").toLowerCase().indexOf(q) >= 0;
})
.map(function (n) { return Object.assign({}, n, { _when: noteWhen(n) }); })
.sort(function (a, b) { return String(b._when.stamp).localeCompare(String(a._when.stamp)); });
}
V21.noteList = noteList;

function catOf(n) {
if (typeof catLabel === "object" && catLabel) return catLabel[n.category] || n.category || "메모";
return n.category || "메모";
}
function dayLabel(d) {
var m = String(d || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
if (!m) return { main: d || "날짜 미상", wd: "" };
var dt = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
return { main: m[2] + "." + m[3], wd: WD[dt.getDay()] + "요일" };
}
function cardHtml(n) {
var t = String(n.title || "").replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF]\s*/u, "");
var id = jsStr(n.id);
return '<div class="note-row v21-card" data-nid="' + esc(n.id) + '" role="button" tabindex="0"' +
      ' aria-label="' + esc(t) + ' 원문 열기"' +
      ' onclick="V21.noteOpen(\'' + id + '\')"' +
      ' onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();V21.noteOpen(\'' + id + '\')}">' +
      '<div class="note-top v21-card-top">' +
        '<span class="note-meta" style="display:inline-flex;align-items:center;gap:6px;">' +
          '<span class="v21-time">' + esc(n._when.time || "-") + "</span>" +
          '<span class="note-cat-tag">' + esc(catOf(n)) + "</span>" +
        "</span>" +
      "</div>" +
      '<div class="note-title">' + esc(t) + "</div>" +
      '<div class="note-summary">' + esc(n.summary || "") + "</div>" +
      '<div class="note-toggle-hint">원문 보기 →</div>' +
      '<div class="note-full"></div>' +
      "</div>";
}
function pinsHtml(list) {
return '<div class="v21-pins">' +
      '<div class="v21-pins-h">★ 고정한 메모<b>' + list.length + "건</b></div>" +
list.map(function (n) {
return '<button type="button" class="v21-pin-row" onclick="V21.noteOpen(\'' + jsStr(n.id) + '\')">' +
          '<span class="d">' + esc(String(n._when.date || "").slice(5)) + " " + esc(n._when.time || "") + "</span>" +
          '<span class="t">' + esc(String(n.title || "").replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF]\s*/u, "")) + "</span>" +
          "</button>";
}).join("") +
      "</div>";
}

function renderNotes21() {
if (typeof notesData === "undefined" || !notesData) return;
var upd = $("notesUpdated");
if (upd) upd.textContent = notesData.updated_at || "-";
var el = $("noteSearch");
var q = (el && el.value ? el.value : "").trim();
var sig = q + "|" + (typeof noteCat !== "undefined" ? noteCat : "all") + "|" + tagOfChip() + "|" + (starOnly() ? 1 : 0);
if (sig !== N.sig) { N.sig = sig; N.limit = 24; }
var host = $("notesList");
if (!host) return;
if (typeof renderNoteTimeline === "function") { try { renderNoteTimeline(); } catch (e) { MC.warn("ext-seo-lottery.js:1707 renderNotes21", e); } }
var list = noteList();
if (!list.length) {
host.innerHTML = '<div style="padding:22px 0;text-align:center;color:var(--ink-3);font-size:12.5px;">조건에 맞는 알림 메모가 없습니다.</div>';
var c0 = $("notesCount");
if (c0) c0.textContent = "0건";
return;
}
var pinIds = pins();
var pinned = list.filter(function (n) { return pinIds.indexOf(String(n.id)) >= 0; }).slice(0, 5);
var shown = list.slice(0, N.limit);
var groups = {};
shown.forEach(function (n) {
var d = n._when.date || "날짜 미상";
(groups[d] = groups[d] || []).push(n);
});
var html = pinned.length ? pinsHtml(pinned) : "";
Object.keys(groups).sort(function (a, b) { return b.localeCompare(a); }).forEach(function (d) {
var lab = dayLabel(d);
html += '<div class="v21-nday note-date-group" data-ndate="' + esc(d) + '">' +
        '<div class="v21-nday-h"><span class="v21-nday-d">' + esc(lab.main) + '</span><span class="v21-nday-w">' + esc(lab.wd) + "</span>" +
        '<span class="v21-nday-line"></span><span class="v21-nday-c">' + groups[d].length + "건</span></div>" +
        '<div class="v21-ncards">' + groups[d].map(cardHtml).join("") + "</div>" +
        "</div>";
});
if (list.length > shown.length) {
html += '<div class="v21-more"><button type="button" onclick="V21.moreNotes()">더 보기<span>+' +
Math.min(24, list.length - shown.length) + " / 남은 " + (list.length - shown.length) + "건</span></button></div>";
}
host.innerHTML = html;
try { var vv = window.V17 || window.V; if (vv && typeof vv.noteFilters === "function") vv.noteFilters(); } catch (e) { MC.warn("ext-seo-lottery.js:1737 renderNotes21", e); }
N.lastLen = list.length; N.lastShown = shown.length;
V21.syncCount();
bindTagbar();
if (q && typeof v14HlQuery === "function") {
Array.prototype.forEach.call(host.querySelectorAll(".note-title, .note-summary"), function (n2) {
v14HlQuery(n2, q);
});
}
}
V21.moreNotes = function () {
N.limit += 24;
renderNotes21();
};
V21.renderNotes = renderNotes21;

  // 고정한 메모 미리보기 — 목록을 다시 그리지 않고 핀 블록만 갈아끼운다.
V21.paintPins = function () {
var host = $("notesList");
if (!host || typeof notesData === "undefined" || !notesData) return;
var pinIds = pins();
var pinned = noteList().filter(function (n) { return pinIds.indexOf(String(n.id)) >= 0; }).slice(0, 5);
var box = host.querySelector(".v21-pins");
if (!pinned.length) { if (box) box.remove(); return; }
var html = pinsHtml(pinned);
if (box) box.outerHTML = html;
else host.insertAdjacentHTML("afterbegin", html);
};

  // 태그·북마크 필터 — 목록을 다시 그려 ‘걸린 것만’ 남기고 건수도 그것을 센다.
function bindTagbar() {
var bar = $("v17TagBar");
if (!bar || bar.__v21bind) return;
bar.__v21bind = true;
bar.addEventListener("click", function () {
Promise.resolve().then(function () { renderNotes21(); });
});
}
document.addEventListener("click", function (e) {
var t = e.target;
if (!t || !t.closest || !t.closest("#notesList .v17-star")) return;
setTimeout(function () { try { V21.paintPins(); } catch (err) { MC.warn("ext-seo-lottery.js:1778 bindTagbar", err); } }, 40);
}, true);

  // 태그·북마크 필터가 걸려 있지 않을 때만 건수 문구를 우리 기준으로 맞춘다(V17 noteFilters가 덮어쓰므로).
V21.syncCount = function () {
var cnt = $("notesCount");
if (!cnt) return;
var len = N.lastLen == null ? 0 : N.lastLen, shown = N.lastShown == null ? len : N.lastShown;
cnt.textContent = len > shown ? len + "건 · " + shown + "건 표시" : len + "건";
};
function wrapNoteFilters() {
var vv0 = window.V17 || window.V;
if (!vv0 || typeof vv0.noteFilters !== "function" || vv0.noteFilters.__v21) return;
var base = vv0.noteFilters;
var fn = function () {
var r = base.apply(this, arguments);
try { V21.syncCount(); } catch (e) { MC.warn("ext-seo-lottery.js:1794 wrapNoteFilters", e); }
return r;
};
fn.__v21 = true;
vv0.noteFilters = fn;
}

  /* ── 드로어 ───────────────────────────────────────────────── */
var DW = { open: false, list: [], idx: 0, dirty: false };

function drawDrawer() {
var box = $("v21Drawer");
if (!box) return;
var n = DW.list[DW.idx];
if (!n) return;
var t = String(n.title || "").replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF]\s*/u, "");
var w = n._when || (typeof noteWhen === "function" ? noteWhen(n) : { date: "", time: "" });
var body = "";
try { body = formatNoteFull(n.full_text || n.summary || ""); } catch (e) { body = '<p class="nf-p">' + esc(n.summary || "") + "</p>"; }
var pinned = pinHas(n.id);
var starPath = '<path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.5 9.8l5.9-.8z"/>';
box.innerHTML =
      '<div class="v21-dw-head">' +
        '<div class="v21-dw-meta">' +
          '<span class="v21-time">' + esc(w.time || "-") + "</span>" +
          '<span class="v21-dw-cat">' + esc(catOf(n)) + "</span>" +
          '<span class="v21-dw-date">' + esc(w.date || "") + "</span>" +
          '<button type="button" class="v21-dw-x" id="v21DwClose" aria-label="닫기" onclick="V21.noteClose()">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
          "</button>" +
        "</div>" +
        '<div class="v21-dw-t">' + esc(t) + "</div>" +
(n.summary ? '<div class="v21-dw-sum">' + esc(n.summary) + "</div>" : "") +
      "</div>" +
      '<div class="v21-dw-body">' + body + "</div>" +
      '<div class="v21-dw-foot">' +
        '<button type="button" class="v21-dw-pin' + (pinned ? " is-on" : "") + '" id="v21DwPin" onclick="V21.notePin()" aria-pressed="' + pinned + '">' +
          '<svg viewBox="0 0 24 24" width="12" height="12" fill="' + (pinned ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">' + starPath + "</svg>" +
(pinned ? "고정됨" : "고정") +
        "</button>" +
        '<button type="button" class="btn-ghost" onclick="V21.noteStep(-1)" aria-label="이전 메모">◀ 이전</button>' +
        '<button type="button" class="btn-ghost" onclick="V21.noteStep(1)" aria-label="다음 메모">다음 ▶</button>' +
        '<span class="v21-dw-idx">' + (DW.idx + 1) + " / " + DW.list.length + "</span>" +
      "</div>";
}

V21.noteOpen = function (id) {
if (typeof notesData === "undefined" || !notesData) return;
var list = noteList();
var idx = -1, i;
for (i = 0; i < list.length; i++) if (String(list[i].id) === String(id)) { idx = i; break; }
if (idx < 0) {
var all = notesData.notes || [];
var found = null;
for (i = 0; i < all.length; i++) if (String(all[i].id) === String(id)) { found = all[i]; break; }
if (!found) return;
list = [Object.assign({}, found, { _when: noteWhen(found) })];
idx = 0;
}
DW.list = list; DW.idx = idx; DW.open = true;
drawDrawer();
var host = $("v21DHost");
if (host) { host.classList.add("is-open"); host.setAttribute("aria-hidden", "false"); }
document.body.classList.add("v21-lock");
var x = $("v21DwClose");
if (x) setTimeout(function () { try { x.focus({ preventScroll: true }); } catch (e) { MC.warn("ext-seo-lottery.js:1859 drawDrawer", e); } }, 70);
};

V21.noteClose = function () {
DW.open = false;
var host = $("v21DHost");
if (host) { host.classList.remove("is-open"); host.setAttribute("aria-hidden", "true"); }
document.body.classList.remove("v21-lock");
if (DW.dirty) {
DW.dirty = false;
try { renderNotes21(); } catch (e) { MC.warn("ext-seo-lottery.js:1869 drawDrawer", e); }
}
};

V21.noteStep = function (dir) {
var i = DW.idx + dir;
if (i < 0 || i >= DW.list.length) return;
DW.idx = i;
drawDrawer();
var b = $("v21Drawer");
var sc = b && b.querySelector(".v21-dw-body");
if (sc) sc.scrollTop = 0;
};

V21.notePin = function () {
var n = DW.list[DW.idx];
if (!n) return;
var on = pinToggle(n.id);
DW.dirty = true;
var b = $("v21DwPin");
if (b) {
b.classList.toggle("is-on", on);
b.setAttribute("aria-pressed", String(on));
b.innerHTML = '<svg viewBox="0 0 24 24" width="12" height="12" fill="' + (on ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.5 9.8l5.9-.8z"/></svg>' + (on ? "고정됨" : "고정");
}
};

V21.jumpNotes = function () {
var segs = document.querySelectorAll(".seg-btn");
var btn = null;
for (var i = 0; i < segs.length; i++) if (segs[i].textContent.indexOf("메모") >= 0) btn = segs[i];
if (typeof setGroup === "function" && btn) setGroup("ops", btn);
setTimeout(function () {
var inp = $("noteSearch");
if (inp) { try { inp.focus({ preventScroll: true }); } catch (e) { inp.focus(); } }
}, 260);
};

  /* ══════════════════════════════════════════════════════════════
     훅 — 기존 렌더 뒤에 v21 화면을 덧붙인다
     ══════════════════════════════════════════════════════════════ */
function safe(label, fn) {
try { fn(); } catch (e) { MC.warn("v21 " + label + " 실패:", e); }
}

V21.lotteryExtras = function () {
safe("모의투자 보드", V21.simRender);
safe("30번호 레이더", V21.radarRender);
safe("연금 분산 카드", function () {
var pen = $("v21Pen"), ref = $("v17Pen");
if (pen && ref && ref.parentElement && pen.previousElementSibling !== ref) {
ref.parentElement.insertBefore(pen, ref.nextSibling);
}
V21.penRender();
});
safe("인터랙티브 랩 노출", function () {
var hub = $("v18LotLab");
if (hub) hub.classList.add("is-in");
});
};

if (typeof renderLottery === "function") {
var baseLot = renderLottery;
window.renderLottery = function () {
var r = baseLot.apply(this, arguments);
safe("복권 확장", V21.lotteryExtras);
return r;
};
}
window.renderNotes = renderNotes21;
if (typeof renderSeo === "function") {
var baseSeo = renderSeo;
window.renderSeo = function () {
var r = baseSeo.apply(this, arguments);
safe("SEO 요약", V21.seoTopRender);
return r;
};
}
if (typeof smxRender === "function") window.smxRender = V21.smxRender;
if (typeof renderTickets === "function") window.renderTickets = V21.renderTickets;
if (typeof lotTaxRender === "function") {
var baseTax = lotTaxRender;
window.lotTaxRender = function () {
if (typeof LOT_TAX !== "undefined" && LOT_TAX && LOT_TAX.mode !== "pension") {
try { V21.taxLotto(); return; } catch (e) { MC.warn("v21 세후 계산기 실패:", e); }
}
var n0 = $("lotTaxNote");
if (n0) n0.style.display = "";
return baseTax.apply(this, arguments);
};
}
if (typeof noteJump === "function") window.noteJump = function (id) { V21.noteOpen(id); };

  /* ⌘K · ESC · 좌우 이동 */
document.addEventListener("keydown", function (e) {
if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
e.preventDefault();
V21.jumpNotes();
return;
}
if (!DW.open) return;
if (e.key === "Escape") { e.preventDefault(); V21.noteClose(); return; }
var tag = ((e.target && e.target.tagName) || "").toLowerCase();
if (tag === "input" || tag === "textarea" || tag === "select") return;
if (e.key === "ArrowLeft") { e.preventDefault(); V21.noteStep(-1); }
if (e.key === "ArrowRight") { e.preventDefault(); V21.noteStep(1); }
});

function bootV21() {
safe("복권 확장", V21.lotteryExtras);
safe("SEO 요약", V21.seoTopRender);
safe("메모 필터 훅", wrapNoteFilters);
safe("메모 목록", function () {
if (typeof notesData !== "undefined" && notesData && $("notesList") && $("notesView") && $("notesView").style.display !== "none") {
renderNotes21();
}
});
}
MC.registerBoot("v21", bootV21, 900);
})();

/* ═══════════════════════════════════════════════════════════════════════════
   v60 · 48건 대규모 업데이트 — 5영역(33~40) SEO·복권·뮤즈 AI 협업
   33 SEO 이상 징후 경고 뱃지 · 34 포털별 미색인 원클릭 필터 · 35 GA4·네이버 유입 요약 카드
   36 복권 모의 1원 단위 손익표 · 37 복권 번호 복사·당첨 대조 · 38 뮤즈 작업일지 자동 분류
   40 통합 검색(종목·작업일지·SEO 글·복권 회차·메모)
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";
var $ = function (id) { return document.getElementById(id); };
var esc = function (s) { return (typeof escHtml === "function") ? escHtml(s) : String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); };
var wonT = function (v) { var n = Math.round(Number(v) || 0); return (n < 0 ? "−" : "") + Math.abs(n).toLocaleString("ko-KR") + "원"; };
var sgn = function (v) { var n = Math.round(Number(v) || 0); return (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n).toLocaleString("ko-KR") + "원"; };

  /* ── 33. SEO 이상 징후 경고 뱃지 ─────────────────────────────────────── */
function seoAnomalyHtml() {
if (typeof seoData === "undefined" || !seoData) return "";
var warns = [];
var il = seoData.internal_links || {};
var churn = String(il.link_churn_note || "");
var m = churn.match(/([^\s]+)\s+인바운드\s*(\d+)\s*→\s*(\d+)/);
if (m) warns.push({ k: "내부링크 급감", t: m[1] + " 인바운드 " + m[2] + "→" + m[3] + " (−" + (Number(m[2]) - Number(m[3])) + ")" + (/19개 글/.test(churn) ? " · 19개 글 계산기 링크 소실" : ""), d: churn });
var lowC = il.low_calculators || [];
if (lowC.length) warns.push({ k: "내부링크 부족 계산기", t: lowC.length + "종 — 최저 " + lowC[0].slug + " " + lowC[0].inbound + "개", d: lowC.map(function (c) { return c.slug + " " + c.inbound; }).join(" · ") });
(seoData.why_not_page1 || []).forEach(function (f) {
if (/제목/.test(String(f.factor || ""))) warns.push({ k: "제목 미반영", t: String(f.factor || ""), d: String(f.detail || "") });
});
if (!warns.length) return '<div class="seo-anom is-ok">이상 징후 없음 — 내부링크 · 제목 반영 정상</div>';
return warns.map(function (w) {
return '<div class="seo-anom is-warn"><span class="sa-k">⚠ ' + esc(w.k) + '</span><b class="sa-t">' + esc(w.t) + '</b><span class="sa-d">' + esc(w.d).slice(0, 220) + '</span></div>';
}).join("");
}
function seoAnomalyPaint() {
var view = $("seoView"); if (!view) return;
var box = $("seoAnomaly");
if (!box) { box = document.createElement("div"); box.id = "seoAnomaly"; box.className = "seo-anomaly"; view.insertBefore(box, view.firstChild); }
var html = seoAnomalyHtml();
if (box.getAttribute("data-sig") !== html) { box.setAttribute("data-sig", html); box.innerHTML = html; }
}

  /* ── 34. 포털별 미색인 원클릭 필터 ───────────────────────────────────── */
function seoPortalFilters() {
var sel = $("seoPostFilter"); if (!sel || $("seoUnidxChips")) return;
var wrap = document.createElement("span"); wrap.id = "seoUnidxChips"; wrap.className = "seo-unidx-chips";
function paint() { wrap.querySelectorAll("button").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-f") === sel.value); }); }
[["g_unidx", "구글 미색인"], ["n_unidx", "네이버 미색인"], ["d_unidx", "다음 미색인"], ["unindexed", "미색인 포함"], ["all", "전체"]].forEach(function (d) {
var b = document.createElement("button"); b.type = "button"; b.className = "pill-btn"; b.setAttribute("data-f", d[0]); b.textContent = d[1];
b.onclick = function () { sel.value = d[0]; paint(); if (typeof renderSeoPosts === "function") renderSeoPosts(); };
wrap.appendChild(b);
});
sel.insertAdjacentElement("afterend", wrap);
sel.addEventListener("change", paint);
paint();
}

  /* ── 35. GA4 · 네이버 유입 요약 카드 ─────────────────────────────────── */
function seoTrafficCard() {
if (typeof seoData === "undefined" || !seoData) return;
var view = $("seoView"); if (!view) return;
var g = seoData.ga4 || {}, nv = (seoData.portals || {}).naver || {};
var card = $("seoTrafficCard");
if (!card) {
card = document.createElement("section"); card.id = "seoTrafficCard"; card.className = "panel seo-traffic";
var anom = $("seoAnomaly");
if (anom && anom.parentNode === view) view.insertBefore(card, anom.nextSibling); else view.insertBefore(card, view.firstChild);
}
var srcs = (g.top_sources || []).slice(0, 4);
var pages = (g.top_pages_7d || g.top_pages || []).slice(0, 5);
var num = function (v) { return Number(v || 0).toLocaleString("ko-KR"); };
var html = '<div class="sec-head"><span class="sec-title">GA4 · 네이버 유입 요약</span><span class="meta-time">' + esc(g.period || "최근 7일") + '</span></div>'
+ '<div class="stc-grid">'
+ '<div class="stc-cell"><i>7일 활성 사용자</i><b>' + num(g.active_users_total || g.active_users_kr) + '</b><span>한국 ' + num(g.active_users_kr) + ' · 신규 ' + num(g.new_users) + (g.yesterday_change != null ? ' · 전일 ' + num(g.yesterday_active_users) + ' (' + esc(String(g.yesterday_change).match(/^[^(]*/) ? String(g.yesterday_change).match(/^[^(]*/)[0].trim() : g.yesterday_change) + ')' : '') + '</span></div>'
+ '<div class="stc-cell"><i>오가닉 검색 세션</i><b>' + num(g.organic_sessions) + '</b><span>전체 ' + num(g.total_sessions) + '세션 중 ' + (g.total_sessions ? Math.round((Number(g.organic_sessions) || 0) / Number(g.total_sessions) * 100) + '%' : '—') + '</span></div>'
+ '<div class="stc-cell"><i>페이지 조회 (7일)</i><b>' + num((String(g.total_views || "").match(/\d[\d,]*/) || ["0"])[0].replace(/,/g, "")) + '</b><span>page_view 이벤트 ' + esc(String(g.engagement_rate || "").slice(0, 22) || "7일 합계") + '</span></div>'
+ '<div class="stc-cell"><i>네이버 30일</i><b>' + num(nv.clicks) + '<small>클릭</small></b><span>노출 ' + num(nv.impressions) + ' · CTR ' + esc(nv.ctr || "-") + '% · 클릭 ' + esc(nv.growth_clicks || "-") + '</span></div>'
+ '</div>'
+ '<div class="stc-cols"><div class="stc-col"><div class="stc-h">채널 비중</div>'
+ srcs.map(function (s) { var sh = parseFloat(String(s.share || "0").replace("%", "")) || 0; return '<div class="stc-src"><span class="stc-sh-n">' + esc(String(s.source || "").replace(/ \/ .*/, "")) + '</span><span class="stc-sh-bar"><i style="width:' + Math.min(100, sh).toFixed(1) + '%"></i></span><b>' + esc(s.share || "") + '</b><em>' + num(s.sessions) + '</em></div>'; }).join("")
+ '</div><div class="stc-col"><div class="stc-h">상위 유입 글 (7일)</div>'
+ pages.map(function (p, i) { return '<div class="stc-pg"><span class="stc-pg-i">' + (i + 1) + '</span><span class="stc-pg-t">' + esc(p.title || p.page || "-") + '</span><b>' + num(p.views) + '</b></div>'; }).join("")
+ '</div></div>';
if (card.getAttribute("data-sig") !== html) { card.setAttribute("data-sig", html); card.innerHTML = html; }
}

(function wrapSeo() {
var orig = window.renderSeo;
if (typeof orig === "function") window.renderSeo = function () {
var r = orig.apply(this, arguments);
try { seoAnomalyPaint(); seoTrafficCard(); seoPortalFilters(); } catch (e) { MC.warn("ext-seo-lottery.js:2077 wrapSeo", e); }
return r;
};
})();

  /* ── 36. 복권 모의 1원 단위 손익표 ───────────────────────────────────── */
function simPnlPaint() {
var host = $("v21Sim"); if (!host || typeof getTickets !== "function") return;
var box = $("simPnlTable");
if (!box) { box = document.createElement("div"); box.id = "simPnlTable"; box.className = "sim-pnl"; host.appendChild(box); }
var list = (getTickets() || []).filter(function (t) { return t && t.simulated; });
var by = {};
list.forEach(function (t) {
var g = null; try { g = gradeTicket(t); } catch (e) { g = null; }
var k = (t.type || "lotto") + ":" + Number(t.round || 0);
if (!by[k]) by[k] = { type: t.type || "lotto", round: Number(t.round) || 0, games: 0, spent: 0, won: 0, pending: 0 };
by[k].games++;
if (g && g.status !== "추첨 대기") { by[k].spent += 1000; by[k].won += Number(g.prize) || 0; } else by[k].pending++;
});
var rows = Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return a.type === b.type ? a.round - b.round : (a.type < b.type ? -1 : 1); });
if (!rows.length) { box.innerHTML = '<div class="sim-pnl-h">회차별 모의 손익 · 1원 단위</div><div class="sim-pnl-empty">아직 모의 기록이 없습니다 — 추천 5게임의 [모의 저장]을 누르면 회차별 손익이 여기에 쌓입니다.</div>'; return; }
var cum = 0, tSpent = 0, tWon = 0;
var html = '<div class="sim-pnl-h">회차별 모의 손익 · 1원 단위</div><div class="sim-pnl-row is-h"><span>회차</span><span>게임</span><span>투자금</span><span>당첨금</span><span>회차 손익</span><span>누적 손익</span></div>';
rows.forEach(function (r) {
var net = r.won - r.spent; cum += net; tSpent += r.spent; tWon += r.won;
var stTxt = r.pending >= r.games ? "추첨 대기" : (r.won > 0 ? "당첨 " + wonT(r.won) : "낙첨");
html += '<div class="sim-pnl-row"><span>' + (r.type === "lotto" ? "로또 " : "연금 ") + r.round + '회<em>' + esc(stTxt) + '</em></span><span>' + r.games + '게임</span><span>' + wonT(r.spent) + '</span><span>' + wonT(r.won) + '</span><b class="' + (net > 0 ? "c-up" : net < 0 ? "c-down" : "c-flat") + '">' + sgn(net) + '</b><b class="' + (cum > 0 ? "c-up" : cum < 0 ? "c-down" : "c-flat") + '">' + sgn(cum) + '</b></div>';
});
html += '<div class="sim-pnl-row is-t"><span>합계</span><span>' + list.length + '게임</span><span>' + wonT(tSpent) + '</span><span>' + wonT(tWon) + '</span><span>' + sgn(tWon - tSpent) + '</span><b class="' + (cum > 0 ? "c-up" : cum < 0 ? "c-down" : "c-flat") + '">' + sgn(cum) + '</b></div>';
box.innerHTML = html;
}

  /* ── 37. 복권 추천 5게임 복사 · 당첨 대조 하이라이트 ─────────────────── */
function lotGenCopyBtn() {
var host = $("lotGenRows"); if (!host) return;
var panel = host.closest ? host.closest(".panel") : host.parentNode;
var head = panel ? panel.querySelector(".sec-head") : null;
if (!head || $("lotGenCopy")) return;
var b = document.createElement("button"); b.type = "button"; b.id = "lotGenCopy"; b.className = "pill-btn lot-gen-copy"; b.textContent = "5게임 복사";
b.onclick = function () {
var rec = (typeof lotData !== "undefined" && lotData && lotData.recommended && lotData.recommended[lotType]) || [];
if (!rec.length) { if (typeof toast === "function") toast("복사할 번호 없음", "추천 번호를 불러온 뒤 다시 눌러 주세요", "near", 2400); return; }
var round = rec[0].round;
var lines = rec.map(function (p, i) { return (i + 1) + "게임: " + (p.nums ? p.nums.map(function (n) { return String(n).padStart(2, "0"); }).join(" ") : (p.group + "조 " + p.num)); });
var headTxt = (lotType === "lotto" ? "로또 제" + round + "회" : "연금복권 제" + round + "회") + " 추천 " + rec.length + "게임";
var txt = headTxt + "\n" + lines.join("\n");
try {
navigator.clipboard.writeText(txt).then(function () { if (typeof toast === "function") toast("복사 완료", headTxt + " — 클립보드에 담았습니다", "hit", 2600); }, function () { if (typeof toast === "function") toast("복사 실패", "브라우저가 클립보드를 막았습니다", "near", 2600); });
} catch (e) { MC.warn("ext-seo-lottery.js:2125 lotGenCopyBtn", e); }
};
var meta = $("lotPickModel");
if (meta && meta.parentNode === head) head.insertBefore(b, meta); else head.appendChild(b);
}
function lotGenHighlight() {
var host = $("lotGenRows"); if (!host) return;
if (typeof lotData === "undefined" || !lotData) return;
var draws = (lotData[lotType] && lotData[lotType].draws) || [];
var byRound = {}; draws.forEach(function (d) { byRound[Number(d.round)] = d; });
var rec = (lotData.recommended && lotData.recommended[lotType]) || [];
var rows = host.querySelectorAll(".gen-row");
for (var i = 0; i < rows.length; i++) {
var row = rows[i], p = rec[i]; if (!p) continue;
var old = row.querySelector(".lot-hit-b"); if (old) old.remove();
row.classList.remove("is-hit", "is-partial", "is-wait");
var d = byRound[Number(p.round)];
if (!d) {
row.classList.add("is-wait");
var mk0 = document.createElement("span"); mk0.className = "lot-hit-b is-wait";
mk0.textContent = "제" + p.round + "회 추첨 대기";
row.appendChild(mk0);
continue;
}
var hit = 0;
if (lotType === "lotto" && p.nums && d.nums) hit = p.nums.filter(function (n) { return d.nums.indexOf(n) >= 0; }).length;
if (!hit) continue;
row.classList.add(hit >= 3 ? "is-hit" : "is-partial");
var mk = document.createElement("span"); mk.className = "lot-hit-b";
mk.textContent = "제" + d.round + "회 당첨 대조 " + hit + "개 일치" + (hit >= 3 ? " · 당첨!" : "");
row.appendChild(mk);
}
}
function lotPostPaint() { try { lotGenCopyBtn(); lotGenHighlight(); simPnlPaint(); } catch (e) { MC.warn("ext-seo-lottery.js:2158 lotPostPaint", e); } }
(function wrapLottery() {
var orig = window.renderLottery;
if (typeof orig === "function") window.renderLottery = function () {
var r = orig.apply(this, arguments);
lotPostPaint();
return r;
};
})();

  /* ── 38. 뮤즈 AI 작업일지 — notes.json 카테고리/태그 자동 분류 ──────────── */
var MUSECAT = { morning: "아침브리핑", stock: "주식", crypto: "코인", seo: "SEO·블로그", lottery: "로또·연금", worklog: "작업일지", etc: "기타" };
var MUSETAG = [
[/키움|ISA|잔고|수익률|포트폴리오|매매일지|SFA|웹케시|반도체/, "주식"],
[/OKX|BTC|비트코인|이더|USDT|코인/, "코인"],
[/SEO|구글|네이버|색인|블로그|스테이앤플랜|애드센스/, "SEO"],
[/로또|연금복권|당첨/, "복권"],
[/매수|매도|체결/, "체결"],
[/배당|분배금/, "배당"],
[/06:20|아침|모닝/, "아침브리핑"],
[/뮤즈|방글이|작업일지/, "뮤즈"]
];
function museTagsOf(n) {
if (Array.isArray(n.tags) && n.tags.length) return n.tags.slice(0, 6);
var txt = String(n.title || "") + " " + String(n.summary || "");
var t = [];
MUSETAG.forEach(function (r) { if (r[0].test(txt) && t.indexOf(r[1]) < 0) t.push(r[1]); });
if (n.priority === "high" || n.priority === "중요") t.push("중요");
return t.slice(0, 6);
}
function museTimeOf(n) {
if (n.time) return String(n.time);
if (n.created_at) return String(n.created_at);
var m = String(n.id || "").match(/note_(\d{4})(\d{2})(\d{2})_(\d{2})(\d{2})/);
return m ? (m[1] + "-" + m[2] + "-" + m[3] + " " + m[4] + ":" + m[5]) : "";
}
function museBoardPaint() {
var view = $("notesView"); if (!view || typeof notesData === "undefined" || !notesData) return;
var box = $("museBoard");
if (!box) { box = document.createElement("section"); box.id = "museBoard"; box.className = "panel muse-board"; view.insertBefore(box, view.firstChild); }
var list = notesData.notes || notesData.items || [];
var cnt = {}, tagCnt = {}, latest = null, latestT = "";
list.forEach(function (n) {
var c = String(n.category || "etc"); cnt[c] = (cnt[c] || 0) + 1;
museTagsOf(n).forEach(function (t) { tagCnt[t] = (tagCnt[t] || 0) + 1; });
var t = museTimeOf(n);
if (!latest || t > latestT) { latest = n; latestT = t; }
});
var cats = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; });
var tags = Object.keys(tagCnt).sort(function (a, b) { return tagCnt[b] - tagCnt[a]; }).slice(0, 10);
var html = '<div class="sec-head"><span class="sec-title">뮤즈 AI 작업일지 · 자동 분류</span><span class="meta-time">notes.json · 카테고리·태그 기준 — index.html 편집 불필요</span></div>'
+ '<div class="muse-cats">' + cats.map(function (c) { return '<button type="button" class="pill-btn" data-cat="' + esc(c) + '">' + esc(MUSECAT[c] || c) + ' <b>' + cnt[c] + '</b></button>'; }).join("") + '</div>'
+ '<div class="muse-tags">' + tags.map(function (t) { return '<span class="muse-tag">#' + esc(t) + ' <i>' + tagCnt[t] + '</i></span>'; }).join("") + '</div>'
+ (latest ? '<div class="muse-latest">최신 <b>' + esc(latest.title || "") + '</b><em>' + esc(latestT.slice(0, 16)) + ' · ' + esc(MUSECAT[latest.category] || latest.category || "") + '</em></div>' : "");
if (box.getAttribute("data-sig") !== html) { box.setAttribute("data-sig", html); box.innerHTML = html; }
box.querySelectorAll("button[data-cat]").forEach(function (b) {
b.onclick = function () { var c = b.getAttribute("data-cat"); if (typeof setNoteCat === "function") { var btn = null; document.querySelectorAll("#notesView .pill-row .pill-btn").forEach(function (x) { if (String(x.getAttribute("onclick") || "").indexOf("'" + c + "'") >= 0) btn = x; }); setNoteCat(c, btn); } };
});
}
(function wrapNotes() {
var orig = window.renderNotes;
if (typeof orig === "function") window.renderNotes = function () {
var r = orig.apply(this, arguments);
try { museBoardPaint(); } catch (e) { MC.warn("ext-seo-lottery.js:2221 wrapNotes", e); }
return r;
};
    // 노트 탭을 열 때(loadNotes)도 보드를 한 번 그린다 — renderNotes 가 돌지 않는 경로 대비
var origLoad = window.loadNotes;
if (typeof origLoad === "function") window.loadNotes = function () {
var p = origLoad.apply(this, arguments);
var again = function () { try { museBoardPaint(); } catch (e) { MC.warn("ext-seo-lottery.js:2228 wrapNotes", e); } };
if (p && p.then) p.then(again, again); else setTimeout(again, 300);
return p;
};
})();

  /* ── 40. 통합 검색 — 커맨드 팔레트에 보유종목 · 작업일지 · SEO 글 · 복권 회차 · 메모 추가 ── */
function palLocal(q) {
var out = [], qq = q.toLowerCase();
try {
var L = (payload && payload.latest) || {};
[["kiwoom", "키움 일반"], ["kiwoom_isa", "키움 ISA"], ["toss", "토스 연금"], ["mirae", "미래에셋"]].forEach(function (a) {
((L[a[0]] || {}).stocks || []).forEach(function (s) {
if (out.length > 40) return;
if (String(s.name || "").toLowerCase().indexOf(qq) >= 0) {
(function (ac, nm, s0) {
out.push({ grp: "보유 종목", ic: "₩", nm: nm, note: a[1] + " · " + s0.qty + "주", run: function () { if (typeof openStockSheet === "function") openStockSheet(ac === "kiwoom_isa" ? "isa" : ac, nm); } });
})(a[0], s.name, s);
}
});
});
} catch (e) { MC.warn("ext-seo-lottery.js:2249 palLocal", e); }
try {
var sel = $("wlDateSel");
if (sel && sel.options) Array.prototype.forEach.call(sel.options, function (o) {
if (!o.value) return;
if ((o.textContent || "").toLowerCase().indexOf(qq) >= 0 || String(o.value).indexOf(q) >= 0) {
out.push({ grp: "작업일지", ic: "☰", nm: (o.textContent || o.value).trim(), note: "날짜별 기록", run: function () { if (typeof setGroup === "function") setGroup("worklog", document.querySelectorAll(".seg-btn")[3]); var s2 = $("wlDateSel"); if (s2) { s2.value = o.value; s2.dispatchEvent(new Event("change")); } } });
}
});
} catch (e) { MC.warn("ext-seo-lottery.js:2258 palLocal", e); }
try {
((typeof seoData !== "undefined" && seoData && seoData.posts) || []).forEach(function (p) {
if (out.length > 70) return;
if (String(p.title || "").toLowerCase().indexOf(qq) >= 0) out.push({ grp: "SEO 발행글", ic: "↗", nm: p.title, note: (p.cluster || "") + " · " + (p.lastmod || ""), run: function () { window.open(p.url, "_blank", "noopener"); } });
});
} catch (e) { MC.warn("ext-seo-lottery.js:2264 palLocal", e); }
try {
((typeof lotData !== "undefined" && lotData && lotData.lotto && lotData.lotto.draws) || []).forEach(function (d) {
var nm = "로또 " + d.round + "회";
if (nm.indexOf(qq) >= 0 || String((d.nums || []).join(" ")).indexOf(q) >= 0) {
out.push({ grp: "복권 회차", ic: "◔", nm: nm, note: (d.date || "") + " · " + (d.nums || []).join(" "), run: function () { if (typeof setGroup === "function") setGroup("lottery", document.querySelectorAll(".seg-btn")[1]); setTimeout(function () { try { lotInsSet(d.round, true); } catch (e) { MC.warn("ext-seo-lottery.js:2269 palLocal", e); } }, 300); } });
}
});
} catch (e) { MC.warn("ext-seo-lottery.js:2272 palLocal", e); }
try {
((typeof notesData !== "undefined" && notesData && notesData.notes) || []).forEach(function (n) {
if (out.length > 90) return;
if ((String(n.title || "") + " " + String(n.summary || "")).toLowerCase().indexOf(qq) >= 0) {
out.push({ grp: "메모", ic: "✎", nm: n.title, note: museTimeOf(n).slice(0, 16) + " · " + (MUSECAT[n.category] || n.category || ""), run: function () { if (typeof setGroup === "function") setGroup("ops", document.querySelectorAll(".seg-btn")[2]); if (typeof setMode === "function") setMode("notes", document.querySelectorAll("#opsSubNav .pill-btn")[0]); } });
}
});
} catch (e) { MC.warn("ext-seo-lottery.js:2280 palLocal", e); }
return out.slice(0, 12);
}
(function wrapPal() {
var orig = window.palRender;
if (typeof orig !== "function") return;
window.palRender = function () {
try {
var P = window.__pal || {};
var q = String(P.q || "").trim();
if (q) {
var cur = (P.items || []).slice();
var keys = {}; cur.forEach(function (it) { keys[(it.grp || "") + "|" + (it.nm || "")] = 1; });
palLocal(q).forEach(function (it) { var k = (it.grp || "") + "|" + (it.nm || ""); if (!keys[k]) { cur.push(it); keys[k] = 1; } });
P.items = cur;
}
} catch (e) { MC.warn("ext-seo-lottery.js:2296 wrapPal", e); }
return orig.apply(this, arguments);
};
})();
})();
})(window.MoneyCore);
