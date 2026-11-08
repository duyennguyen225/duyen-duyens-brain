// DỮ LIỆU GAME "Sao Băng Ước Nguyện" — English 5CI8 tuần 6-7 (chủ điểm WISH), Bit.
// NGUỒN: raw/bit/2026-11-08-eng-5ci8-tuan6-7-phieu-wish-anh-chup-snapshot.md (chép từ ảnh, có dấu cô chấm).
// Nhãn nguồn trên từng câu (trường `src`):
//   "ph"  (mặc định) = câu GIỐNG HỆT PHIẾU, đáp án theo phiếu (cô ✓ / cô khoanh đỏ / cô sửa đỏ)
//   "sug" = câu của phiếu nhưng cô KHÔNG có dấu đáp án (Bit bỏ trống) → đáp án vault suy theo ngữ pháp
//   "own" = câu MỚI vault tự soạn, chỉ dùng đúng 3 cấu trúc WISH có trong 4 phiếu (không thêm ngữ pháp ngoài bài)
// `pid` = mã câu trên phiếu (A/B/C/D + phần + số) — tools/check-data.js đối chiếu với khoá chép từ raw.

const GEMS = {
  tinhtao:  { name: "Tỉnh Táo",  icon: "compass",   color: "#3fa7f5", why: "đọc kỹ dấu hiệu thời gian, chọn đúng cấu trúc" },
  canthan:  { name: "Cẩn Thận",  icon: "telescope", color: "#41d99b", why: "gõ đúng từng chữ: V2, V3, wishes, hadn't" },
  kiennhan: { name: "Kiên Nhẫn", icon: "clock",     color: "#f5c542", why: "viết trọn cả câu, không bỏ trống" },
  sangtao:  { name: "Sáng Tạo",  icon: "puzzle",    color: "#a58bff", why: "phân biệt would / could / quá khứ đúng nghĩa" },
  benchi:   { name: "Bền Chí",   icon: "flame",     color: "#ff9147", why: "vượt câu thử thách tổng hợp" }
};

// ---------- trợ giúp tạo đáp án chấp nhận ----------
const NT = [["didn't", "did not"], ["hadn't", "had not"], ["wouldn't", "would not"], ["couldn't", "could not"], ["weren't", "were not"], ["wasn't", "was not"], ["doesn't", "does not"], ["don't", "do not"]];
function expand(s) { const m = s.match(/\{([^{}]+)\}/); if (!m) return [s]; return m[1].split("|").flatMap(o => expand(s.replace(m[0], o))); }
function acc() { const out = []; [].slice.call(arguments).forEach(s => expand(s).forEach(e => { out.push(e); const alt = NT.reduce((t, p) => t.split(p[0]).join(p[1]), e); if (alt !== e) out.push(alt); })); return out.filter((x, i) => out.indexOf(x) === i); }

const PN = { A: "Phiếu W6 (15/10) «Wish about now or generally»", B: "Phiếu W6 «Wish about now & regrets about the past»", C: "Phiếu W7 (30/10) «Wish sentences»", D: "Phiếu W7 «Wish using would–could»" };
const ph = (code, loc) => "Giống hệt " + PN[code] + " · " + loc;
const NEW = "Câu mới (cùng cấu trúc phiếu)";

// ----- hàm dựng câu hỏi -----
const mc  = (q, o, c, why, ref, x) => Object.assign({ k: "mc",   g: "tinhtao",  max: 1, q, o, c, why, ref }, x || {});
const fw  = (q, accept, why, ref, x) => Object.assign({ k: "fill", g: "canthan",  max: 1, q, accept: [].concat(accept), why, ref }, x || {});   // điền 1 từ/cụm
const rw  = (q, accept, why, ref, x) => Object.assign({ k: "fill", g: "kiennhan", max: 1, q, accept: [].concat(accept), why, ref, hint: "Gõ cả câu (không cần dấu chấm cuối). Gạch nối/hoa-thường không quan trọng." }, x || {});

// ----- ghi nhớ 3 cấu trúc (dùng lại trong phần giải thích) -----
const R1 = "Ước về HIỆN TẠI / điều chung chung (sự thật bây giờ không như mong muốn) → wish + QUÁ KHỨ ĐƠN; be → were (was cũng được). Quá khứ đơn ở đây KHÔNG nói về quá khứ.";
const R2 = "Hối tiếc về QUÁ KHỨ (chuyện đã xảy ra) → wish + had + V3 / hadn't + V3.";
const R3 = "Muốn người/việc KHÁC thay đổi (thói quen gây khó chịu, việc đang diễn ra) → wish + would + V. Điều mình muốn làm được/có cơ hội → wish + could + V.";

