/* Money v61 chunk: lottery (자동 생성 — build_split.py) */
(function (MC) {
MC.__register("lottery", { getTickets: getTickets, setTickets: setTickets, ballColor: ballColor, renderLottoBalls: renderLottoBalls, renderPensionBalls: renderPensionBalls, lotMergeArchive: lotMergeArchive, loadLottery: loadLottery, seedRecommendedTickets: seedRecommendedTickets, setLotType: setLotType, gradeTicket: gradeTicket, renderLottery: renderLottery, renderGeneratedPicks: renderGeneratedPicks, savePick: savePick, saveManualTicket: saveManualTicket, deleteTicket: deleteTicket, renderTickets: renderTickets, nextDrawAt: nextDrawAt, lotNextRound: lotNextRound, ddayStart: ddayStart, ddayTick: ddayTick, ddayMark: ddayMark, lotPickFromDday: lotPickFromDday, lotHeatRender: lotHeatRender, lotHeatPick: lotHeatPick, lotHeatDetail: lotHeatDetail, lotAnaParsed: lotAnaParsed, lotAnaPicksRender: lotAnaPicksRender, lotAnaPick: lotAnaPick, lotAnaClear: lotAnaClear, lotAnaRun: lotAnaRun, setLotScope: setLotScope, renderLotFlow: renderLotFlow, llRound: llRound, llRandom6: llRandom6, llBallEl: llBallEl, llPaint: llPaint, llMetaPaint: llMetaPaint, llHeatPaint: llHeatPaint, llSyncInput: llSyncInput, llSet: llSet, llClear: llClear, llRemove: llRemove, llToggle: llToggle, llPushBall: llPushBall, llDrawOne: llDrawOne, llDrawFive: llDrawFive, llSave: llSave, llRefresh: llRefresh, llBindPickRows: llBindPickRows, pyMt: pyMt, v15Lotto: v15Lotto, llV15Note: llV15Note, llSetMode: llSetMode, llV15Five: llV15Five, lotInsDraws: lotInsDraws, lotInsCurrent: lotInsCurrent, lotInsSet: lotInsSet, lotInsStep: lotInsStep, lotInsFromInput: lotInsFromInput, curRoundOf: curRoundOf, lotBallsHit: lotBallsHit, lotPenBallsHit: lotPenBallsHit, lotInsMine: lotInsMine, liCell: liCell, lotInsRender: lotInsRender, lotTaxOf: lotTaxOf, lotTaxRateLabel: lotTaxRateLabel, lotPenTax: lotPenTax, wonKr: wonKr, lotTaxPills: lotTaxPills, lotTaxSetType: lotTaxSetType, lotTaxNetHtml: lotTaxNetHtml, lotTaxEdit: lotTaxEdit, lotTaxRender: lotTaxRender, lfBind: lfBind });

function getTickets() {
try { return JSON.parse(MC.store.get(LOT_STORE_KEY) || "[]"); }
catch { return []; }
}
function setTickets(arr) {
MC.store.set(LOT_STORE_KEY, JSON.stringify(arr));
}

function ballColor(n) {
if (n <= 10) return "b-y";
if (n <= 20) return "b-b";
if (n <= 30) return "b-r";
if (n <= 40) return "b-g";
return "b-gr";
}
function renderLottoBalls(nums, bonus) {
let html = nums.map(n => `<span class="ball ${ballColor(n)}">${n}</span>`).join("");
if (bonus !== undefined) html += `<span style="font-size:12px;color:var(--ink-3);">+</span><span class="ball ${ballColor(bonus)}">${bonus}</span>`;
return `<div class="ball-row">${html}</div>`;
}
function renderPensionBalls(grp, numStr) {
return `<div class="ball-row"><span class="ball b-grp">${grp}조</span>${numStr.split("").map(d => `<span class="ball b-pt">${d}</span>`).join("")}</div>`;
}

function lotMergeArchive() {
if (lotArchiveBusy || !lotData || !lotData.archive) return lotArchiveBusy;
lotArchiveBusy = fetch("./lottery-archive.json?t=" + Date.now())
.then(r => r.ok ? r.json() : null)
.then(j => {
if (!j || !lotData) return;
["lotto", "pension"].forEach(k => {
const cur = (lotData[k] && lotData[k].draws) || [];
const seen = new Set(cur.map(d => d.round));
const old = ((j[k] && j[k].draws) || []).filter(d => !seen.has(d.round));
if (lotData[k]) lotData[k].draws = cur.concat(old).sort((a, b) => Number(b.round) - Number(a.round));
});
lotData.archiveLoaded = true;
renderLottery();
document.dispatchEvent(new Event("lottery:full"));
}).catch(function (er) { MC.warn("promise catch", er); });
return lotArchiveBusy;
}
async function loadLottery() {
if (lotData) { renderLottery(); return; }
try {
const res = await fetch("./lottery.json?t=" + Date.now());
lotData = await res.json();
seedRecommendedTickets();
generatedPicks = (lotData.recommended && lotData.recommended[lotType]) ? lotData.recommended[lotType] : [];
renderLottery();
setTimeout(lotMergeArchive, 120);
} catch (e) {
document.getElementById("lotPatternBody").innerHTML = `<div style="color:var(--ink-3);font-size:13px;">복권 데이터를 불러오지 못했습니다</div>`;
}
}

function seedRecommendedTickets() {
if (!lotData) return;
const src = lotData.history_picks || lotData.recommended;
if (!src) return;
let tickets = getTickets().filter(t => !(String(t.id).startsWith("rec_") && !t.purchased));
let changed = false;
(src.lotto || []).forEach((p, idx) => {
if (!p.purchased && !p.simulated) return;
const i = p.idx !== undefined ? p.idx : idx;
const id = `rec_lotto_${p.round}_${i}`;
const existing = tickets.find(t => t.id === id);
const meta = p.purchased
? { purchased: true, simulated: false }
: { purchased: false, simulated: true, simulated_at: p.simulated_at };
if (!existing) {
tickets.push(Object.assign({ id, type: "lotto", round: p.round, nums: p.nums, created: "2026-11-23" }, meta));
changed = true;
} else {
existing.nums = p.nums;
Object.assign(existing, meta);
changed = true;
}
});
(src.pension || []).forEach((p, idx) => {
if (!p.purchased && !p.simulated) return;
const i = p.idx !== undefined ? p.idx : idx;
const id = `rec_pension_${p.round}_${i}`;
const existing = tickets.find(t => t.id === id);
const meta = p.purchased
? { purchased: true, simulated: false }
: { purchased: false, simulated: true, simulated_at: p.simulated_at };
if (!existing) {
tickets.push(Object.assign({ id, type: "pension", round: p.round, group: p.group, num: p.num, created: "2026-11-23" }, meta));
changed = true;
} else {
existing.group = p.group;
existing.num = p.num;
Object.assign(existing, meta);
changed = true;
}
});
setTickets(tickets);
}

function setLotType(type, btn) {
lotType = type;
generatedPicks = (lotData && lotData.recommended && lotData.recommended[lotType]) ? lotData.recommended[lotType] : [];
btn.parentElement.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
btn.classList.add("active");
renderLottery();
}

function gradeTicket(tk) {
if (!lotData) return { status: "대기", prize: 0 };
if (tk.type === "lotto") {
const draw = lotData.lotto.draws.find(d => d.round === tk.round);
if (!draw) return { status: "추첨 대기", prize: 0 };
const matched = tk.nums.filter(n => draw.nums.includes(n)).length;
const hasBonus = tk.nums.includes(draw.bonus);
if (matched === 6) return { status: "1등 당첨!", prize: draw.first_amt || 2000000000, date: draw.date };
if (matched === 5 && hasBonus) return { status: "2등 당첨!", prize: 50000000, date: draw.date };
if (matched === 5) return { status: "3등 당첨!", prize: 1500000, date: draw.date };
if (matched === 4) return { status: "4등 (5만원)", prize: 50000, date: draw.date };
if (matched === 3) return { status: "5등 (5천원)", prize: 5000, date: draw.date };
return { status: `낙첨 (${matched}개)`, prize: 0, date: draw.date };
} else {
const draw = lotData.pension.draws.find(d => d.round === tk.round);
if (!draw) return { status: "추첨 대기", prize: 0 };
const n = tk.num, w = draw.num;
if (tk.group === draw.group && n === w) return { status: "1등 (월 700만)", prize: 1680000000, date: draw.date };
if (n === w) return { status: "2등 (월 100만)", prize: 120000000, date: draw.date };
if (n.slice(1) === w.slice(1)) return { status: "3등 (100만원)", prize: 1000000, date: draw.date };
if (n.slice(2) === w.slice(2)) return { status: "4등 (10만원)", prize: 100000, date: draw.date };
if (n.slice(3) === w.slice(3)) return { status: "5등 (5만원)", prize: 50000, date: draw.date };
if (n.slice(4) === w.slice(4)) return { status: "6등 (5천원)", prize: 5000, date: draw.date };
if (n.slice(5) === w.slice(5)) return { status: "7등 (1천원)", prize: 1000, date: draw.date };
return { status: "낙첨", prize: 0, date: draw.date };
}
}

function renderLottery() {
if (!lotData) return;
const allTickets = getTickets().filter(tk => tk.type === lotType);
      // v13 — 전체 / 실전만 / 모의만. 집계·목록·흐름 막대가 모두 같은 필터를 따른다.
const tickets = allTickets.filter(tk => lotScope === "all" || (lotScope === "real" ? !tk.simulated : Boolean(tk.simulated)));
const realCnt = allTickets.filter(tk => !tk.simulated).length;
const simCnt = allTickets.length - realCnt;
const scopeTxt = lotScope === "real" ? "실전만" : lotScope === "sim" ? "모의만" : "실전 + 모의 합산";
const scopeMeta = document.getElementById("lotScopeMeta");
if (scopeMeta) scopeMeta.textContent = `표시 ${tickets.length}게임 · 실전 ${realCnt} · 모의 ${simCnt}`;
let spent = 0, settledSpent = 0, won = 0, wins = 0, settled = 0;
let bestWin = null;
tickets.forEach(tk => {
spent += 1000;
const g = gradeTicket(tk);
if (g.status !== "추첨 대기") {
settled++;
settledSpent += 1000;
if (g.prize > 0) {
wins++; won += g.prize;
if (!bestWin || g.prize > bestWin.prize) {
bestWin = { prize: g.prize, round: tk.round, date: g.date || "-", status: g.status };
}
}
}
});
const net = won - settledSpent;
const winRate = settled ? ((wins / settled) * 100).toFixed(1) : "0.0";
const bestText = bestWin
? `<span class="c-up">${bestWin.prize.toLocaleString()}원</span><div style="font-size:11px;color:var(--ink-3);font-weight:500;margin-top:2px;">#${bestWin.round}회 (${bestWin.date}) · ${bestWin.status}</div>`
: `0원<div style="font-size:11px;color:var(--ink-3);font-weight:500;margin-top:2px;">아직 당첨 이력 없음</div>`;
document.getElementById("lotKpiGrid").innerHTML = `
        <div class="stat-item"><div class="stat-k">총 투자금</div><div class="stat-v">${spent.toLocaleString()}원</div><div class="stat-s">확정 ${settledSpent.toLocaleString()}원 · 추첨 대기 ${(spent - settledSpent).toLocaleString()}원</div></div>
        <div class="stat-item"><div class="stat-k">총 당첨금</div><div class="stat-v ${won > 0 ? 'c-up' : ''}">${won.toLocaleString()}원</div><div class="stat-s">당첨 ${wins}게임</div></div>
        <div class="stat-item"><div class="stat-k">순수익</div><div class="stat-v ${net > 0 ? 'c-up' : net < 0 ? 'c-down' : ''}">${fmtKrw(net)}</div><div class="stat-s">추첨 완료 ${settled}게임 · 투자 ${settledSpent.toLocaleString()}원 기준</div></div>
        <div class="stat-item"><div class="stat-k">당첨률 (승률)</div><div class="stat-v">${winRate}% (${wins}/${settled}건)</div><div class="stat-s">추첨 완료 ${settled}게임 기준</div></div>
        <div class="stat-item stat-line"><div class="stat-k">역대 최고 당첨금</div><div class="stat-v">${bestText}</div></div>
        <div class="stat-item stat-note" style="grid-column:1 / -1;"><div class="stat-s" style="font-size:11px;line-height:1.6;">집계는 <strong style="font-weight:600;color:var(--ink-2);">${scopeTxt}</strong> 기준(실전 ${realCnt}건 · 모의 ${simCnt}건)입니다. 순수익·당첨률은 <strong style="font-weight:600;color:var(--ink-2);">추첨이 끝난 게임만</strong> 계산하며, 아직 추첨 전인 ${(spent - settledSpent) / 1000}게임(${(spent - settledSpent).toLocaleString()}원)은 총 투자금에만 넣고 손익에서는 빼두었습니다.</div></div>
      `;

if (lotType === "lotto") {
const st = lotData.lotto.stats;
document.getElementById("lotLatestMeta").textContent = `최신 #${st.latest_round} (${st.latest_date})`;
document.getElementById("lotTotalDraws").textContent = `총 ${st.total_draws.toLocaleString()}회 분석`;
document.getElementById("manualRound").value = st.latest_round + 1;
document.getElementById("lotPatternBody").innerHTML = `
          <div style="margin-bottom:10px;"><div class="panel-label" style="margin-bottom:6px;">역대 최다 출현 TOP 6</div>${renderLottoBalls(st.hot_top10.slice(0, 6))}</div>
          <div style="margin-bottom:12px;"><div class="panel-label" style="margin-bottom:6px;">최근 장기 미출현 TOP 6 (반등 후보)</div>${renderLottoBalls(st.cold_top10.slice(0, 6))}</div>
          <div class="stat-grid" style="margin-top:10px;">
            <div class="stat-item"><div class="stat-k">총합 100~175 비중</div><div class="stat-v">${st.sum_zone_pct}%</div></div>
            <div class="stat-item"><div class="stat-k">홀짝 균형(2:4~4:2)</div><div class="stat-v">${st.odd_33_24_42_pct}%</div></div>
          </div>
        `;
document.getElementById("lotRecentDraws").innerHTML = lotData.lotto.draws.slice(0, 5).map(d => `
          <div class="holding-row" role="button" tabindex="0" style="flex-direction:column;align-items:flex-start;gap:6px;" onclick="lotInsSet(${d.round}, true)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();lotInsSet(${d.round}, true)}">
            <div style="display:flex;justify-content:space-between;width:100%;font-size:12px;color:var(--ink-2);">
              <strong>제 ${d.round}회 (${d.date})</strong>
              <span>${d.first_cnt ? `1등 ${d.first_cnt}명 · ${(d.first_amt / 100000000).toFixed(1)}억` : "1등 정보 없음"}</span>
            </div>
            ${renderLottoBalls(d.nums, d.bonus)}
          </div>
        `).join("");
} else {
const st = lotData.pension.stats;
document.getElementById("lotLatestMeta").textContent = `최신 #${st.latest_round} (${st.latest_date})`;
document.getElementById("lotTotalDraws").textContent = `총 ${st.total_draws.toLocaleString()}회 분석`;
document.getElementById("manualRound").value = st.latest_round + 1;
document.getElementById("lotPatternBody").innerHTML = `
          <div style="margin-bottom:10px;"><div class="panel-label" style="margin-bottom:6px;">역대 최빈 조 · 자리별 최다 숫자</div>${renderPensionBalls(st.best_group, st.best_digits.join(""))}</div>
          <div class="stat-grid" style="margin-top:10px;">
            <div class="stat-item"><div class="stat-k">최다 당첨 조</div><div class="stat-v">${st.best_group}조 (${st.group_freq[st.best_group]}회)</div></div>
            <div class="stat-item"><div class="stat-k">끝자리(1의 자리) 최빈</div><div class="stat-v">${st.best_digits[5]}</div></div>
          </div>
        `;
document.getElementById("lotRecentDraws").innerHTML = lotData.pension.draws.slice(0, 5).map(d => `
          <div class="holding-row" role="button" tabindex="0" style="flex-direction:column;align-items:flex-start;gap:6px;" onclick="lotInsSet(${d.round}, true)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();lotInsSet(${d.round}, true)}">
            <div style="display:flex;justify-content:space-between;width:100%;font-size:12px;color:var(--ink-2);">
              <strong>제 ${d.round}회 (${d.date})</strong>
              <span>보너스 ${d.bonus}</span>
            </div>
            ${renderPensionBalls(d.group, d.num)}
          </div>
        `).join("");
}

renderGeneratedPicks();
      // v12 — 추천 카드 머리말에 회차를 적는다(어느 회차 번호인지 바로 읽히게).
const pickModel = document.getElementById("lotPickModel");
if (pickModel) {
const rnd = (generatedPicks[0] && generatedPicks[0].round) || (lotType === "lotto" ? lotData.lotto.stats.latest_round + 1 : lotData.pension.stats.latest_round + 1);
pickModel.textContent = `${lotType === "lotto" ? "로또" : "연금"} 제 ${rnd}회 · 최적화 모델 자동 추출`;
}
renderTickets();
      // v13 — 순서: 흐름 막대 → 히트맵·분석기(로또 전용) → D-Day 카드 강조
renderLotFlow(tickets);
const lotOnly = lotType === "lotto";
const heatPanel = document.getElementById("lotHeatPanel"), anaPanel = document.getElementById("lotAnaPanel");
if (heatPanel) heatPanel.style.display = lotOnly ? "" : "none";
if (anaPanel) anaPanel.style.display = lotOnly ? "" : "none";
if (lotOnly) {
lotHeatRender();
lotAnaPicksRender();
lotAnaRun();
}
ddayMark();
padStatGrids();
lotInsRender();
lotTaxRender();
}

function renderGeneratedPicks() {
const el = document.getElementById("lotGenRows");
if (!generatedPicks.length) {
el.innerHTML = `<div style="padding:12px 0;color:var(--ink-3);font-size:13px;">위 <strong>5게임 추천</strong> 버튼을 누르면 공식 데이터 패턴으로 번호를 뽑아드려요</div>`;
return;
}
const savedTickets = getTickets();
el.innerHTML = generatedPicks.map((p, i) => {
const samePick = tk => tk.type === lotType && Number(tk.round) === Number(p.round) && (p.nums ? JSON.stringify(tk.nums) === JSON.stringify(p.nums) : (String(tk.group) === String(p.group) && String(tk.num) === String(p.num)));
const isBought = Boolean(p.purchased) || savedTickets.some(tk => tk.purchased && samePick(tk));
const isSim = !isBought && savedTickets.some(tk => tk.simulated && samePick(tk));
return `
        <div class="gen-row">
          ${p.nums ? renderLottoBalls(p.nums) : renderPensionBalls(p.group, p.num)}
          <div style="display:flex;align-items:center;gap:6px;">
            ${isBought ? `<span class="badge c-up" style="background:var(--up-bg);">구매완료</span>` : isSim ? `<span class="badge c-flat" style="background:var(--surface-2);" title="실전 구매 없이 기록만 남긴 모의 구매">모의구매</span>` : `<button type="button" class="btn-ghost" onclick="savePick(${i})">구매 저장</button>`}
          </div>
        </div>
      `;
}).join("");
}

function savePick(idx) {
const p = generatedPicks[idx];
if (!p) return;
const tickets = getTickets();
tickets.unshift({ id: Date.now() + "_" + idx, type: p.type || lotType, ...p, purchased: true, created: localYmdStr(Date.now()) });
setTickets(tickets);
renderLottery();
}

function saveManualTicket() {
const round = parseInt(document.getElementById("manualRound").value, 10);
const raw = (document.getElementById("manualNums").value || "").trim();
if (!round || !raw) return;
const tickets = getTickets();
if (lotType === "lotto") {
const nums = raw.split(/[,\s]+/).map(x => parseInt(x, 10)).filter(x => x >= 1 && x <= 45);
const uniq = Array.from(new Set(nums)).sort((a, b) => a - b);
if (uniq.length !== 6) { MC.ui.alert("로또 번호 6개(1~45)를 쉼표로 구분해 입력해 주세요."); return; }
tickets.unshift({ id: String(Date.now()), type: "lotto", round, nums: uniq, purchased: true, created: localYmdStr(Date.now()) });
} else {
const m = raw.match(/^([1-5])\s*[-조]?\s*(\d{6})$/);
if (!m) { MC.ui.alert("연금복권 형식 예: 4-051131"); return; }
tickets.unshift({ id: String(Date.now()), type: "pension", round, group: m[1], num: m[2], purchased: true, created: localYmdStr(Date.now()) });
}
document.getElementById("manualNums").value = "";
setTickets(tickets);
renderLottery();
}

function deleteTicket(id) {
setTickets(getTickets().filter(t => t.id !== id));
renderLottery();
}

function renderTickets() {
const allTickets = getTickets().filter(tk => tk.type === lotType);
const tickets = allTickets.filter(tk => lotScope === "all" || (lotScope === "real" ? !tk.simulated : Boolean(tk.simulated)));
const realCnt = allTickets.filter(tk => !tk.simulated).length;
const simCnt = allTickets.length - realCnt;
document.getElementById("lotTicketCount").textContent = `표시 ${tickets.length}건 · 실전 ${realCnt} · 모의 ${simCnt}`;
if (!tickets.length) {
document.getElementById("lotTicketRows").innerHTML = `<div style="padding:12px 0;color:var(--ink-3);font-size:13px;">저장된 구매 내역이 없습니다. 위 추천 번호에서 <strong>구매 저장</strong>을 눌러보세요!</div>`;
return;
}
document.getElementById("lotTicketRows").innerHTML = tickets.map(tk => {
const g = gradeTicket(tk);
const cls = g.prize > 0 ? "c-up" : (g.status === "추첨 대기" ? "c-flat" : "c-down");
const badge = tk.simulated
? `<span class="badge c-flat" style="background:var(--surface-2);" title="실전 구매 없이 기록만 남긴 모의 구매 — 실전과 합산해 투자·수익률 집계에 포함">모의구매</span>`
: (tk.purchased ? `<span class="badge c-up" style="background:var(--up-bg);">구매완료</span>` : "");
return `
          <div class="holding-row" style="flex-direction:column;align-items:stretch;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div style="display:flex;align-items:center;gap:6px;">
                <span style="font-size:12px;color:var(--ink-2);font-weight:600;">${tk.type === "lotto" ? "로또" : "연금"} 제 ${tk.round}회</span>
                ${badge}
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="${cls}" style="font-size:12px;font-weight: 500;">${g.status}</span>
                <button type="button" class="btn-ghost" style="height:30px;padding:0 8px;font-size:11.5px;" onclick="deleteTicket('${tk.id}')">삭제</button>
              </div>
            </div>
            ${tk.type === "lotto" ? renderLottoBalls(tk.nums) : renderPensionBalls(tk.group, tk.num)}
          </div>
        `;
}).join("");
}

function nextDrawAt(dow, hh, mm) {
const now = kstNow();
const t = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh, mm, 0, 0);
let add = (dow - t.getDay() + 7) % 7;
if (add === 0 && now.getTime() >= t.getTime()) add = 7;
t.setDate(t.getDate() + add);
return t;
}
    // 다음 회차 = 최신 회차 + 경과한 주 수 (최소 1주)
function lotNextRound(kind, target) {
const st = lotData && lotData[kind] && lotData[kind].stats;
if (!st || !st.latest_date) return "";
const p = String(st.latest_date).split("-").map(Number);
const base = new Date(p[0], p[1] - 1, p[2]);
const weeks = Math.round((target - base) / (7 * 86400000));
return Number(st.latest_round) + Math.max(1, weeks);
}

function ddayStart() {
const grab = (kind) => {
const clock = document.getElementById(kind === "lotto" ? "ddayLottoClock" : "ddayPensionClock");
if (!clock) return null;
return {
nums: Array.prototype.slice.call(clock.querySelectorAll(".dday-num")),
fill: document.getElementById(kind === "lotto" ? "ddayLottoFill" : "ddayPensionFill"),
round: document.getElementById(kind === "lotto" ? "ddayLottoRound" : "ddayPensionRound"),
note: document.getElementById(kind === "lotto" ? "ddayLottoNote" : "ddayPensionNote"),
card: document.getElementById(kind === "lotto" ? "ddayLotto" : "ddayPension"),
};
};
ddayEls = { lotto: grab("lotto"), pension: grab("pension") };
ddayTick();
MC.every("ddayTick", 1000, ddayTick);
}
function ddayTick() {
if (!ddayEls) return;
["lotto", "pension"].forEach(function (kind) {
const c = DDAY_CONF[kind], el = ddayEls[kind];
if (!el || !el.nums.length) return;
const target = nextDrawAt(c.dow, c.hh, c.mm);
let ms = target.getTime() - kstNow().getTime();
if (ms < 0) ms = 0;
const sec = Math.floor(ms / 1000);
const parts = [Math.floor(sec / 86400), Math.floor((sec % 86400) / 3600), Math.floor((sec % 3600) / 60), sec % 60];
parts.forEach(function (v, i) {
const n = el.nums[i];
if (n) n.textContent = i === 0 ? String(v) : String(v).padStart(2, "0");
});
if (el.fill) el.fill.style.width = Math.max(0, Math.min(100, 100 - (ms / (7 * 86400000)) * 100)).toFixed(2) + "%";
const rnd = lotNextRound(kind, target);
if (el.round) el.round.textContent = (rnd ? "제 " + rnd + "회" : "다음 회차") + " · " + ymd(target) + " " + String(c.hh).padStart(2, "0") + ":" + String(c.mm).padStart(2, "0");
if (el.note) {
const st = lotData && lotData[kind] && lotData[kind].stats;
el.note.innerHTML = st && st.latest_round
? "지난 회차 <b>제 " + st.latest_round + "회</b> (" + escHtml(st.latest_date) + ") 추첨 완료"
: "추첨까지 남은 시간";
}
});
}
function ddayMark() {
if (!ddayEls) return;
["lotto", "pension"].forEach(function (k) {
if (ddayEls[k] && ddayEls[k].card) ddayEls[k].card.classList.toggle("is-on", k === lotType);
});
}
function lotPickFromDday(kind) {
const btns = document.querySelectorAll("#lotteryView .pill-row .pill-btn");
setLotType(kind, kind === "lotto" ? btns[0] : btns[1]);
}

function lotHeatRender() {
const grid = document.getElementById("lotHeatGrid");
if (!grid || !lotData || !lotData.lotto) return;
const st = lotData.lotto.stats, freqs = st.freq || {};
const nums = [];
for (let n = 1; n <= 45; n++) nums.push([n, Number(freqs[n]) || 0]);
const vals = nums.map(x => x[1]);
const min = Math.min.apply(null, vals), max = Math.max.apply(null, vals), span = Math.max(1, max - min);
lotHeatRank = {};
nums.slice().sort((a, b) => b[1] - a[1]).forEach((x, i) => { lotHeatRank[x[0]] = i + 1; });
grid.innerHTML = nums.map(function (x) {
const n = x[0], f = x[1], t = (f - min) / span;
return `<button type="button" class="lot-heat-cell${lotHeatSel === n ? " is-sel" : ""}" style="--tint:${(0.03 + t * 0.27).toFixed(3)}" onclick="lotHeatPick(${n})" title="${n}번 · 역대 ${f}회 출현"><b>${n}</b><span>${f}</span><i class="hb" style="width:${Math.round(10 + t * 88)}%"></i></button>`;
}).join("");
const meta = document.getElementById("lotHeatMeta");
if (meta) meta.textContent = `역대 ${st.total_draws.toLocaleString()}회 · 최다 ${nums.reduce((a, b) => (b[1] > a[1] ? b : a))[0]}번 ${max}회`;
lotHeatDetail();
}
function lotHeatPick(n) {
lotHeatSel = lotHeatSel === n ? 0 : n;   // 같은 번호를 다시 누르면 해제
document.querySelectorAll("#lotHeatGrid .lot-heat-cell").forEach(function (b) {
b.classList.toggle("is-sel", Number(b.querySelector("b").textContent) === lotHeatSel);
});
lotHeatDetail();
}
function lotHeatDetail() {
const el = document.getElementById("lotHeatDetail");
if (!el || !lotData || !lotData.lotto) return;
if (!lotHeatSel) { el.innerHTML = "번호를 누르면 역대 출현·최근 20회·미출현을 보여줍니다."; return; }
const st = lotData.lotto.stats;
const f = Number((st.freq || {})[lotHeatSel]) || 0;
const r = Number((st.recent20 || {})[lotHeatSel]) || 0;
const m = Number((st.missed || {})[lotHeatSel]) || 0;
el.innerHTML = `<b>${lotHeatSel}번</b> · 역대 <b>${f}회</b> 출현(45개 중 ${lotHeatRank[lotHeatSel] || "-"}위) · 최근 20회 <b>${r}회</b> · <b>${m}회</b> 연속 미출현`;
}

    // ── 조합 분석기: 6개 번호를 역대 1,254회와 즉시 대조한다. ──
function lotAnaParsed() {
const raw = String((document.getElementById("lotAnaInput") || {}).value || "");
const out = [];
raw.split(/[^0-9]+/).forEach(function (x) {
const n = parseInt(x, 10);
if (n >= 1 && n <= 45 && out.indexOf(n) < 0) out.push(n);
});
return out.sort((a, b) => a - b).slice(0, 6);
}
function lotAnaPicksRender() {
const el = document.getElementById("lotAnaPicks");
if (!el) return;
const src = (generatedPicks && generatedPicks.length ? generatedPicks : (lotData && lotData.recommended && lotData.recommended.lotto) || []).filter(p => p.nums && p.nums.length === 6);
el.innerHTML = src.slice(0, 5).map((p, i) => `<button type="button" class="ana-pick" onclick="lotAnaPick(${i})">추천 ${i + 1} · ${p.nums.join(" ")}</button>`).join("");
}
function lotAnaPick(i) {
const src = (generatedPicks && generatedPicks.length ? generatedPicks : (lotData && lotData.recommended && lotData.recommended.lotto) || []).filter(p => p.nums && p.nums.length === 6);
const p = src[i];
if (!p) return;
document.getElementById("lotAnaInput").value = p.nums.join(", ");
lotAnaRun();
}
function lotAnaClear() {
const inp = document.getElementById("lotAnaInput");
if (inp) inp.value = "";
lotAnaRun();
}
function lotAnaRun() {
const stats = document.getElementById("lotAnaStats");
const hist = document.getElementById("lotAnaHist");
const hint = document.getElementById("lotAnaHint");
if (!stats || !hist || !hint || !lotData || !lotData.lotto) return;
const st = lotData.lotto.stats;
const meta = document.getElementById("lotAnaMeta");
if (meta) meta.textContent = `역대 ${st.total_draws.toLocaleString()}회 대조`;
const picks = lotAnaParsed();
const cell = (k, v, s) => `<div class="ana-cell"><div class="k">${k}</div><div class="v">${v}</div><div class="s">${s || "&nbsp;"}</div></div>`;
if (picks.length !== 6) {
stats.innerHTML = cell("총합", "—", "6개 입력") + cell("홀 : 짝", "—", "6개 입력") + cell("저 : 고", "—", "1~22 · 23~45") + cell("연속번호", "—", "6개 입력");
hist.innerHTML = "";
hint.textContent = picks.length
? `${picks.length}개 입력됨 — 번호 6개를 마저 넣으면 역대 ${st.total_draws.toLocaleString()}회와 대조합니다.`
: "번호 6개(1~45)를 넣거나 위 추천 게임을 누르면 총합·홀짝·고저·연속번호와 역대 일치 횟수를 바로 계산합니다.";
return;
}
const sum = picks.reduce((a, b) => a + b, 0);
const odd = picks.filter(n => n % 2 === 1).length;
const low = picks.filter(n => n <= 22).length;
const consec = [];
for (let i = 1; i < picks.length; i++) if (picks[i] - picks[i - 1] === 1) consec.push(picks[i - 1] + "-" + picks[i]);
stats.innerHTML =
cell("총합", sum.toLocaleString(), `평균 ${(sum / 6).toFixed(1)}`) +
cell("홀 : 짝", `${odd} : ${6 - odd}`, odd === 3 ? "가장 흔한 균형" : "한쪽 쏠림") +
cell("저 : 고", `${low} : ${6 - low}`, "1~22 · 23~45") +
cell("연속번호", consec.length ? `${consec.length}쌍` : "없음", consec.length ? consec.join(", ") : "붙은 번호 없음");

      // 역대 회차와의 가상 일치 — 실제 구매 기록이 아니라 같은 번호로 과거에 샀다면의 결과
let m3 = 0, m4 = 0, m5 = 0, m6 = 0, m2 = 0;
(lotData.lotto.draws || []).forEach(function (d) {
const nums = d.nums || [];
const hit = picks.filter(n => nums.indexOf(n) >= 0).length;
if (hit === 6) m6++;
else if (hit === 5 && picks.indexOf(d.bonus) >= 0) m2++;
else if (hit === 5) m5++;
else if (hit === 4) m4++;
else if (hit === 3) m3++;
});
const won = m3 * 5000 + m4 * 50000 + m5 * 1500000 + m2 * 50000000 + m6 * 2000000000;
const spent = st.total_draws * 1000;
hist.innerHTML =
        `<div class="ana-h${m3 ? " is-win" : ""}"><div class="k">3개 일치 · 5등</div><div class="v">${m3.toLocaleString()}회</div></div>` +
        `<div class="ana-h${m4 ? " is-win" : ""}"><div class="k">4개 일치 · 4등</div><div class="v">${m4.toLocaleString()}회</div></div>` +
        `<div class="ana-h${m5 ? " is-win" : ""}"><div class="k">5개 일치 · 3등</div><div class="v">${m5.toLocaleString()}회</div></div>` +
        `<div class="ana-h${m6 ? " is-win" : ""}"><div class="k">6개 일치 · 1등</div><div class="v">${m6.toLocaleString()}회</div></div>`;
hint.innerHTML = `같은 번호로 역대 ${st.total_draws.toLocaleString()}회를 모두 샀다면 3개 이상 일치 <b style="font-weight:600;color:var(--ink)">${(m3 + m4 + m5 + m6).toLocaleString()}회</b>${m2 ? ` · 5개+보너스(2등) ${m2}회` : ""} · 가상 회수 <b style="font-weight:600;color:var(--ink)">${won.toLocaleString()}원</b> / 투자 ${spent.toLocaleString()}원`;
}

function setLotScope(v, btn) {
lotScope = v;
if (btn && btn.parentElement) {
Array.prototype.forEach.call(btn.parentElement.querySelectorAll(".pill-btn"), b => b.classList.remove("active"));
btn.classList.add("active");
}
renderLottery();
}

    // 누적 손익 흐름 — 추첨이 끝난 회차만, 0을 가운데 둔 막대로.
function renderLotFlow(tickets) {
const wrap = document.getElementById("lotFlow");
if (!wrap) return;
const byRound = new Map();
tickets.forEach(function (tk) {
const r = Number(tk.round);
const o = byRound.get(r) || { spent: 0, won: 0, settled: false, pending: false };
o.spent += 1000;
const g = gradeTicket(tk);
if (g.status === "추첨 대기") o.pending = true;
else { o.settled = true; if (g.prize > 0) o.won += g.prize; }
byRound.set(r, o);
});
let cum = 0, spentCum = 0;
const pts = [];
Array.from(byRound.keys()).sort((a, b) => a - b).forEach(function (r) {
const o = byRound.get(r);
if (!o.settled) return;
cum += o.won - o.spent;
spentCum += o.spent;
pts.push({ round: r, net: cum, roundNet: o.won - o.spent, roi: spentCum ? (cum / spentCum) * 100 : 0, spent: o.spent, won: o.won, games: o.spent / 1000 });
});
window.__lotFlow = pts;
const meta = document.getElementById("lotFlowMeta");
if (meta) meta.textContent = pts.length ? `추첨 완료 ${pts.length}회차 · 누적 ${fmtKrw(cum)} (ROI ${pts[pts.length - 1].roi.toFixed(1)}%)` : "추첨 완료 회차 없음";
if (!pts.length) {
wrap.innerHTML = `<div style="font-size:12.5px;color:var(--ink-3);line-height:1.55;padding:4px 0;">추첨이 끝난 구매가 아직 없습니다. 구매 기록을 저장하면 회차별 누적 손익을 그려 드립니다.</div>`;
return;
}
const maxAbs = Math.max.apply(null, pts.map(p => Math.abs(p.net))) || 1;
wrap.innerHTML = `<div class="lf-plot">` + pts.map(function (p) {
const h = Math.max(1.5, (Math.abs(p.net) / maxAbs) * 44);
const up = p.net >= 0;
return `<div class="lf-col" data-round="${p.round}" data-ix="${pts.indexOf(p)}" tabindex="0" aria-label="제 ${p.round}회 누적 ${fmtKrw(p.net)}" title="제 ${p.round}회 · 이번 회차 ${fmtKrw(p.roundNet)} · 누적 ${fmtKrw(p.net)} (ROI ${p.roi.toFixed(1)}%)">` +
          `<i class="lf-bar ${up ? "is-up" : "is-down"}" style="height:${h.toFixed(1)}%"></i>` +
          `<span class="lf-lab"><b>${p.round}회</b><em class="${up ? "is-up" : "is-down"}">${fmtKrw(p.net)}</em></span></div>`;
}).join("") + `</div>` +
        `<div class="lf-foot">막대는 0을 가운데 둔 누적 순수익입니다. 붉은색은 이익, 파란색은 손실이며 마지막 회차 기준 ROI ${pts[pts.length - 1].roi.toFixed(1)}%입니다.</div>`;
}

    /* ══════════════════════════════════════════════════════════════
       1. 복권 — Lotto Lab (볼 머신 · 내 조합 슬롯 · 6개 자동 분석)
       ══════════════════════════════════════════════════════════════ */

function llRound() {
const st = lotData && lotData.lotto && lotData.lotto.stats;
return st && st.latest_round ? Number(st.latest_round) + 1 : "";
}
function llRandom6() {
const pool = [];
for (let i = 1; i <= 45; i++) pool.push(i);
for (let i = pool.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
}
return pool.slice(0, 6).sort(function (a, b) { return a - b; });
}
function llBallEl(n) {
const b = document.createElement("button");
b.type = "button";
b.className = "ll-ball " + ballColor(n);
b.textContent = n;
b.title = n + "번 빼기";
b.setAttribute("aria-label", n + "번 · 눌러서 조합에서 빼기");
b.onclick = function () { llRemove(n); };
return b;
}
function llPaint(animate) {
const box = document.getElementById("lotSlots");
if (!box) return;
box.innerHTML = "";
for (let i = 0; i < 6; i++) {
const n = V14.slots[i];
if (n === undefined) {
const s = document.createElement("span");
s.className = "ll-slot is-empty";
s.setAttribute("aria-hidden", "true");
box.appendChild(s);
} else {
const b = llBallEl(n);
if (animate) { b.classList.add("is-pop"); b.style.animationDelay = (i * 120) + "ms"; }
box.appendChild(b);
}
}
box.classList.toggle("is-full", V14.slots.length === 6);
llMetaPaint();
llHeatPaint();
}
function llMetaPaint() {
const m = document.getElementById("llMeta");
if (m) m.textContent = "내 조합 " + V14.slots.length + "/6";
const save = document.getElementById("llSaveBtn");
if (save) save.disabled = V14.slots.length !== 6;
const hint = document.getElementById("llHint");
if (!hint) return;
if (V14.slots.length === 6) {
const st = lotData && lotData.lotto && lotData.lotto.stats;
hint.innerHTML = "6개가 모두 찼습니다 — 아래 분석기가 <b>역대 " + (st ? Number(st.total_draws).toLocaleString() : "-") +
          "회</b>와 대조했습니다. <b>이 조합 구매 저장</b>을 누르면 제 " + llRound() + "회 구매 기록으로 남습니다.";
} else if (V14.slots.length) {
hint.innerHTML = "<b>" + (6 - V14.slots.length) + "개</b> 더 고르면 분석기가 자동 실행됩니다. 공을 누르면 더 빠집니다.";
} else {
hint.innerHTML = "히트맵 번호를 눌러 슬롯에 담으면 <b>6개가 차는 순간</b> 아래 분석기가 역대 회차와 바로 대조합니다.";
}
}
    // 히트맵 셀에게 “이미 담긴 번호” 표시를 돌려준다.
function llHeatPaint() {
const cells = document.querySelectorAll("#lotHeatGrid .lot-heat-cell");
Array.prototype.forEach.call(cells, function (c) {
const n = Number((c.querySelector("b") || {}).textContent);
c.classList.toggle("is-in", V14.slots.indexOf(n) >= 0);
});
}
function llSyncInput() {
const inp = document.getElementById("lotAnaInput");
if (inp) inp.value = V14.slots.join(", ");
lotAnaRun();
}
function llSet(nums, animate) {
V14.slots = (nums || []).slice(0, 6).sort(function (a, b) { return a - b; });
llPaint(animate);
llSyncInput();
}
function llClear() {
V14.slots = [];
llPaint(false);
const inp = document.getElementById("lotAnaInput");
if (inp) inp.value = "";
lotAnaRun();
}
function llRemove(n) {
const i = V14.slots.indexOf(n);
if (i < 0) return;
V14.slots.splice(i, 1);
llPaint(false);
llSyncInput();
}
    // 히트맵 클릭 → 슬롯 담기/빼기. 6개가 차면 분석기는 위에서 자동 실행된다.
function llToggle(n) {
const i = V14.slots.indexOf(n);
if (i >= 0) {
V14.slots.splice(i, 1);
} else if (V14.slots.length >= 6) {
toast("조합은 6개", "이미 6개가 찼습니다 — 공을 눌러 하나 빼고 담아 주세요", "near", 2600);
return;
} else {
V14.slots.push(n);
V14.slots.sort(function (a, b) { return a - b; });
}
llPaint(false);
const just = document.querySelectorAll("#lotSlots .ll-ball");
Array.prototype.forEach.call(just, function (b) {
if (Number(b.textContent) === n && V14.slots.indexOf(n) >= 0) b.classList.add("is-pop");
});
llSyncInput();
}
    // 뽑는 중: 빈 슬롯 자리에 하나씩 공을 끼워 넣는다(왼쪽부터, 뽑힌 순서대로).
function llPushBall(n) {
V14.slots.push(n);
const box = document.getElementById("lotSlots");
if (!box) return;
const empty = box.querySelector(".ll-slot.is-empty");
const b = llBallEl(n);
b.classList.add("is-pop");
if (empty) empty.replaceWith(b); else box.appendChild(b);
box.classList.toggle("is-full", V14.slots.length === 6);
llMetaPaint();
llHeatPaint();
}
function llDrawOne() {
if (!lotData || !lotData.lotto) return;
const nums = llRandom6();
V14.slots = [];
llPaint(false);
const inp = document.getElementById("lotAnaInput");
if (inp) inp.value = "";
lotAnaRun();
const btn = document.getElementById("llDrawBtn");
if (btn) { btn.disabled = true; btn.setAttribute("aria-busy", "true"); }
nums.forEach(function (n, i) {
setTimeout(function () {
llPushBall(n);
if (inp) inp.value = V14.slots.slice().sort(function (a, b) { return a - b; }).join(", ");
if (i === nums.length - 1) {
setTimeout(function () {
V14.slots.sort(function (a, b) { return a - b; });
llPaint(false);
if (v14Motion()) {
Array.prototype.forEach.call(document.querySelectorAll("#lotSlots .ll-ball"), function (b, k) {
b.classList.add("is-settle");
b.style.animationDelay = (k * 26) + "ms";
});
}
llSyncInput();
if (btn) { btn.disabled = false; btn.removeAttribute("aria-busy"); }
const save = document.getElementById("llSaveBtn");
if (save) { save.classList.add("is-ready"); setTimeout(function () { save.classList.remove("is-ready"); }, 1200); }
}, 150);
}
}, 120 * (i + 1));
});
}
function llDrawFive() {
if (!lotData || !lotData.lotto) return;
const round = llRound();
const rows = [];
for (let i = 0; i < 5; i++) rows.push(llRandom6());
generatedPicks = rows.map(function (nums, i) { return { type: "lotto", round: round, nums: nums, idx: i }; });
renderGeneratedPicks();
lotAnaPicksRender();
llSet(rows[0], true);
const pm = document.getElementById("lotPickModel");
if (pm) pm.textContent = "볼 머신이 방금 뽑은 5게임 · 제 " + round + "회";
toast("5게임 다시 뽑기", "제 " + round + "회 추천 5게임을 새로 뽑았습니다 — 첫 게임은 바로 분석까지", "hit", 4600);
}
function llSave() {
if (V14.slots.length !== 6) return;
const round = llRound();
if (!round) return;
const tickets = getTickets();
tickets.unshift({ id: "lab_" + Date.now(), type: "lotto", round: Number(round), nums: V14.slots.slice(), purchased: true, created: localYmdStr(Date.now()) });
setTickets(tickets);
renderLottery();
toast("구매 저장", "제 " + round + "회 · " + V14.slots.join(" ") + " — 내 구매 기록에 남겼습니다", "hit", 4600);
}
function llRefresh() {
const panel = document.getElementById("lotLabPanel");
if (panel) panel.style.display = lotType === "lotto" ? "" : "none";
if (!document.getElementById("lotSlots").childElementCount) llPaint(false);
llMetaPaint();
llHeatPaint();
}
    // 추천 5게임 줄을 누르면 그 조합이 슬롯·분석기로 들어온다.
function llBindPickRows() {
const box = document.getElementById("lotGenRows");
if (!box || box.__v14) return;
box.__v14 = true;
box.addEventListener("click", function (e) {
if (e.target.closest("button")) return;
const row = e.target.closest(".gen-row");
if (!row || lotType !== "lotto") return;
const rows = Array.prototype.slice.call(box.querySelectorAll(".gen-row"));
const idx = rows.indexOf(row);
const p = generatedPicks[idx];
if (p && p.nums) {
llSet(p.nums, true);
const lab = document.getElementById("lotLabPanel");
if (lab) lab.scrollIntoView({ behavior: v14Motion() ? "smooth" : "auto", block: "center" });
}
});
}

    /* ══════════════════════════════════════════════════════════════
       v15 (2026-12-13) — v15 30번호 볼머신 · 회차 인스펙터 · 당첨금 세후 계산기
       · v15 모델은 update_lottery.py와 같은 시드·알고리즘(Mersenne Twister 포트)이라
         첫 배분이 서버 추천 5게임과 정확히 같게 나온다.
       ══════════════════════════════════════════════════════════════ */
function pyMt(seed) {
var mt = new Uint32Array(624), idx = 624;
function initGenrand(s) {
mt[0] = s >>> 0;
for (var i = 1; i < 624; i++) mt[i] = (Math.imul(1812433253, mt[i - 1] ^ (mt[i - 1] >>> 30)) + i) >>> 0;
}
function initByArray(key) {
initGenrand(19650218);
var i = 1, j = 0, k = Math.max(624, key.length);
for (; k > 0; k--) {
mt[i] = ((mt[i] ^ Math.imul(mt[i - 1] ^ (mt[i - 1] >>> 30), 1664525)) + key[j] + j) >>> 0;
i++; j++;
if (i >= 624) { mt[0] = mt[623]; i = 1; }
if (j >= key.length) j = 0;
}
for (k = 623; k > 0; k--) {
mt[i] = ((mt[i] ^ Math.imul(mt[i - 1] ^ (mt[i - 1] >>> 30), 1566083941)) - i) >>> 0;
i++;
if (i >= 624) { mt[0] = mt[623]; i = 1; }
}
mt[0] = 0x80000000;
}
function twist() {
for (var i = 0; i < 624; i++) {
var y = (mt[i] & 0x80000000) | (mt[(i + 1) % 624] & 0x7fffffff);
mt[i] = (mt[(i + 397) % 624] ^ (y >>> 1) ^ ((y & 1) ? 0x9908b0df : 0)) >>> 0;
}
idx = 0;
}
function genrand() {
if (idx >= 624) twist();
var y = mt[idx++];
y ^= y >>> 11;
y ^= (y << 7) & 0x9d2c5680;
y ^= (y << 15) & 0xefc60000;
y ^= y >>> 18;
return y >>> 0;
}
var n = Math.abs(Math.trunc(seed)), key = [];
while (n > 0) { key.push(n >>> 0); n = Math.floor(n / 4294967296); }
if (!key.length) key.push(0);
initByArray(key);
function randbelow(nn) {
var k = 0, t = nn;
while (t > 0) { k++; t = Math.floor(t / 2); }
var r = genrand() >>> (32 - k);
while (r >= nn) r = genrand() >>> (32 - k);
return r;
}
return {
shuffle: function (arr) {
for (var i = arr.length - 1; i > 0; i--) { var j = randbelow(i + 1); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
return arr;
},
choice: function (arr) { return arr[randbelow(arr.length)]; }
};
}
function v15Lotto(lotData, nextRound, seedOffset) {
var draws = (lotData && lotData.lotto && lotData.lotto.draws) || [];
var st = (lotData && lotData.lotto && lotData.lotto.stats) || {};
var freq = st.freq || {}, missed = st.missed || {}, recent20 = st.recent20 || {};
var co = {}, N = Math.max(1, draws.length), n;
draws.forEach(function (d) {
d.nums.forEach(function (a) {
co[a] = co[a] || {};
d.nums.forEach(function (b) { if (a !== b) co[a][b] = (co[a][b] || 0) + 1; });
});
});
var score = {};
for (n = 1; n <= 45; n++) {
var m = Number(missed[n] || 0) || 0;
var rebound = (m >= 3 && m <= 14) ? 1.35 : (m > 14 ? 1.15 : 0.9);
score[n] = (Number(freq[n] || 0) / N) * 100 + (Number(recent20[n] || 0) / 20) * 45 + rebound * 6;
}
var pool = [];
for (n = 1; n <= 45; n++) pool.push(n);
pool.sort(function (a, b) { return score[b] - score[a] || a - b; });
var pool30 = pool.slice(0, 30);
var rnd = pyMt(nextRound * 1009 + 30 + (seedOffset || 0));
function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
function pairScore(games) {
var s = 0;
games.forEach(function (g) {
for (var i = 0; i < 6; i++) for (var j = i + 1; j < 6; j++) s += ((co[g[i]] || {})[g[j]] || 0);
});
return s / N * 25;
}
function ok(games, level) {
if (level <= 1) {
if (!games.every(function (g) { return sum(g) >= 110 && sum(g) <= 165; })) return false;
if (!games.every(function (g) {
var odd = g.filter(function (x) { return x % 2 === 1; }).length;
return odd >= 2 && odd <= 4;
})) return false;
}
if (level === 0) {
for (var k = 0; k < games.length; k++) {
var g = games[k], i, j, cons = 0;
for (i = 0; i < 5; i++) if (g[i + 1] - g[i] === 1) cons++;
if (cons > 1) return false;
var diffs = {};
for (i = 0; i < 6; i++) for (j = i + 1; j < 6; j++) diffs[Math.abs(g[j] - g[i])] = 1;
if (Object.keys(diffs).length - 5 < 7) return false;
}
}
return true;
}
function search(tries, level) {
var best = null;
for (var t = 0; t < tries; t++) {
var vals = pool30.slice();
rnd.shuffle(vals);
vals.sort(function (a, b) { return b - a; });
var bins = [[], [], [], [], []], left = [6, 6, 6, 6, 6];
vals.forEach(function (v) {
var sums = bins.map(function (b, j) { return left[j] > 0 ? sum(b) : 1e9; });
var lo = Math.min.apply(null, sums);
var cands = [];
for (var j = 0; j < 5; j++) if (left[j] > 0 && sums[j] <= lo + 4) cands.push(j);
var j2 = rnd.choice(cands);
bins[j2].push(v);
left[j2] -= 1;
});
var games = bins.map(function (b) { return b.slice().sort(function (x, y) { return x - y; }); });
if (!ok(games, level)) continue;
var sc = pairScore(games) - 0.02 * games.reduce(function (a, g) { return a + Math.abs(sum(g) - 137); }, 0);
if (best === null || sc > best[0]) best = [sc, games];
}
return best;
}
var best = search(3000, 0) || search(3000, 1) || search(3000, 2);
if (!best) {
var vv = pool30.slice();
rnd.shuffle(vv);
best = [0, [0, 1, 2, 3, 4].map(function (i) { return vv.slice(i * 6, i * 6 + 6).sort(function (a, b) { return a - b; }); })];
}
return { games: best[1], pool: pool30 };
}
function llV15Note() {
var el = document.getElementById("llPoolNote");
if (!el || !lotData || !lotData.lotto) return;
if (V14.llMode !== "v15") { el.hidden = true; return; }
el.hidden = false;
var pool = (V14.v15Pool || (v15Lotto(lotData, Number(llRound()) || 1, 0).pool));
V14.v15Pool = pool;
el.innerHTML = "30번호 풀 <b>" + pool.slice().sort(function (a, b) { return a - b; }).join(" ") + "</b><br>역대 빈도·최근 20회·미출현 반등·동반출현 점수 상위 30개 — 5게임이 이 안에서 겹침 <b>0</b>으로 배분됩니다. 첫 배분은 서버 공식 추천 5게임과 같습니다.";
}
function llSetMode(m, btn) {
V14.llMode = m === "v15" ? "v15" : "rnd";
var row = document.getElementById("llModeRow");
if (row) {
Array.prototype.forEach.call(row.querySelectorAll("button"), function (b) { b.classList.remove("on"); });
var on = btn || document.getElementById(V14.llMode === "v15" ? "llModeV15" : "llModeRnd");
if (on) on.classList.add("on");
}
var draw = document.getElementById("llDrawBtn"), five = document.getElementById("llFiveBtn");
if (draw) {
draw.textContent = V14.llMode === "v15" ? "🧠 v15 5게임 뽑기" : "🎲 지금 1게임 뽑기";
draw.onclick = V14.llMode === "v15" ? llV15Five : llDrawOne;
}
if (five) five.hidden = V14.llMode === "v15";
llV15Note();
}
function llV15Five() {
if (!lotData || !lotData.lotto) return;
var round = Number(llRound()) || (Number(lotData.lotto.stats.latest_round) + 1);
var btn = document.getElementById("llDrawBtn");
if (btn) { btn.disabled = true; btn.setAttribute("aria-busy", "true"); }
var res = v15Lotto(lotData, round, (V14.v15Roll || 0) * 7919);
V14.v15Roll = (V14.v15Roll || 0) + 1;
generatedPicks = res.games.map(function (nums, i) { return { type: "lotto", round: round, nums: nums, idx: i }; });
renderGeneratedPicks();
lotAnaPicksRender();
llSet(res.games[0], true);
var pm = document.getElementById("lotPickModel");
if (pm) pm.textContent = "🧠 v15 30번호 완전분산 · 제 " + round + "회" + (V14.v15Roll === 1 ? " · 서버 추천과 동일" : " · 재배분 " + (V14.v15Roll - 1) + "회");
if (btn) { btn.disabled = false; btn.removeAttribute("aria-busy"); }
toast("v15 5게임", "서로 겹치지 않는 30번호로 5게임을 뽑았습니다 — 제 " + round + "회, 첫 게임은 분석까지", "hit", 5000);
}

function lotInsDraws() { return (lotData && lotData[lotType] && lotData[lotType].draws) || []; }
function lotInsCurrent() {
var ds = lotInsDraws();
if (!ds.length) return null;
if (lotInsRound == null) return ds[0];
var hit = null;
ds.forEach(function (d) { if (!hit && Number(d.round) === Number(lotInsRound)) hit = d; });
return hit || ds[0];
}
function lotInsSet(round, scroll) {
lotInsRound = Number(round);
var d = lotInsCurrent();
if (lotType === "lotto" && d) LOT_TAX.amounts[1] = Number(d.first_amt) > 0 ? Number(d.first_amt) : 0;
lotInsRender();
lotTaxRender();
if (scroll) {
var p = document.getElementById("lotInsPanel");
if (p) p.scrollIntoView({ behavior: v14Motion() ? "smooth" : "auto", block: "center" });
}
}
function lotInsStep(dir) {
var ds = lotInsDraws(), cur = lotInsCurrent();
if (!cur || !ds.length) return;
var i = ds.indexOf(cur);
var j = Math.min(ds.length - 1, Math.max(0, i + dir));
lotInsSet(ds[j].round);
}
function lotInsFromInput(el) {
var ds = lotInsDraws();
var r = parseInt(String(el.value || "").replace(/[^0-9]/g, ""), 10);
var found = null;
ds.forEach(function (d) { if (!found && Number(d.round) === r) found = d; });
if (!found) {
el.value = curRoundOf();
toast("회차 없음", r ? "제 " + r + "회 기록이 없습니다 (1~" + ds[0].round + "회)" : "회차 번호를 넣어 주세요", "info", 3200);
return;
}
lotInsSet(r);
}
function curRoundOf() {
var d = lotInsCurrent();
return d ? d.round : "";
}
function lotBallsHit(nums, draw) {
var html = nums.map(function (n) {
return '<span class="ball ' + ballColor(n) + (draw.nums.indexOf(n) >= 0 ? " is-hit" : "") + '">' + n + "</span>";
}).join("");
return '<div class="ball-row">' + html + "</div>";
}
function lotPenBallsHit(grp, num, draw) {
var w = String(draw.num), m = String(num), k = 0;
for (var i = 5; i >= 0; i--) { if (m[i] === w[i]) k++; else break; }
var html = '<span class="ball b-grp">' + grp + '조</span>';
for (var j = 0; j < 6; j++) html += '<span class="ball b-pt' + (j >= 6 - k ? " is-hit" : "") + '">' + m[j] + "</span>";
return '<div class="ball-row">' + html + "</div>";
}
function lotInsMine(d) {
var mine = getTickets().filter(function (t) { return t.type === lotType && Number(t.round) === Number(d.round); });
var head = '<div class="li-mine-h"><span class="k">내 번호 대조</span><span class="s">' +
(mine.length ? mine.length + "게임 기록" : "기록 없음") + "</span></div>";
if (!mine.length) return '<div class="li-mine">' + head + '<div class="li-empty">이 회차에 내 구매·모의 기록이 없습니다.</div></div>';
var rows = mine.map(function (tk) {
var g = gradeTicket(tk);
var cls = g.prize > 0 ? "c-up" : "";
return '<div class="li-tk">' + (tk.type === "lotto" ? lotBallsHit(tk.nums, d) : lotPenBallsHit(tk.group, tk.num, d)) +
          '<div class="st ' + cls + '">' + escHtml(g.status) + (g.prize > 0 ? '<div style="font-size:10px;font-weight:500;color:var(--ink-3);">세전 ' + wonKr(g.prize) + "</div>" : "") + "</div></div>";
}).join("");
return '<div class="li-mine">' + head + rows + "</div>";
}
function liCell(k, v, s) {
return '<div class="li-cell"><div class="k">' + k + '</div><div class="v">' + v + "</div>" + (s ? '<div class="s">' + s + "</div>" : "") + "</div>";
}
function lotInsRender() {
var body = document.getElementById("lotInsBody"), meta = document.getElementById("lotInsMeta"), inp = document.getElementById("lotInsRound");
if (!body || !lotData) return;
if (lotInsType !== lotType) { lotInsType = lotType; lotInsRound = null; LOT_TAX.mode = lotType; lotTaxPills(); }
var ds = lotInsDraws(), d = lotInsCurrent();
if (!d) { body.innerHTML = '<div class="li-empty">회차 기록을 불러오지 못했습니다.</div>'; return; }
if (inp) inp.value = d.round;
var i = ds.indexOf(d);
if (meta) meta.textContent = "전체 " + ds.length.toLocaleString() + "회 중 " + (i + 1) + "번째";
var html = '<div class="li-hero"><b>제 ' + d.round + '회</b><span>' + (d.date || "-") + "</span></div>";
if (lotType === "lotto") {
var amt = Number(d.first_amt) || 0, cnt = Number(d.first_cnt) || 0;
var tax = lotTaxOf(amt), net = amt - tax;
html += renderLottoBalls(d.nums, d.bonus);
html += '<div class="li-grid">' +
liCell("1등 당첨자", cnt ? cnt + "명" : "기록 없음", cnt ? "1매 기준" : "") +
liCell("1인당 당첨금", amt > 0 ? wonKr(amt) : "기록 없음", amt > 0 ? "세전 · 실제 지급액" : "") +
liCell("세금", amt > 0 ? wonKr(tax) : "—", amt > 0 ? lotTaxRateLabel(amt) : "") +
liCell("세후 실수령", amt > 0 ? wonKr(net) : "—", amt > 0 ? "1매 기준" : "") +
          "</div>";
} else {
html += renderPensionBalls(d.group, d.num);
html += '<div style="margin-top:7px;font-size:11.5px;color:var(--ink-3);">보너스 번호 <b style="color:var(--ink-2);font-variant-numeric:tabular-nums;">' + escHtml(String(d.bonus || "-")) + "</b> · 끝 6자리 일치 시 월 100만원×10년</div>";
html += '<div class="li-grid">' +
liCell("1등 지급액", "16억 8,000만원", "월 700만원 × 20년") +
liCell("1등 월 실수령", wonKr(PEN_MONTHLY[1] - lotPenTax(PEN_MONTHLY[1], 240)), "세금 " + wonKr(lotPenTax(PEN_MONTHLY[1], 240)) + " (22%)") +
liCell("1등 세후 총액", wonKr((PEN_MONTHLY[1] - lotPenTax(PEN_MONTHLY[1], 240)) * 240), "240회 수령") +
liCell("이번 회차 내 기록", String(getTickets().filter(function (t) { return t.type === "pension" && Number(t.round) === Number(d.round); }).length) + "게임", "") +
          "</div>";
}
html += lotInsMine(d);
body.innerHTML = html;
}

function lotTaxOf(amount) {
var a = Math.max(0, Math.round(Number(amount) || 0));
if (a <= 2000000) return 0;
if (a <= 300000000) return Math.round(a * 0.22);
return Math.round(300000000 * 0.22 + (a - 300000000) * 0.33);
}
function lotTaxRateLabel(a) {
var v = Math.round(Number(a) || 0);
if (v <= 0) return "—";
if (v <= 2000000) return "비과세";
if (v <= 300000000) return "22%";
return "22%+33%";
}
    // 연금식 분할 지급: 비과세 판정은 "지급 총액"으로, 세율은 매회 지급액에 적용(국세청 안내).
function lotPenTax(monthly, count) {
if (monthly * count <= 2000000) return 0;
return Math.round(monthly * (monthly > 300000000 ? 0.33 : 0.22));
}
function wonKr(v) {
var n = Math.round(Number(v) || 0), a = Math.abs(n), s = "";
var eok = Math.floor(a / 100000000), man = Math.floor((a % 100000000) / 10000);
if (eok) s += eok.toLocaleString() + "억";
if (man) s += (s ? " " : "") + man.toLocaleString() + "만";
if (!eok && !man) s = a.toLocaleString();
return (n < 0 ? "-" : "") + s + "원";
}
function lotTaxPills() {
var l = document.getElementById("lotTaxBtnLotto"), p = document.getElementById("lotTaxBtnPension");
if (!l || !p) return;
l.classList.toggle("active", LOT_TAX.mode !== "pension");
p.classList.toggle("active", LOT_TAX.mode === "pension");
}
function lotTaxSetType(m, btn) {
LOT_TAX.mode = m === "pension" ? "pension" : "lotto";
if (btn && btn.parentElement) {
Array.prototype.forEach.call(btn.parentElement.querySelectorAll(".pill-btn"), function (b) { b.classList.remove("active"); });
btn.classList.add("active");
}
lotTaxRender();
}
function lotTaxNetHtml(amount) {
var tax = lotTaxOf(amount);
return wonKr(amount - tax) + (tax > 0 ? '<small>세금 ' + wonKr(tax) + "</small>" : '<small>세금 없음</small>');
}
function lotTaxEdit(el) {
var r = Number(el.dataset.tk);
var v = Number(String(el.value || "").replace(/[^0-9]/g, "")) || 0;
LOT_TAX.amounts[r] = v;
var fmt = v > 0 ? v.toLocaleString() : "";
if (el.value !== fmt) el.value = fmt;
var rate = document.getElementById("ltRate" + r), net = document.getElementById("ltNet" + r);
if (rate) { rate.textContent = lotTaxRateLabel(v); rate.classList.toggle("is-free", v > 0 && v <= 2000000); }
if (net) net.innerHTML = v > 0 ? lotTaxNetHtml(v) : '<span style="color:var(--ink-4);">—</span>';
}
function lotTaxRender() {
var body = document.getElementById("lotTaxBody"), note = document.getElementById("lotTaxNote"), meta = document.getElementById("lotTaxMeta");
if (!body || !lotData) return;
lotTaxPills();
if (LOT_TAX.mode === "pension") {
if (meta) meta.textContent = "동행복권 당첨구조 · 22% 분리과세";
var rows = [
["1등", "월 700만원 × 240회", PEN_MONTHLY[1], 240],
["2등", "월 100만원 × 120회", PEN_MONTHLY[2], 120],
["보너스", "월 100만원 × 120회", PEN_MONTHLY.bonus, 120],
["3등", "100만원 (끝 5자리)", 1000000, 1],
["4등", "10만원 (끝 4자리)", 100000, 1],
["5등", "5만원 (끝 3자리)", 50000, 1],
["6등", "5천원 (끝 2자리)", 5000, 1],
["7등", "1천원 (끝 1자리)", 1000, 1]
];
body.innerHTML = '<div class="lt-tbl"><div class="lt-hd"><span>등수</span><span>당첨금</span><span>세율</span><span style="text-align:right">실수령</span></div>' +
rows.map(function (r) {
var tax = lotPenTax(r[2], r[3]), net = r[2] - tax, total = net * r[3];
var rate = tax === 0 ? "비과세" : "22%";
var netHtml = wonKr(net) + '<small>' + (r[3] > 1 ? "총 " + wonKr(total) : "일시금") + "</small>";
return '<div class="lt-row"><span class="lt-rank">' + r[0] + '</span><span class="lt-pre">' + r[1] + '</span>' +
              '<span class="lt-rate' + (tax === 0 ? " is-free" : "") + '">' + rate + '</span><span class="lt-net">' + netHtml + "</span></div>";
}).join("") + "</div>";
if (note) note.innerHTML = "연금복권은 당첨금을 <b>매월 나눠 지급</b>하므로, 1등 총액 16억 8,000만원이 3억원을 넘어도 매회 700만원에 <b>22%</b>만 적용됩니다(소득세 20% + 지방소득세 2%). <b>2등 월 100만원도 과세</b>됩니다 — 비과세 기준(200만원)은 한 번에 받는 금액이 아니라 <b>나눠 받는 금액의 합계</b>(1억 2,000만원)로 판정하기 때문입니다(소득세법 제84조). 3~7등은 합계 200만원 이하라 <b>전액 비과세</b>. 200만원 이하 비과세 기준은 2023년 1월 1일부터 5만원에서 200만원으로 올라갔습니다.";
return;
}
if (meta) meta.textContent = "기타소득세 22% / 33% · 200만원 이하 비과세";
var d = lotInsCurrent();
var amt1 = Number(LOT_TAX.amounts[1]) || 0;
var rows2 = ["2", "3"].map(function (r) {
var v = Number(LOT_TAX.amounts[r]) || 0;
return '<div class="lt-row"><span class="lt-rank">' + r + '등</span>' +
          '<input class="lt-in" type="text" inputmode="numeric" data-tk="' + r + '" value="' + (v > 0 ? v.toLocaleString() : "") + '" placeholder="금액 입력" aria-label="' + r + '등 세전 당첨금" oninput="lotTaxEdit(this)">' +
          '<span class="lt-rate' + (v > 0 && lotTaxOf(v) === 0 ? " is-free" : "") + '" id="ltRate' + r + '">' + lotTaxRateLabel(v) + '</span>' +
          '<span class="lt-net" id="ltNet' + r + '">' + (v > 0 ? lotTaxNetHtml(v) : '<span style="color:var(--ink-4);">—</span>') + "</span></div>";
}).join("");
body.innerHTML = '<div class="lt-tbl"><div class="lt-hd"><span>등수</span><span>세전 당첨금</span><span>세율</span><span style="text-align:right">세후 실수령</span></div>' +
        '<div class="lt-row"><span class="lt-rank">1등</span>' +
        '<input class="lt-in" type="text" inputmode="numeric" data-tk="1" value="' + (amt1 > 0 ? amt1.toLocaleString() : "") + '" placeholder="금액 입력" aria-label="1등 세전 당첨금" oninput="lotTaxEdit(this)">' +
        '<span class="lt-rate' + (amt1 > 0 && lotTaxOf(amt1) === 0 ? " is-free" : "") + '" id="ltRate1">' + lotTaxRateLabel(amt1) + '</span>' +
        '<span class="lt-net" id="ltNet1">' + (amt1 > 0 ? lotTaxNetHtml(amt1) : '<span style="color:var(--ink-4);">—</span>') + "</span></div>" +
rows2 +
        '<div class="lt-row"><span class="lt-rank">4등</span><span class="lt-pre">50,000원 (고정)</span><span class="lt-rate is-free">비과세</span><span class="lt-net">50,000원</span></div>' +
        '<div class="lt-row"><span class="lt-rank">5등</span><span class="lt-pre">5,000원 (고정)</span><span class="lt-rate is-free">비과세</span><span class="lt-net">5,000원</span></div>' +
        "</div>" +
        '<div class="lt-total">' + (amt1 > 0
? (d && amt1 === Number(d.first_amt) ? "제 " + d.round + "회 1등 실제 당첨금" : "입력한 1등 당첨금") +
            " <b>" + wonKr(amt1) + "</b> · 세금 <b>" + wonKr(lotTaxOf(amt1)) + "</b> · 실수령 <b>" + wonKr(amt1 - lotTaxOf(amt1)) + "</b>"
: "1등 칸에 금액을 넣으면 세금과 실수령액이 바로 나옵니다") + "</div>";
if (note) note.innerHTML = "복권 당첨금은 <b>기타소득</b>입니다. 200만원 이하 <b>비과세</b>, 3억원 이하 <b>22%</b>(소득세 20% + 지방소득세 2%), 3억원 초과분은 <b>33%</b>(초과분에만 적용). 1등 금액은 <b>그 회차 실제 1인당 당첨금</b>으로 채우고, 2·3등은 판매량에 따라 매주 달라져 <b>직접 입력</b>하면 바로 계산합니다. 계산은 원 단위 반올림이라 실제 지급 시 10원 미만 절사로 몇 원 차이가 날 수 있습니다.";
}

    /* ── 회차 막대 → 플로팅 툴팁 (이벤트 위임) ─────────────────── */
function lfBind() {
const wrap = document.getElementById("lotFlow");
if (!wrap || wrap.__v14) return;
wrap.__v14 = true;
function show(col) {
const pts = window.__lotFlow || [];
const p = pts[Number(col.getAttribute("data-ix"))];
if (!p) return;
const r = col.getBoundingClientRect();
v14TipShow(
          '<span class="tt-k">제 ' + p.round + "회</span>" +
          '<div class="tt-r"><em>구매</em><span>' + p.games + "게임 · " + Number(p.spent).toLocaleString() + "원</span></div>" +
          '<div class="tt-r"><em>당첨</em><span>' + Number(p.won).toLocaleString() + "원</span></div>" +
          '<div class="tt-r"><em>이번 회차</em><span><b>' + fmtKrw(p.roundNet) + "</b></span></div>" +
          '<div class="tt-r"><em>누적</em><span>' + fmtKrw(p.net) + " · ROI " + p.roi.toFixed(1) + "%</span></div>",
r.left + r.width / 2, r.top - 2
);
}
wrap.addEventListener("pointerover", function (e) {
const c = e.target.closest(".lf-col");
if (c) show(c);
});
wrap.addEventListener("pointermove", function (e) {
const c = e.target.closest(".lf-col");
if (c && e.pointerType !== "touch") show(c);
});
wrap.addEventListener("pointerout", function (e) {
if (e.target.closest(".lf-col")) v14TipHide();
});
wrap.addEventListener("focusin", function (e) {
const c = e.target.closest(".lf-col");
if (c) show(c);
});
wrap.addEventListener("focusout", v14TipHide);
wrap.addEventListener("click", function (e) {
const c = e.target.closest(".lf-col");
if (!c) return;
const on = c.classList.contains("is-sel");
Array.prototype.forEach.call(wrap.querySelectorAll(".lf-col"), function (x) { x.classList.remove("is-sel"); });
if (!on) c.classList.add("is-sel");
show(c);
});
}

  /* v61 청크 시작 — 복권 탭을 열면 준비한다 */
try { ddayStart(); } catch (e) { MC.warn("lottery init dday", e); }
try { lfBind(); } catch (e) { MC.warn("lottery init lf", e); }
try { llPaint(false); } catch (e) { MC.warn("lottery init ll", e); }
try {
var v14Inp2 = document.getElementById("lotAnaInput");
if (v14Inp2) v14Inp2.addEventListener("input", function () {
try {
var p = lotAnaParsed();
if (p.length === 6 && p.join(",") !== V14.slots.join(",")) { V14.slots = p.slice(); llPaint(false); }
} catch (e) { MC.warn("lot input", e); }
});
} catch (e) { MC.warn("lottery init inp", e); }

})(window.MoneyCore);

