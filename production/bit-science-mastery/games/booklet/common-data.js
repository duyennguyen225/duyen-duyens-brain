// BỘ HÀM DÙNG CHUNG cho các game Science "ôn chắc" của Bit (Week 9 / Booklet / Reviewer / ...).
// Mỗi game = index.html (khung) + common-data.js (file này) + data.js (CHANGS của game đó) + bit-game-kit.js.
// Câu: mc (chọn) / fill (gõ). Trường `src`: "ph" (mặc định) = giống hệt phiếu, đáp án theo cô chấm; "sug" = giống phiếu nhưng cô chưa có dấu/đáp án vault suy; "own" = câu mới vault soạn.
const GEMS = {
  tinhtao:  { name: "Tỉnh Táo",  icon: "compass", color: "#3fa7f5", why: "chọn đúng khái niệm, không lẫn cặp từ" },
  canthan:  { name: "Cẩn Thận",  icon: "telescope", color: "#41d99b", why: "gõ đúng chính tả thuật ngữ khoa học" },
  kiennhan: { name: "Kiên Nhẫn", icon: "clock",   color: "#f5c542", why: "kể đủ cả bộ, đủ ý" },
  sangtao:  { name: "Sáng Tạo",  icon: "puzzle",  color: "#a58bff", why: "giải thích vì sao, đọc bảng/đồ thị, dự đoán" },
  benchi:   { name: "Bền Chí",   icon: "flame",   color: "#ff9147", why: "vượt câu thử thách / Boss" }
};
function expand(s) { const m = s.match(/\{([^{}]+)\}/); if (!m) return [s]; return m[1].split("|").flatMap(o => expand(s.replace(m[0], o))); }
function acc() { const out = []; [].slice.call(arguments).forEach(s => expand(s).forEach(e => out.push(e))); return out.filter((x, i) => out.indexOf(x) === i); }
// bộ n ý, mọi thứ tự (n=2 hoặc 3): "a, b and c" / "a, b, c" / "a b c" ...
function lst() {
  const a = [].slice.call(arguments), out = [];
  const perm = x => x.length < 2 ? [x] : x.flatMap((v, i) => perm(x.filter((_, j) => j !== i)).map(r => [v].concat(r)));
  perm(a).forEach(p => { const L = p.length, head = p.slice(0, L - 1).join(", "); out.push(head + " and " + p[L - 1], head + ", and " + p[L - 1], p.join(", "), p.join(" "), p.join(" and "), p.join(" + "), p.join(","), p.join(" & ")); });
  return out.filter((x, i) => out.indexOf(x) === i);
}
const tbl = (head, rows, cap) => '<table class="dt">' + (cap ? "<caption>" + cap + "</caption>" : "") + "<tr>" + head.map(h => "<th>" + h + "</th>").join("") + "</tr>" + rows.map(r => "<tr>" + r.map(c => "<td>" + c + "</td>").join("") + "</tr>").join("") + "</table>";
const mc = (q, o, c, why, ref, x) => Object.assign({ k: "mc", g: "tinhtao", max: 1, q, o, c, why, ref }, x || {});
const mcf = (q, o, c, why, ref, x) => mc(q, o, c, why, ref, Object.assign({ fo: true }, x || {}));   // fo = giữ nguyên thứ tự phương án (True/False, (1)(2)(3)(4)…)
const fw = (q, accept, why, ref, x) => Object.assign({ k: "fill", g: "canthan", max: 1, q, accept: [].concat(accept), why, ref }, x || {});
const TF = ["True", "False"], RV = ["Reversible", "Irreversible"], INEX = ["Inhalation", "Exhalation"], CI = ["Conductor", "Insulator"];
const OWN = { src: "own" }, SUG = { src: "sug" };
const part = (name, items) => ({ name, items });
// finalize: xáo vị trí đáp án đúng (cố định, không random mỗi lần mở) cho câu mc không có cờ fo, rồi dựng Boss tổng hợp, rồi đánh số.
// bossN = số câu Boss; Boss rút đều từ mọi chặng (mỗi chặng ~bossN/số chặng), ưu tiên câu `hard:true` trước.
function finalize(CHANGS, bossCfg) {
  let k = 0, seed = 12345; const cnt = [0, 0, 0, 0, 0, 0];   // seed cố định → vị trí đáp án đúng giả-ngẫu-nhiên nhưng KHÔNG đổi giữa các lần mở
  CHANGS.forEach(ch => ch.parts.forEach(p => p.items.forEach(it => {
    if (it.k !== "mc" || it.fo) return;
    const n = it.o.length, right = it.o[it.c], rest = it.o.filter((_, i) => i !== it.c), r = k % rest.length, rot = rest.slice(r).concat(rest.slice(0, r)), least = Math.min.apply(null, cnt.slice(0, n)), cand = []; let target;
    for (let i = 0; i < n; i++) if (cnt[i] === least) cand.push(i);
    target = cand[((seed = (seed * 1103515245 + 12345) & 0x7fffffff) >> 9) % cand.length]; cnt[target]++;
    rot.splice(target, 0, right); it.o = rot; it.c = target; k++;
  })));
  if (bossCfg) {
    const pool = []; CHANGS.forEach(ch => { const its = []; ch.parts.forEach(p => p.items.forEach(it => its.push(it))); its.sort((a, b) => (b.hard ? 1 : 0) - (a.hard ? 1 : 0)); pool.push(its); });
    const per = Math.ceil(bossCfg.n / pool.length), picked = [];
    for (let r = 0; r < per; r++) pool.forEach(its => { if (its[r] && picked.length < bossCfg.n) picked.push(Object.assign({}, its[r], { boss: true, src: its[r].src })); });
    picked.sort((a, b) => ((a.k === "mc" ? 0 : 1) - (b.k === "mc" ? 0 : 1)) || 0);
    // trộn xen kẽ mc/fill để không dồn một loại
    const mcs = picked.filter(x => x.k === "mc"), fls = picked.filter(x => x.k !== "mc"), mix = [];
    while (mcs.length || fls.length) { if (fls.length) mix.push(fls.shift()); if (mcs.length) mix.push(mcs.shift()); }
    CHANGS.push(Object.assign({ id: "boss", color: "#ff5a5f", icon: "flame", short: "Boss", date: "Boss tổng hợp · rút từ mọi chặng (" + mix.length + " câu)", blurb: "Trận cuối: câu rút đều từ các chặng trên. Làm sau khi đã thông các chặng.", recap: ["Boss rút đúng các câu đã làm ở các chặng — câu nào sai thì quay về chặng gốc đọc lại thẻ ôn nhanh.", "Muốn lên ⭐ Vững: làm Boss thêm một lần sau ít nhất 2 ngày và vẫn đạt từ 80%."] }, bossCfg, { parts: [part("Boss tổng hợp", mix)] }));
  }
  CHANGS.forEach(ch => { ch.items = []; ch.sections = []; ch.parts.forEach(p => { const a = ch.items.length; p.items.forEach(it => ch.items.push(it)); ch.sections.push([p.name, a, ch.items.length]); }); ch.items.forEach((it, i) => { it.n = i + 1; it.id = ch.id + "-" + (i + 1); }); });
}
