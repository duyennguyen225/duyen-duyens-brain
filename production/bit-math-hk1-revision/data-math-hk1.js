// DỮ LIỆU GAME "Cổng Không-Thời Gian" — Math Cambridge 5CI8 · Week 11 · ôn Term Test 1 (Unit 14 Area & perimeter + Unit 16 Time intervals & time zones),
// Term Test 2 (Unit 5 Quadrilaterals, Circles & Rotational symmetry) + chặng Tổng hợp thử thách. Bit.
// NGUỒN: raw/bit/2026-11-26-math-5ci8-week11-revision-term-test-1-2-drive-snapshot.md (chép từ 6 ảnh phiếu).
// Nhãn nguồn trên từng câu (trường `src`):
//   "ph"  (mặc định) = câu GIỐNG HỆT PHIẾU, đáp án theo phiếu (T1 15/15; T2 30/30 do Bit tự chấm — vault đã tự giải lại, khớp 100%)
//   "cv"  = câu của phiếu dạng VẼ (Test 2 Q3, Q6) → game đổi thành chọn hình / gõ số
//   "own" = câu MỚI vault tự soạn (kiến thức chuẩn Cambridge Primary Stage 5–6: chu vi/diện tích, thời gian, múi giờ, tứ giác, hình tròn, đối xứng quay); đáp án tính được bằng máy
// `pid` = mã câu trên phiếu — tools/check-data.js đối chiếu với khoá chép từ raw.
// Quy tắc: câu có đơn vị đánh `unit:true` — thiếu đơn vị = SAI (bài học Bool 1/11: cô trừ điểm thiếu đơn vị).

const GEMS = {
  tinhtao:  { name: "Tỉnh Táo",  icon: "compass",   color: "#3fa7f5", why: "chọn đúng hình, đúng tính chất, không lẫn cặp thuật ngữ" },
  canthan:  { name: "Cẩn Thận",  icon: "telescope", color: "#41d99b", why: "gõ đúng số và đơn vị: cm, cm², minutes, giờ 24h…" },
  kiennhan: { name: "Kiên Nhẫn", icon: "clock",     color: "#f5c542", why: "tính nhiều bước, không bỏ bước" },
  sangtao:  { name: "Sáng Tạo",  icon: "puzzle",    color: "#a58bff", why: "suy luận từ gợi ý, đổi cách nhìn bài toán" },
  benchi:   { name: "Bền Chí",   icon: "flame",     color: "#ff9147", why: "vượt câu thử thách" }
};

// ---------- trợ giúp tạo đáp án chấp nhận (khi so khớp: bỏ HOA/thường, bỏ mọi khoảng trắng, ² → 2, bỏ dấu chấm cuối) ----------
function expand(s) { const m = s.match(/\{([^{}]+)\}/); if (!m) return [s]; return m[1].split("|").flatMap(o => expand(s.replace(m[0], o))); }
function acc() { const out = []; [].slice.call(arguments).forEach(s => (Array.isArray(s) ? s : expand(s)).forEach(e => out.push(e))); return out.filter((x, i) => out.indexOf(x) === i); }
const pad2 = n => String(n).padStart(2, "0");
// giờ 24h: "15:55" → 15:55 / 15.55 / 1555
const tm = t => { const [h, m] = t.split(":"); return [t, h + "." + m, h + m]; };
// khoảng thời gian: có đơn vị bắt buộc
function dur(h, m) {
  const out = [], tot = h * 60 + m;
  if (!h) { ["minutes", "minute", "mins", "min"].forEach(w => out.push(m + " " + w)); return out; }
  const HW = ["hour", "hours", "hr", "hrs", "h"], MW = ["minutes", "minute", "mins", "min", "m"];
  if (!m) { HW.forEach(w => out.push(h + " " + w)); out.push(tot + " minutes", tot + " mins", tot + " min"); return out; }
  HW.forEach(hw => MW.forEach(mw => { out.push(h + " " + hw + " " + m + " " + mw, h + " " + hw + " and " + m + " " + mw); }));
  out.push(tot + " minutes", tot + " mins", tot + " min");
  return out;
}
// giờ + thứ: "13:30 on Monday"
function dt(t, day) { const out = []; tm(t).forEach(x => out.push(x + " on " + day, x + " " + day, day + " " + x, day + " at " + x, x + ", " + day, x + " at " + day)); return out; }
const cm = n => [n + " cm", n + "cm", n + " centimetres", n + " centimeters"];
const cm2 = n => [n + " cm²", n + " cm2", n + " cm^2", n + " square cm", n + " square centimetres", n + " square centimeters", n + " sq cm"];
const pair = (a, b) => [a + " and " + b, b + " and " + a, a + ", " + b, b + ", " + a, a + " & " + b, b + " & " + a, a + "+" + b, b + "+" + a, a + b, b + a, "rectangles " + a + " and " + b, "rectangle " + a + " and " + b];
const num = (n, w) => [String(n), w];
// bảng nhỏ (HTML, đặt trong khung hình `svg`)
const tbl = (head, rows, cap) => '<table class="dt">' + (cap ? "<caption>" + cap + "</caption>" : "") + "<tr>" + head.map(h => "<th>" + h + "</th>").join("") + "</tr>" + rows.map(r => "<tr>" + r.map(c => "<td>" + c + "</td>").join("") + "</tr>").join("") + "</table>";

// ---------- hình SVG vẽ lại (không nhúng ảnh gốc vì có chữ viết tay của Bit) ----------
const SV = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" style="font:600 13px Arial,sans-serif" fill="none" stroke="#1b1b2f" stroke-width="2" stroke-linejoin="round">${inner}</svg>`;
const tx = (x, y, s, a) => `<text x="${x}" y="${y}" text-anchor="${a || "middle"}" fill="#1b1b2f" stroke="none">${s}</text>`;
const pg = (pts, fill) => `<polygon points="${pts}" fill="${fill || "#d6e6ff"}"/>`;
const ln = (x1, y1, x2, y2, dash) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="#1b1b2f" stroke="none"/>`;

// Test 1 · Q2 hình chữ L (24 cm² + 6 cm²), 30 px/cm
const F_L_PHIEU = SV(300, 235, pg("50,20 260,20 260,80 170,80 170,200 50,200") + ln(170, 20, 170, 80, "4 4") +
  tx(110, 115, "24 cm²") + tx(215, 55, "6 cm²") + tx(44, 115, "6 cm", "end") + tx(110, 222, "4 cm") + tx(215, 98, "3 cm") + tx(268, 55, "2 cm", "start"));
// Test 1 · Q4 sáu hình chữ nhật A–F (14 px/cm) + hai hình a, b (20 px/cm)
const rect = (x, y, w, h, L, cap) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#c9c9d6"/>` + tx(x + w / 2, y + h / 2 + 5, L) + tx(x + w / 2, y + h + 15, cap);
const F_RECT_AF = SV(320, 140,
  rect(10, 8, 56, 28, "A", "4 cm × 2 cm") + rect(112, 8, 42, 28, "B", "3 cm × 2 cm") + rect(206, 8, 84, 14, "C", "6 cm × 1 cm") +
  rect(10, 76, 70, 28, "D", "5 cm × 2 cm") + rect(112, 76, 56, 42, "E", "4 cm × 3 cm") + rect(206, 76, 42, 14, "F", "3 cm × 1 cm"));
const F_SHAPE_A = SV(230, 125, tx(10, 16, "a", "start") + pg("60,20 120,20 120,60 180,60 180,80 60,80") +
  tx(90, 14, "3 cm") + tx(54, 55, "3 cm", "end") + tx(128, 42, "2 cm", "start") + tx(150, 74, "3 cm") + tx(186, 76, "1 cm", "start") + tx(120, 98, "6 cm"));
const F_SHAPE_B = SV(220, 135, tx(10, 16, "b", "start") + pg("60,20 140,20 140,60 160,60 160,100 60,100") +
  tx(100, 14, "4 cm") + tx(54, 63, "4 cm", "end") + tx(148, 44, "2 cm", "start") + tx(166, 84, "2 cm", "start") + tx(110, 118, "5 cm"));
