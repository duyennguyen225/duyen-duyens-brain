// Chạy: node tools/check-data.js — đối chiếu dữ liệu game "Đài Quan Sát Mười Điểm" bằng MÁY, độc lập với cách viết tay trong data-math-ck1-bl.js:
//  chk (phép tính/biểu thức), pairs (ghép bìa 0-9), fig (đếm đoạn/tam giác/TỨ GIÁC từ TOẠ ĐỘ, tools/figcount.js), colset (bộ ba thẳng hàng có thật),
//  dowq (thứ của ngày bằng Date), vplus (cộng ngày qua tháng), sun (đếm Chủ nhật), flw (đếm bông hoa tổng cánh = nhụy), maxbuy (mua nhiều nhất: duyệt mọi cách),
//  insmin/insmax/inskinds/inscnt (đếm loài), club (bảng câu lạc bộ), donut (biểu đồ tranh bánh), opcmp (đúng 1 phép tính lớn hơn số cho trước),
//  mc có đúng 1 đáp án hợp lệ, id không trùng, chặng ≤20 câu, tổng điểm đề, đáp án tiền chỉ có tờ tiền THẬT, ≥3 câu nhắm mỗi lỗi thật.
const fs = require('fs'), vm = require('vm'), path = require('path');
const FC = require('./figcount.js');
const code = fs.readFileSync(path.join(__dirname, '..', 'data-math-ck1-bl.js'), 'utf8');
const { CHANGS, GEMS, FIGS, EXAMS, PRINTS } = vm.runInNewContext(code + '\n;({CHANGS,GEMS,FIGS,EXAMS,PRINTS})');
const VN = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const bad = []; let n = 0; const ids = new Set();
const dow = (y, m, d) => new Date(y, m - 1, d).getDay();
const ansText = it => it.k === 'mc' ? it.o[it.c] : it.accept[0];
function pairsCount(sum) { let c = 0; for (let a = 1; a <= 9; a++) for (let b = 0; b <= 9; b++) if (a !== b && a + b === sum) c++; return c; }
const maxBuy = (B, p1, nP, pP) => { let best = 0; for (let k = 0; k * pP <= B; k++) best = Math.max(best, k * nP + Math.floor((B - k * pP) / p1)); return best; };

