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

## Game — «Hành Tinh Tròn» (GAME MỚI, level 2 của «Tinh Vân Tam Giác»; 26/11/2026)
https://claude.ai/artifact/7yszdTikFcNpy1xxPqmGmv (riêng tư, **cần Share**). Code `production/bit-mathspace-hinh-tron/` (lõi `data-core.js` + `data-b5.js`; localStorage key riêng `bit.mathspace.hinhtron.v1`). Trang chủ có khung «Lên trình: LEVEL 2» giải thích cho Bit + nút về game cũ. **Game cũ «Tinh Vân Tam Giác» trả về 9 chặng** (v5 cùng link CW8xVV…, chỉ sửa lỗi + thêm PDF cho 9 chặng; lịch sử/Châu Ngọc Bit giữ nguyên). *(Phiên đầu 26/11 từng nối buổi 5 vào game cũ làm 13 chặng; Duyên phản đối: game dài mãi Bit chán, và game cũ Bit có thể đã có kết quả → tách ngay trong ngày.)*
| Chặng | Nội dung | Câu / điểm |
|---|---|---|
| **Hình tròn 1 — cô cầm tay** (`hn1`) | 6 lý thuyết + VD1–2 + bài 1–6 **y hệt sách**, mỗi bài giải theo bước (câu lời giải của cô, gợi ý công thức, nhắc lỗi Bit) | 17 / 42 |
| **Hình tròn 2 — tự trình bày** (`hn2`) | 4 câu «ghi bài đúng như cô» + bài 7–10 không gợi ý + bài 11–12 thử thách tự luận có barem | 10 / 26 |
| **Hình tròn — đề mới** (`hn3`) | nhìn đúng đề, đúng đơn vị, tự dẫn bài giải, tự luận; nhắm 3 lỗi của Bit | 17 / 46 |
| **BTVN Buổi 4 — hình thang P2** (`ht4`) | phiếu BTVN buổi 4 y hệt (bài 7 cô chữa 20/11) | 15 / 23 |
**Kiểu câu mới `gd` (giải theo bước)**: mỗi bước hiện câu lời giải cô viết, Bit gõ kết quả + đơn vị, máy chấm từng bước (1đ/bước), sai thì hiện dòng cô viết + «bẫy hay gặp»; xong hiện bài giải mẫu + 4 ô soi vở. **PDF in làm bổ**: mỗi chặng 2 nút (phiếu làm bài / đáp án cho bố mẹ), A4, sinh bằng `tools/make-pdf.js`; game mới 8 file, game cũ 18 file.
Kiểm máy: `check-data`, `verify-b5` (77 bước `gd` + đáp số khác), `real-test` cả 2 game không FAIL; đã xem ảnh PDF và màn game.
**Lỗi cũ tìm ra & đã sửa (game cũ v5)**: đáp số câu «điền» (`n`) bị dòng cuối `data-cd3.js` gán đè bằng số thứ tự câu → game cũ chấm đáp án = số thứ tự (vd. gõ «9» ở câu 9); real-test cũ không bắt được vì tự so với chính trường đó. Đổi trường đáp số thành `v`. **Kết quả «điền» Bit sao chép từ game cũ trước 26/11 không đáng tin**. Sửa thêm: đáp số 3,7994 từng hiện «3,8» (hàm `num`).

## Việc còn mở (cần Duyên)
1. Nhận xét/BTVN buổi 5 của cô, điểm; bài làm Bit bài 8–12 và BTVN buổi 4.
2. Hỏi Bit: đổi cm² → m² chia 100? (giả thuyết khớp đúng con số 6 672 500); 3 chỗ nét nhỏ ở bài 1.
3. Bit thử game + in PDF thử (A4); báo hình nào khó nhìn.
4. Game cũ: kết quả «điền» đã sao chép trước 26/11 nên coi là chưa chấm thật.
5. Share link game mới cho Bit.
