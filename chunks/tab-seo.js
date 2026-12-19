/* Money v61 chunk: seo (자동 생성 — build_split.py) */
(function (MC) {
MC.__register("seo", { setNoteCat: setNoteCat, notesMergeArchive: notesMergeArchive, loadNotes: loadNotes, noteToggleGroup: noteToggleGroup, noteSearchClear: noteSearchClear, noteJump: noteJump, renderNoteTimeline: renderNoteTimeline, renderNotes: renderNotes, seoLoadReports: seoLoadReports, loadSeo: loadSeo, parseNaverLive: parseNaverLive, naverDocTitle: naverDocTitle, renderSeo: renderSeo, renderInternalLinks: renderInternalLinks, renderSeoGauge: renderSeoGauge, renderSeoGa4: renderSeoGa4, renderAdsenseGate: renderAdsenseGate, renderCompAudit: renderCompAudit, renderSeoGrowth: renderSeoGrowth, initSeoReports: initSeoReports, renderSeoReport: renderSeoReport, copyHermesPrompt: copyHermesPrompt, renderSeoPosts: renderSeoPosts, nrdList: nrdList, nrdTitle: nrdTitle, v14HlKind: v14HlKind, v14HlNumbers: v14HlNumbers, v14HlQuery: v14HlQuery, v14Odo: v14Odo, nrdPaint: nrdPaint, noteReaderOpen: noteReaderOpen, noteReaderClose: noteReaderClose, noteReaderStep: noteReaderStep, noteReaderJump: noteReaderJump, v14NotesAfter: v14NotesAfter, smxOk: smxOk, smxRows: smxRows, smxFilterSet: smxFilterSet, smxMatch: smxMatch, smxPaintFilter: smxPaintFilter, smxInsp: smxInsp, smxRender: smxRender, smxBind: smxBind, seoGaugeAnim: seoGaugeAnim, wlOpsEntries: wlOpsEntries });

function setNoteCat(cat, btn) {
noteCat = cat;
btn.parentElement.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
btn.classList.add("active");
renderNotes();
}

function notesMergeArchive() {
if (notesArchiveBusy || !notesData || !notesData.archive) return notesArchiveBusy;
notesArchiveBusy = fetch("./notes-archive.json?t=" + Date.now())
.then(r => r.ok ? r.json() : null)
.then(j => {
if (!j || !Array.isArray(j.notes) || !notesData) return;
const have = new Set((notesData.notes || []).map(n => n.id));
const older = j.notes.filter(n => !have.has(n.id));
notesData.notes = (notesData.notes || []).concat(older);
notesData.archiveLoaded = true;
if (currentMode === "notes") renderNotes();
try { insRender(); } catch (e) { MC.warn("tab-seo.js:23 notesMergeArchive", e); }
document.dispatchEvent(new Event("notes:full"));
}).catch(function (er) { MC.warn("promise catch", er); });
return notesArchiveBusy;
}
async function loadNotes() {
if (notesData && !notesData.recentOnly) { renderNotes(); notesMergeArchive(); return; }
try {
const res = await fetch("./notes.json?t=" + Date.now());
notesData = await res.json();
renderNotes();
notesMergeArchive();
} catch (e) {
document.getElementById("notesList").innerHTML = `<div style="color:var(--ink-3);font-size:13px;">메모장을 불러오지 못했습니다.</div>`;
}
}

function noteToggleGroup(d) {
if (!d) return;
if (noteClosed.has(d)) noteClosed.delete(d); else noteClosed.add(d);
const grp = Array.prototype.find.call(document.querySelectorAll("#notesList .note-date-group"), g => g.getAttribute("data-ndate") === d);
if (!grp) return;
grp.classList.toggle("is-closed", noteClosed.has(d));
const lab = grp.querySelector(".note-date-label");
if (lab) lab.setAttribute("aria-expanded", noteClosed.has(d) ? "false" : "true");
}
function noteSearchClear() {
const inp = document.getElementById("noteSearch");
if (inp) inp.value = "";
renderNotes();
}
    // 오늘 타임라인에서 누른 메모 — 날짜 그룹을 펼치고 원문을 연 뒤 그 자리로 내려간다.
function noteJump(id) {
const row = Array.prototype.find.call(document.querySelectorAll("#notesList .note-row"), r => r.getAttribute("data-nid") === id);
if (!row) return;
const grp = row.closest(".note-date-group");
if (grp && grp.classList.contains("is-closed")) noteToggleGroup(grp.getAttribute("data-ndate"));
row.classList.add("open");
const h = row.querySelector(".note-toggle-hint");
if (h) h.textContent = "원문 접기";
row.scrollIntoView({ behavior: "smooth", block: "center" });
row.classList.add("is-flash");
setTimeout(() => row.classList.remove("is-flash"), 1300);
}
function renderNoteTimeline() {
const el = document.getElementById("noteTimeline");
const meta = document.getElementById("noteTlMeta");
if (!el || !notesData) return;
const today = ymd(kstNow());
const todayList = (notesData.notes || [])
.map(n => Object.assign({}, n, { _when: noteWhen(n) }))
.filter(n => n._when.date === today)
.sort((a, b) => a._when.stamp.localeCompare(b._when.stamp));
if (!todayList.length) {
el.innerHTML = `<div class="ntl-empty">오늘 기록된 메모가 아직 없습니다. 06:20 아침 브리핑부터 시간순으로 여기에 쌓입니다.</div>`;
if (meta) meta.textContent = "오늘 0건";
return;
}
if (meta) meta.textContent = `오늘 ${todayList.length}건 · ${todayList[0]._when.time || ""}~${todayList[todayList.length - 1]._when.time || ""}`;
el.innerHTML = todayList.map(n => `
        <button type="button" class="ntl-item" onclick="noteJump(this.dataset.nid)" data-nid="${escHtml(n.id)}" title="${escHtml(n.title)}">
          <span class="ntl-top"><span class="ntl-time">${n._when.time || "-"}</span><span class="ntl-cat">${catLabel[n.category] || n.category || "메모"}</span></span>
          <span class="ntl-t">${escHtml(n.title.replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF]\s*/u, ""))}</span>
        </button>`).join("");
}

function renderNotes() {
if (!notesData) return;
document.getElementById("notesUpdated").textContent = notesData.updated_at || "-";
const q = (document.getElementById("noteSearch")?.value || "").trim().toLowerCase();
const list = (notesData.notes || [])
.filter(n => {
const catOk = noteCat === "all" || (noteCat === "high" ? n.priority === "high" : n.category === noteCat);
if (!catOk) return false;
if (!q) return true;
return [n.title, n.summary, n.full_text].join(" ").toLowerCase().includes(q);
})
.map(n => Object.assign({}, n, { _when: noteWhen(n) }))
.sort((a, b) => b._when.stamp.localeCompare(a._when.stamp));
if (document.getElementById("notesCount")) document.getElementById("notesCount").textContent = `${list.length}건`;
renderNoteTimeline();
if (!list.length) {
document.getElementById("notesList").innerHTML = `<div style="padding:18px 0;text-align:center;color:var(--ink-3);font-size:13px;">조건에 맞는 알림 메모가 없습니다.</div>`;
return;
}
const groups = {};
list.forEach(n => {
const d = n._when.date || "날짜 미상";
(groups[d] = groups[d] || []).push(n);
});
document.getElementById("notesList").innerHTML = Object.keys(groups).sort((a, b) => b.localeCompare(a)).map(d => `
        <div class="note-date-group${noteClosed.has(d) ? " is-closed" : ""}" data-ndate="${d}">
          <div class="note-date-label" role="button" tabindex="0" aria-expanded="${noteClosed.has(d) ? "false" : "true"}" onclick="noteToggleGroup(this.parentElement.getAttribute('data-ndate'))" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();noteToggleGroup(this.parentElement.getAttribute('data-ndate'))}"><span class="ndl-l"><i class="ndl-car">▼</i><span>${d}</span></span><span>${groups[d].length}건</span></div>
          ${groups[d].map(n => `
            <div class="note-row" data-nid="${escHtml(n.id)}" onclick="this.classList.toggle('open'); const h=this.querySelector('.note-toggle-hint'); h.textContent=this.classList.contains('open')?'원문 접기':'눌러서 원문 전체 보기';">
              <div class="note-top">
                <div class="note-title">
                  <span class="note-dot ${n.priority === 'high' ? 'is-high' : ''}"></span>
                  <span>${n.title.replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF]\s*/u, '')}</span>
                </div>
                <div class="note-meta">
                  <span>${n._when.time || "-"}</span>
                  <span class="note-cat-tag">${catLabel[n.category] || n.category}</span>
                </div>
              </div>
              <div class="note-summary">${escHtml(n.summary || "")}</div>
              <div class="note-toggle-hint">원문 보기</div>
              <div class="note-full" onclick="event.stopPropagation()">${formatNoteFull(n.full_text || n.summary)}</div>
            </div>
          `).join("")}
        </div>
      `).join("");
}

