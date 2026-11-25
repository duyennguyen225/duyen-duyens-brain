# Bit · Math Cambridge 5CI8 · Week 11 — Revision Term Test 1 + 2: tiến độ & game

Nguồn: [snapshot raw](../../raw/bit/2026-11-26-math-5ci8-week11-revision-term-test-1-2-drive-snapshot.md) (6 ảnh phiếu, Drive `5CI8_Math/Week 11/`). Ingest 26/11/2026 theo lời Duyên (up 25/11). Thi Toán HK1 Cambridge: **7/12/2026** ([[bit-cambridge-hk1-noi-dung-on-tap-va-lich-thi]]).

## Kết quả hai phiếu

| Phiếu | Unit | Điểm viết tay | Ghi chú |
|---|---|---|---|
| Revision Term Test 1 | 14 Area & perimeter · 16 Time intervals & time zones | **15/15** | Không có dấu cô; dấu ✓ cùng mực xanh với chữ Bit |
| Revision Term Test 2 | 5 Quadrilaterals, Circles & Rotational symmetry | **30/30** | Bit ghi "Checked by: no one — so I checked by myself" |

Vault tự giải lại mọi câu: **45/45 khớp**, không có lỗi thật để nhắm. Chỗ đáng chú ý (Bit đúng nhưng dễ sai): múi giờ qua nửa đêm (Sydney → Tuesday), tick đủ 3 tứ giác có đường chéo vuông góc (kite), "mọi tứ giác đều lát được mặt phẳng" là True. Chỗ Bit từng gạch rồi viết lại: *isosceles trapezium*, Q7d "only one diameter", ghép hình B+C. Hình vẽ tay (Test 2 Q3, Q6) chưa đo. Phiếu chỉ phủ 3 Unit; **Practice test 1** còn rỗng.

## Game "Cổng Không-Thời Gian"

https://claude.ai/artifact/2Xu61WLdD7QCdh3ZSwfG3o (riêng tư, **cần Share**). Code `production/bit-math-hk1-revision/`. 104 câu, 3 chặng theo yêu cầu Duyên (mỗi term test một chặng + chặng tổng hợp), mỗi chặng chia cổng ≤20 câu:

- **Chặng 1 · Term Test 1**: Cổng A phiếu y hệt (17) · Cổng B Level Up (18: tìm cạnh thiếu, chữ L, qua nửa đêm, múi giờ đổi ngày).
- **Chặng 2 · Term Test 2**: Cổng A phiếu Q1–6 (15; bài VẼ đổi thành chọn hình / gõ số) · Cổng B phiếu Q7–10 (14) · Cổng C Level Up (20: trục đối xứng, r↔d, bậc đối xứng quay).
- **Chặng 3 · Tổng hợp Thử thách** (20): chu vi–diện tích nhiều bước, hình tròn trong hình vuông, chuyến bay qua nửa đêm + đổi múi giờ, "Who am I?" tứ giác, câu đúng/sai có bẫy "always".

Khung = Trạm Thí Nghiệm Quark (chế độ Thi/Ôn, Châu Ngọc, lịch sử lượt, Sao chép kết quả) + gom 3 khu trên trang chủ. Thiếu đơn vị = sai; so khớp bỏ khoảng trắng, nhận `cm2`/`cm²`/`2h 10min`. 47 câu có hình SVG vẽ lại. Đồng hồ **mặc định tắt** (chưa có giờ thi Toán thật; `mins` là ước lượng).

Kiểm máy: `node tools/check-data.js` khớp 100% khoá phiếu + tính lại mọi đáp án số/hình (thời gian, múi giờ, dây giày diện tích/chu vi, bảng tính chất tứ giác); `node tools/real-test.js` đạt (mọi câu đúng/sai/thiếu đơn vị, Next không khoá, chế độ Thi, lịch sử, reload, nhạc) + đã xem ảnh các hình. 58 câu mới vault tự soạn (kiến thức chuẩn Cambridge Stage 5–6, nhãn "câu mới").

## Chờ Duyên

Share link · giờ thi Toán thật (để bật đồng hồ) · Bit chơi + Sao chép kết quả · Test 1 ai chấm · up Practice test 1 và các Unit Math còn lại của HK1.
