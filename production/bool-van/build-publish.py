"""Tạo publish-<tên>.html (không có doctype/html/head/body, theo hợp đồng của công cụ Artifact) từ index.html cho từng game.
Chạy:  python -I build-publish.py   (trong thư mục này).
Publish mỗi game với files: {"data.js": data-xxx.js, "van-visuals.js", "van-core.js", "bit-game-kit.js": ../bit-game-kit.js, "bool-game-kit.css": ../bool-game-kit.css}."""
import pathlib, re
d = pathlib.Path(__file__).parent
src = (d / "index.html").read_text(encoding="utf-8")
for a in ("<!doctype html>\n", '<html lang="vi">\n', "<head>\n", '<meta charset="utf-8">\n',
          '<meta name="viewport" content="width=device-width, initial-scale=1">\n', "</head>\n<body>\n", "</body>\n</html>\n"):
    assert a in src, a
    src = src.replace(a, "")
for name in ("tuan67", "tuan89", "gk1"):
    title = re.search(r'title:\s*"([^"]+)"', (d / f"data-{name}.js").read_text(encoding="utf-8")).group(1)
    s = src.replace("@@TITLE@@", title)
    assert s.startswith("<title>") and "<body" not in s[:400] and "<head" not in s[:400]
    (d / f"publish-{name}.html").write_text(s, encoding="utf-8")
    print(name, len(s))
