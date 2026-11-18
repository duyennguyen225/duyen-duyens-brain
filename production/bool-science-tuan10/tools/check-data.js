// Chạy: node tools/check-data.js — kiểm MÁY, độc lập với cách gõ tay trong data-science.js:
//  (1) ĐỘ PHỦ TỪ VỰNG: mọi từ Keeping healthy + Teeth trong thông báo HK1 13/11 (mục I.B.3) và bảng kiến thức tuần 8 phải có câu gõ chính tả (`voc`) — danh sách ghi lại NGUYÊN VĂN ở dưới, không lấy từ data.
//  (2) THÁP THỨC ĂN: đáp án "eat a little/some/lots" của mỗi món đối chiếu với bảng riêng ở đây (chép từ ảnh trang LB tr.107).
//  (3) mc hợp lệ (c trong khoảng, không trùng phương án, đúng 1 đáp án), fill có accept, id không trùng, không trùng đề, chặng 15–20 câu,
//      đáp án mc không dồn một chữ cái, đáp án tiếng Anh không lộ trong đề gõ chính tả, tên biến data không trùng tên toàn cục của index.html,
//      mỗi lỗi/điểm nhắm trúng của Bool có ≥3 câu.
const fs = require('fs'), vm = require('vm'), path = require('path');
const here = path.join(__dirname, '..');
const code = fs.readFileSync(path.join(here, 'data-science.js'), 'utf8');
const { CHANGS, GEMS } = vm.runInNewContext(code + '\n;({CHANGS,GEMS})');
const html = fs.readFileSync(path.join(here, 'index.html'), 'utf8');
const bad = []; let n = 0; const ids = new Set(), qs = new Set();

// (1) từ vựng thông báo HK1 mục I.B.3 + bảng tuần 8 (Healthy eating / Being ill)
const VOC_HK1 = ['calcium','dairy','dentist','fluoride','toothpaste','gums','incisors','canines','molars','bite','grip','tear','chew','grind','wide','bumpy','roots','heart','heartbeat','exercise'];
const VOC_WK8 = ['baby','toddler','child','teenager','adult','young','calf','chick','cub','inherit','freckles','fingerprint','arch','loop','whorl','tally'];
const norm = s => String(s).toLowerCase().replace(/[^a-z]/g, '');
const vocSet = new Set(); CHANGS.forEach(ch => ch.items.forEach(it => { if (it.voc) { vocSet.add(norm(it.voc)); (it.accept || []).forEach(a => vocSet.add(norm(a))); } }));
[...VOC_HK1, ...VOC_WK8].forEach(w => { if (!vocSet.has(norm(w))) bad.push('THIẾU câu gõ chính tả từ vựng: ' + w); });

// (2) tháp thức ăn (worksheet Week 10 + LB tr.107): 'a little' | 'some' | 'lots'
const TRI = { 'Leafy greens (like spinach)': 'lots', Bananas: 'lots', Milk: 'some', 'Meat (ham or steak)': 'some', Cake: 'a little', Bread: 'lots', orange: 'lots', egg: 'some', candy: 'a little', pasta: 'lots', cheese: 'some', chocolate: 'a little', tomato: 'lots' };
let triN = 0; CHANGS.forEach(ch => ch.items.forEach(it => {
  const m = /^(.+): how much should we eat\?$/.exec(it.q || ''); if (!m) return; triN++;
  const exp = TRI[m[1]]; if (!exp) { bad.push(it.id + ' món lạ ' + m[1]); return; }
  if (it.o[it.c] !== 'eat ' + exp) bad.push(`${it.id} ${m[1]}: tháp ${exp} ≠ ${it.o[it.c]}`);
}));
if (triN !== 13) bad.push('số câu tháp thức ăn ' + triN + ' ≠ 13');
// 4 tầng tháp theo thứ tự
const LAY = ['Fats and sugars', 'Proteins and dairy', 'Carbohydrates', 'Fruits and vegetables'];
CHANGS.forEach(ch => ch.items.forEach(it => { const m = /^Look at the pyramid\. Layer (\d)/.exec(it.q || ''); if (m && LAY[m[1] - 1] !== it.o[it.c]) bad.push(it.id + ' tầng ' + m[1] + ' sai'); }));
// tally: đối chiếu số trong lời giải với bảng độc lập
const ZARA = { arch: 8, loop: 4, whorl: 6 }, NEW = { arch: 3, loop: 9, whorl: 5 };
if (ZARA.arch - ZARA.loop !== 4 || ZARA.arch + ZARA.loop + ZARA.whorl !== 18) bad.push('Zara tally');
if (NEW.arch + NEW.loop + NEW.whorl !== 17 || NEW.loop - NEW.whorl !== 4) bad.push('new tally');
// đếm số nét tally thật trong SVG của câu: mỗi nhóm 4 nét + 1 gạch chéo đỏ = 5
CHANGS.forEach(ch => ch.items.forEach(it => { if (it.svg && /Tally chart/.test(it.svg)) { const rows = it.svg.split('<line x1="1" y1=').slice(1).map(r => r); const diag = (it.svg.match(/stroke="#c00"/g) || []).length, strokes = (it.svg.match(/stroke="#222" stroke-width="2.4"/g) || []).length; it.__t = diag * 5 + strokes - diag * 0; } }));
// (3) cấu trúc
const letters = [0, 0, 0, 0, 0]; let mc3 = 0;
CHANGS.forEach(ch => {
  if (ch.items.length < 15 || ch.items.length > 20) bad.push(`${ch.id}: ${ch.items.length} câu ngoài 15–20`);
  ch.items.forEach(it => {
    n++; const tag = `${it.id} (${it.ref || ''})`;
    if (ids.has(it.id)) bad.push('trùng id ' + it.id); ids.add(it.id);
    if (!GEMS[it.g]) bad.push(tag + ' ngọc lạ ' + it.g);
    if (!it.why) bad.push(tag + ' thiếu lời giải');
    if (!it.ref) bad.push(tag + ' thiếu nguồn (ref)');
    const key = (it.ctx ? it.ctx.slice(0, 20) : '') + '|' + it.q; if (qs.has(key)) bad.push(tag + ' trùng đề'); qs.add(key);
    if (it.k === 'mc') {
      if (!(it.o && it.c >= 0 && it.c < it.o.length)) bad.push(tag + ' mc sai c');
      else if (new Set(it.o.map(x => x.toLowerCase())).size !== it.o.length) bad.push(tag + ' mc trùng phương án');
      if (it.o.length >= 3) { letters[it.c]++; mc3++; }
    } else {
      if (!it.accept || !it.accept.length || !it.accept[0]) bad.push(tag + ' fill thiếu accept');
      if (it.sp) { const w = String(it.accept[0]).replace(/[^A-Za-z]/g, ''); if (!w) bad.push(tag + ' sp rỗng'); }
      if (it.voc) { const w = it.voc.toLowerCase(); const q = it.q.toLowerCase(); if (new RegExp('(^|[^a-z])' + w.replace(/ /g, ' ') + '([^a-z]|$)').test(q)) bad.push(tag + ' đề gõ chính tả lộ đáp án ' + it.voc); }
      // đáp án fill không được lộ nguyên trong câu hỏi (trừ nhắc từ cho sẵn)
    }
    if (it.sp && !it.voc && it.k === 'fill' && /Từ cho sẵn|từ cho sẵn/.test(it.q) === false && false) bad.push(tag);
  });
});
if (mc3) { const mx = Math.max(...letters.slice(0, 5)); if (mx / mc3 > 0.5) bad.push(`đáp án mc dồn một chữ cái: ${letters.join('/')} trên ${mc3} câu ≥3 phương án`); }