function seoLoadReports() {
if (!seoData || seoData.daily_reports || seoReportsBusy) return seoReportsBusy;
seoReportsBusy = fetch("./seo-reports.json?t=" + Date.now())
.then(r => r.ok ? r.json() : null)
.then(j => {
if (!j || !seoData) return;
seoData.daily_reports = j.daily_reports || [];
try { initSeoReports(); } catch (e) { MC.warn("tab-seo.js:144 seoLoadReports", e); }
document.dispatchEvent(new Event("seo:reports"));
}).catch(function (er) { MC.warn("promise catch", er); });
return seoReportsBusy;
}
async function loadSeo() {
if (seoData) { renderSeo(); return; }
try {
const [res, nl, pr] = await Promise.all([
fetch("./seo.json?t=" + Date.now()),
fetch("./naver_seo_live.json?t=" + Date.now(), { cache: "no-store" }).catch(() => null),
fetch("./seo-posts.json?t=" + Date.now()).catch(() => null),
]);
seoData = await res.json();
if (pr && pr.ok) {
try { const pj = await pr.json(); seoData.posts = pj.posts || []; } catch (e) { MC.warn("tab-seo.js:159 loadSeo", e); }
}
if (seoData.posts == null) seoData.posts = [];
        // 네이버 웹마스터 '검색 키워드·웹문서 TOP'은 seo.json에 없고 이 파일에만 있어서 같이 읽는다.
if (nl && nl.ok) { try { naverLive = await nl.json(); } catch (e) { naverLive = null; } }
renderSeo();
        // 일일 보고서는 첫 그림을 막지 않게 잠시 뒤에 읽는다.
setTimeout(seoLoadReports, 350);
} catch (e) {
document.getElementById("seoKpiGrid").innerHTML = `<div style="color:var(--ink-3);font-size:13px;">SEO 데이터를 불러오지 못했습니다.</div>`;
}
}

    // 네이버 웹마스터 도구에서 긁어 온 표(exposure_text)를 키워드·문서 목록으로 되살린다.
    // 형식: "1 \t\n스텐 연마제 제거\n\t66\t2,423\t2.7"
function parseNaverLive() {
const out = { keywords: [], documents: [] };
const text = (naverLive && naverLive.exposure_text) || "";
if (!text) return out;
const lines = text.split("\n").map(l => l.replace(/\t/g, " ").trim()).filter(Boolean);
const grab = (startMark, endMark) => {
const start = lines.findIndex(l => l.includes(startMark));
if (start < 0) return [];
const rows = [];
for (let k = start + 1; k < lines.length; k++) {
if (lines[k].includes(endMark)) break;
if (!/^\d{1,2}$/.test(lines[k])) continue;
const name = lines[k + 1];
const m = (lines[k + 2] || "").match(/^([\d,]+)\s+([\d,]+)\s+([\d.]+)$/);
if (!name || !m) continue;
rows.push({ name, clicks: +m[1].replace(/,/g, ""), impressions: +m[2].replace(/,/g, ""), ctr: +m[3] });
k += 2;
}
return rows;
};
out.keywords = grab("검색 키워드 TOP", "검색 웹문서 TOP");
out.documents = grab("검색 웹문서 TOP", "chevron_left");
return out;
}

    // 네이버 문서 URL → 발행 글 제목 (없으면 주소 마지막 조각을 사람이 읽는 형태로)
function naverDocTitle(u) {
const dec = (() => { try { return decodeURIComponent(String(u || "")); } catch (e) { return String(u || ""); } })();
const hit = (seoData?.posts || []).find(p => {
let pu = p.url || "";
try { pu = decodeURIComponent(pu); } catch (e) { MC.warn("tab-seo.js:204 naverDocTitle", e); }
return pu === dec;
});
if (hit && hit.title) return escHtml(hit.title);   // 호출부가 innerHTML 이다
const tail = dec.replace(/\/+$/, "").split("/").pop() || dec;
return escHtml(tail.replace(/-/g, " "));
}

