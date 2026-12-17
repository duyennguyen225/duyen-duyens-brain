# Hub: Bool

Trang gom nhóm — không phải danh mục thứ 5. Bool là con gái của Duyên (7 tuổi, tên thật **Nhật
Linh**), học lớp **2CI3** trường Tiểu học Nguyễn Siêu. Các trang liên quan tới Bool vẫn nằm đúng 4
danh mục thường (Khái niệm/Quy trình/Công việc/Sản phẩm) như mọi chủ đề khác trong vault gốc, chỉ
được đánh dấu bằng tiền tố file `bool-` và liệt kê lại ở đây để dễ thao tác theo chủ đề. Nguồn thô
liên quan gom ở [`raw/bool/`](../raw/bool/).

Quy trình ingest tuần học + dựng game 2 chặng cho Bool đã đóng gói thành skill [`bool-ingest-tuan`](../.claude/skills/bool-ingest-tuan/SKILL.md) (đúc 2/11/2026 từ lần Math tuần 6-7-8) — dùng mỗi khi Duyên up dữ liệu mới vào `Bool/2CI3`.

Quy ước: mỗi khi tạo/cập nhật một trang `bool-*.md` ở bất kỳ danh mục nào, thêm/cập nhật link ở đây.

Nguồn Drive: dữ liệu riêng của Bool sống trên Google Drive, folder gốc "Bool"
(id `1_GKcPKEaRi-qAu9P24PcGPoqZeKl57rh`) — connector Drive đã kết nối sẵn trong phiên làm việc. Một
số tài liệu dùng chung với anh trai Bit (vd kho sách giáo trình Cambridge) nằm trong folder "Bit"
(id `1zI5XReqg56u4Z1Gvtw2JApHAFPPha8BN`) → "Cambridge" → theo từng Level. Khi ingest, snapshot nội
dung Drive vào `raw/bool/` (đặt tên theo ngày), không sửa file gốc trên Drive.

**Ngoại lệ duy nhất** được phép ghi trực tiếp lên Drive của Bool: Sheet "Game Ôn Tập - Bool"
(id `1XA8y4jtQvy1hCNtt31Txub-9YzulSiSUps-adW00FJY`, cùng folder gốc "Bool" — id đổi mỗi lần cập
nhật vì Drive API không sửa nội dung Sheet đã tồn tại, chỉ tạo file mới rồi trash file cũ, xem
`game-hoa-bai-hoc/SKILL.md`) — chỉ chứa danh sách
link game ôn tập để Bool tự mở, không chứa dữ liệu điểm số/đánh giá (phần đó nằm trong vault, xem
[[bool-ket-qua-kiem-tra]]). Xem chi tiết cơ chế ở skill `.claude/skills/game-hoa-bai-hoc/SKILL.md`.

## Hồ sơ cá nhân hoá (dùng cho game ôn tập — bền vững, không đổi theo môn học)

Thu thập theo skill `game-hoa-bai-hoc`, tái dùng cho mọi game ôn tập sau này của Bool, không riêng
Tiếng Anh:

- **Đối tượng**: Bool (Nhật Linh), 7 tuổi, lớp 2CI3 — chưa rõ đã quen "chơi để học" kiểu Blooket/
  Kahoot ở trường chưa (chưa hỏi).
- **Cá tính & động lực học**: cá tính, lạnh lùng kiểu "chị đại" nhưng vẫn mộng mơ — pha trộn ngầu +
  dịu dàng, không thuần một kiểu. Mức độ phản ứng với áp lực/cạnh tranh: chưa rõ (chưa hỏi).
- **Sở thích & thế giới yêu thích**: chưa hỏi hobby/nhân vật cụ thể — hiện dùng mô-típ chung
  "chinh phục/đá quý/vương miện" (không gắn nhân vật có sẵn nào).
- **Màu sắc & gu thẩm mỹ**: rất thích **màu hồng** và **màu tím** (mộng mơ), hợp phong cách sáng/
  rực rỡ pha tối (nền tím than sâu + hồng neon + tím lilac phát sáng kiểu đá quý) — đã dùng cho
  game "Nữ Hoàng Unit 2", Bool phản hồi thích ("màu sắc rất bắt mắt").