/* ═══ v61 extras · tab-lottery — 77~79 복권 심화 ═══ */
(function () {
  var MC = window.MoneyCore;
  if (!MC || window.__v61Lot) return; window.__v61Lot = true;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return MC.esc(s); };
  function host() { var v = $("lotteryView"); if (!v) return null; var h = $("v61LotHost"); if (!h) { h = document.createElement("div"); h.id = "v61LotHost"; v.appendChild(h); } return h; }
  function card(id, title, kicker, html) {
    var el = $(id);
    if (!el) { el = document.createElement("section"); el.className = "panel v61-card"; el.id = id; el.innerHTML = '<div class="sec-head"><span class="sec-title">' + esc(title) + (kicker ? ' <span class="sec-title-k">' + esc(kicker) + '</span>' : '') + '</span></div><div class="v61-body" id="' + id + 'Body"></div>'; var h = host(); if (h) h.appendChild(el); }
    var b = $(id + "Body"); if (b) b.innerHTML = html; return el;
  }
  function draws() { try { return ((typeof lotData!=="undefined"?lotData:null) && lotData.lotto && lotData.lotto.draws) || []; } catch (e) { MC.warn("lot draws", e); return []; } }
  function picksHist() { return []; }
  /* #77 v15 적중 복기 레이더 — 최근 회차 30번호 커버·당첨 분포 */
  function r77() {
    var ds = draws(); if (!ds.length) { card("v61LotRadar", "복권 v15 적중 복기 레이더", "최근 당첨번호 분포", '<div class="v61-note">로또 회차 데이터를 불러오는 중입니다.</div>'); return; }
    var recent = ds.slice(0, 5); var cnt = {}; recent.forEach(function (d) { (d.nums || []).forEach(function (n) { cnt[n] = (cnt[n] || 0) + 1; }); });
    var last = ds[0];
    var cells = []; for (var n = 1; n <= 45; n++) { var c = cnt[n] || 0; var hit = (last.nums || []).indexOf(n) >= 0; cells.push('<i class="v61-lnum' + (hit ? " hit" : "") + '" data-c="' + c + '" title="' + n + '번 · 최근 5회 ' + c + '회 출현">' + n + '</i>'); }
    var dist = [0, 0, 0, 0, 0]; recent.forEach(function (d) { var s = (d.nums || []).reduce(function (a, b) { return a + b; }, 0); var idx = s < 90 ? 0 : s < 120 ? 1 : s < 150 ? 2 : s < 180 ? 3 : 4; dist[idx]++; });
    card("v61LotRadar", "복권 v15 적중 복기 레이더", last ? last.round + "회 기준" : "", '<div class="v61-lgrid">' + cells.join("") + '</div>'
      + '<div class="v61-note">최근 5회(' + recent.map(function (d) { return d.round; }).join("·") + '회) 30번호 커버 — 진한 칸 = 최근 5회 2회 이상 출현 · 윤곽선 = 직전 회차 당첨번호</div>'
      + '<div class="v61-note">직전 회차 합계 분포: ' + dist.map(function (v, i) { return ["~90", "90~119", "120~149", "150~179", "180+"][i] + " " + v; }).join(" · ") + '</div>');
  }
  /* #78 복권 조합 슬롯 비교 & 등수별 세후 계산기 UX */
  function r78() {
    var rec = {}; try { rec = ((typeof lotData!=="undefined"?lotData:null) && lotData.recommended) || {}; } catch (e) { MC.warn("rec", e); }
    var games = (rec.lotto || rec["로또"] || []).slice ? (rec.lotto || rec["로또"] || []) : [];
    var slots = ((typeof V14!=="undefined"?V14:null) && V14.slots) || [];
    var rows = (games.length ? games : []).slice(0, 5).map(function (g, i) { var ns = Array.isArray(g) ? g : (g.nums || g.numbers || g.n || []); return '<tr><td>A~E조 ' + (i + 1) + '</td><td>' + ns.map(function (x) { return '<i class="v61-lnum sm">' + esc(x) + '</i>'; }).join(" ") + '</td></tr>'; }).join("");
    if (!rows) rows = '<tr><td colspan="2">' + (slots.length ? slots.join(", ") : "추천 조합 데이터를 불러오는 중입니다.") + '</td></tr>';
    card("v61LotSlots", "복권 조합 슬롯 비교 · 세후 계산기", "추천 5게임", '<table class="v61-table"><thead><tr><th>슬롯</th><th>번호</th></tr></thead><tbody>' + rows + '</tbody></table>'
      + '<div class="v61-row2"><select id="v61LotRank" class="v61-inp" aria-label="등수 선택"><option value="1">1등 (세금 33%)</option><option value="2">2등 (세금 33%)</option><option value="3">3등 (세금 22%)</option><option value="4">4등 (비과세)</option><option value="5">5등 (비과세)</option></select><input id="v61LotAmt" type="number" class="v61-inp" value="5000" aria-label="당첨금" /><span id="v61LotNet" class="v61-note"></span></div>');
    function calc() { var r = ($("v61LotRank") || {}).value || "1"; var amt = Number(($("v61LotAmt") || {}).value) || 0; var tax = (r === "1" || r === "2") ? 0.33 : r === "3" ? 0.22 : 0; var net = Math.round(amt * (1 - tax)); var el = $("v61LotNet"); if (el) el.textContent = "세후 " + net.toLocaleString("ko-KR") + "원 (원천세 " + Math.round(amt * tax).toLocaleString("ko-KR") + "원)"; }
    var a = $("v61LotRank"), b = $("v61LotAmt"); if (a) a.onchange = calc; if (b) b.oninput = calc; calc();
  }
  /* #79 실전 vs 모의 분리 필터 & 누적 회수율 추이 */
  function r79() {
    var tk = []; try { tk = JSON.parse(MC.store.get("money.lotTickets.v1", "[]") || "[]"); } catch (e) { MC.warn("tickets parse", e); }
    var sep = window.sepLot || null;
    card("v61LotScope", "복권 실전 vs 모의 분리", "누적 회수율", '<div class="v61-row2"><select id="v61LotMode" class="v61-inp" aria-label="복권 실전·모의 보기"><option value="all">전체</option><option value="real">실전 구매</option><option value="mock">모의</option></select><span id="v61LotRoI" class="v61-note"></span></div>'
      + '<div id="v61LotTrend" class="v61-bars"></div><div class="v61-note">실전/모의 구분은 티켓 표시와 지출 합계에서 파생합니다 · 회수율 = 당첨 회수 ÷ 구매 지출</div>');
    var sel = $("v61LotMode"); if (!sel) return;
    function paint() {
      var hist = []; try { hist = ((typeof lotData!=="undefined"?lotData:null) && lotData.history_picks) || []; } catch (e) { MC.warn("hist picks", e); }
      var rows = hist.slice ? hist.slice(-8) : [];
      var html = rows.map(function (h) { var r = Number(h.roi != null ? h.roi : (h.recovery != null ? h.recovery : 0)); var v = r <= 2 ? r * 100 : r; return '<div class="v61-bar-item" title="' + esc(h.round || h.date || "") + ' 회수율 ' + v.toFixed(0) + '%"><i class="' + (v >= 100 ? "up" : "on") + '" style="height:' + Math.max(4, Math.min(48, Math.round(v / 4))) + 'px"></i><span>' + esc(String(h.round || "").slice(-3)) + '</span></div>'; }).join("");
      var el = $("v61LotTrend"); if (el) el.innerHTML = html || '<span class="v61-note">회차별 회수율 기록이 없습니다 (모의 추첨부터 누적).</span>';
      var hist2 = []; try { hist2 = ((typeof lotData!=="undefined"?lotData:null) && lotData.lotto && lotData.lotto.stats) || null; } catch (e) { hist2 = null; }
      var roi = $("v61LotRoI"); if (roi) roi.textContent = "모드: " + sel.options[sel.selectedIndex].text + " · 티켓 " + tk.length + "건";
    }
    sel.onchange = paint; paint();
  }
  function renderAllLot() { [r77, r78, r79].forEach(function (f) { try { f(); } catch (e) { MC.warn("v61lot " + f.name, e); } }); }
  MC.every("v61LotRefresh", 1500, function () { if ((typeof lotData!=="undefined"?lotData:null) && currentMode === "lottery") { if (String(lotData.updated_at || "") !== window.__v61LotStamp) { window.__v61LotStamp = String(lotData.updated_at || ""); renderAllLot(); } } });
})();

