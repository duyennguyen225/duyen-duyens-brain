// DATA FOR THE GAME "Sprout Lab — Science Week 10" (Bool, class 2CI3, Cambridge Primary Science Stage 2, Unit 4 Humans and Animals Grow: Check Your Progress, 13/11/2026).
// The WHOLE game is in English (Duyên 18/11/2026: Science is taught in English) — questions, answers, explanations, level names, buttons.
// SOURCES (named on every question in `ref`):
//   (1) School "weekly knowledge" table, week 10 (9–13/11): Science = Teeth (calcium, dairy, dentist, fluoride, toothpaste, gums, incisors, canines, molars, bite, grip, tear, chew, grind, wide, bumpy, roots),
//       Learner's Book 2 pp.115–122, Workbook 2 pp.57–58; Wellbeing = heart, heartbeat, exercise.  Screenshot saved in raw/bool/assets/2026-11-18-science-w10-w11/kt10.
//   (2) Worksheet WEEK 10 "Check your progress — Unit 4. Humans and Animals Grow" (13/11, MARKED by the teacher, 29/34, "Well done!").
//       Q1 4/4 · Q2 6/6 · Q3 4/4 · Q4 5/6 (lost: "Young animals are fully grown animals" — Bool first wrote True, crossed it out) · Q5 3/4 (lost part (d)) · Q6 3/6 (teeth matching) · Q7 4/4.
//   (3) Vault notes on Cambridge Science Stage 2 Learner's Book (growing, inheriting, fingerprints, keeping healthy, teeth) and the HK1 notice of 13/11.
// Levels: 1 = TOOTH WORD CHECK (week-10 table) · 2 = GROWING WORD CHECK · 3-7 = the 7 questions of worksheet Week 10 (same questions + new ones) · 8 = Unit 4 mixed mock.
// Each level has 15-20 questions. "Same as worksheet" sections (real) + "New question" sections (self-written, answers follow the book / worksheet).
// Answers of the "same as worksheet" questions are CONFIRMED by the teacher's marks. Pictures that cannot be shown here are redrawn as small SVG or described in words.

const GEMS = {
  canthan:   { name: "Careful Pink Gem",   color: "#ff3fa4", why: "typing every letter right" },
  kiennhan:  { name: "Patient Lilac Gem",  color: "#b98cff", why: "remembering the facts" },
  tinhmat:   { name: "Sharp-Eye Gold Gem", color: "#ffd166", why: "reading the details closely" },
  tinhtao:   { name: "Calm Blue Gem",      color: "#6ec6ff", why: "reading carefully and choosing right" },
  thongminh: { name: "Clever Jade Gem",    color: "#5eead4", why: "thinking it through" }
};

// ---------- question builders ----------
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

// ---------- small pictures ----------
// Tally chart: rows = [[label, number]]; groups of five drawn as four strokes crossed by a diagonal.
function tallySvg(rows) {
  const rh = 34, h = rows.length * rh + 24; let s = `<svg viewBox="0 0 320 ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tally chart" style="max-height:none"><rect x="1" y="1" width="318" height="${h - 2}" rx="8" fill="#fff" stroke="#555"/><text x="12" y="19" font-size="13" font-weight="700" fill="#222">Type</text><text x="110" y="19" font-size="13" font-weight="700" fill="#222">Tally</text>`;
  rows.forEach(([lab, n], r) => {
    const y = 24 + r * rh; s += `<line x1="1" y1="${y}" x2="319" y2="${y}" stroke="#999"/><text x="12" y="${y + 22}" font-size="14" fill="#222">${lab}</text>`;
    let x = 110, left = n;
    while (left > 0) { const k = Math.min(5, left); for (let i = 0; i < Math.min(k, 4); i++) s += `<line x1="${x + i * 7}" y1="${y + 6}" x2="${x + i * 7}" y2="${y + 28}" stroke="#222" stroke-width="2.4"/>`; if (k === 5) s += `<line x1="${x - 4}" y1="${y + 24}" x2="${x + 31}" y2="${y + 10}" stroke="#c00" stroke-width="2.4"/>`; x += 46; left -= k; }
  });
  return s + "</svg>";
}
// Fingerprint pictures (schematic): arch = nested hills, loop = nested U-turns opening to one side, whorl = circles.
function fpShape(type, ox) {
  let g = `<g transform="translate(${ox},6)" fill="none" stroke="#222" stroke-width="2.2" stroke-linecap="round"><ellipse cx="40" cy="52" rx="38" ry="50" stroke="#888" stroke-width="1" stroke-dasharray="3 3"/>`;
  if (type === "arch") for (let i = 0; i < 5; i++) g += `<path d="M10 ${92 - i * 4} Q40 ${20 + i * 15} 70 ${92 - i * 4}"/>`;
  if (type === "loop") for (let i = 0; i < 4; i++) { const x = 16 + i * 9, t = 20 + i * 11, bt = 84 - i * 11; g += `<path d="M72 ${t} H${x + 9} Q${x} ${t} ${x} ${t + 9} V${bt - 9} Q${x} ${bt} ${x + 9} ${bt} H72"/>`; }
  if (type === "whorl") for (let i = 0; i < 5; i++) g += `<ellipse cx="40" cy="52" rx="${34 - i * 7}" ry="${44 - i * 9}"/>`;
  return g + "</g>";
}
function fpSvg(order) { // order = ["arch","loop","whorl"] in the order they appear, labelled A B C
  let s = `<svg viewBox="0 0 270 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three fingerprints A B C" style="max-height:none"><rect x="1" y="1" width="268" height="128" rx="8" fill="#fff" stroke="#555"/>`;
  order.forEach((t, i) => { s += fpShape(t, 8 + i * 88) + `<text x="${48 + i * 88}" y="124" text-anchor="middle" font-size="14" font-weight="700" fill="#222">${"ABC"[i]}</text>`; });
  return s + "</svg>";
}
const FPQ = (type, order, pre) => { const pos = order.indexOf(type); return mc(`${pre} Which fingerprint is ${type === "arch" ? "an" : "a"} ${type} fingerprint?`, ["A", "B", "C"], pos,
  `${type === "arch" ? "An arch has ridges that rise like a hill." : type === "loop" ? "A loop has ridges that go in, turn round and come back out on the same side." : "A whorl has ridges that go round and round in circles."} That is picture ${"ABC"[pos]}.`, "Worksheet Week 10 Q7a · fingerprints", { svg: fpSvg(order), g: "tinhmat" }); };

