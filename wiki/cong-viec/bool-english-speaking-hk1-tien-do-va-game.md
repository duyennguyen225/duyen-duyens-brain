# Bool English Speaking HK1: ingest 25/11/2026 và game rút thẻ

Nguồn: [snapshot](../../raw/bool/2026-11-25-english-speaking-hk1-drive-snapshot.md). Kiến thức + đáp án mẫu: [[bool-english-speaking-hk1-kien-thuc-va-dap-an-mau]]. Bối cảnh: thi Nói từ tuần 25/11; Bool nghỉ ốm 25/11 nên Speaking bù (xem [[bool-lich-tuan-2026-11-23-v1]] và log 25/11).

## Game "Speaking Star Cards" (riêng tư, cần Share) — bản 2, 25/11/2026
https://claude.ai/artifact/MaLmNocUn29zxJQiq8NjDh · mã `production/bool-speaking-the/`. Duyên (25/11) khen bản 1 "khá okie" và yêu cầu tham khảo Speed Rounds của Bit: chọn nội dung chơi hoặc chặng, **thẻ lật hồi hộp**, chặng giống slide ôn tập, chặng đề tương tự có ảnh chi tiết → bản 2:
- **4 chế độ (tab)**: 🎲 *Free draw* (chọn bộ: Mix + 10 bộ, 5/10/15/tất cả) · 📑 *Stage 1A* (17 thẻ) và *Stage 1B* (18 thẻ) = **đúng thứ tự slide** (35 thẻ `pdf`, chia 17+18 ≤20/chặng; cùng tranh thì các câu liền nhau) · 🔍 *Stage 2* = 18 thẻ **đề mới** cùng dạng, mỗi thẻ có **ảnh zoom** cắt từ PDF gốc + nút "Show the whole picture".
- **Thẻ lật hồi hộp**: thẻ úp (hình bộ, nhấp nháy) → chạm → rung 0,7s + tiếng "charge" → lật 3D + pháo sao → mới lộ tranh + câu hỏi. Câu hỏi không lộ trước khi lật.
- **Đồng hồ kiểu Speed Rounds** (bật/tắt được): 20s THINK → 60s SPEAK, có nút "Ready — speak now", tick 5s cuối; chỉ nhắc, không tự chấm.
- Giữ từ bản 1: thang gợi ý 3 bậc, "Hear model", ghi âm nghe lại (không lưu), 3 mục tiêu mẹ tick, "xếp lại thẻ chưa đủ tick", nút "Next: Stage…" cuối chặng, sao chép kết quả, lịch sử theo chế độ (localStorage `…v2`).
- Tổng **58 thẻ** = 35 `pdf` + 18 `new` + 5 `tip` (About Me, thêm theo thông báo thi) (đếm máy: `node check-data.js` → 58, bad 0).
- Sửa sau khi zoom: balo xanh lá tranh 3 nằm **trên ghế** (bản 1 ghi "on the floor" là sai) — đã sửa cả data và wiki.
- Toàn tiếng Anh (quy tắc 18/11); chấm do mẹ tick vì AI không nghe được âm thanh.
- Kiểm: `real-test.js` (headless Chrome, mic giả) toàn OK: tab/bộ, Stage 1A/1B đúng thứ tự slide, thẻ úp không lộ câu hỏi, lật → đếm ngược, ảnh tải, Stage 2 zoom + xem cả tranh, free chọn bộ, timer, ghi âm→nghe→dọn, tắt timer, không lỗi JS; đã xem ảnh chụp.

## Việc còn mở
- Nút "Next: Stage…" cuối chặng chưa có test tự động (đã code, chưa bấm thử).
- Đáp án mẫu là vault suy từ tranh, **chưa cô xác nhận**; cần đối chiếu sau khi Bool thi Nói thật (đặc biệt "next to the wall" ở slide 4 và vị trí dây nhảy tranh 3).
- Chưa biết ngày giờ thi Nói; chưa có nhận xét cô → chưa có "lỗi thật" để nhắm trúng.
- Chưa thử trên máy/điện thoại thật của Bool (quyền micro trên Safari iOS cần chạm cho phép; nếu chặn thì game vẫn nói to + tick được).
- Chưa có nhạc/kit âm thanh riêng cho Bool (dùng `BitKit.Sound`, nhạc "quest").
