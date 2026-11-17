// Chạy: node tools/real-test.js [rộng px]  — headless Chrome chạy trọn luồng game (không cần puppeteer).
// Gom index.html + data-sci-w12.js + ../bit-game-kit.js vào thư mục tạm (đúng cách Artifact phục vụ), rồi kiểm:
//  home (4 cổng, 5 Châu Ngọc, không tràn ngang), mọi câu mc (đúng/sai), mọi câu gõ (đúng, hoa-thường/dấu chấm, sai), Next không bao giờ khoá,
//  ngọc chỉ khi đúng, chốt lượt + lịch sử không ghi đè, reload giữ dữ liệu, hình SVG ma trận, nhạc, không lỗi JS.
const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path'); const os = require('os');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sci12-'));
const here = path.resolve(__dirname, '..');
['index.html', 'data-sci-w12.js'].forEach(f => fs.copyFileSync(path.join(here, f), path.join(tmp, f)));
fs.copyFileSync(path.join(here, '..', 'bit-game-kit.js'), path.join(tmp, 'bit-game-kit.js'));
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
  await load(); await ev('localStorage.clear()'); await load(); await ev("S.mode='learn';save()");
  const out = []; const ok = (name, cond, extra) => { out.push((cond ? 'OK   ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
  ok('home: 10 cổng', (await ev(`document.querySelectorAll('.gate').length`)) === 10);
  ok('home: 5 Châu Ngọc', (await ev(`document.querySelectorAll('.gem').length`)) === 5);
  ok('không tràn ngang (home)', await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`));
  await shot('sci12-home.png');
  // checklist thiết kế (bước 6 skill game-hoa-bai-hoc): kit được gọi thật
  const src = fs.readFileSync(path.join(here, 'index.html'), 'utf8');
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
  await load(); await ev('localStorage.clear()'); await load(); await ev("S.mode='learn';save()");
  for (const cid of ['u1a','u1b','u1c','u1x','u1y','u2a','u2b','u2c','u2x','u2y']) {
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
  await ev(`view={v:'ch',id:'u1a'};render();finishAttempt('u1a');finishAttempt('u1a')`);
  ok('lịch sử u1a có 2 lượt (không ghi đè)', (await ev(`chState('u1a').hist.length`)) === 2);
  const txt = await ev(`attemptText(chOf('u1a'),chState('u1a').hist[0])`);
  ok('bản sao chép nêu câu sai kèm đáp án', /SAI — đáp án/.test(txt), txt.split(String.fromCharCode(10)).slice(0, 3).join(' | '));
  await load();
  ok('reload giữ lịch sử + ngọc', await ev(`chState('u1a').hist.length===2 && Object.keys(S.gems).length>0`));
  // ---- đồng hồ ----
  await ev(`S.ch={};S.timer=true;view={v:'item',id:'u1a',i:0};render(true)`);
  ok('đồng hồ: hiện 05:00 / 05:00 ở câu đầu u1a', /05:00/.test(await ev(`document.getElementById('clk').innerText`)));
  await ev(`tickTimer();tickTimer();tickTimer()`);
  ok('đồng hồ: sau 3 giây còn 04:57', /04:57/.test(await ev(`document.getElementById('clk').innerText`)));
  await ev(`chState('u1a').cur.used=299;tickTimer();tickTimer()`);
  ok('đồng hồ: quá giờ hiện đỏ "Quá giờ +"', await ev(`document.getElementById('clk').classList.contains('over') && document.getElementById('clk').innerText.includes('+0')`));
  await ev(`view={v:'item',id:'u1a',i:0};render();answerFill()`); // rỗng, không tính
  await ev(`document.getElementById('fi').value=chOf('u1a').items[0].accept[0];answerFill()`);
  await ev(`view={v:'item',id:'u1a',i:1};render();document.getElementById('fi').value=chOf('u1a').items[1].accept[0];answerFill()`);
  await ev(`chState('u1a').cur.items['u1a-1'].at=10;view={v:'ch',id:'u1a'};render();finishAttempt('u1a');finishAttempt('u1a')`);
  const hh = JSON.parse(await ev(`JSON.stringify(chState('u1a').hist.at(-1))`));
  ok('chốt lượt có used/limit và "đúng trong giờ" chỉ tính câu trước giờ', hh.limit === 300 && hh.used >= 301 && hh.e === 2 && hh.eIn === 1, JSON.stringify({ used: hh.used, limit: hh.limit, e: hh.e, eIn: hh.eIn }));
  ok('màn kết quả nêu giờ + đúng trong giờ', await ev(`document.body.innerText.includes('đúng trong giờ')`));
  await ev(`S.timer=false;S.ch={};view={v:'item',id:'u1a',i:0};render()`);
  ok('tắt "Tính giờ": không còn đồng hồ', await ev(`!document.getElementById('clk')`));
  await ev(`S.timer=true;view={v:'item',id:'u1a',i:0};render(true)`); await shot('sci12-clock.png');
  ok('không tràn ngang khi có đồng hồ', await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`));
  // ---- chế độ THI: làm hết rồi nộp bài mới chấm ----
  await ev(`S.mode='exam';S.timer=true;S.ch={};S.gems={};save();view={v:'item',id:'u1c',i:0};render(true)`);
  const cp = JSON.parse(await ev(`(()=>{const e=document.getElementById('clk').getBoundingClientRect();return JSON.stringify({top:e.top,right:innerWidth-e.right,w:e.width,h:e.height})})()`));
  ok('đồng hồ nổi góc trên bên phải, to (>=110x40)', cp.top < 20 && cp.right < 30 && cp.w >= 110 && cp.h >= 40, JSON.stringify(cp));
  const plan = [];
  const info2 = JSON.parse(await ev(`(()=>{const ch=chOf('u1c');let want=0;const log=[];
    ch.items.forEach((it,i)=>{view={v:'item',id:'u1c',i};render();const good=i%3!==0;
      if(it.k==='mc'){answerMC(good?it.c:(it.c+1)%it.o.length);}
      else{document.getElementById('fi').value=good?it.accept[0]:'zzz';answerFill();}
      if(good)want++; if(i===1)log.push(document.body.innerText.includes('Đúng rồi')||document.body.innerText.includes('Chưa đúng'));});
    const t=totals(ch,chState('u1c').cur);const gemsBefore=Object.values(S.gems).reduce((a,b)=>a+b,0);
    return JSON.stringify({want,fb:log[0],done:t.done,e:t.e,n:t.n,gemsBefore});})()`));
  ok('thi: trả lời xong KHÔNG hiện đúng/sai giữa chừng', info2.fb === false);
  ok('thi: chưa chấm (điểm 0, ngọc 0) trước khi nộp; đã làm đủ ' + info2.n, info2.e === 0 && info2.gemsBefore === 0 && info2.done === info2.n, JSON.stringify(info2));
  await ev(`view={v:'item',id:'u1c',i:0};render();document.getElementById('fi').value='đổi ý';saveFill('đổi ý');document.getElementById('fi').value=chOf('u1c').items[0].accept[0];saveFill(chOf('u1c').items[0].accept[0])`);
  ok('thi: đổi đáp án được trước khi nộp', await ev(`chState('u1c').cur.items['u1c-1'].val===chOf('u1c').items[0].accept[0] && !chState('u1c').cur.items['u1c-1'].done`));
  await ev(`view={v:'ch',id:'u1c'};render(true)`);
  ok('thi: danh sách có nút "Nộp bài & chấm"', await ev(`document.body.innerText.includes('Nộp bài')`));
  await ev(`finishAttempt('u1c');finishAttempt('u1c')`);
  const wantE = info2.want + 1; // câu 1 (i=0) đã đổi lại thành đúng
  const hh2 = JSON.parse(await ev(`JSON.stringify(chState('u1c').hist.at(-1))`));
  const gAfter = await ev(`Object.values(S.gems).reduce((a,b)=>a+b,0)`);
  ok('nộp bài: chấm cả chặng, điểm = số câu đúng (' + wantE + ')', hh2.e === wantE, JSON.stringify({ e: hh2.e, want: wantE }));
  ok('nộp bài: ngọc = số câu đúng', gAfter === hh2.e, 'ngọc ' + gAfter);
  ok('kết quả có mục "Chấm từng câu" đủ ' + info2.n + ' câu', (await ev(`document.querySelectorAll('details.rv').length`)) === info2.n && await ev(`document.body.innerText.includes('Chấm từng câu')`));
  ok('kết quả: câu sai mở sẵn (có đáp án + lời giải)', await ev(`document.querySelectorAll('details.rv.no[open]').length>0`));
  await ev(`view={v:'item',id:'u2b',i:12};render(true)`); await shot('sci12-exam-item.png');
  ok('không tràn ngang (thi + đồng hồ góc)', await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`));
  await ev(`view={v:'res',id:'u1c'};render(true)`); await shot('sci12-exam-result.png');
  await ev(`go('home')`); await shot('sci12-home2.png');
  await ev(`S.ch={};view={v:'item',id:'u1c',i:6};render(true)`); await shot('sci12-u1c-q7.png');
  await ev(`view={v:'item',id:'u2b',i:12};render(true)`); await shot('sci12-u2b-table.png');
  ok('không tràn ngang (câu có bảng số liệu)', await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`));
  await ev(`view={v:'ch',id:'u2y'};render(true)`); await shot('sci12-u2y-list.png');
  ok('nhạc: track quest', (await ev(`Snd.track`)) === 'quest');
  await ev(`Snd.toggleMusic()`); await sleep(2500);
  ok('nhạc: chạy 2,5s không lỗi', await ev(`Snd.musicOn`));
  await ev(`Snd.toggleMusic()`);
  ok('mọi câu hiển thị không lỗi JS', logs.filter(l => /EXC/.test(l)).length === 0, logs.join(' | '));
  console.log(out.join('\n')); console.log('logs:', logs.length ? logs.join('\n') : 'none');
  ws.close(); p.kill(); process.exit(out.some(l => l.startsWith('FAIL')) ? 1 : 0);
})().catch(e => { console.error('ERR', e); p.kill(); process.exit(2); });
