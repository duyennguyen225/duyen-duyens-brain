// DỮ LIỆU GAME "Kho Báu Hoàng Gia — Math Tuần 8" (Bool, lớp 2CI3, Cambridge Maths Stage 2). Tách khỏi khung trang (index.html).
// NGUỒN (ghi trên từng câu bằng `ref`):
//   Chặng 1 = giống hệt phiếu Week 1/6/7/8 + sách Cambridge (LB tr.102-121, WB tr.124-129) + từ vựng chính tả. Nguồn: raw/bool/2026-11-01-math-phieu-w678-sach-cam-kien-thuc-tuan8-drive-snapshot.md
//   Chặng 2 = đề MỚI do vault biến hoá từ cùng kiến thức (số khác, tình huống khác, nâng cao nhẹ) — đáp án do vault tự tính, kiểm bằng tools/check-data.js.
// Thuộc tính kiểm máy: num (số→chữ), wnum (chữ→số), rnd (làm tròn), date (ngày), chk ([biểu thức, giá trị]).
// Quy tắc đơn vị: câu có `unit:true` phải gõ kèm đơn vị (cô trừ 0,5đ/câu nếu thiếu — lỗi thật của Bool ở phiếu tuần 6).

const GEMS = {
  canthan:   { name: "Hồng Ngọc Cẩn Thận",   color: "#ff3fa4", why: "gõ đúng từng chữ cái" },
  kiennhan:  { name: "Tím Lilac Kiên Nhẫn",   color: "#b98cff", why: "nhớ đúng số, ngày, phép tính" },
  tinhmat:   { name: "Vàng Tinh Mắt",         color: "#ffd166", why: "nhìn hình, đếm đúng" },
  tinhtao:   { name: "Lam Ngọc Tỉnh Táo",     color: "#6ec6ff", why: "đọc kỹ đề, chọn đúng" },
  thongminh: { name: "Ngọc Bích Thông Minh",  color: "#5eead4", why: "suy luận, nâng cao" }
};

// ---------- hàm dựng câu ----------
const mc   = (q, o, c, why, ref, x) => Object.assign({ k: "mc", g: "tinhtao", max: 1, q, o, c, why, ref }, x || {});
const fill = (q, accept, why, ref, x) => Object.assign({ k: "fill", g: "kiennhan", max: 1, q, accept: [].concat(accept), why, ref }, x || {});
const sp   = (q, w, why, ref, x) => fill(q, w, why, ref, Object.assign({ g: "canthan", sp: true }, x || {}));

// ---------- hình SVG ----------
const SV = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">${inner}</svg>`;
function tallyG(n, x, y) {            // n vạch kiểu gạch 5
  let s = ""; const g = Math.floor(n / 5), r = n % 5;
  for (let i = 0; i < g; i++) { const x0 = x + i * 44; for (let k = 0; k < 4; k++) s += `<line x1="${x0 + k * 8}" y1="${y}" x2="${x0 + k * 8}" y2="${y + 30}" stroke="#222" stroke-width="2.5"/>`; s += `<line x1="${x0 - 4}" y1="${y + 24}" x2="${x0 + 30}" y2="${y + 6}" stroke="#222" stroke-width="2.5"/>`; }
  const x0 = x + g * 44; for (let k = 0; k < r; k++) s += `<line x1="${x0 + k * 8}" y1="${y}" x2="${x0 + k * 8}" y2="${y + 30}" stroke="#222" stroke-width="2.5"/>`;
  return s;
}
const tally = n => SV(Math.max(120, Math.ceil(n / 5) * 44 + 30), 44, tallyG(n, 12, 7));
function tallyRows(rows) { let s = ""; rows.forEach((r, i) => { s += `<text x="8" y="${i * 46 + 30}" font-size="15" fill="#222" font-weight="700">${r[0]}</text>` + tallyG(r[1], 100, i * 46 + 8); }); return SV(100 + Math.ceil(Math.max(...rows.map(r => r[1])) / 5) * 44 + 20, rows.length * 46 + 6, s); }
function ruler(a, b) {                // thước 0-15 cm, thanh từ a đến b
  const X = 22, U = 28; let s = `<rect x="${X + a * U}" y="6" width="${(b - a) * U}" height="12" fill="#555"/><rect x="${X - 6}" y="22" width="${15 * U + 12}" height="38" fill="#f4f0e0" stroke="#333"/>`;
  for (let i = 0; i <= 15; i++) s += `<line x1="${X + i * U}" y1="22" x2="${X + i * U}" y2="38" stroke="#222" stroke-width="1.6"/><text x="${X + i * U}" y="54" font-size="12" text-anchor="middle" fill="#222">${i}</text>`;
  return SV(15 * U + X + 16, 66, s);
}
function rulerLines(lines) {          // thước 0-10 cm + các đoạn thẳng bắt đầu từ 0
  const X = 22, U = 30; let s = "";
  lines.forEach((l, i) => { const y = 14 + i * 28; s += `<text x="0" y="${y - 4}" font-size="12" fill="#222">${l[0]}</text><line x1="${X}" y1="${y}" x2="${X + l[1] * U}" y2="${y}" stroke="#222" stroke-width="3"/><line x1="${X}" y1="${y - 6}" x2="${X}" y2="${y + 6}" stroke="#222" stroke-width="2"/><line x1="${X + l[1] * U}" y1="${y - 6}" x2="${X + l[1] * U}" y2="${y + 6}" stroke="#222" stroke-width="2"/>`; });
  const y0 = lines.length * 28 + 6; s += `<rect x="${X - 6}" y="${y0}" width="${10 * U + 12}" height="36" fill="#f4f0e0" stroke="#333"/>`;
  for (let i = 0; i <= 10; i++) s += `<line x1="${X + i * U}" y1="${y0}" x2="${X + i * U}" y2="${y0 + 16}" stroke="#222" stroke-width="1.6"/><text x="${X + i * U}" y="${y0 + 30}" font-size="12" text-anchor="middle" fill="#222">${i}</text>`;
  return SV(10 * U + X + 16, y0 + 42, s);
}
function arr(rows, cols) { let s = ""; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) s += `<circle cx="${20 + c * 30}" cy="${18 + r * 30}" r="11" fill="#7a7a8c" stroke="#333"/>`; return SV(cols * 30 + 14, rows * 30 + 8, s); }
function blocks(t, o) {               // t thanh chục + o khối lẻ
  let s = ""; for (let i = 0; i < t; i++) { const x = 8 + i * 22; s += `<rect x="${x}" y="6" width="16" height="80" fill="#7fd3e6" stroke="#2a7f93"/>`; for (let k = 1; k < 10; k++) s += `<line x1="${x}" y1="${6 + k * 8}" x2="${x + 16}" y2="${6 + k * 8}" stroke="#2a7f93"/>`; }
  const ox = 8 + t * 22 + 14; for (let j = 0; j < o; j++) s += `<rect x="${ox + (j % 5) * 20}" y="${50 + Math.floor(j / 5) * 20}" width="16" height="16" fill="#ff6b6b" stroke="#a33"/>`;
  return SV(Math.max(160, ox + 5 * 20 + 10), 94, s);
}
const MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
function calPre(y, m) {               // lịch dạng chữ (S M T W T F S)
  const first = new Date(y, m - 1, 1).getDay(), n = new Date(y, m, 0).getDate();
  let s = MON[m - 1] + " " + y + "\n S  M  T  W  T  F  S\n" + "   ".repeat(first);
  for (let d = 1; d <= n; d++) { s += String(d).padStart(2, " ") + " "; if ((first + d) % 7 === 0) s += "\n"; }
  return s.replace(/\s+$/, "");
}
const calOf = list => list.map(a => calPre(a[0], a[1])).join("\n\n");
const MENU = "Lunch Café Menu\nFood: Sandwich US$4 · Salad US$3 · Cake US$2\nDrinks: Tea US$1 and 20c · Coffee US$1 and 80c · Hot Chocolate US$2 and 30c";
const BASE = "raw/bool/…-math-phieu-w678-… ";