// Test 2 · Q1 ba tứ giác
const F_QUAD3 = SV(430, 108,
  pg("30,70 70,20 150,20 110,70") + pg("190,20 270,20 270,70 190,70") + pg("310,70 335,20 385,20 410,70") +
  tx(90, 96, "a") + tx(230, 96, "b") + tx(360, 96, "c"));
// Test 2 · Q3 (đổi từ bài vẽ): bốn hình A–D
const F_GRID4 = SV(430, 112,
  pg("20,20 80,20 80,80 20,80") + pg("140,12 172,46 140,96 108,46") + pg("215,80 235,20 285,20 305,80") + pg("330,80 350,20 410,20 390,80") +
  tx(50, 104, "A") + tx(140, 108, "B") + tx(260, 104, "C") + tx(370, 104, "D"));
// Test 2 · Q5 hình tròn tâm R
const F_CIRCLE_PQRS = SV(230, 215, `<circle cx="110" cy="100" r="80"/>` + ln(53.4, 43.4, 166.6, 156.6, "5 4") + ln(110, 100, 110, 180, "5 4") +
  dot(53.4, 43.4) + dot(166.6, 156.6) + dot(110, 180) + dot(110, 100) + tx(40, 36, "P") + tx(124, 94, "R", "start") + tx(178, 168, "Q", "start") + tx(110, 202, "S"));
// Test 2 · Q8 hai hình tròn
const F_CIRCLES_AB = SV(360, 152, `<circle cx="85" cy="70" r="50"/>` + ln(85, 70, 135, 70) + dot(85, 70) + tx(110, 62, "4 cm") + tx(85, 146, "Circle A") +
  `<circle cx="260" cy="70" r="60"/>` + ln(200, 70, 320, 70) + dot(260, 70) + tx(260, 62, "10 cm") + tx(260, 146, "Circle B"));
// Test 2 · Q9 bốn hình đối xứng quay
const F_ROT4 = SV(480, 118,
  pg("30,25 90,25 90,85 30,85") + tx(60, 108, "1") +
  pg("140,85 175,25 210,85") + tx(175, 108, "2") +
  pg("250,55 280,28 280,45 335,45 335,28 365,55 335,82 335,65 280,65 280,82") + tx(307, 108, "3") +
  pg("415,22 435,22 435,42 455,42 455,62 435,62 435,82 415,82 415,62 395,62 395,42 415,42") + tx(425, 108, "4"));

// ---- hình cho câu nâng cao ----
const F_L_NEW = SV(300, 205, pg("40,20 120,20 120,120 240,120 240,180 40,180") + tx(80, 14, "4 cm") + tx(34, 105, "8 cm", "end") + tx(140, 198, "10 cm") + tx(248, 155, "3 cm", "start"));
const F_NOTCH = SV(290, 165, pg("50,20 190,20 190,80 250,80 250,140 50,140") + tx(150, 158, "10 cm") + tx(44, 85, "6 cm", "end") + tx(198, 48, "3 cm", "start") + tx(220, 98, "3 cm"));
const F_CIRC_IN_SQ = SV(180, 158, `<rect x="30" y="10" width="120" height="120" fill="#eef3ff"/><circle cx="90" cy="70" r="60" fill="#d6e6ff"/>` + tx(90, 150, "10 cm"));
const F_HEX = SV(180, 140, pg("145,70 117.5,117.6 62.5,117.6 35,70 62.5,22.4 117.5,22.4") + tx(90, 74, "regular hexagon") );
const F_HEX_SIDE = SV(180, 140, pg("145,70 117.5,117.6 62.5,117.6 35,70 62.5,22.4 117.5,22.4") + tx(90, 74, "each side 5 cm"));

const TB_1A = tbl(["Start", "Finish", "Duration"], [["08:25", "09:10", "?"], ["11:40", "13:15", "?"], ["14:35", "?", "1 hour 20 minutes"], ["?", "18:05", "50 minutes"]]);
const TB_TRAIN = tbl(["Train", "Hanoi departure", "Ninh Binh arrival"], [["A", "07:15", "09:25"], ["B", "09:40", "11:35"], ["C", "13:20", "15:45"]]);
const TB_TZ = tbl(["City", "Time zone"], [["London", "UTC+0"], ["Dubai", "UTC+4"], ["Hanoi", "UTC+7"], ["Tokyo", "UTC+9"], ["Sydney", "UTC+11"]]);

const R1 = "Phiếu Math Week 11 · Revision Test 1 (Unit 14 + 16)";
const R2 = "Phiếu Math Week 11 · Revision Test 2 (Unit 5)";
const ph1 = loc => "Giống hệt " + R1 + " · " + loc + " — đáp án theo phiếu 15/15";
const ph2 = loc => "Giống hệt " + R2 + " · " + loc + " — đáp án theo phiếu 30/30 (Bit tự chấm, vault giải lại khớp)";
const cv2 = loc => R2 + " · " + loc + " — phiếu bắt VẼ, game đổi thành chọn hình/gõ số";
const U14 = "Cambridge Primary Maths Unit 14 (Area and perimeter)", U16 = "Cambridge Primary Maths Unit 16 (Time intervals and time zones)", U5 = "Cambridge Primary Maths Unit 5 (Quadrilaterals, circles, rotational symmetry)";
const own = u => u + " — câu mới vault soạn";
const OWN = { src: "own" };

const mc = (q, o, c, why, ref, x) => Object.assign({ k: "mc", g: "tinhtao", max: 1, q, o, c, why, ref }, x || {});
const fw = (q, accept, why, ref, x) => Object.assign({ k: "fill", g: "canthan", max: 1, q, accept: [].concat(accept), why, ref }, x || {});
const TF = ["True", "False"];
const SHAPEOPT = ["Shape A", "Shape B", "Shape C", "Shape D"];
const TIMEHINT = { hint: "Gõ giờ 24h, ví dụ 15:55" };
const DAYHINT = { hint: "Gõ giờ 24h + thứ, ví dụ 13:30 on Monday" };
const DURHINT = { unit: true, hint: "Gõ kèm đơn vị, ví dụ: 1 hour 20 minutes" };

