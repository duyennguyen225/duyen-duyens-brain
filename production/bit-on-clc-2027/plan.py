# Nguồn duy nhất của kế hoạch CLC: sinh ke-hoach-clc.xlsx và trang.html. Chạy: python3 -I plan.py
import pathlib, re, sys, openpyxl
from openpyxl.styles import Alignment, Font, PatternFill
here = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(here))
F = lambda i: f"https://drive.google.com/file/d/{i}/view"
D = lambda i: f"https://drive.google.com/drive/folders/{i}"
A = lambda i: f"https://claude.ai/artifact/{i}"
GH = "https://github.com/duyennguyen225/duyen-duyens-brain/blob/master/production/bit-on-clc-2027/"
G14, G5, GVA = A("EhBpQBUcmgd6uNbRTgaHfp"), A("KeJNYVnbeT23fEZanM3dur"), A("XdHp3RcZguY57kPpWktb8L")

from kho import bang
CL = "cong-viec/bit-clc-2027-chien-luoc.md"
LK = re.compile(r"^\[(.*)\]\((.*)\)$")
def tach(c):
    m = LK.match(c); return (m.group(2), m.group(1)) if m else ("", c)
so = lambda c: (lambda v: int(v) if v.is_integer() else v)(float(c.replace(",", ".")))
PHASES = bang(CL, "Lộ trình trọng tâm")
TARGET = [("Mốc","Toán /10","Tiếng Việt /10","Anh /10","Tổng /30")] + [(r[0], *map(so, r[1:])) for r in bang(CL, "Mốc điểm")]
CRITERIA = [("Mốc đánh giá","Khi nào","Đạt khi","Cách chấm")] + bang(CL, "Cách đánh giá")
WEEK = [("Ngày","Buổi (45' làm + 15' chữa)","Ghi chú")] + bang(CL, "Lịch tuần")
W = []
for tuan, cd, a, b, c, mt in bang(CL, "Tiếng Anh theo tuần"):
    (ua, ta), (ub, tb) = tach(a), tach(b)
    W.append((tuan, cd, ta, ua, tb, ub, c, mt))
EX = [("Loại","Tên","Link","Trạng thái")] + [(a, b, tach(u)[0], s) for a, b, u, s in bang(CL, "Đề và game")]
TOAN = [(r[0], r[1], r[2], r[3], r[4], *tach(r[5])) for r in bang(CL, "Toán theo buổi")]
ML = re.compile(r"\[([^\]]*)\]\(https://drive\.google\.com/file/d/([^/]+)/view\)")
DOCS = [(int(d), n, tach(f)[0].rsplit("/", 1)[1], ML.findall(t)) for d, n, f, t in bang("san-pham/bit-up-english-tai-lieu-trung-tam.md", "Tài liệu")]

def link(u, t): return f'=HYPERLINK("{u}","{t.replace(chr(34), chr(39))}")' if u else t
wb = openpyxl.Workbook(); wb.remove(wb.active)
def sheet(name, rows, widths):
    ws = wb.create_sheet(name)
    for r in rows: ws.append(list(r))
    for i, w in enumerate(widths): ws.column_dimensions[openpyxl.utils.get_column_letter(i+1)].width = w
    for row in ws.iter_rows():
        for c in row:
            c.alignment = Alignment(wrap_text=True, vertical="top")
            if c.row == 1: c.font = Font(bold=True); c.fill = PatternFill("solid", fgColor="FFE8B0")
    ws.freeze_panes = "A2"
sheet("Lộ trình trọng tâm", [("Giai đoạn","Ngày","Trọng tâm","Toán","Tiếng Việt","Tiếng Anh","Mốc")] + PHASES, [16,18,22,32,40,30,28])
sheet("Mục tiêu và chấm điểm", TARGET + [("",)] + CRITERIA, [32,18,44,40,10])
sheet("Lịch tuần 4-3-3", WEEK, [18,46,44])
sheet("Toán - 22 buổi", [("Buổi","Ngày","Chuyên đề","Nội dung","Mục tiêu","Game","Điểm / lỗi còn lại")] +
      [(int(r[0]), *r[1:5], link(r[5], r[6]), "") for r in TOAN], [8,12,10,44,12,28,24])
sheet("Anh - kế hoạch tuần", [("Tuần","Chuyên đề","Buổi A: học lại","Buổi B: game","Buổi C: đề, viết lại","Mục tiêu","Điểm / lỗi còn lại")] +
      [(w[0], w[1], link(w[3], w[2]), link(w[5], w[4]), w[6], w[7], "") for w in W], [22,30,40,32,36,28,20])
sheet("Anh - tài liệu trung tâm", [("Day","Chủ đề","Thư mục","Tài liệu 1","Tài liệu 2","Tài liệu 3","Tài liệu 4","Tài liệu 5","Tài liệu 6","Tài liệu 7")] +
      [(d, t, link(D(f), "Mở thư mục"), *[link(F(i), n) for n, i in fs]) for d, t, f, fs in DOCS], [6,28,14,22,22,22,22,22,22,22])
