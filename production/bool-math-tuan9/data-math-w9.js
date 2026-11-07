// DỮ LIỆU GAME "Đảo Ngọc Thuyền Giấy — Toán Tuần 9" (Bool, lớp 2CI3). Tách khỏi khung trang (index.html).
// 3 chặng tăng dần độ khó: C1 HDHC tuần 9 · C2 Phiếu bồi dưỡng số 1 tuần 9 + Góc thử tài · C3 Đỉnh Núi Ngọc tổng hợp (level cao). (Bài thi giữa kì I có game riêng — phiên khác.)
// NGUỒN: raw/bool/2026-11-07-math-w9-drive-snapshot.md (ảnh IMG_0886-0889 tuần 9).
// Mỗi chặng: phần "y hệt phiếu/đề" (isNew=false, đáp án theo cô chấm hoặc vault tự giải ghi rõ) + "đề mới nhắm lỗi thật của Bool" (isNew=true, kiểm bằng tools/check-data.js).
// Thuộc tính kiểm máy: chk (phép tính), vdow (thứ của ngày), vplus (cộng/lùi ngày qua tháng), vboth.
const GEMS = {
  canthan:   { name: "Hồng Ngọc Cẩn Thận",   color: "#ff3fa4", why: "viết đúng từng chữ, từng đơn vị" },
  kiennhan:  { name: "Tím Lilac Kiên Nhẫn",   color: "#b98cff", why: "nhớ đúng số, ngày, phép tính" },
  tinhmat:   { name: "Vàng Tinh Mắt",         color: "#ffd166", why: "nhìn hình, đếm đúng" },
  tinhtao:   { name: "Lam Ngọc Tỉnh Táo",     color: "#6ec6ff", why: "đọc kỹ đề, chọn đúng" },
  thongminh: { name: "Ngọc Bích Thông Minh",  color: "#5eead4", why: "suy luận, nâng cao" }
};

// ---------- hàm dựng câu ----------
const mc   = (q, o, c, why, ref, x) => Object.assign({ k: "mc", g: "tinhtao", max: 1, q, o, c, why, ref }, x || {});
const fill = (q, accept, why, ref, x) => Object.assign({ k: "fill", g: "kiennhan", max: 1, q, accept: [].concat(accept), why, ref }, x || {});
const DS = ["Đúng", "Sai"];
const ds = (q, isTrue, why, ref, x) => mc(q, DS, isTrue ? 0 : 1, why, ref, x);

