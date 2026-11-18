// DATA FOR THE GAME "Smile Clinic — Science Weeks 8-9" (Bool, class 2CI3, Cambridge Primary Science Stage 2, Unit 4.4 Keeping healthy + 4.5 Teeth).
// The WHOLE game is in English (Duyên 18/11/2026: Science is taught in English) — questions, answers, explanations, level names, buttons.
// SOURCES (named on every question in `ref`):
//   (1) School "weekly knowledge" table, week 8 (26–30/10): Science = Healthy eating + Being ill, Learner's Book 2 pp.106–109, Workbook 2 pp.51–52, vocabulary + teacher requirements.
//   (2) HK1 revision notice 13/11, section I.B.3 (Keeping healthy, Teeth) — Science exam Tuesday 8/12/2026.
//   (3) Worksheet Week 8 (Keeping healthy, /31 — done and MARKED by the teacher, uploaded 18/11: Q1 6/6, Q2 13/14, Q3 6/6, Q4 5/5; the corner score is hard to read, the parts add up to 30/31) + worksheet Week 9 (Teeth, pencil, NOT yet marked by the teacher).
//   (4) Cambridge Science Stage 2: Learner's Book (LB) pp.106–117 (4.4, 4.5), Workbook (WB) pp.53–58 in the sample copy in the vault.
//   Snapshots: raw/bool/2026-11-17-science-week1-5-week8-9-sach-cam-drive-snapshot.md, raw/bool/2026-11-18-science-tuan8-9-doi-chieu-bang-tuan-va-noi-dung-hk1-snapshot.md.
// Levels 1-3 = VOCABULARY CHECK (type the word from an English clue; covers every word in the HK1 notice + week 8 table) · 4-6 = Week 8 · 7-8 = Week 9 · 9 = HK1 mixed.
// Each level has 15-20 questions. "Same as worksheet / book" sections (real) + "New question" sections (self-written; every explanation names the book page).
// The book has no answer key: answers follow the sentences of the Learner's Book; every Week 8 answer is confirmed by the teacher's marks; answers for new questions follow the Learner's Book.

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
// M: puts the right answer at a position spread by a hash of the question (fixed, not random) so A/B/C is not always the same
const HSH = s => String(s).split("").reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const M = (q, right, wrongs, why, ref, x) => { const pos = HSH(q) % (wrongs.length + 1), o = wrongs.slice(); o.splice(pos, 0, right); return mc(q, o, pos, why, ref, x); };
const TF = (q, truth, why, ref, x) => mc(q, ["True", "False"], truth ? 0 : 1, why, ref, Object.assign({ g: "tinhmat" }, x || {}));
// VOC: spelling question. The clue is in English with a blank. Words with the letter r get a reminder (on old worksheets the teacher corrected cust → crust, feathes → feathers).
const VOCNOTE = " Careful with the letter R — it is easy to leave it out (crust, feathers).";
const VOC = (word, clue, mean, ref, acc, extra) => sp(`Type the word: ${clue}`, [word].concat(acc || []), `${word} = ${mean}.` + (/r/.test(word) ? VOCNOTE : "") + (extra || ""), ref, { voc: word });

// ---------- food triangle picture (LB p.107) ----------
const TRI = `<svg viewBox="0 0 300 262" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Food triangle: eat a little, eat some, eat lots" style="max-height:none">
<polygon points="150,10 192.25,75 107.75,75" fill="#ffb3c8" stroke="#555"/><polygon points="107.75,75 192.25,75 234.5,140 65.5,140" fill="#ffe08a" stroke="#555"/><polygon points="65.5,140 234.5,140 280,210 20,210" fill="#9be7b0" stroke="#555"/>
<text x="150" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#222">eat a little</text>
<text x="150" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#222">eat some</text>
<text x="150" y="182" text-anchor="middle" font-size="15" font-weight="700" fill="#222">eat lots</text>
<text x="150" y="232" text-anchor="middle" font-size="11.5" fill="#222">a little: sweets, chocolate, butter, cake</text>
<text x="150" y="246" text-anchor="middle" font-size="11.5" fill="#222">some: protein (egg, fish, steak) + dairy (milk)</text>
<text x="150" y="260" text-anchor="middle" font-size="11.5" fill="#222">lots: carbohydrates, fruit, vegetables</text></svg>`;

const WK8 = "Week 8 table · LB pp.106–109", WK9 = "Worksheet Week 9 (Teeth)", HK = "HK1 notice · Science 4.4";
const HK5 = "HK1 notice · Science 4.5";
const P8 = "Worksheet Week 8 (Keeping healthy)";

function chang(o) {
  const items = [], sections = [];
  o.secs.forEach(([name, list, real]) => { const a = items.length; list.forEach(it => { it.real = !!real; items.push(it); }); sections.push([name, a, items.length]); });
  items.forEach((it, i) => { it.n = i + 1; it.id = o.id + "-" + (i + 1); });
  return Object.assign({}, o, { items, sections });
}

