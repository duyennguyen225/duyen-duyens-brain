// DỮ LIỆU GAME "Vương Miện Giữa Kì — Toán" (Bool, lớp 2CI3). Tách khỏi khung trang (index.html).
// NGUỒN: Bài khảo sát chất lượng giữa học kì I môn Toán (Bool 7,25/10) — raw/bool/2026-11-07-math-thi-giua-ky-1-drive-snapshot.md.
// 7 chặng nhỏ (17-19 câu/chặng, Duyên yêu cầu 7/11/2026 vì đề 60 câu làm Bool nản):
//   c1/c2 = làm lại ĐỀ THẬT (nửa đầu câu 1-7, nửa sau câu 8-12) · c3 giờ chiều · c4 lịch · c5 hình học · c6 toán đố + khuyến mãi · c7 thi thử lần 2.
// Mọi hình (đồng hồ, lịch, sọt dưa, ốc sên, hình đếm đoạn/tứ giác) VẼ LẠI bằng SVG từ dữ kiện đề; đáp án hình học/lịch/giờ/dưa đều được tools/check-data.js tính lại bằng máy.
// Thuộc tính kiểm máy: chk, vdow, vplus, isdow, cntdow, mdays, wk, h24, fig (đếm đoạn/tam giác/tứ giác), colq (thẳng hàng), melon.
const GEMS = {
  canthan:   { name: "Hồng Ngọc Cẩn Thận",   color: "#ff3fa4", why: "ghi đủ đơn vị, viết đúng từng chữ" },
  kiennhan:  { name: "Tím Lilac Kiên Nhẫn",   color: "#b98cff", why: "nhớ đúng số, ngày, phép tính" },
  tinhmat:   { name: "Vàng Tinh Mắt",         color: "#ffd166", why: "nhìn hình, đọc lịch, đếm đúng" },
  tinhtao:   { name: "Lam Ngọc Tỉnh Táo",     color: "#6ec6ff", why: "đọc kỹ đề, chọn đúng" },
  thongminh: { name: "Ngọc Bích Thông Minh",  color: "#5eead4", why: "suy luận nhiều bước" }
};

const mc   = (q, o, c, why, ref, x) => Object.assign({ k: "mc", g: "tinhtao", max: 1, q, o, c, why, ref }, x || {});
const fill = (q, accept, why, ref, x) => Object.assign({ k: "fill", g: "kiennhan", max: 1, q, accept: [].concat(accept), why, ref }, x || {});
const ds   = (q, ok, why, ref, x) => mc(q, ["Đúng (Đ)", "Sai (S)"], ok ? 0 : 1, why, ref, Object.assign({ g: "tinhmat" }, x || {}));   // câu Đ/S

// ---------- hình SVG ----------
const SV = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" xmlns="http://www.w3.org/2000/svg" font-family="'Segoe UI',Roboto,Arial,sans-serif" style="max-height:none">${inner}</svg>`;
const tx = (x, y, s, sz, fill, anchor, w) => `<text x="${x}" y="${y}" font-size="${sz || 13}" fill="${fill || "#222"}" text-anchor="${anchor || "middle"}" font-weight="${w || 700}">${s}</text>`;

// đồng hồ kim
function clockSvg(h, m) {
  const cx = 75, cy = 75; let s = `<circle cx="75" cy="75" r="68" fill="#fff" stroke="#333" stroke-width="3"/>`;
  for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 63 : 58; s += `<line x1="${cx + 66 * Math.sin(a)}" y1="${cy - 66 * Math.cos(a)}" x2="${cx + r1 * Math.sin(a)}" y2="${cy - r1 * Math.cos(a)}" stroke="#444" stroke-width="${i % 5 ? 1 : 2}"/>`; }
  for (let i = 1; i <= 12; i++) { const a = i * 30 * Math.PI / 180; s += tx(cx + 46 * Math.sin(a), cy - 46 * Math.cos(a) + 5, i, 14); }
  const ah = ((h % 12) + m / 60) * 30 * Math.PI / 180, am = m * 6 * Math.PI / 180;
  s += `<line x1="${cx}" y1="${cy}" x2="${cx + 32 * Math.sin(ah)}" y2="${cy - 32 * Math.cos(ah)}" stroke="#222" stroke-width="5" stroke-linecap="round"/>`;
  s += `<line x1="${cx}" y1="${cy}" x2="${cx + 50 * Math.sin(am)}" y2="${cy - 50 * Math.cos(am)}" stroke="#c2185b" stroke-width="3" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="4" fill="#222"/>`;
  return SV(150, 150, s);
}

// tờ lịch (thứ Hai đầu tuần như đề thi); ngày của tháng trước/sau tô xám
function calG(y, m, x0, y0, ghostNext) {
  const CW = 44, CH = 32, first = (new Date(y, m - 1, 1).getDay() + 6) % 7, n = new Date(y, m, 0).getDate(), pn = new Date(y, m - 1, 0).getDate();
  const rows = Math.ceil((first + n) / 7), H = 22 + 20 + rows * CH + 6; let s = `<rect x="${x0}" y="${y0}" width="${7 * CW}" height="${H}" fill="#f4f0e0" stroke="#555" rx="6"/>`;
  s += tx(x0 + 8, y0 + 16, "THÁNG " + m, 14, "#7a2a00", "start");
  ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "CN"].forEach((d, i) => { s += tx(x0 + i * CW + CW / 2, y0 + 36, d, 10, i === 6 ? "#c2185b" : "#444"); });
  for (let i = 0; i < rows * 7; i++) {
    const d = i - first + 1, cx = x0 + (i % 7) * CW + CW / 2, cy = y0 + 42 + Math.floor(i / 7) * CH;
    s += `<rect x="${x0 + (i % 7) * CW}" y="${cy}" width="${CW}" height="${CH}" fill="none" stroke="#bbb"/>`;
    if (d < 1) s += tx(cx, cy + 21, pn + d, 12, "#aaa", "middle", 500);
    else if (d > n) { if (ghostNext) s += tx(cx, cy + 21, d - n, 12, "#aaa", "middle", 500); }
    else s += tx(cx, cy + 21, d, 15, (i % 7) === 6 ? "#c2185b" : "#222");
  }
  return { s, h: H };
}
function calSvg(list) { let y = 2, s = ""; list.forEach(([yy, mm, gn]) => { const g = calG(yy, mm, 2, y, gn); s += g.s; y += g.h + 10; }); return SV(7 * 44 + 4, y - 6, s); }

