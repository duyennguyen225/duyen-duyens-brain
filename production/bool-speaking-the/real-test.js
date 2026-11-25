// Chạy: node real-test.js [rộng px] — headless Chrome chạy trọn luồng game rút thẻ Speaking (4 chế độ, lật thẻ, hẹn giờ, ghi âm).
const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path'); const os = require('os');
const here = __dirname; const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'boolspk-'));
for (const f of ['index.html', 'data-speaking.js', 'bit-game-kit.js', 'bool-game-kit.css']) fs.copyFileSync(path.join(here, f), path.join(tmp, f));
fs.cpSync(path.join(here, 'img'), path.join(tmp, 'img'), { recursive: true });
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(p => fs.existsSync(p));
const url = 'file:///' + path.join(tmp, 'index.html').replace(/\\/g, '/'); const port = 9393, W = +(process.argv[2] || 400);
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
  const flip = async () => { await ev(`document.querySelector('#cov').click()`); await sleep(1000); };
  const pull = async () => { await ev(`document.querySelector('#pile').click()`); await sleep(650); };

  ok('home: 4 tab + 11 bộ (Mix + 10)', (await ev(`document.querySelectorAll('.stab').length`)) === 4 && (await ev(`document.querySelectorAll('.sdeck').length`)) === 11);
  await noX('home'); await shot('spk2-home.png');

  // ---- Stage 1A / 1B: đúng thứ tự slide, ≤20 thẻ ----
  for (const [m, n] of [['s1a', 17], ['s1b', 18]]) {
    await ev(`document.querySelector('.stab[data-m="${m}"]').click()`); await ev(`document.querySelector('#start').click()`);
    const order = []; let imgBad = 0;
    for (let i = 0; i < n; i++) {
      await pull();
      const flippedBefore = await ev(`S.flipped`);
      if (i === 0) ok(m + ': thẻ úp trước khi lật (không lộ câu hỏi)', flippedBefore === false && await ev(`document.querySelector('#after').hidden===true && !!document.querySelector('#cov')`));
      if (i === 0) await shot('spk2-cover.png');
      await flip();
      order.push(await ev(`S.cur.id`));
      if (i === 0) { ok(m + ': sau lật hiện câu hỏi + đếm ngược 20s', await ev(`S.flipped===true && !document.querySelector('#after').hidden && TM.phase==='think' && TM.left<=20`)); await shot('spk2-' + m + '-flipped.png'); }
      if (!(await ev(`[...document.querySelectorAll('.sct img')].every(i=>i.complete&&i.naturalWidth>0)`))) imgBad++;
      await ev(`document.querySelectorAll('.sgoal').forEach(b=>b.click())`);
      await ev(`document.querySelector('#next').click()`); await sleep(120);
    }
    const want = await ev(`SPK_STAGES.${m}.ids.join()`);
    ok(m + ': ' + n + ' thẻ đúng thứ tự slide', order.join() === want);
    ok(m + ': ảnh tải được', imgBad === 0, imgBad + '');
    ok(m + ': màn kết thúc', await ev(`!!document.querySelector('.big')`));
    await ev(`document.querySelector('#home').click()`);
  }

  // ---- Stage 2: 18 thẻ, ảnh zoom + nút xem cả tranh ----
  await ev(`document.querySelector('.stab[data-m="s2"]').click()`); await ev(`document.querySelector('#start').click()`);
  let zoomBad = 0, seen = new Set();
  for (let i = 0; i < 18; i++) {
    await pull(); await flip(); const cid = await ev(`S.cur.id`); seen.add(cid);
    const z = await ev(`S.cur.zoom ? [!!document.querySelector('.sct img[src*="zoom/"]'), !!document.querySelector('#whole')] : null`);
    if (z && !(z[0] && z[1])) zoomBad++;
    if (i === 2) { await ev(`document.querySelector('#whole')?.click()`); await sleep(150); ok('xem cả tranh được', await ev(`!!document.querySelector('.sct img[src^="img/pic"]')`)); await ev(`document.querySelector('#whole')?.click()`); await sleep(150); await ev(`document.querySelector('#hint').click()`); await shot('spk2-s2-card.png'); }
    if (!(await ev(`[...document.querySelectorAll('.sct img')].every(i=>i.complete&&i.naturalWidth>0)`))) zoomBad++;
    await ev(`document.querySelector('.sgoal').click()`); await ev(`document.querySelector('#next').click()`); await sleep(100);
  }
  ok('s2: 18 thẻ khác nhau, ảnh zoom + whole OK', seen.size === 18 && zoomBad === 0, 'bad ' + zoomBad);
  await noX('end'); await shot('spk2-end.png');
  ok('lịch sử có mode', /"mode":"s2"/.test(await ev(`localStorage.getItem('bool.speaking.cards.v2')`)));

  // ---- Free: chọn 1 bộ ----
  await ev(`document.querySelector('#home').click()`); await ev(`document.querySelector('.stab[data-m="free"]').click()`);
  await ev(`document.querySelector('.sdeck[data-d="bird"]').click()`); await ev(`document.querySelector('.spill[data-n="0"]').click()`); await ev(`document.querySelector('#start').click()`);
  ok('free: chọn bộ Bird Talk → 6 thẻ', (await ev(`S.queue.length`)) === 6 && await ev(`S.queue.every(c=>c.deck==='bird')`));

  // ---- Timer + ghi âm ----
  await pull(); await flip();
  ok('timer: hạ tay xuống 20→', await ev(`TM.phase==='think'`));
  await ev(`document.querySelector('#tm-skip').click()`); await sleep(400); ok('Ready → chuyển sang SPEAK 60s', await ev(`TM.phase==='talk' && TM.left>=58`));
  await ev(`document.querySelector('#r-go').click()`); await sleep(1200); ok('đang ghi', await ev(`REC.live===true`));
  await ev(`document.querySelector('#r-stop').click()`); await sleep(900); ok('nghe lại được (audio)', await ev(`!!document.querySelector('.srec audio')`));
  await ev(`document.querySelector('#hint').click()`); await sleep(200); ok('bấm gợi ý không mất bản ghi', await ev(`!!document.querySelector('.srec audio')`));
  await ev(`document.querySelector('#next').click()`); await sleep(150); ok('rec + timer bị dọn khi sang thẻ sau', await ev(`REC.url===null && !REC.ready && TM.phase==='idle'`));
  await ev(`document.querySelector('#tg-t')?.click()`); ok('tắt Timer được', (await ev(`TIMER_ON`)) === false);
  ok('không lỗi JS', logs.length === 0, logs.join(' | '));
  console.log(out.join('\n')); p.kill(); ws.close(); process.exit(out.some(l => l.startsWith('FAIL')) ? 1 : 0);
})().catch(e => { console.error(e); p.kill(); process.exit(2); });