// =====================================================================
// LEVEL 1 — VOCABULARY 4.4 (A): food and diet
// =====================================================================
const R1 = HK + " · vocabulary";
const V1 = [
  VOC("diet", "The food we eat every day is called our ___.", "all the food we eat — “The food we eat is called our diet” (LB p.107)", R1),
  VOC("healthy", "Food that is good for us is called ___ food.", "good for our body — “Food that is good for us is called healthy food” (LB p.107)", R1),
  VOC("unhealthy", "The opposite of healthy. Food that is not good for us is ___.", "not good for us (un- means not)", R1),
  VOC("sugar", "Candy, cakes and ice cream have lots of ___. It tastes sweet.", "the sweet part of candy and cake (top of the food triangle: eat a little)", R1),
  VOC("fat", "Butter is a kind of ___. We should eat only a little.", "oily part of food such as butter (top of the food triangle)", R1),
  VOC("protein", "Eggs, fish and steak give us ___.", "the food group of eggs, fish and meat (eat some)", R1),
  VOC("carbohydrates", "Rice, bread and pasta are ___.", "the food group of rice, bread, pasta and potatoes (eat lots). The worksheet writes Carbohydrate, the notice writes carbohydrates", R1, ["carbohydrate"]),
  VOC("dairy product", "Milk and cheese are ___ ___. (2 words)", "food made from milk. Worksheet Week 8 uses Dairy product as a food group (eat some)", R1, ["dairy products", "dairy foods", "dairy food"]),
  VOC("fruit", "An apple, a banana and a pear are all ___.", "fruit (bottom of the food triangle: eat lots)", R1),
  VOC("vegetable", "A carrot is a ___.", "vegetable (bottom of the food triangle: eat lots)", R1, ["vegetables"]),
  VOC("sweets", "Candy and lollipops are ___. We should eat only a little.", "sugary food", R1, ["sweet"]),
  VOC("energy", "Food gives our body ___ so we can run and play.", "the power our body needs (a word in the week 8 table)", WK8),
  VOC("nutrients", "A healthy diet gives our body the ___ it needs.", "the good things in food that our body needs (a word in the week 8 table)", WK8, ["nutrient"]),
  VOC("food triangle", "The ___ ___ shows how much of each type of food we should eat. (2 words)", "the picture that shows eat a little / eat some / eat lots (LB p.107)", R1, ["food pyramid"]),
  M("Which word means “the food we eat”?", "diet", ["exercise", "germs"], "Food that is good for us is called healthy food… The food we eat is called our diet (LB p.107).", R1),
  M("The food triangle shows…", "how much of each type of food we should eat", ["how fast food cooks", "where food grows"], "“This food triangle shows how much of each type of food we should eat” (LB p.107).", R1),
  M("If we do not have a healthy diet, our bodies might not get ___. This is one way we can become ill.", "what they need", ["more germs", "a headache"], "LB p.107: “If we do not have a healthy diet our bodies might not get what they need. This is one way we can become ill.”", R1, { g: "tinhmat" })
];
const CH1 = chang({ id: "c1", name: "Food Word Vault", short: "Vocab 4.4 · A", date: "Vocabulary check · Healthy eating (week 8 table + HK1 notice)", color: "#ff3fa4", icon: "gem",
  blurb: "Spell 14 words about food and diet: diet, healthy, unhealthy, sugar, fat, protein, carbohydrates, dairy product, fruit, vegetable, sweets, energy, nutrients, food triangle. Each clue is a sentence with a blank. You get the first letter and the number of letters as a hint.",
  secs: [["Type the word from the clue", V1.slice(0, 14), false], ["Understand the book", V1.slice(14), false]] });