function renderSeo() {
if (!seoData) return;
const g = seoData.portals?.google || {};
const n = seoData.portals?.naver || {};
const d = seoData.portals?.daum || {};
const num = v => Number(v || 0).toLocaleString();
const dash = v => (v === undefined || v === null || v === "" ? "-" : v);
const nImpr = Number(n.impressions) || 0;
const nImprTxt = nImpr >= 10000 ? (nImpr / 10000).toFixed(1) + "만" : num(nImpr);
document.getElementById("seoUpdated").textContent = seoData.updated_at || "-";

document.getElementById("seoKpiGrid").innerHTML = `
        <div class="stat-item"><div class="stat-k">구글 (3개월)</div><div class="stat-v">${num(g.clicks)}클릭</div><div class="stat-s">노출 ${num(g.impressions)} · CTR ${dash(g.ctr)}% · 평균 ${dash(g.avg_pos)}위</div></div>
        <div class="stat-item"><div class="stat-k">네이버 (30일)</div><div class="stat-v c-up">${num(n.clicks)}클릭 (${dash(n.growth_clicks)})</div><div class="stat-s">노출 ${nImprTxt} (${dash(n.growth_impressions)}) · CTR ${dash(n.ctr)}%</div></div>
        <div class="stat-item"><div class="stat-k">다음 (Daum)</div><div class="stat-v">오늘 ${num(d.today_impr)}노출</div><div class="stat-s">일평균 ${num(d.avg10_impr)} · 주평균 ${num(d.weekly_impr)}노출<span class="stat-s-sub">일평균 수집 ${num(d.avg10_crawl)}건</span></div></div>
        <div class="stat-item"><div class="stat-k">목표 진행</div><div class="stat-v">일 $${dash(seoData.goal?.daily_adsense_usd)}</div><div class="stat-s">목표 일 PV ${num(seoData.goal?.target_daily_pv)}</div></div>
      `;

const gIndexed = Number(g.indexed) || 0, gNotIdx = Number(g.not_indexed) || 0;
document.getElementById("seoGoogleIndexRate").textContent = gIndexed
? `색인율 ${dash(g.index_rate)}% (${gIndexed}/${gIndexed + gNotIdx})`
: "색인 데이터 없음";
const reasons = g.reasons || [];
document.getElementById("seoGoogleReasons").innerHTML = reasons.length ? reasons.map(r => `
        <div class="holding-row" style="flex-direction:column;align-items:stretch;gap:4px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:600;color:var(--ink);">${escHtml(r.reason)}</span>
            <span class="badge ${String(r.status || "").includes('복구') || String(r.status || "").includes('수리') ? 'c-down' : 'c-flat'}" style="background:var(--surface-2);">${dash(r.count)}개 · ${dash(r.status)}</span>
          </div>
          <div style="font-size:12px;color:var(--ink-3);">대응: ${escHtml(dash(r.action))}</div>
        </div>
      `).join("") : emptyState("구글 미색인 원인 분석 데이터가 없습니다.");

document.getElementById("seoPage1Blockers").innerHTML = (seoData.why_not_page1 || []).map(b => `
        <div class="holding-row" style="flex-direction:column;align-items:stretch;gap:4px;">
          <strong style="font-size:13px;color:var(--ink);">${escHtml(b.factor)}</strong>
          <div style="font-size:12px;color:var(--ink-2);line-height:1.45;">${escHtml(b.detail)}</div>
        </div>
      `).join("") || emptyState("1페이지 진입 진단 데이터가 없습니다.");

      // ── 네이버 고노출·저클릭 제목 수술 ──────────────────────────────
const live = parseNaverLive();
const oppMeta = document.getElementById("seoNaverOppsMeta");
if (oppMeta) oppMeta.textContent = `CTR ${dash(n.ctr)}% → 3% 목표`;
const opps = live.documents
.filter(k => k.impressions >= 500 && k.ctr < 3)
.sort((a, b) => (b.impressions - a.impressions))
.slice(0, 5);
document.getElementById("seoNaverOpps").innerHTML = opps.length ? opps.map(o => {
const gain = Math.round(o.impressions * 0.03) - o.clicks;
return `
        <div class="holding-row" style="flex-direction:column;align-items:stretch;gap:4px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <strong style="font-size:13px;color:var(--ink);word-break:keep-all;">${naverDocTitle(o.name)}</strong>
            <span class="badge" style="background:var(--surface-2);white-space:nowrap;">노출 ${o.impressions.toLocaleString()} · CTR ${o.ctr}%</span>
          </div>
          <div style="font-size:12px;color:var(--ink-2);">${o.clicks}클릭${gain > 0 ? ` · CTR 3%면 <b style="font-weight:600;color:var(--ink);">+${gain.toLocaleString()}클릭</b> 더 받습니다` : ""}</div>
        </div>`;
}).join("") : emptyState("네이버 키워드 노출/클릭 데이터를 아직 읽지 못했습니다.");

      // ── 포털별 효자 키워드 / 인기 문서 ──────────────────────────────
const kwTop = live.keywords
.filter(k => k.impressions >= 10)
.sort((a, b) => b.clicks - a.clicks)
.slice(0, 5);
const docTop = live.documents.slice().sort((a, b) => b.clicks - a.clicks).slice(0, 5);
let topHtml = "";
if (kwTop.length) {
topHtml += `<div class="seo-sub-h">네이버 검색 키워드 TOP 5</div>` + kwTop.map(k => `
          <div class="holding-row"><span style="font-size:13px;">${escHtml(k.name)}</span><span class="t-num" style="font-size:12px;color:var(--ink-2);white-space:nowrap;">${k.clicks}클릭 / ${k.impressions.toLocaleString()}노출 (${k.ctr}%)</span></div>
        `).join("");
}
if (docTop.length) {
topHtml += `<div class="seo-sub-h">네이버 인기 문서 TOP 5</div>` + docTop.map(k => `
          <div class="holding-row"><span style="font-size:13px;word-break:keep-all;">${naverDocTitle(k.name)}</span><span class="t-num" style="font-size:12px;color:var(--ink-2);white-space:nowrap;">${k.clicks}클릭 / ${k.impressions.toLocaleString()}노출 (${k.ctr}%)</span></div>
        `).join("");
}
const gaPages = (seoData.ga4?.top_pages_7d || seoData.ga4?.top_pages || []).slice(0, 5);
if (gaPages.length) {
topHtml += `<div class="seo-sub-h">GA4 7일 조회수 TOP 5</div>` + gaPages.map(p => `
          <div class="holding-row"><span style="font-size:13px;word-break:keep-all;">${escHtml(p.page || p.title || "-")}</span><span class="t-num" style="font-size:12px;color:var(--ink-2);white-space:nowrap;">${Number(p.views || 0).toLocaleString()}뷰${p.change ? ` (${p.change})` : ""}</span></div>
        `).join("");
}
document.getElementById("seoTopKeywords").innerHTML = topHtml || emptyState("키워드·문서 데이터를 아직 읽지 못했습니다.");

document.getElementById("seoClusters").innerHTML = (seoData.clusters || []).map(c => `
        <div class="holding-row" style="flex-direction:column;align-items:stretch;gap:4px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:13px;color:var(--ink);">${escHtml(c.name)}</strong>
            <span class="t-num" style="font-size:12px;font-weight: 500;color:var(--ink);">${c.count}개 (${c.pct}%)</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink-3);">
            <span>${escHtml(c.cpc_note)}</span>
            <span style="color:var(--ink-2);font-weight:600;">목표 ${escHtml(c.target_note)}</span>
          </div>
        </div>
      `).join("") || emptyState("클러스터 데이터가 없습니다.");
document.getElementById("seoTotalPostsMeta").textContent = `글 ${seoData.total_posts || 0}개 · 페이지 ${seoData.total_pages || 0}개`;
document.getElementById("seoPortalTbody").innerHTML = (seoData.portal_index_table || []).map(row => `
        <tr>
          <td class="p-name" style="font-weight: 500;white-space:nowrap;">${escHtml(row.portal)}</td>
          <td class="p-stat num t-num"><span class="m-only">색인 </span>${row.indexed}</td>
          <td class="p-stat num t-num"><span class="m-only">미색인 </span>${row.not_indexed}</td>
          <td class="p-stat num t-num" style="font-weight: 600; color: var(--ink);"><span class="m-only">색인율 </span>${row.rate}</td>
          <td class="p-note" style="font-size:12px;color:var(--ink-2);">${escHtml(row.note)}</td>
        </tr>
      `).join("") || `<tr><td colspan="5" style="color:var(--ink-3);font-size:13px;">3포털 색인 비교 데이터가 없습니다.</td></tr>`;

      // 한 섹션이 비어도 탭 전체가 깨지지 않게 섹션별로 따로 그린다.
[renderSeoGa4, renderSeoGauge, renderAdsenseGate, renderCompAudit, renderInternalLinks, renderSeoPosts, renderSeoGrowth, initSeoReports]
.forEach(fn => { try { fn(); } catch (e) { MC.warn("SEO 섹션 렌더 실패:", fn.name, e); } });
padStatGrids();
}

function renderInternalLinks() {
const il = seoData?.internal_links;
const el = document.getElementById("seoInternalLinksBody");
if (!il || !el) return;
document.getElementById("seoLinkMeta").textContent = `${il.calc_connected_posts}/${il.total_posts}글 연결 (${il.calc_connected_pct}%)`;
const topC = (il.top_calculators || []).map(c => `<div class="nf-kv"><span class="nf-k">${c.slug}</span><span class="nf-v c-up">${c.inbound}개 글 유입</span></div>`).join("");
const lowC = (il.low_calculators || []).map(c => `<div class="nf-kv"><span class="nf-k">${c.slug}</span><span class="nf-v c-down">${c.inbound}개 (보강 필요)</span></div>`).join("");
const miss = (il.priority_missing_calc || []).map(s => `<a href="https://staynplan.com/${encodeURIComponent(s)}/" target="_blank" class="note-cat-tag" style="text-decoration:none;" rel="noopener noreferrer">${s}</a>`).join("");
el.innerHTML = `
        <div class="nf-kv"><span class="nf-k">계산기 연결 글 비율 (전체 ${il.total_calculators}종)</span><span class="nf-v c-up">${il.calc_connected_posts} / ${il.total_posts}개 (${il.calc_connected_pct}%)</span></div>
        <div class="nf-kv"><span class="nf-k">고립 글 (타 글에서 내부링크 0개)</span><span class="nf-v">${il.orphan_posts_count}개</span></div>
        <div class="bento" style="margin-top:12px;">
          <div>
            <div style="font-size:12px;font-weight:500;color:var(--ink);margin-bottom:6px;">내부링크 최다 유입 계산기 TOP 5</div>
            ${topC}
          </div>
          <div>
            <div style="font-size:12px;font-weight:500;color:var(--ink);margin-bottom:6px;">내부링크 부족 계산기 (즉시 연결 대상)</div>
            ${lowC}
          </div>
        </div>
        <div style="margin-top:12px;font-size:12px;font-weight:500;color:var(--ink);margin-bottom:8px;">계산기 링크 0개인 고단가 핵심 글 (${(il.priority_missing_calc||[]).length}건)</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${miss}</div>
      `;
}

    // v13 — 3포털 색인률을 같은 길이의 바로 비교하고, 30일 클릭·노출·CTR을 큰 숫자로.
