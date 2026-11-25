# MathSpace CĐ3 buổi 5 (20/11) — hình tròn + chữa BTVN buổi 4 + game

Ingest 26/11/2026 từ folder `Buổi 5_20112026` (CĐ3). Kiến thức: [[bit-mathspace-cd3-hinh-tron-kien-thuc]]. Trước đó: [[bit-mathspace-cd3-buoi-3-4-tang-cuong-tien-do]]. Nguồn: [raw](../../raw/mathspace-cd3/2026-11-26-nguon-buoi-5-hinh-tron.md). Hub: [Bit](../bit.md).

## Dòng thời gian
| Ngày | Buổi | Nội dung |
|---|---|---|
| 20/11 (T6) | **Buổi 5** | cô **chữa BTVN buổi 4** (bài 7 hình thang 144 cm²; bài 13 MNPQ = 1/2 hình thang; bài 14 Marie Curie: 216 · S_BME = S_MDC · OB/OD = 2/3) rồi dạy **hình tròn** (công thức, bán nguyệt/quạt/nửa lá, bài 1, bài 9) |
| ~21–25/11 | Bit làm sách Quyển 3 tr.59–62 | bài 1–7 giáo trình (ảnh) |
| 26/11 | Duyên up folder | 2 PDF MathX (giáo trình B5 + **đáp án BTVN B4**) + 8 ảnh |

**Không có nhận xét/BTVN buổi 5 của cô** (không có Doc); **chưa có bài làm Bit cho BTVN buổi 4**.

## Bài làm thật của Bit (tóm tắt; chi tiết ở raw)
Đúng: bài 3, 4, 5, 7. **Sai**: **bài 2** (đổi cm² → m² chia 100 thay vì 10 000: 6 672 500 đ thay vì 66 725 đ; câu a chưa đổi m²), **bài 6** (45 × 38,5 sai → 1684,4616 thay vì 1724,4616). Bài 1: tự sửa bán kính/đường kính ở câu b (lần đầu 1,6 × 1,6 × 3,14 = 8,0384).

## Game — «Tinh Vân Tam Giác» version 4 (cùng link https://claude.ai/artifact/CW8xVVYXhFwUoPTN9Yaajm, 26/11/2026)
4 chặng mới (tổng 13 cổng), module `production/bit-mathspace-cd3/data-cd3-b5.js`:
| Chặng | Nội dung | Câu / điểm |
|---|---|---|
| **Hình tròn 1 — cô cầm tay** (`hn1`) | 6 lý thuyết + VD1–2 + bài 1–6 làm lại **y hệt**, mỗi bài **giải theo bước** (câu lời giải của cô, gợi ý công thức, nhắc lỗi Bit) | 17 / 42 |
| **Hình tròn 2 — tự trình bày** (`hn2`) | 4 câu «ghi bài giải đúng như cô» + bài 7–10 **không gợi ý** (chỉ hiện khi sai) + bài 11–12 thử thách tự luận có barem | 10 / 26 |
| **Hình tròn — đề mới** (`hn3`) | 2 «nhìn đúng đề» + 6 điền (bánh xe lăn, đổi cm²→m², tiền sơn) + 6 giải theo bước + 3 tự luận; nhắm đúng 3 lỗi của Bit | 17 / 46 |
| **BTVN Buổi 4 — hình thang P2** (`ht4`) | phiếu BTVN buổi 4 **y hệt** (13 điền/chọn + bài 11–12 tự luận), có bài 7 cô chữa | 15 / 23 |
**Câu mới «giải theo bước» (`gd`)**: mỗi bước hiện câu lời giải, Bit gõ kết quả + đơn vị, máy chấm từng bước (1 điểm/bước), sai thì hiện dòng cô viết + «bẫy hay gặp»; xong hiện **bài giải mẫu** + 4 ô soi vở (lời giải · phép tính · đơn vị · đáp số). **PDF in làm bổ**: mỗi chặng có nút «Tải phiếu làm bài» (đề + hình + dòng kẻ, bài `gd` in sẵn từng câu lời giải) và «Tải đáp án cho bố mẹ»; file ở `pdf/<id>-de.pdf` / `-da.pdf`, sinh bằng `tools/make-pdf.js` (cả 13 chặng, A4).
Kiểm máy: `check-data` OK, `verify-b5` tính lại 77 bước `gd` + đáp số khác OK, `real-test` 13 chặng không FAIL; đã xem ảnh PDF/màn game.
**Lỗi cũ tìm ra & đã sửa trong phiên này**: ở các chặng cũ, đáp số câu «điền» (`n`) bị dòng cuối `data-cd3.js` gán đè bằng **số thứ tự câu** (`it.n = i+1`) → game cũ chấm đáp án = số thứ tự (vd. câu 9 chấm đúng khi gõ «9»), real-test cũ không bắt được vì tự so với chính `it.n`. Đã đổi trường đáp số thành `v`, test kiểm `v`; **kết quả «điền» Bit đã sao chép từ game cũ không đáng tin**. Cũng sửa hiển thị: đáp số 3,7994 từng bị làm tròn hiện «3,8» (hàm `num`).

## Việc còn mở (cần Duyên)
1. Nhận xét/BTVN buổi 5 của cô, điểm; bài làm Bit bài 8–12 và BTVN buổi 4.
2. Hỏi Bit: đổi cm² → m² chia 100? (giả thuyết khớp đúng con số 6 672 500); 3 chỗ nét nhỏ ở bài 1.
3. Bit thử game + in PDF thử (A4); báo hình nào khó nhìn.
4. Game cũ: kết quả «điền» đã sao chép trước 26/11 nên coi là chưa chấm thật.