### Bộ thiết kế game dùng chung (design kit — chốt 30/9/2026)

Đúc lại từ 2 game đã kiểm chứng đẹp: "Nữ Hoàng Unit 2" (28/9) và "Người Bạn Bí Ẩn — Tuần 3" (30/9) —
đối chiếu code thật thấy 2 game dùng **giống hệt** 1 bộ CSS (agent trước đó đọc lại Artifact cũ rồi
chép tay mỗi lần, chưa từng đúc thành file). Nay đã đúc thành
[production/bool-game-kit.css](../production/bool-game-kit.css) — nhúng thẳng
(`<link rel="stylesheet" href="bool-game-kit.css">`) thay vì đọc lại game cũ để chép CSS mỗi lần.

| Vai trò | Mã màu | Dùng cho |
|---|---|---|
| Nền chính | `#150b22` | Nền trang (kết hợp 3 lớp radial-gradient hồng/tím/vàng phủ lên, xem file) |
| Nền thẻ | `#1f1230` → `#2a1a3d` (gradient chéo) | Thẻ/hộp/nút phụ |
| **Hồng chủ đạo** | `#ff3fa4` (nhạt `#ffb3e0`) | Nút chính, tiêu đề gradient, glow |
| **Tím lilac** | `#b98cff` (nhạt `#e3d3ff`) | Nút chính (cặp gradient với hồng), glow |
| Vàng | `#ffd166` | Sao, vương miện, điểm nhấn thành tích |
| Đỏ hồng (boss) | `#ff2d6b` | Cổng/trạm cuối, cảnh báo mềm |
| Đúng/Sai | `#5eead4` / `#ff6b6b` | Phản hồi câu trả lời |
| Chữ | `#f6ecff` · phụ `#c9b8e6` | Chữ chính · chữ phụ/nhãn |

Font: **Baloo 2** (tiêu đề/số) + **Be Vietnam Pro** (chữ đọc), cả hai có dấu tiếng Việt (Google
Fonts, link trong file kit). Kỹ thuật cốt lõi: nền nhiều lớp `radial-gradient` phủ lên nền tím than;
thẻ/nút dùng `linear-gradient` chéo + `box-shadow` glow cùng tông; tiêu đề dùng
`background-clip:text` gradient trắng→hồng→tím; mỗi cổng/trạm có 1 màu `--lv-accent` riêng (đặt
inline qua CSS custom property) để đổi tông theo từng phần — đúng kỹ thuật "phát sáng" đã áp dụng
song song cho Bit (`BitKit.glowShadow/spaceGlowBg` ở `production/bit-game-kit.js`), chỉ khác là
đóng gói dạng CSS cố định thay vì hàm JS tham số hoá (vì Bool's kit không cần đổi màu linh hoạt như
Bit — bộ màu hồng-tím giữ nguyên qua mọi game).

Icon: bộ `<svg><symbol id="i-...">` nhúng ẩn đầu trang (gem, star, crown, lock, check, x, arrow,
sparkle, copy, mail...) — chưa đóng gói riêng, copy nguyên khối từ 1 trong 2 game trên khi cần icon
mới, bổ sung dần vào đây khi có bộ đủ ổn định.

Quy trình đúc/vá kit này đã đóng gói thành skill
[`dung-bo-thiet-ke-game`](../.claude/skills/dung-bo-thiet-ke-game/SKILL.md) — dùng skill đó nếu cần
đúc kit tương tự cho người chơi khác, hoặc khi bộ icon ở trên đủ ổn định để tách thành file riêng.
- **Bối cảnh chơi**: chưa hỏi (chơi một mình hay chia sẻ bạn bè) — hiện chưa gắn thông tin định
  danh nhạy cảm nào vào game ngoài tên hiển thị.

## Quy trình

