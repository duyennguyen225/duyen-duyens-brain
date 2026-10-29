// DỮ LIỆU GAME "Đạo Tràng Ninja — Up English Day 16" (Bit, lớp 5A2). Tách riêng khỏi khung trang (index.html):
// lần sau thêm Day 17... chỉ chèn thêm 1 phần tử vào CHANGS.
// NGUỒN (ghi trên từng câu bằng `ref`, và `src` khi không phải đáp án cô):
//   mặc định  = nguyên văn đề/đáp án trong raw/bit/2026-10-29-up-english-lop5-day15-day16-drive-snapshot.md
//   src "own" = câu VAULT TỰ SOẠN trên đúng quy tắc/từ vựng của cô (lý thuyết Day 16), đáp án chuẩn ngữ pháp phổ thông
//   src "mix" = đáp án đúng lấy từ sách WSC trang 88, phương án sai do vault soạn
// Không có ngữ pháp ngoài chương trình: mọi câu tự soạn chỉ dùng quy tắc nằm trong lý thuyết/notes Day 15-16.

const GEMS = {
  tinhtao:  { name: "Tỉnh Táo",   icon: "compass",   color: "#3fa7f5", why: "đọc kỹ đề, chọn đúng ý" },
  canthan:  { name: "Cẩn Thận",   icon: "telescope", color: "#41d99b", why: "gõ đúng từng chữ, chia đúng động từ" },
  kiennhan: { name: "Kiên Nhẫn",  icon: "clock",     color: "#f5c542", why: "nhớ từng mục trong notes, không bỏ sót" },
  sangtao:  { name: "Sáng Tạo",   icon: "puzzle",    color: "#a58bff", why: "nhìn hình, suy luận logic" },
  benchi:   { name: "Bền Chí",    icon: "flame",     color: "#ff9147", why: "làm trọn một bài đọc dài" }
};

// ----- hàm dựng câu hỏi -----
const mc = (q, o, c, why, ref, x) => Object.assign({ k: "mc", g: "tinhtao", max: 1, q, o, c, why, ref }, x || {});
const fill = (q, accept, why, ref, x) => Object.assign({ k: "fill", g: "canthan", max: 1, q, accept: [].concat(accept), why, ref }, x || {});
const TF = ["Right", "Wrong", "Doesn't say"];

// =====================================================================
// CHẶNG 1 — BTVN DAY 15: 2 đề thi thử (đáp án cô gửi ở Day 16)
// =====================================================================
const SASCHA = `Making shoes for fun — A blog by Sascha Marr, aged 14
My hobby is making shoes. It's an unusual hobby, but I love the fantastic feeling of wearing shoes that I've made myself.
I've always liked designing things. I remember drawing clothes and shoes when I was eight, and I made my first skirt aged nine. Then three years ago, I began making shoes, and I now spend my free time doing that.
I became interested in making shoes when my cousin told me about an online shoe-making course that he was doing. I immediately wanted to do one too. Mum booked me on a four-day course at the I Can Make Shoes school in London to see if I liked it, and then I did a ten-day course there in the summer holidays.
I loved the courses. On the longer one, I made four pairs of shoes! I couldn't believe it. The teachers were excellent. That's what was best about the classes. They made us work really hard but they wanted all their students to have fun, too.
I've made about 15 pairs of shoes now. At the moment I'm making a pair of trainers using an old pair of jeans, but I've used all kinds of different things before, from old leather handbags to old cotton dresses!
Making shoes has changed my plans for the future. I know now that I want to be a designer, but not a shoe designer. I've decided I'll do home design. I've designed lots of shoes and also some clothes, so I'd like to try something new.`;
const JAMIE = `Jamie Oliver
Jamie Oliver is a famous TV chef. He was born in Essex in the UK. Jamie's (39) ___ job was in an Italian restaurant in London. He then worked at The River Café. He was working there when a TV company saw him. They liked Jamie and (40) ___ him to do a cooking show on TV. His TV show was very (41) ___ and he soon began writing cook books. You can find his cook books in many different languages. As well as writing books, Jamie has opened restaurants in the UK and in other (42) ___. He has also helped (43) ___ the food in British schools. He wants children to eat healthier food and be interested in cooking. Jamie is one of the richest and most successful chefs in the (44) ___.`;
const DIALOG = `Sarah: Guess who I bumped into today! John and Juliet!
Martin: Really? ______ (50). How are they? What are they doing?
Sarah: Well, do you remember how terrified John used to be of flying?
Martin: Yes, I do!
Sarah: He's become a pilot! ______ (51).
Martin: No! Did Julie use to work as a receptionist in a hotel?
Sarah: That's right and now she's the managing director!
Martin: Wow! I'd love to see them and chat about all the things we used to get up to!
Sarah: ______ (52). I've invited them round for a drink!
Martin: Great!`;
const DLG = ["A. He spends more time up in the clouds than he does on the ground!", "B. Actually, they'll be here in ten minutes.", "C. I'll give you their phone numbers so you can contact them.", "D. I haven't seen them for years and we used to be such good friends!"];
const SIGNS = ["A. This place is open five days a week.", "B. You should have your baggage carefully checked.", "C. Don't let your bags and suitcases out of your sight.", "D. You can't buy tickets at the ticket office.", "E. Don't come here if you haven't made an appointment.", "F. You have two choices to get tickets for this."];
const CRISPS = `Crisps
Crisps are a very popular snack. Most crisps are made ____ (26) potatoes. They are fried in oil and most of them look like light brown or yellow circles after they're finished. They taste great, but they don't taste like potatoes any more after they're cooked this way! They often taste ____ (27) salt, since salt is added to them after they are cooked. They can come from any place in the world, as every country makes its own kind of crisps. They're the perfect snack for when you're waiting for someone and you want something quick to eat. They're cheap, too. In most places, you usually only ____ (28) 1 for a packet, maybe a little more. They ____ (29) well with sandwiches also, and that's another reason why they're so popular!`;
const TRAINS = `Europe's Busiest Train Stations
Trains are a very common form of transport, particularly in Europe. Millions of people travel by train in Europe every year, making Europe's train stations a popular meeting spot for travellers. Two stations in particular are quite busy, but they are busy in different ways.
In Paris, the Gare du Nord, or 'North Station', is Europe's busiest train station by the number of people who get on and off trains. A total of 190 million people leave from or arrive at this station every year. The first station opened on 14th June 1846, but after a few years, the managers of the train lines decided it was too small. The old station was destroyed and a new, larger station opened in 1864. The station was finished in 1865, but people could still use the station while workers finished building it.
The station in Europe that's got the most trains passing through it is Clapham Junction in south London. The station opened on 2nd March 1863, a little earlier than when the larger Gare du Nord opened. Today, about 2,000 trains pass through Clapham Junction every day. During its busiest times, over 170 trains pass through this train station in one hour or about three trains every minute. Because some trains don't stop, there are fewer people that pass through this station than the Gare du Nord.`;
const LETTER = `Dear Ronnie,
How are you? Thanks for your email last week. It was great to hear from you. I'm pleased that you are enjoying your new school and that you have made some new friends.
The project you described in your letter sounds very interesting! I have some ideas that might help you. The title of the project is 'Ways to Make my School Better' is that right? Well first of all, how about talking about the rules? Are there any rules that the students would like to change? Have you spoken to your classmates about any of the rules that they don't like? Why don't you suggest some new rules?
I've got a second idea for your project too. How about talking about the clubs at the school? You might have some nice ideas about new hobbies for the pupils. Is there a music club or a film-making club? Why don't you suggest some new clubs that are interesting for people your age?
The third idea I had was about the buildings in the school. Why don't you suggest ways to make the buildings look nicer? How about some pictures or photos on the walls inside the school? That can make the classrooms look good. Do you think the teachers would like that idea?
Anyway, I hope these ideas are helpful. I look forward to reading your project. Send it to me by email when you have finished it. Let me know if you need any more help.
Bye for now,
John`;

