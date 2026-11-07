# Bool — Toán giữa kì I: đánh giá đề thi và kiến thức cần chắc

Nguồn: bài khảo sát chất lượng giữa học kì I môn Toán lớp 2 (Bool **7,25/10**), ingest 7/11/2026 — [snapshot](../../raw/bool/2026-11-07-math-thi-giua-ky-1-drive-snapshot.md). Kết quả, lỗi thật và game: [[bool-math-giua-ky-1-ket-qua-va-game]]. Kiến thức nền: [[bool-math-phep-chia-tien-viet-thoi-gian-kien-thuc-tuan-5-8]]. Hub: [[bool]].

## 1. Đánh giá đề (đứng ở vai giáo viên ra đề)
- **Cấu trúc**: 12 câu / 10 điểm. Trắc nghiệm 4 câu (2đ, 20%) · hình–phép tính cơ bản (C5, C6, C7: 3đ) · lịch (C8: 1đ) · hình học (C9 + C10: 2,5đ) · bài giải (C11: 1đ) · khuyến mại (C12: 0,5đ). Ngắn, **không phải đề 60 câu** (Duyên nhắc: đề ôn dài làm Bool nản → các chặng game chỉ 17–20 câu).
- **Phân bố độ khó**: ~60% điểm là kỹ năng nền (số bị chia, đặt tính, phép nhân, đếm dưa, bài giải 1 bước) — Bool làm **gần như trọn vẹn**. ~40% điểm nằm ở 4 câu "đọc kĩ + nhiều bước" (C4 giờ, C8 lịch, C10c, C12 khuyến mại): đây là phần phân loại học sinh, và là **nơi Bool mất toàn bộ 2,75 điểm**.
- **Đề kiểm tra "đọc đúng chữ trong đề"** hơn là tính toán: câu 8 (sau/trước), 4 (sáng/chiều), 12 (giá sau giảm) đều sai vì bỏ sót một chữ khoá trong đề, không phải vì không biết cộng trừ. Câu 4 còn có **đáp án bẫy** "7 giờ" (số cộng đúng nhưng thiếu đổi sang giờ chiều).
- **Không có phép chia tính toán** dù tuần 5 học phép chia — chỉ hỏi tên gọi (C1). Thời gian/lịch (tuần 7) và tiền (tuần 6) xuất hiện nhiều hơn tỉ lệ bài học → nhà trường coi trọng mảng này.
- **Cách chấm**: cô trừ theo ý (C8 trừ cả 1đ khi cả 3 ý sai, C10 trừ 0,5 cho 1 trong 3 ý). Ý 3 câu 10: Bool viết «D, E, C» rồi gạch bỏ dấu phẩy → «DEC» liền nên không được tính là 3 điểm (Duyên giải thích 7/11) — **trình bày đáp án cũng ăn điểm**.

## 2. Quy tắc cần chắc (đã đưa vào game, mỗi mảng ≥3 câu)
- **Giờ chiều ↔ 13–24 giờ**: giờ chiều/tối = số giờ + 12 (4 giờ chiều = 16 giờ; 7 giờ chiều = 19 giờ; 9 giờ tối = 21 giờ). Cộng giờ xong mới đổi; đáp án «7 giờ» trần không nói buổi → sai. Chặng 3.
- **Lịch**: cùng thứ ở tuần sau = +7 ngày, tuần trước = −7; **SAU = cộng, TRƯỚC = trừ** (Bool ở 8b đi ngược: 11/5 là thứ Tư tuần trước). Qua ranh giới tháng: tháng 5 lùi là **tháng 4**; vượt 31 → ngày 1 tháng sau (tháng 5 có 31 ngày: nhìn ô cuối tờ lịch). "Thứ … của tuần trước đó" = thứ đó trong tuần liền trước tuần có ngày ấy (tuần bắt đầu thứ Hai). Chặng 4.
- **Đường cong / gấp khúc / đoạn thẳng**; **ba điểm thẳng hàng** = cùng nằm trên MỘT đường thẳng (kiểm bằng thước; không cần nằm ngang). Khi gọi tên 3 điểm phải **viết cách nhau bằng dấu phẩy («D, E, C») và không gạch bỏ dấu phẩy** — viết liền «DEC» là một chữ (Bool bị −0,5 vì lỗi này). Độ dài đường gấp khúc = cộng các đoạn, **ghi đơn vị cm**. Chặng 5.
- **Đếm hình ghép**: một cạnh có k điểm → k(k−1)/2 đoạn (cạnh D, E, C: 3 đoạn); tứ giác = 4 đỉnh, 4 cạnh đều là đoạn đã vẽ, không 3 đỉnh thẳng hàng. Hình đề: 8 đoạn, 3 tứ giác, 3 tam giác. Chặng 5.
- **Khuyến mại**: «giảm a đồng mỗi cái khi mua từ n cái» → tính **giá mới = giá − a** TRƯỚC, rồi chia tiền cho giá mới (1000 : 300 = 3, không phải 1000 : 500). Kiểm điều kiện «từ n cái trở lên». Chặng 6.
- **Tên gọi phép tính**: số bị chia : số chia = thương; thừa số × thừa số = tích. «3 chục» = 30 trước khi tính.

## 3. Mâu thuẫn / lưu ý
- Đề không in năm; tờ lịch (1/5 = Chủ nhật) khớp năm 2022 → game dùng lịch 2022 (và các tháng 6–7, 9–10/2022 cho câu ra thêm) để thứ–ngày đúng thật.
- Game vẽ lại hình bằng SVG, không dùng ảnh gốc (ảnh có chữ viết tay của Bool).