- [gia-dinh-giao-tiep-cam-xuc.md](quy-trinh/gia-dinh-giao-tiep-cam-xuc.md) — Bản nháp quy tắc giao tiếp/cảm xúc giữa Bit-Bool-ba mẹ, chờ Duyên góp ý (còn thiếu dữ liệu mức phản ứng áp lực của Bool). Xem thêm: [hub Bit](bit.md).

## Công việc

- [bool-on-thi-progress-check-unit2-tieng-anh.md](cong-viec/bool-on-thi-progress-check-unit2-tieng-anh.md) — Ôn thi Progress Check Unit 2 English (thi 22/9/2026), format đề dự đoán từ bài Unit 1 thật (24/25đ), trọng tâm lỗi hay mắc. Có game ôn tập ["Nữ Hoàng Unit 2"](https://claude.ai/artifact/Dw51xe3UaPkKG84YBfnkkd) (5 cổng cơ bản + 4 cổng nâng cao thêm 23/9, phong cách chị đại hồng-tím) và game riêng ["Người Bạn Bí Ẩn — Tuần 3"](https://claude.ai/artifact/KNUpjaJ6ADrpjo9vn3BBUy) (27/9, ôn tuần 21-25/9: từ vựng nơi chốn, đọc hiểu, bài "A lot of kids", viết thư).
- [bool-english-tuan-6-7-8-tien-do-va-game.md](cong-viec/bool-english-tuan-6-7-8-tien-do-va-game.md) — English tuần 6–8 (ingest 2/11/2026): điểm 4 phiếu, lỗi thật (studying/eating, Dick was, feathers, trees, "Was it rainy?"), game Lâu Đài Tiếng Anh (4 chặng, 300 câu).
- [bool-english-v-ing-was-were-past-simple-kien-thuc-tuan-6-8.md](khai-niem/bool-english-v-ing-was-were-past-simple-kien-thuc-tuan-6-8.md) — V-ing, All/Most/Some, was/were, past simple -ed, Light and shadow.
- [bool-english-tuan-8-9-tien-do-va-game.md](cong-viec/bool-english-tuan-8-9-tien-do-va-game.md) — English tuần 8–9 (ingest 8/11, cập nhật 23/11/2026): Week 8 "Well done", Week 9 chữa "Very good ★" (sai III.4 brush→brushed, IV.3 khoanh 2 đáp án), game Cỗ Máy Thời Gian 9 chặng/178 câu (v2).
- [bool-english-tuan-10-11-tien-do-va-game.md](cong-viec/bool-english-tuan-10-11-tien-do-va-game.md) — Bool English tuần 10–11 (ingest 23/11/2026): Week 10 **25/25** Super!; Week 11 phiếu 14/11 **−3** (sai T/F Huge, odd-one-out hand), phiếu 20/11 chưa có điểm (sửa thirteen, teaches, sings, people); 2 game **Phi Thuyền Mặt Trăng** (7 chặng 128 câu) + **Thị Trấn Hàng Xóm** (8 chặng 149 câu)
- [bool-english-speaking-hk1-tien-do-va-game.md](cong-viec/bool-english-speaking-hk1-tien-do-va-game.md) — Bool English Speaking HK1 (ingest 25/11/2026): PDF 19 slide ôn Nói; game rút thẻ **Speaking Star Cards** 58 thẻ (Free draw + Stage 1A/1B đúng slide + Stage 2 đề mới ảnh zoom), gợi ý 3 bậc, ghi âm nghe lại, 3 mục tiêu mẹ tick; đáp án mẫu vault suy từ tranh.
- [bool-english-speaking-hk1-kien-thuc-va-dap-an-mau.md](khai-niem/bool-english-speaking-hk1-kien-thuc-va-dap-an-mau.md) — Khung câu, đáp án mẫu theo tranh, nội dung cần đạt cho Speaking HK1.
- [bool-math-tuan-11-thong-ke-tien-do.md](cong-viec/bool-math-tuan-11-thong-ke-tien-do.md) — Bool Math tuần 11 Revision Unit 4 & 9 Statistics (ingest 25/11/2026): **25/30**; đúng hết Carroll/tally/pictogram/block graph, mất 5đ ở **Venn số cạnh (and/or/NOT, chẵn/lẻ)**; game **Sở Thú Biểu Đồ** (5 chặng, 83 câu, riêng tư).
- [bool-english-past-simple-didnt-did-va-on-chia-thi-tuan-8-9.md](khai-niem/bool-english-past-simple-didnt-did-va-on-chia-thi-tuan-8-9.md) — past simple 4 nhóm, didn't/Did, ôn chia thì theo từ chỉ thời gian.
- [bool-english-unit4-big-sky-va-on-thi-hk1-unit-1-3-tuan-10-11.md](khai-niem/bool-english-unit4-big-sky-va-on-thi-hk1-unit-1-3-tuan-10-11.md) — Unit 4 The Big Sky (từ ghép, long i/a, past simple, so sánh nhất, hành tinh) + ôn thi HK1 Unit 1–3 (số -teen, nghề + động từ -s, giới từ, There's/There're, từ lạc)
- [bool-tieng-viet-tu-loai-kieu-cau-dan-y-viet-doan-tuan-6-9.md](khai-niem/bool-tieng-viet-tu-loai-kieu-cau-dan-y-viet-doan-tuan-6-9.md) — Tiếng Việt (ingest 8/11/2026): 3 loại từ, 3 kiểu câu (giới thiệu/đặc điểm/hoạt động), dấu chấm–chấm hỏi, chính tả, dàn ý 4 bài viết đoạn.
- [bool-tieng-viet-tuan-6-9-giua-ky-1-tien-do-va-game.md](cong-viec/bool-tieng-viet-tuan-6-9-giua-ky-1-tien-do-va-game.md) — Tiếng Việt tuần 6–9 + giữa kì I (9,5/10): lỗi thật, 3 game Thư Viện Bút Màu / Tiệm Chữ Ngọt Ngào / Giỏ Than Kỳ Diệu.
- [bool-math-tuan-6-7-8-tien-do-va-game.md](cong-viec/bool-math-tuan-6-7-8-tien-do-va-game.md) — Math Cambridge Stage 2 tuần 6–8 (ingest 1/11/2026): điểm 4 phiếu, lỗi thật (thiếu đơn vị, +7 ngày giữ thứ, "show one way"), game [Kho Báu Hoàng Gia](https://claude.ai/artifact/FDxyUzLVDdBg9ni8akMGzx) 2 chặng (202 câu gõ giống hệt phiếu/sách + 91 câu đề mới).
- [bool-math-giua-ky-1-ket-qua-va-game.md](cong-viec/bool-math-giua-ky-1-ket-qua-va-game.md) — Toán thi giữa kì I (ingest 7/11/2026): **7,25/10**, mất điểm ở giờ chiều, lịch qua tháng, thẳng hàng, khuyến mại; game [Vương Miện Giữa Kì](https://claude.ai/artifact/RGDPaqwNyFB7g256R643Z3) 7 chặng nhỏ (126 câu, có hình; Duyên duyệt 7/11).
- [bool-math-cuoi-ky-1-de-on-va-game.md](cong-viec/bool-math-cuoi-ky-1-de-on-va-game.md) — Toán cuối kì I (ingest 10/12/2026): đề ôn số 1 của trường (chưa làm) + 2 đề tự soạn + 4 file đề in; game [Vương Miện Cuối Kì](https://claude.ai/artifact/L3ZZN9zFo9FtKgyNpRdCKf) 8 chặng 106 câu.
- [bool-math-cuoi-ky-1-bai-lam-tien-do-va-game.md](cong-viec/bool-math-cuoi-ky-1-bai-lam-tien-do-va-game.md) — Toán cuối kì I, bài Bool đã làm (ingest 17/12/2026): Đề 1 **8**, Đề 7 **9,25**, Đề 8 **8,25**, Đề 10 **9,5** + 2 phiếu lẻ; lỗi thật (đếm thiếu, suy luận hai bước, thiếu «sáng»/phép tính); game [Đài Quan Sát Mười Điểm](https://claude.ai/artifact/2ueyKqVQ78HjXzKp4WgATZ) 8 chặng 116 câu (2 chặng LEVEL UP) + 6 nút tải PDF.
- [bool-math-tuan-5-8-tien-do-va-game.md](cong-viec/bool-math-tuan-5-8-tien-do-va-game.md) — Math phiếu tiếng Việt tuần 5–8 (ingest 2/11/2026): lỗi thật (nhân/chia, thứ tự phép tính, gà–thỏ, đọc kĩ đề tiền, đơn vị thời gian) + game Kho Báu Hoàng Gia Toán 5 chặng (401 câu).
- [bool-math-tuan-9-tien-do-va-game.md](cong-viec/bool-math-tuan-9-tien-do-va-game.md) — Math tuần 9 (ingest 7/11/2026): lỗi thật (nhiều hơn/ít hơn bị đảo, thiếu đơn vị, tờ 300 đồng, trừ liên tiếp chép sai số) + game Đảo Ngọc Thuyền Giấy (3 chặng, 112 câu, có hình).
- [bool-science-tuan-1-9-tien-do.md](cong-viec/bool-science-tuan-1-9-tien-do.md) — Science Cambridge Stage 2 (ingest 17/11/2026, thi **8/12**): 23 phiếu 11/8–8/11, điểm 169/194 (21/22, 9/10, 7/10, 20/20, 11/17, 15/25, 28/30, 23/25, 20/20, 15/15), lỗi thật (natural/made đảo ngược, ghép property 4/12, reversible, mũi tên đổi hướng), **bản đồ phủ** 3 chủ đề (chưa có: Keeping healthy trống, Teeth chưa chấm). Game tuần 8–9 đã dựng 18/11 (xem dòng dưới).
- [bool-lich-tuan-2026-11-16.md](cong-viec/bool-lich-tuan-2026-11-16.md) — Lịch tuần 16–22/11 theo tờ lịch dán tường của Bool + mốc thi học kỳ I (Nói từ 25/11, TIMO quốc gia CN 6/12, Toán 7/12, Science 8/12, Anh 9/12); [trang xem nhanh](https://claude.ai/artifact/Q5ATd1AYvKo4hPBMpBpTKq).
- [bool-chien-luoc-on-hk1-cam-17-11-9-12.md](cong-viec/bool-chien-luoc-on-hk1-cam-17-11-9-12.md) — **Chiến lược ôn HK1 Cam** (17/11): mục tiêu TOP 1% = 0 lỗi ngớ ngẩn, 5 pha đến thi Toán–Văn 4/1/2027, phân bổ khối, đề xuất game (chờ duyệt).
- [bool-lich-tuan-2026-11-16-v2.md](cong-viec/bool-lich-tuan-2026-11-16-v2.md) — Lịch tuần 16–22/11 **bản 2** (áp từ 18/11, ngủ 22h, Sổ lỗi ngớ ngẩn); [trang dán tường](https://claude.ai/artifact/EUp5JQsc6jFz52gJT9RJM6).
- [bool-lich-tuan-2026-11-16-v3.md](cong-viec/bool-lich-tuan-2026-11-16-v3.md) — Lịch tuần 16–22/11 **bản 3** (áp từ T5 19/11, đối chiếu KHHT tuần 11; Artifact cùng link bản 2).
- [bool-lich-tuan-2026-11-23-v1.md](cong-viec/bool-lich-tuan-2026-11-23-v1.md) — Lịch tuần 23–29/11 **(nháp 23/11, chờ Duyên duyệt)**: T2–T3 nghỉ (T3 picnic), target mỗi tuần, mẫu review cuối ngày, thi thử TIMO CN 29/11; Toán–Văn giả định thi T2 4/1/2027.
- [bool-ket-qua-kiem-tra.md](cong-viec/bool-ket-qua-kiem-tra.md) — Nhật ký điểm số + đánh giá mạnh/yếu qua từng lần kiểm tra (mọi môn), đồng bộ danh sách link game với Sheet trên Drive.

## Khái niệm

- [bool-tu-vung-ngu-phap-unit2-tieng-anh.md](khai-niem/bool-tu-vung-ngu-phap-unit2-tieng-anh.md) — Từ vựng nghề nghiệp/giới từ vị trí + ngữ pháp Unit 2 (sở hữu cách, hiện tại đơn, there is/are), tổng hợp từ 21 worksheet thực tế + Workbook Cambridge Stage 2.
- [bool-math-tien-te-lich-lam-tron-kien-thuc-tuan-8.md](khai-niem/bool-math-tien-te-lich-lam-tron-kien-thuc-tuan-8.md) — Math Stage 2: tiền Mỹ, lịch/viết ngày, số bằng chữ, làm tròn, tách số, tally–nhân–chia, đo lường (tuần 6–8).
- [bool-math-giua-ky-1-danh-gia-de-thi-va-kien-thuc.md](khai-niem/bool-math-giua-ky-1-danh-gia-de-thi-va-kien-thuc.md) — Đánh giá đề Toán giữa kì I (12 câu) + quy tắc cần chắc: giờ chiều, lịch/tuần sau, thẳng hàng, đếm hình, khuyến mại.
- [bool-math-so-trong-pham-vi-100-nhieu-it-hon-kien-thuc-tuan-9.md](khai-niem/bool-math-so-trong-pham-vi-100-nhieu-it-hon-kien-thuc-tuan-9.md) — Toán tuần 9: các số trong phạm vi 100, nhiều hơn/ít hơn, tên gọi các số, tờ tiền, trừ liên tiếp, lập số.
- [bool-science-cam-stage2-kien-thuc-hk1.md](khai-niem/bool-science-cam-stage2-kien-thuc-hk1.md) — Science Stage 2: Forces and movement, Getting materials right, Humans and animals grow — định nghĩa kiểu lớp 2, từ vựng Anh–Việt, bảng property/natural–made/reversible/tháp thực phẩm/3 loại răng, đáp án suy từ sách + phiếu.
- [bool-science-tuan-8-9-tien-do-va-game.md](cong-viec/bool-science-tuan-8-9-tien-do-va-game.md) — Science tuần 8–9 (Keeping healthy + Teeth, thi 8/12): game **Smile Clinic** (18/11) 9 chặng 158 câu, trong đó 3 chặng kiểm tra từ vựng phủ đủ thông báo HK1 + bảng tuần 8; phiếu Week 8 cô chấm 30/31 (mất butter), Week 9 chưa chấm. Link https://claude.ai/artifact/4N5gpV3i8mu4qN1gWxDQkv.
- [bool-science-tuan-10-tien-do-va-game.md](cong-viec/bool-science-tuan-10-tien-do-va-game.md) — Science tuần 10 (18/11): Unit 4 Check Your Progress 29/34, game **Sprout Lab** (8 chặng, 140 câu).
- [bool-science-tuan-11-tien-do-va-game.md](cong-viec/bool-science-tuan-11-tien-do-va-game.md) — Science tuần 11 (18/11): ôn Unit 2 Forces (chưa chấm), game **Rocket Launch Pad** (8 chặng, 133 câu).
- [bool-science-keeping-healthy-teeth-kien-thuc-tuan-8-9.md](khai-niem/bool-science-keeping-healthy-teeth-kien-thuc-tuan-8-9.md) — Kiến thức chuẩn 4.4 + 4.5: tháp thức ăn, ốm đau/giữ sạch, 3 loại răng, danh sách từ vựng HK1.
- [bool-math-phep-chia-tien-viet-thoi-gian-kien-thuc-tuan-5-8.md](khai-niem/bool-math-phep-chia-tien-viet-thoi-gian-kien-thuc-tuan-5-8.md) — Toán lớp 2 tuần 5–8: phép chia, thứ tự phép tính, tiền Việt Nam (100–1000 đồng), thời gian/lịch, cộng trừ.
- [gen-bool.md](khai-niem/gen-bool.md) — Hồ sơ giải mã gen: các gen đáng chú ý + khuyến nghị lối sống theo độ tuổi (nguồn coaching tiêu dùng, không phải xét nghiệm lâm sàng). Xem thêm: [hub Bool](../bool.md).