// hình câu 24 (ma trận 2×2): vẽ lại từ phiếu
const MATRIX_SVG = (() => {
  const hs = `<pattern id="hs" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff"/><rect y="2" width="6" height="2" fill="#222"/></pattern>`;
  const vs = `<pattern id="vs" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff"/><rect x="2" width="2" height="6" fill="#222"/></pattern>`;
  const ds = `<pattern id="ds" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff"/><rect width="2" height="6" fill="#222"/></pattern>`;
  const K = "#222", H = "url(#hs)", V = "url(#vs)", D = "url(#ds)";
  const circ = (cx, cy, r, l, rr) => `<path d="M${cx},${cy - r} A${r},${r} 0 0 0 ${cx},${cy + r} Z" fill="${l}"/><path d="M${cx},${cy - r} A${r},${r} 0 0 1 ${cx},${cy + r} Z" fill="${rr}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${K}" stroke-width="1.5"/>`;
  const sq = (x, y, s, l, r) => `<rect x="${x}" y="${y}" width="${s / 2}" height="${s}" fill="${l}"/><rect x="${x + s / 2}" y="${y}" width="${s / 2}" height="${s}" fill="${r}"/><rect x="${x}" y="${y}" width="${s}" height="${s}" fill="none" stroke="${K}" stroke-width="1.5"/>`;
  const sqTB = (x, y, s, t, b) => `<rect x="${x}" y="${y}" width="${s}" height="${s / 2}" fill="${t}"/><rect x="${x}" y="${y + s / 2}" width="${s}" height="${s / 2}" fill="${b}"/><rect x="${x}" y="${y}" width="${s}" height="${s}" fill="none" stroke="${K}" stroke-width="1.5"/>`;
  const opt = (x, lab, body) => `<g>${body}<text x="${x + 24}" y="${112}" text-anchor="middle" font-size="16" font-weight="800" fill="#222" font-family="Arial,sans-serif">${lab}</text></g>`;
  return `<svg viewBox="0 0 440 125" role="img" aria-label="Ma trận 2x2 và 4 phương án" xmlns="http://www.w3.org/2000/svg"><defs>${hs}${vs}${ds}</defs><rect width="440" height="125" rx="8" fill="#fff"/>
  <rect x="8" y="8" width="150" height="104" fill="none" stroke="${K}" stroke-width="2"/><line x1="83" y1="8" x2="83" y2="112" stroke="${K}" stroke-width="2"/><line x1="8" y1="60" x2="158" y2="60" stroke="${K}" stroke-width="2"/>
  ${circ(45, 34, 20, K, H)}${circ(120, 34, 20, H, K)}${sq(21, 70, 36, H, K)}<text x="120" y="94" text-anchor="middle" font-size="26" font-weight="800" fill="#222" font-family="Arial,sans-serif">?</text>
  ${opt(190, "A", sq(190, 52, 48, H, K))}${opt(250, "B", sq(250, 52, 48, K, H))}${opt(310, "C", sqTB(310, 52, 48, V, K))}${opt(370, "D", sq(370, 52, 48, K, D))}</svg>`;
})();

