---
name: game-hoa-bai-hoc
description: Game hoá bài học — dựng bộ ôn tập tương tác (game trình duyệt + file import Blooket/Gimkit) khi có một bài kiểm tra/thi sắp tới và khối lượng kiến thức cần ôn lớn. Dùng cho BẤT KỲ chủ đề gom nhóm nào trong vault (Bit, Bool, hoặc chủ đề mới sau này) — không gắn riêng một chủ đề. Kích hoạt khi Duyên báo dạng "ngày mai/tuần này con có kiểm tra/thi X, cần ôn Y", hoặc khi phát hiện qua ingest rằng sắp có một mốc kiểm tra gấp.
---

# Skill: Game hoá bài học (ôn thi gấp trước kiểm tra)

Ra đời từ 2 tình huống thực tế gần như y hệt nhau: Bit — Kiểm Tra Tiến Độ Số 1 môn Up English
(12/9/2026, xem [wiki/log.md](../../wiki/log.md) mục `[2026-09-12] production`) và Bool — Progress
Check Unit 2 (21/9/2026, xem mục `[2026-09-21] ingest`). Lần đầu phải tự mò cách làm (và mất trắng
script vì để quên trong scratchpad); lần sau không có quy trình để theo nên chỉ dừng ở dựng trang
wiki, không lặp lại được phần game/Blooket. Skill này đóng gói lại để lần sau không phải làm lại từ
đầu, cho bất kỳ chủ đề gom nhóm nào (xem quy ước "chủ đề gom nhóm" ở
[CLAUDE.md](../../CLAUDE.md) gốc).

## Khi nào chạy

- Duyên báo có kiểm tra/thi sắp tới cho Bit, Bool, hoặc chủ đề tương lai, kèm cảm giác "khối lượng
  ôn lớn" / "không biết ôn gì trước".
- Tự phát hiện qua ingest tài liệu học rằng sắp có một mốc kiểm tra (đề, phiếu, lời dặn của giáo
  viên nhắc ngày thi) — chủ động đề xuất chạy skill này thay vì chỉ dựng trang tổng hợp lý thuyết.

## Các bước thực hiện

### 1. Xác định phạm vi thi (bắt buộc — luôn xác nhận mới mỗi lần)

Hỏi Duyên nếu chưa rõ: kiểm tra gì, môn/chủ đề gì, ngày nào, phạm vi bao nhiêu buổi/chương. Đây là
thông tin **đổi mỗi lần chạy skill** (lần trước Up English, lần này có thể Toán/Văn/môn khác) —
khác hẳn hồ sơ cá tính ở bước 2 (ổn định, hỏi 1 lần dùng lại mãi). Không suy luận môn/phạm vi từ
lần chạy trước, luôn xác nhận lại. Ưu tiên thời gian còn lại — nếu chỉ còn vài giờ, chọn chiến lược
"ít mà trúng" thay vì cố phủ 100% nội dung.

**Mặc định phủ đủ những gì đã dạy thật, không chỉ phần "chắc chắn thi"** (đúc kết 27/9, xem
`feedback_learning_beyond_test` trong bộ nhớ): khi có nguồn xác nhận một mục đã được dạy trong
tuần/chương (ví dụ bảng "Nội dung kiến thức tuần" của trường) nhưng chưa chắc nằm trong đề kiểm
tra, đừng tự loại mục đó ra vì "sợ ôn thừa" — hỏi Duyên, và mặc định nghiêng về đưa vào nếu không
chắc, vì mục tiêu là nắm vững kiến thức chứ không chỉ tối ưu điểm 1 bài thi cụ thể. Nếu một mục
từng bị loại ở lần chạy trước vì lý do này, lần sau có nguồn mới xác nhận đã dạy thì nên chủ động
hỏi lại xem có muốn bổ sung không, thay vì mặc định giữ nguyên quyết định cũ.

### 2. Thu thập hồ sơ cá nhân hoá (bền vững — hỏi 1 lần, tái dùng cho mọi game sau của cùng bé)

Khác với bước 1 (đổi mỗi lần), đây là **hồ sơ cá tính ổn định** của người sẽ chơi — không đổi theo
môn học, nên chỉ cần hỏi/xác nhận một lần rồi dùng lại cho mọi game sau, kể cả khi môn học đổi.
Mục tiêu: game không nên có giao diện chung chung — cá nhân hoá đúng gu của người sẽ chơi làm tăng
động lực rõ rệt (đã kiểm chứng: chủ đề vũ trụ/khoa học cho Bit, "chị đại hồng-tím" cho Bool). Từng
mục điền hoặc bỏ qua, không bắt buộc. **Kiểm tra vault trước khi hỏi Duyên** — trang hồ sơ có sẵn
của chủ đề đó có thể đã trả lời phần lớn các mục dưới đây; chỉ hỏi Duyên phần còn thiếu, đừng hỏi
lại cái đã biết. Với Bit: trang chính thức là
[[bit-ho-so-ca-nhan-hoa]] (màu yêu thích, cá tính "cool boy", kho theme/nhân vật: Dragon Ball,
Ninjago/Lloyd, Pokémon, vũ trụ, Robotic — **dùng linh động, đổi theme giữa các game**, không lặp
mãi 1 theme); bổ sung thêm bối cảnh chung ở mục 1 [[bit-ke-hoach-thi-lop-6-clc]] (tính cách/sở
thích/sức khoẻ nền).

**Nếu người chơi có màu/gu thẩm mỹ nhưng chưa có file kit thiết kế riêng trong `production/`**
(người mới lần đầu, hoặc đã có sản phẩm đẹp nhưng chưa đúc — xem bài học 30/9 ở mục "phát sáng" bước
6 dưới đây): chạy skill [`dung-bo-thiet-ke-game`](../dung-bo-thiet-ke-game/SKILL.md) để đúc ngay,
đừng đợi tới khi phát hiện thiếu.

1. **Đối tượng & lứa tuổi** — tên/biệt danh muốn hiện trong game, tuổi/lớp, đã quen "chơi để học"
   kiểu nào chưa (Blooket/Kahoot ở trường, game điện tử tại nhà...). Ảnh hưởng: độ phức tạp giao
   diện, cỡ chữ, độ dài mỗi lượt chơi.
2. **Cá tính & động lực học** — trầm tĩnh hay năng động, thích cạnh tranh/thành tích hay thích
   khám phá/thư giãn, phản ứng tốt với áp lực/mục tiêu ở mức nào (nhẹ/vừa/cao). Ảnh hưởng: cách
   thiết kế thưởng-phạt, có đếm ngược/đồng hồ không, tông giọng thông báo (hài hước, nghiêm túc,
   cổ vũ nhẹ nhàng).
3. **Sở thích & thế giới yêu thích** — đam mê/hobby thật (khoa học, thể thao, vẽ, con vật...), có
   đang mê nhân vật/phim/game/idol nào không. Ảnh hưởng: chủ đề hình ảnh xuyên suốt, nhân vật dẫn
   dắt (mascot), cách đặt tên các trạm/phòng/màn chơi.
4. **Màu sắc & gu thẩm mỹ** — màu chủ đạo yêu thích, màu/phong cách không thích, thiên hướng
   sáng/rực rỡ hay tối/huyền bí. Ảnh hưởng: bảng màu, nền sáng hay tối.
5. **Bối cảnh chơi** — chỉ Bit/Bool chơi một mình, hay có thể chia sẻ cho bạn bè/anh chị em cùng
   chơi chung 1 link. Ảnh hưởng: có nên gắn tên riêng/thông tin cá nhân vào nội dung trang không
   (nếu có thể chia sẻ rộng, tránh chèn thông tin định danh không cần thiết).

