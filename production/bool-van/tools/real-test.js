// Chạy: node tools/real-test.js <data-xxx.js> [rộng px] — headless Chrome chạy trọn luồng game Tiếng Việt (không cần puppeteer).
// Gom index.html (thay @@TITLE@@) + data-xxx.js (→ data.js) + van-visuals.js + ../bool-game-kit.css + ../bit-game-kit.js vào thư mục tạm (đúng cách Artifact phục vụ). Kiểm:
//  home (số chặng, 5 Châu Ngọc, không tràn ngang), mọi câu fill (mọi accept đúng / HOA+dấu chấm / sai), mọi câu mc (đúng/sai, Next không khoá, không đổi đáp án sau khi trả lời),
//  câu viết (nhập bước → ghép → tích tiêu chí → chốt; ngọc chỉ khi ≥60%), ngọc = số câu đúng, chốt lượt + lịch sử không ghi đè, reload giữ dữ liệu,
//  thiết kế (kit CSS, glow, nhạc, nút sao chép), không tràn ngang ở câu có đoạn đọc/hình/viết, không lỗi JS.
const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path'); const os = require('os');
const dataFile = process.argv[2] || 'data-tuan67.js'; const W = +(process.argv[3] || 400);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'boolvan-')); const here = path.resolve(__dirname, '..'); const prod = path.resolve(here, '..');
const title = (fs.readFileSync(path.join(here, dataFile), 'utf8').match(/title:\s*"([^"]+)"/) || [])[1] || 'Game';
fs.writeFileSync(path.join(tmp, 'index.html'), fs.readFileSync(path.join(here, 'index.html'), 'utf8').replace('@@TITLE@@', title));
fs.copyFileSync(path.join(here, dataFile), path.join(tmp, 'data.js')); ['van-visuals.js', 'van-core.js'].forEach(f => fs.copyFileSync(path.join(here, f), path.join(tmp, f)));
fs.copyFileSync(path.join(prod, 'bit-game-kit.js'), path.join(tmp, 'bit-game-kit.js')); fs.copyFileSync(path.join(prod, 'bool-game-kit.css'), path.join(tmp, 'bool-game-kit.css'));
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(p => fs.existsSync(p));
const url = 'file:///' + path.join(tmp, 'index.html').replace(/\\/g, '/'); const port = 9371 + Math.floor(Math.random() * 40);
const p = spawn(chrome, ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + path.join(tmp, 'prof'), `--window-size=${W},900`, '--no-first-run', '--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  let tabs; for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch (e) {} await sleep(300); }
  const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const pend = {}, logs = [];
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } else if (d.method === 'Runtime.exceptionThrown') logs.push('EXC ' + JSON.stringify(d.params.exceptionDetails.exception && d.params.exceptionDetails.exception.description || d.params.exceptionDetails.text)); else if (d.method === 'Log.entryAdded' && !/AudioContext|fonts.googleapis|ERR_INTERNET|net::/.test(d.params.entry.text)) logs.push('log ' + d.params.entry.text); };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async e => { const r = await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(e.slice(0, 160) + ' ' + JSON.stringify(r.result.exceptionDetails.exception && r.result.exceptionDetails.exception.description)); return r.result.result.value; };
  const shot = async n => { const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(os.tmpdir(), n), Buffer.from(r.result.data, 'base64')); console.log('shot', path.join(os.tmpdir(), n)); };
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
  const load = async () => { await send('Page.navigate', { url }); await sleep(900); };
  await load(); await ev('localStorage.clear()'); await load();
  const out = []; const ok = (name, cond, extra) => out.push((cond ? 'OK   ' : 'FAIL ') + name + (extra ? ' — ' + extra : ''));
  const nCh = await ev('CHANGS.length'); const tag = dataFile.replace(/\W/g, '');
  ok('home: ' + nCh + ' chặng', (await ev(`document.querySelectorAll('.mgate').length`)) === nCh);
  ok('home: 5 Châu Ngọc', (await ev(`document.querySelectorAll('.mgem').length`)) === 5);
  ok('tên game hiện ở tiêu đề', (await ev(`document.querySelector('.mtitle').textContent`)) === title && (await ev('document.title')) === title);
  ok('không tràn ngang (home)', await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`));
  await shot(tag + '-home.png');
  const src = fs.readFileSync(path.join(here, 'index.html'), 'utf8');
  ok('thiết kế: nhúng bool-game-kit.css + dùng --pink/--lilac/--gold + glow box-shadow nhiều lớp + gradient nền', /bool-game-kit\.css/.test(src) && /var\(--pink/.test(src) && /var\(--lilac/.test(src) && /box-shadow:0 0 \d+px/.test(src) && /linear-gradient/.test(src));
  ok('thiết kế: nhạc (setTrack quest) + hiệu ứng + pháo hoa + nút Sao chép kết quả + lịch sử lượt', /setTrack\("quest"\)/.test(src) && /toggleMusic/.test(src) && /toggleSfx/.test(src) && /makeBurst/.test(src) && /copyAttempt/.test(src) && /c\.hist\.push/.test(src));
  const fillRes = await ev(`(()=>{const bad=[];CHANGS.forEach(ch=>ch.items.forEach((it,i)=>{if(it.k!=='fill')return;
    const tryIt=(txt)=>{S.ch={};S.gems={};view={v:'item',id:ch.id,i};render();document.getElementById('fi').value=txt;answerFill();return chState(ch.id).cur.items[it.id].e;};
    it.accept.forEach(a=>{if(tryIt(a)!==1)bad.push(it.id+' accept '+a);});
    if(tryIt('  '+it.accept[0].toUpperCase()+'.  ')!==1)bad.push(it.id+' HOA+chấm');
    if(tryIt('zzz qqq')!==0)bad.push(it.id+' sai-phải-sai');
  }));return bad.join('; ')||'ok'})()`);
  ok('fill: mọi accept đúng / HOA+chấm / sai', fillRes === 'ok', fillRes);
  const writeRes = await ev(`(()=>{const bad=[];CHANGS.forEach(ch=>ch.items.forEach((it,i)=>{if(it.k!=='write')return;
    S.ch={};S.gems={};view={v:'item',id:ch.id,i};render();
    if(document.querySelectorAll('textarea').length!==it.steps.length)bad.push(it.id+' số ô viết');
    wmerge(); if(chState(ch.id).cur.items[it.id].stage)bad.push(it.id+' ghép khi chưa viết');
    it.steps.forEach((s,k)=>wsave(k,s.ex)); wmerge(); render();
    if(document.querySelectorAll('input[type=checkbox]').length!==it.checks.length)bad.push(it.id+' số tiêu chí');
    it.checks.forEach((c,j)=>wtick(j,true)); wfinish(); const r=chState(ch.id).cur.items[it.id];
    if(!(r.done&&r.e===1&&r.gem==='sangtao'&&r.text.length>20))bad.push(it.id+' chốt đủ tiêu chí '+JSON.stringify([r.done,r.e,r.gem]));
    S.ch={};S.gems={};view={v:'item',id:ch.id,i};render();it.steps.forEach((s,k)=>wsave(k,s.ex));wmerge();wtick(0,true);wfinish();const r2=chState(ch.id).cur.items[it.id];
    if(r2.gem)bad.push(it.id+' ngọc khi mới 1 tiêu chí');
  }));return bad.join('; ')||'ok'})()`);
  ok('write: nhập → ghép → tích → chốt; ngọc chỉ khi ≥60%', writeRes === 'ok', writeRes);
  await load(); await ev('localStorage.clear()'); await load();
  const ids = await ev('CHANGS.map(c=>c.id)');
  for (const cid of ids) {
    const info = await ev(`(()=>{const ch=chOf('${cid}');let nMC=0,nF=0,nW=0,navLocked=0,g0=Object.values(S.gems).reduce((a,b)=>a+b,0);
      ch.items.forEach((it,i)=>{view={v:'item',id:ch.id,i};render();
        const nxt=[...document.querySelectorAll('.mnav .btn')].pop(); if(nxt.disabled)navLocked++;
        if(it.k==='mc'){answerMC(i%2?it.c:(it.c+1)%it.o.length);nMC++;}
        else if(it.k==='write'){it.steps.forEach((s,k)=>wsave(k,s.ex));wmerge();it.checks.forEach((c,j)=>wtick(j,true));wfinish();nW++;}
        else{document.getElementById('fi').value=i%2?it.accept[0]:'zzz';answerFill();nF++;}
        const nxt2=[...document.querySelectorAll('.mnav .btn')].pop(); if(nxt2.disabled)navLocked++;
        const before=JSON.stringify(chState(ch.id).cur.items[it.id]); if(it.k==='mc')answerMC(it.c);
        if(JSON.stringify(chState(ch.id).cur.items[it.id])!==before) throw new Error('đổi đáp án sau khi đã trả lời '+it.id);
      });
      const t=totals(ch,chState(ch.id).cur), g1=Object.values(S.gems).reduce((a,b)=>a+b,0);
      return JSON.stringify({nMC,nF,nW,navLocked,done:t.done,n:t.n,e:t.e,s10:t.s10,gemsGained:g1-g0});})()`);
    const o = JSON.parse(info); out.push('chặng ' + cid + ' ' + info);
    ok(cid + ': Next không khoá, ghi đủ câu, ngọc = số câu đúng', o.navLocked === 0 && o.done === o.n && o.gemsGained === o.e, 'gems ' + o.gemsGained + ' e ' + o.e);
  }
  const c1 = ids[0];
  await ev(`(()=>{view={v:'ch',id:'${c1}'};render();finishAttempt('${c1}');finishAttempt('${c1}');})()`);
  const h1 = await ev(`chState('${c1}').hist.length`);
  await ev(`(()=>{view={v:'item',id:'${c1}',i:0};render();const it=chOf('${c1}').items[0];if(it.k==='fill'){document.getElementById('fi').value=it.accept[0];answerFill();}else answerMC(it.c);view={v:'ch',id:'${c1}'};render();finishAttempt('${c1}');finishAttempt('${c1}');})()`);
  ok('chốt lượt: lịch sử cộng dồn không ghi đè', h1 === 1 && (await ev(`chState('${c1}').hist.length`)) === 2);
  await shot(tag + '-result.png');
  await load();
  ok('reload giữ lịch sử + ngọc', (await ev(`chState('${c1}').hist.length`)) === 2 && (await ev(`Object.values(S.gems).reduce((a,b)=>a+b,0)`)) > 0);
  const find = async (cond) => ev(`(()=>{for(const ch of CHANGS){const i=ch.items.findIndex(it=>${cond});if(i>=0)return [ch.id,i];}return null})()`);
  const goI = async ([c, i]) => { await ev(`go('item','${c}',${i})`); await sleep(250); };
  await goI(await find('it.ctx&&it.ctx.length>200')); await shot(tag + '-reading.png');
  ok('không tràn ngang (câu có đoạn đọc)', await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`));
  await goI(await find('it.svg&&it.k==="mc"')); await shot(tag + '-figure.png');
  ok('không tràn ngang (câu có hình)', await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`));
  await goI(await find('it.k==="write"')); await shot(tag + '-write.png');
  ok('không tràn ngang (câu viết)', await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`));
  await ev(`go('ch','${ids.find(i => true)}')`); await sleep(200);
  const tIdx = await ev(`CHANGS.findIndex(c=>c.teach)`); if (tIdx >= 0) { await ev(`go('ch',CHANGS[${tIdx}].id)`); await sleep(250); await shot(tag + '-teach.png'); ok('không tràn ngang (chặng có hướng dẫn)', await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`)); }
  ok('không lỗi JS', logs.length === 0, logs.join(' | '));
  console.log(out.join('\n')); ws.close(); p.kill(); process.exit(out.some(l => l.startsWith('FAIL')) ? 1 : 0);
})().catch(e => { console.error(e); p.kill(); process.exit(2); });
