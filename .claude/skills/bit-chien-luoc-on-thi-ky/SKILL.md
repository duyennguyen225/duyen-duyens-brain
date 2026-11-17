---
name: bit-chien-luoc-on-thi-ky
description: Dựng chiến lược ôn một kỳ thi/kiểm tra lớn của Bit (HK1/HK2 Cambridge, PET, thi chung Toán–Văn…) từ thông báo của trường — ingest thông báo, đối chiếu vault đã có/thiếu gì, chia vòng ôn Đo → Vá → Thi thử → Giảm tải, xếp lịch tuần, dựng Artifact lịch tổng quan, và hệ thống game theo vòng (ai dựng, giờ chơi cụ thể). Dùng khi Duyên đưa thông báo ôn tập/lịch thi mới ("Bit đã có nội dung ôn tập…", "lên chiến lược ôn đến khi thi xong"). Đúc 17/11/2026 từ lần HK1 Cambridge (lặp lại cấu trúc của PET 9/11).
---

# Skill: Chiến lược ôn kỳ thi của Bit

Quy trình này đã chạy 2 lần (PET 9/11: [[bit-pet-chien-luoc-on-1-tuan-9-14-11]]; HK1 Cambridge 17/11: [[bit-chien-luoc-on-hk1-cambridge-17-11-9-12]]) và sẽ lặp lại (HK2, Toán–Văn đề chung). Dùng các trang HK1 làm mẫu: [[bit-cambridge-hk1-noi-dung-on-tap-va-lich-thi]], [[bit-lich-tuan-2026-11-16]], [[bit-chien-luoc-su-dung-game-on-hk1]], [[bit-lich-demo-on-toan-van-sau-hk1-cam-10-12-3-1]], Artifact nguồn `production/bit-lich-tong-quan-hk1-17-11-9-12.html`.

## Các bước

1. **Ingest thông báo** (Drive PDF/ảnh): đọc nguyên văn bằng `download_file_content` + `pdftotext -enc UTF-8 -layout` (xem skill `drive-doc-ghi-nguon`), lưu snapshot vào `raw/bit/<ngày>-<tên>-drive-snapshot.md`. **Đối chiếu lịch thi thật với mốc cũ trong vault** (`bit-moc-chay-den-het-thang-11-2026`, `bit-tkb-tuan-chuan-v2`): lệch thì ghi *Đính chính* (không xoá bản cũ). *Lý do*: mốc HK1 dự kiến 21/10 lệch hẳn với thông báo thật 13/11.
2. **Trang kiến thức + lịch thi**: tóm tắt từng môn (từ vựng, ngữ pháp, chủ đề, kỹ năng), ngày thi, và bảng **vault đã có / còn thiếu** (phiếu, game, SGK đọc được). Khoảng trống dữ liệu là việc Duyên phải up, ghi rõ.
3. **Hỏi Duyên trước khi xếp**: ngày thi Nói/ngày cụ thể (cô gọi theo danh sách → coi như phải ôn xong từ tuần trước), có đổi slot cố định nào không (Present kết hợp Speaking), cấu trúc đề (nếu chưa có thì "chưa cần", cập nhật từ phiếu cô giao), và **nhắc Duyên up nguồn còn thiếu** vào ngày hẹn (ghi vào `ban-giao` + `bit-thoi-gian-bieu-hien-tai` mục Nhắc Duyên; không có nhắc tự động qua phiên).
4. **Chia 4 vòng theo ngày thi**: **Đo** (Chế độ Thi, lấy mốc, không ôn dàn trải) → **Vá** (chỉ mảng hụt) → **Thi thử** (mỗi môn một đề đúng giờ, thứ tự thi) → **Giảm tải** (không nội dung mới 36 giờ trước mỗi môn; tối trước thi chỉ ôn nhẹ môn kế). Kỹ năng thi sớm nhất (Speaking) lên trước. Ngưỡng điều chỉnh: <65% thêm một khối vá, ≥80% chuyển mảng.
5. **Giữ nguyên slot cố định** (UP-ENG, MathSpace, Toán Bà, Present, Next Nobel, Karate/bóng rổ); khối ôn Cam đặt vào chỗ trống, 40–45' + nghỉ 5'. **Mỗi ngày bắt buộc**: 15' khối A, 30' game/hoạt hình giải trí cùng bố mẹ, 15' Memohack + nhìn nến, 22:00 giường; đóng học trước 21:00 (xem `bit-lich-trinh`).
6. **Dựng trang lịch tuần** bằng skill `bit-lich-trinh` (mỗi tuần một trang; tuần đã qua không sửa).
7. **Hệ thống game** (xem skill `game-hoa-bai-hoc` mục "Dùng game theo vòng"): bảng game có sẵn / cần dựng, ai dựng, hạn dựng, giờ chơi từng khối trên lịch; phương án dự phòng khi game chưa kịp (thẻ giấy, game cũ).
8. **Artifact lịch tổng quan** (`quickstart` intent other → HTML): đếm ngược mốc thi, các tuần dạng lịch (thu thành danh sách ở màn hẹp), nhịp ngày, bảng game, bảng giờ chơi, dải "sau kỳ thi". Lưu nguồn vào `production/`, republish cùng URL khi đổi (không tạo link mới). Link riêng tư, nhắc Duyên Share.
9. **Kỳ tiếp theo**: dựng bản **demo** cho kỳ ngay sau (như Toán–Văn thi 4/1), ghi giả định (ngày nghỉ lễ thật) và câu hỏi chờ.
10. Kết phiên bằng skill `dong-phien-ban-giao`.

## Verify (bắt buộc)
- Mọi ngày thi, ngày trong tuần (T2…CN) tính bằng lịch thật: kiểm một mốc ví dụ (17/11/2026 = T3; 7/12 = T2) trước khi ghi. Tết dương/lễ: hỏi Duyên số ngày nghỉ, không đoán (17/11: Duyên đính chính chỉ nghỉ 1/1).
- Trang chiến lược có mục "Câu hỏi chờ Duyên" và mục ghi lại câu Duyên đã trả lời (không sửa lặng).
- Artifact: mở lại nguồn, kiểm đủ các tuần, các mốc thi khớp thông báo.
- `git status` trước commit: chỉ thêm file của phiên này (phiên song song có thể để file lạ).

## Không làm
- Không dựng lịch từng ngày khi Duyên chưa trả lời câu về Speaking/giờ cố định nếu nó đổi cả tuần.
- Không bịa cấu trúc/thời lượng đề thi; chưa biết thì ghi "chưa có".
- Không ghi "Duyên up" khi chưa thấy file trên Drive.