// ---------- hình SVG (vẽ dữ kiện của đề, không vẽ sẵn đáp án) ----------
const SV = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" xmlns="http://www.w3.org/2000/svg" font-family="'Segoe UI',Roboto,Arial,sans-serif" style="max-height:none">${inner}</svg>`;
const TX = (x, y, s, sz, fill, anchor, w) => `<text x="${x}" y="${y}" font-size="${sz || 13}" fill="${fill || '#2b2b3a'}" text-anchor="${anchor || 'middle'}" font-weight="${w || 700}">${s}</text>`;
const EM = (x, y, e, sz) => { sz = sz || 24; return `<text x="${x}" y="${y + sz * 0.36}" font-size="${sz}" text-anchor="middle">${e}</text>`; };
function pile(n, e, cap) {              // n đồ vật xếp lưới
  const cols = Math.min(10, n), rows = Math.ceil(n / cols); let s = "";
  for (let i = 0; i < n; i++) s += EM(14 + (i % cols) * 28 + 14, 8 + Math.floor(i / cols) * 28 + 14, e, 22);
  const W = Math.max(cols * 28 + 28, cap ? 160 : 0);
  return SV(W, rows * 28 + 16 + (cap ? 22 : 0), s.replace(/x="(\d+)"/g, (m, a) => `x="${+a + (W - cols * 28 - 28) / 2}"`) + (cap ? TX(W / 2, rows * 28 + 28, cap, 13) : ""));
}
function barCmp(a, la, b, lb, note) {   // hai thanh so sánh theo tỉ lệ (a,b) — không ghi hiệu
  const U = 3.4, h = 26; let s = "";
  s += TX(4, 22, la, 13, "#2a7fba", "start") + `<rect x="92" y="6" width="${a * U}" height="${h}" rx="6" fill="#d4ebff" stroke="#2a7fba" stroke-width="2"/>` + TX(92 + a * U + 8, 24, a, 14, "#2a7fba", "start");
  s += TX(4, 62, lb, 13, "#c2185b", "start") + `<rect x="92" y="46" width="${b * U}" height="${h}" rx="6" fill="#ffd9ea" stroke="#c2185b" stroke-width="2"/>` + TX(92 + b * U + 8, 64, b, 14, "#c2185b", "start");
  if (note) s += TX(4, 92, note, 12, "#6b7080", "start", 600);
  return SV(92 + Math.max(a, b) * U + 60, note ? 100 : 82, s);
}
const NOTE_C = { 100: ["#dff3ff", "#2a7fba"], 200: ["#ffe3ec", "#c2185b"], 500: ["#e6f7d8", "#3a8f2e"], 1000: ["#fff2bf", "#a77b00"], 300: ["#eee", "#999"] };
function notes(list, cap) {             // list: [[mệnh giá, số tờ], ...]
  let s = "", x = 6; list.forEach(([v, k]) => { for (let i = 0; i < k; i++) { const c = NOTE_C[v]; s += `<rect x="${x}" y="${8 + i * 3}" width="84" height="42" rx="6" fill="${c[0]}" stroke="${c[1]}" stroke-width="2"/>` + TX(x + 42, 36 + i * 3, v, 17, c[1]) + TX(x + 42, 20 + i * 3, "đồng", 10, c[1], "middle", 600); x += 16; } x += 76; });
  return SV(x + 6, 62 + (cap ? 20 : 0), s + (cap ? TX(x / 2, 76, cap, 12, "#6b7080") : ""));
}
function clock(h, m, cap) {
  const r = 40, cx = 50, cy = 50; let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#2b2b3a" stroke-width="3"/>`;
  for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; s += TX(cx + 30 * Math.sin(a), cy - 30 * Math.cos(a) + 4, i, 11); }
  const am = m * Math.PI / 30, ah = ((h % 12) + m / 60) * Math.PI / 6;
  s += `<line x1="${cx}" y1="${cy}" x2="${cx + 20 * Math.sin(ah)}" y2="${cy - 20 * Math.cos(ah)}" stroke="#c2185b" stroke-width="5" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${cx + 30 * Math.sin(am)}" y2="${cy - 30 * Math.cos(am)}" stroke="#2a7fba" stroke-width="3" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="3" fill="#2b2b3a"/>`;
  return SV(100, 100 + (cap ? 18 : 0), s + (cap ? TX(50, 112, cap, 12) : ""));
}
function calSvg(y, m, circ) {           // lịch tháng, Thứ Hai ở đầu tuần; có ngày của tháng trước ở hàng đầu (như tờ lịch của trường)
  const first = (new Date(y, m - 1, 1).getDay() + 6) % 7, n = new Date(y, m, 0).getDate(), pn = new Date(y, m - 1, 0).getDate();
  const CW = 40, CH = 30, X0 = 4, Y0 = 34, H = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"]; let s = TX(X0 + 3.5 * CW, 18, "Tháng " + m + " năm " + y, 15, "#7b3fe4");
  H.forEach((h, i) => s += `<rect x="${X0 + i * CW}" y="${Y0 - 4}" width="${CW}" height="22" fill="#f3ecff" stroke="#7b3fe4"/>` + TX(X0 + i * CW + CW / 2, Y0 + 12, h, 12, "#7b3fe4"));
  const cells = []; for (let i = 0; i < first; i++) cells.push([pn - first + 1 + i, true]); for (let d = 1; d <= n; d++) cells.push([d, false]); while (cells.length % 7) cells.push([cells.length - first - n + 1, true]);
  cells.forEach((c, i) => { const cx = X0 + (i % 7) * CW, cy = Y0 + 18 + Math.floor(i / 7) * CH;
    s += `<rect x="${cx}" y="${cy}" width="${CW}" height="${CH}" fill="${c[1] ? '#f0f0f0' : '#fff'}" stroke="#9aa0b0"/>` + TX(cx + CW / 2, cy + 20, c[0], 13, c[1] ? "#aaa" : "#2b2b3a");
    if (!c[1] && circ && circ.includes(c[0])) s += `<circle cx="${cx + CW / 2}" cy="${cy + CH / 2}" r="13" fill="none" stroke="#c2185b" stroke-width="2.5"/>`; });
  return SV(X0 * 2 + 7 * CW, Y0 + 18 + Math.ceil(cells.length / 7) * CH + 6, s);
}
function snails() {                     // Hình 3 chú ốc sên (câu 9 đề giữa kì)
  return SV(330, 170, `<polyline points="30,28 90,12 190,70 250,70" fill="none" stroke="#2b2b3a" stroke-width="3"/>` + TX(24, 30, "A", 13) + TX(90, 8, "B", 13) + TX(190, 88, "C", 13) + TX(256, 66, "D", 13) +
    TX(60, 10, "7 cm", 11, "#c2185b") + TX(150, 36, "13 cm", 11, "#c2185b") + TX(228, 62, "15 cm", 11, "#c2185b") +
    `<path d="M30 96 C 90 70, 160 150, 250 125" fill="none" stroke="#2b2b3a" stroke-width="3"/>` + TX(24, 100, "X", 13) + TX(258, 128, "Y", 13) +
    `<line x1="30" y1="155" x2="250" y2="155" stroke="#2b2b3a" stroke-width="3"/><circle cx="140" cy="155" r="3" fill="#2b2b3a"/>` + TX(24, 160, "M", 13) + TX(140, 148, "N", 13) + TX(258, 160, "P", 13) +
    EM(10, 24, "①", 16) + EM(10, 94, "②", 16) + EM(10, 150, "③", 16));
}
function trap() {                       // hình thang ABCD có E trên DC, nối AE, BE (câu 10 đề giữa kì)
  return SV(250, 140, `<polygon points="60,20 190,20 230,110 20,110" fill="none" stroke="#2b2b3a" stroke-width="3"/><line x1="60" y1="20" x2="125" y2="110" stroke="#2b2b3a" stroke-width="3"/><line x1="190" y1="20" x2="125" y2="110" stroke="#2b2b3a" stroke-width="3"/>` +
    TX(52, 16, "A", 14) + TX(198, 16, "B", 14) + TX(238, 126, "C", 14) + TX(12, 126, "D", 14) + TX(125, 128, "E", 14));
}
function triD() {                       // tam giác ABC, D trên BC, nối AD
  return SV(240, 140, `<polygon points="120,14 20,112 220,112" fill="none" stroke="#2b2b3a" stroke-width="3"/><line x1="120" y1="14" x2="95" y2="112" stroke="#2b2b3a" stroke-width="3"/>` + TX(120, 10, "A", 14) + TX(10, 126, "B", 14) + TX(230, 126, "C", 14) + TX(95, 128, "D", 14));
}
function threePts(collinear, names) {   // 3 điểm: thẳng hàng hoặc không
  const P = collinear ? [[30, 80], [120, 55], [210, 30]] : [[30, 90], [120, 30], [210, 80]];
  let s = collinear ? `<line x1="20" y1="85" x2="220" y2="25" stroke="#2b2b3a" stroke-width="2"/>` : "";
  P.forEach((p, i) => s += `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#c2185b"/>` + TX(p[0], p[1] - 10, names[i], 14));
  return SV(240, 110, s);
}
function ken() {                        // lưới hình của Ken (HDHC câu 9)
  const sh = { T: (x, y) => `<polygon points="${x + 20},${y + 6} ${x + 6},${y + 34} ${x + 34},${y + 34}" fill="#222"/>`, C: (x, y) => `<circle cx="${x + 20}" cy="${y + 20}" r="14" fill="#222"/>`, Q: (x, y) => `<rect x="${x + 6}" y="${y + 6}" width="28" height="28" fill="#222"/>`,
    S: (x, y) => EM(x + 20, y + 20, "★", 34).replace('text-anchor', 'fill="#222" text-anchor'), D: (x, y) => `<polygon points="${x + 20},${y + 4} ${x + 36},${y + 20} ${x + 20},${y + 36} ${x + 4},${y + 20}" fill="#222"/>` };
  const g = ["TCQ", "TSC", "DQC"]; let s = ""; g.forEach((row, r) => [...row].forEach((c, i) => s += `<rect x="${6 + i * 40}" y="${6 + r * 40}" width="40" height="40" fill="#fff" stroke="#222" stroke-width="2"/>` + sh[c](6 + i * 40, 6 + r * 40)));
  return SV(132, 132, s);
}
function sheets(list, cap) {            // "áo" ghi số
  let s = ""; list.forEach((v, i) => s += EM(30 + i * 60, 30, "👕", 44) + TX(30 + i * 60, 36, v, 13, "#fff", "middle", 800));
  return SV(list.length * 60 + 4, 62 + (cap ? 18 : 0), s + (cap ? TX(list.length * 30, 72, cap, 12) : ""));
}
function chips(list, cols) {            // các phép tính trong ô
  const CWd = 78; let s = ""; list.forEach((v, i) => { const x = 4 + (i % cols) * (CWd + 6), y = 4 + Math.floor(i / cols) * 34; s += `<rect x="${x}" y="${y}" width="${CWd}" height="28" rx="14" fill="#fff2bf" stroke="#a77b00" stroke-width="2"/>` + TX(x + CWd / 2, y + 19, v, 14, "#5a4300"); });
  return SV(cols * (CWd + 6) + 4, Math.ceil(list.length / cols) * 34 + 8, s);
}
function melons() {                      // 15 quả dưa (dựng lại từ đáp án cô chấm) + 4 sọt
  const L = ["12 − 6", "15 − 9", "13 − 7", "11 − 5", "14 − 8", "15 − 8", "16 − 9", "11 − 4", "12 − 5", "9 + 1", "8 + 2", "8 + 5", "9 + 4", "10 + 3", "7 + 6"];
  let s = ""; [["A", 6], ["B", 7], ["C", 10], ["D", 13]].forEach(([n, v], i) => s += `<rect x="${8 + i * 98}" y="4" width="84" height="38" rx="8" fill="#e6f7d8" stroke="#3a8f2e" stroke-width="2"/>` + TX(50 + i * 98, 28, "Sọt " + n + ": " + v, 14, "#2a6a20"));
  L.forEach((v, i) => { const x = 8 + (i % 5) * 78, y = 56 + Math.floor(i / 5) * 40; s += `<ellipse cx="${x + 36}" cy="${y + 16}" rx="36" ry="17" fill="#9be07a" stroke="#3a8f2e" stroke-width="2"/>` + TX(x + 36, y + 21, v, 13, "#1d4d14"); });
  return SV(402, 180, s);
}
function seg(parts, cap) {              // sơ đồ đoạn nối (n phần, mỗi phần có nhãn)
  const U = 4; let s = "", x = 6; parts.forEach(([w, t, c]) => { s += `<rect x="${x}" y="8" width="${w * U}" height="30" fill="${c || '#d4ebff'}" stroke="#2a7fba" stroke-width="2"/>` + TX(x + w * U / 2, 28, t, 13); x += w * U; });
  return SV(x + 8, 46 + (cap ? 18 : 0), s + (cap ? TX(x / 2, 60, cap, 12) : ""));
}

// ---------- bộ dựng chặng ----------
function chang(o) {
  const items = [], sections = [];
  o.secs.forEach(([name, list, nw]) => { const a = items.length; list.forEach(it => { it.isNew = !!nw; items.push(it); }); sections.push([name, a, items.length]); });
  items.forEach((it, i) => { it.n = i + 1; it.id = o.id + "-" + (i + 1); });
  return Object.assign({}, o, { items, sections });
}

