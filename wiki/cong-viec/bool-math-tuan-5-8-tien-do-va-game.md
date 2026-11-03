# Bool — Math tuần 5–8 (phiếu tiếng Việt): lỗi thật và game "Kho Báu Hoàng Gia Toán"

Ingest 2/11/2026 (Duyên up `Bool/2CI3/Toán/W5~W7`, 16 ảnh). Kiến thức: [[bool-math-phep-chia-tien-viet-thoi-gian-kien-thuc-tuan-5-8]]. Nguồn thô: [snapshot](../../raw/bool/2026-11-02-math-phieu-w5-w8-vn-drive-snapshot.md). Phần Cambridge tuần 6–8 ở [[bool-math-tuan-6-7-8-tien-do-va-game]]. Hub: [[bool]]. Điểm lưu ở [[bool-ket-qua-kiem-tra]].

## Phiếu đã có (cô chấm từng câu, không có ô điểm tổng)
| Tuần | Phiếu | Kết quả |
|---|---|---|
| 5 | Phiếu số 1 (thiếu câu 6) · Phiếu số 2 | đúng hết trừ **câu 5 phiếu 2, câu 8, thử thách 1 (phiếu 2)** — Bool tự sửa lại bằng mực tím |
| 6 | Phiếu số 1 · HDHC · Phiếu số 2 | 5 câu sai ở phiếu 1, 4 ở HDHC, 1 ở phiếu 2 |
| 7 | Phiếu số 2 · HDHC | phiếu 2: 1–2 câu sai; HDHC chỉ sai câu 9a |
| 8 | HDHC | **đúng hết, cô vẽ ⭐** |
Thiếu: Tuần 5 HDHC; Tuần 7 phiếu 1; Tuần 8 phiếu 1–2.

## Lỗi thật (nhóm theo nguyên nhân) — dùng làm trọng tâm
1. **Chọn sai phép nhân/chia khi đọc bài toán** (T5): "6 túi, mỗi túi 2 quả" Bool chia 6 : 2 thay vì 2 × 6 = 12; cộng thừa 3 + 1 thay vì 12 + 1.
2. **Thứ tự phép tính** (T5): 20 + 10 : 2 làm từ trái sang phải ra 15; đúng 25.
3. **Gà–thỏ: không đếm chân** (T5): chọn 6 gà + 6 thỏ (36 chân) cho 40 chân.
4. **Đọc đề vội** (T6, cô nhắc "Đọc kĩ đề con nhé!"): "không xuất hiện" (chọn thứ có thật), "nhiều hơn 500" (chọn 500), đề hỏi *loại hàng* mà trả lời tổng tiền, bỏ sót điều kiện.
5. **Tính tiền nhiều tờ / đổi / thối / mua khuyến mãi** (T6): số mệnh giá học (3 thay vì 4), 2000 đồng = 2 tờ 1000, thối 700, que kem 19.
6. **Liệt kê cách** (T6): cách 3 trùng cách 1; đếm thiếu cách trả đủ 1000 (đúng 3).
7. **Chọn đơn vị thời gian** (T7): sơn nhà "3 giờ" thay vì ngày. (+ T7 phiếu 2: số ngày giữa hai mốc và cộng ngày qua tháng — nét bút khó đọc, vault luyện thêm.)
- Điểm mạnh: phép chia cơ bản và chia nhóm (hình), bảng chia, đọc lịch/thứ, giờ chiều, đường gấp khúc, cộng trừ tuần 8 (đúng hết).

## Game "Kho Báu Hoàng Gia Toán" (2/11/2026)
Artifact **https://claude.ai/artifact/FAt2tqYyDwqxY8MEbaihhD** (v1, riêng tư — cần Share cho Bool). Code `production/bool-math-tuan5-8/` (khung của [[bool-math-tuan-6-7-8-tien-do-va-game]], tái dùng dữ liệu Cambridge). **5 chặng, mỗi chặng một tuần, chặng cuối tổng hợp:**
- **Chặng 1 · Tuần 5 "Bờ Biển Chia Kẹo" — 62 câu**: phiếu y hệt (34) + mới nhắm lỗi: thứ tự phép tính (6), chọn nhân/chia (8), gà–thỏ (5), củng cố (9).
- **Chặng 2 · Tuần 6 "Chợ Vàng Châu Ngọc" — 78 câu**: phiếu Việt (23) + mới: đọc kĩ đề (6), cộng/đổi tiền (6), thối tiền (4), mua khuyến mãi (4), cách trả (4) + phiếu Cambridge Week 6 (31).
- **Chặng 3 · Tuần 7 "Tháp Đồng Hồ Cổ" — 57 câu**: phiếu Việt (29) + mới: đơn vị thời gian (8), cộng ngày qua tháng (6), thứ trong tuần (8), giờ & tuổi (3) + Cambridge Week 7 (3). Có lịch chữ tiếng Việt.
- **Chặng 4 · Tuần 8 "Cầu Thang Số Vàng" — 166 câu**: HDHC tuần 8 (13) + cộng trừ & làm tròn mới (17) + phiếu Cambridge Week 8 "làm lại" + sách 8.1 (số↔chữ, làm tròn, regroup) + đề mới Cambridge.
- **Chặng 5 · Tổng hợp tuần 5→8 "Ngai Vàng Hoàng Gia" — 38 câu, level cao**: toàn đề mới nhiều bước (chia + tiền + lịch + cộng trừ + làm tròn), không kiến thức ngoài chương trình.
Tổng 401 câu. Nhãn "Giống phiếu / sách" và "Đề mới · vault tự tính" hiện trên từng câu. **Kiểm**: `check-data.js` khớp 100% (thêm `vdow`, `vboth`, `vplus` cho thứ/ngày tiếng Việt); `real-test.js` 400px toàn OK (5 chặng, ngọc = câu đúng, lịch sử không ghi đè, không tràn ngang, không lỗi JS). Chưa thử trên máy Bool.

## Hình vẽ trực quan (3/11/2026, bản 2)
Thêm `visuals-math.js`: 255/401 câu có hình sinh từ số trong đề (tiền, đồng hồ, lịch lưới, nhóm đồ vật, gà–thỏ, bảng chia, sơ đồ đoạn thẳng, trục số, làm tròn, gạch, Carroll...). Quy tắc: chỉ vẽ dữ kiện, không vẽ đáp án; câu mới có hình thì thêm hàm trong file này theo id. Xem trước hình: `node tools/visual-gallery.js c2`.

## Việc còn mở / hỏi Duyên
- Đáp án vault tự suy: số cách trả 1000 (3), que kem 19, mọi câu "Đề mới". Câu "hình D" (T5 câu 8) đọc hình chưa chắc.
- Nét bút không chắc nên **không đưa vào game**: T7 phiếu 2 câu 6b/6c, T6 thử thách 2 (68 nghìn).
- Gửi thêm phiếu thiếu (T5 HDHC, T7 phiếu 1, T8 phiếu 1–2, T5 phiếu 1 câu 6) nếu muốn phủ đủ.
