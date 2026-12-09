// Chạy: node tools/make-pdf.js — sinh 4 file PDF A4 (Đề 1, Đề 2, Đề 3, Đáp án) vào print/ từ EXAMS (data-math-ck1.js) + print-kit.js: cùng nguồn với game và với file đề tải trong game.
const fs = require('fs'), vm = require('vm'), path = require('path'), { spawnSync } = require('child_process'), os = require('os');
const here = path.resolve(__dirname, '..'), out = path.join(here, 'print'); fs.mkdirSync(out, { recursive: true });
const code = fs.readFileSync(path.join(here, 'data-math-ck1.js'), 'utf8') + '\n' + fs.readFileSync(path.join(here, 'print-kit.js'), 'utf8');
const { EXAMS, PK, PRINTS } = vm.runInNewContext(code + '\n;({EXAMS,PK,PRINTS})');
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(p => fs.existsSync(p));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ckpdf-'));
PRINTS.forEach(({ id, file }) => {
  const html = id === 'key' ? PK.keyHtml(EXAMS) : PK.examHtml(EXAMS.find(e => e.id === id)), hp = path.join(tmp, id + '.html'), pdf = file.replace('.html', '.pdf'); fs.writeFileSync(hp, html, 'utf8');
  spawnSync(chrome, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--print-to-pdf=' + path.join(out, pdf), 'file:///' + hp.replace(/\\/g, '/')], { stdio: 'ignore', timeout: 60000 });
  console.log(pdf, fs.existsSync(path.join(out, pdf)) ? fs.statSync(path.join(out, pdf)).size + ' bytes' : 'LỖI');
});
