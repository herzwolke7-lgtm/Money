#!/usr/bin/env python3
"""Money 저장소 배포 전 머지 가드 (48건 #39 · 2026-12-19).

검사:
  1. notes.json 스키마(updated_at · notes[] · total) + notes-archive.json 정합(total = notes + archive)
  2. index.html 에 뮤즈 작업일지/날짜 리터럴 하드코딩이 다시 들어오지 않았는지
  3. data.json / lottery.json / seo.json 분리 파일 + archive 메타 정합
  4. index.html 이 money-core.js · money-app.js · money.css 를 로드하는지 (모듈 구조 유지)
  5. 중복 최상위 함수(boot · healthBind) 정의가 없는지
  6. data.json · notes.json 이 JSON 으로 파싱되는지
실패 시 exit 1.
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
fails = []
warns = []


def read(fn):
    with open(os.path.join(ROOT, fn), encoding="utf-8") as f:
        return f.read()


def load(fn):
    return json.loads(read(fn))


def check_notes():
    n = load("notes.json")
    for k in ("updated_at", "notes", "total"):
        if k not in n:
            fails.append(f"notes.json: '{k}' 필드 없음")
    notes = n.get("notes", [])
    if not isinstance(notes, list):
        fails.append("notes.json: notes 가 배열이 아님")
        return
    if len(notes) > 60:
        warns.append(f"notes.json 에 {len(notes)}건 — 최근 50건 유지 규칙(분리 누락 의심)")
    for i, x in enumerate(notes[:5]):
        for k in ("id", "category", "title"):
            if not x.get(k):
                fails.append(f"notes.json: notes[{i}] '{k}' 없음")
        if not (x.get("time") or x.get("created_at")):
            warns.append(f"notes.json: notes[{i}] 시각 필드(time/created_at) 없음")
    if os.path.exists(os.path.join(ROOT, "notes-archive.json")):
        a = load("notes-archive.json")
        na = len(a.get("notes", []))
        if int(n.get("total", 0)) != len(notes) + na:
            warns.append(f"notes.json total({n.get('total')}) != notes({len(notes)}) + archive({na}) — 분리 창(50) 경계 여부 확인")
    # 최신 노트가 notes.json 에 있는지(아카이브로 밀려나지 않았는지)
    times = [str(x.get("time") or x.get("created_at") or "") for x in notes]
    if times and max(times) != times[0] and len(times) > 1:
        warns.append("notes.json 첫 항목이 최신이 아님(정렬 규칙 확인) — 뮤즈 노트는 맨 앞에 추가")


def check_index_hardcode():
    h = read("index.html")
    for needle in ("wl-entry", "wl-days-host-changed"):
        if needle in h:
            fails.append(f"index.html 에 작업일지 렌더 흔적 '{needle}' 하드코딩 — worklog.json 으로 옮겨야 함")
    # 본문에 날짜 리터럴이 20개를 넘으면 하드코딩 재유입으로 본다
    body = re.sub(r"<script[\s\S]*?</script>", "", h)
    body = re.sub(r"<!--[\s\S]*?-->", "", body)
    dates = re.findall(r"20\d\d-\d\d-\d\d", body)
    if len(dates) > 20:
        fails.append(f"index.html 본문에 날짜 리터럴 {len(dates)}개 — 동적 데이터(notes.json·worklog.json) 로 옮겨야 함")
    for asset in ("money-core.js", "money-app.js", "money.css"):
        if asset not in h:
            fails.append(f"index.html 이 {asset} 를 로드하지 않음")
    d = read("dashboard.html")
    for asset in ("dashboard.css", "dashboard-app.js"):
        if asset not in d:
            fails.append(f"dashboard.html 이 {asset} 를 로드하지 않음")


def check_splits():
    for fn, arr, arcf in (("data.json", "snapshots", "data-archive.json"),
                          ("lottery.json", None, "lottery-archive.json"),
                          ("seo.json", "posts", "seo-posts.json")):
        try:
            j = load(fn)
        except Exception as e:
            fails.append(f"{fn} 파싱 실패: {e}")
            continue
        if "archive" not in j:
            fails.append(f"{fn}: archive 메타 없음 (분리 파일과 정합 필요)")
        if not os.path.exists(os.path.join(ROOT, arcf)):
            fails.append(f"{fn}: 분리 파일 {arcf} 없음")
    # seo: posts 는 seo-posts.json, reports 는 seo-reports.json 에
    s = load("seo.json")
    if "posts" in s and isinstance(s.get("posts"), list) and len(s["posts"]) > 0:
        fails.append("seo.json 에 posts 인라인 잔존 — seo-posts.json 으로 분리돼 있어야 함")
    if "daily_reports" in s and isinstance(s.get("daily_reports"), list) and len(s["daily_reports"]) > 0:
        fails.append("seo.json 에 daily_reports 인라인 잔존 — seo-reports.json 으로 분리돼 있어야 함")
    if "draws_total" not in load("lottery.json").get("lotto", {}):
        warns.append("lottery.json lotto.draws_total 없음")


def check_dups():
    js = read("money-app.js")
    for name in ("function boot(", "function healthBind("):
        c = js.count(name)
        if c > 1:
            fails.append(f"money-app.js 에 '{name}' {c}중 정의")
    for fn in ("money-app.js", "money-core.js", "dashboard-app.js"):
        t = read(fn)
        if t.count("!important") > 0 and fn.endswith(".js"):
            pass
    core = read("money-core.js")
    if "MoneyCore" not in core:
        fails.append("money-core.js 에 MoneyCore 없음")


def main():
    check_notes()
    check_index_hardcode()
    check_splits()
    check_dups()
    for w in warns:
        print("WARN:", w)
    if fails:
        for f in fails:
            print("FAIL:", f)
        print(f"pre_push_guard: {len(fails)}건 실패")
        return 1
    print("pre_push_guard: PASS (notes/index/splits/dups)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
