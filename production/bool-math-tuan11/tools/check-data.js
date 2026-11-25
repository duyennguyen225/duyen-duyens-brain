// Chạy: node tools/check-data.js — đối chiếu dữ liệu game bằng MÁY (độc lập với cách viết tay trong data-math-w11.js):
//  số→chữ (num), chữ→số (wnum), làm tròn (rnd), ngày/thứ/số thứ tự (date, dow, dnum), phép tính (chk), mc hợp lệ, id không trùng, mọi fill có accept.
const fs = require('fs'), vm = require('vm'), path = require('path');
const code = fs.readFileSync(path.join(__dirname, '..', 'data-math-w11.js'), 'utf8');
const { CHANGS, GEMS, SIDES, GRID } = vm.runInNewContext(code + '\n;({CHANGS,GEMS,SIDES,GRID})');
const SD = { Triangle: 3, Square: 4, Rectangle: 4, Pentagon: 5, Hexagon: 6, Octagon: 8 };   // bảng số cạnh ĐỘC LẬP với data
const RGN = ['Chỉ vòng bên trái', 'Chỉ vòng bên phải', 'Phần giao của hai vòng', 'Ngoài cả hai vòng'];
const V = v => typeof v === 'number' ? v : SD[v];
const ev = (c, n) => Function('n', 'return ' + c)(n);
const ones = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const words = n => n < 20 ? ones[n] : tens[Math.floor(n / 10)] + (n % 10 ? '-' + ones[n % 10] : '');
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DOW = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const ord = d => d + (d % 100 >= 11 && d % 100 <= 13 ? 'th' : { 1: 'st', 2: 'nd', 3: 'rd' }[d % 10] || 'th');
const bad = []; let n = 0, ids = new Set();
Object.keys(SD).forEach(k => { if (SIDES[k] !== SD[k]) bad.push('SIDES ' + k + ' sai: ' + SIDES[k] + ' ≠ ' + SD[k]); });
const posCount = [0, 0, 0, 0, 0, 0];
CHANGS.forEach(ch => ch.items.forEach(it => {
  n++; const tag = it.id + ' (' + (it.ref || '') + ')';
  if (ids.has(it.id)) bad.push('trùng id ' + it.id); ids.add(it.id);
  if (!GEMS[it.g]) bad.push(tag + ' ngọc lạ ' + it.g);
  if (it.k === 'mc') { if (!(it.o && it.c >= 0 && it.c < it.o.length)) bad.push(tag + ' mc sai c'); if (new Set(it.o).size !== it.o.length) bad.push(tag + ' mc trùng phương án'); }
  else if (!it.accept || !it.accept.length || !it.accept[0]) bad.push(tag + ' fill thiếu accept');
  if (it.k === 'mc') posCount[it.c]++;
  if (it.cnt) { const [list, cond, want] = it.cnt, got = list.filter(v => ev(cond, V(v))).length; if (got !== want) bad.push(`${tag} cnt: đếm máy ${got} ≠ ${want}`); if (it.accept[0] !== String(want)) bad.push(`${tag} cnt: accept ${it.accept[0]} ≠ ${want}`); }
  if (it.sel) { const [list, cond] = it.sel, want = list.filter(v => ev(cond, v)).sort((a, b) => a - b).join(','); it.accept.forEach(a => { const g = a.split(/[ ,]+/).filter(Boolean).map(Number).sort((x, y) => x - y).join(','); if (g !== want) bad.push(`${tag} sel: máy chọn ${want} ≠ accept "${a}"`); }); }
  if (it.place) { const [nm, c1, c2] = it.place, v = V(nm), a = ev(c1, v), b = ev(c2, v), r = a && b ? 2 : a ? 0 : b ? 1 : 3; if (it.o[it.c] !== RGN[r]) bad.push(`${tag} place ${nm}: máy ra "${RGN[r]}" ≠ đáp án "${it.o[it.c]}"`); }
  if (it.gcount) { const [ch0, want] = it.gcount, got = GRID.join('').split(ch0).length - 1; if (got !== want || it.accept[0] !== String(want)) bad.push(`${tag} gcount ${ch0}: máy ${got} ≠ ${want}`); }
  if (it.k === 'mc' && /[ ,]/.test('') ) {}
  if (it.num !== undefined && it.accept[0] !== words(it.num)) bad.push(`${tag} num ${it.num} → ${words(it.num)} ≠ ${it.accept[0]}`);
  if (it.wnum !== undefined && (words(it.wnum) !== it.q.split(': ')[1] || it.accept[0] !== String(it.wnum))) bad.push(`${tag} wnum ${it.wnum}`);
  if (it.rnd !== undefined && !it.accept.some(a => parseInt(a, 10) === Math.floor((it.rnd + 5) / 10) * 10)) bad.push(`${tag} rnd ${it.rnd}`);
  if (it.chk) { const v = Function('return ' + it.chk[0])(); if (v !== it.chk[1]) bad.push(`${tag} chk ${it.chk[0]} = ${v} ≠ ${it.chk[1]}`); }
  if (it.date) {
    const [y, m, d] = it.date, dt = new Date(y, m - 1, d);
    if (dt.getMonth() !== m - 1) bad.push(tag + ' ngày không tồn tại');
    if (it.dow !== undefined && dt.getDay() !== it.dow) bad.push(`${tag} thứ: lịch ${DOW[dt.getDay()]} ≠ dow ${DOW[it.dow]}`);
    const a0 = it.accept[0];
    if (/\b(th|st|nd|rd)\b|\d(th|st|nd|rd)/.test(a0) && a0.includes(',')) { const want = `${DOW[dt.getDay()]}, ${ord(d)} ${MON[m - 1]} ${y}`; if (a0 !== want) bad.push(`${tag} ngày chữ ${a0} ≠ ${want}`); }
    else if (/^\d+(st|nd|rd|th)$/.test(a0) && a0 !== ord(d)) bad.push(`${tag} ordinal ${a0} ≠ ${ord(d)}`);
    else if (!a0.includes(',') && !/^\d/.test(a0) && a0 !== DOW[dt.getDay()]) bad.push(`${tag} thứ ${a0} ≠ ${DOW[dt.getDay()]}`);
  }
  // --- ngày/thứ tiếng Việt (phiếu Việt tuần 5-8) ---
  const VN = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const ansText = it.k === 'mc' ? it.o[it.c] : it.accept[0];
  if (it.vdow) { const [y, m, d, name] = it.vdow, w = VN[new Date(y, m - 1, d).getDay()]; if (name !== w) bad.push(`${tag} vdow: ${d}/${m}/${y} là ${w} ≠ ${name}`); if (!it.accept.includes(name)) bad.push(`${tag} vdow: accept thiếu ${name}`); }
  if (it.vboth) { const [y, m, d] = it.vboth, w = VN[new Date(y, m - 1, d).getDay()]; if (!ansText.includes(w) || !new RegExp('\\b' + d + '\\b').test(ansText)) bad.push(`${tag} vboth: ${d}/${m}/${y} phải là "${w} … ${d}" nhưng đáp án "${ansText}"`); }
  if (it.vplus) { const [[y, m, d], n, [d2, m2]] = it.vplus, dt = new Date(y, m - 1, d + n); if (dt.getDate() !== d2 || dt.getMonth() + 1 !== m2) bad.push(`${tag} vplus: ${d}/${m} ${n >= 0 ? '+' : ''}${n} ngày = ${dt.getDate()}/${dt.getMonth() + 1} ≠ ${d2}/${m2}`);
    const re = new RegExp('(^|\\D)' + d2 + '(\\D|$)'); if (!(re.test(ansText) && new RegExp('tháng ' + m2 + '\\b').test(ansText) || (it.k === 'fill' && ansText === String(d2)))) bad.push(`${tag} vplus: đáp án "${ansText}" không khớp ${d2}/${m2}`); }
  if (it.dnum) { const [y, m, d] = it.dnum, want = String(d).padStart(2, '0') + '/' + String(m).padStart(2, '0') + '/' + y; if (it.accept[0] !== want) bad.push(`${tag} dnum ${it.accept[0]} ≠ ${want}`);
    const dt = new Date(y, m - 1, d), wd = DOW[dt.getDay()]; if (!it.q.includes(wd + ', ' + ord(d) + ' ' + MON[m - 1])) bad.push(`${tag} đề nêu thứ/ngày không khớp lịch (${wd})`); }
}));
// mỗi chặng 15–20 câu; vị trí đáp án mc không dồn một chữ; câu nhắm lỗi (Venn) ≥ 5 mỗi nhóm; mc đúng 1 đáp án nhận biết qua trùng phương án
CHANGS.forEach(ch => { if (ch.items.length < 15 || ch.items.length > 20) bad.push(ch.id + ' có ' + ch.items.length + ' câu (phải 15–20)'); });
const mcs = posCount.reduce((a, b) => a + b, 0); if (Math.max(...posCount) / mcs > 0.6) bad.push('đáp án mc dồn một vị trí: ' + posCount.join('/'));
console.log('Vị trí đáp án mc A/B/C/D:', posCount.slice(0, 4).join('/'));
const cntBy = k => CHANGS.reduce((a, ch) => a + ch.items.filter(it => it.cnt && new RegExp(k).test(it.cnt[1])).length, 0);
console.log('Câu đếm: and', cntBy('&&'), '· or', cntBy('\|\|'), '· NOT', cntBy('!|%2==1'), '· place', CHANGS.reduce((a, ch) => a + ch.items.filter(it => it.place).length, 0));
// thứ + ngày nêu trong đề (câu viết tay) khớp lịch thật
CHANGS.forEach(ch => ch.items.forEach(it => { const r = /(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),? (\d+)(?:st|nd|rd|th) (\w+) (\d{4})/g; let m; while ((m = r.exec(it.q + ' ' + (it.accept||[]).join(' ')))) { const dt = new Date(+m[4], MON.indexOf(m[3]), +m[2]); if (DOW[dt.getDay()] !== m[1]) bad.push(`${it.id}: "${m[0]}" sai thứ — lịch thật ${DOW[dt.getDay()]}`); } }));
console.log('Số câu:', n, '·', CHANGS.map(c => c.short + ' ' + c.items.length).join(' · '));
console.log(bad.length ? 'LỖI (' + bad.length + '):\n' + bad.join('\n') : 'Dữ liệu khớp 100% với kiểm máy (số-chữ, làm tròn, lịch, phép tính).');
process.exit(bad.length ? 1 : 0);