// =====================================================================
// CHẶNG 1 — HDHC TUẦN 9 (IMG_0886, 0887)
// =====================================================================
const H = (n, x) => "HDHC Tuần 9 · IMG_088" + (n <= 5 ? 6 : 7) + " câu " + n + (x ? " " + x : "");
const A1 = [
  mc("Cho phép tính 68 = 89 − 21, số 89 được gọi là:", ["Số trừ", "Số bị trừ", "Số hạng", "Hiệu"], 1, "Trong phép trừ: 89 là SỐ BỊ TRỪ, 21 là số trừ, 68 là hiệu.", H(2), { g: "tinhtao" }),
  ds("Vườn nhà bác Ba có 57 cây quýt, 69 cây cam, 20 cây bưởi.\n“Số cây quýt ít hơn số cây cam là 12 cây.”", true, "69 − 57 = 12 → ĐÚNG. (Bool đã ghi S — nhầm. Muốn biết “ít hơn bao nhiêu” thì lấy số lớn trừ số bé.)", H(3, "ý 1"), { chk: ["69-57", 12], svg: barCmp(57, "Quýt", 69, "Cam"), g: "tinhtao" }),
  ds("Vườn nhà bác Ba có 57 cây quýt, 69 cây cam, 20 cây bưởi.\n“Số cây cam nhiều hơn số cây bưởi là 49 cây.”", true, "69 − 20 = 49 → ĐÚNG.", H(3, "ý 2"), { chk: ["69-20", 49], svg: barCmp(20, "Bưởi", 69, "Cam") }),
  ds("Vườn nhà bác Ba có 57 cây quýt, 69 cây cam, 20 cây bưởi.\n“Tổng số cây bưởi và cây quýt ít hơn số cây cam.”", false, "20 + 57 = 77, mà 77 > 69 → tổng ĐÚNG LÀ NHIỀU HƠN cam → câu này SAI.", H(3, "ý 3"), { chk: ["20+57", 77] }),
  mc("Tìm hoa cho lọ: lọ ghi 15 − 2 sẽ nối với bông hoa nào?", ["6 + 7", "14 − 8", "29 − 9", "11 + 7"], 0, "15 − 2 = 13 và 6 + 7 = 13.", H(4, "(nối)"), { chk: ["15-2", 13], svg: chips(["6 + 7", "14 − 8", "29 − 9", "11 + 7"], 4), g: "tinhmat" }),
  mc("Tìm hoa cho lọ: lọ ghi 12 − 6 sẽ nối với bông hoa nào?", ["6 + 7", "14 − 8", "29 − 9", "11 + 7"], 1, "12 − 6 = 6 và 14 − 8 = 6.", H(4, "(nối)"), { chk: ["12-6", 6], svg: chips(["6 + 7", "14 − 8", "29 − 9", "11 + 7"], 4), g: "tinhmat" }),
  mc("Tìm hoa cho lọ: lọ ghi 19 + 1 sẽ nối với bông hoa nào?", ["6 + 7", "14 − 8", "29 − 9", "11 + 7"], 2, "19 + 1 = 20 và 29 − 9 = 20.", H(4, "(nối)"), { chk: ["19+1", 20], svg: chips(["6 + 7", "14 − 8", "29 − 9", "11 + 7"], 4), g: "tinhmat" }),
  mc("Tìm hoa cho lọ: lọ ghi 9 + 9 sẽ nối với bông hoa nào?", ["6 + 7", "14 − 8", "29 − 9", "11 + 7"], 3, "9 + 9 = 18 và 11 + 7 = 18.", H(4, "(nối)"), { chk: ["9+9", 18], svg: chips(["6 + 7", "14 − 8", "29 − 9", "11 + 7"], 4), g: "tinhmat" }),
  fill("Số trên áo là kết quả của một trong các phép tính 78 − 45, 15 − 8, 6 + 7, 6 + 9. Ghi số lên áo theo thứ tự từ BÉ đến LỚN (cách nhau dấu phẩy).", "7, 13, 15, 33", "78 − 45 = 33; 15 − 8 = 7; 6 + 7 = 13; 6 + 9 = 15. Xếp từ bé đến lớn: 7, 13, 15, 33.", H(5), { chk: ["78-45", 33], svg: sheets(["?", "?", "?", "?"], "tính xong rồi xếp bé → lớn"), g: "thongminh" }),
  mc("Câu lạc bộ âm nhạc lớp 2A có 11 bạn nữ, số bạn nam ÍT HƠN số bạn nữ là 3 bạn. Hỏi có bao nhiêu bạn nam?", ["14 bạn", "9 bạn", "12 bạn", "8 bạn"], 3, "“Ít hơn” → trừ: 11 − 3 = 8 bạn nam.", H(6), { chk: ["11-3", 8], svg: barCmp(8, "Nam ?", 11, "Nữ", "nam ít hơn nữ 3 bạn") }),
  fill("Lan gấp được ít hơn Huệ 3 cái thuyền. Lan cần gấp thêm ___ cái thuyền nữa để số thuyền của Lan NHIỀU HƠN Huệ 2 cái.", "5", "Lan đang kém Huệ 3, muốn hơn 2 thì thêm 3 + 2 = 5 cái.", H(7), { chk: ["3+2", 5], g: "thongminh" }),
  fill("Buổi sáng mẹ bán được 9 bao gạo và bán được ÍT HƠN buổi chiều 7 bao gạo. Buổi chiều mẹ bán được ___ bao gạo.", ["16", "16 bao", "16 bao gạo"], "Sáng ít hơn chiều 7 → chiều nhiều hơn sáng 7: 9 + 7 = 16 bao.", H(8), { chk: ["9+7", 16], svg: barCmp(9, "Sáng", 16, "Chiều ?", "sáng ít hơn chiều 7 bao") }),
  mc("Ken có hình (lưới 3 × 3 bên dưới). Hình nào có thể nhận được bằng cách CẮT từ hình của Ken (cắt hai ô liền nhau, giữ nguyên thứ tự)?", ["▲ ■  (tam giác, vuông)", "▼ ●  (tam giác ngược, tròn)", "★ ◆  (sao, thoi)", "■ ●  (vuông, tròn)"], 3, "Ở hàng dưới cùng có ô ■ rồi ngay sau là ●. Các hình khác không có hai ô liền nhau đúng như vậy.", H(9), { svg: ken(), g: "tinhmat" })
];
// --- Chặng 1: đề MỚI nhắm lỗi thật: so sánh "nhiều hơn / ít hơn" (Đ/S), tên gọi các số trong phép tính ---
const N1 = "Đề mới · so sánh & tên gọi";
const B1 = [
  ds("Vườn nhà Lan có 45 cây xoài, 62 cây ổi, 30 cây na.\n“Số cây ổi nhiều hơn số cây xoài là 17 cây.”", true, "62 − 45 = 17 → Đúng.", N1, { chk: ["62-45", 17], svg: barCmp(45, "Xoài", 62, "Ổi") }),
  ds("Vườn nhà Lan có 45 cây xoài, 62 cây ổi, 30 cây na.\n“Số cây xoài ít hơn số cây na là 15 cây.”", false, "Xoài (45) NHIỀU hơn na (30) là 45 − 30 = 15 cây. Nói “ít hơn” là Sai.", N1, { chk: ["45-30", 15], svg: barCmp(30, "Na", 45, "Xoài") }),
  ds("Vườn nhà Lan có 45 cây xoài, 62 cây ổi, 30 cây na.\n“Số cây na ít hơn số cây ổi là 32 cây.”", true, "62 − 30 = 32 → Đúng.", N1, { chk: ["62-30", 32], svg: barCmp(30, "Na", 62, "Ổi") }),
  ds("Vườn nhà Lan có 45 cây xoài, 62 cây ổi, 30 cây na.\n“Tổng số cây xoài và cây na ít hơn số cây ổi.”", false, "45 + 30 = 75 mà 75 > 62 → tổng NHIỀU hơn ổi → Sai.", N1, { chk: ["45+30", 75] }),
  ds("Hòa có 38 viên bi, Bình có 50 viên bi.\n“Hòa có ít hơn Bình 12 viên bi.”", true, "50 − 38 = 12 → Đúng.", N1, { chk: ["50-38", 12], svg: barCmp(38, "Hòa", 50, "Bình") }),
  ds("Hòa có 38 viên bi, Bình có 50 viên bi.\n“Cả hai bạn có ít hơn 80 viên bi.”", false, "38 + 50 = 88 > 80 → Sai.", N1, { chk: ["38+50", 88] }),
  mc("Trong phép tính 45 − 12 = 33, số 12 được gọi là:", ["Số bị trừ", "Số trừ", "Hiệu", "Tổng"], 1, "45 là số bị trừ, 12 là SỐ TRỪ, 33 là hiệu.", N1),
  mc("Trong phép tính 45 − 12 = 33, số 33 được gọi là:", ["Số bị trừ", "Số trừ", "Hiệu", "Thương"], 2, "Kết quả của phép trừ gọi là HIỆU.", N1),
  mc("Trong phép tính 30 + 25 = 55, số 55 được gọi là:", ["Số hạng", "Tổng", "Hiệu", "Số bị trừ"], 1, "Kết quả của phép cộng gọi là TỔNG; 30 và 25 là các số hạng.", N1),
  mc("Trong phép tính 36 : 4 = 9, số 4 được gọi là:", ["Số bị chia", "Số chia", "Thương", "Số trừ"], 1, "36 là số bị chia, 4 là SỐ CHIA, 9 là thương.", N1),
  fill("Hiệu của hai số là 12, số trừ là 8. Số bị trừ là ___", "20", "Số bị trừ = hiệu + số trừ = 12 + 8 = 20 (kiểm: 20 − 8 = 12).", N1, { chk: ["12+8", 20], g: "thongminh" }),
  fill("Số bị trừ là 50, hiệu là 18. Số trừ là ___", "32", "Số trừ = số bị trừ − hiệu = 50 − 18 = 32 (kiểm: 50 − 32 = 18).", N1, { chk: ["50-18", 32], g: "thongminh" }),
  mc("Tìm hoa cho lọ: lọ ghi 17 − 4 sẽ nối với bông hoa nào?", ["7 + 6", "15 − 9", "20 − 5", "8 + 9"], 0, "17 − 4 = 13 và 7 + 6 = 13.", N1, { chk: ["17-4", 13], svg: chips(["7 + 6", "15 − 9", "20 − 5", "8 + 9"], 4), g: "tinhmat" }),
  mc("Tìm hoa cho lọ: lọ ghi 8 + 8 sẽ nối với bông hoa nào?", ["20 − 5", "9 + 9", "19 − 3", "13 + 2"], 2, "8 + 8 = 16 và 19 − 3 = 16.", N1, { chk: ["8+8", 16], svg: chips(["20 − 5", "9 + 9", "19 − 3", "13 + 2"], 4), g: "tinhmat" }),
  fill("Tính rồi xếp từ bé đến lớn: 50 − 20, 9 + 9, 14 − 8, 6 + 7", "6, 13, 18, 30", "50 − 20 = 30; 9 + 9 = 18; 14 − 8 = 6; 6 + 7 = 13 → 6, 13, 18, 30.", N1, { chk: ["50-20", 30], g: "thongminh" }),
  fill("Tính rồi xếp từ LỚN đến BÉ: 40 − 15, 12 + 9, 30 − 8, 7 + 6", "25, 22, 21, 13", "40 − 15 = 25; 12 + 9 = 21; 30 − 8 = 22; 7 + 6 = 13 → 25, 22, 21, 13.", N1, { chk: ["40-15", 25], g: "thongminh" }),
  fill("Câu lạc bộ vẽ lớp 2B có 14 bạn nữ, số bạn nam ÍT HƠN số bạn nữ 5 bạn. Có ___ bạn nam.", ["9", "9 bạn"], "Ít hơn → trừ: 14 − 5 = 9 bạn.", N1, { chk: ["14-5", 9], svg: barCmp(9, "Nam ?", 14, "Nữ", "nam ít hơn nữ 5 bạn") }),
  fill("Mi gấp ít hơn Hoa 4 chiếc thuyền. Mi cần gấp thêm ___ chiếc để NHIỀU HƠN Hoa 3 chiếc.", "7", "Kém 4, muốn hơn 3 → thêm 4 + 3 = 7 chiếc.", N1, { chk: ["4+3", 7], g: "thongminh" }),
  ds("Hình lưới bên dưới là hình của Ken. Có thể cắt từ hình của Ken ra hai ô liền nhau “▲ ▲” (hai tam giác) theo hàng ngang.", false, "Hai tam giác ▲ nằm trên – dưới nhau ở cột 1 (liền nhau theo CỘT), không phải theo hàng ngang → Sai.", N1, { svg: ken(), g: "tinhmat" }),
  mc("Phép tính nào có kết quả KHÁC 20?", ["29 − 9", "30 − 10", "15 + 5", "18 + 3"], 3, "29 − 9 = 20; 30 − 10 = 20; 15 + 5 = 20; 18 + 3 = 21 ≠ 20.", N1, { chk: ["18+3", 21] })
];

