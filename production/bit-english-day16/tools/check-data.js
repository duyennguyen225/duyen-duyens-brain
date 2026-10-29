// Kiểm tra dữ liệu: cấu trúc + ĐỐI CHIẾU với đáp án chính thức của cô (khoá chép từ raw/bit/2026-10-29-up-english-lop5-day15-day16-drive-snapshot.md).
// Chạy: node tools/check-data.js
const fs = require("fs"), path = require("path");
eval(fs.readFileSync(path.join(__dirname, "..", "data-en-d16.js"), "utf8") + ";globalThis.CH=CHANGS;globalThis.G=GEMS;globalThis.PARTS={T1,T2,MINI,MEAN,CLOZE,STR,AGR,NOUN,PR88};");
let bad = 0; const fail = (...a) => { console.log("LỖI", ...a); bad++; };
const L = s => [...s].map(c => "ABCDEF".indexOf(c));
// khoá chính thức Day 15 (cô gửi ở Day 16, "Day 16-đáp án BTVN của day 15 (2 tests)")
const KEY_T1 = L("DBCBACDA" + "CABCAB" + "CBCAB" + "DAB" + "BCAA" + "AFEC");           // câu 31-60
const KEY_T2 = L("DACBA" + "BADC").concat([0, 1, 2, 0], L("BCDA"), L("CCA"));            // câu 21-40 (30-33: Right/Wrong/Doesn't say/Right)
// khoá Mini test Day 15 (A: 1-12, D: 26-31)
const KEY_MT_A = L("ABCBDABCBDCA"), KEY_MT_C = [0, 1, 2, 3, 4, 5], KEY_MT_D = L("CBADCD");
const eq = (a, b, name) => { if (a.length !== b.length) return fail(name, "độ dài", a.length, b.length); a.forEach((x, i) => { if (x !== b[i]) fail(name, "câu", i + 1, "game =", x, "khoá =", b[i]); }); };
eq(PARTS.T1.map(i => i.c), KEY_T1, "Test 1 UMS");
eq(PARTS.T2.map(i => i.c), KEY_T2, "Test 2 NKSP");
eq(PARTS.MINI.slice(0, 12).map(i => i.c), KEY_MT_A, "Mini test A");
eq(PARTS.MINI.slice(19, 25).map(i => i.c), KEY_MT_C, "Mini test C");
eq(PARTS.MINI.slice(25, 31).map(i => i.c), KEY_MT_D, "Mini test D");
const fillAns = (arr, want, name) => arr.forEach((it, i) => { if (!it.accept.map(x => x.toLowerCase()).includes(want[i])) fail(name, i + 1, it.accept, "≠", want[i]); });
fillAns(PARTS.MINI.slice(12, 19), ["about", "for", "to", "were", "amount", "a", "far"], "Mini test B");
fillAns(PARTS.MINI.slice(31), ["with", "off", "foot", "by"], "Mini test E");
// cấu trúc
const ids = new Set();
for (const c of CH) {
  for (const it of c.items) {
    if (ids.has(it.id)) fail("trùng id", it.id); ids.add(it.id);
    if (!G[it.g]) fail("gem", it.id);
    if (it.k === "mc") { if (!(it.o.length >= 2 && it.c >= 0 && it.c < it.o.length)) fail("mc", it.id); if (new Set(it.o.map(x => x.replace(/^[A-F]\.\s+/, ""))).size !== it.o.length) fail("phương án trùng", it.id); }
    else if (it.k === "fill") { if (!it.accept || !it.accept.length || it.accept.some(a => !a)) fail("fill", it.id); }
    else fail("kiểu lạ", it.id);
    if (!it.why || !it.ref || !it.q) fail("thiếu why/ref/q", it.id);
    if (it.k === "fill" && /^Điền cụm/.test(it.q) && !/____/.test(it.q)) fail("cloze thiếu chỗ trống", it.id);
  }
  console.log(c.id.padEnd(5), String(c.items.length).padStart(3), "câu | sections kết thúc ở", c.sections.at(-1)[2]);
  if (c.sections.at(-1)[2] !== c.items.length) fail("SECTION MISMATCH", c.id);
}
// cloze: mỗi đáp án phải khớp đúng ví dụ của cô (nguyên văn trong notes) — kiểm tra câu điền lại ra câu gốc
const nrm = t => t.replace(/[’‘]/g, "'").replace(/\.$/, "");
const NOTE_EX = nrm0(fs.readFileSync(path.join(__dirname, "..", "..", "..", "raw", "bit", "2026-10-29-up-english-lop5-day15-day16-drive-snapshot.md"), "utf8"));
function nrm0(t) { return t.replace(/[’‘]/g, "'"); }
PARTS.CLOZE.forEach((it, i) => {
  const m = it.q.split("\n")[1]; if (!m.includes("____")) return;
  const filled = m.replace("____", it.accept[0]), own = /vault tự soạn/.test(it.why);
  if (!own && !NOTE_EX.includes(nrm(filled))) fail("cloze không khớp ví dụ gốc của cô", i + 1, filled);
});
// số lượng mong đợi
const n = Object.fromEntries(CH.map(c => [c.id, c.items.length]));
if (n.d15 !== 50 || n.n16 !== 56 || n.t16 !== 52 || n.mt15 !== 35) fail("số câu lệch", JSON.stringify(n));
console.log(bad ? "LỖI " + bad : "Dữ liệu OK — khớp khoá chính thức Day 15 (Test 1 UMS 30 câu, Test 2 NKSP 20 câu, Mini test 35 câu) và ví dụ gốc trong notes Day 16"); process.exit(bad ? 1 : 0);
