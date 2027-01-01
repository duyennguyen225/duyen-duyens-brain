---
name: chien-luoc-on-thi-ky
description: Khung chung dựng một chiến dịch ôn thi/kỳ học cho một học sinh (Bit, Bool, người mới; HK1/HK2, thi chuyển cấp, kỳ thi lớn) — hỏi form thông tin chiến dịch, ingest thông báo, chia pha và target tuần, rồi dựng bộ 4 sản phẩm: Artifact Lộ trình (bản đồ game có tick đã chơi + kết quả), Lịch tuần (mỗi tuần một Artifact riêng, ít chữ, in A4 kèm tờ ghi chú), Selfcheck game (khoá ngày chưa tới), thẻ Selfcheck giấy cắt rời. Dùng khi Duyên nói "lên chiến lược ôn HK2", "làm cho Bit giống Bool", "chiến dịch ôn X". Đúc 23/11/2026 từ phiên Bool HK1 (mẫu chạy đầu tiên); skill `bit-chien-luoc-on-thi-ky` giữ phần đặc thù Bit, skill này là khung chung.
---

# Skill: Chiến dịch ôn thi kỳ (khung chung cho mọi học sinh)

**Mẫu đã chạy**: Bool HK1 Cambridge 23/11/2026. Trang chiến lược [[bool-chien-luoc-on-hk1-cam-17-11-9-12]], lịch tuần [[bool-lich-tuan-2026-11-23-v1]]. Bit: bản đầu 17/11 [[bit-chien-luoc-on-hk1-cambridge-17-11-9-12]] (chưa có Selfcheck/bản đồ game kiểu mới → chạy skill này để nâng cấp).
Skill liên quan: `bit-chien-luoc-on-thi-ky` (đặc thù Bit), `bit-lich-trinh`, `bool-ingest-tuan`, `game-hoa-bai-hoc`, `dung-bo-thiet-ke-game`, `drive-doc-ghi-nguon`, `dong-phien-ban-giao`.

## Bước 0 — Form thông tin chiến dịch (hỏi một lượt, đừng hỏi lai rai)

Trước khi hỏi, đọc `wiki/ban-giao.md`, hub của học sinh và trang chiến lược cũ; **chỉ hỏi những gì vault chưa trả lời**; điền sẵn câu trả lời dự đoán và ghi "giả định" để Duyên chỉ cần sửa. Gửi cả form trong một tin:

