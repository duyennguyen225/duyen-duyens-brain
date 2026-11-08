// Kiểm tra dữ liệu game "Sao Băng Ước Nguyện": cấu trúc + ĐỐI CHIẾU khoá phiếu (chép từ raw/bit/2026-11-08-eng-5ci8-tuan6-7-phieu-wish-anh-chup-snapshot.md)
// + soát ngữ pháp bằng máy (dấu hiệu thời gian ↔ cấu trúc). Chạy: node tools/check-data.js
const fs = require("fs"), path = require("path");
eval(fs.readFileSync(path.join(__dirname, "..", "data-wish-w67.js"), "utf8") + ";globalThis.CH=CHANGS;globalThis.G=GEMS;");
let bad = 0; const fail = (...a) => { console.log("LỖI", ...a); bad++; };
const nrm = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").replace(/\s*[.!?]+$/, "").trim();

// ---- KHOÁ PHIẾU (chép từ snapshot raw): mc = chữ đáp án đúng; fill = đáp án chuẩn (một trong các accept) ----
const KEY = {
  // A. W6 15/10 now or generally
  "A-I-1": "had", "A-I-2": "had", "A-I-3": "studied", "A-I-4": "didn't spend", "A-I-5": "were", "A-I-6": "asked", "A-I-7": "didn't stay", "A-I-8": "didn't buy",
  "A-II-1": "He wishes he knew more people", "A-II-2": "She wishes she didn't live in a big city", "A-II-3": "He wishes he didn't have to work tomorrow",
  "A-II-4": "I wish I got good marks", "A-II-5": "They wish they lived near their parents",
  // B. W6 now & regrets (đáp án đúng của câu chọn = chữ trong phiếu)
  "B-I-1": "had", "B-I-2": "lived", "B-I-3": "didn't have to", "B-I-4": "hadn't rained", "B-I-5": "hadn't ridden", "B-I-6": "hadn't told", "B-I-7": "were", "B-I-8": "had",
  "B-II-1": "I wish I met my best friend now", "B-II-2": "He wishes the sweater was cheaper", "B-II-3": "She wishes she hadn't lost her ring", "B-II-4": "Laura wishes she knew how to cook",
  "B-II-5": "I wish I had taken his advice", "B-II-6": "He wishes he hadn't spent a lot of money last week", "B-II-7": "They wish it hadn't been stormy",
  "B-III-1": "hadn't stayed", "B-III-2": "wishes", "B-III-3": "hadn't", "B-III-4": "didn't sleep", "B-III-5": "hadn't bought",
  // C. W7 30/10 wish sentences
  "C-I-2": "would stop", "C-I-3": "could go out", "C-I-7": "could go", "C-I-8": "had", "C-I-9": "He wishes he had a new laptop.", "C-I-10": "If only I hadn't ridden my bike too fast.",
  "C-II-1": "I wish I could have enough time to relax these days", "C-II-2": "I wish I had prepared carefully for the exam", "C-II-3": "He wishes his brother could stop playing loud music at night",
  "C-II-4": "I wish my grandparents lived closer to us", "C-II-5": "He wishes he had applied for the job", "C-II-6": "We wish we could travel abroad this year", "C-II-7": "I wish I had woken up early",
  "C-II-8": "We wish she were here with us right now", "C-II-9": "She wishes she had some brothers or sisters", "C-II-10": "I wish my sister hadn't borrowed my dress and stained it",
  // D. W7 would–could
  "D-I-1": "would be", "D-I-2": "would stop", "D-I-3": "would hurry", "D-I-4": "could speak", "D-I-5": "could go", "D-I-6": "would slow", "D-I-7": "wouldn't ask", "D-I-8": "would be",
  "D-I-9": "could fly", "D-I-10": "could buy", "D-I-11": "could stay", "D-I-12": "wouldn't keep", "D-I-13": "could meet", "D-I-14": "could play", "D-I-15": "could go",
  "D-II-1": "I wish people wouldn't always ask me to sing at parties", "D-II-2": "I wish I wouldn't have to dress well all the time", "D-II-3": "I wish magazines wouldn't write false things about me",
  "D-II-4": "I wish I could have time to see my friends", "D-II-5": "I wish I could go out by myself", "D-II-6": "I wish photographers wouldn't follow me everywhere"
};
const seen = new Set();
CH.forEach(c => c.items.forEach(it => {
  if (!it.pid) return; seen.add(it.pid);
  const want = KEY[it.pid]; if (want === undefined) return fail("pid lạ", it.pid);
  const got = it.k === "mc" ? nrm(it.o[it.c]) : it.accept.map(nrm);
  const w = nrm(want);
  if (it.k === "mc") {
    if (!(got === w || got.replace(/\.$/, "") === w || w.includes(got) || got.includes(w))) fail("mc lệch khoá", it.pid, "game =", got, "khoá =", w);
  } else if (!got.includes(w)) fail("fill thiếu đáp án khoá", it.pid, "khoá =", w, "| accept:", got.slice(0, 4).join(" / "));
}));
Object.keys(KEY).forEach(k => { if (!seen.has(k) && !["C-I-1", "C-I-4", "C-I-5", "C-I-6"].includes(k)) console.log("(chưa có trong game:", k + ")"); });