const T1 = [
  mc("(31) “___ the weather like today?” — “Warm and beautiful, as always!”", ["When's", "Where's", "How's", "What's"], 3,
    "Hỏi thời tiết dạng “… like”: What's the weather like? (= thời tiết thế nào). “How's the weather?” cũng hỏi thời tiết nhưng không đi với like.", "BTVN Day 15 · Test 1 UMS · câu 31 (đáp án cô: D)"),
  mc("(32) I need a ___ object for my art project.", ["metal long round", "long round metal", "round metal long", "metal round long"], 1,
    "Thứ tự tính từ: kích cỡ/chiều dài (long) → hình dạng (round) → chất liệu (metal) → danh từ.", "Test 1 UMS · câu 32 (đáp án cô: B)"),
  mc("(33) It snowed the ___ during the afternoon.", ["more heavy", "more heavily", "most heavily", "most heavy"], 2,
    "Bổ nghĩa cho động từ “snowed” → dùng trạng từ (heavily); có “the” → so sánh nhất: the most heavily.", "Test 1 UMS · câu 33 (đáp án cô: C)"),
  mc("(34) Michelle passed her history exam, which was ___ news.", ["surprisingly", "surprising", "surprised", "surprise"], 1,
    "Tính từ đứng trước danh từ “news”. Sự việc gây ngạc nhiên → surprising (-ing); “surprised” là cảm giác của người.", "Test 1 UMS · câu 34 (đáp án cô: B)"),
  mc("(35) “You have just missed the last train.” — “Never mind. I ___”", ["will walk", "am going to walk", "will be walking", "am walking"], 0,
    "Quyết định nảy ra ngay lúc nói → will + V (không phải kế hoạch có sẵn).", "Test 1 UMS · câu 35 (đáp án cô: A)"),
  mc("(36) We have to do something about climate change, but we're ___ out of time.", ["getting", "taking", "running", "going"], 2,
    "run out of time = sắp hết thời gian (run out of = cạn kiệt, hết).", "Test 1 UMS · câu 36 (đáp án cô: C)"),
  mc("(37) The plants are slowly dying because of the terrible ___.", ["fire", "storm", "flood", "drought"], 3,
    "Cây chết từ từ vì thiếu nước → drought (hạn hán). Fire/storm/flood phá hủy nhanh, không làm chết dần.", "Test 1 UMS · câu 37 (đáp án cô: D)"),
  mc("(38) We ___ around the streets of Rome until the evening.", ["wandered", "lived", "stayed", "wondered"], 0,
    "wander around = đi lang thang. Cẩn thận “wonder” (tự hỏi) — phát âm gần giống nhưng nghĩa khác.", "Test 1 UMS · câu 38 (đáp án cô: A)"),
  mc("(39) Jamie's ___ job was in an Italian restaurant in London.", ["beginning", "early", "first"], 2,
    "“first job” = công việc đầu tiên.", "Test 1 UMS · bài Jamie Oliver · câu 39 (đáp án cô: C)", { ctx: JAMIE }),
  mc("(40) They liked Jamie and ___ him to do a cooking show on TV.", ["asked", "said", "talked"], 0,
    "ask sb to do sth = nhờ/mời ai làm gì. Say và talk không đi với “him to do”.", "Test 1 UMS · câu 40 (đáp án cô: A)", { ctx: JAMIE }),
  mc("(41) His TV show was very ___ and he soon began writing cook books.", ["favourite", "popular", "loved"], 1,
    "Chương trình được nhiều người xem → popular (nổi tiếng, được ưa chuộng).", "Test 1 UMS · câu 41 (đáp án cô: B)", { ctx: JAMIE }),
  mc("(42) …Jamie has opened restaurants in the UK and in other ___.", ["cities", "towns", "countries"], 2,
    "UK là một nước → “other” cùng loại với nó = countries.", "Test 1 UMS · câu 42 (đáp án cô: C)", { ctx: JAMIE }),
  mc("(43) He has also helped ___ the food in British schools.", ["improve", "repair", "discuss"], 0,
    "improve the food = làm cho đồ ăn tốt hơn (sau help + V không “to”). Repair dùng cho đồ vật hỏng.", "Test 1 UMS · câu 43 (đáp án cô: A)", { ctx: JAMIE }),
  mc("(44) Jamie is one of the richest and most successful chefs in the ___.", ["history", "world", "life"], 1,
    "Cụm so sánh nhất “in the world” = trên thế giới.", "Test 1 UMS · câu 44 (đáp án cô: B)", { ctx: JAMIE }),
  mc("(45) Making shoes has been Sascha's hobby ___.", ["for eight years.", "since she was nine.", "for three years."], 2,
    "Bài viết: “three years ago, I began making shoes” → hiện tại hoàn thành + for three years. (8, 9 tuổi là lúc em bé vẽ và may váy.)", "Test 1 UMS · bài Making shoes · câu 45 (đáp án cô: C)", { ctx: SASCHA, g: "benchi" }),
  mc("(46) The first course that Sascha did in shoe making was ___.", ["an online course.", "four days long.", "ten days long."], 1,
    "Mẹ đăng ký khoá 4 ngày “to see if I liked it, and then I did a ten-day course”. Khoá online là của người anh/em họ.", "Test 1 UMS · câu 46 (đáp án cô: B)", { ctx: SASCHA, g: "benchi" }),
  mc("(47) What did Sascha like most about the courses?", ["having fun with the other students", "getting lots of shoes", "having such good teachers"], 2,
    "“The teachers were excellent. That's what was best about the classes.”", "Test 1 UMS · câu 47 (đáp án cô: C)", { ctx: SASCHA, g: "benchi" }),
  mc("(48) The shoes that Sascha is working on now are made from ___.", ["old jeans.", "old handbags.", "old dresses."], 0,
    "“At the moment I'm making a pair of trainers using an old pair of jeans.” Túi da và váy là thứ em dùng trước đây.", "Test 1 UMS · câu 48 (đáp án cô: A)", { ctx: SASCHA, g: "benchi" }),
  mc("(49) In the future, Sascha would like to be ___.", ["a shoe designer.", "a home designer.", "a clothes designer."], 1,
    "“I want to be a designer, but not a shoe designer. I've decided I'll do home design.”", "Test 1 UMS · câu 49 (đáp án cô: B)", { ctx: SASCHA, g: "benchi" }),
  mc("(50) Martin: “Really? ______ (50). How are they? What are they doing?”", DLG, 3,
    "Martin vừa nghe tin gặp lại John và Juliet nên nói cảm xúc: lâu rồi không gặp, từng là bạn thân (D). Câu B, C nói chuyện đến sau.", "Test 1 UMS · hội thoại · câu 50 (đáp án cô: D)", { ctx: DIALOG }),
  mc("(51) Sarah: “He's become a pilot! ______ (51).”", DLG, 0,
    "Sau “a pilot” → câu mô tả phi công: spends more time up in the clouds (A), nối với ý John từng sợ bay.", "Test 1 UMS · câu 51 (đáp án cô: A)", { ctx: DIALOG }),
  mc("(52) Sarah: “______ (52). I've invited them round for a drink!”", DLG, 1,
    "Martin nói rất muốn gặp họ → Sarah: Actually, they'll be here in ten minutes (họ đã được mời đến uống nước).", "Test 1 UMS · câu 52 (đáp án cô: B)", { ctx: DIALOG }),
  mc("(53) “The weather was so cold that we stayed inside.” — câu nào cùng nghĩa?", ["It was too cold for us to stay inside.", "We stayed inside because the weather was cold.", "Although the weather was cold, we went outside.", "The weather was not cold enough for us to stay inside."], 1,
    "so + adj + that = quá … đến nỗi … (nguyên nhân – kết quả) = because. A sai nghĩa (quá lạnh để ở trong nhà).", "Test 1 UMS · câu 53 (đáp án cô: B)"),
  mc("(54) “My brother prefers playing football to watching TV.” — câu nào cùng nghĩa?", ["My brother likes watching TV more than playing football.", "My brother likes watching TV and playing football equally.", "My brother enjoys playing football more than watching TV.", "My brother likes neither playing football nor watching TV."], 2,
    "prefer A to B = thích A hơn B → thích đá bóng hơn xem TV.", "Test 1 UMS · câu 54 (đáp án cô: C)"),
  mc("(55) “I am sorry I lied to you,” said Tom to his sister.", ["Tom apologized to his sister for lying to her.", "Tom denied lying to his sister.", "Tom accused his sister of lying to him.", "Tom promised not to lie to his sister again."], 0,
    "Lời xin lỗi → apologize to sb for V-ing. Deny = chối; accuse = buộc tội; promise = hứa.", "Test 1 UMS · câu 55 (đáp án cô: A)"),
  mc("(56) “Although the film was long, I enjoyed every minute of it.”", ["Despite the length of the film, I enjoyed it.", "Because the film was long, I didn't enjoy it.", "I enjoyed the film, but it was too long for me.", "I enjoyed the film even though it was quite short."], 0,
    "although + mệnh đề = despite + danh từ (the length of the film): cả hai đều nhượng bộ.", "Test 1 UMS · câu 56 (đáp án cô: A)"),
  mc("(57) Biển báo: “Vietnam Military History Museum — Open: 8.00-11.30 a.m. & 1.30-4.30 p.m. — Except Monday & Friday”", SIGNS, 0,
    "Mở cửa trừ thứ Hai và thứ Sáu → 7 − 2 = 5 ngày/tuần (A).", "Test 1 UMS · câu 57 (đáp án cô: A)"),
  mc("(58) Biển báo: “HANOI OPERA HOUSE — Pay at door or book online at www.hanoioperahouse.org.vn”", SIGNS, 5,
    "Trả tiền tại cửa HOẶC đặt online → hai cách mua vé (F).", "Test 1 UMS · câu 58 (đáp án cô: F)"),
  mc("(59) Biển báo: “Dental Clinic — Open: 9.00 a.m. - 5.00 p.m. — Reservation needed”", SIGNS, 4,
    "Reservation needed = phải đặt lịch trước → đừng đến nếu chưa hẹn (E).", "Test 1 UMS · câu 59 (đáp án cô: E)"),
  mc("(60) Biển báo: “Noi Bai International Airport — Keep a close look on your baggage at all times”", SIGNS, 2,
    "Luôn để mắt tới hành lý → đừng để túi, vali khuất tầm mắt (C).", "Test 1 UMS · câu 60 (đáp án cô: C)")
];