function renderSeoGauge() {
if (!seoData) return;
const rowsEl = document.getElementById("seoGaugeRows"), gridEl = document.getElementById("seo30Grid");
if (!rowsEl || !gridEl) return;
const rows = seoData.portal_index_table || [];
const digits = s => parseInt(String(s || "").replace(/[^0-9]/g, ""), 10) || 0;
const num = v => Number(v || 0).toLocaleString();
document.getElementById("seoGaugeMeta").textContent = rows.length ? `${rows.length}개 포털 · 발행 ${num(seoData.total_posts)}글 전수` : "-";
rowsEl.innerHTML = rows.map(function (r) {
const rate = parseFloat(String(r.rate).replace(/[^0-9.]/g, "")) || 0;
const idx = digits(r.indexed), no = digits(r.not_indexed);
return `<div class="seo-gauge-row">
          <div class="seo-gauge-nm">${escHtml(r.portal)}</div>
          <div class="seo-gauge-track" role="img" aria-label="${escHtml(r.portal)} 색인율 ${rate}%"><span class="seo-gauge-fill" data-t="${Math.max(2, Math.min(100, rate))}%" style="width:${Math.max(2, Math.min(100, rate))}%"></span></div>
          <div class="seo-gauge-v"><span class="sg-num" data-t="${rate}">${rate}</span>%<em>${num(idx)}/${num(idx + no)} 색인</em></div>
        </div>`;
}).join("") || emptyState("3포털 색인 비교 데이터가 없습니다.");

const g28 = (seoData.portals && seoData.portals.google && seoData.portals.google.period_28d) || {};
const hist = (seoData.history || []).slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
const last = hist[hist.length - 1] || {};
const nImpr = Number(last.n_impr || (seoData.portals.naver || {}).impressions || 0);
const nImprTxt = nImpr >= 10000 ? (nImpr / 10000).toFixed(1) + "만" : num(nImpr);
gridEl.innerHTML =
        `<div class="m30"><div class="m30-k">Google · 최근 28일</div><div class="m30-v">${num(g28.clicks)}<small>클릭</small></div><div class="m30-s">노출 <b>${num(g28.impressions)}</b> · CTR <b>${g28.ctr != null ? g28.ctr + "%" : "-"}</b> · 평균 ${g28.avg_pos != null ? g28.avg_pos + "위" : "-위"}</div></div>` +
        `<div class="m30"><div class="m30-k">Naver · 최근 30일</div><div class="m30-v">${num(last.n_clicks)}<small>클릭</small></div><div class="m30-s">노출 <b>${nImprTxt}</b> · CTR <b>${last.n_ctr != null ? last.n_ctr + "%" : "-"}</b></div></div>` +
        `<div class="m30"><div class="m30-k">Daum · 10주 평균</div><div class="m30-v">${num(last.d_weekly_impr)}<small>노출</small></div><div class="m30-s">수집 <b>${num(last.d_weekly_crawl)}</b> · 색인 <b>${num(last.d_weekly_index)}</b></div></div>`;

      // 네이버 AI 브리핑 인용 — 데이터가 있는 날만 깔끔하게 한 줄.
const aiBox = document.getElementById("seoAiBadge");
if (aiBox) {
aiBox.innerHTML = last.ai_briefing_keywords
? `<span class="badge">네이버 AI 브리핑</span><span>타깃 키워드 <b style="color:var(--ink)">${last.ai_briefing_keywords}개</b>에서 브리핑 노출 · 우리 글 인용 <b style="color:var(--ink)">${last.ai_briefing_our_citations || 0}건</b></span>`
: "";
}
}

function renderSeoGa4() {
const g = seoData?.ga4;
const el = document.getElementById("seoGa4Body");
if (!g || !el) return;
const ga4PeriodEl = document.getElementById("seoGa4Period");
ga4PeriodEl.innerHTML = `${escHtml(g.period || '최근 7일')} · <span class="nw">한국 ${(g.active_users_kr || 0).toLocaleString()}명</span>`;
const srcs = g.top_sources || [];
const pages = g.top_pages_7d || g.top_pages || [];
el.innerHTML = `
        <div class="nf-kv"><span class="nf-k">오가닉 검색 세션</span><span class="nf-v c-up">${(g.organic_sessions || 0).toLocaleString()}세션 (${g.organic_growth || '-'})</span></div>
        <div style="margin:10px 0 6px;font-size:12px;font-weight:500;color:var(--ink);">유입 소스 비중</div>
        ${srcs.length ? srcs.map(s => `<div class="nf-kv"><span class="nf-k">${escHtml(s.source)}</span><span class="nf-v">${Number(s.sessions || 0).toLocaleString()}세션${s.change ? ` (${s.change})` : ""}</span></div>`).join("") : emptyState("유입 소스 데이터가 없습니다.")}
        <div style="margin:12px 0 6px;font-size:12px;font-weight:500;color:var(--ink);">7일 급상승 인기 글</div>
        ${pages.length ? pages.map(p => `<div class="nf-kv"><span class="nf-k" style="flex:1;min-width:0;white-space:normal;line-height:1.4;">${escHtml(p.page || p.title || "-")}</span><span class="nf-v c-up" style="flex-shrink:0;white-space:nowrap;">${Number(p.views || 0).toLocaleString()}뷰${p.change ? ` (${p.change})` : ""}</span></div>`).join("") : emptyState("7일 인기 글 데이터가 없습니다.")}
      `;
}

function renderAdsenseGate() {
const list = seoData?.adsense_readiness || [];
const el = document.getElementById("seoAdsenseBody");
if (!el) return;
el.innerHTML = list.map(x => {
const cls = x.status === '통과' ? 'c-up' : x.status === '미흡' ? 'c-down' : '';
return `
          <div class="holding-row" style="flex-direction:column;align-items:stretch;gap:4px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:13px;font-weight:500;color:var(--ink);">${x.item}</span>
              <span class="note-cat-tag ${cls}" style="flex-shrink:0;">${x.status}</span>
            </div>
            <div style="font-size:12px;color:var(--ink-3);">${x.detail}</div>
          </div>
        `;
}).join("");
}

function renderCompAudit() {
const f = document.getElementById("compFilter")?.value || "all";
const list = (seoData?.competitor_audit || []).filter(c => f === "all" || c.priority === f);
const el = document.getElementById("seoCompAuditBody");
if (!el) return;
el.innerHTML = list.map((c, idx) => {
const pCls = c.priority === '긴급' ? 'c-down' : c.priority === '높음' ? '' : 'c-up';
return `
          <div class="holding-row" style="flex-direction:column;align-items:stretch;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:14px;font-weight:500;color:var(--ink);">${idx + 1}. ${c.keyword}</span>
              <span class="note-cat-tag ${pCls}" style="flex-shrink:0;">${c.priority}</span>
            </div>
            <div style="font-size:11px;color:var(--ink-3);">경쟁: ${c.competitors}</div>
            <div style="font-size:12px;color:var(--ink-2);">현재: ${c.our_status}</div>
            <div style="font-size:12px;color:var(--ink-2);line-height:1.5;">1~3위 분석: ${c.gap}</div>
            <div style="font-size:12px;color:var(--ink);font-weight:500;line-height:1.5;">승리 처방: ${c.action}</div>
          </div>
        `;
}).join("");
}

function renderSeoGrowth() {
if (!seoData) return;
const hist = (seoData.history || []).slice().sort((a, b) => a.date.localeCompare(b.date));
document.getElementById("seoHistCount").textContent = `누적 ${hist.length}일차`;
const cur = hist[hist.length - 1];
if (!cur) return;
const curMs = new Date(cur.date + "T00:00:00").getTime();
const horizons = [
{ label: "어제 (1일 전)", days: 1 },
{ label: "1주 전 (7일)", days: 7 },
{ label: "1달 전 (30일)", days: 30 },
{ label: "2달 전 (60일)", days: 60 },
{ label: "3달 전 (90일)", days: 90 },
{ label: "4달 전 (120일)", days: 120 },
{ label: "6달 전 (180일)", days: 180 },
{ label: "1년 전 (365일)", days: 365 }
];
document.getElementById("seoGrowthTbody").innerHTML = horizons.map(h => {
const targetMs = curMs - h.days * 86400000;
let match = null;
for (let i = hist.length - 2; i >= 0; i--) {
const ms = new Date(hist[i].date + "T00:00:00").getTime();
if (ms <= targetMs) { match = hist[i]; break; }
}
if (!match) {
return `<tr><td style="font-weight:600;">${h.label}</td><td colspan="6" style="text-align:center;color:var(--ink-3);font-size:11px;">데이터 누적 중 (${hist[0].date}부터 기록 시작)</td></tr>`;
}
return `
          <tr>
            <td style="font-weight:600;">${h.label}<div style="font-size:11px;color:var(--ink-3);">${match.date}</div></td>
            <td class="t-num" style="text-align:right;">${fmtDiff(cur.posts, match.posts)}</td>
            <td class="t-num" style="text-align:right;">${fmtDiff(cur.g_clicks, match.g_clicks)}</td>
            <td class="t-num" style="text-align:right;">${fmtDiff(cur.g_indexed, match.g_indexed)}</td>
            <td class="t-num" style="text-align:right;">${fmtDiff(cur.n_clicks, match.n_clicks)}</td>
            <td class="t-num" style="text-align:right;">${fmtDiff(cur.n_impr, match.n_impr)}</td>
            <td class="t-num" style="text-align:right;">${fmtDiff(cur.d_impr, match.d_impr)}</td>
          </tr>
        `;
}).join("");
}

