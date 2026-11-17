

## [2026-11-17] lint | Đóng phiên Cambridge HK1: đúc skill + cập nhật skill

Tầng 3: skill mới `bit-chien-luoc-on-thi-ky` (quy trình ôn kỳ thi đã chạy 2 lần: PET, HK1 Cam); `bit-lich-trinh` thêm quy tắc 3 khối đóng ngày (30' game/hoạt hình + Memohack + nến) và Speaking xong trước tuần thi Nói; `game-hoa-bai-hoc` thêm mục dùng game theo vòng. Ban-giao: hàng mới, hàng Artifact, dòng Trạng thái Git, mục chờ Duyên HK1. Chỗ AI từng vặt: một script cập nhật dòng Git bị thất bại thầm (biểu thức điều kiện), phát hiện nhờ đọc lại; phiên song song để file lạ (v5/v6, danh-sach-artifact) nên không đưa vào commit.

## [2026-11-17] production | Đóng phiên Bool HK1: chốt game Science theo phiếu mới, cập nhật skill
Duyên chốt: game Science của Bool dựng/cập nhật khi up phiếu mới; game kỳ thi = game riêng HK1; hỏi căn cứ đáp án tự suy → quy tắc mỗi câu ghi nguồn. Tầng 3: skill `bool-ingest-tuan` mục 11 (Science, game riêng HK1, căn cứ đáp án, Speaking ghi âm, không hỏi lại điều thông báo đã ghi). Không đúc skill mới: phiên Bit song song vừa đúc `bit-chien-luoc-on-thi-ky` + mục "Dùng game theo vòng ôn kỳ thi" trong `game-hoa-bai-hoc` (commit `cc2f676`) — cùng quy trình, nên hợp nhất thành 1 skill chung cho Bit + Bool sau khi phiên đó commit (đã lặp 2 lần cùng ngày).
