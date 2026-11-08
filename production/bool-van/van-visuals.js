// HÌNH MINH HOẠ dùng chung cho 3 game Tiếng Việt của Bool (sinh bằng code, không nhúng ảnh gốc có chữ viết tay của Bool).
// Hình = SVG + emoji (hiển thị được trên điện thoại/máy tính). Mọi SVG có style="max-height:none" vì khung .mfig giới hạn 240px.
const VV = (() => {
  const E = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const wrap = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" style="max-height:none;max-width:100%;height:auto" xmlns="http://www.w3.org/2000/svg" font-family="'Be Vietnam Pro',system-ui,sans-serif">${inner}</svg>`;
  // hàng tranh: [[emoji, nhãn], ...]
  const pics = (items, o = {}) => {
    const n = items.length, cw = o.cw || 104, w = n * cw, h = o.h || 118;
    return wrap(w, h, items.map((it, i) => `<text x="${i * cw + cw / 2}" y="62" font-size="${o.size || 48}" text-anchor="middle">${it[0]}</text><text x="${i * cw + cw / 2}" y="96" font-size="14.5" font-weight="700" fill="#3a2a55" text-anchor="middle">${E(it[1])}</text>${it[2] ? `<text x="${i * cw + cw / 2}" y="113" font-size="12" fill="#7a5aa6" text-anchor="middle">${E(it[2])}</text>` : ""}`).join(""));
  };
  // sơ đồ dàn ý: ô giữa + các ô vệ tinh có mũi tên, mỗi ô: [số/nhãn, câu hỏi gợi ý]
  const mind = (center, parts, o = {}) => {
    const w = 360, n = parts.length, cols = 2, rows = Math.ceil(n / cols), rh = 74, h = 70 + rows * rh + 20;
    const cx = w / 2, cy = 36;
    let s = `<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 8 4 0 8z" fill="#b98cff"/></marker></defs>`;
    s += `<rect x="${cx - 100}" y="${cy - 24}" width="200" height="48" rx="14" fill="#ff3fa4"/><text x="${cx}" y="${cy + 6}" font-size="16" font-weight="800" fill="#fff" text-anchor="middle">${o.emoji ? o.emoji + " " : ""}${E(center)}</text>`;
    parts.forEach((p, i) => {
      const c = i % cols, r = Math.floor(i / cols), x = 12 + c * 176, y = 84 + r * rh;
      const odd = i === n - 1 && n % 2 === 1, bx = odd ? 92 : x, bw = odd ? 176 : 164;
      s += `<path d="M${cx} ${cy + 24} L${bx + bw / 2} ${y}" stroke="#b98cff" stroke-width="2" fill="none" marker-end="url(#ar)"/>`;
      s += `<rect x="${bx}" y="${y}" width="${bw}" height="${rh - 12}" rx="12" fill="#f3e9ff" stroke="#b98cff" stroke-width="1.5"/><text x="${bx + bw / 2}" y="${y + 22}" font-size="14" font-weight="800" fill="#6a1bb8" text-anchor="middle">${E(p[0])}</text>`;
      p[1].split("\n").forEach((ln, k) => { s += `<text x="${bx + bw / 2}" y="${y + 40 + k * 15}" font-size="11.5" fill="#3a2a55" text-anchor="middle">${E(ln)}</text>`; });
    });
    return wrap(w, h, s);
  };
  // chiếc bánh burger dàn ý (tuần 8): lớp = [nhãn, màu]
  const burger = layers => {
    const w = 340, lh = 46, h = layers.length * (lh + 6) + 20;
    const cols = ["#f6c26b", "#7ac36a", "#e8665a", "#ffd166", "#b98cff", "#f6c26b"];
    return wrap(w, h, layers.map((l, i) => { const y = 10 + i * (lh + 6), top = i === 0, bot = i === layers.length - 1; const rx = top || bot ? 22 : 10; return `<rect x="14" y="${y}" width="${w - 28}" height="${lh}" rx="${rx}" fill="${cols[i % cols.length]}"/><text x="${w / 2}" y="${y + 20}" font-size="14" font-weight="800" fill="#3a1f00" text-anchor="middle">${E(l[0])}</text><text x="${w / 2}" y="${y + 37}" font-size="11.5" fill="#3a1f00" text-anchor="middle">${E(l[1] || "")}</text>`; }).join(""));
  };
  // cái cốc hỏi: 1 ô lớn với emoji + câu chú thích
  const scene = (emoji, caption, sub) => wrap(340, 130, `<text x="170" y="74" font-size="62" text-anchor="middle">${emoji}</text><text x="170" y="104" font-size="15" font-weight="700" fill="#3a2a55" text-anchor="middle">${E(caption)}</text>${sub ? `<text x="170" y="122" font-size="12" fill="#7a5aa6" text-anchor="middle">${E(sub)}</text>` : ""}`);
  // hai nhóm từ: tên nhóm + từ
  const groups = (g) => wrap(340, 130, g.map((x, i) => `<rect x="${10 + i * 165}" y="10" width="155" height="110" rx="14" fill="${i ? "#e9fbf4" : "#ffe9f5"}" stroke="${i ? "#2fbf9b" : "#ff3fa4"}" stroke-width="2"/><text x="${87 + i * 165}" y="34" font-size="14" font-weight="800" fill="${i ? "#127a60" : "#b0166e"}" text-anchor="middle">${E(x[0])}</text>${x[1].map((w, k) => `<text x="${87 + i * 165}" y="${58 + k * 18}" font-size="13" fill="#3a2a55" text-anchor="middle">${E(w)}</text>`).join("")}`).join(""));
  // bảng tên đồ vật – công dụng
  const table = rows => wrap(340, 28 + rows.length * 30, `<rect x="6" y="4" width="328" height="24" fill="#ffd166"/><text x="60" y="21" font-size="13" font-weight="800" text-anchor="middle" fill="#3a1f00">Đồ dùng</text><text x="230" y="21" font-size="13" font-weight="800" text-anchor="middle" fill="#3a1f00">Công dụng</text>` + rows.map((r, i) => `<rect x="6" y="${28 + i * 30}" width="328" height="30" fill="${i % 2 ? "#fff8e6" : "#fff"}" stroke="#e0c27a"/><text x="14" y="${48 + i * 30}" font-size="13" fill="#3a2a55">${r[0]}</text><text x="120" y="${48 + i * 30}" font-size="12.5" fill="#3a2a55">${E(r[1])}</text>`).join(""));
  return { pics, mind, burger, scene, groups, table };
})();
