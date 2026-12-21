const MC = window.MoneyCore;

    /* ══ v61 코드 스플리팅 런타임 — 탭·딥 청크를 필요할 때만 받는다 ══════════ */
MC.__VER = "69";
MC.CHUNK_FILE = { portfolio: "tab-portfolio", deep: "portfolio-deep", lottery: "tab-lottery", journal: "tab-journal", seo: "tab-seo", worklog: "tab-worklog", ext: "ext-seo-lottery" };
MC.__impl = MC.__impl || {};
MC.__chunkP = MC.__chunkP || {};
MC.CHUNK_CSS = { deep: "chunks/deep.css", lottery: "chunks/tab-lottery.css", journal: "chunks/tab-journal.css", seo: "chunks/tab-seo.css", worklog: "chunks/tab-worklog.css" };
MC._cssP = {};
MC.loadCss = function (href) {
if (!href) return Promise.resolve(true);
if (MC._cssP[href]) return MC._cssP[href];
var p = new Promise(function (resolve) {
var l = document.createElement("link");
l.rel = "stylesheet"; l.href = href + "?v=" + MC.__VER;
l.onload = function () { resolve(true); };
l.onerror = function () { resolve(false); };
document.head.appendChild(l);
});
MC._cssP[href] = p;
return p;
};
MC._viewP = {};
MC.loadView = function (name) {
if (!name || name === "portfolio") return Promise.resolve(true);
if (MC._viewP[name]) return MC._viewP[name];
var host = document.getElementById(name + "View");
if (!host) return Promise.resolve(false);
var p = fetch("chunks/view-" + name + ".html?t=" + Date.now(), { cache: "no-store" })
.then(function (r) { return r.ok ? r.text() : ""; })
.then(function (html) { if (html) host.innerHTML = html; return true; })
.catch(function (e) { MC.warn("view load " + name, e); return false; });
MC._viewP[name] = p;
return p;
};
MC.loadChunk = function (name) {
if (MC.__impl[name]) return Promise.resolve(true);
if (MC.__chunkP[name]) return MC.__chunkP[name];
var p = (MC.CHUNK_CSS[name] ? MC.loadCss(MC.CHUNK_CSS[name]) : Promise.resolve(true)).then(function () {
return new Promise(function (resolve) {
var s = document.createElement("script");
s.src = "chunks/" + (MC.CHUNK_FILE[name] || name) + ".js?v=" + MC.__VER;
s.async = true;
s.onload = function () { resolve(!!MC.__impl[name]); };
s.onerror = function () { MC.warn("chunk load fail " + name); delete MC.__chunkP[name]; resolve(false); };
document.head.appendChild(s);
});
});
MC.__chunkP[name] = p;
return p;
};
MC.__register = function (name, map) { MC.__impl[name] = map; };
MC.__lazy = function (chunk, fn, ctx, args) {
var tbl = MC.__impl[chunk];
if (tbl && tbl[fn]) return tbl[fn].apply(ctx, args);
if (window.__lazyLog) window.__lazyLog.push(chunk + ":" + fn);
return MC.loadChunk(chunk).then(function () {
var t = MC.__impl[chunk];
if (t && t[fn]) return t[fn].apply(ctx, args);
});
};
    /* 화면 밖 카드는 보일 때 그린다 — 아래쪽 청크(portfolio-deep)를 첫 화면에서 받지 않는다. */
MC._visMap = {}; MC._visObs = null;
MC.whenVisible = function (id, fn) {
var el = typeof id === "string" ? document.getElementById(id) : id;
MC._visMap[id] = fn;
if (!el) { try { fn(); } catch (e) { MC.warn("vis " + id, e); } return; }
if (!("IntersectionObserver" in window)) { try { fn(); } catch (e) { MC.warn("money-app.js:68 global", e); } return; }
if (!MC._visObs) {
MC._visObs = new IntersectionObserver(function (ents) {
ents.forEach(function (en) {
en.target.__visIn = !!en.isIntersecting;
if (en.isIntersecting && en.target.__visId && MC._visMap[en.target.__visId]) {
try { MC._visMap[en.target.__visId](); } catch (e) { MC.warn("vis " + en.target.__visId, e); }
}
});
}, { rootMargin: "0px", threshold: 0.01 });
}
if (!el.__visSeen) { el.__visSeen = true; el.__visId = id; MC._visObs.observe(el); }
if (el.__visIn) { try { fn(); } catch (e) { MC.warn("vis " + id, e); } }
};
MC.revealVisible = function (id) {
var fn = MC._visMap[id];
if (fn) { try { fn(); } catch (e) { MC.warn("vis " + id, e); } }
};

    /* ── v61 지연 청크 stub — 실제 구현은 chunks/*.js 가 레지스트리에 등록한다 ── */
(function () {
var G = [["portfolio", "wlHydrate setChartMode fmtKrw fmtQty fmtUsd fmtPct fmtAsOf fmtPx assetVal getVal invOf invOfAcct acctKeyOf periodStat periodBasis acctNameOf basisLineHtml setDeltaPill setBasisLine basisSuffix avgAssetOf avgAssetOfRows pctOf avgAssetLabel usdKrwRate buildRealizedSeries kwDailyRows periodRows metricSeries qtMinuteCurve todayIntradayPoints computeMetrics avgHoldDays curAssetOf winRateOf scCell renderScoreboard renderRiskCard setGroup setMode wlPickDate noteWhen nfInline nfIsNumCell nfTable formatNoteFull bootLastOk bootSkeletonShow bootSkeletonHide bootLastOkSave netNoticeShow netNoticeHide loadData dataArchiveMerge loadDataArchive stampMs syncPeriodSummaryNow liveStocksOf applyLiveAccount applyKiwoomLive gpNum gpWhenLabel gpRows gpSumHtml gpGroupHtml gpStateHtml gpBarHtml gpRowHtml prettyPortName gpSetHtml gpPanel renderGenportPanels renderCoinGenport gpCoinPaint tickFlash lsSetState lsUsd lsApplyTicker loadOkxMa lsRestOnce lsStartRest lsStopRest lsScheduleConnect lsConnect lsNoteSync lsTickSync lsTickQuote usSessionNow qtPaintUsMkt lsClock startMarketStrip lsFlashAfterRender lsResetFlashBaseline qtNorm qtNum qtClock qtStatusTxt qtCodeClean qtBuildMap qtSyncCodes qtCodeOf qtIsUS qtUsOf qtFxRate qtPxOf qtQuoteOf qtPctOf qtPxCodeOf feeRateOf qtCaptureBase qtGet qtApply qtInterval qtPaintStrip qtRepaint qtCodesForCharts qtPollQuotes qtPollCharts qtCycle qtStart qtSparkSvg qtRangeHtml qtFootHtml qtUsDayHtml qtDayHtml shortUsName fdGet fdShortQty fdCls fdSupOf fdDayLabel hSupHtml tradeHM mergedTradeList startLiveRefresh okxJson okxContractSize okxPosDir okxPosLabel okxOpenPositions okxClockLabel okxMarkPrice refreshOkxLive startOkxRefresh renderOkxLiveNote renderOkxPositions padStatGrids setHeroVal neVal nwJoin feeLine acctRowHtml isaStatus isaErrLine isaBadgePaint setHeroAcct dividendItems dividendOf dvPayKey todayKey dvDateLabel moHoldList moVol moPace moWorstRatio moTreemap moSetHoldView moRenderHeat moRankPairs moRankRows moRenderRanking moUpdateHoldBar holdSellMap holdDayPct holdArrange holdSort assetSplitNow holdingsCashNow renderAssetSplit newsBadgeHtml setRowsHtml renderAll spotClamp idxEntryQuery dashHref syncDashLink applyEntryState setAcct setPeriod renderPeriodComparison localYmdStr shortTsLabel rebasePoints mdLabel setText applyPeriod pickSingleDate pickRange setAxisLabels kstNow ymd themeNow themePaint themeToggle themeStart pwaPaint pwaInstall pwaStart swBannerShow toast toastClose alPaintBtn alStart alToggle alOnce alScan alBtc odoStr odoMarkup insStampOf insDayOf insPlain insLatestNote insMorningNote insGenportNote insGpPorts insPxOf insNoteCard insGapInfo insPaintGaps insGpList insGpAmt insGpCard insRender insLoadNotes insStart insPlace insGpBlockHtml insOpen insClose odoDigitsOf odoLoop shDragStart ptrStart toTopGo mkTzParts mkClockTxt mkNextOpen mkKr mkUs mkBtc mkTick holdGaugeMove stgWant stgRun leadMvInfo privIsOn privPaintBtn privStart privToggle privApply privRestore privWatch palActions palScrollTo scrollTop0 palOpen palClose palInputChange palSearch palRowHtml palRender palHover palPick palKey palHeldOf palOpenStock uaStart uaOf uaAlertRefs uaSave uaBoxHtml uaScan uaPaintBadges fxPopHide fxPopToggle fxPopPaint tkHeldList tkQuoteOf tkPctTxt tkItems tkItemHtml tkPaint tkOpenTape tkApply tkToggleTape tkStart hpSeries hpSparkUpdate hpSparkDraw chartReplay uaNotifState uaNotifLabel uaNotify uaNotifAsk xrSetWf spotlightStart revealStart v14TipShow v14TipHide"], ["deep", "gpfKstNow gpfIsTd gpfNextTd gpfTdGap gpfMonthEnd gpfSmaLast gpfHistStore gpfHistKeep gpfBars gpfJudge gpfLoad gpfStampText gpfChip gpfVerdict gpfWhy gpfPaint gpfTick wlLoad wlSave wlHas wlItemOf wlMarketArg wlAdd wlRemove wlPriceHtml wlPctInfo wlRender wlLabelName wlQuickAdd wlOpen wlRowKey wlOnInput wlSearch wlRenderSug wlPick wlFocus wlCloseSug wlClearInput wlKey wlPoll wlStart sheetStarTarget wlPaintStar wlToggleFromSheet krSessionNow leadAutoMarket leadFocusInfo paintSessionFocus lsToggleRows skeletonRows fdMarketOpen fdPollSupply fdPollLeaders fdLoadSupply fdLoadNews fdStart leadRowsHtml renderLeaders setLead leadRowOf sheetCodeOf leadQuoteFetch openLeadFromRow leadRowKey openLeadSheet shFlowCell shSupHtml shPosHtml shNewsHtml usSheetHtml shInfoOf shInfoLoad shInfoHtml renderLeadSheet shSetBody renderSheet openStockSheet closeStockSheet dvShortName dvBasisShort renderDividends divMoneyShort divDaysUntil divDDay divGrowthModel renderDivHero renderDivNext renderDivComp setDivTab selectDivMonth renderDivMonthDetail renderDivYoc divMilestoneModel renderDivMile divSimProject divMonthsTo divSimActiveChip setDivSim onDivSimInput refreshDivHero renderDivSim divGoalModel divMonthsLabel divGoalActiveChip setDivGoal onDivGoalInput renderDivGoal loadDivPlan saveDivPlan setDivPlan onDivPlanInput divPlanDeposits renderDivPlan renderAcctDivFeet divColorFor wonText divMonthKeys divItemMonthPerShare divStackModel renderDivMonth renderDivGrowth divYearRows renderDivYoY renderDivTax rbModel rbPlan rbDpsOf rbDivModel rbWonDelta rbPctpDelta rbPctText rbYieldOf rbPxText rbPxYieldHtml rb2 rbPct1 rbChgRow rbPctSigned rbPosModel rbPosHtml rbDivHtml rbSyncChips setRbDeposit onRbInput renderRebalance spotBoot spotSave spotNum spotWon spotMoney spotPct1 spotWD spotRender spotGpTargets spotKwStats spotNextTrade spotKw spotIsaMaturity spotIsa spotToss spotMirae spotSim spotOkx spotOkxFeedPaint spotOiRemember spotLoadOkxFeed spotBtcTick spotSetStop spotSetIsa spotSetIsaDate spotSetRate spotSetLev spotSetSeed spotSetCur spotSetSide chartDrawIn smoothPath paintIntraSummary paintPeriodSummary renderAssetChart csGet csLoad csSeries csMa csLabel csLabelLong csVolume csNum csWinOf csClamp csBBands csEma csMacd csRsiSeries csTradesFor csBarIndex csMarkGroups csMarkTip csHtml csOhlcHtml csSetTf csToggleInd csSetWin csZoomAt csBind csRefresh mktCapTxt mktPollHeat setMktHeat mktRows mktRender mktOpen mktKey xrClassOf xrNow xrRender xrWaterfall xrWhatIf obNum obGaugeOf obRowsHtml obMidHtml obGaugeHtml obHeadHtml obBoxHtml obPatch obRender obLoad"], ["lottery", "getTickets setTickets ballColor renderLottoBalls renderPensionBalls lotMergeArchive loadLottery seedRecommendedTickets setLotType gradeTicket renderLottery renderGeneratedPicks savePick saveManualTicket deleteTicket renderTickets nextDrawAt lotNextRound ddayStart ddayTick ddayMark lotPickFromDday lotHeatRender lotHeatPick lotHeatDetail lotAnaParsed lotAnaPicksRender lotAnaPick lotAnaClear lotAnaRun setLotScope renderLotFlow llRound llRandom6 llBallEl llPaint llMetaPaint llHeatPaint llSyncInput llSet llClear llRemove llToggle llPushBall llDrawOne llDrawFive llSave llRefresh llBindPickRows pyMt v15Lotto llV15Note llSetMode llV15Five lotInsDraws lotInsCurrent lotInsSet lotInsStep lotInsFromInput curRoundOf lotBallsHit lotPenBallsHit lotInsMine liCell lotInsRender lotTaxOf lotTaxRateLabel lotPenTax wonKr lotTaxPills lotTaxSetType lotTaxNetHtml lotTaxEdit lotTaxRender lfBind"], ["journal", "openJournalTransfers openJournalRanking setJTab setJSource setJOutcome jCalMonthInit jCalAmt jCalTrades jCalMap jCalMove jCalPick jFlowMonths jPlByDate jFlowPick jFlowRender jCalRender jCalOpenSymbol renderJournal exportCsv"], ["seo", "setNoteCat notesMergeArchive loadNotes noteToggleGroup noteSearchClear noteJump renderNoteTimeline renderNotes seoLoadReports loadSeo parseNaverLive naverDocTitle renderSeo renderInternalLinks renderSeoGauge renderSeoGa4 renderAdsenseGate renderCompAudit renderSeoGrowth initSeoReports renderSeoReport copyHermesPrompt renderSeoPosts nrdList nrdTitle v14HlKind v14HlNumbers v14HlQuery v14Odo nrdPaint noteReaderOpen noteReaderClose noteReaderStep noteReaderJump v14NotesAfter smxOk smxRows smxFilterSet smxMatch smxPaintFilter smxInsp smxRender smxBind seoGaugeAnim"], ["worklog", "wlClassify wlSections wlBuildBars wlToolsStart wlSetFilter wlApplyFilters wlOpsEntries wlJump wlHHMM wlTodayEntries wlRoutineItems wlOpsSync wlTlSync wlCatSync wlOpsStart"]];
G.forEach(function (g) { g[1].split(" ").forEach(function (n) {
window[n] = function () { return MC.__lazy(g[0], n, this, arguments); };
}); });
})();

MC.waitBoot(MC.loadChunk("portfolio"));

var WL_DATA = null;
var WL_ARCHIVE_DONE = false, worklogBusy = null;
    /* v61 #2·3 — 작업일지는 '작업일지' 탭을 열 때만 받는다.
       최근 2일(worklog-recent.json) 먼저, 과거 8일(worklog-archive.json)은 뒤에 합친다. */
function worklogHydrate(j) {
if (!j) return;
if (!WL_DATA) { WL_DATA = j; wlHydrate(j); return; }
var have = {};
(WL_DATA.days || []).forEach(function (d) { have[d.date] = true; });
(j.days || []).forEach(function (d) { if (!have[d.date]) WL_DATA.days.push(d); });
var gh = {};
(WL_DATA.growth || []).forEach(function (g) { gh[g.date || g.html] = true; });
(j.growth || []).forEach(function (g) { if (!gh[g.date || g.html]) WL_DATA.growth.push(g); });
wlHydrate(WL_DATA);
}
function mcWorklogMerge() {
if (WL_ARCHIVE_DONE || !WL_DATA || !WL_DATA.archive) return;
WL_ARCHIVE_DONE = true;
fetch("./worklog-archive.json?t=" + Date.now(), { cache: "no-store" })
.then(function (r) { return r.ok ? r.json() : null; })
.then(function (j) {
if (!j) return;
worklogHydrate(j);
document.dispatchEvent(new Event("worklog:full"));
if (window.V20 && typeof V20.refresh === "function") { try { V20.refresh(); } catch (e) { MC.warn("v20 refresh", e); } }
if (typeof wlCatSync === "function") { try { wlCatSync(wlOpsEntries()); } catch (e) { MC.warn("wlCatSync", e); } }
})
.catch(function (e) { MC.warn("worklog archive", e); });
}
function loadWorklog(force) {
if (WL_DATA && !force) { mcWorklogMerge(); return Promise.resolve(WL_DATA); }
if (worklogBusy) return worklogBusy;
worklogBusy = fetch("./worklog-recent.json?t=" + Date.now(), { cache: "no-store" })
.then(function (r) { return r.ok ? r.json() : null; })
.then(function (j) {
if (j) return j;
return fetch("./worklog.json?t=" + Date.now(), { cache: "no-store" })
.then(function (r) { return r.ok ? r.json() : null; });
})
.then(function (j) { worklogHydrate(j); mcWorklogMerge(); return WL_DATA; })
.catch(function (e) { MC.warn("worklog load", e); worklogBusy = null; });
return worklogBusy;
}
window.loadWorklog = loadWorklog;
let payload = null;
let currentAcct = "all";
let currentPeriod = "today";
let chartMode = "asset";
let jTab = "symbols";
let jSource = "all";
let jOutcome = "all";

    // 달러 금액을 소수 둘째 자리까지 (상세 시트·주도주 시트가 함께 쓴다)
