// DATA FOR THE GAME "Rocket Launch Pad — Science Week 11" (Bool, class 2CI3, Cambridge Primary Science Stage 2, Unit 2 Forces and Movement — REVIEW, worksheet of 16/11/2026).
// The WHOLE game is in English (Duyên 18/11/2026: Science is taught in English) — questions, answers, explanations, level names, buttons.
// SOURCES (named on every question in `ref`):
//   (1) Worksheet WEEK 11 "Unit 2: Forces and Movement — Review" (16/11/2026, 35 questions, printed). NOT MARKED by the teacher: Bool's circles/answers are pencil. Vault read all of them:
//       Bool's choices equal the standard answer on every question except two that look WRONG (Q29 "It goes faster" and Q34 line "B"); question 4 (girl and box with an arrow pointing the other way) is unclear and is NOT used.
//       Answers of the questions "same as worksheet" therefore follow the Learner's Book rules + the teacher-marked Check Your Progress Unit 2 (28/8, 20/20) — NOT a teacher's mark on this sheet.
//   (2) Vault notes of Learner's Book Unit 2 (push/pull, squash/stretch, speed, direction) and the HK1 notice of 13/11 (Science book 2: forces, change shape, change speed, change direction).
//   (3) KHHT week 11 (16–20/11): the timetable lists Science lessons on Mon, Wed, Thu, Fri (no topic written) — nothing more to extract.
// Levels: 1-2 = WORD CHECKS (forces words, speed and direction words) · 3-7 = the parts of worksheet Week 11 (same questions + new ones) · 8 = Unit 2 mixed mock.
// Each level has 15-20 questions. "Same as worksheet" sections (real) + "New question" sections (self-written, answers follow the book rules).

const GEMS = {
  canthan:   { name: "Careful Pink Gem",   color: "#ff3fa4", why: "typing every letter right" },
  kiennhan:  { name: "Patient Lilac Gem",  color: "#b98cff", why: "remembering the facts" },
  tinhmat:   { name: "Sharp-Eye Gold Gem", color: "#ffd166", why: "reading the details closely" },
  tinhtao:   { name: "Calm Blue Gem",      color: "#6ec6ff", why: "reading carefully and choosing right" },
  thongminh: { name: "Clever Jade Gem",    color: "#5eead4", why: "thinking it through" }
};

const mc   = (q, o, c, why, ref, x) => Object.assign({ k: "mc", g: "tinhtao", max: 1, q, o, c, why, ref }, x || {});
const fill = (q, accept, why, ref, x) => Object.assign({ k: "fill", g: "kiennhan", max: 1, q, accept: [].concat(accept), why, ref }, x || {});
const sp   = (q, w, why, ref, x) => fill(q, w, why, ref, Object.assign({ g: "canthan", sp: true }, x || {}));
const HSH = s => String(s).split("").reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const M = (q, right, wrongs, why, ref, x) => { const pos = HSH(q) % (wrongs.length + 1), o = wrongs.slice(); o.splice(pos, 0, right); return mc(q, o, pos, why, ref, x); };
const TF = (q, truth, why, ref, x) => mc(q, ["True", "False"], truth ? 0 : 1, why, ref, Object.assign({ g: "tinhmat" }, x || {}));
const VOCNOTE = " Careful with the letter R — it is easy to leave it out (crust, feathers).";
const VOC = (word, clue, mean, ref, acc, extra) => sp(`Type the word: ${clue}`, [word].concat(acc || []), `${word} = ${mean}.` + (/r/.test(word) ? VOCNOTE : "") + (extra || ""), ref, { voc: word });

function chang(o) {
  const items = [], sections = [];
  o.secs.forEach(([name, list, real]) => { const a = items.length; list.forEach(it => { it.real = !!real; items.push(it); }); sections.push([name, a, items.length]); });
  items.forEach((it, i) => { it.n = i + 1; it.id = o.id + "-" + (i + 1); });
  return Object.assign({}, o, { items, sections });
}

const WS = "Worksheet Week 11 (Unit 2 Forces and Movement review)";
const LB = "New question · Unit 2 Forces (Learner's Book)";