// food pyramid (same colours as the one in the Learner's Book)
const PYR = `<svg viewBox="0 0 300 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Food pyramid with four layers" style="max-height:none">
<polygon points="150,8 187,62 113,62" fill="#ffb3c8" stroke="#555"/><polygon points="113,62 187,62 224,116 76,116" fill="#ffe08a" stroke="#555"/><polygon points="76,116 224,116 261,170 39,170" fill="#a8d8ff" stroke="#555"/><polygon points="39,170 261,170 290,224 10,224" fill="#9be7b0" stroke="#555"/>
<text x="150" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="#222">1</text><text x="150" y="104" text-anchor="middle" font-size="14" font-weight="700" fill="#222">2</text><text x="150" y="152" text-anchor="middle" font-size="15" font-weight="700" fill="#222">3</text><text x="150" y="204" text-anchor="middle" font-size="16" font-weight="700" fill="#222">4</text>
<text x="150" y="242" text-anchor="middle" font-size="11.5" fill="#222">top = layer 1 · bottom = layer 4</text></svg>`;

const WS = "Worksheet Week 10 (Unit 4 Check Your Progress, 29/34)";

// =====================================================================
// LEVEL 1 — TOOTH WORD CHECK (week 10 table)
// =====================================================================
const R1 = "Week 10 table · Science · Teeth vocabulary";
const V1 = [
  VOC("calcium", "Milk and cheese have ___ in them. It helps to make teeth strong.", "a material in dairy food that helps to make teeth strong (LB p.113)", R1),
  VOC("dairy", "Cheese, milk and yoghurt are ___ foods.", "food made from milk (LB p.113)", R1, ["dairy foods"]),
  VOC("dentist", "We visit the ___ twice a year so that someone checks our teeth.", "the person who looks after our teeth (LB p.113)", R1),
  VOC("fluoride", "Toothpaste has ___ in it. It helps to make teeth strong.", "a material in toothpaste that makes teeth strong (LB p.113)", R1),
  VOC("toothpaste", "Squeeze a little ___ on your toothbrush.", "what we put on the toothbrush", R1),
  VOC("gums", "Each tooth has roots that hold it in your ___.", "the pink part of the mouth around the teeth (LB p.115)", R1, ["gum"]),
  VOC("incisors", "The straight, sharp teeth at the front of the mouth are ___.", "the front teeth that bite food (LB p.115)", R1, ["incisor"]),
  VOC("canines", "The pointed teeth next to the front teeth are ___.", "the pointed teeth for gripping and tearing (LB p.115)", R1, ["canine"]),
  VOC("molars", "The wide teeth at the back of the mouth are ___.", "the back teeth for chewing and grinding (LB p.115)", R1, ["molar"]),
  VOC("bite", "Incisors help us to ___ into a sandwich.", "to cut into food with the front teeth (LB p.115)", R1),
  VOC("grip", "Canines ___ a piece of meat and hold it tight.", "to hold tightly (LB p.115: gripping and tearing)", R1),
  VOC("tear", "After gripping, canines ___ the food into pieces.", "to pull apart (LB p.115)", R1),
  VOC("chew", "We ___ our food many times before we swallow it.", "to crush food with the back teeth (LB p.115)", R1),
  VOC("grind", "Molars ___ hard food into small bits.", "to crush into very small pieces (LB p.115)", R1),
  VOC("wide", "A molar is ___ and flat on top. It is not narrow.", "not narrow (LB p.115)", R1),
  VOC("bumpy", "The top of a molar is ___, like a little hill. It is not smooth.", "not smooth (LB p.115)", R1),
  VOC("roots", "The part of a tooth under the gum is called its ___.", "the part of a tooth that fixes it in the gum (LB p.115)", R1, ["root"])
];
const CH1 = chang({ id: "c1", name: "Tooth Word Vault", short: "Vocab · Teeth", date: "Vocabulary check · week 10 table (Teeth)", color: "#ff3fa4", icon: "gem",
  blurb: "Spell all 17 words from the week 10 table: calcium, dairy, dentist, fluoride, toothpaste, gums, incisors, canines, molars, bite, grip, tear, chew, grind, wide, bumpy, roots. Each clue is a sentence with a blank. You get the first letter and the number of letters.",
  secs: [["Type the word from the clue", V1, false]] });

