# Sinh phiếu, đáp án, game từ kho câu trong wiki. Đáp án được tính lại bằng Fraction.
import json, pathlib, re
from fractions import Fraction as F
HERE = pathlib.Path(__file__).resolve().parent
PAGE = HERE.parents[1] / "wiki/khai-niem/bit-toan-hon-so.md"

def h(a, b, c): return a + F(b, c)
def val(s):
    m = re.fullmatch(r"(?:(\d+) )?(\d+)/(\d+)", s)
    return (int(m[1] or 0) + F(int(m[2]), int(m[3]))) if m else F(int(s))

qs, on = [], False
for line in PAGE.read_text(encoding="utf-8").split("\n"):
    if line.startswith("## "): on = line == "## Kho câu"
    elif on and line.startswith("| T1-"):
        c = [x.strip() for x in line.strip().strip("|").split("|")]
        qs.append(dict(zip("id use k q a check why ref".split(), c)))
assert len(qs) == 34 and len({x["id"] for x in qs}) == 34, len(qs)
for x in qs:
    v = eval(x["check"], {"h": h, "F": F})
    if x["k"] == "ss": assert x["a"] == (">" if v > 0 else "<" if v < 0 else "="), x["id"]
    elif x["k"] == "tl":
        nums = re.findall(r"(?:\d+ )?\d+/\d+|(?<![\w/])\d+(?![\w/²)])", x["a"])
        assert [val(n) for n in nums] == list(v), (x["id"], nums, v)
    else: assert val(x["a"]) == v, (x["id"], v)

def html(s):
    s = re.sub(r"(?:(\d+) )?(\d+)/(\d+)", lambda m: f'<span class="mx">{m[1] or ""}<span class="fr"><i>{m[2]}</i><i>{m[3]}</i></span></span>', s.replace("<br>", "\n"))
    return s.replace("\n", "<br>")

CSS = """.fr{display:inline-block;vertical-align:middle;text-align:center;font-size:.85em;margin:0 2px;line-height:1.15}
.fr i{display:block;font-style:normal;padding:0 3px}.fr i+i{border-top:1.5px solid currentColor}.mx{white-space:nowrap}"""
PCSS = CSS + """@page{size:A4;margin:14mm}body{font:12.5pt/1.5 'DejaVu Sans',sans-serif;color:#111;margin:0}h1{font-size:16pt;margin:0}
h2{font-size:13pt;margin:14px 0 6px}.g{display:grid;grid-template-columns:1fr 1fr;gap:6px 24px}.q{break-inside:avoid}.line{border-bottom:1px dotted #999;height:30px}
.src{color:#666;font-size:9pt}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:4px 6px;vertical-align:top;font-size:11pt}"""
paper = [x for x in qs if x["use"] == "phieu"]
short, essay = paper[:12], paper[12:]
pts = ["2,5", "2,5", "3"]

def doc(body): return f'<!doctype html><meta charset="utf-8"><style>{PCSS}</style>{body}'
b = ['<h1>Toán CLC · CĐ1 · Buổi 1: Hỗn số</h1><div>Ngày: ........ &nbsp; Thời gian: 45 phút &nbsp; Điểm: ...... / 20 &nbsp; Mục tiêu: từ 16</div>',
     '<h2>Phần A. Điền đáp án (12 câu, mỗi câu 1 điểm, khoảng 20 phút). Kết quả phải rút gọn.</h2><div class="g">']
for i, x in enumerate(short, 1):
    b.append(f'<div class="q"><b>{i}.</b> {html(x["q"])}<div class="line"></div></div>')
b.append('</div><h2 style="break-before:page">Phần B. Tự luận (8 điểm, khoảng 25 phút)</h2>')
for i, x in enumerate(essay, 13):
    b.append(f'<div class="q"><b>{i}.</b> ({pts[i-13]} điểm) {html(x["q"])}' + '<div class="line"></div>' * (7 if i == 13 else 6) + '</div>')
(HERE / "phieu.html").write_text(doc("".join(b)), encoding="utf-8")

a = ['<h1>Đáp án · CĐ1 Buổi 1: Hỗn số</h1><div class="src">Nguồn: MathSpace Quyển 1, Day 1 (giáo trình và BTVN buổi 1). Đáp số đã được máy tính lại.</div>',
     '<table><tr><th>Câu</th><th>Đáp án</th><th>Cách làm</th><th>Xem lại ở</th></tr>']
for i, x in enumerate(paper, 1):
    a.append(f'<tr><td>{i}</td><td>{html(x["a"])}</td><td>{html(x["why"])}</td><td>{x["ref"]}</td></tr>')
a.append('</table><h2>Chấm và đánh giá</h2><table><tr><th>Điểm /20</th><th>Làm gì tiếp</th></tr>'
         '<tr><td>18 đến 20</td><td>Vững. Sang buổi 2 (tính nhanh phân số).</td></tr>'
         '<tr><td>16 đến dưới 18</td><td>Đạt mục tiêu. Làm lại câu sai rồi sang buổi 2.</td></tr>'
         '<tr><td>Dưới 16</td><td>Xem lại lý thuyết Day 1, chơi lại game, làm lại câu sai trước khi sang buổi 2.</td></tr></table>'
         '<p>Khoanh riêng lỗi "biết mà sai": nhầm mẫu, quên đảo phân số khi chia, quên rút gọn, tính nhầm.</p>')
(HERE / "dapan.html").write_text(doc("".join(a)), encoding="utf-8")

game = [dict(g=int(x["use"]), k=x["k"], q=html(x["q"]), a=x["a"], ah=html(x["a"]), why=html(x["why"]), ref=x["ref"].replace("Claude soạn", "Câu soạn thêm")) for x in qs if x["use"] != "phieu"]
t = (HERE / "game-khung.html").read_text(encoding="utf-8")
(HERE / "index.html").write_text(t.replace("/*CSS*/", CSS).replace("/*DATA*/", json.dumps(game, ensure_ascii=False)), encoding="utf-8")
print("ok", len(short), len(essay), len(game))
