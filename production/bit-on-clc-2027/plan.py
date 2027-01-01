# Nguồn duy nhất của kế hoạch CLC: sinh ke-hoach-clc.xlsx và trang.html. Chạy: python3 -I plan.py
import pathlib, openpyxl
from openpyxl.styles import Alignment, Font, PatternFill
here = pathlib.Path(__file__).resolve().parent
F = lambda i: f"https://drive.google.com/file/d/{i}/view"
D = lambda i: f"https://drive.google.com/drive/folders/{i}"
A = lambda i: f"https://claude.ai/artifact/{i}"
GH = "https://github.com/duyennguyen225/duyen-duyens-brain/blob/master/production/bit-on-clc-2027/"
G14, G5, GVA = A("EhBpQBUcmgd6uNbRTgaHfp"), A("KeJNYVnbeT23fEZanM3dur"), A("XdHp3RcZguY57kPpWktb8L")

PHASES = [  # giai đoạn, ngày, trọng tâm, toán, tv, anh, mốc
 ("0. Khởi động","1-10/1","Ôn lại UP Day 1-14 (lịch đã duyệt)","Theo lớp","Theo lớp","7 buổi theo lịch đã duyệt","10/1: đề thử Anh số 1 để đo đầu vào"),
 ("1. Tiếng Việt","11-31/1","TIẾNG VIỆT","Giữ nhịp, vá lỗi: chu kì, sơ đồ đoạn thẳng","Vai trò số liệu, nghĩa chuyển, điệp ngữ; văn: dàn ý nháp, nêu nghệ thuật, trích thơ","Giữ nhịp + chuyên đề Đỏ","31/1: thi thử 3 môn"),
 ("2. Toán","1-28/2 (nghỉ Tết 3-10/2)","TOÁN","Đếm hình, diện tích, tỉ số diện tích tam giác và hình thang","Giữ nhịp: 1 bài văn/tuần","Giữ nhịp + chuyên đề Đỏ, Vàng","28/2: thi thử 3 môn"),
 ("3. Tiếng Anh","1-14/3 (8-13/3 kiểm tra giữa HK2, ôn nhẹ)","TIẾNG ANH","Giữ nhịp","Giữ nhịp","Viết lại câu, tường thuật, chuyên đề Vàng","14/3: đề thử Anh"),
 ("4. Ghép đề","15-28/3","Cả 3 môn: làm đề đúng giờ","Đề tổng hợp","Đề tổng hợp","Đề tổng hợp, chuyên đề Xanh","28/3: thi thử 3 môn, chốt đạt target"),
 ("5. Giữ nhịp","29/3-16/5","Bài thi ở trường","1 buổi/tuần","1 buổi/tuần","1 buổi/tuần","Sau 18/5: xem lại lỗi còn lại"),
 ("6. Nước rút","17/5 đến giữa 6","Đề Cầu Giấy các năm","Đề các năm","Đề các năm","Đề các năm","Thi CLC"),
]
TARGET = [("Mốc","Toán /10","Tiếng Việt /10","Anh /10","Tổng /30"),("Đầu vào (MathExpress 12/2026)",7.25,6,8,21.25),
 ("31/1",7.75,6.5,8.25,22.5),("28/2",8.25,7,8.5,23.75),("28/3",8.75,7.5,9,25.25)]
