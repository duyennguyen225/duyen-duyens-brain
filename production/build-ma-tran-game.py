"""Sinh production/ma-tran-game-bit-bool.html: bang Mon x Tuan, game nao da lam thi tick.
Chay: python -I production/build-ma-tran-game.py
Nguon: danh-sach-artifact/artifacts.json (id theo ten) + bang BIT/BOOL ben duoi. Sua khi co game moi."""
import json, io, os, datetime, html

H = os.path.dirname(os.path.abspath(__file__))
J = json.load(io.open(os.path.join(H, "danh-sach-artifact", "artifacts.json"), encoding="utf8"))
ID = {r["ten"]: r["id"] for k in ("bit", "bool") for r in J[k]}


def g(*names):
    out = []
    for n in names:
        i = [v for k, v in ID.items() if k == n] or [v for k, v in ID.items() if k.startswith(n)]
        out.append({"n": n, "id": i[0] if i else ""})
        if not i:
            print("KHONG TIM THAY id:", n)
    return out


# {mon: {tuan 1-12 (13 = giua ki / on tong): [game...]}}
BIT = {
    "Tiếng Anh 5CI8 (trường)": {6: g("Sao Băng Ước Nguyện"), 7: g("Sao Băng Ước Nguyện"), 8: g("Boss Cuối Week 8"),
                                13: g("Pháp Sư Ngữ Pháp", "Thợ Săn Từ Vựng")},
    "Speaking Cambridge": {11: g("Phòng Nói Cambridge"), 12: g("Phòng Nói Cambridge")},
    "Up English (trung tâm)": {1: g("Trạm Kiểm Soát Anh Ngữ"), 2: g("Trạm Chinh Phục Day 10-11"),
                               6: g("Up English - Giới từ cơ bản", "Up English - Giới từ nâng cao"),
                               7: g("Up English - Bài thực hành bổ trợ", "Đạo Tràng Ninja"),
                               13: g("Đấu Trường 5 Ngày", "Hành Trình 14 Trạm", "Phòng Vá Lỗi")},
    "Toán MathSpace": {1: g("Xưởng Hỗn Số"), 2: g("Trạm Vũ Trụ Toán"), 3: g("Ngân Hàng Vũ Trụ"), 4: g("Ngân Hàng Vũ Trụ"),
                       6: g("Tinh Vân Tam Giác"), 7: g("Tinh Vân Tam Giác"), 9: g("Tinh Vân Tam Giác"),
                       10: g("Tinh Vân Tam Giác"), 11: g("Hành Tinh Tròn"),
                       12: g("Xưởng hình hộp"), 13: g("Chinh phục Đảo Hình Học")},
    "Văn Next Nobel": {6: g("Phòng Thi Văn - Next Nobel"), 7: g("Phòng Thi Văn - Next Nobel")},
    "Science 5CI8": {9: g("Mỏ Đá Thiên Thạch"), 11: g("Tàu Cẩm Nang Tinh Vân", "Trạm Y Tế Vũ Trụ"),
                     12: g("Trạm Thí Nghiệm Quark")},
    "Math Cambridge 5CI8": {11: g("Cổng Không-Thời Gian")},
    "ĐGNL DGS": {4: g("Speed Rounds #1"), 6: g("Phòng Thi DGS")},
}
# Game có trong artifacts.json nhưng cố ý KHÔNG xếp vào bảng (kèm lý do). check-vault.py đọc dict này.
KHONG_XEP = {"Trạm Năng Lượng Xanh": "ôn cả HK1 Khoa học (tiếng Việt), môn chưa có hàng theo tuần trên bản đồ",
             "Hành Trình Đất Việt": "ôn cả HK1 Lịch sử và Địa lí, môn chưa có hàng theo tuần trên bản đồ",
             "Ki Meter (Mini Speak)": "luyện Speaking PET 14/11, không thuộc môn/tuần ở trường"}
