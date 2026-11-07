# Bool — Toán giữa kì I: kết quả 7,25 và game "Vương Miện Giữa Kì"

Ingest 7/11/2026 (Duyên up `Bool/2CI3/Toán/3. Thi Giữa Kỳ 1`, 4 ảnh). Nguồn: [snapshot](../../raw/bool/2026-11-07-math-thi-giua-ky-1-drive-snapshot.md). Đánh giá đề + quy tắc: [[bool-math-giua-ky-1-danh-gia-de-thi-va-kien-thuc]]. Hub: [[bool]]. Điểm lưu ở [[bool-ket-qua-kiem-tra]]. Các tuần trước: [[bool-math-tuan-5-8-tien-do-va-game]], [[bool-math-tuan-6-7-8-tien-do-va-game]].

## Kết quả: 7,25/10 (mất 2,75 điểm)
| Câu | Mất | Lỗi thật (nhóm theo nguyên nhân) |
|---|---|---|
| 4 | −0,5 | Cộng đúng 4 + 2 + 1 = 7 nhưng chọn «7 giờ»: **quên đổi giờ chiều** (đúng 19 giờ) |
| 8a, 8b, 8c | −1 | **Lịch/ngày**: lùi qua tháng nhầm tháng 3 (đúng tháng 4); «tuần sau» đi ngược (11/5 thay vì 25/5); 1/6 viết "thứ Ba, tháng 1" (đúng thứ Tư, tháng 6). Bool tự sửa lại 8a, 8b bằng bút chì → biết sửa khi được nhắc |
| 9a ý 3 | −0,25 | **Thẳng hàng**: ghi S cho M, N, P (đúng Đ) |
| 10c | −0,5 | Ba điểm thẳng hàng: viết «D, E, C» rồi **gạch bỏ dấu phẩy** → «DEC» liền, không hiểu là 3 điểm (Duyên giải thích 7/11) |
| 12 | −0,5 | **Khuyến mại**: lấy 1000 : 500 = 2, quên giá sau giảm 300 đồng (đúng 3) |

Làm đúng hoàn toàn: C1, 2, 3 (trắc nghiệm), C5 (dưa hấu), C6 (phép nhân), C7 (4 phép đặt tính), 9b (35 cm có đơn vị), 10a–b (8 đoạn, 3 tứ giác), C11 (bài giải trình bày đủ). **Mạnh**: cơ bản chắc, lời giải đầy đủ, ghi đơn vị. **Yếu**: đọc chữ khoá (sau/trước, chiều, giảm giá) khi đề nhiều bước; lịch qua tháng.

## Game "Vương Miện Giữa Kì" (7/11/2026)
Artifact https://claude.ai/artifact/RGDPaqwNyFB7g256R643Z3 (v2 7/11; Duyên duyệt «xịn đẹp, hình rõ nét»; link "Anyone with the link"). Code `production/bool-math-giua-ky-1/` (khung của `bool-math-tuan5-8`, dữ liệu `data-math-gk1.js`). **7 chặng nhỏ, 17–20 câu/chặng** (126 câu), có hình SVG vẽ lại như phiếu thật (đồng hồ kim, tờ lịch 1–2 tháng, sọt dưa hấu, ba ốc sên, hình đếm đoạn/tứ giác, nhóm đồ vật, đường gấp khúc):
1. **Đề thật 1–7** (17): gõ lại câu 1–7 y hệt.
2. **Đề thật 8–12 + Soi lỗi** (17): y hệt + 5 câu «Bool sai vì đâu?».
3. **Đồng Hồ Pha Lê** (20): giờ chiều/13–24 giờ + 5 câu y khuôn câu 4.
4. **Tờ Lịch Thần Kỳ** (17): đọc lịch, ±7 ngày, qua tháng, y khuôn câu 8.
5. **Mê Cung Hình Học** (19): loại đường, thẳng hàng, độ dài gấp khúc, đếm hình.
6. **Chợ Hoàng Gia** (17): khuyến mại + bài giải + nhiều bước.
7. **Vương Miện Giữa Kì** (19): thi thử lần 2, đề mới y khuôn 12 câu thật.

**v2**: câu gọi tên 3 điểm (c2 câu 10c, c5 ba điểm H, I, K) có cờ `sep` — gõ liền «DEC» bị chấm sai kèm lời nhắc dấu phẩy. Trang chủ có bảng «mất điểm ở đâu». Chấm /10 theo chặng, lịch sử lượt, Châu Ngọc, «Sao chép kết quả».

**Kiểm**: `tools/check-data.js` tính lại BẰNG MÁY: phép tính, thứ–ngày–tuần sau/trước (`wk`, `vplus`, `isdow`), số ngày tháng, đổi giờ (`h24`), **đếm đoạn/tam giác/tứ giác và ba điểm thẳng hàng từ tọa độ hình** (`fig`, `colq`), đếm dưa (`melon`) → khớp 100%; `tools/real-test.js` 400px 22/22 OK (lần chạy đầu có 1 lần «home» chập chờn do Chrome cũ chưa tắt, chạy lại đạt). Chưa thử trên máy Bool, chưa nghe nhạc bằng tai. Đáp án «vault tự tính» (nhãn cam trong game): mọi câu «Đề mới» (chặng 3–7) và câu soi lỗi.

## Việc còn mở (hỏi Duyên)
- Bool thử game rồi bấm «Sao chép kết quả» gửi vào chat.
- ~~Lý do cô gạch ý 3 câu 10~~ **đã rõ (7/11)**: gạch dấu phẩy → «DEC» liền. Game v2 (7/11) chấm SAI nếu gõ liền, chấp nhận mọi thứ tự chữ cái miễn có dấu phẩy.
- Folder `Toán/3. W9` và `Toán/2. W8` (4 ảnh mỗi folder) **chưa ingest** — ingest nếu muốn.
- Điểm giữa kì các môn khác (English, Science) của Bool chưa có.
