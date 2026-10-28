"""Tạo publish.html (không có doctype/html/head/body, theo hợp đồng của công cụ Artifact) từ index.html.
Chạy:  python -I build-publish.py   (trong thư mục này). Publish kèm files: data-van-nn.js và ../bit-game-kit.js."""
import re, pathlib
d = pathlib.Path(__file__).parent
s = (d / "index.html").read_text(encoding="utf-8")
s = s.replace("<!doctype html>\n", "").replace('<html lang="vi">\n', "")
s = s.replace("<head>\n", "").replace('<meta charset="utf-8">\n', "")
s = s.replace('<meta name="viewport" content="width=device-width, initial-scale=1">\n', "")
s = s.replace("</head>\n<body>\n", "").replace("</body>\n</html>\n", "")
s = s.replace("<style>\n:root{", "<style>\n:root{color-scheme:dark;", 1)
s = s.replace("<title>Phòng Thi Văn</title>", "<title>Phòng Thi Văn</title>", 1)
top = s[:300]; assert "<body" not in top and "<head" not in top and "<html" not in top and not s.rstrip().endswith("</html>")
(d / "publish.html").write_text(s, encoding="utf-8")
print("publish.html", len(s))