const d2 = v => Number(v || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    // 계좌 통화에 맞춘 금액 표기 — OKX는 달러, 나머지는 원
const wonOf = v => currentAcct === "okx"
? "$" + d2(v)
: Math.round(v).toLocaleString() + "원";

    // 계좌 코드(kiwoom=일반 5280-4774, isa=ISA 6689-0572, okx=OKX) → data.json 필드 이름
const ACCT_TOTAL_KEY = { kiwoom: "kiwoom_krw", isa: "kiwoom_isa_krw", toss: "toss_krw", mirae: "mirae_krw", okx: "okx_krw" };
const ACCT_INV_KEY = { kiwoom: "kw_inv_krw", isa: "kw_isa_inv_krw", toss: "toss_inv_krw", mirae: "mirae_inv_krw", okx: "okx_inv_krw" };
const ACCT_FLOW_KEY = { kiwoom: "kw_net_flow_krw", isa: "kw_isa_net_flow_krw", toss: "toss_net_flow_krw", mirae: "mirae_net_flow_krw", okx: "okx_net_flow_krw" };
const ACCT_TWR_KEY = { kiwoom: "kw_twr", isa: "kw_isa_twr", toss: "toss_twr", mirae: "mirae_twr", okx: "okx_twr" };
const ACCT_PERIOD_KEY = { all: "all", kiwoom: "kiwoom", isa: "kiwoom_isa", toss: "toss", mirae: "mirae", okx: "okx" };
    // 거래 원장의 source 표기. 화면 탭 코드(isa)와 원장 코드(kiwoom_isa)가 달라 둘 다 둔다.
const ACCT_SOURCE = { kiwoom: "키움", isa: "키움ISA", kiwoom_isa: "키움ISA", toss: "토스연금", mirae: "미래에셋", okx: "OKX" };

    // v18 — 4대 펀더멘털 스코어보드. 값은 computeMetrics(전체 기간) 하나만 쓴다.
const SC_GRADE = {
cagr: v => v == null ? ["none", "기록 부족"] : v >= 15 ? ["good", "우수"] : v >= 5 ? ["ok", "보통"] : v >= 0 ? ["warn", "주의"] : ["bad", "손실"],
mdd: v => v == null ? ["none", "기록 부족"] : v >= -10 ? ["good", "안정"] : v >= -20 ? ["warn", "주의"] : ["bad", "위험"],
win: v => v == null ? ["none", "기록 없음"] : v >= 60 ? ["good", "우수"] : v >= 45 ? ["ok", "보통"] : ["warn", "주의"],
pf: v => v == null ? ["none", "기록 없음"] : v >= 1.5 ? ["good", "우수"] : v >= 1 ? ["ok", "보통"] : ["warn", "주의"],
};
    // 산식·기간을 그대로 적는다 — 숫자가 어디서 나왔는지 화면에서 확인할 수 있어야 한다.
const SC_WHY = {
cagr: ["CAGR · 연환산 수익률",
        "입출금을 뺀 순수 투자수익을 보유 일수로 연환산한 값입니다. 30일 미만 구간은 연환산이 커지므로 누적 수익률로 보여 줍니다.",
        "(1 + 누적수익률) ^ (365 ÷ 보유일수) − 1"],
mdd: ["MDD · 최대 낙폭",
        "순수 투자수익이 고점에서 가장 많이 빠진 폭을, 그 고점 시점의 자산으로 나눈 비율입니다. 작을수록 방어가 잘 된 것입니다.",
        "최대 하락액 ÷ 고점 시점 총자산"],
win: ["매도 승률",
        "매도가 있었고 실현손익이 0이 아닌 종목 중에서 이익으로 끝난 종목의 비율입니다. 매매일지 승률과 같은 산식입니다.",
        "이익 종목 수 ÷ (이익 + 손실 종목 수)"],
pf: ["손익비 · Profit Factor",
        "번 돈의 합을 잃은 돈의 합으로 나눈 값입니다. 1.0이면 본전, 1.5면 1원 잃을 때 1.5원을 번 셈입니다.",
        "이익 합 ÷ |손실 합|"],
};
let scOpen = "";

    // 지표를 누르면 산식이 열리고, 같은 지표를 다시 누르거나 Esc·바깥을 누르면 닫힌다.
document.addEventListener("click", function (e) {
const cell = e.target.closest && e.target.closest("#scGrid .sc-cell");
if (cell) {
const k = cell.getAttribute("data-sc");
scOpen = scOpen === k ? "" : k;
renderRiskCard();
if (window.V17 && V17.haptic) V17.haptic(6);
return;
}
if (scOpen && !(e.target.closest && e.target.closest("#scPop"))) { scOpen = ""; renderRiskCard(); }
});
document.addEventListener("keydown", function (e) {
if (e.key === "Escape" && scOpen) { scOpen = ""; renderRiskCard(); }
});

let currentGroup = "invest";

let notesData = null, noteCat = "all", seoData = null;
const catLabel = { morning: "아침브리핑", stock: "주식", crypto: "코인", seo: "SEO·블로그", lottery: "로또·연금" };

    /* 메모는 notes.json(최근 50건) 먼저 그리고 과거 400여 건은 notes-archive.json 에서 지연 병합한다. */
let notesArchiveBusy = null;

function escHtml(s) {
return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
.replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
    // 링크는 http(s)만 통과 — 뉴스·SEO 데이터의 javascript: 주소가 눌리지 않게.
function safeHref(u) {
const s = String(u || "").trim();
return /^https?:\/\//i.test(s) ? escHtml(s) : "#";
}

    // ── 원문 → 문서 (v16) ────────────────────────────────────────
    //  브리핑 원문은 '---' 구분선 · [섹션] · - 목록 · | 표 | 가 섞인 마크다운이다.
    //  예전에는 구분선이 글자로 찍히고 목록이 11.5px 회색으로 깔려 읽기 어려웠다.
    //  여기서는 ① 첫 단락을 콜아웃 ② [..]·### 를 섹션 머리 ③ 표를 진짜 <table> ④ 목록을 <ul> 로 만든다.
const NF_NUM = /^[-+−]?[\d,\.]+\s*(%|원|달러|배|pt|p)?\s*(\([-+−]?[\d,\.]+%?\))?$/;

    // v13 — 날짜 그룹을 접어 두는 상태(이 화면을 보는 동안만 기억).
const noteClosed = new Set();

let naverLive = null;
    /* SEO 데이터는 3파일로 나뉜다 — seo.json(요약) · seo-posts.json(글 201개)는 탭 진입 시 함께,
       seo-reports.json(일일 보고서 27건·480KB)은 첫 그림 뒤에 지연 로드한다. */
let seoReportsBusy = null;

function emptyState(msg) {
return `<div style="color:var(--ink-3);font-size:12.5px;line-height:1.5;padding:6px 0;">${msg}</div>`;
}

function fmtDiff(cur, prev) {
if (prev === undefined || prev === null) return "-";
const d = cur - prev;
const cls = d > 0 ? "c-up" : d < 0 ? "c-down" : "";
const s = d > 0 ? `+${d.toLocaleString()}` : d.toLocaleString();
return `<span class="${cls}">${cur.toLocaleString()} (${s})</span>`;
}

    /* ── 첫 로딩 스켈레톤 · 지연/오프라인 안내 (48건 #24) ───────────────── */
const BOOTSK = { el: null };

window.addEventListener("offline", () => netNoticeShow("오프라인 · 마지막 정상 데이터" + (bootLastOk() ? " (" + bootLastOk() + ")" : "") + "를 그대로 보여 줍니다. 연결되면 자동으로 다시 맞춥니다."));
window.addEventListener("online", () => { netNoticeHide(); });

    /* ── v61 #4 — 경량 data.json + 지연 시계열(data-series.json) + 아카이브(data-archive.json)
       첫 화면은 data.json(요약)만으로 그린다. 차트·매매일지가 필요할 때만 시계열을 받아 합친다. */
let dataArchiveState = 0;   // 0=미요청 1=요청중 2=완료
let dataSeriesState = 0;    // 0=미요청 1=요청중 2=완료
function _mergeSeries(part) {
if (!part || !payload) return;
const mergeAsc = (key) => {
const cur = payload[key] || [];
if (!cur.length && part[key]) { payload[key] = part[key]; return; }
const seen = new Set(cur.map(x => x.ts));
const old = (part[key] || []).filter(x => !seen.has(x.ts));
payload[key] = old.concat(cur).sort((a, b) => String(a.ts || "").localeCompare(String(b.ts || "")));
};
mergeAsc("snapshots"); mergeAsc("kw_cash_series"); mergeAsc("kw_live_series"); mergeAsc("kw_isa_live_series");
const curT = payload.trades || [];
const seenT = new Set(curT.map(x => x.id));
const oldT = (part.trades || []).filter(x => !seenT.has(x.id));
payload.trades = curT.concat(oldT).sort((a, b) => ((b.date || "") + (b.time || "")).localeCompare((a.date || "") + (a.time || "")));
}
function dataSeriesMerge(part) {
_mergeSeries(part);
dataSeriesState = 2;
try { syncPeriodSummaryNow(); } catch (e) { MC.warn("series summary", e); }
if (currentMode === "portfolio" && !document.hidden) renderAll();
else if (currentMode === "journal") renderJournal();
document.dispatchEvent(new Event("money:series"));
}

function loadDataSeries(cb) {
if (!payload) return Promise.resolve();
if (dataSeriesState === 2) { if (cb) try { cb(); } catch (e) { MC.warn("money-app.js:285 loadDataSeries", e); } return Promise.resolve(); }
if (dataSeriesState === 1) return Promise.resolve();
if (!payload.series) { dataSeriesState = 2; if (cb) try { cb(); } catch (e) { MC.warn("money-app.js:287 loadDataSeries", e); } return Promise.resolve(); }
dataSeriesState = 1;
return fetch("./data-series.json?t=" + Date.now(), { cache: "no-store" })
.then(r => r.ok ? r.json() : null)
.then(j => { if (j) { dataSeriesMerge(j); if (cb) try { cb(); } catch (e) { MC.warn("money-app.js:291 loadDataSeries", e); } } else dataSeriesState = 0; })
.catch(() => { dataSeriesState = 0; });
}

function scheduleSeriesLoad() {
if (!payload || (!payload.series && !payload.archive)) return;
MC.whenVisible("perfCard", function () {
loadDataSeries().then(function () { if (payload.archive) loadDataArchive(); });
});
}

    // ── 실시간 평가손익 ───────────────────────────────────────────────
    // data.json은 몇 시간에 한 번 갈리지만, 자동매매 PC가 같은 저장소에 kiwoom_live.json을
    // 올린다. 같은 도메인 파일이라 CORS 없이 읽을 수 있어, 더 최신이면 보유 수량·현재가·예수금·
    // 총자산·순수 투자수익을 그 값으로 다시 계산한다. (외부 시세 API는 모두 CORS로 막혀 있어
    // 브라우저에서 직접 못 부른다 — 네이버·다음·야후 모두 실패 확인)
let liveApplied = null;
let kwLiveRaw = null;   // 마지막으로 읽은 kiwoom_live.json (ISA 조회 실패·지난값 표시에 쓴다)
let baseKwStocks = null;
let baseIsaStocks = null;
let liveTimer = null;
    // 날짜를 직접 골라 보는 중에는 30초 자동 갱신이 화면을 기간 보기로 되돌리지 않게 한다.
let customRange = false;
    // 지금 보이는 화면 — 시세 틱이 다른 탭(매매일지·SEO)을 다시 그리지 않게 한다.
let currentMode = "portfolio";

    // ── 젠포트 오늘 매수·매도 예정 ──────────────────────────────────
    // 자동매매 PC가 09:00에 포트 현황을 genport_live.json으로 올린다. 같은 도메인 파일이라
    // CORS 없이 읽을 수 있어서, 06:20·09:02 브리핑에서 보던 ‘오늘 매수·매도 대상’을 사이트에서도
    // 같은 시점으로 본다. genport(주식 1번 포트)는 키움 일반, genport_isa(3번 자산배분 ISA)는 키움 ISA 카드에 붙는다.
let genportLive = null;

    // ── 🔮 내일(다음 거래일) 매매 예상 — 조건식 판정 엔진 ─────────────────
    // 1.돈터치 v2.9 no etf  매수: 코스닥이 3·5·10일선을 0.3/0.2/0.2p 넘으면 게이트 열림(A/B/C),
    //                        또는 코스피 -5% 급락(S). 게이트가 닫힌 날은 매수 없음.
    //                       매도: (수익률≤-1% & 보유일>4) or (코스피·코스닥 MT_and 합≤1) or 월말.
    //                        여기에 최대보유 3일·목표 +7%·분할매도(+1/+2/+3%)가 겹친다.
    // 3.자산배분 isa V0.5   매수: 추천 종목이 있을 때만. 매도: 만기(최대보유일) 전에는 없음.
    // 코인젠포트 #3          매수: BTC가 15·28·38봉 이평 위. 보유 중 3선 이탈이 청산 기준.
    // 지수 일봉은 genport_forecast.json(하루 1회)에 지금 지수(5초)를 오늘 봉으로 덮어써 계산한다.
const GPF_HOL = ["2026-12-25", "2026-12-31", "2027-01-01"];   // KRX 휴장일 — JSON 이 있으면 그 값을 쓴다
const GPF = { seed: null, busy: false, triedAt: 0, out: null, store: null, key: "gpf.hist.v1" };
window.__gpf = GPF;
const gpfDay = ymd => new Date(ymd + "T00:00:00Z");
const gpfShift = (ymd, n) => { const d = gpfDay(ymd); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };

const gpfP1 = v => (Number(v) > 0 ? "+" : "") + Number(v).toFixed(1);
const gpfMd = ymd => String(ymd || "").slice(5).replace("-", "/");

    // ── 코인젠포트 (OKX · 터틀오리_초기버전#3) ────────────────────
    // Ver.2 전략의 BTC 게이트는 15·28·38봉(1Dutc 확정 종가) 이평이다. 세 선 위면 매수 허용,
    // 아래면 관망이고, 보유 코인이 있을 때는 세 선 이탈이 청산 기준이 된다.
    // 봉 값은 OKX 40일 일봉(MKT.ma)에서 오고, 바뀌는 숫자만 다시 칠한다(카드는 그대로 둔다).
let CN_HOLD = 0;

    // BTC가 15·28·38봉 이평/고가 어디에 있는지 — 값 자리만 초 단위로 다시 칠한다.
    // 게이지 막대는 최근 n봉 최저~최고 구간이고, 가는 눈금이 그 n봉 이평, 점이 현재가다.
    // 막대 끝(고가)에 닿으면 돌파 완료. 일봉이 없으면 숫자 대신 '—'를 두고 상태 문구로 이유를 적는다.
let gpCoinAt = 0;

    // ── LIVE 마켓 스트립 · OKX WebSocket ───────────────────────────────
    // BTC-USDT는 OKX 공개 WebSocket(tickers)에서 초 단위로 받고, WS가 막히면
    // REST(5초)로 대체한다. 38일선 게이트는 OKX 1Dutc 확정 종가 38개로 한 번 계산한 뒤,
    // BTC가 움직일 때마다 현재가와의 거리(%)만 다시 계산한다(일봉은 10분마다 재확인).
    // URL은 8443이 기본이고, 막히면 443으로 넘어간다 — 둘 다 OKX 공식 공개 엔드포인트.
const MKT_TRACKS = ["wss://ws.okx.com:8443/ws/v5/public", "wss://ws.okx.com:443/ws/v5/public"];
const MKT = {
ws: null, wsOpen: false, track: 0, good: 0, state: "idle", fail: 0, lastTry: 0, lastErr: "",
last: 0, open24h: 0, high24h: 0, low24h: 0, tickAt: 0,
ma: null, maAt: 0, maBusy: false, maErr: "",
restTimer: null, clockTimer: null, connectTimer: null,
syncAt: 0, syncStamp: "",
closes: 0, lastOpenAt: 0, lastCloseAt: 0,
};
window.__mkt = MKT;

    // ── 미국장 세션 — 한국시간이 아니라 뉴욕 현지 시각으로 판단한다 ──────────
    //   프리 04:00~09:30 · 정규 09:30~16:00 · 애프터 16:00~20:00 (ET)
    //   Intl 이 America/New_York 을 직접 풀어 주므로 3월·11월 서머타임 전환도 자동이다.
const US_SESS_LABEL = { PRE: "프리마켓", REGULAR: "정규장", POST: "애프터마켓", CLOSED: "장 마감" };

    // 화면을 다시 그린 뒤, 지난번과 숫자가 달라진 칸에만 틱 플래시를 건다.
const lsSeen = new Map();

    // ══════════════════════════════════════════════════════════════
    //  주식 5초 실시간 시세 — Cloudflare Worker(kr-stock-quote)
    //   · /?codes=…&indices=1   (장중 5초 · 마감 30초)  현재가·지수
    //   · /?charts=…            (30초)                  장중 1분봉(스파크라인·상세 차트)
    //  실패는 조용히 넘긴다 — 콘솔·화면에 오류를 쓰지 않고 마지막 성공값(없으면
    //  kiwoom_live.json 값)을 그대로 둔다. 성공하면 LIVE 스트립에 '주식 5초'가 붙는다.
    // ══════════════════════════════════════════════════════════════
const QT = {
url: (location.protocol === "http:" ? "http://" : "https://") + "kr-stock-quote.money-quotes.workers.dev",
quotes: {},          // code → { price, diff, pct, open, high, low, volume, marketStatus, tradedAt }
indices: {},         // KOSPI · KOSDAQ · USDKRW · NASDAQ · DJI · SP500
us: {},              // AAPL → { price(USD), regular, prevClose, diff, pct, status, … }
usCodes: [],         // 미국 티커만 따로 — 국내 codes 와 섞으면 워커가 400 을 준다
usSession: null,     // 워커가 준 미국장 세션
usSeen: false,       // 미국 지수 응답을 한 번이라도 받았는가(휴장 판정용)
fx: null,            // 실시간 원/달러
charts: {},          // code → { points:[[hhmm,px],…], prevClose, open, high, low, price, at }
nameCode: {}, targets: {}, stops: {}, codes: [],
base: null,          // 시세 반영 전 파일 기준값(계좌 합계 재계산용)
lastOk: 0, lastTick: 0, fail: 0, nextTry: 0, nextAt: 0,
pollTimer: null, chartTimer: null, busy: false,
};
window.__qt = QT;      // 검증용(하네스가 실제 수신값을 읽는다)
    // 검증용 — 5초 틱 뒤 화면에 실제로 쓰이는 계좌·종목 값을 dashboard.html 과 1원 단위로 대조한다.
window.__feeProbe = () => {
if (!payload) return null;
const out = { at: String(payload.updated_at || ""), accts: {}, rows: [] };
["kiwoom", "kiwoom_isa", "toss", "mirae"].forEach(k => {
const a = (payload.latest || {})[k] || {};
out.accts[k] = {
total: Number(a.total_est_krw || 0), evlt: Number(a.tot_evlt_krw || 0),
pl: Number(a.tot_pl_krw || 0), rt: Number(a.tot_prft_rt || 0),
};
(a.stocks || []).forEach(s => out.rows.push({
acct: k, name: s.name, code: qtCodeOf(s.name) || String(s.code || ""),
qty: Number(s.qty || 0), avg: Number(s.avg || 0),
px: Number(s.cur || 0), evlt: Number(s.evlt || 0), pl: Number(s.pl || 0), rt: Number(s.rt || 0),
}));
});
out.accts.okx = { total: Number(((payload.latest || {}).okx || {}).total_krw || 0) };
const td = ((payload.period_summary || {}).today || {}).all || {};
out.today = { from: Number(td.from_total_krw || 0), flow: Number(td.net_flow_krw || 0), chg: Number(td.asset_change_krw || 0), inv: Number(td.inv_return_krw || 0), pct: Number(td.inv_pct || 0) };
return out;
};

    // 종목코드를 어디서도 못 찾았을 때만 쓰는 최소 사전 — 젠포트 동기화·토스 코드가 늘 우선한다.
const QT_STATIC_CODES = {
      "현대약품": "004310", "이랜시스": "264850", "삼현": "437730",
      "PLUS글로벌휴머노이드로봇액티브": "0035T0", "TIGER미국S&P500": "360750",
      "KODEX미국나스닥100": "379810", "SOL미국배당다우존스": "446720",
      "ACEKRX금현물": "411060", "TIGER미국배당다우존스트겟데일리커버드콜": "0008S0",
      "ACE미국S&P500": "360200", "TIGER미국배당다우존스": "458730",
};

    /* ── 매도비용(수수료+거래세) 모델 — 2026-12-17 ─────────────────────────────
       평가손익 = '지금 팔면 실현되는 손익' — 매도 수수료·거래세를 뺀 순액으로 보여 준다.
         키움 일반 국내주식 : 증권거래세 0.05% + 농특세 0.15% + 매도수수료 0.015% = 0.215%
         키움 일반 ETF      : 거래세 0%(ETF 면세) + 매도수수료 0.015%
         키움 ISA·토스 연금 : 국내상장 ETF → 매도수수료 0.015%
         미래에셋           : 미국주식 온라인 매도 0.25% (SEC Fee·환전 스프레드는 뺀 값)
         OKX                : 테이커 0.05% (선물 청산 — 지금은 포지션 없음)
       키움 API 는 평가손익에 매도비용을 이미 넣어 준다(내재 ~0.23%) — 기준가에서는 원본 pl 을 그대로 쓴다. */
    // 매도비용률·순손익·수익률 산식은 money-core.js 한 벌만 쓴다(dashboard.html 과 공유).
const FEE = MC.FEE;
const ETF_NAME = MC.ETF_NAME;
    // 원본 pl 에 매도비용이 이미 들어 있는 계좌 — 기준가에서는 원본을 그대로 쓴다(키움 API).
const NET_SRC = MC.NET_SRC;

    // ══════════════════════════════════════════════════════════════
    //  관심종목(워치리스트) — 한국·미국 통합 검색 · 화면에서 바로 담기
    //   · 저장: localStorage 'money.watch.v1'  [{code,name,name_en,region,market}]
    //   · 시세: Worker /?codes=…&us=… 를 5초마다(투자 화면이 보일 때만)
    //   · 줄을 누르면 같은 상세 시트(캔들차트·뉴스)가 열린다.
    // ══════════════════════════════════════════════════════════════
const WL = {
key: "money.watch.v1",
list: [],
sug: [], sugQ: "", sugIdx: -1, sugBusy: false, sugSeq: 0, sugTimer: null,
timer: null, lastAt: 0, busy: false, started: false,
quick: [
{ code: "005930", name: "삼성전자", region: "KR", market: "KOSPI" },
{ code: "000660", name: "SK하이닉스", region: "KR", market: "KOSPI" },
{ code: "NVDA", name: "엔비디아", region: "US", market: "NASDAQ" },
{ code: "QQQM", name: "인베스코 나스닥100", region: "US", market: "NASDAQ" },
{ code: "TSLA", name: "테슬라", region: "US", market: "NASDAQ" },
],
};
window.__wl = WL;

document.addEventListener("click", e => {
if (!e.target || !e.target.closest) return;
if (e.target.closest("#wlSearchBox")) return;
if (e.target.closest("#watchCard")) return;
wlCloseSug();
});

    // ── 종목 상세 시트 ─────────────────────────────────────────────
let sheetKey = null;
let sheetReturnFocus = null;
    //  수급(외인·기관) · 오늘 시장 주도주 · 종목 뉴스/공시
    //   · /?supply=…  60초(장 마감 10분)  · /?leaders=1  25초  · /?news=…  5분
    //  같은 Worker 라서 추가 도메인·키가 없다. 실패는 조용히 넘긴다.
    // ══════════════════════════════════════════════════════════════
const FD = { supply: {}, supplyAt: 0, supplyBusy: false, leaders: null, leadersAt: 0, leadersBusy: false, news: {}, newsBusy: {} };
window.__fd = FD;            // 검증용(하네스가 실제 수신값을 읽는다)
const LEAD = { market: "kospi", kind: "up", touched: false };
window.__lead = LEAD;

let _leadFocusTimer = null;

    // ── 주도주 → 상세 시트 직결 ──────────────────────────────
const LEADV = { code: "", name: "", market: "", from: "lead" };

    // 주도주 상세 시트 — 보유 종목이 아니어도 같은 캔들차트·시세판을 그대로 쓴다.
    // ── 상세 시트: 52주 최고·최저 위치 · 시가총액 · PER ──────────────
    //   Worker /?info=code (국내 네이버 통합 · 미국 야후 52주) — 2분 캐시
const SHINFO = {};      // code → { at, d, loading }
window.__shinfo = SHINFO;

    // 보유 종목 줄은 어디서 그려져도 똑같이 열린다 — 클릭·Enter·Space 위임 한 곳.
document.addEventListener("click", e => {
const row = e.target.closest ? e.target.closest(".holding-row.is-stock[data-k]") : null;
if (!row || !row.dataset.k) return;
const k = row.dataset.k, i = k.indexOf(":");
if (i < 0) return;
openStockSheet(k.slice(0, i), k.slice(i + 1));
});
document.addEventListener("keydown", e => {
if (e.key === "Escape" && sheetKey) { closeStockSheet(); return; }
if ((e.key === "Enter" || e.key === " ") && e.target && e.target.classList && e.target.classList.contains("holding-row")) {
e.preventDefault();
const k = e.target.dataset.k || "", i = k.indexOf(":");
if (i > 0) openStockSheet(k.slice(0, i), k.slice(i + 1));
}
});

    // ── OKX 선물 2분 실시간 ──────────────────────────────────────────
    // OKX 공개 API는 CORS를 허용해(2026-12-07 확인: ticker·mark-price·instruments 응답에
    // Access-Control-Allow-Origin 있음) 브라우저에서 바로 부를 수 있다. 바이낸스는 이 위치에서 451로 막힌다.
    // 열린 선물 포지션이 있을 때만 마크가격을 받아 평가손익·OKX 자산·전체 합산 자산을 다시 계산하고,
    // 포지션이 없으면 data.json 값을 그대로 둔다.
let okxLive = null;      // { label, count }
let okxTimer = null;
const okxCtVal = {};

    // 계좌 이름 → 배분 색 — 카드·계좌 줄·배당 뱃지가 같은 색을 쓴다.
const ACCT_DOT = { "키움 일반": "kw", "키움 ISA": "isa", "토스 연금저축": "toss", "미래에셋 웰스테크": "mirae", "OKX": "okx" };

    // ══ 배당 성장: 원금 대비 배당률(YoC) · 월 배당 단계 · 시뮬레이터 ══════════
    // 모든 숫자는 지금 화면의 보유 수량·평단·현재가와 최근 12개월 주당 분배금에서만 나온다.
    // 실제 기록과 다른 점은 단계·시뮬레이터가 '지금 배당률이 유지된다'는 가정을 쓴다는 것뿐이다.
const DIV_STAGES = [1000, 10000, 50000, 100000];   // 월 배당 1천 · 1만 · 5만 · 10만
let divSimMonthly = 100000;

    // ── 세그먼트 4개: 월별·일정 / 배당 성장 / 시뮬·목표 / 종목 구성 ──────
let divTab = "cal";
const DIV_PANES = [["cal", "dvPaneCal"], ["grow", "dvPaneGrow"], ["plan", "dvPanePlan"], ["hold", "dvPaneHold"]];

    // 세그먼트 키보드 이동(←/→)
document.addEventListener("keydown", function (e) {
if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
const btn = document.activeElement;
if (!btn || !btn.closest || !btn.closest("#dvSeg")) return;
const order = DIV_PANES.map(x => x[0]);
const i = order.indexOf(divTab);
const nx = order[(i + (e.key === "ArrowRight" ? 1 : order.length - 1)) % order.length];
e.preventDefault();
setDivTab(nx);
const t = document.querySelector(`#dvSeg [data-tab="${nx}"]`);
if (t) t.focus();
});

    // ── ④ 목표 배당 역산 ──────────────────────────────────────────
    // "월 10만원 배당"을 넣으면 현재 가중 배당률로 필요한 투자금과, 지금 적립 속도로 닿는 기간을 거꾸로 계산한다.
const DIV_GOAL_STEPS = [10000, 50000, 100000, 500000];
let divGoalMonthly = 10000;

    // ── ⑤ 월 적립 계획 · 이번 달 실제 입금 대비 진행률 ─────────────
    // 목표는 브라우저에 저장하고, 실적은 data.json + kiwoom_live.json 의 실제 입출금 기록에서만 센다.
const DIV_PLAN_KEY = "money.divPlanMonthly.v1";
let divPlanMonthly = null;

    // ══ 배당: 종목별 스택 · 성장 계단 · 연도별(YoY) ══════════════════════
    // 종목마다 색을 고정한다. 8종이 한눈에 갈리도록 색상환에서 서로 먼 톤만 골랐다
    // (CIEDE2000 색거리 최소 17 이상 · 이웃한 조각끼리는 20 이상). 예전에는 대부분이
    // 남색·청록 계열로 뭉쳐 막대와 범례가 구분되지 않았다(사용자 지적 2026-12-11).
    // 막대 · 범례 · 그 달 상세 · 다음 지급 · 종목 구성 · 윤종's 카드가 모두 이 표 하나를 쓴다.
const DIV_ITEM_COLORS = {
      "0008S0": "#2F3B8F", // TIGER 미국배당다우존스타겟데일리커버드콜 — 딥 인디고(사이트 기본색)
      "458730": "#C07816", // TIGER 미국배당다우존스 — 앰버
      "446720": "#0E8F82", // SOL 미국배당다우존스 — 틸
      "379810": "#B23A48", // KODEX 미국나스닥100 — 크림슨
      "360750": "#8A5CC8", // TIGER 미국S&P500 — 바이올렛
      "360200": "#6C8B2E", // ACE 미국S&P500 — 올리브
      "0035T0": "#8E3F72", // PLUS 글로벌휴머노이드로봇액티브 — 플럼
      "411060": "#5A5F6B", // ACE KRX금현물 — 슬레이트
};
    // 표에 없는 ETF가 새로 편입되면 여기서 아직 안 쓴 색을 받는다. 코드 해시로 정하므로
    // 새로고침해도 같은 종목은 같은 색을 유지한다.
const DIV_PALETTE = ["#3C86B8", "#B4562A", "#7A6B1D", "#C25E9B", "#5F8FC4", "#8C4A2F"];
const DIV_CODE_COLORS = {};

    // ══ 윤종's 목표 배분 · 추가 입금 스마트 매수 계산기 (토스 연금 탭) ══
let tossTarget = null;      // Money/target_portfolio.json
let rbDeposit = 0;

    // ── 배당 변화 — 이번 입금으로 매수한 뒤 연 배당이 얼마나 늘어나는지 ──────────
    // 주당 연 분배금(최근 12개월 · 세전)은 data.json의 dividends를 먼저 읽는다(매일 갱신).
    // 목록에 없는 종목만 아래 참조값을 쓴다 — 야후 파이낸스 배당 이력 2026-12-11 조회 기준.
    // 458730도 함께 두는 이유: 보유가 0주가 되면 dividends 목록에서 빠져 계산기가 0원이 되므로.
const RB_DIV_REF = { "458730": 431, "360200": 252, "0008S0": 1192 };

const RB_LAST_PX = {};

    // ══════════════════════════════════════════════════════════════
    //  장중 분석 — 1분 자산 곡선 · 고저 스냅샷 · 벤치마크 알파
    //   · 보유 종목 1분봉(Worker ?charts=) × 보유수량 + 현금
    //   · 곡선의 마지막 점은 지금 화면의 총자산과 1원까지 같다(가짜 점프 없음)
    //   · 현금은 '총자산 − 마지막 1분봉 평가액'의 잔액이라 매도비용·세금 차이까지 흡수한다
    // ══════════════════════════════════════════════════════════════
const MO = { hold: "list", cache: null, cacheKey: "", lastHeatKey: "", intraFrac: null };

    // 화면이 좁아지고 넓어지면 히트맵·곡선도 다시 그린다.
let moRszT = 0;
MC.onResize(() => {
clearTimeout(moRszT);
moRszT = setTimeout(() => {
const heat = document.getElementById("heatCard");
if (MO.hold === "heat" && heat && !heat.hidden) moRenderHeat();
if (typeof currentMode !== "undefined" && currentMode === "portfolio") applyPeriod(currentPeriod);
}, 160);
})
document.addEventListener("click", e => {
const cell = e.target.closest ? e.target.closest(".tm-cell[data-k], .tm-row[data-k]") : null;
if (!cell) return;
const k = cell.dataset.k, i = k.indexOf(":");
if (i > 0) openStockSheet(k.slice(0, i), k.slice(i + 1));
});
document.addEventListener("keydown", e => {
if (e.key !== "Enter" && e.key !== " ") return;
const cell = e.target && e.target.classList && (e.target.classList.contains("tm-cell") || e.target.classList.contains("tm-row")) ? e.target : null;
if (!cell || !cell.dataset.k) return;
e.preventDefault();
const k = cell.dataset.k, i = k.indexOf(":");
if (i > 0) openStockSheet(k.slice(0, i), k.slice(i + 1));
});

    // ── v16 — 보유 종목 빠른 정렬·필터 ─────────────────────────────
    //  오늘 젠포트 매도 신호(1번·3번 포트 sell_targets)를 이름으로 색인한다.
const HOLD = { sort: "value" };

    // ══════════════════════════════════════════════════════════════
    //  v11 계좌 스포트라이트 — 개별 계좌 탭에서만 히어로 아래에 열린다
    //   · 숫자는 data.json · genport_live.json · 5초 시세 · 공개 API에서만 온다
    //   · 장부에 없는 개인 설정(손절선 · ISA 유형/개설일 · 연금 세율 · 시드/배율)만
    //     이 브라우저(localStorage money.spot.v1)에 저장한다
    // ══════════════════════════════════════════════════════════════
const SPOT = {
key: "", stop: -7, isaLimit: 2000000, isaOpen: "", penRate: 13.2,
lev: 10, seed: 500000, side: "long", cur: "krw",
dvol: null, dvolChg: null, dvolAt: 0, dvolErr: "",
fund: null, fundNext: 0, fundInterval: 8, fundAt: 0, fundErr: "", feedBusy: false,
oi: null, oiChg: null, oiSpanH: 0, oiAt: 0, oiErr: "",
kwCache: null, kwCacheAt: "",
};
const SPOT_KEY = "money.spot.v1";

    // 선물 OI 24시간 변화 — OKX 공개 API는 이력 엔드포인트에 CORS 헤더가 없어서(브라우저 차단),
    // 지금 OI를 이 브라우저에 쌓아두고 24시간 전 값과 비교한다. 24시간이 안 차면 실제 경과 시간을 쓴다.
const OI_KEY = "money.oi.v1";

let showAllTransfers = false;
let showAllFills = false;
function fmtTransferRow(t) {
const isDep = t.kind === "입금";
const cls = isDep ? "c-up" : "c-down";
const sign = isDep ? "+" : "-";
const amtStr = t.source === "OKX"
? (t.usd != null ? `${sign}$${Number(t.usd).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}` : `${sign}${Number(t.qty).toFixed(4)} ${t.ccy || ""}`)
: `${sign}${Number(t.krw || 0).toLocaleString()}원`;
const subRight = t.source === "OKX" && t.krw != null ? `${sign}${Number(t.krw).toLocaleString()}원` : "";
const title = t.source === "OKX"
? `${t.ccy || t.symbol} ${t.kind}`
: `${t.name || t.kind}`;
const qtyStr = t.source === "OKX" && t.ccy !== "USDT"
? ` · ${fmtPx(t.qty)} ${t.ccy} (@$${fmtPx(t.px_usd || 0)})`
: (t.source === "OKX" ? ` · ${Number(t.qty).toFixed(2)} USDT` : "");
const inferBadge = t.baseline
? ` <span class="badge" title="계좌를 처음 본 시점의 잔고를 입금으로 잡은 건 — 수익으로 계산하지 않습니다">기준</span>`
: (t.inferred ? ` <span class="badge" title="예수금이 변했는데 계좌 거래내역(kt00015)에 기록이 없어 ${t.kind}으로 추정한 건">추정</span>` : "");
return `
        <div class="holding-row">
          <div class="h-left">
            <div class="h-name">${title} <span class="badge">${t.source}</span>${inferBadge}</div>
            <div class="h-sub">${t.date} ${t.time}${qtyStr}</div>
          </div>
          <div class="h-right">
            <div class="h-val ${cls}">${amtStr}</div>
            <div class="h-pnl c-flat">${subRight}</div>
          </div>
        </div>`;
}

function renderTransferPanels() {
const ts = payload.transfer_summary || {};
const allList = payload.transfers || [];
const key = acctKeyOf(currentAcct);
const s = ts[key] || { deposit_krw: 0, withdraw_krw: 0, net_krw: 0, deposit_usd: 0, withdraw_usd: 0, net_usd: 0, dep_count: 0, wd_count: 0 };
const kwSynced = ts.kiwoom_synced;
const isaSynced = ts.kiwoom_isa_synced;

const subEl = document.getElementById("transferSummarySub");
const gridEl = document.getElementById("transferSummaryGrid");
const noteEl = document.getElementById("transferSyncNote");

if (key === "okx") {
subEl.textContent = `입금 ${s.dep_count}건 · 출금 ${s.wd_count}건`;
gridEl.innerHTML = `
          <div class="stat-item"><div class="stat-k">누적 입금</div><div class="stat-v c-up">+$${s.deposit_usd.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}</div><div class="stat-s">${s.deposit_krw.toLocaleString()}원</div></div>
          <div class="stat-item"><div class="stat-k">누적 출금</div><div class="stat-v c-down">-$${s.withdraw_usd.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}</div><div class="stat-s">${s.withdraw_krw.toLocaleString()}원</div></div>
          <div class="stat-item"><div class="stat-k">순입금</div><div class="stat-v ${s.net_usd >= 0 ? 'c-up' : 'c-down'}">${s.net_usd >= 0 ? '+' : '-'}$${Math.abs(s.net_usd).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}</div><div class="stat-s">${fmtKrw(s.net_krw)}</div></div>
        `;
noteEl.textContent = `${(ts.since || "").replace("-", ".").replace("-", ".")}(기준자산 시점) 이후 OKX 입출금 누적 기준`;
} else if (key === "kiwoom") {
subEl.textContent = kwSynced ? `입금 ${s.dep_count}건 · 출금 ${s.wd_count}건` : "PC 동기화 대기";
gridEl.innerHTML = `
          <div class="stat-item"><div class="stat-k">누적 입금</div><div class="stat-v c-up">${kwSynced ? '+' + s.deposit_krw.toLocaleString() + '원' : '-'}</div><div class="stat-s">${kwSynced ? s.dep_count + '건' : '대기 중'}</div></div>
          <div class="stat-item"><div class="stat-k">누적 출금</div><div class="stat-v c-down">${kwSynced ? '-' + s.withdraw_krw.toLocaleString() + '원' : '-'}</div><div class="stat-s">${kwSynced ? s.wd_count + '건' : '대기 중'}</div></div>
          <div class="stat-item"><div class="stat-k">순입금</div><div class="stat-v">${kwSynced ? fmtKrw(s.net_krw) : '-'}</div><div class="stat-s">${kwSynced ? '11.23~ 누적' : 'PC 실행 후 반영'}</div></div>
        `;
noteEl.textContent = kwSynced ? `${(ts.since || "").replace("-", ".").replace("-", ".")}(기준자산 시점) 이후 키움 일반 5280-4774 현금 입출금 기준` : "키움 입출금은 자동매매 PC(평일 08:00~17:00) 동기화 후 자동 반영됩니다.";
} else if (key === "kiwoom_isa") {
subEl.textContent = isaSynced ? `입금 ${s.dep_count}건 · 출금 ${s.wd_count}건` : "PC 동기화 대기";
gridEl.innerHTML = `
          <div class="stat-item"><div class="stat-k">누적 입금</div><div class="stat-v c-up">${isaSynced ? '+' + s.deposit_krw.toLocaleString() + '원' : '-'}</div><div class="stat-s">${isaSynced ? s.dep_count + '건' : '대기 중'}</div></div>
          <div class="stat-item"><div class="stat-k">누적 출금</div><div class="stat-v c-down">${isaSynced ? '-' + s.withdraw_krw.toLocaleString() + '원' : '-'}</div><div class="stat-s">${isaSynced ? s.wd_count + '건' : '대기 중'}</div></div>
          <div class="stat-item"><div class="stat-k">순입금</div><div class="stat-v">${isaSynced ? fmtKrw(s.net_krw) : '-'}</div><div class="stat-s">${isaSynced ? 'ISA 계좌 입금 합계' : 'PC 실행 후 반영'}</div></div>
        `;
noteEl.textContent = isaSynced ? `${(ts.since || "").replace("-", ".").replace("-", ".")}(기준자산 시점) 이후 키움 ISA 6689-0572 입출금 기준 · 입금은 수익에서 제외됩니다.` : "ISA 입출금은 자동매매 PC 동기화 후 자동 반영됩니다.";
} else if (key === "toss") {
const synced = ts.toss_synced;
subEl.textContent = synced ? `입금 ${s.dep_count}건 · 출금 ${s.wd_count}건` : "동기화 대기";
gridEl.innerHTML = `
          <div class="stat-item"><div class="stat-k">입금 원금</div><div class="stat-v c-up">${s.dep_count ? '+' + s.deposit_krw.toLocaleString() + '원' : '-'}</div><div class="stat-s">${s.dep_count ? s.dep_count + '건' : '기록 없음'}</div></div>
          <div class="stat-item"><div class="stat-k">출금</div><div class="stat-v c-down">${s.wd_count ? '-' + s.withdraw_krw.toLocaleString() + '원' : '0원'}</div><div class="stat-s">${s.wd_count ? s.wd_count + '건' : '없음'}</div></div>
          <div class="stat-item"><div class="stat-k">순입금</div><div class="stat-v">${fmtKrw(s.net_krw)}</div><div class="stat-s">수익에서 제외</div></div>
        `;
noteEl.textContent = "토스 연금저축은 입금 원금을 순입금으로 세워 수익으로 잡지 않습니다(기준 배지 = 계좌를 처음 본 시점의 입금).";
} else {
subEl.textContent = `입금 ${s.dep_count}건 · 출금 ${s.wd_count}건`;
gridEl.innerHTML = `
          <div class="stat-item"><div class="stat-k">누적 입금</div><div class="stat-v c-up">+${s.deposit_krw.toLocaleString()}원</div><div class="stat-s">${s.dep_count}건</div></div>
          <div class="stat-item"><div class="stat-k">누적 출금</div><div class="stat-v c-down">-${s.withdraw_krw.toLocaleString()}원</div><div class="stat-s">${s.wd_count}건</div></div>
          <div class="stat-item"><div class="stat-k">순입금</div><div class="stat-v ${s.net_krw >= 0 ? 'c-up' : 'c-down'}">${fmtKrw(s.net_krw)}</div><div class="stat-s">${kwSynced ? '11.23~ 일반+ISA+토스+OKX' : '11.23~ OKX만 반영'}</div></div>
        `;
noteEl.textContent = kwSynced ? `${(ts.since || "").replace("-", ".").replace("-", ".")}(기준자산 시점) 이후 키움 일반+ISA+토스 연금+OKX 입출금 합산` : `기준자산 시점 이후 OKX ${s.dep_count + s.wd_count}건 반영됨 · 키움은 PC 동기화 후 합산됩니다.`;
}

      // 순입금 비중 — 매매일지에 따로 있던 지표를 이 카드로 모아 한 곳에서만 보여 준다.
const assetNow = curAssetOf(currentAcct);
const syncedNow = key === "all" || key === "okx" || key === "toss" ? true : (key === "kiwoom" ? kwSynced : isaSynced);
const netShare = (syncedNow && assetNow > 0) ? (Number(s.net_krw) || 0) / assetNow * 100 : null;
gridEl.innerHTML += `<div class="stat-item"><div class="stat-k">순입금 비중<span class="k-x"> (현재 자산 대비)</span></div><div class="stat-v">${netShare == null ? "—" : netShare.toFixed(1) + "%"}</div><div class="stat-s">${netShare == null ? "자산 기록 대기" : "÷ 현재 자산 " + fmtKrw(assetNow)}</div></div>`;

const inferCnt = (ts.inferred_count || 0);
const inferKrw = (ts.inferred_krw || 0);
const basisUsd = currentAcct === "okx" && (payload.basis || {}).okx_usd ? true : false;
      // 거래내역에 없이 예수금만 움직인 건은 입금·출금을 구분해 표기한다(절댓값 합산 금지).
const infList = Array.isArray(ts.inferred_list) ? ts.inferred_list : [];
const infDep = infList.filter(f => String(f.kind || "").indexOf("입금") >= 0);
const infWd = infList.filter(f => String(f.kind || "").indexOf("출금") >= 0);
const sumKrw = arr => arr.reduce((a, f) => a + Math.abs(Number(f.krw) || 0), 0);
const infDepSum = sumKrw(infDep), infWdSum = sumKrw(infWd);
if ((infDep.length || infWd.length) && key !== "okx") {
const parts = [];
if (infDep.length) parts.push(`입금 추정 ${infDep.length}건 <span class="u-white-space-nowrap">${infDepSum.toLocaleString()}원</span>`);
if (infWd.length) parts.push(`출금 추정 ${infWd.length}건 <span class="u-white-space-nowrap">${infWdSum.toLocaleString()}원</span>`);
noteEl.innerHTML += ` · 계좌 거래내역 미반영 ${infDep.length + infWd.length}건은 예수금 변동으로 ${parts.join(" · ")}으로 잡아 순수 투자수익에서 제외했습니다(순 <span class="u-white-space-nowrap">${fmtKrw(infDepSum - infWdSum)}</span>).`;
} else if (inferCnt > 0 && key !== "okx") {
noteEl.textContent += ` · 계좌 거래내역 미반영 ${inferCnt}건 ${inferKrw.toLocaleString()}원은 예수금 변동으로 입금 추정해 순수 투자수익에서 차감했습니다.`;
}
      // 기준자산 금액·시점은 위 기간별 손익 비교표 발문에 한 번만 쓴다(같은 숫자를 두 카드에 반복하지 않게).
if (currentAcct === "okx" && basisUsd) noteEl.innerHTML += ` · OKX 기준자산 $${Number((payload.basis || {}).okx_usd || 0).toFixed(2)}`;
}

    // ══════════════════════════════════════════════════════════════
    //  월간 손익 캘린더 — 날짜 칸 하나가 하루 '순수 실현손익'
    //   · 계좌 필터(전체/키움/ISA/OKX)를 그대로 따라간다
    //   · 날짜를 누르면 그날 체결만 아래에 펼쳐진다(다시 누르면 닫힘)
    // ══════════════════════════════════════════════════════════════
const JCAL = { month: "", sel: "" };
window.__jcal = JCAL;

    // ══════════════════════════════════════════════════════════════
    //  실현손익 흐름 — 최근 6개월 월별 막대 + 누적 곡선
    //   · 월간 손익 캘린더와 같은 계좌 필터(jSource)·같은 원천(일별 실현손익)을 쓴다
    //   · 막대·달 이름을 누르면 그 달로 캘린더가 이동한다
    // ══════════════════════════════════════════════════════════════
const JFLOW = { months: [], w: 0 };

window.__jflow = JFLOW;
let jFlowRaf = 0;
MC.onResize(() => {
if (jFlowRaf) return;
jFlowRaf = requestAnimationFrame(() => {
jFlowRaf = 0;
const box = document.getElementById("jFlowBody");
if (!box || !box.clientWidth) return;
if (Math.abs(box.clientWidth - JFLOW.w) > 4) jFlowRender();
});
})

document.addEventListener("click", e => {
const b = e.target && e.target.closest ? e.target.closest(".jcal-sym[data-sym]") : null;
if (!b) return;
e.preventDefault();
jCalOpenSymbol(b.dataset.sym, b.dataset.cur, b).catch(function (er) { MC.warn("promise catch", er); });
});

    // v18 — 투자 탭의 '오늘 체결' 피드와 같은 날짜 기준으로 전체 체결을 좁혀 본다.
let fillsTodayOnly = false;

document.addEventListener("click", function (ev) {
const a = ev.target && ev.target.closest ? ev.target.closest("a.dash-link, a[href^='dashboard.html']") : null;
if (!a) return;
ev.preventDefault();
location.href = dashHref();
});

let chartW = 0, chartRzTimer = null;
const SVG_RP = { busy: false };
    // 창 폭이 바뀌면 차트 좌표계(폭)도 다시 잡는다.
MC.onResize(() => {
clearTimeout(chartRzTimer);
chartRzTimer = setTimeout(() => {
if (typeof payload === "undefined" || !payload || customRange) return;
const el = document.getElementById("chartSvg");
if (!el || !el.parentElement) return;
if (Math.abs(el.parentElement.clientWidth - chartW) < 6) return;
applyPeriod(currentPeriod);
padStatGrids();
}, 160);
})

    // === LOTTERY & PENSION MODULE ===
let lotData = null;
let lotType = "lotto";
let generatedPicks = [];
const LOT_STORE_KEY = "money_lottery_tickets_v1";

    /* 복권은 lottery.json(최근 100회차) 먼저 그리고 역대 1,254회 당첨번호는 lottery-archive.json 에서 지연 병합한다. */
let lotArchiveBusy = null;

const DDAY_CONF = {
lotto: { dow: 6, hh: 20, mm: 45, name: "로또 6/45" },
pension: { dow: 4, hh: 19, mm: 5, name: "연금복권 720+" },
};

let ddayEls = null;

    // ── 히트맵: 1~45 출현 빈도를 색 농도로. 누르면 그 번호의 역대 기록. ──
let lotHeatSel = 0, lotHeatRank = {};

    // ── 실전 / 모의 분리 ──
let lotScope = "all";

    /* ── v13 방글이 작업일지: 기존 .wl-entry 를 읽어 필터·검색·4일 막대를 덧붙인다.
         마크업은 뮤즈 AI 가 직접 편집하므로 새 DOM 은 .wl-date-row 뒤에만 넣는다. ── */
let wlFilter = "all";
    // 제목으로 먼저 가른다 — 본문에는 '검증·노출' 이 흔해 본문까지 세면 전부 SEO 로 쏠린다.
const WL_RE = {
publish: /발행|신규\s*글|글\s*작성|새\s*글/g,
improve: /수정|개선|교체|보강|정정|고도화|개편/g,
seo: /SEO|색인|점검|보고서|사이트맵|내부링크|검증|크롤|노출|CTR/gi,
};

    /* ══════════════════════════════════════════════════════════════
       v4 (2026-12-11) — 테마 · PWA · 숫자 롤링 · 목표 알림 · 상세 캔들차트
         · 기본 화면은 그대로 두고, 새 인터랙션은 상세 시트 안에서만 움직인다.
       ══════════════════════════════════════════════════════════════ */

    // ── 1. 테마 — 라이트 / 다크(딥 슬레이트) ──────────────────────
const THEME_KEY = MC.THEME_KEY;

    // ── 2. PWA — 홈 화면 설치 + 네트워크 우선 서비스워커 ──────────
const PWA = { deferred: null, standalone: false };

    // ── 4. 목표가 근접·도달 · BTC 38일선 돌파 알림 ────────────────
    //  같은 알림은 세션 안에서 30분에 한 번만 — 새로고침해도 도배되지 않는다.
const AL = { key: "money-alert", seenKey: "money-alert-seen", on: true, seen: {}, btcAbove: null, lastScan: 0 };
window.__al = AL;

    // ── 5. 숫자 롤링 — 자릿수만큼 0~9 기둥을 세우고 바뀐 자리만 굴린다 ──
const ODO_DIGITS = "0123456789".split("");
    // 기둥은 0~9 두 바퀴(20칸) — 어떤 자리에서 어떤 숫자로 넘어가도 빈 칸이 절대 생기지 않는다.
const ODO_STRIP = ODO_DIGITS.concat(ODO_DIGITS);

    // ── v12 — 홈 인사이트 스트립: 06:20 아침 브리핑 · 09:02 젠포트 매매 예정 ──
    //   notes.json(570KB)은 첫 화면을 막지 않게 data.json 뒤에 따로 받는다.
    //   카드를 누르면 근거 원문이 시트로 열린다 — 원문은 모두 escHtml / formatNoteFull로만 망는다.
const INS = { sig: "", open: false, notesBusy: false };
window.__ins = INS;

    // 20칸 기둥 기준 1칸 = 5% — Windows 125%·150% 배율에서도 누적 오차 없이 정확히 맞는다.
const odoPos = idx => -(idx * 5) + "%";

    // 다시 그려진 노드(보유 줄)에서도 굴러가도록 — 이전 값에서 지금 값으로.
    // ── 6. 상세 시트 캔들차트 (1분 · 일봉 · 주봉) ──────────────────
const CS = {
tf: "min",
min: {},          // code → { bars:[[hhmm,o,h,l,c,v]], prevClose, at }
candle: {},       // code → { day:[[d,o,h,l,c,v]], week:[…], prevClose, at }
loading: {},
hover: null,      // 0~1 — 다시 그려도 짚은 자리를 기억한다
drag: false,
geo: null,
us: false,        // 지금 시트가 미국 종목인가(달러 표기·ET 축)
};
window.__cs = CS;
const CS_W = 1000, CS_H = 300, CS_PT = 8, CS_PB = 196, CS_VT = 226, CS_VB = 282;
const CS_MA_N = [5, 20, 60];

    // ── 보조지표 설정 · 창(줌) 상태 ────────────────────────────────
    //   CS.ind  : 무엇을 겹쳐 그릴지 (MA 는 기본, 볼린저·RSI 는 켤 때만)
    //   CS.wins : 주기별로 보고 있는 구간(0~1). 1분봉이 늘어나도 오른쪽 끝을 고정한다.
if (!CS.ind) CS.ind = { ma: true, bb: false, rsi: false, macd: false, vp: false };
if (!CS.wins) CS.wins = { min: { from: 0, to: 1 }, day: { from: 0, to: 1 }, week: { from: 0, to: 1 } };
window.__csInd = CS.ind;
window.__csWins = CS.wins;
const CS_BB = { n: 20, k: 2 };
const CS_RSI_N = 14;

    // MACD(12,26,9) — 선·시그널·히스토그램. 트레이딩뷰 기본값과 같다.
const CS_MACD = { f: 12, s: 26, sg: 9 };

const csDayKey = v => String(v || "").replace(/[^0-9]/g, "").slice(0, 8);

(function toTopInit() {
const btn = document.getElementById("toTop");
if (!btn) return;
let raf = 0;
const paint = () => {
raf = 0;
const on = window.scrollY > 900;
if (btn.hidden === on) btn.hidden = !on;
};
window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(paint); }, { passive: true });
paint();
})();

    // ── ③ 일중 고저 게이지 — 새 값으로 스르륵 이동(left 0.55s)
