# Hub: Giải mã gen (GMG)

Trang gom nhóm — không phải danh mục thứ 5. Đây là dữ liệu giải mã gen (GMG — kết hợp nhiều nguồn:
báo cáo ứng dụng thương mại kiểu Genetica/G-Kid Pro, tư vấn qua Zoom với coach, hồ sơ khám sức khoẻ
thật) của 11 thành viên gia đình Duyên. Các trang liên quan nằm đúng danh mục thường (hiện tất cả đều
là **Khái niệm** — hồ sơ tương đối tĩnh, chưa có "công việc đang chạy" để áp dụng khuyến nghị lối
sống), đánh dấu tiền tố `gen-` và liệt kê lại ở đây. Nguồn thô gom ở
[`raw/giai-ma-gen/`](../raw/giai-ma-gen/) (mỗi người 1 thư mục con, cộng thư mục
[`_chung/`](../raw/giai-ma-gen/_chung/) cho tài liệu liên quan tới nhiều người).

**Nguồn Drive**: folder gốc "Giải mã gene" nằm trên tài khoản Google Drive **ngohoangthanhp2@gmail.com**
(khác với Drive công ty sieuthivw@gmail.com dùng cho các chủ đề khác trong vault). Kết nối qua
Composio với entity riêng `duyen-personal-drive` (tách biệt hoàn toàn với entity `vietwise` của repo
"Siêu Thị VW Online AI agent" — dùng script/venv của repo đó
(`D:\Sieu Thi VW Online\AI agent\.venv\Scripts\python.exe` + `config/composio.py` của repo đó) nhưng
với `user_id="duyen-personal-drive"` khi cần đọc lại hoặc bổ sung dữ liệu sau này. **Không** cài thêm
bản Composio/`.env` riêng trong chính vault DUYÊN'S BRAIN — từng có agent làm nhầm việc này lúc ingest
lần đầu (27/9/2026), đã dọn sạch.

**Cách xử lý dữ liệu (áp dụng cho mọi lần bổ sung sau này)**: đọc kỹ và trích đầy đủ vào wiki các file
"Danh sách gen" (kết quả gen đã lọc, kèm bảng/biểu đồ), "Bản đồ lối sống"/"Hồ sơ lối sống biểu sinh"
(khuyến nghị lối sống), transcript buổi tư vấn. **Không tải nội dung** các báo cáo gen thô cực nặng
(G-Pro/G-Stroke/G-Sleep/Genetica Kid đầy đủ, 80-90MB/người) và mọi audio/video buổi tư vấn — chỉ ghi
tên + link Drive để tra cứu khi cần, dưới mục "Tài liệu chưa xử lý" của từng trang.

## Khái niệm

- [gen-ong-ngoai.md](khai-niem/gen-ong-ngoai.md) — Ông ngoại (Nguyễn Văn Sáu, 1958): gói G-Stroke gắn cờ 12 biến thể bất lợi liên quan đột quỵ; đang có nhiều bệnh nền thật (COPD, tăng huyết áp, thiếu máu, hạ natri máu, suy thận nhẹ, mới phát hiện nang thận trái) — transcript có nhắc gen nguy cơ phình mạch não, khuyến nghị chụp MRI/CT sọ não (hồ sơ khám hiện chỉ có X-quang ngực).
- [gen-ba-ngoai.md](khai-niem/gen-ba-ngoai.md) — Bà ngoại: cùng gói G-Stroke, 13 biến thể bất lợi (nhiều hơn Ông ngoại 1) nhưng rủi ro tổng thể được đánh giá thấp hơn vì hiện đang khoẻ, có tập thể dục đều; đáng chú ý đau đầu, xương khớp/tê tay, và gen nguy cơ Alzheimer (theo lời kể, chưa thấy trong bảng 13 gen).
- [gen-bac-thuy.md](khai-niem/gen-bac-thuy.md) — Bác Thủy: 97 gen + buổi tư vấn Zoom trực tiếp; xu hướng mạo hiểm cao nhưng bị cân bằng bởi gen lo lắng nên sống thận trọng, mất ngủ/mỡ bụng di truyền từ bên ngoại; 18 loại ung thư sàng lọc đều âm tính. Ghi nhận điểm lạ: coach vài lần gọi nhầm Bác Thủy là "Ngọc".
- [gen-dan-anh.md](khai-niem/gen-dan-anh.md) — Đan Anh (con Bác Thủy, 17 tuổi): có cả gen thật (app G-Kid Pro) lẫn 2 báo cáo lối sống thuần khai báo; 5 trụ cột ưu tiên (giấc ngủ, da/nội tiết, dinh dưỡng, vận động, quản lý stress học tập), tư duy logic mạnh. **Lưu ý**: 1 báo cáo "lối sống thuận gen" khác của cùng thương hiệu ghi genotype SAI LỆCH so với gen thật đã kiểm chứng (COMT/VDR/BDNF/FKBP5) — ưu tiên dùng số liệu từ báo cáo G-Kid Pro.
- [gen-duyen.md](khai-niem/gen-duyen.md) — Duyên: không mang đột biến gây bệnh trên panel 17 loại ung thư; nhưng **G-Stroke 8/73 gen bất lợi, 0 gen bảo vệ** liên quan đột quỵ (tín hiệu đáng chủ động, không phải bản án) + đột biến ALDH2 (Asian Flush); dữ liệu khám SK 2023-2024 xác nhận thiếu máu thiếu sắt kéo dài + nhân tuyến giáp/tuyến vú cần theo dõi định kỳ.
- [gen-thanh.md](khai-niem/gen-thanh.md) — Thành (chồng Duyên): đột biến gây bệnh duy nhất là ALDH2 (Asian Flush); nguy cơ đột quỵ mức trung bình-cao (5.9/10, 11/73 gen bất lợi); toàn bộ 14 panel ung thư di truyền âm tính.
- [gen-bit.md](khai-niem/gen-bit.md) — Bit (Nhật Minh, 10 tuổi lúc soạn tài liệu): tiềm năng IQ/ngôn ngữ nổi bật, EQ/nhận thức/âm nhạc thấp hơn — hướng "kỹ sư tư duy hệ thống"; gen COMT+MAOA ("dễ nóng, cần hạ nhiệt trước khi nói chuyện"), VDR AA + MTHFR (khuyến nghị theo dõi Vitamin D/Homocysteine định kỳ). **Lưu ý: nguồn coaching tiêu dùng, không phải xét nghiệm lâm sàng — không nên coi là chẩn đoán tính cách.**
- [gen-bool.md](khai-niem/gen-bool.md) — Bool (Nhật Linh, 5 tuổi lúc soạn tài liệu): tiềm năng đồng đều hơn Bit — hướng "điều tra viên chính"; cùng khung COMT+MAOA, thêm MTHFR TT (Folate) và OXTR (thấu cảm cao, dễ tổn thương bởi la mắng). Cùng lưu ý về bản chất coaching tiêu dùng như Bit.
- [gen-ngoc.md](khai-niem/gen-ngoc.md) — Ngọc: báo cáo GMG 60 trang toàn diện; 16 loại ung thư di truyền sàng lọc đều âm tính, không có đột biến Asian Flush.
- [gen-minh.md](khai-niem/gen-minh.md) — Minh: chỉ có báo cáo G-Stroke riêng (73 gen), 14 biến thể bất lợi (CDKAL1, CDKN2B-AS1 đáng chú ý nhất) — không có dữ liệu dinh dưỡng/tính cách/thể chất như báo cáo của người khác trong nhà.
- [gen-minh-khoi.md](khai-niem/gen-minh-khoi.md) — Minh Khôi (con Minh & Ngọc theo dữ liệu, 6 tuổi lúc tư vấn — **nickname xác nhận là "Mỡ"**, xem mục Ghi chú bên dưới): "gen thiên tài kiểu im lặng" — IQ tiềm năng cao, mạnh quan sát/thực hành nhưng yếu EQ và nhận thức thị giác; nóng tính gốc "gen chiến binh", khuyến nghị tránh đòn roi, tăng vận động ngoài trời.

## Ghi chú / câu hỏi mở cần Duyên xác nhận

Phát sinh trong lúc ingest (27/9/2026), đối chiếu chéo giữa các trang:

1. **Danh tính "Mỡ" = Minh Khôi** — 2 agent độc lập (xử lý nhánh Bác Thủy và nhánh Minh Khôi) cùng
   kết luận: file "Gen Mỡ.pdf" nằm trong đúng thư mục Minh Khôi, nội dung giống hệt "Minh Khôi - Danh
   sách gen.pdf". Khá chắc chắn, dù không có dòng chữ nào xác nhận trực tiếp 100%.
2. **Nhầm lẫn tên giữa 2 nhánh gia đình** — trong transcript tư vấn của Minh Khôi, chuyên gia gọi phụ
   huynh trên cuộc gọi (tự nhận là mẹ bé) là **"bạn Thủy"**, không phải "Ngọc" như giả định quan hệ
   Minh Khôi = con của Minh & Ngọc. Đồng thời, trong buổi tư vấn của **Bác Thủy** (nhánh hoàn toàn
   khác), coach cũng vài lần gọi nhầm Bác Thủy là **"Ngọc"**. Hai nhầm lẫn này đối xứng nhau một cách
   đáng ngờ — có thể coach quản lý nhiều khách hàng cùng lúc và nhầm tên qua lại giữa các buổi, hoặc
   có mối liên hệ thật giữa 2 nhánh (Bác Thủy — Ngọc/Minh) mà vault chưa nắm được. **Cần Duyên xác
   nhận quan hệ thật giữa các nhánh này** để sửa lại nếu cần.
3. **Đan Anh — 1 báo cáo có genotype sai lệch**: file "Bản Đồ Lối Sống_0626_Prevana" (cùng thương
   hiệu/coach với Minh Khôi) ghi genotype khác với báo cáo gen thật (G-Kid Pro) đã kiểm chứng — xem
   chi tiết ở [[gen-dan-anh]]. Dấu hiệu cho thấy một số báo cáo "lối sống theo gen" của thương hiệu
   này có thể được biên soạn/điền tay không hoàn toàn khớp dữ liệu gen thật — nên ưu tiên đối chiếu
   với báo cáo gen gốc khi có mâu thuẫn.
4. **3 Google Doc của Thành gần trống** (Lịch sử bệnh lý, Mong muốn, Hồ sơ y tế thực tế) — 2 file đầu
   có nội dung ngắn thật, file thứ 3 chỉu có 1 dòng to-do chưa điền.
5. Các báo cáo "gen tính cách" (COMT/MAOA/OXTR...) trong toàn bộ 11 hồ sơ đều đến từ ứng dụng
   coaching/marketing tiêu dùng, không phải xét nghiệm gen lâm sàng do bác sĩ di truyền chỉ định —
   áp dụng cho mọi trang, không chỉ riêng Bit/Bool.

Nhật ký hoạt động: dùng chung [log.md](log.md) của vault gốc (xem mục `giai-ma-gen`/`gen` trong đó).
