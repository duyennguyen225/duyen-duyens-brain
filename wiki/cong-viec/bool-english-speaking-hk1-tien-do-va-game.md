# Bool English Speaking HK1: ingest 25/11/2026 và game rút thẻ

Nguồn: [snapshot](../../raw/bool/2026-11-25-english-speaking-hk1-drive-snapshot.md). Kiến thức + đáp án mẫu: [[bool-english-speaking-hk1-kien-thuc-va-dap-an-mau]]. Bối cảnh: thi Nói từ tuần 25/11; Bool nghỉ ốm 25/11 nên Speaking bù (xem [[bool-lich-tuan-2026-11-23-v1]] và log 25/11).

## Game "Speaking Star Cards" (riêng tư, cần Share)
https://claude.ai/artifact/MaLmNocUn29zxJQiq8NjDh · mã `production/bool-speaking-the/`.
- **40 thẻ, 9 bộ**: Warm-up (2) · Picture Adventure 1/2/3 (18, hiện đúng tranh gốc) · Bird Talk (6) · Find the Change A/B/C (3, hiện 2 tranh) · BUT Power (3) · Choose & Talk (3) · About Me (5, **vault thêm** theo thông báo thi vì PDF không có câu thông tin cá nhân; nhãn `src:"tip"` trong data).
- **Cách chơi**: chọn bộ + 5/10/15/tất cả → rút thẻ từ chồng (không lặp) → xem tranh + câu hỏi → *thang gợi ý 3 bậc* (khung câu → từ khoá → đáp án mẫu + "Hear model" đọc mẫu en-GB) → **ghi âm trong trình duyệt, nghe lại, không lưu** → người lớn tick **3 mục tiêu "nội dung cần đạt"** của thẻ (sao tăng theo tick) → kết quả: danh sách thẻ chưa đủ tick để "xếp lại vào chồng", nút sao chép, lịch sử 12 lượt (localStorage).
- Thẻ Warm-up lấy thứ hôm nay/hôm qua theo đồng hồ máy.
- Toàn tiếng Anh (quy tắc 18/11), vì AI không nghe được âm thanh nên **việc chấm là của mẹ/Bool tự tick**, không có chấm tự động.
- Kiểm: `real-test.js` (headless Chrome, mic giả): 40 thẻ rút đủ, ảnh tải được, 3 gợi ý, ghi âm → nghe lại → xoá khi sang thẻ, lịch sử, không tràn ngang, không lỗi JS — toàn OK. Đã xem ảnh chụp home/thẻ có tranh/thẻ gợi ý.

## Việc còn mở
- Đáp án mẫu là vault suy từ tranh, **chưa cô xác nhận**; cần đối chiếu sau khi Bool thi Nói thật (đặc biệt "next to the wall" ở slide 4 và vị trí dây nhảy tranh 3).
- Chưa biết ngày giờ thi Nói; chưa có nhận xét cô → chưa có "lỗi thật" để nhắm trúng.
- Chưa thử trên máy/điện thoại thật của Bool (quyền micro trên Safari iOS cần chạm cho phép; nếu chặn thì game vẫn nói to + tick được).
- Chưa có nhạc/kit âm thanh riêng cho Bool (dùng `BitKit.Sound`, nhạc "quest").
