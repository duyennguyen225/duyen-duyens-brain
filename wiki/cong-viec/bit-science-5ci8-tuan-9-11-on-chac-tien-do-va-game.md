# Science 5CI8 tuần 9 · 11 — tiến độ và 3 game "ôn chắc" (Bit)

Ingest 25/11/2026 theo yêu cầu Duyên: cập nhật phiếu Science của Bit — **Week 9 Revision Unit 3** (6 ảnh), **Week 11 Booklet** (13 ảnh) và **Week 11 First Term Test Reviewer** (8 ảnh). Raw: [snapshot + chép phiếu](../../raw/bit/2026-11-25-science-w9-w11-booklet-reviewer-drive-snapshot.md); ảnh gốc `raw/bit/assets/2026-11-25-science-w9-w11/`. Liên quan: [[bit-science-5ci8-tuan-12-tien-do-va-game]] (Unit 1–2 ôn học kỳ), [[bit-science-unit-1-co-the-nguoi-unit-2-vat-chat-kien-thuc-on-hk1]].

> ⚠ **`Week 12/Revision Unit 2` còn TRỐNG** (folder tạo 23:22 25/11, chưa có ảnh — kiểm cả mount lẫn connector Drive) → chưa ingest, chưa dựng game thứ 4. Chờ Duyên up lại.

## Điểm và lỗi thật của Bit
| Bài | Điểm (cô chấm) | Lỗi thật |
|---|---|---|
| Week 9 Rocks/rock cycle/soil | ô góc ghi 45,5/56, **nhưng điểm trừ −2,5 và −4 ra 49,5** (chưa khớp, Duyên đọc lại tờ gốc) | **đổi chỗ deposition ↔ transportation** (và dùng erosion), thêm “igneous rock” sau intrusive (−0,5), **bỏ trống 3 ô Q8** (nutrients bị cạn khi trồng cùng cây; hậu quả của thuốc trừ sâu; câu hành động hàng 2), “plough or dig regularly” bị gạch |
| Booklet (80 điểm) | I 8,5/11 · II 6,5/8 · III 9,5/11 · IV 8,5/10 · V 12/15 · bìa ghi tổng 69,5/80 | **tick cả hai cột** inhalation/exhalation; “calculate it correctly” thay vì *repeat*; **sperm duct** (“Dudus”); **flu, malaria chưa nối**; `flow` viết thành `fix`; **Q28 đổi từ đúng (3) sang sai (4)** (quên kiểm đầu trên: chất ở 35°C phải có điểm sôi > 35); seawater tick cả conductor + insulator; chưa nhớ *solubility* |
| Reviewer | **22,5/30 — chưa tới mốc đạt 24/30** | Q1 A “Ovary” bị gạch + D (penis) bỏ trống; không giải thích được **nếp gấp mang cá → diện tích bề mặt**; **mô tả ≠ giải thích** (Q5b); “15 bpm” sai đơn vị (breaths, không phải beats); để trống chức năng của phổi |

Mẫu chung: Bit **chắc phần gọi tên/định nghĩa**, hụt ở **(1) đọc kỹ đề rồi mới chọn (tick đôi, đảo cặp từ)**, **(2) câu “vì sao / mô tả / đơn vị”**, **(3) bỏ trống khi chưa nhớ**.

## 3 game (riêng tư, **cần Share**) — mỗi bài một game
| Game | Link | Nội dung |
|---|---|---|
| **Mỏ Đá Thiên Thạch** (Week 9) | https://claude.ai/artifact/KqmKs4e7W8fHtbPe8HBRc6 | 5 chặng, 91 câu (63 phiếu giống hệt, 6 vault suy, 22 câu mới); hình SVG: 4 lớp Trái Đất, **sơ đồ vòng tuần hoàn đá (9 mũi tên + 5 ô)**, 5 lớp đất |
| **Tàu Cẩm Nang Tinh Vân** (Week 11 Booklet) | https://claude.ai/artifact/TqiQzPboQSupN1SmS2dvd5 | 10 chặng, 160 câu: 9 chặng = 8 phần Booklet (phần V chia 2 vì dài) + Boss; hình: 3 ô hạt, biểu đồ cột, đồ thị mạch, 3 bảng điểm sôi |
| **Trạm Y Tế Vũ Trụ** (Week 11 Reviewer) | https://claude.ai/artifact/2rJDEdsb58KQEVnoceYoXb | 5 chặng, 62 câu: sinh sản+hô hấp, tuần hoàn+đồ thị, cơ quan, Level Up “viết đủ ý”, Boss; hình: đồ thị Linda, 4 đồ thị Ali, sơ đồ máu |