// =====================================================================
// CHẶNG 1 · TERM TEST 1 — cổng 1A: phiếu giống hệt (17 câu)
// =====================================================================
const C1A = [
  // Q1a
  fw("Q1a · Row 1: Start 08:25 → Finish 09:10. What is the duration?", dur(0, 45), "08:25 → 09:00 là 35 phút, thêm 10 phút nữa tới 09:10 = 45 phút. Mẹo: nhảy tới giờ tròn rồi cộng phần còn lại. " + U16, ph1("Q1a · hàng 1"), Object.assign({ pid: "T1-Q1a-1", svg: TB_1A }, DURHINT)),
  fw("Q1a · Row 2: Start 11:40 → Finish 13:15. What is the duration?", dur(1, 35), "11:40 → 12:00 là 20 phút; 12:00 → 13:00 là 1 giờ; 13:00 → 13:15 là 15 phút. 20 + 15 = 35 phút ⇒ 1 hour 35 minutes (qua mốc 12 giờ đừng quên 1 giờ ở giữa). " + U16, ph1("Q1a · hàng 2"), Object.assign({ pid: "T1-Q1a-2", svg: TB_1A }, DURHINT)),
  fw("Q1a · Row 3: Start 14:35, Duration 1 hour 20 minutes. What is the Finish time?", tm("15:55"), "14:35 + 1 giờ = 15:35; 15:35 + 20 phút = 15:55. " + U16, ph1("Q1a · hàng 3"), Object.assign({ pid: "T1-Q1a-3", svg: TB_1A }, TIMEHINT)),
  fw("Q1a · Row 4: Finish 18:05, Duration 50 minutes. What is the Start time?", tm("17:15"), "Lùi lại: 18:05 − 5 phút = 18:00; còn 45 phút nữa: 18:00 − 45 phút = 17:15. Kiểm tra: 17:15 + 50 phút = 18:05 ✓. " + U16, ph1("Q1a · hàng 4"), Object.assign({ pid: "T1-Q1a-4", svg: TB_1A }, TIMEHINT)),
  // Q1b
  fw("Q1b-i · Read the timetable. How long does Train A take?", dur(2, 10), "07:15 → 09:15 là 2 giờ; 09:15 → 09:25 là 10 phút ⇒ 2 hours 10 minutes. Ghi cả GIỜ và PHÚT kèm đơn vị. " + U16, ph1("Q1b-i"), Object.assign({ pid: "T1-Q1b-i", svg: TB_TRAIN }, DURHINT)),
  fw("Q1b-ii · How long do I have to wait for a train if I arrive at 12:48?", dur(0, 32), "Tàu kế tiếp rời Hanoi sau 12:48 là Train C lúc 13:20. 12:48 → 13:00 là 12 phút; 13:00 → 13:20 là 20 phút; 12 + 20 = 32 minutes (tàu B đi lúc 09:40 đã qua rồi). " + U16, ph1("Q1b-ii"), Object.assign({ pid: "T1-Q1b-ii", svg: TB_TRAIN }, DURHINT)),
  fw("Q1b-iii · Which is the latest train I can catch from Hanoi to arrive at Ninh Binh by 12:00?", ["Train B", "B", "train b"], "Phải ĐẾN nơi trước 12:00: A đến 09:25 ✓, B đến 11:35 ✓, C đến 15:45 ✗. Trong các tàu đến kịp, tàu muộn nhất (latest) là Train B. Đề hỏi 'latest' + 'arrive by' — đọc cột ARRIVAL, đừng nhìn cột departure. " + U16, ph1("Q1b-iii"), { pid: "T1-Q1b-iii", svg: TB_TRAIN, hint: "Gõ: Train A / Train B / Train C" }),
  // Q2
  fw("Q2a · The compound shape is made of a 24 cm² part and a 6 cm² part. Find the area of the whole shape.", cm2(30), "Diện tích cả hình = cộng diện tích các phần: 24 + 6 = 30 cm². (Kiểm tra: 4 × 6 = 24 và 3 × 2 = 6.) Diện tích dùng đơn vị cm² (có số 2 nhỏ). " + U14, ph1("Q2a"), { pid: "T1-Q2a", svg: F_L_PHIEU, unit: true, hint: "Gõ kèm đơn vị, ví dụ: 12 cm²" }),
  fw("Q2b · Find the perimeter of the whole shape.", cm(26), "Cộng mọi cạnh quanh ngoài: 6 + (4 + 3) + 2 + 3 + 4 + 4 = 26 cm. Cách nhanh: hình chữ L có chu vi bằng hình chữ nhật bao ngoài 7 × 6: 2 × (7 + 6) = 26 cm. Chu vi dùng đơn vị cm (không có số 2). " + U14, ph1("Q2b"), { pid: "T1-Q2b", svg: F_L_PHIEU, unit: true, g: "kiennhan", hint: "Gõ kèm đơn vị, ví dụ: 12 cm" }),
  // Q3a
  fw("Q3a-i · It is 12:00 in London. What time is it in Dubai?", tm("16:00"), "Dubai UTC+4 nhanh hơn London 4 giờ: 12:00 + 4 = 16:00. Múi giờ lớn hơn = ở phía Đông = giờ ĐẾN SỚM hơn (cộng thêm). " + U16, ph1("Q3a-i"), Object.assign({ pid: "T1-Q3a-i", svg: TB_TZ }, TIMEHINT)),
  fw("Q3a-ii · It is 12:00 in London. What time is it in Hanoi?", tm("19:00"), "Hanoi UTC+7: 12:00 + 7 giờ = 19:00. " + U16, ph1("Q3a-ii"), Object.assign({ pid: "T1-Q3a-ii", svg: TB_TZ }, TIMEHINT)),
  fw("Q3a-iii · It is 12:00 in London. What time is it in Tokyo?", tm("21:00"), "Tokyo UTC+9: 12:00 + 9 giờ = 21:00. " + U16, ph1("Q3a-iii"), Object.assign({ pid: "T1-Q3a-iii", svg: TB_TZ }, TIMEHINT)),
  // Q3b
  fw("Q3b-i · It is 20:30 on Monday in Hanoi. Write the local time AND day in London.", dt("13:30", "Monday"), "London chậm hơn Hanoi 7 giờ (UTC+0 so với UTC+7): 20:30 − 7 giờ = 13:30, vẫn trong ngày Monday. " + U16, ph1("Q3b-i"), Object.assign({ pid: "T1-Q3b-i", svg: TB_TZ, g: "kiennhan" }, DAYHINT)),
  fw("Q3b-ii · It is 20:30 on Monday in Hanoi. Write the local time AND day in Tokyo.", dt("22:30", "Monday"), "Tokyo UTC+9 nhanh hơn Hanoi 2 giờ (9 − 7): 20:30 + 2 = 22:30, chưa qua nửa đêm nên vẫn Monday. " + U16, ph1("Q3b-ii"), Object.assign({ pid: "T1-Q3b-ii", svg: TB_TZ, g: "kiennhan" }, DAYHINT)),
  fw("Q3b-iii · It is 20:30 on Monday in Hanoi. Write the local time AND day in Sydney.", dt("00:30", "Tuesday"), "Sydney UTC+11 nhanh hơn Hanoi 4 giờ (11 − 7): 20:30 + 4 giờ = 24:30 = 00:30 của ngày HÔM SAU ⇒ 00:30 on Tuesday. Qua nửa đêm thì ngày đổi! " + U16, ph1("Q3b-iii"), Object.assign({ pid: "T1-Q3b-iii", svg: TB_TZ, g: "kiennhan" }, DAYHINT)),
  // Q4
  fw("Q4a · Which two rectangles from A–F can you use to make shape a?", pair("B", "C"), "Hình a cao 3 cm, đáy rộng 6 cm: phần trên 3 cm × 2 cm = rectangle B (3 × 2), phần đáy 6 cm × 1 cm = rectangle C (6 × 1). Ghép lại cao 2 + 1 = 3 cm ✓. " + U14, ph1("Q4a"), { pid: "T1-Q4a", svg: F_RECT_AF + F_SHAPE_A, g: "sangtao", hint: "Gõ 2 chữ cái, ví dụ: A and E" }),
  fw("Q4b · Which two rectangles from A–F can you use to make shape b?", pair("A", "D"), "Hình b cao 4 cm: nửa trên rộng 4 cm cao 2 cm = rectangle A (4 × 2); nửa dưới rộng 5 cm cao 2 cm = rectangle D (5 × 2). 2 + 2 = 4 cm ✓. " + U14, ph1("Q4b"), { pid: "T1-Q4b", svg: F_RECT_AF + F_SHAPE_B, g: "sangtao", hint: "Gõ 2 chữ cái, ví dụ: A and E" })
];

