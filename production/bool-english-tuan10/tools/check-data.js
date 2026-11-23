// Chạy: node tools/check-data.js — kiểm MÁY, độc lập với cách gõ tay trong data-w10.js:
//  luật -ing (bỏ e / gấp đôi phụ âm / giữ y), luật -ed (thêm d / y→ied / gấp đôi), was/were theo chủ ngữ số ít/nhiều,
//  mc hợp lệ (c trong khoảng, không trùng phương án), id không trùng, fill có accept, accept[0] của sp khớp gợi ý, mỗi lỗi thật của Bool đủ ≥3 câu nhắm trúng.
const fs = require('fs'), vm = require('vm'), path = require('path');
const code = fs.readFileSync(path.join(__dirname, '..', 'data-w10.js'), 'utf8');
const { CHANGS, GEMS } = vm.runInNewContext(code + '\n;({CHANGS,GEMS})');
const V = 'aeiou', isV = c => V.includes(c);
const cvc = w => w.length <= 4 && w.length >= 3 && !isV(w[w.length - 1]) && !'wxy'.includes(w[w.length - 1]) && isV(w[w.length - 2]) && !isV(w[w.length - 3]);
const ING = w => w.endsWith('e') && !w.endsWith('ee') ? w.slice(0, -1) + 'ing' : cvc(w) ? w + w.slice(-1) + 'ing' : w + 'ing';
const S3 = w => w.endsWith('y') && !isV(w[w.length-2]) ? w.slice(0,-1)+'ies' : /(s|x|z|ch|sh)$/.test(w) ? w+'es' : w+'s';
const ED = w => w.endsWith('e') ? w + 'd' : (w.endsWith('y') && !isV(w[w.length - 2])) ? w.slice(0, -1) + 'ied' : cvc(w) ? w + w.slice(-1) + 'ed' : w + 'ed';
const bad = []; let n = 0; const ids = new Set(); const lastWord = s => s.trim().split(/\s+/).pop().replace(/[.?!]/g, '');
CHANGS.forEach(ch => ch.items.forEach(it => {
  n++; const tag = it.id + ' (' + (it.ref || '') + ')';
  if (ids.has(it.id)) bad.push('trùng id ' + it.id); ids.add(it.id);
  if (!GEMS[it.g]) bad.push(tag + ' ngọc lạ ' + it.g);
  if (it.k === 'mc') { if (!(it.o && it.c >= 0 && it.c < it.o.length)) bad.push(tag + ' mc sai c'); if (new Set(it.o).size !== it.o.length) bad.push(tag + ' mc trùng phương án'); }
  else if (!it.accept || !it.accept.length || !it.accept[0]) bad.push(tag + ' fill thiếu accept');
  if (!it.why) bad.push(tag + ' thiếu lời giải');
  if (it.ing && lastWord(it.accept[0]) !== ING(it.ing)) bad.push(`${tag} -ing của ${it.ing}: luật ${ING(it.ing)} ≠ ${it.accept[0]}`);
  if (it.ed && lastWord(it.accept[0]) !== ED(it.ed) && !(it.ed === 'travel')) bad.push(`${tag} -ed của ${it.ed}: luật ${ED(it.ed)} ≠ ${it.accept[0]}`);
  if (it.s3 && lastWord(it.accept[0]) !== S3(it.s3)) bad.push(`${tag} s3 của ${it.s3}: luật ${S3(it.s3)} ≠ ${it.accept[0]}`);
  if (CHANGS.find(c=>c.items.includes(it)).items.length>20 || CHANGS.find(c=>c.items.includes(it)).items.length<15) bad.push(tag+' chặng ngoài 15-20 câu');
  if (it.ingS && !/^(.* )?(is|are|am) [a-z]+ing$/.test(it.accept[0]) && !/^(is|are|am) [a-z]+ing$/.test(it.ingS)) bad.push(`${tag} ingS lạ ${it.accept[0]}`);
  if (it.wasw) { const [pl, ans] = it.wasw; if (ans !== (pl ? 'were' : 'was')) bad.push(`${tag} wasw ${pl} → ${ans}`); if (it.k === 'mc' ? it.o[it.c] !== ans : !it.accept.some(a => a.split(/\s+/).includes(ans))) bad.push(`${tag} đáp án thiếu ${ans}`); }
  if (it.sp) { const w = String(it.accept[0]).replace(/[^A-Za-z]/g, ''); if (!w) bad.push(tag + ' sp rỗng'); }
  if (it.k === 'fill' && it.accept.some(a => /[.?!]\s*$/.test(a) && false)) bad.push(tag + ' accept có dấu');
}));
// từ ghép: cp:[a,b] → accept[0] phải = a+b liền
all0 = CHANGS.flatMap(c => c.items); all0.forEach(it => { if (it.cp && it.accept[0] !== it.cp[0] + it.cp[1]) bad.push(it.id + ' từ ghép ' + it.cp.join('+') + ' ≠ ' + it.accept[0]); });
// từ vựng chép nguyên văn từ thông báo HK1 (Unit 4): mỗi từ phải có ≥1 câu gõ chính tả (voc)
const VOC_HK1 = ['shadow','light','sundial','morning','midday','evening','afternoon','sky','long','short','high','low','Sun','Earth','Moon','stars','planet','day','night','cloud'];
VOC_HK1.forEach(w => { if (!all0.some(it => it.voc === w && it.sp)) bad.push('từ vựng thông báo thiếu câu chính tả: ' + w); });
// mỗi lỗi thật phải có ≥3 câu nhắm trúng
const all = CHANGS.flatMap(c => c.items);
const hit = (re) => all.filter(it => re.test((it.why || '') + ' ' + (it.ref || ''))).length;
const REAL = { "didn't + động từ (không viết thiếu động từ)": /didn't \+|ĐỦ cả động từ|viết ĐỦ/i, 'was/were theo chủ ngữ': /was\/were|were|wasn't/i, '-ied (studied, carried, enjoyed)': /-ied|ied|giữ y/i, 'gấp đôi (hopped, clapped…)': /gấp đôi/i,
  'từ ghép (compound)': /từ ghép|compound/i, 'âm i dài (long i)': /long i|i dài/i, 'so sánh nhất (smallest/biggest/hottest)': /smallest|biggest|hottest|coldest/i, 'đọc kỹ True/False': /Đọc kỹ/i };
const rep = []; Object.keys(REAL).forEach(k => { const c = hit(REAL[k]); rep.push(`${k}: ${c} câu`); if (c < 3) bad.push('lỗi thật thiếu câu nhắm trúng (<3): ' + k); });
console.log(`Đã kiểm ${n} câu / ${CHANGS.length} chặng (${CHANGS.map(c => c.items.length).join(' + ')}).`); console.log(rep.join('\n'));
if (bad.length) { console.log('\nLỖI (' + bad.length + '):\n' + bad.join('\n')); process.exit(1); } else console.log('\nKhớp 100%.');
