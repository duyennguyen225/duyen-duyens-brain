const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const url = 'file:///' + path.resolve(__dirname, 'index.html').replace(/\\/g, '/');
const port = 9344;
const prof = path.resolve(__dirname, '.profR' + Date.now());
const W = +(process.argv[2] || 400);
const p = spawn(chrome, ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + prof, `--window-size=${W},900`, '--no-first-run', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  let tabs;
  for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch (e) {} await sleep(300); }
  const tab = tabs.find(t => t.type === 'page');
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const pend = {}; const logs = [];
  ws.onmessage = m => { const d = JSON.parse(m.data);
    if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; }
    else if (d.method === 'Runtime.exceptionThrown') logs.push('EXC ' + JSON.stringify(d.params.exceptionDetails.exception && d.params.exceptionDetails.exception.description || d.params.exceptionDetails.text));
    else if (d.method === 'Log.entryAdded' && !/AudioContext/.test(d.params.entry.text)) logs.push('log ' + d.params.entry.text + ' ' + (d.params.entry.url || '')); };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async expr => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(expr + ' ' + JSON.stringify(r.result.exceptionDetails)); return r.result.result.value; };
  const shot = async name => { const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false }); fs.writeFileSync(path.resolve(__dirname, name), Buffer.from(r.result.data, 'base64')); };
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
  const load = async () => { await send('Page.navigate', { url }); await sleep(1000); };
  await load(); await ev('localStorage.clear()'); await load();
  const out = [];
  out.push('stub label shown? ' + await ev(`document.body.innerText.includes('dữ liệu mẫu')`));
  out.push('stations ' + await ev(`document.querySelectorAll('.station').length`));
  out.push('hscroll ok ' + await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`));
  await shot('shot-home.png');
  const ids = ['anh-full', 'anh-short', 'toan-full', 'toan-short', 'van-full', 'van-short', 'toan-dauphay', 'anh-leader', 'van-daudan'];
  for (const de of ids) {
    await load();
    const c = await ev(`(()=>{const e=document.querySelector('[data-act=start][data-id=${de}]');if(!e)return 'NOEL';e.click();return 'ok'})()`);
    await sleep(300);
    const timer = await ev(`(document.querySelector('#timer')||{}).textContent`);
    const nq = await ev(`DGS.flat(DGS.findDe('${de}').de).length`);
    const pr = await ev(`(()=>{try{const h=DGS.buildPrint(DGS.findDe('${de}').de);return (typeof h==='string'?(h.length+' chars, lines='+(h.match(/class=\"pl\"|class=\"line/g)||[]).length):'obj')}catch(e){return 'ERR '+e.message}})()`);
    if (de === 'anh-full') await shot('shot-exam.png');
    if (c!=='ok'){ out.push(de+' start='+c+' body='+(await ev('document.body.innerText.slice(0,300)'))); continue; }
    await ev(`document.querySelector('.hud [data-act=submit]').click()`); await sleep(100);
    await ev(`document.querySelector('.hud [data-act=submit]').click()`); await sleep(300);
    const step1 = await ev(`DGS.S().run.step`);
    const nItems = await ev(`document.querySelectorAll('[data-act=self][data-v="1"]').length`);
    await ev(`document.querySelectorAll('[data-act=self][data-v="1"]').forEach(b=>b.click())`); await sleep(200);
    if (de === 'toan-dauphay') await shot('shot-grade.png');
    const dim = await ev(`document.querySelector('#selfDone').classList.contains('dim')`);
    await ev(`document.querySelector('#selfDone').click()`); await sleep(200);
    const step2 = await ev(`DGS.S().run.step`);
    await ev(`document.querySelector('[data-act=parconfirm]').click()`); await sleep(300);
    const step3 = await ev(`DGS.S().run.step`);
    const hist = await ev(`(DGS.S().exams['${de}']||[]).length`);
    if (de === 'van-full') await shot('shot-result.png');
    await ev(`document.querySelector('[data-act=home]').click()`); await sleep(200);
    out.push(`${de}: start=${c} timer=${timer} items=${nq} print=${pr} step=${step1}->${step2}->${step3} checklistItems=${nItems} dimAfterAllTicked=${dim} history=${hist}`);
  }
  await load();
  out.push('home acts: '+await ev(`[...new Set([...document.querySelectorAll('[data-act]')].map(e=>e.dataset.act+':'+(e.dataset.id||e.dataset.k||'')))].join(',')`)); await sleep(300);
  await shot('shot-memo.png');
  out.push('logs: ' + (logs.join(' | ') || 'none'));
  console.log(out.join('\n'));
  ws.close(); p.kill(); process.exit(0);
})().catch(e => { console.log('ERR', e.message); p.kill(); process.exit(1); });