// ---------- small pictures ----------
const arrowDef = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#c00"/></marker></defs>`;
// rubber band investigation: columns for 0..3 books; sticky notes measure the band length
function bandSvg(notes) {
  let s = `<svg viewBox="0 0 320 ${40 + 18 * Math.max(...notes) + 30}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rubber band investigation" style="max-height:none"><rect x="1" y="1" width="318" height="${40 + 18 * Math.max(...notes) + 28}" rx="8" fill="#fff" stroke="#555"/>`;
  notes.forEach((n, i) => { const x = 30 + i * 76; s += `<rect x="${x - 14}" y="10" width="40" height="6" fill="#999"/><ellipse cx="${x + 6}" cy="${16 + 9 * n + 2}" rx="7" ry="${9 * n}" fill="none" stroke="#7a4b1e" stroke-width="3"/>`;
    for (let j = 0; j < n; j++) s += `<rect x="${x - 30}" y="${18 + j * 18}" width="20" height="18" fill="#ffe680" stroke="#b59a00"/>`;
    s += `<rect x="${x - 4}" y="${20 + 18 * n}" width="20" height="${8 + 5 * i}" fill="#7a8cff" stroke="#334"/><text x="${x + 6}" y="${58 + 18 * Math.max(...notes)}" text-anchor="middle" font-size="12" font-weight="700" fill="#222">${i} ${i === 1 ? "book" : "books"}</text>`; });
  return s + "</svg>";
}
// bike: A handlebars with brakes, B pedals, C back wheel
const BIKE = `<svg viewBox="0 0 300 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bike with letters A B C" style="max-height:none"><rect x="1" y="1" width="298" height="168" rx="8" fill="#fff" stroke="#555"/>
<circle cx="70" cy="110" r="38" fill="none" stroke="#222" stroke-width="5"/><circle cx="230" cy="110" r="38" fill="none" stroke="#222" stroke-width="5"/>
<path d="M70 110 L125 110 L160 55 L230 110 M125 110 L110 55 L160 55 M160 55 L200 48" fill="none" stroke="#444" stroke-width="5" stroke-linecap="round"/><path d="M100 45h26" stroke="#222" stroke-width="7"/><path d="M196 48 L214 38" stroke="#222" stroke-width="6" stroke-linecap="round"/>
<circle cx="125" cy="110" r="7" fill="#c60"/><path d="M125 110 L110 132 M125 110 L140 90" stroke="#c60" stroke-width="5"/>
<g font-size="16" font-weight="700" fill="#fff" text-anchor="middle"><circle cx="222" cy="26" r="13" fill="#d33"/><text x="222" y="32">A</text><circle cx="118" cy="148" r="13" fill="#d33"/><text x="118" y="154">B</text><circle cx="38" cy="60" r="13" fill="#d33"/><text x="38" y="66">C</text></g></svg>`;
// ball + push picture: dashed lines A (up), B (straight), C (down)
function dirSvg(push) { // push = "top" | "bottom"
  const top = push === "top";
  return `<svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A ball moving right and a push" style="max-height:none">${arrowDef}<rect x="1" y="1" width="318" height="188" rx="8" fill="#fff" stroke="#555"/>
<circle cx="30" cy="95" r="12" fill="#333"/><line x1="46" y1="95" x2="140" y2="95" stroke="#222" stroke-width="3" marker-end="url(#ah)"/><text x="62" y="118" font-size="13" fill="#222">moving</text>
<line x1="150" y1="${top ? 14 : 176}" x2="150" y2="${top ? 82 : 108}" stroke="#c00" stroke-width="4" marker-end="url(#ah)"/><text x="160" y="${top ? 34 : 164}" font-size="13" fill="#222">push</text>
<g stroke="#555" stroke-width="2" stroke-dasharray="6 5" fill="none"><line x1="150" y1="95" x2="270" y2="30"/><line x1="150" y1="95" x2="270" y2="95"/><line x1="150" y1="95" x2="270" y2="160"/></g>
<g font-size="16" font-weight="700" fill="#222" text-anchor="middle"><circle cx="290" cy="30" r="14" fill="#fff" stroke="#222"/><text x="290" y="36">A</text><circle cx="290" cy="95" r="14" fill="#fff" stroke="#222"/><text x="290" y="101">B</text><circle cx="290" cy="160" r="14" fill="#fff" stroke="#222"/><text x="290" y="166">C</text></g></svg>`;
}
// Marcus and Sofia: ball moves to the right (towards Sofia), air blows from Sofia to the left (towards the ball)
const BLOW = `<svg viewBox="0 0 320 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Marcus pushes a ball towards Sofia; Sofia blows towards the ball" style="max-height:none">${arrowDef}<rect x="1" y="1" width="318" height="128" rx="8" fill="#fff" stroke="#555"/>
<text x="30" y="24" font-size="13" font-weight="700" fill="#222">Marcus</text><text x="262" y="24" font-size="13" font-weight="700" fill="#222">Sofia</text>
<rect x="60" y="85" width="190" height="8" fill="#9a6b3a"/><circle cx="110" cy="76" r="9" fill="#333"/>
<line x1="125" y1="62" x2="190" y2="62" stroke="#222" stroke-width="3" marker-end="url(#ah)"/><text x="130" y="54" font-size="12" fill="#222">ball moves</text>
<path d="M255 72 Q230 66 205 72 T160 72" stroke="#27a" stroke-width="3" fill="none" marker-end="url(#ah)"/><text x="190" y="98" font-size="12" fill="#27a">air</text></svg>`;