// =====================================================================
// CHẶNG 2 — PHIẾU SỐ 1 TUẦN 9 (IMG_0888, 0889) + GÓC THỬ TÀI
// =====================================================================
const P = (n, x) => "Phiếu 1 Tuần 9 · IMG_0888 câu " + n + (x ? " " + x : "");
const A2 = [
  mc("Tuần đầu, mèo Tôm bắt được 16 con chuột. Tuần đầu bắt được NHIỀU HƠN tuần sau 2 con. Tuần sau bắt được:", ["18 con", "16 con", "17 con", "14 con"], 3, "Tuần đầu nhiều hơn tuần sau → tuần sau ÍT hơn: 16 − 2 = 14. (Bool đã chọn 18 vì cộng — cô sửa; nhớ: nhiều hơn / ít hơn là nói về người đứng sau.)", P(1), { chk: ["16-2", 14], svg: barCmp(14, "Tuần sau ?", 16, "Tuần đầu", "tuần đầu nhiều hơn 2 con"), g: "tinhtao" }),
  mc("Trong vườn có 8 chục cây chanh và 2 chục cây quýt. Số cây chanh nhiều hơn cây quýt là bao nhiêu?", ["10 cây", "20 cây", "6 cây", "60 cây"], 3, "8 chục − 2 chục = 6 chục = 60 cây.", P(2), { chk: ["80-20", 60], g: "tinhtao" }),
  mc("Một bao gạo nhẹ hơn bao ngô 10 cân. Bao ngô cân nặng 46 cân. Vậy bao gạo nặng:", ["56", "56 cân", "36", "36 cân"], 3, "46 − 10 = 36 cân. Đáp án phải GHI ĐƠN VỊ “cân” (Bool đã chọn 36 rồi tự sửa sang “36 cân”).", P(3), { chk: ["46-10", 36], g: "canthan" }),
  mc("Lan mua một chiếc kẹo mút hết 900 đồng. Số tiền Lan phải trả cô bán hàng là:", ["1 tờ 500 đồng và 3 tờ 100 đồng", "1 tờ 300 đồng và 3 tờ 200 đồng", "2 tờ 200 đồng và 4 tờ 100 đồng", "1 tờ 500 đồng và 4 tờ 100 đồng"], 3, "A: 500 + 300 = 800 ✗. B: có tờ 300 đồng — KHÔNG có tờ 300 đồng! (Bool đã chọn B, cô sửa.) C: 400 + 400 = 800 ✗. D: 500 + 400 = 900 ✓.", P(4), { svg: notes([[500, 1], [100, 4]], "1 tờ 500 + 4 tờ 100"), g: "tinhtao" }),
  mc("Vườn nhà Jenny trồng 10 cây hoa cúc. Jenny trồng thêm 2 lần, mỗi lần 8 cây. Vườn nhà Jenny có tất cả ... cây hoa cúc.", ["25", "26", "27", "28"], 1, "2 lần × 8 cây = 16; 10 + 16 = 26.", P(5), { chk: ["10+2*8", 26], svg: seg([[10, "10 cây", "#dcf6d2"], [8, "8", "#fff2bf"], [8, "8", "#fff2bf"]], "10 + 8 + 8"), g: "thongminh" }),
  mc("Từ ba chữ số 4, 9, 5 lập các số có hai chữ số (được dùng một chữ số hai lần) lớn hơn 54. Số nào KHÔNG nằm trong các số đó?", ["55", "59", "94", "49"], 3, "Các số lớn hơn 54 là 55, 59, 94, 95, 99. Số 49 bé hơn 54 nên không thuộc nhóm.", P(6), { g: "thongminh" }),
  fill("Các số có hai chữ số lập từ 4, 9, 5 (dùng lặp được) lớn hơn 54: 55, 59, 94, 95, 99. Số NHỎ nhất trong các số đó là ___", "55", "So các số: 55 < 59 < 94 < 95 < 99 → nhỏ nhất 55.", P(6, "a"), { g: "kiennhan" }),
  fill("Các số có hai chữ số lập từ 4, 9, 5 (dùng lặp được) lớn hơn 54: 55, 59, 94, 95, 99. Số LỚN nhất trong các số đó là ___", "99", "Lớn nhất là 99.", P(6, "b"), { g: "kiennhan" }),
  fill("Một nhóm gồm 3 bạn gấp thuyền. Mai gấp 8 chiếc, Nga gấp 9 chiếc. Sau khi Minh gấp thêm một số chiếc thì cả nhóm gấp được 27 chiếc. Minh gấp được ___ chiếc.", ["10", "10 chiếc", "10 chiếc thuyền"], "27 − 8 − 9 = 10 chiếc. (Bool ghi 27 − 3 − 9 = 15 — cô sửa 3 thành 8 và đáp số 10. Tính TỪNG BƯỚC: 27 − 8 = 19, rồi 19 − 9 = 10.)", "Phiếu 1 Tuần 9 · IMG_0889 câu 7", { chk: ["27-8-9", 10], svg: seg([[8, "Mai 8"], [9, "Nga 9"], [10, "Minh ?", "#ffd9ea"]], "tổng 27 chiếc"), g: "thongminh" })
];
const TT = "Phiếu 1 Tuần 9 · IMG_0889 · Góc thử tài";
const C2TT = [
  fill("Thử thách 1a: Tính bằng cách thuận tiện  1 + 2 + 3 + 4 + 9 + 8 + 7 + 6 = ___", "40", "(9+1) + (6+4) + (7+3) + (8+2) = 10 + 10 + 10 + 10 = 40.", TT, { chk: ["1+2+3+4+9+8+7+6", 40], g: "thongminh" }),
  fill("Thử thách 1b: Tính bằng cách thuận tiện  45 + 17 + 29 − 7 − 15 − 9 = ___", "60", "(45 − 15) + (17 − 7) + (29 − 9) = 30 + 10 + 20 = 60. (Bool đã viết 30 + 10 + 20 = 0 rồi sửa 60 — nhớ cộng 30 + 10 + 20 = 60.)", TT, { chk: ["45+17+29-7-15-9", 60], g: "thongminh" }),
  fill("Thử thách 2: Nhà Nga có 6 người, mỗi người dùng 2 chiếc đũa. Tối nay mẹ Nga mời thêm 3 người khách. Nga cần lấy tất cả ___ chiếc đũa.", ["18", "18 chiếc", "18 chiếc đũa"], "Tất cả có 6 + 3 = 9 người; mỗi người 2 chiếc → 9 × 2 = 18 chiếc đũa.", TT, { chk: ["(6+3)*2", 18], svg: pile(9, "🧑", "9 người"), g: "thongminh" })
];
// --- Chặng 2: đề MỚI nhắm lỗi thật ---
const N2a = "Đề mới · nhiều hơn → cộng, ít hơn → trừ";
const N2b = "Đề mới · ghi đơn vị";
const N2c = "Đề mới · tờ tiền Việt Nam";
const N2d = "Đề mới · trừ liên tiếp";
const N2e = "Đề mới · số hai chữ số lập từ chữ số";
const N2f = "Đề mới · tính thuận tiện";
const B2 = [
  // L1: nhiều hơn / ít hơn
  fill("Sáng nay Nam câu được 15 con cá. Sáng nay Nam câu được NHIỀU HƠN chiều qua 4 con. Chiều qua Nam câu được ___ con cá.", ["11", "11 con", "11 con cá"], "Sáng nhiều hơn chiều → chiều ÍT hơn: 15 − 4 = 11.", N2a, { chk: ["15-4", 11], svg: barCmp(11, "Chiều ?", 15, "Sáng", "sáng nhiều hơn 4 con"), g: "tinhtao" }),
  fill("An có 18 viên bi, NHIỀU HƠN Bình 5 viên. Bình có ___ viên bi.", ["13", "13 viên", "13 viên bi"], "An nhiều hơn → Bình ít hơn: 18 − 5 = 13.", N2a, { chk: ["18-5", 13], g: "tinhtao" }),
  fill("Lan có 9 chiếc nhãn vở, ÍT HƠN Huệ 4 chiếc. Huệ có ___ chiếc nhãn vở.", ["13", "13 chiếc", "13 chiếc nhãn vở"], "Lan ít hơn Huệ → Huệ nhiều hơn: 9 + 4 = 13.", N2a, { chk: ["9+4", 13], g: "tinhtao" }),
  fill("Hôm qua cửa hàng bán 20 chiếc bánh, ÍT HƠN hôm nay 6 chiếc. Hôm nay cửa hàng bán ___ chiếc bánh.", ["26", "26 chiếc", "26 chiếc bánh"], "Hôm qua ít hơn hôm nay → hôm nay nhiều hơn: 20 + 6 = 26.", N2a, { chk: ["20+6", 26], svg: barCmp(20, "Hôm qua", 26, "Hôm nay ?", "hôm qua ít hơn 6 chiếc"), g: "tinhtao" }),
  mc("Mai có 23 bông hoa, NHIỀU HƠN Hà 7 bông. Hà có bao nhiêu bông hoa?", ["30 bông", "16 bông", "17 bông", "15 bông"], 1, "Mai nhiều hơn Hà → Hà ít hơn: 23 − 7 = 16.", N2a, { chk: ["23-7", 16], g: "tinhtao" }),
  mc("Tuần trước thư viện cho mượn 30 quyển sách, tuần này ÍT HƠN tuần trước 8 quyển. Tuần này cho mượn:", ["38 quyển", "22 quyển", "28 quyển", "32 quyển"], 1, "Tuần này ít hơn tuần trước → trừ: 30 − 8 = 22.", N2a, { chk: ["30-8", 22], g: "tinhtao" }),
  fill("Bao ngô nặng 46 cân, bao gạo nhẹ hơn bao ngô 12 cân. Bao gạo nặng ___ (nhớ ghi đơn vị!)", ["34 cân", "34 kg", "34 ki-lô-gam"], "46 − 12 = 34 cân.", N2b, { chk: ["46-12", 34], unit: true, g: "canthan" }),
  fill("Lan có 24 viên bi, cho bạn 9 viên bi. Lan còn ___ (nhớ ghi đơn vị!)", ["15 viên bi", "15 viên"], "24 − 9 = 15 viên bi.", N2b, { chk: ["24-9", 15], unit: true, g: "canthan" }),
  fill("Sợi dây dài 45 cm, cắt đi 20 cm. Sợi dây còn dài ___ (nhớ ghi đơn vị!)", ["25 cm", "25 xăng-ti-mét", "25 xăng ti mét"], "45 − 20 = 25 cm.", N2b, { chk: ["45-20", 25], unit: true, g: "canthan" }),
  fill("Bao xi-măng nặng 50 cân, bao cát nhẹ hơn 15 cân. Bao cát nặng ___ (nhớ ghi đơn vị!)", ["35 cân", "35 kg", "35 ki-lô-gam"], "50 − 15 = 35 cân.", N2b, { chk: ["50-15", 35], unit: true, g: "canthan" }),
  mc("Mẹ mua 3 chục quả trứng. Số trứng mẹ mua là bao nhiêu quả? (chọn đáp án có đơn vị)", ["30", "30 quả", "3 quả", "3"], 1, "3 chục = 30 quả. Chọn đáp án có đủ số VÀ đơn vị.", N2b, { g: "canthan" }),
  // L3: tờ tiền
  mc("Bánh giá 700 đồng. Cách trả nào ĐÚNG và có thật?", ["1 tờ 500 đồng và 1 tờ 200 đồng", "1 tờ 300 đồng và 2 tờ 200 đồng", "1 tờ 500 đồng và 1 tờ 100 đồng", "2 tờ 200 đồng và 1 tờ 100 đồng"], 0, "A: 500 + 200 = 700 ✓. B: 300 + 400 = 700 nhưng KHÔNG có tờ 300 đồng! C: 600 ✗. D: 500 ✗.", N2c, { svg: notes([[500, 1], [200, 1]], "500 + 200"), g: "tinhtao" }),
  mc("Trong các tờ tiền sau, tờ nào KHÔNG có?", ["100 đồng", "200 đồng", "300 đồng", "500 đồng"], 2, "Có tờ 100, 200, 500 (và 1000, 2000…) đồng. KHÔNG có tờ 300 đồng.", N2c, { svg: notes([[100, 1], [200, 1], [500, 1]], "có tờ 100 · 200 · 500"), g: "tinhtao" }),
  fill("Một cái bút giá 800 đồng. Trả bằng ÍT tờ nhất (dùng các tờ 100, 200, 500 đồng) thì cần ___ tờ.", "3", "800 = 500 + 200 + 100 → 3 tờ.", N2c, { chk: ["1+1+1", 3], svg: notes([[500, 1], [200, 1], [100, 1]]), g: "thongminh" }),
  fill("Ví có 1 tờ 500 đồng, 2 tờ 200 đồng. Ví có tất cả ___ đồng (nhớ ghi đơn vị!)", ["900 đồng"], "500 + 200 + 200 = 900 đồng.", N2c, { chk: ["500+2*200", 900], unit: true, svg: notes([[500, 1], [200, 2]]), g: "canthan" }),
  fill("Mua cái kẹo 600 đồng. Trả bằng hai tờ tiền khác nhau. Hai tờ đó là 500 đồng và ___ đồng.", ["100", "100 đồng"], "600 − 500 = 100 → tờ 100 đồng.", N2c, { chk: ["600-500", 100], g: "kiennhan" }),
  mc("Muốn trả 900 đồng, em chọn:", ["1 tờ 500 đồng + 4 tờ 100 đồng", "3 tờ 300 đồng", "1 tờ 500 đồng + 2 tờ 100 đồng", "2 tờ 500 đồng"], 0, "A: 500 + 400 = 900 ✓. B: không có tờ 300 đồng. C: 500 + 200 = 700 ✗. D: 1000 ✗.", N2c, { g: "tinhtao" }),
  // L4: trừ liên tiếp
  fill("30 − 7 − 8 = ___", "15", "Từng bước: 30 − 7 = 23; 23 − 8 = 15.", N2d, { chk: ["30-7-8", 15], g: "kiennhan" }),
  fill("41 − 6 − 9 = ___", "26", "41 − 6 = 35; 35 − 9 = 26.", N2d, { chk: ["41-6-9", 26], g: "kiennhan" }),
  fill("52 − 8 − 9 = ___", "35", "52 − 8 = 44; 44 − 9 = 35.", N2d, { chk: ["52-8-9", 35], g: "kiennhan" }),
  fill("36 − 7 − 9 = ___", "20", "36 − 7 = 29; 29 − 9 = 20.", N2d, { chk: ["36-7-9", 20], g: "kiennhan" }),
  fill("Lan có 40 cái kẹo, cho bạn 15 cái và cho em 9 cái. Lan còn ___ cái kẹo.", ["16", "16 cái", "16 cái kẹo"], "40 − 15 = 25; 25 − 9 = 16.", N2d, { chk: ["40-15-9", 16], g: "thongminh" }),
  fill("Một nhóm 3 bạn gấp hạc giấy: Hà gấp 9 con, Vy gấp 11 con. Sau khi Mai gấp thì cả nhóm có 30 con. Mai gấp ___ con.", ["10", "10 con", "10 con hạc"], "30 − 9 − 11 = 10 con.", N2d, { chk: ["30-9-11", 10], svg: seg([[9, "Hà 9"], [11, "Vy 11"], [10, "Mai ?", "#ffd9ea"]], "tổng 30 con"), g: "thongminh" }),
  fill("Bốn bạn gấp tất cả 50 chiếc thuyền: An 12, Bình 14, Chi 11. Dũng gấp ___ chiếc.", ["13", "13 chiếc", "13 chiếc thuyền"], "50 − 12 − 14 − 11 = 13 chiếc.", N2d, { chk: ["50-12-14-11", 13], g: "thongminh" }),
  // L5: số hai chữ số lập từ chữ số
  fill("Từ ba chữ số 3, 7, 5 lập các số có hai chữ số (dùng lặp được) lớn hơn 53. Có tất cả ___ số.", "5", "Các số: 55, 57, 73, 75, 77 → 5 số.", N2e, { g: "thongminh" }),
  fill("Từ 3, 7, 5 (dùng lặp được), các số có hai chữ số lớn hơn 53 là 55, 57, 73, 75, 77. Số LỚN nhất là ___", "77", "77.", N2e),
  fill("Từ 2, 6, 8 (dùng lặp được), các số có hai chữ số lớn hơn 62 là 66, 68, 82, 86, 88. Số NHỎ nhất là ___", "66", "66.", N2e),
  fill("Từ ba chữ số 1, 4, 7 lập các số có hai chữ số (dùng lặp được) BÉ hơn 45. Số LỚN nhất trong các số đó là ___", "44", "Các số bé hơn 45: 11, 14, 17, 41, 44. Lớn nhất: 44.", N2e, { g: "thongminh" }),
  fill("Từ 4, 9, 5 lập số có hai chữ số lớn hơn 54, nhưng KHÔNG dùng lặp chữ số (mỗi chữ số dùng một lần). Có tất cả ___ số.", "3", "Các số: 59, 94, 95 → 3 số. (45, 49, 54 đều ≤ 54.)", N2e, { g: "thongminh" }),
  // L6: thuận tiện
  fill("Tính bằng cách thuận tiện:  5 + 6 + 7 + 8 + 5 + 4 + 3 + 2 = ___", "40", "(5+5) + (6+4) + (7+3) + (8+2) = 40.", N2f, { chk: ["5+6+7+8+5+4+3+2", 40], g: "thongminh" }),
  fill("Tính bằng cách thuận tiện:  38 + 12 + 25 − 8 − 2 − 5 = ___", "60", "(38 − 8) + (12 − 2) + (25 − 5) = 30 + 10 + 20 = 60.", N2f, { chk: ["38+12+25-8-2-5", 60], g: "thongminh" }),
  fill("Tính bằng cách thuận tiện:  56 + 24 + 18 − 6 − 4 − 8 = ___", "80", "(56 − 6) + (24 − 4) + (18 − 8) = 50 + 20 + 10 = 80.", N2f, { chk: ["56+24+18-6-4-8", 80], g: "thongminh" }),
  fill("Nhà Bình có 4 người, mỗi người dùng 2 chiếc đũa. Tối nay mời thêm 3 khách. Bình cần lấy ___ chiếc đũa.", ["14", "14 chiếc", "14 chiếc đũa"], "4 + 3 = 7 người; 7 × 2 = 14 chiếc.", "Đề mới · Góc thử tài", { chk: ["(4+3)*2", 14], g: "thongminh" }),
  fill("Nhà Lan có 5 người, mỗi bữa mỗi người ăn 1 cái bát. Hôm nay mời thêm 4 khách. Lan cần lấy ___ cái bát và ___ chiếc đũa. Ghi: số bát, rồi số đũa (cách nhau dấu phẩy).", "9, 18", "5 + 4 = 9 người → 9 cái bát; mỗi người 2 chiếc đũa → 9 × 2 = 18.", "Đề mới · Góc thử tài", { chk: ["(5+4)*2", 18], g: "thongminh" })
];

