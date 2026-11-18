# Bool Science tuần 8–9: tiến độ và game "Smile Clinic"

Tuần 8 = Unit 4.4 Keeping healthy, tuần 9 = Unit 4.5 Teeth (Cambridge Science Stage 2, lớp 2CI3). Thi Science HK1 **8/12/2026**. Kiến thức chuẩn: [bool-science-keeping-healthy-teeth-kien-thuc-tuan-8-9](../khai-niem/bool-science-keeping-healthy-teeth-kien-thuc-tuan-8-9.md). Bảng điểm và lỗi các tuần trước: [bool-science-tuan-1-9-tien-do](bool-science-tuan-1-9-tien-do.md). Nguồn thô: [snapshot 18/11](../../raw/bool/2026-11-18-science-tuan8-9-doi-chieu-bang-tuan-va-noi-dung-hk1-snapshot.md).

## 1. Tình trạng dữ liệu (18/11/2026)
- Duyên báo đã cập nhật phiếu Week 8 & 9. **Drive chưa có file mới**: folder vẫn 9 ảnh sửa 8/11. Phiếu Week 8 (`/31`) còn **trống** (chỉ có bài cắt dán khay thức ăn); phiếu Week 9 (Teeth) **bút chì, cô chưa chấm**. Vì vậy chưa có "lỗi thật do cô chấm" cho hai tuần này; điểm nhắm trúng là **lỗi nghi** (từ phiếu bút chì và bài vẽ) và **thói quen chính tả đã thấy ở phiếu cũ** (bỏ chữ r).
- Khi Duyên up phiếu đã chấm: ingest → cập nhật mục 4 dưới đây → thêm chặng nhắm lỗi thật (cùng link, version mới).

## 2. Game **Smile Clinic** (dựng 18/11/2026)
Link: https://claude.ai/artifact/4N5gpV3i8mu4qN1gWxDQkv (riêng tư, cần Share). Nguồn: `production/bool-science-tuan89/` (khung từ `bool-english-tuan89`, kit `bool-game-kit.css`, âm thanh `BitKit.Sound`). **9 chặng, 158 câu, mỗi chặng 15–20 câu.** Duyên yêu cầu: tham chiếu **Nội dung ôn tập tuần** (bảng tuần 8) + **nội dung thi HK1 Cam** (thông báo 13/11) và có **chặng kiểm tra từ vựng**.

| Chặng | Nội dung | Câu | Căn cứ |
|---|---|---|---|
| 1 Food Word Vault | **Kiểm tra từ vựng** 4.4 (A): diet, healthy, unhealthy, sugar, fat, protein, carbohydrates, dairy product, fruit, vegetable, sweets, energy, nutrients, food triangle + 3 câu hiểu nghĩa | 17 | thông báo HK1 + bảng tuần 8 |
| 2 Feeling Ill Word Vault | **Kiểm tra từ vựng** 4.4 (B): ill, illness, sick, sickness, germs, clean, headache, stomachache, fever, runny nose, cough, tiredness, thermometer, temperature, sweat, muscles, heart, exercise | 19 | thông báo HK1 |
| 3 Teeth Word Vault | **Kiểm tra từ vựng** 4.5: 17 từ Teeth | 19 | thông báo HK1 |
| 4 Food Triangle Steps | Tháp LB tr.107: a little/some/lots, 14 món y phiếu Week 8 bài 2 + 4 món mới | 18 | phiếu Week 8, LB tr.107 |
| 5 Six Food Groups Kitchen | 6 nhóm thức ăn (phiếu bài 1), khay thức ăn khoẻ, lượng ăn | 15 | phiếu Week 8, LB tr.107 |
| 6 Germ Clinic | Phiếu Week 8 bài 3–4 (triệu chứng, thermometer, 5 True/False) + che miệng, tim là cơ, mồ hôi, tập thể dục | 17 | phiếu Week 8, LB tr.108–111 |
| 7 Toothpaste Shop | Phiếu Week 9 (khoanh, điền đoạn văn) + Workbook tr.57 | 17 | phiếu Week 9, WB tr.57 |
| 8 Happy Dentist Room | 3 loại răng, 20/32 răng, đánh răng, nha sĩ, thí nghiệm vỏ trứng, đồ ăn tốt/xấu cho răng | 18 | LB tr.113–115 |
| 9 Healthy Champion Throne | Thi thử HK1: đoạn đọc "ngày của Mia", 6 từ chính tả khó, trộn 4.4 + 4.5 | 18 | thông báo HK1 |

