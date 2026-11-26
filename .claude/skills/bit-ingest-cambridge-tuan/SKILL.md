---
name: bit-ingest-cambridge-tuan
description: Ingest phiếu/bài ôn các môn ở trường của Bit (lớp 5CI8 — folder Drive "Bit/5CI8_Math", "5CI8_Eng", "5CI8_Science", "5CI8_Toán Văn", "5CI8_chung") vào vault, rút lỗi thật từ bài cô chấm, rồi (khi Duyên yêu cầu) dựng game theo khung có sẵn của từng môn. Dùng khi Duyên nói "tớ up Math/English/Science tuần N của Bit", "ingest 5CI8 …", "cập nhật dữ liệu Cambridge của Bit", hoặc thấy file mới trong các folder 5CI8. KHÔNG dùng cho MathSpace (→ mathspace-ingest-buoi), Văn Next Nobel, UP English, hay Bool (→ bool-ingest-tuan). Đúc 26/11/2026 từ 5 lần ingest (Eng W6-7 8/11, Science W12 17/11, Eng W8 19/11, Science W9/Booklet/Reviewer 25/11, Math W11 26/11).
---

# Skill: Ingest tuần học 5CI8 (Cambridge + Toán Văn) của Bit

Lý do: 5 lần ingest liên tiếp đều lặp lại cùng một chuỗi việc (liệt kê folder → copy ảnh → snapshot → wiki tiến độ → game → check bằng máy), mỗi lần lại tự tìm lại khung game và vấp những lỗi giống nhau (đáp án dồn một vị trí, điểm cô ghi không khớp tổng, folder trống bị hiểu là "chưa có bài"). Bool đã có `bool-ingest-tuan`; skill này là bản tương ứng cho Bit.

Luật chung đọc ở [CLAUDE.md](../../../CLAUDE.md); kỹ thuật đọc Drive ở skill `drive-doc-ghi-nguon`; dựng game ở skill `game-hoa-bai-hoc` (bước 6 checklist thiết kế + 9b danh sách Artifact). Skill này chỉ ghi phần đặc thù 5CI8.

## 1. Đầu phiên: liệt kê mọi folder 5CI8 và đối chiếu vault (bắt buộc)

```bash
for d in "G:/My Drive/Bit/"5CI8_*; do find "$d" -mindepth 1 -maxdepth 2 -type d; done
find "G:/My Drive/Bit/"5CI8_* -type f -newermt <ngày ingest gần nhất> | head -50
ls raw/bit | grep -i "5ci8\|science\|eng\|math"
```

Báo Duyên một bảng **folder → số file → đã ingest đến đâu (snapshot nào)**. Folder rỗng thì ghi "trống trên Drive", **không** suy là Bit chưa làm và không bịa nội dung (vd `Science/Week 12/Revision Unit 2` trống 25/11).
Lý do: phiên 26/11 rà lại thì thấy `5CI8_Toán Văn/Tuần 10–12` (33 ảnh) và `Science/Enquery` (53 ảnh) có trên Drive nhưng vault chưa có snapshot, cũng giống vụ Science Bool từng bị bỏ sót qua 3 phiên.
Verify: tin nhắn đầu phiên có bảng trên.

Bản đồ folder (26/11/2026):
- `5CI8_Math/Week N/<tên bài>/IMG_*.jpg`: **Math Cambridge** (tiếng Anh). ≠ "Toán" (memory `feedback_math_vs_toan`).
- `5CI8_Eng/<n>. Week …/`, `3. Ôn tập cuối kỳ 1/`: English.
- `5CI8_Science/Week N…/`, `Enquery/`: Science.
- `5CI8_Toán Văn/Tuần N/`: **Toán + Văn chương trình Việt** (trường), có cả `.docx`/`.pdf` bài kiểm tra.
- `5CI8_chung/`: `Bit_Kiến Thức Tuần_*.xlsx` (bảng kiến thức tuần của trường) + `Bit_Ôn Tập Học Kì 1_Cam.pdf`. Đây là **nguồn xác định phạm vi ôn**, đọc trước.

## 2. Đọc nguồn → raw

1. Copy ảnh vào `raw/bit/assets/<YYYY-MM-DD>-<môn>-<tuần>/` rồi đọc từng ảnh bằng Read (ảnh xoay vẫn đọc được; chỗ không chắc thì ghi "(?)").
2. Mỗi phiếu ghi: đề nguyên văn · **chữ Bit viết** · **dấu cô** (✓/✗, điểm trừ, chữ sửa) · điểm ô góc. Nếu là **Bit tự chấm** thì ghi rõ (Math W11 Test 2 30/30 do Bit tự chấm).
3. **Tự giải lại toàn bộ** rồi so với khoá cô. Chỗ lệch thì ghi cả 2 (vault nghĩ gì, cô chấm gì), **không tự sửa điểm cô**. Tổng điểm cô ghi không khớp phép cộng/trừ thì ghi cả 2 số và đưa vào "Chờ Duyên" (Science W9: ô góc 45,5 nhưng trừ ra 49,5).
4. Snapshot: `raw/bit/<YYYY-MM-DD>-<môn>-5ci8-<tuần/bài>-drive-snapshot.md` gồm nguồn (đường dẫn Drive, số ảnh, modifiedTime) → từng phiếu → bảng lỗi → mục "Chưa ingest / lỗ hổng".

