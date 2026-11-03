// HÌNH VẼ TRỰC QUAN cho game "Kho Báu Hoàng Gia — Toán Tuần 5-8" (Bool). Nạp SAU data-math-w5-8.js, trước khung game.
// Cách làm: KHÔNG sửa file dữ liệu — file này duyệt CHANGS, câu nào chưa có `svg` thì sinh hình từ chính con số trong đề (parse từ `q`),
// nên hình luôn khớp đề. Hình chỉ vẽ DỮ KIỆN của đề (tiền, đồng hồ, lịch, nhóm đồ vật, sơ đồ đoạn thẳng...) — không vẽ sẵn đáp án.
// Mỗi câu gắn hình bọc try/catch: một hình lỗi chỉ làm câu đó thiếu hình, không làm hỏng game.
// Kiểm bằng máy: node tools/visual-gallery.js  (dựng trang xem trước mọi hình + đếm số câu có hình).
(function () {
  "use strict";
  if (typeof CHANGS === "undefined") return;
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  let UID = 0;
  const C = { ink: "#2b2b3a", blue: ["#d4ebff", "#2a7fba"], pink: ["#ffd9ea", "#c2185b"], gold: ["#fff2bf", "#a77b00"], green: ["#dcf6d2", "#3a8f2e"], q: ["#f3ecff", "#7b3fe4"], grey: ["#eef0f4", "#6b7080"], white: ["#ffffff", "#9aa0b0"] };
  const svg = (w, h, inner, defs) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" xmlns="http://www.w3.org/2000/svg" font-family="'Segoe UI',Roboto,Arial,sans-serif" style="max-height:none">${defs ? `<defs>${defs}</defs>` : ""}${inner}</svg>`;
  const t = (x, y, s, sz, fill, anchor, w) => `<text x="${x}" y="${y}" font-size="${sz || 13}" fill="${fill || C.ink}" text-anchor="${anchor || "middle"}" font-weight="${w || 700}">${esc(s)}</text>`;
  const em = (x, y, e, sz) => { sz = sz || 24; return `<text x="${x}" y="${y + sz * 0.36}" font-size="${sz}" text-anchor="middle">${e}</text>`; };
  const rect = (x, y, w, h, col, rx, dash) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx == null ? 8 : rx}" fill="${col[0]}" stroke="${col[1]}" stroke-width="2"${dash ? ' stroke-dasharray="5 4"' : ""}/>`;
  const line = (x1, y1, x2, y2, col, w) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col || C.ink}" stroke-width="${w || 2}" stroke-linecap="round"/>`;
  const nums = s => (String(s).match(/\d+/g) || []).map(Number);

  // ---------- nhóm đồ vật ----------
  function pileInner(total, e, x0, y0, cell) {      // total đồ vật xếp lưới (≤ 10 cột)
    const rows = Math.ceil(total / 10), cols = Math.ceil(total / rows); let s = "";
    for (let i = 0; i < total; i++) s += em(x0 + (i % cols) * cell + cell / 2, y0 + Math.floor(i / cols) * cell + cell / 2, e, cell * 0.8);
    return { s, w: cols * cell, h: rows * cell };
  }
  function pile(total, e, cap) {
    const p = pileInner(total, e, 12, 8, 28), W = Math.max(p.w + 24, cap ? 150 : 0);
    const q = pileInner(total, e, (W - p.w) / 2, 8, 28);
    return svg(W, p.h + 16 + (cap ? 22 : 0), q.s + (cap ? t(W / 2, p.h + 28, cap, 13, C.ink) : ""));
  }
  const FACES = ["🧒", "👧", "👦", "🧑", "👩", "👨"];
  function share(total, k, e, who) {                // pile + k bạn nhận
    const W = Math.max(26 * Math.min(10, total) + 24, k * 54 + 24, 220), p = pileInner(total, e, 0, 0, 26);
    const q = pileInner(total, e, (W - p.w) / 2, 8, 26); let s = q.s; const y = q.h + 8;
    s += t(W / 2, y + 18, `▼ chia đều cho ${k === 1 ? "" : k + " "}bạn`, 13, C.q[1]);
    for (let i = 0; i < k; i++) s += em(W / (k * 2) * (2 * i + 1), y + 50, (who && who[i]) || FACES[i % FACES.length], 32);
    return svg(W, y + 76, s);
  }
  function boxes(k, per, e, name, extra) {          // k hộp/túi/đĩa, mỗi cái `per` món; extra món thừa
    const cols = Math.min(per, 3), bw = cols * 26 + 16, bh = Math.ceil(per / cols) * 26 + 34, gap = 10;
    const items = []; for (let i = 0; i < k; i++) items.push({ n: per, lab: name });
    if (extra) items.push({ n: extra, lab: "thừa", dash: true });
    const perRow = Math.max(1, Math.floor((400 + gap) / (bw + gap))), rows = Math.ceil(items.length / perRow);
    const W = Math.min(items.length, perRow) * (bw + gap) + 8; let s = "";
    items.forEach((it, i) => {
      const x = 4 + (i % perRow) * (bw + gap), y = 6 + Math.floor(i / perRow) * (bh + 8);
      s += rect(x, y, bw, bh, it.dash ? C.pink : C.gold, 12, it.dash) + t(x + bw / 2, y + 17, it.lab, 12, it.dash ? C.pink[1] : C.gold[1]);
      for (let j = 0; j < it.n; j++) s += em(x + 8 + (j % cols) * 26 + 13, y + 26 + Math.floor(j / cols) * 26 + 13, e, 21);
    });
    return svg(W, rows * (bh + 8) + 6, s);
  }
  function legs(n, total) {                          // gà–thỏ: chú ý ĐẾM CHÂN
    let s = rect(6, 6, 150, 44, C.gold, 10) + em(30, 28, "🐔", 28) + t(98, 33, "gà: 2 chân", 14, C.gold[1]);
    s += rect(166, 6, 150, 44, C.pink, 10) + em(190, 28, "🐰", 28) + t(258, 33, "thỏ: 4 chân", 14, C.pink[1]);
    const cols = Math.min(n, 10), rows = Math.ceil(n / cols), x0 = (322 - cols * 30) / 2;
    for (let i = 0; i < n; i++) { const cx = x0 + (i % cols) * 30 + 15, cy = 78 + Math.floor(i / cols) * 34; s += `<circle cx="${cx}" cy="${cy}" r="13" fill="${C.q[0]}" stroke="${C.q[1]}" stroke-dasharray="4 3"/>` + t(cx, cy + 5, "?", 15, C.q[1]); }
    const y = 78 + rows * 34;
    s += t(161, y + 14, `${n} con (gà + thỏ) · tổng ${total} chân`, 14, C.ink);
    return svg(322, y + 26, s);
  }
  function figs(opts) {                              // c1-15: mỗi phương án = 1 hình lê / cà rốt / táo
    const W = opts.length * 98 + 8; let s = "";
    opts.forEach((o, i) => {
      const x = 4 + i * 98, c = [["🍐", /(\d+) (?:quả )?lê/], ["🥕", /(\d+) (?:củ )?cà rốt/], ["🍎", /(\d+) (?:quả )?táo/]];
      s += rect(x, 4, 90, 128, C.white, 10) + t(x + 45, 22, "ABCD"[i], 15, C.q[1]);
      c.forEach((r, j) => { const n = +((o.match(r[1]) || [0, 0])[1]); s += rowEm(x + 8, 44 + j * 30, r[0], n); });
    });
    return svg(W, 140, s);
  }
  function rowEm(x, y, e, n) { let s = ""; for (let k = 0; k < n; k++) s += em(x + 10 + k * 14, y, e, 15); return s; }

  // ---------- bảng chia & sơ đồ đoạn thẳng ----------
  function divTable(a, b, c) {
    const col = ["Số bị chia", "Số chia", "Thương"], val = [a, b, c]; let s = "";
    col.forEach((h, i) => { const x = 6 + i * 104; s += rect(x, 6, 100, 26, C.blue, 6) + t(x + 50, 24, h, 13, C.blue[1]) + rect(x, 36, 100, 40, val[i] == null ? C.q : C.white, 6, val[i] == null) + t(x + 50, 63, val[i] == null ? "?" : val[i], 22, val[i] == null ? C.q[1] : C.ink); });
    return svg(322, 84, s);
  }
  function bars(rows, maxW) {                        // rows:[{l, s:[[w, text, key]]}]  (tỉ lệ theo w)
    maxW = maxW || 250; const labW = 76, tot = Math.max.apply(null, rows.map(r => r.s.reduce((a, x) => a + x[0], 0))), u = maxW / tot; let y = 8, out = "", right = 0;
    rows.forEach(r => {
      out += t(labW - 6, y + 21, r.l, 13, C.ink, "end"); let x = labW;
      r.s.forEach(([w, tx, k]) => { const col = C[k || "blue"], ww = Math.max(w * u, 34); out += rect(x, y, ww, 30, col, 6, k === "q") + t(x + ww / 2, y + 20, tx, 13, col[1]); x += ww; });
      right = Math.max(right, x); y += 42;
    });
    return svg(right + 10, y + 2, out);
  }
  const splitBar = (tot, k, who, lab) => bars([{ l: "Tất cả", s: [[k, tot, "gold"]] }, { l: lab || "Mỗi " + who, s: Array.from({ length: k }, () => [1, "?", "q"]) }], 240);
  const halfBar = (a, plus, A, B) => bars([{ l: A, s: [[2, a, "blue"]] }, { l: B, s: [[1, "nửa " + A, "pink"], [0.45, "+" + plus, "gold"]] }]);
  const twiceBar = (a, v, B) => bars([{ l: a, s: [[1, v, "blue"]] }, { l: B, s: [[1, "= " + a, "pink"], [1, "= " + a, "pink"]] }]);

  // ---------- tiền Việt Nam ----------
  const NOTEC = { 100: ["#fff3c4", "#b58900"], 200: ["#ffe0bd", "#c76a00"], 500: ["#ffd3e3", "#c2185b"], 1000: ["#cfe6ff", "#1565c0"] };
  const noteG = (x, y, v) => { const c = NOTEC[v] || C.grey; return rect(x, y, 62, 34, c, 5) + `<rect x="${x + 4}" y="${y + 4}" width="54" height="26" rx="3" fill="none" stroke="${c[1]}" stroke-opacity=".4"/>` + t(x + 31, y + 20, v, 16, c[1]) + t(x + 31, y + 30, "đồng", 8, c[1], "middle", 600); };
  function money(groups) {                           // groups:[{title, notes:[100,...]}]
    let y = 6, s = "";
    groups.forEach(g => {
      if (g.title) { s += t(8, y + 14, g.title, 14, C.ink, "start"); y += 22; }
      g.notes.forEach((v, i) => { s += noteG(6 + (i % 5) * 68, y + Math.floor(i / 5) * 40, v); });
      y += Math.ceil(g.notes.length / 5) * 40 + 8;
    });
    return svg(352, y, s);
  }
  function parseNotes(q) {                           // "2 tờ 500 đồng, 1 tờ 200 đồng" → [500,500,200]
    const out = [], txt = q.replace(/\([^)]*\)/g, ""); let m; const re = /(\d+)\s*tờ\s*(\d+)/g;
    while ((m = re.exec(txt))) { const n = +m[1], v = +m[2]; if (NOTEC[v]) for (let i = 0; i < n; i++) out.push(v); }
    return out;
  }
  function tags(list) {                              // [[emoji, tên, giá]]
    let s = ""; const W = list.length > 1 ? 2 : 1;
    list.forEach((it, i) => { const x = 6 + (i % 2) * 176, y = 6 + Math.floor(i / 2) * 56; s += rect(x, y, 168, 48, C.gold, 12) + em(x + 24, y + 24, it[0], 28) + t(x + 98, y + 20, it[1], 13, C.ink) + t(x + 98, y + 38, it[2], 14, C.gold[1]); });
    return svg(W > 1 ? 358 : 182, Math.ceil(list.length / 2) * 56 + 6, s);
  }
  function sale(e, name, p1, k, pk, cur) {           // 1 cái giá p1, nhưng k cái chỉ pk
    let s = rect(6, 6, 166, 70, C.gold, 12) + em(36, 34, e, 30) + t(112, 30, "1 " + name, 13, C.ink) + t(112, 50, p1 + " " + cur, 13, C.gold[1]);
    s += rect(180, 6, 190, 70, C.green, 12); const n = Math.min(k, 8); for (let i = 0; i < n; i++) s += em(200 + (i % 4) * 22, 24 + Math.floor(i / 4) * 22, e, 18);
    s += t(275, 70, k + " " + name + " chỉ " + pk + " " + cur, 12, C.green[1]);
    return svg(376, 84, s);
  }
  function pay(label, e, give, vn) {                 // giá → đưa → thối
    let s = rect(6, 8, 108, 62, C.gold, 10) + em(34, 34, e, 26) + t(60, 58, "", 1) + t(60, 60, label, 12, C.gold[1], "middle", 700);
    s += t(125, 44, "→", 20, C.grey[1]) + t(150, 20, "đưa", 12, C.ink, "start", 600);
    s += vn ? noteG(138, 26, give) : usNote(138, 26, give);
    s += t(216, 44, "→", 20, C.grey[1]) + rect(236, 8, 108, 62, C.q, 10, true) + t(290, 36, "thối lại", 13, C.q[1]) + t(290, 60, "?", 22, C.q[1]);
    return svg(352, 80, s);
  }
  function piggies(list) {
    const w = 112; let s = "";
    list.forEach((v, i) => { const x = 6 + i * w; s += rect(x, 6, w - 8, 98, C.pink, 12) + em(x + (w - 8) / 2, 44, "🐷", 44) + t(x + (w - 8) / 2, 86, "Heo " + v + " đồng", 13, C.pink[1]); });
    return svg(list.length * w + 6, 112, s);
  }
  function xuCoins() {
    let s = t(8, 20, "Ví của An", 14, C.ink, "start");
    for (let i = 0; i < 2; i++) s += coinG(34 + i * 52, 56, 22, "1 xu", ["#f6d77a", "#a77b00"]);
    for (let i = 0; i < 3; i++) s += coinG(160 + i * 52, 56, 22, "5 xu", ["#e3e7ee", "#6b7080"]);
    return svg(340, 92, s + em(300, 20, "🥤", 24));
  }

  // ---------- tiền Mỹ ----------
  const coinG = (cx, cy, r, lab, col) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col[0]}" stroke="${col[1]}" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="${r - 4}" fill="none" stroke="${col[1]}" stroke-opacity=".4"/>` + t(cx, cy + 4, lab, r > 17 ? 13 : 11, col[1]);
  const COIN = { penny: [14, "1c", ["#e8b48a", "#8a4b1f"]], nickel: [17, "5c", ["#dfe3ea", "#6b7080"]], dime: [13, "10c", ["#eef1f6", "#6b7080"]], half: [23, "50c", ["#dfe3ea", "#5b6070"]] };
  const usNote = (x, y, v) => rect(x, y, 66, 34, ["#d6f0d4", "#2e7d32"], 5) + `<circle cx="${x + 12}" cy="${y + 17}" r="6" fill="none" stroke="#2e7d32" stroke-opacity=".5"/>` + t(x + 42, y + 22, "US$" + v, 12, "#1b5e20");
  function usMix(notes, coins, cap) {
    let s = cap ? t(8, 18, cap, 13, C.ink, "start") : "", y = cap ? 28 : 8;
    notes.forEach((v, i) => { s += usNote(6 + (i % 4) * 72, y + Math.floor(i / 4) * 40, v); });
    if (notes.length) y += Math.ceil(notes.length / 4) * 40;
    let x = 6; coins.forEach(c => { const d = COIN[c]; s += coinG(x + d[0], y + 24, d[0], d[1], d[2]); x += d[0] * 2 + 10; });
    return svg(Math.max(x + 4, 300), y + (coins.length ? 52 : 4), s);
  }
  function menuCard() {
    const food = [["🥪", "Sandwich", "US$4"], ["🥗", "Salad", "US$3"], ["🍰", "Cake", "US$2"]], drink = [["🍵", "Tea", "US$1 and 20c"], ["☕", "Coffee", "US$1 and 80c"], ["🍫", "Hot Chocolate", "US$2 and 30c"]];
    let s = rect(4, 4, 352, 168, ["#fffaf0", "#a77b00"], 14) + t(180, 26, "Lunch Café Menu", 16, C.gold[1]);
    s += t(18, 48, "Food", 13, C.pink[1], "start") + t(196, 48, "Drinks", 13, C.blue[1], "start");
    food.forEach((f, i) => { s += em(34, 74 + i * 38, f[0], 22) + t(52, 72 + i * 38, f[1], 13, C.ink, "start") + t(52, 88 + i * 38, f[2], 13, C.gold[1], "start"); });
    drink.forEach((f, i) => { s += em(212, 74 + i * 38, f[0], 22) + t(230, 72 + i * 38, f[1], 13, C.ink, "start") + t(230, 88 + i * 38, f[2], 13, C.gold[1], "start"); });
    return svg(360, 178, s);
  }

  // ---------- đồng hồ, lịch, thời gian ----------
  function clockG(cx, cy, h, m, r) {
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${C.blue[1]}" stroke-width="3"/>`;
    for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; s += t(cx + (r - 11) * Math.sin(a), cy - (r - 11) * Math.cos(a) + 4, i, 11, C.ink, "middle", 700); }
    const hand = (ang, len, w, col) => line(cx, cy, cx + len * Math.sin(ang * Math.PI / 180), cy - len * Math.cos(ang * Math.PI / 180), col, w);
    return s + hand(((h % 12) + m / 60) * 30, r * 0.5, 5, C.pink[1]) + hand(m * 6, r * 0.78, 3.5, C.blue[1]) + `<circle cx="${cx}" cy="${cy}" r="3.5" fill="${C.ink}"/>`;
  }
  function clocks(list) {                            // [{h,m,cap}]
    const n = list.length, w = 128; let s = "";
    list.forEach((c, i) => { const cx = 8 + w / 2 + i * w; s += clockG(cx, 56, c.h, c.m, 48) + t(cx, 124, c.cap || "", 13, C.ink); });
    return svg(n * w + 16, 134, s);
  }
  const DAYS_VI = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"], DAYS_EN = ["S", "M", "T", "W", "T", "F", "S"];
  const MONN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function calMonth(y, m, mon, vi, oy) {
    const first = mon ? (new Date(y, m - 1, 1).getDay() + 6) % 7 : new Date(y, m - 1, 1).getDay(), n = new Date(y, m, 0).getDate(), cw = 46, ch = 27; let s = "";
    s += t(4 + 7 * cw / 2, oy + 20, vi ? `Tháng ${m} năm ${y}` : `${MONN[m - 1]} ${y}`, 16, C.blue[1]);
    (mon ? DAYS_VI : DAYS_EN).forEach((d, i) => { const we = mon ? i >= 5 : (i === 0 || i === 6); s += rect(4 + i * cw, oy + 28, cw, 24, we ? C.pink : C.blue, 0) + t(4 + i * cw + cw / 2, oy + 45, d, 12, we ? C.pink[1] : C.blue[1]); });
    for (let d = 1; d <= n; d++) {
      const p = first + d - 1, c = p % 7, r = Math.floor(p / 7), we = mon ? c >= 5 : (c === 0 || c === 6);
      s += `<rect x="${4 + c * cw}" y="${oy + 52 + r * ch}" width="${cw}" height="${ch}" fill="${we ? "#fff5f9" : "#fff"}" stroke="#b9c3d6"/>` + t(4 + c * cw + cw / 2, oy + 52 + r * ch + 18, d, 14, we ? C.pink[1] : C.ink, "middle", 600);
    }
    return { s, h: 56 + Math.ceil((first + n) / 7) * ch + 10 };
  }
  function calFromPre(pre) {
    const blocks = pre.split(/\n\s*\n/); let oy = 0, s = "";
    for (const b of blocks) {
      const head = b.split("\n")[0].trim(); let m, y, mon, vi, r;
      if ((r = head.match(/^Tháng (\d+) năm (\d+)/))) { m = +r[1]; y = +r[2]; mon = true; vi = true; }
      else if ((r = head.match(/^([A-Za-z]+) (\d{4})/)) && MONN.indexOf(r[1]) >= 0) { m = MONN.indexOf(r[1]) + 1; y = +r[2]; mon = false; vi = false; }
      else return null;
      const c = calMonth(y, m, mon, vi, oy); s += c.s; oy += c.h;
    }
    return svg(7 * 46 + 8, oy, s);
  }
  function scene(e, cap) { return svg(220, 92, rect(6, 6, 208, 80, C.blue, 14) + em(110, 38, e, 40) + t(110, 78, cap, 13, C.blue[1])); }
  function weekStrip(weeks, extra, shaded) {         // các hàng 7 ngày; `shaded` ô đầu tô màu
    const rows = weeks + (extra ? 1 : 0); let s = "", k = 0;
    for (let r = 0; r < rows; r++) {
      const n = r < weeks ? 7 : extra; s += t(36, 29 + r * 34, r < weeks ? "Tuần " + (r + 1) : "Thêm", 12, C.ink, "end");
      for (let c = 0; c < n; c++, k++) s += rect(44 + c * 44, 8 + r * 34, 40, 28, k < shaded ? C.pink : C.white, 5) + (k < shaded ? t(64 + c * 44, 27 + r * 34, "✓", 14, C.pink[1]) : "");
    }
    return svg(44 + 7 * 44 + 6, rows * 34 + 14, s + (shaded ? t(190, rows * 34 + 10, "", 1) : ""));
  }
  function polyline() {
    const P = [[24, 98], [96, 28], [230, 88], [322, 24]], names = ["A", "B", "C", "D"], lab = ["10 cm", "24 cm", "15 cm"]; let s = "";
    const LP = [[28, 56], [166, 44], [300, 70]];
    for (let i = 0; i < 3; i++) { s += line(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], C.pink[1], 3.5); s += t(LP[i][0], LP[i][1], lab[i], 13, C.blue[1]); }
    P.forEach((p, i) => { s += `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${C.ink}"/>` + t(p[0] + (i === 0 ? -2 : 0), p[1] + (i === 1 || i === 3 ? -10 : 20), names[i], 15, C.ink); });
    return svg(350, 124, s);
  }
  function bricks(a, b) {
    const H = Math.max(a, b) * 10 + 46; let s = "";
    [[a, 50, "bên trái"], [b, 200, "bên phải"]].forEach(([n, x, name]) => { for (let i = 0; i < n; i++) s += `<rect x="${x}" y="${H - 34 - (i + 1) * 10}" width="64" height="9" rx="2" fill="${C.pink[0]}" stroke="${C.pink[1]}"/>`; s += t(x + 32, H - 14, name + ": " + n + " viên", 12, C.ink); });
    return svg(310, H, s);
  }
  function tiles(list) {
    let s = t(4, 20, "Các thẻ số:", 13, C.ink, "start"); list.forEach((n, i) => { s += rect(8 + i * 54, 30, 46, 46, C.gold, 8) + t(31 + i * 54, 62, n, 24, C.gold[1]); });
    return svg(list.length * 54 + 16, 84, s);
  }

  // ---------- trục số ----------
  function jumpLine(vals, hideLast) {               // vals theo thứ tự nhảy
    const lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals), X = v => 24 + (v - lo) / (hi - lo) * 290; let s = line(14, 70, 328, 70, C.ink, 2.5);
    vals.forEach((v, i) => { s += line(X(v), 63, X(v), 77, C.ink, 2.5) + t(X(v), 94, hideLast && i === vals.length - 1 ? "?" : v, 14, hideLast && i === vals.length - 1 ? C.q[1] : C.ink); });
    for (let i = 0; i < vals.length - 1; i++) { const x1 = X(vals[i]), x2 = X(vals[i + 1]), mx = (x1 + x2) / 2, up = 34 + (i % 2) * 0; s += `<path d="M${x1} 66 Q${mx} ${66 - up} ${x2} 66" fill="none" stroke="${C.pink[1]}" stroke-width="2.5" marker-end="url(#ar)"/>`; }
    return svg(340, 106, s, `<marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="${C.pink[1]}"/></marker>`);
  }
  function roundLine(n, unit) {
    let lo = Math.floor(n / 10) * 10, hi = lo + 10; if (n % 10 === 0) { lo = n - 10; hi = n + 10; }
    const X = v => 20 + (v - lo) / (hi - lo) * 300; let s = line(14, 60, 326, 60, C.ink, 2.5);
    for (let v = lo; v <= hi; v++) { const big = v % 5 === 0; s += line(X(v), 60 - (big ? 9 : 5), X(v), 60 + (big ? 9 : 5), C.ink, big ? 2.5 : 1.5); if (big) s += t(X(v), 86, v, 14, C.ink); }
    s += `<path d="M${X(n) - 8} 28 L${X(n) + 8} 28 L${X(n)} 46 Z" fill="${C.pink[1]}"/>` + t(X(n), 20, n + (unit ? " " + unit : ""), 15, C.pink[1]);
    return svg(340, 98, s);
  }
  function dbl(n) {
    let s = ""; for (let r = 0; r < 2; r++) for (let i = 0; i < n; i++) s += `<circle cx="${22 + (i % 10) * 26}" cy="${22 + r * 32 + Math.floor(i / 10) * 0}" r="10" fill="${r ? C.pink[0] : C.blue[0]}" stroke="${r ? C.pink[1] : C.blue[1]}" stroke-width="2"/>`;
    return svg(Math.max(10 + n * 26 + 12, 120), 76, s + t(10, 72, "2 hàng bằng nhau = gấp đôi", 12, C.grey[1], "start", 600));
  }
  function cats(rows, cols) { let s = ""; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) s += em(26 + c * 34, 20 + r * 30, "🐱", 24); return svg(cols * 34 + 18, rows * 30 + 10, s); }

  // ---------- Carroll diagram ----------
  function carroll(kind) {
    const id = "st" + (++UID), defs = `<pattern id="${id}" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(45)"><rect width="4" height="8" fill="#c2185b"/></pattern><radialGradient id="${id}g" cx="35%" cy="30%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#7fb8e8"/></radialGradient>`;
    const shapes = {
      tri: `<polygon points="30,6 56,54 4,54" fill="url(#${id})" stroke="#c2185b" stroke-width="2"/>`,
      sphere: `<circle cx="30" cy="30" r="25" fill="url(#${id}g)" stroke="#2a7fba" stroke-width="2"/>`,
      cube: `<polygon points="6,20 18,8 54,8 42,20" fill="url(#${id})" stroke="#c2185b" stroke-width="2"/><rect x="6" y="20" width="36" height="36" fill="url(#${id})" stroke="#c2185b" stroke-width="2"/><polygon points="42,20 54,8 54,44 42,56" fill="url(#${id})" stroke="#c2185b" stroke-width="2"/>`,
      pent: `<polygon points="30,5 56,24 46,54 14,54 4,24" fill="#ffe08a" stroke="#a77b00" stroke-width="2"/>`
    };
    let s = t(8, 18, "Carroll diagram", 13, C.ink, "start");
    s += rect(96, 26, 100, 28, C.blue, 4) + t(146, 45, "Striped", 13, C.blue[1]) + rect(196, 26, 100, 28, C.blue, 4) + t(246, 45, "NOT striped", 13, C.blue[1]);
    s += rect(6, 54, 90, 50, C.pink, 4) + t(51, 84, "2D shape", 13, C.pink[1]) + rect(6, 104, 90, 50, C.pink, 4) + t(51, 134, "3D shape", 13, C.pink[1]);
    [[96, 54], [196, 54], [96, 104], [196, 104]].forEach(p => s += `<rect x="${p[0]}" y="${p[1]}" width="100" height="50" fill="#fff" stroke="#b9c3d6" stroke-width="2"/>`);
    s += t(350, 40, "Hình cần xếp:", 12, C.ink) + `<g transform="translate(320 50)">${shapes[kind]}</g>`;
    return svg(400, 164, s, defs);
  }

  // ---------- tra cứu theo id ----------
  const V = {}, add = (ids, fn) => [].concat(ids).forEach(id => { V[id] = fn; });
  const range = (p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => p + "-" + (a + i));
  const Q = it => it.q.replace(/\([^)]*\)/g, " ");

  // Chặng 1
  add("c1-7", () => share(16, 2, "🍎", ["🧒", "👧"])); add("c1-8", () => boxes(2, 5, "🧁", "hộp")); add("c1-9", () => share(10, 5, "🧁")); add("c1-10", () => pile(10, "🧁"));
  add("c1-15", it => figs(it.o)); add("c1-16", () => splitBar("20 ngày", 4, "tuần")); add("c1-17", () => share(18, 3, "🏷️", ["🧒", "👧", "👦"]));
  add("c1-19", () => halfBar(18, 1, "Lan", "Hồng")); add("c1-56", () => halfBar(20, 3, "Lan", "Hồng")); add("c1-21", () => twiceBar("Hưng", 6, "Nam")); add("c1-57", () => twiceBar("Mai", 8, "Nam"));
  add(["c1-29", "c1-30"], () => boxes(6, 2, "🍎", "túi", 1)); add("c1-41", () => boxes(5, 3, "🍊", "túi")); add("c1-42", () => boxes(4, 5, "✏️", "hộp")); add("c1-43", () => boxes(7, 3, "🍎", "đĩa", 2));
  add("c1-46", () => boxes(6, 4, "🍊", "túi", 3)); add("c1-47", () => boxes(8, 2, "🍬", "túi"));
  add("c1-44", () => share(20, 4, "🍬")); add("c1-45", () => pile(18, "🍎")); add(["c1-58", "c1-59"], () => pile(36, "✏️")); add(["c1-32", "c1-33"], () => pile(45, "✏️")); add("c1-61", () => share(30, 5, "🧁")); add("c1-62", () => share(14, 2, "🍬"));
  [["c1-31", 12, 40], ["c1-49", 10, 28], ["c1-50", 8, 24], ["c1-51", 6, 20], ["c1-52", 10, 32], ["c1-53", 9, 26], ["c5-5", 9, 26], ["c5-6", 12, 34]].forEach(a => add(a[0], () => legs(a[1], a[2])));
  add([].concat(range("c1", 22, 28), "c1-60", "c5-7"), it => {
    const g = (re) => { const m = it.q.match(re); return m ? +m[1] : null; };
    return divTable(g(/số bị chia (?:là )?(\d+)/i), g(/số chia (?:là )?(\d+)/i), g(/thương (?:là )?(\d+)/i));
  });

  // Chặng 2
  const noteQ = it => money([{ notes: parseNotes(it.q) }]);
  add(["c2-3", "c2-9", "c2-14", "c2-30", "c2-31", "c2-32", "c2-33", "c2-34", "c2-35", "c2-46", "c5-14", "c5-17", "c2-44", "c2-45", "c2-11"], noteQ);
  add("c2-5", it => money([{ title: "🐷 Heo đất thứ nhất", notes: parseNotes(it.q) }]));
  add("c2-2", () => money([{ title: "Các mệnh giá tiền Việt Nam", notes: [100, 200, 500, 1000] }]));
  add("c2-6", () => money([{ title: "Cách 1", notes: [100, 200, 200] }, { title: "Cách 2", notes: [200, 200, 100] }]));
  add("c2-12", () => piggies([800, 1000, 100]));
  add(["c2-18", "c2-19", "c2-20", "c2-21"], () => money([{ title: "Mai", notes: [100, 200, 200, 200, 500] }, { title: "Mi", notes: [100, 200, 200, 500, 500, 500] }]));
  add("c2-29", () => money([{ title: "An", notes: [500, 500] }, { title: "Bình", notes: [500, 100, 100, 100] }, { title: "Chi", notes: [100, 100, 100, 100, 100] }]));
  add(["c2-4", "c2-36", "c2-37", "c2-38", "c2-39"], it => { const m = it.q.match(/giá (\d+) đồng.*?đưa 1 tờ (\d+)/); return pay("Giá " + m[1] + " đồng", "🛍️", +m[2], true); });
  add("c5-12", () => pay("3 cái × 200 đồng", "🍬", 1000, true));
  add("c2-8", () => tags([["🍪", "Gói bánh", "12 nghìn đồng"], ["🍬", "Cái kẹo", "7 nghìn đồng"]])); add("c5-18", () => tags([["🍪", "Gói bánh", "12 nghìn đồng"], ["🍬", "Cái kẹo", "7 nghìn đồng"]]));
  add(["c2-22", "c5-10", "c5-11"], () => tags([["📒", "Quyển vở", "12 nghìn đồng"], ["✏️", "Chiếc bút", "8 nghìn đồng"]]));
  add("c2-10", () => tags([["🍭", "Kẹo mút", "500 đồng"]])); add("c2-15", () => tags([["📒", "Vở nhãn", "600 đồng"], ["🔵", "Viên bi", "800 đồng"], ["🎈", "Bóng bay", "1000 đồng"]])); add("c2-27", () => tags([["📒", "Quyển vở", "500 đồng"], ["✏️", "Cái bút", "200 đồng"]]));
  add(["c2-13", "c2-41", "c2-42"], () => sale("🍦", "que kem", 1, 6, 5, "đô-la")); add("c2-40", () => sale("🍬", "cây kẹo", 1, 4, 3, "nghìn đồng")); add("c2-43", () => sale("📒", "quyển vở", 3, 3, 8, "nghìn đồng")); add("c5-15", () => sale("🍦", "que kem", 2, 4, 6, "nghìn đồng"));
  add("c2-23", () => xuCoins());
  add("c2-48", () => carroll("tri")); add("c2-49", () => carroll("sphere")); add("c2-50", () => carroll("cube")); add("c2-51", () => carroll("pent"));
  add("c2-63", () => bars([{ l: "Ghế trống", s: [[65, "65", "gold"]] }, { l: "", s: [[30, "30 người", "pink"], [35, "còn ?", "q"]] }]));
  add("c2-64", () => bars([{ l: "Cả hai", s: [[39, "?", "q"]] }, { l: "", s: [[31, "31 🐘", "blue"], [8, "8", "pink"]] }]));
  add("c2-65", () => boxes(2, 5, "🥚", "rổ (1 ngày)")); add("c2-66", () => share(12, 2, "🍌", ["🐒", "🐒"]));
  add("c2-67", () => bars([{ l: "Tổng", s: [[28, "28", "gold"]] }, { l: "", s: [[22, "?", "q"], [6, "+6", "pink"]] }]));
  add(["c2-70", "c2-71"], () => dbl(1 + 0)); add(["c2-72", "c2-73"], () => dbl(5));
  add("c2-74", () => jumpLine([0, 2, 4, 6, 8, 10, 12], true)); add("c2-75", () => jumpLine([20, 15, 10, 5, 0], false));
  add(["c2-76", "c2-77"], () => cats(10, 3));

  // Chặng 3
  add("c3-4", () => clocks([{ h: 1, m: 0, cap: "Rời bến A" }, { h: 5, m: 0, cap: "Đến bến B" }]));
  add("c3-18", () => clocks([{ h: 11, m: 15, cap: "Ngân học Toán" }]));
  add("c3-52", () => clocks([{ h: 2, m: 0, cap: "2 giờ chiều" }, { h: 7, m: 0, cap: "7 giờ tối" }]));
  add("c5-21", () => clocks([{ h: 8, m: 0, cap: "8 giờ sáng" }, { h: 3, m: 0, cap: "3 giờ chiều" }]));
  add(["c3-7", "c5-25"], () => clocks([{ h: 8, m: 0, cap: "8 giờ tối 🌙" }, { h: 7, m: 0, cap: "7 giờ sáng ☀️" }]));
  add("c5-22", () => clocks([{ h: 2, m: 0, cap: "Bắt đầu 2 giờ chiều" }])); add("c3-20", () => clocks([{ h: 10, m: 0, cap: "Bây giờ: 10 giờ sáng" }]));
  add("c3-16", () => clocks([{ h: 4, m: 0, cap: "Lan: 16 giờ" }, { h: 5, m: 0, cap: "Nam: 5 giờ chiều" }, { h: 5, m: 30, cap: "Bình: 17 giờ rưỡi" }]));
  add("c3-54", () => clocks([{ h: 7, m: 0, cap: "Mai: 19 giờ" }, { h: 6, m: 0, cap: "Lan: 6 giờ tối" }, { h: 6, m: 30, cap: "Nam: 18 giờ 30" }]));
  add("c3-28", () => polyline()); add("c3-17", () => weekStrip(2, 0, 6)); add("c3-46", () => weekStrip(2, 3, 17));
  [["c3-25", "🏠🎨", "Bác Hải sơn nhà 2 tầng"], ["c3-26", "🍳", "Mẹ nấu ăn"], ["c3-27", "🏊", "Nam bơi"], ["c3-30", "🏗️", "Xây nhà 3 tầng"], ["c3-31", "🪥", "Em đánh răng"], ["c3-32", "🏫", "Một buổi học ở trường"],
   ["c3-33", "☀️🏖️", "Mùa hè"], ["c3-34", "🎨🏠", "Sơn lại căn phòng"], ["c3-35", "😴", "Em ngủ mỗi đêm"], ["c3-36", "🧳✈️", "Chuyến du lịch gia đình"], ["c5-26", "🏠🎨", "Cô sơn lại cả ngôi nhà"]].forEach(a => add(a[0], () => scene(a[1], a[2])));

  // Chặng 4 & 5
  add("c4-3", () => bars([{ l: "Sợi dây", s: [[80, "80 cm", "gold"]] }, { l: "", s: [[20, "cắt 20", "pink"], [60, "còn ?", "q"]] }]));
  add("c4-19", () => bars([{ l: "Sợi dây", s: [[90, "90 cm", "gold"]] }, { l: "", s: [[30, "cắt 30", "pink"], [60, "còn ?", "q"]] }]));
  add("c5-33", () => splitBar("80 cm", 4, "đoạn", "Mỗi đoạn"));
  add("c4-8", () => bars([{ l: "Cả hai", s: [[56, "56 thuyền", "gold"]] }, { l: "", s: [[30, "Mai: 3 chục", "blue"], [26, "Mi: ?", "q"]] }]));
  add("c4-18", () => bars([{ l: "Cả hai", s: [[72, "72 thuyền", "gold"]] }, { l: "", s: [[40, "Mai: 4 chục", "blue"], [32, "Mi: ?", "q"]] }]));
  add("c5-31", () => bars([{ l: "Cả hai", s: [[83, "83 thuyền", "gold"]] }, { l: "", s: [[50, "Mai: 5 chục", "blue"], [33, "Mi: ?", "q"]] }]));
  add("c4-9", () => bars([{ l: "Cả hai", s: [[11, "?", "q"]] }, { l: "", s: [[7, "7 bạn", "blue"], [4, "4 bạn", "pink"]] }]));
  add("c4-20", () => bars([{ l: "Cả hai", s: [[13, "?", "q"]] }, { l: "", s: [[8, "8 bạn", "blue"], [5, "5 bạn", "pink"]] }]));
  add("c4-12", () => pile(15, "🥚", "15 quả trứng — mẹ biếu bà 10 quả"));
  add("c4-11", () => bricks(17, 11)); add("c4-24", () => bricks(14, 8)); add("c5-34", () => bricks(20, 12));
  add("c4-13", () => tiles([5, 6, 7, 8, 9])); add("c4-22", () => tiles([3, 4, 5, 6, 7])); add("c4-23", () => tiles([2, 3, 4, 5, 6])); add("c5-32", () => tiles([4, 5, 6, 7, 8]));
  add("c4-31", () => usMix([20, 1], ["half", "nickel", "penny"], "Tiền của bạn:"));
  add("c4-137", () => usMix([], ["half", "dime", "dime", "nickel"], "Chiếc ví có:"));
  add("c4-138", () => usMix([10, 5, 1, 1, 1], [], "Mia có:"));
  add(["c4-35", "c4-36", "c4-139", "c4-140"], () => usMix([1, 2, 5, 10, 20], [], "Các tờ tiền Mỹ:"));
  add(["c4-147", "c4-148"], () => usMix([], ["penny", "nickel", "dime", "half"], "Các đồng xu Mỹ:"));
  add("c4-102", () => share(20, 5, "🍓", ["🥣", "🥣", "🥣", "🥣", "🥣"])); add("c5-1", () => boxes(3, 6, "🍊", "túi")); add("c5-3", () => share(24, 4, "🍬"));
  add("c5-8", () => halfBar(16, 5, "Lan", "An")); add("c5-13", () => splitBar("900 đồng", 3, "bạn", "Mỗi bạn"));

  // ---------- gắn hình vào câu ----------
  let nCount = 0;
  CHANGS.forEach(ch => ch.items.forEach(it => {
    if (it.svg) return;
    let s = null;
    try {
      if (V[it.id]) s = V[it.id](it);
      else if (it.ctxPre) { s = calFromPre(it.ctxPre); if (s) it.ctxPre = undefined; }
      else if (typeof it.ctx === "string" && it.ctx.indexOf("Lunch Café Menu") === 0) { s = menuCard(); it.ctx = undefined; }
      else if (it.rnd !== undefined) { const m = it.q.match(/(?:Làm tròn|Round) (\d+)/); if (m) s = roundLine(+m[1], /centimet/.test(it.q) ? "cm" : /metres|meters/.test(it.q) ? "m" : ""); }
      else if (it.num !== undefined && /^Viết số (\d+) bằng chữ/.test(it.q) && typeof blocks === "function") s = blocks(Math.floor(it.num / 10), it.num % 10);
    } catch (e) { s = null; }
    if (s) { it.svg = s; nCount++; }
  }));
  if (typeof window !== "undefined") window.MATH_VISUALS = { count: nCount };
})();
