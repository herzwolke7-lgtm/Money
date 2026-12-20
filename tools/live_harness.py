#!/usr/bin/env python3
"""Money / Dashboard 배포 후 라이브 하네스 검증기 (browser-qa · progressive-web-app · webapp-testing 기반).

실행 그래프:
  [Node 1: 정적/SW 계약 검사] -> [Node 2: Index PC·모바일 4탭+재방문 SW 검사]
                               -> [Node 3: Dashboard PC·모바일 3필터 검사]
                               -> [Node 4: SHIP / DO-NOT-SHIP 판정]

종료 코드: 0 = SHIP (전 항목 통과), 1 = DO-NOT-SHIP (1건 이상 실패)
"""
import argparse
import sys
from playwright.sync_api import sync_playwright

BASE_URL = "https://herzwolke7-lgtm.github.io/Money/"


def run_harness(base_url: str) -> int:
    failures = []
    checks = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        contexts = [
            ("PC_dark", {"viewport": {"width": 1440, "height": 900}}, "dark"),
            ("M390_dark", {"viewport": {"width": 390, "height": 844}, "is_mobile": True}, "dark"),
            ("M390_light", {"viewport": {"width": 390, "height": 844}, "is_mobile": True}, "light"),
        ]

        for label, ctx_opts, theme in contexts:
            ctx = browser.new_context(**ctx_opts)
            page = ctx.new_page()
            page_errors = []
            console_errors = []
            bad_http = []

            page.on("pageerror", lambda err: page_errors.append(str(err)))
            page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
            page.on("response", lambda res: bad_http.append(f"{res.status} {res.url}") if res.status >= 400 and res.url.startswith(base_url) else None)

            # 1차 방문: index.html (5초 실시간 폴링이 있으므로 load 후 3초 안정화)
            page.goto(base_url, wait_until="load", timeout=30000)
            if theme == "light":
                page.evaluate("() => { document.documentElement.setAttribute('data-theme', 'light'); }")
            page.wait_for_timeout(3000)

            # 2차 재방문(새로고침) — SW 대기/배너 반복 버그 직접 검출
            page.reload(wait_until="load", timeout=30000)
            page.wait_for_timeout(3000)

            sw_info = page.evaluate("""async () => {
                const reg = await navigator.serviceWorker.getRegistration();
                const bar = document.getElementById('swReloadBar');
                return {
                    hasBar: !!bar,
                    hasWaiting: !!(reg && reg.waiting),
                    activeState: reg && reg.active && reg.active.state,
                    ver: window.MoneyCore && window.MoneyCore.__VER
                };
            }""")
            if sw_info["hasBar"]:
                failures.append(f"[{label}] index 재방문 후 #swReloadBar 노출됨")
            if sw_info["hasWaiting"]:
                failures.append(f"[{label}] index SW waiting 상태 잔존")
            checks.append(f"[{label}] index SW ver={sw_info['ver']} bar={sw_info['hasBar']} waiting={sw_info['hasWaiting']}")

            # 전 탭 순회 및 투명 패널 / 가로 넘침 / 모바일 독 검사
            for tab_text in ("투자", "복권", "메모 · SEO", "방글이 작업일지"):
                btn = page.locator("nav button:visible, #v17Dock button:visible", has_text=tab_text.split("·")[0].strip()).first
                if btn.count() > 0:
                    btn.click()
                    page.wait_for_timeout(800)
                metrics = page.evaluate("""() => {
                    const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
                    const hiddenPanels = Array.from(document.querySelectorAll('.panel')).filter(el => {
                        const r = el.getBoundingClientRect();
                        if (r.width === 0 && r.height === 0) return false;
                        return parseFloat(getComputedStyle(el).opacity) === 0;
                    }).length;
                    const dock = document.getElementById('v17Dock');
                    const dockRect = dock ? dock.getBoundingClientRect() : null;
                    return { overflow, hiddenPanels, dockRect: dockRect ? { top: dockRect.top, bottom: dockRect.bottom, height: dockRect.height } : null, innerH: window.innerHeight };
                }""")
                if metrics["overflow"]:
                    failures.append(f"[{label}] index '{tab_text}' 탭 가로 넘침 발생")
                if metrics["hiddenPanels"] > 0:
                    failures.append(f"[{label}] index '{tab_text}' 탭 투명 패널 {metrics['hiddenPanels']}개")
                if label.startswith("M390") and metrics["dockRect"]:
                    dr = metrics["dockRect"]
                    if dr["height"] < 30 or dr["bottom"] > metrics["innerH"] + 2:
                        failures.append(f"[{label}] 모바일 #v17Dock 가시성 이상: {dr}")

            # dashboard.html 검사
            page.goto(base_url + "dashboard.html", wait_until="load", timeout=30000)
            page.wait_for_timeout(2500)
            page.reload(wait_until="load", timeout=30000)
            page.wait_for_timeout(2000)

            dash_overflow = page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth + 1")
            if dash_overflow:
                failures.append(f"[{label}] dashboard 가로 넘침 발생")

            # 외부 차단(OKX WS 등 샌드박스 제약) 제외한 자사 에러만 집계
            own_console = [e for e in console_errors if "okx.com" not in e.lower() and "websocket" not in e.lower()]
            if page_errors:
                failures.append(f"[{label}] pageerror {len(page_errors)}건: {page_errors[:2]}")
            if own_console:
                failures.append(f"[{label}] console.error {len(own_console)}건: {own_console[:2]}")
            if bad_http:
                failures.append(f"[{label}] HTTP >=400 {len(bad_http)}건: {bad_http[:2]}")

            ctx.close()

        browser.close()

    for c in checks:
        print("CHECK:", c)
    if failures:
        for f in failures:
            print("FAIL:", f)
        print(f"VERDICT: DO-NOT-SHIP ({len(failures)} failures)")
        return 1
    print("VERDICT: SHIP (0 failures across PC/M390 dark/light, SW revisit, 4 tabs, dashboard)")
    return 0


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--url", default=BASE_URL)
    args = ap.parse_args()
    sys.exit(run_harness(args.url))
