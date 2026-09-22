/*
 * NGÂN HÀNG CÂU HỎI — BỔ SUNG cho "Trạm Kiểm Soát Anh Ngữ" (Bit, Up English, Day 10)
 * ======================================================================
 * Snapshot phần MỚI THÊM vào SUBJECTS của game Artifact "Trạm Kiểm Soát Anh Ngữ" trong lần cập
 * nhật 2026-09-21 (Duyên yêu cầu: tạo đề ôn tập buổi 9+10, tách theo mảng kỹ năng, mỗi mảng đi từ
 * Dễ → Khó, cuối cùng có đề Tổng Hợp). Đây KHÔNG phải toàn bộ SUBJECTS — chỉ là phần mới, dùng kèm
 * với file gốc raw/bit/2026-09-12-up-english-ngan-hang-cau-hoi-kttd1.js (Day 1→9) để có đầy đủ.
 * Artifact hiện tại (đã publish bản đầy đủ gồm cả 2 phần):
 * https://claude.ai/artifact/J3JnJHT7Y5ETr1MvY4JFxD
 *
 * Vì sao tách phon_de10/mixed_de4 khỏi subject cũ: 2 đề này được CHÈN THÊM vào cuối mảng `des` của
 * subject 'phon' và 'mixed' đã có sẵn (không tạo subject mới) — xem đúng vị trí chèn trong file
 * Artifact đầy đủ nếu cần đối chiếu.
 *
 * Nguồn nội dung: raw/bit/2026-09-21-up-english-lop5-day10-day11-drive-snapshot.md (đề + đáp án
 * chính thức Day 10). Câu nào KHÔNG lấy nguyên từ đề Day 10 thật (tự soạn thêm cho đủ mức Dễ/Trung
 * bình) đều ghi rõ trong `ref`/`tip` — dùng kiến thức ngữ pháp/từ vựng chuẩn, rủi ro sai thấp.
 *
 * CÁCH TÁI SỬ DỤNG: xem hướng dẫn đầy đủ ở đầu file
 * raw/bit/2026-09-12-up-english-ngan-hang-cau-hoi-kttd1.js — nguyên tắc giống hệt: đọc lại Artifact
 * đầy đủ, sửa khối SUBJECTS, republish CÙNG URL, rồi snapshot lại phần mới vào 1 file .js mới.
 * ======================================================================
 */

/* ================= 1. Thêm vào cuối subj 'phon'.des (sau phon_trongam) ================= */
var PHON_DE10 = { id:'phon_de10', label:'Đề 4 — Day 10 (Ngữ âm thi thật)', ref:"Đề Day 10 Part 2 câu 1-5 (đáp án chính thức)", questions:[
  mkWord(["climber","debtor","plumber","robber"],3,"‘robber’ phát âm rõ chữ ‘b’; climber/debtor/plumber có ‘b’ câm hoặc biến âm khác — Đề Day 10 câu 1."),
  mkWord(["sour","our","flour","pour"],3,"‘pour’ đọc /ɔːr/; sour/our/flour đọc /aʊər/ — Đề Day 10 câu 2."),
  mkWord(["grammar","damage","mammal","drama"],3,"‘drama’ âm ‘a’ đọc /ɑː/; grammar/damage/mammal đọc /æ/ — Đề Day 10 câu 3."),
  mkWord(["develop","adjective","generous","popular"],0,"‘develop’ trọng âm âm 2; 3 từ còn lại trọng âm âm 1 — Đề Day 10 câu 4.",true),
  mkWord(["Brazil","Iraq","Norway","Japan"],2,"‘Norway’ trọng âm âm 1; Brazil/Iraq/Japan trọng âm âm 2 — Đề Day 10 câu 5.",true)
]};

