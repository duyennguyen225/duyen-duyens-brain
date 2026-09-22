/*
 * NGÂN HÀNG CÂU HỎI — Game "Nữ Hoàng Unit 2" (Bool, Tiếng Anh Cambridge Stage 2, lớp 2CI3)
 * Artifact đang chạy: https://claude.ai/artifact/Dw51xe3UaPkKG84YBfnkkd
 *
 * Đây là bản snapshot mảng LEVELS trích trực tiếp từ file HTML của Artifact trên, lưu vào đây theo
 * đúng bước 8 (bắt buộc) của skill `.claude/skills/game-hoa-bai-hoc/SKILL.md` — Artifact tự nó đã
 * là 1 bản lưu bền, nhưng có thêm bản data riêng ở đây giúp bổ sung/sửa câu hỏi lần sau (ví dụ khi
 * có Progress Check Unit 3) mà không phải đọc ngược lại toàn bộ HTML.
 *
 * CÁCH DÙNG LẠI:
 * 1. Đọc Artifact hiện tại bằng Artifact tool (action "read") để lấy toàn bộ file HTML đang chạy.
 * 2. Tìm khối `var LEVELS = [...]` trong file đó, thay bằng bản đã chỉnh sửa/bổ sung (thêm cổng mới
 *    cho Unit tiếp theo, ví dụ "Cổng 6: ... — Unit 3", thêm vào cuối mảng — KHÔNG xoá cổng cũ, vì
 *    Bool có thể vẫn cần ôn lại Unit 2).
 * 3. Publish lại với `url` = link Artifact ở trên để giữ nguyên URL (một chủ đề — một link duy nhất,
 *    phình to dần qua các đợt kiểm tra).
 *
 * Cấu trúc: mỗi phần tử trong LEVELS là 1 "cổng" (trạm/chủ đề), có `questions` là đề cố định KHÔNG
 * random. Câu hỏi kiểu `{type:"typed", accept:[...], answerDisplay:...}` là dạng gõ đáp án bằng bàn
 * phím (không chọn A/B/C) — validate qua so khớp chuỗi đã chuẩn hoá (bỏ khoảng trắng thừa, không
 * phân biệt hoa/thường) với mọi giá trị trong `accept`.
 *
 * Nguồn câu hỏi: gần như toàn bộ lấy trực tiếp từ câu/đáp án thật trong 21 worksheet đã ingest, xem
 * raw/bool/2026-09-21-unit2-english-worksheets-drive-snapshot.md và
 * raw/bool/2026-09-21-cambridge-stage2-workbook-unit2-drive-snapshot.md — chỉ chuyển từ dạng điền-từ
 * gốc sang trắc nghiệm 4 đáp án (tự soạn thêm đáp án nhiễu, không tự bịa kiến thức).
 */

