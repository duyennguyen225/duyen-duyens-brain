/*
NGÂN HÀNG CÂU HỎI — Game "Trạm Vũ Trụ Toán" (Toán MathSpace, ôn giữa kì I)
======================================================================
v2 (2026-09-26) — SUPERSEDES bản 2026-09-25-toan-mathspace-ngan-hang-cau-hoi-giuaki1.js (v1, vẫn
giữ nguyên làm lịch sử, không sửa). Lý do có v2: Duyên upload 2 file đáp án chính thức của MathX
(đề cương + 5 đề) — xem raw/bit/2026-09-26-mathx-dap-an-chinh-thuc-drive-snapshot.md. Đối chiếu
từng câu: đề cương (B1-B4, 50 câu) khớp 100%; 5 đề (C1-C5, 52 câu) phát hiện 4 câu bị đọc nhầm thứ
tự tử/mẫu số lúc OCR ban đầu, đã sửa cả câu hỏi lẫn đáp án ở C1(Bài1a), C2(Bài4a, Bài4c), C5(Bài1a)
— chi tiết bảng đối chiếu ở file snapshot nói trên.

Link Artifact: https://claude.ai/artifact/9jHLEJoPb8oC6Hsd8iYnJT (version 2, xem link hiện hành ở
wiki/cong-viec/bit-ket-qua-kiem-tra.md — Artifact có thể được cập nhật thêm subject/đề mới sau lần
này, còn file dưới đây LUÔN là bản snapshot đúng lúc publish version này, không tự cập nhật theo).

NGUỒN CÂU HỎI (theo 3 trạm, xem chi tiết wiki/cong-viec/bit-mathspace-tien-do.md và
wiki/khai-niem/bit-mathspace-toan-lop-5-dang-bai-va-phuong-phap.md):
- Trạm "Số thập phân & Tỉ số phần trăm" (đề A1-A4): lấy nguyên đáp án đã giải sẵn trong giáo trình
  MathSpace Quyển 2 Buổi 1-5 (raw/bit/2026-09-25-mathspace-toan-lop-5-tai-lieu-drive-snapshot.md).
  Đề A4 dựa trên nội dung Minitest Buổi 5 (17/9/2026) — phiếu này vẫn CHƯA có đáp án chính thức
  trong Drive tính đến 26/9, vẫn là AI tự giải — nếu Duyên gửi đáp án chính thức, đối chiếu đề A4.
- Trạm "Đề cương ôn tập giữa kì I" (đề B1-B4) và trạm "5 Đề ôn tập giữa kì I" (đề C1-C5): nguồn là
  MathX Lớp 5 (bộ Kết nối tri thức). Đã đối chiếu với đáp án chính thức (upload 26/9) — B1-B4 khớp
  100%, C1-C5 đã sửa 4 câu sai (xem trên). Phần còn lại của C1-C5 (48/52 câu) đã đối chiếu khớp.
- Một số câu gốc bị OCR làm vỡ định dạng phân số hoặc cần xem hình vẽ minh hoạ đã bị BỎ QUA khi đưa
  vào game — không suy đoán liều để tránh đưa đáp án sai (ví dụ: 3 câu có hình vẽ minh hoạ, vài câu
  phân số phức tạp khác không đối chiếu lại từng câu một).

CÁCH DÙNG LẠI:
1. Đây là khối JS lấy thẳng từ giữa file HTML đã publish (đoạn từ `function mk(...)` đến trước dòng
   `var UNIT_INDEX = {};`) — dán lại nguyên đoạn này vào bất kỳ bản copy nào của khung engine
   "Trạm Vũ Trụ" (xem raw/bit/2026-09-22-tram-vu-tru-engine-skeleton-v2.html) để dựng lại y hệt game
   này mà không cần đọc ngược Artifact.
2. Muốn thêm subject/đề mới cho khoá Toán MathSpace (ví dụ khi có tài liệu buổi học bù 27/9, hoặc
   Q2 buổi 6 trở đi): đọc lại Artifact hiện hành bằng Artifact tool (action "read"), lấy khung trang
   + SUBJECTS mới nhất (có thể đã khác bản dưới đây nếu đã cập nhật thêm), CHÈN THÊM subject/đề mới,
   publish lại cùng URL — không tạo Artifact game Toán mới tách rời (xem bước 6 skill
   `game-hoa-bai-hoc`).
======================================================================
*/
function mk(prompt, correct, wrongs, tip){
  var opts=[{text:correct,correct:true}].concat(wrongs.map(function(w){return{text:w,correct:false};}));
  return {prompt:prompt, options:opts, tip:tip};
}