const GRM = new Map();

    // ── ④ 탭·기간을 바꿀 때만 카드가 28ms 시차로 떠오른다
const STG = { want: false, t: 0 };

    // ── ⑤ 주도주 순위 변동 뱃지 — 같은 날 이전 스냅샷과만 비교한다
    //    (탭 첫 방문이나 날이 바뀌면 비교 기준이 없으니 뱃지를 다는 대신 조용히 새 기준을 저장)
const LDS = { key: "money.leaders.v1", mem: {}, growAt: 0 };

    // ══════════════════════════════════════════════════════════════
    //  v9 Ultimate — 시장 히트맵 · X-Ray · 커맨드 팔레트 · 프라이버시 · 내 목표가
    // ══════════════════════════════════════════════════════════════

    // ── ① 프라이버시 — 금액만 ••••, 등락률·차트·비중은 그대로 ──────────
    //  마스킹은 '원'·'$'가 붙은 금액에만 건다. 주가(단위가 따로 붙는 .h-cur)와
    //  비율(%)·차트 축은 건드리지 않는다 — 가린 화면에서도 판단은 계속 되어야 한다.
const PRIV = { key: MC.PV_KEY, masked: [], obs: null, busy: false };
    //  쉼표가 들어간 숫자(6,231,303)와 원/달러가 붙은 숫자만 금액으로 본다.
    //  종목코드(264850)·비율(2.52%)·날짜(12/11)에는 쉼표가 없어 걸리지 않는다.
const PRIV_RE = /\$\s?\d[\d,]*(?:\.\d+)?|\d{1,3}(?:,\d{3})+(?:\.\d+)?\s*(?:원|달러)?|\d+(?:\.\d+)?\s*(?:원|달러)/g;
const PRIV_SKIP = "svg,script,style,input,textarea,select,.odo,.priv-dots,#liveStrip,.fx-pop,"
+ ".cs-yax,.cs-tip,.cs-ohlc,.cs-legend,.cs-xax,.cs-52,.lead-px,.lead-pct,.h-cur,.h-usd,"
+ ".sh-px,.tm-cell .w,.wl-px,.ua-in,.pal,.h-scale,.h-tgt,.h-vol,.sh-budget .v";

    // ── ② 시장 히트맵 — 시총 비례 트리맵(코스피·코스닥·미국) ─────────────
const MKTH = { market: "kospi", data: null, at: 0, busy: false };
window.__mkth = MKTH;

    // ── ③ 포트폴리오 X-Ray — 집중도 · 자산군 · 오늘 기여도 · What-If ─────
const XR = { whatIf: 0, drag: false, wfMode: "all" };
window.__xr = XR;   // 검증용
const XR_CLS = [
{ k: "kr", label: "국내 개별주", color: "#2F3B8F" },
{ k: "etf", label: "미국·글로벌 ETF", color: "#7C6CC4" },
{ k: "gold", label: "금·원자재", color: "#B08A5C" },
{ k: "coin", label: "코인", color: "#2F7D5B" },
{ k: "cash", label: "현금", color: "#A9A29A" },
];
const XR_ETF_RE = /^(TIGER|KODEX|ACE|SOL|PLUS|RISE|HANARO|KBSTAR|ARIRANG|TIMEFOLIO|WOORI|마이다스)\b/;
const XR_GOLD_RE = /금현물|골드|금선물|실버|구리|원유|WTI|천연가스/;

    // ── ④ 커맨드 팔레트 (⌘K / Ctrl+K) ─────────────────────────────────
const PAL = { open: false, idx: 0, items: [], seq: 0, timer: 0, q: "" };
window.__pal = PAL;

document.addEventListener("keydown", (e) => {
const k = (e.key || "").toLowerCase();
if (k === "k" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); PAL.open ? palClose() : palOpen(); return; }
if (e.key === "Escape" && PAL.open) { e.preventDefault(); palClose(); }
});
document.addEventListener("click", (e) => {
if (!PAL.open || !e.target || !e.target.closest) return;
if (e.target.closest("#palVeil")) palClose();
});

    // ── ⑤ 내 목표가·손절가 (localStorage) ──────────────────────────────
const UA = { key: "money.alerts.v1", map: {}, seen: {} };
window.__ua = UA;

    // ── ⑥ 환율 흐름 팝오버 — LIVE 줄 원/달러 칸 ───────────────────────
const FXP = { data: null, at: 0, open: false };

document.addEventListener("click", (e) => {
if (!FXP.open || !e.target || !e.target.closest) return;
if (e.target.closest("#fxPop") || e.target.closest("#lsFxCell")) return;
fxPopHide();
});

    // ═════════════════════════════════════════════════════════════════
    //  v10 Living Terminal — 살아 숨쉬는 인터랙션
    //   ① 전광판  ② 히어로 맥박·핑 닷  ③ 타임랩스 재생  ④ 10호가
    //   ⑤ 커서 스포트라이트·스크롤 리빌 ⑥ 계좌별 워터폴 · 목표가 알림
    //  모두 transform/opacity 위주로 움직이고, 값은 DOM을 새로 만들지 않고 제자리에서 바꾼다(호흡이 끊기지 않게).
    // ═════════════════════════════════════════════════════════════════

    // ── ① 실시간 전광판 — 지수 · 환율 · BTC · 내 보유 · 오늘 주도주 ─────
const TKT = { off: false, sig: "", at: 0 };

    // ── ② 히어로 스파크라인 — 실제 자산 추이(최근 7일). 마지막 점은 지금 총자산 ──
const HP = { total: null, sig: "" };

    // ── ④ 상세 시트 10호가 — 매도(파랑) · 매수(빨강) 잔량과 세력 비율 ─────
const OB = { code: "", data: null, at: 0, busy: false };

    // v4 시작 — 테마 · PWA · 알림 상태를 먼저 세팅한다.
themeStart();
pwaStart();
alStart();
privStart();   // v9 — 금액 가리기 · 내 목표가(이 브라우저 저장값)
uaStart();
tkStart();        // v10 — 전광판(끄기 상태는 이 브라우저에 저장)
revealStart();    // v10 — 스크롤 인섹션 리빌
spotlightStart(); // v10 — PC 포인터 스포트라이트
window.__odoLoop = odoLoop;

startMarketStrip();
loadData();
insStart();      // v12 — 홈 인사이트 스트립(06:20 브리핑 · 09:02 젠포트)
shDragStart();
ptrStart();
    // v64 — 딥 청크(딥 CSS 포함)는 화면에 들어올 때만 받는다(첫 화면 전송량 절감).
    //   '젠포트 패널로 바로 점프'처럼 중간 섹션을 건너뛰는 스크롤에서도 언스타일로 보이지 않게 여기서 받는다.
MC.whenVisible("genportSection", function () { if (!MC.__impl.deep) { try { MC.loadChunk("deep"); } catch (e) { MC.warn("deep reveal", e); } } });
    // v69 — 주도주 카드가 화면에 들어올 때 바로 딥 청크를 받아 순위가 늦게 뜨지 않게 한다(젠포트보다 위 섹션).
MC.whenVisible("leadCard", function () { if (!MC.__impl.deep) { try { MC.loadChunk("deep"); } catch (e) { MC.warn("deep reveal lead", e); } } });
    /* v61: spotBoot·loadDivPlan·wlStart(딥) / ddayStart(복권) / wlToolsStart(작업일지)는
       각 청크가 로드될 때 그 청크 안에서 시작한다. */
    // 탭을 돌아오면 보이는 화면만 한 번 맞춘다(숨은 동안 그리지 않는다).
MC.onVisible(function () {
if (document.hidden || !payload) return;
if (currentMode === "portfolio") renderAll();
else if (currentMode === "journal") renderJournal();
})

    // 창 폭이 바뀌면(폰 회전·창 크기 조절) 차트는 그 폭에 맞춰 다시 그린다 — 가로로 늘어나 보이지 않게.
let _rszTimer = null;
MC.onResize(function () {
clearTimeout(_rszTimer);
_rszTimer = setTimeout(function () {
if (!payload) return;
if (MC.__impl.deep) {
if (currentAcct !== "kiwoom" && currentAcct !== "okx") MC.revealVisible("divCard");
MC.revealVisible("rebalCard");
}
}, 180);
})

    // 탭 딥링크: /Money/#seo, /Money/#notes 로 바로 열 수 있게
MC.registerBoot("deeplink", function () {
var h = (location.hash || "").replace("#", "");
if (h !== "seo" && h !== "notes") return;
var grp = Array.prototype.find.call(document.querySelectorAll(".seg-btn"), function (b) {
return b.textContent.replace(/\s/g, "") === "메모·SEO";
});
setGroup("ops", grp);
var sub = Array.prototype.find.call(document.querySelectorAll("#opsSubNav .pill-btn"), function (b) {
return h === "seo" ? b.textContent.indexOf("SEO") >= 0 : b.textContent.indexOf("메모") >= 0;
});
setMode(h, sub);
}, 0);
  
;
    /* ══════════════════════════════════════════════════════════════
       v14 (2026-12-13) — 전 탭 Living Terminal
         복권 Lotto Lab · 메모 라이브 리더 · SEO 색인 레이더 · 작업일지 24h
       원칙: 기존 마크업은 지우지 않고, 렌더 뒤에 읽거나 덧붙이기만 한다.
         (.wl-entry 는 뮤즈 AI 가 직접 고치는 자리라 CSS 보강 + 읽기만)
       ══════════════════════════════════════════════════════════════ */

const V14 = {
tip: null,
slots: [],
llMode: "rnd",
v15Roll: 0,
v15Pool: null,
noteCount: null,
nrd: { open: false, i: 0 },
smx: { f: "all", lock: -1, rows: [] },
wlPrev: {},
};
window.__v14 = V14;
const v14Motion = () => !document.documentElement.classList.contains("no-motion");

    /* ── 회차 인스펙터 ─────────────────────────────────────────── */
var lotInsRound = null, lotInsType = "";

    /* ── 당첨금 세후 계산기 ──────────────────────────────────── */
    // 복권 당첨금 = 기타소득. 200만원 이하 비과세(2023-01-01부터 5만원→200만원),
    // 3억 이하 22%(소득세 20%+지방세 2%), 3억 초과분 33%.
var LOT_TAX = { mode: "lotto", amounts: { 1: 0, 2: 0, 3: 0 } };
var PEN_MONTHLY = { 1: 7000000, 2: 1000000, bonus: 1000000 };

    // 숫자·등락률·종목/포털 키워드만 골라 색을 입힌다(텍스트만 건드리고 마크업은 안 바꾼다).
const V14_NUM = /([+\-]?\d[\d,]*(?:\.\d+)?\s*%|\$[\d,.]+|[+\-]?\d[\d,]*(?:\.\d+)?\s*원)/g;
const V14_KW = /(코스피|코스닥|나스닥|S&P500|비트코인|이더리움|BTC|OKX|애드센스|네이버|구글|다음|SEO|색인|키움|젠포트|이랜시스|삼현)/g;

const V14_CAT = [
["publish", "신규 발행", "c-publish", "var(--live)"],
["improve", "수정·개선", "c-improve", "var(--accent)"],
["seo", "SEO·점검", "c-seo", "var(--warn)"],
];

    /* ══════════════════════════════════════════════════════════════
       5. 탭 전환 — 페이드인 + 탭별 진입 모션
       ══════════════════════════════════════════════════════════════ */

function v14Mode(mode) {
const m = document.getElementById(mode + "View");
if (m) {
m.classList.remove("is-tabin");
void m.offsetWidth;
m.classList.add("is-tabin");
}
if (mode === "seo") { smxRender(); setTimeout(seoGaugeAnim, 60); }
else if (mode === "worklog") { wlOpsSync(); if (typeof wlBuildBars === "function") wlBuildBars(); }
else if (mode === "lottery") { llRefresh(); }
else if (mode === "notes") { v14NotesAfter(); }
if (window.revealSweep) setTimeout(window.revealSweep, 120);
}

    // 기존 함수는 건드리지 않고, 끝난 뒤에 v14 화면만 덧붙인다.
const v14BaseSetMode = setMode;
setMode = function (mode, btn) {
const r = v14BaseSetMode.apply(this, arguments);
try { v14Mode(mode); } catch (e) { MC.warn("v14 탭 모션 실패:", mode, e); }
return r;
};
const v14BaseRenderNotes = renderNotes;
renderNotes = function () {
const r = v14BaseRenderNotes.apply(this, arguments);
try { v14NotesAfter(); } catch (e) { MC.warn("v14 메모 하이라이트 실패:", e); }
return r;
};
const v14BaseRenderLottery = renderLottery;
renderLottery = function () {
const r = v14BaseRenderLottery.apply(this, arguments);
try { llRefresh(); llBindPickRows(); } catch (e) { MC.warn("v14 복권 랩 실패:", e); }
return r;
};
const v14BaseRenderSeo = renderSeo;
renderSeo = function () {
const r = v14BaseRenderSeo.apply(this, arguments);
try { smxRender(); smxBind(); } catch (e) { MC.warn("v14 색인 레이더 실패:", e); }
return r;
};
const v14BaseWlApply = wlApplyFilters;
wlApplyFilters = function () {
const r = v14BaseWlApply.apply(this, arguments);
try { wlOpsSync(); } catch (e) { MC.warn("v14 작업일지 리본 실패:", e); }
return r;
};
const v14BaseWlPick = wlPickDate;
wlPickDate = function () {
const r = v14BaseWlPick.apply(this, arguments);
try { wlOpsSync(); } catch (e) { MC.warn("v14 작업일지 날짜 실패:", e); }
return r;
};
const v14BaseLotHeatPick = lotHeatPick;
lotHeatPick = function (n) {
const r = v14BaseLotHeatPick.apply(this, arguments);
try { if (lotType === "lotto") llToggle(Number(n)); } catch (e) { MC.warn("v14 히트맵 슬롯 실패:", e); }
return r;
};

    /* ── 첫 화면 준비 ─────────────────────────────────────────── */
    /* v61: lfBind · wlOpsStart · smxBind · llPaint · v14Inp 리스너는 각 탭 청크가 로드될 때 연결한다 */
  
;
    /* ══════════════════════════════════════════════════════════════
       v17 (2026-12-14) — 51개 UI/UX · 실전 기능
         A. 공용 코어 · 모바일 독 · 제스처 · 인터랙션 (1~25)
       원칙: 기존 함수는 감싸기만 하고, 새 화면은 뒤에 덧붙인다.
       ══════════════════════════════════════════════════════════════ */