**Toàn bộ game bằng tiếng Anh** (Duyên chốt 18/11: Science học bằng tiếng Anh): tên game/chặng, mô tả, câu hỏi, đáp án, lời giải, nút và nhãn giao diện, tên Châu Ngọc, đoạn sao chép kết quả. Bản đầu (version 1) có gợi ý tiếng Việt, đã thay hết ở version 2 cùng link. Cách chơi: mỗi chặng thang /10, ghi lịch sử lượt, nút "Copy result" (Bool dán vào chat), Châu Ngọc khi đúng, nhạc nền và hiệu ứng. Chặng từ vựng: gợi ý là một câu tiếng Anh có chỗ trống (vd "The food we eat every day is called our ___."), có gợi ý chữ cái đầu và số chữ cái. **Mọi câu đều ghi nguồn trang sách trong lời giải**; câu chỉ suy theo nhóm (cam, phô mai, xà lách, donut) ghi "inferred".

Mục "Giống phiếu / sách" (chặng 4, 6, 7): câu y như phiếu Week 8/9 và Workbook tr.57. Đáp án Week 8 là vault suy theo tháp vì phiếu trống; Week 9 dùng câu sách (LB tr.113) đối chiếu với bút chì của Bool.

## 3. Kiểm máy và kiểm thật (bắt buộc trước khi báo xong)
- `node tools/check-data.js`: **khớp 100%** — mọi từ trong thông báo HK1 (30 từ 4.4 + 17 từ 4.5) và bảng tuần 8 (energy, nutrients) có câu gõ chính tả; 18 món tháp thức ăn khớp bảng độc lập; 6 nhóm thức ăn khớp; mc đáp án không dồn một chữ cái (18/20/19/6/1); không trùng đề; chặng 15–20 câu; không trùng tên biến với khung; điểm nhắm trúng ≥3 câu (chữ r 30, should/shouldn't 4, đồ ngọt hại răng 10, tháp 34, True/False đọc kỹ 8, khay thức ăn 3).
- `node tools/real-test.js 400`: headless Chrome đạt mọi mục (accept đúng, HOA và dấu chấm, sai, Next không khoá, ngọc = số câu đúng, lịch sử không ghi đè, reload, không tràn ngang, không lỗi JS). Đã xem ảnh chụp home, câu gõ chính tả, câu đoạn điền, câu có hình tháp.
- `check-data.js` có thêm **bộ chặn tiếng Việt**: báo lỗi nếu còn chữ có dấu trong tên chặng, mô tả, câu hỏi, đáp án, lời giải, nguồn, tên ngọc hoặc chuỗi giao diện của index.html. Version 2 chạy "Khớp 100%" + real-test đạt, đã xem ảnh chụp bản tiếng Anh.
- Artifact đã `list` thấy link và `read` lại thấy kit CSS (gradient, glow). **Chưa thử trên máy Bool.**

## 4. Lỗi nghi (chưa được cô xác nhận) mà game đã nhắm
- Ô 1c phiếu Week 9: vòng khoanh bao cả should/shouldn't, đọc không chắc → 4 câu should/shouldn't.
- Bài vẽ răng tuần 9: vòng tròn giống donut ở bên "tốt" → câu donut, kem, nước ngọt, kẹo mút là xấu cho răng.
- Bài cắt dán khay tuần 8: miếng bánh kem lớn trên khay → câu "cake là phần nhỏ nhất".
- Chính tả bỏ chữ r (cust, cumbs, feathes ở phiếu cũ) → mọi từ có r kèm nhắc.

## 5. Việc còn mở (chờ Duyên)
- Phiếu Week 8 đã làm và phiếu Week 9 đã chấm: **chưa lên Drive** (xem mục 1).
- Bool thử game, dán kết quả (nhất là chặng từ vựng 2 và 3: có vừa sức không).
- Vai trò của giấc ngủ (thông báo cuối kì có, sách sample không): cô dạy gì?
- Số trang Workbook thật (trường ghi tr.51–52, sample tr.53–56).
- Chưa có game cho Science mảng Forces/Materials/Animals grow (4.1–4.3) cho HK1: Duyên chốt 17/11 là **game riêng HK1**; chờ Duyên nói dựng.
