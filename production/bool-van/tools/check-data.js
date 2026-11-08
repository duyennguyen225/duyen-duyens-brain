// Chạy: node tools/check-data.js <tên file data, vd data-tuan67.js> — kiểm MÁY cấu trúc dữ liệu game Tiếng Việt của Bool:
//  id không trùng · ngọc hợp lệ · mc: c trong khoảng, không trùng phương án, phương án không rỗng, đúng 1 đáp án (không có 2 phương án giống hệt nhau về chữ)
//  fill có accept · write có ≥3 bước, ≥3 tiêu chí, có đoạn mẫu · mỗi chặng 15–20 câu · đáp án đúng KHÔNG nằm quá lệch một vị trí (≤60% cùng chữ cái)
//  mỗi nhãn lỗi thật (t) trong GAME.need phải có đủ số câu nhắm trúng · không lộ đáp án trong ref · câu hỏi không trùng nhau.
const fs = require('fs'), vm = require('vm'), path = require('path');
const file = process.argv[2] || 'data-tuan67.js';
const rd = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const code = [rd('van-visuals.js').replace('const VV =', 'var VV ='), rd('van-core.js'), rd(file)].join('\n');
const { GAME, CHANGS, GEMS } = vm.runInNewContext(code + '\n;({GAME,CHANGS,GEMS})');
// tên biến toàn cục của index.html + van-core.js + van-visuals.js KHÔNG được khai báo lại trong file data (lỗi đã gặp: const K / const T làm chết cả trang)
{
  const names = new Set(); let m;
  const decl = /(?:^|[\n;])[ \t]*(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)/g;
  const frame = [rd('index.html'), rd('van-core.js'), rd('van-visuals.js')].join('\n');
  while ((m = decl.exec(frame))) names.add(m[1]);
  const clash = []; const mine = rd(file); const decl2 = /(?:^|\n)(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)/g;
  while ((m = decl2.exec(mine))) if (names.has(m[1])) clash.push(m[1]);
  if (clash.length) { console.log('LỖI: data khai báo lại tên của khung: ' + clash.join(', ')); process.exit(1); }
}
const bad = [], ids = new Set(), qs = new Set(); let n = 0; const pos = [0, 0, 0, 0, 0, 0];
CHANGS.forEach(ch => {
  if (ch.items.length > 20 || ch.items.length < 15) bad.push(`${ch.id} có ${ch.items.length} câu (cần 15–20)`);
  ch.items.forEach(it => {
    n++; const tag = it.id + ' [' + (it.ref || '') + ']';
    if (ids.has(it.id)) bad.push('trùng id ' + it.id); ids.add(it.id);
    if (!GEMS[it.g]) bad.push(tag + ' ngọc lạ ' + it.g);
    const key = it.k + '|' + it.q; if (qs.has(key) && it.k !== 'write') bad.push(tag + ' câu hỏi trùng: ' + it.q.slice(0, 50)); qs.add(key);
    if (it.k === 'mc') {
      if (!(it.o && it.o.length >= 2 && it.c >= 0 && it.c < it.o.length)) bad.push(tag + ' mc sai c');
      else { pos[it.c]++; if (new Set(it.o.map(o => o.trim().toLowerCase())).size !== it.o.length) bad.push(tag + ' mc trùng phương án'); if (it.o.some(o => !String(o).trim())) bad.push(tag + ' phương án rỗng'); }
    } else if (it.k === 'fill') { if (!it.accept || !it.accept.length || !it.accept[0]) bad.push(tag + ' fill thiếu accept'); }
    else if (it.k === 'write') {
      if (!it.steps || it.steps.length < 3) bad.push(tag + ' write <3 bước'); if (!it.checks || it.checks.length < 3) bad.push(tag + ' write <3 tiêu chí');
      if (!it.model || it.model.length < 40) bad.push(tag + ' write thiếu đoạn mẫu'); if (!it.think) bad.push(tag + ' write thiếu "cách nghĩ"');
    } else bad.push(tag + ' loại câu lạ ' + it.k);
    if (!it.why && it.k !== 'write') bad.push(tag + ' thiếu lời giải');
    if (it.ref && /Bool (sai|viết sai|điền sai|bị trừ)|trừ điểm/.test(it.ref)) bad.push(tag + ' ref lộ lỗi của Bool');
    if (it.k === 'mc' && /^\s*(chọn )?[A-D]\b/.test(it.why || '') && false) bad.push(tag);
  });
});
const mcN = pos.reduce((a, b) => a + b, 0); const mx = Math.max(...pos);
if (mcN > 20 && mx / mcN > 0.6) bad.push(`đáp án mc lệch vị trí: ${pos.join('/')}`);
const all = CHANGS.flatMap(c => c.items); const rep = [];
Object.keys(GAME.need || {}).forEach(t => { const c = all.filter(it => it.t === t).length; rep.push(`${t}: ${c} câu`); if (c < GAME.need[t]) bad.push(`nhãn lỗi thật "${t}" mới có ${c} câu (cần ≥${GAME.need[t]})`); });
console.log(`Đã kiểm ${n} câu / ${CHANGS.length} chặng (${CHANGS.map(c => c.items.length).join(' + ')}). Vị trí đáp án mc A/B/C/D: ${pos.slice(0, 4).join('/')}. Câu viết: ${all.filter(i => i.k === 'write').length}.`);
console.log(rep.join('\n'));
if (bad.length) { console.log('\nLỖI (' + bad.length + '):\n' + bad.join('\n')); process.exit(1); } else console.log('\nKhớp 100%.');
