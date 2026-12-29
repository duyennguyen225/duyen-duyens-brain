// node tools/test.js [thư mục ảnh]: bấm thử mọi câu, mọi phương án; trang SGK; đề thi giấu đáp án; nộp bài; tràn ngang ở 390px.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),os=require('os');
(async()=>{const h=path.resolve(__dirname,'..'),t=fs.mkdtempSync(path.join(os.tmpdir(),'kh-')),shots=process.argv[2];
for(const f of ['index.html','data-khoahoc.js','print-pdf.js'])fs.copyFileSync(path.join(h,f),path.join(t,f));fs.copyFileSync(path.join(h,'../bit-game-kit.js'),path.join(t,'bit-game-kit.js'));
const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}}),errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+t+'/index.html');
const r=await p.evaluate(()=>{const bad=[],de=document.documentElement,over=w=>{if(de.scrollWidth>de.clientWidth)bad.push(w+' tràn')};
CHANGS.forEach(ch=>ch.items.forEach((it,i)=>{view={v:'item',id:ch.id,i};const tr='SGK tr. '+it.kt[1];
 if(it.k==='mc')it.o.forEach((_,j)=>{S.ch={};render();if(app.textContent.includes(tr))bad.push(it.id+' lộ');answerMC(j);const e=chState(ch.id).cur.items[it.id].e;if(e!==(j===it.c?it.max:0))bad.push(it.id+' chấm');if(app.textContent.includes(tr)===!!ch.exam)bad.push(it.id+' trang');over(it.id)});
 else{S.ch={};render();showTL();it.pts.forEach((_,j)=>tickTL(j,true));if(chState(ch.id).cur.items[it.id].e!==it.max)bad.push(it.id+' tl');render();if(!app.textContent.includes(tr))bad.push(it.id+' trang');over(it.id)}}));
const run=(id,ok)=>{const ch=chOf(id);ch.items.forEach((it,i)=>{view={v:'item',id,i};render();if(it.k==='mc')answerMC(ok||i%3?it.c:(it.c+1)%it.o.length);else{showTL();it.pts.forEach((_,j)=>tickTL(j,ok||j>0))}});view={v:'ch',id};render();over(id);finishAttempt(id);finishAttempt(id);over(id+' kq');return S.ch[id].hist.at(-1).s10};
S.ch={};const d=CHANGS.map(c=>[c.id,run(c.id,true),run(c.id,false),S.ch[c.id].hist.length]);d.forEach(x=>{if(x[1]!==10||x[2]>=10||x[3]!==2)bad.push('điểm '+x)});go('home');over('home');return{bad,d,txt:attemptText(CHANGS[6],S.ch.c7.hist[1]).slice(0,300)}});
console.log(JSON.stringify(r),'JS:',errs);
if(shots){const s=n=>p.screenshot({path:shots+'/'+n+'.png'});await p.evaluate(()=>{view={v:'res',id:'c7'};render(true)});await s('a-res');await p.evaluate(()=>{S.ch={};go('home')});await s('b-home');await p.evaluate(()=>{go('item','c2',5);answerMC(0)});await s('c-item');await p.evaluate(()=>{go('item','c9',2);answerMC(0)});await s('d-exam');await p.evaluate(()=>go('ch','c7'));await s('e-ch')}
await b.close();if(r.bad.length||errs.length)process.exit(1)})()
