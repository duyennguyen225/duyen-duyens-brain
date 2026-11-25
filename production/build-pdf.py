"""Xuất một Artifact HTML (nguồn trong production/) thành PDF bằng Edge/Chrome headless.
Dùng: python build_pdf.py <file.html> <out.pdf>
Trang cần có @media print với @page (A4) như các file bool-*.html."""
import os, subprocess, sys, tempfile

src, out = sys.argv[1], sys.argv[2]
body = open(src, encoding="utf-8").read()
doc = '<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + body + '</body></html>'
tmpdir = tempfile.mkdtemp()
tmp = os.path.join(tmpdir, "page.html")
open(tmp, "w", encoding="utf-8").write(doc)
browsers = [r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe", r"C:\Program Files\Google\Chrome\Application\chrome.exe"]
exe = next(b for b in browsers if os.path.exists(b))
cmd = [exe, "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=10000",
       "--print-to-pdf=" + os.path.abspath(out), "file:///" + tmp.replace("\\", "/")]
r = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
print(r.returncode, os.path.getsize(out) if os.path.exists(out) else "no pdf", r.stderr[-300:])
