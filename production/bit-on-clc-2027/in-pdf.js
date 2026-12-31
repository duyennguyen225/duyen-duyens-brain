// node in-pdf.js <thư mục ra>
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage(),out=process.argv[2];
for(const [h,f] of [['de.html','De-thu-Anh-01_CLC.pdf'],['dap-an.html','Dap-an-de-thu-Anh-01_CLC.pdf']]){await p.goto('file://'+path.join(__dirname,h));await p.pdf({path:path.join(out,f),preferCSSPageSize:true,displayHeaderFooter:false});}
await b.close()})();