(function () {
      "use strict";
const V17 = window.V17 || (window.V17 = {});

      /* ── 공용 도구 ─────────────────────────────────────────── */
V17.el = (tag, cls, html) => {
const el = document.createElement(tag);
if (cls) el.className = cls;
if (html != null) el.innerHTML = html;
return el;
};
V17.won = v => Math.round(Number(v) || 0).toLocaleString() + "원";
V17.wonShort = v => {
const n = Number(v) || 0, a = Math.abs(n);
if (a >= 100000000) return (n / 100000000).toFixed(2) + "억";
if (a >= 10000) return Math.round(n / 10000).toLocaleString() + "만";
return Math.round(n).toLocaleString();
};
V17.pct = (v, d) => (Number(v) > 0 ? "+" : "") + Number(v || 0).toFixed(d == null ? 2 : d) + "%";
V17.cls = v => Number(v) > 0 ? "c-up" : Number(v) < 0 ? "c-down" : "c-flat";
V17.esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
V17.motion = () => !document.documentElement.classList.contains("no-motion")
&& !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
V17.store = {
get(k, d) { try { const v = MC.store.get(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
set(k, v) { try { MC.store.set(k, JSON.stringify(v)); } catch (e) { MC.warn("money-app.js:1199 v14Mode", e); } },
};
V17.today = () => {
const d = new Date();
return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
};
V17.uline = null;
V17.section = (id, title, kicker, meta) => {
const s = V17.el("section", "panel v17");
if (id) s.id = id;
s.innerHTML = `<div class="sec-head"><span class="sec-title">${title}${kicker ? `<span class="sec-title-k"> ${kicker}</span>` : ""}</span>`
+ `<span class="sec-meta" id="${id}Meta">${meta || ""}</span></div>`;
return s;
};
V17.reveal = el => { if (el && el.classList) el.classList.add("is-in"); return el; };
V17.after = (ref, node) => {
if (ref && ref.parentElement && node) ref.parentElement.insertBefore(node, ref.nextSibling);
V17.reveal(node);
return node;
};
      /* 숫자 카운트업 — 값이 바뀔 때만 짧게 굴린다 */
V17.mem = V17.mem || {};
V17.count = (el, to, fmt, ms) => {
if (!el) return;
const end = Number(to) || 0;
const key = el.getAttribute && el.getAttribute("data-ck");
let from = el.__v17c;
if (from == null) from = key ? (V17.mem[key] == null ? 0 : Number(V17.mem[key])) : 0;
if (key) V17.mem[key] = end;
el.__v17c = end;
const f = fmt || (v => Math.round(v).toLocaleString());
if (from === end || !V17.motion()) { el.textContent = f(end); return; }
if (el.__v17raf) cancelAnimationFrame(el.__v17raf);
const t0 = performance.now(), dur = ms || 420;
const step = t => {
const k = Math.min(1, (t - t0) / dur);
const e = 1 - Math.pow(1 - k, 3);
el.textContent = f(from + (end - from) * e);
if (k < 1) el.__v17raf = requestAnimationFrame(step);
};
el.__v17raf = requestAnimationFrame(step);
};
V17.json = async url => {
try { const r = await MC.apiFetch(url, { cache: "no-store" }); return r.ok ? await r.json() : null; } catch (e) { return null; }
};
V17.copy = async txt => {
try {
if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(txt); return true; }
} catch (e) { MC.warn("money-app.js:1247 v14Mode", e); }
try {
const ta = document.createElement("textarea");
ta.value = txt; ta.setAttribute("readonly", "");
ta.style.cssText = "position:fixed;top:-1000px;left:-1000px;opacity:0";
document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, txt.length);
const ok = document.execCommand("copy");
ta.remove(); return ok;
} catch (e) { return false; }
};
V17.empty = (title, sub) => `<div class="v17-empty">`
+ `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`
+ `<rect x="8" y="12" width="32" height="26" rx="4"/><path d="M8 20h32M16 28h8M16 33h14"/>`
+ `<circle cx="34" cy="30" r="7" fill="var(--surface)"/><path d="M31.5 30l1.8 1.8L37 28"/></svg>`
+ `<div><div class="t">${title}</div>${sub ? `<div class="s">${sub}</div>` : ""}</div></div>`;

      /* ── 1 — 모바일 하단 플로팅 독 ─────────────────────────── */
const DOCK = [
["portfolio", "자산", "M3 11.5 12 4l9 7.5M5.8 10.4V20h12.4v-9.6"],
["journal", "매매일지", "M4 5.5h16M4 12h16M4 18.5h10"],
["lottery", "복권", "M12 3.5c3 2.2 4.6 5 4.6 8.5 0 3.4-2 6.2-4.6 8.5-2.6-2.3-4.6-5.1-4.6-8.5 0-3.5 1.6-6.3 4.6-8.5zM12 8v8"],
["notes", "메모·SEO", "M6 4.5h12v15H6zM9 9h6M9 12.5h6M9 16h3.5"],
["worklog", "작업일지", "M5 6.5h14v13H5zM8 4v4M16 4v4M5 11h14M9 14.5h2M14 14.5h1"],
];
function dockBuild() {
if (document.getElementById("v17Dock")) return;
const d = V17.el("nav", "v17-dock");
d.id = "v17Dock";
d.setAttribute("aria-label", "빠른 탭 이동");
d.innerHTML = DOCK.map(([k, lab, p]) => `<button type="button" data-v17tab="${k}" aria-label="${lab}">`
+ `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg>`
+ `<span class="v17-dock-lab">${lab}</span></button>`).join("");
document.body.appendChild(d);
d.addEventListener("click", e => {
const b = e.target.closest("[data-v17tab]");
if (!b) return;
dockGo(b.getAttribute("data-v17tab"));
});
dockSync();
}
function segBtnOf(txt) {
return [...document.querySelectorAll(".seg-nav .seg-btn")].find(b => b.textContent.replace(/\s/g, "").indexOf(txt) >= 0);
}
function dockGo(k) {
V17.haptic();
if (k === "portfolio") { setGroup("invest", segBtnOf("투자")); }
else if (k === "journal") {
setGroup("invest", segBtnOf("투자"));
const b = document.querySelectorAll("#investSubNav .pill-btn")[1];
if (b) setMode("journal", b);
} else if (k === "lottery") setGroup("lottery", segBtnOf("복권"));
else if (k === "notes") {
setGroup("ops", segBtnOf("메모"));
const b = document.querySelectorAll("#opsSubNav .pill-btn")[0];
if (b) setMode("notes", b);
} else if (k === "worklog") setGroup("worklog", segBtnOf("작업일지"));
window.scrollTo({ top: 0, behavior: V17.motion() ? "smooth" : "auto" });
}
function dockSync() {
const d = document.getElementById("v17Dock");
if (!d) return;
const cur = (typeof currentMode === "string") ? currentMode : "portfolio";
const key = cur === "portfolio" ? "portfolio" : cur === "journal" ? "journal" : cur === "lottery" ? "lottery"
: cur === "worklog" ? "worklog" : "notes";
d.querySelectorAll("button").forEach(b => {
const on = b.getAttribute("data-v17tab") === key;
b.classList.toggle("is-on", on);
b.setAttribute("aria-current", on ? "page" : "false");
});
const live = d.querySelector('[data-v17tab="portfolio"]');
if (live) live.classList.toggle("is-live", !!(window.__qt && QT.lastOk && Date.now() - QT.lastOk < 60000));
}
V17.dockSync = dockSync;
V17.ulineFor = null;

      /* ── 2 — 햅틱 피드백 ──────────────────────────────────── */
V17.hapticMs = Number(V17.store.get("money.v17.haptic", 8)) || 8;
V17.haptic = (ms) => {
if (!navigator.vibrate || V17.hapticMs <= 0) return;
try { navigator.vibrate(Math.max(1, ms || V17.hapticMs)); } catch (e) { MC.warn("money-app.js:1326 dockSync", e); }
};
function hapticBind() {
if (window.matchMedia && !window.matchMedia("(pointer: coarse)").matches) return;
document.addEventListener("pointerdown", e => {
const t = e.target && e.target.closest ? e.target.closest("button, [role=button], .v17-chip, .v17-pick, .pill-btn, .v17-tab, .hold-sort-btn") : null;
if (!t || t.disabled) return;
V17.haptic();
}, { passive: true });
}

      /* ── 3 — 모바일 시트 스와이프 다운 닫기 ────────────────── */
function swipeClose(el, closer) {
if (!el || el.querySelector(".v17-grab")) return;
const g = V17.el("div", "v17-grab");
g.setAttribute("aria-hidden", "true");
el.appendChild(g);
let y0 = null, dy = 0, dragging = false;
const down = e => {
if (window.innerWidth > 768) return;
y0 = e.clientY; dy = 0; dragging = true;
el.classList.add("v17-dragging");
try { g.setPointerCapture(e.pointerId); } catch (err) { MC.warn("money-app.js:1348 swipeClose", err); }
};
const move = e => {
if (!dragging) return;
dy = Math.max(0, e.clientY - y0);
el.style.transform = `translateY(${dy}px)`;
if (dy > 4) e.preventDefault();
};
const up = () => {
if (!dragging) return;
dragging = false;
el.classList.remove("v17-dragging");
if (dy > 96) {
el.style.transform = "";
V17.haptic(12);
if (typeof closer === "function") closer();
} else {
el.style.transform = "";
}
y0 = null;
};
g.addEventListener("pointerdown", down, { passive: true });
g.addEventListener("pointermove", move, { passive: false });
g.addEventListener("pointerup", up);
g.addEventListener("pointercancel", up);
}

      /* ── 5 — 보유 종목 스파크라인 강화(면 채우기) ──────────── */
let sparkSeq = 0;
function sparkUpgrade() {
if (typeof qtSparkSvg !== "function" || qtSparkSvg.__v17) return;
const base = qtSparkSvg;
const fn = function (ch) {
const html = base.apply(this, arguments);
if (!html || html.indexOf("is-empty") >= 0) return html;
          // 기존 polyline 좌표를 그대로 읽어 면을 채운다 — 숫자는 새로 만들지 않는다.
const pm = html.match(/<polyline[^>]*points="([^"]+)"/);
if (!pm) return html;
const stroke = (html.match(/<polyline[^>]*stroke="([^"]+)"/) || [null, "var(--up)"])[1];
const id = "v17sg" + (++sparkSeq);
const area = `<polygon fill="url(#${id})" points="0,24 ${pm[1]} 100,24"/>`;
const defs = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">`
+ `<stop offset="0%" stop-color="${stroke}" stop-opacity="0.18"/><stop offset="100%" stop-color="${stroke}" stop-opacity="0"/></linearGradient></defs>`;
return html.replace("<svg class=\"h-spark\"", "<svg class=\"h-spark v17-spark\"")
.replace(/(<svg[^>]*>)/, "$1" + defs).replace("<polyline", area + "<polyline");
};
fn.__v17 = true;
qtSparkSvg = fn;
}

      /* ── 6 — 스켈레톤 ─────────────────────────────────────── */
V17.skeleton = (n) => {
let out = "";
for (let i = 0; i < (n || 2); i++) out += `<div class="v17-sk-row"><span class="v17-sk"></span><span class="v17-sk"></span><span class="v17-sk"></span></div>`;
return out;
};
function skeletonSeed() {
["kwRows", "isaRows", "tossRows", "miraeRows", "okxRows"].forEach(id => {
const el = document.getElementById(id);
if (el && !el.children.length) el.innerHTML = V17.skeleton(id === "okxRows" ? 1 : 2);
});
}

      /* ── 8 — 표 가로 스크롤 페이드 ────────────────────────── */
function fadeBind(root) {
const scope = root || document;
const sel = 'div[style*="overflow-x:auto"], .scroll-table, .tab-scroll, .table-scroll, .portal-table-wrap';
scope.querySelectorAll(sel).forEach(w => {
if (w.__v17fade) return;
w.__v17fade = true;
w.classList.add("v17-scrollfade");
const upd = () => w.classList.toggle("can-scroll", w.scrollWidth - w.clientWidth - w.scrollLeft > 8);
w.addEventListener("scroll", upd, { passive: true });
if (window.ResizeObserver) new ResizeObserver(upd).observe(w);
setTimeout(upd, 60);
});
}

      /* ── 9 — 테마 크로스페이드 ────────────────────────────── */
function themeFadeWrap() {
if (typeof themeToggle !== "function" || themeToggle.__v17) return;
const base = themeToggle;
const fn = function () {
const root = document.documentElement;
root.classList.add("v17-fade");
const r = base.apply(this, arguments);
setTimeout(() => root.classList.remove("v17-fade"), 300);
return r;
};
fn.__v17 = true;
themeToggle = fn;
}

      /* ── 10 — 툴팁 위치 자동 보정 ─────────────────────────── */
function tipClampWrap() {
if (typeof v14TipShow !== "function" || v14TipShow.__v17) return;
const base = v14TipShow;
const fn = function () {
const r = base.apply(this, arguments);
const t = V17 && document.querySelector(".v14-tip");
if (t) {
const b = t.getBoundingClientRect();
const pad = 10;
let dx = 0, dy = 0;
if (b.right > window.innerWidth - pad) dx = window.innerWidth - pad - b.right;
if (b.left < pad) dx = pad - b.left;
if (b.bottom > window.innerHeight - pad) dy = window.innerHeight - pad - b.bottom;
if (b.top < pad) dy = pad - b.top;
if (dx || dy) {
const cur = t.style.transform || "";
t.style.transform = cur + ` translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
}
}
return r;
};
fn.__v17 = true;
v14TipShow = fn;
}

      /* ── 13 — 상단 전광판 일시정지(터치) ───────────────────── */
function tickerBind() {
const v = document.getElementById("tkView");
if (!v || v.__v17) return;
v.__v17 = true;
v.addEventListener("click", e => {
if (e.target.closest("button, a")) return;
v.classList.toggle("is-hold");
V17.haptic(6);
});
v.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); v.classList.toggle("is-hold"); } });
v.setAttribute("tabindex", "0");
}

      /* ── 16 — 프라이버시: 개별 터치 임시 해제 ─────────────── */
const PEEK = new WeakMap();
function privPeekWrap() {
if (typeof privApply !== "function" || privApply.__v17) return;
const base = privApply;
const fn = function () {
const r = base.apply(this, arguments);
if (typeof PRIV !== "undefined" && Array.isArray(PRIV.masked)) {
PRIV.masked.forEach(n => {
const p = n.parentElement;
if (!p) return;
p.classList.add("v17-peekable");
const arr = PEEK.get(p) || [];
if (arr.indexOf(n) < 0) arr.push(n);
PEEK.set(p, arr);
});
}
return r;
};
fn.__v17 = true;
privApply = fn;
document.addEventListener("click", e => {
if (!privIsOn() || !e.target || !e.target.closest) return;
const p = e.target.closest(".v17-peekable");
if (!p) return;
const nodes = PEEK.get(p) || [];
if (!nodes.length) return;
e.stopPropagation();
nodes.forEach(n => { if (n.__pv != null) n.nodeValue = n.__pv; });
p.classList.add("v17-peek");
V17.haptic(6);
clearTimeout(p.__v17t);
p.__v17t = setTimeout(() => {
p.classList.remove("v17-peek");
try { privApply(); } catch (err) { MC.warn("money-app.js:1515 privPeekWrap", err); }
}, 6000);
}, true);
}

      /* ── 17 — 모바일 헤더 자동 숨김 ───────────────────────── */
function headerHide() {
const root = document.documentElement;
let last = window.scrollY;
window.addEventListener("scroll", () => {
if (window.innerWidth > 640) { root.classList.remove("v17-head-hide"); return; }
const y = window.scrollY;
const d = y - last;
last = y;
if (y < 90) { root.classList.remove("v17-head-hide"); return; }
if (d > 10) root.classList.add("v17-head-hide");
else if (d < -10) root.classList.remove("v17-head-hide");
}, { passive: true });
document.addEventListener("click", e => {
if (e.target.closest && e.target.closest("#palVeil, #stockSheet, #insSheet")) root.classList.remove("v17-head-hide");
});
}

      /* ── 18 — 오프라인 · 재연결 5초 동기화 ────────────────── */
function netWatch() {
const pill = V17.el("div", "v17-netpill");
let t = null;
const paint = (on, txt) => {
let el = document.getElementById("v17NetPill");
if (!el) { el = pill; el.id = "v17NetPill"; el.setAttribute("role", "status"); document.body.appendChild(el); }
el.innerHTML = `<i></i><span>${txt}</span>`;
el.className = "v17-netpill " + (on ? "is-on" : "is-off");
};
const hide = () => { const el = document.getElementById("v17NetPill"); if (el) el.remove(); };
window.addEventListener("offline", () => {
paint(false, "오프라인 · 마지막 데이터로 보는 중");
if (typeof toast === "function") toast("인터넷 연결 끊김", "저장된 마지막 데이터를 그대로 보여 줍니다. 연결되면 자동으로 다시 맞춥니다.", "near", 5200);
});
window.addEventListener("online", () => {
let n = 5;
paint(true, `${n}초 뒤 동기화`);
if (typeof toast === "function") toast("다시 연결됨", "5초 뒤 최신 데이터로 동기화합니다.", "info", 4000);
MC.offTimer(t);
t = MC.every("onlineCountdown", 1000, () => {
n -= 1;
if (n <= 0) {
MC.offTimer(t);
hide();
try { loadData(); } catch (e) { MC.warn("money-app.js:1563 netWatch", e); }
if (typeof toast === "function") toast("동기화 완료", "최신 자산·체결 데이터를 다시 읽었습니다.", "hit", 3200);
} else paint(true, `${n}초 뒤 동기화`);
}, 1000);
});
if (!navigator.onLine) paint(false, "오프라인 · 마지막 데이터로 보는 중");
}

      /* ── 21 — 슬라이딩 언더라인 ───────────────────────────── */
V17.ulineFor = ulineFor;
function ulineFor(host) {
if (!host || host.__v17u) return;
host.__v17u = true;
host.classList.add("v17-uline-host");
const bar = V17.el("i", "v17-uline");
host.appendChild(bar);
const move = () => {
const on = host.querySelector(".pill-btn.active, .hv-btn.is-on, .v17-tab.is-on, [aria-selected='true']");
if (!on) { bar.style.width = "0px"; return; }
const hb = host.getBoundingClientRect(), b = on.getBoundingClientRect();
bar.style.width = Math.max(0, b.width - 12) + "px";
bar.style.transform = `translateX(${(b.left - hb.left + 6).toFixed(1)}px)`;
};
host.addEventListener("click", () => setTimeout(move, 30));
if (window.ResizeObserver) new ResizeObserver(move).observe(host);
document.addEventListener("v17:sync", () => setTimeout(move, 30));
setTimeout(move, 80);
}

      /* ── 24 — 캡처 클린 뷰 ────────────────────────────────── */
function cleanView() {
const btn = V17.el("button", "icon-btn v17-hide-clean");
btn.id = "v17CleanBtn";
btn.type = "button";
btn.title = "클린 뷰 (캡처용)";
btn.setAttribute("aria-label", "클린 뷰 켜기");
btn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><path d="M9 12h6"/></svg>`;
const host = document.querySelector(".topbar-right");
const anchor = document.getElementById("privBtn");
if (host) host.insertBefore(btn, anchor || host.firstChild);
const toggle = () => {
const on = !document.documentElement.classList.contains("v17-clean");
document.documentElement.classList.toggle("v17-clean", on);
btn.title = on ? "클린 뷰 끄기" : "클린 뷰 (캡처용)";
if (on && typeof toast === "function") toast("클린 뷰", "헤더·탭·독을 숨겼습니다. 화면을 캡처해 공유하세요. (Esc 로 복귀)", "info", 4200);
V17.haptic();
};
btn.addEventListener("click", toggle);
V17.cleanToggle = toggle;
}

      /* ── 25 — 키보드 단축키 · ? 안내 ───────────────────────── */
function helpPop() {
const d = V17.el("div", "v17-help");
d.id = "v17Help";
d.hidden = true;
d.innerHTML = `<div class="v17-help-card" role="dialog" aria-modal="true" aria-labelledby="v17HelpT">
          <div class="v17-modal-h"><div><b id="v17HelpT">단축키</b><div class="v17-note u-margin-top-3px" >PC에서 마우스 없이도 화면을 넘길 수 있습니다.</div></div>
            <button class="x" type="button" data-help-close aria-label="닫기">✕</button></div>
          <div class="v17-help-row"><span>종목 · 메뉴 검색</span><span class="v17-kbd">⌘K / Ctrl K</span></div>
          <div class="v17-help-row"><span>자산 현황</span><span class="v17-kbd">1</span></div>
          <div class="v17-help-row"><span>매매일지</span><span class="v17-kbd">2</span></div>
          <div class="v17-help-row"><span>복권</span><span class="v17-kbd">3</span></div>
          <div class="v17-help-row"><span>메모 · SEO</span><span class="v17-kbd">4</span></div>
          <div class="v17-help-row"><span>방글이 작업일지</span><span class="v17-kbd">5</span></div>
          <div class="v17-help-row"><span>시트 · 팔레트 닫기</span><span class="v17-kbd">Esc</span></div>
          <div class="v17-help-row"><span>클린 뷰 (캡처)</span><span class="v17-kbd">C</span></div>
          <div class="v17-help-row"><span>이 안내</span><span class="v17-kbd">?</span></div>
          <div class="v17-help-row"><span>터치 진동 세기</span><span><button class="v17-btn" type="button" data-haptic-cycle>보통</button></span></div>
        </div>`;
document.body.appendChild(d);
const close = () => { d.hidden = true; };
d.addEventListener("click", e => {
if (e.target === d || e.target.closest("[data-help-close]")) close();
const h = e.target.closest("[data-haptic-cycle]");
if (h) {
const seq = [8, 14, 0];      // 보통 · 강하게 · 끔
const i = (seq.indexOf(V17.hapticMs) + 1) % seq.length;
V17.hapticMs = seq[i];
V17.store.set("money.v17.haptic", V17.hapticMs);
h.textContent = V17.hapticMs === 0 ? "끔" : V17.hapticMs >= 12 ? "강하게" : "보통";
V17.haptic(16);
}
});
V17.helpOpen = () => { d.hidden = false; };
V17.helpClose = close;
}
function keys() {
document.addEventListener("keydown", e => {
const tag = (e.target && e.target.tagName || "").toLowerCase();
const typing = tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable);
const help = document.getElementById("v17Help");
if (e.key === "Escape") {
if (help && !help.hidden) { V17.helpClose(); return; }
if (document.documentElement.classList.contains("v17-clean")) { V17.cleanToggle(); return; }
const modal = document.querySelector(".v17-modal:not([hidden])");
if (modal) { modal.hidden = true; return; }
const pop = document.getElementById("v17NewsPop");
if (pop) { pop.remove(); return; }
return;
}
if (typing) return;
if (e.key === "?") { e.preventDefault(); V17.helpOpen(); return; }
if (e.key === "c" || e.key === "C") { if (e.metaKey || e.ctrlKey || e.altKey) return; V17.cleanToggle(); return; }
if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
e.preventDefault();
if (typeof palOpen === "function") palOpen();
else document.getElementById("cmdBtn") && document.getElementById("cmdBtn").click();
return;
}
if (e.metaKey || e.ctrlKey || e.altKey) return;
if (["1", "2", "3", "4", "5"].indexOf(e.key) >= 0) {
e.preventDefault();
dockGo(["portfolio", "journal", "lottery", "notes", "worklog"][Number(e.key) - 1]);
}
});
}

      /* ── 22 — 캘린더 주말·공휴일 표시 ─────────────────────── */
const FIXED_HOLIDAYS = ["01-01", "03-01", "05-05", "06-06", "08-15", "10-03", "10-09", "12-25"];
function calMark() {
const grid = document.getElementById("jCalGrid");
const titleEl = document.getElementById("jCalTitle");
if (!grid || !titleEl) return;
const tm = String(titleEl.textContent || "").match(/(\d{4})\D+(\d{1,2})/);
if (!tm) return;
const y = +tm[1], mo = +tm[2];
let day = 0;
[...grid.querySelectorAll(".jcal-cell")].forEach(c => {
const nEl = c.querySelector(".jcal-d");
if (!nEl) return;
day++;
const wd = new Date(y, mo - 1, day).getDay();
c.classList.toggle("sun", wd === 0);
c.classList.toggle("sat", wd === 6);
c.classList.toggle("hol", FIXED_HOLIDAYS.indexOf(String(mo).padStart(2, "0") + "-" + String(day).padStart(2, "0")) >= 0);
});
}

      /* ── 23 — 말줄임 + 툴팁 ───────────────────────────────── */
function ellipBind(root) {
(root || document).querySelectorAll(".h-name, .v17-ellip, .v17-feed-name .nm, .v17-rb-nm b").forEach(el => {
if (!el.scrollWidth || el.scrollWidth <= el.clientWidth + 1) return;
if (!el.title) el.title = el.textContent.trim();
});
}

      /* ── 14 — 빈 화면 가이드 ──────────────────────────────── */
function emptyUpgrade() {
        // 미래에셋 빈 카드는 renderAll 이 최종 모양(v17-empty)으로 직접 그린다.
        // 여기서 한 번 더 갈아 끼우면 5초 틱마다 카드 높이가 62px 씩 바뀌어 화면이 들썩인다.
document.querySelectorAll(".empty-note").forEach(el => {
if (el.__v17e || el.classList.contains("v17-notecard") || el.textContent.trim().length < 4) return;
el.__v17e = true;
el.classList.add("v17-notecard");
});
}

      /* ── 공용: 렌더 뒤 한 번에 정리 ────────────────────────── */
let afterT = null, afterN = 0;
V17.afterRender = function () {
afterN++;
clearTimeout(afterT);
afterT = setTimeout(() => {
try { document.querySelectorAll(".panel.v17:not(.is-in)").forEach(V17.reveal); } catch (e) { MC.warn("money-app.js:1727 emptyUpgrade", e); }
try { document.querySelectorAll(".v17 #v17DockMeta, .panel.v17 .sec-meta").forEach(m => { if (!m.textContent.trim() || m.textContent.trim() === "—") m.style.display = "none"; else m.style.display = ""; }); } catch (e) { MC.warn("money-app.js:1728 emptyUpgrade", e); }
try { ellipBind(); } catch (e) { MC.warn("money-app.js:1729 emptyUpgrade", e); }
try { calMark(); } catch (e) { MC.warn("money-app.js:1730 emptyUpgrade", e); }
try { emptyUpgrade(); } catch (e) { MC.warn("money-app.js:1731 emptyUpgrade", e); }
try { fadeBind(); } catch (e) { MC.warn("money-app.js:1732 emptyUpgrade", e); }
try { [document.getElementById("investSubNav"), document.getElementById("opsSubNav"),
document.querySelector(".smx-filter")].forEach(ulineFor); } catch (e) { MC.warn("money-app.js:1734 emptyUpgrade", e); }
try { if (V17.paintTargets) V17.paintTargets(); } catch (e) { MC.warn("money-app.js:1735 emptyUpgrade", e); }
try { if (V17.diagRefresh) V17.diagRefresh(); } catch (e) { MC.warn("money-app.js:1736 emptyUpgrade", e); }
try { if (V17.tradeFeedRender) V17.tradeFeedRender(); } catch (e) { MC.warn("money-app.js:1737 emptyUpgrade", e); }
try { if (V17.rebalRender) V17.rebalRender(); } catch (e) { MC.warn("money-app.js:1738 emptyUpgrade", e); }
try { if (V17.newsBadges) V17.newsBadges(); } catch (e) { MC.warn("money-app.js:1739 emptyUpgrade", e); }
try { if (V17.genportCopy) V17.genportCopy(); } catch (e) { MC.warn("money-app.js:1740 emptyUpgrade", e); }
try { if (V17.dividendPanels) V17.dividendPanels(); } catch (e) { MC.warn("money-app.js:1741 emptyUpgrade", e); }
try { if (V17.noteFilters) V17.noteFilters(); } catch (e) { MC.warn("money-app.js:1742 emptyUpgrade", e); }
try { dockSync(); } catch (e) { MC.warn("money-app.js:1743 emptyUpgrade", e); }
document.dispatchEvent(new Event("v17:sync"));
}, 90);
};

      /* ── 초기화 ───────────────────────────────────────────── */
let started = false;
function bootV17A() {
if (started) return;
started = true;
dockBuild();
hapticBind();
headerHide();
netWatch();
cleanView();
helpPop();
keys();
sparkUpgrade();
themeFadeWrap();
tipClampWrap();
tickerBind();
privPeekWrap();
skeletonSeed();
fadeBind();
calMark();
        // 시트 스와이프 다운
swipeClose(document.getElementById("stockSheet"), () => { if (typeof closeStockSheet === "function") closeStockSheet(); });
swipeClose(document.getElementById("insSheet"), () => { if (typeof insClose === "function") insClose(); });
        // 탭 그룹 언더라인
[document.getElementById("investSubNav"), document.getElementById("opsSubNav")].forEach(ulineFor);
        // 렌더 뒤 정리 — 기존 renderAll·setMode 를 감싼다
const baseRenderAll = window.renderAll || (typeof renderAll === "function" ? renderAll : null);
if (baseRenderAll && !baseRenderAll.__v17) {
const w = function () {
const r = baseRenderAll.apply(this, arguments);
V17.afterRender();
return r;
};
w.__v17 = true;
renderAll = w;
}
const baseSetMode = setMode;
setMode = function () {
const r = baseSetMode.apply(this, arguments);
try { V17.afterRender(); if (currentMode === "worklog" && V17.museRender) V17.museRender();
if (currentMode === "seo" && V17.seoPanels) V17.seoPanels();
if (currentMode === "notes" && V17.noteFilters) V17.noteFilters();
if (currentMode === "lottery" && V17.lotteryPanels) V17.lotteryPanels();
if (currentMode === "journal" && V17.jcalHook) V17.jcalHook(); } catch (e) { MC.warn("money-app.js:1791 bootV17A", e); }
return r;
};
const baseSetGroup = setGroup;
setGroup = function () {
const r = baseSetGroup.apply(this, arguments);
try { dockSync(); } catch (e) { MC.warn("money-app.js:1797 bootV17A", e); }
return r;
};
V17.afterRender();
}
MC.registerLoad("v17A", bootV17A);
})();

  
;

  
;

  
;
/* ══════════════════════════════════════════════════════════════════
   v18 (2026-12-14) — 심층 UX/UI · 중복 통합
     · 이미 있는 v17 패널을 없애지 않고 '한 카드의 보기'로 모은다.
     · 새로 만드는 화면은 스코어보드·연결 상태 팝오버·진행 바뿐이다.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";
const V = window.V17;
if (!V) return;
const V18 = window.V18 = window.V18 || {};
const $ = (id) => document.getElementById(id);
const esc = V.esc;
const today = () => {
const d = new Date();
return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
};
V18.today = today;

  /* ── 공용: 한 카드의 세그먼트 보기 ─────────────────────────────
     items = [[키, 라벨, pane 엘리먼트], ...] — pane 은 카드 안으로 옮겨진다. */
function seg(host, items, initial) {
const bar = document.createElement("div");
bar.className = "v18-seg";
bar.setAttribute("role", "tablist");
bar.innerHTML = items.map(([k, label]) =>
      `<button class="v18-seg-btn${k === initial ? " is-on" : ""}" type="button" role="tab" data-k="${esc(k)}" aria-selected="${k === initial}">${label}</button>`).join("");
const head = host.querySelector(":scope > .sec-head");
if (head) head.insertAdjacentElement("afterend", bar); else host.prepend(bar);
items.forEach(([k, , el]) => {
el.classList.add("v18-pane");
el.setAttribute("role", "tabpanel");
el.hidden = k !== initial;
if (el.parentElement !== host) host.appendChild(el);
});
const go = (k) => {
if (host.dataset.hub === k) return;
host.dataset.hub = k;
bar.querySelectorAll("[data-k]").forEach(b => {
const on = b.getAttribute("data-k") === k;
b.classList.toggle("is-on", on);
b.setAttribute("aria-selected", String(on));
});
items.forEach(([kk, , el]) => { el.hidden = kk !== k; });
try { if (host.classList.contains("v18-hub--rebal") && k === "toss") renderRebalance(); } catch (e) { MC.warn("money-app.js:1856 seg", e); }
host.dispatchEvent(new CustomEvent("v18:seg", { detail: k }));
};
bar.addEventListener("click", (e) => {
const b = e.target.closest("[data-k]");
if (!b) return;
if (V.haptic) V.haptic(6);
go(b.getAttribute("data-k"));
});
bar.addEventListener("keydown", (e) => {
if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
const btns = [...bar.querySelectorAll("[data-k]")];
const i = btns.indexOf(document.activeElement);
if (i < 0) return;
e.preventDefault();
const n = btns[(i + (e.key === "ArrowRight" ? 1 : btns.length - 1)) % btns.length];
n.focus();
go(n.getAttribute("data-k"));
});
host.dataset.hub = initial;
host.__go = go;
return go;
}

  /* ── 1) 리밸런싱 — '전체' 탭의 큰 카드를 없애고 토스 연금 탭 한 카드로 ── */
function rebalHub() {
const host = $("v17Rebal5");
const rb = $("rebalCard");
if (!host || !rb || host.dataset.hubready) return;
const body = host.querySelector(".v17-body");
if (!body) return;
host.dataset.hubready = "1";
host.classList.add("v18-hub", "v18-hub--rebal");
const t = host.querySelector(".sec-title");
if (t) t.innerHTML = `스마트 자산배분 · 리밸런싱<span class="sec-title-k"> 5계좌 통합 · 토스 연금</span>`;
const h = rb.querySelector(".sec-head");
if (h) h.remove();                       // 제목은 세그먼트가 대신한다
rb.classList.remove("panel", "rb-card"); // 카드 안 카드 방지
const go = seg(host, [["all", "5계좌 통합", body], ["toss", "토스 연금 목표", rb]], "toss");
const sync = () => {
const toss = typeof currentAcct !== "undefined" && currentAcct === "toss";
host.hidden = !toss;
if (toss) { go("toss"); try { renderRebalance(); } catch (e) { MC.warn("money-app.js:1898 rebalHub", e); } }
};
sync();
host.__sync = sync;
    // 계좌 카드 하단의 작은 입구 — 전체 탭에서는 이 한 줄만 남는다.
const acct = $("acctCard");
if (acct && !acct.querySelector(".v18-link-row")) {
const row = document.createElement("div");
row.className = "v18-link-row";
row.innerHTML = `<button class="sec-link" type="button" onclick="V18.toToss()">토스 연금 목표 배분 · 리밸런싱 계산기 ›</button>`;
acct.appendChild(row);
}
}
V18.toToss = function () {
const btn = [...document.querySelectorAll("#acctTabs .pill-btn")].find(b => b.textContent.trim() === "토스 연금");
if (btn) setAcct("toss", btn);
const host = $("v17Rebal5");
if (host) setTimeout(() => host.scrollIntoView({ behavior: V.motion() ? "smooth" : "auto", block: "start" }), 80);
};
function syncRebal() {
const host = $("v17Rebal5");
if (host && host.__sync) host.__sync();
}

  /* ── 2) 복권 — 볼 머신 · 히트맵 · 번호 분석 · 당첨 체커를 한 카드로 ── */
function lotHub() {
if ($("v18LotLab")) return;
const heat = $("lotHeatPanel"), lab = $("lotLabPanel"), ana = $("lotAnaPanel"), chk = $("v17MyNum");
if (!heat || !lab || !ana || !chk) return;
const host = document.createElement("section");
host.className = "panel v18-hub";
host.id = "v18LotLab";
host.innerHTML = `<div class="sec-head"><span class="sec-title">로또 인터랙티브 랩<span class="sec-title-k"> 번호 · 볼 머신 · 히트맵 · 체커</span></span><span class="sec-meta">보기를 바꿔 가며</span></div>`;
heat.insertAdjacentElement("beforebegin", host);
[heat, lab, ana, chk].forEach(el => el.classList.remove("panel"));
seg(host, [["lab", "볼 머신", lab], ["heat", "히트맵", heat], ["ana", "번호 분석", ana], ["chk", "당첨 체커", chk]], "lab");
}

  /* ── 3) 오늘 체결 피드 → 매매일지 '오늘만' 필터로 연결 ───────── */
V18.fillsToday = false;
V18.feedMore = function () {
V18.fillsToday = true;
try { fillsTodayOnly = true; } catch (e) { MC.warn("money-app.js:1940 lotHub", e); }
const b = document.querySelectorAll("#investSubNav .pill-btn")[1];
if (b) setMode("journal", b);
const fb = $("tabFillsBtn");
if (fb) setJTab("fills", fb);
const chip = $("fillsTodayBtn");
if (chip) { chip.classList.add("is-on"); chip.setAttribute("aria-pressed", "true"); }
renderJournal();
setTimeout(() => { const p = $("jFillsPane"); if (p) p.scrollIntoView({ behavior: V.motion() ? "smooth" : "auto", block: "start" }); }, 80);
};
function fillsChip() {
const pane = $("jFillsPane");
if (!pane || $("fillsTodayBtn")) return;
const head = pane.querySelector(".sec-head");
if (!head) return;
const btn = document.createElement("button");
btn.type = "button"; btn.id = "fillsTodayBtn"; btn.className = "pill-btn";
btn.textContent = "오늘만"; btn.setAttribute("aria-pressed", "false");
btn.title = "오늘 체결만 보기 · 투자 탭의 오늘 체결 피드와 같은 데이터";
btn.addEventListener("click", () => {
V18.fillsToday = !V18.fillsToday;
try { fillsTodayOnly = V18.fillsToday; } catch (e) { MC.warn("money-app.js:1961 fillsChip", e); }
btn.classList.toggle("is-on", V18.fillsToday);
btn.setAttribute("aria-pressed", String(V18.fillsToday));
renderJournal();
});
head.appendChild(btn);
}

  /* ── 4) 매매일지 상단 — 5개 펀더멘털 ───────────────────────── */
function jScore() {
const box = $("journalSc");
if (!box || typeof payload === "undefined" || !payload) return;
const map = { all: "all", "키움": "kiwoom", "키움ISA": "isa", "OKX": "okx" };
const acct = map[typeof jSource !== "undefined" ? jSource : "all"] || "all";
const m = computeMetrics(acct, null, null, "all");
const w = winRateOf(acct);
const hold = avgHoldDays(acct);
const g = (k, v) => k === "cagr" ? (v == null ? ["none", "—"] : v >= 15 ? ["good", "우수"] : v >= 5 ? ["ok", "보통"] : v >= 0 ? ["warn", "주의"] : ["bad", "손실"])
: k === "mdd" ? (v >= -10 ? ["good", "안정"] : v >= -20 ? ["warn", "주의"] : ["bad", "위험"])
: k === "win" ? (v == null ? ["none", "—"] : v >= 60 ? ["good", "우수"] : v >= 45 ? ["ok", "보통"] : ["warn", "주의"])
: (v == null ? ["none", "—"] : v >= 1.5 ? ["good", "우수"] : v >= 1 ? ["ok", "보통"] : ["warn", "주의"]);
const cell = (k, label, note, val, cls, sub, grade) =>
      `<div class="sc-cell"><span class="sc-k">${label}<em>${note}</em></span><span class="sc-v ${cls}">${val}</span>`
+ `<span class="sc-s">${sub}</span><span class="sc-badge" data-g="${grade[0]}">${grade[1]}</span></div>`;
box.innerHTML = `<div class="sc-grid sc-grid--5">
      ${cell("cagr", "CAGR", "연환산", m.cagrStr, m.cagrStr.startsWith("-") ? "c-down" : m.cagrStr.startsWith("+") ? "c-up" : "", m.cagrSub, g("cagr", m.cagrPct))}
      ${cell("mdd", "MDD", "최대낙폭", m.mddStr, "c-down", m.mddSub, g("mdd", m.mddPct))}
      ${cell("win", "매도 승률", "", w ? w.rate + "%" : "—", w && w.rate >= 50 ? "c-up" : "", w ? w.wins + "/" + w.n + "종목" : "기록 없음", g("win", w ? w.rate : null))}
      ${cell("pf", "손익비", "PF", m.pfStr, m.pfNum != null && m.pfNum < 1 ? "c-down" : "", m.pfSub, g("pf", m.pfNum))}
      ${cell("hold", "평균 보유일", "", hold.days == null ? "—" : (hold.days < 10 ? (Math.round(hold.days * 10) / 10).toFixed(1) : Math.round(hold.days)) + "일",
        "", hold.sold ? `매도 ${hold.sold}건 FIFO 기준` : "매도 기록 없음", ["none", "참고"])}
    </div>`;
}

  /* ── 5) 연결 상태 — 상단 라이브에서 열고, 하단 중복 표는 없앤다 ── */
function healthBuild() {
if ($("v18HealthPop")) return;
const veil = document.createElement("div");
veil.className = "v18-hp-veil"; veil.id = "v18HpVeil"; veil.hidden = true;
veil.addEventListener("click", V18.healthClose);
const pop = document.createElement("div");
pop.className = "v18-health-pop"; pop.id = "v18HealthPop"; pop.hidden = true;
pop.setAttribute("role", "dialog"); pop.setAttribute("aria-modal", "true"); pop.setAttribute("aria-labelledby", "v18HpTitle");
pop.innerHTML = `<button class="icon-btn v18-hp-close" type="button" aria-label="닫기" onclick="V18.healthClose()">✕</button>
      <h3 id="v18HpTitle">연결 상태</h3>
      <div class="v18-hp-sub">상단 라이브 표시와 같은 값을 한 곳에서 자세히 봅니다 — 시세 중계 Worker · OKX · GitHub Pages 응답속도까지.</div>
      <div class="v17-health" id="v17Health"></div>
      <div class="v18-hp-foot"><span class="v17-note" id="v18HpNote">1분마다 다시 잽니다</span>
        <button class="v17-btn" type="button" onclick="V18.healthRun()">다시 측정</button></div>`;
document.body.append(veil, pop);
}
V18.healthOpen = function () {
healthBuild();
const veil = $("v18HpVeil"), pop = $("v18HealthPop");
const rows = $("v17Health");
if (!rows || !rows.children.length) V18.healthRun();
veil.hidden = false; pop.hidden = false;
pop.focus && pop.focus();
};
V18.healthClose = function () {
const veil = $("v18HpVeil"), pop = $("v18HealthPop");
if (veil) veil.hidden = true;
if (pop) pop.hidden = true;
};
V18.healthRun = function () {
if (window.__v18Health) window.__v18Health();
else {
const note = $("v18HpNote");
if (note) note.textContent = "측정기를 아직 불러오지 못했습니다 — 잠시 뒤 다시 눌러 주세요";
}
};
  // v17 의 헬스 패널에서 측정기(healthRun)를 꺼내 온다.
function healthBindV18() {
healthBuild();
const panel = $("v17System");
const old = $("v17Health");
const slot = $("v18HealthPop");
if (old && slot && !slot.contains(old)) {
slot.querySelector(".v18-hp-sub").insertAdjacentElement("afterend", old);
const sep = panel && panel.querySelector(".v17-sep");
if (sep) sep.remove();
const hb = panel && panel.querySelector('[data-bk="health"]');
if (hb) hb.remove();
const t = panel && panel.querySelector(".sec-title");
if (t) t.innerHTML = `데이터 · 백업<span class="sec-title-k"> JSON · CSV</span>`;
const meta = panel && panel.querySelector(".sec-meta");
if (meta) meta.textContent = "브라우저가 읽은 실제 파일";
}
}

  /* ── 6) 배당 D-Day 달력 — 배당 카드의 다섯 번째 보기로 ────────── */
function divCalSegment() {
const card = $("divCard");
if (!card || $("dvPaneDcal")) return;
const segBar = $("dvSeg");
const calPane = $("dvPaneCal");
if (!segBar || !calPane) return;
const btn = document.createElement("button");
btn.type = "button"; btn.id = "dvTabDcal"; btn.className = "dv-seg-btn";
btn.setAttribute("role", "tab"); btn.setAttribute("aria-controls", "dvPaneDcal"); btn.setAttribute("data-tab", "dcal");
btn.textContent = "일정 달력";
const first = segBar.querySelector('[data-tab="cal"]');
if (first) first.insertAdjacentElement("afterend", btn); else segBar.appendChild(btn);
const pane = document.createElement("div");
pane.className = "dv-pane"; pane.id = "dvPaneDcal"; pane.hidden = true;
pane.setAttribute("role", "tabpanel"); pane.setAttribute("aria-labelledby", "dvTabDcal");
pane.innerHTML = `<div class="v17-row u-justify-content-space-between" >
        <div class="v17-row u-gap-6px" >
          <button class="v17-btn" type="button" data-dv-nav="-1" aria-label="이전 달">‹</button>
          <b id="v17DvMonth" class="u-font-size-13px-min-width-88px-te">—</b>
          <button class="v17-btn" type="button" data-dv-nav="1" aria-label="다음 달">›</button>
        </div>
        <span class="v17-note" id="v17DvSum"></span>
      </div>
      <div class="v17-cal" id="v17DvGrid" role="grid" aria-label="배당 일정 달력"></div>
      <div id="v17DvDay" class="v17-note">배당락·지급일을 날짜별로 봅니다. 날짜를 누르면 그날 일정이 아래에 펼쳐집니다.</div>`;
calPane.insertAdjacentElement("afterend", pane);
if (typeof DIV_PANES !== "undefined" && !DIV_PANES.some(x => x[0] === "dcal")) DIV_PANES.push(["dcal", "dvPaneDcal"]);
btn.addEventListener("click", () => setDivTab("dcal"));
pane.addEventListener("click", (e) => {
const n = e.target.closest("[data-dv-nav]");
if (n && V.dvMonthShift) { V.dvMonthShift(Number(n.getAttribute("data-dv-nav"))); return; }
const d = e.target.closest("[data-dv-day]");
if (d && V.dvDayClick) V.dvDayClick(d.getAttribute("data-dv-day"));
});
    // 종목별 배당 건전성은 '종목 구성' 보기 끝으로 붙인다(별도 카드 제거).
const hold = $("dvPaneHold");
if (hold && !$("v17DvHealth")) {
const head = document.createElement("div");
head.className = "dv-sub-head";
head.innerHTML = `<span class="dv-sub-title">종목별 배당 건전성</span><span class="dv-tag fact">빈도 · 수익률 · 이력</span>`;
const box = document.createElement("div");
box.id = "v17DvHealth";
const anchor = $("divRows") || hold.firstElementChild;
if (anchor) anchor.insertAdjacentElement("afterend", head);
head.insertAdjacentElement("afterend", box);
try { V.dividendPanels && V.dividendPanels(); } catch (e) { MC.warn("money-app.js:2097 divCalSegment", e); }
}
const plan = $("v17DivPlan");
if (plan) plan.remove();
}

  /* ── 7) 메모 — 태그 칩과 라이브 리더를 양방향으로 ─────────────── */
function memoLink() {
if (typeof V.noteFilters !== "function" || V.noteFilters.__v18) return;
const base = V.noteFilters;
const activeTag = () => {
const on = document.querySelector("#v17TagBar .v17-chip.is-on[data-ntag]");
return on ? on.getAttribute("data-ntag") : "";
};
V18.memoTag = activeTag;
if (typeof nrdList === "function" && !nrdList.__v18) {
const baseList = nrdList;
const fn = function () {
const list = baseList.apply(this, arguments);
const tag = activeTag();
if (!tag) return list;
return list.filter(n => [n.title, n.summary, n.full_text].join(" ").indexOf(tag) >= 0);
};
fn.__v18 = true;
nrdList = fn;
}
const paintWrap = function () {
const r = base.apply(this, arguments);
try {
const open = typeof V14 !== "undefined" && V14.nrd && V14.nrd.open;
if (open) {
const list = nrdList();
if (!list.length) noteReaderClose();
else { V14.nrd.i = Math.min(V14.nrd.i, list.length - 1); nrdPaint(0); }
}
markReaderRow();
} catch (e) { MC.warn("money-app.js:2133 memoLink", e); }
return r;
};
paintWrap.__v18 = true;
V.noteFilters = paintWrap;
}
function markReaderRow() {
const rows = document.querySelectorAll("#notesList .note-row[data-nid]");
if (!rows.length) return;
rows.forEach(r => r.classList.remove("v18-cur"));
if (typeof V14 === "undefined" || !V14.nrd || !V14.nrd.open || typeof nrdList !== "function") return;
const n = nrdList()[V14.nrd.i];
if (!n) return;
const row = document.querySelector(`#notesList .note-row[data-nid="${n.id}"]`);
if (!row || row.style.display === "none") return;
row.classList.add("v18-cur");
const r = row.getBoundingClientRect();
if (r.top < 0 || r.bottom > innerHeight) row.scrollIntoView({ block: "nearest", behavior: V.motion() ? "smooth" : "auto" });
}
function memoBind() {
    // nrdPaint 는 리더를 그릴 때마다 불린다 — 그 끝에서 목록의 현재 줄을 표시한다.
if (typeof nrdPaint === "function" && !nrdPaint.__v18) {
const base = nrdPaint;
const fn = function () { const r = base.apply(this, arguments); try { markReaderRow(); } catch (e) { MC.warn("money-app.js:2156 memoBind", e); } return r; };
fn.__v18 = true;
nrdPaint = fn;
}
}

  /* ── 8) 탭별 스크롤 위치 기억 · 읽기 진행 바 ─────────────────── */
const SCROLL_MEM = {};
const navKey = () => (typeof currentGroup !== "undefined" ? currentGroup : "") + ":" + (typeof currentMode !== "undefined" ? currentMode : "");
function navMemory() {
if (typeof setMode === "function" && !setMode.__v18) {
const base = setMode;
const fn = function () {
const before = navKey();
SCROLL_MEM[before] = window.scrollY;
const r = base.apply(this, arguments);
const after = navKey();
if (after !== before) {
const y = SCROLL_MEM[after];
setTimeout(() => window.scrollTo({ top: y == null ? 0 : y, behavior: "auto" }), 30);
}
return r;
};
fn.__v18 = true; setMode = fn;
}
if (typeof setGroup === "function" && !setGroup.__v18) {
const base = setGroup;
const fn = function () {
const before = navKey();
SCROLL_MEM[before] = window.scrollY;
const r = base.apply(this, arguments);
const after = navKey();
setTimeout(() => window.scrollTo({ top: SCROLL_MEM[after] == null ? 0 : SCROLL_MEM[after], behavior: "auto" }), 30);
return r;
};
fn.__v18 = true; setGroup = fn;
}
if (typeof setAcct === "function" && !setAcct.__v18) {
const base = setAcct;
const fn = function () {
const r = base.apply(this, arguments);
try { syncRebal(); } catch (e) { MC.warn("money-app.js:2197 navMemory", e); }
try { renderRiskCard(); } catch (e) { MC.warn("money-app.js:2198 navMemory", e); }
return r;
};
fn.__v18 = true; setAcct = fn;
}
}
function progressBar() {
if ($("v18Prog")) return;
const bar = document.createElement("div");
bar.id = "v18Prog";
bar.setAttribute("aria-hidden", "true");
document.body.appendChild(bar);
let raf = 0;
const paint = () => {
raf = 0;
const h = document.documentElement.scrollHeight - innerHeight;
bar.style.width = h > 40 ? Math.min(100, (scrollY / h) * 100).toFixed(2) + "%" : "0";
};
addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(paint); }, { passive: true });
paint();
}

  /* ── 9) 차트는 하나만 — 기존 자산 추이의 면을 토스식으로 짙게 ───── */