Nếu Duyên bỏ qua toàn bộ mục này: dùng mặc định trung tính (bảng màu dịu mắt, tông giọng thân
thiện vừa phải, không mascot riêng) — không dừng lại chờ trả lời, cứ tiếp tục quy trình.

Sau khi có hồ sơ (dù đầy đủ hay một phần), **lưu bổ sung vào đúng trang hồ sơ có sẵn của chủ đề đó**
(không tạo trang mới trùng lặp) để dùng lại cho các game sau — kể cả game của môn học khác, hồ sơ
này vẫn tái dùng được nguyên vẹn vì nó không gắn với môn học nào cả.

### 2b. Giới hạn kỹ thuật khi đọc nguồn — biết trước để khỏi mất công thử lại

- **Read tool không trích xuất text được PDF > 100MB** (báo lỗi "exceeds maximum allowed size"),
  bất kể chọn `pages` range nào — giới hạn tính trên toàn file, không phải trên số trang trích. Ví
  dụ thực tế: Cambridge Stage 2 Learner's Book (240MB) không đọc được, nhưng Workbook cùng bộ
  (43MB) đọc bình thường. Nếu 1 file quan trọng bị chặn vì size, đừng thử lại nhiều lần — tìm nội
  dung tương đương ở file khác nhỏ hơn (worksheet, Workbook) hoặc báo Duyên biết giới hạn này thay
  vì im lặng bỏ qua.
- **Ảnh chụp phiếu (.jpg/.png) đọc trực tiếp bằng Read tool đáng tin hơn nhiều so với OCR tự động**
  (`read_file_content` của Google Drive cho file Doc/PDF scan) — không có lỗi nhận dạng ký tự. Khi
  Duyên gửi ảnh chụp phiếu đã làm/đã chấm, ưu tiên đọc thẳng ảnh thay vì tìm bản OCR.

### 3. Đọc lại nguồn thô đã có — không tự bịa đáp án

Đọc toàn bộ tài liệu liên quan đã snapshot trong `raw/<chủ-đề>/` (phiếu lý thuyết, phiếu thực
hành, đáp án chính thức). **Chỉ dùng câu hỏi/đáp án có nguồn thật** (từ đáp án của giáo viên/trung
tâm). Khi cần bổ sung câu hỏi mới để đủ số lượng cho một đề, được phép tự soạn nếu đó là kiến thức
ngữ pháp/khái niệm chuẩn, phổ thông, rủi ro sai gần như bằng 0 (nêu rõ trong log đây là câu tự
soạn, khác với câu lấy nguyên từ đáp án gốc).

### 4. Soi "Lưu ý" / "Phân biệt" của giáo viên → dựng đề "Mảng Hay Nhầm"

Đọc kỹ các đoạn giáo viên tự đánh dấu là lưu ý, phân biệt, cấu trúc đặc biệt, ghi chú riêng trong
phiếu lý thuyết — đây là tín hiệu trực tiếp về chỗ học sinh hay sai, đáng tin hơn nhiều so với tự
đoán. Dựng riêng một đề tổng hợp các điểm này (xem ví dụ 7 điểm hay nhầm của Bit trong
[wiki/cong-viec/bit-up-english-tien-do.md](../../wiki/cong-viec/bit-up-english-tien-do.md)).

### 5. Chia thành nhiều đề cố định, không random

Chia ngân hàng câu hỏi thành các đề cố định 10-15 câu/đề (không để hệ thống tự random rút từ một
ngân hàng lớn) — đề cố định giúp ôn có trọng tâm, dễ đối chiếu lại phiếu gốc khi sai, và làm được
lại y hệt nếu cần ôn thêm lần hai. Nếu còn thời gian, dựng thêm 2-3 đề "Tổng hợp" trộn có kiểm soát
từ nhiều mảng (không random ngẫu nhiên — chọn thủ công hoặc chia đều theo thuật toán interleave để
đảm bảo phủ đều các mảng) để mô phỏng đúng cấu trúc bài kiểm tra thật.

### 6. Dựng game tương tác (Artifact) — MỘT link sống, mở rộng dần theo thời gian

Publish một Artifact HTML chơi được ngay trên trình duyệt, không cần đăng nhập. Yêu cầu tối thiểu —
**áp dụng cho MỌI game dựng qua skill này, không riêng Tiếng Anh/Bit**
(Bài điền đoạn văn, từ 29/12: **mọi chỗ trống in trong đoạn đều phải có ô điền**, không điền sẵn đáp án hay bỏ số — Duyên đã
báo game Up Day 1–14 nhảy số 3, 5. Verify: đoạn kiểm `ctx` cuối `production/bit-english-day1-14/tools/check-data.js`.) (đúc kết 22/9 sau khi bổ
sung cho Trạm Kiểm Soát Anh Ngữ, xem `wiki/log.md` mục cùng ngày):
- Mỗi câu trả lời xong hiện ngay lý do đúng/sai, kèm dòng tham chiếu buổi/phiếu gốc cần mở ra đối
  chiếu (không chỉ nói đúng/sai suông).
- Đề cố định theo bước 5, không random toàn bộ.
- Cuối mỗi đề có màn hình tổng kết; nếu làm hết nhiều đề, có báo cáo tổng hợp các câu sai để ôn lại
  đúng chỗ hổng.
- **Lưu lịch sử mọi lần chơi mỗi đề** (mảng `history: [{ts, correct, total}, ...]` trong
  `localStorage`, KHÔNG ghi đè khi bấm "Làm lại") — hiện "Lần 1: x/y, Lần 2: x/y..." trên thẻ đề và
  màn kết quả. Ai chơi trên máy nào thấy lịch sử của máy đó — không cần tài khoản, tự nhiên riêng
  tư khi nhiều trẻ dùng chung 1 link (bạn bè, anh chị em).
- **Nút "📋 Sao chép kết quả"** ở cả màn kết quả từng đề lẫn báo cáo tổng kết cuối
  (`navigator.clipboard.writeText`, kèm fallback `document.execCommand('copy')` cho trình duyệt
  cũ) — xuất điểm + lịch sử + danh sách câu sai kèm giải thích thành văn bản thuần, để dán thẳng
  vào chat làm đầu vào cho lần dựng game tiếp theo/đánh giá mạnh-yếu. Đây là cách chính để đưa dữ
  liệu chơi ra khỏi trình duyệt — ưu tiên trước khi nghĩ tới `db` (xem bước 9).
- Cấu trúc data (mảng `SUBJECTS`, mỗi phần tử là 1 trạm/chủ đề, mỗi trạm có nhiều `des` là các đề)
  tách riêng khỏi phần khung trang/CSS/logic chơi — để lần sau chỉ cần chèn thêm subject/đề mới vào
  đúng mảng đó, không phải viết lại toàn bộ trang.
