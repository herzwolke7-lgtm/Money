/* Money v61 chunk: deep (자동 생성 — build_split.py) */
(function (MC) {
MC.__register("deep", { gpfKstNow: gpfKstNow, gpfIsTd: gpfIsTd, gpfNextTd: gpfNextTd, gpfTdGap: gpfTdGap, gpfMonthEnd: gpfMonthEnd, gpfSmaLast: gpfSmaLast, gpfHistStore: gpfHistStore, gpfHistKeep: gpfHistKeep, gpfBars: gpfBars, gpfJudge: gpfJudge, gpfLoad: gpfLoad, gpfStampText: gpfStampText, gpfChip: gpfChip, gpfVerdict: gpfVerdict, gpfWhy: gpfWhy, gpfPaint: gpfPaint, gpfTick: gpfTick, wlLoad: wlLoad, wlSave: wlSave, wlHas: wlHas, wlItemOf: wlItemOf, wlMarketArg: wlMarketArg, wlAdd: wlAdd, wlRemove: wlRemove, wlPriceHtml: wlPriceHtml, wlPctInfo: wlPctInfo, wlRender: wlRender, wlLabelName: wlLabelName, wlQuickAdd: wlQuickAdd, wlOpen: wlOpen, wlRowKey: wlRowKey, wlOnInput: wlOnInput, wlSearch: wlSearch, wlRenderSug: wlRenderSug, wlPick: wlPick, wlFocus: wlFocus, wlCloseSug: wlCloseSug, wlClearInput: wlClearInput, wlKey: wlKey, wlPoll: wlPoll, wlStart: wlStart, sheetStarTarget: sheetStarTarget, wlPaintStar: wlPaintStar, wlToggleFromSheet: wlToggleFromSheet, krSessionNow: krSessionNow, leadAutoMarket: leadAutoMarket, leadFocusInfo: leadFocusInfo, paintSessionFocus: paintSessionFocus, lsToggleRows: lsToggleRows, skeletonRows: skeletonRows, fdMarketOpen: fdMarketOpen, fdPollSupply: fdPollSupply, fdPollLeaders: fdPollLeaders, fdLoadSupply: fdLoadSupply, fdLoadNews: fdLoadNews, fdStart: fdStart, leadRowsHtml: leadRowsHtml, renderLeaders: renderLeaders, setLead: setLead, leadRowOf: leadRowOf, sheetCodeOf: sheetCodeOf, leadQuoteFetch: leadQuoteFetch, openLeadFromRow: openLeadFromRow, leadRowKey: leadRowKey, openLeadSheet: openLeadSheet, shFlowCell: shFlowCell, shSupHtml: shSupHtml, shPosHtml: shPosHtml, shNewsHtml: shNewsHtml, usSheetHtml: usSheetHtml, shInfoOf: shInfoOf, shInfoLoad: shInfoLoad, shInfoHtml: shInfoHtml, renderLeadSheet: renderLeadSheet, shSetBody: shSetBody, renderSheet: renderSheet, openStockSheet: openStockSheet, closeStockSheet: closeStockSheet, dvShortName: dvShortName, dvBasisShort: dvBasisShort, renderDividends: renderDividends, divMoneyShort: divMoneyShort, divDaysUntil: divDaysUntil, divDDay: divDDay, divGrowthModel: divGrowthModel, renderDivHero: renderDivHero, renderDivNext: renderDivNext, renderDivComp: renderDivComp, setDivTab: setDivTab, selectDivMonth: selectDivMonth, renderDivMonthDetail: renderDivMonthDetail, renderDivYoc: renderDivYoc, divMilestoneModel: divMilestoneModel, renderDivMile: renderDivMile, divSimProject: divSimProject, divMonthsTo: divMonthsTo, divSimActiveChip: divSimActiveChip, setDivSim: setDivSim, onDivSimInput: onDivSimInput, refreshDivHero: refreshDivHero, renderDivSim: renderDivSim, divGoalModel: divGoalModel, divMonthsLabel: divMonthsLabel, divGoalActiveChip: divGoalActiveChip, setDivGoal: setDivGoal, onDivGoalInput: onDivGoalInput, renderDivGoal: renderDivGoal, loadDivPlan: loadDivPlan, saveDivPlan: saveDivPlan, setDivPlan: setDivPlan, onDivPlanInput: onDivPlanInput, divPlanDeposits: divPlanDeposits, renderDivPlan: renderDivPlan, renderAcctDivFeet: renderAcctDivFeet, divColorFor: divColorFor, wonText: wonText, divMonthKeys: divMonthKeys, divItemMonthPerShare: divItemMonthPerShare, divStackModel: divStackModel, renderDivMonth: renderDivMonth, renderDivGrowth: renderDivGrowth, divYearRows: divYearRows, renderDivYoY: renderDivYoY, renderDivTax: renderDivTax, rbModel: rbModel, rbPlan: rbPlan, rbDpsOf: rbDpsOf, rbDivModel: rbDivModel, rbWonDelta: rbWonDelta, rbPctpDelta: rbPctpDelta, rbPctText: rbPctText, rbYieldOf: rbYieldOf, rbPxText: rbPxText, rbPxYieldHtml: rbPxYieldHtml, rb2: rb2, rbPct1: rbPct1, rbChgRow: rbChgRow, rbPctSigned: rbPctSigned, rbPosModel: rbPosModel, rbPosHtml: rbPosHtml, rbDivHtml: rbDivHtml, rbSyncChips: rbSyncChips, setRbDeposit: setRbDeposit, onRbInput: onRbInput, renderRebalance: renderRebalance, spotBoot: spotBoot, spotSave: spotSave, spotNum: spotNum, spotWon: spotWon, spotMoney: spotMoney, spotPct1: spotPct1, spotWD: spotWD, spotRender: spotRender, spotGpTargets: spotGpTargets, spotKwStats: spotKwStats, spotNextTrade: spotNextTrade, spotKw: spotKw, spotIsaMaturity: spotIsaMaturity, spotIsa: spotIsa, spotToss: spotToss, spotMirae: spotMirae, spotSim: spotSim, spotOkx: spotOkx, spotOkxFeedPaint: spotOkxFeedPaint, spotOiRemember: spotOiRemember, spotLoadOkxFeed: spotLoadOkxFeed, spotBtcTick: spotBtcTick, spotSetStop: spotSetStop, spotSetIsa: spotSetIsa, spotSetIsaDate: spotSetIsaDate, spotSetRate: spotSetRate, spotSetLev: spotSetLev, spotSetSeed: spotSetSeed, spotSetCur: spotSetCur, spotSetSide: spotSetSide, chartDrawIn: chartDrawIn, smoothPath: smoothPath, paintIntraSummary: paintIntraSummary, paintPeriodSummary: paintPeriodSummary, renderAssetChart: renderAssetChart, csGet: csGet, csLoad: csLoad, csSeries: csSeries, csMa: csMa, csLabel: csLabel, csLabelLong: csLabelLong, csVolume: csVolume, csNum: csNum, csWinOf: csWinOf, csClamp: csClamp, csBBands: csBBands, csEma: csEma, csMacd: csMacd, csRsiSeries: csRsiSeries, csTradesFor: csTradesFor, csBarIndex: csBarIndex, csMarkGroups: csMarkGroups, csMarkTip: csMarkTip, csHtml: csHtml, csOhlcHtml: csOhlcHtml, csSetTf: csSetTf, csToggleInd: csToggleInd, csSetWin: csSetWin, csZoomAt: csZoomAt, csBind: csBind, csRefresh: csRefresh, mktCapTxt: mktCapTxt, mktPollHeat: mktPollHeat, setMktHeat: setMktHeat, mktRows: mktRows, mktRender: mktRender, mktOpen: mktOpen, mktKey: mktKey, xrClassOf: xrClassOf, xrNow: xrNow, xrRender: xrRender, xrWaterfall: xrWaterfall, xrWhatIf: xrWhatIf, obNum: obNum, obGaugeOf: obGaugeOf, obRowsHtml: obRowsHtml, obMidHtml: obMidHtml, obGaugeHtml: obGaugeHtml, obHeadHtml: obHeadHtml, obBoxHtml: obBoxHtml, obPatch: obPatch, obRender: obRender, obLoad: obLoad });
   // 검증용 — 하네스가 실제 계산값을 읽는다

function gpfKstNow() {
const p = {};
try {
new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false })
.formatToParts(new Date()).forEach(x => { p[x.type] = x.value; });
return { ymd: p.year + "-" + p.month + "-" + p.day, mins: (Number(p.hour) % 24) * 60 + (Number(p.minute) || 0) };
} catch (e) {
const d = new Date(Date.now() + 9 * 3600000);
return { ymd: d.toISOString().slice(0, 10), mins: d.getUTCHours() * 60 + d.getUTCMinutes() };
}
}

function gpfIsTd(ymd, hol) { const w = gpfDay(ymd).getUTCDay(); return w > 0 && w < 6 && (hol || []).indexOf(ymd) < 0; }
function gpfNextTd(ymd, hol, n) {
let d = ymd, left = n || 1;
for (let i = 0; i < 45 && left > 0; i++) { d = gpfShift(d, 1); if (gpfIsTd(d, hol)) left--; }
return d;
}
function gpfTdGap(from, to, hol) {          // from(제외) ~ to(제외) 사이 거래일 수
let n = 0, d = from;
for (let i = 0; i < 90; i++) { d = gpfShift(d, 1); if (d >= to) break; if (gpfIsTd(d, hol)) n++; }
return n;
}
function gpfMonthEnd(ymd, hol) {            // ymd 가 속한 달의 마지막 거래일
const d0 = gpfDay(ymd);
let d = new Date(Date.UTC(d0.getUTCFullYear(), d0.getUTCMonth() + 1, 0)).toISOString().slice(0, 10);
for (let i = 0; i < 10 && !gpfIsTd(d, hol); i++) d = gpfShift(d, -1);
return d;
}
function gpfSmaLast(bars, n) {
if (!bars || bars.length < n) return null;
let s = 0;
for (let i = bars.length - n; i < bars.length; i++) s += bars[i].c;
return s / n;
}

function gpfHistStore() {
if (!GPF.store) {
try { GPF.store = JSON.parse(MC.store.get(GPF.key) || "{}") || {}; } catch (e) { GPF.store = {}; }
}
return GPF.store;
}
    // 마감된 종가만 남긴다 — 장중 값은 종가가 아니므로 덮어쓰지 않는다.
function gpfHistKeep(key, rows) {
const st = gpfHistStore();
st[key] = st[key] || {};
let dirty = false;
rows.forEach(r => { if (st[key][r.d] !== r.c) { st[key][r.d] = r.c; dirty = true; } });
if (dirty) { try { MC.store.set(GPF.key, JSON.stringify(st)); } catch (e) { MC.warn("portfolio-deep.js:54 gpfHistKeep", e); } }
}

    // 신호일 종가 이력 = 시드(JSON) + 이 브라우저에 남긴 종가 + 지금 지수(오늘 봉).
function gpfBars(key, now) {
const hol = (GPF.seed && Array.isArray(GPF.seed.holidays) && GPF.seed.holidays.length) ? GPF.seed.holidays.slice() : GPF_HOL;
const seedRows = (GPF.seed && Array.isArray(GPF.seed[key])) ? GPF.seed[key] : [];
const map = {};
seedRows.forEach(r => { const d = String((r && r[0]) || ""), c = Number(r && r[1]); if (d && c > 0) map[d] = c; });
const keep = gpfHistStore()[key] || {};
Object.keys(keep).forEach(d => { const c = Number(keep[d]); if (c > 0) map[d] = c; });
const bars = Object.keys(map).sort().map(d => ({ d, c: map[d] }));
if (!bars.length) return { bars, hol, live: false, stale: false };
const seedLast = seedRows.length ? String(seedRows[seedRows.length - 1][0]) : "";
const q = (QT.indices || {})[key === "kospi" ? "KOSPI" : "KOSDAQ"] || {};
const px = Number(q.price), prev = px - Number(q.diff);
const stt = String(q.marketStatus || "").toUpperCase();
      // 08:00 이전·동시호가에는 오늘 봉이 없다 — 어제 종가가 오늘 값처럼 보이기 때문에.
const liveOk = gpfIsTd(now.ymd, hol) && px > 0 && now.mins >= 540 && (now.mins >= 930 || stt === "OPEN");
const last = bars[bars.length - 1].d;
let stale = false, live = false, final = false;
if (liveOk) {
if (last === now.ymd) { bars[bars.length - 1].c = +px.toFixed(2); live = now.mins < 930; final = now.mins >= 930; }
else if (now.ymd > last) {
const gap = gpfTdGap(last, now.ymd, hol);
if (gap > 1) stale = true;                       // 며칠 비면 메울 수 없다 — 이력 갱신 필요
else {
if (gap === 1 && prev > 0) bars.push({ d: gpfNextTd(last, hol, 1), c: +prev.toFixed(2) });
bars.push({ d: now.ymd, c: +px.toFixed(2) });
live = now.mins < 930; final = now.mins >= 930;
}
}
}
      // 마감된 봉은 이 브라우저에 남긴다 — JSON 이 낡아도 다음 날 이력이 이어진다.
gpfHistKeep(key, bars.filter(b => b.d > seedLast && (b.d !== now.ymd || now.mins >= 930)));
return { bars, hol, live, final, stale };
}

function gpfJudge() {
if (!payload) return null;          // 보유를 모르는 채 '매도 없음'이라고 쓰지 않는다
const now = gpfKstNow();
const qs = gpfBars("kosdaq", now), ps = gpfBars("kospi", now);
const bq = qs.bars, bp = ps.bars;
if (bq.length < 12 || bp.length < 12) return null;
const c = bq[bq.length - 1].c;
const kc = bp[bp.length - 1].c, kc1 = bp[bp.length - 2].c;
const qMa2 = gpfSmaLast(bq, 2), qMa3 = gpfSmaLast(bq, 3), qMa5 = gpfSmaLast(bq, 5), qMa10 = gpfSmaLast(bq, 10);
const pMa3 = gpfSmaLast(bp, 3), pMa5 = gpfSmaLast(bp, 5), pMa10 = gpfSmaLast(bp, 10);
if (qMa3 == null || qMa5 == null || qMa10 == null || pMa10 == null) return null;
const A = c - qMa5 > 0.2, B = c - qMa10 > 0.2, C = c - qMa3 > 0.3, J = c - qMa2 > 0.1;
const kPct = kc1 > 0 ? (kc / kc1 - 1) * 100 : 0;
const S = kPct <= -5;
const pAnd = (kc - pMa3 > 0.3) && (kc - pMa5 > 0.2) && (kc - pMa10 > 0.2);
const qAnd = A && B && C;
const mt = (pAnd ? 1 : 0) + (qAnd ? 1 : 0);
const sig = bq[bq.length - 1].d;
const next = gpfNextTd(sig, qs.hol, 1);
const monthEnd = gpfMonthEnd(next, qs.hol) === next;

      // ── 키움 일반: 보유 종목별 매도 판정 ──
const port = genportLive && genportLive.genport ? genportLive.genport : null;
const tgt = (port && port.target_date) ? String(port.target_date).replace(/\./g, "-") : "";
const bdMap = {};
(port ? gpRows(port, "holdings") : []).forEach(r => { if (r.buyDate) bdMap[r.name] = String(r.buyDate).replace(/\./g, "-"); });
(port ? gpRows(port, "buy_targets") : []).forEach(r => { if (tgt && !bdMap[r.name]) bdMap[r.name] = tgt; });
const sess = {};
bq.forEach((b, i) => { sess[b.d] = i; });
const items = [];
const ks = ((payload || {}).latest || {}).kiwoom;
((ks && ks.stocks) || []).forEach(s => {
const qty = Number(s.qty) || 0;
if (!(qty > 0)) return;
const px = Number(s.cur) || qtPxCodeOf(s.name) || 0;
const avg = Number(s.avg) || 0;
const rt = (px > 0 && avg > 0) ? (px / avg - 1) * 100 : null;
const bd = bdMap[s.name] || "";
const held = sess[bd] == null ? null : bq.length - sess[bd];   // 매수일을 1일로 센다
const rs = [];
if (mt <= 1) rs.push("매도 B(MT " + (pAnd ? 1 : 0) + "+" + (qAnd ? 1 : 0) + "=" + mt + ")");
if (rt != null && rt <= -1 && held != null && held > 4) rs.push("손실 " + rt.toFixed(1) + "%·보유 " + held + "일");
if (held != null && held + 1 > 3) rs.push("최대보유 3일(내일 " + (held + 1) + "일)");
if (rt != null && rt >= 7) rs.push("목표 +" + rt.toFixed(1) + "%");
if (monthEnd) rs.push("월말");
items.push({ name: s.name, qty, avg, px, rt, held, why: rs });
});
const sells = items.filter(x => x.why.length);
const gateTxt = [];
if (C) gateTxt.push("MA3 " + gpfP1(c - qMa3));
if (A) gateTxt.push("MA5 " + gpfP1(c - qMa5));
if (B) gateTxt.push("MA10 " + gpfP1(c - qMa10));
if (S) gateTxt.push("코스피 " + gpfP1(kPct) + "% 급락");
const stockBuy = A || B || C || S;
const stockBuyWhy = stockBuy
? "게이트 열림 · " + gateTxt.join(" · ")
: "게이트 닫힘 · 코스닥 " + gpfP1(c - qMa3) + "/" + gpfP1(c - qMa5) + "/" + gpfP1(c - qMa10) + " · 코스피 " + gpfP1(kPct) + "%";
const sellNames = sells.slice().sort((a, b) => (a.rt == null ? 1e9 : a.rt) - (b.rt == null ? 1e9 : b.rt))
.map(x => x.name + (x.rt == null ? "" : " " + gpfP1(x.rt) + "%"));
const stockSellWhy = sells.length
? sells[0].why[0] + " · " + sellNames.join(" · ")
: "매도 조건 없음 · 보유 " + items.length + "종목";

      // ── 키움 ISA: 추천 종목과 만기만 본다 ──
const isa = genportLive && genportLive.genport_isa ? genportLive.genport_isa : null;
const isaBuys = isa ? gpRows(isa, "buy_targets") : [];
const isaSells = isa ? gpRows(isa, "sell_targets") : [];
const isaHolds = isa ? gpRows(isa, "holdings") : [];
const isaMax = isaHolds.map(r => String(r.maxHold || "").replace(/\./g, "-")).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort()[0] || "";
const isaExp = !!isaMax && isaMax <= next;
const isaBuy = isa ? isaBuys.length > 0 : null;
const isaSell = isa ? (isaSells.length > 0 || isaExp) : null;
const isaWhy = !isa ? "젠포트 자료 대기"
: (isaBuy ? "추천 " + isaBuys.length + "종목" : "추천 종목 0") + " · 보유 " + isaHolds.length + "종목"
+ (isaMax ? " · 만기 " + isaMax.replace(/-/g, ".") : "") + (isaExp ? " (내일 만기)" : " 유지")
+ (isa.target_date ? " · " + gpfMd(String(isa.target_date).replace(/\./g, "-")) + " 발표" : "");

      // ── OKX 코인: BTC가 15·28·38봉 이평 어디에 있는지 ──
const ma = MKT.ma, bx = Number(MKT.last) || 0;
const cMa = [Number(ma && ma.ma15), Number(ma && ma.ma28), Number(ma && ma.ma38)];
const above = cMa.filter(v => v > 0 && bx >= v).length;
const coinHold = Number(CN_HOLD) || 0;
const coinKnown = !!(ma && bx > 0);
const coinBuy = coinKnown ? above === 3 : null;
const coinSell = coinKnown ? (coinHold > 0 && above < 3) : null;
const usd = v => "$" + Math.round(v).toLocaleString("en-US");
const coinWhy = coinKnown
? (coinBuy ? "BTC " + usd(bx) + " 3선 위(15·28·38봉)"
: "BTC " + usd(bx) + " < 38봉 " + usd(cMa[2]) + " (" + gpfP1((bx / cMa[2] - 1) * 100) + "%)")
+ " · " + above + "/3선 위 · 보유 " + coinHold + "종목"
: "BTC 일봉 계산 중";

return {
sig, next, live: qs.live || ps.live, final: qs.final || ps.final, stale: qs.stale || ps.stale,
kosdaq: { c, ma2: qMa2, ma3: qMa3, ma5: qMa5, ma10: qMa10, diff: { ma3: c - qMa3, ma5: c - qMa5, ma10: c - qMa10 } },
kospi: { c: kc, pct: kPct, ma3: pMa3, ma5: pMa5, ma10: pMa10 },
flags: { A, B, C, J, S }, gate: stockBuy, mt: { kospi: pAnd, kosdaq: qAnd, sum: mt, sell: mt <= 1 },
stock: { buy: stockBuy, why: stockBuyWhy, sell: sells.length > 0, sellWhy: stockSellWhy,
items: items.map(x => ({ name: x.name, rt: x.rt == null ? null : +x.rt.toFixed(1), held: x.held, why: x.why })) },
isa: { buy: isaBuy, sell: isaSell, why: isaWhy, n: isaHolds.length, maxHold: isaMax },
coin: { buy: coinBuy, sell: coinSell, why: coinWhy, px: bx, ma15: cMa[0], ma28: cMa[1], ma38: cMa[2], above, hold: coinHold },
};
}
    // 같은 날 여러 종목이 걸리면 사유는 첫 종목 것만 짧게 — 뒤 종목 사유는 이름 옆 %로 읽힌다.
async function gpfLoad() {
if (GPF.busy) return;
GPF.busy = true;
GPF.triedAt = Date.now();
try {
const r = await fetch("./genport_forecast.json", { cache: "no-store" });
if (!r.ok) throw new Error("http " + r.status);
const j = await r.json();
if (!j || !Array.isArray(j.kosdaq) || j.kosdaq.length < 12) throw new Error("payload");
GPF.seed = j;
        // 표준 타임스탬프(updated_at) 우선 — 예전 파일은 generated_at/as_of 로 대체한다.
GPF.stamp = gpfStampText(j.updated_at || j.generated_at || j.as_of);
} catch (e) {
GPF.seed = null;
} finally {
GPF.busy = false;
}
}
    // genport_forecast.json 의 최신화 시각 — '12/19 06:20' 꼴로 통일한다.
function gpfStampText(v) {
const m = String(v || "").match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
if (!m) return "";
return m[2] + "/" + m[3] + " " + m[4] + ":" + m[5];
}

function gpfChip(el, on) {
const i = el ? el.querySelector("i") : null;
if (!i) return;
const side = el.getAttribute("data-side") === "sell" ? "매도" : "매수";
const txt = on === null ? "대기" : on ? side : "없음";
if (i.textContent !== txt) i.textContent = txt;
const cls = "tag" + (on === true ? (side === "매도" ? " sell" : "") : " is-zero") + " gpf-tag";
if (i.className !== cls) i.className = cls;
}
function gpfVerdict(id, on, yes, no) {
const el = document.getElementById(id);
if (!el) return;
const b = el.querySelector("b");
const txt = on === null ? "계산 중" : on ? yes : no;
if (b && b.textContent !== txt) b.textContent = txt;
const off = on === false;
if (el.classList.contains("is-off") !== off) el.classList.toggle("is-off", off);
gpfChip(el, on);
}
function gpfWhy(id, txt, title) {
const el = document.getElementById(id);
if (!el) return;
if (el.textContent !== txt) el.textContent = txt;
if (title && el.title !== title) el.title = title;
}
function gpfPaint(out) {
const tEl = document.getElementById("gpfTitle"), aEl = document.getElementById("gpfAsOf");
if (!out) {
const t = (!GPF.seed && GPF.triedAt) ? "지수 이력 없음" : "계산 중";
if (aEl && aEl.textContent !== t && !/종가|장중/.test(aEl.textContent)) aEl.textContent = t;
return;
}
if (tEl) {
const t = "🔮 내일(" + gpfMd(out.next) + " " + "일월화수목금토".charAt(gpfDay(out.next).getUTCDay()) + ") 매매 예상";
if (tEl.textContent !== t) tEl.textContent = t;
}
if (aEl) {
const t = "기준 " + gpfMd(out.sig) + (out.live ? " 장중" : " 종가")
+ (GPF.stamp ? " · 최신화 " + GPF.stamp : "") + (out.stale ? " · 이력 갱신 필요" : "");
if (aEl.textContent !== t) aEl.textContent = t;
aEl.title = "지수 일봉(genport_forecast.json) 최신화 시각 " + (GPF.stamp || "-");
}
gpfVerdict("gpfStockBuyV", out.stock.buy, "내일 매수할 것이다", "매수 없을 것이다");
gpfVerdict("gpfStockSellV", out.stock.sell, "내일 매도할 것이다", "매도가 없을 것이다");
gpfWhy("gpfStockWhy", out.stock.why + "\n" + out.stock.sellWhy, out.stock.items.map(x => x.name + ": " + (x.why.length ? (x.held == null ? "" : "보유 " + x.held + "일 ") + x.why.join(" · ") : "매도 조건 없음")).join("\n"));
gpfVerdict("gpfIsaBuyV", out.isa.buy, "내일 매수할 것이다", "매수 없을 것이다");
gpfVerdict("gpfIsaSellV", out.isa.sell, "내일 매도할 것이다", "매도가 없을 것이다");
gpfWhy("gpfIsaWhy", out.isa.why);
gpfVerdict("gpfCoinBuyV", out.coin.buy, "내일 매수할 것이다", "매수 없을 것이다");
gpfVerdict("gpfCoinSellV", out.coin.sell, "내일 매도할 것이다", "매도가 없을 것이다");
gpfWhy("gpfCoinWhy", out.coin.why);
}

    // 카드가 그려질 때·지수/BTC가 움직일 때마다 같은 식을 다시 돌린다. 글자가 같으면 DOM은 건드리지 않는다.
function gpfTick() {
if (!GPF.seed && !GPF.busy && Date.now() - GPF.triedAt > 120000) gpfLoad();
let out = null;
try { out = gpfJudge(); } catch (e) { out = null; }
gpfPaint(out);
}
   // 검증용

function wlLoad() {
let raw = null;
try { raw = JSON.parse(MC.store.get(WL.key) || "[]"); } catch (e) { raw = []; }
if (!Array.isArray(raw)) raw = [];
const seen = {};
WL.list = raw.filter(x => x && x.code && (x.name || x.code)).map(x => {
const code = String(x.code).toUpperCase();
const region = String(x.region || (qtIsUS(code) ? "US" : "KR")).toUpperCase() === "US" ? "US" : "KR";
return { code, name: String(x.name || code), name_en: x.name_en || null, region, market: x.market || (region === "US" ? "NASDAQ" : "KOSPI") };
}).filter(x => { if (seen[x.code]) return false; seen[x.code] = 1; return true; });
}
function wlSave() {
try { MC.store.set(WL.key, JSON.stringify(WL.list.map(x => ({ code: x.code, name: x.name, name_en: x.name_en || null, region: x.region, market: x.market })))); } catch (e) { MC.warn("portfolio-deep.js:295 wlSave", e); }
}
function wlHas(code) { const c = String(code || "").toUpperCase(); return WL.list.some(x => x.code === c); }
function wlItemOf(code) { const c = String(code || "").toUpperCase(); return WL.list.find(x => x.code === c) || null; }
function wlMarketArg(it) {
if (!it) return "kospi";
if (it.region === "US") return "us";
return /KOSDAQ|코스닥/i.test(it.market || "") ? "kosdaq" : "kospi";
}
function wlAdd(it, quiet) {
if (!it || !it.code) return false;
const code = String(it.code).toUpperCase();
if (wlHas(code)) return false;
const region = String(it.region || (qtIsUS(code) ? "US" : "KR")).toUpperCase() === "US" ? "US" : "KR";
WL.list.push({ code, name: it.name || it.name_en || code, name_en: it.name_en || null, region, market: it.market || it.marketName || (region === "US" ? "NASDAQ" : "KOSPI") });
wlSave(); wlRender(); wlPoll(true);
if (!quiet) toast("관심종목", "★ " + (it.name || code) + " 담았습니다", "ok", 2600);
return true;
}
function wlRemove(code, quiet) {
const c = String(code || "").toUpperCase();
const it = wlItemOf(c);
if (!it) return false;
WL.list = WL.list.filter(x => x.code !== c);
wlSave(); wlRender();
if (!quiet) toast("관심종목", (it.name || c) + " 뺐습니다", "ok", 2200);
return true;
}
function wlPriceHtml(it) {
if (it.region === "US") {
const q = qtUsOf(it.code);
const px = q && Number(q.price) > 0 ? Number(q.price) : 0;
return px ? "$" + px.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '<span class="dash">—</span>';
}
const q = QT.quotes[it.code];
const px = q && Number(q.price) > 0 ? Number(q.price) : 0;
return px ? Number(px).toLocaleString() + "원" : '<span class="dash">—</span>';
}
function wlPctInfo(it) {
const q = it.region === "US" ? qtUsOf(it.code) : QT.quotes[it.code];
const p = q && Number.isFinite(Number(q.pct)) ? Number(q.pct) : null;
if (p == null) return { txt: "—", cls: "c-flat" };
const cls = p > 0 ? "c-up" : p < 0 ? "c-down" : "c-flat";
return { txt: (p > 0 ? "+" : "") + p.toFixed(2) + "%", cls };
}
function wlRender() {
const rows = document.getElementById("wlRows");
const empty = document.getElementById("wlEmpty");
const meta = document.getElementById("wlMeta");
if (!rows) return;
if (meta) meta.textContent = WL.list.length ? WL.list.length + "종목 · 5초 갱신" : "아직 비어 있습니다";
if (!WL.list.length) {
rows.innerHTML = "";
if (empty) {
empty.hidden = false;
empty.innerHTML = `<div class="wl-empty-t">검색해서 담거나, 지금 많이 보는 종목을 바로 담아 두세요.</div>` +
            `<div class="wl-quick">${WL.quick.map(q => `<button type="button" class="wl-qchip" onclick="wlQuickAdd('${escHtml(q.code)}')">★ ${escHtml(q.name)} <b>${escHtml(q.code)}</b></button>`).join("")}</div>`;
}
return;
}
if (empty) { empty.hidden = true; empty.innerHTML = ""; }
const html = WL.list.map(it => `
        <div class="wl-row" role="button" tabindex="0" onclick="wlOpen('${escHtml(it.code)}')" onkeydown="wlRowKey(event,'${escHtml(it.code)}')">
          <span class="wl-nm"><b>${escHtml(wlLabelName(it))}</b><s>${escHtml(it.code)} · ${escHtml(it.market || (it.region === "US" ? "미국" : "국내"))}</s></span>
          <span class="wl-badge ${it.region === "US" ? "us" : ""}">${it.region === "US" ? "미국" : "국내"}</span>
          <span class="wl-px">${wlPriceHtml(it)}<em class="${wlPctInfo(it).cls}">${wlPctInfo(it).txt}</em></span>
          <button type="button" class="wl-star is-on" aria-label="관심종목에서 빼기" onclick="event.stopPropagation();wlRemove('${escHtml(it.code)}')">★</button>
        </div>`).join("");
      // 같은 내용이면 DOM 을 다시 만들지 않는다 — 5초마다 포커스·스크롤·ref 가 흔들리지 않게.
if (WL.lastHtml === html) return;
WL.lastHtml = html;
rows.innerHTML = html;
}
function wlLabelName(it) {
if (!it) return "";
      // '엔비디아 NVDA'처럼 병기하지 않고, 이름과 코드는 두 줄로 나눈다(긴 영문명은 줄임).
return it.region === "US" && it.name_en && it.name === it.name_en ? shortUsName(it.name) : it.name;
}
function wlQuickAdd(code) {
const q = WL.quick.find(x => x.code === code);
if (!q) return;
if (wlHas(q.code)) { toast("관심종목", q.name + "은 이미 담겨 있습니다", "info", 2200); return; }
wlAdd(q, true);
toast("관심종목", "★ " + q.name + " 담았습니다", "ok", 2200);
}
function wlOpen(code) {
const it = wlItemOf(code);
if (!it) return;
openLeadSheet(it.code, it.name, wlMarketArg(it), "watch");
}
function wlRowKey(e, code) {
if (e.key === "Enter" || e.key === " ") { e.preventDefault(); wlOpen(code); }
}

    // ── 검색: 입력 220ms 디바운스 → Worker /?search= (한국+미국)
function wlOnInput(v) {
const q = String(v || "").trim();
const clr = document.getElementById("wlClear");
if (clr) clr.hidden = !q;
clearTimeout(WL.sugTimer);
if (!q) { wlCloseSug(); return; }
WL.sugTimer = setTimeout(() => wlSearch(q), 220);
}
async function wlSearch(q) {
const seq = ++WL.sugSeq;
WL.sugBusy = true;
const box = document.getElementById("wlSug");
const wrap = document.getElementById("wlSearchBox");
if (box) {
box.hidden = false;
box.innerHTML = `<div class="wl-hint">“${escHtml(q)}” 찾는 중…</div>`;
}
if (wrap) wrap.classList.add("is-open");
const j = await fdGet("?search=" + encodeURIComponent(q));
if (seq !== WL.sugSeq) return;    // 그사이 더 입력했다
WL.sugBusy = false;
if (!j) {
if (box) box.innerHTML = `<div class="wl-hint">검색 서버에 닿지 못했습니다. 잠시 후 다시 입력해 주세요.</div>`;
return;
}
WL.sug = (j.results || []).slice(0, 12);
WL.sugQ = q; WL.sugIdx = -1;
wlRenderSug();
}
function wlRenderSug() {
const box = document.getElementById("wlSug");
const wrap = document.getElementById("wlSearchBox");
if (!box) return;
box.hidden = false;
if (wrap) { wrap.classList.add("is-open"); const inp = document.getElementById("wlInput"); if (inp) inp.setAttribute("aria-expanded", "true"); }
if (!WL.sug.length) {
box.innerHTML = `<div class="wl-hint">“${escHtml(WL.sugQ)}” 검색 결과가 없습니다.</div>`;
return;
}
const inList = it => wlHas(it.code);
box.innerHTML = WL.sug.map((it, i) => {
const on = inList(it);
const nm = it.region === "US" ? (it.name_en && it.name === it.name_en ? shortUsName(it.name) : it.name) : it.name;
const note = it.region === "US" ? (it.market || "미국") : (it.marketName || it.market || "국내");
return `<button type="button" class="wl-sug-row${i === WL.sugIdx ? " is-cursor" : ""}" role="option" data-i="${i}" onclick="wlPick(${i})">
          <span class="wl-sug-nm">${escHtml(nm)}<em>${escHtml(it.code)}</em></span>
          <span class="wl-badge ${it.region === "US" ? "us" : ""}">${it.region === "US" ? "미국" : "국내"}</span>
          <span class="wl-star ${on ? "is-on" : ""}" aria-hidden="true">${on ? "★" : "☆"}</span>
          <span class="wl-sug-note">${escHtml(String(note || ""))}</span>
        </button>`;
}).join("");
}
function wlPick(i) {
const it = WL.sug[i];
if (!it) return;
if (wlHas(it.code)) { wlRemove(it.code); }
else { wlAdd(it); }
wlRenderSug();
}
function wlFocus() {
if (!WL.sug.length) return;
wlRenderSug();
}
function wlCloseSug() {
const box = document.getElementById("wlSug");
const wrap = document.getElementById("wlSearchBox");
const inp = document.getElementById("wlInput");
if (box) { box.hidden = true; box.innerHTML = ""; }
if (wrap) wrap.classList.remove("is-open");
if (inp) inp.setAttribute("aria-expanded", "false");
WL.sugIdx = -1;
}
function wlClearInput() {
const inp = document.getElementById("wlInput");
if (inp) { inp.value = ""; inp.focus(); }
const clr = document.getElementById("wlClear");
if (clr) clr.hidden = true;
wlCloseSug();
}
function wlKey(e) {
if (e.key === "Escape") { wlCloseSug(); return; }
if (!WL.sug.length) return;
if (e.key === "ArrowDown" || e.key === "ArrowUp") {
e.preventDefault();
const n = WL.sug.length;
WL.sugIdx = e.key === "ArrowDown" ? (WL.sugIdx + 1) % n : (WL.sugIdx - 1 + n) % n;
wlRenderSug();
const cur = document.querySelector(`#wlSug .wl-sug-row[data-i="${WL.sugIdx}"]`);
if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: "nearest" });
return;
}
if (e.key === "Enter") {
e.preventDefault();
if (WL.sugIdx >= 0) wlPick(WL.sugIdx);
else if (WL.sug.length) wlPick(0);
}
}

    // ── 5초 시세 — 화면이 보이고 투자 탭일 때만 돈다
async function wlPoll(force) {
if (!WL.list.length) return;
if (WL.busy) return;
if (!force && Date.now() - WL.lastAt < 4600) return;
const kr = WL.list.filter(x => x.region !== "US").map(x => x.code).slice(0, 20);
const us = WL.list.filter(x => x.region === "US").map(x => x.code).slice(0, 20);
if (!kr.length && !us.length) return;
WL.busy = true;
const parts = [];
if (kr.length) parts.push("codes=" + kr.join(","));
if (us.length) parts.push("us=" + us.join(","));
const j = await fdGet("?" + parts.join("&"));
WL.busy = false;
if (!j) return;
if (j.quotes) Object.assign(QT.quotes, j.quotes);
if (j.us) Object.assign(QT.us, j.us);
if (j.fx) QT.fx = j.fx;
WL.lastAt = Date.now();
wlRender();
if (sheetKey && WL.list.some(x => x.code === sheetCodeOf())) renderSheet();
}
function wlStart() {
wlLoad(); wlRender();
if (WL.started) return;
WL.started = true;
      // 첫 화면에서 '—' 로 비어 보이지 않게, 보유 시세와 별개로 바로 한 번 받는다.
setTimeout(() => { if (WL.list.length) wlPoll(true); }, 700);
WL.timer = MC.every("wlPoll", 5000, () => {
if (currentMode !== "portfolio") return;
wlPoll();
});
MC.onVisible(() => { if (!document.hidden) wlPoll(true); })
}

    // ── 상세 시트 헤더의 ☆/★ — 지금 보고 있는 종목을 담고 뺀다
function sheetStarTarget() {
if (!sheetKey) return null;
const code = sheetCodeOf();
if (!code) return null;
const us = qtIsUS(code);
let name = "";
let market = "";
if (sheetKey.indexOf("lead:") === 0) {
name = LEADV.name || code;
market = LEADV.market || (us ? "us" : "kospi");
if (us) { const q = qtUsOf(code); if (q && q.name) name = q.name; }
} else {
name = sheetKey.slice(sheetKey.indexOf(":") + 1);
market = us ? "us" : (/KOSDAQ/i.test(String((QT.quotes[code] || {}).marketStatus || "")) ? "kosdaq" : "kospi");
if (us) { const q = qtUsOf(code); if (q && q.name) name = q.name; }
}
return { code, name, region: us ? "US" : "KR", market: us ? "NASDAQ" : (/^kosdaq$/i.test(market) ? "KOSDAQ" : "KOSPI") };
}
function wlPaintStar() {
const btn = document.getElementById("shStar");
if (!btn) return;
const t = sheetStarTarget();
if (!t) { btn.hidden = true; return; }
btn.hidden = false;
const on = wlHas(t.code);
btn.textContent = on ? "★" : "☆";
btn.classList.toggle("is-on", on);
btn.setAttribute("aria-pressed", on ? "true" : "false");
btn.setAttribute("aria-label", (on ? "관심종목에서 빼기 · " : "관심종목에 담기 · ") + (t.name || t.code));
}
function wlToggleFromSheet() {
const t = sheetStarTarget();
if (!t) return;
if (wlHas(t.code)) wlRemove(t.code);
else wlAdd(t);
wlPaintStar();
}
   // 검증용(하네스가 수동 선택 유지 여부를 읽는다)

    // ── 시간대 자동 포커스 ────────────────────────────────────
    //  한국 정규장(평일 09:00~15:30)에는 코스피·코스닥이, 그 밖(야간·주말·미국 프리/정그)에는
    //  미국과 BTC 가 먼저 눈에 들어오게 한다. 사용자가 탭을 누르면(LEAD.touched) 수동 선택을 그대로 둔다.
function krSessionNow() {
let wd = "Mon", hh = 0, mm = 0;
try {
const p = {};
new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Seoul", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false })
.formatToParts(new Date()).forEach(x => { p[x.type] = x.value; });
wd = p.weekday || "Mon"; hh = Number(p.hour) % 24; mm = Number(p.minute) || 0;
} catch (e) {
const d = new Date(Date.now() + 9 * 3600000);
wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getUTCDay()];
hh = d.getUTCHours(); mm = d.getUTCMinutes();
}
const mins = hh * 60 + mm;
const weekend = wd === "Sat" || wd === "Sun";
const open = !weekend && mins >= 540 && mins < 930;
      // 08:00~09:00 동시호가 — 정규장 바로 전, 한국 쪽이 이미 재깍거리는 시간
const pre = !weekend && mins >= 480 && mins < 540;
return { open, pre, weekend, mins, hm: String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0") };
}
function leadAutoMarket() { const k = krSessionNow(); return (k.open || k.pre) ? "kospi" : "us"; }
function leadFocusInfo() {
const k = krSessionNow(), u = usSessionNow();
      // 심박동(pulse)은 정규장이 실제로 열린 때만 — 동시호가·프리·애프터는 차분하게 둔다.
if (k.open) return { market: "kospi", text: "한국 장중 " + k.hm, live: true };
if (k.pre) return { market: "kospi", text: "한국 장 시작 전", live: false };
if (u.key === "REGULAR") return { market: "us", text: "미국 정규장 " + u.et + " ET", live: true };
if (u.key === "PRE") return { market: "us", text: "미국 프리마켓 " + u.et + " ET", live: false };
if (u.key === "POST") return { market: "us", text: "미국 애프터마켓 " + u.et + " ET", live: false };
return { market: "us", text: u.weekend ? "주말 · 미국장 휴장" : "미국장 마감 · 다음 04:00", live: false };
}
    // 지금 시간대의 시장을 카드·라이브 바에 옅게 표시한다.
function paintSessionFocus() {
const f = leadFocusInfo();
const badge = document.getElementById("leadFocus");
const btxt = document.getElementById("leadFocusTxt");
if (badge) { badge.hidden = false; badge.className = "lead-focus" + (f.live ? " is-live" : ""); }
if (btxt) btxt.textContent = f.text;
[["leadKospi", "kospi"], ["leadKosdaq", "kospi"], ["leadUs", "us"]].forEach(([id, m]) => {
const el = document.getElementById(id);
if (el) el.classList.toggle("is-focus", m === f.market);
});
const krOn = f.market === "kospi";
const kc = document.getElementById("lsKospiCell");
if (kc) kc.classList.toggle("is-focus", krOn);
const nc = document.getElementById("lsNasdaqCell");
if (nc) nc.classList.toggle("is-focus", !krOn);
const bc = document.getElementById("lsBtcCell");
if (bc) bc.classList.toggle("is-focus", !krOn);
}

    // 모바일 라이브 바 — 핵심 4칸만 보이고 나머지 8칸을 토글한다(PC는 그대로 3열×4칸).
function lsToggleRows() {
const strip = document.getElementById("liveStrip");
const btn = document.getElementById("lsToggle");
if (!strip || !btn) return;
const open = !strip.classList.contains("is-open");
strip.classList.toggle("is-open", open);
btn.setAttribute("aria-expanded", open ? "true" : "false");
btn.innerHTML = open ? "<b>전체 지표</b> 접기 <span aria-hidden=\"true\">▴</span>" : "<b>전체 지표</b> 펼치기 <span aria-hidden=\"true\">▾</span>";
}
    // 데이터가 오기 전 — 글자 대신 은은한 스켈레톤 쉬머 바
function skeletonRows(n) {
let h = "";
for (let i = 0; i < (n || 5); i++) {
h += `<div class="sk-row" aria-hidden="true"><span class="sk-bar w40 u-height-9px" ></span><span class="sk-bar w80"></span><span class="sk-bar u-width-100" ></span><span class="sk-bar u-width-100" ></span></div>`;
}
return `<div class="sk-wrap" aria-label="불러오는 중">${h}</div>`;
}
function fdMarketOpen() {
return Object.keys(QT.quotes).some(c => String((QT.quotes[c] || {}).marketStatus || "").toUpperCase() === "OPEN");
}

async function fdPollSupply(force) {
if (FD.supplyBusy) return;
if (!force && Date.now() - FD.supplyAt < (fdMarketOpen() ? 55000 : 600000)) return;
if (!QT.codes.length) qtBuildMap();
if (!QT.codes.length) return;
FD.supplyBusy = true;
const j = await fdGet("?supply=" + QT.codes.slice(0, 12).join(","));
FD.supplyBusy = false;
if (!j || !j.supply) return;
Object.keys(j.supply).forEach(c => { FD.supply[c] = j.supply[c]; });
FD.supplyAt = Date.now();
if (currentMode === "portfolio" && payload) {
renderAll();
if (sheetKey) renderSheet();
}
}

async function fdPollLeaders(force) {
if (FD.leadersBusy) return;
if (!force && Date.now() - FD.leadersAt < 25000) return;
FD.leadersBusy = true;
const j = await fdGet("?leaders=1");
FD.leadersBusy = false;
if (!j || !j.leaders) return;
FD.leaders = j.leaders;
FD.leadersAt = Date.now();
renderLeaders(false);
}

    // v12 — 상세 시트에 연 종목의 수급. 목록 폴링(?supply=상위 12종목)에 없는 종목은
    //   그 코드만 따로 받아 온다(미보유 종목도 수급이 보이게). 60초 캐시·코드별 1회 요청.
async function fdLoadSupply(code) {
const c = qtCodeClean(code);
if (!c || qtIsUS(c)) return;
const hit = FD.supply[c];
if (hit && hit.length) return;
if (FD.supBusy && FD.supBusy[c]) return;
FD.supBusy = FD.supBusy || {};
FD.supBusy[c] = true;
const j = await fdGet("?supply=" + encodeURIComponent(c));
FD.supBusy[c] = false;
if (!j || !j.supply || !j.supply[c]) return;
FD.supply[c] = j.supply[c];
if (sheetKey && sheetCodeOf() === c) renderSheet();
}

async function fdLoadNews(code) {
if (!code || FD.newsBusy[code]) return;
const hit = FD.news[code];
if (hit && Date.now() - (hit.at || 0) < 300000) return;
FD.newsBusy[code] = true;
const j = await fdGet("?news=" + code);
FD.newsBusy[code] = false;
if (!j || !j.news || !j.news[code]) return;
FD.news[code] = Object.assign({ at: Date.now() }, j.news[code]);
if (sheetKey) renderSheet();   // 열려 있는 상세를 다시 그린다(다른 종목이어도 무해)
}

function fdStart() {
      // 처음 한 번은 지금 시간대에 맞는 시장을 기본으로 연다(사용자가 누르면 그 선택을 지킨다).
if (!LEAD.touched) LEAD.market = leadAutoMarket();
paintSessionFocus();
renderLeaders(true);
if (!_leadFocusTimer) _leadFocusTimer = MC.every("leadFocus", 60000, () => {
if (!LEAD.touched) {
const m = leadAutoMarket();
if (m !== LEAD.market) { LEAD.market = m; renderLeaders(true); }
}
paintSessionFocus();
});
fdPollLeaders(true);
fdPollSupply(true);
mktPollHeat(true);
if (!FD.timer) FD.timer = MC.every("fdPoll", 30000, () => {
if (currentMode !== "portfolio" && currentMode !== "journal") return;
fdPollLeaders();
fdPollSupply();
mktPollHeat();
});
}

    // v69 — 데이터가 있는 탭으로 자동 폴백(사용자가 직접 탭을 누르기 전 !touched 일 때만).
    //   장 초반처럼 코스피 '상승'이 0건이어도 같은 시장 '거래대금' → 코스닥 → 미국 순으로
    //   실제 1건 이상 있는 조합을 골라 빈 화면("지금은 순위를 받아올 수 없습니다")이 뜨지 않게 한다.
function leadHasData(m, k) {
const s = FD.leaders && FD.leaders[m];
return !!(s && Array.isArray(s[k]) && s[k].length);
}
function leadEffective() {
let m = LEAD.market, k = LEAD.kind;
if (FD.leaders && !LEAD.touched && !leadHasData(m, k)) {
const altK = k === "up" ? "value" : "up";
if (leadHasData(m, altK)) { k = altK; }
else {
const order = [m, "kosdaq", "us", "kospi"].filter((x, i, a) => a.indexOf(x) === i);
let hit = null;
for (const mm of order) {
if (leadHasData(mm, "up")) { hit = { market: mm, kind: "up" }; break; }
if (leadHasData(mm, "value")) { hit = { market: mm, kind: "value" }; break; }
}
if (hit) { m = hit.market; k = hit.kind; }
}
}
return { market: m, kind: k };
}
window.leadEffective = leadEffective;   // 검증용(하네스가 자동 폴백 결과를 읽는다)

    // 주도주 줄 — 클릭하면 이 사이트 안의 상세 시트(1분·일·주 캔들)가 열린다.
function leadRowsHtml() {
const box = document.getElementById("leadRows");
if (!box) return "";
if (!FD.leaders) return skeletonRows(5);
const eff = leadEffective();
const set = FD.leaders[eff.market] || {};
const rows = (set[eff.kind] || []).slice(0, 5);
const us = eff.market === "us";
if (!rows.length) {
const why = us && set.error
? "미국 순위를 지금 받아올 수 없습니다. 잠시 후 다시 시도합니다."
: "지금은 순위를 받아올 수 없습니다. 잠시 후 다시 시도합니다.";
return `<div class="sh-empty">${why}</div>`;
}
const mv = leadMvInfo(rows);
const maxAbs = Math.max(1, ...rows.map(r => Math.abs(Number(r.pct) || 0)));
return rows.map((r, i) => {
const pct = Number(r.pct);
const cls = pct > 0 ? "c-up" : pct < 0 ? "c-down" : "c-flat";
const pb = Number.isFinite(pct) ? Math.round((Math.abs(pct) / maxAbs) * 100) : 0;
const right = eff.kind === "value"
? (r.valueText || (r.value ? (us ? "$" + Math.round(r.value / 1e6).toLocaleString() + "M" : Math.round(r.value / 1e8).toLocaleString() + "억원") : "—"))
: (us ? "$" + Number(r.price || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
: Number(r.price || 0).toLocaleString() + "원");
return `<div class="lead-row${pct < 0 ? " is-down" : ""}" style="--pb:${pb}%" role="button" tabindex="0" data-lead="${escHtml(r.code || "")}" onclick="openLeadFromRow(this)" onkeydown="leadRowKey(event,this)">` +
          `<span class="lead-rank">${i + 1}</span>` +
          `<span class="lead-nm"><b>${escHtml(us ? (r.name_kr || shortUsName(r.name || r.code)) : (r.name || ""))}</b><em class="${us ? "us" : ""}">${escHtml(r.code || "")}</em>${mv[i] ? `<em class="lead-mv ${mv[i].cls}">${mv[i].txt}</em>` : ""}</span>` +
          `<span class="lead-px">${right}</span>` +
          `<span class="lead-pct ${cls}">${Number.isFinite(pct) ? (pct > 0 ? "+" : "") + pct.toFixed(2) + "%" : "—"}</span>` +
          `<span class="lead-go" aria-hidden="true">›</span></div>`;
}).join("");
}
function renderLeaders(animate) {
const box = document.getElementById("leadRows");
if (!box) return;
box.innerHTML = leadRowsHtml();
      // 탭을 직접 바꿨을 때와 새 순위를 받았을 때만 배경 바가 한 번 차오른다.
box.classList.remove("is-anim");
if (animate) { void box.offsetWidth; box.classList.add("is-anim"); }
if (FD.leadersAt && FD.leadersAt !== LDS.growAt) {
LDS.growAt = FD.leadersAt;
box.classList.add("is-grow");
clearTimeout(LDS.growT);
LDS.growT = setTimeout(() => box.classList.remove("is-grow"), 900);
}
const eff = leadEffective();
const us = eff.market === "us";
const meta = document.getElementById("leadMeta");
if (meta) {
const t = FD.leadersAt ? qtClock(FD.leadersAt) : "";
const mLabel = us ? "미국" : (eff.market === "kospi" ? "코스피" : "코스닥");
const kLabel = eff.kind === "value" ? (us ? "거래활발" : "거래대금") : "상승률";
meta.textContent = mLabel + " · " + kLabel + " 순" + (t ? " · " + t + " 갱신" : "");
}
      // 미국 탭의 '거래활발'은 말이 다르다 — 버튼 이름도 같이 바꿔 둔다.
const vBtn = document.getElementById("leadValue");
if (vBtn) vBtn.textContent = us ? "거래활발" : "거래대금";
[["leadKospi", "market", "kospi"], ["leadKosdaq", "market", "kosdaq"], ["leadUs", "market", "us"], ["leadUp", "kind", "up"], ["leadValue", "kind", "value"]].forEach(([id, k, v]) => {
const el = document.getElementById(id);
if (!el) return;
const cur = k === "market" ? eff.market : eff.kind;
const on = cur === v;
el.classList.toggle("is-on", on);
el.setAttribute("aria-selected", on ? "true" : "false");
});
paintSessionFocus();
}
function setLead(k, v) {
LEAD.touched = true;   // 직접 고른 시장·종류는 시간이 지나도 그대로 둔다(v69 — 종류 탭도 포함)
LEAD[k] = v;
renderLeaders(true);
}
   // "lead:" 시트가 보는 종목
function leadRowOf(code) {
const L = FD.leaders;
if (!L) return null;
const want = String(code || "").toUpperCase();
for (const m of ["kospi", "kosdaq", "us"]) {
const set = L[m] || {};
for (const k of ["up", "value"]) {
const r = (set[k] || []).find(x => String(x.code || "").toUpperCase() === want);
if (r) return r;
}
}
return null;
}
    // 지금 열린 시트의 종목코드 — 보유 시트는 이름으로, 주도주 시트는 저장된 코드로.
function sheetCodeOf() {
if (!sheetKey) return "";
if (sheetKey.indexOf("lead:") === 0) return LEADV.code;
return qtCodeOf(sheetKey.slice(sheetKey.indexOf(":") + 1));
}
async function leadQuoteFetch(code) {
if (!code) return;
if (qtIsUS(code)) {
if (!qtUsOf(code)) {
const j = await fdGet("?us=" + encodeURIComponent(code));
if (j && j.us) Object.assign(QT.us, j.us);
}
} else if (!QT.quotes[code]) {
const j = await fdGet("?codes=" + encodeURIComponent(code));
if (j && j.quotes) Object.assign(QT.quotes, j.quotes);
}
}
function openLeadFromRow(el) {
const code = el && el.dataset ? el.dataset.lead : "";
if (!code) return;
const r = leadRowOf(code);
openLeadSheet(code, r ? (r.name_kr || r.name) : code, leadEffective().market);
}
function leadRowKey(e, el) {
if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLeadFromRow(el); }
}
function openLeadSheet(code, name, market, from) {
LEADV.code = String(code || "").toUpperCase();
LEADV.name = name || LEADV.code;
LEADV.market = market || (qtIsUS(code) ? "us" : "kospi");
LEADV.from = from === "watch" ? "watch" : from === "trade" ? "trade" : from === "search" ? "search" : "lead";
sheetKey = "lead:" + LEADV.code;
CS.lastBody = null;
CS.tf = "min";
CS.us = qtIsUS(LEADV.code);
CS.hover = null;
CS.shPx = null;
sheetReturnFocus = document.activeElement;
renderSheet();
const sheet = document.getElementById("stockSheet");
const veil = document.getElementById("sheetVeil");
if (sheet) { sheet.classList.add("on"); sheet.setAttribute("aria-hidden", "false"); }
if (veil) veil.classList.add("on");
document.body.style.overflow = "hidden";
leadQuoteFetch(LEADV.code).then(() => { if (sheetKey === "lead:" + LEADV.code) renderSheet(); }).catch(function (er) { MC.warn("promise catch", er); });
csLoad(LEADV.code, true).catch(function (er) { MC.warn("promise catch", er); });
const btn = document.getElementById("shClose");
if (btn) btn.focus({ preventScroll: true });
}

    // 종목 상세 — 수급·뉴스·공시 블록
    // v12 — 외인·기관·개인 3거래일 흐름을 날짜별 바(bars)로. 값은 짧은 단위(만/억)로 적고
    //   전체 숫자는 호버 title 에 남긴다 — 숫자와 막대가 같은 방향을 가리키게.
function shFlowCell(lab, v, mx) {
const n = Number(v) || 0;
const w = mx > 0 ? Math.min(50, (Math.abs(n) / mx) * 50) : 0;
const left = n >= 0 ? 50 : 50 - w;
return `<div class="sh-fcell"><span class="k">${lab}</span>` +
        `<span class="v ${fdCls(n)}">${fdShortQty(n)}</span>` +
        `<span class="sh-fbar" title="${lab} ${n > 0 ? "+" : ""}${n.toLocaleString()}주">` +
        `<i class="${n < 0 ? "neg" : ""}" style="left:${left.toFixed(1)}%;width:${w.toFixed(1)}%"></i></span></div>`;
}
function shSupHtml(code, isUS) {
if (isUS) return `<div class="sh-flow"><div class="sh-block-head">외인 · 기관 · 개인 수급<span class="k">국내 종목만</span></div>` +
        `<div class="sh-empty">미국 종목의 투자자별 수급은 제공하지 않습니다.</div></div>`;
const rows = fdSupOf(code);
if (!rows) {
if (code) fdLoadSupply(code);
return `<div class="sh-flow"><div class="sh-block-head">외인 · 기관 · 개인 수급<span class="k">네이버 금융</span></div>` +
          `<div class="sh-empty">${code ? "최근 3거래일 수급을 받아오는 중입니다." : "종목코드를 찾지 못해 수급을 붙이지 못했습니다."}</div></div>`;
}
const three = rows.slice(0, 3).reverse();   // 오래된 날 → 최근
const r = rows[0];
const mx = Math.max(1, ...three.map(x => Math.max(
Math.abs(Number(x.foreign) || 0), Math.abs(Number(x.organ) || 0), Math.abs(Number(x.individual) || 0))));
const days = three.map(x => `<div class="sh-flow-day"><span class="d">${escHtml(fdDayLabel(x.date))}</span>` +
shFlowCell("외인", x.foreign, mx) + shFlowCell("기관", x.organ, mx) + shFlowCell("개인", x.individual, mx) + `</div>`).join("");
const sum = k => three.reduce((s, x) => s + (Number(x[k]) || 0), 0);
const sumCell = (lab, k) => `<span>${lab} <b class="${fdCls(sum(k))}">${fdShortQty(sum(k))}</b></span>`;
return `<div class="sh-flow">
        <div class="sh-block-head">외인 · 기관 · 개인 수급<span class="k">${escHtml(fdDayLabel(r.date, true))} 기준 · 단위 주</span></div>
        <div class="sh-flow-days">${days}</div>
        <div class="sh-flow-sum">${sumCell("3일 누적 외인", "foreign")}${sumCell("기관", "organ")}${sumCell("개인", "individual")}` +
        `<span style="color:var(--ink-4)">외국인 보유 ${escHtml(r.hold || "—")}</span></div>
      </div>`;
}

    // v12 — 내 포지션 게이지: 평단 ↔ 현재가 ↔ 젠포트 목표(익절) · 손절.
    //   포트가 손절가를 안 주면 내 손절 설정값(스포트라이트의 %)을 평단에 적용하고 그렇게 라벨에 적는다.
function shPosHtml(name, avg, cur, usd, codeIn) {
const code = codeIn || qtCodeOf(name);
const tgt = QT.targets[qtNorm(name)] || 0;
const gpStop = QT.stops[qtNorm(name)] || 0;
const stopPct = spotClamp(Number(SPOT.stop) || -7, -50, -0.5);
const myStop = (!gpStop && avg > 0) ? avg * (1 + stopPct / 100) : 0;
const stop = gpStop || myStop;
const curPos = Number(cur) || 0;
if (!(avg > 0) && !(tgt > 0)) return "";   // 평단도 목표도 없으면 그릴 것이 없다
const vals = [avg, curPos, tgt, stop].filter(v => v > 0);
if (vals.length < 2) return "";
const lo0 = Math.min(...vals), hi0 = Math.max(...vals);
const pad = (hi0 - lo0) * 0.06 || (hi0 * 0.01) || 1;
const lo = lo0 - pad, hi = hi0 + pad;
const at = v => csClamp(((v - lo) / (hi - lo)) * 100, 0, 100);
const f = v => usd ? "$" + Number(v).toFixed(2) : Math.round(v).toLocaleString() + "원";
const rel = v => (avg > 0 && v > 0) ? ((v / avg - 1) * 100) : null;
const relTxt = v => { const p = rel(v); return p == null ? "" : ` <b class="${p > 0 ? "c-up" : p < 0 ? "c-down" : ""}">${p > 0 ? "+" : ""}${p.toFixed(1)}%</b>`; };
const pins = [];
const key = [];
if (stop > 0) { pins.push(`<i class="sh-pos-pin is-stop" style="left:${at(stop).toFixed(2)}%" title="손절 ${f(stop)}"></i>`); }
if (tgt > 0) { pins.push(`<i class="sh-pos-pin is-tgt" style="left:${at(tgt).toFixed(2)}%" title="목표 ${f(tgt)}"></i>`); }
if (avg > 0) { pins.push(`<i class="sh-pos-pin is-avg" style="left:${at(avg).toFixed(2)}%" title="평단 ${f(avg)}"></i>`); }
if (curPos > 0) { pins.push(`<i class="sh-pos-pin is-cur" style="left:${at(curPos).toFixed(2)}%" title="현재 ${f(curPos)}"></i>`); }
if (stop > 0) key.push(`<span class="it"><i class="stop"></i>손절 <b>${f(stop)}</b>${gpStop ? "" : ` <span style="color:var(--ink-4)">· 내 설정 ${stopPct}%</span>`}</span>`);
if (avg > 0) key.push(`<span class="it"><i class="avg"></i>평단 <b>${f(avg)}</b></span>`);
if (curPos > 0) key.push(`<span class="it"><i class="cur"></i>현재 <b>${f(curPos)}</b>${relTxt(curPos)}</span>`);
if (tgt > 0) key.push(`<span class="it"><i class="tgt"></i>목표 <b>${f(tgt)}</b>${relTxt(tgt)} <span style="color:var(--ink-4)">젠포트</span></span>`);
const fillL = avg > 0 ? Math.min(at(avg), curPos > 0 ? at(curPos) : 100) : 0;
const fillW = avg > 0 && curPos > 0 ? Math.abs(at(curPos) - at(avg)) : 0;
const fillCls = curPos >= avg ? "" : " is-down";
const note = avg > 0
? (tgt > 0 && curPos > 0 ? `목표까지 ${(((tgt / curPos) - 1) * 100) > 0 ? "+" : ""}${(((tgt / curPos) - 1) * 100).toFixed(1)}% · 손절까지 ${(((stop / curPos) - 1) * 100).toFixed(1)}%` : "")
: (tgt > 0 && curPos > 0 ? `젠포트 목표가 ${f(tgt)} · 지금부터 <b>${(((tgt / curPos) - 1) * 100) > 0 ? "+" : ""}${(((tgt / curPos) - 1) * 100).toFixed(1)}%</b> 더 가면 도달합니다.` : "");
return `<div class="sh-pos">
        <div class="sh-pos-head">${avg > 0 ? "내 포지션 · 젠포트 목표" : "젠포트 목표까지"}<span class="k">${avg > 0 ? "평단 · 현재 · 목표 · 손절" : "현재 · 목표"}</span></div>
        <div class="sh-pos-track">${fillW > 0 ? `<i class="sh-pos-fill${fillCls}" style="left:${fillL.toFixed(2)}%;width:${fillW.toFixed(2)}%"></i>` : ""}${pins.join("")}</div>
        <div class="sh-pos-key">${key.join("")}</div>
        ${note ? `<div class="sh-pos-note">${note}</div>` : ""}
      </div>`;
}
function shNewsHtml(code) {
const n = code ? FD.news[code] : null;
const isUS = qtIsUS(code);
const src = isUS ? "야후 파이낸스" : "네이버 금융";
if (!n) return `<div class="sh-news"><div class="sh-block-head">최신 뉴스 · 공시<span class="k">${src}</span></div><div class="sh-empty">뉴스를 받아오는 중입니다.</div></div>`;
const stamp = s => {
const m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
return m ? `${m[2]}/${m[3]}` + (m[4] ? ` ${m[4]}:${m[5]}` : "") : "";
};
const row = (x, kind, extra) => `<a class="sh-news-row" href="${safeHref(x.link)}" target="_blank" rel="noopener noreferrer">` +
        `<span class="t">${escHtml(x.title || "")}${extra ? `<em>${escHtml(extra)}</em>` : ""}</span>` +
        `<span class="m"><span class="badge">${kind}</span>${kind === "공시" ? "" : escHtml(x.office || "")}${stamp(x.at) ? " · " + stamp(x.at) : ""}</span></a>`;
const krRows = (isUS ? (n.kr || []) : []).slice(0, 3).map(x => row(x, "한국어"));
const news = (n.news || []).slice(0, isUS ? 4 : 4).map(x => row(x, isUS ? "해외" : "뉴스"));
const disc = (n.disc || []).slice(0, 2).map(x => row(x, "공시"));
const all = krRows.concat(news, disc);
return `<div class="sh-news">
        <div class="sh-block-head">최신 뉴스 · 공시<span class="k">${all.length}건 · 새 창으로 열림</span></div>
        <div class="sh-news-list">${all.length ? all.join("") : `<div class="sh-empty">최근 뉴스가 없습니다.</div>`}</div>
      </div>`;
}

    // ── 해외(미국) 종목 상세 시트 — 달러 현재가 + 원화 환산 + 뉴욕(ET) 캔들차트 ─────
function usSheetHtml(s, q, acct, name, code) {
const fx = Number(s.fx) || qtFxRate() || 0;
const usd = q && Number(q.price) > 0 ? Number(q.price) : (Number(s.cur_usd) || (fx ? Number(s.cur) / fx : 0));
const krw = Number(s.cur) || 0;
const qty = Number(s.qty) || 0;
const avgUsd = Number(s.avg_native) || (fx ? Number(s.avg) / fx : 0);
const avgKrw = Number(s.avg) || 0;
const pct = q && Number.isFinite(Number(q.pct)) ? Number(q.pct) : NaN;
const diff = q && Number.isFinite(Number(q.diff)) ? Number(q.diff) : null;
const cls = s.pl > 0 ? "c-up" : s.pl < 0 ? "c-down" : "c-flat";
const sess = q && q.status ? ({ PRE: "프리마켓", REGULAR: "정규장", POST: "애프터마켓", CLOSED: "장 마감" }[q.status] || usSessionNow().label) : usSessionNow().label;
const usdCell = v => (v == null || !Number.isFinite(Number(v)) || Number(v) <= 0) ? '<span class="dash">—</span>' : "$" + d2(v);
const totalEvlt = Number(((payload.latest || {})[acct === "isa" ? "kiwoom_isa" : acct] || {}).tot_evlt_krw || 0);
const weight = totalEvlt ? ((Number(s.evlt || 0) / totalEvlt) * 100).toFixed(1) : "0.0";
const cell = (k, v, c) => `<div class="sh-cell"><div class="k">${escHtml(k)}</div><div class="v ${c || ""}">${v}</div></div>`;
      // 차트는 달러 축이다 — 평단선도 달러로 바꿔 넘겼다(원화 평단을 그대로 그리면 선이 화면 밖으로 나간다).
const sView = Object.assign({}, s, { avg: avgUsd, cur: usd });
const regPx = q && Number(q.regular) > 0 ? Number(q.regular) : 0;
const acctLive = (payload.latest || {})[acct === "isa" ? "kiwoom_isa" : acct] || {};
const ordAlow = Number(acctLive.ord_alow_krw || 0);
const cashAvail = ordAlow > 0 ? ordAlow : Number(acctLive.cash_krw || 0);
const perShare = fx > 0 ? Math.round(usd * fx) : 0;
const canBuy = perShare > 0 ? Math.floor(cashAvail / perShare) : 0;
return `
        <div class="sh-price">
          <span class="v"><b class="sh-px" data-px="${d2(usd)}">${d2(usd)}</b><span class="won u-font-size-0-5em-font-weight-500" >$</span></span>
          ${Number.isFinite(pct) ? `<span class="d ${pct > 0 ? "c-up" : pct < 0 ? "c-down" : "c-flat"}">${(pct > 0 ? "+" : "") + pct.toFixed(2)}%${diff != null ? `<span style="font-weight:500;color:var(--ink-3);margin-left:4px;">${diff > 0 ? "+$" : "-$"}${d2(Math.abs(diff))}</span>` : ""}</span>` : ""}
        </div>
        <div class="sh-usnote">원화 환산 <b>${krw.toLocaleString()}원</b> · 1$ = ${fx ? Math.round(fx).toLocaleString() + "원" : "확인 중"} · ${escHtml(sess)}${regPx && q && q.status !== "REGULAR" && q.status !== "CLOSED" ? ` · 정규장 종가 $${d2(regPx)}` : ""}</div>
        ${shPosHtml(name, avgUsd, usd, true, code)}
        ${shDivHtml(name, s.qty, krw, false)}
        ${shInfoHtml(code, usd)}
        ${csHtml(sView, QT.charts[code], q, acct, name, true)}
        ${uaBoxHtml(code, usd, true)}
        <div class="sh-budget">
          <div class="k">지금 이 계좌로 살 수 있는 수량</div>
          <div class="v">${cashAvail.toLocaleString()}원 → <b>${canBuy.toLocaleString()}주</b></div>
          <div class="s">예수금 · 1주 ${perShare ? perShare.toLocaleString() + "원" : "—"}($${d2(usd)}) 기준 · 시세·환율이 바뀌면 5초마다 다시 계산됩니다</div>
        </div>
        <div class="sh-grid">
          ${cell("현재가", "$" + d2(usd))}
          ${cell("원화 환산", krw.toLocaleString() + "원")}
          ${cell("전일 대비", Number.isFinite(pct) ? (pct > 0 ? "+" : "") + pct.toFixed(2) + "%" : '<span class="dash">—</span>', pct > 0 ? "c-up" : pct < 0 ? "c-down" : "")}
          ${cell("시가", usdCell(q && q.open))}
          ${cell("고가", usdCell(q && q.high))}
          ${cell("저가", usdCell(q && q.low))}
          ${cell("거래량", q && Number(q.volume) > 0 ? moVol(q.volume) : '<span class="dash">—</span>')}
          ${cell("내 평단", "$" + d2(avgUsd) + " · " + avgKrw.toLocaleString() + "원")}
          ${cell("보유수량", qty.toLocaleString() + "주")}
          ${cell("평가금액", Number(s.evlt || 0).toLocaleString() + "원")}
          ${cell("평가손익", fmtKrw(s.pl) + " (" + fmtPct(s.rt) + ")", cls)}
          ${cell("계좌 비중", weight + "%")}
        </div>
        ${shNewsHtml(code)}
        <div class="sh-note">미국 시세는 네이버 해외증시를 중계하는 kr-stock-quote Worker에서 5초마다, 1분봉은 Yahoo Finance에서 받아 뉴욕 시간(ET)으로 그립니다. 원화 환산은 실시간 원/달러를 곱해 5초마다 다시 계산됩니다. 뉴스는 야후 파이낸스 최신 기사와 네이버 해외증시 한국어 기사를 함께 보여 줍니다.${q && q.tradedAt ? " 마지막 체결 " + escHtml(String(q.tradedAt).slice(11, 16)) + " ET." : ""}${Number.isFinite(pct) ? "" : " 지금은 시세 서버 응답을 기다리는 중입니다."}</div>
      `;
}

function shInfoOf(code) { const r = code ? SHINFO[code] : null; return r && r.d ? r.d : null; }
function shInfoLoad(code) {
if (!code) return;
const cur = SHINFO[code];
if (cur && (cur.loading || (cur.at && Date.now() - cur.at < 120000))) return;
SHINFO[code] = { at: cur ? cur.at : 0, d: cur ? cur.d : null, loading: true };
csGet("?info=" + encodeURIComponent(code)).then(j => {
const d = j && j.infos ? j.infos[code] : null;
SHINFO[code] = { at: Date.now(), d: d && !d.error ? d : (cur ? cur.d : null), loading: false };
if (sheetKey && sheetCodeOf() === code) renderSheet();
}).catch(() => { SHINFO[code] = { at: Date.now(), d: cur ? cur.d : null, loading: false }; });
}
function shInfoHtml(code, curPx) {
if (!code) return "";   // 종목코드를 모르면 52주 지표를 받아올 수 없다 — 빈 카드보다 아무것도 안 그린다
const d = shInfoOf(code);
const usd = !!CS.us;
const f = v => usd ? "$" + Number(v).toFixed(2) : Math.round(Number(v)).toLocaleString() + "원";
if (!d || !(Number(d.high52) > 0) || !(Number(d.low52) > 0) || Number(d.high52) <= Number(d.low52)) {
if (code) shInfoLoad(code);
return `<div class="sh-52"><div class="sh-52-top"><span class="k">52주 최고 · 최저 위치</span>` +
          `<span class="sh-52-ext">${d ? "52주 범위를 받지 못했습니다" : "불러오는 중…"}</span></div>` +
          `<div class="sh-52-bar"><i class="sh-52-fill u-width-0" ></i></div></div>`;
}
const lo = Number(d.low52), hi = Number(d.high52), px = Number(curPx) || 0;
const raw = ((px - lo) / (hi - lo)) * 100;
const pos = Math.max(0, Math.min(100, raw));
const fromHi = px > 0 ? (px / hi - 1) * 100 : null;
const fromLo = px > 0 ? (px / lo - 1) * 100 : null;
const near = pos >= 85 ? "고점권" : pos <= 15 ? "바닥권" : pos >= 50 ? "고점 쪽" : "저점 쪽";
const ext = (fromHi == null ? "" :
        `<b class="${fromHi > 0 ? "c-up" : fromHi < 0 ? "c-down" : ""}">고점 ${fromHi > 0 ? "+" : ""}${fromHi.toFixed(1)}%</b>` +
        `<span style="color:var(--ink-4);"> · </span>` +
        `<b class="${fromLo > 0 ? "c-up" : fromLo < 0 ? "c-down" : ""}">저점 ${fromLo > 0 ? "+" : ""}${fromLo.toFixed(1)}%</b>`);
const facts = [];
const good = v => v != null && !/^(n\/?a|-|—)$/i.test(String(v).trim());   // 'N/A' 는 지표로 쓰지 않는다
if (good(d.marketValueText)) facts.push(["시가총액", escHtml(String(d.marketValueText))]);
if (good(d.per) && /\d/.test(String(d.per))) facts.push(["PER", escHtml(String(d.per).replace(/배$/, "")) + "배" + (d.perDesc ? `<span class="s">${escHtml(d.perDesc)}</span>` : "")]);
if (good(d.pbr) && /\d/.test(String(d.pbr))) facts.push(["PBR", escHtml(String(d.pbr))]);
if (good(d.dividendYield) && /\d/.test(String(d.dividendYield))) facts.push(["배당수익률", escHtml(String(d.dividendYield))]);
const factsHtml = facts.length
? `<div class="sh-facts">` + facts.map(x => `<div><span class="k">${x[0]}</span><span class="v">${x[1]}</span></div>`).join("") + `</div>`
: "";
return `<div class="sh-52">
        <div class="sh-52-top">
          <span class="k">52주 최고 · 최저 위치</span>
          <span class="sh-52-pos">${pos.toFixed(0)}%</span>
          <span class="sh-52-ext">${ext}</span>
        </div>
        <div class="sh-52-bar" title="52주 최저 ${escHtml(f(lo))} · 최고 ${escHtml(f(hi))} · 지금 ${escHtml(f(px))} (${near})">
          <i class="sh-52-fill" style="width:${pos.toFixed(1)}%"></i>
          <i class="sh-52-dot" style="left:${pos.toFixed(1)}%"></i>
        </div>
        <div class="sh-52-ends"><span><em>최저</em>${escHtml(f(lo))}</span><span><em>최고</em>${escHtml(f(hi))}</span></div>
        ${factsHtml}
      </div>`;
}

function renderLeadSheet() {
if (!LEADV.code) return;
const body = document.getElementById("shBody");
if (!body) return;
const code = LEADV.code;
const us = qtIsUS(code);
const q = us ? qtUsOf(code) : QT.quotes[code];
const row = leadRowOf(code);
const px = (function () {
        // 미국 주도주는 순위표와 같은 기준(정규장 종가·당일 등락률, 야후)을 헤드라인으로 쓴다.
        //  지금 프리/애프터 체결이 있으면 그 값은 아래 윈화 환산 줄에 따로 적는다 — 두 세션 숫자를 한 칸에 섞지 않는다.
if (us && row && Number(row.price) > 0) return Number(row.price);
if (q && Number(q.price) > 0) return Number(q.price);
return row && Number(row.price) > 0 ? Number(row.price) : 0;
})();
const useRow = us && row && Number(row.price) > 0;
const pct = useRow && Number.isFinite(Number(row.pct)) ? Number(row.pct)
: (q && Number.isFinite(Number(q.pct)) ? Number(q.pct) : (row && Number.isFinite(Number(row.pct)) ? Number(row.pct) : NaN));
const diff = useRow && Number.isFinite(Number(row.diff)) ? Number(row.diff)
: (q && Number.isFinite(Number(q.diff)) ? Number(q.diff) : (row && Number.isFinite(Number(row.diff)) ? Number(row.diff) : null));
const liveQ = us && q && Number(q.price) > 0 && (q.status === "PRE" || q.status === "POST") && Math.abs(Number(q.price) - px) >= 0.005;
const fx = qtFxRate();
const cls = pct > 0 ? "c-up" : pct < 0 ? "c-down" : "c-flat";
const sess = us ? (q && q.status ? ({ PRE: "프리마켓", REGULAR: "정규장", POST: "애프터마켓", CLOSED: "장 마감" }[q.status] || usSessionNow().label) : usSessionNow().label) : "";
const nm = us ? (q && q.name ? q.name : (row && row.name_kr) || LEADV.name) : LEADV.name;
CS.us = us;
setText("shName", nm);
const tickEl = document.getElementById("shTick");
if (tickEl) tickEl.textContent = us ? code : "";
const codeEl = document.getElementById("shCode");
if (codeEl) codeEl.textContent = code + (us
? " · 미국 · " + ((q && q.exchange) || (row && row.exchange) || "NASDAQ") + (sess ? " · " + sess : "")
: " · " + (LEADV.market === "kosdaq" ? "코스닥" : "코스피") + " · " + (q && q.marketStatus ? qtStatusTxt(q.marketStatus) : "시세 확인 중"));
const priceHtml = us
? `<span class="won u-font-size-0-5em-font-weight-600" >$</span><b class="sh-px" data-px="${d2(px)}">${d2(px)}</b>`
: `<b class="sh-px" data-px="${Math.round(px)}">${Math.round(px).toLocaleString()}</b><span class="won u-font-size-0-5em-font-weight-500" >원</span>`;
const diffTxt = us
? (diff != null ? `<span style="font-weight:500;color:var(--ink-3);margin-left:4px;">${diff > 0 ? "+$" : diff < 0 ? "-$" : "$"}${d2(Math.abs(diff))}</span>` : "")
: (diff != null ? `<span style="font-weight:500;color:var(--ink-3);margin-left:4px;">${diff > 0 ? "+" : diff < 0 ? "-" : ""}${Math.round(Math.abs(diff)).toLocaleString()}원</span>` : "");
const sView = { name: nm, code: code, avg: 0, cur: px, qty: 0, evlt: 0, pl: 0, rt: 0, market: us ? "US" : "KR" };
const cell = (k, v, c) => `<div class="sh-cell"><div class="k">${escHtml(k)}</div><div class="v ${c || ""}">${v}</div></div>`;
const vol = q && Number(q.volume) > 0 ? moVol(q.volume) : (row && Number(row.volume) > 0 ? moVol(row.volume) : '<span class="dash">—</span>');
const traded = row && row.valueText ? row.valueText : "—";
const mcap = row && Number(row.marketCap) > 0 ? (us ? "$" + (row.marketCap / 1e9).toFixed(1) + "B" : Math.round(row.marketCap / 1e8).toLocaleString() + "억원") : null;
const pxCell = v => (us ? (v ? "$" + d2(v) : '<span class="dash">—</span>') : (v ? Math.round(v).toLocaleString() + "원" : '<span class="dash">—</span>'));
const extNaver = `https://finance.naver.com/item/main.naver?code=${encodeURIComponent(code)}`;
const extYahoo = `https://finance.yahoo.com/quote/${encodeURIComponent(code)}`;
const leadHtml = `
        <div class="sh-price">
          <span class="v">${priceHtml}</span>
          ${Number.isFinite(pct) ? `<span class="d ${cls}">${(pct > 0 ? "+" : "") + pct.toFixed(2)}%${diffTxt}</span>` : ""}
        </div>
        ${us && fx > 0
          ? `<div class="sh-usnote">원화 환산 <b>${Math.round(px * fx).toLocaleString()}원</b> · 1$ = ${Math.round(fx).toLocaleString()}원 · ${liveQ
            ? `지금 ${q.status === "PRE" ? "프리마켓" : "애프터마켓"} $${d2(q.price)} (${(Number(q.pct) > 0 ? "+" : "") + Number(q.pct).toFixed(2)}%) · `
            : ""}${q && q.regular ? `정규장 종가 $${d2(q.regular)}` : escHtml(sess)}</div>`
          : `<div class="sh-usnote">${LEADV.from === "watch"
            ? `관심종목 · <b>${escHtml(code)}</b> · 보유 종목이 아니라 평단·수량은 없습니다.`
            : LEADV.from === "trade"
              ? `매매일지 체결 · <b>${escHtml(LEADV.name)}</b> · 지금 보유 중이 아니어도 차트·52주 위치는 그대로 볼 수 있습니다.`
              : LEADV.from === "search"
                ? `검색으로 연 종목 · 보유하지 않은 종목이라 평단·수량은 없고, 차트·수급·목표가는 그대로 보입니다.`
              : `오늘의 <b>${LEADV.market === "kosdaq" ? "코스닥" : "코스피"}</b> 주도주 · 보유 종목이 아니라 평단·수량은 없습니다.`}</div>`}
        ${shPosHtml(nm, 0, px, us, code)}
        ${shInfoHtml(code, px)}
        ${csHtml(sView, us ? null : QT.charts[code], q, "lead", nm, us, code)}
        ${us ? "" : shSupHtml(code)}
        ${obBoxHtml(code, q)}
        ${uaBoxHtml(code, px, us)}
        <div class="sh-grid">
          ${cell("전일 대비", Number.isFinite(pct) ? (pct > 0 ? "+" : "") + pct.toFixed(2) + "%" : '<span class="dash">—</span>', Number.isFinite(pct) ? cls : "")}
          ${cell("시가", pxCell(q && q.open))}
          ${cell("고가", pxCell(q && q.high))}
          ${cell("저가", pxCell(q && q.low))}
          ${cell("거래량", vol)}
          ${cell(us ? "거래대금(추정)" : "거래대금", escHtml(traded))}
          ${mcap ? cell("시가총액", mcap) : ""}
          ${cell("종목코드", escHtml(code))}
        </div>
        ${shNewsHtml(code)}
        <div class="sh-ext">
          ${us
            ? `<a href="${extYahoo}" target="_blank" rel="noopener noreferrer">야후 파이낸스에서 보기 ↗</a>`
            : `<a href="${extNaver}" target="_blank" rel="noopener noreferrer">네이버 금융에서 보기 ↗</a><a href="${extYahoo}" target="_blank" rel="noopener noreferrer">야후 파이낸스 ↗</a>`}
        </div>
        <div class="sh-note">${us
          ? "미국 시세는 네이버 해외증시를 중계하는 kr-stock-quote Worker에서, 1분봉은 Yahoo Finance(뉴욕 ET)에서 받습니다. 일봉·주봉은 네이버 해외 일별 시세입니다."
          : "시세는 네이버 금융을 중계하는 kr-stock-quote Worker에서 5초마다, 장중 1분봉은 30초마다 갱신됩니다."}${q && q.tradedAt ? " 마지막 체결 " + escHtml(String(q.tradedAt).slice(11, 16)) + (us ? " ET." : ".") : ""}</div>
      `;
if (shSetBody(body, leadHtml)) csBind(sView, code);
if (!us) obLoad(code, q);   // v10 — 국내 주도주도 호가를 보여 준다
if (code) fdLoadNews(code);
wlPaintStar();
}

    // 시트 본문은 내용이 그대로면 다시 그리지 않는다 — 5초 시세 폴링마다 DOM 을 갈면
    //   스크롤·크로스헤어·뉴스 링크 포커스가 튄다.
function shSetBody(body, html) {
if (!body) return false;
if (CS.lastBody === html) return false;
CS.lastBody = html;
body.innerHTML = html;
return true;
}
    // v64 — 보유 카드에서 뺀 배당 상세(배당률·연 예상 배당·다음 지급일)를 상세 시트에 한 줄로 보여 준다.
function shDivHtml(name, qty, curKrw, skip) {
if (skip) return "";
try {
const dv = (typeof dividendOf === "function") ? dividendOf(name) : null;
if (!dv) return "";
if (dv.pays === true) {
const dps = Number(dv.dps_ttm || 0);
const amt = Math.round(dps * (Number(qty) || 0));
const y = Number(curKrw) ? (dps / Number(curKrw) * 100) : Number(dv.yield_pct || 0);
const when = dv.next ? dvDateLabel(dv.next) + " 지급" : String(dv.freq_label || "일정 확인 중");
return `<div class="sh-divline">배당 <b>${y.toFixed(2)}%</b><span>연 ${amt.toLocaleString()}원</span><span>${escHtml(when)}</span></div>`;
}
if (dv.pays === false) return `<div class="sh-divline is-none">무배당</div>`;
return `<div class="sh-divline is-none">${escHtml(dv.note || "배당 확인 중")}</div>`;
} catch (e) { MC.warn("portfolio-deep.js shDivHtml", e); return ""; }
}
function renderSheet() {
if (!sheetKey) return;
const i0 = sheetKey.indexOf(":");
if (i0 === 0 || sheetKey.indexOf("lead:") === 0) { renderLeadSheet(); return; }
if (!payload) return;      const i = sheetKey.indexOf(":");
const acct = sheetKey.slice(0, i), name = sheetKey.slice(i + 1);
      // data.json 의 계좌 키는 kiwoom_isa — 화면의 data-k 는 isa 를 쓴다(예전부터 둘이 달랐다).
const acctKey = acct === "isa" ? "kiwoom_isa" : acct;
const a = (payload.latest || {})[acctKey] || {};
const s = (a.stocks || []).find(x => x.name === name);
const body = document.getElementById("shBody");
if (!s || !body) return;
const isUS = String(s.market || "").toUpperCase() === "US";
const code = qtCodeOf(name);
const q = isUS ? qtUsOf(code) : (code ? QT.quotes[code] : null);
const ch = code ? QT.charts[code] : null;
CS.us = isUS;
const tgt = QT.targets[qtNorm(name)] || 0;
const totalEvlt = Number(a.tot_evlt_krw || 0);
const weight = totalEvlt ? ((Number(s.evlt || 0) / totalEvlt) * 100).toFixed(1) : "0.0";
const pct = q && Number.isFinite(Number(q.pct)) ? Number(q.pct) : NaN;
const nameEl = document.getElementById("shName");
const codeEl = document.getElementById("shCode");
const tickEl = document.getElementById("shTick");
if (nameEl) nameEl.textContent = isUS && q && q.name ? q.name : name;
if (tickEl) tickEl.textContent = isUS ? (code || name) : "";
if (isUS) {
if (codeEl) codeEl.textContent = (code ? code + " · " : "") + "미국 · " + (q && q.exchange ? q.exchange : "NASDAQ") + " · " + usSessionNow().label;
if (shSetBody(body, usSheetHtml(s, q, acct, name, code))) csBind(s, code);
if (code) fdLoadNews(code);
wlPaintStar();
return;
}
if (codeEl) codeEl.textContent = (code ? code + " · " : "") + acctNameOf(acct) + (q && q.marketStatus ? " · " + qtStatusTxt(q.marketStatus) : "");
const priceCell = v => (v == null || !Number.isFinite(Number(v)) || Number(v) <= 0)
? '<span class="dash">—</span>' : Number(v).toLocaleString() + "원";
const diffTxt = Number.isFinite(pct) ? (pct > 0 ? "+" : "") + pct.toFixed(2) + "%" : "";
const diffAmt = q && Number.isFinite(Number(q.diff)) ? Number(q.diff) : null;
const diffAmtTxt = diffAmt == null ? "" : ((diffAmt > 0 ? "+" : "") + diffAmt.toLocaleString() + "원");
const cls = s.pl > 0 ? "c-up" : s.pl < 0 ? "c-down" : "c-flat";
      // 지금 이 계좌의 현금으로 이 종목을 몇 주 살 수 있는지 — 시세가 바뀌면 매 5초 다시 계산된다.
const acctLive = (payload.latest || {})[acct === "isa" ? "kiwoom_isa" : acct] || {};
const ordAlow = Number(acctLive.ord_alow_krw || 0);
const d2Cash = Number(acctLive.d2_deposit_krw || 0);
const cashAvail = ordAlow > 0 ? ordAlow : (d2Cash > 0 ? d2Cash : Number(acctLive.cash_krw || 0));
const cashBasis = ordAlow > 0 ? "주문가능 현금" : (d2Cash > 0 ? "D+2 추정예수금" : "예수금");
const curPx = Number(s.cur) || 0;
const canBuy = curPx > 0 ? Math.floor(cashAvail / curPx) : 0;
const cell = (k, v, c) => `<div class="sh-cell"><div class="k">${escHtml(k)}</div><div class="v ${c || ""}">${v}</div></div>`;
const bodyHtml = `
        <div class="sh-price">
          <span class="v"><b class="sh-px" data-px="${Number(s.cur) || 0}">${Number(s.cur || 0).toLocaleString()}</b><span class="won u-font-size-0-5em-font-weight-500" >원</span></span>
          ${diffTxt ? `<span class="d ${pct > 0 ? "c-up" : pct < 0 ? "c-down" : "c-flat"}">${diffTxt}${diffAmtTxt ? `<span style="font-weight:500;color:var(--ink-3);margin-left:4px;">${diffAmtTxt}</span>` : ""}</span>` : ""}
        </div>
        ${shPosHtml(name, Number(s.avg) || 0, Number(curPx) || 0, false, code)}
        ${shDivHtml(name, s.qty, curPx, acct === "kiwoom")}
        ${shInfoHtml(code, curPx)}
        ${csHtml(s, ch, q, acct, name)}
        ${shSupHtml(code)}
        ${obBoxHtml(code, q)}
        ${uaBoxHtml(code, curPx, false)}
        <div class="sh-budget">
          <div class="k">지금 이 계좌로 살 수 있는 수량</div>
          <div class="v">${cashAvail.toLocaleString()}원 → <b>${canBuy.toLocaleString()}주</b></div>
          <div class="s">${cashBasis} · 현재가 ${curPx.toLocaleString()}원 기준 · 시세가 바뀌면 5초마다 다시 계산됩니다</div>
        </div>
        <div class="sh-grid">
          ${cell("현재가", Number(s.cur || 0).toLocaleString() + "원")}
          ${cell("전일 대비", diffTxt || '<span class="dash">—</span>', pct > 0 ? "c-up" : pct < 0 ? "c-down" : "")}
          ${cell("시가", priceCell(q && q.open))}
          ${cell("고가", priceCell(q && q.high))}
          ${cell("저가", priceCell(q && q.low))}
          ${cell("거래량", q && Number(q.volume) > 0 ? moVol(q.volume) + (moPace(q) ? `<span style="display:block;font-size:11px;font-weight:500;color:var(--ink-4);">${moPace(q)}</span>` : "") : '<span class="dash">—</span>')}
          ${cell("내 평단", Number(s.avg || 0).toLocaleString() + "원")}
          ${cell("보유수량", Number(s.qty || 0).toLocaleString() + "주")}
          ${cell("평가금액", Number(s.evlt || 0).toLocaleString() + "원")}
          ${cell("평가손익", fmtKrw(s.pl) + " (" + fmtPct(s.rt) + ")", cls)}
          ${cell("계좌 비중", weight + "%")}
          ${tgt ? cell("젠포트 목표가", tgt.toLocaleString() + "원 · " + (Number(s.cur) >= tgt ? "도달" : "+" + ((tgt / Number(s.cur) - 1) * 100).toFixed(1) + "% 남음")) : ""}
        </div>
        ${shNewsHtml(code)}
        <div class="sh-note">${code
          ? "시세는 네이버 금융을 중계하는 kr-stock-quote Worker에서 5초마다, 장중 1분봉은 30초마다 갱신됩니다."
          : "이 종목의 종목코드를 찾지 못해 실시간 시세를 붙이지 못했습니다 — 숫자는 키움 동기화 값입니다."}
          ${q && q.tradedAt ? " 마지막 체결 " + escHtml(String(q.tradedAt).slice(11, 16)) + "." : ""}
          ${Number.isFinite(pct) ? "" : " 지금은 시세 서버 응답을 기다리는 중입니다."}</div>
      `;
const drew = shSetBody(body, bodyHtml);
if (drew) csBind(s, code);
if (code) obLoad(code, q);   // v10 — 10호가(장중 5초·마감 60초)
if (code) fdLoadNews(code);
wlPaintStar();
      // 현재가도 같은 방식으로 굴러간다 — 시트가 다시 그려져도 이전 값에서 출발한다.
const shPx = body.querySelector(".sh-px");
if (shPx) {
const prevPx = CS.shPx;
shPx.textContent = Number(curPx).toLocaleString();
if (prevPx != null && prevPx !== curPx) tickFlash(shPx, curPx > prevPx ? 1 : -1);
CS.shPx = curPx;
}
}
function openStockSheet(acct, name) {
if (!payload) return;
sheetKey = acct + ":" + name;
syncDashLink();
CS.lastBody = null;
CS.hover = null;
CS.shPx = null;
sheetReturnFocus = document.activeElement;
const code = qtCodeOf(name);
renderSheet();
const sheet = document.getElementById("stockSheet");
const veil = document.getElementById("sheetVeil");
if (sheet) { sheet.classList.add("on"); sheet.setAttribute("aria-hidden", "false"); }
if (veil) veil.classList.add("on");
document.body.style.overflow = "hidden";
if (code) qtPollCharts(code).then(() => { if (sheetKey === acct + ":" + name) renderSheet(); }).catch(function (er) { MC.warn("promise catch", er); });
if (code) csLoad(code, true).catch(function (er) { MC.warn("promise catch", er); });
const btn = document.getElementById("shClose");
if (btn) btn.focus({ preventScroll: true });
}
function closeStockSheet() {
sheetKey = null;
const sheet = document.getElementById("stockSheet");
const veil = document.getElementById("sheetVeil");
if (sheet) { sheet.classList.remove("on"); sheet.setAttribute("aria-hidden", "true"); }
if (veil) veil.classList.remove("on");
document.body.style.overflow = "";
if (sheetReturnFocus && sheetReturnFocus.focus) sheetReturnFocus.focus({ preventScroll: true });
sheetReturnFocus = null;
}
    // 요약 타일·좁은 칸에 쓰는 짧은 종목명 — 풀네임은 아래 표와 칩에 그대로 있다.
function dvShortName(n) {
return String(n || "")
.replace("미국배당다우존스", "배당다우")
.replace("미국나스닥100", "나스닥100")
.replace("미국S&P500", "S&P500");
}
    // 기준일(배당기준일)은 주식·ETF 모두 공시·규정으로 정해져 있다 — 지급일 예상의 근거로 같이 적는다.
function dvBasisShort(it) {
const b = String((it && it.next && it.next.basis_date) || "");
const m = b.match(/^(\d{4})-(\d{2})-(\d{2})$/);
if (!m) return "";
return `${+m[2]}/${+m[3]}`;
}
function renderDividends() {
const hero = document.getElementById("dvHero");
if (!hero) return;
const card = document.getElementById("divCard");
      // 배당·분배금은 오래 들고 가는 돈만 — 키움 일반은 단기 매매라 제외한다(사용자 지시 2026-12-10).
      // 그래서 키움 일반·OKX 탭에서는 카드 자체를 감춘다. 미래에셋 미국주식은 2026-12-16 배당 10종목이
      // 합산돼 ISA·토스와 같은 축으로 센다(소수점 수량 그대로).
if (currentAcct === "okx" || currentAcct === "kiwoom") { card.style.display = "none"; return; }
card.style.display = "block";
const nextWrap = document.getElementById("divNextRows");
const rowsEl = document.getElementById("divRows");
const noteEl = document.getElementById("divNote");
const subEl = document.getElementById("divCardSub");
const items = dividendItems();
const holds = [];
[["isa", "키움 ISA", "kiwoom_isa"], ["toss", "토스 연금", "toss"], ["mirae", "미래에셋", "mirae"]].forEach(([acct, label, key]) => {
if (currentAcct !== "all" && currentAcct !== acct) return;
const acctObj = ((payload.latest || {})[key]) || {};
(acctObj.stocks || []).forEach(s => {
const dv = dividendOf(s.name);
          // 현재가는 5초 시세 → 동기화 값 순서 — 배당률·평가금액이 보유 카드와 같은 가격을 쓴다.
const code = String((dv && dv.code) || "").trim() || qtCodeOf(s.name);
const cur = qtPxOf(code) || Number(s.cur) || 0;
holds.push({
acct, acctLabel: label, name: s.name, code,
qty: Number(s.qty) || 0, avg: Number(s.avg) || 0, cur,
pct: qtPctOf(code), live: !!qtPxOf(code),
dv,
});
});
});
if (!items.length) {
hero.innerHTML = `<div class="dv-hero-top"><span class="dv-hero-lab">연 예상 배당<em>세전</em></span></div><div class="dv-hero-amt">—</div><div class="dv-hero-sub">아직 배당 데이터가 없습니다 · 다음 자산 업데이트 때 채워집니다</div>`;
nextWrap.innerHTML = ""; rowsEl.innerHTML = ""; noteEl.textContent = "";
["divTax", "divMonthLegend", "divMonthHead", "divMonthTable", "divGrowth", "divYoYList", "divYoYNote", "yocLead", "yocRows", "mileNow", "mileTrack", "mileLead", "mileSteps", "divSimGrid", "divSimFoot", "divGoalGrid", "divGoalFoot", "divPlanView"].forEach(id => {
const el = document.getElementById(id); if (el) el.innerHTML = "";
});
["dvYocBlock", "dvMileBlock", "dvSimBlock", "dvGoalBlock", "dvPlanBlock"].forEach(id => {
const el = document.getElementById(id); if (el) el.style.display = "none";
});
const mc = document.getElementById("divMonthChart"); if (mc) mc.innerHTML = "";
if (subEl) subEl.textContent = "데이터 없음";
return;
}
const TK = todayKey();
let gross = 0;
const upcoming = [];
holds.forEach(h => {
const dv = h.dv;
if (!dv || dv.pays !== true) return;
const amt = Number(dv.dps_ttm || 0) * h.qty;
gross += amt;
if (dv.next && dvPayKey(dv.next) >= TK) {
upcoming.push({
name: h.name, when: dvDateLabel(dv.next), key: dvPayKey(dv.next),
amt: Number(dv.next.dps_est || 0) * h.qty,
dday: divDDay(dv.next.pay_date),
code: String(dv.code || "").trim(),
});
}
});
upcoming.sort((a, b) => a.key - b.key);
const fmtWon = v => Math.round(v).toLocaleString() + "원";
const first = upcoming[0];
const gm = divGrowthModel(holds);
window.__divGm = gm;
renderDivHero(gm, gross, first, holds);
renderDivNext(upcoming);
      // 종목 구성은 배당을 주는 종목만 — 나머지는 아래 한 줄로 (목록이 길어지지 않게)
rowsEl.innerHTML = holds.filter(h => h.dv && h.dv.pays === true).map(h => {
const dv = h.dv;
const badge = `<span class="badge" style="--badge-c:var(--c-${h.acct})">${escHtml(h.acctLabel)}</span>`;
if (!dv) {
return `<div class="div-row is-none"><div class="dr-left"><div class="dr-name">${escHtml(h.name)} ${badge}</div><div class="dr-sub">${fmtQty(h.qty)}주 · 배당 정보 없음(다음 갱신에 조회)</div></div><div class="dr-right"><div class="dr-amt">-</div><div class="dr-rate"></div></div></div>`;
}
if (dv.pays !== true) {
return `<div class="div-row is-none"><div class="dr-left"><div class="dr-name">${escHtml(h.name)} ${badge}</div><div class="dr-sub">${fmtQty(h.qty)}주 · ${escHtml(dv.note || "무배당")}</div></div><div class="dr-right"><div class="dr-amt">${dv.pays === false ? "0원 (무배당)" : "-"}</div><div class="dr-rate"></div></div></div>`;
}
const amt = Number(dv.dps_ttm || 0) * h.qty;
const yld = h.cur ? (Number(dv.dps_ttm || 0) / h.cur * 100) : Number(dv.yield_pct || 0);
const whenParts = [];
if (dv.next) {
const bs = dv.kind === "etf" ? dvBasisShort(dv) : "";
whenParts.push(`다음 ${dvDateLabel(dv.next)}${bs ? ` <span class="nw">(기준 ${bs})</span>` : ""}`);
}
return `<div class="div-row">
          <div class="dr-left">
            <div class="dr-name">${escHtml(h.name)} ${badge}</div>
            <div class="dr-sub">${fmtQty(h.qty)}주 · 평가 <b>${fmtWon(h.cur * h.qty)}</b>${h.pct != null ? ` <i class="dr-pct ${h.pct > 0 ? "up" : h.pct < 0 ? "down" : "flat"}">${h.pct > 0 ? "+" : ""}${h.pct.toFixed(2)}%</i>` : ""} · 주당 ${Number(dv.dps_ttm || 0).toLocaleString()}원 · ${escHtml(dv.freq_label || "")}<br>${whenParts.join(" · ")}${dv.next && dv.next.pay_prec === "month" ? " <span class=\"nw\">(주총 후)</span>" : ""}</div>
          </div>
          <div class="dr-right">
            <div class="dr-amt">${fmtWon(amt)}</div>
            <div class="dr-rate">시가 배당률 ${yld.toFixed(2)}%</div>
          </div>
        </div>`;
}).join("") + (() => {
const others = holds.filter(h => !(h.dv && h.dv.pays === true));
if (!others.length) return "";
const names = others.map(h => `${escHtml(h.name)} ${fmtQty(h.qty)}주`).join(", ");
return `<div class="dv-hold-note">배당 정보 없음 ${others.length}종목 — ${names} · 다음 갱신에 조회</div>`;
})();
      // ── 향후 12개월 예상 · 연도별 성장 ──────────────────────────────
      // 과거 '실제 수령' 그래프는 그리지 않는다 — ISA(2026-12-08)·토스(2026-12-10) 모두 이번 달에 생긴
      // 계좌라 지난 12개월 수령 기록이 없다. 사실(예상 흐름 + 수령 0원)만 보여 준다.
const dvObj = payload.dividends || {};
const mKey = currentAcct === "all" ? "all" : (currentAcct === "isa" ? "isa" : (currentAcct === "mirae" ? "mirae" : "toss"));
      // 성장 3종 — 원금 대비 배당률 · 월 배당 단계 · 시뮬레이터 (전부 지금 보유 기준 계산)
renderDivYoc(gm);
renderDivMile(gm);
renderDivSim(gm);
renderDivGoal(gm);
renderDivPlan(gm);
renderDivComp(gm);
renderAcctDivFeet();
renderDivMonth(dvObj, holds, mKey);
renderDivGrowth(dvObj, gross);
      // 연도별 기록은 두 계좌를 합친 값만 있다 — 한 계좌 탭에서는 숫자가 어긋나므로 감춘다.
const yoyBox = document.getElementById("divYoYBlock");
if (yoyBox) yoyBox.style.display = currentAcct === "all" ? "block" : "none";
if (currentAcct === "all") renderDivYoY(dvObj);
renderDivTax(holds);
const pending = holds.filter(h => h.dv && h.dv.pays === null).map(h => h.name);
if (subEl) {
const at = (payload.dividends && payload.dividends.updated_at) || "";
subEl.textContent = "최근 12개월 지급 기준 · 세전" + (at ? " · " + at.slice(5) + " 갱신" : "");
}
noteEl.innerHTML = "모든 금액은 <b>현재 보유 수량 × 최근 12개월 주당 분배금</b>으로 계산한 예상치입니다(세전). "
+ "다음 지급일은 공시 전이라 최근 지급 패턴으로 계산한 예상입니다. "
+ "시뮬레이터·목표 역산은 현재 가중 배당률이 그대로 유지되고 배당을 전액 재투자한다고 가정한 단순 계산이며, 세금·수수료는 넣지 않았습니다(주가·배당률이 변하면 기간도 달라집니다). "
+ "월별 막대는 지급일이 아니라 <b>배당기준일이 속한 달</b>로 묶었습니다 — 실제 입금은 그다음 영업일입니다. "
+ "성장 기록·연도별 기록은 네 계좌를 합친 값만 있어 한 계좌 탭에서는 감춥니다. "
+ "키움 일반(단기 매매)은 집계에서 제외하고 ISA·토스 연금저축·미래에셋(미국주식 소수점)만 셉니다. "
+ "출처: 야후 파이낸스 배당 이력 · 네이버금융 기업정보"
+ (pending.length ? ` · 확인 중: ${escHtml(pending.join(", "))}` : "");
}
                        // 시뮬레이터 월 적립액(원) — 기본 10만원 가정

function divMoneyShort(v) {
const n = Math.round(Number(v) || 0);
if (n < 10000) return n.toLocaleString() + "원";
const man = n / 10000;
return (man < 10 ? (Math.round(man * 10) / 10).toLocaleString() : Math.round(man).toLocaleString()) + "만원";
}

    // 지급일까지 남은 날 (한국 시간의 '오늘' 기준). 지난 날짜면 음수.
function divDaysUntil(dateStr) {
const m = String(dateStr || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
if (!m) return null;
const now = new Date();
const a = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const b = new Date(+m[1], +m[2] - 1, +m[3]);
return Math.round((b - a) / 86400000);
}
function divDDay(dateStr) {
const d = divDaysUntil(dateStr);
if (d == null) return "";
if (d === 0) return "오늘";
return d > 0 ? "D-" + d : "D+" + Math.abs(d);
}

    // 보유 종목별 YoC(매입단가 기준) · 시가 배당률 · 연 배당, 그리고 계좌 합산 가중 배당률
function divGrowthModel(holds) {
const rows = [];
(holds || []).forEach(h => {
const dv = h.dv;
if (!dv || dv.pays !== true) return;
const qty = Number(h.qty) || 0;
const dps = Number(dv.dps_ttm) || 0;
const avg = Number(h.avg) || 0;
        // 현재가는 5초 시세가 있으면 그것 — 시가 배당률·평가금액이 5초마다 함께 움직인다.
const cur = qtPxOf(dv.code) || Number(h.cur) || 0;
if (!qty || !dps) return;
rows.push({
name: h.name, acct: h.acct, acctLabel: h.acctLabel, qty, dps, avg, cur,
code: String(dv.code || "").trim(), freq: dv.freq || "",
annual: dps * qty, cost: avg * qty, value: cur * qty,
yoc: avg > 0 ? (dps / avg) * 100 : null,
mkt: cur > 0 ? (dps / cur) * 100 : null,
next: dv.next || null,
});
});
const annual = rows.reduce((a, r) => a + r.annual, 0);
const cost = rows.reduce((a, r) => a + r.cost, 0);
const value = rows.reduce((a, r) => a + r.value, 0);
return {
rows, annual, cost, value, monthly: annual / 12,
yoc: cost > 0 ? (annual / cost) * 100 : 0,
mkt: value > 0 ? (annual / value) * 100 : 0,
};
}

    // ── 히어로: 1초 요약(연 예상 배당 · 성장 배지 · YoC/다음 배당) ──────
function renderDivHero(gm, gross, first, holds) {
const hero = document.getElementById("dvHero");
if (!hero) return;
const dvObj = (payload && payload.dividends) || {};
const hist = (dvObj.history || []).filter(h => h && h.date);
let growHtml = "";
if (currentAcct === "all" && hist.length > 1) {
const prev = Number(hist[hist.length - 2].expected_annual_krw || 0);
const cur = Number(hist[hist.length - 1].expected_annual_krw || 0);
const d = cur - prev;
const pct = prev > 0 ? (d / prev) * 100 : null;
growHtml = `<span class="dv-grow-badge${d > 0 ? "" : d < 0 ? " down" : " flat"}">${d > 0 ? "▲" : d < 0 ? "▼" : "·"} ${wonText(Math.abs(d))}${pct == null ? "" : ` (${d >= 0 ? "+" : "−"}${Math.abs(pct).toFixed(1)}%)`}<em>직전 기록 대비</em></span>`;
} else if (currentAcct === "all" && hist.length === 1) {
growHtml = `<span class="dv-grow-badge flat">기록 시작<em>${escHtml(hist[0].date.slice(5).replace("-", "."))}</em></span>`;
}
const add = Math.max(0, Number(divSimMonthly) || 0);
let proj = "";
if (gm.rows.length && gm.mkt > 0 && add > 0) {
const m12 = divSimProject(gm.value, gm.mkt, add, 12) * gm.mkt / 100 / 12;
const m60 = divSimProject(gm.value, gm.mkt, add, 60) * gm.mkt / 100 / 12;
proj = `<div class="dv-hero-proj"><span class="k">월 ${divMoneyShort(add)}씩 모으면</span>`
+ `<span class="v">1년 뒤 월 ${wonText(m12)}</span><span class="d">·</span>`
+ `<span class="v">5년 뒤 월 ${wonText(m60)}</span><span class="t">예상</span></div>`;
}
hero.innerHTML = `
        <div class="dv-hero-main">
          <div class="dv-hero-top">
            <span class="dv-hero-lab">연 예상 배당<em>세전</em></span>
            ${growHtml}
          </div>
          <div class="dv-hero-amt">${Math.round(gross).toLocaleString()}<span class="u">원</span></div>
          <div class="dv-hero-sub">월 평균 ${wonText(gross / 12)} · 현재 수량 × 최근 12개월 주당 분배금</div>
        </div>
        <div class="dv-hero-side">
          <div class="dv-hero-keys">
            <div class="dv-key"><span class="k">원금 대비 배당률<i>YoC</i></span><b>${gm.yoc.toFixed(2)}%</b><span class="s">시가 ${gm.mkt.toFixed(2)}%</span></div>
            <div class="dv-key"><span class="k">다음 배당</span><b>${first ? escHtml(first.dday) : "—"}</b><span class="s">${first ? escHtml(first.when) + " · " + escHtml(dvShortName(first.name)) + " " + wonText(first.amt) : "예정 없음"}</span></div>
          </div>
          ${proj}
        </div>`;
window.__divCtx = { gm, gross, first, holds };
}

    // 다음 지급 3건 — D-day · 종목 · 금액을 한 줄씩
function renderDivNext(upcoming) {
const el = document.getElementById("divNextRows");
if (!el) return;
if (!upcoming || !upcoming.length) { el.innerHTML = ""; return; }
el.innerHTML = `<div class="dv-next-head">다음 지급<span>${upcoming.length}건 예정 · 예상</span></div>`
+ upcoming.slice(0, 3).map(u =>
          `<div class="dv-next-row"><span class="dday">${escHtml(u.dday)}</span>`
+ `<span class="nm"><i style="background:${divColorFor(u.code)}"></i>${escHtml(u.name)}<em>${escHtml(u.when)} 지급 예상</em></span>`
+ `<span class="amt">${wonText(u.amt)}</span></div>`).join("");
}

    // 종목 구성 — 배당 비중 누적 바 + 비중/금액 한 줄씩
function renderDivComp(gm) {
const box = document.getElementById("dvComp");
if (!box) return;
const rows = (gm.rows || []).slice().sort((a, b) => b.annual - a.annual);
const total = rows.reduce((a, r) => a + r.annual, 0);
if (!rows.length || total <= 0) {
box.innerHTML = `<div class="dv-comp-empty">배당을 주는 종목이 아직 없습니다.</div>`;
return;
}
const colorOf = r => divColorFor(r.code);
      // 비중은 최대잔여법으로 정수 반올림 — 합이 정확히 100%가 되게
const raw = rows.map(r => r.annual / total * 100);
const pct = raw.map(v => Math.floor(v));
let left = 100 - pct.reduce((a, b) => a + b, 0);
raw.map((v, i) => ({ i, f: v - Math.floor(v) })).sort((a, b) => b.f - a.f)
.slice(0, Math.max(0, left)).forEach(o => { pct[o.i] += 1; });
box.innerHTML = `<div class="dv-comp-bar" role="img" aria-label="종목별 배당 비중">`
+ rows.map((r, i) => `<i style="background:${colorOf(r, i)};width:${raw[i].toFixed(2)}%"></i>`).join("")
+ `</div><div class="dv-comp-legend">`
+ rows.map((r, i) => `<div class="dv-comp-row"><i style="background:${colorOf(r, i)}"></i>`
+ `<span class="nm">${escHtml(r.name)}</span>`
+ `<span class="pc">${pct[i]}%</span>`
+ `<span class="amt">${wonText(r.annual)}</span></div>`).join("")
+ `</div>`;
}

function setDivTab(name, silent) {
const tabs = document.querySelectorAll("#dvSeg .dv-seg-btn");
if (!tabs.length) return;
divTab = name;
tabs.forEach(b => {
const on = b.getAttribute("data-tab") === name;
b.classList.toggle("is-on", on);
b.setAttribute("aria-selected", on ? "true" : "false");
b.setAttribute("tabindex", on ? "0" : "-1");
});
DIV_PANES.forEach(([k, id]) => {
const el = document.getElementById(id);
if (el) el.hidden = (k !== name);
});
      // 숨은 동안 폭이 0이던 차트를 다시 그린다
if (name === "cal" && window.__dvMonth) {
renderDivMonth(window.__dvMonth.dvObj, window.__dvMonth.holds, window.__dvMonth.mKey);
}
}

    // 막대를 눌러 그 달의 종목을 펼친다 — 토스증권 배당 캘린더 방식
function selectDivMonth(mi) {
const model = window.__dvMonthModel;
if (!model || !(mi >= 0 && mi < model.months.length)) return;
window.__dvSelMonth = mi;
if (window.__dvMonth) renderDivMonth(window.__dvMonth.dvObj, window.__dvMonth.holds, window.__dvMonth.mKey);
}

function renderDivMonthDetail(model, mi) {
const el = document.getElementById("divMonthDetail");
if (!el) return;
const k = model.months[mi];
const tot = model.totals[mi];
const nowK = divMonthKeys(1)[0];
const tag = k === nowK ? "이번 달 · 예상" : (tot > 0 ? "예상" : "지급 없음");
const items = model.rows.map((r, ri) => ({ name: r.name, color: r.color, amt: model.stack[mi][ri], next: r.next, freq: r.freq }))
.filter(x => x.amt > 0).sort((a, b) => b.amt - a.amt);
el.innerHTML = `<div class="dv-md-head"><span class="m">${Number(k.slice(5, 7))}월</span><b>${wonText(tot)}</b><span class="tag">${tag}</span></div>`
+ (items.length
? items.map(x => {
const pay = (x.next && String(x.next.pay_date || "").slice(0, 7) === k)
? `${dvDateLabel(x.next)} 지급 예상`
: (x.freq ? `${x.freq} 1회 지급` : "");
return `<div class="dv-md-row"><i style="background:${x.color}"></i>`
+ `<span class="nm">${escHtml(x.name)}${pay ? `<span>${escHtml(pay)}</span>` : ""}</span>`
+ `<span class="amt">${wonText(x.amt)}</span></div>`;
}).join("")
: `<div class="dv-md-empty">이 달에는 지급 예정인 분배금이 없습니다. 위 막대에서 다른 달을 눌러 보세요.</div>`);
}

    // ① 원금 대비 배당률 — 매입단가 기준과 현재가 기준을 나란히
function renderDivYoc(gm) {
const box = document.getElementById("dvYocBlock");
const rowsEl = document.getElementById("yocRows");
const leadEl = document.getElementById("yocLead");
if (!box || !rowsEl) return;
if (!gm.rows.length) { box.style.display = "none"; return; }
box.style.display = "block";
const maxR = Math.max(2, ...gm.rows.map(r => Math.max(r.yoc || 0, r.mkt || 0))) * 1.12;
const diff = gm.yoc - gm.mkt;
if (leadEl) {
if (Math.abs(diff) < 0.05) {
leadEl.innerHTML = `내가 산 값(평단)으로 계산한 배당률입니다. 지금은 <b>시가 배당률과 거의 같습니다</b> — 최근에 산 종목이라 그렇고, <b>싸게 모을수록 내 원금 기준 배당률이 시가보다 높아집니다.</b>`;
} else if (diff > 0) {
leadEl.innerHTML = `내 매입단가 기준 배당률이 시가보다 <b>${diff.toFixed(2)}%p 높습니다</b> — 시가보다 싸게 모았다는 뜻입니다.`;
} else {
leadEl.innerHTML = `지금은 시가 기준이 <b>${Math.abs(diff).toFixed(2)}%p 높습니다</b> — 현재가가 평단보다 조금 내려와 있습니다. 더 싸게 모으면 원금 기준 배당률이 올라갑니다.`;
}
}
rowsEl.innerHTML = gm.rows.map(r => {
const d = (r.yoc != null && r.mkt != null) ? r.yoc - r.mkt : null;
const dTxt = d == null ? "" : (Math.abs(d) < 0.005 ? "±0.00%p" : `${d > 0 ? "+" : "−"}${Math.abs(d).toFixed(2)}%p`);
        // 0.05%p 미만은 색을 안 입힌다 — 0.01%p 차이를 빨간 뱃지로 보이면 사실보다 나빠 보인다.
const dCls = d == null || Math.abs(d) < 0.05 ? "" : (d > 0 ? " up" : " down");
const badge = `<span class="badge" style="--badge-c:var(--c-${r.acct})">${escHtml(r.acctLabel)}</span>`;
const w = v => Math.max(1.5, Math.min(100, (v / maxR) * 100)).toFixed(1);
return `<div class="yoc-row">
          <div class="yoc-id">
            <div class="yoc-top"><span class="yoc-name">${escHtml(r.name)}</span>${badge}${dTxt ? `<span class="yoc-diff${dCls}" title="내 매입단가 기준 − 현재가 기준">${dTxt}</span>` : ""}</div>
            <div class="yoc-sub">${r.qty.toLocaleString()}주 · 평단 ${r.avg.toLocaleString()} · 현재 ${r.cur.toLocaleString()} · 주당 ${r.dps.toLocaleString()}원</div>
          </div>
          <div class="yoc-bars">
            <div class="yoc-barline"><span class="yoc-bk">매입단가</span><span class="yoc-bar"><i style="width:${r.yoc == null ? 0 : w(r.yoc)}%"></i></span><span class="yoc-bv">${r.yoc == null ? "-" : r.yoc.toFixed(2) + "%"}</span></div>
            <div class="yoc-barline is-mkt"><span class="yoc-bk">현재가</span><span class="yoc-bar"><i style="width:${r.mkt == null ? 0 : w(r.mkt)}%"></i></span><span class="yoc-bv">${r.mkt == null ? "-" : r.mkt.toFixed(2) + "%"}</span></div>
          </div>
          <div class="yoc-amt"><span>연 배당</span><b>${Math.round(r.annual).toLocaleString()}원</b></div>
        </div>`;
}).join("");
}

    // ② 월 배당 성장 단계 — 다음 단계까지 필요한 추가 투자금
function divMilestoneModel(gm) {
const rate = gm.mkt;   // 현재가 기준 가중 배당률(%)
const stages = DIV_STAGES.map((t, i) => {
const needPrincipal = rate > 0 ? (t * 12) / (rate / 100) : null;
return {
idx: i + 1, target: t,
reached: gm.monthly >= t,
needPrincipal,
needMore: needPrincipal == null ? null : Math.max(0, needPrincipal - gm.value),
};
});
return { stages, next: stages.find(s => !s.reached) || null, rate };
}

function renderDivMile(gm) {
const box = document.getElementById("dvMileBlock");
const nowEl = document.getElementById("mileNow");
const trackEl = document.getElementById("mileTrack");
const leadEl = document.getElementById("mileLead");
const stepsEl = document.getElementById("mileSteps");
if (!box) return;
if (!gm.rows.length) { box.style.display = "none"; return; }
box.style.display = "block";
const mm = divMilestoneModel(gm);
const pct = mm.next ? Math.max(0.8, Math.min(100, (gm.monthly / mm.next.target) * 100)) : 100;
if (nowEl) nowEl.innerHTML =
        `<div><div class="mk">현재 월 배당</div><div class="mv">${wonText(gm.monthly)}</div></div>`
+ (mm.next
? `<div class="arrow">→</div><div><div class="mk">${mm.next.idx}단계까지</div><div class="mv next">${wonText(mm.next.target)}</div></div>`
: `<div class="arrow">·</div><div><div class="mk">최고 단계</div><div class="mv next">달성</div></div>`);
if (trackEl) trackEl.innerHTML = `<i style="width:${pct.toFixed(1)}%"></i>`;
if (leadEl) {
if (!mm.next) {
leadEl.innerHTML = `월 배당 10만원 단계까지 모두 달성했습니다.`;
} else {
const gap = Math.max(0, mm.next.target - gm.monthly);
leadEl.innerHTML = `${mm.next.idx}단계 <b>월 ${wonText(mm.next.target)}</b>까지 <b>${wonText(gap)}</b>이 더 필요합니다.`
+ (mm.next.needMore != null ? ` 지금 배당률 <b>${mm.rate.toFixed(2)}%</b> 기준으로는 <b>약 ${divMoneyShort(mm.next.needMore)}</b>을 더 넣어야 합니다(평가금액 ${divMoneyShort(gm.value)} 기준).` : "");
}
}
if (stepsEl) stepsEl.innerHTML = mm.stages.map(s => {
const cls = s.reached ? " is-done" : (mm.next && s.target === mm.next.target ? " is-next" : "");
const note = s.reached ? "달성" : (s.needMore != null ? "+" + divMoneyShort(s.needMore) + " 더" : "-");
return `<div class="dv-step${cls}"><b>${s.idx}단계</b><span class="t">월 ${s.target.toLocaleString()}원</span><em>${escHtml(note)}</em></div>`;
}).join("");
}

    // ③ 시뮬레이터 — 매월 적립 + 배당 재투자 가정. 실제 기록과 섞이지 않게 배지·바탕으로 구분.
function divSimProject(startValue, ratePct, monthlyAdd, months) {
let bal = startValue;
const r = (ratePct / 100) / 12;
for (let i = 0; i < months; i++) bal = (bal + monthlyAdd) * (1 + r);
return bal;
}
    // 목표 월 배당에 닿는 데 걸리는 개월 수 (같은 적립 가정). 100년 안에 못 닿으면 null.
function divMonthsTo(stageMonthly, startValue, ratePct, monthlyAdd) {
if (!(ratePct > 0)) return null;
const need = (stageMonthly * 12) / (ratePct / 100);
const r = (ratePct / 100) / 12;
let bal = startValue;
if (bal >= need) return 0;
for (let i = 1; i <= 1200; i++) {
bal = (bal + monthlyAdd) * (1 + r);
if (bal >= need) return i;
}
return null;
}

function divSimActiveChip(v) {
document.querySelectorAll("#dvSimBlock .rb-chip").forEach(b => {
b.classList.toggle("active", Number(b.dataset.amt) === Number(v));
});
}
function setDivSim(v, el) {
divSimMonthly = Math.max(0, Math.round(Number(v) || 0));
const inp = document.getElementById("divSimInput");
if (inp) inp.value = String(Math.round(divSimMonthly / 10000));
divSimActiveChip(divSimMonthly);
if (window.__divGm) { renderDivSim(window.__divGm); renderDivGoal(window.__divGm); refreshDivHero(); }
}
function onDivSimInput(el) {
const man = Math.max(0, Math.min(100000, Number(el.value) || 0));
divSimMonthly = Math.round(man * 10000);
divSimActiveChip(divSimMonthly);
if (window.__divGm) { renderDivSim(window.__divGm); renderDivGoal(window.__divGm); refreshDivHero(); }
}
    // 히어로의 '월 10만씩 모으면' 줄만 다시 그린다 (입력할 때 탭이 바뀌지 않게)
function refreshDivHero() {
const c = window.__divCtx;
if (c) renderDivHero(c.gm, c.gross, c.first, c.holds);
}

function renderDivSim(gm) {
const box = document.getElementById("dvSimBlock");
if (!box) return;
if (!gm.rows.length || !(gm.mkt > 0)) { box.style.display = "none"; return; }
box.style.display = "block";
divSimActiveChip(divSimMonthly);
const grid = document.getElementById("divSimGrid");
const foot = document.getElementById("divSimFoot");
const add = Math.max(0, Number(divSimMonthly) || 0);
const rate = gm.mkt;
const months = [6, 12, 36, 60];
const label = { 6: "6개월 후", 12: "1년 후", 36: "3년 후", 60: "5년 후" };
const vals = months.map(m => divSimProject(gm.value, rate, add, m));
const maxMo = Math.max(...vals.map(v => (v * rate) / 100 / 12), 1);
if (grid) grid.innerHTML = months.map((m, i) => {
const mo = (vals[i] * rate) / 100 / 12;
const yr = (vals[i] * rate) / 100;
return `<div class="sim-cell">
          <div class="sim-when">${label[m]}</div>
          <div class="sim-mv">${Math.round(mo).toLocaleString()}<small>원</small></div>
          <div class="sim-av">월 배당 · 연 ${Math.round(yr).toLocaleString()}원</div>
          <div class="sim-track"><i style="width:${Math.max(2, Math.min(100, (mo / maxMo) * 100)).toFixed(1)}%"></i></div>
        </div>`;
}).join("");
const mm = divMilestoneModel(gm);
let n = null;
if (mm.next) n = divMonthsTo(mm.next.target, gm.value, rate, add);
let toTxt = "";
if (mm.next) {
if (n == null) toTxt = add > 0 ? "100년 안에 닿지 않습니다" : "적립 없이 배당 재투자만으로는 100년 넘게 걸립니다";
else toTxt = n === 0 ? "이미 달성" : `약 ${n}개월`;
}
if (foot) foot.innerHTML =
(mm.next ? `${mm.next.idx}단계(<b>월 ${mm.next.target.toLocaleString()}원</b>)까지 <b>${toTxt}</b>` : "4단계까지 달성")
+ (add > 0 && n ? ` · 그때까지 투입 원금 <b>약 ${divMoneyShort(gm.value + add * n)}</b>` : "")
;
window.__divSim = { add, rate, start: gm.value, months, balances: vals, monthsToNext: n };
}

function divGoalModel(gm, target, rate, add) {
const t = Math.max(0, Math.round(Number(target) || 0));
const need = rate > 0 ? (t * 12) / (rate / 100) : null;
const needMore = need == null ? null : Math.max(0, need - gm.value);
const months = (need != null && t > 0) ? divMonthsTo(t, gm.value, rate, Math.max(0, add)) : null;
return { target: t, needPrincipal: need, needMore, months, reached: need != null && gm.value >= need, rate };
}

    // 41개월 → "3년 5개월"
function divMonthsLabel(n) {
if (n == null) return null;
const m = Math.max(0, Math.round(n));
if (m === 0) return "이미 도달";
const y = Math.floor(m / 12), rest = m % 12;
return ((y ? y + "년 " : "") + (rest ? rest + "개월" : (y ? "" : m + "개월"))).trim();
}

function divGoalActiveChip(v) {
document.querySelectorAll("#dvGoalBlock .rb-chip").forEach(b => {
b.classList.toggle("active", Number(b.dataset.goal) === Number(v));
});
}
function setDivGoal(v, el) {
divGoalMonthly = Math.max(0, Math.round(Number(v) || 0));
const inp = document.getElementById("divGoalInput");
if (inp) inp.value = String(Math.round(divGoalMonthly / 10000));
divGoalActiveChip(divGoalMonthly);
if (window.__divGm) renderDivGoal(window.__divGm);
}
function onDivGoalInput(el) {
const man = Math.max(0, Math.min(100000, Number(el.value) || 0));
divGoalMonthly = Math.round(man * 10000);
divGoalActiveChip(divGoalMonthly);
if (window.__divGm) renderDivGoal(window.__divGm);
}

function renderDivGoal(gm) {
const box = document.getElementById("dvGoalBlock");
const grid = document.getElementById("divGoalGrid");
const foot = document.getElementById("divGoalFoot");
if (!box || !grid) return;
if (!gm.rows.length || !(gm.mkt > 0)) { box.style.display = "none"; return; }
box.style.display = "block";
divGoalActiveChip(divGoalMonthly);
const rate = gm.mkt;
const add = Math.max(0, Number(divSimMonthly) || 0);
const g = divGoalModel(gm, divGoalMonthly, rate, add);
const inp = document.getElementById("divGoalInput");
if (inp && document.activeElement !== inp) inp.value = String(Math.round(divGoalMonthly / 10000));

let whenV = "—", whenS = "";
if (g.target <= 0) { whenV = "—"; whenS = "목표를 1만원 이상으로"; }
else if (g.reached) { whenV = "이미 도달"; whenS = "현재 월 배당이 목표 이상"; }
else if (add <= 0) { whenV = "적립 없이 불가"; whenS = "배당 재투자만으로는 100년 초과"; }
else if (g.months == null) { whenV = "100년 초과"; whenS = `월 ${divMoneyShort(add)}으로는 닿지 않음`; }
else { whenV = divMonthsLabel(g.months); whenS = `월 적립 ${divMoneyShort(add)} 기준`; }

grid.innerHTML = `
        <div class="goal-cell"><div class="goal-k">필요한 총 투자금</div><div class="goal-v">${g.needPrincipal == null ? "-" : wonText(g.needPrincipal)}</div><div class="goal-s">월 ${wonText(g.target)} × 12 ÷ 현재 배당률 ${rate.toFixed(2)}%</div></div>
        <div class="goal-cell"><div class="goal-k">지금에서 더 넣을 돈</div><div class="goal-v">${g.needMore == null ? "-" : (g.needMore <= 0 ? "0원" : wonText(g.needMore))}</div><div class="goal-s">평가금액 ${divMoneyShort(gm.value)} 기준${g.needMore != null && g.needMore <= 0 ? " · 이미 충분" : ""}</div></div>
        <div class="goal-cell"><div class="goal-k">예상 달성</div><div class="goal-v">${escHtml(whenV)}</div><div class="goal-s">${escHtml(whenS)}</div></div>`;
if (foot) foot.innerHTML = `월 적립액은 위 시뮬레이터 값(<b>${divMoneyShort(add)}</b>)을 따릅니다 · 배당률 ${rate.toFixed(2)}% 유지 가정.`;
}

function loadDivPlan() {
try {
const raw = MC.store.get(DIV_PLAN_KEY);
const v = Math.round(Number(raw) || 0);
divPlanMonthly = v > 0 ? v : null;
} catch (e) { divPlanMonthly = null; }
}
function saveDivPlan(v) {
divPlanMonthly = v > 0 ? Math.round(v) : null;
try {
if (divPlanMonthly) window.localStorage.setItem(DIV_PLAN_KEY, String(divPlanMonthly));
else MC.store.remove(DIV_PLAN_KEY);
} catch (e) { MC.warn("portfolio-deep.js:1891 saveDivPlan", e); }
if (window.__divGm) renderDivPlan(window.__divGm);
}
function setDivPlan(v) { saveDivPlan(Number(v) || 0); }
function onDivPlanInput(el) {
const man = Math.max(0, Math.min(100000, Number(el.value) || 0));
saveDivPlan(Math.round(man * 10000));
}

    // 이번 달 ISA·토스 연금으로 들어온 실제 입금. 계좌 시작 잔고(baseline)는 적립이 아니라 따로 표시한다.
function divPlanDeposits(acct) {
const want = acct === "isa" ? ["키움ISA"] : acct === "toss" ? ["토스연금"] : ["키움ISA", "토스연금"];
const now = new Date();
const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
const seen = new Set();
const rows = [];
const push = t => {
if (!t || !t.date || String(t.date).slice(0, 7) !== ym) return;
if (t.kind !== "입금") return;
if (want.indexOf(t.source) < 0) return;
const id = t.id || `${t.source}|${t.date}|${t.time || ""}|${t.krw || t.qty}`;
if (seen.has(id)) return;
seen.add(id);
rows.push({ src: t.source, krw: Math.round(Number(t.krw) || Number(t.qty) || 0), baseline: !!t.baseline, name: t.name || "", date: t.date });
};
(payload.transfers || []).forEach(push);
if (want.indexOf("키움ISA") >= 0) ((kwLiveRaw || {}).kw_transfers_isa || []).forEach(push);
const actual = rows.filter(r => !r.baseline);
const base = rows.filter(r => r.baseline);
const sum = a => a.reduce((x, r) => x + r.krw, 0);
return {
ym, actualSum: sum(actual), baseSum: sum(base),
isaSum: sum(actual.filter(r => r.src === "키움ISA")),
tossSum: sum(actual.filter(r => r.src === "토스연금")),
};
}

function renderDivPlan(gm) {
const box = document.getElementById("dvPlanBlock");
const view = document.getElementById("divPlanView");
if (!box || !view) return;
if (!gm.rows.length) { box.style.display = "none"; return; }
box.style.display = "block";
const d = divPlanDeposits(currentAcct);
const target = divPlanMonthly;
const inp = document.getElementById("divPlanInput");
if (inp && document.activeElement !== inp) inp.value = target ? String(Math.round(target / 10000)) : "";
document.querySelectorAll("#dvPlanBlock .rb-chip").forEach(b => {
b.classList.toggle("active", !!target && Number(b.dataset.plan) === Number(target));
});
const monthTxt = `${Number(d.ym.slice(5, 7))}월`;
const breakdown = `ISA ${wonText(d.isaSum)} · 토스 ${wonText(d.tossSum)}`;
const baseNote = d.baseSum > 0 ? ` · 시작 기준금 ${wonText(d.baseSum)}은 달성률에서 제외` : "";
if (!target) {
view.innerHTML = `<div class="dv-plan-empty">이번 달(${monthTxt}) 실제 입금 <b>${wonText(d.actualSum)}</b> — ${breakdown}${baseNote}<br>목표를 고르면 달성률이 여기에 표시됩니다(이 브라우저에 저장).</div>`;
return;
}
const pct = target > 0 ? (d.actualSum / target) * 100 : 0;
const shown = Math.max(0, Math.min(100, pct));
const done = pct >= 100;
const left = Math.max(0, target - d.actualSum);
const forward = gm.mkt > 0 && target > 0
? `<br>이 계획이 12개월 이어지면 원금 <b>+${wonText(target * 12)}</b> · 연 배당 <b>+${wonText(target * 12 * gm.mkt / 100)}</b> (현재 ${gm.mkt.toFixed(2)}% 기준 · 예상)`
: "";
view.innerHTML = `
        <div class="dv-plan-top"><span class="k">${monthTxt} 적립 달성률 <span style="color:var(--ink-4)">(실제 입금 ÷ 목표)</span></span><b>${pct.toFixed(0)}<small>%</small></b></div>
        <div class="dv-plan-track"><i class="${done ? "is-done" : ""}" style="width:${shown.toFixed(1)}%"></i></div>
        <div class="dv-plan-detail">입금 <b>${wonText(d.actualSum)}</b> / 목표 <b>${wonText(target)}</b> · ${done ? `목표 달성${d.actualSum > target ? ` (+${wonText(d.actualSum - target)})` : ""}` : `남은 ${wonText(left)}`}<br>${breakdown}${baseNote}${forward}</div>`;
}

    // 보유 카드 하단 — 계좌별 월 배당과 다음 지급 한 줄 (전체 탭의 빈 공간을 정보로 채운다)
function renderAcctDivFeet() {
[["kiwoom_isa", "isaDivFoot"], ["toss", "tossDivFoot"]].forEach(([key, id]) => {
const el = document.getElementById(id);
if (!el) return;
const st = ((payload.latest || {})[key] || {}).stocks || [];
let ann = 0, nx = null;
st.forEach(s => {
const dv = dividendOf(s.name);
if (!dv || dv.pays !== true) return;
const qty = Number(s.qty) || 0;
ann += Number(dv.dps_ttm || 0) * qty;
if (dv.next && (!nx || dvPayKey(dv.next) < dvPayKey(nx.next))) {
nx = { name: s.name, next: dv.next, amt: Math.round(Number(dv.next.dps_est || 0) * qty) };
}
});
if (!ann) { el.style.display = "none"; el.innerHTML = ""; return; }
el.style.display = "flex";
el.innerHTML = `<span>월 배당 <b>${Math.round(ann / 12).toLocaleString()}원</b> · 연 ${Math.round(ann).toLocaleString()}원</span>`
+ (nx ? `<span class="af-next">다음 ${escHtml(dvDateLabel(nx.next))} <span class="nw">${escHtml(nx.name)} <b>${nx.amt.toLocaleString()}원</b></span></span>` : "");
});
}

function divColorFor(code) {
const c = String(code || "").trim();
if (DIV_ITEM_COLORS[c]) return DIV_ITEM_COLORS[c];
if (DIV_CODE_COLORS[c]) return DIV_CODE_COLORS[c];
const used = new Set(Object.values(DIV_ITEM_COLORS).concat(Object.values(DIV_CODE_COLORS)));
let h = 0;
for (let i = 0; i < c.length; i++) h = (h * 31 + c.charCodeAt(i)) % 997;
let pick = DIV_PALETTE[h % DIV_PALETTE.length];
for (let k = 0; k < DIV_PALETTE.length; k++) {
const cand = DIV_PALETTE[(h + k) % DIV_PALETTE.length];
if (!used.has(cand)) { pick = cand; break; }
}
DIV_CODE_COLORS[c] = pick;
return pick;
}
function wonText(v) { return Math.round(Number(v) || 0).toLocaleString() + "원"; }

    // 이번 달부터 12개월 키 (서버 forecast와 같은 달 목록)
function divMonthKeys(n) {
const out = [];
const d = new Date();
let y = d.getFullYear(), m = d.getMonth() + 1;
for (let i = 0; i < n; i++) {
out.push(`${y}-${String(m).padStart(2, "0")}`);
m += 1; if (m > 12) { m = 1; y += 1; }
}
return out;
}

    // 서버(update_portfolio.py)와 같은 산식 — 다음 기준일(basis_date)의 달부터 지급 주기만큼 펼친다.
    // 지급일이 아니라 기준일을 쓰는 이유도 같다: 공시된 배당기준일이 흔들리지 않는 기준이다.
function divItemMonthPerShare(it) {
const out = {};
if (!it || it.pays !== true || !it.next) return out;
const b = String(it.next.basis_date || "");
if (!/^\d{4}-\d{2}/.test(b)) return out;
const step = ({ "월": 1, "분기": 3, "반기": 6, "연": 12 })[it.freq] || 12;
const dps = Number(it.next.dps_est || 0);
if (!dps) return out;
const curKey = divMonthKeys(1)[0];
const startKey = b.slice(0, 7);
const minKey = curKey < startKey ? curKey : startKey;
let y = Number(b.slice(0, 4)), m = Number(b.slice(5, 7));
for (let i = 0; i < Math.max(1, Math.floor(12 / step)); i++) {
const k = `${y}-${String(m).padStart(2, "0")}`;
if (k >= minKey) out[k] = (out[k] || 0) + dps;
m += step;
while (m > 12) { m -= 12; y += 1; }
}
return out;
}

    // 계좌별·전체 월별 예상 배당을 종목 조각으로 쪼갠다.
    // 달 합계는 서버가 넣은 forecast를 그대로 쓰고(표·차트·합계가 1원도 어긋나지 않게),
    // 종목 분배는 최대잔여법으로 그 합계에 맞춘다.
function divStackModel(holds, mKey) {
const qtyByName = {};
holds.forEach(h => { qtyByName[String(h.name || "").trim()] = (qtyByName[String(h.name || "").trim()] || 0) + (Number(h.qty) || 0); });
const rows = [];
dividendItems().forEach(it => {
const nm = String(it.name || "").trim();
const qty = qtyByName[nm] || 0;
if (!qty || it.pays !== true) return;
const per = divItemMonthPerShare(it);
if (!Object.keys(per).length) return;
rows.push({
name: nm, code: String(it.code || "").trim(), qty, per,
next: it.next || null, freq: it.freq || "",
annual: Number(it.dps_ttm || 0) * qty,
color: divColorFor(it.code),
});
});
      // 큰 종목을 막대 아래에 둔다 — 쌓임의 순서와 범례 순서를 같게 유지한다.
rows.sort((a, b) => b.annual - a.annual);
const months = divMonthKeys(12);
const mv = ((payload.dividends || {}).monthly || {})[mKey] || {};
const fmap = {};
(mv.forecast || []).forEach(r => { fmap[r.month] = Number(r.krw) || 0; });
      // 서버가 계좌별 월 예상(monthly.forecast)을 아직 안 넣은 계좌(미래에셋 2026-12-16 합산분)는
      // 종목 조각 합으로 달 합계를 만든다 — 빈 차트(전부 0원)로 보이지 않게.
const hasFc = Object.keys(fmap).length > 0;
const totals = months.map((k, mi) => (k in fmap ? fmap[k]
: (hasFc ? 0 : Math.round(rows.reduce((a, r) => a + (r.per[k] || 0) * r.qty, 0)))));
const stack = months.map((k, mi) => {
const raw = rows.map(r => (r.per[k] || 0) * r.qty);
const S = raw.reduce((a, b) => a + b, 0);
const T = totals[mi];
if (S <= 0 || T <= 0) return rows.map(() => 0);
const scaled = raw.map(v => v * T / S);
const units = scaled.map(v => Math.floor(v));
let rest = T - units.reduce((a, b) => a + b, 0);
if (rest > 0) {
const order = scaled.map((v, i) => ({ i, frac: v - Math.floor(v) })).sort((a, b) => b.frac - a.frac);
for (let i = 0; i < rest; i++) units[order[i % order.length].i] += 1;
}
return units;
});
const perItem = rows.map((r, ri) => stack.reduce((a, col) => a + col[ri], 0));
const sum = totals.reduce((a, b) => a + b, 0);
return { rows, months, totals, stack, perItem, sum };
}

function renderDivMonth(dvObj, holds, mKey) {
const svg = document.getElementById("divMonthChart");
if (!svg) return;
window.__dvMonth = { dvObj, holds, mKey };
const model = divStackModel(holds, mKey);
window.__dvMonthModel = model;
const { rows, months, totals, stack, perItem, sum } = model;
const n = months.length;
      // 선택한 달 — 기억한 달이 없으면 이번 달, 그것도 0원이면 첫 지급이 있는 달
let sel = Number(window.__dvSelMonth);
if (!(sel >= 0 && sel < n)) {
sel = totals.findIndex(t => t > 0);
if (sel < 0) sel = 0;
}
window.__dvSelMonth = sel;
const W = Math.max(300, Math.round(svg.clientWidth || 720));
      // 넓은 화면에서는 차트를 조금 더 키운다 — 글자·막대가 작아 보이지 않게
const H = W > 520 ? 204 : 168, padT = W > 520 ? 34 : 30, padB = 20, slotGap = 7;
svg.style.height = H + "px";
const slot = (W - slotGap * (n - 1)) / n;
const bw = Math.max(7, Math.min(34, slot * 0.52));
const baseY = H - padB;
const hMax = baseY - padT;
const maxV = Math.max(1, ...totals);
svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      // 같은 데이터를 다시 그릴 때(5초 시세 갱신)는 막대가 또 차오르지 않는다.
const sig = months.join(",") + "|" + totals.join(",") + "|" + rows.map(r => r.name).join(",") + "|" + W;
if (sig !== window.__dvMonthSig) { window.__dvMonthSig = sig; window.__dvMonthGrowAt = Date.now(); }
      // 데이터가 바뀐 순간에만(같은 데이터로 연달아 그리는 동안은) 차오르는 모션을 붙인다.
const fresh = Date.now() - (window.__dvMonthGrowAt || 0) < 800;
let out = "";
      // 선택한 달의 세로 띠 — 어느 달을 보고 있는지 한눈에
const bandX = Math.max(0, sel * (slot + slotGap) - slotGap / 2);
out += `<rect x="${bandX.toFixed(1)}" y="6" width="${(slot + slotGap).toFixed(1)}" height="${(H - 6).toFixed(1)}" rx="6" fill="#F4F2EC"/>`;
      // 가로 눈금: 바닥 + 중간 + 최고
[[0, "#E3E0D8"], [0.5, "#F3F1EC"], [1, "#F3F1EC"]].forEach(([t, c]) => {
const y = baseY - hMax * t;
out += `<line x1="0" y1="${y.toFixed(1)}" x2="${W}" y2="${y.toFixed(1)}" stroke="${c}" stroke-width="1"/>`;
});
out += `<text x="2" y="${(baseY - hMax - 10).toFixed(1)}" font-size="11" fill="#A5A095" paint-order="stroke" stroke="#FFFFFF" stroke-width="2.6" stroke-linejoin="round">월 최고 ${wonText(maxV)}</text>`;
months.forEach((k, mi) => {
const cx = mi * (slot + slotGap) + slot / 2;
let y = baseY;
rows.forEach((r, ri) => {
const v = stack[mi][ri];
if (!v) return;
const h = (v / maxV) * hMax;
y -= h;
          // 조각 사이 1.2px 틈 — 맞닿은 색이 한 덩어리로 번져 보이지 않게.
          // 조각이 아주 얇으면(3.4px 이하) 틈을 넣지 않는다(넣으면 조각이 사라진다).
const gap = h > 3.4 ? 1.2 : 0;
const hh = Math.max(h - gap, 1.3);
out += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${(y + gap).toFixed(1)}" width="${bw.toFixed(1)}" `
+ `height="${hh.toFixed(1)}" fill="${r.color}" rx="${Math.min(1.8, hh / 2).toFixed(1)}"`
+ (fresh ? ` data-g="1" style="--gd:${mi * 22}"` : "") + `></rect>`;
});
const isSel = mi === sel;
out += `<text x="${cx.toFixed(1)}" y="${H - 5}" text-anchor="middle" font-size="11" `
+ `font-weight="${isSel ? 700 : 400}" fill="${isSel ? "#2F3B8F" : "#8C867C"}">${Number(k.slice(5, 7))}</text>`;
});
      // 누를 수 있는 칸 — 막대보다 넓게 잡아 손가락으로도 정확히
months.forEach((k, mi) => {
out += `<rect data-mi="${mi}" x="${(mi * (slot + slotGap) - slotGap / 2).toFixed(1)}" y="0" `
+ `width="${(slot + slotGap).toFixed(1)}" height="${H}" fill="transparent"></rect>`;
});
svg.innerHTML = out;
svg.onclick = (e) => {
const t = e.target && e.target.closest ? e.target.closest("[data-mi]") : null;
if (!t) return;
selectDivMonth(Number(t.getAttribute("data-mi")));
};

const legend = document.getElementById("divMonthLegend");
if (legend) legend.innerHTML = rows.length
? rows.map((r, ri) => {
const share = sum ? (perItem[ri] / sum) * 100 : 0;
return `<span class="dv-lg"><i style="background:${r.color}"></i>${escHtml(r.name)}<b>${wonText(perItem[ri])}</b><span class="sh">${share.toFixed(0)}%</span></span>`;
}).join("")
: `<span class="dv-lg">배당 일정을 확인 중입니다</span>`;

const head = document.getElementById("divMonthHead");
if (head) head.innerHTML = `<span>향후 12개월 예상</span><b>합계 ${wonText(sum)}</b>`;
const tsum = document.getElementById("divTableSum");
if (tsum) tsum.textContent = `${n}개월 ${wonText(sum)}`;
const table = document.getElementById("divMonthTable");
if (table) table.innerHTML = months.map((k, mi) => {
const v = totals[mi];
return `<div class="dv-mrow is-future${v ? "" : " is-zero"}"><span class="m">${k.replace("-", ".")}</span><span class="v">${v ? wonText(v) : "0원"}</span></div>`;
}).join("");
renderDivMonthDetail(model, sel);
try { if (window.__divNetPaint) window.__divNetPaint(); } catch (e) { MC.warn("dividendNetPaint", e); }
}

    // 연 예상 배당이 얼마나 빨리 느는지 — 하루 한 줄 기록의 계단
function renderDivGrowth(dvObj, gross) {
const box = document.getElementById("divGrowth");
if (!box) return;
      // 성장 기록(history)은 네 계좌를 합친 값이다 — 한 계좌 탭에서는 숫자가 어긋나 보이므로 감춘다.
if (currentAcct !== "all") { box.style.display = "none"; return; }
box.style.display = "block";
const hist = (dvObj.history || []).filter(h => h && h.date).slice(-200);
const cur = hist.length ? Number(hist[hist.length - 1].expected_annual_krw || 0) : Number(gross || 0);
if (!hist.length) {
box.innerHTML = `<div class="dv-gsum"><span class="dv-gk">연 예상 배당 · 성장 기록</span><span class="dv-gv">${wonText(cur)}</span></div>`
+ `<div class="dv-gcap">기록이 아직 없습니다. 자산 동기화가 한 번 돌면 오늘 값이 첫 칸으로 남습니다.</div>`;
return;
}
const vals = hist.map(h => Number(h.expected_annual_krw) || 0);
const first = hist[0], last = hist[hist.length - 1];
const diff = cur - vals[0];
const lo = Math.min(...vals), hi = Math.max(...vals);
const span = (hi - lo) || 1;
const singleRec = hist.length <= 1;
const W = Math.max(220, Math.round((box.clientWidth || 300) - 28)), H = singleRec ? 34 : 62, padY = 9;
const single = singleRec;
const yFlat = H * 0.62;
const yOf = v => single ? yFlat : H - padY - ((v - (hi === lo ? lo - 1 : lo)) / (hi === lo ? 1 : span)) * (H - padY * 2);
const n = hist.length;
const xOf = i => n <= 1 ? W : 3 + (i / (n - 1)) * (W - 6);
let d;
if (single) {
d = `M0,${yFlat.toFixed(1)} H${W}`;
} else {
d = `M${xOf(0).toFixed(1)},${yOf(vals[0]).toFixed(1)}`;
for (let i = 1; i < n; i++) d += ` H${xOf(i).toFixed(1)} V${yOf(vals[i]).toFixed(1)}`;
d += ` H${W}`;
}
const cap = n <= 1
? `기록 시작 ${escHtml(first.date)} · ETF를 모을 때마다 이 선이 계단식으로 올라갑니다.`
: `${escHtml(first.date)} ${wonText(vals[0])} → ${escHtml(last.date)} ${wonText(cur)} · 기록 ${n}회`;
box.innerHTML = `
        <div class="dv-gsum"><span class="dv-gk">연 예상 배당 · 성장 기록</span>
          <span class="dv-gv">${wonText(cur)}<small>${diff > 0 ? "+" + wonText(diff) : "· 기록 시작"}</small></span></div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:${H}px;display:block;margin-top:4px;" aria-label="연 예상 배당 성장 추이">
          <defs><linearGradient id="dvGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2F3B8F" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#2F3B8F" stop-opacity="0"/>
          </linearGradient></defs>
          <path d="${d}${single ? "" : ` V${H} H0 Z`}" fill="${single ? "none" : "url(#dvGrad)"}"/>
          <path d="${d}" fill="none" stroke="#2F3B8F" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"${single ? ' stroke-dasharray="3 3" stroke-opacity="0.55"' : ""}/>
          <circle cx="${n <= 1 ? W - 1 : xOf(n - 1)} " cy="${yOf(vals[n - 1])}" r="2.6" fill="#2F3B8F"/>
        </svg>
        <div class="dv-gcap">${cap}</div>`;
}

    // 연도별 기록 — data.json(dividends.yearly) → 없으면 history에서 만든다.
function divYearRows(dvObj) {
const y = (dvObj.yearly && Array.isArray(dvObj.yearly.years)) ? dvObj.yearly.years : [];
if (y.length) return y.map(r => ({
year: Number(r.year), annual_expected_krw: Number(r.annual_expected_krw || 0),
received_krw: Number(r.received_krw || 0), samples: Number(r.samples || 0),
first_date: r.first_date || "", last_date: r.last_date || "",
})).sort((a, b) => a.year - b.year);
const by = {};
(dvObj.history || []).forEach(h => {
const d = String(h.date || "");
const yr = Number(d.slice(0, 4));
if (!yr) return;
const e = by[yr] || (by[yr] = { year: yr, annual_expected_krw: 0, received_krw: 0, samples: 0, first_date: d, last_date: d });
if (d >= e.last_date) { e.last_date = d; e.annual_expected_krw = Number(h.expected_annual_krw || 0); }
e.samples += 1;
});
return Object.values(by).sort((a, b) => a.year - b.year);
}

function renderDivYoY(dvObj) {
const list = document.getElementById("divYoYList");
const note = document.getElementById("divYoYNote");
const meta = document.getElementById("divYoYMeta");
if (!list) return;
const years = divYearRows(dvObj).filter(y => y.year);
const lastY = years.length ? years[years.length - 1].year : new Date().getFullYear();
const maxV = Math.max(1, ...years.map(y => y.annual_expected_krw));
const rows = years.map((y, i) => {
const prev = i > 0 ? years[i - 1] : null;
let badge = `<span class="yoy-badge base">기준연도</span>`;
if (prev) {
const d = y.annual_expected_krw - prev.annual_expected_krw;
const pct = prev.annual_expected_krw > 0 ? (d / prev.annual_expected_krw) * 100 : null;
badge = `<span class="yoy-badge ${d >= 0 ? "grow" : "drop"}">${d >= 0 ? "+" : "−"}${wonText(Math.abs(d))}${pct == null ? "" : ` · ${d >= 0 ? "+" : "−"}${Math.abs(pct).toFixed(1)}%`}</span>`;
}
return `<div class="yoy-row">
          <div class="yoy-year">${y.year}<em>${y.samples ? y.samples + "일 기록" : ""}</em></div>
          <div class="yoy-bar"><i style="width:${Math.max(2, (y.annual_expected_krw / maxV) * 100).toFixed(1)}%"></i></div>
          <div class="yoy-val">${wonText(y.annual_expected_krw)}<small>수령 ${wonText(y.received_krw)}</small></div>
          ${badge}
        </div>`;
});
rows.push(`<div class="yoy-row">
        <div class="yoy-year">${lastY + 1}<em>기록 대기</em></div>
        <div class="yoy-bar"><i class="u-width-0"></i></div>
        <div class="yoy-val"><span style="color:var(--ink-4)">—</span><small>내년 이맘때</small></div>
        <span class="yoy-badge none">자동 집계</span>
      </div>`);
list.innerHTML = rows.join("");
if (meta) meta.textContent = years.length ? `${years[0].year}년 기준연도` : "기록 대기";
if (note) {
note.innerHTML = years.length >= 2
? "성장률 = (해당 연도 연 예상 배당 − 전년 연 예상 배당) ÷ 전년 연 예상 배당 · 연 예상은 그 해 마지막 기록 기준, 수령은 지급 내역 누계입니다."
: `올해는 비교할 작년 기록이 없어 ${years.length ? years[0].year : lastY}년을 기준연도로 저장했습니다. 2027년 기록이 쌓이면 전년 대비 성장액과 성장률이 이 줄에 자동으로 표시됩니다.`;
}
}

    // ISA·토스 연금은 배당을 받을 때 원천징수가 없다 — 예상 배당은 세전 100% 기준임을 밝힌다.
function renderDivTax(holds) {
const el = document.getElementById("divTax");
if (!el) return;
const accts = Array.from(new Set(holds.map(h => h.acct)));
const chips = [];
if (accts.includes("isa")) chips.push(`<span class="tax-chip"><b>키움 ISA</b> 수령 시 비과세 · 만기 200만원 비과세, 초과분 9.9% 분리과세</span>`);
if (accts.includes("toss")) chips.push(`<span class="tax-chip"><b>토스 연금</b> 수령 시 과세이연 · 55세 이후 연금 수령 시 3.3~5.5% 저율과세</span>`);
if (accts.includes("mirae")) chips.push(`<span class="tax-chip"><b>미래에셋 미국주식</b> 입금 전 미국에서 15% 원천징수 · 국내에서는 해외 배당으로 종합과세(외국납부세액공제)</span>`);
      // ISA·토스는 국내 계좌라 원천징수가 없다. 미국주식(미래에셋)만 15%가 떼인다 — 한 문장으로 정확히 적는다.
el.innerHTML = `<div class="tax-lead">예상 배당은 <b>세전 100%</b> 기준입니다 — `
+ (accts.includes("mirae")
? "미래에셋 미국주식은 미국에서 15% 원천징수된 뒤 입금되고, ISA·토스 연금은 배당을 받을 때 원천징수(15.4%)가 없습니다."
: "두 계좌 모두 배당을 받을 때 원천징수(15.4%)가 없습니다.")
+ `</div>`
+ `<div class="tax-chips">${chips.join("")}</div>`;
}
          // 입력한 입금 예정액(원)
    // 색은 배당 카드와 같은 표를 쓴다 — 같은 ETF가 두 카드에서 다른 색이면 헷갈린다.

    // 현재 보유(토스 연금저축) + 목표 비중 → 지금 비중과 모자란/넘치는 금액
function rbModel() {
if (!tossTarget || !payload) return null;
const toss = (payload.latest || {}).toss || {};
const byCode = {};
(toss.stocks || []).forEach(s => { byCode[String(s.code || "").trim()] = s; });
const items = (tossTarget.items || []).map(it => {
const code = String(it.code || "").trim();
const h = byCode[code] || null;
const fromFile = Number(it.price || 0);
        // 실시간 5초 시세 → 동기화된 현재가 → 목표 파일 가격 순서. 시세가 있으면 그것이 가장 최신이다.
const live = qtPxOf(code);
const price = live || Number((h && h.cur) || 0) || fromFile;
const qty = h ? Number(h.qty || 0) : 0;
return {
code, name: it.name || "", short: it.short || it.name || code,
target: Number(it.target_pct || 0), price, qty,
avg: h ? Number(h.avg || 0) : 0,          // 원금(YoC) 계산용 평균 매입단가
evlt: Math.round(price * qty),
priceAt: it.price_at || "",
live: !!live, pct: qtPctOf(code),
color: divColorFor(code),
};
});
const cash = Number(toss.cash_krw || 0);
const stockVal = items.reduce((a, x) => a + x.evlt, 0);
const other = (toss.stocks || []).filter(s => !items.some(x => x.code === String(s.code || "").trim()));
const otherVal = other.reduce((a, s) => a + (Number(s.evlt) || 0), 0);
return { items, cash, stockVal, other, otherVal, total: stockVal + cash, set: tossTarget.set_name || "윤종's" };
}

    // 모자란 만큼을 목표로 배분해 주 단위 수량을 얻고, 남는 돈으로 한 주씩 더해
    // '목표 비중과의 편차 합'이 가장 작아지는 조합까지 다듬는다(넘겨서 사는 게 더 가까우면 넘겨 산다).
function rbPlan(m, deposit) {
const V = m.total + deposit;
const budget = m.cash + deposit;
const rows = m.items.map(x => ({ ...x, targetVal: V * x.target / 100, post: x.evlt, buyQty: 0, buyAmt: 0 }));
const defs = rows.map(r => Math.max(0, r.targetVal - r.evlt));
const sumDef = defs.reduce((a, b) => a + b, 0);
const want = (sumDef > budget && sumDef > 0) ? defs.map(d => d * budget / sumDef) : defs;
rows.forEach((r, i) => { r.buyQty = r.price > 0 ? Math.floor(want[i] / r.price) : 0; });
let rem = budget - rows.reduce((a, r) => a + r.buyQty * r.price, 0);
const devOf = qs => rows.reduce((a, r, i) => a + Math.abs(V ? ((r.evlt + qs[i] * r.price) / V) * 100 - r.target : 0), 0);
const qs = rows.map(r => r.buyQty);
let cur = devOf(qs);
for (let guard = 0; guard < 2000; guard++) {
let best = -1, bestD = cur - 1e-9;
rows.forEach((r, i) => {
if (r.price <= 0 || r.price > rem) return;
qs[i] += 1;
const d = devOf(qs);
qs[i] -= 1;
if (d < bestD) { bestD = d; best = i; }
});
if (best < 0) break;
qs[best] += 1;
rem -= rows[best].price;
cur = bestD;
}
rows.forEach((r, i) => {
r.buyQty = qs[i];
r.buyAmt = r.buyQty * r.price;
r.post = r.evlt + r.buyAmt;
r.postPct = V ? (r.post / V) * 100 : 0;
});
const totalBuy = rows.reduce((a, r) => a + r.buyAmt, 0);
return { V, budget, rows, totalBuy, rem: budget - totalBuy };
}

function rbDpsOf(code, name) {
const c = String(code || "").trim(), n = String(name || "").trim();
const it = dividendItems().find(x => String(x.code || "").trim() === c)
|| dividendItems().find(x => String(x.name || "").trim() === n);
const live = it && it.pays === true ? Number(it.dps_ttm || 0) : 0;
return live > 0 ? live : Number(RB_DIV_REF[c] || 0);
}

    // 매수 전(지금 보유) vs 매수 후(보유 + 추가 매수) — 연 배당 · 월 평균 · 배당률 · YoC
    // 종목별 금액을 먼저 1원 단위로 확정하고 그 합을 총액으로 쓴다(행의 합과 총액이 어긋나지 않게).
function rbDivModel(plan) {
const rows = plan.rows.map(r => ({ ...r, dps: rbDpsOf(r.code, r.name) }));
let bA = 0, aA = 0, bV = 0, aV = 0, bC = 0, aC = 0;
rows.forEach(r => {
const q = r.qty + r.buyQty;
r.divBefore = Math.round(r.dps * r.qty);
r.divAfter = Math.round(r.dps * q);
r.divAdd = r.divAfter - r.divBefore;
bA += r.divBefore; aA += r.divAfter;
bV += r.price * r.qty; aV += r.price * q;
bC += r.avg * r.qty; aC += r.avg * r.qty + r.price * r.buyQty;
});
const rate = (num, den) => (den > 0 ? (num / den) * 100 : null);
return {
rows,
before: { annual: bA, monthly: Math.round(bA / 12), value: bV, cost: bC, mkt: rate(bA, bV), yoc: rate(bA, bC) },
after: { annual: aA, monthly: Math.round(aA / 12), value: aV, cost: aC, mkt: rate(aA, aV), yoc: rate(aA, aC) },
};
}

function rbWonDelta(v) {
const n = Math.round(Number(v) || 0);
return n === 0 ? "—" : (n > 0 ? "+" : "−") + Math.abs(n).toLocaleString() + "원";
}
function rbPctpDelta(v) {
if (v == null || !isFinite(v)) return "—";
const n = Math.round(v * 100) / 100;
return n === 0 ? "—" : (n > 0 ? "+" : "−") + Math.abs(n).toFixed(2) + "%p";
}
function rbPctText(v) { return (v == null || !isFinite(v)) ? "—" : v.toFixed(2) + "%"; }
    // ── 현재가 · 현재 배당률 — 목표표·계산기·종목별 배당이 모두 같은 표기를 쓴다 ─────────
    // 배당률 = (최근 12개월 주당 분배금 ÷ 현재가) × 100 — 배당 변화 표의 '시가 배당률'과 같은 식.
    // 배당률이 보이면 '낮다 → 투입금을 더 넣자'는 판단을 입금액을 넣기 전에 할 수 있다.
function rbYieldOf(r) {
const dps = Number(r && r.dps != null ? r.dps : rbDpsOf(r && r.code, r && r.name)) || 0;
const px = Number(r && r.price) || 0;
return (px > 0 && dps > 0) ? (dps / px) * 100 : null;
}
function rbPxText(r) { return (Number(r && r.price) || 0) > 0 ? wonText(r.price) : "시세 대기"; }
    // code → 마지막으로 그린 가격 — 바뀐 칸만 번쩍이게
function rbPxYieldHtml(r) {
const y = rbYieldOf(r);
const px = Number(r && r.price) || 0;
const prev = r && r.code ? RB_LAST_PX[r.code] : null;
const tick = (px > 0 && prev != null && prev !== px) ? (px > prev ? " is-up" : " is-down") : "";
if (r && r.code && px > 0) RB_LAST_PX[r.code] = px;
const pct = (r && r.pct != null && Number.isFinite(Number(r.pct))) ? Number(r.pct) : null;
return `<span class="rb-px${tick}">${rbPxText(r)}</span>`
+ (pct == null ? "" : `<i class="rb-pxp ${pct > 0 ? "up" : pct < 0 ? "down" : "flat"}">${pct > 0 ? "+" : ""}${pct.toFixed(2)}%</i>`)
+ (y == null ? "" : `<i class="rb-pxsep">·</i><span class="rb-yld">배당 ${y.toFixed(2)}%</span>`);
}
    // 표에 보이는 값과 증가폭이 서로 맞아떨어져야 한다 — 표시값(소수 둘째 자리)에서 뺄셈한다.
function rb2(v) { return Math.round(Number(v) * 100) / 100; }
function rbPct1(v) {
const s = Math.abs(Number(v) || 0).toFixed(1);
const parts = s.split(".");
return parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "." + parts[1];
}

    // 한 행 = 지표 하나 — 매수 전은 옅게, 매수 후는 진하게, 오른폭은 오른쪽에.
    // 배당 변화·물타기 두 블록이 같은 컴포넌트를 쓴다.
function rbChgRow(k, bTxt, aTxt, dTxt, dSub, mod) {
const up = String(dTxt).charAt(0) === "+";
return `<div class="rb-chg-row${mod || ""}">
          <span class="rb-chg-k">${k}</span>
          <span class="rb-chg-v"><span class="b">${bTxt}</span><i>→</i><span class="a">${aTxt}</span></span>
          <span class="rb-chg-d${up ? " on" : ""}"><b>${dTxt}</b>${dSub ? `<em>${dSub}</em>` : ""}</span>
        </div>`;
}
    // 수익률(%): 반올림해서 0이 되면 '-0.00%' 대신 '0.00%'
function rbPctSigned(v) {
if (v == null || !isFinite(v)) return "—";
const n = rb2(v);
return (n === 0 ? "0.00" : n.toFixed(2)) + "%";
}

    // ── 물타기: 이번 매수가 평단과 평가수익률을 어떻게 바꾸는지 ─────────────────
    // 추가 매수는 현재가 매수라 기존 평가손익은 그대로고, 매입 원금만 커져 수익률(%)이 희석된다.
    // 신규 종목(0주)은 현재가로 새로 사므로 수익률 0.00%의 손익이 더해진다.
function rbPosModel(plan) {
const rows = plan.rows.map(r => {
const q = r.qty + r.buyQty;
const avgAfter = q > 0 ? (r.avg * r.qty + r.price * r.buyQty) / q : 0;
return {
...r, q, avgAfter,
rtBefore: (r.qty > 0 && r.avg > 0) ? ((r.price - r.avg) / r.avg) * 100 : null,
rtAfter: (q > 0 && avgAfter > 0) ? ((r.price - avgAfter) / avgAfter) * 100 : null,
isNew: r.qty === 0 && r.buyQty > 0,
};
});
const costB = rows.reduce((s, r) => s + r.avg * r.qty, 0);
const valB = rows.reduce((s, r) => s + r.price * r.qty, 0);
const buy = rows.reduce((s, r) => s + r.price * r.buyQty, 0);
const costA = costB + buy, valA = valB + buy;
const rate = (v, c) => (c > 0 ? ((v - c) / c) * 100 : null);
return {
rows,
before: { cost: costB, value: valB, pl: valB - costB, rt: rate(valB, costB) },
after: { cost: costA, value: valA, pl: valA - costA, rt: rate(valA, costA) },
};
}

function rbPosHtml(plan) {
const d = rbPosModel(plan);
const b = d.before, a = d.after;
const rtB = b.rt == null ? null : rb2(b.rt);
const rtA = a.rt == null ? null : rb2(a.rt);
const dRt = (rtB == null || rtA == null) ? null : rtA - rtB;
      // 한 주도 없고 이번에도 안 사는 종목은 목록에서 뺀다(평단 0원 · — 오류 같은 줄이 생긴다).
const shown = d.rows.filter(r => r.qty > 0 || r.buyQty > 0);
const rowsHtml = shown.map(r => {
let avgTxt, rtTxt;
if (r.isNew) {
avgTxt = `평단 ${wonText(r.price)}`;
rtTxt = `<b class="after">0.00%</b>`;
} else if (r.buyQty > 0) {
avgTxt = `평단 ${wonText(r.avg)}<i>→</i><b>${wonText(Math.round(r.avgAfter))}</b>`;
rtTxt = `<b>${rbPctSigned(r.rtBefore)}</b><i>→</i><b class="after">${rbPctSigned(r.rtAfter)}</b>`;
} else {
avgTxt = `평단 ${wonText(r.avg)}`;
rtTxt = `<b>${rbPctSigned(r.rtBefore)}</b>`;
}
return `<div class="rb-pos-row">
            <span class="rb-pos-nm"><i class="rb-dot" style="background:${r.color}"></i><span class="rb-pos-short">${escHtml(r.short)}</span>${r.isNew ? `<span class="rb-pos-new">신규</span>` : ""}</span>
            <span class="rb-pos-avg">${avgTxt}</span>
            <span class="rb-pos-rt">${rtTxt}</span>
          </div>`;
}).join("");
const hint = plan.totalBuy <= 0
? `<div class="rb-div-hint">${rbDeposit > 0
          ? "이 금액으로는 1주도 살 수 없습니다 — 조금만 더 넣으면 평단·수익률이 바뀝니다."
          : "입금액을 입력하면 매수 후 평단과 수익률이 바로 계산됩니다."}</div>`
: "";
return `<div class="rb-div-head"><span class="rb-div-title">물타기 · 수익률 변화</span><span class="rb-div-flag">예상</span></div>
        ${rbChgRow("평가수익률", rbPctSigned(rtB), rbPctSigned(rtA), rbPctpDelta(dRt), "", " is-lead")}
        ${rbChgRow("총 매입금액", wonText(b.cost), wonText(a.cost), rbWonDelta(a.cost - b.cost))}
        ${rbChgRow("평가손익<i class=\"rb-chg-u\">현재가 기준</i>", wonText(b.pl), wonText(a.pl), rbWonDelta(a.pl - b.pl), rbWonDelta(a.pl - b.pl) === "—" ? "손익 그대로" : "", " is-last")}
        <div class="rb-break">
          <div class="rb-break-head"><span>종목별 평단 · 수익률</span><span class="muted">매수 후 · 예상</span></div>
          ${rowsHtml}
        </div>${hint}
        <div class="rb-div-note">평단은 매입단가 기준이며 수수료·세금은 넣지 않았습니다. 추가 매수는 현재가로 사므로 이미 있는 평가손익은 그대로이고, 총 매입금액이 커진 만큼 수익률(%)만 낮아집니다(물타기). 신규 종목은 현재가 매수라 0.00%로 넣었습니다.</div>`;
}

    // 보이는 그대로의 '배당 변화' — 매수 전 → 매수 후 · 증가액 · 배당률 변화
function rbDivHtml(plan) {
const d = rbDivModel(plan);
const b = d.before, a = d.after;
const dA = a.annual - b.annual;
const dM = a.monthly - b.monthly;
const dRate = b.annual > 0 ? (dA / b.annual) * 100 : null;
const dMkt = (b.mkt == null || a.mkt == null) ? null : rb2(a.mkt) - rb2(b.mkt);
const dYoc = (b.yoc == null || a.yoc == null) ? null : rb2(a.yoc) - rb2(b.yoc);
const chg = rbChgRow;
      // 보유 0주·입금 0원이어도 세 종목을 모두 보여준다 — 배당률을 먼저 보고 입금액을 정할 수 있게.
const per = d.rows;
const perHtml = per.length ? `<div class="rb-break">
          <div class="rb-break-head"><span>종목별 연 배당</span><span class="muted">매수 후 · 증가</span></div>
          <div class="rb-break-bar">${per.filter(r => r.divAfter > 0).map(r => `<i style="width:${(a.annual > 0 ? (r.divAfter / a.annual) * 100 : 0).toFixed(2)}%;background:${r.color}"></i>`).join("")}</div>
          <div class="rb-per-head"><span></span><span></span><span>배당률</span><span>연 배당</span><span>증가</span></div>
          ${per.map(r => `<div class="rb-per-row"><i class="rb-dot" style="background:${r.color}"></i><span class="rb-per-nm">${escHtml(r.short)}</span><span class="rb-per-y">${rbPctText(rbYieldOf(r))}</span><span class="rb-per-v">${wonText(r.divAfter)}</span><span class="rb-per-d${r.divAdd > 0 ? "" : " off"}">${rbWonDelta(r.divAdd)}</span></div>`).join("")}
        </div>` : "";
const hint = plan.totalBuy <= 0
? `<div class="rb-div-hint">${rbDeposit > 0
          ? "이 금액으로는 1주도 살 수 없습니다 — 조금만 더 넣으면 배당이 늘어납니다."
          : "입금액을 입력하면 매수 후 배당이 바로 계산됩니다."}</div>`
: "";
return `<div class="rb-div-head"><span class="rb-div-title">배당 변화</span><span class="rb-div-flag">예상 · 세전</span></div>
        ${chg("예상 연 배당금", wonText(b.annual), wonText(a.annual), rbWonDelta(dA), dA === 0 ? "" : (b.annual > 0 ? `${dA > 0 ? "+" : "−"}${rbPct1(dRate)}%` : "신규"), " is-lead")}
        ${chg("월 평균 배당금", wonText(b.monthly), wonText(a.monthly), rbWonDelta(dM))}
        ${chg("시가 배당률<i class=\"rb-chg-u\">평가금액 기준</i>", rbPctText(b.mkt), rbPctText(a.mkt), rbPctpDelta(dMkt))}
        ${chg("원금 대비 배당률<i class=\"rb-chg-u\">YoC</i>", rbPctText(b.yoc), rbPctText(a.yoc), rbPctpDelta(dYoc), "", " is-last")}
        ${perHtml}${hint}
        <div class="rb-div-note">연 배당은 최근 12개월 주당 분배금 × 수량(세전 100%)입니다. 원금 대비(YoC)는 평균 매입단가 기준이고 이번 매수분은 현재가로 넣었습니다. 토스 연금저축은 받을 때 과세이연(인출 시 3.3~5.5%)이며 실제 분배금은 회차마다 달라질 수 있습니다.</div>`;
}

function rbSyncChips() {
document.querySelectorAll(".rb-chip[data-amt]").forEach(b => {
b.classList.toggle("active", Number(b.dataset.amt) === rbDeposit && rbDeposit > 0);
});
}

function setRbDeposit(v, btn) {
rbDeposit = Math.max(0, Math.round(Number(v) || 0));
const input = document.getElementById("rbDeposit");
if (input) input.value = rbDeposit ? String(rbDeposit) : "";
rbSyncChips();
renderRebalance();
}

function onRbInput(el) {
rbDeposit = Math.max(0, Math.round(Number(el.value) || 0));
rbSyncChips();
renderRebalance();
}

function renderRebalance() {
      // v18 — 이 카드는 '토스 연금' 탭의 리밸런싱 허브 안에서만 보인다(카드가 스스로 숨기지 않는다).
const card = document.getElementById("rebalCard");
if (!card || card.hidden) return;
const barsEl = document.getElementById("rbBars");
const tableEl = document.getElementById("rbTable");
const calcEl = document.getElementById("rbCalc");
const sumEl = document.getElementById("rbSum");
const metaEl = document.getElementById("rbMeta");
const noteEl = document.getElementById("rbNote");
const m = rbModel();
if (!m) {
if (barsEl) barsEl.innerHTML = `<div class="rb-empty">목표 배분 파일을 불러오지 못했습니다 · target_portfolio.json</div>`;
["rbTable", "rbCalc", "rbSum", "rbPos", "rbDiv", "rbNote"].forEach(id => { const el = document.getElementById(id); if (el) el.innerHTML = ""; });
return;
}
if (metaEl) metaEl.innerHTML = `목표 ${m.items.map(x => x.target).join(" : ")}`
+ (m.items.some(x => x.live) ? ` <span class="rb-live"><i></i>실시간 5초</span>` : "");

      // 현재 · 목표 비중 막대 (같은 색, 현재는 진하게 / 목표는 옅게)
const curPct = m.items.map(x => m.total ? (x.evlt / m.total) * 100 : 0);
const barLine = (label, pcts, cls) => `<div class="rb-barline"><span class="rb-bark">${label}</span><span class="rb-bar ${cls}">`
+ m.items.map((x, i) => `<i style="width:${pcts[i] > 0 ? Math.max(1.4, pcts[i]).toFixed(2) : 0}%;background:${x.color}"></i>`).join("")
+ `</span></div>`;
if (barsEl) barsEl.innerHTML = barLine("현재", curPct, "") + barLine("목표", m.items.map(x => x.target), "is-target");

      // 종목별 현재 vs 목표 (괴리 %p)
if (tableEl) {
tableEl.innerHTML = `<div class="rb-row rb-head"><span>종목 · 목표</span><span>현재</span><span>목표</span><span>괴리</span></div>`
+ m.items.map((x, i) => {
const gap = curPct[i] - x.target;
const cls = gap > 0.05 ? "over" : gap < -0.05 ? "under" : "";
return `<div class="rb-row">
              <div class="rb-name"><i class="rb-dot" style="background:${x.color}"></i><span class="rb-nm">${escHtml(x.name)}</span><span class="rb-id"><span class="rb-code">${escHtml(x.code)}</span><i class="rb-pxsep">·</i>${rbPxYieldHtml(x)}</span></div>
              <div class="rb-num">${curPct[i].toFixed(1)}%</div>
              <div class="rb-num muted">${x.target}%</div>
              <div class="rb-gap ${cls}">${gap > 0 ? "+" : ""}${gap.toFixed(1)}%p</div>
            </div>`;
}).join("");
}

      // 추가 입금 → 종목별 매수 계획: 보유 몇 주 → 몇 주 더 사서 → 몇 주가 되는지
const plan = rbPlan(m, rbDeposit);
const flowEl = document.getElementById("rbFlow");
const haveAll = plan.rows.reduce((a, r) => a + r.qty, 0);
const buyAll = plan.rows.reduce((a, r) => a + r.buyQty, 0);
if (flowEl) {
        // 합계 한 줄 — 행을 읽지 않아도 '몇 주 있고, 몇 주 더 사서, 몇 주가 되는지'가 바로 보이게.
flowEl.innerHTML = `<span><span class="k">보유</span> <b>${haveAll}주</b></span>`
+ `<i class="ar">→</i>`
+ `<span><span class="k">추가 매수</span> <b class="${buyAll ? "on" : ""}">${buyAll ? "+" + buyAll + "주" : "없음"}</b></span>`
+ `<i class="ar">→</i>`
+ `<span><span class="k">매수 후</span> <b>${haveAll + buyAll}주</b></span>`;
}
if (calcEl) {
calcEl.innerHTML = `<div class="rb-row rb-head"><span>종목</span><span>보유</span><span>추가 매수</span><span class="rb-amt">예상 금액</span><span>매수 후</span></div>`
+ plan.rows.map(r => {
const after = r.qty + r.buyQty;
return `<div class="rb-row rb-buy">
              <div class="rb-name"><i class="rb-dot" style="background:${r.color}"></i><span class="rb-nm">${escHtml(r.short)}</span><span class="rb-code">${rbPxYieldHtml(r)}</span></div>
              <div class="rb-stat rb-have"><span class="rb-k">보유</span><span class="rb-v">${r.qty}주</span></div>
              <div class="rb-stat rb-add"><span class="rb-k">추가 매수</span><span class="rb-v${r.buyQty ? "" : " off"}">${r.buyQty ? "+" + r.buyQty + "주" : "없음"}</span></div>
              <div class="rb-stat rb-amt"><span class="rb-k">예상 금액</span><span class="rb-v">${r.buyQty ? wonText(r.buyAmt) : "—"}</span></div>
              <div class="rb-stat rb-after"><span class="rb-k">매수 후</span><span class="rb-v"><b>${after}주</b><em>· ${r.postPct.toFixed(1)}%</em></span></div>
            </div>`;
}).join("");
}
if (sumEl) {
sumEl.innerHTML = `<div><span class="k">예상 매수 합계</span><span class="v accent">${wonText(plan.totalBuy)}</span></div>
          <div class="u-text-align-center"><span class="k">입금 후 예수금</span><span class="v">${wonText(plan.rem)}</span></div>
          <div class="u-text-align-right"><span class="k">지금 예수금</span><span class="v">${wonText(m.cash)}</span></div>`;
}
      // ── 물타기(평단·수익률) → 배당 변화 순서로, 둘 다 '예상' ─────────
const posEl = document.getElementById("rbPos");
if (posEl) posEl.innerHTML = rbPosHtml(plan);
const divEl = document.getElementById("rbDiv");
if (divEl) divEl.innerHTML = rbDivHtml(plan);
if (noteEl) {
const liveN = m.items.filter(x => x.live).length;
const updated = liveN
? ` · 현재가 실시간(5초) ${QT.lastTick ? qtClock(QT.lastTick) : ""} 갱신 · ${liveN}/${m.items.length}종목`
: (tossTarget.updated_at ? ` · 현재가 ${escHtml(tossTarget.updated_at)} 갱신` : "");
const otherTxt = m.other.length ? ` 목표에 없는 보유 ${escHtml(m.other.map(s => s.name).join(", "))}(${wonText(m.otherVal)})는 비중에서 뺐습니다.` : "";
noteEl.innerHTML = `‘추가 매수’는 지금 보유한 수량에 더해 이번 입금으로 사는 수량, ‘매수 후’는 그 결과(보유 + 추가 매수)입니다. 현재 비중은 종목 평가금액 + 예수금 기준입니다${updated}. 입금액을 예수금과 합쳐 1주 단위로 목표 비중에 가장 가깝게(편차 합 최소) 배분하므로, 주당 가격 때문에 목표와 약간 어긋날 수 있습니다.${otherTxt}`;
}
rbSyncChips();
}

function spotBoot() {
try {
const o = JSON.parse(MC.store.get(SPOT_KEY) || "{}") || {};
["stop", "isaLimit", "isaOpen", "penRate", "lev", "seed", "side", "cur"].forEach(k => {
if (o[k] !== undefined && o[k] !== null && o[k] !== "") SPOT[k] = o[k];
});
} catch (e) { MC.warn("portfolio-deep.js:2677 spotBoot", e); }
SPOT.stop = spotClamp(Number(SPOT.stop) || -7, -50, -0.5);
SPOT.isaLimit = Number(SPOT.isaLimit) === 4000000 ? 4000000 : 2000000;
SPOT.penRate = Number(SPOT.penRate) === 16.5 ? 16.5 : 13.2;
SPOT.lev = spotClamp(Number(SPOT.lev) || 10, 5, 50);
SPOT.seed = Math.max(0, Number(SPOT.seed) || 0);
SPOT.side = SPOT.side === "short" ? "short" : "long";
SPOT.cur = SPOT.cur === "usd" ? "usd" : "krw";
}
function spotSave() {
try {
MC.store.set(SPOT_KEY, JSON.stringify({
stop: SPOT.stop, isaLimit: SPOT.isaLimit, isaOpen: SPOT.isaOpen, penRate: SPOT.penRate,
lev: SPOT.lev, seed: SPOT.seed, side: SPOT.side, cur: SPOT.cur,
}));
} catch (e) { MC.warn("portfolio-deep.js:2692 spotSave", e); }
}
function spotNum(v) {
const n = Number(String(v == null ? "" : v).replace(/[^0-9.eE+\-]/g, ""));
return Number.isFinite(n) ? n : 0;
}
function spotWon(v) { return Math.round(Number(v) || 0).toLocaleString() + "원"; }
    // 미래에셋 보드의 원화/달러 전환 — 환율이 없으면 원화로 그대로 보여준다
function spotMoney(v) {
const n = Number(v) || 0;
if (SPOT.cur !== "usd") return spotWon(n);
const fx = qtFxRate();
if (!(fx > 0)) return spotWon(n);
return (n < 0 ? "-" : "") + "$" + Math.round(Math.abs(n) / fx).toLocaleString("en-US");
}
function spotPct1(v) { return (v > 0 ? "+" : "") + Number(v).toFixed(1) + "%"; }
function spotWD(d) { return ["일", "월", "화", "수", "목", "금", "토"][d.getDay()]; }

function spotRender() {
const board = document.getElementById("spotBoard");
if (!board || !payload) return;
const key = currentAcct;
const show = ["kiwoom", "isa", "toss", "mirae", "okx"].indexOf(key) >= 0;
board.style.display = show ? "" : "none";
      // 데스크톱 그리드에서 스포트라이트 줄(2행)을 통째로 접거나 편다 — 빈 줄이 남지 않게
const pv = document.getElementById("portfolioView");
if (pv) pv.classList.toggle("spot-on", show);
if (!show) { SPOT.key = ""; return; }
board.dataset.spot = key;
board.querySelectorAll(".spot-pane").forEach(p => { p.hidden = p.dataset.pane !== key; });
if (key === "kiwoom") spotKw();
else if (key === "isa") spotIsa();
else if (key === "toss") spotToss();
else if (key === "mirae") spotMirae();
else spotOkx();
SPOT.key = key;
}

    // ── ① 키움 일반: 젠포트 목표/손절 게이지 + 단타 성적 ─────────────
function spotGpTargets() {
const gp = (typeof genportLive !== "undefined" && genportLive && genportLive.genport) ? genportLive.genport : null;
const out = {};
if (!gp) return out;
const grab = list => (Array.isArray(list) ? list : []).forEach(r => {
if (!r) return;
const nm = qtNorm(r["종목명"]);
if (!nm) return;
const t = spotNum(r["목표가(원)"]);
if (t > 0) out[nm] = t;
});
grab(gp.holdings); grab(gp.buy_targets); grab(gp.sell_targets);
return out;
}
function spotKwStats() {
if (SPOT.kwCache && SPOT.kwCacheAt === (payload.updated_at || "")) return SPOT.kwCache;
const series = buildRealizedSeries("kiwoom");
const realized = series.length ? Math.round(series[series.length - 1].cum) : 0;
const sells = (payload.trades || []).filter(t => t.source === "키움" && t.side === "매도" && Number(t.pnl || 0) !== 0);
const wins = sells.filter(t => Number(t.pnl) > 0).length;
const hold = avgHoldDays("kiwoom");
SPOT.kwCache = { realized, sells: sells.length, wins, days: hold.days };
SPOT.kwCacheAt = payload.updated_at || "";
return SPOT.kwCache;
}
    // 다음 매매 예정일 — 젠포트 기준일이 남아 있으면 그 날, 아니면 다음 평일 09:00
function spotNextTrade() {
const gp = (typeof genportLive !== "undefined" && genportLive && genportLive.genport) ? genportLive.genport : null;
const raw = gp && gp.target_date ? String(gp.target_date).replace(/\./g, "-") : "";
const gpDate = /^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : "";
const now = new Date();
let d = gpDate ? new Date(gpDate + "T09:00:00") : null;
if (!d || !Number.isFinite(d.getTime()) || d <= now) {
d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const weekday = d.getDay() >= 1 && d.getDay() <= 5;
if (!(weekday && now.getHours() < 9)) d.setDate(d.getDate() + 1);
d.setHours(9, 0, 0, 0);
}
while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);
return { when: d, gpDate };// gpDate = 젠포트가 마지막으로 준 기준일(지났는지 화면에서 밝힌다)
}
function spotKw() {
const kw = (payload.latest || {}).kiwoom || {};
const stocks = Array.isArray(kw.stocks) ? kw.stocks : [];
const tgts = spotGpTargets();
const stopPct = spotClamp(Number(SPOT.stop) || -7, -50, -0.5);
const box = document.getElementById("spKwGauge");
const sig = stocks.map(s => s.name).join("|") + "|" + stopPct;
if (box && box.dataset.sig !== sig) {
box.innerHTML = stocks.length
? stocks.map(s => {
const t = tgts[qtNorm(s.name)] || 0;
return `<div class="sg" data-name="${escHtml(s.name)}">
              <div class="sg-row"><span class="sg-name">${escHtml(s.name)}<em>${Number(s.qty || 0).toLocaleString()}주</em></span><span class="sg-rt" data-rt>—</span></div>
              <div class="sg-track"><i class="sg-fill" data-fill></i><i class="sg-zero"></i><i class="sg-pin" data-pin></i></div>
              <div class="sg-scale"><span>${spotPct1(stopPct)} 손절</span><span class="mid" data-mid>0%</span><span data-tgt>${t > 0 ? "목표 " + Math.round(t).toLocaleString() + "원" : "목표 미설정"}</span></div>
            </div>`;
}).join("")
: `<div class="spot-empty">보유 종목 없음 · 전량 현금</div>`;
box.dataset.sig = sig;
}
if (box) stocks.forEach(s => {
const row = Array.prototype.find.call(box.children, el => el.dataset && el.dataset.name === s.name);
if (!row) return;
const avg = Number(s.avg) || 0, cur = Number(s.cur) || 0;
const rt = avg > 0 ? (cur / avg - 1) * 100 : 0;
const t = tgts[qtNorm(s.name)] || 0;
const tgtPct = t > 0 && avg > 0 ? (t / avg - 1) * 100 : 0;
const right = tgtPct !== 0 ? tgtPct : Math.abs(stopPct);
const span = right - stopPct || 1;
const zero = spotClamp(((0 - stopPct) / span) * 100, 0, 100);
const pos = spotClamp(((rt - stopPct) / span) * 100, 0, 100);
const rtEl = row.querySelector("[data-rt]"), pin = row.querySelector("[data-pin]");
const fill = row.querySelector("[data-fill]"), zeroEl = row.querySelector(".sg-zero");
const midEl = row.querySelector("[data-mid]"), tgtEl = row.querySelector("[data-tgt]");
if (rtEl) { rtEl.textContent = spotPct1(rt); rtEl.className = "sg-rt " + (rt > 0 ? "c-up" : rt < 0 ? "c-down" : ""); }
if (pin) pin.style.left = spotClamp(pos, 1.2, 98.8).toFixed(2) + "%";
if (fill) fill.style.width = pos.toFixed(2) + "%";
if (zeroEl) zeroEl.style.left = zero.toFixed(2) + "%";
if (midEl) midEl.style.left = zero.toFixed(2) + "%";
if (tgtEl) tgtEl.textContent = t > 0 ? `목표 ${Math.round(t).toLocaleString()}원 · ${spotPct1(tgtPct)}` : "목표 미설정";
row.classList.toggle("is-alarm", rt <= stopPct);
row.classList.toggle("is-hit", tgtPct > 0 && rt >= tgtPct);
row.title = t > 0
? `평단 ${Math.round(avg).toLocaleString()}원 · 현재 ${Math.round(cur).toLocaleString()}원 · 젠포트 목표가 ${Math.round(t).toLocaleString()}원`
: `평단 ${Math.round(avg).toLocaleString()}원 · 현재 ${Math.round(cur).toLocaleString()}원 · 젠포트 목표가 없음`;
});

const st = spotKwStats();
const winRate = st.sells ? (st.wins / st.sells) * 100 : 0;
const kpis = document.getElementById("spKwKpis");
if (kpis) {
const unreal = Number(kw.tot_pl_krw || 0);
kpis.innerHTML = `
          <div class="sp-kpi"><span class="k">올해 실현손익</span><span class="v ${st.realized > 0 ? "c-up" : st.realized < 0 ? "c-down" : ""}">${fmtKrw(st.realized)}</span><span class="s">매도 ${st.sells}건 청산 기준</span></div>
          <div class="sp-kpi"><span class="k">매도 승률</span><span class="v">${winRate.toFixed(1)}%</span><span class="s">익절 ${st.wins}건 / 청산 ${st.sells}건</span></div>
          <div class="sp-kpi"><span class="k">평균 보유일</span><span class="v">${st.days === null ? "—" : st.days.toFixed(1) + "일"}</span><span class="s">매도 수량 FIFO 가중</span></div>
          <div class="sp-kpi"><span class="k">보유 평가손익</span><span class="v ${unreal > 0 ? "c-up" : unreal < 0 ? "c-down" : ""}">${fmtKrw(unreal)}</span><span class="s">${fmtPct(Number(kw.tot_prft_rt) || 0)} · ${stocks.length}종목</span></div>`;
}
const next = spotNextTrade();
const nextEl = document.getElementById("spKwNext");
if (nextEl) {
const when = `${next.when.getMonth() + 1}/${next.when.getDate()}(${spotWD(next.when)}) 09:00`;
nextEl.innerHTML = `<span class="k">다음 매매 예정</span><b>${when}</b> · 평일 장 시작 기준`
+ (next.gpDate ? `<span class="src">젠포트 마지막 기준일 ${next.gpDate.replace(/-/g, ".")}${next.when > new Date(next.gpDate + "T09:00:00") ? " · 지난 기준일이라 다음 평일로 계산" : ""}</span>` : "");
}
const stamp = document.getElementById("spKwStamp");
if (stamp) {
const gp = (typeof genportLive !== "undefined" && genportLive) ? genportLive : null;
const sync = gp && gp.updated_at ? String(gp.updated_at).slice(5, 16) : "";
const live = QT.lastOk && Date.now() - QT.lastOk < 20000;
stamp.className = "spot-tag " + (live ? "is-live" : "");
stamp.innerHTML = `<i></i>${live ? "주식 5초 시세" : "마지막 시세"}${sync ? " · 젠포트 " + escHtml(sync) : ""}`;
}
const foot = document.getElementById("spKwFoot");
if (foot) foot.innerHTML = `목표가는 젠포트 1.돈터치 v2.9가 준 값이고, 손절선(${spotPct1(stopPct)})은 위 칸에서 직접 바꾸는 내 설정값입니다. 실현손익·승률·보유일은 매매일지 체결 기준(입출금 제외)입니다.`;
const stopInput = document.getElementById("spKwStop");
if (stopInput && document.activeElement !== stopInput) stopInput.value = String(stopPct);
}

    // ── ② 키움 ISA: 비과세 한도 · 납입 한도 · 만기 D-Day ──────────────
function spotIsaMaturity(open) {
const d = new Date(String(open || "") + "T00:00:00");
if (!Number.isFinite(d.getTime())) return null;
const m = new Date(d.getFullYear() + 3, d.getMonth(), d.getDate());
const days = Math.ceil((m - new Date()) / 86400000);
return { date: m, days };
}
function spotIsa() {
const isa = (payload.latest || {}).kiwoom_isa || {};
const st = isaStatus();
const limit = Number(SPOT.isaLimit) || 2000000;
const series = buildRealizedSeries("isa");
const realized = series.length ? Math.round(series[series.length - 1].cum) : 0;
const unreal = Number(isa.tot_pl_krw || 0);
const gain = realized + unreal;                       // 만기 비과세 대상 = 계좌 전체 손익
const used = Math.max(0, gain);
const pct = limit ? spotClamp((used / limit) * 100, 0, 100) : 0;
const saving = Math.round(Math.min(used, limit) * 0.154);   // 일반계좌 배당·이자 15.4% 대비(비과세 한도까지만)
const errNote = st.kind === "error" ? "ISA 잔고 조회가 실패해 마지막 성공값도 없습니다 — 실현손익만 반영했습니다." : "";

document.querySelectorAll("#spotBoard .spot-seg [data-isa]").forEach(b => {
b.classList.toggle("on", Number(b.dataset.isa) === limit);
});
setText("spIsaCap", `한도 ${limit === 4000000 ? "400만" : "200만"}원 · ${pct.toFixed(1)}% 사용`);
const fill = document.getElementById("spIsaFill");
if (fill) fill.style.width = pct.toFixed(2) + "%";
setText("spIsaUsed", `순수익 ${fmtKrw(gain)}`);
setText("spIsaLimit", `한도 ${spotWon(limit)}`);
const kpis = document.getElementById("spIsaKpis");
if (kpis) kpis.className = "spot-kpis three";
if (kpis) kpis.innerHTML = `
        <div class="sp-kpi"><span class="k">계좌 전체 손익</span><span class="v ${gain > 0 ? "c-up" : gain < 0 ? "c-down" : ""}">${fmtKrw(gain)}</span><span class="s">실현 ${fmtKrw(realized)} · 평가 ${fmtKrw(unreal)}</span></div>
        <div class="sp-kpi"><span class="k">비과세 여력</span><span class="v">${spotWon(Math.max(0, limit - used))}</span><span class="s">${used > 0 ? spotWon(used) + " 소진" : "아직 소진 없음"}</span></div>
        <div class="sp-kpi"><span class="k">예상 절세</span><span class="v">${spotWon(saving)}</span><span class="s">${gain > limit ? "한도까지 15.4% · 초과분 9.9%" : "일반계좌 15.4% 과세 대비"}</span></div>`;
const foot = document.getElementById("spIsaFoot");
if (foot) foot.innerHTML = errNote
+ ` 비과세는 만기 때 계좌 전체 손익에 적용되고, 넘는 수익은 9.9% 분리과세됩니다. 일반계좌의 국내 상장주식 매매차익은 대주주가 아니면 비과세라, 절세 효과는 배당·이자·해외/펀드 수익에서 커집니다.`;

      // 연간 납입 한도 — 장부에 찍힌 올해 입금 합계
const year = String(new Date().getFullYear());
const rows = Array.isArray(payload.kw_transfers_isa) ? payload.kw_transfers_isa : [];
const dep = rows.filter(t => String(t.date || "").slice(0, 4) === year && t.kind === "입금").reduce((a, t) => a + (Number(t.krw) || 0), 0);
const wd = rows.filter(t => String(t.date || "").slice(0, 4) === year && t.kind === "출금").reduce((a, t) => a + (Number(t.krw) || 0), 0);
const depLimit = 20000000;
const depPct = spotClamp((dep / depLimit) * 100, 0, 100);
const depFill = document.getElementById("spIsaDepFill");
if (depFill) depFill.style.width = depPct.toFixed(2) + "%";
setText("spIsaDep", `${year}년 입금 ${spotWon(dep)}` + (wd > 0 ? ` · 출금 ${spotWon(wd)}` : ""));
setText("spIsaDepRest", `${spotWon(Math.max(0, depLimit - dep))} 여유`);

      // 개설일 — 미입력이면 장부 첫 기록을 참고값으로 넣어 두고 바꾸라고 안내한다
const first = rows.map(t => String(t.date || "")).filter(Boolean).sort()[0] || "";
const open = SPOT.isaOpen || first;
const dateIn = document.getElementById("spIsaDate");
if (dateIn && document.activeElement !== dateIn) dateIn.value = SPOT.isaOpen || first;
const mat = spotIsaMaturity(open);
const dday = document.getElementById("spIsaDday");
if (dday) {
if (!mat) {
dday.textContent = "개설일 입력";
} else {
const left = mat.days > 0 ? `D-${mat.days.toLocaleString()}` : mat.days === 0 ? "D-DAY" : `만기 ${Math.abs(mat.days).toLocaleString()}일 지남`;
dday.innerHTML = `${left}<small>만기 ${mat.date.getFullYear()}.${String(mat.date.getMonth() + 1).padStart(2, "0")}.${String(mat.date.getDate()).padStart(2, "0")}</small>`;
}
}
const dateNote = document.getElementById("spIsaDateNote");
if (dateNote) dateNote.innerHTML = SPOT.isaOpen
? `입력한 개설일 기준 · 의무가입 3년이 지나면 해지·연금계좌 이전이 가능합니다.`
: (first ? `아직 개설일을 넣지 않아 <b>장부 첫 기록(${first.replace(/-/g, ".")})</b>을 참고값으로 썼습니다. 실제 개설일로 바꿔 주세요.` : `개설일을 넣으면 3년 만기 D-Day가 계산됩니다.`);
}

    // ── ③ 토스 연금: 세액공제 한도 · 환급 · 50:35:15 괴리 ──────────────
function spotToss() {
const toss = (payload.latest || {}).toss || {};
const year = String(new Date().getFullYear());
const rows = Array.isArray(payload.toss_transfers) ? payload.toss_transfers : [];
const dep = rows.filter(t => String(t.date || "").slice(0, 4) === year && t.kind === "입금").reduce((a, t) => a + (Number(t.krw) || 0), 0);
const wd = rows.filter(t => String(t.date || "").slice(0, 4) === year && t.kind === "출금").reduce((a, t) => a + (Number(t.krw) || 0), 0);
const net = dep - wd;
const limit = 6000000;
const rate = Number(SPOT.penRate) || 13.2;
const refund = Math.round(Math.max(0, Math.min(net, limit)) * rate / 100);
const rest = Math.max(0, limit - net);
const extra = Math.round(rest * rate / 100);
const pct = spotClamp((Math.max(0, net) / limit) * 100, 0, 100);

document.querySelectorAll("#spotBoard .spot-seg [data-rate]").forEach(b => {
b.classList.toggle("on", Number(b.dataset.rate) === rate);
});
const fill = document.getElementById("spTossFill");
if (fill) fill.style.width = pct.toFixed(2) + "%";
setText("spTossNet", `${year}년 순입금 ${spotWon(net)}`);
setText("spTossRest", `${spotWon(rest)} 남음`);
const kpis = document.getElementById("spTossKpis");
if (kpis) kpis.className = "spot-kpis three";
if (kpis) kpis.innerHTML = `
        <div class="sp-kpi"><span class="k">예상 연말정산 환급</span><span class="v ${refund > 0 ? "c-up" : ""}">${spotWon(refund)}</span><span class="s">${rate}% · 납입 ${spotWon(Math.max(0, Math.min(net, limit)))}</span></div>
        <div class="sp-kpi"><span class="k">한도 채우면</span><span class="v">+${spotWon(extra)}</span><span class="s">${spotWon(rest)} 더 넣을 때</span></div>
        <div class="sp-kpi"><span class="k">연금저축 잔고</span><span class="v">${spotWon(toss.total_est_krw)}</span><span class="s">현금 ${spotWon(toss.cash_krw)} · ${(toss.stocks || []).length}종목</span></div>`;
const foot = document.getElementById("spTossFoot");
if (foot) foot.innerHTML = `세액공제 한도는 연금저축 600만원(IRP 합산 시 900만원)입니다. 실제 환급액은 총급여·결정세액에 따라 달라지고, 연금을 받을 때 3.3~5.5% 저율과세됩니다.`;

      // 50:35:15 — target_portfolio.json + 5초 시세
const tgt = (typeof tossTarget !== "undefined" && tossTarget) ? tossTarget : null;
const box = document.getElementById("spTossAlloc");
const byCode = {};
(toss.stocks || []).forEach(s => { byCode[String(s.code || "").trim()] = s; });
const items = (tgt && Array.isArray(tgt.items)) ? tgt.items : [];
let total = Number(toss.cash_krw || 0);
const calc = items.map(it => {
const h = byCode[String(it.code || "").trim()] || null;
const px = qtPxOf(it.code) || Number((h && h.cur) || 0) || Number(it.price || 0);
const val = h ? px * Number(h.qty || 0) : 0;
total += val;
return { short: it.short || it.name, target: Number(it.target_pct || 0), val };
});
calc.forEach(r => { r.cur = total ? (r.val / total) * 100 : 0; r.gap = r.target - r.cur; });
if (box) {
box.innerHTML = calc.length ? calc.map(r => `<div class="spot-trow">
            <span class="nm">${escHtml(r.short)}<em>목표 ${r.target}%</em></span>
            <span class="cur">${r.cur.toFixed(1)}%<span class="gap">${r.gap > 0 ? "+" : ""}${r.gap.toFixed(1)}%p</span></span>
            <span class="tgt">${spotWon(r.val)}</span>
          </div>`).join("") : `<div class="spot-empty">목표 배분 파일을 불러오지 못했습니다</div>`;
}
const metaEl = document.getElementById("spTossAllocMeta");
if (metaEl) metaEl.textContent = (tgt && tgt.set_name ? tgt.set_name : "윤종's") + " · 예수금 포함 비중";
const nextEl = document.getElementById("spTossNext");
if (nextEl) {
const worst = calc.slice().sort((a, b) => b.gap - a.gap)[0];
nextEl.innerHTML = worst && worst.gap > 0.05
? `<span class="k">다음 매수 우선</span><b>${escHtml(worst.short)}</b> · 목표보다 ${worst.gap.toFixed(1)}%p 부족<span class="src">추가 입금 계산기는 위 ‘윤종\'s 목표 배분’ 카드에서 금액을 넣으면 종목별 매수 수량까지 계산합니다.</span>`
: (calc.length ? `<span class="k">배열 상태</span>세 종목 모두 목표 ±0.3%p 안에 있습니다.` : "");
}
}

    // ── ④ 미래에셋: 양도세 250만 공제 · 실시간 환율 ──────────────────
function spotMirae() {
const mr = (payload.latest || {}).mirae || {};
const stocks = Array.isArray(mr.stocks) ? mr.stocks : [];
const idx = (QT.indices && QT.indices.USDKRW) ? QT.indices.USDKRW : null;
const fx = qtFxRate() || Number(mr.fx_rate || 0);
const base = 2500000;
      // 해외주식 양도차익 — 매도 기록이 들어오면 그 값, 없으면 0원(지어내지 않는다)
const gain = Number(mr.overseas_gain_krw || mr.taxable_gain_krw || 0);
const used = Math.max(0, gain);
const pct = spotClamp((used / base) * 100, 0, 100);
document.querySelectorAll("#spotBoard [data-cur]").forEach(b => b.classList.toggle("on", b.dataset.cur === SPOT.cur));
const fill = document.getElementById("spMiraeFill");
if (fill) fill.style.width = pct.toFixed(2) + "%";
setText("spMiraeGain", `양도차익 ${spotMoney(gain)}`);

      // 주가수익 vs 환차익 — 매입 환율(buy_fx/avg_usd)이 함께 온 종목만 나눌 수 있다
let pxProfit = null, fxProfit = null;
if (stocks.length && fx > 0) {
let ok = true, p = 0, f = 0;
stocks.forEach(s => {
const q = Number(s.qty) || 0;
const avgUsd = Number(s.avg_usd) || (Number(s.buy_fx) > 0 ? Number(s.avg) / Number(s.buy_fx) : 0);
const curUsd = Number(s.cur_usd) || (fx ? Number(s.cur) / fx : 0);
if (!(avgUsd > 0 && curUsd > 0)) { ok = false; return; }
p += (curUsd - avgUsd) * q * fx;
if (Number(s.buy_fx) > 0) f += avgUsd * q * (fx - Number(s.buy_fx));
});
if (ok) { pxProfit = Math.round(p); fxProfit = Math.round(f); }
}
const kpis = document.getElementById("spMiraeKpis");
if (kpis) kpis.innerHTML = `
        <div class="sp-kpi"><span class="k">양도차익</span><span class="v ${gain > 0 ? "c-up" : ""}">${spotMoney(gain)}</span><span class="s">${stocks.length ? "캡처 기준" : "매도 기록 없음"}</span></div>
        <div class="sp-kpi"><span class="k">기본공제 여력</span><span class="v">${spotMoney(base - used)}</span><span class="s">연 250만원</span></div>
        <div class="sp-kpi"><span class="k">주가수익</span><span class="v">${pxProfit === null ? "—" : spotMoney(pxProfit)}</span><span class="s">${pxProfit === null ? "캡처 후 분리 계산" : "달러 주가 변동분"}</span></div>
        <div class="sp-kpi"><span class="k">환차익</span><span class="v">${fxProfit === null ? "—" : spotMoney(fxProfit)}</span><span class="s">${fxProfit === null ? "매입 환율 필요" : "매입 환율 대비"}</span></div>`;
const tax = document.getElementById("spMiraeTax");
if (tax) tax.innerHTML = `
        <div><b>양도세</b><span>연 250만원 공제 후 22% (소득세 20% + 지방세 2%) — 공제를 넘는 해에는 다음 해 5월에 신고합니다.</span></div>
        <div><b>환율</b><span>해외주식 양도차익은 원화로 환산해 계산하므로 환율 상승분(환차익)도 양도차익에 포함됩니다.</span></div>`;
const tag = document.getElementById("spMiraeTag");
if (tag) {
const empty = !stocks.length && Number(mr.total_est_krw || 0) <= 0;
tag.className = "spot-tag" + (empty ? "" : " is-live");
tag.innerHTML = `<i></i>${empty ? "0원 · 첫 캡처 대기" : `${stocks.length}종목 · ${spotWon(mr.total_est_krw)}`}`;
}
const fxEl = document.getElementById("spMiraeFx");
if (fxEl) {
const v = idx && Number(idx.price) > 0 ? Number(idx.price) : fx;
fxEl.innerHTML = v > 0 ? `${v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}<i>원</i>` : `—<i>원</i>`;
const dEl = document.getElementById("spMiraeFxD");
if (dEl) {
const p = idx && Number.isFinite(Number(idx.pct)) ? Number(idx.pct) : null;
dEl.textContent = p === null ? "전일 대비 —" : `전일 ${p > 0 ? "+" : ""}${p.toFixed(2)}%`;
dEl.className = p > 0 ? "c-up" : p < 0 ? "c-down" : "";
}
}
const foot = document.getElementById("spMiraeFoot");
if (foot) foot.innerHTML = stocks.length
? `달러 현재가 × 실시간 환율로 원화 평가하고, 매입 환율이 함께 오면 주가수익과 환차익을 나눠 보여드립니다.`
: `미국주식 잔고 캡처가 들어오면 달러 현재가 × 실시간 환율로 평가하고, 매입 환율 대비 환차익과 주가수익을 자동으로 나눠 보여드립니다.`;
const sess = document.getElementById("spMiraeSess");
if (sess) {
const c = usSessionNow();
sess.innerHTML = `<span class="k">미국장</span><b>${c.weekend ? "주말 휴장" : escHtml(c.label)}</b> · ${escHtml(c.next || "")}`;
}
}

    // ── ⑤ OKX: 터틀오리 추세선 · DVOL/펀딩 · 시드 배율 계산기 ───────
function spotSim() {
const seed = Math.max(0, Number(SPOT.seed) || 0);
const lev = spotClamp(Number(SPOT.lev) || 10, 5, 50);
const side = SPOT.side === "short" ? "short" : "long";
const fx = qtFxRate();
const px = Number(MKT.last) || 0;
const size = seed * lev;
const dist = Math.max(0.1, (1 / lev - 0.004) * 100);   // 유지증거금률 0.4% 근사
const liq = px > 0 ? (side === "long" ? px * (1 - dist / 100) : px * (1 + dist / 100)) : 0;
const out = document.getElementById("spOkxSim");
if (out) out.innerHTML = `
        <div><span class="k">포지션 규모</span><span class="v">${spotWon(size)}</span><span class="s">${fx > 0 ? "≈ $" + Math.round(size / fx).toLocaleString() : "환율 확인 중"}</span></div>
        <div><span class="k">청산 거리</span><span class="v">${seed > 0 ? "−" + dist.toFixed(1) + "%" : "—"}</span><span class="s">${side === "long" ? "아래로" : "위로"} 그만큼</span></div>
        <div><span class="k">청산가</span><span class="v">${liq > 0 && seed > 0 ? "$" + Math.round(liq).toLocaleString() : seed > 0 ? "시세 확인 중" : "—"}</span><span class="s">${px > 0 ? "현재 $" + Math.round(px).toLocaleString() : ""}</span></div>`;
const warn = document.getElementById("spOkxWarn");
if (warn) {
if (seed <= 0) { warn.className = "sim-warn is-safe"; warn.textContent = "시드를 넣으면 포지션 규모와 청산 거리를 계산합니다."; }
else {
warn.className = "sim-warn" + (lev <= 10 ? " is-safe" : "");
warn.textContent = `1% 역행하면 시드의 ${lev.toFixed(0)}%(${spotWon(size / 100)})가 사라지고, ${dist.toFixed(1)}% 역행하면 전액 청산됩니다. 수수료·펀딩비 제외, 유지증거금률 0.4% 가정.`;
}
}
const levEl = document.getElementById("spOkxLevV");
if (levEl) levEl.textContent = lev.toFixed(0) + "x";
const range = document.getElementById("spOkxLev");
if (range && document.activeElement !== range) range.value = String(lev);
const seedIn = document.getElementById("spOkxSeed");
if (seedIn && document.activeElement !== seedIn) seedIn.value = seed ? String(seed) : "";
document.querySelectorAll("#spOkxSide [data-side]").forEach(b => b.classList.toggle("on", b.dataset.side === side));
document.querySelectorAll("#spotBoard .sim-chips [data-seed]").forEach(b => b.classList.toggle("on", Number(b.dataset.seed) === seed));
}
function spotOkx() {
const px = Number(MKT.last) || 0;
const ma = MKT.ma;
const above = [];
[15, 28, 38].forEach(n => {
const row = document.getElementById("spMa" + n);
const dEl = document.getElementById("spMa" + n + "D");
const pin = document.getElementById("spMa" + n + "Pin");
const pxEl = document.getElementById("spMa" + n + "Px");
if (!row || !dEl || !pin) return;
const v = ma ? Number(ma["ma" + n]) : 0;
if (!(v > 0) || !(px > 0)) {
dEl.textContent = "—"; dEl.className = "sg-rt";
pin.style.left = "50%";
if (pxEl) pxEl.textContent = MKT.maErr ? "일봉 재조회 중" : "계산 중";
return;
}
const gap = (px / v - 1) * 100;
pin.style.left = spotClamp((gap + 10) / 20 * 100, 2.5, 97.5).toFixed(2) + "%";
dEl.textContent = spotPct1(gap);
dEl.className = "sg-rt " + (gap > 0 ? "c-up" : gap < 0 ? "c-down" : "");
if (pxEl) pxEl.textContent = "MA $" + Math.round(v).toLocaleString();
row.classList.toggle("is-alarm", gap < 0);
row.classList.toggle("is-hit", gap >= 0);
if (px >= v) above.push(n);
});
const verdict = document.getElementById("spOkxVerdict");
if (verdict) {
if (!ma || !px) {
verdict.className = "spot-tag";
verdict.innerHTML = `<i></i>일봉 계산 중`;
} else {
const above38 = above.indexOf(38) >= 0;
const all = above.length === 3;
verdict.className = "spot-tag " + (above38 ? "is-live" : "is-warn");
verdict.innerHTML = `<i></i>${all ? "15·28·38일선 모두 위 · 추세" : above38 ? "38일선 위 · 돌파 유지" : "38일선 아래 · 관망"}`;
}
}
setText("spOkxBtcSub", px > 0 ? `BTC $${px.toLocaleString("en-US", { maximumFractionDigits: 1 })}` : "BTC 현물");
const foot = document.getElementById("spOkxLinesFoot");
if (foot) foot.innerHTML = ma
? `1일봉(UTC) 확정 종가 ${ma.asOf || "—"} 기준 · 현재가 <b>$${px ? Math.round(px).toLocaleString() : "—"}</b> · 세 선 아래면 신규 진입을 쉬는 터틀오리 규칙을 그대로 보여줍니다.`
: `OKX 1일봉(UTC) 확정 종가로 15·28·38일선을 계산합니다.`;
spotOkxFeedPaint();
spotSim();
spotLoadOkxFeed();
}
function spotOkxFeedPaint() {
const dEl = document.getElementById("spOkxDvol");
const dS = document.getElementById("spOkxDvolS");
if (dEl) {
dEl.textContent = SPOT.dvol === null ? "—" : Number(SPOT.dvol).toFixed(2);
if (dS) {
dS.textContent = SPOT.dvol === null
? (SPOT.dvolErr ? "조회 실패 · 재시도 중" : "불러오는 중")
: `24h ${SPOT.dvolChg > 0 ? "+" : ""}${Number(SPOT.dvolChg || 0).toFixed(2)} · Deribit`;
}
}
const fEl = document.getElementById("spOkxFund");
const fS = document.getElementById("spOkxFundS");
if (fEl) {
if (SPOT.fund === null) {
fEl.textContent = "—";
if (fS) fS.textContent = SPOT.fundErr ? "조회 실패 · 재시도 중" : "불러오는 중";
} else {
const p = Number(SPOT.fund) * 100;
const annual = Number(SPOT.fund) * (365 * 24 / Math.max(1, Number(SPOT.fundInterval) || 8)) * 100;
fEl.textContent = (p > 0 ? "+" : "") + p.toFixed(4) + "%";
fEl.className = "v";
const when = SPOT.fundNext ? new Date(SPOT.fundNext) : null;
const hhmm = when && Number.isFinite(when.getTime())
? String(when.getHours()).padStart(2, "0") + ":" + String(when.getMinutes()).padStart(2, "0") : "";
if (fS) fS.textContent = "연 " + (annual > 0 ? "+" : "") + annual.toFixed(1) + "% · " + SPOT.fundInterval + "h" + (hhmm ? " · 다음 " + hhmm : "");
}
}
      // 선물 OI — 24시간 변화율과 BTC 24h 방향을 같이 읽어 "신규 롱/숏 유입"을 가른다.
const oEl = document.getElementById("spOkxOi");
const oS = document.getElementById("spOkxOiS");
if (oEl) {
if (SPOT.oi === null) {
oEl.textContent = "—";
oEl.className = "v";
if (oS) oS.textContent = SPOT.oiErr ? "조회 실패 · 재시도 중" : "불러오는 중";
} else {
oEl.textContent = "$" + (SPOT.oi / 1000000000).toFixed(2) + "B";
oEl.className = "v";
const chg = Number(SPOT.oiChg) || 0;
const px = (MKT.last > 0 && MKT.open24h > 0) ? (MKT.last / MKT.open24h - 1) * 100 : null;
let state = "";
if (Number.isFinite(px) && Math.abs(chg) >= 0.3) {
if (chg > 0) state = px > 0 ? "신규 롱 유입" : "신규 숏 유입";
else state = px > 0 ? "숏 청산" : "롱 청산";
}
const span = Number(SPOT.oiSpanH) || 0;
const win = span >= 20 ? "24h" : span >= 0.5 ? (span >= 1 ? Math.round(span) + "h" : Math.round(span * 60) + "분") + " 동안" : "";
if (oS) oS.textContent = (win ? win + " " + (chg > 0 ? "+" : "") + chg.toFixed(1) + "%" : "24h 변화 수집 중") + (state ? " · " + state : "");
}
}
}

function spotOiRemember(v) {
const now = Date.now();
let arr = [];
try { arr = JSON.parse(MC.store.get(OI_KEY) || "[]") || []; } catch (e) { arr = []; }
if (!Array.isArray(arr)) arr = [];
arr = arr.filter(s => s && Number(s.v) > 0 && now - Number(s.t) < 27 * 3600000);
arr.push({ t: now, v: v });
try { MC.store.set(OI_KEY, JSON.stringify(arr.slice(-320))); } catch (e) { MC.warn("portfolio-deep.js:3194 spotOiRemember", e); }
const target = now - 24 * 3600000;
let base = null;
arr.forEach(s => { if (Number(s.t) <= target + 3600000) base = s; });   // 24시간 전에 가장 가까운 표본
if (!base) base = arr[0];
SPOT.oiChg = base && Number(base.v) > 0 ? (v / Number(base.v) - 1) * 100 : null;
SPOT.oiSpanH = base ? (now - Number(base.t)) / 3600000 : 0;
}
function spotLoadOkxFeed() {
const now = Date.now();
if (SPOT.feedBusy) return;
const gap = 60000;
const needDvol = now - SPOT.dvolAt > gap;
const needFund = now - SPOT.fundAt > gap;
const needOi = now - SPOT.oiAt > gap;
if (!needDvol && !needFund && !needOi) return;
SPOT.feedBusy = true;
const jobs = [];
if (needDvol) {
const end = now, start = now - 26 * 3600000;
jobs.push(MC.apiFetch(`https://www.deribit.com/api/v2/public/get_volatility_index_data?currency=BTC&start_timestamp=${Math.round(start)}&end_timestamp=${Math.round(end)}&resolution=3600`, { cache: "no-store" })
.then(r => r.ok ? r.json() : null)
.then(j => {
const rows = (j && j.result && Array.isArray(j.result.data)) ? j.result.data : [];
if (!rows.length) throw new Error("dvol empty");
const last = rows[rows.length - 1];
const t0 = Number(last[0]) - 86400000;
let prev = rows[0];
rows.forEach(x => { if (Number(x[0]) <= t0) prev = x; });
SPOT.dvol = Number(last[4]);
SPOT.dvolChg = Number(last[4]) - Number(prev[4]);
SPOT.dvolErr = "";
})
.catch(e => { SPOT.dvolErr = String((e && e.message) || e); })
.finally(() => { SPOT.dvolAt = Date.now(); }));
}
if (needFund) {
jobs.push(MC.apiFetch("https://www.okx.com/api/v5/public/funding-rate?instId=BTC-USDT-SWAP", { cache: "no-store" })
.then(r => r.ok ? r.json() : null)
.then(j => {
const d = (j && Array.isArray(j.data)) ? j.data[0] : null;
if (!d) throw new Error("funding empty");
SPOT.fund = Number(d.fundingRate);
SPOT.fundNext = Number(d.fundingTime) || 0;
const iv = Number(d.fundingTime) - Number(d.prevFundingTime);
SPOT.fundInterval = iv > 0 ? Math.round(iv / 3600000) : 8;
SPOT.fundErr = "";
})
.catch(e => { SPOT.fundErr = String((e && e.message) || e); })
.finally(() => { SPOT.fundAt = Date.now(); }));
}
if (needOi) {
jobs.push(MC.apiFetch("https://www.okx.com/api/v5/public/open-interest?instType=SWAP&instId=BTC-USDT-SWAP", { cache: "no-store" })
.then(r => r.ok ? r.json() : null)
.then(j => {
const d = (j && Array.isArray(j.data)) ? j.data[0] : null;
const v = Number(d && d.oiUsd);
if (!(v > 0)) throw new Error("oi empty");
SPOT.oi = v;
spotOiRemember(v);
SPOT.oiErr = "";
})
.catch(e => { SPOT.oiErr = String((e && e.message) || e); })
.finally(() => { SPOT.oiAt = Date.now(); }));
}
Promise.all(jobs).then(() => { SPOT.feedBusy = false; spotOkxFeedPaint(); });
}
    // BTC 1초 틱 — OKX 탭에서 추세선 핀과 계산기 청산가를 같이 움직인다(전체 렌더 없이)
function spotBtcTick() {
if (currentAcct !== "okx" || SPOT.key !== "okx") return;
if (!MKT.ma) return;
const px = Number(MKT.last) || 0;
if (!(px > 0)) return;
[15, 28, 38].forEach(n => {
const v = Number(MKT.ma["ma" + n]) || 0;
const pin = document.getElementById("spMa" + n + "Pin");
const dEl = document.getElementById("spMa" + n + "D");
if (!(v > 0) || !pin || !dEl) return;
const gap = (px / v - 1) * 100;
pin.style.left = spotClamp((gap + 10) / 20 * 100, 2.5, 97.5).toFixed(2) + "%";
dEl.textContent = spotPct1(gap);
dEl.className = "sg-rt " + (gap > 0 ? "c-up" : gap < 0 ? "c-down" : "");
});
setText("spOkxBtcSub", `BTC $${px.toLocaleString("en-US", { maximumFractionDigits: 1 })}`);
const liqEl = document.querySelector("#spOkxSim > div:nth-child(3) .v");
const side = SPOT.side === "short" ? "short" : "long";
const lev = spotClamp(Number(SPOT.lev) || 10, 5, 50);
const dist = Math.max(0.1, (1 / lev - 0.004) * 100);
if (liqEl) liqEl.textContent = "$" + Math.round(side === "long" ? px * (1 - dist / 100) : px * (1 + dist / 100)).toLocaleString();
}
    // 조작 — 모두 이 브라우저에만 저장된다
function spotSetStop(v) {
SPOT.stop = spotClamp(Number(v) || -7, -50, -0.5);
spotSave(); spotRender();
}
function spotSetIsa(limit, btn) {
SPOT.isaLimit = Number(limit) === 4000000 ? 4000000 : 2000000;
spotSave(); spotRender();
}
function spotSetIsaDate(v) {
SPOT.isaOpen = String(v || "");
spotSave(); spotRender();
}
function spotSetRate(r) {
SPOT.penRate = Number(r) === 16.5 ? 16.5 : 13.2;
spotSave(); spotRender();
}
function spotSetLev(v) {
SPOT.lev = spotClamp(Math.round(Number(v) || 10), 5, 50);
spotSave(); spotSim();
}
function spotSetSeed(v) {
SPOT.seed = Math.max(0, Math.round(Number(v) || 0));
spotSave(); spotSim();
}
function spotSetCur(c) {
SPOT.cur = c === "usd" ? "usd" : "krw";
spotSave(); spotRender();
}
function spotSetSide(s) {
SPOT.side = s === "short" ? "short" : "long";
spotSave(); spotSim();
}
   // v10 — 타임랩스 재생 중복 방지
    // 차트 선이 화면에 나타날 때 왼쪽에서 오른쪽으로 한 번 그려지게 한다(값·축은 그대로).
    //  미동작 설정(no-motion·prefers-reduced-motion)에서는 그냥 완성된 선을 보여 준다.
function chartDrawIn(el) {
if (!el || !el.getTotalLength) return;
if (document.documentElement.classList.contains("no-motion")) return;
if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
let len = 0;
try { len = el.getTotalLength(); } catch (e) { return; }
if (!(len > 0) || !Number.isFinite(len)) return;
el.style.strokeDasharray = String(len);
el.style.setProperty("--len", String(len));
el.classList.add("chart-draw");
setTimeout(() => { el.classList.remove("chart-draw"); el.style.strokeDasharray = ""; }, 700);
}

    // 부드러운 곡선 — 점들을 Catmull-Rom 으로 잇는다(금액 그래프에서 튀지 않게 장력은 0.2).
function smoothPath(coords) {
if (!coords.length) return "";
const n = coords.length;
if (n < 3) return coords.map((c, i) => (i ? "L" : "M") + c.x.toFixed(1) + "," + c.y.toFixed(1)).join(" ");
      // Fritsch-Carlson 단조 큐빅 보간 — 비균등 시간 간격에서도 X 역행(뒤로 꺾임)과 Y 오버슈트가 0이다.
const dx = [], dy = [], m = [];
for (let i = 0; i < n - 1; i++) {
dx[i] = Math.max(0.001, coords[i + 1].x - coords[i].x);
dy[i] = coords[i + 1].y - coords[i].y;
m[i] = dy[i] / dx[i];
}
const c1 = new Array(n).fill(0);
c1[0] = m[0];
c1[n - 1] = m[n - 2];
for (let i = 1; i < n - 1; i++) {
if (m[i - 1] * m[i] <= 0) c1[i] = 0;
else {
const w1 = dx[i - 1] + 2 * dx[i], w2 = 2 * dx[i - 1] + dx[i];
c1[i] = (w1 + w2) / (w1 / m[i - 1] + w2 / m[i]);
}
}
let d = `M${coords[0].x.toFixed(1)},${coords[0].y.toFixed(1)}`;
for (let i = 0; i < n - 1; i++) {
const h = dx[i] / 3;
const c1x = coords[i].x + h, c1y = coords[i].y + c1[i] * h;
const c2x = coords[i + 1].x - h, c2y = coords[i + 1].y - c1[i + 1] * h;
d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${coords[i + 1].x.toFixed(1)},${coords[i + 1].y.toFixed(1)}`;
}
return d;
}

    // 차트 아래 요약 타일 — 오늘은 장중 최고·최저·위치, 기간 탭은 순수수익·최고일·최저일·승률.
    // 숫자는 차트가 그린 점들과 같은 곳에서 내므로 화면끼리 어긋나지 않는다.
function paintIntraSummary(points, stat, opts) {
const box = document.getElementById("intraSum");
const statsEl = document.getElementById("intraStats");
const benchEl = document.getElementById("intraBench");
if (!box || !statsEl || !benchEl) return;
if (!points || points.length < 2) {
box.hidden = true; statsEl.innerHTML = ""; benchEl.innerHTML = "";
return;
}
const intraday = !!(opts && opts.intraday);
if (!intraday) return paintPeriodSummary(points, stat);
const valOf = p => getVal(p);
      // 오늘 탭은 정규장(09:00 이후) 기록만 세운다 — 장 시작 전 동기화 점이 '최고'로 잡히지 않게.
const sessionPts = intraday ? points.filter(p => String(p.ts || "").slice(11, 16) >= "09:00") : points;
const pts = sessionPts.length >= 2 ? sessionPts : points;
let hi = -Infinity, lo = Infinity, hiP = pts[0], loP = pts[0];
pts.forEach(p => {
const v = valOf(p);
if (v > hi) { hi = v; hiP = p; }
if (v < lo) { lo = v; loP = p; }
});
const last = valOf(pts[pts.length - 1]);
const pos = hi > lo ? ((last - lo) / (hi - lo)) * 100 : 50;
const when = p => {
if (!p) return "";
if (intraday) return p.ts ? String(p.ts).slice(11, 16) : (p.label || "");
return p.date ? String(p.date).slice(5).replace("-", "/") : "";
};
box.hidden = false;
statsEl.innerHTML =
        `<div class="intra-stat"><div class="k">${intraday ? "장중 최고" : "기간 최고"}</div><div class="v">${wonOf(hi)}</div><div class="s">${when(hiP)}</div></div>` +
        `<div class="intra-stat"><div class="k">${intraday ? "장중 최저" : "기간 최저"}</div><div class="v">${wonOf(lo)}</div><div class="s">${when(loP)}</div></div>` +
        `<div class="intra-stat"><div class="k">${intraday ? "장중 위치" : "현재 위치"}</div><div class="v">${Math.round(pos)}%</div><div class="s">${when(pts[pts.length - 1])} 기준</div></div>`;
const pct = stat && stat.inv_pct != null ? Number(stat.inv_pct) : null;
const kq = Number((QT.indices || {}).KOSDAQ && (QT.indices || {}).KOSDAQ.pct);
const ks = Number((QT.indices || {}).KOSPI && (QT.indices || {}).KOSPI.pct);
const hasKs = Number.isFinite(ks), hasKq = Number.isFinite(kq);
const pctTxt = v => (v > 0 ? "+" : "") + v.toFixed(2) + "%";
if (pct == null) { benchEl.innerHTML = ""; return; }
const alpha = hasKs ? pct - ks : null;
const aCls = alpha == null ? "flat" : alpha > 0.05 ? "up" : alpha < -0.05 ? "down" : "flat";
const aTxt = alpha == null ? "" : (alpha > 0 ? "+" : "") + alpha.toFixed(2) + "%p" +
(alpha > 0.05 ? " 앞섬" : alpha < -0.05 ? " 뒤처짐" : " 비슷");
      // 알파는 오늘 탭에서만 뜻이 있다(기간 수익률과 오늘 지수는 비교 대상이 아니다).
benchEl.innerHTML =
        `<span class="ib-item mine">${intraday ? "오늘 내 계좌" : "기간 수익률"} <b class="${pct > 0 ? "c-up" : pct < 0 ? "c-down" : "c-flat"}">${pctTxt(pct)}</b></span>` +
(intraday && hasKs ? `<span class="ib-item">코스피 <b class="${ks > 0 ? "c-up" : ks < 0 ? "c-down" : "c-flat"}">${pctTxt(ks)}</b></span>` : "") +
(intraday && hasKq ? `<span class="ib-item">코스닥 <b class="${kq > 0 ? "c-up" : kq < 0 ? "c-down" : "c-flat"}">${pctTxt(kq)}</b></span>` : "") +
(intraday && aTxt ? `<span class="ib-alpha ${aCls}">코스피 대비 ${aTxt}</span>` : "");
}

    // 기간 탭 요약 — 하루하루의 순수수익(입출금 제외)으로 최고일·최저일·승률을 낸다.
    // 크로스헤어의 '일간 변동'과 같은 표에서 나온 숫자다(총자산 차이).
function paintPeriodSummary(points, stat) {
const box = document.getElementById("intraSum");
const statsEl = document.getElementById("intraStats");
const benchEl = document.getElementById("intraBench");
if (!box || !statsEl || !benchEl) return;
let up = 0, down = 0, flatN = 0, best = null, worst = null;
for (let i = 1; i < points.length; i++) {
const dInv = invOf(points[i]) - invOf(points[i - 1]);
const dAss = getVal(points[i]) - getVal(points[i - 1]);
if (dInv > 0.5) up++; else if (dInv < -0.5) down++; else flatN++;
if (!best || dInv > best.dInv) best = { dInv, dAss, date: points[i].date };
if (!worst || dInv < worst.dInv) worst = { dInv, dAss, date: points[i].date };
}
const decided = up + down;
const win = decided ? (up / decided) * 100 : null;
const inv = stat && stat.inv_return_krw != null
? Number(stat.inv_return_krw) || 0
: (invOf(points[points.length - 1]) - invOf(points[0]));
const pct = stat && stat.inv_pct != null ? Number(stat.inv_pct) : 0;
const cls = v => v > 0 ? "c-up" : v < 0 ? "c-down" : "c-flat";
const day = d => d ? String(d).slice(5).replace("-", "/") : "";
const dayAss = d => d ? `총자산 ${fmtKrw(d)}` : "";
box.hidden = false;
statsEl.innerHTML =
        `<div class="intra-stat"><div class="k">기간 순수 투자수익</div><div class="v ${cls(inv)}">${fmtKrw(inv)}</div><div class="s">${fmtPct(pct)} · 입출금 제외</div></div>` +
(best ? `<div class="intra-stat"><div class="k">최고일</div><div class="v ${cls(best.dInv)}">${fmtKrw(best.dInv)}</div><div class="s">${day(best.date)} · ${dayAss(best.dAss)}</div></div>` : "") +
(worst ? `<div class="intra-stat"><div class="k">최저일</div><div class="v ${cls(worst.dInv)}">${fmtKrw(worst.dInv)}</div><div class="s">${day(worst.date)} · ${dayAss(worst.dAss)}</div></div>` : "") +
        `<div class="intra-stat"><div class="k">상승일 / 하락일</div><div class="v"><b class="c-up">${up}</b> / <b class="c-down">${down}</b><i class="is-unit">일</i></div><div class="s">${win == null ? "기록 부족" : "승률 " + Math.round(win) + "%"}${flatN ? ` · 보합 ${flatN}일` : ""}</div></div>`;
const avg = stat && stat.avg_asset ? Number(stat.avg_asset) : 0;
const flow = stat && stat.net_flow_krw != null ? Number(stat.net_flow_krw) : null;
benchEl.innerHTML =
        `<span class="ib-item mine">기간 수익률 <b class="${cls(pct)}">${fmtPct(pct)}</b></span>` +
(avg ? `<span class="ib-item">기간 평균자산 <b>${wonOf(avg)}</b></span>` : "") +
(flow == null ? "" : `<span class="ib-item">순입금 <b class="${cls(flow)}">${fmtKrw(flow)}</b></span>`) +
        `<span class="ib-item muted">일간 변동은 총자산 차이입니다</span>`;
}

function renderAssetChart(points, label, isIntraday, multiDayAxis, statSummary) {
const svg = document.getElementById("chartSvg");
svg.style.display = "block";
      // 좌표계를 상자의 실제 CSS 폭에 맞춘다 — viewBox를 고정하면 넓은 화면에서 글자·선이 함께 확대돼
      // 라벨이 20px 넘게 커진다(좁은 화면에선 반대로 작아진다).
const boxW = Math.max(260, Math.round((svg.parentElement && svg.parentElement.clientWidth) || 340));
const w = boxW, h = Math.round(Math.min(300, Math.max(150, boxW * 0.34)));
svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
chartW = w;
const padL = 6, padR = 52, padTop = 16, padBot = 18;
svg.innerHTML = "";
if (!points.length) return;
paintIntraSummary(null);   // 그리는 도중 비워 둔다 — 오늘 탭이면 아래에서 다시 채운다
      // 총자산 ↔ 순수 투자수익(입출금 제외) 전환 — 같은 점에서 다른 값만 꺼내 그린다.
const mode = chartMode === "inv" ? "inv" : "asset";
const getAcctVal = p => mode === "inv" ? invOf(p) : getVal(p);
const fmtVal = v => currentAcct === "okx"
? (mode === "inv" ? fmtUsd(v) : "$" + Number(v).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }))
: (mode === "inv" ? fmtKrw(v) : `${Math.round(v).toLocaleString()}원`);
const fmtDelta = d => fmtKrw(d);
      // Deduplicate rapid test snapshots within the same minute when multi-day (1분봉은 그대로 둔다)
let cleanPts = points;
if (isIntraday && points.length > 12) {
const buckets = {};
points.forEach(p => { buckets[(p.ts || p.date).slice(0, 16)] = p; });
cleanPts = Object.values(buckets).sort((a, b) => String(a.ts || a.date).localeCompare(String(b.ts || b.date)));
}

const vals = cleanPts.map(getAcctVal);
const rawMin = Math.min(...vals), rawMax = Math.max(...vals);
const rawSpan = (rawMax - rawMin) || (currentAcct === "okx" ? 1000 : 10000);
const useMan = rawSpan >= 10000;
const fmtAxisTick = v => {
const abs = Math.abs(v);
if (currentAcct === "okx") return "$" + Math.round(v).toLocaleString();
if (abs >= 100000000) return (v / 100000000).toFixed(2) + "억";
if (abs >= 100000) { const man = v / 10000; return (Math.abs(man) < 10 ? man.toFixed(1) : Math.round(man).toLocaleString()) + "만"; }
if (useMan) {
const man = v / 10000;
const txt = Math.abs(man) < 10 ? man.toFixed(1) : Math.round(man).toLocaleString();
return txt + "만";
}
return Math.round(v).toLocaleString() + "원";
};

const first = cleanPts[0];
const last = cleanPts[cleanPts.length - 1];
const lastVal = getAcctVal(last);
const firstVal = getAcctVal(first);
const totalInv = statSummary ? (statSummary.inv_return_krw || 0) : (invOf(last) - invOf(first));
      // %의 분모는 배지·비교표와 같은 '기간 평균자산'이다 (첫 점 자산이 아니다).
const avgAsset = (statSummary && statSummary.avg_asset)
? statSummary.avg_asset
: cleanPts.reduce((s, p) => s + getAcctVal(p), 0) / cleanPts.length;
const totalPct = statSummary && statSummary.inv_pct != null
? statSummary.inv_pct
: pctOf(totalInv, avgAsset);
      // 선은 항상 인디고 — 오르내림은 위 수치와 색으로 읽는다(선까지 물들이면 화면이 시끄럽다).
const strokeCol = "#2F3B8F";

      // 크로스헤어 한 줄: 총자산 · 순수 투자수익 · (오늘은 장중 / 기간은 일간) 변동 — 세 숫자가 같은 점에서 나온다.
const histAll = payload.history || [];
const idxOfDate = {};
histAll.forEach((r, i) => { idxOfDate[r.date] = i; });
const dayChangeOf = p => {
if (isIntraday) return getVal(p) - getVal(cleanPts[0]);
const i = idxOfDate[p.date];
if (i == null || i <= 0) return null;
return getVal(p) - assetVal(histAll[i - 1], currentAcct);
};
const clsOf = v => v == null ? "" : v > 0 ? "c-up" : v < 0 ? "c-down" : "c-flat";
      // 순수수익은 '오늘/기간 요약'(배지·비교표)의 값에 마지막 점을 맞춘다 — 두 산식의 잔차가
      // 화면 안에서 서로 다른 숫자로 보이지 않게(입출금 제외 정의는 같고, 기준자산 반올림만 다르다).
const invShift = totalInv - invOf(last);
const invShown = p => invOf(p) + invShift;
const fmtAssetUnsigned = v => currentAcct === "okx"
? "$" + Number(v).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
: `${Math.round(v).toLocaleString()}원`;
const setHoverNumbers = (asset, inv, dc) => {
document.getElementById("hoverVal").innerHTML =
          `<span class="hv-w"><i>총자산</i><b>${fmtAssetUnsigned(asset)}</b></span>` +
          `<span class="hv-w"><i>순수수익</i><b class="${clsOf(inv)}">${fmtKrw(inv)}</b></span>` +
(dc == null ? "" : `<span class="hv-w"><i>${isIntraday ? "장중" : "일간"}</i><b class="${clsOf(dc)}">${fmtKrw(dc)}</b></span>`);
};
const setHoverHtml = (p) => setHoverNumbers(getVal(p), invShown(p), dayChangeOf(p));
document.getElementById("hoverDate").textContent = label;
setHoverHtml(last);

if (cleanPts.length === 1) {
setAxisLabels([isIntraday ? (last.ts ? last.ts.slice(11, 16) : last.date) : last.date.slice(5).replace("-", "."), "", ""]);
document.getElementById("chartNote").textContent = `${label} · ${fmtVal(lastVal)} (1건)`;
paintIntraSummary(null);
const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
c.setAttribute("cx", (w - padR) / 2); c.setAttribute("cy", h / 2); c.setAttribute("r", 4); c.setAttribute("fill", strokeCol);
svg.appendChild(c);
return;
}

const parseMs = p => isIntraday && p.ts
? new Date(p.ts).getTime()
: new Date(p.date + "T00:00:00").getTime();

const minT = parseMs(first);
const maxT = Math.max(minT + (isIntraday ? 60000 : 86400000), parseMs(last));
const tSpan = maxT - minT;

if (isIntraday && !multiDayAxis) {
const midDt = new Date((minT + maxT) / 2);
const midTime = String(midDt.getHours()).padStart(2, "0") + ":" + String(midDt.getMinutes()).padStart(2, "0");
setAxisLabels([first.ts ? first.ts.slice(11, 16) : first.label, midTime, last.ts ? last.ts.slice(11, 16) : last.label]);
} else {
const uniqDates = [...new Set(cleanPts.map(p => p.date))];
setAxisLabels(uniqDates.length <= 7 ? uniqDates.map(d => d.slice(5).replace("-", ".")) : [first.date.slice(5).replace("-", "."), localYmdStr((minT + maxT) / 2).slice(5).replace("-", "."), last.date.slice(5).replace("-", ".")]);
}

const min = rawMin - rawSpan * 0.14, max = rawMax + rawSpan * 0.14;
const span = max - min;

      // Y-axis grid lines & labels (값이 평평하면 같은 라벨을 세 번 겹쳐 그리지 않는다)
const gridVals = rawMax === rawMin ? [rawMax] : [rawMax, (rawMax + rawMin) / 2, rawMin];
gridVals.forEach(yv => {
const yPos = h - padBot - ((yv - min) / span) * (h - padTop - padBot);
const gl = document.createElementNS("http://www.w3.org/2000/svg", "line");
gl.setAttribute("x1", padL); gl.setAttribute("x2", w - padR);
gl.setAttribute("y1", yPos.toFixed(1)); gl.setAttribute("y2", yPos.toFixed(1));
gl.setAttribute("stroke", "rgba(23,24,26,0.07)"); gl.setAttribute("stroke-width", "1");
gl.setAttribute("stroke-dasharray", "2 3");
svg.appendChild(gl);
const txt = document.createElementNS("http://www.w3.org/2000/svg", "text");
txt.setAttribute("x", w - padR + 9); txt.setAttribute("y", (yPos + 3).toFixed(1));
txt.setAttribute("font-size", "10.5"); txt.setAttribute("fill", "var(--ink-3)");
txt.textContent = fmtAxisTick(yv);
svg.appendChild(txt);
});

      // Vertical day dividers when multi-day intraday
if (multiDayAxis) {
const uniqDates = [...new Set(cleanPts.map(p => p.date))].slice(1);
uniqDates.forEach(d => {
const dayMs = new Date(d + "T00:00:00").getTime();
if (dayMs > minT && dayMs < maxT) {
const dx = padL + ((dayMs - minT) / tSpan) * (w - padL - padR);
const vl = document.createElementNS("http://www.w3.org/2000/svg", "line");
vl.setAttribute("x1", dx.toFixed(1)); vl.setAttribute("x2", dx.toFixed(1));
vl.setAttribute("y1", padTop); vl.setAttribute("y2", h - padBot);
vl.setAttribute("stroke", "rgba(23,24,26,0.06)"); vl.setAttribute("stroke-width", "1");
svg.appendChild(vl);
}
});
}

const coords = cleanPts.map(p => ({
x: padL + Math.max(0, Math.min(1, (parseMs(p) - minT) / tSpan)) * (w - padL - padR),
y: h - padBot - ((getAcctVal(p) - min) / span) * (h - padTop - padBot),
point: p,
val: getAcctVal(p)
}));

const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
defs.innerHTML = `<linearGradient id="assetG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${strokeCol}" stop-opacity="0.20"/><stop offset="70%" stop-color="${strokeCol}" stop-opacity="0.05"/><stop offset="100%" stop-color="${strokeCol}" stop-opacity="0.01"/></linearGradient>`;
svg.appendChild(defs);
const linePts = coords.map(c => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
const areaPts = `${coords[0].x.toFixed(1)},${h - padBot} ${linePts} ${coords[coords.length - 1].x.toFixed(1)},${h - padBot}`;
const polyArea = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
polyArea.setAttribute("fill", "url(#assetG)"); polyArea.setAttribute("points", areaPts);
svg.appendChild(polyArea);
      // 부드러운 곡선(Catmull-Rom → 베이저) — 짧은 구간에서도 꺾인 선이 아니라 흐름으로 읽힌다.
const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
line.setAttribute("fill", "none"); line.setAttribute("stroke", strokeCol);
line.setAttribute("stroke-width", "1.7"); line.setAttribute("stroke-linejoin", "round"); line.setAttribute("stroke-linecap", "round");
line.setAttribute("d", smoothPath(coords));
svg.appendChild(line);
chartDrawIn(line);

if (cleanPts.length <= 12) {
coords.forEach(c => {
const pt = document.createElementNS("http://www.w3.org/2000/svg", "circle");
pt.setAttribute("r", "2.4"); pt.setAttribute("fill", strokeCol);
pt.setAttribute("cx", c.x.toFixed(1)); pt.setAttribute("cy", c.y.toFixed(1));
svg.appendChild(pt);
});
}

const xhair = document.createElementNS("http://www.w3.org/2000/svg", "line");
xhair.setAttribute("stroke", "var(--line-2)"); xhair.setAttribute("stroke-width", "1");
xhair.style.display = "none";
svg.appendChild(xhair);
      // 수평 십자선 — 짚은 봉의 가격 높이까지 가로로 이어진다(테마 색을 따른다).
const yhair = document.createElementNS("http://www.w3.org/2000/svg", "line");
yhair.setAttribute("stroke", "var(--line-2)"); yhair.setAttribute("stroke-width", "1");
yhair.style.display = "none";
svg.appendChild(yhair);

const activeDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
activeDot.setAttribute("r", "3.4"); activeDot.setAttribute("fill", strokeCol);
activeDot.setAttribute("stroke", "#fff"); activeDot.setAttribute("stroke-width", "1.5");
activeDot.setAttribute("data-dot", "on");   // v18 — 재생 마커 추적용 표식
activeDot.setAttribute("cx", coords[coords.length - 1].x); activeDot.setAttribute("cy", coords[coords.length - 1].y);
svg.appendChild(activeDot);

      // ── 30 · 입출금 이벤트 마커 (v69) — 날짜별 순액 1건 · 1만원 미만 제외 · 총자산 모드에서만 ──
try {
window.__trMarkers = [];
if (mode === "asset") {
const srcWant = currentAcct === "all" ? null : (ACCT_SOURCE[currentAcct] || null);
const dayAgg = {};
(payload.transfers || []).forEach(t => {
if (!t || t.baseline || !t.date) return;
if (srcWant && t.source !== srcWant) return;
if (!srcWant && /이체/.test(String(t.name || ""))) return;   // 전체 보기에서는 계좌 간 내부 이체는 뺀다
const amt = Number(t.krw != null ? t.krw : t.qty) || 0;
if (!amt) return;
const sign = t.kind === "출금" ? -1 : 1;
const day = String(t.date);
if (!dayAgg[day]) dayAgg[day] = { date: day, net: 0, n: 0, time: "", items: [] };
const a = dayAgg[day];
a.net += sign * amt; a.n += 1;
const hhmmss = t.time && t.time.length >= 8 ? t.time : "00:00:00";
if (hhmmss > a.time) a.time = hhmmss;
a.items.push((sign < 0 ? "출금 −" : "입금 +") + Math.round(amt).toLocaleString() + "원" + (t.name ? "(" + t.name + ")" : ""));
});
const firstDate = String(first.date || ""), lastDate = String(last.date || "");
const markers = [];
Object.keys(dayAgg).sort().forEach(d => {
const a = dayAgg[d];
if (Math.abs(a.net) < 10000) return;   // 1만 원 미만 소액은 마커에서 제외(전체 내역은 우측 누적 입출금 카드)
if (d < firstDate || d > lastDate) return;
let ms;
if (isIntraday && !multiDayAxis) {
ms = new Date(d + "T" + a.time).getTime();
if (!(ms >= minT && ms <= maxT)) return;
} else {
ms = new Date(d + "T00:00:00").getTime();
}
const x = padL + Math.max(0, Math.min(1, (ms - minT) / tSpan)) * (w - padL - padR);
let y = coords[coords.length - 1].y;
if (ms <= minT) y = coords[0].y;
else if (ms >= maxT) y = coords[coords.length - 1].y;
else {
for (let i = 0; i < coords.length - 1; i++) {
const c1 = coords[i], c2 = coords[i + 1];
const ta = parseMs(c1.point), tb = parseMs(c2.point);
if (ms >= ta && ms <= tb) { const k = tb > ta ? (ms - ta) / (tb - ta) : 0; y = c1.y + (c2.y - c1.y) * k; break; }
}
}
markers.push({ date: d, net: a.net, x, y, n: a.n, items: a.items, time: a.time });
});
const fmtMk = n => {
const abs = Math.abs(n);
const txt = abs >= 10000 ? Math.max(1, Math.round(abs / 10000)).toLocaleString() + "만" : Math.round(abs).toLocaleString();
return (n > 0 ? "+" : "−") + txt;
};
      // 점·점선·툴팁은 모든 날짜에 그린다. 글자는 실제 getBBox 로 겹침·여백을 확인해 금액이 큰 순서로만 남긴다.
const placed = [];
const mkNS = "http://www.w3.org/2000/svg";
markers.forEach(mk => {
const isW = mk.net < 0;
const col = isW ? "#3182F6" : "#C42233";
const gM = document.createElementNS(mkNS, "g");
gM.setAttribute("class", "tr-mk"); gM.setAttribute("data-kind", isW ? "출금" : "입금"); gM.setAttribute("data-date", mk.date);
const lm = document.createElementNS(mkNS, "line");
lm.setAttribute("x1", mk.x.toFixed(1)); lm.setAttribute("x2", mk.x.toFixed(1));
lm.setAttribute("y1", mk.y.toFixed(1)); lm.setAttribute("y2", (h - padBot).toFixed(1));
lm.setAttribute("stroke", col); lm.setAttribute("stroke-width", "1"); lm.setAttribute("stroke-dasharray", "3 3");
const cm = document.createElementNS(mkNS, "circle");
cm.setAttribute("cx", mk.x.toFixed(1)); cm.setAttribute("cy", mk.y.toFixed(1)); cm.setAttribute("r", "3.2");
cm.setAttribute("fill", "#fff"); cm.setAttribute("stroke", col); cm.setAttribute("stroke-width", "1.8");
const tt = document.createElementNS(mkNS, "title");
tt.textContent = `${mk.date} 순입금 ${fmtMk(mk.net)} (${mk.net > 0 ? "+" : "−"}${Math.abs(Math.round(mk.net)).toLocaleString()}원) · ${mk.items.join(" / ")}`;
gM.appendChild(lm); gM.appendChild(cm); gM.appendChild(tt);
svg.appendChild(gM);
mk._g = gM; mk._col = col;
});
const rectHit = (a, b) => a.x < b.x + b.w + 3 && a.x + a.w + 3 > b.x && a.y < b.y + b.h + 3 && a.y + a.h + 3 > b.y;
markers.slice().sort((p, q) => Math.abs(q.net) - Math.abs(p.net)).forEach(mk => {
const tm = document.createElementNS(mkNS, "text");
tm.setAttribute("text-anchor", "middle"); tm.setAttribute("font-size", "10"); tm.setAttribute("font-weight", "700");
tm.setAttribute("fill", mk._col);
const txt = fmtMk(mk.net);
tm.textContent = txt;
tm.setAttribute("x", mk.x.toFixed(1)); tm.setAttribute("y", Math.max(padTop + 10, mk.y - 8).toFixed(1));
mk._g.appendChild(tm);
const estW = Math.max(18, txt.length * 6.2), estH = 11;
const measure = () => {
try { const b = tm.getBBox(); if (b && b.width > 0.5 && b.height > 0.5) return { x: b.x, y: b.y, w: b.width, h: b.height }; } catch (e) {}
const cxm = parseFloat(tm.getAttribute("x")) || 0, cym = parseFloat(tm.getAttribute("y")) || 0;
return { x: cxm - estW / 2, y: cym - 9, w: estW, h: estH };
};
const bw = measure().w;
const minCx = padL + 2 + bw / 2, maxCx = w - padR - 2 - bw / 2;
const cx = maxCx < minCx ? (padL + w - padR) / 2 : Math.max(minCx, Math.min(maxCx, mk.x));
tm.setAttribute("x", cx.toFixed(1));
const yCands = [Math.max(padTop + 10, mk.y - 8), Math.min(h - padBot - 4, mk.y + 17), Math.max(padTop + 10, mk.y - 22)];
let keep = false;
for (const cy of yCands) {
tm.setAttribute("y", cy.toFixed(1));
const r = measure();
if (r.x < padL - 0.5 || r.x + r.w > w - padR + 0.5 || r.y < 0 || r.y + r.h > h - padBot + 2) continue;
if (placed.some(p => rectHit(p, r))) continue;
placed.push(r); keep = true; break;
}
if (!keep) { try { tm.remove(); } catch (e) { if (tm.parentNode) tm.parentNode.removeChild(tm); } }
});
window.__trMarkers = markers.map(mk => ({ date: mk.date, net: mk.net, x: Number(mk.x.toFixed(1)), y: Number(mk.y.toFixed(1)) }));
}
} catch (e) { MC.warn("portfolio-deep.js:3697 renderAssetChart", e); }

      // 오늘 탭은 장중 최고·최저를 아래 요약 줄이 시각과 함께 보여 준다 — 여기서 또 쓰지 않는다.
const isTodayView = isIntraday && !multiDayAxis && currentPeriod === "today";
const modeTxt = mode === "inv" ? "순수 투자수익(입출금 제외)" : "총자산";
      // 발문구도 지금 보는 값에 맞춘다 — '순수 투자수익 기준'이라고 써 놓고 총자산을 그리면 안 된다.
const footLeft = document.getElementById("chartFootLeft");
if (footLeft) footLeft.textContent = isIntraday
? `오늘 분 단위 기록 · ${modeTxt} 기준`
: `${cleanPts.length}일 기록 · ${modeTxt} 기준`;
document.getElementById("chartNote").innerHTML = isTodayView
? `<span class="u-white-space-nowrap">${modeTxt} · 수익률 ÷ 기간 평균자산 ${avgAssetLabel(avgAsset)}</span>` +
          `<span class="u-white-space-nowrap">· 시간을 짚으면 그 분의 자산</span>`
: `<span class="u-white-space-nowrap">${modeTxt} · 수익률 ÷ 기간 평균자산 ${avgAssetLabel(avgAsset)}</span>` +
          `<span class="u-white-space-nowrap">· 선을 짚으면 그 날 자산</span>`;
paintIntraSummary(cleanPts, Object.assign({}, statSummary || {}, { inv_return_krw: totalInv, inv_pct: totalPct }), { intraday: isTodayView });
window.__lastChart = { points, label, isIntraday, multiDayAxis, stat: statSummary };

const onP = (cx) => {
const rect = svg.getBoundingClientRect();
const sx = ((cx - rect.left) / rect.width) * w;
let near = coords[0], best = Math.abs(sx - near.x);
for (const c of coords) { const d = Math.abs(sx - c.x); if (d < best) { best = d; near = c; } }
xhair.style.display = "block";
xhair.setAttribute("x1", near.x); xhair.setAttribute("x2", near.x);
xhair.setAttribute("y1", padTop); xhair.setAttribute("y2", h - padBot);
yhair.style.display = "block";
yhair.setAttribute("x1", padL); yhair.setAttribute("x2", w - padR);
yhair.setAttribute("y1", near.y); yhair.setAttribute("y2", near.y);
activeDot.setAttribute("cx", near.x); activeDot.setAttribute("cy", near.y);
document.getElementById("hoverDate").textContent = isIntraday
? (multiDayAxis ? (near.point.ts ? near.point.ts.slice(0, 16).replace("T", " ") : near.point.date) : (near.point.ts ? near.point.ts.slice(11, 16) : near.point.label))
: near.point.date;
setHoverHtml(near.point);
};
svg.onpointermove = (e) => onP(e.clientX);
svg.onpointerdown = (e) => onP(e.clientX);
      // 마우스가 차트를 벗어나면 마지막 점(현재) 기준 요약으로 돌아간다 (터치 선택은 그대로 둔다).
const resetHover = () => {
xhair.style.display = "none";
yhair.style.display = "none";
activeDot.setAttribute("cx", coords[coords.length - 1].x);
activeDot.setAttribute("cy", coords[coords.length - 1].y);
document.getElementById("hoverDate").textContent = label;
setHoverHtml(last);
};
svg.onpointerleave = (e) => { if (!e || e.pointerType === "mouse") resetHover(); };

      // v10 — ▶ 재생: 선택한 기간의 곡선을 0→끝까지 그리고, 위 수치를 시작→끝으로 카운트업한다.
      //  (area는 같이 옅어지고, 점은 곡선 끝을 따라간다. 끝나면 원래 상태로 정확히 돌아간다)
const replayRun = (ms) => {
if (document.documentElement.classList.contains("no-motion")) return;
if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
let len = 0;
try { len = line.getTotalLength(); } catch (e) { return; }
if (!(len > 0) || !Number.isFinite(len)) return;
if (SVG_RP.busy) return;
SVG_RP.busy = true;
const dur = Math.max(600, Number(ms) || 1400);
line.style.strokeDasharray = String(len);
line.style.strokeDashoffset = String(len);
polyArea.style.opacity = "0";
        // v18 — 재생 마커는 시작→끝 '직선'이 아니라 그려진 곡선을 따라간다.
        //   누적 길이로 각 점 사이를 보간하고, 점 좌표는 SVG 경로에서 직접 받아 선 위에 붙인다.
const segLen = [];
let totalLen = 0;
for (let i = 1; i < coords.length; i++) {
const d = Math.hypot(coords[i].x - coords[i - 1].x, coords[i].y - coords[i - 1].y);
segLen.push(d); totalLen += d;
}
const along = (e) => {
if (!segLen.length || !(totalLen > 0)) return { p0: coords[0], p1: coords[0], k: 0 };
const want = totalLen * e;
let acc = 0, i = 1;
for (; i < segLen.length; i++) { if (acc + segLen[i - 1] >= want) break; acc += segLen[i - 1]; }
const seg = segLen[i - 1] || 1;
const k = Math.max(0, Math.min(1, (want - acc) / seg));
return { p0: coords[Math.max(0, i - 1)], p1: coords[Math.min(coords.length - 1, i)], k };
};
const ptOnLine = (e) => {
try {
const pt = line.getPointAtLength(len * e);
if (pt && Number.isFinite(pt.x) && Number.isFinite(pt.y)) return pt;
} catch (err) { MC.warn("portfolio-deep.js:3780 renderAssetChart", err); }
const q = along(e);
return { x: q.p0.x + (q.p1.x - q.p0.x) * q.k, y: q.p0.y + (q.p1.y - q.p0.y) * q.k };
};
const t0 = performance.now();
document.getElementById("hoverDate").textContent = label;
const step = (t) => {
const k = Math.min(1, (t - t0) / dur);
const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;   // easeInOutQuad
line.style.strokeDashoffset = (len * (1 - e)).toFixed(1);
polyArea.style.opacity = (e * 0.95).toFixed(3);
const dot = ptOnLine(e);
activeDot.setAttribute("cx", dot.x.toFixed(1));
activeDot.setAttribute("cy", dot.y.toFixed(1));
const q = along(e);
const pA = q.p0.point, pB = q.p1.point;
const mix = (va, vb) => (va == null && vb == null) ? null : (Number(va) || 0) * (1 - q.k) + (Number(vb) || 0) * q.k;
const dc = mix(dayChangeOf(pA), dayChangeOf(pB));
const near = q.k < 0.5 ? pA : pB;
document.getElementById("hoverDate").textContent = isIntraday
? (multiDayAxis ? (near.ts ? near.ts.slice(0, 16).replace("T", " ") : near.date) : (near.ts ? near.ts.slice(11, 16) : near.label))
: near.date;
setHoverNumbers(mix(getVal(pA), getVal(pB)), mix(invShown(pA), invShown(pB)), dc);
if (k < 1) { requestAnimationFrame(step); return; }
line.style.strokeDasharray = "";
line.style.strokeDashoffset = "";
polyArea.style.opacity = "";
SVG_RP.busy = false;
resetHover();
};
requestAnimationFrame(step);
};
window.__chartReplay = replayRun;
}

function csGet(qs) {
return MC.apiFetch(QT.url + "/" + qs, { cache: "no-store" })
.then(r => (r.ok ? r.json() : null))
.catch(() => null);
}
async function csLoad(code, force) {
if (!code) return;
const now = Date.now();
const jobs = [];
const m = CS.min[code];
if (force || !m || now - (m.at || 0) > 30000) {
jobs.push(csGet("?chart=" + code + "&bars=1").then(j => {
const c = j && j.charts ? j.charts[code] : null;
if (!c || c.error) return;
CS.min[code] = {
bars: Array.isArray(c.bars) && c.bars.length ? c.bars : [],
prevClose: Number(c.prevClose) || 0,
open: Number(c.open) || 0, high: Number(c.high) || 0, low: Number(c.low) || 0,
price: Number(c.price) || 0, status: c.status || null, at: Date.now(),
};
          // bars 가 아직 없으면(구버전 Worker) 가격만이라도 선으로 그린다.
if (!CS.min[code].bars.length && Array.isArray(c.points) && c.points.length) {
CS.min[code].bars = c.points.map(p => [p[0], p[1], p[1], p[1], p[1], null]);
CS.min[code].priceOnly = true;
}
}));
}
const d = CS.candle[code];
if (force || !d || now - (d.at || 0) > 60000) {
jobs.push(csGet("?candles=" + code).then(j => {
const c = j && j.candles ? j.candles[code] : null;
if (!c || c.error) return;
CS.candle[code] = { day: c.day || [], week: c.week || [], prevClose: Number(c.prevClose) || 0, at: Date.now() };
}));
}
if (!jobs.length) return;
CS.loading[code] = true;
try { await Promise.all(jobs); } finally { CS.loading[code] = false; }
      // 주도주 시트는 QT 의 5초 폴링 대상이 아니라 — 차트를 받을 때 현재가도 같이 새로 받는다.
if (sheetKey && sheetKey.indexOf("lead:") === 0 && LEADV.code === code) {
try { await leadQuoteFetch(code); } catch (e) { MC.warn("portfolio-deep.js:3855 csLoad", e); }
}
if (!sheetKey) return;
const cur = sheetCodeOf();
if (cur === code) renderSheet();
}

function csSeries(code, tf) {
if (!code) return null;
if (tf === "min") {
const m = CS.min[code];
if (m && m.bars && m.bars.length > 1) return { bars: m.bars, prevClose: m.prevClose, priceOnly: !!m.priceOnly, live: true };
const ch = QT.charts[code];
if (ch && Array.isArray(ch.points) && ch.points.length > 1) {
return {
bars: ch.points.map(p => [p[0], p[1], p[1], p[1], p[1], null]),
prevClose: Number(ch.prevClose) || 0, priceOnly: true, live: true,
};
}
return null;
}
const c = CS.candle[code];
if (!c) return null;
const bars = tf === "week" ? c.week : c.day;
if (!bars || bars.length < 2) return null;
return { bars: bars, prevClose: c.prevClose, priceOnly: false, live: false };
}
function csMa(vals, n) {
const out = new Array(vals.length).fill(null);
let sum = 0;
for (let i = 0; i < vals.length; i++) {
sum += vals[i];
if (i >= n) sum -= vals[i - n];
if (i >= n - 1) out[i] = sum / n;
}
return out;
}
function csLabel(v, tf) {
const s = String(v || "").replace(/[^0-9]/g, "");
if (tf === "min") return s.length >= 4 ? s.slice(0, 2) + ":" + s.slice(2, 4) : s;
if (s.length === 8) return tf === "week" ? s.slice(2, 4) + "." + s.slice(4, 6) + "." + s.slice(6, 8) : s.slice(4, 6) + "." + s.slice(6, 8);
return s;
}
function csLabelLong(v, tf) {
const s = String(v || "").replace(/[^0-9]/g, "");
if (tf === "min") return csLabel(v, tf);
return s.length === 8 ? s.slice(0, 4) + "." + s.slice(4, 6) + "." + s.slice(6, 8) : s;
}
function csVolume(v) { return v == null || !Number.isFinite(Number(v)) ? "—" : moVol(Number(v)); }
    // 차트 축·범례 숫자 — 미국 차트는 달러로 소수 둘째 자리까지
function csNum(v) { return v == null ? "—" : (CS.us ? "$" + Number(v).toFixed(2) : Number(v).toLocaleString("ko-KR", { maximumFractionDigits: 0 })); }

function csWinOf(tf) { return CS.wins[tf] || { from: 0, to: 1 }; }
function csClamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function csBBands(vals, n, k) {
const mid = csMa(vals, n);
const up = new Array(vals.length).fill(null);
const low = new Array(vals.length).fill(null);
for (let i = n - 1; i < vals.length; i++) {
const m = mid[i];
if (m == null) continue;
let s = 0;
for (let j = i - n + 1; j <= i; j++) s += (vals[j] - m) * (vals[j] - m);
const sd = Math.sqrt(s / n);
up[i] = m + k * sd;
low[i] = m - k * sd;
}
return { mid, up, low };
}
    // EMA — 앞 구간이 null 이어도 값이 있는 곳부터 평활을 시작한다(구간을 자른 뒤에도 같은 모양).
function csEma(vals, n) {
const out = new Array(vals.length).fill(null);
const k = 2 / (n + 1);
let e = null;
for (let i = 0; i < vals.length; i++) {
const v = vals[i];
if (v == null || !Number.isFinite(v)) continue;
e = e == null ? v : v * k + e * (1 - k);
out[i] = e;
}
return out;
}

function csMacd(vals) {
const f = csEma(vals, CS_MACD.f), s2 = csEma(vals, CS_MACD.s);
const line = vals.map((_, i) => (f[i] != null && s2[i] != null ? f[i] - s2[i] : null));
const sig = csEma(line, CS_MACD.sg);
const hist = line.map((v, i) => (v != null && sig[i] != null ? v - sig[i] : null));
return { line, sig, hist };
}
    // RSI(14) — 와일더 평활. 첫 값은 단순평균으로 시드한다(트레이딩뷰와 같은 방식).
function csRsiSeries(vals, n) {
const out = new Array(vals.length).fill(null);
if (vals.length <= n) return out;
let g = 0, l = 0;
for (let i = 1; i <= n; i++) { const d = vals[i] - vals[i - 1]; if (d >= 0) g += d; else l -= d; }
g /= n; l /= n;
out[n] = l === 0 ? 100 : 100 - 100 / (1 + g / l);
for (let i = n + 1; i < vals.length; i++) {
const d = vals[i] - vals[i - 1];
g = (g * (n - 1) + Math.max(d, 0)) / n;
l = (l * (n - 1) + Math.max(-d, 0)) / n;
out[i] = l === 0 ? 100 : 100 - 100 / (1 + g / l);
}
return out;
}

    // ── 내 체결 — data.json 매매일지(키움·ISA·OKX)에서 이 종목만 ──────────
    //   일봉·주봉은 날짜로, 1분봉은 오늘 체결만 시각으로 찾아 캔들 위에 B/S 로 찍는다.
function csTradesFor(name) {
if (!name) return [];
const nm = qtNorm(name);
return mergedTradeList().filter(t => qtNorm(t.symbol) === nm && Number(t.price) > 0);
}

function csBarIndex(t, bars, tf, todayStr) {
if (tf === "min") {
if (String(t.date) !== todayStr) return null;
if (t.time_known === false || t.date_basis) return null;
const m = String(t.time || "").match(/^(\d{1,2}):(\d{2})/);
if (!m) return null;
const v = Number(m[1]) * 100 + Number(m[2]);
if (v < 900 || v > 1530) return null;
let idx = null;
bars.forEach((b, i) => {
const s2 = String(b[0]).replace(/[^0-9]/g, "");
const vv = s2.length >= 4 ? Number(s2.slice(0, 2)) * 100 + Number(s2.slice(2, 4)) : -1;
if (vv >= 0 && vv <= v) idx = i;
});
return idx;
}
const k = csDayKey(t.date);
if (k.length !== 8) return null;
if (tf === "day") {
for (let i = bars.length - 1; i >= 0; i--) if (csDayKey(bars[i][0]) === k) return i;
return null;
}
      // 주봉 라벨은 그 주 마지막 거래일 — 체결일이 라벨보다 앞선 첫 봉이 그 주다.
for (let i = 0; i < bars.length; i++) if (csDayKey(bars[i][0]) >= k) return i;
return null;
}
function csMarkGroups(trows, bars, tf) {
const today = localYmdStr(Date.now());
const by = {};
let skipped = 0;
trows.forEach(t => {
const i = csBarIndex(t, bars, tf, today);
if (i == null) { skipped += 1; return; }
const side = String(t.side || "").indexOf("매도") >= 0 ? "S" : "B";
const key = i + "|" + side;
if (!by[key]) by[key] = { i, side, qty: 0, amt: 0, n: 0, rows: [] };
const g = by[key];
const q = Number(t.qty || 0), px = Number(t.price || 0);
g.qty += q; g.amt += q * px; g.n += 1; g.rows.push(t);
});
return { groups: Object.keys(by).map(k => by[k]), skipped };
}
function csMarkTip(g) {
const avg = g.qty > 0 ? g.amt / g.qty : 0;
const usd = CS.us;
const px = usd ? "$" + avg.toFixed(2) : Math.round(avg).toLocaleString() + "원";
const qty = usd ? g.qty.toFixed(2) : g.qty.toLocaleString() + "주";
const when = g.rows.map(t => String(t.date || "").slice(5) + (t.time && t.time !== "00:00:00" ? " " + String(t.time).slice(0, 5) : "")).slice(0, 3).join(", ");
return (g.side === "B" ? "매수" : "매도") + (g.n > 1 ? " " + g.n + "건" : "") + " · " + px + " · " + qty + (when ? " · " + when : "");
}

function csHtml(s, ch, q, acct, name, usd, codeIn) {
const code = codeIn || qtCodeOf(name);
const tf = CS.tf;
const ser = csSeries(code, tf);
const tab = (k, label) => `<button type="button" class="cs-tab${tf === k ? " is-on" : ""}" role="tab" aria-selected="${tf === k ? "true" : "false"}" data-tf="${k}" onclick="csSetTf('${k}')">${label}</button>`;
const tabs = `<div class="cs-tabs" role="tablist" aria-label="차트 주기">${tab("min", "1분")}${tab("day", "일봉")}${tab("week", "주봉")}</div>`;
const sub = tf === "min" ? (usd ? "오늘 1분봉 · 뉴욕(ET)" : "오늘 1분봉") : (tf === "day" ? "일봉 · 최근 120거래일" : "주봉 · 최근 60주");
const indChip = (k, label) => `<button type="button" class="cs-chip${CS.ind[k] ? " is-on" : ""}" aria-pressed="${CS.ind[k] ? "true" : "false"}" onclick="csToggleInd('${k}')">${label}</button>`;
const head = `<div class="cs-head">${tabs}<div class="cs-ind" role="group" aria-label="보조지표">${indChip("ma", "MA")}${indChip("bb", "볼린저")}${indChip("rsi", "RSI")}${indChip("macd", "MACD")}${indChip("vp", "매물대")}</div></div>`;
if (!ser) {
if (code && CS.loading[code]) return `<div class="cs-wrap">${head}<div class="sk-block" aria-label="차트 불러오는 중"></div></div>`;
const why = !code ? "이 종목의 코드를 찾지 못해 차트를 그리지 못했습니다."
: (tf === "min" ? "장중 1분봉을 아직 받지 못했습니다." : "일봉·주봉을 아직 받지 못했습니다.");
return `<div class="cs-wrap">${head}<div class="sh-empty">${why}</div></div>`;
}
const all = ser.bars, N = all.length;
const win = csWinOf(tf);
let i0 = csClamp(Math.floor(win.from * N), 0, Math.max(0, N - 2));
let i1 = csClamp(Math.ceil(win.to * N), i0 + 2, N);
const bars = all.slice(i0, i1), n = bars.length;
const closesAll = all.map(b => Number(b[4]) || 0);
const masAll = CS_MA_N.map(k => ({ n: k, vals: csMa(closesAll, k) }));
const bbAll = csBBands(closesAll, CS_BB.n, CS_BB.k);
const rsiAll = csRsiSeries(closesAll, CS_RSI_N);
const macdAll = csMacd(closesAll);
const sl = a => a.slice(i0, i1);
const closes = sl(closesAll);
const mas = masAll.map(m => ({ n: m.n, vals: sl(m.vals) }));
const bb = { mid: sl(bbAll.mid), up: sl(bbAll.up), low: sl(bbAll.low) };
const rsi = sl(rsiAll);
const macd = { line: sl(macdAll.line), sig: sl(macdAll.sig), hist: sl(macdAll.hist) };
const avg = Number(s.avg) || 0;
const tgt = QT.targets[qtNorm(name)] || 0;
      // y축 범위 — 보이는 캔들 고저 + (켜져 있으면) 볼린저 밴드, 평단·목표는 너무 멀면 뺀다.
let lo = Infinity, hi = -Infinity;
bars.forEach(b => { const l = Number(b[3]), h = Number(b[2]); if (l > 0) lo = Math.min(lo, l); if (h > 0) hi = Math.max(hi, h); });
if (CS.ind.bb) [bb.up, bb.low].forEach(arr => arr.forEach(v => { if (v != null) { lo = Math.min(lo, v); hi = Math.max(hi, v); } }));
if (!Number.isFinite(lo) || !Number.isFinite(hi) || hi <= lo) { lo = Math.min(...closes); hi = Math.max(...closes); }
const rawSpan = (hi - lo) || (hi * 0.02) || 1;
const refs = [];
const outside = [];
      // 1분 탭은 장중 흐름이 주인공 — 평단·목표가 오늘 범위를 벗어나 있으면 선을 그리지 않고
      // 범례에 "범위 밖" 표시만 남긴다(차트가 납작해지지 않게). 일봉·주봉은 긴 시야라 함께 그린다.
const tight = tf === "min";
[["avg", "내 평단", avg, "var(--cs-avg)"], ["tgt", "젠포트 목표", tgt, "var(--cs-tgt)"]]
.concat(uaAlertRefs(code)).forEach(([k, lab, v, col]) => {
if (!(v > 0)) return;
const inRange = tight ? (v >= lo && v <= hi) : (v >= lo - rawSpan * 1.6 && v <= hi + rawSpan * 1.6);
if (inRange) refs.push({ k: k, lab: lab, v: v, col: col });
else outside.push({ k: k, lab: lab, v: v, col: col, above: v > hi });
});
refs.forEach(r => { lo = Math.min(lo, r.v); hi = Math.max(hi, r.v); });
const padY = (hi - lo) * 0.08 || 1;
lo -= padY; hi += padY;
const span = (hi - lo) || 1;
const X = i => (i + 0.5) / n * CS_W;
const Y = v => CS_PT + (1 - (v - lo) / span) * (CS_PB - CS_PT);
let vmax = 0;
bars.forEach(b => { const v = Number(b[5]); if (Number.isFinite(v) && v > vmax) vmax = v; });
const VY = v => CS_VB - Math.min(1, v / (vmax || 1)) * (CS_VB - CS_VT);
const step = CS_W / n;
const bw = Math.max(0.9, Math.min(step * 0.62, 26));
const parts = [];
      // 가로 격자 3줄
[0, 0.5, 1].forEach(f => {
const y = (CS_PT + f * (CS_PB - CS_PT)).toFixed(1);
parts.push(`<line x1="0" y1="${y}" x2="${CS_W}" y2="${y}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke"/>`);
});
      // 매물대(Volume Profile) — 보이는 봉 구간을 14칸으로 나눠 거래량 분포를 오른쪽에 가로 바로 겹친다.
let vpPoc = null;
if (CS.ind.vp) {
let vpLo = Infinity, vpHi = -Infinity;
bars.forEach(b => { const l = Number(b[3]), h = Number(b[2]); if (l > 0) vpLo = Math.min(vpLo, l); if (h > 0) vpHi = Math.max(vpHi, h); });
if (Number.isFinite(vpLo) && vpHi > vpLo) {
const BINS = 14, step2 = (vpHi - vpLo) / BINS;
const vol = new Array(BINS).fill(0);
bars.forEach(b => {
const v = Number(b[5]);
if (!(v > 0)) return;
const px2 = Number(b[4]) > 0 ? Number(b[4]) : (Number(b[2]) + Number(b[3])) / 2;
const i2 = Math.min(BINS - 1, Math.max(0, Math.floor((px2 - vpLo) / step2)));
vol[i2] += v;
});
const vmax2 = Math.max(...vol) || 1;
const pocIdx = vol.indexOf(vmax2);
vpPoc = vpLo + (pocIdx + 0.5) * step2;
const maxW = CS_W * 0.26;
const vpBars = [];
vol.forEach((v, i2) => {
if (!(v > 0)) return;
const yTop = Y(vpLo + (i2 + 1) * step2), yBot = Y(vpLo + i2 * step2);
const h2 = Math.max(1, Math.abs(yBot - yTop) - 1);
const w2 = Math.max(1.5, (v / vmax2) * maxW);
const isPoc = i2 === pocIdx;
vpBars.push(`<rect x="${(CS_W - w2).toFixed(1)}" y="${Math.min(yTop, yBot).toFixed(1)}" width="${w2.toFixed(1)}" height="${h2.toFixed(1)}" fill="${isPoc ? "var(--accent)" : "var(--ink-4)"}" opacity="${(isPoc ? 0.55 : 0.24).toFixed(2)}" rx="1"><title>매물대 ${csNum(vpLo + (i2 + 0.5) * step2)} · ${csVolume(v)}</title></rect>`);
});
parts.push(`<g>${vpBars.join("")}</g>`);
}
}
      // 볼린저 밴드 — 선 3개 + 옅은 음영
if (CS.ind.bb) {
const upPts = [], loPts = [];
bb.up.forEach((v, i) => { if (v != null) upPts.push(X(i).toFixed(1) + "," + Y(v).toFixed(1)); });
for (let i = n - 1; i >= 0; i--) { const v = bb.low[i]; if (v != null) loPts.push(X(i).toFixed(1) + "," + Y(v).toFixed(1)); }
const midPts = [];
bb.mid.forEach((v, i) => { if (v != null) midPts.push(X(i).toFixed(1) + "," + Y(v).toFixed(1)); });
if (upPts.length > 1 && loPts.length > 1) {
parts.push(`<polygon points="${upPts.join(" ")} ${loPts.join(" ")}" fill="var(--cs-bb)" opacity="0.14" stroke="none"/>`);
parts.push(`<polyline points="${upPts.join(" ")}" fill="none" stroke="var(--cs-bb)" stroke-width="1" stroke-dasharray="3 3" opacity="0.8" vector-effect="non-scaling-stroke"/>`);
parts.push(`<polyline points="${loPts.join(" ")}" fill="none" stroke="var(--cs-bb)" stroke-width="1" stroke-dasharray="3 3" opacity="0.8" vector-effect="non-scaling-stroke"/>`);
}
if (midPts.length > 1) parts.push(`<polyline points="${midPts.join(" ")}" fill="none" stroke="var(--cs-bb)" stroke-width="1" opacity="0.55" vector-effect="non-scaling-stroke"/>`);
}
      // 거래량
const volBody = [];
bars.forEach((b, i) => {
const v = Number(b[5]);
if (!Number.isFinite(v) || v <= 0 || !vmax) return;
const up = Number(b[4]) >= Number(b[1]);
const y = VY(v), h = Math.max(0.8, CS_VB - y);
volBody.push(`<rect x="${(X(i) - bw / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" fill="${up ? "var(--up)" : "var(--down)"}" opacity="0.32"/>`);
});
parts.push(`<g>${volBody.join("")}</g>`);
      // 캔들
const candles = [];
bars.forEach((b, i) => {
const o = Number(b[1]), h = Number(b[2]), l = Number(b[3]), c = Number(b[4]);
if (!(c > 0)) return;
const up = c >= o;
const col = up ? "var(--up)" : "var(--down)";
const x = X(i);
const yO = Y(o || c), yC = Y(c), yH = Y(h || c), yL = Y(l || c);
candles.push(`<line x1="${x.toFixed(1)}" y1="${Math.min(yH, yL).toFixed(1)}" x2="${x.toFixed(1)}" y2="${Math.max(yH, yL).toFixed(1)}" stroke="${col}" stroke-width="1" vector-effect="non-scaling-stroke"/>`);
const y1 = Math.min(yO, yC), hh = Math.max(0.9, Math.abs(yC - yO));
candles.push(`<rect x="${(x - bw / 2).toFixed(1)}" y="${y1.toFixed(1)}" width="${bw.toFixed(1)}" height="${hh.toFixed(1)}" fill="${col}"/>`);
});
parts.push(`<g>${candles.join("")}</g>`);
      // 이동평균 5 · 20 · 60
const maColors = { 5: "var(--ma5)", 20: "var(--ma20)", 60: "var(--ma60)" };
if (CS.ind.ma) mas.forEach(m => {
const pts = [];
m.vals.forEach((v, i) => { if (v != null) pts.push(X(i).toFixed(1) + "," + Y(v).toFixed(1)); });
if (pts.length < 2) return;
parts.push(`<polyline points="${pts.join(" ")}" fill="none" stroke="${maColors[m.n]}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity="0.95"/>`);
});
      // 평단·목표 가로선
refs.forEach(r => {
const y = Y(r.v).toFixed(1);
const mineLine = r.k === "utgt" || r.k === "ustop";
parts.push(`<line x1="0" y1="${y}" x2="${CS_W}" y2="${y}" stroke="${r.col}" stroke-width="${mineLine ? 1.6 : 1}" stroke-dasharray="${mineLine ? "2 3" : "5 4"}" vector-effect="non-scaling-stroke" opacity="0.9"/>`);
});
      // 전일 종가
const pc = Number(ser.prevClose) || 0;
if (pc > lo && pc < hi) {
const y = Y(pc).toFixed(1);
parts.push(`<line x1="0" y1="${y}" x2="${CS_W}" y2="${y}" stroke="var(--ink-4)" stroke-width="1" stroke-dasharray="2 4" vector-effect="non-scaling-stroke" opacity="0.65"/>`);
}
      // 현재가 점 — 오른쪽 끝을 보고 있을 때만(과거 구간을 볼 때는 찍지 않는다)
const lastC = closes[n - 1];
const atRight = i1 >= N;
if (lastC > 0 && atRight) {
parts.push(`<circle cx="${X(n - 1).toFixed(1)}" cy="${Y(lastC).toFixed(1)}" r="3.2" fill="${lastC >= (pc || closes[0]) ? "var(--up)" : "var(--down)"}" stroke="var(--surface)" stroke-width="1.4" vector-effect="non-scaling-stroke"/>`);
}
      // ── 내 매수·매도 타점 (B / S) — 1분·일봉·주봉 모두
const trows = csTradesFor(name);
const mk = csMarkGroups(trows, all, tf);
const tradeByBar = {};    // 전체 인덱스 → 그 봉의 체결(툴팁용)
let pinHtml = "";
mk.groups.forEach(g => {
if (g.i < i0 || g.i >= i1) return;
const vi = g.i - i0;
const pxAvg = g.qty > 0 ? g.amt / g.qty : 0;
if (!(pxAvg > 0)) return;
const left = (X(vi) / CS_W) * 100;
const top = (Y(csClamp(pxAvg, lo, hi)) / CS_H) * 100;
const buy = g.side === "B";
if (!tradeByBar[g.i]) tradeByBar[g.i] = [];
tradeByBar[g.i].push(g);
pinHtml += `<span class="cs-pin ${buy ? "is-buy" : "is-sell"}" style="left:${left.toFixed(2)}%;top:${top.toFixed(2)}%" title="${escHtml(csMarkTip(g))}">${buy ? "B" : "S"}${g.n > 1 ? `<span class="n">${g.n}</span>` : ""}</span>`;
});
const yPct = v => ((Y(v) / CS_H) * 100).toFixed(2);
const lastBar = bars[n - 1];
const lastUp = Number(lastBar[4]) >= Number(lastBar[1]);
      // 현재가 라벨과 겹치는 눈금은 지운다 — 축에 숫자가 포개지면 읽을 수 없다.
const curY = Y(lastC);
const axisHtml = [hi, (hi + lo) / 2, lo].map(v => {
if (Math.abs(Y(v) - curY) < 17) return "";
const txt = CS.us ? "$" + Number(v).toFixed(2) : Number(v).toLocaleString("ko-KR", { maximumFractionDigits: Number(v) >= 1000 ? 0 : 2 });
return `<span style="top:${yPct(v)}%">${txt}</span>`;
}).join("");
const xA = csLabel(bars[0][0], tf), xB = csLabel(lastBar[0], tf);
const maLast = mas.map(m => ({ n: m.n, v: m.vals[n - 1], col: maColors[m.n] }));
const refKeys = refs.map(r => r.k);   // 차트에 실제로 그린 선만 범례에 남긴다(밖이면 아래 줄이 알려 준다)
const legend = `<div class="cs-legend" id="csLegend">` +
(CS.ind.ma ? maLast.map(m => `<span style="color:${m.col}"><i></i>MA${m.n} <b style="color:var(--ink-2)" data-ma="${m.n}">${csNum(m.v)}</b></span>`).join("") : "") +
(CS.ind.bb ? `<span style="color:var(--cs-bb)"><i class="dash"></i>볼린저 ${CS_BB.n},${CS_BB.k} <b style="color:var(--ink-2)" data-bb="1">${csNum(bb.up[n - 1])} / ${csNum(bb.low[n - 1])}</b></span>` : "") +
(CS.ind.rsi ? `<span>RSI${CS_RSI_N} <b style="color:var(--ink-2)" data-rsi="1">${rsi[n - 1] == null ? "—" : rsi[n - 1].toFixed(1)}</b></span>` : "") +
(CS.ind.macd ? `<span style="color:var(--accent)"><i></i>MACD <b style="color:var(--ink-2)" data-macd="1">${macd.hist[n - 1] == null ? "—" : (macd.hist[n - 1] > 0 ? "+" : "") + macd.hist[n - 1].toFixed(2)}</b></span>` : "") +
(CS.ind.vp && vpPoc != null ? `<span style="color:var(--ink-3)"><i class="dash"></i>매물대 최대 <b style="color:var(--ink-2)" data-vp="1">${csNum(vpPoc)}</b></span>` : "") +
(avg > 0 && refKeys.indexOf("avg") >= 0 ? `<span style="color:var(--cs-avg)"><i class="dash"></i>내 평단 <b style="color:var(--ink-2)">${CS.us ? "$" + Number(avg).toFixed(2) : avg.toLocaleString()}</b></span>` : "") +
(tgt > 0 && refKeys.indexOf("tgt") >= 0 ? `<span style="color:var(--cs-tgt)"><i class="dash"></i>목표 <b style="color:var(--ink-2)">${tgt.toLocaleString()}</b></span>` : "") +
(refKeys.indexOf("utgt") >= 0 ? `<span style="color:var(--cs-tgt)"><i class="dash"></i>내 목표 <b style="color:var(--ink-2)">${csNum(refs.find(r => r.k === "utgt").v)}</b></span>` : "") +
(refKeys.indexOf("ustop") >= 0 ? `<span style="color:var(--down)"><i class="dash"></i>내 손절 <b style="color:var(--ink-2)">${csNum(refs.find(r => r.k === "ustop").v)}</b></span>` : "") +
(mk.groups.length ? `<span><i class="dash"></i>내 체결 <b class="c-up">B 매수</b> · <b class="c-down">S 매도</b></span>` : "") +
        `</div>`;
const ohlcRow = `<div class="cs-ohlc is-top" id="csOhlc" data-last="${n - 1}">${csOhlcHtml(lastBar, ser.prevClose, tf)}</div>`;
      // RSI 서브차트 — 30/70 기준선과 함께
let rsiHtml = "";
if (CS.ind.rsi) {
const RH = 60, RP = 6;
const RY = v => RP + (1 - v / 100) * (RH - RP * 2);
const rp = [];
rsi.forEach((v, i) => { if (v != null) rp.push(X(i).toFixed(1) + "," + RY(v).toFixed(1)); });
const bands = [30, 50, 70].map(v => `<line x1="0" y1="${RY(v).toFixed(1)}" x2="${CS_W}" y2="${RY(v).toFixed(1)}" stroke="var(--line-2)" stroke-width="1" stroke-dasharray="${v === 50 ? "1 4" : "4 4"}" vector-effect="non-scaling-stroke" opacity="${v === 50 ? 0.5 : 0.8}"/>`).join("");
const rv = rsi[n - 1];
rsiHtml = `<div class="cs-rsiwrap" id="csRsiWrap">
            <div class="cs-sub2"><span class="k">RSI ${CS_RSI_N} · 30 / 70</span><span class="cs-meta" id="csRsiVal">${rv == null ? "—" : rv.toFixed(1)}</span></div>
            <div class="cs-rsi">
              <svg viewBox="0 0 ${CS_W} ${RH}" preserveAspectRatio="none" role="img" aria-label="RSI ${CS_RSI_N}">
                <rect x="0" y="${RY(70).toFixed(1)}" width="${CS_W}" height="${(RY(30) - RY(70)).toFixed(1)}" fill="var(--cs-rsi-bg)" opacity="0.5"/>
                ${bands}
                ${rp.length > 1 ? `<polyline points="${rp.join(" ")}" fill="none" stroke="var(--cs-rsi)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>` : ""}
                <circle cx="${X(n - 1).toFixed(1)}" cy="${RY(rv == null ? 50 : rv).toFixed(1)}" r="2.6" fill="var(--cs-rsi)" vector-effect="non-scaling-stroke"/>
              </svg>
            </div>
          </div>`;
}
      // MACD(12,26,9) 서브패널 — 히스토그램 + 선 + 시그널
let macdHtml = "";
if (CS.ind.macd) {
const MH = 60, MP2 = 6;
const mv = macd.line, sg = macd.sig, hs = macd.hist;
const absAll = mv.concat(sg, hs).filter(v => v != null).map(v => Math.abs(v));
const mx2 = Math.max(0.0001, ...absAll);
const MY = v => MP2 + (1 - (v + mx2) / (2 * mx2)) * (MH - MP2 * 2);
const hp = [], lp = [], sp2 = [];
hs.forEach((v, i) => {
if (v == null) return;
const y0 = MY(0), y1 = MY(v);
hp.push(`<rect x="${(X(i) - bw / 2).toFixed(1)}" y="${Math.min(y0, y1).toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(0.8, Math.abs(y1 - y0)).toFixed(1)}" fill="${v >= 0 ? "var(--up)" : "var(--down)"}" opacity="0.34"/>`);
});
mv.forEach((v, i) => { if (v != null) lp.push(X(i).toFixed(1) + "," + MY(v).toFixed(1)); });
sg.forEach((v, i) => { if (v != null) sp2.push(X(i).toFixed(1) + "," + MY(v).toFixed(1)); });
const lv = mv[n - 1], sv = sg[n - 1], hv = hs[n - 1];
const fx = v => (v == null ? "—" : Math.abs(v) >= 100 ? v.toFixed(0) : v.toFixed(2));
macdHtml = `<div class="cs-rsiwrap" id="csMacdWrap">
            <div class="cs-sub2"><span class="k">MACD ${CS_MACD.f} · ${CS_MACD.s} · ${CS_MACD.sg}</span><span class="cs-meta" id="csMacdVal">${fx(lv)} · 신호 ${fx(sv)} · 히스토 ${fx(hv)}</span></div>
            <div class="cs-macd">
              <svg viewBox="0 0 ${CS_W} ${MH}" preserveAspectRatio="none" role="img" aria-label="MACD ${CS_MACD.f} ${CS_MACD.s} ${CS_MACD.sg}">
                <line x1="0" y1="${MY(0).toFixed(1)}" x2="${CS_W}" y2="${MY(0).toFixed(1)}" stroke="var(--line-2)" stroke-width="1" vector-effect="non-scaling-stroke"/>
                ${hp.join("")}
                ${lp.length > 1 ? `<polyline points="${lp.join(" ")}" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>` : ""}
                ${sp2.length > 1 ? `<polyline points="${sp2.join(" ")}" fill="none" stroke="var(--ma60)" stroke-width="1.2" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/>` : ""}
              </svg>
            </div>
          </div>`;
}
const zoomChip = (label, val) => {
const on = val === "all" ? (win.from <= 0.001 && win.to >= 0.999) : false;
return `<button type="button" class="cs-chip${on ? " is-on" : ""}" onclick="csSetWin('${val}')">${label}</button>`;
};
const zoomRow = `<div class="cs-zoom" role="group" aria-label="차트 구간">${zoomChip("전체", "all")}${zoomChip("60봉", 60)}${zoomChip("30봉", 30)}</div>`;
const note = tf === "min"
? `<div class="cs-note">1분봉은 30초마다, 일봉·주봉은 60초마다 시세 서버에서 다시 받습니다.${ser.priceOnly ? " 지금은 1분 OHLC가 아니라 체결가만 받아 선으로 그리고 있습니다." : ""} B·S 는 매매일지에 기록된 내 체결입니다.</div>`
: `<div class="cs-note">일봉은 네이버 일별 시세(약 14개월), 주봉은 그 일봉을 월~금으로 묶어 만듭니다. 오늘 봉은 장중에 계속 바뀝니다. B·S 는 매매일지 기록 위치입니다(결제일 기준으로 되돌린 날짜 포함).</div>`;
const outNote = outside.length
? `<div class="cs-outside">${outside.map(o => `<span style="color:${o.col}"><b>${o.above ? "↑" : "↓"}</b> ${o.lab} ${CS.us ? "$" + Number(o.v).toFixed(2) : o.v.toLocaleString() + "원"} · 지금 차트 범위 밖</span>`).join("")}</div>`
: "";
const winNote = (mk.skipped && tf === "min") ? `<div class="cs-outside"><span>오늘 체결 ${trows.length}건 중 ${mk.skipped}건은 기록된 시각이 장중이 아니어서 차트에 찍지 않았습니다.</span></div>` : "";
CS.geo = { n: n, bars: bars, lo: lo, hi: hi, span: span, Y: Y, ma: mas, prevClose: pc, tf: tf, i0: i0, i1: i1, N: N, trades: tradeByBar, rsi: rsi, bb: bb };
return `<div class="cs-wrap" id="csWrap" data-tf="${tf}" data-n="${N}" data-from="${i0}" data-to="${i1}">
        ${head}
        <div class="cs-sub2"><span class="cs-meta">${escHtml(sub)}${ser.priceOnly ? " · 시세만" : ""}${n < N ? ` · ${i0 + 1}~${i1} / ${N}봉` : ""}</span>${zoomRow}</div>
        ${ohlcRow}
        <div class="cs-frame">
          <div class="cs-plot" id="csPlot" data-n="${n}" data-tf="${tf}">
            <svg viewBox="0 0 ${CS_W} ${CS_H}" preserveAspectRatio="none" role="img" aria-label="${tf === "min" ? "1분" : tf === "day" ? "일봉" : "주봉"} 캔들차트">
              ${parts.join("")}
            </svg>
            ${pinHtml}
            <i class="cs-cross-v" id="csCrossV" hidden></i>
            <i class="cs-cross-h" id="csCrossH" hidden></i>
            <div class="cs-tip" id="csTip" hidden></div>
          </div>
          <div class="cs-yax" id="csYax">
            ${axisHtml}
            <span class="is-cur" id="csYcur" style="top:${yPct(lastC)}%;color:${lastUp ? "var(--up)" : "var(--down)"}">${CS.us ? "$" + Number(lastC).toFixed(2) : lastC.toLocaleString()}</span>
          </div>
        </div>
        <div class="cs-xax"><span>${xA}</span><span>${xB}</span></div>
        ${rsiHtml}
        ${macdHtml}
        ${legend}
        ${outNote}
        ${winNote}
        ${note}
      </div>`;
}
function csOhlcHtml(b, prevClose, tf) {
const o = Number(b[1]), h = Number(b[2]), l = Number(b[3]), c = Number(b[4]), v = b[5];
const usd = !!CS.us;
const fmt = x => usd ? "$" + Number(x).toFixed(2) : Number(x).toLocaleString();
const pct = prevClose > 0 ? ((c - prevClose) / prevClose) * 100 : null;
const cls = pct == null ? "" : (pct > 0 ? "c-up" : pct < 0 ? "c-down" : "");
const pctTxt = pct == null ? "" : ` <b class="${cls}">${pct > 0 ? "+" : ""}${pct.toFixed(2)}%</b>`;
return `<span><span class="k">시</span><b>${fmt(o)}</b></span>` +
        `<span><span class="k">고</span><b>${fmt(h)}</b></span>` +
        `<span><span class="k">저</span><b>${fmt(l)}</b></span>` +
        `<span><span class="k">종</span><b>${fmt(c)}</b></span>` +
        `<span><span class="k">거래량</span><b>${csVolume(v)}</b></span>` +
(pctTxt ? `<span><span class="k">전일</span>${pctTxt}</span>` : "");
}
function csSetTf(tf) {
if (tf !== "min" && tf !== "day" && tf !== "week") return;
CS.tf = tf;
CS.hover = null;
if (sheetKey) renderSheet();
const code = sheetKey ? sheetCodeOf() : "";
if (code) csLoad(code, true);
}
function csToggleInd(k) {
if (!(k in CS.ind)) return;
CS.ind[k] = !CS.ind[k];
CS.hover = null;
if (sheetKey) renderSheet();
}
    // 퀵 줌 — '전체'는 처음 상태, 60/30봉은 오른쪽 끝(최신)을 붙여 그만큼만.
function csSetWin(kind) {
const code = sheetKey ? sheetCodeOf() : "";
const ser = code ? csSeries(code, CS.tf) : null;
const N = ser && ser.bars ? ser.bars.length : 0;
if (!N) return;
if (kind === "all" || !Number(kind)) CS.wins[CS.tf] = { from: 0, to: 1 };
else {
const span = Math.max(2, Math.min(N, Number(kind)));
CS.wins[CS.tf] = { from: 1 - span / N, to: 1 };
}
CS.hover = null;
if (sheetKey) renderSheet();
}
    // 휠·트랙패드 핀치(ctrl+휠)로 확대·축소 — 커서 아래 봉이 제자리에 남는다.
function csZoomAt(frac, factor) {
const code = sheetKey ? sheetCodeOf() : "";
const ser = code ? csSeries(code, CS.tf) : null;
const N = ser && ser.bars ? ser.bars.length : 0;
if (!N) return false;
const w = csWinOf(CS.tf);
const span = w.to - w.from;
const minSpan = Math.min(1, Math.max(4 / N, 1 / N * 4));
const ns = csClamp(span * factor, Math.max(minSpan, 4 / N), 1);
const f = csClamp(frac, 0, 1);
let from = w.from + f * span - f * ns;
from = csClamp(from, 0, 1 - ns);
CS.wins[CS.tf] = { from: from, to: from + ns };
CS.hover = null;
return true;
}

    // 크로스헤어 — PC는 마우스, 폰은 손가락. 다시 그려도 짚은 자리를 기억한다.
function csBind(s, code) {
const plot = document.getElementById("csPlot");
if (!plot || !CS.geo) return;
const geo = CS.geo;
const tip = document.getElementById("csTip");
const cv = document.getElementById("csCrossV");
const chz = document.getElementById("csCrossH");
const curEl = document.getElementById("csYcur");
const ohlc = document.getElementById("csOhlc");
const rsiEl = document.getElementById("csRsiVal");
const maEls = Array.prototype.slice.call(document.querySelectorAll("#csLegend [data-ma]"));
const n = geo.n, bars = geo.bars;
const fmtP = v => (CS.us ? "$" + Number(v).toFixed(2) : Number(v).toLocaleString());
const paint = frac => {
const f = Math.max(0, Math.min(1, frac));
const i = Math.max(0, Math.min(n - 1, Math.round(f * (n - 1))));
const b = bars[i];
const px = Number(b[4]);
const left = ((i + 0.5) / n) * 100;
const top = (geo.Y(px) / CS_H) * 100;
if (cv) { cv.hidden = false; cv.style.left = left.toFixed(2) + "%"; }
if (chz) { chz.hidden = false; chz.style.top = top.toFixed(2) + "%"; }
if (curEl) { curEl.style.top = top.toFixed(2) + "%"; curEl.textContent = fmtP(px); }
if (ohlc) ohlc.innerHTML = csOhlcHtml(b, geo.prevClose, geo.tf);
geo.ma.forEach(m => {
const el = maEls.find(x => x.dataset.ma === String(m.n));
if (!el) return;
const v = m.vals[i];
el.textContent = v == null ? "—" : v.toLocaleString("ko-KR", { maximumFractionDigits: CS.us ? 2 : 0 });
});
const rv = geo.rsi ? geo.rsi[i] : null;
if (rsiEl) rsiEl.textContent = rv == null ? "—" : rv.toFixed(1);
if (tip) {
const pct = geo.prevClose > 0 ? ((px - geo.prevClose) / geo.prevClose) * 100 : null;
const tr = (geo.trades && geo.trades[geo.i0 + i]) || null;
tip.hidden = false;
tip.innerHTML = `<div class="t-h"><b>${csLabelLong(b[0], geo.tf)}</b><em>${geo.tf === "min" ? "1분" : geo.tf === "day" ? "일봉" : "주봉"}</em></div>` +
            `<div class="t-r"><span>${fmtP(px)}</span>` +
(pct == null ? "" : `<b class="${pct > 0 ? "up" : pct < 0 ? "down" : ""}">${pct > 0 ? "+" : ""}${pct.toFixed(2)}%</b>`) + `</div>` +
            `<div class="t-r"><span>거래량</span><b>${csVolume(b[5])}</b></div>` +
(rv != null ? `<div class="t-r"><span>RSI${CS_RSI_N}</span><b>${rv.toFixed(1)}</b></div>` : "") +
(tr ? tr.map(g => `<div class="t-r"><span>${g.side === "B" ? "내 매수" : "내 매도"}${g.n > 1 ? " " + g.n + "건" : ""}</span><b>${fmtP(g.qty > 0 ? g.amt / g.qty : 0)} · ${CS.us ? g.qty.toFixed(2) : g.qty.toLocaleString() + "주"}</b></div>`).join("") : "");
const rect = plot.getBoundingClientRect();
const tw = tip.offsetWidth || 120, th = tip.offsetHeight || 54;
const xPx = (left / 100) * rect.width;
const yPx = (top / 100) * rect.height;
tip.style.left = Math.max(2, Math.min(rect.width - tw - 2, xPx - tw / 2)).toFixed(1) + "px";
tip.style.top = Math.max(2, Math.min(rect.height - th - 2, yPx - th - 10)).toFixed(1) + "px";
}
};
const clear = () => {
if (tip) tip.hidden = true;
if (cv) cv.hidden = true;
if (chz) chz.hidden = true;
if (ohlc) ohlc.innerHTML = csOhlcHtml(bars[n - 1], geo.prevClose, geo.tf);
maEls.length && geo.ma.forEach(m => {
const el = maEls.find(x => x.dataset.ma === String(m.n));
if (el) { const v = m.vals[n - 1]; el.textContent = csNum(v); }
});
if (rsiEl) { const v = geo.rsi ? geo.rsi[n - 1] : null; rsiEl.textContent = v == null ? "—" : v.toFixed(1); }
if (curEl) { curEl.textContent = fmtP(Number(bars[n - 1][4])); curEl.style.top = ((geo.Y(Number(bars[n - 1][4])) / CS_H) * 100).toFixed(2) + "%"; }
};
const at = ev => {
const r = plot.getBoundingClientRect();
if (!r.width) return;
const f = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width));
CS.hover = f;
paint(f);
};
plot.onpointerdown = ev => { CS.drag = true; try { plot.setPointerCapture(ev.pointerId); } catch (e) { MC.warn("portfolio-deep.js:4449 csBind", e); } at(ev); };
plot.onpointermove = ev => {
if (ev.pointerType === "touch" && !CS.drag) return;   // 폰은 누르고 있을 때만
at(ev);
};
const end = () => { CS.drag = false; };
plot.onpointerup = end;
plot.onpointercancel = end;
plot.onpointerleave = ev => {
        // 폰은 손가락을 떼도 방금 짚은 봉을 계속 보여 준다 — 다음에 다른 곳을 누를 때까지.
if (CS.drag || (ev && ev.pointerType === "touch")) return;
CS.hover = null;
clear();
};
      // 확대·축소 — ctrl/⌘+휠(맥 트랙패드 핀치 포함). 그냥 휠은 시트 스크롤에 맡긴다.
plot.addEventListener("wheel", ev => {
if (!(ev.ctrlKey || ev.metaKey)) return;
ev.preventDefault();
const r = plot.getBoundingClientRect();
if (!r.width) return;
const f = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width));
if (csZoomAt(f, ev.deltaY > 0 ? 1.2 : 0.83) && sheetKey) renderSheet();
}, { passive: false });
if (CS.hover != null) paint(CS.hover);
}

    // 시트가 열려 있는 동안 시세·차트를 따라가게 하는 얇은 연결
function csRefresh() {
if (!sheetKey) return;
const code = sheetCodeOf();
if (code) csLoad(code);
}
   // 검증용
function mktCapTxt(v, usd) {
const n = Number(v) || 0;
if (n <= 0) return "—";
if (usd) return n >= 1e12 ? "$" + (n / 1e12).toFixed(2) + "T" : "$" + (n / 1e9).toFixed(0) + "B";
if (n >= 1e12) return (n / 1e12).toFixed(0) + "조";
return Math.round(n / 1e8).toLocaleString() + "억";
}
async function mktPollHeat(force) {
if (MKTH.busy) return;
if (!force && Date.now() - MKTH.at < 55000) return;
MKTH.busy = true;
const j = await fdGet("?heatmap=1");
MKTH.busy = false;
if (!j || !j.heatmap) {
const box = document.getElementById("mktWrap");
if (box && !MKTH.data) box.innerHTML = `<div class="tm-empty">지금은 시장 히트맵을 받아올 수 없습니다. 잠시 후 다시 시도합니다.</div>`;
return;
}
MKTH.data = j.heatmap;
MKTH.at = Date.now();
      // 주도주 자동 포커스와 같은 규칙 — 장중이 아니면 미국을 먼저 보여 준다(사용자가 고르면 그대로).
if (!MKTH.touched && LEAD && LEAD.market) MKTH.market = LEAD.market === "us" ? "us" : LEAD.market;
mktRender();
}
function setMktHeat(m) {
if (m !== "kospi" && m !== "kosdaq" && m !== "us") return;
MKTH.market = m;
MKTH.touched = true;
mktRender();
}
function mktRows() {
const d = MKTH.data || {};
return (d[MKTH.market] || []).filter((r) => Number(r.marketCap) > 0);
}
function mktRender() {
const wrap = document.getElementById("mktWrap");
const meta = document.getElementById("mktMeta");
const sumEl = document.getElementById("mktSum");
if (!wrap) return;
[["mktKospi", "kospi"], ["mktKosdaq", "kosdaq"], ["mktUs", "us"]].forEach(([id, m]) => {
const el = document.getElementById(id);
if (!el) return;
el.classList.toggle("is-on", MKTH.market === m);
el.setAttribute("aria-selected", MKTH.market === m ? "true" : "false");
});
const rows = mktRows();
if (meta) {
const t = MKTH.at ? qtClock(MKTH.at) : "";
meta.textContent = (MKTH.market === "us" ? "미국 · 대표주 " + rows.length : (MKTH.market === "kospi" ? "코스피" : "코스닥") + " · 시총 상위 15")
+ (t ? " · " + t + " 갱신" : "");
}
if (!rows.length) {
wrap.innerHTML = `<div class="tm-empty">${MKTH.data ? "이 시장의 시총 순위를 받지 못했습니다." : "불러오는 중…"}</div>`;
if (sumEl) sumEl.textContent = "";
return;
}
const usd = MKTH.market === "us";
const upN = rows.filter((r) => Number(r.pct) > 0).length;
const dnN = rows.filter((r) => Number(r.pct) < 0).length;
const capSum = rows.reduce((a, r) => a + Number(r.marketCap || 0), 0);
if (sumEl) {
sumEl.innerHTML = `${rows.length}종목 · <b>${mktCapTxt(capSum, usd)}</b> 합계 · 상승 <b class="up">${upN}</b> · 하락 <b class="down">${dnN}</b>`;
}
const rect = wrap.getBoundingClientRect();
const W = Math.max(260, Math.round(rect.width || 760));
      // 좁은 화면 — 트리맵이 손톱만 해지므로 비중 막대 줄로 세운다(포트폴리오 히트맵과 같은 방식).
if (W < 520) {
wrap.classList.add("is-list");
const sorted = rows.slice().sort((a, b) => Number(b.marketCap) - Number(a.marketCap));
const maxAbsN = Math.max(1, ...sorted.map((r) => Math.abs(Number(r.pct) || 0)));
wrap.innerHTML = sorted.map((r) => {
const p = Number(r.pct);
const wgt = capSum ? (Number(r.marketCap) / capSum) * 100 : 0;
const pCls = !Number.isFinite(p) || p === 0 ? "flat" : p > 0 ? "c-up" : "c-down";
const pTxt = Number.isFinite(p) ? (p > 0 ? "+" : p < 0 ? "−" : "") + Math.abs(p).toFixed(2) + "%" : "—";
const bg = !Number.isFinite(p) || p === 0 ? "var(--line)"
: p > 0 ? `rgba(191,59,47,${(0.10 + 0.26 * Math.min(1, Math.abs(p) / maxAbsN)).toFixed(3)})`
: `rgba(32,90,158,${(0.10 + 0.26 * Math.min(1, Math.abs(p) / maxAbsN)).toFixed(3)})`;
return `<div class="tm-row" role="button" tabindex="0" data-mk="${escHtml(r.code)}" onclick="mktOpen(this)" onkeydown="mktKey(event,this)"
            title="${escHtml(r.name)}${r.sector ? " · " + escHtml(r.sector) : ""} · 시총 ${mktCapTxt(r.marketCap, usd)} · ${usd ? "$" : ""}${Number(r.price || 0).toLocaleString(usd ? "en-US" : "ko-KR")}${usd ? "" : "원"}">
            <i class="tm-fill" style="width:${wgt.toFixed(1)}%;background:${bg}"></i>
            <span class="tm-rn">${escHtml(r.name)}</span>
            <span class="tm-rv ${pCls}">${pTxt}</span>
            <span class="tm-rw">${mktCapTxt(r.marketCap, usd)}</span>
          </div>`;
}).join("");
return;
}
wrap.classList.remove("is-list");
const H = Math.max(220, Math.round(rect.height || 336));
const capSort = rows.slice().sort((a, b) => Number(b.marketCap) - Number(a.marketCap));
const floor = capSum * 0.016;   // 작은 종목도 읽히게 — 칸 안 숫자는 실제 값
const items = capSort.map((r) => Object.assign({}, r, { w: Math.max(floor, Number(r.marketCap) || 0) }));
const wSum = items.reduce((a, r) => a + r.w, 0) || 1;
items.forEach((r) => { r.a = (r.w / wSum) * W * H; });
const out = [];
moTreemap(items, 0, 0, W, H, out);
const maxAbs = Math.max(1, ...items.map((r) => Math.abs(Number(r.pct) || 0)));
const dark = document.documentElement.getAttribute("data-theme") === "dark";
wrap.innerHTML = out.map((r) => {
const p = Number(r.pct);
const fin = Number.isFinite(p);
const intens = fin ? Math.min(1, Math.abs(p) / maxAbs) : 0;
const al = 0.13 + 0.42 * intens;
const bg = !fin || p === 0
? (dark ? "rgba(255,255,255,0.05)" : "rgba(23,21,15,0.045)")
: p > 0
? `linear-gradient(158deg, rgba(191,59,47,${(al * 0.72).toFixed(3)}) 0%, rgba(176,44,36,${al.toFixed(3)}) 100%)`
: `linear-gradient(158deg, rgba(32,90,158,${(al * 0.72).toFixed(3)}) 0%, rgba(24,72,132,${al.toFixed(3)}) 100%)`;
const tiny = r.w < 64 || r.h < 34;
const compact = !tiny && (r.w < 96 || r.h < 58);
const big = !compact && !tiny && r.w > 190 && r.h > 110;
const pTxt = fin ? (p > 0 ? "+" : p < 0 ? "−" : "") + Math.abs(p).toFixed(2) + "%" : "—";
const pCls = !fin || p === 0 ? "flat" : p > 0 ? "up" : "down";
const nm = String(r.name).replace(/\s*(주식회사|\(주\))$/, "").replace(/\s*\([^)]*\)\s*$/, "").trim() || String(r.name);
const pxTxt = Number(r.price || 0).toLocaleString(usd ? "en-US" : "ko-KR", { maximumFractionDigits: 2 });
const pxShow = usd ? "$" + pxTxt : pxTxt + "원";
return `<div class="tm-cell${tiny ? " is-tiny" : compact ? " is-compact" : big ? " is-big" : ""}" role="button" tabindex="0" data-mk="${escHtml(r.code)}"
          onclick="mktOpen(this)" onkeydown="mktKey(event,this)"
          style="left:${(r.x / W * 100).toFixed(3)}%;top:${(r.y / H * 100).toFixed(3)}%;width:${(r.w / W * 100).toFixed(3)}%;height:${(r.h / H * 100).toFixed(3)}%;background:${bg}"
          title="${escHtml(r.name)}${r.sector ? " · " + escHtml(r.sector) : ""} · 시총 ${mktCapTxt(r.marketCap, usd)} · ${fin ? pTxt : "—"} · ${pxShow}"
          aria-label="${escHtml(r.name)} 상세">
          <div class="n">${escHtml(nm)}</div>
          <div class="p ${pCls}">${pTxt}</div>
          ${compact || tiny ? "" : `<div class="w">${mktCapTxt(r.marketCap, usd)} · ${pxShow}</div>`}
          ${big && r.sector ? `<div class="sec">${escHtml(r.sector)}</div>` : ""}
        </div>`;
}).join("");
}
function mktOpen(el) {
const code = el && el.dataset ? el.dataset.mk : "";
if (!code) return;
const r = mktRows().find((x) => String(x.code).toUpperCase() === code.toUpperCase());
if (!r) return;
openLeadSheet(code, r.name_kr || r.name, MKTH.market, "lead");
}
function mktKey(e, el) {
if (e.key === "Enter" || e.key === " ") { e.preventDefault(); mktOpen(el); }
}

function xrClassOf(h) {
const nm = String(h.name || "");
if (XR_GOLD_RE.test(nm)) return "gold";
if (XR_ETF_RE.test(nm)) return "etf";
if (h.isUS) return "etf";
return "kr";
}
function xrNow() {
const holds = (typeof moHoldList === "function" ? moHoldList() : []) || [];
const cashInfo = typeof holdingsCashNow === "function" ? holdingsCashNow() : { cash: 0, coin: 0 };
const stockTotal = holds.reduce((a, h) => a + (Number(h.evlt) || 0), 0);
const cash = Number(cashInfo.cash) || 0, coin = Number(cashInfo.coin) || 0;
const total = stockTotal + cash + coin;
const byCls = { kr: 0, etf: 0, gold: 0, coin, cash };
holds.forEach((h) => { byCls[xrClassOf(h)] += Number(h.evlt) || 0; });
      // 오늘 손익 — 수량 × (현재가 − 전일 종가). 현재가·등락률은 5초 시세에서 온다.
const rows = holds.map((h) => {
const p = Number(h.pct);
const ev = Number(h.evlt) || 0;
const v = Number.isFinite(p) && ev > 0 && p > -100 ? ev * (1 - 1 / (1 + p / 100)) : 0;
return { name: h.name, acct: h.acct, v, pct: Number.isFinite(p) ? p : null, evlt: ev };
});
const stockToday = rows.reduce((a, r) => a + r.v, 0);
const t = typeof periodStat === "function" ? periodStat("today") : null;
const todayTotal = t && Number.isFinite(Number(t.inv_return_krw)) ? Number(t.inv_return_krw) : stockToday;
return { holds, stockTotal, cash, coin, total, byCls, rows, stockToday, todayTotal };
}
function xrRender() {
const meta = document.getElementById("xrMeta");
if (!meta || !payload) return;
const x = xrNow();
const sig = [Math.round(x.total), Math.round(x.stockTotal), Math.round(x.cash), Math.round(x.coin), Math.round(x.todayTotal), XR.wfMode || "all"]
.concat(x.holds.map((h) => Math.round(Number(h.evlt) || 0) + ":" + (Number.isFinite(Number(h.pct)) ? Number(h.pct).toFixed(2) : "-"))).join("|");
if (sig === XR.sig) { xrWhatIf(XR.whatIf, true); return; }
XR.sig = sig;
const nHold = x.holds.length;
meta.textContent = nHold ? `${nHold}종목 · ${Math.round(x.total).toLocaleString()}원` : "보유 종목 없음";
      // ── 집중도: 최대 비중 종목 + HHI(종목별 비중 제곱합)
const sumEv = x.stockTotal || 0;
const w = x.holds.map((h) => (sumEv ? (Number(h.evlt) || 0) / sumEv : 0)).sort((a, b) => b - a);
const top = w[0] || 0;
const hhi = w.reduce((a, v) => a + v * v, 0);
const topH = x.holds.slice().sort((a, b) => (Number(b.evlt) || 0) - (Number(a.evlt) || 0))[0];
      // 0.30(사실상 한 종목) 을 게이지 끝으로 — 1/종목수가 아니라 '쏠림'이 읽히는 축.
const dot = Math.max(0, Math.min(100, (top / 0.6) * 100));
const dotEl = document.getElementById("xrConcDot");
if (dotEl) dotEl.style.left = dot.toFixed(1) + "%";
const topEl = document.getElementById("xrConcTop");
if (topEl) topEl.innerHTML = nHold
? `최대 <b>${(top * 100).toFixed(1)}%</b> · HHI ${hhi.toFixed(3)}`
: "—";
const noteEl = document.getElementById("xrConcNote");
if (noteEl) {
if (!nHold) noteEl.textContent = "보유 종목이 없어 집중도를 계산할 수 없습니다.";
else {
const lvl = hhi >= 0.25 ? "집중" : hhi >= 0.12 ? "보통" : "분산";
noteEl.innerHTML = `<b>${escHtml(topH ? topH.name : "")}</b> 이(가) 주식의 <b>${(top * 100).toFixed(1)}%</b> — 종목 수 ${nHold}개, 진단은 <b>${lvl}</b>.`
+ (hhi >= 0.25 ? " 한 종목이 흔들리면 총자산이 그만큼 흔들립니다." : hhi >= 0.12 ? " 상위 종목 몇 개가 방향을 정합니다." : " 여러 종목에 고르게 퍼져 있습니다.");
}
}
      // ── 자산군 구성
const stack = document.getElementById("xrStack");
const leg = document.getElementById("xrLeg");
const mixSum = document.getElementById("xrMixSum");
const tot = x.total || 0;
const cls = XR_CLS.map((c) => ({ k: c.k, label: c.label, color: c.color, v: x.byCls[c.k] || 0 })).filter((c) => c.v > 0);
if (mixSum) mixSum.innerHTML = tot ? `총 <b>${Math.round(tot).toLocaleString()}원</b>` : "—";
if (stack && leg) {
if (!tot) { stack.innerHTML = ""; leg.innerHTML = `<span style="color:var(--ink-4)">담을 자산이 없습니다</span>`; }
else {
stack.innerHTML = cls.map((c) => `<i style="width:${((c.v / tot) * 100).toFixed(2)}%;background:${c.color}"></i>`).join("");
leg.innerHTML = cls.map((c) => {
const pc = (c.v / tot) * 100;
const amt = c.k === "coin" ? "$" + (c.v / (qtFxRate() || 1)).toFixed(2) : Math.round(c.v).toLocaleString() + "원";
return `<span><i style="background:${c.color}"></i>${c.label}<b>${pc.toFixed(1)}%</b><em>${amt}</em></span>`;
}).join("");
}
}
      // ── 오늘 손익 기여도 워터폴
xrWaterfall(x);
      // ── What-If
const baseEl = document.getElementById("xrWiBase");
if (baseEl) baseEl.innerHTML = x.stockTotal ? `주식 <b>${Math.round(x.stockTotal).toLocaleString()}원</b>` : "주식 0원";
xrWhatIf(XR.whatIf, true);
}
function xrWaterfall(x) {
const box = document.getElementById("xrWf");
const sumEl = document.getElementById("xrWfSum");
if (!box) return;
      // 종목별 기여도만 세운다 — 수량 × (현재가 − 전일 종가) 로 1원까지 셈이 맞는다.
      // 장부의 '오늘 손익'에는 현금·코인·환율이 섞여 있어 그 차이를 막대로 지어내지 않고 각주로만 적는다.
const boxW = Math.max(260, Math.round(box.getBoundingClientRect().width || 520));
const narrow = boxW < 480;
      // v10 — [전체|계좌별]: 같은 오늘 기여를 계좌 단위로 묶어서도 본다(막대 정의는 그대로).
const byAcct = XR.wfMode === "acct";
const srcRows = byAcct
? (() => {
const m = new Map();
x.rows.forEach((r) => { const k = r.acct || "kiwoom"; m.set(k, (m.get(k) || 0) + r.v); });
return Array.from(m.entries()).map(([k, v]) => ({ name: acctNameOf(k), v: v, acct: k }));
})()
: x.rows;
const keep = narrow ? 4 : (byAcct ? 6 : 5);   // 좁은 화면은 이름표가 겹치지 않게 한 칸 덜 세운다
const sorted = srcRows.filter((r) => Math.abs(r.v) >= 1).sort((a, b) => Math.abs(b.v) - Math.abs(a.v));
const named = sorted.slice(0, keep);
const restV = sorted.slice(keep).reduce((a, r) => a + r.v, 0);
const bars = named.map((r) => ({ name: r.name, v: r.v }));
if (sorted.length > keep) bars.push({ name: `기타 ${sorted.length - keep}종목`, v: restV });
bars.sort((a, b) => b.v - a.v);      // 큰 상승 → 큰 하락 순 — 계단이 한 방향으로 읽힌다
const total = bars.reduce((a, b) => a + b.v, 0);
const t = Number(x.todayTotal) || 0;
if (sumEl) {
sumEl.innerHTML = `${byAcct ? "계좌 주식" : "주식 합계"} <b class="${total > 0 ? "c-up" : total < 0 ? "c-down" : ""}">${total > 0 ? "+" : ""}${Math.round(total).toLocaleString()}원</b>`;
}
      // 같은 그림을 보면서 무엇을 세는지 헷갈리지 않게 각주를 모드에 맞춘다.
const tipEl = box.parentElement ? box.parentElement.querySelector(".xr-wf-tip") : null;
if (tipEl) {
tipEl.textContent = byAcct
? "막대는 오늘 그 계좌의 주식이 총자산을 얼마나 움직였는지(수량 × 전일 종가 대비)입니다. 현금·코인·환율은 넣지 않았습니다."
: "막대는 오늘 그 종목이 총자산을 얼마나 움직였는지(수량 × 전일 종가 대비)입니다. 현금·코인·환율은 나머지 한 칸으로 묶었습니다.";
}
if (!bars.length) { box.innerHTML = `<div class="sh-empty">${byAcct ? "오늘 손익 기여도를 계산할 계좌가 없습니다." : "오늘 손익 기여도를 계산할 종목이 없습니다."}</div>`; return; }
const W = boxW;
const H = 176, PT = 24, PB = 34, IH = H - PT - PB;
let cum = 0;
const steps = [];
bars.forEach((b) => { const a0 = cum, e = cum + b.v; steps.push({ name: b.name, from: a0, to: e, v: b.v }); cum = e; });
const ends = steps.flatMap((s2) => [s2.from, s2.to]).concat([0, total]);
const maxPos = Math.max(0, ...ends), maxNeg = Math.min(0, ...ends);
const span = (maxPos - maxNeg) || 1;
const Y = (v) => PT + ((maxPos - v) / span) * IH;
const n = bars.length + 1;
const gap = 8;
const bw = Math.max(8, Math.min(72, (W - gap * (n + 1)) / n));
const used = n * bw + (n + 1) * gap;
const off = Math.max(0, (W - used) / 2);
const cx = (i) => off + gap + i * (bw + gap) + bw / 2;
const zero = Y(0);
const parts = [];
parts.push(`<line x1="0" y1="${zero.toFixed(1)}" x2="${W}" y2="${zero.toFixed(1)}" stroke="var(--line-2)" stroke-width="1"/>`);
const label = (v) => {
const a = Math.abs(Math.round(v));
if (narrow && a >= 10000) return (v > 0 ? "+" : v < 0 ? "−" : "") + (a / 10000).toFixed(a >= 1000000 ? 0 : 1) + "만";
return (v > 0 ? "+" : v < 0 ? "−" : "") + a.toLocaleString();
};
      // 값은 위 한 줄에 모아 둔다 — 막대 끝에 붙이면 아래 이름 줄과 부딪힌다.
steps.forEach((s2, i) => {
const x0 = cx(i) - bw / 2;
const yTop = Math.min(Y(s2.from), Y(s2.to));
const h = Math.max(2, Math.abs(Y(s2.from) - Y(s2.to)));
const col = s2.v >= 0 ? "var(--up)" : "var(--down)";
parts.push(`<rect x="${x0.toFixed(1)}" y="${yTop.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="2.5" fill="${col}" opacity="0.84"><title>${escHtml(s2.name)} ${label(s2.v)}원</title></rect>`);
if (i < steps.length - 1) {
const yEnd = Y(s2.to);
parts.push(`<line x1="${(x0 + bw).toFixed(1)}" y1="${yEnd.toFixed(1)}" x2="${(cx(i + 1) - bw / 2).toFixed(1)}" y2="${yEnd.toFixed(1)}" stroke="var(--line-2)" stroke-width="1" stroke-dasharray="2 3"/>`);
}
const lab = String(s2.name).replace(/^(TIGER|KODEX|ACE|SOL|PLUS|RISE|HANARO)\s+/, "").replace(/\s+/g, "");
parts.push(`<text x="${cx(i).toFixed(1)}" y="${(H - 18).toFixed(1)}" text-anchor="middle" fill="var(--ink-4)" font-size="9.5">${escHtml(lab.length > 5 ? lab.slice(0, 5) : lab)}</text>`);
parts.push(`<text x="${cx(i).toFixed(1)}" y="13" text-anchor="middle" fill="${s2.v >= 0 ? "var(--up)" : "var(--down)"}" font-size="${bw < 52 ? 8.6 : 10}" font-weight="600">${label(s2.v)}</text>`);
});
      // 합계 막대 — 오늘 주식 기여의 끝
const ti = bars.length;
const x0 = cx(ti) - bw / 2;
const yT = Math.min(Y(0), Y(total)), hT = Math.max(2, Math.abs(Y(0) - Y(total)));
parts.push(`<rect x="${x0.toFixed(1)}" y="${yT.toFixed(1)}" width="${bw.toFixed(1)}" height="${hT.toFixed(1)}" rx="2.5" fill="var(--ink)" opacity="0.86"><title>주식 합계 ${label(total)}원</title></rect>`);
parts.push(`<text x="${cx(ti).toFixed(1)}" y="${(H - 18).toFixed(1)}" text-anchor="middle" fill="var(--ink-3)" font-size="9.5" font-weight="600">주식 합계</text>`);
parts.push(`<text x="${cx(ti).toFixed(1)}" y="13" text-anchor="middle" fill="var(--ink)" font-size="${bw < 52 ? 8.6 : 10}" font-weight="700">${label(total)}</text>`);
const diff = t - total;
box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="오늘 손익 기여도 워터폴">${parts.join("")}</svg>`
+ (Math.abs(diff) >= 1
? `<div class="xr-wf-tip">장부의 오늘 전체 손익은 <b style="color:${t >= 0 ? "var(--up)" : "var(--down)"}">${label(t)}원</b> — 주식 말고 현금·코인·환율에서 온 ${Math.abs(Math.round(diff)).toLocaleString()}원이 더해진 값입니다.</div>`
: "");
}
function xrWhatIf(v, quiet) {
XR.whatIf = Number(v) || 0;
const x = xrNow();
const delta = x.stockTotal * (XR.whatIf / 100);
const out = document.getElementById("xrWiOut");
const sub = document.getElementById("xrWiSub");
const rng = document.getElementById("xrWi");
if (rng && Number(rng.value) !== XR.whatIf) rng.value = String(XR.whatIf);
if (out) {
out.className = "xr-wi-out " + (delta > 0 ? "c-up" : delta < 0 ? "c-down" : "");
out.innerHTML = XR.whatIf === 0
? `변동 없음<small>총자산 ${Math.round(x.total).toLocaleString()}원</small>`
: `${delta > 0 ? "+" : ""}${Math.round(delta).toLocaleString()}원<small>총자산 ${Math.round(x.total + delta).toLocaleString()}원</small>`;
}
if (sub) {
sub.textContent = x.stockTotal
? `주식 ${Math.round(x.stockTotal).toLocaleString()}원 × ${XR.whatIf > 0 ? "+" : ""}${XR.whatIf}%`
: "보유 주식이 없습니다";
}
if (!quiet) { /* 입력 중에는 다시 그리지 않는다 — 슬라이더가 튀지 않게 */ }
}

function obNum(v) { const n = Number(v); return Number.isFinite(n) ? n.toLocaleString("ko-KR") : "—"; }
function obGaugeOf(d) {
const totS = Number(d.totalSell) || d.sell.reduce((a, x) => a + (Number(x.count) || 0), 0);
const totB = Number(d.totalBuy) || d.buy.reduce((a, x) => a + (Number(x.count) || 0), 0);
const sum = totS + totB || 1;
const sPct = (totS / sum) * 100;
return { totS: totS, totB: totB, sPct: sPct, bPct: 100 - sPct };
}
function obRowsHtml(d) {
const list = d.sell.concat(d.buy);
const maxCnt = Math.max(1, ...list.map((x) => Number(x.count) || 0));
const row = (x, side) => `<div class="ob-r ${side}"><span class="px">${obNum(x.price)}</span>` +
        `<span class="bar"><i style="--w:${(((Number(x.count) || 0) / maxCnt) * 100).toFixed(1)}%"></i></span>` +
        `<span class="qty">${obNum(x.count)}</span></div>`;
return d.sell.map((x) => row(x, "sell")).join("") + d.buy.map((x) => row(x, "buy")).join("");
}
function obMidHtml(d, q) {
const cur = q && Number(q.price) > 0 ? Number(q.price) : null;
const pct = q && Number.isFinite(Number(q.pct)) ? Number(q.pct) : NaN;
return `<div class="ob-mid"><span class="cur">${cur != null ? obNum(cur) + "원" : "현재가 —"}</span>` +
        `<span class="t">${d.sell.length + d.buy.length}호가 · 잔량(주)</span>` +
        `<span class="d ${!Number.isFinite(pct) ? "" : pct > 0 ? "c-up" : pct < 0 ? "c-down" : ""}">${Number.isFinite(pct) ? (pct > 0 ? "+" : "") + pct.toFixed(2) + "%" : ""}</span></div>`;
}
function obGaugeHtml(d) {
const g = obGaugeOf(d);
const lead = g.bPct >= g.sPct ? "매수" : "매도";
return `<div class="ob-gauge">` +
        `<div class="lab"><span>매도 <b>${obNum(g.totS)}</b></span><span>매수 <b>${obNum(g.totB)}</b></span></div>` +
        `<div class="track"><i class="s" style="width:${g.sPct.toFixed(1)}%"></i><i class="b" style="width:${g.bPct.toFixed(1)}%"></i></div>` +
        `<div class="cap">${lead} 우위 <b>${Math.max(g.sPct, g.bPct).toFixed(1)}%</b> — 위가 매도(파랑), 아래가 매수(빨강)이고 막대 길이는 그 호가의 잔량입니다. 장중에는 5초마다 다시 받습니다.</div>` +
        `</div>`;
}
function obHeadHtml(d) {
return `<div class="ob-head"><span class="k">호가 · 매도/매수 잔량</span><span class="s">${d ? "네이버 10호가 · " + qtClock(OB.at) : "불러오는 중"}</span></div>`;
}
function obBoxHtml(code, q) {
if (!code || qtIsUS(code)) return "";
const d = OB.code === code ? OB.data : null;
const inner = d
? `<div class="ob-rows">${obRowsHtml(d)}${obMidHtml(d, q)}</div>${obGaugeHtml(d)}`
: `<div class="ob-load">호가를 불러오는 중…</div>`;
return `<div class="ob-box" id="obBox" data-code="${escHtml(code)}" data-ready="${d ? 1 : ""}">${obHeadHtml(d)}${inner}</div>`;
}
    // 같은 호가 단계면 DOM을 그대로 두고 잔량 막대만 부드럽게 움직인다(transition: width .4s).
function obPatch(box, d, q) {
const rows = box.querySelectorAll(".ob-r");
const list = d.sell.concat(d.buy);
if (rows.length !== list.length) return false;
for (let i = 0; i < rows.length; i++) {
const pxEl = rows[i].querySelector(".px");
if (!pxEl || pxEl.textContent.trim() !== obNum(list[i].price)) return false;
}
const maxCnt = Math.max(1, ...list.map((x) => Number(x.count) || 0));
rows.forEach((r, i) => {
const bar = r.querySelector(".bar i"), qty = r.querySelector(".qty");
if (bar) bar.style.setProperty("--w", (((Number(list[i].count) || 0) / maxCnt) * 100).toFixed(1) + "%");
if (qty) qty.textContent = obNum(list[i].count);
});
const mid = box.querySelector(".ob-mid"), g = box.querySelector(".ob-gauge");
if (mid) mid.outerHTML = obMidHtml(d, q);
if (g) g.outerHTML = obGaugeHtml(d);
const head = box.querySelector(".ob-head .s");
if (head) head.textContent = "네이버 10호가 · " + qtClock(OB.at);
return true;
}
function obRender(q) {
const box = document.getElementById("obBox");
if (!box || !OB.data) return;
if (box.dataset.ready === "1" && obPatch(box, OB.data, q)) return;
box.dataset.ready = "1";
box.innerHTML = obHeadHtml(OB.data) +
        `<div class="ob-rows">${obRowsHtml(OB.data)}${obMidHtml(OB.data, q)}</div>` + obGaugeHtml(OB.data);
}
async function obLoad(code, q) {
if (!code || qtIsUS(code)) return;
const box = document.getElementById("obBox");
if (!box) return;
box.dataset.code = code;
const open = q && String(q.marketStatus || "").toUpperCase() === "OPEN";
const fresh = OB.code === code && OB.data && Date.now() - OB.at < (open ? 5000 : 60000);
if (fresh) { obRender(q); return; }
if (OB.busy) return;
OB.busy = true;
const j = await fdGet("?orderbook=" + code);
OB.busy = false;
const d = j && j.orderbook ? j.orderbook[code] : null;
if (!d) {
if (OB.code !== code) { OB.code = code; OB.data = null; }
const b = document.getElementById("obBox");
if (b && OB.code === code) {
b.dataset.ready = "";
b.innerHTML = `<div class="ob-head"><span class="k">호가 · 매도/매수 잔량</span><span class="s">지금은 받을 수 없음</span></div><div class="ob-load">호가를 받아오지 못했습니다. 잠시 후 다시 시도합니다.</div>`;
}
return;
}
OB.code = code; OB.data = d; OB.at = Date.now();
obRender(q);
}

    /* ══════════════════════════════════════════════════════════════
       v17 — B. 실전 기능: 체결 피드 · 리밸런싱 · 면적차트 · 배당 플래너
       ══════════════════════════════════════════════════════════════ */
(function () {
      "use strict";
const V = window.V17;
if (!V) return;
const esc = V.esc;

      /* ── 26 — 오늘 체결 영수증 피드 ───────────────────────── */
function buildTradeFeed() {
if (document.getElementById("v17TradeFeed")) return;
const grid = document.querySelector("#portfolioView .hold-grid");
if (!grid) return;
const sec = V.section("v17TradeFeed", "오늘 체결 영수증", "키움 · ISA · OKX 실체결", "오늘 0건");
sec.innerHTML += `<div class="v17-body"><div id="v17FeedList" class="v17-feed"></div>
          <div class="v17-row u-justify-content-space-between" >
            <span class="v17-note" id="v17FeedNote"></span>
            <button class="v17-btn" type="button" data-feed-more>매매일지 전체 보기 ›</button>
          </div></div>`;
V.after(grid, sec);
sec.addEventListener("click", e => {
if (e.target.closest("[data-feed-more]")) {
            // v18 — 오늘 체결만 걸러서 매매일지 '전체 체결'로 넘긴다(같은 데이터를 두 곳에서 다르게 보이지 않게).
if (window.V18 && V18.feedMore) { V18.feedMore(); return; }
const b = document.querySelectorAll("#investSubNav .pill-btn")[1];
if (b) setMode("journal", b);
}
const sym = e.target.closest("[data-feed-sym]");
if (sym) {
const name = sym.getAttribute("data-feed-sym"), cur = sym.getAttribute("data-feed-cur");
if (cur === "KRW" && typeof qtCodeOf === "function" && qtCodeOf(name)) {
const row = document.querySelector(`.holding-row.is-stock[data-k$=":${name}"]`);
if (row) row.click();
else if (typeof openLeadSheet === "function") openLeadSheet(qtCodeOf(name), name, "kospi", "trade");
}
}
});
}
V.tradeFeedRender = function () {
if (typeof payload === "undefined" || !payload) return;
buildTradeFeed();
const box = document.getElementById("v17FeedList");
if (!box) return;
const today = V.today();
const rows = (typeof mergedTradeList === "function" ? mergedTradeList() : [])
.filter(t => String(t.date) === today);
const buys = rows.filter(t => String(t.side || "").indexOf("매수") >= 0);
const sells = rows.filter(t => String(t.side || "").indexOf("매도") >= 0);
const sum = arr => arr.reduce((a, t) => a + (String(t.currency || "KRW") === "KRW" ? Number(t.amount) || 0 : 0), 0);
const meta = document.getElementById("v17TradeFeedMeta");
if (meta) meta.textContent = `오늘 ${rows.length}건 · 매수 ${buys.length} · 매도 ${sells.length}`;
if (!rows.length) {
box.innerHTML = V.empty("오늘 체결 없음",
            "장중 체결이 생기면 시간·종목·수량·금액이 영수증처럼 여기에 쌓입니다. (자동매매 PC 1분 동기화 기준)");
const note0 = document.getElementById("v17FeedNote");
if (note0) note0.textContent = "";
return;
}
const list = rows.slice().sort((a, b) => String(b.time || "").localeCompare(String(a.time || "")));
const shown = list.slice(0, 3);
box.innerHTML = shown.map(t => {
const isKrw = String(t.currency || "KRW") === "KRW";
const buy = String(t.side || "").indexOf("매수") >= 0;
const qty = isKrw ? Math.round(Number(t.qty) || 0).toLocaleString() + "주" : (Number(t.qty) || 0).toFixed(2) + "계약";
const px = isKrw ? (Number(t.price) || 0).toLocaleString() + "원" : "$" + Number(t.price || 0).toLocaleString(undefined, { maximumFractionDigits: 2 });
const amt = isKrw ? (Number(t.amount) || 0).toLocaleString() + "원" : "$" + Number(t.amount || 0).toLocaleString(undefined, { maximumFractionDigits: 2 });
const pnl = Number(t.pnl) || 0;
const tm = typeof tradeHM === "function" ? tradeHM(t) : String(t.time || "").slice(0, 5);
return `<div class="v17-feed-row">
            <span class="v17-feed-t">${esc(tm)}</span>
            <span class="v17-feed-dot ${buy ? "buy" : "sell"}"></span>
            <div class="v17-feed-main">
              <div class="v17-feed-name"><span class="v17-tag ${buy ? "up" : "down"}">${buy ? "매수" : "매도"}</span>
                <button class="v17-feed-sym" type="button" title="${esc(t.symbol)} 상세" data-feed-sym="${esc(t.symbol)}" data-feed-cur="${esc(t.currency || "KRW")}"
                  style="border:0;background:none;padding:0;font:inherit;color:inherit;cursor:pointer;text-align:left;min-width:0;">
                  <span class="nm" title="${esc(t.symbol)}">${esc(t.symbol)}</span></button></div>
              <div class="v17-feed-sub">${esc(t.source || "")} · ${qty} × ${px}${Number(t.fee) ? ` · 수수료 ${Number(t.fee).toLocaleString()}원` : ""}</div>
            </div>
            <div class="v17-feed-amt"><b>${amt}</b>${pnl ? `<em class="${V.cls(pnl)}">실현 ${isKrw ? V.won(pnl) : "$" + pnl.toFixed(2)}</em>` : ""}</div>
          </div>`;
}).join("");
const note = document.getElementById("v17FeedNote");
if (note) {
const netKrw = sum(buys) - sum(sells);
note.textContent = rows.length > 3
? `최근 3건만 · 나머지 ${rows.length - 3}건은 매매일지 '오늘만'에서 · 원화 순매수 ${netKrw >= 0 ? "+" : ""}${netKrw.toLocaleString()}원`
: `원화 기준 매수 ${sum(buys).toLocaleString()}원 · 매도 ${sum(sells).toLocaleString()}원`;
}
};

      /* ── 27 — 물타기·불타기 계산기 (상세 시트) ─────────────── */
function sheetTabs(body) {
if (!body || body.querySelector(".v17-sheet-tabs")) return;
const host = V.el("div", "v17-sheet-tabs v17-uline-host");
host.innerHTML = `<button class="v17-tab is-on" type="button" data-shg="cs">차트</button>`
+ `<button class="v17-tab" type="button" data-shg="news">뉴스·공시</button>`
+ `<button class="v17-tab" type="button" data-shg="calc">계산기</button>`;
body.insertBefore(host, body.firstChild);
host.addEventListener("click", e => {
const b = e.target.closest("[data-shg]");
if (!b) return;
host.querySelectorAll(".v17-tab").forEach(x => x.classList.toggle("is-on", x === b));
const map = { cs: ".cs-plot, .cs-wrap, .sh-chart", news: ".sh-news", calc: ".v17-calc" };
const t = body.querySelector(map[b.getAttribute("data-shg")]);
if (t) t.scrollIntoView({ block: "start", behavior: V.motion() ? "smooth" : "auto" });
V.haptic(6);
});
if (V.ulineFor) setTimeout(() => V.ulineFor(host), 30);
}
function calcBlock(s, cur) {
const qty = Number(s.qty) || 0, avg = Number(s.avg) || 0, px = Number(cur) || avg;
const maxAdd = Math.max(10, Math.round((qty || 10) * 3));
const lo = Math.max(1, Math.round(px * 0.7)), hi = Math.round(px * 1.3);
return `<div class="v17-calc" id="v17AvgCalc" data-qty="${qty}" data-avg="${avg}" data-px="${px}">
          <div class="v17-calc-h"><b>물타기 · 불타기 계산기</b><span>추가 매수 단가·수량을 움직여 보세요</span></div>
          <div class="v17-calc-lbl"><span>추가 수량</span><b><span data-ac-qty>0</span>주</b></div>
          <input class="v17-slider" type="range" min="0" max="${maxAdd}" step="1" value="0" data-ac="q" aria-label="추가 매수 수량">
          <div class="v17-calc-lbl"><span>추가 단가</span><b><span data-ac-px>${Math.round(px).toLocaleString()}</span>원</b></div>
          <input class="v17-slider" type="range" min="${lo}" max="${hi}" step="10" value="${Math.round(px)}" data-ac="p" aria-label="추가 매수 단가">
          <div class="v17-calc-out">
            <div><span class="k">새 평단가</span><span class="v" data-ac-out="avg">—</span></div>
            <div><span class="k">총 보유</span><span class="v" data-ac-out="qty">—</span></div>
            <div><span class="k">추가 투입</span><span class="v" data-ac-out="cost">—</span></div>
            <div><span class="k">본전까지</span><span class="v" data-ac-out="be">—</span></div>
          </div>
          <div class="v17-note u-margin-top-7px" data-ac-out="note" ></div>
        </div>`;
}
function calcPaint(box) {
if (!box) return;
const q0 = Number(box.dataset.qty) || 0, avg0 = Number(box.dataset.avg) || 0, px = Number(box.dataset.px) || 0;
const qEl = box.querySelector('[data-ac="q"]'), pEl = box.querySelector('[data-ac="p"]');
const addQ = Number(qEl.value) || 0, addP = Number(pEl.value) || 0;
box.querySelector("[data-ac-qty]").textContent = addQ.toLocaleString();
box.querySelector("[data-ac-px]").textContent = addP.toLocaleString();
const newQty = q0 + addQ;
const newAvg = newQty > 0 ? ((q0 * avg0) + (addQ * addP)) / newQty : 0;
const cost = addQ * addP;
const be = px > 0 && newAvg > 0 ? ((newAvg / px) - 1) * 100 : null;
box.querySelector('[data-ac-out="avg"]').textContent = newAvg > 0 ? Math.round(newAvg).toLocaleString() + "원" : "—";
box.querySelector('[data-ac-out="qty"]').textContent = newQty.toLocaleString() + "주";
box.querySelector('[data-ac-out="cost"]').textContent = cost > 0 ? Math.round(cost).toLocaleString() + "원" : "—";
box.querySelector('[data-ac-out="be"]').textContent = be == null ? "—" : (be <= 0 ? "이익권" : "+" + be.toFixed(2) + "%");
const note = box.querySelector('[data-ac-out="note"]');
const tgt = (typeof QT !== "undefined" && QT.targets) ? (QT.targets[qtNorm(box.closest("#shBody") ? (sheetKey || "").split(":")[1] : "")] || 0) : 0;
const parts = [];
if (addQ > 0) parts.push(`평단 ${Math.round(avg0).toLocaleString()}원 → <b>${Math.round(newAvg).toLocaleString()}원</b> (${(((newAvg / (avg0 || 1)) - 1) * 100).toFixed(2)}%)`);
else parts.push("수량을 올리면 새 평단가와 본전까지의 상승률이 바로 계산됩니다.");
if (tgt > 0 && newAvg > 0) parts.push(`젠포트 목표 ${tgt.toLocaleString()}원까지 <b>${(((tgt / newAvg) - 1) * 100).toFixed(1)}%</b>`);
if (px > 0 && addP > 0 && addP < px * 0.999) parts.push(`현재가보다 ${(((px / addP) - 1) * 100).toFixed(1)}% 낮은 단가 가정`);
if (be != null && be <= 0) parts.push("현재가가 이미 새 평단 위입니다 — 지금 팔면 이익");
note.innerHTML = parts.join(" · ");
}
function sheetInject() {
if (typeof renderSheet !== "function" || renderSheet.__v17) return;
const base = renderSheet;
const fn = function () {
const r = base.apply(this, arguments);
try {
const body = document.getElementById("shBody");
if (!body || !sheetKey || sheetKey.indexOf("lead:") === 0) return r;
const acct = String(sheetKey).split(":")[0];
if (acct === "okx" || acct === "lead") return r;
const name = String(sheetKey).slice(String(sheetKey).indexOf(":") + 1);
const key = acct === "isa" ? "kiwoom_isa" : acct;
const a = (payload.latest || {})[key] || {};
const s = (a.stocks || []).find(x => x.name === name);
if (!s) return r;
const code = qtCodeOf(name);
const q = code ? QT.quotes[code] : null;
const cur = Number(q && q.price) || Number(s.cur) || 0;
sheetTabs(body);
let box = body.querySelector("#v17AvgCalc");
if (!box) {
const host = V.el("div", "", calcBlock(s, cur));
box = host.firstElementChild;
const anchor = body.querySelector(".sh-pos") || body.querySelector(".sh-price");
if (anchor) anchor.insertAdjacentElement("afterend", box);
else body.appendChild(box);
box.addEventListener("input", () => calcPaint(box));
} else {
              // 새 가격·수량으로 다시 그려졌을 때 값만 갱신
box.dataset.qty = String(s.qty || 0);
box.dataset.avg = String(s.avg || 0);
box.dataset.px = String(cur || 0);
}
calcPaint(box);
} catch (e) { MC.warn("v17 계산기 실패:", e); }
return r;
};
fn.__v17 = true;
renderSheet = fn;
}

      /* ── 28 — 5계좌 통합 리밸런싱 주문 가이드 ─────────────── */
function buildRebal() {
if (document.getElementById("v17Rebal5")) return;
const ref = document.getElementById("rebalCard");
if (!ref) return;
const sec = V.section("v17Rebal5", "계좌 통합 리밸런싱", "목표 배분 · 1원 단위 괴리", "—");
sec.innerHTML += `<div class="v17-body">
          <div class="v17-row u-justify-content-space-between-ga" >
            <div class="v17-row u-gap-6px" >
              <input class="v17-in u-width-150px" id="v17RbDep" type="number" inputmode="numeric" min="0" step="10000" placeholder="추가 입금액(선택)"  aria-label="추가 입금액">
              <button class="v17-btn" type="button" data-rb-add="100000">+10만</button>
              <button class="v17-btn" type="button" data-rb-reset>초기화</button>
            </div>
            <span class="v17-note" id="v17RbNote"></span>
          </div>
          <div id="v17RbRows"></div>
          <div class="v17-note" id="v17RbFoot"></div>
        </div>`;
V.after(ref, sec);
const dep = sec.querySelector("#v17RbDep");
dep.addEventListener("input", () => V.rebalRender());
sec.addEventListener("click", e => {
const add = e.target.closest("[data-rb-add]");
if (add) { dep.value = String((Number(dep.value) || 0) + Number(add.getAttribute("data-rb-add"))); V.rebalRender(); }
if (e.target.closest("[data-rb-reset]")) { dep.value = ""; V.rebalRender(); }
});
}
V.rebalRender = function () {
if (typeof payload === "undefined" || !payload || typeof tossTarget === "undefined" || !tossTarget) return;
buildRebal();
const rowsEl = document.getElementById("v17RbRows");
if (!rowsEl) return;
const pctOfItem = it => Number(it.target_pct != null ? it.target_pct : it.pct) || 0;
const items = (tossTarget.items || []).filter(it => it && pctOfItem(it) !== 0);
if (!items.length) {
rowsEl.innerHTML = V.empty("목표 배분이 아직 없습니다", "target_portfolio.json 이 채워지면 계좌별 매수·매도 수량을 1원 단위로 계산합니다.");
return;
}
const accts = ["kiwoom", "kiwoom_isa", "toss", "mirae"];
const held = [];      // {code, name, acct, qty, px, amt}
accts.forEach(k => {
const a = (payload.latest || {})[k] || {};
(a.stocks || []).forEach(s => {
const code = String(s.code || qtCodeOf(s.name) || "").trim();
const px = Number(qtPxOf(code)) || Number(s.cur) || 0;
held.push({ code, name: s.name, acct: k, qty: Number(s.qty) || 0, px, amt: (Number(s.qty) || 0) * px });
});
});
const baseCur = items.reduce((a, it) => {
return a + held.filter(h => h.code === String(it.code)).reduce((b, h) => b + h.amt, 0);
}, 0);
const deposit = Math.max(0, Number((document.getElementById("v17RbDep") || {}).value) || 0);
        // 현금도 목표 배분 대상이다 — 계좌 예수금까지 합쳐야 '팔 것만 있는' 계산이 되지 않는다.
const cashSum = ["kiwoom_isa", "toss", "mirae"].reduce((a, k) => {
const acc = ((payload.latest || {})[k]) || {};
return a + (Number(acc.ord_alow_krw) || Number(acc.cash_krw) || 0);
}, 0);
const base = baseCur + cashSum + deposit;
const pxOf = it => {
const h = held.find(x => x.code === String(it.code) && x.px > 0);
return Number(qtPxOf(String(it.code))) || (h ? h.px : 0) || Number(it.price) || 0;
};
let totGap = 0, buyN = 0, sellN = 0;
const rows = items.map(it => {
const code = String(it.code), px = pxOf(it);
const curAmt = held.filter(h => h.code === code).reduce((a, h) => a + h.amt, 0);
const tgtAmt = Math.round(base * pctOfItem(it) / 100);
const gap = tgtAmt - curAmt;
totGap += Math.abs(gap);
const shares = px > 0 ? Math.round(gap / px) : 0;
if (shares > 0) buyN++; else if (shares < 0) sellN++;
const curPct = base ? (curAmt / base) * 100 : 0;
const owner = held.filter(h => h.code === code && h.qty > 0).map(h => ({ kiwoom: "키움 일반", kiwoom_isa: "키움 ISA", toss: "토스 연금", mirae: "미래에셋" }[h.acct] || h.acct));
return { it, code, px, curAmt, tgtAmt, gap, shares, curPct, owner };
});
rowsEl.innerHTML = `<div class="v17-rb-row head"><span>종목</span><span class="v17-rb-cell">현재</span><span class="v17-rb-cell">목표</span><span class="v17-rb-cell">괴리 · 주문</span></div>`
+ rows.map(r => {
const tag = r.shares > 0 ? `<b class="c-up">매수 ${r.shares.toLocaleString()}주</b>`
: r.shares < 0 ? `<b class="c-down">매도 ${Math.abs(r.shares).toLocaleString()}주</b>` : `<b class="c-flat">균형</b>`;
return `<div class="v17-rb-row">
              <div class="v17-rb-nm"><b title="${esc(r.it.name)}">${esc(r.it.name)}</b>
                <span>${esc(r.code)} · ${r.px ? r.px.toLocaleString() + "원" : "시세 대기"}${r.owner.length ? " · " + esc(r.owner.join("·")) : ""}</span></div>
              <div class="v17-rb-cell"><b>${r.curAmt.toLocaleString()}</b><em>${r.curPct.toFixed(1)}% · ${r.tgtAmt ? ((r.curAmt / r.tgtAmt - 1) * 100).toFixed(1) : "0.0"}%</em></div>
              <div class="v17-rb-cell"><b>${r.tgtAmt.toLocaleString()}</b><em>${pctOfItem(r.it)}%</em></div>
              <div class="v17-rb-cell"><b class="${r.gap > 0 ? "c-up" : r.gap < 0 ? "c-down" : "c-flat"}">${r.gap > 0 ? "+" : ""}${r.gap.toLocaleString()}원</b><em>${tag}</em></div>
            </div>`;
}).join("");
const note = document.getElementById("v17RbNote");
if (note) note.textContent = `목표 ${items.length}종목 · 절대괴리 합 ${totGap.toLocaleString()}원`;
const foot = document.getElementById("v17RbFoot");
if (foot) {
const buyList = rows.filter(r => r.shares > 0), sellList = rows.filter(r => r.shares < 0);
foot.innerHTML = `대상 평가금 <b>${baseCur.toLocaleString()}원</b>${cashSum ? ` + 예수금 ${cashSum.toLocaleString()}원` : ""}${deposit ? ` + 입금 ${deposit.toLocaleString()}원` : ""} = <b>${base.toLocaleString()}원</b> 기준 · `
+ `매수 ${buyN}종목 / 매도 ${sellN}종목 · `
+ (buyList.length ? `사는 순서: ${buyList.map(r => `${esc(r.it.short || r.it.name)} ${r.shares}주`).join(", ")}` : "살 종목 없음")
+ (sellList.length ? ` · 파는 순서: ${sellList.map(r => `${esc(r.it.short || r.it.name)} ${Math.abs(r.shares)}주`).join(", ")}` : "")
+ ` · 기준 ${esc(tossTarget.basis || "현재가")} · 목표 파일 ${esc(tossTarget.updated_at || "")}`;
}
};

      /* ── 30 — 보유 종목 타일/리스트 ────────────────────────── */
function tileToggle() {
const bar = document.getElementById("holdViewBar");
if (!bar || bar.querySelector("[data-tile]")) return;
const b = V.el("button", "v17-chip");
b.type = "button";
b.setAttribute("data-tile", "");
b.innerHTML = "카드 보기";
bar.appendChild(b);
const paint = on => {
const grid = document.querySelector("#portfolioView .hold-grid");
if (grid) grid.classList.toggle("v17-tiles", on);
b.classList.toggle("is-on", on);
b.innerHTML = on ? "목록 보기" : "카드 보기";
V.store.set("money.v17.tiles", on ? 1 : 0);
if (on) setTimeout(() => V.afterRender(), 60);
};
paint(!!V.store.get("money.v17.tiles", 0));
b.addEventListener("click", e => {
e.stopPropagation();
paint(!b.classList.contains("is-on"));
V.haptic();
});
if (typeof moSetHoldView === "function" && !moSetHoldView.__v17) {
const base = moSetHoldView;
const fn = function () {
const r = base.apply(this, arguments);
const on = String(arguments[0]) !== "heat" && !!V.store.get("money.v17.tiles", 0);
const grid = document.querySelector("#portfolioView .hold-grid");
if (grid) grid.classList.toggle("v17-tiles", on);
return r;
};
fn.__v17 = true;
moSetHoldView = fn;
}
}

      /* ── 31 — 종목별 뉴스·공시 인디케이터 ─────────────────── */
const NEWS_SEEN = {};
let newsBusy = false;
V.newsBadges = function () {
if (typeof payload === "undefined" || !payload || typeof FD === "undefined") return;
if (currentMode !== "portfolio" || newsBusy) return;
const rows = [...document.querySelectorAll("#portfolioView .holding-row.is-stock[data-k]")].slice(0, 8);
if (!rows.length) return;
const jobs = rows.map(row => {
const k = row.getAttribute("data-k") || "";
const name = k.slice(k.indexOf(":") + 1);
const code = qtCodeOf(name);
if (!code || qtIsUS(code)) return null;
const hit = FD.news[code];
if (hit && Date.now() - (hit.at || 0) < 300000) { paintNews(row, code, hit); return null; }
if (NEWS_SEEN[code] && Date.now() - NEWS_SEEN[code] < 300000) return null;
NEWS_SEEN[code] = Date.now();
return (async () => {
await fdLoadNews(code);
const n = FD.news[code];
if (n) paintNews(row, code, n);
})();
}).filter(Boolean);
if (!jobs.length) return;
newsBusy = true;
Promise.all(jobs).finally(() => { newsBusy = false; });
};
function paintNews(row, code, n) {
const cnt = (n.news || []).length + (n.disc || []).length + (n.kr || []).length;
if (!cnt) return;
const nm = row.querySelector(".h-name");
if (!nm || nm.querySelector(".v17-news-badge")) return;
const b = V.el("button", "v17-news-badge");
b.type = "button";
b.setAttribute("data-news-code", code);
b.textContent = `뉴스 ${cnt}`;
b.title = "오늘 이 종목의 뉴스·공시 보기";
nm.appendChild(b);
}
function newsPop(code, anchor) {
const old = document.getElementById("v17NewsPop");
if (old) old.remove();
const n = (typeof FD !== "undefined" && FD.news[code]) || null;
if (!n) { toast("뉴스 준비 중", "이 종목의 뉴스·공시를 아직 읽지 못했습니다.", "info", 2600); return; }
const pop = V.el("div", "v17-news-pop");
pop.id = "v17NewsPop";
const items = [].concat((n.kr || []).map(x => [x, "한국어"]), (n.news || []).map(x => [x, "뉴스"]), (n.disc || []).map(x => [x, "공시"]));
pop.innerHTML = `<h4><span>${esc(code)} 뉴스·공시</span><span class="v17-note">${items.length}건</span></h4>`
+ (items.length ? items.slice(0, 12).map(([x, kind]) => {
const href = typeof safeHref === "function" ? safeHref(x.link) : "#";
const at = String(x.at || "").slice(5, 16).replace("T", " ");
return `<a href="${href}" target="_blank" rel="noopener noreferrer">${esc(x.title || "")}<em>${kind}${x.office ? " · " + esc(x.office) : ""}${at ? " · " + esc(at) : ""}</em></a>`;
}).join("") : `<div class="v17-note u-padding-8px0" >최근 뉴스가 없습니다.</div>`);
document.body.appendChild(pop);
const r = anchor.getBoundingClientRect();
const w = Math.min(330, window.innerWidth - 24);
pop.style.left = Math.max(12, Math.min(window.innerWidth - w - 12, r.left - 40)) + "px";
pop.style.top = Math.min(window.innerHeight - 120, r.bottom + 8) + "px";
setTimeout(() => {
document.addEventListener("pointerdown", function off(e) {
if (!pop.contains(e.target)) { pop.remove(); document.removeEventListener("pointerdown", off); }
});
}, 30);
}
document.addEventListener("click", e => {
const b = e.target.closest && e.target.closest(".v17-news-badge");
if (!b) return;
e.stopPropagation();
newsPop(b.getAttribute("data-news-code"), b);
});

      /* ── 32 — 젠포트 매매신호 복사 ────────────────────────── */
V.genportCopy = function () {
document.querySelectorAll("#genportSection .gp-row").forEach(row => {
if (row.querySelector(".v17-copy")) return;
const nmEl = row.querySelector(".gp-name");
if (!nmEl) return;
const clone = nmEl.cloneNode(true);
clone.querySelectorAll(".gp-code, .badge").forEach(x => x.remove());
const name = (clone.textContent || "").trim();
const code = (row.querySelector(".gp-code") || {}).textContent || "";
const qty = (row.querySelector(".gp-qty") || {}).textContent || "";
if (!name) return;
const b = V.el("button", "v17-copy");
b.type = "button";
b.title = "종목명 · 코드 · 수량 복사";
b.setAttribute("aria-label", "매매 신호 복사");
b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 5H6a2 2 0 0 0-2 2v9"/></svg>`;
b.addEventListener("click", async e => {
e.stopPropagation();
const txt = [name, code, qty].filter(Boolean).join(" ");
const ok = await V.copy(txt);
b.classList.toggle("is-done", ok);
setTimeout(() => b.classList.remove("is-done"), 1400);
if (typeof toast === "function") toast(ok ? "복사했습니다" : "복사 실패", txt, ok ? "hit" : "near", 2400);
V.haptic();
});
const amt = row.querySelector(".gp-amt");
if (amt) amt.appendChild(b); else row.appendChild(b);
});
};

      /* ── 33 — 캘린더 날짜 상세 팝업 ───────────────────────── */
function dayModal(date) {
if (typeof payload === "undefined" || !payload) return;
let m = document.getElementById("v17DayModal");
if (!m) {
m = V.el("div", "v17-modal");
m.id = "v17DayModal";
m.hidden = true;
m.innerHTML = `<div class="v17-modal-card" role="dialog" aria-modal="true" aria-labelledby="v17DayT"><div id="v17DayBody"></div></div>`;
document.body.appendChild(m);
m.addEventListener("click", e => { if (e.target === m || e.target.closest("[data-day-close]")) m.hidden = true; });
}
const body = m.querySelector("#v17DayBody");
const rows = typeof jCalTrades === "function" ? jCalTrades(date) : [];
const byDate = new Map();
(payload.history || []).forEach(r => { if (r && r.date) byDate.set(r.date, r); });
const dates = [...byDate.keys()].sort();
const i = dates.indexOf(date);
const curRow = byDate.get(date), prevRow = i > 0 ? byDate.get(dates[i - 1]) : null;
const val = r => r ? (typeof assetVal === "function" ? assetVal(r, currentAcct) : Number(r.total_krw) || 0) : 0;
const dAsset = prevRow ? val(curRow) - val(prevRow) : null;
const realized = rows.reduce((a, t) => a + (String(t.currency || "KRW") === "KRW" ? Number(t.pnl) || 0 : 0), 0);
const wd = ["일", "월", "화", "수", "목", "금", "토"][new Date(date + "T00:00:00").getDay()];
body.innerHTML = `<div class="v17-modal-h"><div><b id="v17DayT">${Number(date.slice(5, 7))}월 ${Number(date.slice(8, 10))}일 (${wd})</b>
            <div class="v17-note">체결 ${rows.length}건 · 실현손익 ${realized >= 0 ? "+" : ""}${realized.toLocaleString()}원</div></div>
            <button class="x" type="button" data-day-close aria-label="닫기">✕</button></div>
          <div class="v17-grid3 u-margin-bottom-12px" >
            <div class="v17-kpi"><span class="k">총자산</span><span class="v">${curRow ? val(curRow).toLocaleString() : "—"}<small>원</small></span><span class="s">${curRow ? esc(String(curRow.label || "")) : "기록 없음"}</span></div>
            <div class="v17-kpi"><span class="k">전일 대비 자산</span><span class="v ${dAsset == null ? "" : V.cls(dAsset)}">${dAsset == null ? "—" : (dAsset > 0 ? "+" : "") + Math.round(dAsset).toLocaleString()}<small>원</small></span><span class="s">${prevRow ? esc(dates[i - 1]) + " 기록 대비" : "이전 기록 없음"}</span></div>
            <div class="v17-kpi"><span class="k">순수 투자수익</span><span class="v">${curRow ? Number(curRow.inv_krw || 0).toLocaleString() : "—"}<small>원</small></span><span class="s">입출금 제외 누적</span></div>
          </div>
          <div class="v17-k">체결 내역</div>
          <div class="u-margin-top-4px">${rows.length ? rows.map(t => {
            const krw = String(t.currency || "KRW") === "KRW";
            return `<div class="v17-hitrow"><span class="rk">${esc(t.symbol)} <span class="v17-tag ${String(t.side).indexOf("매수") >= 0 ? "up" : "down"}">${esc(t.side)}</span></span>
              <span class="cnt">${krw ? Math.round(Number(t.qty) || 0).toLocaleString() + "주 · " + (Number(t.amount) || 0).toLocaleString() + "원" : Number(t.qty).toFixed(2) + " · $" + Number(t.amount || 0).toFixed(2)}</span></div>`;
          }).join("") : `<div class="v17-note u-padding-6px0" >이 날의 체결 기록이 없습니다.</div>`}</div>
          <div class="v17-note u-margin-top-10px" >지수 등락은 일별로 저장하지 않아 표시하지 않습니다 — 자산·체결은 저장된 실제 기록입니다.</div>`;
m.hidden = false;
V.haptic();
}
function jcalHook() {
if (typeof jCalPick !== "function" || jCalPick.__v17) return;
const base = jCalPick;
const fn = function (date) {
const r = base.apply(this, arguments);
try {
if (date && typeof JCAL !== "undefined" && JCAL.sel === date) dayModal(date);
if (typeof calMark === "function") calMark();
else document.dispatchEvent(new Event("v17:sync"));
} catch (e) { MC.warn("portfolio-deep.js:5400 jcalHook", e); }
return r;
};
fn.__v17 = true;
jCalPick = fn;
}
V.jcalHook = jcalHook;

      /* ── 34 · 35 · 36 · 37 — 배당 플래너 ─────────────────── */
const DVC = { month: null, tab: "cal" };
function dvHoldRows() {
const items = typeof dividendItems === "function" ? dividendItems() : [];
const out = [];
[["kiwoom_isa", "키움 ISA"], ["toss", "토스 연금"], ["mirae", "미래에셋"]].forEach(([k, label]) => {
const a = ((payload || {}).latest || {})[k] || {};
(a.stocks || []).forEach(s => {
const dv = items.find(it => String(it.name) === String(s.name));
if (!dv) return;
const qty = Number(s.qty) || 0;
const px = Number(qtPxOf(String(dv.code))) || Number(s.cur) || Number(dv.price) || 0;
out.push({ dv, name: s.name, code: String(dv.code || ""), qty, px, acct: label, amt: qty * px });
});
});
return out;
}
function dvMonthEvents(ym) {
const rows = dvHoldRows();
const ev = {};
rows.forEach(r => {
const nx = r.dv.next || {};
[["basis_date", "배당락"], ["pay_date", "지급"]].forEach(([k2, kind]) => {
const d = String(nx[k2] || "");
if (!d || d.slice(0, 7) !== ym) return;
(ev[d] = ev[d] || []).push({ name: r.name, kind, est: !!nx.estimated, amt: Math.round(Number(nx.dps_est || r.dv.dps_ttm || 0) * r.qty) });
});
});
return ev;
}
      // v18 — 배당 D-Day 달력은 '배당' 카드의 다섯 번째 보기로 들어간다(별도 카드였던 것을 통합).
      //   재투자 시뮬레이터·절세 계산기는 카드 안의 '시뮬·목표'·'종목 구성'과 같은 계산이라 없앴다.
function buildDivPanels() {
DVC.month = DVC.month || V.today().slice(0, 7);   // v18 — 화면이 먼저 만들어져도 달력이 그려지게
if (document.getElementById("dvPaneDcal")) return;
}
function dvMonthShift(d) {
const [y, m] = DVC.month.split("-").map(Number);
const dt = new Date(y, m - 1 + d, 1);
DVC.month = dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0");
dvCalRender();
}
function dvDayClick(date) {
const ev = dvMonthEvents(date.slice(0, 7))[date] || [];
const box = document.getElementById("v17DvDay");
document.querySelectorAll("#v17DvGrid .v17-cal-d").forEach(c => c.classList.toggle("sel", c.getAttribute("data-dv-day") === date));
if (!box) return;
box.innerHTML = ev.length
? `<b>${date.slice(5).replace("-", "/")}</b> · ` + ev.map(x => `${esc(x.name)} <span class="v17-tag ${x.kind === "지급" ? "live" : "warn"}">${x.kind}${x.est ? " 추정" : ""}</span> ${x.amt ? x.amt.toLocaleString() + "원" : ""}`).join(" · ")
: `<b>${date.slice(5).replace("-", "/")}</b> · 이 날 배당 일정이 없습니다.`;
}
function dvCalRender() {
const grid = document.getElementById("v17DvGrid");
if (!grid || !DVC.month) return;
const [y, m] = DVC.month.split("-").map(Number);
const ev = dvMonthEvents(DVC.month);
const first = new Date(y, m - 1, 1).getDay();
const dim = new Date(y, m, 0).getDate();
const today = V.today();
const sum = Object.values(ev).flat().filter(x => x.kind === "지급").reduce((a, x) => a + (x.amt || 0), 0);
const monthEl = document.getElementById("v17DvMonth");
if (monthEl) monthEl.textContent = `${y}년 ${m}월`;
const sumEl = document.getElementById("v17DvSum");
if (sumEl) sumEl.innerHTML = `이 달 지급 예상 <b>${sum.toLocaleString()}원</b> · 일정 ${Object.values(ev).flat().length}건`;
const cells = [];
for (let i = 0; i < first; i++) cells.push(null);
for (let d = 1; d <= dim; d++) cells.push(d);
while (cells.length % 7) cells.push(null);
const dow = ["일", "월", "화", "수", "목", "금", "토"];
grid.innerHTML = dow.map(d => `<div class="v17-cal-dow">${d}</div>`).join("");
cells.forEach(d => {
if (!d) { grid.insertAdjacentHTML("beforeend", `<div class="v17-cal-d out"></div>`); return; }
const date = DVC.month + "-" + String(d).padStart(2, "0");
const list = ev[date] || [];
const wd = new Date(y, m - 1, d).getDay();
const cls = ["v17-cal-d"];
if (list.length) cls.push("has");
if (list.some(x => x.est)) cls.push("est");
if (date === today) cls.push("today");
if (wd === 0) cls.push("sun");
if (wd === 6) cls.push("sat");
if (FIXED_HOLIDAYS.indexOf(date.slice(5)) >= 0) cls.push("hol");
const amt = list.filter(x => x.kind === "지급").reduce((a, x) => a + (x.amt || 0), 0);
grid.insertAdjacentHTML("beforeend",
            `<button type="button" class="${cls.join(" ")}" data-dv-day="${date}" title="${date} · ${list.map(x => x.name + " " + x.kind).join(", ") || "일정 없음"}" aria-label="${date} 배당 일정">
              <span>${d}</span>${list.length ? `<b>${amuShort(amt) || list.length + "건"}</b>` : ""}</button>`);
});
}
const FIXED_HOLIDAYS = ["01-01", "03-01", "05-05", "06-06", "08-15", "10-03", "10-09", "12-25"];
function amuShort(v) {
if (!v) return "";
if (v >= 10000) return Math.round(v / 10000) + "만";
return v.toLocaleString() + "원";
}
function dvHealthScore(dv) {
const hist = Array.isArray(dv.hist) ? dv.hist : [];
const years = new Set(hist.map(h => String(h[0]).slice(0, 4))).size;
const freq = String(dv.freq || "");
const freqScore = /월/.test(freq) ? 24 : /분기/.test(freq) ? 20 : /반기/.test(freq) ? 13 : /연/.test(freq) ? 8 : 10;
const yieldScore = Math.min(28, (Number(dv.yield_pct) || 0) / 5 * 20);
const histScore = Math.min(28, years * 9);
const dps = hist.map(h => Number(h[1]) || 0).filter(v => v > 0);
let consistency = 18;
if (dps.length >= 2) {
const mean = dps.reduce((a, b) => a + b, 0) / dps.length;
const sd = Math.sqrt(dps.reduce((a, b) => a + (b - mean) * (b - mean), 0) / dps.length);
const cv = mean ? sd / mean : 1;
consistency = Math.round(18 * (1 - Math.min(1, cv)));
}
const score = Math.max(0, Math.min(100, Math.round(freqScore + yieldScore + histScore + consistency)));
const label = score >= 70 ? ["안정", "hi"] : score >= 45 ? ["보통", "mid"] : ["주의", "lo"];
return { score, label: label[0], cls: label[1], years, freq: dv.freq_label || freq };
}
function dvHealthRender() {
const box = document.getElementById("v17DvHealth");
if (!box) return;
const rows = dvHoldRows();
const byCode = new Map();
rows.forEach(r => { if (!byCode.has(r.code)) byCode.set(r.code, r); });
const list = [...byCode.values()];
if (!list.length) { box.innerHTML = V.empty("배당 받는 종목이 없습니다", "ISA·토스 연금에 배당 ETF를 담으면 종목별 건전성 점수를 계산합니다."); return; }
box.innerHTML = list.map(r => {
const h = dvHealthScore(r.dv);
return `<div class="v17-hitrow"><span class="rk v17-ellip" title="${esc(r.name)}">${esc(r.name)}</span>
            <span class="cnt">${esc(h.freq)} · 이력 ${h.years}년 · ${(Number(r.dv.yield_pct) || 0).toFixed(2)}%</span>
            <span class="v17-score ${h.cls}" title="배당 빈도·수익률·이력·일관성 100점 환산">${h.score} ${h.label}</span></div>`;
}).join("");
}
V.dvMonthShift = dvMonthShift;   // v18 — 배당 카드의 '일정 달력' 보기에서 부른다
V.dvDayClick = dvDayClick;
V.dividendPanels = function () {
if (typeof payload === "undefined" || !payload) return;
buildDivPanels();
const card = document.getElementById("divCard");
if (card && card.style.display === "none") return;
dvCalRender();
dvHealthRender();
};

      /* ── 초기 연결 ─────────────────────────────────────────── */
function bootV17B() {
sheetInject();
jcalHook();
tileToggle();
buildTradeFeed();
if (typeof payload !== "undefined" && payload) V.afterRender();
}
MC.registerBoot("v17B", bootV17B, 0);
})();

  

/* ═══════════════════════════════════════════════════════════════════════════
   v60 · 48건 대규모 업데이트 — 4영역(25~32) 실전 기능
   25 젠포트 3단 비교 · 26 코인젠포트 진입 여유폭 · 27 오늘수익↔실현손익 풀이
   28 세후/세전 손익 토글 · 29 배당 세후 실수령 · 32 예수금 연동 리밸런싱 표시
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";
var $ = function (id) { return document.getElementById(id); };
var won = function (v) { return Math.round(Number(v) || 0).toLocaleString("ko-KR") + "원"; };
var signed = function (v) { var n = Math.round(Number(v) || 0); return (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n).toLocaleString("ko-KR") + "원"; };

  /* ── 25. 젠포트 3단 비교 : 06:20 조건식 예상 ▶ 07:40 확정 ▶ 실제 체결 ───── */
function gp3FillsToday() {
var today = localYmdStr(Date.now());
return ((payload && payload.trades) || []).filter(function (t) { return String(t.date || "").slice(0, 10) === today; });
}
function gp3Match(list, fills) {
var hit = 0, missed = [];
list.forEach(function (r) {
var nm = String(r.name || "").replace(/\s+/g, "").toLowerCase();
var ok = fills.some(function (t) {
var tn = String(t.name || t.symbol || "").replace(/\s+/g, "").toLowerCase();
return tn && (tn === nm || tn.indexOf(nm) >= 0 || nm.indexOf(tn) >= 0);
});
if (ok) hit++; else missed.push(r.name);
});
return { n: list.length, hit: hit, missed: missed };
}
function gp3Paint() {
var host = $("gp3cmp"); if (!host) return;
var live = (typeof genportLive !== "undefined" && genportLive) || {};
var out = null; try { out = gpfJudge(); } catch (e) { out = null; }
var fills = gp3FillsToday();
var cfgs = [
{ nm: "1. 돈터치", fk: "stock", pk: "genport", src: "키움", short: "키움 일반" },
{ nm: "3. 자산배분 ISA", fk: "isa", pk: "genport_isa", src: "키움ISA", short: "키움 ISA" },
{ nm: "코인젠포트 #3", fk: "coin", pk: "coingenport", src: "OKX", short: "OKX" }
];
var html = '<div class="gp3-head"><span class="gp3-title">젠포트 3단 비교</span><span class="gp3-cap">06:20 조건식 예상 → 07:40 확정 → 실제 체결</span></div>';
cfgs.forEach(function (c) {
var f = out && out[c.fk] ? out[c.fk] : null;
var port = live[c.pk] || null;
var buys = gpRows(port, "buy_targets"), sells = gpRows(port, "sell_targets");
var confBuy = buys.length, confSell = sells.length;
var fBuy = !!(f && f.buy), fSell = !!(f && f.sell);
var m = gp3Match(buys, fills.filter(function (t) { return t.source === c.src; }));
var mS = gp3Match(sells, fills.filter(function (t) { return t.source === c.src; }));
var fcBuy = f ? (fBuy ? "매수 예상" : "매수 없음") : "계산 중";
var fcSell = f ? (fSell ? "매도 예상" : "매도 없음") : "";
var confTxt = buys.length || sells.length ? ("매수 " + confBuy + " · 매도 " + confSell) : "예정 없음";
var confFills = m.n ? (m.hit + " / " + m.n + " 체결") : (sells.length ? (mS.hit + " / " + sells.length + " 체결") : "발표 없음");
      // 괴리율 — 확정 종목 중 실제 체결 비율(체결률)과, 예상↔확정 방향 일치 여부
var denom = buys.length ? buys.length : sells.length;
var hitN = buys.length ? m.hit : mS.hit;
var cover = denom ? Math.round((hitN / denom) * 100) : 0;
var dirMismatch = f ? ((fBuy !== (confBuy > 0)) || (fSell !== (confSell > 0))) : false;
var gapCls = !f ? "flat" : dirMismatch ? "warn" : "ok";
var gapTxt = !f ? "예상 계산 중" : dirMismatch ? "예상↔확정 괴리" : "예상↔확정 일치";
html += '<div class="gp3-row" data-port="' + c.pk + '">'
+ '<div class="gp3-nm"><b>' + escHtml(c.nm) + '</b><em>' + escHtml(c.short) + '</em></div>'
+ '<div class="gp3-cells">'
+ '<div class="gp3-cell is-fc"><i>06:20 조건식</i><b class="' + (fBuy ? "buy" : "off") + '">' + escHtml(fcBuy) + '</b><span>' + escHtml(fcSell) + '</span></div>'
+ '<span class="gp3-ar" aria-hidden="true">→</span>'
+ '<div class="gp3-cell is-cf"><i>07:40 확정</i><b>' + escHtml(confTxt) + '</b></div>'
+ '<span class="gp3-ar" aria-hidden="true">→</span>'
+ '<div class="gp3-cell is-fl"><i>실제 체결</i><b>' + escHtml(confFills) + '</b></div>'
+ '</div>'
+ '<div class="gp3-bar" role="img" aria-label="확정 대비 체결률 ' + cover + '%"><i style="width:' + Math.max(0, Math.min(100, cover)) + '%"></i><span>' + (denom ? "체결률 " + cover + "%" : "확정 없음") + '</span></div>'
+ '<div class="gp3-gap ' + gapCls + '">' + escHtml(gapTxt) + (m.missed.length ? ' · 미체결 ' + escHtml(m.missed.slice(0, 2).join(", ")) : "") + '</div>'
+ '</div>';
});
if (host.getAttribute("data-sig") === html) return;
host.setAttribute("data-sig", html);
host.innerHTML = html;
}
(function wrapGp() {
var orig = window.renderGenportPanels;
if (typeof orig === "function") window.renderGenportPanels = function () {
var r = orig.apply(this, arguments);
try { gp3Paint(); } catch (e) { MC.warn("portfolio-deep.js:5639 wrapGp", e); }
return r;
};
})();

  /* ── 26. 코인젠포트 #3 — 진입 여유폭 (15·28·38선까지 남은 거리) ─────────── */
function cnMarginPaint() {
var st = $("cnGateState"); if (!st) return;
var el = $("cnMargin");
if (!el) { el = document.createElement("span"); el.id = "cnMargin"; el.className = "gp-cn-margin"; st.insertAdjacentElement("afterend", el); }
var px = Number(MKT.last) || 0, ma = MKT.ma || {};
var vs = [["15", Number(ma.ma15) || 0], ["28", Number(ma.ma28) || 0], ["38", Number(ma.ma38) || 0]];
if (!(px > 0) || vs.some(function (v) { return !(v[1] > 0); })) { el.textContent = ""; return; }
var gaps = vs.map(function (v) { return { n: v[0], g: (px / v[1] - 1) * 100 }; });
var above = gaps.filter(function (x) { return x.g >= 0; });
var below = gaps.filter(function (x) { return x.g < 0; });
var near = gaps.slice().sort(function (a, b) { return Math.abs(a.g) - Math.abs(b.g); })[0];
var txt, cls;
if (!below.length) {
txt = "진입 여유폭 +" + Math.abs(near.g).toFixed(2) + "% — " + near.n + "봉선까지 이만큼 내려도 매수 신호 유지";
cls = "ok";
} else if (!above.length) {
txt = "진입 여유폭 " + Math.abs(near.g).toFixed(2) + "% — " + near.n + "봉선(+" + Math.abs(near.g).toFixed(2) + "%) 돌파 시 매수 신호";
cls = "wait";
} else {
txt = "진입 여유폭 " + Math.abs(near.g).toFixed(2) + "% — " + near.n + "봉선이 다음 관문";
cls = "wait";
}
if (el.textContent !== txt) el.textContent = txt;
el.className = "gp-cn-margin is-" + cls;
}
(function wrapCoin() {
var orig = window.gpCoinPaint;
if (typeof orig === "function") window.gpCoinPaint = function () {
var r = orig.apply(this, arguments);
try { cnMarginPaint(); } catch (e) { MC.warn("portfolio-deep.js:5674 wrapCoin", e); }
return r;
};
})();

  /* ── 27. 오늘수익 ↔ 실현손익 1원 단위 풀이 드로어 ─────────────────────── */
function pnlDrillRows() {
var t = ((payload && payload.period_summary) || {}).today || {};
var all = t.all || {};
var ac = Math.round(Number(all.asset_change_krw) || 0), nf = Math.round(Number(all.net_flow_krw) || 0);
var inv = Math.round(Number(all.inv_return_krw) || 0), rz = Math.round(Number(all.realized_krw) || 0);
var un = inv - rz;
var fee = 0, tax = 0, nFill = 0;
gp3FillsToday().forEach(function (x) { fee += Number(x.fee) || 0; tax += Number(x.tax) || 0; nFill++; });
return { t: t, ac: ac, nf: nf, inv: inv, rz: rz, un: un, fee: fee, tax: tax, nFill: nFill, all: all };
}
function pnlDrillOpen() {
var d = pnlDrillRows();
var veil = $("pnlDrillVeil");
if (!veil) {
veil = document.createElement("div"); veil.id = "pnlDrillVeil"; veil.className = "pnl-drill-veil";
veil.addEventListener("click", function (e) { if (e.target === veil) pnlDrillClose(); });
var sheet = document.createElement("div"); sheet.id = "pnlDrill"; sheet.className = "pnl-drill"; sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-modal", "true"); sheet.setAttribute("aria-label", "오늘수익과 실현손익 풀이");
veil.appendChild(sheet);
document.body.appendChild(veil);
}
var fromLbl = d.t.from_label || "기준 시각";
var rows = [
["① 총자산 변화", d.ac, "기준 총자산 " + won(d.all.from_total_krw) + " → 지금 " + won(d.all.cur_total_krw)],
["② 입출금(순유입)", d.nf, "외부에서 들어오거나 나간 돈 — 수익이 아니다"],
["③ 오늘 순수 투자수익", d.inv, "= ① − ② (입출금 제외)"],
["④ 증권사 실현손익(오늘)", d.rz, "매도로 확정된 손익 — 증권사·데이터 daily_pnl 합계"],
["⑤ 평가손익 변동(미실현)", d.un, "= ③ − ④ — 아직 팔지 않은 종목의 값 변화(수수료·세금 반영분 포함)"]
];
var acctKeys = [["kiwoom", "키움 일반"], ["kiwoom_isa", "키움 ISA"], ["toss", "토스 연금"], ["mirae", "미래에셋"], ["okx", "OKX"]];
var body = '<div class="pd-head"><span class="pd-title">오늘수익 ↔ 실현손익 · 1원 풀이</span><button type="button" class="pd-x" id="pnlDrillX" aria-label="닫기">✕</button></div>'
+ '<div class="pd-sub">기준 ' + escHtml(fromLbl) + ' → ' + escHtml(String(d.t.to_ts || "").slice(11, 16) || "지금") + ' · 전체 계좌 합산</div>'
+ '<div class="pd-rows">' + rows.map(function (r) {
return '<div class="pd-row"><span class="pd-k">' + r[0] + '</span><b class="pd-v ' + (r[1] > 0 ? "up" : r[1] < 0 ? "down" : "flat") + '">' + signed(r[1]) + '</b><span class="pd-note">' + r[2] + '</span></div>';
}).join("") + '</div>'
+ '<div class="pd-check">' + (d.rz + d.un === d.inv ? "1원 검산 일치 ✓ " : "1원 검산 차이 " + signed(d.rz + d.un - d.inv) + " · ") + "④ + ⑤ = " + signed(d.rz + d.un) + " = ③</div>"
+ '<div class="pd-accts"><div class="pd-accts-h">계좌별 오늘 순수 투자수익 · 실현손익</div>'
+ acctKeys.map(function (k) {
var a = d.t[k[0]] || {};
return '<div class="pd-arow"><span>' + k[1] + '</span><b class="' + ((Number(a.inv_return_krw) || 0) > 0 ? "up" : (Number(a.inv_return_krw) || 0) < 0 ? "down" : "flat") + '">' + signed(a.inv_return_krw || 0) + '</b><em>실현 ' + signed(a.realized_krw || 0) + '</em></div>';
}).join("") + '</div>'
+ '<div class="pd-foot">오늘 체결 ' + d.nFill + '건 · 수수료 ' + won(d.fee) + ' · 세금 ' + won(d.tax) + ' — 두 금액 모두 ③(순수 투자수익) 안에 이미 반영돼 있습니다. '
+ '증권사 실현손익은 실제 매도 체결로 확정된 값이고, 나머지 차이(⑤)는 보유 종목의 평가금 변동입니다.</div>';
var sheet = $("pnlDrill");
sheet.innerHTML = body;
veil.classList.add("is-open");
var x = $("pnlDrillX"); if (x) x.onclick = pnlDrillClose;
}
function pnlDrillClose() { var v = $("pnlDrillVeil"); if (v) v.classList.remove("is-open"); }
window.pnlDrillOpen = pnlDrillOpen;

  /* ── 28. 세후/세전 손익 토글 ─────────────────────────────────────────── */
var TAX = window.__taxView = window.__taxView || { gross: false };
function taxBtnEnsure() {
var bar = $("holdSortBar"); if (!bar || $("taxToggleBtn")) return;
var b = document.createElement("button");
b.type = "button"; b.id = "taxToggleBtn"; b.className = "hold-sort-btn tax-toggle";
b.setAttribute("aria-pressed", "false");
b.title = "세후(매도비용 차감 후) ↔ 세전(매도비용 차감 전 · 추정)";
b.textContent = "세후";
b.onclick = function () {
TAX.gross = !TAX.gross;
b.textContent = TAX.gross ? "세전" : "세후";
b.classList.toggle("is-on", TAX.gross);
b.setAttribute("aria-pressed", TAX.gross ? "true" : "false");
applyTaxView();
};
bar.appendChild(b);
}
function applyTaxView() {
var rows = document.querySelectorAll("#portfolioView .holding-row.is-stock[data-k]");
var L = (payload && payload.latest) || {};
for (var i = 0; i < rows.length; i++) {
var row = rows[i], k = row.getAttribute("data-k") || "", ci = k.indexOf(":");
if (ci < 0) continue;
var acct = k.slice(0, ci), name = k.slice(ci + 1);
var a = L[acct === "isa" ? "kiwoom_isa" : acct];
if (!a || !Array.isArray(a.stocks)) continue;
var s = null;
for (var j = 0; j < a.stocks.length; j++) if (String(a.stocks[j].name) === name) { s = a.stocks[j]; break; }
if (!s) continue;
var pl = Math.round(Number(s.pl) || 0), rt = Number(s.rt) || 0;
if (TAX.gross && typeof MC !== "undefined" && MC.sellFee) {
var fee = MC.sellFee(s.cur, s.qty, acct, name);
pl = pl + Math.round(fee);
var buy = (Number(s.avg) || 0) * (Number(s.qty) || 0);
rt = buy > 0 ? (pl / buy) * 100 : 0;
}
var el = row.querySelector(".h-pnl");
if (!el) continue;
var cls = pl > 0 ? "c-up" : pl < 0 ? "c-down" : "c-flat";
var txt = (typeof fmtKrwSafe === "function" ? fmtKrwSafe(pl) : won(pl)) + " (" + (typeof fmtPctSafe === "function" ? fmtPctSafe(rt) : rt.toFixed(2) + "%") + ")";
el.className = "h-pnl " + cls;
el.setAttribute("data-txt", txt);
el.removeAttribute("data-arr");
el.textContent = txt;
if (typeof markArrow === "function") markArrow(el);
}
var note = $("taxViewNote");
if (TAX.gross) {
if (!note) {
note = document.createElement("div"); note.id = "taxViewNote"; note.className = "tax-view-note";
var bar = $("holdSortBar"); if (bar && bar.parentNode) bar.parentNode.insertBefore(note, bar.nextSibling);
}
note.textContent = "세전 기준 — 매도비용(수수료·거래세) 차감 전 추정치입니다. 카드를 누르면 세후로 돌아갑니다.";
} else if (note) note.remove();
}
(function wrapRenderAll() {
var orig = window.renderAll;
if (typeof orig === "function") window.renderAll = function () {
var r = orig.apply(this, arguments);
try { taxBtnEnsure(); applyTaxView(); } catch (e) { MC.warn("portfolio-deep.js:5790 wrapRenderAll", e); }
return r;
};
})();

  /* ── 29. 배당 탭 — 월별 세후 실수령액 ─────────────────────────────────── */
function dividendNetPaint() {
var model = window.__dvMonthModel, mkey = ((window.__dvMonth || {}).mKey) || "all";
var box = $("divNetNote");
var anchor = $("divMonthLegend");
if (!model || !anchor) return;
if (!box) { box = document.createElement("div"); box.id = "divNetNote"; box.className = "div-net-note"; anchor.insertAdjacentElement("afterend", box); }
var L = (payload && payload.latest) || {};
var miraeNames = {};
((L.mirae || {}).stocks || []).forEach(function (s) { miraeNames[String(s.name || "").trim()] = 1; });
var rateOf = function (nm) {
if (mkey === "mirae") return 0.15;      // 미국주식 배당 원천징수 15%
if (mkey === "all" && miraeNames[nm]) return 0.15;
return 0;                                // ISA 비과세 · 토스 연금저축 과세이연 = 원천징수 0
};
var netTotals = model.months.map(function (k, mi) {
var net = 0;
model.rows.forEach(function (r, ri) { net += (model.stack[mi][ri] || 0) * (1 - rateOf(r.name)); });
return Math.round(net);
});
var gross = model.sum, net = netTotals.reduce(function (a, b) { return a + b; }, 0);
var withM = model.months.map(function (k, mi) { return netTotals[mi] ? (Number(k.slice(5, 7)) + "월 " + won(netTotals[mi])) : null; }).filter(Boolean);
box.innerHTML = '<div class="dn-head"><span>세후 실수령 예상 · 12개월</span><b>' + won(net) + '</b></div>'
+ '<div class="dn-sub">세전 ' + won(gross) + (gross - net ? ' · 원천징수(미래에셋 15%) −' + won(gross - net) : ' · 원천징수 없음 (ISA 비과세 · 토스 과세이연)') + '</div>'
+ (withM.length ? '<div class="dn-months">' + withM.map(function (t) { return '<span>' + escHtml(t) + '</span>'; }).join("") + '</div>' : "");
}
(function wrapDiv() {
var orig = window.renderDivMonth;
if (typeof orig === "function") window.renderDivMonth = function () {
var r = orig.apply(this, arguments);
try { dividendNetPaint(); } catch (e) { MC.warn("portfolio-deep.js:5825 wrapDiv", e); }
return r;
};
})();

  /* ── 32. 예수금 연동 리밸런싱 — 현재 예수금이 예산에 자동으로 들어가는 것을 보여 준다 ── */
function rbCashPaint() {
var sumEl = $("rbSum"); if (!sumEl) return;
var m = null; try { m = rbModel(); } catch (e) { return; }
if (!m) return;
var line = $("rbCashLine");
if (!line) { line = document.createElement("div"); line.id = "rbCashLine"; line.className = "rb-cashline"; sumEl.insertAdjacentElement("afterend", line); }
line.innerHTML = '현재 예수금 <b>' + won(m.cash) + '</b> 이 매수 예산에 자동 포함 · 입금 예정액을 더하면 그만큼 매수 여력이 커집니다';
}
(function wrapRb() {
var orig = window.renderRebalance;
if (typeof orig === "function") window.renderRebalance = function () {
var r = orig.apply(this, arguments);
try { rbCashPaint(); } catch (e) { MC.warn("portfolio-deep.js:5843 wrapRb", e); }
return r;
};
})();

  /* ── 트리거 연결 ─────────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", function () {
try {
var b = $("pnlDrillBtn"); if (b) b.addEventListener("click", pnlDrillOpen);
var p = $("periodPnl"); if (p) { p.style.cursor = "pointer"; p.title = "오늘수익과 실현손익 풀이 보기"; p.addEventListener("click", pnlDrillOpen); }
} catch (e) { MC.warn("portfolio-deep.js:5853 wrapRb", e); }
});
window.addEventListener("gpf:update", function () { try { gp3Paint(); } catch (e) { MC.warn("portfolio-deep.js:5855 wrapRb", e); } });
var gp3At = 0;
document.addEventListener("money:quotes", function () { var n = Date.now(); if (n - gp3At > 4000) { gp3At = n; try { gp3Paint(); } catch (e) { MC.warn("portfolio-deep.js:5857 wrapRb", e); } } });
window.__gp3Paint = gp3Paint;
window.__cnMarginPaint = cnMarginPaint;
window.__divNetPaint = dividendNetPaint;
})();
  /* v61 청크 시작 — 아래쪽 카드가 화면에 들어올 때 */
try { spotBoot(); } catch (e) { MC.warn("deep init spot", e); }
try { loadDivPlan(); } catch (e) { MC.warn("deep init divplan", e); }
try { wlStart(); } catch (e) { MC.warn("deep init wl", e); }
MC.__deepReady = true;
try { fdStart(); } catch (e) { MC.warn("deep init fd", e); }
      // v69 — 스크롤로 주도주 카드가 화면에 들어오면 이미 받아 둔 순위를 바로 다시 그린다(빈 화면 지연 방지).
try { MC.whenVisible("leadCard", function () { if (FD.leaders) { try { renderLeaders(true); } catch (e) { MC.warn("lead reveal", e); } } }); } catch (e) { MC.warn("deep init leadvis", e); }
try { if (window.__gp3Paint) window.__gp3Paint(); } catch (e) { MC.warn("deep init gp3", e); }
try { if (window.__cnMarginPaint) window.__cnMarginPaint(); } catch (e) { MC.warn("deep init cnmargin", e); }
if (typeof payload !== "undefined" && payload) {
try { renderDividends(); } catch (e) { MC.warn("deep render div", e); }
try { renderRebalance(); } catch (e) { MC.warn("deep render rb", e); }
try { spotRender(); } catch (e) { MC.warn("deep render spot", e); }
try { renderLeaders(); } catch (e) { MC.warn("deep render lead", e); }
try { xrRender(); } catch (e) { MC.warn("deep render xr", e); }
try { gpfTick(); } catch (e) { MC.warn("deep render gpf", e); }
try { wlPoll(true); } catch (e) { MC.warn("deep render wl", e); }
}

})(window.MoneyCore);

/* ═══ v61 extras · portfolio-deep — 52~71 실전 분석 카드 ═══ */
(function () {
  var MC = window.MoneyCore;
  if (!MC || window.__v61Deep) return; window.__v61Deep = true;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return MC.esc(s); };
  var won = function (v) { var n = Math.round(Number(v) || 0); return (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n).toLocaleString("ko-KR") + "원"; };
  var wonP = function (v) { return Math.round(Number(v) || 0).toLocaleString("ko-KR") + "원"; };
  var pct = function (v, d) { return (Number(v) > 0 ? "+" : "") + (Number(v) || 0).toFixed(d == null ? 2 : d) + "%"; };
  var cls = function (v) { return Number(v) > 0 ? "c-up" : Number(v) < 0 ? "c-down" : "c-flat"; };

  function host() {
    var h = $("v61DeepHost");
    if (!h) {
      var view = $("portfolioView"); if (!view) return null;
      h = document.createElement("div"); h.id = "v61DeepHost";
      view.appendChild(h);
    }
    return h;
  }
  function card(id, title, kicker, bodyHtml) {
    var el = $(id);
    if (!el) {
      el = document.createElement("section"); el.className = "panel v61-card"; el.id = id;
      el.innerHTML = '<div class="sec-head"><span class="sec-title">' + esc(title) + (kicker ? ' <span class="sec-title-k">' + esc(kicker) + '</span>' : '') + '</span></div><div class="v61-body" id="' + id + 'Body"></div>';
      host().appendChild(el);
    }
    var b = $(id + "Body"); if (b) b.innerHTML = bodyHtml;
    return el;
  }
  function trades() { try { return ((typeof payload!=="undefined"?payload:null) && Array.isArray(payload.trades)) ? payload.trades : []; } catch (e) { MC.warn("trades", e); return []; } }
  function latest() { try { return ((typeof payload!=="undefined"?payload:null) && payload.latest) || {}; } catch (e) { MC.warn("latest", e); return {}; } }
  function fx() { var m = latest().mirae || {}; return Number(m.fx_rate) || 1380; }
  function allStocks() {
    var L = latest(); var out = [];
    [["kiwoom", "키움 일반"], ["kiwoom_isa", "키움 ISA"], ["toss", "토스 연금"], ["mirae", "미래에셋"]].forEach(function (pair) {
      var a = L[pair[0]] || {};
      (a.stocks || []).forEach(function (s) {
        var ev = Number(s.evlt_krw != null ? s.evlt_krw : (s.evlt != null ? s.evlt : (Number(s.qty || 0) * Number(s.cur || 0))));
        out.push({ acct: pair[0], acctName: pair[1], name: s.name, qty: Number(s.qty || 0), cur: Number(s.cur || 0), avg: Number(s.avg || 0), evlt: ev, pl: Number(s.pl != null ? s.pl : (Number(s.cur || 0) - Number(s.avg || 0)) * Number(s.qty || 0)), code: s.code || s.ticker || "" });
      });
    });
    return out;
  }
  function pnlKrw(t) { var v = Number(t.pnl) || 0; return (t.currency === "USD") ? v * fx() : v; }
  function realizedList() { return trades().filter(function (t) { return t && t.side === "매도" && Number(t.pnl) !== 0 && t.date; }).map(function (t) { t.__pk = pnlKrw(t); return t; }); }

  /* #52 자동(젠포트) vs 수동 손매매 성과 분리 — 자동 추정: 07:30~09:10 체결(젠포트 07:40 확정 직후) */
  function r52() {
    var sells = realizedList();
    function isAuto(t) { var hm = String(t.time || "").slice(0, 5); return /키움/.test(String(t.source || "")) && hm >= "07:30" && hm <= "09:10"; }
    function stat(arr) {
      var wins = arr.filter(function (t) { return t.__pk > 0; }), loss = arr.filter(function (t) { return t.__pk < 0; });
      var g = wins.reduce(function (a, t) { return a + t.__pk; }, 0), l = loss.reduce(function (a, t) { return a + Math.abs(t.__pk); }, 0);
      var sum = arr.reduce(function (a, t) { return a + t.__pk; }, 0);
      var n = wins.length + loss.length;
      return { n: n, win: n ? Math.round(wins.length / n * 100) : null, pf: l > 0 ? g / l : (g > 0 ? Infinity : null), sum: sum, gross: g, loss: l };
    }
    var auto = sells.filter(isAuto), manual = sells.filter(function (t) { return !isAuto(t); });
    var A = stat(auto), M = stat(manual);
    function row(label, s) {
      return '<tr><td>' + label + '</td><td class="num">' + s.n + '건</td><td class="num">' + (s.win == null ? "—" : s.win + "%") + '</td><td class="num">' + (s.pf == null ? "—" : (isFinite(s.pf) ? s.pf.toFixed(2) : "∞")) + '</td><td class="num ' + cls(s.sum) + '">' + won(s.sum) + '</td></tr>';
    }
    card("v61AutoManual", "자동(젠포트) vs 수동 손매매", "최근 매도 실현손익 기준", '<div class="v61-note">자동 추정 = 평일 07:30~09:10 체결(젠포트 07:40 확정 직후) · 수동 = 그 외 시간 · 입출금 제외</div>'
      + '<table class="v61-table"><thead><tr><th>구분</th><th class="num">매도</th><th class="num">승률</th><th class="num">PF</th><th class="num">누적 실현손익</th></tr></thead><tbody>'
      + row("🤖 자동(추정)", A) + row("✋ 수동", M) + '</tbody></table>'
      + '<div class="v61-note">' + (A.sum >= M.sum ? "자동(추정)이 수동보다 " + wonP(A.sum - M.sum) + " 더 벌었습니다." : "수동이 자동(추정)보다 " + wonP(M.sum - A.sum) + " 더 벌었습니다.") + '</div>');
  }

  /* #53 요일별·보유일수별 손익 히트맵 */
  function r53() {
    var sells = realizedList();
    var buyLog = {};
    trades().slice().sort(function (a, b) { return String(a.date + (a.time || "")).localeCompare(String(b.date + (b.time || ""))); }).forEach(function (t) {
      if (!t || !t.symbol) return;
      if (t.side === "매수") { (buyLog[t.symbol] = buyLog[t.symbol] || []).push(t.date); }
    });
    function holdDays(t) {
      var arr = buyLog[t.symbol] || []; var best = null;
      for (var i = arr.length - 1; i >= 0; i--) { if (arr[i] <= t.date) { best = arr[i]; break; } }
      if (!best) return null;
      var d = (new Date(t.date + "T00:00:00") - new Date(best + "T00:00:00")) / 86400000;
      return Math.max(0, Math.round(d));
    }
    var buckets = [[0, 2, "0~2일"], [3, 5, "3~5일"], [6, 10, "6~10일"], [11, 20, "11~20일"], [21, 9999, "20일+"]];
    var days = ["일", "월", "화", "수", "목", "금", "토"];
    var grid = {}; // [wd][bucket] = sum
    var noHold = 0;
    sells.forEach(function (t) {
      var wd = new Date(t.date + "T00:00:00").getDay(); var hd = holdDays(t); if (hd == null) { noHold++; return; }
      var bi = buckets.findIndex(function (b) { return hd >= b[0] && hd <= b[1]; }); if (bi < 0) bi = 4;
      grid[wd] = grid[wd] || {}; grid[wd][bi] = (grid[wd][bi] || 0) + t.__pk;
    });
    var maxAbs = 1; Object.keys(grid).forEach(function (w) { Object.keys(grid[w]).forEach(function (b) { maxAbs = Math.max(maxAbs, Math.abs(grid[w][b])); }); });
    var html = '<table class="v61-table v61-heat"><thead><tr><th></th>' + buckets.map(function (b) { return '<th class="num">' + b[2] + '</th>'; }).join("") + '</tr></thead><tbody>';
    days.forEach(function (dn, wd) {
      html += '<tr><td>' + dn + '</td>';
      buckets.forEach(function (b, bi) {
        var v = (grid[wd] || {})[bi] || 0; var a = Math.min(1, Math.abs(v) / maxAbs);
        var bg = v > 0 ? "rgba(191,59,47," + (0.10 + a * 0.55) + ")" : v < 0 ? "rgba(32,90,158," + (0.10 + a * 0.55) + ")" : "transparent";
        html += '<td class="num" style="background:' + bg + '">' + (v ? won(v) : "·") + '</td>';
      });
      html += '</tr>';
    });
    html += '</tbody></table>';
    if (noHold) html += '<div class="v61-note">보유기간을 알 수 없는 매도 ' + noHold + '건은 제외(매수 기록 없는 종목).</div>';
    card("v61Heatmap", "요일별 · 보유일수별 손익 히트맵", "매도 실현손익", html);
  }

  /* #54 관심종목 · 목표가/손절가 알림 편집기 + 알림 로그 */
  var ALERT_KEY = "money.v61.alerts", ALOG_KEY = "money.v61.alertlog";
  function watchList() { try { return ((typeof WL!=="undefined"?WL:null) && Array.isArray(WL.list)) ? WL.list : []; } catch (e) { MC.warn("wl list", e); return []; } }
  function priceOf(name) { try { var c = (typeof qtCodeOf === "function") ? qtCodeOf(name) : ""; return c ? Number((typeof qtPxOf === "function" ? qtPxOf(c) : 0) || 0) : 0; } catch (e) { MC.warn("priceOf", e); return 0; } }
  function r54() {
    var alerts = MC.store.json(ALERT_KEY, {}) || {};
    var wl = watchList();
    if (!wl.length) {
      var seeds = allStocks().concat(trades().slice(0, 8).map(function (t) { return { name: t.symbol }; }));
      var seen = {}; wl = seeds.filter(function (s) { if (!s || !s.name || seen[s.name]) return false; seen[s.name] = 1; return true; }).map(function (s) { return { name: s.name }; });
    }
    var rows = wl.slice(0, 24).map(function (w) {
      var nm = w.name || w.symbol || ""; var a = alerts[nm] || {};
      var px = priceOf(nm);
      return '<tr data-nm="' + esc(nm) + '"><td>' + esc(nm) + '</td><td class="num">' + (px ? px.toLocaleString("ko-KR") : "—") + '</td>'
        + '<td><input type="number" inputmode="decimal" class="v61-inp" data-k="target" data-nm="' + esc(nm) + '" value="' + (a.target || "") + '" placeholder="목표가" aria-label="' + esc(nm) + ' 목표가" /></td>'
        + '<td><input type="number" inputmode="decimal" class="v61-inp" data-k="stop" data-nm="' + esc(nm) + '" value="' + (a.stop || "") + '" placeholder="손절가" aria-label="' + esc(nm) + ' 손절가" /></td>'
        + '<td><button type="button" class="v61-btn" data-del="' + esc(nm) + '">삭제</button></td></tr>';
    }).join("");
    var log = MC.store.json(ALOG_KEY, []) || [];
    card("v61Alerts", "관심종목 · 목표가/손절가 알림", "조건을 저장하면 5초 시세에서 자동 감지", '<div class="v61-row2"><input type="text" id="v61AlertName" class="v61-inp" placeholder="종목명 추가 (예: SFA반도체)" aria-label="알림 감시 종목 추가" /><button type="button" class="v61-btn" id="v61AlertAdd">추가</button></div>'
      + '<table class="v61-table"><thead><tr><th>종목</th><th class="num">현재가</th><th>목표가</th><th>손절가</th><th></th></tr></thead><tbody>' + (rows || '<tr><td colspan="5">관심종목이 없습니다.</td></tr>') + '</tbody></table>'
      + '<div class="v61-note"><b>알림 로그</b> (' + log.length + '건) ' + (log.slice(0, 5).map(function (x) { return '<span class="v61-log">' + esc(x) + '</span>'; }).join(" ") || "기록 없음") + '</div>');
    var body = $("v61Alerts");
    if (!body) return;
    body.querySelectorAll("input.v61-inp[data-k]").forEach(function (inp) {
      inp.addEventListener("change", function () {
        var a = MC.store.json(ALERT_KEY, {}) || {}; var nm = inp.getAttribute("data-nm"); a[nm] = a[nm] || {};
        a[nm][inp.getAttribute("data-k")] = Number(inp.value) || 0;
        MC.store.set(ALERT_KEY, JSON.stringify(a));
      });
    });
    body.querySelectorAll("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () { var a = MC.store.json(ALERT_KEY, {}) || {}; delete a[b.getAttribute("data-del")]; MC.store.set(ALERT_KEY, JSON.stringify(a)); r54(); });
    });
    var add = $("v61AlertAdd"); if (add) add.onclick = function () {
      var nm = ($("v61AlertName") && $("v61AlertName").value || "").trim(); if (!nm) return;
      var a = MC.store.json(ALERT_KEY, {}) || {}; a[nm] = a[nm] || {}; MC.store.set(ALERT_KEY, JSON.stringify(a)); r54();
    };
  }
  function scanAlerts() {
    var alerts = MC.store.json(ALERT_KEY, {}) || {}; var names = Object.keys(alerts); if (!names.length) return;
    var log = MC.store.json(ALOG_KEY, []) || [];
    names.forEach(function (nm) {
      var a = alerts[nm] || {}; var px = priceOf(nm); if (!px) return;
      var hit = (a.target && px >= a.target) ? "목표가 도달" : (a.stop && px <= a.stop) ? "손절가 이탈" : "";
      if (!hit) return;
      var msg = new Date().toTimeString().slice(0, 5) + " " + nm + " " + px.toLocaleString("ko-KR") + "원 · " + hit;
      if (log[0] === msg) return;
      log.unshift(msg); log.length = Math.min(log.length, 40);
      MC.store.set(ALOG_KEY, JSON.stringify(log));
      try { if (typeof toast === "function") toast("알림", msg, "warn", 4500); } catch (e) { MC.warn("alert toast", e); }
    });
  }

  /* #56 배당 재투자(DRIP) 시뮬레이터 */
  function r56() {
    var dv = ((typeof payload!=="undefined"?payload:null) && payload.dividends) || {};
    var annual = Number(dv.annual_expected_krw) || 0;
    var baseVal = 0; try { var ps = payload.period_summary && payload.period_summary.today && payload.period_summary.today.all; baseVal = Number((latest().kiwoom || {}).total_est_krw || 0) + Number((latest().kiwoom_isa || {}).total_est_krw || 0) + Number((latest().toss || {}).total_est_krw || 0) + Number((latest().mirae || {}).total_est_krw || 0); } catch (e) { MC.warn("drip base", e); }
    if (!annual || !baseVal) { card("v61Drip", "배당 재투자(DRIP) 시뮬레이터", "월 배당 재투자 복리", '<div class="v61-note">연 예상 배당 데이터가 아직 없습니다.</div>'); return; }
    var r = annual / baseVal; // 배당수익률
    function sim(years) { var v = baseVal, div = annual; for (var m = 1; m <= years * 12; m++) { v += div / 12; } /* 연 단위 복리 재계산 */ v = baseVal; var addAnnual = 0; for (var y = 1; y <= years; y++) { addAnnual += v * r; v += v * r; } return { value: v, income: v * r, cum: addAnnual }; }
    var rows = [1, 3, 5].map(function (y) { var s = sim(y); return '<tr><td>' + y + '년 뒤</td><td class="num">' + wonP(s.value) + '</td><td class="num">' + wonP(s.income / 12) + '/월</td><td class="num c-up">+' + wonP(s.value - baseVal) + '</td></tr>'; }).join("");
    card("v61Drip", "배당 재투자(DRIP) 시뮬레이터", "배당수익률 " + (r * 100).toFixed(2) + "% · 주가 변동 0 가정", '<table class="v61-table"><thead><tr><th>기간</th><th class="num">재투자 후 평가액</th><th class="num">월 배당</th><th class="num">복리 효과</th></tr></thead><tbody>' + rows + '</tbody></table><div class="v61-note">연 예상 배당 ' + wonP(annual) + ' 기준 · 세전 · 배당락/세금 미반영 참고치</div>');
  }

  /* #57 종목 드로어 심화 — 체결 타임라인 · 평단가 변화 · 세후 목표가 계산기 */
  function r57() {
    var sheet = document.querySelector("#stockSheet, .stock-sheet, #sheetVeil .sheet");
    var sheetEl = $("stockSheet") || document.querySelector('.sheet[role="dialog"], .stock-sheet');
    if (!sheetEl) return;
    var titleEl = sheetEl.querySelector(".sh-title, .sheet-title, h3, .sh-h");
    var nm = (titleEl ? titleEl.textContent : "").split("·")[0].trim();
    if (!nm) { var keyEl = $("sheetTitle"); nm = keyEl ? keyEl.textContent.trim() : ""; }
    if (!nm) return;
    var st = allStocks().find(function (s) { return s.name === nm; });
    var hist = trades().filter(function (t) { return t.symbol === nm; }).slice().sort(function (a, b) { return String(a.date + (a.time || "")).localeCompare(String(b.date + (b.time || ""))); });
    var avg = st ? st.avg : 0, qty = st ? st.qty : 0;
    var tl = hist.slice(-12).map(function (t) { return '<li><b>' + esc(t.date + " " + (t.time || "").slice(0, 5)) + '</b> ' + esc(t.side) + ' ' + Number(t.qty || 0).toLocaleString("ko-KR") + '주 @ ' + Number(t.price || 0).toLocaleString("ko-KR") + ' · ' + won(Number(t.pnl) || 0) + '</li>'; }).join("") || '<li>체결 기록이 없습니다.</li>';
    var box = $("v61QuantBox");
    if (!box) { box = document.createElement("div"); box.id = "v61QuantBox"; box.className = "v61-quant"; sheetEl.appendChild(box); }
    var target = Number((box.querySelector("#v61QTarget") || {}).value) || 0;
    box.innerHTML = '<div class="v61-q-h">퀀트 드로어 · ' + esc(nm) + '</div>'
      + '<div class="v61-note">평단 ' + (avg ? avg.toLocaleString("ko-KR") + "원 · " + qty.toLocaleString("ko-KR") + "주" : "보유 없음") + '</div>'
      + '<ol class="v61-tl">' + tl + '</ol>'
      + '<div class="v61-row2"><input id="v61QTarget" type="number" class="v61-inp" placeholder="목표가 입력" value="' + (target || "") + '" aria-label="세후 목표가 계산기 목표가" /><span id="v61QOut" class="v61-note"></span></div>';
    var inp = box.querySelector("#v61QTarget"); var out = box.querySelector("#v61QOut");
    function calc() {
      var tp = Number(inp.value) || 0; if (!tp || !avg || !qty) { out.textContent = "목표가와 보유 수량이 필요합니다."; return; }
      var gross = (tp - avg) * qty; var fee = 0, tax = 0;
      try { fee = MC.sellFee(tp, qty, st.acct === "kiwoom" ? "kiwoom" : st.acct === "kiwoom_isa" ? "isa" : st.acct, nm); tax = (st.acct === "kiwoom" && !MC.ETF_NAME.test(nm) ? 0.0020 * tp * qty : 0); } catch (e) { MC.warn("q calc", e); }
      var net = gross - fee - tax;
      out.textContent = "세후 " + won(net) + " (" + pct(avg ? net / (avg * qty) * 100 : 0) + ") · 비용 " + wonP(fee + tax) + " 차감";
    }
    inp.addEventListener("input", calc); if (inp.value) calc();
  }
  var lastSheetSig = "";
  function watchSheet() {
    MC.every("v61Sheet", 700, function () {
      var se = $("stockSheet") || document.querySelector(".sheet[role='dialog'], .stock-sheet");
      if (!se || se.offsetParent === null) return;
      var sig = (se.innerText || "").slice(0, 80);
      if (sig && sig !== lastSheetSig) { lastSheetSig = sig; try { r57(); } catch (e) { MC.warn("r57", e); } }
    });
  }

  /* #58 젠포트 MT 게이트 10거래일 히스토리 — 코스닥 지수가 28일선 위(개폐) */
  function maOf(arr, i, n) { var a = Math.max(0, i - n + 1); var s = 0, c = 0; for (var k = a; k <= i; k++) { s += arr[k]; c++; } return c ? s / c : 0; }
  function r58() {
    var bars = [];
    try { if (typeof gpfBars === "function") { var ob = gpfBars("kosdaq", (typeof gpfKstNow === "function" ? gpfKstNow() : undefined)); bars = (ob && ob.bars) || []; } } catch (e) { MC.warn("r58 bars", e); }
    var closes = bars.map(function (b) { return Number(b.c) || 0; });
    if (bars.length < 5) { card("v61MtGate", "젠포트 MT 게이트 10거래일", "코스닥 마켓타이밍", '<div class="v61-note">지수 이력(genport_forecast.json)을 읽는 중이거나 데이터가 없습니다.</div>'); return; }
    var start = Math.max(0, bars.length - 10);
    var html = '<div class="v61-bars">' + bars.slice(start).map(function (b, k) {
      var i = start + k; var ma = maOf(closes, i, 28); var gap = ma ? (b.c - ma) / ma * 100 : 0; var open = b.c >= ma;
      var h = Math.max(8, Math.min(48, Math.round(Math.abs(gap) * 6 + 10)));
      return '<div class="v61-bar-item" title="' + esc(b.d + " 종가 " + b.c + " · 28일선 " + ma.toFixed(1) + " · " + gap.toFixed(2) + "%") + '"><i class="' + (open ? "on" : "off") + '" style="height:' + h + 'px"></i><span>' + esc(String(b.d).slice(5)) + '</span></div>';
    }).join("") + '</div><div class="v61-note">막대 높이 = 28일선과의 거리 · 초록=게이트 열림(종가 ≥ 28일선) · 파랑=닫힘</div>';
    card("v61MtGate", "젠포트 MT 게이트 10거래일", "코스닥 마켓타이밍 개폐", html);
  }

  /* #59 계좌별 예수금 D+0/D+1/D+2 정산 뷰 */
  function r59() {
    var L = latest(); var rows = [["kiwoom", "키움 일반"], ["kiwoom_isa", "키움 ISA"], ["toss", "토스 연금"], ["mirae", "미래에셋"]].map(function (p) {
      var a = L[p[0]] || {}; var cash = Number(a.cash_krw || 0), dep = Number(a.deposit_krw || 0), d2 = Number(a.d2_deposit_krw || 0), ord = Number(a.ord_alow_krw || 0);
      var misu = d2 < 0 || (ord < 0);
      return '<tr><td>' + p[1] + '</td><td class="num">' + wonP(cash) + '</td><td class="num">' + wonP(dep) + '</td><td class="num">' + wonP(d2) + '</td><td>' + (misu ? '<span class="v61-b bad">미수 주의</span>' : '<span class="v61-b ok">정상</span>') + '</td></tr>';
    }).join("");
    card("v61Settle", "예수금 D+0 / D+1 / D+2 정산", "결제 예정 · 미수 가능성", '<table class="v61-table"><thead><tr><th>계좌</th><th class="num">D+0 현금</th><th class="num">예수금</th><th class="num">D+2 정산예정</th><th>미수</th></tr></thead><tbody>' + rows + '</tbody></table>');
  }

  /* #60 체결 피드 물타기/불타기 태그 */
  function r60() {
    var all = trades().slice().sort(function (a, b) { return String(a.date + (a.time || "")).localeCompare(String(b.date + (b.time || ""))); });
    var avg = {};
    var rows = [];
    all.forEach(function (t) {
      if (!t || !t.symbol || !t.qty) return;
      if (t.side === "매수") {
        var q = Number(t.qty), px = Number(t.price) || 0; var st = avg[t.symbol] || { q: 0, a: 0 };
        var tag = "";
        if (st.q > 0 && px) tag = px < st.a ? "물타기" : px > st.a ? "불타기" : "";
        st.a = (st.a * st.q + px * q) / (st.q + q); st.q += q; avg[t.symbol] = st;
        if (tag) rows.push({ date: t.date, time: t.time, sym: t.symbol, side: t.side, q: q, px: px, tag: tag, diff: px - (st.a || px) });
      }
      if (t.side === "매도") { var s2 = avg[t.symbol]; if (s2) { s2.q = Math.max(0, s2.q - Number(t.qty)); if (s2.q === 0) s2.a = 0; } }
    });
    rows.reverse();
    var html = rows.slice(0, 12).map(function (r) { return '<li><b>' + esc(r.date + " " + String(r.time || "").slice(0, 5)) + '</b> ' + esc(r.sym) + ' <span class="v61-tag ' + (r.tag === "물타기" ? "down" : "up") + '">' + r.tag + '</span> ' + Number(r.q).toLocaleString("ko-KR") + '주 @ ' + Number(r.px).toLocaleString("ko-KR") + '</li>'; }).join("") || '<li>물타기·불타기 체결 이력이 없습니다.</li>';
    card("v61Averaging", "체결 피드 — 물타기 · 불타기 태그", "직전 평단 대비", '<ul class="v61-list">' + html + '</ul>');
  }

  /* #61 섹터·통화 집중도 바 */
  function r61() {
    var st = allStocks(); var L = latest();
    var cash = ["kiwoom", "kiwoom_isa", "toss", "mirae"].reduce(function (a, k) { return a + Number((L[k] || {}).cash_krw || 0); }, 0);
    var okx = Number((L.okx || {}).total_krw || 0);
    var buckets = [
      ["반도체", /반도체|SFA|한미반도체|DB하이텍|네패스|하나마이크론|제주반도체/i],
      ["미국지수 ETF", /미국S&P500|미국나스닥100|S&P500|나스닥100/i],
      ["배당 ETF", /배당다우존스|커버드콜|배당/],
      ["금·원자재", /금현물|KRX금|금선물/],
      ["로봇·성장", /휴머노이드|로봇/],
      ["개별주·기타", /.*/]
    ];
    var sum = 0, acc = {};
    st.forEach(function (s) { var nm = s.name || ""; var b = buckets.find(function (x) { return x[1].test(nm); }); acc[b[0]] = (acc[b[0]] || 0) + s.evlt; sum += s.evlt; });
    if (cash > 0) { acc["현금"] = cash; sum += cash; }
    if (okx > 0) { acc["코인(OKX)"] = okx; sum += okx; }
    var list = Object.keys(acc).filter(function (k) { return acc[k] > 0; }).sort(function (a, b) { return acc[b] - acc[a]; });
    var colors = { "반도체": "#3C86B8", "미국지수 ETF": "#2F7D5B", "배당 ETF": "#8A6D3B", "금·원자재": "#B8892A", "로봇·성장": "#7A5EA8", "개별주·기타": "#6B7280", "현금": "#9CA3AF", "코인(OKX)": "#C2557A" };
    var bar = list.map(function (k) { return '<i style="width:' + (sum ? (acc[k] / sum * 100).toFixed(1) : 0) + '%;background:' + (colors[k] || "#888") + '" title="' + esc(k) + '"></i>'; }).join("");
    var legend = list.map(function (k) { return '<span class="v61-lg"><i style="background:' + (colors[k] || "#888") + '"></i>' + esc(k) + ' ' + (sum ? (acc[k] / sum * 100).toFixed(1) : 0) + '% · ' + wonP(acc[k]) + '</span>'; }).join("");
    var top = list[0] ? (acc[list[0]] / sum * 100) : 0;
    card("v61Concentration", "섹터 · 통화 집중도", "위험도: " + (top >= 60 ? "높음(단일 쏠림)" : top >= 40 ? "보통" : "분산"), '<div class="v61-stack">' + bar + '</div><div class="v61-legend">' + legend + '</div>');
  }

  /* #62 월별/분기별 실현손익 + 양도세·배당세 추정 */
  function r62() {
    var sells = realizedList(); var byM = {}, byQ = {};
    sells.forEach(function (t) { var ym = String(t.date).slice(0, 7); var q = String(t.date).slice(0, 4) + " Q" + (Math.floor((+String(t.date).slice(5, 7) - 1) / 3) + 1); byM[ym] = (byM[ym] || 0) + t.__pk; byQ[q] = (byQ[q] || 0) + t.__pk; });
    var mks = Object.keys(byM).sort().slice(-8);
    var maxA = 1; mks.forEach(function (k) { maxA = Math.max(maxA, Math.abs(byM[k])); });
    var bars = mks.map(function (k) { var v = byM[k]; var h = Math.max(4, Math.round(Math.abs(v) / maxA * 44)); return '<div class="v61-bar-item" title="' + esc(k + " " + won(v)) + '"><i class="' + (v >= 0 ? "up" : "off") + '" style="height:' + h + 'px"></i><span>' + esc(k.slice(5)) + '월</span></div>'; }).join("");
    var foreign = sells.filter(function (t) { return /미래|해외|토스/.test(t.source || ""); }).reduce(function (a, t) { return a + t.__pk; }, 0);
    var capTax = Math.max(0, foreign - 2500000) * 0.22;
    var dv = ((typeof payload!=="undefined"?payload:null) && payload.dividends) || {}; var divAnnual = Number(dv.annual_expected_krw) || 0;
    var divTax = divAnnual * 0.154;
    card("v61TaxPnl", "월별 · 분기별 실현손익 + 세금 추정", "입출금 제외", '<div class="v61-bars">' + (bars || '<span class="v61-note">실현손익 기록 없음</span>') + '</div>'
      + '<table class="v61-table"><thead><tr><th>추정 항목</th><th class="num">금액</th><th>기준</th></tr></thead><tbody>'
      + '<tr><td>해외주식 양도세(추정)</td><td class="num">' + wonP(capTax) + '</td><td>해외 실현 ' + won(foreign) + ' · 250만 공제 · 22%</td></tr>'
      + '<tr><td>배당소득세(추정)</td><td class="num">' + wonP(divTax) + '</td><td>연 예상 배당 ' + wonP(divAnnual) + ' · 15.4%</td></tr></tbody></table>'
      + '<div class="v61-note">국내 주식 양도차익은 대주주·소액주주 기준에 따라 달라 참고용 추정입니다.</div>');
  }

  /* #63 목표 자산 달성률 + CAGR 기반 예상 도달일 */
  function r63() {
    var target = Number(MC.store.get("money.goal.v61", "10000000")) || 10000000;
    var L = latest(); var tot = ["kiwoom", "kiwoom_isa", "toss", "mirae"].reduce(function (a, k) { return a + Number((L[k] || {}).total_est_krw || 0); }, 0) + Number((L.okx || {}).total_krw || 0);
    var p = Math.max(0, Math.min(100, tot / target * 100));
    var cagr = null; try { if (typeof computeMetrics === "function") { var m = computeMetrics("all", null, null, "all"); cagr = m && m.cagrPct; } } catch (e) { MC.warn("goal metrics", e); }
    var eta = "—";
    if (cagr != null && cagr > 0.01 && tot > 0) { var months = Math.log(target / tot) / Math.log(1 + cagr / 100) * 12; if (isFinite(months) && months > 0) { var d = new Date(); d.setMonth(d.getMonth() + Math.ceil(months)); eta = d.getFullYear() + ". " + (d.getMonth() + 1) + ". " + d.getDate() + " (약 " + Math.ceil(months) + "개월)"; } }
    card("v61Goal", "목표 자산 달성률", "목표 " + wonP(target), '<div class="v61-prog" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p.toFixed(1) + '" aria-label="목표 자산 달성률"><i style="width:' + p.toFixed(1) + '%"></i></div>'
      + '<div class="v61-goal-line"><b>' + p.toFixed(1) + '%</b> · ' + wonP(tot) + ' / ' + wonP(target) + ' · 남은 금액 <b>' + wonP(Math.max(0, target - tot)) + '</b></div>'
      + '<div class="v61-note">CAGR ' + (cagr == null ? "—" : pct(cagr)) + ' 기준 예상 도달일 ' + eta + ' · <button type="button" class="v61-linkbtn" id="v61GoalEdit">목표 바꾸기</button></div>');
    var eb = $("v61GoalEdit"); if (eb) eb.onclick = function () {
      MC.ui.confirm("목표 자산(원)을 바꿉니다. 현재: " + wonP(target) + "\\n(확인 후 다음 입력은 헤더의 프롬프트 대신 저장 버튼)", function () {
        var v = Number(window.prompt ? 0 : 0); // 브라우저 prompt 미사용 — 인라인 입력으로 대체
      }, null, "목표 자산 변경");
      var b2 = $("v61GoalEdit"); if (b2) { var inp = document.createElement("input"); inp.type = "number"; inp.className = "v61-inp"; inp.value = String(target); inp.style.width = "120px"; inp.setAttribute("aria-label", "목표 자산 입력"); var ok = document.createElement("button"); ok.type = "button"; ok.className = "v61-btn"; ok.textContent = "저장"; ok.onclick = function () { MC.store.set("money.goal.v61", String(Number(inp.value) || 10000000)); MC.ui.close(); r63(); }; b2.parentElement.appendChild(inp); b2.parentElement.appendChild(ok); }
    };
  }

  /* #64 06:20 예상 vs 07:40 확정 적중률 트래커 (관찰 시작 — 매일 자동 기록) */
  var TRK_KEY = "money.v61.genportTrack";
  function noteTexts() { try { var out = []; ((typeof notesData!=="undefined"?notesData:null) && notesData.notes || []).forEach(function (n) { out.push(String(n.title || "") + " " + String(n.summary || "") + " " + String(n.full_text || "").slice(0, 800)); }); return out.join("\n"); } catch (e) { MC.warn("noteTexts", e); return ""; } }
  function r64() {
    var trk = MC.store.json(TRK_KEY, []) || [];
    var today = new Date().toISOString().slice(0, 10);
    var txt = noteTexts();
    var pm = txt.match(/(?:예상|매수\s*예상)[^\n]{0,80}/); // 06:20 예상 문구
    var cm = txt.match(/(?:확정|매수\s*확정)[^\n]{0,80}/);
    var rec = trk.find(function (x) { return x.date === today; }) || null;
    if (pm || cm) { if (!rec) { rec = { date: today }; trk.unshift(rec); } if (pm) rec.f = pm[0].slice(0, 120); if (cm) rec.c = cm[0].slice(0, 120); trk = trk.slice(0, 20); MC.store.set(TRK_KEY, JSON.stringify(trk)); }
    var hits = trk.filter(function (x) { return x.f && x.c && x.f === x.c; }).length;
    var body = '<div class="v61-note">최근 ' + trk.length + '거래일 기록 · 문구 일치 ' + hits + '건 (기록이 쌓이면 적중률이 자동 계산됩니다)</div>'
      + (trk.length ? '<ul class="v61-list">' + trk.slice(0, 6).map(function (x) { return '<li><b>' + esc(x.date) + '</b> 예상: ' + esc((x.f || "—").slice(0, 46)) + ' / 확정: ' + esc((x.c || "—").slice(0, 46)) + ' ' + (x.f && x.c ? (x.f === x.c ? '<span class="v61-tag up">일치</span>' : '<span class="v61-tag down">불일치</span>') : '') + '</li>'; }).join("") + '</ul>' : "");
    card("v61GpHit", "젠포트 06:20 예상 vs 07:40 확정 적중률", "최근 20거래일", body);
  }

  /* #65 젠포트 매수/매도 괴리율 경보 (목표가 ±1% 근접) */
  function r65() {
    var rows = [];
    try {
      var g = (typeof genportLive!=="undefined"?genportLive:null) || {};
      ["genport", "genport_isa"].forEach(function (k) {
        var gp = g[k] || {}; (gp.holdings || []).forEach(function (h) {
          var nm = h["종목명"] || h.name || ""; var tp = Number(String(h["목표가(원)"] || h.target || "").replace(/[^\d.]/g, "")) || 0; if (!nm || !tp) return;
          var px = priceOf(nm); if (!px) return; var gap = (px - tp) / tp * 100;
          if (Math.abs(gap) <= 1.5) rows.push({ nm: nm, px: px, tp: tp, gap: gap });
        });
      });
    } catch (e) { MC.warn("r65", e); }
    card("v61GapAlert", "젠포트 목표가 괴리율 경보", "±1.5% 근접 종목", rows.length ? '<ul class="v61-list">' + rows.map(function (r) { return '<li><b>' + esc(r.nm) + '</b> 현재 ' + r.px.toLocaleString("ko-KR") + ' · 목표 ' + r.tp.toLocaleString("ko-KR") + ' <span class="v61-tag ' + (Math.abs(r.gap) <= 1 ? "up" : "") + '">' + pct(r.gap) + '</span></li>'; }).join("") + '</ul>' : '<div class="v61-note">목표가 ±1.5% 안에 들어온 종목이 없습니다 · 젠포트 보유 예정 목록에서 자동 감시</div>');
  }

  /* #66 코인젠포트 #3 15·28·38일선 골든/데드크로스 거리 차트 */
  var BTC_MA_KEY = "money.v61.btcma", btcBusy = false;
  function btcCandles() {
    var c = MC.store.json(BTC_MA_KEY, null);
    if (c && c.at && Date.now() - c.at < 10 * 60000 && c.rows && c.rows.length) return Promise.resolve(c.rows);
    if (btcBusy) return Promise.resolve(null); btcBusy = true;
    var fn = (typeof MC.apiFetch === "function") ? MC.apiFetch : fetch;
    return fn("https://www.okx.com/api/v5/market/candles?instId=BTC-USDT&bar=1Dutc&limit=80", { cache: "no-store" }, { timeout: 8000 })
      .then(function (r) { return r.json(); })
      .then(function (j) { var rows = (j && j.data || []).map(function (x) { return { d: new Date(Number(x[0])).toISOString().slice(0, 10), c: Number(x[4]) }; }).reverse(); MC.store.set(BTC_MA_KEY, JSON.stringify({ at: Date.now(), rows: rows })); btcBusy = false; return rows; })
      .catch(function (e) { MC.warn("btc candles", e); btcBusy = false; return null; });
  }
  function r66() {
    btcCandles().then(function (rows) {
      if (!rows || rows.length < 40) { card("v61CoinCross", "코인젠포트 #3 15·28·38선 거리", "BTC 1일봉", '<div class="v61-note">BTC 1일봉(OKX)을 불러오지 못했습니다 — 다음 갱신 때 다시 시도합니다.</div>'); return; }
      var closes = rows.map(function (x) { return x.c; }); var i = closes.length - 1; var px = closes[i];
      var lines = [["15일선", maOf(closes, i, 15)], ["28일선", maOf(closes, i, 28)], ["38일선", maOf(closes, i, 38)]];
      var html = '<table class="v61-table"><thead><tr><th>이평선</th><th class="num">값</th><th class="num">현재가 거리</th><th>상태</th></tr></thead><tbody>' + lines.map(function (x) { var gap = x[1] ? (px - x[1]) / x[1] * 100 : 0; return '<tr><td>' + x[0] + '</td><td class="num">' + x[1].toLocaleString("ko-KR", { maximumFractionDigits: 1 }) + '</td><td class="num ' + cls(gap) + '">' + pct(gap) + '</td><td>' + (gap >= 0 ? '<span class="v61-b ok">위(골든)</span>' : '<span class="v61-b bad">아래(데드)</span>') + '</td></tr>'; }).join("") + '</tbody></table><div class="v61-note">' + esc(rows[i].d) + ' 종가 $' + px.toLocaleString("en-US", { maximumFractionDigits: 1 }) + ' · 15/28/38봉 대칭 게이트(코인젠포트 #3)</div>';
      card("v61CoinCross", "코인젠포트 #3 15·28·38선 거리", "BTC 1일봉", html);
    });
  }

  /* #67 OKX 펀딩비·OI·DVOL 매크로 패널 정돈 */
  function r67() {
    var fd = (typeof FD !== "undefined" && FD) || {}; var okxFeed = window.__okxFeed || null;
    var box = document.querySelector("#spotBoard .sp-macro, #spotBoard .okx-feed-box");
    var txt = box ? box.innerText : "";
    var html = '<table class="v61-table"><thead><tr><th>지표</th><th>값</th></tr></thead><tbody>'
      + '<tr><td>펀딩비 (BTC-SWAP)</td><td>' + esc((okxFeed && okxFeed.funding != null) ? (okxFeed.funding * 100).toFixed(4) + "%" : (txt.match(/펀딩[^\n]{0,24}/) || ["데이터 대기"])[0]) + '</td></tr>'
      + '<tr><td>미결제약정 (OI)</td><td>' + esc((okxFeed && okxFeed.oi != null) ? Number(okxFeed.oi).toLocaleString("ko-KR") : (txt.match(/OI[^\n]{0,24}/) || ["데이터 대기"])[0]) + '</td></tr>'
      + '<tr><td>DVOL 변동성</td><td>' + esc((okxFeed && okxFeed.dvol != null) ? Number(okxFeed.dvol).toFixed(1) : (txt.match(/DVOL[^\n]{0,24}/) || ["데이터 대기"])[0]) + '</td></tr></tbody></table><div class="v61-note">OKX·Deribit 공개 API(MC.apiFetch 8초 타임아웃) · 스포트라이트 카드와 같은 소스</div>';
    card("v61Macro", "OKX 파생 매크로", "펀딩비 · OI · DVOL", html);
  }

  /* #68 리밸런싱 시뮬레이터 매도세·수수료 반영 */
  function r68() {
    try {
      if (typeof rbModel === "function" && !rbModel.__v61) {
        var orig = rbModel;
        var wrapped = function () {
          var m = orig.apply(this, arguments);
          try {
            if (m && Array.isArray(m.plan)) m.plan.forEach(function (p) { if (!p) return; var amt = Number(p.sellAmt != null ? p.sellAmt : (p.sell != null ? p.sell : p.amt)) || 0; if (amt > 0) { p.feeEst = MC.sellFee(1 * amt, 1, "kiwoom", p.name || ""); p.netSell = amt - p.feeEst; } });
          } catch (e) { MC.warn("rb fee", e); }
          return m;
        };
        wrapped.__v61 = true; rbModel = wrapped;
      }
    } catch (e) { MC.warn("r68 wrap", e); }
  }

  /* #69 ISA·연금저축 연간 세액공제/비과세 납입 한도 트래커 */
  function r69() {
    var tr = trades(); var transfers = ((typeof payload!=="undefined"?payload:null) && payload.transfers) || [];
    var y = new Date().getFullYear() + "";
    function sumIn(acctRe) { var s = 0; transfers.forEach(function (t) { var d = String(t.date || ""); if (d.slice(0, 4) !== y) return; if (!(acctRe.test(String(t.account || t.acct || t.source || t.label || "")))) return; if (/입금|transfer|이체/i.test(String(t.type || t.kind || t.dir || "입금"))) s += Math.abs(Number(t.amount_krw != null ? t.amount_krw : (t.amount || t.krw || 0))); }); return s; }
    var tossIn = Number(((latest().toss || {}).principal_in_krw) || 0);
    var isaIn = Math.max(0, Number(((latest().kiwoom_isa || {}).tot_pur_krw) || 0));
    var penLimit = 6000000, isaLimit = 20000000;
    function bar(label, cur, lim, note) { var p = Math.min(100, lim ? cur / lim * 100 : 0); return '<tr><td>' + label + '</td><td class="num">' + wonP(cur) + '</td><td class="num">' + wonP(lim) + '</td><td><div class="v61-prog sm"><i style="width:' + p.toFixed(1) + '%"></i></div>' + p.toFixed(0) + '%</td><td class="v61-note">' + (note || "") + '</td></tr>'; }
    card("v61Limit", "ISA · 연금저축 납입 한도 트래커", y + "년", '<table class="v61-table"><thead><tr><th>제도</th><th class="num">납입</th><th class="num">한도</th><th>진행</th><th></th></tr></thead><tbody>'
      + bar("연금저축 세액공제", tossIn, penLimit, "연 600만 · 900만까지 확대 가능")
      + bar("ISA 비과세 한도", isaIn, isaLimit, "연 2,000만 · 총 1억")
      + '</tbody></table><div class="v61-note">입출금 원장·계좌 투자원금 기준 추정치입니다.</div>');
  }

  /* #70 미래에셋·토스 연금 마지막 캡처 경과일 리마인드 배지 */
  function r70() {
    var L = latest(); var rows = [["미래에셋 웰스테크", L.mirae], ["토스 연금저축", L.toss]].map(function (p) {
      var a = p[1] || {}; var ts = a.price_updated_at || a.updated_at || ((typeof payload!=="undefined"?payload:null) && payload.updated_at) || "";
      var m = String(ts).match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/); var days = m ? Math.floor((Date.now() - new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime()) / 86400000) : null;
      return '<tr><td>' + p[0] + '</td><td>' + esc(String(ts).slice(0, 16) || "기록 없음") + '</td><td>' + (days == null ? "—" : (days >= 3 ? '<span class="v61-b bad">' + days + '일 경과</span>' : '<span class="v61-b ok">' + days + '일</span>')) + '</td></tr>';
    }).join("");
    card("v61Capture", "연금 계좌 캡처 경과일", "미래에셋 · 토스", '<table class="v61-table"><thead><tr><th>계좌</th><th>마지막 캡처</th><th>경과</th></tr></thead><tbody>' + rows + '</tbody></table><div class="v61-note">3일 이상 지나면 캡처를 다시 올려 주세요.</div>');
  }

  /* #71 미수/신용 0원 유지 안전 가드 배지 */
  function r71() {
    var L = latest(); var bad = [];
    ["kiwoom", "kiwoom_isa", "toss", "mirae"].forEach(function (k) { var a = L[k] || {}; var ord = Number(a.ord_alow_krw || 0), d2 = Number(a.d2_deposit_krw || 0); if (ord < 0 || d2 < 0) bad.push(k); });
    card("v61Guard", "미수 · 신용 안전 가드", "0원 유지", bad.length ? '<div class="v61-b bad">주의: 미수/신용 가능 계좌 ' + esc(bad.join(", ")) + '</div>' : '<div class="v61-b ok">미수·신용 없음 — 전 계좌 0원 유지 중</div><div class="v61-note">주문가능금액·D+2 정산예정이 음수인 계좌가 없습니다.</div>');
  }

  function renderAllDeep() {
    [r52, r53, r54, r56, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r69, r70, r71].forEach(function (f) { try { f(); } catch (e) { MC.warn("v61deep " + f.name, e); } });
    try { r68(); } catch (e) { MC.warn("r68", e); }
  }
  function boot() {
    try {
      if (typeof loadDataSeries === "function") loadDataSeries().then(function () { if (typeof payload !== "undefined" && payload && payload.archive && typeof loadDataArchive === "function") loadDataArchive(); });
    } catch (e) { MC.warn("v61 deep series", e); }
    renderAllDeep(); scanAlerts(); watchSheet();
  }
  MC.registerBoot("v61deep", boot, 600);
  var __v61TrN = -1, __v61SnN = -1;
  MC.every("v61deepRefresh", 2500, function () {
    var tn = trades().length, sn = 0;
    try { sn = (payload.snapshots || []).length + (payload.series ? 1 : 0) + (payload.archive ? 1 : 0); } catch (e) { sn = 0; }
    if (tn !== __v61TrN || sn !== __v61SnN) { __v61TrN = tn; __v61SnN = sn; renderAllDeep(); }
    scanAlerts();
  });
  document.addEventListener("money:series", function () { try { renderAllDeep(); } catch (e) { MC.warn("v61deep series", e); } });
  document.addEventListener("money:archive", function () { try { renderAllDeep(); } catch (e) { MC.warn("v61deep archive", e); } });

  /* #83 GitHub 토큰(pikkle) · PC 동기화 헬스 위젯 (deep 로드 시) */
  /* #83 GitHub 토큰(pikkle) · PC 동기화 헬스 위젯 */
  var lastSum = null;
  function fetchSummary() {
    fetch("./kiwoom_live.json?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { lastSum = j; paintHealth(); }).catch(function (e) { MC.warn("health fetch", e); });
  }
  function ageMin(ts) { var m = String(ts || "").match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/); if (!m) return null; return Math.round((Date.now() - new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime()) / 60000); }
  function paintHealth() {
    var view = $("portfolioView"); if (!view) return;
    var el = $("v61Health");
    if (!el) { el = document.createElement("section"); el.className = "panel v61-card"; el.id = "v61Health"; el.innerHTML = '<div class="sec-head"><span class="sec-title">PC 동기화 · GitHub 헬스 <span class="sec-title-k">게이트</span></span></div><div class="v61-body" id="v61HealthBody"></div>'; var h = $("v61DeepHost") || view; h.appendChild(el); }
    var b = $("v61HealthBody"); if (!b) return;
    var kw = lastSum ? ageMin(lastSum.updated_at) : null;
    var gp = null; try { gp = (typeof genportLive !== "undefined" && genportLive) ? ageMin(genportLive.updated_at || genportLive.synced_at) : null; } catch (e) { MC.warn("health gp", e); }
    var isaErr = lastSum && lastSum.kiwoom_isa_error;
    var stale = kw != null && kw > 5;
    var rows = [
      ["키움 PC 동기화", kw == null ? "파일 없음" : (kw <= 5 ? kw + "분 전 정상" : kw + "분 전 지연"), kw != null && kw <= 5],
      ["젠포트 동기화", gp == null ? "—" : (gp <= 30 ? gp + "분 전 정상" : gp + "분 전 지연"), gp != null && gp <= 30],
      ["ISA 조회", isaErr ? "오류: " + String(isaErr).slice(0, 40) : "정상", !isaErr]
    ].map(function (r) { return '<tr><td>' + r[0] + '</td><td class="' + (r[2] ? "c-up" : "c-down") + '">' + esc(r[1]) + '</td></tr>'; }).join("");
    var tip = stale ? '<div class="v61-b bad">수신 지연 — 자동매매 PC에서 kiwoom_sync.bat(또는 통합 .bat)이 돌고 있는지 확인하고, GitHub 토큰(pikkle)이 만료되지 않았는지 점검하세요. 토큰 교체 .bat 실행 후 1분 안에 다시 올라옵니다.</div>' : '<div class="v61-b ok">동기화 정상 — 1분 주기로 kiwoom_live.json 수신 중</div>';
    b.innerHTML = '<table class="v61-table"><tbody>' + rows + '</tbody></table>' + tip + '<div class="v61-note">GitHub 토큰(pikkle) 만료 시 자동매매 PC 동기화가 멈춥니다 · 새 토큰은 PC의 토큰 교체 .bat으로 적용</div>';
  }
  MC.registerBoot("v61health", function () { fetchSummary(); }, 1500);
  MC.every("v61healthPoll", 60000, fetchSummary);

})();