KB = ("Kho Báu Hoàng Gia Toán", "Kho Báu Hoàng Gia (Math Cambridge)")
BOOL = {
    "English": {1: g("Nữ Hoàng Unit 2"), 2: g("Nữ Hoàng Unit 2"), 3: g("Người Bạn Bí Ẩn"), 6: g("Lâu Đài Tiếng Anh"),
                7: g("Lâu Đài Tiếng Anh"), 8: g("Lâu Đài Tiếng Anh", "Cỗ Máy Thời Gian"), 9: g("Cỗ Máy Thời Gian"),
                10: g("Phi Thuyền Mặt Trăng"), 11: g("Thị Trấn Hàng Xóm"), 12: g("Speaking Star Cards")},
    "Math (Cam + VN)": {5: g(KB[0]), 6: g(*KB), 7: g(*KB), 8: g(*KB), 9: g("Đảo Ngọc Thuyền Giấy"), 11: g("Sở Thú Biểu Đồ"),
                        13: g("Vương Miện Giữa Kì"), 14: g("Vương Miện Cuối Kì", "Đài Quan Sát Mười Điểm")},
    "Tiếng Việt": {6: g("Thư Viện Bút Màu"), 7: g("Thư Viện Bút Màu"), 8: g("Tiệm Chữ Ngọt Ngào"),
                   9: g("Tiệm Chữ Ngọt Ngào"), 13: g("Giỏ Than Kỳ Diệu")},
    "Science": {8: g("Smile Clinic"), 9: g("Smile Clinic"), 10: g("Sprout Lab"), 11: g("Rocket Launch Pad")},
}


def lab(t):
    if t == 13:
        return "Giữa kì / ôn tổng"
    if t == 14:
        return "Cuối kì I (ôn thi)"
    d = datetime.date(2026, 9, 7) + datetime.timedelta(days=7 * (t - 1))
    e = d + datetime.timedelta(days=6)
    return f"T{t} ({d.day}/{d.month}–{e.day}/{e.month})"


def tbl(M):
    n = tot = 0
    rows = []
    for mon, wk in M.items():
        for t in list(range(1, 13)) + ([13] if 13 in wk else []) + ([14] if 14 in wk else []):
            gs = wk.get(t, [])
            tot += 1
            n += bool(gs)
            cell = "<br>".join(
                (f'<a href="https://claude.ai/artifact/{x["id"]}" target="_blank" rel="noopener">{html.escape(x["n"])}</a>'
                 if x["id"] else html.escape(x["n"])) for x in gs)
            tick = '<span class="pill-ok">✓ Đã làm</span>' if gs else ""
            rows.append(f'<tr class="{"" if gs else "empty"}"><td class="k">{html.escape(mon)}</td>'
                        f'<td>{lab(t)}</td><td class="g">{cell}</td><td>{tick}</td></tr>')
    return n, tot, "\n".join(rows)


