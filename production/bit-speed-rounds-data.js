// Dữ liệu bộ thẻ Speed Rounds #1 (Bit) — dùng chung cho bản game và bản in.
// Mã thẻ C1-C6 = số câu trên form DGS thật. k = khung (1: Ý–Vì sao–Ví dụ–Vậy nên · 2: Chuyện–Nghĩ–Làm–Học).
// Mặt sau là gợi ý CHO BA MẸ: một câu trả lời tốt thường có gì — không phải đáp án mẫu để Bit học thuộc.
window.SR_CLASSES = {
  C1: { name: "Hành trình tiếng Anh", short: "Tiếng Anh", icon: "rocket", color: "#3FA7F5" },
  C2: { name: "3 điều về con", short: "Về con", icon: "bolt", color: "#F5C542" },
  C3: { name: "Vì sao DGS", short: "Vì sao DGS", icon: "compass", color: "#A58BFF" },
  C4: { name: "Gia đình", short: "Gia đình", icon: "home", color: "#FF5A5F" },
  C5: { name: "Vượt khó", short: "Vượt khó", icon: "shield", color: "#FF9147" },
  C6: { name: "Điều khác về con", short: "Điều khác", icon: "galaxy", color: "#41D99B" }
};

window.SR_KHUNG = {
  1: { name: "Ý · Vì sao · Ví dụ · Vậy nên",
       vi: ["Con nghĩ là…", "Vì…", "Ví dụ như lần…", "Vậy nên…"],
       en: ["I think…", "Because…", "For example, one time…", "So…"] },
  2: { name: "Chuyện · Nghĩ · Làm · Học",
       vi: ["Hôm đó…", "Lúc đó con nghĩ…", "Con đã…", "Giờ con hiểu là…"],
       en: ["One day…", "I thought…", "So I…", "Now I know…"] }
};

