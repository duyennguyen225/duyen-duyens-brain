---
name: lich-dang-facebook-3-bai
description: Soạn lịch đăng Facebook cá nhân Nhat Duyen Nguyen 3 bài/ngày (06:30 Nhân hiệu, 12:15 Sản phẩm Siêu thị, 20:30 Mẹ Bit Bool) cho 1 tuần, xuất Excel nội dung nháp để Duyên duyệt. Dùng khi Duyên nói "soạn lịch đăng Facebook tuần sau", "lên bài FB tuần này", hoặc lịch chạy "Soạn lịch đăng FB tuần" gọi. Đúc 18/12/2026.
---

# Lịch đăng Facebook 3 bài/ngày

Claude chỉ **soạn nháp**. Duyên duyệt rồi mới đăng (hiến chương mục 3, 4). Không tự đăng, không đăng lên fanpage Siêu thị (fanpage chỉ để tham khảo, Duyên chốt 18/12/2026).

## Thư mục skill
- `SKILL.md` (file này): cách làm.
- `cau-hinh.json`: kênh, 3 giờ đăng, 3 vai, link CTV, hashtag ký tên. Đổi kênh/giờ thì sửa file này.
- `khung.json`: phần tĩnh của file Excel (hướng dẫn, khung 30 ngày, phân tích tự động hoá, bảng skill & lịch chạy).
- `tao-lich-dang-fb.py`: xuất Excel. `python tao-lich-dang-fb.py <bai-dang.json> khung.json <ra.xlsx>`.

Đầu ra mỗi tuần: `production/facebook/bai-dang-<ngày bắt đầu>.json` và `production/facebook/lich-dang-facebook-3-bai-ngay_<ngày bắt đầu>.xlsx`.

## Các bước
1. **Đọc nhân hiệu** (luật số 1): `wiki/quy-trinh/nhan-hieu-brand-voice-dna.md`, `wiki/cong-viec/nhan-hieu-tru-cot-noi-dung-gen-root.md`, `wiki/khai-niem/nhan-hieu-hanh-trinh-va-chat-lieu-story.md`. Đọc `wiki/ban-giao.md` để lấy chuyện mới của Bit, Bool trong tuần.
2. **Xem tuần trước**: mở file `bai-dang-*.json` gần nhất, không lặp chủ đề/sản phẩm trong 2 tuần; đọc cột "Duyên ghi chú" của Excel tuần trước để sửa giọng.
3. **Chọn 7 sản phẩm** từ trang CTV `sieuthivietwise.vn/2/` (đọc bằng trình duyệt trên máy; máy đám mây bị chặn host này). Lấy giá trên web, dữ kiện từ hồ sơ `wiki/san-pham-*.md` của repo vietwise-ai-agents. Chưa có hồ sơ thì để `[Duyên điền]`, không đoán.
4. **Viết 21 bài** theo `cau-hinh.json`: 06:30 Nhân hiệu (Gen, năng lượng, AI, Global, BrSE), 12:15 Sản phẩm (how-to + chuyện người làm, Format A; bài cuối tuần Format B), 20:30 Mẹ Bit Bool (story thật). Format A: Hook → Story → "Duyên nhận ra…" → 1–3 câu hỏi → CTA mềm. Manifesto đúng 1 bài/tuần.
5. **Soát trước khi xuất** (bắt buộc, đọc lại file JSON thật):
   - Chỗ cần chuyện thật để `[Duyên điền: ...]`, không bịa trải nghiệm.
   - Không: FOMO, "bạn nên/phải", "chữa/khỏi/đặc trị/thải độc/sạch 100%", số liệu chưa đo.
   - Không công khai: kết quả gen, điểm thi, tên trường, học bổng, ảnh mặt con nếu Duyên chưa cho.
   - Link sản phẩm để ở bình luận đầu, không trong thân bài.
6. **Xuất Excel** bằng `tao-lich-dang-fb.py`, mở lại kiểm đủ 21 dòng và sheet "Lịch tuần (xem nhanh)" đúng thứ/ngày.
7. **Giao Duyên qua Google Sheet**: tải file Excel lên Google Drive dạng Google Sheet (tên `Lịch đăng Facebook 3 bài/ngày <từ>–<đến>`), gửi link. Duyên sửa thẳng trong Sheet (cột Nội dung nháp, Trạng thái, Duyên ghi chú) rồi nhắn "đã duyệt"; Claude đọc lại Sheet, chép bản đã duyệt về `production/facebook/` (JSON + Excel). Nói rõ số chỗ `[Duyên điền]`. Ghi `wiki/log.md`.

## Sau khi Duyên duyệt
Phương án đang dùng: **B** (sheet "Phân tích tự động hoá"): Duyên hẹn giờ trên app Facebook điện thoại (trang cá nhân bật Chế độ chuyên nghiệp). Meta không cho công cụ nào tự đăng lên trang cá nhân (bỏ `publish_actions` từ 01/08/2018).

## Nhân bản cho kênh/người khác
1. Chép cả thư mục này, đổi tên (ví dụ `lich-dang-facebook-<ten>`), sửa `name` trong frontmatter.
2. Sửa `cau-hinh.json` (kênh, giờ, vai, link CTV, hashtag).
3. Bước 1 trỏ sang trang Brand Voice của người đó.
4. Tạo lịch chạy mới, tên riêng. Không cần sửa code.
