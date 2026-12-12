import csv, json, re
ids = {}
d = json.load(open(r"C:/Users/LENOVO/.claude/projects/d--Sieu-Thi-VW-Online-DUYEN-S-BRAIN/9691a7c0-bbc5-4cbe-bcd5-eea4ab25913f/tool-results/mcp-claude_ai_Google_Drive-search_files-1797048067158-wgtxp3.txt", encoding="utf-8"))
for f in d["files"]: ids.setdefault(f["title"].split(".")[0].upper(), f["id"])
rows = [r for r in csv.DictReader(open("notes.tsv", encoding="utf-8"), delimiter="\t") if not r["nhom"].startswith("(")]
for r in rows: r["link"] = "https://drive.google.com/file/d/%s/view" % ids.get(r["img"], "")
old = [
 dict(img="", nhom="Chứng chỉ quốc tế", ten="Cambridge B1 Preliminary (PET) — R137 · W145 · L143 · S153", thanh_tich="Pass Grade C · 145 · CEFR B1", cap="Quốc tế", to_chuc="Cambridge University Press & Assessment", ngay="14/11/2026", link="https://drive.google.com/file/d/1vUGULUhijSybQcE0sQaRnZg-0mXbFojo/view"),
 dict(img="", nhom="Chứng chỉ quốc tế", ten="Cambridge A2 Key (KET) — R132 · W143 · L133 · S145", thanh_tich="Pass Grade B · 138 · CEFR A2", cap="Quốc tế", to_chuc="Cambridge University Press & Assessment", ngay="11/04/2026", link="https://drive.google.com/file/d/1q06sl_NHQAX1Ui7afxjj85xRXaIDDCQD/view"),
 dict(img="", nhom="Chứng chỉ quốc tế", ten="TOEFL Primary Step 2 — Reading & Listening", thanh_tich="113/115 cả 2 kỹ năng · CEFR B1 · 5/5 badges · Lexile 750L", cap="Quốc tế", to_chuc="ETS (IIG Việt Nam)", ngay="25/01/2026", link="https://drive.google.com/file/d/1aOcRKwcZoGY0NavHT0Dha2YqmSmCbcgn/view"),
 dict(img="", nhom="Toán", ten="IKMC 2025 — Kangaroo Math", thanh_tich="Top 20%", cap="Quốc tế", to_chuc="IKMC", ngay="2025", link="https://drive.google.com/file/d/1VyNsQ4AwIBNE7NY1_rovRM9MMDDL5GIl/view"),
 dict(img="", nhom="Nghệ thuật", ten="MYC Excellence in Music Composition — Sunbeams 2", thanh_tich="Third Place · Asia", cap="Châu Á", to_chuc="Music for Young Children (MYC)", ngay="2024", link="https://drive.google.com/file/d/1uO69bGxW9vqSdC-9352TKyOHn-c855g9/view"),
 dict(img="", nhom="Học tập", ten="Cambridge End-of-Year Report lớp 4 (English · Maths · Science)", thanh_tich="Điểm 9–10; GV: \"outstanding student\"", cap="Trường", to_chuc="TH Nguyễn Siêu × Cambridge", ngay="05/2026", link="https://drive.google.com/file/d/1Sid5mha7YbjGtIFMegUcIIgnKDCMf0Qu/view"),
 dict(img="", nhom="Cộng đồng", ten="Vẽ tranh Phòng chống Ma tuý (5CI8)", thanh_tich="Tác phẩm tham gia", cap="Trường", to_chuc="TH Nguyễn Siêu", ngay="28/09/2026", link=""),
 dict(img="", nhom="Ngôn ngữ & Biểu diễn", ten="Thử Thách Đọc Sách năm 2026 (bài viết TT 2, 3, 5)", thanh_tich="Hoàn thành", cap="Trường", to_chuc="TH Nguyễn Siêu", ngay="08/2026", link="https://docs.google.com/document/d/1gfRKbzUS80JMmbqRkqrTJhgI8QHwZxXAw1XN_4Pl0UE/edit"),
]
rows += old
CAT = {"Chứng chỉ quốc tế":"1. Chứng chỉ tiếng Anh quốc tế","Học tập":"2. Học tập","Toán":"3. Toán & STEM","STEM":"3. Toán & STEM",
 "Ngôn ngữ & Biểu diễn":"4. Ngôn ngữ, đọc & biểu diễn","Nghệ thuật":"5. Nghệ thuật & sáng tạo","Sáng tạo":"5. Nghệ thuật & sáng tạo","Trải nghiệm":"5. Nghệ thuật & sáng tạo",
 "Thể thao":"6. Thể thao","Cộng đồng":"7. Cộng đồng & phẩm chất"}
def ymd(s):
    m = re.findall(r"\d+", s); 
    y = [x for x in m if len(x)==4]; y = int(y[-1]) if y else 0
    mo = int(m[-2]) if len(m)>=2 and len(m[-2])<=2 and m[-1]==str(y) else 0
    return y*100+mo
def rank(t):
    t=t.lower()
    for i,k in enumerate(["nhất","first","vàng","thủ khoa","top 3%","bạc","third","ba","đồng","bronze","b1","a2","113","top 20","khuyến khích","học bổng","xuất sắc","9–10"]):
        if k in t: return i
    return 50
for r in rows:
    r["danh_muc"] = CAT[r["nhom"]]; r["_d"] = ymd(r["ngay"]); r["_r"] = rank(r["thanh_tich"])
rows.sort(key=lambda r:(r["danh_muc"], -r["_d"], r["_r"]))
json.dump(rows, open("awards.json","w",encoding="utf-8"), ensure_ascii=False, indent=1)
with open("awards.csv","w",encoding="utf-8",newline="") as f:
    w = csv.writer(f); w.writerow(["STT","Danh mục","Thành tích / Giải","Tên cuộc thi / hoạt động","Cấp","Đơn vị cấp","Ngày","Mã ảnh","Link file gốc (Drive)"])
    for i,r in enumerate(rows,1): w.writerow([i,r["danh_muc"],r["thanh_tich"],r["ten"],r["cap"],r["to_chuc"],r["ngay"],r["img"],r["link"]])
from collections import Counter
print(len(rows)); print(Counter(r["danh_muc"] for r in rows))
