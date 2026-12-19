/* Money v61 chunk: portfolio (자동 생성 — build_split.py) */
(function (MC) {
MC.__register("portfolio", { wlHydrate: wlHydrate, setChartMode: setChartMode, fmtKrw: fmtKrw, fmtQty: fmtQty, fmtUsd: fmtUsd, fmtPct: fmtPct, fmtAsOf: fmtAsOf, fmtPx: fmtPx, assetVal: assetVal, getVal: getVal, invOf: invOf, invOfAcct: invOfAcct, acctKeyOf: acctKeyOf, periodStat: periodStat, periodBasis: periodBasis, acctNameOf: acctNameOf, basisLineHtml: basisLineHtml, setDeltaPill: setDeltaPill, setBasisLine: setBasisLine, basisSuffix: basisSuffix, avgAssetOf: avgAssetOf, avgAssetOfRows: avgAssetOfRows, pctOf: pctOf, avgAssetLabel: avgAssetLabel, usdKrwRate: usdKrwRate, buildRealizedSeries: buildRealizedSeries, kwDailyRows: kwDailyRows, periodRows: periodRows, metricSeries: metricSeries, qtMinuteCurve: qtMinuteCurve, todayIntradayPoints: todayIntradayPoints, computeMetrics: computeMetrics, avgHoldDays: avgHoldDays, curAssetOf: curAssetOf, winRateOf: winRateOf, scCell: scCell, renderScoreboard: renderScoreboard, renderRiskCard: renderRiskCard, setGroup: setGroup, setMode: setMode, wlPickDate: wlPickDate, noteWhen: noteWhen, nfInline: nfInline, nfIsNumCell: nfIsNumCell, nfTable: nfTable, formatNoteFull: formatNoteFull, bootLastOk: bootLastOk, bootSkeletonShow: bootSkeletonShow, bootSkeletonHide: bootSkeletonHide, bootLastOkSave: bootLastOkSave, netNoticeShow: netNoticeShow, netNoticeHide: netNoticeHide, loadData: loadData, dataArchiveMerge: dataArchiveMerge, loadDataArchive: loadDataArchive, stampMs: stampMs, syncPeriodSummaryNow: syncPeriodSummaryNow, liveStocksOf: liveStocksOf, applyLiveAccount: applyLiveAccount, applyKiwoomLive: applyKiwoomLive, gpNum: gpNum, gpWhenLabel: gpWhenLabel, gpRows: gpRows, gpSumHtml: gpSumHtml, gpGroupHtml: gpGroupHtml, gpStateHtml: gpStateHtml, gpBarHtml: gpBarHtml, gpRowHtml: gpRowHtml, prettyPortName: prettyPortName, gpSetHtml: gpSetHtml, gpPanel: gpPanel, renderGenportPanels: renderGenportPanels, renderCoinGenport: renderCoinGenport, gpCoinPaint: gpCoinPaint, tickFlash: tickFlash, lsSetState: lsSetState, lsUsd: lsUsd, lsApplyTicker: lsApplyTicker, loadOkxMa: loadOkxMa, lsRestOnce: lsRestOnce, lsStartRest: lsStartRest, lsStopRest: lsStopRest, lsScheduleConnect: lsScheduleConnect, lsConnect: lsConnect, lsNoteSync: lsNoteSync, lsTickSync: lsTickSync, lsTickQuote: lsTickQuote, usSessionNow: usSessionNow, qtPaintUsMkt: qtPaintUsMkt, lsClock: lsClock, startMarketStrip: startMarketStrip, lsFlashAfterRender: lsFlashAfterRender, lsResetFlashBaseline: lsResetFlashBaseline, qtNorm: qtNorm, qtNum: qtNum, qtClock: qtClock, qtStatusTxt: qtStatusTxt, qtCodeClean: qtCodeClean, qtBuildMap: qtBuildMap, qtSyncCodes: qtSyncCodes, qtCodeOf: qtCodeOf, qtIsUS: qtIsUS, qtUsOf: qtUsOf, qtFxRate: qtFxRate, qtPxOf: qtPxOf, qtQuoteOf: qtQuoteOf, qtPctOf: qtPctOf, qtPxCodeOf: qtPxCodeOf, feeRateOf: feeRateOf, qtCaptureBase: qtCaptureBase, qtGet: qtGet, qtApply: qtApply, qtInterval: qtInterval, qtPaintStrip: qtPaintStrip, qtRepaint: qtRepaint, qtCodesForCharts: qtCodesForCharts, qtPollQuotes: qtPollQuotes, qtPollCharts: qtPollCharts, qtCycle: qtCycle, qtStart: qtStart, qtSparkSvg: qtSparkSvg, qtRangeHtml: qtRangeHtml, qtFootHtml: qtFootHtml, qtUsDayHtml: qtUsDayHtml, qtDayHtml: qtDayHtml, shortUsName: shortUsName, fdGet: fdGet, fdShortQty: fdShortQty, fdCls: fdCls, fdSupOf: fdSupOf, fdDayLabel: fdDayLabel, hSupHtml: hSupHtml, tradeHM: tradeHM, mergedTradeList: mergedTradeList, startLiveRefresh: startLiveRefresh, okxJson: okxJson, okxContractSize: okxContractSize, okxPosDir: okxPosDir, okxPosLabel: okxPosLabel, okxOpenPositions: okxOpenPositions, okxClockLabel: okxClockLabel, okxMarkPrice: okxMarkPrice, refreshOkxLive: refreshOkxLive, startOkxRefresh: startOkxRefresh, renderOkxLiveNote: renderOkxLiveNote, renderOkxPositions: renderOkxPositions, padStatGrids: padStatGrids, setHeroVal: setHeroVal, neVal: neVal, nwJoin: nwJoin, feeLine: feeLine, acctRowHtml: acctRowHtml, isaStatus: isaStatus, isaErrLine: isaErrLine, isaBadgePaint: isaBadgePaint, setHeroAcct: setHeroAcct, dividendItems: dividendItems, dividendOf: dividendOf, dvPayKey: dvPayKey, todayKey: todayKey, dvDateLabel: dvDateLabel, moHoldList: moHoldList, moVol: moVol, moPace: moPace, moWorstRatio: moWorstRatio, moTreemap: moTreemap, moSetHoldView: moSetHoldView, moRenderHeat: moRenderHeat, moRankPairs: moRankPairs, moRankRows: moRankRows, moRenderRanking: moRenderRanking, moUpdateHoldBar: moUpdateHoldBar, holdSellMap: holdSellMap, holdDayPct: holdDayPct, holdArrange: holdArrange, holdSort: holdSort, assetSplitNow: assetSplitNow, holdingsCashNow: holdingsCashNow, renderAssetSplit: renderAssetSplit, newsBadgeHtml: newsBadgeHtml, setRowsHtml: setRowsHtml, renderAll: renderAll, spotClamp: spotClamp, idxEntryQuery: idxEntryQuery, dashHref: dashHref, syncDashLink: syncDashLink, applyEntryState: applyEntryState, setAcct: setAcct, setPeriod: setPeriod, renderPeriodComparison: renderPeriodComparison, localYmdStr: localYmdStr, shortTsLabel: shortTsLabel, rebasePoints: rebasePoints, mdLabel: mdLabel, setText: setText, applyPeriod: applyPeriod, pickSingleDate: pickSingleDate, pickRange: pickRange, setAxisLabels: setAxisLabels, kstNow: kstNow, ymd: ymd, themeNow: themeNow, themePaint: themePaint, themeToggle: themeToggle, themeStart: themeStart, pwaPaint: pwaPaint, pwaInstall: pwaInstall, pwaStart: pwaStart, swBannerShow: swBannerShow, toast: toast, toastClose: toastClose, alPaintBtn: alPaintBtn, alStart: alStart, alToggle: alToggle, alOnce: alOnce, alScan: alScan, alBtc: alBtc, odoStr: odoStr, odoMarkup: odoMarkup, insStampOf: insStampOf, insDayOf: insDayOf, insPlain: insPlain, insLatestNote: insLatestNote, insMorningNote: insMorningNote, insGenportNote: insGenportNote, insGpPorts: insGpPorts, insPxOf: insPxOf, insNoteCard: insNoteCard, insGapInfo: insGapInfo, insPaintGaps: insPaintGaps, insGpList: insGpList, insGpAmt: insGpAmt, insGpCard: insGpCard, insRender: insRender, insLoadNotes: insLoadNotes, insStart: insStart, insPlace: insPlace, insGpBlockHtml: insGpBlockHtml, insOpen: insOpen, insClose: insClose, odoDigitsOf: odoDigitsOf, odoLoop: odoLoop, shDragStart: shDragStart, ptrStart: ptrStart, toTopGo: toTopGo, mkTzParts: mkTzParts, mkClockTxt: mkClockTxt, mkNextOpen: mkNextOpen, mkKr: mkKr, mkUs: mkUs, mkBtc: mkBtc, mkTick: mkTick, holdGaugeMove: holdGaugeMove, stgWant: stgWant, stgRun: stgRun, leadMvInfo: leadMvInfo, privIsOn: privIsOn, privPaintBtn: privPaintBtn, privStart: privStart, privToggle: privToggle, privApply: privApply, privRestore: privRestore, privWatch: privWatch, palActions: palActions, palScrollTo: palScrollTo, scrollTop0: scrollTop0, palOpen: palOpen, palClose: palClose, palInputChange: palInputChange, palSearch: palSearch, palRowHtml: palRowHtml, palRender: palRender, palHover: palHover, palPick: palPick, palKey: palKey, palHeldOf: palHeldOf, palOpenStock: palOpenStock, uaStart: uaStart, uaOf: uaOf, uaAlertRefs: uaAlertRefs, uaSave: uaSave, uaBoxHtml: uaBoxHtml, uaScan: uaScan, uaPaintBadges: uaPaintBadges, fxPopHide: fxPopHide, fxPopToggle: fxPopToggle, fxPopPaint: fxPopPaint, tkHeldList: tkHeldList, tkQuoteOf: tkQuoteOf, tkPctTxt: tkPctTxt, tkItems: tkItems, tkItemHtml: tkItemHtml, tkPaint: tkPaint, tkOpenTape: tkOpenTape, tkApply: tkApply, tkToggleTape: tkToggleTape, tkStart: tkStart, hpSeries: hpSeries, hpSparkUpdate: hpSparkUpdate, hpSparkDraw: hpSparkDraw, chartReplay: chartReplay, uaNotifState: uaNotifState, uaNotifLabel: uaNotifLabel, uaNotify: uaNotify, uaNotifAsk: uaNotifAsk, xrSetWf: xrSetWf, spotlightStart: spotlightStart, revealStart: revealStart, v14TipShow: v14TipShow, v14TipHide: v14TipHide });
   // 공통 코어(money-core.js)

    /* ── 뮤즈 AI 작업일지 — index.html 에 날짜를 박지 않고 worklog.json 에서 부팅 때 그려 넣는다 ──
       같은 DOM 모양(section.panel[data-wl-date] · .wl-entry · div.wl-growth)으로 넣으므로
       작업일지 읽기 코드(wlOpsSync · buildMuse · wlSections …)는 수정 없이 그대로 동작한다. */
function wlHydrate(wl) {
if (!wl) return;
var host = document.getElementById("wlDaysHost");
if (host) {
host.innerHTML = (wl.days || []).map(function (d) {
return '<section class="panel" data-wl-date="' + d.date + '"' + (d.hidden ? ' style="display:none"' : '') + '>' + d.html + '</section>';
}).join("\n");
}
var gHost = document.getElementById("wlGrowthHost");
if (gHost) gHost.innerHTML = (wl.growth || []).map(function (g) { return g.html; }).join("\n");
var sel = document.getElementById("wlDateSel");
if (sel && wl.options && wl.options.length) {
sel.innerHTML = wl.options.map(function (o) {
return '<option value="' + o.value + '" data-info="' + o.info + '"' + (o.selected ? " selected" : "") + '>' + o.label + '</option>';
}).join("");
}
var info = document.getElementById("wlDateInfo");
if (info && wl.info_default) info.innerHTML = wl.info_default;
}
     // 자산 추이 차트 값 — 총자산(asset) | 순수 투자수익(inv)
function setChartMode(mode) {
chartMode = mode === "inv" ? "inv" : "asset";
document.querySelectorAll("#chartModeSeg .hv-btn").forEach(b => {
const on = b.getAttribute("data-cmode") === chartMode;
b.classList.toggle("is-on", on);
b.setAttribute("aria-selected", on ? "true" : "false");
});
      // 같은 기준으로 처음부터 다시 그린다 — 기간 버튼·날짜 조회 상태는 그대로 둔다.
if (!customRange) { applyPeriod(currentPeriod); return; }
const L = window.__lastChart;
if (L) renderAssetChart(L.points, L.label, L.isIntraday, L.multiDayAxis, L.stat);
}

function fmtKrw(n) { return MC.fmtKrw(n); }
    // 수량 — 미래에셋 미국주식은 0.031952주처럼 소수점 6자리까지 온다. 정수 계좌는 그대로 정수로.
function fmtQty(q) { return MC.fmtQty(q); }
function fmtUsd(n) { return MC.fmtUsd(n); }

function fmtPct(p) { return MC.fmtPct(p); }
    // '2026-12-08 15:31' → '2026. 12. 08 화 15:31' (상단 기준 시각, 시안 B)
function fmtAsOf(s) { return MC.fmtAsOf(s); }
    // 코인 단가·수량: 자릿수를 값 크기에 맞춰 줄인다 ($46,384.32 / $0.0001).
function fmtPx(v, maxSmall) { return MC.fmtPx(v, maxSmall); }

function assetVal(r, acct) {
if (!r) return 0;
const k = ACCT_TOTAL_KEY[acct || currentAcct];
return k ? (Number(r[k]) || 0) : (Number(r.total_krw) || 0);
}
function getVal(d) {
return assetVal(d, currentAcct);
}
    // 순수 투자수익(입출금 제외) — 기준자산·순입금을 뺀 값. 서버가 넣어준 inv 필드를 쓴다.
function invOf(p) {
return invOfAcct(p, currentAcct);
}
function invOfAcct(p, acct) {
if (!p) return 0;
const k = ACCT_INV_KEY[acct];
return k ? (Number(p[k]) || 0) : (Number(p.inv_krw) || 0);
}
function acctKeyOf(acct) {
return ACCT_PERIOD_KEY[acct] || "all";
}
function periodStat(period, acct) {
const p = (payload && payload.period_summary) || {};
const e = p[period] || {};
return e[acctKeyOf(acct || currentAcct)] || null;
}
    // 기간 손익의 '기준 시점'(data.json period_summary[period].from_label)과 그때의 기준 총자산.
    // 전체·키움·OKX 탭 모두 같은 시점을 쓰고, 기준자산 금액만 탭에 맞춰 달라진다.
function periodBasis(period) {
const p = (payload && payload.period_summary) || {};
const e = p[period] || {};
const a = periodStat(period);
return {
label: e.from_label || "",
total: a ? (a.from_total_krw || 0) : 0,
cur: a ? (a.cur_total_krw || 0) : 0,
};
}
function acctNameOf(acct) {
return acct === "kiwoom" ? "키움 일반" : acct === "isa" ? "키움 ISA" : acct === "toss" ? "토스 연금"
: acct === "mirae" ? "미래에셋" : acct === "okx" ? "OKX" : "전체";
}
function basisLineHtml(label, totalKrw, curKrw, extra) {
if (!label) return "기간 기준 시점 기록이 없습니다";
const total = Number(totalKrw || 0).toLocaleString();
const cur = Number(curKrw || 0).toLocaleString();
return `기준 <b>${label}</b> · <b class="u-white-space-nowrap">${total}원</b> <span class="u-white-space-nowrap">→ 현재 ${cur}원</span>${extra || ""}`;
}

    // 히어로 오른쪽 작은 스파크라인 — 최근 기록의 자산 흐름(시안 B).
    // 히어로 손익 배지: 라벨은 작게, 금액은 크게, %는 보조로 — 한 덩어리 문자열 대신 위계를 준다.
function setDeltaPill(pill, cls, label, amount, pct) {
if (!pill) return;
pill.className = "delta-tag " + cls;
      // ISA 조회가 실패해 값이 비어 있을 때 '0원 손익'이라고 단정하지 않는다.
pill.style.display = (currentAcct === "isa" && isaStatus().kind === "error") ? "none" : "";
      // 시안 B: 배지 안에는 금액·수익률만, 기간 이름은 배지 옆 회색 글씨로.
pill.innerHTML = `<b>${escHtml(amount)}</b>` +
(pct != null ? ` <span class="dt-p">${escHtml(pct)}</span>` : "");
const lb = document.getElementById("periodPnlLabel");
if (lb) lb.textContent = label || "";
}

function setBasisLine(html) {
const el = document.getElementById("periodBasis");
if (el) el.innerHTML = html;
}
    // 차트 제목 뒤에 붙는 '기준 시점' 문구.
function basisSuffix(period) {
const b = periodBasis(period);
return b.label ? ` · ${b.label} 기준` : "";
}

    // 수익률(%)은 화면 어디서나 한 가지 산식만 쓴다 — 순수 투자수익 ÷ 기간 평균 총자산.
    // period_summary의 avg_total_krw가 그 값이고, 없을 때만 화면에 그리는 자산들로 평균을 낸다.
    // (배지·차트 요약·마우스 오버·기간별 비교표·직접 조회가 모두 이 함수를 거친다)
function avgAssetOf(period) {
const a = periodStat(period);
if (a && Number.isFinite(a.avg_total_krw) && a.avg_total_krw > 0) return a.avg_total_krw;
return avgAssetOfRows(periodRows(period));
}
function avgAssetOfRows(rows, acct) {
if (!rows || !rows.length) return 0;
const key = acct || currentAcct;
const sum = rows.reduce((s, r) => s + assetVal(r, key), 0);
return sum / rows.length;
}
function pctOf(inv, base) {
return base ? (inv / base) * 100 : 0;
}
function avgAssetLabel(v) {
return Math.round(v).toLocaleString() + "원";
}
function usdKrwRate() {
if (!payload) return 1347;
const o = payload.latest.okx;
return o.total_usd ? (o.total_krw / o.total_usd) : 1347;
}

function buildRealizedSeries(acct) {
if (!payload) return [];
const rate = usdKrwRate();
const map = {};
      // 키움 주식 계좌(일반·ISA)는 일별 실현손익(ka10074) 응답이 우선이고,
      // 비어 있는 날은 체결 기록의 pnl로 메운다.
const stockAccts = [
{ code: "kiwoom", src: "키움", daily: "daily_pnl" },
{ code: "isa", src: "키움ISA", daily: "daily_pnl_isa" },
];
stockAccts.forEach(sa => {
if (acct !== "all" && acct !== sa.code) return;
const pnlDates = new Set();
(payload[sa.daily] || []).forEach(d => {
map[d.date] = (map[d.date] || 0) + d.realized_pl;
pnlDates.add(d.date);
});
(payload.trades || []).filter(t => t.source === sa.src && t.side === "매도" && !pnlDates.has(t.date)).forEach(t => {
map[t.date] = (map[t.date] || 0) + Math.round(t.pnl || 0);
});
});
if (acct === "all" || acct === "okx") {
        // OKX는 숏 청산이 '매수'로도 나오므로 사이드가 아니라 pnl이 있는 주문을 실현으로 본다.
(payload.trades || []).filter(t => t.source === "OKX" && (t.pnl || 0) !== 0).forEach(t => {
const v = acct === "okx" ? (t.pnl || 0) : Math.round((t.pnl || 0) * rate);
map[t.date] = (map[t.date] || 0) + v;
});
}
const dates = Object.keys(map).sort((a, b) => a.localeCompare(b));
let cum = 0;
return dates.map(date => { cum += map[date]; return { date, daily: map[date], cum }; });
}

    // 키움 일별 실현손익: API(ka10074) 값이 비어 있거나 빠진 날은 체결 기록으로 메꿔서 목록이 비지 않게 한다.
    // (실현손익 곡선·차트도 같은 기준을 쓴다)
function kwDailyRows(which) {
const src = which === "isa" ? "키움ISA" : "키움";
const dailyKey = which === "isa" ? "daily_pnl_isa" : "daily_pnl";
const out = {};
const apiDates = {};
((payload && payload[dailyKey]) || []).forEach(d => {
out[d.date] = { date: d.date, buy_amt: d.buy_amt || 0, sell_amt: d.sell_amt || 0, realized_pl: d.realized_pl || 0, fromApi: true };
apiDates[d.date] = true;
});
(payload.trades || []).filter(t => t.source === src).forEach(t => {
if (apiDates[t.date]) return;   // API(ka10074) 값이 있는 날은 그대로 둔다
const row = out[t.date] = out[t.date] || { date: t.date, buy_amt: 0, sell_amt: 0, realized_pl: 0, fromApi: false };
if (t.side === "매수") row.buy_amt += t.amount || 0;
else { row.sell_amt += t.amount || 0; row.realized_pl += Math.round(t.pnl || 0); }
});
return Object.values(out).sort((a, b) => b.date.localeCompare(a.date));
}

    // CAGR·MDD·PF — 순수 투자수익 곡선과 TWR 지수(입출금 제외) 위에서 계산
function periodRows(period) {
const hist = (payload && payload.history) || [];
if (!hist.length) return [];
const e = (payload.period_summary || {})[period];
if (!e || !e.from_value_ts) return hist.slice();
const keyOf = r => r.value_ts || r.ts;
let i = hist.findIndex(r => keyOf(r) === e.from_value_ts);
if (i < 0) i = hist.findIndex(r => keyOf(r) >= e.from_value_ts);
return i >= 0 ? hist.slice(i) : hist.slice();
}

    // MDD는 차트와 같은 시계열(입출금 뺀 순수 투자수익)에서 잰다. '오늘'은 5분 동기화까지 포함.
function metricSeries(period, key) {
const hist = payload.history || [];
const invKey = ACCT_INV_KEY[key] || "inv_krw";
const assetOf = r => assetVal(r, key);
if (period !== "today") return periodRows(period).map(r => ({ inv: r[invKey] || 0, asset: assetOf(r) }));
const today = hist.length ? hist[hist.length - 1].date : null;
const okxNow = (payload.latest.okx && payload.latest.okx.total_krw) || 0;
const okxInvNow = hist.length ? (hist[hist.length - 1].okx_inv_krw || 0) : 0;
const tossNow = (payload.latest.toss && payload.latest.toss.total_est_krw) || 0;
const tossInvNow = hist.length ? (hist[hist.length - 1].toss_inv_krw || 0) : 0;
if (key !== "okx") {
const pts = todayIntradayPoints(today, okxNow, okxInvNow, tossNow, tossInvNow);
if (pts.length >= 2) {
if (key === "all") return pts.map(p => ({ inv: p.inv_krw || 0, asset: p.total_krw || 0 }));
return pts.map(p => ({ inv: p[invKey] || 0, asset: assetOf(p) }));
}
}
return (payload.snapshots || []).filter(s => s.date === today).map(r => ({ inv: r[invKey] || 0, asset: assetOf(r) }));
}

    // 09:00~지금을 1분 단위로 빈틈없이 잇는 장중 자산 곡선.
    //   · 종목: Worker /?charts= 1분봉(네이버, 30초 갱신) 가격 × 보유수량
    //   · 현금: (계좌 총액 − 평가금액)을 그대로 더한다 — 동기화 파일에 이미 반영된 실제 현금
    //   · 마지막 점은 화면의 현재 총자산과 1원까지 같아진다(계좌별 잔차를 상수로 보정)
    //   · 순수 투자수익은 '오늘 요약'의 순수수익에 맞춰 뒤에서 계산한다(호버·타일·배지가 같은 값)
    //   차트가 없는 종목은 현재가를 하루 종일 그은 것으로 본다(없는 분봉을 지어내지 않는다).
function qtMinuteCurve(day, okxNowKrw) {
if (!payload || !day) return [];
if (day !== localYmdStr(Date.now())) return [];        // 오늘 차트에만 쓴다
const chartCodes = Object.keys(QT.charts || {});
if (!chartCodes.length) return [];
const d = new Date();
const endMin = Math.min(1530, d.getHours() * 100 + d.getMinutes());
if (endMin <= 901) return [];
const accts = [
{ key: "kiwoom", totalKey: "kiwoom_krw", invKey: "kw_inv_krw" },
{ key: "kiwoom_isa", totalKey: "kiwoom_isa_krw", invKey: "kw_isa_inv_krw" },
{ key: "toss", totalKey: "toss_krw", invKey: "toss_inv_krw" },
];
      // 계좌별 종목 1분봉 — 분 키는 '0900' 같은 4자리 문자열
let lastChartMin = 0;
const accs = accts.map(a => {
const acc = ((payload.latest || {})[a.key]) || {};
const stocks = (Array.isArray(acc.stocks) ? acc.stocks : []).map(s => {
const code = qtCodeOf(s.name) || qtCodeClean(s.code);
const ch = code ? QT.charts[code] : null;
const px = {};
if (ch && Array.isArray(ch.points)) {
ch.points.forEach(p => {
const mm = String((p && p[0]) || "").replace(/\D/g, "").padStart(4, "0");
const v = Number(p && p[1]);
if (v > 0 && mm >= "0900" && mm <= "1530") {
px[mm] = v;
const n = Number(mm);
if (n > lastChartMin) lastChartMin = n;
}
});
}
return { qty: Number(s.qty) || 0, cur: Number(s.cur) || 0, px, keys: Object.keys(px).sort() };
});
        // 현금성 잔액 = 총액 − 평가금액 (매도비용·세금·예수금 차이까지 품는다)
const cashNet = Number(acc.total_est_krw || 0) - Number(acc.tot_evlt_krw || 0);
return { ...a, stocks, cashNet, now: Number(acc.total_est_krw || 0) };
});
if (!lastChartMin) return [];
const end = Math.min(endMin, lastChartMin);
const mins = [];
for (let hm = 900; hm <= end; hm = (hm % 100 === 59 ? hm + 41 : hm + 1)) mins.push(String(hm).padStart(4, "0"));
if (mins.length < 2) return [];
      // 분별 평가금액 → 계좌 총액
accs.forEach(a => {
const arr = new Array(mins.length).fill(0);
a.stocks.forEach(st => {
if (!st.qty) return;
let k = 0, last = st.keys.length ? st.px[st.keys[0]] : st.cur;
for (let i = 0; i < mins.length; i++) {
while (k < st.keys.length && st.keys[k] <= mins[i]) { last = st.px[st.keys[k]]; k += 1; }
arr[i] += last * st.qty;
}
});
a.arr = arr.map(v => v + a.cashNet);
        // 마지막 점을 지금 총자산에 정확히 붙인다 — 몇 천원 차이로 선 끝이 튀지 않게
const resid = a.now - a.arr[a.arr.length - 1];
if (resid) a.arr = a.arr.map(v => v + resid);
});
      // 순수 투자수익 — '오늘' 요약의 순수수익에 마지막 점을 맞추고, 과거 분은 총자산 차이로 되돌린다.
const ps = (payload.period_summary || {}).today || {};
const baseRow = (typeof periodRows === "function" ? periodRows("today")[0] : null) || null;
accs.forEach(a => {
const st = ps[a.key] || null;
        // ACCT_INV_KEY는 'isa' 키를 쓴다(화면 탭 코드와 원장 코드가 다르다) — 매핑을 거친다.
const invAcct = a.key === "kiwoom_isa" ? "isa" : a.key;
const invBase = baseRow ? invOfAcct(baseRow, invAcct) : 0;
const invLast = st && Number.isFinite(Number(st.inv_return_krw))
? invBase + Number(st.inv_return_krw)
: invBase + (a.arr[a.arr.length - 1] - (baseRow ? assetVal(baseRow, a.key) : 0));
a.invLast = invLast;
a.inv = a.arr.map(v => invLast - (a.arr[a.arr.length - 1] - v));
});
const okxNow = Number.isFinite(Number(okxNowKrw)) ? Number(okxNowKrw) : Number(((payload.latest || {}).okx || {}).total_krw || 0);
const okxStat = ps.okx || null;
const okxInvBase = baseRow ? invOfAcct(baseRow, "okx") : 0;
const okxInv = okxStat && Number.isFinite(Number(okxStat.inv_return_krw)) ? okxInvBase + Number(okxStat.inv_return_krw) : okxInvBase;
return mins.map((mm, i) => {
const hh = mm.slice(0, 2), mi = mm.slice(2);
const o = {
ts: `${day}T${hh}:${mi}:00`, date: day, label: `${hh}:${mi}`,
okx_krw: okxNow, okx_inv_krw: okxInv,
};
let total = okxNow, inv = okxInv;
accs.forEach(a => {
o[a.totalKey] = Math.round(a.arr[i]);
o[a.invKey] = Math.round(a.inv[i]);
total += a.arr[i]; inv += a.inv[i];
});
o.total_krw = Math.round(total);
o.inv_krw = Math.round(inv);
return o;
});
}

    // 오늘 차트는 키움 PC 5분 시계열과 스냅샷을 분 단위로 합쳐 가장 최근 값까지 이어 그린다.
    // (둘 중 한쪽만 쓰면 차트 끝이 몇 시간 전 값에서 멈춰 '현재 자산'과 달라진다)
function todayIntradayPoints(day, okxNowKrw, okxInvNow, tossNowKrw, tossInvNow) {
if (!payload) return [];
      // 1분봉으로 빈틈없는 곡선을 만들 수 있으면 그것이 먼저 — 동기화 공백을 직선으로 메우지 않는다.
const qtPts = qtMinuteCurve(day, okxNowKrw);
if (qtPts.length >= 2) return qtPts;
const map = {};
const slotOf = ts => {
const k = ts.slice(0, 16);
if (!map[k]) map[k] = { ts };
return map[k];
};
(payload.kw_live_series || []).filter(r => r.date === day).forEach(r => {
const ts = String(r.ts || "");
if (!ts) return;
const s = slotOf(ts);
s.kiwoom_krw = r.kiwoom_krw || 0; s.kw_inv_krw = r.kw_inv_krw || 0;
});
(payload.snapshots || []).filter(s => s.date === day).forEach(r => {
const ts = String(r.ts || "");
if (!ts) return;
const s = slotOf(ts);
s.kiwoom_krw = r.kiwoom_krw || 0; s.kw_inv_krw = r.kw_inv_krw || 0;
s.kiwoom_isa_krw = r.kiwoom_isa_krw || 0; s.kw_isa_inv_krw = r.kw_isa_inv_krw || 0;
s.toss_krw = r.toss_krw || 0; s.toss_inv_krw = r.toss_inv_krw || 0;
});
(payload.kw_isa_live_series || []).filter(r => r.date === day).forEach(r => {
const ts = String(r.ts || "");
if (!ts) return;
const s = slotOf(ts);
s.kiwoom_isa_krw = r.kiwoom_isa_krw || 0; s.kw_isa_inv_krw = r.kw_isa_inv_krw || 0;
});
      // 두 계좌의 동기화 시각이 조금 달라도 선이 끊기지 않게, 없는 값은 직전 값으로 이어 쓴다.
let prevKw = null, prevIsa = null;
const keys = Object.keys(map).sort();
return keys.map(k => {
const r = map[k];
if (prevKw === null) prevKw = 0;
const kw = r.kiwoom_krw !== undefined ? r.kiwoom_krw : prevKw;
const isa = r.kiwoom_isa_krw !== undefined ? r.kiwoom_isa_krw : (prevIsa === null ? 0 : prevIsa);
const kwInv = r.kw_inv_krw !== undefined ? r.kw_inv_krw : 0;
const isaInv = r.kw_isa_inv_krw !== undefined ? r.kw_isa_inv_krw : 0;
prevKw = kw; prevIsa = isa;
return {
ts: r.ts, date: day, label: String(r.ts).slice(11, 16),
kiwoom_krw: kw, kiwoom_isa_krw: isa, toss_krw: Number(tossNowKrw) || 0, okx_krw: okxNowKrw,
total_krw: kw + isa + (Number(tossNowKrw) || 0) + okxNowKrw,
kw_inv_krw: kwInv, kw_isa_inv_krw: isaInv, toss_inv_krw: Number(tossInvNow) || 0, okx_inv_krw: okxInvNow,
inv_krw: kwInv + isaInv + (Number(tossInvNow) || 0) + okxInvNow,
};
});
}

function computeMetrics(acct, customStartDate, customEndDate, periodOverride) {
if (!payload) return { cagrStr: "-", mddStr: "-", pfStr: "-", mddSub: "", cagrSub: "" };
const code = acct === "kiwoom_isa" ? "isa" : acct;
const key = acctKeyOf(code);
      // 기간 버튼과 무관하게 특정 기간(예: 매매일지는 항상 전체)으로 계산할 때 쓴다.
const period = periodOverride || currentPeriod;
const twrKey = ACCT_TWR_KEY[code] || "twr_krw";
const twrOf = r => (r && r[twrKey]) || 1;

let rows;
if (customStartDate || customEndDate) {
rows = (payload.history || []).filter(r => (!customStartDate || r.date >= customStartDate) && (!customEndDate || r.date <= customEndDate));
} else {
rows = periodRows(period);
}

      // MDD: 고점 대비 순수 투자수익이 가장 많이 빠진 폭을 그 시점 자산으로 나눠 %로 보여준다.
const invKey = ACCT_INV_KEY[code] || "inv_krw";
const seq = (customStartDate || customEndDate)
? rows.map(r => ({ inv: r[invKey] || 0, asset: assetVal(r, code) }))
: metricSeries(period, code);
let peak = null, peakAsset = 0, mddAmt = 0;
seq.forEach(p => {
if (peak === null || p.inv > peak) { peak = p.inv; peakAsset = p.asset; }
const amt = p.inv - peak;
if (amt < mddAmt) mddAmt = amt;
});
const mddPct = peakAsset ? (mddAmt / peakAsset) * 100 : 0;

      // CAGR은 짧은 기간을 연환산하면 수치가 터무니없이 커지므로 전체(또는 직접 고른 기간)로 계산한다.
let cagrStr = "-", cagrSub = "입출금 제외", cagrPct = null;
const cRows = (customStartDate || customEndDate) ? rows : (payload.history || []);
if (cRows.length >= 2) {
const startRow = cRows[0], endRow = cRows[cRows.length - 1];
const d0 = new Date(startRow.date + "T00:00:00");
const d1 = new Date(endRow.date + "T00:00:00");
const days = Math.max(1, Math.round((d1 - d0) / 86400000));
let totalRet;
if (customStartDate || customEndDate) {
const invGain = invOfAcct(endRow, code) - invOfAcct(startRow, code);
const avg = cRows.reduce((a, r) => a + assetVal(r, code), 0) / cRows.length;
totalRet = avg ? invGain / avg : 0;
} else {
const fullEntry = ((payload.period_summary || {}).all || {})[key] || {};
totalRet = (fullEntry.inv_pct || 0) / 100;
}
if (days < 30) {
          // 30일 미만은 연환산이 의미가 없어 큰 숫자에 일수를 쓰지 않고, 실제 누적 수익률을 보여준다.
cagrStr = fmtPct(totalRet * 100);
cagrPct = totalRet * 100;
cagrSub = `${days}일차 누적 · 30일부터 연환산`;
} else {
const cagr = (1 + totalRet) > 0 ? (Math.pow(1 + totalRet, 365 / days) - 1) * 100 : -100;
cagrStr = fmtPct(cagr);
cagrPct = cagr;
cagrSub = `${days}일 연환산 · 수익 <span class="u-white-space-nowrap">${fmtPct(totalRet * 100)}</span>`;
}
}

      // 손익비(PF)는 선택 기간 안에 실제로 판(매도) 건의 이익/손실 비율로 계산한다.
let grossWin = 0, grossLoss = 0, sold = 0, wonTrades = 0;
const rate = usdKrwRate();
const fromD = rows.length ? rows[0].date : null;
const toD = rows.length ? rows[rows.length - 1].date : null;
const src = ACCT_SOURCE[code] || null;
(payload.trades || []).forEach(t => {
if (!fromD || t.date < fromD || t.date > toD) return;
if (src && t.source !== src) return;
        // Kiwoom은 매도에만 실현손익이 있고, OKX는 포지션 청산이 매수·매도 어느 쪽으로도 나온다.
if (t.source === "OKX" ? !(t.pnl) : t.side !== "매도") return;
const v = (t.source === "OKX") ? (t.pnl || 0) * rate : (t.pnl || 0);
if (!v) return;
sold += 1;
if (v > 0) { grossWin += v; wonTrades += 1; } else grossLoss += Math.abs(v);
});
if (!sold) {
const sums = (payload.symbol_summaries || []).filter(s => !src || s.source === src);
sums.forEach(s => { const v = s.realized_pl || 0; if (v > 0) { grossWin += v; wonTrades += 1; } else if (v < 0) grossLoss += Math.abs(v); });
}
const pf = grossLoss > 0 ? (grossWin / grossLoss).toFixed(2) : (grossWin > 0 ? "∞" : "-");
      // 0.00배는 계산 오류가 아니라 '기간 안에 이익이 난 매도가 한 건도 없다'는 뜻이라 그렇게 적어 준다.
const pfSub = sold
? `기간 매도·청산 ${sold}건 · 이익 ${wonTrades}건`
: `${wonTrades}종목 이익 / 전체 실현손익 기준`;
const pfTxt = (pf === "-" || pf === "∞") ? pf : `${pf}배`;

return {
cagrStr,
cagrSub,
cagrPct,
mddStr: `${mddPct.toFixed(2)}%`,
mddSub: `고점 대비 <span class="u-white-space-nowrap">${fmtKrw(mddAmt)}</span>`,
mddPct: -Math.abs(mddPct),
pfStr: pfTxt,
pfSub,
pfNum: (pf === "-" || pf === "∞") ? null : Number(pf),
};
}

    // 매도분 평균 보유일 — 같은 종목의 매수 잔량을 FIFO로 물려 실제 들고 있던 날짜를 센다.
    // (매도 수량의 가중평균이라 큰 물량을 오래 들고 있었는지까지 드러난다)
function avgHoldDays(acct) {
if (!payload || !Array.isArray(payload.trades)) return { days: null, sold: 0 };
const src = acct === "all" ? null : (ACCT_SOURCE[acct] || null);
const rows = payload.trades.filter(t => t && t.side && (!src || t.source === src));
const sorted = rows.slice().sort((a, b) =>
((a.date || "") + (a.time || "")).localeCompare((b.date || "") + (b.time || "")));
const lots = {};
let qtySum = 0, daySum = 0, sold = 0;
sorted.forEach(t => {
const q = Math.abs(Number(t.qty) || 0);
if (!q || !t.date) return;
if (t.side === "매수") {
(lots[t.symbol] = lots[t.symbol] || []).push({ q, d: t.date });
return;
}
if (t.side !== "매도") return;
sold += 1;
let left = q;
const arr = lots[t.symbol] || [];
while (left > 1e-6 && arr.length) {
const lot = arr[0];
const use = Math.min(left, lot.q);
const d0 = new Date(lot.d + "T00:00:00");
const d1 = new Date(t.date + "T00:00:00");
const gap = Number.isFinite(d0.getTime()) && Number.isFinite(d1.getTime())
? Math.max(0, Math.round((d1 - d0) / 86400000)) : 0;
daySum += use * gap;
qtySum += use;
left -= use;
lot.q -= use;
if (lot.q <= 1e-6) arr.shift();
}
});
return { days: qtySum > 0 ? daySum / qtySum : null, sold };
}

function curAssetOf(acctCode) {
if (!payload) return 0;
const L = payload.latest || {};
const kw = Number(((L.kiwoom || {}).total_est_krw) || 0);
const isa = Number(((L.kiwoom_isa || {}).total_est_krw) || 0);
const toss = Number(((L.toss || {}).total_est_krw) || 0);
const mirae = Number(((L.mirae || {}).total_est_krw) || 0);
const okx = Number(((L.okx || {}).total_krw) || 0);
if (acctCode === "kiwoom") return kw;
if (acctCode === "isa") return isa;
if (acctCode === "toss") return toss;
if (acctCode === "mirae") return mirae;
if (acctCode === "okx") return okx;
return kw + isa + toss + mirae + okx;
}

    // 계좌별 매도 승률 — 매매일지와 같은 산식(종목 요약의 sell_qty>0 · realized_pl≠0).
function winRateOf(acct) {
if (!payload) return null;
const code = acct === "kiwoom_isa" ? "isa" : acct;
if (code !== "all" && !ACCT_SOURCE[code]) return null;
const src = code === "all" ? null : ACCT_SOURCE[code];
const sums = (payload.symbol_summaries || []).filter(s => !src || s.source === src);
const settled = sums.filter(s => Number(s.sell_qty) > 0 && Number(s.realized_pl) !== 0);
if (!settled.length) return null;
const wins = settled.filter(s => Number(s.realized_pl) > 0).length;
return { rate: Math.round((wins / settled.length) * 100), wins, n: settled.length };
}

function scCell(k, label, note, value, cls, sub, grade, open) {
return `<button class="sc-cell${open === k ? " is-on" : ""}" type="button" data-sc="${k}" aria-expanded="${open === k}" aria-controls="scPop">`
+ `<span class="sc-k">${label}<em>${note}</em></span>`
+ `<span class="sc-v ${cls}">${value}</span>`
+ `<span class="sc-s">${sub}</span>`
+ `<span class="sc-badge" data-g="${grade[0]}">${grade[1]}</span></button>`;
}

function renderScoreboard(m) {
const grid = document.getElementById("scGrid");
if (!grid) return;
const w = winRateOf(currentAcct);
const g = { cagr: SC_GRADE.cagr(m.cagrPct), mdd: SC_GRADE.mdd(m.mddPct), win: SC_GRADE.win(w ? w.rate : null), pf: SC_GRADE.pf(m.pfNum) };
const hold = avgHoldDays(currentAcct);
const holdTxt = hold.days == null ? "" : ` · 평균 보유 ${hold.days < 10 ? (Math.round(hold.days * 10) / 10).toFixed(1) : Math.round(hold.days)}일`;
grid.innerHTML = scCell("cagr", "CAGR", "연환산", m.cagrStr, m.cagrStr.startsWith("-") ? "c-down" : m.cagrStr.startsWith("+") ? "c-up" : "", m.cagrSub, g.cagr, scOpen)
+ scCell("mdd", "MDD", "최대낙폭", m.mddStr, "c-down", m.mddSub, g.mdd, scOpen)
+ scCell("win", "매도 승률", "", w ? w.rate + "%" : "—", w && w.rate >= 50 ? "c-up" : "", (w ? w.wins + "/" + w.n + "종목" : "기록 없음") + holdTxt, g.win, scOpen)
+ scCell("pf", "손익비", "PF", m.pfStr, m.pfNum != null && m.pfNum < 1 ? "c-down" : "", m.pfSub, g.pf, scOpen);
setText("scMeta", `${currentAcct === "all" ? "" : acctNameOf(currentAcct) + " · "}전체 기간 · 입출금 제외`);
const pop = document.getElementById("scPop");
if (pop) {
if (!scOpen) { pop.hidden = true; pop.innerHTML = ""; }
else {
const why = SC_WHY[scOpen];
const now = { cagr: m.cagrStr, mdd: m.mddStr, win: w ? w.rate + "%" : "—", pf: m.pfStr }[scOpen];
pop.innerHTML = `<div class="sc-pop-t">${why[0]}<b>${now}</b></div><p>${why[1]}</p>`
+ `<p class="sc-f">산식 · ${why[2]}</p>`
+ `<p class="sc-n">등급(우수·보통·주의)은 절대 기준이 아니라 이 화면이 쓰는 참고 구간입니다. 기간은 전체 · 입출금 제외.</p>`
+ `<button class="sec-link" type="button" onclick="openJournalRanking()">종목별 역대 손익 랭킹 보기 ›</button>`;
pop.hidden = false;
}
}
}
function renderRiskCard() { renderScoreboard(computeMetrics(currentAcct, null, null, "all")); }

function setGroup(grp, btn) {
currentGroup = grp;
document.querySelectorAll(".seg-btn").forEach(b => b.classList.remove("active"));
if (btn) btn.classList.add("active");
document.getElementById("investSubNav").style.display = grp === "invest" ? "flex" : "none";
document.getElementById("opsSubNav").style.display = grp === "ops" ? "flex" : "none";
if (grp === "invest") {
setMode("portfolio", document.querySelector("#investSubNav .pill-btn"));
} else if (grp === "lottery") {
setMode("lottery", null);
} else if (grp === "worklog") {
setMode("worklog", null);
} else {
setMode("notes", document.querySelector("#opsSubNav .pill-btn"));
}
}

function setMode(mode, btn) {
const same = currentMode === mode;
currentMode = mode;
if (btn && btn.parentElement) {
btn.parentElement.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
btn.classList.add("active");
}
document.getElementById("portfolioView").style.display = mode === "portfolio" ? "block" : "none";
document.getElementById("journalView").style.display = mode === "journal" ? "block" : "none";
document.getElementById("lotteryView").style.display = mode === "lottery" ? "block" : "none";
document.getElementById("notesView").style.display = mode === "notes" ? "block" : "none";
document.getElementById("seoView").style.display = mode === "seo" ? "block" : "none";
document.getElementById("worklogView").style.display = mode === "worklog" ? "block" : "none";
      // LIVE 스트립은 투자 뷰(자산 현황·매매일지)에서만 — 다른 탭에서는 숨긴다.
const strip = document.getElementById("liveStrip");
if (strip) strip.style.display = (mode === "portfolio" || mode === "journal") ? "" : "none";
      // 숨은 탭은 그리지 않는다 — 돌아올 때 visibilitychange가 한 번만 그린다.
if (document.hidden) return;
if (mode === "portfolio" && payload) {
        // 같은 탭을 다시 눌렀으면 시세만 맞춘다(비싼 전체 리렌더 생략).
if (same) {
if (typeof wlPoll === "function") wlPoll();
} else {
          // 다른 탭에 있는 동안 쌓인 시세를 반영해 다시 그린다.
stgWant();
renderAll();
if (sheetKey) renderSheet();
if (typeof wlPoll === "function") wlPoll();
}
}
if (mode === "journal" && (!same || !document.getElementById("jCalGrid").childElementCount)) renderJournal();
      /* v61 — 탭을 처음 열 때 그 탭의 화면 조각(view-*.html)과 청크(JS·CSS)를 내려받는다 */
if (mode === "lottery") MC.loadView("lottery").then(function () { loadLottery(); });
if (mode === "notes") MC.loadView("notes").then(function () { loadNotes(); });
if (mode === "seo") MC.loadView("seo").then(function () { loadSeo(); });
if (mode === "worklog") MC.loadView("worklog").then(function () { loadWorklog(); MC.loadChunk("worklog"); });
if (mode === "journal") { try { MC.loadView("journal"); loadDataSeries(); if (payload && payload.archive) loadDataArchive(); } catch (e) { MC.warn("journal series", e); } }
}

    // 방글이 작업일지 날짜 선택 — 선택한 날짜의 기록만 보여준다 (새로고침 없음).
function wlPickDate() {
var sel = document.getElementById("wlDateSel");
if (!sel) return;
var v = sel.value;
document.querySelectorAll("#worklogView [data-wl-date]").forEach(function (el) {
el.style.display = (v === "all" || el.getAttribute("data-wl-date") === v) ? "" : "none";
});
var info = document.getElementById("wlDateInfo");
if (info) {
var opt = sel.options[sel.selectedIndex];
info.textContent = opt ? (opt.getAttribute("data-info") || "") : "";
}
}

    // 메모 시각은 세 가지 표기(date+time / time=YYYY-MM-DD HH:MM / created_at만 / id에 찍힌 날짜)가 섞여 들어온다.
    // 어느 형식이든 "YYYY-MM-DD"와 "HH:MM"으로 펼쳐서 묶음·정렬·표시가 어깨나지 않게 한다.
function noteWhen(n) {
const parse = v => {
const s = String(v || "").trim();
if (s.length >= 16) return { date: s.slice(0, 10), time: s.slice(11, 16) };
if (s.length === 10) return { date: s, time: "" };
return null;
};
let out = null;
if (n.date) {
const d = String(n.date).trim();
const t = String(n.time || "").trim();
const tPart = t.indexOf(" ") >= 0 ? t.split(" ")[1] : t;
out = { date: d.slice(0, 10), time: (tPart || "").slice(0, 5) };
}
if (!out || !out.time) {
const cand = parse(n.time) || parse(n.created_at) || parse(n.ts) || null;
if (cand) out = { date: cand.date, time: cand.time || (out ? out.time : "") };
}
if (!out || !out.date) {
const m = String(n.id || "").match(/(20\d{2})(\d{2})(\d{2})_(\d{2})(\d{2})/);
if (m) out = { date: `${m[1]}-${m[2]}-${m[3]}`, time: `${m[4]}:${m[5]}` };
}
if (!out) return { date: "", time: "", stamp: "" };
return { date: out.date, time: out.time || "", stamp: `${out.date} ${out.time || "00:00"}` };
}

    // 메모 원문의 가벼운 마크다운 — 이스케이프한 뒤에 굵게·코드만 되살린다(HTML 은 통과시키지 않는다).
function nfInline(s) {
return escHtml(s)
.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
.replace(/`([^`]+)`/g, "<code>$1</code>");
}

function nfIsNumCell(s) {
const t = String(s).replace(/<[^>]+>/g, "").trim();
return !!t && (NF_NUM.test(t) || /^\$?[-+−]?[\d,\.]+/.test(t));
}
function nfTable(rows) {
const cols = Math.max.apply(null, rows.map(r => r.length));
const body = rows.map(r => r.concat(new Array(Math.max(0, cols - r.length)).fill("")));
const head = body.shift() || [];
      // 숫자 열 판정 — 값 칸의 60% 이상이 숫자면 오른쪽 정렬·줄바꿈 금지
const numeric = [];
for (let c = 0; c < cols; c++) {
const vals = body.map(r => r[c]).filter(v => String(v).trim());
numeric[c] = vals.length > 0 && vals.filter(nfIsNumCell).length / vals.length >= 0.6;
}
const cell = (v, c, tag) => `<${tag}${numeric[c] ? ' class="num"' : ""}>${nfInline(v)}</${tag}>`;
return `<div class="nf-twrap"><table class="nf-table">`
+ (head.some(h => String(h).trim()) ? `<thead><tr>${head.map((v, c) => cell(v, c, "th")).join("")}</tr></thead>` : "")
+ `<tbody>${body.map(r => `<tr>${r.map((v, c) => cell(v, c, "td")).join("")}</tr>`).join("")}</tbody>`
+ `</table></div>`;
}
function formatNoteFull(text, opt) {
const lines = String(text || "").split("\n").map(l => l.replace(/\s+$/, "")).filter(l => l.trim());
if (!lines.length) return "";
const isRow = l => /^\|.*\|$/.test(l.trim());
const isSep = l => /^\|[\s:|-]+\|$/.test(l.trim());
      // 제목 단계: ##/### 는 소제목, [..]·● 은 큰 제목, 이모지로 시작하는 짧은 줄도 제목으로 본다.
const hLevel = t => {
const m = t.match(/^(#{1,6})\s/);
if (m) return m[1].length;
if (/^\[[^\]]{2,}\]$/.test(t) || /^[●■▶▸◆]\s/.test(t)) return 2;
if (/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF]/u.test(t) && t.length <= 48 && !/[.!?。]$/.test(t)) return 2;
return 0;
};
const isH = t => hLevel(t) > 0;
      // 시트에서는 요약을 콜아웃으로 따로 띄우므로 첫 인사말 단락을 건너뛴다(섹션이 있는 글에서만).
const skipLead = !!(opt && opt.skipLead) && lines.some(isH);
const hTxt = t => t.replace(/^#{1,6}\s+/, "").replace(/^\[|\]$/g, "").replace(/^[●■▶▸◆]\s+/, "");
let html = "", lead = false, seenH = false, list = [];
const flushList = () => {
if (!list.length) return;
html += `<ul class="nf-ul">` + list.map(x => `<li${x.sub ? ' class="is-sub"' : ""}>${x.html}</li>`).join("") + `</ul>`;
list = [];
};
for (let i = 0; i < lines.length; i++) {
const raw = lines[i], t = raw.trim();
if (/^-{3,}$/.test(t)) { flushList(); continue; }        // '---' 구분선은 글자로 찍지 않는다
if (isRow(t)) {
flushList();
const rows = [];
while (i < lines.length && isRow(lines[i].trim())) {
const row = lines[i].trim();
if (!isSep(row)) rows.push(row.slice(1, -1).split("|").map(c => c.trim()));
i += 1;
}
i -= 1;
html += nfTable(rows);
continue;
}
const lvl = hLevel(t);
if (lvl) {
flushList();
const txt = hTxt(t).trim();
if (!txt) continue;
          // 첫 머리글 앞의 한 단락은 '핵심 요약' 콜아웃으로 올린다.
if (lead) { html += `<div class="nf-lead"><span class="nf-lead-k">핵심 요약</span>${lead}</div>`; lead = false; }
html += `<h3 class="nf-h${lvl >= 3 ? " is-sub" : ""}"><span>${nfInline(txt)}</span></h3>`;
seenH = true;
continue;
}
if (/^>\s?/.test(t)) { flushList(); html += `<div class="nf-quote">${nfInline(t.replace(/^>\s?/, ""))}</div>`; continue; }
if (t.startsWith("※")) { flushList(); html += `<div class="nf-foot">${nfInline(t)}</div>`; continue; }
if (/^[-*•]\s+/.test(t)) {
const sub = /^\s{2,}/.test(raw);
const bodyTxt = t.replace(/^[-*•]\s+/, "");
list.push({ sub: sub, html: nfInline(bodyTxt) });
continue;
}
if (t.startsWith("• ") && t.includes(":")) {
flushList();
const body = t.slice(2), idx = body.indexOf(":");
const k = body.slice(0, idx).trim(), v = body.slice(idx + 1).trim();
html += v
? `<div class="nf-kv"><span class="nf-k">${escHtml(k)}</span><span class="nf-v">${nfInline(v)}</span></div>`
: `<div class="nf-kv"><span class="nf-k" style="color:var(--ink);font-weight:500;">${escHtml(k)}</span></div>`;
continue;
}
flushList();
if (!seenH && !lead) {
if (skipLead) continue;
          // 짧은 첫 줄은 제목으로, 문장처럼 긴 첫 줄만 '핵심 요약' 콜아웃으로 올린다.
if (t.length <= 50 && !/[.!?。]$/.test(t)) { html += `<h3 class="nf-h"><span>${nfInline(t)}</span></h3>`; seenH = true; continue; }
lead = nfInline(t); continue;
}
html += `<p class="nf-p">${nfInline(t)}</p>`;
}
flushList();
if (lead) html = `<div class="nf-lead"><span class="nf-lead-k">핵심 요약</span>${lead}</div>` + html;
return html;
}

function bootLastOk() {
try {
const raw = MC.store.get("money.lastok") || "";
const at = raw.split("|")[0] || "";
const m = String(at).match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
return m ? `${m[2]}/${m[3]} ${m[4]}:${m[5]}` : "";
} catch (e) { return ""; }
}
function bootSkeletonShow() {
if (payload || BOOTSK.el) return;
const view = document.getElementById("portfolioView");
if (!view) return;
const el = document.createElement("div");
el.id = "bootSkeleton"; el.className = "boot-sk"; el.setAttribute("aria-busy", "true"); el.setAttribute("aria-label", "불러오는 중");
const cards = Array.from({ length: 3 }, () => '<div class="boot-sk-card"><i class="sk-bar u-width-46-height-10px" ></i><i class="sk-bar u-width-80-height-22px-margin-top" ></i></div>').join("");
const last = bootLastOk();
el.innerHTML = '<div class="boot-sk-note">최신 자산을 불러오는 중…' + (last ? ' <span>마지막 정상 ' + last + '</span>' : '') + '</div>'
+ '<div class="boot-sk-card"><i class="sk-bar u-width-34-height-11px" ></i><i class="sk-bar u-width-58-height-38px-margin-top" ></i>'
+ '<i class="sk-bar u-width-28-height-14px-margin-top" ></i></div>' + cards;
const anchor = document.getElementById("acctTabs");
if (anchor && anchor.parentElement) anchor.insertAdjacentElement("afterend", el); else view.insertBefore(el, view.firstChild);
BOOTSK.el = el;
}
function bootSkeletonHide() {
if (!BOOTSK.el) return;
const el = BOOTSK.el; BOOTSK.el = null;
el.classList.add("is-out");
setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 260);
}
function bootLastOkSave() {
try { if (payload && payload.updated_at) MC.store.set("money.lastok", payload.updated_at + "|" + Date.now()); } catch (e) { MC.warn("tab-portfolio.js:830 bootLastOkSave", e); }
}
function netNoticeShow(msg) {
let el = document.getElementById("netNoticeBar");
if (!el) {
el = document.createElement("div"); el.id = "netNoticeBar"; el.className = "net-notice"; el.setAttribute("role", "status");
const anchor = document.getElementById("acctTabs");
if (anchor && anchor.parentElement) anchor.insertAdjacentElement("afterend", el); else document.getElementById("portfolioView").prepend(el);
}
el.innerHTML = msg;
}
function netNoticeHide() { const el = document.getElementById("netNoticeBar"); if (el) el.remove(); }

async function loadData() {
bootSkeletonShow();
try {
const [res, liveRes, gpRes, tpRes] = await Promise.all([
fetch("./data.json?t=" + Date.now(), { cache: "no-store" }),
fetch("./kiwoom_live_summary.json?t=" + Date.now(), { cache: "no-store" }).catch(() => null),
fetch("./genport_live.json?t=" + Date.now(), { cache: "no-store" }).catch(() => null),
fetch("./target_portfolio.json?t=" + Date.now(), { cache: "no-store" }).catch(() => null),
]);
payload = await res.json();
tossTarget = null;
if (tpRes && tpRes.ok) {
try { tossTarget = await tpRes.json(); } catch (e) { tossTarget = null; }
}
        // 기준 시각 — 폰에서는 아이콘이 설 자리를 내주고, 날짜를 줄여 한 줄에 넣는다.
const asOfEl = document.getElementById("asOf");
if (asOfEl) {
const mm = String(payload.updated_at || "").match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
asOfEl.textContent = (window.innerWidth <= 560 && mm)
? `${mm[2]}.${mm[3]} ${mm[4]}:${mm[5]}`
: fmtAsOf(payload.updated_at);
}

        // 젠포트 오늘 매수·매도 예정 (자동매매 PC 09:00 동기화 파일을 그대로 읽는다)
genportLive = null;
if (gpRes && gpRes.ok) {
try { genportLive = await gpRes.json(); } catch (e) { genportLive = null; }
}

        // 실시간 평가손익: data.json보다 최신인 키움 PC 동기화 파일이 있으면 그 값으로 다시 계산한다.
baseKwStocks = ((payload.latest.kiwoom || {}).stocks || []).map(s => ({ name: s.name, qty: s.qty }));
baseIsaStocks = ((payload.latest.kiwoom_isa || {}).stocks || []).map(s => ({ name: s.name, qty: s.qty }));
liveApplied = null;
if (liveRes && liveRes.ok) {
let kl = null;
try { kl = await liveRes.json(); } catch (e) { kl = null; }
if (kl) applyKiwoomLive(kl);
} else {
          /* v61 #5 — 경량 요약본이 없으면 예전처럼 전체 파일로 폴백 */
try {
const r2 = await fetch("./kiwoom_live.json?t=" + Date.now(), { cache: "no-store" });
if (r2.ok) applyKiwoomLive(await r2.json());
} catch (e) { MC.warn("kiwoom fallback", e); }
}

const series = buildRealizedSeries("all");
const hist = payload.history || [];
const minD = series.length ? series[0].date : (hist[0]?.date || "2026-01-01");
const maxD = hist.length ? hist[hist.length - 1].date : (series[series.length - 1]?.date || "2026-11-23");
["singleDate", "startDate", "endDate"].forEach(id => {
const el = document.getElementById(id);
el.min = minD; el.max = maxD;
el.value = id === "startDate" ? minD : maxD;
});
        // 히어로 숫자와 '기준 → 현재'가 몇 원씩 어긋나지 않게, 지금 계좌 합으로 기간 요약을 다시 계산한다.
syncPeriodSummaryNow();
renderAll();
        // 매매일지는 그 탭을 열 때 setMode가 그린다 — 첫 화면에서 숨은 탭을 미리 그리지 않는다.
if (currentMode === "journal") renderJournal();
startLiveRefresh();
qtStart();   // 종목코드 사전 · 시세 기준값을 잡고 5초 폴링을 시작한다
applyEntryState();   // 대시보드에서 넘어온 계좌·종목 상태 복원(qtStart 뒤 — 종목코드 사전이 준비된 뒤)
bootSkeletonHide();   // 스켈레톤 걷고
bootLastOkSave();     // 마지막 정상 시각 저장(오프라인 안내용)
netNoticeHide();
scheduleSeriesLoad();   // v61 #4 — 차트 카드가 화면에 들어올 때 data-series.json·아카이브를 받는다
} catch (e) {
document.getElementById("chartNote").textContent = "데이터를 불러오지 못했습니다";
bootSkeletonHide();
const lo = bootLastOk();
if (lo) netNoticeShow("데이터를 불러오지 못했습니다 · 마지막 정상 <b>" + lo + "</b> 기준으로 보고 있습니다 — 연결되면 다시 시도합니다.");
}
}
function dataArchiveMerge(arc) {
_mergeSeries(arc);
dataArchiveState = 2;
try { syncPeriodSummaryNow(); } catch (e) { MC.warn("archive summary", e); }
if (currentMode === "portfolio" && !document.hidden) renderAll();
else if (currentMode === "journal") renderJournal();
document.dispatchEvent(new Event("money:archive"));
}
function loadDataArchive() {
if (dataArchiveState || !payload || !payload.archive) return;
dataArchiveState = 1;
fetch("./data-archive.json?t=" + Date.now(), { cache: "no-store" })
.then(r => r.ok ? r.json() : null)
.then(j => { if (j) dataArchiveMerge(j); else dataArchiveState = 0; })
.catch(() => { dataArchiveState = 0; });
}

function stampMs(s) {
const m = String(s || "").match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
return m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime() : 0;
}

    // 실시간 반영 뒤에는 더하기·빼기로 값을 밀지 않고, 지금 실제 자산에서 기간 요약을 다시 계산한다.
    // (반올림이 쌓여 히어로 자산과 '기준 → 현재'가 몇 원씩 어긋나는 것을 막는다)
function syncPeriodSummaryNow() {
if (!payload) return;
const kwNow = Number((payload.latest.kiwoom || {}).total_est_krw || 0);
const isaNow = Number((payload.latest.kiwoom_isa || {}).total_est_krw || 0);
const tossNow = Number((payload.latest.toss || {}).total_est_krw || 0);
const miraeNow = Number((payload.latest.mirae || {}).total_est_krw || 0);
const okxNow = Number((payload.latest.okx || {}).total_krw || 0);
const ps = payload.period_summary || {};
Object.keys(ps).forEach(pk => {
const e = ps[pk] || {};
const now = { all: kwNow + isaNow + tossNow + miraeNow + okxNow, kiwoom: kwNow, kiwoom_isa: isaNow, toss: tossNow, mirae: miraeNow, okx: okxNow };
Object.keys(now).forEach(k => {
const a = e[k];
if (!a) return;
a.cur_total_krw = Math.round(now[k]);
a.asset_change_krw = Math.round(a.cur_total_krw - (a.from_total_krw || 0));
a.inv_return_krw = Math.round(a.asset_change_krw - (a.net_flow_krw || 0));
if (Number.isFinite(a.avg_total_krw) && a.avg_total_krw) a.inv_pct = +((a.inv_return_krw / a.avg_total_krw) * 100).toFixed(2);
});
});
}

function liveStocksOf(k) {
return (k && Array.isArray(k.stocks) ? k.stocks : []).map(s => {
const qty = Number(s.qty || 0), cur = Number(s.cur || 0), avg = Number(s.avg || 0);
return {
...s, qty, cur, avg,
evlt: Number.isFinite(s.evlt) ? s.evlt : Math.round(qty * cur),
pl: Number.isFinite(s.pl) ? s.pl : Math.round((cur - avg) * qty),
rt: Number.isFinite(s.rt) ? s.rt : (avg ? ((cur - avg) / avg) * 100 : 0),
};
});
}

    // 계좌 한 개(일반 5280-4774 또는 ISA 6689-0572)를 동기화 값으로 갈아끼운다.
function applyLiveAccount(accountKey, k) {
const stocks = liveStocksOf(k);
const totEvlt = stocks.reduce((a, s) => a + s.evlt, 0);
const totPur = Number(k.tot_pur_krw || 0) || stocks.reduce((a, s) => a + s.avg * s.qty, 0);
const totPl = Number.isFinite(k.tot_pl_krw) ? k.tot_pl_krw : stocks.reduce((a, s) => a + s.pl, 0);
const totalEst = Number(k.total_est_krw || 0) || (totEvlt + Number(k.d2_deposit_krw || 0));
payload.latest[accountKey] = {
...(payload.latest[accountKey] || {}),
...k,
stocks,
tot_evlt_krw: totEvlt,
tot_pur_krw: totPur,
tot_pl_krw: totPl,
tot_prft_rt: Number.isFinite(k.tot_prft_rt) ? k.tot_prft_rt : (totPur ? (totPl / totPur) * 100 : 0),
total_est_krw: totalEst,
};
return { stocks, totalEst };
}

function applyKiwoomLive(kl) {
if (kl && typeof kl === "object") kwLiveRaw = kl;
lsNoteSync(kl && kl.updated_at);
if (!payload || !kl) return false;
const liveAt = stampMs(kl.updated_at);
const dataAt = stampMs(payload.updated_at);
if (!liveAt) return false;
      // data.json이 이미 같은 시점이거나 더 최신이면 덮어쓰지 않는다.
if (dataAt && liveAt <= dataAt) { liveApplied = null; return false; }

const liveDate = String(kl.updated_at).slice(0, 10);
const last = (payload.history || [])[payload.history.length - 1];
      // 마지막 기록과 같은 날일 때만 반영한다. 날짜가 다르면 기간 손익·기준자산이 어긋나므로
      // data.json이 따라잡을 때까지 기존 화면을 그대로 둔다.
if (!last || String(last.date) !== liveDate) { liveApplied = null; return false; }

const hasIsa = !!kl.kiwoom_isa && Array.isArray(kl.kiwoom_isa.stocks);
      // v50 F1 — 빈 stocks / partial 표시는 '부분 실패'로 보고 직전(data.json) 보유를 지킨다.
      //   단, 현금이 함께 바뀐 진짜 전량 매도는 부분 실패가 아니다(현금 불변일 때만).
const _pKw = (payload.latest || {}).kiwoom || {};
const _pSt = Array.isArray(_pKw.stocks) ? _pKw.stocks : [];
const _lKw = kl.kiwoom || {};
const _lSt = Array.isArray(_lKw.stocks) ? _lKw.stocks : [];
const _cashSame = Math.abs(Number(_lKw.cash_krw || 0) - Number(_pKw.cash_krw || 0)) <= Math.max(1000, Number(_pKw.cash_krw || 0) * 0.001);
const _partialFlag = !!(kl.kiwoom_live_partial_at || kl.partial_at || _pKw.partial_at);
const _kwPartial = !!kl.kiwoom && (_partialFlag || (_lSt.length === 0 && _pSt.length > 0 && _cashSame));
if (_kwPartial) payload.kiwoom_live_partial_at = kl.kiwoom_live_partial_at || kl.partial_at || kl.updated_at || "";
else if (payload.kiwoom_live_partial_at) delete payload.kiwoom_live_partial_at;
const hasKw = !!kl.kiwoom && Array.isArray(kl.kiwoom.stocks) && !_kwPartial;
if (!hasKw && !hasIsa && !_kwPartial) return false;

const isaBefore = Number((payload.latest.kiwoom_isa || {}).total_est_krw || 0);
const kwRes = hasKw ? applyLiveAccount("kiwoom", kl.kiwoom) : null;
const isaRes = hasIsa ? applyLiveAccount("kiwoom_isa", kl.kiwoom_isa) : null;

const totalEst = Number((payload.latest.kiwoom || {}).total_est_krw || 0);
const isaEst = Number((payload.latest.kiwoom_isa || {}).total_est_krw || 0);
const tossEst = Number((payload.latest.toss || {}).total_est_krw || 0);
const okxKrw = Number((payload.latest.okx || {}).total_krw || 0);
const newAll = totalEst + isaEst + tossEst + okxKrw;

      // ISA가 data.json에서는 0인데 동기화에 처음 나타났다면 그 돈은 대부분 '계좌로 들어온 입금'이다.
      // 입금으로 잡아 두지 않으면 화면이 그 금액을 하루 수익으로 보여 준다.
if (isaRes && isaBefore === 0 && isaEst > 0) {
last.kw_isa_net_flow_krw = Math.round(Number(last.kw_isa_net_flow_krw || 0) + isaEst);
}

      // 기간 요약의 현재 자산·자산 변화·순수 투자수익은 실제 자산에서 다시 계산한다.
syncPeriodSummaryNow();
if (payload.period_summary && payload.period_summary.today) {
const td = payload.period_summary.today;
const kwRow = Array.isArray(kl.daily_pnl) ? kl.daily_pnl.find(d => d && d.date === liveDate) : null;
const isaRow = Array.isArray(kl.daily_pnl_isa) ? kl.daily_pnl_isa.find(d => d && d.date === liveDate) : null;
if (kwRow && td.kiwoom) td.kiwoom.realized_krw = Math.round(Number(kwRow.realized_pl || 0));
if (isaRow && td.kiwoom_isa) td.kiwoom_isa.realized_krw = Math.round(Number(isaRow.realized_pl || 0));
if (td.all) td.all.realized_krw = Math.round(Number((td.kiwoom || {}).realized_krw || 0) + Number((td.kiwoom_isa || {}).realized_krw || 0) + Number((td.okx || {}).realized_krw || 0));
}

      // 마지막 기록(오늘)과 오늘 차트의 끝점도 같은 값으로 맞춘다.
if (last) {
const basisKw = Number((payload.basis || {}).kiwoom_krw || 0);
const kwNet = Number(last.kw_net_flow_krw || 0);
const isaNet = Number(last.kw_isa_net_flow_krw || 0);
last.kiwoom_krw = totalEst;
last.kiwoom_isa_krw = isaEst;
last.toss_krw = tossEst;
last.okx_krw = okxKrw;
last.total_krw = newAll;
last.kw_inv_krw = totalEst - basisKw - kwNet;
last.kw_isa_inv_krw = isaEst - isaNet;
last.toss_inv_krw = Number(last.toss_inv_krw || 0);
last.okx_inv_krw = Number(last.okx_inv_krw || 0);
last.inv_krw = last.kw_inv_krw + last.kw_isa_inv_krw + last.toss_inv_krw + last.okx_inv_krw;
last.net_flow_krw = kwNet + isaNet + Number(last.toss_net_flow_krw || 0) + Number(last.okx_net_flow_krw || 0);
const hm = String(kl.updated_at).slice(11, 16);
const iso = `${liveDate}T${hm}:00+09:00`;
const pushSeries = (arrKey, row) => {
if (!Array.isArray(payload[arrKey])) payload[arrKey] = [];
const series = payload[arrKey].filter(r => r.date !== liveDate || String(r.ts || "") <= iso);
if (!series.some(r => r.ts === iso)) series.push(row);
payload[arrKey] = series.sort((a, b) => String(a.ts || "").localeCompare(String(b.ts || "")));
};
pushSeries("kw_live_series", { ts: iso, date: liveDate, label: hm, kiwoom_krw: totalEst, kw_inv_krw: last.kw_inv_krw });
if (isaEst > 0 || isaRes) {
pushSeries("kw_isa_live_series", { ts: iso, date: liveDate, label: hm, kiwoom_isa_krw: isaEst, kw_isa_inv_krw: last.kw_isa_inv_krw });
}
}

      // 보유 수량이 바뀌었는지(일반·ISA 모두)
const qtyDiff = (base, stocks) => {
if (!base) return false;
return stocks.some(s => {
const o = base.find(x => x.name === s.name);
return !o || Number(o.qty) !== Number(s.qty);
}) || base.some(o => !stocks.find(s => s.name === o.name));
};
let qtyChanged = false;
if (kwRes) qtyChanged = qtyChanged || qtyDiff(baseKwStocks, kwRes.stocks);
if (isaRes) qtyChanged = qtyChanged || qtyDiff(baseIsaStocks, isaRes.stocks);

      // 오늘 체결(일반·ISA)도 live 파일이 더 최신이면 합친다(같은 id는 한 번만).
const mergeTrades = list => {
if (!Array.isArray(list) || !list.length) return;
const ids = new Set((payload.trades || []).map(t => t.id));
const extra = list.filter(t => t.id && !ids.has(t.id));
if (extra.length) {
payload.trades = [...extra, ...(payload.trades || [])].sort((x, y) =>
(String(y.date) + String(y.time)).localeCompare(String(x.date) + String(x.time)));
}
};
mergeTrades(kl.trades);
mergeTrades(kl.trades_isa);

      // 매매일지의 '보유 수량'도 이 동기화 값을 쓴다 — data.json의 보유 수량은 몇 시간 늦다.
const syncHold = (src, stocks) => {
(payload.symbol_summaries || []).forEach(s => {
if (s.source !== src) return;
const live = stocks.find(x => x.name === s.symbol);
s.holding_qty = live ? live.qty : 0;
if (live) {
s.unrealized_pl = live.pl;
s.unrealized_rt = live.rt;
s.holding_live = true;
}
});
};
if (kwRes) syncHold("키움", kwRes.stocks);
if (isaRes) syncHold("키움ISA", isaRes.stocks);

liveApplied = { at: kl.updated_at, label: String(kl.updated_at).slice(11, 16), qtyChanged, isa: hasIsa };
return true;
}

function gpNum(v) {
if (v === null || v === undefined || v === "") return null;
const n = Number(String(v).replace(/[^0-9.\-]/g, ""));
return Number.isFinite(n) ? n : null;
}

function gpWhenLabel(s) {
const m = String(s || "").match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
return m ? `${m[2]}/${m[3]} ${m[4]}:${m[5]}` : "";
}

    // buy_targets·sell_targets는 [머리글, ...행] 모양의 2차원 배열로 온다(객체 배열이 와도 받아 준다).
function gpRows(port, key) {
const raw = port && Array.isArray(port[key]) ? port[key] : [];
if (!raw.length) return [];
const isObj = raw.every(r => r && typeof r === "object" && !Array.isArray(r));
const idx = isObj ? [] : (raw[0] || []).map(h => String(h).replace(/\s+/g, ""));
const pick = (row, cols) => {
if (isObj) {
const keys = Object.keys(row);
for (const c of cols) {
const k = keys.find(k => k === c) || keys.find(k => k.indexOf(c) >= 0);
if (k && row[k] !== "" && row[k] !== null && row[k] !== undefined) return row[k];
}
return "";
}
for (const c of cols) {
const i = idx.findIndex(h => h.indexOf(c) >= 0);
if (i >= 0 && row[i] !== "" && row[i] !== null && row[i] !== undefined) return row[i];
}
return "";
};
const COL = {
name: ["코인명", "종목명", "name"], code: ["종목코드", "code"], qty: ["수량", "qty"],
avg: ["매수가격", "매수가", "avg"], target: ["목표가", "target"], stop: ["손절가", "stop"],
weight: ["비중", "weight"], buyDate: ["매수일", "buy_date"], rate: ["수익률", "rate"],
reason: ["사유", "reason"], maxHold: ["최대보유일", "max_hold"],
};
const body = isObj ? raw : raw.slice(1);
return body.map(row => {
const o = {};
Object.keys(COL).forEach(k => { o[k] = pick(row, COL[k]); });
const name = String(o.name || "").trim();
if (!name || name === "종목명") return null;
return {
name,
code: String(o.code || "").replace(/^A(?=\d)/, ""),
qty: gpNum(o.qty), avg: gpNum(o.avg), target: gpNum(o.target),
stop: gpNum(o.stop), weight: gpNum(o.weight), buyDate: String(o.buyDate || ""), rate: gpNum(o.rate),
reason: String(o.reason || "").trim(), maxHold: String(o.maxHold || ""),
};
}).filter(Boolean);
}

    // 매수/매도 건수 두 칸 — 이 패널에서 가장 먼저 읽히는 숫자
function gpSumHtml(nBuy, nSell) {
return `<div class="gp-sum">
        <div class="gp-sum-cell"><span class="gp-sum-k">매수 예정</span><span class="gp-sum-n ${nBuy ? "buy" : "is-zero"}">${nBuy}</span></div>
        <div class="gp-sum-cell"><span class="gp-sum-k">매도 예정</span><span class="gp-sum-n ${nSell ? "sell" : "is-zero"}">${nSell}</span></div>
      </div>`;
}
function gpGroupHtml(key, label, list, warn) {
return `<div class="gp-group">
        <div class="gp-group-head"><span class="gp-group-k ${key}">${label}</span><span class="gp-group-n">${list.length}종목</span></div>
        ${list.length ? list.map(r => gpRowHtml(r, key, warn)).join("") : `<div class="gp-none">예정 없음</div>`}
      </div>`;
}

function gpStateHtml(main, sub) {
return `<div class="gp-state"><div class="gp-state-main">${main}</div>${sub ? `<div class="gp-state-sub">${sub}</div>` : ""}</div>`;
}

    // 목표·손절(또는 기준가·목표가) 사이에서 지금 가격이 어디에 있는지 4px 막대 하나로 본다.
    // 양 끝이 무엇인지는 바로 옆 글자가 이미 말하고 있으므로 막대에는 숫자를 넣지 않는다.
function gpBarHtml(lo, hi, px) {
if (!(lo > 0) || !(hi > lo) || !(px > 0)) return "";
const pos = Math.max(0, Math.min(100, ((px - lo) / (hi - lo)) * 100));
return `<div class="gp-bar" role="img" aria-label="구간의 ${pos.toFixed(0)}% 지점"><i style="width:${pos.toFixed(2)}%"></i><b style="left:${Math.max(1.5, Math.min(98.5, pos)).toFixed(2)}%"></b></div>`;
}

function gpRowHtml(r, side, warn) {
const today = localYmdStr(Date.now());
const bd = String(r.buyDate || "").replace(/\./g, "-");
const sub = [];
let badge = "";
let bar = "";
      // 실시간 현재가 — 주식 앱을 켜지 않아도 젠포트 타점에 얼마나 가까운지 바로 보이게.
const q = r.code ? qtQuoteOf(r.code) : null;
const px = q && Number(q.price) > 0 ? Number(q.price) : (r.code ? qtPxCodeOf(r.name) : 0);
const pct = q && Number.isFinite(Number(q.pct)) ? Number(q.pct) : null;
if (px > 0) {
const pctTxt = pct == null ? "" : ` <i class="gp-live-pct ${pct > 0 ? "up" : pct < 0 ? "down" : "flat"}">${pct > 0 ? "+" : ""}${pct.toFixed(2)}%</i>`;
sub.push(`현재 <b class="gp-live-px">${px.toLocaleString()}원</b>${pctTxt}`);
}
      // 매수 예정 — 지금 기준가에 붙어 있으면 체결 권역, 위로 달아났으면 더 비싸게 사는 자리다.
if (side === "buy" && px > 0 && r.avg != null && r.avg > 0) {
const gap = (px / r.avg - 1) * 100;
badge = Math.abs(gap) < 0.5
? `<span class="gp-badge">체결 권역</span>`
: gap < 0 ? `<span class="gp-badge is-under">기준가 아래 ${gap.toFixed(1)}%</span>`
: `<span class="gp-badge is-over">기준가 상회 +${gap.toFixed(1)}%</span>`;
if (r.target != null && r.target > r.avg) bar = gpBarHtml(r.avg, r.target, px);
}
      // 보유 — 목표·손절 사이에서 지금 어디인지, 남은 보유일이 며칠인지.
if (side === "hold" && px > 0) {
const rt = r.avg > 0 ? (px / r.avg - 1) * 100 : null;
if (rt != null) sub.push(`평단 대비 <b class="gp-gap ${rt >= 0 ? "up" : "down"}">${rt > 0 ? "+" : ""}${rt.toFixed(1)}%</b>`);
if (r.target != null && r.target > 0) bar = gpBarHtml(r.stop != null && r.stop > 0 && r.stop < r.target ? r.stop : (r.avg || 0), r.target, px);
}
if (/^\d{4}-\d{2}-\d{2}$/.test(bd) && bd !== today) sub.push(`${bd.slice(5, 7)}/${bd.slice(8, 10)} 매수`);
if (r.weight != null) sub.push(`비중 <b>${r.weight}%</b>`);
else if (r.avg != null) sub.push(`단가 <b>${r.avg.toLocaleString()}원</b>`);
if (side !== "hold" && r.rate != null) sub.push(`수익 <b>${r.rate > 0 ? "+" : ""}${r.rate}%</b>`);
else if (side === "hold" && px <= 0 && r.rate != null) sub.push(`수익 <b>${r.rate > 0 ? "+" : ""}${r.rate}%</b>`);
      // 목표·손절까지 거리 — 도달률(%)이 이 패널에서 가장 자주 보는 숫자다.
const hasT = r.target != null && r.target > 0;
const hasS = r.stop != null && r.stop > 0;
const gpGapTxt = v => (px > 0 && v > 0) ? ((v - px) / px) * 100 : null;
if (hasT) {
const g = gpGapTxt(r.target);
sub.push(side === "hold" && g != null
? `목표까지 <b class="gp-gap up">${g > 0 ? "+" : ""}${g.toFixed(1)}%</b>`
: `목표 <b>${r.target.toLocaleString()}원</b>${g == null ? "" : ` <i class="gp-live-pct ${g >= 0 ? "up" : "down"}">(${g > 0 ? "+" : ""}${g.toFixed(1)}%)</i>`}`);
}
if (hasS) {
const g = gpGapTxt(r.stop);
sub.push(side === "hold" && g != null
? `손절까지 <b class="gp-gap down">${g.toFixed(1)}%</b>`
: `손절 <b>${r.stop.toLocaleString()}원</b>`);
}
      // 젠포트가 목표·손절을 아예 안 준 경우(ETF 장기 보유)는 두 번 쓰지 않고 한 번만 적는다.
if (side === "hold" && !hasT && !hasS) sub.push(`목표·손절 <b>미설정</b>`);
      // 최대보유일 — 0일이면 오늘이 마지막 날이다. 1년이 넘으면 년/일로 끊어 읽는다.
const mh = String(r.maxHold || "").replace(/\./g, "-");
if (side === "hold" && /^\d{4}-\d{2}-\d{2}$/.test(mh)) {
const days = Math.round((Date.parse(mh + "T00:00:00") - Date.parse(today + "T00:00:00")) / 86400000);
const rest = days >= 365 ? `${Math.floor(days / 365)}년 ${(days % 365).toLocaleString()}일` : `${days.toLocaleString()}일`;
if (Number.isFinite(days)) sub.push(days > 0 ? `잔여 <b>${rest}</b>` : days === 0 ? `<b class="gp-gap up">오늘 만기</b>` : `<b class="gp-gap down">${(-days).toLocaleString()}일 경과</b>`);
}
const qty = r.qty != null ? `${r.qty.toLocaleString()}주` : "";
const amt = (r.qty != null && r.avg != null) ? Math.round(r.qty * r.avg) : null;
const label = side === "buy" ? "매수" : (side === "sell" ? "매도" : "보유");
return `<div class="gp-row">
        <span class="tag ${side}${warn ? " is-warn" : ""}">${label}</span>
        <div class="gp-main">
          <div class="gp-row-top">
            <span class="gp-name">${escHtml(r.name)}${r.code ? `<span class="gp-code">${escHtml(r.code)}</span>` : ""}${badge}${warn ? ` <span class="badge" style="color:var(--warn);border-color:#E7D9B8;background:#FBF4E4;">확인 필요</span>` : ""}</span>
            ${qty ? `<span class="gp-qty">${qty}</span>` : ""}
          </div>
          ${sub.length ? `<div class="gp-row-sub">${sub.map(t => `<span class="gp-seg">${t}</span>`).join(` <span class="gp-sep">·</span> `)}</div>` : ""}
          ${bar}
        </div>
        <span class="gp-amt">${amt != null ? amt.toLocaleString() + "원" : (r.weight != null ? r.weight + "%" : "")}</span>
      </div>`;
}

    // 한 계좌(키움 일반·ISA)의 젠포트 예정을 그린다. 자료가 없거나 오늘 것이 아니어도
    // 깨지지 않고 “PC 동기화 대기 / 오늘 예정 없음”으로 끝낸다.
    // 젠포트가 주는 포트 이름은 띄어쓰기가 빠져 있다("1.돈터치", "자산배분_isa").
    // 이름을 바꾸지 않고 보이는 글자만 다듬는다 — 번호 뒤 한 칸, 밑줄은 공백으로.
function prettyPortName(s) {
return String(s || "")
.replace(/_/g, " ")
.replace(/^(\d+)\.(?=\S)/, "$1. ")
.replace(/\s{2,}/g, " ")
.trim();
}
function gpSetHtml(el, html) {
if (!el) return;
      // 같은 HTML이면 다시 그리지 않는다 — 5초 틱마다 통째로 갈아 끼우면
      // 복사 버튼이 잠깐 사라져 카드 높이가 230px씩 줄었다 늘어난다(화면 들썩임).
if (el.childElementCount && el.__gpHtml === html) return;
el.__gpHtml = html;
el.innerHTML = html;
}
function gpPanel(portKey, fallbackName, metaEl, portEl, rowsEl) {
if (!metaEl || !rowsEl) return { buy: 0, sell: 0 };
const when = gpWhenLabel(genportLive && genportLive.updated_at);
const isToday = !!when && String(genportLive.updated_at).slice(0, 10) === localYmdStr(Date.now());
metaEl.className = "gp-sync" + (isToday ? "" : " is-stale");
gpSetHtml(metaEl, `<i></i>${when ? escHtml(when) + " 동기화" : "동기화 전"}`);
if (!genportLive) {
portEl.textContent = fallbackName;
gpSetHtml(rowsEl, gpStateHtml("PC 동기화 대기", "자동매매 PC가 genport_live.json을 올리면 오늘 예정 종목이 표시됩니다"));
return { buy: 0, sell: 0 };
}
const port = genportLive[portKey];
const portName = prettyPortName((port && port.port_name) ? String(port.port_name) : fallbackName);
portEl.textContent = portName;
if (!port) {
gpSetHtml(rowsEl, gpStateHtml("PC 동기화 대기", `${escHtml(portName)} 자료가 아직 없습니다${when ? ` · 마지막 동기화 ${escHtml(when)}` : ""}`));
return { buy: 0, sell: 0 };
}
if (port.ok === false) {
gpSetHtml(rowsEl, gpStateHtml("젠포트 동기화 실패", `${port.error ? escHtml(String(port.error)) : "사유 미기록"}${when ? ` · ${escHtml(when)}` : ""}`));
return { buy: 0, sell: 0 };
}
const buys = gpRows(port, "buy_targets");
const sells = gpRows(port, "sell_targets");
const holds = gpRows(port, "holdings");
      // 젠포트의 매수·매도 대상은 '오늘'이 아니라 다음 거래일 기준으로 뜬다. 날짜를 붙여 오해를 없앤다.
const md = iso => { const m = String(iso || "").replace(/\./g, "-").match(/^\d{4}-(\d{2})-(\d{2})$/); return m ? `${Number(m[1])}/${m[2]}` : ""; };
const basis = md(port.target_date);
const hBasis = md(port.holdings_date);
      // 매수·매도 목록이 통째로 같으면 두 탭을 구분하지 못하고 같은 표를 두 번 긁은 것이다.
      // 조용히 같은 값을 매수·매도 양쪽에 보여 주는 대신, 매도 쪽에 '확인 필요'를 남긴다.
const sig = r => `${r.name}|${r.qty == null ? "" : r.qty}`;
const dup = buys.length > 0 && buys.length === sells.length &&
buys.map(sig).sort().join(",") === sells.map(sig).sort().join(",");
if (!buys.length && !sells.length) {
        // 젠포트 화면에는 '매수 있음'이라고 떠 있는데 표가 비어 오면, 0건으로 단정하지 않고 수집기 문제로 알린다.
const sumTxt = String(port.summary_text || "");
const hint = /매수\s*있음/.test(sumTxt) ? "매수" : (/매도\s*있음/.test(sumTxt) ? "매도" : "");
if (hint) {
gpSetHtml(rowsEl, `<div class="gp-empty">젠포트 화면에 '${hint} 있음' 표시는 있는데 ${hint} 표가 비어 있습니다</div>` +
            `<div class="gp-note">수집기(genport_sync.ps1)가 매매종목 표를 읽지 못했을 수 있습니다 — PC 쪽 확인이 필요합니다.</div>`);
return { buy: 0, sell: 0, dup, unread: true };
}
gpSetHtml(rowsEl, `<div class="gp-empty">${basis ? basis + " " : ""}예정된 매수·매도 없음</div>` + (holds.length ? gpGroupHtml("hold", `보유${hBasis ? " · " + hBasis : ""}`, holds, false) : ""));
return { buy: 0, sell: 0, dup };
}
gpSetHtml(rowsEl,
(isToday ? "" : gpStateHtml("오늘 자료가 아직 없습니다", `마지막 동기화 ${escHtml(when)} 기준으로 보여 줍니다`)) +
(buys.length ? gpGroupHtml("buy", `매수${basis ? " · " + basis : ""}`, buys, false) : "") +
(sells.length ? gpGroupHtml("sell", `매도${basis ? " · " + basis : ""}`, sells, dup) : "") +
(holds.length ? gpGroupHtml("hold", `보유${hBasis ? " · " + hBasis : ""}`, holds, false) : "") +
(dup ? `<div class="gp-note">매수·매도 목록이 같습니다 — 수집기가 두 탭을 구분하지 못한 것으로 보입니다. 매도 쪽 숫자는 확인이 필요합니다.</div>` : ""));
return { buy: buys.length, sell: sells.length, dup };
}

function renderGenportPanels() {
const a = gpPanel("genport", "1. 돈터치 v2.9 no etf",
document.getElementById("kwGenportMeta"), document.getElementById("kwGenportPort"), document.getElementById("kwGenportRows"));
const b = gpPanel("genport_isa", "3. 자산배분 isa v0.5",
document.getElementById("isaGenportMeta"), document.getElementById("isaGenportPort"), document.getElementById("isaGenportRows"));
const c = renderCoinGenport();
gpCoinPaint(true);
const sumEl = document.getElementById("gpSummary");
if (sumEl) {
const anyData = genportLive && genportLive.genport;
gpSetHtml(sumEl, anyData ? gpSumHtml(a.buy + b.buy + c.buy, a.sell + b.sell + c.sell) : "");
}
const meta = document.getElementById("gpCardMeta");
if (meta) {
const when = gpWhenLabel(genportLive && genportLive.updated_at);
        // 폰에서는 제목과 시각이 한 줄에 눌리므로 시각을 빼고 계좌 수만 남긴다.
const narrow = window.innerWidth <= 640;
meta.textContent = when ? (narrow ? "3계좌" : `3계좌 · ${when} 동기화`) : (narrow ? "3계좌" : "3계좌 · 동기화 전");
}
      // 복사 버튼을 같은 렌더 안에서 붙인다. 예전에는 렌더 90ms 뒤에 붙였는데,
      // 그 사이 행이 버튼 없는 상태로 페인트되면서 카드가 230px 줄었다 늘어 5초마다 화면이 들썩였다(CLS).
try { if (window.V17 && V17.genportCopy) V17.genportCopy(); } catch (e) { MC.warn("tab-portfolio.js:1378 renderGenportPanels", e); }
}
   // 코인젠포트가 지금 들고 있는 코인 수 — 게이트 문구를 매수/보유/청산으로 가른다
function renderCoinGenport() {
const listEl = document.getElementById("cnGenportList");
const portEl = document.getElementById("cnGenportPort");
const metaEl = document.getElementById("cnGenportMeta");
if (!listEl) return { buy: 0, sell: 0 };
const when = gpWhenLabel(genportLive && genportLive.updated_at);
const isToday = !!when && String(genportLive.updated_at).slice(0, 10) === localYmdStr(Date.now());
if (metaEl) {
metaEl.className = "gp-sync" + (isToday ? "" : " is-stale");
gpSetHtml(metaEl, `<i></i>${when ? escHtml(when) + " 동기화" : "동기화 전"}`);
}
const port = genportLive && genportLive.coingenport ? genportLive.coingenport : null;
CN_HOLD = 0;
if (portEl) {
        // 수집기가 남긴 포트 라벨("CA214156 터틀오리_초기버전#3")에서 ID를 떼고 이름만 남긴다.
const lab = (port && port.port_id) ? String(port.port_label || "").replace(port.port_id, "").trim() : "";
portEl.textContent = lab || (port && port.port_name ? prettyPortName(port.port_name) + " #3" : "터틀오리_초기버전#3");
}
if (!port) {
gpSetHtml(listEl, `<div class="gp-none">코인젠포트 자료가 아직 없습니다</div>`);
return { buy: 0, sell: 0 };
}
const buys = gpRows(port, "buy_targets");
const sells = gpRows(port, "sell_targets");
const holds = gpRows(port, "holdings");
CN_HOLD = holds.length;
      // 포트 자산·봉 기준일은 수집기가 남긴 요약문에만 숫자로 있다(파일에 별도 필드 없음).
const sum = String(port.summary_text || "");
const asset = (sum.match(/현재 총 자산\s*([\d.,]+)\s*USDT/) || [])[1] || "";
const bd = sum.match(/기준일\s*:\s*\d{4}-(\d{2})-(\d{2})\s*(\d{2}:\d{2})/);
const head = `포트 자산 <b>${asset ? asset + " USDT" : "—"}</b> · 보유 <b>${holds.length}종목</b>`
+ (bd ? ` · 젠포트 기준 <b>${Number(bd[1])}/${bd[2]} ${bd[3]}</b>` : "");
const coinRow = (r, side) => {
const unit = r.avg != null ? `${r.avg.toLocaleString("en-US", { maximumFractionDigits: 6 })} USDT` : "";
return `<div class="gp-row">
          <span class="tag ${side}">${side === "buy" ? "매수" : side === "sell" ? "매도" : "보유"}</span>
          <div class="gp-main"><div class="gp-row-top"><span class="gp-name">${escHtml(r.name)}</span>${r.qty != null ? `<span class="gp-qty">${r.qty.toLocaleString()}개</span>` : ""}</div>
          ${unit ? `<div class="gp-row-sub">기준가 <b>${unit}</b></div>` : ""}</div>
          <span class="gp-amt">${r.weight != null ? r.weight + "%" : ""}</span>
        </div>`;
};
const grp = (key, label, list) => list.length
? `<div class="gp-group"><div class="gp-group-head"><span class="gp-group-k ${key}">${label}</span><span class="gp-group-n">${list.length}종목</span></div>${list.map(r => coinRow(r, key)).join("")}</div>`
: "";
gpSetHtml(listEl, `<div class="gp-cn-sub u-margin-top-11px" >${head}</div>`
+ grp("buy", "코인 매수 예정", buys) + grp("sell", "코인 매도 예정", sells) + grp("hold", "보유 코인", holds)
+ (!buys.length && !sells.length && !holds.length ? `<div class="gp-none">매수·매도 예정 없음</div>` : ""));
return { buy: buys.length, sell: sells.length };
}

function gpCoinPaint(force) {
const now = Date.now();
if (!force && now - gpCoinAt < 800) return;   // 초 단위 틱마다 부르므로 0.8초에 한 번만 DOM을 만진다
gpCoinAt = now;
const px = Number(MKT.last) || 0;
const ma = MKT.ma;
const usd0 = v => "$" + Math.round(v).toLocaleString("en-US");
const pxEl = document.getElementById("cnBtcPx");
if (pxEl) pxEl.textContent = px > 0 ? "$" + px.toLocaleString("en-US", { maximumFractionDigits: 1 }) : "—";
const dEl = document.getElementById("cnBtc24");
if (dEl) {
const d = (px > 0 && MKT.open24h > 0) ? (px / MKT.open24h - 1) * 100 : null;
dEl.textContent = d == null ? "—" : (d > 0 ? "+" : "") + d.toFixed(2) + "%";
dEl.className = d == null ? "flat" : d > 0 ? "up" : d < 0 ? "down" : "flat";
}
const asOfEl = document.getElementById("cnBarAsOf");
if (asOfEl) asOfEl.textContent = (ma && ma.asOf) ? ` · 일봉 ${ma.asOf.slice(5, 7)}/${ma.asOf.slice(8, 10)} 확정(UTC)` : "";
const above = [];
[15, 28, 38].forEach(n => {
const v = ma ? Number(ma["ma" + n]) : 0;
const hi = ma ? Number(ma["hi" + n]) : 0;
const lo = ma ? Number(ma["lo" + n]) : 0;
const gEl = document.getElementById("cnGap" + n);
const mEl = document.getElementById("cnMa" + n);
const hEl = document.getElementById("cnHi" + n);
const hdEl = document.getElementById("cnHiD" + n);
const barEl = document.getElementById("cnBar" + n);
const fill = document.getElementById("cnFill" + n);
const tickEl = document.getElementById("cnTick" + n);
const pin = document.getElementById("cnPin" + n);
if (mEl) mEl.textContent = v > 0 ? usd0(v) : "—";
if (hEl) hEl.textContent = hi > 0 ? usd0(hi) : "—";
if (!(v > 0) || !(px > 0)) {
if (gEl) { gEl.textContent = "—"; gEl.className = "gp-cn-v flat"; }
if (hdEl) hdEl.textContent = "";
return;
}
        // 이평 대비 괴리율 — 이 패널에서 가장 먼저 읽히는 숫자
const gap = (px / v - 1) * 100;
if (gEl) { gEl.textContent = (gap > 0 ? "+" : "") + gap.toFixed(1) + "%"; gEl.className = "gp-cn-v " + (gap > 0 ? "up" : gap < 0 ? "down" : "flat"); }
if (px >= v) above.push(n);
        // 고가까지 몇 % 남았는지(돌파 예상가) + 게이지 위치
if (hi > 0) {
if (hdEl) hdEl.textContent = px >= hi ? " · 돌파 완료" : ` · 도달까지 ${(((hi - px) / px) * 100).toFixed(1)}%`;
if (hi > lo && lo > 0) {
const at = p => Math.max(1.5, Math.min(98.5, ((p - lo) / (hi - lo)) * 100));
const pos = at(px), posMa = at(v);
if (fill) fill.style.width = pos.toFixed(2) + "%";
if (pin) pin.style.left = pos.toFixed(2) + "%";
if (tickEl) tickEl.style.left = posMa.toFixed(2) + "%";
if (barEl) barEl.setAttribute("aria-label", `${n}봉 최저 ${usd0(lo)} ~ 최고 ${usd0(hi)} · 현재가 ${pos.toFixed(0)}% 지점 · 이평 ${posMa.toFixed(0)}%`);
}
} else if (hdEl) hdEl.textContent = "";
});
const st = document.getElementById("cnGateState");
if (!st) return;
if (!ma || !px) {
st.className = "gp-cn-state";
st.textContent = MKT.maErr ? "일봉 재조회 중" : "일봉 계산 중";
return;
}
const n = above.length;
st.className = "gp-cn-state " + (n === 3 ? "is-live" : n === 0 ? "is-warn" : "");
      // 보유 중에 세 선을 다 잃으면 전략의 청산 기준에 닿은 것이다(관망으로 적지 않는다).
st.textContent = (CN_HOLD > 0 && n === 0) ? "청산 기준 · 3선 아래"
: n === 3 ? "매수 신호 · 3선 위" : n === 0 ? "관망 · 3선 아래" : `관망 · ${n}선 위`;
if (MC.__impl.deep) { try { gpfTick(); } catch (e) { MC.warn("tab-portfolio.js:1497 gpCoinPaint", e); } }   // 같은 틱(0.8초)에 내일 판정도 다시 계산한다
}
   // 검증용(하네스에서 실제 수신값·MA를 읽는다)

    // 값이 바뀐 칸만 450ms 옅게 물들인다 — 상승 빨강 · 하락 파랑.
function tickFlash(el, dir) {
if (!el || !dir) return;
el.classList.remove("tick-up", "tick-down");
void el.offsetWidth;   // 같은 애니메이션을 다시 틀기 위한 리플로우
el.classList.add(dir > 0 ? "tick-up" : "tick-down");
clearTimeout(el.__tickT);
el.__tickT = setTimeout(() => el.classList.remove("tick-up", "tick-down"), 520);
}

function lsSetState(state) {
const map = {
live: ["is-live", "실시간 연결", "OKX WebSocket"],
rest: ["is-rest", "REST 대체", "5초마다 갱신"],
retry: ["is-retry", "재연결 중", "OKX WebSocket"],
idle: ["", "연결 중", "OKX WebSocket"],
};
const m = map[state] || map.idle;
MKT.state = state;
const dot = document.getElementById("lsDot");
const txt = document.getElementById("lsState");
const src = document.getElementById("lsSource");
if (dot) dot.className = "ls-dot " + m[0];
if (txt) txt.textContent = m[1];
      // 주식 5초 시세가 붙으면 같은 칸에 함께 적는다 — 'OKX WebSocket · 주식 5초'
window.__lsBaseSrc = m[2];
if (src) {
const qLive = window.__qt && window.__qt.lastOk && Date.now() - window.__qt.lastOk < 20000;
src.textContent = m[2] + (qLive ? " · 주식 5초" : "");
}
}

function lsUsd(v, digits) {
const n = Number(v);
if (!Number.isFinite(n)) return "—";
return "$" + n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

    // BTC 한 틱 반영 — 현재가 플래시 · 24h% · 고저와 코인젠포트 게이지까지 같이 갱신
function lsApplyTicker(last, open24h, high24h, low24h) {
const px = Number(last);
if (!Number.isFinite(px) || px <= 0) return;
const prev = MKT.last;
MKT.last = px;
if (Number.isFinite(Number(open24h)) && Number(open24h) > 0) MKT.open24h = Number(open24h);
if (Number.isFinite(Number(high24h)) && Number(high24h) > 0) MKT.high24h = Number(high24h);
if (Number.isFinite(Number(low24h)) && Number(low24h) > 0) MKT.low24h = Number(low24h);
MKT.tickAt = Date.now();

const pxEl = document.getElementById("lsBtcPx");
if (pxEl) {
pxEl.textContent = lsUsd(px, 1);
if (prev && px !== prev) tickFlash(pxEl, px > prev ? 1 : -1);
}
const d = MKT.open24h ? (px / MKT.open24h - 1) * 100 : NaN;
const dEl = document.getElementById("lsBtc24");
if (dEl) {
dEl.textContent = Number.isFinite(d) ? "24h " + (d > 0 ? "+" : "") + d.toFixed(2) + "%" : "24h —";
dEl.className = "ls-delta " + (d > 0 ? "up" : d < 0 ? "down" : "flat");
}
const subEl = document.getElementById("lsBtcSub");
if (subEl) {
const range = (MKT.low24h && MKT.high24h)
? `저 ${lsUsd(MKT.low24h, 0)} · 고 ${lsUsd(MKT.high24h, 0)}`
: "OKX BTC-USDT 현물";
subEl.textContent = range;
subEl.title = `24h 저가 ${lsUsd(MKT.low24h, 1)} · 고가 ${lsUsd(MKT.high24h, 1)}`;
}
try { gpCoinPaint(); } catch (e) { MC.warn("tab-portfolio.js:1569 lsApplyTicker", e); }   // 코인젠포트 15·28·38봉 게이지도 같은 틱에 (0.8초 스로틀)
if (MC.__impl.deep) { try { spotBtcTick(); } catch (e) { MC.warn("tab-portfolio.js:1570 lsApplyTicker", e); } }
try { alBtc(); } catch (e) { MC.warn("tab-portfolio.js:1571 lsApplyTicker", e); }
hpSparkDraw();                              // v13.1 — BTC 1초 틱에도 끝점 좌표를 다시 맞춘다
if (Date.now() - TKT.at > 900) tkPaint();   // 1초마다 DOM을 훑지 않게 0.9초에 한 번만
}

async function loadOkxMa() {
if (MKT.maBusy) return;
MKT.maBusy = true;
try {
const r = await MC.apiFetch("https://www.okx.com/api/v5/market/candles?instId=BTC-USDT&bar=1Dutc&limit=40", { cache: "no-store" });
if (!r.ok) throw new Error("candles " + r.status);
const j = await r.json();
        // confirm=1(확정 종가)만 쓴다 — 오늘 만들어지는 중인 봉은 38일선을 흔든다.
const rows = (j.data || []).filter(x => Array.isArray(x) && String(x[8]) === "1");
if (rows.length < 38) throw new Error("confirmed candles " + rows.length);
const closes = rows.map(x => Number(x[4])).filter(v => Number.isFinite(v) && v > 0);
if (closes.length < 38) throw new Error("closes " + closes.length);
const ma = n => closes.slice(0, n).reduce((a, b) => a + b, 0) / n;
        // n봉 최저·최고 — 터틀 돌파/이탈 기준가. 확정 봉만 쓰므로 오늘 만들어지는 봉은 빠진다.
const hi = n => {
const hs = rows.slice(0, n).map(x => Number(x[2])).filter(v => Number.isFinite(v) && v > 0);
return hs.length >= n ? Math.max(...hs) : 0;
};
const lo = n => {
const ls = rows.slice(0, n).map(x => Number(x[3])).filter(v => Number.isFinite(v) && v > 0);
return ls.length >= n ? Math.min(...ls) : 0;
};
MKT.ma = {
ma15: ma(15), ma28: ma(28), ma38: ma(38),
hi15: hi(15), hi28: hi(28), hi38: hi(38),
lo15: lo(15), lo28: lo(28), lo38: lo(38),
asOf: new Date(Number(rows[0][0])).toISOString().slice(0, 10),   // 확정 봉 날짜(UTC) — 원래 epoch 앞 10자리를 그대로 쓰고 있었다
};
MKT.maErr = "";
MKT.maAt = Date.now();
try { gpCoinPaint(true); } catch (e) { MC.warn("tab-portfolio.js:1606 loadOkxMa", e); }
} catch (e) {
MKT.maErr = String(e);
        // 60초 뒤 다시 시도 (매초 재요청하지 않게)
MKT.maAt = Date.now() - 9 * 60 * 1000;
} finally {
MKT.maBusy = false;
}
}

async function lsRestOnce() {
try {
const r = await MC.apiFetch("https://www.okx.com/api/v5/market/ticker?instId=BTC-USDT", { cache: "no-store" });
if (!r.ok) throw new Error("ticker " + r.status);
const j = await r.json();
const d = (j.data || [])[0];
if (!d) throw new Error("ticker empty");
lsApplyTicker(d.last, d.open24h, d.high24h, d.low24h);
if (!MKT.wsOpen && MKT.fail >= 3) lsSetState("rest");
} catch (e) {
MKT.lastErr = String(e);
}
}
function lsStartRest() {
if (MKT.restTimer) return;
lsRestOnce();
MKT.restTimer = MC.every("lsRest", 5000, lsRestOnce);
}
function lsStopRest() {
if (MKT.restTimer) MC.offTimer(MKT.restTimer);
MKT.restTimer = null;
}

function lsScheduleConnect(ms) {
if (MKT.connectTimer) return;
MKT.connectTimer = setTimeout(() => {
MKT.connectTimer = null;
lsConnect();
}, ms);
}

function lsConnect() {
if (document.hidden) return;
if (MKT.ws && (MKT.ws.readyState === 0 || MKT.ws.readyState === 1)) return;
MKT.lastTry = Date.now();
const url = MKT_TRACKS[MKT.track % MKT_TRACKS.length];
let ws;
try {
ws = new WebSocket(url);
} catch (e) {
MKT.lastErr = "ws new " + e;
MKT.fail += 1;
MKT.track += 1;
lsSetState(MKT.fail >= 3 ? "rest" : "retry");
lsStartRest();
lsScheduleConnect(Math.min(30000, 2000 * Math.pow(1.6, Math.min(MKT.fail, 5))));
return;
}
MKT.ws = ws;
MKT.wsOpen = false;
let opened = false;
ws.onopen = () => {
opened = true;
MKT.wsOpen = true;
MKT.fail = 0;
MKT.good = MKT.track % MKT_TRACKS.length;   // 이 엔드포인트를 기억한다
MKT.track = MKT.good;
MKT.lastOpenAt = Date.now();
try { ws.send(JSON.stringify({ op: "subscribe", args: [{ channel: "tickers", instId: "BTC-USDT" }] })); } catch (e) { MC.warn("tab-portfolio.js:1674 lsConnect", e); }
lsSetState("live");
lsStopRest();   // WS가 살아나면 REST 5초 폴링은 멈춘다
};
ws.onmessage = ev => {
if (ev.data === "ping") { try { ws.send("pong"); } catch (e) { MC.warn("tab-portfolio.js:1679 lsConnect", e); } return; }
if (ev.data === "pong") return;
let j;
try { j = JSON.parse(ev.data); } catch (e) { return; }
if (j.event === "error") { MKT.lastErr = "ws " + (j.msg || "error"); return; }
const d = (j.data || [])[0];
if (!d || d.instId !== "BTC-USDT") return;
lsApplyTicker(d.last, d.open24h, d.high24h, d.low24h);
};
ws.onerror = () => { MKT.lastErr = "ws error"; };
ws.onclose = () => {
if (MKT.ws === ws) { MKT.ws = null; MKT.wsOpen = false; }
if (document.hidden) return;
MKT.fail += 1;
MKT.lastCloseAt = Date.now();
if (opened) {
          // 한 번 붙었던 연결이 끊긴 것은 네트워크·서버 사정이다 — 같은 주소로 바로 다시 붙고,
          // 30초 안에 또 끊기면 그때 다른 엔드포인트(8443↔443)도 시도한다.
MKT.closes += 1;
if (MKT.closes >= 2 && Date.now() - MKT.lastOpenAt < 30000) MKT.track = (MKT.good + MKT.closes) % MKT_TRACKS.length;
} else {
MKT.track += 1;   // 한 번도 못 붙었으면 다음 엔드포인트로
}
lsSetState(MKT.fail >= 3 ? "rest" : "retry");
lsStartRest();
lsScheduleConnect(opened ? 400 : Math.min(30000, 1500 * Math.pow(1.6, Math.min(MKT.fail, 5))));
};
}

function lsNoteSync(stamp) {
const s = String(stamp || "").trim();
if (!s || s === MKT.syncStamp) return;
const seenBefore = MKT.syncStamp !== "";
MKT.syncStamp = s;
      // 파일 시각은 분 단위다. 처음 볼 때는 그 분의 시작을, 30초 폴링이 새 시각을
      // 발견한 순간은 그 순간을 기준으로 삼는다(둘 다 실제보다 늦지 않게 잡힌다).
MKT.syncAt = seenBefore ? Date.now() : stampMs(s);
lsTickSync();
}

    // 키움 PC 동기화 칸 — "몇 초 전"만 적으면 세는 숫자인지 남은 시간인지 알 수 없다.
    //  · 값  : 마지막으로 반영된 파일 시각 그대로 `10:16 완료` (언제 것인지)
    //  · 설명: `1분 자동 · 42초 전 수신` (1분마다 오고, 이 화면이 42초 전에 받았다)
function lsTickSync() {
const vEl = document.getElementById("lsSyncV");
const sEl = document.getElementById("lsSyncS");
const dot = document.getElementById("lsSyncDot");
if (!vEl) return;
if (!MKT.syncAt) {
vEl.textContent = "—";
if (sEl) sEl.textContent = "아직 수신 전";
if (dot) dot.className = "ls-dot";
return;
}
const sec = Math.max(0, Math.floor((Date.now() - MKT.syncAt) / 1000));
const hhmm = String(MKT.syncStamp || "").slice(11, 16);
if (/^\d{2}:\d{2}$/.test(hhmm)) {
vEl.innerHTML = '<span class="ls-px">' + hhmm + '</span><em class="ls-delta flat">완료</em>';
} else {
vEl.textContent = "수신 완료";
}
vEl.style.color = sec > 3600 ? "var(--ink-3)" : "";
if (sEl) {
const ago = sec < 5 ? "방금" : sec < 60 ? sec + "초 전" : sec < 3600 ? Math.floor(sec / 60) + "분 전" : Math.floor(sec / 3600) + "시간 전";
        // 폰 360px에서도 잘리지 않게 — 1시간을 넘긴 값은 "3시간 전 수신"만 적는다(주기보다 신선도가 중요).
sEl.textContent = (sec < 3600 ? "1분 자동 · " : "") + ago + " 수신";
}
      // 1분 주기라 2분 반쯤 지나도 정상 — 2분 30초를 넘기면 노랑, 5분을 넘기면 회색(PC가 쉬는 중).
if (dot) dot.className = "ls-dot " + (sec <= 150 ? "is-live" : sec <= 300 ? "is-retry" : "");
}

    // 주식 시세 칸 — 지금 상태와 "다음 갱신까지 남은 초"를 1초마다 다시 센다.
function lsTickQuote() {
const st = document.getElementById("lsQuoteState");
const sb = document.getElementById("lsQuoteSub");
const dot = document.getElementById("lsQuoteDot");
if (!st) return;
const n = Object.keys(QT.quotes).length;
const stx = Object.keys(QT.quotes).map(c => String(QT.quotes[c].marketStatus || "").toUpperCase());
const open = n > 0 && stx.indexOf("OPEN") >= 0;
const pre = n > 0 && !open && stx.indexOf("PREOPEN") >= 0;   // 08:00~09:00 동시호가
      // 장 마감에는 30초 주기라 20초 기준으로 보면 절반이 '재연결 중'으로 깜빡인다 — 주기의 1.6배로 본다.
const live = n > 0 && !!QT.lastOk && Date.now() - QT.lastOk < Math.max(20000, qtInterval() * 1.6);
if (live) {
const left = QT.nextAt ? Math.max(0, Math.ceil((QT.nextAt - Date.now()) / 1000)) : 5;
if (!open) {
st.textContent = pre ? "동시호가" : "장 마감";
if (sb) sb.textContent = n + "종목 · " + qtClock(QT.lastTick) + (pre ? " 호가" : " 최종");
} else if (left > 8) {
st.textContent = "갱신 지연";
if (sb) sb.textContent = n + "종목 · " + left + "초 후 재시도";
} else {
st.textContent = pre ? "5초 동시호가" : "5초 실시간";
if (sb) sb.textContent = n + "종목 · " + (left > 0 ? "다음 갱신 " + left + "초" : "갱신 중");
}
} else if (QT.lastOk) {
st.textContent = "재연결 중";
if (sb) sb.textContent = "마지막 " + qtClock(QT.lastTick) + " 값";
} else {
st.textContent = "연결 대기";
if (sb) sb.textContent = "kr-stock-quote · 5초";
}
if (dot) dot.className = "ls-dot " + (live ? (open ? "is-live" : "is-rest") : QT.lastOk ? "is-retry" : "");
}

function usSessionNow() {
let dow = "Mon", hh = 0, mm = 0, ok = false;
try {
const p = {};
new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false })
.formatToParts(new Date()).forEach(x => { p[x.type] = x.value; });
dow = p.weekday || "Mon"; hh = Number(p.hour) % 24; mm = Number(p.minute) || 0; ok = !!p.weekday;
} catch (e) { ok = false; }
if (!ok) {   // Intl 이 없는 브라우저 — UTC-5 근사(서머타임 미반영)
const d = new Date(Date.now() - 5 * 3600000);
dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getUTCDay()];
hh = d.getUTCHours(); mm = d.getUTCMinutes();
}
const weekend = dow === "Sat" || dow === "Sun";
const m = hh * 60 + mm;
let key = "CLOSED", next = "내일 04:00 프리마켓";
if (weekend) next = "월요일 04:00 프리마켓";
else if (m < 240) next = "04:00 프리마켓";
else if (m < 570) { key = "PRE"; next = "09:30 정규장"; }
else if (m < 960) { key = "REGULAR"; next = "16:00 마감"; }
else if (m < 1200) { key = "POST"; next = "20:00 마감"; }
return { key, label: US_SESS_LABEL[key], weekend, et: String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0"), next, mins: m };
}
    // 미국장 배지 — 시계(ET)로 세션을 정하고, 시계는 '정규장'인데 지수 시세가 CLOSE 면 '휴장'으로 정정한다.
function qtPaintUsMkt() {
const v = document.getElementById("lsUsMkt");
if (!v) return;
const s = document.getElementById("lsUsMktS"), dot = document.getElementById("lsUsDot");
const c = usSessionNow();
const nq = (QT.indices || {}).NASDAQ;
const dataClosed = nq && String(nq.marketStatus || "").toUpperCase() === "CLOSE";
let key = c.key, label = c.label;
if (c.weekend) { key = "CLOSED"; label = "주말 · 휴장"; }
else if (c.key === "REGULAR" && dataClosed && QT.usSeen) { key = "HOLIDAY"; label = "휴장"; }
v.textContent = label;
v.className = "ls-pill " + (key === "REGULAR" ? "is-live" : key === "PRE" ? "is-pre" : key === "POST" ? "is-post" : "is-off");
if (s) s.textContent = "ET " + c.et + " · " + c.next;
if (dot) dot.className = "ls-dot " + (key === "REGULAR" ? "is-live" : (key === "PRE" || key === "POST") ? "is-rest" : "");
}

    // 1초마다: 동기화 카운터 · 시세 카운트다운 · WS 감시(25초 무응답이면 재연결) · 38일선 10분 재확인
function lsClock() {
if (document.hidden) return;
lsTickSync();
lsTickQuote();
qtPaintUsMkt();
mkTick();
const now = Date.now();
if (MKT.ws) {
const rs = MKT.ws.readyState;
if (rs > 1) { MKT.ws = null; MKT.wsOpen = false; }
else if (rs === 0 && now - MKT.lastTry > 12000) { try { MKT.ws.close(); } catch (e) { MC.warn("tab-portfolio.js:1835 lsClock", e); } }
else if (rs === 1 && MKT.tickAt && now - MKT.tickAt > 35000) { try { MKT.ws.close(); } catch (e) { MC.warn("tab-portfolio.js:1836 lsClock", e); } }
}
if (!MKT.ws && !MKT.connectTimer && now - MKT.lastTry > 15000) lsConnect();
if (!MKT.ma || now - MKT.maAt > 10 * 60 * 1000) loadOkxMa();
}

function startMarketStrip() {
if (!document.getElementById("liveStrip")) return;
lsSetState("idle");
lsTickSync();
lsRestOnce();    // 첫 가격은 WS를 기다리지 않고 바로
loadOkxMa();
lsConnect();
if (!MKT.clockTimer) MKT.clockTimer = MC.every("lsClock", 1000, lsClock);
mkTick();
MC.onVisible(() => {
if (document.hidden) {
          // 탭을 떠나면 연결을 닫아 두고(배터리·요금), 돌아오면 바로 다시 붙는다.
try { if (MKT.ws) MKT.ws.close(); } catch (e) { MC.warn("tab-portfolio.js:1854 startMarketStrip", e); }
MKT.ws = null; MKT.wsOpen = false;
lsStopRest();
if (MKT.connectTimer) { clearTimeout(MKT.connectTimer); MKT.connectTimer = null; }
} else {
lsRestOnce();
if (!MKT.ma || Date.now() - MKT.maAt > 10 * 60 * 1000) loadOkxMa();
lsConnect();
}
})
}

function lsFlashAfterRender() {
const nodes = document.querySelectorAll(
        "#kwRows .holding-row[data-k] .h-val[data-v], #isaRows .holding-row[data-k] .h-val[data-v]," +
        "#tossRows .holding-row[data-k] .h-val[data-v], #miraeRows .holding-row[data-k] .h-val[data-v]," +
        "#okxRows .holding-row[data-k] .h-val[data-v]," +
        "#kwRows .holding-row[data-k] .h-cur[data-px], #isaRows .holding-row[data-k] .h-cur[data-px]," +
        "#tossRows .holding-row[data-k] .h-cur[data-px], #miraeRows .holding-row[data-k] .h-cur[data-px]," +
        "#kwRows .holding-row[data-k] .h-pct-n[data-n], #isaRows .holding-row[data-k] .h-pct-n[data-n]," +
        "#tossRows .holding-row[data-k] .h-pct-n[data-n]," +
        "#totalVal[data-v]"
);
nodes.forEach(el => {
const isPx = el.classList.contains("h-cur");
const isPct = el.classList.contains("h-pct-n");
const rowK = (el.closest(".holding-row") || {}).dataset?.k;
const key = el.id === "totalVal" ? "total" : (rowK ? rowK + (isPx ? "|px" : isPct ? "|pct" : "") : "");
if (!key) return;
const v = Number(isPx ? el.dataset.px : isPct ? el.dataset.n : el.dataset.v);
if (!Number.isFinite(v)) return;
const prev = lsSeen.get(key);
lsSeen.set(key, v);
if (prev === undefined || v === prev) return;
tickFlash(el, v > prev ? 1 : -1);
if (isPx) {
          // 가격이 바뀔 때만 — 카드 테두리가 0.65초 은은하게 번진다
const row = el.closest(".holding-row.is-stock");
if (row) {
row.classList.remove("is-bump-up", "is-bump-down");
void row.offsetWidth;
row.classList.add(v > prev ? "is-bump-up" : "is-bump-down");
clearTimeout(row.__bumpT);
row.__bumpT = setTimeout(() => row.classList.remove("is-bump-up", "is-bump-down"), 700);
}
}
if (isPx) el.textContent = Number(v).toLocaleString();
if (isPx && el.dataset.usd) {   // 해외 종목 — 원화 환산가 옆 달러 값도 같이 갱신한다
const usdEl = el.parentElement && el.parentElement.querySelector(".h-usd");
if (usdEl) usdEl.textContent = "$" + Number(el.dataset.usd).toFixed(2);
}
});
}
function lsResetFlashBaseline() {
lsSeen.clear();
}

    // 종목명 앞 '*'는 키움 표시(미수 등) — 시세를 붙일 때는 떼고 본다(*나노신소재도 같은 종목·같은 코드)
function qtNorm(s) { return String(s || "").replace(/^\*/, "").replace(/[\s()]/g, "").toUpperCase(); }
function qtNum(v) { const n = Number(String(v == null ? "" : v).replace(/[,\s원]/g, "")); return Number.isFinite(n) ? n : 0; }
function qtClock(ms) {
const d = new Date(ms || Date.now());
return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
}
    // 워커가 주는 장 상태(OPEN·PREOPEN·CLOSE)를 한국어로 — 동시호가를 '장 마감'으로 쓰지 않는다.
function qtStatusTxt(s) {
const k = String(s || "").toUpperCase();
return k === "OPEN" ? "장중" : k === "PREOPEN" ? "동시호가" : (k === "CLOSE" || k === "CLOSED") ? "장 마감" : "";
}

    // 종목코드 6자리만 받는다 — 젠포트 'A950160' → '950160'.
function qtCodeClean(code) {
const c = String(code || "").trim().replace(/^A(?=[0-9A-Za-z]{6}$)/, "");
return /^[0-9A-Za-z]{6}$/.test(c) ? c : "";
}
    // 보유 종목 이름 → 종목코드. 키움 동기화 파일에는 코드가 없어서
    // 젠포트(보유·매수/매도 대상)의 '종목코드'(A004310 → 004310)와 토스 연금의 code를 모은다.
    // 구독 목록에는 '보유 종목'뿐 아니라 ① 토스 목표 배분 ETF(보유 0주여도 계산기·배당률이 실시간),
    // ② 젠포트 매수 예정 종목(아직 안 산 종목의 타점 근접도), ③ 배당 카드 종목도 넣는다.
function qtBuildMap() {
const m = Object.assign({}, QT_STATIC_CODES);
const extra = [];      // 보유와 무관하게 시세를 받아야 하는 코드
const add = (nm, code) => {
const c = qtCodeClean(code);
if (!nm || !c) return "";
m[qtNorm(nm)] = c;
return c;
};
const want = c => { if (c && extra.indexOf(c) < 0) extra.push(c); return c; };
const tg = {};
const st = {};
const scan = p => {
if (!p || typeof p !== "object") return;
["holdings", "buy_targets", "sell_targets"].forEach(k => {
const rows = Array.isArray(p[k]) ? p[k] : [];
rows.forEach(r => {
if (!r || typeof r !== "object") return;
add(r["종목명"], r["종목코드"]);
want(qtCodeClean(r["종목코드"]));
const t = qtNum(r["목표가(원)"]);
if (t > 0 && r["종목명"]) tg[qtNorm(r["종목명"])] = t;
            // v12 — 포트가 준 손절가가 있으면 함께 기억한다(대개 '-' 라서 비어 있고,
            //   그때는 상세 시트가 내 손절 설정값을 평단에 적용해 보여 준다).
const s2 = qtNum(r["손절가(원)"]);
if (s2 > 0 && r["종목명"]) st[qtNorm(r["종목명"])] = s2;
});
});
};
if (typeof genportLive !== "undefined" && genportLive) { scan(genportLive.genport); scan(genportLive.genport_isa); }
      // ① 토스 연금 목표 배분(윤종's) ETF — 보유가 0주가 되어도 목표가·배당률이 실시간으로 계산된다.
((tossTarget && Array.isArray(tossTarget.items)) ? tossTarget.items : []).forEach(it => {
if (!it) return;
want(add(it.name, it.code) || qtCodeClean(it.code));
});
const toss = payload && payload.latest && payload.latest.toss;
((toss && toss.stocks) || []).forEach(s => add(s.name, s.code));
      // ③ 배당·분배금 카드 종목(ISA 5 + 토스 3)도 이름·코드를 확보한다.
((payload && payload.dividends && Array.isArray(payload.dividends.items)) ? payload.dividends.items : []).forEach(it => {
if (!it) return;
want(add(it.name, it.code) || qtCodeClean(it.code));
});
QT.nameCode = m;
QT.targets = tg;
QT.stops = st;
const codes = [];
const push = c => { if (c && codes.indexOf(c) < 0) codes.push(c); };
["kiwoom", "kiwoom_isa", "toss"].forEach(k => {
const a = payload && payload.latest && payload.latest[k];
((a && a.stocks) || []).forEach(s => push(m[qtNorm(s.name)]));
});
extra.forEach(push);
QT.codes = codes;
      // 해외(미국) 종목 — 이름→티커를 같은 사전에 넣고, 시세는 ?us= 로 따로 받는다.
const usList = [];
((((payload || {}).latest || {}).mirae || {}).stocks || []).forEach(s => {
const tk = String((s || {}).code || "").toUpperCase();
if (!qtIsUS(tk)) return;
if (s.name) m[qtNorm(s.name)] = tk;
if (usList.indexOf(tk) < 0) usList.push(tk);
});
QT.usCodes = usList;
}
    // 코드를 새로 찾았으면(젠포트 파일이 늦게 갱신된 경우 등) 즉시 시세를 한 번 더 받는다.
function qtSyncCodes() {
const before = QT.codes.join(",") + "|" + QT.usCodes.join(",");
qtBuildMap();
if (QT.codes.join(",") + "|" + QT.usCodes.join(",") !== before && QT.lastOk) qtPollQuotes().catch(function (er) { MC.warn("promise catch", er); });
}
function qtCodeOf(name) { return QT.nameCode[qtNorm(name)] || ""; }
    // 미국 티커인가 — 6자리 국내 코드가 아니면서 티커 모양(AAPL · QQQM · BRK-B)
function qtIsUS(c) {
const s = String(c || "").toUpperCase();
return !!s && !/^[0-9A-Za-z]{6}$/.test(s) && /^[A-Z][A-Z0-9]{0,4}([.\-][A-Z]{1,2})?$/.test(s);
}
function qtUsOf(code) { return QT.us[String(code || "").toUpperCase()] || null; }
    // 실시간 원/달러 — 미국주식 원화 환산의 분母. 값이 없으면 0(換算하지 않는다).
function qtFxRate() {
const a = QT.fx && Number(QT.fx.price);
if (a > 0) return a;
const b = QT.indices && QT.indices.USDKRW && Number(QT.indices.USDKRW.price);
return b > 0 ? b : 0;
}
    // 코드 → 지금 받아 둔 5초 시세. 화면의 계산기·배당·젠포트 카드가 모두 이 한 곳을 거친다.
function qtPxOf(code) {
const q = QT.quotes[qtCodeClean(code)];
return q && Number(q.price) > 0 ? Number(q.price) : 0;
}
function qtQuoteOf(code) { return QT.quotes[qtCodeClean(code)] || null; }
function qtPctOf(code) {
const q = qtQuoteOf(code);
return q && Number.isFinite(Number(q.pct)) ? Number(q.pct) : null;
}
function qtPxCodeOf(name) {
const c = qtCodeOf(name);
return c ? qtPxOf(c) : 0;
}

function feeRateOf(k, name) { return MC.feeRateOf(k, name); }

    // 시세를 반영하기 전의 파일 기준값 — 시세 델타를 더해 계좌 합계를 다시 만든다.
    // rows 는 종목별 기준값(기준가·평가금·손익·매도비용)이고 stocks 배열에 붙여 둔다 —
    // 시세로 덮어쓴 값이 다음 기준이 되지 않게(키움 라이브 교체 때만 새 배열 = 새 기준).
function qtCaptureBase() {
if (!payload) return;
const b = {};
["kiwoom", "kiwoom_isa", "toss", "mirae"].forEach(k => {
const a = (payload.latest || {})[k] || {};
const st = Array.isArray(a.stocks) ? a.stocks : [];
if (!st.__feeBase) {
st.__feeBase = st.map(x => {
const cur = Number(x.cur || 0), qty = Number(x.qty || 0), avg = Number(x.avg || 0);
return {
cur, buy: avg * qty,
evlt: Number.isFinite(Number(x.evlt)) ? Number(x.evlt) : Math.round(cur * qty),
pl: Number.isFinite(Number(x.pl)) ? Number(x.pl) : Math.round((cur - avg) * qty),
fee: MC.sellFee(cur, qty, k, x.name),
};
});
}
const rows = st.__feeBase;
b[k] = {
evlt: rows.reduce((s, x) => s + x.evlt, 0),
pl: rows.reduce((s, x) => s + x.pl, 0),
fee: rows.reduce((s, x) => s + x.fee, 0),
totalEst: Number(a.total_est_krw || 0),
totPur: Number(a.tot_pur_krw || 0),
totPl: Number(a.tot_pl_krw || 0),
rows,
};
});
QT.base = b;
}

    // 워커 호출 한 번 — 실패는 null로 돌려주고 조용히 물러난다(다음 시도는 점점 늦게).
async function qtGet(qs) {
try {
const r = await MC.apiFetch(QT.url + "/" + qs, { cache: "no-store" });
if (!r.ok) throw new Error("http " + r.status);
const j = await r.json();
if (!j || j.ok !== true) throw new Error("payload");
QT.fail = 0; QT.lastOk = Date.now(); QT.nextTry = 0;
return j;
} catch (e) {
QT.fail += 1;
        // 5초 → 15초 → 45초 → 2분 … 최대 5분. 장 마감·인증서 발급 대기에서도 부담을 주지 않는다.
QT.nextTry = Date.now() + Math.min(300000, 5000 * Math.pow(3, Math.min(QT.fail - 1, 5)));
return null;
}
}

    // 보유 종목 현재가를 그대로 갈아 끼운다. 1원 단위 평가금액·손익·계좌 합계까지 다시 계산한다.
function qtApply() {
if (!payload || !QT.base) return false;
let hit = 0, moved = false;          // moved = 시세가 실제로 달라졌는가(같으면 5초마다 전체 렌더를 건너뛴다)
["kiwoom", "kiwoom_isa", "toss"].forEach(k => {
const a = (payload.latest || {})[k];
if (!a || !Array.isArray(a.stocks) || !a.stocks.length) return;
const b = QT.base[k] || { rows: [], evlt: 0, pl: 0, fee: 0, totalEst: 0, totPur: 0, totPl: 0 };
const netSrc = !!NET_SRC[k];
let evlt = 0, pl = 0, fee = 0, got = 0;
a.stocks.forEach((s, i) => {
const bs = b.rows[i];
const qty = Number(s.qty || 0), q = QT.quotes[qtCodeOf(s.name)];
if (!bs) { evlt += Number(s.evlt || 0); pl += Number(s.pl || 0); return; }
const live = !!(q && Number(q.price) > 0);
const px = live ? Number(q.price) : Number(s.cur || 0);
const feeNow = MC.sellFee(px, qty, k, s.name);
if (live) { if (px !== Number(s.cur)) moved = true; got += 1; }
s.cur = px;
s.evlt = px === bs.cur ? bs.evlt : Math.round(px * qty);   // 기준가에서는 파일 값 그대로
          // 기준가에서는 원본 손익(키움은 매도비용 반영분)을 100% 그대로, 움직이면 평가금 변동에서
          // 매도비용 변동분만 빼서 '지금 팔면 실현되는 손익'을 유지한다.
s.pl = MC.netPlOf({ acct: k, pl0: bs.pl, evlt: s.evlt, evlt0: bs.evlt, fee: feeNow, fee0: bs.fee });
          // 수익률 = 손익 / 매입금액 — 키움·토스·미래에셋 파일과 같은 기준(평가금 대비가 아니다).
s.rt = MC.retPct(s.pl, bs.buy);
evlt += s.evlt; pl += s.pl; fee += feeNow;
});
const dEvlt = Math.round(evlt - b.evlt);
const dFee = Math.round(fee - b.fee);
const cashOf = k === "toss" ? Number(a.cash_krw || 0) : Number(a.d2_deposit_krw || 0);
a.tot_evlt_krw = Math.round(evlt);
a.tot_pl_krw = Math.round((netSrc ? b.totPl : b.totPl - b.fee) + (pl - (netSrc ? b.pl : b.pl - b.fee)));
a.tot_prft_rt = MC.retPct(a.tot_pl_krw, b.totPur);
        // 원본에 매도비용이 없는 계좌는 파일의 계좌 합계 대신 '종목 합 + 현금'을 기준으로 잡는다 —
        //   캡처 파일의 계좌 합계가 종목 평가금(시세 갱신분)과 어긋나 있으면 두 사이트 합계가 갈라졌다.
const base0 = netSrc ? b.totalEst : (b.evlt + cashOf);
a.total_est_krw = base0
? Math.round(base0 - (netSrc ? 0 : b.fee) + dEvlt - dFee)
: Math.round(evlt + cashOf - (netSrc ? 0 : fee));
if (k === "toss") a.price_updated_at = qtClock();
if (got) hit += got;
});
      // 해외(미국) — 달러 현재가 × 실시간 원/달러. 매입 평단은 파일의 원화 값(그때 환율)을 그대로 쓴다.
const mr = (payload.latest || {}).mirae;
if (mr && Array.isArray(mr.stocks) && mr.stocks.length) {
const fx = qtFxRate();
const b = QT.base.mirae || { rows: [], evlt: 0, pl: 0, fee: 0, totalEst: 0, totPur: 0, totPl: 0 };
const netSrc = !!NET_SRC.mirae;
let evlt = 0, pl = 0, fee = 0, got = 0;
mr.stocks.forEach((s, i) => {
const bs = b.rows[i];
const qty = Number(s.qty || 0), q = qtUsOf(s.code || qtCodeOf(s.name));
if (!bs) { evlt += Number(s.evlt || 0); pl += Number(s.pl || 0); return; }
const live = !!(q && Number(q.price) > 0 && fx > 0);
let px = Number(s.cur || 0);
if (live) { const usd = Number(q.price); px = Math.round(usd * fx); s.cur_usd = usd; s.fx = fx; s.live = true; }
const feeNow = MC.sellFee(px, qty, "mirae", s.name);
if (live) { if (px !== Number(s.cur)) moved = true; got += 1; }
s.cur = px;
s.evlt = px === bs.cur ? bs.evlt : Math.round(px * qty);
s.pl = MC.netPlOf({ acct: "mirae", pl0: bs.pl, evlt: s.evlt, evlt0: bs.evlt, fee: feeNow, fee0: bs.fee });
s.rt = MC.retPct(s.pl, bs.buy);
evlt += s.evlt; pl += s.pl; fee += feeNow;
});
const dEvlt = Math.round(evlt - b.evlt), dFee = Math.round(fee - b.fee);
const mCash = Number(mr.cash_krw || 0);
mr.tot_evlt_krw = Math.round(evlt);
mr.tot_pl_krw = Math.round((netSrc ? b.totPl : b.totPl - b.fee) + (pl - (netSrc ? b.pl : b.pl - b.fee)));
mr.tot_prft_rt = MC.retPct(mr.tot_pl_krw, b.totPur);
const mBase0 = netSrc ? b.totalEst : (b.evlt + mCash);
mr.total_est_krw = mBase0
? Math.round(mBase0 - (netSrc ? 0 : b.fee) + dEvlt - dFee)
: Math.round(evlt + mCash - (netSrc ? 0 : fee));
mr.price_updated_at = qtClock();
if (fx > 0) mr.fx_rate = fx;
if (got) hit += got;
}
syncPeriodSummaryNow();
if (!hit) return false;
return moved;
}

function qtInterval() {
const qs = Object.keys(QT.quotes);
const st = k => String((QT.quotes[k] || {}).marketStatus || "").toUpperCase();
const krOpen = qs.some(c => st(c) === "OPEN");
      // 동시호가(PREOPEN)에도 호가는 움직인다 — 08:00~09:00 을 마감처럼 30초로 두지 않는다.
const krPre = qs.some(c => st(c) === "PREOPEN");
      // 미국장이 프리·정규·애프터 중이면 미국 종목을 위해 5초로 돌린다.
const usOpen = ["PRE", "REGULAR", "POST"].indexOf(usSessionNow().key) >= 0;
return (krOpen || krPre || usOpen) ? 5000 : 30000;
}

    // 지수·시세 칸을 갱신한다. 값이 바뀐 칸만 450ms 물들인다.
function qtPaintStrip() {
const live = QT.lastOk && Date.now() - QT.lastOk < 20000;
const idx = (code, vId, dId, sId, digits, subOf) => {
const q = QT.indices && QT.indices[code];
const vEl = document.getElementById(vId), dEl = document.getElementById(dId), sEl = document.getElementById(sId);
if (!vEl || !dEl) return;
if (!q || !Number.isFinite(Number(q.price))) {
if (!vEl.dataset.has) { vEl.textContent = "—"; dEl.textContent = "—"; dEl.className = "ls-delta flat"; }
return;
}
const px = Number(q.price), pct = Number(q.pct);
const prev = Number(vEl.dataset.v);
vEl.dataset.has = "1"; vEl.dataset.v = String(px);
vEl.textContent = px.toLocaleString("ko-KR", { minimumFractionDigits: digits, maximumFractionDigits: digits });
if (Number.isFinite(prev) && prev !== px) tickFlash(vEl, px > prev ? 1 : -1);
dEl.textContent = (pct > 0 ? "+" : "") + pct.toFixed(2) + "%";
dEl.className = "ls-delta " + (pct > 0 ? "up" : pct < 0 ? "down" : "flat");
if (sEl) sEl.textContent = subOf ? subOf() : (String(q.marketStatus || "").toUpperCase() === "OPEN" ? "장중 · 5초" : (qtStatusTxt(q.marketStatus) === "동시호가" ? "동시호가 · 5초" : "장 마감"));
};
idx("KOSPI", "lsKospiPx", "lsKospiD", "lsKospiS", 2);
idx("KOSDAQ", "lsKosdaqPx", "lsKosdaqD", "lsKosdaqS", 2);
idx("USDKRW", "lsFxPx", "lsFxD", "lsFxS", 2);
const usSub = () => "미국장 · " + usSessionNow().label;
idx("NASDAQ", "lsNasdaqPx", "lsNasdaqD", "lsNasdaqS", 2, usSub);
idx("DJI", "lsDowPx", "lsDowD", "lsDowS", 2, usSub);
idx("SP500", "lsSpxPx", "lsSpxD", "lsSpxS", 2, usSub);
qtPaintUsMkt();
lsTickQuote();   // 주식 시세 칸(상태·다음 갱신 초)은 1초 타이머와 같은 함수가 그린다
const src = document.getElementById("lsSource");
if (src && window.__lsBaseSrc) src.textContent = window.__lsBaseSrc + (live ? " · 주식 5초" : "");
tkPaint();   // v10 — 전광판도 같은 주기에 값만 제자리 갱신
}

    // 숫자를 다시 그린다 — 화면에 떠 있는 숫자끼리 어긋나지 않도록 전체 렌더를 다시 돌린다.
function qtRepaint() {
      // 문서가 숨은 동안(다른 탭·화면 꺼짐)에는 그리지 않는다 — 돌아오면 다음 틱이 한 번 그린다.
if (!payload || document.hidden) return;
if (typeof currentMode !== "undefined" && currentMode !== "portfolio") return;
const ae = document.activeElement;
const typing = ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName);
if (typing) {
        // 계산기 입금액 칸에 커서가 있어도 결과 영역만 다시 그린다 — 입력칸은 정적 HTML이라
        // renderRebalance()가 건드리지 않으므로 포커스·타이핑 값이 날아가지 않는다(5초마다 시세 반영).
if (ae.id === "rbDeposit" && currentAcct === "toss") renderRebalance();
return;   // 그 밖의 입력 중에는 화면을 건드리지 않는다
}
if (customRange) return;                                          // 직접 고른 기간 차트는 그대로 둔다
      // v50 P1 — 5초 시세 틱은 행 단위 제자리 패치(숫자·등락만 textContent 갱신)로 돌린다.
if (window.patchQuotes) window.patchQuotes(); else renderAll();
if (sheetKey && !CS.drag) renderSheet();
}

function qtCodesForCharts() {
const now = Date.now();
const krOpen = Object.keys(QT.quotes).some(c => String(QT.quotes[c].marketStatus || "").toUpperCase() === "OPEN");
const usOpen = ["PRE", "REGULAR", "POST"].indexOf(usSessionNow().key) >= 0;
const closed = !krOpen && !usOpen;
const ttl = closed ? 5 * 60 * 1000 : 30000;
return QT.codes.concat(QT.usCodes || []).filter(c => {
const ch = QT.charts[c];
return !ch || !ch.points || !ch.points.length || now - (ch.at || 0) > ttl;
});
}

async function qtPollQuotes() {
if (!QT.codes.length && !QT.usCodes.length) qtBuildMap();
if (!QT.codes.length && !QT.usCodes.length) return;
const usQs = QT.usCodes.length ? "&us=" + QT.usCodes.join(",") : "";
const j = await qtGet("?codes=" + QT.codes.join(",") + "&indices=1" + usQs);
if (!j) { qtPaintStrip(); return; }
      // 관심종목 시세는 wlPoll 이 따로 받아 QT 에 합쳐 둔다 — 통째로 갈아 끼우면 사라진다.
Object.assign(QT.quotes, j.quotes || {});
      // 지수만 움직인 5초에도 '코스피 대비' 줄이 낡지 않게 — 지수 변화도 다시 그리는 조건에 넣는다.
const idxSig = x => [((x || {}).KOSPI || {}).pct, ((x || {}).KOSDAQ || {}).pct].join("|");
const idxMoved = idxSig(j.indices) !== idxSig(QT.indices);
QT.indices = j.indices || {};
if (j.fx) QT.fx = j.fx;
else if (QT.indices.USDKRW) QT.fx = QT.indices.USDKRW;
if (j.us) Object.assign(QT.us, j.us);
if (j.us_session) QT.usSession = j.us_session;
if (QT.indices && QT.indices.NASDAQ) QT.usSeen = true;
QT.lastTick = Date.now();
const moved = qtApply() || idxMoved;
if (moved) { qtRepaint(); hpSparkDraw(); }   // v13.1 — 시세가 움직이면 스파크라인 끝점도 따라 움직인다
qtPaintStrip();
      // 첫 시세가 들어오면 장중 1분봉도 바로 한 번 받아 스파크라인을 채운다(30초 타이머를 기다리지 않게).
if (!QT.chartsStarted) {
QT.chartsStarted = true;
qtPollCharts().then(() => { if (currentMode === "portfolio") renderAll(); }).catch(function (er) { MC.warn("promise catch", er); });
}
}

async function qtPollCharts(forceCode) {
if (document.hidden) return;
if (!QT.lastOk) return;
if (!QT.codes.length) qtBuildMap();
const want = forceCode ? [forceCode] : qtCodesForCharts();
if (!want.length) return;
for (let i = 0; i < want.length; i += 8) {
const j = await qtGet("?charts=" + want.slice(i, i + 8).join(","));
if (j && j.charts) {
Object.keys(j.charts).forEach(c => {
const ch = j.charts[c];
if (!ch || ch.error) return;
ch.at = Date.now();
QT.charts[c] = ch;
});
}
}
}

async function qtCycle() {
if (!document.hidden) {
try { await qtPollQuotes(); } catch (e) { QT.lastErr = String((e && e.message) || e); }
}
const gap = QT.nextTry && Date.now() < QT.nextTry
? Math.min(20000, Math.max(2000, QT.nextTry - Date.now() + 100))
: qtInterval();
clearTimeout(QT.pollTimer);
QT.nextAt = Date.now() + gap;
QT.pollTimer = setTimeout(qtCycle, gap);
}

function qtStart() {
qtBuildMap();
qtCaptureBase();
      // 파일 원본 기준으로 손익·수익률을 한 번 정리한다(매도 수수료·거래세 반영) — 첫 시세까지 기다리지 않게.
try { qtApply(); if (currentMode === "portfolio") renderAll(); } catch (e) { MC.warn("tab-portfolio.js:2305 qtStart", e); }
if (!QT.pollTimer) qtCycle();
if (!QT.chartTimer) {
QT.chartTimer = MC.every("qtCharts", 30000, () => {
if (!QT.lastOk) return;
qtPollCharts().then(() => { if (sheetKey) { renderSheet(); csRefresh(); } }).catch(function (er) { MC.warn("promise catch", er); });
});
}
if (!QT.visBound) {
QT.visBound = true;
MC.onVisible(() => {
if (document.hidden) return;
          // 탭으로 돌아오면 다음 주기를 기다리지 않고 바로 한 번 맞춘다.
clearTimeout(QT.pollTimer);
qtCycle();
qtPollCharts().then(() => { if (sheetKey) renderSheet(); }).catch(function (er) { MC.warn("promise catch", er); });
})
}
qtPaintStrip();
if (MC.__impl.deep) fdStart();   // 수급·주도주·뉴스 — 딥 청크가 로드되면 그 안에서 시작한다
}

    // ── 장중 1분봉 스파크라인 · 당일 레인지 · 목표 게이지 ────────────────
function qtSparkSvg(ch) {
const pts = (ch && Array.isArray(ch.points) ? ch.points : [])
.filter(p => p && Number.isFinite(Number(p[1])));
if (pts.length < 2) return `<svg class="h-spark is-empty" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"></svg>`;
const prevClose = Number(ch.prevClose) || 0;
const vals = pts.map(p => Number(p[1]));
      // 스파크라인은 당일 흐름만으로 축을 잡는다 — 전일 종가까지 넣으면 선이 바닥에 깔려 모양이 사라진다.
const lo = Math.min(...vals);
const hi = Math.max(...vals);
const span = (hi - lo) || 1;
const w = 100, h = 24, pad = 3;
const X = i => (i / (vals.length - 1)) * w;
const Y = v => pad + (1 - (v - lo) / span) * (h - pad * 2);
const last = vals[vals.length - 1];
const up = prevClose ? last >= prevClose : last >= vals[0];
const color = up ? "var(--up)" : "var(--down)";
const baseY = (prevClose && prevClose >= lo && prevClose <= hi) ? Y(prevClose).toFixed(1) : null;
const line = vals.map((v, i) => X(i).toFixed(1) + "," + Y(v).toFixed(1)).join(" ");
return `<span class="h-spark-wrap"><svg class="h-spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">` +
(baseY != null ? `<line x1="0" y1="${baseY}" x2="${w}" y2="${baseY}" stroke="var(--line-2)" stroke-width="1" stroke-dasharray="2 3" vector-effect="non-scaling-stroke"/>` : "") +
        `<polyline points="${line}" fill="none" stroke="${color}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>` +
        `<rect x="${(X(vals.length - 1) - 1.2).toFixed(1)}" y="${(Y(last) - 1.2).toFixed(1)}" width="2.4" height="2.4" rx="1.2" fill="${color}"/>` +
        `</svg>` +
        // v10 — 현재가 끝점의 살아 있는 핑 닷(확산 링). 종목마다 다른 박자로 울린다.
        `<i class="h-ping" style="top:${((Y(last) / h) * 100).toFixed(1)}%;--pc:${color};--dl:${(vals.length * 113) % 2100}ms"></i></span>`;
}
function qtRangeHtml(q) {
if (!q) return "";
const lo = Number(q.low), hi = Number(q.high), px = Number(q.price);
if (!(lo > 0 && hi > 0 && hi > lo && px > 0)) return "";
const p = Math.max(0, Math.min(100, ((px - lo) / (hi - lo)) * 100));
return `<div class="h-scale" title="당일 저 ${lo.toLocaleString()} · 고 ${hi.toLocaleString()} · 현재 ${px.toLocaleString()}">` +
        `<span class="h-scale-k">당일</span><b>${lo.toLocaleString()}</b>` +
        `<span class="h-range"><i class="h-range-track"></i><i class="h-range-dot" style="left:${p.toFixed(1)}%"></i></span>` +
        `<b>${hi.toLocaleString()}</b></div>`;
}
function qtFootHtml(s, q, tgt) {
const cur = Number(s.cur) || 0;
const avg = Number(s.avg) || 0;
      // 손절선은 젠포트가 준 값이 우선, 없으면 내 설정(기본 -7%)으로 계산한다.
const gpStop = QT.stops[qtNorm(s.name)] || 0;
const stopPct = spotClamp(Number(SPOT.stop) || -7, -50, -0.5);
const stop = gpStop > 0 ? gpStop : (avg > 0 ? avg * (1 + stopPct / 100) : 0);
const parts = [];
if (tgt > 0 && cur > 0 && stop > 0 && stop < tgt) {
const at = v => Math.max(0, Math.min(100, ((v - stop) / (tgt - stop)) * 100));
const hit = cur >= tgt;
const lo = at(Math.min(avg || cur, cur)), hi = at(Math.max(avg || cur, cur));
const up = !avg || cur >= avg;
const gap = (tgt / cur - 1) * 100;
const title = `손절 ${Math.round(stop).toLocaleString()}원${gpStop ? " (젠포트)" : ` (내 설정 ${stopPct}%)`} · 평단 ${Math.round(avg).toLocaleString()}원 · 목표 ${tgt.toLocaleString()}원`;
parts.push(`<div class="h-goal" title="${escHtml(title)}">`
+ `<span class="h-goal-k">손절 <b>${Math.round(stop).toLocaleString()}</b></span>`
+ `<span class="h-goal-tr"><i class="h-goal-fill${up ? "" : " is-down"}" style="left:${lo.toFixed(1)}%;width:${(hi - lo).toFixed(1)}%"></i>`
+ (avg > 0 ? `<i class="h-goal-avg" style="left:${at(avg).toFixed(1)}%"></i>` : "")
+ `<i class="h-goal-dot${hit ? " is-hit" : up ? "" : " is-down"}" style="left:${at(cur).toFixed(1)}%"></i></span>`
+ `<span class="h-goal-k is-tgt">목표 <b>${tgt.toLocaleString()}</b></span>`
+ `<em class="h-goal-pct">${hit ? "도달" : (gap > 0 ? "+" : "") + gap.toFixed(1) + "%"}</em>`
+ `</div>`);
} else if (tgt > 0 && cur > 0) {
parts.push(`<div class="h-goal"><span class="h-goal-k is-tgt">목표 <b>${tgt.toLocaleString()}</b> · ${cur >= tgt ? "도달" : "+" + (((tgt / cur) - 1) * 100).toFixed(1) + "% 남음"}</span></div>`);
}
if (q && Number(q.volume) > 0) {
parts.push(`<span class="h-vol">거래량 <b>${moVol(q.volume)}</b></span>`);
}
if (!parts.length) return "";
const goal = parts.filter(p => p.indexOf("h-goal") >= 0).join("");
const rest = parts.filter(p => p.indexOf("h-goal") < 0).join("");
return goal + (rest ? `<div class="h-foot">${rest}</div>` : "");
}
    // 이름 바로 아래 — 현재가·당일 등락(전일 대비). 숫자가 없으면 아무것도 그리지 않는다.
    //  등락률 숫자는 span 으로 빼 둔다 — 값이 바뀌면 그 자리만 굴러가게(숫자 롤링).
function qtUsDayHtml(q) {
if (!q) return "";
const pct = Number(q.pct);
if (!Number.isFinite(pct)) return "";
const diff = Number(q.diff);
const cls = pct > 0 ? "c-up" : pct < 0 ? "c-down" : "c-flat";
const d = Number.isFinite(diff) && diff !== 0 ? (diff > 0 ? "+$" : "-$") + Math.abs(diff).toFixed(2) + " " : "";
const sg = pct > 0 ? "+" : pct < 0 ? "-" : "";
return `<em class="h-day ${cls}">${d}(${sg}${Math.abs(pct).toFixed(2)}%)</em>`;
}
function qtDayHtml(q) {
if (!q) return "";
const pct = Number(q.pct);
if (!Number.isFinite(pct)) return "";
const diff = Number(q.diff);
const cls = pct > 0 ? "c-up" : pct < 0 ? "c-down" : "c-flat";
const d = Number.isFinite(diff) && diff !== 0 ? (diff > 0 ? "+" : "-") + Math.round(Math.abs(diff)).toLocaleString() + " " : "";
const sg = pct > 0 ? "+" : pct < 0 ? "-" : "";
return `<em class="h-day ${cls}">${d}(${sg}${Math.abs(pct).toFixed(2)}%)</em>`;
}
function shortUsName(s) {
      // "Frontier Group Holdings, Inc." → 꼬리 법인격을 여러 번 벗긴다(Holdings, Inc. 둘 다)
let t = String(s || "");
for (let i = 0; i < 3; i++) {
const n = t.replace(/\s*,?\s*(Inc\.?|Incorporated|Corporation|Corp\.?|Holdings|Company|Limited|Ltd\.?|plc|N\.V\.?|S\.A\.?|SE)$/i, "").trim();
if (n === t) break;
t = n;
}
t = t.replace(/\s{2,}/g, " ");
return t.length > 22 ? t.slice(0, 21).trim() + "…" : t;
}

async function fdGet(qs) {
try {
const r = await MC.apiFetch(QT.url + "/" + qs, { cache: "no-store" });
if (!r.ok) return null;
const j = await r.json();
return j && j.ok === true ? j : null;
} catch (e) { return null; }
}

function fdShortQty(v) {
if (v == null || !Number.isFinite(Number(v))) return "—";
const n = Number(v), a = Math.abs(n);
let s;
if (a >= 100000000) s = (a / 100000000).toFixed(2) + "억";
else if (a >= 10000) s = (a / 10000).toFixed(a >= 100000 ? 0 : 1) + "만";
else s = a.toLocaleString();
return (n > 0 ? "+" : n < 0 ? "-" : "") + s;
}
function fdCls(v) { return v > 0 ? "c-up" : v < 0 ? "c-down" : "c-flat"; }
function fdSupOf(code) { const rows = code ? FD.supply[code] : null; return rows && rows.length ? rows : null; }
function fdDayLabel(d, withYear) {
const s = String(d || "");
if (s.length !== 8) return "";
return (withYear ? s.slice(0, 4) + "." : "") + `${s.slice(4, 6)}.${s.slice(6, 8)}`;
}

    // 보유 종목 줄에 붙는 한 줄 — 외인/기관 최근 거래일 순매수
function hSupHtml(name) {
const rows = fdSupOf(qtCodeOf(name));
if (!rows) return "";
const r = rows[0];
const day = fdDayLabel(r.date);
return `<div class="h-sup" title="네이버 금융 투자자별 매매동향 · ${day} 기준 (단위 주)">` +
        `<span class="k">외인</span><b class="${fdCls(r.foreign)}">${fdShortQty(r.foreign)}</b>` +
        `<span class="k">기관</span><b class="${fdCls(r.organ)}">${fdShortQty(r.organ)}</b>` + `</div>`;
}

    // 체결 시각 표기 — 시각을 모르는 건(00:00:00)은 '—'로 둔다.
    // 키움 proc_tm(01:0x, 같은 초에 몰린 값)은 체결 시각이 아니라 결제·처리 배치 시각이라
    // 시각을 지어내지 않고, 타임라인 순서만 이 값으로 세운다.
function tradeHM(t) {
const raw = String((t && t.time) || "");
const m = raw.match(/^(\d{1,2}):(\d{2})/);
if (!m || (m[1] === "00" && m[2] === "00")) return "—";
return String(Number(m[1])).padStart(2, "0") + ":" + m[2];
}

    // ── 오늘 체결 타임라인 ────────────────────────────────────────
    // data.json의 거래내역 + kiwoom_live.json의 trades/trades_isa 를 id로 한 번만 합친다.
    // data.json 쪽에 날짜만 어긋난 사본(settle-2bd 추정)이 있으면 동기화 파일 값(확정)을 쓴다.
function mergedTradeList() {
const byId = new Map();
const push = t => {
if (!t || !t.date) return;
const id = t.id || [t.date, t.time, t.symbol, t.side, t.qty, t.amount].join("|");
const prev = byId.get(id);
if (!prev) { byId.set(id, t); return; }
if (prev.date_basis && !t.date_basis) byId.set(id, t);
};
(payload.trades || []).forEach(push);
if (kwLiveRaw) {
(kwLiveRaw.trades || []).forEach(push);
(kwLiveRaw.trades_isa || []).forEach(push);
}
return [...byId.values()].sort((a, b) =>
(String(b.date) + String(b.time || "")).localeCompare(String(a.date) + String(a.time || "")));
}

function startLiveRefresh() {
if (liveTimer) MC.offTimer(liveTimer);
liveTimer = MC.every("liveRefresh", 30000, async () => {
        // 같은 주기에 젠포트 예정 종목도 다시 읽는다(PC가 09:00보다 늦게 올려도 화면이 따라간다).
try {
const g = await fetch("./genport_live.json?t=" + Date.now(), { cache: "no-store" });
if (g.ok) {
const gj = await g.json();
if (gj) { genportLive = gj; renderGenportPanels(); qtSyncCodes(); }
}
} catch (e) { MC.warn("tab-portfolio.js:2510 startLiveRefresh", e); }
try {
let r = await fetch("./kiwoom_live_summary.json?t=" + Date.now(), { cache: "no-store" });
if (!r.ok) r = await fetch("./kiwoom_live.json?t=" + Date.now(), { cache: "no-store" });
if (!r.ok) return;
const kl = await r.json();
if (applyKiwoomLive(kl)) {
            // 파일이 더 새 값으로 갈렸으니 시세 기준값도 새로 잡는다.
qtBuildMap(); qtCaptureBase(); qtApply();
if (!customRange) renderAll();
if (document.getElementById("journalView").style.display !== "none") renderJournal();
}
} catch (e) { MC.warn("tab-portfolio.js:2522 startLiveRefresh", e); }
});   // 30초마다 — 키움 동기화 간격에 맞춰 라이브 카운터와 같이 움직인다.
if (liveTimer) liveTimer.last = Date.now();
startOkxRefresh();
}
     // instId → 계약 1장의 기초자산 수량

async function okxJson(url) {
const r = await MC.apiFetch(url, { cache: "no-store" });
if (!r.ok) throw new Error("okx " + r.status);
return r.json();
}
async function okxContractSize(instId) {
if (okxCtVal[instId]) return okxCtVal[instId];
const j = await okxJson(`https://www.okx.com/api/v5/public/instruments?instType=SWAP&instId=${encodeURIComponent(instId)}`);
const row = (j.data || [])[0];
const v = row ? Number(row.ctVal) : NaN;
if (Number.isFinite(v) && v > 0) okxCtVal[instId] = v;
return okxCtVal[instId] || 0;
}
function okxPosDir(p) {
if (p.posSide === "short") return -1;
if (p.posSide === "long") return 1;
return Number(p.pos) < 0 ? -1 : 1;
}
function okxPosLabel(p) {
return (okxPosDir(p) > 0 ? "롱" : "숏") + (p.lever ? ` ${p.lever}x` : "");
}
function okxOpenPositions() {
return ((payload && payload.latest.okx && payload.latest.okx.positions) || [])
.filter(p => Math.abs(Number(p.pos)) > 0);
}
function okxClockLabel() {
const d = new Date();
return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
}

async function okxMarkPrice(instId) {
      // 한 번 실패했다고 2분을 통째로 놓치지 않도록 한 번 더 시도한다.
for (let i = 0; i < 2; i++) {
try {
const j = await okxJson(`https://www.okx.com/api/v5/public/mark-price?instType=SWAP&instId=${encodeURIComponent(instId)}`);
const d = (j.data || [])[0];
const v = d ? Number(d.markPx) : NaN;
if (Number.isFinite(v) && v > 0) return v;
} catch (e) {
window.__okxErr = "mark " + e;
await new Promise(r => setTimeout(r, 1200));
}
}
return NaN;
}

async function refreshOkxLive() {
if (!payload || document.hidden) return;
const okx = payload.latest.okx;
const positions = okxOpenPositions();
if (!okx || !positions.length) return;
      // data.json의 마지막 기록이 오늘일 때만 실시간으로 밀어 넣는다(지난 기록을 흔들지 않게).
const hist0 = payload.history || [];
const lastRow = hist0[hist0.length - 1];
if (!lastRow || String(lastRow.date) !== localYmdStr(Date.now())) return;
try {
await Promise.all(positions.map(p => okxContractSize(p.instId).catch(() => 0)));
const marks = await Promise.all(positions.map(p => okxMarkPrice(p.instId)));
const rate = usdKrwRate() || 1347;
let deltaUsd = 0, moved = 0;
positions.forEach((p, i) => {
const mark = marks[i];
if (!Number.isFinite(mark) || mark <= 0) return;
const ct = okxCtVal[p.instId] || 0;
const contracts = Math.abs(Number(p.pos) || 0);
const avg = Number(p.avgPx) || 0;
const oldUpl = Number(p.upl) || 0;
const newUpl = (ct && contracts && avg) ? (mark - avg) * contracts * ct * okxPosDir(p) : oldUpl;
const oldRatio = Number(p.uplRatio);
const margin = (Number.isFinite(oldRatio) && oldRatio !== 0) ? Math.abs(oldUpl / oldRatio) : 0;
deltaUsd += newUpl - oldUpl;
p.markPx = String(mark);
p.upl = newUpl.toFixed(2);
if (margin > 0) p.uplRatio = (newUpl / margin).toFixed(4);
moved += 1;
});
if (!moved) return;

const deltaKrw = Math.round(deltaUsd * rate);
if (deltaKrw !== 0) {
okx.total_usd = +(okx.total_usd + deltaUsd).toFixed(2);
okx.total_krw = Math.round(okx.total_usd * rate);
okx.trading_usd = +(okx.trading_usd + deltaUsd).toFixed(2);
okx.trading_krw = Math.round(okx.trading_usd * rate);
okx.pnl_usd = +(okx.pnl_usd + deltaUsd).toFixed(2);
okx.pnl_pct = (okx.total_usd - okx.pnl_usd) > 0 ? +((okx.pnl_usd / (okx.total_usd - okx.pnl_usd)) * 100).toFixed(2) : 0;
(okx.holdings || []).forEach(h => {
if (!/^USDT \(Trading\)/.test(h.name)) return;
h.usd = +(h.usd + deltaUsd).toFixed(2);
h.krw = Math.round(h.usd * rate);
});
          // 기간 요약(전체·OKX)은 실제 자산에서 다시 계산한다.
syncPeriodSummaryNow();
const hist = payload.history || [];
const last = hist[hist.length - 1];
if (last) {
last.okx_krw = okx.total_krw;
last.total_krw = (last.kiwoom_krw || 0) + (last.kiwoom_isa_krw || 0) + last.okx_krw;
last.okx_inv_krw = Math.round((last.okx_inv_krw || 0) + deltaKrw);
last.inv_krw = (last.kw_inv_krw || 0) + (last.kw_isa_inv_krw || 0) + last.okx_inv_krw;
}
}
okxLive = { label: okxClockLabel(), count: positions.length };
if (!customRange) renderAll();
else { renderOkxLiveNote(); renderOkxPositions(); }
} catch (e) { window.__okxErr = String(e); /* 다음 주기에 다시 시도 */ }
}

function startOkxRefresh() {
if (okxTimer) MC.offTimer(okxTimer);
refreshOkxLive();
okxTimer = MC.every("okxLive", 120000, refreshOkxLive);
}

function renderOkxLiveNote() {
const el = document.getElementById("okxLiveLine");
if (!el) return;
if (!okxLive || (currentAcct !== "okx" && currentAcct !== "all")) { el.style.display = "none"; el.innerHTML = ""; return; }
el.style.display = "flex";
el.innerHTML = `<span class="live-dot-sm"></span><span>마크 <b>${okxLive.label}</b> 기준 · 2분 자동 갱신 (열린 포지션 ${okxLive.count}건)</span>`;
}

function renderOkxPositions() {
const block = document.getElementById("okxPosBlock");
if (!block || !payload) return;
const positions = okxOpenPositions();
if (!positions.length || (currentAcct !== "okx" && currentAcct !== "all")) { block.style.display = "none"; return; }
block.style.display = "block";
const sumUpl = positions.reduce((a, p) => a + (Number(p.upl) || 0), 0);
const metaEl = document.getElementById("okxPosMeta");
metaEl.textContent = `평가손익 ${fmtUsd(sumUpl)}`;
metaEl.className = "meta-time " + (sumUpl > 0 ? "c-up" : sumUpl < 0 ? "c-down" : "c-flat");
document.getElementById("okxPosRows").innerHTML = positions.map(p => {
const upl = Number(p.upl) || 0;
const rt = (Number(p.uplRatio) || 0) * 100;
const cls = upl > 0 ? "c-up" : upl < 0 ? "c-down" : "c-flat";
const qty = Math.abs(Number(p.pos) || 0);
const px = v => Number(v).toLocaleString(undefined, { maximumFractionDigits: 2 });
return `<div class="holding-row">
          <div class="h-left">
            <div class="h-name">${p.instId} <span class="badge">${okxPosLabel(p)}</span></div>
            <div class="h-sub">${qty}계약 · 평단 $${px(p.avgPx)} → 마크 $${px(p.markPx)}</div>
          </div>
          <div class="h-right">
            <div class="h-val ${cls}">${fmtUsd(upl)}</div>
            <div class="h-pnl ${cls}">${fmtPct(rt)}</div>
          </div>
        </div>`;
}).join("");
}

    // 지표 격자의 칸 수가 열 수와 맞지 않으면 빈 칸이 선색으로 남는다 — 흰 칸을 채워 넣는다.
function padStatGrids() {
document.querySelectorAll(".stat-grid, .stat-grid-3, .stat-grid--lot").forEach(el => {
el.querySelectorAll(":scope > .stat-item.is-pad").forEach(n => n.remove());
const cols = (getComputedStyle(el).gridTemplateColumns || "").split(" ").filter(Boolean).length;
if (!cols || !el.clientWidth) return;
const cells = [...el.querySelectorAll(":scope > .stat-item")];
if (!cells.length) return;
        // 좁은 화면에서는 홀수 칸의 마지막 칸이 한 줄을 다 쓰므로(아래 미디어쿼리), 빈 칸을 채우지 않는다.
if (window.innerWidth <= 899) return;
        // 한 줄 전체를 차지하는 칸(설명줄)은 '칸'으로 세지 않는다.
const wide = cells.filter(c => c.getBoundingClientRect().width >= el.clientWidth * 0.9);
const narrow = cells.filter(c => wide.indexOf(c) < 0);
const rem = narrow.length % cols;
if (!rem) return;
const tailWide = wide.length && cells[cells.length - 1] === wide[wide.length - 1] ? wide[wide.length - 1] : null;
for (let i = 0; i < cols - rem; i++) {
const d = document.createElement("div");
d.className = "stat-item is-pad";
if (tailWide) el.insertBefore(d, tailWide); else el.appendChild(d);
}
});
}

    // 히어로 숫자는 '원'을 작게 붙이고, 5초 시세가 바뀌면 자리마다 굴러 올라간다(≈430ms).
function setHeroVal(el, num) {
if (!el) return;
const target = Math.round(Number(num || 0));
el.dataset.v = String(target);
      // 금액 가리기 — 오도미터 대신 같은 크기의 점. 다시 켜면 아래에서 처음부터 세운다.
if (privIsOn()) {
el.__odoHost = null;
el.innerHTML = `<span class="priv-dots">••••••</span><span class="won">원</span>`;
return;
}
let odo = el.__odoHost;
if (!odo || !odo.isConnected) {
el.innerHTML = `<span class="odo"></span><span class="won">원</span>`;
odo = el.querySelector(".odo");
el.__odoHost = odo;
}
if (!odo) return;
const prev = odo.__odo ? odo.__odo.num : target;
odoLoop(odo, target, prev, 0);
if (prev !== target) tickFlash(el, target > prev ? 1 : -1);
}

    /* 계좌 카드 한 줄 (시안 B: 이름·계좌번호 + 보조 설명, 오른쪽에 금액) */
function neVal(v, err) {
if (err) return '<span class="dash">—</span>';
return `${Number(v || 0).toLocaleString()}<small>원</small>`;
}

    // '주식 3,276,680 · 현금 3,416,059' 처럼 숫자 구간이 줄 끝에서 라벨과 갈라지지 않게
    // 구간마다 nowrap 을 씀다 — 줄바꿈은 ' · ' 뒤에서만 일어난다.
function nwJoin(parts) {
return parts.map(p => `<span class="nw">${p}</span>`).join(" · ");
}
    // 계좌 줄의 '주식 + 현금'이 계좌 금액(매도비용을 뺀 정산 예상)과 1원까지 맞도록 차감액을 함께 적는다.
    //  5초 틱 패치도 같은 식을 쓰도록 바깥에 둔다(값만 갱신되는 순간 sub 줄이 낡지 않게).
function feeLine(stk, cash, val) {
const gap = Math.max(0, Math.round(Number(stk || 0) + Number(cash || 0) - Number(val || 0)));
return gap > 0
? nwJoin([`주식 ${Number(stk || 0).toLocaleString()}`, `현금 ${Number(cash || 0).toLocaleString()}`, `매도비용·세금 ${gap.toLocaleString()}`])
: nwJoin([`주식 ${Number(stk || 0).toLocaleString()}`, `현금 ${Number(cash || 0).toLocaleString()}`]);
}

function acctRowHtml(name, no, sub, valHtml, cls, extra) {
const dot = ACCT_DOT[name];
return `<div class="acct ${extra || ""}">
        <div class="acct-info">
          <div class="nm">${dot ? `<i class="acct-dot ${dot}"></i>` : ""}${escHtml(name)}${no ? `<em>${escHtml(no)}</em>` : ""}</div>
          ${sub ? `<div class="sub">${sub}</div>` : ""}
        </div>
        <div class="val num ${cls || ""}">${valHtml}</div>
      </div>`;
}

    // 키움 ISA 조회 상태 — PC가 남긴 error/stale 흔적과 data.json 값을 함께 본다.
    //   ok    : 값이 최신
    //   stale : 값은 있으나 마지막 성공 시점 값 (stale_at/ stale 플래그)
    //   error : 값이 아예 없고 조회가 실패 (0원으로 오해되지 않게 '—'로 표시)
function isaStatus() {
const live = (kwLiveRaw && typeof kwLiveRaw === "object") ? kwLiveRaw : {};
const d = (payload && payload.latest && payload.latest.kiwoom_isa) || {};
const err = String(live.kiwoom_isa_error || d.isa_error || "").trim();
const errAt = String(live.kiwoom_isa_error_at || d.isa_error_at || "");
const staleAt = String(live.kiwoom_isa_stale_at || d.isa_stale_at || "");
const hasVal = Number(d.total_est_krw || 0) > 0;
if (hasVal && (staleAt || d.stale)) return { kind: "stale", at: staleAt || errAt, err, errAt, lastOk: staleAt || "" };
if (err && !hasVal) return { kind: "error", at: errAt, err, errAt, lastOk: "" };
return { kind: "ok", at: "", err: "", errAt: "", lastOk: "" };
}

    // PC가 보내는 사유에는 이미 '실패'가 들어 있는 경우가 많아 접두어를 중복시키지 않는다.
function isaErrLine(reason) {
const t = String(reason || "").trim();
if (!t) return "ISA 조회 실패 · 자동매매 PC가 다음 주기에 다시 시도합니다";
return /실패|오류|error/i.test(t) ? t : "ISA 조회 실패 · " + t;
}

    /* ── ISA 동기화 상태 뱃지 ─────────────────────────────────────────────
       PC 동기화(kiwoom_sync.ps1)가 ISA 조회에 실패하면 kiwoom_isa_stale_at 에 '마지막 정상 시각'을,
       kiwoom_isa_error/…_error_at 에 사유·실패 시각을 남기고 직전 잔고를 그대로 실어 보낸다.
       화면은 그 직전 잔고로 보정해 보여 주는 중이라는 사실과 마지막 정상 시각을 명확히 알린다. */
function isaBadgePaint() {
if (!payload) return;
const st = isaStatus();
const view = document.getElementById("portfolioView");
if (!view) return;
let el = document.getElementById("isaStaleBadge");
if (st.kind === "ok") { if (el) el.remove(); return; }
if (!el) {
el = document.createElement("div");
el.id = "isaStaleBadge";
el.setAttribute("role", "status");
const anchor = document.getElementById("acctTabs");
if (anchor && anchor.parentElement) anchor.insertAdjacentElement("afterend", el);
else view.insertBefore(el, view.firstChild);
}
const isa = (payload.latest || {}).kiwoom_isa || {};
if (st.kind === "stale") {
const lastOk = String(st.at || "").slice(5, 16).replace("T", " ");
const when = st.errAt ? String(st.errAt).slice(5, 16) : "";
el.className = "isa-stale-badge is-stale";
el.innerHTML = '<b>ISA 동기화 지연</b> · 직전 잔고 <span class="num">' + Math.round(Number(isa.total_est_krw || 0)).toLocaleString() + '원</span> 그대로 유지'
+ ' · 마지막 정상 <span class="num">' + escHtml(lastOk || "-") + "</span>"
+ (when ? ' · 감지 <span class="num">' + escHtml(when) + "</span>" : "")
+ (st.err ? ' · <span class="why">' + escHtml(isaErrLine(st.err)) + "</span>" : "");
el.title = "자동매매 PC가 키움 ISA 잔고 조회에 실패해 마지막 정상 잔고(" + (lastOk || "-") + ")를 그대로 보여 주고 있습니다. 합계에도 이 직전 잔고가 포함됩니다.";
} else {
el.className = "isa-stale-badge is-error";
el.innerHTML = '<b>ISA 조회 실패</b> · ' + escHtml(isaErrLine(st.err))
+ (st.at ? ' · <span class="num">' + escHtml(String(st.at).slice(5, 16)) + "</span>" : "");
el.title = "ISA 잔고를 한 번도 받지 못했습니다 — 합계에서 ISA를 빼고 보여 줍니다.";
}
}

function setHeroAcct(txt) {
const el = document.getElementById("heroAcct");
if (el) el.textContent = txt;
}

    // ── 배당 · 분배금 ────────────────────────────────────────────────
    // data.json의 dividends.items는 종목별 '주당 배당'과 '일정'만 담는다. 금액은 화면에 보이는
    // 보유 수량으로 그때그때 곱해 계산한다 — 보유 카드의 수량과 배당 카드의 금액이 어긋나지 않게.
function dividendItems() {
const d = payload && payload.dividends;
return (d && Array.isArray(d.items)) ? d.items : [];
}
function dividendOf(name) {
const n = String(name || "").trim();
return dividendItems().find(it => String(it.name || "").trim() === n) || null;
}
function dvPayKey(next) {
const m = String((next && next.pay_date) || "").match(/^(\d{4})-(\d{2})(?:-(\d{2}))?$/);
return m ? (+m[1] * 10000 + +m[2] * 100 + (+m[3] || 1)) : Infinity;
}
function todayKey() {
const d = new Date();
return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}
function dvDateLabel(next) {
const s = String((next && next.pay_date) || "");
const y = new Date().getFullYear();
let m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
if (m) return (+m[1] === y) ? `${+m[2]}/${+m[3]}` : `${m[1]}.${+m[2]}.${+m[3]}`;
m = s.match(/^(\d{4})-(\d{2})$/);
if (m) return `${m[1]}년 ${+m[2]}월`;
return s;
}

    // 지금 화면의 계좌 합 — 히어로 큰 숫자와 같은 산식이다.
    // 지금 보고 있는 계좌의 주식 보유 목록 (OKX 선물·코인은 여기 없다)
function moHoldList() {
if (!payload || currentAcct === "okx") return [];
const keys = currentAcct === "all" ? ["kiwoom", "kiwoom_isa", "toss", "mirae"]
: [currentAcct === "isa" ? "kiwoom_isa" : currentAcct];
const out = [];
keys.forEach(k => {
const a = (payload.latest || {})[k] || {};
(Array.isArray(a.stocks) ? a.stocks : []).forEach(s => {
const name = String(s.name || "");
if (!name) return;
const code = qtCodeOf(name);
const isUS = String(s.market || "").toUpperCase() === "US";
const q = isUS ? qtUsOf(code) : (code ? QT.quotes[code] : null);
out.push({
acct: k === "kiwoom_isa" ? "isa" : k,
name, code, isUS,
qty: Number(s.qty) || 0,
cur: Number(s.cur) || 0,
avg: Number(s.avg) || 0,
evlt: Number(s.evlt) || 0,
pct: q && Number.isFinite(Number(q.pct)) ? Number(q.pct) : null,
q,
});
});
});
return out;
}

    // 1분 자산 곡선 — 각 종목의 분봉을 시간축에 맞추고, 관측이 없는 분은 직전가를 이월한다.

function moVol(v) {
const n = Number(v) || 0;
if (n <= 0) return "—";
if (n >= 1e8) return (n / 1e8).toFixed(2) + "억주";
if (n >= 1e4) return (n / 1e4).toFixed(1) + "만주";
return n.toLocaleString() + "주";
}
    // 장중 거래량 페이스 — 09:00부터 지난 분으로 나눈 분당 체결량
function moPace(q) {
const v = Number(q && q.volume) || 0;
if (v <= 0) return "";
const d = new Date();
const mins = d.getHours() * 60 + d.getMinutes() - 9 * 60;
if (mins < 5) return "";
return "분당 " + moVol(Math.round(v / Math.min(mins, 390)));
}

    // ── 포트폴리오 히트맵 (트리맵) ─────────────────────────────────
    // 트리맵 — 정사각형에 가깝게 나누는 squarify(Bruls). 면적 비율은 그대로 두고 모양만 고른다.
function moWorstRatio(row, side) {
const sum = row.reduce((a, r) => a + r.a, 0);
let mx = -Infinity, mn = Infinity;
row.forEach(r => { if (r.a > mx) mx = r.a; if (r.a < mn) mn = r.a; });
if (!sum || !side || !mn) return Infinity;
const s2 = side * side;
return Math.max((s2 * mx) / (sum * sum), (sum * sum) / (s2 * mn));
}
function moTreemap(items, x, y, w, h, out) {
let rest = items.slice();
let guard = 0;
while (rest.length && guard++ < 400) {
if (w <= 0.5 || h <= 0.5) { rest.forEach(r => out.push(Object.assign({}, r, { x, y, w: 0, h: 0 }))); return; }
const side = Math.min(w, h);
let row = [rest[0]], i = 1, cur = moWorstRatio(row, side);
while (i < rest.length) {
const next = row.concat([rest[i]]);
const nr = moWorstRatio(next, side);
if (nr > cur) break;
row = next; cur = nr; i++;
}
const sum = row.reduce((a, r) => a + r.a, 0);
if (w >= h) {
const cw = sum / h;
let cy = y;
row.forEach(r => { const rh = r.a / (cw || 1); out.push(Object.assign({}, r, { x, y: cy, w: cw, h: rh })); cy += rh; });
x += cw; w -= cw;
} else {
const rh = sum / w;
let cx = x;
row.forEach(r => { const rw = r.a / (rh || 1); out.push(Object.assign({}, r, { x: cx, y, w: rw, h: rh })); cx += rw; });
y += rh; h -= rh;
}
rest = rest.slice(i);
}
}
function moSetHoldView(v, btn) {
MO.hold = v === "heat" ? "heat" : "list";
const grid = document.querySelector("#portfolioView .hold-grid");
const heat = document.getElementById("heatCard");
const bl = document.getElementById("hvList"), bh = document.getElementById("hvHeat");
if (grid) grid.style.display = MO.hold === "list" ? "" : "none";
if (heat) heat.hidden = MO.hold !== "heat";
[[bl, "list"], [bh, "heat"]].forEach(([el, key]) => {
if (!el) return;
const on = MO.hold === key;
el.classList.toggle("is-on", on);
el.setAttribute("aria-selected", on ? "true" : "false");
});
if (MO.hold === "heat") moRenderHeat();
}
function moRenderHeat() {
const card = document.getElementById("heatCard");
const wrap = document.getElementById("tmWrap");
if (!card || !wrap || !payload) return;
const meta = document.getElementById("tmMeta");
const holds = moHoldList();
const sumEv = holds.reduce((a, h) => a + h.evlt, 0);
if (!holds.length) {
wrap.innerHTML = `<div class="tm-empty">이 계좌에는 히트맵으로 볼 주식 보유가 없습니다</div>`;
if (meta) meta.textContent = "—";
return;
}
const rect = wrap.getBoundingClientRect();
const W = Math.max(260, Math.round(rect.width || 720));
const H = Math.max(200, Math.round(rect.height || 360));
if (W < 520) {
wrap.classList.add("is-list");
const rows = holds.slice().sort((a, b) => b.evlt - a.evlt);
const maxAbsN = Math.max(1, ...rows.map(h => Math.abs(Number(h.pct) || 0)));
wrap.innerHTML = rows.map(h => {
const p = h.pct;
const weight = sumEv ? (h.evlt / sumEv) * 100 : 0;
const alpha = p == null ? 0 : 0.10 + 0.26 * Math.min(1, Math.abs(p) / maxAbsN);
const bg = p == null ? "rgba(23,21,15,0.045)"
: p > 0 ? `rgba(191,59,47,${alpha.toFixed(3)})`
: p < 0 ? `rgba(32,90,158,${alpha.toFixed(3)})` : "rgba(23,21,15,0.05)";
const pTxt = p == null ? "—" : (p > 0 ? "+" : p < 0 ? "−" : "") + Math.abs(p).toFixed(2) + "%";
const pCls = p == null || p === 0 ? "c-flat" : p > 0 ? "c-up" : "c-down";
return `<div class="tm-row" role="button" tabindex="0" data-k="${escHtml(h.acct + ":" + h.name)}"` +
            ` title="${escHtml(h.name + " · " + h.qty + "주 · " + h.evlt.toLocaleString() + "원")}" aria-label="${escHtml(h.name)} 상세">` +
            `<i class="tm-fill" style="width:${weight.toFixed(1)}%;background:${bg}"></i>` +
            `<span class="tm-rn">${escHtml(h.name)}</span>` +
            `<span class="tm-rv ${pCls}">${pTxt}</span>` +
            `<span class="tm-rw">${weight.toFixed(1)}%</span>` +
          `</div>`;
}).join("");
if (meta) meta.textContent = `${rows.length}종목 · 주식 ${sumEv.toLocaleString()}원 · 비중 막대`;
return;
}
wrap.classList.remove("is-list");
      // 작은 종목이 종이처럼 얇게 찢어지지 않도록 최소 면적만 살짝 올려 준다(칸 안 숫자는 실제 비중).
const floor = sumEv * 0.012;
const items = holds.map(h => Object.assign({}, h, {
w: Math.max(floor, h.evlt || 0),
weight: sumEv ? (h.evlt / sumEv) * 100 : 0,
})).sort((a, b) => b.w - a.w);
const wSum = items.reduce((a, h) => a + h.w, 0) || 1;
items.forEach(h => { h.a = (h.w / wSum) * W * H; });
const out = [];
moTreemap(items, 0, 0, W, H, out);
const maxAbs = Math.max(1, ...items.map(h => Math.abs(Number(h.pct) || 0)));
      // 좁은 칸에서는 ETF 브랜드 접두어를 떼고 보여 준다. 같은 이름이 둘이면 브랜드를 남겨 구분한다.
const shortOf = n => String(n).replace(/^(TIGER|KODEX|ACE|SOL|PLUS)\s+/, "");
const shortCnt = {};
items.forEach(h => { const k = shortOf(h.name); shortCnt[k] = (shortCnt[k] || 0) + 1; });
wrap.innerHTML = out.map(r => {
const p = r.pct;
const intens = p == null ? 0 : Math.min(1, Math.abs(p) / maxAbs);
const alpha = p == null ? 0 : 0.10 + 0.26 * intens;
const bg = p == null ? "rgba(23,21,15,0.045)"
: p > 0 ? `rgba(191,59,47,${alpha.toFixed(3)})`
: p < 0 ? `rgba(32,90,158,${alpha.toFixed(3)})` : "rgba(23,21,15,0.05)";
const tiny = r.w < 64 || r.h < 34;
const compact = !tiny && (r.w < 92 || r.h < 58);
const short = r.w < 58;
const pTxt = p == null ? "—"
: (p > 0 ? "+" : p < 0 ? "−" : "") + (short ? Math.abs(p).toFixed(0) : Math.abs(p).toFixed(2)) + "%";
const pCls = p == null || p === 0 ? "flat" : p > 0 ? "up" : "down";
return `<div class="tm-cell${tiny ? " is-tiny" : compact ? " is-compact" : ""}" role="button" tabindex="0" data-k="${escHtml(r.acct + ":" + r.name)}"` +
          ` style="left:${(r.x / W * 100).toFixed(3)}%;top:${(r.y / H * 100).toFixed(3)}%;width:${(r.w / W * 100).toFixed(3)}%;height:${(r.h / H * 100).toFixed(3)}%;background:${bg}"` +
          ` title="${escHtml(r.name)} · ${r.qty}주 · 비중 ${r.weight.toFixed(1)}% · ${r.evlt.toLocaleString()}원${p == null ? "" : " · 오늘 " + (p > 0 ? "+" : "") + p.toFixed(2) + "%"}"` +
          ` aria-label="${escHtml(r.name)} 상세">` +
          `<div class="n">${escHtml(compact || tiny ? (shortCnt[shortOf(r.name)] > 1 ? r.name : shortOf(r.name)) : r.name)}</div>` +
          `<div class="p ${pCls}">${pTxt}</div>` +
          `<div class="w">${r.weight.toFixed(1)}% · ${r.evlt.toLocaleString()}원</div>` +
        `</div>`;
}).join("");
if (meta) {
const upN = items.filter(h => Number(h.pct) > 0).length;
const dnN = items.filter(h => Number(h.pct) < 0).length;
meta.textContent = `${items.length}종목 · 주식 ${sumEv.toLocaleString()}원 · 상승 ${upN} · 하락 ${dnN}`;
}
}

    // ── 오늘 체결 요약 · 실현손익(FIFO) ────────────────────────────

    // ── 역대 누적 손익 랭킹 ───────────────────────────────────────
function moRankPairs(scope) {
const ss = (payload.symbol_summaries || []).filter(s => !scope || scope === "all" || s.source === scope);
const settled = ss.filter(s => Number(s.sell_qty) > 0 && Number.isFinite(Number(s.realized_pl)));
const w = settled.filter(s => Number(s.realized_pl) > 0).sort((a, b) => b.realized_pl - a.realized_pl).slice(0, 5);
const l = settled.filter(s => Number(s.realized_pl) < 0).sort((a, b) => a.realized_pl - b.realized_pl).slice(0, 5);
const mx = Math.max(1, ...settled.map(s => Math.abs(Number(s.realized_pl) || 0)));
return { w, l, mx, n: settled.length };
}
function moRankRows(list, mx, kind) {
if (!list.length) return `<div class="rk-empty">기록 없음</div>`;
return list.map((s, i) => {
const v = Number(s.realized_pl) || 0;
const pct = Math.max(4, Math.min(100, (Math.abs(v) / mx) * 100));
const rt = Number(s.realized_rt);
return `<div class="rk-row ${kind}">` +
          `<i class="rk-bar" style="width:${pct.toFixed(1)}%"></i>` +
          `<div class="rk-l"><div class="rk-n">${i + 1}. ${escHtml(s.symbol)}<span class="badge">${escHtml(s.source || "")}</span></div>` +
            `<div class="rk-s">${Number(s.trade_count) || 0}건 · 평단 ${Math.round(Number(s.avg_buy) || 0).toLocaleString()}원 · ${String(s.last_date || "").slice(5).replace("-", "/")}</div></div>` +
          `<div class="rk-r"><span class="rk-v ${v > 0 ? "c-up" : "c-down"}">${fmtKrw(v)}</span>` +
            `<span class="rk-pct">${Number.isFinite(rt) ? (rt > 0 ? "+" : "") + rt.toFixed(2) + "%" : ""}</span></div>` +
        `</div>`;
}).join("");
}
function moRenderRanking() {
const winEl = document.getElementById("rankWin"), loseEl = document.getElementById("rankLose");
if (!winEl || !payload) return;
const scope = typeof jSource !== "undefined" ? jSource : "all";
const r = moRankPairs(scope);
winEl.innerHTML = moRankRows(r.w, r.mx, "win");
loseEl.innerHTML = moRankRows(r.l, r.mx, "lose");
const meta = document.getElementById("rankMeta");
if (meta) meta.textContent = `${r.n}종목 매도 · ${scope === "all" ? "키움 일반 + ISA + OKX" : (scope === "키움" ? "키움 일반" : scope === "키움ISA" ? "키움 ISA" : "OKX")}`;
const note = document.getElementById("rankNote");
if (note) note.textContent = "data.json 종목별 누적 실현손익(FIFO, 수수료·세금 반영) 기준입니다. 평가손익과 입출금은 빼고, 매도로 확정된 손익만 셉니다.";
}

function moUpdateHoldBar() {
const el = document.getElementById("holdViewCount");
if (!el || !payload) return;
const h = moHoldList();
const ev = h.reduce((a, x) => a + x.evlt, 0);
el.textContent = currentAcct === "okx" ? "—" : `${h.length}종목 · ${ev.toLocaleString()}원`;
const sellN = document.getElementById("holdSellN");
if (sellN) {
const m = holdSellMap();
const n = h.filter(x => m[qtNorm(x.name)]).length;
sellN.textContent = String(n);
sellN.title = n ? "오늘 젠포트가 매도 신호를 낸 보유 종목" : "오늘 젠포트 매도 신호 없음";
}
}

function holdSellMap() {
const P = (typeof insGpPorts === "function") ? insGpPorts() : null;
const m = {};
if (!P) return m;
[P.one, P.isa].forEach(p => {
if (!p) return;
gpRows(p, "sell_targets").forEach(r => { if (r.name) m[qtNorm(r.name)] = r; });
});
return m;
}
function holdDayPct(s) {
const code = qtCodeOf(s.name);
const q = String(s.market || "").toUpperCase() === "US" ? qtUsOf(code) : (code ? QT.quotes[code] : null);
return (q && Number.isFinite(Number(q.pct))) ? Number(q.pct) : null;
}
function holdArrange(list, sellMap) {
const arr = list.slice();
if (HOLD.sort === "sell") return arr.filter(s => sellMap[qtNorm(s.name)]).sort((a, b) => (Number(b.evlt) || 0) - (Number(a.evlt) || 0));
if (HOLD.sort === "ret") arr.sort((a, b) => (Number(b.rt) || 0) - (Number(a.rt) || 0));
else if (HOLD.sort === "day") arr.sort((a, b) => (holdDayPct(b) ?? -999) - (holdDayPct(a) ?? -999));
else arr.sort((a, b) => (Number(b.evlt) || 0) - (Number(a.evlt) || 0));
return arr;
}
function holdSort(k, btn) {
HOLD.sort = k;
const bar = document.getElementById("holdSortBar");
if (bar) bar.querySelectorAll(".hold-sort-btn").forEach(b => {
const on = b.dataset.hs === k;
b.classList.toggle("is-on", on);
b.setAttribute("aria-pressed", on ? "true" : "false");
});
if (btn && btn.scrollIntoView) btn.scrollIntoView({ block: "nearest", inline: "nearest" });
renderAll();
}

    // ── 국내 · 해외 주식 비중 ──────────────────────────────────────
    // data.json의 asset_split(update_portfolio.py가 계산)을 그대로 쓴다.
    // 아직 서버 값이 없으면(스케줄 실행 전) 화면의 보유 종목으로 '같은 규칙'으로 세운다:
    //   상장 시장 기준 — 국내 상장(원화, 미국지수 ETF 포함) vs 해외 직구(달러). 현금·코인은 빠진다.
function assetSplitNow(only) {
      // 미래에셋 탭 — 그 계좌만의 국내·해외 비중(5초 시세 기준). 잔고가 0원이면 0 / 0.
if (only === "mirae") {
const m = (payload && payload.latest && payload.latest.mirae) || {};
let dom = 0, ovs = 0;
((m.stocks) || []).forEach(st => {
const v = Number(st.evlt || 0);
if (String(st.market || "KR").toUpperCase() === "US") ovs += v; else dom += v;
});
const tot = dom + ovs;
const domPct = tot ? Math.round((dom / tot) * 10000) / 100 : 0;
return {
domestic_krw: dom, overseas_krw: ovs, stock_total_krw: tot,
domestic_pct: domPct, overseas_pct: tot ? Math.round((100 - domPct) * 100) / 100 : 0,
cash_krw: Number(m.cash_krw || 0), coin_krw: 0,
};
}
const s = payload && payload.asset_split;
if (s && Number.isFinite(Number(s.stock_total_krw))) return s;
let dom = 0, ovs = 0, cash = 0;
const L = (payload && payload.latest) || {};
["kiwoom", "kiwoom_isa", "toss", "mirae"].forEach(a => {
const o = L[a] || {};
(o.stocks || []).forEach(st => {
const v = Number(st.evlt || 0);
if (String(st.market || "KR").toUpperCase() === "US") ovs += v;
else dom += v;
});
cash += Number(o.d2_deposit_krw != null ? o.d2_deposit_krw : (o.cash_krw || 0));
});
const tot = dom + ovs;
const domPct = tot ? Math.round((dom / tot) * 10000) / 100 : 0;
return {
domestic_krw: dom, overseas_krw: ovs, stock_total_krw: tot,
domestic_pct: domPct, overseas_pct: tot ? Math.round((100 - domPct) * 100) / 100 : 0,
cash_krw: cash, coin_krw: Number(((L.okx || {}).total_krw) || 0),
};
}

    // 현금·코인 합계는 화면에 보이는 계좌 값에서 센다 — data.json의 스냅샷 값이 아니라
    // 지금 카드에 적힌 숫자(키움 PC 동기화 포함)와 같은 출처를 써야 안내 문구가 어긋나지 않는다.
function holdingsCashNow() {
let cash = 0;
const L = (payload && payload.latest) || {};
["kiwoom", "kiwoom_isa", "toss", "mirae"].forEach(a => {
const o = L[a] || {};
cash += Number(o.d2_deposit_krw != null ? o.d2_deposit_krw : (o.cash_krw || 0));
});
return { cash, coin: Number(((L.okx || {}).total_krw) || 0) };
}

function renderAssetSplit(only) {
const box = document.getElementById("splitBlock");
if (!box) return;
const sp = assetSplitNow(only);
const dom = Number(sp.domestic_krw || 0), ovs = Number(sp.overseas_krw || 0);
const tot = dom + ovs;
      // 막대·라벨은 소수 하나째까지 — 두 조각의 합이 정확히 100.0%가 되게 한쪽을 나머지로 정한다.
const domPct = tot ? Math.round((dom / tot) * 1000) / 10 : 0;
const ovsPct = tot ? Math.round((100 - domPct) * 10) / 10 : 0;
setText("splitSum", tot ? `주식 ${tot.toLocaleString()}원` : (only === "mirae" ? "미래에셋 주식 0원" : "보유 주식 0원"));
setText("splitDomLabel", domPct.toFixed(1) + "%");
setText("splitOvLabel", ovsPct.toFixed(1) + "%");
const domAmt = document.getElementById("splitDomAmt");
const ovsAmt = document.getElementById("splitOvAmt");
if (domAmt) domAmt.textContent = dom.toLocaleString() + "원";
if (ovsAmt) ovsAmt.textContent = ovs.toLocaleString() + "원";
[["splitDomBar", domPct], ["splitOvBar", ovsPct]].forEach(([id, p]) => {
const el = document.getElementById(id);
if (!el) return;
el.style.display = p > 0 ? "block" : "none";
el.style.width = p > 0 ? Math.max(p, 0.6) + "%" : "0%";
});
const noteEl = document.getElementById("splitNote");
if (noteEl) {
if (only === "mirae") {
noteEl.textContent = "미래에셋 잔고의 상장 시장 기준 — 국내 상장(원화) vs 해외 직구(달러 · 실시간 환율 환산). 현금은 제외";
} else {
const hs = holdingsCashNow();
const cash = Number(hs.cash || 0), coin = Number(hs.coin || 0);
const tail = [];
if (cash > 0) tail.push(`현금 ${cash.toLocaleString()}원`);
if (coin > 0) tail.push(`코인 ${coin.toLocaleString()}원`);
noteEl.textContent = "상장 시장 기준 — 국내 상장(원화 · 미국지수 ETF 포함) vs 해외 직구(달러)"
+ (tail.length ? ` · ${tail.join(" · ")}은 제외` : "");
}
}
}

    // 보유 행 컨테이너는 '지금 DOM과 같은 HTML'이면 다시 그리지 않는다.
    // 5초 틱마다 innerHTML="" 로 비웠다 채우면 잠깐 높이가 0 이 되고(미래에셋 빈 카드가 대표),
    // 결국 4열 카드 높이가 흔들려 화면이 들썩인다(CLS).
    // 종목 뉴스 배지 — 렌더 시점에 캐시(FD.news)를 읽어 마크업에 함께 넣는다.
    // 예전에는 렌더가 끝난 뒤(V17.newsBadges)에 붙여서, 5초 틱마다 행이 배지 없는 상태로
    // 다시 그려졌다가 0.25초 뒤 배지가 붙으며 행 높이가 9px씩 늘었다 줄었다 했다(화면 들썩임).
function newsBadgeHtml(code) {
if (!code) return "";
if (typeof FD === "undefined" || !FD || !FD.news) return "";
const n = FD.news[code];
if (!n || !n.at) return "";
const cnt = (n.news || []).length + (n.disc || []).length + (n.kr || []).length;
if (!cnt) return "";
return '<button class="v17-news-badge" type="button" data-news-code="' + escHtml(String(code)) + '"'
+ ' title="오늘 이 종목의 뉴스·공시 보기">뉴스 ' + cnt + "</button>";
}

function setRowsHtml(id, html) {
const el = document.getElementById(id);
if (!el) return;
if (el.childElementCount && el.__rowsHtml === html) return;
el.__rowsHtml = html;
el.innerHTML = html;
}

function renderAll() {
if (!payload) return;
      // 전체 탭에서만 다열 보유 카드, 개별 계좌 탭에서는 카드 하나가 폭을 꽉 채운다.
const holdGrid = document.querySelector("#portfolioView .hold-grid");
if (holdGrid) holdGrid.classList.toggle("is-single", currentAcct !== "all");
const latest = payload.history[payload.history.length - 1];
const kw = payload.latest.kiwoom;
const isa = payload.latest.kiwoom_isa || { total_est_krw: 0, tot_pur_krw: 0, tot_evlt_krw: 0, tot_pl_krw: 0, tot_prft_rt: 0, deposit_krw: 0, d2_deposit_krw: 0, stocks: [] };
const isaStocks = isa.stocks || [];
const okx = payload.latest.okx;
const toss = payload.latest.toss || { total_est_krw: 0, tot_pur_krw: 0, tot_evlt_krw: 0, tot_pl_krw: 0, tot_prft_rt: 0,
cash_krw: 0, stocks: [] };
const tossStocks = toss.stocks || [];
      // 미래에셋 웰스테크(미국주식 모으기) — 지금은 잔고 0원이다. 값이 없으면 0원 그대로 쓴다.
const mirae = payload.latest.mirae || { total_est_krw: 0, tot_pur_krw: 0, tot_evlt_krw: 0,
cash_krw: 0, stocks: [], pending: true };

const kwV = Number(kw.total_est_krw || 0);
const isaV = Number(isa.total_est_krw || 0);
const tossV = Number(toss.total_est_krw || 0);
const miraeV = Number(mirae.total_est_krw || 0);
const okxV = Number(okx.total_krw || 0);
      // 히어로 숫자는 언제나 다저 계좌의 합이다(1원 단위까지 계좌 행과 일치).
const total = kwV + isaV + tossV + miraeV + okxV;
      // 히어로 스파크라인은 전체 탭에서만 — 개별 계좌 탭에서는 전체 곡선이 오해를 만든다.
hpSparkUpdate(total, currentAcct === "all");
      // 소수 둘째 자리까지 — 한 계좌가 99.98%일 때 남은 계좌가 0.0%로 사라지지 않게.
const kwPct = total ? ((kwV / total) * 100).toFixed(2) : "0.00";
const isaPct = total ? ((isaV / total) * 100).toFixed(2) : "0.00";
const tossPct = total ? ((tossV / total) * 100).toFixed(2) : "0.00";
const miraePct = total ? ((miraeV / total) * 100).toFixed(2) : "0.00";
      // 합계가 0이면 나머지를 OKX 로 돌리지 않는다(전액 0원인 계좌에서 100%로 보이던 버그).
const okxPct = total ? Math.max(0, 100 - parseFloat(kwPct) - parseFloat(isaPct) - parseFloat(tossPct) - parseFloat(miraePct)).toFixed(2) : "0.00";
      // 계좌 비중 막대는 다저 계좌를 합쳐 볼 때만 보여준다 (한 계좌 탭에서는 의미가 없다).
const allocEl = document.getElementById("allocBlock");
if (allocEl) allocEl.style.display = currentAcct === "all" ? "block" : "none";
[["allocKwBar", parseFloat(kwPct)], ["allocIsaBar", parseFloat(isaPct)],
["allocTossBar", parseFloat(tossPct)], ["allocMiraeBar", parseFloat(miraePct)],
["allocOkxBar", parseFloat(okxPct)]]
.forEach(([id, p]) => {
const el = document.getElementById(id);
if (!el) return;
el.style.display = p > 0 ? "block" : "none";
el.style.width = p > 0 ? Math.max(p, 0.5) + "%" : "0%";
});
renderPeriodComparison();
setText("allocKwLabel", kwPct + "%");
setText("allocIsaLabel", isaPct + "%");
setText("allocTossLabel", tossPct + "%");
setText("allocMiraeLabel", miraePct + "%");
setText("allocOkxLabel", okxPct + "%");
      // 국내 · 해외 주식 비중 — 전체 탭과 미래에셋 탭에서 보여 준다(개별 계좌는 그 계좌 설명이 우선).
const splitEl = document.getElementById("splitBlock");
if (splitEl) splitEl.style.display = (currentAcct === "all" || currentAcct === "mirae") ? "block" : "none";
if (currentAcct === "all") renderAssetSplit();
else if (currentAcct === "mirae") renderAssetSplit("mirae");

const labelEl = document.getElementById("mainLabel");
const valEl = document.getElementById("totalVal");
const heroSub = document.getElementById("heroSub");
const kpiGrid = document.getElementById("kpiGrid");
const acctCardEl = document.getElementById("acctCard");
if (acctCardEl) acctCardEl.style.display = "";   // 기본은 보이고, OKX 탭에서만 숨긴다(아래)
const kwCard = document.getElementById("kiwoomCard");
const isaCard = document.getElementById("isaCard");
const tossCard = document.getElementById("tossCard");
const miraeCard = document.getElementById("miraeCard");
const okxCard = document.getElementById("okxCard");

heroSub.style.display = "none";
kwCard.style.display = "none"; isaCard.style.display = "none"; tossCard.style.display = "none";
miraeCard.style.display = "none"; okxCard.style.display = "none";
const isaEvlt = Number(isa.tot_evlt_krw || 0);
const isaCash = Number(isa.d2_deposit_krw || 0);
const isaSt = isaStatus();
      // 계좌 줄의 '주식 + 현금'이 계좌 금액(매도비용을 뺀 정산 예상)과 1원까지 맞도록 차감액을 함께 적는다.
const isaSub = isaSt.kind === "error"
? "ISA 조회 실패 · 다음 동기화에 재시도"
: (Number(isa.total_est_krw || 0) > 0
? feeLine(isaEvlt, isaCash, isa.total_est_krw)
: (isaSt.kind === "stale" ? "마지막 성공값 · 이후 갱신 없음" : "PC 동기화 대기 (미연동)"));

if (currentAcct === "all") {
labelEl.textContent = "총 합산 자산";
setHeroAcct("키움 일반 · ISA · 토스 연금 · 미래에셋 · OKX");
setHeroVal(valEl, total);
        // 현금은 계좌별 D+2 추정예수금을 더한다. OKX는 USDT 현금성 자산이 전부.
const kwCash = kw.d2_deposit_krw || 0;
const kwCashLine = feeLine(kw.tot_evlt_krw, kwCash, kw.total_est_krw);
const okxCash = okx.total_krw || 0;
        // ISA 조회가 실패해 숫자를 못 믿을 때는 합산에서 빼 둔다(0원으로 단정하지도, 남은 값으로 더하지도 않는다).
const isaEvltX = isaSt.kind === "error" ? 0 : isaEvlt;
const isaCashX = isaSt.kind === "error" ? 0 : isaCash;
const tossEvlt = Number(toss.tot_evlt_krw || 0);
const tossCash = Number(toss.cash_krw || 0);
const miraeEvlt = Number(mirae.tot_evlt_krw || 0);
const miraeCash = Number(mirae.cash_krw || 0);
const stkEvlt = (kw.tot_evlt_krw || 0) + isaEvltX + tossEvlt + miraeEvlt;
const cashTotal = kwCash + isaCashX + tossCash + okxCash + miraeCash;
const miraeSub = miraeV > 0
? feeLine(miraeEvlt, miraeCash, mirae.total_est_krw)
: "캡처 대기 · 12/12 0원으로 시작";
        // 비중의 분모는 '주식 평가금액 + 실제 현금'이다(추정자산은 매도비용·세금을 빼서 작다).
const ratioBase = stkEvlt + cashTotal;
const stockRatio = ratioBase ? Math.min(100, (stkEvlt / ratioBase) * 100).toFixed(2) : "0.00";
const cashRatio = ratioBase ? (100 - parseFloat(stockRatio)).toFixed(2) : "0.00";
setText("allocSum", `현금 ${cashRatio}% · 주식 ${stockRatio}%`);
const noteEl = document.getElementById("allocNote");
if (noteEl) {
const single = [kwV, isaV, tossV, miraeV, okxV].filter(v => v > 0).length === 1;
const bits = [];
if (stkEvlt === 0) bits.push("보유 주식 0종목 · 전액 현금");
if (single) bits.push(`한 계좌에 100% (${kwV > 0 ? "키움 일반" : isaV > 0 ? "키움 ISA" : tossV > 0 ? "토스 연금" : miraeV > 0 ? "미래에셋" : "OKX"})`);
noteEl.style.display = bits.length ? "block" : "none";
noteEl.textContent = bits.join(" · ");
}
setText("acctCardMeta", "5개 · 원화 환산");
        // 반짝이는 빈 계좌(미래에셋 0원 · OKX 1천원 미만)는 큰 카드를 차지하지 않게 한 줄 요약으로.
        //  탭을 누르면 아래 상세 화면이 그대로 열린다(필터 탭은 건드리지 않는다).
const miraeEmpty = Number(mirae.total_est_krw || 0) <= 0;
const okxEmpty = Number(okx.total_krw || 0) < 1000;
const rowMirae = miraeEmpty
? acctRowHtml("미래에셋 웰스테크", "미국주식", "", `0원 <small>캡처 대기</small>`, "", "is-compact")
: acctRowHtml("미래에셋 웰스테크", "미국주식", miraeSub, neVal(mirae.total_est_krw));
const rowOkx = okxEmpty
? acctRowHtml("OKX", "USDT", "", `$${Number(okx.total_usd || 0).toFixed(2)} <small>1천원 미만</small>`, "", "is-compact")
: acctRowHtml("OKX", "USDT 현금성", `$${Number(okx.total_usd || 0).toFixed(2)} · ${(okx.positions || []).length ? "선물 " + (okx.positions || []).length + "건" : "선물 포지션 없음"}`, neVal(okx.total_krw));
kpiGrid.innerHTML =
acctRowHtml("키움 일반", "5280-4774", kwCashLine, neVal(kw.total_est_krw)) +
acctRowHtml("키움 ISA", "6689-0572", isaSub, neVal(isa.total_est_krw, isaSt.kind === "error")) +
acctRowHtml("토스 연금저축", "토스증권", feeLine(tossEvlt, tossCash, toss.total_est_krw), neVal(toss.total_est_krw)) +
rowMirae + rowOkx;
        // '주식 평가금액' 합계 줄은 뻤다 — 히어로의 현금·주식 비중과 보유 종목 줄의 합계가 이미 같은 숫자를 보여 준다.
kwCard.style.display = "block"; isaCard.style.display = "block"; tossCard.style.display = "block";
miraeCard.style.display = "block"; okxCard.style.display = "block";
} else if (currentAcct === "kiwoom") {
labelEl.textContent = "키움 일반 추정 자산";
setHeroAcct("5280-4774");
setHeroVal(valEl, kw.total_est_krw);
setText("allocSum", "");
setText("acctCardMeta", "5280-4774 · 원화");
        // 총 평가금액 + 예수금 − 추정자산 = 매도비용·거래세(키움 원본에 이미 반영된 값)
const kwGap = Math.max(0, Math.round(Number(kw.tot_evlt_krw || 0) + Number(kw.d2_deposit_krw || 0) - Number(kw.total_est_krw || 0)));
kpiGrid.innerHTML =
acctRowHtml("총 매입금액", "", "전량 현금이면 0원", neVal(kw.tot_pur_krw)) +
acctRowHtml("총 평가금액", "", `보유 ${(kw.stocks || []).length}종목` + (kwGap ? ` · 매도비용·세금 ${kwGap.toLocaleString()}` : ""), neVal(kw.tot_evlt_krw)) +
acctRowHtml("예수금", "", "결제(T+2) 반영 기준", neVal(kw.deposit_krw)) +
acctRowHtml("D+2 추정예수금", "", "결제예정 반영 · 실제 주문가능 현금", neVal(kw.d2_deposit_krw));
kwCard.style.display = "block";
} else if (currentAcct === "isa") {
labelEl.textContent = "키움 ISA 추정 자산";
setHeroAcct("6689-0572");
const isaErrVal = isaSt.kind === "error";
if (isaErrVal) valEl.innerHTML = '<span class="dash">—</span>';
else setHeroVal(valEl, isa.total_est_krw);
if (!Number(isa.total_est_krw || 0) || isaErrVal) {
heroSub.style.display = "block";
heroSub.textContent = isaErrVal
? isaErrLine(isaSt.err)
: (isaSt.kind === "stale" ? "마지막 성공값입니다 · 이후 조회가 갱신되지 않았습니다" : "아직 자동매매 PC가 ISA 계좌를 올리지 않았습니다");
}
setText("allocSum", isaErrVal ? "조회 실패" : "현금 100% · 주식 0%");
setText("acctCardMeta", "6689-0572 · 원화");
const isaGap = Math.max(0, Math.round(Number(isa.tot_evlt_krw || 0) + isaCash - Number(isa.total_est_krw || 0)));
kpiGrid.innerHTML =
acctRowHtml("총 매입금액", "", isaErrVal ? "조회 실패" : "전액 현금이면 0원", neVal(isa.tot_pur_krw, isaErrVal)) +
acctRowHtml("총 평가금액", "", `보유 ${isaStocks.length}종목` + (isaGap && !isaErrVal ? ` · 매도비용·세금 ${isaGap.toLocaleString()}` : ""), neVal(isaEvlt, isaErrVal)) +
acctRowHtml("예수금", "", "결제(T+2) 반영 기준", neVal(isa.deposit_krw, isaErrVal)) +
acctRowHtml("D+2 추정예수금", "", "결제예정 반영 · 실제 주문가능 현금", neVal(isaCash, isaErrVal));
isaCard.style.display = "block";
} else if (currentAcct === "toss") {
labelEl.textContent = "토스 연금저축 자산";
setHeroAcct("토스증권 · 연금저축");
setHeroVal(valEl, toss.total_est_krw);
heroSub.style.display = "block";
const tossFee = Math.max(0, Math.round(Number(toss.tot_evlt_krw || 0) + Number(toss.cash_krw || 0) - Number(toss.total_est_krw || 0)));
heroSub.textContent = `주식 ${Number(toss.tot_evlt_krw || 0).toLocaleString()}원 · 예수금 ${Number(toss.cash_krw || 0).toLocaleString()}원`
+ (tossFee ? ` · 매도비용·세금 ${tossFee.toLocaleString()}원` : "")
+ (toss.price_updated_at ? ` · ${toss.price_updated_at} 현재가` : "");
setText("allocSum", "연금저축 · 장기 보유");
setText("acctCardMeta", "토스증권 · 원화");
        // 입금 원금은 '계좌에 실제로 넣은 돈' 전체(기준금 + 추가 입금). 산식은 순입금 그대로 쓴다.
const tossDeps = (payload.transfers || []).filter(t => t.source === "토스연금" && t.kind === "입금");
const tossDepSum = tossDeps.reduce((a, t) => a + Math.round(Number(t.krw) || 0), 0);
kpiGrid.innerHTML =
acctRowHtml("총 매입금액", "", "전량 현금이면 0원", neVal(toss.tot_pur_krw)) +
acctRowHtml("총 평가금액", "", `보유 ${tossStocks.length}종목`, neVal(toss.tot_evlt_krw)) +
acctRowHtml("예수금", "", "주문 가능 금액", neVal(toss.cash_krw)) +
acctRowHtml("입금 원금", "", `순입금으로 처리 · 수익 아님${tossDeps.length ? ` · ${tossDeps.length}건` : ""}`,
neVal(tossDepSum || toss.principal_in_krw));
tossCard.style.display = "block";
} else if (currentAcct === "mirae") {
        // 미래에셋 웰스테크 — 미국주식 직구. 에수금이 0원이어도 빈 화면이 아니라
        // '캡처 연동 대기' 상태와 국내·해외 비중을 보여 준다.
labelEl.textContent = "미래에셋 웰스테크 자산";
setHeroAcct("미국주식 · 원화 환산");
setHeroVal(valEl, mirae.total_est_krw);
const mEvlt = Number(mirae.tot_evlt_krw || 0);
const mCash = Number(mirae.cash_krw || 0);
const mStocks = mirae.stocks || [];
const mFx = Number(mirae.fx_rate || 0) || qtFxRate();
heroSub.style.display = "block";
const mFee = Math.max(0, Math.round(mEvlt + mCash - Number(mirae.total_est_krw || 0)));
heroSub.textContent = mStocks.length
? `주식 ${mEvlt.toLocaleString()}원 · 현금 ${mCash.toLocaleString()}원` + (mFee ? ` · 매도비용·세금 ${mFee.toLocaleString()}원` : "") + ` · ${mStocks.length}종목`
+ (mFx ? ` · 1$ = ${Math.round(mFx).toLocaleString()}원` : "")
: "0원 · 캡처 연동 대기 중";
setText("allocSum", mStocks.length ? "미국주식 · 달러 자산" : "0원 · 캡처 대기");
setText("acctCardMeta", "미래에셋증권 · 원화 환산");
kpiGrid.innerHTML =
acctRowHtml("총 매입금액", "", mStocks.length ? "매입 평단 × 수량" : "아직 없음", neVal(mirae.tot_pur_krw)) +
acctRowHtml("총 평가금액", "", `보유 ${mStocks.length}종목`, neVal(mEvlt)) +
acctRowHtml("현금", "", Number(mirae.cash_usd || 0) > 0 ? `달러 $${Number(mirae.cash_usd).toFixed(2)} 포함` : "원화 예수금", neVal(mCash)) +
acctRowHtml("적용 환율", "", mirae.fx_source ? escHtml(String(mirae.fx_source)) : "USD/KRW", mFx ? "1$ = " + Math.round(mFx).toLocaleString() + "원" : "—");
miraeCard.style.display = "block";
} else {
        // OKX 탭의 다른 모든 숫자(기준일 줄·기간별 비교표·차트·리스크 카드)는 원화라서
        // 히어로도 원화를 크게 쓰고 달러는 바로 아래 보조줄에 병기한다.
labelEl.textContent = "OKX 총 자산";
setHeroAcct("USD · USDT");
setHeroVal(valEl, okx.total_krw);
const rate = okx.total_usd ? okx.total_krw / okx.total_usd : 0;
heroSub.style.display = "block";
heroSub.textContent = `$${okx.total_usd.toFixed(2)}${rate ? ` · 1$ = ${Math.round(rate).toLocaleString()}원` : ""}`;
setText("allocSum", "USDT 현금성 · 선물 없음");
setText("acctCardMeta", "USD · 원화 환산");
        // OKX 탭에서는 계좌 카드의 Trading·Funding 줄이 바로 아래 OKX 보유 카드와 같은 값을 두 번 보여 준다 → 카드를 숨긴다.
if (acctCardEl) acctCardEl.style.display = "none";
kpiGrid.innerHTML =
acctRowHtml("원화 환산", "", `1$ = ${rate ? Math.round(rate).toLocaleString() : "-"}원`, neVal(okx.total_krw)) +
acctRowHtml("Trading", "", "주문가능 USDT", `$${Number(okx.trading_usd || 0).toFixed(2)}`) +
acctRowHtml("Funding", "", "펀딩 계정", `$${Number(okx.funding_usd || 0).toFixed(2)}`) +
acctRowHtml("열린 포지션", "", (okx.positions || []).length ? "평가손익 " + fmtUsd((okx.positions || []).reduce((a, p) => a + (Number(p.upl) || 0), 0)) : "선물 포지션 없음", `${(okx.positions || []).length}건`);
okxCard.style.display = "block";
}

renderRiskCard();
      // 미래에셋 탭 — 잔고가 실제로 0원인 동안만 이 계좌에 아직 사실이 없는 카드(성과·누적 입출금)를 숨긴다.
const isMiraeZero = Number(((payload.latest || {}).mirae || {}).total_est_krw || 0) <= 0;
const hideForMirae = currentAcct === "mirae" && isMiraeZero;
const transferCard = document.getElementById("transferSummaryCard");
if (transferCard) transferCard.style.display = hideForMirae ? "none" : "";
const scBox = document.getElementById("scBox");
if (scBox) scBox.hidden = hideForMirae;
renderOkxPositions();
renderOkxLiveNote();
const stockRowsHtml = (stocksAll, totalEvlt, acct) => {
        // v50 P2 — 지금 보고 있지 않은 계좌의 보유 줄은 만들지 않는다(비활성 계좌 렌더 스킵).
if (currentAcct !== "all" && currentAcct !== acct) return "";
const sellMap = holdSellMap();
return holdArrange(stocksAll, sellMap).map(s => {
const cls = s.pl > 0 ? "c-up" : s.pl < 0 ? "c-down" : "c-flat";
const weight = totalEvlt ? ((s.evlt / totalEvlt) * 100).toFixed(1) : "0.0";
        // 키움 일반은 단기 매매 계좌라 보유 카드에 배당 줄을 달지 않는다(배당 집계에서도 제외).
const dv = acct === "kiwoom" ? null : dividendOf(s.name);
const dvAmt = dv && dv.pays === true ? Math.round(Number(dv.dps_ttm || 0) * (Number(s.qty) || 0)) : 0;
        // 배당률은 지금 화면의 현재가로 나눈다 — 서버가 계산한 시점의 주가와 어긋나지 않게.
const dvYield = dv && dv.pays === true ? (Number(s.cur) ? (Number(dv.dps_ttm || 0) / Number(s.cur) * 100) : Number(dv.yield_pct || 0)) : 0;
const dvLine = dv
? (dv.pays === true
? `<div class="h-div">배당 <b>${dvYield.toFixed(2)}%</b><span>연 ${dvAmt.toLocaleString()}원</span>${dv.next ? `<span class="h-div-when">${dvDateLabel(dv.next)} 지급</span>` : `<span class="h-div-when">${escHtml(dv.freq_label || "일정 확인 중")}</span>`}</div>`
: (dv.pays === false
? `<div class="h-div is-none">무배당</div>`
: `<div class="h-div is-none">${escHtml(dv.note || "배당 확인 중")}</div>`))
: "";
        // 장중 1분 스파크라인 · 당일 고저 레인지 · 젠포트 목표가 게이지
const isUS = String(s.market || "").toUpperCase() === "US";
const code = qtCodeOf(s.name);
const q = isUS ? qtUsOf(code) : (code ? QT.quotes[code] : null);
const ch = code ? QT.charts[code] : null;
const tgt = QT.targets[qtNorm(s.name)] || 0;
        // 해외 종목은 달러 현재가를 병기하고 합계는 원화 축 그대로 쓴다(5초 환율 환산).
const fx = isUS ? (Number(s.fx) || qtFxRate()) : 0;
const usdPx = isUS
? (q && Number(q.price) > 0 ? Number(q.price) : (Number(s.cur_usd) || (fx ? Number(s.cur) / fx : 0)))
: 0;
const usdAvg = isUS ? (Number(s.avg_native) || (fx ? Number(s.avg) / fx : 0)) : 0;
const pxLine = isUS
? `<b class="h-cur" data-px="${Number(s.cur) || 0}" data-usd="${usdPx.toFixed(2)}">${Number(s.cur || 0).toLocaleString()}</b><span class="h-won">원</span><span class="h-usd" title="${q && q.status && q.status !== "REGULAR" && q.status !== "CLOSED" ? (q.status === "PRE" ? "프리마켓" : "애프터마켓") + " 가격 · " : ""}달러 현재가 ${fx ? "× 환율 " + Math.round(fx).toLocaleString() + "원" : "· 환율 확인 중"}">$${usdPx.toFixed(2)}</span>${qtUsDayHtml(q)}`
: `<b class="h-cur" data-px="${Number(s.cur) || 0}">${Number(s.cur || 0).toLocaleString()}</b><span class="h-won">원</span>${qtDayHtml(q)}`;
const subLine = isUS
? `<span class="nw">${s.qty}주</span> · <span class="nw">비중 ${weight}%</span> · <span class="nw">평단 $${usdAvg.toFixed(2)}</span>`
: `<span class="nw">${s.qty}주</span> · <span class="nw">비중 ${weight}%</span> · <span class="nw">평단 ${s.avg.toLocaleString()}원</span>`;
return `
          <div class="holding-row is-stock" data-k="${escHtml(acct + ":" + s.name)}" role="button" tabindex="0" aria-label="${escHtml(s.name)} 상세">
            <div class="h-top">
              <div class="h-left">
                <div class="h-name">${s.name}${sellMap[qtNorm(s.name)] ? `<em class="h-sell" title="오늘 젠포트 매도 신호">매도</em>` : ""}${isUS ? `<em class="h-mkt">${escHtml(String(s.code || code || "US").toUpperCase())}</em>` : ""}${newsBadgeHtml(code)}</div>
                <div class="h-px${isUS ? " is-us" : ""}">${pxLine}</div>
                <div class="h-sub">${subLine}</div>${isUS ? "" : hSupHtml(s.name)}${dvLine}
              </div>
              <div class="h-right">
                <div class="h-val" data-v="${s.evlt}">${s.evlt.toLocaleString()}원</div>
                <div class="h-pnl ${cls}">${fmtKrw(s.pl)} (${fmtPct(s.rt)})</div>
              </div>
            </div>
            <div class="h-trace">${qtSparkSvg(ch)}</div>
            ${isUS ? "" : qtRangeHtml(q)}
            ${qtFootHtml(s, q, tgt)}
          </div>`;
}).join("");
};
const emptyRows = txt => `<div class="empty-note v17-notecard">${txt}</div>`;
      // 매도신호 필터로 모두 걸러진 경우 — 고장이 아니라 필터 상태임을 알린다.
const sellFilterNote = HOLD.sort === "sell" ? "오늘 젠포트 매도 신호 종목이 없습니다 · ‘매도신호’를 다시 누르면 전체가 보입니다" : "";

const kwSub = document.getElementById("kwCardSub");
kwSub.textContent = fmtKrw(kw.tot_pl_krw) + " (" + fmtPct(kw.tot_prft_rt) + ")";
kwSub.className = "sec-meta " + (kw.tot_pl_krw > 0 ? "up" : kw.tot_pl_krw < 0 ? "down" : "flat");
const kwHtmlOut = stockRowsHtml(kw.stocks || [], kw.tot_evlt_krw || 0, "kiwoom");
setRowsHtml("kwRows", kwHtmlOut
|| ((kw.stocks || []).length ? emptyRows(sellFilterNote)
: ((typeof window.v50KwEmptyHtml === "function" && !sellFilterNote) ? window.v50KwEmptyHtml(kw) : emptyRows("보유 종목 없음 (전량 현금)"))));

const isaCardSubEl = document.getElementById("isaCardSub");
const isaStatusEl = document.getElementById("isaStatusLine");
if (isaSt.kind === "error") {
isaCardSubEl.textContent = "ISA 조회 실패";
isaCardSubEl.className = "sec-meta is-warn";
} else if (Number(isa.total_est_krw || 0) > 0) {
isaCardSubEl.textContent = fmtKrw(isa.tot_pl_krw) + " (" + fmtPct(isa.tot_prft_rt) + ")";
isaCardSubEl.className = "sec-meta " + (isa.tot_pl_krw > 0 ? "up" : isa.tot_pl_krw < 0 ? "down" : "flat");
} else {
isaCardSubEl.textContent = isaSt.kind === "stale" ? "마지막 성공값" : "PC 동기화 대기";
isaCardSubEl.className = "sec-meta";
}
if (isaStatusEl) {
let statusTxt = "";
if (isaSt.kind === "error") statusTxt = isaErrLine(isaSt.err);
else if (isaSt.kind === "stale") {
const at = shortTsLabel(isaSt.at) || "";
statusTxt = `${at ? at + " 값" : "마지막 성공값"} · ${isaSt.err ? "이후 조회 실패" : "이후 갱신 없음"}`;
}
if (statusTxt) {
isaStatusEl.style.display = "flex";
isaStatusEl.title = statusTxt;
isaStatusEl.innerHTML = `<i></i><span>${escHtml(statusTxt)}</span>`;
} else {
isaStatusEl.style.display = "none";
isaStatusEl.innerHTML = "";
isaStatusEl.title = "";
}
}
const isaHtmlOut = stockRowsHtml(isaStocks, isa.tot_evlt_krw || 0, "isa");
setRowsHtml("isaRows", isaHtmlOut
|| emptyRows((isaStocks || []).length ? sellFilterNote : (Number(isa.total_est_krw || 0) > 0
? "보유 종목 없음 (전액 현금)"
: (isaSt.kind === "error"
? "ISA 잔고를 읽지 못했습니다 · 마지막 성공값도 없어 숫자를 표시하지 않습니다"
: (isaSt.kind === "stale" ? "마지막 성공값입니다 · 이후 조회가 갱신되지 않았습니다" : "자동매매 PC 동기화 후 ISA 보유 종목이 표시됩니다")))));

const tossSubEl = document.getElementById("tossCardSub");
if (tossSubEl) {
const tp = Number(toss.tot_pl_krw || 0), tr = Number(toss.tot_prft_rt || 0);
tossSubEl.textContent = tossStocks.length ? fmtKrw(tp) + " (" + fmtPct(tr) + ")" : "보유 종목 없음";
tossSubEl.className = "sec-meta " + (tp > 0 ? "up" : tp < 0 ? "down" : "flat");
}
const tossHtmlOut = stockRowsHtml(tossStocks, toss.tot_evlt_krw || 0, "toss");
setRowsHtml("tossRows", tossHtmlOut
|| emptyRows((tossStocks || []).length ? sellFilterNote : (Number(toss.total_est_krw || 0) > 0 ? "보유 종목 없음 (전액 현금)" : "토스 연금저축 데이터 없음")));

      // 미래에셋 웰스테크 — 잔고가 0원이어도 비어 보이지 않게 상태와 다음 동작을 적어 준다.
const miraeStocks = mirae.stocks || [];
const miraeSubEl = document.getElementById("miraeCardSub");
if (miraeSubEl) {
const mp = Number(mirae.tot_pl_krw || 0), mr2 = Number(mirae.tot_prft_rt || 0);
miraeSubEl.textContent = miraeStocks.length ? fmtKrw(mp) + " (" + fmtPct(mr2) + ")" : "0원 · 캡처 대기";
miraeSubEl.className = "sec-meta " + (mp > 0 ? "up" : mp < 0 ? "down" : "flat");
}
const miraeFxEl = document.getElementById("miraeFxLine");
if (miraeFxEl) {
const mfx = Number(mirae.fx_rate || 0) || qtFxRate();
if (mfx) {
miraeFxEl.style.display = "flex";
const fxHtml = `<span>원/달러 <b>${mfx.toFixed(2)}원</b></span>`
+ `<span class="mp">미국장 <b>${usSessionNow().label}</b></span>`
+ `<span class="mp">${mirae.fx_source ? escHtml(String(mirae.fx_source)) : "USD/KRW"}</span>`
+ (miraeStocks.length ? `<span class="mp">5초 시세 × 실시간 환율로 원화 평가</span>` : "");
if (miraeFxEl.__fxHtml !== fxHtml) { miraeFxEl.__fxHtml = fxHtml; miraeFxEl.innerHTML = fxHtml; }
} else {
miraeFxEl.style.display = "none";
}
}
const miraeHtmlOut = stockRowsHtml(miraeStocks, mirae.tot_evlt_krw || 0, "mirae");
      // 빈 상태 마크업은 한 가지로 고정한다 — 렌더 뒤 다른 코드가 다시 그리면 높이가 흔들린다.
const miraeEmpty = (typeof V17 !== "undefined" && V17.empty)
? V17.empty("미래에셋 웰스테크 · 잔고 0원",
            "아직 미국주식 모으기 계좌에 잔고가 없습니다. 자동매매 PC가 첫 캡처를 올리면 이 화면이 채워집니다.")
: `<div class="mr-empty"><div class="mr-empty-k">0원 · 캡처 연동 대기 중</div>`
+ `<div class="mr-empty-s">미래에셋증권 미국주식 잔고 캡처를 보내주시면 여기에 종목·수량·평단이 들어옵니다.</div></div>`;
setRowsHtml("miraeRows", miraeHtmlOut
|| ((miraeStocks || []).length ? emptyRows(sellFilterNote) : miraeEmpty));

const okxSub = document.getElementById("okxCardSub");
okxSub.textContent = fmtUsd(okx.pnl_usd) + " (" + fmtPct(okx.pnl_pct) + ")";
okxSub.className = "sec-meta " + (okx.pnl_usd > 0 ? "up" : okx.pnl_usd < 0 ? "down" : "flat");

setRowsHtml("okxRows", ((currentAcct === "all" || currentAcct === "okx") ? okx.holdings.map(h => `
        <div class="holding-row" data-k="okx:${escHtml(h.name)}">
          <div class="h-left">
            <div class="h-name">${escHtml(h.name)}</div>
            <div class="h-sub">${escHtml(h.sub)}</div>
          </div>
          <div class="h-right">
            <div class="h-val" data-v="${h.usd}">$${h.usd.toFixed(2)}</div>
            <div class="h-pnl c-flat">${h.krw.toLocaleString()}원</div>
          </div>
        </div>`).join("") : ""));

applyPeriod(currentPeriod);
renderTransferPanels();
renderGenportPanels();
MC.whenVisible("divCard", function () { try { renderDividends(); } catch (e) { MC.warn("div", e); } });
if (currentAcct === "toss") { try { renderRebalance(); } catch (e) { MC.warn("rb", e); } }
MC.whenVisible("spotBoard", function () { try { spotRender(); } catch (e) { MC.warn("spot", e); } });
moUpdateHoldBar();
if (MO.hold === "heat") moRenderHeat();
MC.whenVisible("leadCard", function () { try { renderLeaders(); } catch (e) { MC.warn("lead", e); } });
padStatGrids();
lsFlashAfterRender();
holdGaugeMove();
stgRun();
try { alScan(); } catch (e) { MC.warn("tab-portfolio.js:3667 renderAll", e); }
      // v9 — 같은 렌더 주기 안에서 X-Ray·내 목표 배지를 함께 맞춘다.
MC.whenVisible("xrayCard", function () { try { xrRender(); } catch (e) { MC.warn("xr", e); } });
try { uaPaintBadges(); } catch (e) { MC.warn("tab-portfolio.js:3670 renderAll", e); }
try { insRender(); } catch (e) { MC.warn("tab-portfolio.js:3671 renderAll", e); }
try { isaBadgePaint(); } catch (e) { MC.warn("tab-portfolio.js:3672 renderAll", e); }
if (privIsOn()) { try { privApply(); } catch (e) { MC.warn("tab-portfolio.js:3673 renderAll", e); } }
}
function spotClamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

    /* ── 한눈에 대시보드 ↔ 상세보기 스위처 (48건 #23) ─────────────────────
       지금 고른 계좌(acc)·열린 종목(code)을 URL 쿼리와 sessionStorage 로 이어 준다. */
function idxEntryQuery() {
const q = new URLSearchParams();
if (currentAcct && currentAcct !== "all") q.set("acc", currentAcct);
if (sheetKey) {
const i = String(sheetKey).indexOf(":");
if (i > 0) {
const acct = sheetKey.slice(0, i), nm = sheetKey.slice(i + 1);
const a = ((payload && payload.latest) || {})[acct === "isa" ? "kiwoom_isa" : acct] || {};
const st = (a.stocks || []).find(x => String(x.name) === nm);
const code = (st && st.code) || (typeof qtCodeOf === "function" ? qtCodeOf(nm) : "") || "";
if (code) q.set("code", code);
}
}
return q.toString();
}
function dashHref() {
const qs = idxEntryQuery();
return "dashboard.html" + (qs ? "?" + qs : "");
}
function syncDashLink() {
const a = document.querySelector("a.dash-link");
if (a) a.setAttribute("href", dashHref());
}
function applyEntryState() {
let q = null;
try { q = new URLSearchParams(location.search); } catch (e) { q = null; }
let acc = q ? (q.get("acc") || "") : "";
if (!acc) { try { acc = sessionStorage.getItem("money.acc") || ""; } catch (e) { MC.warn("tab-portfolio.js:3706 applyEntryState", e); } }
if (["kiwoom", "isa", "toss", "mirae", "okx", "all"].indexOf(acc) >= 0 && acc !== currentAcct) {
const btn = [...document.querySelectorAll("#acctTabs .pill-btn")].find(b => (b.getAttribute("onclick") || "").indexOf("'" + acc + "'") >= 0);
if (btn) setAcct(acc, btn);
}
const code = q ? (q.get("code") || "") : "";
if (code && payload && typeof openStockSheet === "function") {
const latest = payload.latest || {};
let hit = null;
["kiwoom", "kiwoom_isa", "toss", "mirae"].forEach(k => {
((latest[k] || {}).stocks || []).forEach(st => {
if (hit) return;
const c = String(st.code || "");
const cd = (typeof qtCodeOf === "function" ? qtCodeOf(st.name) : "") || "";
if (c === code || cd === code) hit = [k === "kiwoom_isa" ? "isa" : k, st.name];
});
});
if (hit) setTimeout(() => { try { openStockSheet(hit[0], hit[1]); } catch (e) { MC.warn("tab-portfolio.js:3723 applyEntryState", e); } }, 350);
}
syncDashLink();
}

function setAcct(acct, btn) {
currentAcct = acct;
customRange = false;
lsResetFlashBaseline();   // 탭을 바꿔 다른 숫자가 뜬 것을 시세 변화로 오해해 번쩍이지 않게
if (btn && btn.parentElement) {
btn.parentElement.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
btn.classList.add("active");
}
try { sessionStorage.setItem("money.acc", acct); } catch (e) { MC.warn("tab-portfolio.js:3736 setAcct", e); }   // 대시보드와 계좌 필터 공유
syncDashLink();
stgWant();
renderAll();
}

function setPeriod(period, btn) {
currentPeriod = period;
customRange = false;
btn.parentElement.querySelectorAll(".p-btn").forEach(b => b.classList.remove("active"));
btn.classList.add("active");
applyPeriod(period);
}

function renderPeriodComparison() {
const box = document.getElementById("periodCompRows");
if (!box || !payload) return;
      // 오늘 손익은 히어로 배지가 맡는다 — 여기서 '어제 대비'를 또 쓰지 않는다.
const want = [
{ key: "1w", label: "1주" },
{ key: "1m", label: "1달" },
{ key: "3m", label: "3달" },
{ key: "all", label: "전체" },
];
      // 기준 시점이 같으면 값도 같다 — 같은 기준이 반복되면 한 줄로 합쳐 같은 숫자를 여러 번 쓰지 않는다.
const seen = new Map(), rows = [];
want.forEach(w => {
const a = periodStat(w.key);
const from = ((payload.period_summary || {})[w.key] || {}).from_label || "";
if (a && from && seen.has(from)) {
const hit = seen.get(from);
hit.to = w.label;
return;
}
const r = { key: w.key, label: w.label, to: "", a, from };
if (a && from) seen.set(from, r);
rows.push(r);
});

let html = `<div class="pnl-comp-row pnl-comp-head">
        <div>기간</div>
        <div class="u-text-align-right">순수 투자수익<span class="pc-only"> (입출금 제외)</span></div>
        <div class="u-text-align-right">총 자산 변화</div>
      </div>`;

rows.forEach(r => {
const a = r.a;
const label = r.to ? `${r.label}~${r.to}` : (r.label === "전체" ? "전체 누적" : `${r.label} 전 대비`);
if (!a) {
html += `<div class="pnl-comp-row" data-p="${r.key}"><div class="pnl-comp-k">${label}</div>
            <div class="pnl-comp-v flat">-<span class="pnl-comp-sub">기록 없음</span></div>
            <div class="pnl-comp-v flat">-</div></div>`;
return;
}
const inv = a.inv_return_krw;
const chg = a.asset_change_krw;
const flow = a.net_flow_krw;
const invPct = a.avg_total_krw ? pctOf(inv, a.avg_total_krw) : (a.inv_pct || 0);
const cls = inv > 0 ? "up" : inv < 0 ? "down" : "flat";
const chgCls = chg > 0 ? "up" : chg < 0 ? "down" : "flat";
const flowTxt = flow === 0 ? "순입금 0원" : `순입금 <span class="u-white-space-nowrap">${fmtKrw(flow)}</span>`;
html += `<div class="pnl-comp-row" data-p="${r.key}">
          <div class="pnl-comp-k">${label}<span class="pnl-comp-sub">${r.from || "-"} 기준</span></div>
          <div class="pnl-comp-v ${cls}">${fmtKrw(inv)}<span class="pnl-comp-sub">${fmtPct(invPct)} · 실현 <span class="u-white-space-nowrap">${fmtKrw(a.realized_krw || 0)}</span></span></div>
          <div class="pnl-comp-v ${chgCls}">${fmtKrw(chg)}<span class="pnl-comp-sub">${flowTxt}</span></div>
        </div>`;
});

const base = payload.basis || {};
const baseMap = { kiwoom: "kiwoom_krw", isa: "kiwoom_isa_krw", okx: "okx_krw", mirae: "mirae_krw" };
const baseKrw = currentAcct === "all" ? (base.total_krw || 0) : (base[baseMap[currentAcct]] || 0);
const baseNote = currentAcct === "mirae"
? "미래에셋은 아직 기간 기록이 없습니다 · 잔고가 하루씩 쌓이면 이 표가 채워집니다"
: `수익률 = 순수 투자수익 ÷ 기간 평균자산 · 입출금 제외 · ${acctNameOf(currentAcct)} 기준자산 ${baseKrw.toLocaleString()}원 (${base.label || "-"})부터 누적`;
html += `<div class="meta-time u-margin-top-8px" >${baseNote}</div>`;
box.innerHTML = html;
}

function localYmdStr(ms) {
const dt = new Date(ms);
return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0");
}
    // '2026-12-05T08:57:00+09:00' → '12/05 08:57'
function shortTsLabel(ts) {
if (!ts) return "";
const s = String(ts);
return `${s.slice(5, 7)}/${s.slice(8, 10)} ${s.slice(11, 16)}`;
}

    // 차트는 기간 시작점(입출금 제외 누적)을 0으로 놓고 그린다 — 축 숫자가 기간 손익과 맞도록.
function rebasePoints(points, baseRow) {
if (!baseRow) return points;
const bk = baseRow.kw_inv_krw || 0, bo = baseRow.okx_inv_krw || 0, bi = baseRow.kw_isa_inv_krw || 0, bt = baseRow.toss_inv_krw || 0;
return points.map(p => {
const kw = (p.kw_inv_krw || 0) - bk;
const isa = (p.kw_isa_inv_krw || 0) - bi;
const ok = (p.okx_inv_krw || 0) - bo;
const ts = (p.toss_inv_krw || 0) - bt;
const out = Object.assign({}, p, { kw_inv_krw: kw, kw_isa_inv_krw: isa, okx_inv_krw: ok, toss_inv_krw: ts, inv_krw: kw + isa + ok + ts });
if (p.okx_inv_usd != null) out.okx_inv_usd = +(p.okx_inv_usd - (baseRow.okx_inv_usd || 0)).toFixed(2);
return out;
});
}

function mdLabel(d) { return d ? String(d).slice(5).replace("-", "/") : "-"; }
function setText(id, txt) { const el = document.getElementById(id); if (el) el.textContent = txt; }

function applyPeriod(period) {
if (!payload) return;
if (MC.__impl.deep) { try { paintIntraSummary(null); } catch (e) { MC.warn("paintIntra", e); } }
const labels = { today: "오늘", "1w": "1주", "1m": "1달", "2m": "2달", "3m": "3달", "6m": "6개월", "1y": "1년", all: "전체" };
const label = labels[period];
const hist = payload.history || [];
const latestDateStr = hist.length ? hist[hist.length - 1].date : localYmdStr(Date.now());
const a = periodStat(period);
const avgAsset = a ? avgAssetOf(period) : 0;
const periodPct = a ? (avgAsset ? pctOf(a.inv_return_krw, avgAsset) : a.inv_pct || 0) : 0;
      // 배지·차트가 같은 %를 쓰도록 이 기간의 요약값 하나를 만들어 넘긴다.
const stat = a ? Object.assign({}, a, { inv_pct: periodPct, avg_asset: avgAsset }) : null;
const pill = document.getElementById("periodPnl");
      // 시안 B: 히어로 배지는 언제나 '오늘' 손익이다. 기간 탭은 아래 자산 추이 차트만 바꾼다.
const t = periodStat("today");
const tAvg = t ? avgAssetOf("today") : 0;
const tPct = t ? (tAvg ? pctOf(t.inv_return_krw, tAvg) : t.inv_pct || 0) : 0;
if (t) {
setDeltaPill(pill, t.inv_return_krw > 0 ? "up" : t.inv_return_krw < 0 ? "down" : "flat",
          "오늘 손익", fmtKrw(t.inv_return_krw), fmtPct(tPct));
} else {
setDeltaPill(pill, "flat", "오늘 손익", "기록 없음", null);
}
const tbasis = periodBasis("today");
if (currentAcct === "mirae" && !periodStat("today")) {
const mrNow = Number(((payload.latest.mirae || {}).total_est_krw) || 0);
setBasisLine(mrNow > 0
? `미래에셋은 기간 기준 기록이 없습니다 · 현재 <b class="u-white-space-nowrap">${mrNow.toLocaleString()}원</b>`
: "미래에셋은 아직 잔고 기록이 없습니다 · 캡처를 연동하면 기준 자산부터 쌓입니다");
} else if (currentAcct === "isa" && !tbasis.total) {
const isaEr = isaStatus();
if (isaEr.kind === "error") {
setBasisLine("ISA 잔고 기록 없음 · 조회가 실패해 기준 자산을 잡을 수 없습니다");
} else {
setBasisLine(`ISA 계좌는 아직 잔고 기록이 없습니다 · 현재 <b class="u-white-space-nowrap">${Number(tbasis.cur || 0).toLocaleString()}원</b>`);
}
} else {
setBasisLine(basisLineHtml(tbasis.label, tbasis.total, tbasis.cur,
currentAcct === "all" ? "" : ` <span class="basis-acct">(${acctNameOf(currentAcct)})</span>`));
}
renderRiskCard();

      // 차트 카드 머리·발 문구 (시안 B: 11/23 – 12/08 · 입출금 제외 / 단위 만원)
const pr = periodRows(period);
const cd0 = pr.length ? pr[0].date : latestDateStr;
const cd1 = pr.length ? pr[pr.length - 1].date : latestDateStr;
const cb = periodBasis(period);
setText("chartMeta", `${mdLabel(cd0)} – ${mdLabel(cd1)} · 입출금 제외${cb.label ? ` · ${cb.label} 기준` : ""}`);
setText("chartFootLeft", period === "today"
? "오늘 분 단위 기록 · 입출금 제외한 순수 투자수익 기준"
: `${pr.length}일 기록 · 입출금 제외한 순수 투자수익 기준`);

      // ISA는 아직 잔고 기록이 없을 때 0원짜리 평평한 선을 그리지 않는다(의미 없는 그래프).
if (currentAcct === "isa" && Number(((payload.latest.kiwoom_isa || {}).total_est_krw) || 0) === 0
&& Number(((payload.period_summary || {})[period] || {}).kiwoom_isa ? (((payload.period_summary || {})[period]).kiwoom_isa.cur_total_krw || 0) : 0) === 0) {
const _svg = document.getElementById("chartSvg");
_svg.innerHTML = "";
_svg.style.display = "none";
setAxisLabels(["", "", ""]);
document.getElementById("hoverDate").textContent = `${label} (${latestDateStr}) 자산 추이`;
document.getElementById("hoverVal").textContent = "-";
document.getElementById("chartNote").textContent = "ISA 잔고 기록이 없습니다 · PC 동기화 후 표시됩니다";
return;
}
      // 미래에셋은 아직 기간 기록(period_summary)이 없다 — 0원짜리 평평한 선을 그리지 않는다.
if (currentAcct === "mirae" && !periodStat(period)) {
const _svg = document.getElementById("chartSvg");
_svg.innerHTML = "";
_svg.style.display = "none";
setAxisLabels(["", "", ""]);
document.getElementById("hoverDate").textContent = `${label} (${latestDateStr}) 자산 추이`;
document.getElementById("hoverVal").textContent = "-";
document.getElementById("chartNote").textContent = Number(((payload.latest.mirae || {}).total_est_krw) || 0) > 0
? "미래에셋은 기간 기록이 아직 없습니다 · 자산이 하루씩 쌓이면 여기에 추이가 그려집니다"
: "미래에셋 잔고가 0원입니다 · 캡처를 연동하면 여기에 추이가 쌓입니다";
return;
}

      // 차트는 언제나 순수 투자수익(입출금 제외) 누적 곡선으로 그린다.
const pBase = periodRows(period)[0] || null;
if (period === "today") {
const okxNowKrw = payload.latest.okx.total_krw || 0;
const okxInvNow = invOfAcct(hist[hist.length - 1], "okx");
const tossNowKrw = Number((payload.latest.toss || {}).total_est_krw || 0);
const tossInvNow = Number(hist[hist.length - 1].toss_inv_krw || 0);
const pts = currentAcct === "okx" ? [] : todayIntradayPoints(latestDateStr, okxNowKrw, okxInvNow, tossNowKrw, tossInvNow);
if (pts.length >= 2) {
MC.whenVisible("perfCard", function () { try { renderAssetChart(rebasePoints(pts, pBase), `오늘 (${latestDateStr}) 자산 추이${basisSuffix(period)}`, true, false, stat); } catch (e) { MC.warn("chart", e); } });
return;
}
let snaps = (payload.snapshots || []).filter(s => s.date === latestDateStr);
if (snaps.length < 2) snaps = hist.slice(-1);
MC.whenVisible("perfCard", function () { try { renderAssetChart(rebasePoints(snaps, pBase), `오늘 (${latestDateStr}) 자산 추이${basisSuffix(period)}`, true, false, stat); } catch (e) { MC.warn("chart", e); } });
return;
}

let rows = hist.slice();
if (period !== "all") {
const daysMap = { "1w": 7, "1m": 30, "2m": 60, "3m": 90, "6m": 180, "1y": 365 };
const cutoff = localYmdStr(new Date(latestDateStr + "T00:00:00").getTime() - (daysMap[period] || 0) * 86400000);
rows = rows.filter(r => r.date >= cutoff);
}
if (rows.length < 2) rows = hist.slice(-2);
      // 마지막 점(오늘)은 지금 화면의 총자산과 1원까지 맞춘다 — 30초 동기화 파일과 5초 시세의
      // 시차가 차트 끝과 히어로 숫자로 갈라지지 않게(1분 곡선의 마지막 점을 그대로 쓴다).
if (rows.length && String(rows[rows.length - 1].date) === latestDateStr) {
const curve = qtMinuteCurve(latestDateStr);
if (curve.length) {
const now = curve[curve.length - 1];
rows = rows.slice(0, -1).concat([Object.assign({}, rows[rows.length - 1], now, { date: latestDateStr, ts: now.ts })]);
}
}
MC.whenVisible("perfCard", function () { try { renderAssetChart(rebasePoints(rows, pBase), `${label} 자산 추이${basisSuffix(period)}`, false, false, stat); } catch (e) { MC.warn("chart", e); } });
      // 기록이 6개월·1년보다 짧으면 그 사실을 발문에 남긴다 — 탭 이름만 보고 오래된 기록으로 오해하지 않게.
const spanDays = { "6m": 180, "1y": 365 }[period];
if (spanDays && hist.length && new Date(latestDateStr + "T00:00:00").getTime() - new Date(hist[0].date + "T00:00:00").getTime() < spanDays * 86400000) {
const note = document.getElementById("chartNote");
if (note) note.innerHTML += ` <span class="u-white-space-nowrap">· 기록 ${hist.length}일(전체 구간과 같은 곡선)</span>`;
}
}

function pickSingleDate(val) {
if (!payload || !val) return;
customRange = true;
const snaps = (payload.snapshots || []).filter(s => s.date === val);
const pill = document.getElementById("periodPnl");
const setPill = (v, labelTxt, amount, pctTxt) => {
setDeltaPill(pill, v > 0 ? "up" : v < 0 ? "down" : "flat", labelTxt, amount, pctTxt);
};
if (snaps.length >= 1) {
const inv = invOf(snaps[snaps.length - 1]) - invOf(snaps[0]);
const baseAsset = getVal(snaps[0]);
        // 직접 고른 하루도 같은 산식(기간 평균자산)으로 %를 낸다.
const avgAsset = avgAssetOfRows(snaps);
const pct = pctOf(inv, avgAsset);
setPill(inv, `${val} 순수 투자수익`, fmtKrw(inv), fmtPct(pct));
setBasisLine(basisLineHtml(shortTsLabel(snaps[0].ts) || val, baseAsset, getVal(snaps[snaps.length - 1])));
renderAssetChart(rebasePoints(snaps, snaps[0]), `${val} 자산 추이`, true, false, { inv_return_krw: inv, inv_pct: pct, avg_asset: avgAsset });
return;
}
const row = (payload.history || []).find(r => r.date === val);
if (row) {
const inv = invOf(row);
setPill(inv, `${val} 누적 순수 투자수익`, fmtKrw(inv), null);
setBasisLine(basisLineHtml(`${val} 00:00`, getVal(row), getVal(row)));
renderAssetChart([row], `${val} 자산 추이`, false, false, null);
} else {
setDeltaPill(pill, "flat", val, "기록 없음", null);
setBasisLine(`${val} 기록 없음 · 기준 시점을 잡을 자산 기록이 없습니다`);
document.getElementById("chartSvg").innerHTML = "";
setAxisLabels(["-", "-", "-"]);
document.getElementById("hoverDate").textContent = val;
document.getElementById("hoverVal").textContent = "-";
document.getElementById("chartNote").textContent = `${val}에는 스냅샷이 없습니다`;
}
}

function pickRange() {
if (!payload) return;
customRange = true;
const s = document.getElementById("startDate").value;
const e = document.getElementById("endDate").value;
const rows = (payload.history || []).filter(x => (!s || x.date >= s) && (!e || x.date <= e));
const pill = document.getElementById("periodPnl");
if (rows.length >= 1) {
const inv = invOf(rows[rows.length - 1]) - (rows.length > 1 ? invOf(rows[0]) : 0);
const base = rows[0];
        // 수익률 분모는 아래 CAGR 서브카드와 같은 '기간 평균자산'을 쓴다(같은 화면에서 %가 엇갈리지 않게).
const assetOf = r => assetVal(r, currentAcct);
const avgAsset = rows.reduce((a, r) => a + assetOf(r), 0) / rows.length;
const pct = avgAsset ? (inv / avgAsset) * 100 : 0;
        // 고른 기간이 기록 시작 전/이후로 넘치면 실제 기록이 있는 구간을 보여준다.
const rs = base.date, re = rows[rows.length - 1].date;
const rangeTxt = rs === re ? rs : `${rs}~${re}`;
const clamped = (s && rs > s) || (e && re < e);
setDeltaPill(pill, inv > 0 ? "up" : inv < 0 ? "down" : "flat",
          `${rangeTxt} 순수 투자수익`, fmtKrw(inv), fmtPct(pct));
setBasisLine(basisLineHtml(`${rs} 00:00`, getVal(base), getVal(rows[rows.length - 1])));
renderRiskCard();
renderAssetChart(rebasePoints(rows, rows[0]), `${rangeTxt} 자산 추이`, false, false, { inv_return_krw: inv, inv_pct: pct, avg_asset: avgAsset });
if (clamped) document.getElementById("chartNote").textContent += ` · 기록이 있는 ${rangeTxt} 기준(선택 ${s || "처음"}~${e || "오늘"})`;
} else {
setDeltaPill(pill, "flat", `${s}~${e}`, "기록 없음", null);
setBasisLine(`${s}~${e} 기록 없음 · 기준 시점을 잡을 자산 기록이 없습니다`);
document.getElementById("chartNote").textContent = "선택한 기간의 기록이 없습니다";
}
}

function setAxisLabels(labels) {
const axis = document.getElementById("chartAxis");
if (!axis) return;
axis.innerHTML = labels.map(l => `<span>${l}</span>`).join("");
}

    /* ══════════════════════════════════════════════════════════════
       v13 (2026-12-13) — 복권 D-Day · 히트맵 · 조합 분석기 · 실전/모의 분리
       ══════════════════════════════════════════════════════════════ */

    // 한국 시간 기준 현재 — 브라우저 시간대와 무관하게 추첨 시각을 센다.
function kstNow() {
const d = new Date();
return new Date(d.getTime() + d.getTimezoneOffset() * 60000 + 9 * 3600000);
}
function ymd(d) {
return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function themeNow() { return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light"; }
function themePaint(t) {
document.documentElement.setAttribute("data-theme", t);
const m = document.getElementById("themeColor");
if (m) m.setAttribute("content", t === "dark" ? "#12141A" : "#F7F6F3");
      // 테마가 바뀌면 SVG 안의 var(--spark)도 다시 칠해야 하므로 스파크라인을 다시 그린다.
if (typeof hpSparkDraw === "function") { HP.sig = ""; hpSparkDraw(); }
const b = document.getElementById("themeBtn");
if (b) {
b.title = t === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환";
b.setAttribute("aria-label", b.title);
b.setAttribute("aria-pressed", t === "dark" ? "true" : "false");
}
}
function themeToggle() {
const t = themeNow() === "dark" ? "light" : "dark";
MC.themeSet(t);
themePaint(t);
}
function themeStart() {
themePaint(themeNow());
      // 저장값이 없을 때만 OS 설정을 따라간다 — 사용자가 고른 값은 건드리지 않는다.
if (window.matchMedia) {
const mq = window.matchMedia("(prefers-color-scheme: dark)");
const on = () => {
const saved = MC.themeGet() || "";
if (saved === "light" || saved === "dark") return;
themePaint(mq.matches ? "dark" : "light");
};
if (mq.addEventListener) mq.addEventListener("change", on);
else if (mq.addListener) mq.addListener(on);
}
}

function pwaPaint() {
const b = document.getElementById("installBtn");
if (!b) return;
b.hidden = !(PWA.deferred && !PWA.standalone);
}
function pwaInstall() {
const d = PWA.deferred;
if (!d) return;
PWA.deferred = null;
pwaPaint();
try { d.prompt(); } catch (e) { MC.warn("tab-portfolio.js:4094 pwaInstall", e); }
if (d.userChoice && d.userChoice.then) d.userChoice.then(() => {}).catch(function (er) { MC.warn("promise catch", er); });
}
function pwaStart() {
PWA.standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches)
|| window.navigator.standalone === true;
window.addEventListener("beforeinstallprompt", e => {
e.preventDefault();
PWA.deferred = e;
pwaPaint();
});
window.addEventListener("appinstalled", () => { PWA.deferred = null; pwaPaint(); });
pwaPaint();
const okProto = location.protocol === "https:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
if (window.caches) {
caches.keys().then(keys => keys.forEach(k => caches.delete(k))).catch(function (er) { MC.warn("promise catch", er); });
}
if ("serviceWorker" in navigator && okProto) {
let reloaded = false, wantReload = false;
navigator.serviceWorker.addEventListener("controllerchange", () => {
          // 배너에서 새로고침을 눌렀을 때만 한 번 새로고침한다(첫 설치의 clients.claim 과 구분).
if (wantReload && !reloaded) { reloaded = true; location.reload(); }
});
const offer = (w) => {
if (!w || document.getElementById("swReloadBar")) return;
swBannerShow(() => {
wantReload = true;
try { w.postMessage({ type: "SKIP_WAITING" }); } catch (e) { MC.warn("tab-portfolio.js:4121 pwaStart", e); }
            // 워커가 응답 없이 끝나도 1.5초 뒤에는 새로고침으로 빠져나간다.
setTimeout(() => { if (!reloaded) { reloaded = true; location.reload(); } }, 1500);
});
};
navigator.serviceWorker.register("sw.js?v=" + (window.MoneyCore && MC.__VER ? MC.__VER : "61"), { scope: "./", updateViaCache: "none" })
.then(reg => {
if (reg.waiting) offer(reg.waiting);
reg.addEventListener("updatefound", () => {
const nw = reg.installing;
if (!nw) return;
nw.addEventListener("statechange", () => {
if (nw.state === "installed" && navigator.serviceWorker.controller) offer(nw);
});
});
            // 탭으로 돌아오면 새 배포를 확인한다(새 버전이면 위 statechange→배너).
MC.onVisible(() => { if (!document.hidden) reg.update().catch(function (er) { MC.warn("promise catch", er); }); })
reg.update().catch(function (er) { MC.warn("promise catch", er); });
})
.catch(function (er) { MC.warn("promise catch", er); });
}
}
    // 새 버전 배포 감지 배너 — 원탭 새로고침. (스타일: money.css .sw-reload-bar)
function swBannerShow(onReload) {
if (document.getElementById("swReloadBar")) return;
const el = document.createElement("div");
el.id = "swReloadBar";
el.className = "sw-reload-bar";
el.setAttribute("role", "status");
el.innerHTML = '<span>새 버전이 준비됐습니다</span><button type="button">지금 새로고침</button><button type="button" class="x" aria-label="닫기">✕</button>';
el.querySelector("button").addEventListener("click", () => { el.remove(); onReload(); });
el.querySelector(".x").addEventListener("click", () => el.remove());
(document.body || document.documentElement).appendChild(el);
}

    // ── 3. 토스트 — 상단 중앙, 최대 3개 ──────────────────────────
function toast(title, msg, kind, ms) {
const wrap = document.getElementById("toastWrap");
if (!wrap) return null;
while (wrap.children.length >= 3) wrap.removeChild(wrap.firstChild);
const el = document.createElement("div");
el.className = "toast k-" + (kind || "info");
el.innerHTML = `<i class="t-dot"></i><div class="t-body"><div class="t-k">${escHtml(title)}</div>` +
        `<div class="t-m">${escHtml(msg)}</div></div><button type="button" class="t-x" aria-label="닫기">✕</button>`;
const x = el.querySelector(".t-x");
if (x) x.onclick = () => toastClose(el);
wrap.appendChild(el);
el.__t = setTimeout(() => toastClose(el), ms || 6500);
return el;
}
function toastClose(el) {
if (!el || el.classList.contains("is-out")) return;
clearTimeout(el.__t);
el.classList.add("is-out");
setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 220);
}

function alPaintBtn() {
const b = document.getElementById("alertBtn");
if (!b) return;
b.classList.toggle("is-on", AL.on);
b.classList.toggle("is-off", !AL.on);
b.setAttribute("aria-pressed", AL.on ? "true" : "false");
b.title = AL.on ? "목표가·38일선 알림 켜짐" : "목표가·38일선 알림 꺼짐";
b.setAttribute("aria-label", b.title);
}
function alStart() {
try { if (MC.store.get(AL.key) === "off") AL.on = false; } catch (e) { MC.warn("tab-portfolio.js:4188 alStart", e); }
try { AL.seen = JSON.parse(sessionStorage.getItem(AL.seenKey) || "{}") || {}; } catch (e) { AL.seen = {}; }
alPaintBtn();
}
function alToggle() {
AL.on = !AL.on;
try { MC.store.set(AL.key, AL.on ? "on" : "off"); } catch (e) { MC.warn("tab-portfolio.js:4194 alToggle", e); }
alPaintBtn();
if (AL.on) toast("알림 켜짐", "젠포트 목표가 1.5% 근접·도달, BTC 38일선 돌파를 알려드립니다.", "info", 4200);
else toast("알림 꺼짐", "화면 위 알림을 더 이상 띄우지 않습니다.", "info", 3200);
}
function alOnce(id) {
const COOL = 30 * 60 * 1000;
const t = Number(AL.seen[id] || 0);
if (t && Date.now() - t < COOL) return false;
AL.seen[id] = Date.now();
try { sessionStorage.setItem(AL.seenKey, JSON.stringify(AL.seen)); } catch (e) { MC.warn("tab-portfolio.js:4204 alOnce", e); }
return true;
}
function alScan() {
if (!AL.on || !payload) return;
const now = Date.now();
if (now - AL.lastScan < 1200) return;   // 5초 폴링에서 같은 패스가 두 번 돌지 막는다
AL.lastScan = now;
const done = {};
["kiwoom", "kiwoom_isa", "toss"].forEach(k => {
const a = (payload.latest || {})[k] || {};
(a.stocks || []).forEach(s => {
if (!s || !s.name || done[s.name]) return;
const tgt = QT.targets[qtNorm(s.name)] || 0;
const cur = Number(s.cur) || 0;
if (!(tgt > 0 && cur > 0)) return;
done[s.name] = 1;
if (cur >= tgt) {
if (alOnce("hit:" + s.name)) {
toast("젠포트 목표가 도달", `${s.name} ${cur.toLocaleString()}원 · 목표 ${tgt.toLocaleString()}원을 넘었습니다.`, "hit", 9000);
}
return;
}
const gap = (tgt / cur - 1) * 100;
if (gap <= 1.5 && alOnce("near:" + s.name)) {
toast("젠포트 목표가 근접", `${s.name} ${gap.toFixed(1)}% 남음 · ${cur.toLocaleString()} → ${tgt.toLocaleString()}원`, "near", 9000);
}
});
});
try { uaScan(); } catch (e) { MC.warn("tab-portfolio.js:4233 alScan", e); }
alBtc();
}
function alBtc() {
const ma = MKT && MKT.ma ? Number(MKT.ma.ma38) : 0;
const px = MKT && MKT.last ? Number(MKT.last) : 0;
if (!(ma > 0 && px > 0)) return;
const above = px >= ma;
const prev = AL.btcAbove;
AL.btcAbove = above;
      // 넘어서는 순간에만 — 처음 본 상태가 이미 위쪽이면 조용히 둔다.
if (prev === false && above && alOnce("btc38")) {
toast("BTC 38일선 돌파",
          `$${px.toLocaleString("en-US", { maximumFractionDigits: 1 })} · 38일선 $${ma.toLocaleString("en-US", { maximumFractionDigits: 0 })} 위`,
          "btc", 10000);
}
}

function odoStr(num, dec) {
const n = Number(num);
const d = Math.max(0, Math.min(4, dec | 0));
return (Number.isFinite(n) ? n : 0).toLocaleString("ko-KR", { minimumFractionDigits: d, maximumFractionDigits: d });
}

function odoMarkup(str) {
let html = "";
for (let i = 0; i < str.length; i++) {
const ch = str.charAt(i);
if (ch >= "0" && ch <= "9") html += `<span class="odo-d"><span class="odo-s">` + ODO_STRIP.map(d => "<i>" + d + "</i>").join("") + `</span></span>`;
else html += `<span class="odo-c">${ch}</span>`;
}
return html;
}

function insStampOf(w) {
const today = localYmdStr(Date.now());
const head = w.date === today ? "오늘" : String(w.date || "").slice(5).replace("-", "/");
return w.time ? head + " " + w.time : head;
}
function insDayOf(w) {
return w.date === localYmdStr(Date.now()) ? "오늘" : String(w.date || "").slice(5).replace("-", "/");
}
function insPlain(s) {
return String(s || "")
.replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF]+\s*/u, "")
.replace(/\s+/g, " ").trim();
}
function insLatestNote(pick) {
const list = ((notesData && notesData.notes) || [])
.map(n => ({ n: n, w: noteWhen(n) }))
.filter(x => pick(x.n))
.sort((a, b) => b.w.stamp.localeCompare(a.w.stamp));
return list.length ? list[0].n : null;
}
function insMorningNote() { return insLatestNote(n => n.category === "morning"); }
function insGenportNote() {
return insLatestNote(n => /_genport$/.test(String(n.id || "")) || (/09:02|9시/.test(String(n.title || "")) && /젠포트/.test(String(n.title || ""))));
}
function insGpPorts() {
const gp = (typeof genportLive !== "undefined" && genportLive) ? genportLive : null;
if (!gp) return null;
const one = gp.genport && gp.genport.ok ? gp.genport : null;
const isa = gp.genport_isa && gp.genport_isa.ok ? gp.genport_isa : null;
if (!one && !isa) return null;
return { when: gpWhenLabel(gp.updated_at) || gpWhenLabel(gp.synced_at) || "", one: one, isa: isa };
}
function insPxOf(r) {
const q = r.code ? qtQuoteOf(r.code) : null;
if (q && Number(q.price) > 0) return Number(q.price);
return (r.code ? qtPxCodeOf(r.name) : 0) || 0;
}
function insNoteCard(n) {
if (!n) return `<div class="ins-card is-quiet"><div class="ins-kick"><i></i>BRIEFING · 06:20<span class="t">대기</span></div>`
+ `<div class="ins-sum">아침 브리핑 기록을 아직 불러오지 못했습니다.</div></div>`;
const w = noteWhen(n);
return `<button type="button" class="ins-card" data-kind="note" data-id="${escHtml(String(n.id || ""))}" onclick="insOpen(this.dataset.kind,this.dataset.id)">
        <div class="ins-kick"><i></i>BRIEFING · 06:20<span class="t">${escHtml(insDayOf(w))}</span></div>
        <div class="ins-title">${escHtml(insPlain(n.title))}</div>
        <div class="ins-sum">${escHtml(insPlain(n.summary))}</div>
        <div class="ins-foot"><span class="go">원문 보기 ›</span></div>
      </button>`;
}
    // 목표까지 남은 거리 — 카드가 이미 그려져 있을 때는 이 글자만 갈아 끼운다(5초 틱마다 카드 전체를 다시 그리지 않게).
function insGapInfo(px, target) {
const gap = (px > 0 && target > 0) ? ((target - px) / px) * 100 : null;
return {
gap: gap,
cls: "gap" + (gap == null ? "" : gap >= 0 ? " c-up" : " c-down"),
txt: gap == null ? (target > 0 ? "목표 " + target.toLocaleString() : "—") : "목표까지 " + (gap > 0 ? "+" : "") + gap.toFixed(1) + "%",
};
}
function insPaintGaps() {
const P = insGpPorts();
const grid = document.getElementById("insGrid");
if (!P || !grid) return;
      // 매도·매수 예상 금액(현재가 × 수량)만 5초 틱마다 다시 계산해 갈아 끼운다.
grid.querySelectorAll("[data-amt-side]").forEach(el => {
const p = P[el.dataset.amtPort];
if (!p) return;
const r = gpRows(p, el.dataset.amtSide === "sell" ? "sell_targets" : "buy_targets")
.find(x => x.name === el.dataset.amtName);
if (!r) return;
const amt = insGpAmt(r);
const txt = amt > 0 ? amt.toLocaleString() + "원" : "—";
if (el.textContent !== txt) el.textContent = txt;
});
gpRows(P.one, "buy_targets").slice(0, 3).forEach((r, i) => {
const gpEl = grid.querySelector(`[data-gap="${i}"]`);
if (!gpEl) return;
const g = insGapInfo(insPxOf(r), r.target);
gpEl.className = g.cls;
if (gpEl.textContent !== g.txt) gpEl.textContent = g.txt;
});
}
    // 오늘 젠포트 매매 예정 — 1번·3번 포트의 매도·매수를 같은 모양으로 센다(매도가 먼저).
function insGpList(P) {
const out = [];
[["one", "1번"], ["isa", "3번"]].forEach(([k, label]) => {
const p = P && P[k];
if (!p) return;
gpRows(p, "sell_targets").forEach(r => out.push({ r: r, side: "sell", port: k, portLabel: label }));
gpRows(p, "buy_targets").forEach(r => out.push({ r: r, side: "buy", port: k, portLabel: label }));
});
return out;
}
    // 예상 금액 = 지금 5초 시세 × 수량 (젠포트 매도가가 ‘-’라도 금액을 알 수 있게)
function insGpAmt(r) {
const px = insPxOf(r);
const qty = Number(r && r.qty) || 0;
return (px > 0 && qty > 0) ? px * qty : 0;
}
function insGpCard() {
const P = insGpPorts();
if (!P || !P.one) {
return `<div class="ins-card is-quiet"><div class="ins-kick is-gp"><i></i>GENPORT · 09:02<span class="t">대기</span></div>`
+ `<div class="ins-sum">자동매매 PC가 genport_live.json을 올리면 오늘 매수·매도 예정이 여기에 표시됩니다.</div></div>`;
}
const gp = P.one;
const list = insGpList(P);
const buys = list.filter(x => x.side === "buy"), sells = list.filter(x => x.side === "sell");
const shown = sells.concat(buys).slice(0, 3);
const sum = arr => arr.reduce((a, it) => a + insGpAmt(it.r), 0);
const sellAmt = sum(sells), buyAmt = sum(buys);
const totalAsset = Number(String(gp.total_asset_krw || "").replace(/[^0-9]/g, "")) || 0;
const rows = shown.map(it => {
const amt = insGpAmt(it.r);
const sub = it.side === "sell"
? (it.r.reason || "조건만족")
: (it.r.target > 0 ? "목표 " + it.r.target.toLocaleString() : "시장가");
return `<div class="ins-row is-${it.side}">`
+ `<span class="nm"><i class="ins-side is-${it.side}">${it.side === "buy" ? "매수" : "매도"}</i>${escHtml(it.r.name)}${it.r.qty ? ` <em>${it.r.qty}주</em>` : ""}</span>`
+ `<span class="px" data-amt-side="${it.side}" data-amt-port="${it.port}" data-amt-name="${escHtml(it.r.name)}" title="현재가 × ${it.r.qty || 0}주">${amt > 0 ? amt.toLocaleString() + "원" : "—"}</span>`
+ `<span class="gap">${escHtml(sub)}</span></div>`;
}).join("");
      // 기준일은 '2026.12.11'·'2026-12-11' 두 모양으로 들어온다 — 비교는 -로 통일해서.
const tdRaw = String(gp.target_date || "").replace(/\./g, "-");
const tdTxt = tdRaw.replace(/-/g, ".");
const tdPast = !!tdRaw && tdRaw < localYmdStr(Date.now());
const none = !list.length
? `<div class="ins-row"><span class="nm" style="font-weight:500;color:var(--ink-3);">${tdRaw ? "기준일 " + tdTxt + " · 매수·매도 예정 없음" : "매수·매도 예정 없음"}</span><span class="px"></span><span class="gap">관망</span></div>`
: (list.length > 3 ? `<div class="ins-row"><span class="nm" style="font-weight:500;color:var(--ink-3);">· 외 ${list.length - 3}건</span><span class="px"></span><span class="gap"></span></div>` : "");
const sumLine = []
.concat(sells.length && sellAmt ? [`매도 ${sells.length}건 회수 예상 ${sellAmt.toLocaleString()}원`] : [])
.concat(buys.length && buyAmt ? [`매수 ${buys.length}건 투입 예상 ${buyAmt.toLocaleString()}원`] : [])
.concat(sells.length && sellAmt && totalAsset ? [`보유 평가의 ${Math.round(sellAmt / totalAsset * 100)}%`] : [])
.join(" · ");
return `<button type="button" class="ins-card" data-kind="genport" onclick="insOpen(this.dataset.kind)">
        <div class="ins-kick is-gp"><i></i>GENPORT · 09:02<span class="t">${escHtml(P.when || "동기화 전")}</span></div>
        <div class="ins-title">1. 돈터치 · <span class="ins-n"><b class="is-buy">매수 ${buys.length}</b><b class="is-sell">매도 ${sells.length}</b></span></div>
        ${sumLine ? `<div class="ins-sum is-strong">${escHtml(sumLine)}</div>` : ""}
        <div class="ins-rows">${rows || none}</div>
        <div class="ins-foot"><b>${tdRaw
          ? "기준일 " + tdTxt + (tdPast ? " · 지난 값 · 평일 07:40 확정 후 갱신" : "")
          : (sells.length ? "매도 " + sells.length + "건 포함" : "매수 타점 · 목표가")}</b><span class="go">자세히 ›</span></div>
      </button>`;
}
function insRender() {
const grid = document.getElementById("insGrid");
if (!grid) return;
const mn = insMorningNote();
const P = insGpPorts();
const sig = [mn && mn.id, P && P.when, P && P.one && P.one.target_date,
P ? insGpList(P).map(it => it.side + ":" + it.r.name + ":" + it.r.target + ":" + it.r.reason).join(",") : ""].join("|");
if (sig === INS.sig) { insPaintGaps(); return; }
INS.sig = sig;
grid.innerHTML = insNoteCard(mn) + insGpCard();
const meta = document.getElementById("insMeta");
if (meta) meta.textContent = mn ? "아침 브리핑 " + insStampOf(noteWhen(mn)) : "아침 브리핑 대기";
}
async function insLoadNotes() {
if (notesData || INS.notesBusy) { insRender(); return; }
INS.notesBusy = true;
try {
let r = await fetch("./notes-recent.json?t=" + Date.now());
if (!r.ok) r = await fetch("./notes.json?t=" + Date.now());
notesData = await r.json();
if (notesData && notesData.recent_only) notesData.recentOnly = true;
} catch (e) { INS.notesBusy = false; return; }
INS.notesBusy = false;
insRender();
      // 과거 메모(notes-archive.json 794KB)는 메모 탭을 열 때 loadNotes()→notesMergeArchive() 에서만 받는다.
}
function insStart() {
insRender();
insPlace();
      // 폰에서는 히어로(총자산) 바로 아래로 옮긴다 — 큰 숫자를 먼저 보게.
let t = null;
MC.onResize(() => { clearTimeout(t); t = setTimeout(insPlace, 200); })
      // 첫 화면(히어로·차트)이 그려진 뒤에 570KB 메모를 받는다.
      // v50 P4 — 첫 화면을 막지 않게 유휴 시간에 읽는다(탭 진입 시 지연 로드).
setTimeout(() => {
if (window.requestIdleCallback) requestIdleCallback(insLoadNotes, { timeout: 5000 });
else setTimeout(insLoadNotes, 2500);
}, 2500);
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && INS.open) insClose(); });
}
function insPlace() {
const sec = document.getElementById("insightStrip");
const hero = document.querySelector("#portfolioView .hero");
if (!sec || !hero) return;
      // 폭과 상관없이 히어로(총자산) 바로 뒤 — PC 도 첫 화면에서 큰 숫자를 먼저 본다.
if (sec.previousElementSibling !== hero) hero.after(sec);
}
function insGpBlockHtml(label, no, port) {
if (!port) return `<div class="sh-block-head">${escHtml(label)}<span class="k">동기화 없음</span></div><div class="sh-empty">이 계좌의 젠포트 값을 받지 못했습니다.</div>`;
const buys = gpRows(port, "buy_targets"), sells = gpRows(port, "sell_targets"), holds = gpRows(port, "holdings");
const when = port.target_date ? "기준일 " + String(port.target_date).replace(/-/g, ".") : "기준일 미기록";
const line = (r, side) => {
const px = insPxOf(r);
const gap = (px > 0 && r.target > 0) ? ((r.target - px) / px) * 100 : null;
return `<div class="nf-tr" style="grid-template-columns:minmax(0,1fr) 76px 78px">`
+ `<span class="nf-td">${side ? `<span class="badge u-margin-right-5px" >${side}</span>` : ""}${escHtml(r.name)}</span>`
+ `<span class="nf-td">${px > 0 ? px.toLocaleString() + "원" : "—"}</span>`
+ `<span class="nf-td">${gap == null ? (r.target > 0 ? r.target.toLocaleString() : "—") : (gap > 0 ? "+" : "") + gap.toFixed(1) + "%"}</span></div>`;
};
const body = (buys.length || sells.length)
? `<div class="nf-twrap"><div class="nf-tbl"><div class="nf-tr is-head" style="grid-template-columns:minmax(0,1fr) 76px 78px"><span class="nf-td">매매 예정</span><span class="nf-td">현재가</span><span class="nf-td">목표까지</span></div>`
+ buys.map(r => line(r, "매수")).join("") + sells.map(r => line(r, "매도")).join("") + `</div></div>`
: `<div class="sh-empty">이 기준일에는 매매 예정이 없습니다(관망).</div>`;
const held = holds.length ? `<div class="sh-pos-note">보유 ${holds.length}종목: ` + holds.map(h => escHtml(h.name) + (h.target > 0 ? ` (목표 ${h.target.toLocaleString()}원)` : "")).join(" · ") + `</div>` : "";
return `<h3 class="nf-h"><span>${escHtml(label)}</span><em class="nf-h-k">${escHtml(no)} · ${escHtml(when)}</em></h3>` + body + held;
}
function insOpen(kind, id) {
const sheet = document.getElementById("insSheet"), veil = document.getElementById("insVeil");
const kick = document.getElementById("insKick"), title = document.getElementById("insTitle");
const meta = document.getElementById("insMetaLine"), body = document.getElementById("insBody");
if (!sheet || !body) return;
let html = "";
if (kind === "note") {
const n = ((notesData && notesData.notes) || []).find(x => String(x.id) === String(id));
if (!n) return;
const w = noteWhen(n);
kick.textContent = "BRIEFING · 06:20";
title.textContent = insPlain(n.title);
meta.textContent = `${w.date} ${w.time} · 알림 메모장 원문`.trim();
html = `<div class="nf-lead"><span class="nf-lead-k">오늘의 핵심</span>${escHtml(insPlain(n.summary))}</div>`
+ formatNoteFull(n.full_text || n.summary, { skipLead: true });
} else {
const P = insGpPorts();
const gn = insGenportNote();
kick.textContent = "GENPORT · 09:02";
title.textContent = P ? "젠포트 매매 예정 · 키움 일반 1번 · ISA 3번" : "젠포트 동기화 대기";
meta.textContent = P ? `동기화 ${P.when}` : "genport_live.json 없음";
html = P ? insGpBlockHtml("1. 돈터치 v2.9", "5280-4774", P.one) + insGpBlockHtml("3. 자산배분 isa v0.5", "6689-0572", P.isa) : `<div class="sh-empty">자동매매 PC가 genport_live.json을 올리면 여기에 표시됩니다.</div>`;
if (gn) html += formatNoteFull(gn.full_text || gn.summary, { skipLead: false });
}
body.innerHTML = html;
body.scrollTop = 0;
INS.open = true;
if (sheet) { sheet.classList.add("on"); sheet.setAttribute("aria-hidden", "false"); }
if (veil) veil.classList.add("on");
document.body.style.overflow = "hidden";
const x = sheet.querySelector(".sh-x");
if (x) x.focus({ preventScroll: true });
}
function insClose() {
const sheet = document.getElementById("insSheet"), veil = document.getElementById("insVeil");
INS.open = false;
if (sheet) { sheet.classList.remove("on"); sheet.setAttribute("aria-hidden", "true"); }
if (veil) veil.classList.remove("on");
if (document.getElementById("stockSheet").classList.contains("on") === false) document.body.style.overflow = "";
}

function odoDigitsOf(str) { return str.replace(/[^0-9]/g, "").split("").map(Number); }
function odoLoop(el, num, prevNum, dec) {
if (!el) return;
const str = odoStr(num, dec), pstr = odoStr(prevNum == null ? num : prevNum, dec);
const shape = str.replace(/[0-9]/g, "0");
const still = document.documentElement.classList.contains("no-motion");
const ds = odoDigitsOf(str);
let st = el.__odo;
if (!st || st.shape !== shape) {
el.innerHTML = odoMarkup(str);
const strips = Array.prototype.slice.call(el.querySelectorAll(".odo-s"));
const ps = odoDigitsOf(pstr);
strips.forEach((s, i) => {
s.style.transition = "none";
s.style.transform = "translateY(" + odoPos(ps[i] != null ? ps[i] : ds[i]) + ")";
});
void el.offsetHeight;                       // 한 번 그려서 시작 위치를 확정한다
strips.forEach(s => { s.style.transition = ""; });
st = el.__odo = { shape: shape, strips: strips, digits: ps.slice(), num: Number(prevNum == null ? num : prevNum) };
}
const up = Number(num) >= st.num;
st.strips.forEach((s, i) => {
const nD = ds[i], oD = st.digits[i];
Array.prototype.forEach.call(s.children, (c, ci) => {
const hide = ci !== nD ? "true" : null;
if (hide) c.setAttribute("aria-hidden", "true"); else c.removeAttribute("aria-hidden");
});
if (nD === oD) return;
clearTimeout(s.__wr);
if (!still && up && nD < oD) {
          // 9→0 등 위로 넘김: 두 번째 바퀴(nD + 10)로 굴린 뒤 첫 바퀴(nD)로 무음 복귀
s.style.transition = "";
s.style.transform = "translateY(" + odoPos(nD + 10) + ")";
s.__wr = setTimeout(() => {
s.style.transition = "none";
s.style.transform = "translateY(" + odoPos(nD) + ")";
void s.offsetHeight;
s.style.transition = "";
}, 470);
} else if (!still && !up && nD > oD) {
          // 0→9 등 아래로 넘김: 두 번째 바퀴(oD + 10)에서 즉시 시작해 첫 바퀴(nD)로 굴림
s.style.transition = "none";
s.style.transform = "translateY(" + odoPos(oD + 10) + ")";
void s.offsetHeight;
s.style.transition = "";
s.style.transform = "translateY(" + odoPos(nD) + ")";
} else {
s.style.transition = still ? "none" : "";
s.style.transform = "translateY(" + odoPos(nD) + ")";
}
});
st.digits = ds; st.num = Number(num);
}

    // ── 모바일 상세 시트: 핸들을 아래로 당겨 닫기 ────────────────────
function shDragStart() {
const sheet = document.getElementById("stockSheet");
const head = document.getElementById("shHead");
const handle = document.getElementById("shHandle");
if (!sheet || !head) return;
const isMobile = () => window.matchMedia("(max-width: 859px)").matches;
let on = false, y0 = 0, dy = 0;
const down = e => {
if (!isMobile() || !sheet.classList.contains("on")) return;
if (e.target && e.target.closest && e.target.closest("button.sh-star, button.sh-x")) return;
on = true; y0 = e.clientY; dy = 0;
sheet.classList.add("is-dragging");
try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { MC.warn("tab-portfolio.js:4583 shDragStart", err); }
};
const move = e => {
if (!on) return;
dy = Math.max(0, e.clientY - y0);
if (dy > 4) {
e.preventDefault();
sheet.style.transform = "translateY(" + dy.toFixed(0) + "px)";
}
};
const up = () => {
if (!on) return;
on = false;
sheet.classList.remove("is-dragging");
sheet.style.transform = "";
if (dy > 96) closeStockSheet();
dy = 0;
};
[head, handle].forEach(el => {
if (!el) return;
el.addEventListener("pointerdown", down);
el.addEventListener("pointermove", move);
el.addEventListener("pointerup", up);
el.addEventListener("pointercancel", up);
});
}

    // ── 모바일: 맨 위에서 당겨 새로고침 ───────────────────────────
function ptrStart() {
const el = document.getElementById("ptr");
const txt = document.getElementById("ptrTxt");
if (!el) return;
const isMobile = () => window.matchMedia("(max-width: 860px)").matches;
let pulling = false, y0 = 0, dy = 0, busy = false;
      // 손가락이 내려온 거리(dy)보다 인디케이터가 덜 내려온다 — 당길수록 무거워지는 저항감
const pullOf = d => 18 * (1 - Math.exp(-d / 18)) + d * 0.5;
const reset = () => {
el.style.transform = "";
el.classList.remove("is-pull", "is-ready", "is-busy");
if (txt) txt.textContent = "당겨서 새로고침";
};
const refresh = async () => {
busy = true;
el.classList.remove("is-ready");
el.classList.add("is-pull", "is-busy");
if (txt) txt.textContent = "새로고침 중…";
try {
await loadData();
if (typeof qtPollQuotes === "function") qtPollQuotes();
if (typeof wlPoll === "function") wlPoll(true);
if (currentMode === "journal") renderJournal();
if (typeof toast === "function") toast("새로고침 완료", "시세와 자산을 다시 받았습니다 · " + qtClock(), "ok", 2400);
} catch (e) { MC.warn("tab-portfolio.js:4635 ptrStart", e); }
setTimeout(() => { busy = false; reset(); }, 520);
};
window.addEventListener("touchstart", e => {
if (!isMobile() || busy || !e.touches || e.touches.length !== 1) return;
if (window.scrollY > 2) return;
if (sheetKey) return;                       // 상세 시트가 열려 있하면 당기기는 시트 몫
y0 = e.touches[0].clientY; dy = 0; pulling = true;
}, { passive: true });
window.addEventListener("touchmove", e => {
if (!pulling || busy) return;
dy = e.touches[0].clientY - y0;
if (dy <= 0 || window.scrollY > 2) {
if (dy <= 0) { el.classList.remove("is-pull", "is-ready"); el.style.transform = ""; }
return;
}
if (dy < 12) return;
const pulled = pullOf(dy);
const f = Math.min(1, pulled / 80);
el.classList.add("is-pull");
el.style.transform = "translate(-50%, " + Math.round(-64 + f * 64) + "px)";
el.classList.toggle("is-ready", pulled >= 64);
if (txt) txt.textContent = pulled >= 64 ? "놓으면 새로고침" : "당겨서 새로고침";
if (dy > 40 && e.cancelable) e.preventDefault();
}, { passive: false });
const end = () => {
if (!pulling) return;
const go = pullOf(dy) >= 64;
pulling = false; dy = 0;
if (go) refresh(); else reset();
};
window.addEventListener("touchend", end, { passive: true });
window.addEventListener("touchcancel", end, { passive: true });
}

    // v16 — 맨 위로: 900px 넘게 내려가면 오른쪽 아래에 나타난다(스크롤 리스너 1개, passive)
function toTopGo() {
try {
window.scrollTo({ top: 0, behavior: document.documentElement.classList.contains("no-motion") ? "auto" : "smooth" });
} catch (e) { window.scrollTo(0, 0); }
}

    // ══════════════════════════════════════════════════════════════
    //  v8 — 살아 있는 화면 (시장 타임라인 · 게이지 · 스태거드 · 주도주 뱃지)
    // ══════════════════════════════════════════════════════════════

    // ── ① 시장 타임라인 — 1초마다 카운트다운 span 과 progress transform 만 바꾼다
function mkTzParts(tz) {
const p = {};
try {
new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
.formatToParts(new Date()).forEach(x => { p[x.type] = x.value; });
} catch (e) {
const off = tz === "Asia/Seoul" ? 9 : -5;   // Intl 이 없으면 고정 오프셋(서머타임 미반영)
const d = new Date(Date.now() + off * 3600000);
return { wd: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getUTCDay()], h: d.getUTCHours(), m: d.getUTCMinutes(), s: d.getUTCSeconds() };
}
return { wd: p.weekday || "Mon", h: Number(p.hour) % 24, m: Number(p.minute) || 0, s: Number(p.second) || 0 };
}
function mkClockTxt(sec) {
const s = Math.max(0, Math.round(sec));
const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}
    // 열린 구간이면 그 구간의 [진행률, 마감까지], 닫혔으면 다음 개장까지 남은 분
function mkNextOpen(wd, mins, base) {
const dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(wd);
if (dow >= 1 && dow <= 5 && mins < base) return base - mins;
const days = dow === 5 ? 3 : dow === 6 ? 2 : 1;   // 금요일 마감 후 → 월요일
return days * 1440 - mins + base;
}
function mkKr() {
const p = mkTzParts("Asia/Seoul");
const mins = p.h * 60 + p.m + p.s / 60;
const weekend = p.wd === "Sat" || p.wd === "Sun";
      // 한국장 네 구간: 08:00 동시호가 · 09:00 정규장 · 15:30 마감 동시호가 · 15:40~18:00 시간외 단일가
if (!weekend) {
if (mins >= 540 && mins < 930) return { ph: "장중", live: true, pre: "마감까지", cd: (930 - mins) * 60, frac: (mins - 540) / 390 };
if (mins >= 480 && mins < 540) return { ph: "동시호가", pre: "개장까지", cd: (540 - mins) * 60, frac: 0, wait: true };
if (mins >= 930 && mins < 940) return { ph: "마감 동시호가", pre: "시간외까지", cd: (940 - mins) * 60, frac: (mins - 540) / 390 };
if (mins >= 940 && mins < 1080) return { ph: "시간외", live: true, pre: "종료까지", cd: (1080 - mins) * 60, frac: (mins - 940) / 140 };
}
return { ph: weekend ? "휴장" : "마감", live: false, pre: "개장까지", cd: mkNextOpen(p.wd, mins, 540) * 60, frac: 0 };
}
function mkUs() {
const p = mkTzParts("America/New_York");
const mins = p.h * 60 + p.m + p.s / 60;
const weekend = p.wd === "Sat" || p.wd === "Sun";
if (!weekend) {
if (mins >= 240 && mins < 570) return { ph: "프리", live: true, pre: "정규장까지", cd: (570 - mins) * 60, frac: (mins - 240) / 330 };
if (mins >= 570 && mins < 960) return { ph: "정규장", live: true, pre: "마감까지", cd: (960 - mins) * 60, frac: (mins - 570) / 390 };
if (mins >= 960 && mins < 1200) return { ph: "애프터", live: true, pre: "마감까지", cd: (1200 - mins) * 60, frac: (mins - 960) / 240 };
}
return { ph: weekend ? "휴장" : "마감", live: false, pre: weekend ? "개장까지" : "프리 개장까지", cd: mkNextOpen(p.wd, mins, 240) * 60, frac: 0 };
}
function mkBtc() {
const d = new Date();
const sec = d.getUTCHours() * 3600 + d.getUTCMinutes() * 60 + d.getUTCSeconds();
return { ph: "24시간", live: true, pre: "일봉 마감까지", cd: 86400 - sec, frac: sec / 86400 };
}
function mkTick() {
if (document.hidden) return;
const set = (id, txt) => {
const el = document.getElementById(id);
if (el && el.textContent !== txt) el.textContent = txt;
};
const kp = mkTzParts("Asia/Seoul");
set("pulseNow", "KST " + String(kp.h).padStart(2, "0") + ":" + String(kp.m).padStart(2, "0") + ":" + String(kp.s).padStart(2, "0"));
[["Kr", mkKr], ["Us", mkUs], ["Btc", mkBtc]].forEach(([k, fn]) => {
const it = fn();
set("mk" + k + "Ph", it.ph);
set("mk" + k + "Cd", it.pre + " " + mkClockTxt(it.cd));
const cell = document.getElementById("mk" + k);
if (cell) { cell.classList.toggle("is-live", it.live); cell.classList.toggle("is-wait", !!it.wait); }
const bar = document.getElementById("mk" + k + "Bar");
const tf = "scaleX(" + it.frac.toFixed(4) + ")";
if (bar && bar.style.transform !== tf) bar.style.transform = tf;
});
}

function holdGaugeMove() {
document.querySelectorAll(".holding-row[data-k] .h-range-dot").forEach(dot => {
const row = dot.closest(".holding-row");
const k = row ? row.getAttribute("data-k") : "";
if (!k) return;
const to = dot.style.left || "";
const from = GRM.get(k);
GRM.set(k, to);
if (from == null || from === to) return;
dot.style.transition = "none";
dot.style.left = from;
void dot.offsetWidth;        // 이전 자리에 한 프레임 그려 두어야 transition 이 시작된다
dot.style.transition = "";
dot.style.left = to;
});
}

function stgWant() {
STG.want = true;
      // 탭·기간을 바꾸면 막대 차트도 다시 차오른다(5초 주기 재렌더에는 흔들리지 않게).
window.__dvMonthGrowAt = Date.now();
window.__jfGrowAt = Date.now();
}
function stgRun() {
if (!STG.want) return;
STG.want = false;
const root = document.getElementById("portfolioView");
if (!root || document.documentElement.classList.contains("no-motion")) return;
const nodes = Array.prototype.slice.call(root.querySelectorAll(
        ":scope > section.panel, :scope > .bento > div > section.panel, :scope > .bento > div > .hold-grid > *"
));
if (!nodes.length) return;
clearTimeout(STG.t);
nodes.forEach((el, i) => {
el.classList.remove("stg-in");
el.style.setProperty("--i", String(Math.min(i, 14)));
});
void root.offsetWidth;
nodes.forEach(el => el.classList.add("stg-in"));
STG.t = setTimeout(() => nodes.forEach(el => el.classList.remove("stg-in")), 1200);
}

function leadMvInfo(rows) {
const k = LEAD.market + "|" + LEAD.kind;
const at = FD.leadersAt || 0;
const m = LDS.mem[k];
if (m && m.at === at) return m.mv;
let store = {};
try { store = JSON.parse(MC.store.get(LDS.key) || "{}") || {}; } catch (e) { store = {}; }
const today = localYmdStr(Date.now());
const prev = store.d === today && store.s ? store.s[k] : null;
const mv = rows.map((r, i) => {
if (!prev || !r.code) return "";
const p = prev[r.code];
if (p == null) return { cls: "is-new", txt: "NEW" };
const d = p - (i + 1);
return d === 0 ? "" : d > 0 ? { cls: "up", txt: "▲" + d } : { cls: "down", txt: "▼" + (-d) };
});
LDS.mem[k] = { at, mv };
if (at) {
store.d = today; store.s = store.s || {}; store.s[k] = {};
rows.forEach((r, i) => { if (r.code) store.s[k][r.code] = i + 1; });
try { MC.store.set(LDS.key, JSON.stringify(store)); } catch (e) { MC.warn("tab-portfolio.js:4817 leadMvInfo", e); }
}
return mv;
}

function privIsOn() { return document.documentElement.classList.contains("is-priv"); }
function privPaintBtn() {
const b = document.getElementById("privBtn");
if (!b) return;
const on = privIsOn();
b.classList.toggle("is-on", on);
b.setAttribute("aria-pressed", on ? "true" : "false");
b.title = on ? "금액 보이기" : "금액 가리기";
b.setAttribute("aria-label", b.title);
}
function privStart() {
const on = MC.pvGet();
document.documentElement.classList.toggle("is-priv", on);
privPaintBtn();
privWatch();
}
function privToggle() {
const on = !privIsOn();
document.documentElement.classList.toggle("is-priv", on);
MC.pvSet(on);
privPaintBtn();
privRestore();
if (payload && currentMode === "portfolio") renderAll();
if (sheetKey) renderSheet();
if (on) privApply();
toast(on ? "금액 가리기 켜짐" : "금액 가리기 꺼짐",
on ? "원·달러 금액을 •••• 로 바꿉니다. 등락률과 차트는 그대로 보입니다." : "금액을 다시 보여 줍니다.",
        "info", 3200);
}
function privApply() {
if (!privIsOn()) return;
const hosts = [document.getElementById("portfolioView"), document.getElementById("journalView"),
document.getElementById("lotteryView"), document.getElementById("stockSheet"), document.getElementById("insSheet")].filter(Boolean);
hosts.forEach((host) => {
const w = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, {
acceptNode(n) {
const v = n.nodeValue;
if (!v || !/\d/.test(v)) return NodeFilter.FILTER_REJECT;
let el = n.parentElement;
for (let i = 0; el && i < 7; i++, el = el.parentElement) {
if (el.matches && el.matches(PRIV_SKIP)) return NodeFilter.FILTER_REJECT;
}
return NodeFilter.FILTER_ACCEPT;
},
});
const hits = [];
while (w.nextNode()) hits.push(w.currentNode);
hits.forEach((n) => {
const v = n.nodeValue;
const m = v.replace(PRIV_RE, (s2) => (/^\$/.test(s2.trim()) ? "$••••" : /원|달러\s*$/.test(s2) ? "••••••원" : "••••"));
if (m === v) return;
if (n.__pv == null) n.__pv = v;
n.nodeValue = m;
PRIV.masked.push(n);
});
});
}
function privRestore() {
PRIV.masked.forEach((n) => { if (n && n.__pv != null) { n.nodeValue = n.__pv; n.__pv = null; } });
PRIV.masked = [];
}
    // 5초 시세가 textContent 를 다시 쓰거나 시트가 새로 그려져도 가린 상태가 유지되게.
function privWatch() {
if (PRIV.obs || !window.MutationObserver) return;
let t = 0;
PRIV.obs = new MutationObserver(() => {
if (!privIsOn() || PRIV.busy) return;
clearTimeout(t);
t = setTimeout(() => { PRIV.busy = true; try { privApply(); } finally { PRIV.busy = false; } }, 50);
});
PRIV.obs.observe(document.body, { childList: true, subtree: true, characterData: true });
}

function palActions() {
return [
{ grp: "이동", ic: "₩", nm: "자산 현황", note: "총자산 · 보유 종목", run: () => { setGroup("invest", document.querySelectorAll(".seg-btn")[0]); scrollTop0(); } },
{ grp: "이동", ic: "≡", nm: "매매일지", note: "캘린더 · 체결", run: () => { setGroup("invest", document.querySelectorAll(".seg-btn")[0]); setMode("journal", document.querySelectorAll("#investSubNav .pill-btn")[1]); } },
{ grp: "이동", ic: "◔", nm: "배당 · 분배금", note: "월별 · 시뮬", run: () => { setGroup("invest", document.querySelectorAll(".seg-btn")[0]); palScrollTo("divCard"); } },
{ grp: "이동", ic: "▦", nm: "오늘 시장 히트맵", note: "코스피 · 미국", run: () => { setGroup("invest", document.querySelectorAll(".seg-btn")[0]); palScrollTo("mktCard"); } },
{ grp: "이동", ic: "◎", nm: "포트폴리오 X-Ray", note: "집중도 · 기여도", run: () => { setGroup("invest", document.querySelectorAll(".seg-btn")[0]); palScrollTo("xrayCard"); } },
{ grp: "이동", ic: "☁", nm: "복권", note: "로또 · 연금", run: () => { setGroup("lottery", document.querySelectorAll(".seg-btn")[1]); scrollTop0(); } },
{ grp: "이동", ic: "✎", nm: "알림 메모장", note: "브리핑 기록", run: () => { setGroup("ops", document.querySelectorAll(".seg-btn")[2]); setMode("notes", document.querySelectorAll("#opsSubNav .pill-btn")[0]); } },
{ grp: "이동", ic: "↗", nm: "스테이앤플랜 SEO", note: "색인 · 노출", run: () => { setGroup("ops", document.querySelectorAll(".seg-btn")[2]); setMode("seo", document.querySelectorAll("#opsSubNav .pill-btn")[1]); } },
{ grp: "이동", ic: "☰", nm: "방글이 작업일지", note: "날짜별 기록", run: () => { setGroup("worklog", document.querySelectorAll(".seg-btn")[3]); scrollTop0(); } },
{ grp: "동작", ic: "◐", nm: "다크 모드 전환", note: document.documentElement.getAttribute("data-theme") === "dark" ? "지금 다크" : "지금 라이트", run: () => themeToggle() },
{ grp: "동작", ic: "◉", nm: "금액 가리기", note: "프라이버시 모드", run: () => privToggle() },
{ grp: "동작", ic: "↻", nm: "새로고침", note: "잔고 다시 받기", run: () => loadData() },
];
}
function palScrollTo(id) {
setTimeout(() => { const el = document.getElementById(id); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
}
function scrollTop0() { try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); } }
function palOpen() {
PAL.open = true;
PAL.q = ""; PAL.idx = 0;
const veil = document.getElementById("palVeil");
if (veil) veil.classList.add("on");
const inp = document.getElementById("palInput");
if (inp) { inp.value = ""; setTimeout(() => inp.focus(), 30); }
PAL.items = palActions();
palRender();
}
function palClose() {
PAL.open = false;
PAL.q = "";
const veil = document.getElementById("palVeil");
if (veil) veil.classList.remove("on");
const inp = document.getElementById("palInput");
if (inp) inp.blur();
}
function palInputChange(v) {
PAL.q = String(v || "");
clearTimeout(PAL.timer);
const q = PAL.q.trim();
if (!q) { PAL.items = palActions(); PAL.idx = 0; palRender(); return; }
      // 메뉴는 즉시, 종목은 220ms 디바운스(관심종목 검색과 같은 규칙)
PAL.items = palActions().filter((a) => (a.nm + " " + (a.note || "")).toLowerCase().indexOf(q.toLowerCase()) >= 0);
PAL.idx = 0;
palRender();
PAL.timer = setTimeout(() => palSearch(q), 220);
}
async function palSearch(q) {
const seq = ++PAL.seq;
const list = document.getElementById("palList");
if (list && !PAL.items.length) list.innerHTML = `<div class="pal-empty">“${escHtml(q)}” 찾는 중…</div>`;
const j = await fdGet("?search=" + encodeURIComponent(q));
if (seq !== PAL.seq || !PAL.open) return;
const res = (j && j.results ? j.results : []).slice(0, 8).map((it) => ({
grp: "종목", ic: it.region === "US" ? "$" : "₩", nm: it.name, note: (it.code || "") + " · " + (it.region === "US" ? "미국 " : "국내 ") + (it.marketName || it.market || ""),
stock: it, run: () => palOpenStock(it),
}));
const acts = palActions().filter((a) => (a.nm + " " + (a.note || "")).toLowerCase().indexOf(q.toLowerCase()) >= 0);
PAL.items = res.concat(acts);
PAL.idx = 0;
palRender();
}
function palRowHtml(a, i) {
return `<button type="button" class="pal-row${i === PAL.idx ? " is-cursor" : ""}" role="option" aria-selected="${i === PAL.idx ? "true" : "false"}"
        data-i="${i}" onclick="palPick(${i})" onmouseenter="palHover(${i})">
        <span class="ic" aria-hidden="true">${escHtml(a.ic || "·")}</span>
        <span class="nm">${escHtml(a.nm)}${a.note ? `<em>${escHtml(a.note)}</em>` : ""}</span>
        ${a.stock ? `<span class="tag">${a.stock.region === "US" ? "미국" : "국내"}</span>` : ""}
      </button>`;
}
function palRender() {
const list = document.getElementById("palList");
if (!list) return;
const items = PAL.items;
if (!items.length) {
list.innerHTML = PAL.q ? `<div class="pal-empty">“${escHtml(PAL.q)}” 결과가 없습니다 · 종목 이름이나 메뉴를 입력해 보세요.</div>` : `<div class="pal-empty">불러오는 중…</div>`;
return;
}
let html = "", grp = "";
items.forEach((a, i) => {
if (a.grp !== grp) { grp = a.grp; html += `<div class="pal-grp">${escHtml(grp)}</div>`; }
html += palRowHtml(a, i);
});
list.innerHTML = html;
const inp = document.getElementById("palInput");
if (inp) inp.setAttribute("aria-expanded", "true");
}
function palHover(i) {
if (PAL.idx === i) return;
PAL.idx = i;
document.querySelectorAll("#palList .pal-row").forEach((el) => {
const on = Number(el.dataset.i) === i;
el.classList.toggle("is-cursor", on);
el.setAttribute("aria-selected", on ? "true" : "false");
});
}
function palPick(i) {
const a = PAL.items[i];
if (!a) return;
palClose();
setTimeout(() => { try { a.run(); } catch (e) { MC.warn("tab-portfolio.js:4997 palPick", e); } }, 40);
}
function palKey(e) {
if (e.key === "Escape") { e.preventDefault(); palClose(); return; }
if (e.key === "ArrowDown" || e.key === "ArrowUp") {
e.preventDefault();
const n = PAL.items.length;
if (!n) return;
PAL.idx = e.key === "ArrowDown" ? (PAL.idx + 1) % n : (PAL.idx - 1 + n) % n;
palHover(PAL.idx);
const cur = document.querySelector(`#palList .pal-row[data-i="${PAL.idx}"]`);
if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: "nearest" });
return;
}
if (e.key === "Enter") { e.preventDefault(); palPick(PAL.idx); }
}
function palHeldOf(code) {
if (!payload || !code) return null;
const want = String(code).toUpperCase();
for (const k of ["kiwoom", "kiwoom_isa", "toss", "mirae"]) {
const a = (payload.latest || {})[k] || {};
for (const s of (a.stocks || [])) {
if (String(qtCodeOf(s.name)).toUpperCase() === want) return { acct: k === "kiwoom_isa" ? "isa" : k, name: s.name };
}
}
return null;
}
function palOpenStock(it) {
if (!it || !it.code) return;
const held = palHeldOf(it.code);
if (held) openStockSheet(held.acct, held.name);
else openLeadSheet(it.code, it.name, it.region === "US" ? "us" : (String(it.market || "").toUpperCase() === "KOSDAQ" ? "kosdaq" : "kospi"), "search");
}

function uaStart() {
try { UA.map = JSON.parse(MC.store.get(UA.key) || "{}") || {}; } catch (e) { UA.map = {}; }
try { UA.seen = JSON.parse(sessionStorage.getItem(UA.key + ".seen") || "{}") || {}; } catch (e) { UA.seen = {}; }
}
function uaOf(code) { return code ? (UA.map[String(code).toUpperCase()] || null) : null; }
    // 차트 참조선 목록에 내 목표·손절을 얹는다(젠포트 목표·평단과 같은 방식).
function uaAlertRefs(code) {
const a = uaOf(code);
if (!a) return [];
return [["utgt", "내 목표", Number(a.tgt) || 0, "var(--cs-tgt)"], ["ustop", "내 손절", Number(a.stop) || 0, "var(--down)"]];
}
function uaSave(code, usd) {
if (!code) return;
const t = document.getElementById("uaTgt"), s2 = document.getElementById("uaStop");
const numOf = (el) => { const v = Number(String(el && el.value || "").replace(/[,\s]/g, "")); return v > 0 ? v : 0; };
const tgt = numOf(t), stop = numOf(s2);
const k = String(code).toUpperCase();
if (!tgt && !stop) delete UA.map[k];
else UA.map[k] = { tgt: tgt || 0, stop: stop || 0, at: Date.now() };
try { MC.store.set(UA.key, JSON.stringify(UA.map)); } catch (e) { MC.warn("tab-portfolio.js:5050 uaSave", e); }
if (sheetKey) renderSheet();
if (payload && currentMode === "portfolio") uaPaintBadges();
toast(tgt || stop ? "목표가를 저장했습니다" : "목표가를 지웠습니다",
tgt || stop ? `${code} · 목표 ${tgt ? tgt.toLocaleString() + (usd ? "$" : "원") : "—"} · 손절 ${stop ? stop.toLocaleString() + (usd ? "$" : "원") : "—"}` : `${code} 의 목표·손절선을 모두 지웠습니다.`,
        "info", 3600);
}
function uaBoxHtml(code, px, usd) {
if (!code) return "";
const a = uaOf(code) || {};
const cur = Number(px) > 0 ? Number(px) : 0;
const hint = cur ? `현재가 ${cur.toLocaleString(usd ? "en-US" : "ko-KR")}${usd ? "$" : "원"}` : "";
return `<div class="ua-box">
        <div class="ua-head"><span class="k">내 목표가 · 손절가</span>
          <button class="ua-nbtn${uaNotifState() === "granted" ? " is-on" : ""}" id="uaNotifBtn" type="button" onclick="uaNotifAsk()"
                  title="목표가·손절가에 닿으면 이 브라우저에도 알림을 보냅니다">${uaNotifLabel()}</button>
          <span class="s">${hint}</span></div>
        <div class="ua-row">
          <span class="ua-lab l-tgt">목표</span>
          <input class="ua-in" id="uaTgt" type="number" inputmode="decimal" min="0" step="any" placeholder="${usd ? "목표가 $" : "목표가 원"}"
                 value="${a.tgt ? a.tgt : ""}" aria-label="내 목표가" />
          <span class="ua-lab l-stop">손절</span>
          <input class="ua-in" id="uaStop" type="number" inputmode="decimal" min="0" step="any" placeholder="${usd ? "손절가 $" : "손절가 원"}"
                 value="${a.stop ? a.stop : ""}" aria-label="내 손절가" />
          <button class="ua-save" type="button" onclick="uaSave('${escHtml(code)}', ${usd ? "true" : "false"})">저장</button>
        </div>
        <div class="ua-note">차트에 점선으로 그려지고, 5초 시세가 이 가격에 닿으면 화면 위 알림과 종목 카드 배지로 알려드립니다. 이 브라우저에만 저장됩니다.</div>
      </div>`;
}
function uaScan() {
if (!AL.on) return;
const codes = Object.keys(UA.map || {});
if (!codes.length) return;
codes.forEach((code) => {
const a = UA.map[code];
if (!a) return;
const q = qtIsUS(code) ? qtUsOf(code) : QT.quotes[code];
const px = Number(q && q.price) || 0;
if (!(px > 0)) return;
const usd = qtIsUS(code);
const u = usd ? "$" : "원";
if (a.tgt > 0 && px >= a.tgt && alOnce("ua-tgt:" + code + ":" + a.at)) {
toast("내 목표가 도달", `${code} ${px.toLocaleString(usd ? "en-US" : "ko-KR")}${u} · 내 목표 ${a.tgt.toLocaleString(usd ? "en-US" : "ko-KR")}${u}`, "hit", 9000);
uaNotify("내 목표가 도달 · " + code, `${px.toLocaleString(usd ? "en-US" : "ko-KR")}${u} — 내 목표 ${a.tgt.toLocaleString(usd ? "en-US" : "ko-KR")}${u}`, "ua-tgt:" + code);
}
if (a.stop > 0 && px <= a.stop && alOnce("ua-stop:" + code + ":" + a.at)) {
toast("내 손절가 닿음", `${code} ${px.toLocaleString(usd ? "en-US" : "ko-KR")}${u} · 내 손절 ${a.stop.toLocaleString(usd ? "en-US" : "ko-KR")}${u}`, "near", 9000);
uaNotify("내 손절가 닿음 · " + code, `${px.toLocaleString(usd ? "en-US" : "ko-KR")}${u} — 내 손절 ${a.stop.toLocaleString(usd ? "en-US" : "ko-KR")}${u}`, "ua-stop:" + code);
}
});
}
    // 종목 카드 배지 — 목표/손절에 닿은 종목 줄에만 붙는다(줄 템플릿을 건드리지 않고 한 곳에서 찍는다).
function uaPaintBadges() {
if (!payload) return;
document.querySelectorAll("#portfolioView .holding-row[data-k]").forEach((row) => {
const k = row.dataset.k || "";
const i = k.indexOf(":");
const name = i > 0 ? k.slice(i + 1) : "";
const code = name ? qtCodeOf(name) : "";
const a = uaOf(code);
let badge = row.querySelector(".ua-badge");
if (!a || (!a.tgt && !a.stop)) { if (badge) badge.remove(); return; }
const q = qtIsUS(code) ? qtUsOf(code) : QT.quotes[code];
const px = Number(q && q.price) || 0;
const hitT = a.tgt > 0 && px >= a.tgt, hitS = a.stop > 0 && px <= a.stop;
const txt = hitT ? "목표 도달" : hitS ? "손절 닿음" : a.tgt ? "목표 " + Math.round(a.tgt).toLocaleString() : "손절 " + Math.round(a.stop).toLocaleString();
if (!badge) {
badge = document.createElement("span");
badge.className = "ua-badge";
const nm = row.querySelector(".h-name");
if (nm) nm.appendChild(badge); else row.appendChild(badge);
}
badge.textContent = txt;
badge.classList.toggle("hit", hitT || hitS);
});
}

function fxPopHide() {
const p = document.getElementById("fxPop");
if (p) p.classList.remove("on");
const c = document.getElementById("lsFxCell");
if (c) c.setAttribute("aria-expanded", "false");
FXP.open = false;
}
async function fxPopToggle(cell) {
const pop = document.getElementById("fxPop");
if (!pop) return;
if (FXP.open) { fxPopHide(); return; }
const r = cell.getBoundingClientRect();
const w = 238;
const left = Math.max(10, Math.min(window.innerWidth - w - 10, r.left + r.width / 2 - w / 2));
const top = Math.min(window.innerHeight - 150, r.bottom + 8);
pop.style.left = left + "px";
pop.style.top = top + "px";
pop.classList.add("on");
FXP.open = true;
if (cell) cell.setAttribute("aria-expanded", "true");
if (!FXP.data || Date.now() - FXP.at > 600000) {
const j = await fdGet("?fxchart=1");
if (j && j.fxchart) { FXP.data = j.fxchart; FXP.at = Date.now(); }
}
fxPopPaint();
}
function fxPopPaint() {
const d = FXP.data;
const valEl = document.getElementById("fxPopVal");
const metaEl = document.getElementById("fxPopMeta");
const svg = document.getElementById("fxPopSvg");
const lo = document.getElementById("fxPopLo"), hi = document.getElementById("fxPopHi");
if (!d || !d.points || d.points.length < 2) {
if (valEl) valEl.textContent = "불러오지 못했습니다";
return;
}
const pts = d.points.map((p) => Number(p[1])).filter((v) => Number.isFinite(v));
const last = pts[pts.length - 1], first = pts[0];
const chg = first ? ((last - first) / first) * 100 : 0;
const cls = chg > 0 ? "c-up" : chg < 0 ? "c-down" : "";
if (valEl) valEl.innerHTML = `${last.toLocaleString(undefined, { maximumFractionDigits: 2 })}원<em class="${cls}">${chg > 0 ? "+" : ""}${chg.toFixed(2)}%</em>`;
if (metaEl) metaEl.textContent = `${d.points.length}일 · ${String(d.points[0][0]).replace(/^(\d{4})(\d{2})(\d{2})$/, "$2.$3")}~`;
const mn = Math.min(...pts), mx = Math.max(...pts), sp = (mx - mn) || 1;
const W = 220, H = 46;
const X = (i) => (i / (pts.length - 1)) * W;
const Y = (v) => H - 3 - ((v - mn) / sp) * (H - 6);
const line = pts.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(" ");
if (svg) {
svg.innerHTML = `<polyline points="${line}" fill="none" stroke="${chg >= 0 ? "var(--up)" : "var(--down)"}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`
+ `<circle cx="${X(pts.length - 1).toFixed(1)}" cy="${Y(last).toFixed(1)}" r="2.4" fill="${chg >= 0 ? "var(--up)" : "var(--down)"}"/>`;
}
if (lo) lo.textContent = `최저 ${mn.toLocaleString(undefined, { maximumFractionDigits: 1 })}`;
if (hi) hi.textContent = `최고 ${mx.toLocaleString(undefined, { maximumFractionDigits: 1 })}`;
}

function tkHeldList() {
if (!payload) return [];
const seen = {}, rows = [];
["kiwoom", "kiwoom_isa", "toss", "mirae"].forEach((k) => {
const a = (payload.latest || {})[k] || {};
(a.stocks || []).forEach((s) => {
const code = qtCodeOf(s.name);
if (!code || seen[code]) return;
seen[code] = 1;
rows.push({ acct: k === "kiwoom_isa" ? "isa" : k, name: s.name, code: code });
});
});
return rows;
}
function tkQuoteOf(code) { return qtIsUS(code) ? qtUsOf(code) : (QT.quotes[code] || null); }
function tkPctTxt(p) { return Number.isFinite(p) ? (p > 0 ? "+" : "") + p.toFixed(2) + "%" : ""; }
function tkItems() {
const items = [];
const idx = (k, label) => {
const q = (QT.indices || {})[k];
if (!q || !Number.isFinite(Number(q.price))) return;
items.push({
key: "i:" + k, label: label, kind: "idx", pct: Number(q.pct), d: tkPctTxt(Number(q.pct)),
px: Number(q.price).toLocaleString("ko-KR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
});
};
idx("KOSPI", "코스피"); idx("KOSDAQ", "코스닥");
idx("NASDAQ", "나스닥"); idx("SP500", "S&P500");
if (Number(MKT.last) > 0) {
const chg = MKT.open24h ? (MKT.last / MKT.open24h - 1) * 100 : NaN;
items.push({ key: "i:BTC", label: "BTC", kind: "idx", pct: chg, d: tkPctTxt(chg), px: "$" + Math.round(MKT.last).toLocaleString("en-US") });
}
idx("USDKRW", "원/달러");
const shown = {};
tkHeldList().forEach((h) => {
const q = tkQuoteOf(h.code);
if (!q || !Number.isFinite(Number(q.price)) || shown[h.code]) return;
shown[h.code] = 1;
const usd = qtIsUS(h.code);
items.push({
key: "s:" + h.acct + ":" + h.code, label: h.name, kind: "stock", code: h.code, acct: h.acct, name: h.name,
pct: Number(q.pct), d: tkPctTxt(Number(q.pct)),
px: usd ? "$" + Number(q.price).toFixed(2) : Math.round(Number(q.price)).toLocaleString("ko-KR"),
});
});
      // 오늘 주도주 — 지금 순위표가 보고 있는 시장의 상승 상위 5개
const set = FD.leaders ? (FD.leaders[LEAD.market] || {}) : {};
(set.up || []).slice(0, 5).forEach((r) => {
const code = String(r.code || "").toUpperCase();
if (!code || shown[code]) return;
shown[code] = 1;
const us = LEAD.market === "us";
items.push({
key: "l:" + LEAD.market + ":" + code, kind: "lead", code: code, market: LEAD.market, name: r.name || code,
label: us ? (r.name_kr || shortUsName(r.name || code)) : (r.name || code),
pct: Number(r.pct), d: tkPctTxt(Number(r.pct)),
px: us ? "$" + Number(r.price || 0).toFixed(2) : Math.round(Number(r.price) || 0).toLocaleString("ko-KR"),
});
});
return items;
}
function tkItemHtml(it) {
const cls = !Number.isFinite(it.pct) ? "flat" : it.pct > 0 ? "up" : it.pct < 0 ? "down" : "flat";
const body = `<span class="k">${escHtml(it.label)}</span><span class="p">${escHtml(it.px)}</span>` +
(it.d ? `<span class="d ${cls}">${escHtml(it.d)}</span>` : "");
return it.kind === "idx"
? `<span class="tk-i is-idx" data-tk="${escHtml(it.key)}">${body}</span>`
: `<button class="tk-i" type="button" data-tk="${escHtml(it.key)}" onclick="tkOpenTape(this)" title="상세 보기">${body}</button>`;
}
function tkPaint() {
const track = document.getElementById("tkTrack");
if (!track || TKT.off) return;
const items = tkItems();
if (!items.length) {
if (TKT.sig !== "empty") { track.innerHTML = `<span class="tk-empty">시세를 기다리는 중…</span>`; TKT.sig = "empty"; }
return;
}
const sig = items.map((i) => i.key).join("|");
if (sig !== TKT.sig) {
        // 두 벌을 붙여 놓고 -50%만큼 흘린다 — 이음매가 보이지 않는 무한 루프.
track.innerHTML = items.map(tkItemHtml).join("") + items.map(tkItemHtml).join("");
TKT.sig = sig;
const half = track.scrollWidth / 2;
track.style.setProperty("--tk-dur", Math.max(26, Math.min(110, Math.round(half / 54))) + "s");
}
      // 값은 제자리 갱신 — 5초마다 DOM을 다시 만들면 흐름이 끊긴다.
const byKey = {};
items.forEach((i) => { byKey[i.key] = i; });
track.querySelectorAll("[data-tk]").forEach((el) => {
const it = byKey[el.dataset.tk];
if (!it) return;
const p = el.querySelector(".p"), d = el.querySelector(".d");
if (p && p.textContent !== it.px) p.textContent = it.px;
if (d && d.textContent !== it.d) {
d.textContent = it.d;
d.className = "d " + (!Number.isFinite(it.pct) ? "flat" : it.pct > 0 ? "up" : it.pct < 0 ? "down" : "flat");
}
});
TKT.at = Date.now();
}
function tkOpenTape(el) {
const key = el && el.dataset ? el.dataset.tk : "";
let m = String(key).match(/^s:([^:]+):(.+)$/);
if (m) {
const held = tkHeldList().filter((h) => h.acct === m[1] && h.code === m[2])[0];
if (held) openStockSheet(held.acct, held.name);
return;
}
m = String(key).match(/^l:([^:]+):(.+)$/);
if (m) openLeadSheet(m[2], "", m[1], "lead");
}
function tkApply() {
const view = document.getElementById("tkView");
const btn = document.getElementById("tkToggle");
const lab = document.getElementById("tkToggleLabel");
if (view) view.style.display = TKT.off ? "none" : "";
if (btn) {
btn.classList.toggle("is-off", TKT.off);
btn.setAttribute("aria-pressed", TKT.off ? "false" : "true");
btn.title = TKT.off ? "전광판 켜기" : "전광판 끄기";
}
if (lab) lab.textContent = TKT.off ? "전광판 꺼짐" : "전광판";
}
function tkToggleTape() {
TKT.off = !TKT.off;
try { MC.store.set("money.ticker", TKT.off ? "off" : "on"); } catch (e) { MC.warn("tab-portfolio.js:5307 tkToggleTape", e); }
tkApply();
if (!TKT.off) { TKT.sig = ""; tkPaint(); }
toast(TKT.off ? "전광판을 껐습니다" : "전광판을 켰습니다", TKT.off ? "오른쪽 위 버튼을 누르면 다시 흐릅니다." : "지수·환율·내 보유·주도주가 다시 흐릅니다.", "info", 2600);
}
function tkStart() {
try { TKT.off = MC.store.get("money.ticker") === "off"; } catch (e) { TKT.off = false; }
tkApply();
const view = document.getElementById("tkView");
if (view) {
        // 터치에서는 손을 올린 동안 멈춘다(마우스는 CSS :hover).
view.addEventListener("pointerdown", () => view.classList.add("is-hold"));
["pointerup", "pointercancel", "pointerleave"].forEach((ev) =>
view.addEventListener(ev, () => view.classList.remove("is-hold")));
}
tkPaint();
}

function hpSeries() {
if (!payload || !Array.isArray(payload.history)) return [];
const rows = payload.history
.filter(h => h && Number(h.total_krw) > 0)
.slice(-7)
.map(h => ({ date: String(h.date || ""), v: Number(h.total_krw) }));
if (!rows.length) return rows;
      // 마지막 점은 화면에 보이는 지금 총자산 — 오늘 스냅샷이 있으면 그 값을 갈아 끼운다.
const live = Number(HP.total);
if (Number.isFinite(live) && live > 0) {
const today = ymd(kstNow());
const last = rows[rows.length - 1];
if (last.date === today || rows.length < 2) last.v = live;
else rows.push({ date: today, v: live });
}
return rows.slice(-7);
}
    // 다른 계좌 탭(키움·OKX 등)에서는 전체 자산 곡선이 그 계좌의 흐름으로 오해되므로 숨긴다.
function hpSparkUpdate(total, visible) {
const box = document.getElementById("heroSparkBox");
if (!box) return;
if (Number.isFinite(Number(total)) && Number(total) > 0) HP.total = Number(total);
if (visible === false) { box.hidden = true; return; }
box.hidden = false;
hpSparkDraw();
}
function hpSparkDraw() {
const box = document.getElementById("heroSparkBox");
const svg = document.getElementById("heroSparkSvg");
const ping = document.getElementById("heroSparkPing");
const lab = document.getElementById("heroSparkLab");
if (!box || !svg || box.hidden) return;
const pts = hpSeries();
const W = 240, H = 44, pad = 7;
      // 장중 LIVE일 때만 끝점이 울린다 — 휴장에는 고정 점.
const open = Object.keys(QT.quotes || {}).some(c => String((QT.quotes[c] || {}).marketStatus || "").toUpperCase() === "OPEN");
const live = !!open && !!QT.lastOk && Date.now() - QT.lastOk < 20000;
if (pts.length < 2) {
box.className = "hero-spark is-flat";
svg.innerHTML = `<line x1="0" y1="${H / 2}" x2="${W}" y2="${H / 2}" stroke="var(--line-2)" stroke-width="1" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/>`;
if (lab) lab.textContent = "자산 추이 준비 중";
if (ping) ping.hidden = true;
HP.sig = "empty";
return;
}
const vals = pts.map(p => p.v);
const base = vals[0], last = vals[vals.length - 1];
const cls = last > base ? "is-up" : last < base ? "is-down" : "is-flat";
const theme = document.documentElement.getAttribute("data-theme") || "";
const sig = vals.join(",") + "|" + cls + "|" + theme + "|" + (live ? 1 : 0);
box.className = "hero-spark " + cls;
if (lab) lab.textContent = "최근 7일 흐름";
if (ping) ping.hidden = !live;
if (HP.sig === sig) return;   // 값이 그대로면 다시 그리지 않는다
HP.sig = sig;
const lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
const span = (hi - lo) || Math.max(1, Math.abs(hi) * 0.0005);
const X = i => (i / (vals.length - 1)) * W;
const Y = v => pad + (1 - (v - lo) / span) * (H - pad * 2);
const line = vals.map((v, i) => X(i).toFixed(1) + "," + Y(v).toFixed(1)).join(" ");
const area = `0,${H} ` + line + ` ${W},${H}`;
const baseY = Y(base).toFixed(1);
svg.innerHTML =
        `<defs><linearGradient id="hsFill" x1="0" y1="0" x2="0" y2="1">` +
          `<stop offset="0" style="stop-color:var(--spark);stop-opacity:0.24"/>` +
          `<stop offset="1" style="stop-color:var(--spark);stop-opacity:0"/>` +
        `</linearGradient></defs>` +
        `<line x1="0" y1="${baseY}" x2="${W}" y2="${baseY}" stroke="var(--line-2)" stroke-width="1" stroke-dasharray="2 3" vector-effect="non-scaling-stroke"/>` +
        `<polygon points="${area}" fill="url(#hsFill)"/>` +
        `<polyline points="${line}" fill="none" stroke="var(--spark)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>` +
        `<circle cx="${X(vals.length - 1).toFixed(1)}" cy="${Y(last).toFixed(1)}" r="2.4" fill="var(--spark)"/>`;
if (ping) ping.style.top = ((Y(last) / H) * 100).toFixed(1) + "%";
}

    // ── ③ 타임랩스 재생 — renderAssetChart 가 남긴 러너를 부른다 ─────────
function chartReplay() {
const run = window.__chartReplay;
if (typeof run !== "function") return;
const btn = document.getElementById("rpBtn");
if (btn) { btn.classList.add("is-on"); setTimeout(() => btn.classList.remove("is-on"), 1500); }
run(1400);
}

    // ── ⑤ 목표가 브라우저 알림 (Notification API) ─────────────────────
function uaNotifState() {
return typeof Notification === "undefined" ? "unsupported" : Notification.permission;
}
function uaNotifLabel() {
const s = uaNotifState();
return s === "granted" ? "알림 켜짐" : s === "denied" ? "알림 차단됨" : s === "unsupported" ? "알림 미지원" : "알림 권한";
}
function uaNotify(title, body, tag) {
try {
if (uaNotifState() !== "granted") return;
new Notification(title, { body: body, icon: "icon-192.png", tag: tag || "money-alert" });
} catch (e) { MC.warn("tab-portfolio.js:5420 uaNotify", e); }
}
async function uaNotifAsk() {
let s = uaNotifState();
if (s === "unsupported") {
toast("이 브라우저는 알림을 지원하지 않습니다", "휴대폰에서 이 사이트를 홈 화면에 설치(PWA)하면 브라우저 알림을 쓸 수 있습니다.", "info", 5200);
return;
}
if (s === "default") { try { s = await Notification.requestPermission(); } catch (e) { s = "denied"; } }
const b = document.getElementById("uaNotifBtn");
if (b) { b.textContent = uaNotifLabel(); b.classList.toggle("is-on", s === "granted"); }
if (s === "granted") {
toast("목표가 브라우저 알림을 켰습니다", "5초 시세가 목표·손절 가격에 닿으면 이 브라우저에도 알림이 뜹니다.", "hit", 5000);
uaNotify("Money · 알림 준비 완료", "목표가·손절가에 닿으면 이 창에서 알려드립니다.", "money-perm");
} else if (s === "denied") {
toast("알림이 차단되어 있습니다", "주소창의 자물쇠(사이트 설정) → 알림 허용으로 바꾸면 켜집니다.", "near", 6000);
}
}

    // ── ⑥ X-Ray 워터폴 [전체 | 계좌별] ────────────────────────────────
function xrSetWf(m) {
XR.wfMode = m === "acct" ? "acct" : "all";
document.querySelectorAll("#xrWfSeg .xr-sb").forEach((b) => {
const on = b.dataset.wf === XR.wfMode;
b.classList.toggle("is-on", on);
b.setAttribute("aria-selected", on ? "true" : "false");
});
if (!payload) return;
XR.sig = "";          // 같은 시그니처라도 다시 세운다
xrRender();
}

    // ── ⑦ 커서 스포트라이트 · 스크롤 인섹션 리빌 ──────────────────────
function spotlightStart() {
if (!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches)) return;
let raf = 0, last = null;
document.addEventListener("pointermove", (e) => {
if (e.pointerType !== "mouse") return;
last = e;
if (raf) return;
raf = requestAnimationFrame(() => {
raf = 0;
const ev = last;
if (!ev || !ev.target || !ev.target.closest) return;
const p = ev.target.closest(".panel");
if (!p) return;
const r = p.getBoundingClientRect();
p.style.setProperty("--mx", Math.round(ev.clientX - r.left) + "px");
p.style.setProperty("--my", Math.round(ev.clientY - r.top) + "px");
});
}, { passive: true });
}
function revealStart() {
const panels = Array.prototype.slice.call(document.querySelectorAll(".panel"));
if (!panels.length || !("IntersectionObserver" in window)) return;
document.documentElement.classList.add("js-reveal");
const io = new IntersectionObserver((entries) => {
entries.forEach((en) => {
if (!en.isIntersecting) return;
en.target.classList.add("is-in");
io.unobserve(en.target);
});
}, { rootMargin: "0px 0px -6% 0px", threshold: 0.01 });
const vh = window.innerHeight || 800;
panels.forEach((p) => {
        // 첫 화면에 걸친 카드는 기다리지 않고 바로 보인다(깜빡임 없음).
if (p.getBoundingClientRect().top < vh * 0.94) p.classList.add("is-in");
else io.observe(p);
});
      // 탭을 바꾸면 숨어 있던 카드가 나타난다 — 보이는 카드만 즉시 깨우는 안전망.
window.revealSweep = () => {
const h = window.innerHeight || 800;
panels.forEach((p) => {
if (p.classList.contains("is-in") || !p.getClientRects().length) return;
if (p.getBoundingClientRect().top < h * 0.98) { p.classList.add("is-in"); io.unobserve(p); }
});
};
document.addEventListener("click", (e) => {
if (e.target && e.target.closest && e.target.closest(".seg-btn, .pill-btn, .lead-btn, .hv-btn, .dv-seg-btn")) {
setTimeout(window.revealSweep, 90);
}
}, true);
}

    /* ── 공용 플로팅 툴팁 ─────────────────────────────────────── */
function v14TipShow(html, x, y) {
if (!V14.tip) {
const d = document.createElement("div");
d.className = "v14-tip";
d.setAttribute("role", "tooltip");
document.body.appendChild(d);
V14.tip = d;
}
const t = V14.tip;
t.innerHTML = html;
t.classList.add("on");
const w = t.offsetWidth, h = t.offsetHeight;
let left = Math.min(Math.max(8, x - w / 2), window.innerWidth - w - 8);
let top = y - h - 10;
if (top < 8) top = y + 18;
t.style.left = Math.round(left) + "px";
t.style.top = Math.round(top) + "px";
}
function v14TipHide() {
if (V14.tip) V14.tip.classList.remove("on");
}

})(window.MoneyCore);

/* ═══ v61 extras · 첫 화면(portfolio) — 46·47·48·51·55·64(관찰) ═══ */
(function () {
  var MC = window.MoneyCore;
  if (!MC || window.__v61Core) return; window.__v61Core = true;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return MC.esc(s); };

  /* #55 원화 ↔ 달러 전환 토글 */
  var CUR_KEY = "money.cur.v1";
  var cur = MC.store.get(CUR_KEY, "KRW") === "USD" ? "USD" : "KRW";
  function fxRate() {
    try {
      if ((typeof payload!=="undefined"?payload:null) && payload.latest && payload.latest.mirae && Number(payload.latest.mirae.fx_rate) > 0) return Number(payload.latest.mirae.fx_rate);
      if ((typeof QT!=="undefined"?QT:null) && QT.fx && Number(QT.fx.usdkrw) > 0) return Number(QT.fx.usdkrw);
    } catch (e) { MC.warn("fxRate", e); }
    return 1380;
  }
  function applyCur() {
    var btn = $("v61CurBtn"); if (btn) { btn.textContent = cur === "USD" ? "$ USD" : "₩ KRW"; btn.setAttribute("aria-pressed", cur === "USD" ? "true" : "false"); btn.title = cur === "USD" ? "지금은 달러 보기 — 눌러 원화로" : "지금은 원화 보기 — 눌러 달러로"; }
    var tv = $("totalVal"); if (!tv) return;
    var krw = Number(tv.getAttribute("data-v") || 0);
    if (cur === "USD") {
      if (krw > 0) { if (!tv.__v61orig) tv.__v61orig = tv.textContent; tv.textContent = "$" + (krw / fxRate()).toLocaleString("en-US", { maximumFractionDigits: 2 }); tv.title = "원화 " + Math.round(krw).toLocaleString("ko-KR") + "원 · 환율 " + fxRate().toFixed(2) + "원"; }
    } else if (tv.__v61orig && krw > 0) { tv.textContent = tv.__v61orig; tv.removeAttribute("title"); }
    // 해외주식·미국 ETF·OKX 보유 행의 통화 병기
    if (cur === "USD") {
      document.querySelectorAll(".holding-row .h-val, .holding-row .h-pnl").forEach(function (el) {
        if (el.__v61k) return;
        var t = (el.textContent || "").trim(); var m = t.match(/^(-?[\d,]+)원$/);
        if (!m) return;
        var krw2 = Number(m[1].replace(/,/g, "")); if (!isFinite(krw2) || !krw2) return;
        el.__v61k = t; el.textContent = "$" + (krw2 / fxRate()).toLocaleString("en-US", { maximumFractionDigits: 2 });
      });
    } else {
      document.querySelectorAll(".holding-row .h-val, .holding-row .h-pnl").forEach(function (el) { if (el.__v61k) { el.textContent = el.__v61k; el.removeAttribute("data-v61k"); el.__v61k = null; } });
    }
  }
  function curToggle() { cur = cur === "USD" ? "KRW" : "USD"; MC.store.set(CUR_KEY, cur); applyCur(); try { if (typeof toast === "function") toast("통화 보기", cur === "USD" ? "달러(USD)로 환산해 봅니다 · 환율 " + fxRate().toFixed(2) + "원" : "원화(KRW)로 돌아왔습니다", "info", 1800); } catch (e) { MC.warn("cur toast", e); } }
  function ensureCurBtn() {
    if ($("v61CurBtn")) return;
    var host = document.querySelector(".topbar-right") || document.querySelector("header.topbar");
    if (!host) return;
    var b = document.createElement("button");
    b.type = "button"; b.id = "v61CurBtn"; b.className = "icon-btn"; b.style.cssText = "width:auto;padding:0 8px;font-size:11px;font-weight:800;letter-spacing:.02em";
    b.onclick = curToggle; b.setAttribute("aria-label", "원화·달러 보기 전환");
    host.insertBefore(b, host.firstChild);
    applyCur();
  }
  window.v61CurToggle = curToggle;

  /* #47 보유종목 테이블 정렬 상태 영구 저장 + 원클릭 초기화 */
  (function () {
    var KEY = "money.hold.sort.v61";
    var saved = MC.store.json(KEY, null);
    if (saved && (typeof HOLD!=="undefined"?HOLD:null)) { try { HOLD.sort = saved; } catch (e) { MC.warn("hold sort restore", e); } }
    var origSort = window.holdSort;
    if (typeof origSort === "function" && !origSort.__v61) {
      var wrapped = function (k) { var r = origSort.apply(this, arguments); try { MC.store.set(KEY, JSON.stringify(HOLD.sort || "value")); v61HoldSortLabel(); } catch (e) { MC.warn("hold sort save", e); } return r; };
      wrapped.__v61 = true; window.holdSort = wrapped;
    }
    function label() { var s = (typeof HOLD!=="undefined"?HOLD:null) ? HOLD.sort : "value"; var names = { value: "평가금액순", pnl: "손익순", rt: "수익률순", name: "이름순", day: "오늘순" }; var b = $("v61HoldReset"); if (b) b.title = "현재 정렬: " + (names[s] || s) + " — 눌러 기본(평가금액순)으로 초기화"; }
    window.v61HoldSortLabel = label;
    function ensureReset() {
      if ($("v61HoldReset")) return;
      var host = $("holdviewSeg") && $("holdviewSeg").parentElement ? $("holdviewSeg").parentElement : ($("kiwoomCard") || document.getElementById("portfolioView"));
      if (!host) return;
      var b = document.createElement("button"); b.type = "button"; b.id = "v61HoldReset"; b.className = "hv-btn"; b.textContent = "정렬 초기화";
      b.style.cssText = "margin-left:6px";
      b.onclick = function () { try { if ((typeof HOLD!=="undefined"?HOLD:null)) HOLD.sort = "value"; MC.store.set(KEY, JSON.stringify("value")); if (typeof holdArrange === "function") holdArrange(); if (typeof renderAll === "function") renderAll(); label(); } catch (e) { MC.warn("hold reset", e); } };
      host.appendChild(b); label();
    }

    /* #51 빈 상태 통일 — 보유 0종목·검색 0건·당첨 0건에 같은 안내 모양 */
    var origEmptyRows = window.emptyRows;
    if (typeof origEmptyRows === "function" && !origEmptyRows.__v61) {
      var we = function (msg) { return '<div class="v61-empty"><b>' + esc(msg || "표시할 종목이 없습니다") + '</b><span>조건을 바꾸거나 계좌 탭을 눌러 보세요.</span></div>'; };
      we.__v61 = true; window.emptyRows = we;
    }
    window.v61Empty = function (title, hint) { return '<div class="v61-empty"><b>' + esc(title) + '</b><span>' + esc(hint || "") + '</span></div>'; };

    /* #46 휴장일 '5초 시세 반영분' 툴팁 — 국내장 종가는 고정, 해외·환율·코인은 실시간 */
    function holidayNote() {
      var el = document.querySelector('[title*="5초"], .ls-live, #liveStrip');
      var d = new Date(); var wd = d.getDay();
      var closed = (wd === 0 || wd === 6);
      var txt = closed
        ? "휴장일: 국내 주식은 마지막 종가로 고정됩니다 · 해외주식·환율·BTC 는 실시간(5초)으로 움직입니다."
        : "장중: 국내·해외·환율·BTC 모두 5초 시세로 반영됩니다.";
      var chips = document.querySelectorAll("#liveStrip .ls-chip, #liveStrip span");
      chips.forEach(function (c) { if (/5초|실시간/.test(c.textContent || "") && !c.__v61t) { c.__v61t = true; c.title = txt; } });
    }

    /* #48 상단 상태 바 통합 — 실시간·오프라인·PC·ISA 지연을 한 칸에 */
    function ensureStatus() {
      if ($("v61StatusBar")) return;
      var strip = $("liveStrip"); if (!strip) return;
      var bar = document.createElement("div"); bar.id = "v61StatusBar"; bar.setAttribute("role", "status"); bar.setAttribute("aria-live", "polite");
      bar.className = "v61-status";
      strip.parentNode.insertBefore(bar, strip);
      function paint() {
        var off = (typeof navigator !== "undefined" && navigator.onLine === false);
        var live = typeof QT !== "undefined" && QT.lastOk && (Date.now() - QT.lastOk < 120000);
        var kw = document.getElementById("kiwoomAgeChip");
        var isaEl = document.getElementById("isaStatus");
        var isaTxt = isaEl ? (isaEl.textContent || "").trim() : "";
        var parts = [];
        parts.push(off ? '<span class="v61-st bad">● 오프라인</span>' : (live ? '<span class="v61-st ok">● 실시간 5초</span>' : '<span class="v61-st warn">● 동기화 대기</span>'));
        if ((typeof payload!=="undefined"?payload:null) && payload.updated_at) parts.push('<span class="v61-st">기준 ' + esc(String(payload.updated_at).slice(5, 16)) + '</span>');
        parts.push('<span class="v61-st' + (isaTxt && /실패|지연|error/i.test(isaTxt) ? " warn" : "") + '">' + (isaTxt ? esc(isaTxt) : "ISA 정상") + '</span>');
        var kwTxt = "";
        try { if (typeof window.kiwoomAge === "function") kwTxt = window.kiwoomAge(); } catch (e) { MC.warn("status kw", e); }
        parts.push('<span class="v61-st">PC 동기화 ' + esc(kwTxt || "정상") + '</span>');
        bar.innerHTML = parts.join("");
      }
      MC.every("v61Status", 5000, paint);
      paint();
      MC.registerBoot("v61Status", paint, 1200);
    }

    function init() { ensureCurBtn(); ensureReset(); holidayNote(); ensureStatus(); label(); applyCur(); }
    MC.registerBoot("v61core", init, 900);
    MC.every("v61CurSync", 5000, function () { if (cur === "USD") applyCur(); });
  })();
})();

/* ═══ v61 extras · 커맨드 팔레트 고도화(#82) + 동기화 헬스 위젯(#83) ═══ */
(function () {
  var MC = window.MoneyCore; if (!MC) return;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return MC.esc(s); };
  var RK = "money.v61.palRecent";

  function recent() { return MC.store.json(RK, []) || []; }
  function pushRecent(q) { q = String(q || "").trim(); if (q.length < 1) return; var r = recent().filter(function (x) { return x !== q; }); r.unshift(q); MC.store.set(RK, JSON.stringify(r.slice(0, 6))); }

  var origRender = window.palRender;
  if (typeof origRender === "function" && !origRender.__v61) {
    var wrapped = function () {
      origRender.apply(this, arguments);
      try {
        var list = $("palList"); if (!list) return;
        var items = (window.PAL && PAL.items) || [];
        var cat = MC.store.get("money.v61.palCat", "전체") || "전체";
        // 카테고리 칩
        var foot = document.querySelector(".pal-foot");
        if (foot && !$("v61PalCats")) {
          var bar = document.createElement("span"); bar.id = "v61PalCats"; bar.style.cssText = "display:inline-flex;gap:4px;flex-wrap:wrap";
          ["전체", "이동", "동작", "종목", "글", "회차", "메모"].forEach(function (c) {
            var b = document.createElement("button"); b.type = "button"; b.textContent = c; b.className = "v61-pc"; b.setAttribute("data-cat", c);
            b.style.cssText = "font-size:11px;padding:2px 7px;border-radius:999px;border:1px solid var(--line-2);background:transparent;color:inherit;cursor:pointer";
            b.onclick = function (e) { e.stopPropagation(); MC.store.set("money.v61.palCat", c); wrapped(); };
            bar.appendChild(b);
          });
          foot.insertBefore(bar, foot.firstChild);
        }
        if ($("v61PalCats")) $("v61PalCats").querySelectorAll("button").forEach(function (b) { b.style.background = (b.getAttribute("data-cat") === cat) ? "var(--accent,#232B4A)" : "transparent"; b.style.color = (b.getAttribute("data-cat") === cat) ? "#fff" : "inherit"; });
        // 필터 적용
        if (cat !== "전체") {
          var rows = list.querySelectorAll(".pal-row");
          Array.prototype.forEach.call(rows, function (row) {
            var it = items[+row.getAttribute("data-i")] || {};
            var g = it.grp || it.kind || it.type || "";
            var ok = String(g).indexOf(cat) >= 0 || (cat === "종목" && it.stock) || (cat === "글" && /seo|글/i.test(String(g) + String(it.nm || "")));
            row.style.display = ok ? "" : "none";
          });
        }
        // 최근 검색어
        if ((!window.PAL || !PAL.q) && !$("v61PalRecent")) {
          var r = recent(); if (!r.length) return;
          var box = document.createElement("div"); box.id = "v61PalRecent"; box.className = "pal-empty"; box.style.cssText = "text-align:left;padding:6px 12px";
          box.innerHTML = '<b class="u-font-size-11px">최근 검색</b> ' + r.map(function (x) { return '<button type="button" class="v61-pc" data-q="' + esc(x) + '" style="font-size:11px;margin:2px;padding:2px 7px;border-radius:999px;border:1px solid var(--line-2);background:transparent;cursor:pointer">' + esc(x) + '</button>'; }).join("");
          box.querySelectorAll("button").forEach(function (b) { b.onclick = function () { var inp = $("palInput"); if (inp) { inp.value = b.getAttribute("data-q"); if (typeof palInputChange === "function") palInputChange(inp.value); } }; });
          list.insertBefore(box, list.firstChild);
        }
      } catch (e) { MC.warn("v61 palette", e); }
    };
    wrapped.__v61 = true; window.palRender = wrapped;
  }
  var origPick = window.palPick;
  if (typeof origPick === "function" && !origPick.__v61) {
    var wp = function (i) { try { if (window.PAL && PAL.q) pushRecent(PAL.q); } catch (e) { MC.warn("pal recent", e); } return origPick.apply(this, arguments); };
    wp.__v61 = true; window.palPick = wp;
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && document.activeElement && document.activeElement.id === "palInput") { var v = document.activeElement.value; if (v) pushRecent(v); }
  });

  /* #83 GitHub 토큰(pikkle) · PC 동기화 헬스 위젯 */
  var lastSum = null;
  function fetchSummary() {
    fetch("./kiwoom_live_summary.json?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { lastSum = j; paintHealth(); }).catch(function (e) { MC.warn("health fetch", e); });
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

