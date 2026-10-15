const { spawn } = require('child_process'); const path = require('path');
const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe';
const url='file:///'+path.resolve(__dirname,'index.html').split(String.fromCharCode(92)).join('/'); const port=9355;
const p=spawn(chrome,['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+path.resolve(__dirname,'.profP'+Date.now()),'--window-size=400,900','--allow-file-access-from-files','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{let tabs;for(let i=0;i<40;i++){try{tabs=await(await fetch(`http://127.0.0.1:${port}/json`)).json();if(tabs.length)break}catch(e){}await sleep(300)}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};const logs=[];ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id&&pend[d.id]){pend[d.id](d);delete pend[d.id]}else if(d.method==='Runtime.exceptionThrown')logs.push('EXC '+JSON.stringify(d.params.exceptionDetails))};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const ev=async e=>(await send('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true})).result.result.value;
await send('Runtime.enable');await send('Page.navigate',{url});await sleep(1000);
// 1) no window.claude -> in-page view
await ev(`document.querySelector('[data-act=print][data-id=van-full]').click()`);await sleep(300);
console.log('fallback view shown:',await ev(`!!document.querySelector('#printView')`),'lines:',await ev(`document.querySelectorAll('#printView .ln').length`));
// 2) mock downloads -> capture file
await ev(`document.querySelector('#pvClose').click()`);
await ev(`window.__saved=null;window.claude={use:n=>Promise.resolve(n==='downloads'?{save:r=>{window.__saved=r;return Promise.resolve({status:'saved'})}}:null)}`);
await ev(`document.querySelector('[data-act=print][data-id=anh-full]').click()`);await sleep(400);
console.log('saved filename:',await ev(`window.__saved&&window.__saved.filename`),'size:',await ev(`window.__saved&&window.__saved.data.length`),'lines in doc:',await ev(`window.__saved&&(window.__saved.data.match(/class="ln"/g)||[]).length`),'overlay:',await ev(`!!document.querySelector('#printView')`));
console.log('logs:',logs.join('|')||'none');ws.close();p.kill();process.exit(0)})();