// =====================================================================
// CHẶNG 1 — ĐÀI THIÊN VĂN: ƯỚC HIỆN TẠI (điền & chọn)
// =====================================================================
const W1 = [
  fw("I am very busy. I wish I (have) ___ more time with my daughter.", "had", "Bận (sự thật bây giờ) → ước hiện tại → quá khứ đơn: had. " + R1 + " Phiếu: cô ✓.", ph("A", "I.1"), { pid: "A-I-1" }),
  mc("I live in a small flat. I wish I ___ in a big house.", ["live", "lived", "had lived"], 1, "Hiện tại (đang sống ở căn hộ nhỏ) → wish + quá khứ đơn: lived. had lived chỉ hợp khi nói chuyện đã xảy ra rồi.", NEW, { src: "own" }),
  fw("I wish I (have) ___ a day off. I feel exhausted now.", "had", "'now' → hiện tại → had. Phiếu: cô ✓.", ph("A", "I.2"), { pid: "A-I-2" }),
  fw("It is cold today. I wish it (be) ___ warmer.", acc("{were|was}"), "be → were (hoặc was). Quá khứ đơn của be khi ước hiện tại.", NEW, { src: "own" }),
  fw("He wishes he (study) ___ Latin instead of Greek.", acc("studied", "could study"), "Ước hiện tại → studied (cô còn ghi 'could study' ✓: cả hai đều được). Trên phiếu Bit thử had studied rồi were studying rồi mới chọn studied — đúng là ước hiện tại nên không dùng had studied. " + R1, ph("A", "I.3"), { pid: "A-I-3" }),
  mc("She isn't tall. She wishes she ___ taller.", ["is", "were", "had been"], 1, "Ước hiện tại với be → were (was cũng được). Không dùng 'is' sau wish.", NEW, { src: "own" }),
  fw("I wish I (not / spend) ___ so much money. I cannot make ends meet every month.", acc("didn't spend"), "Ước 'không tiêu nhiều' mà đang thiếu tiền hàng tháng (chung chung) → didn't spend. Phiếu: cô ✓.", ph("A", "I.4"), { pid: "A-I-4" }),
  fw("We don't have a garden. We wish we (have) ___ a garden.", "had", "Không có vườn (bây giờ) → wish + had.", NEW, { src: "own" }),
  fw("My mom wishes the weather (be) ___ warm, so we could go swimming.", acc("{were|was}"), "be → were / was (Bit viết 'were' ✓).", ph("A", "I.5"), { pid: "A-I-5" }),
  mc("He doesn't know how to play the piano. He wishes he ___ how to play it.", ["knew", "knows", "had known"], 0, "Ước hiện tại: know → knew. Cô từng sửa Bit 'know → knew' ở phiếu W6 (câu Laura cook).", NEW, { src: "own" }),
  fw("I wish I (ask) ___ him how to get there.", acc("asked", "could ask"), "Phiếu này là 'wish about NOW or generally' → khoá của cô: asked (Bit viết 'had asked' bị gạch ✗). Mẹo: nhìn tên phiếu/dấu hiệu — câu này không có mốc quá khứ nên coi là ước hiện tại. (Vault suy: cô không viết khoá.)", ph("A", "I.6"), { pid: "A-I-6", src: "sug" }),
  fw("They live far from us. We wish they (live) ___ near us.", "lived", "Ước hiện tại → lived (quá khứ đơn).", NEW, { src: "own" }),
  fw("They wish they (not stay) ___ at home. It's a beautiful day.", acc("didn't stay"), "Ước hiện tại (ở nhà hôm nay, ngày đẹp) → didn't stay. Phiếu: cô ✓.", ph("A", "I.7"), { pid: "A-I-7" }),
  mc("It's Monday today. I wish it ___ Saturday.", ["is", "were", "will be"], 1, "Ước điều không thật hiện nay → were (was cũng được).", NEW, { src: "own" }),
  fw("I wish I (not / buy) ___ that book.", acc("didn't buy"), "Phiếu này là 'now or generally' nên cô nhận 'didn't buy' ✓ (nhưng nếu có 'yesterday/last week' thì phải dùng hadn't bought!).", ph("A", "I.8"), { pid: "A-I-8" }),
  fw("I have a lot of homework. I wish I (not / have) ___ so much homework.", acc("didn't have"), "Ước hiện tại: didn't have. Có thể viết cả didn't have to khi nói 'không phải làm'.", NEW, { src: "own" }),
  mc("Which sentence is about NOW (not about the past)?", ["I wish I had bought it.", "I wish I lived near the sea.", "I wish I hadn't said that."], 1, "lived near the sea = ước hiện tại. had bought / hadn't said = hối tiếc quá khứ (đã xảy ra rồi).", NEW, { src: "own", g: "sangtao" }),
  fw("Tom has a cold. He wishes he (be) ___ healthy.", acc("{were|was}"), "Ước hiện tại: be → were / was.", NEW, { src: "own" })
];

// =====================================================================
// CHẶNG 2 — TRẠM VIẾT LẠI: ƯỚC HIỆN TẠI
// =====================================================================
const W2 = [
  rw("Viết lại bằng WISH: He doesn't know more people.", acc("He wishes he knew more people."), "know → knew. Cô sửa Bit từ 'could know' thành 'knew' (phiếu: ✗). " + R1, ph("A", "II.1"), { pid: "A-II-1" }),
  mc("I don't have a bike. → I wish I ___ a bike.", ["had", "have", "would have"], 0, "Ước hiện tại → had. 'would have' không dùng cho chuyện của chính mình/trạng thái (xem Chặng 5).", NEW, { src: "own" }),
  rw("Viết lại bằng WISH: She lives in a big city (She doesn't like it).", acc("She wishes she didn't live in a big city."), "She → wishes (thêm -es); 'didn't' + động từ nguyên mẫu: live (không phải lives). Phiếu: cô sửa 'wish→wishes' và 'lives→live'.", ph("A", "II.2"), { pid: "A-II-2" }),
  rw("He is short. He wants to be taller. → He ...", acc("He wishes he {were|was} taller."), "be → were/was. Ngôi he → wishes.", NEW, { src: "own" }),
  rw("Viết lại bằng WISH: Tom has to work tomorrow (He likes to stay in bed).", acc("He wishes he didn't have to work tomorrow.", "He wishes he could stay in bed tomorrow."), "Đáp án gọn: didn't have to work. Bit viết 'could stay in bed tomorrow' — cô cho nửa điểm (−0,5). Vault suy khoá 'didn't have to' (cô không viết đáp án) và vẫn nhận câu của Bit.", ph("A", "II.3"), { pid: "A-II-3", src: "sug" }),
  mc("She has to wear a uniform. She wishes she ___ a uniform.", ["didn't have to wear", "doesn't have to wear", "hadn't to wear"], 0, "Ước hiện tại về nghĩa vụ → didn't have to + V.", NEW, { src: "own" }),
  rw("Viết lại bằng WISH: I don't get good marks.", acc("I wish I {got|could get} good marks."), "Cả 'got' và 'could get' đều được (Bit viết 'could get' ✓).", ph("A", "II.4"), { pid: "A-II-4" }),
  rw("We don't have a swimming pool. → We ...", acc("We wish we had a swimming pool."), "have → had. " + R1, NEW, { src: "own" }),
  rw("Viết lại bằng WISH: They don't live near their parents.", acc("They wish they lived near their parents."), "Ngôi they → wish (không -es). Bit từng viết 'didn't wish' rồi sửa lại — nhớ: chỉ đổi động từ SAU chủ ngữ phụ, 'wish' đứng một mình.", ph("A", "II.5"), { pid: "A-II-5" }),
  rw("She has no free time. → She ...", acc("She wishes she had {some |more |}free time."), "has → had. Ngôi she → wishes.", NEW, { src: "own" }),
  mc("My mother doesn't know how to drive. → My mother wishes she ___ how to drive.", ["knows", "knew", "know"], 1, "Ước hiện tại: know → knew.", NEW, { src: "own" }),
  rw("I live far from my school. (I want to live near it.) → I ...", acc("I wish I lived {near|close to} my school.", "I wish I lived closer to my school."), "live → lived (quá khứ đơn) khi ước hiện tại.", NEW, { src: "own" }),
  rw("Our classroom is very hot. → We ...", acc("We wish our classroom {were|was} cooler."), "Ước hiện tại với be → were/was.", NEW, { src: "own" }),
  mc("Which sentence is correct?", ["She wish she lived in Paris.", "She wishes she lives in Paris.", "She wishes she lived in Paris."], 2, "Ngôi she → wishes; vế sau → lived (quá khứ đơn). Bit từng viết 'Paul wish he played…' ở phiếu W6 — cô sửa thành 'wishes'.", NEW, { src: "own", g: "sangtao" }),
  rw("I don't know the answer. → I ...", acc("I wish I knew the answer."), "know → knew.", NEW, { src: "own" }),
  mc("I'm not good at maths. I wish I ___ better at maths.", ["am", "were", "would be"], 1, "Ước về bản thân hiện tại → were/was (không dùng 'would be').", NEW, { src: "own" })
];

