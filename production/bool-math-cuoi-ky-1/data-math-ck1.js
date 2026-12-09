// DỮ LIỆU GAME "Vương Miện Cuối Kì — Toán" (Bool, lớp 2CI3). Tách khỏi khung trang (index.html).
// NGUỒN: Toán_Đề 1.pdf (đề ôn cuối HK1 26-27 của trường) — raw/bool/2026-12-10-math-cuoi-ky-1-de1-drive-snapshot.md. Đề 2, Đề 3 và các câu luyện bẫy do vault soạn.
// 8 chặng ≤20 câu: c1-c2 = Đề 1 thật · c3-c4 = luyện bẫy (đề mới) · c5-c6 = Đề 2 · c7-c8 = Đề 3. EXAMS là NGUỒN DUY NHẤT cho cả game lẫn bản in PDF (tools/make-pdf.js).
// Thuộc tính kiểm máy (tools/check-data.js): chk, pairs, fig, colset, dowq, nd, vplus, insmin.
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

// ---------- hình mới cho đề cuối kì ----------
// côn trùng: list [[emoji, tên, số lượng]] — rải đều, cố định (không ngẫu nhiên)
function insectSvg(list) {
  const all = []; list.forEach(([e, , n]) => { for (let i = 0; i < n; i++) all.push(e); });
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
  const cols = 6, rows = Math.ceil(all.length / cols); let s = `<rect x="2" y="2" width="296" height="${rows * 44 + 12}" rx="14" fill="#eaf7ff" stroke="#6ec6ff" stroke-width="2"/>`;
  all.forEach((e, i) => { s += `<text x="${28 + (i % cols) * 48 + (rnd() * 8 - 4)}" y="${40 + Math.floor(i / cols) * 44 + (rnd() * 6 - 3)}" font-size="30" text-anchor="middle">${e}</text>`; });
  return SV(300, rows * 44 + 16, s);
}
// ba đường đi A→B (chú nhím): paths = [[độ dài các đoạn]...], đường 1 ở trên cùng
function trailSvg(paths) {
  const W = 330, ax = 24, bx = 306, base = 150; let s = `<path d="M${ax} ${base} L${bx} ${base}" stroke="#7a5a2a" stroke-width="3"/>` + tx(ax - 6, base + 18, "A", 14) + tx(bx + 6, base + 18, "B", 14);
  paths.forEach((lens, pi) => {
    const k = lens.length, top = 30 + pi * 34, pts = [[ax, base]];
    for (let i = 1; i < k; i++) { const x = ax + (bx - ax) * i / k, y = top + (i % 2 ? 0 : 14); pts.push([x, y]); }
    pts.push([bx, base]);
    if (k === 1) { s += tx((ax + bx) / 2, base - 8, lens[0] + " cm", 12, "#7a2a00") + `<text x="${(ax + bx) / 2 - 40}" y="${base - 12}" font-size="20">🦔</text>` + tx((ax + bx) / 2 + 36, base - 22, "(" + (pi + 1) + ")", 13); return; }
    s += `<polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="#2f7a24" stroke-width="3.5" stroke-linejoin="round"/>`;
    for (let i = 0; i < k; i++) { const a = pts[i], b = pts[i + 1]; s += tx((a[0] + b[0]) / 2 + (i < k / 2 ? -8 : 8), (a[1] + b[1]) / 2 - 7, lens[i] + " cm", 11, "#7a2a00"); }
    s += `<text x="${pts[1][0] - 10}" y="${pts[1][1] - 12}" font-size="18">🦔</text>` + tx(pts[1][0] + 14, pts[1][1] - 16, "(" + (pi + 1) + ")", 13);
  });
  return SV(W, base + 28, s);
}
// biểu đồ tranh: rows = số túi mỗi kho; mỗi túi = perBag quả
function sacksSvg(rows, perBag) {
  let s = "";
  rows.forEach((n, r) => {
    const y = 6 + r * 54; s += `<rect x="2" y="${y}" width="326" height="50" fill="${r % 2 ? "#fff" : "#fff7e6"}" stroke="#bbb"/>` + tx(50, y + 31, "Kho số " + (r + 1), 14, "#222", "middle");
    for (let i = 0; i < n; i++) { const x = 104 + i * 30; s += `<path d="M${x + 4} ${y + 18} q-4 24 0 28 h20 q4 -4 0 -28 z" fill="#f0b45a" stroke="#8a5a10" stroke-width="2"/><path d="M${x + 8} ${y + 18} l-2 -6 h16 l-2 6" fill="#c98a2a" stroke="#8a5a10" stroke-width="1.5"/>`; }
  });
  s += tx(165, 6 + rows.length * 54 + 16, "Mỗi túi = " + perBag + " quả", 12, "#7a2a00");
  return SV(330, 6 + rows.length * 54 + 24, s);
}
// ---------- hình đếm: toạ độ để MÁY đếm lại ----------
const FIGS = {
  f0: { P: { A: [130, 10], B: [10, 112], C: [140, 112], D: [290, 112], E: [210, 61] }, L: [["A", "B"], ["A", "E", "D"], ["B", "C", "D"], ["A", "C"], ["C", "E"]] },
  f6: { P: { A: [150, 10], B: [30, 112], C: [120, 112], D: [270, 112], E: [90, 61] }, L: [["A", "E", "B"], ["B", "C", "D"], ["A", "C"], ["A", "D"], ["E", "C"]] },
  f7: { P: { M: [170, 10], P: [290, 112], N: [160, 112], Q: [10, 112], R: [90, 61] }, L: [["M", "P"], ["M", "R", "Q"], ["P", "N", "Q"], ["M", "N"], ["N", "R"]] },
  f8: { P: { H: [150, 10], K: [20, 112], L: [90, 112], M: [160, 112], N: [250, 112] }, L: [["H", "K"], ["H", "L"], ["H", "M"], ["H", "N"], ["K", "L", "M", "N"]] }
};
function figSvg(id) {
  const F = FIGS[id], pts = F.P, ks = Object.keys(pts); let s = "";
  const cx = ks.reduce((a, k) => a + pts[k][0], 0) / ks.length, cy = ks.reduce((a, k) => a + pts[k][1], 0) / ks.length;
  F.L.forEach(ch => { s += `<polyline points="${ch.map(p => pts[p].join(",")).join(" ")}" fill="none" stroke="#222" stroke-width="2.6" stroke-linejoin="round"/>`; });
  ks.forEach(k => { const [x, y] = pts[k], dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) || 1; s += `<circle cx="${x}" cy="${y}" r="3.5" fill="#222"/>` + tx(x + dx / d * 15, y + dy / d * 15 + 5, k, 14); });
  return SV(340, 150, `<g transform="translate(24,10)">${s}</g>`);
}
const INS2 = [["🐞", "bọ rùa", 5], ["🐝", "ong", 3], ["🦋", "bướm", 4], ["🐜", "kiến", 2]];
const INS3 = [["🐞", "bọ rùa", 3], ["🐝", "ong", 6], ["🦋", "bướm", 2], ["🐜", "kiến", 4]];
const DATES = (d, m) => [`${d} tháng ${m}`, `ngày ${d} tháng ${m}`, `${d}/${m}`, `ngày ${d}/${m}`];
const perm3 = s => { const a = s.split(""), r = []; a.forEach((x, i) => a.forEach((y, j) => a.forEach((z, k) => { if (i !== j && j !== k && i !== k) r.push(x + ", " + y + ", " + z); }))); return r; };
const fp = p => String(p).replace(".", ",");
const UNITS = (n, u) => [n + " " + u, n + u];

