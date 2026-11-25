// Chạy: node real-test.js [rộng px] — headless Chrome chạy trọn luồng game rút thẻ Speaking.
const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path'); const os = require('os');
const here = __dirname; const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'boolspk-'));
for (const f of ['index.html', 'data-speaking.js', 'bit-game-kit.js', 'bool-game-kit.css']) fs.copyFileSync(path.join(here, f), path.join(tmp, f));
fs.cpSync(path.join(here, 'img'), path.join(tmp, 'img'), { recursive: true });
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(p => fs.existsSync(p));
const url = 'file:///' + path.join(tmp, 'index.html').replace(/\\/g, '/'); const port = 9392, W = +(process.argv[2] || 400);
const p = spawn(chrome, ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + path.join(tmp, 'prof'), `--window-size=${W},900`, '--no-first-run', '--allow-file-access-from-files', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', url], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  let tabs; for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch (e) {} await sleep(300); }
  const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const pend = {}, logs = [];
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } else if (d.method === 'Runtime.exceptionThrown') logs.push('EXC ' + JSON.stringify(d.params.exceptionDetails).slice(0, 300)); };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async e => { const r = await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(e.slice(0, 120) + ' ' + JSON.stringify(r.result.exceptionDetails).slice(0, 200)); return r.result.result.value; };
  const shot = async n => { const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true }); fs.writeFileSync(path.join(os.tmpdir(), n), Buffer.from(r.result.data, 'base64')); console.log('shot', path.join(os.tmpdir(), n)); };
  await send('Runtime.enable'); await send('Page.enable');
  const load = async () => { await send('Page.navigate', { url }); await sleep(900); };
  await load(); await ev('localStorage.clear()'); await load();
  const out = []; const ok = (n, c, x) => out.push((c ? 'OK   ' : 'FAIL ') + n + (x ? ' — ' + x : ''));
  const noX = async n => ok('không tràn ngang (' + n + ')', await ev('document.documentElement.scrollWidth<=document.documentElement.clientWidth'));
  ok('home: 9 bộ + Mix', (await ev(`document.querySelectorAll('.sdeck').length`)) === 10);
  await noX('home'); await shot('spk-home.png');
  ok('start: 10 thẻ', (await ev(`document.querySelector('.spill[aria-pressed=true]').textContent`)) === '10 cards');
  // chọn 'All' rồi chơi hết 40 thẻ, kiểm mọi thẻ
  await ev(`document.querySelector('.spill[data-n="0"]').click()`); await ev(`document.querySelector('#start').click()`);
  ok('draw: có chồng thẻ', await ev(`!!document.querySelector('#pile')`));
  const seen = new Set(); let imgBad = 0, firstShot = false, hintShot = false;
  for (let i = 0; i < 40; i++) {
    await ev(`document.querySelector('#pile').click()`); await sleep(650);
    const id = await ev(`S.cur.id`); seen.add(id);
    if (!await ev(`document.querySelector('.scard')`)) { ok('thẻ hiện ' + id, false); break; }
    if (await ev(`!!document.querySelector('.scard img')`)) { const good = await ev(`[...document.querySelectorAll('.scard img')].every(i=>i.complete&&i.naturalWidth>0)`); if (!good) imgBad++; }
    if (i === 3) { await ev(`document.querySelector('#hint').click()`); await ev(`document.querySelector('#hint').click()`); await ev(`document.querySelector('#hint').click()`); ok('3 gợi ý hiện, hết nút gợi ý', await ev(`document.querySelectorAll('.sblk').length>=4 && !document.querySelector('#hint')`)); await noX('thẻ+gợi ý'); await sleep(200); await shot('spk-card-hint.png'); }
    if (i === 8) { await shot('spk-card-diff.png'); }
    if (i % 2 === 0) await ev(`document.querySelectorAll('.sgoal').forEach(b=>b.click())`); else await ev(`document.querySelector('.sgoal').click()`);
    await ev(`document.querySelector('#next').click()`); await sleep(120);
  }
  ok('40 thẻ khác nhau, đủ', seen.size === 40, seen.size + '');
  ok('mọi ảnh tải được', imgBad === 0, imgBad + ' thẻ lỗi ảnh');
  ok('màn kết thúc + lịch sử', await ev(`!!document.querySelector('.big') && document.querySelectorAll('.slist>div').length===40`));
  await noX('end'); await shot('spk-end.png');
  const hist = await ev(`localStorage.getItem('bool.speaking.cards.v1')`); ok('lịch sử lưu', /"cards":40/.test(hist));
  ok('nút Practise again', await ev(`!!document.querySelector('#again')`));
  // thẻ warm-up động
  await ev(`document.querySelector('#again').click()`); await sleep(100);
  const day = await ev(`SPK_TODAY`); ok('thứ hôm nay có trong đáp án w1', await ev(`SPK_CARDS[0].a.includes(SPK_TODAY)`), day);
  // ghi âm với mic giả
  await load(); await ev(`document.querySelector('#start').click()`); await ev(`document.querySelector('#pile').click()`); await sleep(650);
  await ev(`document.querySelector('#r-go').click()`); await sleep(1200); ok('đang ghi', await ev(`REC.live===true`));
  await ev(`document.querySelector('#r-stop').click()`); await sleep(900); ok('nghe lại được (audio)', await ev(`!!document.querySelector('.srec audio')`));
  await shot('spk-rec.png');
  await ev(`document.querySelector('#next').click()`); await sleep(120); ok('rec bị xoá khi sang thẻ sau', await ev(`REC.url===null && !REC.ready`));
  ok('không lỗi JS', logs.length === 0, logs.join(' | '));
  console.log(out.join('\n')); p.kill(); ws.close(); process.exit(out.some(l => l.startsWith('FAIL')) ? 1 : 0);
})().catch(e => { console.error(e); p.kill(); process.exit(2); });