/* ====== NỘI DUNG CÂU HỎI ====== */
var SUBJECTS = [
  { key:'stp_pt', title:'Số thập phân & Tỉ số phần trăm', icon:'🛰️', accent:'#38bdf8',
    des:[
      { id:'A1', label:'Đề 1 · Đọc – viết – so sánh số thập phân', ref:'MathSpace Quyển 2 Buổi 1', questions:[
        mk('Viết số thập phân gồm: 3 chục, 2 đơn vị, 1 phần mười, 0 phần trăm, 4 phần nghìn.', '32,104', ['32,14','3,2104','320,104'], 'Phần nguyên = 3 chục + 2 đơn vị = 32. Phần thập phân: 1 phần mười – 0 phần trăm – 4 phần nghìn = 0,104. Ghép lại: 32,104.'),
        mk('Phân số 5/8 viết dưới dạng số thập phân là bao nhiêu?', '0,625', ['0,58','0,865','1,6'], '5/8 = 625/1000 (nhân cả tử và mẫu với 125) = 0,625.'),
        mk('So sánh 8,999 và 9,001.', '8,999 < 9,001', ['8,999 > 9,001','8,999 = 9,001'], 'So phần nguyên trước: 8 < 9 nên 8,999 < 9,001, không cần so tiếp phần thập phân.'),
        mk('Sắp xếp 19,75; 19,57; 15,79; 15,97; 17,59; 17,95 theo thứ tự TỪ LỚN ĐẾN BÉ.', '19,75; 19,57; 17,95; 17,59; 15,97; 15,79', ['19,75; 17,95; 19,57; 15,97; 17,59; 15,79','15,79; 15,97; 17,59; 17,95; 19,57; 19,75'], 'So phần nguyên trước (19 > 17 > 15); phần nguyên bằng nhau mới so tiếp phần thập phân.'),
        mk('6dm đổi ra mét là bao nhiêu?', '0,6 m', ['6 m','0,06 m','60 m'], '1m = 10dm nên 6dm = 6/10 m = 0,6 m.'),
        mk('2345kg đổi ra tấn là bao nhiêu?', '2,345 tấn', ['23,45 tấn','0,2345 tấn','234,5 tấn'], '1 tấn = 1000kg, nên 2345kg = 2345/1000 = 2,345 tấn.'),
        mk('15m² 27dm² đổi ra m² là bao nhiêu?', '15,27 m²', ['15,027 m²','152,7 m²','1,527 m²'], '1m² = 100dm², nên 27dm² = 0,27m². 15m² + 0,27m² = 15,27m².'),
        mk('Tìm 6 số thập phân nằm giữa 199,901 và 199,902 (có 4 chữ số phần thập phân).', '199,9011 · 199,9012 · 199,9013 · 199,9014 · 199,9015 · 199,9016', ['199,91 · 199,92 · 199,93 · ...','Chỉ có 1 số: 199,9015'], 'Thêm 1 chữ số vào sau, các số nằm giữa là 199,9011 đến 199,9019 — chọn 6 số đầu tiên.'),
        mk('Trong số 18,352, chữ số ở hàng phần trăm là chữ số nào?', '5', ['3','8','2'], 'Sau dấu phẩy: 3 là phần mười, 5 là phần trăm, 2 là phần nghìn.'),
        mk('0,42 m² đổi ra dm² là bao nhiêu?', '42 dm²', ['4,2 dm²','420 dm²','0,42 dm²'], '1m² = 100dm², nên 0,42m² = 0,42 × 100 = 42dm².')
      ]},
      { id:'A2', label:'Đề 2 · Bốn phép tính + tính thuận tiện', ref:'MathSpace Quyển 2 Buổi 2-3', questions:[
        mk('Đặt tính rồi tính: 0,912 + 14,87 = ?', '15,782', ['15,872','14,782','1,5782'], 'Đặt các dấu phẩy thẳng cột rồi cộng như số tự nhiên: 0,912 + 14,870 = 15,782.'),
        mk('151,1 – 90,859 = ?', '60,241', ['61,241','60,251','59,241'], 'Đặt tính trừ thẳng cột dấu phẩy: 151,100 − 90,859 = 60,241.'),
        mk('6,8 × 54 = ?', '367,2', ['36,72','3672','3,672'], 'Nhân như số tự nhiên (68×54=3672); phần thập phân của 6,8 có 1 chữ số nên tách 1 chữ số từ phải sang: 367,2.'),
        mk('126,58 × 10 = ?', '1265,8', ['12,658','12658','1,2658'], 'Nhân với 10 → chuyển dấu phẩy sang phải 1 chữ số.'),
        mk('14,45 : 0,1 = ?', '144,5', ['1,445','14,45','1445'], 'Chia cho 0,1 cũng là chuyển dấu phẩy sang phải 1 chữ số (giống nhân với 10).'),
        mk('23,56 : 6,2 = ?', '3,8', ['38','0,38','3,08'], 'Chuyển dấu phẩy số bị chia và số chia cùng sang phải 1 chữ số rồi chia như số tự nhiên: 235,6 : 62 = 3,8.'),
        mk('Tính thuận tiện: 13,28 × 9,9 + 13,28 × 0,1 = ?', '132,8', ['13,28','1328','1,328'], 'Đặt thừa số chung 13,28: 13,28 × (9,9+0,1) = 13,28×10 = 132,8.'),
        mk('Tính thuận tiện: 101 × 34 + 10,1 × 130 − 1,01 × 2700 = ?', '2020', ['101','20,20','202'], 'Đưa tất cả về thừa số chung 101: 101×34 + 101×13 − 101×27 = 101×(34+13−27) = 101×20 = 2020.'),
        mk('Tính thuận tiện: 4,86 × 0,25 × 40 = ?', '48,6', ['4,86','486','0,486'], 'Nhóm 0,25×40=10 trước: 4,86×10=48,6.'),
        mk('63,7 + 49,8 = ?', '113,5', ['112,5','113,15','103,5'], 'Cộng thẳng cột dấu phẩy: 63,7 + 49,8 = 113,5.')
      ]},
      { id:'A3', label:'Đề 3 · Tỉ số phần trăm — 3 dạng cơ bản', ref:'MathSpace Quyển 2 Buổi 4&5', questions:[
        mk('Tìm tỉ số phần trăm của 15 và 75.', '20%', ['15%','5%','75%'], 'Dạng 1: 15:75 = 0,2 = 20%.'),
        mk('Tìm 20% của 300.', '60', ['20','600','15'], 'Dạng 2: 300 : 100 × 20 = 60.'),
        mk('15% của một số là 60. Số đó là bao nhiêu?', '400', ['40','900','4'], 'Dạng 3: 60 : 15 × 100 = 400.'),
        mk('18% của 235kg là bao nhiêu ki-lô-gam?', '42,3 kg', ['4,23 kg','423 kg','23,5 kg'], '235 × 18 : 100 = 42,3 kg.'),
        mk('Một lớp 250 học sinh, 30% là nữ. Số học sinh nam hơn nữ bao nhiêu em?', '100 em', ['75 em','175 em','50 em'], 'Nữ = 250×30% = 75 em. Nam = 250−75 = 175 em. Nam hơn nữ = 175−75 = 100 em.'),
        mk('Một tấm vải sau khi giặt co mất 2% chiều dài, còn lại 58,8m. Tấm vải ban đầu dài bao nhiêu?', '60 m', ['59,8 m','57,6 m','61,2 m'], '58,8m ứng với 98% (100%−2%). Ban đầu = 58,8 : 98% = 60m.'),
        mk('Cửa hàng bán 1,5 tấn xi măng, lượng còn lại bằng 87,5% lượng ban đầu. Cửa hàng có tất cả bao nhiêu tấn?', '12 tấn', ['10,5 tấn','1,71 tấn','13,5 tấn'], '1,5 tấn ứng với 12,5% (100%−87,5%). Tổng = 1,5 : 12,5% = 12 tấn.'),
        mk('Gửi tiết kiệm 10 triệu đồng, lãi suất 1,2%/tháng. Sau 1 tháng có cả gốc và lãi là bao nhiêu?', '10 120 000 đồng', ['10 200 000 đồng','10 012 000 đồng','11 200 000 đồng'], '10 000 000 × (100%+1,2%) = 10 120 000 đồng.'),
        mk('Trộn 30 tấn quặng chứa 45% sắt với 50 tấn quặng chứa 75% sắt. Hỗn hợp chứa bao nhiêu % sắt?', '63,75%', ['60%','58,5%','51%'], 'Khối lượng sắt = 30×45% + 50×75% = 51 tấn. Tỉ lệ = 51 : (30+50) = 63,75%.'),
        mk('270 công nhân nữ chiếm 40% tổng số công nhân nhà máy. Nhà máy có tất cả bao nhiêu công nhân?', '675 công nhân', ['108 công nhân','270 công nhân','337 công nhân'], '270 ứng với 40%. Tổng = 270 : 40% = 675 công nhân.')
      ]},
      { id:'A4', label:'Đề 4 · Tổng hợp — giống Minitest 17/9', ref:'Minitest MathSpace Quyển 2 Buổi 5 (17/9/2026)', questions:[
        mk('Một bạn cộng số tự nhiên với số thập phân (2 chữ số phần thập phân) nhưng bỏ quên dấu phẩy nên được 3312, còn tổng ĐÚNG là 416,25. Số thập phân đó là số nào?', '29,25', ['32,12','41,25','2,925'], 'Gọi A là số tự nhiên, B là số thập phân: A+B=416,25 và A+100×B=3312. Trừ 2 vế: 99B=2895,75 → B=29,25.'),
        mk('(Tiếp câu trên) Số tự nhiên đó là số nào?', '387', ['416','29','358'], 'A = 416,25 − 29,25 = 387. Kiểm tra: 387 + 2925 (bỏ dấu phẩy của 29,25) = 3312 ✓.'),
        mk('Tính thuận tiện: 20,22 × 75 + 20,22 + 20,22 × 24 = ?', '2022', ['202,2','20220','2,022'], '20,22 × (75+1+24) = 20,22×100 = 2022.'),
        mk('Tính thuận tiện: 17 : 0,2 + 17 : 0,25 + 17 = ?', '170', ['17','1700','85'], '17×5 + 17×4 + 17×1 = 17×(5+4+1) = 17×10 = 170.'),
        mk('Tính thuận tiện: 115 × 17 + 11,5 × 460 − 1,15 × 1300 = ?', '5750', ['−7705','575','57500'], 'Đưa về thừa số chung 11,5: 11,5×170 + 11,5×460 − 11,5×130 = 11,5×500 = 5750.'),
        mk('Hình chữ nhật dài 50cm, rộng 30cm. Tỉ số % của chiều rộng so với chiều dài là bao nhiêu?', '60%', ['50%','30%','150%'], '30 : 50 = 0,6 = 60%.'),
        mk('Đàn gà có 150 con, 20% là gà trống. Đàn gà có bao nhiêu con gà mái?', '120 con', ['30 con','100 con','130 con'], 'Gà trống = 150×20% = 30 con. Gà mái = 150−30 = 120 con.'),
        mk('Bác Lan mang trứng ra chợ. Sáng bán 25% tổng số, chiều bán 40% số còn lại, cuối cùng còn 135 quả. Lúc đầu bác mang bao nhiêu quả?', '300 quả', ['225 quả','270 quả','180 quả'], 'Sau sáng còn 75%. Chiều bán 40% của 75% = 30%, còn lại 45% = 135 quả → tổng = 135 : 45% = 300 quả.'),
        mk('Gửi 20 triệu đồng, lãi suất 2%/tháng (lãi gộp vào gốc). Sau 2 tháng lấy về bao nhiêu?', '20 808 000 đồng', ['20 800 000 đồng','20 400 000 đồng','21 616 000 đồng'], 'Sau tháng 1: 20 000 000×1,02=20 400 000. Sau tháng 2: 20 400 000×1,02=20 808 000.'),
        mk('Điện thoại giá 2 000 000đ, giảm 20% rồi giảm tiếp 15% trên giá đã giảm. Giá bán cuối cùng là bao nhiêu?', '1 360 000 đồng', ['1 300 000 đồng','1 600 000 đồng','1 700 000 đồng'], 'Giảm lần 1: 2 000 000×80%=1 600 000. Giảm lần 2: 1 600 000×85%=1 360 000.')
      ]}
    ]
  },
  { key:'decuong', title:'Đề cương ôn tập giữa kì I', icon:'🗺️', accent:'#4ade80',
    des:[
      { id:'B1', label:'Đề 1 · Trắc nghiệm câu 1-15', ref:'MathX — Đề cương ôn thi giữa HK1, câu 1-15', questions:[
        mk('Số "bảy triệu ba trăm linh năm nghìn không trăm mười tám" được viết là:', '7 305 018', ['7 350 018','7 305 180','7 035 018'], 'Bảy triệu = 7 000 000; ba trăm linh năm nghìn = 305 000; không trăm mười tám = 018. Ghép lại: 7 305 018.'),
        mk('Trong số 4 682 135, chữ số 6 có giá trị là:', '600 000', ['6 000','60 000','6 000 000'], '4 682 135: 6 ở hàng trăm nghìn → giá trị 600 000.'),
        mk('Phân số 17/5 được viết dưới dạng hỗn số là:', '3 2/5', ['2 7/5','3 1/5','4 2/5'], '17 : 5 = 3 dư 2, nên 17/5 = 3 2/5.'),
        mk('Hỗn số 4 3/7 được viết dưới dạng phân số là:', '31/7', ['28/7','19/7','15/7'], '4 3/7 = (4×7+3)/7 = 31/7.'),
        mk('Sắp xếp 2/3; 3/4; 5/6; 7/8 theo thứ tự TĂNG DẦN — dãy nào đúng?', '2/3; 3/4; 5/6; 7/8', ['7/8; 5/6; 3/4; 2/3','3/4; 2/3; 7/8; 5/6','5/6; 7/8; 2/3; 3/4'], 'Mỗi phân số có dạng (mẫu số−1)/mẫu số — mẫu số càng lớn thì phân số càng gần 1 (càng lớn): 2/3<3/4<5/6<7/8.'),
        mk('Kết quả của phép tính 2 1/4 + 1 1/2 là:', '3 3/4', ['3 1/4','4 1/4','4 3/4'], '2 1/4 = 2,25; 1 1/2 = 1,5. Tổng = 3,75 = 3 3/4.'),
        mk('Một lớp có 120 quyển truyện, trong đó 3/5 số truyện là truyện khoa học. Lớp đó có bao nhiêu quyển truyện khoa học?', '72 quyển', ['48 quyển','60 quyển','75 quyển'], '120 × 3/5 = 72 quyển.'),
        mk('Giá trị của biểu thức (3 1/2 + 2 3/4) × 4/5 là:', '5', ['4','5 1/4','6 1/4'], '3 1/2+2 3/4 = 6,25. 6,25×0,8 = 5.'),
        mk('Một bể có 250 lít nước. Buổi sáng dùng 2/5 lượng nước; buổi chiều dùng 1/3 lượng nước còn lại. Sau hai buổi, bể còn lại bao nhiêu lít nước?', '100 lít', ['80 lít','90 lít','150 lít'], 'Sáng dùng 250×2/5=100, còn 150. Chiều dùng 150×1/3=50, còn 150−50=100 lít.'),
        mk('Số "ba mươi sáu phẩy bốn trăm linh năm" được viết là:', '36,405', ['36,45','36,045','360,405'], '36 đơn vị, 4 phần mười – 0 phần trăm – 5 phần nghìn → 36,405.'),
        mk('Trong số 18,352, chữ số ở hàng phần trăm là:', '5', ['1','2','3'], 'Sau dấu phẩy: 3(phần mười), 5(phần trăm), 2(phần nghìn).'),
        mk('Phân số 37/100 được viết dưới dạng số thập phân là:', '0,37', ['3,7','0,037','37,0'], '37/100 = 0,37 (2 chữ số phần thập phân vì mẫu số có 2 số 0).'),
        mk('Hỗn số 5 9/100 được viết dưới dạng số thập phân là:', '5,09', ['5,9','5,009','59,0'], '5 9/100 = 5 + 0,09 = 5,09.'),
        mk('Số lớn nhất trong các số 6,45; 6,405; 6,54; 6,504 là:', '6,54', ['6,45','6,405','6,504'], 'So phần nguyên bằng nhau (6), rồi phần mười: 5>4 nên 6,54 và 6,504 lớn hơn; so tiếp phần trăm: 6,54 có 4, 6,504 có 0 → 6,54 lớn nhất.'),
        mk('Có bao nhiêu chữ số x thoả 4,x7 < 4,56?', '5 chữ số', ['4 chữ số','6 chữ số','7 chữ số'], 'x là chữ số hàng phần mười: 4,07 đến 4,47 (x=0,1,2,3,4) đều <4,56; x=5 cho 4,57>4,56 không thoả. Có 5 chữ số.')
      ]},
      { id:'B2', label:'Đề 2 · Trắc nghiệm câu 16-30', ref:'MathX — Đề cương ôn thi giữa HK1, câu 16-30', questions:[
        mk('Dùng mỗi chữ số 0, 2, 5 đúng một lần để viết số thập phân có 1 chữ số phần nguyên, 2 chữ số phần thập phân. Số lớn nhất bé hơn 5 viết được là:', '2,50', ['2,05','5,02','0,52'], 'Phần nguyên phải bé hơn 5, chọn lớn nhất có thể là 2; 2 chữ số còn lại (0,5) xếp giảm dần ở phần thập phân: 2,50.'),
        mk('3km 45m = ? m', '3045', ['345','30045','3450'], '1km=1000m, nên 3km 45m = 3000+45 = 3045m.'),
        mk('2 tấn 315kg = ? kg', '2315', ['2351','2135','20315'], '1 tấn=1000kg, nên 2 tấn 315kg = 2000+315 = 2315kg.'),
        mk('3km² 20ha = ? ha', '320', ['302','3020','32'], '1km²=100ha, nên 3km² = 300ha. 300+20 = 320ha.'),
        mk('Một khu đất hình chữ nhật dài 250m, rộng 80m. Diện tích khu đất là:', '2 ha', ['20 ha','200 ha','1 ha'], 'Diện tích = 250×80 = 20 000m² = 2ha (1ha=10 000m²).'),
        mk('Một khu đất rộng 3ha. Dùng 8000m² làm sân, chia đều phần còn lại thành 4 ô. Diện tích mỗi ô là:', '5 500 m²', ['7 500 m²','5 000 m²','6 500 m²'], '3ha=30 000m². Còn lại=30 000−8 000=22 000m². Mỗi ô=22 000:4=5 500m².'),
        mk('Bác An thu hoạch 2 tấn 35kg hạt điều và hạnh nhân, hạnh nhân chiếm 2/5 tổng khối lượng. Bác An thu hoạch được số ki-lô-gam hạt điều là:', '1 221 kg', ['814 kg','914 kg','1 231 kg'], 'Tổng=2035kg. Hạt điều = tổng×3/5 = 2035×3/5 = 1221kg.'),
        mk('Một kho thóc: lần 1 chuyển 2/5 số thóc, lần 2 chuyển 1/3 số còn lại, sau hai lần kho còn 240kg. Lúc đầu kho có bao nhiêu ki-lô-gam thóc?', '600 kg', ['400 kg','480 kg','720 kg'], 'Sau lần 1 còn 3/5 tổng. Lần 2 chuyển 1/3×3/5=1/5 tổng, còn lại 3/5−1/5=2/5 tổng=240kg → tổng=600kg.'),
        mk('Khu đất hình vuông cạnh 60m. Dùng 2/5 diện tích xây nhà, phần còn lại làm vườn. Diện tích làm vườn là:', '2 160 m²', ['1 440 m²','2 400 m²','3 600 m²'], 'Diện tích=3600m². Vườn=3600×3/5=2160m².'),
        mk('Thửa ruộng hình chữ nhật dài 375m, rộng 240m. Mỗi héc-ta thu 60 tạ thóc. Số thóc thu hoạch trên cả thửa ruộng là:', '54 tấn', ['6 tấn','120 tấn','540 tấn'], 'Diện tích=375×240=90 000m²=9ha. Thóc=9×60=540 tạ=54 tấn.'),
        mk('Hội trường hình vuông cạnh 20m, lát bằng gạch vuông cạnh 5dm, mỗi hộp 8 viên. Cần bao nhiêu hộp gạch?', '200 hộp', ['50 hộp','100 hộp','1 600 hộp'], 'Diện tích=400m². Mỗi viên gạch=0,25m². Số viên=1600. Số hộp=1600:8=200.'),
        mk('Mảnh đất hình chữ nhật chu vi 200m. Giảm chiều dài 10m, tăng chiều rộng 10m thì thành hình vuông. Diện tích mảnh đất ban đầu là:', '2 400 m²', ['2 500 m²','2 100 m²','1 600 m²'], 'Nửa chu vi=100m=dài+rộng. Dài−10=rộng+10 → dài−rộng=20. Giải ra dài=60, rộng=40. Diện tích=60×40=2400m².'),
        mk('Sân hình chữ nhật 18m×12m, giữa sân có bồn hoa vuông cạnh 6m. Lát phần còn lại bằng gạch vuông cạnh 5dm, mỗi hộp 8 viên. Cần bao nhiêu hộp gạch?', '90 hộp', ['108 hộp','720 hộp','180 hộp'], 'Diện tích sân=216m², bồn hoa=36m², phần lát=180m². Mỗi viên=0,25m² → 720 viên → 90 hộp.'),
        mk('Mảnh vườn hình chữ nhật chu vi 180m, chiều dài bằng 3/2 chiều rộng. Diện tích mảnh vườn là:', '1 944 m²', ['2 160 m²','972 m²','7 776 m²'], 'Nửa chu vi=90m=dài+rộng. Rộng=36m, dài=54m. Diện tích=54×36=1944m².'),
        mk('Thửa ruộng chu vi 600m, chiều dài gấp đôi chiều rộng. Dùng 1/5 diện tích trồng rau, còn lại trồng lúa. Mỗi 100m² trồng lúa thu 60kg thóc. Số thóc thu hoạch được là:', '9 600 kg', ['12 000 kg','2 400 kg','8 000 kg'], 'Nửa chu vi=300m→rộng=100,dài=200. Diện tích=20 000m². Rau=4000m². Lúa=16 000m². Thóc=16000:100×60=9600kg.')
      ]},
      { id:'B3', label:'Đề 3 · Tự luận Bài 1-10', ref:'MathX — Đề cương ôn thi giữa HK1, Bài 1-10', questions:[
        mk('Viết số "Bảy triệu tám nghìn ba trăm mười lăm" rồi làm tròn đến hàng chục nghìn.', '7 010 000', ['7 000 000','7 008 000','7 020 000'], 'Số đó là 7 008 315. Chữ số hàng nghìn (8) ≥5 nên làm tròn hàng chục nghìn lên: 7 010 000.'),
        mk('Viết số "Chín mươi triệu hai trăm linh năm nghìn bốn trăm linh sáu" rồi làm tròn đến hàng trăm nghìn.', '90 200 000', ['90 300 000','90 205 000','90 000 000'], 'Số đó là 90 205 406. Phần dư sau hàng trăm nghìn là 5406 < 50 000 nên làm tròn xuống: 90 200 000.'),
        mk('Trong các số 7; 7,05; 6,98; 8; 7,5; 7,005; 6,8 — có bao nhiêu số lớn hơn 7 nhưng bé hơn 7,5?', '2 số (7,005 và 7,05)', ['1 số','3 số','4 số'], 'Sắp tăng dần: 6,8; 6,98; 7; 7,005; 7,05; 7,5; 8 — chỉ 7,005 và 7,05 nằm giữa 7 và 7,5.'),
        mk('Có bao nhiêu số tự nhiên x thoả 17,9 < x < 20,1?', '3 số (18, 19, 20)', ['2 số','4 số','5 số'], 'x là số tự nhiên lớn hơn 17,9 và bé hơn 20,1 → x ∈ {18,19,20}.'),
        mk('Viết phân số 7/20 dưới dạng phân số thập phân rồi số thập phân.', '35/100 = 0,35', ['7/100 = 0,07','70/100 = 0,7','350/1000 = 3,5'], '7/20 = 7×5/(20×5) = 35/100 = 0,35.'),
        mk('Rút gọn phân số 18/24.', '3/4', ['9/12','6/8','1/4'], '18/24 chia cả tử và mẫu cho 6 (ước chung lớn nhất) = 3/4.'),
        mk('Tính: 5/9 : 10/27 = ?', '3/2', ['2/3','50/243','1/2'], '5/9 : 10/27 = 5/9 × 27/10 = 135/90 = 3/2.'),
        mk('Tính bằng cách thuận tiện: 125 × 48 + 125 × 52 = ?', '12500', ['6250','2500','1250'], '125×(48+52) = 125×100 = 12500.'),
        mk('Bốn ngày cửa hàng bán được 125kg, 138kg, 142kg, 155kg gạo. Trung bình mỗi ngày cửa hàng bán được bao nhiêu ki-lô-gam gạo?', '140 kg', ['130 kg','145 kg','560 kg'], 'Tổng = 125+138+142+155 = 560kg. Trung bình = 560:4 = 140kg.'),
        mk('Hai tủ sách có tất cả 1250 quyển, tủ 1 nhiều hơn tủ 2 là 170 quyển. Tủ 2 có bao nhiêu quyển?', '540 quyển', ['710 quyển','625 quyển','1080 quyển'], 'Tủ 2 = (1250−170):2 = 540 quyển. Tủ 1 = 540+170 = 710 quyển.')
      ]},
      { id:'B4', label:'Đề 4 · Tự luận Bài 11-20', ref:'MathX — Đề cương ôn thi giữa HK1, Bài 11-20', questions:[
        mk('8 thùng hàng như nhau chứa tất cả 96kg hàng. Hỏi 15 thùng như thế chứa bao nhiêu ki-lô-gam?', '180 kg', ['120 kg','150 kg','192 kg'], 'Mỗi thùng chứa 96:8=12kg. 15 thùng chứa 15×12=180kg.'),
        mk('Lan mua 12 quyển vở (8500đ/quyển) và 5 chiếc bút (6500đ/chiếc), đưa cô bán hàng 200 000đ. Cô bán hàng phải trả lại Lan bao nhiêu?', '65 500 đồng', ['134 500 đồng','70 000 đồng','60 000 đồng'], '12×8500+5×6500 = 102000+32500 = 134500đ. Trả lại = 200000−134500 = 65500đ.'),
        mk('Kho có 2 tấn 350kg gạo. Ngày thứ nhất bán 3/10 số gạo, ngày thứ hai bán 560kg. Kho còn lại bao nhiêu ki-lô-gam gạo?', '1085 kg', ['1645 kg','2085 kg','1790 kg'], '2 tấn 350kg=2350kg. Ngày1 bán 2350×3/10=705kg, còn 1645kg. Ngày2 bán 560kg, còn 1645−560=1085kg.'),
        mk('Thửa ruộng hình chữ nhật dài 120m, rộng 80m. Dùng 3/8 diện tích trồng rau, phần còn lại trồng ngô. Diện tích đất trồng ngô là bao nhiêu?', '6000 m²', ['3600 m²','9600 m²','2400 m²'], 'Diện tích=120×80=9600m². Rau=9600×3/8=3600m². Ngô=9600−3600=6000m².'),
        mk('Khu vườn hình chữ nhật dài 50m, rộng 30m. Làm lối đi rộng 2m chạy dọc phía trong xung quanh vườn. Diện tích phần đất còn lại để trồng cây là bao nhiêu?', '1196 m²', ['1500 m²','1104 m²','1300 m²'], 'Phần trồng cây bên trong lối đi có kích thước (50−4)×(30−4)=46×26=1196m².'),
        mk('Vườn hoa hình chữ nhật dài 18m, rộng 12m. Dành 1/4 diện tích làm lối đi, phần còn lại trồng hoa (cứ 6dm² trồng 1 cây). Cần bao nhiêu cây hoa?', '2700 cây', ['3600 cây','900 cây','1800 cây'], 'Diện tích=216m². Lối đi=54m². Trồng hoa=162m²=16200dm². Số cây=16200:6=2700 cây.'),
        mk('Tìm một số tự nhiên, biết khi chia số đó cho 25 thì được thương là 48 và số dư là 17.', '1217', ['1200','1183','1225'], 'Số đó = 25×48+17 = 1200+17 = 1217.'),
        mk('Ba lớp 5A, 5B, 5C thu gom được tất cả 285kg giấy vụn. Lớp 5A thu được bằng 2/3 số giấy của lớp 5B; lớp 5C thu nhiều hơn 5B là 45kg. Lớp 5B thu được bao nhiêu ki-lô-gam?', '90 kg', ['60 kg','135 kg','80 kg'], 'Gọi 5B=x: 2/3x + x + (x+45) = 285 → (8/3)x = 240 → x=90kg.'),
        mk('Hộp có 21 bi đỏ, 15 bi xanh, 19 bi vàng. Cần lấy ra ít nhất bao nhiêu viên để CHẮC CHẮN có ít nhất 5 viên bi cùng màu?', '13 viên', ['15 viên','5 viên','16 viên'], 'Trường hợp xấu nhất lấy được 4 viên mỗi màu (4×3=12 viên) mà vẫn chưa đủ 5 viên cùng màu. Viên thứ 13 chắc chắn tạo ra 5 viên cùng 1 màu.'),
        mk('Tìm số chẵn lớn nhất có 6 chữ số khác nhau, biết tổng các chữ số của số đó bằng 27.', '987 210', ['987 654','986 421','987 630'], 'Ưu tiên chữ số lớn nhất ở đầu: 9,8,7 (tổng 24); 3 chữ số còn lại nhỏ nhất có thể là 0,1,2 (tổng 3). Xếp giảm dần: 987210 — chữ số cuối là 0 (chẵn) ✓.')
      ]}
    ]
  },
  { key:'giuaki5de', title:'5 Đề ôn tập giữa kì I', icon:'🚀', accent:'#ffd166',
    des:[
      { id:'C1', label:'Đề số 1', ref:'MathX — Đề thi giữa kì I, đề số 1', questions:[
        mk('Số "Ba mươi triệu một trăm ba mươi tư nghìn chín trăm ba sáu" được viết là:', '30 134 936', ['30 143 369','30 134 639','30 341 936'], 'Ba mươi triệu=30 000 000; một trăm ba mươi tư nghìn=134 000; chín trăm ba sáu=936.'),
        mk('Phân số 7/125 được viết dưới dạng phân số thập phân là:', '56/1000', ['56/100','8/100','8/1000'], '125×8=1000 nên 7/125 = (7×8)/1000 = 56/1000.'),
        mk('Hỗn số 3 7/15 được chuyển thành phân số là:', '52/15', ['21/15','45/15','38/15'], '3 7/15 = (3×15+7)/15 = 52/15.'),
        mk('Các số 5,178; 6,198; 5,556; 6,189 sắp xếp từ bé đến lớn là:', '5,178; 5,556; 6,189; 6,198', ['5,178; 5,556; 6,198; 6,189','5,556; 5,178; 6,189; 6,198','5,556; 5,178; 6,198; 6,189'], 'So phần nguyên trước (5<6), rồi so tiếp trong từng nhóm: 5,178<5,556 và 6,189<6,198.'),
        mk('23km 53m = ? km', '23,053', ['25,53','25,053','23,53'], '1km=1000m nên 53m=0,053km. 23km+0,053km=23,053km.'),
        mk('Số 7,513 được làm tròn đến số tự nhiên gần nhất là:', '8', ['7','6','9'], 'Phần thập phân 0,513 ≥ 0,5 nên làm tròn lên: 8.'),
        mk('Tính bằng cách thuận tiện: 5/6 × 17/5 − 5/6 × 2/5 + 1 = ?', '7/2', ['4 3/5','21/6 chưa rút gọn','3/2'], '5/6×(17/5−2/5+6/5) = 5/6×21/5 = 21/6 = 7/2 (đã đối chiếu đáp án chính thức MathX).'),
        mk('Tính bằng cách thuận tiện: 356 × 56 + 356 × 44 − 5600 = ?', '30000', ['35600','24400','41200'], '356×(56+44)−5600 = 356×100−5600 = 35600−5600 = 30000.'),
        mk('So sánh 3 4/5 và 18/5.', '3 4/5 > 18/5', ['3 4/5 < 18/5','3 4/5 = 18/5'], '3 4/5 = 19/5. Vì 19>18 nên 19/5 > 18/5.'),
        mk('So sánh 0,34765 và 0,34785.', '0,34765 < 0,34785', ['0,34765 > 0,34785','0,34765 = 0,34785'], 'Giống nhau đến hàng phần chục nghìn (6 và 8): 6<8 nên số đầu bé hơn.')
      ]},
      { id:'C2', label:'Đề số 2', ref:'MathX — Đề thi giữa kì I, đề số 2', questions:[
        mk('Phân số 234/100 được viết ở dạng hỗn số là:', '2 34/100', ['23 4/100','20 34/100','2 43/100'], '234:100 = 2 dư 34, nên 234/100 = 2 34/100.'),
        mk('Phân số lớn nhất trong 18/23; 13/9; 47/36; 15/6 là:', '15/6', ['18/23','13/9','47/36'], '15/6 = 5/2 = 2,5 — lớn hơn hẳn 3 phân số còn lại (đều bé hơn 1,5).'),
        mk('3,4 ha = ? km²', '0,034', ['0,34','0,0034','3400'], '1km²=100ha, nên 3,4ha = 3,4:100 = 0,034km².'),
        mk('Tháng trước bán 3,5 tấn thóc. Tháng này bán bằng 4/5 số thóc tháng trước. Cả hai tháng bán bao nhiêu ki-lô-gam thóc?', '6300 kg', ['63 kg','630 kg','6,3 kg'], 'Tháng này=3,5×4/5=2,8 tấn. Cả 2 tháng=3,5+2,8=6,3 tấn=6300kg.'),
        mk('Số thập phân 5,6175 được làm tròn đến hàng phần trăm là:', '5,62', ['5,61','5,71','5,72'], 'Chữ số hàng phần nghìn là 7≥5 nên làm tròn phần trăm 1→2: 5,62.'),
        mk('Có bao nhiêu số tự nhiên thoả 12,3 < x < 23,98?', '11 số', ['13 số','12 số','15 số'], 'x∈{13,14,...,23} — đếm được 23−13+1=11 số.'),
        mk('Công viên Yên Sở rộng 323ha, cây xanh chiếm 4/5 diện tích. Diện tích còn lại của công viên là bao nhiêu km²?', '0,646 km²', ['0,258 km²','64,6 km²','6,46 km²'], 'Cây xanh=323×4/5=258,4ha. Còn lại=323−258,4=64,6ha=0,646km² (1km²=100ha).'),
        mk('Tính: 3/4 + 6 1/5 = ?', '6 19/20', ['6 1/20','7 19/20','1 7/12'], '6 1/5 = 31/5. Quy đồng mẫu 20: 3/4=15/20, 31/5=124/20. Tổng=139/20=6 19/20 (đã đối chiếu đáp án chính thức MathX).'),
        mk('Tính: 4/9 × 3/4 − 1 + 1/3 : 15/32 = ?', '2/45', ['32/45','1/3','2 32/45'], '4/9×3/4=1/3. 1/3:15/32=32/45. Kết quả=1/3−1+32/45=15/45−45/45+32/45=2/45 (đã đối chiếu đáp án chính thức MathX).'),
        mk('Tính: 22/3 − (1/6 + 2/3) = ?', '6 1/2', ['6','7','5 1/2'], '1/6+2/3=5/6. 22/3−5/6=44/6−5/6=39/6=6 1/2.')
      ]},
      { id:'C3', label:'Đề số 3', ref:'MathX — Đề thi giữa kì I, đề số 3', questions:[
        mk('Số nào dưới đây khi làm tròn đến hàng đơn vị thì được số 1476?', '1476,12', ['1476,56','1475,49','1475,08'], '1476,12 có phần thập phân 0,12<0,5 nên làm tròn xuống 1476. Các số khác cho 1477 hoặc 1475.'),
        mk('Số thập phân "Không đơn vị, năm phần mười, ba phần trăm" được viết là:', '0,53', ['0,35','3,05','5,30'], '0 đơn vị; 5 ở hàng phần mười; 3 ở hàng phần trăm → 0,53.'),
        mk('3,9 tấn + 35kg − 65kg × 5 = ? kg', '3610 kg', ['100 kg','361 kg','3575 kg'], '3,9 tấn=3900kg. 65×5=325kg. 3900+35−325=3610kg.'),
        mk('Diện tích sân bóng của trường khoảng 7140 ___. Chọn đơn vị phù hợp.', 'm²', ['km²','mm²','cm²'], 'Một sân bóng trường học rộng vài nghìn mét vuông là hợp lý; km² quá lớn, mm²/cm² quá nhỏ.'),
        mk('Thư viện có 1260 sách. Sách giáo khoa chiếm 2/9 tổng số, sách nâng cao gấp 5/4 số SGK, còn lại là sách tham khảo. Số sách tham khảo là bao nhiêu?', '630', ['450','560','640'], 'SGK=1260×2/9=280. Nâng cao=280×5/4=350. Tham khảo=1260−280−350=630.'),
        mk('Tính: 2 tấn + 35kg × 3 + 129kg = ? kg', '2234 kg', ['2164 kg','2129 kg','2334 kg'], '2 tấn=2000kg. 35×3=105kg. 2000+105+129=2234kg.'),
        mk('Tính: 0,003km² + 45ha − 3000m² × 4 = ? m²', '441 000 m²', ['447 000 m²','438 000 m²','453 000 m²'], '0,003km²=3000m². 45ha=450 000m². 3000×4=12 000m². 3000+450 000−12 000=441 000m².'),
        mk('Làm tròn 12,459 đến hàng phần trăm.', '12,46', ['12,45','12,5','12,4'], 'Chữ số hàng phần nghìn là 9≥5 nên làm tròn phần trăm 5→6: 12,46.'),
        mk('Làm tròn 8,248 đến hàng phần trăm.', '8,25', ['8,24','8,2','8,3'], 'Chữ số hàng phần nghìn là 8≥5 nên làm tròn phần trăm 4→5: 8,25.'),
        mk('So sánh 12,879 và 12,789.', '12,879 > 12,789', ['12,879 < 12,789','12,879 = 12,789'], 'Phần nguyên bằng nhau (12); so đến hàng phần mười: 8 > 7 nên 12,879 > 12,789.')
      ]},
      { id:'C4', label:'Đề số 4', ref:'MathX — Đề thi giữa kì I, đề số 4', questions:[
        mk('Chữ số 6 trong số 7,8964 thuộc hàng nào?', 'Phần nghìn', ['Phần mười','Phần trăm','Đơn vị'], 'Sau dấu phẩy: 8(phần mười), 9(phần trăm), 6(phần nghìn), 4(phần chục nghìn).'),
        mk('Làm tròn số 78,5486 được số 78,55. Số này được làm tròn đến hàng nào?', 'Hàng phần trăm', ['Hàng phần mười','Hàng phần nghìn','Hàng đơn vị'], '78,55 có 2 chữ số sau dấu phẩy → làm tròn đến hàng phần trăm.'),
        mk('Giá trị của biểu thức 3475 − 18 × 5 + 3 là:', '3388', ['3348','3398','3378'], 'Nhân trước: 18×5=90. Sau đó: 3475−90+3=3388.'),
        mk('Cho các phân số 17/13; 9/8; 65/40; 25/4. Có bao nhiêu phân số lớn hơn 8/5?', '2 phân số', ['1 phân số','3 phân số','4 phân số'], '8/5=1,6. 17/13≈1,31 và 9/8=1,125 đều <1,6. 65/40=1,625 và 25/4=6,25 đều >1,6.'),
        mk('3 giờ 18 phút = ? giờ', '3,3', ['3,18','3,5','198'], '18 phút = 18/60 giờ = 0,3 giờ. 3 giờ 18 phút = 3,3 giờ.'),
        mk('Tính bằng cách thuận tiện: 346 × (98 − 34) + 64 × 654 − 2 × 32 × 900 = ?', '6400', ['12800','3200','19200'], '346×64+64×654−64×900 = 64×(346+654−900) = 64×100 = 6400.'),
        mk('So sánh: 3 tấn 23 yến và 3230kg.', 'Bằng nhau', ['3 tấn 23 yến lớn hơn','3230kg lớn hơn'], '3 tấn=3000kg, 23 yến=230kg → 3 tấn 23 yến = 3230kg, bằng đúng 3230kg.'),
        mk('So sánh: 0,03km² 5ha và 35ha.', '0,03km² 5ha bé hơn 35ha', ['Bằng nhau','0,03km² 5ha lớn hơn'], '0,03km²=3ha. 3ha+5ha=8ha, mà 8ha<35ha.'),
        mk('Thửa ruộng hình chữ nhật dài 360m, rộng bằng 1/6 chiều dài. Diện tích thửa ruộng là bao nhiêu héc-ta?', '2,16 ha', ['21,6 ha','0,216 ha','216 ha'], 'Rộng=360:6=60m. Diện tích=360×60=21 600m²=2,16ha.'),
        mk('(Tiếp câu trên) Cứ mỗi 1ha thu 50 tạ thóc. Thửa ruộng đó thu được bao nhiêu tấn thóc?', '10,8 tấn', ['108 tấn','1,08 tấn','21,6 tấn'], '2,16ha × 50 tạ/ha = 108 tạ = 10,8 tấn.'),
        mk('Tìm số thập phân, biết nếu dịch dấu phẩy của nó sang phải một hàng thì được số thập phân mới là 354,7.', '35,47', ['3,547','354,7','3547'], 'Dịch phải 1 hàng nghĩa là nhân với 10. Số ban đầu = 354,7 : 10 = 35,47.')
      ]},
      { id:'C5', label:'Đề số 5', ref:'MathX — Đề thi giữa kì I, đề số 5', questions:[
        mk('4 460 984 = 4 000 000 + 400 000 + ? + 900 + 80 + 4', '60 000', ['600 000','6 000','60'], '4 460 984 − 4 000 000 − 400 000 − 900 − 80 − 4 = 60 000.'),
        mk('Giá trị của chữ số 7 trong số 12,4753 là:', '0,07', ['700','0,7','0,007'], 'Sau dấu phẩy: 4(phần mười), 7(phần trăm), 5(phần nghìn), 3(phần chục nghìn). 7 ở hàng phần trăm → giá trị 0,07.'),
        mk('So sánh: 2 3/5 ha và 260 099 m².', '2 3/5 ha < 260 099 m²', ['2 3/5 ha > 260 099 m²','Bằng nhau'], '2 3/5 ha = 2,6ha = 26 000m², mà 26 000 < 260 099.'),
        mk('Phân số thập phân nào sau đây lớn hơn 5 và nhỏ hơn 16/3?', '5250/1000', ['545/100','55/10','535/100'], '16/3 ≈ 5,333. Chỉ có 5250/1000=5,25 nằm giữa 5 và 5,333; các số khác đều ≥5,333 hoặc quá lớn.'),
        mk('Tìm độ dài, biết 1/3 của nó bằng 60m.', '180 m', ['120 m','150 m','20 m'], 'Độ dài = 60 × 3 = 180m.'),
        mk('Tính: 3/7 + 11/9 = ?', '1 41/63', ['3 5/9','2 41/63','41/63'], 'Quy đồng mẫu 63: 3/7=27/63, 11/9=77/63. Tổng=104/63=1 41/63 (đã đối chiếu đáp án chính thức MathX).'),
        mk('Tính: 23460 : 5 − 2 × (56 + 144) = ?', '4292', ['4692','4092','4492'], '23460:5=4692. 2×(56+144)=400. 4692−400=4292.'),
        mk('Tính: 4/5 × (1/2 − 3/8) + 9/10 = ?', '1', ['9/10','11/10','4/5'], '1/2−3/8=1/8. 4/5×1/8=1/10. 1/10+9/10=1.'),
        mk('Tính: 2024 × (56+13) − 2024 × 35 + 2 × 1012 × 66 = ?', '202400', ['139656','69200','270400'], '2024×69−2024×35+2024×66 = 2024×(69−35+66)=2024×100=202400.'),
        mk('Nhà hát hình vuông cạnh 25m, lát nền bằng gạch vuông cạnh 5dm, mỗi hộp 5 viên. Cần bao nhiêu hộp gạch?', '500 hộp', ['625 hộp','2500 hộp','100 hộp'], 'Diện tích nền=625m². Mỗi viên gạch=0,25m². Số viên=625:0,25=2500 viên. Số hộp=2500:5=500 hộp.'),
        mk('Cho bốn chữ số 4, 7, 0, 1. Viết số thập phân NHỎ NHẤT được lập từ các chữ số trên, mỗi chữ số xuất hiện đúng 1 lần.', '0,147', ['1,047','0,417','1,470'], 'Muốn số nhỏ nhất, đặt 0 làm phần nguyên, còn lại 1,4,7 xếp tăng dần ở phần thập phân: 0,147.')
      ]}
    ]
  }
];
/* ========================================== */