function oneChart() {
const old = $("v17Area");
if (old) old.remove();
    // 기존 차트가 그리는 그라디언트(0.055)를 토스식 면으로 올린다.
const svg = $("chartSvg");
if (!svg) return;
const g = svg.querySelector("#assetG");
if (g && !g.dataset.v18) {
g.dataset.v18 = "1";
g.innerHTML = `<stop offset="0%" stop-color="#2F3B8F" stop-opacity="0.20"/>`
+ `<stop offset="70%" stop-color="#2F3B8F" stop-opacity="0.05"/>`
+ `<stop offset="100%" stop-color="#2F3B8F" stop-opacity="0.01"/>`;
}
}

  /* ── 정리 실행 — 패널은 데이터가 온 뒤에 생기므로 붙는 즉시 잡는다 ── */
let busy = false;
function consolidate() {
if (busy) return;
busy = true;
const step = (fn) => { try { fn(); } catch (e) { MC.warn("v18:", e && e.message); } };
step(rebalHub);
step(lotHub);
step(divCalSegment);
step(healthBindV18);
step(fillsChip);
step(memoLink);
step(memoBind);
step(oneChart);
step(() => {
const box = $("journalSc");
if (box && !box.dataset.done && typeof payload !== "undefined" && payload) { box.dataset.done = "1"; jScore(); }
});
busy = false;
}

  // 화면 위쪽 기준 요소를 붙잡아 두고, 재렌더 뒤 같은 자리에 오도록 스크롤을 되돌린다.
  //   (30초 동기화·시세 갱신이 DOM을 다시 그릴 때 본문이 위아래로 꿀렁이는 것을 막는다)
function anchorNow() {
const el = document.elementFromPoint(Math.round(innerWidth / 2), Math.round(innerHeight * 0.35));
if (!el) return null;
const n = el.closest("[id]");
return n && n.id ? { id: n.id, top: n.getBoundingClientRect().top } : null;
}
function keepScroll() {
if (typeof renderAll !== "function" || renderAll.__v18) return;
const base = renderAll;
const fn = function () {
const a = anchorNow(), y = window.scrollY;
const r = base.apply(this, arguments);
try {
const n = a && document.getElementById(a.id);
if (n) {
const dy = n.getBoundingClientRect().top - a.top;
if (Math.abs(dy) >= 1) window.scrollTo(0, Math.max(0, y + dy));
} else if (Math.abs(window.scrollY - y) > 1) {
window.scrollTo(0, y);
}
} catch (e) { MC.warn("money-app.js:2279 keepScroll", e); }
return r;
};
fn.__v18 = true;
renderAll = fn;
}
function hookRenders() {
keepScroll();
if (typeof renderJournal === "function" && !renderJournal.__v18) {
const base = renderJournal;
const fn = function () {
const r = base.apply(this, arguments);
try { jScore(); } catch (e) { MC.warn("money-app.js:2291 hookRenders", e); }
return r;
};
fn.__v18 = true;
renderJournal = fn;
}
if (V.tradeFeedRender && !V.tradeFeedRender.__v18) {
const base = V.tradeFeedRender;
const fn = function () {
const r = base.apply(this, arguments);
try {
const box = $("v17FeedList");
const rows = box ? [...box.querySelectorAll(".v17-feed-row")] : [];
rows.slice(3).forEach((el) => el.remove());
if (rows.length > 3 && box && !box.querySelector(".v18-more")) {
const more = document.createElement("div");
more.className = "v18-more";
more.textContent = `나머지 ${rows.length - 3}건은 매매일지 '오늘만'에서 이어서 봅니다`;
box.appendChild(more);
}
} catch (e) { MC.warn("money-app.js:2311 hookRenders", e); }
return r;
};
fn.__v18 = true;
V.tradeFeedRender = fn;
}
}

function bootV18() {
healthBuild();
progressBar();
navMemory();
hookRenders();
consolidate();
const mo = new MutationObserver(() => consolidate());
mo.observe(document.body, { childList: true, subtree: true });
setTimeout(consolidate, 400);
setTimeout(() => { consolidate(); hookRenders(); }, 1500);
setTimeout(() => { consolidate(); oneChart(); try { jScore(); } catch (e) { MC.warn("money-app.js:2329 bootV18", e); } }, 4000);
document.addEventListener("keydown", (e) => {
if (e.key !== "Escape") return;
const pop = $("v18HealthPop");
if (pop && !pop.hidden) V18.healthClose();
});
}
MC.registerBoot("v18", bootV18, 1);
})();

  
;

  
;

  
;
/* ══════════════════════════════════════════════════════════════════
   v50 (2026-12-16) — 머니사이트 본체 대규모 업그레이드 50건
   P0 데이터 무결성 · P1 성능 · P2 중복 통합 · 모바일 UX/UI · 기능 고도화
   ※ 기존 함수를 지우지 않고 감싸서(래퍼) 동작을 확장한다.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";
var V50 = (window.V50 = window.V50 || {});
var $ = function (id) { return document.getElementById(id); };
var qsa = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var esc = function (s) {
return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
.replace(/"/g, "&quot;").replace(/'/g, "&#39;");
};
var fm = function (n) { return Math.round(Number(n) || 0).toLocaleString("ko-KR"); };
var isMobile = function () { return window.matchMedia("(max-width: 860px)").matches; };

V50.ver = "50";
V50.lastPatchMs = 0;
V50.fold = V50.fold || {};
V50.rowExp = V50.rowExp || {};

  /* ── 공통 setHTML 래퍼 일원화(P5) ─────────────────────────────── */
if (typeof window.setHTML !== "function") {
window.setHTML = function (el, html) {
if (typeof el === "string") el = $(el);
if (!el) return false;
if (el.__sh === html) return false;
el.__sh = html;
el.innerHTML = html;
return true;
};
}

  /* ── P5: 숨은 탭 타이머 일괄 정지 — money-core.js 의 통합 스케줄러(MC.every)가 맡는다 ── */

  /* ── P6: 공통 fetch TTL 캐시 + inflight 중복 제거 ────────────── */
(function () {
var rawFetch = window.fetch ? window.fetch.bind(window) : null;
if (!rawFetch) return;
var TTL = {
      "data.json": 15000, "kiwoom_live.json": 15000, "kiwoom_live_summary.json": 15000, "kiwoom_live_full.json": 30000, "data-series.json": 30000, "genport_live.json": 15000,
      "target_portfolio.json": 60000, "notes.json": 120000, "seo.json": 120000,
      "naver_seo_live.json": 120000, "lottery.json": 60000, "dividend_cache.json": 120000,
      "manifest.json": 30000
};
var cache = {}, inflight = {};
window.fetch = function (input, init) {
var url = typeof input === "string" ? input : ((input && input.url) || "");
var method = String((init && init.method) || "GET").toUpperCase();
var u = null;
try { u = new URL(url, location.href); } catch (e) { return rawFetch(input, init); }
if (u.origin !== location.origin || method !== "GET") return rawFetch(input, init);
      // 호출자가 명시한 no-store(수동 새로고침·30초 폴링)는 TTL 캐시를 건너뛴다 — ?t= 캐시버스터가 무시되고 있었다.
if (init && String(init.cache || "").toLowerCase() === "no-store") return rawFetch(input, init);
var file = u.pathname.split("/").pop() || "";
var ttl = TTL[file];
if (!ttl) return rawFetch(input, init);
var key = file;
var hit = cache[key];
if (hit && Date.now() - hit.at < ttl) {
return Promise.resolve(new Response(hit.text, { status: 200, headers: { "Content-Type": "application/json" } }));
}
if (inflight[key]) {
return inflight[key].then(function (text) {
return new Response(text, { status: 200, headers: { "Content-Type": "application/json" } });
});
}
inflight[key] = rawFetch(input, init).then(function (res) {
if (!res || !res.ok) { delete inflight[key]; return res.clone().text(); }
return res.clone().text().then(function (t) {
cache[key] = { at: Date.now(), text: t };
delete inflight[key];
return t;
});
}).catch(function (e) { delete inflight[key]; throw e; });
return inflight[key].then(function (text) {
return new Response(text, { status: 200, headers: { "Content-Type": "application/json" } });
});
};
})();

  /* ── F1: 잔고 부분실패 배지 + data.json 직전 보유 폴백 ───────── */