function initSeoReports() {
const sel = document.getElementById("seoReportDate");
if (!sel) return;
if (!seoData.daily_reports) {
        // 아직 보고서 파일을 읽기 전 — 엉뚱한 '보고서 없음'을 띄우지 않고 로딩 상태로 두고 지연 로드를 건다.
sel.innerHTML = "<option>불러오는 중…</option>";
const body = document.getElementById("seoDailyReportBody");
if (body && !body.textContent.trim()) body.innerHTML = `<div style="color:var(--ink-3);font-size:13px;">일일 보고서를 불러오는 중…</div>`;
seoLoadReports();
return;
}
const reps = (seoData.daily_reports || []).slice().sort((a, b) => b.date.localeCompare(a.date));
sel.innerHTML = reps.map((r, i) => `<option value="${r.date}">${r.date}${i === 0 ? ' (최신)' : ''}</option>`).join("");
renderSeoReport();
}

function renderSeoReport() {
const sel = document.getElementById("seoReportDate");
const reps = seoData?.daily_reports || [];
const r = reps.find(x => x.date === sel?.value) || reps[0];
if (!r) {
document.getElementById("seoDailyReportBody").innerHTML = `<div style="color:var(--ink-3);font-size:13px;">등록된 보고서가 없습니다.</div>`;
return;
}
const sections = r.sections || [];
document.getElementById("seoDailyReportBody").innerHTML = `
        <div style="font-size:15px;font-weight:500;color:var(--ink);margin-bottom:6px;line-height:1.4;">${escHtml(r.headline)}</div>
        <div class="seo-sec-p" style="margin-bottom:8px;">${escHtml(r.summary)}</div>
        ${sections.map(s => `
          <div class="seo-sec">
            <div class="seo-sec-h">${escHtml(s.title)}</div>
            ${s.body ? `<div class="seo-sec-p">${escHtml(s.body)}</div>` : ''}
            ${(s.items || []).length ? `<ul class="seo-sec-ul">${s.items.map(i => `<li>${escHtml(i)}</li>`).join("")}</ul>` : ''}
          </div>
        `).join("")}
        ${!sections.length ? `
          <div class="seo-sec">
            <div class="seo-sec-h">실행 · 색인 관리 내역</div>
            <ul class="seo-sec-ul">${(r.actions_taken || []).map(a => `<li>${escHtml(a)}</li>`).join("")}</ul>
          </div>
          <div class="seo-sec">
            <div class="seo-sec-h">헤르메스 AI 운영 지침</div>
            <div class="seo-sec-p">${escHtml(r.hermes_directive || '-')}</div>
          </div>
        ` : ''}
        ${r.hermes_prompt ? `
          <div class="seo-sec">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <div class="seo-sec-h" style="margin-bottom:0;">7. 헤르메스 AI 복붙용 실행 지시서</div>
              <button type="button" class="pill-btn" onclick="copyHermesPrompt(this)" style="height:32px;padding:0 10px;font-size:11.5px;">지시서 복사</button>
            </div>
            <pre id="hermesPromptText" style="margin:0;padding:12px;background:var(--surface-2);border:1px solid var(--hairline);border-radius:8px;font-size:12px;line-height:1.6;color:var(--ink);white-space:pre-wrap;word-break:break-word;font-family:inherit;">${escHtml(r.hermes_prompt)}</pre>
          </div>
        ` : ''}
      `;
}

function copyHermesPrompt(btn) {
const el = document.getElementById("hermesPromptText");
if (!el) return;
navigator.clipboard.writeText(el.textContent).then(() => {
const orig = btn.textContent;
btn.textContent = "복사 완료";
setTimeout(() => btn.textContent = orig, 1500);
});
}

function renderSeoPosts() {
if (!seoData) return;
const q = (document.getElementById("seoPostSearch")?.value || "").trim().toLowerCase();
const f = document.getElementById("seoPostFilter")?.value || "all";
const all = seoData.posts || [];
const filtered = all.filter(p => {
if (q && !String(p.title || "").toLowerCase().includes(q)) return false;
if (f === "unindexed" && p.google === "색인됨" && p.naver === "색인됨" && p.daum === "색인됨") return false;
if (f === "g_unidx" && !String(p.google || "").includes("미색인")) return false;
if (f === "n_unidx" && !String(p.naver || "").includes("미색인")) return false;
if (f === "d_unidx" && !String(p.daum || "").includes("미색인")) return false;
return true;
});
document.getElementById("seoPostCount").textContent = `${filtered.length} / ${all.length}개 글`;
document.getElementById("seoPostsList").innerHTML = filtered.slice(0, 60).map(p => `
        <div class="holding-row" style="flex-direction:column;align-items:stretch;gap:6px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <a href="${safeHref(p.url)}" target="_blank" rel="noopener noreferrer" style="font-size:13px;font-weight: 500;color:var(--ink);text-decoration:none;">${escHtml(p.title)}</a>
            <span class="t-num" style="font-size:11px;color:var(--ink-3);">${escHtml(p.lastmod)}</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;font-size:11px;">
            <span class="badge" style="background:var(--surface-2);">G: ${p.google}${p.google_reason && p.google_reason !== '-' ? ' (' + escHtml(p.google_reason) + ')' : ''}</span>
            <span class="badge" style="background:var(--surface-2);">N: ${p.naver}</span>
            <span class="badge" style="background:var(--surface-2);">D: ${p.daum}</span>
          </div>
        </div>
      `).join("") + (filtered.length > 60 ? `<div style="padding:10px 0;text-align:center;font-size:12px;color:var(--ink-3);">검색어로 필터하면 ${all.length}개 전체 글 중 원하는 글을 바로 찾을 수 있습니다.</div>` : "");
}

    /* ══════════════════════════════════════════════════════════════
       2. 메모 — 라이브 커맨드 피드 (순차 리더 · 하이라이트 · 오도미터)
       ══════════════════════════════════════════════════════════════ */

function nrdList() {
const src = notesData && notesData.notes ? notesData.notes : [];
const today = ymd(kstNow());
return src
.map(function (n) { return Object.assign({}, n, { _when: noteWhen(n) }); })
.filter(function (n) { return n._when.date === today; })
.sort(function (a, b) { return a._when.stamp.localeCompare(b._when.stamp); });
}
function nrdTitle(n) {
return String(n.title || "").replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF]\s*/u, "");
}

function v14HlKind(root, rx, cls, tag) {
const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
const hits = [];
while (walker.nextNode()) {
const t = walker.currentNode;
if (!t.nodeValue || !t.nodeValue.trim()) continue;
rx.lastIndex = 0;
if (rx.test(t.nodeValue)) hits.push(t);
}
hits.forEach(function (t) {
const s = t.nodeValue;
const frag = document.createDocumentFragment();
let last = 0, m;
rx.lastIndex = 0;
while ((m = rx.exec(s))) {
if (!m[0]) { rx.lastIndex++; continue; }
if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
const sp = document.createElement(tag || "span");
sp.className = cls;
sp.textContent = m[0];
frag.appendChild(sp);
last = m.index + m[0].length;
}
if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
if (t.parentNode) t.parentNode.replaceChild(frag, t);
});
}
function v14HlNumbers(root) {
if (!root) return;
v14HlKind(root, V14_NUM, "h-n");
v14HlKind(root, V14_KW, "h-k");
}
    // 검색어 하이라이트 — 제목·요약 안의 매칭 글자만 <mark>로.
