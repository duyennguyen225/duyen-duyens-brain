// DỮ LIỆU GAME "Sở Thú Biểu Đồ — Toán Tuần 11 (Statistics)" (Bool, lớp 2CI3). Tách khỏi khung trang (index.html).
// 5 chặng ≤20 câu: C1 phiếu Q1–Q4 · C2 phiếu Q5–Q7 · C3 Venn số cạnh + and/or/NOT (đề mới nhắm LỖI THẬT) · C4 Carroll/tally/pictogram/block graph đề mới · C5 tổng hợp.
// NGUỒN: raw/bool/2026-11-25-math-w11-revision-unit4-9-drive-snapshot.md (phiếu Week 11 Unit 4 & 9, cô chấm 25/30; mất 5đ ở Q5 Venn).
// Kiểm máy bằng tools/check-data.js: cnt (đếm theo điều kiện), sel (chọn số theo điều kiện), place (vùng Venn), gcount (đếm hình lưới), chk (phép tính).
const GEMS = {
  canthan:   { name: "Hồng Ngọc Cẩn Thận",   color: "#ff3fa4", why: "đọc kỹ điều kiện, viết đúng từng chữ" },
  kiennhan:  { name: "Tím Lilac Kiên Nhẫn",   color: "#b98cff", why: "đếm đúng, nhớ đúng số" },
  tinhmat:   { name: "Vàng Tinh Mắt",         color: "#ffd166", why: "nhìn hình, đếm đúng" },
  tinhtao:   { name: "Lam Ngọc Tỉnh Táo",     color: "#6ec6ff", why: "đọc kỹ đề, chọn đúng" },
  thongminh: { name: "Ngọc Bích Thông Minh",  color: "#5eead4", why: "suy luận, nâng cao" }
};

// ---------- hàm dựng câu ----------
const mc   = (q, o, c, why, ref, x) => Object.assign({ k: "mc", g: "tinhtao", max: 1, q, o, c, why, ref }, x || {});
const fill = (q, accept, why, ref, x) => Object.assign({ k: "fill", g: "kiennhan", max: 1, q, accept: [].concat(accept), why, ref }, x || {});
const DS = ["Đúng", "Sai"];
const ds = (q, isTrue, why, ref, x) => mc(q, DS, isTrue ? 0 : 1, why, ref, x);

// ---------- hình SVG (chỉ vẽ dữ kiện của đề, không vẽ sẵn đáp án) ----------
const SV = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" xmlns="http://www.w3.org/2000/svg" font-family="'Segoe UI',Roboto,Arial,sans-serif" style="max-height:none">${inner}</svg>`;
const TX = (x, y, s, sz, fill, anchor, w) => `<text x="${x}" y="${y}" font-size="${sz || 13}" fill="${fill || '#2b2b3a'}" text-anchor="${anchor || 'middle'}" font-weight="${w || 700}">${s}</text>`;
const EM = (x, y, e, sz) => { sz = sz || 24; return `<text x="${x}" y="${y + sz * 0.36}" font-size="${sz}" text-anchor="middle">${e}</text>`; };

