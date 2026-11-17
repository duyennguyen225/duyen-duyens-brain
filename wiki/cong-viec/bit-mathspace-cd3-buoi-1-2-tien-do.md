# MathSpace CĐ3 buổi 1–2 — tiến độ, bài làm thật của Bit, game "Tinh Vân Tam Giác"

Ingest ngày 28/10/2026 từ folder `Toán_MathSpace/3. CHUYÊN ĐỀ 3_DIỆN TÍCH TAM GIÁC 10 2026/Buổi 1 + Buổi 2`. Kiến thức + lỗi hay gặp: [[bit-mathspace-cd3-dien-tich-tam-giac-kien-thuc]]. Tiến độ 2 chuyên đề trước: [[bit-mathspace-tien-do]]. Nguồn thô: `raw/mathspace-cd3/` (ghi chú nguồn + nguyên văn nhận xét của cô). Hub: [Bit](../bit.md).

## Dòng thời gian
| Ngày | Buổi | Nội dung (theo nhận xét cô Yến) |
|---|---|---|
| 15/10/2026 (T5) | CĐ3 B1 | Trả + nhận xét bài kiểm tra hết CĐ2; phát sách GT Quyển 3; phiếu khởi động; học diện tích tam giác, tự luyện bài 1–10, cô chữa bài 11 (tỉ lệ diện tích) |
| 22/10/2026 (T5) | CĐ3 B2 | Nhắc lại diện tích tam giác; **tỉ số diện tích** (cô chữa nhiều bài liên tiếp); luyện bài 3-4-5 + phiếu thực hành (cô thu, chấm buổi sau) |
| 29/10/2026 | CĐ3 B3 (dự kiến, theo nhịp 7 ngày) | Folder `Buổi 3_29102026` đã có nhưng **chưa ingest**; buổi 5/11 (hình thang) và 12/11 đã ingest 17/11 → [[bit-mathspace-cd3-buoi-3-4-tang-cuong-tien-do]] |

Điểm kiểm tra hết CĐ2 cô trả 15/10: **chưa có số liệu trong vault** — hỏi Duyên khi tiện.

## Bài làm thật của Bit (đọc từ ảnh; "Đ" khoanh đỏ = đúng, "S" = sai — nét mờ có thể lệch)
**Phiếu khởi động B1 (15/10)** — 6 hình tờ 1: 42 ✓; 28 (sửa từ 88) ✓; 37,5 ✓; 16 (sửa lại sau khi gạch bài cũ) ✓; 12,5 (sửa từ 11,25) ✓; hình cuối 24 chưa có dấu chấm. Tờ 2: cô viết đáp án đỏ cho 3 hình (4, 32, 4 cm²); hình EFGH Bit ghi 30 m² (sai đơn vị).

**Sách Tài liệu chủ đề B1 (bài 1–12)**: bài 1–11 đã làm. Điểm đáng ghi: bài 3 phép tính 40 nhưng đáp số ghi **400** m² (sai); bài 7b ban đầu «ABI+ICD > AID» rồi sửa đúng «bằng nhau» (176 − 88 = 88); bài 9, 10, 11 đúng. Bài 12 chưa làm.

**BTVN B1 (12 bài)**: đúng ~8/12 — **sai bài 5** (ghi 1500, đúng 1950), **bài 7** (125, đúng 250), **bài 10** (80, đúng 40; quên ×2), **bài 11** (21cm², đúng 210; «chưa đổi đơn vị»). Bài 9 (16cm) và 12 (1512cm²) đúng đáp số. Bài 1 có chỗ sửa nên không chắc — cần Duyên xác nhận.

**Sách Tài liệu chủ đề B2**: làm bài 1, 2, 3, 4, 5, 6, 7, 8 (bài 9–15 trống, chưa tới lượt). Cô yêu cầu **viết lại** bài 3 (lời giải), bài 4 (tỉ lệ sai AC/DC → BA/BD = 2/1) và bài 5 (6,8 → 68; ảnh lần viết lại chưa đọc rõ kết quả cuối). Bài 6, 7, 8 đúng (240, 144).

**BTVN B2**: sách còn **trống hoàn toàn** (4 ảnh, 12 bài). **Phiếu thực hành B2** (cô thu 22/10): chưa có ảnh/kết quả.

## Việc còn mở (cần Duyên)
1. Điểm cô chấm phiếu thực hành B2 + bài kiểm tra hết CĐ2 (**Duyên: bổ sung sau**); ảnh BTVN B2 khi Bit làm.
2. Đáp án BTVN B2 chính thức (cô chưa gửi): vault **tự giải** 12 bài, đánh dấu "AI tự giải" ngay trong game (Duyên OK 28/10); khi cô gửi sẽ đối chiếu.
3. Xác nhận ngày buổi 3 và khi nào có tài liệu mới → ingest tiếp (làm theo skill `mathspace-ingest-buoi`).