// =====================================================================
//  BA ĐỀ — nguồn duy nhất cho CẢ game lẫn bản in PDF (tools/make-pdf.js đọc EXAMS).
//  q.k: mc | parts (ô điền) | ds (Đ/S) | calc (đặt tính) | work (bài giải)
//  Đề 1 = đề trường (Toán_Đề 1.pdf, 4 trang); Đề 2, Đề 3 = đề tự soạn cùng khuôn (12 câu, 10 điểm).
// =====================================================================
const CAL_D1 = calSvg([[2024, 12, false]]), CAL_D2 = calSvg([[2025, 12, false]]), CAL_D3 = calSvg([[2026, 12, false]]);
const trail1 = trailSvg([[6, 2, 3, 2, 1, 4], [9, 6], [14]]), trail2 = trailSvg([[4, 3, 2, 5], [7, 5], [11]]), trail3 = trailSvg([[3, 2, 4, 5], [9, 6], [12]]);
const sacks1 = sacksSvg([6, 7, 5], 10), sacksD2 = sacksSvg([4, 6, 3], 10), sacks3 = sacksSvg([5, 3, 7], 10);
const EXAMS = [
  { id: "d1", short: "Đề 1", title: "ĐỀ SỐ 1 (đề của trường)", note: "Nguồn: Toán_Đề 1.pdf (Trường Tiểu học Nguyễn Siêu, đề ôn cuối HK1 26-27). Hình côn trùng/nhím/túi cam vẽ lại, số đo đọc từ hình.", qs: [
    { no: 1, pts: 0.5, k: "mc", stem: "Số lẻ nhỏ nhất có hai chữ số là:", o: ["10", "11", "9", "99"], c: 1, why: "Số có hai chữ số nhỏ nhất là 10 nhưng 10 là số CHẴN. Số lẻ kế tiếp là 11. (9 chỉ có một chữ số, 99 là số lẻ LỚN nhất.)" },
    { no: 2, pts: 0.5, k: "mc", stem: "Trong phép tính: 9 = 16 − 7, số 9 được gọi là:", o: ["Số bị trừ", "Số trừ", "Hiệu", "Số hạng"], c: 2, why: "16 − 7 = 9: 16 là số bị trừ, 7 là số trừ, 9 là HIỆU." },
    { no: 3, pts: 0.5, k: "mc", stem: "Có 10 miếng bìa ghi 10 chữ số: 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, cứ ghép 2 miếng bìa với nhau em được một số có hai chữ số. Hỏi có thể ghép được nhiều nhất bao nhiêu số có hai chữ số mà tổng hai chữ số của số đó là 9?", o: ["9 số", "10 số", "15 số", "8 số"], c: 0, why: "Cặp chữ số khác nhau có tổng 9: 0+9, 1+8, 2+7, 3+6, 4+5. Cặp (0,9) chỉ ghép được 90 (09 không phải số có hai chữ số); 4 cặp còn lại mỗi cặp ghép 2 số: 18,81, 27,72, 36,63, 45,54. Tổng 1 + 8 = 9 số.", x: { pairs: [9, 9], g: "thongminh" } },
    { no: 4, pts: 0.5, k: "mc", stem: "Mẹ đưa cho Nga 2 tờ tiền 500 đồng. Nga dùng số tiền đó để mua 3 chiếc kẹp tóc nhỏ, mỗi chiếc kẹp tóc có giá là 200 đồng. Vậy người bán hàng cần trả lại cho Nga:", o: ["1 tờ tiền 400 đồng", "1 tờ 300 đồng và 1 tờ 100 đồng", "3 tờ 200 đồng", "2 tờ tiền 200 đồng"], c: 3, why: "Có 2 × 500 = 1000 đồng. Kẹp tóc 3 × 200 = 600 đồng. Trả lại 1000 − 600 = 400 đồng = 2 tờ 200 đồng. (Không có tờ 400 đồng, tờ 300 đồng; 3 tờ 200 là 600 đồng.)", x: { chk: ["2*500-3*200", 400], g: "thongminh" } },
    { no: 5, pts: 0.5, k: "mc", stem: "Xem tờ lịch bên và cho biết: Ngày đầu tiên của năm 2025 là thứ mấy?", o: ["Thứ Tư", "Thứ Ba", "Thứ Hai", "Thứ Năm"], c: 0, svg: CAL_D1, why: "Tờ lịch tháng 12/2024: 31 tháng 12 là Thứ Ba. Ngày kế tiếp (1 tháng 1 năm 2025) là THỨ TƯ.", x: { dowq: [2025, 1, 1, "Thứ Tư"], g: "tinhmat" } },
    { no: 6, pts: 0.5, k: "parts", stem: "Hình bên có:", svg: figSvg("f0"), parts: [
      { lab: "___ hình tam giác", a: "5", why: "Tam giác: ABC, ACD, ACE, CDE và ABD (cạnh BD gồm B, C, D) → 5 hình.", x: { fig: ["f0", "tri"], g: "tinhmat" } },
      { lab: "Bộ 3 điểm thẳng hàng có điểm B: ___", a: "B, C, D", acc: perm3("BCD"), why: "B, C, D cùng nằm trên một đường thẳng (đáy). Viết cách nhau bằng dấu phẩy.", x: { sep: true, colset: ["f0", "BCD"], g: "tinhmat" } },
      { lab: "Bộ 3 điểm thẳng hàng có điểm E: ___", a: "A, E, D", acc: perm3("AED"), why: "A, E, D cùng nằm trên một đường thẳng (cạnh AD). Viết cách nhau bằng dấu phẩy.", x: { sep: true, colset: ["f0", "AED"], g: "tinhmat" } }] },
    { no: 7, pts: 0.5, k: "parts", stem: "Trong hình bên có … loại côn trùng. (hình vẽ lại: bọ rùa, ong, bọ cánh cứng, châu chấu)", svg: insectSvg([["🐞", "bọ rùa", 4], ["🐝", "ong", 4], ["🪲", "bọ cánh cứng", 3], ["🦗", "châu chấu", 3]]), parts: [
      { lab: "Có ___ loại côn trùng.", a: "4", why: "Trong hình đề thật có 4 loại: bọ rùa, ong, chuồn chuồn, châu chấu (hình ở đây dùng bọ cánh cứng thay chuồn chuồn, vẫn là 4 loại). (Hình ở đây vẽ lại; phần «loại ít nhất» vault chưa đọc chắc nên không đưa vào.)", x: { g: "tinhmat" } }] },
    { no: 8, pts: 1.5, k: "calc", stem: "Đặt tính rồi tính:", parts: [{ e: "58 + 15", a: 73 }, { e: "82 - 77", a: 5 }, { e: "91 - 56", a: 35 }] },
    { no: 9, pts: 1.5, k: "parts", stem: "a) Điền vào chỗ chấm cho thích hợp (0,5đ): Vào thứ Ba hằng tuần, Linh tham gia học đàn từ 6 giờ tối đến 20 giờ. Hỏi Linh dành bao nhiêu giờ để học đàn?\nb) Tính (1đ)", parts: [
      { lab: "Linh dành ___ giờ để học đàn.", a: "2", acc: ["2", "2 giờ"], why: "6 giờ tối = 18 giờ. Từ 18 giờ đến 20 giờ là 2 giờ. (Đề cố ý lẫn «giờ tối» với «20 giờ»: đổi hết sang một cách gọi trước khi trừ.)", x: { chk: ["20-(6+12)", 2], g: "thongminh" } },
      { lab: "63 cm − 15 cm = ___", a: "48 cm", acc: UNITS(48, "cm"), why: "63 − 15 = 48. Nhớ ghi cm (thiếu đơn vị bị trừ 0,5đ).", x: { unit: true, chk: ["63-15", 48], g: "canthan" } },
      { lab: "29 cm + 62 cm = ___", a: "91 cm", acc: UNITS(91, "cm"), why: "29 + 62 = 91. Nhớ ghi cm.", x: { unit: true, chk: ["29+62", 91], g: "canthan" } }] },
    { no: 10, pts: 1, k: "work", stem: "Trong kì thi Olympic Toán học quốc tế TIMO (vòng loại) vừa qua, An và Hùng cùng tham gia. Kết quả thi của An là 97 điểm và cao hơn số điểm của Hùng là 8 điểm. Hỏi Hùng đạt được bao nhiêu điểm?", a: "89 điểm", acc: UNITS(89, "điểm"), why: "An cao hơn Hùng 8 điểm → Hùng ÍT hơn: 97 − 8 = 89 (điểm). Đáp số: 89 điểm.", unit: true, chk: ["97-8", 89], x: { g: "thongminh" } },
    { no: 11, pts: 1, k: "ds", stem: "Quan sát hình vẽ và ghi Đ hoặc S: (đường đi từ A đến B của 3 chú nhím; số đo vault đọc từ hình đề)", svg: trail1, parts: [
      { lab: "Chú nhím số (1) đi đoạn đường dài nhất.", ok: true, why: "(1): 6 + 2 + 3 + 2 + 1 + 4 = 18 cm. (2): 9 + 6 = 15 cm. (3): 14 cm. 18 lớn nhất → ĐÚNG.", x: { chk: ["(6+2+3+2+1+4)>(9+6)&&(6+2+3+2+1+4)>14", true] } },
      { lab: "Đường đi của chú nhím số (2) và chú nhím số (3) dài bằng nhau.", ok: false, why: "(2) = 9 + 6 = 15 cm, (3) = 14 cm. 15 ≠ 14 → SAI.", x: { chk: ["(9+6)===14", false] } }] },
    { no: 12, pts: 1.5, k: "parts", stem: "Dưới đây là số quả cam mà cửa hàng nhập về và chứa vào các kho. Biết mỗi túi biểu thị 10 quả cam. Quan sát biểu đồ tranh dưới đây và điền số vào chỗ chấm cho thích hợp:", svg: sacks1, parts: [
      { lab: "a) Kho số 1 chứa nhiều hơn kho số 3 ___ quả", a: "10", acc: ["10", "10 quả"], why: "Kho 1: 6 túi = 60 quả; kho 3: 5 túi = 50 quả. 60 − 50 = 10 quả.", x: { chk: ["6*10-5*10", 10], g: "tinhmat" } },
      { lab: "a) … và ít hơn kho số 2 ___ quả.", a: "10", acc: ["10", "10 quả"], why: "Kho 2: 7 túi = 70 quả. 70 − 60 = 10 quả.", x: { chk: ["7*10-6*10", 10], g: "tinhmat" } },
      { lab: "b) Kho số 2 cần cho kho số 1 ___ quả để hai kho chứa được số cam như nhau.", a: "5", acc: ["5", "5 quả"], why: "Hai kho hơn kém nhau 70 − 60 = 10 quả. Cho đi một nửa chênh lệch: 10 : 2 = 5 quả → mỗi kho 65 quả.", x: { chk: ["(70-60)/2", 5], g: "thongminh" } },
      { lab: "c) Nếu mỗi túi bớt đi 1 quả thì số quả cam ở kho thứ 3 là ___ quả.", a: "45", acc: ["45", "45 quả"], why: "Mỗi túi còn 10 − 1 = 9 quả. Kho 3 có 5 túi: 5 × 9 = 45 quả.", x: { chk: ["5*(10-1)", 45], g: "thongminh" } }] }
  ] },
  { id: "d2", short: "Đề 2", title: "ĐỀ SỐ 2 (đề tự soạn, cùng khuôn đề 1)", note: "Đề tự soạn: đổi số liệu, giữ nguyên các «bẫy» của đề 1. Mọi đáp án được máy tính lại.", qs: [
    { no: 1, pts: 0.5, k: "mc", stem: "Số chẵn lớn nhất có hai chữ số là:", o: ["100", "99", "98", "90"], c: 2, why: "Lớn nhất có hai chữ số là 99 nhưng 99 là số LẺ; số chẵn liền trước là 98. (100 có ba chữ số.)" },
    { no: 2, pts: 0.5, k: "mc", stem: "Trong phép tính: 15 = 23 − 8, số 8 được gọi là:", o: ["Số bị trừ", "Hiệu", "Số hạng", "Số trừ"], c: 3, why: "23 − 8 = 15: 23 là số bị trừ, 8 là SỐ TRỪ, 15 là hiệu." },
    { no: 3, pts: 0.5, k: "mc", stem: "Có 10 miếng bìa ghi 10 chữ số: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. Cứ ghép 2 miếng bìa với nhau em được một số có hai chữ số. Hỏi có thể ghép được nhiều nhất bao nhiêu số có hai chữ số mà tổng hai chữ số của số đó là 10?", o: ["5 số", "9 số", "10 số", "8 số"], c: 3, why: "Cặp khác nhau có tổng 10: 1+9, 2+8, 3+7, 4+6 (5+5 cần hai miếng số 5, không có). Mỗi cặp ghép 2 số: 19,91, 28,82, 37,73, 46,64 → 8 số.", x: { pairs: [10, 8], g: "thongminh" } },
    { no: 4, pts: 0.5, k: "mc", stem: "Mẹ đưa cho Nam 2 tờ tiền 500 đồng. Nam dùng số tiền đó để mua 3 quyển vở, mỗi quyển vở có giá 300 đồng. Vậy người bán hàng cần trả lại cho Nam:", o: ["1 tờ 200 đồng", "1 tờ 500 đồng", "2 tờ 100 đồng", "1 tờ 100 đồng"], c: 3, why: "Có 2 × 500 = 1000 đồng. Vở 3 × 300 = 900 đồng. Trả lại 1000 − 900 = 100 đồng = 1 tờ 100 đồng.", x: { chk: ["2*500-3*300", 100], g: "thongminh" } },
    { no: 5, pts: 0.5, k: "mc", stem: "Xem tờ lịch bên và cho biết: Ngày đầu tiên của năm 2026 là thứ mấy?", o: ["Thứ Tư", "Thứ Sáu", "Thứ Năm", "Thứ Bảy"], c: 2, svg: CAL_D2, why: "Tờ lịch tháng 12/2025: 31 tháng 12 là Thứ Tư. Ngày kế tiếp (1 tháng 1 năm 2026) là THỨ NĂM.", x: { dowq: [2026, 1, 1, "Thứ Năm"], g: "tinhmat" } },
    { no: 6, pts: 0.5, k: "parts", stem: "Hình bên có:", svg: figSvg("f6"), parts: [
      { lab: "___ hình tam giác", a: "5", why: "Tam giác: ABC, ABD, ACD, AEC, EBC → 5 hình.", x: { fig: ["f6", "tri"], g: "tinhmat" } },
      { lab: "Bộ 3 điểm thẳng hàng có điểm A: ___", a: "A, E, B", acc: perm3("AEB"), why: "A, E, B cùng nằm trên cạnh AB. Viết cách nhau bằng dấu phẩy.", x: { sep: true, colset: ["f6", "AEB"], g: "tinhmat" } },
      { lab: "Bộ 3 điểm thẳng hàng có điểm D: ___", a: "B, C, D", acc: perm3("BCD"), why: "B, C, D cùng nằm trên đáy BD. Viết cách nhau bằng dấu phẩy.", x: { sep: true, colset: ["f6", "BCD"], g: "tinhmat" } }] },
    { no: 7, pts: 0.5, k: "parts", stem: "Quan sát hình bên:", svg: insectSvg(INS2), parts: [
      { lab: "Trong hình có ___ loại côn trùng.", a: "4", why: "Bọ rùa 🐞, ong 🐝, bướm 🦋, kiến 🐜 → 4 loại.", x: { g: "tinhmat" } },
      { lab: "Loại côn trùng có ít nhất là: ___", a: "kiến", acc: ["kiến", "con kiến", "kien", "🐜"], why: "Đếm: bọ rùa 5, ong 3, bướm 4, kiến 2 → ít nhất là KIẾN.", x: { insmin: INS2, g: "tinhmat" } }] },
    { no: 8, pts: 1.5, k: "calc", stem: "Đặt tính rồi tính:", parts: [{ e: "47 + 36", a: 83 }, { e: "91 - 58", a: 33 }, { e: "83 - 69", a: 14 }] },
    { no: 9, pts: 1.5, k: "parts", stem: "a) Điền vào chỗ chấm cho thích hợp (0,5đ): Vào thứ Bảy hằng tuần, Nam học vẽ từ 5 giờ chiều đến 20 giờ. Hỏi Nam dành bao nhiêu giờ để học vẽ?\nb) Tính (1đ)", parts: [
      { lab: "Nam dành ___ giờ để học vẽ.", a: "3", acc: ["3", "3 giờ"], why: "5 giờ chiều = 17 giờ. Từ 17 giờ đến 20 giờ là 3 giờ.", x: { chk: ["20-(5+12)", 3], g: "thongminh" } },
      { lab: "72 cm − 18 cm = ___", a: "54 cm", acc: UNITS(54, "cm"), why: "72 − 18 = 54. Nhớ ghi cm.", x: { unit: true, chk: ["72-18", 54], g: "canthan" } },
      { lab: "38 cm + 47 cm = ___", a: "85 cm", acc: UNITS(85, "cm"), why: "38 + 47 = 85. Nhớ ghi cm.", x: { unit: true, chk: ["38+47", 85], g: "canthan" } }] },
    { no: 10, pts: 1, k: "work", stem: "Trong cuộc thi Toán trên mạng, Mai được 96 điểm và nhiều hơn Lan 9 điểm. Hỏi Lan được bao nhiêu điểm?", a: "87 điểm", acc: UNITS(87, "điểm"), why: "Mai NHIỀU hơn Lan 9 điểm → Lan ÍT hơn: 96 − 9 = 87 (điểm). Đáp số: 87 điểm.", unit: true, chk: ["96-9", 87], x: { g: "thongminh" } },
    { no: 11, pts: 1, k: "ds", stem: "Quan sát hình vẽ và ghi Đ hoặc S: (đường đi từ A đến B của 3 chú nhím)", svg: trail2, parts: [
      { lab: "Chú nhím số (1) đi đoạn đường dài nhất.", ok: true, why: "(1): 4 + 3 + 2 + 5 = 14 cm. (2): 7 + 5 = 12 cm. (3): 11 cm. 14 lớn nhất → ĐÚNG.", x: { chk: ["(4+3+2+5)>(7+5)&&(4+3+2+5)>11", true] } },
      { lab: "Đường đi của chú nhím số (2) và chú nhím số (3) dài bằng nhau.", ok: false, why: "(2) = 7 + 5 = 12 cm, (3) = 11 cm. 12 ≠ 11 → SAI.", x: { chk: ["(7+5)===11", false] } }] },
    { no: 12, pts: 1.5, k: "parts", stem: "Dưới đây là số quả bưởi mà cửa hàng nhập về và chứa vào các kho. Biết mỗi túi biểu thị 10 quả bưởi. Quan sát biểu đồ tranh dưới đây và điền số vào chỗ chấm cho thích hợp:", svg: sacksD2, parts: [
      { lab: "a) Kho số 2 chứa nhiều hơn kho số 3 ___ quả", a: "30", acc: ["30", "30 quả"], why: "Kho 2: 6 túi = 60 quả; kho 3: 3 túi = 30 quả. 60 − 30 = 30 quả.", x: { chk: ["6*10-3*10", 30], g: "tinhmat" } },
      { lab: "a) … và nhiều hơn kho số 1 ___ quả.", a: "20", acc: ["20", "20 quả"], why: "Kho 1: 4 túi = 40 quả. 60 − 40 = 20 quả.", x: { chk: ["6*10-4*10", 20], g: "tinhmat" } },
      { lab: "b) Kho số 3 cần thêm ___ quả để bằng kho số 1.", a: "10", acc: ["10", "10 quả"], why: "Kho 1 có 40 quả, kho 3 có 30 quả. 40 − 30 = 10 quả.", x: { chk: ["4*10-3*10", 10], g: "tinhmat" } },
      { lab: "c) Nếu mỗi túi bớt đi 2 quả thì số quả bưởi ở kho thứ 1 là ___ quả.", a: "32", acc: ["32", "32 quả"], why: "Mỗi túi còn 10 − 2 = 8 quả. Kho 1 có 4 túi: 4 × 8 = 32 quả.", x: { chk: ["4*(10-2)", 32], g: "thongminh" } }] }
  ] },
  { id: "d3", short: "Đề 3", title: "ĐỀ SỐ 3 (đề tự soạn, cùng khuôn đề 1)", note: "Đề tự soạn: đổi số liệu, giữ nguyên các «bẫy» của đề 1. Mọi đáp án được máy tính lại.", qs: [
    { no: 1, pts: 0.5, k: "mc", stem: "Số lẻ lớn nhất có hai chữ số khác nhau là:", o: ["99", "98", "97", "95"], c: 2, why: "99 có hai chữ số GIỐNG nhau; 98 là số chẵn. Số lẻ lớn nhất có hai chữ số khác nhau là 97." },
    { no: 2, pts: 0.5, k: "mc", stem: "Trong phép tính: 45 + 27 = 72, số 72 được gọi là:", o: ["Số hạng", "Hiệu", "Tổng", "Số bị trừ"], c: 2, why: "45 và 27 là số hạng, 72 là TỔNG." },
    { no: 3, pts: 0.5, k: "mc", stem: "Có 10 miếng bìa ghi 10 chữ số: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. Cứ ghép 2 miếng bìa với nhau em được một số có hai chữ số. Hỏi có thể ghép được nhiều nhất bao nhiêu số có hai chữ số mà tổng hai chữ số của số đó là 8?", o: ["6 số", "8 số", "9 số", "7 số"], c: 3, why: "Cặp khác nhau có tổng 8: 0+8 (chỉ được 80), 1+7 (17, 71), 2+6 (26, 62), 3+5 (35, 53); 4+4 không có (chỉ một miếng số 4). 1 + 2 + 2 + 2 = 7 số.", x: { pairs: [8, 7], g: "thongminh" } },
    { no: 4, pts: 0.5, k: "mc", stem: "Mẹ đưa cho Hà 1 tờ tiền 1000 đồng. Hà dùng số tiền đó để mua 2 hộp bút màu, mỗi hộp có giá 400 đồng. Vậy người bán hàng cần trả lại cho Hà:", o: ["1 tờ 500 đồng", "1 tờ 200 đồng và 1 tờ 100 đồng", "1 tờ 100 đồng", "1 tờ 200 đồng"], c: 3, why: "2 × 400 = 800 đồng. Trả lại 1000 − 800 = 200 đồng = 1 tờ 200 đồng. (200 + 100 = 300 đồng là thừa.)", x: { chk: ["1000-2*400", 200], g: "thongminh" } },
    { no: 5, pts: 0.5, k: "mc", stem: "Xem tờ lịch bên và cho biết: Ngày đầu tiên của năm 2027 là thứ mấy?", o: ["Thứ Sáu", "Thứ Năm", "Thứ Bảy", "Thứ Tư"], c: 0, svg: CAL_D3, why: "Tờ lịch tháng 12/2026: 31 tháng 12 là Thứ Năm. Ngày kế tiếp (1 tháng 1 năm 2027) là THỨ SÁU.", x: { dowq: [2027, 1, 1, "Thứ Sáu"], g: "tinhmat" } },
    { no: 6, pts: 0.5, k: "parts", stem: "Hình bên có:", svg: figSvg("f7"), parts: [
      { lab: "___ hình tam giác", a: "5", why: "Tam giác: MPN, MNQ, MNR, NRQ và MPQ (cạnh PQ gồm P, N, Q) → 5 hình.", x: { fig: ["f7", "tri"], g: "tinhmat" } },
      { lab: "Bộ 3 điểm thẳng hàng có điểm P: ___", a: "P, N, Q", acc: perm3("PNQ"), why: "P, N, Q cùng nằm trên đáy. Viết cách nhau bằng dấu phẩy.", x: { sep: true, colset: ["f7", "PNQ"], g: "tinhmat" } },
      { lab: "Bộ 3 điểm thẳng hàng có điểm R: ___", a: "M, R, Q", acc: perm3("MRQ"), why: "M, R, Q cùng nằm trên cạnh MQ. Viết cách nhau bằng dấu phẩy.", x: { sep: true, colset: ["f7", "MRQ"], g: "tinhmat" } }] },
    { no: 7, pts: 0.5, k: "parts", stem: "Quan sát hình bên:", svg: insectSvg(INS3), parts: [
      { lab: "Trong hình có ___ loại côn trùng.", a: "4", why: "Bọ rùa 🐞, ong 🐝, bướm 🦋, kiến 🐜 → 4 loại.", x: { g: "tinhmat" } },
      { lab: "Loại côn trùng có ít nhất là: ___", a: "bướm", acc: ["bướm", "con bướm", "buom", "🦋"], why: "Đếm: bọ rùa 3, ong 6, bướm 2, kiến 4 → ít nhất là BƯỚM.", x: { insmin: INS3, g: "tinhmat" } }] },
    { no: 8, pts: 1.5, k: "calc", stem: "Đặt tính rồi tính:", parts: [{ e: "38 + 45", a: 83 }, { e: "70 - 26", a: 44 }, { e: "62 - 58", a: 4 }] },
    { no: 9, pts: 1.5, k: "parts", stem: "a) Điền vào chỗ chấm cho thích hợp (0,5đ): Vào thứ Sáu hằng tuần, Hà học múa từ 3 giờ chiều đến 18 giờ. Hỏi Hà dành bao nhiêu giờ để học múa?\nb) Tính (1đ)", parts: [
      { lab: "Hà dành ___ giờ để học múa.", a: "3", acc: ["3", "3 giờ"], why: "3 giờ chiều = 15 giờ. Từ 15 giờ đến 18 giờ là 3 giờ.", x: { chk: ["18-(3+12)", 3], g: "thongminh" } },
      { lab: "81 cm − 36 cm = ___", a: "45 cm", acc: UNITS(45, "cm"), why: "81 − 36 = 45. Nhớ ghi cm.", x: { unit: true, chk: ["81-36", 45], g: "canthan" } },
      { lab: "27 cm + 56 cm = ___", a: "83 cm", acc: UNITS(83, "cm"), why: "27 + 56 = 83. Nhớ ghi cm.", x: { unit: true, chk: ["27+56", 83], g: "canthan" } }] },
    { no: 10, pts: 1, k: "work", stem: "Trong cuộc thi cờ vua của trường, Dũng được 78 điểm và ít hơn Huy 9 điểm. Hỏi Huy được bao nhiêu điểm?", a: "87 điểm", acc: UNITS(87, "điểm"), why: "Dũng ÍT hơn Huy 9 điểm → Huy NHIỀU hơn: 78 + 9 = 87 (điểm). Đáp số: 87 điểm.", unit: true, chk: ["78+9", 87], x: { g: "thongminh" } },
    { no: 11, pts: 1, k: "ds", stem: "Quan sát hình vẽ và ghi Đ hoặc S: (đường đi từ A đến B của 3 chú nhím)", svg: trail3, parts: [
      { lab: "Chú nhím số (3) đi đoạn đường ngắn nhất.", ok: true, why: "(1): 3 + 2 + 4 + 5 = 14 cm. (2): 9 + 6 = 15 cm. (3): 12 cm. 12 nhỏ nhất → ĐÚNG.", x: { chk: ["12<(3+2+4+5)&&12<(9+6)", true] } },
      { lab: "Đường đi của chú nhím số (1) và chú nhím số (2) dài bằng nhau.", ok: false, why: "(1) = 14 cm, (2) = 15 cm. 14 ≠ 15 → SAI.", x: { chk: ["(3+2+4+5)===(9+6)", false] } }] },
    { no: 12, pts: 1.5, k: "parts", stem: "Dưới đây là số cái kẹo mà cửa hàng nhập về và chứa vào các kho. Biết mỗi túi biểu thị 10 cái kẹo. Quan sát biểu đồ tranh dưới đây và điền số vào chỗ chấm cho thích hợp:", svg: sacks3, parts: [
      { lab: "a) Kho số 3 chứa nhiều hơn kho số 1 ___ cái", a: "20", acc: ["20", "20 cái"], why: "Kho 3: 7 túi = 70 cái; kho 1: 5 túi = 50 cái. 70 − 50 = 20 cái.", x: { chk: ["7*10-5*10", 20], g: "tinhmat" } },
      { lab: "a) … và nhiều hơn kho số 2 ___ cái.", a: "40", acc: ["40", "40 cái"], why: "Kho 2: 3 túi = 30 cái. 70 − 30 = 40 cái.", x: { chk: ["7*10-3*10", 40], g: "tinhmat" } },
      { lab: "b) Kho số 2 cần thêm ___ cái để bằng kho số 1.", a: "20", acc: ["20", "20 cái"], why: "Kho 1 có 50 cái, kho 2 có 30 cái. 50 − 30 = 20 cái.", x: { chk: ["5*10-3*10", 20], g: "tinhmat" } },
      { lab: "c) Nếu mỗi túi thêm 1 cái thì số cái kẹo ở kho thứ 2 là ___ cái.", a: "33", acc: ["33", "33 cái"], why: "Mỗi túi thành 10 + 1 = 11 cái. Kho 2 có 3 túi: 3 × 11 = 33 cái.", x: { chk: ["3*(10+1)", 33], g: "thongminh" } }] }
  ] }
];