// bảng số cạnh (kiểm bằng máy ở check-data.js với bảng độc lập)
const SIDES = { Triangle: 3, Square: 4, Rectangle: 4, Pentagon: 5, Hexagon: 6, Octagon: 8 };
const SCOL = { Triangle: "#ffb3c7", Square: "#bfe3ff", Rectangle: "#c9f2c7", Pentagon: "#ffe29a", Hexagon: "#d9c2ff", Octagon: "#ffc9a8" };
function shp(name, cx, cy, r) {
  const f = SCOL[name], st = `fill="${f}" stroke="#2b2b3a" stroke-width="2"`;
  if (name === "Square") return `<rect x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" ${st}/>`;
  if (name === "Rectangle") return `<rect x="${cx - r * 1.4}" y="${cy - r * 0.8}" width="${2.8 * r}" height="${1.6 * r}" ${st}/>`;
  const n = SIDES[name], rot = name === "Hexagon" ? 0 : name === "Octagon" ? Math.PI / 8 : -Math.PI / 2, pts = [];
  for (let i = 0; i < n; i++) { const a = rot + i * 2 * Math.PI / n; pts.push((cx + r * Math.cos(a)).toFixed(1) + "," + (cy + r * Math.sin(a)).toFixed(1)); }
  return `<polygon points="${pts.join(" ")}" ${st}/>`;
}
function shapesRow(list, cap) {         // hàng hình có tên (không ghi số cạnh)
  const W = list.length * 84; let s = "";
  list.forEach((n, i) => s += shp(n, 42 + i * 84, 34, 24) + TX(42 + i * 84, 78, n, 12));
  return SV(W, 88 + (cap ? 16 : 0), s + (cap ? TX(W / 2, 100, cap, 12, "#6b7080") : ""));
}
const F = s => new Function("n", "return " + s);
const val = v => typeof v === "number" ? v : SIDES[v];
const RGN = ["Chỉ vòng bên trái", "Chỉ vòng bên phải", "Phần giao của hai vòng", "Ngoài cả hai vòng"];
const regionOf = (v, c1, c2) => { const a = F(c1)(val(v)), b = F(c2)(val(v)); return a && b ? 2 : a ? 0 : b ? 1 : 3; };
function venn(l1, l2, pl) {              // sơ đồ Venn 2 vòng; pl = {a: chỉ trái, ab: giao, b: chỉ phải, out: ngoài}
  pl = pl || {}; let s = `<rect x="2" y="2" width="418" height="262" rx="10" fill="none" stroke="#9aa0b0" stroke-dasharray="4 3"/>` +
    `<circle cx="145" cy="130" r="95" fill="#d4ebff" fill-opacity=".45" stroke="#2a7fba" stroke-width="3"/><circle cx="275" cy="130" r="95" fill="#ffd9ea" fill-opacity=".45" stroke="#c2185b" stroke-width="3"/>` +
    TX(105, 20, l1, 12, "#2a7fba") + TX(315, 20, l2, 12, "#c2185b");
  const item = (v, x, y) => SIDES[v] ? shp(v, x, y, 11) : TX(x, y + 5, v, 15);
  const put = (list, x0, x1, yc, sp) => { if (!list || !list.length) return ""; const cap = Math.max(1, Math.floor((x1 - x0) / sp)), rows = Math.ceil(list.length / cap); let o = "";
    list.forEach((v, i) => { const r = Math.floor(i / cap), inRow = Math.min(cap, list.length - r * cap), c = i % cap; o += item(v, (x0 + x1) / 2 + (c - (inRow - 1) / 2) * sp, yc + (r - (rows - 1) / 2) * 34); }); return o; };
  s += put(pl.a, 55, 175, 130, 40) + put(pl.ab, 185, 235, 130, 50) + put(pl.b, 245, 365, 130, 40) + put(pl.out, 14, 150, 250, 34);
  return SV(422, 266, s);
}
function vennOf(items, l1, c1, l2, c2) { // tự xếp các phần tử vào vùng theo điều kiện (kiểm độc lập bằng check-data)
  const pl = { a: [], b: [], ab: [], out: [] };
  items.forEach(v => { const r = regionOf(v, c1, c2); (r === 0 ? pl.a : r === 1 ? pl.b : r === 2 ? pl.ab : pl.out).push(v); });
  return venn(l1, l2, pl);
}
const hdrLines = t => { const out = []; let cur = ""; t.split(" ").forEach(w => { if ((cur + " " + w).trim().length > 13 && cur) { out.push(cur); cur = w; } else cur = (cur + " " + w).trim(); }); out.push(cur); return out; };
function carroll(cols, rows, cells) {    // Carroll 2×2; cells[r][c] = mảng dòng chữ/emoji
  const W = 420, HW = 108, CWd = 156; let s = ""; let y = 30;
  s += TX(HW + CWd / 2, 20, cols[0], 13, "#2a7fba") + TX(HW + CWd * 1.5, 20, cols[1], 13, "#c2185b");
  rows.forEach((rn, r) => { const mx = Math.max(1, ...cells[r].map(c => c.length)), rh = Math.max(46, mx * 22 + 14);
    s += `<rect x="2" y="${y}" width="${W - 4}" height="${rh}" fill="none" stroke="#2b2b3a" stroke-width="2"/>` + hdrLines(rn).map((t, k, a) => TX(HW / 2, y + rh / 2 + 4 + (k - (a.length - 1) / 2) * 15, t, 12, "#2b2b3a")).join("");
    cells[r].forEach((c, ci) => c.forEach((t, k) => s += TX(HW + CWd * ci + CWd / 2, y + 22 + k * 22 - ((c.length - 1) * 22) / 2 + (rh / 2 - 22) , t, 13, "#2b2b3a", "middle", 600)));
    y += rh; });
  s += `<line x1="${HW}" y1="2" x2="${HW}" y2="${y}" stroke="#2b2b3a" stroke-width="2"/><line x1="${HW + CWd}" y1="2" x2="${HW + CWd}" y2="${y}" stroke="#2b2b3a" stroke-width="2"/><rect x="2" y="2" width="${W - 4}" height="${y - 2}" fill="none" stroke="#2b2b3a" stroke-width="2"/>`;
  return SV(W, y + 6, s);
}
function chips(list) {                   // dãy số cần xếp
  let s = ""; list.forEach((v, i) => s += `<rect x="${4 + i * 50}" y="4" width="44" height="30" rx="15" fill="#fff2bf" stroke="#a77b00" stroke-width="2"/>` + TX(26 + i * 50, 25, v, 15, "#5a4300"));
  return SV(list.length * 50 + 8, 40, s);
}
function pict(rows, key, cap) {          // pictogram; rows = [[nhãn, số, emoji]]
  const L = 108, U = 30, mx = Math.max(...rows.map(r => r[1])); let s = "";
  rows.forEach(([lb, n, e], i) => { const y = 6 + i * 36; s += `<rect x="2" y="${y}" width="${L + mx * U + 10}" height="34" fill="#fff" stroke="#9aa0b0"/>` + TX(8, y + 22, lb, 13, "#2b2b3a", "start"); for (let k = 0; k < n; k++) s += EM(L + 14 + k * U, y + 17, e, 22); });
  const H = rows.length * 36 + 12;
  return SV(L + mx * U + 14, H + 22, s + TX(8, H + 14, key, 12, "#6b7080", "start"));
}
function block(data, cells) {            // block graph (cột ô), không ghi số; cells = số ô tối đa của cột
  const U = 22, bw = 42, gap = 18; let s = "", H = cells * U;
  data.forEach(([lb, n], i) => { const x = 14 + i * (bw + gap); for (let k = 0; k < cells; k++) { const y = H + 6 - (k + 1) * U; s += `<rect x="${x}" y="${y}" width="${bw}" height="${U}" fill="${k < n ? '#b5b8c4' : '#fff'}" stroke="#2b2b3a" stroke-width="1.5"/>`; } s += TX(x + bw / 2, H + 24, lb, 11); });
  return SV(14 + data.length * (bw + gap), H + 32, s + `<line x1="6" y1="${H + 6}" x2="${14 + data.length * (bw + gap) - 8}" y2="${H + 6}" stroke="#2b2b3a" stroke-width="3"/>`);
}
function tally(rows) {                   // tally; rows = [[nhãn, số]]
  let s = ""; rows.forEach(([lb, n], i) => { const y = 6 + i * 40; s += `<rect x="2" y="${y}" width="${112 + Math.ceil(n / 5) * 40 + 20}" height="36" fill="#fff" stroke="#9aa0b0"/>` + TX(8, y + 24, lb, 13, "#2b2b3a", "start");
    let x = 112; for (let g = 0; g < Math.floor(n / 5); g++) { for (let k = 0; k < 4; k++) s += `<line x1="${x + k * 7}" y1="${y + 6}" x2="${x + k * 7}" y2="${y + 30}" stroke="#2b2b3a" stroke-width="2.5"/>`; s += `<line x1="${x - 4}" y1="${y + 26}" x2="${x + 28}" y2="${y + 10}" stroke="#2b2b3a" stroke-width="2.5"/>`; x += 40; }
    for (let k = 0; k < n % 5; k++) s += `<line x1="${x + k * 7}" y1="${y + 6}" x2="${x + k * 7}" y2="${y + 30}" stroke="#2b2b3a" stroke-width="2.5"/>`; });
  return SV(112 + 6 * 40 + 20, rows.length * 40 + 10, s);
}
// lưới hình (Q3 phiếu): C = hình trụ, S = sao 6 cánh, H = lục giác — dựng lại từ bảng cô chấm (6 · 8 · 9 = 23)
const GRID = ["HCSHSC", "CHSHSH", "SHHSCS", "CHSHC"];
function gridSvg() {
  const D = {
    C: (x, y) => `<rect x="${x - 15}" y="${y - 9}" width="30" height="20" fill="#9aa0b0" stroke="#2b2b3a" stroke-width="2"/><ellipse cx="${x}" cy="${y - 9}" rx="15" ry="6" fill="#c9ccd6" stroke="#2b2b3a" stroke-width="2"/><ellipse cx="${x}" cy="${y + 11}" rx="15" ry="6" fill="#9aa0b0" stroke="#2b2b3a" stroke-width="2"/>`,
    S: (x, y) => `<polygon points="${x},${y - 17} ${x + 15},${y + 9} ${x - 15},${y + 9}" fill="#555" stroke="#2b2b3a" stroke-width="1.5"/><polygon points="${x},${y + 17} ${x + 15},${y - 9} ${x - 15},${y - 9}" fill="#555" stroke="#2b2b3a" stroke-width="1.5"/>`,
    H: (x, y) => { const p = []; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; p.push((x + 17 * Math.cos(a)).toFixed(1) + "," + (y + 17 * Math.sin(a)).toFixed(1)); } return `<polygon points="${p.join(" ")}" fill="#333" stroke="#2b2b3a" stroke-width="2"/>`; }
  };
  let s = `<rect x="2" y="2" width="270" height="${GRID.length * 46 + 8}" fill="#fff" stroke="#2b2b3a" stroke-width="2"/>`;
  GRID.forEach((row, r) => [...row].forEach((c, i) => s += D[c](24 + i * 44, 28 + r * 46)));
  return SV(276, GRID.length * 46 + 12, s);
}

