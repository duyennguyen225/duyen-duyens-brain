// Chạy: node tools/check-data.js — đối chiếu dữ liệu game "Vương Miện Giữa Kì" bằng MÁY, độc lập với cách viết tay trong data-math-gk1.js:
//  phép tính (chk), thứ trong tuần (vdow, isdow), cộng/lùi ngày qua tháng (vplus), thứ trong tuần sau/trước (wk), số ngày/số Chủ nhật của tháng (mdays, cntdow),
//  đổi giờ 13-24 (h24), đếm đoạn thẳng/tam giác/tứ giác + ba điểm thẳng hàng từ TỌA ĐỘ hình (fig, colq), số quả dưa mỗi sọt (melon), mc hợp lệ, id không trùng.
const fs = require('fs'), vm = require('vm'), path = require('path');
const code = fs.readFileSync(path.join(__dirname, '..', 'data-math-gk1.js'), 'utf8');
const { CHANGS, GEMS, FIGS } = vm.runInNewContext(code + '\n;({CHANGS,GEMS,FIGS})');
const VN = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const bad = []; let n = 0; const ids = new Set();

// ---- hình học ----
const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
const collinear = (P, a, b, c) => Math.abs(cross(P[a], P[b], P[c])) < 1e-6;
function edges(F) { const E = new Set(); F.L.forEach(ch => { for (let i = 0; i < ch.length; i++) for (let j = i + 1; j < ch.length; j++) E.add([ch[i], ch[j]].sort().join('')); }); return E; }
const segCount = F => edges(F).size;
function segsCross(P, a, b, c, d) { const o = (p, q, r) => Math.sign(cross(P[p], P[q], P[r])); return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; }
function perms(a) { return a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])); }
function polyCount(F, k) {                       // đa giác k cạnh: mọi cạnh là đoạn đã vẽ, không 3 đỉnh thẳng hàng, không tự cắt
  const P = F.P, ks = Object.keys(P), E = edges(F), seen = new Set(); let cnt = 0;
  (function pick(start, cur) {
    if (cur.length === k) {
      for (const pm of perms(cur.slice(1))) {
        const o = [cur[0], ...pm], key = [...o].sort().join('');
        if (seen.has(key)) continue;
        if (!o.every((p, i) => E.has([p, o[(i + 1) % k]].sort().join('')))) continue;
        let flat = false; for (let i = 0; i < k; i++) if (collinear(P, o[i], o[(i + 1) % k], o[(i + 2) % k])) flat = true;
        if (flat) continue;
        if (k === 4 && (segsCross(P, o[0], o[1], o[2], o[3]) || segsCross(P, o[1], o[2], o[3], o[0]))) continue;
        let anyCol = false; for (let a = 0; a < k; a++) for (let b = a + 1; b < k; b++) for (let c = b + 1; c < k; c++) if (collinear(P, o[a], o[b], o[c])) anyCol = true;
        if (anyCol) continue;
        seen.add(key); cnt++; break;
      }
      return;
    }
    for (let i = start; i < ks.length; i++) pick(i + 1, [...cur, ks[i]]);
  })(0, []);
  return cnt;
}
const colTriples = F => { const ks = Object.keys(F.P), r = []; for (let a = 0; a < ks.length; a++) for (let b = a + 1; b < ks.length; b++) for (let c = b + 1; c < ks.length; c++) if (collinear(F.P, ks[a], ks[b], ks[c])) r.push([ks[a], ks[b], ks[c]]); return r; };

// ---- lịch ----
const dow = (y, m, d) => new Date(y, m - 1, d).getDay();
function weekPick(y, m, d, name, off) {          // tuần bắt đầu thứ Hai; chọn thứ `name` của tuần cách tuần của (y,m,d) `off` tuần
  const dt = new Date(y, m - 1, d), mon = new Date(y, m - 1, d - ((dt.getDay() + 6) % 7) + 7 * off);
  const idx = (VN.indexOf(name) + 6) % 7, r = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + idx); return [r.getDate(), r.getMonth() + 1];
}
const ansText = it => it.k === 'mc' ? it.o[it.c] : it.accept[0];

