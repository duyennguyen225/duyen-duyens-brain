"""Sinh engine.html (khung chung có cơ chế ÔN CHẮC) từ khung Quark ../bit-science-w12/index.html. Chạy: python -I make-engine.py"""
import pathlib
d = pathlib.Path(__file__).parent
s = (d.parent / "bit-science-w12" / "index.html").read_text(encoding="utf-8")


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:70])
    s = s.replace(a, b)


# --- placeholder tên/khoá/data ---
rep("<title>Trạm Thí Nghiệm Quark</title>", "<title>__TITLE__</title>")
rep('<script src="data-sci-w12.js"></script>', '<script src="common-data.js"></script>\n<script src="data.js"></script>')
rep('const KEY = "bit.science.w12.v1";', 'const KEY = "__KEY__";')
rep("// TRẠM THÍ NGHIỆM QUARK — khung trang. Dữ liệu câu hỏi ở data-sci-w12.js (CHANGS, GEMS).",
    "// __TITLE__ — khung trang ÔN CHẮC (sinh từ production/bit-science-mastery/make-engine.py). Dữ liệu ở common-data.js + data.js (CHANGS, GEMS).")
rep('<div class="title">Trạm Thí Nghiệm Quark</div><div class="sub">Science lớp 5CI8 · ôn thi học kỳ I · Unit 1 + Unit 2 · phiếu Week 12</div>',
    '<div class="title">__TITLE__</div><div class="sub">__SUB__</div>')
rep('copyText("TRAM THI NGHIEM QUARK — kết quả\\n"', 'copyText("__TITLE_ASCII__ — kết quả\\n"')
rep('let s = "TRAM THI NGHIEM QUARK — toàn bộ kết quả\\n";', 'let s = "__TITLE_ASCII__ — toàn bộ kết quả\\n";')

# --- nhãn nguồn ---
rep('<span class="badge ai">Câu mới (vault soạn từ SGK Cambridge LB6 + khung chương trình)</span>',
    '<span class="badge ai">Câu mới (vault soạn thêm để ôn chắc — kiến thức chuẩn)</span>')
rep('<span class="badge ai">Đề của phiếu · đáp án vault suy (cô chưa có dấu)</span>',
    '<span class="badge ai">Đề của phiếu · đáp án vault suy (cô chưa có dấu/đáp án)</span>')

# --- chOf biết chặng Vá ---
rep('const chOf = id => CHANGS.find(c => c.id === id);',
    'const FIX = {};\nconst chOf = id => FIX[id] || CHANGS.find(c => c.id === id);\nconst isFix = id => String(id || "").endsWith("~fix");\nconst isExam = () => S.mode === "exam" && !isFix(view.id);')
rep('const EX = S.mode === "exam" && !rec.done', 'const EX = isExam() && !rec.done')
rep('if (S.mode === "exam") { rec.pend = true; rec.pick = i;', 'if (isExam()) { rec.pend = true; rec.pick = i;')
rep('if (S.mode === "exam") { rec.pend = true; rec.val = raw;', 'if (isExam()) { rec.pend = true; rec.val = raw;')
rep("${S.mode === \"exam\" ? \" · <span class='meta'>Chế độ Thi", "${isExam() ? \" · <span class='meta'>Chế độ Thi")

# --- đồng hồ chỉ khi chặng có mins ---
rep('const limitOf = ch => Math.round((ch.mins || 0) * 60);',
    'const limitOf = ch => Math.round((ch.mins || 0) * 60);\nconst anyMins = () => CHANGS.some(c => c.mins);\nconst clockOn = () => S.timer && view.v === "item" && !!chOf(view.id).mins;')
rep('if (!S.timer || view.v !== "item") return "";\n  const ch = chOf(view.id)', 'if (!clockOn()) return "";\n  const ch = chOf(view.id)')
rep('if (!S.timer || view.v !== "item" || document.hidden) return;', 'if (!clockOn() || document.hidden) return;')
rep('<div class="top ${view.v === "item" && S.timer ? "hasclk" : ""}">', '<div class="top ${clockOn() ? "hasclk" : ""}">')
rep('<button class="tog ${S.timer ? "on" : ""}" onclick="S.timer=!S.timer;save();render()">Tính giờ</button>',
    '${anyMins() ? `<button class="tog ${S.timer ? "on" : ""}" onclick="S.timer=!S.timer;save();render()">Tính giờ</button>` : ""}')