function stack(a, b) {                  // xếp 2 SVG theo chiều dọc thành 1 SVG (khung .mfig đặt cạnh nhau nếu để rời)
  const dim = t => { const m = /viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/.exec(t); return [+m[1], +m[2]]; };
  const inner = t => t.slice(t.indexOf(">") + 1, t.lastIndexOf("</svg>"));
  const [wa, ha] = dim(a), [wb, hb] = dim(b), W = Math.max(wa, wb);
  return SV(W, ha + hb + 6, `<svg x="${(W - wa) / 2}" y="0" width="${wa}" height="${ha}" viewBox="0 0 ${wa} ${ha}">${inner(a)}</svg><svg x="${(W - wb) / 2}" y="${ha + 6}" width="${wb}" height="${hb}" viewBox="0 0 ${wb} ${hb}">${inner(b)}</svg>`);
}

// ---------- bộ dựng chặng ----------
function chang(o) {
  const items = [], sections = [];
  o.secs.forEach(([name, list, nw]) => { const a = items.length; list.forEach(it => { it.isNew = !!nw; items.push(it); }); sections.push([name, a, items.length]); });
  items.forEach((it, i) => { it.n = i + 1; it.id = o.id + "-" + (i + 1); });
  return Object.assign({}, o, { items, sections });
}
const P = (q, x) => "Phiếu Week 11 Unit 4 & 9 · Q" + q + (x ? " " + x : "");
const L1 = "Fewer than 6 sides", L2 = "Even number of sides";
const C1S = "n<6", C2S = "n%2==0";
const SIX = ["Square", "Triangle", "Rectangle", "Pentagon", "Hexagon", "Octagon"];
function place(name, c1, c2, l1, l2, ord, why, ref, x) {
  const r = regionOf(name, c1, c2);
  return mc("Hình " + name + " đặt vào đâu trong sơ đồ Venn này?", ord.map(i => RGN[i]), ord.indexOf(r), why, ref, Object.assign({ svg: venn(l1, l2), place: [name, c1, c2], g: "tinhtao" }, x || {}));
}

// =====================================================================
// CHẶNG 1 — PHIẾU Q1–Q4 (Carroll, tally, pictogram)
// =====================================================================
const carrollAnimals = carroll(["Can fly", "Cannot fly"], ["Has two legs", "Has more than two legs"],
  [[["🐦 hummingbird"], ["🐧 penguin"]], [["🪰 dragonfly", "🐞 ladybird"], ["🐛 centipede", "🦎 iguana", "🕷 spider"]]]);