// =====================================================================
// LEVEL 2 — VOCABULARY 4.4 (B): being ill and keeping healthy
// =====================================================================
const R2 = HK + " · vocabulary";
const V2 = [
  VOC("sick", "When we feel ___ or have a headache, we say we are ill.", "feeling unwell — “When we feel sick or have a headache we say we are ill” (LB p.108)", R2),
  VOC("ill", "Nobody feels good all the time. When we feel sick, we say we are ___.", "not well (LB p.108)", R2),
  VOC("illness", "When we are ill, we have an ___.", "being ill — “we are ill or we have an illness” (LB p.108)", R2),
  VOC("sickness", "sick → ___ (a noun that ends in -ness, like illness)", "the noun for being sick (a word in the HK1 notice)", R2),
  VOC("germs", "Living things that are too small to see and can make us ill are called ___.", "tiny living things that can make us ill — “Germs are living things that are too small to see” (LB p.108)", R2, ["germ"]),
  VOC("clean", "We wash after exercising to keep ___.", "not dirty — “We need to wash after exercising to keep clean” (LB p.110)", R2),
  VOC("headache", "A pain in your head is a ___.", "pain in the head", R2),
  VOC("stomachache", "A pain in your tummy is a ___.", "pain in the tummy", R2),
  VOC("fever", "A body temperature that is higher than normal is a ___.", "Worksheet Week 8: “A higher body temperature than normal”", R2),
  VOC("runny nose", "When our nose drips, we have a ___ ___. (2 words)", "Worksheet Week 8: “When our nose drips”", R2),
  VOC("cough", "When your throat feels tickly, you ___.", "Worksheet Week 8: “your throat feels tickly”", R2),
  VOC("tiredness", "Feeling very sleepy and not having much energy is called ___. (noun)", "Worksheet Week 8: “sleepy and not having much energy”", R2),
  VOC("thermometer", "We use a ___ to measure our temperature.", "the tool for measuring temperature (Worksheet Week 8, question 3b)", R2),
  VOC("temperature", "A thermometer measures how hot or cold our body is. It measures our body ___.", "how hot or cold something is", R2),
  VOC("sweat", "Exercising makes us ___.", "water that comes out of our skin when we are hot — “Exercising makes us sweat” (LB p.110)", R2),
  VOC("muscles", "Exercise makes our ___ stronger.", "the parts of the body we use to move — “Exercise… makes our muscles stronger” (LB p.110)", R2, ["muscle"]),
  VOC("heart", "Your ___ is a muscle.", "the muscle that pumps blood — “Your heart is a muscle” (LB p.110)", R2),
  VOC("exercise", "Running, swimming and playing football are all kinds of ___.", "using our muscles to move our bodies (LB p.110)", R2),
  M("Germs are living things that are ___.", "too small to see", ["very big", "made of metal"], "LB p.108: “Germs are living things that are too small to see. Some germs can make us ill.”", R2, { g: "tinhmat" })
];
const CH2 = chang({ id: "c2", name: "Feeling Ill Word Vault", short: "Vocab 4.4 · B", date: "Vocabulary check · Being ill, exercise, clean (week 8 table + HK1 notice)", color: "#6ec6ff", icon: "star",
  blurb: "Spell 18 words about being ill and keeping healthy: ill, illness, sick, sickness, germs, clean, headache, stomachache, fever, runny nose, cough, tiredness, thermometer, temperature, sweat, muscles, heart, exercise.",
  secs: [["Type the word from the clue", V2.slice(0, 18), false], ["Understand the book", V2.slice(18), false]] });

// =====================================================================
// LEVEL 3 — VOCABULARY 4.5 TEETH
// =====================================================================
const R3 = HK5 + " · vocabulary";
const V3 = [
  VOC("calcium", "Milk has ___ in it. It helps to make teeth strong.", "a material that helps to make teeth strong — “Calcium is a material that helps to make teeth strong” (LB p.113)", R3),
  VOC("dairy", "Milk, cheese and yoghurt are ___ foods.", "made from milk — “Milk and other dairy foods… have calcium” (LB p.113)", R3, ["dairy foods"]),
  VOC("dentist", "We go to the ___ twice a year to check our teeth.", "the person who looks after our teeth — “Go to the dentist twice a year” (LB p.113)", R3),
  VOC("fluoride", "Use toothpaste with ___ in it. It helps to make teeth strong.", "a material in toothpaste that makes teeth strong (LB p.113)", R3),
  VOC("toothpaste", "We brush our teeth with a toothbrush and ___.", "what we put on the toothbrush", R3),
  VOC("gums", "Teeth have roots to fix them to your ___.", "the pink part of the mouth that holds the teeth — “Teeth have roots to fix them to your gums” (LB p.115)", R3, ["gum"]),
  VOC("incisors", "The straight, sharp teeth at the front of the mouth are ___.", "the front teeth for biting food (LB p.115)", R3, ["incisor"]),
  VOC("canines", "The pointed teeth for gripping and tearing food are ___.", "the pointed teeth (LB p.115)", R3, ["canine"]),
  VOC("molars", "The wide, bumpy teeth for chewing and grinding food are ___.", "the back teeth (LB p.115)", R3, ["molar"]),
  VOC("bite", "Use your front teeth to ___ into an apple.", "to cut into food with the front teeth (LB p.115: incisors are for biting food)", R3),
  VOC("grip", "Canines ___ food tightly and tear it. (verb)", "to hold tightly (LB p.115: gripping and tearing)", R3),
  VOC("tear", "Canines grip food and ___ it into pieces. (verb)", "to pull apart (LB p.115: gripping and tearing)", R3),
  VOC("chew", "Molars ___ food and grind it. (verb)", "to crush food with the back teeth (LB p.115: chewing and grinding)", R3),
  VOC("grind", "Molars chew food and ___ it. (verb)", "to crush into small pieces (LB p.115: chewing and grinding)", R3),
  VOC("wide", "Molars are bumpy and ___. They are not narrow.", "not narrow (LB p.115: Molars are wide and bumpy)", R3),
  VOC("bumpy", "Molars are wide and ___. They are not smooth.", "not smooth (LB p.115)", R3),
  VOC("roots", "Teeth have ___ to fix them to your gums.", "the part of a tooth under the gum — “Teeth have roots to fix them to your gums” (LB p.115)", R3, ["root"]),
  M("Which teeth are wide and bumpy?", "molars", ["incisors", "canines"], "LB p.115: Molars are for chewing and grinding food. They are wide and bumpy.", R3),
  M("What do you use to keep your teeth clean?", "a toothbrush and toothpaste", ["a thermometer", "a food triangle"], "LB p.113: brush your teeth twice every day for two minutes and use toothpaste with fluoride.", R3, { g: "tinhmat" })
];
const CH3 = chang({ id: "c3", name: "Teeth Word Vault", short: "Vocab 4.5", date: "Vocabulary check · Teeth (HK1 notice)", color: "#ffd166", icon: "crown",
  blurb: "Spell 17 words about teeth: calcium, dairy, dentist, fluoride, toothpaste, gums, incisors, canines, molars, bite, grip, tear, chew, grind, wide, bumpy, roots. That is every Teeth word listed in the HK1 notice.",
  secs: [["Type the word from the clue", V3.slice(0, 17), false], ["Understand the book", V3.slice(17), false]] });