CRITERIA = [("Mốc đánh giá","Khi nào","Đạt khi","Cách chấm"),
 ("Theo chuyên đề","Sau mỗi chuyên đề","Lần đầu đúng từ 80%; sau 7 ngày đúng từ 90% là vững","Số câu đúng / tổng số câu của phiếu hoặc game"),
 ("Theo tuần","Chủ nhật, 15 phút","Đủ số buổi; lỗi tuần trước làm lại đúng","Ghi số buổi, số lỗi đáng tiếc, chuyên đề đã vững"),
 ("Theo tháng","31/1, 28/2, 28/3","Đạt điểm mục tiêu ở bảng trên","Thi thử đúng giờ, thang 10, ghi thời gian làm"),
 ("Mức 1: chắc kiến thức","T1","Đúng từ 80% theo chuyên đề","Không tính giờ"),
 ("Mức 2: không mất điểm đáng tiếc","T2","Tối đa 2 lỗi 'biết mà sai' mỗi đề","Khoanh riêng lỗi đáng tiếc khi chữa"),
 ("Mức 3: tốc độ","T3","Làm xong đề sớm ít nhất 5 phút để soát","Bấm giờ 45 phút"),
 ("Mức 4: tăng độ khó","Từ giữa tháng 3","Làm được câu vận dụng cao","Đề các năm, đề khó hơn")]
WEEK = [("Ngày","Buổi (45' làm + 15' chữa)","Ghi chú"),("Thứ 2","Tiếng Việt","Trọng tâm tháng 1: buổi văn"),("Thứ 3","Toán",""),
 ("Thứ 4","Tiếng Anh A: chuyên đề","Lý thuyết + phiếu"),("Thứ 5","Tiếng Việt",""),("Thứ 6","Toán","Cuối tháng 2 đổi 1 buổi sang đề"),
 ("Thứ 7 sáng","Tiếng Việt","Viết 1 bài văn"),("Thứ 7 chiều","Tiếng Anh B: game",""),("Chủ nhật sáng","Toán + Tiếng Việt","2 buổi, nghỉ giữa"),
 ("Chủ nhật chiều","Tiếng Anh C: đề/viết lại câu; rồi 15' tổng kết tuần",""),("Tổng","Tiếng Việt 4, Toán 3, Anh 3","Buổi tự ôn ở nhà, không tính lớp học thêm")]
