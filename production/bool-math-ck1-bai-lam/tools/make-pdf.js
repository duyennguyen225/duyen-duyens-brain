// Chạy: node tools/make-pdf.js — sinh các PDF A4 (khai báo ở PRINTS trong data-math-ck1-bl.js) vào print/ bằng Chrome headless, cùng nguồn EXAMS với game.
const fs = require('fs'), vm = require('vm'), path = require('path'), { spawnSync } = require('child_process'), os = require('os');
const here = path.resolve(__dirname, '..'), out = path.join(here, 'print'); fs.mkdirSync(out, { recursive: true });
const code = fs.readFileSync(path.join(here, 'data-math-ck1-bl.js'), 'utf8') + '\n' + fs.readFileSync(path.join(here, 'print-kit.js'), 'utf8');
const { EXAMS, PK, PRINTS } = vm.runInNewContext(code + '\n;({EXAMS,PK,PRINTS})');
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(p => fs.existsSync(p));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ckblpdf-'));
PRINTS.forEach(({ id, file, ids, label }) => {
  const exams = ids.map(i => EXAMS.find(e => e.id === i));
  const html = id === 'key' ? PK.keyHtml(exams) : PK.docHtml(label.replace(/ — in$/, ''), exams), hp = path.join(tmp, id + '.html'); fs.writeFileSync(hp, html, 'utf8');
  spawnSync(chrome, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--print-to-pdf=' + path.join(out, file), 'file:///' + hp.replace(/\\/g, '/')], { stdio: 'ignore', timeout: 90000 });
  console.log(file, fs.existsSync(path.join(out, file)) ? fs.statSync(path.join(out, file)).size + ' bytes' : 'LỖI');
});
