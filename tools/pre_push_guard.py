#!/usr/bin/env python3
"""Money 저장소 배포 전 머지 가드 (48건 #39 · v61 2차 104건 #86 강화 · 2026-12-19).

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



# ── v61 (2차 104건) 강화 ───────────────────────────────────────────────
def _js_balance(text):
    """JS 문법 경량 검사 — 문자열·템플릿(중첩 포함)·정규식·주석을 건너뛰며 괄호/중괄호 짝을 본다."""
    n = len(text)

    def skip_tpl(i):
        # i 는 여는 백틱 위치. 닫는 백틱 다음 위치 반환.
        i += 1
        while i < n:
            c = text[i]
            if c == '\\':
                i += 2; continue
            if c == '`':
                return i + 1
            if c == '$' and i + 1 < n and text[i+1] == '{':
                i = skip_until_brace(i + 2)
                continue
            i += 1
        return i

    def skip_until_brace(i, stack=None):
        # 템플릿 ${ ... } 식 — 중괄호 깊이 0 의 '}' 에서 끝
        d = 1
        while i < n:
            c = text[i]
            if c == '/' and i + 1 < n and text[i+1] == '/':
                j = text.find('\n', i); i = n if j < 0 else j; continue
            if c == '/' and i + 1 < n and text[i+1] == '*':
                j = text.find('*/', i + 2); i = n if j < 0 else j + 2; continue
            if c in ('"', "'"):
                q = c; i += 1
                while i < n:
                    if text[i] == '\\': i += 2; continue
                    if text[i] == q: i += 1; break
                    i += 1
                continue
            if c == '`':
                i = skip_tpl(i); continue
            if c == '{': d += 1
            elif c == '}':
                d -= 1
                if d == 0: return i + 1
            i += 1
        return i

    i = 0; stack = []; pairs = {')': '(', ']': '[', '}': '{'}
    while i < n:
        c = text[i]
        if c == '/' and i + 1 < n and text[i+1] == '/':
            j = text.find('\n', i); i = n if j < 0 else j; continue
        if c == '/' and i + 1 < n and text[i+1] == '*':
            j = text.find('*/', i + 2); i = n if j < 0 else j + 2; continue
        if c in ('"', "'"):
            q = c; i += 1
            while i < n:
                if text[i] == '\\': i += 2; continue
                if text[i] == q: i += 1; break
                i += 1
            continue
        if c == '`':
            i = skip_tpl(i); continue
        if c == '/':
            k = i - 1
            while k >= 0 and text[k] in ' \t\r\n': k -= 1
            pc = text[k] if k >= 0 else ''
            ok = False
            if pc == '' or pc in '=(,:[!&|?{};+-*%<>~^':
                ok = True
            elif pc.isalnum() or pc in '_$':
                mm = re.search(r'([A-Za-z_$][A-Za-z0-9_$]*)$', text[max(0, k - 10):k + 1])
                if mm and mm.group(1) in ('return', 'typeof', 'case', 'in', 'of', 'new', 'delete', 'void', 'throw', 'instanceof', 'yield', 'await', 'else', 'do'):
                    ok = True
            if ok:
                j = i + 1; incls = False
                while j < n and text[j] != '\n':
                    if text[j] == '\\': j += 2; continue
                    if text[j] == '[': incls = True
                    elif text[j] == ']': incls = False
                    elif text[j] == '/' and not incls:
                        j += 1
                        while j < n and text[j].isalpha(): j += 1
                        break
                    j += 1
                i = j; continue
        if c in '([{': stack.append(c)
        elif c in ')]}':
            if not stack or stack[-1] != pairs[c]:
                return "괄호 불일치 line %d" % (text.count('\n', 0, i) + 1)
            stack.pop()
        i += 1
    if stack:
        return "닫히지 않은 괄호 %s" % (''.join(stack[-3:]))
    return None


def check_chunks():
    """v61 코드 스플리팅 — 청크 존재 · 문법(괄호) · stub↔구현 정합.
    v70: 440e3b91 복원으로 단일 파일 구조(chunks/ 없음, money-app.js 에 var G 없음)로 돌아갔으므로
    두 구조 중 하나만 맞으면 통과시킨다(단일 구조에서 청크 검사는 건너뛴다)."""
    app = read("money-app.js")
    cdir = os.path.join(ROOT, "chunks")
    m = re.search(r"var G = (\[.*?\]);\n", app)
    if not os.path.isdir(cdir) and not m:
        warns.append("단일 파일 구조(v70 복원): chunks/ 청크 검사 건너뜀")
        return
    if not m:
        fails.append("money-app.js: 청크 stub 목록(var G) 없음")
        return
    try:
        groups = json.loads(m.group(1))
    except Exception as e:
        fails.append(f"money-app.js stub 목록 파싱 실패: {e}")
        return
    impl = {}
    if not os.path.isdir(cdir):
        fails.append("chunks/ 디렉터리 없음")
        return
    for fn in sorted(os.listdir(cdir)):
        if fn.endswith(".js"):
            t = read("chunks/" + fn)
            err = _js_balance(t)
            if err:
                fails.append(f"chunks/{fn} JS 문법 의심: {err}")
            mm = re.search(r'MC\.__register\("([^"]+)",\s*\{([^}]*)\}\)', t)
            if mm:
                names = [x.split(":")[0].strip() for x in mm.group(2).split(",") if x.strip()]
                impl[mm.group(1)] = set(names)
    for chunk, names in groups:
        ns = set(names.split())
        got = impl.get(chunk, set())
        miss = ns - got
        if miss:
            fails.append(f"청크 {chunk}: stub {len(miss)}개가 레지스트리에 없음 (예: {sorted(miss)[:5]})")
    cm = re.search(r"MC\.CHUNK_FILE = \{([^}]*)\}", app)
    if cm:
        for pair in re.findall(r"(\w+):\s*\"([^\"]+)\"", cm.group(1)):
            if not os.path.exists(os.path.join(cdir, pair[1] + ".js")):
                fails.append(f"chunks/{pair[1]}.js 파일 없음 (MC.CHUNK_FILE)")
    v = re.search(r'const VERSION = "([^"]+)"', read("sw.js"))
    if v and v.group(1) not in ("money-v62-nocache",):
        warns.append(f"sw.js VERSION={v.group(1)} — v61 아님")
    if "sw.js?v=60" in read("chunks/tab-portfolio.js"):
        fails.append("서비스워커 등록이 sw.js?v=60 (구버전)로 남아 있음")


def check_worklog():
    """v61 #3·#86 — 작업일지 최근/과거 분리 정합 + 문법."""
    try:
        wl = load("worklog.json")
        arc = load("worklog-archive.json") if os.path.exists(os.path.join(ROOT, "worklog-archive.json")) else {}
    except Exception as e:
        fails.append(f"worklog.json 파싱 실패: {e}")
        return
    for k in ("days", "updated_at"):
        if k not in wl:
            fails.append(f"worklog.json: '{k}' 없음")
    days = wl.get("days") or []
    adays = (arc.get("days") or [])
    if len(days) > 2:
        warns.append(f"worklog.json 에 {len(days)}일 — 최근 2일 유지 규칙(분리 누락?)")
    dset = set(d.get("date") for d in days)
    aset = set(d.get("date") for d in adays)
    if dset & aset:
        fails.append(f"worklog 최근·아카이브 날짜 중복: {sorted(dset & aset)[:3]}")
    meta = wl.get("archive") or {}
    if meta.get("total_days") and len(days) + len(adays) != meta.get("total_days"):
        warns.append(f"worklog total_days({meta.get('total_days')}) != recent({len(days)})+archive({len(adays)})")
    for d in days:
        if not d.get("html"):
            fails.append(f"worklog.json day {d.get('date')} html 없음")
    recent_path = os.path.join(ROOT, "worklog-recent.json")
    if os.path.exists(recent_path):
        r = load("worklog-recent.json")
        if set(x.get("date") for x in (r.get("days") or [])) != dset:
            warns.append("worklog-recent.json 과 worklog.json 날짜 집합이 다름")