// ---------- chuyển một đoạn câu của đề thành các câu hỏi của game ----------
function examItems(ex, from, to, isNew) {
  const out = [];
  ex.qs.filter(q => q.no >= from && q.no <= to).forEach(q => {
    const head = `Câu ${q.no} (${fp(q.pts)}đ). `, ref = ex.short + " · câu " + q.no, sv = q.svg ? { svg: q.svg } : {};
    if (q.k === "mc") out.push(mc(head + q.stem, q.o, q.c, q.why, ref, Object.assign({}, sv, q.x)));
    else if (q.k === "calc") q.parts.forEach(p => out.push(fill(head + "Đặt tính rồi tính: " + p.e.replace("-", "−") + " = ?", String(p.a), `${p.e.replace("-", "−")} = ${p.a}. Viết thẳng cột (hàng đơn vị thẳng hàng đơn vị), tính từ phải sang; nhớ «mượn» khi số bị trừ nhỏ hơn.`, ref, { chk: [p.e.replace(/ /g, ""), p.a] })));
    else if (q.k === "work") out.push(fill(head + q.stem, q.acc, q.why, ref, Object.assign({}, sv, { unit: q.unit, chk: q.chk }, q.x)));
    else if (q.k === "ds") q.parts.forEach(p => out.push(ds(head + q.stem + "\n" + p.lab, p.ok, p.why, ref, Object.assign({}, sv, p.x))));
    else q.parts.forEach((p, pi) => out.push(fill(head + (q.no === 9 && pi >= 1 ? "Tính (1đ)" : q.stem.replace(/\nb\) Tính \(1đ\)$/, "").replace(/^a\) .*?\(0,5đ\): /, "")) + "\n" + p.lab.replace("___", "…"), p.acc || p.a, p.why, ref, Object.assign({}, sv, p.x))));
  });
  out.forEach(it => { it.isNew = !!isNew; });
  return out;
}
const [E1, E2, E3] = EXAMS;
const T_TRAP = "Luyện bẫy";