// =====================================================================
// CHẶNG 3 — CỔNG HỐI TIẾC: ƯỚC QUÁ KHỨ (chọn & điền)
// =====================================================================
const W3 = [
  mc("He really likes that car, but he can't afford it. He wishes he ___ more money.", ["had had", "will have", "had"], 2, "Không đủ tiền bây giờ → ước hiện tại → had. Phiếu: Bit chọn C ✓. (Câu này giống hệt cả phiếu W6 và W7 câu 1.)", ph("B", "I.1 (cũng W7 I.1)"), { pid: "B-I-1" }),
  mc("She didn't call him. She wishes she ___ him.", ["called", "had called", "would call"], 1, "'didn't call' là chuyện đã qua → hối tiếc → had + V3. " + R2, NEW, { src: "own" }),
  mc("He lives far away from his family. He feels worried about them. He wishes he ___ with his parents.", ["lived", "had lived", "lives"], 0, "Anh ấy đang sống xa (hiện tại) → ước hiện tại → lived. Trên phiếu Bit chọn 'had lived' — cô khoanh đỏ A. Dấu hiệu: 'lives… feels' (hiện tại), không có mốc quá khứ.", ph("B", "I.2"), { pid: "B-I-2" }),
  mc("I'm sad because I don't live near my grandma. I wish I ___ near her.", ["lived", "had lived", "live"], 0, "'don't live' (hiện tại) → lived. Cùng bẫy với câu phiếu số 2.", NEW, { src: "own" }),
  mc("Lan never goes out with friends at the weekend. She has to look after her baby sister. She wishes she ___ look after her baby sister at the weekend.", ["had to", "didn't have to", "doesn't have to"], 1, "Ước hiện tại (never goes… has to) → didn't have to. Phiếu: Bit chọn B ✓.", ph("B", "I.3"), { pid: "B-I-3" }),
  mc("He lost his phone yesterday. He wishes he ___ it.", ["didn't lose", "hadn't lost", "doesn't lose"], 1, "'yesterday' = quá khứ → hadn't lost.", NEW, { src: "own" }),
  mc("I wish it ___ so much. The garden has turned into mud.", ["rained", "had rained", "hadn't rained"], 2, "Mưa đã làm vườn thành bùn (chuyện đã xảy ra) → muốn nó KHÔNG xảy ra → hadn't rained. Bit từng chọn 'had rained' rồi đổi sang C ✓ — nhớ xem phủ định hay khẳng định!", ph("B", "I.4 (cũng W7 I.4)"), { pid: "B-I-4" }),
  fw("I forgot my homework. I wish I (not / forget) ___ it.", acc("hadn't forgotten"), "Quá khứ → hadn't + V3. forget – forgot – forgotten (V3 có -ten).", NEW, { src: "own" }),
  mc("He rode his bike too fast, and he broke his leg. He wishes he ___ his bike so fast.", ["hadn't ridden", "didn't ride", "rode"], 0, "Chuyện đã xảy ra → hadn't + V3. ride – rode – RIDDEN. Phiếu: Bit chọn A ✓ (giống hệt cả phiếu W7 câu 5 và câu 10).", ph("B", "I.5 (cũng W7 I.5)"), { pid: "B-I-5" }),
  mc("She is at work now. She wishes she ___ at the beach now.", ["were", "had been", "would be"], 0, "'now' → ước hiện tại → were. Dấu hiệu 'now' mạnh hơn mọi thứ khác.", NEW, { src: "own" }),
  mc("I wish I ___ her that she had put on weight. She hates me now.", ["didn't tell", "hadn't told", "told"], 1, "'She hates me now' là hậu quả của việc ĐÃ nói → hối tiếc → hadn't told. Phiếu: Bit chọn B ✓.", ph("B", "I.6 (cũng W7 I.6)"), { pid: "B-I-6" }),
  fw("V3 (quá khứ phân từ): take – took – ___", "taken", "take – took – TAKEN. Bit từng viết 'had took' → cô sửa 'taken'. Sau had/hadn't phải dùng V3.", NEW, { src: "own", hint: "Gõ đúng chính tả một từ." }),
  mc("It's a beautiful day today, but Laura is busy in the office. She wishes she ___ outside in the fresh air.", ["is", "were", "has been"], 1, "'today… is busy' (hiện tại) → were. Trên phiếu Bit chọn 'has been' (C) — cô khoanh đỏ B. Sau wish không dùng hiện tại đơn/hiện tại hoàn thành.", ph("B", "I.7"), { pid: "B-I-7" }),
  fw("I overslept yesterday. I wish I (wake) ___ up earlier.", acc("had woken", "had waked"), "Quá khứ → had + V3: wake – woke – woken (Bit viết 'woken' đúng ở phiếu W7).", NEW, { src: "own" }),
  mc("It's raining heavily, and Tom is riding his bike to work. He wishes he ___ a car.", ["having", "had", "would have"], 1, "Ước hiện tại (đang đi xe đạp) → had. Phiếu W6: Bit chọn B ✓ — nhưng ở W7 câu giống hệt Bit lại chọn 'would have' ✗ (xem Chặng 5).", ph("B", "I.8 (cũng W7 I.8)"), { pid: "B-I-8" }),
  fw("He spent all his money. He wishes he (not / spend) ___ it all.", acc("hadn't spent"), "Quá khứ → hadn't spent (spend – spent – spent).", NEW, { src: "own" }),
  mc("Yesterday I ate too much cake and I feel sick. I wish I ___ so much cake yesterday.", ["didn't eat", "hadn't eaten", "haven't eaten"], 1, "'yesterday' → hadn't + V3: eat – ate – EATEN.", NEW, { src: "own" }),
  fw("They broke the window. They wish they (not / break) ___ it.", acc("hadn't broken"), "break – broke – BROKEN. hadn't broken.", NEW, { src: "own" })
];

