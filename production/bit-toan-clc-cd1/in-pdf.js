const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  for (const [h, out] of [['phieu.html', 'Phieu_CD1-buoi1_Hon-so.pdf'], ['dapan.html', 'Dap-an_CD1-buoi1_Hon-so.pdf']]) {
    await p.goto('file://' + path.join(__dirname, h));
    await p.pdf({ path: path.join(__dirname, out), preferCSSPageSize: true });
  }
  await b.close();
})();