// ======================= LUYỆN BẪY 1 · SỐ, TÊN GỌI PHÉP TÍNH, GHÉP BÌA, TIỀN, NHIỀU/ÍT HƠN =======================
const L1 = [
  mc("Số lẻ nhỏ nhất có hai chữ số là:", ["10", "13", "11", "9"], 2, "Hai chữ số nhỏ nhất là 10 (chẵn) → số lẻ kế tiếp là 11.", T_TRAP),
  mc("Số chẵn nhỏ nhất có hai chữ số là:", ["12", "10", "11", "20"], 1, "Nhỏ nhất có hai chữ số là 10, và 10 là số chẵn.", T_TRAP),
  mc("Số lẻ lớn nhất có hai chữ số là:", ["99", "97", "98", "101"], 0, "Lớn nhất có hai chữ số là 99, và 99 là số lẻ.", T_TRAP),
  mc("Số chẵn lớn nhất có hai chữ số khác nhau là:", ["98", "99", "96", "88"], 0, "99 và 88 có hai chữ số giống nhau; 98 là chẵn, khác chữ số.", T_TRAP),
  mc("Trong phép tính 35 − 15 = 20, số 15 được gọi là:", ["Hiệu", "Số bị trừ", "Số trừ", "Tổng"], 2, "35 là số bị trừ, 15 là số trừ, 20 là hiệu.", T_TRAP),
  mc("Trong phép tính 18 + 7 = 25, số 25 được gọi là:", ["Số hạng", "Tổng", "Hiệu", "Số trừ"], 1, "18 và 7 là số hạng; 25 là tổng.", T_TRAP),
  mc("Trong phép tính 40 − 12 = 28, số 28 được gọi là:", ["Số bị trừ", "Số trừ", "Số hạng", "Hiệu"], 3, "40 số bị trừ, 12 số trừ, 28 là hiệu.", T_TRAP),
  fill("Có 10 miếng bìa ghi các chữ số 0, 1, 2, …, 9. Ghép 2 miếng thành số có hai chữ số. Có nhiều nhất mấy số mà tổng hai chữ số là 7? (gõ số)", "7", "0+7 (chỉ 70), 1+6 (16, 61), 2+5 (25, 52), 3+4 (34, 43) → 1 + 2 + 2 + 2 = 7 số.", T_TRAP, { pairs: [7, 7], g: "thongminh" }),
  fill("Cùng 10 miếng bìa đó: có nhiều nhất mấy số có hai chữ số mà tổng hai chữ số là 9? (gõ số)", "9", "0+9 (chỉ 90), 1+8, 2+7, 3+6, 4+5 mỗi cặp ghép 2 số → 1 + 8 = 9 số.", T_TRAP, { pairs: [9, 9], g: "thongminh" }),
  fill("Cùng 10 miếng bìa đó: có nhiều nhất mấy số có hai chữ số mà tổng hai chữ số là 6? (gõ số)", "5", "0+6 (chỉ 60), 1+5 (15, 51), 2+4 (24, 42); 3+3 không được (chỉ có một miếng 3) → 1 + 2 + 2 = 5 số.", T_TRAP, { pairs: [6, 5], g: "thongminh" }),
  fill("Cùng 10 miếng bìa đó: có nhiều nhất mấy số có hai chữ số mà tổng hai chữ số là 11? (gõ số)", "8", "2+9, 3+8, 4+7, 5+6 mỗi cặp 2 số → 8 số (không có cặp với 0 hay 1 vì 11 − 1 = 10 không phải chữ số).", T_TRAP, { pairs: [11, 8], g: "thongminh" }),
  fill("Mẹ đưa 2 tờ 500 đồng. Mua 4 chiếc kẹo, mỗi chiếc 200 đồng. Người bán phải trả lại bao nhiêu tiền? (nhớ đơn vị)", UNITS(200, "đồng"), "2 × 500 = 1000 đồng; 4 × 200 = 800 đồng; 1000 − 800 = 200 đồng.", T_TRAP, { unit: true, chk: ["2*500-4*200", 200], g: "canthan" }),
  fill("Mẹ đưa 1 tờ 500 đồng. Nam mua 1 chiếc bánh 300 đồng. Nam được trả lại bao nhiêu tiền? (nhớ đơn vị)", UNITS(200, "đồng"), "500 − 300 = 200 đồng.", T_TRAP, { unit: true, chk: ["500-300", 200], g: "canthan" }),
  fill("Nga mua 2 cái kẹp giá 200 đồng một cái và 1 cục tẩy giá 100 đồng. Nga phải trả tất cả bao nhiêu tiền? (nhớ đơn vị)", UNITS(500, "đồng"), "2 × 200 = 400 đồng; 400 + 100 = 500 đồng.", T_TRAP, { unit: true, chk: ["2*200+100", 500], g: "canthan" }),
  mc("Mẹ đưa 1 tờ 1000 đồng. Hà mua 3 cái bút, mỗi cái 300 đồng. Người bán trả lại Hà:", ["1 tờ 100 đồng", "1 tờ 200 đồng", "2 tờ 100 đồng", "1 tờ 500 đồng"], 0, "3 × 300 = 900 đồng; 1000 − 900 = 100 đồng = 1 tờ 100 đồng.", T_TRAP, { chk: ["1000-3*300", 100], g: "thongminh" }),
  fill("An được 97 điểm, cao hơn Bình 8 điểm. Bình được bao nhiêu điểm? (nhớ đơn vị)", UNITS(89, "điểm"), "An CAO hơn → Bình thấp hơn: 97 − 8 = 89 điểm.", T_TRAP, { unit: true, chk: ["97-8", 89], g: "thongminh" }),
  fill("Lan được 76 điểm, ít hơn Mai 9 điểm. Mai được bao nhiêu điểm? (nhớ đơn vị)", UNITS(85, "điểm"), "Lan ÍT hơn Mai → Mai NHIỀU hơn: 76 + 9 = 85 điểm.", T_TRAP, { unit: true, chk: ["76+9", 85], g: "thongminh" }),
  fill("Nam có 54 quả bóng, nhiều hơn Hà 15 quả. Hà có bao nhiêu quả bóng? (nhớ đơn vị)", UNITS(39, "quả"), "Nam NHIỀU hơn Hà → Hà ÍT hơn: 54 − 15 = 39 quả.", T_TRAP, { unit: true, chk: ["54-15", 39], g: "thongminh" }),
  fill("An có 63 viên bi, ít hơn Bình 18 viên. Bình có bao nhiêu viên bi? (nhớ đơn vị)", UNITS(81, "viên"), "An ÍT hơn Bình → Bình NHIỀU hơn: 63 + 18 = 81 viên.", T_TRAP, { unit: true, chk: ["63+18", 81], g: "thongminh" })
];
// ======================= LUYỆN BẪY 2 · LỊCH QUA NĂM, GIỜ, ĐƠN VỊ, HÌNH =======================
const L2 = [
  mc("Xem tờ lịch tháng 12/2025: ngày 1 tháng 1 năm 2026 là thứ mấy?", ["Thứ Tư", "Thứ Sáu", "Thứ Năm", "Thứ Ba"], 2, "31/12/2025 là Thứ Tư, ngày hôm sau là Thứ Năm.", T_TRAP, { svg: CAL_D2, dowq: [2026, 1, 1, "Thứ Năm"], g: "tinhmat" }),
  mc("Xem tờ lịch tháng 12/2026: ngày 1 tháng 1 năm 2027 là thứ mấy?", ["Thứ Sáu", "Thứ Năm", "Chủ nhật", "Thứ Bảy"], 0, "31/12/2026 là Thứ Năm, ngày hôm sau là Thứ Sáu.", T_TRAP, { svg: CAL_D3, dowq: [2027, 1, 1, "Thứ Sáu"], g: "tinhmat" }),
  fill("Ngày 31 tháng 12 năm 2018 là Thứ Hai. Ngày 1 tháng 1 năm 2019 là thứ mấy? (gõ dạng «Thứ Ba»)", ["Thứ Ba"], "Qua năm mới, ngày kế tiếp của Thứ Hai là Thứ Ba.", T_TRAP, { nd: [2018, 12, 31, "Thứ Ba"], g: "tinhmat" }),
  fill("Thứ Sáu ngày 26 tháng 12 năm 2025. Hỏi Thứ Sáu TUẦN SAU là ngày nào? (gõ dạng «2 tháng 1»)", DATES(2, 1), "26 + 7 = 33; tháng 12 có 31 ngày → 33 − 31 = 2 → ngày 2 tháng 1 (năm sau).", T_TRAP, { vplus: [[2025, 12, 26], 7, [2, 1]], g: "thongminh" }),
  fill("Thứ Hai ngày 29 tháng 12 năm 2025. Hỏi Thứ Hai TUẦN SAU là ngày nào? (gõ dạng «5 tháng 1»)", DATES(5, 1), "29 + 7 = 36; 36 − 31 = 5 → ngày 5 tháng 1.", T_TRAP, { vplus: [[2025, 12, 29], 7, [5, 1]], g: "thongminh" }),
  fill("Vào thứ Bảy, Nam học vẽ từ 5 giờ chiều đến 19 giờ. Nam học vẽ mấy giờ? (gõ số giờ)", ["2", "2 giờ"], "5 giờ chiều = 17 giờ. 19 − 17 = 2 giờ.", T_TRAP, { chk: ["19-(5+12)", 2], g: "thongminh" }),
  fill("Vào thứ Hai, Lan học múa từ 4 giờ chiều đến 20 giờ. Lan học múa mấy giờ? (gõ số giờ)", ["4", "4 giờ"], "4 giờ chiều = 16 giờ. 20 − 16 = 4 giờ.", T_TRAP, { chk: ["20-(4+12)", 4], g: "thongminh" }),
  fill("6 giờ tối là mấy giờ? (gõ dạng «18 giờ»)", ["18 giờ", "18"], "6 giờ tối = 6 + 12 = 18 giờ.", T_TRAP, { chk: ["6+12", 18], g: "tinhtao" }),
  mc("Bây giờ là 4 giờ chiều. Sau 3 giờ nữa là mấy giờ?", ["7 giờ", "19 giờ", "17 giờ", "3 giờ chiều"], 1, "4 giờ chiều = 16 giờ; 16 + 3 = 19 giờ (7 giờ tối). Chiều/tối phải viết 19 giờ hoặc «7 giờ tối».", T_TRAP, { chk: ["16+3", 19] }),
  fill("63 cm − 15 cm = ? (nhớ đơn vị)", UNITS(48, "cm"), "63 − 15 = 48 cm.", T_TRAP, { unit: true, chk: ["63-15", 48], g: "canthan" }),
  fill("29 cm + 62 cm = ? (nhớ đơn vị)", UNITS(91, "cm"), "29 + 62 = 91 cm.", T_TRAP, { unit: true, chk: ["29+62", 91], g: "canthan" }),
  fill("Hình có bao nhiêu hình tam giác? (gõ số)", "6", "Chùm 4 điểm K, L, M, N trên đáy cùng nối với đỉnh H: chọn 2 điểm bất kỳ trên đáy tạo 1 tam giác → C(4,2) = 6.", T_TRAP, { svg: figSvg("f8"), fig: ["f8", "tri"], g: "tinhmat" }),
  fill("Hình có bao nhiêu hình tam giác? (gõ số)", "5", "ABC, ABD, ACD, AEC, EBC → 5 hình.", T_TRAP, { svg: figSvg("f6"), fig: ["f6", "tri"], g: "tinhmat" }),
  fill("Hình có bao nhiêu đoạn thẳng? (gõ số)", "10", "Đáy có 6 đoạn thẳng (KL, KM, KN, LM, LN, MN), cộng 4 đoạn từ H xuống → 10 đoạn.", T_TRAP, { svg: figSvg("f8"), fig: ["f8", "seg"], g: "tinhmat" }),
  ds("Chú nhím số (1) đi đoạn đường dài nhất. (3 đường từ A đến B: số đo ghi trên hình)", true, "(1): 4 + 3 + 2 + 5 = 14 cm. (2): 7 + 5 = 12 cm. (3): 11 cm → (1) dài nhất → ĐÚNG.", T_TRAP, { svg: trail2, chk: ["(4+3+2+5)>(7+5)&&(4+3+2+5)>11", true] }),
  ds("Đường đi của chú nhím số (2) và số (3) dài bằng nhau. (cùng hình trên)", false, "(2) = 12 cm, (3) = 11 cm → SAI.", T_TRAP, { svg: trail2, chk: ["(7+5)===11", false] }),
  fill("Biểu đồ tranh, mỗi túi = 10 quả. Kho 1 có mấy quả? (số túi × 10)", ["60", "60 quả"], "6 túi × 10 = 60 quả.", T_TRAP, { svg: sacks1, chk: ["6*10", 60], g: "tinhmat" }),
  fill("Cùng biểu đồ: kho 2 (7 túi) nhiều hơn kho 3 (5 túi) bao nhiêu quả?", ["20", "20 quả"], "7 − 5 = 2 túi; 2 × 10 = 20 quả.", T_TRAP, { svg: sacks1, chk: ["(7-5)*10", 20], g: "tinhmat" }),
  fill("Cùng biểu đồ: nếu mỗi túi bớt đi 1 quả thì kho 3 (5 túi) còn bao nhiêu quả?", ["45", "45 quả"], "Mỗi túi còn 9 quả → 5 × 9 = 45 quả. (Đừng lấy 50 − 1!)", T_TRAP, { svg: sacks1, chk: ["5*(10-1)", 45], g: "thongminh" })
];