// =====================================================================
// LEVEL 4 — WEEK 8 · A: food triangle (Worksheet Week 8, question 2 + new foods)
// =====================================================================
const TQ = (en, ans, why, ref, x) => M(`${en}: how much should we eat?`, ans, ["eat a little", "eat some", "eat lots"].filter(a => a !== ans), why, ref, x);
const T8 = P8 + " · question 2 (food triangle, LB p.107)";
const T4 = [
  TQ("orange", "eat lots", "An orange is fruit, and fruit is at the bottom of the food triangle → eat lots. The teacher marked this correct on worksheet Week 8.", T8, { svg: TRI }),
  TQ("rice", "eat lots", "Rice is a carbohydrate → third layer of the triangle → eat lots (rice is in the picture).", T8),
  TQ("steak", "eat some", "Steak is protein → second layer → eat some (steak is in the picture).", T8),
  TQ("butter", "eat a little", "Butter is fat → top of the triangle → eat a little (butter is in the picture). Check this one twice: it was the only picture marked wrong in question 2 of worksheet Week 8 (13/14).", T8),
  TQ("egg", "eat some", "Egg is protein → eat some (egg is in the picture).", T8),
  TQ("lettuce", "eat lots", "Lettuce is a vegetable → bottom of the triangle → eat lots. The teacher marked this correct on worksheet Week 8.", T8),
  TQ("fish", "eat some", "Fish is protein → eat some (fish is in the picture).", T8),
  TQ("tomato", "eat lots", "Tomato is in the bottom layer with the fruit and vegetables → eat lots (LB p.107 picture).", T8),
  TQ("cheese", "eat some", "Cheese is a dairy product → eat some. The teacher marked this correct on worksheet Week 8.", T8),
  TQ("bread", "eat lots", "Bread is a carbohydrate → eat lots (bread is in the picture).", T8),
  TQ("sweet potato", "eat lots", "Sweet potato is a carbohydrate → eat lots (it is in the picture).", T8),
  TQ("candy", "eat a little", "Candy is sugar → top of the triangle → eat a little (sweets are in the picture).", T8),
  TQ("donut", "eat a little", "A donut has lots of sugar and fat → eat a little. The teacher marked this correct on worksheet Week 8. Sweet food is always at the top.", T8),
  TQ("pasta", "eat lots", "Pasta is a carbohydrate → eat lots (pasta is in the picture).", T8)
];
const N4 = [
  TQ("banana", "eat lots", "A banana is fruit and is in the bottom layer → eat lots.", "New question · LB p.107"),
  TQ("chocolate", "eat a little", "Chocolate has lots of sugar → top of the triangle → eat a little (a chocolate bar is in the picture).", "New question · LB p.107"),
  TQ("milk", "eat some", "Milk is dairy → second layer → eat some (a milk carton is in the picture).", "New question · LB p.107"),
  TQ("potato", "eat lots", "Potato is a carbohydrate → eat lots (potato is in the picture).", "New question · LB p.107")
];
const CH4 = chang({ id: "c4", name: "Food Triangle Steps", short: "Week 8 · A", date: "Week 8 · worksheet question 2 (food triangle, LB p.107)", color: "#ff3fa4", icon: "gem",
  blurb: "Look at the food triangle and choose eat a little, eat some or eat lots for the same 14 foods as worksheet Week 8, question 2 (orange, rice, steak, butter, egg, lettuce, fish, tomato, cheese, bread, sweet potato, candy, donut, pasta). Then 4 new foods.",
  secs: [["Same as worksheet Week 8 · question 2", T4, true], ["New questions: 4 more foods", N4, false]] });