V50.partialAt = function () {
if (typeof payload !== "undefined" && payload && payload.kiwoom_live_partial_at) return String(payload.kiwoom_live_partial_at);
if (typeof kwLiveRaw !== "undefined" && kwLiveRaw && (kwLiveRaw.kiwoom_live_partial_at || kwLiveRaw.partial_at)) return String(kwLiveRaw.kiwoom_live_partial_at || kwLiveRaw.partial_at);
return "";
};
function paintPartial() {
var view = $("portfolioView");
if (!view) return;
var at = V50.partialAt();
var box = $("v50PartialBadge");
if (!at) { if (box) box.remove(); return; }
if (!box) {
box = document.createElement("div");
box.id = "v50PartialBadge";
box.className = "v50-warn-badge";
box.setAttribute("role", "status");
var anchor = $("acctTabs");
if (anchor) anchor.insertAdjacentElement("afterend", box); else view.insertBefore(box, view.firstChild);
}
box.innerHTML = "<span>⚠ <b>잔고 미수신 · 직전 스냅샷 유지</b> — 키움 잔고 조회가 일시 실패해 마지막 정상 보유(data.json)를 보여 줍니다 · 기준 " + esc(at.slice(5, 16)) + "</span>"
+ '<button type="button" onclick="loadData()">다시 동기화</button>';
}

  /* ── F2: 키움 일반 0종목(전액 현금) '예수금 대기' 카드 ────────── */
window.v50KwEmptyHtml = function (kw) {
kw = kw || {};
var deposit = Number(kw.deposit_krw || 0);
var d2 = Number(kw.d2_deposit_krw || 0);
var ord = Number(kw.ord_alow_krw || 0);
var buyable = ord > 0 ? ord : d2;
var nxt = V50.nextGpDate();
      // v64 — 빈 계좌 카드가 4칸 표 + 장문 안내로 360px을 차지했다. 핵심 두 칸(매수가능·예수금)과 한 줄 안내만 남긴다.
return '<div class="v50-cashwait">'
+ '<div class="v50-cashwait-top"><span class="v50-cashwait-tag"><i></i>예수금 대기 · 현금 100%<em>보유 주식 0종목</em></span></div>'
+ '<div class="v50-cashwait-grid">'
+ '<div class="v50-cashwait-cell"><div class="k">매수가능금액 (D+2)</div><div class="v">' + fm(buyable) + '<small>원</small></div></div>'
+ '<div class="v50-cashwait-cell"><div class="k">예수금 · D+2 추정</div><div class="v">' + fm(deposit) + '<small>원</small><span class="v50-cashwait-d2">D+2 ' + fm(d2) + '원</span></div></div>'
+ '</div>'
+ '<div class="v50-cashwait-note">전량 현금 — 다음 젠포트 매수 예정일 <b>' + esc(nxt) + '</b> · 매수 신호가 오면 보유 종목으로 바뀝니다.</div>'
+ '</div>';
};
V50.nextGpDate = function () {
var g = (typeof genportLive !== "undefined" && genportLive) ? genportLive : null;
var p = g && (g.genport || g.genport_isa);
if (p && p.target_date) return String(p.target_date);
var d = new Date();
do { d.setDate(d.getDate() + 1); } while (d.getDay() === 0 || d.getDay() === 6);
return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
};

  /* ── F1 부분실패 가드: applyKiwoomLive 래퍼 ───────────────────── */
if (typeof window.applyKiwoomLive === "function" && !window.applyKiwoomLive.__v50) {
var baseApplyLive = window.applyKiwoomLive;
window.applyKiwoomLive = function (kl) {
if (kl && typeof kl === "object" && payload) {
var pKw = (payload.latest || {}).kiwoom || {};
var pSt = Array.isArray(pKw.stocks) ? pKw.stocks : [];
var lKw = kl.kiwoom || {};
var lSt = Array.isArray(lKw.stocks) ? lKw.stocks : [];
var cashSame = Math.abs(Number(lKw.cash_krw || 0) - Number(pKw.cash_krw || 0)) <= Math.max(1000, Number(pKw.cash_krw || 0) * 0.001);
var flag = !!(kl.kiwoom_live_partial_at || kl.partial_at || pKw.partial_at);
var kwPartial = !!kl.kiwoom && (flag || (lSt.length === 0 && pSt.length > 0 && cashSame));
if (kwPartial) {
var clone = Object.assign({}, kl);
          // 부분 실패: 키움 일반은 비워 보내되 data.json 직전 보유를 덮지 않게 kiwoom을 잠시 비운다.
clone.kiwoom = undefined;
var r = baseApplyLive.call(this, clone);
payload.kiwoom_live_partial_at = kl.kiwoom_live_partial_at || kl.partial_at || kl.updated_at || "";
try { if (typeof renderAll === "function" && currentMode === "portfolio") schedulePost(); } catch (e) { MC.warn("money-app.js:2501 paintPartial", e); }
return r;
}
if (payload.kiwoom_live_partial_at) delete payload.kiwoom_live_partial_at;
}
return baseApplyLive.apply(this, arguments);
};
window.applyKiwoomLive.__v50 = true;
}

  /* ── P1: patchQuotes — 5초 틱은 행 단위 제자리 패치 ──────────── */
function markArrow(el) {
if (!el) return;
if (el.getAttribute && el.getAttribute("data-arr")) return;
var t = (el.textContent || "").trim();
if (!t || t.length > 26) return;
if (/[▲▼]/.test(t)) { el.setAttribute("data-arr", "1"); return; }
if (el.querySelectorAll("i.v50-arr").length) return;
var cls = el.className || "";
if (typeof cls !== "string") return;
var up = /\b(c-up|up|is-up|tick-up)\b/.test(cls), dn = /\b(c-down|down|is-down|tick-down)\b/.test(cls);
if (!up && !dn) return;
if (!/\d/.test(t)) return;
    // 숫자·금액만 담은 잎(자식 0~1)에만 — 카드·긴 문장 끝에 화살표가 붙지 않게
if (el.querySelectorAll("*").length > 2) return;
var i = document.createElement("i");
i.className = "v50-arr"; i.setAttribute("aria-hidden", "true");
i.textContent = up ? "▲" : "▼";
el.appendChild(i);
el.setAttribute("data-arr", "1");
}
function arrowify(root) {
var sel = [
      ".h-pnl", ".h-day", ".sc-v", ".ls-delta", ".mv-v", ".dr-pct", ".pnl-comp-v",
      ".delta-tag", ".stat-item .v", ".tw-kpi-v", ".dday-num", ".v21-gcell b",
      ".smx-t", ".v17-score", ".wl-diff", ".stock-pct", ".sh-pct"
].join(",");
qsa(sel, root || document).forEach(markArrow);
    // 색만으로 상승/하락을 나타내는 잎 노드(자식 없음)도 포함
qsa("main .c-up, main .c-down, main .up, main .down, main .is-up, main .is-down, main .tick-up, main .tick-down", root || document).forEach(function (el) {
markArrow(el);
});
}
V50.arrowify = arrowify;

function fmtPctSafe(p) {
if (typeof fmtPct === "function") return fmtPct(p);
var n = Number(p) || 0;
return (n > 0 ? "+" : "") + n.toFixed(2) + "%";
}
function fmtKrwSafe(v) {
if (typeof fmtKrw === "function") return fmtKrw(v);
var n = Math.round(Number(v) || 0);
return (n > 0 ? "+" : n < 0 ? "-" : "") + Math.abs(n).toLocaleString() + "원";
}
window.patchQuotes = function patchQuotes() {
if (typeof payload === "undefined" || !payload) return false;
if (document.hidden || (typeof currentMode !== "undefined" && currentMode !== "portfolio")) return false;
var t0 = (window.performance && performance.now) ? performance.now() : Date.now();
var L = payload.latest || {};
var kw = L.kiwoom || {}, isa = L.kiwoom_isa || {}, toss = L.toss || {}, mirae = L.mirae || {}, okx = L.okx || {};
var total = (Number(kw.total_est_krw) || 0) + (Number(isa.total_est_krw) || 0) + (Number(toss.total_est_krw) || 0) + (Number(mirae.total_est_krw) || 0) + (Number(okx.total_krw) || 0);
var want = typeof currentAcct === "undefined" ? total : currentAcct === "all" ? total : currentAcct === "kiwoom" ? kw.total_est_krw : currentAcct === "isa" ? isa.total_est_krw : currentAcct === "toss" ? toss.total_est_krw : currentAcct === "mirae" ? mirae.total_est_krw : okx.total_krw;
var valEl = $("totalVal");
if (valEl && !(typeof isaStatus === "function" && currentAcct === "isa" && isaStatus().kind === "error")) {
var tv = Math.round(Number(want) || 0);
if (String(valEl.dataset.v) !== String(tv)) {
if (typeof setHeroVal === "function") setHeroVal(valEl, tv);
else valEl.textContent = tv.toLocaleString() + "원";
}
}
    // 히어로 '오늘 손익' 배지도 같은 틱에서 맞춘다 — period_summary.today 는 qtApply 가 방금 다시 계산했고,
    //   대시보드 tInv 도 매 틱 갱신하므로 두 사이트가 같은 순간 같은 숫자를 보인다.
    //   (사용자가 기간을 직접 골랐을 때는 그 기간 문구를 건드리지 않는다)
if (typeof customRange === "undefined" || !customRange) {
var pkey = currentAcct === "all" ? "all" : currentAcct === "isa" ? "kiwoom_isa" : currentAcct;
var pt = ((payload.period_summary || {}).today || {})[pkey];
var pillEl = document.getElementById("periodPnl");
if (pillEl && pt && typeof setDeltaPill === "function") {
var invNow = Math.round(Number(pt.inv_return_krw) || 0), pctNow = Number(pt.inv_pct) || 0;
setDeltaPill(pillEl, invNow > 0 ? "up" : invNow < 0 ? "down" : "flat", "오늘 손익", fmtKrwSafe(invNow), fmtPctSafe(pctNow));
}
      // 5초 틱에서 히어로·배지가 바뀌면 '기준 → 현재' 줄의 현재 금액도 같은 틱에 맞춘다(1원 산식 불일치 방지).
try {
if (typeof periodBasis === "function" && typeof basisLineHtml === "function" && typeof setBasisLine === "function") {
var tbNow = periodBasis("today");
if (currentAcct === "mirae" && !periodStat("today")) {
var mrNow0 = Number(mirae.total_est_krw || 0);
setBasisLine(mrNow0 > 0
? "미래에셋은 기간 기준 기록이 없습니다 · 현재 <b class=\"u-white-space-nowrap\">" + mrNow0.toLocaleString() + "원</b>"
: "미래에셋은 아직 잔고 기록이 없습니다 · 캡처를 연동하면 기준 자산부터 쌓입니다");
} else if (currentAcct === "isa" && !tbNow.total) {
var isaEr0 = (typeof isaStatus === "function") ? isaStatus() : { kind: "" };
if (isaEr0.kind === "error") setBasisLine("ISA 잔고 기록 없음 · 조회가 실패해 기준 자산을 잡을 수 없습니다");
else setBasisLine("ISA 계좌는 아직 잔고 기록이 없습니다 · 현재 <b class=\"u-white-space-nowrap\">" + Number(tbNow.cur || 0).toLocaleString() + "원</b>");
} else {
setBasisLine(basisLineHtml(tbNow.label, tbNow.total, tbNow.cur, currentAcct === "all" ? "" : " <span class=\"basis-acct\">(" + acctNameOf(currentAcct) + ")</span>"));
}
}
} catch (e) { MC.warn("money-app.js patchQuotes basis", e); }
      // 5초 틱에서 히어로가 바뀌면 자산배분 범례(금액·비중·막대)도 같은 틱 값으로 맞춘다 — 화면 안 합산 불일치 방지.
try {
if (currentAcct === "all" && typeof setText === "function") {
var aV = [Number(kw.total_est_krw) || 0, Number(isa.total_est_krw) || 0, Number(toss.total_est_krw) || 0, Number(mirae.total_est_krw) || 0, Number(okx.total_krw) || 0];
var aT = aV[0] + aV[1] + aV[2] + aV[3] + aV[4];
var a0 = aT ? ((aV[0] / aT) * 100).toFixed(2) : "0.00";
var a1 = aT ? ((aV[1] / aT) * 100).toFixed(2) : "0.00";
var a2 = aT ? ((aV[2] / aT) * 100).toFixed(2) : "0.00";
var a3 = aT ? ((aV[3] / aT) * 100).toFixed(2) : "0.00";
var a4 = aT ? Math.max(0, 100 - parseFloat(a0) - parseFloat(a1) - parseFloat(a2) - parseFloat(a3)).toFixed(2) : "0.00";
setText("allocKwLabel", a0 + "%"); setText("allocIsaLabel", a1 + "%"); setText("allocTossLabel", a2 + "%"); setText("allocMiraeLabel", a3 + "%"); setText("allocOkxLabel", a4 + "%");
setText("allocKwAmt", aV[0] > 0 ? aV[0].toLocaleString() + "원" : ""); setText("allocIsaAmt", aV[1] > 0 ? aV[1].toLocaleString() + "원" : "");
setText("allocTossAmt", aV[2] > 0 ? aV[2].toLocaleString() + "원" : ""); setText("allocMiraeAmt", aV[3] > 0 ? aV[3].toLocaleString() + "원" : "");
setText("allocOkxAmt", aV[4] > 0 ? aV[4].toLocaleString() + "원" : "");
[["allocKwBar", parseFloat(a0)], ["allocIsaBar", parseFloat(a1)], ["allocTossBar", parseFloat(a2)], ["allocMiraeBar", parseFloat(a3)], ["allocOkxBar", parseFloat(a4)]].forEach(function (pr) {
var el = document.getElementById(pr[0]); if (!el) return;
el.style.display = pr[1] > 0 ? "block" : "none";
el.style.width = pr[1] > 0 ? Math.max(pr[1], 0.5) + "%" : "0%";
});
}
} catch (e) { MC.warn("money-app.js patchQuotes alloc", e); }
}
    // 보유 행 — 숫자/등락만 제자리 갱신
var rows = qsa("#portfolioView .holding-row.is-stock[data-k]");
for (var ri = 0; ri < rows.length; ri++) {
var row = rows[ri];
var k = row.getAttribute("data-k") || "";
var ci = k.indexOf(":");
if (ci < 0) continue;
var acct = k.slice(0, ci), name = k.slice(ci + 1);
var key = acct === "isa" ? "kiwoom_isa" : acct;
var a = L[key];
if (!a || !Array.isArray(a.stocks)) continue;
var s = null;
for (var si = 0; si < a.stocks.length; si++) if (String(a.stocks[si].name) === name) { s = a.stocks[si]; break; }
if (!s) continue;
var isUS = String(s.market || "").toUpperCase() === "US";
var code = (typeof qtCodeOf === "function" && qtCodeOf(name)) || String(s.code || "");
var q = null;
try { q = isUS ? (typeof qtUsOf === "function" ? qtUsOf(code) : null) : (typeof qtQuoteOf === "function" ? qtQuoteOf(code) : ((typeof QT !== "undefined" && QT.quotes) ? QT.quotes[code] : null)); } catch (e) { MC.warn("money-app.js:2601 patchQuotes", e); }
var curEl = row.querySelector(".h-cur");
if (curEl) {
var ptxt = Math.round(Number(s.cur) || 0).toLocaleString("ko-KR");
if (curEl.textContent !== ptxt) curEl.textContent = ptxt;
curEl.dataset.px = String(Number(s.cur) || 0);
}
var valBox = row.querySelector(".h-val");
if (valBox) {
var ev = Math.round(Number(s.evlt) || 0);
var vtxt = ev.toLocaleString("ko-KR") + "원";
if (valBox.textContent !== vtxt) valBox.textContent = vtxt;
valBox.dataset.v = String(ev);
}
var pnlEl = row.querySelector(".h-pnl");
if (pnlEl) {
var pl = Math.round(Number(s.pl) || 0), rt = Number(s.rt) || 0;
        // 28 · 세전(매도비용 차감 전) 보기 — 매도비용을 다시 더해 손익·수익률을 계산한다
if (window.__taxView && window.__taxView.gross && typeof MC !== "undefined" && MC.sellFee) {
var feeG = MC.sellFee(s.cur, s.qty, acct, name);
pl = pl + Math.round(feeG);
var buyG = (Number(s.avg) || 0) * (Number(s.qty) || 0);
rt = buyG > 0 ? (pl / buyG) * 100 : 0;
}
var cls = pl > 0 ? "c-up" : pl < 0 ? "c-down" : "c-flat";
var nextCls = "h-pnl " + cls;
var ptxt2 = fmtKrwSafe(pl) + " (" + fmtPctSafe(rt) + ")";
        // 부호 색(class)이 같아도 금액·수익률 숫자가 바뀌면 글자를 갈아 끼운다(전에는 색이 바뀔 때만 갱신돼 값이 낡았다).
if (pnlEl.className !== nextCls || pnlEl.getAttribute("data-txt") !== ptxt2) {
pnlEl.className = nextCls;
pnlEl.setAttribute("data-txt", ptxt2);
pnlEl.removeAttribute("data-arr");
pnlEl.textContent = ptxt2;
markArrow(pnlEl);
}
}
var dayEl = row.querySelector(".h-day");
if (dayEl && q && Number.isFinite(Number(q.pct))) {
var pct = Number(q.pct), diff = Number(q.diff);
var dcls = pct > 0 ? "c-up" : pct < 0 ? "c-down" : "c-flat";
var dd = Number.isFinite(diff) && diff !== 0 ? (isUS ? (diff > 0 ? "+$" : "-$") + Math.abs(diff).toFixed(2) : (diff > 0 ? "+" : "-") + Math.round(Math.abs(diff)).toLocaleString()) + " " : "";
var sg = pct > 0 ? "+" : pct < 0 ? "-" : "";
var dtxt = dd + "(" + sg + Math.abs(pct).toFixed(2) + "%)";
var dcls2 = "h-day " + dcls;
if (dayEl.className !== dcls2) dayEl.className = dcls2;
if (dayEl.textContent !== dtxt) dayEl.textContent = dtxt;
}
}
    // 계좌 목록 금액
if (typeof currentAcct !== "undefined" && currentAcct === "all") {
var krows = qsa("#kpiGrid .acct:not(.is-compact)");
      // 이름으로 맞춘다 — 0원 계좌가 한 줄 요약(is-compact)으로 빠져도 값이 한 칸씩 밀리지 않게.
var accs = [
["키움 일반", kw.total_est_krw, kw.tot_evlt_krw, kw.d2_deposit_krw],
["키움 ISA", isa.total_est_krw, isa.tot_evlt_krw, isa.d2_deposit_krw],
["토스", toss.total_est_krw, toss.tot_evlt_krw, toss.cash_krw],
["미래에셋", mirae.total_est_krw, mirae.tot_evlt_krw, mirae.cash_krw],
["OKX", okx.total_krw, 0, 0]
];
for (var i = 0; i < krows.length; i++) {
var nmTxt = ((krows[i].querySelector(".nm") || {}).textContent || "");
var hit = null;
for (var ai = 0; ai < accs.length; ai++) if (nmTxt.indexOf(accs[ai][0]) === 0) { hit = accs[ai]; break; }
if (!hit) continue;
if (hit[0] === "키움 ISA" && typeof isaStatus === "function" && isaStatus().kind === "error") continue;
var vb = krows[i].querySelector(".val");
if (vb) {
var n = Math.round(Number(hit[1]) || 0);
if (String(vb.dataset.v) !== String(n) && !/dash/.test(vb.innerHTML)) {
vb.dataset.v = String(n);
vb.innerHTML = n.toLocaleString("ko-KR") + "<small>원</small>";
}
}
        // sub 줄(주식·현금·매도비용·세금)도 같은 틱에서 다시 쓴다 — 위 금액과 산식이 어긋나 보이지 않게.
var sb = krows[i].querySelector(".sub");
if (sb && hit[0] !== "OKX") {
var hSub = feeLine(hit[2], hit[3] || 0, hit[1]);
if (sb.innerHTML !== hSub) sb.innerHTML = hSub;
}
}
}
try { paintPartial(); } catch (e) { MC.warn("money-app.js:2682 patchQuotes", e); }
V50.lastPatchMs = ((window.performance && performance.now) ? performance.now() : Date.now()) - t0;
V50.patchCount = (V50.patchCount || 0) + 1;
return true;
};

  /* ── F9: 탭 간 BroadcastChannel 시세 공유 ────────────────────── */
(function () {
if (typeof window.qtPollQuotes !== "function" || window.qtPollQuotes.__v50) return;
if (typeof BroadcastChannel === "undefined") return;
var bc = null;
try { bc = new BroadcastChannel("money-quotes"); } catch (e) { return; }
V50.chanAt = 0;
var basePoll = window.qtPollQuotes;
window.qtPollQuotes = async function () {
if (V50.chanAt && Date.now() - V50.chanAt < 4500 && typeof QT !== "undefined" && QT.lastOk && Date.now() - QT.lastOk < 6000) {
try { if (typeof qtApply === "function") qtApply(); window.patchQuotes(); if (typeof qtPaintStrip === "function") qtPaintStrip(); } catch (e) { MC.warn("money-app.js:2698 patchQuotes", e); }
return;
}
var r = await basePoll.apply(this, arguments);
try {
if (typeof QT !== "undefined" && QT.lastOk && Date.now() - QT.lastOk < 3000 && typeof payload !== "undefined" && payload) {
bc.postMessage({ t: "quotes", at: Date.now(), quotes: QT.quotes, indices: QT.indices, us: QT.us, fx: QT.fx, us_session: QT.usSession });
}
} catch (e) { MC.warn("money-app.js:2706 patchQuotes", e); }
return r;
};
window.qtPollQuotes.__v50 = true;
bc.onmessage = function (ev) {
var d = ev.data;
if (!d || d.t !== "quotes" || typeof QT === "undefined" || typeof payload === "undefined" || !payload) return;
if (V50.chanAt && d.at <= V50.chanAt) return;
V50.chanAt = d.at || Date.now();
try {
Object.assign(QT.quotes, d.quotes || {});
if (d.indices) QT.indices = d.indices;
if (d.fx) QT.fx = d.fx;
if (d.us) Object.assign(QT.us, d.us);
if (d.us_session) QT.usSession = d.us_session;
QT.lastOk = Date.now();
if (typeof qtApply === "function") qtApply();
window.patchQuotes();
if (typeof qtPaintStrip === "function") qtPaintStrip();
} catch (e) { MC.warn("money-app.js:2725 patchQuotes", e); }
};
})();

  /* ── P4: 뉴스 개별 호출 → 같은 틱의 요청을 모아 배치 1회 ─────── */
(function () {
if (typeof window.fdLoadNews !== "function" || window.fdLoadNews.__v50) return;
var base = window.fdLoadNews;
var queue = [], timer = null;
function flush() {
timer = null;
var all = queue.splice(0, queue.length);
      // 워커 ?news= 는 한 번에 6종목까지다(7개 이상은 400 too_many_codes → 1종목씩 재조회 폭주).
for (var s = 0; s < all.length; s += 6) sendNewsBatch(all.slice(s, s + 6));
}
function sendNewsBatch(codes) {
if (!codes.length) return;
if (codes.length === 1) { base(codes[0]).catch(function (er) { MC.warn("promise catch", er); }); return; }
var url = "?news=" + codes.join(",");
var p = (typeof fdGet === "function") ? fdGet(url) : MC.apiFetch((typeof QT !== "undefined" ? QT.url : "") + "/" + url, { cache: "no-store" }).then(function (r) { return r.json(); });
Promise.resolve(p).then(function (j) {
var got = (j && j.news) || {};
var miss = [];
codes.forEach(function (c) {
if (got[c]) { if (typeof FD !== "undefined" && FD.news) FD.news[c] = Object.assign({ at: Date.now() }, got[c]); }
else miss.push(c);
});
if (miss.length) {
          // 워커가 다중 조회를 지원하지 않으면 한 번에 하나씩, 간격을 두고 채운다.
var i = 0;
var next = function () {
if (i >= miss.length) { try { if (typeof renderSheet === "function" && sheetKey) renderSheet(); } catch (e) { MC.warn("money-app.js:2756 sendNewsBatch", e); } return; }
var c = miss[i++];
base(c).then(function () { setTimeout(next, 180); }).catch(function () { setTimeout(next, 180); });
};
next();
} else {
try { if (typeof renderSheet === "function" && sheetKey) renderSheet(); } catch (e) { MC.warn("money-app.js:2762 sendNewsBatch", e); }
}
}).catch(function () {
codes.forEach(function (c) { base(c).catch(function (er) { MC.warn("promise catch", er); }); });
});
}
window.fdLoadNews = function (code) {
if (!code) return Promise.resolve();
if (typeof FD !== "undefined" && FD.news && FD.news[code] && Date.now() - (FD.news[code].at || 0) < 600000) return Promise.resolve();
if (queue.indexOf(code) < 0) queue.push(code);
if (!timer) timer = setTimeout(flush, 20);
return Promise.resolve();
};
window.fdLoadNews.__v50 = true;
    // 종목 뉴스 배지는 상위 8개 대신 4개만, 화면이 그려진 뒤 유휴 시간에
try {
if (window.V17 && V17.newsBadges && !V17.newsBadges.__v50) {
var nbBase = V17.newsBadges;
V17.newsBadges = function () {
if (this && this.__v50t) clearTimeout(this.__v50t);
V17.newsBadges.__v50t = setTimeout(function () { try { nbBase(); } catch (e) { MC.warn("money-app.js:2782 sendNewsBatch", e); } }, 900);
};
V17.newsBadges.__v50 = true;
}
} catch (e) { MC.warn("money-app.js:2786 sendNewsBatch", e); }
})();

  /* ── P2: 화면 밖·비활성 섹션 렌더 스킵(같은 서명이면 건너뜀) ──── */
(function () {
var visible = {};
if (window.IntersectionObserver) {
var io = new IntersectionObserver(function (ents) {
ents.forEach(function (en) { visible[en.target.id] = en.isIntersecting; });
}, { rootMargin: "300px 0px" });
V50.observeVisible = function (id) {
var el = $(id); if (el && !el.__v50io) { el.__v50io = 1; io.observe(el); }
};
}
function sig() {
try { return String((payload && payload.updated_at) || "") + "|" + String((typeof currentAcct !== "undefined") ? currentAcct : "") + "|" + String((typeof genportLive !== "undefined" && genportLive && genportLive.updated_at) || "") + "|" + String((typeof FD !== "undefined" && FD && FD.leadersAt) || 0) + "|" + (typeof leadEffective === "function" ? (() => { const e = leadEffective(); return e.market + "-" + e.kind; })() : ""); } catch (e) { return ""; }
}
["renderGenportPanels", "renderDividends", "renderLeaders", "spotRender", "renderRebalance"].forEach(function (fnName) {
var elId = fnName === "renderGenportPanels" ? "genportSection" : fnName === "renderDividends" ? "divCard" : fnName === "renderLeaders" ? "leadCard" : fnName === "renderRebalance" ? "rebalCard" : "spotBoard";
if (typeof window[fnName] !== "function" || window[fnName].__v50) return;
var base = window[fnName];
window[fnName] = function () {
var el = $(elId);
if (el && V50.observeVisible) V50.observeVisible(elId);
if (el && visible[elId] === false && el.__v50sig === sig() && el.__v50done) return;
var r = base.apply(this, arguments);
if (el) { el.__v50sig = sig(); el.__v50done = 1; }
return r;
};
window[fnName].__v50 = true;
});
})();

  /* ── M4: 탭 전환 시 brand-title · document.title 동기화 ──────── */