const nums2 = [64, 5, 12, 52, 38, 57];
const sortSvg = stack(chips(nums2), carroll(["Less than 50", "50 or more"], ["Even", "Odd"], [[[], []], [[], []]]));
const A1 = [
  fill("Dùng sơ đồ Carroll: có BAO NHIÊU con vật KHÔNG bay được (cannot fly) VÀ có nhiều hơn hai chân (more than two legs)?", "3", "Ô “Cannot fly” × “Has more than two legs”: centipede, iguana, spider → 3 con.", P(1, "a"), { svg: carrollAnimals, g: "tinhmat" }),
  fill("Dùng sơ đồ Carroll: có BAO NHIÊU con vật có hai chân (has two legs)?", "2", "Hàng “Has two legs”: hummingbird và penguin → 2 con.", P(1, "b"), { svg: carrollAnimals, g: "tinhmat" }),
  fill("Xếp các số vào Carroll. Số CHẴN và NHỎ HƠN 50 (Even, Less than 50) là những số nào? (ghi cách nhau dấu phẩy)", ["12, 38", "38, 12"], "Chẵn = tận cùng 0, 2, 4, 6, 8: 64, 12, 52, 38. Trong đó nhỏ hơn 50: 12 và 38.", P(2), { svg: sortSvg, sel: [nums2, "n%2==0&&n<50"], g: "kiennhan" }),
  fill("Số CHẴN và 50 TRỞ LÊN (Even, 50 or more) là những số nào? (ghi cách nhau dấu phẩy)", ["52, 64", "64, 52"], "Chẵn: 64, 12, 52, 38. Từ 50 trở lên: 64 và 52.", P(2), { svg: sortSvg, sel: [nums2, "n%2==0&&n>=50"], g: "kiennhan" }),
  fill("Số LẺ và NHỎ HƠN 50 (Odd, Less than 50) là số nào?", "5", "Lẻ = tận cùng 1, 3, 5, 7, 9: 5 và 57. Nhỏ hơn 50 chỉ có 5.", P(2), { svg: sortSvg, sel: [nums2, "n%2==1&&n<50"] }),
  fill("Số LẺ và 50 TRỞ LÊN (Odd, 50 or more) là số nào?", "57", "Lẻ: 5 và 57. Từ 50 trở lên: 57.", P(2), { svg: sortSvg, sel: [nums2, "n%2==1&&n>=50"] }),
  fill("Dùng tally: có bao nhiêu hình TRỤ (cylinder) trong tranh?", "6", "Đếm từng hình trụ trong lưới: 6 (một bó tally 𝍸 và 1 gạch lẻ).", P(3, "a"), { svg: gridSvg(), gcount: ["C", 6], g: "tinhmat" }),
  fill("Có bao nhiêu hình SAO 6 cánh (star) trong tranh?", "8", "Đếm: 8 (một bó 5 và 3 gạch lẻ).", P(3, "a"), { svg: gridSvg(), gcount: ["S", 8], g: "tinhmat" }),
  fill("Có bao nhiêu hình LỤC GIÁC (hexagon) trong tranh?", "9", "Đếm: 9 (một bó 5 và 4 gạch lẻ).", P(3, "a"), { svg: gridSvg(), gcount: ["H", 9], g: "tinhmat" }),
  fill("Tất cả có bao nhiêu hình (in total)?", "23", "6 + 8 + 9 = 23.", P(3, "b"), { chk: ["6+8+9", 23], svg: gridSvg(), g: "kiennhan" }),
  fill("Hình nào được ghi lại NHIỀU nhất (the most)? (ghi tên tiếng Anh)", ["hexagon", "hexagons"], "9 lục giác nhiều hơn 8 sao và 6 trụ → hexagon.", P(3, "c"), { sp: true, g: "canthan" }),
  fill("Có bao nhiêu lục giác NHIỀU HƠN hình trụ?", "3", "9 − 6 = 3.", P(3, "d"), { chk: ["9-6", 3] }),
  mc("Hình sao có 8 hình. Cách vẽ tally ĐÚNG cho số 8 là:", ["1 bó 5 gạch (có gạch chéo) + 3 gạch lẻ", "8 gạch thẳng hàng, không gom bó", "2 bó 5 gạch", "1 bó 5 gạch + 4 gạch lẻ"], 0, "Tally gom từng 5 (4 gạch thẳng + 1 gạch chéo): 8 = 5 + 3 → 1 bó + 3 gạch lẻ.", P(3, "a"), { g: "tinhtao" }),
  fill("Pictogram sách bán trong một ngày (1 hình = 1 quyển). Bán được bao nhiêu quyển sách Science?", "6", "Đếm 6 hình ở hàng Science.", P(4, "a"), { svg: pict([["Fiction", 4, "📕"], ["Science", 6, "📕"], ["History", 3, "📕"], ["Comics", 5, "📕"]], "Key: 1 hình = 1 quyển"), g: "tinhmat" }),
  fill("Bán quyển truyện tranh (Comics) NHIỀU hơn truyện Fiction bao nhiêu quyển?", "1", "Comics 5, Fiction 4 → 5 − 4 = 1.", P(4, "b"), { chk: ["5-4", 1], svg: pict([["Fiction", 4, "📕"], ["Science", 6, "📕"], ["History", 3, "📕"], ["Comics", 5, "📕"]], "Key: 1 hình = 1 quyển") })
];

