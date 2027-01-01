# Toán CLC · CĐ1 · Buổi 1: Hỗn số (kho câu và đáp án)

Cập nhật 1/1/2027. Kế hoạch: [[bit-clc-2027-toan-3-chuyen-de]]. Phiếu in và game lấy câu từ bảng dưới; sửa câu, đáp án thì sửa ở đây rồi chạy lại `production/bit-toan-clc-cd1/gen.py`.

## Lý thuyết ngắn
- Hỗn số ra phân số: tử = phần nguyên × mẫu + tử, giữ nguyên mẫu.
- Phân số ra hỗn số: chia tử cho mẫu; thương là phần nguyên, số dư là tử mới, giữ nguyên mẫu.
- So sánh: phần nguyên trước, bằng nhau thì so phần phân số.
- Cộng, trừ: tách phần nguyên và phần phân số, hoặc đổi ra phân số. Nhân, chia: đổi ra phân số; chia thì nhân với phân số đảo ngược.
- Kết quả phải rút gọn.

## Lỗi cô nhắc cả lớp (chưa tách được lỗi riêng của Bit)
Viết hỗn số thiếu gạch phân số; đổi hỗn số ra phân số bị nhầm mẫu; chia quên đảo ngược phân số thứ 2; tính nhầm cửu chương; chưa rút gọn kết quả.

