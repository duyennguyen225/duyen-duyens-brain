// Chạy: node tools/real-test.js [rộng px]  — headless Chrome chạy trọn luồng game (không cần puppeteer).
// Gom index.html + data-math-hk1.js + ../bit-game-kit.js vào thư mục tạm (đúng cách Artifact phục vụ), rồi kiểm:
//  home (3 khu, 6 cổng, 5 Châu Ngọc, không tràn ngang), mọi câu mc (đúng/sai), mọi câu gõ (đúng, HOA + dấu chấm + bỏ khoảng trắng, sai, THIẾU ĐƠN VỊ = sai),
//  Next không bao giờ khoá, ngọc chỉ khi đúng, chế độ Thi (không chấm giữa chừng, nộp bài mới chấm), chốt lượt + lịch sử không ghi đè, reload, đồng hồ, nhạc, không lỗi JS, ảnh chụp.
const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path'); const os = require('os');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mathhk1-'));
const here = path.resolve(__dirname, '..');
['index.html', 'data-math-hk1.js'].forEach(f => fs.copyFileSync(path.join(here, f), path.join(tmp, f)));
fs.copyFileSync(path.join(here, '..', 'bit-game-kit.js'), path.join(tmp, 'bit-game-kit.js'));
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const url = 'file:///' + path.join(tmp, 'index.html').replace(/\\/g, '/');
const port = 9373, W = +(process.argv[2] || 400);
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
  const shotDir = path.join(os.tmpdir(), 'mathhk1-shots'); fs.mkdirSync(shotDir, { recursive: true });
  const shot = async n => { const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false }); const f = path.join(shotDir, n); fs.writeFileSync(f, Buffer.from(r.result.data, 'base64')); console.log('shot', f); };
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
  const load = async () => { await send('Page.navigate', { url }); await sleep(900); };
  await load(); await ev('localStorage.clear()'); await load(); await ev("S.mode='learn';save()");
  const out = []; const ok = (name, cond, extra) => { out.push((cond ? 'OK   ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
  ok('home: 3 khu (chặng)', (await ev(`document.querySelectorAll('.zonehead').length`)) === 3);
  ok('home: 6 cổng', (await ev(`document.querySelectorAll('.gate').length`)) === 6);
  ok('home: 5 Châu Ngọc', (await ev(`document.querySelectorAll('.gem').length`)) === 5);
  ok('home: đồng hồ mặc định TẮT', (await ev(`S.timer`)) === false);
  ok('không tràn ngang (home)', await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`));
  await shot('home.png');
  // checklist thiết kế (bước 6 skill game-hoa-bai-hoc): kit được gọi thật
  const src = fs.readFileSync(path.join(here, 'index.html'), 'utf8');
  ok('thiết kế: gọi glowShadow + btnLedge + spaceGlowBg + Sound.setTrack(quest) + makeBurst', /K\.glowShadow/.test(src) && /K\.btnLedge/.test(src) && /K\.spaceGlowBg/.test(src) && /setTrack\("quest"\)/.test(src) && /makeBurst/.test(src));
  ok('thiết kế: có nút Sao chép kết quả + lịch sử lượt', /copyAttempt/.test(src) && /c\.hist\.push/.test(src));
  ok('tên game khớp ở title + .title + chuỗi sao chép', /<title>Cổng Không-Thời Gian<\/title>/.test(src) && /class="title">Cổng Không-Thời Gian</.test(src) && /CONG KHONG-THOI GIAN/.test(src));
  // fill: đúng / HOA+chấm+thừa-trống / sai / thiếu đơn vị
  const fillRes = await ev(`(()=>{const bad=[];CHANGS.forEach(ch=>ch.items.forEach((it,i)=>{if(it.k!=='fill')return;
    const tryIt=(txt)=>{S.ch={};S.gems={};view={v:'item',id:ch.id,i};render();document.getElementById('fi').value=txt;answerFill();return chState(ch.id).cur.items[it.id].e;};
    if(tryIt(it.accept[0])!==1)bad.push(it.id+' đúng');
    if(tryIt('  '+it.accept[0].toUpperCase()+'.  ')!==1)bad.push(it.id+' HOA+chấm');
    if(tryIt('zzz qqq')!==0)bad.push(it.id+' sai-phải-sai');
    if(it.unit){const bare=it.accept[0].replace(/[^0-9.,:]+.*$/,'').trim();if(/^[0-9.,]+$/.test(bare)&&tryIt(bare)!==0)bad.push(it.id+' thiếu đơn vị vẫn đúng');}
  }));return bad.join('; ')||'ok'})()`);
  ok('fill: đúng / HOA+dấu chấm / sai / thiếu đơn vị = sai — mọi câu', fillRes === 'ok', fillRes);
  // vài kiểu gõ cụ thể của Bit
  const typed = await ev(`(()=>{const t=(q,txt)=>{const ch=CHANGS.find(c=>c.items.some(i=>i.q.includes(q)));const i=ch.items.findIndex(x=>x.q.includes(q));S.ch={};view={v:'item',id:ch.id,i};render();document.getElementById('fi').value=txt;answerFill();return chState(ch.id).cur.items[ch.items[i].id].e;};
    return JSON.stringify({a:t('Find the area of the whole shape','30cm²'),b:t('Find the area of the whole shape','30 cm2'),c:t('Find the area of the whole shape','30'),d:t('AND day in Sydney','00:30 on tuesday'),e:t('AND day in Sydney','00.30 Tuesday'),f:t('AND day in Sydney','00:30'),g:t('How long does Train A take','2 hours 10 minutes'),h:t('How long does Train A take','2h 10min'),i:t('How long does Train A take','2 hours'),j:t('Which two rectangles from A–F can you use to make shape a','b and c'),k:t('Which two rectangles from A–F can you use to make shape a','B and D')})})()`);
  const tt = JSON.parse(typed);
  ok('gõ kiểu Bit: 30cm² ✓, 30 cm2 ✓, "30" ✗, giờ+thứ ✓/✗, 2h 10min ✓, "2 hours" ✗, "b and c" ✓, "B and D" ✗', tt.a === 1 && tt.b === 1 && tt.c === 0 && tt.d === 1 && tt.e === 1 && tt.f === 0 && tt.g === 1 && tt.h === 1 && tt.i === 0 && tt.j === 1 && tt.k === 0, typed);
  // chạy trọn từng cổng (chế độ Ôn)
  await load(); await ev('localStorage.clear()'); await load(); await ev("S.mode='learn';save()");
  for (const cid of ['t1a', 't1b', 't2a', 't2b', 't2c', 't3']) {
    const info = await ev(`(()=>{const ch=chOf('${cid}');let nMC=0,nF=0,navLocked=0,g0=Object.values(S.gems).reduce((a,b)=>a+b,0);
      ch.items.forEach((it,i)=>{view={v:'item',id:ch.id,i};render();
        const nxt=[...document.querySelectorAll('.nav .btn')].pop(); if(nxt.disabled)navLocked++;
        if(it.k==='mc'){answerMC(i%2?it.c:(it.c+1)%it.o.length);nMC++;}
        else{document.getElementById('fi').value=i%2?it.accept[0]:'zzz';answerFill();nF++;}
        const nxt2=[...document.querySelectorAll('.nav .btn')].pop(); if(nxt2.disabled)navLocked++;
        const before=JSON.stringify(chState(ch.id).cur.items[it.id]); if(it.k==='mc')answerMC(it.c);
        if(JSON.stringify(chState(ch.id).cur.items[it.id])!==before) throw new Error('đổi đáp án sau khi đã trả lời '+it.id);
      });
      const t=totals(ch,chState(ch.id).cur), g1=Object.values(S.gems).reduce((a,b)=>a+b,0);
      return JSON.stringify({n:ch.items.length,nMC,nF,navLocked,done:t.done,e:t.e,s10:t.s10,gemsGained:g1-g0});})()`);
    const o = JSON.parse(info); out.push('cổng ' + cid + ' ' + info);
    ok('  ' + cid + ': Next không bao giờ khoá', o.navLocked === 0);
    ok('  ' + cid + ': làm đủ ' + o.n + ' câu; ngọc = số câu đúng (' + o.e + ')', o.done === o.n && o.gemsGained === o.e);
    await ev(`view={v:'ch',id:'${cid}'};render(true);finishAttempt('${cid}');finishAttempt('${cid}')`);
    ok('  ' + cid + ': lượt mới trống sau chốt', await ev(`Object.keys(chState('${cid}').cur.items).length===0`));
    ok('  ' + cid + ': màn kết quả hiện, có "Sao chép"', await ev(`view.v==='res' && document.body.innerText.includes('Sao chép kết quả')`));
  }
  await ev(`view={v:'ch',id:'t1a'};render();finishAttempt('t1a');finishAttempt('t1a')`);
  ok('lịch sử t1a có 2 lượt (không ghi đè)', (await ev(`chState('t1a').hist.length`)) === 2);
  const txt = await ev(`attemptText(chOf('t1b'),chState('t1b').hist[0])`);
  ok('bản sao chép nêu câu sai kèm đáp án', /SAI — đáp án/.test(txt), txt.split(String.fromCharCode(10)).slice(0, 3).join(' | '));
  await load();
  ok('reload giữ lịch sử + ngọc', await ev(`chState('t1a').hist.length===2 && Object.keys(S.gems).length>0`));
  // đồng hồ
  await ev(`S.ch={};S.timer=true;view={v:'item',id:'t1a',i:0};render(true)`);
  ok('đồng hồ: 08:00 ở câu đầu t1a', /08:00/.test(await ev(`document.getElementById('clk').innerText`)));
  await ev(`tickTimer();tickTimer();tickTimer()`);
  ok('đồng hồ: sau 3 giây còn 07:57', /07:57/.test(await ev(`document.getElementById('clk').innerText`)));
  await ev(`S.timer=false;render()`); ok('tắt "Tính giờ": không còn đồng hồ', await ev(`!document.getElementById('clk')`));
  // chế độ THI
  await ev(`S.mode='exam';S.timer=true;S.ch={};S.gems={};save();view={v:'item',id:'t1a',i:0};render(true)`);
  const info2 = JSON.parse(await ev(`(()=>{const ch=chOf('t1a');let want=0,fb=false;
    ch.items.forEach((it,i)=>{view={v:'item',id:'t1a',i};render();const good=i%3!==0;
      if(it.k==='mc'){answerMC(good?it.c:(it.c+1)%it.o.length);}else{document.getElementById('fi').value=good?it.accept[0]:'zzz';answerFill();}
      if(good)want++; if(document.body.innerText.includes('Đúng rồi')||document.body.innerText.includes('Chưa đúng'))fb=true;});
    const t=totals(ch,chState('t1a').cur);return JSON.stringify({want,fb,done:t.done,e:t.e,n:t.n,gems:Object.values(S.gems).reduce((a,b)=>a+b,0)});})()`));
  ok('thi: không hiện đúng/sai giữa chừng; chưa chấm (điểm 0, ngọc 0); đã làm đủ ' + info2.n, !info2.fb && info2.e === 0 && info2.gems === 0 && info2.done === info2.n, JSON.stringify(info2));
  await ev(`finishAttempt('t1a');finishAttempt('t1a')`);
  const hh2 = JSON.parse(await ev(`JSON.stringify(chState('t1a').hist.at(-1))`));
  ok('nộp bài: điểm = số câu đúng (' + info2.want + ')', hh2.e === info2.want, JSON.stringify({ e: hh2.e }));
  ok('nộp bài: ngọc = số câu đúng', (await ev(`Object.values(S.gems).reduce((a,b)=>a+b,0)`)) === hh2.e);
  ok('kết quả có mục "Chấm từng câu" đủ ' + info2.n + ' câu', (await ev(`document.querySelectorAll('details.rv').length`)) === info2.n);
  // ảnh chụp các câu có hình (kiểm bằng mắt)
  await ev(`S.mode='learn';S.timer=false;S.ch={};save()`);
  const look = async (cid, pid, name) => { await ev(`(()=>{const ch=chOf('${cid}');const i=ch.items.findIndex(x=>x.pid==='${pid}'||x.id==='${pid}');view={v:'item',id:'${cid}',i};render(true)})()`); await sleep(150); await shot(name + '.png'); ok('không tràn ngang: ' + name, await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`)); };
  await look('t1a', 'T1-Q1a-1', 'q1a-table'); await look('t1a', 'T1-Q2a', 'q2-L'); await look('t1a', 'T1-Q4a', 'q4a-shapes'); await look('t1a', 'T1-Q4b', 'q4b-shapes');
  await look('t1a', 'T1-Q3b-iii', 'q3b-tz'); await look('t2a', 'T2-Q1a', 't2-q1-quads'); await look('t2a', 'T2-Q3pa', 't2-q3-grid4'); await look('t2a', 'T2-Q5a', 't2-q5-circle');
  await look('t2b', 'T2-Q8a', 't2-q8-circles'); await look('t2b', 'T2-Q9a', 't2-q9-rot'); await look('t1b', 't1b-7', 'l-shape'); await look('t3', 't3-2', 'notch'); await look('t3', 't3-4', 'circle-in-square'); await look('t2c', 't2c-16', 'hexagon');
  await ev(`view={v:'ch',id:'t2b'};render(true)`); await shot('ch-list.png');
  ok('nhạc: track quest', (await ev(`Snd.track`)) === 'quest');
  await ev(`Snd.toggleMusic()`); await sleep(2000); ok('nhạc: chạy 2s không lỗi', await ev(`Snd.musicOn`)); await ev(`Snd.toggleMusic()`);
  ok('mọi câu hiển thị không lỗi JS', logs.filter(l => /EXC/.test(l)).length === 0, logs.join(' | '));
  console.log(out.join('\n')); console.log('logs:', logs.length ? logs.join('\n') : 'none');
  ws.close(); p.kill(); process.exit(out.some(l => l.startsWith('FAIL')) ? 1 : 0);
})().catch(e => { console.error('ERR', e); p.kill(); process.exit(2); });
