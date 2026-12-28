"""Dò bài mới trên Drive cho skill on-tap. Chỉ đọc Drive, không sửa gì ở đó.
  python -I do-bai-moi.py up            file mới so với lần lưu trước
  python -I do-bai-moi.py up 22-23      file của buổi 22 đến 23 (viết 'day 01~day 14' cũng được)
  python -I do-bai-moi.py tatca         đếm file mới của mọi môn
  thêm --luu            ghi mốc dò (chỉ khi đã báo/đã đọc xong)
  thêm --chu <thư mục>  tách chữ các PDF ra .txt, đánh dấu bản scan
So theo TÊN + DUNG LƯỢNG: ngày sửa trên Drive không tin được (28/12/2026: 53 file báo mới trong 7 ngày, buổi thật chỉ 10 file).
Mốc dò nằm ở .git/on-tap/ (chỉ ở máy này)."""
import json, os, re, subprocess, sys, unicodedata
from concurrent.futures import ThreadPoolExecutor as TP
sys.stdout.reconfigure(encoding="utf-8")
HERE = os.path.dirname(os.path.abspath(__file__)); VAULT = os.path.dirname(os.path.dirname(HERE))
STATE = os.path.join(VAULT, ".git", "on-tap")
nfc = lambda s: unicodedata.normalize("NFC", s)
def die(m): print("DỪNG:", m); sys.exit(2)

def dirs(root, pat, lo, hi):
    """Thư mục có số buổi trong phạm vi; đã khớp thì lấy trọn, không thì đi sâu tiếp."""
    out = []
    for e in os.scandir(root):
        if not e.is_dir(): continue
        n = [int(x) for x in re.findall(pat, nfc(e.name), re.I)]
        if any(lo <= x <= hi for x in n): out.append(e.path)
        elif not n: out += dirs(e.path, pat, lo, hi)
    return out

def files(roots, base):
    ps = [os.path.join(d, f) for r in roots for d, _, fs in os.walk(r) for f in fs if f.lower() != "desktop.ini"]
    def one(p):
        try: return nfc(os.path.relpath(p, base)).replace("\\", "/"), os.path.getsize(p), p
        except OSError: return nfc(os.path.relpath(p, base)).replace("\\", "/"), -1, p
    with TP(12) as t: rows = sorted(t.map(one, ps))
    seen, keep, dup = set(), [], []
    for r in rows:  # bản tải trùng "ten (1).pdf"
        k = (os.path.dirname(r[0]), re.sub(r"\s*\(\d+\)(?=\.\w+$)", "", os.path.basename(r[0])), r[1])
        (dup if k in seen and r[1] > 0 else keep).append(r); seen.add(k)
    return keep, dup

def text(rows, out):
    os.makedirs(out, exist_ok=True)
    def one(a):
        i, (rel, _, p) = a
        if not p.lower().endswith(".pdf"): return
        t = os.path.join(out, f"{i:02d}.txt")
        r = subprocess.run(["pdftotext", "-enc", "UTF-8", "-layout", p, t], capture_output=True)
        s = open(t, encoding="utf-8", errors="replace").read() if r.returncode == 0 and os.path.exists(t) else ""
        pages = max(s.count("\f"), 1); n = len(re.sub(r"\s", "", s))
        return f"  [{i:02d}] {n} chữ, {pages} trang" + (" -> SCAN/ẢNH: phải xem ảnh" if n / pages < 150 else f" -> {t}") + f" | {rel}"
    with TP(6) as t: return [x for x in t.map(one, enumerate(rows, 1)) if x]

def main():
    a = sys.argv[1:]; luu = "--luu" in a; out = None
    if "--chu" in a:
        i = a.index("--chu"); out = a[i + 1]; del a[i:i + 2]
    a = [x for x in a if x != "--luu"]
    cfg = json.load(open(os.path.join(HERE, "mon-hoc.json"), encoding="utf-8")); goc, M = cfg["goc"], cfg["mon"]
    if not a: die("thiếu mã môn. Có: " + ", ".join(M) + ", tatca")
    if not os.path.isdir(goc): die(f"không thấy {goc} (Google Drive chưa mở, hoặc đang chạy trên mây)")
    ma = list(M) if a[0] == "tatca" else [a[0]]
    if ma[0] not in M: die(f"không có môn '{a[0]}'. Có: " + ", ".join(M))
    rng = None
    if len(a) > 1:
        q = nfc(" ".join(a[1:])); t = r"(?:(?:day|buổi|tuần|week|w)\s*)?"
        m = re.fullmatch(t + r"(\d+)(?:\s*(?:-|–|~|đến|tới|to)\s*" + t + r"(\d+))?", q.strip(), re.I)
        if not m: die(f"phạm vi '{q}' không hiểu được. Ví dụ: 23, 22-23, day 01~day 14")
        rng = (int(m[1]), int(m[2] or m[1]))
    def scan(k):
        m = M[k]; roots = [os.path.join(goc, x) for x in m["thu_muc"]]
        miss = [r for r in roots if not os.path.isdir(r)]
        if miss: return k, None, miss
        if rng: roots = [d for r in roots for d in dirs(r, m["mau_buoi"], *rng)]
        return k, *files(roots, goc)
    with TP(5) as t: res = list(t.map(scan, ma))
    for k, rows, dup in res:
        if rows is None: print(f"{k}: DỪNG, không thấy thư mục {dup}"); continue
        sp = os.path.join(STATE, k + ".json"); old = json.load(open(sp, encoding="utf-8")) if os.path.exists(sp) else None
        now = {r: s for r, s, _ in rows}
        if not rng:
            total = len(rows)
            if old is not None: rows = [r for r in rows if old.get(r[0]) != r[1]]
            print(f"{k} ({M[k]['ten']}): " + (f"chưa có mốc dò, đang có {total} file" if old is None else f"{len(rows)} file mới / {total}"))
        else: print(f"{k} buổi {rng[0]}-{rng[1]}: {len(rows)} file" + (f", bỏ {len(dup)} bản trùng" if dup else ""))
        if rng and not rows: die("không có file nào trong phạm vi này, hỏi Duyên, đừng tìm chỗ khác")
        if (rng or old is not None) and len(ma) == 1:
            if len(rows) > 30:  # nhiều file: chỉ đếm theo thư mục cho đỡ tốn token
                c = {}
                for r, _, _ in rows: c[os.path.dirname(r)] = c.get(os.path.dirname(r), 0) + 1
                for d, n in c.items(): print(f"  {n:3d} file {d}")
            else:
                for i, (r, s, _) in enumerate(rows, 1): print(f"  {i:02d} {s/1e6:.1f}MB {r}")
            if out: print("Chữ tách được:"); print("\n".join(text(rows, out)))
        if luu:
            os.makedirs(STATE, exist_ok=True); s = {**(old or {}), **now} if rng else now
            json.dump(s, open(sp, "w", encoding="utf-8"), ensure_ascii=False); print("  đã lưu mốc dò")
main()
