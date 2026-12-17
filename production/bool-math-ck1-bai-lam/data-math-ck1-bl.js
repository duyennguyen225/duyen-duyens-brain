// DỮ LIỆU GAME "Đài Quan Sát Mười Điểm — Toán cuối kì I" (Bool, lớp 2CI3). Tách khỏi khung trang (index.html).
// NGUỒN: 12 ảnh bài Bool đã làm + cô chấm (Đề 1, 7, 8, 10 + 2 trang lẻ), ingest 17/12/2026 — raw/bool/2026-12-17-math-cuoi-ky-1-bai-lam-drive-snapshot.md.
// 8 chặng ≤20 câu: c1–c4 = Đề 7 / Đề 8 / Đề 10 (2 nửa) y hệt đề trường · c5–c6 = 2 phiếu lẻ · c7–c8 = LEVEL UP (đề mới nhắm lỗi thật).
// EXAMS là NGUỒN DUY NHẤT cho cả game lẫn bản in PDF (tools/make-pdf.js). Thuộc tính kiểm máy: xem tools/check-data.js.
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

// ---------- bổ sung cho game "Đài Quan Sát Mười Điểm" ----------
const fp = p => String(p).replace(".", ",");
const UNITS = (n, u) => [n + " " + u, n + u];
const DATES = (d, m) => [`${d} tháng ${m}`, `ngày ${d} tháng ${m}`, `${d}/${m}`, `ngày ${d}/${m}`];
const perm3 = s => { const a = s.split(""), r = []; a.forEach((x, i) => a.forEach((y, j) => a.forEach((z, k) => { if (i !== j && j !== k && i !== k) r.push(x + ", " + y + ", " + z); }))); return r; };
const permList = arr => { const r = []; arr.forEach((x, i) => arr.forEach((y, j) => arr.forEach((z, k) => { if (i !== j && j !== k && i !== k) r.push(x + ", " + y + ", " + z); }))); return r; };
const lp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

// ---------- hình đếm: toạ độ để MÁY đếm lại (tools/figcount.js). Mọi giao điểm đều có tên điểm ----------
const _hb = [190, 8], _he = [80, 116], _lA = [150, 6], _lB = [30, 112], _lC = [270, 112];
const _pE = [80, 30], _pC = [230, 90], _pB = lp(_pE, _pC, 0.45), _pA = [20, 100];
const FIGS = {
  f0: { P: { A: [130, 10], B: [10, 112], C: [140, 112], D: [290, 112], E: [210, 61] }, L: [["A", "B"], ["A", "E", "D"], ["B", "C", "D"], ["A", "C"], ["C", "E"]] },
  hx7: { P: { A: [80, 8], B: _hb, C: [250, 62], D: [190, 116], E: _he, F: [20, 62], I: lp(_hb, _he, 0.55) }, L: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "E"], ["E", "F"], ["F", "A"], ["B", "I", "E"], ["I", "C"], ["I", "A"]] },
  f8d: { P: { A: [20, 10], B: [250, 10], C: [250, 112], D: [20, 112], E: [150, 112] }, L: [["A", "B"], ["B", "C"], ["D", "E", "C"], ["A", "D"], ["B", "D"], ["B", "E"]] },
  f10: { P: { A: [60, 10], B: [250, 10], C: [290, 112], D: [10, 112], M: [150, 10], N: [200, 112] }, L: [["A", "M", "B"], ["B", "C"], ["D", "N", "C"], ["A", "D"], ["D", "M"], ["M", "N"]] },
  pB: { P: { E: _pE, F: [_pA[0] + 2 * (_pB[0] - _pA[0]), _pA[1] + 2 * (_pB[1] - _pA[1])], A: _pA, C: _pC, D: [120, 130], B: _pB }, L: [["E", "B", "C"], ["A", "B", "F"], ["A", "C"], ["E", "A"], ["A", "D"], ["D", "C"], ["F", "C"]] },
  lad: { P: { A: _lA, B: _lB, C: _lC, D: lp(_lA, _lB, 1 / 3), G: lp(_lA, _lB, 2 / 3), E: lp(_lA, _lC, 1 / 3), H: lp(_lA, _lC, 2 / 3) }, L: [["A", "D", "G", "B"], ["A", "E", "H", "C"], ["B", "C"], ["D", "E"], ["G", "H"]] },
  th6: { P: { A: [60, 10], B: [220, 10], C: [280, 112], D: [10, 112], M: [140, 10], N: [140, 112] }, L: [["A", "M", "B"], ["B", "C"], ["D", "N", "C"], ["A", "D"], ["M", "N"], ["A", "N"], ["M", "C"]] },
  rh: { P: { A: [30, 12], B: [250, 12], C: [250, 112], D: [30, 112], O: [140, 62] }, L: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A", "O", "C"], ["B", "O", "D"]] }
};
function figSvg(id) {
  const F = FIGS[id], pts = F.P, ks = Object.keys(pts); let s = "";
  const cx = ks.reduce((a, k) => a + pts[k][0], 0) / ks.length, cy = ks.reduce((a, k) => a + pts[k][1], 0) / ks.length;
  F.L.forEach(ch => { s += `<polyline points="${ch.map(p => pts[p].join(",")).join(" ")}" fill="none" stroke="#222" stroke-width="2.6" stroke-linejoin="round"/>`; });
  ks.forEach(k => { const [x, y] = pts[k]; let dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy); if (d < 20) { dx = 1; dy = -1; d = Math.SQRT2; }   // điểm nằm giữa hình: nhãn lệch lên-phải
    s += `<circle cx="${x}" cy="${y}" r="3.5" fill="#222"/>` + tx(x + dx / d * 15, y + dy / d * 15 + 5, k, 14); });
  return SV(340, 162, `<g transform="translate(24,22)">${s}</g>`);
}

