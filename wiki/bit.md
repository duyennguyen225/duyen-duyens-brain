# Hub: Bit

Trang gom nhóm — không phải danh mục thứ 5. Bit là con trai lớn của Duyên (lớp 5); các trang
liên quan tới Bit vẫn nằm đúng 4 danh mục thường (Khái niệm/Quy trình/Công việc/Sản phẩm) như
mọi chủ đề khác trong vault gốc, chỉ được đánh dấu bằng tiền tố file `bit-` và liệt kê lại ở đây
để dễ thao tác theo chủ đề. Nguồn thô liên quan gom ở [`raw/bit/`](../raw/bit/).

Quy ước: mỗi khi tạo/cập nhật một trang `bit-*.md` ở bất kỳ danh mục nào, thêm/cập nhật link ở
đây.

Nguồn Drive: dữ liệu của Bit chủ yếu sống trên Google Drive, folder gốc "Bit"
(id `1zI5XReqg56u4Z1Gvtw2JApHAFPPha8BN` khi dùng connector MCP). Mọi thao tác đọc/tổng hợp cho chủ
đề Bit chỉ giới hạn trong cây thư mục này. Khi ingest, snapshot nội dung Drive vào `raw/bit/` (đặt
tên theo ngày), không sửa file gốc trên Drive.

**3 cách đọc/ghi Drive** (dùng cách nào tuỳ tình huống):
1. **Connector MCP** (`mcp__claude_ai_Google_Drive__*`) — cần phiên đã kết nối; từng bị "session
   expired" không tự phục hồi được (25-26/9/2026, có thể do đổi tài khoản Google) — khi gặp lỗi này,
   không tự thử reconnect lặp lại nhiều lần, thử cách 2 (đọc) hoặc cách 3 (ghi).
