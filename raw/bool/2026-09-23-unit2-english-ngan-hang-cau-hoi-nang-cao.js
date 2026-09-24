/*
 * NGÂN HÀNG CÂU HỎI NÂNG CAO — Game "Nữ Hoàng Unit 2" (Bool), Phần 2 · Nâng cao (Cổng 6–9)
 * Artifact đang chạy: https://claude.ai/artifact/Dw51xe3UaPkKG84YBfnkkd (cùng link với Phần 1)
 *
 * Bổ sung cho 2026-09-22-unit2-english-ngan-hang-cau-hoi-nu-hoang.js (5 cổng cơ bản). Khối này được
 * chèn vào HTML ngay sau mảng LEVELS bằng `LEVELS = LEVELS.concat(ADV_LEVELS)`.
 *
 * "Nâng cao" ở đây = khó hơn về CÁCH HỎI (đọc hiểu, xếp câu, gõ cả câu, đố vui bản đồ nhiều manh mối,
 * bẫy He/She) trên ĐÚNG kiến thức Unit 2 Bool đã học. KHÔNG có ngữ pháp ngoài chương trình (Duyên đã
 * yêu cầu bỏ ngày 23/9 vì Bool mới lớp 2, dễ bối rối): đã loại does/doesn't phủ định-nghi vấn, a/an,
 * chính tả -es/-ies (goes, watches, flies, teaches), đoạn đọc dài, "Not in text". Chỉ dùng: từ vựng
 * nghề/nơi làm, giới từ vị trí, possessives, động từ thêm -s (kể cả study→studies như worksheet),
 * am/is/are, What does he do?→He is…, There is/are, -er/-r tạo tên nghề.
 *
 * Nguồn: toàn bộ là câu TỰ SOẠN (không lấy từ đáp án giáo viên), kiến thức chuẩn.
 *
 * Câu gõ (type:"typed"): so khớp không phân biệt hoa/thường, coi ’ và ' như nhau. Câu cả câu có
 * `needPeriod:true` → BẮT BUỘC có dấu chấm cuối (accept đã ghi sẵn dấu chấm); câu gõ 1 từ thì bỏ qua
 * dấu chấm cuối.
 *
 * Cờ trong data: `group:"adv"` = thuộc Phần 2; `finalFor:"adv"` (cổng cuối) = làm xong hiện màn
 * "Siêu Nữ Hoàng" + pháo hoa; `passage` = đoạn văn hiện dưới đề bài.
 */

var GREEN_PASSAGE = "Meet the Green family. <b>Mr. Green</b> is a bus driver. He drives the bus every day. " +
  "<b>Mrs. Green</b> is a nurse. She works at a hospital. Their son, <b>Sam</b>, is a student. " +
  "Their daughter, <b>Lily</b>, is a singer. She sings songs in a restaurant.";