// =====================================================================
// CHẶNG 2 — PHIẾU Q5–Q7 (Venn số cạnh, pictogram thú, block graph) — Q5 là chỗ Bool mất 5 điểm
// =====================================================================
const RO = stack(shapesRow(SIX), venn(L1, L2));
const A2 = [
  place("Hexagon", C1S, C2S, L1, L2, [2, 0, 1, 3], "Hexagon có 6 cạnh. 6 KHÔNG nhỏ hơn 6 → không ở vòng “Fewer than 6”; 6 là số chẵn → ở vòng “Even”. Vậy chỉ vòng bên phải. (Cô đã sửa lỗi này của Bool: hexagon bị trừ 0,5đ.)", P(5, "nối hình")),
  place("Square", C1S, C2S, L1, L2, [3, 2, 0, 1], "Square có 4 cạnh: 4 < 6 và 4 là số chẵn → thuộc CẢ HAI vòng → phần giao.", P(5, "nối hình")),
  place("Triangle", C1S, C2S, L1, L2, [1, 3, 0, 2], "Triangle có 3 cạnh: 3 < 6 nhưng 3 là số lẻ → chỉ vòng “Fewer than 6”.", P(5, "nối hình")),
  place("Octagon", C1S, C2S, L1, L2, [0, 3, 2, 1], "Octagon có 8 cạnh: 8 không nhỏ hơn 6, nhưng là số chẵn → chỉ vòng “Even”.", P(5, "nối hình")),
  fill("Có bao nhiêu hình có ÍT HƠN 6 cạnh (fewer than 6 sides)?", "4", "Square 4, Triangle 3, Rectangle 4, Pentagon 5 → 4 hình. (Hexagon 6 và Octagon 8 không nhỏ hơn 6.) Cô đã sửa lỗi này của Bool (viết 2 → 4).", P(5, "a"), { svg: RO, cnt: [SIX, "n<6", 4], g: "kiennhan" }),
  fill("Có bao nhiêu hình KHÔNG có số cạnh chẵn (NOT even number of sides)?", "2", "Số cạnh lẻ: Triangle 3 và Pentagon 5 → 2 hình. (NOT even = ngoài vòng “Even”.) Cô đã sửa lỗi này của Bool (viết 5 → 2).", P(5, "b"), { svg: RO, cnt: [SIX, "n%2==1", 2], g: "kiennhan" }),
  fill("Có bao nhiêu hình có ít hơn 6 cạnh VÀ có số cạnh chẵn (fewer than 6 AND even)?", "2", "“AND” = phần GIAO của hai vòng: Square và Rectangle → 2 hình. Cô đã sửa lỗi này của Bool (viết 4 → 2).", P(5, "c"), { svg: RO, cnt: [SIX, "n<6&&n%2==0", 2], g: "kiennhan" }),
  fill("Có bao nhiêu hình có ít hơn 6 cạnh HOẶC có số cạnh chẵn (fewer than 6 OR even)?", "6", "“OR” = cả hai vòng gộp lại (hai phần riêng + phần giao): Triangle, Pentagon / Hexagon, Octagon / Square, Rectangle → 6 hình, chính là TẤT CẢ các hình. (Bool từng viết 3.)", P(5, "d"), { svg: RO, cnt: [SIX, "n<6||n%2==0", 6], g: "thongminh" }),
  fill("Có tất cả bao nhiêu hình (altogether)?", "6", "Square, Triangle, Rectangle, Pentagon, Hexagon, Octagon → 6.", P(5, "e"), { chk: ["1+1+1+1+1+1", 6] }),
  fill("Pictogram thú ở sở thú yêu thích (1 hình = 1 bạn). Có bao nhiêu bạn chọn Voi (Elephant) ÍT HƠN chọn Khỉ (Monkey)?", "2", "Khỉ 6, Voi 4 → 6 − 4 = 2.", P(6, "a"), { chk: ["6-4", 2], svg: pict([["Lion", 5, "🦁"], ["Monkey", 6, "🐒"], ["Elephant", 4, "🐘"], ["Giraffe", 4, "🦒"]], "Key: 1 hình = 1 bạn") }),
  fill("TỔNG số bạn chọn Sư tử (Lion) HOẶC Hươu cao cổ (Giraffe) là bao nhiêu?", "9", "5 + 4 = 9.", P(6, "b"), { chk: ["5+4", 9], svg: pict([["Lion", 5, "🦁"], ["Monkey", 6, "🐒"], ["Elephant", 4, "🐘"], ["Giraffe", 4, "🦒"]], "Key: 1 hình = 1 bạn") }),
  fill("Con vật nào được yêu thích NHẤT (most favourite)? (ghi tên tiếng Anh)", ["monkey", "monkeys"], "Khỉ có 6 hình — nhiều nhất.", P(6, "c"), { sp: true, g: "canthan", svg: pict([["Lion", 5, "🦁"], ["Monkey", 6, "🐒"], ["Elephant", 4, "🐘"], ["Giraffe", 4, "🦒"]], "Key: 1 hình = 1 bạn") }),
  fill("Block graph thú cưng: có bao nhiêu bạn thích thỏ (rabbit)?", "9", "Đếm 9 ô tô xám ở cột rabbit.", P(7, "b"), { svg: block([["cat", 5], ["dog", 7], ["bird", 3], ["fish", 4], ["rabbit", 9], ["hamster", 2]], 10), g: "tinhmat" }),
  fill("Có bao nhiêu bạn thích chó (dog) NHIỀU HƠN thích cá (fish)?", "3", "Dog 7, fish 4 → 7 − 4 = 3.", P(7, "c"), { chk: ["7-4", 3], svg: block([["cat", 5], ["dog", 7], ["bird", 3], ["fish", 4], ["rabbit", 9], ["hamster", 2]], 10) }),
  fill("Có bao nhiêu bạn thích cá (fish) ÍT HƠN thích mèo (cat)?", "1", "Cat 5, fish 4 → 5 − 4 = 1.", P(7, "d"), { chk: ["5-4", 1], svg: block([["cat", 5], ["dog", 7], ["bird", 3], ["fish", 4], ["rabbit", 9], ["hamster", 2]], 10) }),
  fill("Con vật nào có đúng 3 phiếu (3 votes)? (ghi tên tiếng Anh)", "bird", "Cột bird có 3 ô.", P(7, "e"), { sp: true, g: "canthan", svg: block([["cat", 5], ["dog", 7], ["bird", 3], ["fish", 4], ["rabbit", 9], ["hamster", 2]], 10) }),
  fill("Con vật nào được thích NHẤT (liked the most)? (ghi tên tiếng Anh)", "rabbit", "Rabbit có 9 ô — cột cao nhất.", P(7, "f"), { sp: true, g: "canthan", svg: block([["cat", 5], ["dog", 7], ["bird", 3], ["fish", 4], ["rabbit", 9], ["hamster", 2]], 10) })
];