// =====================================================================
// LEVEL 1 — FORCE WORD CHECK
// =====================================================================
const R1 = "HK1 notice · Science · Forces and movement vocabulary";
const V1 = [
  VOC("force", "A push or a pull is a ___.", "a push or a pull (LB Unit 2)", R1),
  VOC("push", "When you move something away from you, you give it a ___.", "a force that moves something away from you", R1),
  VOC("pull", "When you move something towards you, you give it a ___.", "a force that moves something towards you", R1),
  VOC("away", "A push moves something ___ from you.", "not towards you; a push goes away from you", R1),
  VOC("towards", "A pull moves something ___ you.", "in the direction of you; a pull goes towards you", R1),
  VOC("stretch", "A rubber band gets longer when we ___ it.", "to pull both ends so it gets longer", R1, ["stretching", "stretched"]),
  VOC("squash", "When we press a pillow from the top and bottom, we ___ it.", "to press something flat; it can change shape", R1, ["squashing", "squashed"]),
  VOC("bend", "We can ___ a plastic ruler without breaking it.", "to make something curved", R1, ["bending", "bent"]),
  VOC("twist", "We ___ a towel to squeeze the water out.", "to turn the two ends in opposite directions", R1, ["twisting", "twisted"]),
  VOC("compress", "Playdough is soft. We can ___ it with our hands to make it smaller. (starts with c)", "to press something so it gets smaller", R1, ["compressing", "compressed"]),
  VOC("squeeze", "We ___ an orange to get the juice. (starts with s)", "to press something with our hands", R1, ["squeezing", "squeezed"]),
  VOC("elastic", "A rubber band is ___. It goes back to its shape after we stretch it.", "something that can stretch and go back", R1),
  VOC("shape", "When we squash a ball of playdough, its ___ changes.", "the form of an object", R1),
  VOC("launch", "To ___ a paper rocket means to make it fly into the air.", "to send something up or forward", R1, ["launching", "launched"]),
  VOC("rocket", "A paper ___ flies up when we hit the bottle and the air pushes it.", "a long pointed toy or vehicle that flies up", R1),
  VOC("height", "How tall something is, from the bottom to the top, is its ___.", "how tall something is", R1),
  VOC("measure", "We use a ruler to ___ the length of the band.", "to find the size of something with a tool", R1),
  VOC("pattern", "Something that repeats in a way we can predict is a ___.", "a repeating order we can predict", R1)
];
const CH1 = chang({ id: "c1", name: "Force Word Vault", short: "Vocab · Forces", date: "Vocabulary check · Forces and movement", color: "#ff3fa4", icon: "gem",
  blurb: "Spell 18 words: force, push, pull, away, towards, stretch, squash, bend, twist, compress, squeeze, elastic, shape, launch, rocket, height, measure, pattern. Each clue is a sentence with a blank. You get the first letter and the number of letters.",
  secs: [["Type the word from the clue", V1, false]] });

// =====================================================================
// LEVEL 2 — SPEED AND DIRECTION WORD CHECK
// =====================================================================
const R2 = "HK1 notice · Science · speed and direction vocabulary";
const V2 = [
  VOC("faster", "If you push the pedals harder, the bike goes ___.", "more quickly", R2),
  VOC("slower", "If you pull the brakes, the bike goes ___.", "less quickly", R2),
  VOC("speed", "How fast something moves is its ___.", "how fast something moves", R2),
  VOC("pedals", "We push the ___ with our feet to make a bike go.", "the parts of a bike that we push with our feet", R2, ["pedal"]),
  VOC("brakes", "We pull the ___ to make a bike slow down.", "the parts of a bike that make it slow down or stop", R2, ["brake"]),
  VOC("direction", "A ball that goes left and then turns right changes its ___.", "the way something moves", R2),
  VOC("turn", "A car can ___ left at the corner. (verb)", "to change direction", R2, ["turns"]),
  VOC("diagram", "A ___ is a picture with labels and arrows.", "a picture with labels and arrows", R2),
  VOC("label", "In a diagram we write a ___ next to each part.", "a word that names a part of a picture", R2, ["labels"]),
  VOC("explain", "To ___ means to tell why something happens.", "to tell why", R2),
  VOC("results", "The information we find after a test is called the ___.", "what we find out after a test", R2, ["result"]),
  VOC("fast", "A cheetah runs very ___.", "quick; the opposite of slow", R2),
  VOC("slow", "A snail moves very ___.", "not quick; the opposite of fast", R2),
  VOC("speed up", "To go faster is to ___ ___. (2 words)", "to go faster", R2, ["speed-up", "speedup"]),
  VOC("slow down", "To go slower is to ___ ___. (2 words)", "to go slower", R2, ["slow-down", "slowdown"])
];
const CH2 = chang({ id: "c2", name: "Speed and Direction Word Vault", short: "Vocab · Speed", date: "Vocabulary check · speed, direction and investigation words", color: "#b98cff", icon: "star",
  blurb: "Spell 15 words: faster, slower, speed, pedals, brakes, direction, turn, diagram, label, explain, results, fast, slow, speed up, slow down. Two-word answers need a space between the words.",
  secs: [["Type the word from the clue", V2, false]] });

