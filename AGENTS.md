# Money 저장소 — 뮤즈 AI(방글이) 협업 보존 가드

> 이 문서는 `Money` 저장소(https://github.com/herzwolke7-lgtm/Money · https://herzwolke7-lgtm.github.io/Money/)에
> 커밋하는 모든 작업자(뮤즈 AI `방글이`, 자동화 스크립트, 다른 AI)가 지켜야 하는 규칙입니다.
> 2026-12-19 48건 대규모 업데이트(#39)로 신설.

## 1. index.html · dashboard.html 직접 편집 금지 (하드코딩 금지)

- **페이지에 보이는 데이터·기록을 HTML 에 직접 쓰지 않는다.**
  - 작업일지·브리핑 기록: `worklog.json`(일별 `days[]` · 성장 `growth[]` · `options[]`)에만 쓴다.
  - 알림 메모: `notes.json`(`notes[]` — `id, category, title, summary, full_text, time, priority`, 선택 `tags[]`)에만 넣는다.
  - SEO: `seo.json`(요약) · `seo-posts.json`(발행 글) · `seo-reports.json`(일일 보고서). 파이프라인 `update_seo.py` 가 분리·기록한다.
  - 복권: `lottery.json`(최근 100회 + 추천) · `lottery-archive.json`(과거 회차). 파이프라인 `update_lottery.py`.
  - 자산: `data.json`(현재 + 최근 창) · `data-archive.json`(과거). 파이프라인 `update_portfolio.py` + `money_archiver.py`.
- `index.html` 은 **마크업만** 담는다 (`money-core.js` · `money-app.js` · `money.css` 로직·스타일).
  날짜 리터럴(`2026-12-19` 같은 하드코딩 기록)을 HTML 본문에 넣으면 가드(`tools/pre_push_guard.py`)가 막는다.
- 뮤즈 작업일지는 `notes.json` 의 `category`(예: `seo`, `stock`, `morning`, `lottery`, `crypto`) · `tags[]` 만 채우면
  `index.html` 의 “뮤즈 AI 작업일지 · 자동 분류” 보드와 메모 탭 필터가 자동으로 분류·렌더링한다.

## 2. notes.json 스키마 (뮤즈 작업일지 전용)

```json
{
  "updated_at": "2026-12-19 20:55",
  "total": 450,
  "notes": [
    {
      "id": "note_20261219_0900_seo",
      "category": "seo",
      "tags": ["SEO", "색인"],
      "title": "09:02 SEO 색인 브리핑 — 구글 222/526 · 네이버 152/201",
      "summary": "한 줄 요약",
      "full_text": "## 마크다운 본문",
      "time": "2026-12-19 09:02",
      "priority": "normal"
    }
  ]
}
```

- `notes.json` 에는 **최근 50건**만 둔다. 과거분은 `notes-archive.json` 으로 자동 분리(`money_archiver.py`).
  새 노트는 `notes.json` `notes` 배열에 **맨 앞(최신)** 으로 넣고 `total` 을 +1 한다.
- `category`: `morning` · `stock` · `crypto` · `seo` · `lottery` · `worklog` · `etc` 중 하나.
- `tags`: 선택. 비우면 제목·요약 키워드로 자동 태그(주식·코인·SEO·복권·체결·배당·아침브리핑·뮤즈)가 붙는다.

## 3. 커밋 · 푸시 규칙 (머지 가드)

1. 커밋 전: `git -C Money pull --rebase --autostash` — 원격 `notes.json` 최신 항목이 유실되지 않았는지 확인.
2. 커밋 전: `python3 tools/pre_push_guard.py` — 아래를 자동 검사한다(실패 시 exit 1).
   - `notes.json` 구조(`updated_at` · `notes[]` · `total`)와 분리 파일(`notes-archive.json`) 정합
   - `index.html` 에 작업일지/날짜 리터럴 하드코딩이 다시 들어오지 않았는지
   - `data.json`/`lottery.json`/`seo.json` 분리 파일과 `archive` 메타 정합
   - `money-core.js` 가 로드되는지, 중복 `boot`/`healthBind` 함수 정의가 없는지
3. 푸시 후: `git log --oneline -3` 과 원격 `notes.json` 첫 항목 id 가 보존됐는지 확인.
4. 뮤즈 AI 는 `index.html`·`dashboard.html`·`money-app.js`·`money.css` 를 **수정하지 않는다**.
   (화면 문구·구조 변경이 필요하면 별도 브랜치에서 작업하고 사람 승인 후 머지)

## 4. 자동 파이프라인 (변경 금지 · 호환 필수)

- `/workspace/update_portfolio.py` → `data.json` · `notes.json` (+ 분리 파일)
- `/workspace/update_seo.py` → `seo.json` · `seo-posts.json` · `seo-reports.json` · `notes.json`
- `/workspace/update_lottery.py` → `lottery.json` · `lottery-archive.json`
- 분리·병합 로직은 `/workspace/money_archiver.py` 에 모여 있다.

## 5. v61 2차 104건 패치 이후 규칙 (2026-12-19)

- **코드 스플리팅 구조**: `money-app.js` 는 부팅·공통·스텁만 담는다(약 190KB). 실제 구현은 `chunks/tab-portfolio.js`(첫 화면) · `chunks/portfolio-deep.js`(아래쪽 카드, 스크롤 시) · `chunks/tab-journal.js` · `chunks/tab-lottery.js`(+`ext-seo-lottery.js`) · `chunks/tab-seo.js` · `chunks/tab-worklog.js` 에 있고, 각 청크는 `MoneyCore.__register(청크, {함수명: 함수})` 로 등록한다. **청크 파일은 손으로 고치지 말고 `money-app.js` 원본과 함께 관리**하며, 함수를 옮길 때는 stub(`var G`) 목록과 레지스트리 키가 일치해야 한다(`tools/pre_push_guard.py` 가 검사).
- **탭 화면 조각**: `journalView·lotteryView·notesView·seoView·worklogView` 의 마크업은 `chunks/view-*.html` 에 있다(탭을 처음 열 때 주입). `index.html` 에는 테마·메타·포트폴리오 뷰·스크립트만 둔다.
- **데이터 분리 (초기 전송 1MB 이하)**:
  - `data.json`(150KB 내외, 요약) ↔ `data-series.json`(최근 시계열) ↔ `data-archive.json`(과거). `update_portfolio.py` → `money_archiver.write_data_split` 이 자동으로 나눈다. `data.json` 에 `snapshots`/`trades`/`kw_*_series` 를 인라인으로 다시 넣지 않는다(200KB 초과 시 가드 실패).
  - `kiwoom_live.json`(PC 동기화 500KB) → `kiwoom_live_summary.json`(첫 화면, 10KB) + `kiwoom_live_full.json`(압축 사본, 체결 합칠 때). `update_portfolio.py` 실행 시 자동 생성.
  - `worklog.json`(최근 2일) + `worklog-recent.json` + `worklog-archive.json`(과거 8일). 작업일지 탭을 열 때만 받는다.
  - `notes.json`(최근 50건, `total` = notes + archive) · `notes-recent.json`(첫 화면 인사이트용 최신 8건) · `notes-archive.json`.
  - `dividend_monthly_history.json` 은 `{updated_at, history:[…]}` · `dividend_yearly.json` 은 `{updated_at, years:[…]}` 형식이다.
- **버전 파라미터**: `money.css?v=61` · `money-core.js?v=61` · `money-app.js?v=61` · 청크 `?v=61` · `sw.js?v=61`(`money-v61-nocache`) 을 함께 올린다.
- **빈 `catch` 금지**: 예외는 반드시 `MC.warn("맥락", e)` 로 남긴다(정적 게이트: 빈 catch 0). 브라우저 `alert/confirm` 금지 → `MC.ui.alert/confirm`.
- **외부 API**: `MC.apiFetch(url, opts)` — 타임아웃 8초·1회 재시도·3연속 실패 시 30초 서킷브레이커. 새 외부 호출은 `fetch` 대신 `MC.apiFetch` 를 쓴다.
- **저장소 접근**: `localStorage` 직접 호출 금지 → `MC.store.get/set/remove/json`.
