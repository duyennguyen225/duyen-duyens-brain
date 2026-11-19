"""Sinh data-vocab.js (VOCAB_UNITS) từ bảng Vocabulary Reviewer đã chép trong raw + nghĩa vault soạn cho từ chỉ có trong thông báo HK1.
Chạy:  python -I tools/build-vocab.py   (từ thư mục bit-english-hk1-vong)
Nguồn: raw/bit/2026-11-19-eng-5ci8-tuan8-va-on-hk1-drive-snapshot.md — các dòng `U4 | từ | nghĩa`."""
import json, math, pathlib, re

here = pathlib.Path(__file__).resolve().parent.parent
raw = (here.parent.parent / "raw" / "bit" / "2026-11-19-eng-5ci8-tuan8-va-on-hk1-drive-snapshot.md").read_text(encoding="utf-8")

# nghĩa do VAULT soạn cho từ có trong thông báo HK1 nhưng không có trong Reviewer (src = "vs")
OWN = {
    "U4": [
        ("fireworks", "Colourful lights and loud bangs in the sky, used for celebrations."),
        ("costumes", "Special clothes you wear to dress up or for a celebration."),
        ("a feast", "A big, special meal for many people."),
        ("decorations", "Things used to make a place look beautiful for a celebration."),
        ("lanterns", "Lights in paper or glass cases that people carry or hang up."),
        ("lights", "Lamps or small bulbs that make a place bright."),
        ("a gift", "Something you give to someone to show love or thanks."),
        ("paint", "To put colour on something with a brush."),
        ("parades", "Groups of people walking through the street together to celebrate."),
        ("symbols", "Pictures or signs that stand for an idea."),
        ("candle", "A stick of wax with a string in the middle that burns to give light."),
    ],
    "U5": [
        ("wrinkly", "Having lots of small folds or lines."),
        ("organ", "A part of the body that does a special job, such as the heart or brain."),
        ("speech", "The ability to talk, or the words you say."),
        ("emotions", "Feelings, such as happiness, anger, or fear."),
        ("accurate", "Correct and without mistakes."),
        ("brain stem", "The part of the brain that joins it to the spine and controls breathing and heartbeat."),
        ("cerebrum", "The biggest part of the brain, used for thinking, speech, and memory."),
        ("cerebellum", "The part at the back of the brain that helps with balance and movement."),
        ("digestion", "The way the body breaks down food."),
        ("blood circulation", "The movement of blood around the body."),
        ("balance", "The ability to stay steady without falling."),
        ("movement", "The act of moving."),
        ("coordination", "The way different parts of the body work together smoothly."),
        ("damage", "To harm something so that it does not work or look right."),
        ("protect", "To keep someone or something safe from harm."),
    ],
    "U7": [
        ("Egypt", "A country in north-east Africa where the pyramids are."),
        ("Egyptian", "Someone or something from Egypt."),
        ("Africa", "The continent where Egypt is."),
        ("River Nile", "The very long river that flows through Egypt."),
        ("pyramids", "Huge stone buildings with triangle sides, built as tombs in ancient Egypt."),
        ("tombs", "Places where dead people are buried, often made of stone."),
        ("Pharaohs", "The kings of ancient Egypt."),
        ("a mummy", "A dead body wrapped in cloth and kept for thousands of years."),
        ("a canopic jar", "A special jar used in ancient Egypt to hold organs of a mummy."),
        ("hieroglyphics", "Ancient Egyptian writing that uses pictures as symbols."),
        ("Roman numerals", "Numbers written with letters such as I, V, and X."),
        ("Roman baths", "Large buildings in ancient Rome where people washed and relaxed together."),
        ("a gladiator", "A fighter in ancient Rome who fought in an arena for shows."),
        ("aqueduct", "A bridge-like structure that carries water over long distances."),
        ("channels", "Long, narrow paths that carry water."),
        ("amphitheatre", "A large open building with rows of seats, used for shows and sports in ancient times."),
        ("entertainment", "Shows, games, or activities that people enjoy."),
        ("invent", "To make or think of something completely new."),
        ("create", "To make something new."),
        ("develop", "To grow or change into something bigger or better."),
        ("invention", "A new thing that someone has made or thought of."),
        ("creation", "Something that has been made."),
        ("development", "The process of growing or changing over time."),
        ("inventor", "A person who invents new things."),
        ("creator", "A person who makes something new."),
        ("developer", "A person who builds or improves something over time."),
        ("medicine", "Something you take to treat an illness."),
        ("scribes", "People in ancient times whose job was to write and copy texts."),
    ],
}
UNIT_NAME = {"U4": "Unit 4", "U5": "Unit 5", "U6": "Unit 6", "U7": "Unit 7", "U8": "Unit 8"}