// =====================================================================
// LEVEL 3 — PUSH OR PULL (worksheet Part I + Part II Q5-10)
// =====================================================================
const P1 = WS + " · Part I push or pull";
const P2 = WS + " · Part II forces";
const PP = (what, ans, why, real) => M(what, ans, ["PUSH", "PULL"].filter(x => x !== ans), why, real ? P1 : LB, { g: "tinhmat" });
const A3 = [
  PP("A boy pushes a big box along the floor. The box moves away from him. Push or pull?", "PUSH", "He pushes: the box moves AWAY from him.", true),
  PP("A boy pulls a wagon with a rope. The wagon moves towards him. Push or pull?", "PULL", "He pulls: the wagon comes TOWARDS him.", true),
  PP("A girl kicks a football. The ball goes away from her. Push or pull?", "PUSH", "A kick is a push: the ball goes AWAY from her.", true),
  M("A force is a…", "push or a pull", ["only a push", "only a pull"], "A force is a push or a pull.", P2),
  M("A push moves something ___ you.", "away from", ["towards", "under"], "A push moves something AWAY from you.", P2),
  M("A pull moves something ___ you.", "towards", ["away from", "over"], "A pull moves something TOWARDS you.", P2),
  M("A goalkeeper uses a push to ___ the ball.", "stop", ["melt", "cook"], "A force can make a moving ball stop (LB: forces can make things start, stop or move).", P2),
  M("Which one needs a BIG force?", "pushing a car", ["moving a feather", "turning a page"], "A car is heavy, so it needs a big force. A feather and a page need only a small force.", P2, { g: "thongminh" }),
  M("When we hit the bottle, the air launches the paper rocket. The harder we push, the ___ the rocket goes.", "higher", ["lower", "slower"], "A bigger push makes the rocket go higher (LB: paper rocket investigation).", P2, { g: "thongminh" }),
  PP("Opening a door by taking hold of the handle and moving it towards you. Push or pull?", "PULL", "Towards you = PULL.", false),
  PP("Pushing a shopping trolley along the shop. Push or pull?", "PUSH", "Away from you = PUSH.", false),
  PP("Flying a kite: the string pulls the kite. Push or pull?", "PULL", "The string pulls the kite towards the child: PULL (LB: push/pull examples).", false),
  PP("Playing the piano: pressing a key. Push or pull?", "PUSH", "Pressing a key is a PUSH (also worksheet 28/8).", false),
  PP("Tug of war: both teams hold the rope. Push or pull?", "PULL", "Tug of war is a big PULL (also worksheet 28/8).", false),
  M("Which is a small force?", "turning a page", ["pushing a car", "pushing a rock up a hill"], "Turning a page needs a small force.", LB, { g: "thongminh" }),
  M("A force can make a ball…", "start moving or stop", ["turn into a bird", "go out like a light"], "Forces can make things start moving, stop moving, change speed and change direction.", LB),
  M("A bigger push makes the ball go…", "faster", ["slower", "never"], "The bigger the push, the faster the ball moves.", LB)
];
const CH3 = chang({ id: "c3", name: "Push and Pull Playground", short: "Part I-II · Push/pull", date: "Worksheet Week 11 · Part I push or pull + Part II questions 5-10", color: "#9be7b0", icon: "gem",
  blurb: "Do the push-or-pull pictures (box, wagon, football) and questions 5-10 of the worksheet again: what a force is, away or towards, stopping a ball, big force, the paper rocket. Then new push-or-pull situations.",
  secs: [["Same as worksheet (pictures + Q5-10)", A3.slice(0, 9), true], ["New questions", A3.slice(9), false]] });

