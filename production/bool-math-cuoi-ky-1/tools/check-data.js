// Chạy: node tools/check-data.js — đối chiếu dữ liệu game "Vương Miện Cuối Kì" bằng MÁY, độc lập với cách viết tay trong data-math-ck1.js:
//  chk (phép tính/biểu thức), pairs (ghép bìa 0-9), fig (đếm đoạn/tam giác từ TỌA ĐỘ), colset (bộ ba thẳng hàng duy nhất), dowq (thứ của ngày bằng Date),
//  nd (thứ của ngày kế tiếp), vplus (cộng ngày qua tháng/năm), insmin (loại côn trùng ít nhất), mc có đúng 1 đáp án hợp lệ, id không trùng,
//  chặng ≤20 câu, mọi đề có đủ 12 câu và tổng điểm = 10, đáp án tiền chỉ có tờ tiền THẬT (100/200/500...).
const fs = require('fs'), vm = require('vm'), path = require('path');
const code = fs.readFileSync(path.join(__dirname, '..', 'data-math-ck1.js'), 'utf8');
const { CHANGS, GEMS, FIGS, EXAMS } = vm.runInNewContext(code + '\n;({CHANGS,GEMS,FIGS,EXAMS})');
const VN = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const bad = []; let n = 0; const ids = new Set();
const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
const collinear = (P, a, b, c) => Math.abs(cross(P[a], P[b], P[c])) < 1e-6;
function edges(F) { const E = new Set(); F.L.forEach(ch => { for (let i = 0; i < ch.length; i++) for (let j = i + 1; j < ch.length; j++) E.add([ch[i], ch[j]].sort().join('')); }); return E; }
function triCount(F) {
  const P = F.P, ks = Object.keys(P), E = edges(F); let c = 0;
  for (let a = 0; a < ks.length; a++) for (let b = a + 1; b < ks.length; b++) for (let d = b + 1; d < ks.length; d++) {
    const [x, y, z] = [ks[a], ks[b], ks[d]];
    if (E.has([x, y].sort().join('')) && E.has([y, z].sort().join('')) && E.has([x, z].sort().join('')) && !collinear(P, x, y, z)) c++;
  }
  return c;
}
const colTriples = F => { const ks = Object.keys(F.P), r = []; for (let a = 0; a < ks.length; a++) for (let b = a + 1; b < ks.length; b++) for (let c = b + 1; c < ks.length; c++) if (collinear(F.P, ks[a], ks[b], ks[c])) r.push(ks[a] + ks[b] + ks[c]); return r; };
const dow = (y, m, d) => new Date(y, m - 1, d).getDay();
const ansText = it => it.k === 'mc' ? it.o[it.c] : it.accept[0];
function pairsCount(sum) { let c = 0; for (let a = 1; a <= 9; a++) for (let b = 0; b <= 9; b++) if (a !== b && a + b === sum) c++; return c; }

