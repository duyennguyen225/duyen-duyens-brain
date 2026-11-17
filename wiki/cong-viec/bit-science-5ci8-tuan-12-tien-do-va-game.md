# Science 5CI8 tuần 12 (ôn học kỳ I) — tiến độ và game "Trạm Thí Nghiệm Quark" (Bit)

Ingest 17/11/2026 theo yêu cầu Duyên: folder Drive `Bit/5CI8_Science/Week 12` (13 ảnh phiếu "Revision for the 1st term test": **Unit 1 The Human Body** 45,5/58 cô đã chấm; **Unit 2 Materials** chưa chấm). SGK: `Bit/Cambridge/Level 6/1.Science/` (LB6 đọc được bằng `pdftotext`). Kiến thức + lỗi thật: [[bit-science-unit-1-co-the-nguoi-unit-2-vat-chat-kien-thuc-on-hk1]]. Raw: [snapshot](../../raw/bit/2026-11-17-science-5ci8-tuan12-unit1-unit2-phieu-on-hoc-ky-1-drive-snapshot.md), ảnh gốc `raw/bit/assets/2026-11-17-science-w12/`.

**Game: https://claude.ai/artifact/9Zpf8BWHoYP1qMUZ8pzy1v** (v1, riêng tư — cần Share). Code `production/bit-science-w12/` (khung từ Sao Băng Ước Nguyện; `data-sci-w12.js`, `tools/check-data.js`, `tools/real-test.js`, `build-publish.py`; publish kèm `production/bit-game-kit.js`).

## Yêu cầu của Duyên → cách làm
- **Mỗi chặng tương ứng Unit 1, Unit 2 giống hệt phiếu** → 3 chặng/Unit gõ lại đúng từng ô và bài của phiếu (53 câu Unit 1, 51 câu Unit 2).
- **Mỗi Unit có chặng level up, tham chiếu SGK Cam + khung chương trình** → 2 chặng/Unit: câu hỏi từ "Questions"/"Check your progress" của LB6 + đọc bảng số liệu, biến độc lập/phụ thuộc/giữ nguyên, dự đoán, kết luận (nhánh TWS khung 0097); mỗi câu ghi mục SGK nguồn.

## 10 chặng — 186 câu (cố định, không random; chặng phiếu 14–22 câu)
| Chặng | Câu | Nội dung |
|---|---|---|
| U1·1 Tuần hoàn & hô hấp | 17 | phiếu A + B (giống hệt) |
| U1·2 Sinh sản & bệnh tật: từ vựng | 16 | phiếu C + D (14) + 2 mới |
| U1·3 Bài tập Diseases | 22 | Ex.1–4 |
| U1·Level Up A | 20 | 1.1–1.3 + bảng nhịp tim/nhịp thở + biến |
| U1·Level Up B | 20 | 1.4 + khảo sát vệ sinh |
| U2·1 Từ vựng | 15 | phiếu I |
| U2·2 Bài tập 1–6 | 22 | sôi/bay hơi, hoà tan, bảng trà, 7 biến đổi |
| U2·3 Bài tập 7–10 | 14 | rỉ sét, 6 vật lý/hoá học, nồi kim loại, dây điện |
| U2·Level Up A | 20 | 2.1–2.3 + bảng nóng chảy, bảng dẫn nhiệt/điện |
| U2·Level Up B | 20 | 2.3–2.4 + bảng hoà tan |

Mỗi câu hiện nhãn nguồn: **"giống hệt phiếu, đáp án theo cô chấm"** (Unit 1, 53 câu) · **"đề của phiếu, đáp án vault suy (cô chưa có dấu)"** (Unit 2, 51 câu) · **"câu mới"** (82). Câu có hình/bảng: bảng số liệu vẽ lại bằng HTML (không nhúng ảnh có chữ viết tay của Bit); câu "vẽ hình" (Ex.2c) đổi thành chọn mô tả. Câu viết tự do (Ex.1, Ex.5b, Ex.9…) đổi thành gõ từ khoá hoặc chọn đáp án (engine chỉ có chọn + gõ ngắn).