// =====================================================================
// LEVEL 4 — SQUASH AND STRETCH (worksheet Q11-13)
// =====================================================================
const P3 = WS + " · Part III changing shape";
const SS = (ctx, ans, why, real, q) => M(q || "This picture shows…", ans, ["squashing", "stretching"].filter(x => x !== ans), why, real ? P3 : LB, { ctx, g: "tinhmat" });
const A4 = [
  SS("Picture A: a cushion with an arrow pressing down on the top and an arrow pressing up on the bottom.", "squashing", "Pressing from both sides makes the cushion flatter: SQUASHING.", true, "Picture A is…"),
  SS("Picture B: a rubber band with an arrow pulling left on one end and an arrow pulling right on the other end.", "stretching", "Pulling both ends makes the band longer: STRETCHING.", true, "Picture B is…"),
  SS("Picture C: a soft ball on the floor with an arrow pressing down on the top.", "squashing", "Pressing down makes the ball flatter: SQUASHING.", true, "Picture C is…"),
  SS("A person pulls a long spring at both ends.", "stretching", "Pulling the ends makes it longer: stretching."),
  SS("A person presses a sponge flat with a hand.", "squashing", "Pressing it flat: squashing."),
  SS("A child pulls a piece of elastic (a stretchy band) longer.", "stretching", "Pulling it longer: stretching."),
  SS("A can is crushed with a foot until it is flat.", "squashing", "Pressing it flat: squashing."),
  SS("A person pulls the ends of a yoga band apart.", "stretching", "Pulling apart: stretching."),
  SS("A boy sits on a bean bag and it gets flatter.", "squashing", "The weight presses it down: squashing."),
  M("We squash an orange to…", "get the juice out", ["make it fly", "make it blue"], "Squeezing or squashing an orange changes its shape and the juice comes out.", LB),
  M("Which one can we STRETCH?", "a rubber band", ["a stone", "a wooden block"], "Elastic things stretch. A stone and a wooden block do not stretch.", LB, { g: "thongminh" }),
  M("Which one can we SQUASH?", "playdough", ["a stone", "a metal key"], "Playdough is soft and can be squashed. A stone does not squash.", LB, { g: "thongminh" }),
  M("After we stop pulling a rubber band, it…", "goes back to its shape", ["stays flat forever", "turns into a rope"], "A rubber band is elastic: it goes back to its shape when we let go.", LB),
  M("Which words are about changing shape?", "squash, stretch, bend, twist", ["run, jump, swim, sleep", "hot, cold, warm, cool"], "We can change the shape of some things by squashing, stretching, bending or twisting.", LB),
  M("We bend a plastic ruler. This changes its…", "shape", ["colour", "name"], "Bending changes the shape of the ruler.", LB),
  M("A force can change the…", "shape of an object", ["name of an object", "colour of the sky"], "A force can change the shape of an object (also its speed and direction).", LB)
];
const CH4 = chang({ id: "c4", name: "Squash and Stretch Workshop", short: "Part III · Shape", date: "Worksheet Week 11 · Part III pictures A, B, C (squashing or stretching)", color: "#ff3fa4", icon: "crown",
  blurb: "Pictures A, B and C from the worksheet (cushion, rubber band, ball) in words: are they squashing or stretching? Then new pictures and questions about elastic things, bending and twisting.",
  secs: [["Same as worksheet Q11-13", A4.slice(0, 3), true], ["New pictures in words", A4.slice(3, 9), false], ["Which things change shape?", A4.slice(9), false]] });