// =====================================================================
// LEVEL 5 — WEEK 8 · B: food groups + healthy eating
// =====================================================================
const G8 = P8 + " · question 1 (six food groups)";
const GR = (food, grp, wrongs) => M(`${food} belongs to the food group:`, grp, wrongs, `${food} is in the ${grp} group. (The six groups on worksheet Week 8, question 1: Protein · Fruit · Vegetable · Sugar · Dairy product · Carbohydrate; checked against the food triangle, LB p.107.)`, G8, { g: "kiennhan" });
const A5 = [
  GR("Orange", "Fruit", ["Vegetable", "Protein", "Sugar"]),
  GR("Lettuce", "Vegetable", ["Fruit", "Dairy product", "Carbohydrate"]),
  GR("Rice", "Carbohydrate", ["Protein", "Sugar", "Fruit"]),
  GR("Fish", "Protein", ["Dairy product", "Carbohydrate", "Vegetable"]),
  GR("Milk", "Dairy product", ["Protein", "Sugar", "Fruit"]),
  GR("Candy", "Sugar", ["Protein", "Vegetable", "Carbohydrate"]),
  M("Humans need to eat ___ to stay healthy.", "lots of different foods", ["only one kind of food", "only sweets"], "LB p.107: “Humans need to eat lots of different foods to stay healthy.”", WK8),
  M("Which tray is the healthiest meal?", "rice, fish, broccoli and an apple", ["cake, candy and ice cream", "donut, cola and chips"], "A healthy tray has lots of rice, vegetables and fruit, some fish, and very little sweet food. The other two trays are full of sweet and fatty food from the top of the triangle. (Like the food-tray cut-and-stick in week 8.)", P8 + " · food tray activity"),
  M("On a healthy food tray, the piece of cake should be the ___ part.", "smallest", ["biggest", "middle-sized"], "Cake is at the top of the food triangle → eat a little → the smallest part of the tray. (In the week 8 food-tray activity, a big piece of cake was stuck on the tray.)", P8 + " · food tray activity"),
  fill("Fruit and vegetables: we should eat ___ (a little / some / lots).", ["lots", "eat lots"], "Fruit and vegetables are at the bottom of the triangle → eat lots. On a healthy food tray they are the biggest part.", WK8),
  fill("Sweets, butter and cake: we should eat ___ (a little / some / lots).", ["a little", "eat a little"], "Sweets, butter and cake are at the top of the triangle → eat a little. Too much sugar is not healthy.", WK8),
  M("Which two food groups are in the “eat some” part of the triangle?", "protein and dairy products", ["sugar and fat", "fruit and vegetables"], "Second layer of the triangle: eggs, lentils, nuts, milk, steak, fish, chicken → protein + dairy product (LB p.107).", WK8, { g: "thongminh" }),
  M("Which food is a carbohydrate?", "pasta", ["butter", "steak"], "Pasta is in the carbohydrate layer (eat lots). Butter is fat and steak is protein.", WK8),
  M("Which snack is the best choice every day?", "an apple", ["a lollipop", "a donut"], "An apple is fruit → eat lots. A lollipop and a donut have lots of sugar → eat a little.", WK8),
  M("Dairy products are in the same part of the triangle as ___.", "protein", ["sugar", "fruit"], "Dairy and protein are both in the “eat some” layer.", WK8, { g: "thongminh" })
];
const CH5 = chang({ id: "c5", name: "Six Food Groups Kitchen", short: "Week 8 · B", date: "Week 8 · worksheet question 1 + food tray + Healthy eating", color: "#6ec6ff", icon: "star",
  blurb: "The six food groups from worksheet Week 8 (protein, fruit, vegetable, sugar, dairy product, carbohydrate), then healthy food trays and how much of each group to eat (LB p.107).",
  secs: [["Which food group? (worksheet Week 8, question 1)", A5.slice(0, 6), false], ["Healthy eating (LB p.107, food tray)", A5.slice(6), false]] });