// =====================================================================
// LEVEL 2 — GROWING WORD CHECK (Unit 4 + wellbeing words)
// =====================================================================
const R2 = "Unit 4 Humans and Animals Grow · vocabulary";
const V2 = [
  VOC("baby", "The first stage of a human life is a ___.", "the stage before toddler: baby → toddler → child → teenager → adult → old age", R2),
  VOC("toddler", "A ___ is a very young child who is just learning to walk.", "the stage after baby and before child", R2),
  VOC("child", "At your age you are in the stage called a ___.", "the stage between toddler and teenager", R2),
  VOC("teenager", "A person aged 13 to 19 is a ___.", "the stage between child and adult", R2),
  VOC("adult", "A fully grown person is an ___.", "the stage after teenager", R2),
  VOC("young", "A baby animal is a ___ animal.", "not yet fully grown", R2),
  VOC("calf", "A baby elephant is called a ___.", "the young of an elephant", R2),
  VOC("chick", "A baby chicken is called a ___.", "the young of a chicken or a penguin", R2),
  VOC("cub", "A baby lion or tiger is called a ___.", "the young of a lion, tiger or bear", R2),
  VOC("inherit", "When a child gets freckles from Mum, we say the child will ___ them.", "to get a feature from your parents", R2, ["inherits", "inherited"]),
  VOC("freckles", "Small brown spots on the skin of the face are called ___.", "small brown spots on the skin", R2, ["freckle"]),
  VOC("fingerprint", "The pattern of lines on the tip of your finger is your ___.", "everyone has a different one: loop, whorl or arch", R2, ["fingerprints"]),
  VOC("arch", "One type of fingerprint has lines that rise like a hill. It is called an ___.", "fingerprint type with ridges shaped like a hill", R2),
  VOC("loop", "One type of fingerprint has lines that go in, turn round and come back out. It is a ___.", "fingerprint type with ridges that turn back", R2),
  VOC("whorl", "One type of fingerprint has circles that go round and round. It is a ___.", "fingerprint type with circles (spelling: w-h-o-r-l)", R2),
  VOC("tally", "We use a ___ chart and strokes in groups of five to count things.", "a chart that counts with strokes", R2),
  VOC("heart", "Your ___ pumps blood round your body. It is a muscle.", "the muscle that pumps blood", "Week 10 table · Wellbeing"),
  VOC("heartbeat", "When you run, your ___ gets faster. (one word)", "the beat of your heart; exercise makes it faster", "Week 10 table · Wellbeing", ["heart beat"]),
  VOC("exercise", "Running, swimming and jumping are all kinds of ___.", "using your muscles to move your body", "Week 10 table · Wellbeing", ["exercises"])
];
const CH2 = chang({ id: "c2", name: "Growing Word Vault", short: "Vocab · Growing", date: "Vocabulary check · Unit 4 words + Wellbeing (heart, heartbeat, exercise)", color: "#b98cff", icon: "star",
  blurb: "Spell 19 words: baby, toddler, child, teenager, adult, young, calf, chick, cub, inherit, freckles, fingerprint, arch, loop, whorl, tally, heart, heartbeat, exercise. Watch the tricky ones: toddler, teenager, whorl, heartbeat.",
  secs: [["Type the word from the clue", V2, false]] });