// ======================= LẮP CHẶNG =======================
const CH1 = chang({ id: "c1", name: "Cổng Thử Thách 1", short: "Chặng 1 · Đề 1 (câu 1–9)", date: "Làm lại ĐỀ 1 CỦA TRƯỜNG — câu 1 → 9", color: "#ff3fa4", icon: "gem",
  blurb: "Gõ lại y hệt các câu 1–9 của đề ôn cuối học kì I. Chú ý câu 1 (số lẻ nhỏ nhất), câu 3 (ghép bìa), câu 5 (lịch qua năm), câu 9a (6 giờ tối → 18 giờ).",
  secs: [["Trắc nghiệm (câu 1–5)", examItems(E1, 1, 5), false], ["Hình và đặt tính (câu 6–8)", examItems(E1, 6, 8), false], ["Giờ & đo độ dài (câu 9)", examItems(E1, 9, 9), false]] });
const CH2 = chang({ id: "c2", name: "Cổng Thử Thách 2", short: "Chặng 2 · Đề 1 (câu 10–12)", date: "Làm lại ĐỀ 1 CỦA TRƯỜNG — câu 10 → 12", color: "#b98cff", icon: "gem",
  blurb: "Bài giải «cao hơn / thấp hơn», ba chú nhím đi đường dài ngắn khác nhau, và biểu đồ tranh túi cam (mỗi túi 10 quả).",
  secs: [["Bài giải (câu 10)", examItems(E1, 10, 10), false], ["Quan sát đường đi (câu 11)", examItems(E1, 11, 11), false], ["Biểu đồ tranh (câu 12)", examItems(E1, 12, 12), false]] });
