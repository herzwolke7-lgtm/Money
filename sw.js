/**
 * Money 서비스워커 — PWA 설치용 (캐시 없음).
 *
 *  원칙: **캐시 전면 배제 (No-Cache Pass-through)**.
 *  - 실시간 주식·코인·잔고 사이트이므로 이전 버전 껍데기(index.html)가 브라우저에
 *    남아 숫자가 어긋나는 일을 원천 방지한다.
 *  - 설치 시 구버전 모든 캐시를 즉시 삭제하고, 모든 네트워크 요청은 캐시 없이 통과시킨다.
 *  - v28: 한눈에 대시보드(dashboard.html)는 내비게이션만 네트워크 우선으로 명시 처리해
 *    배포 직후 항상 새 파일을 받는다(실패 시 저장분이 있으면 그것으로 대체).
 *  - v29: 한눈에 대시보드 모바일 인앱 브라우저(390×720) 보유종목 줄 확보·5대 계좌 2+3 칼정렬·카드 디자인 상향.
 *  - v30: 한눈에 대시보드 v2 — 5초 링·1초 시세 시계·숫자 롤링·변동 플래시·계좌 크로스 필터·
 *    종목 퀀트 드로어·자산배분 스펙트럼·차트 스크러빙/모핑·복권 구슬·색인율 바.
 *  - v31: 한눈에 대시보드 v3 — 비중 재편(투자 1순위: 젠포트 매수·매도 괴리율 + 코인젠포트
 *    15·28·38봉 / 2순위: SEO·방글이 확대 / 3순위: 복권은 바닥 슬림 스트립 + 5게임 팝오버).
 *  - v33: 포니테일 경량화 — 어느 상태에서도 매칭되지 않던 CSS 규칙 37개(4KB)·죽은 함수 2개를 지우고,
 *    미래에셋 미국주식 소수점(0.031952주)을 배당 카드·대시보드 보유표에 합산(대시보드 22종목·목록 내 스크롤),
 *    SEO·GA4 JSON 텍스트를 이스케이프(XSS 차단), 숨은 탭에서는 5초 재렌더를 멈춘다.
 *  - v34: 자산추이 기간에 6개월·1년 추가(대시보드는 오늘·3달·6개월·1년까지 7종),
 *    젠포트·코인젠포트 매매 예상을 맨 아래로 내리고(대시보드는 내일 예상·타점·코인 3선을 한 블록으로),
 *    같은 수치를 두 번 쓰던 곳(오늘 체결 중복·38일선 셀·알파 배지·매매 예상 바로가기·순입금 발문)을 정리.
 *  - v32: 대시보드를 시안 A(토스 WTS 도킹 레이아웃) + 시안 B(고밀도 터미널) 결합판으로 교체 —
 *    마켓 테이프(장중 범위 마커)·계좌북·일봉 60봉 차트·🔮내일 매매 예상·BTC 3선. 5초 틱은 값만
 *    갱신하고(목록 재생성 없음) 레이아웃 이동(CLS)은 0으로 잡았다.
 *  - v36: 대시보드에 금액 감추기(눈 아이콘·P·localStorage)·계좌/종목 초기화 UX(같은 계좌 재클릭 해제,
 *    ↺ 초기화·전체 보기 칩, 종목 인스펙터 드로어)·정렬 칩(기본/평가금/수익률/손익금)·즉시 새로고침(R)·
 *    종목 검색(/)·단축키(P/R/Esc)를 넣고, 종목 차트에 1분·5분봉(Worker ?chart=&bars=1m)을 추가하면서
 *    일봉 60초 TTL·오늘 마지막 봉 5초 실시간 갱신으로 "차트가 안 움직인다"를 고쳤다.
 *  - v37: 한눈에 대시보드의 계좌 기준값을 data.json latest + 더 새 kiwoom_live.json 으로 바꿔 상세보기(index.html)와
    계좌·총자산·오늘 순수 투자수익을 1원까지 맞추고(미국주식 실시간 환산 포함, 60초 자동 재조회),
    금액 감추기에서 차트 손익(#chPct)·작업일지 제목 금액까지 가렸다. 죽은 CSS·중복 렌더 정리.
 *  - v38: 상세보기(index.html) 미래에셋 탭에서 잔고 0원 시절 숨김 조건(hideForMirae) 때문에
    투자 4대 펀더멘털(scBox)·누적 입출금 카드가 숨겨지던 버그 수정 및 ACCT_INV_KEY 등 mirae 키 연결.
 *  - v40: 대시보드 종목 차트(일봉·1분·5분)에 '내 평단가 선'(수량 가중 평균, 금색 점선)과
    키움 일반 종목만의 '젠포트 +7% 익절 목표가 선'(청록 점선)을 추가 — 축 밖으로 나가는 값은
    캔들 가독성을 위해 상단 배지로만 알리고, 금액 감추기(P) 중에는 라벨 금액도 함께 가린다.
 */
const VERSION = "money-v40-nocache";

self.addEventListener("install", (e) => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});

// 내비게이션은 가로채지 않는다(브라우저/서버가 직접 처리 = 항상 최신).
// 예외: dashboard.html 만 네트워크 우선 + 캐시 폴백으로 명시한다.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (!req || req.method !== "GET") return;
  let path = "";
  try { path = new URL(req.url).pathname; } catch (err) { return; }
  if (!/\/dashboard(\.html)?$/.test(path)) return;
  e.respondWith(
    fetch(new Request(req, { cache: "no-store" }))
      .catch(() => caches.match(req).then((r) => r || Response.error()))
  );
});