// =====================================================================
// CHẶNG 3 — NGAI VÀNG HOÀNG GIA (tổng hợp, level cao, toàn đề mới)
// =====================================================================
const N4 = "Đỉnh Núi Ngọc · đề mới";
const X1 = [
  fill("Lan có 40 viên bi. Lan cho Mai 8 viên rồi cho Hà 9 viên, sau đó nhặt thêm 5 viên. Lan có ___ viên bi.", ["28", "28 viên", "28 viên bi"], "40 − 8 = 32; 32 − 9 = 23; 23 + 5 = 28.", N4, { chk: ["40-8-9+5", 28], g: "thongminh" }),
  fill("Lan có 12 quyển truyện. Huệ ÍT HƠN Lan 4 quyển. Mai NHIỀU HƠN Huệ 5 quyển. Mai có ___ quyển.", ["13", "13 quyển", "13 quyển truyện"], "Huệ: 12 − 4 = 8. Mai: 8 + 5 = 13.", N4, { chk: ["12-4+5", 13], g: "thongminh" }),
  fill("Lan 12 quyển, Huệ ít hơn Lan 4 quyển, Mai nhiều hơn Huệ 5 quyển. Cả ba bạn có ___ quyển truyện.", ["33", "33 quyển", "33 quyển truyện"], "12 + 8 + 13 = 33.", N4, { chk: ["12+8+13", 33], g: "thongminh" }),
  fill("Hôm nay là 19 tháng 11 năm 2026. 3 tuần nữa là ngày ___ tháng 12. (1 tuần = 7 ngày; tháng 11 có 30 ngày)", "10", "3 tuần = 21 ngày; 19 + 21 = 40; 40 − 30 = 10 → ngày 10 tháng 12.", N4, { vplus: [[2026, 11, 19], 21, [10, 12]], g: "thongminh" }),
  fill("Mua bút 700 đồng và bánh 900 đồng. Đưa 2 tờ 1000 đồng. Cô thối lại ___ đồng (nhớ ghi đơn vị!).", ["400 đồng"], "700 + 900 = 1600; 2000 − 1600 = 400 đồng.", N4, { chk: ["2000-700-900", 400], unit: true, svg: notes([[1000, 2]], "đưa 2 tờ 1000 đồng"), g: "canthan" }),
  fill("Số lớn nhất có hai chữ số khác nhau là 98. Số tròn chục liền SAU số bé nhất có hai chữ số là ___", "20", "Số bé nhất có hai chữ số là 10; số tròn chục liền sau 10 là 20.", N4, { g: "thongminh" }),
  fill("Cần điền một số vào cả hai ô:  □ + 35 = 35 − □. Số đó là ___", "0", "Chỉ số 0: 0 + 35 = 35 − 0.", N4, { g: "thongminh" }),
  fill("Tính bằng cách thuận tiện:  6 + 7 + 8 + 9 + 4 + 3 + 2 + 1 = ___", "40", "(6+4) + (7+3) + (8+2) + (9+1) = 40.", N4, { chk: ["6+7+8+9+4+3+2+1", 40], g: "thongminh" }),
  fill("Tính bằng cách thuận tiện:  47 + 23 + 16 − 7 − 3 − 6 = ___", "70", "(47 − 7) + (23 − 3) + (16 − 6) = 40 + 20 + 10 = 70.", N4, { chk: ["47+23+16-7-3-6", 70], g: "thongminh" }),
  fill("Nhà Hòa có 5 người, mỗi người dùng 1 bát và 2 chiếc đũa. Hôm nay mời thêm 4 khách. Hòa cần lấy tất cả ___ chiếc đũa.", ["18", "18 chiếc", "18 chiếc đũa"], "(5 + 4) × 2 = 18.", N4, { chk: ["(5+4)*2", 18], g: "thongminh" }),
  fill("Giá một viên bi là 500 đồng. Mua từ 2 viên giảm 100 đồng mỗi viên. Với 1600 đồng, mua được nhiều nhất ___ viên bi.", ["4", "4 viên", "4 viên bi"], "Giá còn 400 đồng/viên. 1600 : 400 = 4 viên.", N4, { chk: ["1600/(500-100)", 4], g: "thongminh" }),
  fill("Bây giờ là 4 giờ chiều. Sau 2 giờ An đi học võ, tập 2 giờ rồi về nhà. An về nhà lúc ___ giờ (cách đọc 24 giờ).", "20", "4 giờ chiều = 16 giờ; 16 + 2 = 18; 18 + 2 = 20 giờ (8 giờ tối).", N4, { chk: ["16+2+2", 20], svg: clock(4, 0, "4 giờ chiều"), g: "thongminh" }),
  fill("Nam gấp 8 thuyền, Nga 9 thuyền, Minh gấp một số thuyền; cả ba bạn gấp 30 chiếc. Minh gấp ___ chiếc. Nhiều hơn Nam ___ chiếc? Ghi: số của Minh, rồi số chiếc hơn Nam (cách nhau dấu phẩy).", "13, 5", "30 − 8 − 9 = 13. 13 − 8 = 5 (Minh nhiều hơn Nam 5 chiếc).", N4, { chk: ["30-8-9", 13], g: "thongminh" }),
  fill("Từ 4, 9, 5 lập các số hai chữ số (lặp được) lớn hơn 54. Tổng của số NHỎ nhất và số LỚN nhất trong các số đó là ___", "154", "Nhỏ nhất 55, lớn nhất 99: 55 + 99 = 154.", N4, { chk: ["55+99", 154], g: "thongminh" }),
  mc("Cô Mai nói: “Em nào đúng?”  Em A: 46 − 10 = 36.  Em B: 46 − 10 = 36 cân.  Em C: 46 − 10 = 56.  Bài toán hỏi bao gạo NHẸ hơn bao ngô 10 cân, bao ngô 46 cân, hỏi bao gạo nặng bao nhiêu. Em đúng nhất là:", ["Em A", "Em B", "Em C", "Cả ba em"], 1, "Phép tính đúng là 46 − 10 = 36, và câu trả lời phải có ĐƠN VỊ cân → Em B.", N4, { g: "canthan" }),
  mc("Ốc sên đi từ A đến B đến C rồi đến D theo các đoạn thẳng nối tiếp 6 cm, 9 cm, 12 cm. Đường đi của ốc sên là:", ["Đường cong", "Đường gấp khúc dài 27 cm", "Một đoạn thẳng", "Đường gấp khúc dài 18 cm"], 1, "Các đoạn thẳng nối tiếp → đường gấp khúc; dài 6 + 9 + 12 = 27 cm.", N4, { chk: ["6+9+12", 27], g: "thongminh" }),
  fill("Bánh giá 500 đồng, mua từ 2 cái giảm 100 đồng mỗi cái. Em mua 3 cái và đưa 2 tờ 1000 đồng. Cô thối lại ___ đồng (nhớ ghi đơn vị!).", ["800 đồng"], "Mua 3 cái: 400 đồng/cái → 1200 đồng. 2000 − 1200 = 800 đồng.", N4, { chk: ["2000-3*(500-100)", 800], unit: true, g: "thongminh" }),
  fill("Ngày 1 tháng 12 năm 2026 là Thứ Ba. Ngày 31 tháng 12 là thứ mấy?", ["Thứ Năm", "thứ 5"], "1, 8, 15, 22, 29 là Thứ Ba; 31 = 29 + 2 → Thứ Năm.", N4, { vdow: [2026, 12, 31, "Thứ Năm"], g: "thongminh" }),
  fill("Lan nói: “Số cây bưởi và cây quýt (20 và 57) cộng lại nhiều hơn 69 là ___ cây.” (69 là số cây cam)", ["8", "8 cây"], "20 + 57 = 77; 77 − 69 = 8 cây.", N4, { chk: ["20+57-69", 8], g: "thongminh" }),
  fill("Mẹ có 3 chục cái kẹo, chia đều cho 5 bạn, mỗi bạn nhận ___ cái.", ["6", "6 cái", "6 cái kẹo"], "3 chục = 30; 30 : 5 = 6 cái.", N4, { chk: ["30/5", 6], g: "thongminh" }),
  fill("Nam gấp 9 chiếc thuyền, ÍT HƠN Hà 4 chiếc. Mai gấp NHIỀU HƠN Hà 3 chiếc. Mai gấp ___ chiếc.", ["16", "16 chiếc", "16 chiếc thuyền"], "Hà: 9 + 4 = 13. Mai: 13 + 3 = 16.", N4, { chk: ["9+4+3", 16], svg: barCmp(9, "Nam", 13, "Hà ?", "Nam ít hơn Hà 4"), g: "thongminh" }),
  fill("Bao ngô nặng 46 cân. Bao gạo nhẹ hơn bao ngô 10 cân. Bao đậu nặng hơn bao gạo 8 cân. Bao đậu nặng ___ (nhớ ghi đơn vị!)", ["44 cân", "44 kg", "44 ki-lô-gam"], "Gạo: 46 − 10 = 36 cân. Đậu: 36 + 8 = 44 cân.", N4, { chk: ["46-10+8", 44], unit: true, g: "canthan" }),
  ds("Vườn có 38 cây cam, 45 cây quýt, 27 cây bưởi. “Tổng số cây cam và cây bưởi nhiều hơn số cây quýt là 20 cây.”", true, "38 + 27 = 65; 65 − 45 = 20 → Đúng.", N4, { chk: ["38+27-45", 20], g: "thongminh" }),
  ds("Vườn có 38 cây cam, 45 cây quýt, 27 cây bưởi. “Số cây quýt ít hơn số cây bưởi.”", false, "Quýt 45 > bưởi 27 → quýt NHIỀU hơn bưởi → Sai.", N4, { svg: barCmp(27, "Bưởi", 45, "Quýt") }),
  mc("Một chiếc bánh giá 700 đồng. Em đưa 2 tờ 500 đồng. Cô thối lại bằng cách nào ĐÚNG và có thật?", ["1 tờ 300 đồng", "1 tờ 200 đồng và 1 tờ 100 đồng", "2 tờ 100 đồng", "1 tờ 500 đồng"], 1, "1000 − 700 = 300 đồng. Không có tờ 300 đồng → thối bằng 200 + 100 = 300. (2 tờ 100 chỉ là 200; 1 tờ 500 là 500.)", N4, { svg: notes([[200, 1], [100, 1]], "200 + 100"), g: "tinhtao" }),
  fill("Bây giờ là 2 giờ chiều. Sau 3 giờ Nam đi học thêm 2 giờ rồi về nhà. Nam về nhà lúc ___ giờ (cách đọc 24 giờ).", "19", "2 giờ chiều = 14 giờ; 14 + 3 + 2 = 19 giờ (7 giờ tối).", N4, { chk: ["14+3+2", 19], svg: clock(2, 0, "2 giờ chiều"), g: "thongminh" }),
  fill("Tháng 11 năm 2026: ngày 1 là Chủ nhật. Ngày 25 tháng 11 là thứ mấy?", ["Thứ Tư", "thứ 4"], "1, 8, 15, 22 là Chủ nhật; 25 = 22 + 3 → Thứ Tư.", N4, { vdow: [2026, 11, 25, "Thứ Tư"], svg: calSvg(2026, 11, [25]), g: "thongminh" }),
  fill("Giá một viên bi là 500 đồng. Mua từ 2 viên giảm 200 đồng mỗi viên. Em có 1500 đồng, mua được nhiều nhất ___ viên bi.", ["5", "5 viên", "5 viên bi"], "Giá còn 300 đồng/viên. 1500 : 300 = 5 viên.", N4, { chk: ["1500/(500-200)", 5], g: "thongminh" }),
  fill("Từ ba chữ số 2, 6, 8 (dùng lặp được) lập các số hai chữ số lớn hơn 62. Tổng số nhỏ nhất và số lớn nhất là ___", "154", "Các số: 66, 68, 82, 86, 88 → 66 + 88 = 154.", N4, { chk: ["66+88", 154], g: "thongminh" }),
  fill("Tính bằng cách thuận tiện:  2 + 3 + 4 + 5 + 8 + 7 + 6 + 5 = ___", "40", "(2+8) + (3+7) + (4+6) + (5+5) = 40.", N4, { chk: ["2+3+4+5+8+7+6+5", 40], g: "thongminh" }),
  fill("Tính bằng cách thuận tiện:  64 + 18 + 25 − 4 − 8 − 5 = ___", "90", "(64 − 4) + (18 − 8) + (25 − 5) = 60 + 10 + 20 = 90.", N4, { chk: ["64+18+25-4-8-5", 90], g: "thongminh" }),
  fill("Lan có 50 nghìn đồng. Lan mua 2 quyển vở (12 nghìn/quyển) và 1 cái bút 9 nghìn. Lan còn ___ nghìn đồng.", "17", "24 + 9 = 33; 50 − 33 = 17 nghìn.", N4, { chk: ["50-2*12-9", 17], g: "thongminh" }),
  fill("Mi gấp 8 chiếc thuyền. Mi gấp ÍT HƠN Lan 3 chiếc và NHIỀU HƠN Huệ 2 chiếc. Lan gấp ___ chiếc, Huệ gấp ___ chiếc. Ghi: số của Lan, rồi số của Huệ.", "11, 6", "Lan: 8 + 3 = 11. Huệ: 8 − 2 = 6.", N4, { chk: ["8+3", 11], g: "thongminh" })
];
const CH1 = chang({ id: "c1", name: "Hang Số Đẹp", short: "Chặng 1 · HDHC Tuần 9", date: "Hướng dẫn học cuối tuần · Toán tuần 9", color: "#3fa7ff", icon: "gem",
  blurb: "Khởi động: làm lại y hệt phiếu “Hướng dẫn học cuối tuần” rồi luyện thêm đề mới về “nhiều hơn / ít hơn”, tên gọi các số trong phép tính, nối phép tính cùng giá trị.",
  secs: [["Y hệt phiếu HDHC tuần 9", A1, false], ["Đề mới: so sánh “nhiều hơn / ít hơn” và tên gọi", B1, true]] });