bn, bt, brow = tbl(BIT)
last = max(r["sort"] for k in ("bit", "bool") for r in J[k])
NGAY = f"{int(last[8:10])}/{int(last[5:7])}/{last[:4]}"
on, ot, orow = tbl(BOOL)
TH = '<thead><tr><th>Môn</th><th>Tuần</th><th>Game</th><th>Đã làm</th></tr></thead>'
CSS = """
:root{--bg:#f6effc;--panel:#fff;--panel2:#fbf6ff;--ink:#2a1840;--muted:#6b5a85;--line:#d8c8ee;--pink:#d81b84;--lilac:#7a4fd0;--ok:#1f8a6e;--gap:#fff4e0}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#150b22;--panel:#1f1230;--panel2:#2a1a3d;--ink:#f6ecff;--muted:#c9b8e6;--line:#4a3366;--pink:#ff3fa4;--lilac:#b98cff;--ok:#5eead4;--gap:#2e2210;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#150b22;--panel:#1f1230;--panel2:#2a1a3d;--ink:#f6ecff;--muted:#c9b8e6;--line:#4a3366;--pink:#ff3fa4;--lilac:#b98cff;--ok:#5eead4;--gap:#2e2210;color-scheme:dark}
*{box-sizing:border-box}
body{background:var(--bg);color:var(--ink);font:15px/1.5 'Be Vietnam Pro','Segoe UI',system-ui,sans-serif;margin:0;padding:20px max(16px,env(safe-area-inset-right)) 56px max(16px,env(safe-area-inset-left))}
.wrap{max-width:900px;margin:0 auto;display:flex;flex-direction:column;gap:16px}
h1{font:700 30px/1.1 'Baloo 2',sans-serif;margin:0;background:linear-gradient(90deg,var(--pink),var(--lilac));-webkit-background-clip:text;background-clip:text;color:transparent}
h2{font:700 22px 'Baloo 2',sans-serif;margin:0 0 6px;color:var(--pink)}
.sub,.note{color:var(--muted);font-size:13.5px;margin:4px 0 0}
.card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:16px 18px;min-width:0}
.tabs{display:flex;gap:8px;flex-wrap:wrap}
.tabs button{font:inherit;font-weight:600;border-radius:999px;border:2px solid var(--line);background:var(--panel2);color:var(--muted);padding:5px 16px;cursor:pointer}
.tabs button[aria-pressed=true]{border-color:var(--pink);color:var(--pink)}
button:focus-visible,a:focus-visible{outline:2px solid var(--pink);outline-offset:2px}
.tw{overflow-x:auto} table{border-collapse:collapse;width:100%;min-width:560px;font-size:14px}
th,td{border-bottom:1px solid var(--line);padding:7px 10px;text-align:left;vertical-align:top}
th{font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}
td.k{font:700 14px 'Baloo 2',sans-serif;white-space:nowrap} td.g a{color:var(--lilac);font-weight:600}
tr.empty td{background:var(--gap)}
.pill-ok{color:var(--ok);border:1px solid var(--ok);border-radius:999px;padding:1px 10px;font-size:12px;font-weight:600;white-space:nowrap}
.hide-done tbody tr:not(.empty){display:none}
.sum{margin:0 0 8px} .sum b{font:700 22px 'Baloo 2',sans-serif;color:var(--pink)}
"""
JS = """
var b=document.getElementById('tb'),l=document.getElementById('tl'),f=document.getElementById('ff'),sb=document.getElementById('sb'),sl=document.getElementById('sl');
function show(x){sb.hidden=x;sl.hidden=!x;b.setAttribute('aria-pressed',String(!x));l.setAttribute('aria-pressed',String(x))}
b.onclick=function(){show(false)};l.onclick=function(){show(true)};
f.onclick=function(){var p=f.getAttribute('aria-pressed')!=='true';f.setAttribute('aria-pressed',String(p));[sb,sl].forEach(function(s){s.classList.toggle('hide-done',p)})};
"""
doc = f"""<title>Bản Đồ Game Bit Bool</title>
<meta name="claude:search" content="Bảng tra game ôn tập của hai học sinh lớp 5 và lớp 2, xếp theo môn và tuần học. Mỗi ô có tên game bấm được và dấu đã làm, ô nền vàng là tuần chưa có game. Có nút đổi học sinh và nút chỉ hiện ô còn trống. Dạng danh mục, lịch game theo tuần, nền tím nhạt.">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700&family=Be+Vietnam+Pro:wght@400;500;600&display=swap">
<style>{CSS}</style>
<div class="wrap">
<header><h1>Bản Đồ Game Bit và Bool</h1><p class="sub">Môn × tuần. Ô có tên game và dấu ✓ là đã làm. Ô nền vàng, để trống tên game, là tuần chưa có game để Duyên bổ sung. T1 = 7/9/2026. Cập nhật {NGAY} (ngày game mới nhất).</p></header>
<div class="tabs"><button id="tb" aria-pressed="true">Bit</button><button id="tl" aria-pressed="false">Bool</button><button id="ff" aria-pressed="false">Chỉ hiện ô còn trống</button></div>
<section class="card" id="sb"><h2>Bit (5CI8)</h2><p class="sum"><b>{bn}</b> / {bt} ô đã có game</p><div class="tw"><table>{TH}<tbody>{brow}</tbody></table></div></section>
<section class="card" id="sl" hidden><h2>Bool (2CI3)</h2><p class="sum"><b>{on}</b> / {ot} ô đã có game</p><div class="tw"><table>{TH}<tbody>{orow}</tbody></table></div></section>
<p class="note">Ô trống gồm cả tuần chưa up dữ liệu lẫn tuần có dữ liệu mà chưa dựng game. Các tuần T1–T5 chưa kiểm với Drive.</p>
</div>
<script>{JS}</script>
"""
import sys
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(H, "ma-tran-game-bit-bool.html")  # check-vault.py truyền file tạm
io.open(OUT, "w", encoding="utf8", newline="").write(doc)
print("bit", bn, bt, "bool", on, ot)