# tuần Anh: (ngày, chuyên đề, buổi A, link A, buổi B, link B, buổi C, mục tiêu)
W = [
 ("1-10/1","Ôn lại Day 1-14","Theo lịch 7 buổi đã duyệt",F("1l5U3m0SdNpYYQdAH6ZYmAjegE40vYao_K9xIQt_Af2s"),"Hành Trình 14 Trạm",G14,"10/1: đề thử Anh số 1",  "Có điểm đầu vào, biết 3 dạng sai nhiều nhất"),
 ("11-17/1","Bị động, nhờ/sai khiến (Đỏ)","Day 8 phiếu Passive voice + đáp án",D("1jmFDLhoZVmxtL2_w3CbhEFljShNQTdzJ"),"Phòng Vá Lỗi, phòng 1",GVA,"Day 23 mục 14: chép và làm lại câu sai","Phòng 1 đúng từ 80%"),
 ("18-24/1","Viết lại câu, tường thuật (Đỏ)","Day 22 notes: câu rủ, câu cấm tường thuật; Day 10 đáp án",D("1bwk7gVCCkgHQUajj7wHbSvZAi8cvHZoK"),"Đấu Trường 5 Ngày, ngày 1",G5,"Day 23 phiếu ôn: mục viết lại câu","Viết lại câu đúng từ 80%"),
 ("25-31/1","Câu ước, đồng tình (Đỏ)","Day 23 mục 3 (câu ước); câu đồng tình: chưa thấy phiếu riêng",F("1KG9opxoS9GXxeCuWGObL8p3eJsX-KpwI"),"Phòng Vá Lỗi, phòng 2 và 3",GVA,"31/1: thi thử","Anh 8,25"),
 ("1-14/2 (nghỉ Tết 3-10/2)","Quá khứ tiếp diễn, hoàn thành (Đỏ)","Day 5 BTVN thì quá khứ",D("1ias25nGj0O2BtKUNeG3C2bQnieWHUNOS"),"Hành Trình 14 Trạm, chặng quá khứ",G14,"Từ vựng Day 23 Unit 1-2","Chọn đúng thì từ 85%"),
 ("15-21/2","Gerund/to V, collocation (Đỏ)","Day 22 notes: remember to V, suggest/insist on V-ing (chưa thấy phiếu luyện riêng)",F("1YQbHt45N7uh1IuyZjtMPZHERK4gI0vgZ"),"Đấu Trường 5 Ngày, ngày 2",G5,"Từ vựng Day 23 Unit 3-4","Từ vựng đúng từ 85%"),
 ("22-28/2","Giới từ, cụm động từ (Vàng)","Day 12 phiếu Prepositions",D("19oOOzw87NOVnOoi0z9t-xntzjg7cWee5"),"Hành Trình 14 Trạm, chặng giới từ",G14,"28/2: thi thử","Anh 8,5"),
 ("1-7/3","Liên từ, MĐ quan hệ, mạo từ (Vàng)","Day 16, 17, 20, 21",F("1PxUXHPBzHhinFMOhmfpv6UfgINik8Ygv"),"Đấu Trường 5 Ngày, ngày 3",G5,"Day 23: liên từ, whereas","Đúng từ 85%"),
 ("8-14/3","Hòa hợp chủ-vị, tương lai, điều kiện (Vàng)","Day 16 lý thuyết; Day 6, 7",D("1RCpkGttnZ53Dr111hbTLM-yrax1V8Xb-"),"Hành Trình 14 Trạm, chặng tương lai",G14,"14/3: đề thử Anh","Ôn nhẹ tuần kiểm tra giữa kỳ"),
 ("15-21/3","Đọc hiểu, giao tiếp, đồng/trái nghĩa (Xanh)","Day 18 đề minh họa + đáp án",D("1CmuATvbrdg8iH7rD6wque3N_97rlQgZL"),"Đấu Trường 5 Ngày, ngày 4",G5,"1 đề tổng hợp bấm giờ","Xong đề sớm 5 phút"),
 ("22-28/3","Phát âm, trọng âm, viết đoạn (Xanh)","Day 1, 3 phát âm; Day 22 viết đoạn",F("1aWKuEI1kOflcej-qObFMZEZB1_DMLrz1"),"Hành Trình 14 Trạm, Trạm Âm Thanh",G14,"28/3: thi thử","Anh 9"),
]
# tài liệu trung tâm: (day, chủ đề, folder, [(tên, id)])
DOCS = [
 (1,"Phát âm","1zdPrGbSe8wN6ebPUd_kcGY8dOuV7MEI6",[("Phiếu phát âm","1foizDLe_c68NGlnEZsVXTYlHh53fAl19"),("Đáp án","1c72iROR5sTp3xLz3T8DxrEgQnUHj9EUM"),("Đáp án đề NTT","13URXXi4u0jfdg9ZKCJIhwBCXyzb53WNz")]),
 (2,"Thì của động từ","1jJ6Mm5pxV0kzYn21Vhzmn8aGxwIX0c5-",[("Lý thuyết","1FU3hPkTZK6XrlgiTLOgzClCr7YZA7tF7"),("Phiếu","1VIuyGwufyUjch9iSV0vp-WhDXSjm6-OU"),("Đáp án","1uy0wkvjFxWdHq0hf1_KDKokfkO4Ho_yj")]),
 (3,"Thì hiện tại, trọng âm","1yfW8ouny8caemIFJkSseJclBVfc2R7JH",[("Phiếu","1oWD52CVscKLAP2G2-ywhV6T6msHp0ByM"),("Đáp án","1w_NE422XjaLyccOj4CoEBiIohKa-IFLK")]),
 (4,"Trọng âm, nghe","1vz9y4c0KZFgJJucZIpJ2gD0-emAe_U5J",[("Phiếu","1iEW9dUwl5zC_hCFHHeN3fVN8_M3rXYTe"),("Đáp án","1UuPkHe1pyF6qlrZ0gFObeBYtG9HckQil")]),
 (5,"Ôn tập, thì quá khứ","1ias25nGj0O2BtKUNeG3C2bQnieWHUNOS",[("BTVN 1","1QP3Ys0_7PbU8LE9mfWO3xYwNMBnixut4"),("BTVN 2","1W5KHa8DZgWlnvZg5zVHoqhIlWYM-r8ww"),("Đáp án","1YJ2Q-_SNM-EzDqfSZrrEv3qU8g1gnLEE"),("Đáp án BTVN Day 4","1HJScX8MJJHlvKpQsJKbcuNgsVosn5rKJ")]),
 (6,"Thì tương lai","1RaDTNTHAeZ4iRQy6cwD2PwB0o5CaZVyj",[("Phiếu","1jv_LFElxl8QrZaDEKIL6tHIq2rr078Mg"),("Đáp án","1QKPDSti2q297609xNosxOgZJLcpEDqxb")]),
 (7,"Thì tương lai, nghe","1zaO0HKaFZ6gBRiqjpoM1Yiwh7kPQFoS5",[("Phiếu","1XM5ZJxRJEUbdhq30aFEohj5bFbv71J5n"),("Đáp án","1HVB-oxfMai-WNj6y4EkP70cFdzi7xLRW")]),
 (8,"Câu bị động","1jmFDLhoZVmxtL2_w3CbhEFljShNQTdzJ",[("Phiếu + lý thuyết","1HjW4VgUMiaEAqjLO6-a-WVNLGCCs6iN7"),("Đáp án","1tn4PdyX7pPW3qtQ5ZoWlCjWhTMc-FaXa")]),
 (9,"Ôn tổng hợp, bị động","117J1BWnwzm4R8WGLP2LTEcDGqt2_JFlq",[("BTVN","1B8ZUmYbk-132yEqZAVhPkMzeKz0pSfG9"),("Đáp án, bài trên lớp","1WNELLqcHGK6gdg2x5YIribOceNeJU5IQ")]),
 (10,"Kiểm tra tiến độ 1","1g6ltHF32keu5LLZR-FJYvCwIOwbwMQxs",[("Đề","1qF10LKtcFetlyx2tDnu26CtcbxxyijHr"),("Đáp án giải thích","1ljuT1MOKFiAD9iP3fdY7ae_E7HkEoEhp")]),
 (11,"Đề luyện","1PhkV3poJA1ACFP4OZIugD7gVRsd86Y-g",[("Đề (chưa thấy đáp án)","1l-GpuAxVb03pKHR49GAbxDtWSiuBw0bD")]),
 (12,"Giới từ","19oOOzw87NOVnOoi0z9t-xntzjg7cWee5",[("Phiếu","11d0__moVYy3xiwi3iQYioeVl2negKUdx"),("Đáp án","164odVMvU_jiPx87NpwXAT-HyfWAiRO-I")]),
 (13,"Ôn tổng (đề ngôi sao)","1QxsOse1qXLH0iywn6uO2OgVZD-Tq-B7o",[("Đề","1OltZa20xwL63hua8s2D_5zGd84d37IfL"),("Đáp án","1G95KrxIEVgtSaCBNX6aG3xPuVAjGDDmg"),("Đáp án giới từ","1Uz9_0vKFdDsfnHNU66z77jzay8CbQdrG"),("Đáp án phát âm","1YCagZGdV9VFCrOsrlIl8bEbGZhHtaV9K")]),
 (14,"Stop and check","1PMTD2aqHQkLWt1MO4vI4mbSMwxqezly-",[("Đề","1BQEKYKBKsVi4nXJbich0N0f5kD4qhe_E"),("Đáp án","19Khj8YL81jQ2BPADAGomY4rwjmkxmRvk"),("BTVN nghe-đọc","1dxJIWrSDMILXhT_CFb8KLhiXG_lFV5nU")]),
 (15,"Giới từ, thi thử","1lgaF5ZWrg8Ud39elL_GTaHiv0DIN9g6A",[("Đề thi thử BTVN","11pYNXMUUiVtAFUU4EyyHuA-PWLgwwT3m"),("Đáp án BTVN, trên lớp","1LK1COeEsI7iBrbNTD82sk3sk7UhQW3Mn"),("Mini test","1bai4ZKgV0YN8pRTOqErsDnd_bWPRUQEb"),("Đáp án đề Day 15 (2 tests)","1LG8u9GAaIXGm9Kbzz2pH2Pn-5CnCs6iL")]),
 (16,"Liên từ, hòa hợp chủ-vị","1RCpkGttnZ53Dr111hbTLM-yrax1V8Xb-",[("Lý thuyết, notes","1ZZ_RR9_8kgpI5IgKJfIvMhhnYQmDOlW9"),("Mock test BTVN","1EAMKZRKjbXD8q1yOAJ0Wo0W5U-piIT-5"),("Đáp án sách tr.88","1eN-PhBFQcur72Brd8lGzajWexk0pNF0M"),("Đáp án BTVN","1EmRz50CKyY8q70fwPx8dWXVXUe4exYMq")]),
 (17,"Mạo từ","1lauuyxthxFia7-LKax67v6iEtYc-i4CA",[("Phiếu","19ovrFSwo9M78Gy5Uz5o5AmFtfZSGK0y4"),("Đáp án","14UemwNK_VunkZQm-WmVFdUoy4lsFI_Uf"),("Mini test","14VCund4xHXMnvS6TmUDlZjk3yWM4rEZ4GuQ81OvVQ7A"),("Đáp án BTVN 31/10","1l8r4wc0Z51GF7J34G496x7CdV1wXAAKU")]),
 (18,"Đề minh họa NKSP","1CmuATvbrdg8iH7rD6wque3N_97rlQgZL",[("Đề","1DCNzF0U0-Zv6aBJA6uv16vUMZKbVf7pl"),("Đáp án","1ogvO9tUzEAc6t0ig7IwD287lSM1YPcnC")]),
 (19,"Giới từ (BTVN)","14WRvXcfius49q7-UV2dLM7Qf11_9jGfC",[("BTVN","1pkydyj_DicW5HElWmtkIHNQAajVBeSzH"),("Đáp án","1PLJPMXHG6zM0oD7NNy0z7t2EJjvadqgJ"),("Đáp án giới từ WSC","1Ffel2SCc-quubjXiLQ-72UCA4bFnhezq")]),
 (20,"Linking words","1q2gYElgrNwwzl9ivql8L-Bg-cXs8ZUcH",[("Phiếu","1ncVctV9kuahmYoz8ZmvuFjyQ1stCcESn"),("Đáp án","13k24gw1i-tjR8Jx89imwziLdg_HL4hu2"),("Chữa BTVN 28/11","1A5sZyjMO7RE8PH0-GzPb59fjGymCbiiw")]),
 (21,"Mệnh đề quan hệ","1AzcFp_srBWF-tjc2Uz1FRciz_dgvNOX0",[("Phiếu","1PxUXHPBzHhinFMOhmfpv6UfgINik8Ygv"),("Đáp án","1C1RXL2cmJAyDCbq6w0Y4rL5MpPwdVPmO"),("Chữa BTVN 5/12","1Jq2FbzFzuaBdw2UWXqAiP9OiRBCBOM2F")]),
 (22,"Thi thử, viết đoạn","1bwk7gVCCkgHQUajj7wHbSvZAi8cvHZoK",[("Notes","1YQbHt45N7uh1IuyZjtMPZHERK4gI0vgZ"),("Thi thử","1m3g2DQgraCS44Zy1jCFubslJDeA5GqDC"),("Đáp án","1CI-Q2Z3Dptn5fjg3s5uvqDCxkfoDy9t0"),("BTVN đề UMS, Cầu Giấy","1ulqsGJl4eaQv1eOEaoF3N-nozbTRf3fx"),("Viết đoạn","1aWKuEI1kOflcej-qObFMZEZB1_DMLrz1"),("Đáp án BTVN 12/12","1A_5_d-JHTWfwg6mg0fb0SPzvR8MRXorZ")]),
 (23,"Phiếu ôn tổng","1229L0giphSuBkshCZTsi9TgZzbPIALie",[("Phiếu","1KG9opxoS9GXxeCuWGObL8p3eJsX-KpwI"),("Đáp án","1tgMZrt3CTUIYUtjUtu1-1Z-i34Ak9pWQ"),("BTVN","1A8kGYEAhtS9g7G1SAHDgO2rZGKSe4Vx3")]),
]
FORMS = ["QiKQpy5TL6oxSrVK9","YSeFbep39jiA9aKZ8","2Do7FezDLPm1U4Zf7","SCsem1geQVmrWLZ89","KXeFZuVKDd9edEhg9","uTi3u8bJvTs2bwed6","nVtJzCCYrQ1ddnkf6","LhaEkqGBgXodmZfN7","Sj8gP6kBez34dNAL6"]
EX = [("Loại","Tên","Link","Trạng thái"),
 ("Trang xem cùng Bit","Đường Đến Cầu Giấy",A("Cjp5tSJXiCQ6EGkBTzSHCr"),"Đang công khai"),
 ("Đề các năm","Cầu Giấy 2024-2025","https://download.vn/bo-de-thi-vao-lop-6-truong-thcs-cau-giay-ha-noi-41383","Đề là ảnh, tải file cần tài khoản Pro; chờ Duyên gửi đề"),
 ("Đề các năm","Cầu Giấy 2025-2026 (đáp án theo trí nhớ thí sinh)","https://hoatieu.vn/de-thi-tuyen-sinh-vao-lop-6-truong-thcs-cau-giay-225349","Không chính thức"),
 ("Đề thử trung tâm khác","Cầu Giấy, Nam Từ Liêm","https://situ.edu.vn/bo-de-thi-thu-dgnl-vao-lop-6-toan-tieng-viet-anh-cac-truong-thcs-nam-tu-liem-cau-giay/","Không phải đề trường"),
 ("Đề các năm","Nguyễn Tất Thành: thư viện đề (2022-2024, tham khảo 2026)","https://ntthnue.edu.vn/thu-vien-de-thi/","Nguồn chính thức"),
 ("Đề các năm","Nguyễn Tất Thành 2025","https://vndoc.com/de-thi-vao-lop-6-truong-thcs-thpt-nguyen-tat-thanh-ha-noi-298503","Nguồn ngoài")] + \
 [("Đề online trung tâm",f"Practice Test {i+1}",f"https://forms.gle/{k}","Chưa ghi điểm") for i,k in enumerate(FORMS)] + [
 ("Đề mới (Claude soạn)","Đề thử Anh số 1 (PDF, 45')",GH+"De-thu-Anh-01_CLC.pdf","Làm ngày 10/1"),
 ("Đáp án đề mới","Đáp án đề thử Anh số 1",GH+"Dap-an-de-thu-Anh-01_CLC.pdf","Bố mẹ giữ"),
 ("Game mới","Phòng Vá Lỗi (câu đã sai + 15 câu mới)",GVA,"Đã công khai"),
 ("Game đã có","Hành Trình 14 Trạm (Day 1-14)",G14,"Cần bấm Share"),
 ("Game đã có","Đấu Trường 5 Ngày (Day 15-23)",G5,"Đã công khai"),
 *[("Link cô gửi",n,A(i),"Người ngoài tạo") for n,i in [("Rewrite sentences 1","XoppagUoavSRCfgEbKWGSP"),("Rewrite sentences 2","1y13pDbZ1AyrxLV5R1f8sd"),("Rewrite sentences 3 (nâng cao)","C8NdXnxjQz5opm8VaL8QGz"),("Day 15 Giới từ nâng cao","KDMssXwZ7noTKcGMbqmiqv"),("Day 15 Giới từ cơ bản","Gom3drPxEewCBch9ri7CmD"),("Day 16 Thực hành bổ trợ","NeFrQh3qYNDcbDHdz8fzVy")]],
 ("Game đã có","Đạo Tràng Ninja",A("8oEBhWSUZQucMRnysycKc6"),""),("Game đã có","Trạm Chinh Phục Day 10-11",A("7gqbvnNphWaGkKVCWhHeAw"),""),
 ("Game đã có","Trạm Kiểm Soát",A("J3JnJHT7Y5ETr1MvY4JFxD"),""),("Game đã có","Pháp Sư Ngữ Pháp",A("5DtTFmZdFZUU263kcNqW1D"),""),
 ("Game đã có","Sao Băng Ước Nguyện",A("NQsjwMafhuHiaoNSN4QSDQ"),""),
 ("Đề cải thiện","Đề số 2 soạn từ lỗi của đề số 1 (dùng 31/1)","","Soạn sau khi có kết quả 10/1"),
 ("Game cải thiện","Phòng Vá đợt 2 soạn từ lỗi thi thử 31/1","","Soạn sau 31/1")]

