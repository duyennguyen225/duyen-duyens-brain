# Khung 6 level năng lực BrSE — bản có trục AI (21/12/2026)

Hub: [BrSE & tiếng Nhật](../brse.md). Nguồn thô: [JD Sun* + chat của bạn Duyên](../../raw/brse/2026-12-21-sun-brse-jd-va-chat-ban.md).

**Tính chất**: đây là khung **AI tự dựng** (đề xuất, chưa có công ty nào công bố bảng y hệt), ghép từ 4 nguồn:
1. Cách chia 6 level của bạn Duyên — trục chính là **phạm vi ảnh hưởng**: tự lo cho mình → output cho người khác dùng → cấp công ty → ảnh hưởng tới khách.
2. Khung ITSS của IPA (bản V3 2011): L3 tự làm độc lập, L4 truyền lại kỹ thuật (giảng nội bộ, viết tài liệu), L5+ dẫn dắt ở tầm công ty trở lên ([IPA](https://www.ipa.go.jp/archive/jinzai/skill-standard/itss/qv6pgp000000btkg-att/000010145.pdf), [Schoo](https://schoo.jp/biz/column/1163)). Bảng quy đổi chứng chỉ ↔ level ITSS lưu hành trên mạng đã bị IPA bỏ một phần từ 2018.
3. JD Sun* BrSE (Middle+) — xem nguồn thô.
4. Khung kỹ năng số DSS của METI/IPA (ver.1.2 7/2024 thêm AI tạo sinh; **ver.2.0 16/4/2026**: thêm nhóm quản trị dữ liệu, định nghĩa lại Business Architect, thêm kỹ năng triển khai/vận hành AI — [IPA PDF](https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/dss_ver2.0.pdf), [IT Leaders](https://it.impress.co.jp/articles/-/29247)); báo cáo METI 2024: khi AI bù kiến thức, giá trị dời sang **đặt câu hỏi · lập & kiểm giả thuyết · đánh giá & chọn lựa** ([METI](https://www.meti.go.jp/press/2024/06/20240628006/20240628006-a.pdf)); checklist hợp đồng dùng AI của METI 2/2025 ([METI](https://www.meti.go.jp/press/2024/02/20250218003/20250218003-a.pdf)); hướng dẫn mua sắm AI tạo sinh 2.0 của Cơ quan Kỹ thuật số (hiệu lực 1/9/2026, cho cơ quan nhà nước — [Digital Agency](https://www.digital.go.jp/assets/contents/node/information/field_ref_resources/decb64eb-f26e-41cb-8d37-f3dd173108b8/59054b35/20260612_resources_standard_guidelines_guideline_01.pdf)).

## Bảng hoàn thiện

| Level | Phạm vi ảnh hưởng | Nghiệp vụ & khách | Tiếng Nhật | Dự án, đội | Dùng AI trong công việc | Quản trị AI với khách | Năng lực trọng tâm (METI) | Dấu hiệu lên level | Tham chiếu |
|---|---|---|---|---|---|---|---|---|---|
| **1. Học việc** (comtor, BrSE mới) | Việc được giao, có người kèm | Dịch, Q&A theo mẫu | N3–N2 đọc viết | Báo cáo task của mình | Dùng AI dịch, tóm tắt; có người kiểm lại | Biết dữ liệu nào **không được** đưa vào AI | Hỏi đúng chỗ chưa hiểu | Ít bị sửa bản dịch, Q&A | ITSS L1–2 |
| **2. Tự lo được cho mình** | Tự xong phần mình, không cần kèm | Hiểu spec, đặt câu hỏi đúng chỗ | N2, họp được với khách | Tự quản tiến độ phần mình | Tự kiểm output AI với nguồn; bắt lỗi bịa, lỗi kính ngữ | Chỉ dùng công cụ công ty đã duyệt | Đặt câu hỏi Q&A sắc | Khách hỏi thẳng mình, không qua người khác | ITSS L3; "level 2" của bạn Duyên |
| **3. Output cho người khác dùng** (≈ Middle) | Cả team dev dùng sản phẩm của mình | Phân tích nghiệp vụ, phát hiện mâu thuẫn/rủi ro spec | N2 vững, kính ngữ đúng | Q&A, rủi ro, phạm vi của 1 dự án | Làm template, prompt, bảng thuật ngữ Nhật–Việt–Anh cho team | Phân loại tài liệu theo độ nhạy cảm cho dự án | Lập & kiểm giả thuyết về spec | Tài liệu, quy trình của mình được người khác tái dùng | ITSS L4; Sun* Middle+ (một phần) |
| **4. Dẫn dự án** (≈ Senior; Sun* Middle+ / Grade 5) | 1 dự án hoặc nhiều team | Đề xuất giải pháp, đàm phán thay đổi | N1 hoặc N2 rất tốt khi đàm phán | Làm PL: scope creep, rủi ro, phụ thuộc | Thiết kế quy trình phát triển có AI cho dự án, gồm các điểm người duyệt (human-in-the-loop) | **Thoả thuận với khách** quy tắc dùng AI (đầu vào, dùng để huấn luyện, quyền với kết quả), ghi vào hợp đồng/biên bản | Đánh giá & chọn phương án | Dự án chạy ổn mà không cần PM kèm sát | Sun* Grade 5 (ước đoán), ITSS L4–5 |
| **5. Cấp công ty** (Lead BrSE) | Nhiều dự án, cả bộ phận | Chuẩn hoá cách làm BrSE | N1 | Đào tạo, mentor, xây khung | Xây chương trình đào tạo phát triển dựa trên AI; đo hiệu quả (lỗi do hiểu sai, lượng làm lại) | Xây chuẩn quản trị AI chung; trả lời bảng kiểm bảo mật của khách | Lãnh đạo, chuẩn hoá | Cách làm của mình thành chuẩn chung | "Lead BrSE" Sun*†; ITSS L5 |
| **6. Ảnh hưởng khách & thị trường** | Tài khoản khách, kinh doanh | Tư vấn hướng chuyển đổi số cho khách | N1 + văn hoá kinh doanh | Giữ và mở rộng khách | Tư vấn khách dùng AI trong nghiệp vụ của chính họ (AX) | Cùng khách thiết kế khung quản trị AI | Định hướng chiến lược | Khách mời vào bàn chiến lược | ITSS L6–7; DSS Business Architect |

† chỉ thấy qua tóm tắt tìm kiếm, chưa mở trang gốc.

## 3 thay đổi do AI (so với khung BrSE trước thời AI tạo sinh)

1. **Ngưỡng vào nghề nâng lên.** Việc của level 1 (dịch, viết tài liệu cơ bản) đang bị AI làm thay (JD Sun* nói thẳng). Người mới phải sớm có kỹ năng kiểm output AI — trước là việc của level 2 — và tiến nhanh lên phân tích (level 3).
2. **Tiếng Nhật đổi trọng tâm.** Bớt "viết, dịch được"; thêm "đọc đủ kỹ để bắt lỗi AI" và "nói, đàm phán trực tiếp". Kính ngữ và họp với khách chưa giao được cho AI. Lưu ý: JLPT N2 điểm 90–111 chỉ ứng CEFR B1 (từ 112 mới B2), và JLPT không đo nói/viết — xem [thị trường tiếng Nhật 2026](brse-thi-truong-tieng-nhat-2026.md).
3. **Thêm trục quản trị AI với khách.** Từ level 4, BrSE phải thoả thuận quy tắc dùng AI với khách Nhật — việc mới hẳn.

## Sun* (Sun Asterisk VN) — điều đã biết, điều chưa biết

- Biết: BrSE Middle+ = **Grade 5 trở lên** trong khung năng lực Sun*; N2+, ≥3 năm; lương **tối đa 75 triệu gross**; 2 nhánh Technical / Management; xét mục tiêu 3–6 tháng/lần; PM (Japanese skill) cũng mốc Grade 5.
- Ước đoán (chưa kiểm): Sun* có thể vừa có **grade chung** (Grade 5…) vừa có **level theo nghề** ("BrSE 3", "PSM 2", "Lead BrSE"); Middle+ ≈ level 3–4 của bảng trên.
- Chưa biết: tên và tiêu chí từng grade — Sun* không công bố. Nguồn chắc nhất: bạn Duyên hoặc recruiter Sun*.

## Việc tiếp theo có thể làm
- Đối chiếu với 6 level thật của bạn Duyên khi có tên + tiêu chí.
- Đọc kỹ PDF DSS 2.0 (phần Business Architect + kỹ năng AI) để khung có căn cứ chính thức.
- Dùng khung làm xương sống khoá đào tạo BrSE theo level (mỗi level = 1 module) — mục tiêu trong hiến chương mục 2 và 7; phải chia bước, chờ Duyên duyệt.
