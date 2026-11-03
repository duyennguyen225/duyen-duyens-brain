"""Tạo publish.html (không có doctype/html/head/body, theo hợp đồng của công cụ Artifact) từ index.html.
Chạy:  python -I build-publish.py   (trong thư mục này). Publish kèm files: data-math-w5-8.js, visuals-math.js và ../bit-game-kit.js (đặt cùng cấp với trang)."""
import pathlib
d = pathlib.Path(__file__).parent
s = (d / "index.html").read_text(encoding="utf-8")
for a in ("<!doctype html>\n", '<html lang="vi">\n', "<head>\n", '<meta charset="utf-8">\n',
          '<meta name="viewport" content="width=device-width, initial-scale=1">\n', "</head>\n<body>\n", "</body>\n</html>\n"):
    assert a in s, a
    s = s.replace(a, "")
assert s.startswith("<title>") and "<body" not in s[:400] and "<head" not in s[:400]
(d / "publish.html").write_text(s, encoding="utf-8")
print("publish.html", len(s))