const CH3 = chang({ id: "c3", name: "Phòng Luyện Bẫy 1", short: "Chặng 3 · Số, tiền, nhiều/ít hơn", date: "Luyện các «bẫy» của đề 1 — đề MỚI", color: "#6ec6ff", icon: "gem",
  blurb: "Số lẻ/chẵn, tên gọi phép tính, ghép bìa, tiền thối, «nhiều hơn / ít hơn». Mỗi câu nhắm một bẫy trong đề 1.",
  secs: [["Số lẻ, số chẵn, tên gọi phép tính", L1.slice(0, 7), true], ["Ghép miếng bìa", L1.slice(7, 11), true], ["Tiền & nhiều/ít hơn", L1.slice(11), true]] });
const CH4 = chang({ id: "c4", name: "Phòng Luyện Bẫy 2", short: "Chặng 4 · Lịch, giờ, hình, biểu đồ", date: "Luyện các «bẫy» của đề 1 — đề MỚI", color: "#5eead4", icon: "gem",
  blurb: "Lịch qua năm mới, đổi giờ chiều/tối ra 24 giờ, cm có đơn vị, đếm tam giác/đoạn thẳng, đường đi nhím, biểu đồ tranh.",
  secs: [["Lịch qua năm & tuần sau", L2.slice(0, 5), true], ["Giờ & đơn vị", L2.slice(5, 11), true], ["Hình & biểu đồ", L2.slice(11), true]] });