// =====================================================================
// LEVEL 5 — RUBBER BAND LAB (worksheet Q14-21)
// =====================================================================
const BCTX = "The rubber band investigation: books pull on the band. Sticky notes measure how long the band is. 0 books = 1 sticky note, 1 book = 2 sticky notes, 2 books = 3 sticky notes, 3 books = 4 sticky notes.";
const RB = (q, right, wrongs, why, real, x) => M(q, right, wrongs, why, real ? WS + " · Part III rubber band" : LB, Object.assign({ ctx: BCTX, svg: bandSvg([1, 2, 3, 4]) }, x || {}));
const MEAN = (word, clue, why) => sp(`Type the word: ${clue}`, [word], why, WS + " · Part III words", { voc: word });
const A5 = [
  RB("How many sticky notes long is the band with 2 books?", "3", ["2", "4"], "The 2 books column shows 3 sticky notes.", true, { g: "tinhmat" }),
  RB("When we add more books, the rubber band gets…", "longer", ["shorter", "the same"], "More books → the band is longer (1, 2, 3, 4 sticky notes).", true),
  RB("Why? More books mean a bigger ___ on the band.", "pull", ["colour", "shape"], "More books give a bigger pull on the band, so it stretches more.", true, { g: "thongminh" }),
  M("Lola could not see a pattern in her results. Why? Her table: 0 books → 1 note, 3 books → 4 notes, 1 book → 2 notes, 2 books → 3 notes.", "Her results were not in order", ["She used the wrong books", "She measured in kilometres"], "Her rows were not in order (0, 3, 1, 2). Put the books in order 0, 1, 2, 3 and the pattern shows: 1, 2, 3, 4 sticky notes.", WS + " · Part III Lola", { g: "thongminh" }),
  MEAN("height", "How tall something is, from the bottom to the top.", "height = how tall something is."),
  MEAN("measure", "To find the size of something with a tool.", "measure = find the size with a tool (a ruler, sticky notes)."),
  MEAN("results", "The information we find after a test.", "results = what we find after a test."),
  MEAN("pattern", "Something that repeats in a way we can predict.", "pattern = a repeating order we can predict."),
  RB("With 3 books, how many sticky notes long is the band?", "4", ["3", "5"], "The 3 books column shows 4 sticky notes.", false, { g: "tinhmat" }),
  RB("With 0 books, how many sticky notes long is the band?", "1", ["0", "2"], "The 0 books column shows 1 sticky note (the band is not pulled).", false, { g: "tinhmat" }),
  RB("How many sticky notes longer is the band with 3 books than with 1 book?", "2", ["1", "3"], "4 − 2 = 2 sticky notes longer.", false, { g: "thongminh" }),
  RB("Each new book makes the band longer by about…", "1 sticky note", ["3 sticky notes", "0 sticky notes"], "The pattern: 1, 2, 3, 4 → each new book adds 1 sticky note.", false, { g: "thongminh" }),
  RB("If we added a 4th book, the band would be about ___ sticky notes long.", "5", ["4", "6"], "The pattern goes 1, 2, 3, 4, so the next number is 5.", false, { g: "thongminh" }),
  M("To find out if a pattern is true, scientists…", "measure and write down the results", ["guess without looking", "never test"], "Scientists measure, record the results in a table and look for a pattern.", LB),
  M("Why do we put the results in order in a table?", "so we can see the pattern", ["so the table looks long", "so we do not need a ruler"], "Putting results in order makes the pattern easy to see (Lola's mistake).", LB, { g: "thongminh" }),
  M("A rubber band pulled by a bigger weight gets…", "longer", ["shorter", "colder"], "A bigger pull stretches the band more.", LB)
];
const CH5 = chang({ id: "c5", name: "Rubber Band Lab", short: "Part III · Rubber band", date: "Worksheet Week 11 · rubber band investigation + Lola's results + word bank", color: "#ffd166", icon: "star",
  blurb: "The rubber band investigation in words and in a picture: books pull on the band, sticky notes measure its length. Then Lola's table, the four word-bank words (height, measure, results, pattern), and new questions where you find the pattern.",
  secs: [["Same as worksheet (rubber band + Lola)", A5.slice(0, 4), true], ["Same as worksheet (word bank)", A5.slice(4, 8), true], ["New questions · find the pattern", A5.slice(8), false]] });

// =====================================================================
// LEVEL 6 — BIKE SPEED (worksheet Q22-28)
// =====================================================================
const P4 = WS + " · Part IV changing speed";
const BK = (q, right, wrongs, why, real, x) => M(q, right, wrongs, why, real ? P4 : LB, Object.assign({ svg: BIKE, ctx: "Look at the bike. A = the handlebars with the brakes, B = the pedals, C = the back wheel." }, x || {}));
const A6 = [
  BK("Which letter shows the pedals?", "B", ["A", "C"], "B is the pedals (next to the middle of the bike).", true, { g: "tinhmat" }),
  BK("Which letter shows the brakes?", "A", ["B", "C"], "A is the handlebars with the brakes.", true, { g: "tinhmat" }),
  M("To go faster on a bike, we…", "push harder on the pedals", ["pull on the brakes", "stop pedalling"], "A bigger push on the pedals → faster.", P4),
  M("To go slower on a bike, we…", "pull on the brakes", ["push harder on the pedals", "turn the pedals"], "Pulling the brakes → slower.", P4),
  fill("To make a bike go ___ I push the pedals harder. (word bank: force, slower, faster)", ["faster"], "A harder push on the pedals makes the bike go faster.", P4, { g: "tinhmat" }),
  fill("To make a bike go ___ I use the brakes. (word bank: force, slower, faster)", ["slower"], "Using the brakes makes the bike go slower.", P4, { g: "tinhmat" }),
  fill("Pushing and braking are both examples of a ___. (word bank: force, slower, faster)", ["force"], "Pushing and pulling are forces.", P4, { g: "thongminh" }),
  BK("Which letter shows the wheel at the back?", "C", ["A", "B"], "C is the back wheel.", false, { g: "tinhmat" }),
  M("You are riding fast and you see a puddle. You want to slow down. What do you do?", "pull on the brakes", ["push harder on the pedals", "close your eyes"], "Brakes slow the bike down.", LB),
  M("You are riding slowly up a hill and you want to speed up. What do you do?", "push harder on the pedals", ["pull on the brakes", "stop pedalling"], "A bigger push on the pedals makes the bike faster.", LB),
  M("Using the brakes is a…", "pull", ["push", "pattern"], "We pull the brake handle: a pull (the brakes then slow the bike).", LB, { g: "thongminh" }),
  M("Pushing the pedals is a…", "push", ["pull", "shape"], "We push the pedals with our feet.", LB, { g: "thongminh" }),
  M("The bigger the push on the pedals, the ___ the bike goes.", "faster", ["slower", "never"], "A bigger push → a faster bike.", LB),
  M("If we stop pedalling and pull the brakes, the bike will…", "stop", ["fly", "go faster"], "Brakes make the bike go slower and stop.", LB),
  TF("Pulling the brakes makes a bike go faster.", false, "False — brakes make the bike go SLOWER.", LB),
  TF("Pedalling harder makes a bike go faster.", true, "True — a bigger push on the pedals makes it faster.", LB)
];
const CH6 = chang({ id: "c6", name: "Bike Speed Track", short: "Part IV · Speed", date: "Worksheet Week 11 · Part IV changing speed (pedals, brakes)", color: "#6ec6ff", icon: "crown",
  blurb: "The bike picture (A, B, C): pedals, brakes, going faster and slower, and the word-bank sentences (faster, slower, force). Then new questions about speeding up and slowing down.",
  secs: [["Same as worksheet Q22-28", A6.slice(0, 7), true], ["New questions · speed", A6.slice(7), false]] });