var LEVELS = [
  {
    key:"jobs", accent:"#ff3fa4", eyebrow:"Cổng 1", title:"Ruby Nghề Nghiệp",
    sub:"Jobs & Workplaces · 10 câu",
    cheat:[
      "teacher, firefighter, police officer, singer, reporter, window cleaner, bus driver, doctor, nurse, painter, dancer, photographer, sailor, clothes designer, baker, actor, writer, farmer, cleaner",
      "Nơi làm việc: police officer → police station · doctor/nurse → hospital · teacher → school · chef/cook → restaurant · firefighter → fire station",
      "Nhiều tên nghề tận cùng -er: teach → teach<b>er</b> (thêm -er) · dance → danc<b>er</b> (gốc có sẵn e thì chỉ thêm -r)"
    ],
    questions:[
      {q:"“She teaches students.” What is her job?", options:["Teacher","Nurse","Singer","Baker"], answer:0,
        explain:"“Teach” + -er = <b>teacher</b> — người dạy học sinh."},
      {q:"“He puts out fires.” What is his job?", options:["Doctor","Firefighter","Reporter","Painter"], answer:1,
        explain:"<b>Firefighter</b> = người dập lửa (fire = lửa, fight = chiến đấu)."},
      {q:"“He catches bad people.” What is his job?", options:["Police officer","Sailor","Actor","Farmer"], answer:0,
        explain:"<b>Police officer</b> làm việc ở police station, chuyên bắt người xấu."},
      {q:"“She reports news and interviews people.” What is her job?", options:["Writer","Reporter","Dancer","Cleaner"], answer:1,
        explain:"<b>Reporter</b> — nhớ đủ 2 chữ “p” nhé, đừng viết thiếu như “repoter”!"},
      {q:"“He cleans windows.” What is his job?", options:["Window cleaner","Bus driver","Baker","Doctor"], answer:0,
        explain:"<b>Window cleaner</b> = người lau cửa sổ."},
      {q:"My dad is a chef. He works at the ___.", options:["hospital","restaurant","school","police station"], answer:1,
        explain:"Chef (đầu bếp) làm việc ở <b>restaurant</b> (nhà hàng)."},
      {q:"A firefighter wears a red helmet and puts out ___.", options:["fires","windows","letters","bread"], answer:0,
        explain:"Firefighter dập tắt <b>fires</b> (đám cháy) — đúng bài “Revision: Jobs” đã học."},
      {type:"typed", q:"Gõ đúng chính tả nghề này: “She reports news and interviews people.”",
        placeholder:"Gõ tên nghề...", accept:["reporter"], answerDisplay:"reporter",
        explain:"<b>reporter</b> — r-e-p-o-r-t-e-r, đủ 2 chữ “p” và kết thúc -er. Đây đúng là từ Bool hay viết thiếu chữ nhất!"},
      {type:"typed", q:"Gõ đúng chính tả nghề này: “He puts out fires.”",
        placeholder:"Gõ tên nghề...", accept:["firefighter"], answerDisplay:"firefighter",
        explain:"<b>firefighter</b> — một từ liền, không có dấu cách: f-i-r-e-f-i-g-h-t-e-r."},
      {type:"typed", q:"Gõ đúng chính tả nghề này (2 từ, nhớ dấu cách): “He drives the bus.”",
        placeholder:"Gõ tên nghề...", accept:["bus driver"], answerDisplay:"bus driver",
        explain:"<b>bus driver</b> — 2 từ tách riêng, có dấu cách ở giữa."}
    ]
  },
  {
    key:"preps", accent:"#b98cff", eyebrow:"Cổng 2", title:"Thạch Anh Vị Trí",
    sub:"Prepositions · 7 câu",
    cheat:[
      "8 giới từ chỉ vị trí: next to · in front of · under · on · between · in · behind · opposite",
      "Đọc kỹ đề bài, đừng đoán theo cảm tính — nhất là dạng đọc đoạn văn rồi tick True/False, phải so khớp từng câu với sơ đồ."
    ],
    questions:[
      {q:"Nhìn bản đồ khu phố. The hospital is ___ the school and the library.", visual:"maptown", hl:["school","hospital","library"],
        options:["next to","between","under","opposite"], answer:1,
        explain:"Nhìn bản đồ: bệnh viện nằm ở giữa trường học và thư viện → dùng <b>between</b> A and B."},
      {q:"Nhìn bản đồ khu phố. The library is ___ the hospital.", visual:"maptown", hl:["library","hospital"],
        options:["next to","in","behind","on"], answer:0,
        explain:"Nhìn bản đồ: thư viện nằm ngay sát bệnh viện, cùng hàng trên → <b>next to</b>."},
      {q:"Nhìn bản đồ khu phố. The post office is ___ the library.", visual:"maptown", hl:["postoffice","library"],
        options:["under","opposite","between","in front of"], answer:1,
        explain:"Nhìn bản đồ: bưu điện nằm ngay dưới thư viện, cách nhau bởi con đường → <b>opposite</b> (đối diện qua đường)."},
      {q:"Đọc đoạn văn “Welcome to Maple Town! ... The supermarket is next to the park...”. Câu sau ĐÚNG hay SAI: “The supermarket is opposite the hospital.”", options:["True","False"], answer:1,
        explain:"Bài đọc ghi supermarket <b>next to</b> the park, không phải opposite hospital → câu này <b>False</b>. Phải đối chiếu kỹ từng câu, đừng đoán!"},
      {q:"Nhìn tranh. The cat is sitting ___ the bench.", visual:"catbench",
        options:["between","next to","under","opposite"], answer:1,
        explain:"Nhìn tranh: mèo ngồi ngay cạnh ghế băng, không phải trên/dưới → <b>next to</b>."},
      {q:"Nhìn tranh. The ball is ___ the box.", visual:"ballbox",
        options:["in","on","behind","next to"], answer:0,
        explain:"Nhìn tranh: quả bóng nằm bên trong hộp → <b>in</b> the box."},
      {q:"Sắp xếp thành câu đúng: behind / the tall tree / is hiding / The boy", options:["The boy the tall tree is hiding behind.","The boy is hiding behind the tall tree.","Behind the boy is hiding the tall tree.","The tall tree is hiding behind the boy."], answer:1,
        explain:"Đúng thứ tự: <b>The boy is hiding behind the tall tree.</b>"}
    ]
  },
  {
    key:"poss", accent:"#ffb3e0", eyebrow:"Cổng 3", title:"Hồng Ngọc Sở Hữu",
    sub:"Possessives · 6 câu",
    cheat:[
      "Sở hữu cách ’s: Karima's lunchbox, David's key, Tony's camera — thêm ’s vào TÊN RIÊNG.",
      "Đại từ sở hữu: my · your · his · her · our · their · its",
      "boy/man → he/his · girl/woman → she/her · đồ vật/con vật → its · nhiều người → their (hoặc our nếu có “tôi” trong nhóm)"
    ],
    questions:[
      {q:"This is Karima’s bag. It’s ___ lunchbox.", options:["Karima's","her","she","hers is"], answer:0,
        explain:"Vừa nhắc tên riêng “Karima” → thêm <b>’s</b>: Karima's lunchbox."},
      {q:"That’s John. ___ backpack is red.", options:["He","His","Him","Her"], answer:1,
        explain:"John là con trai → dùng <b>His</b> backpack."},
      {q:"This is Jane. ___ sister is funny.", options:["She","Her","Hers","He"], answer:1,
        explain:"Jane là con gái → dùng <b>Her</b> sister."},
      {q:"The dog plays with ___ tail.", options:["his","her","its","their"], answer:2,
        explain:"Con vật (the dog) → dùng <b>its</b>."},
      {q:"Billy and I are brothers. ___ school is big.", options:["Their","Our","My","Your"], answer:1,
        explain:"“Billy và tôi” = có “tôi” trong nhóm → dùng <b>Our</b>, không phải Their."},
      {q:"Jill and Jack are in ___ house.", options:["their","our","his","its"], answer:0,
        explain:"Jill và Jack (không có “tôi”) → dùng <b>their</b>."}
    ]
  },
  {
    key:"verbs", accent:"#ff2d6b", eyebrow:"Cổng 4 · Boss", title:"Kim Cương Chia Động Từ",
    sub:"Present Simple · 11 câu · độ khó cao",
    boss:true,
    cheat:[
      "Chủ ngữ số ít (he / she / it, hoặc TÊN RIÊNG một người) → động từ CHIA thêm -s/-es: study → studies, tell → tells, follow → follows.",
      "Chủ ngữ số nhiều (they, hai người trở lên) → động từ giữ nguyên.",
      "Câu trả lời khẳng định dùng is/am/are: “He <b>is</b> a firefighter”, KHÔNG viết “He does a firefighter”.",
      "⚠️ Đọc kỹ chủ ngữ trong đề trước khi viết câu trả lời — đừng tự đổi He ↔ She!"
    ],
    questions:[
      {q:"Tom and Mai ___ how electricity works.", options:["study","studies","studys","studying"], answer:0,
        explain:"“Tom and Mai” là số nhiều → giữ nguyên <b>study</b>, không thêm -es."},
      {q:"Every day, Mr. David ___ us important safety rules.", options:["tell","tells","telling","telled"], answer:1,
        explain:"Mr. David là một người (số ít) → thêm -s: <b>tells</b>."},
      {q:"During Maths lesson, she ___ the teacher’s rules.", options:["follow","follows","following","followed"], answer:1,
        explain:"“She” số ít → <b>follows</b> (follow + -s)."},
      {q:"Câu này có 1 lỗi sai: “His is a bus driver.” Sửa đúng là gì?", options:["He is a bus driver.","His is bus driver.","He are a bus driver.","Him is a bus driver."], answer:0,
        explain:"Chủ ngữ phải là <b>He</b> (không phải His) + is: “He is a bus driver.”"},
      {q:"Câu này có 1 lỗi sai: “I is a reporter.” Sửa đúng là gì?", options:["I am a reporter.","I are a reporter.","I is reporter.","I be a reporter."], answer:0,
        explain:"Với “I” luôn dùng <b>am</b>: “I am a reporter.”"},
      {q:"She sails the ship in the sea. Chọn câu ĐÚNG:", options:["He is a sailor.","She is a sailor.","She are a sailor.","She is sailor."], answer:1,
        explain:"Đề cho chủ ngữ là <b>She</b> — phải giữ nguyên She, không tự đổi thành He! Đáp án: “She is a sailor.”"},
      {q:"He designs and makes clothes. ___ is a clothes designer.", options:["She","He","They","I"], answer:1,
        explain:"Đề cho chủ ngữ là <b>He</b> — giữ nguyên He, không đổi thành She."},
      {q:"“What does he do?” — Chọn câu trả lời đúng:", options:["He does a firefighter.","He is a firefighter.","He a firefighter.","He do a firefighter."], answer:1,
        explain:"Trả lời khẳng định dùng <b>is</b>, không dùng “does”: “He is a firefighter.”"},
      {type:"typed", q:"Gõ đúng dạng động từ: Tom and Mai ___ (study) how electricity works.",
        placeholder:"Gõ động từ...", accept:["study"], answerDisplay:"study",
        explain:"“Tom and Mai” là số nhiều → giữ nguyên <b>study</b>, KHÔNG thêm -es."},
      {type:"typed", q:"Gõ đúng dạng động từ: Every day, Mr. David ___ (tell) us important safety rules.",
        placeholder:"Gõ động từ...", accept:["tells"], answerDisplay:"tells",
        explain:"Mr. David là một người (số ít) → phải thêm -s: <b>tells</b>."},
      {type:"typed", q:"Gõ đúng dạng động từ: During Maths lesson, she ___ (follow) the teacher’s rules.",
        placeholder:"Gõ động từ...", accept:["follows"], answerDisplay:"follows",
        explain:"“She” số ít → thêm -s: <b>follows</b>."}
    ]
  },
  {
    key:"mix", accent:"#ffd166", eyebrow:"Cổng 5 · Chung kết", title:"Vương Miện Tổng Lực",
    sub:"Ôn tổng hợp · 6 câu",
    cheat:[
      "There <b>is</b> + danh từ số ít · There <b>are</b> + danh từ số nhiều (hoặc khi liệt kê nhiều thứ khác loại cùng lúc)",
      "Đây là vòng tổng hợp cả 4 cổng trước — nếu quên phần nào, quay lại ôn nhanh phần “Xem lại kiến thức” của cổng đó nhé."
    ],
    questions:[
      {q:"___ a clock on the wall.", options:["There is","There are","There am","It is"], answer:0,
        explain:"“a clock” số ít → <b>There is</b>."},
      {q:"___ three clocks in the room.", options:["There is","There are","There has","It are"], answer:1,
        explain:"“three clocks” số nhiều → <b>There are</b>."},
      {q:"“There is a ball, a pencil, a phone and a pen on the desk.” Câu này đúng hay cần sửa?", options:["Đúng rồi, giữ nguyên","Cần sửa: There ARE a ball, a pencil...","Cần sửa: There is a balls...","Cần sửa: It is a ball..."], answer:1,
        explain:"Liệt kê NHIỀU thứ khác loại (ball, pencil, phone, pen) → phải dùng <b>There are</b>, dù mỗi thứ chỉ có 1 cái."},
      {q:"A nurse works with doctors to help people feel better. Nurse thường làm việc ở đâu?", options:["School","Hospital","Restaurant","Fire station"], answer:1,
        explain:"Nurse (y tá) làm việc ở <b>hospital</b> (bệnh viện), cùng với doctor."},
      {q:"This is Karima. It’s ___ lunchbox.", options:["Karima's","he","they","its"], answer:0,
        explain:"Tên riêng “Karima” → thêm <b>’s</b>: Karima's lunchbox."},
      {q:"Nhìn tranh lớp học: cô giáo đứng phía trước học sinh. The teacher is ___ the students.", options:["between","in front of","under","next to each"], answer:1,
        explain:"Đứng phía trước cả lớp → <b>in front of</b> the students."}
    ]
  }
];