const T2 = [
  mc("(21) Why has Ali sent Olivia this message?", ["A. to see if Olivia will play with them next week", "B. to check if Olivia injured herself doing sport", "C. to find out how Olivia broke her arm", "D. to let Olivia know that she is important for her team"], 3,
    "Ali viết “We needed you – you're our strongest player!” → để Olivia biết bạn ấy quan trọng với đội (D).", "BTVN Day 15 · Test 2 NKSP · câu 21 (đáp án cô: D)",
    { ctx: "Olivia,\nI'm sorry to hear about your broken arm. Our last match wasn't great. We needed you - you're our strongest player! Next week we're going to play at home. Come and see us!\nAli" }),
  mc("(22) What does the text say?", ["A. The smaller cases aren't too heavy to carry.", "B. The shop will take the bigger suitcases to your house free of charge.", "C. You can take the hand luggage on any plane.", "D. Large suitcases are now available at half price."], 0,
    "“light hand luggage” = vali xách tay nhẹ (A). B sai: “cheap” delivery ≠ free; C sai: “most airlines” ≠ any plane; D: không nói giảm nửa giá.", "Test 2 NKSP · câu 22 (đáp án cô: A)",
    { ctx: "BAGGAGE SALE\nWide range of light hand luggage suitable for most airlines\nCheap home delivery for larger suitcases" }),
  mc("(23) All mammals drink milk when they are babies. A dolphin is a mammal. Therefore …", ["A. A dolphin drinks milk all its life.", "B. A dolphin never drinks milk.", "C. A dolphin drinks milk when it is young.", "D. A dolphin lays eggs."], 2,
    "Suy luận: động vật có vú bú sữa khi còn bé; cá heo là động vật có vú → cá heo bú sữa khi còn nhỏ.", "Test 2 NKSP · câu 23 (đáp án cô: C)", { g: "sangtao" }),
  mc("(24) Chọn hình thay vào ô trống (?).", ["Hình A", "Hình B", "Hình C", "Hình D"], 1,
    "Hàng 1: hình thứ hai là hình thứ nhất lật trái–phải (đen trái/sọc phải → sọc trái/đen phải). Hàng 2 làm tương tự: hình vuông sọc-trái/đen-phải lật lại thành đen-trái/sọc-phải (cùng kiểu sọc ngang) = B.", "Test 2 NKSP · câu 24 (đáp án cô: B) · hình vault vẽ lại từ phiếu", { g: "sangtao", svg: MATRIX_SVG }),
  mc("(25) You are thirsty, so you get a glass. What should you do next? (4 tranh)", ["A. Rót nước từ bình vào cốc (pour water into the glass)", "B. Lấy cốc từ trong tủ ra (take a glass from the cupboard)", "C. Để cốc trên bàn rồi đi khỏi (leave the glass on the table and walk away)", "D. Bỏ cốc vào thùng rác (throw the glass in the bin)"], 0,
    "Đã có cốc rồi (bước lấy cốc xong) → bước tiếp theo để hết khát là rót nước vào cốc. Mô tả 4 tranh do vault chép lại từ phiếu.", "Test 2 NKSP · câu 25 (đáp án cô: A)", { g: "sangtao" }),
  mc("(26) Most crisps are made ___ potatoes.", ["of", "from", "with", "by"], 1,
    "made from = làm từ (nguyên liệu bị biến đổi, không còn nhận ra) — khoai chiên xong “don't taste like potatoes any more”. made of dùng khi vật liệu vẫn giữ nguyên.", "Test 2 NKSP · bài Crisps · câu 26 (đáp án cô: B)", { ctx: CRISPS }),
  mc("(27) They often taste ___ salt.", ["of", "with", "as", "like"], 0,
    "taste of + vị (có vị muối). Cô chốt A. (Gặp “taste like + danh từ” = có vị giống…, nhưng đề này chọn of.)", "Test 2 NKSP · câu 27 (đáp án cô: A)", { ctx: CRISPS }),
  mc("(28) …you usually only ___ 1 for a packet.", ["cost", "spend", "lose", "pay"], 3,
    "Chủ ngữ là người (you): pay + số tiền + for + món hàng. Chủ ngữ là vật mới dùng cost (A packet costs 1).", "Test 2 NKSP · câu 28 (đáp án cô: D)", { ctx: CRISPS }),
  mc("(29) They ___ well with sandwiches also…", ["match", "combine", "go", "come"], 2,
    "go well with = hợp với, ăn kèm tốt với.", "Test 2 NKSP · câu 29 (đáp án cô: C)", { ctx: CRISPS }),
  mc("(30) More people pass through the Gare du Nord than any other station.", TF, 0,
    "Bài: Gare du Nord là ga đông nhất châu Âu tính theo số người lên xuống tàu → Right.", "Test 2 NKSP · bài Europe's Busiest Train Stations · câu 30 (đáp án cô: Right)", { ctx: TRAINS, g: "benchi" }),
  mc("(31) People started to use the new Gare du Nord in 1865.", TF, 1,
    "Ga mới mở năm 1864, hoàn thành 1865 nhưng người ta đã dùng trong lúc xây → bắt đầu dùng 1864, không phải 1865 → Wrong.", "Test 2 NKSP · câu 31 (đáp án cô: Wrong)", { ctx: TRAINS, g: "benchi" }),
  mc("(32) Clapham Junction was a very busy station when it opened.", TF, 2,
    "Bài chỉ nói hiện nay ga rất đông, không nói gì về lúc mới mở năm 1863 → Doesn't say.", "Test 2 NKSP · câu 32 (đáp án cô: Doesn't say)", { ctx: TRAINS, g: "benchi" }),
  mc("(33) More trains pass through Clapham Junction than the Gare du Nord.", TF, 0,
    "“The station in Europe that's got the most trains passing through it is Clapham Junction” → Right.", "Test 2 NKSP · câu 33 (đáp án cô: Right)", { ctx: TRAINS, g: "benchi" }),
  mc("(34) What is Ronnie's project about?", ["A. New friends at school", "B. Ways to make his school better", "C. His favorite hobbies", "D. School holidays"], 1,
    "John hỏi lại: “The title of the project is ‘Ways to Make my School Better’, is that right?”", "Test 2 NKSP · bài thư · câu 34 (đáp án cô: B)", { ctx: LETTER, g: "benchi" }),
  mc("(35) What is John's first idea for the project?", ["A. Talking about school buildings", "B. Talking about sports activities", "C. Talking about school rules", "D. Talking about teachers"], 2,
    "“Well first of all, how about talking about the rules?” (ý thứ hai là clubs, ý thứ ba là buildings).", "Test 2 NKSP · câu 35 (đáp án cô: C)", { ctx: LETTER, g: "benchi" }),
  mc("(36) Which new club does John mention in the letter?", ["A. Dance club", "B. Chess club", "C. Science club", "D. Music club"], 3,
    "“Is there a music club or a film-making club?” → Music club.", "Test 2 NKSP · câu 36 (đáp án cô: D)", { ctx: LETTER, g: "benchi" }),
  mc("(37) How does John suggest making the school buildings look nicer?", ["A. Adding pictures or photos on the walls", "B. Painting them a different color", "C. Building more classrooms", "D. Buying new desks"], 0,
    "“How about some pictures or photos on the walls inside the school?”", "Test 2 NKSP · câu 37 (đáp án cô: A)", { ctx: LETTER, g: "benchi" }),
  mc("(38) “She is taller than her brother.” — câu nào cùng nghĩa?", ["A. Her brother is taller than her.", "B. Her brother is as tall as her.", "C. Her brother is shorter than her.", "D. She is the shortest in the family."], 2,
    "A cao hơn B ⇔ B thấp hơn A.", "Test 2 NKSP · câu 38 (đáp án cô: C)"),
  mc("(39) “You mustn't park your car here.” — câu nào cùng nghĩa?", ["A. You can park your car here if you want.", "B. You don't have to park your car here.", "C. You are not allowed to park your car here.", "D. This is a good place to park your car."], 2,
    "mustn't = cấm, không được phép = are not allowed to. (Đừng nhầm với don't have to = không cần phải.)", "Test 2 NKSP · câu 39 (đáp án cô: C)"),
  mc("(40) “This smartphone belongs to Peter.” — câu nào cùng nghĩa?", ["A. This is Peter's smartphone.", "B. Peter wants to buy this smartphone.", "C. Peter lost his smartphone today.", "D. This smartphone is for Peter's friend."], 0,
    "belong to = thuộc về → This is Peter's … (sở hữu cách).", "Test 2 NKSP · câu 40 (đáp án cô: A)")
];