rep('${S.timer ? " · ⏱ " + mmss(limitOf(ch)) : ""}', '${S.timer && ch.mins ? " · ⏱ " + mmss(limitOf(ch)) : ""}')
rep('${S.timer ? `<div class="meta">⏱ Giờ quy định', '${S.timer && ch.mins ? `<div class="meta">⏱ Giờ quy định')
rep('if (S.timer) { const lim = limitOf(ch);', 'if (S.timer && ch.mins) { const lim = limitOf(ch);')

# --- MASTERY: trạng thái, vòng vá, thẻ ôn nhanh ---
MASTERY = r'''
// ---------- ÔN CHẮC: trạng thái chặng, Vòng Vá, thẻ ôn nhanh ----------
// Quy tắc (chốt 25/11/2026 — Duyên: "đảm bảo Bit ôn chắc từng bài, từng chặng"):
//  • Đạt ≥80% một lượt Nộp bài  → ĐÃ THÔNG.  Dưới 80% → CẦN VÁ: bấm "Vòng Vá" làm lại đúng các câu sai (chấm ngay + giải thích); vá hết câu sai → cũng tính ĐÃ THÔNG.
//  • ĐÃ THÔNG chưa chắc nhớ lâu: làm lại lượt Nộp bài sau ≥2 ngày mà vẫn ≥80% → ⭐ VỮNG (lặp lại cách quãng).
//  • Không khoá cứng chặng nào (Bit vẫn vào làm tuỳ ý), nhưng trang chủ chỉ ra chặng NÊN LÀM TIẾP.
const DAY = 864e5, PASS = 8;
function wrongOf(ch) { const c = chState(ch.id); if (!c.last) return []; const old = c.last.cur, ok = c.vaOk || {}; return ch.items.filter(it => { const r = old.items[it.id]; return !(r && r.done && r.e >= it.max) && !ok[it.id]; }); }
function statusOf(ch) {
  const c = chState(ch.id), h = c.hist; if (!h.length) return { k: "new" };
  const last = h[h.length - 1], fixed = c.fixedAt && c.fixedAt >= last.ts, passOk = last.s10 >= PASS || fixed;
  const ev = h.filter(x => x.s10 >= PASS).map(x => x.ts); if (c.fixedAt) ev.push(c.fixedAt); ev.sort((a, b) => a - b);
  let strong = false; for (let i = 0; i < ev.length; i++) for (let j = i + 1; j < ev.length; j++) if (ev[j] - ev[i] >= 2 * DAY && last.s10 >= PASS) strong = true;
  if (!passOk) return { k: "fix" };
  if (strong) return { k: "strong" };
  const base = Math.max(last.s10 >= PASS ? last.ts : 0, fixed ? c.fixedAt : 0);
  return { k: "ok", due: base + 2 * DAY };
}
const CHIP = { new: ["Chưa làm", ""], fix: ["Cần vá", "fix"], ok: ["Đã thông", "ok"], strong: ["⭐ Vững", "strong"] };
const chipHtml = ch => { const st = statusOf(ch), c = CHIP[st.k]; return `<span class="chip ${c[1]}">${c[0]}</span>`; };
function nextHint(ch) { const st = statusOf(ch); if (st.k === "ok") return Date.now() >= st.due ? `<div class="due">Đến hạn ôn lại — làm lượt mới (≥80%) để lên ⭐ Vững</div>` : `<div class="meta">Hẹn ôn lại từ ${dstr(st.due)} để lên ⭐ Vững</div>`; if (st.k === "fix") return `<div class="due">Chưa đạt 80% — bấm «Vòng Vá» nhé</div>`; return ""; }
function recapHtml(ch) { return ch.recap && ch.recap.length ? `<details class="recap" ${chState(ch.id).hist.length ? "" : "open"}><summary><b>Thẻ ôn nhanh — đọc 1 phút trước khi làm</b></summary><ul>${ch.recap.map(t => `<li>${T(t)}</li>`).join("")}</ul></details>` : ""; }
function startFix(chIds) {
  const items = []; chIds.forEach(id => { const ch = chOf(id); wrongOf(ch).forEach(it => items.push(Object.assign({}, it, { orig: { c: id, i: it.id } }))); });
  if (!items.length) { toast("Không còn câu sai nào để vá!"); return; }
  const fid = chIds.length === 1 ? chIds[0] + "~fix" : "all~fix", base = chOf(chIds[0]);
  items.forEach((it, i) => { it.n = i + 1; it.id = fid + "-" + (i + 1); });
  FIX[fid] = { id: fid, name: "Vòng Vá — " + (chIds.length === 1 ? base.short : "toàn bộ câu sai"), short: "Vá", date: "Vòng Vá · chỉ làm lại các câu đã sai (chấm ngay + giải thích)", color: "#ff9147", icon: "flame", blurb: "Làm lại đúng các câu đã sai. Đúng hết = chặng được tính ĐÃ THÔNG.", mins: 0, items, sections: [["Các câu cần vá", 0, items.length]], recap: null };
  S.ch[fid] = S.ch[fid] || { hist: [], cur: null }; S.ch[fid].cur = null; chState(fid); save(); go("ch", fid);
}
function markFixed(ch, cur) {
  const touched = {}; ch.items.forEach(it => { const r = cur.items[it.id]; if (r && r.done && r.e && it.orig) { const oc = chState(it.orig.c); oc.vaOk = oc.vaOk || {}; oc.vaOk[it.orig.i] = true; touched[it.orig.c] = 1; } });
  Object.keys(touched).forEach(id => { if (!wrongOf(chOf(id)).length) chState(id).fixedAt = Date.now(); });
}
'''
rep('// ---------- Trang chủ ----------', MASTERY + '\n// ---------- Trang chủ ----------')