## Nguồn
- Day 1: [Giáo trình buổi 1, đáp án](https://drive.google.com/file/d/1Lv4MGJLxzefsYbmyGuA8jwKERhlTY0n7/view) · [BTVN buổi 1, đáp án](https://drive.google.com/file/d/17K9jigWQmEzwU4lbRReemz58vvZODd9z/view) · ảnh nhận xét của cô trong thư mục DAY 01 và DAY 02.
- Chữ trong PDF đọc bằng nhận dạng chữ nên mọi đáp án đều được máy tính lại bằng phân số.
- Ví dụ 9: bản đọc được ghi dấu "×" nhưng lời giải trong đó dùng phép chia, kho ghi ":". Cần xem lại bản PDF gốc.

## Kho câu
Loại: ps = đổi ra phân số, hs = đổi ra hỗn số, ss = so sánh, gt = tính (phải rút gọn), tl = tự luận (chỉ có trên phiếu).

| Mã | Dùng | Loại | Câu hỏi | Đáp án | Kiểm | Lời giải | Nguồn câu |
|---|---|---|---|---|---|---|---|
| T1-P01 | phieu | ps | Viết thành phân số: 2 5/6 | 17/6 | h(2,5,6) | 2 × 6 + 5 = 17, giữ mẫu 6 | Day 1 · Giáo trình bài 2a |
| T1-P02 | phieu | ps | Viết thành phân số: 8 1/5 | 41/5 | h(8,1,5) | 8 × 5 + 1 = 41, giữ mẫu 5 | Day 1 · BTVN câu 3 |
| T1-P03 | phieu | hs | Chuyển thành hỗn số: 46/3 | 15 1/3 | F(46,3) | 46 : 3 = 15 dư 1 | Day 1 · Giáo trình bài 3b |
| T1-P04 | phieu | hs | Chuyển thành hỗn số: 35/4 | 8 3/4 | F(35,4) | 35 : 4 = 8 dư 3 | Day 1 · BTVN câu 4 |
| T1-P05 | phieu | ss | So sánh: 3 2/3 và 2 3/4 | > | h(3,2,3)-h(2,3,4) | Phần nguyên 3 lớn hơn 2 | Day 1 · BTVN câu 5a |
| T1-P06 | phieu | ss | So sánh: 4 3/4 và 4 5/6 | < | h(4,3,4)-h(4,5,6) | Phần nguyên bằng nhau; 3/4 = 9/12 nhỏ hơn 5/6 = 10/12 | Day 1 · Giáo trình ví dụ 6.2 |
| T1-P07 | phieu | gt | Tính: 2 1/3 + 4 1/3 | 6 2/3 | h(2,1,3)+h(4,1,3) | (2 + 4) + (1/3 + 1/3) = 6 2/3 | Day 1 · Giáo trình bài 4a |
| T1-P08 | phieu | gt | Tính: 10 4/9 − 4 3/9 | 6 1/9 | h(10,4,9)-h(4,3,9) | (10 − 4) + (4/9 − 3/9) = 6 1/9 | Day 1 · Giáo trình bài 4c |
| T1-P09 | phieu | gt | Tính: 4 1/4 − 2 5/8 | 13/8 | h(4,1,4)-h(2,5,8) | 17/4 − 21/8 = 34/8 − 21/8 = 13/8 | Day 1 · BTVN câu 6b |
| T1-P10 | phieu | gt | Tính: 4 3/4 × 2 1/3 | 133/12 | h(4,3,4)*h(2,1,3) | 19/4 × 7/3 = 133/12 | Day 1 · Giáo trình bài 5a |
| T1-P11 | phieu | gt | Tính: 8 1/9 : 2 1/3 | 73/21 | h(8,1,9)/h(2,1,3) | 73/9 : 7/3 = 73/9 × 3/7 = 73/21 | Day 1 · Giáo trình bài 5c |
| T1-P12 | phieu | gt | Tính: 2 1/2 × 3 1/5 | 8 | h(2,1,2)*h(3,1,5) | 5/2 × 16/5 = 8 | Day 1 · BTVN câu 7a |
| T1-P13 | phieu | tl | Tính (trình bày từng bước):<br>a) 8 2/3 + 2 5/6 − 1 1/9<br>b) 2 1/7 × 5 3/5 × 2 1/3 | a) 10 7/18 · b) 28 | (h(8,2,3)+h(2,5,6)-h(1,1,9), h(2,1,7)*h(5,3,5)*h(2,1,3)) | a) 26/3 + 17/6 − 10/9 = 156/18 + 51/18 − 20/18 = 187/18 = 10 7/18 (1,25 điểm)<br>b) 15/7 × 28/5 × 7/3 = 28 (1,25 điểm) | Day 1 · Giáo trình bài 4d, 5b |
| T1-P14 | phieu | tl | Một hình chữ nhật có chiều dài 2 1/3 m, chiều rộng kém chiều dài 1 2/9 m. Tính diện tích. | 70/27 m² | (h(2,1,3)*(h(2,1,3)-h(1,2,9)),) | Chiều rộng: 7/3 − 11/9 = 10/9 (m) (1 điểm)<br>Diện tích: 7/3 × 10/9 = 70/27 (m²) (1 điểm)<br>Đáp số: 70/27 m² (0,5 điểm) | Day 1 · BTVN bài 9 |
| T1-P15 | phieu | tl | Tìm x: 1 − (3 3/8 + x − 2 5/24) : 1 5/12 = 0 | x = 1/4 | (1-(h(3,3,8)+F(1,4)-h(2,5,24))/h(1,5,12)+F(1,4),) | (3 3/8 + x − 2 5/24) : 17/12 = 1 (0,5 điểm)<br>3 3/8 + x − 2 5/24 = 17/12 (1 điểm)<br>x = 17/12 + 53/24 − 27/8 (1 điểm)<br>x = 1/4 (0,5 điểm) | Day 1 · Giáo trình ví dụ 9 |
| T1-G01 | 1 | ps | Viết thành phân số: 3 4/7 | 25/7 | h(3,4,7) | 3 × 7 + 4 = 25, giữ mẫu 7 | Claude soạn, dạng Day 1 bài 2 |
| T1-G02 | 1 | ps | Viết thành phân số: 5 2/9 | 47/9 | h(5,2,9) | 5 × 9 + 2 = 47 | Claude soạn, dạng Day 1 bài 2 |
| T1-G03 | 1 | ps | Viết thành phân số: 12 3/4 | 51/4 | h(12,3,4) | 12 × 4 + 3 = 51 | Claude soạn, dạng Day 1 bài 2 |
| T1-G04 | 1 | hs | Chuyển thành hỗn số: 29/6 | 4 5/6 | F(29,6) | 29 : 6 = 4 dư 5 | Claude soạn, dạng Day 1 bài 3 |
| T1-G05 | 1 | hs | Chuyển thành hỗn số: 100/7 | 14 2/7 | F(100,7) | 100 : 7 = 14 dư 2 | Claude soạn, dạng Day 1 bài 3 |
| T1-G06 | 1 | ss | So sánh: 5 3/7 và 5 2/5 | > | h(5,3,7)-h(5,2,5) | 3/7 = 15/35 lớn hơn 2/5 = 14/35 | Claude soạn, dạng Day 1 ví dụ 6 |
| T1-G07 | 1 | ss | So sánh: 2 4/8 và 2 1/2 | = | h(2,4,8)-h(2,1,2) | 4/8 rút gọn thành 1/2 | Claude soạn, dạng Day 1 ví dụ 6 |
| T1-G08 | 1 | ss | So sánh: 7 8/9 và 8 1/9 | < | h(7,8,9)-h(8,1,9) | Phần nguyên 7 nhỏ hơn 8 | Claude soạn, dạng Day 1 ví dụ 6 |
| T1-G09 | 2 | gt | Tính: 3 1/4 + 2 2/3 | 5 11/12 | h(3,1,4)+h(2,2,3) | 5 + 3/12 + 8/12 = 5 11/12 | Claude soạn, dạng Day 1 bài 4 |
| T1-G10 | 2 | gt | Tính: 6 1/5 − 2 3/5 | 3 3/5 | h(6,1,5)-h(2,3,5) | 31/5 − 13/5 = 18/5 | Claude soạn, dạng Day 1 ví dụ 4.2 |
| T1-G11 | 2 | gt | Tính: 1 3/5 × 2 1/2 | 4 | h(1,3,5)*h(2,1,2) | 8/5 × 5/2 = 4 | Claude soạn, dạng Day 1 bài 5 |
| T1-G12 | 2 | gt | Tính: 3 3/4 : 1 1/8 | 10/3 | h(3,3,4)/h(1,1,8) | 15/4 × 8/9 = 10/3 | Claude soạn, dạng Day 1 bài 5 |
| T1-G13 | 2 | gt | Tính: 5 1/6 − 1 3/4 | 3 5/12 | h(5,1,6)-h(1,3,4) | 31/6 − 7/4 = 62/12 − 21/12 = 41/12 | Claude soạn, dạng Day 1 ví dụ 4.2 |
| T1-G14 | 2 | gt | Tính: 2 2/9 : 3 1/3 | 2/3 | h(2,2,9)/h(3,1,3) | 20/9 × 3/10 = 2/3 | Claude soạn, dạng Day 1 bài 5 |
| T1-G15 | 3 | gt | Bẫy đảo ngược. Tính: 4 1/2 : 1 1/2 | 3 | h(4,1,2)/h(1,1,2) | 9/2 × 2/3 = 3 | Claude soạn, theo lỗi cô nhắc |
| T1-G16 | 3 | gt | Bẫy rút gọn. Tính: 1 1/6 + 2 1/3 | 3 1/2 | h(1,1,6)+h(2,1,3) | 3 + 1/6 + 2/6 = 3 3/6 = 3 1/2 | Claude soạn, theo lỗi cô nhắc |
| T1-G17 | 3 | gt | Tính nhanh: 1 2/3 + 2 3/8 + 3 1/3 + 4 5/8 | 12 | h(1,2,3)+h(2,3,8)+h(3,1,3)+h(4,5,8) | (1 2/3 + 3 1/3) + (2 3/8 + 4 5/8) = 5 + 7 = 12 | Claude soạn, dạng Day 1 ví dụ 1.1 |
| T1-G18 | 3 | gt | Tính: 1 1/2 × 1 1/3 × 1 1/4 × 1 1/5 | 3 | h(1,1,2)*h(1,1,3)*h(1,1,4)*h(1,1,5) | 3/2 × 4/3 × 5/4 × 6/5 = 6/2 = 3 | Claude soạn, dạng Day 1 ví dụ 1.2 |
| T1-G19 | 3 | gt | Thử thách: 1 1/4 × 1 1/5 × 1 1/6 × … × 1 1/119 | 30 | F(120,4) | 5/4 × 6/5 × … × 120/119 = 120/4 = 30 | Day 1 · Giáo trình bài 7B |
