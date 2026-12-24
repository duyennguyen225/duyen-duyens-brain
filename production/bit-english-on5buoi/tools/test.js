// Chạy: node tools/test.js — Playwright: mọi câu mc/gõ, điểm, không lỗi JS, không tràn ngang.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),os=require('os');
(async()=>{const here=path.resolve(__dirname,'..'),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'en5-'));
for(const f of ['index.html','data-en5.js'])fs.copyFileSync(path.join(here,f),path.join(tmp,f));
fs.copyFileSync(path.join(here,'..','bit-game-kit.js'),path.join(tmp,'bit-game-kit.js'));
const b=await chromium.launch(),p=await b.newPage({viewport:{width:400,height:900}}),errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+tmp+'/index.html');
const r=await p.evaluate(()=>{const bad=[],pos=[0,0,0,0];CHANGS.forEach(ch=>ch.items.forEach((it,i)=>{view={v:'item',id:ch.id,i};
 const go=(a)=>{S.ch={};render();if(it.k==='mc')answerMC(a);else{document.getElementById('fi').value=a;answerFill()}return chState(ch.id).cur.items[it.id].e};
 if(it.k==='mc'){pos[it.c]++;if(new Set(it.o).size!==it.o.length||go(it.c)!==1||go((it.c+1)%it.o.length)!==0)bad.push(it.id)}
 else{if(it.accept.some(a=>go(a)!==1)||go('zzz')!==0)bad.push(it.id)}
 if(document.documentElement.scrollWidth>document.documentElement.clientWidth)bad.push(it.id+' tràn')}));
 S.ch={};view={v:'ch',id:'b4'};render();finishAttempt('b4');finishAttempt('b4');return {bad,pos,n:CHANGS.map(c=>c.items.length),res:view.v}});
console.log(JSON.stringify(r),'errors:',errs);
await p.evaluate(()=>{S.ch={};go('home')});await p.screenshot({path:'/tmp/w/home.png'});
await p.evaluate(()=>go('item','b4',26));await p.screenshot({path:'/tmp/w/q.png'});await b.close();})();
