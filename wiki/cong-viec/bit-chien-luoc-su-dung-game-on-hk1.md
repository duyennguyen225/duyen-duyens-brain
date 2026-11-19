# Chiến lược dùng game ôn HK1 Cambridge: lộ trình, người dựng, giờ chơi (17/11 → 9/12)

Dựng 17/11/2026 theo Duyên. Nối [[bit-chien-luoc-on-hk1-cambridge-17-11-9-12]] mục 11 (danh sách game) với lịch [[bit-lich-tuan-2026-11-16]]. **Đề xuất, chờ Duyên duyệt.** Trang xem nhanh: Artifact https://claude.ai/artifact/BgyGVQeF6w6o7ujMJP5xiL (mục "Giờ chơi game trên lịch của Bit"). Hub: [Bit](../bit.md).

## 1. Nguyên tắc dùng game

1. **Mỗi khối một chặng 15–20'**, không chơi liền nhiều chặng. Game ngắn, đều, đúng giờ tốt hơn một buổi dài.
2. **Đúng vòng, đúng chế độ**: Đo = Chế độ Thi, một lần, lấy mốc · Vá = Chế độ Ôn, chỉ mảng hụt · Thi thử = đúng giờ, Chế độ Thi · Giảm tải = chặng dễ ≤30'.
3. **Sai thì quay lại có quãng**: câu sai ghi vào sổ lỗi (≤3 dòng/khối); chơi lại chặng đó sau **2 ngày**, rồi sau **6 ngày**. Chặng ≥80% thì dừng, chuyển mảng khác; dưới 65% thì thêm một khối vá cho môn đó (rút từ môn đang ≥80%).
4. **Kết quả đi về vault**: Bit bấm "Sao chép kết quả", Duyên dán vào chat; khối A hôm sau (Xem lại, 15') mở đúng các câu sai.
5. **Game giải trí tách khỏi game ôn**: 30' game/hoạt hình cùng bố mẹ lúc 21:00 là nghỉ thật, không dùng cho ôn tập.
6. **Không game mới trong 36 giờ trước mỗi môn thi** (Toán 7/12, Science 8/12, Anh 9/12).
7. **Speaking không có game chấm máy**: Phòng Nói là thẻ + hẹn giờ + khung tự chấm; người chấm là Bit (tự đếm) và ba mẹ/cô Cathy (nghe ghi âm).

## 2. Ai làm gì

| Vai | Làm gì |
|---|---|
| **Duyên** | Chụp/up phiếu và folder (hạn: mai 18/11 cho Math 5CI8, English tuần 8–12, Science Week 11 + Enquery); duyệt thứ tự dựng; Share link cho Bit; dán "Sao chép kết quả" vào chat; hỏi cô ngày thi Nói và phiếu ôn mới |
| **Bit** | Chơi đúng khối giờ ở mục 4; tự đếm điểm Speaking; ghi sổ lỗi |
| **Ba mẹ** | Ghi âm Speaking, đóng "bạn thi"/giám khảo khi cô Cathy không có, hỏi nối 3 câu sau mỗi lần |
| **Cô Cathy** | Present T6 20/11 = mock Speaking Cam (chờ Duyên hỏi) |
| **Claude (người dựng game)** | Opus điều phối + kiểm: đối chiếu đáp án với nguồn, chạy check-data và real-test, checklist thiết kế bước 6 skill `game-hoa-bai-hoc`. Sonnet dựng chặng/engine theo khung có sẵn (Quark, Sao Băng, Đạo Tràng Ninja, Ki Meter). Haiku soạn danh sách từ vựng/thẻ từ nguyên văn thông báo. Chỉ spawn agent khi Duyên đồng ý |
| **Nguồn đáp án** | Thông báo 13/11, SGK Cambridge Level 6, phiếu cô chấm. Chỗ vault tự suy phải ghi nhãn như các game trước |

## 3. Lộ trình dựng (ai cần gì, khi nào Bit dùng)

| Dựng xong trước | Game | Bit dùng đầu tiên | Phụ thuộc / phương án dự phòng |
|---|---|---|---|
| **T4 18/11 chiều** | **Phòng Nói Cambridge** (bản 1: thẻ 4 phần + khung câu + hẹn giờ) | T4 18/11 20:10 Speaking #2 | Không cần phiếu. Nếu chưa kịp: in thẻ + Ki Meter giấy |
| **T4 18/11 chiều** | **Từ vựng Unit 4–5** | T4 18/11 19:45 | Nguồn: thông báo (đã có). Dự phòng: thẻ giấy |
| T6 20/11 | Từ vựng Unit 6–7 · Phòng Nói bản 2 (có mock 4 phần đủ giờ) | T6 mock 19:00, T7 | Không cần phiếu |
| **CN 22/11 tối** | **Quark: đá + đất** (mảng 3) | T2 23/11 | SGK LB6 (đọc được) |
| T3 24/11 | **Ngữ pháp Cam** | T3 24/11 tối, Vòng 2 | Một phần nối Sao Băng |
| T3 24/11 | **Quark: chuỗi thức ăn** (mảng 4) | T4 25/11 | SGK LB6 |
| T5 26/11 | **Xưởng Viết Cam** | T6 27/11 | Đoạn mẫu từ bài cô giao (nếu có) |
| T5 26/11 → T7 28/11 | **Math Cambridge**: chặng Number (26/11), Geometry (28/11), Stats + thuật ngữ (30/11) | từ T5 26/11 | **Cần phiếu/folder Math 5CI8**; chưa có thì dùng bảng thuật ngữ + Trạm Vũ Trụ Toán |
| **T3 1/12** | **Phòng Thi Cambridge**: đề Toán · đề Science · đề English LRW | T4 2/12 · T6 4/12 · T7 5/12 | Cấu trúc thật cập nhật khi cô giao phiếu ôn; lúc đó sửa đề |
| T6 4/12 | Chặng "giảm tải" ≤30' cho 7–9/12 | T2 7/12 tối | Chọn từ chặng dễ đã có |

Nhịp dựng: tối đa **1 game mới/ngày**; ưu tiên cái Bit dùng sớm nhất. Giờ dựng không chiếm giờ của Bit.

## 4. Giờ chơi trên lịch của Bit

Tuần 16–22/11 (khớp [[bit-lich-tuan-2026-11-16]]):

| Ngày, giờ | Game | Chế độ | Thời lượng |
|---|---|---|---|
| T3 17/11, 17:45–18:30 | Quark: chặng Unit 1 | **Thi** + xem lỗi | 15' + 15' |
| T3 17/11, 19:30–19:50 | Speaking #1 (Ki Meter giấy + thẻ) | tự chấm | 20' |
| T4 18/11, 19:45–20:05 | Từ vựng Unit 4–5 | Ôn | 20' |
| T4 18/11, 20:10–20:30 | Phòng Nói: ý kiến + lý do | tự chấm | 20' |
| T5 19/11, 16:45–17:30 | Tinh Vân Tam Giác: hình thang đề cũ | **Thi**, chấm barem | 40' |
| T6 20/11, 17:15–17:50 | Đạo Tràng Ninja: Lý thuyết Day 16 | Ôn | 30' |
| T6 20/11, 19:00–19:45 | Phòng Nói = mock với cô Cathy | ghi âm | 45' |
| T7 21/11, 19:30–20:00 | Đạo Tràng Ninja: Notes / BTVN Day mới | Ôn | 30' |
| T7 21/11, 20:00–20:25 | Phòng Nói: thảo luận cặp | ghi âm | 25' |
| CN 22/11, 16:00–16:30 | Tinh Vân Tam Giác: hình thang đề mới | **Thi** | 30' |
| CN 22/11, 19:30–20:00 | Phòng Nói: mock trọn | ghi âm, giờ chuẩn | 30' |

Tuần 23/11 → 9/12 (mẫu lặp, khối 20–30'):

| Slot cố định | Game dùng |
|---|---|
| T2, T4 chiều (khối Science) | Quark theo vòng: đá/đất, chuỗi thức ăn → vá lỗi → chặng phiếu Thi (U1 15') |
| T3 tối (khối English) | Từ vựng Unit → Ngữ pháp Cam → Sao Băng |
| T5 16:45–17:30 (trước MathSpace) | Math Cambridge chặng theo mảng hụt; Tinh Vân khi cần |
| T6 17:15–17:50 | Xưởng Viết (T6 27/11) → Ninja (UP-ENG) |
| T7 14:00–15:30 (ôn tuần) | Chặng nào <80% trong tuần; thi thử Vòng 3 |
| CN 16:00–16:30 | Chặng nhẹ môn đang yếu nhất |
| Mỗi tối nói | Phòng Nói 10' (giữ tay, từ 25/11) |

Vòng 3 (thi thử): **T4 2/12 Phòng Thi Toán · T6 4/12 Phòng Thi Science · T7 5/12 Phòng Thi English**, mỗi lần 40–45' ở Chế độ Thi.
Vòng 4: **T2 7/12 tối** Science chặng dễ ≤30' · **T3 8/12 tối** English chặng dễ + từ vựng ≤30' · **T4 9/12 tối** không game ôn.

## 5. Việc chờ Duyên

1. Duyệt thứ tự dựng ở mục 3 (hoặc đổi). Cho phép dùng agent Sonnet/Haiku để dựng song song không?
2. Up folder mai 18/11: Math 5CI8, English tuần 8–12, Science Week 11 + Enquery.
3. Cô Cathy đồng ý mock Speaking T6 20/11.
4. Slot Vietwise 20'/ngày (từ lịch Duyên làm game) có giữ trong 3 tuần này không, hay nhường cho Cam?
5. Lịch của Duyên làm game ([[bit-lich-duyen-lam-game]]) tạm thay bằng nhịp mục 3 trong 3 tuần này, đồng ý không?

## Cập nhật 19/11/2026

**Phòng Nói Cambridge đã dựng** (sớm hơn hạn T6 20/11): [[bit-phong-noi-cambridge-game]], link https://claude.ai/artifact/4K1nJG3H5oiH1SsFLANpny. Bản 1 đã gồm cả thẻ 4 phần lẫn Mock trọn (không tách bản 2). Giờ chơi mới theo lịch tuần: [[bit-lich-tuan-2026-11-16-v2]], [[bit-lich-tuan-2026-11-23]]. Từ vựng Unit 4–7, Quark mảng 3–4, Ngữ pháp Cam, Xưởng Viết, Math Cam, Phòng Thi Cambridge vẫn **chưa dựng**.

**Cập nhật 19/11/2026**: hai mốc "Từ vựng U4–7" và "Ngữ pháp Cam" trong lộ trình dựng đã có **3 game** — Thợ Săn Từ Vựng https://claude.ai/artifact/RDcaC1zsyZYXzWty4SCeBU, Pháp Sư Ngữ Pháp https://claude.ai/artifact/5DtTFmZdFZUU263kcNqW1D, Boss Cuối Week 8 https://claude.ai/artifact/XJjz4FhB6QpEL6eyt8a1dV — [[bit-english-5ci8-tuan-8-va-on-hk1-tien-do-va-game]]. Còn chưa dựng: Quark mảng 3–4, Xưởng Viết, Math Cam, Phòng Thi Cambridge.