CHANGS.forEach(ch => ch.items.forEach(it => {
  n++; const tag = it.id + ' (' + (it.ref || '') + ')';
  if (ids.has(it.id)) bad.push('trùng id ' + it.id); ids.add(it.id);
  if (!GEMS[it.g]) bad.push(tag + ' ngọc lạ ' + it.g);
  if (it.k === 'mc') { if (!(it.o && it.c >= 0 && it.c < it.o.length)) bad.push(tag + ' mc sai c'); if (new Set(it.o).size !== it.o.length) bad.push(tag + ' mc trùng phương án'); }
  else if (!it.accept || !it.accept.length || !it.accept[0]) bad.push(tag + ' fill thiếu accept');
  if (!it.why) bad.push(tag + ' thiếu lời giải');
  if (it.chk) { const v = Function('return ' + it.chk[0])(); if (v !== it.chk[1]) bad.push(`${tag} chk ${it.chk[0]} = ${v} ≠ ${it.chk[1]}`); }
  if (it.sep && !it.accept.every(a => /[A-Z],\s*[A-Z]/.test(a))) bad.push(`${tag} sep: accept thiếu dấu phẩy`);
  if (it.vdow) { const [y, m, d, name] = it.vdow, w = VN[dow(y, m, d)]; if (name !== w) bad.push(`${tag} vdow ${d}/${m}/${y} là ${w} ≠ ${name}`); if (!it.accept.includes(name)) bad.push(`${tag} vdow accept thiếu ${name}`); }
  if (it.isdow) { const [y, m, d, name] = it.isdow, w = VN[dow(y, m, d)]; if (name !== w) bad.push(`${tag} isdow ${d}/${m}/${y} là ${w} ≠ ${name}`); if (!ansText(it).includes(String(d)) && !it.accept.includes(name)) bad.push(`${tag} isdow đáp án không khớp`); }
  if (it.vplus) { const [[y, m, d], k, [d2, m2]] = it.vplus, dt = new Date(y, m - 1, d + k); if (dt.getDate() !== d2 || dt.getMonth() + 1 !== m2) bad.push(`${tag} vplus ${d}/${m} ${k >= 0 ? '+' : ''}${k} = ${dt.getDate()}/${dt.getMonth() + 1} ≠ ${d2}/${m2}`);
    if (!new RegExp('(^|\\D)' + d2 + '(\\D|$)').test(ansText(it)) || !new RegExp('tháng ' + m2 + '\\b').test(ansText(it))) bad.push(`${tag} vplus đáp án "${ansText(it)}" không khớp ${d2}/${m2}`); }
  if (it.wk) { const [[y, m, d], name, off, [d2, m2]] = it.wk, [rd, rm] = weekPick(y, m, d, name, off); if (rd !== d2 || rm !== m2) bad.push(`${tag} wk: máy tính ${rd}/${rm} ≠ ${d2}/${m2}`);
    if (!new RegExp('(^|\\D)' + d2 + '(\\D|$)').test(ansText(it)) || !new RegExp('tháng ' + m2 + '\\b').test(ansText(it))) bad.push(`${tag} wk đáp án "${ansText(it)}"`); }
  if (it.cntdow) { const [y, m, name, c] = it.cntdow; let k = 0; for (let d = 1; d <= new Date(y, m, 0).getDate(); d++) if (VN[dow(y, m, d)] === name) k++; if (k !== c || ansText(it) !== String(c)) bad.push(`${tag} cntdow máy đếm ${k} ≠ ${c}/${ansText(it)}`); }
  if (it.mdays) { const [y, m, c] = it.mdays; if (new Date(y, m, 0).getDate() !== c || ansText(it) !== String(c)) bad.push(`${tag} mdays`); }
  if (it.h24 !== undefined) { const t = ansText(it), h = it.h24; if (!(t.includes(h + ' giờ'))) bad.push(`${tag} h24: đáp án "${t}" thiếu "${h} giờ"`); if (it.k === 'fill' && h > 12 && !it.accept.some(a => a === (h - 12) + ' giờ chiều' || a === String(h) )) bad.push(`${tag} h24 accept thiếu dạng số trần`); }
  if (it.fig) { const [fid, ask] = it.fig, F = FIGS[fid]; let want;
    if (ask === 'seg') want = segCount(F); else if (ask === 'tri') want = polyCount(F, 3); else if (ask === 'quad') want = polyCount(F, 4);
    if (ask === 'col') { const tr = colTriples(F); if (tr.length !== 1) bad.push(`${tag} col: có ${tr.length} bộ ba thẳng hàng`); else { const set = tr[0].slice().sort().join(''); if (!it.accept.some(a => a.replace(/[^A-Z]/g, '').split('').sort().join('') === set)) bad.push(`${tag} col: đáp án không khớp ${set}`); } }
    else if (String(want) !== ansText(it)) bad.push(`${tag} fig ${fid}/${ask}: máy đếm ${want} ≠ ${ansText(it)}`); }
  if (it.colq) { const [fid, a, b, c, ok] = it.colq, F = FIGS[fid]; if (collinear(F.P, a, b, c) !== ok) bad.push(`${tag} colq ${a}${b}${c}: máy ${collinear(F.P, a, b, c)} ≠ ${ok}`); if ((it.c === 0) !== ok) bad.push(`${tag} colq: đáp án mc không khớp`); }
  if (it.melon) { const M = it.melon, val = {}; M.b.forEach(([nm, v]) => val[nm] = v); const cnt = {}; M.b.forEach(([nm]) => cnt[nm] = 0);
    M.e.forEach(e => { const r = Function('return ' + e.replace('−', '-'))(); const nm = Object.keys(val).find(k => val[k] === r); if (!nm) bad.push(`${tag} melon: quả ${e} = ${r} không có sọt`); else cnt[nm]++; });
    const vs = Object.values(cnt), mx = Math.max(...vs), mn = Math.min(...vs); let want;
    if (M.ask === 'max') want = Object.keys(cnt).filter(k => cnt[k] === mx).join(' và '); else if (M.ask === 'min') want = Object.keys(cnt).filter(k => cnt[k] === mn).join(' và ');
    else if (M.ask === 'eq') { const g = {}; Object.keys(cnt).forEach(k => (g[cnt[k]] = g[cnt[k]] || []).push(k)); const eq = Object.values(g).filter(a => a.length > 1); if (eq.length !== 1) bad.push(`${tag} melon eq: ${eq.length} nhóm bằng nhau`); want = eq[0] && eq[0].join(' và '); }
    else want = String(cnt[M.ask]);
    const ok = it.accept.some(a => a.replace(/^sọt /i, '').toLowerCase() === String(want).toLowerCase());
    if (!ok) bad.push(`${tag} melon ${M.ask}: máy ${want} ≠ ${it.accept}`); }
}));
// phủ lỗi thật: số câu nhắm trúng mỗi lỗi (≥3)
const cover = { 'giờ chiều': /giờ chiều|Y khuôn câu 4/, 'lịch/qua tháng/tuần sau': /lịch|qua tháng|sau\/trước|câu 8/i, 'thẳng hàng': /thẳng hàng/, 'khuyến mại': /khuyến mại/, 'đơn vị cm/đồng': null };
CHANGS.forEach(() => {});
Object.entries(cover).forEach(([k, re]) => { if (!re) { const u = CHANGS.flatMap(c => c.items).filter(i => i.unit).length; console.log('  ' + k + ': ' + u + ' câu'); if (u < 3) bad.push('đơn vị: <3 câu'); return; } const c = CHANGS.flatMap(ch => ch.items).filter(i => re.test((i.ref || '') + ' ' + i.q)).length; console.log('  ' + k + ': ' + c + ' câu'); if (c < 3) bad.push(k + ': <3 câu'); });
console.log('Số câu:', n, '·', CHANGS.map(c => c.short + ' ' + c.items.length).join(' · '));
console.log(bad.length ? 'LỖI (' + bad.length + '):\n' + bad.join('\n') : 'Dữ liệu khớp 100% với kiểm máy (phép tính, lịch, giờ, hình học, dưa).');
process.exit(bad.length ? 1 : 0);
