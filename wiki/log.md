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

## [2026-09-12] production | Bộ ôn tập 12 đề (game + Blooket) cho Kiểm Tra Tiến Độ Số 1

Duyên báo gấp: 12/9 Bit có "Kiểm Tra Tiến Độ Số 1" ở Up English, phạm vi toàn bộ Day 1→9 — khối
lượng quá lớn để ôn dàn trải trong 1 tối, cần chiến lược + công cụ ôn tương tác thay vì đọc lại lý
thuyết suông (đúng thế mạnh cách học của Bit: hình ảnh/thực hành, có target/áp lực vừa phải — xem
[[bit-ke-hoach-thi-lop-6-clc]] mục 1).

Dựng game tương tác **[Trạm Kiểm Soát Anh Ngữ](https://claude.ai/code/artifact/89fdcd7d-1d37-4be4-ad81-a7f67b824df2)**
(Artifact, chủ đề trạm vũ trụ khớp sở thích khoa học/vũ trụ của Bit) từ đúng nội dung/đáp án đã
trích trong `raw/bit/2026-09-11-up-english-lop5-drive-snapshot.md` — không tự bịa câu hỏi. Duyên
sau đó yêu cầu chuyển sang **Blooket/Gimkit** để Bit chơi đúng định dạng quen thuộc ở lớp — đã từ
chối 2 lần đề nghị đăng nhập hộ/nhận session của Duyên (vi phạm nguyên tắc không xử lý mật
khẩu/token dù được uỷ quyền trực tiếp), thay vào đó tự tạo file import. Vòng thử-sai với Duyên phát
hiện ra định dạng CSV tự đoán ban đầu sai — Duyên gửi đúng
`Blooket_Spreadsheet_Import_Template.xlsx` gốc, mới lộ ra Blooket cần cột riêng `Correct Answer(s)`
(số thứ tự đáp án đúng) và chỉ nhận **.csv xuất ra từ đúng template đó**, không nhận .xlsx trực
tiếp — bài học quan trọng để dùng lại lần sau.

Theo yêu cầu tiếp theo của Duyên, mở rộng từ 7 đề gốc (Phát Âm ×2, Thì Động Từ ×3, Câu Bị Động ×2 —
tổng 89 câu) thành **12 đề cố định** (không random) bằng cách: (1) soi lại đúng các "Lưu ý"/"Phân
biệt" cô giáo ghi trong phiếu lý thuyết để dựng đề **"Mảng Hay Nhầm"** (7 điểm: động từ trạng thái
không tiếp diễn, gone/been to, hiện tại hoàn thành thường/tiếp diễn, used to/would, stop+to-V/V-ing,
by/with bị động, have/get sth done); (2) tách riêng đề **Trọng âm chuyên sâu**; (3) dựng 3 đề
**Tổng hợp** trộn có kiểm soát cả 3 mảng (dùng kỹ thuật interleave theo code, không random thật) mô
phỏng đúng cấu trúc bài kiểm tra thật. Viết script Python (`make_blooket.py`, trong scratchpad) để
sinh đồng thời cả .xlsx đúng template lẫn .csv xuất ra — tái dùng được cho các Kiểm Tra Tiến Độ sau
nếu chỉnh lại data.

Đã gửi Duyên: 12 file CSV Blooket + link game (đủ 5 trạm). **Bài học rút ra khi đóng gói phiên
(2026-09-21)**: `make_blooket.py` và 12 file CSV/xlsx chỉ nằm trong scratchpad phiên làm việc —
scratchpad đã bị dọn sạch khi phiên kết thúc, script mất hẳn, không snapshot kịp vào `raw/bit/`.
Nội dung câu hỏi/đáp án/giải thích vẫn còn nguyên vẹn (đã trích trong wiki + log này và trong link
game trên claude.ai — 2 nơi đó là bản lưu thật sự), nhưng muốn tạo Kiểm Tra Tiến Độ Số 2+ tương tự
sẽ phải viết lại script từ đầu thay vì tái dùng. Đây là lý do chính khiến việc quy trình hoá thành
skill (đề xuất bên dưới) đáng làm — một skill có thể quy định rõ "luôn snapshot script sinh
đề/data câu hỏi vào raw/ trước khi kết phiên". Chưa biết kết quả bài kiểm tra — cần hỏi Duyên. Cập
nhật `wiki/cong-viec/bit-up-english-tien-do.md` (mục Kiểm Tra Tiến Độ Số 1) và hub `wiki/bit.md`.

**Đề xuất quy trình hoá thành skill**: đúng lúc đóng gói phiên này thì phát hiện `[2026-09-21]`
ngay bên dưới có tình huống gần như y hệt xảy ra với **Bool** (Progress Check Unit 2, thi ngày mai)
— cùng pattern "kiểm tra sắp tới, khối lượng ôn lớn, cần đề cố định + đối chiếu đúng lỗi hay mắc"
nhưng phiên đó chỉ dừng ở dựng trang wiki, chưa lặp lại phần game/Blooket. Xem đề xuất skill
`on-thi-truoc-kiem-tra` (chưa tạo, chờ Duyên xác nhận) ở cuối phần trả lời phiên này.

## [2026-09-14] production | Skill tự động hoá lịch trình & thời gian biểu Bit

Duyên yêu cầu skill lên lịch trình/thời gian biểu tự động cho Bit — cập nhật theo thời điểm, việc
phát sinh, và đặc biệt các mốc thi quan trọng. Quyết định của Duyên: (1) tự chạy hàng tuần tối Chủ
nhật + mỗi khi có cập nhật mới, và tự đặt câu hỏi khi thiếu thông tin; (2) mốc giai đoạn ôn thi
neo theo chặng thi thật thay vì nền tảng/tăng tốc/nước rút chung chung. Dựng 3 phần: (1)
`wiki/cong-viec/bit-roadmap-on-luyen.md` — roadmap 8 chặng thi từ lịch mốc thi đã có ở
`bit-tkb-tuan-chuan.md`, mỗi chặng có mức dồn sức 1-5, nguyên tắc thể thao bất khả xâm phạm; cảnh
báo khoảng trống dữ liệu quan trọng nhất: chưa có ngày thi thật NTT/Cầu Giấy/Giảng Võ 2 (dự đoán
rơi vào giữa/cuối chặng 7-8, khoảng đầu-giữa 2027). (2)
`wiki/cong-viec/bit-thoi-gian-bieu-hien-tai.md` — trang sống, bản đầu tiên cho tuần 14-20/09/2026
(Chặng 1, mức dồn sức 2/5), kèm 3 câu hỏi verify còn treo. (3)
`.claude/skills/bit-lich-trinh/SKILL.md` — skill 6 bước (xác định vị trí → gom việc phát sinh →
verify 3 nguồn → dựng bản cập nhật → ghi log → báo Duyên), có nguyên tắc không tự quyết khi thiếu
thông tin và không bao giờ cắt thể thao. Thiết lập scheduled task chạy skill này mỗi tối Chủ nhật.
Cập nhật `wiki/quy-trinh/bit-quy-trinh-len-lich-va-muc-tieu.md` (ghi nhận tự động hoá + đổi thuật
ngữ giai đoạn → chặng), `wiki/cong-viec/bit-ke-hoach-thi-lop-6-clc.md` (bước tiếp theo), hub
`wiki/bit.md`, `wiki/cong-viec/index.md`.

## [2026-09-14] lint | Đổi thứ tự ưu tiên: DGS lên #1, TOP 1% Nguyễn Siêu thành hệ quả tự nhiên

Duyên báo: sau 2 buổi offline tìm hiểu cách học/giá trị cốt lõi/mô hình DGS Adventure, Duyên và
Bit đã thống nhất đổi ưu tiên — mục tiêu ban đầu "chạy song song TOP 1% Nguyễn Siêu + thi CLC" nay
đổi thành **DGS ưu tiên #1 tuyệt đối, CLC vẫn song song, TOP 1% Nguyễn Siêu là hệ quả tự nhiên**
của việc theo đuổi DGS nghiêm túc (không còn là mục tiêu cần tối ưu riêng). Đây là lần đầu "TOP 1%
Nguyễn Siêu" được nhắc tới trong vault — trước đó mục tiêu chỉ ghi "thi CLC" chung chung, không có
mục tiêu thứ hạng nội bộ trường.

Đã đánh giá lại mức độ cộng hưởng của các hoạt động ôn luyện/thi đấu hiện có với ưu tiên mới, dựa
trên cấu trúc ĐGNL DGS đã biết (Văn TV 30' + Toán TV 40' phạm vi lớp 4 + Anh 90', không cộng điểm
giải thưởng, khuyến cáo không luyện phỏng vấn trước): Văn (Next Nobel) và Up English/Speaking có
cộng hưởng cao nhất (trùng đúng 2 môn yếu sẵn có của Bit); TIMO/ITMC cộng hưởng thấp với DGS nhưng
vẫn có giá trị cho NTT (cơ chế cộng điểm riêng); Robotics/Tin học/Karate/bóng rổ giữ nguyên vì là
chất liệu hồ sơ thật + nguyên tắc Năng khiếu-Đam mê. Kết luận: không cần thêm hoạt động mới, chỉ
tái phân bổ trọng tâm chú ý sang Văn+Anh khi có xung đột giờ, tuyệt đối không ép luyện phỏng vấn
(Bit 10 tuổi, đúng khuyến cáo DGS). Cập nhật `wiki/cong-viec/bit-ke-hoach-thi-lop-6-clc.md` (mục
tiêu), `wiki/cong-viec/bit-roadmap-on-luyen.md` (bảng đánh giá cộng hưởng mới),
`.claude/skills/bit-lich-trinh/SKILL.md` (nguyên tắc ưu tiên DGS khi xung đột giờ),
`wiki/cong-viec/bit-thoi-gian-bieu-hien-tai.md` (dòng ưu tiên + câu hỏi chờ tài nguyên offline).
Đang chờ: Duyên cung cấp tài nguyên/giá trị từ 2 buổi offline DGS để dựng mục tiêu ôn luyện chi
tiết riêng cho DGS (chưa dựng — chỉ mới đổi ưu tiên khung hiện có).

## [2026-09-22] ingest | Giáo trình viết luận thật của cô Cathy — dựng lại lộ trình DGS theo tuần

Duyên yêu cầu tham khảo folder Drive "2.Tuyển Sinh CLC lớp 6/1.DGS" để có định hướng rõ, xác nhận
DGS là "mục tiêu tối thượng, dồn mũi nhọn năng lượng vô hạn" giai đoạn này. Đọc toàn bộ: form PDF
luận chính thức mùa 27-28 (phát hiện 6 câu hỏi thật khác thứ tự/nội dung bản tóm tắt cũ trong
`bit-master-info-truong-clc.md` — đã sửa lại), giáo trình "12-Day Game Plan" của cô Cathy (file
.pptx 22MB, trích toàn văn — 4 giai đoạn Brainstorm→Speak Out→Draft→Polish, chia theo Day 2 đến
Day 12 ứng với 6 câu luận), 2 bài luận mẫu cô Cathy viết sẵn, và ghi chép buổi offline chia sẻ kinh
nghiệm K6/K8 (3 giá trị cốt lõi DGS, tinh thần phỏng vấn không luyện trước). Phát hiện quan trọng:
Bit đã có draft thật (docx + video, 3/9) cho câu "Why DGS" — nhưng chưa rõ tiến độ 5 câu còn lại,
cần Duyên xác nhận. Snapshot toàn bộ vào
`raw/bit/2026-09-22-dgs-luan-12-day-game-plan-drive-snapshot.md`.

Cũng xác nhận: slot "Speaking - Ôn DGS" T2+T6 trong khung cố định thực ra tên là **"Present"**,
nội dung là ôn viết luận cùng cô Cathy (không phải luyện nói chung chung) — sửa lại
`bit-tkb-tuan-chuan.md` mục 1.

Dựng lại hoàn toàn mục "Lộ trình chi tiết DGS" trong `bit-roadmap-on-luyen.md` — từ bảng 9 bước
chung chung sang **lịch theo tuần tính ngược từ hạn nộp (12/10)**, map đúng Day 2-12 của giáo trình
cô Cathy vào 2 tuần thực tế (21-27/9 và 28/9-4/10, tuần sau là tuần tải nặng nhất vì phải dồn 4/6
câu). Thêm mục PET/Scratch backward chain (còn thiếu dữ liệu Scratch, cần Duyên xác nhận hình thức
ôn). Đã dọn 2 file Google Sheet dư (bản Gantt 4-tab và 5-tab) trên Drive theo quyết định của Duyên
bỏ hướng Sheet lớn, chuyển sang wiki + thẻ mục tiêu tuần cho Bit (đang chờ dựng, xem hội thoại).

Việc còn treo quan trọng nhất: xác nhận tiến độ luận thật của Bit (đã viết tới câu nào), xác nhận
hình thức ôn Tin học Quốc tế/Scratch.

## [2026-09-22] lint | Thêm "ôn luyện đà" vào mọi chặng + chiến lược taper cho chặng 7-8

Duyên chỉ ra roadmap đang thiếu điểm ôn luyện đà trước khi vào thẳng kỳ thi (thấy rõ nhất ở chặng
3 có KET/PET nhưng không có đoạn ôn đề, và chặng 5 để trống lịch nghỉ đông có nguy cơ làm Bit
"trùng lại" sau nghỉ). Sửa toàn bộ 8 chặng trong `bit-roadmap-on-luyen.md`:
- Chặng 1: xác nhận lại mức dồn sức 5 (Duyên: viết luận chính là output, không phải bước đệm).
- Chặng 3: thêm 3 "đà" — ôn đề PET/KET trước 14/11, bắt đầu ôn HK1 cho chặng 4, bắt đầu chuẩn bị
  tinh thần phỏng vấn DGS (không kịch bản hoá) — nâng mức dồn sức 3→4.
- Chặng 4: nối lại với đà phỏng vấn đã chạy từ chặng 3.
- Chặng 5: đổi từ "nghỉ trắng" sang "duy trì đều 3 buổi/tuần x 20-30 phút xoay Toán-Văn-Anh", chỉ
  nghỉ trọn đúng tuần Tết.
- Chặng 6: thêm đà ôn Cambridge + CLC tổng thể cho chặng 7, xử lý luôn khoảng trống 14-28/3 giữa 2
  chặng (trước đó không thuộc chặng nào).
- Chặng 7: chia chi tiết theo tuần (bảng mới) với 1 tuần giảm tải có chủ đích giữa chặng, thêm mục
  "cuối tháng 4 sắp xếp cho chặng 8" (tổng kết Check 1-5, xác nhận lịch thi 2027, bắt đầu tách
  nhánh theo trường — thứ tự theo NGÀY THI chứ không theo ưu tiên, vì NTT thi sớm nhất dù ưu tiên
  thấp hơn).
- Chặng 8: viết lại hoàn toàn theo nguyên tắc taper thể thao (tăng dần → taper 2-3 ngày trước mỗi
  kỳ thi thật → nghỉ phục hồi 1 ngày sau mỗi kỳ thi → giữ nguyên giờ ngủ + thể thao xuyên suốt →
  sau mỗi Check chỉ sửa lỗi không làm thêm đề mới) — bảng chi tiết theo tuần cho cả giai đoạn thi
  NTT (17/5) và Cầu Giấy/Thanh Xuân/Giảng Võ 2 (đầu-giữa 6), kết thúc bằng 1 giai đoạn "xả hơi hẳn"
  sau khi hoàn tất tất cả các kỳ thi — quan trọng về tâm lý cho 1 trẻ 10 tuổi.

Duyên yêu cầu tổng kết lại session để mang sang session khác — đã trả lời trực tiếp trong hội thoại
(không tạo file riêng, vì toàn bộ nội dung đã sống trong wiki, tổng kết chỉ là điểm lại).

## [2026-09-22] lint | Tách rõ 2 mốc PET (11 vs 5) + đề xuất mốc Check Progress CLC

Duyên xác nhận: mốc 14/11/2026 (chứng chỉ PET chính quy, Cambridge English Qualifications) và mốc
10-18/05/2027 (Checkpoint theo lịch trường Cambridge, khối 5) là **2 việc khác nhau, cả 2 đều thật**
— trước đó `bit-tkb-tuan-chuan.md` ghi hàm ý mốc tháng 5 "có thể chỉ là luyện tập nội bộ", nay đã
sửa lại rõ ràng. Cập nhật `bit-tkb-tuan-chuan.md` mục 2 (ghi chú) + mục 3 (đánh dấu đã xác nhận),
`bit-roadmap-on-luyen.md` mục "Đánh giá PET" (đính chính).

Theo yêu cầu Duyên, đề xuất thêm 8 mốc "Check Progress" Toán-Văn-Anh riêng cho CLC (ngoài lịch thi
chính thức của trường) — dùng ngân hàng đề CLC thật đã có ở `bit-diem-chuan-3-nam-va-de-thi.md`,
tần suất tăng dần khi gần thi thật, tránh 2 chặng đã quá tải (chặng 2 DGS luận, chặng 4 dồn dập).
Thêm mục mới trong `bit-roadmap-on-luyen.md`, liên kết với `bit-ket-qua-kiem-tra.md` để ghi điểm
theo dõi đường cong tiến bộ. Đây là đề xuất ban đầu, chưa đưa vào bảng mốc chính thức — chờ Duyên
duyệt tần suất trước khi đưa vào lịch tuần.

## [2026-09-14] ingest | Sheet COMMON TGB_Bit + Master Kì Thi mới — sửa khung cố định, làm rõ 3 câu hỏi của Duyên

Duyên vừa cập nhật lại sheet "TKB BIT_2026" trên Drive (dựng mới 2 sheet "COMMON TGB_Bit" và
"1.Master Kì Thi" làm bản chuẩn, thay cho việc log tay từng tuần như trước) và hỏi 3 việc: (1)
Robotics/Tin học nên "show up" thế nào trong hồ sơ DGS; (2) đang cân nhắc bỏ ôn luyện TIMO, chỉ thi
phong trào vì trùng giai đoạn dồn sức DGS; (3) đính chính Toán Bà Giáo + MathSpace là ôn Toán thi
CLC, không phải nền tảng chung. Snapshot toàn bộ vào
`raw/bit/2026-09-14-tkb-bit-2026-common-va-dgs-timeline-drive-snapshot.md`, gồm cả 6 câu hỏi luận
DGS chính thức + mô tả chi tiết cấu trúc Vòng 2/Vòng 3 (trước đây chỉ ghi "không có đề mẫu công
khai" — nay đã có mô tả cụ thể qua chia sẻ phụ huynh).

Cập nhật: `wiki/cong-viec/bit-tkb-tuan-chuan.md` mục 1 (khung cố định — sửa nhiều điểm khác bản
suy luận cũ: Karate chỉ T4+T7 không phải T2/T4/T6, Bóng rổ chỉ T3, Toán Bà Giáo 2 đổi T6, MathSpace
dồn 1 block T5) và mục 3 (2/4 câu hỏi cũ đã trả lời, thêm câu hỏi mới về mốc "Cầu Giấy 5/6" khả
nghi là ngày thi thật — nếu đúng sẽ lấp khoảng trống dữ liệu lớn nhất của roadmap);
`wiki/san-pham/bit-master-info-truong-clc.md` mục 1 (thêm 6 câu luận + cấu trúc đề chi tiết);
`wiki/cong-viec/bit-roadmap-on-luyen.md` (sửa hàng Toán Bà Giáo/MathSpace thành "ôn CLC", quyết
định TIMO chuyển phong trào vì trùng lịch ôn luận DGS theo đúng kế hoạch gốc của Duyên, thêm mục
hướng dẫn cụ thể biến Robotics/Tin học thành chất liệu luận qua slot "Chia sẻ" có sẵn);
`wiki/cong-viec/bit-thoi-gian-bieu-hien-tai.md` (khung tuần đúng theo COMMON, đặt mục tiêu tuần đầu
tiên). Việc còn treo quan trọng nhất: xác nhận mốc "Cầu Giấy 5/6" có phải ngày thi thật không.

## [2026-09-15] lint | Thứ tự ưu tiên đầy đủ giữa các trường + trường thứ 6 (THCS Thanh Xuân) + lộ trình DGS chi tiết

Duyên làm rõ triết lý đánh giá DGS (quốc tế, đánh giá qua tự nhận thức bản thân + khả năng đóng
góp cộng đồng, bằng tiếng Anh xuyên suốt) và chốt **thứ tự ưu tiên rõ ràng giữa các trường** thay
vì "CLC song song" chung chung: 1) DGS (mục tiêu học bổng 80%) → 2) Cầu Giấy (gần nhà, đi bộ được,
cơ sở vật chất tốt) → 3) "Thanh Xuân" (mô hình tương ứng Cầu Giấy) → 4) Nguyễn Tất Thành (chuyên
nhẹ nhàng) → 5) Giảng Võ 2 (mới, cởi mở, nhiều CLB). Amsterdam không còn trong danh sách — chưa rõ
loại hẳn hay tạm gác, cần xác nhận. Duyên cũng cho biết các trường CLC công lập thi cụm gần nhau
(cuối 5~tháng 6), kiến thức nền/cách ôn gần giống nhau tới sát ngày thi.

"Thanh Xuân" là **trường thứ 6, chưa từng có trong vault** — suy đoán dựa trên hộ khẩu gia đình
(quận Thanh Xuân) là **Trường THCS Thanh Xuân**, đã giao 1 agent nền xác minh qua web search: đúng
là trường CLC cấp quận, 203 Nguyễn Huy Tưởng. Có đầy đủ điều kiện dự thi (học bạ ≥9đ/môn x3 môn x5
năm), cấu trúc đề (Toán/Văn/Anh, đầu tháng 6), điểm chuẩn 3 năm (53,75→51,40→57, xu hướng TĂNG
ngược với NTT), đề thi tham khảo (mathexpress.vn có kho đề 2019-2026). Một số điểm chưa xác nhận
được: học phí chính xác (3 nguồn mâu thuẫn), chính sách cộng điểm giải thưởng, ngày thi 2025 chính
xác (3/6 hay 4/6). **Vẫn cần Duyên xác nhận trực tiếp đây đúng là trường Duyên nhắc tới** trước khi
coi là chính thức — mới chỉ là suy luận có cơ sở mạnh, chưa nghe Duyên xác nhận tên.

Việc "ngày thi CLC công lập cụm cuối 5~tháng 6" — kiểm tra lại dữ liệu đã có trong vault thì **đã
từng biết nhưng chưa liên kết**: NTT thi 17/5 (2026), Cầu Giấy thi 5/6 (2026, khớp đúng ghi chú
trong sheet kế hoạch mới nhất của Duyên), Thanh Xuân thi đầu 6 (2025). Khoảng trống dữ liệu lớn
nhất coi như đã được thu hẹp đáng kể — chỉ còn thiếu ngày thi CHÍNH THỨC 2027 (sẽ công bố khoảng
4-5/2027) và toàn bộ dữ liệu Giảng Võ 2 (trường mới, không có lịch sử).

Dựng "Lộ trình chi tiết DGS (nay → hết T12/2026)" — 9 bước cụ thể từ thu thập chất liệu luận, viết
nháp, nộp chính thức, ôn format ĐGNL, thi, chờ kết quả, đến chuẩn bị phỏng vấn (không luyện kịch
bản, đúng khuyến cáo trường) — theo đúng yêu cầu Duyên "cần lộ trình rõ ràng từng step matching
giai đoạn thi".

Cập nhật: `wiki/cong-viec/bit-ke-hoach-thi-lop-6-clc.md` (thứ tự ưu tiên + triết lý DGS + cảnh báo
Ams), `wiki/san-pham/bit-master-info-truong-clc.md` (đổi tên trang từ "5 trường" → chung; thêm mục
6 Thanh Xuân đầy đủ; gắn nhãn ưu tiên vào mỗi trường; bảng nhìn nhanh mở rộng 6 cột), `wiki/san-pham/bit-so-sanh-truong-clc.md`
(ghi chú trỏ sang master-info làm bản mới nhất), `wiki/cong-viec/bit-roadmap-on-luyen.md` (thứ tự
ưu tiên, chặng 7-8 cập nhật mốc thi cụ thể + nguyên tắc tách nhánh theo ưu tiên, lộ trình DGS chi
tiết, thu hẹp mục khoảng trống dữ liệu), 2 `index.md` liên quan. Việc còn treo: xác nhận tên trường
Thanh Xuân, xác nhận Ams loại hay giữ, theo dõi thông báo tuyển sinh 2027 của 4 trường CLC công lập
khoảng 4-5/2027.

## [2026-09-15] production | Master Schedule ổn định + Google Sheet song song trên Drive

Theo yêu cầu Duyên: dựng "Master Schedule" — bản tổng hợp ổn định (khác trang sống
`bit-thoi-gian-bieu-hien-tai.md` đổi hàng tuần), chỉ cập nhật khi có thay đổi chiến lược hoặc mốc
mới. Dựng `production/bit-master-schedule.md` (4 phần: khung cố định tuần, toàn bộ mốc milestone
theo thời gian, thứ tự ưu tiên trường, nguyên tắc cố định) — gộp từ `bit-tkb-tuan-chuan.md`,
`bit-roadmap-on-luyen.md`, `bit-master-info-truong-clc.md`.

