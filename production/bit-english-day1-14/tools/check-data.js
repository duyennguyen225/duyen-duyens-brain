// Chạy: node tools/check-data.js — đối chiếu data-d114.js (thứ game thật dùng) với khoá đáp án của cô, chép độc lập với gen.py.
const fs=require('fs'),path=require('path');
const {CHANGS,DAYS}=new Function(fs.readFileSync(path.join(__dirname,'..','data-d114.js'),'utf8')+';return {CHANGS,DAYS}')();
const k=s=>Object.fromEntries(s.trim().split(/\s+/).map(x=>[x.match(/^\d+/)[0],x.replace(/^\d+/,'')]));
const KEY={
D3I:k('1A 2A 3C 4C 5A 6A 7B 8C 9D 10A 11D 12A 13A 14D 15A'),D3II:k('1A 2B 3D 4D 5C 6C 7D 8A 9B 10B 11B 12C 13A 14D 15A'),
D3S2:k('1D 2B 3B 4A 5A 6C 7B 8B 9D 10D'),D3S3:k('1D 2B 3C 4B 5D 6C 7A 8B 9C 10A'),D4:k('1A 2B 3D 4B 5C 6B 7C 8A'),
D1E1:k('1B 2C 3C 4A 5B 6C 7B 8A 9C 10D'),D1E2:k('1B 2D 3A 4C 5A'),D1E3:k('1B 2A 3D 4D 5C'),
D5E1:k('1A 2A 3C 4B 5A 6C 7A 8A 9B 10C 11A 12C 13C 14B 15B 16B 17C 18A 19C 20B'),
D6E3:k('1C 2D 3A 4D 5B 6A 7C 8A 9D 10B 11C 12D 13B 14D 15A 16C 17B 18C 19C 20A'),
D8E1:k('1B 2C 3B 4A 5B 6C 7B 8B 9A 10A 11C 12C 13A 14C 15B 16B 17C 18A 19B 20C 21B 22C 23B 24C 25B'),
D9PT:k('1A 2C 3D 4C 5B 6C 7B 8B 9C 10C 11B 12C 13D 14A 15C 16B 17D 18A 19C 20B 21B 22B 23A 24A 25C 26B 27C 28D 29A 30D'),
D10:k('1D 2D 3D 4A 5C 6B 7A 8A 9B 10D 11B 12C 13D 14B 15A 16A 17C 18A 19B 20D 21D 22B 23C 24D 25B'),
D11:k('1C 2B 3B 4A 5C 6B 7B 8B 9B 10A'),D12E2:k('1B 2A 3C 4A 5B 6A 7C 8A 9D 10B'),
D12E6:k('1B 2C 3C 4B 5C 6B 7B 8A 9B 10C 11A 12C 13B 14B 15A 16C 17B 18A 19C 20A 21C 22B'),
D12E3:k('1about 2from 3of 4in 5of 6in 7to 8about 9for 10of 11from 12for 13to 14in 15on 16of 17with 18for 19with 20to'),
D13:k('1D 2B 3D 4A 5B 6A 7C 8D 9C 10A 11C 12B 13C 14A 15A 16D 17D 18D 19A 20C 21A 22B 23B 24B 25C 26B 27D 28C 29A 30A 31B 32A 33D 34B 35C'),
D13P1:k('1C 2C 3A 4D 5A 6A 7B 8D 9A 10C 11D 12C 13D'),D13P2:k('1B 2C 3D 4A 5C'),D13P3:k('1D 2C 3D 4B 5C'),D13P4:k('1C 2C 3A 4D 5C'),
D14:k('1A 2C 3A 4D 5C 6A 7B 8B 9A 10B 11D 12A 13C'),
D2PT:k('8C 9A 10C 11B 12D 13C 14C 15B 16A 17D 18C 19A 22C 23B 24D 25A'),
// Practice Test Day 4: đáp án in đậm trong file, chữ không giữ màu -> 2 câu dùng trong game đối chiếu bằng giải thích của cô (needn't; used to + V)
D4PT:k('18D 19D')};
let bad=[],ok=0,noKey=[];const seen=new Set();
CHANGS.forEach(ch=>{const pos=[0,0,0,0];let mc=0;ch.items.forEach(it=>{
 const sig=it.q+(it.o||[]).join();if(seen.has(sig))bad.push(it.id+' trùng câu');seen.add(sig);
 if(!it.kt||!it.kt[0].length||it.kt[0].some(d=>!DAYS[d])||!it.kt[1])bad.push(it.id+' thiếu Day');
 if(!it.why||!it.ref)bad.push(it.id+' thiếu giải thích/nguồn');
 if(it.k==='mc'){mc++;pos[it.c]++;if(new Set(it.o).size!==it.o.length||!it.o[it.c])bad.push(it.id+' phương án');
  if(it.key){const e=KEY[it.key[0]]&&KEY[it.key[0]][it.key[1]];if(!e)noKey.push(it.id);else if(e===('ABCD'[it.c])||e===it.o[it.c])ok++;else bad.push(`${it.id} khoá ${e} ≠ ${'ABCD'[it.c]}`)}}
 else if(!it.accept.length||!/____|Giới từ sai|Chỗ \(|tiếng Anh là gì/.test(it.q))bad.push(it.id+' gõ')});
 if(mc>=10)pos.forEach((v,i)=>{if(v/mc>.45)bad.push(`${ch.id} chữ ${'ABCD'[i]} chiếm ${v}/${mc}`)});});
const n=CHANGS.reduce((a,c)=>a+c.items.length,0);
console.log(`${n} câu · ${ok} câu trắc nghiệm khớp khoá của cô · thiếu khoá: ${noKey.join(',')||0} · lỗi: ${bad.length}`);if(bad.length){console.log(bad.join('\n'));process.exit(1)}
// Bài điền đoạn văn: chỗ trống nào in trong đoạn cũng phải có câu trả lời (29/12: thiếu 3, 5, 9, 28…); id không trùng.
const miss=[],ids=CHANGS.flatMap(c=>c.items.map(i=>i.id));
CHANGS.forEach(ch=>new Set(ch.items.map(i=>i.ctx).filter(Boolean)).forEach(ctx=>{
 const have=new Set(ch.items.filter(i=>i.ctx===ctx).map(i=>(i.q.match(/\((\d+)\)/)||[])[1]));
 for(const m of ctx.matchAll(/\((\d+)\)\s*_+/g))if(!have.has(m[1]))miss.push(`${ch.id} chỗ (${m[1]})`);}));
if(miss.length||new Set(ids).size!==ids.length){console.log('thiếu ô điền:',miss.join(', ')||0,'· id trùng:',ids.length-new Set(ids).size);process.exit(1)}
