# Đọc dữ liệu từ wiki (nguồn duy nhất). Đề, game, Sheet đều lấy qua đây.
import pathlib, re
WIKI = pathlib.Path(__file__).resolve().parents[2] / "wiki"

def bang(path, tieu_de):
    """Bảng markdown dưới mục '## tieu_de...' -> list dòng (bỏ dòng tiêu đề)."""
    rows, on = [], False
    for line in (WIKI / path).read_text(encoding="utf-8").split("\n"):
        if line.startswith("## "):
            on = line[3:].startswith(tieu_de)
        elif on and line.startswith("|") and not line.startswith("|---"):
            rows.append([c.strip().replace("<br>", "\n") for c in line.strip().strip("|").split("|")])
    assert len(rows) > 1, (path, tieu_de)
    return rows[1:]

def kho():
    bank = {}
    for f in sorted((WIKI / "khai-niem").glob("bit-anh-*.md")):
        for r in bang(f"khai-niem/{f.name}", "Kho câu"):
            code, kind, q, opts, ans, why, ref, kiem, bit = r
            it = dict(id=code, k=kind, q=q, why=why, ref=ref, kiem=kiem)
            if kind == "mc":
                it["o"] = opts.split(" ;; "); it["c"] = "ABCDEF".index(ans[0])
                assert ans[3:] == it["o"][it["c"]], ("đáp án lệch phương án", code)
            else:
                it["accept"] = ans.split(" ;; ")
            assert code not in bank, code
            bank[code] = it
    return bank

def doan(ten):
    for f in (WIKI / "khai-niem").glob("bit-anh-*.md"):
        m = re.search(rf"^{ten}: (.*)$", f.read_text(encoding="utf-8"), re.M)
        if m:
            return m.group(1)
    raise KeyError(ten)