// =====================================================================
// LEVEL 6 — WEEK 8 · C: being ill, germs, staying clean (Worksheet Week 8 questions 3–4 + LB pp.108–111)
// =====================================================================
const D3 = P8 + " · question 3a";
const BANK = ["fever", "germs", "runny nose", "cough", "tiredness"];
const DEF = (def, ans, why) => M(`Choose ONE word: ${def}`, ans, BANK.filter(w => w !== ans), why, D3, { g: "kiennhan" });
const P4 = P8 + " · question 4 (True/False)";
const A6 = [
  DEF("“Feeling very sleepy and not having much energy.”", "tiredness", "Tiredness = feeling sleepy with little energy."),
  DEF("“When our nose drips.”", "runny nose", "A runny nose = a nose that drips."),
  DEF("“It is when your throat feels tickly.”", "cough", "A cough comes when your throat feels tickly."),
  DEF("“A higher body temperature than normal.”", "fever", "A fever = a body temperature higher than normal."),
  DEF("“They can make us ill.”", "germs", "Germs can make us ill — “Some germs can make us ill” (LB p.108)."),
  sp("Which thing do we use to measure our temperature? Type the word.", ["thermometer"], "A thermometer measures temperature." + VOCNOTE, P8 + " · question 3b", { voc: "thermometer" }),
  TF("You must wash your hands before eating.", true, "LB p.109: “Wash your hands before eating.”", P4),
  TF("You don't need to wash your hands after going to the toilet.", false, "LB p.109: “Wash your hands after going to the toilet.” So this sentence is False. Read carefully.", P4),
  TF("Headache means pain in the chest.", false, "A headache is a pain in your HEAD, not your chest. A pain in the tummy is a stomachache.", P4),
  TF("Too much fat and sugar in your diet will make you unhealthy.", true, "Fat and sugar are at the top of the food triangle: eat only a little (LB p.107). Too much makes a diet unhealthy.", P4),
  TF("A healthy diet does not give your body the nutrients it needs.", false, "A healthy diet DOES give the body what it needs (LB p.107). So this sentence is False. Read carefully.", P4),
  M("When you cough or sneeze, you should…", "cover your mouth", ["touch your friend's face", "take off your shoes"], "LB p.109: “Cover your mouth when you cough or sneeze. This can stop germs getting to other people.”", "New question · LB p.109", { g: "tinhmat" }),
  M("Your heart is a ___.", "muscle", ["germ", "fever"], "LB p.110: “Your heart is a muscle. Exercise is good for your heart.”", "New question · LB p.110"),
  M("Exercising makes us…", "sweat", ["freeze", "cough"], "LB p.110: “Exercising makes us sweat.”", "New question · LB p.110"),
  M("After exercising we need to ___ to keep clean.", "wash", ["eat sweets", "stay dirty"], "LB p.110: “We need to wash after exercising to keep clean.”", "New question · LB p.110"),
  M("Which of these is exercise?", "playing football", ["reading", "sleeping"], "LB p.110, question 1: running, swimming and playing football are exercise (we use our muscles to move our bodies). Reading and sleeping are not.", "New question · LB p.110 question 1", { g: "tinhmat" }),
  fill("Healthy people become ill less often because their bodies are better at killing ___.", ["germs"], "LB p.109: “Healthy people become ill less often. Their bodies are better at killing germs.”", "New question · LB p.109")
];
const CH6 = chang({ id: "c6", name: "Germ Clinic", short: "Week 8 · C", date: "Week 8 · worksheet questions 3–4 (Being ill) + LB pp.108–111", color: "#ffd166", icon: "crown",
  blurb: "Cold and flu signs (tiredness, runny nose, cough, fever), germs and how to stop them, the same 5 True/False sentences as worksheet Week 8 question 4, then the heart as a muscle, exercise and sweat.",
  secs: [["Same as worksheet Week 8 · questions 3–4", A6.slice(0, 11), true], ["New questions: staying clean, exercise (LB pp.109–110)", A6.slice(11), false]] });

// =====================================================================
// LEVEL 7 — WEEK 9 · A: Teeth, same as worksheet Week 9 + Workbook p.57
// =====================================================================
const W9a = WK9 + " · question 1";
const CLOZE = "There are a lot of ways to take care of your teeth. You should choose the good (1) _____ when you brush your teeth. The toothpaste that helps your teeth strong contains (2) _____. You also should eat (3) _____ because they have (4) _____. This material helps to make teeth (5) _____.\nWords to use: calcium · dairy foods · toothpaste · strong · fluoride";
const CZ = (n, ans, why) => fill(`Fill in blank (${n}) in the paragraph.`, ans, why, WK9 + " · question 2 (fill in)", { ctx: CLOZE, g: "kiennhan" });
const WB = "Workbook p.57 · Teeth";
const A7 = [
  M("I want to have strong teeth. I should eat a ___ diet.", "healthy", ["unhealthy"], "Strong teeth need a healthy diet (LB p.113: “You can keep your teeth healthy by eating a healthy diet”).", W9a, { g: "tinhmat" }),
  M("We ___ go to the dentist twice a year.", "should", ["shouldn't"], "LB p.113: “Go to the dentist twice a year.” So we SHOULD go. Read carefully: should or shouldn't?", W9a, { g: "tinhmat" }),
  M("We ___ eat very little food with lots of sugar.", "should", ["shouldn't"], "LB p.113: “Eat very little food with lots of sugar.” So we SHOULD eat very little. Read carefully: should or shouldn't? (On worksheet Week 9 this circle covered both words.)", W9a, { g: "tinhmat" }),
  M("Beans and fish have ___ inside.", "calcium", ["fluoride"], "LB p.113: “Milk and other dairy foods, some beans and some fish have calcium in them.” Fluoride is in toothpaste.", W9a),
  CZ(1, ["toothpaste"], "(1) toothpaste: “choose the good toothpaste when you brush your teeth”."),
  CZ(2, ["fluoride"], "(2) fluoride: “Use toothpaste with fluoride in it. Fluoride helps to make your teeth strong.” (LB p.113)"),
  CZ(3, ["dairy foods", "dairy food", "dairy"], "(3) dairy foods: foods made from milk. Dairy foods have calcium. (Both dairy food and dairy foods are accepted.)"),
  CZ(4, ["calcium"], "(4) calcium: milk and dairy foods have calcium (LB p.113)."),
  CZ(5, ["strong"], "(5) strong: calcium helps to make teeth strong."),
  M("Incisors are for…", "biting food", ["chewing and grinding food", "gripping and tearing food"], "Workbook p.57, matching: incisors = biting food (straight and sharp at the top).", WB),
  M("Canines are for…", "gripping and tearing food", ["biting food", "chewing and grinding food"], "Workbook p.57: canines = gripping and tearing food (they are pointed).", WB),
  M("Molars are for…", "chewing and grinding food", ["biting food", "gripping and tearing food"], "Workbook p.57: molars = chewing and grinding food (they are wide and bumpy).", WB),
  fill("Only eat a little food that has lots of ___.   (Words to use: toothpaste · dentist · sugar · calcium · fluoride)", ["sugar"], "Workbook p.57, question 2a — LB p.113: “Eat very little food with lots of sugar.”", WB, { g: "canthan", sp: true }),
  fill("Make your teeth strong by eating food that has ___.   (same words to use)", ["calcium"], "Workbook p.57, question 2b — calcium is in milk, beans and fish.", WB, { g: "canthan", sp: true }),
  fill("Brush your teeth twice a day with ___.   (same words to use)", ["toothpaste"], "Workbook p.57, question 2c.", WB, { g: "canthan", sp: true }),
  fill("Use toothpaste with ___.   (same words to use)", ["fluoride"], "Workbook p.57, question 2d — LB p.113: use toothpaste with fluoride." + VOCNOTE, WB, { g: "canthan", sp: true }),
  fill("Go to the ___.   (same words to use)", ["dentist"], "Workbook p.57, question 2e — go to the dentist twice a year.", WB, { g: "canthan", sp: true })
];
const CH7 = chang({ id: "c7", name: "Toothpaste Shop", short: "Week 9 · A", date: "Week 9 · worksheet Week 9 (Teeth) + Workbook p.57", color: "#ff3fa4", icon: "gem",
  blurb: "Do worksheet Week 9 again (circle the word and fill in the paragraph about looking after teeth), then Workbook p.57: what incisors, canines and molars do, and 5 fill-in sentences.",
  secs: [["Same as worksheet Week 9", A7.slice(0, 9), true], ["Same as Workbook p.57", A7.slice(9), true]] });

