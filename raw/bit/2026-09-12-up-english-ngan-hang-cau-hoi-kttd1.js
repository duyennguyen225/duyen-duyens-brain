/*
 * NGÂN HÀNG CÂU HỎI — Trạm Kiểm Soát Anh Ngữ (Bit, Up English, Day 1→9)
 * ======================================================================
 * Snapshot bền của phần dữ liệu (helpers `mk`/`mkWord` + mảng `SUBJECTS`) trích nguyên văn từ
 * game Artifact "Trạm Kiểm Soát Anh Ngữ" đã publish cho Kiểm Tra Tiến Độ Số 1 (12/9/2026):
 * https://claude.ai/code/artifact/89fdcd7d-1d37-4be4-ad81-a7f67b824df2
 *
 * Vì sao file này tồn tại: lần đầu dựng bộ ôn tập này, script sinh đề (make_blooket.py) và toàn bộ
 * data chỉ nằm trong scratchpad phiên làm việc — mất trắng khi phiên kết thúc, phải đọc ngược lại
 * từ chính Artifact đã publish để khôi phục. File này là bản khôi phục đó, giữ lại vĩnh viễn trong
 * vault để KHÔNG phải lặp lại việc đó lần sau. Xem bài học đầy đủ ở wiki/log.md mục
 * [2026-09-12] production và [2026-09-21] production (tạo skill on-thi-truoc-kiem-tra).
 *
 * Nguồn nội dung gốc: raw/bit/2026-09-11-up-english-lop5-drive-snapshot.md (Day 1→9).
 * Bộ đề bao gồm: Phát Âm (Đề 1, 2, + Trọng âm chuyên sâu), Thì Động Từ (Đề 1, 2, 3), Câu Bị Động
 * (Đề 1, 2), Mảng Hay Nhầm (7 điểm cô hay nhắc), Tổng Hợp (3 đề trộn cả 3 mảng). 12 đề, ~104 câu.
 *
 * CÁCH TÁI SỬ DỤNG:
 * 1. Ôn lại cho cùng bài kiểm tra: mở thẳng link Artifact ở trên — game tự lưu tiến độ theo trình
 *    duyệt (localStorage), có nút "Làm lại đề này" cho từng đề. Không cần làm gì thêm.
 * 2. Mở rộng cho Kiểm Tra Tiến Độ Số 2+ (hoặc bài kiểm tra khác): đọc file `.html` đầy đủ của
 *    Artifact (action "read" trên URL ở trên) để lấy lại toàn bộ khung trang, thay đúng khối
 *    `SUBJECTS = [...]` bằng khối dưới đây đã bổ sung thêm subject/đề mới (theo đúng cấu trúc
 *    `{key, title, icon, accent, des:[{id, label, ref, questions:[...]}]}`), rồi republish CÙNG
 *    URL Artifact (dùng `url` khi publish, không tạo Artifact mới) — Bit giữ nguyên 1 link để
 *    bookmark, chỉ nội dung bên trong được bồi thêm theo thời gian.
 * 3. Sau mỗi lần dùng cho một bài kiểm tra mới: LẶP LẠI việc snapshot khối `SUBJECTS` mới nhất vào
 *    một file `.js` mới trong `raw/bit/` (đặt tên theo ngày + tên bài kiểm tra) — đây là bước hay
 *    quên nhất, xem skill `.claude/skills/on-thi-truoc-kiem-tra/SKILL.md` bước 7.
 * ======================================================================
 */

/* ================= QUESTION HELPERS ================= */
function mk(prompt, correct, wrongs, tip){
  var opts=[{text:correct,correct:true}].concat(wrongs.map(function(w){return{text:w,correct:false};}));
  return {prompt:prompt, options:opts, tip:tip};
}
function mkWord(words, answerIdx, tip, stress){
  var opts=words.map(function(wd,i){return {text:wd, correct:(i===answerIdx)};});
  return {prompt: stress ? "Từ nào có TRỌNG ÂM khác 3 từ còn lại?" : "Từ nào phát âm KHÁC 3 từ còn lại?", options:opts, tip:tip};
}