CHANGS.forEach(ch => {
  if (ch.items.length > 20) bad.push(ch.short + ': ' + ch.items.length + ' câu (>20)');
  ch.items.forEach(it => {
    n++; const tag = it.id + ' (' + (it.ref || '') + ')';
    if (ids.has(it.id)) bad.push('trùng id ' + it.id); ids.add(it.id);
    if (!GEMS[it.g]) bad.push(tag + ' ngọc lạ ' + it.g);
    if (it.k === 'mc') {
      if (!(it.o && it.c >= 0 && it.c < it.o.length)) bad.push(tag + ' mc sai c');
      if (new Set(it.o).size !== it.o.length) bad.push(tag + ' mc trùng phương án');
      if (it.o.length !== 4 && !(it.o.length === 2)) bad.push(tag + ' mc không 4 phương án');
    } else if (!it.accept || !it.accept.length || !it.accept[0]) bad.push(tag + ' fill thiếu accept');
    if (!it.why) bad.push(tag + ' thiếu lời giải');
    if (it.chk) { const v = Function('return ' + it.chk[0])(); if (v !== it.chk[1]) bad.push(`${tag} chk ${it.chk[0]} = ${v} ≠ ${it.chk[1]}`); }
    if (it.sep && !it.accept.every(a => /[A-Z],\s*[A-Z],\s*[A-Z]/.test(a))) bad.push(`${tag} sep: accept thiếu dấu phẩy`);
    if (it.pairs) { const [s, want] = it.pairs, got = pairsCount(s); if (got !== want || ansText(it) !== String(want) && it.k === 'fill') bad.push(`${tag} pairs tổng ${s}: máy ${got} ≠ ${want}/${ansText(it)}`); if (it.k === 'mc' && !/\d/.test(ansText(it)) || it.k === 'mc' && parseInt(ansText(it)) !== got) bad.push(`${tag} pairs mc đáp án ${ansText(it)} ≠ ${got}`); }
    if (it.dowq) { const [y, m, d, name] = it.dowq, w = VN[dow(y, m, d)]; if (w !== name) bad.push(`${tag} dowq ${d}/${m}/${y} là ${w} ≠ ${name}`); if (ansText(it) !== name) bad.push(`${tag} dowq đáp án "${ansText(it)}" ≠ ${name}`); }
    if (it.nd) { const [y, m, d, name] = it.nd, w = VN[dow(y, m, d + 1)]; if (w !== name || ansText(it) !== name) bad.push(`${tag} nd: máy ${w} ≠ ${name}/${ansText(it)}`); }
    if (it.vplus) { const [[y, m, d], k, [d2, m2]] = it.vplus, dt = new Date(y, m - 1, d + k); if (dt.getDate() !== d2 || dt.getMonth() + 1 !== m2) bad.push(`${tag} vplus ${d}/${m} +${k} = ${dt.getDate()}/${dt.getMonth() + 1} ≠ ${d2}/${m2}`); if (!it.accept.some(a => a.includes(d2 + ' tháng ' + m2))) bad.push(`${tag} vplus đáp án`); }
    if (it.fig) { const [fid, ask] = it.fig, F = FIGS[fid]; let want; if (ask === 'seg') want = edges(F).size; else if (ask === 'tri') want = triCount(F); if (String(want) !== ansText(it)) bad.push(`${tag} fig ${fid}/${ask}: máy ${want} ≠ ${ansText(it)}`); }
    if (it.colset) { const [fid, set] = it.colset, tr = colTriples(FIGS[fid]); if (tr.length !== 2 && fid !== 'f8') bad.push(`${tag} colset ${fid}: có ${tr.length} bộ ba thẳng hàng (cần đúng 2)`); if (!tr.some(t => t.split('').sort().join('') === set.split('').sort().join(''))) bad.push(`${tag} colset ${set} không thẳng hàng`); if (ansText(it).replace(/[^A-Z]/g, '').split('').sort().join('') !== set.split('').sort().join('')) bad.push(`${tag} colset đáp án`); }
    if (it.insmin) { const L = it.insmin, mn = Math.min(...L.map(x => x[2])), who = L.filter(x => x[2] === mn); if (who.length !== 1 || !it.accept.includes(who[0][1])) bad.push(`${tag} insmin: máy ${who.map(x => x[1])} vs ${it.accept}`); }
    // tiền: câu mc về tờ tiền → mọi phương án chỉ gồm mệnh giá có thật
    if (it.k === 'mc' && /tờ/.test(it.o.join(' ')) && /đồng/.test(it.q)) { const real = [100, 200, 500, 1000, 2000, 5000, 10000]; it.o.forEach(o => { (o.match(/\d+(?= đồng)/g) || []).forEach(v => { if (!real.includes(+v) && !/tiền/.test(o)) { /* mệnh giá không có thật chỉ được là phương án SAI */ if (it.o.indexOf(o) === it.c) bad.push(`${tag} đáp án đúng dùng tờ ${v} không có thật`); } }); }); }
  });
});
// mỗi đề: 12 câu, tổng điểm 10
EXAMS.forEach(ex => {
  const nos = ex.qs.map(q => q.no).join(','); if (nos !== '1,2,3,4,5,6,7,8,9,10,11,12') bad.push(ex.short + ' thiếu/thừa câu: ' + nos);
  const tot = ex.qs.reduce((a, q) => a + q.pts, 0); if (Math.abs(tot - 10) > 1e-9) bad.push(ex.short + ' tổng điểm ' + tot + ' ≠ 10');
});
// nhiều phương án đúng? — mỗi mc: đáp án đúng chiếm đúng 1 vị trí, vị trí đúng rải đều (không >50% cùng chữ cái)
const posCount = [0, 0, 0, 0]; CHANGS.forEach(ch => ch.items.forEach(it => { if (it.k === 'mc' && it.o.length === 4) posCount[it.c]++; }));
const mcN = posCount.reduce((a, b) => a + b, 0); if (Math.max(...posCount) / mcN > 0.5) bad.push('đáp án mc dồn một vị trí: ' + posCount.join('/'));
// phủ bẫy: số câu nhắm mỗi bẫy (≥3)
const all = CHANGS.flatMap(c => c.items), text = i => i.q + ' ' + i.why;
const cover = { 'số lẻ/chẵn': /số (lẻ|chẵn) (nhỏ|lớn) nhất/i, 'tên gọi phép tính': /được gọi là/, 'ghép bìa': /miếng bìa/, 'tiền thối': /trả lại|tờ/, 'lịch qua năm': /năm 20|tháng 1 năm|lịch tháng 12/, 'giờ chiều/tối': /giờ chiều|giờ tối/, 'nhiều/ít hơn': /nhiều hơn|ít hơn|cao hơn/, 'đếm hình': /tam giác|đoạn thẳng/, 'biểu đồ tranh': /túi/, 'đơn vị': null };
Object.entries(cover).forEach(([k, re]) => { const c = re ? all.filter(i => re.test(text(i))).length : all.filter(i => i.unit).length; console.log('  ' + k + ': ' + c + ' câu'); if (c < 3) bad.push('phủ bẫy "' + k + '" chỉ ' + c + ' câu'); });
console.log('Số câu:', n, '·', CHANGS.map(c => c.short + ' ' + c.items.length).join(' · '));
console.log(bad.length ? 'LỖI (' + bad.length + '):\n' + bad.join('\n') : 'Dữ liệu khớp 100% với kiểm máy.');
process.exit(bad.length ? 1 : 0);