Đồng thời tạo file Google Sheet song song trên Drive (folder "Bit"):
[Bit - Master Schedule](https://docs.google.com/spreadsheets/d/1t5tWUC8j7j8cEy5NEBs1KoYMAgoi9FN-4ZNtiQ0weUg/edit)
— 4 tab tương ứng. Phát hiện kỹ thuật đáng chú ý khi upload qua Drive connector (dùng openpyxl dựng
.xlsx rồi upload để convert sang Google Sheet): sheet lớn (~32 dòng) có nhiều kiểu ô khác nhau
(banding màu nền xen kẽ + tô màu điều kiện theo dòng) bị convert lỗi **thầm lặng** — ra Google Sheet
rỗng, không báo lỗi, không log rõ nguyên nhân. Đã cô lập nguyên nhân qua nhiều lần test (nội dung
đơn thuần luôn ổn; thêm style đồng nhất vẫn ổn ở sheet nhỏ; cùng nội dung 32 dòng + style đa dạng
mới lỗi, độc lập với tên sheet/thứ tự sheet). Khắc phục bằng cách dùng style đồng nhất (bỏ banding
và tô màu điều kiện, giữ chỉ font/border/header) cho mọi sheet — quy tắc này đã ghi lại trong mục
"Cách cập nhật" của `bit-master-schedule.md` để lần sau không lặp lại lỗi. Xoá 5 file test tạo ra
trong quá trình debug trên Drive. Cập nhật hub `wiki/bit.md` (mục Production mới).

## [2026-09-15] lint | Xác nhận tên Thanh Xuân + quyết định giữ Ams "tạm gác" có nhắc định kỳ

Duyên xác nhận 2 việc còn treo: (1) tên trường "Thanh Xuân" đúng là **THCS Thanh Xuân** — bỏ hết
các câu "cần xác nhận" liên quan trong `bit-master-info-truong-clc.md`, `bit-ke-hoach-thi-lop-6-clc.md`,
`bit-roadmap-on-luyen.md`. (2) Amsterdam **không loại hẳn** — tạm gác vì chưa có thông tin thi
chính thức, nhưng đây là lựa chọn **Bit rất thích**; Duyên muốn được nhắc lại định kỳ và sẽ khôi
phục lịch nếu có tín hiệu mở lại. Thêm cơ chế nhắc vào `.claude/skills/bit-lich-trinh/SKILL.md`:
vào lần chạy đầu tiên mỗi tháng, tự thêm câu hỏi về tình trạng Ams vào mục câu hỏi của
`bit-thoi-gian-bieu-hien-tai.md` — không cần tác vụ định kỳ riêng, tận dụng scheduled task hàng
tuần đã có.

## [2026-09-15] lint | Đính chính ITMC, đánh giá PET, làm rõ mốc thi Thanh Xuân trong roadmap

Duyên chỉ ra 3 việc: (1) ITMC (giữa 12) thực ra rơi đúng vào chặng 4 (dồn dập nhất năm, cùng lúc
phỏng vấn DGS + TIMO QG) — đánh giá trước đó ("không trùng lịch DGS") sai, đã sửa: ITMC chuyển
sang "phong trào" giống TIMO, không luyện đề riêng, ưu tiên tuyệt đối cho phỏng vấn DGS nếu trùng
ngày. (2) Yêu cầu đánh giá chứng chỉ PET trong lộ trình ra trường/vào cấp 2 CLC — kết luận: PET
không cộng điểm trực tiếp cho bất kỳ trường mục tiêu nào (chỉ NTT cộng TOEFL, không phải PET/KET),
nhưng là đánh giá bắt buộc trong chương trình Cambridge của Nguyễn Siêu (nuôi TOP 1% tự nhiên) +
nền tảng cho phần Anh nặng nhất của ĐGNL DGS + bước đệm dài hạn cho FCE/IELTS/TOEFL sau này — kết
luận: không cần "phong trào hoá" như TIMO/ITMC vì không phải hoạt động đăng ký rời rạc, chỉ ưu
tiên DGS nếu có xung đột buổi tối cụ thể. (3) Mốc thi Thanh Xuân thực ra đã có trong roadmap
(chặng 8) nhưng chìm trong đoạn văn, không nổi bật như Cầu Giấy — tách thành danh sách rõ ràng có
cả NTT (17/5)/Cầu Giấy (5/6)/Thanh Xuân (đầu 6)/Giảng Võ 2 (chưa có), và làm rõ thứ tự tách nhánh
luyện đề nên theo cả ưu tiên lẫn thời điểm thi (NTT thi sớm nhất nên cần chuẩn bị riêng sớm nhất
dù không phải ưu tiên cao nhất). Cập nhật `wiki/cong-viec/bit-roadmap-on-luyen.md` (bảng cộng
hưởng, chặng 4, chặng 8, mục đánh giá PET mới).

## [2026-09-15] lint | Phát hiện Giảng Võ 2 lệch nhịp thi (tháng 7, không phải cuối 5~đầu 6)

Duyên đề nghị tạm đặt lịch Thanh Xuân + Giảng Võ 2 đồng loạt "cuối tháng 5, đầu tháng 6" cho tiện,
hoặc để tớ tự tra cứu. Kiểm tra lại dữ liệu đã có trong vault thì phát hiện: Thanh Xuân đã đúng
nhịp này rồi (không cần sửa), nhưng **Giảng Võ 2 thực ra đã có dữ liệu từ trước** (mùa CLC đầu tiên
2026, ghi trong `bit-master-info-truong-clc.md` mục 3) cho thấy lịch chạy **tháng 7** — đăng ký
01-06/07, trúng tuyển 12/07 — muộn hơn 3 trường kia khoảng 1 tháng, không phải "chưa có dữ liệu"
như roadmap ghi trước đó. Quyết định không áp đặt "cuối 5~đầu 6" đè lên dữ liệu thật đã biết — thay
vào đó giao 1 agent nền xác minh liệu nhịp tháng 7 này là đặc thù lứa CLC đầu tiên (công nhận CLC
giữa năm 30/6/2026 nên chạy gấp/trễ) hay sẽ lặp lại cho mùa 2027 (năm Bit thi). Cập nhật
`wiki/cong-viec/bit-roadmap-on-luyen.md` chặng 8 (tách riêng cảnh báo Giảng Võ 2, đặt giả thuyết
"chặng 9 riêng sau chặng 8" chờ xác minh) và `wiki/san-pham/bit-master-info-truong-clc.md` bảng
nhìn nhanh. Đang chờ kết quả agent nền.

## [2026-09-15] ingest | Xác minh xong: Giảng Võ 2 tháng 7 là yếu tố 1 lần, ước tính 2027 quay về cùng khung với các trường khác

Agent nền trả kết quả: Sở GD&ĐT Hà Nội quy định 1 **khung thời gian chung** cho khối trường CLC
toàn thành phố hàng năm (năm 2026: khung 31/5-12/7, theo Công văn 1161/SGDĐT-QLT 25/3/2026) — từng
trường tự chọn ngày cụ thể trong khung đó. Cầu Giấy/Thanh Xuân chọn đầu khung (đầu-giữa 6); Giảng
Võ 2 buộc dồn lịch vào cuối khung (đăng ký 1-6/7, kết quả 12/7) vì **quyết định công nhận CLC chỉ
ban hành 30/6/2026** — ngay trước đợt tuyển, không phải trường tự chọn lịch riêng. Vì tư cách CLC
đã ổn định (không cần công nhận lại mỗi năm), kết luận: lập kế hoạch chính theo **"cùng khung với
các trường CLC khác, cuối tháng 5~đầu/giữa tháng 6/2027"**, gắn cờ theo dõi công văn hướng dẫn
tuyển sinh của Sở (dự kiến ban hành ~tháng 3/2027) để xác nhận cuối cùng. Cập nhật
`wiki/san-pham/bit-master-info-truong-clc.md` (mục 3 Giảng Võ 2 + bảng nhìn nhanh) và
`wiki/cong-viec/bit-roadmap-on-luyen.md` (chặng 8 gộp cả 4 trường vào cùng khung, bỏ giả thuyết
"chặng 9 riêng", cập nhật mục khoảng trống dữ liệu — giờ chỉ còn chờ công văn Sở ~3/2027).

## [2026-09-21] ingest | Khởi tạo chủ đề Bool + ôn thi Progress Check Unit 2 English (thi 22/9)

Duyên giới thiệu phiên làm việc mới cho **Bool** (con gái, 7 tuổi, tên thật Nhật Linh, lớp 2CI3
trường Tiểu học Nguyễn Siêu) — chủ đề hoàn toàn mới trong vault, chưa có nguồn nào trước đây. Duyên
yêu cầu ingest gấp: ngày mai (22/9/2026) Bool có bài Progress Check Unit 2 môn English, cần gom
toàn bộ nội dung chương trình học liên quan từ 2 nguồn: (1) folder "Bool" trên Drive, và (2) sách
giáo trình Cambridge Global English Stage 2 (Learner's Book + Workbook) nằm trong folder dùng chung
"Bit/Cambridge/Level 2".

Quyết định tổ chức: dùng đúng mô hình "chủ đề gom nhóm" đã áp dụng cho Bit (tiền tố `bool-`, hub
`wiki/bool.md`, `raw/bool/`) — chưa đủ lớn để thành sub-brain riêng.

Đã đọc 21 ảnh worksheet Bool làm từ 20/8 → 20/9/2026 (Drive folder Bool/2CI3/English/Unit 1 + 2) —
tải từng ảnh qua `download_file_content` (base64) + giải mã bằng script Python cục bộ (base64 →
jpg) vì `read_file_content` trả về rỗng với ảnh chụp tay. Đọc thêm toàn văn Unit 2 "Good neighbours"
(trang 25-37) trong Workbook Cambridge Stage 2 (bản SAMPLE) — riêng Learner's Book (240MB) không
trích xuất được, để trống. Snapshot cả 2 nguồn vào `raw/bool/` (2 file mới).

Phát hiện quan trọng nhất: đã có sẵn **bài Progression Check Unit 1 thật Bool từng làm** (27/8/2026,
đạt 24/25 điểm) trong đúng bộ ảnh — dùng làm khuôn mẫu dự đoán format đề Unit 2 ngày mai (5 phần:
ghép tranh-từ, trắc nghiệm 10 câu, chọn từ điền tranh, there is/are, viết câu trả lời). Đối chiếu 21
worksheet với 6 mục nhỏ của Unit 2 Cambridge: khớp đủ 4/6 mục (2.1, 2.2, 2.4, 2.5 — nghề nghiệp,
giới từ vị trí), còn thiếu worksheet cho 2.3 (địa chỉ nhà) và 2.6 (thơ "A lot of kids") — chưa rõ có
nằm trong phạm vi thi hay không, cần hỏi thêm cô/Bool. Lỗi ngữ pháp lặp lại rõ nhất qua các worksheet:
chia động từ -s/-es ngôi thứ 3 số ít thì hiện tại đơn, và (mới nhất, sát ngày thi nhất) nhầm lẫn
chủ ngữ He/She khi chuyển câu tả nghề nghiệp.

Dựng 2 trang wiki mới: `wiki/khai-niem/bool-tu-vung-ngu-phap-unit2-tieng-anh.md` (từ vựng nghề
nghiệp/giới từ + ngữ pháp, có mục lỗi hay mắc) và `wiki/cong-viec/bool-on-thi-progress-check-unit2-tieng-anh.md`
(trang công việc chính — format đề dự đoán, phạm vi ôn, trọng tâm ôn tối nay xếp theo ưu tiên, việc
còn treo). Dựng hub `wiki/bool.md`, cập nhật `wiki/index.md` (thêm hub Bool),
`wiki/khai-niem/index.md`, `wiki/cong-viec/index.md`.

## [2026-09-21] production | Game ôn thi "Nữ Hoàng Unit 2" cho Bool + tạo skill `on-thi-truoc-kiem-tra`

Duyên quyết định tạm bỏ qua 2 mục Unit 2 chưa có worksheet (2.3 địa chỉ nhà, 2.6 thơ "A lot of
kids") và yêu cầu dựng đề ôn tập Progress Check dạng "game chinh phục hấp dẫn", thiết kế theo đúng
cá tính Bool: cá tính, lạnh lùng kiểu "chị đại" nhưng vẫn mộng mơ, mê màu hồng và tím.

Dựng Artifact **[Nữ Hoàng Unit 2](https://claude.ai/artifact/Dw51xe3UaPkKG84YBfnkkd)** — game trình
duyệt không cần đăng nhập, giao diện tím than + hồng neon + tím lilac phát sáng kiểu đá quý
(Baloo 2 + Be Vietnam Pro, single dark theme). Cơ chế "bản đồ chinh phục" 5 cổng nối tiếp mở khoá
dần (Ruby Nghề Nghiệp, Thạch Anh Vị Trí, Hồng Ngọc Sở Hữu, **Kim Cương Chia Động Từ** đánh dấu
"Boss", Vương Miện Tổng Lực), 35 câu cố định không random, mỗi câu trả lời xong hiện lý do đúng/sai
bằng tiếng Việt, mỗi cổng có khung "Xem lại kiến thức" xổ xuống, sao đánh giá 1-3 theo độ chính xác
lần đầu, tiến độ lưu localStorage. Gần như toàn bộ câu hỏi lấy trực tiếp từ câu/đáp án thật trong 21
worksheet đã ingest (xem `raw/bool/2026-09-21-unit2-english-worksheets-drive-snapshot.md`) — chỉ
việc chuyển từ dạng điền-từ sang trắc nghiệm 4 đáp án (tự soạn thêm 3 đáp án nhiễu/mồi cho mỗi câu,
không phải tự bịa nội dung kiến thức). Cổng "Boss" (Kim Cương Chia Động Từ) dựng riêng từ đúng 2 lỗi
Bool lặp lại nhiều lần nhất qua các worksheet: chia động từ -s/-es ngôi 3 số ít, và bẫy đổi nhầm
He/She theo chủ ngữ đề cho.

Sau khi build xong mới phát hiện có skill `on-thi-truoc-kiem-tra` (đã được tạo sẵn trong
`.claude/skills/`, không rõ tạo từ phiên nào — có thể do phiên trước dựng game tương tự cho Bit
[Kiểm Tra Tiến Độ Số 1, 12/9/2026] rồi đóng gói lại). Đối chiếu lại theo skill, bổ sung 1 phần còn
thiếu: **báo cáo tổng hợp câu sai để ôn đúng chỗ hổng** — thêm mục "Ôn lại câu này trước khi thi" ở
màn hình kết quả mỗi cổng (chỉ hiện câu sai lần làm gần nhất) và mục tổng hợp toàn bộ câu sai của cả
5 cổng ở màn hình vương miện cuối cùng. Republish (version 2, cùng URL). Không dựng bộ Blooket/Gimkit
song song lần này vì Duyên không yêu cầu (khác với lần Bit).

Cập nhật `wiki/cong-viec/bool-on-thi-progress-check-unit2-tieng-anh.md` (thêm mục "Bộ ôn tập dạng
game", đánh dấu quyết định bỏ qua 2.3/2.6), hub `wiki/bool.md`, `wiki/cong-viec/index.md`. Việc còn
treo: chưa biết Bool chơi thử thế nào / điểm số ra sao — cần hỏi Duyên sau khi Bool chơi để biết
game có hiệu quả không và còn hổng ở đâu.

## [2026-09-21] production | Tạo skill dùng chung `on-thi-truoc-kiem-tra`

Khi đóng gói lại phiên làm bộ ôn tập Kiểm Tra Tiến Độ Số 1 của Bit (12/9, xem mục
`[2026-09-12] production` ở trên — bị bỏ sót, ghi bù hôm nay), phát hiện đúng ngày hôm nay một
phiên khác xử lý tình huống gần như y hệt cho Bool (Progress Check Unit 2) nhưng không có quy
trình để theo nên chỉ dừng ở dựng trang wiki, không lặp lại được phần game/Blooket. Duyên xác nhận
tạo skill dùng chung cho mọi chủ đề gom nhóm (không gắn riêng Bit hay Bool).

Dựng `.claude/skills/on-thi-truoc-kiem-tra/SKILL.md` — 8 bước (xác định phạm vi → đọc nguồn thô,
không bịa đáp án → soi lưu ý của giáo viên thành đề "Mảng Hay Nhầm" → chia đề cố định không random
→ dựng game Artifact → nếu dùng Blooket/Gimkit thì không đăng nhập hộ + xin đúng template thật +
test 1 file trước → **bắt buộc snapshot script/ngân hàng câu hỏi vào raw/ trước khi kết phiên** →
cập nhật wiki + báo Duyên), đúc kết trực tiếp từ bài học mất trắng `make_blooket.py` của Bit (script
chỉ nằm trong scratchpad, mất khi phiên kết thúc). Không gắn vào hub Bit/Bool vì là skill dùng
chung, không thuộc riêng chủ đề nào.

## [2026-09-21] ingest | Up English Day 10 + Day 11 (Bit) — ôn tập tổng hợp dạng đề thi thật

Duyên báo đã đẩy thêm tài liệu Up English lên Drive (ban đầu nói "buổi 10", sau xác nhận lại là
Day 10 đầy đủ + phiếu BTVN Day 11 chưa có đáp án). Folder Drive "UP English_Lớp 5" chưa có gì mới
tại thời điểm hỏi đầu tiên; kiểm tra lại sau khi Duyên xác nhận thì thấy 3 file mới: Day 10 Phiếu
BTVN + đáp án chi tiết, và Day 11 5A Phiếu BTVN (19-9) — chỉ có đề. Đọc toàn văn cả 3 file qua Drive
connector, snapshot vào `raw/bit/2026-09-21-up-english-lop5-day10-day11-drive-snapshot.md`.

Khác với Day 1-9 (mỗi buổi một chủ đề lý thuyết riêng: phonetics, thì động từ, câu bị động), Day 10
và Day 11 đều là **Practice Test đầy đủ 4 phần mô phỏng đề thi thật** (Listening/Phonetics +
Vocab-Grammar + Reading + Writing) — ôn tổng hợp, mở rộng thêm nhiều cấu trúc viết lại câu (sentence
transformation) chưa từng có trong tổng hợp lý thuyết trước đây. Dựng mục 4 mới "Cấu trúc viết lại
câu thường gặp" trong `wiki/khai-niem/bit-ngu-phap-ngu-am-tieng-anh.md` (bảng 12 cấu trúc + phần ôn
lại biến thể lạ của ngữ pháp cũ). Cập nhật bảng tiến độ trong `wiki/cong-viec/bit-up-english-tien-do.md`
lên 11/? buổi, thêm dòng riêng cho Kiểm Tra Tiến Độ Số 1 (12/9, không phải buổi Day chính khoá).

Việc còn treo: ngày học chính xác của Day 10 (tên file không ghi ngày, có khoảng trống ~4 tuần từ
Day 9 chưa giải thích hết); đáp án Day 11 khi Duyên có; xác nhận chủ đề Day 12 có đúng là "giới từ"
như gợi ý trong homework Day 11 không. Cập nhật hub `wiki/bit.md`, `wiki/cong-viec/index.md`,
`wiki/khai-niem/index.md`.

## [2026-09-21] lint | Đính chính trạng thái Day 11 + AI tự giải đáp án phiếu Day 11

Duyên đính chính: Bit **mới học đến Day 10** — phiếu Day 11 trung tâm gửi trước để làm quen nội
dung cho buổi tiếp theo, chưa phải bài đã học chính thức. Vì vậy không cần chờ đáp án chính thức
Day 11/12 từ trung tâm nữa. Sửa `wiki/cong-viec/bit-up-english-tien-do.md`: đổi trạng thái về
"đã học 10/? buổi", sửa dòng Day 11 trong bảng thành "chưa học — phiếu làm quen trước", bỏ 2 mục
"việc còn thiếu" không còn liên quan (đáp án Day 11, chủ đề Day 12).

Duyên yêu cầu AI tự nghiên cứu đáp án cho phiếu Day 11 (vì chưa có đáp án chính thức) để Bit có cái
đối chiếu tạm. Tự giải toàn bộ 4 phần (Phonetics, Reading, Grammar-Vocabulary, Writing) dựa trên quy
tắc ngữ pháp/collocation chuẩn — thêm mục "Đáp án tự giải phiếu Day 11 (AI research — chưa qua giáo
viên xác nhận)" vào `wiki/cong-viec/bit-up-english-tien-do.md`, có ghi rõ mức độ tin cậy khác nhau
theo từng phần: phần trắc nghiệm/ngữ pháp tin cậy cao (có quy tắc rõ ràng); 2 câu ngữ âm mục 1.2 chỉ
là suy đoán hợp lý vì bản trích PDF mất định dạng gạch chân nên không biết chính xác phần nào của
từ được hỏi; phần viết câu tự do (IV.4.2) chỉ đưa câu mẫu, chấp nhận biến thể khác nếu đúng ngữ
pháp. Không đưa đáp án tự giải này vào file raw snapshot (raw/ chỉ chứa đúng nguồn thô từ Drive,
không chứa nội dung AI tự suy luận) — giữ trong wiki đúng theo phân vai "wiki là kiến thức do AI
tổng hợp".

## [2026-09-21] production | Mở rộng game "Trạm Kiểm Soát Anh Ngữ" cho buổi 9-10, đúng quy trình skill on-thi-truoc-kiem-tra

Duyên yêu cầu tạo đề ôn tập nội dung buổi 9 + buổi 10, tách riêng theo mảng kỹ năng (từ vựng, ngữ
pháp...), mỗi mảng đi từ Dễ → Khó, cuối cùng có đề Tổng Hợp. Chạy skill `on-thi-truoc-kiem-tra`.

Phát hiện quan trọng khi đọc lại trạng thái vault trước khi bắt tay làm: `wiki/cong-viec/bit-up-english-tien-do.md`
và `wiki/bit.md` đã có sẵn nội dung mới hơn những gì phiên này biết — bao gồm: (1) file
`raw/bit/2026-09-12-up-english-ngan-hang-cau-hoi-kttd1.js` đã tồn tại, chứa bản khôi phục đầy đủ
SUBJECTS (12 đề, 104 câu) của game Kiểm Tra Tiến Độ Số 1 lấy ngược lại từ chính Artifact đã publish
— khắc phục đúng lỗ hổng "mất script trong scratchpad" ghi ở mục `[2026-09-12] production`; (2) hub
`wiki/bit.md` đã ghi nhận quy ước mới: 1 Google Doc "Game Ôn Tập - Bit" trên Drive (folder gốc
"Bit", id doc `1pgoqHHXa3stvXmGwzGdfx8aiuRYMZ99ffTJzc9QTR24`) gom link mọi game ôn tập, là **ngoại
lệ duy nhất** AI được ghi lên Drive (mọi chỗ khác trên Drive chỉ đọc). Không rõ hai việc này được
làm ở phiên nào — có thể một phiên/tác vụ khác đã chạy song song. Đã xác minh cả hai đều là thật
(đọc trực tiếp file/Doc), không phải ảo giác, nên giữ nguyên và tiếp tục xây dựng trên nền đó thay
vì làm lại từ đầu.

Theo đúng hướng dẫn tái sử dụng đã ghi sẵn trong file `.js` khôi phục ("mở rộng thêm subject/đề mới
vào SUBJECTS rồi republish CÙNG URL"): đọc lại toàn bộ Artifact "Trạm Kiểm Soát Anh Ngữ" đang publish
(762 dòng), mở rộng thêm — không tạo game mới — 4 subject hoàn toàn mới (Trạm Từ Vựng, Trạm Ngữ Pháp
Nâng Cao, Trạm Đọc Hiểu, Trạm Viết — đều cho Day 10, mỗi trạm 2-3 đề đi từ Dễ → Khó) + 2 đề mới chèn
vào 2 subject cũ (Trạm Phát Âm thêm Đề 4, Trạm Tổng Hợp thêm Đề 4). Game hiện có 9 trạm, 26 đề,
~216 câu. Mọi câu lấy nguyên từ đề Day 10 thật (đã có đáp án chính thức từ cô, xem
`raw/bit/2026-09-21-up-english-lop5-day10-day11-drive-snapshot.md`) đều ghi rõ "đề Day 10 thật" +
số câu gốc trong phần giải thích; câu tự soạn thêm cho mức Dễ/Trung bình (khởi động trước khi vào
câu khó thật) dùng kiến thức ngữ pháp chuẩn, rủi ro sai thấp, có ghi rõ "tự soạn" trong `ref`. Nội
dung buổi 9 (ôn Day 1-8) không cần thêm gì vì đã có sẵn đủ trong 12 đề cũ.

Republish thành công **cùng 1 Artifact** — URL mới theo định dạng rút gọn:
https://claude.ai/artifact/J3JnJHT7Y5ETr1MvY4JFxD (thay cho URL `.../code/artifact/...` cũ, cùng
1 game, Bit không cần đổi bookmark nếu đã lưu link ngắn). localStorage key giữ nguyên
(`bit_up_english_mission_v2`) nên điểm 12 đề cũ của Bit không bị mất.

Snapshot khối SUBJECTS mới thêm (không phải toàn bộ, chỉ phần bổ sung) vào
`raw/bit/2026-09-21-up-english-ngan-hang-cau-hoi-day10-bosung.js` — đúng bước 7 bắt buộc của skill,
kèm ghi chú cách ráp lại với file gốc `...kttd1.js` nếu cần dựng lại từ đầu.

Không sửa được Google Doc "Game Ôn Tập - Bit" trên Drive để cập nhật dòng ghi chú (vẫn đang ghi "Day
1 đến 9") — bộ công cụ Drive connector hiện có (`update_file`) chỉ đổi được tên file/thư mục cha,
không có API ghi nội dung Google Doc. Báo Duyên tự sửa dòng đó (đổi thành "Day 1 đến 10", cập nhật
link mới, thêm mô tả 9 trạm) hoặc nhờ tạo lại doc nếu cần.

Cập nhật `wiki/cong-viec/bit-up-english-tien-do.md` (mục mới "Bộ ôn tập buổi 9-10", link game mới),
hub `wiki/bit.md`. Việc còn treo: Bit chơi thử 9 trạm mới thế nào, trạm/đề nào còn yếu.

## [2026-09-21] lint | Duyên yêu cầu tách riêng game Day 10-11 — revert game cũ, dựng game mới, rút bài học tối ưu token

Ngay sau khi hoàn tất mục trên, Duyên phản hồi: việc mở rộng game cũ "chạy lâu" bất thường so với
"kiến thức 2 bài" — hỏi lý do. Giải thích: phần lớn thời gian không phải để hiểu nội dung Day 9-10,
mà để (1) đọc lại toàn bộ 762 dòng artifact cũ trước khi sửa, (2) soạn ~112 câu hỏi mới có kiểm
chứng theo đúng cấu trúc Dễ→Khó × từng kỹ năng Duyên yêu cầu, (3) ghi lại đúng quy tắc lưu bền của
vault. Duyên sau đó đề nghị: **tách hẳn game Day 10-11 ra khỏi game cũ**, không edit link cũ nữa,
chỉ giữ 1-2 đề mix nhẹ với Day 9 trong game mới (thay vì mở rộng game cũ). Hỏi thêm liệu gợi ý này
có tối ưu kế thừa/ít ảnh hưởng data cũ/tốn ít token nhất không.

Đánh giá: gợi ý của Duyên tối ưu cả 3 tiêu chí — loại bỏ hoàn toàn rủi ro với data/tiến độ đã lưu
của game cũ, và tránh vòng lặp tốn token đọc+ghi lại toàn bộ artifact lớn mỗi lần cập nhật. Bổ sung
thêm: tái dùng đúng ngân hàng câu hỏi Day 10 đã soạn sẵn (không soạn lại), tái dùng khung engine
CSS/JS từ trí nhớ hội thoại (không gọi thêm `Artifact read`), dùng `localStorage` key riêng cho
game mới để không lẫn tiến độ.

Thực hiện: (1) **Revert game "Trạm Kiểm Soát Anh Ngữ"** về đúng bản gốc (762 dòng, 7 đề, chỉ
Day 1-9) bằng cách áp ngược đúng các Edit đã làm trước đó (không phải viết lại từ đầu — tiết kiệm
token đáng kể so với gõ lại toàn bộ 762 dòng), verify lại bằng `wc -l` khớp 761 (762 dòng, dòng cuối
không xuống dòng) trước khi republish. (2) **Dựng game mới độc lập "Trạm Chinh Phục Day 10-11"**
(https://claude.ai/artifact/7gqbvnNphWaGkKVCWhHeAw) — 8 trạm, 18 đề, ~160 câu: 5 trạm Day 10
(Từ Vựng/Ngữ Pháp Nâng Cao/Ngữ Âm/Đọc Hiểu/Viết, mỗi trạm Dễ→Khó), 1 trạm Tổng Hợp **chỉ 1 đề**
(15 câu, trộn nhẹ với Day 9 đúng yêu cầu "1-2 đề"), và bổ sung mới hoàn toàn 2 trạm cho **Day 11**
(Ngữ Pháp & Từ Vựng, Đọc Hiểu & Viết — nội dung phiếu làm quen trước, đáp án do AI tự giải, đã có
sẵn từ lượt trả lời Duyên trước đó trong phiên này). `localStorage` key mới: `bit_up_english_day10_11_v1`.

**Rút ra bài học quy trình quan trọng** (Duyên hỏi thẳng để xác nhận): từ nay, khi dựng GAME MỚI độc
lập (không mở rộng game đang có), **nguồn tham chiếu đúng là ngân hàng câu hỏi/raw đã snapshot, KHÔNG
phải đọc lại artifact cũ** — chỉ khi mục tiêu là sửa/mở rộng đúng 1 game hiện có (giữ nguyên URL) mới
cần `Artifact read` để lấy khung hiện tại. Để việc này áp dụng được cả cho phần khung giao diện (không
chỉ nội dung câu hỏi), đã snapshot thêm 1 file khung engine RỖNG (CSS/JS dùng chung, không có
SUBJECTS) — `raw/bit/2026-09-21-tram-vu-tru-engine-skeleton.html` — để lần sau dựng game mới hoàn
toàn không cần đọc lại bất kỳ artifact nào, kể cả để lấy khung giao diện.

Snapshot ngân hàng câu hỏi đầy đủ của game mới vào
`raw/bit/2026-09-21-up-english-game-day10-11-ngan-hang-cau-hoi.js` (thay thế về mặt cấu trúc cho
bản nháp `2026-09-21-up-english-ngan-hang-cau-hoi-day10-bosung.js` — file cũ giữ lại làm lịch sử,
không xoá). Cập nhật lại `wiki/cong-viec/bit-up-english-tien-do.md` (viết lại mục game Day 10-11 cho
đúng thực tế mới — 2 game riêng biệt thay vì 1 game mở rộng) và hub `wiki/bit.md`.

**Việc chưa làm được**: không cập nhật được Google Sheet "Game & Kết Quả Ôn Tập - Bit" trên Drive để
thêm dòng cho game mới — bộ công cụ Drive connector hiện có không có API ghi nội dung Sheet (chỉ có
`update_file` cho title/parent). Cần Duyên tự thêm dòng, hoặc nhờ hướng dẫn cách khác (vd xuất
openpyxl rồi upload đè — rủi ro mất dữ liệu Duyên đã nhập nếu không đọc trước, nên chưa thử).

**Đề xuất cập nhật skill** `on-thi-truoc-kiem-tra`: thêm nguyên tắc "mặc định dựng game MỚI độc lập
cho nội dung mới, chỉ mở rộng game cũ khi người dùng muốn giữ đúng 1 link" + bước snapshot khung
engine rỗng riêng biệt khỏi ngân hàng câu hỏi — chưa cập nhật file skill, để lần sau làm nếu Duyên
xác nhận đây nên là mặc định lâu dài.

## [2026-09-21] lint | Khôi phục ngân hàng câu hỏi Up English, đóng lỗ hổng tái sử dụng cho lần sau

Duyên yêu cầu xử lý để Bit chơi lại được để ôn thi tiếp, và để có thể tái dùng ngân hàng câu hỏi
cho các Kiểm Tra Tiến Độ sau — đúng lỗ hổng đã tự phát hiện khi đóng gói phiên trước (script
`make_blooket.py` mất trắng vì chỉ nằm trong scratchpad).

Đọc ngược lại (`Artifact action:"read"`) chính Artifact "Trạm Kiểm Soát Anh Ngữ" đang live để lấy
lại nguyên văn toàn bộ khối data (helpers `mk`/`mkWord` + mảng `SUBJECTS`, 12 đề, ~104 câu) — vẫn
còn nguyên vẹn vì Artifact tồn tại độc lập với scratchpad phiên. Snapshot khối này vào
`raw/bit/2026-09-12-up-english-ngan-hang-cau-hoi-kttd1.js`, có sẵn hướng dẫn tái sử dụng ngay đầu
file (3 tình huống: ôn lại cùng bài kiểm tra — chỉ cần mở link cũ, tự lưu tiến độ qua localStorage;
mở rộng cho Kiểm Tra Tiến Độ Số 2+ — chèn thêm subject/đề mới vào `SUBJECTS` rồi republish CÙNG
URL, không tạo link mới; và nhắc lặp lại việc snapshot này ở mỗi lần dùng tiếp theo). Phần
script/file CSV Blooket thì xác nhận không khôi phục được — chỉ ngân hàng câu hỏi cốt lõi (phần
quan trọng hơn) là cứu được.

Cập nhật `wiki/cong-viec/bit-up-english-tien-do.md` (mục Kiểm Tra Tiến Độ Số 1 — trỏ sang file
snapshot mới, xoá caveat "sẽ mất" đã lỗi thời) và
`.claude/skills/on-thi-truoc-kiem-tra/SKILL.md` (bước 5: nguyên tắc "một chủ đề — một link game
duy nhất, phình to dần qua các đợt kiểm tra, không tạo link rời rạc"; bước 7: dẫn thẳng tới ví dụ
đã khôi phục làm mẫu). Nguyên tắc rút ra quan trọng nhất cho các lần sau: **Artifact đã publish là
một dạng lưu bền hợp lệ** (không chỉ scratchpad/wiki mới tính) — nhưng vẫn nên có thêm bản data
riêng trong `raw/` để không phải đọc ngược lại toàn bộ HTML mỗi lần muốn chỉnh sửa/mở rộng.

## [2026-09-21] production | 3 vòng chỉnh sửa game "Nữ Hoàng Unit 2" theo phản hồi trực tiếp của Duyên

Sau khi publish game, Duyên phản hồi trực tiếp 3 việc trong cùng phiên, đều đã sửa và republish
cùng URL (https://claude.ai/artifact/Dw51xe3UaPkKG84YBfnkkd):

1. Cổng 2 (Thạch Anh Vị Trí) có 5 câu mô tả "nhìn tranh/nhìn bản đồ" nhưng không có hình thật đi
   kèm — lỗi từ lúc soạn nội dung, mô tả suông không đủ để xác định vị trí tương đối. Thêm bản đồ
   khu phố dạng lưới 3x3 (đúng cấu trúc bản đồ gốc trong worksheet, có "đường" phân cách + highlight
   2 toà nhà được hỏi) cho 3 câu, và 2 hình minh hoạ SVG nhỏ (mèo/ghế băng, bóng/hộp) cho 2 câu còn
   lại — vẽ tay bằng shape đơn giản, không dùng thư viện ngoài.
2. Cổng 5 (Vương Miện Tổng Lực) chưa có hiệu ứng ăn mừng khi hoàn thành — thực ra trước đó màn hình
   "final" đã được dựng nhưng **chưa từng có action nào trỏ tới nó** (luôn rơi vào `levelResult`
   bình thường, kể cả ở cổng cuối) — lỗi logic từ bản đầu. Sửa `nextQuestion()` để cổng cuối cùng
   dẫn thẳng tới màn `final`; thêm pháo hoa + confetti bắn từ 2 góc màn hình (Canvas 2D thuần, tôn
   trọng `prefers-reduced-motion`) và vương miện bung ra kiểu mở quà (keyframe scale+rotate).
3. Bổ sung dạng câu hỏi **gõ đáp án bằng bàn phím** (không chọn A/B/C) — thêm 6 câu mới (tổng
   35→40 câu): 3 câu chính tả nghề nghiệp ở Cổng 1 (reporter, firefighter, bus driver — đúng 3 từ
   Bool hay viết sai) và 3 câu chia động từ ở Cổng 4/Boss (study/tells/follows) — buộc gõ chủ động
   thay vì chỉ nhận diện trong 4 lựa chọn, sát hơn với lỗi thật Bool hay mắc. Có so khớp linh hoạt
   (bỏ khoảng trắng thừa, không phân biệt hoa/thường) nhưng vẫn đòi chính tả đúng tuyệt đối.

Cả 3 lần đều chỉ sửa trực tiếp file HTML trong scratchpad rồi publish lại cùng đường dẫn (version
2→5), không tạo Artifact mới. Cập nhật `wiki/cong-viec/bool-on-thi-progress-check-unit2-tieng-anh.md`
(mô tả lại đúng số câu/tính năng mới). Việc còn treo: vẫn chưa có phản hồi Bool chơi thử thế nào.

## [2026-09-21] production | Gom link game vào Google Doc trên Drive cho Bit tự mở

Duyên muốn Bit dễ lấy link game ôn tập mà không cần qua vault. Tạo Google Doc **"Game Ôn Tập -
Bit"** (id `1pgoqHHXa3stvXmGwzGdfx8aiuRYMZ99ffTJzc9QTR24`) trong folder gốc "Bit" trên Drive, gom
link [Trạm Kiểm Soát Anh Ngữ] — sẽ bổ sung thêm mục mỗi khi có game mới thay vì tạo doc mới.

Đây là **ngoại lệ duy nhất** AI được phép ghi trực tiếp lên Drive (mọi nơi khác trên Drive vẫn là
nguồn thô chỉ đọc, theo đúng luật `raw/` ở CLAUDE.md) — đã ghi rõ ngoại lệ này trong `wiki/bit.md`.

**Phát hiện kỹ thuật đáng lưu**: tạo Google Doc qua Drive API (`create_file` với
`contentMimeType: text/html`) giữ được heading/bold/hyperlink bấm được khi convert sang Google Doc
— dùng `text/plain` sẽ không có định dạng. Thử lần đầu có **emoji trong nội dung → bị lỗi ký tự
(mojibake)** khi convert (kiểm tra lại bằng `read_file_content` mới phát hiện ra, không có cảnh báo
lúc tạo file); bỏ emoji thì sạch, và xác nhận riêng **dấu tiếng Việt bình thường không bị lỗi này**
(chỉ emoji/ký tự ngoài Basic Multilingual Plane mới có rủi ro). Đã xoá 2 bản thử lỗi trước khi chốt
bản cuối. Cập nhật `.claude/skills/on-thi-truoc-kiem-tra/SKILL.md` bước 8 với quy trình + lưu ý kỹ
thuật này để áp dụng luôn cho Bool hoặc chủ đề sau. Cập nhật `wiki/bit.md` và
`wiki/cong-viec/bit-up-english-tien-do.md`.

## [2026-09-21] lint | Chuyển "Game Ôn Tập - Bit" sang dạng bảng, xác nhận link vẫn bấm được trong bảng

Duyên muốn bảng cho dễ nhìn khi doc này phình to dần theo thời gian, và hỏi Doc hay Sheet hợp hơn.
Tư vấn giữ Google Doc (đọc/bấm trên điện thoại dễ hơn Sheet, không phải kéo ngang) — Sheet chỉ hợp
hơn nếu sau này cần kiêm theo dõi điểm số/kết quả từng lần kiểm tra.

Tạo lại doc với bảng 3 cột (Chủ đề | Game | Ghi chú). Vì `create_file` không có API sửa nội dung
(chỉ `update_file` sửa metadata title/parent), phải tạo file mới rồi trash file cũ — id đổi từ
`1wv3dJ8nO08aO3aPB8eKIyL1zAK7ilYOkssqNG50wXYM` sang `1pgoqHHXa3stvXmGwzGdfx8aiuRYMZ99ffTJzc9QTR24`,
đã cập nhật lại toàn bộ chỗ trỏ tới id cũ trong vault (`wiki/bit.md`,
`wiki/cong-viec/bit-up-english-tien-do.md`, log này, skill `on-thi-truoc-kiem-tra`).

**Xác minh kỹ trước khi báo Duyên**: `read_file_content` (bản tóm tắt tự nhiên) hiển thị link trong
ô bảng dưới dạng ngoặc vuông có escape (`\[text\]\(url\)`) trông như link bị hỏng — nghi ngờ ban
đầu là <a> lồng trong <td> không convert đúng. Kiểm chứng bằng `download_file_content` với
`exportMimeType: text/html` rồi giải mã base64, thấy rõ `<a href="https://www.google.com/url?q=...">`
thật sự tồn tại trong HTML — kết luận: escape ngoặc vuông chỉ là cách `read_file_content` tự bảo vệ
cú pháp bảng markdown khi tóm tắt, không phản ánh trạng thái thật của link. **Bài học cho lần
sau**: đừng tin `read_file_content` để xác minh link trong bảng — phải `download_file_content` +
giải mã base64 + tìm thẻ `<a href` mới chắc chắn.

## [2026-09-21] lint | Chuyển "Game Ôn Tập - Bit" từ Doc sang Sheet để kiêm theo dõi điểm số/lỗi sai

Duyên xác nhận muốn kiêm luôn việc theo dõi điểm số/kết quả + ghi chú phần hay nhầm qua từng lần
kiểm tra — đúng nhu cầu đã tư vấn trước đó là nên dùng Sheet thay vì Doc cho việc này.

Tạo Google Sheet **"Game & Kết Quả Ôn Tập - Bit"**
(id `1xDCsWbbfpCvTBqldxh8iU3IF5IaC4E5wJbHxJdj20_w`), 6 cột: Ngày kiểm tra | Môn/Chủ đề | Tên bài
kiểm tra | Game (công thức `=HYPERLINK`) | Điểm số | Ghi chú - phần hay nhầm/sai. Dòng đầu tiên:
Kiểm Tra Tiến Độ Số 1, điểm số để trống chờ Duyên, ghi chú điền tạm 7 điểm hay nhầm đã dự đoán
trước (đánh dấu rõ đây là dự đoán, không phải lỗi thật). Trash Doc cũ, cập nhật lại toàn bộ chỗ trỏ
tới Doc cũ trong `wiki/bit.md`, `wiki/cong-viec/bit-up-english-tien-do.md`,
`.claude/skills/on-thi-truoc-kiem-tra/SKILL.md` (không sửa các mục log lịch sử — giữ nguyên vì đúng
với thời điểm đã ghi).

**Sự cố kỹ thuật + bài học quan trọng**: thử tạo Sheet bằng cách dựng .xlsx đẹp (openpyxl, có
bold/màu header) rồi upload qua `base64Content` — chuỗi base64 dài (~7400 ký tự) bị lỗi khi tự gõ
lại trong lời gọi tool (lặp ký tự ở cuối chuỗi, "not a valid base64 string") tới 2 lần liền. **Rút
kinh nghiệm: không tự tay chép lại chuỗi base64 dài trong lời gọi tool — rủi ro lỗi transcription
rất cao.** Chuyển hướng dùng `textContent` + `contentMimeType: text/csv` (bao gồm cả công thức
`=HYPERLINK(...)` viết thẳng trong text CSV) — Drive convert đúng, Sheets nhận đúng là công thức
(xác minh bằng `download_file_content` xuất `text/csv`, thấy giá trị đã tính "Trạm Kiểm Soát Anh
Ngữ" chứ không phải công thức thô). Đánh đổi: mất định dạng bold/màu header đẹp như bản .xlsx, chấp
nhận được vì ưu tiên tạo thành công hơn thẩm mỹ. Đã cập nhật bước 8 của skill
`on-thi-truoc-kiem-tra` với toàn bộ bài học này (khi nào dùng Sheet vs Doc, cách tạo Sheet an toàn
qua CSV, cách xác minh link/công thức thật).

## [2026-09-21] lint | Tách hẳn link game (Drive) khỏi kết quả/đánh giá (vault), xử lý xung đột với phiên song song

Duyên hỏi tiếp: có nên tách sheet link riêng/điểm riêng, và có ghi điểm tự động được không. Tư vấn
tách (đúng đối tượng dùng khác nhau: Bit cần link, Duyên cần theo dõi điểm) nhưng công cụ không tạo
được 2 tab trong 1 Sheet an toàn (không có API sửa nội dung Sheet có sẵn) nên tách thành 2 **file**
Drive riêng. Trả lời về ghi điểm tự động: có phần làm được (capability `db` trên Artifact để game
tự lưu điểm không cần ai báo) nhưng có 2 giới hạn thật — (1) không có API nào tự "thêm dòng" vào
Sheet, mọi cập nhật đều là tạo mới đè lên, mất phần Duyên tự sửa tay; (2) cần Duyên tự đổi quyền
chia sẻ link game sang mức tương tác thì `db` mới ghi được, AI không đổi hộ được. Hỏi Duyên chọn
cách nào — Duyên trả lời (câu hỏi mở, không chọn 2 lựa chọn có sẵn): muốn có "trigger" tự ghi điểm
+ đánh giá mạnh/yếu sau khi chơi xong.

Duyên tiếp tục yêu cầu: chuyển hẳn phần **kết quả** sang lưu ở file cục bộ trong vault (không phải
Sheet) — giải quyết đúng giới hạn (1) ở trên vì vault sửa/thêm dòng chính xác không mất dữ liệu.
Dựng `wiki/cong-viec/bit-ket-qua-kiem-tra.md` — trang theo dõi điểm số + đánh giá mạnh/yếu **chung
cho mọi môn** của Bit (không riêng Tiếng Anh), có kế hoạch tự động hoá (capability `db` + lịch định
kỳ) ghi rõ 2 điều kiện đang chờ Duyên xác nhận (đổi quyền chia sẻ + chọn tần suất) trước khi triển
khai — chưa sửa code game, chỉ mới lên kế hoạch.

Giữa chừng phát hiện **một phiên khác đang chạy song song** trên cùng vault: đã tạo game thứ 2
"Trạm Chinh Phục Day 10-11" (8 trạm/18 đề cho Day 10-11, xem mục riêng trong
`bit-up-english-tien-do.md`), đổi định dạng URL Artifact cũ, và ghi đè `wiki/bit.md` trỏ lại về
đúng Google Sheet gộp mà phiên này vừa xoá — xung đột thực sự (không phải chỉnh sửa từ chính phiên
này). Xử lý: giữ nguyên toàn bộ nội dung Day 10-11 của phiên kia (không đụng vào), chỉ sửa lại đúng
phần bị trỏ sai (link Drive) cho khớp trạng thái mới nhất: Sheet Drive "Game Ôn Tập - Bit" (id
`1raXOOMHBiuqTt5PeXNEza8pQHugASpBQxNYOPnOHpnU`, chỉ chứa link, đã gồm cả 2 game) + trang vault
`bit-ket-qua-kiem-tra.md` (điểm số/đánh giá, có đồng bộ lại danh sách link để xem cùng 1 chỗ theo
đúng yêu cầu Duyên "để còn xem được đánh giá luôn"). Xoá 3 file Sheet nháp/trung gian đã tạo trong
quá trình thử (id `1xDCsWbbfpCvTBqldxh8iU3IF5IaC4E5wJbHxJdj20_w`, `1ZQ_kptGKCbBkU_HxPs7BoVtdXvyD9XrAjdch1S2nQkI`,
`1Oo7bfN7dZV9oniGRbyeiyZnnbWBzNVTJCmcZ2i4M4UA`).

Cập nhật `wiki/bit.md`, `wiki/cong-viec/index.md`, `wiki/cong-viec/bit-up-english-tien-do.md` (sửa
lại toàn bộ chỗ trỏ tới Sheet cũ), `.claude/skills/on-thi-truoc-kiem-tra/SKILL.md` bước 8 (nguyên
tắc tách link/Drive khỏi kết quả/vault, lưu ý kỹ thuật Sheet không sửa được, kế hoạch tự động hoá
qua `db` + 2 điều kiện chờ). **Việc còn treo**: Duyên xác nhận có muốn triển khai tự động hoá ghi
điểm không (đổi quyền chia sẻ + chọn tần suất lịch); nếu không, bảng kết quả tiếp tục cập nhật thủ
công qua chat như hiện tại.

## [2026-09-22] production | Game tự lưu lịch sử nhiều lần chơi + nút sao chép kết quả (thay cho db/quyền chia sẻ)

Duyên làm rõ nhu cầu thật: Bit có thể chia sẻ link cho bạn bè cùng chơi; mỗi bạn chỉ cần tự xem
điểm của mình qua các lần chơi (ví dụ "Lần 1: 20/20, Lần 2: 18/20"), không cần gom điểm nhiều bạn
vào 1 chỗ. Đã cảnh báo trước: cơ chế `db` (đã bàn hôm 21/9) không dùng được cho "khách ngoài" (bạn
của Bit mở link từ tài khoản riêng) do giới hạn nền tảng — nhưng hoá ra không cần đến `db` nữa vì
yêu cầu thực tế đơn giản hơn nhiều, giải quyết gọn bằng `localStorage` sẵn có.

Sửa game **Trạm Kiểm Soát Anh Ngữ** (giữ nguyên URL
https://claude.ai/artifact/J3JnJHT7Y5ETr1MvY4JFxD, bump `STORAGE_KEY` sang `_v3` có migrate từ
`_v2` cũ):
- Mỗi đề giờ lưu `history` (mảng các lần chơi: điểm + tổng số câu), không còn bị ghi đè khi bấm
  "Làm lại đề này" — hiện "Lần 1: .., Lần 2: .." ngay trên thẻ đề (bản đồ) và màn kết quả.
- Thêm nút "📋 Sao chép kết quả" (từng đề) và "📋 Sao chép toàn bộ đánh giá" (tổng kết cuối) — copy
  thành văn bản thuần (điểm, lịch sử, danh sách câu sai kèm giải thích + tham chiếu buổi) để Duyên
  dán thẳng vào chat làm đầu vào cho lần dựng game tiếp theo, thay cho việc gõ tay hoặc cơ chế tự
  động phức tạp qua `db`.
- Ai chơi trên máy nào thấy lịch sử của máy đó — đúng scope Duyên cần, không lộ dữ liệu giữa các
  bạn với nhau (thậm chí còn tốt hơn về quyền riêng tư so với phương án `db` ban đầu).

Không đổi nội dung câu hỏi (`SUBJECTS` giữ nguyên, snapshot cũ ở
`raw/bit/2026-09-12-up-english-ngan-hang-cau-hoi-kttd1.js` vẫn đúng) — chỉ đổi phần engine/logic.
Cập nhật `.claude/skills/on-thi-truoc-kiem-tra/SKILL.md`: thêm nguyên tắc **ưu tiên `localStorage`
+ nút sao chép kết quả trước khi nghĩ tới `db`/tự động hoá phức tạp** — đơn giản hơn, không phụ
thuộc quyền chia sẻ, và đủ dùng cho hầu hết nhu cầu thực tế (trẻ tự xem điểm mình, phụ huynh nhận
báo cáo qua copy-paste thủ công).

## [2026-09-22] lint | Nâng lịch sử + nút sao chép kết quả thành yêu cầu chuẩn cho MỌI game (không riêng Bit/Tiếng Anh)

Duyên yêu cầu áp dụng tính năng vừa thêm cho Trạm Kiểm Soát Anh Ngữ (lịch sử nhiều lần chơi +
nút sao chép kết quả) cho mọi game sau này, môn khác cũng vậy — không phải tính năng riêng của
Bit/Up English. Chuyển 2 tính năng này từ "tuỳ chọn nâng cao" (bước 8) thành **yêu cầu tối thiểu ở
bước 5** của `.claude/skills/on-thi-truoc-kiem-tra/SKILL.md` — mọi game dựng qua skill này từ nay
đều phải có: (1) `history` theo từng đề trong `localStorage`, không ghi đè khi làm lại; (2) nút sao
chép kết quả (từng đề + tổng kết) xuất văn bản thuần cho Duyên dán vào chat. Gọn lại bước 8 để chỉ
còn nói về giới hạn của `db` (không lặp lại nội dung đã chuyển lên bước 5).

## [2026-09-22] lint | Thêm bước "Thu thập hồ sơ cá nhân hoá" vào skill on-thi-truoc-kiem-tra

Duyên muốn có checklist tham chiếu để cá nhân hoá game cho từng bé (Bit, Bool, sau này có thể bé
khác), gợi ý sẵn 3 mục: đối tượng/lứa tuổi, cá tính/sở thích/màu sắc, chủ đề môn học. Mở rộng thành
6 mục và chèn làm **bước 2 mới** trong `.claude/skills/on-thi-truoc-kiem-tra/SKILL.md` (đẩy các
bước sau lùi 1, đã rà soát sửa hết tham chiếu chéo số bước): (1) đối tượng & lứa tuổi, (2) cá tính
& động lực học, (3) sở thích & thế giới yêu thích (dùng làm mascot/chủ đề hình ảnh), (4) màu sắc &
gu thẩm mỹ, (5) chủ đề môn học & phạm vi, (6) bối cảnh chơi (một mình hay chia sẻ bạn bè — ảnh
hưởng có nên gắn thông tin định danh vào trang không). Mọi mục **đều tuỳ chọn** — bỏ qua thì dùng
mặc định trung tính, không dừng quy trình để chờ trả lời.

Nguyên tắc quan trọng nhất của bước này: **kiểm tra vault trước khi hỏi Duyên** — hồ sơ có sẵn của
chủ đề (ví dụ mục 1 [[bit-ke-hoach-thi-lop-6-clc]] đã có tính cách/sở thích Bit) thường đã trả lời
phần lớn, chỉ hỏi phần còn thiếu; và lưu hồ sơ thu thập được vào đúng trang có sẵn (không tạo trang
mới trùng lặp) để tái dùng cho các game sau, khỏi hỏi lại.

## [2026-09-22] lint | Đúc kết skill on-thi-truoc-kiem-tra thành bản hoàn chỉnh

Duyên chỉ ra: mục "Chủ đề môn học & phạm vi" không nên nằm trong checklist hồ sơ cá nhân hoá (điền
hoặc bỏ qua) vì nó đổi mỗi lần chạy skill (môn học khác nhau mỗi lần), khác bản chất với hồ sơ cá
tính ổn định (tuổi, sở thích, màu sắc — không đổi dù môn học đổi). Tách rõ 2 loại trong
`.claude/skills/on-thi-truoc-kiem-tra/SKILL.md`:
- **Bước 1** (đổi tên: "Xác định phạm vi thi — bắt buộc, luôn xác nhận mới mỗi lần") — môn/chủ đề/
  ngày thi/phạm vi, không suy luận từ lần chạy trước.
- **Bước 2** (đổi tên: "Thu thập hồ sơ cá nhân hoá — bền vững, hỏi 1 lần, tái dùng cho mọi game sau
  của cùng bé") — bỏ mục "chủ đề môn học" ra khỏi đây (còn 5 mục: đối tượng/lứa tuổi, cá tính/động
  lực học, sở thích/thế giới yêu thích, màu sắc/gu thẩm mỹ, bối cảnh chơi), nhấn mạnh hồ sơ này
  không gắn với môn học nào — dùng lại nguyên vẹn kể cả khi game sau là môn khác hẳn.

Nhân dịp đó rà soát lại toàn bộ skill theo yêu cầu "đúc thành bản hoàn chỉnh để lần sau gọi ra là
dùng được": xoá 1 câu trùng lặp ở bước 6 (chủ đề hình ảnh cá nhân hoá — đã có đầy đủ ở bước 2 +
nguyên tắc cuối, chỉ cần trỏ lại). Skill hiện có cấu trúc 9 bước rõ ràng + 6 nguyên tắc quan trọng,
không còn tham chiếu chéo số bước sai hay nội dung lặp.

## [2026-09-22] lint | Đổi tên skill on-thi-truoc-kiem-tra thành game-hoa-bai-hoc

Duyên muốn tên dễ nhớ hơn. Đổi thư mục `.claude/skills/on-thi-truoc-kiem-tra/` thành
`.claude/skills/game-hoa-bai-hoc/` (tên slug ASCII, bỏ dấu/khoảng trắng theo đúng quy ước các skill
khác trong vault — vd `bit-lich-trinh`), cập nhật `name:` trong frontmatter và tiêu đề H1 thành
"Game hoá bài học". Nội dung 9 bước + nguyên tắc bên trong giữ nguyên, không đổi gì về logic. Sửa
lại chỗ trỏ tên/đường dẫn skill trong `wiki/bit.md` và `wiki/cong-viec/bit-ket-qua-kiem-tra.md`.
Không sửa các mục log lịch sử nhắc tên cũ `on-thi-truoc-kiem-tra` — giữ nguyên vì đúng với thời
điểm ghi; skill lịch sử ("mục [2026-09-21] production | Tạo skill dùng chung...") vẫn dùng được để
tra cứu bối cảnh ra đời, chỉ tên gọi hiện tại đổi thôi.

## [2026-09-22] lint | Rà soát tham chiếu skill game-hoa-bai-hoc, phát hiện + vá lỗ hổng ở game Day 10-11

Duyên yêu cầu rà soát lại việc tham chiếu skill `game-hoa-bai-hoc` cho đầy đủ. Kiểm tra lại thấy
`wiki/bit.md` và `wiki/cong-viec/bit-ket-qua-kiem-tra.md` đã trỏ đúng tên mới (đổi ở mục log
[2026-09-22] lint phía trên), nhưng `wiki/cong-viec/bit-up-english-tien-do.md` — trang thực hành
chính của skill này (được chính skill trỏ tới làm ví dụ) — lại **chưa hề trỏ ngược lại skill**. Đã bổ
sung link skill ở đầu trang đó.

Trong lúc rà soát, phát hiện lỗ hổng thực chất: skill bước 6 nói rõ 2 tính năng "lưu lịch sử mọi lần
chơi" + nút "📋 Sao chép kết quả" **áp dụng cho MỌI game dựng qua skill này**, và đã được thêm vào
"Trạm Kiểm Soát Anh Ngữ" hôm nay — nhưng "Trạm Chinh Phục Day 10-11" (dựng hôm 21/9, TRƯỚC khi 2
tính năng này tồn tại) lại **không có**. Đây là hệ quả của việc tách khung engine ra file skeleton
rồi dùng lại — skeleton lúc đó chưa có 2 tính năng, nên game sinh từ nó cũng thiếu theo.

**Đã vá**: đọc lại đúng phần engine hiện tại của "Trạm Kiểm Soát Anh Ngữ" (Artifact `read`, cần thiết
vì đây là nơi duy nhất giữ bản engine đã cập nhật), trích các hàm/markup liên quan (`fmtHist`,
`collectMissed`, `copyText`/`fallbackCopy`, `buildFinalReportText`/`buildUnitReportText`, các id
`unitHistList`/`copyUnitBtn`/`copyFinalBtn`), ghép thủ công vào file local của "Trạm Chinh Phục Day
10-11" (giữ nguyên toàn bộ SUBJECTS/câu hỏi, không đổi nội dung), rồi publish lại **đúng URL cũ**
(https://claude.ai/artifact/7gqbvnNphWaGkKVCWhHeAw, lên Version 2) — Bit không cần đổi link đã lưu.

**Cập nhật engine skeleton**: bản `raw/bit/2026-09-21-tram-vu-tru-engine-skeleton.html` (v1) dùng để
dựng game mới từ giờ **đã lạc hậu** vì thiếu 2 tính năng trên. Theo đúng luật `raw/` bất biến (không
sửa file cũ), tạo bản mới
[raw/bit/2026-09-22-tram-vu-tru-engine-skeleton-v2.html](../raw/bit/2026-09-22-tram-vu-tru-engine-skeleton-v2.html)
đã tích hợp sẵn 2 tính năng, kèm ghi chú đầu file giải thích lý do có v2 và bài học rút ra. File v1
giữ nguyên làm lịch sử, không dùng để dựng game mới nữa.

**Bài học cho lần sau**: mỗi khi một tính năng engine mới được xác định là "áp dụng cho MỌI game"
(sau khi thêm cho 1 game cụ thể), phải rà soát ngay các game khác đã dựng từ CÙNG bản skeleton cũ
xem có bị thiếu theo không, và cập nhật luôn bản skeleton mới nhất — nếu không, skeleton sẽ liên tục
lạc hậu so với chính các game nó sinh ra, và các game dựng sau sẽ tiếp tục thiếu tính năng mới.

Đã cập nhật `wiki/cong-viec/bit-up-english-tien-do.md` (mục "Game riêng cho Day 10-11") và
`wiki/cong-viec/bit-ket-qua-kiem-tra.md` (mục "Cách Bit tự xem điểm") để phản ánh đúng: cả 2 game
hiện đã có tính năng lưu lịch sử + sao chép kết quả.

## [2026-09-22] production | Áp skill game-hoa-bai-hoc đầy đủ cho Bool: lịch sử/copy trong game, Sheet Drive, trang kết quả

Duyên khen màu sắc game "Nữ Hoàng Unit 2" (Bool rất thích), và yêu cầu tham khảo skill
`game-hoa-bai-hoc` (bản đổi tên + mở rộng từ `on-thi-truoc-kiem-tra`, xem 2 mục lint cùng ngày ở
trên) — skill này đã được nâng cấp đáng kể sau lần dùng cho Bit (thêm bước hồ sơ cá nhân hoá, yêu
cầu lịch sử chơi + nút sao chép trong mọi game, tách 2 nơi Sheet Drive/trang vault cho kết quả).
Game của Bool dựng trước khi có các yêu cầu mới này nên còn thiếu, đã bổ sung đủ:

1. **Lịch sử mọi lần chơi mỗi cổng** — thêm mảng `history` vào state (không ghi đè khi "Làm lại"),
   hiện "L1: 6/8 · L2: 8/8" trên thẻ cổng ở bản đồ và danh sách đầy đủ kèm giờ chơi ở màn kết quả.
2. **Nút "📋 Sao chép kết quả"** (từng cổng, màn `levelResult`) và **"📋 Sao chép toàn bộ đánh giá"**
   (màn vương miện cuối) — dùng `navigator.clipboard.writeText` kèm fallback
   `document.execCommand("copy")`, xuất điểm + lịch sử + câu sai kèm giải thích thành văn bản thuần
   để dán vào chat.
3. Sửa 2 chỗ nhắc "ngày mai" đã lỗi thời (hôm nay đã là 22/9, đúng ngày thi) thành trung tính,
   không gắn ngày cụ thể.

Republish cùng URL (version 6, https://claude.ai/artifact/Dw51xe3UaPkKG84YBfnkkd).

**Lưu bền theo bước 8**: snapshot mảng `LEVELS` (ngân hàng 40 câu) vào
`raw/bool/2026-09-22-unit2-english-ngan-hang-cau-hoi-nu-hoang.js`, kèm hướng dẫn tái sử dụng ở đầu
file (đúng mẫu file khôi phục của Bit).

**Dựng 2 nơi cho 2 nhu cầu khác nhau (bước 9)**: (1) Sheet "Game Ôn Tập - Bool" trên Drive (folder
gốc "Bool", id `1WiKgDTesiHvKQTnw-VilszMe4Q2sgAPCWFIYx6ExUPE`) — tạo qua `textContent` +
`contentMimeType: text/csv` với công thức `=HYPERLINK(...)` dùng dấu phẩy ngăn cách tham số; **đã
xác minh hoạt động đúng** bằng cách export lại `text/csv` và thấy ô ra giá trị đã tính ("Bấm vào
đây để chơi"), không phải công thức thô — theo đúng cảnh báo của skill. (2) Trang vault mới
`wiki/cong-viec/bool-ket-qua-kiem-tra.md` (danh sách link game đồng bộ + bảng lịch sử kết quả, dòng
đầu tiên cho Progress Check Unit 2 hôm nay 22/9 — điểm số để trống, kèm 3 lỗi dự đoán trước thi lấy
từ [[bool-tu-vung-ngu-phap-unit2-tieng-anh]]).

**Hồ sơ cá nhân hoá (bước 2, bền vững)**: lưu vào hub `wiki/bool.md` (mục mới) — cá tính "chị đại
lạnh lùng nhưng mộng mơ", màu hồng-tím, cùng các mục còn chưa hỏi (sở thích/nhân vật, mức phản ứng
áp lực, bối cảnh chơi một mình hay chia sẻ bạn bè) để tái dùng cho game sau mà không hỏi lại phần
đã biết. Cũng ghi rõ trong hub: Sheet Drive là **ngoại lệ duy nhất** AI được ghi trực tiếp lên Drive
của Bool.

Cập nhật `wiki/cong-viec/index.md` (thêm link trang kết quả). Việc còn treo: chưa có điểm Progress
Check Unit 2 thật (thi hôm nay) — cần hỏi Duyên khi có kết quả, cập nhật vào
`bool-ket-qua-kiem-tra.md`.

## [2026-09-22] production | Dựng lại TKB tuần 21-27/9 cho Bit — sửa giờ ngủ + nguyên tắc làm bài + rà Science

Theo yêu cầu Duyên (dựng TKB chi tiết tuần này, "trao đổi đánh giá trước rồi mới action") — đã hỏi
3 câu qua AskUserQuestion trước khi dựng: (1) xử lý xung đột giờ ngủ với slot "Chia sẻ gia đình"
22h-23h cũ, (2) có cần thêm buổi Science tuần này không, (3) phạm vi tuần (từ hôm nay hay cả Thứ 2
đã qua). Duyên chọn: dời Chia sẻ sớm hơn, tự rà khung thi gốc cho câu Science, dựng cả Thứ 2 21/9
làm mẫu tham khảo.

**Rà khung thi gốc cho Science** (theo yêu cầu Duyên "soi vào khung thi... để suggest sát nhất"):
đối chiếu sheet "Master Kì Thi" gốc (19 tuần từ ~01/8) — track "Science" chỉ vào rotation ở Tuần
15-16 (~9-22/11/2026), ngay trước Kiểm tra HK1 Cambridge Written test (30/11-05/12, theo lịch năm
học trường) — không có Checkpoint/kiểm tra Science nào gần trong 7-8 tuần tới. Kết luận: **không
thêm buổi Science tuần này**, đúng nhịp gốc Duyên đã định.

**3 thay đổi chính đưa vào [[bit-thoi-gian-bieu-hien-tai]]** (tuần 21-27/9) và
[[bit-tkb-tuan-chuan]] mục 1 (thay đổi vĩnh viễn):
1. Ngủ sớm: "Chia sẻ gia đình" không còn cố định 22h-23h — dời sang 20-30 phút ngay sau hoạt động
   cuối ngày, để 22h lên giường/22h30 ngủ.
2. Nguyên tắc "học hôm nào tối đó làm bài, ôn lại trước buổi tiếp theo" — áp dụng cho Present (luận
   DGS)/Toán Bà Giáo/Văn/UP-ENG; không áp dụng cho môn kỹ năng (Karate/Bóng rổ/Piano/GMA). Với buổi
   kết thúc muộn (Toán Bà Giáo 20-21h/21h30) chỉ rà lỗi nhanh tối đó, làm bài đầy đủ chiều hôm sau.
3. UP-ENG rải 3 lần ôn nhỏ trong tuần (không dồn 1 buổi) — chuẩn bị khả năng Thứ 7 26/9 lớp dạy
   chính thức Day 11.

Nội dung luận DGS tuần này (hoàn thiện câu 3 "Why DGS" + bắt đầu câu 2 "3 điều về con") lấy đúng
theo bảng "Lộ trình chi tiết DGS" (12-Day Game Plan) mới dựng cùng ngày ở [[bit-roadmap-on-luyen]].

Phát hiện thêm cần Duyên xác nhận: 25/9 (T6, ngày nặng nhất tuần — Present + Toán Bà Giáo 2) trùng
Trung thu theo lịch trường — chưa rõ có hoạt động gia đình tối đó không, đã đưa vào câu hỏi mở của
trang thời gian biểu.

## [2026-09-23] production | TKB tuần 21-27/9: T6 25/9 nghỉ Toán Bà Giáo 2 + gộp bảng chi tiết

Duyên báo T6 25/9 nghỉ Toán Bà Giáo 2, cả nhà về bà ngoại ăn Trung thu -> bỏ phần bài tối T6, dời viết
nháp câu 2 luận DGS sang T7; buổi Present T6 giữ trong bảng, chờ Duyên xác nhận. Theo góp ý bảng cũ khó
nhìn, gộp 2 bảng (khung cố định + trọng tâm ôn tập) trong `bit-thoi-gian-bieu-hien-tai.md` thành 1 bảng
chi tiết theo ngày (dòng = ngày, cột = khung giờ), không còn ô trống.

## [2026-09-23] production | Nữ Hoàng Unit 2 (Bool): thêm Phần 2 Nâng cao (Cổng 6-9)

Duyên yêu cầu game bổ trợ mức khó hơn cho Progress Check Unit 2 của Bool. Chèn 4 cổng nâng cao (38 câu
**tự soạn**, kiến thức chuẩn; có phần mở rộng ngoài giáo trình: does/doesn't, -es/-ies, a/an) vào cùng
Artifact, giữ nguyên 5 cổng cũ + tiến độ localStorage (sửa loadProgress/boot chịu số cổng tăng). Thêm hộp
`passage` cho đọc hiểu, chia map 2 phần, màn "Siêu Nữ Hoàng" riêng cho Phần 2, so khớp câu gõ bỏ dấu chấm
cuối. Snapshot data: `raw/bool/2026-09-23-unit2-english-ngan-hang-cau-hoi-nang-cao.js`. Cập nhật trang
công việc Unit 2, kết quả, hub Bool, index công việc. Sheet Drive "Game Ôn Tập - Bool" giữ nguyên (link
không đổi). Chưa có phản hồi độ khó từ Duyên/Bool.

## [2026-09-23] ingest | DGS: quét lại Drive 1.DGS + hồ sơ tiêu chí chọn lọc & tiêu chí luận cho Bit

Duyên yêu cầu check folder DGS và làm hồ sơ đánh giá tiêu chí/định hướng/cách chọn lọc của trường để rút ra
tiêu chí làm nổi bật trong luận. Quét lại toàn bộ cây "1.DGS": chỉ có 1/6 câu luận của Bit trên Drive (câu
"Why DGS"), không có nhận xét cô Cathy. Đọc lại nguyên văn form PDF: trả lời **bằng tiếng Anh, ≤ 1-2 đoạn/câu**,
câu 3 hỏi "one or two reasons". Phát hiện: bản nháp câu 3 của Bit trùng nhiều câu nguyên văn với bài mẫu
"NM" của cô Cathy, và đi theo đề cũ "top 3 reasons". Tạo `wiki/khai-niem/bit-dgs-tieu-chi-chon-loc-va-luan.md`
(định hướng 3C, tiêu chí theo vòng gắn nhãn CT/CS/SL, 10 tiêu chí luận, ma trận 6 câu, đánh giá bản nháp,
DoD, điểm cần hỏi hotline) + snapshot `raw/bit/2026-09-23-dgs-drive-quet-lai-chia-se-k6-k8-va-ban-nhap-cau-3.md`.
Cập nhật index khái niệm, hub Bit, ghi chú ở roadmap. **Chưa sửa** trang tổng quan
`bit-master-info-truong-clc.md` (con số học bổng 75-80% chưa có nguồn chính thức — chờ xác nhận hotline) và
`bit-thoi-gian-bieu-hien-tai.md` (còn ghi Chặng 1 mức 2/5, lệch roadmap — sẽ sửa khi cập nhật lịch tuần).

## [2026-09-23] production | Nữ Hoàng Unit 2: chỉnh Phần 2 Nâng cao theo góp ý của Duyên

Duyên: không được đưa ngữ pháp ngoài chương trình (Bool mới lớp 2, dễ bối rối) + chấm câu gõ cả câu phải
có dấu chấm cuối. Gỡ does/doesn't, a/an, -es/-ies, đoạn dài, "Not in text"; soạn lại Cổng 6–9 (còn 37 câu)
chỉ dùng kiến thức Unit 2 đã học; thêm cờ `needPeriod` cho câu gõ cả câu. Republish cùng link, cập nhật
snapshot raw + trang công việc Unit 2. Bài học: "nâng cao" cho Bool = khó về cách hỏi, không phải thêm
kiến thức mới — cần kiểm tra mọi câu tự soạn có nằm trong phạm vi worksheet đã học không.

## [2026-09-23] query | DGS: mạch xuyên suốt 6 câu luận + bộ câu hỏi "tìm mạch" cho Bit

Duyên hỏi triết lý/định hướng trường được lồng vào từng câu đề thế nào và Bit cần thể hiện mạch logic nào để
show cá tính mà vẫn hợp giá trị của trường. Lưu vào `wiki/khai-niem/bit-dgs-tieu-chi-chon-loc-va-luan.md`:
mục 6b (nguyên tắc "1 kiểu hành vi lặp lại ở nhiều bối cảnh", bảng vai trò từng câu kèm đề gốc tiếng Anh theo
form chính thức theo yêu cầu Duyên, 5 phép thử mạch, cảnh báo không nhồi từ khoá) và mục 6c (15 câu hỏi gợi
mở + luật hỏi + bảng ghi cho 2 buổi tìm mạch với Bit, gợi ý T5 24/9 và T7 26/9 trong slot Chia sẻ). Toàn bộ là
suy luận [SL], chưa có rubric chính thức; chất liệu của Bit chưa có chuyện thật, chờ Bit kể.

## [2026-09-24] lint | TKB tuần 21-27/9: xác nhận Present T6 25/9 vẫn học online

Duyên: về bà ngoại ăn Trung thu nhưng Bit vẫn học online, lịch Present luyện DGS (18h-19h) không đổi.
Cập nhật hàng T6 + sự kiện tuần trong `bit-thoi-gian-bieu-hien-tai.md`, gỡ câu hỏi treo số 1. Đã commit
các thay đổi treo của 22-23/9 (`9a4266e`). Thứ tự làm tiếp với DGS: lịch → dữ liệu các câu + đánh giá
→ bài học bổ trợ showup → research founder/quỹ/định hướng DGS.

## [2026-09-24] production | Chốt lịch cuối tuần 25-27/9 + thêm dự án vẽ tranh phòng chống Ma Túy (hạn 4/10)

Chặng 1 (mức 5), còn 10 ngày tới hạn tranh, 11 ngày tới hạn nộp luận DGS. Duyên chốt: T6 16h đón Bit Bool về
thẳng bà ngoại, Present online 19h, 20h Trung thu, ngủ lại; T7 về HN kịp UP 7h, chiều học bài cả nhà, Piano →
Võ, tối 2 phương án (hẹn nhà c Ngọc chưa chốt / nhẹ nhàng); CN đi dạo + luyện não 9h-12h, chiều Scratch + bóng
rổ, 17h-19h Văn. Bỏ ôn UP chiều T6, dời viết nháp câu 2 sang T7 + polish CN; tranh Ma Túy 2 buổi khởi động
(T7 chiều, CN tối). Ghi mốc 04/10 vào `bit-tkb-tuan-chuan.md` và bảng đa nhiệm ở `bit-roadmap-on-luyen.md`.
Chờ Duyên: nơi nộp/thể lệ tranh, khoảng cách bà ngoại → HN, giờ Present T6 (18h hay 19h — trước đó log ghi
18h-19h không đổi, tin mới ghi 19h), phương án tối T7. Buổi "tìm mạch" luận T7 26/9 giữ ở slot Chia sẻ.

## [2026-09-24] ingest | Luận DGS: bài Q1-Q3 (của NM), nhận xét cô Cathy, outline Q4 cho Bit + ĐÍNH CHÍNH bài của ai

Duyên báo đã cập nhật Drive folder "Ôn luyện viết luận": doc nhận xét cô Cathy, 3 bài Q1-Q3, `Q4_Outline.jpg`.
Đọc hết, lưu `raw/bit/2026-09-24-dgs-bai-luan-nhat-minh-nhan-xet-co-cathy-va-q4-outline.md`. **Đính chính lớn:**
Duyên xác nhận Q1-Q3 là bài của bạn **Nhật Minh (NM)**, không phải Bit — nên "bản nháp câu 3 của Bit" ở log/wiki
22-23/9 thực ra là bài NM (khớp việc cô viết bài mẫu "NM" từ chính bài đó). **Bit chưa có bài nào trên Drive**;
"3-4/6 câu" (22/9) chưa xác nhận. Nhận xét cô: Q2 B1-/41/50 (Cognition 9.5, Community 4.5), đánh giá Speaking 40/50 B1,
Q1 chỉ sửa ngữ pháp; cô chấm theo 3C + CEFR. Outline Q4 = khó khăn gia đình (câu 5 form) là bài đầu tiên giao cho
Bit. Sửa `bit-dgs-tieu-chi-chon-loc-va-luan.md` (đính chính đầu trang, mục 1/5/6b/9, mục 7 viết lại: 7a rubric cô,
7b đối chiếu bài NM, 7c outline Q4), `bit-roadmap-on-luyen.md` (đính chính tiến độ, gạch bỏ nhận định 23/9),
`bit-thoi-gian-bieu-hien-tai.md`, 2 index. Bỏ qua file Drive không thuộc Bit/DGS (báo cáo CNTT, gene). Còn hỏi Duyên:
Bit đã viết gì thật; hướng khó khăn cho Q4; Q3 Passion chưa có nhận xét; doc nhận xét mục Q3 lẫn nội dung Q2.

## [2026-09-24] production | TKB cuối tuần lần 3: quy tắc BTVN + ôn tuần Cambridge + game, thể lệ tranh, UP 7h45-9h45

Duyên trả lời: T7 = 26/9; Present T6 19h-20h; nhà bà cách 20km, UP 7h45-9h45, rời bà 6h30; gửi thể lệ tranh (hạn thật 05/10,
không phải 4/10; A3, khẩu hiệu, không ghi thông tin cá nhân, nộp GV Mĩ thuật). Thêm 3 quy tắc vĩnh viễn vào
`bit-tkb-tuan-chuan.md`: BTVN hàng ngày, ôn tuần Math/Science/English từ tối T6, mọi ôn luyện có game. Thêm ôn UP tối T5 + T6
(trước đó chưa có), tối T7 luôn có học nhẹ. Đính chính mốc tranh 4/10 → 05/10 và UP T7 7h-10h → 7h45-9h45. Game Math/Science/
English Cambridge + Toán VN + Tiếng Việt chưa dựng — chờ Duyên gửi phiếu bài tuần (ưu tiên Math trước T6 17h45).

## [2026-09-24] lint | ĐẢO LẠI đính chính sáng nay: NM = Nhật Minh = Bit — Q1-Q3 LÀ bài của Bit; đánh giá 3 bài

Duyên hỏi lại "chưa có bài nào của Bit là sao?" — mình đã hiểu nhầm "NM/Nhật Minh" là bạn khác dù vault đã ghi Bit tên
thật là Ngô Nhật Minh (log/bit-up-english-tien-do). Sửa lại mục "ingest" cùng ngày: raw, `bit-dgs-tieu-chi-chon-loc-va-luan.md`
(đầu trang, mục 1/5/6b/9, mục 7 viết lại thành đánh giá 3 bài của Bit), `bit-roadmap-on-luyen.md`, `bit-thoi-gian-bieu-hien-tai.md`,
2 index. Kết luận đánh giá: Q3 (Passion) và Q2 mang giọng Bit nhất; Q1 bám mẫu cô, sai đề/độ dài so với form → viết lại;
Community là lỗ hổng chung (cô chấm 4.5/10 ở Q2); Q3 chưa có nhận xét cô; Q3 cần verify "CLB đọc" của DGS. Các dòng
"của NM / không phải Bit" trong mục log 24/9 phía trên là **SAI**, đọc theo mục này. Bài học: gặp viết tắt tên → grep vault
trước khi suy ra đó là người khác.

## [2026-09-24] production | Chỉnh quy tắc ôn tập: cân bằng học – nghỉ, môn trường vs môn trung tâm

Duyên: không bắt buộc mỗi tối học nhẹ. Môn trường: phiếu bài trong ngày + ôn tuần cuối tuần. Môn trung tâm: ôn nhẹ tối hôm học, bài tập hoàn thiện luôn/buổi gần nhất, không dồn tối trước buổi kế. Cập nhật `bit-tkb-tuan-chuan.md` mục 1 + lịch tuần 24-27/9 (bỏ ôn UP tối T5/T6, chiều T7 thêm khoảng nghỉ, vẽ tranh buổi 1 chuyển tối T7-B).

## [2026-09-24] lint | Rút lại nhận định "Q1 của Bit bám mẫu cô / cô chỉ sửa 7 lỗi"

Duyên đính chính: bài mẫu NM/PN của cô Cathy là văn bản cô viết lại **sau khi brainstorm với Bit và Phúc Nguyên**, để demo
cách làm — nội dung là của Bit, không phải template có sẵn; và nhận xét "perfect" trong doc là vòng cuối sau nhiều vòng cô
sửa/bổ sung. Sửa `bit-dgs-tieu-chi-chon-loc-va-luan.md` (mục 1, 7a, 7b, 7c) và roadmap: bỏ "template/trùng mẫu", giữ lại 3 điểm
thật: đề lớp ≠ đề form, chưa có phần Bit góp cho trường (đọc lại: đúng, chưa có câu nào), cần kể lại được khi phỏng vấn.
Các nhận định 22-23/9 "trùng bài mẫu/chép template" (log 2026-09-23, raw 2026-09-23 mục 4) đọc theo mục này.

## [2026-09-24] lint | Q1: sửa lại điểm "số lý do" (3 lý do vs form hỏi 1-2)

Duyên chỉ ra mình lẫn "1-2 đoạn" với "1-2 lý do" và cho rằng không phải "đề khác nhau". Đánh giá lại trong `bit-dgs-tieu-chi-chon-loc-va-luan.md` mục 7c: điểm cần sửa là Bit đưa 3 lý do trong khi form câu 3 hỏi "one or two reasons" (chốt 1 lý do chính + tối đa 1 phụ); giới hạn "1-2 đoạn" là dặn chung của form, nêu riêng. Xác nhận: câu "strong at Maths, weak at English → 70% tiếng Anh" có trong bài Q1 của Bit (không có trong mẫu cô), Duyên sẽ đề xuất Bit bổ sung phần góp cho trường.

## [2026-09-24] production | Tăng tốc luận DGS cuối tuần: mốc hết CN sửa Q2, Q3 + viết Q4; thêm bài tập Văn tồn

Duyên: cuối tuần chấp nhận lịch căng. Thêm slot luận T7 sáng/chiều/tối (B) + CN sáng/20h; bài tập Văn buổi CN 20/9 chưa làm -> CN 8h30; ôn tuần Cambridge xen môn trung tâm; bỏ vẽ tranh CN (dồn 28/9-2/10). Cập nhật `bit-thoi-gian-bieu-hien-tai.md`.

## [2026-09-24] production | Chốt quy trình gửi luận cô Cathy: T7 gửi Q2+Q3, CN sửa lần 2 + gửi Q4; nhắc phiếu bài tối T6

Q2/Q3/Q4 theo thứ tự lớp cô Cathy (bài của Nhật Minh = Bit). Tối CN ưu tiên luận, vẽ sau. Phiếu bài tuần này chưa có -> Duyên gửi tối T6, game dựng sau; Math T6 ôn hỏi-đáp không game. Thêm mục "Nhắc Duyên" ở `bit-thoi-gian-bieu-hien-tai.md`.

## [2026-09-24] production | Q4: buổi gợi mở T5 tối + Bit làm phần đã rõ T6 17h trước Present

Duyên: Q4 cô-Bit đã trao đổi, còn ý chưa rõ, Duyên gợi mở; Bit cần làm 1 phần trước Present T6 19h. T5 slot Chia sẻ = gợi mở Q4; T6 17h00-17h35 Bit làm; BTVN + Math dời 17h35-18h15. Phương án A/B chờ Duyên chốt. Cập nhật `bit-thoi-gian-bieu-hien-tai.md`.

## [2026-09-24] lint | Đọc lại doc nhận xét cô Cathy sau khi Duyên cập nhật

Doc hết đoạn dán lặp/lỗi font; Q2 = Speaking 40/50, heading "Q3_Parsion" = nhận xét bài viết Q2 (41/50). Q3 Passion vẫn chưa có nhận xét riêng. Cập nhật mục 7a + mục 9.6 của trang DGS.

## [2026-09-24] query | Đối chiếu file Q3 Passion với pptx 12 Day Game plan

Đọc lại toàn văn pptx: số Q lớp ≠ số câu form (Q1 Why DGS=câu 3; Q2 story=câu 2; Q3 Family=câu 4; Q4 Difficulties=câu 5; Q5 English=câu 1; Q6 Anything else=câu 6). Q2 "My amazing afternoon" khớp nhánh "a skill you discovered"; Q4 outline khớp. "Q3.Passion" (Dragon Ball) không khớp Q3 pptx (Family) — gần nhất Q6 "Hidden Talents/passion"; heading "Q3_Parsion" trong doc nhận xét có thể là gõ sai "Passion" và nhận xét Q2 bị dán nhầm dưới đó. Thêm mục 7f vào `bit-dgs-tieu-chi-chon-loc-va-luan.md`. Còn thiếu bài: Q3 Family, Q5 English, Q6 Anything else.

## [2026-09-24] ingest | Nhận xét đúng của cô cho Q2, Q3

Duyên dán lại nhận xét (bản trước là version cũ). Q2: B1-, 41/50 (Cognition 9.5, Community 4.5), bỏ mục Speaking 40/50 cũ. Q3 Passion: A2+→B1-, 42/50, cô khen bản sắc cá nhân, Character (tinh thần lạc quan như Goku) và có Community; 5 lỗi ngữ pháp trùng gợi ý của mình. Cập nhật mục 7a/7b/7c/7f/9 trang DGS. Raw 24/9 giữ nguyên (ghi nhận xét bản cũ) — đọc theo mục này. Còn chờ: cô giao Passion cho đề nào.

## [2026-09-24] production | Gợi mở Q4 (covid): bộ câu hỏi theo 3 ký ức của Duyên

Soạn bộ câu hỏi gợi mở cho Duyên hỏi Bit tối T5, lưu tóm tắt ở mục 7d `bit-dgs-tieu-chi-chon-loc-va-luan.md`. Sản phẩm trước Present T6: chọn 1 chuyện chính + mind map 3 nhánh.

## [2026-09-24] production | Chốt phiên: tách trang tiến độ & hỗ trợ luận DGS + commit

Tạo `wiki/cong-viec/bit-dgs-luan-tien-do-va-ho-tro.md` (tham chiếu riêng cho phần luận: mốc Q2/Q3/Q4 hết CN 27/9, quy trình gửi cô Cathy, chất liệu covid, nguyên tắc hỗ trợ, việc chờ phiên sau). Link từ hub Bit + index cong-viec. Lịch tuần giữ ở `bit-thoi-gian-bieu-hien-tai.md`. Chờ Duyên: phương án A/B tối T7, phiếu bài tối T6, lời Bit sau buổi gợi mở, nhận xét cô lần 2.

## [2026-09-25] ingest | Toán MathSpace lớp 5 (folder Bit/Toán_MathSpace, 38 PDF)

Duyên cập nhật folder `Bit/Toán_MathSpace`; đọc giáo trình Quyển 1 (B1-B6) + "Chinh phục kỳ thi", Quyển 2 (B1-B5) + phiếu tăng cường, phiếu cô Yến (Q1 B3/B7, Q2 B5) và đề MathX giữa HK1 (BTVN Q1 B1-B7/Q2 B2-B4 chưa đọc chi tiết — cùng dạng giáo trình). Tạo raw `raw/bit/2026-09-25-mathspace-toan-lop-5-tai-lieu-drive-snapshot.md`, wiki `khai-niem/bit-mathspace-toan-lop-5-dang-bai-va-phuong-phap.md` + `cong-viec/bit-mathspace-tien-do.md`; cập nhật hub Bit + 2 index. Điểm cần xác nhận: lớp của Bit (5G2 cô Yến?), phiếu Q1 B3 ghi "2/7/2026" (suy ra 2/8), nhãn đề "2026-2027" (suy ra thi xuân 2026), nội dung buổi T5 24/9 chưa có tài liệu. Folder rỗng `Toán MathSpace` (trong "2.Tuyển Sinh CLC lớp 6") chưa có file.

## [2026-09-25] ingest | Hồ sơ cá nhân hoá Bit — bổ sung tính cách, sở thích, màu

Duyên chủ động bổ sung (chưa được hỏi trước khi dựng game): 10 tuổi, "Cool Boy" — lạnh lùng nhưng thích chạy nhảy/vui chơi; karate đai nâu 1 chuẩn bị lên đai đen, bóng rổ, bóng đá; siêu yêu Science/khoa học vũ trụ-không gian/Robotics và Game; thích siêu anh hùng, ninja, Pokemon; màu yêu thích **xanh lá, vàng, xanh dương (xanh công nghệ)** — không cam/tím. Cập nhật mục 1 và 6 ở `bit-ke-hoach-thi-lop-6-clc.md`. Áp dụng ngay cho game Toán dựng cùng phiên (palette đổi từ cam/tím sang xanh lá/vàng/xanh dương công nghệ, giữ nguyên khung "Trạm Vũ Trụ" vì khớp đúng đam mê #1 Robotics/vũ trụ).

## [2026-09-25] production | Dựng game "Trạm Vũ Trụ Toán" — 3 trạm/13 đề ôn Toán MathSpace + MathX giữa kì I

Theo skill `game-hoa-bai-hoc`, dùng lại khung "Trạm Vũ Trụ" v2 (đổi màu theo hồ sơ mới của Bit). 3 trạm: (1) Số thập phân & % — 4 đề/40 câu, đáp án lấy từ giáo trình MathSpace Quyển 2 (đã có đáp án) + 1 đề dựa Minitest 17/9 tự giải lại; (2) Đề cương ôn tập giữa kì I (MathX) — 4 đề/50 câu, toàn bộ tự giải (đề cương gốc không kèm đáp án); (3) 5 Đề ôn tập giữa kì I (MathX) — 5 đề/52 câu, toàn bộ tự giải. Bỏ qua ~6 câu OCR vỡ định dạng hoặc cần xem hình vẽ (không suy đoán liều). Publish 1 Artifact duy nhất: https://claude.ai/artifact/9jHLEJoPb8oC6Hsd8iYnJT. Snapshot ngân hàng câu hỏi vào `raw/bit/2026-09-25-toan-mathspace-ngan-hang-cau-hoi-giuaki1.js`. Cập nhật `bit-mathspace-tien-do.md`, `bit-ket-qua-kiem-tra.md` (thêm dòng game + dòng chờ điểm minitest 17/9), hub Bit. **Chưa cập nhật được** Google Sheet "Game Ôn Tập - Bit" trên Drive — session Drive hết hạn giữa phiên (Duyên báo vừa đổi tài khoản) — cần làm ở phiên có Drive kế tiếp.

Duyên phản hồi ngay sau đó: "lần sau nhớ hỏi trước khi tự đi giải nha" — tự giải hàng loạt câu không có đáp án gốc rồi mới báo là sai quy trình, đáng lẽ phải hỏi trước khi bắt tay vào giải. Đã lưu vào memory `feedback_discuss_before_acting.md`.

## [2026-09-26] ingest | Đối chiếu đáp án chính thức MathX — sửa 4 câu sai trong game Toán

Duyên upload 2 file đáp án chính thức (đề cương + 5 đề MathX) lên Drive. Connector MCP Drive vẫn "session expired" không phục hồi được (thử `search_files` nhiều lần, thử gợi ý "nối qua Composio" cũng không có tool riêng để làm việc đó) — chuyển sang đọc qua Google Drive Desktop mount cục bộ tại `G:\My Drive\Bit\...` (tìm ra nhờ xem cách repo "Siêu Thị VietWise" của Duyên kết nối Drive, ở `AI agent/` cùng thư mục cha) — đọc ổn định ngay. Đối chiếu toàn bộ 102 câu ở 2 trạm "Đề cương giữa kì" + "5 đề giữa kì": đề cương (B1-B4, 50 câu) khớp 100% đáp án chính thức; 5 đề (C1-C5, 52 câu) phát hiện 4 câu bị đọc nhầm thứ tự tử/mẫu số phân số lúc OCR ban đầu (6/5↔5/6, 3/4+5/6 thay vì 3/4+6⅕, 9/4×4/3 thay vì 4/9×3/4, 7/3 thay vì 3/7) — sửa cả câu hỏi lẫn đáp án, republish Artifact (version 2, cùng URL). Snapshot mới: `raw/bit/2026-09-26-toan-mathspace-ngan-hang-cau-hoi-giuaki1-v2.js` + `raw/bit/2026-09-26-mathx-dap-an-chinh-thuc-drive-snapshot.md` (bảng đối chiếu chi tiết). Cập nhật hub Bit (thêm ghi chú 2 cách đọc Drive), `bit-mathspace-tien-do.md`. Đề "A4 Tổng hợp" (dựa Minitest 17/9) vẫn chưa có đáp án chính thức, còn là AI tự giải.

## [2026-09-26] production | Quy trình điều phối chiến lược + khung giao tiếp cảm xúc gia đình (bản nháp) + nguyên tắc dự phòng thể thao

Duyên yêu cầu vai trò điều phối rõ ràng (chiến lược → mục tiêu lớn → target chặng → action → lịch,
phân việc Duyên quyết/AI làm/agent nền, tiết kiệm token), thêm thứ tự ưu tiên thể thao (Võ > Bóng
rổ > Piano, không cắt hẳn), ưu tiên giải trường nuôi đam mê Tin học/Scratch, và quy tắc giao tiếp/
cảm xúc mềm giữa Bit-Bool-ba mẹ. Đọc lại toàn bộ hệ thống hiện có trước khi làm — phát hiện phần lớn
pipeline chiến lược→hành động đã tồn tại rải rác (`bit-ke-hoach-thi-lop-6-clc.md`,
`bit-roadmap-on-luyen.md`, `bit-thoi-gian-bieu-hien-tai.md`, `bit-quy-trinh-len-lich-va-muc-tieu.md`)
và mô hình giao agent nền cho việc tra cứu khách quan đã được áp dụng nhiều lần trong log — chỉ
chưa viết tường minh thành quy tắc.

Hỏi Duyên 4 việc trước khi dựng: tên giải "Ngôi sao..." (Duyên nhớ là "Ngôi sao tri thức"/"Star of
Knowledge"), có áp ngay thứ tự ưu tiên thể thao mới không (Duyên: chờ tình huống thật), cách bắt đầu
khung giao tiếp cảm xúc (Duyên: để AI đề xuất khung nháp trước), mức orchestration mong muốn (Duyên:
viết tường minh quy tắc phân việc).

Dựng mới `wiki/quy-trinh/bit-quy-trinh-dieu-phoi-chien-luoc.md` (5 lớp pipeline + phân việc 3 bên +
nguyên tắc escalate, có ví dụ thật trích từ log). Dựng `wiki/quy-trinh/gia-dinh-giao-tiep-cam-xuc.md`
(bản nháp, 6 nguyên tắc dựa trên hồ sơ tính cách Bit đã có, đánh dấu rõ thiếu dữ liệu mức phản ứng
áp lực của Bool — chưa suy diễn). Thêm nguyên tắc dự phòng thể thao (Piano giãn trước → Bóng rổ →
Karate giữ lâu nhất, không cắt hẳn) vào `bit-roadmap-on-luyen.md`, đánh dấu rõ CHƯA áp dụng vào lịch
hiện tại theo đúng quyết định Duyên. Giao 1 agent nền xác minh giải "Ngôi sao tri thức" — kết quả:
KHÔNG có giải tên chính xác này; 2 ứng viên gần nhất là (1) Kỳ thi Học bổng Ngôi Sao Hà Nội (khẩu
hiệu "ngôi sao trí tuệ" — dễ nhầm âm, nhưng là thi học bổng vào 1 trường cụ thể, không phải Tin
học/Scratch) và (2) Hội thi Tin học trẻ toàn quốc (Bảng A tiểu học thi Scratch, đúng hướng đam mê
Bit nhưng tên không giống) — chưa ghi vào wiki, chờ Duyên xác nhận đúng giải nào trước.

Cập nhật hub Bit, hub Bool, `wiki/quy-trinh/index.md`.

## [2026-09-26] lint | Đính chính giải "Ngôi sao..." = English Championship khối 5 (đã có trong vault)

Duyên xác nhận: không phải "Ngôi sao tri thức" — nhớ nhầm sang giải khối 1-4, giải Duyên muốn ưu
tiên thực ra là **English Championship khối 5** (trường Nguyễn Siêu, 12-17/10/2026) — sự kiện này
đã có sẵn trong vault (lịch mốc thi, roadmap chặng 2, master schedule) nhưng chỉ là 1 dòng ngày,
chưa được đánh giá cộng hưởng. Thêm dòng "English Championship khối 5" vào bảng đánh giá cộng hưởng
DGS trong `bit-roadmap-on-luyen.md`: 🟢 rất cao (cùng nhóm với Up English/Speaking). Duyên xác nhận
ngay sau đó: đây là **thi tập thể tại trường, không có format, không có nội dung ôn tập riêng** —
khác hẳn TIMO/ITMC (không phải dạng luyện đề). Sửa lại khuyến nghị: không ôn gì thêm, chỉ cần
**nhắc Bit nhớ lịch** gần ngày thi (12-17/10) để giữ phong độ luyện skill English hiện có và thể
hiện tốt nhất — việc này giao cho skill `bit-lich-trinh` chèn nhắc vào thời gian biểu tuần đó khi
tới lượt.

## [2026-09-27] lint | Cập nhật lịch CN 27/9: Q2/Q3 đã gửi cô, MathSpace bù thay GMA, nghỉ bóng rổ chiều

Duyên báo: Q2, Q3 đã gửi cô (bỏ việc gửi tối CN, chỉ còn Q4); tối T7 26/9 có sự cố "chiến tranh lạnh
gia đình" nên Bit nghỉ buổi MathSpace, học bù sáng CN 8h30-11h00 (thay cho GMA/Luyện Não, GMA nghỉ);
chiều CN nghỉ bóng rổ, giữ Scratch, dời bài tập Văn (buổi CN 20/9 còn nợ) vào chỗ trống chiều. Cũng
xác nhận T7 không hẹn nhà c Ngọc (phương án B). Trước khi sửa, đã hỏi lại giờ học bù cụ thể và gợi ý
Duyên cân nhắc giãn nhẹ 1-2 việc tối nay (đúng nguyên tắc "target vừa phải" mới viết) vì lịch CN vốn
đã dày — Duyên chỉ xác nhận thay đổi giờ học, không yêu cầu giãn thêm nên giữ nguyên các mục còn lại.
Sửa hàng CN 27/9 + mục "⏰ Nhắc Duyên" + "Mục tiêu tuần" mục 1 + "Câu hỏi cần Duyên trả lời" mục 2 +
thêm lịch sử cập nhật lần 8 trong `bit-thoi-gian-bieu-hien-tai.md`. Duyên báo sẽ cung cấp dữ liệu
giải mã gen + lối sống biểu sinh cả gia đình cho 1 phiên phân tích riêng sau — chưa cần làm gì ở
phiên này, ghi nhận để không quên.

## [2026-09-27] production | Chiến lược tổng thể tư duy lại từ đầu (tầng trên cùng)

Duyên yêu cầu bỏ khung cũ, nghĩ lại hoàn toàn dưới góc nhìn chuyên gia; các trang cũ chỉ là tham
khảo. Tạo `wiki/cong-viec/bit-chien-luoc-tong-the.md`. Nhận định chính: (1) "80% học bổng" do Hội
đồng xét theo hồ sơ tài chính gia đình [CT], nên một nửa mục tiêu #1 là việc của ba mẹ và trước giờ
chưa có kế hoạch nào; (2) DGS chọn theo độ phù hợp, ĐGNL chỉ là ngưỡng lọc, nên đòn bẩy lớn nhất là
trải nghiệm thật, đặc biệt Community (điểm yếu 4,5/10) → đề xuất "dự án cộng đồng nhỏ do Bit tự
chọn" gắn Scratch/tiếng Anh, một việc chạm 6 đích; (3) hệ thống đang hết công suất (~20h lớp ngoài
giờ/tuần), nên dùng "ngân sách tải": việc mới phải thay việc cũ; (4) chưa có bài thi thử ĐGNL nào
trước 18/10; (5) mốc hành chính DGS (đăng ký 12/10) chưa ai theo dõi. Kiến trúc mới: cây mục tiêu
A/B/C/D, 5 giai đoạn + 4 cổng quyết định (G4 cần chốt trước ngưỡng tài chính), 3 kịch bản CLC,
chỉ số dẫn trước từng giai đoạn, sổ rủi ro 6 mục, phân model (Opus điều phối / Haiku tra cứu /
Sonnet sản xuất; agent không ghi thẳng vào wiki). Link từ hub Bit + index cong-viec.

## [2026-09-27] production | Chiến lược tổng thể bản 2: CLC là mũi nhọn thứ 2 + trục "Tư duy & Giọng riêng"

Duyên sửa 3 điểm: (1) CLC **không phải dự phòng** mà là mũi nhọn thứ 2, định hướng học khác, chạy
song song với DGS; (2) nhật ký chất liệu nên bắt đầu từ P1; (3) chiến lược còn thiếu phần làm sắc nét
tư duy và nét riêng của Bit, cần luyện tốc độ não bộ (nghĩ nhanh, output nhanh, cấu trúc đúng). Xác
nhận đăng ký online DGS đã xong. Viết lại `bit-chien-luoc-tong-the.md`: bảng so sánh 2 mũi nhọn, tỷ
trọng năng lượng DGS/CLC theo giai đoạn (80/20 → 5/95), 5 cổng (thêm G5 kết quả CLC; G4 xoay quanh
hạn xác nhận/cọc của DGS), chỉ số CLC riêng ở từng giai đoạn; thêm **trục lõi "Tư duy & Giọng riêng"**
(2 khung dùng mọi nơi: "Ý – Vì sao – Ví dụ – Vậy nên" và "Chuyện – Nghĩ – Làm – Học"; Speed Rounds
20s nghĩ/60s nói trong slot luyện não 6h + Chia sẻ, 3 chỉ số độ trễ/đủ khung/dấu vân tay; nhật ký
chất liệu từ P1; "Bit's Take" hằng tuần; kho 5-7 câu chuyện chữ ký; luật giữ giọng). Sổ rủi ro thêm
R5 (DGS đòi cọc trước kết quả CLC), R7 (CLC bị lấn át). Duyên hỏi việc tra học bổng có gồm phong cách
tuyển và "học sinh đáng đầu tư" không → mở rộng đề bài. Chạy 3 agent nền theo phân model: Sonnet (hỗ
trợ tài chính + phong cách tuyển + hạn cọc), Haiku (format ĐGNL), Haiku (lịch thi Tin học/Scratch).

## [2026-09-27] ingest | Kết quả 3 agent: học bổng DGS là need-based, format ĐGNL, lịch thi Tin học

(1) Sonnet: hỗ trợ tài chính DGS Adventure là **theo hoàn cảnh** [CT]; học bổng thành tích John Dewey
(tới 100%) **ghi rõ loại trừ DGS Adventure** — tớ tự WebFetch kiểm tra lại câu trích (trang áp dụng
2025-2026); tuyển sinh không xét kinh tế; không có nguồn nào cho "75-80%"; không có thông tin hạn
xác nhận/cọc; cảnh báo `dgs.org.vn` là Delta Global School (trường khác). Snapshot vào
`raw/bit/2026-09-27-dgs-hoc-bong-phong-cach-tuyen-nghien-cuu.md` (kèm 5 câu hỏi hotline). Kết luận
chiến lược: mức hỗ trợ gần như hoàn toàn do hồ sơ tài chính của ba mẹ; "80%" là tiêu chí gia đình
dùng để chọn trường, không phải chỉ tiêu thành tích của Bit. (2) Haiku: format ĐGNL từ chia sẻ K6-K8
trong vault (Toán ~10 TN + 3 TL; Văn TN + đọc hiểu + viết 7-10 câu; Anh đọc hiểu + 2 bài viết mở, đề
K7 thật) → đưa vào P2 + thẻ Speed Rounds. (3) Haiku: mốc 9-14/11 là vòng trường "Tài năng Tin học
trẻ Quốc tế TP HN" thi IC3 Spark + AI (không phải Scratch) — sửa giả định sai trong chiến lược; sân
Scratch đúng là Hội thi Tin học trẻ Bảng A, mùa 2026 hết hạn, mùa 2027 có thể vòng loại ~12/2026
[SL]. Cập nhật `bit-chien-luoc-tong-the.md` mục 1, P2, P3, sổ rủi ro R4/R5, mục 8-9.

## [2026-09-27] production | Chiến lược bản 2.1: 2 đòn bẩy học bổng, trục lõi phục vụ thi nền, "Game lan toả đam mê", Lịch nhắc

Duyên bổ sung [CS]: hồ sơ tài chính DGS nộp **sau kết quả phỏng vấn**; chi tiêu/quỹ học của gia đình
quyết định chính tỷ lệ hỗ trợ, nhưng ở mức cao trường còn xét độ NÉT/ƯU TÚ của học sinh vì số hồ sơ
rất lớn → sửa kết luận: A2 có 2 đòn bẩy (hồ sơ tài chính + độ nét của Bit qua trục lõi và dự án).
Duyên chọn hoãn câu hỏi hạn xác nhận/cọc tới sau phỏng vấn (G3) và nhờ nhắc lại → thêm mục 10 "Lịch
nhắc Duyên" trong chiến lược, và sửa skill `bit-lich-trinh` (đọc trang chiến lược làm nguồn #0, chép
mục nhắc tới hạn vào "⏰ Nhắc Duyên" mỗi tối CN). Duyên duyệt trục lõi. Thêm mục 3.4: KET/PET, học
kỳ, Cambridge, Checkpoint được phục vụ bằng cách đổi thẻ Speed Rounds sang đúng dạng đề 2 tuần trước
mỗi kỳ (thêm "khung Toán": Đề hỏi gì → Làm thế nào → Vì sao → Kiểm tra), phần kiến thức do lớp sẵn có
gánh. Thêm mục 3.5 dự án "Game lan toả đam mê" (gợi ý gốc bản 1: Bit làm game Scratch về điều mình mê,
dạy người khác, giới thiệu bằng tiếng Anh) với 3 hướng cho Bit chọn: game dạy em Bool / CLB mini ở
lớp / game truyền thông điệp.

## [2026-09-27] ingest | Giải mã gen (GMG) cả gia đình — 11 hồ sơ, chủ đề gom nhóm mới "gen"

Duyên xin ingest toàn bộ dữ liệu giải mã gen từ folder Drive "Giải mã gene" trên tài khoản
**ngohoangthanhp2@gmail.com** (khác tài khoản Drive công ty đang dùng cho các chủ đề khác). Kết nối
Drive này lần đầu qua Composio (dùng lại repo "Siêu Thị VW Online AI agent" đã có sẵn tích hợp
Composio), tạo entity riêng `duyen-personal-drive` (tách biệt hoàn toàn entity `vietwise` của công
ty) — xem hướng dẫn kết nối trong [gen.md](gen.md). Chốt tổ chức theo "chủ đề gom nhóm" (không lập
sub-brain riêng): `raw/giai-ma-gen/<người>/`, trang wiki tiền tố `gen-*.md`, hub `wiki/gen.md`.

6 agent chạy song song, mỗi agent 1-3 người: Ông ngoại+Bà ngoại, Bác Thủy+Đan Anh, Duyên, Thành,
Bit+Bool, Ngọc+Minh+Minh Khôi — tổng 11 hồ sơ. Đọc đầy đủ "Danh sách gen"/"Bản đồ lối sống"/transcript
tư vấn; các báo cáo gen thô cực nặng (G-Pro/G-Stroke/G-Sleep/Genetica Kid đầy đủ, 80-90MB/người) và
audio/video chỉ catalog link, không tải nội dung. Cập nhật thêm mục "Khái niệm" của hub
[bit.md](bit.md) và [bool.md](bool.md) (Nhật Minh = Bit, Nhật Linh = Bool trong dữ liệu Drive).

Phát hiện đáng chú ý cần Duyên lưu ý: Ông ngoại có nhiều chỉ số sức khoẻ bất thường thật + gen nguy
cơ phình mạch não (chưa có MRI/CT sọ não); Duyên có G-Stroke 8/73 gen bất lợi 0 gen bảo vệ (đột quỵ)
+ thiếu máu thiếu sắt kéo dài 2 năm khám; Thành + Bác Thủy đều có đột biến ALDH2 (Asian Flush). Xác
nhận nickname "Mỡ" = Minh Khôi (2 agent độc lập cùng kết luận từ đối chiếu file/transcript). Phát
hiện mâu thuẫn tên giữa 2 nhánh (coach gọi nhầm Bác Thủy là "Ngọc" và gọi mẹ Minh Khôi là "Thủy") —
chưa xác minh được, ghi câu hỏi mở trong [gen.md](gen.md) mục "Ghi chú/câu hỏi mở". Cũng phát hiện 1
báo cáo "lối sống theo gen" của Đan Anh có genotype sai lệch so với báo cáo gen thật cùng người —
nghi vấn chất lượng dữ liệu của thương hiệu coaching đó, đã ghi rõ trong [[gen-dan-anh]].

Sự cố vận hành: 1 agent lỡ cài Composio + tạo file `.env` (chứa API key) ngay trong repo DUYÊN'S
BRAIN thay vì dùng venv/config sẵn có của repo "AI agent" — đã phát hiện và dọn sạch (`.env` chưa bị
git track/commit nên không rò rỉ) trước khi commit. Rút kinh nghiệm: lần sau ingest qua Composio,
nhắc rõ hơn trong prompt agent là dùng NGUYÊN VẸN python/venv của repo khác, không tự cài gì vào vault.

## [2026-09-27] production | Thiết lập Composio để ghi Google Sheet khi connector MCP lỗi

Connector Drive MCP vẫn "session expired" không phục hồi được. Duyên tham chiếu phiên "Gia đình giải
mã gen" (project riêng `LIFEAI's BRAIN/Song-thuan-gene`) đã dùng Composio SDK để nối Drive/Sheets —
copy nguyên khung `config/composio.py` từ project "AI agent" (Vietwise, bản gốc có sẵn cả GOOGLESHEETS),
đổi `ENTITY_ID` thành `duyen-brain`, dùng lại `COMPOSIO_API_KEY` đã có. Thêm `requirements.txt`
(`composio==0.21.1`, `python-dotenv`), `.env` (gitignore), `.gitignore` thêm dòng loại trừ +
cảnh báo không xoá 3 file này khi dọn dẹp (đã bị 1 phiên song song `git clean` mất 1 lần giữa chừng,
phải tạo lại). Duyệt OAuth 2 lần cho GOOGLESHEETS mới thành công (2 lần đầu "hết hạn vì chưa hoàn tất
trong 10 phút" — nghi do màn cảnh báo "unverified app" của Google cần bấm thêm Advanced). Xác nhận
account nối đúng `ngohoangthanhp2@gmail.com`. Dùng `GOOGLESHEETS_BATCH_UPDATE` thêm dòng game Toán
("Trạm Vũ Trụ Toán") vào Sheet "Game Ôn Tập - Bit" (tab "Untitled", A4:D4, công thức HYPERLINK) —
đã đọc lại xác nhận công thức tính đúng. Cập nhật `wiki/bit.md` mục "Nguồn Drive" (thêm cách 3).

## [2026-09-27] production | Tiếp nhận bàn giao "CHIẾN LƯỢC DGS và thi CLC_Step 1" + lịch tuần 28/9-4/10

Phiên mới tiếp nhận bàn giao qua tin nhắn chéo phiên (không tạo file bàn giao, theo tiền lệ). Duyên
chốt: chạy song song 3 việc — (a) thẻ Speed Rounds #1 và (c) đề thi thử ĐGNL giao agent Sonnet chạy
nền (đầu ra ở scratchpad, phiên chính duyệt trước khi đưa vào vault); (b) lịch tuần do phiên chính
chạy skill `bit-lich-trinh`. Duyên báo: Q4 chưa gửi cô sáng CN, Bit đang làm tối 27/9, gửi cô tối
nay; **Duyên lo ảnh 4x6**; nội dung MathSpace học bù 27/9 sẽ gửi sau để dựng game; commit a2df834
chưa push, push khi xong việc ở phiên này.

Lịch tuần ([[bit-thoi-gian-bieu-hien-tai]] lần 9): giai đoạn P1 🔴🔴, lần đầu skill đọc trang chiến
lược + mục Lịch nhắc. 6 slot luận (chủ yếu 16h40 sau BTVN + cuối tuần) cho sửa Q4 + 3 câu form còn
lại (câu 4 Family's story, câu 1 English journey, câu 6 Anything else); tranh T2/T4/T6, dự phòng T7;
Speed Rounds + nhật ký chất liệu vào slot sẵn có; ôn tuần Cambridge dời hẳn T7-CN. Câu hỏi chờ
Duyên: tranh tối 26/9 đã làm gì; GMA + bóng rổ CN 4/10; nội dung cô giao ở Present T2; số liệu câu 1.
Trang chiến lược: đánh dấu mục nhắc 28/9 + quyết định số 3 (ảnh 4x6) = Duyên phụ trách.

## [2026-09-27] production | Game "Người Bạn Bí Ẩn — Tuần 3" (Bool, English)

Duyên gửi 4 phiếu mới trên Drive (`Bool/2CI3/`): 3 trang worksheet Week 3 đã làm+chấm 22/9
(`E_W3_22092026_1/2/3.jpg`) + bảng KTT khối 2CI tuần 3 (`Eng_KTT_Tuần 3 27092026.png`), yêu cầu
tổng hợp và dựng game ôn tập. Đọc trực tiếp cả 4 ảnh qua Read tool (không qua OCR) + đọc lại
Cambridge Workbook Stage 2 tr.32-36 (mục 2.5/2.6/2.7, đọc được vì Workbook 43MB dưới ngưỡng 100MB,
khác Learner's Book 240MB vẫn không đọc được). Trước khi dựng game, hỏi Duyên 3 quyết định (theo
[[feedback_discuss_before_acting]]): (1) có đưa mục 2.6 "A lot of kids" vào không — mục này 21/9
từng bị chủ động bỏ qua vì chưa chắc trong phạm vi thi; (2) có đưa từ vựng "nơi chốn trong thị
trấn" (không thuộc Unit 2 chính thức) vào để học không; (3) tạo artifact riêng hay gộp vào "Nữ
Hoàng Unit 2" cũ. Duyên chọn: đưa cả 2.6 và từ vựng nơi chốn vào ("việc học không phải chỉ để con
đi thi"), và tạo **artifact riêng** để dễ phân biệt 2 game.

Dựng game [Người Bạn Bí Ẩn — Tuần 3](https://claude.ai/artifact/KNUpjaJ6ADrpjo9vn3BBUy) — tái dùng
nguyên khung kỹ thuật (CSS/JS) của "Nữ Hoàng Unit 2" (đọc lại qua Artifact tool action "read") để
giữ đúng cơ chế đã kiểm chứng (lưu tiến độ localStorage, lịch sử không ghi đè, nút sao chép kết
quả, pháo hoa/confetti khi xong) nhưng viết nội dung hoàn toàn mới: 5 trạm, 46 câu tự soạn (Ga Tàu
Thị Trấn, Trạm Bệnh Viện & Thú Y, Núi Từ Mới, Hành Tinh Xanh, Tháp Viết Thư Bí Ẩn) theo chủ đề hành
trình viết thư cho "người bạn chưa quen" (gắn mẫu thư "Dear unknown friend" của bài 2.6). Snapshot
data + nguồn vào `raw/bool/2026-09-27-tuan3-english-ngan-hang-cau-hoi-nguoi-ban-bi-an.js` và
`raw/bool/2026-09-27-tuan3-ktt-va-worksheet-drive-snapshot.md`. Cập nhật
[[bool-tu-vung-ngu-phap-unit2-tieng-anh]] (mục 6b/6c từ vựng mới + mục 6.5 lỗi is/are mới phát
hiện), [[bool-on-thi-progress-check-unit2-tieng-anh]], [[bool-ket-qua-kiem-tra]], `wiki/bool.md`.

Đã cập nhật Sheet Drive "Game Ôn Tập - Bool" (tạo file mới thay thế, id đổi thành
`1kPvGq0wFt-Bi2NQdOvm4Dta01IPOBPlY8zzW8rQWwl4`, xác minh lại công thức HYPERLINK tính đúng qua
`download_file_content` text/csv) — gồm cả 2 game, cập nhật id mới vào `wiki/bool.md`.

Còn treo: chưa có phản hồi độ khó/kết quả chơi từ Duyên/Bool cho cả 2 game.

## [2026-09-27] lint | Sửa link chết game "Trạm Vũ Trụ Toán" (MathSpace, Bit)

Duyên báo link Artifact game Toán MathSpace không mở được. Kiểm tra bằng `Artifact read` (báo "not
found") và `Artifact list` (không có trong danh sách sở hữu) xác nhận: link cũ
`https://claude.ai/artifact/9jHLEJoPb8oC6Hsd8iYnJT` (ghi trong wiki là đã publish + republish version 2
ngày 25-26/9) **chưa từng thực sự tồn tại** — nhiều khả năng lệnh publish/republish ở phiên trước lỗi
âm thầm mà không bị phát hiện vì không verify lại sau khi publish. Dựng lại game từ 2 file snapshot có
sẵn trong `raw/bit/` (khung engine `2026-09-22-tram-vu-tru-engine-skeleton-v2.html` ghép với ngân hàng
câu hỏi đã sửa đúng `2026-09-26-toan-mathspace-ngan-hang-cau-hoi-giuaki1-v2.js`, không cần soạn lại nội
dung) — publish thành Artifact URL mới: https://claude.ai/artifact/NDPeeJqpsyJK1ktbJEsAy4. Cập nhật
link mới vào [[bit-mathspace-tien-do]], [[bit-ket-qua-kiem-tra]], và Google Sheet "Game Ôn Tập - Bit"
trên Drive (qua Composio `GOOGLESHEETS_BATCH_UPDATE`, verify lại bằng `GOOGLESHEETS_BATCH_GET` với
`valueRenderOption:'FORMULA'` — đọc đúng công thức HYPERLINK, không chỉ tin text hiển thị). Bài học
áp dụng cho mọi game sau này (ghi vào skill `game-hoa-bai-hoc`): sau khi publish/republish Artifact,
verify lại bằng `Artifact list` hoặc mở thử link trước khi báo Duyên là xong.

## [2026-09-27] lint | Hồ sơ cá nhân hoá của Bit + âm thanh nền bắt buộc cho mọi game

Duyên cung cấp thông tin cá nhân hoá của Bit (nối tiếp việc sửa link ở trên): màu yêu thích (xanh
lá, vàng, đỏ, xanh dương), cá tính "cool boy", chủ đề/nhân vật yêu thích (Dragon Ball, Ninjago —
đặc biệt thích Lloyd/Ninja Xanh Lá, Pokémon), sở thích vũ trụ/không gian và Robotic. Dựng trang dùng
chung mới [[bit-ho-so-ca-nhan-hoa]] (khai-niệm), link từ `wiki/bit.md` và `wiki/khai-niem/index.md`
— nguyên tắc dùng: xài linh động, đổi theme/icon giữa các game, không cố định mãi 1 chủ đề.

Đồng thời Duyên yêu cầu thêm **âm thanh nền để kích thích thính giác**, áp dụng cho mọi game từ nay.
Dựng khung engine mới `raw/bit/2026-09-27-tram-vu-tru-engine-skeleton-v3.html` (SUPERSEDES v2, dùng
Web Audio API thuần — không cần file âm thanh ngoài): module `Sound` gồm nhạc nền 8-bit lặp nhẹ (bắt
đầu sau cú chạm đầu tiên vì trình duyệt chặn autoplay), hiệu ứng đúng/sai/hoàn thành đề, nút bật/tắt
🔊/🔇 trong HUD (nhớ lựa chọn qua `localStorage` key `game_audio_muted_v1`, dùng chung mọi game).
Ghi yêu cầu này thành bắt buộc ở skill `game-hoa-bai-hoc` bước 6, và trỏ bước 2 sang trang hồ sơ cá
nhân hoá mới.

Áp dụng luôn cho game gần nhất: republish "Trạm Vũ Trụ Toán" (cùng URL
https://claude.ai/artifact/NDPeeJqpsyJK1ktbJEsAy4, giữ nguyên `STORAGE_KEY` nên không mất lịch sử
chơi cũ của Bit) bằng engine v3 — đã verify lại bằng `Artifact read` sau khi publish, nội dung câu
hỏi + module `Sound` đều đúng. Cập nhật [[bit-mathspace-tien-do]] mục Lịch sử.

## [2026-09-27] production | Speed Rounds #1 thành game lật thẻ + bản in 2 mặt; bộ thiết kế game dùng chung cho Bit

Duyên duyệt 36 thẻ Speed Rounds, yêu cầu làm thành game lật thẻ (mặt trước câu hỏi, mặt sau gợi ý
cho ba mẹ — dạng "câu trả lời tốt thường có gì" + câu đào sâu, **không** phải đáp án mẫu để giữ luật
giữ giọng) và bản in 2 mặt. Sản phẩm: `production/bit-speed-rounds-game.html` (Artifact
https://claude.ai/artifact/4hKYKrLyDxdZpXHvt8iacM), `bit-speed-rounds-ban-in.html/.pdf` (A4, 9
thẻ/tờ, mặt sau đảo cột để lật cạnh dài), dữ liệu chung `bit-speed-rounds-data.js`. Duyên góp ý 3
vòng: thêm icon sở thích + âm thanh (→ linh vật mỗi nhóm, XP lên đai Karate, nhạc 8-bit tự hạ khi
Bit nói); tab bộ thẻ chỉ hiện 12 thẻ (lọc nhiều-chọn gây hiểu nhầm → luôn hiện đủ 36, lọc 1-chọn rút
thẻ ngay); không chọn được riêng nhóm "Vì sao DGS" (đã sửa). Cơ chế mở khoá thẻ theo tiến độ: đề xuất
rồi gác lại (mâu thuẫn với nhu cầu chọn nhóm tự do).

Tổng hợp thành **bộ thiết kế game dùng chung** theo yêu cầu Duyên: mục mới trong
[bit-ho-so-ca-nhan-hoa](khai-niem/bit-ho-so-ca-nhan-hoa.md) (sở thích đời thật + bảng chốt màu/font/
icon/lên cấp/âm thanh/điều hướng) + code `production/bit-game-kit.js`. Ghi nhận: Speed Rounds dựng
trước khi thấy trang hồ sơ (tạo cùng ngày ở phiên khác) nên có 2 màu nhóm ngoài 4 màu Bit thích.

Đề thi thử ĐGNL: Duyên hỏi căn cứ → trả lời nguồn (thông báo chính thức + sheet phụ huynh đề K7 +
ghi chép offline của Duyên) và thừa nhận chưa research web; phát hiện ghi chép của Duyên nói Văn có
dạng tưởng tượng (lệch với lần sửa trước). Giao agent Sonnet research đề DGS trên web (đang chạy).

## [2026-09-27] production | Bảng màu Bit (bàn giao) + đề thi thử ĐGNL lần 3 tạm chốt

Tách mục "Bảng màu Bit" riêng trong [bit-ho-so-ca-nhan-hoa](khai-niem/bit-ho-so-ca-nhan-hoa.md):
vai trò từng màu (nền đêm vũ trụ, vàng năng lượng làm nhấn, 4 màu Bit thích cho chủ đề, mặt giấy cho
ba mẹ), 5 quy tắc phối (nền tối, 2-3 màu chủ đạo/game, dạng phát sáng, tránh hồng/pastel). Đề thi thử
ĐGNL lần 3 (đối chiếu thêm ghi chép offline của Duyên + research web — không có đề thật công khai,
lưu `raw/bit/2026-09-27-dgs-dgnl-de-thi-nghien-cuu-web.md`); tự nâng độ khó 2 câu Toán tư duy. Duyên:
"tạm vậy đã" — chưa có cách biết đề sát tới đâu.

## [2026-09-27] lint | Áp BitKit (bàn giao "CHIẾN LƯỢC DGS và CLC_Step 1") vào game Toán MathSpace

Duyên phản hồi game "Trạm Vũ Trụ Toán" (vừa sửa link chết + thêm âm thanh ở 2 mục log phía trên)
màu nền "già", icon chưa cập nhật — yêu cầu tham chiếu bộ icon/màu/cá tính đã chốt ở bàn giao phiên
"CHIẾN LƯỢC DGS và CLC_Step 1" (chính là bộ **BitKit**, `production/bit-game-kit.js`, xem
[[bit-ho-so-ca-nhan-hoa]] mục "Bộ thiết kế game dùng chung" — phiên đó dựng ở game Speed Rounds #1
song song, engine "Trạm Vũ Trụ" chưa kịp cập nhật theo).

Dựng khung engine `v4` (`raw/bit/2026-09-27-tram-vu-tru-engine-skeleton-v4.html`, SUPERSEDES v3):
đổi bảng màu `:root` + font sang đúng `BitKit.PALETTE`/`FONTS` (nền `#12132b`, nhấn vàng năng lượng
`#ffc940`, 4 màu Bit thích cho chủ đề), icon subject/station đổi từ emoji sang SVG `BitKit.icon()`,
và **bỏ hẳn module `Sound` tự viết riêng của v3** để dùng thẳng `BitKit.Sound` (nhúng
`bit-game-kit.js`, 2 nút riêng nhạc nền/hiệu ứng như Speed Rounds #1) — tránh mỗi engine tự chế 1
bản âm thanh riêng không đồng bộ. Áp dụng cho "Trạm Vũ Trụ Toán": icon planet/compass/rocket + màu
xanh dương/xanh lá/vàng cho 3 trạm, republish **cùng URL** (version 3, giữ `STORAGE_KEY`), lần này
publish kèm `production/bit-game-kit.js` làm file phụ (`files`) — verify lại bằng `Artifact list`
(2 file: `index.html` 66KB + `bit-game-kit.js` 13KB). Cập nhật [[bit-mathspace-tien-do]],
[[bit-ho-so-ca-nhan-hoa]] mục "Âm thanh", và skill `game-hoa-bai-hoc` bước 6 (dùng `BitKit.Sound`
cho game của Bit thay vì tự viết).

## [2026-09-28] ingest | Gốc rễ DGS: người sáng lập, chữ "Delta", mô hình Riverdale, quỹ học bổng

Duyên yêu cầu bỏ thông tin bề nổi, tìm người đằng sau DGS; đính chính DGS = **Delta Global School**
(các phiên trước loại dgs.org.vn vì tưởng trường khác — sai; DGS Adventure là chương trình của DGS
đặt tại cơ sở The Dewey Schools). Agent Sonnet nghiên cứu → phiên chính tự kiểm 3 nguồn then chốt
(trang lịch sử dgs.org.vn, hồ sơ tuyển Hiệu trưởng sáng lập ISS 2018 đọc trực tiếp, ProPublica).
Phát hiện chính: nhà sáng lập David Sonnenberg (gia đình Hunter Douglas) + Ms. Nga Tran; **"delta" =
"transformative growth … in young people from different backgrounds"**; mô hình gốc Riverdale Country
School (giáo dục nhân cách, Dominic Randolph); cam kết hỗ trợ tài chính 50% học sinh. Hạ mức tin:
quỹ Sunny Mountain nuôi DGS chỉ là [SL] (hồ sơ thuế không ghi bên nhận). Raw:
`raw/bit/2026-09-28-dgs-delta-nguoi-sang-lap-mo-hinh-nghien-cuu.md`; wiki mới
[bit-dgs-goc-re-truong](khai-niem/bit-dgs-goc-re-truong.md) (kèm hàm ý: Bit kể "delta" của mình);
link từ hub Bit + trang chiến lược. Lưu memory: research gốc rễ, không bề nổi. Chờ Duyên: khung giá
trị Vietwise/"châu ngọc" để đối chiếu.

## [2026-09-28] lint | Đúc kết skill `game-hoa-bai-hoc` từ phiên dựng "Người Bạn Bí Ẩn - Tuần 3"

Kết phiên, bổ sung 4 điểm vào skill dựa trên bài học thực tế của phiên trước (27/9, game Tuần 3
Bool): (1) bước 1 — mặc định phủ đủ kiến thức đã dạy thật (có nguồn xác nhận) thay vì tự loại vì
"chưa chắc thi", tham chiếu memory `feedback_learning_beyond_test`; (2) bước 2b mới — giới hạn kỹ
thuật Read tool (PDF >100MB không trích xuất được text bất kể `pages` range; ảnh .jpg/.png đọc
thẳng đáng tin hơn OCR Drive); (3) bước 6 — ngoại lệ khi Duyên muốn artifact riêng thay vì gộp vào
game cũ (vẫn đọc lại khung CSS/JS cũ để tái dùng, nhưng localStorage key + nội dung mới, publish
không kèm `url`); (4) bước 9 — cách xử lý khi `create_file` lên Drive làm mất dấu tiếng Việt giữa
câu (trash + gọi lại là hết, không cần đoán sửa tay).

Cũng lưu 3 memory mới trong phiên đó: "Rainbow" = Bool (tên lạ xác định qua đường dẫn Drive thật,
không có trong vault trước đó), xưng hô luôn "tớ/cậu" (từng lỡ đổi sang "chị/em"), và học không chỉ
để đi thi (ưu tiên phủ kiến thức hơn phạm vi thi hẹp).

## [2026-09-28] production | Khởi động dòng Game Tác tạo: kiến trúc, lộ trình, tài liệu chiến lược v1, đặc tả 2 game mẫu

Duyên giao vai điều phối: xây lộ trình chiến lược "game Tác tạo" (sáng Tác → Tạo thành quả; có input
là có output), cá nhân hoá, chuyên môn hoá theo lĩnh vực, tự nâng trình, lồng giá trị sống theo bộ
Vietwise; thử Bit/Bool → nhân rộng bạn bè, Minewise. Điều phối theo tầng model: Haiku kiểm kê tài sản
game trong vault; Sonnet nghiên cứu khung (constructionism, Leitner/85%, CASEL, SDT) có nguồn; Sonnet
viết wiki + nháp production; Sonnet trích nguyên liệu MathSpace/Bool tuần 3; điều phối viên (Opus)
thiết kế kiến trúc, xử lý 2 xung đột (XP đai Karate vs động lực nội sinh → đai chỉ lên khi thành thạo
+ Bộ sưu tập tác phẩm; Elo vs Leitner → Leitner trước, Elo khi nhân rộng), viết đặc tả game mẫu.
Quyết định Duyên chốt: Luyện luôn có đáp án; Tạo không chấm, luôn ghi nhận tích cực 3 ý; giá trị sống
lồng qua Soi ở bài có chất liệu; vỏ thưởng đổi theo môn và theo người; TRAO 4 cấp bước ra đời thực,
không đổi lấy điểm. Game mẫu: Bit Toán MathSpace, Bool Tiếng Anh.
Trang mới: hub [game-tac-tao](game-tac-tao.md), [khái niệm](khai-niem/game-tac-tao.md),
[khung lý thuyết](khai-niem/game-tac-tao-khung-ly-thuyet.md), [kiến trúc](khai-niem/game-tac-tao-kien-truc.md),
[lộ trình](cong-viec/game-tac-tao-lo-trinh.md), [đặc tả game mẫu](cong-viec/game-tac-tao-dac-ta-game-mau.md);
production `production/game-tac-tao-chien-luoc-v1.md`, đưa lên doc chia sẻ
https://claude.ai/code/artifact/e7c0931c-ffe8-4fd1-ae9c-c7f21b62c1db. Chờ Duyên: tài liệu Tác tạo +
bộ giá trị Vietwise, Minewise là gì, sở thích thêm của Bool, 4 điểm chốt đặc tả, điểm minitest Toán 17/9.

## [2026-09-30] lint | Đóng phiên "tiếp nhận bàn giao CHIẾN LƯỢC DGS Step 1" — đồng bộ tri thức

Rà và sửa các claim cũ còn sót: trang chiến lược (§8 thêm 4 lượt agent 27-28/9; §9 thêm 2 quyết định
chờ Duyên: ngày làm đề thi thử, khung giá trị Vietwise; §10 thêm nhắc 5/10 nộp tranh + luận viết tay,
10/10 đề thi thử; P1/P2 gắn link game thẻ + đề thi thử); roadmap (mốc 9-14/11 là IC3 Spark + AI không
phải Scratch, P1-P5 thay 8 chặng/"Check #" khi mâu thuẫn); TKB chuẩn (sửa tên mốc 9-14/11); thời gian
biểu (link game + đề); tiến độ luận (trạng thái Q2-Q4 + 3 câu form tuần này, link gốc rễ DGS); mục
lục khái niệm (trang gốc rễ DGS, bộ thiết kế game). Việc treo chuyển sang phiên sau: Q4 đã gửi cô
chưa; 4 câu hỏi lịch tuần; ngày thi thử; khung Vietwise; lịch tuần 5-11/10 (tối CN 4/10).

## [2026-09-30] lint | Phát hiện + vá lỗ hổng "giá trị màu có, kỹ thuật thể hiện thiếu" (game Bit)

Duyên phản hồi game của Bit trông đơn điệu hơn hẳn game Bool dù cả hai đều đã cung cấp màu yêu
thích. Đối chiếu code thật (Artifact `read`) của "Trạm Vũ Trụ Toán" (Bit) và "Nữ Hoàng Unit 2"
(Bool): `BitKit.PALETTE` có đủ 8 màu (ngang Bool), nhưng game Bit chỉ tô phẳng viền/chữ — bỏ qua kỹ
thuật "phát sáng" (gradient nền nhiều lớp + box-shadow glow) mà [[bit-ho-so-ca-nhan-hoa]] đã ghi từ
27/9 (quy tắc phối #3) nhưng chưa từng được đúc thành code/checklist bắt buộc, nên bị bỏ qua khi
dựng game. Đã vá: thêm `BitKit.hexA/glowShadow/spaceGlowBg` vào
[production/bit-game-kit.js](../production/bit-game-kit.js); thêm mục bắt buộc + cách verify vào
bước 6 skill [`game-hoa-bai-hoc`](../.claude/skills/game-hoa-bai-hoc/SKILL.md); ghi rõ trong
[[game-tac-tao-kien-truc]] rằng bộ giao diện dùng chung Chặng 2 phải kế thừa cả tầng giá trị (màu)
lẫn tầng kỹ thuật (glow), không chỉ tầng giá trị. **Bài học chung** (đưa vào CLAUDE.md gốc mục
"Đóng gói tri thức mới" cùng ngày): tri thức kiểu "cách làm/kỹ thuật" nằm im trong 1 trang wiki mô
tả dễ bị bỏ qua — phải đúc thành code dùng chung + checklist bắt buộc trong skill kèm bước verify
bằng cách đọc lại sản phẩm thật, không chỉ tin đã áp dụng. Game "Trạm Vũ Trụ Toán" hiện tại **chưa
được retrofit** lại với kỹ thuật glow (ngoài phạm vi lần này, để hỏi Duyên riêng).

## [2026-09-30] lint | Phát hiện Bool cũng thiếu "tầng 2" — đúc bool-game-kit.css

Duyên chỉ ra: cách tạo màu của Bit (BitKit, code dùng chung) và Bool đang không giống nhau, dù cả 2
đều ra kết quả đẹp ("Nữ Hoàng Unit 2" và "Người Bạn Bí Ẩn — Tuần 3" đều được khen "màu sắc rất bắt
mắt"). Đối chiếu code thật của cả 2 game Bool: `:root` và toàn bộ class CSS **giống hệt nhau** — xác
nhận nguyên nhân đẹp đồng nhất là do agent **đọc lại Artifact cũ rồi chép tay CSS** mỗi lần dựng game
mới, không phải từ 1 file kit dùng chung như Bit. Đã vá: đúc nguyên khối CSS đã kiểm chứng thành
[production/bool-game-kit.css](../production/bool-game-kit.css); thêm mục "Bộ thiết kế game dùng
chung" vào [[bool]] (bảng màu hex + kỹ thuật, đối chiếu song song với Bit); cập nhật bước 6 skill
`game-hoa-bai-hoc` — Bool giờ nhúng thẳng kit CSS, không đọc lại Artifact cũ để chép CSS nữa (chỉ đọc
lại khi cần chép nội dung câu hỏi/icon); thêm nguyên tắc "đúc kit ngay khi Duyên xác nhận đẹp lần
đầu, không đợi tới lần 2" vào cả SKILL.md và [[game-tac-tao-kien-truc]] — vì Bool mất từ 28/9 tới
30/9 (2 game, 1 lần khen) mới được đúc, đúng kiểu "rơi rớt" mà cơ chế "Đóng gói tri thức mới" (thêm
cùng ngày, xem [CLAUDE.md](../CLAUDE.md)) muốn tránh.

## [2026-09-30] production | Đúc skill `dung-bo-thiet-ke-game` — kế thừa quy trình dựng bộ màu

Duyên yêu cầu đúc thành skill quy trình vừa làm 2 lần liên tiếp (BitKit, bool-game-kit.css) để tái
dùng cho người chơi mới sau này thay vì lặp lại "phát hiện thiếu rồi mới vá". Tạo
`.claude/skills/dung-bo-thiet-ke-game/SKILL.md`: 8 bước (thu thập hồ sơ → chọn JS tham số hoá hay
CSS cố định → viết đúng 4 kỹ thuật phát sáng đã kiểm chứng → lưu file `production/` → ghi vào trang
hồ sơ người chơi → trỏ vào checklist `game-hoa-bai-hoc` bước 6 → verify bằng sản phẩm thật → ghi
log), trigger khi có người chơi mới đủ hồ sơ, hoặc người chơi đã có sản phẩm đẹp nhưng chưa có kit
(dấu hiệu rơi rớt), hoặc Duyên yêu cầu trực tiếp. **Phản ánh vào mọi nơi liên quan** để không nằm im
một mình: `game-hoa-bai-hoc` SKILL.md bước 2 (trỏ tới khi thiếu kit) + bước 6 (trỏ tới thay vì lặp
lại mô tả kỹ thuật); [[bit-ho-so-ca-nhan-hoa]] + [hub Bool](../wiki/bool.md) (mỗi trang thêm 1 câu
trỏ ngược lại skill); [[game-tac-tao-kien-truc]] (kit Chặng 2 nên dùng thẳng skill này); CLAUDE.md
mục "Đóng gói tri thức mới" (thêm nguyên tắc: 1 kỹ thuật lặp lại ≥2 lần cho nhiều đối tượng khác
nhau thì đáng đúc thành skill riêng, không phải mọi tri thức tầng 2/3 đều cần).

## [2026-09-30] production | Game "Ngân Hàng Vũ Trụ" — Tỉ số % Chuyên đề 2 (Bit), thêm câu tự điền/tự luận

Duyên cập nhật sách bài tập riêng Chuyên đề 2 (46 trang, folder Drive mới), yêu cầu ra bộ đề ôn tập
kết hợp phần % đã ingest trước đó, có cả câu tự điền kết quả và câu tự luận (viết từng bước) kèm đề
xuất cách chấm. Trích xuất PDF bằng agent nền (agent thực ra hoàn thành và gửi báo cáo đầy đủ, dù bị
gắn nhãn "failed" ở bước sau vì hết hạn mức phiên) — phát hiện: 46 trang chia 3 phần, Bài 1-20 Bit đã
làm đúng 100% (đối chiếu đáp án chính thức), "Chinh phục kỳ thi" 1.1-1.42 gần như trống (~37/42 câu),
"Nâng cao khó" 2.1-2.27 trống hoàn toàn — 2 phần sau là kho ôn tập giá trị nhất, chưa từng luyện qua.

Theo yêu cầu Duyên, dựng **game RIÊNG** ("Ngân Hàng Vũ Trụ") thay vì mở rộng "Trạm Vũ Trụ Toán" cũ
(tránh tốn token đọc lại nguyên Artifact cũ ~30-60K token chỉ để merge) — kế thừa tri thức % đã ingest
(đúc lại đề cũ thành đề khởi động P0) + toàn bộ nội dung mới (P1-P7, 8 đề/72 câu). Đúc khung engine
**v5** (SUPERSEDES v4, `raw/bit/2026-09-30-tram-vu-tru-engine-skeleton-v5.html`): thêm 2 helper
`mkFill()` (tự điền, so khớp chuỗi đã chuẩn hoá) và `mkEssay()` (tự luận — textarea viết bài + nút
"Xem đáp án mẫu từng bước" hiện steps + checklist 2-3 tiêu chí tự chấm + 2 nút tự đánh giá đúng/cần
xem lại). Đây là lần đầu engine hỗ trợ ngoài trắc nghiệm — đã phản ánh vào checklist skill
`game-hoa-bai-hoc` bước 6 (kèm lý do + bước verify: gõ thử câu tự điền đúng/sai, bấm thử luồng tự
luận trên chính Artifact vừa publish). Cập nhật thêm icon `coin` vào `production/bit-game-kit.js`
(chủ đề tiền/%) và các kỹ thuật % mới (lãi kép, giảm giá liên tiếp, hoà trộn, tổng-hiệu %...) vào
[[bit-mathspace-toan-lop-5-dang-bai-va-phuong-phap]]. Duyên góp ý thêm: PDF dạng "Print to PDF" từ
ảnh chụp bị nén 2 lần, mờ hơn ảnh gốc — lần sau ưu tiên gửi thẳng ảnh chụp.

Link: [Ngân Hàng Vũ Trụ](https://claude.ai/artifact/DbggautjS6sWvN4L4ifFMz). Chi tiết đầy đủ:
[[bit-mathspace-tien-do]] mục "Game Ngân Hàng Vũ Trụ".

## [2026-10-01] production | Vá thiếu kỹ thuật phát sáng ở game "Ngân Hàng Vũ Trụ" + skeleton v5

Duyên phát hiện ngay khi mở thử: game mới publish tối qua chưa có gradient nền/box-shadow glow theo
"Quy tắc phối" #3 ([[bit-ho-so-ca-nhan-hoa]], bắt buộc từ 30/9). Nguyên nhân: cả game này lẫn skeleton
`raw/bit/2026-09-30-tram-vu-tru-engine-skeleton-v5.html` đều dựng từ CSS của Artifact "Trạm Vũ Trụ
Toán" — mà chính game đó **cũng chưa từng được retrofit** kỹ thuật này (biết từ 30/9, ghi ở
`wiki/ban-giao.md` mục "Đang chờ Duyên quyết" nhưng chưa xử lý) — nên lỗi bị chép sang thay vì chỉ
nằm ở 1 chỗ. Đã vá cả 2 file: `BitKit.spaceGlowBg()` cho nền toàn trang + `BitKit.glowShadow()` cho
thẻ đề/qcard/station-banner/nút chính/màn kết quả (dùng biến accent nên tự áp đúng màu, không hard-
code). Republish game cùng URL (version 2) — đã verify bằng cách đọc lại đúng bản vừa publish, grep
thấy đủ các lệnh gọi 2 hàm này trong code thật.

Thêm 1 quy tắc quy trình vào `game-hoa-bai-hoc` SKILL.md: khi copy CSS từ 1 Artifact/file cũ để dựng
game/skeleton mới, phải kiểm tra (grep) file nguồn đã có `glowShadow`/`spaceGlowBg` chưa trước khi
coi là "sạch" để tái dùng — đừng mặc định file cũ tuân thủ đúng quy tắc hiện hành.

**Việc còn treo**: "Trạm Vũ Trụ Toán" (game gốc gây lỗi) vẫn CHƯA được retrofit — xem
`wiki/ban-giao.md` mục "Đang chờ Duyên quyết".

## [2026-10-01] production | Bố cục lại "Ngân Hàng Vũ Trụ" thành bản đồ chinh phục (tham khảo Bool)

Ngay sau khi vá màu, Duyên tiếp tục góp ý: màn hình chọn đề chỉ là lưới thẻ phẳng, "nhìn như list-up
bài tập, chán" — yêu cầu tham khảo đúng cấu trúc 2 game Bool ("Nữ Hoàng Unit 2", "Người Bạn Bí Ẩn")
có bản đồ chinh phục (cổng nối nhau, khoá/mở dần theo tiến độ, huy hiệu khi xong 1 khu). Đọc trực
tiếp source 2 game Bool (không đoán) để lấy đúng cơ chế `isUnlocked`/level-card/group-head/confetti,
rồi viết lại bằng kiến trúc riêng của engine v5 — Bool dùng render-lại-toàn-bộ-innerHTML, Bit dùng
DOM show/hide từng phần tử, nên chỉ mượn Ý TƯỞNG bố cục chứ không copy nguyên CSS/JS.

Kết quả (version 3, cùng URL): mỗi đề là 1 cổng với icon riêng (`de.icon`), cổng khó nhất/cuối mỗi
khu đánh dấu Boss (`de.boss`, P3 và P7), cổng sau khoá tới khi xong cổng trước
(`isGateUnlocked`), 3 sao hiện ngay trên cổng (`unitStars`), và huy hiệu + pháo sáng
(`BitKit.makeBurst`, không tự chế confetti riêng) khi xong hết 1 khu (`subj.badge`). Thêm icon `lock`
vào `production/bit-game-kit.js`. Áp dụng song song vào khung engine v5
(`raw/bit/2026-09-30-tram-vu-tru-engine-skeleton-v5.html`, mục "SỬA LẦN 2") để game Bit sau không lặp
lại kiểu lưới phẳng, và vào [[bit-ho-so-ca-nhan-hoa]] "Quy tắc phối" #6 (bản đồ chinh phục bắt buộc,
không phải lưới thẻ). Cập nhật snapshot ngân hàng câu hỏi lên v2 (thêm field hiển thị, không đổi nội
dung/đáp án). Đã verify bằng cách đọc lại code Artifact vừa publish, grep thấy đủ
`isGateUnlocked`/`gate-path`/`badge-banner`/`_bitBurst` trong code thật.

Link không đổi: [Ngân Hàng Vũ Trụ](https://claude.ai/artifact/DbggautjS6sWvN4L4ifFMz).

## [2026-10-01] production | "Đã dùng BitKit" không có nghĩa đã sắc nét — vá lần 3 cùng ngày

Ngay sau khi vá bản đồ cổng, Duyên tiếp tục chê màu/chữ "mờ, khó nhìn, đau mắt" dù game đã dùng
BitKit — hỏi thẳng "rốt cuộc chuyện gì với việc kế thừa và xử lý màu". Grep thẳng vào
`production/bit-speed-rounds-game.html` (game làm chuẩn màu/font ban đầu) mới phát hiện sự thật: **0
kết quả `BitKit`** — Speed Rounds không hề gọi BitKit, BitKit chỉ trích lại vài mã màu hex từ nó, còn
3 kỹ thuật khiến nó sắc nét (tiêu đề có text-shadow+glow vàng, thẻ là khối màu rực thay vì icon nhỏ
trên nền tối, nút có viền bóng đặc "bệ 3D") chưa từng được đúc vào kit. Nói cách khác: bản thân
BitKit từ đầu đã là 1 bản trích KHÔNG ĐẦY ĐỦ.

Vá cả 2 tầng: (1) thêm `BitKit.btnLedge()` vào `production/bit-game-kit.js` (viền bóng đặc + glow,
thay `glowShadow()` đơn thuần cho MỌI nút chính), đổi `spaceGlowBg` mặc định xuống 2 màu (3 màu bão
hoà chồng nhau ra vùng lem nhem tím/nâu — đúng nguyên nhân "đau mắt"); (2) áp trực tiếp vào game
"Ngân Hàng Vũ Trụ" (version 4-5) và skeleton v5: h1 dùng gold+shadow thay vì phẳng, `.de-card` có
gradient tint theo accent, `.gate-gem` to hơn + viền kép kiểu "hero circle" của Speed Rounds. Verify
bằng đọc lại code Artifact thật, grep thấy đủ `btnLedge`/text-shadow/gradient trong cả game lẫn kit.

**Bài học lặp lại lần 2 trong 1 ngày** (ghi vào memory phiên, không chỉ wiki): "đã dùng chung 1 bộ kit
nghe tên bao quát" không có nghĩa kit đã đủ — phải đọc thẳng code sản phẩm THẬT được công nhận đẹp
nhất để đối chiếu từng kỹ thuật cụ thể, không chỉ tin gọi đúng tên hàm trong kit là xong.

## [2026-10-01] ingest | Bàn giao chiến lược DGS: đánh giá luận Q1-Q5, đề ĐGNL 3 năm, lịch 2-18/10 (Bit)

Nguồn mới (Drive, Duyên cập nhật 30/9): "Tổng hợp viết luận_Bit" (Q1-Q5 các vòng + nhận xét cô Cathy + cột QA của mẹ: chuyện Karate, Thử Thách Đọc Sách/The Face of NSS, giá trị gia đình) → `raw/bit/2026-10-01-dgs-tong-hop-viet-luan-bit-q1-q5-drive-snapshot.md`; "DGS_Tổng hợp review đề thi" (đề 3 lứa + bài mẫu Sam) → `raw/bit/2026-10-01-dgs-tong-hop-review-de-thi-3-nam-drive-snapshot.md`.

Phân vai model (Duyên nhắc 1/10): Haiku tra số liệu vault; Sonnet đánh giá Q1/Q2/Q3/Q5, soạn mảng kiến thức + bài rèn viết, dựng lịch; Opus điều phối, đánh giá Q4, phán đoán (Q2 "2 amazing skills" đổi hướng; giải thích 3C ẩn trong đề), rà lỗi agent (sửa: Q3 lỗi còn sót thật là "let takes Goku").

Cập nhật: `bit-dgs-tieu-chi-chon-loc-va-luan` mục 10 mới (chân dung + 4 giá trị, đánh giá Q1-Q5, số liệu câu 1: từ 4 tuổi ~6 năm, 16/40 tiết ≈ 40% học bằng tiếng Anh theo TKB 5CI8, bảng phân bổ 6 câu form 2026); trang mới `bit-dgs-dgnl-phan-tich-de-3-nam-va-ren-viet` (đề 3 năm, 4 dạng, 7 mảng kiến thức, 6 bài rèn, 20 đề luyện soạn mới); `bit-chien-luoc-tong-the` P2 (thi thử #1 CN 11/10 sáng); `bit-thoi-gian-bieu-hien-tai` viết lại lịch 2/10-18/10; `bit-tkb-tuan-chuan` (bóng rổ tháng 10 tại trường T3 thay sân nhà + T6 từ 9/10; Present 30'/buổi; TKB 5CI8).

Quyết định Duyên 1/10: nộp luận viết tay T5 8/10 · câu 2/4/6 Bit tự làm, xin cô nhận xét gấp trước 7/10 · tranh A3 nộp 5/10 · CN 4/10 sáng cả nhà dự hội thảo DGS (câu 3 chốt sau hội thảo) · thi thử 11/10 buổi sáng, GMA chuyển 13-15h · cân nhắc bỏ TIMO 10/10 · 16-17/10 ôn nhẹ (xin nghỉ Toán BG, cân nhắc nghỉ Piano) · CN 18/10 chiều vẫn đi Văn · ảnh 4x6 Duyên lo.

## [2026-10-01] lint | Lịch mới không đè lịch cũ: lập trang lưu trữ lịch tuần + quy tắc bắt buộc trong skill

Duyên phát hiện thời gian biểu hiện tại đè mất lịch tuần cũ (thực tế xảy ra 2 lần: lần 9 ngày 27/9
đè tuần 21-27/9; lần 10 ngày 1/10 đè tuần 28/9-4/10 và bỏ luôn hàng hôm nay T5 1/10). Lập
[bit-lich-tuan-luu-tru](cong-viec/bit-lich-tuan-luu-tru.md), khôi phục nguyên văn từ git (`9a4266e`,
`a2df834`, `cf410c1`) — 14 hàng ngày, kèm dòng "thực tế đã biết". Đưa lại hàng T5 1/10 vào trang lịch
hiện tại. Đóng gói theo CLAUDE.md "3 tầng": quy tắc bắt buộc → skill `bit-lich-trinh` bước 4a (lý do
+ verify đếm hàng). Link trang mới ở hub Bit + mục lục công việc.

## [2026-10-07] production | Lịch Bit lần 12 (7/10–18/10)
Duyên báo: Present/Speaking chính thức 45'/buổi (T2 18h00-18h45, T6 19h00-19h45; trước giả định 30'), Piano nghỉ đến 12/2026, tranh đã bỏ (5/10), luận chép tay xong tối 7/10 → nộp T5 8/10, TIMO 10/10 online 90' lúc 20h-21h30 (nghiêng về thi), từ 8/10 chuyển sang giai đoạn "tương tác tạo giá trị thật" (game cho bố mẹ + game Bit tự chơi — chưa xếp slot, chờ Duyên). Chuyển lịch 1/10–6/10 (6 hàng ngày) sang [bit-lich-tuan-luu-tru](cong-viec/bit-lich-tuan-luu-tru.md); xoá mục dự án tranh; cập nhật bit-tkb-tuan-chuan (Present 45', Piano nghỉ). Chặng: P1 Hồ sơ DGS → P2 ĐGNL, còn 11 ngày tới ĐGNL 18/10. Câu hỏi chờ Duyên: số buổi/giờ tương tác bố mẹ từ 8/10, chốt thi TIMO, cô Cathy nhận xét, bóng rổ 16/10, địa điểm ĐGNL.

## [2026-10-07] production | Tách lịch Bit theo tuần + khung chuẩn v2
Theo quy tắc mới của Duyên (mỗi tuần 1 bản lịch riêng; lịch chuẩn đổi → version mới): tạo [bit-lich-tuan-2026-10-05](cong-viec/bit-lich-tuan-2026-10-05.md) (chốt), [bit-lich-tuan-2026-10-12](cong-viec/bit-lich-tuan-2026-10-12.md) (nháp), [bit-tkb-tuan-chuan-v2](cong-viec/bit-tkb-tuan-chuan-v2.md); hoàn nguyên bản v1 đã lỡ sửa tại chỗ. Thêm bóng rổ đội tuyển T4 (T3/T4/T6 16h-17h15 đến hết T10), TIMO 90' tối T7 10/10, ĐGNL CN 18/10 8h-11h30. Luận: Bit chưa chép câu nào tối 7/10 → phương án A (4 câu tối nay, 2 câu T5) — chờ Duyên xác nhận hạn nộp. Còn nợ: sửa skill bit-lich-trinh theo quy tắc mới (ghi ở ban-giao).

## [2026-10-07] production | Chốt timeline luận DGS (đối chiếu lịch tuần)
Duyên chốt: hạn nộp luận thật **12/10**; mục tiêu muộn nhất **T6 9/10** để Bit sang chặng sau. Lịch tuần 5/10 giữ phương án A (4 câu chép tối 7/10, 2 câu T5 8/10, nộp T5 chiều hoặc T6 9/10), bỏ phương án B. Nhận xét/tổng hợp bài cô Cathy dời sang phiên khác. Cập nhật bit-lich-tuan-2026-10-05, bit-thoi-gian-bieu-hien-tai, ban-giao.

## [2026-10-07] production | Giai đoạn "tương tác tạo giá trị thật" (từ 8/10) — phần 1: trò chuyện bố mẹ–Bit
Duyên: lồng giá trị vào chính trao đổi/tâm sự với Bit — bố mẹ chia sẻ bài học, ứng dụng, cảm xúc trước rồi gợi Bit chia sẻ góc nhìn; yêu cầu tham khảo câu hỏi phụ huynh/học sinh DGS, tiêu chí thi, giá trị cốt lõi/founder. Tổng hợp từ [bit-dgs-goc-re-truong](khai-niem/bit-dgs-goc-re-truong.md), [bit-dgs-tieu-chi-chon-loc-va-luan](khai-niem/bit-dgs-tieu-chi-chon-loc-va-luan.md), raw chia sẻ K6/K8 (23/9) và tổng hợp đề 3 năm (1/10), [game-tac-tao](khai-niem/game-tac-tao.md) (Trao/Soi), [gia-dinh-giao-tiep-cam-xuc](quy-trinh/gia-dinh-giao-tiep-cam-xuc.md). Trang mới [bit-tuong-tac-gia-tri-that-tro-chuyen-bo-me](quy-trinh/bit-tuong-tac-gia-tri-that-tro-chuyen-bo-me.md): khung buổi C-C-H-Ú, 8 cổng chủ đề, 7 luật chống lệch (không thành luyện phỏng vấn), gán cổng cho các tối 8-18/10 trên slot Chia sẻ sẵn có, ngân hàng câu hỏi thật, "sổ 3 dòng". Không bịa chuyện của bố mẹ (ô điền), khe Vietwise vẫn chờ. Bản đề xuất — chờ Duyên duyệt. Chưa sửa lịch tuần 5/10 và 12/10 (đợi Duyên chốt).

## [2026-10-07] ingest | Dữ kiện học tiếng Anh của Bit (cho câu 1 luận DGS) + chấm bộ 6 bài mới
Duyên đưa bộ 6 bài luận mới (Sheet "Tổng hợp viết luận_Bit", tab NEW_Bài luận UPDATE theo đề chuẩn) để chấm theo 3C + 7 phẩm chất Riverdale–KIPP. Đánh giá trong chat (chưa lưu thành trang): thang 5 tiêu chí × 0-2 mỗi câu, 3C/7 phẩm chất đếm bằng chứng ●/◐/○; trung bình ~4,8/10; Q1 2, Q2 4, Q3 7, Q4 4, Q5 4, Q6 8. Sửa [bit-dgs-tieu-chi-chon-loc-va-luan](khai-niem/bit-dgs-tieu-chi-chon-loc-va-luan.md) mục 10d: mầm non ~1h/ngày (không phải 30'), thêm Kids A-Z (~4 năm, thử thách tự đặt chuỗi 7→180 ngày), Speaking = lớp cô Cathy từ giữa lớp 2, thi vào lớp 1 Nguyễn Siêu có ôn với cô ~2 tháng. Mâu thuẫn bản cũ: "50% bài học bằng tiếng Anh" (bản nháp Q1) ≠ 16/40 tiết ≈ 40% (đã xác nhận 1/10). Cuối phiên (8/10): thang chấm + kết quả + phân bổ lại 6 câu + 4 luật đã lưu thành [mục 11](khai-niem/bit-dgs-tieu-chi-chon-loc-va-luan.md); Q1 viết lại 3 vòng 2 → 6 → 8/10 (còn vài sửa nhỏ, xem 11c); bàn giao ở [ban-giao](ban-giao.md). Chưa chấm Q2-Q6 bản viết lại; chưa commit.

## [2026-10-08] production | Vá lỗi "không có Next" ở câu tự luận — game Ngân Hàng Vũ Trụ
Duyên báo câu tự luận không có nút Next. Nguyên nhân: (1) Next chỉ sáng sau khi bấm cả "Xem đáp án mẫu" lẫn nút tự chấm ở cuối đáp án dài; (2) câu đã có kết quả từ lần chơi trước (thoát giữa chừng, mở lại) bị guard `answers.length > idx` chặn mọi nút và Next vẫn khoá → kẹt. Vá trong `production/bit-ngan-hang-vu-tru-ti-so-phan-tram.html` (mới, chạy bằng cách mở cùng thư mục với `bit-game-kit.js`): xem đáp án là có Next; câu đã chấm thì mở khoá Next. Verify bằng headless Chrome giả lập điện thoại (cả luồng thường lẫn trạng thái đã lưu). Link Artifact cũ do tài khoản khác tạo → không ghi đè được, chưa đăng link mới. Tầng 3: thêm quy tắc vào skill `game-hoa-bai-hoc` bước 6. Skeleton v5 (raw) vẫn còn lỗi → cần v6.

## [2026-10-08] lint | Sửa skill bit-lich-trinh bước 4 + dọn ban-giao
Kiểm chứng git: HEAD = origin/master = `ed8bcbb`, working tree sạch → điền hash thật, bỏ "chưa commit" ở `ban-giao.md`. Đúc quy tắc tầng 3 "mỗi tuần một trang lịch riêng" vào `.claude/skills/bit-lich-trinh/SKILL.md`: bước 4a tạo `bit-lich-tuan-<T2>.md` (đổi lịch → `-v2`, đổi khung chuẩn → `bit-tkb-tuan-chuan-v<N+1>`, tuần đã qua chỉ thêm dòng "Thực tế"), trang tổng quan không chứa bảng ngày, verify bằng `git diff --stat`. Lý do: lịch mới đã 3 lần đè mất lịch cũ (27/9, 1/10, 7/10).

## [2026-10-08] production | Chấm lại bộ 6 câu luận + Q2 đổi sang "chân dung trước, giá trị sau" + kịch bản buổi hỏi + skill bit-luan-dgs
Duyên yêu cầu làm chi tiết câu 2. Đọc nguyên văn Sheet "Tổng hợp viết luận_Bit" (download CSV tab đầu, bản sửa 8/10 11h20): Q2 là bản gói lại 3 mảnh từ câu khác (Science "1 phút", tiếng Anh, võ), lạc đề và trùng chất liệu. Nguyên nhân gốc (Duyên chỉ ra): Bit gói nội dung đã nêu ở mục khác, và bám đề "Tell us a story" của cô khi sửa theo đề form. Chấm lại: Q2 4→3, Q3 7→6, Q6 8→7, Q1/Q4/Q5 giữ; trung bình ~5,3. Thêm cổng "đúng đề" (tiêu chí 1 = 0 thì tối đa 5/10). Rút phương án "3 điều = Cognition/Character/Community" (đi từ giá trị); thay bằng chân dung trước: hai câu hỏi lõi + ba giả thuyết của mẹ (bền chí rèn đều, tò mò, dễ bực khi chưa hiểu ra và đang học gọi tên cảm xúc), Bit tự xác nhận. Độ phủ cập nhật: Community vẫn là chỗ yếu nhất (Sheet chưa câu nào có cảnh "cho" thật); tự chủ đã khá hơn; nhiệt huyết/lạc quan/biết ơn yếu. Chỗ trùng: Q4 nhắc ba làm game + Scratch (dành Q5/Q6). Ghi vào [bit-dgs-tieu-chi-chon-loc-va-luan](khai-niem/bit-dgs-tieu-chi-chon-loc-va-luan.md) mục 11e (luật 5-7) và 11f; trang mới [bit-luan-q2-buoi-hoi-chan-dung](quy-trinh/bit-luan-q2-buoi-hoi-chan-dung.md) (kịch bản buổi hỏi chiều 8/10); skill mới `.claude/skills/bit-luan-dgs/SKILL.md` (chấm, rà độ phủ, buổi hỏi; tầng 3 theo CLAUDE.md). Chưa commit.

## [2026-10-08] lint | Rà các phiên 27/9–8/10, đúc 2 skill mới
Rà git log + ban-giao + log. Đã có 4 skill (bit-lich-trinh, bit-luan-dgs, dung-bo-thiet-ke-game, game-hoa-bai-hoc). Phát hiện 2 mẫu lặp chưa có nhà: (1) mẹo đọc/ghi Drive rải ở 3 nơi, và từng chấm bài từ bản `read_file_content` bị cắt → skill `drive-doc-ghi-nguon`; (2) bàn giao lệch thực tế (≥5 commit chỉ điền hash; ban-giao ghi sai trạng thái git) → skill `dong-phien-ban-giao`. Sửa dòng Trạng thái Git ở ban-giao. Không đúc skill cho trò chuyện bố mẹ–Bit (đã có trang quy trình, mới dùng 1 lần). Nợ còn lại: skeleton v6 (v5 còn lỗi Next), retrofit Trạm Vũ Trụ Toán — chờ Duyên.

## [2026-10-08] ingest | Bit trả lời buổi hỏi chân dung câu 2 luận DGS (Bền chí · Hiếu kỳ · EQ)
Duyên chuyển lại kết quả buổi hỏi Bit chiều 8/10, lưu nguyên văn ở [raw/bit/2026-10-08-bit-tra-loi-buoi-hoi-chan-dung-cau-2-luan-dgs.md](../raw/bit/2026-10-08-bit-tra-loi-buoi-hoi-chan-dung-cau-2-luan-dgs.md). Bit chọn 3 điều: Bền chí (bóng rổ: ghen tị với bạn giỏi hơn thành động lực tập, vào đội tuyển, ăn ý đồng đội), Hiếu kỳ (Robotics: lập trình, điều khiển robot làm nhiệm vụ, ước mơ nhà khoa học), EQ (do mẹ gợi ý nhãn; cảnh em dậy muộn → nghĩ lại mình ngày xưa cũng vậy → bớt khó chịu; mẹ đồng hành bằng câu hỏi). Đánh giá ở [mục 11g](khai-niem/bit-dgs-tieu-chi-chon-loc-va-luan.md): EQ có chuỗi tốt nhất bộ; vấn đề cần xử lý: câu kết "ăn ý đồng đội" lặp, bóng rổ gánh hai việc, Robotics trùng Q6, nhãn không đưa vào bài, Bool xuất hiện ở 3 câu, nhất quán với Q3 (so với chính mình), câu "mẹ đồng hành" có thể là lời mẹ. Chưa viết bài; chờ cảnh cụ thể từ Bit. Chưa commit.

## [2026-10-08] ingest | Bit viết nháp tiếng Anh câu 2 (lần 1) + chấm 7/10
Duyên dán bản nháp Q2 tiếng Anh của Bit (3 điều: bóng rổ/đồng đội, Robotics, em dậy muộn/cảm xúc), lưu nguyên văn ở [raw/bit/2026-10-08-bit-q2-ban-nhap-tieng-anh-lan-1.md](../raw/bit/2026-10-08-bit-q2-ban-nhap-tieng-anh-lan-1.md). Chấm theo đề form: 7/10 nội dung (so với 3/10 bản Sheet cũ); hình thức chưa đạt (3 đoạn, ~440 từ). Chi tiết ở [mục 11h](khai-niem/bit-dgs-tieu-chi-chon-loc-va-luan.md): mảnh vàng, phần chuyển sang Q6 (ước mơ Robotics), câu cần hỏi Bit (ghen tị → tập, cảnh chỉ bạn, vai trò Robotics, khoảnh khắc nhận ra), mâu thuẫn số năm bóng rổ (Bit 4 tuổi/6 năm vs Duyên 3 tuổi/~7 năm). Chưa commit.

## [2026-10-08] lint | Đính chính chấm Q2 lần 1: hình thức và độ dài
Entry ngay trên ghi nhầm "3 đoạn, ~440 từ, hình thức chưa đạt". Đúng: bản nháp có **2 đoạn** (đúng giới hạn form); form **không quy định số từ hay số câu**, chỉ "no more than one or two paragraphs for each answer"; các con số từ trong wiki là ước tính chưa kiểm. Lý do trừ ở tiêu chí 1 là số năm bóng rổ chưa khớp dữ kiện Duyên (4 tuổi/6 năm vs 3 tuổi/~7 năm); chốt xong thì Q2 = 8/10. Đã sửa mục 11h, ban-giao, luật 11 của skill bit-luan-dgs.

## [2026-10-08] lint | Chốt: số năm bóng rổ theo Bit nhớ; độ dài không ràng buộc
Duyên chốt: số năm bóng rổ lấy theo Bit nhớ (không quan trọng); bản giấy in thêm được nên không cần đếm dòng form. Q2 lần 1 nâng 7 → 8/10 (bỏ điểm trừ số năm). Đã cập nhật mục 11h, ban-giao, luật 11 skill bit-luan-dgs.

## [2026-10-08] ingest | Bit sửa nháp tiếng Anh câu 2 (lần 2), giữ 8/10
Duyên dán bản lần 2, lưu ở [raw/bit/2026-10-08-bit-q2-ban-nhap-tieng-anh-lan-2.md](../raw/bit/2026-10-08-bit-q2-ban-nhap-tieng-anh-lan-2.md). Thêm: ghen tị với bạn giỏi hơn thành động lực tập; lần đầu vào đội lớp. Mất: câu mẹ hỏi, nên khoảnh khắc nhận ra của EQ thành "another feeling" (Bit đã nói trong buổi hỏi: ngày xưa con cũng dậy muộn). Còn nguyên: Robotics chưa vai trò/cảnh, ước mơ ô tô bay trùng Q6. Chi tiết ở [mục 11h](khai-niem/bit-dgs-tieu-chi-chon-loc-va-luan.md). Chưa commit.

## [2026-10-08] lint | Chốt: ước mơ Robotics thoáng qua ở Q2, ô tô bay chuyển Q6
Duyên chốt: Q2 chỉ giữ ước mơ nhà khoa học Robotics thoáng qua (một câu nối); ví dụ ô tô bay và bánh xe biến hình chuyển xuống Q6 (không lặp nguyên câu ước mơ). Đã ghi ở mục 11h và ban-giao. Chưa commit.

## [2026-10-09] ingest | Duyên làm rõ Robotics và EQ của câu 2
Bit mới vào giải Robotics năm nay, mới họp phổ biến luật và lịch ôn, chưa đấu; năm đầu tiên vào vòng thi trường → không ép cảnh robot lỗi, chi tiết lấy từ buổi phổ biến luật hoặc thứ Bit đã làm. EQ: Bit viết lại ý "ngày xưa cũng dậy muộn" bằng chữ của mình; câu "emotional companionship" bỏ vì Bit không muốn mô tả. Ghi ở mục 11h. Chưa commit.

## [2026-10-09] lint | Đính chính Robotics: đã có trải nghiệm ở tiết ngoại khóa
Duyên bổ sung: Bit đã học Robotics ở tiết ngoại khóa của trường trước đó (có trải nghiệm thật); năm nay là lần đầu lọt vào nhóm đi thi đấu của lớp, chưa đấu. Sửa mục 11h: cảnh có thể lấy từ tiết ngoại khóa (không bắt buộc cảnh gặp khó); bỏ ghi chú trước đó coi Bit chưa có trải nghiệm. Chưa commit.

## [2026-10-09] lint | Chi tiết Robotics (code điều khiển rẽ trái/phải/lùi) + điểm Q2 hiện tại
Duyên bổ sung chi tiết Bit lập trình code điều khiển robot rẽ trái, rẽ phải, lùi. Điểm Q2 bản lần 2 vẫn 8/10 (chi tiết chưa nằm trong bài); dự kiến ~9/10 sau khi Bit viết thêm chi tiết Robotics, khoảnh khắc nhận ra ở chuyện em dậy muộn, và bỏ câu "emotional companionship". Ghi ở mục 11h. Chưa commit.

## [2026-10-09] production | Triển khai câu 5 luận DGS: kịch bản buổi hỏi khó khăn/Covid + chấm bản Sheet
Duyên yêu cầu triển khai câu 5. Đọc nguyên văn Sheet "Tổng hợp viết luận_Bit" (download CSV): bản Q5 trong Sheet vẫn là bài Covid cũ (mở "everybody knows… right?", ~5 đoạn, chưa có cảnh nào Bit nói/làm gì). Chấm lại theo đề form: 4/10 (đúng đề 1 · chân thật 0 · chuyển hoá 1 · giá trị 1 · phỏng vấn 1), mảnh vàng "I needed to take care of my sister, not only me". Chất liệu đã có nên buổi hỏi khác Q2: đào cảnh thật thay vì tìm chân dung. Trang mới [bit-luan-q5-buoi-hoi-kho-khan](quy-trinh/bit-luan-q5-buoi-hoi-kho-khan.md): luật người hỏi, khung ~30', kho câu đào cảnh, 3 ứng viên chuyện (cách ly+Bool / ba nằm viện / không ra ngoài), cấu trúc nháp 2 đoạn, dọn trùng "ba làm game" với Q4. Câu hỏi mở cho Duyên ở mục 6 trang đó. Chưa chạy buổi hỏi, chưa có lời Bit.

## [2026-10-09] ingest | Duyên: khó khăn tài chính + quy trình khai tài chính DGS, bổ sung kịch bản Q5
Duyên cho biết: khó khăn tài chính từ khi mẹ chuyển làm tự do (thu nhập chưa ổn định), học phí cấp 2 dự kiến chi trả được ~7-8 triệu/tháng; DGS **không có form phụ huynh**, khai tài chính chỉ sau khi qua phỏng vấn và thi tuyển; ba là kỹ sư cấp cao IT, mẹ là kỹ sư cầu nối IT Nhật (mô tả ở Q4, bằng điều Bit thấy). Bit có nắm bối cảnh nhưng chưa biết mức hiểu. Thêm vào [bit-luan-q5-buoi-hoi-kho-khan](quy-trinh/bit-luan-q5-buoi-hoi-kho-khan.md): luật 7 (không làm Bit lo, không dùng đòn bẩy), mục 3.3 khối câu hỏi "nhà mình hiện giờ" đi từ rộng đến hẹp + cách đọc kết quả, mục 6 giải thích "đoạn ngắn về hiện tại" (không bắt buộc vì khai tài chính chính thức đến sau). Chưa chạy buổi hỏi.

## [2026-10-09] ingest | Bit nộp ver cuối nháp tiếng Anh câu 2 (lần 3), chấm 9/10
Duyên dán bản cuối, lưu ở [raw/bit/2026-10-09-bit-q2-ban-nhap-tieng-anh-lan-3-ban-cuoi.md](../raw/bit/2026-10-09-bit-q2-ban-nhap-tieng-anh-lan-3-ban-cuoi.md). Thêm cảnh đối thoại với em dậy muộn, bỏ "emotional companionship", sửa ngữ pháp rải rác. Chưa áp dụng: chi tiết Robotics (code rẽ trái/phải/lùi), chuyển ô tô bay sang Q6, viết ý nhận ra ("ngày xưa cũng dậy muộn"). Chấm 9/10 nội dung (mục 11h), làm xong 3 việc thì 10/10. Chưa commit.

## [2026-10-09] production | Chốt bản nháp tiếng Anh câu 2 (lần 4), 9/10
Duyên dán bản lần 4, lưu ở [raw/bit/2026-10-09-bit-q2-ban-nhap-tieng-anh-lan-4.md](../raw/bit/2026-10-09-bit-q2-ban-nhap-tieng-anh-lan-4.md). Đã áp dụng đủ 3 việc (chi tiết Robotics, bỏ ước mơ/ô tô bay khỏi Q2, thêm ý nhận ra ở chuyện em dậy muộn). Chấm 9/10 nội dung, đủ để chốt; 3 điểm nhỏ không bắt buộc (ngoặc kép chưa đóng, câu "another feeling" trùng ý, câu robot chưa rõ chủ thể). **Q6 phải kể ước mơ Robotics và ô tô bay đầy đủ** (Q2 không còn câu ước mơ nào). Ngữ pháp để cô Cathy. Chưa commit.

## [2026-10-09] production | Chốt nội dung câu 2 (lần 5), 9/10
Duyên dán bản lần 5, lưu ở [raw/bit/2026-10-09-bit-q2-ban-chot-tieng-anh-lan-5.md](../raw/bit/2026-10-09-bit-q2-ban-chot-tieng-anh-lan-5.md). Khác lần 4: thêm lại câu ước mơ nhà khoa học Robotics thoáng qua ở cuối đoạn Robotics (đúng quyết định). Điểm giữ 9/10; Q2 chốt nội dung, ngữ pháp chờ cô Cathy. Việc kế: Q6 kể ước mơ đầy đủ + ô tô bay, không lặp nguyên câu ước mơ ở Q2. Chưa commit.

## [2026-10-09] production | Triển khai câu 4 luận DGS: chấm 4→6/10, hướng Karate đồng hành, Covid chuyển Q5
Duyên yêu cầu triển khai câu 4. Bản Sheet 8/10 chấm 4/10; bản Duyên dán 9/10 chấm 6/10 (khung "học từ mỗi người" là mảnh vàng). Duyên chốt: Q4 giữ mạch Karate, tả sâu gia đình đồng hành (luyện tập, thi đấu, thua, lên bục), làm rõ lý do muốn bỏ (áp lực) thay vì "khó"; chuyện cả nhà cùng làm lúc Covid và cảnh mẹ cắt từ chuyển sang Q5 (một việc có cảnh, giữ mặt xa nhà). Trang mới [bit-luan-q4-buoi-hoi-gia-dinh](quy-trinh/bit-luan-q4-buoi-hoi-gia-dinh.md); mục 11i trang luận; ghi chú thêm vào trang Q5 mục 6. Chưa chạy buổi hỏi, chưa có lời Bit. Chưa commit.

## [2026-10-09] production | Nối kịch bản Q5 với bàn giao từ phiên Q4
Đọc [bit-luan-q4-buoi-hoi-gia-dinh](quy-trinh/bit-luan-q4-buoi-hoi-gia-dinh.md) và mục "Triển khai câu 4" ở ban-giao/log. Q5 nhận từ Q4: mặt "cả nhà ở bên nhau" lúc Covid + cảnh mẹ cắt từ (chọn một cảnh, vẫn giữ mặt xa nhà/chăm em); Karate ở lại Q4, không đào ở buổi Q5. Thêm mục 3.0 trang Q5 (bàn giao, câu hỏi, thứ tự Q4 trước Q5), sửa luật 2.5, cấu trúc nháp 2 đoạn (đoạn 1 khó khăn, đoạn 2 cái giúp vượt qua), đề xuất "ba làm game" về Q5 nếu Bit nêu như việc cả nhà làm cùng. Chưa chạy buổi hỏi, chưa commit.

## [2026-10-09] production | Triển khai câu 6 luận DGS: chấm ~6/10, nhận bàn giao từ Q2 và Q4
Tải nguyên văn Q6 từ Sheet (lưu [raw](../raw/bit/2026-10-09-bit-q6-ban-sheet-tieng-anh.md)). Chấm ~6/10: mảnh vàng là chuyện ba trên tháp; hai ước mơ chồng, chưa có việc đã làm, câu "Viet Nam is fighting… use the robot to fight" cần Bit tự giải thích hoặc bỏ, ô tô bay chưa có. Nhận từ Q4: tháp/curiosity từ ba + Scratch chỉ ở Q6; từ Q2: ước mơ đầy đủ + ô tô bay. Trang mới [bit-luan-q6-buoi-hoi-uoc-mo](quy-trinh/bit-luan-q6-buoi-hoi-uoc-mo.md); mục 11j trang luận. Chưa chạy buổi hỏi, chưa có lời Bit. Chưa commit.

## [2026-10-09] lint | Chốt: Q5 chỉ Covid, tạm bỏ khó khăn tài chính
Duyên chốt vì gấp: không hỏi Bit khối tài chính (3.3), không viết đoạn "hiện tại" ở Q5. Lý do thuận: khai tài chính chính thức đến sau khi qua phỏng vấn + thi tuyển; Covid đã là khó khăn thật trả lời đúng đề. Đã đánh dấu trên trang Q5 và ban-giao. Chưa commit.

## [2026-10-09] lint | Chuyển khó khăn tài chính sang đợt luyện cảm xúc sau
Duyên: phần khó khăn tài chính hiện tại sẽ vào đợt luyện tập làm sâu cảm xúc của Bit ở giai đoạn sau (không dùng cho luận Q5). Khối 3.3 trang Q5 giữ làm nguyên liệu. Chưa commit.

## [2026-10-09] production | Rút gọn kịch bản Q5 còn ~15 phút
Thêm mục 0 "Bản gọn dùng ngay" vào [bit-luan-q5-buoi-hoi-kho-khan](quy-trinh/bit-luan-q5-buoi-hoi-kho-khan.md): chỉ Covid, 4 thứ cần lấy (cảnh xa nhà, cảm xúc bằng chữ của Bit, tự nhớ vs nghe kể, người giúp), mặt cả nhà bên nhau hỏi nếu còn sức, bảng ghi gọn. Chưa chạy buổi hỏi, chưa commit.

## [2026-10-09] production | Chốt Q1 luận DGS (3 vòng chấm lại)
Bản Q1 Bit dán 9/10 chấm 8/10; chốt các sửa: "Since I was 7", bỏ "8 years", giữ "for example" đổi 7→10 ngày (Bit nhớ 10), động từ về dạng gốc. Duyên quyết giữ vài lỗi ngữ pháp nhỏ cho đúng giọng Bit; chỉ chỉnh số liệu. Lưu ở mục 11c trang luận. Q1 xong.

## [2026-10-09] lint | Dong phien: Q2 chot, phan loai tri thuc 3 tang, don ban-giao
Phan loai tri thuc phien 8-9/10: **tang 1 (du lieu)** — chan dung Bit, bong ro/Robotics/em day muon, cach chia chot Q2, 5 ban nhap + diem cham: da vao wiki muc 11f-11h + raw; trang moi bit-dgs-tim-gi-o-mot-dua-tre. **Tang 2 (ky thuat)** — khong co. **Tang 3 (quy tac bat buoc)** — da dua vao skill bit-luan-dgs: chan dung truoc gia tri sau, cong "dung de", cau khau hieu can mot canh, mot dieu mot diem nhan, khong dat gioi han tu/cau khi chua kiem form (buoc verify moi), khong nghi ngo nguon loi cua Duyen (memory feedback-dont-verify-family-facts cap nhat). **Cho Duyen**: gat dau tach skill thanh 2 (lam-ro / cham). Don ban-giao: gop dong Q2 bi noi chap, danh dau moc cu 7-8/10 loi thoi, them hang Q2 chot. Chua push.

## [2026-10-09] production | Triển khai câu 3 luận DGS: chấm 6→5, chốt nội dung 9/10
Duyên yêu cầu làm chi tiết câu 3 (gọi skill `bit-luan-dgs`). Đọc nguyên văn bản Sheet bằng `download_file_content` → chấm lại 5/10 (đề hỏi lý do *Bit hợp*, bài tả trường nhiều hơn tả Bit). Dựng khung 3 mảnh A-B-C (DGS có gì / Bit có gì khớp / Bit sẽ làm gì), hai lý do khác loại; hai ấn tượng DGS do chính Bit ghi trong memo. Bit tự chọn CLB khoa học (không phải tiếng Anh/đọc sách), thêm cảnh lớp trưởng (Thái Dương) và cảnh đồng phục lúc 6 tuổi. Bản chốt nội dung chấm 9/10; tiêu chí 5 chốt khi Bit kể được 3 cảnh miệng. Duyên bổ sung: đồng phục chỉ là một khoảnh khắc trong giai đoạn áp lực khi học võ, không phải lý do muốn bỏ võ. **Chỗ AI từng sai (đã đính chính ở mục 11k):** cộng sai điểm (ghi 7, đúng 8); gắn "chung chung/tuyên bố" cho câu chủ đề và câu kết; lấy độ dài/ô viết tay làm lý do trừ điểm; đếm sai số lần lặp "full potential"/"spread". Trang mới [bit-luan-q3-buoi-hoi-va-luyen-ke](quy-trinh/bit-luan-q3-buoi-hoi-va-luyen-ke.md); raw [bản Sheet + bản chốt](../raw/bit/2026-10-09-bit-q3-ban-sheet-va-ban-chot-tieng-anh.md); mục 11k trang luận.

## [2026-10-09] lint | Dong phien Q3: phan loai 3 tang
**Tang 1 (du lieu)** — chan dung Q3 (hai an tuong DGS cua Bit, CLB khoa hoc, canh Thai Duong, canh dong phuc), diem 5→9, bo canh luyen ke: da vao muc 11k + trang quy trinh Q3 + raw. **Tang 2 (ky thuat)** — khong co. **Tang 3 (quy tac bat buoc)** — chua dua vao skill `bit-luan-dgs` vi phien khac dang xem xet tach skill thanh 2 (xem ban-giao); da ghi 4 ung vien o ban-giao muc cho Duyen quyet: (a) khung 3 manh A-B-C cho moi ly do (cau hoi ve "ly do hop"); (b) cau chu de va cau ket bai la khang dinh hop le, khong gan nhan "chung chung"; (c) do dai khong phai ly do tru diem khi viet tay khong gioi han tu; (d) kiem tong diem bang phep cong truoc khi bao.

## [2026-10-09] ingest | Bit nộp nháp tiếng Anh Q4 (bản có nhãn "discipline"), chấm 8/10
Lưu [raw/bit/2026-10-09-bit-q4-ban-nhap-tieng-anh-lan-3.md](../raw/bit/2026-10-09-bit-q4-ban-nhap-tieng-anh-lan-3.md). Đạt: nhãn ba khớp cảnh (discipline), ba câu "I see…" thay "my family helped", lý do muốn bỏ Karate cụ thể (sợ thầy mắng), câu việc nhà gộp một, có câu thua trận. Còn: đoạn 2 chỉ đổi từ (game logic / mindset), Scratch (thuộc Q6), mẹ cắt từ (thuộc Q5), "family helped" lặp; "mindset" ×2 là nhãn (như Q3). Chấm 8/10; xử lý đoạn 2 thì 9/10. Q4 chưa chốt. Chưa commit.

## [2026-10-09] ingest | Duyên dán bản Q5 (Covid) mới, chấm 5/10
Lưu ở [raw/bit/2026-10-09-bit-q5-ban-covid-lan-2.md](../raw/bit/2026-10-09-bit-q5-ban-covid-lan-2.md). So với bản Sheet (4/10): có câu thoại thật "Don't cry, my parents will be back soon" (cảnh Bit dỗ Bool, tiêu chí 2: 0→1) và thêm ba làm game, mẹ cắt từ. Vẫn mở "everybody knows… right?", bài học vẫn lệch sang phòng dịch, lời hứa "how I helped others… avoid getting sick" ở câu mở không được thực hiện, nhiều câu tuyên bố "family helped me a lot". Chấm 5/10. Dự kiến 7/10 sau khi có các câu trả lời bản gọn, ~8/10 nếu thêm chuyển hoá và cảnh cả nhà bên nhau. Chưa commit.

## [2026-10-09] production | Q4 bản cuối của Bit, chấm 8/10
Lưu [raw/bit/2026-10-09-bit-q4-ban-cuoi-tieng-anh.md](../raw/bit/2026-10-09-bit-q4-ban-cuoi-tieng-anh.md). Khác lần 3: bỏ câu mẹ cắt từ (Covid → Q5). Đoạn 2 còn 4 câu khẩu hiệu (game logic / mindset ×2, Scratch, "family helped" ×3), không cảnh, "game design m." cụt chữ. Chấm 8/10 (2·2·1·2·1); lên 9 nếu đoạn 2 có một chi tiết thật hoặc bỏ. Phỏng vấn cần 3 cảnh: thua trận, mẹ giảng từ bước đầu, Dojo president hỏi "why". Duyên/Bit quyết giữ hay bỏ đoạn 2. Chưa commit.

## [2026-10-09] ingest | Bit Q5 bản lần 3, chấm 6/10
Lưu ở [raw/bit/2026-10-09-bit-q5-ban-covid-lan-3.md](../raw/bit/2026-10-09-bit-q5-ban-covid-lan-3.md). Khác lần 2: câu mở mới ("gone through a lot of difficulties, but the one I remember most is COVID-19", bỏ "everybody knows"); cảnh dỗ Bool có thêm thời điểm (ban đêm trước khi ngủ) và lời "I'm here! I'm here!"; câu kết mới "understand why the family is important, I love my family". Vẫn còn: lời hứa "how I helped others… avoid getting sick" không được thực hiện, đoạn bài học phòng dịch, danh sách "family helped me" (bà, ba làm game, mẹ cắt từ) chung chung. Chấm 6/10 (đúng đề 2 · cụ thể 1 · chuyển hoá 1 · giá trị 1 · phỏng vấn 1). Chưa commit.

## [2026-10-09] ingest | Bit Q5 bản lần 4, chấm 6/10 (sát 7)
Lưu ở [raw/bit/2026-10-09-bit-q5-ban-covid-lan-4.md](../raw/bit/2026-10-09-bit-q5-ban-covid-lan-4.md). Khác lần 3: "our parents" (sửa), thêm hành động "I both hug her and pat on the back" (cảnh dỗ Bool giờ có thời điểm, lời, cử chỉ), thêm câu kết "I want to thank my grandparents and parents for helping me in the COVID-19" (biết ơn nói thẳng nhưng chưa có cảnh). Vẫn còn: lời hứa "how I helped others… avoid getting sick" chưa được thực hiện, đoạn bài học phòng dịch, danh sách "family helped me" chung chung, một cảnh duy nhất. Chấm 6/10. Chưa commit.

## [2026-10-13] lint | Dong phien: Q4/Q5 ban nhap, phat hien han 12/10 da qua
Phan loai 3 tang: **Tang 1 (du lieu)** — diem Q4 (8/10, ban cuoi) va Q5 (5→6→6/10, lan 4) da vao ban-giao + raw; **chua** vao muc 11i trang luan (con ghi diem Sheet) — de phien sau neu Duyen chot Q4/Q5. **Tang 2** — khong co. **Tang 3** — khong co quy tac moi. Phat hien: ban-giao ghi "han that 12/10" ma hom nay la 13/10, vault khong co ghi nhan da nop form → dua vao muc cho Duyen. Sua dong trang thai git (origin = HEAD = 0956a31, ban-giao cu ghi 00eac0f).

## [2026-10-13] query | Duyen xac nhan Bit da nop luan DGS
Duyen cho biet Bit da chep tay va nop luan vao T6 9/10. Dong muc "han that 12/10 da qua" o ban-giao (canh bao truoc do do vault khong co ghi nhan nop). Chua ro ban nop cuoi cua Q4-Q6 la ban nao.

## [2026-10-13] production | Tong hop viec con mo va cau hoi lam sau 6 cau luan DGS; ban giao dung lich v2 tuan 12/10
Tao trang quy-trinh/bit-luan-6-cau-cau-hoi-lam-sau-tuan-12-10.md (bang viec con mo theo Q1-Q6, cau hoi noi cho phong van, cau hoi cheo; Q1 la de xuat cua AI vi vault chua co cau hoi noi cho Q1). Them vao quy-trinh/index.md va bit.md. Ban-giao: them muc 'Ban giao sang 14/10' de dung lich tuan 12/10 ban v2 (lich v1 van la nhap tu 7/10; luan da nop nen phai go slot lien quan, them slot luyen ke mieng). Duyen se cap nhat cac ban final toi 13/10. Phan loai 3 tang: tang 1 (du lieu) da vao trang moi; tang 2/3 khong co.

## [2026-10-15] production | Lich tuan 12/10 v2 + focus 3 mon DGNL + ke hoach thi thu va Radar nhanh
Duyen bao thuc te T2-T4 (T2 bong ro + on bai viet Anh de nam ngoai, T3 hoc bu Van + Toan BG1, T4 bong ro + Vo), de thi thu #1 chua lam, di thi 18/10 ra khoi nha 7h/co mat 7h30. Tao wiki/cong-viec/bit-lich-tuan-2026-10-12-v2.md (v1 giu nguyen), wiki/khai-niem/bit-dgnl-focus-3-mon-va-ke-hoach-thi-thu.md, production/bit-dgnl-radar-nhanh-the-de.md (16 the). Thi thu chia 2 dot: Toan+Van T5 15/10, Anh 90' T7 17/10 (danh doi voi taper, cho Duyen chon). Cap nhat bit.md, 2 index, thoi-gian-bieu-hien-tai.

## [2026-10-15] production | Phan tich 3 mon DGNL DGS (dieu phoi nhieu agent) + the memo + lich v2 chinh lan 2
Dieu phoi: Opus viet brief chung "lang kinh DGS"; Sonnet phan tich Anh; Haiku tra web (KHONG tim thay van ban nao cua DGS ve Van/Toan/rubric; co trich Riverdale ve Math/ELA); Sonnet soan Van va Toan. Dieu phoi vien ra: sua dinh nghia tu lay/cau ghep o the Van, sua nhan nguon bao chi, tinh lai 12 dap an Toan (dung), bo so dien thoai DGS chua kiem chung tu agent tra web, gop lich the memo 3 mon. Tao 3 trang khai-niem/bit-dgnl-{anh,van,toan}-*.md; them muc 8-10 (bang 3 trang, lich the memo, mot trang vao phong thi) vao trang focus. Lich v2: T6 nghi bong ro + Toan BG2, thi thu Anh 90' T6 16h05 + ban ngan 35' T7, 2 khung memo 6h00/21h40.

## [2026-10-15] ingest | Nguyen van chia se K6/K8 + 6 anh "Note de 2025" -> bo sung 3 trang mon DGNL
Haiku tai nguyen van Doc "DGS 2026_Chia se trai nghiem K8 va K6" (425 dong) -> raw/bit/2026-10-15-dgs-chia-se-k6-k8-nguyen-van-drive-snapshot.md. Phat hien folder Drive "Tong hop Note de nam 2025" (6 anh, Duyen tai 13/10, chua ingest) -> chep anh vao raw/bit/assets/2026-10-13-dgs-note-de-2025/, Sonnet chep chu -> raw/bit/2026-10-15-dgs-note-de-2025-anh-chup-transcript.md: trung de Anh lua 2015 da co, xac nhan ngay thi 21/10/2025, khong co de Toan/Van. Dieu phoi vien tu doc doan lien quan (khong dung trich cua Haiku vi dien giai qua da), them muc "Bo sung 15/10" vao 3 trang mon + 4 the memo (A13-A15, V14).

## [2026-10-15] production | Game "Phong Thi DGS" (https://claude.ai/artifact/8fQWEFvgotzHyGE5ZBKZ96)
Dieu phoi 4 agent Sonnet: soan de Anh/Toan/Van (Full + Van tat, schema chung game-schema) + dung engine (BitKit sound/glow, localStorage dgs-phong-thi-v1, history push, Sao chep ket qua, In de co o dong ke, checklist bat buoc tick du moi muc -> ba me duyet, tram The Memo 41 the/6 khung sinh tu bang wiki bang extract_memo.py). Dieu phoi vien: tinh lai 18 cau Toan (dung), ra trac nghiem Anh/Van, chay headless Chrome 6 de tron luong (timer dung phut, step self->parent->result, history=1, khong loi JS), xem anh chup man chinh/lam bai/tu cham (glow co), kiem sound API khop kit. Luu: production/bit-dgs-phong-thi/, raw/bit/2026-10-15-dgs-phong-thi-ngan-hang-*.js. Cung phien: tich hop bo sung K6/K8 vao than kho 3 mon, them muc E2 (lap y 2' + quet loi 5' co vi du). Chua: Sheet Drive "Game On Tap - Bit", in that (chi kiem HTML), nghe am thanh that.

## [2026-10-15] production | Sua nut "In de" game Phong Thi DGS (version 2)
Duyen bao nut In de khong bam duoc. Nguyen nhan: Artifact chay trong iframe chan window.print() ma khong nem loi. Sua: tai ve file .html da dan trang (capability downloads, file tu bat hop thoai in khi mo); khong co downloads thi mo ban in trong trang. Verify headless: fallback hien 18 dong ke (van-full), mock downloads luu phong-thi-dgs-anh-full.html 49 dong ke. Tang 3: da duc quy tac vao skill game-hoa-bai-hoc buoc 6.

## [2026-10-15] production | De "Bay dau phay" (Toan) + the M13-M16 — game Phong Thi DGS version 3
Duyen quan sat: Bit de sai vi tri dau phay so thap phan (ca phep tinh lan bai loi giai) — du lieu loi that dau tien, ghi vao wiki/khai-niem/bit-mathspace-toan-lop-5-dang-bai-va-phuong-phap.md muc "Diem de sai". Sonnet soan de 20': 12 mc (5 cau lay nguyen ngan hang MathSpace giua ki I, 7 tu soan) + 2 bai loi giai co checklist dau phay; dieu phoi vien tinh lai 17 phep bang Decimal (dung), bo danh so trung, them the M13-M16 vao bang wiki Toan muc 5 + khung T6 toi/T7 sang, sinh lai data-memo (45 the). Engine: subjData ghep D.<mon>_extra. Headless 7 de tron luong, khong loi JS. Raw: raw/bit/2026-10-15-dgs-phong-thi-ngan-hang-toan-dauphay.js.

## [2026-10-15] production | Lang kinh nguoi lanh dao: kho Anh muc C2 + D10, kho Van chu de 9, 2 de game moi
Duyen nhan xet bo de thieu goc nhin leader (cau "dau dan" an tu duy lanh dao). Dieu phoi vien tu soan: khung 6 cau hoi nguoi lanh dao (tam nhin · lang nghe · danh doi · lam guong · nhan trach nhiem · giup nguoi khac lon len) noi 3C + chat lieu that cua Bit; kho Anh D10 (7 cau + keywords), kho Van so 9 (chim dau dan); game: anh-leader 30' (reading ngong bay chu V + writing dau dan) va van-daudan 15' (dan y + viet 7-10 cau), file production/bit-dgs-phong-thi/data-leader.js. Duyen hoi kho D da vao game chua: kiem bang script — 45 cau, chi 1 cau co trong game.

## [2026-10-15] production | Lang kinh "We are one" — nhan loai chung khong bien gioi (kho Anh C3 + D11, kho Van so 10)
Duyen: Community = cong dong khong gioi han doi nhom/quoc gia/vu tru; ca 3 gia tri nhin khong bien gioi. Dieu phoi vien tu soan: vong tron quan tam (con -> ... -> nhan loai -> muon loai -> vu tru; ca truc thoi gian to tien <-> the he sau), bang 3C khi bo bien gioi, 3 cau "noi vong" gan sau moi cau hoi trong kho (xa hon khong gian / thoi gian / doi cho dung), luu y dung trong phong thi khong sao (1 cau, 1 vi du, khong nhoi khau hieu), cau noi ban sac Viet ("Bau oi thuong lay bi cung"). Kho Anh nhom 11 (8 cau + keywords), kho Van nhom 10; leader #1 tam nhin noi C3. Chua dua vao game.

## [2026-10-16] production | Cua LEVEL 2 "Cong Chinh Phuc — Hoi dap lam sau" + dong phien 15-16/10
Duyen: khong sua khung game da co; them khung moi trong cung link, nhu "cua game level cao hon" Bit can chinh phuc. Dieu phoi vien dung agent dang sua engine (them checklist tuy chon), khoi phuc dung ban da publish (cmp tung file + chay lai 9 de). Sonnet dung module rieng hoidap.js + data-hoidap.js (extract_hoidap.py tu wiki; 109 cau: Anh 60/24 sao, Van 49/21 sao; 3 cap 45/25/50, chinh phuc >=80%; nhiem vu phu 8 cau mo rong bai viet), index.html chi them 3 dong (dieu phoi vien diff xac nhan). Verify headless: 40/40 test khung moi + 9 de cu y nguyen, key cu khong bi ghi. Su co: publish lan dau tao nham artifact moi T83phPcpvPkZx5swKFL74B (duong dan "d:" chu thuong) -> publish lai vao link goc (https://claude.ai/artifact/8fQWEFvgotzHyGE5ZBKZ96, version 5, 11 file); link thua cho Duyen dong y xoa. Dong phien: tang 3 duc vao skill game-hoa-bai-hoc + drive-doc-ghi-nguon; schema + test luu production/bit-dgs-phong-thi/tools/; memory feedback_add_not_modify_game.

## [2026-10-16] production | Chot phien: xoa link thua, tao lai Sheet "Game On Tap - Bit", luu y Van chu de 2/5, push
Duyen xac nhan nut In de chay. Xoa artifact thua T83phPcpvPkZx5swKFL74B (Duyen hoi lai "link nao", da giai thich + xac nhan). Sheet "Game On Tap - Bit": doc nguyen van (CSV base64) -> tao moi 5 dong (them Phong Thi DGS) id 1oddtC1ZIgyfqghl_S1YnEneIHsrq8GerzYEV4YQgO5E, verify o HYPERLINK ra gia tri + dau tieng Viet, trash ban cu; cap nhat ID o ban-giao, bit.md, bit-up-english-tien-do. Van chu de 2 (ong ba) va 5 (lang-pho): Duyen chot ghi luu y vao de -> kho Van + hoidap.js hien luu y mat truoc the (game version 6; hd-test 40/40 + 9 de cu PASS). Commit d53e563 + push; script cap nhat ban-giao loi (re.sub sai tham so) nen ban-giao/log vao commit bo sung nay.

## [2026-10-19] production | Lich tuan 19/10 (bit-lich-tuan-2026-10-19) sau DGNL 18/10
Chay skill bit-lich-trinh. Bit da thi xong DGNL 18/10 (de + ket qua thi thu #1 Duyen gui sau). Chang 3 ha nhip: Robotics 19-24/10 (chua ro ngay/dang thi), giua ki Toan/TV 2-7/11 (on tu 26/10), Scratch tuy chon + moc chon du an "Game lan toa" 25/10. Them dong "Thuc te" vao trang tuan 12/10 v2. Cho Duyen: ngay Robotics, de cuong giua ki, bong ro T10, Q4-Q6 da nop.

## [2026-10-21] production | Lich cua Duyen: cap nhat phieu bai + dung game (bit-lich-duyen-lam-game)
Duyen chot: 1 game/ngay theo mon (Van T2, Present T3, UP-ENG T4, Toan VN T5, Math+Science T6, English T7, BG+MathSpace gop CN); han Duyen khac han Bit; slot Vietwise 20 phut/ngay (16h30 hoac cuoi ngay) thanh chu de Chia se cuoi ngay. Robotics: lop Bit vo dich khoi. Giua ki: Duyen gui de cuong muon nhat 22/10. Lich nay la lich cua Duyen, tach khoi lich Bit.

## [2026-10-21] production | Lich tuan 26/10 + moc chay den het T11
Duyen bao: Robotics da thi xong, lop 5CI8 vo dich; PET 14/11 sang (can dat); Tin hoc QT 9-14/11 = thi Scratch (3-4 buoi cung ba, ngay gio chua chot); bo Check Progress CLC, doi sang task hang ngay Cambridge tu 8/11; phong van giua T11 hoac dau T12; MILO 31/10 tran 1, sau do tuy ket qua. Dung bit-lich-tuan-2026-10-26 (moi ngay toi da 1 viec them, bang doi chieu voi tuan 19/10) va bit-moc-chay-den-het-thang-11-2026 (moc theo ngay, quy tac xep khi thu moi PV ve, bo PV nen xong 7/11). Dinh chinh: Tin hoc QT la Scratch (theo Duyen) thay cho ket luan IC3 Spark+AI 27-28/9; ghi trong trang moc, khong sua trang cu. Cho Duyen: gio thi Scratch/PET, gio tran MILO, pham vi giua ki, nguon on PET.

## [2026-10-26] ingest | Văn Next Nobel: kho 15 buổi (raw/van-next-nobel)
Duyen tao data folder Bit/Van_Next Nobel. Ingest toan bo qua mount G: (PDF scan -> render anh -> doc). Buoi 14-15 phien chinh doc truc tiep; buoi 1-13 giao 4 agent Sonnet (lan 1 2 agent bi treo 600s, khong ghi file nao; chia lai 4 agent, ghi file sau tung buoi). 16 file `raw/van-next-nobel/`. Phat hien: KHONG co tieu chi cham diem chinh thuc cua co o buoi nao; "dap an" buoi 15 nam trong vo ghi chep cua Bit. Trang moi: hub [[van-next-nobel]], [[van-next-nobel-kien-thuc-va-cach-lam-bai]]. Buoi 1-13 chua doi chieu tung chu (agent chep).

## [2026-10-26] production | Game "Phong Thi Van" buoi 15 Next Nobel
Artifact https://claude.ai/artifact/DfbpJRJWzRXWTScQpjRpiN (v1, rieng tu). Code `production/bit-van-next-nobel/`. Engine sao tu Phong Thi DGS (khong sua game cu), them cau sap xep + diem theo dan y cham. De Full 40 phut (A bam sat phieu 22' + B mo rong 18', 2 bai viet x 10 diem) va De Nhanh 15 phut. Phan B va cac cau trac nghiem A la vault tu soan (co nhan). Dan y cham do vault suy ra tu vo + nhan xet co. Verify headless 400px chay tron luong, chua thu In de tren Artifact that. Chi tiet: [[van-next-nobel-game-phong-thi-buoi-15]].

## [2026-10-27] production | Cap nhat Sheet Game On Tap - Bit them dong Phong Thi Van
Duyen chot: giu yeu cau chi tiet mua thu trong dan y cham; giu ten phieu 15; ok buoi 1-13 chua doi chieu. Sheet cu 1oddtC1Z... doc CSV, tao moi (CSV + =HYPERLINK, them dong Phong Thi Van len dau, 5 dong cu giu nguyen link theo ban-giao), ID moi 1OPiyE8VGiikRh6HY9eSxAxwO-jr8Er8g-MCpDRIht5c, ban cu vao thung rac. Verify: tai lai CSV, cac o link ra gia tri "Bam vao day de choi", tieng Viet dung; chua soi tung URL cua cac o (khong doc duoc href qua CSV). Cap nhat link o ban-giao, bit.md, bit-up-english-tien-do.md.

## [2026-10-27] production | Barem chấm Văn Next Nobel v2
Duyên: không có barem chính thức, vault tự thảo. Tra web không có bảng điểm. Đổi checklist hai bài viết (Hồ Gươm, sân trường) thành 10 mục × 1đ gom 4 nhóm 3/3/2/2 (Bám đề · Ý + trình tự · Giác quan + hình ảnh · Trình bày), nhãn nhóm hiện trên màn tự chấm; đăng lại Artifact (version 2, cùng link). Ghi barem + xếp loại gợi ý ở [[van-next-nobel-game-phong-thi-buoi-15]]. Chưa chạy lại test headless sau khi đổi dữ liệu (chỉ kiểm cú pháp và tổng điểm = 10).


## [2026-10-28] ingest | MathSpace CĐ3 (Diện tích tam giác) buổi 1 + buổi 2
Duyên cập nhật folder `Toán_MathSpace/3. CHUYÊN ĐỀ 3…/Buổi 1 + Buổi 2` (2 thư mục: nội dung dạy + bài chữa trên lớp; tài liệu chủ đề + BTVN kèm bài làm thật của Bit) và chốt cấu trúc này cho mọi buổi MathSpace về sau. Chép nguồn vào `raw/mathspace-cd3/` (11 ảnh lớp, 38 ảnh sách/bài làm, 4 PDF + text UTF-8, nhận xét cô nguyên văn). Trang mới: [[bit-mathspace-cd3-dien-tich-tam-giac-kien-thuc]], [[bit-mathspace-cd3-buoi-1-2-tien-do]]; cập nhật [[bit-mathspace-tien-do]], hub [[bit]], hai index. Phát hiện: bài làm thật của Bit hay sai đơn vị (BTVN B1 bài 11 chưa đổi dm→cm), quên nhân 2 (bài 7, 10), viết sai tỉ lệ đáy (GT B2 bài 4), lệch dấu phẩy (bài 5); BTVN B2 chưa làm; PDF đáp án BTVN B2 chưa có (vault tự giải). **Tầng 3 đã đúc**: skill mới `mathspace-ingest-buoi` (checklist cấu trúc folder + cách đọc + verify).

## [2026-10-28] production | Game "Tinh Vân Tam Giác" (MathSpace CĐ3, Bit)
Artifact https://claude.ai/artifact/CW8xVVYXhFwUoPTN9Yaajm (v1, riêng tư). Code `production/bit-mathspace-cd3/` (khung `index.html`, dữ liệu `data-cd3.js`, `tools/real-test.js`, `build-publish.py`; publish kèm `bit-game-kit.js`). 3 chặng: Buổi 1 (23 câu/40đ), Buổi 2 (25 câu/50đ), Nâng cao (11 câu/35đ); mỗi chặng có lý thuyết (mc), điền đáp án (sai đơn vị = sai) và tự luận có barem từng bước, tick tự chấm + ô nhập lại điểm; chốt lượt ghi tổng điểm vào lịch sử từng chặng; mỗi bài hoàn thành được 1 Châu Ngọc (7 loại, bản tạm — chờ khung Vietwise). Nhãn nguồn: sách MathX vs AI tự giải (BTVN B2, phiếu thực hành B2). Verify: headless 400px chạy trọn luồng 3 chặng + 5 biến thể gõ đáp số cho mọi câu điền (bắt và sửa 4 hình thiếu cạnh tam giác ở bài nâng cao 13/14/15/chứng minh), Artifact list đủ 3 file. Chưa thử trên thiết bị của Bit.

## [2026-10-28] production | Tinh Vân Tam Giác v2: chặng Buổi 1 "Khởi động & luyện thêm" + nhạc nền mới
Duyên OK barem, OK đáp án AI tự giải, bỏ yêu cầu khung Vietwise (vault tự tặng 7 huy hiệu Châu Ngọc), điểm phiếu thực hành B2 + bài kiểm tra hết CĐ2 bổ sung sau; chê nhạc nền đơn điệu; yêu cầu đưa phiếu khởi động B1 + 4 bài GT B1 thành một chặng. Làm: (1) `BitKit.Sound` thêm track "quest" (trưởng 112 BPM, bass nảy + pad + arpeggio + hook có echo + trống nhẹ; track cũ "space" là mặc định nên game cũ không đổi), game gọi `setTrack("quest")`; (2) chặng mới `b1k` 16 câu/22đ — 12 hình Phiếu khởi động (đáp án 42, 28, 37,5, 16, 12,5, 24, 30, 20, 4, 18, 32, 4; cô ghi đỏ hình 8–12 khớp) + tự luận GT B1 bài 1, 2, 5, 7; (3) lưới cổng tự co cho 4 chặng; (4) sửa 2 hình lệch (nhãn đè điểm, hình 6 vẽ vuông lộ đáp án). Verify headless 400px 4 chặng + nhạc chạy 2,5s không lỗi + `tools/check-data.js`; Artifact version 2 cùng link. Chưa nghe nhạc bằng tai; đề chữ của 12 hình do vault viết lại từ hình.

## [2026-10-28] lint | Dong phien
Commit gom viec phien 26-28/10 (Van Next Nobel, lich tuan 19/10 + 26/10, MathSpace CD3 + game Tinh Van Tam Giac v2, skill mathspace-ingest-buoi, track nhac quest). Tri thuc moi da dong goi: tang 1 trang wiki CD3; tang 2 BitKit.Sound track quest + khung game mathspace-cd3 (index.html/data/tools); tang 3 skill mathspace-ingest-buoi + muc tu luan co barem trong game-hoa-bai-hoc. Cho Duyen: nghe thu nhac, diem phieu TH B2 + kiem tra het CD2, dap an BTVN B2, thu game tren thiet bi Bit.

## [2026-10-29] ingest | Up English Day 15 + Day 16 (Bit, lớp 5A2)
Duyên up file 2 buổi (folder `UP English_Lớp 5/DAY 15_18102026`, `DAY 16_25102026`); ngày học thật theo cô: Day 15 = 17/10, Day 16 = 24/10. Đọc qua mount `G:\My Drive`: PDF có chữ bằng `pdftotext -enc UTF-8` (mặc định mất dấu), PDF scan + 4 ảnh nhận xét đọc bằng mắt (trích ảnh nhúng). Raw: `raw/bit/2026-10-29-up-english-lop5-day15-day16-drive-snapshot.md` (đề, đáp án, nhận xét nguyên văn, phần chép từ ảnh ghi nhãn). Wiki atomic: 5 trang khái niệm (`bit-up-english-day16-notes-23-muc`, `bit-hoa-hop-chu-ngu-dong-tu`, `bit-danh-tu-dem-duoc-khong-dem-duoc`, `bit-gioi-tu-cum-dong-tu-day15`, `bit-up-english-day15-btvn-2-de-thi-thu-dap-an`) + 4 trang công việc (`bit-up-english-day15-day16-tien-do`, `...-nhan-xet-co-diem-ne-nep`, `bit-up-english-day16-mock-test-btvn`, trang game); cập nhật `bit-up-english-tien-do` (thêm Day 12-14 khoảng trống + Day 15, 16), `bit-ngu-phap-ngu-am-tieng-anh` (mục 5), `bit-ket-qua-kiem-tra` (game + điểm lớp), hub `bit`, 2 index. Điểm của Bit (cô công bố theo nhóm): mini test giới từ 6.6-7.7/10, Test 2 BTVN Day 15 6-7/10, Practice SGK trang 88 đúng 17-20/20; nề nếp Day 15 bị nêu 4 mục (không vở notes, quên 2 phiếu, thiếu CKPH) → Day 16 còn 1. Khoảng trống: Day 12-14 không có file; liên từ (Day 16) không có tài liệu; "link cô gửi", nghĩa "CKPH", đáp án phiếu Day 16 (cô gửi Day 17), 2 file nghe Day 16 chưa có chữ. Cô và Bit: **Ngô Nhật Minh = Bit**, khác **Lê Nhật Minh**.

## [2026-10-29] production | Game "Đạo Tràng Ninja" (ôn Up English Day 15-16, Bit)
Artifact https://claude.ai/artifact/8oEBhWSUZQucMRnysycKc6 (v1, riêng tư). Code `production/bit-english-day16/` (khung `index.html` từ Tinh Vân Tam Giác, dữ liệu `data-en-d16.js`, `tools/check-data.js`, `tools/real-test.js`, `build-publish.py`; publish kèm `bit-game-kit.js`). 4 chặng 193 câu: BTVN Day 15 (50, đề + khoá chính thức), Notes Day 16 (56: chọn nghĩa, gõ cụm, trọng âm), Lý thuyết Day 16 (52: hòa hợp chủ–vị, danh từ, 17 câu chọn câu đúng từ đáp án trang 88), chặng phụ Mini test Day 15 (35). Câu vault tự soạn 7, câu "đáp án sách + sai vault soạn" 19 — đều gắn nhãn. Không làm: Listening (mp3 không có chữ), phiếu mock test Day 16 (chưa có đáp án), bài A/B/E trang 88 (chỉ có đáp án rời). Verify: `check-data.js` khớp 100% khoá cô (Test 1 30, Test 2 20, Mini test 35); `real-test.js` headless 400px đạt toàn bộ, không lỗi JS; đọc lại Artifact có glowShadow/btnLedge/spaceGlowBg/quest. Tầng 3 đã đúc: skill `drive-doc-ghi-nguon` (pdftotext `-enc UTF-8`, `pdfimages` cho PDF scan) và `game-hoa-bai-hoc` (mẫu game Anh: ctx/svg/accept, đối chiếu khoá bằng máy). Chưa kiểm: nghe nhạc, thử trên điện thoại Bit; Sheet "Game Ôn Tập - Bit" chưa thêm dòng.

## [2026-11-01] ingest | Sheet "Practice Test" Up English — snapshot 29/10 (nốt phần dở phiên Day 15-16)
File raw `raw/bit/2026-10-29-up-english-practice-test-sheet-drive-snapshot.md` đã đọc từ phiên trước nhưng chưa commit/chưa tích hợp. Nay tích hợp vào `wiki/san-pham/bit-tai-nguyen-luyen-thi-up-english.md`: thêm mục 3 link Artifact theo Day (Day 15 Giới từ nâng cao + cơ bản, Day 16 Bài thực hành bổ trợ 24/10). 9 Form + 9 bài test-english.com không đổi. Chưa mở nội dung 3 link Artifact.

## [2026-11-01] ingest | Văn Next Nobel: Buổi 16 (25/10) + Tăng cường tả cảnh / sáng tạo
Duyên báo Next Nobel cập nhật 2 folder (`Buổi 16_25102026`; `Tăng Cường_Văn Tả Cảnh, Văn Sáng Tạo`, 6 file). Đọc qua mount `G:`: phiếu 16 + dàn ý chung + bảng hồ bằng `pdftotext -enc UTF-8` (bảng bị xáo thứ tự → đối chiếu ảnh render), vở buổi 16 là 3 ảnh chụp (`pdfimages`, đọc bằng mắt), pptx kể chuyện sáng tạo bóc chữ từ XML + 2 ảnh SGK. Raw: `raw/van-next-nobel/buoi-16-25102026-drive-snapshot.md`, `buoi-tang-cuong-2710-2810-drive-snapshot.md`. Wiki: trang mới [[van-next-nobel-cau-van-ta-canh-va-tang-cuong]] (3 yêu cầu câu văn tả cảnh, lỗi lạc đề "hồ vào thu", dàn ý chung, tả hồ theo thời gian, khung kể chuyện sáng tạo), [[van-next-nobel-buoi-16-tang-cuong-tien-do-va-game]] (Bit: BTVN phiếu 15 = 7.0 "chưa tả rõ đặc trưng thu", thực hành 8.25); cập nhật hub, trang kiến thức (thêm dòng buổi 16), 3 index, bit.md. Điều chưa chắc: ngày tăng cường suy từ tên file (27/10, 28/10); vở buổi 16 có 2 chỗ `[?]`; không có thang chấm chính thức.

## [2026-11-01] production | Game "Phòng Thi Văn": thêm 3 đề buổi 16 + tăng cường
Cùng Artifact https://claude.ai/artifact/DfbpJRJWzRXWTScQpjRpiN (version 3). Module riêng `production/bit-van-next-nobel/data-van-nn16.js` (đẩy vào `D.van_extra`, engine tự gộp; không sửa đề buổi 15; `index.html` chỉ thêm 1 dòng nạp script, `data-van-nn.js` chỉ đổi dòng phụ đề). 3 đề: Buổi 16 Đề Full 40' (A bám phiếu 16 + viết 4 câu + đoạn mùa hè; B hồ vào thu: nhóm "ĐẶC TRƯNG THU" 3 điểm nhắm đúng lỗi của Bit + sắp xếp hồ theo thời gian), Đề Nhanh 15', Tăng cường Kể chuyện sáng tạo 20' (đóng vai Bống, hiện truyện gốc). Verify: node kiểm đáp án/sắp xếp/điểm; headless Chrome 400px chạy trọn luồng 4 đề (copy harness `bit-dgs-phong-thi/tools/real-test.js`, chạy ở bản sao có `bit-game-kit.js` cùng thư mục), không lỗi console. Chưa thử In đề trên Artifact thật, chưa thử máy Bit.

## [2026-11-01] ingest | Bool Math tuần 6-7-8: 9 phiếu + sách Cambridge Stage 2 + kiến thức tuần 8
Duyên up 3 nguồn (`2CI3/Math/WEEK 6+7+8`, `Math/Sách Cam`, `Nội dung, Kiến thức/Kiến Thức Tuần/Tuần 8_26~30 10`). Đọc qua mount `G:`: 13 ảnh đọc bằng mắt (copy sang `raw/bool/assets/2026-11-01-*`), 2 PDF sách (91MB + 66MB, dưới ngưỡng 100MB) bằng `pdftotext -enc UTF-8` + `pdftoppm` cho hình khối chục. Snapshot `raw/bool/2026-11-01-math-phieu-w678-sach-cam-kien-thuc-tuan8-drive-snapshot.md` (chỉ trích LB Unit 6/7/8, WB 8.1; phần còn lại của sách chưa ingest). Wiki: [[bool-math-tien-te-lich-lam-tron-kien-thuc-tuan-8]], [[bool-math-tuan-6-7-8-tien-do-va-game]]; cập nhật [[bool]], [[bool-ket-qua-kiem-tra]], 2 index. Mâu thuẫn nguồn: bảng tuần 8 ghi "Unit 6 Time + Unit 7 Money" ngược sách. Điểm: W1 10/10, W6 27,5/30, W7 chưa chấm, W8 4/10 "Do it again".

## [2026-11-01] production | Game "Kho Báu Hoàng Gia" (Bool, Math tuần 8)
Artifact https://claude.ai/artifact/FDxyUzLVDdBg9ni8akMGzx (v1, riêng tư). Code `production/bool-math-tuan8/` (index.html, data-math-w8.js, tools/check-data.js, tools/real-test.js). Chặng 1 "Kho Báu Chính Tả" 202 câu gõ giống hệt phiếu/sách + chính tả từ vựng; Chặng 2 "Cung Điện Thử Thách" 91 câu đề mới biến hoá. Giao diện nhúng `bool-game-kit.css`; âm thanh/pháo hoa dùng module trung tính của `bit-game-kit.js`. Kiểm máy: check-data khớp 293 câu; real-test headless đạt (kể cả thiếu đơn vị = sai). Câu vault tự suy ghi rõ trong wiki (Marcus, Arun, 9 cách 20c, số tally cupcakes).

## [2026-11-02] lint | Đúc skill `bool-ingest-tuan` + cập nhật skill liên quan
Từ phiên Bool Math tuần 6-7-8: skill mới `bool-ingest-tuan`; sửa `game-hoa-bai-hoc`, `drive-doc-ghi-nguon`, `dung-bo-thiet-ke-game`; hub Bool trỏ tới skill. Câu hỏi chuẩn lint: quy tắc "thiếu đơn vị = sai", kiểm máy dữ liệu, mẫu 2 chặng — đã nằm trong skill + code (`check-data.js`, `real-test.js`), không chỉ trong wiki.

## [2026-11-02] ingest | Bool English tuần 6-7-8: 5 phiếu + sách Cam English + bảng kiến thức tuần 8
Duyên up 7 ảnh vào `2CI3/English/W7`. Sách Cam English không ở folder Bool mà ở `Bit/Cambridge/Level 2` (LB 229MB + WB 41MB, `pdftotext` qua mount `G:` đọc được). Bảng tuần 8 dòng English: 4.2 Light and shadow + Past simple regular. Snapshot `raw/bool/2026-11-02-english-w678-...-drive-snapshot.md`; wiki mới: khái niệm `bool-english-v-ing-was-were-past-simple-kien-thuc-tuan-6-8`, công việc `bool-english-tuan-6-7-8-tien-do-va-game`; cập nhật hub Bool, 2 index, bool-ket-qua-kiem-tra, ban-giao. Mâu thuẫn ghi nhận: phiếu 27/10 (file W8) in "WEEK 7"; Progression Check 25/25 lệch tổng thang 27.

## [2026-11-02] production | Game "Lâu Đài Tiếng Anh" (Bool, English tuần 6-7-8)
Artifact https://claude.ai/artifact/JtiGJ83yK6TNFtCtrWrZmy (v1, riêng tư). Code `production/bool-english-tuan678/`. 4 chặng: Tuần 6 (63 câu), Tuần 7 (80), Tuần 8 (96), Tổng hợp (61). Mỗi chặng có mục giống phiếu/sách và mục đề mới. check-data (luật -ing/-ed, was/were, đếm ≥3 câu nhắm mỗi lỗi thật) khớp 100%; real-test 400px toàn OK. Chưa thử trên máy Bool.

## [2026-11-02] ingest | Bool Math phiếu tiếng Việt tuần 5-8 (16 ảnh `Bool/2CI3/Toán/W5~W7`)
Phiếu "Bồi dưỡng năng lực Toán" (T5 phép chia, T6 tiền tệ, T7 thời gian) + "Hướng dẫn học cuối tuần" T6/T7/T8. Snapshot `raw/bool/2026-11-02-math-phieu-w5-w8-vn-drive-snapshot.md`, ảnh ở `raw/bool/assets/2026-11-02-math-phieu-w5-w7/`. Wiki mới: khái niệm `bool-math-phep-chia-tien-viet-thoi-gian-kien-thuc-tuan-5-8`, công việc `bool-math-tuan-5-8-tien-do-va-game`; cập nhật hub Bool, 2 index, bool-ket-qua-kiem-tra, ban-giao. "Toán lớp 2" hiểu là chương trình lớp 2 = các phiếu + sách Cambridge đã ingest (Drive không có sách riêng). Thiếu: T5 phiếu 1 câu 6 (IMG_0739), T7 phiếu 1, HDHC T5, phiếu T8; vài nét bút không rõ nên không đưa vào game.

## [2026-11-02] production | Game "Kho Báu Hoàng Gia Toán" (Bool, tuần 5-8)
Artifact https://claude.ai/artifact/FAt2tqYyDwqxY8MEbaihhD (v1, riêng tư). Code `production/bool-math-tuan5-8/`. 5 chặng = 4 tuần + chặng tổng hợp level cao; tổng 401 câu (62/78/57/166/38), mỗi chặng có mục "giống phiếu" và "đề mới nhắm lỗi thật". check-data (thêm `vdow`/`vboth`/`vplus` cho thứ-ngày tiếng Việt) khớp 100%; real-test 400px toàn OK. Chưa thử trên máy Bool.

## [2026-11-03] production | Game "Kho Báu Hoàng Gia Toán" v2: thêm hình vẽ trực quan
Duyên yêu cầu bổ sung hình như phiếu của Bool. Thêm `production/bool-math-tuan5-8/visuals-math.js` (nạp sau file dữ liệu, không sửa dữ liệu): sinh SVG từ con số trong đề cho 255/401 câu — tờ tiền VN/Mỹ + xu, hoá đơn/thối tiền, bảng giá & khuyến mãi, đồng hồ, lịch dạng lưới (thay lịch chữ), nhóm đồ vật (túi/hộp/đĩa, chia cho bạn), gà–thỏ (đếm chân), bảng chia, sơ đồ đoạn thẳng, trục số (nhảy cách, làm tròn), gạch xếp, khối chục–đơn vị, Carroll. Chỉ vẽ dữ kiện, không vẽ đáp án. Kiểm: `tools/visual-gallery.js` (chụp xem từng hình), `check-data.js` 100%, `real-test.js` 400px toàn OK. Artifact bản 2 cùng link. Chỉ sửa game này; game cũ chưa đụng (Duyên sẽ yêu cầu riêng).


## [2026-11-04] production | Lịch Bit tuần 2/11 – 8/11 (bit-lich-trinh, lần 16)
Duyên báo: thi giữa kì Toán + TV T5 5/11 và T6 6/11; nghỉ UP-ENG T7 7/11, Bit xem ba Thành đá bóng ~11h. Dựng `wiki/cong-viec/bit-lich-tuan-2026-11-02.md` (v1; chưa có trang tuần này), cập nhật tổng quan. Chặng 3, tuần 🔴 không thêm việc. Chờ Duyên: môn/giờ thi từng ngày, MathSpace T5 + Toán BG2 T6 giữ hay nghỉ, bóng rổ từ T11, giờ trận ba, ngày thi Scratch/PET.

## [2026-11-07] ingest | Bool Toán giữa kì I (4 ảnh `Bool/2CI3/Toán/3. Thi Giữa Kỳ 1`)
Bài khảo sát giữa học kì I, Bool **7,25/10** (mất 2,75: câu 4 giờ chiều −0,5 · câu 8 lịch −1 · câu 9 thẳng hàng −0,25 · câu 10 −0,5 · câu 12 khuyến mại −0,5; cộng khớp đúng 7,25). Snapshot `raw/bool/2026-11-07-math-thi-giua-ky-1-drive-snapshot.md`, ảnh ở `raw/bool/assets/2026-11-07-toan-thi-giua-ky-1/` (IMG_0884 = IMG_0885 cùng trang). Wiki mới: [[bool-math-giua-ky-1-danh-gia-de-thi-va-kien-thuc]], [[bool-math-giua-ky-1-ket-qua-va-game]]; cập nhật hub Bool, 2 index, bool-ket-qua-kiem-tra. Chưa ingest `Toán/3. W9` và `2. W8`. Lý do cô gạch ý 3 câu 10 chưa rõ.

## [2026-11-07] production | Game "Vương Miện Giữa Kì" (Bool, Toán giữa kì I)
Artifact https://claude.ai/artifact/RGDPaqwNyFB7g256R643Z3 (v1, riêng tư). Code `production/bool-math-giua-ky-1/`. Theo yêu cầu Duyên: **7 chặng nhỏ 17–20 câu** (không làm đề 60 câu dễ nản), 126 câu, có hình SVG như phiếu thật: 2 chặng gõ lại đề thật + soi lỗi, 4 chặng nhắm lỗi (giờ chiều, lịch, hình học, khuyến mại/toán đố), 1 chặng thi thử lần 2. check-data mở rộng (đếm đoạn/tam giác/tứ giác từ tọa độ, thẳng hàng, tuần sau/trước, đổi giờ, đếm dưa) khớp 100%; real-test 400px OK. Chưa thử trên máy Bool.

## [2026-11-07] ingest | Bool Toán tuần 9 (4 ảnh `Bool/2CI3/Toán/3. W9`)
HDHC tuần 9 + Phiếu bồi dưỡng số 1 + Góc thử tài. Lỗi thật: nhiều hơn/ít hơn bị đảo (16 + 2 thay vì 16 − 2; Đ/S "quýt ít hơn cam 12" ghi S), thiếu đơn vị (36 → 36 cân), tờ 300 đồng không tồn tại, chép sai số khi trừ liên tiếp (27−3−9), cộng 30+10+20 ghi 0. Raw `raw/bool/2026-11-07-math-w9-drive-snapshot.md`; wiki [[bool-math-so-trong-pham-vi-100-nhieu-it-hon-kien-thuc-tuan-9]], [[bool-math-tuan-9-tien-do-va-game]]. Phát hiện: folder W8 có `IMG_0889 (1).jpg` trùng hệt W9/IMG_0889.

## [2026-11-07] production | Game "Đảo Ngọc Thuyền Giấy" (Bool, tuần 9)
Artifact https://claude.ai/artifact/2fMM3nnaTWcwiBN4crjHXu (v1, riêng tư). Code `production/bool-math-tuan9/` (khung Kho Báu Hoàng Gia, hình SVG ngay trong data, không dùng visuals-math.js). 3 chặng tăng độ khó, 112 câu: Hang Số Đẹp (HDHC, 33), Rừng Tiền & Thuyền Giấy (phiếu số 1 + Góc thử tài, 46), Đỉnh Núi Ngọc (tổng hợp, 33). check-data khớp 100%, real-test 400 đạt, đã xem ảnh chụp. Chặng "sửa đề giữa kì" nháp xong rồi bỏ vì phiên khác đã có game giữa kì riêng.

## [2026-11-07] production | Game "Vương Miện Giữa Kì" v2 + chốt phiên
Duyên duyệt game ("xịn đẹp, hình rõ nét"). Giải thích lỗi câu 10c: Bool viết «D, E, C» rồi gạch dấu phẩy → «DEC» liền nên cô không tính là 3 điểm. Game v2: cờ `sep` (gõ liền bị chấm sai + nhắc dấu phẩy), `accept` chỉ dạng có dấu phẩy, check-data + real-test kiểm cờ này (22/22 OK). Tầng 3: skill `bool-ingest-tuan` mục 7 thêm quy tắc chấm theo cách viết + hỏi Duyên khi lý do cô trừ điểm không rõ. Cập nhật snapshot/2 trang wiki/ban-giao. Chưa ingest `Toán/3. W9`, `2. W8`.

## [2026-11-08] production | Lịch CN 8/11 – 15/11 (lần 17) + quy tắc "Xem lại & tự kiểm tra" hằng ngày
Duyên: Bit đang làm video chuẩn bị phỏng vấn học bổng IB (xong chiều 8/11); tuần 9–15/11 ưu tiên PET 14/11 + ôn phỏng vấn (kể tự nhiên, không drill), Math/Up nhẹ đều, giữ nhịp môn lớp. Dựng `wiki/cong-viec/bit-lich-tuan-2026-11-09.md` (v1, 4 khối A–D), cập nhật tổng quan + index. Tầng 3: skill `bit-lich-trinh` thêm quy tắc khối "Xem lại & tự kiểm tra" mỗi ngày kèm lý do + bước verify. Chờ Duyên: phạm vi "chốt bộ phỏng vấn", game Văn (từ vựng + đoạn 3–5 câu), ngày thi Scratch/giờ PET, MathSpace T5 + Toán BG2 T6, nguồn ôn PET.

## [2026-11-08] ingest | Học bổng IB-MYP The Dewey Schools Tây Hồ Tây 2027-28 (folder Drive `2.Tuyển Sinh CLC lớp 6/Học Bổng IB`)
Folder chỉ có 2 file: Doc "Email request" (thư báo Bit qua Vòng 2 MAP, vào Vòng 3: video ≤5' tiếng Anh về 1 phẩm chất Chân dung người học IB, hạn 11/11; portfolio; phỏng vấn 15' ngày 12/12; lịch chi tiết 27/11) và PDF hội thảo 12/9 (10 phẩm chất IB, MYP, ngưỡng MAP khối 6, mốc, kết quả cuối 18/1/2027). Raw: `raw/bit/2026-11-08-hoc-bong-ib-dewey-thu-moi-vong-3-drive-snapshot.md`, `...-hoi-thao-12-09-drive-snapshot.md`. Wiki: [[bit-hoc-bong-ib-dewey-chien-luoc-va-moc]], [[bit-hoc-bong-ib-video-ke-hoach-trien-khai]]. Lệch nguồn: slide nói hạn video 9/11 và video chứa bằng chứng hoạt động, thư mới nói 11/11 và bằng chứng mang đến phỏng vấn → thư thắng. Slide/thư không công bố % học bổng, điểm MAP của Bit hay thang chấm. Không tìm thấy bản phân tích target video Duyên+Bit đã làm (không có trên Drive/vault). Không có skill "Chiến lược DGS": dùng wiki chiến lược DGS.

## [2026-11-08] production | Trang cho Bit "Nhiệm Vụ Video IB" + cập nhật chiều 8/11
Artifact https://claude.ai/artifact/9pPwyyAfqKaJdnqSRf73yQ (riêng tư; localStorage cho tick/thẻ nhắc). Duyên báo Bit chọn Inquirers và kể chuyện Robotics (4 bạn, 3 giai đoạn, Bit đổi vai trận cuối, được tặng bộ robot) → raw `raw/bit/2026-11-08-bit-robotics-duyen-ke-cho-video-ib.md`; trang kế hoạch video thêm mục 3b (khung 4:30, Robotics + Kids A-Z + cho xem robot); trang chiến lược cập nhật nguyên liệu; Artifact sửa theo (đồng hồ/khối/thẻ nhắc). Độ dài chỉnh 3:45 → 4:30 vì nội dung tăng (3:45 là ước lượng của vault, không phải yêu cầu trường).


## [2026-11-08] ingest | Bool English tuần 8-9 (folder Drive `English/Week 8 & Week 9`) + game Cỗ Máy Thời Gian
5 ảnh: phiếu Week 8 (4/11, past simple regular + negative/question, cô chấm "Well done!") và Week 9 (6/11, chưa chấm). Raw snapshot `raw/bool/2026-11-08-english-w8-w9-phieu-past-simple-drive-snapshot.md` + 2 trang wiki [[bool-english-past-simple-didnt-did-va-on-chia-thi-tuan-8-9]], [[bool-english-tuan-8-9-tien-do-va-game]]. Lỗi thật: eated→ate, finish/chat/pretend/slip (cô sửa); Week 9 nghi: didn't thiếu động từ, bird/brush chép sai, True/False câu 3. Game https://claude.ai/artifact/1LiVtmzh3csHYMA3yXzQW2: 9 chặng (4 chặng tuần 8, 2 tuần 9, 2 ôn chia thì, 1 tổng hợp), 176 câu, mỗi chặng 18-20; check-data khớp 100%, real-test OK. Phát hiện: khung index.html có hàm `T` toàn cục — data không được khai báo `const T`.


## [2026-11-08] query | Kết quả lượt 1 game Cỗ Máy Thời Gian (Bool)
Chặng 1 Cổng -ed và -d: 18/18 = 10/10 (8/11 22:01). Ngọc: Hồng Ngọc Cẩn Thận 44, còn lại 0. Ghi vào [[bool-english-tuan-8-9-tien-do-va-game]] và [[bool-ket-qua-kiem-tra]].


## [2026-11-08] ingest | Bool Tiếng Việt tuần 6–9 + giữa kì I (folder Drive `Văn-Tiếng Việt`) + 3 game
20 ảnh: phiếu BDNL/HDHC tuần 5–9, luyện viết đoạn tuần 7/8/9, **bài khảo sát giữa kì I = 9,5/10** (mất 0,5 câu 8, câu giới thiệu). Raw `raw/bool/2026-11-08-tieng-viet-tuan6-9-giua-ky1-drive-snapshot.md` (+ ảnh gốc ở `raw/bool/assets/2026-11-08-van-tuan6-9-giua-ky1/`) + 2 trang wiki [[bool-tieng-viet-tu-loai-kieu-cau-dan-y-viet-doan-tuan-6-9]], [[bool-tieng-viet-tuan-6-9-giua-ky-1-tien-do-va-game]]. Lỗi thật: nhầm câu giới thiệu/đặc điểm; "có bao giờ … đâu" điền chấm; sót "khóm hoa"; đặc điểm sơ sài; lẫn an/ang. 3 game cùng engine mới `production/bool-van/` (câu "viết" tự đặt câu hỏi dàn ý → ghép đoạn → tự chấm, có hình SVG/emoji): Thư Viện Bút Màu (tuần 6–7, 105 câu) https://claude.ai/artifact/3QpLfptaNaCG3p6mt9yS4F · Tiệm Chữ Ngọt Ngào (tuần 8–9, 102 câu) https://claude.ai/artifact/3s9Zw1rLotASe7WYR4Qs3v · Giỏ Than Kỳ Diệu (giữa kì I, 101 câu, có thi thử lần 2) https://claude.ai/artifact/UzX4NBNJuTtHFnP89Sm4xL. check-data khớp 100%, real-test OK cả 3. Thiếu: IMG_0946 + HDHC tuần 9. Tầng 3: skill `bool-ingest-tuan` mục 10; `check-data.js` tự quét trùng tên biến với khung.

## [2026-11-08] ingest | English 5CI8 tuần 6-7 (folder Drive `Bit/5CI8_Eng/Week 6 - Week 7`) + game Sao Băng Ước Nguyện
7 ảnh phiếu Cambridge English Worksheet chủ điểm WISH (W6 now-or-generally 9,5/13; W6 now & regrets 15/20; W7 Wish sentences 15/20; W7 would–could 19/20). Raw snapshot `raw/bit/2026-11-08-eng-5ci8-tuan6-7-phieu-wish-anh-chup-snapshot.md` + ảnh `raw/bit/assets/2026-11-08-eng-5ci8-tuan6-7/` (thiếu IMG_0967). Wiki: [[bit-english-cau-truc-wish-5ci8-tuan-6-7]] (3 cấu trúc + lỗi thật: chọn nhầm thì, V3, wishes, would have, bỏ trống 3 câu cuối W7) + [[bit-english-5ci8-tuan-6-7-tien-do-va-game]]. Game https://claude.ai/artifact/NQsjwMafhuHiaoNSN4QSDQ: 9 chặng 162 câu (64 giống hệt phiếu, 6 phiếu-khoá-vault-suy, 92 mới), check-data khớp 100% + real-test OK. Chờ Duyên: ý Tanya 3 "would write" cô ✓ có sót không.

## [2026-11-09] production | Dựng lại Sheet danh sách game Bit + Bool (đủ cột tên/môn/tuần/nội dung/ngày tạo/kết quả)

Theo yêu cầu Duyên: rà các phiên gần đây (git sạch, đã push, HEAD = origin/master `212318a`), tạo lại 2 Sheet Drive bằng `create_file` CSV (Bit 10 game, Bool 11 game; đọc lại bằng download xác nhận dấu tiếng Việt), đồng bộ bảng vào `bit-ket-qua-kiem-tra` và `bool-ket-qua-kiem-tra`, sửa ID Sheet ở `bit.md`, `bool.md`, `bit-up-english-tien-do.md`, `ban-giao.md`. Sheet Bool cũ vào thùng rác; Sheet Bit cũ `1OPiyE8...` không trash được (bị chặn quyền) nên còn tồn tại song song. Ngày tạo của các game cũ (12/9–1/10) lấy từ log.md; một số ngày là xấp xỉ theo ngày ingest.

## [2026-11-09] production | Sheet riêng cho Artifact không phải game (Bit)

Duyên chỉ ra danh sách còn thiếu IB, lịch tuần… Quét `Artifact list` (54 trang, lọc phần của Bit) + grep link trong wiki: tìm ra 4 Artifact chưa từng ghi vào vault (Sổ Tay Tả Cảnh, Scratch cùng Bit x2, Ngân Hàng Đề Ôn Tập). Mở đọc nội dung 3 trang đó để mô tả đúng. Tạo Sheet `1QxLYAw...` (10 dòng) + mục mới trong `bit-ket-qua-kiem-tra`. Bool không có Artifact ngoài game. Không có Artifact "kết quả DGS" riêng. Còn mở: 2 bản Scratch trùng tên; 3 trang Up English Day 15-16 chưa mở lại kiểm nội dung.

## [2026-11-09] production | Chiến lược ôn PET 1 tuần + lịch 9–15/11 v2 (PET thi 14/11)

Duyên gửi lịch thi PET thật (T7 14/11, có mặt 7:30; Đọc 8:00, Viết 9:00, Nói 10:00–11:00 phòng 2CI5, Nghe 11:15, phòng 4CI8), folder Drive `Bit/PET_112026`, bóng rổ nghỉ cả tuần. Đọc 3 PDF (Exam Booster có text; 2 PDF Simply PET là scan → đọc mục lục + trang mẫu bằng ảnh) + liệt kê 2 audio (7-Zip). Raw `raw/bit/2026-11-09-pet-lich-thi-14-11-va-nguon-on-drive-snapshot.md`. Wiki mới: [[bit-pet-b1-cau-truc-de-diem-dat-va-ky-thuat]] (cấu trúc, bảng đổi điểm đỗ 140 = R23/W24/L17/S18, kỹ thuật, nguồn ôn), [[bit-pet-chien-luoc-on-1-tuan-9-14-11]] (mục tiêu đỗ có đệm R26/W28/L20/S21, chỉ Test 1–2, mỗi ngày 1 kỹ năng bấm giờ, luật điều chỉnh), [[bit-lich-tuan-2026-11-09-v2]] (thay v1 từ T2, v1 giữ nguyên). Lưu ý nguồn: folder có 3 PDF chứ không phải 2; đề Simply không phải Cambridge chính hãng nên bảng đổi điểm chỉ ước lượng; kỹ thuật làm bài là tổng hợp của AI, không trích sách. Chờ Duyên: giải nén/in audio-đề, ai làm "bạn thi" Speaking, giữ/rút MathSpace T5 + Toán BG2 T6, hỏi trường về bút/giấy tờ, ngày thi Scratch.

## [2026-11-09] production | Lịch tuần 9–15/11 v3 + Artifact bảng dán tường (video IB, T6 nghỉ Toán Bà, T4 nghỉ Karate)

Duyên gửi ảnh thời gian biểu dán tường, yêu cầu dựng lịch tuần cùng dạng, khối 1 giờ, ghi giờ chi tiết trong khối. Duyên báo: video IB chưa xong/chưa viết/chưa quay; đồng ý T6 nghỉ Toán Bà; T4 nghỉ Karate. Dựng `wiki/cong-viec/bit-lich-tuan-2026-11-09-v3.md` (thay v2) và Artifact https://claude.ai/artifact/XNkbCLoDjSy8P9hdhsqisA từ `production/bit-lich-tuan-2026-11-09.html` (grid 7 ngày × 9 hàng giờ, màu bút dạ theo loại, tô cột hôm nay). Không viết hộ lời video (luật `bit-luan-dgs`): chỉ xếp giờ. Chưa xem render thật của Artifact (không có công cụ preview trong phiên). Chờ Duyên: MathSpace T5, ngày thi Scratch, dung lượng link nộp video.

## [2026-11-09] production | Lịch 9–15/11 v4 + PET theo trang sách + Mini Speak 5'

Duyên: xếp lại T4 (Karate nghỉ); hỏi "thẻ nhắc 6 ô" là gì; nhờ chiến lược/game Mini Speak 5'; yêu cầu ôn PET dùng bài cụ thể trong sách, không tạo đề. OCR (Tesseract) tiêu đề trang 2 PDF scan để lập bản đồ trang. Tạo `bit-pet-noi-dung-tung-ngay-theo-sach.md` (bản đồ trang, thẻ nhắc 6 ô, Ki Meter), `bit-lich-tuan-2026-11-09-v4.md`; cập nhật Artifact lịch. Ranh giới trang ±1 chưa kiểm từng trang.

## [2026-11-09] production | Game Ki Meter (Mini Speak 5') + giải nén audio PET

Duyên chỉ ra: (1) chưa unzip 2 file nghe mà đã nói có Part nào → thừa nhận chỉ đọc tên file, giải nén bằng 7-Zip vào `PET_112026/Audio_Simply_PET` (32 mp3) và `Audio_Exam_Booster` (28 mp3); (2) "game đâu" → trước đó mới viết luật, nay dựng Artifact Ki Meter. Test: logic Ki (node) + headless Chrome chạy trọn luồng. Không dùng BitKit (công cụ cho ba/mẹ, không phải game hỏi đáp); chưa nghe âm thanh, chưa thử điện thoại.

## [2026-11-09] production | Ki Meter bản 2: trang hướng dẫn + dàn ý/tips/yếu tố ăn điểm + mẫu tham khảo

Theo Duyên: trước 5' có trang tutorial; mỗi Part có hướng dẫn + dàn ý + tips + yếu tố gây điểm + đáp án. Thêm tutorial chung, guide từng Part (P1, P4, P2, P3), mẫu tham khảo dưới từng câu (AI soạn, ghi rõ không phải đáp án sách). Test headless Chrome: 4 guide + tutorial + session render đủ. Chưa thử điện thoại.

## [2026-11-09] production | Lịch v5: T6 tổng duyệt full Test 3

Duyên: tối T6 cho Bit làm full đề 1 lần từ 16:30, nghỉ Toán. Dựng v5 (T6 xếp lại), cập nhật Artifact lịch và trang PET theo sách. Tớ coi đây là buổi tổng duyệt (sức bền + thứ tự thi), không chữa lỗi kỹ vì sát ngày thi; nêu phương án thay thế T5. OCR xác nhận trang Test 3.

## [2026-11-11] ingest | Script video IB của Bit (Doc `IB_Video Script`) + phân tích + sửa chính tả

Duyên báo Bit đã đưa script lên folder Học Bổng IB; yêu cầu ingest, phân tích, sửa chính tả (việc 3 dời sau). Raw nguyên văn `raw/bit/2026-11-11-bit-ib-video-script-goc-drive-snapshot.md`; trang `bit-hoc-bong-ib-video-script-phan-tich-va-sua-loi.md` (phân tích 5 tiêu chí, bản sửa tối thiểu giữ giọng Bit, bảng lỗi, ⚠ chỗ cần Bit xác nhận). Điểm yếu chính: đoạn suy ngẫm mâu thuẫn ("not good at teamwork") và chưa nối trường mới. Chưa ghi đè Doc của Bit trên Drive.

## [2026-11-11] ingest | Script video IB của Bit bản 2 (sửa 15:32) + viết lại phân tích

Duyên/Bit tự sửa Doc sau lần ingest đầu (15:12) và hỏi vì sao không thấy lỗi tớ nêu. Đối chiếu: "we was", "become" có thật ở bản 1; bản 2 đã sửa; tớ gõ nhầm "becoming" trong tin nhắn chat (trang vault ghi đúng). Raw bản 2 `raw/bit/2026-11-11-bit-ib-video-script-v2-drive-snapshot.md` (bản 1 giữ nguyên). Viết lại `bit-hoc-bong-ib-video-script-phan-tich-va-sua-loi.md` cho bản 2: có thêm lý do đổi vvai, "Why does it fall right away?", câu về trường mới; bỏ "not good at teamwork". Còn yếu: suy ngẫm/nối trường mới còn mỏng, ~570 từ ≈ 4:30–4:50 sát trần 5:00. Bài học: đọc lại Doc trước khi phân tích khi Duyên/Bit có thể đang sửa song song.

## [2026-11-13] production | Bool: ingest thông báo thi học kỳ I + TKB tay, lịch tuần 16–22/11

Duyên up thông báo ôn tập và lịch thi học kỳ I lớp 2CI3 (Nói từ 25/11, Toán 7/12, Science 8/12, Anh 9/12), báo TIMO vòng quốc gia CN 6/12 và gửi ảnh TKB tay của Bool (tuần 2–8/11). Raw: `raw/bool/2026-11-13-thong-bao-on-thi-hoc-ky-1-2ci3-drive-snapshot.md`, `2026-11-13-bool-tkb-tuan-2-8-11-chup-tay-drive-snapshot.md` (+ ảnh trong `raw/bool/assets/`). Trang [[bool-lich-tuan-2026-11-16]] và trang xem nhanh https://claude.ai/artifact/Q5ATd1AYvKo4hPBMpBpTKq (khuôn lịch Bit 9/11, màu Bool). Đọc ảnh HEIC bằng codec Windows (pip bị chặn). Chờ Duyên: lớp Speaking cô Cathy, kênh Speaking, giờ ngủ, TIMO online hay không, phiếu Science. Chưa dựng chiến lược chi tiết từng môn và game Science.

## [2026-11-13] production | Bit: lich tuan 9-15/11 v6 (T6 tong duyet PET + chua de)

Duyen bao toi T4 11/11 va T5 12/11 Bit chua lam PET, toi T6 13/11 nghi Toan Ba, nho de xuat full skill + chua de. Dung [[bit-lich-tuan-2026-11-09-v6]] (thay v5, v5 chi them dong "Thuc te"): T6 Test 3 full Doc 16:30 / Viet 17:25 / Nghe 18:25, Speaking mock Test 1 luc 19:00 (thay Present), chua de 20:15-21:00 (rut so loi <=3 dong, Writing Duyen chup gui toi cham), ngu 21:30. Bo Viet/Nghe Test 2 (thay bang Test 3). Cho Duyen: gio Bit ve, ai dong giam khao Speaking, anh bai Viet Test 3. Mai thi PET 14/11.

## [2026-11-17] ingest | MathSpace CĐ3: Buổi 3 Tăng cường 5/11 + Buổi 4 12/11 (hình thang) + game thêm 5 chặng

Duyên up 2 folder mới. Raw: `raw/mathspace-cd3/2026-11-17-nguon-tang-cuong-5-11-va-buoi-4-12-11.md` + `assets/b3tc/` (3 ảnh bảng) + `assets/b4/` (9 ảnh vở iPad của Bit 16/11) + 4 PDF MathX (BTVN Tăng cường số 1, GT B3&4, BTVN B3). Folder **lệch quy ước 2 thư mục** (phẳng, không Doc nhận xét cô, buổi 4 không có ảnh bảng); `Buổi 3_29102026` chưa ingest. Wiki: [[bit-mathspace-cd3-hinh-thang-va-on-ti-so-kien-thuc]] + [[bit-mathspace-cd3-buoi-3-4-tang-cuong-tien-do]]. Bài làm thật: BTVN B3 12/12 đúng (tự sửa 80→50, 644→322 quên chia 2; bỏ trống Đáp số bài 10, 12); bài 7–12 buổi 4 khớp MathX (nhiều khả năng chép theo cô). Game "Tinh Vân Tam Giác" version 3, cùng link: thêm 5 chặng (tc1, tc2, ht1, ht2, ht3 — chặng đầu y hệt đề cũ, chặng sau đề mới) bằng module `data-cd3-b34.js`; check-data + verify-b34 (tọa độ) + real-test 9 chặng OK. Chưa thử trên máy Bit.

## [2026-11-17] ingest | Bit Science 5CI8 Week 12 (Unit 1 + Unit 2) + game Trạm Thí Nghiệm Quark

Duyên up folder `Bit/5CI8_Science/Week 12` (13 ảnh phiếu ôn HK1) + chỉ SGK Cambridge Level 6. Raw: snapshot `raw/bit/2026-11-17-science-5ci8-tuan12-...-drive-snapshot.md` + ảnh `assets/2026-11-17-science-w12/`. Wiki: [[bit-science-unit-1-co-the-nguoi-unit-2-vat-chat-kien-thuc-on-hk1]], [[bit-science-5ci8-tuan-12-tien-do-va-game]]. Unit 1 cô chấm 45,5/58 (lỗi: pulse/circulation, diaphragm, virus↔bacteria, tears); Unit 2 chưa chấm → 7 câu "vault suy" cần đối chiếu (Ex.5c, 8-C, 9…). Game `production/bit-science-w12/`: 10 chặng 186 câu (3 chặng/Unit giống hệt phiếu + 2 level up/Unit theo SGK LB6 + nhánh TWS khung 0097); check-data khớp 100% + real-test OK; lần đầu check-data bắt lỗi đáp án dồn ở vị trí A (97/114) → xáo cố định. Khung CT 0097: chưa tra được mã mục tiêu chi tiết. Folder `Enquery` (~50 ảnh) + `Week 11` chưa ingest.

## [2026-11-17] production | Game Science Quark: thêm đồng hồ từng chặng (v2)

Duyên nhắc game chưa setup time; cô test tốc độ Unit 1 (58 điểm/15'). Giờ chia theo điểm phiếu: U1 5'+4'+6' = 15'; U2 4'+4,5'+3'; level up 10'. Giờ mềm + 'đúng trong giờ' + nút Tính giờ; chi tiết ở [[bit-science-5ci8-tuan-12-tien-do-va-game]].

## [2026-11-17] production | Game Science Quark v3: Chế độ Thi (nộp bài mới chấm) + đồng hồ góc phải

Duyên đề xuất chấm sau khi làm hết chặng và đồng hồ nổi bật hơn. Thêm Chế độ Thi/Ôn, màn 'Chấm từng câu', đồng hồ cố định góc trên phải; chi tiết ở [[bit-science-5ci8-tuan-12-tien-do-va-game]].

## [2026-11-17] ingest | Cambridge HK1 5CI: thông báo nội dung ôn + lịch thi, chiến lược 17/11–9/12, demo Toán–Văn

Duyên up `5CI8_chung/Bit_Ôn Tập Học Kì 1_Cam` (PDF 7 trang, thông báo 13/11). Raw: `raw/bit/2026-11-17-cambridge-hk1-thong-bao-noi-dung-on-tap-drive-snapshot.md`. Wiki: [[bit-cambridge-hk1-noi-dung-on-tap-va-lich-thi]] (Nói từ 25/11 · Toán 7/12 · Science 8/12 · Anh LRW 9/12; từ vựng, ngữ pháp, chủ đề 3 môn; vault đã có/thiếu gì), [[bit-chien-luoc-on-hk1-cambridge-17-11-9-12]] (4 vòng đo → Speaking → thi thử → taper, khối tuần mẫu giữ UP-ENG/MathSpace/Next Nobel, Memohack 15' + nến + 30' game/hoạt hình mỗi ngày), [[bit-lich-demo-on-toan-van-sau-hk1-cam-10-12-3-1]] (demo, thi đề chung dự đoán sau Tết dương lịch). Đính chính mốc Speaking 23–28/11 / Written 30/11–5/12 ở [[bit-moc-chay-den-het-thang-11-2026]]. Lỗ hổng: Science mảng 3+4 (đá, đất, chuỗi thức ăn) chưa chạm, chưa có dữ liệu Math Cam 5CI8, English tuần 8–12. Chưa dựng lịch chi tiết từng ngày: chờ Duyên trả lời 8 câu ở mục 9 trang chiến lược.

## [2026-11-17] production | Lịch tuần 16–22/11 (v1) cho Bit, vòng 1 ôn HK1 Cam

Duyên trả lời 5 câu: Nói thi cả tuần từ 25/11 theo thứ tự danh sách → Speaking phải xong trong tuần này; Present kết hợp Speaking Cam; chưa cần cấu trúc đề; nhắc mai 18/11 up folder; Tết dương chỉ nghỉ 1/1 → demo Toán–Văn thi 4/1. Dựng [[bit-lich-tuan-2026-11-16]] (S: Speaking 5 lần + mock T6/CN · M: Tinh Vân Tam Giác · U: Đạo Tràng Ninja · Quark Thi T3), cập nhật [[bit-thoi-gian-bieu-hien-tai]], [[bit-chien-luoc-on-hk1-cambridge-17-11-9-12]] mục 10, demo Toán–Văn.

## [2026-11-17] production | Artifact lịch tổng quan HK1 + hệ thống game ôn tập

Duyên nhờ Artifact lịch tổng quan đến hết kỳ thi và đề xuất game có hệ thống. Artifact https://claude.ai/artifact/BgyGVQeF6w6o7ujMJP5xiL (4 tuần dạng lịch, đếm ngược mốc thi, nhịp ngày, bảng 14 game: 7 có sẵn, 7 đề xuất dựng theo 4 vòng Đo/Vá/Thi thử/Giảm tải). Nguồn `production/bit-lich-tong-quan-hk1-17-11-9-12.html`; chi tiết [[bit-chien-luoc-on-hk1-cambridge-17-11-9-12]] mục 11.

## [2026-11-17] ingest | Bool Science Cambridge Stage 2 (phiếu 11/8–8/11 + Learner's Book/Workbook): kiến thức 3 chủ đề HK1 + bản đồ phủ

Môn Science của Bool chưa từng ingest dù dữ liệu có trên Drive từ 1/11. Đọc đủ 52/52 ảnh (43 "Week 1 ~ 5" thực ra là phiếu 11/8→24/10 + 9 "Week 8 & 9"), mục lục + nội dung LB/WB Unit 2–4 (pdftotext, PDF sample có watermark, sách không in đáp án; mở ảnh tháp thực phẩm LB tr.107). Raw: `raw/bool/2026-11-17-science-week1-5-week8-9-sach-cam-drive-snapshot.md` (+ ảnh thu nhỏ `raw/bool/assets/2026-11-17-science/`). Wiki: [[bool-science-cam-stage2-kien-thuc-hk1]] (Forces and movement · Getting materials right · Humans and animals grow), [[bool-science-tuan-1-9-tien-do]] (10 phiếu có điểm 169/194, lỗi thật, bản đồ phủ). Cập nhật hub `bool.md`, 2 index, `bool-ket-qua-kiem-tra.md`. Lỗ hổng: Week 8 Keeping healthy (/31) phiếu trống; Teeth/8-10/20-9/22-10 chưa chấm; 3 loại răng, squeeze/elastic, twins/stripes chưa có phiếu; thí nghiệm cushion Bool điền sai dạng. Chưa dựng game (chờ Opus quyết). Ngày một phiếu (Unit 3.5, 28/30) ghi "2-9" nhiều khả năng 2/10.

## [2026-11-17] production | Bool: chiến lược ôn HK1 Cam + lịch tuần 16/11 bản 2 + đề xuất hệ thống game
Theo yêu cầu Duyên (focus 3 môn Cam, TIMO trùng, giữ Toán–Văn, đích TOP 1% NSS). Duyên chốt: TIMO offline sáng CN 6/12; ngủ 22h; Tết DL chỉ nghỉ 1/1 nên Toán–Văn thi sớm nhất T2 4/1/2027 (sửa luôn demo của Bit). Trang [[bool-chien-luoc-on-hk1-cam-17-11-9-12]] (5 pha, phân bổ khối, Sổ lỗi ngớ ngẩn, phân vai agent, mục 10b đề xuất game chờ duyệt) + [[bool-lich-tuan-2026-11-16-v2]] (bản 1 giữ nguyên), Artifact https://claude.ai/artifact/EUp5JQsc6jFz52gJT9RJM6 (Sonnet dựng, chưa thử 400px/dark). Phát hiện Science bị bỏ sót qua 3 phiên → tầng 3: skill `bool-ingest-tuan` mục 1 bắt buộc liệt kê mọi folder môn trước khi kết luận thiếu dữ liệu. Opus soát ingest Science: tổng điểm khớp 169/194, sửa câu mơ hồ về kẹp giấy trong snapshot.

## [2026-11-17] production | Chiến lược sử dụng game ôn HK1 (lộ trình dựng, người làm, giờ chơi)

Duyên nhờ chiến lược dùng game hiệu quả. Trang [[bit-chien-luoc-su-dung-game-on-hk1]]: 7 nguyên tắc (1 chặng 15–20'/khối, đúng vòng/chế độ, lặp sau 2 và 6 ngày, ngưỡng 80%/65%, game giải trí tách khỏi game ôn), bảng ai làm gì, lộ trình dựng 10 mốc, giờ chơi từng ngày trên lịch Bit; Artifact lịch tổng quan cập nhật version 2.
