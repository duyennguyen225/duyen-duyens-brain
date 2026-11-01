# Game "Phòng Thi Văn" — Next Nobel buổi 15 (26/10/2026)

Hub: [[van-next-nobel]] · Kiến thức nguồn: [[van-next-nobel-kien-thuc-va-cach-lam-bai]]

## Yêu cầu của Duyên (26/10)
Ingest toàn bộ folder `Bit/Văn_Next Nobel`, rồi làm 1 game ôn tập cho **buổi 15 (18/10)**: có **dàn ý chấm điểm** dựa trên cách làm bài đúng trong bài giảng; đề gồm **phần bám sát phiếu** cô cho và **phần bổ trợ mở rộng**; **có tính giờ**.

## Sản phẩm
- Link: https://claude.ai/artifact/DfbpJRJWzRXWTScQpjRpiN (version 1, riêng tư; cần chia sẻ từ menu Share nếu Bit mở trên thiết bị khác tài khoản).
- Mã nguồn: `production/bit-van-next-nobel/` — `index.html` (engine), `data-van-nn.js` (đề), `build-publish.py` (tạo `publish.html` để đăng; đăng kèm `data-van-nn.js` và `production/bit-game-kit.js`), capability `downloads` cho nút In đề.
- Engine: sao từ [Phòng Thi DGS](../../production/bit-dgs-phong-thi/index.html) (game cũ giữ nguyên, không sửa), thêm: câu **sắp xếp câu** (bấm theo thứ tự), điểm theo **dàn ý chấm** (mỗi mục có số điểm), bỏ trạm thẻ memo/hỏi đáp.

## Cấu trúc đề
| Đề | Giờ | Nội dung |
|---|---|---|
| Đề Full | 40 phút | **Phần A (22')** bám sát phiếu: 9 câu chọn/sắp xếp (số đoạn, trình tự thời gian/không gian của 2 văn bản, sắp xếp rừng 2-4-3-5-1, núi 3-1-2, vì sao câu giới thiệu đứng đầu, chọn trình tự) + **viết đoạn hồ Gươm** (10 điểm). **Phần B (18')** mở rộng: 7 câu (sân trường, biển từ trên xuống dưới, sắp xếp 6 câu bãi biển, giác quan, lỗi cô nhắc: thiếu câu/không bám đề, xuống dòng, câu sinh động) + **viết 10 câu tả sân trường** (10 điểm) |
| Đề Nhanh | 15 phút | 16 câu chọn/sắp xếp của hai phần, không viết giấy |

Quy trình mỗi lần: làm bài có đồng hồ (nhắc chuyển phần) → nộp → Bit tự chấm bài viết theo dàn ý (Đạt/Chưa từng mục) → ba mẹ duyệt → kết quả + nút Sao chép kết quả (dán vào chat để phân tích). Lịch sử mọi lần lưu trên máy.

## Barem chấm (v2, 27/10 — do vault tự soạn, không phải của cô)
Duyên chốt (27/10): không kỳ vọng barem chính thức; vault tự thảo từ mục tiêu thi, tiêu chí chữa bài của cô, dàn ý/cách làm bài đúng. Tra web (Loigiaihay, VnDoc, Hoatieu...) chỉ có cấu tạo bài, **không có bảng điểm** của bất kỳ trường/đề nào; kho chỉ ghi DGS có người chấm với tiêu chí không công bố.

Mỗi bài viết 10 điểm = 10 mục × 1 điểm, gom 4 nhóm (nhãn trong ngoặc vuông hiện ngay trên màn tự chấm):
| Nhóm | Điểm | Căn cứ |
|---|---|---|
| BÁM ĐỀ | 3 | Lỗi cô nhắc nhiều nhất: "thiếu số câu", "không bám sát đề". Hồ Gươm: câu mở, câu kết, đúng đề + nét mùa thu. Sân trường: đủ 10 câu, đúng đề, có câu đầu/câu cuối |
| Ý + TRÌNH TỰ | 3 | Vở buổi 15: bao quát → chi tiết; một trình tự nhất quán; đủ đối tượng, không lặp ý. Hồ Gươm: bao quát trước, đủ thiên nhiên + di tích, có con người. Sân trường: ≥4 đối tượng, ghi tên trình tự, đi đúng trình tự |
| GIÁC QUAN + HÌNH ẢNH | 2 | Vở buổi 14 (5 giác quan) + lỗi "câu chưa sinh động": ≥2–3 giác quan; ≥2 so sánh/nhân hoá |
| TRÌNH BÀY | 2 | Câu đủ CN–VN, dùng từ chính xác; đoạn liền (lỗi "tự ý xuống dòng"), viết hoa, chính tả |

