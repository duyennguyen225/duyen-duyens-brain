# Trao đổi khởi động — Kế hoạch thi lớp 6 Chất lượng cao cho Bit

Nguồn: trao đổi giữa Duyên và AI, ban đầu diễn ra trong repo "Siêu Thị VW Online AI agent"
(raw/knowledge/giao-duc-bit-bool/), sau đó chuyển hẳn sang vault riêng này ngày 2026-08-20.

## Bối cảnh do Duyên cung cấp

- Bit là con trai lớn của Duyên, hiện đang học **lớp 5**.
- Bit có nhiều đam mê và hứng thú với các môn học trải nghiệm.
- Mục tiêu: thi đỗ vào **lớp 6 Chất lượng cao (CLC)**, ưu tiên một trường **"mở", hiện đại** —
  giúp con khai phá được "châu ngọc" (tiềm năng/năng khiếu riêng), song song với việc được trải
  nghiệm các môn con yêu thích, không chỉ luyện thi khô cứng.
- Mong muốn: có chương trình/lịch học cụ thể để con có chiến lược chinh phục mục tiêu và toả sáng.

## Cách làm việc đã thống nhất

Dùng đúng kiến trúc 4 lớp của vault này: Duyên thả tài liệu raw (ảnh bảng điểm, PDF đề mẫu,
thời khoá biểu, thông tin trường...) vào `raw/`, đặt tên kebab-case (thêm ngày nếu có tính thời
điểm), rồi yêu cầu AI "ingest" — AI sẽ đọc, tổng hợp vào `wiki/`, cập nhật `index.md` và
`log.md`. Không sửa/xoá gì trong `raw/`.

## Checklist thông tin cần thu thập (7 nhóm — Duyên cung cấp dần, không cần đủ ngay)

1. **Hồ sơ Bit** — ngày sinh, trường đang học, tính cách/thế mạnh tự nhiên (học nhanh kiểu gì,
   hào hứng/chán nản khi nào), sức khoẻ cần lưu ý.
2. **Học lực hiện tại** — bảng điểm/phiếu liên lạc gần nhất, môn mạnh/yếu, dạng bài hay sai, kết
   quả các kỳ thi thử đã tham gia (nếu có).
3. **Chương trình học ở trường hiện tại** — bộ SGK đang học, có học tăng cường tiếng Anh/song
   ngữ không.
4. **Trường/mục tiêu đang nhắm tới** — danh sách trường CLC đang cân nhắc, cấu trúc bài thi mỗi
   trường (môn thi, phỏng vấn/xét hồ sơ), điểm chuẩn/tỷ lệ chọi năm gần nhất, mốc thời gian thi,
   lý do chọn trường.
5. **Lịch học/hoạt động hiện tại** — thời khoá biểu ở trường, các lớp học thêm/năng khiếu đang
   theo, thời gian rảnh thực tế trong tuần.
6. **Đam mê & môn trải nghiệm** — các môn/hoạt động Bit yêu thích đang tham gia, thành tích/giải
   thưởng nếu có (có thể dùng làm hồ sơ năng lực).
7. **Tài liệu ôn luyện đã có** — sách/bộ đề đang dùng hoặc định mua, trung tâm luyện thi đang học
   (nếu có).

## Trạng thái

Chưa nhận được raw data cụ thể nào — đang chờ Duyên cung cấp theo checklist trên. Khi có, thả
file vào `raw/` (thư mục này) rồi yêu cầu ingest để AI dựng roadmap ôn luyện + lịch tuần cụ thể,
cân bằng giữa ôn thi và giữ đam mê của Bit.