/* ================= 2. Subject mới: Trạm Từ Vựng — Day 10 ================= */
var VOCAB10_SUBJECT = {
  key:'vocab10', title:'Trạm Từ Vựng — Day 10', icon:'📖', accent:'#34d399',
  des:[
    { id:'vocab10_de1', label:'Đề 1 — Dễ', ref:"Day 10 Notes (16 từ)", questions:[
      mk("‘Homesick’ (tính từ) nghĩa là gì?","Nhớ nhà",["Trang chủ","Thú vị","Vụng về"],"Day 10 Notes #1 — cũng là đáp án câu 6 đề Day 10 vì ‘homesick’ là TÍNH TỪ, khác 3 từ còn lại (danh từ ghép)."),
      mk("‘Homepage’ nghĩa là gì?","Trang chủ",["Trang cuối","Sách giáo khoa","Tin nhắn"],"Day 10 Notes #2."),
      mk("Từ nào có nghĩa gần giống ‘lovely’ (dễ thương, thú vị)?","Delightful",["Nasty","Obnoxious","Clumsy"],"Day 10 câu 7: delightful = lovely."),
      mk("‘Nasty’ nghĩa là gì?","Tồi tệ, khó chịu",["Thú vị","Thành thạo","Nhớ nhà"],"Day 10 Notes #5."),
      mk("‘Clumsy’ nghĩa là gì?","Vụng về",["Khéo léo","Nhanh nhẹn","Thông minh"],"Day 10 Notes #7 — trái nghĩa với ‘adept’ (câu 8 đề Day 10)."),
      mk("‘Chemist's’ là nơi nào?","Hiệu thuốc",["Siêu thị","Bệnh viện","Trường học"],"Day 10 Notes #8 — xuất hiện trong câu 11 đề Day 10 (‘gone to the chemist's’)."),
      mk("‘Snorkelling’ là hoạt động gì?","Lặn biển với ống thở",["Trượt tuyết","Leo núi","Đua thuyền"],"Day 10 Notes #15."),
      mk("‘Volunteering’ nghĩa là gì?","Công việc tình nguyện",["Đi du lịch","Thi đấu thể thao","Học ngoại ngữ"],"Day 10 Notes #16.")
    ]},
    { id:'vocab10_de2', label:'Đề 2 — Khó', ref:"Day 10 Notes (16 từ) + câu 8,19,24 đề Day 10", questions:[
      mk("‘Obnoxious’ nghĩa là gì?","Khó chịu, đáng ghét",["Dễ chịu","Thú vị","Nhớ nhà"],"Day 10 Notes #4 — trái nghĩa với ‘delightful’."),
      mk("‘She is very adept at solving puzzles.’ — ‘Adept’ gần nghĩa nhất với từ nào?","Skilled",["Clumsy","Nervous","Careless"],"Day 10 câu 8: adept ≠ clumsy."),
      mk("Thành ngữ ‘as blind as a bat’ dùng để chỉ điều gì?","Không nhìn rõ",["Rất khoẻ mạnh","Rất thông minh","Rất nhanh nhẹn"],"Day 10 Notes #9, cũng là đáp án câu 19 đề Day 10."),
      mk("‘Paralympics’ là gì?","Thế vận hội dành cho vận động viên khuyết tật",["Giải bóng đá thế giới","Cuộc thi âm nhạc quốc tế","Kỳ thi học sinh giỏi"],"Day 10 Notes #10, tổ chức 4 năm/lần — câu 24 đề Day 10."),
      mk("‘Donald Duck is a fictional character.’ — ‘Fictional character’ nghĩa là gì?","Nhân vật hư cấu (trong truyện/phim)",["Người thật ngoài đời","Diễn viên nổi tiếng","Ca sĩ"],"Day 10 Notes #11."),
      mk("‘Awardees’ là những ai?","Những người được trao giải thưởng",["Người tổ chức giải thưởng","Người chấm thi","Khán giả xem lễ trao giải"],"Day 10 Notes #12."),
      mk("Cấu trúc ‘apologise ___ sb ___ sth’ điền đúng 2 giới từ theo thứ tự nào?","to / for",["for / to","to / to","with / for"],"Day 10 Notes #13: apologise TO sb FOR sth."),
      mk("‘It's no use waiting for him.’ Câu này có nghĩa gần nhất là gì?","Chờ anh ấy thì vô ích",["Nên chờ anh ấy","Anh ấy sẽ đến sớm","Không được phép chờ"],"Day 10 Notes #14 — cấu trúc ‘It's no use + V-ing’, cũng là câu 42 phần Viết đề Day 10.")
    ]},
    { id:'vocab10_de3', label:'Đề 3 — Mở rộng (từ bài đọc)', ref:"Trích bài đọc Nobel Prize / A new life / Duck Tales, đề Day 10-11 — từ tự chọn thêm, không nằm trong Notes chính thức", questions:[
      mk("‘Worthwhile’ (trích bài Nobel Prize: ‘worthwhile contributions to mankind’) nghĩa là gì?","Đáng giá, xứng đáng",["Vô ích","Nguy hiểm","Miễn phí"],"Trích bài đọc Nobel Prize, đề Day 10 phần Đọc hiểu câu 26-30."),
      mk("‘Contribution’ nghĩa là gì?","Sự đóng góp",["Sự trừng phạt","Sự cạnh tranh","Sự chỉ trích"],"Trích bài đọc Nobel Prize."),
      mk("‘He foresaw its destructive powers too late.’ — ‘Foresee/foresaw’ nghĩa là gì?","Lường trước, đoán trước",["Quên đi","Che giấu","Phát minh ra"],"Trích bài đọc Nobel Prize."),
      mk("‘Destructive’ nghĩa là gì?","Mang tính phá huỷ",["Mang tính xây dựng","Mang tính giải trí","Mang tính giáo dục"],"Trích bài đọc Nobel Prize — ‘destructive powers’ của thuốc nổ."),
      mk("‘Award ceremony’ nghĩa là gì?","Buổi lễ trao giải",["Cuộc thi viết","Phòng họp","Bài phát biểu"],"Trích bài đọc Nobel Prize."),
      mk("‘I have a permanent job now.’ — ‘Permanent’ nghĩa là gì?","Lâu dài, cố định",["Tạm thời","Bán thời gian","Nguy hiểm"],"Trích bài đọc ‘A new life’, đề Day 10 phần Đọc hiểu câu 31-35."),
      mk("‘My first dive was incredible.’ — ‘Incredible’ gần nghĩa nhất với từ nào?","Amazing",["Boring","Ordinary","Frightening"],"Trích bài đọc ‘A new life’."),
      mk("‘I am a devoted Donald Duck fan.’ — ‘Devoted’ nghĩa là gì?","Hết lòng, say mê",["Thờ ơ","Nghi ngờ","Mệt mỏi"],"Trích bài đọc ‘Duck Tales’ (nguồn phiếu Day 11 làm quen trước).")
    ]}
  ]
};