// =====================================================================
// LEVEL 8 — WEEK 9 · B: Teeth, new questions
// =====================================================================
const N8 = "New question · LB pp.113–115";
const GB = (food, good, why) => M(`${food} is…`, good ? "good for teeth" : "bad for teeth", [good ? "bad for teeth" : "good for teeth"], why, N8, { g: "thongminh" });
const A8 = [
  M("How many main types of teeth do humans have?", "3", ["2", "4"], "LB p.115: “Humans have three main types of teeth: incisors, canines and molars.”", N8),
  fill("Children have ___ baby teeth. (type a number)", ["20", "twenty"], "LB p.115: “Children have 20 baby teeth.”", N8),
  fill("Adults have ___ teeth. (type a number)", ["32", "thirty-two"], "LB p.115: “Adults have 32 teeth.”", N8),
  M("Which teeth are straight at the top and sharp?", "incisors", ["canines", "molars"], "LB p.115: incisors are straight at the top and sharp, for biting food.", N8),
  M("Which teeth are pointed?", "canines", ["incisors", "molars"], "LB p.115: canines are pointed, for gripping and tearing food.", N8),
  M("Which teeth are for chewing and grinding food?", "molars", ["incisors", "canines"], "LB p.115: molars are for chewing and grinding food.", N8),
  M("How should you brush your teeth?", "twice a day for two minutes", ["once a week for one minute", "only after eating sweets"], "LB p.113: “Brush your teeth twice every day for two minutes.”", N8, { g: "tinhmat" }),
  fill("We should go to the dentist ___ a year. (one word: once or twice?)", ["twice", "two times", "2 times"], "LB p.113: “Go to the dentist twice a year.”", N8),
  M("Which food has calcium in it?", "milk", ["candy", "cola"], "LB p.113: milk and other dairy foods, some beans and some fish have calcium.", N8),
  M("What does fluoride do?", "It helps to make teeth strong", ["It makes germs grow", "It makes teeth soft"], "LB p.113: “Fluoride helps to make your teeth strong.”", N8, { g: "tinhmat" }),
  M("Egg shells are made of a material similar to teeth. In the egg-shell test, which cup shows what too much sugar can do to teeth?", "the egg shell in the sugary drink", ["the egg shell in water", "neither cup"], "LB p.114: half an egg shell goes in a cup of water and half in a sugary drink; after seven days we look at the shells. Food and drink with lots of sugar is bad for teeth.", N8, { g: "thongminh" }),
  GB("Cheese", true, "Cheese is a dairy food and has calcium → good for teeth (LB p.113)."),
  GB("Milk", true, "Milk and dairy foods have calcium → good for teeth (LB p.113)."),
  GB("Fish", true, "Some fish have calcium → good for teeth (LB p.113)."),
  GB("A donut", false, "A donut has lots of sugar → bad for teeth. (On the week 9 drawing of two teeth, a round shape like a donut was placed on the “good” side — watch out for sweet food!)"),
  GB("Ice cream", false, "Ice cream has lots of sugar → bad for teeth (LB p.113: eat very little food with lots of sugar)."),
  GB("Cola", false, "Cola is a sugary drink → bad for teeth (LB pp.113–114)."),
  GB("A lollipop", false, "A lollipop is sugar → bad for teeth.")
];
const CH8 = chang({ id: "c8", name: "Happy Dentist Room", short: "Week 9 · B", date: "Week 9 · Teeth, new questions (LB pp.113–115)", color: "#6ec6ff", icon: "star",
  blurb: "Three types of teeth, 20 baby teeth and 32 adult teeth, brushing and the dentist, the egg-shell test with a sugary drink, then sort foods that are good or bad for teeth (milk, cheese, fish; donut, ice cream, cola, lollipop).",
  secs: [["Facts about teeth (LB pp.113–115)", A8.slice(0, 11), false], ["Good or bad for teeth?", A8.slice(11), false]] });