Code: `production/bit-science-mastery/` — `make-engine.py` (khung từ Quark) → `engine.html`; `common-data.js` (hàm chung + `finalize` xáo đáp án + dựng Boss); `games/<id>/data.js`; `build-games.py`; `tools/check-data.js`, `tools/real-test.js`.

## Cơ chế “ôn chắc” (Duyên 25/11: “đảm bảo Bit ôn chắc kiến thức qua từng bài, từng chặng”)
1. **Thẻ ôn nhanh** đầu mỗi chặng (3–4 ý, nhắm đúng lỗi Bit) — mở sẵn lần đầu.
2. **Chế độ Thi** mặc định: làm hết rồi *Nộp bài*; **≥ 8/10 = ĐÃ THÔNG**.
3. **< 8/10 = CẦN VÁ** → **Vòng Vá** làm lại *đúng các câu sai* (chấm ngay + lời giải); vá hết = tính ĐÃ THÔNG; có nút **Vá toàn bộ sổ lỗi** trên trang chủ.
4. **Lặp cách quãng**: đã thông thì hẹn làm lại sau **2 ngày**, vẫn ≥ 8 → **⭐ VỮNG** (trang chủ báo “Đến hạn ôn lại”).
5. **Boss** cuối game rút đều các câu từ mọi chặng (ưu tiên câu khó); không khoá cứng chặng nào, nhưng trang chủ chỉ chặng **NÊN LÀM TIẾP**.
6. Mỗi lỗi thật của Bit có câu nhắm đúng (cờ `hard`), thêm câu mới ôn kiến thức chuẩn. Toàn bộ câu có nhãn nguồn: *giống hệt phiếu · vault suy · câu mới*.

## Verify (máy)
`node tools/check-data.js` → **khớp 100%** khoá chép riêng từ ảnh (51 + 103 + 27 pid), đáp án mc phân bố đều (lớn nhất 30–33%, đã sửa vì lần đầu 80–93% dồn một vị trí). `node tools/real-test.js <game> 400` (headless Chrome, mỗi game 32 kiểm tra): mọi câu mc/gõ đúng–sai–HOA+chấm, Next không khoá, mọi hình hiển thị không tràn ngang, thi→nộp→Cần vá→Vòng Vá→Đã thông→lùi 3 ngày→làm lại→⭐ Vững, Boss, reload giữ dữ liệu, không lỗi JS. Đã xem ảnh chụp trang chủ, thẻ ôn nhanh, hình Trái Đất/vòng đá/lớp đất. **Chưa nghe nhạc bằng tai, chưa thử trên máy Bit.**

## Chờ Duyên
- Share 3 link · Bit chơi + *Sao chép kết quả* · cho Bit thử cơ chế Vòng Vá/hẹn 2 ngày có vừa không.
- Up lại `Week 12/Revision Unit 2` (đang trống) → ingest + game thứ 4; folder `Enquery` vẫn chưa ingest.
- Điểm Week 9: **45,5 hay 49,5**? Tổng Booklet 69,5/80 có phải cô đã cộng cả VI–VIII không?
- Hỏi cô: (a) Week 9 Q8 cô muốn đáp án gì ở 3 ô bỏ trống (hàng 2 “damages soil texture, dries out soil” là hành động nào?) và vì sao “plough or dig regularly” bị gạch; (b) Booklet VII “breaking glass” là R hay I; (c) Reviewer Q1 “Ovary” bị gạch vì sao; (d) Reviewer Q4 câu oxygen-rich đáp án cô là gì. Game tạm dùng suy luận chuẩn và gắn nhãn “vault suy” cho các ô cô không có đáp án.
- Reviewer chỉ có ảnh Q1–5, 10–11, 13–15, 18; thiếu Q6–9, 12, 16–17 và các câu sau.