| # | Nhóm | Câu hỏi |
|---|---|---|
| 1 | Đối tượng | Học sinh nào, lớp, tuổi? Tên "thương hiệu" của bộ lịch (Bool = "Rainbow Xinh", màu hồng–tím)? |
| 2 | Kỳ thi | Tên chiến dịch, ngày bắt đầu chiến dịch, các ngày thi từng môn (đã có thông báo chưa? file nào trên Drive?) |
| 3 | Phạm vi | Môn nào, phạm vi từng môn (thông báo/nội dung kiến thức), môn nào cô chưa báo phạm vi? |
| 4 | Mốc sau kỳ | Kỳ ngay sau (vd Toán–Văn) giả định ngày nào? Ngày nghỉ lễ thật? |
| 5 | Khung cố định | Giờ ngủ, giờ ăn tắm, lớp/năng khiếu cố định (Võ, bóng rổ, nhạc, UP-ENG, MathSpace, Present…), ngày nghỉ học đột xuất tuần này |
| 6 | Giới hạn | Trần màn hình/ngày (Bool ≤45'), khối tối đa, ngày nhà có việc (picnic, họ hàng) |
| 7 | Dữ liệu hiện có | Phiếu/điểm đã ingest chưa, game đã dựng (liệt kê link từ `production/danh-sach-artifact/artifacts.json`), kết quả chơi đã có |
| 8 | Điểm yếu | Lỗi lặp lại (Sổ lỗi), mảng chưa có dữ liệu |
| 9 | Sản phẩm muốn | Đủ bộ 4? Bản in A4? Có ai điền Selfcheck (Bool tự bấm hay mẹ)? Quyền ghi (Contributor)? |
| 10 | Chia sẻ | Link nào đã Share, ai mở (học sinh dùng tài khoản nào) |
| 11 | Việc chưa biết | Ngày thi Nói, giờ thi thi riêng (TIMO…), cấu trúc đề |

Ghi các câu Duyên trả lời + các giả định vào trang chiến lược (mục "Dữ kiện đã chốt" và "Còn chờ").

## Bước 1 — Ingest và đối chiếu
Làm theo skill ingest của học sinh (`bool-ingest-tuan`, `mathspace-ingest-buoi`, `drive-doc-ghi-nguon`). **Liệt kê đủ mọi folder môn trên Drive** trước khi kết luận "chưa có dữ liệu". Lập bảng "đã có / còn thiếu" và dữ liệu lượt chơi game.

## Bước 1b — Wiki hoá trước, tạo sản phẩm sau (bắt buộc, Duyên chốt 1/1/2027)
Viết trang chiến lược và trang nguồn theo chuyên đề (lý thuyết ngắn, lỗi của con, link phiếu, kho câu + đáp án + cách kiểm) vào `wiki/` trước. Sheet, đề, game đọc nội dung từ đó; thư mục sản phẩm có `NGUON.md` link các trang (luật B4 của `check-vault` chặn khi thiếu). Dòng đầu checklist báo Duyên là link trang nguồn. Mẫu: `production/bit-on-clc-2027/kho.py`. Kiểm: sinh lại sản phẩm và đối chiếu. Lý do: 31/12 đề và Sheet CLC được tạo thẳng, bỏ bước wiki.

## Bước 2 — Chiến lược (trang wiki, không phải Artifact)
Mục tiêu một câu → tình hình thật từng môn → nguyên tắc → **pha** (Đo → Vá → Thi thử → Thi → kỳ tiếp) → **target mỗi tuần** (bảng môn × tuần, mức đo được, gắn nguồn: chỉ số ≥90%/≥95% từ chiến lược gốc, mức khác ghi "đề xuất") → quy tắc điều chỉnh → "Còn chờ". Đặt tên `<tên>-chien-luoc-on-<kỳ>-<ngày>.md`; link ở hub.

## Bước 3 — Bộ 4 sản phẩm (mỗi thứ một Artifact; nguồn lưu ở `production/`)

Các file mẫu Bool, **sao chép rồi thay dữ liệu** (đừng viết lại từ đầu):

| Sản phẩm | File mẫu | Thay gì |
|---|---|---|
| **a. Lộ trình** (đếm ngược mốc, 5 pha, target B–E, **bảng game có tick "Đã chơi" + ô kết quả, lưu `db` collection `games`**) | `production/bool-lo-trinh-hk1.html` | `MOCS`, `PHASES`, bảng target, mảng `GAMES` (id, môn, tên, phạm vi, id artifact), palette |
| **b. Lịch tuần** (mỗi tuần **một Artifact riêng**, khuôn bảng dán tường Time × 7 ngày giống các tuần trước) | `production/bool-lich-tuan-2026-11-23.html` (CSS lấy nguyên từ `bool-lich-tuan-2026-11-16-v3.html` + khối `@media print`; sửa thẳng file này cho tuần mới, lưu thành file mới theo ngày thứ 2 của tuần) | `DAYS`, `DATA`, `SYM`, `TYPES`, header/deadlines, tờ ghi chú |
| **c. Selfcheck game** (khoá ngày chưa tới, 6 bước, âm thanh WebAudio, pháo giấy, cầu vồng 7 dải, `db` collection `reviews`, "Góc của mẹ" copy tóm tắt) | `production/bool-review-cuoi-ngay.html` | `RAINBOW`, `SUBJ`, `TARGETS` (mục tiêu tự soát), `FACES`, tên, palette |
| **d. Thẻ Selfcheck giấy** (A4 dọc, 8 thẻ cắt rời, đổi tuần bằng ô ngày) | `production/bool-selfcheck-giay-cat-roi.html` | `SUBJ`, `TARGETS`, màu |

Giữ **cùng một bộ `SUBJ`/`TARGETS`** giữa game (c) và thẻ giấy (d) để hai bản review khớp nhau.

### Luật thiết kế (Duyên chốt 23/11, kèm lý do)
1. **Lịch ít chữ.** Mỗi ô: giờ + 1 ký hiệu + ≤4 chữ. Chi tiết dài, hướng dẫn, link, target → **đưa ra ngoài bảng**, thành "tờ ghi chú" (trang 2 khi in). *Lý do*: bản đầu nhồi chữ vào ô, Duyên "không muốn đọc".
2. **Giữ khuôn tuần trước** (bảng dán tường Time × 7 ngày, màu theo loại, bấm chú giải để làm nổi). *Lý do*: bản đầu thu hẹp giao diện để vừa tờ in, mất độ giãn dễ nhìn. Giao diện màn hình **không bị bó theo khổ giấy**; in dùng CSS `@media print` riêng (A4 ngang, lề 6mm, ép token sáng, `print-color-adjust:exact`, tờ 2 ghi chú `break-before:page`).
3. **Bảng ký hiệu** (emoji nhất quán 1 nghĩa/ký hiệu) đặt ngoài bảng; giữ ký hiệu giữa các tuần.
4. **Artifact không in được trực tiếp** (`window.print()` bị chặn): không làm nút "In". Dùng capability `downloads` tải file `.html` đã dàn trang rồi in từ trình duyệt (A4, bật Background graphics). Với trang có script dựng DOM, tải bằng `cloneNode` + `outerHTML` + CSS, **không** nhúng lại script.
5. **Selfcheck = game**: hiệu ứng, âm thanh, icon; dải của ngày chưa tới **khoá** (🔒, rung + âm trầm), ngày đã qua vẫn bù được. Nhạc/âm chỉ bắt đầu sau lần chạm; tôn trọng `prefers-reduced-motion`; có nút tắt tiếng.
6. **Hai phiên bản review**: giấy (thẻ cắt rời, mang đi) + game (làm mọi lúc), cùng nội dung.
7. **Bảng game** phải có cột tick "Đã chơi" + "Kết quả" + ngày; dữ liệu thật vào `db` (seed bằng `ArtifactData` chỉ từ kết quả đã biết, không bịa).
8. **Cho cả bản PDF**: Duyên không biết in file .html. Với tài liệu in (thẻ giấy, lịch) xuất PDF thật bằng `python production/build-pdf.py <file.html> <out.pdf>` (Edge/Chrome headless; trang phải có `@page` A4 + `print-color-adjust:exact`), lưu PDF vào `production/`, xem lại ảnh PDF (Read pages) xem **vừa đúng 1 tờ**, rồi đăng kèm làm file phụ của Artifact (`files`) và nút tải bằng `downloads` (`fetch` tương đối → `arrayBuffer` → `save` đuôi `.pdf`). Bản PDF cố định theo tuần; tuần khác chạy lại script.
9. **Hình cho trẻ**: thêm hình xinh vào chỗ trống của bản in (cầu vồng, nhân vật dễ thương). Không sao chép hình nhân vật có bản quyền (Kuromi, My Melody…): tự vẽ SVG kiểu "lấy cảm hứng", nói rõ với Duyên; nếu Duyên có ảnh thật thì để cô gửi file.
10. **Nhãn pha ≠ hoàn thành**: không ghi "Xong" theo ngày tháng. Ghi "Theo lịch: đã qua ngày" và thêm cột "Vẫn duy trì" (Speaking, TIMO… tiếp tục đến hết thi) kèm mốc của pha chưa đạt. *Lý do*: 25/11 Duyên hỏi "Done nghĩa là sao, Speaking và TIMO không cần duy trì nữa à?".
11. **Lịch đổi giữa tuần** (học sinh ốm, nghỉ đột xuất): ra bản `-v2.html` của tuần, đăng lên cùng link, giữ nguyên file cũ; ghi lý do và việc bù (BTVN, Speaking bù), nhắc hỏi cô lịch thi bù nếu trúng ngày thi.
12. Tên Artifact là danh từ cụ thể (vd "Lịch Tuần Bool 23/11"), một icon; mỗi tuần mới = **Artifact mới**, tuần cũ không sửa (xem feedback lịch versioning).

## Verify (bắt buộc, đọc lại sản phẩm thật)
- `node --check` cho script trích từ mỗi file HTML trước khi publish.
- Kiểm thứ–ngày bằng lịch thật (vd 23/11/2026 = T2; 7/12 = T2; 4/1/2027 = T2); mốc thi khớp thông báo.
- Mọi link game/Artifact khớp `artifacts.json` (đừng gõ tay id sai).
- Game `db`: sau publish, `ArtifactData list` mỗi collection; lặp với `as_level: "view"` để biết ai ghi được. Báo Duyên: viewer chỉ xem **không ghi được**; link "Anyone with the link" mở ẩn danh có thể không có `db` → game rơi về `localStorage` (báo rõ trong trang).
- In A4: nếu không có cách xem print preview thì **nói thẳng "chưa kiểm hiển thị bản in thật"**, đừng báo xong.
- Chạy checklist bước 6 skill `game-hoa-bai-hoc` (glow, âm thanh) cho game Selfcheck.

## Bước 4 — Đóng
Cập nhật `artifacts.json` + `gen.py`, wiki hub, log, `ban-giao.md`; commit **chỉ file của phiên này** (phiên song song có thể để file lạ); xem skill `dong-phien-ban-giao`.

## Không làm
- Không bịa ngày thi/phạm vi; ghi "giả định, chờ thông báo".
- Không sửa lịch tuần đã qua; không nhét chi tiết vào ô lịch.
- Không báo xong khi chưa chạy mục Verify.
- Không đổi màu/phong cách của học sinh khác: Bool hồng–tím "Rainbow Xinh"; Bit dùng `BitKit` (vũ trụ). Hỏi Duyên nếu học sinh mới.

## Prompt mẫu cho phiên mới (Bit)
"Chạy skill `chien-luoc-on-thi-ky` cho Bit, HK1 Cambridge 5CI8: đọc `wiki/ban-giao.md` + `bit-chien-luoc-on-hk1-cambridge-17-11-9-12`, hỏi form thông tin chiến dịch (bước 0), rồi dựng bộ 4 sản phẩm Bit từ file mẫu Bool, giữ slot cố định của Bit, thi Nói từ 25/11."
