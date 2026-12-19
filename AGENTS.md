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