function v14HlQuery(el, q) {
if (!el || !q) return;
const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
v14HlKind(el, rx, "nhl", "mark");
}
function v14Odo(el, num) {
if (!el) return;
if (!el.querySelector(".odo")) {
el.innerHTML = '<span class="odo"></span><span class="v14-u">건</span>';
}
const prev = el.__n == null ? num : el.__n;
odoLoop(el.querySelector(".odo"), num, prev, 0);
el.__n = num;
}
function nrdPaint(dir) {
const list = nrdList();
const n = list[V14.nrd.i];
const stage = document.getElementById("nrdStage");
if (!stage || !n) return;
const cat = catLabel[n.category] || n.category || "메모";
stage.innerHTML =
        '<article class="nrd-card' + (dir > 0 ? " is-next" : "") + '">' +
          '<div class="nrd-top"><span class="note-cat-tag">' + escHtml(cat) + "</span><span>" + (n._when.time || "-") +
          "</span><span>" + escHtml(n._when.date || "") + "</span></div>" +
          '<h3 class="nrd-t">' + escHtml(nrdTitle(n)) + "</h3>" +
          '<p class="nrd-sum">' + escHtml(n.summary || "") + "</p>" +
          '<div class="nrd-body">' + formatNoteFull(n.full_text || n.summary || "") + "</div>" +
        "</article>";
v14HlNumbers(stage.querySelector(".nrd-card"));
const idx = document.getElementById("nrdIdx");
if (idx) idx.textContent = (V14.nrd.i + 1) + " / " + list.length;
const prev = document.getElementById("nrdPrev"), next = document.getElementById("nrdNext");
if (prev) prev.disabled = V14.nrd.i <= 0;
if (next) next.disabled = V14.nrd.i >= list.length - 1;
const meta = document.getElementById("nrdMeta");
if (meta) meta.textContent = "오늘 " + list.length + "건 · " + (n._when.time || "-");
}
function noteReaderOpen(nid) {
const list = nrdList();
const box = document.getElementById("noteReader");
if (!box) return;
if (!list.length) {
toast("오늘 브리핑 없음", "오늘 기록된 브리핑이 아직 없습니다", "near", 3200);
return;
}
const k = nid ? list.findIndex(function (n) { return n.id === nid; }) : 0;
V14.nrd.i = k < 0 ? 0 : k;
V14.nrd.open = true;
box.classList.add("is-open");
nrdPaint(0);
box.scrollIntoView({ behavior: v14Motion() ? "smooth" : "auto", block: "nearest" });
}
function noteReaderClose() {
V14.nrd.open = false;
const box = document.getElementById("noteReader");
if (box) box.classList.remove("is-open");
}
function noteReaderStep(d) {
const list = nrdList();
const i = Math.min(list.length - 1, Math.max(0, V14.nrd.i + d));
if (i === V14.nrd.i) return;
V14.nrd.i = i;
const stage = document.getElementById("nrdStage");
const card = stage && stage.firstElementChild;
if (card && v14Motion()) {
card.classList.add("is-out");
setTimeout(function () { nrdPaint(d); }, 140);
} else {
nrdPaint(d);
}
}
function noteReaderJump() {
const n = nrdList()[V14.nrd.i];
if (n) noteJump(n.id);
}
function v14NotesAfter() {
const q = ((document.getElementById("noteSearch") || {}).value || "").trim();
if (q) {
Array.prototype.forEach.call(document.querySelectorAll("#notesList .note-title, #notesList .note-summary"), function (el) {
v14HlQuery(el, q);
});
}
const cnt = document.getElementById("notesCount");
if (cnt) v14Odo(cnt, document.querySelectorAll("#notesList .note-row").length);
      // 타임라인 카드는 “미리보기”를 연다 — 원문 이동은 리더 안의 [원문으로 ↓].
Array.prototype.forEach.call(document.querySelectorAll("#noteTimeline .ntl-item"), function (b) {
b.onclick = function (ev) {
if (ev) ev.preventDefault();
noteReaderOpen(b.getAttribute("data-nid"));
};
});
if (V14.nrd.open) {
const list = nrdList();
if (!list.length) noteReaderClose();
else { V14.nrd.i = Math.min(V14.nrd.i, list.length - 1); nrdPaint(0); }
}
}

    /* ══════════════════════════════════════════════════════════════
       3. SEO — 색인 레이더 매트릭스 (185글 픽셀 · 필터 · 인스펙터)
       ══════════════════════════════════════════════════════════════ */

function smxOk(v) { return !String(v || "").includes("미색인"); }
function smxRows() {
const src = seoData && seoData.posts ? seoData.posts : [];
return src.map(function (p, i) {
const g = smxOk(p.google), n = smxOk(p.naver), d = smxOk(p.daum);
return {
i: i, p: p, g: g, n: n, d: d,
miss: (g ? 0 : 1) + (n ? 0 : 1) + (d ? 0 : 1),
title: String(p.title || "(제목 없음)"),
url: p.url || p.decoded_url || "",
};
});
}
function smxFilterSet(f, btn) {
V14.smx.f = f;
if (btn && btn.parentElement) {
Array.prototype.forEach.call(btn.parentElement.querySelectorAll(".pill-btn"), function (b) { b.classList.remove("active"); });
btn.classList.add("active");
}
smxPaintFilter();
}
function smxMatch(r) {
const f = V14.smx.f;
if (f === "g") return !r.g;
if (f === "n") return !r.n;
if (f === "d") return !r.d;
if (f === "unidx") return r.miss > 0;
return true;
}
function smxPaintFilter() {
const grid = document.getElementById("smxGrid");
if (!grid) return;
let shown = 0;
Array.prototype.forEach.call(grid.children, function (t) {
const r = V14.smx.rows[Number(t.getAttribute("data-i"))];
const on = r ? smxMatch(r) : false;
t.classList.toggle("is-dim", !on);
if (on) shown++;
});
const meta = document.getElementById("smxMeta");
if (meta) {
const f = V14.smx.f;
const label = f === "all" ? "전체" : f === "unidx" ? "미색인 포함" : f === "g" ? "구글 미색인" : f === "n" ? "네이버 미색인" : "다음 미색인";
meta.textContent = label + " " + shown + " / " + V14.smx.rows.length + "글";
}
}
function smxInsp(i) {
const box = document.getElementById("smxInsp");
if (!box) return;
const r = i == null ? null : V14.smx.rows[i];
if (!r) {
box.classList.remove("is-live");
box.innerHTML = '<div class="si-ph">타일을 누르면 글 제목 · G/N/D 색인 상태 · 바로가기 링크가 여기 뜨고, 다시 누르면 고정이 풀립니다. PC에서는 마우스를 올리기만 해도 바뀝니다.</div>';
return;
}
const p = r.p;
const badge = function (k, ok, raw) {
return '<span class="si-b ' + (ok ? "on" : "off") + '" title="' + escHtml(String(raw || "")) + '">' + k + " " + (ok ? "색인" : "미색인") + "</span>";
};
box.classList.add("is-live");
box.innerHTML =
        '<div class="si-t">' + escHtml(r.title) + "</div>" +
        '<div class="si-meta">' + escHtml(String(p.cluster || "-")) + " · 최근 수정 " + escHtml(String(p.lastmod || "-")) + "</div>" +
        '<div class="si-badges">' + badge("G", r.g, p.google) + badge("N", r.n, p.naver) + badge("D", r.d, p.daum) + "</div>" +
(r.url ? '<a class="si-link" href="' + safeHref(r.url) + '" target="_blank" rel="noopener noreferrer">글 바로가기 →</a>' : "");
}
function smxRender() {
const grid = document.getElementById("smxGrid");
if (!grid) return;
const rows = smxRows();
V14.smx.rows = rows;
if (!rows.length) {
grid.innerHTML = "";
const meta = document.getElementById("smxMeta");
if (meta) meta.textContent = "SEO 데이터를 아직 읽지 못했습니다";
return;
}
let ok = 0, one = 0, two = 0, unidx = 0;
rows.forEach(function (r) {
if (r.miss === 0) ok++; else if (r.miss === 1) one++; else two++;
if (r.miss) unidx++;
});
grid.innerHTML = rows.map(function (r) {
const cls = r.miss === 0 ? "" : r.miss === 1 ? " is-one" : " is-two";
return '<button type="button" class="smx-t' + cls + '" data-i="' + r.i + '" aria-label="' + escHtml(r.title) +
          " · 구글 " + (r.g ? "색인" : "미색인") + " · 네이버 " + (r.n ? "색인" : "미색인") + " · 다음 " + (r.d ? "색인" : "미색인") + '"></button>';
}).join("");
const total = document.getElementById("smxTotal");
if (total) total.textContent = rows.length + "글 × 3포털";
const leg = document.getElementById("smxLegend");
if (leg) {
leg.innerHTML =
          '<span class="it"><i style="background:var(--smx-ok)"></i>3포털 모두 색인 <b>' + ok + "</b></span>" +
          '<span class="it"><i style="background:var(--smx-one)"></i>1곳 미색인 <b>' + one + "</b></span>" +
          '<span class="it"><i style="background:var(--smx-two)"></i>2곳 이상 미색인 <b>' + two + "</b></span>" +
          '<span class="it" style="margin-left:auto">미색인 누계 <b>' + unidx + "</b></span>";
}
smxPaintFilter();
smxInsp(V14.smx.lock >= 0 ? V14.smx.lock : null);
}
function smxBind() {
const grid = document.getElementById("smxGrid");
if (!grid || grid.__v14) return;
grid.__v14 = true;
grid.addEventListener("pointerover", function (e) {
const t = e.target.closest(".smx-t");
if (!t || V14.smx.lock >= 0) return;
smxInsp(Number(t.getAttribute("data-i")));
});
grid.addEventListener("pointerleave", function () {
if (V14.smx.lock < 0) smxInsp(null);
});
grid.addEventListener("focusin", function (e) {
const t = e.target.closest(".smx-t");
if (t && V14.smx.lock < 0) smxInsp(Number(t.getAttribute("data-i")));
});
grid.addEventListener("click", function (e) {
const t = e.target.closest(".smx-t");
if (!t) return;
const i = Number(t.getAttribute("data-i"));
const on = V14.smx.lock === i;
Array.prototype.forEach.call(grid.querySelectorAll(".smx-t.is-locked"), function (x) { x.classList.remove("is-locked"); });
V14.smx.lock = on ? -1 : i;
if (!on) t.classList.add("is-locked");
smxInsp(on ? null : i);
});
}
function seoGaugeAnim() {
const fills = document.querySelectorAll("#seoGaugeRows .seo-gauge-fill");
const nums = document.querySelectorAll("#seoGaugeRows .sg-num");
if (!fills.length || !nums.length) return;
if (!v14Motion()) return;
Array.prototype.forEach.call(fills, function (f) { f.style.width = "0%"; });
Array.prototype.forEach.call(nums, function (n) { n.textContent = "0"; });
requestAnimationFrame(function () {
requestAnimationFrame(function () {
Array.prototype.forEach.call(fills, function (f) {
const t = f.getAttribute("data-t");
if (t) f.style.width = t;
});
});
});
const t0 = performance.now(), dur = 760;
(function step(t) {
const k = Math.min(1, (t - t0) / dur);
const e = 1 - Math.pow(1 - k, 3);
Array.prototype.forEach.call(nums, function (n) {
const target = Number(n.getAttribute("data-t") || 0);
if (k >= 1) { n.textContent = n.getAttribute("data-t"); return; }
const v = target * e;
n.textContent = (String(target).indexOf(".") >= 0 ? v.toFixed(1) : String(Math.round(v)));
});
if (k < 1) requestAnimationFrame(step);
})(t0);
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

  /* v61 청크 시작 — 메모·SEO 탭 진입 시 */
try { smxBind(); } catch (e) { MC.warn("seo init bind", e); }

})(window.MoneyCore);

