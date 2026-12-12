import json, html
rows = json.load(open("awards.json", encoding="utf-8"))
E = html.escape
journey = [("2023","var(--red)","First Karate medals · Book Buzz English Festival · Excellent Student"),
 ("2024","var(--purple)","3rd in Asia, MYC Music Composition · Gold, Yama Sport Karate Cup · Oxbridge Summer Camp"),
 ("2025","var(--gold)","Silver &amp; bronze, Hai Duong Karate open · Creative Star, summer camp · TIMO Bronze"),
 ("2026","var(--blue)","TOEFL Primary B1 · KET · Top of brown-belt exam · Robot Challenge 1st · PET B1 · Food Hero")]
J = "".join(f'<div class="card c" style="--c:{c};padding:5mm 4mm;display:flex;gap:4mm;align-items:center"><div class="disp" style="flex:none;width:20mm;font-size:15pt;color:var(--navy)">{y}</div><div style="font-size:9.5pt;line-height:1.45">{t}</div></div>' for y,c,t in journey)
kar = {}
for r in rows:
    if r["danh_muc"].startswith("6") and "Karate" in r["ten"] and "Huy chương" in r["thanh_tich"]:
        y = r["ngay"][-4:]; kar.setdefault(y, []).append(r)
cls = {"Vàng":"au","Bạc":"ag","Đồng":"cu"}
def comp(t):
    for k,v in [("Hoài Đức","Hoai Duc open"),("Yama Sport mở rộng lần VII","Yama Sport Cup VII"),("Yama Sport mở rộng lần VI","Yama Sport Cup VI"),("Hải Dương","Hai Duong city open"),("Hàng Hải","Vietnam Maritime Univ. open"),("Hanoisme","Hanoisme Cup"),("Thạch Thất","Thach That open")]:
        if k in t: return v
    return t
K = ""
for y in sorted(kar, reverse=True):
    ms = "".join(f'<span class="medal {cls[k]}"></span>' for r in kar[y] for k in cls if k in r["thanh_tich"])
    cs = ", ".join(dict.fromkeys(comp(r["ten"]) for r in kar[y]))
    K += f"<tr><td><b>{y}</b></td><td>{ms}</td><td class='cap' style='margin:0'>{cs}</td></tr>"
EN = {"1. Chứng chỉ tiếng Anh quốc tế":"English certificates","2. Học tập":"Learning","3. Toán & STEM":"Maths & STEM","4. Ngôn ngữ, đọc & biểu diễn":"Language, reading & performance","5. Nghệ thuật & sáng tạo":"Arts & creativity","6. Thể thao":"Sport","7. Cộng đồng & phẩm chất":"Community & character"}
I = ""; cur = None
for i, r in enumerate(rows, 1):
    if r["danh_muc"] != cur:
        cur = r["danh_muc"]; I += f'<tr class="cat"><td colspan="4">{E(EN[cur])} · {E(cur[3:])}</td></tr>'
    t = r["ten"].replace(" (viết tay)", "")
    I += f"<tr><td>{i}</td><td><b>{E(r['thanh_tich'].replace(' (viết tay, cần xác nhận)',''))}</b></td><td>{E(t)}</td><td>{E(r['ngay'])}</td></tr>"
cut = I.index('<tr class="cat"><td colspan="4">Sport')
s = open("site/template.html", encoding="utf-8").read().replace("${JOURNEY}", J).replace("${KARATE}", K).replace("${INDEX1}", I[:cut]).replace("${INDEX2}", I[cut:])
open("site/index.html", "w", encoding="utf-8").write(s)
print("ok", len(s))