// =====================================================================
// LEVEL 3 — FOOD PYRAMID (worksheet Week 10, Q1 + Q2)
// =====================================================================
const FP = (food, how, why, real) => M(`${food}: how much should we eat?`, "eat " + how, ["eat lots", "eat some", "eat a little"].filter(x => x !== "eat " + how), why || `On the food pyramid: ${food} → eat ${how}.`, real ? WS + " · Q2" : "New question · food pyramid LB p.107", { g: "tinhmat" });
const LAYERS = ["Fats and sugars", "Proteins and dairy", "Carbohydrates", "Fruits and vegetables"];
const LY = (n, fact) => M(`Look at the pyramid. Layer ${n}${n === 1 ? " (the top)" : n === 4 ? " (the bottom)" : ""} is…`, LAYERS[n - 1], LAYERS.filter((x, i) => i !== n - 1).slice(0, 3), `${LAYERS[n - 1]} — ${fact} The teacher marked this label correct on worksheet Week 10.`, WS + " · Q1", { svg: PYR });
const A3 = [
  LY(1, "sweets, chocolate, butter and cake sit at the top: eat only a little."),
  LY(2, "meat, fish, eggs, beans and milk products: eat some."),
  LY(3, "bread, rice, potatoes, oats and pasta: eat lots."),
  LY(4, "fruit and vegetables are the biggest layer: eat lots."),
  FP("Leafy greens (like spinach)", "lots", "Vegetables are in the bottom layer: eat lots (teacher marked this correct).", true),
  FP("Bananas", "lots", "Fruit is in the bottom layer: eat lots (teacher marked this correct).", true),
  FP("Milk", "some", "Milk is a dairy food in the proteins-and-dairy layer: eat some (teacher marked this correct).", true),
  FP("Meat (ham or steak)", "some", "Meat is a protein: eat some (teacher marked this correct).", true),
  FP("Cake", "a little", "Cake has a lot of sugar and fat, at the top: eat a little (teacher marked this correct).", true),
  FP("Bread", "lots", "Bread is a carbohydrate: eat lots (teacher marked this correct).", true),
  FP("orange", "lots"), FP("egg", "some"), FP("candy", "a little"), FP("pasta", "lots"), FP("cheese", "some"), FP("chocolate", "a little"), FP("tomato", "lots")
];
const CH3 = chang({ id: "c3", name: "Pyramid Kitchen", short: "Q1-Q2 · Pyramid", date: "Worksheet Week 10 · Q1 label the pyramid + Q2 eat lots / some / a little", color: "#9be7b0", icon: "gem",
  blurb: "Do worksheet Week 10 questions 1 and 2 again (the four layers and six foods), then sort seven new foods: orange, egg, candy, pasta, cheese, chocolate, tomato. Remember: top = a little, middle = some, bottom = lots.",
  secs: [["Same as worksheet Q1 (layers)", A3.slice(0, 4), true], ["Same as worksheet Q2 (six foods)", A3.slice(4, 10), true], ["New foods", A3.slice(10), false]] });

// =====================================================================
// LEVEL 4 — SIGNS OF ILLNESS + TRUE / FALSE (worksheet Q3 + Q4)
// =====================================================================
const Q3 = WS + " · Q3 signs of illness", Q4 = WS + " · Q4 True or False";
const SIGN = (what, yes, why) => TF(`${what} is a common sign of illness.`, yes, why, Q3);
const A4 = [
  SIGN("Coughing", true, "Coughing is a common sign of illness (the teacher ticked the picture of the boy coughing)."),
  SIGN("Having a fever (a high temperature on the thermometer)", true, "A high temperature is a sign of illness (the thermometer picture was ticked)."),
  SIGN("Having a bad headache", true, "A headache is a sign of illness (the picture was ticked)."),
  SIGN("A runny nose (blowing your nose with a tissue)", true, "A runny nose is a sign of illness (the picture was ticked)."),
  TF("A child grows and becomes a toddler.", false, "A baby becomes a toddler, then a child. A child grows into a teenager, not a toddler. Order: baby → toddler → child → teenager → adult.", Q4),
  TF("Dairy foods like milk or cheese have calcium.", true, "True — calcium helps to make teeth strong (LB p.113).", Q4),
  TF("Birds have feathers.", true, "True — birds have feathers; mammals have hair or fur.", Q4),
  TF("You only need to wash your hands before going to the toilet.", false, "False — wash your hands before eating AND after going to the toilet. Read the word ONLY carefully.", Q4),
  TF("Keeping clean is a way to keep your body healthy.", true, "True — washing keeps germs away (LB p.109).", Q4),
  TF("Young animals are fully grown animals.", false, "FALSE — young animals are not fully grown yet. They grow into adults. (On worksheet Week 10 Bool first wrote True, crossed it out, and lost the mark.) Young ≠ fully grown.", Q4, { g: "thongminh" }),
  TF("A calf is a fully grown elephant.", false, "False — a calf is a YOUNG elephant. A fully grown elephant is an adult.", "New question · young and fully grown", { g: "thongminh" }),
  TF("A fully grown cat is an adult cat.", true, "True — fully grown means it has stopped growing taller (an adult).", "New question · young and fully grown"),
  TF("Young animals grow into adult animals.", true, "True — young animals grow up and become fully grown adults.", "New question · young and fully grown"),
  TF("You only need to brush your teeth when they hurt.", false, "False — brush twice a day, every day, not only when they hurt. Read the word ONLY carefully.", "New question · teeth care"),
  TF("Germs are big and easy to see.", false, "False — germs are too small to see (LB p.108).", "New question · germs"),
  TF("You should wash your hands before you eat.", true, "True — this stops germs getting into your body (LB p.109).", "New question · germs"),
  TF("Feeling very hot with a high temperature can be a sign of being ill.", true, "True — a fever is a sign of illness.", "New question · illness")
];
const CH4 = chang({ id: "c4", name: "Doctor's True-False Room", short: "Q3-Q4 · Illness", date: "Worksheet Week 10 · Q3 signs of illness + Q4 True or False", color: "#ff3fa4", icon: "star",
  blurb: "Four signs of illness, then the six True/False sentences from worksheet Week 10 (the one Bool missed: young animals are NOT fully grown), then new sentences about young animals, germs and hand washing. Read each sentence slowly, especially words like only and fully.",
  secs: [["Same as worksheet Q3 (signs of illness)", A4.slice(0, 4), true], ["Same as worksheet Q4 (True or False)", A4.slice(4, 10), true], ["New sentences", A4.slice(10), false]] });