// =====================================================================
// CHẶNG 4 — XƯỞNG SĂN LỖI: VIẾT LẠI QUÁ KHỨ + SỬA LỖI
// =====================================================================
const FIXQ = "Sửa lỗi: câu sau có 1 chỗ sai (nằm trong dấu [ ]). Gõ phần sửa lại.";
const W4 = [
  rw("Viết lại bằng WISH: I miss my best friend. I want to meet her now.", acc("I wish I {met|could meet} my best friend now."), "'now' → ước hiện tại → met (could meet cũng hợp lý). Phiếu: cô ✓ cho 'I wish I met my best friend now.'", ph("B", "II.1"), { pid: "B-II-1" }),
  fw(FIXQ + "\nMike wishes he [didn't stay] up late last night.", acc("hadn't stayed"), "'last night' = quá khứ → hadn't stayed (hadn't + V3). Phiếu: Bit ✓.", ph("B", "III.1"), { pid: "B-III-1", hint: "Gõ phần sửa thay cho 'didn't stay'." }),
  rw("Viết lại bằng WISH: I don't know his name. → I ...", acc("I wish I knew his name."), "know → knew.", NEW, { src: "own" }),
  rw("Viết lại bằng WISH: He wants to buy this sweater, but it is very expensive.", acc("He wishes the sweater {was|were} cheaper."), "Ước hiện tại → was/were cheaper. Phiếu: cô ✓ 'He wishes the sweater was cheaper.'", ph("B", "II.2"), { pid: "B-II-2" }),
  fw(FIXQ + "\nPaul [wish] he played the guitar very well.", acc("wishes"), "Chủ ngữ Paul (ngôi 3 số ít) → wishes. Trên phiếu Bit viết lại 'play' ✗; cô sửa đỏ 'wishes'. Câu này đúng ở chỗ khác (played = ước hiện tại).", ph("B", "III.2"), { pid: "B-III-2", hint: "Gõ từ đúng thay cho 'wish'." }),
  rw("Viết lại bằng WISH: I ate too much yesterday. → I ...", acc("I wish I hadn't eaten {so |too |that |}much {yesterday|}"), "'yesterday' → hadn't eaten (eat – ate – EATEN).", NEW, { src: "own" }),
  rw("Viết lại bằng WISH: She has lost her ring. She can't find it anywhere.", acc("She wishes she hadn't lost her ring."), "Đã mất nhẫn (xảy ra rồi) → hadn't lost. Phiếu: cô ✓.", ph("B", "II.3"), { pid: "B-II-3" }),
  fw(FIXQ + "\nJake wishes he [had] forgotten his key yesterday.", acc("hadn't"), "Quên chìa khoá thì chẳng ai ước 'giá mà đã quên' → phải là hadn't forgotten. Phiếu: Bit ✓.", ph("B", "III.3"), { pid: "B-III-3", hint: "Gõ từ thay cho 'had'." }),
  rw("Viết lại bằng WISH: She didn't come to my party. → I ...", acc("I wish she had come to my party."), "Quá khứ → had + V3 (come – came – COME).", NEW, { src: "own" }),
  rw("Viết lại bằng WISH: Laura doesn't know how to cook.", acc("Laura wishes she knew how to cook."), "Ước hiện tại: know → KNEW. Trên phiếu Bit viết 'know', cô sửa 'knew' (−0,5).", ph("B", "II.4"), { pid: "B-II-4" }),
  fw(FIXQ + "\nTom's teacher wishes Tom [hadn't slept] in class very often.", acc("didn't sleep"), "'very often' = thói quen chung (hiện tại) → wish + quá khứ đơn: didn't sleep. Bit viết 'doesn't sleep' ✗; cô sửa đỏ 'didn't'. Đừng đổi sang hiện tại đơn sau wish!", ph("B", "III.4"), { pid: "B-III-4", hint: "Gõ phần sửa thay cho 'hadn't slept'." }),
  fw(FIXQ + "\nHe wishes he [doesn't have] so much homework.", acc("didn't have"), "Sau wish không dùng hiện tại đơn → didn't have (ước hiện tại).", NEW, { src: "own", hint: "Gõ phần sửa thay cho 'doesn't have'." }),
  rw("Viết lại bằng WISH: I didn't take his advice, and I failed the driving test.", acc("I wish I had taken his advice."), "take – took – TAKEN. Bit viết 'had took' → cô sửa 'taken' (−0,5). Phiếu cô ghi ✗ 0.5.", ph("B", "II.5"), { pid: "B-II-5" }),
  rw("Viết lại bằng WISH: We lost the match yesterday. → We ...", acc("We wish we hadn't lost the match yesterday.", "We wish we hadn't lost the match.", "We wish we had won the match yesterday.", "We wish we had won the match."), "Quá khứ → hadn't lost hoặc had won (lose – lost – lost; win – won – won).", NEW, { src: "own" }),
  fw(FIXQ + "\nThey wish they [didn't buy] that house last year.", acc("hadn't bought"), "'last year' → hadn't bought (buy – bought – bought). Phiếu: Bit ✓.", ph("B", "III.5"), { pid: "B-III-5", hint: "Gõ phần sửa thay cho 'didn't buy'." }),
  rw("Viết lại bằng WISH: He spent a lot of money last week.", acc("He wishes he hadn't spent a lot of money last week."), "'last week' → hadn't spent. Phiếu: cô ✓.", ph("B", "II.6"), { pid: "B-II-6" }),
  fw(FIXQ + "\nAnna wishes she [bought] a new bike last week.", acc("had bought"), "'last week' = quá khứ → had + V3: had bought.", NEW, { src: "own", hint: "Gõ phần sửa thay cho 'bought'." }),
  rw("Viết lại bằng WISH: It was stormy yesterday. They cancelled the competition.", acc("They wish it hadn't been stormy.", "They wish it hadn't been stormy yesterday."), "be – was/were – BEEN: hadn't been. Phiếu: cô ✓ 'They wish it hadn't been stormy.'", ph("B", "II.7"), { pid: "B-II-7" })
];