// =====================================================================
// LEVEL 7 — BALL: SPEED AND DIRECTION (worksheet Q29-35)
// =====================================================================
const P5 = WS + " · Part IV-V ball";
const MS = "Marcus pushes the ball towards Sofia. Sofia blows towards the ball. (Marcus on the left, Sofia on the right; the ball moves to the right and the air moves to the left.)";
const BALLR = "A ball is rolling to the right. A push from the top pushes down on the ball. The ball can follow line A (up and right), line B (straight on to the right) or line C (down and right).";
const A7 = [
  M("What happens to the ball?", "It goes slower.", ["It goes faster.", "It does not move."], "Sofia's air pushes AGAINST the moving ball, so the ball slows down. (On the worksheet Bool circled “It goes faster” — the teacher has not marked this sheet. Look at the arrows: the air comes towards the ball, the opposite way to its movement.)", P5, { ctx: MS, svg: BLOW, g: "thongminh" }),
  M("Can we change the speed of a ball without touching it?", "Yes, we can blow on it.", ["No, never.", "Only with our feet."], "Air from our mouth can push a light ball, so we can change its speed without touching it.", P5),
  M("The bigger the push, the ___ the ball moves.", "faster", ["slower", "never"], "A bigger push → faster.", P5),
  M("When we go one way and then turn to go a different way, we change our…", "direction", ["height", "shape"], "Turning changes the direction.", P5),
  M("What do we need to make a moving ball change direction?", "a force", ["a shadow", "a picture"], "A force (a push or a pull) is needed to change direction.", P5),
  M("Which line shows where the ball will go?", "C", ["A", "B"], "The push comes from the TOP and pushes DOWN, so the ball turns downwards: line C (down and right). Line B would mean no push at all. (On the worksheet Bool circled B — the teacher has not marked this sheet, and the sheet of 18/8 used the same rule.)", P5, { ctx: BALLR, svg: dirSvg("top"), g: "thongminh" }),
  M("A diagram has…", "labels and arrows", ["every tiny detail", "only words"], "A diagram has labels and arrows.", P5),
  M("A ball is rolling to the right. A push from the BOTTOM pushes up on the ball. Which line shows where the ball will go?", "A", ["B", "C"], "The push comes from the bottom and pushes UP, so the ball turns upwards: line A (up and right).", LB, { ctx: "The ball can follow line A (up and right), line B (straight on to the right) or line C (down and right).", svg: dirSvg("bottom"), g: "thongminh" }),
  M("A ball is rolling to the right. A push from the TOP pushes down on it. The ball…", "turns downwards", ["turns upwards", "goes straight on"], "A push from the top turns the ball downwards.", LB, { g: "thongminh" }),
  M("A ball is rolling to the right. Nobody touches it. It will probably…", "keep going the same way for a while", ["turn left at once", "jump up"], "With no new force, it keeps going the same way (then friction slows it).", LB),
  M("A strong wind blows against a rolling ball (the wind and the ball go in opposite directions). The ball…", "slows down", ["speeds up", "does not change"], "A force against the movement makes the ball slower.", LB, { g: "thongminh" }),
  M("A strong wind blows from behind a rolling ball (the wind and the ball go the same way). The ball…", "speeds up", ["slows down", "stops at once"], "A force in the same direction as the movement makes the ball faster.", LB, { g: "thongminh" }),
  M("A girl kicks a ball from the side. The ball changes its…", "direction", ["colour", "name"], "A push from the side changes the direction of the ball.", LB),
  M("A goalkeeper catches a fast ball. The ball…", "stops", ["gets faster", "becomes a bird"], "The goalkeeper's force makes the ball stop.", LB),
  TF("A force can change the speed of a moving ball.", true, "True — it can make it faster or slower.", LB),
  TF("A force can change the direction of a moving ball.", true, "True — a push from the side, top or bottom can turn the ball.", LB),
  TF("A push from the top makes a rolling ball go up.", false, "False — a push from the top turns the ball DOWN.", LB)
];
const CH7 = chang({ id: "c7", name: "Ball Direction Arena", short: "Part IV-V · Ball", date: "Worksheet Week 11 · Marcus and Sofia, changing direction, lines A B C", color: "#ff3fa4", icon: "star",
  blurb: "Marcus pushes the ball towards Sofia and Sofia blows towards it: does it go faster or slower? Then the ball with a push from the top: which line does it follow? Think about the arrows: the ball goes the way the push turns it. Two answers on this sheet looked wrong, so take your time.",
  secs: [["Same as worksheet Q29-35", A7.slice(0, 7), true], ["New questions · speed and direction", A7.slice(7), false]] });