# CSS
rep('</style>', '''.chip{display:inline-block;font-size:12px;font-weight:800;border-radius:999px;padding:2px 10px;border:1px solid var(--line);color:var(--muted);vertical-align:middle}
.chip.fix{border-color:var(--orange);color:var(--orange);background:rgba(255,145,71,.12)}
.chip.ok{border-color:var(--green);color:var(--green);background:rgba(65,217,155,.12)}
.chip.strong{border-color:var(--gold);color:var(--gold);background:rgba(255,201,64,.14);box-shadow:0 0 14px -4px rgba(255,201,64,.7)}
.due{color:var(--gold);font-weight:700;font-size:14px}
.next{outline:2px dashed var(--gold);outline-offset:3px}
.nxt{display:inline-block;background:var(--gold);color:#2b1d00;font-weight:800;font-size:12px;border-radius:8px;padding:1px 8px}
details.recap{background:var(--ground);border:1px solid var(--ac);border-radius:14px;padding:8px 14px;margin:10px 0}
details.recap summary{cursor:pointer;padding:4px 0;color:var(--ac)}
details.recap li{margin:6px 0;font-size:16px}
.sumline{display:flex;gap:10px;flex-wrap:wrap;margin:6px 0}
.sumline .box{background:var(--ground2);border:1px solid var(--line);border-radius:14px;padding:8px 14px;font-size:14px;color:var(--muted)}
.sumline .box b{display:block;font-size:22px;color:var(--ink)}
</style>''')

# home
rep('''const gates = CHANGS.map(ch => {
    const c = chState(ch.id), t = totals(ch, c.cur);''', '''const firstTodo = CHANGS.find(ch => { const k = statusOf(ch).k; return k === "new" || k === "fix"; });
  const gates = CHANGS.map(ch => {
    const c = chState(ch.id), t = totals(ch, c.cur), nw = wrongOf(ch).length;''')
rep('''return `<div class="gate" style="${theme(ch.color)}"><div class="ic">${K.icon(ch.icon)}</div><h3>${esc(ch.name)}</h3>''',
    '''return `<div class="gate ${firstTodo === ch ? "next" : ""}" style="${theme(ch.color)}"><div class="ic">${K.icon(ch.icon)}</div><h3>${esc(ch.name)}</h3><div>${chipHtml(ch)} ${firstTodo === ch ? '<span class="nxt">NÊN LÀM TIẾP</span>' : ""}</div>''')
rep('''<button class="btn" onclick="go('ch','${ch.id}')">${t.done ? "Làm tiếp chặng" : "Vào chặng"}</button></div>`;''',
    '''${nextHint(ch)}<button class="btn" onclick="go('ch','${ch.id}')">${t.done ? "Làm tiếp chặng" : "Vào chặng"}</button>${nw && statusOf(ch).k === "fix" ? `<button class="btn ghost sm" onclick="startFix(['${ch.id}'])">Vòng Vá · ${nw} câu</button>` : ""}</div>`;''')