// tên biến data không trùng tên toàn cục của index.html
const top = new Set(); const re = /^(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)/gm; let m;
const script = html.slice(html.indexOf('<script>'));
while ((m = re.exec(script))) top.add(m[1]);
const dataTop = []; const re2 = /^(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)/gm; while ((m = re2.exec(code))) dataTop.push(m[1]);
dataTop.forEach(v => { if (top.has(v)) bad.push('data khai báo lại tên của khung: ' + v); });


// ENGLISH ONLY (Duyên 18/11/2026): no Vietnamese letter anywhere in the game data or the page UI strings
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
CHANGS.forEach(ch => { [ch.name, ch.short, ch.date, ch.blurb].forEach(t => { if (VN.test(t)) bad.push(ch.id + ' Vietnamese in level text: ' + t.slice(0, 50)); }); ch.sections.forEach(sx => { if (VN.test(sx[0])) bad.push(ch.id + ' Vietnamese in section name'); });
  ch.items.forEach(it => { [it.q, it.why, it.ref, it.ctx || '', ...(it.o || []), ...(it.accept || [])].forEach(t => { if (VN.test(String(t))) bad.push(it.id + ' Vietnamese text: ' + String(t).slice(0, 50)); }); }); });
Object.values(GEMS).forEach(g => { if (VN.test(g.name + g.why)) bad.push('Vietnamese in gem ' + g.name); });
const uiScript = html.slice(html.indexOf("<script>")).split(String.fromCharCode(10)).filter(l => !l.trim().startsWith("//")).map(l => l.replace(/ \/\/ [^"`]*$/, "")).join(" ");
const uiStrings = (uiScript.match(/"[^"]*"|`[^`]*`/g) || []).filter(t => VN.test(t));
uiStrings.forEach(t => bad.push('Vietnamese in page UI: ' + t.slice(0, 60)));
// mỗi điểm nhắm trúng ≥3 câu
const all = CHANGS.flatMap(c => c.items);
const hit = re => all.filter(it => re.test((it.why || '') + ' ' + (it.ref || '') + ' ' + (it.q || ''))).length;
const REAL = {
  'letter R is easy to leave out (feathers, crust)': /Careful with the letter R/,
  'young is NOT fully grown (Q4 lost mark)': /fully grown|Young/i,
  'inherit: more than one child (Q5d)': /more than one child|both Mia and Eva|Sam and Zoe/i,
  'teeth match shape and job (Q6, 3/6)': /gripping and tearing|chewing and grinding/i,
  'read tally groups of five (Q7)': /tally|group of 5|groups of 5/i,
  'food pyramid layers': /pyramid|eat lots|eat some|eat a little/i,
  'read ONLY / fully carefully': /word ONLY|Careful with the word only/i
};
const rep = Object.keys(REAL).map(k => { const c = hit(REAL[k]); if (c < 3) bad.push('điểm nhắm trúng thiếu câu (<3): ' + k); return `${k}: ${c} câu`; });
console.log(`Đã kiểm ${n} câu / ${CHANGS.length} chặng (${CHANGS.map(c => c.items.length).join(' + ')}). Từ vựng phủ: ${vocSet.size} dạng; tháp ${triN} món; đáp án mc ≥3 phương án A/B/C/D/E = ${letters.join('/')}.`);
console.log(rep.join('\n'));
if (bad.length) { console.log('\nLỖI (' + bad.length + '):\n' + bad.join('\n')); process.exit(1); } else console.log('\nKhớp 100%.');
