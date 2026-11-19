// Kiểm tra dữ liệu game "Hành Trình Ngân Hà HK1": cấu trúc + ĐỐI CHIẾU nguồn bằng máy. Chạy: node tools/check-data.js
//  1. câu src="gr": nguyên câu đúng (`full`) phải tìm lại được trong raw (Grammar Review / thông báo / Kiến thức tuần);
//  2. câu src="w8": đáp án khớp khoá phiếu Week 8 chép từ raw (KEY dưới đây);
//  3. từ vựng: từng dòng `U? | từ | nghĩa` đối chiếu raw; MỌI từ trong tools/notice-words.txt phải có câu GÕ chính tả;
//  4. cấu trúc: ≤20 câu/chặng, id duy nhất, vị trí đáp án mc không dồn một chữ, sections khớp;
//  5. soát ngữ pháp bằng máy: không có mẫu lỗi (didn't + V2, could + V2, wish + can/will, if + will/would…) trong đáp án đúng.
const fs = require("fs"), path = require("path");
const here = path.resolve(__dirname, "..");
eval(fs.readFileSync(path.join(here, "data-vocab.js"), "utf8") + fs.readFileSync(path.join(here, "data-hk1.js"), "utf8") + ";globalThis.CH=CHANGS;globalThis.G=GEMS;globalThis.VU=VOCAB_UNITS;");
const rawDir = path.join(here, "..", "..", "raw", "bit");
const RAW1 = fs.readFileSync(path.join(rawDir, "2026-11-19-eng-5ci8-tuan8-va-on-hk1-drive-snapshot.md"), "utf8");
const RAW2 = fs.readFileSync(path.join(rawDir, "2026-11-17-cambridge-hk1-thong-bao-noi-dung-on-tap-drive-snapshot.md"), "utf8");
let bad = 0; const fail = (...a) => { console.log("LỖI", ...a); bad++; };
const warn = (...a) => console.log("?", ...a);
// chuẩn hoá: thường, nháy cong → thẳng, bỏ mọi dấu câu trừ ', gộp khoảng trắng
const nz = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^\p{L}\p{N}'\s-]/gu, " ").replace(/\s+/g, " ").trim();
const RAWN = nz(RAW1 + "\n" + RAW2);