// ---------- bộ dựng chặng ----------
function chang(o) {
  const items = [], sections = [];
  o.secs.forEach(([name, list]) => { const a = items.length; list.forEach(it => items.push(it)); sections.push([name, a, items.length]); });
  items.forEach((it, i) => { it.n = i + 1; it.id = o.id + "-" + (i + 1); });
  return Object.assign({}, o, { items, sections });
}

// =====================================================================
// CHẶNG 1 — GIỐNG HỆT PHIẾU + SÁCH + TỪ VỰNG CHÍNH TẢ
// =====================================================================
const NUMW = [   // số → chữ (sách 8.1)
  [blocks(8, 4), "eighty-four", 84, "LB tr.118 · Ex 8.1 câu 1a"], [blocks(5, 7), "fifty-seven", 57, "LB tr.118 · câu 1b"],
  [null, "ninety-three", 93, "LB tr.118 · câu 1c"], [null, "thirty-one", 31, "LB tr.118 · câu 1d"],
  [blocks(5, 3), "fifty-three", 53, "WB tr.124 · câu 1a"], [blocks(7, 1), "seventy-one", 71, "WB tr.124 · câu 1b"],
  [null, "twenty-nine", 29, "WB tr.124 · câu 1c"], [null, "forty-seven", 47, "WB tr.124 · câu 1d"]
].map(a => sp(a[0] ? "Viết số được biểu diễn bằng chữ (thanh = 10, khối lẻ = 1)." : `Viết số ${a[2]} bằng chữ.`, a[1], `${a[2]} = ${a[1]}. Số có 2 chữ số: chục + gạch nối (hyphen) + đơn vị.`, a[3], { num: a[2], svg: a[0] || undefined, g: "canthan" }));
[["Forty-two add twenty equals ___ (viết kết quả bằng chữ)", "sixty-two", 62, "WB tr.127 · Challenge 10a"], ["Seventy-six subtract five equals ___ (bằng chữ)", "seventy-one", 71, "WB tr.127 · 10b"],
 ["Fifty-one add eight equals ___ (bằng chữ)", "fifty-nine", 59, "WB tr.127 · 10c"], ["Ninety-seven subtract fifty equals ___ (bằng chữ)", "forty-seven", 47, "WB tr.127 · 10d"],
 ["37 + 20 = 57. Viết kết quả 57 bằng chữ.", "fifty-seven", 57, "WB tr.128 · câu 11a"], ["99 − 7 = ___ . Viết kết quả bằng chữ.", "ninety-two", 92, "WB tr.128 · câu 11b"]
].forEach(a => NUMW.push(sp(a[0], a[1], `Kết quả là ${a[2]} → ${a[1]}.`, a[3], { num: a[2] })));

const WNUM = [["forty-two", 42, "LB tr.119 · Ex 8.1 câu 2a"], ["seventy-six", 76, "LB tr.119 · 2b"], ["twenty-five", 25, "LB tr.119 · 2c"], ["sixty-eight", 68, "LB tr.119 · 2d"],
  ["eighty-six", 86, "WB tr.125 · câu 2a"], ["thirty-four", 34, "WB tr.125 · 2b"], ["forty-seven", 47, "WB tr.125 · 2c"], ["sixty-two", 62, "WB tr.125 · 2d"],
  ["forty-one", 41, "WB tr.125 · câu 3a (vẽ counters 4 chục 1 đơn vị)"], ["thirty-six", 36, "WB tr.125 · câu 3b (3 chục 6 đơn vị)"]
].map(a => fill(`Đọc chữ rồi viết số: ${a[0]}`, String(a[1]), `${a[0]} = ${a[1]}.`, a[2], { wnum: a[1], g: "kiennhan" }));

const RND = [];
RND.push(fill("Round 74 to the nearest 10.", "70", "74 gần 70 hơn 80 → 74 làm tròn thành 70 (71-74 xuống, 75-79 lên).", "LB tr.120 · Worked example 1", { rnd: 74 }));
[64, 72, 81, 56, 49, 23, 27, 35, 30].forEach(n => RND.push(fill(`Làm tròn ${n} đến chục gần nhất.`, String(Math.floor((n + 5) / 10) * 10), `${n} → ${Math.floor((n + 5) / 10) * 10}. Nhìn chữ số hàng đơn vị: 0-4 xuống, 5-9 lên.`, "LB tr.120 · Ex 8.1 câu 4", { rnd: n })));
[51, 68, 45, 37, 25, 92].forEach(n => RND.push(fill(`Làm tròn ${n} đến chục gần nhất.`, String(Math.floor((n + 5) / 10) * 10), `${n} → ${Math.floor((n + 5) / 10) * 10}. Chữ số hàng đơn vị là ${n % 10}: ${n % 10 >= 5 ? "từ 5 trở lên → lên" : "dưới 5 → xuống"}.`, "WB tr.125 · Ex 8.1 câu 4", { rnd: n })));
RND.push(fill("Round 58 centimetres to the nearest 10 centimetres.", ["60 centimetres", "60 centimeters", "60 cm"], "58 → 60. Nhớ ghi đơn vị centimetres!", "WB tr.128 · câu 12", { rnd: 58, unit: true }));
RND.push(fill("Round 94 centimetres to the nearest 10 centimetres.", ["90 centimetres", "90 centimeters", "90 cm"], "94 → 90 (chữ số 4 < 5).", "WB tr.128 · câu 12", { rnd: 94, unit: true }));
RND.push(fill("Round 26 metres to the nearest 10 metres.", ["30 metres", "30 meters", "30 m"], "26 → 30 (chữ số 6 ≥ 5, làm tròn lên).", "WB tr.129 · câu 13", { rnd: 26, unit: true }));
RND.push(fill("Round 45 metres to the nearest 10 metres.", ["50 metres", "50 meters", "50 m"], "45 → 50 (chữ số 5 làm tròn lên).", "WB tr.129 · câu 13", { rnd: 45, unit: true }));
RND.push(fill("A number rounded to the nearest 10 is 60. What could the number be? (gõ một số, từ 55 đến 64)", ["55", "56", "57", "58", "59", "60", "61", "62", "63", "64"], "Các số 55, 56, …, 64 đều làm tròn thành 60.", "LB tr.120 · câu 5"));
RND.push(fill("A number rounds to 50. When 1 is added, it rounds to 60. What is the number?", "54", "54 → 50; 54 + 1 = 55 → 60. Số duy nhất là 54.", "WB tr.126 · câu 7", { g: "thongminh" }));
RND.push(mc("Zara làm tròn 50 thành 60 vì nhớ 'số 5 luôn làm tròn lên'. Giúp Zara hiểu lỗi: đúng cách nói nào?", ["50 đã là số tròn chục rồi, nên làm tròn vẫn là 50. Quy tắc 'số 5 làm tròn lên' chỉ áp dụng cho chữ số hàng đơn vị.", "50 làm tròn thành 60 là đúng", "50 làm tròn thành 40", "Không thể làm tròn số 50"], 0, "50 có hàng đơn vị là 0 → giữ nguyên 50.", "WB tr.127 · câu 8", { g: "thongminh" }));