// sọt dưa hấu: baskets [[tên, số]], exprs các phép tính ghi trên quả
function melonSvg(baskets, exprs) {
  const bw = 72, gap = 10, cols = 6, W = Math.max(baskets.length * (bw + gap) + gap, cols * 66 + 12); let s = "";
  const x0 = (W - baskets.length * (bw + gap) + gap) / 2;
  baskets.forEach((b, i) => { const x = x0 + i * (bw + gap); s += `<path d="M${x} 8 h${bw} l-8 44 h-${bw - 16} z" fill="#c9a26b" stroke="#6b4a1f" stroke-width="2"/>` + tx(x + bw / 2, 28, b[1], 18, "#3b2610") + tx(x + bw / 2, 46, "Sọt " + b[0], 12, "#3b2610"); });
  exprs.forEach((e, i) => { const cx = 6 + (i % cols) * 66 + 33 + (W - cols * 66 - 12) / 2, cy = 82 + Math.floor(i / cols) * 44; s += `<ellipse cx="${cx}" cy="${cy}" rx="30" ry="19" fill="#9bd67b" stroke="#2f7a24" stroke-width="2"/>` + tx(cx, cy + 5, e.replace("-", "−"), 13, "#12380d"); });
  return SV(W, 82 + Math.ceil(exprs.length / cols) * 44, s);
}
// nhóm đồ vật: k đĩa/vỉ, mỗi cái per món
function groupsSvg(k, per, emoji, name) {
  const cols = Math.min(per, 3), bw = cols * 30 + 16, bh = Math.ceil(per / cols) * 28 + 28, gap = 14; let s = "";
  for (let i = 0; i < k; i++) { const x = 6 + i * (bw + gap); s += `<rect x="${x}" y="4" width="${bw}" height="${bh}" rx="14" fill="#fff2bf" stroke="#a77b00" stroke-width="2"/>` + tx(x + bw / 2, 20, name, 11, "#7a5a00"); for (let j = 0; j < per; j++) s += `<text x="${x + 8 + (j % cols) * 30 + 15}" y="${34 + Math.floor(j / cols) * 28 + 20}" font-size="22" text-anchor="middle">${emoji}</text>`; }
  return SV(k * (bw + gap) + 4, bh + 10, s);
}
// ba chú ốc sên (đề giữa kì câu 9)
function snailSvg() {
  let s = `<path d="M26 54 L84 30 L192 104 L300 104" fill="none" stroke="#222" stroke-width="2.5" stroke-linejoin="round"/>`;
  s += tx(20, 50, "A", 13) + tx(84, 22, "B", 13) + tx(196, 96, "C", 13) + tx(308, 98, "D", 13) + tx(52, 28, "7 cm", 12, "#7a2a00") + tx(150, 56, "13 cm", 12, "#7a2a00") + tx(246, 122, "15 cm", 12, "#7a2a00");
  s += `<path d="M26 134 C 110 110, 170 190, 300 160" fill="none" stroke="#222" stroke-width="2.5"/>` + tx(20, 132, "X", 13) + tx(310, 168, "Y", 13);
  s += `<line x1="26" y1="205" x2="300" y2="205" stroke="#222" stroke-width="2.5"/><circle cx="163" cy="205" r="3.5" fill="#222"/>` + tx(20, 200, "M", 13) + tx(163, 195, "N", 13) + tx(310, 200, "P", 13);
  [["①", 54], ["②", 138], ["③", 205]].forEach(a => { s += `<text x="-8" y="${a[1] + 6}" font-size="18" fill="#222">${a[0]}</text>`; });
  return SV(340, 222, `<g transform="translate(24,0)">${s}</g>`);
}
// bốn đường (đường cong / đoạn thẳng / gấp khúc)
function pathsSvg() {
  let s = `<line x1="20" y1="30" x2="140" y2="30" stroke="#222" stroke-width="3"/>` + tx(10, 36, "①", 16, "#222", "end");
  s += `<path d="M20 90 C 50 50, 80 130, 110 90 S 140 60, 150 80" fill="none" stroke="#222" stroke-width="3"/>` + tx(10, 96, "②", 16, "#222", "end");
  s += `<polyline points="190,30 230,62 270,24 310,60" fill="none" stroke="#222" stroke-width="3" stroke-linejoin="round"/>` + tx(180, 36, "③", 16, "#222", "end");
  s += `<polyline points="190,92 250,120 305,84" fill="none" stroke="#222" stroke-width="3" stroke-linejoin="round"/>` + tx(180, 98, "④", 16, "#222", "end");
  return SV(330, 140, s);
}
// đường gấp khúc có số đo: pts [[x,y]...], lab nhãn các đoạn, names tên điểm
function brokenSvg(pts, lab, names) {
  let s = `<polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="#222" stroke-width="2.8" stroke-linejoin="round"/>`;
  pts.forEach((p, i) => { s += `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#222"/>` + tx(p[0], p[1] + (p[1] > 70 ? 20 : -10), names[i], 13); });
  lab.forEach((l, i) => { const a = pts[i], b = pts[i + 1]; s += tx((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (l.dy || -8), l.t, 12, "#7a2a00"); });
  return SV(Math.max(...pts.map(p => p[0])) + 30, Math.max(...pts.map(p => p[1])) + 30, s);
}
// hình đếm đoạn thẳng / tam giác / tứ giác: P điểm, L các đường THẲNG (mảng tên điểm theo thứ tự trên đường)
const FIGS = {
  ex:  { P: { A: [70, 14], B: [230, 14], D: [10, 110], C: [290, 110], E: [165, 110] }, L: [["A", "B"], ["B", "C"], ["D", "E", "C"], ["D", "A"], ["A", "E"], ["B", "E"]] },
  f1:  { P: { A: [150, 10], B: [30, 112], D: [110, 112], C: [270, 112] }, L: [["A", "B"], ["A", "C"], ["B", "D", "C"], ["A", "D"]] },
  f2:  { P: { A: [30, 14], M: [150, 14], B: [270, 14], D: [30, 112], N: [150, 112], C: [270, 112] }, L: [["A", "M", "B"], ["D", "N", "C"], ["A", "D"], ["B", "C"], ["M", "N"]] },
  f3:  { P: { A: [40, 14], B: [250, 24], C: [270, 112], D: [24, 106] }, L: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A", "C"]] },
  f4:  { P: { A: [150, 10], B: [20, 112], D: [120, 112], E: [190, 112], C: [280, 112] }, L: [["A", "B"], ["A", "C"], ["B", "D", "E", "C"], ["A", "D"], ["A", "E"]] },
  f5:  { P: { A: [70, 14], B: [230, 14], D: [10, 110], E: [100, 110], F: [200, 110], C: [290, 110] }, L: [["A", "B"], ["B", "C"], ["D", "E", "F", "C"], ["D", "A"], ["A", "E"], ["B", "F"]] },
  snail: { P: { M: [26, 205], N: [163, 205], P: [300, 205] }, L: [["M", "N", "P"]] },
  col1: { P: { H: [30, 100], I: [130, 100], K: [240, 100], L: [130, 24] }, L: [["H", "I", "K"], ["L", "I"]] },
  col2: { P: { M: [20, 116], N: [120, 72], P: [220, 28], Q: [220, 116] }, L: [["M", "N", "P"], ["Q", "N"]] }
};
function figSvg(id) {
  const F = FIGS[id], pts = F.P, ks = Object.keys(pts); let s = "";
  const cx = ks.reduce((a, k) => a + pts[k][0], 0) / ks.length, cy = ks.reduce((a, k) => a + pts[k][1], 0) / ks.length;
  F.L.forEach(ch => { s += `<polyline points="${ch.map(p => pts[p].join(",")).join(" ")}" fill="none" stroke="#222" stroke-width="2.6" stroke-linejoin="round"/>`; });
  ks.forEach(k => { const [x, y] = pts[k], dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) || 1; s += `<circle cx="${x}" cy="${y}" r="3.5" fill="#222"/>` + tx(x + dx / d * 15, y + dy / d * 15 + 5, k, 14); });
  return SV(340, 150, `<g transform="translate(24,10)">${s}</g>`);
}
const MELON_EX = { b: [["A", 6], ["B", 7], ["C", 10], ["D", 13]], e: ["9+1", "12-6", "15-8", "8+2", "14-8", "15-9", "12-5", "8+5", "16-9", "9+4", "13-7", "10+3", "7+6", "11-4", "11-5"] };
const MELON_NEW = { b: [["A", 7], ["B", 9], ["C", 11], ["D", 14]], e: ["12-5", "5+4", "9+5", "17-8", "5+6", "3+4", "20-6", "14-5", "9-2", "7+7", "6+3"] };
const vsnail = snailSvg(), mex = melonSvg(MELON_EX.b, MELON_EX.e), mnew = melonSvg(MELON_NEW.b, MELON_NEW.e);
const DATES = (d, m) => [`${d} tháng ${m}`, `ngày ${d} tháng ${m}`, `${d}/${m}`, `ngày ${d}/${m}`];
const REFX = n => "Đề giữa kì · câu " + n;

// ======================= CHẶNG 1 · ĐỀ THẬT (CÂU 1-7) =======================
const A1 = [
  mc("Câu 1 (0,5đ): Trong phép tính 24 : 3 = 8, số 24 được gọi là:", ["Số bị trừ", "Số bị chia", "Số chia", "Thừa số"], 1, "24 : 3 = 8 → 24 là SỐ BỊ CHIA, 3 là số chia, 8 là thương. (Bool làm đúng câu này.)", REFX(1)),
  mc("Câu 2 (0,5đ): Số tròn chục liền trước số lớn nhất có hai chữ số khác nhau là:", ["98", "97", "90", "80"], 2, "Số lớn nhất có hai chữ số KHÁC NHAU là 98 (99 hai chữ số giống nhau). Số tròn chục liền trước 98 là 90. (Bool đúng.)", REFX(2)),
  mc("Câu 3 (0,5đ): Cần điền vào cả hai ô trống một số nào?\n□ + 49 = 49 − □", ["0", "1", "2", "3"], 0, "Chỉ số 0 làm hai vế bằng nhau: 0 + 49 = 49 và 49 − 0 = 49. (Bool đúng.)", REFX(3), { g: "thongminh" }),
  mc("Câu 4 (0,5đ): Bây giờ là 4 giờ chiều. Sau đó 2 giờ Tom xuống sân tập đi xe đạp với bố. Tom đi xe đạp trong 1 giờ rồi về nhà. Hỏi Tom về nhà lúc mấy giờ?", ["17 giờ", "7 giờ", "6 giờ chiều", "19 giờ"], 3, "4 giờ chiều + 2 giờ = 6 giờ chiều (xuống sân). 6 giờ chiều + 1 giờ = 7 giờ chiều = 19 giờ (7 + 12). CÔ ĐÃ TRỪ 0,5đ vì Bool chọn B «7 giờ»: số 7 chưa nói là sáng hay chiều. Chiều thì phải viết 19 giờ (hoặc «7 giờ chiều»).", REFX(4) + " · Bool chọn B, cô trừ 0,5đ", { svg: clockSvg(4, 0), h24: 19 })
];
const MELON_Q = (n, name, v, cnt) => fill(`Câu 5a (1đ, ý ${n}): Rô-bốt hái dưa hấu cho vào sọt có số bằng kết quả phép tính ghi trên quả dưa. Sọt ${name} (số ${v}) có mấy quả dưa?`, String(cnt), `Tính từng quả: những quả có kết quả = ${v} là các quả của sọt ${name}. Có ${cnt} quả.`, REFX("5a") + " · Bool đúng", { svg: mex, melon: Object.assign({ ask: name }, MELON_EX), g: "tinhmat" });
const B1 = [
  MELON_Q("A", "A", 6, 5), MELON_Q("B", "B", 7, 4), MELON_Q("C", "C", 10, 2), MELON_Q("D", "D", 13, 4),
  fill("Câu 5b (ý 1): Sọt nào có NHIỀU dưa nhất? (gõ tên sọt)", ["A", "sọt A"], "A có 5 quả, B 4, C 2, D 4 → nhiều nhất là sọt A.", REFX("5b"), { svg: mex, melon: Object.assign({ ask: "max" }, MELON_EX), g: "tinhmat" }),
  fill("Câu 5b (ý 2): Sọt nào có ÍT dưa nhất?", ["C", "sọt C"], "C chỉ có 2 quả (9+1 và 8+2) → ít nhất.", REFX("5b"), { svg: mex, melon: Object.assign({ ask: "min" }, MELON_EX), g: "tinhmat" }),
  fill("Câu 5b (ý 3): Sọt nào và sọt nào có số dưa BẰNG NHAU? (gõ dạng «B và D»)", ["B và D", "D và B", "B, D", "D, B"], "Sọt B có 4 quả, sọt D cũng 4 quả → B và D bằng nhau.", REFX("5b"), { svg: mex, melon: Object.assign({ ask: "eq" }, MELON_EX), g: "tinhmat" }),
  fill("Câu 6 (1đ): Viết phép nhân thích hợp. Có 3 đĩa, mỗi đĩa 5 quả cam.", ["5 × 3 = 15", "3 × 5 = 15", "5*3=15", "3*5=15"], "Mỗi đĩa 5 quả, 3 đĩa: 5 × 3 = 15 (quả). (Bool viết 5 × 3 = 15, đúng.)", REFX(6), { svg: groupsSvg(3, 5, "🍊", "đĩa"), g: "tinhmat" }),
  fill("Câu 6 (1đ): Viết phép nhân thích hợp. Có 3 vỉ trứng, mỗi vỉ 6 quả.", ["6 × 3 = 18", "3 × 6 = 18", "6*3=18", "3*6=18"], "Mỗi vỉ 6 quả, 3 vỉ: 6 × 3 = 18 (quả). (Bool đúng.)", REFX(6), { svg: groupsSvg(3, 6, "🥚", "vỉ"), g: "tinhmat" }),
  fill("Câu 7 (1đ): Đặt tính rồi tính: 35 + 24 = ?", "59", "Thẳng cột: 5 + 4 = 9, 3 + 2 = 5 → 59. (Bool đúng.)", REFX(7), { chk: ["35+24", 59] }),
  fill("Câu 7: Đặt tính rồi tính: 68 − 4 = ?", "64", "Thẳng hàng đơn vị: 8 − 4 = 4, hàng chục giữ 6 → 64. (Bool đúng.)", REFX(7), { chk: ["68-4", 64] }),
  fill("Câu 7: Đặt tính rồi tính: 12 + 81 = ?", "93", "2 + 1 = 3, 1 + 8 = 9 → 93. (Bool đúng.)", REFX(7), { chk: ["12+81", 93] }),
  fill("Câu 7: Đặt tính rồi tính: 77 − 52 = ?", "25", "7 − 2 = 5, 7 − 5 = 2 → 25. (Bool đúng.)", REFX(7), { chk: ["77-52", 25] })
];
const CH1 = chang({ id: "c1", name: "Cổng Thử Thách 1", short: "Chặng 1 · Đề thật 1-7", date: "Làm lại ĐỀ GIỮA KÌ THẬT — nửa đầu (câu 1 → 7)", color: "#ff3fa4", icon: "gem",
  blurb: "Gõ lại y hệt các câu 1–7 của bài khảo sát giữa kì I, có hình như phiếu thật. Câu 4 (giờ chiều) là chỗ Bool mất 0,5 điểm — hãy xem kỹ lời giải.",
  secs: [["Trắc nghiệm câu 1–4", A1, false], ["Câu 5–7: hình, phép nhân, đặt tính", B1, false]] });

// ======================= CHẶNG 2 · ĐỀ THẬT (CÂU 8-12) + SOI LỖI =======================
const CAL5 = calSvg([[2022, 5, false]]);
const A2 = [
  fill("Câu 8a (đề thi): Thứ Hai đầu tiên của tháng 5 là sinh nhật bố của Hoa. Hoa và em trai đã chuẩn bị quà sinh nhật từ thứ Năm của tuần trước đó. Vậy hai chị em đã chuẩn bị quà vào ngày nào? (gõ dạng «28 tháng 4»)", DATES(28, 4), "Thứ Hai đầu tiên của tháng 5 là ngày 2 tháng 5. Tuần trước đó là tuần có Thứ Hai 25/4; thứ Năm của tuần ấy là 28 tháng 4 (nhìn ba ô xám đầu tờ lịch: 28, 29, 30 là của tháng 4). Bool viết «27 tháng 3» — cô gạch; tháng 5 lùi về là THÁNG 4, không phải tháng 3.", REFX("8a") + " · Bool sai", { svg: CAL5, vplus: [[2022, 5, 2], -4, [28, 4]], g: "tinhmat" }),
  fill("Câu 8b (đề thi): Hôm nay là 19 tháng 5. Trường Hoa tổ chức lễ Bế giảng năm học vào thứ Tư tuần sau đó. Hỏi lễ Bế giảng vào ngày nào? (gõ dạng «25 tháng 5»)", DATES(25, 5), "19 tháng 5 là thứ Năm. «Tuần sau» bắt đầu thứ Hai 23/5: thứ Hai 23, thứ Ba 24, thứ Tư 25 → 25 tháng 5. Bool viết 11 tháng 5 — đó là thứ Tư của tuần TRƯỚC (đi ngược). Chữ «sau» = đi về phía các số lớn hơn!", REFX("8b") + " · Bool sai", { svg: CAL5, wk: [[2022, 5, 19], "Thứ Tư", 1, [25, 5]], g: "tinhmat" }),
  fill("Câu 8c (đề thi): Ngày Quốc tế Thiếu nhi (1 tháng 6) của năm đó là thứ mấy?", ["Thứ Tư", "thứ 4"], "Tờ lịch tháng 5 có 31 ngày; 30/5 là thứ Hai, 31/5 là thứ Ba → ngày kế tiếp 1/6 là THỨ TƯ. Bool viết «thứ Ba, ngày 1 tháng 1» — nhầm thứ và nhầm tháng (phải là tháng 6).", REFX("8c") + " · Bool sai", { svg: CAL5, vdow: [2022, 6, 1, "Thứ Tư"], g: "tinhmat" }),
  ds("Câu 9a (đề thi): Đường đi của các chú ốc sên đều là đường gấp khúc.", false, "Chỉ ốc sên 1 đi đường gấp khúc (A–B–C–D). Ốc sên 2 đi đường cong, ốc sên 3 đi đường thẳng → nói «đều là gấp khúc» là SAI. (Bool ghi S, đúng.)", REFX("9a"), { svg: vsnail }),
  ds("Câu 9a (đề thi): Đường đi của chú ốc sên 2 là đường cong.", true, "Đường X → Y uốn lượn, không có đoạn thẳng nào → đường cong. (Bool ghi Đ, đúng.)", REFX("9a"), { svg: vsnail }),
  ds("Câu 9a (đề thi): Chú ốc sên 3 đi qua 3 điểm thẳng hàng là M, N, P.", true, "M, N, P cùng nằm trên một đường thẳng → ba điểm thẳng hàng → ĐÚNG. CÔ ĐÃ TRỪ 0,25đ vì Bool ghi S. Mẹo: lấy thước đặt lên, thước chạm cả 3 điểm thì thẳng hàng.", REFX("9a") + " · Bool ghi S, cô trừ 0,25đ", { svg: vsnail, colq: ["snail", "M", "N", "P", true] }),
  fill("Câu 9b (đề thi): Tính độ dài đoạn đường ốc sên số 1 đã đi. (đường gấp khúc ABCD: AB = 7 cm, BC = 13 cm, CD = 15 cm)", ["35 cm", "35cm", "7 + 13 + 15 = 35 cm", "7+13+15=35cm"], "Độ dài đường gấp khúc = tổng các đoạn: 7 + 13 + 15 = 35 cm. Nhớ ghi đơn vị cm. (Bool đúng.)", REFX("9b"), { svg: vsnail, unit: true, chk: ["7+13+15", 35], g: "canthan" }),
  fill("Câu 10a (đề thi): Trong hình vẽ, có ... đoạn thẳng.", ["8", "8 đoạn thẳng"], "AB, BC, DA, AE, BE và trên cạnh đáy DE, EC, DC → 5 + 3 = 8 đoạn thẳng. (Bool đúng.)", REFX("10a"), { svg: figSvg("ex"), fig: ["ex", "seg"], g: "tinhmat" }),
  fill("Câu 10b (đề thi): Trong hình vẽ, có ... hình tứ giác.", ["3", "3 hình tứ giác"], "ABCD, ABED, ABCE → 3 hình tứ giác (mỗi hình có đúng 4 cạnh, 4 đỉnh). (Bool đúng.)", REFX("10b"), { svg: figSvg("ex"), fig: ["ex", "quad"], g: "tinhmat" }),
  fill("Câu 10c (đề thi): Ba điểm thẳng hàng là … (gõ ba chữ cái, ví dụ «D, E, C»)", ["D, E, C", "C, E, D", "E, D, C", "D, C, E", "E, C, D", "C, D, E"], "D, E, C cùng nằm trên cạnh đáy DC của hình. CÔ ĐÃ TRỪ 0,5đ: Bool viết «D, E, C» có dấu phẩy rồi lại GẠCH dấu phẩy đi → thành «DEC» viết liền, trông như một chữ chứ không phải 3 điểm. Phải viết MỖI ĐIỂM CÁCH NHAU bằng dấu phẩy, và đừng gạch bỏ dấu phẩy. (Game này cũng chấm sai nếu gõ liền «DEC».)", REFX("10c") + " · Bool bị gạch", { svg: figSvg("ex"), fig: ["ex", "col"], sep: true, g: "tinhmat" }),
  fill("Câu 11 (đề thi): Tủ thư viện lớp 2C có 3 chục quyển truyện. Các bạn mang thêm 15 quyển truyện nữa. Hỏi tủ thư viện lớp 2C có tất cả bao nhiêu quyển truyện?", ["45", "45 quyển", "45 quyển truyện"], "3 chục = 30. Bài giải: 30 + 15 = 45 (quyển). Đáp số: 45 quyển truyện. (Bool đúng, trình bày đủ lời giải – phép tính – đáp số.)", REFX(11), { chk: ["30+15", 45] }),
  fill("Câu 12 (đề thi): Giá một viên bi là 500 đồng. Hiệu sách đang có chương trình khuyến mại: giảm 200 đồng mỗi viên bi cho khách hàng mua từ 2 viên bi trở lên. Vậy với số tiền 1000 đồng, em có thể mua được nhiều nhất bao nhiêu viên bi? (gõ số)", "3", "Mua từ 2 viên được giảm 200 đồng MỖI viên → mỗi viên chỉ còn 500 − 200 = 300 đồng. 1000 : 300 = 3 (dư 100): mua được 3 viên (3 × 300 = 900 đồng). Bool đáp 2 (lấy 1000 : 500, quên giảm giá) nên cô trừ 0,5đ.", REFX(12) + " · Bool đáp 2, cô trừ 0,5đ", { chk: ["Math.floor(1000/(500-200))", 3], g: "thongminh" })
];
const B2 = [
  mc("Soi lỗi câu 4: Bool chọn «7 giờ». Vì sao cô không cho điểm?", ["Vì 7 giờ chiều thì phải viết 19 giờ (hoặc ghi rõ «7 giờ chiều»); «7 giờ» thì không biết sáng hay chiều", "Vì Bool cộng sai 4 + 2 + 1", "Vì đáp án đúng là 17 giờ", "Vì cô không thích số 7"], 0, "Bool cộng đúng 4 + 2 + 1 = 7. Chỗ mất điểm là QUÊN đổi sang giờ chiều: 7 + 12 = 19 giờ. Chặng 3 luyện đúng chỗ này.", "Soi lỗi · giờ chiều"),
  mc("Soi lỗi câu 8b: Bool viết «11 tháng 5» thay vì «25 tháng 5». Bool đã đi nhầm hướng nào?", ["Đi về tuần TRƯỚC (11/5 là thứ Tư tuần trước) thay vì tuần SAU", "Cộng nhầm 19 + 6", "Nhầm tháng 5 thành tháng 4", "Không nhầm gì, chỉ viết xấu"], 0, "11 tháng 5 cũng là thứ Tư — nhưng là thứ Tư của tuần trước (tuần 9–15/5). Đề nói «tuần sau» nên phải đi lên: 25 tháng 5. Gạch chân chữ «sau»/«trước» trong đề trước khi tìm ngày!", "Soi lỗi · tuần sau/tuần trước"),
  mc("Soi lỗi câu 8a: Bool viết «27 tháng 3». Thứ Hai đầu tiên của tháng 5 là 2/5; lùi về tuần trước thì sang tháng nào?", ["Tháng 4 (tháng liền trước tháng 5)", "Tháng 3", "Tháng 6", "Vẫn tháng 5"], 0, "Tháng liền trước tháng 5 là tháng 4. Tờ lịch tháng 5 còn in sẵn ngày 28, 29, 30 của tháng 4 ở đầu tuần đầu — dùng chúng! Đáp án: 28 tháng 4.", "Soi lỗi · qua tháng"),
  mc("Soi lỗi câu 12: Bool lấy 1000 : 500 = 2. Phép tính ĐÚNG để tìm số viên bi là gì?", ["Giá sau giảm: 500 − 200 = 300 đồng; rồi 1000 : 300 = 3 (dư 100)", "1000 − 200 = 800", "500 × 2 = 1000", "1000 : 200 = 5"], 0, "Có khuyến mại thì giá mỗi viên đổi thành 300 đồng — phải TÍNH GIÁ MỚI trước, rồi mới chia. Đáp số 3 viên.", "Soi lỗi · khuyến mại"),
  mc("Soi lỗi câu 9a: M, N, P là ba điểm thẳng hàng. Cách kiểm tra nhanh nhất là gì?", ["Đặt thước: nếu thước chạm cả ba điểm thì chúng thẳng hàng", "Đếm xem có mấy chữ cái", "Xem ba điểm có to bằng nhau không", "Ba điểm bao giờ cũng thẳng hàng"], 0, "Ba điểm thẳng hàng khi cùng nằm trên MỘT đường thẳng. Điểm N nằm đúng giữa M và P nên M, N, P thẳng hàng → câu đó phải ghi Đ.", "Soi lỗi · thẳng hàng")
];
const CH2 = chang({ id: "c2", name: "Cổng Thử Thách 2", short: "Chặng 2 · Đề thật 8-12", date: "Làm lại ĐỀ GIỮA KÌ THẬT — nửa sau (câu 8 → 12) + Soi lỗi", color: "#b98cff", icon: "gem",
  blurb: "Gõ lại câu 8–12 (lịch, ốc sên, hình, bài giải, khuyến mại) rồi «soi lỗi» từng chỗ cô gạch của Bool: câu 8 (−1đ), 9 (−0,25đ), 10 (−0,5đ), 12 (−0,5đ).",
  secs: [["Câu 8–12 của đề thi", A2, false], ["Soi lỗi: Bool sai vì đâu?", B2, true]] });

// ======================= CHẶNG 3 · GIỜ CHIỀU & GIỜ 13–24 =======================
const G = (n, q, ans, why, x) => fill(q, ans, why, "Nhắm lỗi: giờ chiều (câu 4)", x);
const A3 = [
  G(1, "Đồng hồ chỉ 4 giờ chiều. Buổi chiều còn gọi là ... giờ? (gõ số)", ["16 giờ", "16", "16h"], "4 giờ chiều = 4 + 12 = 16 giờ.", { svg: clockSvg(4, 0), h24: 16 }),
  G(2, "7 giờ chiều còn gọi là ... giờ? (gõ số)", ["19 giờ", "19", "19h"], "7 giờ chiều = 7 + 12 = 19 giờ. (Đúng chỗ câu 4 của đề thi!)", { svg: clockSvg(7, 0), h24: 19 }),
  G(3, "9 giờ tối còn gọi là ... giờ? (gõ số)", ["21 giờ", "21", "21h"], "9 giờ tối = 9 + 12 = 21 giờ.", { h24: 21 }),
  G(4, "1 giờ chiều còn gọi là ... giờ? (gõ số)", ["13 giờ", "13", "13h"], "1 giờ chiều = 1 + 12 = 13 giờ.", { svg: clockSvg(1, 0), h24: 13 }),
  mc("19 giờ còn gọi là:", ["7 giờ sáng", "7 giờ chiều", "9 giờ chiều", "6 giờ chiều"], 1, "19 − 12 = 7 → 19 giờ là 7 giờ chiều.", "Nhắm lỗi: giờ chiều (câu 4)", { svg: clockSvg(7, 0) }),
  G(6, "17 giờ là ... giờ chiều? (gõ số)", "5", "17 − 12 = 5 → 5 giờ chiều."),
  G(7, "22 giờ là ... giờ tối? (gõ số)", "10", "22 − 12 = 10 → 10 giờ tối."),
  mc("Giờ nào dưới đây là giờ buổi CHIỀU?", ["7 giờ (sáng)", "9 giờ (sáng)", "15 giờ", "11 giờ (trưa)"], 2, "Từ 13 giờ trở đi là buổi chiều/tối. 15 giờ = 3 giờ chiều.", "Nhắm lỗi: giờ chiều (câu 4)")
];
const B3 = [
  G(9, "Bây giờ là 2 giờ chiều. Sau 3 giờ nữa là mấy giờ? (gõ theo giờ 13–24, ví dụ 17 giờ)", ["17 giờ", "17", "5 giờ chiều"], "2 giờ chiều + 3 giờ = 5 giờ chiều = 17 giờ.", { chk: ["2+12+3", 17], h24: 17 }),
  G(10, "Lúc 8 giờ sáng Nam bắt đầu học. Nam học liền 6 giờ. Nam học xong lúc mấy giờ? (gõ theo giờ 13–24)", ["14 giờ", "14", "2 giờ chiều"], "8 + 6 = 14 giờ (= 2 giờ chiều).", { chk: ["8+6", 14], h24: 14 }),
  G(11, "Bây giờ là 10 giờ sáng. Sau 9 giờ nữa là mấy giờ? (gõ theo giờ 13–24)", ["19 giờ", "19", "7 giờ chiều"], "10 + 9 = 19 giờ = 7 giờ chiều.", { chk: ["10+9", 19], h24: 19 }),
  G(12, "Bây giờ là 15 giờ. 4 giờ trước là mấy giờ? (gõ số giờ)", ["11 giờ", "11", "11 giờ sáng", "11 giờ trưa"], "15 − 4 = 11 giờ (buổi sáng/trưa).", { chk: ["15-4", 11] }),
  G(13, "Bây giờ là 18 giờ. 2 giờ trước là mấy giờ? (gõ số giờ)", ["16 giờ", "16", "4 giờ chiều"], "18 − 2 = 16 giờ = 4 giờ chiều.", { chk: ["18-2", 16], h24: 16 }),
  G(14, "Lan xem phim từ 14 giờ đến 17 giờ. Phim kéo dài mấy giờ? (gõ số)", ["3 giờ", "3"], "17 − 14 = 3 giờ.", { chk: ["17-14", 3] }),
  G(15, "Mẹ đi làm lúc 7 giờ sáng, 5 giờ chiều mẹ về. Mẹ ở cơ quan mấy giờ? (gõ số)", ["10 giờ", "10"], "5 giờ chiều = 17 giờ. 17 − 7 = 10 giờ.", { chk: ["17-7", 10], g: "thongminh" })
];
// 5 câu y khuôn câu 4: phương án có «số giờ trần» (bẫy), phương án giờ 13–24 đúng, phương án sai
const T4 = (st, a, b, ans, o, c, g) => mc(`Bây giờ là ${st} giờ chiều. Sau đó ${a[0]} giờ ${a[1]}. ${a[2]} trong ${b} giờ rồi về nhà. Hỏi ${a[3]} về nhà lúc mấy giờ?`, o, c, `${st} giờ chiều + ${a[0]} giờ = ${st + a[0]} giờ chiều; thêm ${b} giờ nữa = ${ans - 12} giờ ${ans >= 20 ? "tối" : "chiều"} = ${ans} giờ. Đáp án trần «${ans - 12} giờ» là cái bẫy: quên sáng/chiều.`, "Y khuôn câu 4 đề thi", { chk: [`${st}+${a[0]}+${b}+12`, ans], h24: ans, g: g || "tinhtao" });
const C3 = [
  T4(3, [1, "Nam đi học bơi", "Nam bơi", "Nam"], 2, 18, ["16 giờ", "6 giờ", "18 giờ", "5 giờ chiều"], 2),
  T4(2, [2, "Lan đến thư viện", "Lan đọc sách", "Lan"], 3, 19, ["7 giờ", "19 giờ", "5 giờ chiều", "17 giờ"], 1),
  T4(2, [1, "Bình ra sân bóng", "Bình đá bóng", "Bình"], 1, 16, ["16 giờ", "4 giờ", "14 giờ", "4 giờ sáng"], 0),
  T4(5, [2, "An đi ăn kem", "An ngồi chơi", "An"], 1, 20, ["8 giờ", "18 giờ", "8 giờ sáng", "20 giờ"], 3),
  T4(3, [3, "Hoa sang nhà bà", "Hoa ở lại chơi", "Hoa"], 3, 21, ["9 giờ", "19 giờ", "21 giờ", "9 giờ sáng"], 2, "thongminh")
];
const CH3 = chang({ id: "c3", name: "Đồng Hồ Pha Lê", short: "Chặng 3 · Giờ chiều", date: "Nhắm lỗi câu 4: «7 giờ» hay «19 giờ»?", color: "#ffd166", icon: "star",
  blurb: "Học cách đổi giờ chiều sang 13–24 giờ (4 giờ chiều = 16 giờ, 7 giờ chiều = 19 giờ), cộng/trừ giờ qua buổi sáng–chiều, rồi 5 câu y khuôn câu 4 của đề thi (có đáp án «bẫy» như đề thật).",
  secs: [["Đổi giờ: chiều ↔ 13–24 giờ", A3, true], ["Sau/trước mấy giờ, kéo dài mấy giờ", B3, true], ["Y khuôn câu 4 đề thi", C3, true]] });

// ======================= CHẶNG 4 · LỊCH =======================
const M5 = calSvg([[2022, 5, false]]), M45 = calSvg([[2022, 4, true], [2022, 5, false]]), M56 = calSvg([[2022, 5, true], [2022, 6, false]]), M67 = calSvg([[2022, 6, true], [2022, 7, false]]);
const L = (q, ans, why, svg, x) => fill(q, ans, why, "Nhắm lỗi: đọc lịch (câu 8)", Object.assign({ svg, g: "tinhmat" }, x || {}));
const A4 = [
  L("Nhìn tờ lịch tháng 5. Ngày 19 tháng 5 là thứ mấy?", ["Thứ Năm", "thứ 5"], "Tìm số 19 trên lịch, nhìn lên đầu cột: THỨ NĂM.", M5, { vdow: [2022, 5, 19, "Thứ Năm"] }),
  L("Thứ Hai CUỐI CÙNG của tháng 5 là ngày mấy? (gõ số)", ["30", "ngày 30"], "Các thứ Hai của tháng 5: 2, 9, 16, 23, 30 → ngày 30.", M5, { isdow: [2022, 5, 30, "Thứ Hai"] }),
  L("Tháng 5 trên tờ lịch có mấy ngày Chủ nhật? (gõ số)", "5", "Chủ nhật: 1, 8, 15, 22, 29 → 5 ngày.", M5, { cntdow: [2022, 5, "Chủ nhật", 5] }),
  L("Tháng 5 có tất cả bao nhiêu ngày? (nhìn số cuối của tờ lịch)", "31", "Ô cuối cùng trên lịch là 31 → tháng 5 có 31 ngày.", M5, { mdays: [2022, 5, 31] }),
  L("Ngày 31 tháng 5 là thứ Ba. Ngày liền SAU đó là ngày nào? (gõ dạng «1 tháng 6»)", DATES(1, 6), "Tháng 5 hết ngày 31 → ngày kế tiếp là 1 THÁNG 6 (sang tháng mới, số ngày quay về 1).", M5, { vplus: [[2022, 5, 31], 1, [1, 6]] })
];
const B4 = [
  L("Thứ Tư ngày 18 tháng 5. Thứ Tư TUẦN SAU là ngày nào? (gõ dạng «25 tháng 5»)", DATES(25, 5), "Cùng thứ, tuần sau = cộng 7 ngày: 18 + 7 = 25 tháng 5.", M5, { vplus: [[2022, 5, 18], 7, [25, 5]] }),
  L("Thứ Năm ngày 19 tháng 5. Thứ Năm TUẦN TRƯỚC là ngày nào? (gõ dạng «12 tháng 5»)", DATES(12, 5), "Cùng thứ, tuần trước = trừ 7 ngày: 19 − 7 = 12 tháng 5.", M5, { vplus: [[2022, 5, 19], -7, [12, 5]] }),
  L("Thứ Hai ngày 2 tháng 5. Thứ Hai TUẦN TRƯỚC đó là ngày nào? (nhìn cả hai tờ lịch, gõ dạng «25 tháng 4»)", DATES(25, 4), "2 − 7 không đủ → lùi sang tháng 4. Tháng 4 có 30 ngày: 2 + 30 − 7 = 25 → 25 tháng 4. (Đúng chỗ Bool sai ở câu 8a: lùi từ tháng 5 là THÁNG 4.)", M45, { vplus: [[2022, 5, 2], -7, [25, 4]] }),
  L("Thứ Sáu ngày 27 tháng 5. Thứ Sáu TUẦN SAU là ngày nào? (gõ dạng «3 tháng 6»)", DATES(3, 6), "27 + 7 = 34, mà tháng 5 chỉ có 31 ngày → 34 − 31 = 3 → 3 tháng 6.", M56, { vplus: [[2022, 5, 27], 7, [3, 6]] }),
  L("Thứ Ba ngày 31 tháng 5. Thứ Ba tuần sau là ngày nào? (gõ dạng «7 tháng 6»)", DATES(7, 6), "31 + 7 = 38; 38 − 31 = 7 → 7 tháng 6.", M56, { vplus: [[2022, 5, 31], 7, [7, 6]] })
];
const C4 = [
  L("Hôm nay là 12 tháng 5 (thứ Năm). Buổi ca nhạc của trường vào thứ Sáu TUẦN SAU đó. Hỏi buổi ca nhạc vào ngày nào? (gõ dạng «20 tháng 5»)", DATES(20, 5), "Tuần sau bắt đầu thứ Hai 16/5: thứ Sáu của tuần đó là 20 tháng 5. (Gạch chân chữ «sau» trong đề.)", M5, { wk: [[2022, 5, 12], "Thứ Sáu", 1, [20, 5]] }),
  L("Hôm nay là 25 tháng 5 (thứ Tư). Hội chợ vào thứ Bảy TUẦN SAU đó. Hỏi hội chợ vào ngày nào? (gõ dạng «4 tháng 6»)", DATES(4, 6), "Tuần sau bắt đầu thứ Hai 30/5: thứ Hai 30, Ba 31, Tư 1/6, Năm 2/6, Sáu 3/6, thứ Bảy 4/6 → 4 tháng 6.", M56, { wk: [[2022, 5, 25], "Thứ Bảy", 1, [4, 6]], g: "thongminh" }),
  L("Thứ Hai đầu tiên của tháng 7 là sinh nhật bố của Nam. Nam chuẩn bị quà từ thứ Tư của tuần trước đó. Nam chuẩn bị quà vào ngày nào? (nhìn lịch tháng 6 và 7, gõ dạng «29 tháng 6»)", DATES(29, 6), "Thứ Hai đầu tiên của tháng 7 là ngày 4 tháng 7. Tuần trước đó bắt đầu thứ Hai 27/6: thứ Tư của tuần ấy là 29 tháng 6. (Y như câu 8a của đề thi — chỉ đổi tháng.)", M67, { wk: [[2022, 7, 4], "Thứ Tư", -1, [29, 6]], g: "thongminh" }),
  L("Ngày 1 tháng 5 là Chủ nhật. Vậy ngày 30 tháng 4 là thứ mấy?", ["Thứ Bảy", "thứ 7"], "Lùi 1 ngày từ Chủ nhật là THỨ BẢY. Ngày 30 tháng 4 là ngày cuối tháng 4 (xem 3 ô xám đầu lịch tháng 5: 28, 29, 30 → thứ Năm, Sáu, Bảy).", M45, { isdow: [2022, 4, 30, "Thứ Bảy"] }),
  L("Nhìn tờ lịch tháng 5: ngày Quốc tế Thiếu nhi (1 tháng 6) của năm đó là thứ mấy?", ["Thứ Tư", "thứ 4"], "Thứ Ba 31/5 → ngày kế tiếp 1/6 là thứ Tư. (Bool ghi «thứ Ba, ngày 1 tháng 1» ở đề thi.)", M5, { vdow: [2022, 6, 1, "Thứ Tư"] })
];
const D4 = [
  mc("Khi đề nói «thứ Tư TUẦN SAU», ta đi về phía nào?", ["Về các ngày có số LỚN hơn (cộng 7 ngày)", "Về các ngày có số NHỎ hơn (trừ 7 ngày)", "Đứng nguyên ở tuần này", "Lùi hai tuần"], 0, "SAU = sau này = đi tới = cộng. TRƯỚC = đã qua = đi lùi = trừ. Bool ở câu 8b đã đi lùi nên ra 11 tháng 5.", "Nhắm lỗi: sau/trước"),
  mc("Hôm nay 29 tháng 5. 5 ngày nữa là ngày nào?", ["3 tháng 6", "34 tháng 5", "4 tháng 6", "24 tháng 5"], 0, "29 + 5 = 34, nhưng tháng 5 chỉ có 31 ngày → 34 − 31 = 3 → 3 tháng 6. Không bao giờ có «ngày 34».", "Nhắm lỗi: qua tháng", { vplus: [[2022, 5, 29], 5, [3, 6]], g: "thongminh" })
];
const CH4 = chang({ id: "c4", name: "Tờ Lịch Thần Kỳ", short: "Chặng 4 · Lịch", date: "Nhắm lỗi câu 8: thứ, tuần sau/trước, sang tháng", color: "#6ec6ff", icon: "star",
  blurb: "Đọc tờ lịch, tìm cùng thứ ở tuần trước/tuần sau, đi qua ranh giới tháng (tháng 4 ↔ 5 ↔ 6 ↔ 7), rồi các đề y khuôn câu 8 (sinh nhật, lễ Bế giảng, Quốc tế Thiếu nhi). Bool mất 1 điểm ở câu này — chặng nhiều câu nhất lịch.",
  secs: [["Đọc tờ lịch", A4, true], ["Cùng thứ: cộng/trừ 7 ngày", B4, true], ["Y khuôn câu 8 đề thi", C4, true], ["Quy tắc cần nhớ", D4, true]] });

// ======================= CHẶNG 5 · HÌNH HỌC =======================
const H = (q, ans, why, x) => fill(q, ans, why, "Nhắm lỗi: hình học (câu 9, 10)", Object.assign({ g: "tinhmat" }, x || {}));
const A5 = [
  mc("Nhìn bốn đường. Đường nào là đường CONG?", ["①", "②", "③", "④"], 1, "② uốn lượn, không có đoạn thẳng nào → đường cong. ① là đoạn thẳng; ③ và ④ gồm nhiều đoạn thẳng nối nhau → đường gấp khúc.", "Nhắm lỗi: loại đường", { svg: pathsSvg(), g: "tinhmat" }),
  mc("Đường nào là đường GẤP KHÚC gồm 3 đoạn thẳng?", ["①", "②", "③", "④"], 2, "③ có 3 đoạn thẳng nối nhau, đổi hướng 2 lần. ④ chỉ có 2 đoạn.", "Nhắm lỗi: loại đường", { svg: pathsSvg(), g: "tinhmat" }),
  ds("Đường đi của ốc sên 1 (A–B–C–D) là đường gấp khúc gồm 3 đoạn thẳng.", true, "AB, BC, CD là 3 đoạn thẳng nối nhau → đường gấp khúc 3 đoạn.", "Nhắm lỗi: loại đường", { svg: vsnail }),
  ds("Đường đi của ốc sên 2 (X–Y) là đường gấp khúc.", false, "X–Y là đường cong, không có đoạn thẳng → SAI.", "Nhắm lỗi: loại đường", { svg: vsnail }),
  ds("Đường đi của ốc sên 3 (M–N–P) là một đoạn thẳng.", true, "M, N, P nằm trên cùng một đường thẳng → đường đi thẳng, ĐÚNG.", "Nhắm lỗi: loại đường", { svg: vsnail, colq: ["snail", "M", "N", "P", true] })
];
const B5 = [
  ds("Ba điểm H, I, K thẳng hàng.", true, "H, I, K cùng nằm trên một đường thẳng nằm ngang → thẳng hàng.", "Nhắm lỗi: thẳng hàng (câu 9, 10c)", { svg: figSvg("col1"), colq: ["col1", "H", "I", "K", true] }),
  ds("Ba điểm L, I, K thẳng hàng.", false, "L nằm phía trên, I và K nằm ngang → L, I, K tạo thành góc, KHÔNG thẳng hàng.", "Nhắm lỗi: thẳng hàng (câu 9, 10c)", { svg: figSvg("col1"), colq: ["col1", "L", "I", "K", false] }),
  ds("Ba điểm M, N, P thẳng hàng.", true, "M, N, P nằm trên một đường thẳng nghiêng → thẳng hàng. (Thẳng hàng không cần nằm ngang!)", "Nhắm lỗi: thẳng hàng (câu 9, 10c)", { svg: figSvg("col2"), colq: ["col2", "M", "N", "P", true] }),
  ds("Ba điểm M, N, Q thẳng hàng.", false, "Q nằm lệch xuống dưới đường M–N–P → M, N, Q không thẳng hàng.", "Nhắm lỗi: thẳng hàng (câu 9, 10c)", { svg: figSvg("col2"), colq: ["col2", "M", "N", "Q", false] }),
  H("Trong hình: ba điểm thẳng hàng là … (gõ ba chữ cái, ví dụ «H, I, K»)", ["H, I, K", "K, I, H"], "H, I, K nằm trên cùng một đường thẳng. Viết mỗi điểm cách nhau bằng dấu phẩy («H, I, K») — viết liền «HIK» là chữ, không phải ba điểm; Bool bị cô trừ 0,5đ ở đề thật vì lỗi này.", { svg: figSvg("col1"), fig: ["col1", "col"], sep: true })
];
const BR = (pts, lab, nm) => brokenSvg(pts, lab, nm);
const C5 = [
  H("Đường gấp khúc ABCD có AB = 6 cm, BC = 9 cm, CD = 8 cm. Độ dài đường gấp khúc là … (nhớ đơn vị)", ["23 cm", "23cm", "6 + 9 + 8 = 23 cm", "6+9+8=23cm"], "Cộng độ dài các đoạn: 6 + 9 + 8 = 23 cm. Nhớ ghi cm!", { svg: BR([[20, 60], [90, 20], [190, 70], [270, 40]], [{ t: "6 cm" }, { t: "9 cm" }, { t: "8 cm", dy: -10 }], ["A", "B", "C", "D"]), unit: true, g: "canthan", chk: ["6+9+8", 23] }),
  H("Đường gấp khúc PQRS có PQ = 10 cm, QR = 10 cm, RS = 5 cm. Độ dài là … (nhớ đơn vị)", ["25 cm", "25cm", "10 + 10 + 5 = 25 cm", "10+10+5=25cm"], "10 + 10 + 5 = 25 cm.", { svg: BR([[20, 70], [90, 25], [180, 70], [260, 35]], [{ t: "10 cm" }, { t: "10 cm" }, { t: "5 cm", dy: -10 }], ["P", "Q", "R", "S"]), unit: true, g: "canthan", chk: ["10+10+5", 25] }),
  H("Đường gấp khúc EFG có EF = 14 cm, FG = 17 cm. Độ dài là … (nhớ đơn vị)", ["31 cm", "31cm", "14 + 17 = 31 cm", "14+17=31cm"], "14 + 17 = 31 cm (chỉ 2 đoạn).", { svg: BR([[20, 70], [120, 25], [240, 80]], [{ t: "14 cm" }, { t: "17 cm", dy: 18 }], ["E", "F", "G"]), unit: true, g: "canthan", chk: ["14+17", 31] })
];
const D5 = [
  H("Hình bên có … hình tam giác. (gõ số)", "3", "ABD, ADC và ABC → 3 tam giác (hình lớn ABC ghép từ 2 hình nhỏ).", { svg: figSvg("f1"), fig: ["f1", "tri"], g: "thongminh" }),
  H("Hình bên (hình chữ nhật có đường MN) có … đoạn thẳng. (gõ số)", "9", "Cạnh trên A–M–B: AM, MB, AB (3). Cạnh dưới D–N–C: DN, NC, DC (3). Còn AD, BC, MN (3) → 3 + 3 + 3 = 9.", { svg: figSvg("f2"), fig: ["f2", "seg"], g: "thongminh" }),
  H("Hình bên (hình chữ nhật có đường MN) có … hình tứ giác. (gõ số)", "3", "AMND, MBCN và cả hình ABCD → 3 hình tứ giác.", { svg: figSvg("f2"), fig: ["f2", "quad"], g: "thongminh" }),
  H("Hình bên (tứ giác ABCD có đường chéo AC) có … hình tứ giác. (gõ số)", "1", "Chỉ có ABCD là hình 4 cạnh; ABC và ACD là tam giác. Vậy 1 tứ giác (và 2 tam giác).", { svg: figSvg("f3"), fig: ["f3", "quad"], g: "thongminh" }),
  H("Hình bên có … hình tam giác. (gõ số)", "6", "Mỗi tam giác có đỉnh A và đáy là một đoạn trên B–D–E–C. Đáy có 4 điểm nên có 6 đoạn đáy: BD, BE, BC, DE, DC, EC → 6 tam giác.", { svg: figSvg("f4"), fig: ["f4", "tri"], g: "thongminh" }),
  H("Hình bên có … hình tứ giác. (gõ số)", "4", "Tứ giác = cạnh AB + một đoạn đáy: ABFD, ABCD, ABFE, ABCE → 4 hình tứ giác (đáy nối A với D hoặc E, nối B với F hoặc C).", { svg: figSvg("f5"), fig: ["f5", "quad"], g: "thongminh" })
];
const CH5 = chang({ id: "c5", name: "Mê Cung Hình Học", short: "Chặng 5 · Hình học", date: "Nhắm lỗi câu 9, 10: thẳng hàng, loại đường, đếm hình", color: "#5eead4", icon: "gem",
  blurb: "Đường cong – đường gấp khúc – đoạn thẳng, ba điểm thẳng hàng (mẹo cái thước), độ dài đường gấp khúc có đơn vị cm, và đếm đoạn thẳng / tam giác / tứ giác trong các hình ghép.",
  secs: [["Đường cong, đường gấp khúc, đoạn thẳng", A5, true], ["Ba điểm thẳng hàng", B5, true], ["Độ dài đường gấp khúc (nhớ cm)", C5, true], ["Đếm đoạn thẳng, tam giác, tứ giác", D5, true]] });

// ======================= CHẶNG 6 · TOÁN ĐỐ + KHUYẾN MẠI =======================
const P = (q, ans, why, x) => fill(q, ans, why, "Nhắm lỗi: toán đố, khuyến mại (câu 11, 12)", x);
const A6 = [
  P("Giá một cái kẹo là 600 đồng. Mua từ 2 cái trở lên được giảm 100 đồng mỗi cái. Với 2000 đồng, mua được nhiều nhất bao nhiêu cái kẹo? (gõ số)", "4", "Giá mới: 600 − 100 = 500 đồng/cái. 2000 : 500 = 4 cái.", { chk: ["Math.floor(2000/(600-100))", 4], g: "thongminh" }),
  P("Giá một cây bút là 800 đồng. Mua từ 2 cây trở lên giảm 300 đồng mỗi cây. Với 3000 đồng, mua được nhiều nhất bao nhiêu cây? (gõ số)", "6", "Giá mới: 800 − 300 = 500 đồng/cây. 3000 : 500 = 6 cây.", { chk: ["Math.floor(3000/(800-300))", 6], g: "thongminh" }),
  P("Giá một viên bi là 500 đồng; mua từ 2 viên trở lên giảm 200 đồng mỗi viên. Mua 4 viên bi phải trả bao nhiêu tiền? (nhớ đơn vị)", ["1200 đồng", "1200đồng", "1200 đ"], "Giá mới 500 − 200 = 300 đồng/viên. 4 × 300 = 1200 đồng.", { unit: true, g: "canthan", chk: ["4*(500-200)", 1200] }),
  P("Giá một cái bánh là 700 đồng. Mua từ 3 cái trở lên giảm 200 đồng mỗi cái. Với 1700 đồng, mua được nhiều nhất bao nhiêu cái bánh? (gõ số)", "3", "Giá mới 700 − 200 = 500 đồng/cái. 1700 : 500 = 3 (dư 200) → 3 cái (3 × 500 = 1500, mua 4 cái cần 2000 đồng, không đủ).", { chk: ["Math.floor(1700/(700-200))", 3], g: "thongminh" }),
  mc("Muốn biết với 1000 đồng mua được nhiều nhất mấy viên bi (giá 500 đồng, giảm 200 đồng mỗi viên khi mua từ 2 viên), BƯỚC ĐẦU TIÊN phải làm gì?", ["Tính giá một viên sau khi giảm: 500 − 200 = 300 đồng", "Lấy 1000 : 500", "Lấy 1000 − 200", "Lấy 500 × 2"], 0, "Có giảm giá thì giá mỗi viên đã đổi → tính GIÁ MỚI trước, rồi mới lấy tổng tiền chia cho giá mới.", "Nhắm lỗi: khuyến mại (câu 12)", { g: "thongminh" }),
  P("Giá một que kem là 1000 đồng. Mua từ 2 que trở lên giảm 400 đồng mỗi que. Với 2000 đồng, mua được nhiều nhất bao nhiêu que? (gõ số)", "3", "Giá mới 1000 − 400 = 600 đồng/que. 2000 : 600 = 3 (dư 200) → 3 que (không phải 2 như khi không giảm giá).", { chk: ["Math.floor(2000/(1000-400))", 3], g: "thongminh" })
];
const B6 = [
  P("Hộp bút có 4 chục chiếc bút. Mua thêm 18 chiếc nữa. Hỏi có tất cả bao nhiêu chiếc bút? (gõ số)", ["58", "58 chiếc", "58 chiếc bút"], "4 chục = 40. Bài giải: 40 + 18 = 58 (chiếc). Đáp số: 58 chiếc bút.", { chk: ["40+18", 58] }),
  P("Lan có 5 chục que tính, cho em 17 que. Hỏi Lan còn bao nhiêu que tính? (gõ số)", ["33", "33 que", "33 que tính"], "5 chục = 50. 50 − 17 = 33 (que).", { chk: ["50-17", 33] }),
  P("Mỗi hộp có 5 viên kẹo. 6 hộp như vậy có bao nhiêu viên kẹo? (gõ số)", ["30", "30 viên", "30 viên kẹo"], "5 × 6 = 30 (viên).", { chk: ["5*6", 30] }),
  P("Có 24 cái bánh chia đều vào 3 hộp. Mỗi hộp có bao nhiêu cái bánh? (gõ số)", ["8", "8 cái", "8 cái bánh"], "24 : 3 = 8 (cái).", { chk: ["24/3", 8] }),
  mc("Trong phép tính 35 : 5 = 7, số 5 được gọi là:", ["Số chia", "Số bị chia", "Thương", "Thừa số"], 0, "35 là số bị chia, 5 là SỐ CHIA, 7 là thương.", "Câu 1 đề thi · tên gọi", { g: "tinhtao" }),
  mc("Trong phép nhân 4 × 6 = 24, số 4 và số 6 được gọi là:", ["Thừa số", "Số bị chia", "Thương", "Số hạng"], 0, "4 và 6 là THỪA SỐ, 24 là tích.", "Câu 1 đề thi · tên gọi", { g: "tinhtao" }),
  mc("Bài toán: «Tủ sách có 3 chục quyển truyện, các bạn mang thêm 15 quyển.» Phép tính đúng để tìm số quyển là:", ["30 + 15", "30 − 15", "3 + 15", "30 × 15"], 0, "3 chục = 30; «mang thêm» = cộng: 30 + 15 = 45.", "Câu 11 đề thi · chọn phép tính", { chk: ["30+15", 45] })
];
const C6 = [
  P("An có 3 chục viên bi. An cho Bình 8 viên rồi mua thêm 15 viên. Hỏi An có bao nhiêu viên bi? (gõ số)", ["37", "37 viên", "37 viên bi"], "3 chục = 30. 30 − 8 = 22; 22 + 15 = 37 (viên).", { chk: ["30-8+15", 37], g: "thongminh" }),
  P("Có 3 đĩa, mỗi đĩa 6 quả cam. Mẹ lấy đi 5 quả. Hỏi còn bao nhiêu quả cam? (gõ số)", ["13", "13 quả", "13 quả cam"], "3 × 6 = 18 quả; 18 − 5 = 13 (quả).", { chk: ["3*6-5", 13], g: "thongminh" }),
  P("Cô chia 20 quyển vở đều cho 4 bạn. Mỗi bạn lại mua thêm 3 quyển. Hỏi mỗi bạn có bao nhiêu quyển vở? (gõ số)", ["8", "8 quyển", "8 quyển vở"], "20 : 4 = 5 quyển; 5 + 3 = 8 (quyển).", { chk: ["20/4+3", 8], g: "thongminh" }),
  P("Hoa có 2 chục nhãn vở. Nam có nhiều hơn Hoa 9 nhãn vở. Hỏi cả hai bạn có bao nhiêu nhãn vở? (gõ số)", ["49", "49 nhãn vở", "49 nhãn"], "2 chục = 20. Nam có 20 + 9 = 29 cái. Cả hai: 20 + 29 = 49 (nhãn vở).", { chk: ["20+(20+9)", 49], g: "thongminh" })
];
const CH6 = chang({ id: "c6", name: "Chợ Hoàng Gia", short: "Chặng 6 · Toán đố & khuyến mại", date: "Nhắm lỗi câu 12 (khuyến mại) + câu 11 (bài giải)", color: "#ff8a5b", icon: "gem",
  blurb: "Bài toán mua hàng có giảm giá (tính GIÁ MỚI trước!), bài giải một bước với «chục», tên gọi phép tính, và bài hai–ba bước. Chốt hạ đúng chỗ Bool bị trừ ở câu 12.",
  secs: [["Khuyến mại: mua nhiều nhất mấy cái?", A6, true], ["Bài giải một bước & tên gọi", B6, true], ["Bài toán nhiều bước", C6, true]] });

// ======================= CHẶNG 7 · THI THỬ LẦN 2 (ĐỀ MỚI, KHUÔN ĐỀ THẬT) =======================
const CAL9 = calSvg([[2022, 9, false], [2022, 10, true]]);
const T7 = "Thi thử lần 2 (đề mới, khuôn đề giữa kì)";
const A7 = [
  mc("Câu 1: Trong phép tính 36 : 4 = 9, số 4 được gọi là:", ["Số bị chia", "Thừa số", "Số chia", "Thương"], 2, "36 : 4 = 9 → 36 là số bị chia, 4 là SỐ CHIA, 9 là thương.", T7),
  mc("Câu 2: Số tròn chục liền sau số bé nhất có hai chữ số là:", ["10", "11", "20", "100"], 2, "Số bé nhất có hai chữ số là 10. Số tròn chục liền SAU 10 là 20.", T7),
  mc("Câu 3: Cần điền vào cả hai ô trống một số nào?\n□ + 36 = 36 − □", ["0", "1", "6", "36"], 0, "Chỉ số 0: 0 + 36 = 36 và 36 − 0 = 36.", T7, { g: "thongminh" }),
  mc("Câu 4: Bây giờ là 3 giờ chiều. Sau đó 2 giờ Lan đến công viên chơi. Lan chơi trong 2 giờ rồi về nhà. Hỏi Lan về nhà lúc mấy giờ?", ["7 giờ", "17 giờ", "19 giờ", "6 giờ chiều"], 2, "3 giờ chiều + 2 giờ = 5 giờ chiều; + 2 giờ nữa = 7 giờ chiều = 19 giờ.", T7, { svg: clockSvg(3, 0), h24: 19, chk: ["3+2+2+12", 19] })
];
const B7 = [
  fill("Câu 5a: Rô-bốt hái dưa vào sọt có số bằng kết quả phép tính trên quả. Sọt B (số 9) có mấy quả dưa? (gõ số)", "4", "Quả có kết quả 9: 5+4, 17−8, 14−5, 6+3 → 4 quả.", T7, { svg: mnew, melon: Object.assign({ ask: "B" }, MELON_NEW), g: "tinhmat" }),
  fill("Câu 5b: Sọt nào có ÍT dưa nhất? (gõ tên sọt)", ["C", "sọt C"], "Sọt C (số 11) chỉ có 1 quả: 5+6.", T7, { svg: mnew, melon: Object.assign({ ask: "min" }, MELON_NEW), g: "tinhmat" }),
  fill("Câu 5c: Sọt nào và sọt nào có số dưa BẰNG NHAU? (gõ dạng «A và D»)", ["A và D", "D và A", "A, D", "D, A"], "Sọt A (số 7): 12−5, 3+4, 9−2 = 3 quả. Sọt D (số 14): 9+5, 20−6, 7+7 = 3 quả → A và D bằng nhau.", T7, { svg: mnew, melon: Object.assign({ ask: "eq" }, MELON_NEW), g: "tinhmat" }),
  fill("Câu 6: Viết phép nhân thích hợp. Có 5 vỉ trứng, mỗi vỉ 4 quả.", ["4 × 5 = 20", "5 × 4 = 20", "4*5=20", "5*4=20"], "Mỗi vỉ 4 quả, 5 vỉ: 4 × 5 = 20 (quả).", T7, { svg: groupsSvg(5, 4, "🥚", "vỉ"), g: "tinhmat" }),
  fill("Câu 7: Đặt tính rồi tính: 46 + 23 = ?", "69", "6 + 3 = 9, 4 + 2 = 6 → 69.", T7, { chk: ["46+23", 69] }),
  fill("Câu 7: Đặt tính rồi tính: 95 − 31 = ?", "64", "5 − 1 = 4, 9 − 3 = 6 → 64.", T7, { chk: ["95-31", 64] })
];
const C7 = [
  fill("Câu 8a: Ngày 2 tháng 9 là thứ Sáu. Hỏi thứ Sáu TUẦN SAU là ngày nào? (gõ dạng «9 tháng 9»)", DATES(9, 9), "2 + 7 = 9 → 9 tháng 9.", T7, { svg: CAL9, vplus: [[2022, 9, 2], 7, [9, 9]], g: "tinhmat" }),
  fill("Câu 8b: Ngày 29 tháng 9 là thứ Năm. Hỏi thứ Năm TUẦN SAU là ngày nào? (nhìn cả hai tờ lịch, gõ dạng «6 tháng 10»)", DATES(6, 10), "29 + 7 = 36; tháng 9 chỉ có 30 ngày → 36 − 30 = 6 → 6 tháng 10.", T7, { svg: CAL9, vplus: [[2022, 9, 29], 7, [6, 10]], g: "thongminh" }),
  ds("Câu 9a: Đường đi của ốc sên 3 (M, N, P) đi qua ba điểm thẳng hàng.", true, "M, N, P cùng trên một đường thẳng → ĐÚNG.", T7, { svg: vsnail, colq: ["snail", "M", "N", "P", true] }),
  fill("Câu 9b: Đường gấp khúc ABC có AB = 6 cm, BC = 8 cm. Tính độ dài đường gấp khúc. (nhớ đơn vị)", ["14 cm", "14cm", "6 + 8 = 14 cm", "6+8=14cm"], "6 + 8 = 14 cm.", T7, { svg: brokenSvg([[20, 70], [100, 25], [220, 75]], [{ t: "6 cm" }, { t: "8 cm", dy: 18 }], ["A", "B", "C"]), unit: true, g: "canthan", chk: ["6+8", 14] }),
  fill("Câu 10a: Hình vẽ có … đoạn thẳng. (gõ số)", "5", "AB, BC, CD, DA và đường chéo AC → 5 đoạn thẳng.", T7, { svg: figSvg("f3"), fig: ["f3", "seg"], g: "tinhmat" }),
  fill("Câu 10b: Hình vẽ có … hình tam giác. (gõ số)", "2", "ABC và ACD → 2 tam giác.", T7, { svg: figSvg("f3"), fig: ["f3", "tri"], g: "tinhmat" })
];
const D7 = [
  fill("Câu 11: Thư viện lớp có 4 chục quyển truyện. Các bạn mang thêm 17 quyển nữa. Hỏi thư viện có tất cả bao nhiêu quyển? (gõ số)", ["57", "57 quyển", "57 quyển truyện"], "4 chục = 40. 40 + 17 = 57 (quyển).", T7, { chk: ["40+17", 57] }),
  fill("Câu 12a: Giá một cục tẩy là 400 đồng. Mua từ 2 cục trở lên giảm 100 đồng mỗi cục. Mua 3 cục phải trả bao nhiêu tiền? (nhớ đơn vị)", ["900 đồng", "900đồng", "900 đ"], "Giá mới 400 − 100 = 300 đồng/cục. 3 × 300 = 900 đồng.", T7, { unit: true, g: "canthan", chk: ["3*(400-100)", 900] }),
  fill("Câu 12b: Với 1500 đồng, mua được nhiều nhất bao nhiêu cục tẩy (cùng chương trình giảm giá ở trên)? (gõ số)", "5", "Giá mới 300 đồng/cục. 1500 : 300 = 5 cục.", T7, { chk: ["Math.floor(1500/(400-100))", 5], g: "thongminh" })
];
const CH7 = chang({ id: "c7", name: "Vương Miện Giữa Kì", short: "Chặng 7 · Thi thử lần 2", date: "Một đề MỚI cùng khuôn đề giữa kì thật (12 câu)", color: "#ff2d6b", icon: "crown",
  blurb: "Chặng chốt: đề mới 12 câu y khuôn đề thật (trắc nghiệm → hình & phép tính → lịch & hình học → bài giải & khuyến mại). Làm xong đạt 9–10 điểm là Bool đã sửa được tất cả chỗ mất điểm.",
  secs: [["Phần trắc nghiệm (câu 1–4)", A7, true], ["Hình, phép nhân, đặt tính (câu 5–7)", B7, true], ["Lịch và hình học (câu 8–10)", C7, true], ["Bài giải & khuyến mại (câu 11–12)", D7, true]] });

const CHANGS = [CH1, CH2, CH3, CH4, CH5, CH6, CH7];

// ---------- phân tích bài thi (hiện ở trang chủ) ----------
const REPORT = [
  ["Câu 4 · giờ chiều", "−0,5", "chọn «7 giờ», đúng phải là 19 giờ (7 giờ chiều)"],
  ["Câu 8 · lịch", "−1", "cả 3 ý sai: tháng 5 lùi là tháng 4 (không phải 3); đi ngược «tuần sau»; 1/6 là thứ Tư"],
  ["Câu 9 · ốc sên", "−0,25", "ghi S cho «M, N, P thẳng hàng» — thật ra ĐÚNG"],
  ["Câu 10 · hình", "−0,5", "đếm đúng 8 đoạn, 3 tứ giác; mất ở ý «ba điểm thẳng hàng»: viết «D, E, C» rồi gạch dấu phẩy → «DEC» liền, không hiểu là 3 điểm"],
  ["Câu 12 · khuyến mại", "−0,5", "lấy 1000 : 500 = 2, quên tính giá sau giảm (300 đồng) → đúng là 3 viên"]
];

// ---------- bộ dựng chặng ----------
function chang(o) {
  const items = [], sections = [];
  o.secs.forEach(([name, list, nw]) => { const a = items.length; list.forEach(it => { it.isNew = !!nw; items.push(it); }); sections.push([name, a, items.length]); });
  items.forEach(it => { if (it.ref) it.ref = it.ref.replace(/ · Bool.*$/, ""); });   // không lộ «Bool sai» trước khi trả lời (đã có trong lời giải)
  items.forEach((it, i) => { it.n = i + 1; it.id = o.id + "-" + (i + 1); });
  return Object.assign({}, o, { items, sections });
}