// =====================================================================
// CHẶNG 5 — PHIẾU 30/10 (WISH SENTENCES): CHỌN ĐÁP ÁN
// =====================================================================
const W5 = [
  mc("My neighbor is very annoying. He likes playing the guitar at night. I wish he ___ doing that.", ["had stopped", "would stop", "stops"], 1, "Hàng xóm đang làm phiền (hành vi người khác muốn thay đổi) → wish + would + V: would stop. Phiếu: Bit ✓. " + R3, ph("C", "I.2"), { pid: "C-I-2", g: "sangtao" }),
  mc("My brother never closes the door. I wish he ___ the door.", ["closed", "would close", "had closed"], 1, "Thói quen của người khác gây khó chịu → would + V.", NEW, { src: "own", g: "sangtao" }),
  mc("Lan can't go out with friends at the weekend. She has to look after her baby sister. She wishes she ___ at the weekend.", ["can go out", "went out", "could go out"], 2, "Muốn có cơ hội/khả năng bây giờ → could + V: could go out. (Không dùng can sau wish.) Phiếu: Bit ✓.", ph("C", "I.3"), { pid: "C-I-3" }),
  mc("I can't ride a horse. I wish I ___ ride a horse.", ["can", "could", "would"], 1, "Ước có khả năng → could + V. 'would' dành cho hành vi của người/việc khác.", NEW, { src: "own" }),
  mc("It's a beautiful day today, but Laura is busy in the office. She wishes she ___ camping in the countryside.", ["could go", "could goes", "had gone"], 0, "Ước điều làm được bây giờ → could + V nguyên mẫu (không -es): could go. Phiếu: Bit ✓.", ph("C", "I.7"), { pid: "C-I-7" }),
  mc("It's raining. We can't have a picnic. We wish it ___ raining.", ["stops", "stopped", "would stop"], 2, "Việc đang diễn ra mà mình không điều khiển được, muốn nó dừng → would stop (giống phiếu: 'I wish it would stop raining').", NEW, { src: "own", g: "sangtao" }),
  mc("It's raining heavily, and Tom is riding his bike to work. He wishes he ___ a car.", ["having", "had", "would have"], 1, "Tom muốn CÓ xe — một trạng thái, không phải hành vi → quá khứ đơn: had. 'would have' sai vì would không dùng cho việc của chính mình/trạng thái 'có'. Trên phiếu W7 Bit chọn C 'would have' — cô khoanh đỏ B.", ph("C", "I.8"), { pid: "C-I-8" }),
  mc("He is poor. He wishes he ___ a lot of money.", ["would have", "had", "has"], 1, "Cùng bẫy câu phiếu số 8: 'có tiền' là trạng thái → had.", NEW, { src: "own" }),
  mc("Choose the correct sentence. He has an old laptop which is not working well.", ["He wishes he has a new laptop.", "He wishes he had an old laptop.", "He wishes he had a new laptop."], 2, "Muốn laptop MỚI (trái với laptop cũ) và dùng had (không dùng has). Phiếu: Bit ✓ (C).", ph("C", "I.9"), { pid: "C-I-9" }),
  mc("She doesn't have a bike. Which sentence is correct?", ["She wishes she has a bike.", "She wishes she had a bike.", "She wishes she would have a bike."], 1, "Ước hiện tại → had. Không dùng has hay would have.", NEW, { src: "own" }),
  mc("Choose the correct sentence. Yesterday, I rode the bike too fast, so I fell off and broke my leg.", ["If only I hadn't rode my bike too fast.", "If only I hadn't ridden my bike too fast.", "If only I had ridden my bike too fast."], 1, "If only = wish mạnh hơn. Quá khứ → hadn't + V3 (ridden, không phải rode) và phải PHỦ ĐỊNH vì ta không muốn chuyện đã xảy ra. Phiếu: Bit ✓ (B).", ph("C", "I.10"), { pid: "C-I-10" }),
  mc("Yesterday I forgot my book. Which sentence is correct?", ["If only I forgot my book.", "If only I hadn't forgotten my book.", "If only I didn't forget my book."], 1, "If only + hadn't + V3 (forget – forgot – FORGOTTEN).", NEW, { src: "own" }),
  mc("Which sentence is a COMPLAINT about someone's annoying habit?", ["I wish I could fly.", "I wish he would stop shouting.", "I wish I had a dog."], 1, "would + V = muốn người khác thôi/đổi thói quen gây phiền.", NEW, { src: "own", g: "sangtao" }),
  mc("He failed the exam. He wishes he ___ it.", ["passed", "had passed", "would pass"], 1, "Đã trượt (quá khứ) → hối tiếc → had passed.", NEW, { src: "own" }),
  mc("Which sentence is correct?", ["I wish I would be taller.", "I wish I were taller.", "I wish I am taller."], 1, "Ước về chính mình (chiều cao) → were/was. 'would be' chỉ dùng khi muốn việc/người khác thay đổi.", NEW, { src: "own", g: "sangtao" }),
  mc("She isn't here with us right now. We wish she ___ here.", ["were", "had been", "would be"], 0, "'right now' → ước hiện tại → were. (Đây là câu phiếu W7 II.8 mà Bit chưa kịp làm.)", NEW, { src: "own" }),
  mc("He drives too fast. I wish he ___ down.", ["slowed", "would slow", "had slowed"], 1, "Hành vi đang gây lo lắng của người khác → would slow.", NEW, { src: "own", g: "sangtao" }),
  mc("Which sentence shows REGRET about the past?", ["I wish I had a pet.", "I wish I hadn't shouted at my sister.", "I wish she would help me."], 1, "hadn't shouted = việc đã xảy ra, hối tiếc.", NEW, { src: "own", g: "sangtao" })
];

// =====================================================================
// CHẶNG 6 — PHIẾU 30/10: VIẾT LẠI CÂU (có 3 câu cuối Bit chưa làm kịp)
// =====================================================================
const W6 = [
  rw("Rewrite using \"wish\": I don't have enough time to relax these days.", acc("I wish I {could have|had} enough time to relax these days."), "Hiện tại → had (could have cũng được). Phiếu: cô ✓ 'I wish I could have enough time…'.", ph("C", "II.1"), { pid: "C-II-1" }),
  rw("I can't speak French. → I ...", acc("I wish I could speak French."), "Ước khả năng → could speak.", NEW, { src: "own" }),
  rw("Rewrite using \"wish\": I didn't prepare carefully for the final exam, so I made many mistakes.", acc("I wish I had prepared carefully for the {final |}exam."), "Quá khứ → had prepared. Phiếu: cô ✓.", ph("C", "II.2"), { pid: "C-II-2" }),
  rw("He didn't wake up on time. → He ...", acc("He wishes he had woken up on time."), "wake – woke – WOKEN. had woken.", NEW, { src: "own" }),
  rw("Rewrite using \"wish\": His brother keeps playing loud music at night.", acc("He wishes his brother {could|would} stop playing loud music at night."), "'keeps playing' = thói quen gây phiền → would stop (phiếu: cô ✓ với could stop). " + R3, ph("C", "II.3"), { pid: "C-II-3", g: "sangtao" }),
  rw("My little sister always takes my pens. → I ...", acc("I wish my little sister {wouldn't take|would stop taking} my pens."), "Hành vi lặp lại của người khác → wouldn't take / would stop taking.", NEW, { src: "own", g: "sangtao" }),
  rw("Rewrite using \"wish\": My grandparents don't live closer to us.", acc("I wish my grandparents lived closer to us.", "I wish my grandparents lived closer."), "Ước hiện tại → lived closer. Bit từng viết 'could lived farther' — cô sửa 'closer' (−0,5). Hai lỗi: 'could' + V2 không đi chung, và closer/farther bị đảo nghĩa.", ph("C", "II.4"), { pid: "C-II-4" }),
  rw("I didn't bring an umbrella, so I got wet. → I ...", acc("I wish I had brought an umbrella."), "bring – brought – BROUGHT. had brought.", NEW, { src: "own" }),
  rw("Rewrite using \"wish\": He didn't apply for the job when he saw the advertisement.", acc("He wishes he had applied for the job."), "Quá khứ → had applied. Phiếu: cô ✓.", ph("C", "II.5"), { pid: "C-II-5" }),
  rw("I don't have a brother. → I ...", acc("I wish I had a brother."), "Ước hiện tại → had.", NEW, { src: "own" }),
  rw("Rewrite using \"wish\": We can't travel abroad this year.", acc("We wish we could travel abroad this year."), "can't → ước khả năng → could travel (nguyên mẫu, không 'traveled'). Phiếu: cô ✓ — Bit tự sửa 'traveled' thành 'travel'.", ph("C", "II.6"), { pid: "C-II-6" }),
  rw("Rewrite using \"wish\": I didn't wake up early and missed the bus.", acc("I wish I had woken up early."), "Quá khứ → had woken (woken, không 'wokenup'). Phiếu: Bit viết 'had woken up early' nhưng cô ghi 0.5 — cẩn thận chính tả/chỗ gạch.", ph("C", "II.7"), { pid: "C-II-7" }),
  rw("She doesn't have any pets. → She ...", acc("She wishes she had a pet.", "She wishes she had some pets.", "She wishes she had pets."), "Ước hiện tại → had.", NEW, { src: "own" }),
  rw("Rewrite using \"wish\": She isn't here with us right now. → We ...", acc("We wish she {were|was} here with us right now.", "We wish she {were|was} here with us."), "Câu 8 phiếu W7 Bit chưa làm. 'right now' → were/was here. (Khoá vault suy.)", ph("C", "II.8 — Bit chưa làm"), { pid: "C-II-8", src: "sug" }),
  rw("Rewrite using \"wish\": She doesn't have any brothers or sisters. → She ...", acc("She wishes she had {some |}brothers or sisters.", "She wishes she had a brother or a sister.", "She wishes she had a brother or sister."), "Câu 9 phiếu W7 Bit chưa làm (bên lề cô ghi '?'). Ước hiện tại → She wishes she had some brothers or sisters. 'any' trong câu phủ định đổi thành 'some' khi khẳng định. (Khoá vault suy.)", ph("C", "II.9 — Bit chưa làm"), { pid: "C-II-9", src: "sug" }),
  rw("Rewrite using \"wish\": My sister borrowed my dress and stained it. → I ...", acc("I wish my sister hadn't borrowed my dress and stained it.", "I wish my sister hadn't borrowed my dress.", "I wish my sister hadn't stained my dress."), "Chuyện đã xảy ra → hadn't borrowed (and hadn't stained). Câu 10 phiếu W7 Bit chưa làm. (Khoá vault suy.)", ph("C", "II.10 — Bit chưa làm"), { pid: "C-II-10", src: "sug" })
];

