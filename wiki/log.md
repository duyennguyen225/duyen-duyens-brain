# Nhật ký Wiki (gốc)

Ghi chép theo thời gian, append-only. Mỗi mục bắt đầu bằng `## [YYYY-MM-DD] loại | mô tả ngắn`, loại là một trong: `ingest`, `query`, `production`, `lint`.

Lưu ý: mỗi sub-brain (nếu có) sẽ có `wiki/log.md` riêng cho hoạt động của nó; các "chủ đề gom nhóm" (xem `wiki/bit.md` làm ví dụ) dùng chung log này.

## [2026-08-19] lint | Khởi tạo vault gốc

Tạo cấu trúc vault gốc DUYÊN'S BRAIN: `raw/`, `wiki/` (khai-niem, quy-trinh, cong-viec, san-pham), `production/`, `CLAUDE.md` chứa luật chung. Thiết lập BIT'S BRAIN thành sub-brain lồng bên trong, kế thừa luật chung từ CLAUDE.md gốc.

## [2026-08-20] ingest | Khởi động kế hoạch thi lớp 6 CLC (Bit)

Nạp tóm tắt cuộc trao đổi ban đầu (mục tiêu, checklist 7 nhóm thông tin cần) vào `raw/bit/`, tạo trang `wiki/cong-viec/bit-ke-hoach-thi-lop-6-clc.md`. Ban đầu nạp vào Bit's Brain (sub-brain riêng), ingest lúc đó do repo "Siêu Thị VW Online AI agent" (raw/knowledge/giao-duc-bit-bool/, đã xoá vì trống) chuyển sang.

## [2026-08-20] lint | Gộp Bit's Brain thành "chủ đề gom nhóm" trong vault gốc

