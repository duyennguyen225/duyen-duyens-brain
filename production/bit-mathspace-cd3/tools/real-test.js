// Chạy: node tools/real-test.js [rộng px]  — headless Chrome chạy trọn luồng game (không cần puppeteer).
// Tự gom index.html + data-cd3.js + ../bit-game-kit.js vào 1 thư mục tạm (đúng cách Artifact sẽ phục vụ), rồi:
//  mọi câu mc (đúng/sai), fill (đúng, thiếu đơn vị, sai đơn vị, sai số), essay (xem đáp án -> tick -> ghi điểm -> nhập lại), chốt lượt, kiểm lịch sử + Châu Ngọc.
const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path'); const os = require('os');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cd3-'));
const here = path.resolve(__dirname, '..');
['index.html', 'data-cd3.js', 'data-cd3-b34.js', 'data-cd3-b5.js'].forEach(f => fs.copyFileSync(path.join(here, f), path.join(tmp, f)));
fs.copyFileSync(path.join(here, '..', 'bit-game-kit.js'), path.join(tmp, 'bit-game-kit.js'));
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const url = 'file:///' + path.join(tmp, 'index.html').replace(/\\/g, '/');
const port = 9355, W = +(process.argv[2] || 400);
const p = spawn(chrome, ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + path.join(tmp, 'prof'), `--window-size=${W},900`, '--no-first-run', '--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  let tabs; for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch (e) {} await sleep(300); }
  const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const pend = {}, logs = [];
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; }
    else if (d.method === 'Runtime.exceptionThrown') logs.push('EXC ' + JSON.stringify(d.params.exceptionDetails.exception && d.params.exceptionDetails.exception.description || d.params.exceptionDetails.text));
    else if (d.method === 'Log.entryAdded' && !/AudioContext|fonts.googleapis|ERR_INTERNET|net::/.test(d.params.entry.text)) logs.push('log ' + d.params.entry.text); };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async e => { const r = await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(e + ' ' + JSON.stringify(r.result.exceptionDetails)); return r.result.result.value; };
  const shot = async n => { const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(os.tmpdir(), n), Buffer.from(r.result.data, 'base64')); console.log('shot', path.join(os.tmpdir(), n)); };
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
  const load = async () => { await send('Page.navigate', { url }); await sleep(900); };
  await load(); await ev('localStorage.clear()'); await load();
  const out = []; const ok = (name, cond, extra) => { out.push((cond ? 'OK   ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
  ok('home: 13 cổng', (await ev(`document.querySelectorAll('.gate').length`)) === 13);
  ok('home: 7 Châu Ngọc', (await ev(`document.querySelectorAll('.gem').length`)) === 7);
  ok('không tràn ngang', await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`));
  await shot('cd3-home.png');
  // dữ liệu: đáp số fill nhận đúng mọi biến thể
  const fillRes = await ev(`(()=>{const bad=[];CHANGS.forEach(ch=>ch.items.forEach((it,i)=>{if(it.k!=='fill')return;
    const tryIt=(txt)=>{view={v:'item',id:ch.id,i};S.ch={};render();const inp=document.getElementById('fi');inp.value=txt;answerFill();return chState(ch.id).cur.items[it.id].e;};
    const num=String(it.v).replace('.',',');
    if(tryIt(num+' '+unitTxt(it.u))!==1)bad.push(it.id+' đúng-có-đơn-vị');
    if(tryIt(num)!==1)bad.push(it.id+' đúng-thiếu-đơn-vị');
    if(tryIt(String(it.v)+it.u)!==1)bad.push(it.id+' dạng cm2');
    if(tryIt(num+' xyz')!==0)bad.push(it.id+' sai-đơn-vị-phải-sai');
    if(tryIt('999999 '+it.u)!==0)bad.push(it.id+' sai-số-phải-sai');
  }));return bad.join('; ')||'ok'})()`);
  ok('fill: nhận đúng/sai mọi câu', fillRes === 'ok', fillRes);
  ok('fill: sai đơn vị cm vs cm²', await ev(`(()=>{const ch=chOf('b1'),i=ch.items.findIndex(x=>x.k==='fill'&&x.u==='cm2');S.ch={};view={v:'item',id:'b1',i};render();document.getElementById('fi').value='270 cm';answerFill();return chState('b1').cur.items[ch.items[i].id].e===0})()`));
  // chạy trọn từng chặng
  await load(); await ev('localStorage.clear()'); await load();
  for (const cid of ['b1', 'b1k', 'b2', 'b3', 'tc1', 'tc2', 'ht1', 'ht2', 'ht3', 'hn1', 'hn2', 'hn3', 'ht4']) {
    const info = await ev(`(()=>{const ch=chOf('${cid}');let nMC=0,nF=0,nE=0;
      ch.items.forEach((it,i)=>{view={v:'item',id:ch.id,i};render();
        if(it.k==='mc'){answerMC(i%2?it.c:(it.c+1)%it.o.length);nMC++;}
        else if(it.k==='fill'){document.getElementById('fi').value=String(it.v).replace('.',',')+' '+unitTxt(it.u);answerFill();nF++;}
        else if(it.k==='gd'){let g=0;while(g++<40&&!chState(ch.id).cur.items[it.id]?.done){const rr=chState(ch.id).cur.items[it.id]||{},k=(rr.st||[]).length,sp=it.steps[k];document.getElementById('gi').value=(k===0&&i%3===0)?'abc':String(sp.n).replace('.',',')+' '+unitTxt(sp.u);answerGd();}nE++;
          const rr2=chState(ch.id).cur.items[it.id];if(!rr2.done)throw new Error('gd chưa xong '+it.id);}
        else{showAns();const ck=document.querySelectorAll('.step input');ck.forEach((c,k)=>{if(k%2===0){c.checked=true;tick(k,true);}});
          const before=document.getElementById('sc').value;document.getElementById('sc').value='${'1.5'}';commitScore();
          const r=chState(ch.id).cur.items[it.id];if(!r.done||r.e!==Math.min(1.5,it.max))throw new Error('essay commit '+it.id+' '+JSON.stringify(r));
          view={v:'item',id:ch.id,i};render();document.getElementById('sc').value=String(it.max);commitScore();   // nhập lại điểm
          if(chState(ch.id).cur.items[it.id].e!==it.max)throw new Error('re-enter '+it.id);nE++;}
      });
      const t=totals(ch,chState(ch.id).cur);return JSON.stringify({nMC,nF,nE,done:t.done,n:t.n,e:t.e,max:t.max,s10:t.s10});})()`);
    out.push('chặng ' + cid + ' ' + info);
    const gemCount = await ev(`Object.values(S.gems).reduce((a,b)=>a+b,0)`);
    out.push('  tổng Châu Ngọc sau chặng: ' + gemCount);
    // essay: vào màn essay xem bố cục
    await ev(`view={v:'ch',id:'${cid}'};render(true);finishAttempt('${cid}');finishAttempt('${cid}')`);
    const h = await ev(`JSON.stringify(chState('${cid}').hist.map(h=>({e:h.e,max:h.max,s10:h.s10,done:h.done})))`);
    out.push('  hist ' + h);
    ok('  lượt mới trống sau chốt', await ev(`Object.keys(chState('${cid}').cur.items).length===0`));
  }
  // gd: đúng đủ → điểm tối đa; sai bước 1 → trừ 1
  const gdt = await ev(`(()=>{delete S.ch['hn1'];const ch=chOf('hn1'),i=ch.items.findIndex(x=>x.k==='gd'),it=ch.items[i];view={v:'item',id:'hn1',i};render();
    const out=[];it.steps.forEach((sp,k)=>{document.getElementById('gi').value=k===0?'999 cm':String(sp.n).replace('.',',')+' '+unitTxt(sp.u);answerGd();});
    const r=chState('hn1').cur.items[it.id];return JSON.stringify({done:r.done,e:r.e,max:it.max,html:document.querySelector('.model')?1:0})})()`);
  out.push('gd 1 bước sai: ' + gdt); ok('gd: sai 1 bước trừ đúng 1 điểm + có bài giải mẫu', /"e":1,"max":2,"html":1/.test(gdt) || (JSON.parse(gdt).e === JSON.parse(gdt).max - 1 && JSON.parse(gdt).html === 1));
  // dữ liệu đáp số fill khác số thứ tự (lỗi it.n đè v đã sửa 26/11)
  ok('fill: đáp số không bị đè bởi số thứ tự', await ev(`CHANGS.every(c=>c.items.filter(x=>x.k==='fill').every(x=>typeof x.v==='number'&&x.v!==undefined))`));
  // bản in
  for (const [cid, a] of [['hn1', 0], ['hn1', 1], ['ht4', 0], ['b1', 1]]) {
    await send('Page.navigate', { url: url + '?print=' + cid + (a ? '&ans=1' : '') }); await sleep(900);
    const pv = await ev(`JSON.stringify({pi:document.querySelectorAll('.pv .pi').length,sc:document.querySelectorAll('.pv .sc').length,ready:!!window.__printReady,items:CHANGS.find(c=>c.id==='${cid}').items.length,w:document.documentElement.scrollWidth})`);
    out.push('print ' + cid + (a ? ' đáp án ' : ' đề ') + pv); const o = JSON.parse(pv); ok('print ' + cid + (a ? ' ans' : '') + ': đủ câu', o.ready && o.pi === o.items);
  }
  await load();
  // lượt thứ 2 cùng chặng: lịch sử không bị ghi đè
  await ev(`view={v:'ch',id:'b1'};render();finishAttempt('b1');finishAttempt('b1')`);
  ok('lịch sử b1 có 2 lượt', (await ev(`chState('b1').hist.length`)) === 2);
  // lưu bền: tải lại trang vẫn còn
  await load();
  ok('reload giữ lịch sử + ngọc', await ev(`chState('b1').hist.length===2 && Object.keys(S.gems).length>0`));
  await ev(`go('home')`); await shot('cd3-home2.png');
  await ev(`view={v:'item',id:'b3',i:7};render(true)`); await shot('cd3-b3-essay.png');
  await ev(`view={v:'item',id:'b2',i:19};render(true);showAns();tick(0,true);tick(1,true);window.scrollTo(0,document.body.scrollHeight)`); await sleep(300); await shot('cd3-essay-b2.png');
  for (const [c, i] of [['b1k', 5], ['tc1', 4], ['tc1', 12], ['ht1', 10], ['ht2', 14], ['ht3', 8]]) { await ev(`view={v:'item',id:'${c}',i:${i}};render(true)`); await shot('cd3-' + c + '-' + (i + 1) + '.png'); }
  await ev(`delete S.ch['hn1'];view={v:'item',id:'hn1',i:12};render(true);['25 cm','1962,5 cm2','1962,5 : 100'].forEach(v=>{document.getElementById('gi').value=v;answerGd();});`); await sleep(200);
  await shot('cd3-hn1-gd-mid.png');
  await ev(`['0,3925 m2','66725 dong'].forEach(v=>{if(document.getElementById('gi')){document.getElementById('gi').value=v;answerGd();}});window.scrollTo(0,document.body.scrollHeight)`); await sleep(200);
  await shot('cd3-hn1-gd-done.png');
  await ev(`view={v:'ch',id:'hn1'};render(true);window.scrollTo(0,document.body.scrollHeight)`); await shot('cd3-hn1-ch-pdf.png');
  ok('nhạc: track quest', (await ev(`Snd.track`)) === 'quest');
  await ev(`Snd.toggleMusic()`); await sleep(2500);
  ok('nhạc: chạy 2,5s không lỗi', await ev(`Snd.musicOn`));
  await ev(`Snd.toggleMusic()`);
  ok('mọi câu hiển thị không lỗi JS', logs.filter(l => /EXC/.test(l)).length === 0, logs.join(' | '));
  console.log(out.join('\n')); console.log('logs:', logs.length ? logs.join('\n') : 'none');
  ws.close(); p.kill(); process.exit(out.some(l => l.startsWith('FAIL')) ? 1 : 0);
})().catch(e => { console.error('ERR', e); p.kill(); process.exit(2); });