- **Câu tự điền kết quả & câu tự luận** (bắt buộc từ 30/9/2026, sau khi Duyên yêu cầu đề Tỉ số % của
  Bit "có cả phần tự điền kết quả, và phần tự luận cần viết, diễn giải từng bước" — engine trước đó
  chỉ có trắc nghiệm 4 lựa chọn `mk()`, không đủ cho 2 dạng này): dùng khung engine **v5 trở lên**
  (`raw/bit/2026-09-30-tram-vu-tru-engine-skeleton-v5.html`, SUPERSEDES v4 — vẫn tương thích ngược,
  chỉ cộng thêm khả năng), có sẵn 2 helper mới bên cạnh `mk()`:
  - `mkFill(prompt, answer, accept, tip)` — 1 ô nhập + nút "Kiểm tra", so khớp với mảng `accept` (đã
    chuẩn hoá bỏ khoảng trắng/hoa-thường). Liệt kê đủ biến thể cách gõ hợp lệ trong `accept` (có/
    không đơn vị, có/không khoảng trắng quanh dấu %) — đây là so chuỗi, không parse số học.
  - `mkEssay(prompt, checklist, steps, answer, tip)` — không có cách chấm tự động cho bài trình bày
    tự do, nên hiện: ô textarea để viết (không ép buộc) → nút "Xem đáp án mẫu từng bước" → đáp số +
    các bước giải mẫu + checklist 2-3 tiêu chí (mô phỏng đúng cách 1 gia sư chấm: đúng đại lượng/
    phương pháp → đúng phép tính → đúng đáp số/đơn vị) → học sinh tự đối chiếu rồi tự bấm "Em làm
    đúng"/"Em cần xem lại". Đây là cách chấm thực tế nhất có thể làm được trong 1 trang tĩnh.
  - **Verify sau khi publish**: không chỉ tin đã "thêm đúng 2 loại câu hỏi" — mở thử game, gõ 1 câu
    tự điền cả đúng lẫn sai (kiểm tra viền input đổi màu xanh/đỏ đúng), và bấm thử 1 câu tự luận
    (bấm "Xem đáp án mẫu" rồi cả 2 nút tự chấm) để chắc chắn UI hiển thị và điểm số ghi nhận đúng —
    đây là lần đầu 2 loại UI này tồn tại nên dễ có lỗi hiển thị/JS mà chỉ đọc code không bắt được.
  - **Quy tắc bắt buộc — không bao giờ để nút "Câu tiếp" kẹt khoá (chốt 8/10/2026, sau vụ "Ngân Hàng
    Vũ Trụ" Duyên báo "không có Next")**: (a) với `mkEssay`, nút Next phải sáng ngay khi học sinh bấm
    "Xem đáp án mẫu" (bước tự chấm là tuỳ chọn; bỏ qua = tính "cần xem lại"), vì bước tự chấm nằm
    cuối đáp án dài nên dễ bị bỏ sót; (b) trong `renderQuestion`, câu đã có kết quả (`st.answers.length
    > idx`, do thoát giữa chừng rồi mở lại) phải mở khoá Next + khoá ô trả lời — nếu không các hàm
    `answerMC/Fill/Essay` thoát sớm ở guard và học sinh kẹt vĩnh viễn. Cả hai đã vá ở
    `production/bit-ngan-hang-vu-tru-ti-so-phan-tram.html`; skeleton v5 (raw, chỉ đọc) vẫn còn lỗi nên
    game mới dựng từ nó phải áp lại. **Verify**: chạy headless Chrome, thử (1) essay → xem đáp án → Next
    sáng, (2) set `state.units[id].answers=[true]` rồi `renderQuestion()` → Next sáng.
  - Nếu 1 subject/chủ đề có nguồn không kèm lời giải chi tiết từng bước (chỉ có đáp số, như sách bài
    tập MathSpace) — được phép **tự viết lại các bước** miễn đáp số cuối khớp đáp án chính thức, nêu
    rõ đây là "AI viết lại các bước" trong `ref`/ghi chú, không phải bịa thêm cả đáp số.
- **Bài thi có phần viết tay (luận, tự luận, đọc hiểu viết) → dùng khung "Phòng Thi"** (từ 15/10/2026,
  `production/bit-dgs-phong-thi/`): đồng hồ theo phút thật, Bit viết giấy (nút In đề tải file có ô dòng
  kẻ), câu viết chấm bằng `keyPoints` + `checklist` bắt buộc tick đủ → ba mẹ duyệt. Quy ước dữ liệu:
  `tools/SCHEMA.md`; thêm đề cho môn có sẵn bằng file riêng `D.<môn>_extra` (không sửa data cũ); verify
  bằng `tools/real-test.js` (headless, chạy trọn luồng mọi đề). **Thêm phần mới vào game đang dùng thì
  làm module/file riêng, không sửa logic cũ** (Duyên chốt 15/10: phần mới là "cửa level cao hơn").
- **Tự luận có barem từng bước + commit điểm + lịch sử lượt + huy hiệu (Châu Ngọc)** (từ 28/10/2026, game MathSpace CĐ3 của Bit, `production/bit-mathspace-cd3/`): mẫu để copy khi Duyên muốn tự luận chấm được. Cốt lõi: mỗi bước lời giải có điểm riêng (cộng = điểm bài), học sinh tick bước đúng → điểm tự tính → ô điểm sửa được + «Nhập lại điểm» sau khi cô chấm; mỗi chặng có `cur` (lượt đang làm) và `hist` (lượt đã chốt, không ghi đè); Next không bao giờ khoá. Câu điền đáp án có đơn vị: **sai đơn vị = sai**. Nguồn đáp án phải gắn nhãn (`src: MathX|AI`). Verify bằng `tools/real-test.js` (headless, mọi loại câu, mọi chặng). Quy trình ingest cho dòng MathSpace: skill `mathspace-ingest-buoi`.
- **Game ôn Tiếng Anh dạng trắc nghiệm + gõ từ + bài đọc (Up English, từ 29/10/2026)** — mẫu để copy: `production/bit-english-day16/` ("Đạo Tràng Ninja"; khung từ game MathSpace CĐ3, bỏ tự luận). Có sẵn: trường `ctx` (bài đọc hiện trong khung cuộn trên câu hỏi, không lặp câu hỏi), `svg` (hình vẽ lại), `fill` với mảng `accept` (so khớp bỏ hoa-thường, khoảng trắng, dấu chấm cuối, nháy cong → thẳng), `src: own|mix` (nhãn "vault tự soạn" / "đáp án sách + phương án sai vault soạn"), Châu Ngọc chỉ khi **trả lời đúng**, chốt lượt chấm trên TOÀN BỘ câu của chặng. **Quy tắc bắt buộc — đối chiếu dữ liệu với khoá chính thức bằng máy** (lý do: dữ liệu 190+ câu chép tay, một chữ lệch là dạy sai; 29/10 làm lần đầu): viết `tools/check-data.js` nhúng sẵn khoá của cô (chuỗi chữ cái / mảng) và so từng câu với `c` của game + so câu cloze với câu ví dụ gốc trong raw; chỉ publish khi báo "khớp 100%". **Verify**: `node tools/check-data.js` rồi `node tools/real-test.js` (headless Chrome: mọi câu đúng/sai, gõ HOA + dấu chấm, Next không khoá, ngọc = số câu đúng, lịch sử không ghi đè, reload).
- **Mẫu 2 chặng "ôn lại giống hệt → đề mới biến hoá" (Duyên chốt 1/11/2026, dùng cho mọi con; quy trình trọn gói cho Bool ở skill [`bool-ingest-tuan`](../bool-ingest-tuan/SKILL.md))**: Chặng 1 = gõ lại đúng các bài trong phiếu/sách + chính tả từ vựng; Chặng 2 = đề mới cùng kiến thức, thêm câu suy luận nhẹ, mỗi lỗi thật của bé có ≥3-5 câu nhắm trúng. **Game Toán dạng gõ đáp án có đơn vị + hình sinh bằng code (Bool, từ 1/11/2026)** — mẫu để copy: `production/bool-math-tuan8/` ("Kho Báu Hoàng Gia": Chặng 1 = gõ lại đúng phiếu/sách + chính tả từ vựng, Chặng 2 = đề mới biến hoá). Lý do phát sinh: cô trừ 0,5đ mỗi câu thiếu đơn vị (Bool mất 1,5đ phiếu Week 6) và "show one way"/"left" bị trả lời sai loại đại lượng. Quy tắc: câu có đơn vị đánh `unit:true`, `accept` chỉ chứa dạng CÓ đơn vị (thiếu đơn vị = sai, hiện nhãn "Nhớ ghi đơn vị!"). Hình (tally, thước, khối chục, mảng chấm, lịch chữ) sinh bằng hàm trong file dữ liệu, không chép tay. So khớp `cmp()` bỏ HOA/thường, khoảng trắng, `. , ( ) : ! ?`, gạch nối giữa chữ = khoảng trắng, `×`→`x`, `−`→`-`. **Bắt buộc kiểm máy**: `tools/check-data.js` tính lại số→chữ, làm tròn, thứ/ngày thật (Date), phép tính từ thuộc tính `num/wnum/rnd/date/dnum/chk`; `tools/real-test.js` còn thử "thiếu đơn vị vẫn đúng" = lỗi. Giao diện Bool: nhúng `bool-game-kit.css`, lớp riêng đặt tiền tố `m` để không đè `.btn/.opt` của kit; âm thanh/pháo hoa dùng `BitKit.Sound/makeBurst` (Web Audio trung tính, chưa có kit âm thanh Bool riêng). Phiếu chụp xoay 90° đọc được bằng Read; số tally không rõ thì suy từ các đáp số cô đã chấm đúng và ghi nhãn "vault suy".
- **Game Science/trắc nghiệm nhiều câu — xáo vị trí đáp án đúng bằng code và kiểm bằng máy** (17/11/2026, game `production/bit-science-w12/`): lần đầu viết data, vì soạn nhanh nên đáp án đúng nằm ở A trong 97/114 câu mc → Bit đoán 'A' cũng được điểm. Cách đúng: hàm xáo cố định (không random mỗi lần mở) ở cuối file data, bỏ qua bộ phương án có thứ tự cố định (True/False, nhóm tác nhân…); `tools/check-data.js` in 'phân bố vị trí đáp án mc' — nếu một chữ chiếm >40% thì chưa đạt. Tránh viết trong lời giải kiểu 'câu 2 là…' (vị trí đổi sau khi xáo). Chặng 'giống hệt phiếu' dùng nhãn nguồn `ph` (cô chấm) / `sug` (cô chưa chấm → vault suy) / `own`; bảng số liệu vẽ lại bằng HTML trong trường `svg`, và check-data tính lại các câu đọc bảng bằng máy.
- **Đồng hồ cho game ôn đề có giờ thi / test tốc độ** (17/11/2026, Duyên nhắc sau khi game Science tuần 12 publish xong mà chưa có giờ): bước 1 phải HỎI/GHI giờ thi thật (vd cô test 58 điểm/15') và tính nhịp giây/điểm → mỗi chặng phiếu có `mins` = điểm phiếu × nhịp (cộng các chặng của một đề phải bằng giờ thật; check-data kiểm tổng). Engine `production/bit-science-w12/index.html`: giờ MỀM (hết giờ không khoá Next), lưu `cur.used` + `rec.at` mỗi câu, kết quả ghi 'đúng trong giờ', nút bật/tắt. Verify bằng real-test (đếm ngược, quá giờ, chốt lượt). Lý do: không có giờ thì Bit không biết mình có đạt nhịp thi không.
- **Game ôn có giờ → mặc định CHẾ ĐỘ THI** (17/11/2026, Duyên: chặng nhỏ, có giờ thì nên làm hết rồi mới chấm): lưu đáp án không chấm, 'Nộp bài' chấm cả chặng + màn 'Chấm từng câu' (sai mở sẵn); giữ nút chuyển Chế độ Ôn (chấm từng câu) để học lại. Đồng hồ phải to, cố định góc trên phải (icon + chữ ≥25px), không lẫn với nút khác. Mẫu: `production/bit-science-w12/index.html` (`gradeAll`, `saveFill`, `clockHtml`); test thi trong `tools/real-test.js`. Chỉ dùng trên khung có `rec.pend`; khung cũ chưa có.
- **Game từ vựng theo DANH SÁCH THI của cô (thông báo + Vocabulary Reviewer) — sinh từ raw và kiểm phủ bằng máy** (19/11/2026, game `production/bit-english-hk1-vong/`, Duyên yêu cầu "kiểm tra list từ vựng theo danh sách đã cho"): lý do — chép tay 200+ từ + nghĩa dễ sót/lệch, và từ trong thông báo nhiều khi KHÔNG có trong bảng nghĩa của cô. Cách làm: (1) chép bảng Reviewer vào raw dạng dòng `U4 | từ | nghĩa`; (2) `tools/build-vocab.py` đọc đúng file raw đó sinh `data-vocab.js` (nghĩa vault tự viết cho từ chỉ có trong thông báo → nhãn `vs`, còn lại `rv`); (3) `tools/notice-words.txt` = danh sách thi chép từ thông báo, từ nào trong đó bị ÉP thành câu GÕ chính tả (không chỉ chọn nghĩa); (4) `tools/check-data.js` đối chiếu từng dòng Rv với raw, và báo "từ thông báo thiếu câu gõ" + "từ Reviewer bị sót". Câu ngữ pháp lấy ví dụ của cô gắn `src:"gr"` + trường `full` (nguyên câu đúng) — check-data tìm lại `full` trong raw, nên **mọi ví dụ của cô phải được chép NGUYÊN VĂN vào raw** (không tóm tắt). **Bộ >~12 chặng thì TÁCH thành nhiều game ngay từ đầu** (Duyên 19/11: 27 chặng trong 1 link 'làm bao giờ mới hết'): gắn `zone` cho từng nhóm rồi chạy `build-games.py` — 1 khung + 1 data, mỗi game một tên, khoá localStorage, tiêu đề riêng; `tools/real-test.js <rộng> games/<mã>` chạy từng game. **Verify**: `node tools/check-data.js` (phải "KHỚP 100%" + "thiếu câu gõ: không") rồi `node tools/real-test.js`.
- **Game ôn "ÔN CHẮC" — khung `production/bit-science-mastery/` (Duyên 25/11/2026: "đảm bảo Bit ôn chắc kiến thức qua từng bài, từng chặng")**. *Lý do*: các game trước chỉ có "làm → xem điểm"; điểm 6/10 xong vẫn không biết Bit đã vá lỗi chưa, và không có gì buộc ôn lại sau vài ngày. Khung mới (sinh bằng `make-engine.py` từ khung Quark, `build-games.py` ra từng game) có sẵn: **thẻ ôn nhanh** `recap[]` đầu mỗi chặng; **Đã thông** khi nộp bài ≥8/10, **Cần vá** khi <8; **Vòng Vá** (`startFix`) = làm lại đúng các câu sai, chấm ngay; **sổ lỗi** + nút vá toàn bộ; hẹn **làm lại sau ≥2 ngày** vẫn ≥8 → **⭐ Vững**; **Boss** tự rút đều từ mọi chặng (`finalize(CHANGS,{n})` trong `common-data.js`); trang chủ chỉ chặng **NÊN LÀM TIẾP** nhưng không khoá cứng. Dữ liệu game mới = chỉ viết `games/<id>/data.js` (mảng `CHANGS` + `recap`; câu có cờ `hard:true` nếu là lỗi thật của bé, `pid` + khoá trong `tools/check-data.js` cho câu giống phiếu). **Bắt buộc**: (1) `node tools/check-data.js <id>` phải "KHỚP 100%" — khoá chép RIÊNG từ ảnh, và phân bố vị trí đáp án mc không có chữ nào >40% (lần đầu dồn 80–93% vì xáo theo công thức; nay `finalize` chọn vị trí ít dùng nhất bằng seed cố định); (2) `node tools/real-test.js <id> 400` phải đạt toàn bộ (gồm vòng thi → cần vá → Vòng Vá → đã thông → lùi 3 ngày → vững); (3) mọi câu có hình trong phiếu phải có `svg`. Câu cô không để đáp án rõ (cô gạch không giải thích, ô Bit bỏ trống) → nhãn `src:"sug"` hoặc bỏ khỏi game, ghi vào wiki "Chờ Duyên" — **không bịa khoá cô**. Mẫu: [[bit-science-5ci8-tuan-9-11-on-chac-tien-do-va-game]].
- **Nút in / tải file trong Artifact — KHÔNG dùng `window.print()`** (bắt buộc từ 15/10/2026, sau khi
  Duyên báo nút "In đề" của game "Phòng Thi DGS" bấm không ăn): trang Artifact chạy trong iframe chặn
  hộp thoại in **mà không ném lỗi** (nên `try/catch` không bắt được, nút "chết" im lặng). Cách đúng:
  dựng 1 file `.html` độc lập đã dàn trang (CSS in + tự gọi `print()` khi mở) và giao bằng capability
  `downloads` (`publish` kèm `capabilities: {downloads: true}`; `claude.use("downloads")` →
  `save({filename, data})`, `declined` thì báo nhẹ, không thử lại); khi `use()` trả `null` thì mở bản
  in ngay trong trang (overlay nền trắng) để ba mẹ chụp màn hình. Mẫu code: hàm `doPrint`/`printDoc`/
  `showPrintView` trong `production/bit-dgs-phong-thi/index.html`. **Verify**: headless Chrome với
  `window.claude` giả lập — (1) không có `claude` → overlay hiện, đủ dòng kẻ; (2) mock `downloads.save`
  → bắt được file, đếm đúng số dòng kẻ trong file.
- **Âm thanh nền + hiệu ứng** (bắt buộc từ 27/9, theo yêu cầu Duyên — kích thích thính giác, xem
  `wiki/log.md` mục [2026-09-27]): nhạc nền lặp nhẹ nhàng (bắt đầu khi Bit tự bấm nút nhạc — trình
  duyệt chặn autoplay), hiệu ứng âm thanh khi trả lời đúng/sai và khi hoàn thành 1 đề, kèm 2 nút
  bật/tắt riêng (nhạc nền / hiệu ứng) rõ ràng trong HUD. **Với game của Bit: dùng thẳng
  `BitKit.Sound`** (từ 28/10/2026 có 2 track: mặc định `space` hơi đơn điệu, `Sound.setTrack("quest")` ấm + nhiều năng lượng hơn — Duyên chê nhạc cũ nên game mới nên gọi `setTrack("quest")`) (nhúng `<script src="bit-game-kit.js"></script>`, đưa file vào `files` khi
  publish Artifact) — KHÔNG tự viết module âm thanh riêng cho từng game/engine nữa (bài học 27/9:
  engine "Trạm Vũ Trụ" từng có 1 bản tự chế riêng ở v3, phải thay bằng BitKit ở v4 ngay sau đó vì
  trùng lặp công sức và không đồng bộ màu/icon với các game khác — xem
  [[bit-ho-so-ca-nhan-hoa]] mục "Bộ thiết kế game dùng chung"). Với game của Bool: dùng `BitKit.Sound`/`makeBurst` (module Web Audio trung tính, đã dùng ở "Kho Báu Hoàng Gia" 1/11) — chưa có kit âm thanh riêng cho Bool. Với chủ đề khác
  chưa có kit riêng: có thể tự viết Web Audio API thuần (oscillator, không cần file âm thanh ngoài)
  theo đúng tinh thần trên, hoặc hỏi Duyên có muốn dựng 1 kit dùng chung tương tự không.
- **Màu/hình ảnh phải "phát sáng" theo đúng hồ sơ cá nhân hoá, không chỉ đúng mã màu** (bắt buộc từ
  30/9/2026, sau khi phát hiện game "Trạm Vũ Trụ Toán" của Bit lấy đúng bảng màu nhưng chỉ tô phẳng
  viền/chữ, trông đơn điệu hẳn so với game Bool cùng thời điểm dù bảng màu 2 bên phong phú ngang
  nhau — xem [[bit-ho-so-ca-nhan-hoa]] mục "Quy tắc phối" #3): nền dùng gradient nhiều lớp (không
  phẳng 1 màu), thẻ/nút chính có `box-shadow` glow theo màu accent, có tối thiểu 2-3 màu accent khác
  nhau nếu game có nhiều nhóm/mục/cổng. Với game của Bit: dùng thẳng `BitKit.glowShadow()` /
  `BitKit.spaceGlowBg()` (`production/bit-game-kit.js`) — KHÔNG tự chế CSS gradient riêng mỗi lần,
  cùng nguyên tắc với `BitKit.Sound` ở trên. **Với game của Bool: nhúng thẳng
  `production/bool-game-kit.css`** (`<link rel="stylesheet" href="bool-game-kit.css">`, đưa file vào
  `files` khi publish Artifact) — đúc từ 2 game đã kiểm chứng đẹp (Nữ Hoàng Unit 2, Người Bạn Bí Ẩn
  Tuần 3). **KHÔNG đọc lại Artifact cũ để chép tay CSS nữa** (cách làm cũ, bỏ từ 30/9 vì không phải
  nguồn chân lý duy nhất, dễ lệch dần qua từng lần chép) — chỉ đọc lại Artifact cũ khi cần chép phần
  **nội dung** (mảng `LEVELS`, bộ icon `<svg><symbol>`), không phải để chép CSS. **Với chủ đề mới
  chưa có kit riêng** (chưa phải Bit/Bool): chạy skill
  [`dung-bo-thiet-ke-game`](../dung-bo-thiet-ke-game/SKILL.md) — đúc ngay thành file kit riêng cho
  người đó **ngay khi Duyên xác nhận đẹp lần đầu**, không đợi tới lần thứ 2 mới đúc (bài học từ Bool:
  mất tới 30/9 mới đúc dù đã có 2 game đẹp từ 28/9).
  - **Sau khi publish, verify lại bằng cách đọc lại chính Artifact vừa tạo** (Artifact `read`, không
    chỉ tin đã "dùng đúng bảng màu"): soi CSS xem nền có gradient, nút/thẻ có box-shadow glow chưa —
    cùng tinh thần với việc verify link tồn tại ở mục dưới. Tự khai "đã áp dụng hồ sơ cá nhân hoá"
    không đủ, phải nhìn thấy trong code thật.
  - **Khi dựng game/skeleton mới bằng cách copy CSS từ 1 Artifact/file cũ, đừng mặc định file cũ đó
    đã tuân thủ đúng quy tắc glow hiện hành** (bài học 1/10/2026: skeleton v5 và game "Ngân Hàng Vũ
    Trụ" ban đầu đều thừa hưởng CSS phẳng từ "Trạm Vũ Trụ Toán" — chính game đó cũng chưa từng được
    retrofit glow, nên lỗi bị nhân bản sang thay vì chỉ ở 1 chỗ). Trước khi coi 1 khung CSS là "sạch"
    để tái dùng, grep thử file nguồn xem có `glowShadow`/`spaceGlowBg` chưa — không có thì phải tự vá
    trước khi copy tiếp, đừng copy nguyên trạng rồi tính sau.
- **Nếu chủ đề đã có một Artifact game từ lần kiểm tra trước** (kiểm tra trang công việc tương ứng,
  ví dụ `bit-up-english-tien-do.md`, có link cũ không): đọc lại Artifact đó (action "read"), lấy
  toàn bộ khung trang + mảng `SUBJECTS` hiện có, CHÈN THÊM subject/đề mới vào (không xoá đề cũ —
  học sinh có thể vẫn cần ôn lại bài cũ), rồi publish **cùng URL** (`url` = link cũ). Mục tiêu: một
  chủ đề chỉ nên có **một link game duy nhất** phình to dần qua các đợt kiểm tra, không tạo link
  mới tách rời mỗi lần — tránh học sinh/Duyên phải nhớ nhiều link. Ví dụ đã làm với Bit:
  [wiki/cong-viec/bit-up-english-tien-do.md](../../wiki/cong-viec/bit-up-english-tien-do.md) mục
  "Kiểm Tra Tiến Độ Số 1".
  - **Ngoại lệ khi Duyên chủ động muốn 1 artifact riêng** (đúc kết 27/9, game "Người Bạn Bí Ẩn -
    Tuần 3" của Bool): hỏi trước (đừng tự quyết) khi nội dung mới đủ khác biệt để có thể tách
    riêng — nếu Duyên chọn tách, vẫn **đọc lại Artifact cũ để lấy nguyên khung CSS/JS/cơ chế**
    (bản đồ trạm, lưu tiến độ, nút sao chép, confetti) rồi tạo file HTML mới với: tên/brand riêng,
    `localStorage` key riêng (không trùng key cũ kẻo đè tiến độ), nội dung LEVELS hoàn toàn mới,
    rồi publish KHÔNG kèm `url` (tạo artifact mới). Mục đích tách: Duyên muốn dễ phân biệt nhiều
    game theo từng đợt/chủ đề thay vì 1 game phình to vô hạn — tôn trọng lựa chọn này khi được hỏi.
- Áp dụng đúng hồ sơ cá nhân hoá đã thu thập ở bước 2 (chủ đề hình ảnh, màu sắc, tông giọng, mascot
  nếu có) — không dựng giao diện chung chung.
- **Sau khi publish/republish, LUÔN verify lại** trước khi báo Duyên là xong: gọi `Artifact list` và
  kiểm tra link vừa publish có trong danh sách sở hữu không (hoặc `Artifact read` lại đúng URL vừa
  trả về). Bài học 27/9: game "Trạm Vũ Trụ Toán" (Bit, Toán MathSpace) từng bị ghi nhận trong wiki là
  "đã publish, đã republish version 2" nhưng thực ra link không tồn tại — lỗi publish âm thầm không
  bị phát hiện suốt 2 ngày vì không ai mở thử lại link, tới khi Duyên báo mới biết (xem `wiki/log.md`
  mục [2026-09-27] cùng ngày, và [[bit-mathspace-tien-do]]).

### 7. Nếu Duyên muốn dùng nền tảng ngoài (Blooket/Gimkit/Kahoot...)

- **Không bao giờ đăng nhập hộ hoặc nhận session/cookie/mật khẩu của Duyên**, kể cả khi được chủ
  động đề nghị — đây là giới hạn cứng, giải thích rõ lý do (session/cookie tương đương chìa khoá
  tài khoản) thay vì chỉ từ chối suông. Hướng dẫn Duyên tự thao tác từng bước.
- **Không đoán format import** — xin Duyên gửi đúng file template thật của nền tảng đó (hoặc tự tìm
  hướng dẫn chính thức) trước khi sinh hàng loạt. Bài học từ Bit: đoán sai định dạng CSV lúc đầu,
  chỉ đúng sau khi có template thật (Blooket dùng file `.xlsx` riêng với cột `Correct Answer(s)`
  ghi số thứ tự đáp án đúng, rồi phải export ra `.csv` mới upload được — không nhận `.xlsx` trực
  tiếp).
- **Luôn test 1 file trước khi sinh hàng loạt** — gửi Duyên 1 bộ nhỏ, xác nhận import + hiển thị
  đúng trước khi nhân ra toàn bộ các đề còn lại.
- Viết script sinh file (Python + openpyxl là đủ) thay vì tạo tay từng file, để dễ sửa/nhân bản khi
  có thêm đề hoặc chủ đề mới.

### 8. Bắt buộc: lưu bền trước khi kết phiên

**Đây là bước hay bị quên nhất — đã từng làm mất trắng script của Bit vì để quên trong scratchpad,
sau đó phải đọc ngược lại chính Artifact đã publish để khôi phục** (xem
[raw/bit/2026-09-12-up-english-ngan-hang-cau-hoi-kttd1.js](../../raw/bit/2026-09-12-up-english-ngan-hang-cau-hoi-kttd1.js)
— là bản khôi phục đó, kèm hướng dẫn tái sử dụng chi tiết ngay đầu file, dùng làm mẫu cho các chủ đề
khác). Trước khi kết phiên hoặc khi Duyên nói "tạm dừng ở đây":
- **Ưu tiên nhất**: snapshot đúng khối data câu hỏi (mảng `SUBJECTS` hoặc tương đương) của Artifact
  game vào `raw/<chủ-đề>/` (đặt tên theo ngày + tên bài kiểm tra, ví dụ
  `2026-09-12-up-english-ngan-hang-cau-hoi-kttd1.js`) — đây là phần quan trọng nhất, vì Artifact tự
  nó đã là 1 bản lưu bền (tồn tại độc lập với scratchpad), nhưng có thêm bản data riêng trong vault
  giúp bổ sung/chỉnh sửa lần sau mà không phải đọc ngược lại toàn bộ HTML.
- Nếu có dùng nền tảng ngoài (Blooket/Gimkit...): snapshot luôn script sinh file import (nếu có)
  vào cùng thư mục, đặt tên theo ngày (ví dụ `2026-09-12-make-blooket-up-english.py`) — phần này
  từng bị mất và không khôi phục lại được, chỉ còn phần data câu hỏi cốt lõi là cứu được.

### 9. Cập nhật wiki + báo Duyên

- Cập nhật trang công việc tương ứng của chủ đề (ví dụ `bit-up-english-tien-do.md`,
  `bool-on-thi-progress-check-unit2-tieng-anh.md`): thêm mục cho lần kiểm tra này, link Artifact,
  đánh dấu rõ "chưa biết kết quả — cần hỏi Duyên" cho tới khi có phản hồi.
  - Nếu về sau Duyên báo kết quả, quay lại đúng mục này để ghi nhận — đây là dữ liệu quý cho việc
    đánh giá cách ôn có hiệu quả không, nhóm nào Bit/Bool còn yếu.
- Cập nhật hub `wiki/<chủ-đề>.md` và `index.md` liên quan.
- **Tách 2 nơi khác nhau cho 2 nhu cầu khác nhau** (đúc kết sau khi thử gộp 1 Sheet rồi phải tách
  lại theo yêu cầu Duyên ngày 21/9):
  1. **1 Google Sheet trên Drive, CHỈ chứa link game** (folder gốc chủ đề, ví dụ folder "Bit") —
     để đứa trẻ tự mở lấy link mà không cần biết tới vault. Cột: Môn/Chủ đề | Tên Game | Link
     (công thức `=HYPERLINK(url, "tên")`) | Ghi chú ngắn. Một dòng cho mỗi game hiện có (không phải
     mỗi lần kiểm tra) — ví dụ: "Game Ôn Tập - Bit".
     **Riêng Bit (Duyên chốt 30/12/2026)**: danh sách chính duy nhất là Sheet
     [Game Ôn Tập - Bit_NEW](https://docs.google.com/spreadsheets/d/19LzAJ03FBiEzv5tzsyO_d9IbK9GaHECWckzfwKLydmU/edit),
     không tạo Sheet link mới. Sau mỗi lần ôn tập hoặc làm game phải ghi link + mô tả vào đó và
     đọc lại để kiểm; cách làm ở skill `on-tap`, mục "ghi vào Sheet danh sách game của Bit". Đây là **ngoại lệ duy nhất** được phép AI ghi
     trực tiếp lên Drive (mọi thứ khác trên Drive là nguồn thô chỉ đọc) — ghi rõ ngoại lệ này trong
     hub `wiki/<chủ-đề>.md`.
  2. **1 trang trong vault, theo dõi điểm số + đánh giá mạnh/yếu** (ví dụ
     `wiki/cong-viec/bit-ket-qua-kiem-tra.md`) — KHÔNG đặt trên Drive, vì Drive/Sheet không có API
     sửa/thêm dòng an toàn (xem lưu ý kỹ thuật bên dưới), còn vault thì Edit/Write sửa chính xác
     từng dòng không sợ mất dữ liệu. Trang này gồm 2 phần: (a) danh sách link game — đồng bộ lại y
     hệt nội dung Sheet ở Drive, để Duyên xem link + đánh giá cùng 1 chỗ không phải nhảy qua Drive;
     (b) bảng lịch sử kết quả, cột: Ngày | Môn/Chủ đề | Bài kiểm tra | Game (link) | Điểm số | Ghi
     chú - phần hay nhầm/sai (điền dự đoán trước khi có kết quả thật, ghi rõ đây là dự đoán; cập
     nhật lại thành lỗi thật khi Duyên báo kết quả). Mỗi lần kiểm tra mới = 1 dòng mới, append vào
     đúng trang này, không tạo file mới.
  3. Khi có game mới hoặc kết quả mới, **cập nhật cả 2 nơi** (Sheet Drive cho link, trang vault cho
     link + kết quả) — chấp nhận trùng lặp phần link, vì mỗi nơi phục vụ một người đọc khác nhau
     (đứa trẻ vs Duyên) không nên gộp làm một.
- **Lưu ý kỹ thuật khi tạo/sửa Sheet qua Drive API**: `create_file` không có tool ghi giá trị ô sau
  khi tạo, và **không có tool "sửa nội dung" cho Sheet đã tồn tại** (chỉ `update_file` sửa
  title/parent) — mọi lần "cập nhật" thực chất là tạo file mới rồi trash file cũ, nghĩa là **mất
  hết phần Duyên có thể đã tự sửa tay trực tiếp trong Sheet đó**. Vì vậy chỉ dùng Sheet cho dữ liệu
  ít đổi (danh sách link); dữ liệu cần thêm dòng thường xuyên (kết quả kiểm tra) đặt trong vault.
  - Với dữ liệu dạng bảng, **dùng `textContent` + `contentMimeType: text/csv`** (Drive tự convert
    CSV → Google Sheet, kể cả công thức `=HYPERLINK(...)` viết trong CSV vẫn được Sheets nhận đúng
    là công thức — xác minh bằng cách export lại `text/csv` và kiểm tra ô đó ra giá trị đã tính,
    không phải công thức thô).
  - **Không dùng `base64Content` cho .xlsx nếu phải tự tay gõ lại chuỗi base64** — chuỗi dài (hàng
    nghìn ký tự) rất dễ bị lỗi transcription (lặp/thiếu ký tự) khi gõ lại trong lời gọi tool, dẫn
    đến "not a valid base64 string". Ưu tiên CSV (text thuần, an toàn) hơn .xlsx đẹp (có bold/màu)
    nhưng rủi ro cao khi phải tạo qua base64 thủ công.
  - **Không dùng emoji trong nội dung** (Doc lẫn Sheet) — từng gây lỗi ký tự (mojibake) khi Drive
    convert, trong khi dấu tiếng Việt bình thường thì không sao.
  - **Xác minh link/công thức thật sự hoạt động trước khi báo Duyên** — đừng chỉ tin
    `read_file_content` (bản tóm tắt có thể hiển thị link bị escape ngoặc vuông trông như hỏng dù
    thực ra vẫn đúng). Dùng `download_file_content` với `exportMimeType` phù hợp (`text/html` cho
    Doc để soi thẻ `<a href`, `text/csv` cho Sheet để soi giá trị đã tính của ô công thức) rồi giải
    mã base64 ra để đọc trực tiếp.
  - **Gặp dấu tiếng Việt bị mất/lệch sau khi `create_file`** (ví dụ "trấn" thành "tran" — mất dấu ở
    1 từ giữa câu, hiếm gặp, chưa rõ nguyên nhân chính xác): đừng cố sửa tay bằng cách đoán lại ký
    tự — trash file lỗi rồi gọi lại `create_file` y hệt (hoặc đổi nhẹ câu chữ quanh từ bị lỗi), rồi
    verify lại bằng `download_file_content`. Lần gặp ở game Tuần 3 Bool (27/9), gọi lại là hết lỗi.
- **`localStorage` + nút "Sao chép kết quả" là baseline** (bắt buộc ở bước 6, mọi game) — **chỉ
  cân nhắc `db`** thêm (declare capability trên Artifact, xem skill `artifact-capabilities`) khi
    thực sự cần dữ liệu tồn tại NGOÀI trình duyệt của người chơi — ví dụ muốn tự động gom kết quả
    của chính Duyên/người có quyền edit vào vault mà không cần copy-paste thủ công. Ngay cả khi đó,
    nhớ 2 giới hạn: (1) "khách ngoài" (link công khai, không phải người trong tổ chức của chủ
    Artifact) **không ghi được vào `db` dù được cấp quyền tương tác cao đến đâu** — không dùng
    được cho việc gom điểm bạn bè của trẻ; (2) đưa dữ liệu vào vault vẫn cần một lượt đọc+ghi thủ
    công hoặc theo lịch, không phải kết nối sống.
- **9b. Danh sách link Artifact = sinh từ 1 nguồn, không gõ tay** (đúc 18/11/2026): mọi link
  Artifact của Bit + Bool (game lẫn trang không phải game) nằm trong
  `production/danh-sach-artifact/artifacts.json` (nguồn sự thật). Mỗi lần publish/đổi/xoá một
  Artifact: thêm/sửa dòng ở đó (id = phần sau `claude.ai/artifact/`, `sort` = ngày ISO) → chạy
  `python -I production/danh-sach-artifact/gen.py <thư-mục-tạm>` (xuất `bit/bool .csv` để dán
  Sheet Drive theo mục "Tách 2 nơi" ở trên, `.md` để dán vào `bit-ket-qua-kiem-tra` /
  `bool-ket-qua-kiem-tra`). *Lý do*: danh sách gõ tay ở 3 nơi (Sheet, 2 trang wiki) từng lệch nhau
  và thiếu game. *Verify*: gen.py in số dòng, không có cảnh báo "id trùng"; số dòng khớp số game
  thật; mở 1-2 link ngẫu nhiên.
- **9c. Bản Đồ Game môn × tuần** (đúc 26/11/2026, chờ từ 25/11): game mới → thêm vào dict
  `BIT`/`BOOL` trong `production/build-ma-tran-game.py` (đúng môn + tuần) → chạy script → publish
  lại Artifact https://claude.ai/artifact/4XmeuQQTut6mQi1N2dCEf5 **cùng link**. *Lý do*: Duyên dùng
  bảng này để thấy ngay tuần nào còn thiếu game; ngày 26/11 dict đã thêm Hành Tinh Tròn nhưng
  Artifact chưa được publish lại, nên bảng Duyên xem bị cũ. *Verify*: mở Artifact sau khi publish, ô
  tuần/môn của game mới có ✓ + link.
- Ghi 1 mục vào `wiki/log.md` (loại `production`) theo đúng bài học ở bước 8 — kể cả khi lười, mục
  log này giúp lần sau không phải dò lại từ đầu.
- Trả lời Duyên ngắn gọn: link game, danh sách đề, gợi ý thời lượng/thứ tự làm nếu không đủ thời
  gian làm hết (ưu tiên mảng nặng nhất hoặc mới học nhất tuỳ tình huống — hỏi Duyên nếu không rõ
  đâu là trọng tâm).

## Dùng game theo vòng ôn kỳ thi (chốt 17/11/2026)

Khi game phục vụ một kỳ thi lớn (HK1 Cambridge…), không để Bit "chơi tuỳ thích". *Lý do*: ba tuần đầu HK1 vault đã có 3 game Cam nhưng chưa có quy tắc khi nào chơi chế độ nào, dễ chơi dồn rồi quên. Quy tắc:

- **Vòng Đo** = Chế độ Thi, một lần, lấy mốc. **Vòng Vá** = Chế độ Ôn, chỉ chặng thuộc mảng hụt, 15–20'/khối. **Vòng Thi thử** = đề tổng hợp đúng giờ, Chế độ Thi. **Vòng Giảm tải** = chặng dễ ≤30', không game mới 36 giờ trước mỗi môn.
- Câu sai ghi vào sổ lỗi (≤3 dòng/khối), chơi lại chặng sau **2 ngày**, rồi **6 ngày**. Chặng ≥80% thì chuyển mảng; <65% thì thêm 1 khối vá, rút từ môn đang ≥80%.
- **Giờ chơi cụ thể ghi trên trang lịch tuần** (ngày, giờ, game, chế độ, phút); game giải trí 21:00 tách riêng, không tính là ôn.
- **Speaking không có game chấm máy**: thẻ + hẹn giờ + khung tự chấm kiểu Ki Meter; người chấm là Bit và ba mẹ/cô.
- Mỗi ngày tối đa **1 game mới** (người dựng: Claude, tầng Opus kiểm/Sonnet dựng/Haiku soạn từ; chỉ spawn agent khi Duyên đồng ý); phần mới thêm thành chặng/cửa mới cùng link.
- Game chưa kịp → phương án dự phòng ghi sẵn (thẻ giấy, game cũ cùng chủ đề).
*Verify*: trang chiến lược dùng game có bảng "Dựng xong trước / Bit dùng đầu tiên" và bảng giờ chơi; mẫu [[bit-chien-luoc-su-dung-game-on-hk1]]. Trọn quy trình ôn kỳ: skill `bit-chien-luoc-on-thi-ky`.

## Nguyên tắc quan trọng

- **Mỗi game một TÊN RIÊNG, không dùng lại tên game trước** (Duyên 7/11/2026: ba game Toán Bool đều "Kho Báu Hoàng Gia" nên lẫn nhau). Đặt tên theo chủ đề tuần/bài (vd tuần 9 có thuyền giấy + tiền + số → "Đảo Ngọc Thuyền Giấy"); tên chặng cũng đừng lặp ("Ngai Vàng Hoàng Gia" đã dùng 2 lần). Trước khi đặt, đọc bảng tên đã dùng ở `wiki/cong-viec/bool-ket-qua-kiem-tra.md` và `wiki/ban-giao.md` mục "Sản phẩm đang dùng". **Verify**: sau khi dựng, grep `<title>`, `.mtitle`, chuỗi "Sao chép kết quả" trong index.html — tên mới phải khớp ở cả 3 chỗ và không trùng game cũ. Tên đã dùng — Bool: Nữ Hoàng Unit 2 · Người Bạn Bí Ẩn · Kho Báu Hoàng Gia (T6-8) · Kho Báu Hoàng Gia Toán (T5-8) · Lâu Đài Tiếng Anh · Vương Miện Giữa Kì · Đảo Ngọc Thuyền Giấy (T9) · Cỗ Máy Thời Gian (Anh T8-9) · Thư Viện Bút Màu · Tiệm Chữ Ngọt Ngào · Giỏ Than Kỳ Diệu (Việt) · Smile Clinic (Science T8-9). Bit: Trạm Kiểm Soát Anh Ngữ · Trạm Chinh Phục · Trạm Vũ Trụ Toán · Ngân Hàng Vũ Trụ · Phòng Thi DGS · Phòng Thi Văn · Tinh Vân Tam Giác · Đạo Tràng Ninja · Sao Băng Ước Nguyện · Trạm Thí Nghiệm Quark · Pháp Sư Ngữ Pháp · Boss Cuối Week 8 · Thợ Săn Từ Vựng.

- **Câu có hình trong phiếu/sách → game PHẢI có hình tương ứng; câu mới cần minh hoạ thì TẠO hình mới** (Duyên 25/11/2026, áp dụng cho cả Bool và Bit). *Lý do*: trẻ nhìn hình trực quan, dễ hiểu hơn chữ; hai game English Bool tuần 10–11 (23/11) ban đầu chỉ dùng mô tả chữ/emoji cho câu có hình (giới từ, đồ vật đánh số, quái vật, nghề nghiệp, hình Ex1 Week 10) và bị yêu cầu bổ sung. Cách làm: vẽ lại bằng SVG ngay trong data (`it.svg`, khung đã hiển thị trong `.mfig`; không nhúng ảnh gốc vì có chữ viết tay của trẻ); câu giới từ vẽ vị trí vật (on/under/behind/between/next to/in front of/opposite), "Who am I?" và tên nghề dùng hình nhân vật đơn giản, tìm từ lạc/đếm số lượng dùng hình đồ vật. *Verify*: đếm số câu có `svg` trên số câu có hình trong phiếu gốc (phải đủ), Read ảnh chụp ≥2 câu có hình bằng `real-test.js`, kiểm hình không tràn ngang và `style="max-height:none"` nếu cần.
- **Không tự bịa đáp án** khi không chắc chắn — chỉ soạn thêm câu hỏi mới cho kiến thức chuẩn,
  rủi ro sai gần như không có, và luôn nói rõ đây là câu tự soạn.
- **Đề cố định, không random** — đây là yêu cầu đã được Duyên nhấn mạnh rõ ràng (ôn tập trung, dễ
  đối chiếu), áp dụng mặc định cho mọi lần chạy skill này, không chỉ riêng lần đầu.
- **Không xử lý mật khẩu/session/token của Duyên dưới bất kỳ hình thức nào**, kể cả khi được chủ
  động đề nghị nhiều lần — luôn hướng dẫn Duyên tự thao tác.
- **Luôn giải thích lý do sau mỗi câu**, không chỉ đúng/sai — mục tiêu là ôn tập hiệu quả, không
  phải chỉ để giải trí.
- **Lưu bền trước khi kết phiên** (bước 8) là bước bắt buộc, không phải tuỳ chọn.
- **Cá nhân hoá theo hồ sơ thu thập ở bước 2**, không dựng giao diện chung chung — chi tiết nhỏ
  nhưng tăng động lực chơi rõ rệt (đã kiểm chứng qua Bit và Bool).