// ---------- hình mới ----------
// hoa: list [[số ở nhụy, [số trên 5 cánh: trên, phải, dưới-phải, dưới-trái, trái]]]
function flowerSvg(list) {
  const W = 104; let s = ""; const ang = [-90, -18, 54, 126, 198];
  list.forEach(([c, p], i) => {
    const cx = W * i + W / 2, cy = 62;
    s += `<path d="M${cx} ${cy + 42} v52" stroke="#2f7a24" stroke-width="4"/>`;
    p.forEach((v, j) => { const a = ang[j] * Math.PI / 180, x = cx + 31 * Math.cos(a), y = cy + 31 * Math.sin(a); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="14" fill="#e3d9ff" stroke="#6b4fb3" stroke-width="2"/>` + tx(x.toFixed(1), (y + 5).toFixed(1), v, 14); });
    s += `<circle cx="${cx}" cy="${cy}" r="19" fill="#ffd166" stroke="#a77b00" stroke-width="2.5"/>` + tx(cx, cy + 6, c, 17, "#5a3b00");
  });
  return SV(W * list.length, 150, s);
}
// ba ốc sên (đề 7 câu 10): xanh = gấp khúc 2+5+3 cm; nâu = đường cong; tím = đoạn thẳng 10 cm
function snailLanesSvg() {
  let s = tx(8, 38, "Sên xanh", 13, "#1b7a3a", "start") + tx(8, 98, "Sên nâu", 13, "#7a4a1b", "start") + tx(8, 158, "Sên tím", 13, "#6b2fa0", "start");
  s += `<polyline points="90,42 125,56 195,26 250,48" fill="none" stroke="#1b7a3a" stroke-width="3.2" stroke-linejoin="round"/>` + tx(100, 62, "2 cm", 12, "#7a2a00") + tx(160, 32, "5 cm", 12, "#7a2a00") + tx(236, 34, "3 cm", 12, "#7a2a00");
  s += `<path d="M90 100 C 130 78, 190 124, 250 98" fill="none" stroke="#7a4a1b" stroke-width="3.2"/>`;
  s += `<line x1="90" y1="158" x2="250" y2="158" stroke="#6b2fa0" stroke-width="3.2"/>` + tx(170, 150, "10 cm", 12, "#7a2a00");
  s += `<text x="270" y="108" font-size="40">🍄</text>`;
  return SV(330, 176, s);
}
// kiến về tổ (đề 8 câu 9): 3 đường từ ổ nấm (trái-trên) đến con kiến (phải-dưới)
function antSvg() {
  const H = [26, 22], K = [300, 130]; let s = "";
  const poly = (pts, col) => `<polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`;
  s += poly([H, [215, 30], K], "#c2185b") + tx(120, 22, "58 cm", 12, "#7a2a00") + tx(272, 70, "27 cm", 12, "#7a2a00");
  s += poly([H, [46, 58], [110, 48], [158, 80], K], "#1b7a3a") + tx(46, 78, "10 cm", 11, "#7a2a00", "start") + tx(80, 42, "20 cm", 11, "#7a2a00") + tx(150, 62, "10 cm", 11, "#7a2a00") + tx(226, 98, "40 cm", 11, "#7a2a00");
  s += poly([H, [26, 142], [62, 126], K], "#6b2fa0") + tx(24, 96, "35 cm", 11, "#7a2a00", "end") + tx(34, 158, "10 cm", 11, "#7a2a00", "start") + tx(190, 148, "55 cm", 12, "#7a2a00");
  s += `<text x="6" y="22" font-size="26">🍄</text><text x="296" y="140" font-size="26">🐜</text>`;
  return SV(380, 170, `<g transform="translate(30,0)">${s}</g>`);
}
// dãy số bướm: nodes/ops
function chainSvg() {
  const nodes = ["43", "?", "71", "?", "?"], ops = ["+ 47", "− ?", "− 24", "− 39"]; let s = ""; const nw = 46, gap = 38;
  nodes.forEach((n, i) => { const x = 4 + i * (nw + gap); s += `<rect x="${x}" y="22" width="${nw}" height="34" rx="8" fill="${n === "?" ? "#fff" : "#fff2bf"}" stroke="#a77b00" stroke-width="2"/>` + tx(x + nw / 2, 45, n, 17, "#3b2610");
    if (i < ops.length) s += `<path d="M${x + nw + 4} 39 h${gap - 12} m-6 -5 l6 5 l-6 5" fill="none" stroke="#555" stroke-width="2"/>` + tx(x + nw + gap / 2, 18, ops[i], 12, "#7a2a00"); });
  return SV(4 + 5 * nw + 4 * gap + 4, 64, s);
}
// bi đen/trắng xếp bậc thang: steps = số bi mỗi bậc (0 = dấu ?), bắt đầu trắng rồi đen xen kẽ
function stairSvg(steps) {
  let s = "", x = 6; steps.forEach((n, i) => { const y = 108 - i * 18, w = Math.max(n, 2) * 17 + 6;
    s += `<path d="M${x} ${y + 16} h${w}" stroke="#222" stroke-width="2.5"/>`;
    if (n === 0) s += tx(x + w / 2, y + 4, "?", 22, "#c2185b"); else for (let j = 0; j < n; j++) s += `<circle cx="${x + 11 + j * 17}" cy="${y + 7}" r="7.5" fill="${j % 2 ? "#222" : "#fff"}" stroke="#222" stroke-width="2"/>`;
    x += w + 8; });
  return SV(x, 150, s);
}
// bảng câu lạc bộ: rows [[tên khối, [cờ, bóng rổ, vẽ, võ] 1/0]]
const CLUB_ICON = ["♟️", "🏀", "🎨", "🥋"], CLUB_NAME = ["cờ vua", "bóng rổ", "vẽ", "võ"];
function clubSvg(rows) {
  let s = tx(60, 18, "Khối", 12, "#555") + tx(60 + 36 * 2.5, 18, "Câu lạc bộ", 12, "#555");
  rows.forEach(([n, v], r) => { const y = 26 + r * 40; s += `<rect x="4" y="${y}" width="300" height="38" fill="${r % 2 ? "#fff" : "#fff7e6"}" stroke="#bbb"/>` + tx(32, y + 25, n, 14);
    v.forEach((b, c) => { if (b) s += `<text x="${64 + c * 56}" y="${y + 29}" font-size="24" text-anchor="middle">${CLUB_ICON[c]}</text>`; }); });
  s += tx(154, 26 + rows.length * 40 + 18, CLUB_ICON.map((e, i) => e + " " + CLUB_NAME[i]).join("   "), 12, "#7a2a00");
  return SV(310, 26 + rows.length * 40 + 26, s);
}
// biểu đồ tranh bánh: rows [[tên, số hộp, số bánh lẻ]]
function donutSvg(rows) {
  let s = ""; rows.forEach(([n, b, d], r) => { const y = 4 + r * 44; s += `<rect x="2" y="${y}" width="326" height="42" fill="${r % 2 ? "#fff" : "#fff7e6"}" stroke="#bbb"/>` + tx(34, y + 28, n, 14);
    for (let i = 0; i < b; i++) s += `<text x="${84 + i * 34}" y="${y + 31}" font-size="26" text-anchor="middle">📦</text>`;
    for (let i = 0; i < d; i++) s += `<text x="${84 + b * 34 + i * 28}" y="${y + 31}" font-size="22" text-anchor="middle">🍩</text>`; });
  s += tx(165, 4 + rows.length * 44 + 18, "📦 = 5 chiếc bánh   ·   🍩 = 1 chiếc bánh", 12, "#7a2a00");
  return SV(330, 4 + rows.length * 44 + 26, s);
}
const twoClocks = (a, b) => `<div style="display:flex;gap:18px;justify-content:center;flex-wrap:wrap">${clockSvg(a[0], a[1])}${clockSvg(b[0], b[1])}</div>`;

// ---------- số liệu hình (máy kiểm lại bằng các thuộc tính flw / insmin / club / donut ở tools/check-data.js) ----------
const FL7 = [[11, [1, 2, 3, 2, 3]], [11, [2, 5, 1, 3, 1]], [16, [3, 1, 7, 4, 2]], [15, [4, 5, 3, 1, 2]], [12, [5, 3, 2, 5, 3]]];
const FLA = [[10, [1, 2, 3, 1, 3]], [12, [2, 3, 4, 1, 3]], [9, [1, 2, 1, 2, 3]], [14, [3, 3, 2, 4, 2]], [8, [2, 2, 2, 1, 2]]];
const FLB = [[13, [4, 3, 2, 2, 1]], [11, [2, 2, 3, 2, 2]], [7, [1, 2, 1, 2, 2]], [15, [5, 3, 2, 2, 2]]];
const CLUBS = [["Một", [1, 1, 1, 1]], ["Hai", [1, 1, 1, 0]], ["Ba", [1, 1, 1, 0]], ["Bốn", [0, 1, 1, 1]]];
const DONUT = [["Hoa", 1, 3], ["Bình", 2, 4], ["Nam", 2, 2]];
const CHICK = [["🐥", "gà con mặt trước", 5], ["🐤", "gà con mặt nghiêng", 4], ["🐣", "gà con nở", 6]];
const FARM = [["🦆", "vịt", 7], ["🐔", "gà", 5], ["🐖", "lợn", 5], ["🐄", "bò", 2]];
const INS_A = [["🐞", "bọ rùa", 7], ["🐝", "ong", 4], ["🦋", "bướm", 3], ["🐜", "kiến", 5]];
const INS_B = [["🐞", "bọ rùa", 6], ["🐝", "ong", 3], ["🦋", "bướm", 4], ["🐜", "kiến", 2], ["🦗", "châu chấu", 5]];
const INS_1 = [["🐞", "bọ rùa", 11], ["🐝", "ong", 6], ["🐜", "kiến", 5], ["🪰", "chuồn chuồn", 3]];
const CAL_D1 = calSvg([[2024, 12, false]]), TRAIL1 = trailSvg([[6, 2, 3, 2, 1, 4], [9, 6], [14]]), SACKS1 = sacksSvg([6, 7, 5], 10);
const CAL_2020 = calSvg([[2020, 1, false]]), CAL_2026 = calSvg([[2026, 12, false]]);
const permNames = (a, b, c) => permList([a, b, c]);
const CLUBANS = ["bóng rổ và vẽ", "vẽ và bóng rổ", "bóng rổ, vẽ", "vẽ, bóng rổ", "bóng rổ vẽ", "vẽ bóng rổ"];

// =====================================================================
//  CÁC ĐỀ — nguồn duy nhất cho CẢ game lẫn bản in PDF (tools/make-pdf.js)
//  q.k: mc | parts (ô điền) | ds (Đ/S) | calc (đặt tính) | work (bài giải). q.rb = hình vault dựng lại.
//  Đề 7, 8, 10 + 2 phiếu lẻ = bài Bool đã làm, cô đã chấm (ảnh IMG_2742–2750, 17/12/2026). Level Up = đề mới nhắm lỗi thật.
// =====================================================================
const EXAMS = [
  { id: "d1", short: "Đề 1", title: "ĐỀ SỐ 1 (đề của trường — Bool được 8)", sumPts: 10, note: "Nguồn: ảnh bài Bool IMG_2739–2741 (đủ 12 câu) và Toán_Đề 1.pdf. Hình côn trùng (câu 7) vault vẽ lại: số con đếm lại từ ảnh (bọ rùa 11, ong 6, kiến 5, chuồn chuồn 3); số đo hình nhím đọc từ ảnh.", qs: [
    { no: 1, pts: 0.5, k: "mc", stem: "Số lẻ nhỏ nhất có hai chữ số là:", o: ["10", "11", "9", "99"], c: 1, why: "Số có hai chữ số nhỏ nhất là 10 nhưng 10 là số CHẴN. Số lẻ kế tiếp là 11. (9 chỉ có một chữ số, 99 là số lẻ LỚN nhất.)" },
    { no: 2, pts: 0.5, k: "mc", stem: "Trong phép tính: 9 = 16 − 7, số 9 được gọi là:", o: ["Số bị trừ", "Số trừ", "Hiệu", "Số hạng"], c: 2, why: "16 − 7 = 9: 16 là số bị trừ, 7 là số trừ, 9 là HIỆU." },
    { no: 3, pts: 0.5, k: "mc", stem: "Có 10 miếng bìa ghi 10 chữ số: 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, cứ ghép 2 miếng bìa với nhau em được một số có hai chữ số. Hỏi có thể ghép được nhiều nhất bao nhiêu số có hai chữ số mà tổng hai chữ số của số đó là 9?", o: ["9 số", "10 số", "15 số", "8 số"], c: 0, why: "Cặp chữ số khác nhau có tổng 9: 0+9, 1+8, 2+7, 3+6, 4+5. Cặp (0,9) chỉ ghép được 90 (09 không phải số có hai chữ số); 4 cặp còn lại mỗi cặp ghép 2 số: 18,81, 27,72, 36,63, 45,54. Tổng 1 + 8 = 9 số. (Bool khoanh cả 9 số và 8 số, cô chấm 8 số là sai — đáp án đầu mới đúng.)", x: { pairs: [9, 9], g: "thongminh" } },
    { no: 4, pts: 0.5, k: "mc", stem: "Mẹ đưa cho Nga 2 tờ tiền 500 đồng. Nga dùng số tiền đó để mua 3 chiếc kẹp tóc nhỏ, mỗi chiếc kẹp tóc có giá là 200 đồng. Vậy người bán hàng cần trả lại cho Nga:", o: ["1 tờ tiền 400 đồng", "1 tờ 300 đồng và 1 tờ 100 đồng", "3 tờ 200 đồng", "2 tờ tiền 200 đồng"], c: 3, why: "Có 2 × 500 = 1000 đồng. Kẹp tóc 3 × 200 = 600 đồng. Trả lại 1000 − 600 = 400 đồng = 2 tờ 200 đồng. (Không có tờ 400 đồng, tờ 300 đồng; 3 tờ 200 là 600 đồng.)", x: { chk: ["2*500-3*200", 400], g: "thongminh" } },
    { no: 5, pts: 0.5, k: "mc", stem: "Xem tờ lịch bên và cho biết: Ngày đầu tiên của năm 2025 là thứ mấy?", o: ["Thứ Tư", "Thứ Ba", "Thứ Hai", "Thứ Năm"], c: 0, svg: CAL_D1, why: "Tờ lịch tháng 12/2024: 31 tháng 12 là Thứ Ba. Ngày kế tiếp (1 tháng 1 năm 2025) là THỨ TƯ.", x: { dowq: [2025, 1, 1, "Thứ Tư"], g: "tinhmat" } },
    { no: 6, pts: 0.5, k: "parts", stem: "Hình bên có:", svg: figSvg("f0"), parts: [
      { lab: "___ hình tam giác", a: "5", why: "Tam giác: ABC, ACD, ACE, CDE và ABD (cạnh BD gồm B, C, D) → 5 hình.", x: { fig: ["f0", "tri"], g: "tinhmat" } },
      { lab: "Bộ 3 điểm thẳng hàng có điểm B: ___", a: "B, C, D", acc: perm3("BCD"), why: "B, C, D cùng nằm trên một đường thẳng (đáy). Viết cách nhau bằng dấu phẩy.", x: { sep: true, colset: ["f0", "BCD"], g: "tinhmat" } },
      { lab: "Bộ 3 điểm thẳng hàng có điểm E: ___", a: "A, E, D", acc: perm3("AED"), why: "A, E, D cùng nằm trên một đường thẳng (cạnh AD). Viết cách nhau bằng dấu phẩy.", x: { sep: true, colset: ["f0", "AED"], g: "tinhmat" } }] },
    { no: 7, pts: 0.5, k: "parts", rb: true, stem: "Quan sát hình côn trùng (🪰 là chuồn chuồn):", svg: insectSvg(INS_1), parts: [
      { lab: "Trong hình bên có ___ loại côn trùng.", a: "4", why: "Bọ rùa, ong, kiến, chuồn chuồn → 4 loại. (Bool ghi 3 — cô sửa 4. Đếm LOẠI, gạch từng loại khi đã gặp.)", x: { inskinds: [INS_1, 4], g: "tinhmat" } },
      { lab: "Loại côn trùng có ít nhất là: ___", a: "chuồn chuồn", acc: ["chuồn chuồn", "con chuồn chuồn", "chuon chuon", "🪰"], why: "Bọ rùa 11, ong 6, kiến 5, chuồn chuồn 3 → ít nhất là CHUỒN CHUỒN (Bool trả lời đúng ý này).", x: { insmin: INS_1, g: "tinhmat" } }] },
    { no: 8, pts: 1.5, k: "calc", stem: "Đặt tính rồi tính:", parts: [{ e: "58 + 15", a: 73 }, { e: "82 - 77", a: 5 }, { e: "91 - 56", a: 35 }] },
    { no: 9, pts: 1.5, k: "parts", stem: "Vào thứ Ba hằng tuần, Linh tham gia học đàn từ 6 giờ tối đến 20 giờ. Hỏi Linh dành bao nhiêu giờ để học đàn? Rồi tính:", parts: [
      { lab: "a) Linh dành ___ giờ để học đàn.", a: "2", acc: ["2", "2 giờ"], why: "6 giờ tối = 18 giờ. Từ 18 giờ đến 20 giờ là 2 giờ. (Đề cố ý lẫn «giờ tối» với «20 giờ»: đổi hết sang một cách gọi trước khi trừ. Bool làm đúng.)", x: { chk: ["20-(6+12)", 2], g: "thongminh" } },
      { lab: "b) 63 cm − 15 cm = ___", a: "48 cm", acc: UNITS(48, "cm"), why: "63 − 15 = 48. Nhớ ghi cm (thiếu đơn vị bị trừ 0,5đ).", x: { unit: true, chk: ["63-15", 48], g: "canthan" } },
      { lab: "b) 29 cm + 62 cm = ___", a: "91 cm", acc: UNITS(91, "cm"), why: "29 + 62 = 91. Nhớ ghi cm.", x: { unit: true, chk: ["29+62", 91], g: "canthan" } }] },
    { no: 10, pts: 1, k: "work", stem: "Trong kì thi Olympic Toán học quốc tế TIMO (vòng loại) vừa qua, An và Hùng cùng tham gia. Kết quả thi của An là 97 điểm và cao hơn số điểm của Hùng là 8 điểm. Hỏi Hùng đạt được bao nhiêu điểm?", a: "89 điểm", acc: UNITS(89, "điểm"), unit: true, chk: ["97-8", 89], why: "An cao hơn Hùng 8 điểm → Hùng ÍT hơn: 97 − 8 = 89 (điểm). Đáp số: 89 điểm.", x: { g: "thongminh" } },
    { no: 11, pts: 1, k: "ds", stem: "Quan sát hình vẽ và ghi Đ hoặc S: (đường đi từ A đến B của 3 chú nhím; số đo đọc từ ảnh)", svg: TRAIL1, parts: [
      { lab: "Chú nhím số (1) đi đoạn đường dài nhất.", ok: true, why: "(1): 6 + 2 + 3 + 2 + 1 + 4 = 18 cm. (2): 9 + 6 = 15 cm. (3): 14 cm. 18 lớn nhất → ĐÚNG. (Bool viết S rồi đổi, cô chấm sai: cộng cả đường rồi so, và tính lại bằng cách thứ hai trước khi đổi đáp án.)", x: { chk: ["(6+2+3+2+1+4)>(9+6)&&(6+2+3+2+1+4)>14", true] } },
      { lab: "Đường đi của chú nhím số (2) và chú nhím số (3) dài bằng nhau.", ok: false, why: "(2) = 9 + 6 = 15 cm, (3) = 14 cm. 15 ≠ 14 → SAI.", x: { chk: ["(9+6)===14", false] } }] },
    { no: 12, pts: 1.5, k: "parts", stem: "Dưới đây là số quả cam mà cửa hàng nhập về và chứa vào các kho. Biết mỗi túi biểu thị 10 quả cam. Quan sát biểu đồ tranh dưới đây và điền số vào chỗ chấm cho thích hợp:", svg: SACKS1, parts: [
      { lab: "a) Kho số 1 chứa nhiều hơn kho số 3 ___ quả", a: "10", acc: ["10", "10 quả"], why: "Kho 1: 6 túi = 60 quả; kho 3: 5 túi = 50 quả. 60 − 50 = 10 quả.", x: { chk: ["6*10-5*10", 10], g: "tinhmat" } },
      { lab: "a) … và ít hơn kho số 2 ___ quả.", a: "10", acc: ["10", "10 quả"], why: "Kho 2: 7 túi = 70 quả. 70 − 60 = 10 quả. (Bool điền 20 — cô sửa 10: lấy 70 − 60, không phải 70 − 50.)", x: { chk: ["7*10-6*10", 10], g: "tinhmat" } },
      { lab: "b) Kho số 2 cần cho kho số 1 ___ quả để hai kho chứa được số cam như nhau.", a: "5", acc: ["5", "5 quả"], why: "Hai kho hơn kém nhau 70 − 60 = 10 quả. Cho đi một nửa chênh lệch: 10 : 2 = 5 quả → mỗi kho 65 quả. (Bool điền 10 — cô sửa 5.)", x: { chk: ["(70-60)/2", 5], g: "thongminh" } },
      { lab: "c) Nếu mỗi túi bớt đi 1 quả thì số quả cam ở kho thứ 3 là ___ quả.", a: "45", acc: ["45", "45 quả"], why: "Mỗi túi còn 10 − 1 = 9 quả. Kho 3 có 5 túi: 5 × 9 = 45 quả.", x: { chk: ["5*(10-1)", 45], g: "thongminh" } }] }
  ] },
  { id: "d7", short: "Đề 7", title: "ĐỀ SỐ 7 (đề của trường — Bool được 9,25)", sumPts: 9, printNote: "Câu 12 (1đ) của đề thật chưa có ảnh nên không in ở đây.", note: "Nguồn: ảnh bài Bool IMG_2744–2745. Chưa có ảnh câu 12 (1đ). Hình câu 5 (số trên cánh hoa), câu 7 (lục giác), câu 10 (ốc sên) vault vẽ lại; số liệu theo đáp án cô chấm.", qs: [
    { no: 1, pts: 0.5, k: "mc", stem: "Dãy số được viết theo thứ tự tăng dần là:", o: ["24; 57; 58; 73; 91", "57; 58; 91; 73; 24", "57; 58; 24; 73; 91", "91; 57; 58; 73; 24"], c: 0, why: "Tăng dần = từ bé đến lớn: 24 < 57 < 58 < 73 < 91." },
    { no: 2, pts: 0.5, k: "mc", stem: "Số bị trừ bằng 63, số trừ bằng 28. Hiệu là:", o: ["91", "81", "45", "35"], c: 3, why: "Hiệu = số bị trừ − số trừ = 63 − 28 = 35. (91 là 63 + 28: cộng nhầm.)", x: { chk: ["63-28", 35], g: "thongminh" } },
    { no: 3, pts: 0.5, k: "mc", stem: "Chị Hòa dự định nướng bánh trong vòng 15 phút. Trước khi cho bánh vào lò nướng, chị nhìn thấy kim đồng hồ chỉ như hình bên. Chị Hòa lấy bánh ra khỏi lò nướng lúc:", svg: clockSvg(4, 15), o: ["16 giờ", "4 giờ 15 phút", "4 giờ rưỡi", "17 giờ"], c: 2, why: "Đồng hồ chỉ 4 giờ 15 phút. Nướng thêm 15 phút: 15 + 15 = 30 phút → 4 giờ 30 phút = 4 giờ rưỡi.", x: { chk: ["15+15", 30], g: "tinhmat" } },
    { no: 4, pts: 0.5, k: "mc", stem: "Hiện nay, tổng số tuổi của bố Vân, mẹ Vân và Vân là 94 tuổi. Hỏi hiện nay, bố Vân bao nhiêu tuổi? Biết rằng, số tuổi của mẹ Vân và Vân hiện nay là 48 tuổi.", o: ["48 tuổi", "46 tuổi", "44 tuổi", "45 tuổi"], c: 1, why: "Cả ba người 94 tuổi, mẹ và Vân 48 tuổi → bố: 94 − 48 = 46 (tuổi).", x: { chk: ["94-48", 46], g: "thongminh" } },
    { no: 5, pts: 0.5, k: "mc", rb: true, stem: "Có bao nhiêu cây hoa trong hình bên dưới có tổng các số ghi trên cánh hoa bằng số ghi trên nhụy hoa?", svg: flowerSvg(FL7), o: ["1", "2", "3", "4"], c: 1, why: "Cộng 5 số trên cánh rồi so với nhụy: bông 1: 1+2+3+2+3 = 11 ✓; bông 2: 2+5+1+3+1 = 12 ≠ 11; bông 3: 3+1+7+4+2 = 17 ≠ 16; bông 4: 4+5+3+1+2 = 15 ✓; bông 5: 18 ≠ 12. Có 2 bông. (Bool khoanh 1 — cô sửa 2.)", x: { flw: [FL7, 2], g: "tinhmat" } },
    { no: 6, pts: 0.5, k: "mc", stem: "Hôm nay là thứ Hai ngày 8 tháng 11. Đúng một tuần nữa là sinh nhật của Hoa. Sinh nhật của Hoa là:", o: ["Thứ Ba ngày 15 tháng 11", "Thứ Hai ngày 14 tháng 11", "Thứ Tư ngày 16 tháng 11", "Thứ Hai ngày 15 tháng 11"], c: 3, why: "Một tuần = 7 ngày: 8 + 7 = 15 → ngày 15 tháng 11, và đúng một tuần sau vẫn là THỨ HAI.", x: { chk: ["8+7", 15], g: "tinhmat" } },
    { no: 7, pts: 0.5, k: "parts", rb: true, stem: "Hình bên có:", svg: figSvg("hx7"), parts: [
      { lab: "a) ___ hình tứ giác", a: "5", why: "Tứ giác (4 đỉnh, 4 cạnh, không có 3 điểm thẳng hàng): ABCI, ABEF, AFEI, BCDE, CDEI → 5 hình. (Bool đếm 3, sót 2 hình — cô sửa 5.) Cách đếm không sót: chọn một đỉnh rồi liệt kê hết các tứ giác có đỉnh đó, đánh dấu từng cái.", x: { fig: ["hx7", "quad"], g: "tinhmat" } },
      { lab: "b) Ba điểm thẳng hàng là: ___", a: "B, I, E", acc: perm3("BIE"), why: "B, I, E cùng nằm trên một đường thẳng. Viết cách nhau bằng dấu phẩy.", x: { sep: true, colset: ["hx7", "BIE"], g: "tinhmat" } }] },
    { no: 8, pts: 2, k: "calc", stem: "Đặt tính rồi tính:", parts: [{ e: "45 + 17", a: 62 }, { e: "34 + 29", a: 63 }, { e: "75 - 28", a: 47 }, { e: "90 - 9", a: 81 }] },
    { no: 9, pts: 1, k: "parts", stem: "Điền dấu >, <, = vào chỗ chấm:", parts: [
      { lab: "a) 62 − 7 ___ 56", a: "<", why: "Tính vế trái trước: 62 − 7 = 55. 55 < 56 nên điền dấu <.", x: { chk: ["62-7<56", true], g: "thongminh" } },
      { lab: "b) 43 + 47 ___ 100 − 20", a: ">", why: "43 + 47 = 90; 100 − 20 = 80. 90 > 80 nên điền dấu >.", x: { chk: ["43+47>100-20", true], g: "thongminh" } }] },
    { no: 10, pts: 1.5, k: "ds", rb: true, stem: "Đúng ghi Đ, sai ghi S: (ba chú ốc sên đi về nhà nấm)", svg: snailLanesSvg(), parts: [
      { lab: "Đường đi của các con ốc sên đều là đường gấp khúc.", ok: false, why: "Sên nâu đi đường CONG, sên tím đi đoạn THẲNG; chỉ sên xanh đi đường gấp khúc → SAI." },
      { lab: "Đường đi của ốc sên xanh dài 10 cm.", ok: true, why: "Gấp khúc 2 + 5 + 3 = 10 (cm) → ĐÚNG.", x: { chk: ["2+5+3", 10] } },
      { lab: "Đường đi của ốc sên tím ngắn hơn đường đi của ốc sên xanh.", ok: false, why: "Sên tím 10 cm, sên xanh 2 + 5 + 3 = 10 cm: bằng nhau, KHÔNG ngắn hơn → SAI.", x: { chk: ["10<(2+5+3)", false] } }] },
    { no: 11, pts: 1, k: "work", stem: "An có số viên bi bằng số tròn chục lớn hơn 20 và bé hơn 40. Số bi của An nhiều hơn số bi của Nam là 5 viên. Hỏi Nam có bao nhiêu viên bi?", a: "25 viên", acc: UNITS(25, "viên"), unit: true, chk: ["30-5", 25], why: "Số tròn chục lớn hơn 20, bé hơn 40 chỉ có 30. An NHIỀU hơn Nam 5 viên → Nam ÍT hơn: 30 − 5 = 25 (viên). Đáp số: 25 viên.", x: { g: "thongminh" } }
  ] },
  { id: "d8", short: "Đề 8", title: "ĐỀ SỐ 8 (đề của trường — Bool được 8,25)", sumPts: 8.5, printNote: "Câu 2 (bọ rùa) và câu 10 của đề thật chưa có ảnh nên không in; câu 9b do vault soạn.", note: "Nguồn: ảnh bài Bool IMG_2746–2747. Chưa có ảnh: câu 2 (4 con bọ rùa, 0,5đ), câu 9b và câu 10 → không in/không đưa vào game. Câu 9b trong game do vault soạn (ghi rõ).", qs: [
    { no: "1a", pts: 0.5, k: "mc", stem: "Số liền trước của số tròn chục lớn nhất có hai chữ số là:", o: ["90", "91", "99", "89"], c: 3, why: "Số tròn chục lớn nhất có hai chữ số là 90. Số liền TRƯỚC của 90 là 89." },
    { no: "1b", pts: 0.5, k: "mc", stem: "Trong phép tính: 71 − 35 = 36, số trừ là:", o: ["71", "35", "36", "71 − 35"], c: 1, why: "71 là số bị trừ, 35 là SỐ TRỪ, 36 là hiệu. (Chọn một SỐ, không chọn cả phép tính.)", x: { g: "tinhtao" } },
    { no: 3, pts: 0.5, k: "mc", stem: "Một que kem có giá 1 đô-la, nhưng 6 que kem chỉ có giá 5 đô-la. Hỏi với 16 đô-la Ben có thể mua được nhiều nhất bao nhiêu que kem?", o: ["19 que kem", "18 que kem", "17 que kem", "16 que kem"], c: 0, why: "Mua theo gói 6 que giá 5 đô-la: 16 : 5 = 3 gói (dư 1 đô-la) → 3 × 6 = 18 que. Còn dư 1 đô-la mua thêm 1 que lẻ → 18 + 1 = 19 que. (Bool chọn 18: quên 1 đô-la còn dư — cô sửa 19.)", x: { maxbuy: [16, 1, 6, 5, 19], g: "thongminh" } },
    { no: 4, pts: 0.5, k: "mc", stem: "Thứ Ba tuần này là ngày 15. Vậy thứ Tư tuần sau là ngày:", o: ["Ngày 16", "Ngày 22", "Ngày 23", "Ngày 24"], c: 2, why: "Thứ Ba ngày 15 → thứ Tư tuần này là 16 → thứ Tư TUẦN SAU là 16 + 7 = 23.", x: { chk: ["15+1+7", 23], g: "tinhmat" } },
    { no: 5, pts: 0.5, k: "mc", stem: "Lớp 2C có 15 bạn nam, số bạn nữ ít hơn số bạn nam là 6 bạn. Hỏi lớp 2C có bao nhiêu bạn nữ?", o: ["21 bạn nữ", "9 bạn nữ", "11 bạn nữ", "8 bạn"], c: 1, why: "Nữ ÍT hơn nam 6 bạn: 15 − 6 = 9 (bạn nữ).", x: { chk: ["15-6", 9], g: "thongminh" } },
    { no: 6, pts: 1, k: "parts", rb: true, stem: "Hình bên có:", svg: figSvg("f8d"), parts: [
      { lab: "___ hình tam giác", a: "4", why: "Tam giác: ABD, BCD, BDE, BCE → 4 hình.", x: { fig: ["f8d", "tri"], g: "tinhmat" } },
      { lab: "___ hình tứ giác", a: "2", why: "Tứ giác: ABCD và ABED → 2 hình.", x: { fig: ["f8d", "quad"], g: "tinhmat" } },
      { lab: "___ đoạn thẳng", a: "8", why: "AB, BC, AD, DE, EC, DC, BD, BE → 8 đoạn thẳng (DC gồm cả DE và EC nhưng vẫn là một đoạn riêng).", x: { fig: ["f8d", "seg"], g: "tinhmat" } },
      { lab: "Ba điểm thẳng hàng là: ___", a: "D, E, C", acc: perm3("DEC"), why: "D, E, C cùng nằm trên đáy. Viết cách nhau bằng dấu phẩy.", x: { sep: true, colset: ["f8d", "DEC"], g: "tinhmat" } }] },
    { no: 7, pts: 2, k: "calc", stem: "Đặt tính rồi tính:", parts: [{ e: "56 + 18", a: 74 }, { e: "72 - 6", a: 66 }, { e: "34 + 7", a: 41 }, { e: "60 - 23", a: 37 }] },
    { no: 8, pts: 1.5, k: "parts", stem: "Quan sát tranh, viết giờ thích hợp: (đồng hồ bên trái lúc các bạn bắt đầu làm bức tranh, bên phải lúc làm xong)", svg: twoClocks([9, 0], [9, 30]), parts: [
      { lab: "a) Các bạn bắt đầu làm bức tranh lúc ___", a: "9 giờ 00 phút", acc: ["9 giờ 00 phút", "9 giờ 0 phút", "9 giờ", "9 giờ đúng", "9h00", "9:00"], why: "Đồng hồ trái: kim dài chỉ 12, kim ngắn chỉ 9 → 9 giờ 00 phút.", x: { g: "tinhmat" } },
      { lab: "b) Các bạn làm xong bức tranh lúc ___", a: "9 giờ 30 phút", acc: ["9 giờ 30 phút", "9 giờ 30", "9 giờ rưỡi", "9h30", "9:30"], why: "Đồng hồ phải: kim dài chỉ 6 (30 phút), kim ngắn ở giữa 9 và 10 → 9 giờ 30 phút.", x: { g: "tinhmat" } },
      { lab: "c) Các bạn làm bức tranh hết ___ phút.", a: "30 phút", acc: ["30", "30 phút"], why: "Từ 9 giờ đến 9 giờ 30 là 30 phút.", x: { chk: ["30-0", 30], g: "thongminh" } }] },
    { no: "9a", pts: 0.5, k: "mc", rb: true, stem: "Kiến đen có thể đi ba con đường khác nhau để mang thức ăn về tổ. Con đường nào NGẮN NHẤT? (số đo ghi trên hình)", svg: antSvg(), o: ["Đường trên: 58 cm và 27 cm", "Đường giữa: 10 cm, 20 cm, 10 cm, 40 cm", "Đường dưới: 35 cm, 10 cm, 55 cm", "Ba đường dài bằng nhau"], c: 1, why: "Đường trên: 58 + 27 = 85 cm. Đường giữa: 10 + 20 + 10 + 40 = 80 cm. Đường dưới: 35 + 10 + 55 = 100 cm. 80 là nhỏ nhất → đường GIỮA ngắn nhất. (Cộng cả đường rồi mới so, đừng chỉ nhìn đoạn dài nhất.)", x: { chk: ["(10+20+10+40)<(58+27)&&(10+20+10+40)<(35+10+55)", true], g: "thongminh" } },
    { no: "9b", pts: 1, k: "work", rb: true, stem: "(câu vault soạn thêm, đề thật chưa có ảnh) Độ dài của đường đi ngắn nhất ở câu 9a là bao nhiêu xăng-ti-mét?", a: "80 cm", acc: UNITS(80, "cm"), unit: true, chk: ["10+20+10+40", 80], why: "Đường giữa: 10 + 20 + 10 + 40 = 80 (cm). Nhớ ghi cm.", x: { g: "canthan" } }
  ] },
  { id: "d10", short: "Đề 10", title: "ĐỀ SỐ 10 (đề của trường — Bool được 9,5)", sumPts: 10, note: "Nguồn: ảnh bài Bool IMG_2748–2750 (đủ 12 câu). Hình gà (câu 6), bảng CLB (câu 11) vault vẽ lại; số liệu theo đáp án cô chấm.", qs: [
    { no: 1, pts: 0.5, k: "mc", stem: "Trong phép tính 48 + 15 = 63; 48 + 15 được gọi là:", o: ["Số hạng", "Tổng", "Hiệu", "Số bị trừ"], c: 1, why: "48 + 15 là cả phép cộng, kết quả 63 là tổng; «48 + 15» ở đây được gọi là TỔNG." },
    { no: 2, pts: 0.5, k: "mc", stem: "Số tròn chục lớn hơn 40 và nhỏ hơn 70 là:", o: ["50", "60", "50 và 60", "80"], c: 2, why: "Các số tròn chục giữa 40 và 70: 50 và 60. Có HAI số, đừng chọn một.", x: { g: "thongminh" } },
    { no: 3, pts: 0.5, k: "mc", stem: "Kết quả của phép tính nào sau đây lớn hơn 45?", o: ["92 − 36", "55 − 17", "86 − 61", "72 − 30"], c: 0, why: "92 − 36 = 56 > 45 ✓; 55 − 17 = 38; 86 − 61 = 25; 72 − 30 = 42 — ba cái còn lại đều nhỏ hơn 45.", x: { opcmp: [45, ">"], g: "thongminh" } },
    { no: 4, pts: 0.5, k: "parts", stem: "Như thường lệ mẹ Ánh đi làm lúc (đồng hồ bên) và đi mất 15 phút thì đến nơi làm việc.", svg: clockSvg(6, 15), parts: [
      { lab: "Như vậy, mẹ Ánh đến nơi làm việc lúc ___ (nhớ ghi buổi)", a: "6 giờ 30 phút sáng", acc: ["6 giờ 30 phút sáng", "6 giờ 30 sáng", "6 giờ rưỡi sáng", "6h30 sáng"], why: "Đồng hồ 6 giờ 15 phút; đi 15 phút → 6 giờ 30 phút. Đồng hồ chỉ 6 giờ lúc đi làm → buổi SÁNG: phải ghi «sáng». (Bool ghi 6 giờ 30 phút, thiếu «sáng» — cô trừ 0,25đ.)", x: { chk: ["15+15", 30], g: "canthan" } }] },
    { no: 5, pts: 0.75, k: "work", stem: "Tháng 11 vừa qua, Khối 2 đăng kí mua 45 quyển báo Cầu vồng và 82 quyển báo Hoa học trò. Hỏi số báo Hoa học trò nhiều hơn báo Cầu vồng là bao nhiêu quyển?", a: "37 quyển", acc: UNITS(37, "quyển"), unit: true, chk: ["82-45", 37], why: "Nhiều hơn bao nhiêu → lấy số lớn trừ số bé: 82 − 45 = 37 (quyển). Đáp số: 37 quyển.", x: { g: "thongminh" } },
    { no: 6, pts: 1, k: "parts", rb: true, stem: "Cho hình dưới đây, hãy phân loại theo nhóm các con vật. (hình vault dựng lại bằng 3 kiểu gà con)", svg: insectSvg(CHICK), parts: [
      { lab: "a) Số con 🐥 là ___", a: "5", why: "Đếm từng kiểu một và gạch khi đếm: 🐥 có 5 con.", x: { inscnt: [CHICK, 0, 5], g: "tinhmat" } },
      { lab: "a) Số con 🐤 là ___", a: "4", why: "🐤 có 4 con.", x: { inscnt: [CHICK, 1, 4], g: "tinhmat" } },
      { lab: "a) Số con 🐣 là ___", a: "6", why: "🐣 có 6 con (5 + 4 + 6 = 15 con tất cả).", x: { inscnt: [CHICK, 2, 6], g: "tinhmat" } },
      { lab: "b) Số lượng con vật nhiều nhất là ___ con", a: "6", acc: ["6", "6 con"], why: "Nhiều nhất là nhóm 🐣 với 6 con.", x: { chk: ["Math.max(5,4,6)", 6], g: "tinhmat" } }] },
    { no: 7, pts: 2, k: "calc", stem: "Đặt tính rồi tính:", parts: [{ e: "55 + 17", a: 72 }, { e: "39 + 46", a: 85 }, { e: "81 - 42", a: 39 }, { e: "92 - 33", a: 59 }] },
    { no: 8, pts: 0.25, k: "parts", stem: "Cách đây vài năm, ngày Tết Dương lịch – tức là ngày 01 tháng Một là thứ Tư. Hỏi ngày 25 tháng Một của năm đó là thứ mấy?", svg: CAL_2020, parts: [
      { lab: "Trả lời: Ngày 25 là ___", a: "Thứ Bảy", acc: ["Thứ Bảy", "thu bay"], why: "Ngày 1 là thứ Tư → 8, 15, 22 cũng là thứ Tư → 25 = 22 + 3 → thứ Tư + 3 ngày = THỨ BẢY.", x: { dowq: [2020, 1, 25, "Thứ Bảy"], g: "tinhmat" } }] },
    { no: 9, pts: 1, k: "parts", rb: true, stem: "Cho đường gấp khúc ABCDE như hình vẽ:", svg: brokenSvg([[20, 90], [100, 28], [100, 92], [190, 30], [300, 72]], [{ t: "16 cm", dy: -6 }, { t: "10 cm", dy: 4 }, { t: "15 cm", dy: -8 }, { t: "18 cm", dy: -8 }], ["A", "B", "C", "D", "E"]), parts: [
      { lab: "a) Các đường gấp khúc gồm hai đoạn thẳng là: ___", a: "ABC, BCD, CDE", acc: permNames("ABC", "BCD", "CDE").concat(["ABC BCD CDE", "ABC; BCD; CDE"]), why: "Gấp khúc 2 đoạn thẳng nối 3 điểm liên tiếp: A-B-C, B-C-D, C-D-E.", x: { g: "tinhmat", broken: 3 } },
      { lab: "b) Độ dài đường gấp khúc CDE là ___ cm", a: "33 cm", acc: UNITS(33, "cm"), why: "CD + DE = 15 + 18 = 33 (cm). Nhớ ghi cm.", x: { unit: true, chk: ["15+18", 33], g: "canthan" } }] },
    { no: 10, pts: 1, k: "parts", rb: true, stem: "Quan sát hình bên:", svg: figSvg("f10"), parts: [
      { lab: "a) Hình bên có ___ hình tứ giác", a: "4", why: "Tứ giác: ABCD, ADNM, BCDM, BCNM → 4 hình.", x: { fig: ["f10", "quad"], g: "tinhmat" } },
      { lab: "b) Ba điểm thẳng hàng trên cạnh trên: ___", a: "A, M, B", acc: perm3("AMB"), why: "A, M, B cùng nằm trên cạnh trên. Viết cách nhau bằng dấu phẩy.", x: { sep: true, colset: ["f10", "AMB"], g: "tinhmat" } },
      { lab: "c) Ba điểm thẳng hàng trên đáy: ___", a: "D, N, C", acc: perm3("DNC"), why: "D, N, C cùng nằm trên đáy. Viết cách nhau bằng dấu phẩy.", x: { sep: true, colset: ["f10", "DNC"], g: "tinhmat" } }] },
    { no: 11, pts: 1, k: "parts", rb: true, stem: "Biểu đồ bên cho biết các câu lạc bộ mà học sinh trường Tiểu học Nguyễn Siêu tham gia. Nhìn vào biểu đồ, viết tiếp vào chỗ trống:", svg: clubSvg(CLUBS), parts: [
      { lab: "a) Khối Hai tham gia ___ câu lạc bộ.", a: "3", why: "Hàng Khối Hai có 3 biểu tượng: cờ vua, bóng rổ, vẽ → 3.", x: { club: [CLUBS, "row", 1, 3], g: "tinhmat" } },
      { lab: "b) Câu lạc bộ có nhiều khối tham gia nhất là: ___", a: "bóng rổ và vẽ", acc: CLUBANS, why: "Đếm theo cột: cờ vua 3 khối, bóng rổ 4 khối, vẽ 4 khối, võ 2 khối. Nhiều nhất là bóng rổ và vẽ (cùng 4 khối) — có HAI câu lạc bộ.", x: { club: [CLUBS, "max", ["bóng rổ", "vẽ"]], g: "tinhmat" } }] },
    { no: "12a", pts: 0.5, k: "parts", stem: "26 năm nữa, bà của An sẽ tròn 90 tuổi. Hỏi năm nay, bà bao nhiêu tuổi?", parts: [
      { lab: "Viết phép tính và kết quả (dạng 90 − 26 = 64): ___", a: "90 - 26 = 64 (tuổi)", acc: ["90-26=64", "90-26=64tuổi", "90 - 26 = 64", "90 − 26 = 64"], why: "26 năm NỮA tròn 90 tuổi → bây giờ ÍT hơn: 90 − 26 = 64 (tuổi). Trong bài giải phải có phép tính (cô đã viết thêm phép tính này vào bài của Bool, trừ 0,25đ).", x: { chk: ["90-26", 64], g: "canthan" } }] },
    { no: "12b", pts: 0.5, k: "mc", rb: true, stem: "Bạn Hải xếp các viên bi đen và trắng lên từng bậc thang theo một quy tắc (xem hình). Hỏi các viên bi được xếp ở bậc “?” như thế nào?", svg: stairSvg([2, 3, 4, 0, 6]), o: ["●○●○", "○●○●", "●○●○●", "○●○●○"], c: 3, why: "Số bi mỗi bậc tăng dần 2, 3, 4, ?, 6 → bậc «?» có 5 viên. Mỗi bậc đều bắt đầu bằng bi TRẮNG rồi đen, trắng xen kẽ → ○●○●○.", x: { g: "thongminh" } }
  ] },
  { id: "pa", short: "Phiếu lẻ A", title: "PHIẾU LẺ A (trang 2 của một đề trường, chưa rõ số đề)", sumPts: 4, printNote: "Chỉ có trang 2 của đề; câu 10 chưa in.", note: "Nguồn: ảnh IMG_2742 (chỉ có trang 2, thiếu trang đầu). Có câu 8, 9, 10, 11; câu 10 (đếm hình, hình không đọc chắc) không đưa vào. Hình vật nuôi vault vẽ lại theo đáp án cô chấm.", qs: [
    { no: 8, pts: 2, k: "parts", stem: "Số? (đi theo các mũi tên từ trái sang phải)", svg: chainSvg(), parts: [
      { lab: "43 + 47 = ___", a: "90", why: "43 + 47 = 90.", x: { chk: ["43+47", 90], g: "kiennhan" } },
      { lab: "90 − ___ = 71", a: "19", why: "Tìm số trừ: 90 − 71 = 19.", x: { chk: ["90-71", 19], g: "thongminh" } },
      { lab: "71 − 24 = ___", a: "47", why: "71 − 24 = 47.", x: { chk: ["71-24", 47], g: "kiennhan" } },
      { lab: "47 − 39 = ___", a: "8", acc: ["8", "08"], why: "47 − 39 = 8.", x: { chk: ["47-39", 8], g: "kiennhan" } }] },
    { no: 9, pts: 0.5, k: "mc", stem: "Minh mua một chiếc kẹo mút hết 500 đồng, Minh trả cho cửa hàng BỐN tờ tiền. Vậy Minh đã trả cho cửa hàng những tờ tiền là:", o: ["1 tờ loại 100 đồng, 1 tờ tiền loại 400 đồng", "1 tờ tiền loại 200 đồng, 1 tờ tiền loại 300 đồng", "3 tờ loại 100 đồng, 1 tờ tiền loại 200 đồng", "1 tờ tiền loại 100 đồng, 2 tờ tiền loại 200 đồng"], c: 2, why: "Phải đủ 500 đồng VÀ đúng 4 tờ: 3 × 100 + 200 = 500 (4 tờ) ✓. Phương án D cũng đủ 500 đồng (100 + 2 × 200) nhưng chỉ có 3 tờ. Tờ 400 đồng và tờ 300 đồng không có thật.", x: { g: "thongminh" } },
    { no: 11, pts: 1, k: "parts", rb: true, stem: "Dưới đây là số lượng các con vật nuôi trong trang trại của bác Thắng. (hình vault vẽ lại)", svg: insectSvg(FARM), parts: [
      { lab: "a) Số con vịt 🦆 là ___", a: "7", why: "Đếm từng loại, gạch khi đếm: 🦆 có 7 con.", x: { inscnt: [FARM, 0, 7], g: "tinhmat" } },
      { lab: "a) Số con gà 🐔 là ___", a: "5", why: "🐔 có 5 con.", x: { inscnt: [FARM, 1, 5], g: "tinhmat" } },
      { lab: "b) Bác Thắng nuôi tất cả ___ loại vật nuôi.", a: "4", why: "Vịt, gà, lợn, bò → 4 loại.", x: { g: "tinhmat" } }] },
    { no: "11c", pts: 0.5, k: "ds", rb: true, stem: "Bạn An nói: số con gà nhiều hơn số con lợn. Đúng hay sai? (cùng hình trên)", svg: insectSvg(FARM), parts: [
      { lab: "Số con gà nhiều hơn số con lợn.", ok: false, why: "Gà 🐔 có 5 con, lợn 🐖 có 5 con: bằng nhau, không nhiều hơn → SAI.", x: { chk: ["5>5", false] } }] }
  ] },
  { id: "pb", short: "Phiếu lẻ B", title: "PHIẾU LẺ B (trang 2 của một đề trường, chưa rõ số đề)", sumPts: 6.5, printNote: "Chỉ có trang 2 của đề.", note: "Nguồn: ảnh IMG_2743 (chỉ có trang 2). Hình câu 10 và câu 11 vault vẽ lại theo đáp án cô chấm (6 tam giác, 11 đoạn thẳng; Hoa 8 – Bình 14 – Nam 12).", qs: [
    { no: 8, pts: 2, k: "calc", stem: "Đặt tính rồi tính:", parts: [{ e: "25 + 6", a: 31 }, { e: "73 - 16", a: 57 }, { e: "45 + 38", a: 83 }, { e: "64 - 8", a: 56 }] },
    { no: 9, pts: 1.5, k: "parts", stem: "Quan sát tờ lịch tháng 12. Điền chữ hoặc số thích hợp vào chỗ chấm:", svg: CAL_2026, parts: [
      { lab: "a) Tháng 12 có ___ ngày Chủ nhật.", a: "4", why: "Ngày Chủ nhật là cột cuối: 6, 13, 20, 27 → 4 ngày.", x: { sun: [2026, 12, 4], g: "tinhmat" } },
      { lab: "b) Nếu hôm nay là ngày 27 tháng 12 thì 3 ngày sau là ngày ___ (dạng «30 tháng 12»)", a: "30 tháng 12", acc: DATES(30, 12), why: "27 + 3 = 30 → ngày 30 tháng 12 (tháng 12 có 31 ngày nên chưa qua tháng).", x: { vplus: [[2026, 12, 27], 3, [30, 12]], g: "thongminh" } }] },
    { no: 10, pts: 2, k: "parts", rb: true, stem: "Điền chữ hoặc số thích hợp vào chỗ chấm:", svg: figSvg("pB"), parts: [
      { lab: "a) Hình bên có ___ hình tam giác.", a: "6", why: "Tam giác: EAB, EAC, ACB, ACD, FAC, FCB → 6 hình.", x: { fig: ["pB", "tri"], g: "tinhmat" } },
      { lab: "b) Hình bên có ___ đoạn thẳng.", a: "11", why: "E-B-C có 3 đoạn (EB, BC, EC); A-B-F có 3 đoạn (AB, BF, AF); cộng AC, EA, AD, DC, FC = 5 đoạn → 3 + 3 + 5 = 11 đoạn thẳng. (Bool đếm 10 — cô sửa 11: đoạn dài EC và AF cũng phải tính.)", x: { fig: ["pB", "seg"], g: "tinhmat" } },
      { lab: "c) Các điểm thẳng hàng (bộ thứ nhất): ___", a: "E, B, C", acc: perm3("EBC"), why: "E, B, C nằm trên một đường thẳng. Viết cách nhau bằng dấu phẩy.", x: { sep: true, colset: ["pB", "EBC"], g: "tinhmat" } },
      { lab: "c) Các điểm thẳng hàng (bộ thứ hai): ___", a: "A, B, F", acc: perm3("ABF"), why: "A, B, F nằm trên một đường thẳng. Viết cách nhau bằng dấu phẩy.", x: { sep: true, colset: ["pB", "ABF"], g: "tinhmat" } }] },
    { no: 11, pts: 1, k: "parts", rb: true, stem: "Quan sát số bánh ngọt mỗi bạn mua: (mỗi 📦 bằng 5 chiếc bánh, mỗi 🍩 bằng 1 chiếc bánh)", svg: donutSvg(DONUT), parts: [
      { lab: "a) Bạn ___ mua nhiều bánh nhất.", a: "Bình", why: "Hoa: 5 + 3 = 8; Bình: 10 + 4 = 14; Nam: 10 + 2 = 12 → Bình nhiều nhất.", x: { donut: [DONUT, "max", "Bình"], g: "tinhmat" } },
      { lab: "a) Bạn ___ mua ít bánh nhất.", a: "Hoa", why: "Hoa mua 8 chiếc — ít nhất.", x: { donut: [DONUT, "min", "Hoa"], g: "tinhmat" } },
      { lab: "b) Bạn Nam mua ít hơn Bình ___ chiếc bánh.", a: "2", acc: ["2", "2 chiếc"], why: "14 − 12 = 2 (chiếc).", x: { chk: ["14-12", 2], g: "thongminh" } },
      { lab: "b) … và nhiều hơn Hoa ___ chiếc bánh.", a: "4", acc: ["4", "4 chiếc"], why: "12 − 8 = 4 (chiếc).", x: { chk: ["12-8", 4], g: "thongminh" } }] }
  ] },
  // ---------------- LEVEL UP: đề mới nhắm các chỗ Bool dễ làm sai ----------------
  { id: "lu1", short: "Level Up 1", title: "LEVEL UP 1 — MẮT ĐẠI BÀNG (đếm không sót)", noPts: true, sumPts: 18, note: "Đề mới do vault soạn. Mọi số đếm do máy tính lại từ toạ độ hình.", qs: [
    { no: 1, pts: 1, k: "parts", stem: "Hình bên (tam giác ABC có hai đường song song với đáy):", svg: figSvg("lad"), parts: [
      { lab: "a) Có ___ hình tam giác.", a: "3", why: "Tam giác ABC, ADE (đỉnh A), AGH → 3 hình (mỗi tam giác có đỉnh A).", x: { fig: ["lad", "tri"], g: "tinhmat" } },
      { lab: "b) Có ___ hình tứ giác.", a: "3", why: "Tứ giác (hình thang) BCED, BCHG, DGHE → 3 hình. Cách đếm: mỗi cặp đường song song tạo 1 hình thang; có 3 đường song song (DE, GH, BC) → 3 cặp.", x: { fig: ["lad", "quad"], g: "tinhmat" } },
      { lab: "c) Có ___ đoạn thẳng.", a: "15", why: "Cạnh AB có 4 điểm → 6 đoạn; cạnh AC có 4 điểm → 6 đoạn; thêm BC, DE, GH → 6 + 6 + 3 = 15 đoạn. (Đoạn dài như AG, DB… cũng tính.)", x: { fig: ["lad", "seg"], g: "tinhmat" } }] },
    { no: 2, pts: 1, k: "parts", stem: "Hình bên (hình thang có các đường nối):", svg: figSvg("th6"), parts: [
      { lab: "a) Có ___ hình tam giác.", a: "4", why: "Tam giác: ADN, AMN, BCM, CMN → 4 hình.", x: { fig: ["th6", "tri"], g: "tinhmat" } },
      { lab: "b) Có ___ hình tứ giác.", a: "6", why: "Tứ giác: ABCD, ABCN, ADCM, AMCN, ADNM, BCNM → 6 hình. Đếm có hệ thống: giữ cố định hai đỉnh rồi thay đỉnh còn lại, đánh dấu từng hình.", x: { fig: ["th6", "quad"], g: "tinhmat" } },
      { lab: "c) Có ___ đoạn thẳng.", a: "11", why: "AB (A, M, B) có 3 đoạn; DC (D, N, C) có 3 đoạn; thêm BC, AD, MN, AN, MC → 3 + 3 + 5 = 11 đoạn.", x: { fig: ["th6", "seg"], g: "tinhmat" } },
      { lab: "d) Ba điểm thẳng hàng có điểm N: ___", a: "D, N, C", acc: perm3("DNC"), why: "D, N, C cùng nằm trên đáy. Viết cách nhau bằng dấu phẩy.", x: { sep: true, colset: ["th6", "DNC"], g: "tinhmat" } }] },
    { no: 3, pts: 1, k: "parts", stem: "Hình chữ nhật ABCD có hai đường chéo cắt nhau tại O:", svg: figSvg("rh"), parts: [
      { lab: "a) Có ___ hình tam giác.", a: "8", why: "4 tam giác nhỏ (ABO, BCO, CDO, DAO) + 4 tam giác lớn (ABC, ABD, ACD, BCD) → 8 hình.", x: { fig: ["rh", "tri"], g: "tinhmat" } },
      { lab: "b) Có ___ đoạn thẳng.", a: "10", why: "4 cạnh + AC, AO, OC, BD, BO, OD = 4 + 6 = 10 đoạn thẳng.", x: { fig: ["rh", "seg"], g: "tinhmat" } }] },
    { no: 4, pts: 1, k: "parts", stem: "Quan sát hình côn trùng:", svg: insectSvg(INS_A), parts: [
      { lab: "a) Có ___ loại côn trùng.", a: "4", why: "Bọ rùa, ong, bướm, kiến → 4 loại. (Đếm LOẠI, không phải đếm con.)", x: { inskinds: [INS_A, 4], g: "tinhmat" } },
      { lab: "b) Loại côn trùng có ít nhất là: ___", a: "bướm", acc: ["bướm", "con bướm", "buom", "🦋"], why: "Bọ rùa 7, ong 4, bướm 3, kiến 5 → ít nhất là BƯỚM (3 con).", x: { insmin: INS_A, g: "tinhmat" } },
      { lab: "c) Loại côn trùng có nhiều nhất là: ___", a: "bọ rùa", acc: ["bọ rùa", "con bọ rùa", "bo rua", "🐞"], why: "Nhiều nhất là bọ rùa (7 con).", x: { insmax: INS_A, g: "tinhmat" } }] },
    { no: 5, pts: 1, k: "parts", stem: "Quan sát hình côn trùng:", svg: insectSvg(INS_B), parts: [
      { lab: "a) Có ___ loại côn trùng.", a: "5", why: "Bọ rùa, ong, bướm, kiến, châu chấu → 5 loại.", x: { inskinds: [INS_B, 5], g: "tinhmat" } },
      { lab: "b) Loại côn trùng có ít nhất là: ___", a: "kiến", acc: ["kiến", "con kiến", "kien", "🐜"], why: "Bọ rùa 6, ong 3, bướm 4, kiến 2, châu chấu 5 → ít nhất là KIẾN (2 con).", x: { insmin: INS_B, g: "tinhmat" } }] },
    { no: 6, pts: 1, k: "parts", stem: "Có bao nhiêu bông hoa có tổng các số ghi trên cánh hoa bằng số ghi trên nhụy hoa?", svg: flowerSvg(FLA), parts: [
      { lab: "Có ___ bông hoa như vậy.", a: "3", why: "Bông 1: 1+2+3+1+3 = 10 ✓; bông 2: 2+3+4+1+3 = 13 ≠ 12; bông 3: 1+2+1+2+3 = 9 ✓; bông 4: 3+3+2+4+2 = 14 ✓; bông 5: 2+2+2+1+2 = 9 ≠ 8 → 3 bông.", x: { flw: [FLA, 3], g: "thongminh" } }] },
    { no: 7, pts: 1, k: "parts", stem: "Có bao nhiêu bông hoa có tổng các số ghi trên cánh hoa bằng số ghi trên nhụy hoa?", svg: flowerSvg(FLB), parts: [
      { lab: "Có ___ bông hoa như vậy.", a: "1", why: "Bông 1: 4+3+2+2+1 = 12 ≠ 13; bông 2: 2+2+3+2+2 = 11 ✓; bông 3: 1+2+1+2+2 = 8 ≠ 7; bông 4: 5+3+2+2+2 = 14 ≠ 15 → 1 bông.", x: { flw: [FLB, 1], g: "thongminh" } }] },
    { no: 8, pts: 1, k: "parts", stem: "Có 10 miếng bìa ghi các chữ số 0, 1, 2, …, 9. Cứ ghép 2 miếng thành một số có hai chữ số. Hỏi có nhiều nhất bao nhiêu số mà:", parts: [
      { lab: "a) tổng hai chữ số của số đó là 7? ___ số", a: "7", why: "0+7 (chỉ ghép được 70), 1+6 (16, 61), 2+5 (25, 52), 3+4 (34, 43) → 1 + 2 + 2 + 2 = 7 số.", x: { pairs: [7, 7], g: "thongminh" } },
      { lab: "b) tổng hai chữ số của số đó là 10? ___ số", a: "8", why: "1+9, 2+8, 3+7, 4+6 mỗi cặp ghép 2 số (5+5 cần hai miếng số 5, không có) → 8 số.", x: { pairs: [10, 8], g: "thongminh" } }] }
  ] },
  { id: "lu2", short: "Level Up 2", title: "LEVEL UP 2 — BÌNH TĨNH ĐỌC KỸ (suy luận, giờ, phép tính)", noPts: true, sumPts: 16, note: "Đề mới do vault soạn. Mọi đáp án do máy tính lại.", qs: [
    { no: 1, pts: 1, k: "parts", stem: "Mua nhiều nhất: có giá lẻ và giá theo gói — mua theo gói cho rẻ rồi dùng tiền dư mua thêm lẻ.", parts: [
      { lab: "a) 1 que kem giá 1 đô-la, nhưng 6 que kem chỉ có giá 5 đô-la. Với 11 đô-la mua được nhiều nhất ___ que kem.", a: "13", acc: ["13", "13 que", "13 que kem"], why: "11 : 5 = 2 gói (dư 1 đô-la): 2 × 6 = 12 que; dư 1 đô-la mua thêm 1 que lẻ → 12 + 1 = 13 que.", x: { maxbuy: [11, 1, 6, 5, 13], g: "thongminh" } },
      { lab: "b) 1 cái bánh giá 1 nghìn đồng, nhưng 4 cái bánh chỉ có giá 3 nghìn đồng. Với 10 nghìn đồng mua được nhiều nhất ___ cái bánh.", a: "13", acc: ["13", "13 cái", "13 cái bánh"], why: "10 : 3 = 3 gói (dư 1 nghìn): 3 × 4 = 12 cái; dư 1 nghìn mua thêm 1 cái lẻ → 13 cái.", x: { maxbuy: [10, 1, 4, 3, 13], g: "thongminh" } },
      { lab: "c) 1 cây bút giá 2 nghìn đồng, nhưng 3 cây bút chỉ có giá 5 nghìn đồng. Với 14 nghìn đồng mua được nhiều nhất ___ cây bút.", a: "8", acc: ["8", "8 cây", "8 cây bút"], why: "14 : 5 = 2 gói (dư 4 nghìn): 2 × 3 = 6 cây; dư 4 nghìn : 2 = 2 cây lẻ → 6 + 2 = 8 cây.", x: { maxbuy: [14, 2, 3, 5, 8], g: "thongminh" } },
      { lab: "d) 1 gói kẹo giá 1 nghìn đồng, nhưng 5 gói kẹo chỉ có giá 4 nghìn đồng. Với 9 nghìn đồng mua được nhiều nhất ___ gói kẹo.", a: "11", acc: ["11", "11 gói", "11 gói kẹo"], why: "9 : 4 = 2 gói lớn (dư 1 nghìn): 2 × 5 = 10 gói; dư 1 nghìn mua thêm 1 gói lẻ → 11 gói.", x: { maxbuy: [9, 1, 5, 4, 11], g: "thongminh" } }] },
    { no: 2, pts: 1, k: "parts", stem: "Biểu đồ tranh: mỗi túi biểu thị 10 quả cam.", svg: sacksSvg([4, 7, 3], 10), parts: [
      { lab: "a) Kho số 2 chứa nhiều hơn kho số 3 ___ quả.", a: "40", acc: ["40", "40 quả"], why: "Kho 2: 7 túi = 70 quả; kho 3: 3 túi = 30 quả. 70 − 30 = 40 quả.", x: { chk: ["7*10-3*10", 40], g: "tinhmat" } },
      { lab: "b) Kho số 1 chứa ít hơn kho số 2 ___ quả.", a: "30", acc: ["30", "30 quả"], why: "Kho 1: 4 túi = 40 quả. Kho 2 hơn 70 − 40 = 30 quả.", x: { chk: ["7*10-4*10", 30], g: "tinhmat" } },
      { lab: "c) Kho số 2 cần cho kho số 3 ___ quả để hai kho chứa số cam như nhau.", a: "20", acc: ["20", "20 quả"], why: "Hai kho hơn kém nhau 70 − 30 = 40 quả. Kho nhiều cho kho ít MỘT NỬA chênh lệch: 40 : 2 = 20 quả (mỗi kho còn 50). (Bool từng điền 10 — là cả chênh lệch của đề khác.)", x: { chk: ["(7*10-3*10)/2", 20], g: "thongminh" } },
      { lab: "d) Nếu mỗi túi bớt đi 2 quả thì số quả ở kho số 1 là ___ quả.", a: "32", acc: ["32", "32 quả"], why: "Mỗi túi còn 10 − 2 = 8 quả; kho 1 có 4 túi: 4 × 8 = 32 quả. (Đừng lấy 40 − 2!)", x: { chk: ["4*(10-2)", 32], g: "thongminh" } }] },
    { no: "3a", pts: 1, k: "mc", stem: "Trong phép tính 80 − 45 = 35, số trừ là:", o: ["80", "45", "35", "Hiệu"], c: 1, why: "80 là số bị trừ, 45 là SỐ TRỪ, 35 là hiệu." },
    { no: "3b", pts: 1, k: "mc", stem: "Trong phép tính 62 − 29 = 33, số bị trừ là:", o: ["62", "29", "33", "91"], c: 0, why: "62 là SỐ BỊ TRỪ, 29 là số trừ, 33 là hiệu.", x: { g: "tinhtao" } },
    { no: 4, pts: 1, k: "parts", stem: "Viết giờ có kèm buổi (sáng / chiều / tối):", parts: [
      { lab: "a) Sáng nay, Nam đến lớp lúc 7 giờ 10 phút và ngồi chờ 20 phút thì vào học. Nam vào học lúc ___ (dạng «9 giờ 45 phút sáng»)", a: "7 giờ 30 phút sáng", acc: ["7 giờ 30 phút sáng", "7 giờ 30 sáng", "7 giờ rưỡi sáng", "7h30 sáng"], why: "7 giờ 10 phút + 20 phút = 7 giờ 30 phút. Là buổi SÁNG nên phải ghi «sáng».", x: { chk: ["10+20", 30], g: "canthan" } },
      { lab: "b) Chiều nay, bà đi chợ lúc 4 giờ 20 phút và đi mất 25 phút thì đến chợ. Bà đến chợ lúc ___ (dạng «4 giờ 45 phút chiều»)", a: "4 giờ 45 phút chiều", acc: ["4 giờ 45 phút chiều", "4 giờ 45 chiều", "16 giờ 45 phút", "16 giờ 45", "4h45 chiều"], why: "4 giờ 20 phút + 25 phút = 4 giờ 45 phút. Buổi CHIỀU nên ghi «chiều» (hoặc 16 giờ 45 phút).", x: { chk: ["20+25", 45], g: "canthan" } }] },
    { no: 5, pts: 1, k: "parts", stem: "Viết PHÉP TÍNH rồi kết quả (dạng 90 − 26 = 64):", parts: [
      { lab: "a) 15 năm nữa, ông của Hà sẽ tròn 80 tuổi. Phép tính tìm tuổi ông hiện nay: ___", a: "80 - 15 = 65 (tuổi)", acc: ["80-15=65", "80-15=65tuổi", "80 − 15 = 65"], why: "15 năm NỮA tròn 80 tuổi → bây giờ ÍT hơn: 80 − 15 = 65 (tuổi). Bài giải nào cũng phải có phép tính.", x: { chk: ["80-15", 65], g: "canthan" } },
      { lab: "b) Khối 2 có 96 bạn, Khối 1 có 79 bạn. Phép tính tìm số bạn Khối 2 nhiều hơn Khối 1: ___", a: "96 - 79 = 17 (bạn)", acc: ["96-79=17", "96-79=17bạn", "96 − 79 = 17"], why: "Nhiều hơn bao nhiêu → lấy số lớn trừ số bé: 96 − 79 = 17 (bạn).", x: { chk: ["96-79", 17], g: "canthan" } }] },
    { no: 6, pts: 1, k: "ds", stem: "Quan sát đường đi từ A đến B của 3 chú nhím (số đo ghi trên hình). Ghi Đ hoặc S. Nhớ: cộng cả đường rồi mới so, và tính lại bằng cách thứ hai trước khi đổi đáp án.", svg: trailSvg([[5, 3, 2, 4, 1], [8, 6], [15]]), parts: [
      { lab: "Chú nhím số (1) và chú nhím số (3) đi hai đường dài bằng nhau.", ok: true, why: "(1): 5 + 3 + 2 + 4 + 1 = 15 cm; (3): 15 cm → bằng nhau → ĐÚNG.", x: { chk: ["(5+3+2+4+1)===15", true] } },
      { lab: "Chú nhím số (2) đi đoạn đường dài nhất.", ok: false, why: "(2): 8 + 6 = 14 cm; (1) và (3) đều 15 cm lớn hơn → SAI.", x: { chk: ["(8+6)>15", false] } }] }
  ] }
];
const EX = id => EXAMS.find(e => e.id === id);

// ---------- chuyển các câu của đề thành câu hỏi của game ----------
function examItems(ex, nos, isNew) {
  const out = [], want = nos.map(String);
  ex.qs.filter(q => want.includes(String(q.no))).forEach(q => {
    const head = ex.noPts ? `Bài ${q.no}. ` : `Câu ${q.no} (${fp(q.pts)}đ). `, ref = ex.short + (ex.noPts ? " · bài " : " · câu ") + q.no, sv = q.svg ? { svg: q.svg } : {}, base = Object.assign({}, sv, q.rb ? { rb: true } : {});
    if (q.k === "mc") out.push(mc(head + q.stem, q.o, q.c, q.why, ref, Object.assign({}, base, q.x)));
    else if (q.k === "calc") q.parts.forEach(p => out.push(fill(head + "Đặt tính rồi tính: " + p.e.replace("-", "−") + " = ?", String(p.a), `${p.e.replace("-", "−")} = ${p.a}. Viết thẳng cột (hàng đơn vị thẳng hàng đơn vị), tính từ phải sang; nhớ «mượn» khi số bị trừ nhỏ hơn.`, ref, { chk: [p.e.replace(/ /g, ""), p.a] })));
    else if (q.k === "work") out.push(fill(head + q.stem, q.acc, q.why, ref, Object.assign({}, base, { unit: q.unit, chk: q.chk }, q.x)));
    else if (q.k === "ds") q.parts.forEach(p => out.push(ds(head + q.stem + "\n" + p.lab, p.ok, p.why, ref, Object.assign({}, base, p.x))));
    else q.parts.forEach(p => out.push(fill(head + q.stem + "\n" + p.lab.replace("___", "…"), p.acc || p.a, p.why, ref, Object.assign({}, base, p.x))));
  });
  out.forEach(it => { it.isNew = !!isNew; });
  return out;
}
// ======================= LẮP CHẶNG =======================
const CH1a = chang({ id: "e1a", name: "Cổng Đề 1 · nửa đầu", short: "Chặng 1 · Đề 1 (câu 1–7)", date: "Y HỆT ĐỀ 1 Bool đã làm (cô chấm 8)", color: "#ff7ac0", icon: "gem",
  blurb: "Nửa đầu Đề 1: số lẻ, tên gọi, ghép bìa (Bool từng đổi đáp án đúng sang sai), tiền, lịch qua năm, đếm tam giác và đếm LOẠI côn trùng.",
  secs: [["Trắc nghiệm (câu 1–5)", examItems(EX("d1"), [1, 2, 3, 4, 5]), false], ["Hình & côn trùng (câu 6–7)", examItems(EX("d1"), [6, 7]), false]] });
const CH1b = chang({ id: "e1b", name: "Cổng Đề 1 · nửa sau", short: "Chặng 2 · Đề 1 (câu 8–12)", date: "Y HỆT ĐỀ 1 Bool đã làm (cô chấm 8)", color: "#c9a0ff", icon: "gem",
  blurb: "Nửa sau Đề 1: đặt tính, giờ tối → 24 giờ và cm, bài giải «cao hơn», ba chú nhím, biểu đồ túi cam («ít hơn» và «cần cho để bằng nhau»).",
  secs: [["Đặt tính, giờ, cm (câu 8–9)", examItems(EX("d1"), [8, 9]), false], ["Bài giải, nhím, túi cam (câu 10–12)", examItems(EX("d1"), [10, 11, 12]), false]] });
const CH1 = chang({ id: "c1", name: "Cổng Đề 7", short: "Chặng 3 · Đề 7 của trường", date: "Y HỆT ĐỀ 7 Bool đã làm (cô chấm 9,25)", color: "#ff3fa4", icon: "gem",
  blurb: "Làm lại từng câu của Đề 7. Hai chỗ Bool mất điểm: đếm bông hoa có tổng cánh = nhụy (câu 5) và đếm tứ giác (câu 7).",
  secs: [["Số, tuổi, giờ, lịch (câu 1–6)", examItems(EX("d7"), [1, 2, 3, 4, 5, 6]), false], ["Hình & đặt tính (câu 7–8)", examItems(EX("d7"), [7, 8]), false], ["So sánh, ốc sên, bài giải (câu 9–11)", examItems(EX("d7"), [9, 10, 11]), false]] });
const CH2 = chang({ id: "c2", name: "Cổng Đề 8", short: "Chặng 4 · Đề 8 của trường", date: "Y HỆT ĐỀ 8 Bool đã làm (cô chấm 8,25)", color: "#b98cff", icon: "gem",
  blurb: "Làm lại Đề 8. Chú ý «mua nhiều nhất» (câu 3: còn dư 1 đô-la), tên gọi «số trừ» (câu 1b), giờ trên đồng hồ và cộng cả đường đi của kiến.",
  secs: [["Số & tên gọi (câu 1)", examItems(EX("d8"), ["1a", "1b"]), false], ["Suy luận (câu 3–5)", examItems(EX("d8"), [3, 4, 5]), false], ["Hình & đặt tính (câu 6–7)", examItems(EX("d8"), [6, 7]), false], ["Giờ & đường đi (câu 8–9)", examItems(EX("d8"), [8, "9a", "9b"]), false]] });
const CH3 = chang({ id: "c3", name: "Cổng Đề 10 · nửa đầu", short: "Chặng 5 · Đề 10 (câu 1–7)", date: "Y HỆT ĐỀ 10 Bool đã làm (cô chấm 9,5)", color: "#ffd166", icon: "gem",
  blurb: "Nửa đầu Đề 10: tên gọi phép tính, so sánh kết quả, giờ có ghi SÁNG/CHIỀU, bài giải, phân loại và đặt tính.",
  secs: [["Trắc nghiệm & giờ (câu 1–4)", examItems(EX("d10"), [1, 2, 3, 4]), false], ["Bài giải, phân loại, đặt tính (câu 5–7)", examItems(EX("d10"), [5, 6, 7]), false]] });
const CH4 = chang({ id: "c4", name: "Cổng Đề 10 · nửa sau", short: "Chặng 6 · Đề 10 (câu 8–12)", date: "Y HỆT ĐỀ 10 Bool đã làm (cô chấm 9,5)", color: "#ff8a5b", icon: "gem",
  blurb: "Nửa sau Đề 10: lịch, đường gấp khúc, đếm tứ giác, bảng câu lạc bộ, bài viết PHÉP TÍNH (cô thêm phép tính cho Bool), quy luật bi.",
  secs: [["Lịch & đường gấp khúc (câu 8–9)", examItems(EX("d10"), [8, 9]), false], ["Hình, bảng, quy luật (câu 10–12)", examItems(EX("d10"), [10, 11, "12a", "12b"]), false]] });
const CH5 = chang({ id: "c5", name: "Phiếu Lẻ A", short: "Chặng 7 · Phiếu lẻ A (trang 2)", date: "Trang 2 của một đề trường (chưa rõ số đề)", color: "#5eead4", icon: "gem",
  blurb: "Dãy số bướm, tiền «bốn tờ», đếm vật nuôi và «đúng hay sai». Chỉ có trang 2 nên câu đầu của đề này chưa có.",
  secs: [["Dãy số & tiền (câu 8–9)", examItems(EX("pa"), [8, 9]), false], ["Bảng vật nuôi (câu 11)", examItems(EX("pa"), [11, "11c"]), false]] });
const CH6 = chang({ id: "c6", name: "Phiếu Lẻ B", short: "Chặng 8 · Phiếu lẻ B (trang 2)", date: "Trang 2 của một đề trường (chưa rõ số đề)", color: "#6ec6ff", icon: "gem",
  blurb: "Đặt tính, lịch tháng 12, đếm tam giác và đoạn thẳng (Bool đếm thiếu 1 đoạn), biểu đồ tranh bánh.",
  secs: [["Đặt tính & lịch (câu 8–9)", examItems(EX("pb"), [8, 9]), false], ["Hình & biểu đồ tranh (câu 10–11)", examItems(EX("pb"), [10, 11]), false]] });
const CH7 = chang({ id: "c7", name: "LEVEL UP 1 · Mắt Đại Bàng", short: "Chặng 9 · LEVEL UP 1", date: "LEVEL UP — đếm KHÔNG SÓT (đề mới)", color: "#ff5ea0", icon: "crown",
  blurb: "Chỗ Bool dễ sai nhất: ĐẾM. Bốn lần mất điểm vì đếm thiếu (tứ giác ×2, đoạn thẳng, loại côn trùng). Hình mới, mỗi hình đếm tam giác, tứ giác, đoạn thẳng; rồi đếm loài, đếm hoa, ghép bìa.",
  secs: [["Đếm hình (hình 1–3)", examItems(EX("lu1"), [1, 2, 3], true), true], ["Đếm loài, đếm hoa, ghép bìa (bài 4–8)", examItems(EX("lu1"), [4, 5, 6, 7, 8], true), true]] });
const CH8 = chang({ id: "c8", name: "LEVEL UP 2 · Bình Tĩnh Đọc Kỹ", short: "Chặng 10 · LEVEL UP 2", date: "LEVEL UP — đọc kỹ, suy luận, trình bày (đề mới)", color: "#ff2d6b", icon: "crown",
  blurb: "Các lỗi còn lại: «mua nhiều nhất» (quên tiền dư), «cần cho để bằng nhau» (chia đôi chênh lệch), số trừ / số bị trừ, ghi SÁNG/CHIỀU, ghi phép tính trong bài giải, cộng cả đường rồi so.",
  secs: [["Mua nhiều nhất", examItems(EX("lu2"), [1], true), true], ["Chênh lệch & cho để bằng nhau", examItems(EX("lu2"), [2], true), true], ["Tên gọi & giờ có buổi", examItems(EX("lu2"), ["3a", "3b", 4], true), true], ["Viết phép tính & đường đi", examItems(EX("lu2"), [5, 6], true), true]] });
const CHANGS = [CH1a, CH1b, CH1, CH2, CH3, CH4, CH5, CH6, CH7, CH8];

// lỗi thật Bool (cô chấm) — hiển thị ở trang chủ. Cột: bài · điểm · chuyện gì xảy ra
const REPORT = [
  ["Đề 1", "8/10", "Mất ở: ghép bìa (đổi từ 9 sang 8 số), đếm loại côn trùng (3 thay vì 4), nhím (1) dài nhất, biểu đồ túi cam (ít hơn: 20 thay vì 10; cần cho: 10 thay vì 5)"],
  ["Đề 7", "9,25/10", "Đếm bông hoa (chọn 1, đúng 2) −0,5 · đếm tứ giác (3, đúng 5) −0,25"],
  ["Đề 8", "8,25/10", "«Mua nhiều nhất» quên tiền dư (18, đúng 19) −0,5 · tên gọi «số trừ» −0,5 · giờ đồng hồ −0,25 · đường đi của kiến −0,5"],
  ["Đề 10", "9,5/10", "Giờ đến nơi thiếu chữ «sáng» −0,25 · bài giải thiếu phép tính 90 − 26 = 64 −0,25"],
  ["Hai phiếu lẻ", "−0,25 · −0,5", "Đếm tứ giác (2, đúng 5) · đếm đoạn thẳng (10, đúng 11)"],
  ["Nhận ra", "mẫu chung", "Hay mất điểm ở ĐẾM (hình, loài), chuyện «cần cho / mua nhiều nhất» và các chi tiết nhỏ (buổi, đơn vị, phép tính). Hai lần đáp án đúng bị đổi thành sai."]
];
const PRINTS = [
  { id: "d1", file: "Bool-Toan-De-1-ban-in-lam-lai.pdf", ids: ["d1"], label: "Đề 1 (đề trường) — in" },
  { id: "d7", file: "Bool-Toan-De-7-ban-in.pdf", ids: ["d7"], label: "Đề 7 (đề trường) — in" },
  { id: "d8", file: "Bool-Toan-De-8-ban-in.pdf", ids: ["d8"], label: "Đề 8 (đề trường) — in" },
  { id: "d10", file: "Bool-Toan-De-10-ban-in.pdf", ids: ["d10"], label: "Đề 10 (đề trường) — in" },
  { id: "pl", file: "Bool-Toan-Phieu-le-A-B-ban-in.pdf", ids: ["pa", "pb"], label: "Phiếu lẻ A + B — in" },
  { id: "lu", file: "Bool-Toan-Level-Up-1-2-ban-in.pdf", ids: ["lu1", "lu2"], label: "LEVEL UP 1 + 2 — in" },
  { id: "key", file: "Bool-Toan-Dap-an-cuoi-ky-bai-lam.pdf", ids: ["d1", "d7", "d8", "d10", "pa", "pb", "lu1", "lu2"], label: "Đáp án + lời giải (cho mẹ)" }
];

// ---------- bộ dựng chặng ----------
function chang(o) {
  const items = [], sections = [];
  o.secs.forEach(([name, list, nw]) => { const a = items.length; list.forEach(it => { it.isNew = !!nw; items.push(it); }); sections.push([name, a, items.length]); });
  items.forEach(it => { if (it.ref) it.ref = it.ref.replace(/ · Bool.*$/, ""); });
  items.forEach((it, i) => { it.n = i + 1; it.id = o.id + "-" + (i + 1); });
  return Object.assign({}, o, { items, sections });
}
