# Văn Next Nobel — buổi 16 + tăng cường: tiến độ của Bit và game (1/11/2026)

Hub: [[van-next-nobel]] · Kiến thức: [[van-next-nobel-cau-van-ta-canh-va-tang-cuong]] · Game gốc buổi 15: [[van-next-nobel-game-phong-thi-buoi-15]].

## Yêu cầu của Duyên (1/11)
"Next Nobel vừa cập nhật 2 folder: Buổi 16_25102026, và Tăng Cường_Văn Tả Cảnh, Văn Sáng Tạo — ingest và kết hợp tạo game."

## Tiến độ của Bit (bảng "Đồng hành cùng phụ huynh" 25/10, dòng STT 7 — Ngô Nhật Minh = Bit)
| Mục | Điểm | Nhận xét cô |
|---|---|---|
| Bài về nhà phiếu 15 (tả hồ vào thu) | **7.0** | "Con chưa tả rõ đặc trưng của hồ nước vào mùa thu." |
| Thực hành trên lớp buổi 16 | **8.25** | (không có nhận xét) |

Đối chiếu lớp (29 bạn): BTVN phần lớn 7.0, cao nhất đọc được 8.25–8.5; thực hành phổ biến 7.0–8.5. **Hơn nửa lớp** nhận cùng một lời nhắc "chưa tả hồ vào mùa thu" nên đây là lỗi của đề chung, không riêng Bit. Hai buổi trước: buổi 15 thực hành 7,5 (phiếu 14 "quên bài"); Bit làm bài về nhà lần này (khác buổi 15). Xu hướng thực hành: 7,5 → **8,25**.

**Mảng cần củng cố (từ nhận xét cô + vở)**: nêu đặc trưng mùa (bám đề nhiều chỗ, không lẫn hoa mùa hè); viết câu có 2–3 vị ngữ, so sánh/nhân hoá, cảm xúc. Vở buổi 16: mục III Thực hành để trống.

## Nguồn đã nạp
- `raw/van-next-nobel/buoi-16-25102026-drive-snapshot.md` — phiếu 16 (text), vở 3 trang (ảnh, đọc bằng mắt), bảng đồng hành 29 bạn.
- `raw/van-next-nobel/buoi-tang-cuong-2710-2810-drive-snapshot.md` — dàn ý chung (27/10), bảng hồ theo thời gian (28/10), pptx kể chuyện sáng tạo (8 slide, 2 ảnh SGK).

## Game — cùng link "Phòng Thi Văn" (thêm 3 đề, không sửa đề buổi 15)
Link: https://claude.ai/artifact/DfbpJRJWzRXWTScQpjRpiN (version 3). Module riêng `production/bit-van-next-nobel/data-van-nn16.js` đẩy vào `D.van_extra`, engine gộp vào môn Tiếng Việt; `index.html` chỉ thêm một dòng nạp script.

| Đề | Giờ | Nội dung |
|---|---|---|
| **Buổi 16 · Đề Full** | 40' | **A (22')** bám phiếu 16: 7 câu chọn + 1 câu sắp xếp (7 câu đoạn mùa hè từ trên xuống dưới) + viết 4 câu (Bài 1: vị ngữ / so sánh–nhân hoá / cảm xúc / hoa đào, 6 điểm) + viết **đoạn mùa hè** (Bài 2, 10 điểm). **B (18')**: 7 câu (lỗi lạc đề mùa thu, nét đặc trưng thu, bảng mùa–cây, dàn ý chung, mẫu câu, B5) + sắp xếp 5 câu **Hồ Gươm theo thời gian** + viết lại **đoạn hồ vào thu** (10 điểm, có nhóm "ĐẶC TRƯNG THU" 3 điểm nhắm đúng lỗi của Bit) |
| **Buổi 16 · Đề Nhanh** | 15' | 15 câu chọn/sắp xếp của hai phần, không viết giấy |
| **Tăng cường · Kể chuyện sáng tạo** | 20' | 5 câu (3 cách kể sáng tạo, mở đoạn đóng vai, bổ sung suy nghĩ, viết tiếp kết Cánh đồng hoa, kết giữ ngôi kể) + viết đoạn **đóng vai Bống** kể lại "Thanh âm của gió" (10 điểm, hiện truyện gốc để đối chiếu) |

Barem viết: 10 mục × 1 điểm, 4 nhóm như v2 của buổi 15 (đoạn mùa hè: BÁM ĐỀ 3 · Ý+TRÌNH TỰ 3 · CÂU VĂN 2 · CẢM XÚC+TRÌNH BÀY 2; hồ vào thu: BÁM ĐỀ 3 · ĐẶC TRƯNG THU 3 · Ý+TRÌNH TỰ 2 · CÂU VĂN+TRÌNH BÀY 2; đóng vai: ĐÚNG VAI 3 · CHI TIẾT SÁNG TẠO 4 · DIỄN ĐẠT 3). **Vault tự soạn, cô không có thang chấm.**

**Nguồn của câu**: câu trắc nghiệm "tự soạn" từ nội dung cô (đáp án có nguồn là phiếu/vở/bảng); đáp án 4 câu sắp xếp lấy từ trình tự cô dạy; vị trí đáp án đúng xoay theo quy tắc cố định.

**Kiểm tra đã chạy**: kiểm dữ liệu bằng node (mọi đáp án trong khoảng, sắp xếp hợp lệ, điểm 26 = 6+10+10; 10 điểm đề sáng tạo); headless Chrome 400px chạy trọn luồng (làm → nộp → tự chấm → duyệt → kết quả) cho 4 đề, in được cả 3 đề mới, không lỗi console. **Chưa** thử nút In đề trên Artifact thật, chưa nghe/thử trên máy Bit, chưa soát bằng mắt từng màn hình đề mới.

## Tên các đề (đổi 1/11, version 4, theo yêu cầu Duyên: hào hùng sử/văn Việt Nam + ghi rõ buổi)
Mã đề giữ nguyên (lịch sử điểm không mất). Buổi 15 Full = **Hịch Tướng Sĩ**; buổi 15 Nhanh = **Bạch Đằng Giang**; buổi 16 Full = **Bình Ngô Đại Cáo**; buổi 16 Nhanh = **Chi Lăng**; tăng cường = **Thánh Gióng**. Môn đổi tên "Văn Việt Nam — Next Nobel". Mỗi tên ghi thêm "Buổi N" và nội dung (sắp xếp ý / viết câu / kể chuyện sáng tạo).

## Việc mở
- Thử game trên thiết bị của Bit; nút In đề.
- Xác nhận ngày tăng cường (27/10, 28/10 suy từ tên file).
- Bit làm lại **bài hồ vào thu** (đề B) để kiểm chứng đã nêu rõ đặc trưng thu chưa; Duyên dán kết quả "Sao chép kết quả" vào chat để phân tích.
- Chưa có điểm bài kiểm tra/giữa kì của cô cho giai đoạn này; chưa có phiếu 17 (buổi 17 ~1/11).