// ---- cấu trúc ----
const ids = new Set(); let total = 0, nPh = 0, nOwn = 0, nSug = 0;
for (const c of CH) {
  for (const it of c.items) {
    total++; const s = it.src || "ph"; if (s === "ph") nPh++; else if (s === "own") nOwn++; else nSug++;
    if (ids.has(it.id)) fail("trùng id", it.id); ids.add(it.id);
    if (!G[it.g]) fail("gem", it.id);
    if (it.k === "mc") {
      if (!(it.o.length >= 2 && it.c >= 0 && it.c < it.o.length)) fail("mc", it.id);
      if (new Set(it.o.map(nrm)).size !== it.o.length) fail("phương án trùng", it.id);
    } else if (it.k === "fill") { if (!it.accept || !it.accept.length || it.accept.some(a => !a)) fail("fill", it.id); }
    else fail("kiểu lạ", it.id);
    if (!it.why || !it.ref || !it.q) fail("thiếu why/ref/q", it.id);
    if (s === "ph" && !it.pid) fail("câu 'giống hệt phiếu' phải có pid", it.id);
    if (s === "sug" && !it.pid) fail("câu 'vault suy' phải có pid", it.id);
  }
  console.log(c.id.padEnd(4), String(c.items.length).padStart(3), "câu" + (c.items.length > 20 ? "  ⚠ >20" : ""), "| sections kết thúc ở", c.sections.at(-1)[2]);
  if (c.sections.at(-1)[2] !== c.items.length) fail("SECTION MISMATCH", c.id);
  if (c.items.length > 20) fail("chặng quá 20 câu", c.id);
}
console.log("Tổng", total, "câu | giống hệt phiếu", nPh, "| vault suy khoá", nSug, "| câu mới", nOwn);

// ---- soát ngữ pháp bằng máy: cấu trúc của đáp án chuẩn (accept[0] / đáp án mc) phải khớp dấu hiệu trong đề ----
const PAST_CUE = /\b(yesterday|last (night|week|year|month)|ago|when I was young)\b/i;
const NOW_CUE = /\b(right now|now|today|these days)\b/i;
const ANS = it => it.k === "mc" ? it.o[it.c] : it.accept[0];
CH.forEach(c => c.items.forEach(it => {
  const a = ANS(it), q = it.q;
  if (it.k === "fill" && /wish/i.test(q + " " + a)) {
    // đáp án (cả câu) có 'wish' mà không phải 'wish + had' thì đề có mốc quá khứ → cảnh báo
    if (PAST_CUE.test(q) && !/\bhad(n't)? \w+/.test(a) && !/If only/.test(a) && !/Sửa lỗi/.test(q)) console.log("? soát (mốc quá khứ nhưng đáp án không có had):", it.id, "|", a);
  }
  // câu hỏi "hiện tại" có 'now' nhưng đáp án là had+V3
  if (NOW_CUE.test(q) && /\bhadn't \w+(en|ed)\b|\bhad \w+(en|ed)\b/.test(a) && !/Dấu hiệu/.test(q)) console.log("? soát (có 'now' nhưng đáp án had+V3):", it.id, "|", a);
  // 'would have' / 'would be' + tính từ cho bản thân không được là đáp án đúng
  if (!/^Tìm câu SAI/.test(q) && /\bwould (have|be) (taller|a doctor|a big house)\b/.test(a)) fail("would dùng cho trạng thái bản thân là đáp án đúng", it.id, a);
  // 'could' + V2 (lỗi Bit "could lived")
  if (/\bcould (lived|traveled|went|had)\b/.test(a)) fail("could + V2 trong đáp án", it.id, a);
  // wish + ngôi 3 phải 'wishes'
  const sub = /\b(He|She|Tom|Alex|Lan|Nam|Mai|Anna|Mike|Paul|Jake|Laura|John|Daniel|Alice|Michael)\s+wish\b/;
  if (sub.test(a)) fail("ngôi 3 mà 'wish' không -es trong đáp án", it.id, a);
}));
console.log(bad ? "\n=> CÓ " + bad + " LỖI" : "\n=> KHỚP 100% khoá phiếu + cấu trúc hợp lệ");
process.exit(bad ? 1 : 0);
