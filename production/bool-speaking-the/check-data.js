const fs = require('fs'); 
eval(fs.readFileSync('data-speaking.js', 'utf8').replace(/const /g, 'var '));
let bad = 0;
for (const k in SPK_STAGES) { const st = SPK_STAGES[k]; console.log(k, st.ids.length); for (const i of st.ids) if (!SPK_CARDS.find(c => c.id === i)) { console.log('missing', i); bad++; } }
const pdf = SPK_CARDS.filter(c => c.src === 'pdf').map(c => c.id).sort().join();
console.log('pdf all in order', [...SPK_ORDER].sort().join() === pdf);
const ids = new Set();
for (const c of SPK_CARDS) {
  if (ids.has(c.id)) { console.log('dup', c.id); bad++; } ids.add(c.id);
  if (!c.g || c.g.length < 2 || c.g.length > 3 || !c.a || !c.f || !c.k) { console.log('shape', c.id); bad++; }
  if (!SPK_DECKS.find(d => d.id === c.deck)) { console.log('deck', c.id); bad++; }
  for (const x of [c.img, ...(c.img2 || [])].filter(Boolean)) if (!fs.existsSync('img/' + x + '.jpg')) { console.log('noimg', x); bad++; }
  if (c.zoom && !fs.existsSync('img/zoom/' + c.zoom + '.jpg')) { console.log('nozoom', c.zoom); bad++; }
}
console.log(SPK_CARDS.length, 'cards, bad', bad);
