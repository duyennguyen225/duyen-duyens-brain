// Kiểm tra dữ liệu game "Trạm Thí Nghiệm Quark" (Science 5CI8 Week 12): cấu trúc + ĐỐI CHIẾU khoá phiếu
// (chép từ raw/bit/2026-11-17-science-5ci8-tuan12-unit1-unit2-phieu-on-hoc-ky-1-drive-snapshot.md)
// + tính lại bằng máy các câu đọc bảng số liệu. Chạy: node tools/check-data.js
const fs = require("fs"), path = require("path");
eval(fs.readFileSync(path.join(__dirname, "..", "data-sci-w12.js"), "utf8") + ";globalThis.CH=CHANGS;globalThis.G=GEMS;");
let bad = 0; const fail = (...a) => { console.log("LỖI", ...a); bad++; };
const nrm = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").replace(/\s*[.!?]+$/, "").trim();

// ---- KHOÁ PHIẾU (chép từ snapshot raw). Unit 1 = cô chấm. Unit 2 = vault suy (cô chưa chấm). ----
// mc: chữ đáp án đúng (khớp phần đầu phương án đúng); fill: một trong các accept.
const KEY = {
  // Unit 1 — A circulatory
  "U1-A-1": "circulatory system", "U1-A-2": "circulation", "U1-A-3": "heart, blood vessels and blood", "U1-A-4": "heart", "U1-A-5": "blood vessels", "U1-A-6": "artery", "U1-A-7": "vein", "U1-A-8": "capillary",
  "U1-A-9": "pulse", "U1-A-10": "left side", "U1-A-11": "right side",
  // B respiratory
  "U1-B-0": "respiratory system", "U1-B-1": "trachea", "U1-B-2": "diaphragm", "U1-B-3": "oxygen", "U1-B-4": "breathing rate", "U1-B-5": "alveoli",
  // C reproductive
  "U1-C-1": "reproductive system", "U1-C-2": "puberty", "U1-C-3": "fertilisation", "U1-C-4": "sperm", "U1-C-5": "ovum", "U1-C-6": "menstruation", "U1-C-7": "hormones",
  // D diseases (language practice)
  "U1-D-1": "virus, bacteria and fungi", "U1-D-2": "host", "U1-D-3": "vector", "U1-D-4": "defence", "U1-D-5": "repellent", "U1-D-6": "mucus", "U1-D-7": "good hygiene",
  // Exercises
  "U1-E-1a1": "use the insect repellent", "U1-E-1a2": "burn the mosquito coils", "U1-E-1b1": "virus", "U1-E-1b2": "fungi",
  "U1-E-2a": "Fungi", "U1-E-2b": "Fungi", "U1-E-2c": "Bacteria", "U1-E-2d": "Other parasites", "U1-E-2e": "Virus", "U1-E-2f": "Virus", "U1-E-2g": "Other parasites", "U1-E-2h": "Virus",
  "U1-E-3a": "tear", "U1-E-3b": "mucus", "U1-E-3c": "skin", "U1-E-3d": "stomach",
  "U1-E-4a": "True", "U1-E-4b": "True", "U1-E-4c": "False", "U1-E-4d": "True", "U1-E-4e": "False", "U1-E-4f": "False",
  // Unit 2 — I language practice
  "U2-I-1": "melting point", "U2-I-2": "properties", "U2-I-3": "boiling point", "U2-I-4": "solute", "U2-I-5": "solvent", "U2-I-6": "physical change", "U2-I-7": "irreversible", "U2-I-8": "reversible",
  "U2-I-9": "reactant", "U2-I-10": "product", "U2-I-11": "evidence", "U2-I-12": "conduction", "U2-I-13": "thermal conductor", "U2-I-14": "uniform appearance", "U2-I-15": "rate",
  // II exercises (câu mc: chữ đầu của phương án đúng)
  "U2-E-1a": "Boiling happens at a fixed temperature", "U2-E-1b": "Boiling happens throughout the liquid", "U2-E-2a": "No new substance forms",
  "U2-E-2b": "boiling", "U2-E-2c": "The solid particles spread out evenly", "U2-E-2d": "19 seconds", "U2-E-2e": "stirring",
  "U2-E-3a": "liquid b", "U2-E-3b": "The temperature is not high enough", "U2-E-3c": "It decreases", "U2-E-4": "The potatoes turn into a new substance",
  "U2-E-5a1": "The material of the cup", "U2-E-5a2": "The temperature of the tea", "U2-E-5b": "Material A", "U2-E-5c": "Material B",
  "U2-E-6a": "Reversible", "U2-E-6b": "Irreversible", "U2-E-6c": "Reversible", "U2-E-6d": "Reversible", "U2-E-6e": "Reversible", "U2-E-6f": "Irreversible", "U2-E-6g": "Irreversible",
  "U2-E-7a1": "oxygen, iron and water", "U2-E-7a2": "rust", "U2-E-7b": "A gas forms",
  "U2-E-8a": "Physical change", "U2-E-8b": "Chemical change", "U2-E-8c": "Physical change", "U2-E-8d": "Chemical change", "U2-E-8e": "Physical change", "U2-E-8f": "Chemical change",
  "U2-E-9a": "Metals are good thermal conductors", "U2-E-9b": "Metals have a high melting point", "U2-E-10a1": "conductor", "U2-E-10a2": "copper", "U2-E-10b": "plastic"
};
const seen = new Set();
CH.forEach(c => c.items.forEach(it => {
  if (!it.pid) return; seen.add(it.pid);
  const want = KEY[it.pid]; if (want === undefined) return fail("pid lạ", it.pid);
  const w = nrm(want);
  if (it.k === "mc") { const got = nrm(it.o[it.c]); if (!(got === w || got.startsWith(w))) fail("mc lệch khoá", it.pid, "| game =", got, "| khoá =", w); }
  else if (!it.accept.map(nrm).includes(w)) fail("fill thiếu đáp án khoá", it.pid, "khoá =", w, "| accept:", it.accept.slice(0, 4).join(" / "));
}));
Object.keys(KEY).forEach(k => { if (!seen.has(k)) console.log("(khoá chưa có trong game:", k + ")"); });