// =====================================================================
// CHẶNG 3 — CẦU VENN SỐ CẠNH (đề mới nhắm lỗi thật: số cạnh chẵn/lẻ; đếm theo điều kiện; and / or / NOT)
// =====================================================================
const B3 = [
  fill("Hexagon có ___ cạnh.", "6", "Hexa- nghĩa là 6. Hexagon có 6 cạnh.", "Đề mới · số cạnh", { svg: shapesRow(["Hexagon"]), g: "kiennhan" }),
  fill("Octagon có ___ cạnh.", "8", "Octa- nghĩa là 8 (như bạch tuộc có 8 chân). Octagon có 8 cạnh.", "Đề mới · số cạnh", { svg: shapesRow(["Octagon"]) }),
  mc("Hình nào có số cạnh LẺ?", ["Square", "Hexagon", "Pentagon", "Octagon"], 2, "Square 4, Hexagon 6, Octagon 8 đều chẵn. Pentagon 5 cạnh → lẻ.", "Đề mới · số cạnh", { svg: shapesRow(["Square", "Hexagon", "Pentagon", "Octagon"]) }),
  mc("Hình nào có số cạnh CHẴN và NHIỀU hơn 5 cạnh?", ["Pentagon", "Triangle", "Square", "Hexagon"], 3, "Hexagon 6 cạnh: chẵn và lớn hơn 5. Pentagon 5 (lẻ), Triangle 3 (lẻ), Square 4 (chẵn nhưng không hơn 5).", "Đề mới · số cạnh", { svg: shapesRow(["Pentagon", "Triangle", "Square", "Hexagon"]) }),
  ds("“Hexagon có số cạnh chẵn.”", true, "6 là số chẵn → ĐÚNG. (Cô đã sửa lỗi hexagon của Bool ở sơ đồ Venn.)", "Đề mới · số cạnh", { g: "thongminh" }),
  ds("“Pentagon có số cạnh chẵn.”", false, "Pentagon có 5 cạnh; 5 là số lẻ → SAI.", "Đề mới · số cạnh"),
  place("Pentagon", C1S, C2S, L1, L2, [3, 1, 2, 0], "Pentagon 5 cạnh: 5 < 6 (trong vòng Fewer than 6), 5 là số lẻ (không ở vòng Even) → chỉ vòng bên trái.", "Đề mới · đặt đúng vùng"),
  place("Octagon", C1S, C2S, L1, L2, [1, 0, 3, 2], "Octagon 8 cạnh: không nhỏ hơn 6, nhưng chẵn → chỉ vòng bên phải (Even).", "Đề mới · đặt đúng vùng"),
  place("Rectangle", C1S, C2S, L1, L2, [0, 2, 1, 3], "Rectangle 4 cạnh: 4 < 6 và 4 chẵn → phần giao của hai vòng.", "Đề mới · đặt đúng vùng"),
  place("Hexagon", C1S, C2S, L1, L2, [2, 3, 1, 0], "Hexagon 6 cạnh: 6 không nhỏ hơn 6 nhưng 6 chẵn → chỉ vòng bên phải. Đây là hình Bool đã đặt sai trên phiếu — nhớ: “fewer than 6” KHÔNG gồm 6!", "Đề mới · đặt đúng vùng"),
  fill("Venn đã xếp xong. Có bao nhiêu hình trong vòng “Fewer than 6 sides” (tính cả phần giao)?", "4", "Vòng trái gồm phần riêng (Triangle, Pentagon) + phần giao (Square, Rectangle) = 4.", "Đề mới · đếm theo điều kiện", { svg: vennOf(SIX, L1, C1S, L2, C2S), cnt: [SIX, "n<6", 4], g: "kiennhan" }),
  fill("Có bao nhiêu hình KHÔNG có số cạnh chẵn (NOT even)?", "2", "NOT even = số cạnh lẻ = ngoài vòng bên phải: Triangle và Pentagon → 2.", "Đề mới · NOT", { svg: vennOf(SIX, L1, C1S, L2, C2S), cnt: [SIX, "n%2==1", 2], g: "canthan" }),
  fill("Có bao nhiêu hình có ít hơn 6 cạnh VÀ số cạnh chẵn (and)?", "2", "AND = phần giao: Square và Rectangle → 2.", "Đề mới · and", { svg: vennOf(SIX, L1, C1S, L2, C2S), cnt: [SIX, "n<6&&n%2==0", 2], g: "canthan" }),
  fill("Có bao nhiêu hình có ít hơn 6 cạnh HOẶC số cạnh chẵn (or)?", "6", "OR = cả hai vòng gộp lại: 2 (chỉ trái) + 2 (giao) + 2 (chỉ phải) = 6.", "Đề mới · or", { svg: vennOf(SIX, L1, C1S, L2, C2S), cnt: [SIX, "n<6||n%2==0", 6], g: "thongminh" }),
  fill("Có bao nhiêu hình có số cạnh chẵn nhưng KHÔNG ít hơn 6 cạnh?", "2", "Chẵn mà không nhỏ hơn 6: chỉ vòng bên phải → Hexagon và Octagon → 2.", "Đề mới · NOT + and", { svg: vennOf(SIX, L1, C1S, L2, C2S), cnt: [SIX, "n%2==0&&!(n<6)", 2], g: "thongminh" }),
  mc("Trong sơ đồ Venn, câu hỏi có từ “AND” (và) nghĩa là đếm phần nào?", ["Phần giao của hai vòng", "Hai vòng gộp lại", "Chỉ vòng bên trái", "Ngoài hai vòng"], 0, "AND: phải đúng CẢ HAI điều kiện → phần giao (chỗ hai vòng chồng lên nhau).", "Đề mới · and / or"),
  mc("Câu hỏi có từ “OR” (hoặc) nghĩa là đếm phần nào?", ["Chỉ phần giao", "Ngoài hai vòng", "Hai vòng gộp lại (hai phần riêng + phần giao)", "Chỉ vòng bên phải"], 2, "OR: chỉ cần đúng MỘT trong hai điều kiện (hoặc cả hai) → đếm cả hai vòng gộp lại.", "Đề mới · and / or"),
  fill("Mỗi hình trong bài đều thuộc ít nhất một vòng, nên số hình “fewer than 6 OR even” bằng số hình altogether là ___", "6", "6 hình, không hình nào nằm ngoài cả hai vòng → OR = 6.", "Đề mới · or", { svg: vennOf(SIX, L1, C1S, L2, C2S), cnt: [SIX, "true", 6], g: "thongminh" })
];

