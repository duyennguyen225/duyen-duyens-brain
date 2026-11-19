// Chạy: node tools/real-test.js [rộng px]  — headless Chrome chạy trọn luồng game (không cần puppeteer).
// Gom index.html + data-hk1.js + data-vocab.js + ../bit-game-kit.js vào thư mục tạm (đúng cách Artifact phục vụ), rồi kiểm:
//  home (4 cổng, 5 Châu Ngọc, không tràn ngang), mọi câu mc (đúng/sai), mọi câu gõ (đúng, hoa-thường/dấu chấm, sai), Next không bao giờ khoá,
//  ngọc chỉ khi đúng, chốt lượt + lịch sử không ghi đè, reload giữ dữ liệu, hình SVG ma trận, nhạc, không lỗi JS.
const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path'); const os = require('os');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hk1vong-'));
const base = path.resolve(__dirname, '..'); const here = process.argv[3] ? path.join(base, process.argv[3]) : base;
fs.copyFileSync(path.join(here, 'index.html'), path.join(tmp, 'index.html')); ['data-hk1.js', 'data-vocab.js'].forEach(f => fs.copyFileSync(path.join(base, f), path.join(tmp, f)));
fs.copyFileSync(path.join(base, '..', 'bit-game-kit.js'), path.join(tmp, 'bit-game-kit.js'));
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const url = 'file:///' + path.join(tmp, 'index.html').replace(/\\/g, '/');
const port = 9371, W = +(process.argv[2] || 400);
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
  const ev = async e => { const r = await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(e.slice(0, 160) + ' ' + JSON.stringify(r.result.exceptionDetails.exception && r.result.exceptionDetails.exception.description)); return r.result.result.value; };
  const shot = async n => { const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(os.tmpdir(), n), Buffer.from(r.result.data, 'base64')); console.log('shot', path.join(os.tmpdir(), n)); };
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
  const load = async () => { await send('Page.navigate', { url }); await sleep(900); };
  await load(); await ev('localStorage.clear()'); await load();
  const out = []; const ok = (name, cond, extra) => { out.push((cond ? 'OK   ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
  const NCH = await ev(`CHANGS.length`); ok('home: ' + NCH + ' cổng + 1 tiêu đề vùng', (await ev(`document.querySelectorAll('.gate').length`)) === NCH && (await ev(`document.querySelectorAll('.zone').length`)) === 1);
  ok('home: 5 Châu Ngọc', (await ev(`document.querySelectorAll('.gem').length`)) === 5);
  ok('không tràn ngang (home)', await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`));
  await shot('hk1vong-home.png');
  // checklist thiết kế (bước 6 skill game-hoa-bai-hoc): kit được gọi thật
  const src = fs.readFileSync(path.join(here, 'index.html'), 'utf8');
  const F0 = await ev(`CHANGS[0].id`), FL = await ev(`CHANGS[CHANGS.length-1].id`);
  ok('thiết kế: gọi glowShadow + btnLedge + spaceGlowBg + Sound.setTrack(quest) + makeBurst', /K\.glowShadow/.test(src) && /K\.btnLedge/.test(src) && /K\.spaceGlowBg/.test(src) && /setTrack\("quest"\)/.test(src) && /makeBurst/.test(src));
  ok('thiết kế: có nút Sao chép kết quả + lịch sử lượt', /copyAttempt/.test(src) && /c\.hist\.push/.test(src));
  // fill: nhận đúng/sai
  const fillRes = await ev(`(()=>{const bad=[];CHANGS.forEach(ch=>ch.items.forEach((it,i)=>{if(it.k!=='fill')return;
    const tryIt=(txt)=>{S.ch={};S.gems={};view={v:'item',id:ch.id,i};render();document.getElementById('fi').value=txt;answerFill();return chState(ch.id).cur.items[it.id].e;};
    if(tryIt(it.accept[0])!==1)bad.push(it.id+' đúng');
    if(tryIt('  '+it.accept[0].toUpperCase()+'.  ')!==1)bad.push(it.id+' HOA+chấm');
    if(tryIt('zzz qqq')!==0)bad.push(it.id+' sai-phải-sai');
  }));return bad.join('; ')||'ok'})()`);
  ok('fill: đúng / HOA+dấu chấm / sai — mọi câu', fillRes === 'ok', fillRes);
  // chạy trọn từng chặng
  await load(); await ev('localStorage.clear()'); await load();
  const ALLC = JSON.parse(await ev(`JSON.stringify(CHANGS.map(c=>c.id))`));
  for (const cid of ALLC) {
    const info = await ev(`(()=>{const ch=chOf('${cid}');let nMC=0,nF=0,navLocked=0,g0=Object.values(S.gems).reduce((a,b)=>a+b,0);
      ch.items.forEach((it,i)=>{view={v:'item',id:ch.id,i};render();
        const nxt=[...document.querySelectorAll('.nav .btn')].pop(); if(nxt.disabled)navLocked++;
        if(it.k==='mc'){answerMC(i%2?it.c:(it.c+1)%it.o.length);nMC++;}
        else{document.getElementById('fi').value=i%2?it.accept[0]:'zzz';answerFill();nF++;}
        const nxt2=[...document.querySelectorAll('.nav .btn')].pop(); if(nxt2.disabled)navLocked++;
        // guard: bấm lại không đổi kết quả
        const before=JSON.stringify(chState(ch.id).cur.items[it.id]); if(it.k==='mc')answerMC(it.c); else {}
        if(JSON.stringify(chState(ch.id).cur.items[it.id])!==before) throw new Error('đổi đáp án sau khi đã trả lời '+it.id);
      });
      const t=totals(ch,chState(ch.id).cur), g1=Object.values(S.gems).reduce((a,b)=>a+b,0);
      return JSON.stringify({nMC,nF,navLocked,done:t.done,n:t.n,e:t.e,s10:t.s10,gemsGained:g1-g0});})()`);
    const o = JSON.parse(info); out.push('chặng ' + cid + ' ' + info);
    ok('  ' + cid + ': Next không bao giờ khoá', o.navLocked === 0);
    ok('  ' + cid + ': ngọc = số câu đúng (' + o.e + ')', o.gemsGained === o.e);
    await ev(`view={v:'ch',id:'${cid}'};render(true);finishAttempt('${cid}');finishAttempt('${cid}')`);
    const h = await ev(`JSON.stringify(chState('${cid}').hist.map(h=>({e:h.e,max:h.max,s10:h.s10,done:h.done})))`);
    out.push('  hist ' + h);
    ok('  ' + cid + ': lượt mới trống sau chốt', await ev(`Object.keys(chState('${cid}').cur.items).length===0`));
    ok('  ' + cid + ': màn kết quả hiện, có "Sao chép"', await ev(`view.v==='res' && document.body.innerText.includes('Sao chép kết quả')`));
  }
  await ev(`view={v:'ch',id:'${F0}'};render();finishAttempt('${F0}');finishAttempt('${F0}')`);
  ok('lịch sử g1 có 2 lượt (không ghi đè)', (await ev(`chState('${F0}').hist.length`)) === 2);
  const txt = await ev(`attemptText(chOf('${F0}'),chState('${F0}').hist[0])`);
  ok('bản sao chép nêu câu sai kèm đáp án', /SAI — đáp án/.test(txt), txt.split(String.fromCharCode(10)).slice(0, 3).join(' | '));
  await load();
  ok('reload giữ lịch sử + ngọc', await ev(`chState('${F0}').hist.length===2 && Object.keys(S.gems).length>0`));
  await ev(`go('home')`); await shot('hk1vong-home2.png');
  await ev(`S.ch={};view={v:'item',id:'${F0}',i:2};render(true)`); await shot('hk1vong-w3-q3.png');
  await ev(`view={v:'item',id:'${F0}',i:3};render(true)`); await shot('hk1vong-w4-fix.png');
  ok('không tràn ngang (câu sửa lỗi)', await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`));
  await ev(`view={v:'ch',id:'${FL}'};render(true)`); await shot('hk1vong-w6-list.png');
  ok('nhạc: track quest', (await ev(`Snd.track`)) === 'quest');
  await ev(`Snd.toggleMusic()`); await sleep(2500);
  ok('nhạc: chạy 2,5s không lỗi', await ev(`Snd.musicOn`));
  await ev(`Snd.toggleMusic()`);
  ok('mọi câu hiển thị không lỗi JS', logs.filter(l => /EXC/.test(l)).length === 0, logs.join(' | '));
  console.log(out.join('\n')); console.log('logs:', logs.length ? logs.join('\n') : 'none');
  ws.close(); p.kill(); process.exit(out.some(l => l.startsWith('FAIL')) ? 1 : 0);
})().catch(e => { console.error('ERR', e); p.kill(); process.exit(2); });