// =====================================================================
// LEVEL 5 — INHERITED FEATURES (worksheet Q5)
// =====================================================================
const FAMW = "Family picture on the worksheet: Dad and Mum, and their three children Liza, Jim and Aron. Mum has freckles. Jim has freckles. Dad and Aron have darker skin; Mum, Liza and Jim have lighter skin.";
const Q5 = WS + " · Q5 family diagram";
const FAM = (f, q, right, wrongs, why) => M(q, right, wrongs, why, "New question · inheriting features", { ctx: f, g: "thongminh" });
const A5 = [
  M("Who has inherited freckles from Mum?", "Jim", ["Aron", "Dad"], "Mum has freckles and so does Jim → Jim inherited freckles from Mum (teacher ticked this).", Q5, { ctx: FAMW, g: "tinhmat" }),
  M("Who has inherited skin colour from Dad?", "Aron", ["Jim", "Liza"], "Dad and Aron have darker skin → Aron inherited his skin colour from Dad (teacher ticked this).", Q5, { ctx: FAMW, g: "tinhmat" }),
  M("Liza has inherited her nose shape from…", "Dad", ["Mum", "Jim"], "On the worksheet the teacher ticked: Liza has inherited her nose shape from Dad.", Q5, { ctx: FAMW }),
  M("Mouth shape from Mum: which children have inherited it?", "Aron and Liza", ["Liza only", "Jim only"], "The teacher wrote Aron, Liza: BOTH children inherited their mouth from Mum. One feature can be inherited by more than one child — read the question: who? (Bool wrote only one name and lost a mark.)", Q5, { ctx: FAMW, g: "tinhmat" }),
  M("Inherit means to…", "get a feature from your parents", ["learn a song from a teacher", "find a toy in a box"], "To inherit is to get a feature, like freckles or hair, from your parents.", "New question · inheriting features"),
  FAM("Mum has curly hair. Dad has straight hair. Their daughter Ana has curly hair.", "Ana's curly hair is inherited from…", "Mum", ["Dad", "a hairdresser"], "Mum has curly hair and Dad does not, so Ana inherited it from Mum."),
  FAM("Dad has freckles. Mum has no freckles. Their son Leo has freckles.", "Leo's freckles are inherited from…", "Dad", ["Mum", "his teacher"], "Only Dad has freckles, so Leo inherited them from Dad."),
  FAM("Mum has freckles. Her two daughters, Mia and Eva, both have freckles. Dad has none.", "Who has inherited freckles from Mum?", "both Mia and Eva", ["only Mia", "only Eva"], "Mum has freckles and both daughters have them → both children inherited freckles from Mum. More than one child can inherit the same feature (like worksheet Q5d)."),
  FAM("Dad has a round nose. His sons Tom and Max both have round noses.", "How many children inherited Dad's round nose?", "two — Tom and Max", ["one — Tom only", "none"], "Both sons have Dad's round nose, so two children inherited it: more than one child can inherit a feature from the same parent."),
  FAM("Dad has big ears. Mum has small ears. Their baby has big ears.", "The baby's big ears are inherited from…", "Dad", ["Mum", "the doctor"], "Dad has big ears, so the baby inherited them from Dad."),
  FAM("Mum and Dad both have dark hair. Their two children, Sam and Zoe, both have dark hair.", "Can two children inherit the same feature from their parents?", "Yes, both can inherit it", ["No, only one child can", "No, children never inherit hair colour"], "Yes. Sam and Zoe can both inherit dark hair. One feature can go to more than one child (like mouth shape in worksheet Q5d)."),
  M("A child looks…", "similar to the parents but not the same", ["exactly the same as the parents", "totally different from the parents"], "Children are similar to their parents but not identical. They get some features from Dad and some from Mum.", "New question · inheriting features", { g: "tinhmat" }),
  M("Identical twins look…", "exactly the same", ["very different", "like their grandma only"], "Identical twins inherit the same features, so they look the same.", "New question · inheriting features"),
  FAM("A child gets some features from Dad and some from Mum.", "A child inherits features from…", "both Mum and Dad", ["only Dad", "only Mum"], "A child gets some features from Dad and some from Mum — both parents."),
  M("Which of these can we inherit from our parents?", "freckles", ["a haircut", "a school bag"], "Freckles are inherited. A haircut and a school bag are not features that we inherit.", "New question · inheriting features", { g: "thongminh" }),
  M("Which of these is a feature we can inherit?", "the shape of our nose", ["our favourite song", "the language we speak at school"], "The shape of the nose is inherited from parents. A favourite song is not a body feature.", "New question · inheriting features", { g: "thongminh" }),
  FAM("Mum has freckles. Dad has freckles. Their daughter has no freckles.", "Are children always exactly like their parents?", "No — children can be different in some ways", ["Yes, always exactly the same", "Yes, but only girls"], "Children are similar but not identical; they can be different in some ways, like freckles here."),
  FAM("Dad has darker skin. Mum has lighter skin. Their son Ben has darker skin.", "Ben's skin colour is inherited from…", "Dad", ["Mum", "his friend"], "Ben has darker skin like Dad, so he inherited it from Dad.")
];
const CH5 = chang({ id: "c5", name: "Family Features Lab", short: "Q5 · Inheriting", date: "Worksheet Week 10 · Q5 who inherited what", color: "#6ec6ff", icon: "crown",
  blurb: "Do worksheet Week 10 question 5 again: who has inherited freckles, skin colour, nose and mouth? Remember part (d): more than one child can inherit the same feature. Then new families where you decide who the feature comes from.",
  secs: [["Same as worksheet Q5 (a)-(d)", A5.slice(0, 4), true], ["New questions · inheriting", A5.slice(4), false]] });

