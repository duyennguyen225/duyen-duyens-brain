# Đề thử tiếng Anh 45 phút (câu tự soạn theo điểm yếu). Chạy: python3 -I de-anh.py  -> de.html, dap-an.html; in PDF bằng in-pdf.js
import pathlib
P1=[("Which underlined part is pronounced differently?",["w<u>ea</u>ther","h<u>ea</u>vy","br<u>ea</u>th","cl<u>ea</u>n"],3,"clean /iː/, còn lại /e/"),
("Which underlined part is pronounced differently?",["look<u>ed</u>","want<u>ed</u>","need<u>ed</u>","start<u>ed</u>"],0,"looked /t/, còn lại /ɪd/"),
("Which word has a different stress pattern?",["pollute","travel","protect","arrive"],1,"travel nhấn âm 1, còn lại âm 2"),
("Which word has a different stress pattern?",["beautiful","wonderful","important","dangerous"],2,"important nhấn âm 2, còn lại âm 1")]
P2=[("I wish I ______ speak French as well as my sister.",["can","could","will","may"],1,"wish + quá khứ (điều trái hiện tại)"),
("She wishes she ______ harder for yesterday's test.",["studied","has studied","had studied","would study"],2,"wish + had V3 (tiếc quá khứ)"),
('"I love camping." - "______"',["So do I.","So am I.","Neither do I.","So I do."],0,"đồng tình câu khẳng định: So + trợ động từ + S"),
('"I haven\'t seen that film." - "______"',["So have I.","Neither have I.","Neither do I.","I haven't too."],1,"đồng tình câu phủ định: Neither + trợ động từ + S"),
("While Dad ______ the car, it started to rain.",["washed","was washing","is washing","has washed"],1,"quá khứ tiếp diễn bị việc khác xen vào"),
("At 8 p.m. last night, we ______ our homework.",["did","were doing","have done","do"],1,"một thời điểm cụ thể trong quá khứ"),
("My brother enjoys ______ model planes.",["make","to make","making","made"],2,"enjoy + V-ing"),
("They decided ______ the museum on Sunday.",["visiting","to visit","visit","visited"],1,"decide + to V"),
("Would you mind ______ the window?",["to open","open","opening","opened"],2,"mind + V-ing"),
("Please ______ attention to the teacher.",["do","make","pay","take"],2,"pay attention to"),
("We should ______ an effort to save water.",["make","do","have","give"],0,"make an effort"),
("You ______ a lot of mistakes when you're tired.",["do","make","get","take"],1,"make mistakes"),
("This is the first time I ______ sushi.",["eat","ate","have eaten","had eaten"],2,"This is the first time + hiện tại hoàn thành"),
("The new bridge ______ next year.",["will build","will be built","is building","builds"],1,"bị động tương lai"),
("She had her bike ______ yesterday.",["repair","to repair","repaired","repairing"],2,"have + vật + V3"),
("The teacher asked us ______ too much noise.",["not make","not to make","don't make","to not making"],1,"ask + người + (not) to V")]
CLOZE="Last summer, my family decided (1) ______ a trip to Ninh Binh. While we (2) ______ through the caves by boat, our guide told us many interesting stories. I had never seen such (3) ______ scenery before. My little sister enjoyed (4) ______ photos with her camera, which (5) ______ by my dad two days earlier. I wish we (6) ______ there longer."
P3=[(["take","to take","taking","took"],1,"decide + to V"),(["travel","are travelling","were travelling","have travelled"],2,"quá khứ tiếp diễn"),
(["beautiful","a beautiful","beautifully","beauty"],0,"such + tính từ + danh từ không đếm được"),(["take","to take","taking","took"],2,"enjoy + V-ing"),
(["had been repaired","was repairing","has repaired","repaired"],0,"bị động quá khứ hoàn thành"),(["stay","could stay","can stay","will stay"],1,"wish + could V")]
W=[("I started learning English five years ago.","I have ______________________________.","learned / learnt / been learning English for five years"),
("Somebody stole my bike last night.","My bike ______________________________.","was stolen last night"),
('"Where do you live?" he asked me.',"He asked me where ______________________________.","I lived (cũng nhận: I live)"),
("I'm sorry I don't have a dog.","I wish ______________________________.","I had a dog"),
("A man is painting our house. (have)","We ______________________________.","are having our house painted"),
("The test was so difficult that nobody could finish it.","It was such ______________________________.","a difficult test that nobody could finish it"),
('"Don\'t forget to lock the door," Mum said to me.',"Mum reminded me ______________________________.","to lock the door"),
("She can't swim and I can't either.","Neither ______________________________.","she nor I can swim")]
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