/* ================= 3. Subject mới: Trạm Ngữ Pháp Nâng Cao — Day 10 ================= */
var GRAM10_SUBJECT = {
  key:'gram10', title:'Trạm Ngữ Pháp Nâng Cao — Day 10', icon:'🧭', accent:'#f472b6',
  des:[
    { id:'gram10_de1', label:'Đề 1 — Dễ (ôn lại các thì cơ bản)', ref:"Lý thuyết thì động từ Day 2 + bị động Day 8-9, luyện lại trước khi vào đề Day 10 thật", questions:[
      mk("Chọn dạng đúng: She ___ to school every day.","goes",["go","is going","going"],"Thói quen lặp lại hàng ngày → hiện tại đơn."),
      mk("Chọn dạng đúng: Look! The dog ___ in the garden now.","is running",["run","runs","ran"],"‘now’ + đang diễn ra → hiện tại tiếp diễn."),
      mk("Chọn dạng đúng: I ___ my grandmother last Sunday.","visited",["visit","visits","have visited"],"‘last Sunday’ → quá khứ đơn."),
      mk("Chọn dạng đúng: They ___ football at the moment.","are playing",["play","plays","played"],"‘at the moment’ → hiện tại tiếp diễn."),
      mk("Chọn dạng đúng: We ___ our homework already.","have finished",["finish","finished","are finishing"],"‘already’ + việc vừa xong → hiện tại hoàn thành."),
      mk("Chọn dạng đúng: He ___ breakfast yet.","hasn't eaten",["didn't eat","doesn't eat","isn't eating"],"‘yet’ ở câu phủ định → hiện tại hoàn thành."),
      mk("Chọn dạng đúng: My father ___ a teacher for 10 years.","has been",["is","was","will be"],"‘for 10 years’, còn tiếp diễn tới hiện tại → hiện tại hoàn thành."),
      mk("Chọn dạng bị động cơ bản: A new bridge ___ last year.","was built",["built","is built","has built"],"Bị động, quá khứ đơn: was/were + Vp2.")
    ]},
    { id:'gram10_de2', label:'Đề 2 — Trung bình', ref:"Ôn lại phân biệt thì + bị động trước khi vào đề Day 10 thật (Đề 3)", questions:[
      mk("I ___ here since 2015.","have lived",["live","lived","am living"],"‘since + mốc thời gian’ → hiện tại hoàn thành."),
      mk("They ___ for two hours now — still no bus!","have been waiting",["wait","waited","are waiting"],"Nhấn mạnh khoảng thời gian còn tiếp diễn → hiện tại hoàn thành tiếp diễn."),
      mk("While I ___ dinner, the phone rang.","was cooking",["cooked","cook","have cooked"],"Hành động dài đang diễn ra bị việc khác xen vào → quá khứ tiếp diễn."),
      mk("By the time we arrived, the film ___ already.","had already started",["already started","has already started","was already starting"],"Xảy ra TRƯỚC một mốc quá khứ khác → quá khứ hoàn thành."),
      mk("I ___ the answer, so don't ask me again.","know",["am knowing","knowing","was knowing"],"‘know’ là động từ tri giác/trạng thái — không chia tiếp diễn."),
      mk("The work must ___ by Friday.","be finished",["finish","be finish","finishing"],"Modal (must) + be + Vp2 ở dạng bị động."),
      mk("Your bike ___ repairing.","needs",["need","is needing","needed"],"‘Need + V-ing’ = need to be done."),
      mk("He ___ to London — he's still there.","has gone",["has been","went","goes"],"‘gone to’ = đi rồi, còn ở đó, chưa về (khác ‘been to’).")
    ]},
    { id:'gram10_de3', label:'Đề 3 — Khó (đề Day 10 thật)', ref:"Đề Day 10 Part 2 câu 9,10,11,13-22,25 (đáp án chính thức)", questions:[
      mk("Ask her to come and see me when she ___ her work.","has finished",["will finish","finished","finishing"],"Đề Day 10 câu 9: mệnh đề thời gian (when) chỉ tương lai → hiện tại hoàn thành."),
      mk("The soup ___ weird. I think you ___ sugar instead of salt.","tastes / used",["is tasting / use","is tasting / have","tastes / have"],"Đề Day 10 câu 10: ‘taste’ không tiếp diễn; vế sau là quá khứ đơn."),
      mk("My mother ___ the chemist's. She'll be back soon.","has gone to",["has gone in","has been to","has been in"],"Đề Day 10 câu 11: ‘gone to’ = đi rồi chưa về."),
      mk("I arrived just ___ time for my flight to Paris.","in",["at","on","by"],"Đề Day 10 câu 13: cụm cố định ‘in time’ = kịp giờ."),
      mk("The Internet has brought ___ great changes in the way we get information.","about",["up","out","back"],"Đề Day 10 câu 14: ‘bring about’ = gây ra, dẫn đến."),
      mk("I love ___ beer.","dark tasty German",["tasty German dark","German tasty dark","German dark tasty"],"Đề Day 10 câu 15: thứ tự tính từ OSASCOM."),
      mk("He is thinking of changing his car ___ a bigger one.","for",["on","with","to"],"Đề Day 10 câu 16: ‘change X for Y’."),
      mk("I'd prefer ___ rather than ___ the evening inside watching TV.","to go out / spend",["to go out / to spend","going out / spending","go out / spend"],"Đề Day 10 câu 17: ‘prefer to V rather than V’."),
      mk("She suggested ___ to the concert.","going",["go","should go","to go"],"Đề Day 10 câu 18: ‘suggest + V-ing’."),
      mk("Put your glasses on! You're as blind as ___ without them!","a bat",["a mouse","an owl","a ghost"],"Đề Day 10 câu 19: thành ngữ ‘as blind as a bat’."),
      mk("I saw someone ___ a stone at the window and run away.","throw",["is throwing","threw","to throw"],"Đề Day 10 câu 20: động từ tri giác (see) + O + V nguyên mẫu."),
      mk("We waited for you ___ it got dark.","until",["when","by","while"],"Đề Day 10 câu 21: ‘until’ = chờ liên tục cho đến khi."),
      mk("She went to ___ hospital to visit her grandmother.","the",["Ø (không mạo từ)","a","an"],"Đề Day 10 câu 22: đến THĂM (không phải bệnh nhân) → dùng ‘the’."),
      mk("Susan: ‘Is there any dessert?’ Ann: ‘Of course. ___ yourself to some chocolate in the fridge.’","Help",["Serve","Enjoy","Give"],"Đề Day 10 câu 25: cụm cố định ‘Help yourself to something’.")
    ]}
  ]
};