// =====================================================================
// CHẶNG 1 · TERM TEST 1 — cổng 1B: level up (18 câu, câu mới)
// =====================================================================
const C1B = [
  mc("A rectangle is 12 cm long and 5 cm wide. What is its PERIMETER?", ["17 cm", "34 cm", "60 cm", "60 cm²"], 1, "Chu vi = 2 × (dài + rộng) = 2 × (12 + 5) = 34 cm. 60 là diện tích (12 × 5), đơn vị cm²; 17 mới chỉ là nửa chu vi. " + U14, own(U14), Object.assign({ g: "tinhtao" }, OWN)),
  fw("The same rectangle is 12 cm long and 5 cm wide. What is its AREA?", cm2(60), "Diện tích = dài × rộng = 12 × 5 = 60 cm². Nhớ đơn vị cm². " + U14, own(U14), Object.assign({ unit: true, hint: "Gõ kèm đơn vị, ví dụ: 12 cm²" }, OWN)),
  fw("A rectangle has area 48 cm² and length 8 cm. What is its width?", cm(6), "Diện tích = dài × rộng ⇒ rộng = diện tích ÷ dài = 48 ÷ 8 = 6 cm (đơn vị độ dài là cm, không phải cm²). " + U14, own(U14), Object.assign({ unit: true, g: "kiennhan", hint: "Gõ kèm đơn vị" }, OWN)),
  fw("A rectangle has perimeter 30 cm and width 5 cm. What is its length?", cm(10), "Nửa chu vi = dài + rộng = 30 ÷ 2 = 15 cm. Dài = 15 − 5 = 10 cm. Kiểm tra: 2 × (10 + 5) = 30 ✓. " + U14, own(U14), Object.assign({ unit: true, g: "kiennhan", hint: "Gõ kèm đơn vị" }, OWN)),
  mc("Which measurement of a rectangular garden should be written in cm² (or m²)?", ["The length of the fence around it", "The amount of grass needed to cover it", "The length of its longest side", "The distance Bit walks along one edge"], 1, "Đơn vị có số 2 (cm², m²) đo DIỆN TÍCH = phần mặt phẳng được phủ (cỏ, gạch, sơn). Hàng rào, cạnh, quãng đường là độ dài/chu vi: cm, m. " + U14, own(U14), OWN),
  fw("A square has perimeter 36 cm. What is its area?", cm2(81), "Hình vuông có 4 cạnh bằng nhau: cạnh = 36 ÷ 4 = 9 cm. Diện tích = 9 × 9 = 81 cm². Hai bước: chu vi → cạnh → diện tích. " + U14, own(U14), Object.assign({ unit: true, g: "kiennhan", hint: "Gõ kèm đơn vị, ví dụ: 12 cm²" }, OWN)),
  fw("Find the AREA of this L-shape (the left part is 4 cm wide and 8 cm tall; the bottom part is 10 cm wide and 3 cm tall).", cm2(50), "Cách chia: phần dọc 4 × (8 − 3) = 4 × 5 = 20 cm²; phần đáy ngang 10 × 3 = 30 cm². Cộng: 20 + 30 = 50 cm². (Hoặc bao ngoài 10 × 8 = 80 trừ khuyết 6 × 5 = 30 ⇒ 50.) " + U14, own(U14), Object.assign({ svg: F_L_NEW, unit: true, g: "benchi", hint: "Gõ kèm đơn vị" }, OWN)),
  fw("Find the PERIMETER of the same L-shape.", cm(36), "Chu vi chữ L = chu vi hình chữ nhật bao ngoài 10 × 8: 2 × (10 + 8) = 36 cm. Hoặc cộng 6 cạnh: 4 + 5 + 6 + 3 + 10 + 8 = 36 cm. " + U14, own(U14), Object.assign({ svg: F_L_NEW, unit: true, g: "benchi", hint: "Gõ kèm đơn vị" }, OWN)),
  mc("A rectangle measures 8 cm by 4 cm and a square has side 6 cm. Both have perimeter 24 cm. Which has the larger area?", ["The rectangle (32 cm²)", "The square (36 cm²)", "They have the same area", "You cannot tell"], 1, "Hình chữ nhật: 8 × 4 = 32 cm². Hình vuông: 6 × 6 = 36 cm². Cùng chu vi 24 cm nhưng diện tích khác nhau — hình càng 'vuông' càng rộng. Chu vi bằng nhau ≠ diện tích bằng nhau. " + U14, own(U14), Object.assign({ g: "sangtao" }, OWN)),
  fw("A floor is 5 m long and 4 m wide. How many square tiles, each 1 m by 1 m, cover it?", ["20", "20 tiles", "20 tile"], "Số gạch = diện tích sàn ÷ diện tích 1 gạch = (5 × 4) ÷ 1 = 20 tiles. " + U14, own(U14), Object.assign({ hint: "Gõ một số" }, OWN)),
  fw("A film starts at 18:45 and lasts 2 hours 50 minutes. When does it finish?", tm("21:35"), "18:45 + 2 giờ = 20:45; 20:45 + 50 phút = 21:35 (20:45 + 15 = 21:00, thêm 35 nữa = 21:35). " + U16, own(U16), Object.assign({ g: "kiennhan" }, TIMEHINT, OWN)),
  fw("A night bus leaves at 22:50 and arrives at 01:20 the next day. How long is the journey?", dur(2, 30), "22:50 → 24:00 (nửa đêm) = 1 giờ 10 phút; 00:00 → 01:20 = 1 giờ 20 phút. Cộng: 2 giờ 30 phút. Qua nửa đêm thì tách làm hai đoạn. " + U16, own(U16), Object.assign({ g: "kiennhan" }, DURHINT, OWN)),
  mc("Write 7:45 p.m. using the 24-hour clock.", ["07:45", "17:45", "19:45", "21:45"], 2, "Từ 1 p.m. trở đi cộng thêm 12: 7 + 12 = 19 ⇒ 19:45. (07:45 là 7:45 a.m.) " + U16, own(U16), OWN),
  fw("A train leaves at 09:50. The journey takes 3 hours 25 minutes. What time does it arrive?", tm("13:15"), "09:50 + 3 giờ = 12:50; 12:50 + 25 phút = 13:15 (12:50 + 10 = 13:00, thêm 15 = 13:15). " + U16, own(U16), Object.assign({ g: "kiennhan" }, TIMEHINT, OWN)),
  fw("London is UTC+0 and Sydney is UTC+11. When it is 12:00 in London, what time is it in Sydney?", tm("23:00"), "Sydney nhanh hơn London 11 giờ: 12:00 + 11 giờ = 23:00. " + U16, own(U16), Object.assign({ svg: TB_TZ }, TIMEHINT, OWN)),
  fw("It is 09:00 on Friday in Hanoi (UTC+7). Write the time AND day in London (UTC+0).", dt("02:00", "Friday"), "London chậm hơn Hanoi 7 giờ: 09:00 − 7 = 02:00, vẫn là Friday. " + U16, own(U16), Object.assign({ svg: TB_TZ, g: "kiennhan" }, DAYHINT, OWN)),
  fw("It is 02:00 on Wednesday in Hanoi (UTC+7). Write the time AND day in London (UTC+0).", dt("19:00", "Tuesday"), "02:00 − 7 giờ: lùi 2 giờ về 00:00, lùi thêm 5 giờ qua nửa đêm = 19:00 của ngày HÔM TRƯỚC ⇒ 19:00 on Tuesday. Đi về phía Tây (giờ nhỏ hơn) mà qua nửa đêm thì ngày LÙI. " + U16, own(U16), Object.assign({ svg: TB_TZ, g: "benchi" }, DAYHINT, OWN)),
  fw("A plane leaves Hanoi at 08:30 (Hanoi time) and lands in Tokyo at 15:30 (Tokyo time). Tokyo is 2 hours ahead of Hanoi. How long is the flight?", dur(5, 0), "Đổi giờ hạ cánh về giờ Hanoi: 15:30 − 2 giờ = 13:30. Thời gian bay = 08:30 → 13:30 = 5 hours. (Hai mốc phải cùng một múi giờ trước khi trừ!) " + U16, own(U16), Object.assign({ g: "benchi" }, DURHINT, OWN))
];