## Game "Tinh Vân Tam Giác"
[Chơi](https://claude.ai/artifact/CW8xVVYXhFwUoPTN9Yaajm) (version 1, riêng tư — cần Share nếu mở ở thiết bị khác). Code: `production/bit-mathspace-cd3/` (`index.html` khung, `data-cd3.js` dữ liệu, `tools/real-test.js` test headless, `build-publish.py`; publish kèm `../bit-game-kit.js`).
- **4 chặng**: Buổi 1 (23 câu: 8 lý thuyết + 8 điền đáp án BTVN + 7 tự luận, 40 điểm) · **Buổi 1 — Khởi động & luyện thêm** (16 câu, 22 điểm: 12 hình Phiếu khởi động + tự luận GT B1 bài 1, 2, 5, 7; thêm 28/10 theo yêu cầu Duyên) · Buổi 2 (25 câu: 8 + 8 + 9, 50 điểm) · Nâng cao (11 câu: 3 lý thuyết + 8 tự luận thử thách, 35 điểm).
- **Phiếu khởi động 12 hình**: đáp án 42 · 28 · 37,5 · 16 · 12,5 · 24 · 30 · 20 · 4 · 18 · 32 · 4 (cm²). Cô chỉ viết đỏ đáp án hình 8–12 trên ảnh (khớp); các hình còn lại AI tự tính và đối chiếu bài Bit đã làm đúng — nhãn «AI tự giải». Đề chữ do vault viết lại từ hình (phiếu in không có lời đề); hình 6 và 12 cần giả thiết bổ sung (diện tích 3 tam giác; DM = 4, GP = 2) suy từ nhãn trên hình + đáp án Bit/cô khớp — **nếu Duyên thấy lệch với phiếu gốc, báo để sửa**.
- **Nhạc nền**: đã thay bằng nhạc mới (Duyên 28/10 chê bản cũ đơn điệu): trưởng, ấm, 112 BPM, bass nảy + pad + arpeggio + giai điệu hook có echo + trống nhẹ, nửa sau lên năng lượng. Là track `quest` trong `BitKit.Sound` (`setTrack`), game cũ vẫn dùng track `space` nên không đổi. **Chưa nghe thử bằng tai** (chỉ kiểm chạy không lỗi) — Duyên nghe và cho ý kiến.
- **Tự luận**: Bit làm trên giấy/vở → «Xem đáp án & barem» → lời giải từng bước, mỗi bước có điểm riêng (cộng lại bằng tổng điểm bài: 2–5 điểm) → Bit tick bước làm đúng, điểm tự tính → ô «điểm sau khi chấm» sửa được, bấm «Ghi điểm»; **nhập lại điểm** (khi cô chấm) bất cứ lúc nào trong lượt. Barem do vault chia theo các bước lời giải mẫu của MathX (sách không in thang điểm); các bước dấu "Đáp số + đơn vị" luôn có 0,5 điểm vì cô hay trừ ở đó.
- **Điền đáp án**: chấm tự động, **sai đơn vị là sai** (đúng số mà thiếu đơn vị thì cho đúng kèm nhắc). Câu chưa làm = 0.
- **Chốt lượt**: tổng điểm lượt (x/y và /10) lưu vào lịch sử từng chặng, không ghi đè lần trước; mở lượt mới trống. Có nút sao chép kết quả (dán vào chat để vault ghi nhận).
- **Châu Ngọc / huy hiệu** (Duyên chốt 28/10: không cần khung Vietwise, vault tự tặng là được): mỗi bài hoàn thành được 1 ngọc theo tính chất bài (Tỉnh Táo — lý thuyết/tìm lỗi; Cẩn Thận — điền đáp án, dấu phẩy, đơn vị; Bền Chí — bài nhiều bước; Kiên Nhẫn; Sáng Tạo — nối thêm đường/chia ô; Dũng Cảm — bài thử thách; Trung Thực — phiếu cô chấm). Bộ 7 tên do vault đặt theo ví dụ của Duyên (Bền Chí, Dũng Cảm…), sửa/thêm trong object `GEMS` ở `data-cd3.js` nếu muốn. Khung "châu ngọc" Vietwise chính thức vẫn chưa có ([[bit-dgs-goc-re-truong]] mục 5) nhưng không còn chặn game.
- **Nguồn đáp án**: sách MathX (buổi 1 trọn bộ; GT buổi 2) — hiện nhãn xanh; **AI tự giải** (BTVN buổi 2 mục I + bài 9; phiếu thực hành bài 2) — nhãn cam, đã kiểm tra bằng phép tính, chưa có đáp án chính thức.
- **Đã verify**: headless Chrome 400px chạy trọn luồng 3 chặng (mọi mc/fill/essay, nhập lại điểm, chốt lượt, lịch sử 2 lượt, tải lại trang giữ dữ liệu, 5 biến thể gõ đáp số cho mọi câu điền); Artifact list: 3 file (`index.html`, `data-cd3.js`, `bit-game-kit.js`). **Chưa thử trên thiết bị của Bit** (nhạc nền, bàn phím điện thoại khi gõ "12,5 cm²").
- Đã đưa hết: phiếu khởi động B1 + 4 bài GT B1 (bài 1, 2, 5, 7). Link Artifact **version 2**, đang chia sẻ «ai có link».
