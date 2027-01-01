# Sinh data-va.js cho game "Phòng Vá": câu Bit làm SAI ở lượt mới nhất của Đấu Trường 5 Ngày + 15 câu bị động/nhờ-sai khiến mới.
# Câu cũ lấy nguyên từ ../bit-english-on5buoi/data-en5.js (không gõ lại đáp án). Chạy: python3 -I gen.py
import json, subprocess, pathlib
here = pathlib.Path(__file__).resolve().parent
src = here.parent / "bit-english-on5buoi" / "data-en5.js"
data = json.loads(subprocess.check_output(["node", "-e",
    "const s=require('fs').readFileSync(process.argv[1],'utf8');const d=new Function(s+';return {GEMS,CHANGS}')();process.stdout.write(JSON.stringify(d))", str(src)]))
old = {c["id"]: c["items"] for c in data["CHANGS"]}
WRONG = {"b1": [4,7,22,25,26,27,28,29], "b2": [4,6,20,38,40,41,44,49,51,56,63,66,69,70],
         "b3": [9,21,37,46], "b4": [1,7,8,13,14,26,29], "b5": [13,15,18]}   # b5 câu 34 trùng b2 câu 69
def take(ch, n):
    it = dict(old[ch][n-1]); assert it["n"] == n
    for k in ("n", "id"): it.pop(k)
    return it
def F(q, accept, why):
    return dict(k="fill", g="canthan", max=1, src="own", q=q, accept=accept, why=why, ref="Câu mới · bị động, nhờ/sai khiến",
                hint="Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____")
NEW = [
 F("Someone waters these flowers every morning.\n→ These flowers ____ every morning.", ["are watered"], "hiện tại đơn, chủ ngữ số nhiều: are + V3"),
 F("A thief broke the window last night.\n→ The window ____ last night.", ["was broken", "was broken by a thief"], "quá khứ đơn: was + V3"),
 F("They have painted our classroom.\n→ Our classroom ____.", ["has been painted"], "hiện tại hoàn thành: has been + V3"),
 F("People will build a new library next year.\n→ A new library ____ next year.", ["will be built"], "tương lai đơn: will be + V3"),
 F("The students are cleaning the yard now.\n→ The yard ____ now.", ["is being cleaned", "is being cleaned by the students"], "hiện tại tiếp diễn: is being + V3"),
 F("You must finish this homework today.\n→ This homework ____ today.", ["must be finished"], "động từ khuyết thiếu: must be + V3"),
 F("My mum was cooking dinner when I came home.\n→ Dinner ____ when I came home.", ["was being cooked", "was being cooked by my mum"], "quá khứ tiếp diễn: was being + V3"),
 F("Someone had eaten the cake before the party started.\n→ The cake ____ before the party started.", ["had been eaten"], "quá khứ hoàn thành: had been + V3"),
 F("A tailor makes my uniform. (have)\n→ I ____.", ["have my uniform made", "have my uniform made by a tailor"], "have + vật + V3"),
 F("A dentist checked her teeth yesterday. (have)\n→ She ____ yesterday.", ["had her teeth checked", "had her teeth checked by a dentist"], "had + vật + V3 (quá khứ)"),
 F("I will ask a man to repair the fridge. (have)\n→ I will have a man ____.", ["repair the fridge"], "have + người + V nguyên mẫu"),
 F("Dad asked my brother to wash the car. (get)\n→ Dad got my brother ____.", ["to wash the car"], "get + người + to V"),
 F("Someone is going to deliver the parcel to us. (get)\n→ We are going to get the parcel ____.", ["delivered", "delivered to us"], "get + vật + V3"),
 F("A photographer is taking our class photo. (have)\n→ We ____.", ["are having our class photo taken", "are having our class photo taken by a photographer"], "are having + vật + V3"),
 F("They don't allow children to use mobile phones here.\n→ Children ____ to use mobile phones here.", ["are not allowed", "aren't allowed"], "be (not) allowed to V"),
]
def chang(i, name, short, color, icon, blurb, parts, mins=None):
    c = dict(id=i, name=name, short=short, date="Vá lỗi · 45 phút làm, 15 phút chữa", color=color, icon=icon, blurb=blurb,
             parts=[dict(name=n, items=its) for n, its in parts])
    if mins: c["mins"] = mins
    return c
# Đáp án nhiễu cùng loại từ với đáp án (bản cũ trộn tính từ với danh từ, dễ đoán)
OPTS = {"canvas": ["generator", "exhibition", "canvas", "innovation"], "germ": ["germ", "hail", "crater", "debris"],
        "convey": ["convey", "imitate", "interrupt", "ignore"], "tragedy": ["alibi", "mime", "acrobatics", "tragedy"],
        "mime": ["puppeteer", "mime", "tragedy", "bandit"], "elaborate": ["elaborate", "disorganized", "resistant", "shattered"],
        "attic": ["funnel", "attic", "crater", "canvas"]}
def fix(it):
    if it["k"] == "mc" and it["ref"].startswith("Phiếu Day 23 · Unit"):
        a = it["o"][it["c"]]; it["o"] = OPTS[a]; it["c"] = OPTS[a].index(a)
    if it.get("accept") == ["have played"]: it["accept"] = ["have played", "have ever played"]
    return it
def old_items(ch): return [fix(take(ch, n)) for n in WRONG[ch]]
CHANGS = [
 chang("v1", "Phòng 1 — Bị động, nhờ và sai khiến", "Phòng 1", "#41d99b", "book", "Làm lại 8 câu đã sai, rồi 15 câu mới cùng dạng.",
       [("Câu đã sai", old_items("b1")), ("15 câu mới", NEW)]),
 chang("v2", "Phòng 2 — Từ vựng", "Phòng 2", "#f5c542", "clock", "14 từ còn quên.", [("Từ đã sai", old_items("b2"))]),
 chang("v3", "Phòng 3 — Ngữ pháp và đề Day 22", "Phòng 3", "#3fa7f5", "compass", "Các câu ngữ pháp, đọc hiểu và viết đoạn còn sai.",
       [("Ngữ pháp", old_items("b3")), ("Đề Day 22", old_items("b4")), ("Viết câu, viết đoạn", old_items("b5"))]),
]
ids = set()
js = "// Sinh bởi gen.py, đừng sửa tay.\nconst GEMS=" + json.dumps(data["GEMS"], ensure_ascii=False) + ";\nconst CHANGS=" + json.dumps(CHANGS, ensure_ascii=False) + ";\n"
js += "CHANGS.forEach(ch=>{ch.items=[];ch.sections=[];ch.parts.forEach(p=>{const a=ch.items.length;p.items.forEach(it=>ch.items.push(it));ch.sections.push([p.name,a,ch.items.length]);});ch.items.forEach((it,i)=>{it.n=i+1;it.id=ch.id+'-'+(i+1);});});\n"
(here / "data-va.js").write_text(js, encoding="utf-8")
print([sum(len(p["items"]) for p in c["parts"]) for c in CHANGS])