const CH5 = chang({ id: "c5", name: "Thi Thử Đề 2 · phần 1", short: "Chặng 5 · Đề 2 (câu 1–7)", date: "Đề 2 (có bản in) — câu 1 → 7", color: "#ffd166", icon: "crown",
  blurb: "Đề tự soạn cùng khuôn đề 1. Bản in PDF ở trang chủ — làm trên giấy rồi nhập vào game để máy chấm, hoặc ngược lại.",
  secs: [["Trắc nghiệm (câu 1–5)", examItems(E2, 1, 5, true), true], ["Hình & côn trùng (câu 6–7)", examItems(E2, 6, 7, true), true]] });
const CH6 = chang({ id: "c6", name: "Thi Thử Đề 2 · phần 2", short: "Chặng 6 · Đề 2 (câu 8–12)", date: "Đề 2 (có bản in) — câu 8 → 12", color: "#ff8a5b", icon: "crown",
  blurb: "Đặt tính, giờ và cm, bài giải, đường đi nhím, biểu đồ tranh.",
  secs: [["Đặt tính (câu 8)", examItems(E2, 8, 8, true), true], ["Giờ & đo (câu 9–10)", examItems(E2, 9, 10, true), true], ["Đường đi & biểu đồ (câu 11–12)", examItems(E2, 11, 12, true), true]] });