sheet("Đề và game", [EX[0]] + [(a, b, link(u, "Mở") if u else "", s) for a, b, u, s in EX[1:]], [24,58,10,34])
wb.save(here / "ke-hoach-clc.xlsx")

# ---- trang xem cùng Bit
li = lambda u, t: f'<a href="{u}">{t}</a>' if u else t
rows = lambda rs: "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rs)
def table(head, rs): return '<div class="sc"><table><tr>' + "".join(f"<th>{h}</th>" for h in head) + "</tr>" + rows(rs) + "</table></div>"
vn = lambda x: str(x).replace(".", ",")
html = """<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Đường Đến Cầu Giấy</title>
<meta name="claude:search" content="A Vietnamese study roadmap page for a primary pupil preparing a secondary school entrance exam: current strengths and gaps, target scores per milestone, one focus subject per phase, and the weekly English plan with links to review games.">
<style>:root{--bg:#f7f5ee;--fg:#1d2433;--card:#fff;--line:#ddd6c4;--ac:#b4570f;--soft:#fff0cf}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#12162a;--fg:#e8eaf6;--card:#1b2140;--line:#333b66;--ac:#ffc940;--soft:#2b2a3d}}
:root[data-theme=dark]{--bg:#12162a;--fg:#e8eaf6;--card:#1b2140;--line:#333b66;--ac:#ffc940;--soft:#2b2a3d}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.55 system-ui,sans-serif}main{max-width:880px;margin:0 auto;padding:20px 14px 60px}
h1{color:var(--ac);font-size:30px;margin:0 0 4px}h2{color:var(--ac);font-size:20px;margin:28px 0 8px}
.sc{overflow-x:auto;background:var(--card);border:1px solid var(--line);border-radius:12px}table{border-collapse:collapse;width:100%;min-width:480px;font-size:15px}
th,td{padding:8px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}th{background:var(--soft)}a{color:var(--ac)}
.note{background:var(--soft);border-radius:12px;padding:10px 14px}</style></head><body><main>
<h1>Đường Đến Cầu Giấy</h1><p><a href="https://docs.google.com/spreadsheets/d/1NKviKf9dX6_hTvaK87QD150xRV3Qgmetk5b7OwiLTxc/edit">Bảng kế hoạch đầy đủ (cho bố mẹ)</a></p><p>Mình đang ở đâu, cần tới đâu, và tháng này dồn sức vào môn nào.</p>
<h2>Mình đang ở đâu</h2>"""
html += table(("Môn","Điểm thi thử","Đang giỏi","Cần luyện"), [
 ("Toán","7,25","Trắc nghiệm đúng 10/12","Đếm hình, diện tích, chu kì, sơ đồ đoạn thẳng, tỉ số diện tích"),
 ("Tiếng Việt","6","","Vai trò số liệu, nghĩa chuyển, điệp ngữ; viết văn: dàn ý nháp, bớt gạch xóa, nêu nghệ thuật, trích thơ"),
 ("Tiếng Anh","8","Phát âm, trọng âm","Câu ước, đồng tình, quá khứ tiếp diễn, V-ing, cụm từ, viết lại câu, bị động")])
html += "<p class='note'>Tiếng Việt là chỗ kiếm thêm điểm được nhiều nhất, nên mình đánh trước.</p><h2>Mốc điểm</h2>"
html += table(TARGET[0], [[vn(c) for c in r] for r in TARGET[1:]])
html += "<h2>Mỗi lúc một trọng tâm</h2>" + table(("Ngày","Dồn sức","Mốc"), [(p[1], p[2], p[6]) for p in PHASES])
html += "<h2>Một tuần: Tiếng Việt 4, Toán 3, Anh 3 buổi</h2><p>Mỗi buổi 45 phút làm bài, 15 phút chữa.</p>" + table(("Ngày","Buổi"), [r[:2] for r in WEEK[1:-1]])
html += "<h2>Toán từng buổi</h2>" + table(("Ngày","Học gì","Đạt khi"), [(r[1], li(r[5], f"{r[2]} · {r[3]}"), r[4]) for r in TOAN])
html += "<h2>Tiếng Anh từng tuần</h2>" + table(("Tuần","Học gì","Chơi gì","Đạt khi"), [(w[0], li(w[3], w[1]), li(w[5], w[4]), w[7]) for w in W])
html += "<h2>Lỗi nào cũng là quà</h2><p>Chữa xong thì khoanh lại: <b>chưa biết</b> hay <b>biết mà sai</b>. Loại 2 là điểm dễ lấy lại nhất. Mục tiêu từ tháng 2: mỗi đề tối đa 2 lỗi loại đó.</p></main></body></html>"
(here / "trang.html").write_text(html, encoding="utf-8")
print("ok", len(W), len(DOCS), len(EX)-1)