var TITLE_MAP = { portfolio: "자산 현황", journal: "매매일지", lottery: "복권", notes: "알림 메모장", seo: "스테이앤플랜 SEO", worklog: "방글이 작업일지" };
function syncTitle() {
var m = (typeof currentMode !== "undefined") ? currentMode : "portfolio";
var t = TITLE_MAP[m] || "자산 현황";
var bt = document.querySelector(".topbar .brand-title");
if (bt && bt.textContent !== t) bt.textContent = t;
var title = t + " · Money";
if (document.title !== title) document.title = title;
}
V50.syncTitle = syncTitle;
if (typeof window.setMode === "function" && !window.setMode.__v50) {
var baseSetMode = window.setMode;
window.setMode = function (mode) {
var r = baseSetMode.apply(this, arguments);
try { syncTitle(); } catch (e) { MC.warn("money-app.js:2834 syncTitle", e); }
try { schedulePost(); } catch (e) { MC.warn("money-app.js:2835 syncTitle", e); }
return r;
};
window.setMode.__v50 = true;
}
if (typeof window.setGroup === "function" && !window.setGroup.__v50) {
var baseSetGroup = window.setGroup;
window.setGroup = function () {
var r = baseSetGroup.apply(this, arguments);
try { syncTitle(); } catch (e) { MC.warn("money-app.js:2844 syncTitle", e); }
try { schedulePost(); } catch (e) { MC.warn("money-app.js:2845 syncTitle", e); }
return r;
};
window.setGroup.__v50 = true;
}

  /* ── D2: 자산추이 기간 선택 ↔ 기간별 손익 표 행 하이라이트 ────── */
if (typeof window.setPeriod === "function" && !window.setPeriod.__v50) {
var baseSetPeriod = window.setPeriod;
window.setPeriod = function (period) {
var r = baseSetPeriod.apply(this, arguments);
try {
qsa("#periodCompRows .pnl-comp-row[data-p]").forEach(function (row) {
row.classList.toggle("is-cur", row.getAttribute("data-p") === period);
});
} catch (e) { MC.warn("money-app.js:2860 syncTitle", e); }
return r;
};
window.setPeriod.__v50 = true;
}

  /* ── P2: 비활성 탭이면 renderAll 스킵(단 alScan 유지) ─────────── */
if (typeof window.renderAll === "function" && !window.renderAll.__v50) {
var baseRenderAll = window.renderAll;
var wrappedRenderAll = function () {
if (document.hidden) { try { if (typeof alScan === "function") alScan(); } catch (e) { MC.warn("money-app.js:2870 syncTitle", e); } return; }
if (typeof currentMode !== "undefined" && currentMode !== "portfolio") { try { if (typeof alScan === "function") alScan(); } catch (e) { MC.warn("money-app.js:2871 syncTitle", e); } return; }
var r = baseRenderAll.apply(this, arguments);
try { schedulePost(); } catch (e) { MC.warn("money-app.js:2873 syncTitle", e); }
return r;
};
wrappedRenderAll.__v50 = true;
window.renderAll = wrappedRenderAll;
try { renderAll = wrappedRenderAll; } catch (e) { MC.warn("money-app.js:2878 syncTitle", e); }
}

  /* ── D1: X-Ray ↔ v17Diag → 단일 '포트폴리오 진단' 카드 ───────── */
function mergeDiag() {
var diag = $("v17Diag"), xray = $("xrayCard");
if (!diag || !xray || diag.dataset.merged === "1") return;
var body = diag.querySelector(".v17-body");
if (!body) return;
diag.dataset.merged = "1";
var host = document.createElement("div");
host.className = "v50-diag-merge";
var h = document.createElement("div");
h.className = "v50-diag-h";
h.textContent = "포함 · 시장 민감도 진단 (베타 · 방어력)";
host.appendChild(h);
host.appendChild(body);
var grid = xray.querySelector(".xr-grid");
if (grid) grid.insertAdjacentElement("afterend", host); else xray.appendChild(host);
diag.classList.add("v50-diag-moved");
var t = xray.querySelector(".sec-head .sec-title");
if (t) t.innerHTML = '포트폴리오 진단<span class="sec-title-k"> 집중도 · 기여도 · 민감도</span>';
xray.setAttribute("aria-label", "포트폴리오 진단");
}

  /* ── D2: 기간별 손익 비교 → 자산추이 카드 안 접힘으로 ─────────── */
function movePeriodTable() {
var perf = $("perfCard"), pp = $("periodPnlTableCard");
if (!perf || !pp) return;
if (perf.querySelector(".v50-perf-fold")) { pp.style.display = "none"; return; }
var rows = $("periodCompRows");
if (!rows) return;
var det = document.createElement("details");
det.className = "v50-perf-fold";
var sum = document.createElement("summary");
sum.textContent = "기간별 손익 비교 표 · 펼쳐 보기";
det.appendChild(sum);
det.appendChild(rows);
perf.appendChild(det);
pp.style.display = "none";
pp.setAttribute("aria-hidden", "true");
}

  /* ── D3: 인사이트 스트립 → '지금 할 일' 3줄 요약 ─────────────── */
function compactInsight() {
var sec = $("insightStrip");
if (!sec || sec.dataset.v50c) return;
sec.dataset.v50c = "1";
var t = sec.querySelector(".sec-head .sec-title");
if (t) t.innerHTML = '지금 할 일<span class="sec-title-k"> 아침 브리핑 · 젠포트 매수·매도 예정</span>';
var grid = $("insGrid");
if (grid && !sec.querySelector(".v50-ins-link")) {
var a = document.createElement("button");
a.type = "button"; a.className = "sec-link v50-ins-link";
a.style.cssText = "margin-top:8px;min-height:34px;";
a.textContent = "젠포트 내일 매매 예상 전체 보기 ↓";
a.addEventListener("click", function () {
var g = $("genportSection");
if (!g) return;
if (!MC.__impl.deep) { try { MC.loadChunk("deep"); } catch (e) { MC.warn("deep link", e); } }
if (g.classList.contains("v50-sec-folded")) { var b = g.querySelector(":scope > .card-head .v50-fold-btn"); if (b) b.click(); }
g.scrollIntoView({ behavior: (window.V17 && V17.motion && V17.motion()) ? "smooth" : "auto", block: "start" });
});
sec.appendChild(a);
}
}

  /* ── D5: 히어로 자산배분 범례/막대를 계좌 전환 입구로 ─────────── */
function allocClickable() {
var blk = $("allocBlock");
if (!blk || blk.dataset.v50c) return;
blk.dataset.v50c = "1";
var map = { "0": "kiwoom", "1": "isa", "2": "toss", "3": "mirae", "4": "okx" };
qsa(".alloc-legend .lg", blk).forEach(function (lg, i) {
lg.setAttribute("role", "button"); lg.tabIndex = 0; lg.style.cursor = "pointer"; lg.style.minHeight = "30px"; lg.style.alignItems = "center";
lg.title = "눌러서 이 계좌만 보기";
var go = function () {
var btn = qsa("#acctTabs .pill-btn")[i];
if (btn) btn.click();
};
lg.addEventListener("click", go);
lg.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
});
qsa(".alloc-track > i", blk).forEach(function (seg, i) {
seg.style.cursor = "pointer"; seg.title = "눌러서 이 계좌만 보기";
seg.addEventListener("click", function () { var btn = qsa("#acctTabs .pill-btn")[i]; if (btn) btn.click(); });
});
}

  /* ── D6: 오늘 체결 0건이면 1줄 배지로 ─────────────────────────── */
function feedEmpty() {
var f = $("v17TradeFeed");
if (!f) return;
var n = f.querySelectorAll("#v17FeedList .v17-feed-row").length;
f.classList.toggle("v50-feed-empty", n === 0);
if (n === 0) {
var m = $("v17TradeFeedMeta");
if (m) m.textContent = "오늘 0건 · 매매일지 ›";
}
}

  /* ── F3: 매매일지 동기화 배너 + 최근 청산 복기 3건 + 체크리스트 ── */
function renderJournalExtras() {
var jv = $("journalView");
if (!jv || typeof payload === "undefined" || !payload) return;
var box = $("v50JournalBanner");
if (!box) {
box = document.createElement("div");
box.id = "v50JournalBanner";
box.className = "v50-jbanner";
jv.insertBefore(box, jv.firstChild);
}
var trades = payload.trades || [];
var lastDate = "";
for (var i = 0; i < trades.length; i++) {
var d = String((trades[i] && trades[i].date) || "");
if (d > lastDate) lastDate = d;
}
var today = (window.V17 && typeof V17.today === "function") ? V17.today() : new Date().toISOString().slice(0, 10);
var lag = null;
if (lastDate) lag = Math.round((new Date(today + "T00:00:00") - new Date(lastDate + "T00:00:00")) / 86400000);
var warn = lag != null && lag >= 3;
var closed = (payload.symbol_summaries || []).filter(function (s) {
return Number(s.holding_qty || 0) === 0 && Number(s.sell_qty || 0) > 0 && s.last_date;
}).slice().sort(function (a, b) { return String(b.last_date).localeCompare(String(a.last_date)); }).slice(0, 3);
var stocks = 0;
["kiwoom", "kiwoom_isa", "toss", "mirae"].forEach(function (k) { stocks += (((payload.latest || {})[k] || {}).stocks || []).length; });
var mmdd = function (s) { return String(s || "").slice(5).replace("-", "/"); };
var head = warn
? "⚠ 체결 동기화 최신 " + mmdd(lastDate) + " · " + lag + "일 지연"
: "● 체결 동기화 최신 " + (lastDate ? mmdd(lastDate) : "기록 없음") + (lag != null && lag > 0 ? " · " + lag + "일 전" : "");
var html = '<div class="v50-jb-top"><span>' + esc(head) + '</span><em>'
+ (warn ? "매매일지가 옛 데이터일 수 있습니다 — 자동매매 PC 1분 동기화를 확인하세요" : "최근 체결까지 반영됨 · 입출금 제외 FIFO") + '</em></div>'
+ '<div class="v50-jb-sub">거래 기록 ' + trades.length.toLocaleString() + '건 · 최근 거래 ' + esc(lastDate || "—") + '</div>';
if (closed.length) {
html += '<div class="v50-jb-review"><div class="v50-jb-top"><span>최근 청산 복기</span><em>최근 매도 3건 · FIFO 기준</em></div>'
+ closed.map(function (s) {
var pl = Number(s.realized_pl || 0), rt = Number(s.realized_rt || 0);
var c = pl > 0 ? "up" : pl < 0 ? "down" : "flat";
return '<div class="v50-jb-rev"><span class="nm">' + esc(s.symbol) + '<em>' + esc(String(s.source || "")) + ' · ' + esc(mmdd(s.last_date)) + ' · ' + fm(Number(s.sell_qty || 0)) + '주 청산</em></span>'
+ '<span class="pl ' + c + '">' + (pl > 0 ? "+" : "") + fm(pl) + '원 (' + (rt > 0 ? "+" : "") + rt.toFixed(1) + '%)</span></div>';
}).join("") + '</div>';
}
if (stocks === 0) {
html += '<div class="v50-jb-top u-margin-top-8px" ><span>매수 전 체크리스트</span><em>현재 보유 주식 0종목 · 전액 현금</em></div>'
+ '<ul class="v50-jb-check"><li>현금 비중과 분할 매수 계획(1차·2차 비중)을 먼저 정했는지 확인</li>'
+ '<li>젠포트 게이트 · 다음 매수 예정일 ' + esc(V50.nextGpDate()) + '의 종목·타점 확인</li>'
+ '<li>손절선(-7%)과 종목당 최대 비중(10%)을 정한 뒤 주문</li></ul>';
}
if (box.__v50html !== html) { box.__v50html = html; box.innerHTML = html; }
box.className = "v50-jbanner" + (warn ? " is-warn" : "");
}

  /* ── F4: 배당 세후 예상 캘린더 ───────────────────────────────── */
function renderDivNet() {
var card = $("divCard");
if (!card || card.style.display === "none" || typeof payload === "undefined" || !payload) return;
var ctx = window.__divCtx;
var pane = $("dvPaneCal");
if (!pane || !ctx || !ctx.holds || !ctx.holds.length) return;
var rateOf = function (a) { return a === "mirae" ? 0.15 : a === "toss" ? 0.132 : 0; };
var labelOf = function (a) {
return a === "mirae" ? "미래에셋 미국주식 · 15% 원천징수" : a === "toss" ? "토스 연금저축 · 13.2% 인출 시 과세" : a === "isa" ? "키움 ISA · 0% (비과세 한도 내 가정)" : a;
};
var total = 0, byAcct = {}, months = {};
var nowD = new Date();
var tk = nowD.getFullYear() + "-" + String(nowD.getMonth() + 1).padStart(2, "0") + "-" + String(nowD.getDate()).padStart(2, "0");
ctx.holds.forEach(function (h) {
var dv = h.dv;
if (!dv || dv.pays !== true) return;
var gross = Number(dv.dps_ttm || 0) * (Number(h.qty) || 0);
if (!(gross > 0)) return;
var net = gross * (1 - rateOf(h.acct));
total += net;
byAcct[h.acct] = (byAcct[h.acct] || 0) + net;
var nx = dv.next || {};
var mk = String(nx.pay_date || "").slice(0, 7);
if (mk && mk >= tk.slice(0, 7)) {
var est = Number(nx.dps_est || dv.dps_ttm || 0) * (Number(h.qty) || 0) * (1 - rateOf(h.acct));
if (est > 0) {
if (!months[mk]) months[mk] = { amt: 0, names: [] };
months[mk].amt += est;
if (months[mk].names.indexOf(h.name) < 0) months[mk].names.push(h.name);
}
}
});
if (!(total > 0)) return;
var box = $("v50DivNet");
if (!box) {
box = document.createElement("div");
box.id = "v50DivNet";
box.className = "v50-divnet";
var anchor = pane.querySelector(".dv-cal");
if (anchor) anchor.insertAdjacentElement("afterend", box); else pane.appendChild(box);
}
var rows = ["isa", "toss", "mirae"].filter(function (a) { return byAcct[a] > 0; }).map(function (a) {
return '<div class="v50-divnet-row"><span class="r">' + esc(labelOf(a)) + '</span><span class="v">' + fm(byAcct[a]) + '원</span></div>';
}).join("");
var keys = Object.keys(months).sort().slice(0, 8);
var cal = keys.map(function (k) {
var m = months[k];
var nm = m.names.slice(0, 3).map(esc).join(" · ") + (m.names.length > 3 ? " 외 " + (m.names.length - 3) : "");
return '<div class="m"><span class="mk">' + Number(k.slice(5, 7)) + '월</span><span class="md">' + nm + '</span><span class="mv">약 ' + fm(m.amt) + '원</span></div>';
}).join("");
var html = '<div class="v50-divnet-head"><b>세후 예상 배당 캘린더</b><em>예상</em></div>'
+ '<div class="v50-divnet-total">' + fm(total) + '원<small>/ 년 · 세후 추정</small></div>'
+ '<div class="v50-divnet-rows">' + rows + '</div>'
+ (cal ? '<div class="v50-divnet-cal">' + cal + '</div>' : '')
+ '<div class="v50-divnet-note">보유 수량 × 최근 12개월 주당 분배금 기준 <b>예상</b>입니다. 세율은 단순 가정 — ISA 0%(비과세 한도 내), 연금저축 13.2%(인출 시), 미국주식 15%(원천징수). 실제 지급액·세금과 다를 수 있습니다.</div>';
if (box.__v50html !== html) { box.__v50html = html; box.innerHTML = html; }
}

  /* ── F5: 복권 실/모의 토글 분리 + 기대값·한도 명시 ───────────── */
function ensureLotToggle() {
var view = $("lotteryView");
if (!view || $("v50LotToggle")) return;
var bar = document.createElement("div");
bar.id = "v50LotToggle";
bar.innerHTML = '<div class="v50-lt-seg" role="tablist" aria-label="복권 보기 기준">'
+ '<button type="button" role="tab" data-lot="real" class="is-on" aria-selected="true">실제 구매</button>'
+ '<button type="button" role="tab" data-lot="sim" aria-selected="false">모의투자</button></div>'
+ '<span class="v50-lt-badge ok">주간 한도 · 로또 5,000원 · 연금 5,000원</span>';
view.insertBefore(bar, view.firstChild);
var note = document.createElement("p");
note.className = "v50-lt-note";
note.innerHTML = '<span id="v50LotRealNote">보기: <b>실제 구매</b> — 실제 지출·당첨 기록입니다. 복권 기대값은 음수(로또 판매액의 약 50% 환급, 구매금 대비 약 −45%)이며 추천 번호의 당첨확률은 번호 선택과 무관합니다.</span>'
+ '<span id="v50LotSimNote" hidden>보기: <b>모의투자</b> — 매주 10,000원(로또 5천+연금 5천) 가상 검증이며 실제 수익이 아닙니다. 기대값은 음수입니다.</span>';
bar.insertAdjacentElement("afterend", note);
var btns = qsa("[data-lot]", bar);
function set(mode) {
V50.lotMode = mode;
try { MC.store.set("money.lot.mode", mode); } catch (e) { MC.warn("money-app.js:3108 set", e); }
view.classList.toggle("v50-lot-real", mode === "real");
view.classList.toggle("v50-lot-sim", mode === "sim");
btns.forEach(function (b) { var on = b.getAttribute("data-lot") === mode; b.classList.toggle("is-on", on); b.setAttribute("aria-selected", String(on)); });
var rn = $("v50LotRealNote"), sn = $("v50LotSimNote");
if (rn) rn.hidden = mode !== "real";
if (sn) sn.hidden = mode !== "sim";
var want = mode === "real" ? "실전만" : "모의만";
var sb = qsa("#lotScopeRow .pill-btn").filter(function (b) { return b.textContent.trim() === want; })[0];
if (sb && typeof window.setLotScope === "function") { try { setLotScope(mode === "real" ? "real" : "sim", sb); } catch (e) { MC.warn("money-app.js:3117 set", e); } }
}
btns.forEach(function (b) { b.addEventListener("click", function () { set(b.getAttribute("data-lot")); }); });
var saved = "real";
try { saved = MC.store.get("money.lot.mode") || "real"; } catch (e) { MC.warn("money-app.js:3121 set", e); }
set(saved === "sim" ? "sim" : "real");
}

  /* ── F6: SEO 오늘의 액션 3개 ─────────────────────────────────── */
function renderSeoActions() {
if (typeof seoData === "undefined" || !seoData || typeof smxRows !== "function") return;
if ((typeof currentMode !== "undefined") && currentMode !== "seo") return;
var view = $("seoView");
if (!view) return;
var box = $("v50SeoActions");
if (!box) {
box = document.createElement("section");
box.id = "v50SeoActions";
var anchor = view.querySelector(":scope > .panel, :scope > section");
if (anchor) anchor.insertAdjacentElement("beforebegin", box); else view.insertBefore(box, view.firstChild);
}
var rows = smxRows();
var miss = rows.filter(function (r) { return r.miss > 0; }).sort(function (a, b) { return b.miss - a.miss; });
var picks = miss.slice(0, 3);
var items = picks.map(function (r, i) {
var arr = []; if (!r.g) arr.push("구글"); if (!r.n) arr.push("네이버"); if (!r.d) arr.push("다음");
return '<li><span class="n">' + (i + 1) + '</span><span class="t"><b>' + esc(r.title) + '</b> — ' + arr.join("·") + ' 미색인</span>'
+ '<button type="button" data-v50smx="' + r.i + '">색인 맵에서 보기</button></li>';
});
if (!items.length) items.push('<li><span class="n">1</span><span class="t">3포털 미색인 0편 — 새 글 발행과 내부링크 점검을 이어가세요</span></li>');
var stamp = String(seoData.updated_at || seoData.generated_at || "").slice(0, 16);
var html = '<div class="h"><span>오늘의 SEO 액션 3개</span><em>미색인 ' + miss.length + '편 중 우선 3편' + (stamp ? ' · 기준 ' + esc(stamp) : '') + '</em></div><ol>' + items.join("") + '</ol>';
if (box.__v50html !== html) {
box.__v50html = html;
box.innerHTML = html;
qsa("[data-v50smx]", box).forEach(function (b) {
b.addEventListener("click", function () {
var i = Number(b.getAttribute("data-v50smx"));
var t = document.querySelector('#smxGrid .smx-t[data-i="' + i + '"]');
if (t) { t.scrollIntoView({ block: "center" }); t.click(); }
});
});
}
}

  /* ── F8: 알림 쿨다운/이력 공유(localStorage) ─────────────────── */