// =====================================================================
// CHẶNG 2 — NOTES DAY 16 (23 mục)
// [cụm, nghĩa, nhóm(P cụm/từ nối · J tính từ · V động từ · N danh từ), câu ví dụ của cô, dạng điền vào câu (đúng như trong câu), phiên âm]
// =====================================================================
const NOTES = [
  ["from now on", "từ bây giờ trở đi", "P", null, null, null],
  ["by accident", "tình cờ, vô ý", "P", "I deleted the file ____.", "by accident", "/ˈæksɪdənt/"],
  ["on purpose", "cố ý", "P", "He didn't hit you ____.", "on purpose", "/ˈpɜːpəs/"],
  ["in a hurry", "vội vàng", "P", "Sorry, I can't talk now. I'm ____.", "in a hurry", null],
  ["pay by credit card", "trả bằng thẻ tín dụng", "P", null, null, null],
  ["pay in cash", "trả bằng tiền mặt", "P", null, null, null],
  ["break up (for the holidays)", "nghỉ học (để nghỉ lễ)", "P", "We ____ for the summer holidays next Friday.", "break up", null],
  ["get through life", "sống qua, vượt qua cuộc sống", "P", "She ____ without a car.", "got through life", null],
  ["get the sack", "bị đuổi việc", "P", "He was always late, so he ____.", "got the sack", null],
  ["get promoted", "được thăng chức", "P", "My mum ____ to manager last year.", "got promoted", null],
  ["be on strike", "đình công", "P", "The bus drivers ____ today, so I have to walk.", "are on strike", null],
  ["have an audition", "đi thử vai", "P", "She ____ for the school play tomorrow.", "has an audition", "/ɔːˈdɪʃn/"],
  ["give sb a lift", "cho ai đi nhờ xe", "P", "My dad can ____ to school.", "give you a lift", null],
  ["quick-tempered", "nóng tính", "J", "My uncle is ____. He gets angry very easily.", "quick-tempered", "/ˌkwɪk ˈtempəd/"],
  ["rehearsal", "buổi diễn tập", "N", "We have a ____ for the concert this afternoon.", "rehearsal", "/rɪˈhɜːsl/"],
  ["childish", "trẻ con, ấu trĩ", "J", "Stop being so ____! You're 15 now.", "childish", "/ˈtʃaɪldɪʃ/"],
  ["sustainable", "bền vững", "J", "Cycling is a ____ way to travel.", "sustainable", "/səˈsteɪnəbl/"],
  ["contagious", "dễ lây", "J", "Flu is very ____, so stay at home.", "contagious", "/kənˈteɪdʒəs/"],
  ["fantasize", "mơ mộng, tưởng tượng", "V", "He often ____ about being a famous footballer.", "fantasizes", "/ˈfæntəsaɪz/"],
  ["generate", "tạo ra", "V", "Solar panels ____ electricity from sunlight.", "generate", "/ˈdʒenəreɪt/"],
  ["permanent", "lâu dài, vĩnh viễn", "J", "She is looking for a ____ job.", "permanent", "/ˈpɜːmənənt/"],
  ["recruitment", "sự tuyển dụng", "N", "The ____ process takes two weeks.", "recruitment", "/rɪˈkruːtmənt/"],
  ["ownership", "quyền sở hữu", "N", "Car ____ is growing among young people.", "ownership", "/ˈəʊnəʃɪp/"]
];
// câu tự soạn cho 3 mục cô không cho câu ví dụ (mục 1, 5, 6)
const NOTES_OWN = {
  0: ["I was late three times this week. ____, I will get up earlier.", "From now on"],
  4: ["I don't have any cash with me. Can I ____?", "pay by credit card"],
  5: ["The little shop doesn't take cards, so I have to ____.", "pay in cash"]
};
const NOTES_ACC = {
  "from now on": ["from now on"], "break up": ["break up", "break-up"], "quick-tempered": ["quick-tempered", "quick tempered"],
  "fantasizes": ["fantasizes", "fantasises"], "got through life": ["got through life", "got through her life"]
};
const noteDistr = (i) => {
  const grp = NOTES[i][2], same = NOTES.map((n, k) => k).filter(k => k !== i && NOTES[k][2] === grp), rest = NOTES.map((n, k) => k).filter(k => k !== i && NOTES[k][2] !== grp);
  const pool = same.concat(rest), pick = [];
  for (let s = 0, p = (i * 3) % Math.max(same.length, 1); pick.length < 3 && s < pool.length * 2; s++, p++) { const k = pool[p % pool.length]; if (!pick.includes(k)) pick.push(k); }
  return pick;
};
const MEAN = NOTES.map((n, i) => {
  const d = noteDistr(i), all = [i].concat(d), pos = i % 4, ord = d.slice(); ord.splice(pos, 0, i);
  return mc("Notes Day 16 · mục " + (i + 1) + ": “" + n[0] + "” nghĩa là gì?", ord.map(k => NOTES[k][1]), pos,
    "“" + n[0] + "” = " + n[1] + "." + (n[3] ? " Ví dụ của cô: " + n[3].replace("____", n[4]) : ""), "Notes Day 16 · mục " + (i + 1), { g: "kiennhan" });
});
const CLOZE = NOTES.map((n, i) => {
  const own = NOTES_OWN[i], sent = own ? own[0] : n[3], ans = own ? own[1] : n[4];
  return fill("Điền cụm/từ còn thiếu (gõ tiếng Anh):\n" + sent, NOTES_ACC[ans] || NOTES_ACC[ans.toLowerCase()] || [ans],
    "Đáp án: “" + ans + "” (" + n[1] + ")." + (own ? " Câu này vault tự soạn (mục này cô không cho câu ví dụ)." : " Câu ví dụ nguyên văn trong notes của cô."),
    "Notes Day 16 · mục " + (i + 1), { hint: "Gợi ý nghĩa: " + n[1], g: "canthan", src: own ? "own" : "" });
});
// trọng âm theo phiên âm trong notes của cô: [từ, phiên âm, số âm tiết, âm tiết có trọng âm chính]
const STRESS = [
  ["accident", "/ˈæksɪdənt/", 3, 1], ["purpose", "/ˈpɜːpəs/", 2, 1], ["rehearsal", "/rɪˈhɜːsl/", 2, 2], ["contagious", "/kənˈteɪdʒəs/", 3, 2],
  ["fantasize", "/ˈfæntəsaɪz/", 3, 1], ["generate", "/ˈdʒenəreɪt/", 3, 1], ["permanent", "/ˈpɜːmənənt/", 3, 1], ["recruitment", "/rɪˈkruːtmənt/", 3, 2],
  ["ownership", "/ˈəʊnəʃɪp/", 3, 1], ["sustainable", "/səˈsteɪnəbl/", 4, 2]
];
const STR = STRESS.map(([w, ipa, n, p]) => mc("Trọng âm chính của “" + w + "” " + ipa + " rơi vào âm tiết thứ mấy? (đếm theo phiên âm; dấu ˈ đứng ngay trước âm có trọng âm)",
  Array.from({ length: n }, (_, i) => "Âm tiết " + (i + 1)), p - 1,
  "Theo phiên âm của cô " + ipa + ": dấu ˈ đứng trước âm tiết thứ " + p + ". (Phát âm/trọng âm là dạng bài có trong đề Day 16 — Part A.II.)", "Notes Day 16 · phiên âm", { g: "kiennhan" }));

