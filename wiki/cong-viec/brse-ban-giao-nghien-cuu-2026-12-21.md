# Biên bản bàn giao — nghiên cứu thị trường tiếng Nhật & khung level BrSE (29/11 → 21/12/2026)

Hub: [BrSE & tiếng Nhật](../brse.md). Skill để làm tiếp: [`brse-tieng-nhat-nghien-cuu`](../../.claude/skills/brse-tieng-nhat-nghien-cuu/SKILL.md).
Đọc trang này **đầu tiên** khi mở phiên mới về chủ đề tiếng Nhật / BrSE / khoá đào tạo BrSE.

## 1. Bối cảnh & mục tiêu
- Duyên: BrSE 11 năm (PM, BA, Tester Middle, đào tạo), N2, tiếng Nhật business IT thực chiến — không cần giải thích kiến thức nền.
- Mục tiêu dài hạn liên quan (hiến chương mục 2, 7): **biến tiếng Nhật + kỹ năng BrSE thành khoá học/khoá đào tạo**. Quy tắc: phân tích giá trị, nhu cầu, đối tượng → liệt kê khoá + nội dung chính; **chia bước, chờ Duyên duyệt**; dữ liệu có căn cứ, có nguồn.
- Phiên này mới làm phần **nghiên cứu nền** (thị trường + khung level), chưa thiết kế khoá học.

## 2. Diễn biến phiên (theo yêu cầu của Duyên)
| # | Duyên yêu cầu | Đã làm | Sản phẩm |
|---|---|---|---|
| 1 (29/11) | Điều tra thị trường – nhu cầu – đối tượng học/làm tiếng Nhật trong nước & nước ngoài (Nhật, Trung Quốc…); sâu về IT; đánh giá role BrSE và các role dùng tiếng Nhật; xu hướng do AI; dùng nhiều agent để tối ưu | 5 agent song song (3 Sonnet: thế giới/TQ, Nhật, VN; 2 Opus: IT & role, AI) + 1 Opus viết báo cáo; ~730 nghìn token tổng | [Báo cáo](<../../production/nhu-cau-tieng-nhat/reports/Nhu cầu tiếng Nhật 2026.md>) · [5 ghi chú](../../production/nhu-cau-tieng-nhat/research_notes/) · [bản rút gọn wiki](../khai-niem/brse-thi-truong-tieng-nhat-2026.md) |
| 2 (21/12) | Phân tích tiêu chí level BrSE nói chung và Sun* nói riêng (2 link tuyển dụng Sun* + chat của bạn: 6 level, level 2 tự lo cho mình, level 3+ output cho người khác, lên cấp công ty, ảnh hưởng khách) | Fetch 2 trang Sun* (agent web-fetch), tìm khung Sun* (không công bố), ITSS; dựng bảng 6 level | [Nguồn thô](../../raw/brse/2026-12-21-sun-brse-jd-va-chat-ban.md) |
| 3 (21/12) | Đã tham chiếu bảng năng lực cập nhật theo yêu cầu AI của thị trường Nhật và khách hàng chưa? | Trả lời thật: **chưa** → tìm DSS ver.1.2/2.0, báo cáo METI 2024, checklist hợp đồng AI METI 2025, hướng dẫn AI Cơ quan Kỹ thuật số 2.0; thêm 2 trục AI | (trong bảng hoàn thiện) |
| 4 (21/12) | Tích hợp 2 bảng thành bảng hoàn thiện; đúc skill + biên bản bàn giao; commit + push | Trang khung level, trang thị trường rút gọn, hub `brse`, skill mới, trang này | [Khung 6 level có trục AI](../khai-niem/brse-khung-level-nang-luc-ai.md) |

