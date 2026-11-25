// Chạy: node tools/real-test.js <w9|booklet|reviewer> [rộng px]  — headless Chrome chạy trọn luồng game ÔN CHẮC.
// Gom games/<id>/{index.html,common-data.js,data.js} + ../bit-game-kit.js vào thư mục tạm (đúng cách Artifact phục vụ), rồi kiểm:
//  home · mọi câu mc đúng/sai · mọi câu gõ (đúng, HOA+dấu chấm, sai) · Next không khoá · ngọc chỉ khi đúng
//  Chế độ Thi: không lộ đúng/sai, nộp bài chấm cả chặng · ÔN CHẮC: ≥80% = Đã thông; <80% = Cần vá; Vòng Vá đúng hết = Đã thông; hẹn 2 ngày → ⭐ Vững
//  Boss · thẻ ôn nhanh · không tràn ngang · không lỗi JS · reload giữ dữ liệu.
const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path'); const os = require('os');
const gid = process.argv[2] || 'w9', W = +(process.argv[3] || 400);
const here = path.resolve(__dirname, '..'), gdir = path.join(here, 'games', gid);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mast-' + gid + '-'));
['index.html', 'common-data.js', 'data.js'].forEach(f => fs.copyFileSync(path.join(gdir, f), path.join(tmp, f)));
fs.copyFileSync(path.join(here, '..', 'bit-game-kit.js'), path.join(tmp, 'bit-game-kit.js'));
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const url = 'file:///' + path.join(tmp, 'index.html').replace(/\\/g, '/');
const port = 9380 + Math.floor(Math.random() * 100);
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
  const ev = async e => { const r = await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(e.slice(0, 200) + ' ' + JSON.stringify(r.result.exceptionDetails.exception && r.result.exceptionDetails.exception.description || r.result.exceptionDetails.text)); return r.result.result.value; };
  const shot = async n => { await sleep(3200); const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(os.tmpdir(), n), Buffer.from(r.result.data, 'base64')); console.log('shot', path.join(os.tmpdir(), n)); };
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
  const load = async () => { await send('Page.navigate', { url }); await sleep(900); };
  const out = []; const ok = (name, cond, extra) => { out.push((cond ? 'OK   ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
  await load(); await ev('localStorage.clear()'); await load();
  const nCh = await ev('CHANGS.length');
  ok('home: ' + nCh + ' cổng', (await ev(`document.querySelectorAll('.gate').length`)) === nCh);
  ok('home: 5 Châu Ngọc', (await ev(`document.querySelectorAll('.gem').length`)) === 5);
  ok('home: có chặng "NÊN LÀM TIẾP" + tóm tắt đã thông', (await ev(`document.querySelectorAll('.nxt').length`)) === 1 && await ev(`document.body.innerText.includes('chặng đã thông')`));
  ok('không tràn ngang (home)', await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`));
  ok('không có đồng hồ khi chặng không có giờ', (await ev(`document.querySelectorAll('.clk').length`)) === 0 && !(await ev(`document.body.innerText.includes('Tính giờ')`)));
  await shot(gid + '-home.png');
  const src = fs.readFileSync(path.join(gdir, 'index.html'), 'utf8');
  ok('thiết kế: glowShadow + btnLedge + spaceGlowBg + setTrack(quest) + makeBurst', /K\.glowShadow/.test(src) && /K\.btnLedge/.test(src) && /K\.spaceGlowBg/.test(src) && /setTrack\("quest"\)/.test(src) && /makeBurst/.test(src));
  ok('thiết kế: Sao chép kết quả + lịch sử lượt', /copyAttempt/.test(src) && /c\.hist\.push/.test(src));
  // Chế độ Ôn: mọi câu
  await ev("S.mode='learn';save()");
  const fillRes = await ev(`(()=>{const bad=[];CHANGS.forEach(ch=>ch.items.forEach((it,i)=>{if(it.k!=='fill')return;
    const tryIt=(txt)=>{S.ch={};S.gems={};view={v:'item',id:ch.id,i};render();document.getElementById('fi').value=txt;answerFill();return chState(ch.id).cur.items[it.id].e;};
    if(tryIt(it.accept[0])!==1)bad.push(it.id+' đúng');
    if(tryIt('  '+it.accept[0].toUpperCase()+'.  ')!==1)bad.push(it.id+' HOA+chấm');
    if(tryIt('zzz qqq')!==0)bad.push(it.id+' sai-phải-sai');
  }));return bad.join('; ')||'ok'})()`);
  ok('fill: đúng / HOA+dấu chấm / sai — mọi câu', fillRes === 'ok', fillRes);
  const mcRes = await ev(`(()=>{const bad=[];CHANGS.forEach(ch=>ch.items.forEach((it,i)=>{if(it.k!=='mc')return;
    for(let o=0;o<it.o.length;o++){S.ch={};S.gems={};view={v:'item',id:ch.id,i};render();answerMC(o);const r=chState(ch.id).cur.items[it.id];if(r.e!==(o===it.c?1:0))bad.push(it.id+' opt'+o);}
  }));return bad.join('; ')||'ok'})()`);
  ok('mc: chọn đúng = 1, mọi phương án sai = 0 — mọi câu', mcRes === 'ok', mcRes);
  const nav = await ev(`(()=>{let locked=0,n=0;CHANGS.forEach(ch=>ch.items.forEach((it,i)=>{S.ch={};view={v:'item',id:ch.id,i};render();n++;const b=[...document.querySelectorAll('.nav .btn')].pop();if(b.disabled)locked++;}));return JSON.stringify({locked,n})})()`);
  ok('Next không bao giờ khoá (mọi câu)', JSON.parse(nav).locked === 0, nav);
  // hình
  const svgCount = await ev(`(()=>{let n=0,bad=0;CHANGS.forEach(ch=>ch.items.forEach((it,i)=>{if(!it.svg)return;S.ch={};view={v:'item',id:ch.id,i};render();n++;const f=document.querySelector('.fig');if(!f||f.getBoundingClientRect().width<20)bad++;if(document.documentElement.scrollWidth>document.documentElement.clientWidth)bad++;}));return JSON.stringify({n,bad})})()`);
  ok('mọi câu có hình hiển thị đủ, không tràn ngang', JSON.parse(svgCount).bad === 0, svgCount);
  // === ÔN CHẮC trên chặng đầu tiên ===
  await ev("S.ch={};S.gems={};S.mode='exam';save();go('home')");
  const c0 = await ev('CHANGS[0].id');
  await ev(`go('ch','${c0}')`);
  ok('chặng: có thẻ ôn nhanh (mở sẵn lần đầu)', await ev(`!!document.querySelector('details.recap[open]')`));
  await shot(gid + '-chang.png');
  // thi: trả lời đúng hết trừ 1/4 số câu
  const r1 = JSON.parse(await ev(`(()=>{const ch=chOf('${c0}');let want=0;ch.items.forEach((it,i)=>{view={v:'item',id:ch.id,i};render();const good=i%5!==0;if(it.k==='mc'){answerMC(good?it.c:(it.c+1)%it.o.length);}else{document.getElementById('fi').value=good?it.accept[0]:'zzz';answerFill();}if(good)want++;});
    const t=totals(ch,chState(ch.id).cur);return JSON.stringify({want,e:t.e,done:t.done,n:t.n,fb:document.body.innerText.includes('Đúng rồi')})})()`));
  ok('thi: chưa chấm trước khi nộp (điểm 0), đã làm đủ', r1.e === 0 && r1.done === r1.n && r1.fb === false, JSON.stringify(r1));
  await ev(`go('ch','${c0}');finishAttempt('${c0}');finishAttempt('${c0}')`);
  const h1 = JSON.parse(await ev(`JSON.stringify(chState('${c0}').hist.at(-1))`));
  ok('nộp: điểm = số câu đúng (' + r1.want + ')', h1.e === r1.want, JSON.stringify({ e: h1.e }));
  const st1 = await ev(`statusOf(chOf('${c0}')).k`);
  const want1 = h1.s10 >= 8 ? 'ok' : 'fix';
  ok('trạng thái sau lượt 1 (' + h1.s10 + '/10) = ' + want1, st1 === want1, st1);
  ok('kết quả có thông báo trạng thái + nút Vòng Vá', await ev(`document.body.innerText.includes('Vòng Vá')`));
  // Vòng vá
  const nWrong = await ev(`wrongOf(chOf('${c0}')).length`);
  ok('sổ lỗi = số câu sai (' + (h1.max - h1.e) + ')', nWrong === h1.max - h1.e, 'wrongOf=' + nWrong);
  await ev(`startFix(['${c0}'])`);
  ok('Vòng Vá: mở chặng ~fix với đúng số câu sai', (await ev(`chOf('${c0}~fix').items.length`)) === nWrong);
  const fx = JSON.parse(await ev(`(()=>{const ch=chOf('${c0}~fix');let fb=false;ch.items.forEach((it,i)=>{view={v:'item',id:ch.id,i};render();if(it.k==='mc')answerMC(it.c);else{document.getElementById('fi').value=it.accept[0];answerFill();}if(i===0)fb=document.body.innerText.includes('Đúng rồi');});return JSON.stringify({fb,locked:!!document.querySelector('.nav .btn[disabled]:last-child')})})()`));
  ok('Vòng Vá: chấm NGAY (không chờ nộp), luôn chế độ ôn', fx.fb === true);
  await ev(`go('ch','${c0}~fix');finishAttempt('${c0}~fix');finishAttempt('${c0}~fix')`);
  ok('Vòng Vá đúng hết → sổ lỗi rỗng + chặng ĐÃ THÔNG', (await ev(`wrongOf(chOf('${c0}')).length`)) === 0 && ['ok', 'strong'].includes(await ev(`statusOf(chOf('${c0}')).k`)));
  ok('kết quả vá: thông báo "Đã vá hết lỗi"', await ev(`document.body.innerText.includes('Đã vá hết lỗi')`));
  // lặp cách quãng: lượt cũ lùi 3 ngày rồi làm lại ≥80%
  await ev(`(()=>{const c=chState('${c0}');c.hist.forEach(h=>h.ts-=3*864e5);c.fixedAt-=3*864e5;save();})()`);
  ok('đã thông + quá 2 ngày → hiện "Đến hạn ôn lại"', await ev(`(go('home'),document.body.innerText.includes('Đến hạn ôn lại'))`));
  await ev(`(()=>{const ch=chOf('${c0}');S.mode='exam';ch.items.forEach((it,i)=>{view={v:'item',id:ch.id,i};render();if(it.k==='mc')answerMC(it.c);else{document.getElementById('fi').value=it.accept[0];answerFill();}});go('ch','${c0}');finishAttempt('${c0}');finishAttempt('${c0}');})()`);
  ok('làm lại sau ≥2 ngày vẫn ≥80% → ⭐ VỮNG', (await ev(`statusOf(chOf('${c0}')).k`)) === 'strong');
  await ev(`go('home')`); await shot(gid + '-home-strong.png');
  ok('home: hiển thị ⭐ Vững', await ev(`document.body.innerText.includes('Vững')`));
  // làm tệ một chặng khác → Vá toàn bộ sổ lỗi
  const c1 = await ev('CHANGS[1].id');
  await ev(`(()=>{const ch=chOf('${c1}');S.mode='exam';ch.items.forEach((it,i)=>{view={v:'item',id:ch.id,i};render();if(it.k==='mc')answerMC((it.c+1)%it.o.length);else{document.getElementById('fi').value='zzz';answerFill();}});go('ch','${c1}');finishAttempt('${c1}');finishAttempt('${c1}');})()`);
  ok('làm sai hết → CẦN VÁ + hiện nút vá toàn bộ sổ lỗi', (await ev(`statusOf(chOf('${c1}')).k`)) === 'fix' && await ev(`(go('home'),!!document.getElementById('fixall'))`));
  await ev(`go('home')`); await shot(gid + '-home-fix.png');
  await ev(`startFix(['${c1}'])`);
  await ev(`(()=>{const ch=chOf('${c1}~fix');ch.items.forEach((it,i)=>{view={v:'item',id:ch.id,i};render();if(it.k==='mc')answerMC(it.c);else{document.getElementById('fi').value=it.accept[0];answerFill();}});go('ch','${c1}~fix');finishAttempt('${c1}~fix');finishAttempt('${c1}~fix');})()`);
  ok('vá hết chặng 2 → ĐÃ THÔNG', ['ok', 'strong'].includes(await ev(`statusOf(chOf('${c1}')).k`)));
  // Boss
  const boss = await ev(`(()=>{const b=chOf('boss');return JSON.stringify({n:b.items.length,ids:new Set(b.items.map(i=>i.id)).size})})()`);
  ok('Boss: câu có id riêng, không trùng', JSON.parse(boss).n === JSON.parse(boss).ids);
  // lịch sử không ghi đè + reload
  const hn = await ev(`chState('${c0}').hist.length`);
  await load();
  ok('reload giữ dữ liệu (lịch sử + trạng thái Vững)', (await ev(`chState('${c0}').hist.length`)) === hn && (await ev(`statusOf(chOf('${c0}')).k`)) === 'strong');
  ok('kết quả sao chép có mọi câu sai', await ev(`attemptText(chOf('${c0}'),chState('${c0}').hist[0]).includes('Câu')`));
  await ev(`view={v:'ch',id:'${c0}'};render(true)`);
  ok('không tràn ngang (danh sách chặng)', await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`));
  await ev(`(()=>{let f=null;CHANGS.forEach(ch=>ch.items.forEach((it,i)=>{if(!f&&it.svg&&it.id.indexOf('boss')<0&&(!'${process.argv[4]||''}'||it.id==='${process.argv[4]||''}'))f=[ch.id,i];}));S.ch={};S.mode='learn';view={v:'item',id:f[0],i:f[1]};render(true);})()`); await shot(gid + '-svg-item.png');
  ok('nhạc: track quest', (await ev(`Snd.track`)) === 'quest');
  ok('mọi thứ chạy không lỗi JS', logs.filter(l => /EXC/.test(l)).length === 0, logs.join(' | '));
  console.log(out.join('\n')); console.log('logs:', logs.length ? logs.join('\n') : 'none');
  ws.close(); p.kill(); process.exit(out.some(l => l.startsWith('FAIL')) ? 1 : 0);
})().catch(e => { console.error('ERR', e); p.kill(); process.exit(2); });