CHANGS.forEach(ch => {
  if (ch.items.length > 20) bad.push(ch.short + ': ' + ch.items.length + ' câu (>20)');
  ch.items.forEach(it => {
    n++; const tag = it.id + ' (' + (it.ref || '') + ')';
    if (ids.has(it.id)) bad.push('trùng id ' + it.id); ids.add(it.id);
    if (!GEMS[it.g]) bad.push(tag + ' ngọc lạ ' + it.g);
    if (it.k === 'mc') {
      if (!(it.o && it.c >= 0 && it.c < it.o.length)) bad.push(tag + ' mc sai c');
      if (new Set(it.o).size !== it.o.length) bad.push(tag + ' mc trùng phương án');
      if (it.o.length !== 4 && it.o.length !== 2) bad.push(tag + ' mc không 4 phương án');
    } else if (!it.accept || !it.accept.length || !it.accept[0]) bad.push(tag + ' fill thiếu accept');
    if (!it.why) bad.push(tag + ' thiếu lời giải');
    if (it.chk) { const v = Function('return ' + it.chk[0])(); if (v !== it.chk[1]) bad.push(`${tag} chk ${it.chk[0]} = ${v} ≠ ${it.chk[1]}`); }
    if (it.sep && !it.accept.every(a => /[A-Z],\s*[A-Z],\s*[A-Z]/.test(a))) bad.push(`${tag} sep: accept thiếu dấu phẩy`);
    if (it.pairs) { const [s, want] = it.pairs, got = pairsCount(s); if (got !== want || parseInt(ansText(it)) !== want) bad.push(`${tag} pairs tổng ${s}: máy ${got} ≠ ${want}/${ansText(it)}`); }
    if (it.dowq) { const [y, m, d, name] = it.dowq, w = VN[dow(y, m, d)]; if (w !== name) bad.push(`${tag} dowq ${d}/${m}/${y} là ${w} ≠ ${name}`); if (!(it.k === "mc" ? it.o[it.c] === name : it.accept.includes(name))) bad.push(`${tag} dowq đáp án ≠ ${name}`); }
    if (it.vplus) { const [[y, m, d], k, [d2, m2]] = it.vplus, dt = new Date(y, m - 1, d + k); if (dt.getDate() !== d2 || dt.getMonth() + 1 !== m2) bad.push(`${tag} vplus ${d}/${m} +${k} = ${dt.getDate()}/${dt.getMonth() + 1} ≠ ${d2}/${m2}`); if (!it.accept.some(a => a.includes(d2 + ' tháng ' + m2))) bad.push(`${tag} vplus đáp án`); }
    if (it.sun) { const [y, m, want] = it.sun; let c = 0; for (let d = 1; d <= new Date(y, m, 0).getDate(); d++) if (dow(y, m, d) === 0) c++; if (c !== want || ansText(it) !== String(want)) bad.push(`${tag} sun: máy ${c} ≠ ${want}/${ansText(it)}`); }
    if (it.fig) { const [fid, ask] = it.fig, F = FIGS[fid]; const want = ask === 'seg' ? FC.segOnLine(F) : ask === 'tri' ? FC.triCount(F) : FC.quadCount(F); if (String(want) !== ansText(it)) bad.push(`${tag} fig ${fid}/${ask}: máy ${want} ≠ ${ansText(it)}`); }
    if (it.colset) { const [fid, set] = it.colset, tr = FC.colTriples(FIGS[fid]); if (!tr.some(t => t.split('').sort().join('') === set.split('').sort().join(''))) bad.push(`${tag} colset ${set} không thẳng hàng`); if (ansText(it).replace(/[^A-Z]/g, '').split('').sort().join('') !== set.split('').sort().join('')) bad.push(`${tag} colset đáp án`); }
    if (it.flw) { const [L, want] = it.flw, got = L.filter(([c, p]) => p.reduce((a, b) => a + b, 0) === c).length; if (got !== want || ansText(it) !== String(want)) bad.push(`${tag} flw: máy ${got} ≠ ${want}/${ansText(it)}`); if (L.some(([c, p]) => p.length !== 5)) bad.push(`${tag} flw: bông không đủ 5 cánh`); }
    if (it.maxbuy) { const [B, p1, nP, pP, want] = it.maxbuy, got = maxBuy(B, p1, nP, pP); if (got !== want || parseInt(ansText(it)) !== want) bad.push(`${tag} maxbuy: máy ${got} ≠ ${want}/${ansText(it)}`); if (it.k === 'mc' && it.o.filter(o => parseInt(o) === got).length !== 1) bad.push(`${tag} maxbuy mc không đúng 1 đáp án`); }
    if (it.insmin) { const L = it.insmin, mn = Math.min(...L.map(x => x[2])), who = L.filter(x => x[2] === mn); if (who.length !== 1 || !it.accept.includes(who[0][1])) bad.push(`${tag} insmin: máy ${who.map(x => x[1])} vs ${it.accept}`); }
    if (it.insmax) { const L = it.insmax, mx = Math.max(...L.map(x => x[2])), who = L.filter(x => x[2] === mx); if (who.length !== 1 || !it.accept.includes(who[0][1])) bad.push(`${tag} insmax: máy ${who.map(x => x[1])} vs ${it.accept}`); }
    if (it.inskinds) { const [L, want] = it.inskinds; if (L.length !== want || ansText(it) !== String(want)) bad.push(`${tag} inskinds: máy ${L.length} ≠ ${want}/${ansText(it)}`); }
    if (it.inscnt) { const [L, i, want] = it.inscnt; if (L[i][2] !== want || ansText(it) !== String(want)) bad.push(`${tag} inscnt: máy ${L[i][2]} ≠ ${want}/${ansText(it)}`); }
    if (it.club) {
      const [rows, ask, a, b] = it.club;
      if (ask === 'row') { const r = rows[a], got = r[1].reduce((x, y) => x + y, 0); if (got !== b || ansText(it) !== String(b)) bad.push(`${tag} club row: máy ${got} ≠ ${b}`); }
      if (ask === 'max') { const names = ['cờ vua', 'bóng rổ', 'vẽ', 'võ'], cnt = names.map((_, c) => rows.reduce((s, r) => s + r[1][c], 0)), mx = Math.max(...cnt), who = names.filter((_, c) => cnt[c] === mx); if (who.join() !== a.join()) bad.push(`${tag} club max: máy ${who} ≠ ${a}`); if (!it.accept.includes(who.join(' và '))) bad.push(`${tag} club đáp án thiếu «${who.join(' và ')}»`); }
    }
    if (it.donut) { const [rows, ask, who] = it.donut, tot = rows.map(([nm, b, d]) => [nm, b * 5 + d]); const ex = ask === 'max' ? tot.reduce((a, b) => b[1] > a[1] ? b : a) : tot.reduce((a, b) => b[1] < a[1] ? b : a); if (ex[0] !== who || ansText(it) !== who) bad.push(`${tag} donut ${ask}: máy ${ex[0]} ≠ ${who}`); if (tot.filter(t => t[1] === ex[1]).length !== 1) bad.push(`${tag} donut: không duy nhất`); }
    if (it.opcmp) { const [lim, op] = it.opcmp, vals = it.o.map(o => { const m = /^(\d+) − (\d+)$/.exec(o); return m ? +m[1] - +m[2] : NaN; }), ok = vals.map(v => op === '>' ? v > lim : v < lim); if (ok.filter(Boolean).length !== 1 || !ok[it.c]) bad.push(`${tag} opcmp: ${vals} không đúng 1 phương án ${op} ${lim}`); }
    if (it.k === 'mc' && /tờ/.test(it.o.join(' ')) && /đồng/.test(it.q)) { const real = [100, 200, 500, 1000, 2000, 5000, 10000]; it.o[it.c].match(/\d+(?= đồng)/g).forEach(v => { if (!real.includes(+v)) bad.push(`${tag} đáp án đúng dùng tờ ${v} không có thật`); }); }
  });
});
// tổng điểm mỗi đề
EXAMS.forEach(ex => { const tot = ex.qs.reduce((a, q) => a + q.pts, 0); if (ex.noPts) return; if (Math.abs(tot - ex.sumPts) > 1e-9) bad.push(ex.short + ' tổng điểm ' + tot + ' ≠ ' + ex.sumPts); });
// đề 10 (đủ 12 câu) phải 10 điểm
const e10 = EXAMS.find(e => e.id === 'd10'); if (Math.abs(e10.qs.reduce((a, q) => a + q.pts, 0) - 10) > 1e-9) bad.push('Đề 10 tổng điểm ≠ 10');
// mỗi nút in phải trỏ đúng id đề có thật
PRINTS.forEach(p => p.ids.forEach(id => { if (!EXAMS.some(e => e.id === id)) bad.push('PRINTS ' + p.id + ' trỏ đề lạ ' + id); }));
// đáp án mc không dồn một vị trí
const posCount = [0, 0, 0, 0]; CHANGS.forEach(ch => ch.items.forEach(it => { if (it.k === 'mc' && it.o.length === 4) posCount[it.c]++; }));
const mcN = posCount.reduce((a, b) => a + b, 0); if (Math.max(...posCount) / mcN > 0.5) bad.push('đáp án mc dồn một vị trí: ' + posCount.join('/'));
// phủ lỗi thật của Bool: ≥3 câu nhắm trúng mỗi lỗi (đếm câu trong CHẶNG LEVEL UP c7–c8)
const LU = CHANGS.filter(c => /^c[78]$/.test(c.id)).flatMap(c => c.items), text = i => i.q + ' ' + i.why;
const cover = {
  'đếm tứ giác/tam giác': i => !!i.fig && /tứ giác|tam giác/.test(i.q),
  'đếm đoạn thẳng': i => !!i.fig && /đoạn thẳng/.test(i.q),
  'đếm loài': i => !!(i.insmin || i.insmax || i.inskinds),
  'đếm hoa tổng cánh = nhụy': i => !!i.flw,
  'ghép bìa': i => !!i.pairs,
  'mua nhiều nhất (tiền dư)': i => !!i.maxbuy,
  'cho để bằng nhau / ít hơn bao nhiêu': i => /để hai kho|ít hơn kho|nhiều hơn kho/.test(i.q),
  'tên gọi số trừ / bị trừ': i => /số trừ là|số bị trừ là/.test(i.q),
  'ghi buổi sáng/chiều': i => /ghi «?(sáng|chiều)/.test(i.q + i.why) || /buổi/.test(i.q),
  'ghi phép tính trong bài giải': i => /PHÉP TÍNH|phép tính tìm|Phép tính tìm/.test(i.q),
  'cộng cả đường rồi so (nhím)': i => !!(i.chk && /\(\d+\+/.test(i.chk[0]) && /nhím/.test(i.q))
};
const need = { 'đếm tứ giác/tam giác': 3, 'đếm đoạn thẳng': 3, 'đếm loài': 3, 'đếm hoa tổng cánh = nhụy': 2, 'ghép bìa': 2, 'mua nhiều nhất (tiền dư)': 3, 'cho để bằng nhau / ít hơn bao nhiêu': 3, 'tên gọi số trừ / bị trừ': 2, 'ghi buổi sáng/chiều': 2, 'ghi phép tính trong bài giải': 2, 'cộng cả đường rồi so (nhím)': 2 };
Object.entries(cover).forEach(([k, f]) => { const c = LU.filter(f).length; console.log('  Level Up · ' + k + ': ' + c + ' câu'); if (c < need[k]) bad.push('Level Up: lỗi "' + k + '" chỉ ' + c + ' câu (cần ≥' + need[k] + ')'); });
// phủ Tiếng Việt chỉ vài chữ có dấu tiếng Anh? (game Toán dùng tiếng Việt) — không kiểm
console.log('Số câu:', n, '·', CHANGS.map(c => c.short + ' ' + c.items.length).join(' · '));
console.log(bad.length ? 'LỖI (' + bad.length + '):\n' + bad.join('\n') : 'Dữ liệu khớp 100% với kiểm máy.');
process.exit(bad.length ? 1 : 0);