def check_series_and_summary():
    """v61 #4·#5·#7·#8 — 분리 파일·요약본·total·updated_at 정합."""
    d = load("data.json")
    if "series" not in d:
        fails.append("data.json: series 메타 없음 (data-series.json 분리 누락)")
    else:
        if len(json.dumps(d.get("snapshots") or [], ensure_ascii=False)) > 2:
            warns.append("data.json 에 snapshots 인라인 잔존")
        if os.path.getsize(os.path.join(ROOT, "data.json")) > 200 * 1024:
            fails.append("data.json 이 200KB 초과 — 경량 data.json 목표 미달")
        if not os.path.exists(os.path.join(ROOT, "data-series.json")):
            fails.append("data-series.json 없음")
    if not os.path.exists(os.path.join(ROOT, "kiwoom_live_summary.json")):
        warns.append("kiwoom_live_summary.json 없음 — update_portfolio.py 가 생성")
    n = load("notes.json")
    if os.path.exists(os.path.join(ROOT, "notes-archive.json")):
        na = len(load("notes-archive.json").get("notes", []))
        if int(n.get("total", -1)) != len(n.get("notes", [])) + na:
            fails.append(f"notes.json total({n.get('total')}) != notes({len(n.get('notes', []))})+archive({na})")
    for fn, key in (("dividend_monthly_history.json", "history"), ("dividend_yearly.json", "years")):
        try:
            j = load(fn)
        except Exception as e:
            fails.append(f"{fn} 파싱 실패: {e}")
            continue
        if "updated_at" not in j:
            fails.append(f"{fn}: updated_at 표준 필드 없음")
        if key not in j:
            fails.append(f"{fn}: '{key}' 필드 없음")