// =====================================================================
// LEVEL 9 — HK1 MIXED (4.4 + 4.5): all new questions
// =====================================================================
const MIA = "Mia eats a healthy diet. She eats lots of rice, fruit and vegetables, some fish and milk, and only a little cake. Before she eats, she washes her hands. After school she plays football and sweats, so she washes again to keep clean. She brushes her teeth twice a day with fluoride toothpaste. She goes to the dentist twice a year.";
const HK9 = "New question · mixed HK1 Science (8/12)";
const A9 = [
  TF("Mia eats lots of cake.", false, "In the text: “only a little cake” → False. Read carefully.", HK9, { ctx: MIA }),
  TF("Mia washes her hands before she eats.", true, "In the text: “Before she eats, she washes her hands” → True.", HK9, { ctx: MIA }),
  fill("Mia brushes her teeth ___ a day. (one word)", ["twice"], "In the text: “twice a day”.", HK9, { ctx: MIA }),
  M("Why does Mia wash again after football?", "to keep clean", ["to make her heart stop", "to get more germs"], "In the text: “she plays football and sweats, so she washes again to keep clean” (LB p.110).", HK9, { ctx: MIA, g: "tinhmat" }),
  M("Which food does Mia eat only a little of?", "cake", ["rice", "fruit"], "In the text: “only a little cake” → the top of the food triangle.", HK9, { ctx: MIA, g: "tinhmat" }),
  VOC("thermometer", "A doctor puts a ___ under your tongue to see if you have a fever.", "the tool that measures temperature", HK9 + " · hard spelling"),
  VOC("carbohydrates", "Rice, bread and potatoes belong to the food group called ___.", "the food group of rice, bread, pasta and potatoes", HK9 + " · hard spelling", ["carbohydrate"]),
  VOC("temperature", "37 degrees is a normal body ___.", "how hot or cold your body is", HK9 + " · hard spelling"),
  VOC("fluoride", "The material in toothpaste that makes teeth strong is ___.", "the material in toothpaste", HK9 + " · hard spelling"),
  VOC("stomachache", "If you eat too much and your tummy hurts, you have a ___.", "pain in the tummy", HK9 + " · hard spelling"),
  VOC("vegetable", "Carrots, lettuce and broccoli all belong to the group called ___. (one word, singular)", "vegetable", HK9 + " · hard spelling", ["vegetables"]),
  M("Which of these is a sign that you might be ill?", "a fever", ["a toothbrush", "a food triangle"], "A fever is a sign of being ill. A toothbrush and a food triangle are not.", HK9),
  M("What can stop germs getting into your body?", "washing your hands before eating", ["eating lots of sweets", "sleeping with the window shut"], "LB p.109: wash your hands after going to the toilet and before eating; do not eat dirty food or drink dirty water.", HK9),
  M("Which two things help make teeth strong?", "calcium and fluoride", ["sugar and fat", "germs and sweat"], "Calcium (milk, beans, fish) and fluoride (toothpaste) help make teeth strong (LB p.113).", HK9, { g: "thongminh" }),
  M("We ___ eat lots of sweets every day.", "shouldn't", ["should"], "Sweets are at the top of the triangle: eat a little. So we SHOULDN'T eat lots every day. Read carefully: should or shouldn't?", HK9, { g: "tinhmat" }),
  M("We ___ brush our teeth twice a day.", "should", ["shouldn't"], "LB p.113: “Brush your teeth twice every day for two minutes” → we SHOULD. Read carefully: should or shouldn't?", HK9, { g: "tinhmat" }),
  TF("Sleeping is a kind of exercise.", false, "Exercise means using our muscles to move our bodies (LB p.110, question 1: running, swimming, playing football). Sleeping is not exercise.", HK9),
  M("Which is NOT a way to keep healthy?", "eating lots of candy", ["doing exercise", "washing your hands"], "Eating lots of candy is not healthy (sweets: eat a little). Exercise and washing your hands both help us stay healthy.", HK9, { g: "thongminh" })
];
const CH9 = chang({ id: "c9", name: "Healthy Champion Throne", short: "HK1 mixed", date: "Mixed Keeping healthy + Teeth · all new questions", color: "#b98cff", icon: "crown",
  blurb: "A reading text about Mia’s healthy day, 6 of the hardest spellings (thermometer, carbohydrates, temperature, fluoride, stomachache, vegetable), then questions that mix both topics, like the HK1 Science exam on 8/12.",
  secs: [["Reading: Mia’s healthy day", A9.slice(0, 5), false], ["Hard spelling", A9.slice(5, 11), false], ["Mixed 4.4 + 4.5", A9.slice(11), false]] });

const CHANGS = [CH1, CH2, CH3, CH4, CH5, CH6, CH7, CH8, CH9];
