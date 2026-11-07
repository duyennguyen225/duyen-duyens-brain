# Bool — Toán tuần 9: lỗi thật và game "Đảo Ngọc Thuyền Giấy"

Ingest 7/11/2026 (Duyên up `Bool/2CI3/Toán/3. W9`, 4 ảnh). Kiến thức: [[bool-math-so-trong-pham-vi-100-nhieu-it-hon-kien-thuc-tuan-9]]. Nguồn thô: [snapshot](../../raw/bool/2026-11-07-math-w9-drive-snapshot.md). Cùng ngày: giữa kì I có game riêng — [[bool-math-giua-ky-1-ket-qua-va-game]]. Hub: [[bool]].

## Phiếu đã có
| Phiếu | Kết quả |
|---|---|
| HDHC tuần 9 (9 câu) | không có dấu cô; đối chiếu vault: sai **câu 3 ý 1** (ghi S, đúng là Đ), các câu khác đúng; câu 1 (lưới) không đọc chắc |
| Phiếu số 1 tuần 9 | sai **câu 1** (nhiều hơn → cộng), **câu 4** (tờ 300 đồng), **câu 7** (27−3−9), **Thử thách 1b** (30+10+20 ghi 0); đúng câu 2, 3 (sau khi tự sửa đơn vị), 5, 6, Thử thách 1a, 2. Cô không ghi điểm tổng |

## Lỗi thật (nhóm theo nguyên nhân)
1. **Nhiều hơn / ít hơn bị đảo** — cộng khi đề hỏi người đứng sau ít hơn (16 + 2 = 18 thay vì 16 − 2); Đ/S "ít hơn bao nhiêu" chấm sai dù đã tính 69 − 57 = 12.
2. **Thiếu đơn vị** (lỗi lặp từ giữa kì và tuần 6-8): chọn "36" rồi phải sửa "36 cân".
3. **Tờ tiền không có thật** — chọn đáp án có "1 tờ 300 đồng" (nối với tuần 6 tiền Việt Nam và giữa kì câu 12).
4. **Chép sai số khi trừ liên tiếp** — 27 − 3 − 9 (đề 8) → 15.
5. **Tính thuận tiện: nhầm khi cộng lại** 30 + 10 + 20 ghi "0" (đúng 60).
Điểm mạnh: tìm "gấp đôi / thêm khách" (Thử thách 2), ghép cặp tròn chục (TT1a), lập số từ chữ số, nối phép tính.

## Game "Đảo Ngọc Thuyền Giấy" (đổi tên từ "Kho Báu Hoàng Gia Toán 9" theo yêu cầu Duyên 7/11 vì lẫn với 2 game Kho Báu khác) — https://claude.ai/artifact/2fMM3nnaTWcwiBN4crjHXu
Code `production/bool-math-tuan9/` (khung từ [[bool-math-tuan-5-8-tien-do-va-game]], hình vẽ SVG ngay trong `data-math-w9.js`: thanh so sánh hai số, tờ tiền, đồng hồ, lịch tháng, lưới hình Ken, bảng sơ đồ đoạn). **112 câu, 3 chặng tăng dần**:
| Chặng | Nội dung | Câu |
|---|---|---|
| 1 Hang Số Đẹp | 13 câu y hệt HDHC (câu 9 có lưới hình Ken) + 20 đề mới: Đ/S "nhiều hơn/ít hơn", tên gọi các số, nối phép tính, xếp thứ tự | 33 |
| 2 Rừng Tiền & Thuyền Giấy | 10 câu y hệt phiếu số 1 + 3 Góc thử tài + 33 đề mới nhắm 5 lỗi (≥4 câu/lỗi): nhiều/ít hơn, đơn vị, tờ tiền, trừ liên tiếp, lập số, thuận tiện | 46 |
| 3 Đỉnh Núi Ngọc (level cao) | toàn đề mới nhiều bước: chuỗi so sánh, tiền + khuyến mại, giờ 24h, lịch, thuận tiện, lập số | 33 |
Verify: `node tools/check-data.js` khớp 100%; `node tools/real-test.js 400` đạt hết (accept/HOA/sai/thiếu đơn vị = sai, Next không khoá, ngọc = số câu đúng, lịch sử không ghi đè, không tràn ngang, không lỗi JS); đã xem ảnh chụp.
Chặng "sửa bài thi giữa kì" tớ đã dựng nháp rồi **bỏ khỏi game này** vì phiên khác đã làm game giữa kì riêng (Vương Miện Giữa Kì).

## Việc còn mở
- Bool thử game, bấm "Sao chép kết quả" gửi vào chat; Gửi link cho Bool (Artifact v2, "Anyone with the link").
- Câu 1 HDHC (lưới ô xám/trắng) cần ảnh rõ hơn nếu muốn đưa vào game.
- Phiếu số 2 tuần 9, tuần 8 phiếu 1-2 (folder W8 có 4 ảnh — IMG_0889 trùng W9) chưa ingest lại.
- Đáp án mọi câu "Đề mới" là vault tự giải.