// =====================================================================
// CHẶNG 4 — RỪNG BIỂU ĐỒ (Carroll, tally, pictogram, block graph — đề mới)
// =====================================================================
const nums4 = [14, 47, 36, 61, 28, 55, 72, 33];
const S4 = stack(chips(nums4), carroll(["Less than 50", "50 or more"], ["Even", "Odd"], [[[], []], [[], []]]));
const COLC = carroll(["Red", "Not red"], ["Circle", "Square"], [[["🔴 🔴 🔴"], ["🔵 🟢"]], [["🟥 🟥"], ["🟦"]]]);
const FR = tally([["Apple", 7], ["Banana", 4], ["Orange", 9], ["Grape", 5]]);
const IC = pict([["Vanilla", 6, "🍦"], ["Chocolate", 8, "🍦"], ["Strawberry", 3, "🍦"], ["Mango", 5, "🍦"]], "Key: 1 hình = 1 bạn");
const SP = block([["football", 8], ["swimming", 5], ["tennis", 3], ["cycling", 6]], 10);
const B4 = [
  fill("Xếp 8 số vào Carroll. Có bao nhiêu số CHẴN và NHỎ HƠN 50?", "3", "Chẵn: 14, 36, 28, 72. Nhỏ hơn 50: 14, 36, 28 → 3 số.", "Đề mới · Carroll số", { svg: S4, cnt: [nums4, "n%2==0&&n<50", 3], g: "kiennhan" }),
  fill("Những số LẺ và 50 TRỞ LÊN là số nào? (ghi cách nhau dấu phẩy)", ["55, 61", "61, 55"], "Lẻ: 47, 61, 55, 33. Từ 50 trở lên: 55 và 61.", "Đề mới · Carroll số", { svg: S4, sel: [nums4, "n%2==1&&n>=50"] }),
  fill("Có bao nhiêu số CHẴN (tất cả)?", "4", "14, 36, 28, 72 → 4 số chẵn.", "Đề mới · Carroll số", { svg: S4, cnt: [nums4, "n%2==0", 4] }),
  fill("Có bao nhiêu số LẺ và NHỎ HƠN 50?", "2", "Lẻ: 47, 61, 55, 33. Nhỏ hơn 50: 47 và 33 → 2 số.", "Đề mới · Carroll số", { svg: S4, cnt: [nums4, "n%2==1&&n<50", 2], g: "canthan" }),
  fill("Carroll màu và hình: có tất cả bao nhiêu hình MÀU ĐỎ (red)?", "5", "Hàng tròn đỏ 3 + hàng vuông đỏ 2 = 5.", "Đề mới · Carroll hình", { chk: ["3+2", 5], svg: COLC, g: "tinhmat" }),
  fill("Có bao nhiêu hình VUÔNG (square) tất cả?", "3", "Vuông đỏ 2 + vuông không đỏ 1 = 3.", "Đề mới · Carroll hình", { chk: ["2+1", 3], svg: COLC }),
  fill("Có bao nhiêu hình TRÒN và KHÔNG đỏ (circle, not red)?", "2", "Ô “Circle” × “Not red”: 🔵 và 🟢 → 2.", "Đề mới · Carroll hình", { svg: COLC, g: "canthan" }),
  fill("Tally trái cây yêu thích. Có bao nhiêu bạn thích cam (orange)?", "9", "Orange: 1 bó 5 + 4 gạch lẻ = 9.", "Đề mới · tally", { svg: FR, g: "tinhmat" }),
  fill("Tất cả có bao nhiêu bạn đã chọn (in total)?", "25", "7 + 4 + 9 + 5 = 25.", "Đề mới · tally", { chk: ["7+4+9+5", 25], svg: FR }),
  fill("Có bao nhiêu bạn thích cam NHIỀU HƠN thích chuối (banana)?", "5", "9 − 4 = 5.", "Đề mới · tally", { chk: ["9-4", 5], svg: FR }),
  fill("Trái cây nào được thích ÍT nhất (the least)? (ghi tên tiếng Anh)", ["banana", "bananas"], "Banana có 4 — ít nhất (apple 7, orange 9, grape 5).", "Đề mới · tally", { svg: FR, sp: true, g: "canthan" }),
  fill("Pictogram kem (1 hình = 1 bạn). Có bao nhiêu bạn chọn Chocolate NHIỀU HƠN Vanilla?", "2", "8 − 6 = 2.", "Đề mới · pictogram", { chk: ["8-6", 2], svg: IC }),
  fill("TỔNG số bạn chọn Vanilla HOẶC Strawberry là bao nhiêu?", "9", "6 + 3 = 9.", "Đề mới · pictogram", { chk: ["6+3", 9], svg: IC }),
  fill("Có bao nhiêu bạn chọn Strawberry ÍT HƠN chọn Mango?", "2", "5 − 3 = 2.", "Đề mới · pictogram", { chk: ["5-3", 2], svg: IC }),
  fill("Block graph môn thể thao. Có bao nhiêu bạn thích đạp xe (cycling)?", "6", "Cột cycling có 6 ô.", "Đề mới · block graph", { svg: SP, g: "tinhmat" }),
  fill("Có bao nhiêu bạn thích bóng đá (football) NHIỀU HƠN thích bơi (swimming)?", "3", "8 − 5 = 3.", "Đề mới · block graph", { chk: ["8-5", 3], svg: SP }),
  fill("Môn nào được thích ÍT nhất? (ghi tên tiếng Anh)", "tennis", "Tennis chỉ có 3 ô — cột thấp nhất.", "Đề mới · block graph", { svg: SP, sp: true, g: "canthan" })
];