window.SR_CARDS = [
  // C3 — Vì sao con hợp với DGS
  { id: "C3-VN-1", c: "C3", lang: "vi", k: 1, q: "Nếu phải chọn 1 điều khiến con hợp với DGS nhất, con chọn điều gì?", dig: "Vì sao điều đó lại hợp với con hơn những điều khác?", good: "Chọn đúng 1 điều (không kể lể 3-4 thứ), nối được với 1 việc con đã thật sự làm, không chỉ nhắc lại lời giới thiệu của trường." },
  { id: "C3-EN-1", c: "C3", lang: "en", k: 1, q: "What is one thing about DGS that excites you the most?", dig: "Why does that excite you more than other things?", good: "Nói được 1 điều cụ thể ở DGS (dự án, cách học, hoạt động) và vì sao nó hợp với sở thích thật của con." },
  { id: "C3-VN-2", c: "C3", lang: "vi", k: 1, q: "Nếu con học ở DGS, con nghĩ mình sẽ mang lại điều gì cho lớp hoặc bạn bè ở đó?", dig: "Vì sao con nghĩ mình có thể làm được điều đó?", good: "Hướng ra người khác (Community): con góp gì cho lớp, kèm bằng chứng từ việc con đã làm cho bạn bè bây giờ." },
  { id: "C3-EN-2", c: "C3", lang: "en", k: 2, q: "Tell me about a time you were good at Maths and helped explain it to someone else.", dig: "How did you feel at that exact moment you were explaining it?", good: "1 lần thật, có tên bạn/người được giúp, con giải thích bằng cách nào, bạn ấy hiểu ra sao." },
  { id: "C3-VN-3", c: "C3", lang: "vi", k: 1, q: "Con nghĩ mình đang mạnh nhất ở môn/việc gì, và muốn cải thiện nhất điều gì khi vào cấp 2?", dig: "Vì sao con chọn đúng 2 điều đó, không phải điều khác?", good: "Dám nói 1 điểm yếu thật và con đang làm gì để sửa — tự nhận thức là điều DGS đánh giá cao." },

  // C2 — 3 điều về con
  { id: "C2-VN-1", c: "C2", lang: "vi", k: 2, q: "Kể một lần con phát hiện ra mình giỏi một điều bất ngờ.", dig: "Lúc đó con nghĩ gì trong đầu?", good: "Có khoảnh khắc 'à, hoá ra mình làm được' — kể được cảm giác lúc đó, không chỉ kết quả." },
  { id: "C2-EN-1", c: "C2", lang: "en", k: 2, q: "Tell me about a time at Karate when you felt really proud of yourself.", dig: "What made you feel proud at that exact moment?", good: "Tự hào vì cố gắng/vượt qua bản thân (không chỉ vì thắng), có chi tiết buổi tập/đòn/đai cụ thể." },
  { id: "C2-EN-2", c: "C2", lang: "en", k: 2, q: "Tell me about a time you helped a teammate or friend get better at something.", dig: "Why did you decide to help them right then?", good: "Community: tên bạn, việc cụ thể con làm để giúp, bạn ấy tiến bộ thế nào." },
  { id: "C2-VN-2", c: "C2", lang: "vi", k: 1, q: "Nếu chọn 3 từ để tả con, con chọn từ nào? Cho 1 ví dụ cho từ đầu tiên.", dig: "Vì sao con chọn từ đó, không phải từ khác?", good: "Từ con tự chọn (không phải từ người lớn hay khen), từ đầu tiên có 1 ví dụ thật đi kèm." },
  { id: "C2-EN-3", c: "C2", lang: "en", k: 2, q: "Tell me about a moment with Robotics or Scratch where you solved a problem you didn't expect.", dig: "What did you try first, and why?", good: "Kể quá trình thử – sai – sửa, có chi tiết kỹ thuật con thật sự dùng (khối lệnh, cảm biến…)." },

  // C4 — Gia đình
  { id: "C4-VN-1", c: "C4", lang: "vi", k: 2, q: "Kể một lần bố hoặc mẹ dạy con một điều mà giờ con vẫn còn nhớ.", dig: "Lúc đó chuyện gì đã xảy ra khiến bố/mẹ dạy con điều ấy?", good: "1 tình huống cụ thể + câu nói/việc làm của ba mẹ + bây giờ con áp dụng điều đó ở đâu." },
  { id: "C4-VN-2", c: "C4", lang: "vi", k: 1, q: "Nhà mình có thói quen gì mà con nghĩ chỉ nhà mình mới có?", dig: "Vì sao thói quen đó lại quan trọng với con?", good: "Thói quen thật của nhà mình (chia sẻ tối, Scratch cả nhà CN, đi dạo…) và ý nghĩa của nó với con." },
  { id: "C4-EN-1", c: "C4", lang: "en", k: 2, q: "Tell me about a time you helped your brother Bool with something.", dig: "Why did you decide to help him in that way?", good: "Community trong gia đình: việc cụ thể con làm cho Bool, Bool phản ứng ra sao, con thấy thế nào." },
  { id: "C4-VN-3", c: "C4", lang: "vi", k: 2, q: "Kể một lần cả nhà cùng làm một việc và con thấy vui hoặc gắn kết.", dig: "Điều gì làm con nhớ nhất về lúc đó?", good: "Có 1 chi tiết nhỏ con nhớ rõ (âm thanh, câu nói, món ăn) — chi tiết nhỏ làm câu chuyện 'sống'." },
  { id: "C4-EN-2", c: "C4", lang: "en", k: 1, q: "What is one value your family has taught you that you still use at school?", dig: "Why is that value important to you?", good: "Nối được giá trị ở nhà với 1 việc cụ thể con làm ở trường." },

  // C5 — Vượt khó
  { id: "C5-VN-1", c: "C5", lang: "vi", k: 2, q: "Kể lại chuyện khó khăn của gia đình mình mà con đã viết trong bài luận.", dig: "Lúc đó con nghĩ gì trong đầu?", good: "Kể lại tự nhiên trong 60 giây, không đọc thuộc bài — đây là bài kiểm 'kể lại 2 phút' của luận." },
  { id: "C5-VN-2", c: "C5", lang: "vi", k: 2, q: "Trong chuyện đó, ai đã giúp ai? Kể cụ thể một lúc như vậy.", dig: "Vì sao người đó lại giúp theo đúng cách ấy?", good: "Có hành động giúp đỡ cụ thể (của con hoặc với con) — đây là mảnh Community của câu 5." },
  { id: "C5-EN-1", c: "C5", lang: "en", k: 2, q: "Tell that difficult story in English, like you're telling a new friend.", dig: "Why do you think that part is the most important to tell?", good: "Bằng tiếng Anh đơn giản, đủ 4 bước, nói như kể cho bạn chứ không như đọc bài." },
  { id: "C5-VN-3", c: "C5", lang: "vi", k: 2, q: "Sau chuyện đó, con thấy mình khác đi ở điểm nào?", dig: "Vì sao con nghĩ đó là điều thay đổi rõ nhất?", good: "Một thay đổi thật, có ví dụ bây giờ con làm khác đi — không chỉ 'con mạnh mẽ hơn'." },
  { id: "C5-EN-2", c: "C5", lang: "en", k: 1, q: "What is one lesson from that hard time that you still use today?", dig: "Why do you still use it now?", good: "Bài học + 1 lần gần đây con đã dùng nó." },
  { id: "C5-VN-4", c: "C5", lang: "vi", k: 2, q: "Kể một lần khác (không phải covid) con thấy khó, và con đã làm gì.", dig: "Vì sao con chọn cách làm đó lúc ấy?", good: "Chuyện thứ 2 để có vốn dự phòng cho phỏng vấn; có bước con tự nghĩ ra cách gỡ." },
  { id: "C5-EN-3", c: "C5", lang: "en", k: 2, q: "Tell me about a moment you almost gave up on something, but didn't.", dig: "What made you keep going at that exact moment?", good: "Khoảnh khắc suýt bỏ cuộc + điều cụ thể giúp con đi tiếp (tinh thần 'Goku' của Bit)." },

  // C1 — Hành trình tiếng Anh
  { id: "C1-VN-1", c: "C1", lang: "vi", k: 1, q: "Con học tiếng Anh từ khi nào, và ở đâu?", dig: "Vì sao con nhớ chính xác thời điểm/nơi đó?", good: "Mốc thời gian + nơi học. Câu 1 form cần SỐ LIỆU THẬT — ba mẹ đối chiếu, sửa nếu con nhớ sai." },
  { id: "C1-EN-1", c: "C1", lang: "en", k: 1, q: "How many hours a week do you think you spend learning or using English?", dig: "Why do you think it's that many hours, not more or less?", good: "Con tự ước lượng rồi cả nhà cùng đếm lại (trường, UP-ENG, Present, tự đọc…) ra con số thật." },
  { id: "C1-EN-2", c: "C1", lang: "en", k: 2, q: "Tell me about a time you felt proud speaking English.", dig: "What made that moment feel different from other times?", good: "1 lần cụ thể (thi, thuyết trình, nói với người nước ngoài) và cảm giác lúc đó." },
  { id: "C1-VN-2", c: "C1", lang: "vi", k: 2, q: "Kể một lần con thấy khó khi học tiếng Anh, và con đã làm gì để vượt qua.", dig: "Vì sao cách đó lại giúp được con?", good: "Khó khăn thật (ngữ pháp, thì động từ, nghe…) + cách con tự làm, không chỉ 'con cố gắng'." },
  { id: "C1-EN-3", c: "C1", lang: "en", k: 1, q: "What is one thing about learning English that you enjoy the most?", dig: "Why do you enjoy that part more than others?", good: "Điều con thật sự thích, gắn với thế giới của con (game, phim, sách vũ trụ…)." },
  { id: "C1-VN-3", c: "C1", lang: "vi", k: 1, q: "So với năm ngoái, tiếng Anh của con tiến bộ nhất ở điểm nào?", dig: "Vì sao con nghĩ đó là điểm tiến bộ nhất?", good: "So sánh trước–sau có bằng chứng (điểm, việc làm được bây giờ mà trước không làm được)." },
  { id: "C1-EN-4", c: "C1", lang: "en", k: 2, q: "Tell me about a time you used English outside of class — with a friend, a game, or a video.", dig: "Why did you choose to use English at that moment?", good: "Tiếng Anh trong đời thật của con, ngoài lớp học — chi tiết cụ thể." },

  // C6 — Điều khác về con
  { id: "C6-VN-1", c: "C6", lang: "vi", k: 1, q: "Nếu được mở 1 câu lạc bộ ở trường, con sẽ mở CLB gì?", dig: "Vì sao con chọn đúng CLB đó, không phải CLB khác?", good: "CLB gắn với đam mê thật + con sẽ giúp các bạn khác thế nào (Community)." },
  { id: "C6-EN-1", c: "C6", lang: "en", k: 2, q: "Tell me about a time your passion (Dragon Ball, space, or Robotics) taught you something.", dig: "Why do you think that lesson came from that exact moment?", good: "Nối đam mê với 1 bài học thật — đây là chất liệu tiềm năng nhất cho câu 6." },
  { id: "C6-EN-2", c: "C6", lang: "en", k: 1, q: "What is a talent or skill you have that most people don't know about?", dig: "Why do you think most people don't know about it?", good: "Một điều bất ngờ, riêng của Bit — không trùng với điều đã nói ở câu khác." },
  { id: "C6-VN-2", c: "C6", lang: "vi", k: 1, q: "Nếu chọn 1 điều muốn làm trong 10 năm nữa, đó là điều gì?", dig: "Vì sao con chọn đúng điều đó?", good: "Ước mơ có lý do gắn với điều con đang làm bây giờ." },
  { id: "C6-EN-3", c: "C6", lang: "en", k: 2, q: "Tell me about a time you shared something you love (a book, a game, an idea) with someone else.", dig: "Why did you want to share it with them?", good: "Lan toả đam mê cho người khác — mầm của dự án 'Game lan toả đam mê'." },
  { id: "C6-VN-3", c: "C6", lang: "vi", k: 1, q: "Điều gì về vũ trụ (hoặc Robotics) làm con tò mò nhất hiện giờ?", dig: "Vì sao điều đó lại khiến con tò mò hơn những điều khác?", good: "Câu hỏi riêng của con, cho thấy con tự tìm hiểu (Cognition)." },
  { id: "C6-EN-4", c: "C6", lang: "en", k: 1, q: "If you could tell DGS one more thing about yourself that they don't know yet, what would it be?", dig: "Why is that the thing you'd choose to tell them?", good: "Đây chính là đề câu 6 — ghi nguyên văn câu trả lời vào nhật ký chất liệu." }
];