const REG = [
  fill("31 = 3 tens and 1 one. Regroup: 31 = 2 tens and ___ ones.", "11", "Mượn 1 chục = 10 đơn vị: 20 + 11 = 31.", "LB tr.121 · câu 6"),
  fill("31 = 1 ten and ___ ones.", "21", "10 + 21 = 31.", "LB tr.121 · câu 6"),
  fill("31 = 0 tens and ___ ones.", "31", "0 chục thì cả 31 là đơn vị.", "LB tr.121 · câu 6"),
  fill("Có tất cả bao nhiêu cách regroup 31 bằng chục và đơn vị? (3 chục 1 · 2 chục 11 · 1 chục 21 · 0 chục 31)", "4", "Số cách = số chục + 1 = 3 + 1 = 4.", "LB tr.121 · câu 6 (Find 4 different ways)", { g: "thongminh" }),
  fill("Arun nói: 21 = 2 tens 1 one, 2 + 1 = 3 nên chỉ có ___ cách regroup 21.", "3", "21: 2 chục 1 · 1 chục 11 · 0 chục 21 = 3 cách ✓ (Arun đúng với 21).", "LB tr.121 · Let's investigate", { g: "thongminh" }),
  fill("24 = 1 ten and ___ ones.", "14", "10 + 14 = 24.", "WB tr.126 · câu 5"),
  fill("24 = 0 tens and ___ ones.", "24", "0 chục → 24 đơn vị.", "WB tr.126 · câu 5"),
  fill("Split 84 into tens and ones: 84 = 80 + ___", "4", "84 = 8 chục + 4 đơn vị.", "LB tr.116 · Getting started câu 1", { chk: ["80+4", 84] }),
  fill("Split 37: 37 = 30 + ___", "7", "37 = 3 chục + 7 đơn vị.", "LB tr.116 · Getting started câu 1", { chk: ["30+7", 37] }),
  fill("Split 65: 65 = 60 + ___", "5", "65 = 6 chục + 5 đơn vị.", "LB tr.116 · Getting started câu 1", { chk: ["60+5", 65] }),
  fill("Regroup 35 into 3 numbers: 35 = 10 + 10 + ___", "15", "35 − 20 = 15.", "WB tr.127 · câu 9", { chk: ["10+10+15", 35] }),
  fill("Regroup 35 into 3 numbers: 35 = 20 + 10 + ___", "5", "35 − 30 = 5.", "WB tr.127 · câu 9", { chk: ["20+10+5", 35] }),
  fill("49 regrouped into 3 numbers, one is 23. Two other numbers add up to ___ .", "26", "49 − 23 = 26 (VD 20 + 6, 13 + 13…).", "WB tr.129 · câu 14", { chk: ["49-23", 26], g: "thongminh" }),
  fill("Share 20 strawberries between 5 bowls: 20 ÷ 5 = ___", "4", "20 chia đều 5 bát → mỗi bát 4.", "LB tr.116 · Getting started câu 2", { chk: ["20/5", 4] })
];

const VMONEY = [["đồng xu 1 cent", "penny"], ["đồng xu 5 cents", "nickel"], ["đồng xu 10 cents", "dime"], ["đồng xu 25 cents (1/4 đô-la)", ["quarter", "quarter dollar"]], ["đồng xu 50 cents", "half dollar"],
  ["tờ tiền giấy", "banknote"], ["đồng xu (kim loại)", "coin"], ["đô-la", "dollar"], ["xu (cent), số nhiều", "cents"], ["tổng (total)", "total"], ["giá trị", "value"], ["còn lại", "left"],
  ["tổng cộng, tất cả (alt…)", "altogether"], ["giá tiền", "price"], ["tiền tệ", "currency"], ["bánh mì kẹp", "sandwich"], ["rau trộn", "salad"], ["cà phê", "coffee"], ["trà", "tea"], ["bánh ngọt", "cake"], ["sô-cô-la nóng (2 từ)", "hot chocolate"]
].map(a => sp(`Từ tiếng Anh của: ${a[0]}`, a[1], `${[].concat(a[1])[0]} — từ vựng Unit 6 Money / thực đơn Lunch Café.`, "LB tr.104 · Unit 6 + phiếu Week 8"));

const DAYS = [["thứ Hai", "Monday"], ["thứ Ba", "Tuesday"], ["thứ Tư", "Wednesday"], ["thứ Năm", "Thursday"], ["thứ Sáu", "Friday"], ["thứ Bảy", "Saturday"], ["Chủ nhật", "Sunday"]];
const VCAL = MON.map((m, i) => sp(`Tháng ${i + 1} trong tiếng Anh (${String(i + 1).padStart(2, "0")})`, m, `Tháng ${i + 1} = ${m} (viết HOA chữ đầu).`, "Phiếu Week 7 · Months in numbers"))
  .concat(DAYS.map(d => sp(`${d[0]} trong tiếng Anh`, d[1], `${d[0]} = ${d[1]}.`, "LB tr.109 · Getting started")));

const ORD = [[2, "2nd"], [3, "3rd"], [4, "4th"], [11, "11th"], [12, "12th"], [13, "13th"], [21, "21st"], [22, "22nd"], [23, "23rd"], [31, "31st"]]
  .map(a => fill(`Viết ngày ${a[0]} dạng thứ tự (ordinal), VD ngày 5 → 5th.`, a[1], a[0] > 10 && a[0] < 14 ? "Cẩn thận: 11th, 12th, 13th — dù kết thúc 1, 2, 3 vẫn là th!" : "Watch out: 1st 2nd 3rd · 21st 22nd 23rd · 31st — nhưng 11th 12th 13th.", "Phiếu Week 7 · Ordinal numbers", { g: "canthan" }));
ORD.push(fill("Which ordinal number is the first Sunday in October 2026?", "4th", "Tháng 10/2026: thứ Năm 1, thứ Sáu 2, thứ Bảy 3, Chủ nhật 4 → 4th.", "Phiếu Week 8 · câu 6a", { ctxPre: calPre(2026, 10), date: [2026, 10, 4], dow: 0 }));
const VTIME = [["giây", "second"], ["phút", "minute"], ["giờ", "hour"], ["ngày", "day"], ["tuần", "week"], ["tháng (đơn vị thời gian)", "month"], ["năm", "year"], ["cuốn lịch", "calendar"], ["ngày tháng (date)", "date"], ["cuối tuần", "weekend"], ["hôm qua", "yesterday"], ["ngày mai", "tomorrow"], ["hôm nay", "today"]]
  .map(a => sp(`Từ tiếng Anh của: ${a[0]}`, a[1], `${a[1]} — Unit 7 Time.`, "LB tr.109-111 · Unit 7"));
const VMATH = [["centimét", ["centimetres", "centimeters"]], ["mét", ["metres", "meters"]], ["cái thước", "ruler"], ["dài hơn", "longer"], ["ngắn hơn", "shorter"], ["dài nhất", "longest"], ["ngắn nhất", "shortest"],
  ["vạch đếm (tally)", "tally"], ["mảng chấm (array)", "array"], ["gấp đôi", "double"], ["phép nhân", "multiplication"], ["cộng lặp lại (2 từ)", "repeated addition"], ["sơ đồ Carroll (2 từ)", "carroll diagram"],
  ["có sọc", "striped"], ["tia số / trục số (2 từ)", "number line"], ["làm tròn", ["round", "rounding"]], ["gần nhất", "nearest"], ["nhóm lại (tách số)", "regroup"], ["dấu gạch nối", "hyphen"], ["đơn vị / số lẻ (odd)", "odd"]]
  .map(a => sp(`Từ tiếng Anh của: ${a[0]}`, a[1], `${[].concat(a[1])[0]} — từ vựng Cambridge Maths Stage 2.`, "Phiếu Week 1/6/8 + LB Unit 8"));