// =====================================================================
// CHẶNG 5 — ĐỈNH THỐNG KÊ (tổng hợp, đổi điều kiện Venn; vẫn cùng kĩ năng: giao / hợp / NOT, đọc biểu đồ)
// =====================================================================
const M1 = "More than 4 sides", M2 = "Odd number of sides", M1S = "n>4", M2S = "n%2==1";
const VS = vennOf(SIX, M1, M1S, M2, M2S);
const NV = [4, 7, 12, 15, 22, 30], N1 = "Less than 20", N2 = "Even", N1S = "n<20", N2S = "n%2==0";
const VN = vennOf(NV, N1, N1S, N2, N2S);
const PT = pict([["Cat", 7, "🐱"], ["Dog", 9, "🐶"], ["Fish", 4, "🐟"]], "Key: 1 hình = 1 bạn");
const X1 = [
  place("Hexagon", M1S, M2S, M1, M2, [2, 0, 3, 1], "Hexagon 6 cạnh: 6 > 4 (vòng “More than 4”), 6 chẵn (không ở vòng Odd) → chỉ vòng bên trái.", "Tổng hợp · đổi điều kiện"),
  place("Triangle", M1S, M2S, M1, M2, [3, 1, 0, 2], "Triangle 3 cạnh: 3 không hơn 4, 3 là số lẻ → chỉ vòng bên phải (Odd).", "Tổng hợp · đổi điều kiện"),
  place("Square", M1S, M2S, M1, M2, [1, 2, 3, 0], "Square 4 cạnh: 4 không nhiều hơn 4 (không hơn 4!), 4 chẵn → KHÔNG thuộc vòng nào → ngoài cả hai vòng.", "Tổng hợp · đổi điều kiện"),
  place("Pentagon", M1S, M2S, M1, M2, [0, 3, 2, 1], "Pentagon 5 cạnh: 5 > 4 và 5 lẻ → thuộc cả hai vòng → phần giao.", "Tổng hợp · đổi điều kiện"),
  fill("Có bao nhiêu hình trong vòng “More than 4 sides”?", "3", "Pentagon 5, Hexagon 6, Octagon 8 → 3 hình.", "Tổng hợp · Venn", { svg: VS, cnt: [SIX, "n>4", 3], g: "kiennhan" }),
  fill("Có bao nhiêu hình có số cạnh lẻ (Odd number of sides)?", "2", "Triangle 3 và Pentagon 5 → 2.", "Tổng hợp · Venn", { svg: VS, cnt: [SIX, "n%2==1", 2] }),
  fill("Có bao nhiêu hình có nhiều hơn 4 cạnh VÀ số cạnh lẻ?", "1", "Phần giao: chỉ Pentagon → 1.", "Tổng hợp · and", { svg: VS, cnt: [SIX, "n>4&&n%2==1", 1], g: "canthan" }),
  fill("Có bao nhiêu hình có nhiều hơn 4 cạnh HOẶC số cạnh lẻ?", "4", "Gộp hai vòng: Hexagon, Octagon + Pentagon + Triangle = 4 (không tính Square, Rectangle ngoài vòng).", "Tổng hợp · or", { svg: VS, cnt: [SIX, "n>4||n%2==1", 4], g: "thongminh" }),
  fill("Có bao nhiêu hình KHÔNG nằm trong vòng nào (neither)?", "2", "Square và Rectangle (4 cạnh: không hơn 4, không lẻ) → 2.", "Tổng hợp · NOT", { svg: VS, cnt: [SIX, "!(n>4||n%2==1)", 2], g: "thongminh" }),
  fill("Venn số: “Even” (chẵn) có bao nhiêu số?", "4", "Chẵn: 4, 12, 22, 30 → 4.", "Tổng hợp · Venn số", { svg: VN, cnt: [NV, "n%2==0", 4], g: "kiennhan" }),
  fill("Có bao nhiêu số nhỏ hơn 20 VÀ chẵn?", "2", "Phần giao: 4 và 12 → 2.", "Tổng hợp · Venn số", { svg: VN, cnt: [NV, "n<20&&n%2==0", 2], g: "canthan" }),
  fill("Có bao nhiêu số nhỏ hơn 20 HOẶC chẵn?", "6", "4, 7, 12, 15 (nhỏ hơn 20) + 22, 30 (chẵn) = 6 số, tất cả.", "Tổng hợp · Venn số", { svg: VN, cnt: [NV, "n<20||n%2==0", 6], g: "thongminh" }),
  fill("Có bao nhiêu số KHÔNG chẵn (NOT even)?", "2", "Số lẻ: 7 và 15 → 2.", "Tổng hợp · Venn số", { svg: VN, cnt: [NV, "n%2==1", 2], g: "canthan" }),
  fill("Pictogram thú cưng (1 hình = 1 bạn). Có tất cả bao nhiêu bạn đã chọn?", "20", "7 + 9 + 4 = 20.", "Tổng hợp · pictogram", { chk: ["7+9+4", 20], svg: PT }),
  fill("Cat và Fish GỘP LẠI nhiều hơn Dog bao nhiêu bạn?", "2", "Cat + Fish = 7 + 4 = 11. Dog = 9. 11 − 9 = 2.", "Tổng hợp · pictogram nhiều bước", { chk: ["7+4-9", 2], svg: PT, g: "thongminh" }),
  fill("Tally này cho biết có bao nhiêu? (đếm cả hai bó và gạch lẻ)", "12", "2 bó × 5 = 10, cộng 2 gạch lẻ = 12.", "Tổng hợp · tally", { svg: tally([["Số bạn", 12]]), g: "tinhmat" })
];

const CH1 = chang({ id: "c1", name: "Cổng Sở Thú", short: "Chặng 1 · Phiếu Q1–Q4", date: "Week 11 · Revision Unit 4 & 9: Statistics", color: "#3fa7ff", icon: "gem",
  blurb: "Làm lại y hệt phiếu Week 11 (Carroll con vật, xếp số chẵn/lẻ, tally hình, pictogram sách). Phần này Bool làm đúng hết — chắc tay trước khi vào Venn.",
  secs: [["Y hệt phiếu Week 11 (Q1–Q4)", A1, false]] });
const CH2 = chang({ id: "c2", name: "Ao Venn & Chuồng Thú", short: "Chặng 2 · Phiếu Q5–Q7", date: "Week 11 · Venn số cạnh, pictogram, block graph", color: "#7b3fe4", icon: "key",
  blurb: "Phiếu Q5 (Venn: fewer than 6 sides × even number of sides) là chỗ Bool mất 5 điểm. Làm lại đúng đề, kèm pictogram thú sở thú và block graph thú cưng.",
  secs: [["Y hệt phiếu Week 11 (Q5–Q7)", A2, false]] });
const CH3 = chang({ id: "c3", name: "Cầu Venn Số Cạnh", short: "Chặng 3 · Venn số cạnh + and/or/NOT", date: "Đề mới · nhắm đúng lỗi cô đã sửa", color: "#ff2d6b", icon: "crown",
  blurb: "Nhớ số cạnh, chẵn hay lẻ, “fewer than 6” KHÔNG gồm 6, và and = giao, or = gộp hai vòng, NOT = ngoài vòng. 18 câu mới nhắm đúng chỗ Bool bị sửa.",
  secs: [["Đề mới nhắm lỗi: số cạnh · đặt vùng · đếm and/or/NOT", B3, true]] });
const CH4 = chang({ id: "c4", name: "Rừng Biểu Đồ", short: "Chặng 4 · Carroll, tally, pictogram, block graph", date: "Đề mới · đọc và so sánh dữ liệu", color: "#26c281", icon: "star",
  blurb: "Gặp lại bốn loại biểu đồ trên phiếu với số liệu mới: Carroll số và hình, tally, pictogram, block graph — more / fewer / most / least / total.",
  secs: [["Đề mới: Carroll · tally · pictogram · block graph", B4, true]] });
const CH5 = chang({ id: "c5", name: "Đỉnh Thống Kê", short: "Chặng 5 · Tổng hợp", date: "Tổng hợp Statistics · LEVEL CAO · toàn đề mới", color: "#ffb020", icon: "crown",
  blurb: "Chặng cuối: Venn đổi điều kiện (có hình nằm NGOÀI hai vòng!), Venn bằng số, rồi biểu đồ nhiều bước. Vẫn chỉ là kiến thức của Unit 4 & 9.",
  secs: [["Tổng hợp nhiều bước", X1, true]] });

const CHANGS = [CH1, CH2, CH3, CH4, CH5];