def link(u, t): return f'=HYPERLINK("{u}","{t.replace(chr(34), chr(39))}")' if u else t
wb = openpyxl.Workbook(); wb.remove(wb.active)
def sheet(name, rows, widths):
    ws = wb.create_sheet(name)
    for r in rows: ws.append(list(r))
    for i, w in enumerate(widths): ws.column_dimensions[openpyxl.utils.get_column_letter(i+1)].width = w
    for row in ws.iter_rows():
        for c in row:
            c.alignment = Alignment(wrap_text=True, vertical="top")
            if c.row == 1: c.font = Font(bold=True); c.fill = PatternFill("solid", fgColor="FFE8B0")
    ws.freeze_panes = "A2"
sheet("Lộ trình trọng tâm", [("Giai đoạn","Ngày","Trọng tâm","Toán","Tiếng Việt","Tiếng Anh","Mốc")] + PHASES, [16,18,22,32,40,30,28])
sheet("Mục tiêu và chấm điểm", TARGET + [("",)] + CRITERIA, [32,18,44,40,10])
sheet("Lịch tuần 4-3-3", WEEK, [18,46,44])
sheet("Anh - kế hoạch tuần", [("Tuần","Chuyên đề","Buổi A: học lại","Buổi B: game","Buổi C: đề, viết lại","Mục tiêu","Điểm / lỗi còn lại")] +
      [(w[0], w[1], link(w[3], w[2]), link(w[5], w[4]), w[6], w[7], "") for w in W], [22,30,40,32,36,28,20])
