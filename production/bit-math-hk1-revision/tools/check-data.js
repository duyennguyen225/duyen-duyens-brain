// Kiểm tra dữ liệu game "Cổng Không-Thời Gian" (Math 5CI8 Week 11 · Revision Test 1 + 2):
//  (1) ĐỐI CHIẾU khoá phiếu chép từ raw/bit/2026-11-26-math-5ci8-week11-revision-term-test-1-2-drive-snapshot.md
//  (2) TÍNH LẠI BẰNG MÁY (độc lập với câu chữ trong data) mọi câu số: thời lượng, giờ, múi giờ, chu vi/diện tích (công thức dây giày trên toạ độ), tính chất tứ giác
//  (3) cấu trúc: ≤20 câu/cổng, câu có đơn vị không chấp nhận số trần, đáp án mc không dồn 1 chỗ.
// Chạy: node tools/check-data.js
const fs = require("fs"), path = require("path");
eval(fs.readFileSync(path.join(__dirname, "..", "data-math-hk1.js"), "utf8") + ";globalThis.CH=CHANGS;globalThis.G=GEMS;globalThis.Z=ZONES;");
let bad = 0; const fail = (...a) => { console.log("LỖI", ...a); bad++; };
// cùng hàm so khớp với index.html
const nrm = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/²/g, "2").replace(/\^/g, "").replace(/\s+/g, "").replace(/[.!?]+$/, "");

// ---------- (1) KHOÁ PHIẾU ----------
const KEY = {
  "T1-Q1a-1": "45 minutes", "T1-Q1a-2": "1 hour 35 minutes", "T1-Q1a-3": "15:55", "T1-Q1a-4": "17:15",
  "T1-Q1b-i": "2 hours 10 minutes", "T1-Q1b-ii": "32 minutes", "T1-Q1b-iii": "Train B",
  "T1-Q2a": "30 cm²", "T1-Q2b": "26 cm",
  "T1-Q3a-i": "16:00", "T1-Q3a-ii": "19:00", "T1-Q3a-iii": "21:00",
  "T1-Q3b-i": "13:30 on Monday", "T1-Q3b-ii": "22:30 on Monday", "T1-Q3b-iii": "00:30 on Tuesday",
  "T1-Q4a": "B and C", "T1-Q4b": "A and D",
  "T2-Q1a": "Parallelogram", "T2-Q1b": "Rectangle", "T2-Q1c": "Isosceles trapezium",
  "T2-Q2a": "4", "T2-Q2b": "2", "T2-Q2c": "2", "T2-Q2d": "2",
  "T2-Q3sq": "Shape A", "T2-Q3pa": "Shape D", "T2-Q3it": "Shape C",
  "T2-Q4": "Square, rhombus and kite",
  "T2-Q5a": "R", "T2-Q5b": "RS", "T2-Q5c": "PQ", "T2-Q6": "2 cm",
  "T2-Q7a": "True", "T2-Q7b": "False", "T2-Q7c": "True", "T2-Q7d": "False",
  "T2-Q8a": "8 cm", "T2-Q8b": "5 cm",
  "T2-Q9a": "4", "T2-Q9b": "3", "T2-Q9c": "2", "T2-Q9d": "4",
  "T2-Q10a": "False", "T2-Q10b": "True", "T2-Q10c": "False", "T2-Q10d": "True"
};
const ALL = CH.flatMap(c => c.items);
const seen = new Set();
ALL.forEach(it => {
  if (!it.pid) return; seen.add(it.pid);
  const want = KEY[it.pid]; if (want === undefined) return fail("pid lạ", it.pid);
  const w = nrm(want);
  if (it.k === "mc") { const got = nrm(it.o[it.c]); if (got !== w) fail("mc lệch khoá", it.pid, "| game =", got, "| khoá =", w); }
  else if (!it.accept.map(nrm).includes(w)) fail("fill thiếu đáp án khoá", it.pid, "khoá =", w, "| accept:", it.accept.slice(0, 4).join(" / "));
});
Object.keys(KEY).forEach(k => { if (!seen.has(k)) fail("khoá phiếu chưa có trong game:", k); });
const nPid = u => ALL.filter(it => it.pid && it.pid.startsWith(u)).length;
console.log("câu có pid: Test 1 =", nPid("T1"), "(mong 17) · Test 2 =", nPid("T2"), "(mong 29)");
if (nPid("T1") !== 17) fail("thiếu/thừa câu Test 1"); if (nPid("T2") !== 29) fail("thiếu/thừa câu Test 2");