/* ═══ v61 extras · tab-seo — 72~76 SEO 심화 + 82 팔레트 보강 ═══ */
(function () {
  var MC = window.MoneyCore;
  if (!MC || window.__v61Seo) return; window.__v61Seo = true;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return MC.esc(s); };
  function host() { var v = $("seoView"); if (!v) return null; var h = $("v61SeoHost"); if (!h) { h = document.createElement("div"); h.id = "v61SeoHost"; v.appendChild(h); } return h; }
  function card(id, title, kicker, html) {
    var el = $(id);
    if (!el) { el = document.createElement("section"); el.className = "panel v61-card"; el.id = id; el.innerHTML = '<div class="sec-head"><span class="sec-title">' + esc(title) + (kicker ? ' <span class="sec-title-k">' + esc(kicker) + '</span>' : '') + '</span></div><div class="v61-body" id="' + id + 'Body"></div>'; var h = host(); if (h) h.appendChild(el); }
    var b = $(id + "Body"); if (b) b.innerHTML = html; return el;
  }
  function ok(v) { var s = String(v || ""); return s && !/미색인|미등록|누락|제외|실패/.test(s) && !/^—$/.test(s); }
  function posts() { try { return ((typeof seoData!=="undefined"?seoData:null) && seoData.posts) || []; } catch (e) { MC.warn("seo posts", e); return []; } }
  var sortKey = "miss", q = "";
  function r72() {
    var list = posts(); var rows = list.map(function (p) { return { p: p, g: ok(p.google), n: ok(p.naver), d: ok(p.daum), miss: (ok(p.google) ? 0 : 1) + (ok(p.naver) ? 0 : 1) + (ok(p.daum) ? 0 : 1) }; });
    if (q) { var qq = q.toLowerCase(); rows = rows.filter(function (r) { return (String(r.p.title || "") + " " + String(r.p.cluster || "") + " " + String(r.p.url || "")).toLowerCase().indexOf(qq) >= 0; }); }
    rows.sort(function (a, b) { if (sortKey === "title") return String(a.p.title).localeCompare(String(b.p.title)); if (sortKey === "cluster") return String(a.p.cluster).localeCompare(String(b.p.cluster)); if (sortKey === "date") return String(b.p.lastmod || "").localeCompare(String(a.p.lastmod || "")); return b.miss - a.miss; });
    var tot = rows.length; var show = rows.slice(0, 40);
    var tr = show.map(function (r) { return '<tr><td>' + esc(r.p.title || "(제목 없음)") + '</td><td>' + esc(r.p.cluster || "—") + '</td><td class="num">' + esc(String(r.p.lastmod || "").slice(5)) + '</td>'
      + '<td>' + (r.g ? "🟢" : "⚪") + (r.n ? "🟢" : "⚪") + (r.d ? "🟢" : "⚪") + '</td><td class="num">' + r.miss + '</td></tr>'; }).join("");
    card("v61SeoMatrix", "SEO 통합 매트릭스", totalLabel(), '<div class="v61-row2"><input id="v61SeoQ" class="v61-inp" placeholder="제목·클러스터·URL 검색" value="' + esc(q) + '" aria-label="SEO 글 검색" /><select id="v61SeoSort" class="v61-inp" aria-label="정렬"><option value="miss">미색인 많은 순</option><option value="date">최신 수정순</option><option value="title">제목순</option><option value="cluster">클러스터순</option></select></div>'
      + '<table class="v61-table"><thead><tr><th>제목</th><th>클러스터</th><th class="num">수정일</th><th>구글·네이버·다음</th><th class="num">미색인</th></tr></thead><tbody>' + (tr || '<tr><td colspan="5">검색 결과 0건</td></tr>') + '</tbody></table><div class="v61-note">' + tot + '편 중 상위 ' + show.length + '편 표시 · 3포털 색인·내부링크는 seo.json/seo-posts.json 실측값</div>');
    var qi = $("v61SeoQ"); if (qi) { var t; qi.addEventListener("input", function () { clearTimeout(t); t = setTimeout(function () { q = qi.value.trim(); r72(); }, 220); }); qi.focus && 0; }
    var so = $("v61SeoSort"); if (so) { so.value = sortKey; so.addEventListener("change", function () { sortKey = so.value; r72(); }); }
    function totalLabel() { var s = ((typeof seoData!=="undefined"?seoData:null) && seoData.total_posts) || posts().length; return s + "편 · 3포털 색인 한 표"; }
  }
  function r73() {
    var list = posts(); var by = {};
    list.forEach(function (p) { var c = p.cluster || "기타"; var b = by[c] = by[c] || { n: 0, g: 0, nv: 0, d: 0 }; b.n++; b.g += ok(p.google) ? 1 : 0; b.nv += ok(p.naver) ? 1 : 0; b.d += ok(p.daum) ? 1 : 0; });
    var ga = ((typeof seoData!=="undefined"?seoData:null) && seoData.ga4) || {};
    var rows = Object.keys(by).map(function (c) { var b = by[c]; var idx = (b.g + b.nv + b.d) / (b.n * 3) * 100; return { c: c, n: b.n, g: b.g, nv: b.nv, d: b.d, idx: idx }; }).sort(function (a, b) { return b.idx - a.idx; });
    card("v61SeoCluster", "클러스터별 유입 효율", "색인 효율 · GA4 " + (ga.period || ""), '<table class="v61-table"><thead><tr><th>클러스터</th><th class="num">글</th><th class="num">구글</th><th class="num">네이버</th><th class="num">다음</th><th>색인 효율</th></tr></thead><tbody>'
      + rows.map(function (r) { return '<tr><td>' + esc(r.c) + '</td><td class="num">' + r.n + '</td><td class="num">' + r.g + '</td><td class="num">' + r.nv + '</td><td class="num">' + r.d + '</td><td><div class="v61-prog sm"><i style="width:' + r.idx.toFixed(1) + '%"></i></div>' + r.idx.toFixed(0) + '%</td></tr>'; }).join("") + '</tbody></table><div class="v61-note">GA4 활성사용자 ' + (ga.active_users_kr || "—") + ' · 자연검색 세션 ' + (ga.organic_sessions || "—") + ' (' + (ga.period || "") + ')</div>');
  }
  function r74() {
    var cut = new Date(Date.now() - 48 * 3600000).toISOString().slice(0, 10);
    var cand = posts().filter(function (p) { return String(p.lastmod || "9999") <= cut && !(ok(p.google) && ok(p.naver) && ok(p.daum)); });
    var chk = MC.store.json("money.v61.recheck", {}) || {};
    card("v61Seo48", "발행 48시간 경과 미색인 추적", cut + " 이전 발행 기준", (cand.length ? '<ul class="v61-list">' + cand.slice(0, 15).map(function (p) { var k = p.url; var done = chk[k]; return '<li><label><input type="checkbox" data-k="' + esc(k) + '"' + (done ? " checked" : "") + ' /> ' + esc(p.title) + ' <span class="v61-note">(' + [ok(p.google) ? "" : "구글", ok(p.naver) ? "" : "네이버", ok(p.daum) ? "" : "다음"].filter(Boolean).join("·") + ' 미색인)</span></label></li>'; }).join("") + '</ul>' : '<div class="v61-note">48시간 넘게 미색인인 글이 없습니다.</div>')
      + '<div class="v61-note">체크 = 재요청 완료 체크리스트(브라우저에 저장) · 총 ' + cand.length + '편</div>');
    document.querySelectorAll('#v61Seo48 input[type="checkbox"]').forEach(function (c) { c.addEventListener("change", function () { var m = MC.store.json("money.v61.recheck", {}) || {}; m[c.getAttribute("data-k")] = c.checked; MC.store.set("money.v61.recheck", JSON.stringify(m)); }); });
  }
  function r75() {
    var note = ""; try { note = String(((typeof seoData!=="undefined"?seoData:null) && seoData.competitor_audit_note) || ""); } catch (e) { MC.warn("seo note", e); }
    var pend = []; var m = note.match(/스텐[^,.(]{0,20}미반영[^)]{0,20}/); if (m) pend.push({ title: "스텐 연마제 제거", note: m[0], days: (m[0].match(/(\d+)일/) || [])[1] || "3" });
    var list = MC.store.json("money.v61.titleTrack", []) || [];
    card("v61TitleTrack", "SEO 제목 변경 포털 반영 추적", "지연 건 관리", '<div class="v61-note">' + (pend.length ? pend.map(function (p) { return '<b>' + esc(p.title) + '</b> — ' + esc(p.note); }).join("<br>") : "감지된 지연 건이 없습니다.") + '</div>'
      + '<div class="v61-row2"><input id="v61TTTitle" class="v61-inp" placeholder="제목 변경 건 추가 (예: 스텐 연마제 제거)" /><button type="button" class="v61-btn" id="v61TTAdd">추적 추가</button></div>'
      + '<table class="v61-table"><thead><tr><th>제목 변경 건</th><th>기준일</th><th>상태</th></tr></thead><tbody>' + (list.map(function (x, i) { return '<tr><td>' + esc(x.title) + '</td><td>' + esc(x.date) + '</td><td><select class="v61-inp" data-i="' + i + '" aria-label="상태"><option' + (x.st === "대기" ? " selected" : "") + '>대기</option><option' + (x.st === "구글 반영" ? " selected" : "") + '>구글 반영</option><option' + (x.st === "네이버 반영" ? " selected" : "") + '>네이버 반영</option><option' + (x.st === "다음 반영" ? " selected" : "") + '>다음 반영</option></select></td></tr>'; }).join("") || '<tr><td colspan="3">추적 중인 제목 변경이 없습니다.</td></tr>') + '</tbody></table>');
    var add = $("v61TTAdd"); if (add) add.onclick = function () { var t = ($("v61TTTitle") || {}).value || ""; t = t.trim(); if (!t) return; list.unshift({ title: t, date: new Date().toISOString().slice(0, 10), st: "대기" }); MC.store.set("money.v61.titleTrack", JSON.stringify(list)); r75(); };
    document.querySelectorAll("#v61TitleTrack select[data-i]").forEach(function (sel) { sel.addEventListener("change", function () { var l = MC.store.json("money.v61.titleTrack", []) || []; l[+sel.getAttribute("data-i")].st = sel.value; MC.store.set("money.v61.titleTrack", JSON.stringify(l)); }); });
  }
  function r76() {
    var il = ((typeof seoData!=="undefined"?seoData:null) && seoData.internal_links) || {}; var top = il.top_calculators || il.starved_calculators || [];
    var hist = ((typeof seoData!=="undefined"?seoData:null) && seoData.history) || []; var prev = hist.length > 1 ? hist[hist.length - 2] : null; var last = hist[hist.length - 1] || {};
    var rows = (Array.isArray(top) ? top : Object.keys(top).map(function (k) { return typeof top[k] === "object" ? Object.assign({ name: k }, top[k]) : { name: k, links: top[k] }; })).slice(0, 10).map(function (x) {
      var nm = x.name || x.title || x.calc || x[0] || ""; var cnt = Number(x.links != null ? x.links : (x.count != null ? x.count : (x.n != null ? x.n : (x.inbound != null ? x.inbound : 0))));
      var d = prev && last ? (Number(last.posts || 0) - Number(prev.posts || 0)) : null;
      return '<tr><td>' + esc(nm) + '</td><td class="num">' + cnt + '</td><td class="num ' + (d != null && d < 0 ? "c-down" : d != null && d > 0 ? "c-up" : "") + '">' + (d == null ? "—" : (d > 0 ? "+" + d : d)) + '</td></tr>';
    }).join("");
    card("v61CalcLinks", "핵심 계산기 인바운드 링크 감시", "전일 대비 증감", '<table class="v61-table"><thead><tr><th>계산기</th><th class="num">인바운드</th><th class="num">전일 대비</th></tr></thead><tbody>' + (rows || '<tr><td colspan="3">링크 실측 데이터가 없습니다.</td></tr>') + '</tbody></table><div class="v61-note">전체 계산기 ' + (il.total_calculators || "—") + '개 · 연결된 글 ' + (il.calc_connected_pct != null ? il.calc_connected_pct + "%" : "—") + ' · 고아 글 ' + (il.orphan_posts_count != null ? il.orphan_posts_count : "—") + '편</div>');
  }
  function renderAllSeo() { if (!(typeof seoData!=="undefined"?seoData:null)) return; [r72, r73, r74, r75, r76].forEach(function (f) { try { f(); } catch (e) { MC.warn("v61seo " + f.name, e); } }); }
  var tries = 0;
  MC.every("v61SeoRefresh", 1200, function () { if ((typeof seoData!=="undefined"?seoData:null) && currentMode === "seo") { if (tries < 6 || ((typeof seoData!=="undefined"?seoData:null).updated_at || "") !== window.__v61SeoStamp) { window.__v61SeoStamp = (typeof seoData!=="undefined"?seoData:null).updated_at || ""; tries++; renderAllSeo(); } } });
})();

