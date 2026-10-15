import re, json, io
B = r"D:/Sieu Thi VW Online/DUYEN'S BRAIN/wiki/khai-niem/"
def rd(n): return io.open(B+n, encoding="utf-8").read()
def clean(s):
    s = re.sub(r"\*\*|`", "", s)
    s = re.sub(r"\[\[([^\]]+)\]\]", r"\1", s)
    return s.strip()
cards = {}
subj = {"A": "anh", "V": "van", "M": "toan"}
files = ["bit-dgnl-anh-phan-tich-va-kho-cau-hoi.md", "bit-dgnl-van-tieu-chi-va-kho-cau-hoi.md", "bit-dgnl-toan-tieu-chi-va-kho-cau-hoi.md"]
for f in files:
    for line in rd(f).splitlines():
        m = re.match(r"^\|\s*([AVM]\d+)\s*\|(.+)\|(.+)\|\s*$", line)
        if m:
            cards[m.group(1)] = dict(id=m.group(1), subject=subj[m.group(1)[0]], front=clean(m.group(2)), back=clean(m.group(3)))
v = rd(files[1])
m = re.search(r"V14 — \*([^*]+)\*\s*→\s*(.+)", v)
cards["V14"] = dict(id="V14", subject="van", front=clean(m.group(1)), back=clean(m.group(2)).rstrip("."))
def key(i): return ("AVM".index(i[0]), int(i[1:]))
def expand(a, b):
    return ["%s%d" % (a[0], n) for n in range(int(a[1:]), int(b[1:]) + 1)]
focus = rd("bit-dgnl-focus-3-mon-va-ke-hoach-thi-thu.md")
sec = focus.split("## 9.")[1].split("## 10.")[0]
slots = []
for line in sec.splitlines():
    m = re.match(r"^\|\s*\*\*(.+?)\*\*\s*\|(.+)\|\s*$", line)
    if not m: continue
    name = m.group(1).replace("🌙", "tối").replace("⏰", "sáng")
    name = re.sub(r"\s+", " ", name).strip()
    name = re.sub(r"\s+(\d+h)", r" \1", name)
    cell = clean(m.group(2))
    ids = []; notes = []
    for part in cell.split("·"):
        part = part.strip()
        mm = re.match(r"^([AVM]\d+)(?:-([AVM]\d+))?\b\s*(.*)$", part)
        if mm:
            a, b = mm.group(1), mm.group(2) or mm.group(1)
            ids += expand(a, b)
            if mm.group(3): notes.append(mm.group(3))
        else:
            # text with possibly embedded refs like "M10-M12 + A11"
            refs = re.findall(r"([AVM]\d+)(?:-([AVM]\d+))?", part)
            for a, b in refs: ids += expand(a, b or a)
            notes.append(part)
    seen = []; [seen.append(i) for i in ids if i not in seen]
    s = dict(id="s%d" % (len(slots) + 1), name=name, cards=seen)
    if notes: s["note"] = " · ".join(notes) if len(seen) == 0 or any(not re.match(r"^[AVM]\d", n) for n in notes) else " · ".join(notes)
    slots.append(s)
for s in slots:
    for c in s["cards"]: assert c in cards, c
allc = sorted(cards, key=key)
slots.append(dict(id="all", name="Tất cả thẻ Anh/Văn/Toán", cards=allc))
out = dict(cards=[cards[i] for i in allc], slots=slots)
js = "// Tự sinh bằng extract_memo.py từ các bảng wiki (không gõ tay).\nwindow.DGS_DATA = window.DGS_DATA || {};\nwindow.DGS_DATA.memo = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n"
io.open("data-memo.js", "w", encoding="utf-8").write(js)
print(len(cards), "cards")
for s in slots: print(s["id"], s["name"], s["cards"], s.get("note"))
