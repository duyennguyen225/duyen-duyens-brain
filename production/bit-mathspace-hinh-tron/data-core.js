// LÕI DÙNG CHUNG cho game «Hành Tinh Tròn» (copy từ data-cd3.js: GEMS + hàm dựng câu hỏi; từ data-cd3-b34.js: xlp/xX/xtz). KHÔNG chứa chặng của game cũ «Tinh Vân Tam Giác».
const GEMS = {
  benchi:   { name: "Bền Chí",   icon: "flame",     color: "#ff9147", why: "làm trọn bài dài nhiều bước" },
  dungcam:  { name: "Dũng Cảm",  icon: "shield",    color: "#ff5a5f", why: "dám thử bài thử thách" },
  tinhtao:  { name: "Tỉnh Táo",  icon: "compass",   color: "#3fa7f5", why: "đọc kỹ đề, nhìn đúng hình" },
  canthan:  { name: "Cẩn Thận",  icon: "telescope", color: "#41d99b", why: "tính chuẩn, đúng đơn vị, đúng dấu phẩy" },
  sangtao:  { name: "Sáng Tạo",  icon: "puzzle",    color: "#a58bff", why: "nối thêm đường, chia hình để tìm lối ra" },
  kiennhan: { name: "Kiên Nhẫn", icon: "clock",     color: "#f5c542", why: "đi từng bước, không nhảy cóc" },
  trungthuc:{ name: "Trung Thực",icon: "heart",     color: "#ff7fa3", why: "chấm bài mình đúng như đã làm" }
};

// ----- hàm dựng câu hỏi -----
const mc = (q, o, c, why, ref, fig) => ({ k: "mc", g: "tinhtao", max: 1, q, o, c, why, ref, fig });
// LƯU Ý: đáp số câu điền lưu ở `v` (KHÔNG phải `n` — `n` là số thứ tự câu, dòng cuối file gán it.n = i + 1; từng đè mất đáp số, sửa 26/11/2026)
const fill = (q, v, u, why, ref, src, fig) => ({ k: "fill", g: "canthan", max: 1, q, v, u, why, ref, src: src || "MathX", fig });
const es = (g, ref, q, max, steps, ans, tip, src, fig) => ({ k: "es", g, max, ref, q, steps, ans, tip, src: src || "MathX", fig });
// sơ đồ hình: P điểm, L đoạn ("AB BC"), D đoạn nét đứt, S vùng tô (chuỗi điểm theo thứ tự), T chữ [x,y,text], R góc vuông [đỉnh, điểm1, điểm2], nl điểm không gắn nhãn
const F = (w, h, P, L, o = {}) => Object.assign({ w, h, P, L, D: "", S: [], T: [], R: [], nl: "" }, o);

const TRI = { A: [110, 10], B: [10, 150], C: [230, 150] };
const tri = (extra, L, o = {}) => F(260, 170, Object.assign({}, TRI, extra), "AB BC CA " + L, o);
const xlp = (a, b, t) => [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t)];
const xX = (p, q, r, s) => { // giao điểm hai đường PQ và RS
  const d = (p[0] - q[0]) * (r[1] - s[1]) - (p[1] - q[1]) * (r[0] - s[0]);
  const a = p[0] * q[1] - p[1] * q[0], b = r[0] * s[1] - r[1] * s[0];
  return [Math.round((a * (r[0] - s[0]) - (p[0] - q[0]) * b) / d), Math.round((a * (r[1] - s[1]) - (p[1] - q[1]) * b) / d)];
};
const xA = TRI.A, xB = TRI.B, xC = TRI.C;
const xtz = (extra, L, o = {}) => F(260, 140, Object.assign({ A: [75, 15], B: [170, 15], C: [245, 120], D: [10, 120] }, extra), "AB BC CD DA " + L, o);
const AI = "AI";
const CHANGS = [];
