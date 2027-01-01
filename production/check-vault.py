"""Kiểm tra nhất quán vault — chạy tự động bởi git pre-commit (.githooks/pre-commit).

Chốt 26/11/2026 (Duyên xem lại quyết định bỏ hook 30/9): chỉ kiểm những thứ máy kiểm CHÍNH XÁC được
(2 file lệch nhau, hoặc thiếu file khai nguồn), không đoán theo đường dẫn → không báo động giả.
- CHẶN (exit 1): B1 game thiếu trên Bản Đồ Game · B2 Bản Đồ Game chưa sinh lại · B3 ban-giao còn
  dòng "chưa commit"/COMMIT_HASH đã tồn tại từ commit trước · B4 sản phẩm CLC
  không khai trang wiki nguồn có thật (NGUON.md).
- CẢNH BÁO (vẫn cho commit): C1 trang wiki mồ côi (không có trong index.md) · C2 game Bit/Bool
  không nhúng bộ kit màu.
Mỗi lần chạy ghi 1 dòng vào .git/check-vault.log (để đánh giá 29/11 và 3/12).
Chạy tay: python -I production/check-vault.py
"""
import io, json, os, re, subprocess, sys, tempfile, datetime

sys.stdout.reconfigure(encoding="utf-8")
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
block, warn = [], []


def git(*a):
    r = subprocess.run(["git", *a], capture_output=True)
    return r.stdout.decode("utf8", "replace") if r.returncode == 0 else None


def staged(path):  # nội dung file trong index (sắp commit); None nếu không có
    return git("show", ":" + path)


def norm(s):
    return s.replace("\r\n", "\n") if s is not None else None


# ---- B1: mọi "Game ôn tập" trong artifacts.json phải có trên Bản Đồ Game (hoặc KHONG_XEP) ----
BUILD = "production/build-ma-tran-game.py"
src = norm(staged(BUILD)) or io.open(BUILD, encoding="utf8").read()
region = src[src.index("BIT = {"):src.index("def lab")]
names = re.findall(r'"([^"]+)"', region)
art = json.loads(staged("production/danh-sach-artifact/artifacts.json")
                 or io.open("production/danh-sach-artifact/artifacts.json", encoding="utf8").read())
for k in ("bit", "bool"):
    for r in art[k]:
        if r.get("loai") != "Game ôn tập":
            continue
        if not any(r["ten"] == n or r["ten"].startswith(n) for n in names):
            block.append(f"B1 [{k}] game «{r['ten']}» có trong artifacts.json nhưng không có trên Bản Đồ Game. "
                         f"Thêm vào dict BIT/BOOL (hoặc KHONG_XEP kèm lý do) trong {BUILD}.")

# ---- B2: file Bản Đồ Game đang commit phải đúng bằng bản sinh lại ----
HTML = "production/ma-tran-game-bit-bool.html"
cur = norm(staged(HTML))
if cur is not None:
    with tempfile.TemporaryDirectory() as td:
        out = os.path.join(td, "m.html")
        r = subprocess.run([sys.executable, "-I", BUILD, out], capture_output=True)
        gen = norm(io.open(out, encoding="utf8").read()) if r.returncode == 0 else None
    if gen is None:
        block.append(f"B2 {BUILD} chạy lỗi: {r.stderr.decode('utf8', 'replace')[-300:]}")
    elif gen != cur:
        block.append(f"B2 {HTML} chưa sinh lại. Chạy `python -I {BUILD}`, `git add` file html, "
                     "rồi publish lại Artifact 4XmeuQQTut6mQi1N2dCEf5 cùng link (skill game-hoa-bai-hoc bước 9c).")

# ---- B3: ban-giao: dòng giữ chỗ được phép tồn tại 1 commit (commit nội dung → commit điền hash) ----
BG = "wiki/ban-giao.md"


def placeholders(text):
    out = set()
    for line in (text or "").split("\n"):
        if not line.startswith("|"):
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if cells and (cells[-1].strip("`").lower() == "chưa commit" or "COMMIT_HASH" in line or "GIT_LINE" in line):
            out.add(line.strip())
    return out


now_ph = placeholders(norm(staged(BG)))
old_ph = placeholders(norm(git("show", "HEAD:" + BG)))
for line in now_ph & old_ph:
    block.append(f"B3 {BG} còn dòng chưa điền hash từ commit trước: {line[:90]}…")

# ---- B4: sản phẩm ôn CLC phải sinh từ wiki: mỗi thư mục khai trang nguồn trong NGUON.md ----
# Chốt 1/1/2027 (Duyên duyệt): 31/12 đề và Sheet CLC được tạo thẳng, bỏ bước wiki. Thêm thư mục CLC mới
# tên không có "clc" thì ghi vào CLC_KHAC.
CLC_KHAC = {"bit-english-va-loi"}
for name in sorted(os.listdir("production")):
    d = os.path.join("production", name)
    if not os.path.isdir(d) or not ("clc" in name or name in CLC_KHAC):
        continue
    nguon = os.path.join(d, "NGUON.md")
    text = staged(d.replace(os.sep, "/") + "/NGUON.md")
    links = re.findall(r"\]\(\.\./\.\./(wiki/[^)#]+\.md)\)", text or "")
    if not links:
        block.append(f"B4 {nguon} thiếu hoặc chưa `git add`: sản phẩm CLC phải khai trang wiki nguồn, dạng [tên](../../wiki/...md).")
    for l in links:
        if git("cat-file", "-e", ":" + l) is None:
            block.append(f"B4 {nguon} trỏ tới trang chưa có trong commit: {l}")

# ---- C1: trang wiki mồ côi ----
for cat in ("khai-niem", "quy-trinh", "cong-viec", "san-pham"):
    d = os.path.join("wiki", cat)
    idx = io.open(os.path.join(d, "index.md"), encoding="utf8").read()
    for f in sorted(os.listdir(d)):
        if f.endswith(".md") and f != "index.md" and f[:-3] not in idx:
            warn.append(f"C1 trang mồ côi: wiki/{cat}/{f} chưa có trong wiki/{cat}/index.md")

# ---- C2: game Bit/Bool (index.html đang commit) phải nhúng bộ kit màu ----
for path in (git("diff", "--cached", "--name-only", "--diff-filter=AM") or "").split("\n"):
    m = re.match(r"production/(bit|bool)-[^/]+/(index|engine)\.html$", path)
    if not m:
        continue
    kit = ("bit-game-kit", "BitKit") if m.group(1) == "bit" else ("bool-game-kit", "BoolKit")
    if not any(x in (staged(path) or "") for x in kit):
        warn.append(f"C2 {path} không nhúng {kit[0]} (glow/màu — skill game-hoa-bai-hoc bước 6).")

# ---- báo + log ----
for b in block:
    print("⛔", b)
for w in warn:
    print("⚠️ ", w)
ts = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
gd = git("rev-parse", "--git-dir")
if gd:
    with io.open(os.path.join(gd.strip(), "check-vault.log"), "a", encoding="utf8") as lg:
        tags = sorted({x.split()[0] for x in block + warn})
        lg.write(f"{ts}\t{'CHAN' if block else 'QUA'}\t{','.join(tags) or '-'}\n")
if block:
    print("\nCommit bị chặn. Sửa các mục ⛔ ở trên rồi commit lại. "
          "Nếu chắc chắn là báo sai: hỏi Duyên, rồi `git commit --no-verify` và ghi lý do vào wiki/log.md.")
    sys.exit(1)
print(f"check-vault: OK ({len(warn)} cảnh báo)")