// =====================================================================
// CHẶNG 2 · TERM TEST 2 — cổng 2A: phiếu Q1–Q6 (15 câu)
// =====================================================================
const C2A = [
  fw("Q1a · Write the name of quadrilateral a.", ["parallelogram", "a parallelogram"], "Hình bình hành (parallelogram): 2 cặp cạnh đối song song và bằng nhau, góc không vuông. Chính tả: pa-ral-lel-o-gram. " + U5, ph2("Q1a"), { pid: "T2-Q1a", svg: F_QUAD3 }),
  fw("Q1b · Write the name of quadrilateral b.", ["rectangle", "a rectangle"], "Hình chữ nhật (rectangle): 4 góc vuông, cặp cạnh đối bằng nhau. " + U5, ph2("Q1b"), { pid: "T2-Q1b", svg: F_QUAD3 }),
  fw("Q1c · Write the name of quadrilateral c.", ["isosceles trapezium", "an isosceles trapezium", "isosceles trapezoid"], "Hình thang cân (isosceles trapezium): 1 cặp cạnh song song, hai cạnh bên bằng nhau, đối xứng qua một trục. Bit từng viết rồi gạch ở câu này — chính tả: i-sos-ce-les. " + U5, ph2("Q1c"), { pid: "T2-Q1c", svg: F_QUAD3, hint: "Gõ 2 từ" }),
  fw("Q2a · A square has ____ equal sides.", ["4", "four"], "Hình vuông có 4 cạnh bằng nhau và 4 góc vuông. " + U5, ph2("Q2a"), { pid: "T2-Q2a", hint: "Gõ một số" }),
  fw("Q2b · A rectangle has ____ lines of symmetry.", ["2", "two"], "Hình chữ nhật (không vuông) có 2 trục đối xứng: một dọc, một ngang qua tâm. (Đường chéo KHÔNG phải trục đối xứng.) " + U5, ph2("Q2b"), { pid: "T2-Q2b", hint: "Gõ một số" }),
  fw("Q2c · A parallelogram has ____ pairs of parallel sides.", ["2", "two"], "Parallelogram = 'hình có 2 cặp cạnh đối song song'. Hình thang (trapezium) mới chỉ có 1 cặp. " + U5, ph2("Q2c"), { pid: "T2-Q2c", hint: "Gõ một số" }),
  fw("Q2d · A kite has ____ pairs of adjacent equal sides.", ["2", "two"], "Diều (kite): 2 cặp cạnh KỀ nhau bằng nhau (adjacent = kề). Khác parallelogram có cạnh ĐỐI bằng nhau. " + U5, ph2("Q2d"), { pid: "T2-Q2d", hint: "Gõ một số" }),
  mc("Q3a · (Phiếu bắt vẽ trên lưới chấm.) Which shape is a SQUARE?", SHAPEOPT, 0, "Hình vuông: 4 cạnh bằng nhau + 4 góc vuông — Shape A. Shape B là kite, C là hình thang cân, D là hình bình hành. " + U5, cv2("Q3 · hình vuông"), { src: "cv", pid: "T2-Q3sq", svg: F_GRID4, g: "sangtao" }),
  mc("Q3b · Which shape is a PARALLELOGRAM?", SHAPEOPT, 3, "Hình bình hành: 2 cặp cạnh đối song song, nghiêng, không có góc vuông — Shape D. Shape C cũng có cạnh nghiêng nhưng chỉ 1 cặp song song (đáy trên và đáy dưới). " + U5, cv2("Q3 · hình bình hành"), { src: "cv", pid: "T2-Q3pa", svg: F_GRID4, g: "sangtao" }),
  mc("Q3c · Which shape is an ISOSCELES TRAPEZIUM?", SHAPEOPT, 2, "Hình thang cân: 1 cặp cạnh song song (trên/dưới) và hai cạnh bên bằng nhau — Shape C. Khi vẽ trên lưới: đếm sao cho hai bên 'lệch' bằng nhau. " + U5, cv2("Q3 · hình thang cân"), { src: "cv", pid: "T2-Q3it", svg: F_GRID4, g: "sangtao" }),
  mc("Q4 · Which of these quadrilaterals have diagonals that meet at 90°? (Tick all correct answers.)", ["Square, rhombus and kite", "Square, rectangle and rhombus", "Rectangle, parallelogram and kite", "Square, rectangle and parallelogram"], 0, "Đường chéo vuông góc (90°) ở: hình vuông, hình thoi (rhombus), diều (kite). Hình chữ nhật và hình bình hành: đường chéo cắt nhau tại trung điểm nhưng KHÔNG vuông góc (trừ khi là hình vuông/hình thoi). " + U5, ph2("Q4 (phiếu tick 3 ô, game gộp thành 1 câu chọn)"), { pid: "T2-Q4", g: "kiennhan" }),
  fw("Q5a · Use the letters on the diagram. What is the CENTRE of the circle?", ["R", "point R", "r"], "Tâm (centre) là điểm giữa vòng tròn — R. P, Q, S nằm trên đường tròn (circumference). " + U5, ph2("Q5 · centre"), { pid: "T2-Q5a", svg: F_CIRCLE_PQRS, hint: "Gõ 1 chữ cái" }),
  fw("Q5b · Which line is a RADIUS of the circle?", ["RS", "SR", "line RS"], "Bán kính (radius) nối TÂM tới một điểm trên đường tròn: R → S = RS. " + U5, ph2("Q5 · radius"), { pid: "T2-Q5b", svg: F_CIRCLE_PQRS, hint: "Gõ 2 chữ cái" }),
  fw("Q5c · Which line is a DIAMETER of the circle?", ["PQ", "QP", "line PQ"], "Đường kính (diameter) đi qua TÂM và có 2 đầu trên đường tròn: P → R → Q = PQ. Dài gấp đôi bán kính. " + U5, ph2("Q5 · diameter"), { pid: "T2-Q5c", svg: F_CIRCLE_PQRS, hint: "Gõ 2 chữ cái" }),
  fw("Q6 · (Phiếu bắt vẽ.) You draw a circle with a diameter of 4 cm using a compass. What radius should the compass be set to?", cm(2), "Compass đặt theo BÁN KÍNH: 4 ÷ 2 = 2 cm. Vẽ xong, đo ngang qua tâm phải được 4 cm. " + U5, cv2("Q6 · vẽ đường tròn d = 4 cm"), { src: "cv", pid: "T2-Q6", unit: true, g: "kiennhan", hint: "Gõ kèm đơn vị" })
];

// =====================================================================
// CHẶNG 2 · TERM TEST 2 — cổng 2B: phiếu Q7–Q10 (14 câu)
// =====================================================================
const C2B = [
  mc("Q7a · True or False? Every diameter passes through the centre of a circle.", TF, 0, "Đường kính LUÔN đi qua tâm — đó là định nghĩa. " + U5, ph2("Q7a"), { pid: "T2-Q7a" }),
  mc("Q7b · True or False? A circle can have two radii of different lengths.", TF, 1, "Mọi bán kính của cùng một đường tròn đều BẰNG NHAU (cùng khoảng cách từ tâm tới đường tròn). " + U5, ph2("Q7b"), { pid: "T2-Q7b" }),
  mc("Q7c · True or False? The diameter is twice the length of the radius.", TF, 0, "d = 2 × r. Đúng cho mọi đường tròn. " + U5, ph2("Q7c"), { pid: "T2-Q7c" }),
  mc("Q7d · True or False? There is only one diameter on each circle.", TF, 1, "Vẽ được VÔ SỐ đường kính (xoay quanh tâm), tất cả đều dài bằng nhau. Bit từng viết rồi gạch — chữ 'only one' là bẫy. " + U5, ph2("Q7d"), { pid: "T2-Q7d" }),
  fw("Q8a · Circle A has a radius of 4 cm. What is its diameter?", cm(8), "Đường kính = 2 × bán kính = 2 × 4 = 8 cm. " + U5, ph2("Q8a"), { pid: "T2-Q8a", svg: F_CIRCLES_AB, unit: true, hint: "Gõ kèm đơn vị" }),
  fw("Q8b · Circle B has a diameter of 10 cm. What is its radius?", cm(5), "Bán kính = đường kính ÷ 2 = 10 ÷ 2 = 5 cm. " + U5, ph2("Q8b"), { pid: "T2-Q8b", svg: F_CIRCLES_AB, unit: true, hint: "Gõ kèm đơn vị" }),
  fw("Q9 · Write the order of rotational symmetry of shape 1 (the square).", ["4", "four"], "Xoay hình vuông 90° thì nó trùng lại chính nó; vòng 360° trùng 4 lần ⇒ bậc (order) 4. " + U5, ph2("Q9 · ①"), { pid: "T2-Q9a", svg: F_ROT4, hint: "Gõ một số" }),
  fw("Q9 · Write the order of rotational symmetry of shape 2 (the equilateral triangle).", ["3", "three"], "Tam giác đều trùng lại sau mỗi 120° ⇒ 360 ÷ 120 = 3 lần ⇒ bậc 3. " + U5, ph2("Q9 · ②"), { pid: "T2-Q9b", svg: F_ROT4, hint: "Gõ một số" }),
  fw("Q9 · Write the order of rotational symmetry of shape 3 (the double arrow).", ["2", "two"], "Mũi tên hai đầu xoay 180° thì trùng lại ⇒ 2 lần trong một vòng ⇒ bậc 2. " + U5, ph2("Q9 · ③"), { pid: "T2-Q9c", svg: F_ROT4, hint: "Gõ một số" }),
  fw("Q9 · Write the order of rotational symmetry of shape 4 (the cross).", ["4", "four"], "Hình chữ thập (dấu cộng) có 4 cánh bằng nhau, trùng lại sau mỗi 90° ⇒ bậc 4. " + U5, ph2("Q9 · ④"), { pid: "T2-Q9d", svg: F_ROT4, hint: "Gõ một số" }),
  mc("Q10a · True or False? A rectangle has exactly one pair of parallel sides.", TF, 1, "Hình chữ nhật có 2 cặp cạnh đối song song. 'Exactly one pair' mô tả hình thang (trapezium). " + U5, ph2("Q10a"), { pid: "T2-Q10a" }),
  mc("Q10b · True or False? A parallelogram has two pairs of equal sides.", TF, 0, "Hình bình hành có 2 cặp cạnh đối bằng nhau (và song song). " + U5, ph2("Q10b"), { pid: "T2-Q10b" }),
  mc("Q10c · True or False? A rhombus always has four right angles.", TF, 1, "Hình thoi có 4 cạnh bằng nhau nhưng góc KHÔNG nhất thiết vuông. Chỉ khi 4 góc vuông thì nó là hình vuông. " + U5, ph2("Q10c"), { pid: "T2-Q10c" }),
  mc("Q10d · True or False? Every quadrilateral can tessellate.", TF, 0, "ĐÚNG: MỌI tứ giác (kể cả tứ giác bất kỳ không đều) đều lát kín được mặt phẳng, không hở không chồng. Đừng nhầm với ngũ giác đều — không lát được. " + U5, ph2("Q10d"), { pid: "T2-Q10d", g: "benchi" })
];

