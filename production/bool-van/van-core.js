// LÕI DÙNG CHUNG cho 3 game Tiếng Việt của Bool: Châu Ngọc, hàm dựng câu (M = trắc nghiệm, F = gõ, W = viết, LOAI = phân loại từ, D = chọn dấu câu), chang().
// M(q, đáp-án-đúng, [các-đáp-án-sai], lời-giải, ref, x): vị trí đáp án đúng chọn theo hàm băm của câu hỏi → rải đều A/B/C, cố định mỗi lần chạy.
const GEMS = {
  canthan:   { name: "Hồng Ngọc Cẩn Thận",  color: "#ff3fa4", why: "gõ/viết đúng chính tả từng chữ" },
  kiennhan:  { name: "Tím Lilac Kiên Nhẫn",  color: "#b98cff", why: "nhớ đúng từ loại, dấu câu, kiểu câu" },
  tinhmat:   { name: "Vàng Tinh Mắt",        color: "#ffd166", why: "đọc kỹ bài, tìm đúng chi tiết" },
  tinhtao:   { name: "Lam Ngọc Tỉnh Táo",    color: "#6ec6ff", why: "đọc kỹ đề, chọn đúng" },
  sangtao:   { name: "Ngọc Bích Sáng Tạo",   color: "#5eead4", why: "tự nghĩ và viết thành đoạn văn" }
};
const sq = q => String(q).replace(/^Đề mới · /, "");
const hash = s => [...s].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
const M = (q, right, wrongs, why, ref, x) => { const c = hash(q) % (wrongs.length + 1), o = wrongs.slice(); o.splice(c, 0, right); return Object.assign({ k: "mc", g: "tinhtao", max: 1, q: sq(q), o, c, why, ref }, x || {}); };
const F = (q, accept, why, ref, x) => Object.assign({ k: "fill", g: "canthan", max: 1, q: sq(q), accept: [].concat(accept), why, ref }, x || {});
const W = (q, o) => Object.assign({ k: "write", g: "sangtao", max: 1, q: sq(q) }, o);
const TL = ["từ chỉ sự vật", "từ chỉ hoạt động", "từ chỉ đặc điểm"];
const LOAI = (word, i, why, ref, x) => Object.assign({ k: "mc", g: "kiennhan", max: 1, q: `“${word}” là loại từ nào?`, o: TL.slice(), c: i, why, ref, t: "sotu" }, x || {});
const DAU = ["dấu chấm (.)", "dấu chấm hỏi (?)", "dấu phẩy (,)"];
const D = (q, i, why, ref, x) => Object.assign({ k: "mc", g: "kiennhan", max: 1, q: sq(q), o: DAU.slice(), c: i, why, ref }, x || {});
function chang(o) {
  const items = [], sections = [];
  o.secs.forEach(([name, list, real]) => { const a = items.length; list.forEach(it => { it.real = !!real; items.push(it); }); sections.push([name, a, items.length]); });
  items.forEach((it, i) => { it.n = i + 1; it.id = o.id + "-" + (i + 1); });
  return Object.assign({}, o, { items, sections });
}
