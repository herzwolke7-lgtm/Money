/* Money v61 chunk: journal (자동 생성 — build_split.py) */
(function (MC) {
MC.__register("journal", { openJournalTransfers: openJournalTransfers, openJournalRanking: openJournalRanking, setJTab: setJTab, setJSource: setJSource, setJOutcome: setJOutcome, jCalMonthInit: jCalMonthInit, jCalAmt: jCalAmt, jCalTrades: jCalTrades, jCalMap: jCalMap, jCalMove: jCalMove, jCalPick: jCalPick, jFlowMonths: jFlowMonths, jPlByDate: jPlByDate, jFlowPick: jFlowPick, jFlowRender: jFlowRender, jCalRender: jCalRender, jCalOpenSymbol: jCalOpenSymbol, renderJournal: renderJournal, exportCsv: exportCsv });
    // 입출금 내역은 매매일지 '입출금 내역' 탭이 유일한 자리 — 누적 입출금 카드에서 바로 건너뛰다.
function openJournalTransfers() {
const btn = document.querySelectorAll("#investSubNav .pill-btn")[1];
if (btn) setMode("journal", btn);
const tab = document.getElementById("tabTransfersBtn");
if (tab) setJTab("transfers", tab);
const pane = document.getElementById("jTransfersPane");
if (pane) setTimeout(() => pane.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
}
function openJournalRanking() {      const btn = document.querySelectorAll("#investSubNav .pill-btn")[1];
if (btn) setMode("journal", btn);
const card = document.getElementById("rankCard");
if (card) setTimeout(() => card.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
}

function setJTab(tab, btn) {
jTab = tab;
if (btn && btn.parentElement) {
btn.parentElement.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
btn.classList.add("active");
}
document.getElementById("jSymbolsPane").style.display = tab === "symbols" ? "grid" : "none";
document.getElementById("jDailyPane").style.display = tab === "daily" ? "block" : "none";
document.getElementById("jFillsPane").style.display = tab === "fills" ? "block" : "none";
document.getElementById("jTransfersPane").style.display = tab === "transfers" ? "block" : "none";
document.getElementById("outcomeRow").style.display = (tab === "fills" || tab === "transfers") ? "none" : "flex";
document.getElementById("holdFilterBtn").style.display = tab === "symbols" ? "inline-block" : "none";
if (tab === "daily" && jOutcome === "hold") {
jOutcome = "all";
document.querySelectorAll("#outcomeRow .p-btn").forEach((b, i) => b.classList.toggle("active", i === 0));
}
renderJournal();
}

function setJSource(src, btn) {
jSource = src;
if (btn && btn.parentElement) {
btn.parentElement.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
btn.classList.add("active");
}
renderJournal();
}

function setJOutcome(out, btn) {
jOutcome = out;
btn.parentElement.querySelectorAll(".p-btn").forEach(b => b.classList.remove("active"));
btn.classList.add("active");
renderJournal();
}

function jCalMonthInit() {
if (JCAL.month) return;
const d = new Date();
JCAL.month = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
}
function jCalAmt(v) {
const n = Math.round(Number(v) || 0);
const abs = Math.abs(n);
if (!abs) return "0";
if (abs >= 10000) {
const man = abs / 10000;
return (n > 0 ? "+" : "-") + (man >= 100 ? Math.round(man).toLocaleString() : man.toFixed(1)) + "만";
}
return (n > 0 ? "+" : "-") + abs.toLocaleString();
}
function jCalTrades(date) {
const srcs = jSource === "all" ? ["키움", "키움ISA", "OKX"] : [jSource];
return mergedTradeList()
.filter(t => String(t.date) === String(date) && srcs.indexOf(t.source) >= 0)
.sort((a, b) => String(a.time || "").localeCompare(String(b.time || "")));
}
function jCalMap() {
const map = {};
const put = (date, pl, buy, sell, label, n) => {
if (!date) return;
const r = map[date] || (map[date] = { date, pl: 0, buy: 0, sell: 0, legs: [], n: 0 });
r.pl += Math.round(Number(pl) || 0);
r.buy += Number(buy) || 0;
r.sell += Number(sell) || 0;
r.n += Number(n) || 0;
r.legs.push({ label, pl: Math.round(Number(pl) || 0) });
};
if (!payload) return map;
const rate = usdKrwRate();
const allTrades = mergedTradeList();
const okxAcc = {};
if (jSource === "all" || jSource === "OKX") {
allTrades.filter(t => t.source === "OKX").forEach(t => {
const r = okxAcc[t.date] || (okxAcc[t.date] = { pl: 0, buy: 0, sell: 0, n: 0 });
r.pl += Number(t.pnl || 0);
r.n += 1;
if (t.side === "매수") r.buy += Number(t.amount || 0); else r.sell += Number(t.amount || 0);
});
}
      // 키움 계좌는 ka10074 일별 실현손익(없는 날은 체결로 대체) — 매매일지 '일별 손익'과 같은 원천
const addKw = (which, label, src) => {
const rows = kwDailyRows(which);      // 배열(최신순) — Object.values 로 돌려준다
const cnt = {};
allTrades.forEach(t => { if (t.source === src) cnt[t.date] = (cnt[t.date] || 0) + 1; });
rows.forEach(d => {
put(d.date, d.realized_pl, d.buy_amt, d.sell_amt, label, cnt[d.date] || 0);
});
};
if (jSource === "all" || jSource === "키움") addKw("kiwoom", "키움 일반", "키움");
if (jSource === "all" || jSource === "키움ISA") addKw("isa", "키움 ISA", "키움ISA");
if (jSource === "all" || jSource === "OKX") {
Object.keys(okxAcc).forEach(date => {
const a = okxAcc[date];
put(date, Math.round(a.pl * rate), Math.round(a.buy * rate), Math.round(a.sell * rate), "OKX", a.n);
});
}
return map;
}
function jCalMove(delta) {
jCalMonthInit();
const [y, m] = JCAL.month.split("-").map(Number);
const d = new Date(y, m - 1 + delta, 1);
JCAL.month = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
JCAL.sel = "";
jCalRender();
jFlowRender();   // 흐름 차트도 같은 달을 따라간다(6개월 창의 끝이 선택한 달)
}
function jCalPick(date) {
JCAL.sel = JCAL.sel === date ? "" : date;
jCalRender();
if (JCAL.sel) {
const el = document.getElementById("jCalDetail");
if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
}
}

function jFlowMonths() {
const [yy, mm] = JCAL.month.split("-").map(Number);
const out = [];
for (let k = 5; k >= 0; k--) {
const d = new Date(yy, mm - 1 - k, 1);
out.push(d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"));
}
return out;
}
    // 날짜별 실현손익 — jCalMap 과 같은 원천(키움 ka10074 · 없으면 체결, OKX 체결 pnl)
function jPlByDate() {
const out = {};
const add = (d, v, n) => {
if (!d) return;
const r = out[d] || (out[d] = { pl: 0, n: 0 });
r.pl += Math.round(Number(v) || 0);
r.n += Number(n) || 0;
};
const rate = usdKrwRate();
const trades = mergedTradeList();
if (jSource === "all" || jSource === "OKX") {
trades.filter(t => t.source === "OKX").forEach(t => add(t.date, Number(t.pnl || 0) * rate, 1));
}
const kwOf = (which, src) => {
const cnt = {};
trades.forEach(t => { if (t.source === src) cnt[t.date] = (cnt[t.date] || 0) + 1; });
kwDailyRows(which).forEach(d => add(d.date, d.realized_pl, cnt[d.date] || 0));
};
if (jSource === "all" || jSource === "키움") kwOf("kiwoom", "키움");
if (jSource === "all" || jSource === "키움ISA") kwOf("isa", "키움ISA");
return out;
}
function jFlowPick(m) {
if (!m) return;
JCAL.month = m;
JCAL.sel = "";
jCalRender();
jFlowRender();
}
function jFlowRender() {
const box = document.getElementById("jFlowBody");
const meta = document.getElementById("jFlowMeta");
if (!box || !payload) return;
jCalMonthInit();
const months = jFlowMonths();
JFLOW.months = months;
const W = Math.min(760, Math.floor(box.clientWidth || 0));
if (!W) return;   // 숨은 화면에서는 폭을 재지 못한다 — 보일 때 다시 그린다
const byDate = jPlByDate();
const tot = {}, cnt = {};
months.forEach(m => { tot[m] = 0; cnt[m] = 0; });
Object.keys(byDate).forEach(d => {
const m = d.slice(0, 7);
if (!(m in tot)) return;
tot[m] += byDate[d].pl;
cnt[m] += byDate[d].n;
});
const dates = Object.keys(byDate).filter(d => d.slice(0, 7) >= months[0] && d.slice(0, 7) <= months[5]).sort();
const winSum = months.reduce((a, m) => a + tot[m], 0);
const sel = months[5];
const selDates = dates.filter(d => d.slice(0, 7) === sel);
const cls = v => (v > 0 ? "c-up" : v < 0 ? "c-down" : "");
if (meta) meta.textContent = (jSource === "all" ? "전체 계좌" : jSource) + " · " + Number(months[0].slice(5)) + "–" + Number(sel.slice(5)) + "월";
const legend = `<div class="jf-legend"><span><i class="jf-sw"></i>일별 손익 막대</span><span><i class="jf-sw is-line"></i>누적 실현손익</span></div>`;
const mons = `<div class="jf-mons">` + months.map(m => {
const on = m === sel;
return `<button type="button" class="jf-m${on ? " is-on" : ""}" data-m="${m}" onclick="jFlowPick('${m}')" aria-pressed="${on}" title="${Number(m.slice(0, 4))}년 ${Number(m.slice(5))}월 · ${fmtKrw(tot[m])} · ${cnt[m]}건">` +
          `<b>${Number(m.slice(5))}월</b><span class="${cls(tot[m])}">${cnt[m] ? jCalAmt(tot[m]) : "—"}</span></button>`;
}).join("") + `</div>`;
const hero = `<div class="jf-hero"><span class="k">${Number(sel.slice(5))}월 실현손익</span>` +
        `<b class="${cls(tot[sel])}">${fmtKrw(tot[sel])}</b>` +
        `<span class="jf-chip">6개월 누적 <b class="${cls(winSum)}">${fmtKrw(winSum)}</b></span></div>`;
if (!selDates.length) {
box.innerHTML = hero + `<div class="jf-empty">${Number(sel.slice(5))}월에는 이 계좌의 실현손익 기록이 없습니다.</div>` + mons;
JFLOW.w = Math.floor(box.clientWidth || 0);
return;
}
      // ── 이 달의 일별 실현손익(막대) + 그 달 누적선 — 같은 축(원)에서 읽힌다 ──
const H = 152;
const top = 12, bottom = H - 26;
const colW = W / Math.max(1, selDates.length);
let cum = 0;
const dayRows = selDates.map(d => {
const prev = cum;
cum += byDate[d].pl;
return { d: d, pl: byDate[d].pl, prev: prev, now: cum };
});
const vs = [0].concat(dayRows.map(r => r.prev), dayRows.map(r => r.now));
const vMax = Math.max.apply(null, vs), vMin = Math.min.apply(null, vs);
const span = (vMax - vMin) || 1;
const yOf = v => bottom - ((v - vMin) / span) * (bottom - top);
const yZero = yOf(0).toFixed(1);
const cw = Math.min(30, Math.max(4, colW * 0.58));
const step = Math.max(1, Math.ceil(dayRows.length / 8));
      // 같은 달을 다시 그릴 때는 막대가 또 차오르지 않는다(달을 바꿔야 새로 찬다).
const jfSig = sel + "|" + dayRows.length + "|" + W;
if (jfSig !== window.__jfSig) { window.__jfSig = jfSig; window.__jfGrowAt = Date.now(); }
const jfFresh = Date.now() - (window.__jfGrowAt || 0) < 800;
let bars = "", ticks = "", line = "";
dayRows.forEach((r, i) => {
const cx = (i + 0.5) * colW;
const y1 = yOf(r.prev), y2 = yOf(r.now);
const h = Math.max(2, Math.abs(y2 - y1));
bars += `<rect class="jf-bar"${jfFresh ? ` style="--gd:${i * 16}"` : ""} x="${(cx - cw / 2).toFixed(1)}" y="${Math.min(y1, y2).toFixed(1)}" width="${cw.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(3, cw / 3).toFixed(1)}" fill="${r.pl > 0 ? "var(--up)" : r.pl < 0 ? "var(--down)" : "var(--line-2)"}"><title>${r.d} · ${fmtKrw(r.pl)} · 누적 ${fmtKrw(r.now)}</title></rect>`;
line += (i === 0 ? `M0,${yOf(0).toFixed(1)} ` : "") + `L${cx.toFixed(1)},${y1.toFixed(1)} L${cx.toFixed(1)},${y2.toFixed(1)} `;
if (i % step === 0 || i === dayRows.length - 1) {
ticks += `<text x="${cx.toFixed(1)}" y="${(H - 8).toFixed(1)}" text-anchor="middle" class="jf-tick">${Number(r.d.slice(8, 10))}일</text>`;
}
});
line += `L${W},${yOf(cum).toFixed(1)}`;
const lastY = yOf(cum);
const svg = `<svg class="jf-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" ` +
          `aria-label="${Number(sel.slice(5))}월 일별 실현손익 막대와 누적 곡선. 이 달 합계 ${fmtKrw(tot[sel])}">` +
        `<line x1="0" y1="${yZero}" x2="${W}" y2="${yZero}" stroke="var(--line-2)" stroke-width="1" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/>` +
bars +
        `<path d="${line}" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>` +
        `<circle cx="${(W - 2).toFixed(1)}" cy="${lastY.toFixed(1)}" r="2.6" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.4"/>` +
        `<text x="${(W - 4).toFixed(1)}" y="${(lastY + (lastY > 26 ? -8 : 13)).toFixed(1)}" text-anchor="end" class="jf-endlab">${escHtml(jCalAmt(cum))}</text>` +
ticks +
        `</svg>`;
box.innerHTML = hero + legend + `<div class="jf-plot">${svg}</div>` + mons;
JFLOW.w = Math.floor(box.clientWidth || 0);
}

function jCalRender() {
const grid = document.getElementById("jCalGrid");
const sumEl = document.getElementById("jCalSum");
const titleEl = document.getElementById("jCalTitle");
const detEl = document.getElementById("jCalDetail");
if (!grid || !payload) return;
jCalMonthInit();
const [yy, mm] = JCAL.month.split("-").map(Number);
if (titleEl) titleEl.textContent = yy + "년 " + mm + "월";
const map = jCalMap();
const first = new Date(yy, mm - 1, 1);
const startDow = first.getDay();
const dim = new Date(yy, mm, 0).getDate();
const today = localYmdStr(Date.now());
const cells = [];
for (let i = 0; i < startDow; i++) cells.push(null);
for (let d = 1; d <= dim; d++) cells.push(d);
while (cells.length % 7) cells.push(null);
let mPl = 0, win = 0, lose = 0, days = 0, best = null, worst = null;
const dates = Object.keys(map).filter(k => k.slice(0, 7) === JCAL.month);
dates.forEach(k => {
const r = map[k];
if (!r.n && !r.pl) return;
mPl += r.pl;
if (r.pl > 0) win += 1; else if (r.pl < 0) lose += 1;
days += 1;
if (!best || r.pl > best.pl) best = r;
if (!worst || r.pl < worst.pl) worst = r;
});
const rate = days ? Math.round((win / days) * 100) : 0;
if (sumEl) {
const mv = (k, v, c) => `<div><span class="k">${k}</span><b class="${c || ""}">${v}</b></div>`;
sumEl.innerHTML =
          `<div class="jcal-hero"><span class="k">이번 달 실현손익</span>` +
            `<b class="${mPl > 0 ? "c-up" : mPl < 0 ? "c-down" : ""}">${fmtKrw(mPl)}</b></div>` +
          `<div class="jcal-more">` +
mv("매매일수", days + "일") +
mv("수익일", win + "일", "c-up") +
mv("손실일", lose + "일", "c-down") +
mv("승률", rate + "%") +
mv("최고", best ? jCalAmt(best.pl) : "—", "c-up") +
mv("최저", worst ? jCalAmt(worst.pl) : "—", "c-down") +
          `</div>`;
}
const dow = ["일", "월", "화", "수", "목", "금", "토"];
let html = dow.map(d => `<div class="jcal-dow">${d}</div>`).join("");
cells.forEach(d => {
if (!d) { html += `<div class="jcal-cell is-out" aria-hidden="true"></div>`; return; }
const date = JCAL.month + "-" + String(d).padStart(2, "0");
const r = map[date];
const has = !!(r && (r.n || r.pl || r.buy || r.sell));
const cls = ["jcal-cell"];
if (has) { cls.push("has"); if (r.pl > 0) cls.push("is-up"); else if (r.pl < 0) cls.push("is-down"); }
if (JCAL.sel === date) cls.push("is-sel");
if (date === today) cls.push("today");
const vHtml = has
? `<span class="jcal-v ${r.pl > 0 ? "c-up" : r.pl < 0 ? "c-down" : "c-flat"}">${jCalAmt(r.pl)}<small>${r.n}건</small></span>`
: "";
const inner = `<span class="jcal-d">${d}</span>${vHtml}`;
html += has
? `<button type="button" class="${cls.join(" ")}" onclick="jCalPick('${date}')" aria-pressed="${JCAL.sel === date ? "true" : "false"}" title="${date} · ${fmtKrw(r.pl)} · ${r.n}건">${inner}</button>`
: `<div class="${cls.join(" ")}">${inner}</div>`;
});
grid.innerHTML = html;
if (!detEl) return;
if (!JCAL.sel) { detEl.hidden = true; detEl.innerHTML = ""; return; }
const sel = JCAL.sel;
const rows = jCalTrades(sel);
const dayPl = map[sel] ? map[sel].pl : 0;
const wd = new Date(sel + "T00:00:00").getDay();
detEl.hidden = false;
detEl.innerHTML = `<div class="jcal-dh"><b>${Number(sel.slice(5, 7))}월 ${Number(sel.slice(8, 10))}일 (${dow[wd]}) · ${rows.length}건</b>` +
        `<span style="display:flex;align-items:center;gap:8px;"><span class="sec-meta ${dayPl > 0 ? "up" : dayPl < 0 ? "down" : "flat"}">${fmtKrw(dayPl)}</span><button type="button" onclick="jCalPick('')">닫기 ✕</button></span></div>` +
(rows.length ? rows.map(t => {
const isKrw = String(t.currency || "KRW") === "KRW";
const sCls = t.side === "매수" ? "side-buy" : "side-sell";
const amt = isKrw ? Number(t.amount || 0).toLocaleString() + "원" : "$" + d2(t.amount);   // 큰 금액도 자릿수가 읽히게
const px = isKrw ? Number(t.price || 0).toLocaleString() + "원" : "$" + fmtPx(t.price);
const qty = isKrw ? Number(t.qty || 0).toLocaleString() + "주" : Number(t.qty || 0).toFixed(2);
const pnl = Number(t.pnl || 0);
          // 종목명은 버튼 — 누르면 그 종목의 상세 시트(차트·52주 위치)가 바로 열린다.
const symBtn = `<button type="button" class="jcal-sym" data-sym="${escHtml(t.symbol)}" data-cur="${escHtml(t.currency || "KRW")}" title="${escHtml(t.symbol)} 상세 · 차트">${escHtml(t.symbol)}<span class="jcal-go" aria-hidden="true">›</span></button>`;
return `<div class="holding-row"><div class="h-left"><div class="h-name"><span class="side-tag ${sCls}">${t.side}</span>${symBtn}</div>` +
            `<div class="h-sub">${escHtml(t.source)} · ${escHtml(tradeHM(t))} · ${qty} × ${px}</div></div>` +
            `<div class="h-right"><div class="h-val">${amt}</div>` +
(pnl ? `<div class="h-pnl ${pnl > 0 ? "c-up" : "c-down"}">실현 ${isKrw ? fmtKrw(pnl) : fmtUsd(pnl)}</div>` : "") +
            `</div></div>`;
}).join("") : `<div style="padding:14px 0;text-align:center;color:var(--ink-3);font-size:12.5px;">이 날의 체결 기록이 없습니다.</div>`) +
        `<div class="jcal-dnote" id="jCalSymNote"></div>`;
}

    // 캘린더 체결의 종목명 → 상세 시트. 이름만 있는 옛 종목은 Worker 검색으로 종목코드를 찾아 연다.
async function jCalOpenSymbol(sym, cur, btn) {
const name = String(sym || "").trim();
if (!name) return;
const note = document.getElementById("jCalSymNote");
const say = msg => { if (note) note.textContent = msg || ""; };
if (String(cur || "KRW") !== "KRW") { say("OKX 코인 체결은 주식 상세 시트가 없습니다 — 종목별 손익에서 확인하세요."); return; }
let code = qtCodeOf(name), market = "";
if (!code) {
if (btn) btn.classList.add("is-busy");
say("종목코드를 찾는 중입니다…");
const j = await csGet("?search=" + encodeURIComponent(name));
if (btn) btn.classList.remove("is-busy");
const hit = (j && Array.isArray(j.results)) ? j.results.find(r => r && r.code && qtNorm(r.name) === qtNorm(name)) : null;
if (hit) { code = String(hit.code).toUpperCase(); market = String(hit.market || "").toLowerCase(); }
}
if (!code) { say("‘" + name + "’의 종목코드를 찾지 못해 차트를 열 수 없습니다. (종목별 손익에서 이 종목의 숫자는 그대로 볼 수 있습니다)"); return; }
say("");
openLeadSheet(code, name, market || "kospi", "trade");
}

function renderJournal() {
if (!payload) return;
const summaries = payload.symbol_summaries || [];
const trades = mergedTradeList();
const okxSyms = summaries.filter(s => s.source === "OKX");
const rate = usdKrwRate();

const okxSeries = buildRealizedSeries("okx");
const okxRealizedUsd = okxSeries.length ? okxSeries[okxSeries.length - 1].cum : summaries.filter(s => s.source === "OKX").reduce((a, b) => a + (b.realized_pl || 0), 0);
const okxRealizedKrw = Math.round(okxRealizedUsd * rate);
const okxUnrealizedUsd = payload.latest.okx.pnl_usd || 0;
const okxUnrealizedKrw = Math.round(okxUnrealizedUsd * rate);

const kwSeries = buildRealizedSeries("kiwoom");
const kwRealized = kwSeries.length ? Math.round(kwSeries[kwSeries.length - 1].cum) : (payload.kw_total_realized_pl || 0);
const kwUnrealized = payload.latest.kiwoom.tot_pl_krw || 0;

const isaSeries = buildRealizedSeries("isa");
const isaRealized = isaSeries.length ? Math.round(isaSeries[isaSeries.length - 1].cum) : (payload.kw_isa_total_realized_pl || 0);
const isaUnrealized = (payload.latest.kiwoom_isa || {}).tot_pl_krw || 0;

const scopedSyms = summaries.filter(s => jSource === "all" || s.source === jSource);
const settled = scopedSyms.filter(s => s.sell_qty > 0 && s.realized_pl !== 0);
const wins = settled.filter(s => s.realized_pl > 0).length;
const winRate = settled.length ? Math.round((wins / settled.length) * 100) : 0;

const titleEl = document.getElementById("journalSummaryTitle");
const kpiEl = document.getElementById("journalKpi");
const noteEl = document.getElementById("journalNote");

const stockKpi = (name, realized, unrealized, noteTxt) => {
titleEl.textContent = name + " 손익 · 승률 요약";
kpiEl.innerHTML = `
          <div class="stat-item"><div class="stat-k">${name} 누적 실현손익</div><div class="stat-v ${realized >= 0 ? 'c-up' : 'c-down'}">${fmtKrw(realized)}</div></div>
          <div class="stat-item"><div class="stat-k">${name} 현재 평가손익</div><div class="stat-v ${unrealized >= 0 ? 'c-up' : 'c-down'}">${fmtKrw(unrealized)}</div></div>
          <div class="stat-item"><div class="stat-k">${name} 합산 손익</div><div class="stat-v ${(realized + unrealized) >= 0 ? 'c-up' : 'c-down'}">${fmtKrw(realized + unrealized)}</div></div>
          <div class="stat-item"><div class="stat-k">${name} 매도 승률</div><div class="stat-v">${winRate}% (${wins}/${settled.length}종목)</div></div>
        `;
noteEl.textContent = noteTxt;
};

if (jSource === "all") {
const totRealized = kwRealized + isaRealized + okxRealizedKrw;
const totUnrealized = kwUnrealized + isaUnrealized + okxUnrealizedKrw;
titleEl.innerHTML = `총 합산 손익 · 승률 요약<span class="sec-title-k"> 키움 일반 + ISA + OKX</span>`;
kpiEl.innerHTML = `
          <div class="stat-item"><div class="stat-k">총 누적 실현손익</div><div class="stat-v ${totRealized >= 0 ? 'c-up' : 'c-down'}">${fmtKrw(totRealized)}</div></div>
          <div class="stat-item"><div class="stat-k">총 현재 평가손익</div><div class="stat-v ${totUnrealized >= 0 ? 'c-up' : 'c-down'}">${fmtKrw(totUnrealized)}</div></div>
          <div class="stat-item"><div class="stat-k">총 합산 (실현+평가)</div><div class="stat-v ${(totRealized + totUnrealized) >= 0 ? 'c-up' : 'c-down'}">${fmtKrw(totRealized + totUnrealized)}</div></div>
          <div class="stat-item"><div class="stat-k">전체 매도 승률</div><div class="stat-v">${winRate}% (${wins}/${settled.length}종목)</div></div>
        `;
noteEl.textContent = `키움 일반 올해(${fmtKrw(kwRealized)}) + 키움 ISA(${fmtKrw(isaRealized)}) + OKX(${fmtUsd(okxRealizedUsd)} · 약 ${fmtKrw(okxRealizedKrw)}) 합산`;
} else if (jSource === "키움") {
stockKpi("키움 일반", kwRealized, kwUnrealized, "2026-01-01 ~ 현재 키움 일반 5280-4774 전체 체결 기준");
} else if (jSource === "키움ISA") {
stockKpi("키움 ISA", isaRealized, isaUnrealized, "2026-01-01 ~ 현재 키움 ISA 6689-0572 전체 체결 기준");
} else {
titleEl.textContent = "OKX 손익 · 승률 요약";
kpiEl.innerHTML = `
          <div class="stat-item"><div class="stat-k">OKX 누적 실현손익</div><div class="stat-v ${okxRealizedUsd >= 0 ? 'c-up' : 'c-down'}">${fmtUsd(okxRealizedUsd)} (${fmtKrw(okxRealizedKrw)})</div></div>
          <div class="stat-item"><div class="stat-k">OKX 현재 평가손익</div><div class="stat-v ${okxUnrealizedUsd >= 0 ? 'c-up' : 'c-down'}">${fmtUsd(okxUnrealizedUsd)}</div></div>
          <div class="stat-item"><div class="stat-k">OKX 기록 코인</div><div class="stat-v">${okxSyms.length}종목 · ${trades.filter(t => t.source === 'OKX').length}건</div></div>
          <div class="stat-item"><div class="stat-k">OKX 매도 승률</div><div class="stat-v">${winRate}% (${wins}/${settled.length}종목)</div></div>
        `;
noteEl.textContent = "OKX API 제공 전체 체결분(2025-11 ~ 현재) 기준이며, 이후 내역도 계속 누적됩니다";
}

      // CAGR·MDD·PF·평균 보유일은 위 펀더멘털 다섯 칸(#journalSc)과 자산 현황 히어로가 같은 산식으로 그린다.

const q = (document.getElementById("searchInput").value || "").trim().toLowerCase();
const filteredSyms = scopedSyms.filter(s => {
if (q && !s.symbol.toLowerCase().includes(q)) return false;
if (jOutcome === "win" && !(s.realized_pl > 0 || s.unrealized_pl > 0)) return false;
if (jOutcome === "loss" && !(s.realized_pl < 0 || s.unrealized_pl < 0)) return false;
if (jOutcome === "hold" && !(s.holding_qty > 0)) return false;
return true;
});
const sortMode = document.getElementById("jSortSelect")?.value || "recent";
if (sortMode === "high") {
filteredSyms.sort((a, b) => {
const av = a.holding_qty > 0 ? a.unrealized_pl : (a.currency === "USD" ? a.realized_pl * rate : a.realized_pl);
const bv = b.holding_qty > 0 ? b.unrealized_pl : (b.currency === "USD" ? b.realized_pl * rate : b.realized_pl);
return bv - av;
});
} else if (sortMode === "low") {
filteredSyms.sort((a, b) => {
const av = a.holding_qty > 0 ? a.unrealized_pl : (a.currency === "USD" ? a.realized_pl * rate : a.realized_pl);
const bv = b.holding_qty > 0 ? b.unrealized_pl : (b.currency === "USD" ? b.realized_pl * rate : b.realized_pl);
return av - bv;
});
}
document.getElementById("tradeCountBadge").textContent = filteredSyms.length + "종목";

document.getElementById("jSymbolsPane").innerHTML = filteredSyms.map(s => {
const isKrw = s.currency === "KRW";
const hasSell = s.sell_qty > 0;
const hasBuy = s.buy_qty > 0;
const isHolding = s.holding_qty > 0;
const mainPnl = isHolding ? s.unrealized_pl : (hasSell ? s.realized_pl : 0);
const cls = mainPnl > 0 ? "c-up" : mainPnl < 0 ? "c-down" : "c-flat";

let pnlText = "-";
let rtText = "";
if (isHolding) {
pnlText = isKrw ? fmtKrw(s.unrealized_pl) : fmtUsd(s.unrealized_pl);
rtText = "보유 평가 " + fmtPct(s.unrealized_rt) + (s.realized_pl ? ` · 기실현 ${fmtKrw(s.realized_pl)}` : "");
} else if (hasSell && s.realized_pl !== 0) {
pnlText = isKrw ? fmtKrw(s.realized_pl) : `${fmtUsd(s.realized_pl)} (${fmtKrw(s.realized_pl * rate)})`;
rtText = "매도 실현 " + fmtPct(s.realized_rt);
} else if (hasSell) {
pnlText = hasBuy ? "이전 보유분 선매도" : "이전 보유분 매도";
rtText = hasBuy ? "눌러서 상세 확인" : "매수기록 기간 외";
}

const buyLine = hasBuy
? (isKrw ? `${s.buy_qty.toLocaleString()}주 · 평균 ${s.avg_buy.toLocaleString()}원` : `${fmtPx(s.buy_qty)} · 평균 $${fmtPx(s.avg_buy)}`)
: "기간 내 매수 없음";
let sellLine = "";
if (hasSell && isHolding) {
sellLine = isKrw ? `매도 ${s.sell_qty.toLocaleString()}주 / 보유 ${Math.round(s.holding_qty).toLocaleString()}주` : `매도 ${s.sell_qty.toFixed(2)} / 보유`;
} else if (hasSell) {
sellLine = isKrw ? `${s.sell_qty.toLocaleString()}주 · 평균 ${s.avg_sell.toLocaleString()}원` : `${fmtPx(s.sell_qty)} · 평균 $${fmtPx(s.avg_sell)}`;
} else if (isHolding) {
sellLine = `현재 ${Math.round(s.holding_qty).toLocaleString()}주`;
} else {
sellLine = "매도 없음";
}
        // 보유 수량이 자동매매 PC 동기화 값이면 그 사실을 표시한다.
if (s.holding_live && isHolding) sellLine += " · 실시간";

const symTrades = trades.filter(t => t.source === s.source && t.symbol === s.symbol);
const fillsHtml = symTrades.map(t => {
const sCls = t.side === "매수" ? "side-buy" : "side-sell";
const amt = isKrw ? t.amount.toLocaleString() + "원" : "$" + t.amount.toFixed(2);
const qty = isKrw ? t.qty + "주" : t.qty.toFixed(2);
const px = isKrw ? t.price.toLocaleString() + "원" : "$" + fmtPx(t.price);
return `
            <div class="fill-line">
              <div><span class="side-tag ${sCls}">${t.side}</span>${t.date} ${tradeHM(t)}</div>
              <div style="text-align:right;">${qty} × ${px} = <strong>${amt}</strong></div>
            </div>`;
}).join("");

return `
          <div class="sym-card" onclick="this.classList.toggle('open')">
            <div class="sym-card-top">
              <div>
                <div class="sym-name">${s.symbol}</div>
                <div class="sym-sub">${s.source} · 최근 ${s.last_date} · ${s.trade_count}건</div>
              </div>
              <div class="sym-pnl-box">
                <div class="sym-pnl-val ${cls}">${pnlText}</div>
                <div class="sym-pnl-rt ${cls}">${rtText}</div>
              </div>
            </div>
            <div class="sym-flow">
              <div class="sym-flow-col"><span>매수</span><strong>${buyLine}</strong></div>
              <div class="sym-flow-col"><span>매도 / 보유</span><strong>${sellLine}</strong></div>
            </div>
            <div class="sym-detail">${fillsHtml}</div>
          </div>`;
}).join("") || `<div class="panel" style="text-align:center;color:var(--ink-3);">검색된 종목이 없습니다</div>`;

const filteredTrades = trades.filter(t => {
if (jSource !== "all" && t.source !== jSource) return false;
if (q && !t.symbol.toLowerCase().includes(q)) return false;
if (fillsTodayOnly && String(t.date) !== (window.V18 ? V18.today() : t.date)) return false;
return true;
});
document.getElementById("tradeRows").innerHTML = filteredTrades.slice(0, showAllFills ? filteredTrades.length : 120).map(t => {
const isKrw = t.currency === "KRW";
const sCls = t.side === "매수" ? "side-buy" : "side-sell";
const amtStr = isKrw ? t.amount.toLocaleString() + "원" : "$" + t.amount.toFixed(2);
const pxStr = isKrw ? t.price.toLocaleString() + "원" : "$" + fmtPx(t.price);
const qtyStr = isKrw ? t.qty.toLocaleString() + "주" : t.qty.toFixed(2);
const pnlHtml = (t.side === "매도" && t.pnl)
? `<div class="h-pnl ${t.pnl >= 0 ? 'c-up' : 'c-down'}">실현 ${isKrw ? fmtKrw(t.pnl) : fmtUsd(t.pnl)}</div>`
: `<div class="h-pnl c-flat">${pxStr}</div>`;
return `
          <div class="holding-row">
            <div class="h-left">
              <div class="h-name"><span class="side-tag ${sCls}">${t.side}</span>${t.symbol}</div>
              <div class="h-sub">${t.source} · ${t.date} ${tradeHM(t)} · ${qtyStr}</div>
            </div>
            <div class="h-right">
              <div class="h-val">${amtStr}</div>
              ${pnlHtml}
            </div>
          </div>`;
}).join("");

const fillShown = Math.min(showAllFills ? filteredTrades.length : 120, filteredTrades.length);
const fillBadgeEl = document.getElementById("fillCountBadge");
if (fillBadgeEl) fillBadgeEl.textContent = !filteredTrades.length ? "0건" : (filteredTrades.length > 120 ? (showAllFills ? `전체 ${filteredTrades.length.toLocaleString()}건` : `최근 ${fillShown.toLocaleString()}건 / 전체 ${filteredTrades.length.toLocaleString()}건`) : `${filteredTrades.length.toLocaleString()}건`);
if (filteredTrades.length > 120) {
document.getElementById("tradeRows").innerHTML += `<button type="button" class="date-toggle" style="margin-top:8px;" onclick="showAllFills=!showAllFills;renderJournal()">${showAllFills ? "접기 (최근 120건)" : "전체 " + filteredTrades.length.toLocaleString() + "건 보기"}</button>`;
}

const okxDailyMap = {};
trades.filter(t => t.source === "OKX").forEach(t => {
if (!okxDailyMap[t.date]) okxDailyMap[t.date] = { date: t.date, buy: 0, sell: 0, pl: 0 };
if (t.side === "매수") okxDailyMap[t.date].buy += t.amount;
else okxDailyMap[t.date].sell += t.amount;
okxDailyMap[t.date].pl += (t.pnl || 0);   // 청산은 매수·매도 양쪽으로 나온다
});
const okxDaily = Object.values(okxDailyMap).sort((a, b) => b.date.localeCompare(a.date));

const dailyTitle = document.getElementById("dailyPnlTitle");
const pnlBadge = document.getElementById("dailyPnlBadge");
if (jSource === "OKX") {
dailyTitle.textContent = "일별 실현손익 (OKX)";
pnlBadge.textContent = fmtUsd(okxRealizedUsd);
pnlBadge.className = "sec-meta " + (okxRealizedUsd > 0 ? "up" : okxRealizedUsd < 0 ? "down" : "flat");
const rows = okxDaily.filter(d => jOutcome === "all" || (jOutcome === "win" && d.pl > 0) || (jOutcome === "loss" && d.pl < 0));
document.getElementById("dailyPnlRows").innerHTML = rows.map(d => {
const cls = d.pl > 0 ? "c-up" : d.pl < 0 ? "c-down" : "c-flat";
return `
            <div class="holding-row">
              <div class="h-left"><div class="h-name">${d.date}</div><div class="h-sub">매도 $${d.sell.toFixed(2)} · 매수 $${d.buy.toFixed(2)}</div></div>
              <div class="h-right"><div class="h-val ${cls}">${fmtUsd(d.pl)}</div></div>
            </div>`;
}).join("") || `<div style="padding:16px 0;text-align:center;color:var(--ink-3);font-size:13px;">해당 조건의 일별 기록이 없습니다</div>`;
} else {
        // 키움 계좌(일반·ISA)는 라벨을 구분해 일별로 합친다.
const merged = [];
const addStockDaily = (which, label, realized) => {
kwDailyRows(which).forEach(d => merged.push({
date: d.date, sortKey: 0, label,
sub: `${label} · 매도 ${d.sell_amt.toLocaleString()} · 매수 ${d.buy_amt.toLocaleString()}`,
pl: d.realized_pl, realized,
}));
};
if (jSource === "키움") {
dailyTitle.textContent = "일별 실현손익 (키움 일반)";
addStockDaily("kiwoom", "키움 일반", kwRealized);
} else if (jSource === "키움ISA") {
dailyTitle.textContent = "일별 실현손익 (키움 ISA)";
addStockDaily("isa", "키움 ISA", isaRealized);
} else {
dailyTitle.innerHTML = `일별 실현손익<span class="sec-title-k"> 키움 일반 + ISA + OKX</span>`;
addStockDaily("kiwoom", "키움 일반", kwRealized);
addStockDaily("isa", "키움 ISA", isaRealized);
okxDaily.forEach(d => merged.push({
date: d.date, sortKey: 1, label: "OKX",
sub: `OKX · 매도 $${d.sell.toFixed(2)} · 매수 $${d.buy.toFixed(2)}`,
pl: Math.round(d.pl * rate), usd: d.pl, realized: 0,
}));
}
const combined = jSource === "kiwoom" ? kwRealized : (jSource === "키움ISA" ? isaRealized : kwRealized + isaRealized + okxRealizedKrw);
pnlBadge.textContent = fmtKrw(combined);
pnlBadge.className = "sec-meta " + (combined > 0 ? "up" : combined < 0 ? "down" : "flat");
const shown = merged.filter(d => jOutcome === "all" || (jOutcome === "win" && d.pl > 0) || (jOutcome === "loss" && d.pl < 0));
shown.sort((a, b) => (b.date.localeCompare(a.date)) || (a.sortKey - b.sortKey));
document.getElementById("dailyPnlRows").innerHTML = shown.map(d => {
const cls = d.pl > 0 ? "c-up" : d.pl < 0 ? "c-down" : "c-flat";
return `
            <div class="holding-row">
              <div class="h-left"><div class="h-name">${d.date}</div><div class="h-sub">${d.sub}</div></div>
              <div class="h-right"><div class="h-val ${cls}">${d.usd !== undefined ? fmtUsd(d.usd) + " (" + fmtKrw(d.pl) + ")" : fmtKrw(d.pl)}</div></div>
            </div>`;
}).join("") || `<div style="padding:16px 0;text-align:center;color:var(--ink-3);font-size:13px;">해당 조건의 일별 기록이 없습니다</div>`;
}

if (jTab === "transfers") {
const allT = payload.transfers || [];
const fT = allT.filter(t => {
if (jSource !== "all" && t.source !== jSource) return false;
if (q) {
const hay = `${t.source} ${t.ccy || ""} ${t.symbol || ""} ${t.name || ""} ${t.kind}`.toLowerCase();
if (!hay.includes(q)) return false;
}
return true;
});
document.getElementById("jTransferBadge").textContent = fT.length + "건";
const tsAll = payload.transfer_summary || {};
const emptyTxt = (jSource === "키움" && !tsAll.kiwoom_synced) || (jSource === "키움ISA" && !tsAll.kiwoom_isa_synced)
? "자동매매 PC 동기화 후 해당 계좌 입출금 내역이 표시됩니다."
: "해당 조건의 입출금 내역이 없습니다.";
document.getElementById("jTransferRows").innerHTML = fT.map(fmtTransferRow).join("") || `<div style="padding:16px 0;text-align:center;color:var(--ink-3);font-size:13px;">${emptyTxt}</div>`;
}
padStatGrids();
moRenderRanking();
jCalRender();
jFlowRender();
}

function exportCsv() {
if (!payload || !payload.trades) return;
const header = ["계좌", "날짜", "시간", "종목", "구분", "수량", "단가", "거래금액", "실현손익", "통화"];
const rows = payload.trades.map(t => [t.source, t.date, t.time, t.symbol, t.side, t.qty, t.price, t.amount, t.pnl || 0, t.currency]);
const csv = "\uFEFF" + [header, ...rows].map(r => r.join(",")).join("\n");
const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
const a = document.createElement("a");
a.href = URL.createObjectURL(blob);
a.download = "trade-journal.csv";
a.click();
}

})(window.MoneyCore);