sheet("Anh - tài liệu trung tâm", [("Day","Chủ đề","Thư mục","Tài liệu 1","Tài liệu 2","Tài liệu 3","Tài liệu 4","Tài liệu 5","Tài liệu 6","Tài liệu 7")] +
      [(d, t, link(D(f), "Mở thư mục"), *[link(F(i), n) for n, i in fs]) for d, t, f, fs in DOCS], [6,28,14,22,22,22,22,22,22,22])
sheet("Đề và game", [EX[0]] + [(a, b, link(u, "Mở") if u else "", s) for a, b, u, s in EX[1:]], [24,58,10,34])
wb.save(here / "ke-hoach-clc.xlsx")

# ---- trang xem cùng Bit
li = lambda u, t: f'<a href="{u}">{t}</a>' if u else t
rows = lambda rs: "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rs)
def table(head, rs): return '<div class="sc"><table><tr>' + "".join(f"<th>{h}</th>" for h in head) + "</tr>" + rows(rs) + "</table></div>"
vn = lambda x: str(x).replace(".", ",")
html = """<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Đường Đến Cầu Giấy</title>
<meta name="claude:search" content="A Vietnamese study roadmap page for a primary pupil preparing a secondary school entrance exam: current strengths and gaps, target scores per milestone, one focus subject per phase, and the weekly English plan with links to review games.">
<style>:root{--bg:#f7f5ee;--fg:#1d2433;--card:#fff;--line:#ddd6c4;--ac:#b4570f;--soft:#fff0cf}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#12162a;--fg:#e8eaf6;--card:#1b2140;--line:#333b66;--ac:#ffc940;--soft:#2b2a3d}}
:root[data-theme=dark]{--bg:#12162a;--fg:#e8eaf6;--card:#1b2140;--line:#333b66;--ac:#ffc940;--soft:#2b2a3d}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.55 system-ui,sans-serif}main{max-width:880px;margin:0 auto;padding:20px 14px 60px}
h1{color:var(--ac);font-size:30px;margin:0 0 4px}h2{color:var(--ac);font-size:20px;margin:28px 0 8px}
.sc{overflow-x:auto;background:var(--card);border:1px solid var(--line);border-radius:12px}table{border-collapse:collapse;width:100%;min-width:480px;font-size:15px}
th,td{padding:8px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}th{background:var(--soft)}a{color:var(--ac)}
.note{background:var(--soft);border-radius:12px;padding:10px 14px}</style></head><body><main>
<h1>Đường Đến Cầu Giấy</h1><p><a href="https://docs.google.com/spreadsheets/d/1nDEOKjvWBHRc9QB1nF7SKMcDAZvis39A4Ipapn_Aqf8/edit">Bảng kế hoạch đầy đủ (cho bố mẹ)</a></p><p>Mình đang ở đâu, cần tới đâu, và tháng này dồn sức vào môn nào.</p>
<h2>Mình đang ở đâu</h2>"""
html += table(("Môn","Điểm thi thử","Đang giỏi","Cần luyện"), [
 ("Toán","7,25","Trắc nghiệm đúng 10/12","Đếm hình, diện tích, chu kì, sơ đồ đoạn thẳng, tỉ số diện tích"),
 ("Tiếng Việt","6","","Vai trò số liệu, nghĩa chuyển, điệp ngữ; viết văn: dàn ý nháp, bớt gạch xóa, nêu nghệ thuật, trích thơ"),
 ("Tiếng Anh","8","Phát âm, trọng âm","Câu ước, đồng tình, quá khứ tiếp diễn, V-ing, cụm từ, viết lại câu, bị động")])