// =====================================================================
// LEVEL 6 — TEETH MATCH (worksheet Q6)
// =====================================================================
const Q6 = WS + " · Q6 teeth";
const TEETH = [["incisors", "straight and sharp at the top", "biting"], ["canines", "pointed", "gripping and tearing"], ["molars", "wide and bumpy", "chewing and grinding"]];
const A6 = [
  M("Which tooth is straight and sharp at the top?", "Incisors", ["Canines", "Molars"], "Incisors are straight and sharp at the top (LB p.115).", Q6, { g: "tinhmat" }),
  M("Which tooth is pointed?", "Canines", ["Incisors", "Molars"], "Canines are pointed (LB p.115).", Q6, { g: "tinhmat" }),
  M("Which tooth is wide and bumpy?", "Molars", ["Incisors", "Canines"], "Molars are wide and bumpy (LB p.115).", Q6, { g: "tinhmat" }),
  M("Incisors are used for…", "biting", ["chewing and grinding", "gripping and tearing"], "Incisors bite food (LB p.115). On worksheet Week 10 the teacher drew the correct lines: incisors → biting.", Q6),
  M("Canines are used for…", "gripping and tearing", ["biting", "chewing and grinding"], "Canines grip and tear food (LB p.115). Canines → gripping and tearing.", Q6),
  M("Molars are used for…", "chewing and grinding", ["biting", "gripping and tearing"], "Molars chew and grind food (LB p.115). Molars → chewing and grinding.", Q6),
  M("Which teeth do you use to bite into an apple?", "incisors", ["molars", "canines"], "Biting = incisors (front teeth).", "New question · teeth LB p.115", { g: "thongminh" }),
  M("Which teeth do you use to tear a piece of meat?", "canines", ["incisors", "molars"], "Gripping and tearing = canines (pointed teeth).", "New question · teeth LB p.115", { g: "thongminh" }),
  M("Which teeth do you use to chew and grind rice?", "molars", ["canines", "incisors"], "Chewing and grinding = molars (back teeth, wide and bumpy).", "New question · teeth LB p.115", { g: "thongminh" }),
  TF("Molars are only at the front of the mouth.", false, "False — molars are at the BACK. Read the word ONLY carefully: the front teeth are incisors.", "New question · teeth LB p.115"),
  M("Where in the mouth are the molars?", "at the back", ["at the front", "on the tongue"], "Molars are the wide, bumpy teeth at the back of the mouth (LB p.115).", "New question · teeth LB p.115"),
  M("The part of a tooth under the gum is the…", "root", ["bump", "bite"], "Roots fix a tooth in the gum (LB p.115).", "New question · teeth LB p.115"),
  fill("Children have ___ baby teeth. (type a number)", ["20", "twenty"], "LB p.115: children have 20 baby teeth.", "New question · teeth LB p.115"),
  fill("Adults have ___ teeth. (type a number)", ["32", "thirty-two", "thirty two"], "LB p.115: adults have 32 teeth.", "New question · teeth LB p.115"),
  M("How many main types of teeth do humans have?", "3", ["2", "4"], "Three: incisors, canines and molars (LB p.115).", "New question · teeth LB p.115"),
  M("How often should we brush our teeth?", "twice a day", ["once a week", "only after sweets"], "Brush your teeth twice a day for two minutes (LB p.113).", "New question · teeth LB p.113", { g: "tinhmat" }),
  M("Which food has calcium and helps teeth?", "milk", ["candy", "cola"], "Milk and other dairy foods have calcium (LB p.113).", "New question · teeth LB p.113"),
  M("Fluoride in toothpaste helps to make teeth…", "strong", ["sticky", "yellow"], "Fluoride helps to make teeth strong (LB p.113).", "New question · teeth LB p.113")
];
const CH6 = chang({ id: "c6", name: "Tooth Match Studio", short: "Q6 · Teeth match", date: "Worksheet Week 10 · Q6 match teeth to their jobs", color: "#ffd166", icon: "star",
  blurb: "On worksheet Week 10 the matching lines for incisors, canines and molars were the hardest part (3 out of 6). Match each tooth to its shape and to its job: biting, gripping and tearing, chewing and grinding. Then new questions about baby teeth, adult teeth and brushing.",
  secs: [["Same as worksheet Q6 (shape + job)", A6.slice(0, 6), true], ["New questions · tooth jobs and care", A6.slice(6), false]] });