// =====================================================================
// CHẶNG 3 — LÝ THUYẾT DAY 16: Subject–verb agreement + Nouns
// =====================================================================
const AGR = [
  mc("The director and actor ___ here. (director và actor là CÙNG MỘT người)", ["is", "are"], 0,
    "Quy tắc and #1: hai danh từ cùng chỉ 1 người/1 vật → động từ số ít. (Không có “the” thứ hai = cùng một người.)", "Lý thuyết Day 16 · and (1)"),
  mc("The director and the actor ___ here. (hai người khác nhau)", ["is", "are"], 1,
    "Hai danh từ chỉ 2 người khác nhau (có “the” cho từng người) → động từ số nhiều.", "Lý thuyết Day 16 · and (2)"),
  mc("You or I ___ wrong.", ["is", "are", "am"], 2,
    "Chủ ngữ nối bằng or/nor/neither…nor/either…or → chia theo chủ ngữ thứ HAI (I → am).", "Lý thuyết Day 16 · or/nor", { g: "canthan" }),
  mc("Neither John nor his friends ___ seen this movie before.", ["has", "have"], 1,
    "Chia theo chủ ngữ thứ hai: his friends (số nhiều) → have.", "Lý thuyết Day 16 · neither…nor"),
  mc("Mr Smith, accompanied by his wife and children, ___ leaving tonight.", ["is", "are"], 0,
    "as well as / together with / along with / accompanied by → chia theo chủ ngữ CHÍNH (Mr Smith, số ít), bỏ qua phần thêm vào.", "Lý thuyết Day 16 · accompanied by"),
  fill("Everything ___ ready. (be)", ["is"], "every-/no-/any- (everything, everyone, nobody, anything…) → động từ số ít.", "Lý thuyết Day 16 · every/no/any"),
  mc("None of the money ___ been found.", ["has", "have"], 0,
    "None of the + danh từ KHÔNG đếm được (money) → động từ số ít.", "Lý thuyết Day 16 · none of (1)"),
  fill("None of the students ___ finished the exam yet. (have/has)", ["have"], "None of the + danh từ đếm được số nhiều (students) → động từ số nhiều.", "Lý thuyết Day 16 · none of (2)"),
  mc("One of my family's members ___ going to Singapore next month.", ["is", "are"], 0,
    "One of / Each of / Every of / Either of + danh từ số nhiều → động từ số ít (chủ ngữ thật là “one”).", "Lý thuyết Day 16 · one of"),
  mc("Mathematics ___ my favourite subject.", ["is", "are"], 0,
    "News, Mathematics, Physics, Economics, Politics… có chữ -s nhưng nghĩa số ít → động từ số ít. (Câu do vault soạn theo quy tắc của cô.)", "Lý thuyết Day 16 · chủ ngữ có -s nghĩa số ít", { src: "own" }),
  mc("The police ___ here.", ["is", "are"], 1,
    "police, staff, cattle, crew, goods luôn là số nhiều → are.", "Lý thuyết Day 16 · luôn số nhiều"),
  mc("The staff at this school ___ very friendly.", ["is", "are"], 1,
    "staff luôn là danh từ số nhiều (cùng nhóm với police, cattle, crew, goods). Câu do vault soạn theo quy tắc của cô.", "Lý thuyết Day 16 · luôn số nhiều", { src: "own" }),
  fill("8 hours of sleeping ___ enough. (be)", ["is"], "Từ chỉ tiền bạc, thời gian, khoảng cách, kích cỡ → luôn chia số ít.", "Lý thuyết Day 16 · tiền/thời gian"),
  mc("A thousand dollars ___ a large sum of money.", ["is", "are"], 0,
    "Số tiền (a thousand dollars) coi như một khoản → số ít.", "Lý thuyết Day 16 · tiền bạc"),
  fill("My family ___ a coffee shop. (cả nhà cùng mở MỘT tiệm — open)", ["opens"], "Danh từ tập hợp (family, class, team, government…): nhấn vào cả tập thể → số ít → opens.", "Lý thuyết Day 16 · danh từ tập hợp (1)"),
  fill("My family ___ a coffee shop. (mỗi người trong nhà đều mở một tiệm riêng — open)", ["open"], "Danh từ tập hợp: nhấn vào từng cá nhân trong tập thể → số nhiều → open.", "Lý thuyết Day 16 · danh từ tập hợp (2)"),
  fill("The homeless ___ really poor. (be)", ["are"], "the + tính từ chỉ một nhóm người (the homeless, the poor, the rich) → động từ luôn số nhiều.", "Lý thuyết Day 16 · tính từ như danh từ"),
  mc("Each team ___ a different colour.", ["wear", "wears"], 1,
    "each / every + danh từ → động từ số ít.", "Lý thuyết Day 16 · bảng Subject–Verb"),
  fill("Someone ___ kidnapped the President! (have/has)", ["has"], "everyone / someone / no one → số ít → has.", "Lý thuyết Day 16 · bảng Subject–Verb"),
  mc("Three hours ___ long enough.", ["is", "are"], 0,
    "Khoảng thời gian/tiền/khoảng cách coi như một khối → số ít.", "Lý thuyết Day 16 · bảng Subject–Verb"),
  mc("Each of the students ___ a book on the desk.", ["has", "have"], 0,
    "Each of + danh từ số nhiều → động từ số ít. (Câu do vault soạn theo quy tắc “one of / each of”.)", "Lý thuyết Day 16 · one of / each of", { src: "own" })
];
const NOUN = [
  mc("Câu nào đúng?", ["That's wonderful news!", "That's a wonderful news!"], 0,
    "news là danh từ KHÔNG đếm được → không có a/an, không thêm s.", "Lý thuyết Day 16 · Countable/Uncountable"),
  mc("Câu nào đúng?", ["Can you give me some information?", "Can you give me some informations?"], 0,
    "information không đếm được → không có -s.", "Lý thuyết Day 16 · Countable/Uncountable"),
  mc("Câu nào đúng?", ["I need an advice.", "I need a piece of advice."], 1,
    "advice không đếm được → không dùng an; muốn đếm thì dùng đơn vị: a piece of advice.", "Lý thuyết Day 16 · Counting uncountable nouns"),
  mc("Hai lời khuyên = two ___ of advice.", ["pieces", "pairs", "glasses"], 0,
    "a piece of + advice/information/cake/bread/chocolate → số nhiều: two pieces of …", "Lý thuyết Day 16 · Counting uncountable nouns"),
  mc("Hai cái quần dài = two ___ of trousers.", ["pieces", "pairs", "kinds"], 1,
    "Đồ vật có hai nửa dùng a pair of: trousers, glasses, binoculars, shoes → two pairs of trousers.", "Lý thuyết Day 16 · Counting uncountable nouns"),
  mc("Rachael bought ___ binoculars.", ["a", "a pair of", "an"], 1,
    "binoculars (ống nhòm) → a pair of binoculars.", "Sách WSC trang 88 · bài C (câu 5)", { src: "mix" }),
  mc("Which is correct? (một tiếng động)", ["A noise woke me up.", "Noises is woke me up."], 0,
    "noise (âm thanh nói chung, không đếm được) ↔ a noise (MỘT tiếng động, đếm được): “A noise woke me up.” Phương án sai do vault soạn.", "Lý thuyết Day 16 · Same noun – different meaning", { src: "mix" }),
  fill("Can we have two ___, please? (coffee — số nhiều, nghĩa là hai cốc)", ["coffees"], "coffee (thức uống, không đếm được) ↔ two coffees (hai cốc). Cô cũng chấp nhận two cups of coffee.", "Lý thuyết Day 16 · Same noun – different meaning (sách WSC trang 88 · D6)"),
  mc("We went for a walk in the ___. (khu rừng)", ["wood", "woods"], 1,
    "wood (chất liệu gỗ, không đếm được) ↔ woods (khu rừng nhỏ / nhiều loại gỗ).", "Lý thuyết Day 16 · Same noun – different meaning"),
  mc("a ___ shop (cửa hàng giày)", ["shoe", "shoes"], 0,
    "Noun + Noun: danh từ đứng trước thường để số ít: a shoe shop, a book sale — không nói a shoes shop.", "Lý thuyết Day 16 · Noun + Noun"),
  mc("There's a ___ sale in the town hall.", ["book", "books"], 0,
    "a book sale (danh từ đứng trước giữ số ít).", "Sách WSC trang 88 · bài C (câu 6)"),
  mc("She is a member of a ___ club. (câu lạc bộ thể thao)", ["sport", "sports"], 1,
    "Ngoại lệ cô nêu: a sports club (không phải a sport club); tương tự a clothes shop.", "Lý thuyết Day 16 · Noun + Noun (exception)"),
  mc("The traffic ___ terrible this morning.", ["was", "were"], 0,
    "traffic là danh từ không đếm được → động từ số ít (was). (Ví dụ cô: “The traffic was terrible.”)", "Lý thuyết Day 16 · bảng Subject–Verb"),
  mc("I need a little ___.", ["advice", "friends", "computers"], 0,
    "a little / much dùng với danh từ KHÔNG đếm được (advice); many / a few với danh từ đếm được. Câu do vault soạn theo bảng của cô.", "Lý thuyết Day 16 · Countable/Uncountable", { src: "own" })
];
const P88 = [
  ["Every window was broken.", "Every windows were broken.", "C1"], ["My earnings aren't enough to live on.", "My earning isn't enough to live on.", "C2"],
  ["There was litter everywhere.", "There were litters everywhere.", "C3"], ["We went to the hotel to get some food.", "We went to the hotel to get a food.", "C4"],
  ["Rachael bought a pair of binoculars.", "Rachael bought a binoculars.", "C5"], ["There's a book sale in the town hall.", "There's a books sale in the town hall.", "C6"],
  ["I'll have a glass of orange juice, please.", "I'll have a glass orange juice, please.", "C7"], ["The reporter needed two pieces of information.", "The reporter needed two informations.", "C8"],
  ["We can't sit here because the grass is wet.", "We can't sit here because the grass are wet.", "D1"], ["Do you want some butter on your bread?", "Do you want a butter on your bread?", "D2"],
  ["All my belongings were stolen.", "All my belongings was stolen.", "D3"], ["Do you have any information about hotels?", "Do you have any informations about hotels?", "D4"],
  ["The police are questioning two men.", "The police is questioning two men.", "D5"], ["Can we have two coffees, please?", "Can we have two coffee, please?", "D6"],
  ["The news isn't very good, I'm afraid.", "The news aren't very good, I'm afraid.", "D7"], ["I just want to go into this shoe shop.", "I just want to go into this shoes shop.", "D8"],
  ["It's only a short journey by train.", "It's only a short travel by train.", "D9"]
];
const P88W = {
  C1: "every + danh từ số ít → động từ số ít (was).", C2: "earnings (tiền kiếm được) luôn dùng số nhiều → aren't.", C3: "litter (rác) không đếm được → không thêm -s, dùng was.",
  C4: "food không đếm được → some food, không có a.", C5: "binoculars → a pair of binoculars.", C6: "Noun + Noun: a book sale (book số ít).",
  C7: "a glass of + đồ uống — cần “of”.", C8: "information không đếm được → two pieces of information.", D1: "grass không đếm được → số ít (is).",
  D2: "butter không đếm được → some butter, không có a.", D3: "belongings (đồ đạc) là danh từ số nhiều → were.", D4: "information không có -s.",
  D5: "police luôn số nhiều → are.", D6: "two coffees (hai cốc) — số nhiều thêm -s.", D7: "news số ít (dù có -s) → isn't.", D8: "Noun + Noun: a shoe shop.", D9: "journey đếm được, nghĩa chuyến đi; travel là danh từ không đếm được (a short travel là sai)."
};
const PR88 = P88.map(([ok, bad, id], i) => {
  const first = i % 2 === 0, o = first ? [ok, bad] : [bad, ok];
  return mc("Sách WSC trang 88, bài " + id[0] + " — câu " + id[1] + ": chọn câu ĐÚNG.", o, first ? 0 : 1,
    "Đáp án cô: “" + ok + "”. " + P88W[id], "Đáp án trang 88 · bài " + id[0] + " câu " + id[1] + " (đúng: sách; sai: vault soạn)", { src: "mix", g: "canthan" });
});