// ---------- (2) TÍNH LẠI BẰNG MÁY ----------
const pad = n => String(n).padStart(2, "0");
const hm = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const clock = m => { m = ((m % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ":" + pad(m % 60); };
const durStr = m => { const h = Math.floor(m / 60), r = m % 60; return h ? (r ? h + " " + (h > 1 ? "hours" : "hour") + " " + r + " minutes" : h + " " + (h > 1 ? "hours" : "hour")) : r + " minutes"; };
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const UTC = { London: 0, Dubai: 4, Hanoi: 7, Tokyo: 9, Sydney: 11 };
function zone(t, day, from, to) { const tot = hm(t) + (UTC[to] - UTC[from]) * 60, dd = Math.floor(tot / 1440); return clock(tot) + " on " + DAYS[((DAYS.indexOf(day) + dd) % 7 + 7) % 7]; }
function poly(pts) { let a = 0, p = 0; pts.forEach((q, i) => { const r = pts[(i + 1) % pts.length]; a += q[0] * r[1] - r[0] * q[1]; p += Math.hypot(q[0] - r[0], q[1] - r[1]); }); return { area: Math.abs(a) / 2, perim: p }; }
const byQ = (frag) => { const f = ALL.filter(it => it.q.includes(frag)); if (f.length !== 1) { fail("câu tìm theo đoạn '" + frag + "' có", f.length, "kết quả (cần 1)"); return null; } return f[0]; };
const ans = it => it.k === "mc" ? it.o[it.c] : null;
function expectFill(frag, expected) { const it = byQ(frag); if (!it) return; if (it.k !== "fill") return fail("không phải câu gõ", frag); if (!it.accept.map(nrm).includes(nrm(expected))) fail("sai đáp án máy tính:", frag, "| máy =", expected, "| accept đầu:", it.accept.slice(0, 3).join(" / ")); }
function expectMC(frag, expected) { const it = byQ(frag); if (!it) return; if (it.k !== "mc") return fail("không phải mc", frag); if (nrm(ans(it)) !== nrm(expected)) fail("mc sai đáp án máy:", frag, "| game =", ans(it), "| máy =", expected); }
// các đáp án SAI không được trùng đáp án đúng khi chuẩn hoá
ALL.forEach(it => { if (it.k === "mc" && new Set(it.o.map(nrm)).size !== it.o.length) fail("phương án trùng", it.id); });
// không có accept nào của câu mc/fill làm lộ đáp án sai: câu gõ có đơn vị thì không nhận số trần
ALL.forEach(it => { if (it.k === "fill" && it.unit) { const bare = it.accept.filter(a => /^[\d.,]+$/.test(a.trim())); if (bare.length) fail("câu có đơn vị mà nhận số trần", it.id, bare.join(",")); } });

// --- Test 1 ---
expectFill("Row 1: Start 08:25", durStr(hm("09:10") - hm("08:25")));
expectFill("Row 2: Start 11:40", durStr(hm("13:15") - hm("11:40")));
expectFill("Row 3: Start 14:35", clock(hm("14:35") + 80));
expectFill("Row 4: Finish 18:05", clock(hm("18:05") - 50));
expectFill("How long does Train A take", durStr(hm("09:25") - hm("07:15")));
const TR = { A: ["07:15", "09:25"], B: ["09:40", "11:35"], C: ["13:20", "15:45"] };
const nextDep = Object.keys(TR).map(k => hm(TR[k][0])).filter(m => m >= hm("12:48")).sort((a, b) => a - b)[0];
expectFill("arrive at 12:48", durStr(nextDep - hm("12:48")));
const lateOK = Object.keys(TR).filter(k => hm(TR[k][1]) <= hm("12:00")).sort((a, b) => hm(TR[b][0]) - hm(TR[a][0]))[0];
expectFill("latest train I can catch", "Train " + lateOK);
const Lp = poly([[0, 0], [7, 0], [7, 2], [4, 2], [4, 6], [0, 6]]);
if (Lp.area !== 24 + 6) fail("chữ L phiếu: 24 + 6 ≠ diện tích hình");
expectFill("Find the area of the whole shape", Lp.area + " cm²"); expectFill("Find the perimeter of the whole shape", Lp.perim + " cm");
["Dubai", "Hanoi", "Tokyo"].forEach((c, i) => expectFill("What time is it in " + c + "?", clock(hm("12:00") + UTC[c] * 60)));
["London", "Tokyo", "Sydney"].forEach(c => expectFill("AND day in " + c + ".", zone("20:30", "Monday", "Hanoi", c)));
// Q4: ghép hình chữ nhật — diện tích hình = tổng 2 hình chữ nhật đáp án, và đáp án là cặp DUY NHẤT trong A–F có tổng đúng
const RECT = { A: [4, 2], B: [3, 2], C: [6, 1], D: [5, 2], E: [4, 3], F: [3, 1] };
const shapeA = poly([[0, 0], [3, 0], [3, 2], [6, 2], [6, 3], [0, 3]]).area, shapeB = poly([[0, 0], [4, 0], [4, 2], [5, 2], [5, 4], [0, 4]]).area;
const pairsFor = area => { const out = [], K = Object.keys(RECT); K.forEach((a, i) => K.slice(i + 1).forEach(b => { if (RECT[a][0] * RECT[a][1] + RECT[b][0] * RECT[b][1] === area) out.push(a + b); })); return out; };
console.log("cặp có tổng diện tích bằng hình a (12):", pairsFor(shapeA).join(","), "| hình b (18):", pairsFor(shapeB).join(","));
if (!pairsFor(shapeA).includes("BC") || !pairsFor(shapeB).includes("AD")) fail("cặp đáp án Q4 không có tổng diện tích bằng hình");
// ghép đúng hình học: a = B (3×2) trên C (6×1) → cao 3, đáy 6, trên 3;  b = A (4×2) trên D (5×2) → cao 4, trên 4, đáy 5
if (!(RECT.B[0] === 3 && RECT.B[1] + RECT.C[1] === 3 && RECT.C[0] === 6)) fail("ghép a sai");
if (!(RECT.A[0] === 4 && RECT.A[1] + RECT.D[1] === 4 && RECT.D[0] === 5)) fail("ghép b sai");

// --- Test 1 level up ---
expectMC("A rectangle is 12 cm long and 5 cm wide. What is its PERIMETER", 2 * (12 + 5) + " cm");
expectFill("The same rectangle is 12 cm long and 5 cm wide. What is its AREA", 12 * 5 + " cm²");
expectFill("area 48 cm² and length 8 cm", 48 / 8 + " cm");
expectFill("perimeter 30 cm and width 5 cm", 30 / 2 - 5 + " cm");
expectFill("A square has perimeter 36 cm", (36 / 4) ** 2 + " cm²");
const Ln = poly([[0, 0], [4, 0], [4, 5], [10, 5], [10, 8], [0, 8]]);
expectFill("Find the AREA of this L-shape", Ln.area + " cm²"); expectFill("PERIMETER of the same L-shape", Ln.perim + " cm");
expectMC("Both have perimeter 24 cm. Which has the larger area", (8 * 4 > 6 * 6 ? "The rectangle (" + 8 * 4 + " cm²)" : "The square (" + 6 * 6 + " cm²)"));
if (2 * (8 + 4) !== 24 || 4 * 6 !== 24) fail("đề 'cùng chu vi 24' sai số");
expectFill("How many square tiles", String(5 * 4));
expectFill("A film starts at 18:45", clock(hm("18:45") + 170));
expectFill("night bus leaves at 22:50", durStr(hm("01:20") + 1440 - hm("22:50")));
expectMC("Write 7:45 p.m.", clock(7 * 60 + 45 + 720));
expectFill("A train leaves at 09:50", clock(hm("09:50") + 205));
expectFill("what time is it in Sydney?", clock(hm("12:00") + 11 * 60));
expectFill("09:00 on Friday in Hanoi", zone("09:00", "Friday", "Hanoi", "London"));
expectFill("02:00 on Wednesday in Hanoi", zone("02:00", "Wednesday", "Hanoi", "London"));
expectFill("How long is the flight", durStr((hm("15:30") - 2 * 60) - hm("08:30")));

// --- Test 2 level up: bảng tính chất tứ giác (kiến thức chuẩn) ---
const QD = {
  Square: { eq4: 1, right: 1, lines: 4, order: 4, diag90: 1, par: 2 },
  Rectangle: { eq4: 0, right: 1, lines: 2, order: 2, diag90: 0, par: 2 },
  Rhombus: { eq4: 1, right: 0, lines: 2, order: 2, diag90: 1, par: 2 },
  Kite: { eq4: 0, right: 0, lines: 1, order: 1, diag90: 1, par: 0, adj: 2 },
  Parallelogram: { eq4: 0, right: 0, lines: 0, order: 2, diag90: 0, par: 2 },
  Trapezium: { eq4: 0, right: 0, lines: 0, order: 1, diag90: 0, par: 1 },
  "Isosceles trapezium": { eq4: 0, right: 0, lines: 1, order: 1, diag90: 0, par: 1 }
};
const find = f => Object.keys(QD).filter(k => f(QD[k]));
expectMC("4 equal sides but its angles are NOT all right angles", find(q => q.eq4 && !q.right).join());
expectFill("lines of symmetry does a square have", String(QD.Square.lines));
expectFill("lines of symmetry does a rhombus", String(QD.Rhombus.lines));
expectFill("lines of symmetry does a kite have", String(QD.Kite.lines));
expectFill("lines of symmetry does a parallelogram", String(QD.Parallelogram.lines));
expectMC("exactly ONE pair of parallel sides", "Trapezium");
if (find(q => q.par === 1).filter(k => !/rapezium/.test(k)).length) fail("bảng tính chất: ngoài trapezium có hình khác 1 cặp song song");
expectFill("rotational symmetry of a rectangle that is not a square", String(QD.Rectangle.order));
const regOrder = n => n;
expectFill("rotational symmetry of a regular hexagon", String(regOrder(6)));
expectFill("rotational symmetry of a regular pentagon", String(regOrder(5)));
expectFill("capital letter H", "2");
expectFill("radius of 7 cm. What is its diameter", 14 + " cm"); expectFill("diameter of 18 cm. What is its radius", 9 + " cm");
expectFill("compass to 3.5 cm", 2 * 3.5 + " cm");
expectMC("Circle X has a radius of 3 cm. Circle Y has a diameter of 8 cm", "Circle Y"); if (!(8 / 2 > 3)) fail("X/Y");
expectMC("NO rotational symmetry (order 1)", "Isosceles triangle (not equilateral)");
expectMC("rotational symmetry of order 4. You turn it 90°", "It looks exactly the same"); if (360 / 4 !== 90) fail("360/4");
// phiếu Q9: bậc đối xứng quay (đa giác đều n cạnh: bậc n; mũi tên hai đầu 2; chữ thập 4)
// phiếu Q2: tính chất
if (QD.Square.eq4 !== 1 || QD.Rectangle.lines !== 2 || QD.Parallelogram.par !== 2 || QD.Kite.adj !== 2) fail("tính chất phiếu Q2");
// phiếu Q4: tứ giác có đường chéo vuông góc
const diag = Object.keys(QD).filter(k => QD[k].diag90 && ["Square", "Rectangle", "Rhombus", "Kite", "Parallelogram"].includes(k)).sort().join(",");
if (diag !== "Kite,Rhombus,Square") fail("Q4: tứ giác đường chéo vuông góc =", diag);
// --- Chặng 3 ---
const wd = 32 / 2 / 4, ln = 3 * wd;
expectFill("perimeter 32 cm. Its length is 3 times its width", wd * ln + " cm²");
const Nt = poly([[0, 0], [7, 0], [7, 3], [10, 3], [10, 6], [0, 6]]);
if (Nt.area !== 10 * 6 - 3 * 3) fail("notch: diện tích ≠ 60 − 9");
expectFill("What is the AREA of the shape that is left", Nt.area + " cm²"); expectFill("PERIMETER of the same shape (10 cm", Nt.perim + " cm");
expectFill("fits exactly inside a square of side 10 cm", 10 / 2 + " cm");
expectFill("square whose perimeter is 24 cm", 24 / 4 / 2 + " cm");
expectMC("area 24 cm² AND perimeter 20 cm", (() => { const it = byQ("area 24 cm² AND perimeter 20 cm"); const ok = it.o.filter(o => { const m = o.match(/^(\d+) cm by (\d+) cm/); return m && m[1] * m[2] === 24 && 2 * (+m[1] + +m[2]) === 20; }); if (ok.length !== 1) fail("câu 24/20: có", ok.length, "phương án thoả"); return ok[0] || ""; })());
expectFill("plane leaves Hanoi at 23:15 on Monday", zone(clock(hm("23:15") + 330), "Tuesday", "Hanoi", "Hanoi"));
{ const tot = hm("23:15") + 330, dd = Math.floor(tot / 1440); if (DAYS[(0 + dd) % 7] !== "Tuesday") fail("ngày hạ cánh Hanoi"); }
expectFill("lands in Tokyo (UTC+9", zone("04:45", "Tuesday", "Hanoi", "Tokyo"));
expectFill("20:00 on Saturday in London", zone("20:00", "Saturday", "London", "Sydney"));
expectFill("05:30 on Sunday in Sydney", zone("05:30", "Sunday", "Sydney", "London"));
expectFill("It is 21:00 in Hanoi (UTC+7)", zone("21:00", "Monday", "Hanoi", "Dubai").slice(0, 5));
expectFill("Maths ends at 14:35", clock(hm("14:35") + 15 + 65));
expectFill("homework from 16:40 to 18:15", durStr(hm("18:15") - hm("16:40") - 20));
const who = (frag, pred, expected) => { const f = find(pred); if (f.join() !== expected) fail("Who am I '" + frag + "': bảng cho", f.join(), "≠", expected); expectMC(frag, expected); };
who("4 equal sides · diagonals meet at 90° · 2 lines", q => q.eq4 && q.diag90 && q.lines === 2 && q.order === 2 && !q.right, "Rhombus");
who("4 right angles · opposite sides equal · 2 lines", q => q.right && q.lines === 2 && q.order === 2 && !q.diag90, "Rectangle");
who("2 pairs of adjacent equal sides · diagonals meet at 90° · exactly 1 line", q => q.adj === 2 && q.diag90 && q.lines === 1 && q.order === 1, "Kite");
// 'lines = order luôn đúng?' → tìm phản ví dụ
const counter = find(q => q.lines !== q.order);
if (!counter.length) fail("không có phản ví dụ cho 'lines luôn = order'"); expectMC("ALWAYS equal to its order of rotational symmetry", "False");
expectFill("every side 5 cm long", 6 * 5 + " cm");
expectFill("lines of symmetry does a regular hexagon", "6");
expectMC("Which statement is TRUE?", "A diameter is always twice as long as a radius of the same circle");

// ---------- (3) cấu trúc ----------
const ids = new Set(); let total = 0, nPh = 0, nOwn = 0, nCv = 0;
const SCOPE = { t1a: "T1", t2a: "T2", t2b: "T2" };
for (const c of CH) {
  for (const it of c.items) {
    total++; const s = it.src || "ph"; if (s === "ph") nPh++; else if (s === "own") nOwn++; else if (s === "cv") nCv++; else fail("src lạ", it.id);
    if (ids.has(it.id)) fail("trùng id", it.id); ids.add(it.id);
    if (!G[it.g]) fail("gem", it.id);
    if (it.k === "mc") { if (!(it.o.length >= 2 && it.c >= 0 && it.c < it.o.length)) fail("mc", it.id); }
    else if (it.k === "fill") { if (!it.accept || !it.accept.length || it.accept.some(a => !a)) fail("fill", it.id); } else fail("kiểu lạ", it.id);
    if (!it.why || !it.ref || !it.q) fail("thiếu why/ref/q", it.id);
    if ((s === "ph" || s === "cv") && !it.pid) fail("câu thuộc phiếu phải có pid", it.id);
    if (s === "own" && it.pid) fail("câu own không được có pid", it.id);
    if (SCOPE[c.id] && it.pid && !it.pid.startsWith(SCOPE[c.id])) fail("cổng phiếu có câu không thuộc phiếu", it.id);
    if (!SCOPE[c.id] && it.pid) fail("cổng level-up có pid", it.id);
    if (it.k === "fill" && /cm|minute|hour/.test(it.accept.join(" ")) && !it.unit && !/(time|clock|arrive|finish|start|at what time|Write the time|local time)/i.test(it.q) && !/^Which two|Which line|Which is/i.test(it.q)) console.log("   (xem lại: câu gõ có đơn vị nhưng chưa đánh unit:true →", it.id + ")");
  }
  const lim = 20;
  console.log(c.id.padEnd(4), String(c.items.length).padStart(3), "câu" + (c.items.length > lim ? "  ⚠ >" + lim : ""), "| mins", c.mins);
  if (c.sections.at(-1)[2] !== c.items.length) fail("SECTION MISMATCH", c.id);
  if (c.items.length > lim) fail("cổng quá dài", c.id);
  if (!(c.mins > 0)) fail("cổng thiếu mins", c.id);
  if (!Z.find(z => z.id === c.zone)) fail("cổng không thuộc khu nào", c.id);
}
console.log("Tổng", total, "câu | giống hệt phiếu", nPh, "| phiếu dạng vẽ đã đổi", nCv, "| câu mới", nOwn);
// hình: mỗi câu phiếu có hình trong bản gốc phải có svg
const needFig = ["T1-Q1a-1", "T1-Q1b-i", "T1-Q2a", "T1-Q3a-i", "T1-Q4a", "T1-Q4b", "T2-Q1a", "T2-Q3sq", "T2-Q5a", "T2-Q8a", "T2-Q9a"];
needFig.forEach(p => { const it = ALL.find(x => x.pid === p); if (!it || !it.svg) fail("câu phiếu có hình nhưng thiếu svg:", p); });
console.log("câu có svg:", ALL.filter(it => it.svg).length, "/", total);
// vị trí đáp án đúng của mc: không dồn 1 chỗ
const pos = [0, 0, 0, 0]; let nmc = 0; CH.forEach(c => c.items.forEach(it => { if (it.k === "mc" && it.o.length === 4) { pos[it.c]++; nmc++; } }));
console.log("phân bố vị trí đáp án mc 4 phương án (A,B,C,D):", pos.join(", "), "| tối đa", Math.round(Math.max(...pos) / nmc * 100) + "%");
if (Math.max(...pos) / nmc > 0.4) fail("đáp án mc dồn >40% một vị trí");
console.log(bad ? "\n=> CÓ " + bad + " LỖI" : "\n=> KHỚP 100% khoá phiếu + mọi đáp án số/hình tính lại bằng máy đều đúng");
process.exit(bad ? 1 : 0);