## Giờ làm bài (thêm 17/11 theo Duyên: "nhớ setup time")
Cô đang test tốc độ lớp Bit: **phiếu Unit 1 = 58 điểm trong 15 phút ≈ 15,5 giây/điểm**. Chia giờ theo điểm của phần phiếu tương ứng:
| Chặng | Điểm phiếu | Giờ |
|---|---|---|
| U1·1 (A+B) | 19 | **5'** |
| U1·2 (C+D, +2 câu mới) | 16 | **4'** |
| U1·3 (Ex.1–4) | 23 | **6'** (cộng 3 chặng = đúng 15') |
| U2·1 / U2·2 / U2·3 | 15 / 17 / 12 | 4' / 4,5' / 3' (≈11,5' — **Duyên chưa báo giờ Unit 2, tớ giữ cùng nhịp**) |
| 4 chặng Level Up (20 câu) | — | 10' mỗi chặng (30 giây/câu: câu nghĩ + đọc bảng) |
Cách hoạt động: đồng hồ đếm ngược ở thanh trên màn một câu (vàng khi còn ≤1', đỏ "Quá giờ +" khi hết); **giờ mềm** — hết giờ vẫn làm tiếp (không khoá Next), nhưng kết quả ghi **"đúng trong giờ"** (chỉ các câu đúng được trả lời trước giờ) bên cạnh điểm thường; chỉ chạy khi đang ở màn một câu và tạm dừng khi rời tab; nút **"Tính giờ"** bật/tắt (tắt để ôn thoải mái). Giờ + dùng bao nhiêu + đúng trong giờ nằm trong lịch sử và bản "Sao chép kết quả". Để đo "đạt nhịp cô thử" nên chơi 3 chặng U1 liền nhau, bật giờ. Kiểm: check-data (tổng 3 chặng U1 = 15'), real-test (đếm ngược, quá giờ, chốt lượt chỉ tính câu trước giờ, tắt giờ). Link cùng, version 2.

## Chế độ Thi vs Ôn + đồng hồ góc phải (v3, 17/11 theo Duyên)
- Duyên hỏi: đã chia nhỏ chặng thì nên **làm hết rồi mới chấm** → đồng ý. Mặc định **Chế độ Thi**: trả lời chỉ được lưu (đổi được tới khi nộp), không hiện đúng/sai, không ngọc, không lời giải giữa chừng; ô gõ tự lưu khi gõ, Enter = lưu + câu kế. **"Nộp bài & chấm"** (ở danh sách chặng, bấm 2 lần) chấm cả chặng một lượt rồi mở màn kết quả có **"Chấm từng câu"**: câu sai/chưa làm mở sẵn (Bit chọn/gõ gì, đáp án, lời giải, nguồn), câu đúng thu gọn; ngọc cộng lúc nộp.
- Nút **"Chế độ: Thi/Ôn"** ở thanh trên: Ôn = kiểu cũ (chấm + giải thích từng câu, hợp khi học lại chỗ sai). Nên: làm Thi để đo nhịp, rồi xem "Chấm từng câu", câu sai làm lại ở chế độ Ôn.
- **Đồng hồ** to (icon + 28px, viền vàng phát sáng) cố định **góc trên bên phải**, vàng nhấp nháy khi còn ≤1', đỏ "+mm:ss" khi quá giờ; dừng đếm khi đã làm hết câu của chặng.
- Verify (real-test): đồng hồ nổi đúng góc, thi không lộ đúng/sai, điểm/ngọc = 0 trước nộp, đổi đáp án được, nộp → điểm = số câu đúng, đủ mục chấm từng câu, không tràn ngang ở 400px. Link cùng, version 3.

## Verify
`node tools/check-data.js` → **khớp 100%** khoá phiếu (53 + 51 pid), số câu Unit 1/Unit 2 đủ, tính lại bằng máy 6 câu đọc bảng (tăng nhịp tim, thứ tự nóng chảy, dẫn nhiệt/điện, khảo sát, hoà tan, bảng trà), đáp án mc phân bố 33/34/23/24 (đã xáo cố định để không dồn ở A — lỗi lần đầu chạy). `node tools/real-test.js 400` (headless Chrome): mọi câu đúng/sai, gõ HOA + dấu chấm, Next không khoá, ngọc = số câu đúng, lịch sử không ghi đè, reload, không lỗi JS; ảnh chụp bảng số liệu và trang chủ đã xem. **Chưa nghe nhạc bằng tai, chưa thử trên máy Bit.**

## Chờ Duyên
- Chụp phiếu Unit 2 sau khi cô chấm → đối chiếu 7 câu vault suy (nhất là Ex.5c, 8-C, 9, 5a).
- Folder `5CI8_Science` còn **Enquery** (~50 ảnh, tạo 17/11) và **Week 11** (trống lúc ingest) — **chưa ingest**; muốn ingest và thêm chặng không?
- Thi học kỳ I Science của Bit khi nào (Bool là 8/12)? → xếp lịch ôn.
- Khung chương trình: chưa tra được mã mục tiêu chi tiết (chỉ có nhánh theo Contents LB6); cần thì Duyên đưa PDF framework 0097.