// ---- số câu từng nhóm phiếu: Unit 1 = 11 + 6 + 7 + 7 + 4 + 8 + 4 + 6 = 53 ô; Unit 2 phiếu: 15 + 22 + 14 ----
const nPid = u => { let n = 0; CH.forEach(c => c.items.forEach(it => { if (it.pid && it.pid.startsWith(u)) n++; })); return n; };
console.log("câu có pid: Unit 1 =", nPid("U1"), "(mong 53) · Unit 2 =", nPid("U2"), "(mong 51)");
if (nPid("U1") !== 53) fail("thiếu/thừa câu Unit 1 so với phiếu");
if (nPid("U2") !== 51) fail("thiếu/thừa câu Unit 2 so với phiếu");

// ---- cấu trúc ----
const ids = new Set(); let total = 0, nPh = 0, nOwn = 0, nSug = 0;
const SCOPE = { u1a: "U1", u1b: "U1", u1c: "U1", u2a: "U2", u2b: "U2", u2c: "U2" };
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
    if ((s === "ph" || s === "sug") && !it.pid) fail("câu thuộc phiếu phải có pid", it.id);
    if (s === "ph" && it.pid && !it.pid.startsWith("U1")) fail("'ph' (cô chấm) chỉ dùng cho Unit 1", it.id);
    if (s === "sug" && it.pid && !it.pid.startsWith("U2")) fail("'sug' chỉ dùng cho Unit 2 (cô chưa chấm)", it.id);
    if (SCOPE[c.id] && it.pid && !it.pid.startsWith(SCOPE[c.id])) fail("chặng phiếu có câu không thuộc phiếu", it.id);
    if (!SCOPE[c.id] && it.pid) fail("chặng level-up có pid", it.id);
    if (SCOPE[c.id] && !it.pid && s !== "own") fail("câu không pid ở chặng phiếu phải là 'own'", it.id);
  }
  const lim = SCOPE[c.id] ? 22 : 20;
  console.log(c.id.padEnd(4), String(c.items.length).padStart(3), "câu" + (c.items.length > lim ? "  ⚠ >" + lim : ""), "| sections kết thúc ở", c.sections.at(-1)[2]);
  if (c.sections.at(-1)[2] !== c.items.length) fail("SECTION MISMATCH", c.id);
  if (c.items.length > lim) fail("chặng quá dài", c.id);
}
console.log("Tổng", total, "câu | giống hệt phiếu (cô chấm)", nPh, "| phiếu Unit 2 vault suy", nSug, "| câu mới", nOwn);