Theo yêu cầu của Duyên: Bit không cần một sub-brain riêng (raw/wiki/production/CLAUDE.md tự chứa) — đây chỉ là một phần "vận hành, tư duy" của Duyên's Brain, cần gom lại dễ thao tác. Xoá `BIT'S BRAIN/` (sub-brain cũ), chuyển nội dung vào vault gốc theo quy ước mới: `raw/bit/`, trang wiki tiền tố `bit-` trong đúng danh mục gốc, và trang hub `wiki/bit.md`. Quy ước này được ghi vào `CLAUDE.md` gốc để áp dụng cho các chủ đề tương tự sau này.

## [2026-09-03] ingest | Kết nối Google Drive folder "Bit", snapshot Hồ Sơ Bit_2026

Duyên xác nhận đã điền phần lớn checklist 7 nhóm vào Google Doc "Hồ Sơ Bit_2026" trên Drive (folder gốc "Bit", id `1zI5XReqg56u4Z1Gvtw2JApHAFPPha8BN`). Drive connector đã sẵn có trong phiên làm việc (không cần thiết lập thêm); quy ước từ nay: mọi thao tác Drive cho việc của Bit chỉ giới hạn trong cây thư mục "Bit" đó. Đã đọc và lập bản đồ toàn bộ cây thư mục con (0.About Bit, 1. Mục tiêu_Kế Hoạch_Bit, 2.Tuyển Sinh CLC lớp 6, Luyện Thi CLC, Kết quả học tập, Cambridge, TIMO, Các giải khác, Văn_Next Nobel). Snapshot nội dung "Hồ Sơ Bit_2026" vào `raw/bit/2026-09-03-ho-so-bit-2026-drive-snapshot.md`, cập nhật trạng thái trong `wiki/cong-viec/bit-ke-hoach-thi-lop-6-clc.md`. Còn thiếu: mục 1 (tính cách/thế mạnh/sức khoẻ) chưa điền trong Doc gốc; mục 4 cần AI tự tổng hợp cấu trúc thi/điểm chuẩn 5 trường; mục 5 (TKB) nguồn thô rất chi tiết nhưng rối, chưa ingest. Đang chờ Duyên xác nhận phạm vi ingest tiếp theo trước khi dựng roadmap.

## [2026-09-03] ingest | Đọc sâu Drive: DGS, hội thảo MathSpace, TKB, lịch năm học; dựng khung TKB chuẩn + quy trình mục tiêu/reflection

Duyên xác nhận: (1) đọc kỹ folder "2.Tuyển Sinh CLC lớp 6" để tự tổng hợp mục 4; (2) dọn TKB rối
thành khung chuẩn + đề xuất quy trình đặt mục tiêu/verify/reflection; (3) đã tự bổ sung mục 1 (tính
cách/thế mạnh/sức khoẻ) vào Hồ Sơ Bit_2026 trên Drive. Đã đọc: thông báo tuyển sinh chính thức DGS
Adventure 2027-2028 (PDF), 9 slide hội thảo MathSpace "Tăng tốc & về đích" (kết quả đỗ CLC
2025-2026 theo trường, kỹ năng làm bài, hệ thống hỗ trợ ôn thi), bảng điểm thi thử của Bit (NKSP
66/100, NTT 23.75/30), toàn bộ lịch năm học 2026-2027 trường Nguyễn Siêu, và TKB BIT_2026 đầy đủ.
Snapshot tất cả vào `raw/bit/` (5 file mới/cập nhật). Cập nhật lại section 1 Hồ Sơ Bit vào raw
snapshot theo bản Duyên vừa điền. Dựng `wiki/cong-viec/bit-tkb-tuan-chuan.md` (khung cố định hàng
tuần + lịch mốc thi tổng hợp, có mục "cần Duyên xác nhận") và
`wiki/quy-trinh/bit-quy-trinh-len-lich-va-muc-tieu.md` (vòng lặp cung cấp thông tin → verify →
mục tiêu → reflection ngày/tuần/tháng). Cập nhật hub `wiki/bit.md` và các `index.md` liên quan.
Đã giao một agent nền tìm thông tin tuyển sinh (cấu trúc thi, điểm chuẩn, mốc thời gian, ứng dụng
AI trong giảng dạy) cho 4 trường còn lại (Ams, Giảng Võ 2, Nguyễn Tất Thành, Cầu Giấy) qua
WebSearch — kết quả sẽ được tổng hợp thành trang so sánh 5 trường trong lượt ingest tiếp theo.

## [2026-09-03] ingest | Trang so sánh 5 trường CLC — phát hiện Ams đã dừng tuyển lớp 6

Agent nền hoàn tất nghiên cứu 4 trường (Ams, Giảng Võ 2, Nguyễn Tất Thành, Cầu Giấy) qua web
search. Dựng `wiki/san-pham/bit-so-sanh-truong-clc.md` — bảng so sánh đầy đủ 5 trường (cấu trúc
thi, điểm chuẩn/tỷ lệ chọi, mốc thời gian, học phí, mức ứng dụng AI), có trích dẫn nguồn cho từng
claim. **Phát hiện quan trọng cần Duyên quyết định**: Hà Nội - Amsterdam đã chính thức dừng tuyển
sinh lớp 6 từ năm học 2024-2025 (không phải "chưa mở lại" như ghi nhận ban đầu trong hồ sơ) —
tình trạng này còn hiệu lực đến mùa tuyển sinh 2026, không có dấu hiệu mở lại cho 2027-2028.
Nguyễn Tất Thành nổi bật nhất về AI (Microsoft Showcase School 3 lần liên tiếp) và có tỷ lệ chọi
cao nhất (~1/20); điểm thi thử của Bit tại NTT (23,75/30) trùng khớp điểm chuẩn 2026-2027. Cầu
Giấy yêu cầu hộ khẩu Hà Nội. Giảng Võ 2 là trường CLC mới, còn thiếu nhiều dữ liệu công khai. Cập
nhật `wiki/cong-viec/bit-ke-hoach-thi-lop-6-clc.md` mục 4 và mục 2, hub `wiki/bit.md`,
`wiki/san-pham/index.md`.

## [2026-09-03] lint | Đính chính: "điểm thi thử của Bit" thực ra là điểm chuẩn Duyên tự tổng hợp

Duyên chỉ ra nhầm lẫn: số "NKSP 66/100, NTT 23,75/30" trước đây bị AI ghi là kết quả thi thử của
Bit — thực ra đây là điểm chuẩn 2026 do Duyên tự tổng hợp từ nguồn ngoài. Đổi tên raw file từ
`2026-09-03-ket-qua-thi-thu-bit-drive-snapshot.md` thành
`raw/bit/2026-09-03-diem-chuan-cac-truong-2026-duyen-tong-hop.md`, sửa lại toàn bộ diễn giải liên
quan trong `wiki/cong-viec/bit-ke-hoach-thi-lop-6-clc.md` mục 2 và `wiki/san-pham/bit-so-sanh-truong-clc.md`.
Xác nhận: Bit hiện chưa có dữ liệu thi thử thực tế nào trong vault.

## [2026-09-03] ingest | Bảng điểm chuẩn 3 năm + link đề thi (NTT, Cầu Giấy, NKSP, Ams)

Theo yêu cầu Duyên: dựng bảng thống kê điểm chuẩn 3 năm gần nhất kèm link đề thi. Xác định rõ
"NKSP" = Trường THCS Năng khiếu Đại học Sư phạm Hà Nội (mới hoạt động từ 3/2025, khác Nguyễn Tất
Thành dù cùng hệ ĐHSP) — nkdhsp.edu.vn. Dựng trang mới
`wiki/san-pham/bit-diem-chuan-3-nam-va-de-thi.md`: NTT có xu hướng điểm chuẩn giảm dần 4 năm liên
tiếp (25,25→23,75) nhưng tỷ lệ chọi tăng mạnh; Cầu Giấy đổi thang điểm giữa các năm (71,5→30), quy
đổi % thì 2026-2027 thực ra dễ hơn 2023-2025; NKSP chỉ có 2 năm dữ liệu, thiếu điểm đợt 1 chính
thức, tỷ lệ chọi thấp hơn hẳn 2 trường kia (~1/12-16); Amsterdam có mâu thuẫn nguồn về năm gắn với
điểm 20,85, ghi rõ cả hai chưa xác minh. Đề thi: Nguyễn Tất Thành có kho đề chính thức từ trường
(đáng tin cậy), Cầu Giấy chỉ có nguồn bên thứ ba tái hiện từ trí nhớ thí sinh (cẩn trọng). Cập nhật
hub `wiki/bit.md` và `wiki/san-pham/index.md`.

## [2026-09-03] ingest | Xác nhận Ams chưa có tin mới, lấy được PDF Giảng Võ 2 (hệ đại trà)

Theo 3 quyết định của Duyên: (1) giữ Ams, tìm thêm tín hiệu mở lại — kết quả: trang tuyển sinh
lớp 6 chính thức của trường (hn-ams.edu.vn) không đăng gì mới từ 2023 đến nay, không có nguồn nào
nói về kế hoạch mở lại cho 2027-2028 — chưa có tín hiệu mới, tiếp tục theo dõi. (2) xác nhận gia
đình có hộ khẩu quận Thanh Xuân, Hà Nội — đủ điều kiện thi Cầu Giấy. (3) Duyên hỏi PDF Giảng Võ 2
ở đâu — đã tự tìm và tải được link PDF trực tiếp qua WebFetch, đọc toàn văn qua Read (PDF là văn
bản, không phải ảnh scan). Phát hiện: PDF đó là kế hoạch tuyển sinh **hệ đại trà** (xét theo nơi
cư trú, có AI+GIS xác định địa bàn, không thi, 450 hs/10 lớp), KHÔNG phải hệ CLC mà Duyên quan
tâm — hệ CLC đi qua cổng riêng (tuyensinh.clcgiangvo2.edu.vn) vẫn chưa công bố cấu trúc thi công
khai, cần Duyên tự gọi trường (088 699 5511) để xác nhận. Snapshot PDF vào
`raw/bit/2026-09-03-giang-vo-2-ke-hoach-tuyen-sinh-dai-tra-2026-2027.md`. Cập nhật
`wiki/san-pham/bit-so-sanh-truong-clc.md` với cả 3 phát hiện.

## [2026-09-03] ingest | Dựng trang Master Info đầy đủ 5 trường, mở rộng phạm vi nghiên cứu

Duyên yêu cầu: xử lý toàn bộ 5 trường mục tiêu (không chỉ NKSP/NTT), bổ sung thêm điều kiện dự
thi, ưu điểm, giải thưởng nên hướng tới, link đề thi — theo mô hình "Master Info". Dựng trang mới
`wiki/san-pham/bit-master-info-truong-clc.md` làm trang tham chiếu chính, gộp dữ liệu từ
`bit-so-sanh-truong-clc.md` + `bit-diem-chuan-3-nam-va-de-thi.md`, bổ sung: điều kiện dự thi từng
trường, điểm ưu tiên/giải thưởng (đã biết rõ NTT: TOEFL + giải Tin học/Sáng tạo/WMTC tối đa 2,0
điểm), ưu điểm nổi bật. Đã giao thêm 1 agent nền tìm 2 khoảng trống: (1) chính sách cộng điểm giải
thưởng của DGS/Ams/Giảng Võ 2/Cầu Giấy, (2) đề thi/đề mẫu DGS/Ams/Giảng Võ 2 và xác nhận hệ CLC
Giảng Võ 2 có thi hay chỉ xét hồ sơ (câu hỏi quan trọng nhất còn treo). Cập nhật hub và
`wiki/san-pham/index.md`. Riêng file `bit-so-sanh-truong-clc.md` đang bị khoá liên tục bởi tiến
trình đồng bộ GoogleDriveFS (vault nằm trong thư mục Google Drive sync) — một đoạn đính chính nhỏ
chưa ghi được, sẽ thử lại.

## [2026-09-03] ingest | Hoàn tất Master Info: chính sách cộng điểm + đề thi 5 trường

Agent nghiên cứu bổ sung trả kết quả. Phát hiện quan trọng nhất: **hệ CLC Giảng Võ 2 xác nhận CÓ
tổ chức thi** (không chỉ xét hồ sơ như hệ đại trà), chỉ tiêu 280 học sinh (quyết định công nhận
CLC số 2664/QĐ-SGDĐT 30/6/2026) — nhưng môn thi cụ thể chưa công bố công khai, cần Duyên tự hỏi
trường. Chính sách cộng điểm: **chỉ Nguyễn Tất Thành có cơ chế rõ ràng** (TOEFL + giải Tin
học/Sáng tạo/WMTC, tối đa 2,0đ); **Cầu Giấy xác nhận KHÔNG cộng điểm giải thưởng/chứng chỉ học
thuật** (khác Đoàn Thị Điểm/Lê Quý Đôn), chỉ ưu tiên diện chính sách nhà nước; **Amsterdam (lịch
sử)** từng cộng điểm khuyến khích từ giải HSG cấp quận/TP/QG chính thức (không phải giải online,
không cộng dồn); DGS không có cơ chế cộng điểm cứng. Đề thi: đã có link Toán Amsterdam 2020-2021 +
2022-2023 (PDF miễn phí) và rải rác Tiếng Anh/Tiếng Việt các năm; DGS xác nhận không công bố đề
mẫu công khai; Giảng Võ 2 không tìm được đề mẫu. Cập nhật đầy đủ `wiki/san-pham/bit-master-info-truong-clc.md`
với toàn bộ phát hiện + kết luận rút ra cho roadmap ôn thi.

## [2026-09-11] ingest | Toàn bộ tài liệu Drive "UP English_Lớp 5" — 9 buổi đầu khoá Tiếng Anh Up

Duyên tạo folder Drive mới "UP English_Lớp 5" (trong folder gốc "Bit") chứa tài liệu khoá Tiếng
Anh tại trung tâm Up (lớp 5A/5A2), hiện đã học 9 buổi. Đọc toàn bộ 34 file (chuyên đề lý thuyết,
phiếu thực hành + đáp án từng buổi, audio luyện nghe, video phát âm, 1 Google Sheet đề luyện
online) — trích toàn văn các file lý thuyết (Chuyên đề 1 Phonetics, Day 2 Chuyên đề Thì của động
từ, Day 8/9 Câu bị động) và ghi chú nếp học/kỷ luật lớp (chép phạt nếu vocab check dưới ngưỡng,
vocab mini test chấm bởi cả giáo viên và phụ huynh). Snapshot vào
`raw/bit/2026-09-11-up-english-lop5-drive-snapshot.md`. Dựng 3 trang wiki mới:
`wiki/khai-niem/bit-ngu-phap-ngu-am-tieng-anh.md` (bảng lý thuyết IPA/thì động từ/câu bị động),
`wiki/cong-viec/bit-up-english-tien-do.md` (tiến độ 9 buổi theo bảng, ngày học suy luận từ tên
file — **chưa verify với Duyên**, cùng việc còn thiếu), `wiki/san-pham/bit-tai-nguyen-luyen-thi-up-english.md`
(9 đề Google Form + bài tập bổ trợ test-english.com). Cập nhật hub `wiki/bit.md`, 3 `index.md`
liên quan, và mục 7 trong `wiki/cong-viec/bit-ke-hoach-thi-lop-6-clc.md`. Việc còn treo: xác nhận
ngày học thật của từng buổi, ý nghĩa "5A" vs "5A2", điểm vocab check thực tế của Bit (phiếu Day 9
có ô điểm nhưng không đọc được số đã điền qua text extraction).

## [2026-09-11] lint | Xác nhận/đính chính 3 điểm treo của ingest Up English

Duyên xác nhận: (1) ngày học suy luận từ tên file là đúng, nhưng ngày học không có giá trị tri
thức riêng, chỉ giữ để định vị buổi; (2) "5A" vs "5A2" chỉ là 2 file cùng loại của cùng một buổi,
không phải 2 ca học khác nhau — sửa lại chú thích sai trong raw snapshot; (3) tiết lộ tên thật của
Bit là **Ngô Nhật Minh** (có thể ghi tắt "Ngô Minh" trong bảng điểm trung tâm) và điểm Day 9: vocab
check (10 từ) thuộc nhóm TOP điểm 10/10, vocab mini test (8 câu) thuộc nhóm TOP điểm 5-8/8. Cập
nhật `raw/bit/2026-09-11-up-english-lop5-drive-snapshot.md` và
`wiki/cong-viec/bit-up-english-tien-do.md`.