## 3. Kết quả chính cần nhớ
- **Thị trường**: xem [bản rút gọn](../khai-niem/brse-thi-truong-tieng-nhat-2026.md). Ý lớn: cầu toàn cầu lập đỉnh (4,0 triệu, JF 2024) nhưng VN đi ngang và nguồn cung đào tạo co ~1/4; Nhật siết tiếng Nhật vào visa (A1/A2 Ikusei Shuro 2027, B2 cho một số Gijinkoku, B1 vĩnh trú dự thảo); IT: VN vẫn điểm gia công số 1 nhưng mô hình giờ công bị AI ép giá; comtor rủi ro cao, BrSE làm chủ yêu cầu bền hơn.
- **Khung level**: 6 level × 10 cột (phạm vi ảnh hưởng, nghiệp vụ & khách, tiếng Nhật, dự án/đội, dùng AI, quản trị AI với khách, năng lực METI, dấu hiệu lên level, tham chiếu) — [trang khung](../khai-niem/brse-khung-level-nang-luc-ai.md). Đây là **khung AI tự dựng**, không phải khung của Sun* hay của bạn Duyên.
- **Sun***: BrSE Middle+ = Grade 5+ trong khung năng lực Sun*, N2+, ≥3 năm, tối đa 75 triệu gross, sign-on 50 triệu (HN/ĐN, trước 15/1/2027), định hướng AIDD + human-in-the-loop, 2 nhánh Technical/Management. Tên/tiêu chí grade **không công bố**.
- **Không có** khung chính thức nào của Nhật riêng cho BrSE có trục AI, và **không có** hướng dẫn riêng về việc nhà gia công offshore dùng AI (chỉ có checklist hợp đồng AI chung của METI và hướng dẫn mua sắm AI cho cơ quan nhà nước).

## 4. Cẩn trọng khi dùng lại số liệu
- Dấu † = chưa mở nguồn gốc. Gồm: JLPT 7/2026, tỷ lệ 86,4% doanh nghiệp Nhật dùng AI, ITviec trung vị BA/tester, METI 2030/2040, "BrSE 3 / PSM 2 / Lead BrSE" của Sun*.
- "Nhật thiếu 790 nghìn nhân lực IT" = kịch bản 2019 trước AI tạo sinh → không dùng như số hiện tại.
- JLPT N2 điểm 90–111 = CEFR B1; visa chấp nhận N2 như bằng chứng B2 → nhà tuyển dụng không nên coi chứng chỉ là bằng chứng giao tiếp.
- Ikusei Shuro: 1/4/2027 (MHLW); 1/4/2030 chỉ thấy qua 1 bài báo VN — cách hiểu "hết chuyển tiếp" là suy đoán.
- Sách trắng offshore 2025 là khảo sát của đơn vị trong ngành (có lợi ích), không phải điều tra toàn bộ.
- Lương VN phần lớn từ tin đăng/blog, không phải khảo sát.

## 5. Đang chờ Duyên
- Hỏi bạn: tên + tiêu chí đầy đủ 6 level (và đó là khung của công ty nào) → đối chiếu lại bảng.
- Có cần đọc kỹ PDF DSS 2.0 (Business Architect + kỹ năng AI) để khung có căn cứ chính thức không.
- Có muốn kiểm lại các mục † trước khi chia sẻ báo cáo ra ngoài không.
- Có muốn làm trang Artifact rút gọn (bảng level + khuyến nghị) để gửi đồng nghiệp không.
- Bước tiếp theo cho khoá học: dùng khung 6 level làm xương sống (mỗi level = 1 module)? — cần Duyên duyệt hướng trước khi thiết kế.

## 6. Cách làm đã chạy tốt (đúc vào skill)
- Phân mảng điều tra **loại trừ nhau** và chọn model theo độ khó: thu thập số liệu → Sonnet; phân tích nghề/AI → Opus; viết báo cáo → Opus. Giới hạn số lượt tìm + số từ mỗi agent để đỡ token.
- Mỗi số liệu phải có link; tách **số đo / công bố doanh nghiệp / ý kiến / nhận định**; đánh dấu †.
- Trang tuyển dụng: dùng agent web-fetch, ghi snapshot vào `raw/brse/` vì trang có thể đổi.
- Khi Duyên hỏi "đã tham chiếu X chưa" mà chưa → nói thật "chưa", rồi tra ngay.
