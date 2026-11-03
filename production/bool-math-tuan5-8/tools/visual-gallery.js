// Chạy: node tools/visual-gallery.js [tiền tố id, vd c2] — chụp các câu có hình thành nhiều ảnh PNG (mỗi ảnh ~12 câu) bằng headless Chrome để xem bằng mắt.
const fs = require('fs'), vm = require('vm'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const here = path.resolve(__dirname, '..');
const code = fs.readFileSync(path.join(here, 'data-math-w5-8.js'), 'utf8') + '\n' + fs.readFileSync(path.join(here, 'visuals-math.js'), 'utf8');
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(code + '\n;this.CHANGS=CHANGS', ctx);
const only = process.argv[2] || '', list = [];
let tot = 0; ctx.CHANGS.forEach(ch => ch.items.forEach(it => { tot++; if (it.svg && it.id.startsWith(only)) list.push(it); }));
console.log('câu có hình:', list.length, '/ tổng', tot, only ? '(lọc ' + only + ')' : '');
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(fs.existsSync);
for (let p = 0; p * 10 < list.length; p++) {
  let html = '<meta charset="utf-8"><body style="margin:0;font:13px sans-serif;background:#ddd;width:780px">';
  list.slice(p * 10, p * 10 + 10).forEach(it => html += `<div style="background:#fff;margin:4px;padding:6px;display:inline-block;vertical-align:top;width:370px"><b>${it.id}</b> ${it.q.slice(0, 60).replace(/</g, '&lt;')}<br>${it.svg}</div>`);
  const f = path.join(os.tmpdir(), `mg-${only}${p}.html`), png = path.join(os.tmpdir(), `mg-${only}${p}.png`); fs.writeFileSync(f, html);
  try { execFileSync(chrome, ['--headless=new', '--screenshot=' + png, '--window-size=780,1250', '--hide-scrollbars', 'file:///' + f.split(path.sep).join('/')], { stdio: 'ignore' }); } catch (e) {}
  console.log(png);
}