rows = {}
for line in raw.splitlines():
    m = re.match(r"^(U[4-8]) \| (.+?) \| (.+)$", line)
    if m:
        rows.setdefault(m.group(1), []).append((m.group(2).strip(), m.group(3).strip()))


def variants(w):
    vs = [w]
    if "(" in w:
        vs.append(re.sub(r"\([^)]*\)\s*", "", w).strip())
        vs.append(w.replace("(", "").replace(")", ""))
    for v in list(vs):
        for art in ("a ", "an "):
            if v.lower().startswith(art):
                vs.append(v[len(art):])
        if "-" in v:
            vs.append(v.replace("-", " "))
            vs.append(v.replace("-", ""))
    if w == "Pharaohs":
        vs.append("Pharaoh")
    if w == "amphitheatre":
        vs.append("amphitheater")
    out = []
    for v in vs:
        if v and v not in out:
            out.append(v)
    return out


def key(w):
    k = re.sub(r"\([^)]*\)\s*", "", w).strip().lower()
    for art in ("a ", "an "):
        if k.startswith(art):
            k = k[len(art):]
    return k


NOTICE = set()
for line in (here / "tools" / "notice-words.txt").read_text(encoding="utf-8").splitlines():
    if re.match(r"^U\d: ", line):
        NOTICE.update(key(x) for x in line.split(": ", 1)[1].split(","))


def is_notice(w):
    k = key(w)
    return any(k == n or k.endswith(" " + n) for n in NOTICE)


seen = set()
units = []
for u in ("U4", "U5", "U6", "U7", "U8"):
    entries = []
    for w, m in OWN.get(u, []):
        if w.lower() in seen:
            continue
        seen.add(w.lower())
        entries.append({"w": w, "m": m, "src": "vs", "acc": variants(w), "n": is_notice(w)})
    for w, m in rows.get(u, []):
        if w.lower() in seen:  # trùng (vd soil ở U6 và U8, treasure) giữ lần đầu
            continue
        seen.add(w.lower())
        entries.append({"w": w, "m": m, "src": "rv", "acc": variants(w), "n": is_notice(w)})
    n = len(entries)
    k = max(1, math.ceil(n / 20))
    base, extra = divmod(n, k)
    chunks, i = [], 0
    for c in range(k):
        size = base + (1 if c < extra else 0)
        chunks.append(entries[i:i + size])
        i += size
    units.append({"unit": UNIT_NAME[u], "all": [{"m": e["m"]} for e in entries], "chunks": chunks})
    print(u, "words:", n, "chunks:", k, [len(c) for c in chunks], "notice:", sum(1 for e in entries if e["n"]))

out = "// SINH TỰ ĐỘNG bởi tools/build-vocab.py — đừng sửa tay. Nguồn: raw/bit/2026-11-19-eng-5ci8-tuan8-va-on-hk1-drive-snapshot.md\nconst VOCAB_UNITS = " + json.dumps(units, ensure_ascii=False, indent=0) + ";\n"
(here / "data-vocab.js").write_text(out, encoding="utf-8")
print("data-vocab.js", len(out), "byte")