// =====================================================================
// LEVEL 7 — FINGERPRINTS AND TALLY (worksheet Q7)
// =====================================================================
const Q7 = WS + " · Q7 Zara's fingerprints";
const ZARA = tallySvg([["Arch", 8], ["Loop", 4], ["Whorl", 6]]);
const ZCTX = "Zara and her class look at their fingerprints with a magnifying glass. Each child has one thumbprint counted in the tally chart.";
const NEWT = tallySvg([["Arch", 3], ["Loop", 9], ["Whorl", 5]]);
const NCTX = "Another class makes a tally chart of its fingerprints. Each child has one thumbprint counted.";
const T3 = tallySvg([["Cat", 7], ["Dog", 10], ["Fish", 2]]);
const A7 = [
  FPQ("arch", ["loop", "whorl", "arch"], ZCTX),
  M("How many children have a whorl fingerprint?", "6", ["5", "7"], "Count the whorl row: one group of 5 (four strokes and a diagonal) plus 1 stroke = 6 (teacher ticked 6 children).", Q7, { ctx: ZCTX, svg: ZARA, g: "tinhmat" }),
  M("Which type of fingerprint is the most common in Zara's class?", "Arch", ["Loop", "Whorl"], "Arch has 8, loop 4, whorl 6 → arch is the most common (teacher ticked Arch).", Q7, { ctx: ZCTX, svg: ZARA, g: "tinhmat" }),
  M("How many more children have an arch than a loop?", "4", ["2", "12"], "8 − 4 = 4 more children have an arch than a loop (teacher ticked 4).", Q7, { ctx: ZCTX, svg: ZARA, g: "thongminh" }),
  FPQ("loop", ["whorl", "arch", "loop"], "Look at the three pictures."),
  FPQ("whorl", ["arch", "whorl", "loop"], "Look at the three pictures."),
  FPQ("arch", ["whorl", "arch", "loop"], "Look again."),
  FPQ("whorl", ["loop", "arch", "whorl"], "Look again."),
  M("How many children have a loop fingerprint?", "9", ["8", "10"], "One group of 5 plus four strokes = 9.", "New question · tally", { ctx: NCTX, svg: NEWT, g: "tinhmat" }),
  M("Which type is the most common here?", "Loop", ["Arch", "Whorl"], "Loop 9, whorl 5, arch 3 → loop is most common.", "New question · tally", { ctx: NCTX, svg: NEWT }),
  M("How many children are there altogether?", "17", ["16", "18"], "3 + 9 + 5 = 17.", "New question · tally", { ctx: NCTX, svg: NEWT, g: "thongminh" }),
  M("How many more children have a loop than a whorl?", "4", ["3", "5"], "9 − 5 = 4.", "New question · tally", { ctx: NCTX, svg: NEWT, g: "thongminh" }),
  M("Which type is the least common here?", "Arch", ["Loop", "Whorl"], "Arch has only 3, the smallest number.", "New question · tally", { ctx: NCTX, svg: NEWT }),
  M("How many children chose a dog?", "10", ["9", "11"], "Two groups of 5 = 10.", "New question · tally", { ctx: "A class votes for its favourite pet. Each child votes once.", svg: T3 }),
  M("How many fewer children chose a fish than a cat?", "5", ["4", "9"], "7 − 2 = 5.", "New question · tally", { ctx: "A class votes for its favourite pet. Each child votes once.", svg: T3, g: "thongminh" }),
  sp("Type the tool: We look at our fingerprints with a magnifying ___.", ["glass"], "A magnifying glass makes small things look bigger (worksheet Q7: Zara and her class look at their fingerprints with a magnifying glass).", "New question · fingerprints", { voc: "glass" })
];
const CH7 = chang({ id: "c7", name: "Fingerprint Detective Desk", short: "Q7 · Fingerprints", date: "Worksheet Week 10 · Q7 fingerprints + tally chart", color: "#ff3fa4", icon: "crown",
  blurb: "Find the arch, loop and whorl, and read Zara's tally chart (arch 8, loop 4, whorl 6): how many, which is most common, how many more. Then new fingerprint pictures and a new tally chart. Count each group of five carefully.",
  secs: [["Same as worksheet Q7", A7.slice(0, 4), true], ["New pictures and tally charts", A7.slice(4), false]] });