// =====================================================================
// CHẶNG PHỤ — MINI TEST DAY 15 (giới từ, 35 câu) — Bit ở nhóm 6.6-7.7 điểm
// =====================================================================
const MT = [
  ["Can you look ___ my cat while I'm on holiday?", ["after", "for", "up", "at"], 0, "look after = chăm sóc."],
  ["Stop crying and pull yourself ___!", ["up", "together", "out", "away"], 1, "pull yourself together = bình tĩnh lại, trấn tĩnh."],
  ["I put ___ some money every month to buy a new bike.", ["off", "out", "away", "up"], 2, "put away = để dành, cất đi."],
  ["My great-grandfather passed ___ last year.", ["out", "away", "off", "by"], 1, "pass away = qua đời."],
  ["We've run ___ of milk. Can you buy some?", ["off", "down", "away", "out"], 3, "run out of = hết."],
  ["The teacher let Tom ___ this time, but he must not be late again.", ["off", "out", "away", "in"], 0, "let sb off = tha, không phạt."],
  ["How much do you spend ___ books every month?", ["for", "on", "in", "at"], 1, "spend (tiền) on sth."],
  ["This birthday card was made ___ hand.", ["with", "from", "by", "on"], 2, "by hand = làm bằng tay."],
  ["The lift is ___ of order, so we have to take the stairs.", ["off", "out", "away", "in"], 1, "out of order = hỏng, không hoạt động."],
  ["She was ___ a loss for words when she saw the present.", ["in", "on", "by", "at"], 3, "at a loss for words = không nói nên lời."],
  ["The bus drivers are ___ strike today.", ["at", "in", "on", "off"], 2, "on strike = đình công (cũng là mục 11 notes Day 16)."],
  ["Mum warned us ___ swimming in the river alone.", ["about", "for", "with", "on"], 0, "warn sb about sth/V-ing = cảnh báo ai về điều gì."]
];
const MT_FILL = [
  ["Peter always boasts ___ his new phone.", "about", "boast about = khoe khoang về."],
  ["She apologised ___ being late for class.", "for", "apologise (to sb) for V-ing = xin lỗi vì."],
  ["My dad complained ___ the waiter about the cold soup.", "to", "complain to sb about sth = phàn nàn với ai về điều gì."],
  ["If I ___ you, I would go to bed early.", "were", "Câu điều kiện loại 2: If I were you, I would … (dùng were cho mọi ngôi)."],
  ["There is only a small ___ of water in the glass.", "amount", "a small amount of + danh từ không đếm được (water); number of dùng với đếm được."],
  ["Brush your teeth twice ___ day.", "a", "twice a day = hai lần một ngày."],
  ["Lan is by ___ the best singer in our class.", "far", "by far + so sánh nhất = hơn hẳn, vượt xa."]
];
const MT_BOX = ["break", "selection", "dates", "collection", "destination", "shopping"];
const MT_C = [
  ["Hoi An is a great place for a city ___.", 0, "city break = kỳ nghỉ ngắn ở thành phố."],
  ["The mall has a huge ___ of toys and games.", 1, "a huge selection of = nhiều lựa chọn."],
  ["This old temple ___ back to the 11th century.", 2, "date back to = có từ (thời điểm nào)."],
  ["The museum has an impressive ___ of old paintings.", 3, "a collection of = bộ sưu tập."],
  ["Da Nang is an amazing tourist ___.", 4, "tourist destination = điểm đến du lịch."],
  ["We didn't buy anything. We just went window ___.", 5, "go window shopping = đi ngắm đồ, không mua."]
];
const MT_D = [
  ["She was confused ___ the dates.", ["with", "on", "about", "in"], 2, "confused about = bối rối về."],
  ["His book is different ___ mine.", ["about", "from", "for", "between"], 1, "different from = khác với."],
  ["The boy is afraid ___ snakes.", ["of", "on", "in", "about"], 0, "afraid of = sợ."],
  ["Iraq is rich ___ oil.", ["on", "at", "to", "in"], 3, "rich in = giàu (tài nguyên)."],
  ["Smoking is harmful ___ our health.", ["for", "with", "to", "about"], 2, "harmful to = có hại cho."],
  ["We are proud ___ our people's heroic tradition.", ["at", "in", "on", "of"], 3, "proud of = tự hào về."]
];
const MT_E = [
  ["Did they provide you ___ a map of the area?", "with", "provide sb with sth = cung cấp cho ai cái gì."],
  ["Be careful when you get ___ the bus.", "off", "get off the bus = xuống xe buýt (get on = lên)."],
  ["The beach is close, so we can go on ___ from the hotel.", "foot", "on foot = đi bộ."],
  ["Why don't you go to Brighton ___ car this weekend?", "by", "by car = bằng ô tô (phương tiện: by + danh từ không có a/the)."]
];
const MINI = [].concat(
  MT.map((m, i) => mc("(" + (i + 1) + ") " + m[0], m[1], m[2], m[3], "Mini test Day 15 · A · câu " + (i + 1), { g: "kiennhan" })),
  MT_FILL.map((m, i) => fill("(" + (13 + i) + ") " + m[0] + "  (gõ 1 từ)", [m[1]], m[2], "Mini test Day 15 · B · câu " + (13 + i))),
  MT_C.map((m, i) => mc("(" + (20 + i) + ") " + m[0] + "  (chọn từ trong khung)", MT_BOX, m[1], m[2], "Mini test Day 15 · C · câu " + (20 + i), { g: "kiennhan" })),
  MT_D.map((m, i) => mc("(" + (26 + i) + ") " + m[0], m[1], m[2], m[3], "Mini test Day 15 · D · câu " + (26 + i), { g: "kiennhan" })),
  MT_E.map((m, i) => fill("(" + (32 + i) + ") " + m[0] + "  (gõ 1 từ)", [m[1]], m[2], "Mini test Day 15 · E · câu " + (32 + i)))
);

