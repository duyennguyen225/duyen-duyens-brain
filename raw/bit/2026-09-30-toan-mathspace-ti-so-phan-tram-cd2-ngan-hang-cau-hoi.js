/*
NGÂN HÀNG CÂU HỎI — Game "Ngân Hàng Vũ Trụ" (Toán MathSpace, Chuyên đề 2 — Tỉ số phần trăm)
======================================================================
v2 (2026-10-01, SUPERSEDES v1 cùng ngày tạo 30/9): thêm field `icon` riêng cho từng đề (`de.icon`,
tên icon BitKit) và `boss:true` cho đề khó nhất/cuối mỗi khu (P3, P7), thêm `badge:{name,desc}` ở mỗi
subject — phục vụ giao diện "bản đồ chinh phục" mới (cổng nối nhau, khoá/mở dần theo tiến độ, huy
hiệu khi xong cả khu) thay cho lưới thẻ phẳng ban đầu. Xem lý do đầy đủ ở header file
`2026-09-30-tram-vu-tru-engine-skeleton-v5.html` mục "SỬA LẦN 2". Nội dung câu hỏi/đáp án Y HỆT v1,
chỉ thêm field hiển thị, không đổi số liệu.

v1 (2026-09-30). Game RIÊNG, tách khỏi "Trạm Vũ Trụ Toán" (giữa kì I,
https://claude.ai/artifact/NDPeeJqpsyJK1ktbJEsAy4) theo yêu cầu Duyên — tránh phải đọc lại nguyên
Artifact cũ (tốn token) chỉ để merge thêm subject mới; kế thừa tri thức % đã ingest (đề P0 = đúc lại
nguyên văn đề A3+A4 của game cũ) nhưng đóng gói thành 1 Artifact/URL độc lập, STORAGE_KEY riêng.

Link Artifact: https://claude.ai/artifact/DbggautjS6sWvN4L4ifFMz — xem link hiện hành ở
wiki/cong-viec/bit-mathspace-tien-do.md (Artifact có thể được cập nhật thêm đề mới sau lần này, còn
file dưới đây LUÔN là bản snapshot đúng lúc publish version này, không tự cập nhật theo).

Dùng khung engine v5 (raw/bit/2026-09-30-tram-vu-tru-engine-skeleton-v5.html) — v5 thêm 2 loại câu
hỏi mới so với v4: `mkFill` (tự điền kết quả) và `mkEssay` (tự luận, tự chấm bằng checklist + đáp án
mẫu từng bước). Đọc header của file skeleton v5 để biết đầy đủ lý do/cách dùng.

NGUỒN CÂU HỎI (theo 2 khu, xem chi tiết wiki/cong-viec/bit-mathspace-tien-do.md):
- Khu "Tỉ số % — Ôn cơ bản" (đề P0-P3): P0 = đúc lại nguyên văn đề A3+A4 (game cũ, đã đối chiếu MathX
  25-26/9). P1-P3 = Bài 1-7 sách bài tập Chuyên đề 2 (đáp án CHÍNH THỨC từ giáo trình MathSpace Quyển
  2 Buổi 4&5 — raw/bit/2026-09-30 agent transcript; đã đối chiếu bài Bit tự làm tay, khớp 100%).
- Khu "Tỉ số % — Ứng dụng & Đề thi thật" (đề P4-P7): P4-P6 = Bài 8-20 sách bài tập Chuyên đề 2 (đáp
  án CHÍNH THỨC, AI tự viết lại các BƯỚC giải theo đúng đáp số đã cho — bản gốc chỉ có đáp số, không
  có lời giải chi tiết từng bước). P7 = 10 câu chọn lọc từ mục "Chinh phục kỳ thi" (đề thi thật Marie
  Curie, Lương Thế Vinh, THCS Archimedes...) — phần này KHÔNG CÓ đáp án chính thức trong tài liệu (Bit
  chưa làm), nên đây là AI TỰ GIẢI, đã tự kiểm lại từng bước nhưng CHƯA đối chiếu với đáp án gốc.
- Đã CHỦ ĐỘNG BỎ QUA nhiều câu trong "Chinh phục kỳ thi" (~27 câu) và toàn bộ 27 câu "Nâng cao khó"
  (Bài 2.1-2.27) vì: (a) một số câu chữ viết tay/đề bài mờ, agent trích xuất không đọc chắc chắn được
  toàn bộ số liệu (đánh dấu "không đọc rõ" — xem transcript), (b) phần còn lại tuy đề rõ nhưng chưa đủ
  thời gian tự giải+kiểm trong phiên này. KHÔNG tự bịa số liệu cho các câu này. Có thể bổ sung ở version
  sau nếu Duyên gửi ảnh chụp rõ hơn (đã thống nhất 30/9: ảnh chụp trực tiếp đọc rõ hơn PDF "print to PDF"
  vì tránh nén ảnh 2 lần).

CÁCH DÙNG LẠI: dán khối bên dưới (từ `function mk(...)` tới hết `var SUBJECTS = [...]`) vào đúng vị
trí `/* ĐIỀN NỘI DUNG CÂU HỎI Ở ĐÂY */` của 1 bản copy khung engine v5.
======================================================================
*/
function mk(prompt, correct, wrongs, tip){
  var opts=[{text:correct,correct:true}].concat(wrongs.map(function(w){return{text:w,correct:false};}));
  return {prompt:prompt, options:opts, tip:tip};
}
function mkFill(prompt, answer, accept, tip){
  return {type:'fill', prompt:prompt, answer:answer, accept:(accept&&accept.length?accept:[answer]), tip:tip};
}
function mkEssay(prompt, checklist, steps, answer, tip){
  return {type:'essay', prompt:prompt, checklist:checklist, steps:steps, answer:answer, tip:tip};
}

/* ====== NỘI DUNG CÂU HỎI ====== */
var SUBJECTS = [
  { key:'pt_co_ban', title:'Tỉ số % — Ôn cơ bản (Chuyên đề 2)', icon:'coin', accent:'#3fa7f5',
    badge:{name:'Huy hiệu Thợ Đổi Tiền Vũ Trụ', desc:'Qua hết 4 cổng cơ bản — nắm chắc 3 dạng tỉ số %!'},
    des:[
      { id:'P0', icon:'star', label:'Cổng 1 · Khởi động — 3 dạng cơ bản (đã ôn 17/9)', ref:'MathSpace Quyển 2 Buổi 4&5 + Minitest 17/9', questions:[
        mk('Tìm tỉ số phần trăm của 15 và 75.', '20%', ['15%','5%','75%'], 'Dạng 1: 15:75 = 0,2 = 20%.'),
        mk('Tìm 20% của 300.', '60', ['20','600','15'], 'Dạng 2: 300 : 100 × 20 = 60.'),
        mk('15% của một số là 60. Số đó là bao nhiêu?', '400', ['40','900','4'], 'Dạng 3: 60 : 15 × 100 = 400.'),
        mk('18% của 235kg là bao nhiêu ki-lô-gam?', '42,3 kg', ['4,23 kg','423 kg','23,5 kg'], '235 × 18 : 100 = 42,3 kg.'),
        mk('Một lớp 250 học sinh, 30% là nữ. Số học sinh nam hơn nữ bao nhiêu em?', '100 em', ['75 em','175 em','50 em'], 'Nữ = 250×30% = 75 em. Nam = 250−75 = 175 em. Nam hơn nữ = 175−75 = 100 em.'),
        mk('Một tấm vải sau khi giặt co mất 2% chiều dài, còn lại 58,8m. Tấm vải ban đầu dài bao nhiêu?', '60 m', ['59,8 m','57,6 m','61,2 m'], '58,8m ứng với 98% (100%−2%). Ban đầu = 58,8 : 98% = 60m.'),
        mk('Cửa hàng bán 1,5 tấn xi măng, lượng còn lại bằng 87,5% lượng ban đầu. Cửa hàng có tất cả bao nhiêu tấn?', '12 tấn', ['10,5 tấn','1,71 tấn','13,5 tấn'], '1,5 tấn ứng với 12,5% (100%−87,5%). Tổng = 1,5 : 12,5% = 12 tấn.'),
        mk('Gửi tiết kiệm 10 triệu đồng, lãi suất 1,2%/tháng. Sau 1 tháng có cả gốc và lãi là bao nhiêu?', '10 120 000 đồng', ['10 200 000 đồng','10 012 000 đồng','11 200 000 đồng'], '10 000 000 × (100%+1,2%) = 10 120 000 đồng.'),
        mk('Trộn 30 tấn quặng chứa 45% sắt với 50 tấn quặng chứa 75% sắt. Hỗn hợp chứa bao nhiêu % sắt?', '63,75%', ['60%','58,5%','51%'], 'Khối lượng sắt = 30×45% + 50×75% = 51 tấn. Tỉ lệ = 51 : (30+50) = 63,75%.'),
        mk('270 công nhân nữ chiếm 40% tổng số công nhân nhà máy. Nhà máy có tất cả bao nhiêu công nhân?', '675 công nhân', ['108 công nhân','270 công nhân','337 công nhân'], '270 ứng với 40%. Tổng = 270 : 40% = 675 công nhân.'),
        mk('Một bạn cộng số tự nhiên với số thập phân (2 chữ số phần thập phân) nhưng bỏ quên dấu phẩy nên được 3312, còn tổng ĐÚNG là 416,25. Số thập phân đó là số nào?', '29,25', ['32,12','41,25','2,925'], 'Gọi A là số tự nhiên, B là số thập phân: A+B=416,25 và A+100×B=3312. Trừ 2 vế: 99B=2895,75 → B=29,25.'),
        mk('(Tiếp câu trên) Số tự nhiên đó là số nào?', '387', ['416','29','358'], 'A = 416,25 − 29,25 = 387. Kiểm tra: 387 + 2925 (bỏ dấu phẩy của 29,25) = 3312 ✓.'),
        mk('Hình chữ nhật dài 50cm, rộng 30cm. Tỉ số % của chiều rộng so với chiều dài là bao nhiêu?', '60%', ['50%','30%','150%'], '30 : 50 = 0,6 = 60%.'),
        mk('Đàn gà có 150 con, 20% là gà trống. Đàn gà có bao nhiêu con gà mái?', '120 con', ['30 con','100 con','130 con'], 'Gà trống = 150×20% = 30 con. Gà mái = 150−30 = 120 con.'),
        mk('Bác Lan mang trứng ra chợ. Sáng bán 25% tổng số, chiều bán 40% số còn lại, cuối cùng còn 135 quả. Lúc đầu bác mang bao nhiêu quả?', '300 quả', ['225 quả','270 quả','180 quả'], 'Sau sáng còn 75%. Chiều bán 40% của 75% = 30%, còn lại 45% = 135 quả → tổng = 135 : 45% = 300 quả.'),
        mk('Gửi 20 triệu đồng, lãi suất 2%/tháng (lãi gộp vào gốc). Sau 2 tháng lấy về bao nhiêu?', '20 808 000 đồng', ['20 800 000 đồng','20 400 000 đồng','21 616 000 đồng'], 'Sau tháng 1: 20 000 000×1,02=20 400 000. Sau tháng 2: 20 400 000×1,02=20 808 000.'),
        mk('Điện thoại giá 2 000 000đ, giảm 20% rồi giảm tiếp 15% trên giá đã giảm. Giá bán cuối cùng là bao nhiêu?', '1 360 000 đồng', ['1 300 000 đồng','1 600 000 đồng','1 700 000 đồng'], 'Giảm lần 1: 2 000 000×80%=1 600 000. Giảm lần 2: 1 600 000×85%=1 360 000.'),
        mk('Tính thuận tiện: 20,22 × 75 + 20,22 + 20,22 × 24 = ?', '2022', ['202,2','20220','2,022'], '20,22 × (75+1+24) = 20,22×100 = 2022.'),
        mk('Tính thuận tiện: 17 : 0,2 + 17 : 0,25 + 17 = ?', '170', ['17','1700','85'], '17×5 + 17×4 + 17×1 = 17×(5+4+1) = 17×10 = 170.'),
        mk('Tính thuận tiện: 115 × 17 + 11,5 × 460 − 1,15 × 1300 = ?', '5750', ['−7705','575','57500'], 'Đưa về thừa số chung 11,5: 11,5×170 + 11,5×460 − 11,5×130 = 11,5×500 = 5750.')
      ]},
      { id:'P1', icon:'coin', label:'Cổng 2 · Đổi phân số/số thập phân sang %', ref:'Sách bài tập Chuyên đề 2, Bài 1-3 (đáp án chính thức)', questions:[
        mkFill('Bài 1a. Viết 1/2 dưới dạng tỉ số phần trăm.', '50%', ['50%','50 %'], '1/2 = 0,5 = 50%.'),
        mkFill('Bài 1b. Viết 3/5 dưới dạng tỉ số phần trăm.', '60%', ['60%','60 %'], '3/5 = 0,6 = 60%.'),
        mkFill('Bài 1c. Viết 4/25 dưới dạng tỉ số phần trăm.', '16%', ['16%','16 %'], '4/25 = 16/100 = 16%.'),
        mkFill('Bài 1d. Viết 16/200 dưới dạng tỉ số phần trăm.', '8%', ['8%','8 %'], '16/200 = 8/100 = 8%.'),
        mkFill('Bài 2a. Viết số thập phân 0,5 dưới dạng tỉ số phần trăm.', '50%', ['50%','50 %'], '0,5 = 50/100 = 50%.'),
        mkFill('Bài 2b. Viết số thập phân 0,25 dưới dạng tỉ số phần trăm.', '25%', ['25%','25 %'], '0,25 = 25/100 = 25%.'),
        mkFill('Bài 2c. Viết số thập phân 1,234 dưới dạng tỉ số phần trăm.', '123,4%', ['123,4%','123.4%','123,4 %'], '1,234 = 123,4/100 = 123,4% (dời dấu phẩy sang phải 2 hàng).'),
        mkFill('Bài 2d. Viết số thập phân 6,123 dưới dạng tỉ số phần trăm.', '612,3%', ['612,3%','612.3%','612,3 %'], '6,123 = 612,3/100 = 612,3%.'),
        mkFill('Bài 3. Một vườn có 800 cây gồm 600 cây cam và 200 cây chanh. Số cây cam chiếm bao nhiêu % tổng số cây?', '75%', ['75%','75 %'], '600 : 800 = 0,75 = 75%.'),
        mkFill('Bài 3 (tiếp). Số cây chanh chiếm bao nhiêu % tổng số cây?', '25%', ['25%','25 %'], '200 : 800 = 0,25 = 25% (hoặc 100% − 75% = 25%).')
      ]},
      { id:'P2', icon:'bolt', label:'Cổng 3 · Tính biểu thức % & tìm tỉ số % hai số', ref:'Sách bài tập Chuyên đề 2, Bài 7 & Bài 4 (đáp án chính thức)', questions:[
        mkFill('Bài 7a. Tính: 45% + 78% − 29% = ?', '94%', ['94%','94 %'], '45+78−29 = 94, giữ nguyên đơn vị %: 94%.'),
        mkFill('Bài 7b. Tính: 28% × 3 − 12% : 2 = ?', '78%', ['78%','78 %'], '28%×3=84%; 12%:2=6%; 84%−6%=78%.'),
        mkFill('Bài 7c. Tính: 25% × 25% = ?', '0,0625', ['0,0625','0.0625'], '25%×25% = 0,25×0,25 = 0,0625.'),
        mkFill('Bài 7d. Tính: 18% × 3% = ?', '0,0054', ['0,0054','0.0054'], '18%×3% = 0,18×0,03 = 0,0054.'),
        mkFill('Bài 7e. Tính: 90% : 15% = ?', '6', ['6'], '90%:15% = 0,9:0,15 = 6 (không còn đơn vị % vì % triệt tiêu nhau).'),
        mkFill('Bài 7f. Tính: 25% : 40% = ?', '0,625', ['0,625','0.625'], '25%:40% = 0,25:0,4 = 0,625.'),
        mkFill('Bài 4a. Tìm tỉ số phần trăm của 27 và 48.', '56,25%', ['56,25%','56.25%'], '27 : 48 = 0,5625 = 56,25%.'),
        mkFill('Bài 4b. Tìm tỉ số phần trăm của 37,576 và 56.', '67,1%', ['67,1%','67.1%'], '37,576 : 56 = 0,671 = 67,1%.'),
        mkFill('Bài 4c. Tìm tỉ số phần trăm của 15 và 24.', '62,5%', ['62,5%','62.5%'], '15 : 24 = 0,625 = 62,5%.'),
        mkFill('Bài 4d. Tìm tỉ số phần trăm của 16 và 24.', '66,66%', ['66,66%','66.66%','66,67%','66.67%','66,6%','66.6%'], '16 : 24 = 0,6666... ≈ 66,66% (số thập phân vô hạn tuần hoàn, có thể làm tròn 66,67%).')
      ]},
      { id:'P3', icon:'compass', boss:true, label:'Cổng 4 · Boss — Tìm % của một số & tìm số biết %', ref:'Sách bài tập Chuyên đề 2, Bài 5 & Bài 6 (đáp án chính thức)', questions:[
        mkFill('Bài 5a. Tìm 18% của 235kg.', '42,3 kg', ['42,3kg','42.3kg','42,3 kg','42.3 kg'], 'Dạng 2: 235 × 18 : 100 = 42,3 kg.'),
        mkFill('Bài 5b. Tìm 30% của 125m.', '37,5 m', ['37,5m','37.5m','37,5 m','37.5 m'], 'Dạng 2: 125 × 30 : 100 = 37,5 m.'),
        mkFill('Bài 5c. Tìm 20% của 4km 50m.', '810 m', ['810m','810 m'], '4km 50m = 4050m. 4050 × 20 : 100 = 810 m.'),
        mkFill('Bài 5d. Tìm 120% của 60.', '72', ['72'], 'Dạng 2: 60 × 120 : 100 = 72.'),
        mkFill('Bài 6a. Một số có 25% của nó là 5,8. Tìm số đó.', '23,2', ['23,2','23.2'], 'Dạng 3: 5,8 : 25 × 100 = 23,2.'),
        mkFill('Bài 6b. Một số có 0,15% của nó là 7,5kg. Tìm số đó.', '5000 kg', ['5000kg','5000 kg','5000'], 'Dạng 3: 7,5 : 0,15 × 100 = 5000 kg.'),
        mkFill('Bài 6c. Một số có 110% của nó là 15,4. Tìm số đó.', '14', ['14'], 'Dạng 3: 15,4 : 110 × 100 = 14.'),
        mkFill('Bài 6d. Một số có 30% của nó là 123m. Tìm số đó.', '410 m', ['410m','410 m'], 'Dạng 3: 123 : 30 × 100 = 410 m.')
      ]}
    ]
  },
  { key:'pt_nang_cao', title:'Tỉ số % — Ứng dụng & Đề thi thật', icon:'trophy', accent:'#ff5a5f',
    badge:{name:'Huy hiệu Vô Địch Ngân Hàng Vũ Trụ', desc:'Qua hết 4 cổng ứng dụng + đề thi thật — sẵn sàng cho đề CLC thật!'},
    des:[
      { id:'P4', icon:'book', label:'Cổng 5 · Bài toán ứng dụng — tự luận', ref:'Sách bài tập Chuyên đề 2, Bài 8-12 (đáp án chính thức, AI viết lại các bước)', questions:[
        mkEssay('Bài 8. Một lớp có 250 học sinh, trong đó 30% là học sinh nữ. Hỏi số học sinh nam nhiều hơn số học sinh nữ bao nhiêu em?',
          ['Tính đúng số học sinh nữ (dạng 2: tổng × 30%)','Tính đúng số học sinh nam = tổng − số nữ','Ra đúng đáp số 100 em kèm chữ "em"'],
          ['Số học sinh nữ = 250 × 30% = 75 em.','Số học sinh nam = 250 − 75 = 175 em.','Nam nhiều hơn nữ = 175 − 75 = 100 em.'],
          '100 em', 'Nhớ: "nam hơn nữ" phải trừ nam cho nữ, không phải lấy luôn số nam.'),
        mkEssay('Bài 9. Một lớp có 32 học sinh: 25% xếp loại xuất sắc, số học sinh giỏi bằng 3/2 số học sinh xuất sắc, còn lại xếp loại khá. Hỏi số học sinh khá chiếm bao nhiêu phần trăm số học sinh cả lớp?',
          ['Tính đúng số học sinh xuất sắc rồi số học sinh giỏi','Tính đúng số học sinh khá = tổng − xuất sắc − giỏi','Đổi đúng sang tỉ số % (37,5%)'],
          ['Số học sinh xuất sắc = 32 × 25% = 8 em.','Số học sinh giỏi = 8 × 3/2 = 12 em.','Số học sinh khá = 32 − 8 − 12 = 12 em.','Tỉ số % học sinh khá = 12 : 32 = 37,5%.'],
          '37,5%', 'Bài này có 3 nhóm (xuất sắc, giỏi, khá) — dễ quên trừ đủ cả 2 nhóm trước khi tính khá.'),
        mkEssay('Bài 10 (đề thi Nguyễn Tất Thành 2012-2013). Một lớp có 50 học sinh, số học sinh nữ nhiều hơn số học sinh nam là 8% số học sinh cả lớp. Hỏi lớp đó có bao nhiêu học sinh nữ, bao nhiêu học sinh nam?',
          ['Đổi đúng 8% cả lớp ra số học sinh cụ thể — đây chính là HIỆU nữ trừ nam','Dùng đúng công thức tổng-hiệu để tách số nữ và số nam','Ra đúng đáp số: nữ 27 em, nam 23 em'],
          ['8% số học sinh cả lớp = 50 × 8% = 4 em — đây là số nữ nhiều hơn nam.','Bài toán trở thành: tổng = 50, hiệu = 4 (tổng-hiệu quen thuộc).','Số nữ = (50 + 4) : 2 = 27 em.','Số nam = (50 − 4) : 2 = 23 em (hoặc 50 − 27 = 23).'],
          'Nữ 27 em, nam 23 em', 'Mấu chốt là nhận ra "8% cả lớp" chính là hiệu, rồi đưa về dạng toán tổng-hiệu đã quen.'),
        mkEssay('Bài 11. Một tấm vải sau khi giặt bị co mất 2% chiều dài, chiều dài còn lại là 58,8m. Hỏi tấm vải lúc đầu dài bao nhiêu mét?',
          ['Xác định đúng 58,8m ứng với 98% (không phải 100%)','Dùng đúng phép chia để tìm chiều dài ban đầu (dạng 3)','Ra đúng đáp số 60m'],
          ['Sau khi co mất 2%, chiều dài còn lại ứng với 100% − 2% = 98% chiều dài ban đầu.','58,8m ứng với 98%.','Chiều dài ban đầu = 58,8 : 98% = 58,8 : 0,98 = 60m.'],
          '60 m', 'Lỗi hay gặp: lấy 58,8m chia luôn cho 2% (nhầm 58,8m ứng với phần bị mất, không phải phần còn lại).'),
        mkEssay('Bài 12. Một cửa hàng đã bán 1,5 tấn xi măng, lượng xi măng còn lại bằng 87,5% lượng xi măng ban đầu. Hỏi lượng xi măng còn lại là bao nhiêu tạ?',
          ['Tìm đúng % lượng đã bán (100% − 87,5%) rồi suy ra tổng ban đầu','Tính đúng lượng còn lại = tổng × 87,5%','Đổi đúng đơn vị tấn sang tạ, ra đáp số 105 tạ'],
          ['Lượng đã bán ứng với 100% − 87,5% = 12,5% lượng ban đầu.','1,5 tấn ứng với 12,5% ⇒ lượng ban đầu = 1,5 : 12,5% = 1,5 : 0,125 = 12 tấn.','Lượng còn lại = 12 tấn × 87,5% = 10,5 tấn.','Đổi ra tạ: 10,5 tấn = 105 tạ (1 tấn = 10 tạ).'],
          '105 tạ (= 10,5 tấn)', 'Bài có 2 lượt đổi đơn vị (tấn↔tạ) — dễ quên đổi ở bước cuối.')
      ]},
      { id:'P5', icon:'flame', label:'Cổng 6 · Lãi suất — Dân số — Nâng cao (tự luận)', ref:'Sách bài tập Chuyên đề 2, Bài 13-17 (đáp án chính thức, AI viết lại các bước)', questions:[
        mkEssay('Bài 13a. Một người gửi tiết kiệm 10 000 000 đồng với lãi suất 1,2%/tháng. Hỏi sau 1 tháng, người đó có cả gốc và lãi bao nhiêu tiền?',
          ['Tính đúng tiền lãi = tiền gốc × 1,2%','Cộng đúng tiền lãi vào tiền gốc','Ra đúng đáp số 10 120 000 đồng'],
          ['Tiền lãi tháng 1 = 10 000 000 × 1,2% = 120 000 đồng.','Tổng tiền có = 10 000 000 + 120 000 = 10 120 000 đồng.'],
          '10 120 000 đồng', 'Đây là dạng 2 quen thuộc, chỉ thêm bước cộng gốc vào lãi.'),
        mkEssay('Bài 13b (tiếp câu a, lãi nhập vào gốc). Hỏi sau 2 tháng, người đó lấy về tất cả bao nhiêu tiền?',
          ['Tính lãi tháng 2 TRÊN SỐ TIỀN ĐÃ CÓ LÃI của tháng 1 (không tính lại trên 10 000 000 ban đầu)','Cộng đúng lãi tháng 2 vào số tiền đầu tháng 2','Ra đúng đáp số 10 241 440 đồng'],
          ['Đầu tháng 2 đã có 10 120 000 đồng (kết quả câu a).','Lãi tháng 2 = 10 120 000 × 1,2% = 121 440 đồng.','Sau tháng 2 = 10 120 000 + 121 440 = 10 241 440 đồng.'],
          '10 241 440 đồng', 'Đây gọi là "lãi kép" — lãi tháng sau tính trên CẢ GỐC LẪN LÃI của tháng trước, khác lãi đơn.'),
        mkEssay('Bài 14 (đề thi Hà Nội Amsterdam 2003-2004). Một xã có 3 000 000 người (coi là số liệu năm gốc), mỗi năm dân số tăng 1,2%. Hỏi sau 2 năm, xã đó có bao nhiêu người?',
          ['Tính đúng dân số năm thứ nhất (nhân với 101,2% hay ×1,012)','Tính tiếp dân số năm thứ hai DỰA TRÊN số liệu năm thứ nhất (không nhân 2 lần từ số gốc)','Ra đúng đáp số 3 072 432 người'],
          ['Dân số sau năm thứ nhất = 3 000 000 × (100%+1,2%) = 3 000 000 × 1,012 = 3 036 000 người.','Dân số sau năm thứ hai = 3 036 000 × 1,012 = 3 072 432 người.'],
          '3 072 432 người', 'Giống hệt cơ chế lãi kép ở Bài 13 — mỗi năm tính % trên số liệu năm liền trước.'),
        mkEssay('Bài 15 (đề thi THCS Archimedes 2019-2020). Một trường dành 60% số phòng để làm phòng học, 1/4 tổng số phòng làm phòng chức năng, 18 phòng còn lại dùng cho bộ phận vận hành. Hỏi trường đó có tất cả bao nhiêu phòng?',
          ['Đổi đúng 1/4 sang 25% rồi trừ đúng để tìm % số phòng còn lại','Xác định đúng 18 phòng ứng với đúng bao nhiêu % tổng số phòng','Ra đúng đáp số 120 phòng'],
          ['Phòng học chiếm 60% tổng số phòng; phòng chức năng chiếm 1/4 = 25% tổng số phòng.','Phòng vận hành (còn lại) chiếm 100% − 60% − 25% = 15% tổng số phòng.','18 phòng ứng với 15% ⇒ tổng số phòng = 18 : 15% = 18 : 0,15 = 120 phòng.'],
          '120 phòng', 'Bài có 3 nhóm cộng lại đúng 100% — phải đổi phân số 1/4 ra % rồi mới trừ được.'),
        mkEssay('Bài 16 (đề thi Hà Nội Amsterdam 2000-2001). Người ta trộn 30 tấn quặng chứa 45% sắt với 50 tấn quặng chứa 75% sắt. Hỏi hỗn hợp thu được chứa bao nhiêu phần trăm sắt?',
          ['Tính đúng khối lượng sắt riêng của từng loại quặng rồi cộng lại','Chia đúng tổng khối lượng sắt cho TỔNG khối lượng quặng (không lấy trung bình cộng 2 tỉ lệ %)','Ra đúng đáp số 63,75%'],
          ['Khối lượng sắt trong quặng 1 = 30 × 45% = 13,5 tấn.','Khối lượng sắt trong quặng 2 = 50 × 75% = 37,5 tấn.','Tổng khối lượng sắt = 13,5 + 37,5 = 51 tấn. Tổng khối lượng quặng = 30 + 50 = 80 tấn.','Tỉ lệ sắt trong hỗn hợp = 51 : 80 = 63,75%.'],
          '63,75%', 'Sai hay gặp: lấy trung bình cộng (45%+75%):2=60% — SAI vì 2 loại quặng có khối lượng khác nhau (30 tấn ≠ 50 tấn).'),
        mkEssay('Bài 17 (đề thi Nguyễn Tất Thành 2013-2014). Trung bình cộng của hai số bằng số tự nhiên lớn nhất có hai chữ số. Biết số bé bằng 80% số lớn. Tìm hai số đó.',
          ['Tính đúng tổng hai số từ trung bình cộng (số TN lớn nhất có 2 chữ số là 99, nhân đôi)','Đổi đúng "80%" sang tỉ số 4:5 rồi dùng sơ đồ đoạn thẳng (tổng-tỉ)','Ra đúng đáp số cả hai số: số lớn 110, số bé 88'],
          ['Số tự nhiên lớn nhất có 2 chữ số là 99, đây là trung bình cộng ⇒ tổng hai số = 99 × 2 = 198.','Số bé = 80% số lớn ⇒ tỉ số số bé : số lớn = 80 : 100 = 4 : 5.','Coi số lớn là 5 phần, số bé là 4 phần ⇒ tổng 9 phần = 198 ⇒ 1 phần = 22.','Số lớn = 22 × 5 = 110. Số bé = 22 × 4 = 88.'],
          'Số lớn 110, số bé 88', 'Chìa khoá: đổi "80%" thành tỉ số 4:5 để đưa về dạng toán tổng-tỉ quen thuộc.')
      ]},
      { id:'P6', icon:'shield', label:'Cổng 7 · Bài thử thách — Giảm giá liên tiếp (tự luận)', ref:'Sách bài tập Chuyên đề 2, Bài 18-20 (đáp án chính thức, AI viết lại các bước)', questions:[
        mkEssay('Bài 18. Một chiếc áo niêm yết giá 400 000 đồng. Cửa hàng giảm giá 25%, sau đó giảm tiếp 12% trên giá đã giảm. Hỏi giá bán cuối cùng của chiếc áo là bao nhiêu?',
          ['Tính đúng giá sau khi giảm lần 1 (= 75% giá niêm yết)','Tính giảm lần 2 TRÊN GIÁ ĐÃ GIẢM lần 1 (không phải trên giá gốc 400 000đ)','Ra đúng đáp số 264 000 đồng'],
          ['Giá sau khi giảm lần 1 = 400 000 × (100% − 25%) = 400 000 × 75% = 300 000 đồng.','Giá sau khi giảm lần 2 = 300 000 × (100% − 12%) = 300 000 × 88% = 264 000 đồng.'],
          '264 000 đồng', 'Sai hay gặp: cộng gộp 25%+12%=37% rồi giảm 1 lần — SAI, vì giảm liên tiếp không được cộng dồn phần trăm.'),
        mkEssay('Bài 19. Một chiếc mũ giá 120 000 đồng được hạ giá 10% hai lần liên tiếp. Hỏi giá của chiếc mũ sau khi hạ giá là bao nhiêu?',
          ['Tính đúng giá sau lần giảm thứ nhất','Tính lần giảm thứ hai trên giá ĐÃ GIẢM lần 1 (không cộng dồn 10%+10%=20% rồi giảm 1 lần)','Ra đúng đáp số 97 200 đồng'],
          ['Giá sau lần giảm 1 = 120 000 × 90% = 108 000 đồng.','Giá sau lần giảm 2 = 108 000 × 90% = 97 200 đồng.'],
          '97 200 đồng', 'Cùng lỗi hay gặp như Bài 18: giảm liên tiếp 2 lần 10% KHÔNG bằng giảm 1 lần 20%.'),
        mkEssay('Bài 20 (đề thi Cầu Giấy 2012-2013). Một người nông dân mua 749 con cừu. Người đó bán 700 con và thu về đúng số tiền vốn đã bỏ ra mua toàn bộ 749 con. 49 con còn lại được bán với giá bán như các con đã bán. Hỏi người đó lãi bao nhiêu phần trăm?',
          ['Hiểu đúng: bán 700 con đã thu đủ vốn ⇒ tiền thu từ 49 con còn lại chính là tiền LÃI','Tính đúng tỉ số 49/700 rồi đổi sang tỉ số phần trăm','Ra đúng đáp số 7%'],
          ['Bán 700 con thu về đúng bằng vốn (tiền mua 749 con) ⇒ giá bán 1 con = vốn : 700.','49 con còn lại bán cùng giá đó ⇒ số tiền lãi thêm = 49 × (vốn : 700) = vốn × 49/700.','49/700 = 7/100 = 7% ⇒ lãi = 7% số vốn.'],
          '7%', 'Bài hay ở chỗ không cần biết giá 1 con cừu cụ thể — chỉ cần tỉ số 49/700 là ra % lãi.')
      ]},
      { id:'P7', icon:'trophy', boss:true, label:'Cổng 8 · Boss cuối — Đề thi thật CLC (AI tự giải, đối chiếu sau)', ref:'Sách bài tập Chuyên đề 2, mục "Chinh phục kỳ thi" — CHƯA có đáp án chính thức trong tài liệu, AI tự giải', questions:[
        mk('(Marie Curie 2019-2020) Một người gửi tiết kiệm 25 000 000 đồng, lãi suất 0,7%/tháng. Sau 1 tháng, người đó có cả gốc lẫn lãi là bao nhiêu?', '25 175 000 đồng', ['25 700 000 đồng','26 750 000 đồng','25 070 000 đồng'], '25 000 000 × 0,7% = 175 000đ tiền lãi. Tổng = 25 000 000 + 175 000 = 25 175 000 đồng.'),
        mkEssay('(Marie Curie 2020-2021) Biết 52% của một số là 507. Hỏi 64% của số đó là bao nhiêu?',
          ['Tìm đúng số đó từ dữ kiện 52% = 507 (dạng 3)','Tính đúng 64% của số vừa tìm được (dạng 2)','Ra đúng đáp số 624'],
          ['Số đó = 507 : 52% = 507 : 0,52 = 975.','64% của số đó = 975 × 64% = 975 × 0,64 = 624.'],
          '624', 'Bài 2 bước: phải tìm ra "số đó" trước rồi mới tính tiếp % thứ hai, không được lấy 507 nhân trực tiếp với 64/52.'),
        mk('(Marie Curie 2022-2023) Một hình chữ nhật, người ta muốn giảm diện tích. Cách giảm nào sau đây làm diện tích giảm NHIỀU NHẤT? A. Giảm chiều rộng 15% và chiều dài 25% · B. Giảm chiều rộng 25% và chiều dài 15% · C. Giảm chiều rộng 40%, giữ nguyên chiều dài · D. Giảm đều 20% cả chiều dài và chiều rộng', 'C. Giảm chiều rộng 40%, giữ nguyên chiều dài', ['A. Giảm chiều rộng 15% và chiều dài 25%','B. Giảm chiều rộng 25% và chiều dài 15%','D. Giảm đều 20% cả chiều dài và chiều rộng'], 'Diện tích mới = (1−tỉ lệ giảm rộng)×(1−tỉ lệ giảm dài) so với ban đầu. A và B đều cho 0,85×0,75=0,6375 (giảm 36,25% — bằng nhau vì phép nhân đổi chỗ được). D cho 0,8×0,8=0,64 (giảm 36%). C cho 0,6×1=0,6 (giảm 40% — nhiều nhất). Mẹo hay nhầm: A và B trông khác nhau nhưng ra cùng kết quả!'),
        mk('(Marie Curie 2022-2023) Tỉ số phần trăm của 9 và 20 là bao nhiêu?', '45%', ['0,45%','4,5%','45'], '9 : 20 = 0,45 = 45%. Lỗi hay gặp: quên nhân 100 (ra 0,45%) hoặc lệch 1 hàng phẩy (ra 4,5%).'),
        mkFill('(Marie Curie 2023-2024) Một cửa hàng bỏ ra 60 000 000 đồng để nhập hàng, biết lãi 20% so với vốn. Hỏi tiền lãi là bao nhiêu?', '12 000 000 đồng', ['12000000','12 000 000','12 000 000 đồng','12000000đ'], 'Tiền lãi = 60 000 000 × 20% = 12 000 000 đồng.'),
        mk('(Marie Curie 2023-2024) Một khu vườn có 1200 cây. Hỏi 25% số cây trong vườn là bao nhiêu cây?', '300 cây', ['4800 cây','30000 cây','250 cây'], '1200 × 25% = 300 cây.'),
        mkEssay('(Lương Thế Vinh 2004-2005) Một lớp có 40 học sinh, trong đó có 35 em đạt điểm từ 5 trở lên. Hỏi số học sinh dưới trung bình (dưới 5 điểm) chiếm bao nhiêu phần trăm số học sinh cả lớp?',
          ['Tính đúng số học sinh dưới trung bình = tổng số học sinh − số đạt từ 5 điểm trở lên','Chia đúng cho TỔNG SỐ HỌC SINH CẢ LỚP (không phải chia cho 35)','Ra đúng đáp số 12,5%'],
          ['Số học sinh dưới trung bình = 40 − 35 = 5 em.','Tỉ số % = 5 : 40 = 0,125 = 12,5%.'],
          '12,5%', 'Lỗi hay gặp: lấy 5 chia cho 35 (số đạt từ 5 điểm) thay vì chia cho 40 (tổng cả lớp).'),
        mkFill('(Lương Thế Vinh 2022-2023) Một chiếc áo niêm yết giá 200 000 đồng, nhân dịp khai trương Bình mua được với giá 160 000 đồng. Hỏi chiếc áo đó đã được giảm giá bao nhiêu phần trăm?', '20%', ['20%','20 %'], 'Số tiền giảm = 200 000 − 160 000 = 40 000đ. Tỉ số % giảm = 40 000 : 200 000 = 20%.'),
        mk('(THCS Archimedes 2022-2023) Phân số 3/20 được viết dưới dạng tỉ số phần trăm là bao nhiêu?', '15%', ['6%','18%','3%'], '3/20 = 0,15 = 15%.'),
        mk('(THCS Archimedes 2022-2023) Lớp 5A có 40 học sinh, trong đó số học sinh nữ bằng 45% số học sinh cả lớp. Hỏi lớp 5A có bao nhiêu học sinh nữ?', '18 bạn', ['20 bạn','25 bạn','22 bạn'], '40 × 45% = 18 bạn.')
      ]}
    ]
  }
];