/* ================= 4. Subject mới: Trạm Đọc Hiểu — Day 10 ================= */
var READING10_SUBJECT = {
  key:'reading10', title:'Trạm Đọc Hiểu — Day 10', icon:'📚', accent:'#facc15',
  des:[
    { id:'reading10_de1', label:'Đề 1 — Dễ (Đúng/Sai)', ref:"Bài đọc Nobel Prize, đề Day 10 Part 3", questions:[
      mk("Đúng hay Sai? Alfred Nobel đã phát minh ra thuốc nổ (dynamite).","Đúng",["Sai"],"Bài đọc mở đầu: ‘After inventing dynamite, Swedish-born Alfred Nobel...’"),
      mk("Đúng hay Sai? Nobel tạo ra quỹ giải thưởng ngay sau khi phát minh ra thuốc nổ.","Sai",["Đúng"],"Ông tạo quỹ năm 1895, chỉ 2 tuần trước khi mất — rất lâu sau khi phát minh."),
      mk("Đúng hay Sai? Ban đầu giải Nobel có 5 lĩnh vực, sau đó bổ sung thêm kinh tế vào năm 1968.","Đúng",["Sai"],"Bài đọc: ‘Originally there were five awards... The fund added economics in 1968’."),
      mk("Đúng hay Sai? Lễ trao giải Nobel luôn diễn ra ngày 10/12 vì đó là ngày SINH của Nobel.","Sai",["Đúng"],"Đó là ngày ông MẤT, không phải ngày sinh — cũng là điểm bẫy ở câu 29 đề Day 10."),
      mk("Đúng hay Sai? Không có giải Nobel nào được trao trong giai đoạn 1940-1942.","Đúng",["Sai"],"Bài đọc: ‘There were no awards presented from 1940 to 1942 at the beginning of World War II.’")
    ]},
    { id:'reading10_de2', label:'Đề 2 — Trung bình (đề Day 10 thật)', ref:"Đề Day 10 Part 3 câu 26-30 (đáp án chính thức)", questions:[
      mk("When did the first award ceremony take place?","1901",["1985","1962","1968"],"Đề Day 10 câu 26: kinh tế thêm 1968, ‘67 năm sau lễ trao giải đầu tiên’ → 1901."),
      mk("Why did Nobel create the Nobel Prize?","To recognise worthwhile contributions to humanity",["To stop wars","To remember the inventor of dynamite","To spend money"],"Đề Day 10 câu 27."),
      mk("In which area have Americans received the most awards?","Science",["Literature","Peace","Economics"],"Đề Day 10 câu 28."),
      mk("Which statement is NOT true?","Ceremonies take place on December 10 to remember Nobel's invention.",["Awards vary in monetary value.","Politics can play an important role in selecting the winners.","A few individuals have won two awards."],"Đề Day 10 câu 29."),
      mk("How many fields can receive the Nobel Prize?","6",["2","5","10"],"Đề Day 10 câu 30: 5 lĩnh vực ban đầu + kinh tế (1968).")
    ]},
    { id:'reading10_de3', label:'Đề 3 — Khó (đề Day 10 thật)', ref:"Đề Day 10 Part 3 câu 31-40 (đáp án chính thức) — bài 'A new life' + 'Superheroes'", questions:[
      mk("Bài 'A new life' — '...I began to feel tired of doing the same thing every day. (31) ___' Chọn câu đúng nhất:","I decided I needed a break.",["I began joking to friends about sending in an application.","Afterwards, some people were surprised by my decision but I wasn't too worried.","I had trained in icy water in the UK so the crystal clear warm water felt amazing."],"Đề Day 10 câu 31."),
      mk("Bài 'A new life' — '...help protect the beaches and sea life. (32) ___ I had some diving experience...' Chọn câu đúng nhất:","I began joking to friends about sending in an application.",["I decided I needed a break.","I work far harder than I used to.","I needed to explain that first."],"Đề Day 10 câu 32."),
      mk("Bài 'A new life' — '...I accepted. (33) ___ After all, the volunteer job was only for two months...' Chọn câu đúng nhất:","Afterwards, some people were surprised by my decision but I wasn't too worried.",["I decided I needed a break.","That's why I knew it was a terrible plan.","They always ask lots of questions."],"Đề Day 10 câu 33."),
      mk("Bài 'A new life' — '...My first dive was incredible. (34) ___ I felt so lucky...' Chọn câu đúng nhất:","I had trained in icy water in the UK so the crystal clear warm water felt amazing.",["I began joking to friends about sending in an application.","I work far harder than I used to.","I decided I needed a break."],"Đề Day 10 câu 34."),
      mk("Bài 'A new life' — '...not everything about my new life is perfect. (35) ___ However, I can't imagine going back...' Chọn câu đúng nhất:","I work far harder than I used to.",["I had trained in icy water in the UK so the crystal clear warm water felt amazing.","I decided I needed a break.","They always ask lots of questions."],"Đề Day 10 câu 35."),
      mk("Bài 'Superheroes' — '(36) ___ the first Superman story was written in 1938, superheroes have appeared in comics.' Chọn từ đúng:","Since",["Until","From","Before"],"Đề Day 10 câu 36."),
      mk("Bài 'Superheroes' — '...superheroes have (37) ___ in various comic books around the world.' Chọn từ đúng:","appeared",["shown","entered","come"],"Đề Day 10 câu 37."),
      mk("Bài 'Superheroes' — '...they have (38) ___ better known as film characters.' Chọn từ đúng:","become",["returned","changed","grown"],"Đề Day 10 câu 38."),
      mk("Bài 'Superheroes' — '(39) ___ superhero powers vary widely, superhuman strength and flying are common.' Chọn từ đúng:","Although",["Because","If","So"],"Đề Day 10 câu 39."),
      mk("Bài 'Superheroes' — '...a superhero's identity is normally (40) ___ secret.' Chọn từ đúng:","kept",["held","put","got"],"Đề Day 10 câu 40.")
    ]}
  ]
};