// =====================================================================
// CHẶNG 7 — WOULD & COULD (phiếu 19/20 "Good job!")
// =====================================================================
const D = (n, q, a, why, x) => fw(q, a, why, ph("D", "I." + n), Object.assign({ pid: "D-I-" + n, g: "sangtao" }, x || {}));
const W7 = [
  D(1, "I wish you ___ (be) quiet. I am trying to listen to the radio.", acc("would be"), "Muốn người khác thôi làm ồn → would + V. Phiếu: cô ✓."),
  D(2, "I want to play tennis. I wish it ___ (stop) raining.", acc("would stop"), "Việc đang diễn ra, muốn nó dừng → would stop."),
  D(3, "I wish you ___ (hurry) up. We are going to be late.", acc("would hurry"), "Yêu cầu người khác làm khác đi → would hurry."),
  mc("My phone keeps ringing. I wish it ___ ringing.", ["would stop", "stopped", "will stop"], 0, "'keeps ringing' = việc gây khó chịu → would stop.", NEW, { src: "own", g: "sangtao" }),
  D(4, "I wish I ___ (speak) Spanish.", acc("could speak"), "Muốn có khả năng → could speak."),
  D(5, "We are so busy, but we wish we ___ (go) to the party tonight.", acc("could go"), "Muốn có cơ hội làm → could go."),
  D(6, "You are driving so fast. I wish you ___ (slow) down.", acc("would slow"), "Người khác đang lái nhanh → would slow."),
  mc("I can't dance. I wish I ___ dance well.", ["would", "could", "will"], 1, "Ước khả năng → could.", NEW, { src: "own" }),
  D(7, "Alice is so annoying. I wish she ___ (not ask) so many questions.", acc("wouldn't ask"), "Phủ định: wouldn't + V."),
  D(8, "Michael is always late for the meeting. We wish he ___ (be) more responsible.", acc("would be"), "'always late' = thói quen gây phiền → would be."),
  D(9, "Alice wishes she ___ (fly) to Europe next week.", acc("could fly"), "Muốn có cơ hội (next week) → could fly."),
  fw("She is shouting. I wish she (not shout) ___ so loudly.", acc("wouldn't shout"), "Hành vi người khác đang gây phiền → wouldn't shout.", NEW, { src: "own", g: "sangtao" }),
  D(10, "They wish they ___ (buy) a bigger house.", acc("could buy"), "Mong có khả năng/cơ hội → could buy."),
  D(11, "John wishes he ___ (stay) up late to finish the movie.", acc("could stay"), "Muốn được phép/có thể → could stay."),
  D(12, "I wish your sister ___ (not keep) asking to borrow money. It's very annoying and we've lent her a lot.", acc("wouldn't keep"), "'keep asking' + 'annoying' → wouldn't keep."),
  mc("Which is correct?", ["I wish I would have a big house.", "I wish I could have a big house.", "I wish I can have a big house."], 1, "Ước có điều làm được → could have. 'would have' / 'can' sai sau wish.", NEW, { src: "own", g: "sangtao" }),
  D(13, "Daniel wishes he ___ (meet) his idol at the concert.", acc("could meet"), "Muốn có cơ hội → could meet."),
  D(14, "My brother wishes he ___ (play) baseball better.", acc("could play"), "Muốn khả năng tốt hơn → could play."),
  D(15, "We wish we ___ (go) skiing next weekend.", acc("could go"), "Muốn có cơ hội → could go."),
  mc("Rain is spoiling our trip. We wish it ___.", ["wouldn't rain", "couldn't rain", "wouldn't raining"], 0, "Việc ngoài tầm kiểm soát gây phiền → wouldn't rain.", NEW, { src: "own", g: "sangtao" })
];