// ---- KHOÁ PHIẾU WEEK 8 (chép từ raw mục A): mc = chữ của đáp án đúng; fill = đáp án chuẩn ----
const KEY = {
  "W8-I-1": "pyramids", "W8-I-2": "sphinx", "W8-I-3": "Roman numerals", "W8-I-4": "aqueduct", "W8-I-5": "canopic jar", "W8-I-6": "Colosseum", "W8-I-7": "hieroglyphic", "W8-I-8": "Roman bath", "W8-I-9": "mummy", "W8-I-10": "gladiator",
  "W8-II-1": "tombs", "W8-II-2": "Pharaoh", "W8-II-3": "amphitheater", "W8-II-4": "merchant", "W8-II-5": "chariot", "W8-II-6": "toga", "W8-II-7": "tunic", "W8-II-8": "treasure",
  "W8-II-9": "dash", "W8-II-10": "spear", "W8-II-11": "swift", "W8-II-12": "axe", "W8-II-13": "grateful", "W8-II-14": "leap", "W8-II-15": "jewellery",
  "W8-III-1": "If I hadn't got up late, I would have caught the bus.", "W8-III-2": "had told", "W8-III-3": "weren't", "W8-III-4": "had / would help", "W8-III-5": "would have understood / had listened", "W8-III-6": "would stop", "W8-III-7": "hieroglyphic", "W8-III-8": "colosseum",
  "W8-IV-1": "would have caught", "W8-IV-2": "were", "W8-IV-3": "hadn't forgotten", "W8-IV-4": "would stop", "W8-IV-5": "had studied",
  "W8-V-1": "she wouldn't have worn the wrong clothes", "W8-V-2": "she wouldn't have been angry with him", "W8-V-3": "Her sister wishes she could play badminton", "W8-V-4": "I wish my classmates wouldn't talk a lot when the teacher is explaining the lesson", "W8-V-5": "My uncle wishes he hadn't driven so fast",
  "W8-VI-1": "All of the above", "W8-VI-2": "Bubble bathing room", "W8-VI-3": "To help bathers adjust to the heat before entering the hot room", "W8-VI-4": "People from all walks of life went to baths and connected with each other.",
  "W8-VI-5": "engineering and buildings", "W8-VI-6": "Aqueducts", "W8-VI-7": "culture"
};
const seenPid = new Set();
const ans0 = it => it.k === "mc" ? it.o[it.c] : it.accept[0];
CH.forEach(c => c.items.forEach(it => {
  if (it.src !== "w8") return;
  seenPid.add(it.pid); const want = KEY[it.pid]; if (want === undefined) return fail("pid lạ", it.pid);
  const w = nz(want);
  if (it.k === "mc") { if (nz(it.o[it.c]) !== w) fail("mc lệch khoá phiếu", it.pid, "game =", it.o[it.c], "| khoá =", want); }
  else if (!it.accept.map(nz).some(a => a === w || a.includes(w))) fail("fill thiếu đáp án khoá", it.pid, "khoá =", want, "| accept:", it.accept.slice(0, 3).join(" / "));
}));
Object.keys(KEY).forEach(k => { if (!seenPid.has(k)) fail("khoá phiếu chưa có câu trong game:", k); });
// các câu phiếu: nguyên văn đề có trong raw (bắt chép sai)
CH.forEach(c => c.items.forEach(it => {
  if (it.src !== "w8" || /^W8-(I|II)-/.test(it.pid)) return;
  const m = it.q.match(/«(.+?)»/); // câu trích trong đề (phần IV, III.1)
  if (m && !RAWN.includes(nz(m[1]))) fail("đề phiếu không khớp raw", it.pid, m[1]);
  if (it.ctx && it.pid.startsWith("W8-VI") && !RAWN.includes(nz(it.ctx.split(/\n\n/).slice(1).join(" ")).slice(0, 400))) fail("bài đọc không khớp raw", it.pid);
}));
// bài đọc: từng câu của PASSAGE có trong raw
const pass = CH.find(c => c.id === "p3").items.find(i => i.ctx).ctx.split(/\n\n/).slice(1).join("\n\n");
pass.split(/(?<=[.!?"])\s+/).forEach(sn => { if (sn.length > 15 && !RAWN.includes(nz(sn))) fail("câu bài đọc không có trong raw:", sn.slice(0, 80)); });

// ---- 1. câu 'gr': nguyên câu đúng phải có trong raw; đáp án (fill) phải nằm trong câu đó ----
let nGr = 0;
CH.forEach(c => c.items.forEach(it => {
  if (it.src !== "gr") return; nGr++;
  if (!it.full) return fail("câu gr thiếu full", it.id);
  const f = nz(it.full);
  if (!RAWN.includes(f)) fail("`full` KHÔNG có trong raw:", it.id, "|", it.full);
  if (it.k === "fill" && !nz(it.accept[0]).split(" ").every(Boolean)) fail("accept rỗng", it.id);
  if (it.k === "fill" && !f.includes(nz(it.accept[0]))) fail("đáp án không nằm trong câu nguồn:", it.id, "|", it.accept[0], "⊄", it.full);
}));

// ---- 3. từ vựng ----
const rows = {}; RAW1.split(/\r?\n/).forEach(l => { const m = l.match(/^(U[4-8]) \| (.+?) \| (.+)$/); if (m) (rows[m[1]] = rows[m[1]] || {})[m[2].trim()] = m[3].trim(); });
let nRv = 0, nVs = 0;
const typed = new Set(), shown = new Set();
const keyOf = w => w.replace(/\([^)]*\)\s*/g, "").trim().toLowerCase().replace(/^(a|an) /, "");
CH.forEach(c => c.items.forEach(it => {
  if (it.src !== "rv" && it.src !== "vs") return;
  const u = "U" + c.id.slice(0, 0); // (đơn vị lấy từ ref)
  if (it.src === "rv") {
    nRv++; const un = (it.ref.match(/Unit (\d)/) || [])[1]; const tbl = rows["U" + un] || {};
    if (tbl[it.word] !== it.meaning) fail("rv lệch raw:", it.id, it.word, "|", it.meaning, "| raw:", tbl[it.word]);
  } else {
    nVs++; for (const un in rows) if (rows[un][it.word]) fail("vs nhưng từ có trong Reviewer:", it.id, it.word);
  }
  shown.add(keyOf(it.word)); if (it.k === "fill") typed.add(keyOf(it.word));
  if (it.k === "fill" && !it.accept.some(a => keyOf(a) === keyOf(it.word) || a === it.word)) fail("accept thiếu chính từ:", it.id, it.word);
  if (it.k === "mc" && new Set(it.o).size !== it.o.length) fail("mc phương án nghĩa trùng", it.id);
}));
// mọi từ trong thông báo phải có câu GÕ
const notice = []; fs.readFileSync(path.join(here, "tools", "notice-words.txt"), "utf8").split(/\r?\n/).forEach(l => { if (/^U\d: /.test(l)) l.split(": ", 1).length && l.split(": ")[1].split(",").forEach(x => notice.push(keyOf(x.trim()))); });
const allKeys = [...typed], miss = [];
notice.forEach(n => { if (!allKeys.some(k => k === n || k.endsWith(" " + n))) miss.push(n); });
console.log("Từ vựng: rv", nRv, "| vs (vault soạn nghĩa)", nVs, "| từ khác nhau có câu:", shown.size, "| có câu GÕ:", typed.size);
console.log("Danh sách thông báo HK1:", notice.length, "từ → thiếu câu gõ:", miss.length ? miss.join(", ") : "không (phủ 100%)");
if (miss.length) fail("từ thông báo chưa có câu gõ:", miss.join(", "));
// từ trong Reviewer mà game bỏ sót (trừ trùng đã gộp)
const lost = []; for (const un in rows) for (const w in rows[un]) if (!shown.has(keyOf(w))) lost.push(un + ":" + w);
console.log("Từ Reviewer chưa có trong game:", lost.length ? lost.join(", ") : "không");
if (lost.length) fail("Reviewer sót từ", lost.join(", "));

// ---- 4. cấu trúc ----
const ids = new Set(); let total = 0; const bySrc = {}; const pos = [0, 0, 0, 0, 0, 0];
for (const c of CH) {
  for (const it of c.items) {
    total++; bySrc[it.src || "?"] = (bySrc[it.src || "?"] || 0) + 1;
    if (ids.has(it.id)) fail("trùng id", it.id); ids.add(it.id);
    if (!G[it.g]) fail("gem", it.id);
    if (it.k === "mc") { if (!(it.o.length >= 2 && it.c >= 0 && it.c < it.o.length)) fail("mc", it.id); if (new Set(it.o.map(nz)).size !== it.o.length) fail("phương án trùng", it.id); pos[it.c]++; }
    else if (it.k === "fill") { if (!it.accept || !it.accept.length || it.accept.some(a => !a)) fail("fill", it.id); }
    else fail("kiểu lạ", it.id);
    if (!it.why || !it.ref || !it.q) fail("thiếu why/ref/q", it.id);
    if (!it.src) fail("thiếu src", it.id);
    if (it.src === "w8" && !it.pid) fail("câu w8 thiếu pid", it.id);
  }
  if (c.items.length > 20) fail("chặng quá 20 câu", c.id, c.items.length);
  if (c.sections.at(-1)[2] !== c.items.length) fail("SECTION MISMATCH", c.id);
  console.log(c.id.padEnd(4), String(c.items.length).padStart(3), "câu |", c.name);
}
const nmc = pos.reduce((a, b) => a + b, 0);
console.log("Tổng", total, "câu |", JSON.stringify(bySrc), "| phân bố vị trí đáp án mc (A..F):", pos.join("/"), "trên", nmc, "câu");
pos.forEach((n, i) => { if (nmc && n / nmc > 0.4) fail("vị trí đáp án dồn", "ABCDEF"[i], Math.round(n / nmc * 100) + "%"); });

// ---- 5. soát ngữ pháp bằng máy trên các đáp án đúng ----
const BADPAT = [
  [/\b(didn't|did not) (went|saw|ate|broke|took|made|had been|visited|played|liked)\b/i, "didn't + V2"],
  [/\bcould (played|lived|went|swam|spoke|had)\b/i, "could + V2"],
  [/\bwouldn't (talked|made|took|borrowed)\b/i, "wouldn't + V2"],
  [/\bwish(es)? (i|he|she|we|they|it|you|my \w+) (can|will)\b/i, "wish + can/will"],
  [/\b(if|unless) (i|you|he|she|we|they|it) (will|would)\b/i, "if/unless + will/would"],
  [/\bhad (finish|go|eat|see|do|take|leave|study|practise|forget|build)\b(?!ed|ing)/i, "had + V nguyên mẫu"],
  [/\b(he|she|it) wish\b/i, "ngôi 3 wish không -es"],
  [/\bwould have (catch|know|tell|pass|go|miss)\b/i, "would have + V nguyên mẫu"],
];
const strip = s => String(s).replace(/\{[^}]*\}/g, "");
CH.forEach(c => c.items.forEach(it => {
  const list = it.k === "mc" ? [it.o[it.c]] : it.accept;
  if (/^Câu nào SAI/.test(it.q)) return;
  list.forEach(a => BADPAT.forEach(([re, name]) => { if (re.test(a)) fail("mẫu lỗi ngữ pháp trong đáp án đúng (" + name + "):", it.id, "|", a); }));
  // câu đầy đủ khi điền đáp án vào ô trống
  if (it.k === "fill" && /___/.test(it.q)) {
    const filled = it.q.replace(/\(.*?\)/g, "").replace(/___/, it.accept[0]);
    BADPAT.forEach(([re, name]) => { if (re.test(filled) && !/Sửa lỗi/.test(it.q)) fail("câu sau khi điền có mẫu lỗi (" + name + "):", it.id, "|", filled.slice(0, 120)); });
  }
}));
console.log(bad ? "\n=> CÓ " + bad + " LỖI" : "\n=> KHỚP 100% nguồn + cấu trúc hợp lệ");
process.exit(bad ? 1 : 0);