// =====================================================================
// CÁC CHẶNG
// =====================================================================
const part = (name, items) => ({ name, items });
const CHANGS = [
  { id: "d15", name: "Chặng 1 — BTVN Day 15 (2 đề thi thử)", short: "BTVN Day 15", date: "đáp án cô gửi ở Day 16", color: "#41d99b", icon: "book",
    blurb: "Làm lại 2 đề phiếu BTVN Day 15: Test 1 UMS (câu 31-60) và Test 2 NKSP (câu 21-40) — 50 câu, đáp án chính thức của cô.",
    parts: [part("Test 1 — UMS (câu 31-60)", T1), part("Test 2 — NKSP (câu 21-40)", T2)] },
  { id: "n16", name: "Chặng 2 — Notes Day 16", short: "Notes Day 16", date: "23 mục từ vựng/cụm từ", color: "#f5c542", icon: "bolt",
    blurb: "23 mục notes Day 16: chọn nghĩa, gõ lại cụm vào câu của cô (đúng chính tả!) và trọng âm theo phiên âm.",
    parts: [part("Chọn nghĩa (23 mục)", MEAN), part("Điền cụm vào câu (gõ tiếng Anh)", CLOZE), part("Trọng âm theo phiên âm", STR)] },
  { id: "t16", name: "Chặng 3 — Lý thuyết Day 16", short: "Lý thuyết D16", date: "Subject–verb agreement + Nouns", color: "#3fa7f5", icon: "shield",
    blurb: "Hòa hợp chủ ngữ – động từ (and, or/nor, as well as, every-, none of, one of, danh từ tập hợp…), danh từ đếm được/không đếm được, noun + noun, và các câu bài thực hành SGK trang 88.",
    parts: [part("Hòa hợp chủ ngữ – động từ", AGR), part("Danh từ đếm được / không đếm được / noun + noun", NOUN), part("Thực hành SGK trang 88: chọn câu đúng", PR88)] },
  { id: "mt15", name: "Chặng phụ — Mini test Day 15 (giới từ)", short: "Mini test D15", date: "35 câu · điểm lớp ở nhóm 6.6-7.7", color: "#ff5a5f", icon: "belt",
    blurb: "Bài Mini test giới từ Day 15 (35 câu) làm lại có đáp án và giải thích — cụm động từ, cụm cố định, tính từ + giới từ. Ôn thêm vì điểm mini test là chỗ cần cố gắng nhất.",
    parts: [part("A–E. Giới từ & cụm động từ", MINI)] }
];
// làm phẳng: items có n, id; sections = [tên, từ, đến)
CHANGS.forEach(ch => { ch.items = []; ch.sections = []; ch.parts.forEach(p => { const a = ch.items.length; p.items.forEach(it => ch.items.push(it)); ch.sections.push([p.name, a, ch.items.length]); }); ch.items.forEach((it, i) => { it.n = i + 1; it.id = ch.id + "-" + (i + 1); }); });