// =====================================================================
// CHẶNG 8 — WOULD & COULD: VIẾT CÂU (bài Tanya + câu mới)
// =====================================================================
const TQ = "Tanya là ca sĩ nổi tiếng. Viết câu bằng WISH. Tanya nói: ";
const W8 = [
  rw(TQ + "“People always ask me to sing at the parties.”", acc("I wish people wouldn't always ask me to sing at {the |}parties."), "Ví dụ in sẵn của phiếu: 'always' + gây phiền → wouldn't always ask. " + R3, ph("D", "II (ví dụ)"), { pid: "D-II-1", g: "sangtao" }),
  rw("My brother always leaves his socks on the floor. → I ...", acc("I wish my brother wouldn't leave his socks on the floor.", "I wish my brother would stop leaving his socks on the floor."), "'always' + hành vi người khác → wouldn't leave / would stop leaving.", NEW, { src: "own", g: "sangtao" }),
  rw(TQ + "“I have to dress well all the time.”", acc("I wish I didn't have to dress well all the time.", "I wish I wouldn't have to dress well all the time."), "Gọn và chuẩn: didn't have to. Trên phiếu Bit viết 'wouldn't have to' và cô vẫn ✓ nên game nhận cả hai.", ph("D", "II.2"), { pid: "D-II-2" }),
  rw("I can't play the guitar. → I ...", acc("I wish I could play the guitar."), "can't → could.", NEW, { src: "own" }),
  rw(TQ + "“Sometimes magazines write false things about me.”", acc("I wish magazines wouldn't write false things about me."), "Tanya KHÔNG thích → phủ định: wouldn't write. Bit viết 'would write' (nghĩa ngược) và cô vẫn ✓ — vault coi đáp án đúng nghĩa là 'wouldn't'. (Đang chờ Duyên xác nhận xem có phải cô sót.)", ph("D", "II.3"), { pid: "D-II-3", src: "sug", g: "sangtao" }),
  rw("Nam can't come to the party. → Nam ...", acc("Nam wishes he could come to the party."), "Ngôi Nam → wishes; can't → could.", NEW, { src: "own" }),
  rw(TQ + "“I don't have much time to see my friends.”", acc("I wish I could have time to see my friends.", "I wish I could have more time to see my friends.", "I wish I had more time to see my friends.", "I wish I had time to see my friends.", "I wish I had much time to see my friends."), "could have / had đều hợp lý. Nhớ 'to see' (không phải 'do see') và 'friends' số nhiều. Phiếu: cô ✓.", ph("D", "II.4"), { pid: "D-II-4" }),
  mc("Mum is always shouting at me. I wish she ___ shouting.", ["would stop", "could stop", "stopped"], 0, "'always shouting' = thói quen người khác → would stop.", NEW, { src: "own", g: "sangtao" }),
  rw(TQ + "“I can't go out by myself.”", acc("I wish I could go out by myself."), "can't → could go out. Phiếu: cô ✓.", ph("D", "II.5"), { pid: "D-II-5" }),
  fw("The bus is always late. I wish the bus ___ on time. (Gõ 2 từ)", acc("would come", "would be", "would arrive", "would get here", "would be here"), "'always late' = thói quen gây phiền → would + V (would come / be / arrive).", NEW, { src: "own", g: "sangtao" }),
  rw(TQ + "“Photographers follow me everywhere.”", acc("I wish photographers wouldn't follow me everywhere."), "Phiếu: cô ✓ — nhớ viết liền 'everywhere' (Bit viết 'every where', cô sửa).", ph("D", "II.6"), { pid: "D-II-6", g: "sangtao" }),
  mc("He can't fly. He wishes he ___ fly like a bird.", ["would", "could", "will"], 1, "Ước khả năng → could.", NEW, { src: "own" }),
  mc("\"I wish you would help me.\" Câu này có nghĩa gần nhất là:", ["Tôi muốn bạn thay đổi hành vi / giúp tôi", "Tôi hối tiếc về chuyện đã qua", "Tôi đang ước chuyện không có thật ở hiện tại"], 0, "wish + would = muốn người khác làm/đổi hành vi.", NEW, { src: "own", g: "sangtao" }),
  fw("Our teacher gives us too much homework. We wish she (not give) ___ us so much homework.", acc("wouldn't give"), "Muốn người khác đổi hành vi → wouldn't give.", NEW, { src: "own", g: "sangtao" }),
  mc("I wish I ___ my best friend more often. (I can't, she lives far away.)", ["could see", "would see", "had seen"], 0, "Muốn có cơ hội → could see.", NEW, { src: "own" }),
  fw("Mai wishes she (can) ___ speak English fluently.", acc("could"), "can → could sau wish.", NEW, { src: "own" }),
  rw("Tom plays the drums at night. It's annoying. → I ...", acc("I wish Tom wouldn't play the drums at night.", "I wish Tom would stop playing the drums at night."), "Hành vi người khác gây phiền → wouldn't play / would stop playing.", NEW, { src: "own", g: "sangtao" }),
  mc("Which sentence is natural?", ["I wish I would be a doctor.", "I wish I could be a doctor.", "I wish I will be a doctor."], 1, "Ước có khả năng/cơ hội làm bác sĩ → could be.", NEW, { src: "own" })
];

// =====================================================================
// CHẶNG 9 — BÃO SAO BĂNG: TỔNG HỢP THỬ THÁCH (cả 3 cấu trúc + lỗi Bit hay gặp)
// =====================================================================
const B = (x) => Object.assign({ src: "own", g: "benchi" }, x || {});
const W9 = [
  mc("Dấu hiệu 'yesterday / last week / when I was young' cho thấy nên dùng:", ["wish + quá khứ đơn", "wish + had + V3", "wish + would + V"], 1, R2, NEW, B()),
  mc("Dấu hiệu 'now / these days / sự thật chung chung' cho thấy nên dùng:", ["wish + quá khứ đơn", "wish + had + V3", "wish + would + V"], 0, R1, NEW, B()),
  mc("Dấu hiệu 'keeps doing / is always doing' (thói quen gây phiền của người khác) cho thấy nên dùng:", ["wish + quá khứ đơn", "wish + had + V3", "wish + would + V"], 2, R3, NEW, B()),
  mc("Choose the correct sentence.", ["I wish I didn't buy this phone yesterday.", "I wish I hadn't bought this phone yesterday.", "I wish I haven't bought this phone yesterday."], 1, "'yesterday' → hadn't + V3 (bought).", NEW, B()),
  rw("She doesn't speak English well. → She ...", acc("She wishes she {spoke|could speak} English well."), "Ước hiện tại → spoke (hoặc could speak).", NEW, B({ g: "kiennhan" })),
  fw("Sửa lỗi: Tom [wish] he had a dog. Gõ từ đúng thay cho 'wish'.", acc("wishes"), "Ngôi 3 số ít → wishes (lỗi của Bit ở phiếu W6: 'Paul wish').", NEW, B({ hint: "Gõ một từ." })),
  rw("My little brother keeps taking my toys. → I wish my little brother ...", acc("I wish my little brother would stop taking my toys.", "I wish my little brother wouldn't take my toys."), "'keeps taking' → would stop taking / wouldn't take.", NEW, B({ g: "sangtao" })),
  mc("Alex ___ he hadn't forgotten the key yesterday.", ["wish", "wishes", "wishing"], 1, "Alex (ngôi 3) → wishes.", NEW, B()),
  fw("V3 (quá khứ phân từ): wake – woke – ___", "woken", "wake – woke – WOKEN (Bit viết đúng ở phiếu W7).", NEW, B({ hint: "Gõ đúng chính tả một từ." })),
  fw("I'm afraid of dogs. I wish I ___ (not be) afraid of dogs.", acc("{weren't|wasn't}"), "Ước hiện tại với be phủ định → weren't/wasn't.", NEW, B()),
  mc("She doesn't have a sister. She wishes she ___ a sister.", ["would have", "had", "having"], 1, "Trạng thái 'có' → had. 'would have' sai.", NEW, B()),
  rw("We didn't go to the zoo yesterday. → We ...", acc("We wish we had gone to the zoo yesterday.", "We wish we had gone to the zoo."), "go – went – GONE. had gone.", NEW, B({ g: "kiennhan" })),
  mc("Tìm câu SAI:", ["I wish he would be quiet.", "I wish I would be taller.", "I wish it would stop raining."], 1, "Ước về chiều cao của chính mình → were taller, không dùng would be.", NEW, B()),
  fw("Sửa lỗi: Lan wishes she [doesn't have to] get up early. Gõ phần đúng.", acc("didn't have to"), "Sau wish không dùng hiện tại đơn → didn't have to.", NEW, B({ hint: "Gõ phần sửa thay cho 'doesn't have to'." })),
  rw("I told her my secret and she told everyone. → I ...", acc("I wish I hadn't told her my secret."), "Quá khứ → hadn't told.", NEW, B({ g: "kiennhan" })),
  mc("It's raining now. Which sentence means: \"Ước gì mưa tạnh\"?", ["I wish it stops raining.", "I wish it would stop raining.", "I wish it would stopped raining."], 1, "wish + would + V nguyên mẫu.", NEW, B({ g: "sangtao" })),
  fw("They can't come to the party. They wish they ___ come to the party.", acc("could"), "can't → could.", NEW, B()),
  rw("Mai failed the exam because she didn't revise. → Mai ...", acc("Mai wishes she had revised for the exam.", "Mai wishes she had studied for the exam.", "Mai wishes she had revised.", "Mai wishes she had studied."), "Quá khứ → had revised / had studied.", NEW, B({ g: "kiennhan" })),
  mc("If only I ___ my homework last night! (I didn't do it.)", ["did", "had done", "would do"], 1, "If only + had + V3 (do – did – DONE).", NEW, B()),
  fw("The phone is ringing and ringing. I wish it ___ (stop). (Gõ 2 từ)", acc("would stop"), "Việc đang diễn ra gây phiền → would stop.", NEW, B({ g: "sangtao" }))
];