var AL_KEY = "money.alertHistory.v1";
function alHistLoad() { try { var a = JSON.parse(MC.store.get(AL_KEY) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
function alHistSave(a) { try { MC.store.set(AL_KEY, JSON.stringify(a.slice(-100))); } catch (e) { MC.warn("money-app.js:3165 alHistSave", e); } }
function alHistAdd(id) { var a = alHistLoad(); a.push({ id: String(id), t: Date.now() }); alHistSave(a); try { paintAlHist(); } catch (e) { MC.warn("money-app.js:3166 alHistAdd", e); } }
function paintAlHist() {
var pop = $("v18HealthPop");
if (!pop) return;
var box = pop.querySelector(".v50-alhist");
if (!box) {
box = document.createElement("div");
box.className = "v50-alhist";
var anchor = pop.querySelector("#v17Health");
if (anchor) anchor.insertAdjacentElement("afterend", box); else pop.appendChild(box);
}
var all = alHistLoad();
var todayStr = new Date().toDateString();
var day = all.filter(function (x) { return new Date(x.t).toDateString() === todayStr; });
var recent = all.slice(-8).reverse();
var fmtT = function (t) { var d = new Date(t); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };
var nice = function (id) {
return String(id).replace("hit:", "목표가 도달 · ").replace("near:", "목표가 근접 · ").replace("btc38", "BTC 38일선 돌파");
};
var html = '<div class="h"><span>알림 이력</span><em>오늘 ' + day.length + '건 · 30분 쿨다운</em></div>'
+ (recent.length ? '<ul>' + recent.map(function (x) { return '<li><time>' + fmtT(x.t) + '</time><span>' + esc(nice(x.id)) + '</span></li>'; }).join("") + '</ul>'
: '<ul><li><span>기록된 알림이 없습니다</span></li></ul>');
if (box.__v50html !== html) { box.__v50html = html; box.innerHTML = html; }
}
V50.alerts = alHistLoad;
if (typeof window.alOnce === "function" && !window.alOnce.__v50) {
var baseOnce = window.alOnce;
window.alOnce = function (id) {
var r = baseOnce.apply(this, arguments);
if (r) alHistAdd(id);
return r;
};
window.alOnce.__v50 = true;
}
try {
if (window.V18 && typeof V18.healthOpen === "function" && !V18.healthOpen.__v50) {
var baseHO = V18.healthOpen;
V18.healthOpen = function () { var r = baseHO.apply(this, arguments); try { paintAlHist(); } catch (e) { MC.warn("money-app.js:3203 paintAlHist", e); } return r; };
V18.healthOpen.__v50 = true;
}
} catch (e) { MC.warn("money-app.js:3206 paintAlHist", e); }

  /* ── M7/M21: 오버레이·시트 뒤로가기 + html 스크롤 잠금 ────────── */
function initOverlays() {
var defs = [
{ name: "stockSheet", test: function () { var s = $("stockSheet"); return !!(s && s.classList.contains("on")); }, close: function () { if (typeof closeStockSheet === "function") closeStockSheet(); } },
{ name: "insSheet", test: function () { var s = $("insSheet"); return !!(s && s.classList.contains("on")); }, close: function () { if (typeof insClose === "function") insClose(); } },
{ name: "pal", test: function () { var s = $("palVeil"); return !!(s && s.classList.contains("on")); }, close: function () { if (typeof palClose === "function") palClose(); } },
{ name: "dayModal", test: function () { var s = $("v17DayModal"); return !!(s && !s.hidden); }, close: function () { var s = $("v17DayModal"); if (s) s.hidden = true; } },
{ name: "v21note", test: function () { var s = $("v21DHost"); return !!(s && s.getAttribute("aria-hidden") === "false"); }, close: function () { if (window.V21 && V21.noteClose) V21.noteClose(); } }
];
var openList = [], prev = {}, fromPop = false;
function check() {
defs.forEach(function (d) {
var now = false;
try { now = d.test(); } catch (e) { MC.warn("money-app.js:3221 check", e); }
if (now && !prev[d.name]) {
openList.push(d.name);
fromPop = false;
try { history.pushState({ v50ov: d.name }, ""); } catch (e) { MC.warn("money-app.js:3225 check", e); }
} else if (!now && prev[d.name]) {
var i = openList.lastIndexOf(d.name); if (i >= 0) openList.splice(i, 1);
if (!fromPop && history.state && history.state.v50ov) {
try { history.back(); } catch (e) { MC.warn("money-app.js:3229 check", e); }
}
}
prev[d.name] = now;
});
var any = defs.some(function (d) { try { return d.test(); } catch (e) { return false; } });
document.documentElement.classList.toggle("v50-lock", any);
if (!any && document.body.style.overflow === "hidden") { /* 열린 오버레이가 없으면 잠금 해제 */ document.body.style.overflow = ""; }
}
window.addEventListener("popstate", function () {
fromPop = true;
var name = openList.pop();
var d = defs.filter(function (x) { return x.name === name; })[0]
|| defs.filter(function (x) { try { return x.test(); } catch (e) { return false; } })[0];
if (d) { try { d.close(); } catch (e) { MC.warn("money-app.js:3243 check", e); } }
setTimeout(function () { check(); fromPop = false; }, 40);
});
var mo = new MutationObserver(function () { check(); });
["stockSheet", "insSheet", "palVeil", "v17DayModal", "v21DHost"].forEach(function (id) {
var el = $(id);
if (el && !el.__v50obs) { el.__v50obs = 1; mo.observe(el, { attributes: true, attributeFilter: ["class", "hidden", "aria-hidden"] }); }
});
MC.every("v50obs", 1200, function () {
["stockSheet", "insSheet", "palVeil", "v17DayModal", "v21DHost"].forEach(function (id) {
var el = $(id);
if (el && !el.__v50obs) { el.__v50obs = 1; mo.observe(el, { attributes: true, attributeFilter: ["class", "hidden", "aria-hidden"] }); }
});
});
MC.every("v50check", 300, check);
check();
}

  /* ── M8: 메모 타임라인 최신 자동 스크롤 + '최신 →' ─────────────── */
  /* v66 — 끝까지 스크롤하면 왼쪽 첫 카드가 3px 토막으로 잘려 보이던 것: 카드 시작 경계에 맞춘다 */
function noteTimelineSnap(tl) {
if (!tl) return;
try {
var tr = tl.getBoundingClientRect(), items = tl.querySelectorAll(".ntl-item");
for (var i = 0; i < items.length; i++) {
var r = items[i].getBoundingClientRect();
if (r.right > tr.left + 2 && r.left < tr.left - 2) { tl.scrollLeft -= (tr.left - r.left); break; }
}
} catch (e) { MC.warn("noteTimelineSnap", e); }
}
function noteTimelineLatest(tl, smooth) {
if (!tl) return;
try { tl.scrollTo({ left: tl.scrollWidth, behavior: smooth ? "smooth" : "auto" }); } catch (e) { tl.scrollLeft = tl.scrollWidth; }
if (smooth) setTimeout(function () { noteTimelineSnap(tl); }, 460); else noteTimelineSnap(tl);
}
function noteTimelineInit() {
if ((typeof currentMode !== "undefined") && currentMode !== "notes") return;
var tl = $("noteTimeline");
if (!tl || !tl.querySelector(".ntl-item")) return;
if (!V50.ntlInit) {
V50.ntlInit = true;
requestAnimationFrame(function () { try { noteTimelineLatest(tl, false); } catch (e) { MC.warn("money-app.js:3268 noteTimelineInit", e); } });
}
/* v66 — 타임라인이 늦게 다시 그려져도(메모 로드·확장 렌더) 항상 카드 경계에 맞춰 최신으로 붙인다 */
if (!tl.__ntlObs && window.MutationObserver) {
tl.__ntlObs = new MutationObserver(function () { try { noteTimelineLatest(tl, false); } catch (e) { MC.warn("noteTimelineObs", e); } });
tl.__ntlObs.observe(tl, { childList: true });
}
if (!tl.parentElement.querySelector(".v50-ntl-latest")) {
var b = document.createElement("button");
b.type = "button"; b.className = "v50-ntl-latest"; b.textContent = "최신 →";
b.addEventListener("click", function () { noteTimelineLatest(tl, true); });
tl.insertAdjacentElement("afterend", b);
}
}

  /* ── M9: 태그바 상위 6개 + 더보기 ──────────────────────────────── */
function tagFold() {
if ((typeof currentMode !== "undefined") && currentMode !== "notes") return;
var bar = $("v17TagBar");
if (!bar) return;
var chips = qsa("[data-ntag]", bar);
if (chips.length <= 6) { var oldMore = bar.querySelector(".v50-tag-more"); if (oldMore) oldMore.remove(); chips.forEach(function (c) { c.style.display = ""; }); return; }
var expanded = !!V50.tagsOpen;
chips.forEach(function (c, i) { c.style.display = (!expanded && i >= 6) ? "none" : ""; });
if (!expanded) {
var onIdx = chips.findIndex(function (c) { return c.classList.contains("is-on"); });
if (onIdx >= 6) { chips.forEach(function (c, i) { c.style.display = (i === onIdx) ? "" : "none"; }); }
}
var more = bar.querySelector(".v50-tag-more");
if (!more) {
more = document.createElement("button");
more.type = "button"; more.className = "v50-tag-more";
more.addEventListener("click", function () { V50.tagsOpen = !V50.tagsOpen; tagFold(); });
bar.appendChild(more);
}
more.textContent = expanded ? "접기 ▴" : "더보기 +" + (chips.length - 6);
}

  /* ── M10: 매매일지 sticky 검색/정렬 + 24장씩 점진 렌더 ────────── */
function ensureJSticky() {
if ($("v50JSticky")) return;
var pane = $("jSymbolsPane");
if (!pane) return;
var bar = document.createElement("div");
bar.id = "v50JSticky";
bar.innerHTML = '<input class="v50-js-in" type="search" placeholder="종목명 검색" aria-label="매매일지 종목 검색" autocomplete="off">'
+ '<select class="v50-js-sort" aria-label="정렬"><option value="recent">최신순</option><option value="high">수익 큰 순</option><option value="low">손실 큰 순</option></select>';
pane.insertAdjacentElement("beforebegin", bar);
var inp = bar.querySelector(".v50-js-in"), sel = bar.querySelector(".v50-js-sort");
inp.addEventListener("input", function () {
var src = $("searchInput"); if (src && src.value !== inp.value) src.value = inp.value;
if (typeof renderJournal === "function") renderJournal();
});
sel.addEventListener("change", function () {
var src = $("jSortSelect"); if (src) src.value = sel.value;
if (typeof renderJournal === "function") renderJournal();
});
}
function syncJSticky() {
var bar = $("v50JSticky");
if (!bar) return;
var inp = bar.querySelector(".v50-js-in"), sel = bar.querySelector(".v50-js-sort");
var src = $("searchInput"), src2 = $("jSortSelect");
if (src && inp && document.activeElement !== inp && inp.value !== src.value) inp.value = src.value;
if (src2 && sel && sel.value !== src2.value) sel.value = src2.value;
}
function afterJournalRender() {
ensureJSticky();
syncJSticky();
var pane = $("jSymbolsPane");
if (!pane) return;
var cards = Array.prototype.slice.call(pane.children).filter(function (c) { return c.classList.contains("sym-card"); });
if (!cards.length) return;
var jt = (typeof jTab !== "undefined") ? jTab : "";
if (jt && jt !== "symbols") { cards.forEach(function (c) { c.classList.remove("v50-jhide"); }); var b0 = pane.parentElement.querySelector(".v50-jmore[data-jmore]"); if (b0) b0.style.display = "none"; return; }
var sig = [($("searchInput") || {}).value || "", ($("jSortSelect") || {}).value || "", (typeof jOutcome !== "undefined" ? jOutcome : ""), (typeof jSource !== "undefined" ? jSource : "")].join("|");
if (V50.jSig !== sig) { V50.jSig = sig; V50.jShown = 24; }
var shown = V50.jShown || 24;
cards.forEach(function (c, i) { c.classList.toggle("v50-jhide", i >= shown); });
var btn = pane.parentElement.querySelector(".v50-jmore[data-jmore]");
if (cards.length > 24) {
if (!btn) {
btn = document.createElement("button");
btn.type = "button"; btn.className = "v50-jmore"; btn.setAttribute("data-jmore", "1");
btn.addEventListener("click", function () { V50.jShown = (V50.jShown || 24) + 24; afterJournalRender(); });
pane.insertAdjacentElement("afterend", btn);
}
btn.style.display = shown < cards.length ? "" : "none";
btn.textContent = "더 보기 · " + Math.min(24, cards.length - shown) + "장 더 (" + shown + "/" + cards.length + ")";
} else if (btn) btn.style.display = "none";
}
if (typeof window.renderJournal === "function" && !window.renderJournal.__v50) {
var baseRJ = window.renderJournal;
window.renderJournal = function () {
var r = baseRJ.apply(this, arguments);
try { afterJournalRender(); } catch (e) { MC.warn("money-app.js:3358 afterJournalRender", e); }
try { renderJournalExtras(); } catch (e) { MC.warn("money-app.js:3359 afterJournalRender", e); }
return r;
};
window.renderJournal.__v50 = true;
}

  /* ── M16: 히어로 스파크라인 aria + 탭 이동 ─────────────────────── */
function heroSparkBind() {
var box = $("heroSparkBox");
if (!box) return;
if (!box.__v50) {
box.__v50 = 1;
box.setAttribute("role", "img");
box.setAttribute("tabindex", "0");
box.title = "최근 7일 자산 흐름 — 눌러서 자산추이 보기";
var go = function () {
var perf = $("perfCard");
var b = qsa("#perfCard .period-row .p-btn").filter(function (x) { return x.textContent.trim() === "1주"; })[0];
if (perf) perf.scrollIntoView({ behavior: (window.V17 && V17.motion && V17.motion()) ? "smooth" : "auto", block: "start" });
if (b && typeof setPeriod === "function") setPeriod("1w", b);
};
box.addEventListener("click", go);
box.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
}
try {
if (typeof hpSeries === "function") {
var pts = hpSeries();
if (pts && pts.length >= 2) {
var a = pts[0].v, b2 = pts[pts.length - 1].v;
var pct = a ? ((b2 - a) / a) * 100 : 0;
box.setAttribute("aria-label", "최근 7일 총자산 " + Math.round(a).toLocaleString() + "원 → " + Math.round(b2).toLocaleString() + "원 (" + (pct >= 0 ? "+" : "") + pct.toFixed(1) + "%) — 눌러서 자산추이 보기");
}
}
} catch (e) { MC.warn("money-app.js:3392 heroSparkBind", e); }
}

  /* ── U4: 모바일 포트폴리오 기본 접힘 + 세그먼트 + 종목 4개 접기 ── */
function ensureSegNav() {
if ($("v50SegNav")) return;
var tabs = $("acctTabs");
if (!tabs) return;
var nav = document.createElement("nav");
nav.id = "v50SegNav";
nav.setAttribute("aria-label", "포트폴리오 바로가기");
var items = [["요약", "portfolioView .hero"], ["보유", "holdGridAnchor"], ["차트", "perfCard"], ["배당", "divCard"], ["젠포트", "genportSection"], ["진단", "xrayCard"]];
items.forEach(function (it) {
var b = document.createElement("button");
b.type = "button"; b.textContent = it[0];
b.addEventListener("click", function () {
var el = it[1] === "holdGridAnchor" ? document.querySelector("#portfolioView .hold-grid") : document.querySelector("#" + it[1]);
if (!el) return;
qsa("button", nav).forEach(function (x) { x.classList.remove("is-on"); });
b.classList.add("is-on");
el.scrollIntoView({ behavior: "auto", block: "start" });
});
nav.appendChild(b);
});
tabs.insertAdjacentElement("afterend", nav);
}
function sectionFold() {
var ids = ["xrayCard", "watchCard", "transferSummaryCard", "genportSection", "divCard", "mktCard", "leadCard", "insightStrip", "acctCard", "v17System", "v17TradeFeed"];
var mobile = isMobile();
ids.forEach(function (id) {
var el = $(id);
if (!el) return;
var head = el.querySelector(":scope > .sec-head, :scope > .card-head, :scope > .tm-head");
if (!head) return;
if (!head.querySelector(".v50-fold-btn")) {
var b = document.createElement("button");
b.type = "button"; b.className = "v50-fold-btn";
b.addEventListener("click", function (e) {
e.stopPropagation();
var folded = el.classList.toggle("v50-sec-folded");
V50.fold[id] = folded;
paintFoldBtns();
});
head.appendChild(b);
}
if (mobile) {
if (V50.fold[id] === undefined) V50.fold[id] = true;
if (el.classList.contains("v50-sec-folded") !== !!V50.fold[id]) el.classList.toggle("v50-sec-folded", !!V50.fold[id]);
} else if (el.classList.contains("v50-sec-folded")) {
el.classList.remove("v50-sec-folded");
}
});
paintFoldBtns();
}
function paintFoldBtns() {
qsa(".v50-fold-btn").forEach(function (b) {
var el = b.closest("section, .panel");
var folded = el && el.classList.contains("v50-sec-folded");
var t = folded ? "펼치기 ▾" : "접기 ▴";
      // v64 — 같은 값을 다시 대입해도 textContent·setAttribute 는 DOM 변경으로 잡혀
      //        MutationObserver → postRender → 다시 여기 … 90ms 무한 루프를 만들었다. 바뀔 때만 쓴다.
if (b.textContent !== t) b.textContent = t;
var ae = String(!folded);
if (b.getAttribute("aria-expanded") !== ae) b.setAttribute("aria-expanded", ae);
});
}
function rowFold() {
if (!isMobile()) return;
["kwRows", "isaRows", "tossRows", "miraeRows", "okxRows"].forEach(function (id) {
var box = $(id);
if (!box) return;
var rows = Array.prototype.slice.call(box.children).filter(function (c) { return c.classList.contains("holding-row"); });
var host = box.parentElement;
var old = host ? host.querySelector('.v50-rowmore[data-for="' + id + '"]') : null;
if (rows.length <= 2) {
if (old) old.remove();
rows.forEach(function (r) { r.classList.remove("v50-jhide"); });
return;
}
var exp = !!V50.rowExp[id];
rows.forEach(function (r, i) { var hide = !exp && i >= 2; if (r.classList.contains("v50-jhide") !== hide) r.classList.toggle("v50-jhide", hide); });
if (!old && host) {
old = document.createElement("button");
old.type = "button"; old.className = "v50-jmore v50-rowmore"; old.setAttribute("data-for", id);
old.addEventListener("click", function (e) { e.stopPropagation(); V50.rowExp[id] = !V50.rowExp[id]; old.remove(); rowFold(); });
box.insertAdjacentElement("afterend", old);
}
if (old) old.textContent = exp ? "접기 ▴" : "+ " + (rows.length - 2) + "종목 더 보기";
});
}

  /* ── M34: 스크롤 시 1행 sticky 계좌 칩 바 ─────────────────────── */
function ensureAcctBar() {
if ($("v50AcctBar")) return;
var src = $("acctTabs");
if (!src) return;
var bar = document.createElement("div");
bar.id = "v50AcctBar";
bar.setAttribute("role", "navigation");
bar.setAttribute("aria-label", "계좌 빠른 전환");
qsa(".pill-btn", src).forEach(function (b, i) {
var c = document.createElement("button");
c.type = "button"; c.className = "pill-btn"; c.textContent = b.textContent.trim(); c.setAttribute("data-i", i);
c.addEventListener("click", function () {
var orig = qsa(".pill-btn", src)[i];
if (orig) { orig.click(); syncAcctBar(); }
});
bar.appendChild(c);
});
document.body.appendChild(bar);
window.addEventListener("scroll", onScrollAcctBar, { passive: true });
}
function syncAcctBar() {
var bar = $("v50AcctBar"), src = $("acctTabs");
if (!bar || !src) return;
var arr = qsa(".pill-btn", src);
var act = -1;
arr.forEach(function (b, i) { if (b.classList.contains("active")) act = i; });
qsa(".pill-btn", bar).forEach(function (b, i) { b.classList.toggle("active", i === act); });
}
function onScrollAcctBar() {
var bar = $("v50AcctBar");
if (!bar) return;
var m = (typeof currentMode !== "undefined") ? currentMode : "portfolio";
var show = window.innerWidth <= 860 && m === "portfolio" && window.scrollY > 420;
if (bar.classList.contains("is-on") !== show) {
bar.classList.toggle("is-on", show);
if (show) syncAcctBar();
}
}

  /* ── M13: 모바일 SEO 색인 맵 기본 '미색인만' ──────────────────── */
function seoMobileDefault() {
if ((typeof currentMode !== "undefined") && currentMode !== "seo") return;
if (!window.matchMedia("(max-width: 640px)").matches) return;
if (V50.smxInit) return;
if (typeof V14 === "undefined" || !V14.smx) return;
V50.smxInit = true;
if (V14.smx.f === "all") {
var b = document.querySelector('.smx-filter [data-smx="unidx"]');
if (b && typeof smxFilterSet === "function") smxFilterSet("unidx", b);
}
}

  /* ── U6: 금액 두 번 탭/클릭 → 클립보드 복사 ────────────────────── */
function initCopy() {
document.addEventListener("click", function (e) {
if (e.detail >= 2 && e.target && e.target.closest && e.target.closest("#totalVal, .h-val, .h-cur, .acct .val, .sh-px, .dv-hero-amt")) {
e.preventDefault(); e.stopPropagation();
}
}, true);
document.addEventListener("dblclick", function (e) {
var el = e.target && e.target.closest && e.target.closest("#totalVal, .h-val, .h-cur, .acct .val, .sh-px, .dv-hero-amt");
if (!el) return;
e.preventDefault(); e.stopPropagation();
      // #totalVal 오도미터·.h-val·.h-cur 는 원래 값을 dataset 에 둔다 — textContent 는 숫자 조각(0~9)이라 엉뚱한 수가 된다.
var masked = (el.textContent || "").indexOf("•") >= 0;
var raw = masked ? "" : ((el.dataset && (el.dataset.v || el.dataset.px)) || (el.textContent || "").replace(/[^0-9.\-]/g, ""));
if (!raw) return;
var val = Math.round(Number(raw));
var txt = String(val);
var done = function () { if (typeof toast === "function") toast("금액 복사", val.toLocaleString() + "원", "hit", 1500); };
if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done).catch(function (er) { MC.warn("promise catch", er); });
});
}

  /* ── M3: 맨 위로 버튼 스크롤 정지 시 페이드아웃 ───────────────── */
function initToTop() {
var t = null;
window.addEventListener("scroll", function () {
var b = $("toTop");
if (!b) return;
b.classList.remove("is-idle");
clearTimeout(t);
t = setTimeout(function () { b.classList.add("is-idle"); }, 2600);
}, { passive: true });
}

  /* ── postRender: 화면이 그려진 뒤 후처리(한 번에 모아서) ───────── */
var postTimer = null;
function schedulePost() {
if (postTimer) return;
postTimer = setTimeout(function () { postTimer = null; postRender(); }, 90);
}
V50.schedulePost = schedulePost;
function postRender() {
if (document.hidden) return;
var step = function (fn) { try { fn(); } catch (e) { MC.warn("v50:", e && e.message); } };
step(syncTitle);
step(paintPartial);
step(mergeDiag);
step(movePeriodTable);
step(compactInsight);
step(allocClickable);
step(feedEmpty);
step(ensureSegNav);
step(sectionFold);
step(rowFold);
step(ensureAcctBar);
step(onScrollAcctBar);
step(heroSparkBind);
step(arrowify);
step(function () {
var m = (typeof currentMode !== "undefined") ? currentMode : "";
if (m === "journal") { ensureJSticky(); syncJSticky(); renderJournalExtras(); }
if (m === "portfolio") { renderDivNet(); }
if (m === "notes") { noteTimelineInit(); tagFold(); }
if (m === "lottery") { ensureLotToggle(); }
if (m === "seo") { seoMobileDefault(); renderSeoActions(); }
});
step(paintAlHist);
}
V50.postRender = postRender;

  /* ── 초기화 ─────────────────────────────────────────────────── */
function init() {
try { syncTitle(); } catch (e) { MC.warn("money-app.js:3604 init", e); }
try { initOverlays(); } catch (e) { MC.warn("v50 overlays:", e && e.message); }
try { initCopy(); } catch (e) { MC.warn("money-app.js:3606 init", e); }
try { initToTop(); } catch (e) { MC.warn("money-app.js:3607 init", e); }
try { ensureAcctBar(); ensureSegNav(); } catch (e) { MC.warn("money-app.js:3608 init", e); }
try {
if (window.V17 && V17.newsBadges && !V17.newsBadges.__v50deb) {
var nb = V17.newsBadges;
V17.newsBadges = function () {
clearTimeout(V17.newsBadges.__v50t);
V17.newsBadges.__v50t = setTimeout(function () { try { nb(); } catch (e) { MC.warn("money-app.js:3614 init", e); } }, 1200);
};
V17.newsBadges.__v50deb = true;
}
} catch (e) { MC.warn("money-app.js:3618 init", e); }
    // 화면 조각이 새로 그려지면 후처리를 다시 맞춘다(자기 변경은 무시)
try {
var mo = new MutationObserver(function () {
if (V50.mutating) return;
schedulePost();
});
["portfolioView", "journalView", "notesView", "seoView", "lotteryView", "v18HealthPop"].forEach(function (id) {
var el = $(id);
if (el) mo.observe(el, { childList: true, subtree: true });
});
      // 우리 후처리 중 DOM 변경은 옵저버가 다시 부르지 않게 잠근다
var origPost = postRender;
postRender = function () { V50.mutating = true; try { origPost(); } finally { Promise.resolve().then(function () { V50.mutating = false; }); } };
V50.postRender = postRender;
} catch (e) { MC.warn("money-app.js:3633 init", e); }
document.addEventListener("v17:sync", schedulePost);
MC.onVisible(function () { if (!document.hidden) schedulePost(); })
setTimeout(schedulePost, 300);
setTimeout(schedulePost, 1200);
setTimeout(schedulePost, 2600);
setTimeout(schedulePost, 5000);
}
MC.registerBoot("v50", init, 1);
window.__v50 = V50;
})();


/* v61 — 키보드 단축키: 1~5 탭 · / 검색 · R 새로고침 · P 프라이버시 · T 테마 ( ? 는 core 가 안내 ) */
MC.bindShortcuts(function (e) {
  var k = e.key.toLowerCase();
  if (k === "/") { e.preventDefault(); if (typeof palOpen === "function") palOpen(); return; }
  if (k === "r") { location.reload(); return; }
  if (k === "p") { if (typeof privToggle === "function") privToggle(); return; }
  if (k === "t") { if (typeof themeToggle === "function") themeToggle(); return; }
  if (k >= "1" && k <= "5") {
    var tabs = [
      function () { setGroup("invest", null); setMode("portfolio", document.querySelector("#investSubNav .pill-btn")); },
      function () { setGroup("invest", null); var b = [...document.querySelectorAll("#investSubNav .pill-btn")].find(function (x) { return x.textContent.indexOf("매매일지") >= 0; }); setMode("journal", b || null); },
      function () { setGroup("lottery", null); },
      function () { setGroup("ops", null); setMode("notes", document.querySelector("#opsSubNav .pill-btn")); },
      function () { setGroup("ops", null); var b = [...document.querySelectorAll("#opsSubNav .pill-btn")].find(function (x) { return x.textContent.indexOf("SEO") >= 0; }); setMode("seo", b || null); }
    ];
    var f = tabs[+k - 1]; if (f) { try { f(); } catch (err) { MC.warn("shortcut " + k, err); } }
  }
});

/* v61 #92 — 오프라인 안내가 떠 있던 상태에서 연결이 돌아오면 자동으로 새로고침 */
window.addEventListener("online", function () { try { if (document.getElementById("netNoticeBar")) location.reload(); } catch (e) { MC.warn("online reload", e); } });

/* v61 #89 — 로컬 데이터 기준 시각과 지금 시각의 시차 경고(90분 이상 지연 · 시계 앞섬) */
(function () {
  function skew() {
    try {
      if (typeof payload === "undefined" || !payload || !payload.updated_at) return;
      var m = String(payload.updated_at).match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
      if (!m) return;
      var t = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime();
      var diff = Date.now() - t, el = document.getElementById("asOf");
      if (!el) return;
      var mins = Math.round(diff / 60000);
      var warn = diff > 90 * 60000 || diff < -10 * 60000;
      var chip = document.getElementById("mcSkewChip");
      if (warn) {
        if (!chip) {
          chip = document.createElement("span"); chip.id = "mcSkewChip"; chip.setAttribute("role", "status");
          chip.style.cssText = "font-size:11px;font-weight:700;color:var(--warn,#a4791f);margin-left:6px;white-space:nowrap";
          el.parentNode.insertBefore(chip, el);
        }
        chip.textContent = diff < 0 ? "시계 " + Math.abs(mins) + "분 앞섬" : ((window.innerWidth <= 390 ? "" : "기준 ") + mins + "분 전");
        chip.title = "로컬 data.json 기준 시각 " + payload.updated_at + " · 5초 시세는 별도 반영됩니다";
      } else if (chip) chip.remove();
    } catch (e) { MC.warn("skew", e); }
  }
  MC.every("skewCheck", 60000, skew);
  MC.registerBoot("skewCheck", skew, 800);
})();

/* ═══ v61 extras · 공통 접근성 보강 — 36 포커스 트랩/ESC · 37 aria-live · 38 아이콘 버튼 aria-label · 39 차트 SVG role=img ═══ */
(function () {
  var MC = window.MoneyCore; if (!MC || window.__v61A11y) return; window.__v61A11y = true;
  var $ = function (id) { return document.getElementById(id); };

  /* #37 실시간 시세·총자산 낭독용 aria-live 영역 */
  if (!$("v61LiveAnn")) {
    var ann = document.createElement("div"); ann.id = "v61LiveAnn"; ann.className = "sr-only";
    ann.setAttribute("aria-live", "polite"); ann.setAttribute("aria-atomic", "true");
    ann.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap";
    document.body.appendChild(ann);
  }
  var lastAnn = "";
  setInterval(function () {
    try {
      var tv = $("totalVal"), pp = $("periodPnl"), ann = $("v61LiveAnn");
      if (!tv || !ann) return;
      var total = tv.getAttribute("data-v") || tv.textContent || "";
      var txt = "총자산 " + Number(total).toLocaleString("ko-KR") + "원" + (pp ? " · " + (pp.textContent || "").replace(/\s+/g, " ").trim() : "");
      if (txt !== lastAnn && total) { lastAnn = txt; ann.textContent = txt; }
    } catch (e) { MC.warn("v61 aria live", e); }
  }, 15000);
  // 토스트 컨테이너는 두 화면 모두 aria-live 유지
  ["toastWrap", "dashToast"].forEach(function (id) { var el = $(id); if (el && !el.getAttribute("aria-live")) el.setAttribute("aria-live", "polite"); });

  /* #36 모달·드로어 포커스 트랩 + ESC 닫기 (열림 감지) */
  var trapStack = [];
  function attachTraps() {
    var map = [["palVeil", function () { if (typeof palClose === "function") palClose(); }],
               ["fxPop", null],
               ["mcUiVeil", null], ["mcScVeil", null], ["mcDiagPanel", null], ["v61GoalVeil", null]];
    map.forEach(function (pair) {
      var el = $(pair[0]); if (!el || el.__trap) return; el.__trap = true;
      var close = function () { if (pair[1]) pair[1](); else if (el.id === "mcDiagPanel" || el.id === "mcScVeil") el.remove(); else if (el.id === "fxPop") { if (typeof fxPopHide === "function") fxPopHide(); } else MC.ui.close(); };
      MC.trapFocus(el, close);
    });
    // 역할 기반 다이얼로그(주식 상세 시트 등) — 처음 열릴 때 트랩 부착
    document.querySelectorAll('[role="dialog"], .sheet, .drawer').forEach(function (el) {
      if (el.__trap) return; el.__trap = true;
      MC.trapFocus(el, function () {
        var x = el.querySelector("[data-close], .sh-x, .sheet-x, .close, button[aria-label*='닫기']");
        if (x) x.click(); else if (typeof closeStockSheet === "function") closeStockSheet();
      });
    });
  }

  /* #38 아이콘 전용 버튼 aria-label 누락 점검 + 툴팁 통일 */
  function labelIconButtons(root) {
    (root || document).querySelectorAll("button").forEach(function (b) {
      var txt = (b.textContent || "").replace(/\s+/g, " ").trim();
      var has = b.getAttribute("aria-label");
      if (txt || has) { if (has && !b.getAttribute("title")) b.setAttribute("title", has); return; }
      var lbl = b.getAttribute("title") || (b.querySelector("[aria-label]") || {}).getAttribute && b.querySelector("[aria-label]").getAttribute("aria-label") || "";
      if (!lbl) { var svg = b.querySelector("svg"); lbl = svg ? (svg.getAttribute("aria-label") || "") : ""; }
      if (!lbl && b.id) lbl = ({ hvList: "목록 보기", hvHeat: "히트맵 보기", cmdBtn: "검색 열기", themeBtn: "테마 전환", privBtn: "금액 가리기", installBtn: "앱 설치", toTop: "맨 위로" })[b.id] || b.id;
      if (!lbl) lbl = "버튼";
      b.setAttribute("aria-label", lbl); if (!b.getAttribute("title")) b.setAttribute("title", lbl);
    });
  }

  /* #39 차트 SVG role="img" + 동적 aria-label */
  function labelCharts() {
    document.querySelectorAll("svg").forEach(function (s) {
      if (s.getAttribute("aria-hidden") === "true") return;
      if (!s.getAttribute("role")) s.setAttribute("role", "img");
      if (s.getAttribute("aria-label")) return;
      var parent = s.parentElement || {};
      var lbl = (parent.getAttribute && (parent.getAttribute("aria-label") || parent.getAttribute("title"))) || s.id || "차트";
      s.setAttribute("aria-label", String(lbl).slice(0, 120));
    });
    try {
      var L = window.__lastChart;
      var big = document.querySelector("#assetChartSvg, #chartSvg, svg.chart-svg, #perfCard svg");
      if (big && L && L.points && L.points.length) {
        var first = L.points[0], last = L.points[L.points.length - 1];
        var a = last ? (last.asset != null ? last.asset : last.total) : null, b0 = first ? (first.asset != null ? first.asset : first.total) : null;
        big.setAttribute("aria-label", "자산 추이 차트 — " + String(L.label || "") + " · " + (b0 != null && a != null ? "시작 " + Number(b0).toLocaleString("ko-KR") + "원 → 현재 " + Number(a).toLocaleString("ko-KR") + "원" : "데이터 " + L.points.length + "개"));
      }
    } catch (e) { MC.warn("v61 chart aria", e); }
  }

  function sweep() { try { attachTraps(); labelIconButtons(); labelCharts(); } catch (e) { MC.warn("v61 a11y", e); } }
  MC.registerBoot("v61a11y", sweep, 700);
  MC.every("v61a11ySync", 2500, sweep);
  ["money:series", "money:archive", "notes:full", "worklog:full"].forEach(function (ev) { document.addEventListener(ev, function () { try { labelCharts(); } catch (e) { MC.warn("a11y ev", e); } }); });
})();


/* ════════════════════════════════════════════════════════════════════════
   v66 — ext 청크(복권·메모·SEO·작업일지 v17/v21 확장) 로드 복구.
   v61 코드 스플리팅 때 chunks/ext-seo-lottery.js 가 어디서도 loadChunk 되지 않아
   v17C·v21 확장(3포털 색인 레이더, 색인 레이더 매트릭스, 복권 모의투자 보드,
   뮤즈 작업일지 보드, 작업일지 실시간 피드 등)이 통째로 빠져 있었다.
   · 부팅 뒤 작은 view 조각 5개를 먼저 주입하고 ext 를 받는다(ext 내부 빌더가 각 탭 호스트를 찾게).
   · loadSeo/loadNotes/loadLottery/loadWorklog 가 끝나면 전역 render* 체인을 한 번 더 호출해
     청크 내부 함수 호출로 건너뛰었던 v14/v17/v21 래퍼들을 태운다.
   ════════════════════════════════════════════════════════════════════════ */
(function () {
  var MC = window.MoneyCore;
  if (!MC || window.__v66ext) return; window.__v66ext = true;
  function afterExt(name, fn) {
    return MC.loadChunk("ext").then(function () { try { fn(); } catch (e) { MC.warn("v66 ext post " + name, e); } });
  }
  function hookLoad(name, fn) {
    var orig = window[name];
    if (typeof orig !== "function" || orig.__v66) return;
    var w = function () {
      var r = orig.apply(this, arguments);
      var run = function () { afterExt(name, fn); };
      if (r && typeof r.then === "function") r.then(run, run); else setTimeout(run, 0);
      return r;
    };
    w.__v66 = true;
    window[name] = w;
  }
  hookLoad("loadSeo", function () { if (typeof window.renderSeo === "function") window.renderSeo(); });
  hookLoad("loadNotes", function () { if (typeof window.renderNotes === "function") window.renderNotes(); });
  hookLoad("loadLottery", function () { if (typeof window.renderLottery === "function") window.renderLottery(); });
  hookLoad("loadWorklog", function () {
    if (window.V17 && typeof V17.museRender === "function") V17.museRender();
    if (window.V17 && typeof V17.noteFilters === "function" && currentMode === "notes") V17.noteFilters();
  });
  MC.registerBoot("v66ext", function () {
    var views = ["journal", "lottery", "notes", "seo", "worklog"];
    Promise.all(views.map(function (n) { return MC.loadView(n); })).then(function () {
      return MC.loadChunk("ext");
    }).then(function () {
      try { if (window.V21 && typeof V21.lotteryExtras === "function") V21.lotteryExtras(); } catch (e) { MC.warn("v66 lottery extras", e); }
      try { if (window.V21 && typeof V21.seoTopRender === "function" && typeof seoData !== "undefined" && seoData) V21.seoTopRender(); } catch (e) { MC.warn("v66 seo top", e); }
      try { if (currentMode === "worklog" && window.V17 && typeof V17.museRender === "function") V17.museRender(); } catch (e) { MC.warn("v66 muse", e); }
      try {
        var sel = document.getElementById("wlDateSel");
        if (sel && !sel.__v66muse) {
          sel.__v66muse = true;
          sel.addEventListener("change", function () { setTimeout(function () { try { if (window.V17 && typeof V17.museRender === "function") V17.museRender(); } catch (e) { MC.warn("v66 muse change", e); } }, 120); });
        }
      } catch (e) { MC.warn("v66 muse bind", e); }
    });
  }, 60);
})();