## 3. Wiki

- `wiki/cong-viec/bit-<môn>-5ci8-tuan-<N>-…-tien-do-va-game.md`: điểm từng phiếu, **lỗi thật nhóm theo nguyên nhân** (vd "mô tả ≠ giải thích", "thiếu đơn vị", "tick đôi"), điểm mạnh, link + cấu trúc game, Chờ Duyên.
- Kiến thức mới đáng giữ lâu thì đặt vào trang `khai-niem` (vd [[bit-science-unit-1-co-the-nguoi-unit-2-vat-chat-kien-thuc-on-hk1]]).
- Cập nhật `wiki/bit.md` (hub), 2 index, `log.md`. Trong kỳ thi lớn thì đối chiếu thêm trang chiến lược đang chạy (hiện là [[bit-chien-luoc-on-hk1-cambridge-17-11-9-12]]): phiếu mới lộ mảng hụt nào?
- Mẫu: [[bit-math-5ci8-tuan-11-revision-test-1-2-tien-do-va-game]], [[bit-science-5ci8-tuan-9-11-on-chac-tien-do-va-game]], [[bit-english-5ci8-tuan-8-va-on-hk1-tien-do-va-game]].

## 4. Dựng game (chỉ khi Duyên yêu cầu): chọn khung có sẵn, đừng dựng từ đầu

| Môn | Khung | Ghi chú |
|---|---|---|
| Science | `production/bit-science-mastery/` (ôn chắc: thẻ ôn → Đã thông ≥8/10 → Vòng Vá → hẹn 2 ngày ⭐ Vững → Boss) | game mới = `games/<id>/data.js`; `build-games.py` |
| Math Cambridge | `production/bit-math-hk1-revision/` (khung Quark, chặng = phiếu, chặng cuối tổng hợp) | thiếu đơn vị = sai; đồng hồ tắt nếu chưa biết giờ thi |
| English | `production/bit-english-hk1-vong/` (ngữ pháp / boss / từ vựng tách game) | Duyên từng yêu cầu tách 1 game gộp thành 3 |

Luật:
- **Mỗi đợt dữ liệu mới là một game mới, có tên riêng**. Không nối thêm vào game cũ (Duyên 26/11: game dài mãi thì Bit chán, và game cũ có thể đã có kết quả). Xem memory `feedback_add_not_modify_game`, bảng tên đã dùng ở skill `game-hoa-bai-hoc`.
- Chặng đầu dùng **câu giống hệt phiếu** (khoá cô), sau đó đến đề mới cùng kiến thức. **Mỗi lỗi thật có ≥3 câu nhắm trúng**, gắn cờ `hard:true`. Không thêm kiến thức ngoài chương trình.
- Câu có hình trong phiếu thì phải có `svg`. Xem ảnh render để bắt nhãn bị cắt hoặc số quá nhỏ.
- Câu cô không để lộ khoá thì gắn nhãn `src:"sug"` hoặc bỏ ra ngoài; **không bịa khoá cô**.

**Verify bằng máy (bắt buộc trước khi báo xong)**:
1. `node tools/check-data.js <id>`: khoá chép **riêng** từ ảnh phải KHỚP 100%. Với Math, **tính lại đáp án bằng máy**. Vị trí đáp án mc không được có chữ nào >40% (lỗi dồn đáp án A đã gặp 2 lần: Quark 17/11, Science 25/11).
2. `node tools/real-test.js <id> 400` đạt toàn bộ.
3. Chạy checklist thiết kế bước 6 của `game-hoa-bai-hoc` (memory `feedback_game_checklist_before_done`).
4. Publish Artifact (riêng tư; nhắc Duyên **Share**), thêm dòng vào `production/danh-sach-artifact/artifacts.json` + chạy `gen.py`, sửa dict BIT trong `production/build-ma-tran-game.py`, chạy lại script đó và publish lại Bản Đồ Game cùng link.

## 5. Đóng phiên
Theo skill `dong-phien-ban-giao`. Trong "Chờ Duyên" luôn có: Share link · Bit chơi rồi Sao chép kết quả · các câu vault suy / điểm lệch · folder trống/chưa ingest.
