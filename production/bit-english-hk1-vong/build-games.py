"""Tách bộ ôn HK1 thành 3 game riêng từ CÙNG một khung index.html + data (không nhân bản dữ liệu).
Chạy:  python -I build-games.py   (trong thư mục này)
Sinh games/<mã>/index.html (đầy đủ, để chạy thử/real-test) và games/<mã>/publish.html (không doctype/head/body, để Artifact).
Mỗi game: tên riêng, khoá localStorage riêng, chỉ giữ các chặng thuộc vùng (zone) của mình bằng 1 dòng lọc CHANGS."""
import pathlib

d = pathlib.Path(__file__).parent
src = (d / "index.html").read_text(encoding="utf-8")

GAMES = [
    dict(code="ngu-phap", zone="A", title="Pháp Sư Ngữ Pháp", key="bit.english.hk1.phapsu.v1",
         sub="Chinh phục 11 tầng tháp ngữ pháp HK1 · quá khứ đơn → past perfect → điều kiện 1-2-3 → wish"),
    dict(code="week8", zone="B", title="Boss Cuối Week 8", key="bit.english.hk1.boss8.v1",
         sub="Đánh bại BOSS: phiếu Week 8 (Ancient Rome & Egypt) của cô · đã đạt 46/50 — lần này lấy 50/50!"),
    dict(code="tu-vung", zone="C", title="Thợ Săn Từ Vựng", key="bit.english.hk1.tuvung.v1",
         sub="Săn 224 từ Unit 4–8 · danh sách thi HK1 · gõ đúng từng chữ"),
]
ZONES = {"A": "A · NGỮ PHÁP", "B": "B · PHIẾU WEEK 8", "C": "C · TỪ VỰNG"}

out_root = d / "games"
for g in GAMES:
    s = src
    for a, b in (("<title>Hành Trình Ngân Hà</title>", f"<title>{g['title']}</title>"),
                 ('"bit.english.hk1vong.v1"', f'"{g["key"]}"'),
                 ('<div class="title">Hành Trình Ngân Hà</div><div class="sub">English lớp 5CI8 · ôn HK1 Cambridge · ngữ pháp từng thì + phiếu Week 8 + từ vựng Unit 4–8</div>',
                  f'<div class="title">{g["title"]}</div><div class="sub">English 5CI8 · ôn HK1 · {g["sub"]}</div>'),
                 ('<script src="data-hk1.js"></script>',
                  '<script src="data-hk1.js"></script>\n<script>(function(){var Z="%s";var k=CHANGS.filter(function(c){return c.zone.charAt(0)===Z});CHANGS.length=0;k.forEach(function(c){CHANGS.push(c)})})();</script>' % g["zone"])):
        assert a in s, a[:60]
        s = s.replace(a, b)
    gd = out_root / g["code"]
    gd.mkdir(parents=True, exist_ok=True)
    (gd / "index.html").write_text(s, encoding="utf-8")
    p = s
    for a in ("<!doctype html>\n", '<html lang="vi">\n', "<head>\n", '<meta charset="utf-8">\n',
              '<meta name="viewport" content="width=device-width, initial-scale=1">\n', "</head>\n<body>\n", "</body>\n</html>\n"):
        assert a in p, a
        p = p.replace(a, "")
    assert p.startswith("<title>")
    (gd / "publish.html").write_text(p, encoding="utf-8")
    print(g["code"], len(p))