/* ================= 5. Subject mới: Trạm Viết — Day 10 ================= */
var WRITING10_SUBJECT = {
  key:'writing10', title:'Trạm Viết — Day 10', icon:'✍️', accent:'#60a5fa',
  des:[
    { id:'writing10_de1', label:'Đề 1 — Dễ (đề Day 10 thật)', ref:"Đề Day 10 Part 4 câu 41-45 (đáp án chính thức)", questions:[
      mk("Sắp xếp đúng: more / friends / have, happy / you / feel","The more friends you have, the happier you feel.",["The more friends have you, the more happy you feel.","More friends you have, more happy you feel.","The much friends you have, the happy you feel."],"Đề Day 10 câu 41: so sánh kép ‘The more..., the more...’."),
      mk("Sắp xếp đúng: It / no use / wait / Dave; he / not come.","It is no use waiting for Dave; he won't come.",["It is no use to wait Dave; he won't come.","It has no use waiting for Dave; he won't come.","It is no use wait for Dave; he won't come."],"Đề Day 10 câu 42."),
      mk("Sắp xếp đúng: Why / Jane / always appear / busy?","Why does Jane always appear busy?",["Why Jane always appears busy?","Why is Jane always appear busy?","Why Jane does always appear busy?"],"Đề Day 10 câu 43."),
      mk("Sắp xếp đúng: Since / children / stay / school / now / we've / decide / go / see / movie.","Since the children are staying at school now, we've decided to go to see a movie.",["Since the children stay at school now, we've decided to go to see a movie.","Since the children have stayed at school now, we've decided to go see a movie.","Since the children were staying at school now, we've decided to go to see a movie."],"Đề Day 10 câu 44."),
      mk("Sắp xếp đúng: This / first time / Tom / ever / go / school / himself.","This is the first time Tom has ever gone to school by himself.",["This is the first time Tom ever goes to school by himself.","This was the first time Tom has ever gone to school by himself.","This is the first time Tom has ever went to school by himself."],"Đề Day 10 câu 45.")
    ]},
    { id:'writing10_de2', label:'Đề 2 — Trung bình (luyện trước)', ref:"Tự soạn thêm để luyện đúng 5 cấu trúc trước khi làm Đề 3 (câu gốc thật của Day 10)", questions:[
      mk("Viết lại: I'm sorry I broke your pen. (APOLOGISE)","I apologize for breaking your pen.",["I apologize for break your pen.","I apologize to break your pen.","I apologize breaking your pen."],"Cấu trúc ‘apologize for + V-ing’."),
      mk("Viết lại: Linh likes cats more than dogs. (TO)","Linh prefers cats to dogs.",["Linh prefers cats than dogs.","Linh prefers cats more dogs.","Linh prefers to cats dogs."],"Cấu trúc ‘prefer A to B’."),
      mk("Viết lại: Mai is the tallest student in the class. (OTHER)","No other student in the class is as tall as Mai.",["No other student in the class is tall as Mai.","No other student in the class as tall as Mai.","No other student in the class taller than Mai."],"So sánh nhất viết lại: ‘No other + N + as...as’."),
      mk("Viết lại: I haven't seen my friend since last year. (LAST)","I last saw my friend last year.",["I last saw my friend since last year.","I last see my friend last year.","I have last saw my friend last year."],"‘last + V (quá khứ)...’ thay cho ‘haven't...since’."),
      mk("Viết lại: The tea was very hot. She couldn't drink it. (TOO)","The tea was too hot for her to drink.",["The tea was too hot to her to drink.","The tea was too hot for her drink.","The tea was so hot for her to drink."],"Cấu trúc ‘too + adj + for sb + to V’.")
    ]},
    { id:'writing10_de3', label:'Đề 3 — Khó (đề Day 10 thật)', ref:"Đề Day 10 Part 4 câu 46-50 (đáp án chính thức)", questions:[
      mk("Viết lại: I'm sorry I was rude to you yesterday. (APOLOGISE)","I apologize for being rude to you yesterday.",["I apologize to be rude to you yesterday.","I apologize being rude to you yesterday.","I apologize for be rude to you yesterday."],"Đề Day 10 câu 46."),
      mk("Viết lại: Susan enjoys pizza more than she enjoys burgers. (TO)","Susan prefers pizza to burgers.",["Susan prefers pizza than burgers.","Susan prefers to pizza burgers.","Susan prefers pizza more burgers."],"Đề Day 10 câu 47."),
      mk("Viết lại: Ann is the best reporter of all. (OTHER)","No other reporter is as good as Ann.",["No other reporter is good as Ann.","No other reporter as good as Ann.","No other reporter is more good than Ann."],"Đề Day 10 câu 48."),
      mk("Viết lại: I haven't met my aunt since I was 10 years old. (LAST)","I last met my aunt when I was 10 years old.",["I last met my aunt since I was 10 years old.","I last meet my aunt when I was 10 years old.","I have last met my aunt when I was 10 years old."],"Đề Day 10 câu 49."),
      mk("Viết lại: He could not afford the car. (TOO)","The car was too expensive for him to buy.",["The car was too expensive to him to buy.","The car was so expensive for him to buy.","The car too was expensive for him to buy."],"Đề Day 10 câu 50.")
    ]}
  ]
};