def check_portfolio_history():
    """#91 — portfolio-history.jsonl 누락/중복 날짜 검증 (캘린더 일 단위)."""
    import datetime
    for cand in (os.path.join(ROOT, "..", "portfolio-history.jsonl"), os.path.join(ROOT, "portfolio-history.jsonl")):
        if os.path.exists(cand):
            path = cand; break
    else:
        warns.append("portfolio-history.jsonl 없음 — 건너뜀")
        return
    dates = []
    seen_ts = set()
    for i, line in enumerate(open(path, encoding="utf-8")):
        line = line.strip()
        if not line:
            continue
        try:
            r = json.loads(line)
        except Exception:
            fails.append(f"portfolio-history.jsonl {i+1}행 파싱 실패")
            continue
        d = str(r.get("date") or (r.get("ts") or "")[:10])[:10]
        ts = str(r.get("ts") or "")
        if len(d) != 10:
            fails.append(f"portfolio-history.jsonl {i+1}행 날짜 없음")
            continue
        if ts and ts in seen_ts:
            fails.append(f"portfolio-history.jsonl 중복 ts: {ts}")
        seen_ts.add(ts)
        dates.append(d)
    if dates != sorted(dates):
        fails.append("portfolio-history.jsonl 날짜 순서가 오름차순이 아님")
    uniq = sorted(set(dates))
    if uniq:
        a = datetime.date.fromisoformat(uniq[0]); b = datetime.date.fromisoformat(uniq[-1])
        miss = []
        cur = a
        while cur <= b:
            if cur.isoformat() not in uniq:
                miss.append(cur.isoformat())
            cur += datetime.timedelta(days=1)
        if miss:
            fails.append(f"portfolio-history.jsonl 누락 날짜 {len(miss)}일: {miss[:5]}")


def check_sw():
    sw_path = os.path.join(ROOT, "sw.js")
    if not os.path.exists(sw_path):
        fails.append("sw.js 없음")
        return
    sw = read("sw.js")
    if "self.skipWaiting()" not in sw:
        fails.append("sw.js: install 시 self.skipWaiting() 누락 (새 버전 배너 반복 노출 위험)")
    tp = os.path.join(ROOT, "chunks/tab-portfolio.js")
    if os.path.exists(tp) and "swReloadBar" in read("chunks/tab-portfolio.js") and "document.createElement(\"div\")" in read("chunks/tab-portfolio.js"):
        # swBannerShow 안이 비워져 있으면 안전, 만약 createElement가 다시 들어가면 경고
        m = re.search(r"function swBannerShow\b[\s\S]*?\n\}", read("chunks/tab-portfolio.js"))
        if m and "createElement" in m.group(0):
            fails.append("tab-portfolio.js: swBannerShow 에 새 버전 배너 DOM 생성이 남아 있음")


def main():
    check_notes()
    check_index_hardcode()
    check_splits()
    check_dups()
    check_chunks()
    check_worklog()
    check_series_and_summary()
    check_portfolio_history()
    check_sw()
    for w in warns:
        print("WARN:", w)
    if fails:
        for f in fails:
            print("FAIL:", f)
        print(f"pre_push_guard: {len(fails)}건 실패")
        return 1
    print("pre_push_guard: PASS (notes/index/splits/dups/chunks/worklog/series/history/sw)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
