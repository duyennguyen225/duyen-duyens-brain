---
name: portfolio-hoc-sinh
description: Dựng hoặc cập nhật hồ sơ học sinh (portfolio PDF A4) cho Bit, Bool để nộp/phỏng vấn học bổng, xét tuyển — gom giấy khen/chứng chỉ từ Drive, lập Sheet danh sách giải, dựng PDF, hướng dẫn con nói 3–5 phút, trả lời câu "tóm tắt thành tích" trong form. Dùng khi Duyên nói "làm portfolio", "làm hồ sơ học sinh", "cập nhật hồ sơ", "danh sách giải thưởng", "form hỏi thành tích". Đúc 14/12/2026 từ lần làm portfolio IB 12/12 (4 bản v1→v4).
---

# Skill: Portfolio học sinh

Mẫu đã chạy: [trang hồ sơ Bit](../../../wiki/cong-viec/bit-profile-hoc-bong-nguyen-lieu.md), nguồn dựng
[production/bit-portfolio-ib/](../../../production/bit-portfolio-ib/).

## 1. Gom nguyên liệu (chưa dựng)
- Đọc trang hồ sơ cũ trước: có mục đã bổ sung nhưng **chưa vào** PDF/Sheet (ví dụ 5 lần Thủ khoa đai, 14/12).
- Liệt kê folder giấy tờ trên Drive; ảnh HEIC làm theo skill [`drive-doc-ghi-nguon`](../drive-doc-ghi-nguon/SKILL.md)
  (tìm folder PNG có sẵn trước khi chuyển; làm việc trên ổ D:).
- Lọc trùng, snapshot vào `raw/`, ghi nhãn chỗ đọc không chắc (chữ viết tay).
- Lời Duyên kể thêm về thành tích: ghi vào `raw/` và dùng; không đòi chứng cứ.

## 2. Chốt với Duyên trước khi dựng
Gửi ai, hạn, ngôn ngữ, có in không, phẩm chất/câu chuyện muốn mở đầu. Hạn gấp thì nêu giả định rồi làm luôn.

## 3. Danh sách giải
Bảng theo 7 danh mục (chứng chỉ Anh · học tập · Toán & STEM · ngôn ngữ & biểu diễn · nghệ thuật · thể thao ·
cộng đồng), mới → cũ, có link file gốc → Google Sheet. Con số tổng (số giải, huy chương) đếm bằng script.

## 4. Dựng PDF
Khung 10 trang: bìa → giới thiệu + số liệu + hành trình → một trang spotlight → học tập → tiếng Anh → thể thao →
nghệ thuật → cộng đồng → 2 trang danh sách. Đổi số trang/mục theo yêu cầu từng trường.
- Thư mục làm việc ngoài git, ví dụ `.work-bit-portfolio/` (ảnh trẻ em **không commit**), bố cục:
  `site/template.html`, `site/img/`, `notes.tsv`.
- `build_data.py` → `awards.json` + `awards.csv`; `render.py` → `site/index.html`; in bằng Edge:
  `msedge --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=15000 --print-to-pdf=<pdf> file:///<site/index.html>`
- ⚠ `build_data.py` bản 12/12 còn trỏ tới một file kết quả tìm Drive của phiên cũ (đường dẫn tuyệt đối): lần sau
  phải thay bằng danh sách link mới. `render.py` có dòng "hành trình" viết cứng, sửa tay khi có giải mới.
- Người chơi khác (Bool): đổi màu theo bộ kit của con, skill [`dung-bo-thiet-ke-game`](../dung-bo-thiet-ke-game/SKILL.md).

## 5. Quy tắc bắt buộc (lý do: Duyên sửa qua v1→v4)
- [ ] Văn bản gửi ngoài dùng **tên thật** (Nhật Minh), không biệt danh. *Verify*: tìm "Bit" trong chữ của PDF.
- [ ] Trang 1 thấy ngay các con số tổng quan.
- [ ] Cân đối sáng–tối, giữ màu nhận diện của con.
- [ ] Ưu tiên ảnh có mặt con.
- [ ] Không viết hộ suy ngẫm của con; chừa ô cho con tự viết.
- [ ] *Verify*: render từng trang ra ảnh và xem bằng mắt; đếm số trang; số liệu trên bìa khớp Sheet.

## 6. Giao và lưu
- Tải PDF lên Drive (không ghi đè được: tạo file mới, đổi tên bản cũ "(BAN CU vN - khong dung)").
- Artifact công khai cho hồ sơ có ảnh trẻ từng bị hệ thống chặn → giao bằng PDF, không tìm cách lách.
- Bài nói 3–5' là khung, không để học thuộc → `production/<con>-...-chia-se-3-5-phut.md`.
- Form hỏi "tóm tắt thành tích": viết từ Sheet, chỉ mục tiêu biểu, lưu `production/`.
- Cập nhật trang hồ sơ + [sổ sản phẩm](../../../wiki/san-pham/so-san-pham-theo-phien.md).