2. **Mount Google Drive Desktop cục bộ** — trên máy này (thư mục làm việc gốc "Sieu Thi VW Online"),
   Google Drive đồng bộ sẵn tại `G:\My Drive`, trong đó `G:\My Drive\Bit\` = đúng folder "Bit" ở
   trên. Đọc thẳng bằng Read/Bash như file thường (ví dụ
   `Read("/g/My Drive/Bit/Toán_MathSpace/...")`), không cần connector, ổn định hơn nhiều — nhưng
   CHỈ ĐỌC được (file Google-native như Sheet chỉ là file trỏ cục bộ, không sửa được qua đường này).
3. **Composio** (`config/composio.py`, entity `duyen-brain`) — dùng khi cần GHI (đặc biệt Google
   Sheet gốc, ví dụ Sheet "Game Ôn Tập - Bit" dưới đây) mà connector MCP đang lỗi. Cách dùng:
   `from config.composio import execute_tool; execute_tool("GOOGLESHEETS_BATCH_UPDATE", {...})`.
   Thiết lập lần đầu 27/9/2026 (copy nguyên khung từ project "AI agent"/Vietwise, xem comment đầu
   file `config/composio.py`) — **`config/`, `.env`, `requirements.txt` ở gốc vault KHÔNG PHẢI
   rác**, đừng `git clean`/xoá khi dọn dẹp. `.env` chứa `COMPOSIO_API_KEY` (dùng chung tài khoản đã
   có) + `COMPOSIO_ENTITY_ID=duyen-brain` (đã gitignore, không commit).
   Cả 2 cách đọc và ghi này được dùng lần đầu 26-27/9/2026 khi connector lỗi — xem
   [raw/bit/2026-09-26-mathx-dap-an-chinh-thuc-drive-snapshot.md](../raw/bit/2026-09-26-mathx-dap-an-chinh-thuc-drive-snapshot.md).

Ngược lại, có 1 file trên Drive do AI ghi (ngoại lệ duy nhất) —
[Game Ôn Tập - Bit](https://docs.google.com/spreadsheets/d/19LzAJ03FBiEzv5tzsyO_d9IbK9GaHECWckzfwKLydmU/edit)
(Google Sheet, folder gốc "Bit") — chỉ gom link game ôn tập tương tác cho Bit tự mở chơi, không
cần vào vault. Điểm số/kết quả + đánh giá mạnh-yếu từng lần kiểm tra chuyển hẳn về vault (không còn
trên Drive nữa, vì Sheet không sửa/thêm dòng an toàn được) — xem
[[bit-ket-qua-kiem-tra]] (trang này cũng đồng bộ lại link game để xem link + đánh giá cùng chỗ).
Cập nhật cả 2 nơi mỗi khi dựng thêm game mới hoặc có kết quả kiểm tra (xem skill
`game-hoa-bai-hoc`).

## Công việc

- [van-next-nobel.md](van-next-nobel.md) — **Hub Văn Next Nobel** (lớp Văn G1C, 26/10): kho kiến thức 16 buổi + tăng cường + game Phòng Thi Văn (buổi 15, buổi 16, kể chuyện sáng tạo) có đồng hồ.
- ⭐ [bit-chien-luoc-tong-the.md](cong-viec/bit-chien-luoc-tong-the.md) — **Tầng trên cùng (bản 2, 27/9)**: 2 mũi nhọn song song DGS + CLC, trục lõi "Tư duy & Giọng riêng" (Speed Rounds, nhật ký, câu chuyện chữ ký), 5 giai đoạn + 5 cổng quyết định, chỉ số từng giai đoạn, ngân sách tải, sổ rủi ro, phân vai/model agent. Các trang dưới là kho dữ kiện.
- **[bit-profile-hoc-bong-nguyen-lieu.md](cong-viec/bit-profile-hoc-bong-nguyen-lieu.md) — Portfolio PV học bổng IB 12/12** — [PDF 10 trang](https://drive.google.com/file/d/124RULBrayD1kfNmGnpIgzg-NiCEdgo3o/view), [Sheet 53 giải](https://docs.google.com/spreadsheets/d/1c9-1kZDaxwXs_KirVJAU5701PFiAlv58xL1nr4-12hs/edit), hướng dẫn nói [3–5'](../production/bit-ib-portfolio-chia-se-3-5-phut.md).
- **[bit-dgs-phong-van-vong-2.md](cong-viec/bit-dgs-phong-van-vong-2.md) — Phỏng vấn DGS vòng 2, T2 7/12 19:30** (Bit qua vòng 1) · lịch [30/11](cong-viec/bit-lich-tuan-2026-11-30.md), [7/12](cong-viec/bit-lich-tuan-2026-12-07.md).
- **[bit-dgs-cau-hoi-truoc-khi-ngu.md](cong-viec/bit-dgs-cau-hoi-truoc-khi-ngu.md) — Bộ câu hỏi trước khi ngủ, 3 chặng** (5/12): luận đã viết · gia đình/người thân · tưởng tượng-nhìn ra thế giới. Artifact dùng mỗi tối: [Trước Khi Ngủ, Hỏi Bit](https://claude.ai/artifact/UpQE9T6A7RQB3L7U9DWBjE).
- [bit-ke-hoach-thi-lop-6-clc.md](cong-viec/bit-ke-hoach-thi-lop-6-clc.md) — Mục tiêu thi lớp 6 CLC, hồ sơ Bit + 5 trường mục tiêu đã có, đang chờ xác nhận phạm vi trước khi dựng roadmap.
- [bit-tkb-tuan-chuan.md](cong-viec/bit-tkb-tuan-chuan.md) — TKB tuần đã dọn gọn (khung cố định + lịch mốc thi tổng hợp), bản nháp chờ Duyên verify.
- [bit-roadmap-on-luyen.md](cong-viec/bit-roadmap-on-luyen.md) — Roadmap ôn luyện chia theo 8 chặng thi (neo vào mốc thi thật, mức dồn sức 1-5/chặng), dùng làm nguồn cho lịch tự động.
- [bit-lich-duyen-lam-game.md](cong-viec/bit-lich-duyen-lam-game.md) — **Lịch của DUYÊN** (không phải của Bit): ngày nào cập nhật phiếu bài + dựng game môn nào; hạn Duyên vs hạn Bit; slot Vietwise 20'/ngày (21/10).
- [bit-lich-tuan-2026-10-05.md](cong-viec/bit-lich-tuan-2026-10-05.md) — Lịch tuần 5-11/10 (chốt 7/10). Mỗi tuần một trang riêng.
- [bit-lich-tuan-2026-10-26.md](cong-viec/bit-lich-tuan-2026-10-26.md) — **Lịch tuần 26/10-1/11 (sơ bộ)** · [bit-moc-chay-den-het-thang-11-2026.md](cong-viec/bit-moc-chay-den-het-thang-11-2026.md) — **mốc đến hết T11**.
- [bit-lich-tuan-2026-10-19.md](cong-viec/bit-lich-tuan-2026-10-19.md) — Lịch tuần 19-25/10.
- [bit-lich-tuan-2026-10-12-v2.md](cong-viec/bit-lich-tuan-2026-10-12-v2.md) — **Lịch tuần 12-18/10, bản v2 (15/10)**.
- [bit-lich-tuan-2026-10-12.md](cong-viec/bit-lich-tuan-2026-10-12.md) — Lịch tuần 12-18/10 (nháp v1, lịch sử).
- [bit-tkb-tuan-chuan-v2.md](cong-viec/bit-tkb-tuan-chuan-v2.md) — Khung cố định v2 (7/10: Present 45', Piano nghỉ, bóng rổ T3/T4/T6). v1 giữ nguyên.
- [bit-lich-tuan-luu-tru.md](cong-viec/bit-lich-tuan-luu-tru.md) — Lưu trữ lịch tuần đã qua (không xoá lịch cũ — skill lập lịch chuyển ngày đã qua vào đây).
- [bit-thoi-gian-bieu-hien-tai.md](cong-viec/bit-thoi-gian-bieu-hien-tai.md) — Trang sống: thời gian biểu tuần hiện tại, do skill `bit-lich-trinh` tự sinh/cập nhật mỗi tối Chủ nhật + khi có việc phát sinh.
- [bit-mathspace-tien-do.md](cong-viec/bit-mathspace-tien-do.md) — Toán MathSpace (ôn Toán CLC): bộ tài liệu 38+ PDF trong Drive, tiến độ tới Q2 buổi 5 (17/9), điểm minitest đang chờ. 2 game: "Trạm Vũ Trụ Toán" (3 trạm/13 đề, giữa kì I) và "Ngân Hàng Vũ Trụ" (8 đề/72 câu, Tỉ số % Chuyên đề 2, mới 30/9 — có câu tự điền + tự luận tự chấm).
- [bit-mathspace-cd3-buoi-1-2-tien-do.md](cong-viec/bit-mathspace-cd3-buoi-1-2-tien-do.md) — **MathSpace CĐ3 buổi 1–2** (ingest 28/10): nhận xét cô Yến, bài làm thật của Bit, việc còn mở, game "Tinh Vân Tam Giác" (3 chặng, barem tự chấm, Châu Ngọc).
- [bit-mathspace-cd3-buoi-3-4-tang-cuong-tien-do.md](cong-viec/bit-mathspace-cd3-buoi-3-4-tang-cuong-tien-do.md) — **MathSpace CĐ3 buổi 3 (5/11), buổi 4 (12/11) + tăng cường** (ingest 17/11): hình thang P1–P2, ôn tỉ số, minitest 5/11, bài làm thật 16/11, game thêm 5 chặng (đề cũ y hệt + đề mới).
- [bit-mathspace-cd3-buoi-5-hinh-tron-tien-do.md](cong-viec/bit-mathspace-cd3-buoi-5-hinh-tron-tien-do.md) — **MathSpace CĐ3 buổi 5** (ingest 26/11): hình tròn + chữa BTVN buổi 4, bài làm thật của Bit (sai bài 2, 6), game v4 (4 chặng, bài giải theo bước, PDF in làm bổ), lỗi it.n đã sửa
- [bit-up-english-tien-do.md](cong-viec/bit-up-english-tien-do.md) — Tiến độ khoá Tiếng Anh tại trung tâm Up: đã học 10 buổi (Phonetics → Tenses → Passive voice → Day 10 ôn tổng hợp thi thật). 2 game ôn tập riêng: "Trạm Kiểm Soát Anh Ngữ" (Day 1-9, chưa biết kết quả KTTD1) và "Trạm Chinh Phục Day 10-11" (mới, 8 trạm/18 đề Dễ→Khó cho Day 10-11).
- [bit-khoa-hoc-hk1-on-tap.md](cong-viec/bit-khoa-hoc-hk1-on-tap.md) — Khoa học 5 (tiếng Việt), ôn cuối HK1: trang SGK từng câu đề cương, câu Bit làm sai, game Trạm Năng Lượng Xanh, 3 đề PDF.
- [bit-su-dia-hk1-on-tap.md](cong-viec/bit-su-dia-hk1-on-tap.md) — Lịch sử và Địa lí 5, ôn cuối HK1 (thi 29/12/2026): trang SGK từng câu đề cương, game Hành Trình Đất Việt, 2 đề PDF.
- [bit-up-english-day01-14-on-tap.md](cong-viec/bit-up-english-day01-14-on-tap.md) — Up English Day 1–14: điểm thật (tiến độ 1: 6,40), lộ trình 1–10/1/2027, game Hành Trình 14 Trạm 10 chặng 328 câu.
- [bit-up-english-day15-day16-tien-do.md](cong-viec/bit-up-english-day15-day16-tien-do.md) — **Up English Day 15 + 16** (ingest 29/10): giới từ + 2 đề thi thử (Day 15), liên từ + hòa hợp chủ–vị + notes (Day 16), bài về nhà, việc đang mở, khoảng trống Day 12-14.
- [bit-up-english-day15-23-on-tap.md](cong-viec/bit-up-english-day15-23-on-tap.md) — Up English Day 15–23: điểm yếu, lộ trình ôn 27–31/12, kiểm 3 link viết lại câu.
- [bit-pet-chien-luoc-on-1-tuan-9-14-11.md](cong-viec/bit-pet-chien-luoc-on-1-tuan-9-14-11.md) — **PET 14/11 (9/11)**: chiến lược ôn 1 tuần + lịch [[bit-lich-tuan-2026-11-09-v2]]; cấu trúc đề/điểm/kỹ thuật ở [[bit-pet-b1-cau-truc-de-diem-dat-va-ky-thuat]].
- [bit-english-5ci8-tuan-6-7-tien-do-va-game.md](cong-viec/bit-english-5ci8-tuan-6-7-tien-do-va-game.md) — **English 5CI8 tuần 6-7 (WISH)** (8/11): 4 phiếu cô chấm, game Sao Băng Ước Nguyện (9 chặng, 162 câu); kiến thức + lỗi thật ở [[bit-english-cau-truc-wish-5ci8-tuan-6-7]].
- [bit-english-5ci8-tuan-8-va-on-hk1-tien-do-va-game.md](cong-viec/bit-english-5ci8-tuan-8-va-on-hk1-tien-do-va-game.md) — **English 5CI8 tuần 8 + ôn HK1** (19/11): phiếu Week 8 cô chấm 46/50, Vocabulary Reviewer U4–8, Grammar Review; 3 game **Pháp Sư Ngữ Pháp · Boss Cuối Week 8 · Thợ Săn Từ Vựng** (27 chặng 472 câu); ma trận phủ [[bit-english-hk1-ma-tran-phu-kien-thuc]].
- [bit-science-5ci8-tuan-9-11-on-chac-tien-do-va-game.md](cong-viec/bit-science-5ci8-tuan-9-11-on-chac-tien-do-va-game.md) — **Science 5CI8 tuần 9 + 11 (25/11)**: Week 9 Rocks/Soil, Week 11 Booklet + Reviewer (22,5/30, chưa đạt 24); 3 game "ôn chắc" (Vòng Vá, hẹn 2 ngày, Boss).
- [bit-science-5ci8-tuan-12-tien-do-va-game.md](cong-viec/bit-science-5ci8-tuan-12-tien-do-va-game.md) — **Science 5CI8 tuần 12 (ôn HK1, 17/11)**: Unit 1 + Unit 2, game Trạm Thí Nghiệm Quark (10 chặng, link https://claude.ai/artifact/9Zpf8BWHoYP1qMUZ8pzy1v); kiến thức: [[bit-science-unit-1-co-the-nguoi-unit-2-vat-chat-kien-thuc-on-hk1]].
- [bit-math-5ci8-tuan-11-revision-test-1-2-tien-do-va-game.md](cong-viec/bit-math-5ci8-tuan-11-revision-test-1-2-tien-do-va-game.md) — **Math 5CI8 tuần 11 (Revision Term Test 1 + 2, 26/11)**: phiếu 15/15 + 30/30; game Cổng Không-Thời Gian (https://claude.ai/artifact/2Xu61WLdD7QCdh3ZSwfG3o), 3 chặng 104 câu.
- [bit-up-english-day15-day16-nhan-xet-co-diem-ne-nep.md](cong-viec/bit-up-english-day15-day16-nhan-xet-co-diem-ne-nep.md) — Nhận xét cô Day 15-16: nhóm điểm của Bit (mini test 6.6-7.7, Test 2 6-7, SGK 17-20/20) và nề nếp.
- [bit-up-english-day16-mock-test-btvn.md](cong-viec/bit-up-english-day16-mock-test-btvn.md) — Phiếu BTVN Day 16 "mock test" (7 trang, ~83 ý): cấu trúc, notes liên quan; chưa có đáp án.
- [bit-up-english-game-dao-trang-ninja-day15-16.md](cong-viec/bit-up-english-game-dao-trang-ninja-day15-16.md) — **Game Đạo Tràng Ninja** (29/10): 4 chặng 193 câu ôn Day 15-16; nguồn đáp án, cách kiểm chứng, việc chờ.
- [bit-thi-thu-mathexpress-2026-12.md](cong-viec/bit-thi-thu-mathexpress-2026-12.md) — **Thi thử 3 môn CLC (MathExpress, 12/2026)**: Toán 7,25 · TV 6 · Anh 8, hạng 270/1514.
- [bit-clc-2027-chien-luoc.md](cong-viec/bit-clc-2027-chien-luoc.md) — Chiến lược ôn CLC 2027 và kho câu môn Anh (các trang `bit-anh-*`).
- [bit-ket-qua-kiem-tra.md](cong-viec/bit-ket-qua-kiem-tra.md) — Nhật ký điểm số + đánh giá mạnh/yếu qua từng lần kiểm tra (mọi môn), kèm danh sách link game hiện có. Đang chờ Duyên xác nhận 2 việc để tự động hoá ghi điểm.

## Khái niệm

- [bit-dgs-luan-tien-do-va-ho-tro.md](cong-viec/bit-dgs-luan-tien-do-va-ho-tro.md) — **Luận DGS: tiến độ & hỗ trợ** (chốt 24/9): mốc Q2-Q3-Q4, quy trình gửi cô Cathy, gợi mở Q4, việc chờ phiên sau
- [bit-hoc-bong-ib-dewey-chien-luoc-va-moc.md](cong-viec/bit-hoc-bong-ib-dewey-chien-luoc-va-moc.md) · [bit-hoc-bong-ib-video-script-phan-tich-va-sua-loi.md](cong-viec/bit-hoc-bong-ib-video-script-phan-tich-va-sua-loi.md) (script Bit 11/11) · [bit-hoc-bong-ib-video-ke-hoach-trien-khai.md](quy-trinh/bit-hoc-bong-ib-video-ke-hoach-trien-khai.md) — **Học bổng IB-MYP Dewey (8/11)**: chiến lược, mốc (video 11/11, PV 12/12), kế hoạch video. Nguồn thô `raw/bit/2026-11-08-hoc-bong-ib-dewey-*`.
- [bit-dgs-tim-gi-o-mot-dua-tre.md](khai-niem/bit-dgs-tim-gi-o-mot-dua-tre.md) — **Tóm tắt 1 trang**: DGS tìm gì ở một đứa trẻ (đọc trước khi chấm/làm rõ luận).
- [bit-dgs-tieu-chi-chon-loc-va-luan.md](khai-niem/bit-dgs-tieu-chi-chon-loc-va-luan.md) — **Hồ sơ DGS**: định hướng 3C của trường, tiêu chí chọn lọc theo từng vòng, 10 tiêu chí làm nổi bật trong luận của Bit + ma trận 6 câu + đánh giá 3 bài Q1-Q3 của Bit + nhận xét cô Cathy + outline Q4 (cập nhật 2026-09-24); mục 10 (2026-10-01): chân dung + 4 giá trị, đánh giá Q1-Q5, bảng phân bổ 6 câu form 2026.
- [bit-mathspace-toan-lop-5-dang-bai-va-phuong-phap.md](khai-niem/bit-mathspace-toan-lop-5-dang-bai-va-phuong-phap.md) — **Toán MathSpace lớp 5**: bản đồ 2 chuyên đề (phân số/hỗn số/lời văn; số thập phân/%), chìa khoá từng dạng (khử liên tiếp, 3 dạng hai tỉ số, công việc chung, tỉ lệ), nguồn đề thi thật.
- [bit-mathspace-cd3-dien-tich-tam-giac-kien-thuc.md](khai-niem/bit-mathspace-cd3-dien-tich-tam-giac-kien-thuc.md) — **MathSpace CĐ3** (28/10): diện tích + tỉ số diện tích tam giác — công thức, mẫu bài, kỹ thuật nối thêm đường, lỗi thật của Bit (đơn vị, quên ×2, tỉ lệ đáy, dấu phẩy).
- [bit-mathspace-cd3-hinh-thang-va-on-ti-so-kien-thuc.md](khai-niem/bit-mathspace-cd3-hinh-thang-va-on-ti-so-kien-thuc.md) — **MathSpace CĐ3** (17/11): diện tích hình thang, 3 mẫu tăng/giảm diện tích, 3 tính chất hai đường chéo, ôn tỉ số kép; lỗi quên chia 2.
- [bit-mathspace-cd3-hinh-tron-kien-thuc.md](khai-niem/bit-mathspace-cd3-hinh-tron-kien-thuc.md) — **MathSpace CĐ3 buổi 5** (26/11): hình tròn — công thức (bán nguyệt/quạt/nửa lá), mẫu bài, cách cô trình bày từng bước, lỗi thật của Bit (đổi cm²→m², đường kính↔bán kính, phép nhân)
- [bit-ngu-phap-ngu-am-tieng-anh.md](khai-niem/bit-ngu-phap-ngu-am-tieng-anh.md) — Lý thuyết ngữ âm (IPA) + bảng các thì động từ + câu bị động + cấu trúc viết lại câu (sentence transformation), tổng hợp từ giáo trình Up English.
- [bit-gioi-tu-cum-dong-tu-day15.md](khai-niem/bit-gioi-tu-cum-dong-tu-day15.md) — Giới từ & cụm động từ Day 15 (mini test 35 câu + WSC trang 59-63, 111).
- [bit-hoa-hop-chu-ngu-dong-tu.md](khai-niem/bit-hoa-hop-chu-ngu-dong-tu.md) — Hòa hợp chủ ngữ – động từ: 11 quy tắc Day 16 + cách làm nhanh.
- [bit-danh-tu-dem-duoc-khong-dem-duoc.md](khai-niem/bit-danh-tu-dem-duoc-khong-dem-duoc.md) — Danh từ đếm được/không, đơn vị đếm, same noun–different meaning, noun + noun; đáp án SGK trang 88.
- [bit-up-english-day16-notes-23-muc.md](khai-niem/bit-up-english-day16-notes-23-muc.md) — 23 cụm/từ notes Day 16: phiên âm, nghĩa, ví dụ, trọng âm, liên hệ phiếu BTVN.
- [bit-up-english-day15-btvn-2-de-thi-thu-dap-an.md](khai-niem/bit-up-english-day15-btvn-2-de-thi-thu-dap-an.md) — BTVN Day 15: Test 1 UMS + Test 2 NKSP, khoá chính thức của cô, điểm ngữ pháp từng câu.
- gen-bit.md (riêng tư, `rieng-tu/`) — Hồ sơ giải mã gen: các gen đáng chú ý + khuyến nghị lối sống theo độ tuổi (nguồn coaching tiêu dùng, không phải xét nghiệm lâm sàng). Xem thêm: [hub Bit](../bit.md).
- [bit-dgnl-anh-phan-tich-va-kho-cau-hoi.md](khai-niem/bit-dgnl-anh-phan-tich-va-kho-cau-hoi.md) — ĐGNL Anh: phân tích đề năm ngoái, điểm nổi bật theo dạng, 8 chủ đề thời đại + câu hỏi làm sâu + keyword, thẻ memo (15/10).
- [bit-dgnl-van-tieu-chi-va-kho-cau-hoi.md](khai-niem/bit-dgnl-van-tieu-chi-va-kho-cau-hoi.md) — ĐGNL Văn: mục tiêu/tiêu chí [SL], cách làm nổi bật 30', 7 chủ đề góc Việt Nam + câu hỏi, thẻ memo (15/10).
- [bit-dgnl-toan-tieu-chi-va-kho-cau-hoi.md](khai-niem/bit-dgnl-toan-tieu-chi-va-kho-cau-hoi.md) — ĐGNL Toán: tiêu chí [SL] theo Riverdale, lỗi bất cẩn, chuyên đề × mức Bit, 12 bài luyện có đáp án, thẻ memo (15/10).
- [bit-dgnl-focus-3-mon-va-ke-hoach-thi-thu.md](khai-niem/bit-dgnl-focus-3-mon-va-ke-hoach-thi-thu.md) — **Focus Anh/Văn/Toán cho ĐGNL 18/10 + kế hoạch thi thử bấm giờ 2 đợt + Radar nhanh** (15/10). Thẻ: [production/bit-dgnl-radar-nhanh-the-de.md](../production/bit-dgnl-radar-nhanh-the-de.md).
- [bit-dgs-dgnl-phan-tich-de-3-nam-va-ren-viet.md](khai-niem/bit-dgs-dgnl-phan-tich-de-3-nam-va-ren-viet.md) — **Đề ĐGNL DGS 3 lứa** (1/10): 4 dạng câu, 3C ẩn trong câu hỏi, chìa khoá chấm, 7 mảng đời sống, 6 bài rèn viết gọn, đề luyện, lịch đến 18/10. Nguồn: [raw 2026-10-01](../raw/bit/2026-10-01-dgs-tong-hop-review-de-thi-3-nam-drive-snapshot.md).
- [bit-dgs-goc-re-truong.md](khai-niem/bit-dgs-goc-re-truong.md) — **Gốc rễ DGS** (28/9): DGS = Delta Global School; nhà sáng lập Sonnenberg + Ms. Nga Tran; chữ "Delta" = sự chuyển hoá của mỗi đứa trẻ; mô hình gốc Riverdale (giáo dục nhân cách); học bổng theo hoàn cảnh; hàm ý để Bit kể "delta" của chính mình.
- [bit-ho-so-ca-nhan-hoa.md](khai-niem/bit-ho-so-ca-nhan-hoa.md) — **Hồ sơ cá nhân hoá** (27/9): màu yêu thích (xanh lá/vàng/đỏ/xanh dương), cá tính "cool boy", chủ đề/nhân vật yêu thích (Dragon Ball, Ninjago/Lloyd, Pokémon, vũ trụ, Robotic) — dùng linh động khi chọn theme/icon cho game mới. **Bộ thiết kế game dùng chung** (27/9): màu, font, icon sở thích thật, lên cấp theo đai Karate, nhạc 8-bit — code ở `production/bit-game-kit.js`.

## Quy trình

- [bit-quy-trinh-len-lich-va-muc-tieu.md](quy-trinh/bit-quy-trinh-len-lich-va-muc-tieu.md) — Vòng lặp cung cấp thông tin → verify lịch → đặt mục tiêu tuần/ngày → reflection ngày/tuần/tháng.
- [bit-quy-trinh-dieu-phoi-chien-luoc.md](quy-trinh/bit-quy-trinh-dieu-phoi-chien-luoc.md) — 5 lớp pipeline chiến lược → hành động + phân việc 3 bên (Duyên quyết / tớ làm trực tiếp / agent nền) + nguyên tắc escalate.
- [bit-luan-q2-buoi-hoi-chan-dung.md](quy-trinh/bit-luan-q2-buoi-hoi-chan-dung.md) — Kịch bản buổi hỏi chân dung cho câu 2 luận DGS (8/10): hỏi Bit trước, soát giá trị sau.
- [bit-luan-q3-buoi-hoi-va-luyen-ke.md](quy-trinh/bit-luan-q3-buoi-hoi-va-luyen-ke.md) — Câu 3 luận DGS (lý do hợp DGS): khung 3 mảnh A-B-C, câu hỏi nối, bảng luyện kể phỏng vấn 3 cảnh; chốt nội dung 9/10 (9/10).
- [bit-luan-q4-buoi-hoi-gia-dinh.md](quy-trinh/bit-luan-q4-buoi-hoi-gia-dinh.md) — Kịch bản buổi hỏi Bit cho câu 4 luận DGS (gia đình): Karate + gia đình đồng hành, chuyển chuyện Covid/mẹ cắt từ sang Q5 (9/10).
- [bit-luan-q6-buoi-hoi-uoc-mo.md](quy-trinh/bit-luan-q6-buoi-hoi-uoc-mo.md) — Kịch bản buổi hỏi Bit cho câu 6 luận DGS (ước mơ, tháp, việc đã làm): chấm ~6/10, nhận bàn giao Q2 + Q4, câu "fight" cần Bit tự giải thích
- [bit-luan-6-cau-cau-hoi-lam-sau-tuan-12-10.md](quy-trinh/bit-luan-6-cau-cau-hoi-lam-sau-tuan-12-10.md) — Tổng hợp cả 6 câu luận DGS: việc còn mở trong bài + câu hỏi làm sâu cho phỏng vấn tuần 12/10 (13/10)
- [bit-luan-q5-buoi-hoi-kho-khan.md](quy-trinh/bit-luan-q5-buoi-hoi-kho-khan.md) — Kịch bản buổi hỏi Bit cho câu 5 luận DGS (khó khăn/Covid, 9/10): đào cảnh thật, chọn 1 chuyện, dọn trùng với Q4
- [bit-tuong-tac-gia-tri-that-tro-chuyen-bo-me.md](quy-trinh/bit-tuong-tac-gia-tri-that-tro-chuyen-bo-me.md) — Giai đoạn "tương tác tạo giá trị thật" từ 8/10 (phần trò chuyện bố mẹ–Bit): 8 cổng chủ đề từ giá trị DGS, xếp vào các tối 8-18/10, bản đề xuất chưa từng chạy/chưa duyệt. Bản dùng thật, gộp lại theo 3 chặng: [bit-dgs-cau-hoi-truoc-khi-ngu.md](../cong-viec/bit-dgs-cau-hoi-truoc-khi-ngu.md) (5/12).
- [gia-dinh-giao-tiep-cam-xuc.md](quy-trinh/gia-dinh-giao-tiep-cam-xuc.md) — Bản nháp quy tắc giao tiếp/cảm xúc giữa Bit-Bool-ba mẹ, chờ Duyên góp ý. Xem thêm: [hub Bool](bool.md).

## Production (thành phẩm chia sẻ ra ngoài)

- [bit-master-schedule.md](../production/bit-master-schedule.md) — Master Schedule ổn định (khung
  tuần + toàn bộ mốc thi + thứ tự ưu tiên trường + nguyên tắc cố định), chỉ đổi khi có thay đổi
  chiến lược/mốc mới. Có bản Google Sheet song song trên Drive.

## Sản phẩm

- [bit-so-sanh-truong-clc.md](san-pham/bit-so-sanh-truong-clc.md) — So sánh 5 trường CLC/quốc tế đang nhắm tới: cấu trúc thi, điểm chuẩn/tỷ lệ chọi, học phí, mức độ ứng dụng AI. Có cảnh báo quan trọng: Ams đã dừng tuyển lớp 6.
- [bit-diem-chuan-3-nam-va-de-thi.md](san-pham/bit-diem-chuan-3-nam-va-de-thi.md) — Điểm chuẩn 3 năm gần nhất + link đề thi từng năm (NTT, Cầu Giấy, NKSP, Ams).
- [bit-master-info-truong-clc.md](san-pham/bit-master-info-truong-clc.md) — **Trang tham chiếu chính**: hồ sơ đầy đủ 5 trường mục tiêu (điều kiện dự thi, cấu trúc thi, điểm chuẩn, điểm ưu tiên, ưu điểm, đề thi).
- [bit-truong-thcs-cambridge-ha-noi.md](san-pham/bit-truong-thcs-cambridge-ha-noi.md) — Trường THCS Hà Nội có Cambridge: 28 trường, 4 cụm, chấm điểm và đề xuất (29/12/2026), kèm Sheet và artifact.
- [bit-tai-nguyen-luyen-thi-up-english.md](san-pham/bit-tai-nguyen-luyen-thi-up-english.md) — 9 đề luyện online (Google Form) + bài tập bổ trợ ngữ pháp (test-english.com) đi kèm khoá Up English.

- [bit-cambridge-hk1-noi-dung-on-tap-va-lich-thi.md](cong-viec/bit-cambridge-hk1-noi-dung-on-tap-va-lich-thi.md) — **Cambridge HK1 5CI: nội dung ôn + lịch thi (17/11)**: Nói từ 25/11 · Toán 7/12 · Science 8/12 · Anh LRW 9/12; từ vựng/ngữ pháp/chủ đề 3 môn; vault đã có gì, thiếu gì.
- [bit-chien-luoc-on-hk1-cambridge-17-11-9-12.md](cong-viec/bit-chien-luoc-on-hk1-cambridge-17-11-9-12.md) — **Chiến lược ôn HK1 Cam 17/11→9/12**: 4 vòng (đo → Speaking → thi thử → taper), khối tuần mẫu giữ UP-ENG/MathSpace/Next Nobel, Memohack + nến + 30' game mỗi ngày; câu hỏi chờ Duyên.
- [bit-lich-demo-on-toan-van-sau-hk1-cam-10-12-3-1.md](cong-viec/bit-lich-demo-on-toan-van-sau-hk1-cam-10-12-3-1.md) — **Demo lịch ôn Toán–Văn 10/12→3/1** (thi đề chung dự đoán sau Tết dương lịch): 4 pha, khung tuần, nội dung ưu tiên; chờ phạm vi + ngày thi.
- [bit-lich-tuan-2026-11-16.md](cong-viec/bit-lich-tuan-2026-11-16.md) — **Lịch tuần 16–22/11 (v1, 17/11)**: Speaking Cam xong trong tuần, củng cố MathSpace + UP-ENG, 30' game + Memohack/nến mỗi ngày.
- [bit-chien-luoc-su-dung-game-on-hk1.md](cong-viec/bit-chien-luoc-su-dung-game-on-hk1.md) — **Chiến lược dùng game ôn HK1 (17/11)**: nguyên tắc, ai làm gì, lộ trình dựng từng game, giờ chơi cụ thể trên lịch Bit đến 9/12.
