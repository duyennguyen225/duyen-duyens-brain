# -*- coding: utf-8 -*-
# Sinh data-hoidap.js (window.DGS_DATA.hoidap) cho khung "Hoi dap lam sau" tu 2 trang wiki + data de co san.
# Chay: PYTHONIOENCODING=utf-8 python extract_hoidap.py   (chi DOC nguon, chi GHI data-hoidap.js)
import re, json, io, subprocess, os
HERE = os.path.dirname(os.path.abspath(__file__))
B = r"D:/Sieu Thi VW Online/DUYEN'S BRAIN/wiki/khai-niem/"
def rd(n): return io.open(B + n, encoding="utf-8").read()
def clean(s):
    s = re.sub(r"\*\*|`", "", s)
    s = re.sub(r"\[\[([^\]]+)\]\]", r"\1", s)
    return s.strip()

groups, cards = [], []
def add_group(subject, num, name, words):
    gid = "%s-%s" % (subject, num)
    groups.append(dict(id=gid, subject=subject, name=name, words=words))
    return gid
def add_card(subject, gid, q):
    star = q.startswith("\u2605")
    q = clean(q.lstrip("\u2605").strip())
    n = sum(1 for c in cards if c["groupId"] == gid) + 1
    cards.append(dict(id="%s-%d" % (gid, n), subject=subject, groupId=gid, q=q, star=star))

# ---- 1. Anh: muc "## D." toi truoc "**Thi qua khu**"
anh = rd("bit-dgnl-anh-phan-tich-va-kho-cau-hoi.md")
d = anh.split("## D. ")[1].split("**Th\u00ec qu\u00e1 kh\u1ee9**")[0]
cur = None
for line in d.splitlines():
    m = re.match(r"^\*\*(\d+)\.\s+(.+?)\*\*", line)
    if m:
        name = re.sub(r"\s*\(b\u1ed5 sung.*$", "", m.group(2)).strip()
        cur = add_group("anh", m.group(1), clean(name), "")
        continue
    if cur is None: continue
    if line.startswith("- *Keywords*:"):
        groups[-1]["words"] = clean(line.split(":", 1)[1]); continue
    if line.startswith("- "):
        add_card("anh", cur, line[2:])

# ---- noi vong
sec = anh.split('### 3. Ba c\u00e2u "n\u1ed1i v\u00f2ng"')[1].split("### 4.")[0]
noi = []
for line in sec.splitlines():
    if re.match(r"^\d\.", line):
        vi = re.search(r"\u201c([^\u201d]+)\u201d|\"([^\"]+)\"", line)
        en = re.search(r"\*([^*]+)\*\s*$", line)
        noi.append(dict(vi=(vi.group(1) or vi.group(2)), en=en.group(1)))
assert len(noi) == 3, noi

# ---- 2. Van: muc "## 4." toi truoc "**4 de"
van = rd("bit-dgnl-van-tieu-chi-va-kho-cau-hoi.md")
v = van.split("## 4. ")[1].split("**4 \u0111\u1ec1")[0]
cur = None
for line in v.splitlines():
    m = re.match(r"^\*\*(\d+)\.\s+(.+?)\*\*(.*)$", line)
    if m:
        num, name, rest = m.group(1), m.group(2), m.group(3)
        if rest.strip().startswith("\u2014"):   # nhom 1-7: 1 dong
            body = rest.strip()[1:].strip()
            qs, words = body.rsplit("\u2014 *T\u1eeb*:", 1)
            gid = add_group("van", num, clean(name), clean(words))
            for q in qs.split(" \u00b7 "):
                if q.strip(): add_card("van", gid, q.strip())
            cur = None
        else:
            name = re.split(r"\s+\u2014\s+", name)[0] if False else name
            name = re.sub(r"\s*\(b\u1ed5 sung.*$", "", name).strip()
            cur = add_group("van", num, clean(name), "")
        continue
    if cur is None: continue
    if line.startswith("- *T\u1eeb*:"):
        groups[-1]["words"] = clean(line.split(":", 1)[1]); continue
    if line.startswith("- "):
        add_card("van", cur, line[2:])

# ---- 3. Mo rong bai viet: node doc 3 file data
js = r"""
global.window=global;
const fs=require('fs'),vm=require('vm');
['data-anh.js','data-van.js','data-leader.js'].forEach(f=>vm.runInThisContext(fs.readFileSync(f,'utf8'),{filename:f}));
const out=[];
Object.keys(DGS_DATA).forEach(k=>{
  const subj=k.indexOf('anh')===0?'anh':k.indexOf('van')===0?'van':null; if(!subj) return;
  const d=DGS_DATA[k]; const des=Array.isArray(d)?d:(d&&d.des)||[];
  des.forEach(de=>(de.sections||[]).forEach(s=>(s.items||[]).forEach(it=>{
    if(it.type==='write'&&(it.lines||0)>=5&&!it.answer) out.push({deId:de.id,deName:de.name,subject:subj,q:it.q});
  })));
});
console.log(JSON.stringify(out));
"""
res = subprocess.run(["node", "-e", js], cwd=HERE, capture_output=True, check=True)
mr = json.loads(res.stdout.decode("utf-8"))
moRong = [dict(id="mr-%d" % (i + 1), deId=x["deId"], deName=x["deName"], subject=x["subject"], q=x["q"]) for i, x in enumerate(mr)]

data = dict(noiVong=noi, groups=groups, cards=cards, moRong=moRong)
out = "// Sinh tu extract_hoidap.py - KHONG sua tay. Nguon: wiki bit-dgnl-anh/van ... va data-anh/van/leader.js\nwindow.DGS_DATA = window.DGS_DATA || {};\nwindow.DGS_DATA.hoidap = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n"
io.open(os.path.join(HERE, "data-hoidap.js"), "w", encoding="utf-8", newline="\n").write(out)

print("nhom:", len(groups), "| cau:", len(cards), "| mo rong:", len(moRong))
for s in ("anh", "van"):
    cs = [c for c in cards if c["subject"] == s]
    print(s, "nhom", len([g for g in groups if g["subject"] == s]), "cau", len(cs), "sao", len([c for c in cs if c["star"]]))
print("tong sao:", len([c for c in cards if c["star"]]))
for g in groups:
    cs = [c for c in cards if c["groupId"] == g["id"]]
    print(" ", g["id"], g["name"], len(cs), "sao", sum(c["star"] for c in cs), "| tu:", g["words"][:30])