html += "<p class='note'>Tiếng Việt là chỗ kiếm thêm điểm được nhiều nhất, nên mình đánh trước.</p><h2>Mốc điểm</h2>"
html += table(TARGET[0], [[vn(c) for c in r] for r in TARGET[1:]])
html += "<h2>Mỗi lúc một trọng tâm</h2>" + table(("Ngày","Dồn sức","Mốc"), [(p[1], p[2], p[6]) for p in PHASES])
html += "<h2>Một tuần: Tiếng Việt 4, Toán 3, Anh 3 buổi</h2><p>Mỗi buổi 45 phút làm bài, 15 phút chữa.</p>" + table(("Ngày","Buổi"), [r[:2] for r in WEEK[1:-1]])
html += "<h2>Tiếng Anh từng tuần</h2>" + table(("Tuần","Học gì","Chơi gì","Đạt khi"), [(w[0], li(w[3], w[1]), li(w[5], w[4]), w[7]) for w in W])
html += "<h2>Lỗi nào cũng là quà</h2><p>Chữa xong thì khoanh lại: <b>chưa biết</b> hay <b>biết mà sai</b>. Loại 2 là điểm dễ lấy lại nhất. Mục tiêu từ tháng 2: mỗi đề tối đa 2 lỗi loại đó.</p></main></body></html>"
(here / "trang.html").write_text(html, encoding="utf-8")
print("ok", len(W), len(DOCS), len(EX)-1)