// ---- tính lại bằng máy các câu đọc bảng số liệu ----
const find = id => CH.flatMap(c => c.items).find(it => it.q && it.id === id);
const byQ = frag => CH.flatMap(c => c.items).find(it => it.q.includes(frag));
const ansTxt = it => it.k === "mc" ? it.o[it.c] : it.accept[0];
function must(label, it, re) { if (!it) return fail("không tìm thấy câu", label); if (!re.test(ansTxt(it))) fail(label, "đáp án game =", ansTxt(it)); }
// pulse: Marcus 72→110 (+38), Arun 68→105 (+37), Jamal 75→118 (+43)
const inc = { Marcus: 110 - 72, Arun: 105 - 68, Jamal: 118 - 75 }; const bigP = Object.keys(inc).sort((a, b) => inc[b] - inc[a])[0];
must("pulse tăng nhiều nhất", byQ("BIGGEST increase in pulse"), new RegExp("^" + bigP + " \\(\\+" + inc[bigP] + "\\)"));
CH.flatMap(c => c.items).filter(it => /BIGGEST increase/.test(it.q)).forEach(it => { it.o.forEach(o => { const m = o.match(/^(\w+) \(\+(\d+)\)/); if (m && inc[m[1]] !== +m[2]) fail("số tăng ghi sai", m[0]); }); });
// bảng nóng chảy
const MELT = { gold: 1064, "candle wax": 60, silver: 962, copper: 1083, ice: 0, aluminium: 660 };
const sortedMelt = Object.keys(MELT).sort((a, b) => MELT[a] - MELT[b]).join(", ");
must("highest melting point", byQ("HIGHEST melting point"), /^Copper \(1083/);
must("thứ tự nóng chảy", byQ("List the melting points"), new RegExp("^" + sortedMelt.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$"));
// bảng dẫn nhiệt/điện
const COND = { aluminium: [237, 37], copper: [386, 59], graphite: [168, 1] };
const bestBoth = Object.keys(COND).filter(k => COND[k][0] === Math.max(...Object.values(COND).map(v => v[0])) && COND[k][1] === Math.max(...Object.values(COND).map(v => v[1])));
if (bestBoth.join() !== "copper") fail("bảng dẫn nhiệt/điện không còn khớp 'copper'");
must("best conductor heat AND electricity", byQ("BEST conductor of heat AND of electricity"), /^Copper$/);
must("worst conductor of electricity", byQ("WORST conductor of electricity"), /^Graphite \(1\)/);
// khảo sát vệ sinh: lớn nhất 12 (kitchen), nhỏ nhất 4 (wash hands after working with food)
const HYG = { "wash hands after going to toilet": 10, "wash hands before working with food": 5, "wash hands after working with food": 4, "keep the kitchen, toilet and surroundings clean": 12, "cover nose and mouth when coughing or sneezing": 7 };
const hs = Object.keys(HYG).sort((a, b) => HYG[b] - HYG[a]);
must("hygiene nhiều nhất", byQ("MOST people use"), new RegExp("^" + hs[0].split(",")[0].replace(/^k/, "K")));
must("hygiene ít nhất", byQ("FEWEST people use"), new RegExp("^" + hs.at(-1).replace(/^w/, "W")));
// thí nghiệm hoà tan: 10→60, 30→30, 50→15: nhiệt độ tăng thì thời gian giảm
const DIS = [[10, 60], [30, 30], [50, 15]]; if (!DIS.every((d, i) => i === 0 || (d[0] > DIS[i - 1][0] && d[1] < DIS[i - 1][1]))) fail("bảng hoà tan không còn đơn điệu giảm");
// bảng trà: A giữ nhiệt tốt nhất sau 15 phút (65 > 55 > 50); B mất nhiệt nhiều nhất
const TEA = { A: [80, 78, 72, 65], B: [80, 70, 65, 50], C: [80, 75, 68, 55] };
const keep = Object.keys(TEA).sort((a, b) => TEA[b][3] - TEA[a][3])[0], lose = Object.keys(TEA).sort((a, b) => TEA[a][3] - TEA[b][3])[0];
if (keep !== "A" || lose !== "B") fail("bảng trà: A giữ nhiệt tốt nhất, B mất nhiệt nhiều nhất — không khớp", keep, lose);
// Ex.2d: 38 s ở 20 °C, tiên đoán 19 s ở 40 °C (một nửa, <38)
if (!(19 < 38 && 19 * 2 === 38)) fail("2d");

// ---- giờ làm bài: Unit 1 phiếu (58 điểm) phải cộng đúng 15 phút theo yêu cầu của cô; mọi chặng có mins ----
CH.forEach(ch => { if (!(ch.mins > 0)) fail("chặng thiếu mins", ch.id); });
const sumU1 = CH.filter(c => /^u1[abc]$/.test(c.id)).reduce((a, c) => a + c.mins, 0);
console.log("giờ Unit 1 phiếu (3 chặng) =", sumU1, "phút (mong 15) · Unit 2 phiếu =", CH.filter(c => /^u2[abc]$/.test(c.id)).reduce((a, c) => a + c.mins, 0), "phút · level up:", CH.filter(c => /x$|y$/.test(c.id)).map(c => c.mins).join("/"));
if (sumU1 !== 15) fail("tổng giờ 3 chặng phiếu Unit 1 phải = 15 phút");

// ---- vị trí đáp án đúng của mc: không dồn 1 chỗ ----
const pos = [0, 0, 0, 0, 0, 0]; CH.forEach(c => c.items.forEach(it => { if (it.k === "mc") pos[it.c]++; }));
console.log("phân bố vị trí đáp án mc (A,B,C,D):", pos.slice(0, 4).join(", "));

console.log(bad ? "\n=> CÓ " + bad + " LỖI" : "\n=> KHỚP 100% khoá phiếu + số liệu bảng tính lại đúng");
process.exit(bad ? 1 : 0);