// Bộ icon theo sở thích của Bit (vũ trụ, Robotics, Karate, bóng rổ, bóng đá, cờ vua, đọc sách, game, Scratch, "ngọc sức mạnh").
// Nét 24x24, stroke = currentColor.
window.SR_ICONS = {
  rocket: '<path d="M12 2c3 2 5 5.5 5 10l-2 4H9l-2-4c0-4.5 2-8 5-10z"/><circle cx="12" cy="9" r="2"/><path d="M9 16l-3 3M15 16l3 3M12 17v4"/>',
  planet: '<circle cx="12" cy="12" r="5.5"/><ellipse cx="12" cy="12" rx="10.5" ry="3.4" transform="rotate(-22 12 12)"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5 5-2z"/>',
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M12 17.5s-3-1.8-3-3.6a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 1.8-3 3.6-3 3.6z"/>',
  shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5l8-3z"/><path d="M9 12l2 2 4-4"/>',
  galaxy: '<circle cx="12" cy="12" r="2"/><path d="M12 4a8 8 0 0 1 8 8M12 20a8 8 0 0 1-8-8M4.5 7A9 9 0 0 1 17 5M19.5 17A9 9 0 0 1 7 19"/>',
  robot: '<rect x="5" y="8" width="14" height="11" rx="2.5"/><path d="M12 8V5"/><circle cx="12" cy="4" r="1.2"/><circle cx="9.5" cy="13" r="1.3"/><circle cx="14.5" cy="13" r="1.3"/><path d="M10 16.5h4M3 12v3M21 12v3"/>',
  belt: '<path d="M2 9h20v3.5H2z"/><rect x="9.5" y="7.5" width="5" height="6.5" rx="1"/><path d="M10.5 14l-2.5 7M13.5 14l2.5 7"/>',
  basketball: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.6 5.6c3.5 3.5 3.5 9.3 0 12.8M18.4 5.6c-3.5 3.5-3.5 9.3 0 12.8"/>',
  soccer: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5l3.2 2.3-1.2 3.8h-4l-1.2-3.8z"/><path d="M12 3v4.5M15.2 9.8l4.6-1.6M14 13.6l2.8 3.9M10 13.6l-2.8 3.9M8.8 9.8L4.2 8.2"/>',
  chess: '<path d="M7 21h10M8 21v-2h8v2"/><path d="M9 19c0-3 1.5-4.5 1.5-6.5L7 13l-1-2.5 5-5.5c3.5 0 6 3 6 8.5V19"/><circle cx="11" cy="8.5" r=".6"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7M8 10.5h5"/>',
  gamepad: '<path d="M6.5 8h11a4.5 4.5 0 0 1 4 6.5l-1 2a2.5 2.5 0 0 1-4.1.6L15 15.5H9l-1.4 1.6a2.5 2.5 0 0 1-4.1-.6l-1-2A4.5 4.5 0 0 1 6.5 8z"/><path d="M6.5 11.8h3M8 10.3v3"/><circle cx="15.5" cy="11" r=".9"/><circle cx="17.5" cy="13" r=".9"/>',
  puzzle: '<path d="M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4z"/>',
  telescope: '<path d="M3 14l11-5.5 2 4L5 18z"/><path d="M14 8.5l4-2 2 4-4 2"/><path d="M10 16l-2.5 5M11.5 15.3L14 21"/>',
  orb: '<circle cx="12" cy="12" r="6.5"/><path d="M12 8.6l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z"/><path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.3 4.3l1.4 1.4M18.3 18.3l1.4 1.4M4.3 19.7l1.4-1.4M18.3 5.7l1.4-1.4"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v3.5M9 21h6M10 17h4v4h-4z"/>',
  heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
  piano: '<rect x="3" y="6" width="18" height="12" rx="1.5"/><path d="M7.5 6v12M12 6v12M16.5 6v12"/><path d="M6.3 6h2.4v6.5H6.3zM10.8 6h2.4v6.5h-2.4zM15.3 6h2.4v6.5h-2.4z" fill="currentColor"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'
};