// ----- Phiếu Week 8 -----
const W8 = [
  fill("What is the total amount of money? (Hình: 1 tờ US$20, 1 tờ US$1, và 3 đồng: half dollar, nickel, penny)", ["US$21 and 56c", "$21 and 56c", "US$21 and 56 cents", "21 dollars and 56 cents", "US$21.56", "$21.56"], "20 + 1 = US$21; xu: 50c + 5c + 1c = 56c → US$21 and 56c. (Bool đúng câu này.)", "Phiếu Week 8 · câu 1", { unit: true, g: "kiennhan" }),
  fill("Ms. Linh buys a cup of tea. Show ONE way Ms. Linh can pay. (Gợi ý: 1 tờ US$1 và 2 đồng dime)", ["US$1 and 2 dimes", "$1 and 2 dimes", "1 dollar and 2 dimes", "one dollar and two dimes", "US$1 and two dimes"], "Tea = US$1 and 20c. 'Show one way' = chỉ ra tờ/đồng cụ thể: 1 tờ US$1 + 2 dimes (2 × 10c). Chép lại giá 'US$1 and 20c' là CHƯA trả lời — cô đã sửa lỗi này của Bool.", "Phiếu Week 8 · câu 2a", { ctx: MENU, g: "tinhtao" }),
  fill("Ms. Luong buys a SALAD. She uses TWO banknotes to pay. What are the banknotes?", ["US$2 and US$1", "US$1 and US$2", "$2 and $1", "$1 and $2", "US$2 and 1 US$1"], "Salad = US$3 = US$2 + US$1 (hai tờ).", "Phiếu Week 8 · câu 2b", { ctx: MENU }),
  fill("Mr. Liam spends US$10 buying a SANDWICH. How much does he have LEFT?", ["US$6", "$6", "6 dollars", "6 US dollars"], "Sandwich = US$4. 10 − 4 = 6 → US$6. Bool từng trả lời '1 penny and 1 nickel' — đó là xu, không phải 6 đô-la!", "Phiếu Week 8 · câu 2c", { ctx: MENU, unit: true, chk: ["10-4", 6] }),
  fill("Tue An has 5 SAME US banknotes. Hung Son has 1 US banknote. They have the same total amount. Tue An's banknotes are ___ (viết: số tờ + loại tờ, VD 3 US$2)", ["5 US$1", "5 x US$1", "5 US$1 banknotes", "five US$1 banknotes", "5 × US$1"], "Tue An có 5 tờ giống nhau; Hung Son chỉ 1 tờ, tổng bằng nhau → An: 5 tờ US$1 = US$5.", "Phiếu Week 8 · câu 3", { g: "thongminh" }),
  fill("…Hung Son's banknote is ___ (1 tờ, cùng tổng tiền với Tue An)", ["1 US$5", "US$5", "$5", "1 x US$5", "one US$5"], "5 × US$1 = US$5 = 1 tờ US$5.", "Phiếu Week 8 · câu 3", { g: "thongminh", chk: ["5*1", 5] }),
  fill("Calendar 2026: 14/7/26 is a ___ (thứ mấy, gõ tiếng Anh)", "Tuesday", "Tháng 7/2026: thứ Tư 1, 8, 15 → ngày 14 là Tuesday.", "Phiếu Week 8 · câu 4", { ctxPre: calPre(2026, 7), date: [2026, 7, 14], dow: 2 }),
  fill("Today is Thursday, 7th May 2026. Ms. Mira's party is 1 week later. Write the date IN WORDS.", ["Thursday, 14th May 2026", "Thursday 14th May 2026"], "1 tuần sau = +7 ngày → cùng thứ: Thursday, 14th May. Bool từng viết Tuesday — nhớ: +7 ngày thì thứ không đổi!", "Phiếu Week 8 · câu 5", { ctxPre: calPre(2026, 5), date: [2026, 5, 14], dow: 4, g: "kiennhan" }),
  fill("Write the ordinal number for the FIRST SUNDAY in October. (Dùng lịch dưới)", "4th", "Chủ nhật đầu tiên của tháng 10/2026 là ngày 4 → 4th.", "Phiếu Week 8 · câu 6a", { ctxPre: calOf([[2026, 10], [2026, 11], [2026, 12]]) }),
  fill("The month BEFORE November is ___", "October", "BEFORE = trước. Trước November là October. (Bool từng viết December — đó là tháng SAU.)", "Phiếu Week 8 · câu 6b", { sp: true, g: "canthan" }),
  fill("Write the date for the day AFTER the SECOND Monday in December, in words.", ["Tuesday, 15th December 2026", "Tuesday 15th December 2026"], "Thứ Hai thứ 2 của tháng 12/2026 là 14 → ngày sau là Tuesday, 15th December 2026.", "Phiếu Week 8 · câu 6c", { ctxPre: calOf([[2026, 10], [2026, 11], [2026, 12]]), date: [2026, 12, 15], dow: 2 })
];
// ----- Phiếu Week 7 -----
const W7 = [["Friday, 25th December 2026", "25/12/2026", [2026, 12, 25]], ["Sunday, 8th March 2026", "08/03/2026", [2026, 3, 8]], ["Wednesday, 2nd September 2026", "02/09/2026", [2026, 9, 2]]]
  .map(a => fill(`Write this date in NUMBERS ONLY (day / month / year): ${a[0]}`, [a[1], a[1].replace(/\//g, " / ")], `Ngày / tháng (2 chữ số) / năm. Không viết thứ trong ngày dạng số. ${a[0]} → ${a[1]}.`, "Phiếu Week 7 · câu 1", { dnum: a[2], g: "kiennhan" }));

// ----- Phiếu Week 6 -----
const W6 = [
  mc("Carroll diagram (2D / 3D × Striped / NOT striped): hình TAM GIÁC KẺ SỌC thuộc ô nào?", ["2D shape · Striped", "2D shape · NOT striped", "3D shape · Striped", "3D shape · NOT striped"], 0, "Tam giác là hình phẳng (2D) và có sọc → ô 2D + Striped. (Bool bị trừ 0,5đ vì nối sai hình này.)", "Phiếu Week 6 · câu 1", { g: "tinhmat" }),
  mc("Carroll diagram: HÌNH CẦU (sphere, không sọc) thuộc ô nào?", ["2D shape · Striped", "2D shape · NOT striped", "3D shape · Striped", "3D shape · NOT striped"], 3, "Hình cầu là vật khối (3D), không sọc.", "Phiếu Week 6 · câu 1", { g: "tinhmat" }),
  mc("Carroll diagram: HÌNH LẬP PHƯƠNG KẺ SỌC (cube) thuộc ô nào?", ["2D shape · Striped", "2D shape · NOT striped", "3D shape · Striped", "3D shape · NOT striped"], 2, "Hình lập phương là 3D, có sọc.", "Phiếu Week 6 · câu 1", { g: "tinhmat" }),
  mc("Carroll diagram: HÌNH NGŨ GIÁC (pentagon, không sọc) thuộc ô nào?", ["2D shape · Striped", "2D shape · NOT striped", "3D shape · Striped", "3D shape · NOT striped"], 1, "Ngũ giác là hình phẳng 2D, không sọc.", "Phiếu Week 6 · câu 1", { g: "tinhmat" }),
  fill("Tally chart toy store — how many BALLS? (đếm vạch)", "13", "2 nhóm 5 = 10, thêm 3 = 13.", "Phiếu Week 6 · câu 2", { svg: tally(13), g: "tinhmat", chk: ["5+5+3", 13] }),
  fill("Tally chart toy store — how many TEDDY BEARS?", "24", "4 nhóm 5 = 20, thêm 4 = 24.", "Phiếu Week 6 · câu 2", { svg: tally(24), g: "tinhmat", chk: ["20+4", 24] }),
  fill("Tally chart toy store — how many TOY CARS?", "16", "3 nhóm 5 = 15, thêm 1 = 16.", "Phiếu Week 6 · câu 2", { svg: tally(16), g: "tinhmat", chk: ["15+1", 16] }),
  fill("Tally chart: How many cupcakes were sold on MONDAY? (nhớ ghi đơn vị!)", ["17 cupcakes", "17 cupcake"], "Monday: 3 nhóm 5 + 2 = 17. Cô trừ 0,5đ khi thiếu đơn vị 'cupcakes'.", "Phiếu Week 6 · câu 3a", { svg: tallyRows([["Monday", 17], ["Tuesday", 21], ["Wednesday", 24]]), unit: true, g: "tinhmat" }),
  fill("How many MORE cupcakes were sold on Wednesday than on Tuesday? (kèm đơn vị)", ["3 cupcakes", "3 more cupcakes", "3 more cupcake"], "24 − 21 = 3 cupcakes. (Thiếu đơn vị = mất 0,5đ.)", "Phiếu Week 6 · câu 3b", { svg: tallyRows([["Monday", 17], ["Tuesday", 21], ["Wednesday", 24]]), unit: true, chk: ["24-21", 3] }),
  fill("How many cupcakes were sold ALTOGETHER? (kèm đơn vị)", ["62 cupcakes", "62 cupcake"], "17 + 21 + 24 = 62 cupcakes.", "Phiếu Week 6 · câu 3c", { svg: tallyRows([["Monday", 17], ["Tuesday", 21], ["Wednesday", 24]]), unit: true, chk: ["17+21+24", 62] }),
  fill("56 + 3 = ", "59", "56 + 3 = 59.", "Phiếu Week 6 · câu 4a", { chk: ["56+3", 59] }),
  fill("74 − 50 = ", "24", "74 − 50 = 24 (7 chục − 5 chục = 2 chục).", "Phiếu Week 6 · câu 4b", { chk: ["74-50", 24] }),
  fill("3 + 9 + 7 = ", "19", "3 + 7 = 10 trước, rồi 10 + 9 = 19.", "Phiếu Week 6 · câu 4c", { chk: ["3+9+7", 19] }),
  fill("Fill the missing numbers:  8? − 1? = 78. Viết phép tính đầy đủ.", ["88 - 10 = 78", "88-10=78"], "88 − 10 = 78.", "Phiếu Week 6 · câu 5a", { chk: ["88-10", 78] }),
  fill("Fill the missing numbers:  1? + ?0 = 56. Viết phép tính đầy đủ.", ["16 + 40 = 56", "16+40=56"], "16 + 40 = 56.", "Phiếu Week 6 · câu 5b", { chk: ["16+40", 56] }),
  fill("Write and solve your number sentence: There are 65 empty seats on the bus. 30 people get on. How many empty seats are left? (kèm đơn vị)", ["65 - 30 = 35 empty seats", "35 empty seats", "65 - 30 = 35 seats", "35 seats"], "65 − 30 = 35 empty seats.", "Phiếu Week 6 · câu 6a", { unit: true, chk: ["65-30", 35] }),
  fill("There are 31 elephants and 8 calves. How many elephants and calves are there ALTOGETHER? (kèm đơn vị)", ["31 + 8 = 39 elephants", "39 elephants", "31 + 8 = 39 animals", "39 animals"], "31 + 8 = 39 elephants.", "Phiếu Week 6 · câu 6b", { unit: true, chk: ["31+8", 39] }),
  fill("James's chickens lay 5 eggs every day. How many eggs do they lay in 2 days? (kèm đơn vị)", ["5 x 2 = 10 eggs", "10 eggs", "5 + 5 = 10 eggs"], "5 × 2 = 10 eggs.", "Phiếu Week 6 · câu 6c", { unit: true, chk: ["5*2", 10] }),
  fill("2 monkeys share 12 bananas. How many bananas do they have EACH? (kèm đơn vị)", ["12 ÷ 2 = 6 bananas", "12 / 2 = 6 bananas", "12 : 2 = 6 bananas", "6 bananas"], "12 ÷ 2 = 6 bananas (mỗi con).", "Phiếu Week 6 · câu 6d", { unit: true, chk: ["12/2", 6] }),
  fill("Ms. Linh is thinking of a number. When she ADDS 6 to her number, she gets 28. What is her number?", "22", "Làm ngược: 28 − 6 = 22.", "Phiếu Week 6 · câu 7", { chk: ["28-6", 22], g: "thongminh" }),
  fill("Write a MULTIPLICATION for this array (5 hàng, mỗi hàng 2 chấm).", ["2 x 5 = 10", "5 x 2 = 10"], "5 hàng × 2 chấm = 10 chấm → 5 × 2 = 10 (hoặc 2 × 5 = 10).", "Phiếu Week 6 · câu 8", { svg: arr(5, 2), g: "tinhmat" }),
  fill("Write a REPEATED ADDITION for this array.", ["2 + 2 + 2 + 2 + 2 = 10", "5 + 5 = 10"], "Mỗi hàng 2, có 5 hàng: 2+2+2+2+2 = 10.", "Phiếu Week 6 · câu 8", { svg: arr(5, 2), g: "tinhmat" }),
  fill("Double 1 is 2. Write the ADDITION sentence.", "1 + 1 = 2", "Gấp đôi 1 = 1 + 1 = 2.", "Phiếu Week 6 · câu 9", { chk: ["1+1", 2] }),
  fill("Double 2 is 4. Write the MULTIPLICATION sentence.", ["2 x 2 = 4"], "Double 2 → 2 × 2 = 4.", "Phiếu Week 6 · câu 9", { chk: ["2*2", 4] }),
  fill("Double 5 is 10. Write the ADDITION sentence.", "5 + 5 = 10", "Gấp đôi 5 = 5 + 5 = 10.", "Phiếu Week 6 · câu 9", { chk: ["5+5", 10] }),
  fill("Double 5 is 10. Write the MULTIPLICATION sentence.", ["5 x 2 = 10"], "Double 5 → 5 × 2 = 10.", "Phiếu Week 6 · câu 9", { chk: ["5*2", 10] }),
  fill("Use the number line (6 bước nhảy, mỗi bước +2): 2 × 6 = ", "12", "6 lần nhảy 2 → 2+2+2+2+2+2 = 12. (Bool quên ghi kết quả ở câu này nên mất 0,5đ — nhớ viết đáp số!)", "Phiếu Week 6 · câu 10a", { chk: ["2*6", 12] }),
  fill("Use the number line (nhảy lùi từ 20, mỗi bước −5): 20 ÷ 5 = ", "4", "Lùi 4 lần 5: 20 → 15 → 10 → 5 → 0 → 4 bước.", "Phiếu Week 6 · câu 10b", { chk: ["20/5", 4] }),
  mc("Array 10 hàng × 3 con mèo = 30 mèo. Chọn phép CHIA đúng cho mảng này:", ["30 ÷ 3 = 10", "40 ÷ 10 = 4", "10 × 2 = 20", "30 ÷ 10 = 10"], 0, "30 chia 3 cột = 10 (mỗi cột 10).", "Phiếu Week 6 · câu 11", { g: "tinhtao" }),
  mc("Array 10 hàng × 3 con mèo. Chọn phép NHÂN đúng cho mảng này:", ["10 × 3 = 30", "10 × 2 = 20", "30 ÷ 3 = 10", "40 ÷ 10 = 4"], 0, "10 hàng × 3 = 30.", "Phiếu Week 6 · câu 11", { g: "tinhtao" }),
  fill("Draw an array to show that 2 × 4 = 8 — mảng bên có 2 hàng, mỗi hàng 4 chấm. Viết phép nhân.", ["2 x 4 = 8"], "2 hàng × 4 chấm = 8 chấm → 2 × 4 = 8.", "Phiếu Week 6 · câu 12", { svg: arr(2, 4), g: "tinhmat" })
];
// ----- Phiếu Week 1 -----
const W1 = [
  mc("Would you measure the length of a TRAIN in centimetres or metres in real life?", ["metres", "centimetres"], 0, "Tàu hoả rất dài → mét.", "Phiếu Week 1 · câu 1a"),
  mc("Would you measure the length of an ERASER in centimetres or metres?", ["metres", "centimetres"], 1, "Cục tẩy nhỏ → centimét.", "Phiếu Week 1 · câu 1b"),
  fill("These rulers are in centimetres. Length of the bar? (kèm đơn vị)", ["9 centimetres", "9 centimeters", "9 cm"], "Thanh bắt đầu ở vạch 4, kết thúc ở vạch 13 → 13 − 4 = 9 centimetres.", "Phiếu Week 1 · câu 2", { svg: ruler(4, 13), unit: true, g: "tinhmat", chk: ["13-4", 9] }),
  fill("Length of this bar? (kèm đơn vị)", ["5 centimetres", "5 centimeters", "5 cm"], "Vạch 3 → vạch 8 → 5 centimetres.", "Phiếu Week 1 · câu 2", { svg: ruler(3, 8), unit: true, g: "tinhmat", chk: ["8-3", 5] }),
  fill("Line A is ___ centimetres. (đọc thước, đoạn bắt đầu từ vạch 0)", "9", "Line A kết thúc ở vạch 9.", "Phiếu Week 1 · câu 3", { svg: rulerLines([["Line A", 9], ["Line B", 4], ["Line C", 8]]), g: "tinhmat" }),
  fill("Line B is ___ centimetres.", "4", "Line B kết thúc ở vạch 4.", "Phiếu Week 1 · câu 3", { svg: rulerLines([["Line A", 9], ["Line B", 4], ["Line C", 8]]), g: "tinhmat" }),
  fill("Line C is ___ centimetres.", "8", "Line C kết thúc ở vạch 8.", "Phiếu Week 1 · câu 3", { svg: rulerLines([["Line A", 9], ["Line B", 4], ["Line C", 8]]), g: "tinhmat" }),
  fill("Which line is the LONGEST? (gõ: Line A / Line B / Line C)", "Line A", "9 > 8 > 4 → Line A dài nhất.", "Phiếu Week 1 · câu 3a", { svg: rulerLines([["Line A", 9], ["Line B", 4], ["Line C", 8]]) }),
  fill("Which line is the SHORTEST?", "Line B", "4 nhỏ nhất → Line B ngắn nhất.", "Phiếu Week 1 · câu 3b", { svg: rulerLines([["Line A", 9], ["Line B", 4], ["Line C", 8]]) }),
  fill("How much LONGER is line A than line B? (kèm đơn vị)", ["5 cm", "5 centimetres", "5 centimeters"], "9 − 4 = 5 cm.", "Phiếu Week 1 · câu 3c", { unit: true, chk: ["9-4", 5] }),
  fill("How much SHORTER is line B than line C? (kèm đơn vị)", ["4 cm", "4 centimetres", "4 centimeters"], "8 − 4 = 4 cm.", "Phiếu Week 1 · câu 3d", { unit: true, chk: ["8-4", 4] }),
  fill("This rope is 36 metres long. If 4 metres of rope is cut off, how much is LEFT? (kèm đơn vị)", ["32 metres", "32 meters", "32 m"], "36 − 4 = 32 metres.", "Phiếu Week 1 · câu 4", { unit: true, chk: ["36-4", 32] })
];

const CH1 = chang({ id: "c1", name: "Kho Báu Chính Tả", short: "Chặng 1", date: "Giống hệt phiếu Week 1/6/7/8 + sách Cambridge", color: "#ff3fa4", icon: "gem",
  blurb: "Gõ lại đúng như đã làm trong phiếu và sách: số bằng chữ, làm tròn, tách số, từ vựng chính tả (tiền, tháng, thứ, thời gian, đo lường) và các câu phiếu y hệt — nhớ GHI ĐƠN VỊ!",
  secs: [["Số → chữ (sách 8.1)", NUMW], ["Chữ → số (sách 8.1)", WNUM], ["Làm tròn đến chục gần nhất", RND], ["Tách số (regroup)", REG],
    ["Chính tả: tiền & thực đơn", VMONEY], ["Chính tả: tháng & thứ", VCAL], ["Ngày thứ tự (ordinal)", ORD], ["Chính tả: thời gian", VTIME], ["Chính tả: đo lường, thống kê, nhân chia", VMATH],
    ["Phiếu Week 8 · Tiền & Lịch", W8], ["Phiếu Week 7 · Viết ngày bằng số", W7], ["Phiếu Week 6 · Thống kê, cộng trừ, nhân chia", W6], ["Phiếu Week 1 · Đo lường", W1]] });

// =====================================================================
// CHẶNG 2 — ĐỀ MỚI BIẾN HOÁ (củng cố & nâng cao)
// =====================================================================
const R2 = "Đề mới (vault biến hoá từ 8.1)";
const N1 = [
  sp("Viết số 92 bằng chữ.", "ninety-two", "92 = ninety-two (chú ý: ninety có chữ e ở giữa).", R2, { num: 92 }),
  sp("Viết số 58 bằng chữ.", "fifty-eight", "58 = fifty-eight.", R2, { num: 58 }),
  sp("Viết số 67 bằng chữ.", "sixty-seven", "67 = sixty-seven.", R2, { num: 67 }),
  sp("Viết số 73 bằng chữ.", "seventy-three", "73 = seventy-three.", R2, { num: 73 }),
  sp("Viết số 88 bằng chữ.", "eighty-eight", "88 = eighty-eight (eighty có 'ei' như eight).", R2, { num: 88 }),
  sp("Viết số 14 bằng chữ. (Cẩn thận phân biệt với số 40!)", "fourteen", "14 = fourteen (có chữ u); 40 = forty (không có chữ u).", R2, { num: 14, g: "thongminh" }),
  sp("Viết số 40 bằng chữ.", "forty", "40 = forty — KHÔNG phải 'fourty'.", R2, { num: 40, g: "thongminh" }),
  fill("Đọc chữ rồi viết số: ninety-one", "91", "ninety = 90, one = 1 → 91.", R2, { wnum: 91 }),
  fill("Đọc chữ rồi viết số: eighty-three", "83", "eighty-three = 83.", R2, { wnum: 83 }),
  fill("Đọc chữ rồi viết số: sixty-nine", "69", "sixty-nine = 69.", R2, { wnum: 69 }),
  fill("Đọc chữ rồi viết số: thirty-eight", "38", "thirty-eight = 38.", R2, { wnum: 38 }),
  sp("Sixty-three add twenty equals ___ (viết bằng chữ)", "eighty-three", "63 + 20 = 83 → eighty-three.", R2, { num: 83, chk: ["63+20", 83] }),
  sp("Eighty-four subtract five equals ___ (bằng chữ)", "seventy-nine", "84 − 5 = 79 → seventy-nine.", R2, { num: 79, chk: ["84-5", 79] }),
  sp("Forty add thirty-two equals ___ (bằng chữ)", "seventy-two", "40 + 32 = 72 → seventy-two.", R2, { num: 72, chk: ["40+32", 72] }),
  sp("Ninety-six subtract forty equals ___ (bằng chữ)", "fifty-six", "96 − 40 = 56 → fifty-six.", R2, { num: 56, chk: ["96-40", 56] }),
  fill("Làm tròn 43 đến chục gần nhất.", "40", "43 → 40 (chữ số 3 < 5).", R2, { rnd: 43 }),
  fill("Làm tròn 65 đến chục gần nhất.", "70", "65 → 70 (chữ số 5 làm tròn lên).", R2, { rnd: 65 }),
  fill("Làm tròn 78 đến chục gần nhất.", "80", "78 → 80.", R2, { rnd: 78 }),
  fill("Làm tròn 91 đến chục gần nhất.", "90", "91 → 90.", R2, { rnd: 91 }),
  fill("Làm tròn 15 đến chục gần nhất.", "20", "15 → 20.", R2, { rnd: 15 }),
  fill("Làm tròn 99 đến chục gần nhất.", "100", "99 → 100 (lên tới trăm!).", R2, { rnd: 99, g: "thongminh" }),
  fill("Round 63 centimetres to the nearest 10 centimetres.", ["60 centimetres", "60 centimeters", "60 cm"], "63 → 60. Có đơn vị!", R2, { rnd: 63, unit: true }),
  fill("Round 85 metres to the nearest 10 metres.", ["90 metres", "90 meters", "90 m"], "85 → 90 (5 làm tròn lên).", R2, { rnd: 85, unit: true }),
  mc("Một số làm tròn đến chục gần nhất thành 80. Số nào KHÔNG thể là số đó?", ["74", "75", "79", "84"], 0, "Các số làm tròn thành 80 là 75 → 84. Số 74 làm tròn thành 70.", R2, { g: "thongminh" }),
  fill("Một số làm tròn thành 70. Cộng thêm 1 thì làm tròn thành 80. Số đó là?", "74", "74 → 70; 75 → 80. Số duy nhất là 74.", R2, { g: "thongminh" }),
  mc("Mai nói: 'Số 40 là số tròn chục nên làm tròn 40 thành 50'. Mai sai ở đâu?", ["40 đã là số tròn chục, làm tròn vẫn là 40", "40 làm tròn thành 30", "40 không thể làm tròn", "Mai nói đúng"], 0, "Chữ số hàng đơn vị của 40 là 0 → giữ nguyên 40.", R2, { g: "thongminh" })
];
const N2 = [
  fill("Có bao nhiêu cách regroup 42 bằng chục và đơn vị? (4 chục 2 · 3 chục 12 · …)", "5", "Số cách = số chục + 1 = 4 + 1 = 5.", R2, { g: "thongminh" }),
  fill("Có bao nhiêu cách regroup 50 bằng chục và đơn vị?", "6", "50 = 5 chục → 5 + 1 = 6 cách (5 chục · 4 chục 10 · … · 0 chục 50).", R2, { g: "thongminh" }),
  mc("Arun nói: 'Số 30 có 3 + 0 = 3 cách regroup'. Arun đúng không?", ["Sai — 30 có 4 cách (3 chục · 2 chục 10 · 1 chục 20 · 0 chục 30)", "Đúng — 3 cách", "Sai — 5 cách", "Sai — 2 cách"], 0, "Quy tắc đúng là: số chục + 1. Với 30: 3 + 1 = 4 (cộng 2 chữ số chỉ ngẫu nhiên đúng khi chữ số hàng đơn vị là 1).", R2, { g: "thongminh" }),
  fill("52 = 4 tens and ___ ones.", "12", "52 − 40 = 12.", R2, { chk: ["40+12", 52] }),
  fill("Regroup 47 into 3 numbers: 47 = 20 + 20 + ___", "7", "47 − 40 = 7.", R2, { chk: ["20+20+7", 47] }),
  fill("47 regrouped into 3 numbers, one is 30. The other two add up to ___", "17", "47 − 30 = 17.", R2, { chk: ["47-30", 17], g: "thongminh" }),
  fill("60 = 4 tens and ___ ones.", "20", "60 − 40 = 20.", R2, { chk: ["40+20", 60] }),
  fill("Split 79 into tens and ones: 79 = 70 + ___", "9", "79 = 7 chục + 9 đơn vị.", R2, { chk: ["70+9", 79] })
];
const N3 = [
  fill("A purse has 1 half dollar, 2 dimes and 1 nickel. How much money? (đơn vị cent: c)", ["75c", "75 cents", "75 c"], "50 + 10 + 10 + 5 = 75c.", R2, { unit: true, chk: ["50+10+10+5", 75] }),
  fill("Mia has 1 US$10 banknote, 1 US$5 banknote and 3 US$1 banknotes. How much money? (kèm US$)", ["US$18", "$18", "18 dollars"], "10 + 5 + 3 = US$18.", R2, { unit: true, chk: ["10+5+3", 18] }),
  fill("Two banknotes make US$15. What are they?", ["US$10 and US$5", "US$5 and US$10", "$10 and $5", "$5 and $10"], "10 + 5 = 15.", R2, { chk: ["10+5", 15] }),
  fill("Two banknotes make US$30. What are they?", ["US$20 and US$10", "US$10 and US$20", "$20 and $10", "$10 and $20"], "20 + 10 = 30.", R2, { chk: ["20+10", 30] }),
  fill("Lunch Café: a CAKE and a SALAD cost ___ (kèm US$)", ["US$5", "$5", "5 dollars"], "Cake US$2 + Salad US$3 = US$5.", R2, { ctx: MENU, unit: true, chk: ["2+3", 5] }),
  fill("A SANDWICH and a CAKE cost ___ (kèm US$)", ["US$6", "$6", "6 dollars"], "4 + 2 = US$6.", R2, { ctx: MENU, unit: true, chk: ["4+2", 6] }),
  fill("A COFFEE and a TEA cost ___ (kèm US$)", ["US$3", "$3", "3 dollars"], "US$1 and 80c + US$1 and 20c: 80c + 20c = 1 đô → US$3.", R2, { ctx: MENU, unit: true, g: "thongminh" }),
  fill("A HOT CHOCOLATE and a CAKE cost ___", ["US$4 and 30c", "$4 and 30c", "US$4 and 30 cents"], "US$2 and 30c + US$2 = US$4 and 30c.", R2, { ctx: MENU, unit: true }),
  fill("Lan pays with a US$5 banknote for a SALAD. How much is LEFT? (kèm US$)", ["US$2", "$2", "2 dollars"], "5 − 3 = US$2.", R2, { ctx: MENU, unit: true, chk: ["5-3", 2] }),
  fill("Nam pays with US$10 for a TEA (US$1 and 20c). How much is left?", ["US$8 and 80c", "$8 and 80c", "US$8 and 80 cents"], "10 − 1 = 9, rồi trừ thêm 20c: US$8 and 80c.", R2, { ctx: MENU, unit: true, g: "thongminh" }),
  mc("Zara nói: 'Có ít nhất 10 cách khác nhau để tạo 20c bằng penny, nickel, dime'. Thực tế có bao nhiêu cách?", ["8 cách", "9 cách", "10 cách", "12 cách"], 1, "Có 2 dime: 1 cách · có 1 dime: 3 cách (0, 1 hoặc 2 nickel) · không dime: 5 cách (0-4 nickel) → 1+3+5 = 9. Zara chưa đúng.", R2, { g: "thongminh" }),
  mc("Đồng xu nào có giá trị là SỐ LẺ (odd)?", ["Dime (10c)", "Half dollar (50c)", "Nickel (5c)", "Hai đồng dime"], 2, "5 là số lẻ; 10 và 50 là số chẵn.", R2, { g: "tinhtao" })
];
const CAL2 = calOf([[2026, 10], [2026, 11], [2026, 12]]);
const N4 = [
  fill("Write in NUMBERS only (day / month / year): Saturday, 14th November 2026", ["14/11/2026", "14 / 11 / 2026"], "Ngày 14 / tháng 11 / 2026.", R2, { dnum: [2026, 11, 14], ctxPre: CAL2 }),
  fill("Write in NUMBERS only: Monday, 5th October 2026", ["05/10/2026", "05 / 10 / 2026"], "Nhớ dùng 2 chữ số: 05.", R2, { dnum: [2026, 10, 5], ctxPre: CAL2 }),
  fill("Write in NUMBERS only: Wednesday, 9th December 2026", ["09/12/2026", "09 / 12 / 2026"], "09 / 12 / 2026.", R2, { dnum: [2026, 12, 9], ctxPre: CAL2 }),
  fill("Write in NUMBERS only: Tuesday, 3rd November 2026", ["03/11/2026", "03 / 11 / 2026"], "03 / 11 / 2026.", R2, { dnum: [2026, 11, 3], ctxPre: CAL2 }),
  fill("Write 21/11/2026 IN WORDS (có cả thứ).", ["Saturday, 21st November 2026", "Saturday 21st November 2026"], "Tháng 11/2026: ngày 21 là Saturday. 21 → 21st.", R2, { date: [2026, 11, 21], dow: 6, ctxPre: CAL2, g: "kiennhan" }),
  fill("Write 12/11/2026 IN WORDS (có cả thứ).", ["Thursday, 12th November 2026", "Thursday 12th November 2026"], "Ngày 12 = 12th (không phải 12nd!).", R2, { date: [2026, 11, 12], dow: 4, ctxPre: CAL2 }),
  fill("Write 23/12/2026 IN WORDS (có cả thứ).", ["Wednesday, 23rd December 2026", "Wednesday 23rd December 2026"], "Ngày 23 = 23rd.", R2, { date: [2026, 12, 23], dow: 3, ctxPre: CAL2 }),
  fill("Today is Monday, 2nd November 2026. A party is 1 week later. Write the date in words.", ["Monday, 9th November 2026", "Monday 9th November 2026"], "+7 ngày → cùng thứ Hai, ngày 9.", R2, { date: [2026, 11, 9], dow: 1, ctxPre: CAL2, g: "kiennhan" }),
  fill("Today is Friday, 4th December 2026. A trip is 2 weeks later. Write the date in words.", ["Friday, 18th December 2026", "Friday 18th December 2026"], "+14 ngày → cùng thứ Sáu, ngày 18.", R2, { date: [2026, 12, 18], dow: 5, ctxPre: CAL2 }),
  fill("Write the ordinal number for the FIRST MONDAY in November 2026.", "2nd", "Tháng 11/2026: Chủ nhật 1 → Thứ Hai đầu tiên là 2nd.", R2, { ctxPre: CAL2, date: [2026, 11, 2], dow: 1 }),
  fill("Write the ordinal number for the THIRD SUNDAY in December 2026.", "20th", "Chủ nhật tháng 12/2026: 6, 13, 20 → thứ ba là 20th.", R2, { ctxPre: CAL2, date: [2026, 12, 20], dow: 0 }),
  fill("The month BEFORE March is ___", "February", "Trước March là February.", R2, { sp: true, g: "canthan" }),
  fill("The month AFTER November is ___", "December", "Sau November là December.", R2, { sp: true, g: "canthan" }),
  fill("Which day of the week is 1/11/2026? (xem lịch)", "Sunday", "Tháng 11/2026 bắt đầu từ Chủ nhật.", R2, { ctxPre: CAL2, date: [2026, 11, 1], dow: 0 }),
  mc("Xếp từ NGẮN đến DÀI: month, minute, day, hour, week", ["minute, hour, day, week, month", "hour, minute, day, week, month", "minute, hour, week, day, month", "day, hour, minute, week, month"], 0, "phút < giờ < ngày < tuần < tháng.", R2),
  fill("1 week = ___ days", "7", "1 tuần có 7 ngày.", R2),
  fill("1 year = ___ months", "12", "1 năm có 12 tháng.", R2),
  fill("2 weeks = ___ days", "14", "2 × 7 = 14.", R2, { chk: ["2*7", 14] })
];
const N5 = [
  fill("Stickers sold: Monday 12, Tuesday 15, Wednesday 9 (xem vạch). How many stickers on Tuesday? (kèm đơn vị)", ["15 stickers"], "Đếm vạch: 3 nhóm 5 = 15.", R2, { svg: tallyRows([["Monday", 12], ["Tuesday", 15], ["Wednesday", 9]]), unit: true, g: "tinhmat" }),
  fill("How many MORE stickers were sold on Tuesday than on Wednesday?", ["6 stickers", "6 more stickers"], "15 − 9 = 6 stickers.", R2, { svg: tallyRows([["Monday", 12], ["Tuesday", 15], ["Wednesday", 9]]), unit: true, chk: ["15-9", 6] }),
  fill("How many stickers were sold ALTOGETHER on the 3 days?", ["36 stickers"], "12 + 15 + 9 = 36 stickers.", R2, { svg: tallyRows([["Monday", 12], ["Tuesday", 15], ["Wednesday", 9]]), unit: true, chk: ["12+15+9", 36] }),
  fill("47 + 5 = ", "52", "47 + 3 = 50, rồi + 2 = 52.", R2, { chk: ["47+5", 52] }),
  fill("83 − 40 = ", "43", "8 chục − 4 chục = 4 chục → 43.", R2, { chk: ["83-40", 43] }),
  fill("8 + 6 + 4 = ", "18", "6 + 4 = 10, 10 + 8 = 18.", R2, { chk: ["8+6+4", 18] }),
  fill("Fill the missing numbers: 7? − ?0 = 37. Viết phép tính đầy đủ.", ["77 - 40 = 37", "77-40=37"], "77 − 40 = 37.", R2, { chk: ["77-40", 37], g: "thongminh" }),
  fill("There are 75 empty seats. 40 people get on. How many empty seats are left? (kèm đơn vị)", ["75 - 40 = 35 empty seats", "35 empty seats", "35 seats", "75 - 40 = 35 seats"], "75 − 40 = 35 empty seats.", R2, { unit: true, chk: ["75-40", 35] }),
  fill("There are 27 ducks and 9 ducklings. How many ALTOGETHER? (kèm đơn vị)", ["27 + 9 = 36 ducks", "36 ducks", "36 animals"], "27 + 9 = 36 ducks.", R2, { unit: true, chk: ["27+9", 36] }),
  fill("Each box has 5 pens. How many pens in 3 boxes? (kèm đơn vị)", ["5 x 3 = 15 pens", "15 pens", "5 + 5 + 5 = 15 pens"], "5 × 3 = 15 pens.", R2, { unit: true, chk: ["5*3", 15] }),
  fill("4 monkeys share 20 bananas. How many bananas EACH? (kèm đơn vị)", ["20 ÷ 4 = 5 bananas", "20 / 4 = 5 bananas", "5 bananas"], "20 ÷ 4 = 5 bananas.", R2, { unit: true, chk: ["20/4", 5] }),
  fill("Ms. Linh thinks of a number. When she SUBTRACTS 8, she gets 31. What is her number?", "39", "Làm ngược: 31 + 8 = 39.", R2, { chk: ["31+8", 39], g: "thongminh" }),
  fill("Write a MULTIPLICATION for this array (3 hàng, mỗi hàng 4 chấm).", ["3 x 4 = 12", "4 x 3 = 12"], "3 hàng × 4 chấm = 12.", R2, { svg: arr(3, 4), g: "tinhmat" }),
  fill("Write a REPEATED ADDITION for this array (3 hàng × 4 chấm).", ["4 + 4 + 4 = 12"], "Mỗi hàng 4, có 3 hàng: 4 + 4 + 4 = 12.", R2, { svg: arr(3, 4), g: "tinhmat" }),
  fill("Double 6 is ___ (viết số)", "12", "6 + 6 = 12.", R2, { chk: ["6+6", 12] }),
  fill("Double 8 is ___ , viết phép nhân: 8 x 2 = ", "16", "8 × 2 = 16.", R2, { chk: ["8*2", 16] }),
  fill("Number line: 3 × 5 = ___ (3 bước nhảy, mỗi bước +5)", "15", "5 + 5 + 5 = 15.", R2, { chk: ["3*5", 15] }),
  fill("Number line: 18 ÷ 2 = ___", "9", "18 chia 2 phần bằng nhau → 9.", R2, { chk: ["18/2", 9] }),
  mc("Array 4 hàng × 5 chấm = 20. Chọn phép CHIA đúng:", ["20 ÷ 4 = 5", "20 ÷ 5 = 5", "4 ÷ 20 = 5", "20 ÷ 2 = 5"], 0, "20 chia 4 hàng → mỗi hàng 5 (cũng đúng 20 ÷ 5 = 4).", R2),
  mc("Array 4 hàng × 5 chấm = 20. Chọn phép NHÂN đúng:", ["4 × 5 = 20", "4 × 4 = 20", "5 × 5 = 20", "4 + 5 = 20"], 0, "4 × 5 = 20.", R2)
];
const N6 = [
  mc("Would you measure the height of a BUS in centimetres or metres?", ["metres", "centimetres"], 0, "Xe buýt cao vài mét.", R2),
  mc("Would you measure the length of a PENCIL in centimetres or metres?", ["metres", "centimetres"], 1, "Bút chì ngắn → centimét.", R2),
  fill("Length of the bar? (kèm đơn vị)", ["7 centimetres", "7 centimeters", "7 cm"], "Thanh từ vạch 3 đến vạch 10 → 10 − 3 = 7 centimetres.", R2, { svg: ruler(3, 10), unit: true, g: "tinhmat", chk: ["10-3", 7] }),
  fill("Length of this bar? (kèm đơn vị)", ["11 centimetres", "11 centimeters", "11 cm"], "Vạch 2 → vạch 13 → 11 centimetres.", R2, { svg: ruler(2, 13), unit: true, g: "tinhmat", chk: ["13-2", 11] }),
  fill("Which line is the LONGEST? (Line A / Line B / Line C)", "Line B", "A = 6, B = 10, C = 3 → Line B dài nhất.", R2, { svg: rulerLines([["Line A", 6], ["Line B", 10], ["Line C", 3]]) }),
  fill("How much LONGER is line B than line C? (kèm đơn vị)", ["7 cm", "7 centimetres", "7 centimeters"], "10 − 3 = 7 cm.", R2, { svg: rulerLines([["Line A", 6], ["Line B", 10], ["Line C", 3]]), unit: true, chk: ["10-3", 7] }),
  fill("This rope is 50 metres long. 15 metres is cut off. How much is LEFT? (kèm đơn vị)", ["35 metres", "35 meters", "35 m"], "50 − 15 = 35 metres.", R2, { unit: true, chk: ["50-15", 35] })
];
const CH2 = chang({ id: "c2", name: "Cung Điện Thử Thách", short: "Chặng 2", date: "Đề mới · củng cố & nâng cao", color: "#b98cff", icon: "crown",
  blurb: "Đề MỚI biến hoá từ đúng kiến thức đã học: số khác, ngày khác, tình huống khác. Có câu nâng cao nhẹ (quy tắc số cách regroup, làm tròn 99, +7 ngày giữ nguyên thứ). Không có chữ nào ngoài chương trình!",
  secs: [["Số & làm tròn", N1], ["Tách số (regroup)", N2], ["Tiền", N3], ["Lịch & thời gian", N4], ["Thống kê, cộng trừ, nhân chia", N5], ["Đo lường", N6]] });

const CHANGS = [CH1, CH2];