// =====================================================================
// CHẶNG 2 · TERM TEST 2 — cổng 2C: level up (20 câu, câu mới)
// =====================================================================
const C2C = [
  mc("Which quadrilateral has 4 equal sides but its angles are NOT all right angles?", ["Square", "Rhombus", "Rectangle", "Kite"], 1, "Hình thoi (rhombus): 4 cạnh bằng nhau, góc không nhất thiết vuông. Hình vuông thì có 4 góc vuông; hình chữ nhật chỉ cạnh đối bằng nhau; kite chỉ 2 cặp cạnh kề bằng nhau. " + U5, own(U5), OWN),
  fw("How many lines of symmetry does a square have?", ["4", "four"], "Hình vuông có 4 trục: 2 trục qua trung điểm cạnh đối + 2 đường chéo. " + U5, own(U5), Object.assign({ hint: "Gõ một số" }, OWN)),
  fw("How many lines of symmetry does a rhombus (that is not a square) have?", ["2", "two"], "Hình thoi (không vuông) có 2 trục: chính là 2 đường chéo. Không có trục qua trung điểm cạnh. " + U5, own(U5), Object.assign({ hint: "Gõ một số" }, OWN)),
  fw("How many lines of symmetry does a kite have?", ["1", "one"], "Diều có đúng 1 trục: đường chéo nối hai đỉnh nơi các cạnh bằng nhau gặp nhau. " + U5, own(U5), Object.assign({ hint: "Gõ một số" }, OWN)),
  fw("How many lines of symmetry does a parallelogram (that is not a rectangle or rhombus) have?", ["0", "none", "zero", "no lines"], "Hình bình hành nghiêng KHÔNG có trục đối xứng nào — nhưng có đối xứng quay bậc 2. Bẫy hay gặp: tưởng đường chéo là trục. " + U5, own(U5), Object.assign({ g: "benchi", hint: "Gõ một số" }, OWN)),
  mc("A quadrilateral has exactly ONE pair of parallel sides. What is it?", ["Rectangle", "Parallelogram", "Trapezium", "Rhombus"], 2, "Trapezium = đúng 1 cặp cạnh song song. Rectangle, parallelogram, rhombus đều có 2 cặp. " + U5, own(U5), OWN),
  mc("True or False? Every square is also a rectangle.", TF, 0, "Hình vuông có 4 góc vuông và cạnh đối bằng nhau, song song ⇒ thoả mọi điều kiện của hình chữ nhật. Hình vuông là hình chữ nhật 'đặc biệt'. " + U5, own(U5), OWN),
  mc("True or False? Every rectangle is also a square.", TF, 1, "Sai: hình chữ nhật 6 cm × 4 cm không phải hình vuông vì 4 cạnh không bằng nhau. " + U5, own(U5), OWN),
  fw("A circle has a radius of 7 cm. What is its diameter?", cm(14), "d = 2 × r = 2 × 7 = 14 cm. " + U5, own(U5), Object.assign({ unit: true, hint: "Gõ kèm đơn vị" }, OWN)),
  fw("A circle has a diameter of 18 cm. What is its radius?", cm(9), "r = d ÷ 2 = 18 ÷ 2 = 9 cm. " + U5, own(U5), Object.assign({ unit: true, hint: "Gõ kèm đơn vị" }, OWN)),
  fw("The distance all the way around a circle has a special name. What is it called?", ["circumference", "the circumference"], "Chu vi hình tròn gọi là circumference (không dùng 'perimeter'). Chính tả: cir-cum-fer-ence. " + U5, own(U5), Object.assign({ hint: "Gõ 1 từ" }, OWN)),
  mc("Which is the LONGEST straight line you can draw from one side of a circle to the other, inside the circle?", ["A radius", "A diameter", "The circumference", "A line that does not touch the centre"], 1, "Đoạn thẳng dài nhất nối hai điểm của đường tròn là đường kính (đi qua tâm). Mọi đoạn không qua tâm đều ngắn hơn. Circumference là đường cong, không phải đoạn thẳng. " + U5, own(U5), Object.assign({ g: "sangtao" }, OWN)),
  mc("Circle X has a radius of 3 cm. Circle Y has a diameter of 8 cm. Which circle is bigger?", ["Circle X", "Circle Y", "They are the same size", "You cannot tell"], 1, "Đổi cùng một đại lượng: Y có đường kính 8 cm ⇒ bán kính 4 cm > 3 cm của X. Hoặc X có đường kính 6 cm < 8 cm. Y lớn hơn. Bẫy: so 3 với 8 khi một bên là bán kính, một bên là đường kính. " + U5, own(U5), Object.assign({ g: "sangtao" }, OWN)),
  fw("Linh sets her compass to 3.5 cm and draws a circle. What is the diameter of her circle?", cm(7), "Compass đặt = BÁN KÍNH 3,5 cm ⇒ đường kính = 2 × 3,5 = 7 cm. " + U5, own(U5), Object.assign({ unit: true, g: "kiennhan", hint: "Gõ kèm đơn vị" }, OWN)),
  fw("What is the order of rotational symmetry of a rectangle that is not a square?", ["2", "two"], "Hình chữ nhật xoay 180° thì trùng lại ⇒ bậc 2 (xoay 90° thì không trùng, vì dài ≠ rộng). " + U5, own(U5), Object.assign({ hint: "Gõ một số" }, OWN)),
  fw("What is the order of rotational symmetry of a regular hexagon?", ["6", "six"], "Lục giác đều trùng lại sau mỗi 60° ⇒ 360 ÷ 60 = 6 ⇒ bậc 6. Đa giác đều n cạnh có bậc n. " + U5, own(U5), Object.assign({ svg: F_HEX, hint: "Gõ một số" }, OWN)),
  fw("What is the order of rotational symmetry of a regular pentagon?", ["5", "five"], "Ngũ giác đều có 5 cạnh ⇒ bậc 5 (trùng lại sau mỗi 72°). " + U5, own(U5), Object.assign({ hint: "Gõ một số" }, OWN)),
  mc("Which of these shapes has NO rotational symmetry (order 1)?", ["Square", "Rhombus", "Isosceles triangle (not equilateral)", "Parallelogram"], 2, "Tam giác cân (không đều) chỉ trùng lại khi xoay đủ 360° ⇒ bậc 1, tức không có đối xứng quay. Hình vuông bậc 4; hình thoi và hình bình hành bậc 2. " + U5, own(U5), Object.assign({ g: "benchi" }, OWN)),
  mc("A shape has rotational symmetry of order 4. You turn it 90° about its centre. What happens?", ["It looks exactly the same", "It looks upside down", "It becomes its mirror image", "It looks different until you turn it 180°"], 0, "Bậc 4 ⇒ trùng lại sau mỗi 360 ÷ 4 = 90°. Xoay 90° trông y hệt ban đầu. " + U5, own(U5), Object.assign({ g: "sangtao" }, OWN)),
  fw("What is the order of rotational symmetry of the capital letter H (in a simple block font)?", ["2", "two"], "Chữ H xoay 180° thì trùng lại; xoay 90° thì thành chữ nằm ngang ⇒ bậc 2. " + U5, own(U5), Object.assign({ g: "sangtao", hint: "Gõ một số" }, OWN))
];