/* ================= FIXED ĐỀ DATA — khớp với Ngân Hàng Đề & file CSV Blooket ================= */
var SUBJECTS = [
  {
    key:'phon', title:'Trạm Phát Âm', icon:'🎧', accent:'var(--cyan)',
    des:[
      { id:'phon_de1', label:'Đề 1 — Âm cơ bản', ref:'Chuyên đề 1 Phonetics.pdf + video IPA Day 1', questions:[
        mkWord(["head","please","heavy","measure"],1,"‘please’ đọc /iː/ dài — 3 từ còn lại đọc /e/ ngắn."),
        mkWord(["now","how","blow","amount"],2,"‘blow’ đọc /əʊ/ — 3 từ còn lại đọc /aʊ/."),
        mkWord(["improved","returned","arrived","stopped"],3,"‘stopped’ đọc /t/ (sau âm vô thanh /p/) — 3 từ còn lại đọc /d/."),
        mkWord(["last","taste","fast","task"],1,"‘taste’ đọc /eɪ/ — 3 từ còn lại đọc /ɑː/."),
        mkWord(["my","baby","spy","cry"],1,"‘baby’ đọc /eɪ/ — 3 từ còn lại đọc /aɪ/."),
        mkWord(["lucky","punish","pull","hungry"],2,"‘pull’ đọc /ʊ/ — 3 từ còn lại đọc /ʌ/."),
        mkWord(["enough","young","country","mountain"],3,"‘mountain’ đọc /aʊ/ — 3 từ còn lại đọc /ʌ/."),
        mkWord(["photo","hold","fork","slow"],2,"‘fork’ đọc /ɔː/ — 3 từ còn lại đọc /əʊ/."),
        mkWord(["comb","climb","bomb","baby"],3,"‘comb’, ‘climb’, ‘bomb’ có chữ ‘b’ câm — ‘baby’ thì không."),
        mkWord(["nation","national","nationality","international"],0,"‘nation’: âm ‘a’ đọc /eɪ/ — 3 từ còn lại đọc /æ/.")
      ]},
      { id:'phon_de2', label:'Đề 2 — Âm nâng cao & Trọng âm', ref:"Chuyên đề 1 Phonetics.pdf + Day 8 phiếu 'Further Practice II'", questions:[
        mkWord(["easy","meaning","bread","heat"],2,"‘bread’ đọc /e/ — 3 từ còn lại đọc /iː/ (dù cùng viết ‘ea’!)."),
        mkWord(["dozen","bottle","soccer","orange"],0,"‘dozen’ đọc /ʌ/ — 3 từ còn lại đọc /ɒ/."),
        mkWord(["chest","lemonade","packet","tent"],1,"‘lemonade’: âm ‘a’ đọc /eɪ/ — 3 từ còn lại đọc /e/."),
        mkWord(["crucial","partial","material","financial"],2,"‘material’: ‘ti’ đọc /t/ — 3 từ còn lại ‘ci/ti’ đọc /ʃ/."),
        mkWord(["weather","ready","mean","head"],2,"‘mean’ đọc /iː/ — 3 từ còn lại đọc /e/."),
        mkWord(["bathroom","machine","cheapest","armchair"],1,"‘machine’ nhấn âm 2 (ma-CHINE) — 3 từ còn lại nhấn âm 1.",true),
        mkWord(["author","physics","science","receive"],3,"‘receive’ nhấn âm 2 (re-CEIVE) — 3 từ còn lại nhấn âm 1.",true),
        mkWord(["uniform","Saturday","important","chemistry"],2,"‘important’ nhấn âm 2 (im-POR-tant) — 3 từ còn lại nhấn âm 1.",true),
        mkWord(["wonderful","adventure","reference","newspaper"],1,"‘adventure’ nhấn âm 2 (ad-VEN-ture) — 3 từ còn lại nhấn âm 1.",true),
        mkWord(["biology","activity","geography","literature"],3,"‘literature’ nhấn âm 1 — 3 từ còn lại nhấn âm 2.",true)
      ]},
      { id:'phon_trongam', label:'Đề 3 — Trọng âm chuyên sâu (Word Stress)', ref:"Day 8 phiếu 'Further Practice II' + quy tắc trọng âm chung", questions:[
        mkWord(["bathroom","machine","cheapest","armchair"],1,"‘machine’ nhấn âm 2 (ma-CHINE) — 3 từ còn lại nhấn âm 1.",true),
        mkWord(["author","physics","science","receive"],3,"‘receive’ nhấn âm 2 (re-CEIVE) — 3 từ còn lại nhấn âm 1.",true),
        mkWord(["uniform","Saturday","important","chemistry"],2,"‘important’ nhấn âm 2 (im-POR-tant) — 3 từ còn lại nhấn âm 1.",true),
        mkWord(["wonderful","adventure","reference","newspaper"],1,"‘adventure’ nhấn âm 2 (ad-VEN-ture) — 3 từ còn lại nhấn âm 1.",true),
        mkWord(["biology","activity","geography","literature"],3,"‘literature’ nhấn âm 1 — 3 từ còn lại nhấn âm 2.",true),
        mkWord(["hotel","arrive","open","begin"],2,"‘open’ nhấn âm 1 — 3 từ còn lại nhấn âm 2.",true),
        mkWord(["holiday","decide","begin","arrive"],0,"‘holiday’ nhấn âm 1 — 3 từ còn lại nhấn âm 2.",true),
        mkWord(["different","important","expensive","familiar"],0,"‘different’ nhấn âm 1 — 3 từ còn lại nhấn âm 2.",true),
        mkWord(["police","hotel","apple","begin"],2,"‘apple’ nhấn âm 1 — 3 từ còn lại nhấn âm 2.",true),
        mkWord(["teacher","decide","open","window"],1,"‘decide’ nhấn âm 2 — 3 từ còn lại nhấn âm 1.",true)
      ]}
    ]
  },
  {
    key:'tense', title:'Thiên Hà Thì Động Từ', icon:'🪐', accent:'var(--flame)',
    des:[
      { id:'tense_de1', label:'Đề 1 — Hiện tại', ref:"Day 2 'Chuyên đề Thì của Động từ' mục I-II + phiếu Day 2,3,4", questions:[
        mk("Sửa câu cho đúng: “Are top musicians studying for many years?”","Do top musicians study for many years?",["Are top musicians study for many years?","Did top musicians study for many years?"],"Sự thật/thói quen lâu dài → hiện tại đơn, không dùng tiếp diễn."),
        mk("Sửa câu cho đúng: “What's going on? I hope you don't touch my things!”","What's going on? I hope you aren't touching my things!",["What's going on? I hope you don't touching my things!","What's going on? I hope you didn't touch my things!"],"Hành động đang xảy ra ngay lúc nói → hiện tại tiếp diễn."),
        mk("Sửa câu cho đúng: “It's a small business, so each person is doing lots of different jobs.”","It's a small business, so each person does lots of different jobs.",["It's a small business, so each person is do lots of different jobs.","It's a small business, so each person did lots of different jobs."],"Mô tả tình huống chung, luôn đúng → hiện tại đơn."),
        mk("Sửa câu cho đúng: “Does Christine listen to the radio, or is that the TV I can hear?”","Is Christine listening to the radio, or is that the TV I can hear?",["Does Christine listening to the radio, or is that the TV I can hear?","Was Christine listening to the radio, or is that the TV I can hear?"],"Hỏi về việc đang xảy ra ngay bây giờ → hiện tại tiếp diễn."),
        mk("Sửa câu cho đúng: “I am usually buying a special ticket each week for the bus because it's cheaper.”","I usually buy a special ticket each week for the bus because it's cheaper.",["I am usual buying a special ticket each week for the bus because it's cheaper.","I usually bought a special ticket each week for the bus because it's cheaper."],"‘usually’ + việc lặp lại theo tuần → hiện tại đơn."),
        mk("Sửa câu cho đúng: “Our washing machine is starting when you press this button.”","Our washing machine starts when you press this button.",["Our washing machine is start when you press this button.","Our washing machine started when you press this button."],"Nguyên lý hoạt động luôn đúng → hiện tại đơn."),
        mk("Sửa câu cho đúng: “How's the match going? Does our team win?”","How's the match going? Is our team winning?",["How's the match going? Does our team winning?","How's the match going? Was our team winning?"],"Hỏi diễn biến ngay lúc này → hiện tại tiếp diễn."),
        mk("Sửa câu cho đúng: “Many people are enjoying spending time on the beach on holiday.”","Many people enjoy spending time on the beach on holiday.",["Many people is enjoying spending time on the beach on holiday.","Many people enjoyed spending time on the beach on holiday."],"‘enjoy’ diễn tả sở thích chung → hiện tại đơn."),
        mk("Sửa câu cho đúng: “My dad is often getting up late on Saturday mornings.”","My dad often gets up late on Saturday mornings.",["My dad is often get up late on Saturday mornings.","My dad often got up late on Saturday mornings."],"Thói quen lặp lại theo lịch → hiện tại đơn (không phải hoàn thành!)."),
        mk("Sửa câu cho đúng: “Are you speaking any other languages apart from English?”","Do you speak any other languages apart from English?",["Are you speak any other languages apart from English?","Did you speak any other languages apart from English?"],"Khả năng ngôn ngữ là trạng thái lâu dài → hiện tại đơn."),
        mk("Sửa câu cho đúng: “I already buy all my Christmas presents and it's only October!”","I've already bought all my Christmas presents and it's only October!",["I already bought all my Christmas presents and it's only October!","I am already buying all my Christmas presents and it's only October!"],"‘already’ + việc vừa hoàn thành, còn liên quan hiện tại → hiện tại hoàn thành."),
        mk("Sửa câu cho đúng: “It's the first time I'm ever having a party at home.”","It's the first time I've ever had a party at home.",["It's the first time I ever have a party at home.","It's the first time I was ever having a party at home."],"Cấu trúc ‘It's the first time...’ luôn đi với hiện tại hoàn thành."),
        mk("Sửa câu cho đúng: “Actually, I think Darren does works quite hard sometimes.”","Actually, I think Darren works quite hard sometimes.",["Actually, I think Darren is working quite hard sometimes.","Actually, I think Darren worked quite hard sometimes."],"Nhận xét chung, lặp lại (‘sometimes’) → hiện tại đơn."),
        mk("Sửa câu cho đúng: “Carlo is never eating Chinese food before.”","Carlo has never eaten Chinese food before.",["Carlo never eats Chinese food before.","Carlo was never eating Chinese food before."],"‘never... before’ → hiện tại hoàn thành."),
        mk("Sửa câu cho đúng: “Sean already books a table for tonight.”","Sean has already booked a table for tonight.",["Sean already booked a table for tonight.","Sean is already booking a table for tonight."],"‘already’ + việc vừa xong, ảnh hưởng tối nay → hiện tại hoàn thành.")
      ]},
      { id:'tense_de2', label:'Đề 2 — Hoàn thành & Quá khứ', ref:"Day 2 lý thuyết mục II + Day 5 đáp án BTVN Ex3/Ex4", questions:[
        mk("Sửa câu cho đúng: “Needs Melanie any help painting her new flat?”","Does Melanie need any help painting her new flat?",["Is Melanie needing any help painting her new flat?","Did Melanie need any help painting her new flat?"],"‘need’ là động từ trạng thái → hiện tại đơn."),
        mk("Điền từ: “I've never ___ to the USA, but I'd love to go!”","been",["gone","go"],"‘been to’ = đã từng đến (và đã về) — dùng với trải nghiệm."),
        mk("Điền từ: A: “Where's Steve?” B: “Oh, he's ___ out. He'll be back later.”","gone",["been","go"],"‘gone to’ = đi rồi, hiện chưa về."),
        mk("Điền từ: Note để lại ở nhà: “___ shopping and bought eggs and milk. See you later!”","Been",["Gone","Go"],"‘been’ = đã đi (và đã về) — vì người viết note đang ở nhà."),
        mk("Điền dạng đúng: “I ___ (learn) English since early morning.”","have been learning",["have learnt","am learning"],"‘since + mốc thời gian’, nhấn mạnh khoảng thời gian kéo dài → hiện tại hoàn thành tiếp diễn."),
        mk("Điền dạng đúng: “How long ___ (you/wait) for me?”","have you been waiting",["did you wait","have you waited"],"Hỏi ‘How long’ nhấn mạnh khoảng thời gian hành động còn tiếp diễn → hiện tại hoàn thành tiếp diễn."),
        mk("Điền từ: “Fifty years ago, people ___ walk more than they do now.”","would",["used","did use to"],"‘would’ diễn tả hành động lặp lại trong quá khứ (không dùng cho trạng thái)."),
        mk("Điền từ: “My parents never ___ let me stay out late when I was young.”","used to",["would to","use to"],"‘used to’ diễn tả thói quen/trạng thái đã kết thúc trong quá khứ."),
        mk("Điền từ: “It's the funniest story she ___ heard.”","has ever",["ever","was ever"],"Sau so sánh nhất (‘the funniest’) → hiện tại hoàn thành."),
        mk("Điền từ: “She ___ read Nam Cao before.”","has never",["never","doesn't never"],"‘never... before’ → hiện tại hoàn thành."),
        mk("Điền từ: “It's the first time he ___ played cricket.”","has ever",["ever","was ever"],"‘It's the first time...’ → hiện tại hoàn thành."),
        mk("Điền từ: “I ___ seen Celine for months.”","haven't",["didn't","don't"],"‘for + khoảng thời gian’, việc còn kéo dài đến hiện tại → hiện tại hoàn thành."),
        mk("Điền từ: “How long is it since she ___ home?”","came",["comes","has come"],"Sau ‘since’ + mốc, hành động đã xảy ra → quá khứ đơn."),
        mk("Điền từ: “The last time I spoke to him ___ a week ago.”","was",["is","has been"],"‘the last time... + mốc quá khứ’ → quá khứ đơn."),
        mk("Điền từ: “I ___ been to the theatre for a month.”","haven't",["didn't","don't"],"‘for + khoảng thời gian’ → hiện tại hoàn thành.")
      ]},
      { id:'tense_de3', label:'Đề 3 — Tương lai & Tổng hợp', ref:"Day 2 lý thuyết mục III-IV + Day 5 đáp án Ex5 + Day 6 Future tenses", questions:[
        mk("Chọn dạng đúng: “While I ___ (walk) home, it started to rain.”","was walking",["walked","am walking"],"Hành động đang diễn ra thì bị việc khác (ngắn hơn) xen vào → quá khứ tiếp diễn."),
        mk("Chọn dạng đúng: “I ___ (have) a red bicycle when I was seven.”","had",["would have","was having"],"‘have’ (sở hữu) là động từ trạng thái — không dùng ‘would’ cho trạng thái."),
        mk("Chọn dạng đúng: “I ___ (see) an accident while I was crossing the street.”","saw",["was seeing","see"],"Hành động ngắn xen vào hành động dài đang diễn ra → quá khứ đơn."),
        mk("Chọn dạng đúng: “They ___ (play) football when the storm began.”","were playing",["played","play"],"Hành động đang diễn ra thì có việc khác xảy ra → quá khứ tiếp diễn."),
        mk("Chọn dạng đúng: “Suddenly the phone rang while she ___ (cook) dinner.”","was cooking",["cooked","cooks"],"‘Suddenly’ + việc khác xen vào hành động đang diễn ra → quá khứ tiếp diễn."),
        mk("Chọn dạng đúng: “He broke his leg while he ___ (ski).”","was skiing",["skied","skis"],"Tai nạn xảy ra giữa lúc một hành động dài đang diễn ra → quá khứ tiếp diễn."),
        mk("Chọn dạng đúng: “I burned my hand while I ___ (make) dinner.”","was making",["made","make"],"Hành động dài đang diễn ra thì có sự cố xảy ra → quá khứ tiếp diễn."),
        mk("Chọn dạng đúng: “Look at those clouds! It ___ (rain) soon.”","is going to rain",["will rain","rains"],"Dự đoán dựa trên bằng chứng nhìn thấy được → be going to."),
        mk("Chọn dạng đúng: “I promise I ___ (call) you as soon as I arrive.”","will call",["am calling","am going to call"],"Lời hứa → will."),
        mk("Chọn dạng đúng: “The train to Hanoi ___ (leave) at 6 p.m. tonight.”","leaves",["is leaving","will leave"],"Thời gian biểu cố định → hiện tại đơn."),
        mk("Chọn dạng đúng: “I ___ (meet) my dentist tomorrow at 3 p.m. — it's already in my calendar.”","am meeting",["will meet","meet"],"Kế hoạch cá nhân đã sắp xếp trước → hiện tại tiếp diễn."),
        mk("Chọn dạng đúng: A: “The phone's ringing!” B: “I ___ (get) it!”","will get",["am getting","get"],"Quyết định ngay tại thời điểm nói → will."),
        mk("Chọn dạng đúng: “We've already decided — we ___ (visit) Da Lat this summer.”","are going to visit",["visit","will visit"],"Kế hoạch đã quyết định từ trước → be going to."),
        mk("Chọn dạng đúng: “He's very stubborn — he ___ (not/change) his mind.”","won't change",["doesn't change","isn't changing"],"Dự đoán/khẳng định về tính cách, từ chối trong tương lai → won't."),
        mk("Chọn dạng đúng: “___ you ___ (help) me carry these bags? They're really heavy!”","Will...help",["Are...going to help","Do...help"],"Lời đề nghị/nhờ vả ngay lúc nói → Will you...?")
      ]}
    ]
  },
  {
    key:'passive', title:'Trạm Câu Bị Động', icon:'🛠️', accent:'var(--violet)',
    des:[
      { id:'passive_de1', label:'Đề 1 — Chuyển đổi & Điền cơ bản', ref:"Day 8 phiếu Ex2 + Day 9 đáp án Ex3 (phần 1)", questions:[
        mk("Chuyển sang câu bị động: “You need to have your hair cut.”","Your hair needs cutting.",["You needs your hair cut.","Your hair need cut."],"Need + V-ing = need to be done."),
        mk("Chuyển sang câu bị động: “You must see it to believe it.”","It must be seen to be believed.",["It must seen to be believed.","It must be see to believe."],"Modal verb + be + Vp2: must be seen."),
        mk("Chuyển sang câu bị động: “He wants someone to take some photographs.”","He wants to have some photographs taken.",["He wants photographs taking.","He wants someone taken photographs."],"Muốn nhờ người khác làm gì cho mình → have/get something done."),
        mk("Chuyển sang câu bị động: “We enjoy writing letters.”","We enjoy letters being written.",["We enjoy letters written.","Letters are enjoyed writing."],"Sau enjoy + tân ngữ + being + Vp2 ở dạng bị động."),
        mk("Điền dạng bị động đúng: “Tea ___ with cold water.”","can't be made",["can't make","isn't made"],"Modal + be + Vp2: can't be made."),
        mk("Điền dạng bị động đúng: “All the workers of the plant ___ by the chief engineer.”","were being instructed",["were instructing","was being instructed"],"Quá khứ tiếp diễn bị động: were being + Vp2."),
        mk("Điền dạng bị động đúng: “Some of my books ___ away.”","have been taken",["have taken","were taken"],"Hiện tại hoàn thành bị động: have been + Vp2."),
        mk("Điền dạng bị động đúng: “The meeting ___ before May Day.”","will be held",["will hold","is held"],"Tương lai bị động: will be + Vp2."),
        mk("Điền dạng bị động đúng: “The engine of the car ___ repaired.”","has to be",["has to","must repaired"],"Modal (has to) + be + Vp2."),
        mk("Điền dạng bị động đúng: “The window was broken and some pictures ___ away by the boys.”","were taken",["took","were taking"],"Quá khứ đơn bị động: were + Vp2."),
        mk("Điền dạng bị động đúng: “A lot of money ___ on advertising everyday.”","is spent",["spends","is spending"],"Hiện tại đơn bị động: is/are + Vp2."),
        mk("Điền dạng bị động đúng: “This room ___ for the classroom.”","may be used",["may use","is may used"],"Modal (may) + be + Vp2.")
      ]},
      { id:'passive_de2', label:'Đề 2 — Nâng cao & Phân biệt', ref:"Day 9 đáp án Ex3 (phần 2) + bài active/passive + lý thuyết chép vở", questions:[
        mk("Điền dạng bị động đúng: “A story ___ by the teacher.”","is going to be told",["is going to tell","tells"],"Be going to bị động: is going to be + Vp2."),
        mk("Điền dạng bị động đúng: “The cake ___ with a sharp knife by Mary.”","is being cut",["is cutting","cuts"],"Hiện tại tiếp diễn bị động: is being + Vp2."),
        mk("Chủ động hay bị động? “English ___ (speak) all over the world.”","is spoken",["speaks","was spoken"],"Ai nói tiếng Anh không quan trọng → dùng bị động."),
        mk("Chủ động hay bị động? “The students ___ (do) the exercises when I came.”","were doing",["were done","did"],"Học sinh là người LÀM bài tập → giữ chủ động, quá khứ tiếp diễn."),
        mk("Chủ động hay bị động? “I ___ (not/allow) to go out last night.”","wasn't allowed",["didn't allow","don't allow"],"‘Tôi’ là người ĐƯỢC/KHÔNG ĐƯỢC cho phép → bị động."),
        mk("Chủ động hay bị động? “All main courses ___ (serve) with vegetables and salad.”","are served",["serve","served"],"Món ăn ĐƯỢC phục vụ → bị động, hiện tại đơn."),
        mk("Chủ động hay bị động? “HCM city ___ (call) 'the Pearl of the Far East'.”","is called",["calls","was called"],"Thành phố ĐƯỢC gọi tên → bị động."),
        mk("Chủ động hay bị động? “Clothes and food ___ (just/carry) to the flooded area.”","have just been carried",["have just carried","are just carried"],"Đồ ĐƯỢC mang đến → hiện tại hoàn thành bị động."),
        mk("Chủ động hay bị động? “Who ___ (invent) the generator?”","invented",["was invented","has invented"],"‘Who’ hỏi về NGƯỜI LÀM hành động → giữ chủ động."),
        mk("Chủ động hay bị động? “More money ___ (spend) on food now than years ago.”","is spent",["spends","was spending"],"Tiền ĐƯỢC chi tiêu → bị động, hiện tại đơn."),
        mk("‘Your room needs cleaning’ tương đương cấu trúc nào?","Your room needs to be cleaned.",["Your room is needed clean.","Your room cleaning needs."],"Need + V-ing = need to be done."),
        mk("Muốn nói ‘nhờ/thuê người khác làm gì cho mình’, dùng cấu trúc nào?","have/get something done",["be + V-ing","V + to V"],"Have/get + tân ngữ + Vp2 = nhờ ai việc gì cho mình.")
      ]}
    ]
  },
  {
    key:'mistakes', title:'Trạm Cảnh Báo — Mảng Hay Nhầm', icon:'⚠️', accent:'#ffd166',
    des:[
      { id:'hay_nham', label:'Đề duy nhất — 7 điểm hay nhầm cô hay nhắc', ref:"Day 2 lý thuyết mục I-II (lưu ý động từ trạng thái, Stop+to-V/V-ing) + Day 5-6 (used to/would) + Day 9 (by/with, have/get sth done)", questions:[
        mk("Look! She ___ (want) to say something.","wants",["is wanting","is want"],"‘want’ là động từ chỉ trạng thái mong muốn — không dùng thì tiếp diễn dù có ‘Look!’."),
        mk("I ___ (not/believe) you right now.","don't believe",["am not believing","not believe"],"‘believe’ là động từ tri giác — luôn ở dạng đơn, không tiếp diễn."),
        mk("He ___ (seem) very tired today.","seems",["is seeming","seem"],"‘seem’ là động từ trạng thái — không chia tiếp diễn."),
        mk("She's ___ to Paris three times this year.","been",["gone","go"],"‘been to’ = đã từng đến (và về) — dùng để nói về trải nghiệm, số lần."),
        mk("He's ___ to the bank — he'll be back in 10 minutes.","gone",["been","go"],"‘gone to’ = đang ở đó, chưa về."),
        mk("I ___ (read) this book — I'm only on the last chapter now.","have been reading",["have read","am reading"],"Việc CHƯA xong, đang tiếp diễn → hiện tại hoàn thành tiếp diễn, không phải hoàn thành thường."),
        mk("She ___ (write) three emails this morning.","has written",["has been writing","is writing"],"Đếm được KẾT QUẢ (3 email) → hiện tại hoàn thành thường, không dùng tiếp diễn."),
        mk("When I was young, I ___ (be) very shy.","was",["would be","used to being"],"‘be’ (trạng thái) không dùng với ‘would’ — chỉ dùng quá khứ đơn hoặc ‘used to’."),
        mk("We ___ (go) camping every summer when we were kids.","used to go",["would going","used to going"],"‘go camping’ lặp lại → cả ‘used to go’ và ‘would go’ đều đúng, không phải ‘would going’."),
        mk("She was driving home when she ___ (stop) to buy some milk.","stopped to buy",["stopped buying","stopped to buying"],"‘stop to V’ = dừng lại ĐỂ làm việc khác."),
        mk("He finally ___ (stop) smoking last year.","stopped smoking",["stopped to smoke","stopped smoke"],"‘stop V-ing’ = dừng hẳn việc đang làm."),
        mk("The window was broken ___ a stone.","with",["by","from"],"Tân ngữ là VẬT/phương tiện gây ra hành động → dùng ‘with’, không dùng ‘by’."),
        mk("The letter was written ___ my sister.","by",["with","from"],"Tân ngữ là NGƯỜI thực hiện hành động → dùng ‘by’."),
        mk("I need to ___ my hair cut before the wedding.","have",["be","do"],"‘have/get something done’ = nhờ người khác làm gì cho mình."),
        mk("We're going to ___ our house painted next week.","have",["be","make"],"‘have/get something done’ — không dùng ‘be’ hay ‘make’ ở đây.")
      ]}
    ]
  },
  {
    key:'mixed', title:'Trạm Tổng Hợp — 3 Mảng Trộn', icon:'🌌', accent:'#5eb8ff',
    des:[
      { id:'mixed_de1', label:'Đề 1 — Tổng hợp', ref:'Trộn ngẫu nhiên có kiểm soát từ 7 đề gốc — soi lại phiếu tương ứng ở đề gốc nếu sai', questions:[
        mkWord(["head","please","heavy","measure"],1,"‘please’ đọc /iː/ dài — 3 từ còn lại đọc /e/ ngắn."),
        mkWord(["easy","meaning","bread","heat"],2,"‘bread’ đọc /e/ — 3 từ còn lại đọc /iː/."),
        mkWord(["now","how","blow","amount"],2,"‘blow’ đọc /əʊ/ — 3 từ còn lại đọc /aʊ/."),
        mkWord(["dozen","bottle","soccer","orange"],0,"‘dozen’ đọc /ʌ/ — 3 từ còn lại đọc /ɒ/."),
        mkWord(["improved","returned","arrived","stopped"],3,"‘stopped’ đọc /t/ — 3 từ còn lại đọc /d/."),
        mk("Sửa câu cho đúng: Are top musicians studying for many years?","Do top musicians study for many years?",["Are top musicians study for many years?","Did top musicians study for many years?"],"Sự thật/thói quen lâu dài → hiện tại đơn."),
        mk("Sửa câu cho đúng: Needs Melanie any help painting her new flat?","Does Melanie need any help painting her new flat?",["Is Melanie needing any help painting her new flat?","Did Melanie need any help painting her new flat?"],"‘need’ là động từ trạng thái → hiện tại đơn."),
        mk("Chọn dạng đúng: While I ___ (walk) home, it started to rain.","was walking",["walked","am walking"],"Hành động dài bị việc khác xen vào → quá khứ tiếp diễn."),
        mk("Sửa câu cho đúng: I hope you don't touch my things!","I hope you aren't touching my things!",["I hope you don't touching my things!","I hope you didn't touch my things!"],"Đang xảy ra ngay lúc nói → hiện tại tiếp diễn."),
        mk("Điền từ: I've never ___ to the USA, but I'd love to go!","been",["gone","go"],"‘been to’ = đã từng đến (và về)."),
        mk("Chọn dạng đúng: I ___ (have) a red bicycle when I was seven.","had",["would have","was having"],"‘have’ (sở hữu) là trạng thái — không dùng ‘would’."),
        mk("Chuyển sang câu bị động: You need to have your hair cut.","Your hair needs cutting.",["You needs your hair cut.","Your hair need cut."],"Need + V-ing = need to be done."),
        mk("Điền dạng bị động đúng: A story ___ by the teacher.","is going to be told",["is going to tell","tells"],"Be going to bị động: is going to be + Vp2."),
        mk("Chuyển sang câu bị động: You must see it to believe it.","It must be seen to be believed.",["It must seen to be believed.","It must be see to believe."],"Modal + be + Vp2: must be seen."),
        mk("Điền dạng bị động đúng: The cake ___ with a sharp knife by Mary.","is being cut",["is cutting","cuts"],"Hiện tại tiếp diễn bị động: is being + Vp2.")
      ]},
      { id:'mixed_de2', label:'Đề 2 — Tổng hợp', ref:'Trộn ngẫu nhiên có kiểm soát từ 7 đề gốc — soi lại phiếu tương ứng ở đề gốc nếu sai', questions:[
        mkWord(["my","baby","spy","cry"],1,"‘baby’ đọc /eɪ/ — 3 từ còn lại đọc /aɪ/."),
        mkWord(["chest","lemonade","packet","tent"],1,"‘lemonade’: âm ‘a’ đọc /eɪ/ — 3 từ còn lại đọc /e/."),
        mkWord(["lucky","punish","pull","hungry"],2,"‘pull’ đọc /ʊ/ — 3 từ còn lại đọc /ʌ/."),
        mkWord(["crucial","partial","material","financial"],2,"‘material’: ‘ti’ đọc /t/ — 3 từ còn lại đọc /ʃ/."),
        mkWord(["enough","young","country","mountain"],3,"‘mountain’ đọc /aʊ/ — 3 từ còn lại đọc /ʌ/."),
        mk("Sửa câu cho đúng: I am usually buying a special ticket each week because it's cheaper.","I usually buy a special ticket each week because it's cheaper.",["I am usual buying a special ticket each week because it's cheaper.","I usually bought a special ticket each week because it's cheaper."],"‘usually’ + lặp lại → hiện tại đơn."),
        mk("Điền từ: A: Where's Steve? B: Oh, he's ___ out. He'll be back later.","gone",["been","go"],"‘gone to’ = đi rồi, chưa về."),
        mk("Điền từ: My parents never ___ let me stay out late when I was young.","used to",["would to","use to"],"‘used to’: thói quen/trạng thái đã kết thúc trong quá khứ."),
        mk("Chọn dạng đúng: They ___ (play) football when the storm began.","were playing",["played","play"],"Đang diễn ra thì có việc khác xảy ra → quá khứ tiếp diễn."),
        mk("Chọn dạng đúng: Look at those clouds! It ___ (rain) soon.","is going to rain",["will rain","rains"],"Dự đoán dựa trên bằng chứng nhìn thấy → be going to."),
        mk("Chọn dạng đúng: I promise I ___ (call) you as soon as I arrive.","will call",["am calling","am going to call"],"Lời hứa → will."),
        mk("Điền dạng bị động đúng: Tea ___ with cold water.","can't be made",["can't make","isn't made"],"Modal + be + Vp2: can't be made."),
        mk("Chuyển sang câu bị động: He wants someone to take some photographs.","He wants to have some photographs taken.",["He wants photographs taking.","He wants someone taken photographs."],"Nhờ người khác làm gì → have/get sth done."),
        mk("Chủ động hay bị động? Who ___ (invent) the generator?","invented",["was invented","has invented"],"‘Who’ hỏi về NGƯỜI LÀM → giữ chủ động."),
        mk("‘Your room needs cleaning’ tương đương cấu trúc nào?","Your room needs to be cleaned.",["Your room is needed clean.","Your room cleaning needs."],"Need + V-ing = need to be done.")
      ]},
      { id:'mixed_de3', label:'Đề 3 — Tổng hợp', ref:'Trộn ngẫu nhiên có kiểm soát từ 7 đề gốc — soi lại phiếu tương ứng ở đề gốc nếu sai', questions:[
        mkWord(["photo","hold","fork","slow"],2,"‘fork’ đọc /ɔː/ — 3 từ còn lại đọc /əʊ/."),
        mkWord(["weather","ready","mean","head"],2,"‘mean’ đọc /iː/ — 3 từ còn lại đọc /e/."),
        mkWord(["comb","climb","bomb","baby"],3,"‘comb’, ‘climb’, ‘bomb’ có chữ ‘b’ câm — ‘baby’ thì không."),
        mk("Sửa câu cho đúng: Carlo is never eating Chinese food before.","Carlo has never eaten Chinese food before.",["Carlo never eats Chinese food before.","Carlo was never eating Chinese food before."],"‘never... before’ → hiện tại hoàn thành."),
        mk("Điền dạng đúng: How long ___ (you/wait) for me?","have you been waiting",["did you wait","have you waited"],"‘How long’ nhấn mạnh khoảng thời gian → hiện tại hoàn thành tiếp diễn."),
        mk("Điền từ: It's the funniest story she ___ heard.","has ever",["ever","was ever"],"Sau so sánh nhất → hiện tại hoàn thành."),
        mk("Chọn dạng đúng: He broke his leg while he ___ (ski).","was skiing",["skied","skis"],"Tai nạn xảy ra giữa hành động dài đang diễn ra → quá khứ tiếp diễn."),
        mk("Chọn dạng đúng: The train to Hanoi ___ (leave) at 6 p.m. tonight.","leaves",["is leaving","will leave"],"Thời gian biểu cố định → hiện tại đơn."),
        mk("Chọn dạng đúng: A: The phone's ringing! B: I ___ (get) it!","will get",["am getting","get"],"Quyết định ngay tại thời điểm nói → will."),
        mk("Chọn dạng đúng: He's very stubborn — he ___ (not/change) his mind.","won't change",["doesn't change","isn't changing"],"Dự đoán/từ chối trong tương lai → won't."),
        mk("Điền dạng bị động đúng: The engine of the car ___ repaired.","has to be",["has to","must repaired"],"Modal (has to) + be + Vp2."),
        mk("Chuyển sang câu bị động: We enjoy writing letters.","We enjoy letters being written.",["We enjoy letters written.","Letters are enjoyed writing."],"Sau enjoy + tân ngữ + being + Vp2."),
        mk("Chủ động hay bị động? English ___ (speak) all over the world.","is spoken",["speaks","was spoken"],"Ai nói không quan trọng → bị động."),
        mk("Chủ động hay bị động? The students ___ (do) the exercises when I came.","were doing",["were done","did"],"Học sinh LÀM bài tập → giữ chủ động, quá khứ tiếp diễn."),
        mk("Muốn nói ‘nhờ/thuê người khác làm gì cho mình’, dùng cấu trúc nào?","have/get something done",["be + V-ing","V + to V"],"Have/get + tân ngữ + Vp2.")
      ]}
    ]
  }
];
