---
name: brse-tieng-nhat-nghien-cuu
description: Nghiên cứu thị trường/nhu cầu tiếng Nhật và nghề BrSE (cùng các role dùng tiếng Nhật trong IT), đánh giá level năng lực BrSE theo khung 6 level có trục AI, và phân tích JD/khung level của một công ty cụ thể (Sun*, FPT…). Dùng khi Duyên nói "điều tra thị trường tiếng Nhật", "nhu cầu học/làm tiếng Nhật", "đánh giá role BrSE/comtor", "xem JD BrSE của công ty X", "level BrSE", "khung năng lực", "cập nhật xu hướng AI cho BrSE", hoặc khi bắt đầu thiết kế khoá đào tạo tiếng Nhật/BrSE. Đúc 21/12/2026 từ phiên 29/11 (báo cáo thị trường, 5 agent) + 21/12 (JD Sun*, khung 6 level).
---

# Skill: Nghiên cứu tiếng Nhật & BrSE

**Đọc trước** (luật số 1 hiến chương — tham chiếu 2nd brain):
1. [Biên bản bàn giao](../../../wiki/cong-viec/brse-ban-giao-nghien-cuu-2026-12-21.md) — đã làm gì, số liệu nào cần cẩn trọng, việc đang chờ.
2. [Khung 6 level](../../../wiki/khai-niem/brse-khung-level-nang-luc-ai.md) và [thị trường 2026](../../../wiki/khai-niem/brse-thi-truong-tieng-nhat-2026.md).
3. Hub [brse.md](../../../wiki/brse.md). Nói rõ đã dựa vào trang nào.

Duyên là BrSE 11 năm, N2: không giải thích kiến thức nền BrSE/PM/BA/tester. Trả lời tiếng Việt, xưng tớ/cậu, kết quả trước.

## Chế độ A — Điều tra thị trường (lớn, nhiều mảng)
1. Nêu kế hoạch ngắn (mảng, model, nơi lưu) rồi làm; câu hỏi mơ hồ thật sự mới hỏi.
2. Chia mảng **loại trừ nhau**; mặc định 5 mảng đã chạy tốt: (a) thế giới + Trung Quốc, (b) phía Nhật (lao động, du học, visa – yêu cầu tiếng), (c) Việt Nam (đào tạo, tuyển dụng, lương), (d) IT + role-by-role, (e) AI thay đổi học & làm.
3. **Chọn model theo độ khó** (Duyên yêu cầu tối ưu token): thu thập số liệu → `sonnet`; phân tích nghề/AI, viết báo cáo → `opus`. Mỗi agent: giới hạn ~12–22 lượt tìm, ghi chú ≤2.000–3.000 từ, mỗi số có link. Chạy song song trong 1 lượt.
4. Lưu: `production/<chủ-đề>/research_notes/<tiêu đề>/` + `production/<chủ-đề>/reports/<tiêu đề>.md`. Không mở vòng điều tra thứ 2 trừ khi thiếu hẳn một mảng.
5. Báo cáo tiếng Việt; tách **số đo / công bố của doanh nghiệp / ý kiến / nhận định**; dấu **†** cho mục chỉ thấy qua tóm tắt tìm kiếm.
6. Báo tổng token đã dùng (lần 29/11: ~730 nghìn) — nhiều agent nhanh nhưng không rẻ.

## Chế độ B — Phân tích JD / level của một công ty
1. Fetch trang tuyển dụng bằng agent `web-fetch` (trích nguyên văn ngắn); tìm thêm khung level công khai (tiếng Việt + tiếng Nhật).
2. **Snapshot vào `raw/brse/<ngày>-<công-ty>-….md`** (trang đổi theo thời gian; lời kể/chat Duyên dán cũng là nguồn thô).
3. Map JD vào khung 6 level (cột "Tham chiếu"); ghi rõ **biết / ước đoán / chưa biết**. Công ty không công bố khung → nói thẳng, gợi ý hỏi người trong công ty.
4. Cập nhật trang khung + hub + biên bản bàn giao (hoặc tạo biên bản mới có ngày).

## Chế độ C — Cập nhật khung level khi có nguồn mới
- Nguồn mới (khung thật của công ty, DSS bản mới, khảo sát khách Nhật) mâu thuẫn bảng cũ → không xoá âm thầm, ghi cái gì bị thay và vì sao.
- Giữ 2 trục AI (Dùng AI · Quản trị AI với khách) — Duyên hỏi 21/12 "đã tham chiếu yêu cầu AI của thị trường Nhật và khách hàng chưa".

## Checklist bắt buộc (kèm lý do)
- [ ] **Không trình bày khung tự dựng như khung của công ty/tổ chức.** Lý do: bảng 6 level là AI ghép từ chat bạn Duyên + ITSS + JD Sun* + DSS. *Verify*: đọc lại sản phẩm, mỗi bảng có dòng "Tính chất"/nhãn "đề xuất".
- [ ] **Được hỏi "đã tham chiếu X chưa" mà chưa → trả lời "chưa" trước, rồi tra.** Lý do: 21/12 bảng đầu chỉ dựa ITSS 2011 (trước AI tạo sinh).
- [ ] **Số liệu cẩn trọng** (xem mục 4 biên bản): 790 nghìn = kịch bản 2019; N2 90–111 điểm = B1; Ikusei Shuro 2027 vs 2030; sách trắng offshore là khảo sát có lợi ích; lương VN từ tin đăng. *Verify*: grep các số này trong sản phẩm, kiểm có chú thích.
- [ ] Mọi số có link nguồn; mục † chưa kiểm không làm tiêu đề lớn khi gửi ra ngoài.
- [ ] Thiết kế khoá học từ kết quả nghiên cứu → **chia bước, chờ Duyên duyệt** (hiến chương mục 7), không tự làm luôn.
- [ ] Kết phiên: cập nhật hub `brse.md`, `khai-niem/index.md`/`cong-viec/index.md`, `log.md`, `ban-giao.md`, sổ sản phẩm; theo skill `dong-phien-ban-giao`.
