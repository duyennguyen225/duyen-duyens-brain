// Chạy: node tools/test.js [thư mục lưu ảnh] — Playwright: mọi câu (đúng, sai, gõ HOA + dấu chấm), dòng "Kiến thức: Day" trong đáp án,
// nút Câu tiếp, lịch sử không ghi đè, bảng theo Day, sao chép, không tràn ngang ở 400px, không lỗi JS.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),os=require('os');
(async()=>{const here=path.resolve(__dirname,'..'),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'d114-')),shots=process.argv[2];
for(const f of ['index.html','data-d114.js'])fs.copyFileSync(path.join(here,f),path.join(tmp,f));
fs.copyFileSync(path.join(here,'..','bit-game-kit.js'),path.join(tmp,'bit-game-kit.js'));
const b=await chromium.launch(),p=await b.newPage({viewport:{width:400,height:900}}),errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+tmp+'/index.html');
const r=await p.evaluate(()=>{const bad=[],de=document.documentElement;
 const day=it=>{const e=document.querySelector('.expl');return !!e&&e.textContent.includes('Kiến thức: Day '+it.kt[0][0]+' (')};
 CHANGS.forEach(ch=>ch.items.forEach((it,i)=>{view={v:'item',id:ch.id,i};
 const go=a=>{S.ch={};render();if(document.querySelector('.expl'))bad.push(it.id+' lộ đáp án');if(it.k==='mc')answerMC(a);else{document.getElementById('fi').value=a;answerFill()}if(!day(it))bad.push(it.id+' thiếu dòng Day');return chState(ch.id).cur.items[it.id].e};
 if(it.k==='mc'){it.o.forEach((_,j)=>{if(go(j)!==(j===it.c?1:0))bad.push(it.id+' chấm')})}
 else{if(it.accept.some(a=>go(a)!==1||go(a.toUpperCase()+'.')!==1)||go('zzz')!==0)bad.push(it.id+' chấm')}
 const nx=document.querySelectorAll('.nav .btn')[1];if(!nx||nx.disabled)bad.push(it.id+' khoá nút tiếp');
 if(de.scrollWidth>de.clientWidth)bad.push(it.id+' tràn')}));
 S.ch={};const id='c10',ch=chOf(id);
 for(let t=0;t<2;t++){ch.items.forEach((it,i)=>{if(i%(t+3)){view={v:'item',id,i};render();if(it.k==='mc')answerMC(it.c);else{document.getElementById('fi').value=it.accept[0];answerFill()}}});view={v:'ch',id};render();finishAttempt(id);finishAttempt(id)}
 const h=S.ch[id].hist,txt=attemptText(ch,h[1]);
 if(h.length!==2||h[0].s10===h[1].s10)bad.push('lịch sử');if(!/Theo buổi: Day 1 /.test(txt))bad.push('chép theo buổi');
 if(!app.textContent.includes('Đúng theo từng buổi học'))bad.push('bảng theo Day');if(de.scrollWidth>de.clientWidth)bad.push('kết quả tràn');
 return {bad,n:CHANGS.map(c=>c.items.length),diem:h.map(x=>x.s10),mau:txt.split('\n').slice(0,3)}});
console.log(JSON.stringify(r,null,1),'lỗi JS:',errs);
if(shots){await p.screenshot({path:shots+'/res.png',fullPage:true});await p.evaluate(()=>{S.ch={};go('item','c3',14);document.getElementById('fi').value='get';answerFill()});await p.screenshot({path:shots+'/item.png'});
 await p.evaluate(()=>go('home'));await p.screenshot({path:shots+'/home.png'});await p.setViewportSize({width:1100,height:800});await p.screenshot({path:shots+'/desk.png',fullPage:true});}
await b.close();if(r.bad.length||errs.length)process.exit(1)})();