**Xếp loại gợi ý** (vault đặt, để Bit và ba mẹ nhìn mức): 9–10 rất tốt · 7–8 khá (cần sửa 1–2 lỗi) · 5–6 trung bình (thiếu ý hoặc lạc trình tự) · dưới 5 viết lại theo dàn ý.
**Giới hạn**: chỉ có đạt / chưa đạt từng mục (không chia nửa điểm); điểm là công cụ tự theo dõi tiến bộ, không so được với điểm thật của cô hay đề DGS. Nếu cô có thang riêng, thay vào `checklist` trong `data-van-nn.js`.
**Thay đổi so với v1** (6 mục điểm 2/2/2/1/2/1): tách nhỏ thành 10 mục cùng 1 điểm để chấm công bằng hơn, thêm mục "câu mở/kết" riêng và mục "không lặp ý".

## Nguồn của từng câu
- Phần A: ngữ liệu, đề và đáp án sắp xếp là của phiếu + vở chữa của cô. Các câu trắc nghiệm A là **vault soạn** từ nội dung đó (đáp án có nguồn).
- Phần B: **tự soạn** (kiến thức chuẩn, có ghi "tự soạn" ở nhãn câu).
- Vị trí đáp án đúng đã xoay theo quy tắc cố định (không ngẫu nhiên) để không dồn vào một chữ cái.

## Kiểm tra đã chạy
Headless Chrome (400px): chạy trọn luồng cả 2 đề (làm → nộp → tự chấm → duyệt → kết quả → sao chép), thử nút sắp xếp (chọn, chọn lại, bỏ chọn), nộp bài trống, bản in (24 dòng kẻ ở Đề Full, 4 câu sắp xếp có dòng "CÁCH SẮP XẾP"), không lỗi console. **Chưa** thử nút In đề trên Artifact thật và chưa mở link bằng thiết bị của Bit.

## Quyết định của Duyên (27/10)
- Giữ yêu cầu "≥1 chi tiết mùa thu" trong dàn ý chấm hồ Gươm (dù gợi ý của phiếu toàn hoa mùa hè).
- Giữ tên "phiếu 15" (tên file của Duyên), dù tiêu đề trong phiếu ghi "Phiếu bài số 14".
- Chấp nhận buổi 1–13 do agent chép, chưa đối chiếu từng chữ.
- Link game đã thêm vào Sheet "Game Ôn Tập - Bit" trên Drive (dòng đầu, ID Sheet mới `1OPiyE8VGiikRh6HY9eSxAxwO-jr8Er8g-MCpDRIht5c`; Drive không sửa được nội dung nên tạo mới + bỏ bản cũ vào thùng rác).

## Cập nhật 1/11/2026
Cùng link, thêm 3 đề (buổi 16 Full/Nhanh, tăng cường kể chuyện sáng tạo) bằng module riêng `data-van-nn16.js` — xem [[van-next-nobel-buoi-16-tang-cuong-tien-do-va-game]]. Đề buổi 15 giữ nguyên.

## Việc mở
- Thử game trên thiết bị của Bit, nhất là nút In đề (chưa thử trên Artifact thật).
- ~~Cô có thang chấm chính thức không~~ — Duyên 27/10: không có; dùng barem vault tự soạn (v2, đã đăng Artifact version 2).
- Link game đang riêng tư: cần Share cho Bit.
- Bit chưa làm phiếu 14 ở nhà ("quên bài" 18/10): game là cơ hội làm bù.
