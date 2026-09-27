// Ngân hàng câu hỏi game "Người Bạn Bí Ẩn — Tuần 3" (Bool, English, 2CI3, tuần 21-25/9/2026)
// Artifact sống: https://claude.ai/artifact/KNUpjaJ6ADrpjo9vn3BBUy
// Đây là bản snapshot mảng LEVELS (5 trạm, 46 câu) dùng để publish artifact trên — lưu lại đề
// phòng mất file scratchpad (bài học từ vụ mất script KTTD1 của Bit, xem game-hoa-bai-hoc/SKILL.md
// bước 8). Muốn sửa/thêm câu: đọc lại artifact bằng Artifact tool (action "read"), lấy đúng khung
// trang (HTML/CSS/JS còn lại) từ artifact, rồi thay mảng LEVELS bên dưới bằng bản mới.
//
// Nguồn nội dung: 46 câu TỰ SOẠN (không phải đáp án gốc của giáo viên) dựa trên:
// - Bảng "Nội dung kiến thức tuần khối 2CI" (Eng_KTT_Tuần 3 27092026.png, raw/bool/... — chưa
//   snapshot riêng, xem trong Google Drive Bool/2CI3/Nội dung, Kiến thức/)
// - 3 trang phiếu "Cambridge English Worksheet Grade 2CI - Week 3" đã làm + chấm 22/9/2026
//   (Drive: Bool/2CI3/English/Unit 1 + 2/E_W3_22092026_1.jpg, _2.jpg, _3.jpg)
// - Cambridge Global English Stage 2 Workbook, Unit 2 "Good neighbours", mục 2.5 (tr.32-33) và
//   2.6 "A lot of kids" (tr.34-35) — xem raw/bool/2026-09-21-cambridge-stage2-workbook-unit2-drive-snapshot.md
// Rủi ro sai gần như không có (kiến thức ngữ pháp/từ vựng chuẩn, phổ thông, đúng phạm vi đã học).
// Quyết định của Duyên (27/9): đưa cả mục 2.6 (trước đó 21/9 từng chủ động bỏ qua) và từ vựng nơi
// chốn trong thị trấn vào game, vì "việc học không phải chỉ để con đi thi".