var ADV_LEVELS = [
  {
    key:"read", group:"adv", accent:"#5aa9ff", eyebrow:"Cổng 6", title:"Sapphire Đọc Hiểu",
    sub:"Reading · 7 câu · nâng cao",
    cheat:[
      "Đọc kỹ đoạn văn ngắn 1 lần rồi mới trả lời. Câu True/False: đối chiếu từng từ với đoạn văn, đừng đoán.",
      "Mỗi người 1 nghề + 1 nơi làm việc: nhớ ghép đúng người – nghề – nơi làm.",
      "Chủ ngữ số ít (He/She/tên 1 người) → động từ thêm -s: works, sings, drives."
    ],
    questions:[
      {passage:GREEN_PASSAGE, q:"Who works at a hospital?", options:["Mr. Green","Mrs. Green","Sam","Lily"], answer:1,
        explain:"Đoạn văn: “Mrs. Green is a nurse. She works at a hospital” → <b>Mrs. Green</b>."},
      {passage:GREEN_PASSAGE, q:"Where does Lily sing?", options:["At a hospital","At school","In a restaurant","On a bus"], answer:2,
        explain:"“She sings songs in a restaurant” → <b>in a restaurant</b>."},
      {passage:GREEN_PASSAGE, q:"“Mr. Green drives a taxi.” Đúng hay sai?", options:["True","False"], answer:1,
        explain:"Ông Green lái <b>bus</b> (xe buýt), không phải taxi → <b>False</b>. Đọc kỹ từng từ!"},
      {passage:GREEN_PASSAGE, q:"“Sam is a firefighter.” Đúng hay sai?", options:["True","False"], answer:1,
        explain:"Đoạn văn ghi “Sam is a <b>student</b>” → câu này <b>False</b>."},
      {passage:GREEN_PASSAGE, q:"Who is a singer?", options:["Sam","Mrs. Green","Lily","Mr. Green"], answer:2,
        explain:"“Their daughter, Lily, is a singer” → <b>Lily</b>."},
      {type:"typed", passage:GREEN_PASSAGE, q:"Gõ nghề của Mr. Green (2 từ):",
        placeholder:"Gõ tên nghề...", accept:["bus driver"], answerDisplay:"bus driver",
        explain:"<b>bus driver</b> — 2 từ tách nhau. Ông lái xe buýt mỗi ngày."},
      {type:"typed", passage:GREEN_PASSAGE, q:"Gõ động từ đúng: Lily ___ (sing) songs in a restaurant.",
        placeholder:"Gõ động từ...", accept:["sings"], answerDisplay:"sings",
        explain:"Lily là “She” (số ít) → thêm -s: <b>sings</b>."}
    ]
  },
  {
    key:"write", group:"adv", accent:"#34d399", eyebrow:"Cổng 7", title:"Emerald Xếp Câu & Viết",
    sub:"Writing · 9 câu · nâng cao",
    cheat:[
      "Câu hỏi nghề: <b>What does he/she do?</b> → <b>He/She is a ___.</b> (dùng is).",
      "Viết cả câu: chữ đầu câu viết HOA, cuối câu nhớ <b>dấu chấm (.)</b> — bài gõ cả câu sẽ chấm cả dấu chấm!",
      "Đổi động từ thành tên nghề: thêm <b>-er</b> (paint → painter); gốc đã có e thì chỉ thêm -r (dance → dancer, bake → baker)."
    ],
    questions:[
      {q:"Sắp xếp thành câu hỏi đúng: job / What / does / your / mum / do / ?", options:["What does your mum do?","What your mum does do?","Does what your mum do?","What do your mum does?"], answer:0,
        explain:"Mẫu hỏi nghề: <b>What does + chủ ngữ + do?</b> → “What does your mum do?”"},
      {q:"Sắp xếp thành câu đúng: at / works / a / hospital / My aunt", options:["My aunt at works a hospital.","My aunt works a at hospital.","My aunt works at a hospital.","Works my aunt at a hospital."], answer:2,
        explain:"Trật tự: chủ ngữ → động từ → nơi chốn: <b>My aunt works at a hospital.</b>"},
      {type:"typed", needPeriod:true, q:"Gõ câu trả lời đầy đủ cho: “What does he do?” (gợi ý: he / firefighter). Nhớ dấu chấm cuối câu!",
        placeholder:"Gõ cả câu, nhớ dấu chấm...", accept:["He is a firefighter.","He's a firefighter."], answerDisplay:"He is a firefighter.",
        explain:"Trả lời nghề dùng <b>is</b>: “He is a firefighter.” — nhớ mạo từ <b>a</b> và <b>dấu chấm (.)</b> cuối câu!"},
      {type:"typed", q:"Gõ nơi làm việc của firefighter (2 từ):",
        placeholder:"Gõ 2 từ...", accept:["fire station"], answerDisplay:"fire station",
        explain:"Firefighter làm việc ở <b>fire station</b> (trạm cứu hoả) — 2 từ tách nhau."},
      {q:"Câu nào viết ĐÚNG chuẩn (chữ hoa + dấu chấm)?", options:["my dad is a bus driver.","My dad is a bus driver.","My Dad is a Bus driver","my dad is a bus driver"], answer:1,
        explain:"Chữ đầu câu viết hoa, cuối câu có dấu chấm: <b>My dad is a bus driver.</b>"},
      {type:"typed", needPeriod:true, q:"Sắp xếp rồi gõ thành câu (nhớ dấu chấm cuối câu): works / She / a / at / hospital",
        placeholder:"Gõ cả câu, nhớ dấu chấm...", accept:["She works at a hospital."], answerDisplay:"She works at a hospital.",
        explain:"Chủ ngữ + động từ (thêm -s) + nơi chốn, kết thúc bằng dấu chấm: <b>She works at a hospital.</b>"},
      {q:"Thêm -er để chỉ nghề: paint → ?", options:["painter","painer","paintor","paintter"], answer:0,
        explain:"paint + er = <b>painter</b> (người vẽ tranh/sơn nhà)."},
      {type:"typed", q:"Thêm -er/-r để chỉ nghề: dance → ? (nhớ quy tắc gốc đã có “e”)",
        placeholder:"Gõ tên nghề...", accept:["dancer"], answerDisplay:"dancer",
        explain:"dance đã có “e” cuối → chỉ thêm <b>-r</b>: <b>dancer</b> (KHÔNG phải danceer)."},
      {type:"typed", q:"Thêm -er/-r để chỉ nghề: bake → ?",
        placeholder:"Gõ tên nghề...", accept:["baker"], answerDisplay:"baker",
        explain:"bake đã có “e” cuối → chỉ thêm <b>-r</b>: <b>baker</b> (người làm bánh mì, bánh ngọt)."}
    ]
  },
  {
    key:"trap", group:"adv", accent:"#ffab40", eyebrow:"Cổng 8", title:"Topaz Bẫy Ngữ Pháp",
    sub:"Chia động từ & am/is/are · 10 câu",
    cheat:[
      "he / she / it / tên 1 người → động từ thêm <b>-s</b> (works, sings, drives, reports). they / tên 2 người trở lên → giữ nguyên.",
      "am / is / are: <b>I am</b> · <b>He/She is</b> · <b>They are</b>. Trả lời nghề: “He <b>is</b> a firefighter.”",
      "its = của con vật/đồ vật · Đọc kỹ chủ ngữ, đừng đổi He ↔ She."
    ],
    questions:[
      {q:"My mum ___ at a hospital.", options:["work","works","working","worked"], answer:1,
        explain:"“My mum” là số ít (she) → thêm -s: <b>works</b>."},
      {q:"Tom and Mai ___ at school.", options:["work","works","working","is work"], answer:0,
        explain:"“Tom and Mai” là 2 người (số nhiều) → giữ nguyên <b>work</b>."},
      {q:"He ___ the bus every day.", options:["drive","drives","driving","drived"], answer:1,
        explain:"“He” số ít → thêm -s: <b>drives</b>."},
      {type:"typed", q:"Gõ đúng dạng động từ: He ___ (sing) songs.",
        placeholder:"Gõ động từ...", accept:["sings"], answerDisplay:"sings",
        explain:"“He” số ít → thêm -s: <b>sings</b>."},
      {type:"typed", q:"Gõ đúng dạng động từ: The reporter ___ (report) news.",
        placeholder:"Gõ động từ...", accept:["reports"], answerDisplay:"reports",
        explain:"“The reporter” số ít → thêm -s: <b>reports</b>."},
      {q:"“What does your dad do?” — He ___ a bus driver.", options:["are","am","is","does"], answer:2,
        explain:"Trả lời nghề dùng <b>is</b>: “He is a bus driver.”"},
      {q:"I ___ a student.", options:["is","am","are","be"], answer:1,
        explain:"Với “I” luôn dùng <b>am</b>: “I am a student.”"},
      {q:"Câu này có 1 lỗi: “He are a doctor.” Sửa đúng là:", options:["He is a doctor.","He am a doctor.","He be a doctor.","Him is a doctor."], answer:0,
        explain:"“He” đi với <b>is</b>: “He is a doctor.”"},
      {q:"Câu nào SAI?", options:["She sings songs.","He drive the bus.","They work at school.","It is a dog."], answer:1,
        explain:"Sai ở câu B: “He” số ít → động từ phải thêm -s: <b>He drives the bus.</b>"},
      {q:"The dog wags ___ tail.", options:["his","her","its","their"], answer:2,
        explain:"Con vật (the dog) → dùng <b>its</b>."}
    ]
  },
  {
    key:"boss2", group:"adv", finalFor:"adv", boss:true, accent:"#ff2d6b", eyebrow:"Cổng 9 · Boss Nâng Cao", title:"Siêu Nữ Hoàng Tổng Lực",
    sub:"Tổng hợp nâng cao · 11 câu · khó nhất",
    cheat:[
      "Đố vui bản đồ: dùng NHIỀU manh mối cùng lúc (opposite + between + next to) rồi loại trừ.",
      "Nhớ 3 bẫy hay mắc: chia -s ở he/she, đổi nhầm He/She theo tên, There <b>are</b> khi liệt kê nhiều thứ.",
      "Đọc chủ ngữ cẩn thận trước khi chọn đáp án — tên con gái (Lucy, Anna…) → She/her."
    ],
    questions:[
      {q:"Nhìn bản đồ. Đố vui: “It is opposite the hospital. It is between the supermarket and the post office.” What is it?", visual:"maptown", hl:[],
        options:["Park","Bank","School","Library"], answer:0,
        explain:"Nhìn bản đồ: nằm giữa supermarket và post office, ngay dưới hospital → là <b>Park</b>."},
      {q:"Nhìn bản đồ. Đố vui: “It is between the bank and the police station.” What is it?", visual:"maptown", hl:[],
        options:["Bus stop","Park","School","Hospital"], answer:0,
        explain:"Hàng dưới cùng: Bank – <b>Bus Stop</b> – Police Station → bus stop nằm giữa hai nơi đó."},
      {q:"Nhìn bản đồ. The school is opposite the ___.", visual:"maptown", hl:["school"],
        options:["library","supermarket","police station","park"], answer:1,
        explain:"School ở hàng trên, supermarket ngay bên dưới cách một con đường → <b>opposite the supermarket</b>."},
      {q:"Nhìn bản đồ. The hospital is between the library and the ___.", visual:"maptown", hl:["library","hospital"],
        options:["school","park","bank","bus stop"], answer:0,
        explain:"Hàng trên: School – Hospital – Library → bệnh viện nằm giữa <b>school</b> và library."},
      {q:"Nhìn bản đồ. “The park is opposite the bank.” Đúng hay sai?", visual:"maptown", hl:["park","bank"],
        options:["True","False"], answer:1,
        explain:"Park đối diện <b>hospital</b> (phía trên) và bus stop (phía dưới); bank đối diện supermarket → câu này <b>False</b>."},
      {q:"Anna and her mum work at the hospital. ___ jobs are hard.", options:["Their","Her","Our","Its"], answer:0,
        explain:"Anna và mẹ (2 người, không có “tôi”) → <b>Their</b> jobs."},
      {q:"Câu này có 1 lỗi: “Tom and Mai works at the school.” Sửa đúng là:", options:["Tom and Mai work at the school.","Tom and Mai working at the school.","Tom and Mai is work at the school.","Tom and Mai worked at the school."], answer:0,
        explain:"“Tom and Mai” là số nhiều → giữ nguyên <b>work</b>, không thêm -s."},
      {type:"typed", q:"Gõ đúng dạng động từ: The nurse ___ (help) sick people.",
        placeholder:"Gõ động từ...", accept:["helps"], answerDisplay:"helps",
        explain:"“The nurse” số ít → thêm -s: <b>helps</b>."},
      {type:"typed", q:"Câu đố nghề (2 từ): “I draw and make clothes. What am I?”",
        placeholder:"Gõ tên nghề...", accept:["clothes designer"], answerDisplay:"clothes designer",
        explain:"<b>clothes designer</b> — người thiết kế và may quần áo (2 từ, đủ chữ “s” ở clothes)."},
      {q:"___ two nurses and a doctor in the hospital.", options:["There is","There are","There am","It is"], answer:1,
        explain:"Liệt kê nhiều người (2 nurses và 1 doctor) → <b>There are</b>."},
      {q:"Lucy sails a ship. ___ is a sailor.", options:["He","She","It","They"], answer:1,
        explain:"Lucy là tên con gái → <b>She</b>. Đừng tự đổi thành He!"}
    ]
  }
];
