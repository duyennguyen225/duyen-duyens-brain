# Up English Day 1–14: điểm thật, lộ trình ôn, game (Bit)

Cập nhật 28/12/2026. Nguồn: Drive "UP English_Lớp 5", thư mục DAY 01–14 (Day 12–14 mới có file từ 25/12). Tiến độ khoá: [[bit-up-english-tien-do]]; đợt sau: [[bit-up-english-day15-23-on-tap]]; lý thuyết: [[bit-ngu-phap-ngu-am-tieng-anh]], [[bit-gioi-tu-cum-dong-tu-day15]].

## Sản phẩm
- [1 Sheet gom link Day 1–23](https://docs.google.com/spreadsheets/d/1RR-SUuP46Bv-DZnDmbyLbJExhatzjQFUPhROPvwq2sY/edit) (30/12).
- Game **[Hành Trình 14 Trạm](https://claude.ai/artifact/EhBpQBUcmgd6uNbRTgaHfp)** (riêng tư, cần Share nếu mở máy khác): 10 chặng, 328 câu. Code `production/bit-english-day1-14/`; ngân hàng câu: [raw](../../raw/bit/2026-12-28-up-english-day1-14-ngan-hang-cau-hoi.js).
- [Sheet lộ trình, điểm, kiến thức](https://docs.google.com/spreadsheets/d/1l5U3m0SdNpYYQdAH6ZYmAjegE40vYao_K9xIQt_Af2s/edit) (3 tab, trong thư mục UP).
- Bổ trợ: 2 game cũ [Day 1–9](https://claude.ai/artifact/J3JnJHT7Y5ETr1MvY4JFxD), [Day 10–11](https://claude.ai/artifact/7gqbvnNphWaGkKVCWhHeAw), không sửa.

## Điểm thật (từ ảnh nhận xét của lớp, nhiều buổi chỉ có khoảng điểm)
- **Kiểm tra tiến độ 1 (12/9): 6,40**; lớp trung bình 6,25, cao nhất 7,47. Tốt: trọng âm, đọc. Cần ôn: nghe, chia động từ, viết lại câu.
- Day 1 19/20 · Day 2 thì hiện tại dưới 6/8 · Day 5 từ mới 8/10 · Day 6 BTVN dưới 37/44 · Day 7 từ mới 10–12/15, ngữ pháp dưới 8/12 · Day 8 từ mới 7–8, bị động 15–20/25 · Day 9 từ mới 10/10, bài ngắn 5–8/8.
- Day 10 (BTVN Day 9) 34–39/45, bỏ phần viết 36–45 · Day 11 BTVN 45–49/60, từ mới 7,5–8,5 · Day 12 BTVN 38–42/48, từ mới 5–7/10, bài lớp 10–14/19 · Day 13 bài lớp 10–13/18.
- Day 14: chưa rõ, ảnh có 2 bạn cùng tên. Nề nếp lặp lại: chưa đặt câu với từ mới, chưa chữa lỗi vào vở notes.

## Lộ trình (Duyên duyệt 28/12)
| Buổi | Ngày | Phút | Nội dung | Chặng | Đạt |
|---|---|---|---|---|---|
| 1 | T6 1/1 | 60 | Thì hiện tại, quá khứ | 2, 3 | 20/24, 27/34 |
| 2 | T7 2/1 | 55 | Tương lai, bị động | 4, 5 | 23/29, 23/29 |
| 3 | T3 5/1 | 50 | Giới từ, phát âm | 6, 1 | 30/38, 23/29 |
| 4 | T4 6/1 | 50 | Nâng cao: viết lại câu | 8 | 23/29 |
| 5 | T6 8/1 | 50 | Nghe Day 10, từ vựng | 7 | nghe 7/10, từ 31/39 |
| 6 | T7 9/1 | 35 | Tổng hợp (buổi thêm so với bản duyệt) | 9 | 26/33 |
| 7 | CN 10/1 | 60 | Về đích | 10 | 35/44 |

Trống 3–4/1 cho Toán–Văn (lịch thi 4/1 chưa xác nhận). Buổi 2 tăng 45 → 55 phút so với bản duyệt.

## Game: cách làm và cách kiểm
- Mỗi đáp án có dòng "Kiến thức: Day N (ngày) · điểm ngữ pháp · gặp lại ở Day M"; chốt lượt có bảng đúng/sai theo từng Day để biết buổi nào cần đọc lại.
- `gen.py` lấy đáp án trắc nghiệm từ khoá của cô (`KEYS`), không gõ tay từng câu. `node tools/check-data.js`: 148 câu trắc nghiệm khớp khoá. `node tools/test.js`: thử cả 328 câu, đúng, sai, màn 400px.
- Câu có nhãn riêng: 3 câu Day 6 bài 1 vault tự giải (file cô không có khoá); 4 câu will/going to và 5 câu cụm động từ: đáp án của cô, phương án sai vault soạn.
- Không đưa vào: Day 2 mini test và bài 3–5, Day 7 bài đọc, Day 8 bài I–V (không thấy khoá trong file đã đọc); Stop and Check bài 5–7 (khoá không có). 3 link luyện của cô chưa kiểm đáp án.

**Sửa 29/12**: Duyên báo nhảy số, thiếu ô điền. Bổ sung 15 câu (thư Day 5 đủ 15 chỗ; hội thoại Day 6 thêm 2, 5, 8; Day 7 thêm 3, 5; đề Ngôi Sao thêm 28, 35), đáp án theo file cô. `check-data.js` nay chặn chỗ trống không có ô điền. Sheet lộ trình còn ghi số câu cũ.

## Nguồn Day 12–14
Day 12 phiếu `11d0__moVYy3xiwi3iQYioeVl2negKUdx`, đáp án `164odVMvU_jiPx87NpwXAT-HyfWAiRO-I` · Day 13 đề Ngôi Sao `1OltZa20xwL63hua8s2D_5zGd84d37IfL`, đáp án `1G95KrxIEVgtSaCBNX6aG3xPuVAjGDDmg`, đáp án giới từ `1Uz9_0vKFdDsfnHNU66z77jzay8CbQdrG` · Day 14 Stop and Check `1BQEKYKBKsVi4nXJbich0N0f5kD4qhe_E`, đáp án `19Khj8YL81jQ2BPADAGomY4rwjmkxmRvk`, BTVN nghe đọc `1dxJIWrSDMILXhT_CFb8KLhiXG_lFV5nU`.