var LEVELS = [
  {
    key:"town", accent:"#5aa9ff", eyebrow:"Trạm 1", title:"Ga Tàu Thị Trấn",
    sub:"Từ vựng nơi chốn · 10 câu",
    cheat:[
      "Từ vựng nơi chốn trong thị trấn: funfair (hội chợ) · bus stop (điểm xe buýt) · train station (ga tàu) · airport (sân bay) · shopping centre (trung tâm mua sắm) · café (quán cà phê) · library (thư viện) · bookshop (hiệu sách) · cinema (rạp phim) · swimming pool (bể bơi) · hospital (bệnh viện) · farm (nông trại).",
      "Câu chuyện Paul: mỗi cuối tuần Paul và em gái đi chơi ở thành phố — tối có hội chợ, đi xe buýt từ bus stop, mua quần áo ở shopping centre, ăn sáng ở café, chụp photos pháo hoa."
    ],
    questions:[
      {q:"“Every weekend, they go to the city. In the evening, there is a ___ with big fireworks and games to play.”", options:["farm","funfair","library"], answer:1,
        explain:"<b>Funfair</b> = hội chợ, có pháo hoa (fireworks) và trò chơi (games) — đúng bài đọc Paul vừa làm 22/9."},
      {q:"“First, they go to the ___ to take a bus to the city.”", options:["bus stop","train station","airport"], answer:0,
        explain:"Muốn đi xe buýt (take a bus) thì phải ra <b>bus stop</b> (điểm dừng xe buýt)."},
      {q:"“Let's go to the ___ to buy some new clothes!”", options:["swimming pool","bookshop","shopping centre"], answer:2,
        explain:"Mua quần áo mới (new clothes) → đi <b>shopping centre</b> (trung tâm mua sắm)."},
      {q:"“We can have breakfast at the ___.”", options:["café","cinema","hospital"], answer:0,
        explain:"Ăn sáng (have breakfast) → ở <b>café</b> (quán cà phê)."},
      {q:"“They play games and take some ___ of the fireworks.”", options:["games","photos","tickets"], answer:1,
        explain:"Chụp ảnh pháo hoa → take <b>photos</b> (ảnh chụp)."},
      {q:"Nơi có rất nhiều sách để mượn về đọc gọi là gì?", options:["library","cinema","farm"], answer:0,
        explain:"<b>Library</b> = thư viện, nơi mượn sách miễn phí (khác bookshop là hiệu sách bán sách)."},
      {q:"Nơi tàu hoả dừng lại đón/trả khách gọi là gì?", options:["airport","train station","bus stop"], answer:1,
        explain:"<b>Train station</b> = ga tàu hoả."},
      {q:"Nơi máy bay cất cánh/hạ cánh gọi là gì?", options:["airport","harbour","train station"], answer:0,
        explain:"<b>Airport</b> = sân bay."},
      {q:"Nơi để xem phim trên màn hình lớn gọi là gì?", options:["cinema","bookshop","café"], answer:0,
        explain:"<b>Cinema</b> = rạp chiếu phim."},
      {type:"typed", q:"Gõ đúng chính tả (2 từ, có dấu cách): nơi có bể nước lớn để tập bơi.",
        placeholder:"Gõ 2 từ...", accept:["swimming pool"], answerDisplay:"swimming pool",
        explain:"<b>swimming pool</b> — 2 từ tách nhau: swimming (bơi) + pool (bể)."}
    ]
  },
  {
    key:"read", accent:"#34d399", eyebrow:"Trạm 2", title:"Trạm Bệnh Viện & Thú Y",
    sub:"Đọc hiểu · 8 câu",
    cheat:[
      "Bài đọc phòng chờ bệnh viện: có người bị broken leg (gãy chân), broken hand (gãy tay), một bạn nhỏ đang playing (chơi) dưới sàn, trên bàn có magazines (tạp chí).",
      "Bài đọc về Vet: vet = a doctor for animals (bác sĩ thú y). Vet giúp dogs, cats, horses, birds, rabbits, hamsters khoẻ mạnh; đôi khi đến farm khám cows, pigs.",
      "Nhớ: liệt kê nhiều đồ vật (nhiều hơn 1) → dùng <b>There are</b>, không dùng “is”."
    ],
    questions:[
      {q:"Trong phòng chờ, mọi người đang ngồi đợi ở đâu?", options:["the hospital","the cinema","the farm"], answer:0,
        explain:"Bài đọc: “The people are at the <b>hospital</b>.” (bệnh viện)."},
      {q:"“The boy on the floor is ___.” (cậu bé đang làm gì dưới sàn?)", options:["sleeping","playing","reading"], answer:1,
        explain:"Đáp án gốc: “The boy on the floor is <b>playing</b>.” — nhớ động từ thêm -ing khi tả hành động đang diễn ra."},
      {q:"“The man with glasses has a broken ___.”", options:["leg","hand","arm"], answer:1,
        explain:"Đáp án gốc: người đeo kính bị gãy <b>hand</b> (tay)."},
      {q:"“There ___ three magazines on the table.” — chọn is/are đúng.", options:["is","are"], answer:1,
        explain:"“Three magazines” là số nhiều → phải dùng <b>are</b>: “There are three magazines on the table.” — đây đúng là câu Linh viết nhầm thành “is” lần trước, nhớ kỹ nhé!"},
      {q:"“What is a vet?”", options:["An animal","A doctor for animals","A doctor for plants"], answer:1,
        explain:"Vet = <b>a doctor for animals</b> (bác sĩ chữa bệnh cho động vật)."},
      {q:"“Vets only help dogs and cats.” — Đúng hay Sai?", options:["True","False"], answer:1,
        explain:"Bài đọc ghi vet còn giúp cả horses, birds, rabbits, hamsters, và cả cows/pigs ở farm → câu này <b>False</b>."},
      {q:"“I bring my dog and my cat to the vet when they are ___.”", options:["happy","sick","big"], answer:1,
        explain:"Mang thú cưng đến bác sĩ thú y khi chúng bị <b>sick</b> (ốm)."},
      {q:"Vet đến thăm nông trại (big farm) để khám hai loại vật nuôi nào?", options:["cats and dogs","cows and pigs","birds and fish"], answer:1,
        explain:"Bài đọc: vet visits big farms to check on animals like <b>cows and pigs</b> (bò và lợn)."}
    ]
  },
  {
    key:"words", accent:"#b98cff", eyebrow:"Trạm 3", title:"Núi Từ Mới",
    sub:"Từ vựng bài 2.6 “A lot of kids” · 10 câu",
    cheat:[
      "Từ mới bài 2.6: kids (trẻ em) · apartment building (chung cư) · street (đường phố) · country (đất nước) · town/city (thị trấn/thành phố) · sea/ocean (biển/đại dương) · river (sông) · mountain (núi) · best friends (bạn thân nhất) · wonder (tự hỏi, thắc mắc) · know (biết).",
      "Tiền tố <b>un-</b> đứng trước 1 từ = mang nghĩa “KHÔNG/CHƯA”: know (biết) → un<b>known</b> (chưa biết/xa lạ). Bài thư mẫu bắt đầu bằng “Dear unknown friend,” (Bạn chưa quen biết ơi)."
    ],
    questions:[
      {q:"Một toà nhà cao, nhiều gia đình cùng sống ở các căn hộ riêng — gọi là gì?", options:["apartment building","country","river"], answer:0,
        explain:"<b>Apartment building</b> = chung cư (toà nhà có nhiều căn hộ/apartment)."},
      {q:"Con đường có nhà cửa, cửa hàng hai bên trong thị trấn gọi là gì?", options:["street","mountain","ocean"], answer:0,
        explain:"<b>Street</b> = đường phố."},
      {q:"Việt Nam, Nhật Bản, Anh... mỗi cái đó gọi là một ___.", options:["street","country","city"], answer:1,
        explain:"<b>Country</b> = đất nước, quốc gia."},
      {q:"Vùng nước mặn rất rộng lớn, còn lớn hơn cả sông, gọi là gì?", options:["river","sea/ocean","street"], answer:1,
        explain:"<b>Sea/ocean</b> = biển/đại dương."},
      {q:"Dòng nước dài chảy qua đất liền rồi đổ ra biển gọi là gì?", options:["river","mountain","town"], answer:0,
        explain:"<b>River</b> = con sông."},
      {q:"Một ngọn đồi rất cao gọi là gì?", options:["mountain","apartment building","city"], answer:0,
        explain:"<b>Mountain</b> = ngọn núi."},
      {q:"Những người bạn mà mình yêu quý nhất, thân nhất gọi là gì?", options:["kids","best friends","country"], answer:1,
        explain:"<b>Best friends</b> = bạn thân nhất."},
      {q:"Khi tò mò, muốn biết một điều gì đó nhưng chưa chắc chắn, tiếng Anh dùng động từ gì?", options:["know","wonder","live"], answer:1,
        explain:"<b>Wonder</b> = tự hỏi, thắc mắc, tò mò muốn biết."},
      {type:"typed", q:"Thêm tiền tố <b>un-</b> vào từ “known” (đã biết) để được nghĩa “chưa quen biết, xa lạ”. Gõ từ đó:",
        placeholder:"Gõ 1 từ...", accept:["unknown"], answerDisplay:"unknown",
        explain:"<b>un</b> + known = <b>unknown</b> (chưa biết, xa lạ) — đúng chữ mở đầu bức thư “Dear unknown friend”."},
      {q:"Tiền tố “un-” đứng trước “happy” (vui) thì “unhappy” có nghĩa là gì?", options:["rất vui","không vui","vui hơn"], answer:1,
        explain:"“un-” = KHÔNG → un<b>happy</b> = <b>không vui</b>, buồn."}
    ]
  },
  {
    key:"planet", accent:"#5eead4", eyebrow:"Trạm 4", title:"Hành Tinh Xanh",
    sub:"Bài hát & bảo vệ trái đất · 8 câu",
    cheat:[
      "Bài hát trong Unit 2.6: “We've got the rivers and the mountains in our hands. We've got the seas and the oceans in our hands. We've got the towns and the cities in our hands. We've got the whole world in our hands.”",
      "Câu hỏi mở của bài: “Is this our planet Earth?” và “What can we do to make our planet a better place?”"
    ],
    questions:[
      {q:"Câu hát “We've got the rivers and the mountains in our hands” đang nói tới điều gì?", options:["Sông và núi","Biển và đại dương","Thị trấn và thành phố"], answer:0,
        explain:"Câu này nhắc tới <b>rivers</b> (sông) và <b>mountains</b> (núi)."},
      {q:"Câu hát tiếp theo “We've got the seas and the oceans in our hands” đang nói tới điều gì?", options:["Sông và núi","Biển và đại dương","Cả thế giới"], answer:1,
        explain:"Câu này nhắc tới <b>seas</b> (biển) và <b>oceans</b> (đại dương)."},
      {q:"Câu hát “We've got the towns and the cities in our hands” đang nói tới điều gì?", options:["Thị trấn và thành phố","Sông và núi","Bạn bè"], answer:0,
        explain:"Câu này nhắc tới <b>towns</b> (thị trấn) và <b>cities</b> (thành phố)."},
      {q:"Câu hát cuối cùng của bài là gì?", options:["We've got a lot of kids in our hands.","We've got the whole world in our hands.","We've got the best friends in our hands."], answer:1,
        explain:"Câu kết: “We've got <b>the whole world</b> in our hands.” — cả thế giới trong tay chúng ta."},
      {q:"Bài hát này muốn nhắc chúng ta điều gì?", options:["Trái đất rất nhỏ, không quan trọng","Chúng ta cần biết yêu quý và giữ gìn trái đất","Chỉ người lớn mới cần quan tâm trái đất"], answer:1,
        explain:"Bài hát + câu hỏi “What can we do to make our planet a better place?” đều hướng tới việc <b>yêu quý, giữ gìn trái đất</b>, kể cả trẻ em cũng có thể góp phần."},
      {q:"Việc nào sau đây giúp bảo vệ trái đất tốt hơn?", options:["Vứt rác xuống sông","Tái chế (recycle) rác","Chặt hết cây xanh"], answer:1,
        explain:"<b>Tái chế rác (recycle)</b> là một cách đơn giản giúp bảo vệ môi trường."},
      {q:"Việc nào sau đây giúp bảo vệ trái đất tốt hơn?", options:["Tắt đèn khi không dùng","Để đèn sáng cả ngày","Lãng phí nước"], answer:0,
        explain:"<b>Tắt đèn khi không dùng (turn off lights)</b> giúp tiết kiệm năng lượng, bảo vệ trái đất."},
      {type:"typed", q:"Gõ 1 từ: vùng nước mặn rộng lớn được nhắc trong câu hát thứ hai (sea hoặc ocean, chọn 1 từ):",
        placeholder:"Gõ 1 từ...", accept:["sea","ocean"], answerDisplay:"sea / ocean",
        explain:"Cả <b>sea</b> và <b>ocean</b> đều đúng — cùng nghĩa vùng nước mặn rộng lớn."}
    ]
  },
  {
    key:"letter", finalFor:true, boss:true, accent:"#ff2d6b", eyebrow:"Trạm 5 · Chung kết", title:"Tháp Viết Thư Bí Ẩn",
    sub:"Viết thư & ôn tổng hợp · 10 câu",
    cheat:[
      "Mẫu thư gửi bạn chưa quen: “Dear unknown friend, My name is ___. I live in ___. I like to ___. Your friend, (tên).”",
      "Writer's checklist: viết HOA chữ đầu tên riêng + viết HOA chữ đầu câu + có dấu chấm (.) cuối câu.",
      "Ôn nhanh: giới từ vị trí (next to, opposite, between...), There is/There are, và các từ vựng nơi chốn/2.6 đã học ở 4 trạm trước."
    ],
    questions:[
      {q:"Sắp xếp đúng thứ tự một lá thư gửi bạn chưa quen:", options:[
          "Dear unknown friend, / My name is Linh. / I live in Hanoi. / I like to read books. / Your friend, Linh",
          "My name is Linh. / Dear unknown friend, / Your friend, Linh / I live in Hanoi.",
          "Your friend, Linh / I like to read books. / Dear unknown friend, / My name is Linh.",
          "I live in Hanoi. / My name is Linh. / Your friend, Linh / Dear unknown friend,"
        ], answer:0,
        explain:"Đúng thứ tự: lời chào (Dear unknown friend,) → giới thiệu tên → nơi ở → sở thích → lời chào cuối (Your friend, tên)."},
      {q:"Câu nào viết ĐÚNG chuẩn chính tả (viết hoa tên riêng + đầu câu + có dấu chấm)?", options:["my name is linh","My name is Linh.","My Name is linh","my Name is Linh"], answer:1,
        explain:"Chuẩn: <b>My name is Linh.</b> — hoa chữ đầu câu, hoa tên riêng “Linh”, có dấu chấm cuối câu."},
      {type:"typed", needPeriod:true, q:"Gõ cả câu giới thiệu tên (nhớ dấu chấm cuối câu): My name is Linh...",
        placeholder:"Gõ cả câu, nhớ dấu chấm...", accept:["My name is Linh."], answerDisplay:"My name is Linh.",
        explain:"<b>My name is Linh.</b> — nhớ hoa chữ đầu câu + hoa tên riêng + dấu chấm cuối câu."},
      {q:"Xem lại bản đồ khu phố đã học: “The library is ___ the hospital.” (thư viện nằm sát cạnh bệnh viện)", options:["next to","opposite","under"], answer:0,
        explain:"Nằm sát cạnh nhau → <b>next to</b> (ôn lại giới từ vị trí đã học)."},
      {q:"“There ___ two rivers in the picture.” — chọn is/are đúng.", options:["is","are"], answer:1,
        explain:"“Two rivers” số nhiều → <b>are</b>: “There are two rivers in the picture.”"},
      {type:"typed", q:"Gõ đúng chính tả: nơi tối có pháo hoa và trò chơi trong câu chuyện của Paul (1 từ):",
        placeholder:"Gõ 1 từ...", accept:["funfair"], answerDisplay:"funfair",
        explain:"<b>funfair</b> — 1 từ liền, không có dấu cách."},
      {q:"“A vet is a doctor for people.” — Đúng hay Sai?", options:["True","False"], answer:1,
        explain:"Vet là bác sĩ cho <b>động vật</b> (animals), không phải cho người → câu này <b>False</b>."},
      {q:"Tiền tố “un-” nghĩa là gì?", options:["Rất, cực kỳ","Không, chưa","Nhiều hơn"], answer:1,
        explain:"“un-” mang nghĩa <b>KHÔNG/CHƯA</b> — ví dụ know → unknown (chưa biết)."},
      {q:"Đố vui: nhân vật trong bài đọc sống ở “thị trấn nhỏ có núi lớn và nhà nhỏ”, cuối tuần hay đi hội chợ (funfair) cùng em gái. Đó là ai?", options:["Paul","Tom","Sam"], answer:0,
        explain:"Đúng là <b>Paul</b> — “Paul and his sister live in a small town with big mountains and small houses.”"},
      {q:"“There is a hospital, a library and a funfair in the town.” — câu này đúng ngữ pháp chưa?", options:["Đúng rồi, giữ nguyên","Cần sửa: There ARE a hospital, a library and a funfair..."], answer:1,
        explain:"Liệt kê NHIỀU nơi khác loại (hospital, library, funfair) → phải dùng <b>There are</b>, dù mỗi loại chỉ 1 cái — giống lỗi hay gặp với there is/are."}
    ]
  }
];
