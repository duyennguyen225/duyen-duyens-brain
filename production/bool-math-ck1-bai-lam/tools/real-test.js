// Chạy: node tools/real-test.js [rộng px] — headless Chrome chạy trọn luồng game (không cần puppeteer).
// Gom index.html + data-math-w5-8.js + ../bool-game-kit.css + ../bit-game-kit.js vào thư mục tạm (đúng cách Artifact phục vụ). Kiểm:
//  home (2 chặng, 5 Châu Ngọc, không tràn ngang), mọi câu fill (đúng / HOA+dấu chấm / sai), mọi câu mc, Next không khoá, ngọc chỉ khi đúng,
//  thiếu đơn vị = sai, chốt lượt + lịch sử không ghi đè, reload giữ dữ liệu, checklist thiết kế (kit CSS, glow, nhạc, nút sao chép), không lỗi JS.
const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path'); const os = require('os');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'boolbl-')); const here = path.resolve(__dirname, '..');
['index.html', 'data-math-ck1-bl.js'].forEach(f => fs.copyFileSync(path.join(here, f), path.join(tmp, f)));
fs.readdirSync(path.join(here, 'print')).filter(f => /\.pdf$/.test(f)).forEach(f => fs.copyFileSync(path.join(here, 'print', f), path.join(tmp, f)));
fs.copyFileSync(path.join(here, '..', 'bit-game-kit.js'), path.join(tmp, 'bit-game-kit.js')); fs.copyFileSync(path.join(here, '..', 'bool-game-kit.css'), path.join(tmp, 'bool-game-kit.css'));
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(p => fs.existsSync(p));
const url = 'file:///' + path.join(tmp, 'index.html').replace(/\\/g, '/'); const port = 9362, W = +(process.argv[2] || 400);
const p = spawn(chrome, ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + path.join(tmp, 'prof'), `--window-size=${W},900`, '--no-first-run', '--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const PRINTS_N = t => t.split(' | ').filter(x => /:application\/pdf$/.test(x) && +x.split(':')[1] > 5000).length;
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
  ok('home: 8 chặng', (await ev(`document.querySelectorAll('.mgate').length`)) === 10);
  ok('home: có bảng lỗi thật + chữ LEVEL UP ở chặng 7, 8', (await ev(`document.body.innerText.includes('LEVEL UP 1')&&document.body.innerText.includes('LEVEL UP 2')&&document.body.innerText.includes('cô chấm')`)));
  ok('home: 5 Châu Ngọc', (await ev(`document.querySelectorAll('.mgem').length`)) === 5);
  ok('không tràn ngang (home)', await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`));
  await shot('boolbl-home.png');
  const src = fs.readFileSync(path.join(here, 'index.html'), 'utf8');
  ok('thiết kế: nhúng bool-game-kit.css + dùng --pink/--lilac/--gold + glow box-shadow nhiều lớp + gradient nền', /bool-game-kit\.css/.test(src) && /var\(--pink/.test(src) && /var\(--lilac/.test(src) && /box-shadow:0 0 \d+px/.test(src) && /linear-gradient/.test(src));
  ok('thiết kế: nhạc (setTrack quest) + hiệu ứng + pháo hoa + nút Sao chép kết quả + lịch sử lượt', /setTrack\("quest"\)/.test(src) && /toggleMusic/.test(src) && /toggleSfx/.test(src) && /makeBurst/.test(src) && /copyAttempt/.test(src) && /c\.hist\.push/.test(src));
  const fillRes = await ev(`(()=>{const bad=[];CHANGS.forEach(ch=>ch.items.forEach((it,i)=>{if(it.k!=='fill')return;
    const tryIt=(txt)=>{S.ch={};S.gems={};view={v:'item',id:ch.id,i};render();document.getElementById('fi').value=txt;answerFill();return chState(ch.id).cur.items[it.id].e;};
    it.accept.forEach(a=>{if(tryIt(a)!==1)bad.push(it.id+' accept '+a);});
    if(tryIt('  '+it.accept[0].toUpperCase()+'.  ')!==1)bad.push(it.id+' HOA+chấm');
    if(tryIt('zzz qqq')!==0)bad.push(it.id+' sai-phải-sai');
    if(it.sep&&tryIt(it.accept[0].replace(/[^A-Z]/g,''))!==0)bad.push(it.id+' viết liền vẫn đúng');
    if(it.unit){const bare=String(it.accept[0]).replace(/[^0-9$]*(?=$)/,'');const m=/^(US\\$|\\$)?\\d+/.exec(it.accept[0]);if(m&&!/US\\$|\\$/.test(it.accept[0])){if(tryIt(m[0])!==0)bad.push(it.id+' thiếu đơn vị vẫn đúng: '+m[0]);}}
  }));return bad.join('; ')||'ok'})()`);
  ok('fill: mọi accept đúng / HOA+chấm / sai / thiếu đơn vị = sai', fillRes === 'ok', fillRes);
  await load(); await ev('localStorage.clear()'); await load();
  for (const cid of ['e1a', 'e1b', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8']) {
    const info = await ev(`(()=>{const ch=chOf('${cid}');let nMC=0,nF=0,navLocked=0,g0=Object.values(S.gems).reduce((a,b)=>a+b,0);
      ch.items.forEach((it,i)=>{view={v:'item',id:ch.id,i};render();
        const nxt=[...document.querySelectorAll('.mnav .btn')].pop(); if(nxt.disabled)navLocked++;
        if(it.k==='mc'){answerMC(i%2?it.c:(it.c+1)%it.o.length);nMC++;}
        else{document.getElementById('fi').value=i%2?it.accept[0]:'zzz';answerFill();nF++;}
        const nxt2=[...document.querySelectorAll('.mnav .btn')].pop(); if(nxt2.disabled)navLocked++;
      });
      const t=totals(ch,chState(ch.id).cur), g1=Object.values(S.gems).reduce((a,b)=>a+b,0);
      return JSON.stringify({nMC,nF,navLocked,done:t.done,n:t.n,e:t.e,s10:t.s10,gemsGained:g1-g0});})()`);
    const o = JSON.parse(info); out.push('chặng ' + cid + ' ' + info);
    ok(cid + ': Next không khoá, ghi đủ câu, ngọc = số câu đúng', o.navLocked === 0 && o.done === o.n && o.gemsGained === o.e);
  }
  // sửa lại đáp án từng câu: sai → đúng nhận ngọc; đúng → sai thu hồi ngọc; xem đáp án → không tính điểm
  await load(); await ev('localStorage.clear()'); await load();
  const ed = await ev(`(()=>{const o={};const ch=chOf('c1');const i=ch.items.findIndex(x=>x.k==='mc');const it=ch.items[i];const g=()=>Object.values(S.gems).reduce((a,b)=>a+b,0);
    view={v:'item',id:'c1',i};render();const wrong=(it.c+1)%it.o.length;
    answerMC(wrong);o.s1=chState('c1').cur.items[it.id].e;o.noAnsLeak=!document.querySelector('.mexpl').textContent.includes(it.why);o.optsClickable=![...document.querySelectorAll('.mopt')].some(b=>b.disabled);
    answerMC(it.c);o.s2=chState('c1').cur.items[it.id].e;o.g2=g();
    answerMC(wrong);o.s3=chState('c1').cur.items[it.id].e;o.g3=g();
    peekAns();answerMC(it.c);o.s4=chState('c1').cur.items[it.id].e;o.g4=g();
    const fi=ch.items.findIndex(x=>x.k==='fill');const f=ch.items[fi];view={v:'item',id:'c1',i:fi};render();
    document.getElementById('fi').value='zzz';answerFill();o.f1=chState('c1').cur.items[f.id].e;o.inputOn=!document.getElementById('fi').disabled;
    document.getElementById('fi').value=f.accept[0];answerFill();o.f2=chState('c1').cur.items[f.id].e;return JSON.stringify(o)})()`);
  out.push('sửa đáp án ' + ed); const E = JSON.parse(ed);
  ok('sửa lại đáp án từng câu (mc + fill), ngọc theo kết quả mới nhất, xem đáp án = không điểm, không lộ lời giải khi sai', E.s1 === 0 && E.noAnsLeak && E.optsClickable && E.s2 === 1 && E.g2 === 1 && E.s3 === 0 && E.g3 === 0 && E.s4 === 0 && E.g4 === 0 && E.f1 === 0 && E.inputOn && E.f2 === 1);
  // chốt lượt + lịch sử không ghi đè + reload
  await ev(`(()=>{view={v:'ch',id:'c1'};render();finishAttempt('c1');finishAttempt('c1');})()`);
  const h1 = await ev(`chState('c1').hist.length`);
  await ev(`(()=>{const fi0=chOf('c1').items.findIndex(x=>x.k==='fill');view={v:'item',id:'c1',i:fi0};render();document.getElementById('fi').value=chOf('c1').items[fi0].accept[0];answerFill();view={v:'ch',id:'c1'};render();finishAttempt('c1');finishAttempt('c1');})()`);
  ok('chốt lượt: lịch sử cộng dồn không ghi đè', h1 === 1 && (await ev(`chState('c1').hist.length`)) === 2);
  await shot('boolbl-result.png');
  await load();
  ok('reload giữ lịch sử + ngọc', (await ev(`chState('c1').hist.length`)) === 2 && (await ev(`Object.values(S.gems).reduce((a,b)=>a+b,0)`)) > 0);
  // giao diện: câu có hình / lịch / đơn vị
  const find = async (cond) => ev(`(()=>{for(const ch of CHANGS){const i=ch.items.findIndex(it=>${cond});if(i>=0)return [ch.id,i];}return null})()`);
  const goI = async ([c, i]) => { await ev(`go('item','${c}',${i})`); await sleep(250); };
  const noX = async n => ok('không tràn ngang (' + n + ')', await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`));
  const byRef = (ref, sub) => `(it.ref==='${ref}'&&it.q.includes('${sub}'))`;
  const SH = [['flower', byRef('Đề 7 · câu 5', 'cây hoa')], ['hex', byRef('Đề 7 · câu 7', 'hình tứ giác')], ['snail', byRef('Đề 7 · câu 10', 'đều là đường gấp khúc')], ['ant', byRef('Đề 8 · câu 9a', 'NGẮN NHẤT')], ['clocks', byRef('Đề 8 · câu 8', 'bắt đầu')], ['clubs', byRef('Đề 10 · câu 11', 'Khối Hai')], ['stairs', byRef('Đề 10 · câu 12b', 'Bạn Hải')], ['chain', byRef('Phiếu lẻ A · câu 8', '43')], ['donuts', byRef('Phiếu lẻ B · câu 11', 'nhiều bánh nhất')], ['lu-ladder', byRef('Level Up 1 · bài 1', 'tam giác ABC')], ['lu-insects', byRef('Level Up 1 · bài 4', 'loại côn trùng')], ['lu-buy', byRef('Level Up 2 · bài 1', 'que kem')]];
  for (const [nm, cond] of SH) { const f = await find(cond); ok('có câu mẫu ' + nm, !!f); if (f) { await goI(f); await shot('boolbl-' + nm + '.png'); await noX(nm); } }
  await ev(`go('home')`); await sleep(250); await shot('boolbl-home2.png'); await noX('home');
  ok('home: có 7 nút tải PDF', (await ev(`document.querySelectorAll('button[onclick^="dlPrint"]').length`)) === 7);
  const pdfs = await ev(`(async()=>{const o=[];for(const p of PRINTS){try{const r=await fetch(p.file);const b=await r.blob();o.push(p.file+':'+b.size+':'+b.type)}catch(e){o.push(p.file+':LỖI')}}return o.join(' | ')})()`);
  ok('mỗi nút PDF tải được file (fetch) và là PDF', !/LỖI/.test(pdfs) && PRINTS_N(pdfs) === 7, pdfs);
  ok('nút PDF bấm không lỗi JS (không có runtime downloads → báo lấy bản Drive)', await ev(`(async()=>{try{await dlPrint('d7');return true}catch(e){return false}})()`));
  ok('không lỗi JS', logs.length === 0, logs.join(' | '));
  console.log(out.join('\n')); ws.close(); p.kill(); process.exit(out.some(l => l.startsWith('FAIL')) ? 1 : 0);
})().catch(e => { console.error(e); p.kill(); process.exit(2); });