const CH2 = chang({ id: "c2", name: "Rừng Tiền & Thuyền Giấy", short: "Chặng 2 · Phiếu số 1 + Góc thử tài", date: "Bồi dưỡng năng lực Toán · Tuần 9 · phiếu số 1", color: "#7b3fe4", icon: "key",
  blurb: "Làm lại phiếu số 1 (các số trong phạm vi 100) và Góc thử tài. Đề mới nhắm đúng lỗi cô đã sửa: nhiều hơn → cộng / ít hơn → trừ, nhớ GHI ĐƠN VỊ, tờ tiền (không có tờ 300 đồng!), trừ liên tiếp, lập số từ các chữ số.",
  secs: [["Y hệt phiếu số 1 tuần 9", A2, false], ["Y hệt Góc thử tài", C2TT, false], ["Đề mới nhắm lỗi: nhiều/ít hơn, đơn vị, tiền, trừ liên tiếp, lập số, thuận tiện", B2, true]] });
const CH3 = chang({ id: "c3", name: "Đỉnh Núi Ngọc", short: "Chặng 3 · Tổng hợp", date: "Tổng hợp Tuần 9 · LEVEL CAO · toàn đề mới", color: "#ff2d6b", icon: "crown",
  blurb: "Chặng cuối, khó nhất: nhiều bước, trộn so sánh, trừ liên tiếp, tiền & khuyến mại, giờ – lịch, thuận tiện, số lập từ chữ số. KHÔNG có kiến thức ngoài chương trình — chỉ là gặp lại tất cả những gì đã học, nối nhiều bước.",
  secs: [["Tổng hợp nhiều bước", X1, true]] });

const CHANGS = [CH1, CH2, CH3];
