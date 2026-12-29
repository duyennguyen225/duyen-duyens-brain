// node tools/pdf.js <thư mục pdfmake/build>: tạo in/*.pdf bằng đúng mã trong game (npm pack pdfmake@0.2.10).
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage(),h=path.resolve(__dirname,'..');
await p.setContent('<p>');for(const f of [process.argv[2]+'/pdfmake.min.js',process.argv[2]+'/vfs_fonts.js',h+'/data-khoahoc.js',h+'/print-pdf.js'])await p.addScriptTag({path:f});
const out=await p.evaluate(()=>Promise.all(PrintPdf.list().map(x=>new Promise(r=>pdfMake.createPdf(x.doc()).getBase64(d=>r([x.file,d]))))));
for(const [f,d] of out)fs.writeFileSync(h+'/in/'+f,Buffer.from(d,'base64'));console.log(out.map(x=>x[0]));await b.close()})()
