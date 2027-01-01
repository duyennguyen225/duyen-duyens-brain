# Đề thử tiếng Anh 45 phút (câu tự soạn theo điểm yếu). Chạy: python3 -I de-anh.py  -> de.html, dap-an.html; in PDF bằng in-pdf.js
import pathlib
import sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kho import kho, doan
K = kho()
# chỉ chọn MÃ câu; nội dung và đáp án nằm ở wiki/khai-niem/bit-anh-*.md
def mcq(ids): return [(K[i]["q"].replace("[Đoạn Ninh Binh] ", ""), K[i]["o"], K[i]["c"], K[i]["why"]) for i in ids]
P1 = mcq(['ANH-KH-011', 'ANH-KH-012', 'ANH-KH-013', 'ANH-KH-014'])
P2 = mcq(['ANH-CU-007', 'ANH-CU-008', 'ANH-DT-001', 'ANH-DT-002', 'ANH-QK-012', 'ANH-QK-013', 'ANH-GV-025', 'ANH-GV-026', 'ANH-GV-027', 'ANH-TV-119', 'ANH-TV-120', 'ANH-TV-121', 'ANH-KH-015', 'ANH-BD-052', 'ANH-BD-053', 'ANH-GV-028'])
P3 = [(o, a, w) for q, o, a, w in mcq(['ANH-GV-029', 'ANH-QK-014', 'ANH-KH-016', 'ANH-GV-030', 'ANH-BD-054', 'ANH-CU-009'])]
CLOZE = doan("ĐOẠN NINH BINH")
W = [(*K[i]["q"].split("\n→ "), K[i]["accept"][0]) for i in ['ANH-VL-066', 'ANH-BD-055', 'ANH-TT-004', 'ANH-CU-010', 'ANH-BD-056', 'ANH-VL-067', 'ANH-TT-005', 'ANH-VL-068']]
PARA="Write a short paragraph (60-80 words) about a trip you will never forget. Use the past simple and the past continuous at least once each."
CSS="""<meta charset="utf-8"><style>@page{size:A4;margin:14mm 15mm}body{font:12pt/1.45 'DejaVu Serif',serif;color:#111}h1{font-size:15pt;text-align:center;margin:0}
.sub{text-align:center;font-size:10pt;color:#444;margin:4px 0 8px}h2{font-size:12pt;margin:12px 0 6px;border-bottom:1px solid #999}
.q{margin:0 0 7px;break-inside:avoid}.o{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:4px;padding-left:18px}.l{border-bottom:1px dotted #666;height:24px}
table{width:100%;border-collapse:collapse;font-size:10.5pt}td,th{border:1px solid #888;padding:3px 6px;text-align:left}tr{break-inside:avoid}</style>"""
L="ABCD"
def mc(n,q,o): return f'<div class="q"><b>{n}.</b> {q}<div class="o">'+"".join(f"<span>{L[i]}. {x}</span>" for i,x in enumerate(o))+"</div></div>"
h=CSS+'<h1>ENGLISH PRACTICE TEST 1</h1><div class="sub">Time: 45 minutes · 34 questions and 1 short paragraph · 10 points</div><p>Name: ........................  Date: ..........  Score: ..........  Time used: ..........</p>'
n=0
h+="<h2>Part 1. Pronunciation and stress (1 point)</h2>"
for q,o,a,w in P1: n+=1;h+=mc(n,q,o)
h+="<h2>Part 2. Choose the correct answer (4 points)</h2>"
for q,o,a,w in P2: n+=1;h+=mc(n,q,o)
h+=f"<h2>Part 3. Read and choose (1.5 points)</h2><p>{CLOZE}</p>"
for i,(o,a,w) in enumerate(P3): n+=1;h+=mc(n,f"Gap ({i+1})",o)
h+="<h2>Part 4. Rewrite without changing the meaning (2.5 points)</h2>"
for q,s,a in W: n+=1;h+=f'<div class="q"><b>{n}.</b> {q}<br>→ {s}</div>'
h+=f"<h2>Part 5. Writing (1 point)</h2><p>{PARA}</p>"+'<div class="l"></div>'*7
pathlib.Path("de.html").write_text(h)
k=CSS+'<h1>ĐÁP ÁN VÀ CÁCH CHẤM: ENGLISH PRACTICE TEST 1</h1><div class="sub">Đề do Claude tự soạn, không phải đề của trung tâm hay của trường. Bố mẹ xem lại trước khi chữa.</div>'
k+="<p>Điểm mỗi câu: Phần 1: 0,25 · Phần 2: 0,25 · Phần 3: 0,25 · Phần 4: 0,3 (câu 34: 0,4) · Đoạn văn: 1 (đủ ý 0,5, đúng thì 0,3, đúng chính tả 0,2).</p>"
k+="<table><tr><th>Câu</th><th>Đáp án</th><th>Vì sao</th></tr>";n=0
for q,o,a,w in P1+P2: n+=1;k+=f"<tr><td>{n}</td><td>{L[a]}. {o[a]}</td><td>{w}</td></tr>"
for o,a,w in P3: n+=1;k+=f"<tr><td>{n}</td><td>{L[a]}. {o[a]}</td><td>{w}</td></tr>"
for q,s,a in W: n+=1;k+=f"<tr><td>{n}</td><td colspan=2>{a}</td></tr>"
k+="</table><h2>Sau khi chấm, ghi vào đây</h2><p>Điểm: ..... /10 · Số lỗi đáng tiếc (biết mà sai): ..... · Thời gian làm: ..... phút · Dạng sai nhiều nhất: ........................</p>"
pathlib.Path("dap-an.html").write_text(k)
print(n)
