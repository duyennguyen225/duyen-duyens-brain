# MathSpace CĐ3 — diện tích hình thang + ôn tỉ số diện tích (kiến thức, buổi 3–4 và tăng cường)

Ingest 17/11/2026. Nguồn: [raw ghi chú](../../raw/mathspace-cd3/2026-11-17-nguon-tang-cuong-5-11-va-buoi-4-12-11.md) (bảng cô 5/11, GT MathX buổi 3&4, BTVN, vở iPad của Bit). Tiến độ + bài làm thật: [[bit-mathspace-cd3-buoi-3-4-tang-cuong-tien-do]]. Phần nền (diện tích + tỉ số tam giác): [[bit-mathspace-cd3-dien-tich-tam-giac-kien-thuc]]. Hub: [Bit](../bit.md).

## 1. Hình thang — công thức (bảng cô 5/11)
- Đáy nhỏ AB, đáy lớn CD, cạnh bên AD, BC, đường cao AH. Hình thang vuông có cạnh bên vuông góc hai đáy; hình thang cân có hai cạnh bên bằng nhau.
- **S = (đáy lớn + đáy nhỏ) × chiều cao : 2**; chiều cao = S × 2 : (a + b); **tổng hai đáy = S × 2 : chiều cao**. Chu vi = tổng 4 cạnh.
- «Chiều cao bằng trung bình cộng hai đáy» → S = (a + b)² : 2 (tính chiều cao trước rồi mới nhân).

## 2. Ba mẫu bài "tăng/giảm diện tích" (hay ra nhất — GT B3&4 VD2, bài 2–5; BTVN 4, 6, 7, 11)
| Mẫu | Phần diện tích thêm | Tìm gì trước |
|---|---|---|
| Kéo dài **một đáy** thêm x | tam giác đáy x, **chung chiều cao** | cao = S_thêm × 2 : x |
| Tăng **hai đáy** thêm x và y (về cùng một phía) | hình thang có tổng đáy x + y, cùng chiều cao | cao = S_thêm × 2 : (x + y) |
| Biết hiệu hai đáy | — | tổng đáy = S × 2 : cao → đáy lớn = (tổng + hiệu) : 2, đáy bé = đáy lớn − hiệu |
Bài chuẩn VD2: cao 12 → tổng đáy 59,5 → đáy lớn 34,15 → đáy nhỏ 25,35 (số thập phân, dễ sai dấu phẩy).

## 3. Hai đường chéo cắt nhau tại I (bài 6–9 — **tính chất quan trọng**)
Hình thang ABCD (đáy AB, CD), chéo AC ∩ BD = I (O). Tên gọi 4 tam giác: **S₁ = IAB** (trên), **S₂ = IAD** (trái), **S₃ = IBC** (phải), **S₄ = ICD** (dưới).
1. **S_IAD = S_IBC** (vì S_ADC = S_BDC chung đáy CD, chung chiều cao; trừ đi S_IDC).
2. **S_IAB × S_ICD = S_IAD × S_IBC** (hai tỉ số IB/ID bằng nhau).
3. **IA/IC = IB/ID = AB/CD** (= S_IAB / S_IBC = (S_IAB + S_IBC) / (S_IAD + S_ICD)…).
Cách làm bài: cho 2 diện tích (kề hoặc đối) → tìm tam giác còn lại bằng tính chất 1–2 → hình thang = tổng 4 phần. Ví dụ cô: 4 và 9 → S₂ = S₃ = 6 (vì 6 × 6 = 4 × 9). Bài 7: 15 và 30 → 30 và 60 → tổng 135; AB/CD = 1/2.
**Lối tắt đã dùng ở bài 9**: AO/OC = 1/4 ⇒ S_AOB = S_BOC : 4 = 2,5; S_DOC = S_AOD × 4 = 40.

## 4. Các "cặp bằng nhau" bắt gặp nhiều (bài 8, 10, 11, 13)
- **Cùng đáy, hai đỉnh nằm trên đường thẳng song song** với đáy → diện tích bằng nhau: S_ADN = S_MDN (AB // DC, chung đáy DN); S_ACE = S_BCE.
- Trừ đi phần chung: S_AED = S_MEN rồi cộng lại: bài 8 → S_MENF = S_AED + S_BFC = 360.
- Hình chữ nhật + điểm M bất kỳ trên BC: **S_CMD = S_ACM**; kéo dài AM cắt DC tại E → **S_ACM = S_BME** (bài 10b: ½ × 20 × 5 = 50).
- Điểm giữa các cạnh hình thang (bài 13): S_MNPQ = ½ S_ABCD.

## 5. Ôn tập tăng cường — tỉ số diện tích tam giác (BTVN Tăng cường số 1 + minitest 5/11)
Ba công cụ: (a) chung chiều cao → S tỉ lệ với đáy; (b) chung đáy → tỉ lệ với chiều cao; (c) **tỉ số kép**: S_ADE/S_ABC = (AD/AB) × (AE/AC) (đúng khi D ∈ AB, E ∈ AC). Phần còn lại = **bù trừ**: S(đa giác) = S_ABC − (tam giác cắt góc). Minitest 5/11 (Ams 2009–10) dùng 3 bước: S_ABF = 2 S_BEF; **S_ABF/S_BFC = AD/DC** (hai tam giác chung đỉnh B, đáy trên AC; cô gọi «tính chất khó») → S_BFC = 3 S_ABF; S_ABC = 2 S_BEC = 1400.

## 6. Lỗi Bit đã mắc / dễ mắc (thật, từ ảnh 16/11)
- **Quên chia 2** ở bước diện tích hình thang: BTVN bài 6 ghi 644 (đúng 322) — giống lỗi «quên ×2» đã ghi ở tam giác (kiểu khác chiều).
- Bài 1a ghi 80 (đúng 50) — nhầm phép tính cơ bản (12 + 8) × 5 : 2.
- Bỏ trống dòng «Đáp số» ở bài 10 và 12 dù tính đúng → mất điểm trình bày.
- Đơn vị / dấu phẩy (bài 2 VD, bài 5 số thập phân), nhầm «đáy lớn/đáy bé» khi cộng/trừ hiệu — kiểm lại bằng: đáy lớn + đáy bé = tổng đã tính, hiệu đúng.