// =====================================================================
// LEVEL 8 — UNIT 2 MIXED MOCK
// =====================================================================
const MX = "New question · Unit 2 mixed mock";
const A8 = [
  M("A push moves something…", "away from you", ["towards you", "nowhere"], "Push = away; pull = towards.", MX),
  M("Which one is a pull?", "opening a drawer towards you", ["kicking a ball", "pushing a door"], "A pull moves something towards you.", MX, { g: "thongminh" }),
  M("Which one is a push?", "kicking a ball", ["tug of war", "pulling a wagon"], "A kick pushes the ball away.", MX, { g: "thongminh" }),
  M("Which one changes the shape of a rubber band?", "stretching it", ["singing to it", "looking at it"], "Stretching changes its shape.", MX),
  M("Squashing a soft ball makes it…", "flatter", ["longer", "colder"], "Squashing flattens it.", MX),
  M("Stretching a rubber band makes it…", "longer", ["flatter", "colder"], "Stretching makes it longer.", MX),
  M("To make a bike go faster we…", "push harder on the pedals", ["pull the brakes", "stop pedalling"], "A bigger push on the pedals → faster.", MX),
  M("To make a bike stop we…", "pull the brakes", ["push the pedals", "ring the bell"], "Brakes slow the bike down and stop it.", MX),
  M("Which line shows where a ball rolling to the right goes when it is pushed from the top?", "down and right", ["up and right", "straight on"], "A push from the top turns the ball downwards.", MX, { g: "thongminh" }),
  M("Wind blows against a ball rolling the opposite way. The ball…", "goes slower", ["goes faster", "does not change"], "A force against the movement slows the ball.", MX, { g: "thongminh" }),
  M("A bigger push makes a paper rocket go…", "higher", ["lower", "sideways only"], "The harder we push, the higher the rocket goes.", MX),
  M("In the rubber band investigation, more books make the band…", "longer", ["shorter", "blue"], "A bigger pull stretches the band more.", MX),
  M("0 books → 1 note, 1 book → 2 notes, 2 books → 3 notes. The pattern is…", "one more note for each book", ["one fewer note for each book", "no pattern"], "Each book adds one sticky note: 1, 2, 3, 4.", MX, { g: "thongminh" }),
  M("Which three things can a force change?", "shape, speed and direction", ["colour, name and size of the sky", "only the weather"], "A force can change shape, speed and direction (LB Unit 2).", MX, { g: "thongminh" }),
  TF("A goalkeeper uses a push to stop the ball.", true, "True — a force can make a moving ball stop.", MX),
  TF("A heavy car needs a small force to move it.", false, "False — a heavy car needs a BIG force.", MX),
  sp("Type the word: Pushing and pulling are both kinds of ___.", ["force"], "force = a push or a pull.", MX, { voc: "force" }),
  sp("Type the word: We pull the ___ to slow the bike down.", ["brakes", "brake"], "brakes — careful with the letter R!" + VOCNOTE, MX, { voc: "brakes" })
];
const CH8 = chang({ id: "c8", name: "Unit 2 Champion Launch Tower", short: "Mixed mock", date: "Unit 2 mixed mock · all new questions", color: "#b98cff", icon: "crown",
  blurb: "A mixed practice like the Unit 2 review: push and pull, changing shape, speed, direction, the rubber band pattern and the paper rocket. Think about which way the force goes!",
  secs: [["Forces and shape", A8.slice(0, 6), false], ["Speed, direction and patterns", A8.slice(6), false]] });

const CHANGS = [CH1, CH2, CH3, CH4, CH5, CH6, CH7, CH8];