/* ================= 6. Thêm vào cuối subj 'mixed'.des (sau mixed_de3) ================= */
var MIXED_DE4 = { id:'mixed_de4', label:'Đề 4 — Tổng hợp Day 9-10 (mới)', ref:'Trộn có kiểm soát từ các trạm Day 10 mới + ôn lại điểm cũ liên quan — soi lại đề gốc ở trạm tương ứng nếu sai', questions:[
  mkWord(["climber","debtor","plumber","robber"],3,"‘robber’ phát âm rõ chữ ‘b’ — Đề Day 10 câu 1, ôn lại Trạm Phát Âm Đề 4."),
  mk("‘Homesick’ nghĩa là gì?","Nhớ nhà",["Trang chủ","Thú vị","Vụng về"],"Ôn lại Trạm Từ Vựng Đề 1."),
  mk("My mother ___ the chemist's. She'll be back soon.","has gone to",["has gone in","has been to","has been in"],"Ôn lại Trạm Ngữ Pháp Nâng Cao Đề 3, câu 11 đề Day 10."),
  mk("The bridge ___ last year.","was built",["is built","has been built","builds"],"Ôn lại Trạm Ngữ Pháp Nâng Cao Đề 1 — bị động quá khứ đơn."),
  mk("When did the first award ceremony take place?","1901",["1985","1962","1968"],"Ôn lại Trạm Đọc Hiểu Đề 2, câu 26 đề Day 10."),
  mk("I love ___ beer.","dark tasty German",["tasty German dark","German tasty dark","German dark tasty"],"Ôn lại Trạm Ngữ Pháp Nâng Cao Đề 3, câu 15 đề Day 10 — thứ tự tính từ OSASCOM."),
  mk("‘It's no use ___ for him.’ (WAIT)","waiting",["wait","to wait","waited"],"‘It's no use + V-ing’ — ôn lại Trạm Từ Vựng Đề 2."),
  mkWord(["develop","adjective","generous","popular"],0,"‘develop’ trọng âm âm 2, còn lại âm 1 — Đề Day 10 câu 4, ôn lại Trạm Phát Âm Đề 4.",true),
  mk("He acts as if he ___ everything.","knew",["knows","has known","had known"],"Giả định không có thật ở hiện tại: ‘as if’ + quá khứ đơn."),
  mk("‘___ the first Superman story was written in 1938, superheroes have appeared in comics.’","Since",["Until","From","Before"],"Ôn lại Trạm Đọc Hiểu Đề 3, câu 36 đề Day 10."),
  mk("Viết lại: Susan enjoys pizza more than she enjoys burgers. (TO)","Susan prefers pizza to burgers.",["Susan prefers pizza than burgers.","Susan prefers to pizza burgers.","Susan prefers pizza more burgers."],"Ôn lại Trạm Viết Đề 3, câu 47 đề Day 10."),
  mk("‘Paralympics’ được tổ chức mấy năm một lần?","4 năm",["2 năm","3 năm","5 năm"],"Ôn lại Trạm Từ Vựng Đề 2, câu 24 đề Day 10."),
  mk("We waited for you ___ it got dark.","until",["when","by","while"],"Ôn lại Trạm Ngữ Pháp Nâng Cao Đề 3, câu 21 đề Day 10."),
  mk("Bài 'A new life': '...I began to feel tired of doing the same thing every day. ___' Chọn câu đúng nhất:","I decided I needed a break.",["I began joking to friends about sending in an application.","I work far harder than I used to.","They always ask lots of questions."],"Ôn lại Trạm Đọc Hiểu Đề 3, câu 31 đề Day 10."),
  mk("‘Fictional character’ nghĩa là gì?","Nhân vật hư cấu",["Người thật ngoài đời","Diễn viên nổi tiếng","Ca sĩ"],"Ôn lại Trạm Từ Vựng Đề 2."),
  mk("That's the man ___ daughter works at the TV studio.","whose",["that","who","whom"],"Ôn lại Trạm Ngữ Pháp Nâng Cao Đề 3, câu 10 đề Day 10 — đại từ quan hệ sở hữu."),
  mk("Viết lại: Ann is the best reporter of all. (OTHER)","No other reporter is as good as Ann.",["No other reporter is good as Ann.","No other reporter as good as Ann.","No other reporter is more good than Ann."],"Ôn lại Trạm Viết Đề 3, câu 48 đề Day 10."),
  mk("Susan: 'Is there any dessert?' Ann: 'Of course. ___ yourself to some chocolate.'","Help",["Serve","Enjoy","Give"],"Ôn lại Trạm Ngữ Pháp Nâng Cao Đề 3, câu 25 đề Day 10.")
]};
