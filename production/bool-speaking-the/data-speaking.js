/* Dữ liệu game rút thẻ Speaking của Bool — nguồn: Drive Bool/2CI3/English/Học kì 1/2CI3_Speaking_Kì 1.pdf (19 slide).
   Quy ước nhãn: SRC = "pdf" (đề y hệt slide) | "tip" (thẻ vault thêm theo thông báo thi HK1 13/11: hỏi thông tin cá nhân).
   Đáp án mẫu & mục tiêu do vault soạn từ NỘI DUNG TRANH (sách không in đáp án) — ghi rõ ở wiki.
   Mọi chữ trong game = tiếng Anh (Duyên chốt 18/11/2026: môn học bằng tiếng Anh ở Cambridge viết hoàn toàn tiếng Anh). */
const SPK_DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const SPK_NOW = new Date();
const SPK_TODAY = SPK_DAYS[SPK_NOW.getDay()], SPK_YEST = SPK_DAYS[(SPK_NOW.getDay() + 6) % 7];

const SPK_DECKS = [
  { id: "warm",  name: "Warm-up Chat",       emoji: "☀️", ac: "#ffd166", info: "Today & yesterday (slide 3)" },
  { id: "pa1",   name: "Picture Adventure 1", emoji: "🏫", ac: "#ff3fa4", info: "Classroom (slides 5–6)" },
  { id: "pa2",   name: "Picture Adventure 2", emoji: "🥖", ac: "#b98cff", info: "Schoolyard & baker (slides 9–10)" },
  { id: "pa3",   name: "Picture Adventure 3", emoji: "🎒", ac: "#5eead4", info: "Class + playground (slides 13–14)" },
  { id: "bird",  name: "Bird Talk",           emoji: "🦢", ac: "#7cc8ff", info: "Can / can't (slides 7, 11, 15)" },
  { id: "diff",  name: "Find the Change",     emoji: "🔍", ac: "#ff9147", info: "Sets A, B, C (slides 8, 12, 16)" },
  { id: "but",   name: "BUT Power",           emoji: "⚡", ac: "#ffe066", info: "Join two ideas (slide 17)" },
  { id: "choose",name: "Choose & Talk",       emoji: "🎯", ac: "#ff6b9d", info: "Two new sentences (slide 18)" },
  { id: "me",    name: "About Me",            emoji: "🙋", ac: "#41d99b", info: "Personal questions (exam notice)" }
];