// Mỗi nhóm: 1 "linh vật" lớn + 3 vệ tinh bay quanh + tên hệ sức mạnh.
window.SR_MASCOTS = {
  C1: { hero: "rocket", sats: ["planet", "book", "gamepad"], power: "Phi thuyền ngôn ngữ" },
  C2: { hero: "belt", sats: ["basketball", "soccer", "chess"], power: "Võ đường bản lĩnh" },
  C3: { hero: "robot", sats: ["puzzle", "star", "compass"], power: "Robot khám phá" },
  C4: { hero: "home", sats: ["heart", "piano", "book"], power: "Căn cứ gia đình" },
  C5: { hero: "orb", sats: ["bolt", "shield", "trophy"], power: "Ngọc sức mạnh" },
  C6: { hero: "telescope", sats: ["galaxy", "robot", "gamepad"], power: "Kính viễn vọng bí mật" }
};

// XP thưởng cho việc CHƠI (không chấm chất lượng trước mặt Bit): 100 + 50 nếu kể chuyện (khung 2) + 50 nếu tiếng Anh.
window.SR_XP = c => 100 + (c.k === 2 ? 50 : 0) + (c.lang === "en" ? 50 : 0);

// Cấp đai Speed Rounds (như Karate của Bit).
window.SR_BELTS = [
  { name: "Đai trắng", xp: 0, color: "#f2f2f2" },
  { name: "Đai vàng", xp: 400, color: "#ffd23f" },
  { name: "Đai cam", xp: 900, color: "#ff9147" },
  { name: "Đai xanh lá", xp: 1500, color: "#41d99b" },
  { name: "Đai xanh dương", xp: 2200, color: "#3fa7f5" },
  { name: "Đai nâu", xp: 3000, color: "#9a6435" },
  { name: "Đai đen", xp: 4000, color: "#161616" }
];
