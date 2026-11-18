// Chạy: node production/bit-phong-noi-tools/real-test.js [rộng px] — headless Chrome kiểm game Phòng Nói Cambridge.
// Gom bit-phong-noi-cambridge.html + bit-game-kit.js vào thư mục tạm (đúng cách Artifact phục vụ).
// Kiểm: dữ liệu (13 phòng x 3 câu, mock tham chiếu hợp lệ, mỗi câu 5 tiêu chí + mẫu, không trùng câu), home không tràn ngang,
// chạy trọn 1 phòng (đồng hồ, chạm ô Ki, Ki Burst, kết quả, lưu, lịch sử không ghi đè, sao chép), mock 4 câu, Thang Ki, không lỗi JS.
const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path'); const os = require('os');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pn-'));
const here = path.resolve(__dirname, '..');
fs.copyFileSync(path.join(here, 'bit-phong-noi-cambridge.html'), path.join(tmp, 'index.html'));
fs.copyFileSync(path.join(here, 'bit-game-kit.js'), path.join(tmp, 'bit-game-kit.js'));
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const url = 'file:///' + path.join(tmp, 'index.html').replace(/\\/g, '/');
const port = 9361, W = +(process.argv[2] || 400);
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

  // ---- DỮ LIỆU ----
  ok('13 phòng', (await ev('ROOMS.length')) === 13);
  ok('mỗi phòng đúng 3 câu có mẫu', await ev('ROOMS.every(r=>r.items.length===3&&r.items.every(i=>i.q.length>15&&i.m.length>60))'));
  ok('mỗi câu 5 tiêu chí', await ev('ROOMS.every(r=>critFor(r).length===5)'));
  ok('không trùng câu hỏi', await ev('(function(){var s={},d=0;ROOMS.forEach(r=>r.items.forEach(i=>{if(s[i.q])d++;s[i.q]=1}));return d===0})()'));
  ok('câu hỏi không có chữ tiếng Việt (có dấu)', await ev('ROOMS.every(r=>r.items.every(i=>!/[àáảãạăâđêôơưèéẻẽẹìíỉĩịòóỏõọùúủũụỳýỷỹỵ]/i.test(i.q+i.m)))'));
  ok('mock: tham chiếu hợp lệ + 4 nhóm khác nhau', await ev('MOCKS.every(m=>{var g={};m.refs.forEach(ref=>{var p=ref.split("."),r=roomById(p[0]);g[r.g]=1;if(!r.items[+p[1]])throw 1});return Object.keys(g).length===4})'));
  ok('thang Ki: 8/15 SS1, 12/15 SS2, 15/15 SS3, 7/15 chưa', await ev('tierOf(8,15).n===1&&tierOf(12,15).n===2&&tierOf(15,15).n===3&&tierOf(7,15).n===0&&tierOf(10,20).n===0&&tierOf(11,20).n===1'));
  ok('Ki Burst chỉ lấy điểm cao hơn', await ev('totalKi([[1,1,0,0,0],[1,1,1,1,0],[1,0,0,0,0]],[1,1,1,0,0],2).total===2+4+3'));
  ok('Ki Burst không làm giảm', await ev('totalKi([[1,1,1,1,0],[1,1,1,1,0]],[1,0,0,0,0],0).total===8'));

  // ---- HOME ----
  ok('home: 13 thẻ phòng + 2 mock', (await ev(`document.querySelectorAll('#home .card.room').length`)) === 15);
  ok('home: không tràn ngang', (await ev('document.documentElement.scrollWidth<=innerWidth+1')));
  ok('nền có gradient (BitKit.spaceGlowBg)', /radial-gradient/.test(await ev('getComputedStyle(document.body).backgroundImage')));
  ok('nút gold có glow/bệ (btnLedge)', /rgba?\(/.test(await ev(`getComputedStyle(document.querySelector('#home .btn.gold')).boxShadow`)));
  ok('thẻ phòng có box-shadow glow', /rgba?\(/.test(await ev(`getComputedStyle(document.querySelector('#home .card.room')).boxShadow`)));

  // ---- CHƠI PHÒNG A3 ----
  await ev('startSession("A3")');
  ok('phiên A3: 3 câu', (await ev('S.n')) === 3);
  ok('phases: warm + 3 q + burst + fb', (await ev('P.length')) === 6);
  ok('đồng hồ hiện 0:20 ở khởi động', (await ev(`document.getElementById('tm').textContent`)) === '0:20');
  await ev('toggleRun()'); await sleep(2300);
  const left = await ev('S.left'); ok('đồng hồ chạy', left <= 18 && left >= 16, 'left=' + left);
  await ev('toggleRun()'); ok('tạm dừng được', (await ev('S.running')) === false);
  await ev('nextPhase(true)');
  ok('sang câu 1: hiện câu hỏi tiếng Anh', /If you could meet/.test(await ev(`document.querySelector('#session .q').textContent`)));
  ok('có khung cấu trúc + 5 ô Ki', (await ev(`document.querySelectorAll('#session .crit').length`)) === 5);
  // chạm 5 ô câu 1, 3 ô câu 2, 1 ô câu 3
  const tap = async n => { for (let i = 0; i < n; i++) await ev(`document.querySelectorAll('#session .crit')[${i}].click()`); };
  await tap(5); ok('câu 1 = 5 Ki', (await ev('kiOf(S.main[0])')) === 5);
  await ev('nextPhase(true)'); await tap(3); await ev('nextPhase(true)'); await tap(1);
  ok('tổng 9 Ki, SS1', (await ev('totalKi(S.main,S.burst,S.burstQ).total')) === 9 && (await ev('tierOf(9,15).n')) === 1);
  await ev('nextPhase(true)');
  ok('Ki Burst: mặc định câu yếu nhất = câu 3', (await ev('S.burstQ')) === 2);
  await tap(4); ok('Burst 4 Ki → câu 3 lấy 4', (await ev('totalKi(S.main,S.burst,S.burstQ).per[2]')) === 4);
  await ev('nextPhase(true)'); await ev('nextPhase(true)');
  ok('màn kết quả hiện', (await ev(`!document.getElementById('result').hidden`)));
  ok('kết quả: 12/15 SS2', /12 \/ 15/.test(await ev(`document.getElementById('result').textContent`)) && /Super Saiyan 2/.test(await ev(`document.getElementById('result').textContent`)));
  await ev(`document.getElementById('keep').value='co because';document.getElementById('chg').value='them vi du'`);
  await ev(`document.getElementById('bSave').click()`);
  ok('lưu lịch sử 1', (await ev('loadH().length')) === 1);
  await ev('startSession("A3")');
  for (let i = 0; i < 5; i++) await ev('nextPhase(true)');
  await ev('nextPhase(true)'); await ev(`document.getElementById('bSave').click()`);
  ok('lần 2 không ghi đè lần 1', (await ev('loadH().length')) === 2 && (await ev('loadH()[0].keep')) === 'co because');
  ok('sao chép kết quả không lỗi', await ev(`(function(){document.getElementById('bCopy').click();return true})()`));

  // ---- MOCK ----
  await ev('startSession("M1")');
  ok('mock: 4 câu, 5 phase câu+burst+fb+warm', (await ev('S.n')) === 4 && (await ev('P.length')) === 7);
  ok('mock: tối đa 20 Ki', /\/ 20 Ki/.test(await ev(`document.querySelector('#session').textContent`)));
  ok('mock: tiêu chí đổi theo nhóm câu', await ev('S.def.qs.map(q=>q.crit[0].k).join()==="frame,words,ask,op"'));
  ok('thảo luận cặp có 90 giây', (await ev('S.def.qs[2].secs')) === 90);
  // chạy mọi phòng không lỗi
  const bad = await ev(`(function(){var b=[];ROOMS.concat(MOCKS).forEach(function(r){try{startSession(r.id);for(var i=0;i<P.length;i++){renderSession();nextPhase(true)}}catch(e){b.push(r.id+":"+e.message)}});return b.join("|")})()`);
  ok('chạy trọn mọi phòng + mock không lỗi', bad === '', bad);
  await ev('renderHome()');
  await shot('pn-home.png');
  await ev('startSession("C1");nextPhase(true);renderSession()'); await sleep(2500);
  ok('session hiện, home ẩn THẬT (offsetHeight=0)', (await ev(`document.getElementById('session').offsetHeight>0&&document.getElementById('home').offsetHeight===0&&document.getElementById('result').offsetHeight===0`)));
  await ev('window.scrollTo(0,0)'); await shot('pn-session.png');
  ok('session: không tràn ngang', (await ev('document.documentElement.scrollWidth<=innerWidth+1')));
  ok('không lỗi JS', logs.length === 0, logs.join(' | '));
  console.log(out.join('\n')); console.log(out.filter(l => l.startsWith('FAIL')).length ? 'CÓ LỖI' : 'TẤT CẢ ĐẠT');
  p.kill(); process.exit(0);
})().catch(e => { console.log('LỖI', e.message); p.kill(); process.exit(1); });