// =====================================================================
// CHẶNG 3 · TỔNG HỢP THỬ THÁCH (20 câu, câu mới, trộn Test 1 + Test 2)
// =====================================================================
const U_ALL = "Tổng hợp Unit 14 + 16 + 5";
const C3 = [
  fw("A rectangle has perimeter 32 cm. Its length is 3 times its width. What is its AREA?", cm2(48), "Nửa chu vi = dài + rộng = 16. Dài = 3 × rộng ⇒ 4 phần bằng nhau = 16 ⇒ rộng = 4 cm, dài = 12 cm. Diện tích = 12 × 4 = 48 cm². (Kiểm tra: 2 × (12 + 4) = 32 ✓.)", own(U_ALL), Object.assign({ unit: true, g: "benchi", hint: "Gõ kèm đơn vị" }, OWN)),
  fw("A 10 cm × 6 cm rectangle has a 3 cm × 3 cm square cut from one corner (see the shape). What is the AREA of the shape that is left?", cm2(51), "Diện tích còn lại = diện tích ban đầu − phần cắt = 10 × 6 − 3 × 3 = 60 − 9 = 51 cm². " + U14, own(U14), Object.assign({ svg: F_NOTCH, unit: true, g: "kiennhan", hint: "Gõ kèm đơn vị" }, OWN)),
  fw("What is the PERIMETER of the same shape (10 cm × 6 cm with a 3 cm × 3 cm corner cut out)?", cm(32), "Cắt một góc vuông thì chu vi KHÔNG đổi: bớt 3 cm (cạnh trên) và 3 cm (cạnh phải) nhưng thêm 3 + 3 cm của vết cắt. Chu vi = 2 × (10 + 6) = 32 cm. Cộng 6 cạnh: 7 + 3 + 3 + 3 + 10 + 6 = 32 cm. " + U14, own(U14), Object.assign({ svg: F_NOTCH, unit: true, g: "benchi", hint: "Gõ kèm đơn vị" }, OWN)),
  fw("A circle fits exactly inside a square of side 10 cm, touching all four sides. What is the radius of the circle?", cm(5), "Đường kính vòng tròn = cạnh hình vuông = 10 cm ⇒ bán kính = 10 ÷ 2 = 5 cm. " + U5, own(U5), Object.assign({ svg: F_CIRC_IN_SQ, unit: true, g: "sangtao", hint: "Gõ kèm đơn vị" }, OWN)),
  fw("The diameter of a circle is equal to the side of a square whose perimeter is 24 cm. What is the radius of the circle?", cm(3), "Cạnh hình vuông = 24 ÷ 4 = 6 cm. Đường kính = 6 cm ⇒ bán kính = 6 ÷ 2 = 3 cm. Ba bước: chu vi → cạnh → đường kính → bán kính. " + U_ALL, own(U_ALL), Object.assign({ unit: true, g: "benchi", hint: "Gõ kèm đơn vị" }, OWN)),
  mc("A rectangle has area 24 cm² AND perimeter 20 cm. What are its length and width?", ["6 cm by 4 cm", "8 cm by 3 cm", "12 cm by 2 cm", "5 cm by 4 cm"], 0, "Thử từng đáp án: 6 × 4 = 24 và 2 × (6 + 4) = 20 ✓. 8 × 3 = 24 nhưng chu vi 22; 12 × 2 = 24 nhưng chu vi 28; 5 × 4 có diện tích 20. Phải thoả CẢ HAI điều kiện. " + U14, own(U14), Object.assign({ g: "sangtao" }, OWN)),
  fw("A plane leaves Hanoi at 23:15 on Monday. The flight takes 5 hours 30 minutes. Write the arrival time AND day in HANOI time.", dt("04:45", "Tuesday"), "23:15 + 5 giờ = 04:15 (qua nửa đêm ⇒ sang ngày Tuesday); + 30 phút = 04:45. " + U16, own(U16), Object.assign({ g: "kiennhan" }, DAYHINT, OWN)),
  fw("The same plane lands in Tokyo (UTC+9; Hanoi is UTC+7). Write the local time AND day in TOKYO when it arrives.", dt("06:45", "Tuesday"), "Giờ Hanoi lúc hạ cánh là 04:45 Tuesday. Tokyo nhanh hơn Hanoi 2 giờ (9 − 7) ⇒ 06:45 Tuesday. " + U16, own(U16), Object.assign({ svg: TB_TZ, g: "benchi" }, DAYHINT, OWN)),
  fw("A match starts at 20:00 on Saturday in London (UTC+0). Write the time AND day in Sydney (UTC+11).", dt("07:00", "Sunday"), "20:00 + 11 giờ = 31:00 ⇒ trừ 24 ⇒ 07:00 của ngày HÔM SAU ⇒ 07:00 on Sunday. " + U16, own(U16), Object.assign({ svg: TB_TZ, g: "benchi" }, DAYHINT, OWN)),
  fw("It is 05:30 on Sunday in Sydney (UTC+11). Write the time AND day in London (UTC+0).", dt("18:30", "Saturday"), "05:30 − 11 giờ: lùi 5 giờ 30 về 00:00, còn 5 giờ 30 nữa ⇒ 24:00 − 5:30 = 18:30 của ngày HÔM TRƯỚC ⇒ 18:30 on Saturday. " + U16, own(U16), Object.assign({ svg: TB_TZ, g: "benchi" }, DAYHINT, OWN)),
  fw("It is 21:00 in Hanoi (UTC+7). What time is it in Dubai (UTC+4)?", tm("18:00"), "Dubai CHẬM hơn Hanoi 3 giờ (7 − 4): 21:00 − 3 giờ = 18:00. Đi về phía Tây thì giờ nhỏ lại. " + U16, own(U16), Object.assign({ svg: TB_TZ, g: "kiennhan" }, TIMEHINT, OWN)),
  fw("Maths ends at 14:35. After a 15-minute break, a Science lesson lasts 1 hour 5 minutes. At what time does Science end?", tm("15:55"), "14:35 + 15 phút = 14:50 (Science bắt đầu). 14:50 + 1 giờ = 15:50; + 5 phút = 15:55. " + U16, own(U16), Object.assign({ g: "kiennhan" }, TIMEHINT, OWN)),
  fw("Bit does homework from 16:40 to 18:15 but has a 20-minute break in the middle. How long does he actually work?", dur(1, 15), "16:40 → 18:15: 16:40 → 17:00 = 20 phút; 17:00 → 18:00 = 60 phút; 18:00 → 18:15 = 15 phút ⇒ 95 phút. Trừ nghỉ 20 phút ⇒ 75 phút = 1 hour 15 minutes. " + U16, own(U16), Object.assign({ g: "kiennhan" }, DURHINT, OWN)),
  mc("Who am I? 4 equal sides · diagonals meet at 90° · 2 lines of symmetry · rotational symmetry of order 2 · angles are not right angles.", ["Square", "Rhombus", "Kite", "Rectangle"], 1, "Square có 4 trục và bậc 4; kite chỉ 1 trục và không có đối xứng quay; rectangle không có đường chéo vuông góc và cạnh không bằng nhau. Chỉ rhombus khớp cả 5 gợi ý. " + U5, own(U5), Object.assign({ g: "sangtao" }, OWN)),
  mc("Who am I? 4 right angles · opposite sides equal · 2 lines of symmetry · order 2 rotational symmetry · diagonals do NOT meet at 90°.", ["Square", "Rectangle", "Parallelogram", "Rhombus"], 1, "Rectangle (không vuông): 4 góc vuông, 2 trục, bậc 2, đường chéo bằng nhau nhưng không vuông góc. Square sẽ có đường chéo vuông góc và 4 trục. " + U5, own(U5), Object.assign({ g: "sangtao" }, OWN)),
  mc("Who am I? 2 pairs of adjacent equal sides · diagonals meet at 90° · exactly 1 line of symmetry · no rotational symmetry.", ["Kite", "Rhombus", "Isosceles trapezium", "Parallelogram"], 0, "Kite: 1 trục, bậc 1 (không đối xứng quay), đường chéo vuông góc. Rhombus có 2 trục và bậc 2; isosceles trapezium có đường chéo không vuông góc; parallelogram không có trục. " + U5, own(U5), Object.assign({ g: "sangtao" }, OWN)),
  mc("True or False? The number of lines of symmetry of a shape is ALWAYS equal to its order of rotational symmetry.", TF, 1, "Sai! Ví dụ hình bình hành nghiêng: 0 trục đối xứng nhưng bậc đối xứng quay là 2. (Với đa giác ĐỀU thì hai số này bằng nhau; nhưng 'always' là sai.) " + U5, own(U5), Object.assign({ g: "benchi" }, OWN)),
  fw("A regular hexagon has every side 5 cm long. What is its perimeter?", cm(30), "Lục giác đều có 6 cạnh bằng nhau: 6 × 5 = 30 cm. " + U14, own(U14), Object.assign({ svg: F_HEX_SIDE, unit: true, hint: "Gõ kèm đơn vị" }, OWN)),
  fw("How many lines of symmetry does a regular hexagon have?", ["6", "six"], "Đa giác đều n cạnh có n trục đối xứng: hexagon ⇒ 6 (3 trục qua đỉnh đối + 3 trục qua trung điểm cạnh đối). " + U5, own(U5), Object.assign({ svg: F_HEX, g: "sangtao", hint: "Gõ một số" }, OWN)),
  mc("Which statement is TRUE?", ["A circle has exactly one diameter", "The diagonals of a rectangle always meet at 90°", "A parallelogram has 2 lines of symmetry", "A diameter is always twice as long as a radius of the same circle"], 3, "Đúng: d = 2r. Sai: một đường tròn có vô số đường kính; đường chéo hình chữ nhật chỉ vuông góc nếu là hình vuông; hình bình hành nghiêng không có trục đối xứng. " + U5, own(U5), Object.assign({ g: "tinhtao" }, OWN))
];