rep('''return hdr() + `<div class="gates">${gates}</div>''',
    '''const cnt = k => CHANGS.filter(ch => statusOf(ch).k === k).length, allWrong = CHANGS.filter(ch => wrongOf(ch).length).map(ch => ch.id), nAllWrong = allWrong.reduce((a, id) => a + wrongOf(chOf(id)).length, 0);
  return hdr() + `<div class="sumline"><div class="box"><b>${cnt("ok") + cnt("strong")}/${CHANGS.length}</b>chặng đã thông</div><div class="box"><b>${cnt("strong")}</b>⭐ vững</div><div class="box"><b>${nAllWrong}</b>câu còn sai (sổ lỗi)</div></div>
  <div class="meta" style="margin-bottom:8px">Cách ôn chắc: đọc thẻ ôn nhanh → làm chặng (≥80% = Đã thông) → Vòng Vá các câu sai → hẹn làm lại sau 2 ngày để lên ⭐ Vững → cuối cùng đánh Boss.</div>${nAllWrong ? `<button class="btn" id="fixall" style="margin-bottom:10px;background:var(--orange)" onclick="startFix(${JSON.stringify(allWrong).replace(/"/g, "'")})">Vá toàn bộ sổ lỗi (${nAllWrong} câu)</button>` : ""}<div class="gates">${gates}</div>''')

# chặng
rep('<p>${esc(ch.blurb)}</p>${S.timer && ch.mins',
    '<p>${esc(ch.blurb)}</p>${isFix(ch.id) ? "" : `<div>${chipHtml(ch)}</div>${nextHint(ch)}`}${recapHtml(ch)}${S.timer && ch.mins')
rep('''<div class="meta">Nộp bài = chấm cả chặng''',
    '''${!isFix(ch.id) && wrongOf(ch).length ? `<button class="btn big" style="background:var(--orange);margin:0 0 10px" onclick="startFix(['${ch.id}'])">Vòng Vá — làm lại ${wrongOf(ch).length} câu đã sai</button>` : ""}<div class="meta">Nộp bài = chấm cả chặng''')

# finishAttempt
rep('c.hist.push(rec); c.last = { cur: c.cur, rec }; c.cur = null; chState(id); save();',
    'c.hist.push(rec); c.last = { cur: c.cur, rec }; if (isFix(id)) markFixed(ch, c.cur); else c.vaOk = {}; c.cur = null; chState(id); save();')

# kết quả
rep('''<div class="row" style="margin-top:14px"><button class="btn" onclick="copyAttempt('${ch.id}')">Sao chép kết quả</button><button class="btn ghost" onclick="go('ch','${ch.id}')">Làm lượt mới</button><button class="btn ghost" onclick="go('home')">Trang chủ</button></div>''',
    '''${isFix(ch.id) ? (() => { const ids = ch.id === "all~fix" ? CHANGS.map(x => x.id) : [ch.id.replace("~fix", "")], left = ids.reduce((a, id) => a + wrongOf(chOf(id)).length, 0); return left ? `<div class="expl bad"><b>Còn ${left} câu chưa vá được.</b> Đọc lại lời giải rồi vá tiếp nhé.</div><button class="btn big" style="background:var(--orange)" onclick="startFix(${JSON.stringify(ids).replace(/"/g, "'")})">Vá tiếp ${left} câu còn sai</button>` : `<div class="expl good"><b>Đã vá hết lỗi — chặng được tính ĐÃ THÔNG.</b> Hẹn làm lại lượt Nộp bài sau 2 ngày để lên ⭐ Vững.</div>`; })() : (rec.s10 >= PASS ? `<div class="expl good"><b>Đạt ${fmt(rec.s10)}/10 (≥8) → ĐÃ THÔNG chặng này.</b> Hẹn làm lại sau 2 ngày (vẫn ≥8) để lên ⭐ Vững.</div>` : `<div class="expl bad"><b>${fmt(rec.s10)}/10 — chưa tới 8.</b> Bấm «Vòng Vá» để làm lại đúng các câu sai; vá hết là được tính ĐÃ THÔNG.</div>`) + (redo.length ? `<button class="btn big" style="background:var(--orange)" onclick="startFix(['${ch.id}'])">Vòng Vá — ${redo.length} câu</button>` : "")}
    <div class="row" style="margin-top:14px"><button class="btn" onclick="copyAttempt('${ch.id}')">Sao chép kết quả</button>${isFix(ch.id) ? "" : `<button class="btn ghost" onclick="go('ch','${ch.id}')">Làm lượt mới</button>`}<button class="btn ghost" onclick="go('home')">Trang chủ</button></div>''')

(d / "engine.html").write_text(s, encoding="utf-8")
print("engine.html", len(s))