// =====================================================================
// LEVEL 8 — UNIT 4 MIXED MOCK
// =====================================================================
const MX = "New question · Unit 4 mixed mock";
const A8 = [
  M("Put the stages in order from youngest to oldest.", "baby, toddler, child, teenager, adult", ["baby, child, toddler, teenager, adult", "toddler, baby, child, adult, teenager"], "Baby → toddler → child → teenager → adult. A toddler comes BEFORE a child — so a child does not become a toddler (worksheet Q4).", MX, { g: "thongminh" }),
  TF("A toddler is older than a child.", false, "False — a toddler is younger than a child.", MX),
  M("Which stage are you in now?", "child", ["toddler", "teenager"], "A 7-year-old is a child.", MX),
  M("A baby lion is called a…", "cub", ["calf", "chick"], "Young lion = cub; young elephant = calf; young chicken = chick.", MX),
  M("A baby elephant is called a…", "calf", ["cub", "chick"], "Calf = young elephant.", MX),
  TF("A young animal is already fully grown.", false, "False. Young animals are not fully grown. They grow into adults. (The mark Bool lost on worksheet Week 10.)", MX, { g: "thongminh" }),
  M("A fully grown animal is…", "an adult", ["a baby", "young"], "Fully grown = adult.", MX),
  M("Which feature can a child inherit?", "freckles", ["homework", "a toothbrush"], "Freckles can be inherited; homework and a toothbrush are things, not features.", MX, { g: "thongminh" }),
  M("Which fingerprint has circles that go round and round?", "whorl", ["arch", "loop"], "Whorl = circles; loop = ridges that turn back; arch = hill shape.", MX),
  M("Which food group is at the top of the pyramid?", "Fats and sugars", ["Carbohydrates", "Fruits and vegetables"], "The top layer: eat only a little.", MX),
  M("Which food group is at the bottom of the pyramid?", "Fruits and vegetables", ["Fats and sugars", "Proteins and dairy"], "The bottom layer is the biggest: eat lots.", MX),
  M("Your heart is a…", "muscle", ["germ", "tooth"], "The heart is a muscle that pumps blood. Exercise is good for it.", MX),
  M("When you run fast, your heartbeat gets…", "faster", ["slower", "stops"], "Exercise makes the heartbeat faster.", MX),
  M("Which teeth do you use to chew and grind?", "molars", ["canines", "incisors"], "Molars chew and grind.", MX),
  M("Which teeth do you use to bite?", "incisors", ["molars", "canines"], "Incisors bite.", MX),
  TF("You should wash your hands only before you eat.", false, "False — also after going to the toilet. Careful with the word only!", MX),
  sp("Type the word: Milk, cheese and yoghurt are ___ foods.", ["dairy"], "dairy = food made from milk; dairy foods have calcium.", MX, { voc: "dairy" }),
  sp("Type the word: A bird has ___ and a mammal has hair or fur.", ["feathers", "feather"], "feathers — careful with the letter R!" + VOCNOTE, MX, { voc: "feathers" })
];
const CH8 = chang({ id: "c8", name: "Unit 4 Champion Greenhouse", short: "Mixed mock", date: "Unit 4 mixed mock · all new questions", color: "#b98cff", icon: "crown",
  blurb: "A mixed practice like the Check Your Progress: growing stages, young and fully grown, inherited features, fingerprints, the food pyramid, heart and exercise, teeth. Take your time on the words young, fully and only.",
  secs: [["Growing", A8.slice(0, 8), false], ["Mixed Unit 4", A8.slice(8), false]] });

const CHANGS = [CH1, CH2, CH3, CH4, CH5, CH6, CH7, CH8];