const CH7 = chang({ id: "c7", name: "Thi Thử Đề 3 · phần 1", short: "Chặng 7 · Đề 3 (câu 1–7)", date: "Đề 3 (có bản in) — câu 1 → 7", color: "#ff5ea0", icon: "crown",
  blurb: "Đề tự soạn thứ hai, cùng khuôn. Số liệu khác hẳn đề 2 nên không học vẹt được.",
  secs: [["Trắc nghiệm (câu 1–5)", examItems(E3, 1, 5, true), true], ["Hình & côn trùng (câu 6–7)", examItems(E3, 6, 7, true), true]] });
const CH8 = chang({ id: "c8", name: "Vương Miện Cuối Kì", short: "Chặng 8 · Đề 3 (câu 8–12)", date: "Đề 3 (có bản in) — câu 8 → 12", color: "#ff2d6b", icon: "crown",
  blurb: "Chặng chốt: nửa sau đề 3. Làm xong đạt 9–10 điểm cả đề 2 và đề 3 là sẵn sàng đi thi.",
  secs: [["Đặt tính (câu 8)", examItems(E3, 8, 8, true), true], ["Giờ & đo (câu 9–10)", examItems(E3, 9, 10, true), true], ["Đường đi & biểu đồ (câu 11–12)", examItems(E3, 11, 12, true), true]] });
const CHANGS = [CH1, CH2, CH3, CH4, CH5, CH6, CH7, CH8];

const REPORT = [
  ["Đề 1 trường", "chưa làm", "Bool chưa làm đề; sau khi làm giấy + chấm, up lên Drive để lấy lỗi thật"],
  ["Bẫy câu 1", "dự đoán", "«số lẻ nhỏ nhất» = 11, không phải 10 (10 là số chẵn)"],
  ["Bẫy câu 3", "dự đoán", "ghép bìa: số 0 đứng đầu không tính (09 ≠ số có hai chữ số)"],
  ["Bẫy câu 5, 9a", "dự đoán", "lịch qua năm; «6 giờ tối» = 18 giờ rồi mới trừ"],
  ["Bẫy câu 9b, 10", "dự đoán", "đơn vị cm / điểm; «cao hơn» → trừ"]
];
const PRINTS = [
  { id: "d1", file: "Bool-Toan-De-1-ban-in.html", label: "Đề 1 (đề trường) — bản in làm lại" },
  { id: "d2", file: "Bool-Toan-De-2-ban-in.html", label: "Đề 2 (đề mới) — bản in" },
  { id: "d3", file: "Bool-Toan-De-3-ban-in.html", label: "Đề 3 (đề mới) — bản in" },
  { id: "key", file: "Bool-Toan-Dap-an-3-de.html", label: "Đáp án + lời giải 3 đề (cho mẹ)" }
];

// ---------- bộ dựng chặng ----------
function chang(o) {
  const items = [], sections = [];
  o.secs.forEach(([name, list, nw]) => { const a = items.length; list.forEach(it => { it.isNew = !!nw; items.push(it); }); sections.push([name, a, items.length]); });
  items.forEach(it => { if (it.ref) it.ref = it.ref.replace(/ · Bool.*$/, ""); });
  items.forEach((it, i) => { it.n = i + 1; it.id = o.id + "-" + (i + 1); });
  return Object.assign({}, o, { items, sections });
}
