# Quy trình điều phối chiến lược & phân việc (Bit)

Lớp vận hành "cấp cao" nằm trên [[bit-quy-trinh-len-lich-va-muc-tieu]] (vòng lặp tuần). Trang đó trả
lời "tuần này làm gì", còn trang này trả lời **"ai quyết, ai làm, việc gì giao cho ai"** xuyên suốt
từ chiến lược tổng tới lịch từng ngày — để không phải suy luận lại mô hình phối hợp mỗi phiên mới,
và để tiết kiệm token bằng cách giao đúng việc cho đúng "vai" thay vì dồn hết vào phiên chính.

## 5 lớp của pipeline chiến lược → hành động

| Lớp | Trang chứa | Ai đề xuất | Ai chốt |
|---|---|---|---|
| 1. Chiến lược tổng (mục tiêu tối thượng, thứ tự ưu tiên trường) | [[bit-ke-hoach-thi-lop-6-clc]] | Duyên + Bit (sau trải nghiệm thật, VD 2 buổi offline DGS) | **Duyên** |
| 2. Mục tiêu lớn theo chặng + đánh giá cộng hưởng hoạt động | [[bit-roadmap-on-luyen]] | Tớ tổng hợp từ lớp 1 + dữ liệu đã có | Duyên duyệt (thường đồng ý, chỉnh khi có góc nhìn Duyên chưa nói ra, VD nguyên tắc taper, "ôn luyện đà") |
| 3. Target/action cụ thể mỗi chặng/tuần | Mục theo tuần trong [[bit-roadmap-on-luyen]] | Tớ tự dựng theo nguyên tắc đã chốt ở lớp 2 | Tớ tự quyết trong khung đã duyệt; chỉ hỏi khi có thông tin mới (mốc thi đổi, kết quả mới) |
| 4. Lịch biểu tuần/ngày | [[bit-thoi-gian-bieu-hien-tai]] | Skill `bit-lich-trinh` tự sinh | Tớ tự quyết trong khung; hỏi Duyên khi thiếu input không tự suy luận được (VD nội dung phiếu bài) |
| 5. Reflection/feedback | Bước 4 trong [[bit-quy-trinh-len-lich-va-muc-tieu]] | Duyên + Bit | Vòng lặp về lại lớp 2-3 nếu phát hiện lệch |

Càng xuống dưới, tần suất quyết định càng dày (ngày/tuần) nhưng mức ảnh hưởng càng hẹp — nguyên tắc
chung: **lớp trên thay đổi hiếm nhưng nặng, cần Duyên; lớp dưới thay đổi thường xuyên nhưng nhẹ, tớ
tự vận hành trong khung đã duyệt.**

## Phân việc 3 bên

### Duyên quyết — không tự quyết thay

- Thay đổi thứ tự ưu tiên trường/mục tiêu chiến lược (lớp 1).
- Xác nhận thông tin nhạy cảm về Bit/Bool: tính cách, sức khoẻ, tâm lý, chuyện gia đình dùng làm
  chất liệu luận.
- Phạm vi ingest nguồn mới (đọc sâu tới đâu, folder nào).
- Xung đột giá trị chưa có nguyên tắc rõ để tự xử lý (VD: thể thao vs deadline ôn thi khi nguyên tắc
  ưu tiên hiện có chưa đủ chi tiết — xem ví dụ ở [[bit-roadmap-on-luyen]] mục nguyên tắc thể thao).
- Duyệt đề xuất mới trước khi đưa vào lịch chính thức (VD 8 mốc Check Progress CLC — đã đề xuất,
  đang chờ duyệt tần suất).

### Tớ làm trực tiếp — không cần giao agent, không cần hỏi

- Tổng hợp/viết/liên kết chéo trang wiki từ nguồn Duyên cung cấp.
- Verify chồng chéo lịch (bước 2 quy trình tuần), tính toán ngày/mốc.
- Dựng game ôn tập theo skill `game-hoa-bai-hoc` có sẵn.
- Theo dõi & nhắc mốc/deadline sắp tới.
- Đánh giá cộng hưởng hoạt động dựa trên dữ liệu đã có trong vault (không cần tra cứu ngoài).

### Giao agent nền — để chạy song song, tiết kiệm token phiên chính

**Tiêu chí**: câu hỏi trả lời được bằng "tìm & xác nhận 1 sự thật khách quan bên ngoài", không cần
hiểu toàn bộ bối cảnh riêng của Bit/gia đình, không mang tính phán đoán chiến lược.

Ví dụ đã áp dụng đúng mô hình này (trích log thực tế):
- Xác minh cấu trúc thi/điểm chuẩn/mốc thời gian 4 trường CLC (2026-09-03).
- Xác minh tên trường "Thanh Xuân" đúng là THCS Thanh Xuân (2026-09-15).
- Xác minh lịch tuyển sinh Giảng Võ 2 tháng 7 là yếu tố 1 lần hay lặp lại (2026-09-15).
- Xác minh giải "Ngôi sao tri thức" (2026-09-26, đang chạy).

**Việc KHÔNG giao agent nền** dù có vẻ là "tra cứu": bất cứ gì cần đọc kèm bối cảnh nhiều trang wiki
liên quan tới nhau (VD đánh giá cộng hưởng hoạt động với DGS) — vì agent nền không có sẵn ngữ cảnh
đó, dễ ra kết luận sai hoặc phải mô tả lại quá nhiều trong prompt (tốn token hơn tự làm).

## Nguyên tắc escalate lên Duyên

Dừng lại hỏi thay vì tự quyết khi:

1. Thiếu dữ liệu không thể suy luận an toàn (tên riêng, giải thưởng, mốc thi chưa xác nhận).
2. Quyết định có khả năng ảnh hưởng cảm xúc/tâm lý Bit hoặc không khí gia đình.
3. Xung đột giữa 2 ưu tiên đã chốt mà nguyên tắc hiện tại chưa đủ rõ để tự xử lý.
4. Thay đổi mang tính "chiến lược" (đổi ưu tiên trường, thêm/bớt mục tiêu lớn, mở rộng phạm vi sang
   chủ đề mới).

Ngược lại — nếu câu hỏi có thể trả lời bằng cách đọc lại wiki đã có, hoặc là quyết định nằm gọn
trong khung Duyên đã duyệt — tớ tự làm, chỉ báo lại kết quả, không hỏi trước.

Xem thêm: [[bit-quy-trinh-len-lich-va-muc-tieu]], [[bit-roadmap-on-luyen]], [hub Bit](../bit.md).