// =====================================================================
// CÁC CHẶNG (3 khu: Term Test 1 · Term Test 2 · Tổng hợp) — chia cổng ≤ 20 câu
// =====================================================================
const ZONES = [
  { id: "z1", name: "Chặng 1 · Term Test 1", sub: "Unit 14 Area & perimeter + Unit 16 Time intervals & time zones", color: "#3fa7f5", icon: "clock" },
  { id: "z2", name: "Chặng 2 · Term Test 2", sub: "Unit 5 Quadrilaterals, Circles & Rotational symmetry", color: "#a58bff", icon: "planet" },
  { id: "z3", name: "Chặng 3 · Tổng hợp Thử thách", sub: "Trộn cả 3 Unit: nhiều bước, nhiều bẫy — như đề thi thật", color: "#ff9147", icon: "flame" }
];
const part = (name, items) => ({ name, items });
const CHANGS = [
  { id: "t1a", zone: "z1", mins: 8, name: "Term Test 1 · Cổng A — Đề phiếu y hệt", short: "T1 · Phiếu", date: "Phiếu Revision Test 1 · giống hệt (17 câu, 15 điểm)", color: "#3fa7f5", icon: "clock",
    blurb: "Làm lại đúng 17 ô của phiếu: khoảng thời gian 24h, bảng tàu, chu vi–diện tích chữ L, múi giờ qua nửa đêm, ghép hình chữ nhật.", parts: [part("Q1 · 24h · Q2 · chữ L · Q3 · múi giờ · Q4 · ghép hình", C1A)] },
  { id: "t1b", zone: "z1", mins: 12, name: "Term Test 1 · Cổng B — Level Up", short: "T1 · Level Up", date: "Câu mới nâng cấp (18 câu)", color: "#41d99b", icon: "compass",
    blurb: "Tìm cạnh còn thiếu, chu vi vs diện tích, chữ L khác, thời gian qua nửa đêm, múi giờ đổi NGÀY — đúng chỗ dễ mất điểm.", parts: [part("Chu vi · diện tích · thời gian · múi giờ", C1B)] },
  { id: "t2a", zone: "z2", mins: 8, name: "Term Test 2 · Cổng A — Phiếu Q1–Q6", short: "T2 · Phiếu Q1–6", date: "Phiếu Revision Test 2 · giống hệt (15 câu)", color: "#a58bff", icon: "planet",
    blurb: "Tên tứ giác, tính chất, chọn hình đúng (phiếu bắt vẽ → chọn hình), đường chéo vuông góc, tâm–bán kính–đường kính.", parts: [part("Q1–Q2 tứ giác · Q3 hình · Q4 đường chéo · Q5–Q6 hình tròn", C2A)] },
  { id: "t2b", zone: "z2", mins: 8, name: "Term Test 2 · Cổng B — Phiếu Q7–Q10", short: "T2 · Phiếu Q7–10", date: "Phiếu Revision Test 2 · giống hệt (14 câu)", color: "#ff7a45", icon: "bolt",
    blurb: "Đúng/sai về hình tròn và tứ giác, bán kính ↔ đường kính, bậc đối xứng quay, tessellate.", parts: [part("Q7 · Q8 hình tròn · Q9 đối xứng quay · Q10 đúng/sai", C2B)] },
  { id: "t2c", zone: "z2", mins: 12, name: "Term Test 2 · Cổng C — Level Up", short: "T2 · Level Up", date: "Câu mới nâng cấp (20 câu)", color: "#3fa7f5", icon: "galaxy",
    blurb: "Trục đối xứng từng hình, hình nào là hình nào, đường kính dài nhất, đổi r ↔ d, bậc đối xứng quay (hexagon, pentagon, chữ H).", parts: [part("Tứ giác · hình tròn · đối xứng quay", C2C)] },
  { id: "t3", zone: "z3", mins: 15, name: "Chặng 3 · Tổng hợp Thử thách", short: "Tổng hợp", date: "Câu mới trộn 3 Unit (20 câu)", color: "#ff9147", icon: "flame",
    blurb: "Chu vi & diện tích nhiều bước, hình tròn trong hình vuông, chuyến bay qua nửa đêm + đổi múi giờ, 'Who am I?' cho tứ giác, câu đúng/sai có bẫy 'always'.", parts: [part("Hình & số đo · Giờ & múi giờ · Tứ giác & đối xứng", C3)] }
];
// xáo vị trí đáp án đúng của câu chọn (cố định, không random mỗi lần mở) — để đáp án không dồn ở A. Bỏ qua bộ phương án có thứ tự cố định (True/False, Shape A–D gắn với hình).
const FIXED_OPTS = [TF, SHAPEOPT];
(function () { let k = 0; CHANGS.forEach(ch => ch.parts.forEach(p => p.items.forEach(it => {
  if (it.k !== "mc" || FIXED_OPTS.indexOf(it.o) >= 0) return;
  const n = it.o.length, right = it.o[it.c], rest = it.o.filter((_, i) => i !== it.c), r = k % rest.length, rot = rest.slice(r).concat(rest.slice(0, r)), target = (k * 3 + 1) % n;
  rot.splice(target, 0, right); it.o = rot; it.c = target; k++;
}))); })();
// GIỜ LÀM BÀI (`mins`, phút): CHƯA có giờ thi Toán thật của cô (Duyên chưa báo) → ước lượng ~25–40 giây/câu; đồng hồ mặc định TẮT, bật bằng nút "Tính giờ".
// làm phẳng: items có n, id; sections = [tên, từ, đến)
CHANGS.forEach(ch => { ch.items = []; ch.sections = []; ch.parts.forEach(p => { const a = ch.items.length; p.items.forEach(it => ch.items.push(it)); ch.sections.push([p.name, a, ch.items.length]); }); ch.items.forEach((it, i) => { it.n = i + 1; it.id = ch.id + "-" + (i + 1); }); });
