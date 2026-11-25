"""Sinh từng game từ engine.html + common-data.js + games/<id>/data.js.
Chạy:  python -I build-games.py   (trong thư mục này; chạy make-engine.py trước nếu đổi khung)
Mỗi game → games/<id>/index.html (chạy thử cục bộ), games/<id>/publish.html (không doctype/head/body — hợp đồng Artifact).
Publish kèm files: common-data.js, data.js (games/<id>/), ../bit-game-kit.js (đặt cùng cấp với trang)."""
import pathlib, shutil

d = pathlib.Path(__file__).parent
GAMES = {
    "w9": dict(title="Mỏ Đá Thiên Thạch", ascii="MO DA THIEN THACH", key="bit.science.mastery.w9.v1",
               sub="Science lớp 5CI8 · Week 9 · Revision Unit 3 · Rocks, the rock cycle and soil · ôn chắc từng chặng"),
    "booklet": dict(title="Tàu Cẩm Nang Tinh Vân", ascii="TAU CAM NANG TINH VAN", key="bit.science.mastery.booklet.v1",
                    sub="Science lớp 5CI8 · Week 11 · First Term Test — Revision Booklet (8 phần) · ôn chắc từng chặng"),
    "reviewer": dict(title="Trạm Y Tế Vũ Trụ", ascii="TRAM Y TE VU TRU", key="bit.science.mastery.reviewer.v1",
                     sub="Science lớp 5CI8 · Week 11 · First Term Test Reviewer — Human Body System · ôn chắc từng chặng"),
}
eng = (d / "engine.html").read_text(encoding="utf-8")
for gid, m in GAMES.items():
    g = d / "games" / gid
    if not (g / "data.js").exists():
        print("skip", gid)
        continue
    s = eng.replace("__TITLE_ASCII__", m["ascii"]).replace("__TITLE__", m["title"]).replace("__KEY__", m["key"]).replace("__SUB__", m["sub"])
    assert "__" not in s.replace("__proto__", ""), "còn placeholder"
    (g / "index.html").write_text(s, encoding="utf-8")
    shutil.copyfile(d / "common-data.js", g / "common-data.js")
    shutil.copyfile(d.parent / "bit-game-kit.js", g / "bit-game-kit.js")
    p = s
    for a in ("<!doctype html>\n", '<html lang="vi">\n', "<head>\n", '<meta charset="utf-8">\n',
              '<meta name="viewport" content="width=device-width, initial-scale=1">\n', "</head>\n<body>\n", "</body>\n</html>\n"):
        assert a in p, a
        p = p.replace(a, "")
    assert p.startswith("<title>") and "<body" not in p[:400] and "<head" not in p[:400]
    (g / "publish.html").write_text(p, encoding="utf-8")
    print(gid, "index", len(s), "publish", len(p))