// =====================================================================
// CÁC CHẶNG
// =====================================================================
const part = (name, items) => ({ name, items });
const CHANGS = [
  { id: "w1", name: "Chặng 1 — Đài Thiên Văn: ước hiện tại", short: "Ước hiện tại (điền)", date: "Phiếu W6 15/10 · 8 câu giống hệt + 10 câu mới", color: "#3fa7f5", icon: "telescope",
    blurb: "Wish + quá khứ đơn (were/had/didn't…) khi ước điều KHÔNG đúng ở hiện tại. Xen 8 câu giống hệt phiếu 9,5/13 và 10 câu mới.", parts: [part("Điền & chọn: wish hiện tại", W1)] },
  { id: "w2", name: "Chặng 2 — Trạm Viết Lại: ước hiện tại", short: "Ước hiện tại (viết)", date: "Phiếu W6 15/10 · II (5 câu) + 11 câu mới", color: "#41d99b", icon: "planet",
    blurb: "Viết lại cả câu bằng wish. Chú ý wishes (ngôi 3), didn't + động từ nguyên mẫu, know → knew.", parts: [part("Viết lại câu bằng WISH", W2)] },
  { id: "w3", name: "Chặng 3 — Cổng Hối Tiếc: ước quá khứ", short: "Hối tiếc (chọn/điền)", date: "Phiếu W6 «now & regrets» I (8 câu) + 10 câu mới", color: "#ff9147", icon: "rocket",
    blurb: "Wish + had/hadn't + V3 cho chuyện đã xảy ra. Phân biệt với ước hiện tại ('now', 'lives'), luyện V3: taken, ridden, woken…", parts: [part("Chọn & điền: hiện tại hay quá khứ?", W3)] },
  { id: "w4", name: "Chặng 4 — Xưởng Săn Lỗi: viết lại & sửa lỗi", short: "Viết lại + sửa lỗi", date: "Phiếu W6 «now & regrets» II + III (12 câu) + 6 câu mới", color: "#a58bff", icon: "puzzle",
    blurb: "Viết lại 7 câu và sửa 5 lỗi đúng như phiếu cô chấm 15/20, xen 6 câu mới cùng bẫy: wishes, hadn't + V3, didn't sleep.", parts: [part("Viết lại & sửa lỗi", W4)] },
  { id: "w5", name: "Chặng 5 — Phiếu 30/10: chọn đáp án", short: "Phiếu 30/10 (chọn)", date: "Phiếu W7 «Wish sentences» I (6 câu mới của phiếu) + 12 câu mới", color: "#ffc940", icon: "galaxy",
    blurb: "Chọn đúng giữa had / would / could / had + V3 / If only. 4 câu phiếu còn lại trùng W6 nên đã ở Chặng 3. Có bẫy 'would have' Bit từng chọn.", parts: [part("Chọn đáp án: 3 cấu trúc + If only", W5)] },
  { id: "w6", name: "Chặng 6 — Phiếu 30/10: viết lại câu", short: "Phiếu 30/10 (viết)", date: "Phiếu W7 II (10 câu, gồm 3 câu cuối chưa làm) + 6 câu mới", color: "#ff5a5f", icon: "star",
    blurb: "10 câu viết lại của phiếu 15/20 — kể cả 3 câu cuối Bit chưa kịp làm — xen 6 câu mới. Đáp án có nhãn 'vault suy' khi cô chưa có dấu.", parts: [part("Viết lại câu bằng WISH (phiếu 30/10)", W6)] },
  { id: "w7", name: "Chặng 7 — Would & Could (phiếu 19/20)", short: "Would / Could", date: "Phiếu W7 «would–could» I (15 câu) + 5 câu mới", color: "#3fa7f5", icon: "orb",
    blurb: "15 câu gõ lại đúng phiếu 'Good job!' + 5 câu mới. Would = người/việc khác gây phiền; could = khả năng/cơ hội mình muốn.", parts: [part("Điền would / could + động từ", W7)] },
  { id: "w8", name: "Chặng 8 — Would & Could: viết câu (Tanya)", short: "Would/Could (viết)", date: "Phiếu W7 «would–could» II (6 ý Tanya) + 12 câu mới", color: "#41d99b", icon: "compass",
    blurb: "Viết câu theo lời ca sĩ Tanya như phiếu, xen 12 câu mới: thói quen gây phiền → wouldn't, khả năng → could.", parts: [part("Viết câu would/could", W8)] },
  { id: "w9", name: "Chặng 9 — Bão Sao Băng: tổng hợp thử thách", short: "Tổng hợp", date: "20 câu mới trộn cả 3 cấu trúc + các bẫy Bit hay gặp", color: "#ff9147", icon: "trophy",
    blurb: "Chặng cuối: nhận diện dấu hiệu thời gian, phân loại 3 cấu trúc, sửa lỗi, V3, If only. Toàn câu mới, level cao nhất.", parts: [part("Tổng hợp", W9)] }
];
// làm phẳng: items có n, id; sections = [tên, từ, đến)
CHANGS.forEach(ch => { ch.items = []; ch.sections = []; ch.parts.forEach(p => { const a = ch.items.length; p.items.forEach(it => ch.items.push(it)); ch.sections.push([p.name, a, ch.items.length]); }); ch.items.forEach((it, i) => { it.n = i + 1; it.id = ch.id + "-" + (i + 1); }); });