/* g = goals mà mẹ tick (nội dung cần đạt). f = khung câu (hint 1). k = từ khoá (hint 2). a = câu mẫu (hint 3). alt = câu khác cũng được. */
const SPK_CARDS = [
  /* ---------- Warm-up ---------- */
  { id:"w1", deck:"warm", src:"pdf", q:"What day is it today?", a:`Today is ${SPK_TODAY}.`, f:"Today is ...", k:["Today","is",SPK_TODAY],
    g:["Starts with “Today is …”","Says the right day (today = "+SPK_TODAY+")","Clear voice, not too fast"] },
  { id:"w2", deck:"warm", src:"pdf", q:"What did you do yesterday?", a:"I played with my friends.", alt:["I danced.","I listened to music."], f:"I ... (-ed word)", k:["I","played / danced / listened"],
    g:["Full sentence starting with “I”","Verb ends in -ed (played, danced, listened)","True answer — something Bool really did"] },

  /* ---------- Picture Adventure 1 (pic1) ---------- */
  { id:"p1-1", deck:"pa1", img:"pic1", src:"pdf", q:"Where is the blue backpack?", a:"The blue backpack is on the floor, next to the desk.", alt:["It is on the floor."], f:"The blue backpack is ...", k:["blue backpack","on the floor","next to the desk"],
    g:["Full sentence: The blue backpack is …","Place word: on / next to / under","Says “floor” or “desk”"] },
  { id:"p1-2", deck:"pa1", img:"pic1", src:"pdf", q:"What is the teacher holding?", a:"The teacher is holding a book.", alt:["She is holding a blue book."], f:"The teacher is holding ...", k:["is holding","a book"],
    g:["Full sentence with “is holding”","Says “a book” (blue book is a bonus)","“She” or “The teacher” — not “he”"] },
  { id:"p1-3", deck:"pa1", img:"pic1", src:"pdf", q:"What is on the classroom wall?", a:"There is a map on the wall. There is a clock, too.", alt:["There is a calendar on the wall."], f:"There is a ... on the wall.", k:["map","clock","calendar"],
    g:["Full sentence: There is a … on the wall","Names at least ONE thing (map / clock / calendar)","Bonus: names a second thing"] },
  { id:"p1-4", deck:"pa1", img:"pic1", src:"pdf", q:"What is the boy with glasses reading?", a:"He is reading a green book.", alt:["He is reading a book."], f:"He is reading ...", k:["He is reading","a green book"],
    g:["Full sentence: He is reading …","Says “book”","Bonus: colour “green”"] },
  { id:"p1-5", deck:"pa1", img:"pic1", src:"pdf", q:"What is the boy in white doing?", a:"He is kicking a football.", alt:["He is playing football."], f:"He is ... -ing", k:["kicking","playing","football / ball"],
    g:["Full sentence: He is … -ing","Uses “kicking” or “playing”","Says “football” or “ball”"] },
  { id:"p1-6", deck:"pa1", img:"pic1", src:"pdf", q:"How many children are outside?", a:"There are three children outside.", f:"There are ... children outside.", k:["There are","three"],
    g:["Full sentence: There are … children","Number is three (2 girls skipping + 1 boy with the ball)","Says “are” (not “is”) for many children"] },

  /* ---------- Picture Adventure 2 (pic2) ---------- */
  { id:"p2-1", deck:"pa2", img:"pic2", src:"pdf", q:"Where is the yellow umbrella?", a:"The yellow umbrella is next to the window.", alt:["It is by the wall."], f:"The yellow umbrella is ...", k:["yellow umbrella","next to","window / wall"],
    g:["Full sentence: The yellow umbrella is …","Place words: next to / by / near","Says “window” or “wall”"] },
  { id:"p2-2", deck:"pa2", img:"pic2", src:"pdf", q:"What is the baker holding?", a:"The baker is holding bread.", alt:["She is holding a loaf of bread."], f:"The baker is holding ...", k:["is holding","bread"],
    g:["Full sentence with “is holding”","Says “bread”","“She” or “The baker”"] },
  { id:"p2-3", deck:"pa2", img:"pic2", src:"pdf", q:"What does a baker make?", a:"A baker makes bread.", f:"A baker makes ...", k:["makes","bread"],
    g:["Full sentence: A baker makes …","Says “bread”","Verb has -s: “makes” (a baker = one person)"] },
  { id:"p2-4", deck:"pa2", img:"pic2", src:"pdf", q:"What is the boy in yellow doing?", a:"He is kicking a football.", alt:["He is playing football."], f:"He is ... -ing", k:["kicking","football"],
    g:["Full sentence: He is … -ing","Uses “kicking” or “playing”","Says “football” or “ball”"] },
  { id:"p2-5", deck:"pa2", img:"pic2", src:"pdf", q:"How many books are on the small table?", a:"There are two books on the small table.", f:"There are ... books.", k:["There are","two","books"],
    g:["Full sentence: There are … books","Number is two (blue + green)","“books” with -s"] },
  { id:"p2-6", deck:"pa2", img:"pic2", src:"pdf", q:"Where are the birds?", a:"The birds are in the tree.", alt:["They are in the tree."], f:"The birds are ...", k:["birds","in the tree"],
    g:["Full sentence: The birds are …","Place: “in the tree” (not on / under)","Says “are” for birds"] },

  /* ---------- Picture Adventure 3 (pic3) ---------- */
  { id:"p3-1", deck:"pa3", img:"pic3", src:"pdf", q:"Where is the skipping rope?", a:"The skipping rope is on the floor.", alt:["It is next to the ball."], f:"The skipping rope is ...", k:["skipping rope","on the floor"],
    g:["Full sentence: The skipping rope is …","Place: “on the floor”","Bonus: “next to the ball”"] },
  { id:"p3-2", deck:"pa3", img:"pic3", src:"pdf", q:"Where is the green backpack?", a:"The green backpack is on the floor, next to the desk.", alt:["It is under the desk."], f:"The green backpack is ...", k:["green backpack","on the floor","next to the desk"],
    g:["Full sentence: The green backpack is …","Place word: on / next to / under","Says “floor” or “desk”"] },
  { id:"p3-3", deck:"pa3", img:"pic3", src:"pdf", q:"What is the teacher pointing to?", a:"The teacher is pointing to the map.", alt:["She is pointing to the board."], f:"The teacher is pointing to ...", k:["is pointing to","the map"],
    g:["Full sentence with “is pointing to”","Says “map” or “board”","“She” or “The teacher”"] },
  { id:"p3-4", deck:"pa3", img:"pic3", src:"pdf", q:"What is the boy in red doing?", a:"He is kicking a football.", alt:["He is playing football."], f:"He is ... -ing", k:["kicking","football"],
    g:["Full sentence: He is … -ing","Uses “kicking” or “playing”","Says “football” or “ball”"] },
  { id:"p3-5", deck:"pa3", img:"pic3", src:"pdf", q:"What is next to the clock?", a:"A calendar is next to the clock.", alt:["There is a calendar next to the clock."], f:"A ... is next to the clock.", k:["calendar","next to"],
    g:["Full sentence with “next to the clock”","Says “calendar”","Starts with “A” / “The”"] },
  { id:"p3-6", deck:"pa3", img:"pic3", src:"pdf", q:"What is the baker wearing on her head?", a:"She is wearing a white hat.", alt:["She is wearing a chef hat."], f:"She is wearing ...", k:["is wearing","a white hat"],
    g:["Full sentence: She is wearing …","Says “hat”","Bonus: colour “white”"] },

  /* ---------- Bird Talk ---------- */
  { id:"b1", deck:"bird", img:"swan", src:"pdf", q:"Can a swan swim?", a:"Yes, it can. A swan can swim.", f:"Yes, it ...", k:["Yes","it can"],
    g:["Says “Yes, it can.”","Adds a full sentence: A swan can swim","Clear voice"] },
  { id:"b2", deck:"bird", img:"swan", src:"pdf", q:"Can a swan ride a bike?", a:"No, it can’t. A swan can’t ride a bike.", f:"No, it ...", k:["No","it can’t"],
    g:["Says “No, it can’t.”","Adds a full sentence: A swan can’t ride a bike","“can’t” is clear (not “can”)"] },
  { id:"b3", deck:"bird", img:"hum", src:"pdf", q:"Can a hummingbird fly?", a:"Yes, it can. A hummingbird can fly.", f:"Yes, it ...", k:["Yes","it can"],
    g:["Says “Yes, it can.”","Adds: A hummingbird can fly","Says “hummingbird” clearly"] },
  { id:"b4", deck:"bird", img:"hum", src:"pdf", q:"Can it play football?", a:"No, it can’t. A hummingbird can’t play football.", f:"No, it ...", k:["No","it can’t"],
    g:["Says “No, it can’t.”","Adds a full sentence with “can’t play football”","“can’t” is clear"] },
  { id:"b5", deck:"bird", img:"nest", src:"pdf", q:"Can birds build nests?", a:"Yes, they can. Birds can build nests.", f:"Yes, they ...", k:["Yes","they can"],
    g:["Says “Yes, they can.” (birds = they)","Adds: Birds can build nests","“nests” with -s"] },
  { id:"b6", deck:"bird", img:"nest", src:"pdf", q:"Can birds write stories?", a:"No, they can’t. Birds can’t write stories.", f:"No, they ...", k:["No","they can’t"],
    g:["Says “No, they can’t.”","Adds a full sentence with “can’t write stories”","“they” (not “it”) for birds"] },

  /* ---------- Find the Change ---------- */
  { id:"d1", deck:"diff", img2:["a1","a2"], src:"pdf", q:"Set A — Find ONE difference.", a:"In Picture 1, the girl is eating an apple, but in Picture 2, she is drinking orange juice.", f:"In Picture 1, ..., but in Picture 2, ...", k:["eating an apple","drinking juice"],
    g:["Uses the frame “In Picture 1, …, but in Picture 2, …”","Picture 1 correct: eating an apple","Picture 2 correct: drinking (orange) juice"] },
  { id:"d2", deck:"diff", img2:["b1","b2"], src:"pdf", q:"Set B — Find ONE difference.", a:"In Picture 1, the dog is under the bench, but in Picture 2, the dog is next to the bench.", alt:["… the dog is lying down, but … the dog is sitting."], f:"In Picture 1, ..., but in Picture 2, ...", k:["dog","under the bench","next to the bench"],
    g:["Uses the frame “In Picture 1, …, but in Picture 2, …”","Picture 1 correct: the dog is under the bench","Picture 2 correct: the dog is next to the bench"] },
  { id:"d3", deck:"diff", img2:["c1","c2"], src:"pdf", q:"Set C — Find ONE difference.", a:"In Picture 1, the boy is holding a teddy bear, but in Picture 2, he is holding a robot.", f:"In Picture 1, ..., but in Picture 2, ...", k:["holding a teddy bear","holding a robot"],
    g:["Uses the frame “In Picture 1, …, but in Picture 2, …”","Picture 1 correct: teddy bear","Picture 2 correct: robot"] },

  /* ---------- BUT Power ---------- */
  { id:"u1", deck:"but", src:"pdf", q:"ABILITY — Say a sentence with BUT about what you CAN and CAN’T do.", a:"I can dance, but I cannot fly.", alt:["I can swim, but I can’t ride a bike."], f:"I can ..., but I cannot ...", k:["I can","but","I cannot"],
    g:["Uses the word BUT in the middle","First part with “can”, second part with “cannot / can’t”","Two DIFFERENT ideas (true or silly is OK)"] },
  { id:"u2", deck:"but", src:"pdf", q:"ACTION — Say a sentence with BUT about two people doing different actions.", a:"He is hopping, but she is walking.", alt:["The boy is running, but the girl is jumping."], f:"He is ..., but she is ...", k:["He is -ing","but","she is -ing"],
    g:["Uses the word BUT in the middle","Both parts have “is + -ing”","Two DIFFERENT actions"] },
  { id:"u3", deck:"but", src:"pdf", q:"PLACE — Say a sentence with BUT about where two things are.", a:"The hat is on the chair, but the bag is under the desk.", alt:["The ball is on the floor, but the book is on the table."], f:"The ... is on ..., but the ... is under ...", k:["is on","but","is under"],
    g:["Uses the word BUT in the middle","Both parts have a place word (on / under / next to)","Two DIFFERENT places"] },

  /* ---------- Choose & Talk ---------- */
  { id:"c1", deck:"choose", img:"pic1", src:"pdf", q:"CLASSROOM — Say TWO new sentences about this picture.", a:"There is a globe on the shelf. The girl has a yellow bow.", alt:["A boy is reading a book. There are three children outside."], f:"Try: Where? What? What is … doing? How many?", k:["globe","map","clock","reading","kicking"],
    g:["Says TWO different sentences","Each sentence is full (subject + verb)","Sentences match the picture"] },
  { id:"c2", deck:"choose", img:"pic2", src:"pdf", q:"SCHOOLYARD — Say TWO new sentences about this picture.", a:"The baker is holding bread. Two girls are jumping.", alt:["The umbrella is yellow. A boy is kicking a ball."], f:"Try: Where? What? What is … doing? How many?", k:["baker","girls jumping","football","umbrella"],
    g:["Says TWO different sentences","Each sentence is full (subject + verb)","Sentences match the picture"] },
  { id:"c3", deck:"choose", img:"hum", src:"pdf", q:"BIRD LIFE — Say TWO new sentences about this picture.", a:"A hummingbird is next to a pink flower. It can fly.", alt:["The bird is small. It can’t play football."], f:"Try: What? Where? Can / Can’t?", k:["hummingbird","flower","can fly"],
    g:["Says TWO different sentences","Each sentence is full (subject + verb)","Sentences match the picture"] },

  /* ---------- About Me (vault thêm theo thông báo thi: "trả lời câu hỏi thông tin cá nhân") ---------- */
  { id:"m1", deck:"me", src:"tip", q:"What is your name?", a:"My name is ... (full name).", f:"My name is ...", k:["My name is"],
    g:["Full sentence: My name is …","Says own real name clearly","Clear voice"] },
  { id:"m2", deck:"me", src:"tip", q:"How old are you?", a:"I am seven years old. (say your own age)", f:"I am ... years old.", k:["I am","years old"],
    g:["Full sentence: I am … years old","Right number (own age)","Says “years old”"] },
  { id:"m3", deck:"me", src:"tip", q:"What is your favourite colour?", a:"My favourite colour is pink. (say your own colour)", f:"My favourite colour is ...", k:["My favourite colour is"],
    g:["Full sentence: My favourite colour is …","Says a real colour","Clear “favourite”"] },
  { id:"m4", deck:"me", src:"tip", q:"Can you swim? / Can you ride a bike?", a:"Yes, I can. I can swim.  (or: No, I can’t.)", f:"Yes, I can. / No, I can’t.", k:["Yes, I can","No, I can’t"],
    g:["Says Yes, I can. or No, I can’t.","Adds a full sentence: I can … / I can’t …","True answer"] },
  { id:"m5", deck:"me", src:"tip", q:"What do you like to do at school?", a:"I like to read books at school.", alt:["I like drawing."], f:"I like to ... at school.", k:["I like to","play / read / draw"],
    g:["Full sentence: I like to …","Says a real activity","Clear voice"] }
];
