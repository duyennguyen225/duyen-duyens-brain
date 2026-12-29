"""Sinh data-sudia.js (game) và de-1.html, de-2.html, dap-an.html (in PDF) từ MỘT nguồn câu hỏi.
Mọi trang SGK đọc trực tiếp trên bản 2026 (tái bản lần thứ hai, có chỉnh lí, bổ sung):
https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-lich-su-va-dia-li-5.4843863100
Chạy: python3 -I gen.py"""
import json, pathlib, random
HERE = pathlib.Path(__file__).parent
R = random.Random(5)
BAI = {1: "Vị trí địa lí, lãnh thổ, Quốc kì, Quốc huy, Quốc ca", 2: "Thiên nhiên Việt Nam", 4: "Dân cư và dân tộc",
       5: "Văn Lang, Âu Lạc", 8: "Đấu tranh thời kì Bắc thuộc", 9: "Triều Lý", 10: "Triều Trần"}
TR = {1: (5, 8), 2: (9, 14), 4: (20, 23), 5: (25, 28), 8: (36, 39), 9: (40, 43), 10: (44, 49)}
def bai(tr):
    t = int(str(tr).split(",")[0].split("–")[0])
    return next(b for b, (a, z) in TR.items() if a <= t <= z)
def base(q, tr, why, src, ref, mx, g):
    return dict(q=q, tr=str(tr), kt=[[bai(tr)], str(tr)], why=why, src=src, ref=ref, max=mx, g=g)
def mc(q, o, tr, why, src="own", ref="", c=0, keep=False, mx=1, g="tinhtao"):
    o = list(o)
    if not keep:
        right = o[c]; R.shuffle(o); c = o.index(right)
    return dict(base(q, tr, why, src, ref, mx, g), k="mc", o=o, c=c)
def ds(q, ok, tr, why, src="own", ref="", mx=1):
    return dict(base("Đúng hay sai? " + q, tr, why, src, ref, mx, "canthan"), k="mc", o=["Đúng", "Sai"], c=0 if ok else 1, raw=q)
def tl(q, pts, tr, src="own", ref="", mx=1):
    return dict(base(q, tr, "", src, ref, mx, "benchi"), k="tl", pts=pts)
SWAP = [("tây bắc – đông nam", "vòng cung"), ("mưa", "khô")]  # cặp đổi chỗ vẫn đúng: không cho cùng làm phương án
def bank(text, words, ans, tr, src="own", ref="", mx=1):
    """text có {} cho mỗi chỗ trống; mỗi chỗ trống thành 1 câu chọn từ."""
    out = []; trs = tr if isinstance(tr, list) else [tr] * len(ans)
    for i, a in enumerate(ans):
        s = text
        for j, b in enumerate(ans):
            s = s.replace("{}", f"【 ({i+1}) ? 】" if j == i else (b if j < i else "……"), 1)
        ban = [y for p in SWAP for x, y in (p, p[::-1]) if x == a]
        opts = [w for w in words if w not in ban]
        out.append(mc(f"Chọn từ cho chỗ trống ({i+1}):\n{s}", opts, trs[i], f"Câu đủ: {text.replace('{}', '«%s»') % tuple(ans)}", src, ref, opts.index(a), True, mx, "kiennhan"))
    return out
def dc(n): return dict(src="dc", ref=f"Đề cương câu {n}")

# ---------------- CHẶNG 1: đề cương, Địa lí ----------------
YN = ["Thể hiện sự hi sinh to lớn, chiến thắng vinh quang của thế hệ đi trước; khát vọng độc lập, tự do và phát triển của Việt Nam.",
      "Thể hiện khát vọng về một nền hoà bình, độc lập, tự do và về một nước Việt Nam phát triển thịnh vượng, sánh vai cùng các quốc gia trên thế giới.",
      "Thể hiện cho sự thống nhất, độc lập, tự chủ và hoà bình của dân tộc Việt Nam."]
def noi(src, ref, mx=1):
    return [mc(f"{t} nước Cộng hoà xã hội chủ nghĩa Việt Nam có ý nghĩa gì?", YN, 8, w, src, ref, c, True, mx) for t, c, w in
            (("Quốc kì", 2, "Quốc kì: thống nhất, độc lập, tự chủ, hoà bình."), ("Quốc huy", 1, "Quốc huy: khát vọng hoà bình và phát triển thịnh vượng."), ("Quốc ca", 0, "Quốc ca: hi sinh to lớn, chiến thắng vinh quang."))]
C1 = [("Câu 1. Vị trí, lãnh thổ", [
  mc("Việt Nam nằm ở khu vực", ["Nam Á", "Đông Nam Á", "Đông Á", "Tây Nam Á"], 5, "Việt Nam nằm ở khu vực Đông Nam Á, thuộc châu Á.", c=1, keep=True, **dc("1a")),
  mc("Việt Nam KHÔNG có chung đường biên giới với:", ["Thái Lan", "Trung Quốc", "Lào", "Cam-pu-chia"], 5, "Trên đất liền, nước ta giáp Trung Quốc, Lào, Cam-pu-chia.", c=0, keep=True, **dc("1b")),
  mc("Lãnh thổ phần đất liền của Việt Nam có", ["bề ngang rộng", "chiều Bắc – Nam ngắn", "dạng hình ngôi sao", "dạng hình chữ S"], 7, "Đất liền hình chữ S, hẹp ngang, trải dài theo chiều bắc – nam.", c=3, keep=True, **dc("1c")),
  mc("Lãnh thổ Việt Nam gồm:", ["Vùng đất và vùng trời", "Vùng đất và vùng hải đảo", "Vùng đất, vùng trời và vùng biển", "Vùng đất, vùng hải đảo và vùng trời"], 7, "Đảo và quần đảo đã nằm trong vùng đất rồi.", c=2, keep=True, **dc("1d"))]),
 ("Câu 2. Dân cư, dân tộc", [
  mc("Việt Nam có bao nhiêu dân tộc?", ["53", "63", "54", "64"], 23, "Việt Nam có 54 dân tộc cùng sinh sống.", c=2, keep=True, **dc("2a")),
  mc("Dân tộc có số dân đông nhất ở Việt Nam là:", ["Tày", "Kinh", "Gia Rai", "Khơ-me"], 23, "Dân tộc Kinh đông nhất.", c=1, keep=True, **dc("2b")),
  mc("Tốc độ gia tăng dân số của nước ta thời gian gần đây", ["có xu hướng giảm", "ổn định", "tăng khá nhanh", "tăng rất chậm"], 21, "Số dân tăng khá nhanh, nhưng TỐC ĐỘ gia tăng gần đây có xu hướng giảm.", c=0, keep=True, **dc("2c"))]),
 ("Câu 3. Ý nghĩa Quốc kì, Quốc huy, Quốc ca", noi("dc", "Đề cương câu 3")),
 ("Câu 4. Khoáng sản, khí hậu, sông hồ", [
  ds("Tài nguyên khoáng sản của Việt Nam phong phú, với nhiều loại khác nhau.", True, 11, "Khoáng sản phong phú với nhiều loại khác nhau.", **dc("4a")),
  ds("Tài nguyên khoáng sản của Việt Nam nghèo nàn, ít chủng loại.", False, 11, "Ngược lại: phong phú, nhiều loại.", **dc("4a")),
  ds("Khoáng sản làm nguyên liệu, nhiên liệu cho nhiều ngành công nghiệp.", True, 11, "Như nhiệt điện, sản xuất kim loại, hoá chất.", **dc("4a")),
  ds("Khoáng sản có giá trị xuất khẩu.", True, 11, "Một phần khoáng sản để xuất khẩu.", **dc("4a")),
  mc("Ý nào KHÔNG đúng về đặc điểm khí hậu Việt Nam?", ["Nhiệt độ trung bình năm dưới 20°C", "Lượng mưa lớn", "Có hai mùa gió chính", "Khí hậu nhiệt đới ẩm gió mùa"], 11, "Nhiệt độ trung bình năm LỚN HƠN 20°C (trừ vùng núi cao).", c=0, keep=True, **dc("4b")),
  mc("Ý nào KHÔNG đúng về đặc điểm khí hậu Việt Nam?", ["Lượng mưa lớn", "Khí hậu khô, nóng quanh năm", "Khí hậu nhiệt đới ẩm gió mùa", "Khí hậu thay đổi theo mùa"], 11, "Khí hậu nước ta nóng ẨM, mưa nhiều, không khô quanh năm.", c=1, keep=True, **dc("4b")),
  ds("Nước ta có nhiều sông, chủ yếu là sông nhỏ.", True, 12, "Rất nhiều sông, chủ yếu là sông nhỏ.", **dc("4c")),
  ds("Mùa cạn, mực nước sông hạ thấp.", True, 12, "Mùa cạn nước hạ thấp, có nơi thiếu nước.", **dc("4c")),
  ds("Lượng nước sông không thay đổi trong năm.", False, 12, "Lượng nước sông thay đổi theo mùa.", **dc("4c")),
  ds("Mùa lũ, mực nước sông dâng cao.", True, 12, "Mùa lũ nước dâng cao, có thể gây lũ lụt.", **dc("4c"))]),
 ("Câu 10. Mô tả Quốc kì, Quốc huy",
  bank("Quốc kì nước Cộng hoà xã hội chủ nghĩa Việt Nam hình {}, chiều rộng bằng {} chiều dài, nền {}, ở giữa có {}.", ["ngôi sao vàng năm cánh", "hai phần ba", "chữ nhật", "đỏ"], ["chữ nhật", "hai phần ba", "đỏ", "ngôi sao vàng năm cánh"], 7, "dc", "Đề cương câu 10a") +
  bank("Quốc huy nước Cộng hoà xã hội chủ nghĩa Việt Nam hình {}, nền {}, ở giữa có {}, xung quanh có {}, ở dưới có {} và dòng chữ {}.", ["ngôi sao vàng năm cánh", "nửa bánh xe răng", "Cộng hoà xã hội chủ nghĩa Việt Nam", "tròn", "bông lúa", "đỏ"], ["tròn", "đỏ", "ngôi sao vàng năm cánh", "bông lúa", "nửa bánh xe răng", "Cộng hoà xã hội chủ nghĩa Việt Nam"], 8, "dc", "Đề cương câu 10b")),
 ("Câu 11. Địa hình",
  bank("Trên phần đất liền của nước ta, đồi núi chiếm {} diện tích lãnh thổ, chủ yếu là {}. Các dãy núi có hai hướng chính là {} và {}. Đồng bằng chiếm {} diện tích lãnh thổ, địa hình {} và tương đối {}.", ["3/4", "1/4", "đồi núi thấp", "tây bắc – đông nam", "vòng cung", "thấp", "bằng phẳng"], ["3/4", "đồi núi thấp", "tây bắc – đông nam", "vòng cung", "1/4", "thấp", "bằng phẳng"], 9, "dc", "Đề cương câu 11")),
 ("Câu 12. Khí hậu",
  bank("Gió mùa mùa đông chủ yếu có hướng {}; gió mùa mùa hạ chủ yếu có hướng {}, Đông Nam. Ở miền Bắc có hai mùa chính: mùa {} nóng, mưa nhiều và mùa {} lạnh, mưa ít. Ở miền Nam nóng quanh năm, có hai mùa rõ rệt: mùa {} và mùa {}.", ["hạ", "mưa", "Tây Nam", "Đông Bắc", "đông", "khô"], ["Đông Bắc", "Tây Nam", "hạ", "đông", "mưa", "khô"], 11, "dc", "Đề cương câu 12"))]

# ---------------- CHẶNG 2: đề cương, Lịch sử ----------------
C2 = [("Câu 5. Văn Lang, Âu Lạc", [
  mc("Sự ra đời của Nhà nước Văn Lang gắn với truyền thuyết nào?", ["Con Rồng cháu Tiên", "Thánh Gióng", "Sơn Tinh, Thuỷ Tinh", "Sự tích nỏ thần"], 25, "Truyền thuyết Con Rồng cháu Tiên phản ánh sự ra đời của Văn Lang.", c=0, keep=True, **dc("5a")),
  mc("Kinh đô của nước Văn Lang ở đâu?", ["Cổ Loa (Hà Nội)", "Hoa Lư (Ninh Bình)", "Phong Châu (Phú Thọ)", "Thăng Long (Hà Nội)"], 26, "Văn Lang: Phong Châu. Âu Lạc: Cổ Loa.", c=2, keep=True, **dc("5b")),
  mc("Kinh đô của nước Âu Lạc ở đâu?", ["Cổ Loa (Hà Nội)", "Phú Xuân (Huế)", "Hoa Lư (Ninh Bình)", "Đại La (Hà Nội)"], 26, "Kinh đô Âu Lạc dời xuống Cổ Loa, nay thuộc xã Đông Anh, Hà Nội.", c=0, keep=True, **dc("5c"))]),
 ("Câu 6. Triều Lý", [
  ds("Chiếu dời đô thể hiện tầm nhìn sáng suốt của vua Lý Thái Tổ, đồng thời mở ra thời kì phát triển mới của đất nước.", True, 41, "SGK viết đúng như vậy.", **dc("6")),
  ds("Dưới triều Lý, bộ máy nhà nước được hoàn thiện, thống nhất từ trung ương đến địa phương.", True, 42, "SGK viết đúng như vậy.", **dc("6")),
  ds("Nguyên phi Ỷ Lan từng được vua Lý Nhân Tông giao trông coi việc nước khi vua đi đánh giặc.", False, 42, "Phải là vua Lý THÁNH Tông.", **dc("6")),
  ds("Dưới triều Lý, một số nhà sư giữ chức vụ quan trọng trong triều đình, tiêu biểu như Từ Đạo Hạnh.", True, 42, "Phật giáo thời Lý phát triển thịnh đạt.", **dc("6")),
  ds("Lý Thường Kiệt đã lãnh đạo nhân dân kháng chiến chống quân Mông – Nguyên giành thắng lợi.", False, 42, "Phải là chống quân TỐNG (1075 – 1077).", **dc("6"))]),
 ("Câu 7. Triều Trần", [
  mc("Điểm độc đáo trong tổ chức bộ máy nhà nước thời Trần là gì?", ["Các vua Trần thường nhường ngôi sớm cho con, xưng là Thượng hoàng và cùng vua quản lí đất nước", "Bộ máy nhà nước được tổ chức quy củ", "Thực hiện chính sách cai trị độc đoán", "Bộ máy nhà nước được hoàn thiện, thống nhất từ trung ương đến địa phương"], 44, "Đó là chế độ Thượng hoàng. Ý D là của triều Lý.", c=0, keep=True, **dc("7a")),
  mc("Chính sách nào về giáo dục, khoa cử KHÔNG được thực hiện dưới triều Trần?", ["Tổ chức kì thi Thái học sinh", "Dựng bia Tiến sĩ ở Văn Miếu", "Đặt danh hiệu “Tam khôi”", "Mở rộng Quốc Tử Giám"], 45, "Trang 45 kể các việc triều Trần làm, không có dựng bia Tiến sĩ. (Câu này suy ra, SGK không viết nguyên văn.)", c=1, keep=True, **dc("7b")),
  mc("Câu nói “Đầu thần chưa rơi xuống đất, xin bệ hạ đừng lo” là của ai?", ["Trần Quang Khải", "Trần Thủ Độ", "Trần Quốc Tuấn", "Trần Khánh Dư"], 47, "Thái sư Trần Thủ Độ trả lời vua Trần Thái Tông năm 1258.", c=1, keep=True, **dc("7c")),
  mc("Trận thuỷ chiến trên sông Bạch Đằng năm 1288 của quân dân nhà Trần diễn ra dưới sự chỉ huy của", ["Trần Quang Khải", "Trần Thủ Độ", "Trần Quốc Tuấn", "Trần Khánh Dư"], 48, "Trần Quốc Tuấn bố trí trận địa cọc ở cửa sông Bạch Đằng.", c=2, keep=True, **dc("7d"))]),
 ("Câu 8. Chiến thắng Bạch Đằng 1288", [
  ds("Chiến thắng Bạch Đằng năm 1288 đã kết thúc hoàn toàn cuộc kháng chiến chống quân xâm lược Mông – Nguyên.", True, 48, "SGK viết đúng như vậy.", **dc("8")),
  ds("Trận Bạch Đằng năm 1288 đập tan ý đồ xâm lược của quân Mông – Nguyên dưới sự chỉ huy của Hoằng Tháo.", False, 48, "Hoằng Tháo là tướng Nam Hán, trận năm 938 (tr. 38). Năm 1288 tướng giặc bị bắt là Ô Mã Nhi.", **dc("8")),
  ds("Chiến thắng Bạch Đằng năm 1288 chứng tỏ tài năng quân sự xuất sắc của vương triều nhà Trần, tiêu biểu là Trần Quốc Tuấn.", True, 48, "SGK nêu tài năng quân sự xuất sắc của Trần Quốc Tuấn.", **dc("8")),
  ds("Chiến thắng Bạch Đằng thể hiện tinh thần đoàn kết của quân dân Đại Việt.", True, 48, "Quân dân cùng quyết tâm tiêu diệt giặc. (Câu này suy ra, SGK không viết nguyên văn.)", **dc("8"))]),
 ("Câu 9. Mốc thời gian", [
  mc("Nhà nước Văn Lang ra đời vào thời gian nào?", ["Khoảng thế kỉ VII TCN", "Năm 208 TCN", "Năm 179 TCN", "Năm 938"], 25, "Khoảng thế kỉ VII trước Công nguyên.", g="kiennhan", **dc("9")),
  mc("Năm 938 có sự kiện gì?", ["Chiến thắng Bạch Đằng của Ngô Quyền", "Lý Thái Tổ dời đô ra Đại La", "Khởi nghĩa Hai Bà Trưng", "Trần Quốc Tuấn đánh tan quân Nguyên"], 37, "Chiến thắng này kết thúc thời kì Bắc thuộc.", g="kiennhan", **dc("9")),
  mc("Năm 1010 có sự kiện gì?", ["Vua Lý Thái Tổ dời đô ra thành Đại La, đổi tên là Thăng Long", "Triều Trần được thành lập", "Kháng chiến chống quân Tống", "Ngô Quyền đánh quân Nam Hán"], 40, "Dời từ Hoa Lư (Ninh Bình) ra Đại La (Hà Nội).", g="kiennhan", **dc("9")),
  mc("Những năm 1075 – 1077 có sự kiện gì?", ["Triều Lý kháng chiến chống quân Tống", "Triều Trần kháng chiến chống Mông – Nguyên", "Khởi nghĩa Lý Bí", "An Dương Vương chống quân Tần"], 42, "Có đóng góp rất quan trọng của Lý Thường Kiệt.", g="kiennhan", **dc("9")),
  mc("Quân dân Đại Việt kết thúc hoàn toàn cuộc kháng chiến chống quân xâm lược Mông – Nguyên năm nào?", ["1288", "1258", "1285", "1226"], 48, "Bằng chiến thắng Bạch Đằng năm 1288.", g="kiennhan", **dc("9"))]),
 ("Câu 13. Chiếu dời đô",
  bank("Thành Đại La ở giữa khu vực trời đất, được thế {}, chính giữa nam bắc đông tây, tiện nghi {} sau trước. Vùng này mặt đất {} mà {}, thế đất {} mà sáng sủa, dân cư không khổ {} tối tăm, muôn vật hết sức {} phồn thịnh.", ["rộng", "bằng phẳng", "núi sông", "cao", "tươi tốt", "thấp trũng", "rồng cuộn hổ ngồi"], ["rồng cuộn hổ ngồi", "núi sông", "rộng", "bằng phẳng", "cao", "thấp trũng", "tươi tốt"], 41, "dc", "Đề cương câu 13"))]

# ---------------- CHẶNG 3: tự luận đề cương ----------------
LY = ["Bộ máy nhà nước được hoàn thiện, thống nhất từ trung ương đến địa phương.", "Nhà nước có nhiều biện pháp khuyến khích sản xuất nông nghiệp, nhiều năm mùa màng bội thu.", "Phật giáo phát triển thịnh đạt; nhiều nhà sư giữ chức vụ quan trọng trong triều đình.", "1075 – 1077: triều Lý lãnh đạo nhân dân kháng chiến chống quân Tống GIÀNH thắng lợi, có đóng góp của Lý Thường Kiệt."]
DS1 = ["Gây khó khăn trong giải quyết việc làm, nhà ở.", "Gây khó khăn về y tế, giáo dục.", "Dẫn đến nguy cơ suy thoái tài nguyên thiên nhiên và ô nhiễm môi trường."]
DS2 = ["Nơi thừa, nơi thiếu lao động.", "Gây khó khăn cho việc khai thác tài nguyên thiên nhiên.", "Gây khó khăn cho việc sử dụng hợp lí nguồn lao động."]
C3 = [("Câu 14 và 15", [
  tl("Trình bày những nét chính về công cuộc xây dựng và bảo vệ đất nước của triều Lý.", LY, 42, **dc("14")),
  tl("Nêu hậu quả do gia tăng dân số nhanh ở Việt Nam.", DS1, 21, **dc("15")),
  tl("Nêu hậu quả do phân bố dân cư chưa hợp lí ở Việt Nam.", DS2, 23, **dc("15"))])]

# ---------------- CHẶNG 4: tương tự, Địa lí ----------------
C4 = [("Vị trí, hành chính, biểu tượng", [
  mc("Tính đến năm 2025, Việt Nam có bao nhiêu đơn vị hành chính cấp tỉnh?", ["34", "63", "54", "28"], 7, "34 đơn vị: 6 thành phố và 28 tỉnh."),
  mc("Thành phố nào KHÔNG nằm trong 6 thành phố ngang cấp tỉnh?", ["Nha Trang", "Huế", "Cần Thơ", "Hải Phòng"], 7, "6 thành phố: Hà Nội, Hải Phòng, Huế, Đà Nẵng, TP. Hồ Chí Minh, Cần Thơ."),
  mc("Vị trí địa lí làm cho thiên nhiên nước ta mang tính chất gì?", ["Nhiệt đới ẩm gió mùa", "Ôn đới lạnh khô", "Hoang mạc nóng", "Hàn đới"], 7, "Đó là 1 trong 4 ảnh hưởng của vị trí địa lí."),
  mc("Thiên tai nào SGK nhắc đặc biệt khi nói về ảnh hưởng của vị trí địa lí?", ["Bão", "Núi lửa", "Bão tuyết", "Sóng thần"], 7, "Nhiều thiên tai, đặc biệt là bão."),
  mc("Trên Quốc kì, nền đỏ tượng trưng cho điều gì?", ["Cách mạng", "Dân tộc Việt Nam", "Nông nghiệp", "Công nghiệp"], 7, "Nền đỏ: cách mạng. Màu vàng: dân tộc Việt Nam."),
  mc("Trên Quốc huy, bánh xe tượng trưng cho điều gì?", ["Công nghiệp", "Nông nghiệp", "Thương nhân", "Binh sĩ"], 8, "Bông lúa: nông nghiệp. Bánh xe: công nghiệp."),
  mc("Quốc ca Việt Nam là nhạc và lời của bài hát nào?", ["Tiến quân ca", "Việt Nam quê hương tôi", "Nam quốc sơn hà", "Lịch sử nước ta"], 8, "Tiến quân ca do nhạc sĩ Văn Cao sáng tác năm 1944.")]),
 ("Thiên nhiên", [
  mc("Khó khăn của vùng đồi núi là gì?", ["Địa hình hiểm trở, giao thông khó khăn", "Hay bị xâm nhập mặn", "Không trồng được cây công nghiệp", "Không có khoáng sản"], 11, "Vùng núi hiểm trở, giao thông khó khăn, dân cư thưa thớt."),
  mc("Dãy núi nào là ranh giới khí hậu giữa miền Bắc và miền Nam?", ["Bạch Mã", "Hoàng Liên Sơn", "Đông Triều", "Tam Điệp"], 11, "Ranh giới là dãy núi Bạch Mã."),
  mc("Lượng mưa trung bình năm của nước ta là bao nhiêu?", ["1 500 đến 2 000 mm", "Dưới 500 mm", "500 đến 1 000 mm", "Trên 5 000 mm"], 11, "Lượng mưa lớn, từ 1 500 đến 2 000 mm."),
  mc("Hồ nào là hồ nhân tạo?", ["Hồ Hoà Bình", "Hồ Ba Bể", "Hồ Tơ Nưng", "Cả ba hồ trên"], 12, "Ba Bể, Tơ Nưng là hồ tự nhiên. Hoà Bình, Dầu Tiếng là hồ nhân tạo."),
  mc("Hai nhóm đất chính của nước ta là", ["đất phe-ra-lít và đất phù sa", "đất phù sa và đất cát", "đất phe-ra-lít và đất mặn", "đất đen và đất cát"], 13, "Phe-ra-lít ở vùng đồi núi, phù sa chủ yếu ở đồng bằng."),
  mc("Nhóm đất phù sa thuận lợi nhất cho việc gì?", ["Trồng cây lương thực, đặc biệt là lúa nước", "Trồng rừng trên núi", "Khai thác quặng sắt", "Làm muối"], 13, "Đất phù sa tơi xốp, màu mỡ."),
  mc("Hai loại rừng chiếm diện tích lớn ở nước ta là", ["rừng nhiệt đới và rừng ngập mặn", "rừng thông và rừng tre", "rừng lá kim và rừng ngập mặn", "rừng nhiệt đới và rừng lá rụng"], 14, "Rừng nhiệt đới và rừng ngập mặn.")]),
 ("Dân cư, dân tộc", [
  mc("Năm 2024, số dân nước ta khoảng bao nhiêu?", ["Hơn 101 triệu người", "Hơn 76 triệu người", "Hơn 86 triệu người", "Hơn 281 triệu người"], 21, "101,3 triệu người."),
  mc("Năm 2024, số dân nước ta đứng thứ mấy khu vực Đông Nam Á?", ["Thứ 3", "Thứ 1", "Thứ 2", "Thứ 8"], 21, "Sau In-đô-nê-xi-a và Phi-líp-pin."),
  mc("Dân cư nước ta tập trung đông đúc ở đâu?", ["Vùng đồng bằng, ven biển", "Vùng đồi núi", "Vùng núi cao", "Đều nhau ở mọi nơi"], 21, "Đồng bằng, ven biển đông; đồi núi thưa."),
  mc("Dân số đông và tăng hằng năm mang lại thuận lợi gì?", ["Nguồn lao động dồi dào, thị trường tiêu thụ rộng lớn", "Không khí trong lành hơn", "Có thêm nhiều khoáng sản", "Không lo thiếu việc làm"], 21, "Đó là điều kiện để phát triển nhiều ngành kinh tế.")])]

# ---------------- CHẶNG 5: tương tự, Lịch sử ----------------
C5 = [("Văn Lang, Âu Lạc, thời Bắc thuộc", [
  mc("Nhà nước Văn Lang được chia thành bao nhiêu bộ?", ["15", "18", "12", "28"], 26, "15 bộ, 18 đời Hùng Vương. Đừng lẫn 2 số này nhé."),
  mc("Ai lập ra Nhà nước Âu Lạc?", ["Thục Phán (An Dương Vương)", "Hùng Vương", "Triệu Đà", "Ngô Quyền"], 26, "Năm 208 TCN, sau khi chống quân Tần thắng lợi."),
  mc("Nghề chính của cư dân Văn Lang, Âu Lạc là gì?", ["Làm ruộng", "Đánh cá biển", "Buôn bán", "Khai thác mỏ"], 26, "Họ trồng lúa, khoai, đỗ, cây ăn quả."),
  mc("Truyền thuyết nào nói về cuộc đấu tranh chống ngoại xâm thời Âu Lạc?", ["Sự tích nỏ thần", "Sơn Tinh, Thuỷ Tinh", "Con Rồng cháu Tiên", "Sự tích trầu cau"], 28, "Thánh Gióng, Sự tích nỏ thần phản ánh việc chống ngoại xâm."),
  mc("Khởi nghĩa Hai Bà Trưng diễn ra vào những năm nào?", ["40 – 43", "248", "542 – 602", "713 – 722"], 37, "Bà Triệu: 248; Lý Bí – Triệu Quang Phục: 542 – 602; Mai Thúc Loan: 713 – 722."),
  mc("Lý Bí đặt tên nước là gì?", ["Vạn Xuân", "Đại Việt", "Âu Lạc", "Văn Lang"], 38, "Mùa xuân năm 544, Lý Bí lên ngôi, xưng là Lý Nam Đế."),
  mc("Ngô Quyền đánh thắng quân Nam Hán trên sông Bạch Đằng bằng cách nào?", ["Đóng cọc ngầm, dụ giặc vào trận địa khi thuỷ triều lên", "Đốt thuyền giặc bằng bè lửa", "Phá đê cho nước lũ tràn về", "Chặn giặc trên núi"], 39, "Đợi thuỷ triều xuống, thuyền giặc va vào bãi cọc."),
  mc("Chiến thắng Bạch Đằng năm 938 có ý nghĩa gì?", ["Chấm dứt ách đô hộ của phong kiến phương Bắc, mở ra thời kì độc lập lâu dài", "Mở đầu thời kì Bắc thuộc", "Lập ra Nhà nước Âu Lạc", "Kết thúc kháng chiến chống Mông – Nguyên"], 39, "Kết thúc hơn 1 000 năm Bắc thuộc.")]),
 ("Triều Lý", [
  mc("Triều Lý được lập ra năm nào?", ["1009", "1010", "1226", "938"], 40, "1009 lập triều Lý, 1010 mới dời đô."),
  mc("Vua Lý Thái Tổ dời đô từ đâu ra Đại La?", ["Hoa Lư (Ninh Bình)", "Cổ Loa (Hà Nội)", "Phong Châu (Phú Thọ)", "Phú Xuân (Huế)"], 40, "Từ Hoa Lư ra Đại La, đổi tên là Thăng Long."),
  mc("Vì sao kinh đô mới được đặt tên là Thăng Long?", ["Tương truyền có rồng vàng hiện lên khi thuyền vua đến", "Vì nơi đây có núi hình rồng", "Vì vua tuổi Thìn", "Vì nhà sư Vạn Hạnh đặt"], 41, "Đoàn thuyền đỗ dưới thành thì có rồng vàng hiện lên."),
  mc("Tên thật của vua Lý Thái Tổ là gì?", ["Lý Công Uẩn", "Lý Thường Kiệt", "Lý Đạo Thành", "Lý Bí"], 40, "Lý Công Uẩn lên làm vua, tức Lý Thái Tổ."),
  mc("Lý Thường Kiệt xây phòng tuyến chặn quân Tống ở đâu?", ["Bờ bắc sông Như Nguyệt", "Cửa sông Bạch Đằng", "Sông Tô Lịch", "Sông Đà"], 43, "SGK tr. 43 viết: bên bờ bắc sông Như Nguyệt (tỉnh Bắc Ninh)."),
  mc("Bài thơ được ngâm vang để khích lệ quân sĩ thời Lý Thường Kiệt là", ["Nam quốc sơn hà", "Tiến quân ca", "Lịch sử nước ta", "Hịch tướng sĩ"], 43, "Tương truyền ông cho người vào đền thờ bên sông ngâm bài thơ này.")]),
 ("Triều Trần", [
  mc("Triều Trần được thành lập năm nào?", ["1226", "1009", "1258", "1288"], 44, "Lý Chiêu Hoàng nhường ngôi cho chồng là Trần Cảnh."),
  mc("Chính sách quân đội thời Trần tiếp tục thực hiện là gì?", ["Ngụ binh ư nông", "Chế độ Thượng hoàng", "Tam khôi", "Thái học sinh"], 45, "Ngụ binh ư nông: lính luân phiên về quê làm ruộng."),
  mc("Danh hiệu “Tam khôi” gồm những ai?", ["Trạng nguyên, Bảng nhãn, Thám hoa", "Thái sư, Thái uý, Tư nghiệp", "Vua, Thượng hoàng, Thái tử", "Tiến sĩ, Cử nhân, Tú tài"], 45, "Ba người xuất sắc nhất kì thi."),
  mc("Ai đỗ Trạng nguyên năm 13 tuổi?", ["Nguyễn Hiền", "Mạc Đĩnh Chi", "Chu Văn An", "Trần Quốc Toản"], 46, "Trạng nguyên trẻ tuổi nhất Việt Nam."),
  mc("Quân Mông – Nguyên xâm lược Đại Việt mấy lần?", ["3 lần", "1 lần", "2 lần", "4 lần"], 47, "1258, 1285 và 1287 – 1288."),
  mc("Tại Hội nghị Diên Hồng, các bô lão đồng thanh hô gì?", ["“Đánh!”", "“Hoà!”", "“Sát Thát!”", "“Vạn tuế!”"], 47, "Đầu năm 1285, vua hỏi nên hoà hay đánh."),
  mc("Lá cờ của Trần Quốc Toản thêu sáu chữ gì?", ["Phá cường địch, báo hoàng ân", "Nam quốc sơn hà Nam đế", "Đền nợ nước, trả thù nhà", "Ngồi yên đợi giặc đến đánh"], 47, "Nghĩa là: phá giặc mạnh, báo ơn vua."),
  mc("Tướng giặc nào bị bắt sống ở trận Bạch Đằng năm 1288?", ["Ô Mã Nhi", "Hoằng Tháo", "Quách Quỳ", "Tô Định"], 48, "Hoằng Tháo: 938. Quách Quỳ: quân Tống. Tô Định: thời Hai Bà Trưng.")])]

# ---------------- CHẶNG 6: bẫy hay nhầm ----------------
C6 = [("Dễ lẫn người và giặc", [
  mc("Ai giao Nguyên phi Ỷ Lan trông coi việc nước khi đi đánh giặc?", ["Lý Thánh Tông", "Lý Nhân Tông", "Lý Thái Tổ", "Lý Thái Tông"], 42, "Thánh Tông là CHỒNG, giao việc nước. Nhân Tông là CON, năm 1076 còn nhỏ tuổi."),
  mc("Năm 1076, bà Ỷ Lan cùng Lý Thường Kiệt giúp vua nào còn nhỏ tuổi?", ["Lý Nhân Tông", "Lý Thánh Tông", "Lý Thái Tổ", "Lý Thái Tông"], 42, "Nhân Tông là con, còn nhỏ tuổi."),
  mc("Cặp nào ghép ĐÚNG?", ["Lý Thường Kiệt – quân Tống", "Lý Thường Kiệt – quân Mông – Nguyên", "Trần Quốc Tuấn – quân Nam Hán", "Ngô Quyền – quân Tống"], 42, "Lý: Tống. Trần: Mông – Nguyên. Ngô Quyền: Nam Hán."),
  mc("Hoằng Tháo là tướng giặc trong trận nào?", ["Bạch Đằng năm 938", "Bạch Đằng năm 1288", "Sông Như Nguyệt năm 1077", "Đông Bộ Đầu"], 38, "Hoằng Tháo, con vua Nam Hán, tử trận năm 938."),
  mc("Ai chỉ huy trận Bạch Đằng năm 938?", ["Ngô Quyền", "Trần Quốc Tuấn", "Lý Thường Kiệt", "Trần Thủ Độ"], 37, "938: Ngô Quyền. 1288: Trần Quốc Tuấn."),
  mc("“Bộ máy nhà nước được hoàn thiện, thống nhất từ trung ương đến địa phương” là nói về triều nào?", ["Triều Lý", "Triều Trần", "Nhà nước Âu Lạc", "Nhà nước Văn Lang"], 42, "Triều Trần: tổ chức chặt chẽ, có Thượng hoàng (tr. 44).")]),
 ("Dễ lẫn số và chữ", [
  mc("Chiến thắng nào kết thúc thời kì Bắc thuộc?", ["Bạch Đằng năm 938", "Bạch Đằng năm 1288", "Khởi nghĩa Hai Bà Trưng", "Kháng chiến chống Tống 1077"], 37, "938 kết thúc Bắc thuộc. 1288 kết thúc kháng chiến chống Mông – Nguyên."),
  mc("Cặp kinh đô nào ghép ĐÚNG?", ["Văn Lang – Phong Châu; Âu Lạc – Cổ Loa", "Văn Lang – Cổ Loa; Âu Lạc – Phong Châu", "Văn Lang – Hoa Lư; Âu Lạc – Cổ Loa", "Văn Lang – Phong Châu; Âu Lạc – Đại La"], 26, "Văn Lang trước, Phong Châu. Âu Lạc sau, Cổ Loa."),
  mc("Câu nào đúng về dân số nước ta?", ["Số dân vẫn tăng, nhưng tốc độ gia tăng gần đây có xu hướng giảm", "Số dân đang giảm", "Tốc độ gia tăng ngày càng nhanh", "Số dân không thay đổi"], 21, "Số dân và TỐC ĐỘ gia tăng là hai chuyện khác nhau."),
  mc("Số nào đi với “đồi núi”?", ["3/4 diện tích", "1/4 diện tích", "2/3 diện tích", "1/2 diện tích"], 9, "Đồi núi 3/4, đồng bằng 1/4. Còn 2/3 là chiều rộng Quốc kì."),
  mc("Trong Chiếu dời đô, điền thế nào cho đúng?", ["mặt đất rộng mà bằng phẳng, thế đất cao mà sáng sủa", "mặt đất cao mà bằng phẳng, thế đất rộng mà sáng sủa", "mặt đất rộng mà sáng sủa, thế đất cao mà bằng phẳng", "mặt đất thấp mà bằng phẳng, thế đất cao mà tối tăm"], 41, "Rộng – bằng phẳng, cao – sáng sủa."),
  mc("Viết thế nào cho đúng chính tả?", ["Triều Lý chống quân Tống giành thắng lợi", "Triều Lý chống quân Tống dành thắng lợi", "Triều Lý chống quân Tống rành thắng lợi", "Triều Lý trống quân Tống giành thắng lợi"], 42, "GIÀNH thắng lợi (giành lấy). DÀNH là để dành.")])]

# ---------------- 2 ĐỀ THI THỬ: mỗi đề 28 ý × 0,25 + 2 tự luận × 1,5 = 10 điểm ----------------
Q = .25
def moc(rows, times, events):  # rows: (thời gian, sự kiện, cột trống, trang)
    out = []
    for t, s, side, tr in rows:
        it = mc(f"Sự kiện «{s}» diễn ra khi nào?" if side == "t" else f"{t} có sự kiện nào?", [t if side == "t" else s] + [x for x in (times if side == "t" else events) if x != (t if side == "t" else s)][:3], tr, f"{t}: {s}.", mx=Q, g="kiennhan")
        it["row"] = [t, s, side]; out.append(it)
    return out
def dien(text, words, ans, tr):
    L = bank(text, words, ans, tr, mx=Q)
    return L, text, words, ans
T1, X1, W1, A1 = dien("Trên phần đất liền của nước ta, đồi núi chiếm {} diện tích lãnh thổ, chủ yếu là đồi núi thấp. Các dãy núi có hai hướng chính là {} và {}. Đồng bằng chiếm 1/4 diện tích lãnh thổ, địa hình thấp và tương đối {}.", ["vòng cung", "bằng phẳng", "3/4", "tây bắc – đông nam", "2/3"], ["3/4", "tây bắc – đông nam", "vòng cung", "bằng phẳng"], 9)
T2, X2, W2, A2 = dien("Vùng này mặt đất {} mà bằng phẳng, thế đất {} mà sáng sủa, dân cư không khổ {} tối tăm, muôn vật hết sức {} phồn thịnh.", ["cao", "tươi tốt", "rộng", "thấp trũng", "núi sông"], ["rộng", "cao", "thấp trũng", "tươi tốt"], 41)
DE = [dict(ten="Đề 1", dien=(X1, W1, A1, "đặc điểm địa hình nước ta"), g=[
 ("Câu 1", "Khoanh tròn chữ cái trước đáp án đúng.", "mc", [
  mc("Việt Nam có chung đường biên giới trên đất liền với những nước nào?", ["Trung Quốc, Lào, Cam-pu-chia", "Trung Quốc, Thái Lan, Lào", "Lào, Cam-pu-chia, Thái Lan", "Trung Quốc, Lào, Mi-an-ma"], 5, "Trung Quốc, Lào, Cam-pu-chia.", mx=Q),
  mc("Phần đất liền của nước ta có đặc điểm gì?", ["Hình chữ S, hẹp ngang, trải dài theo chiều bắc – nam", "Hình chữ S, rộng ngang, ngắn theo chiều bắc – nam", "Hình tròn, rộng ngang", "Hình ngôi sao, hẹp ngang"], 7, "Hình chữ S, hẹp ngang, trải dài.", mx=Q),
  mc("Tính đến năm 2025, nước ta có", ["34 đơn vị hành chính cấp tỉnh", "63 đơn vị hành chính cấp tỉnh", "54 đơn vị hành chính cấp tỉnh", "28 đơn vị hành chính cấp tỉnh"], 7, "6 thành phố và 28 tỉnh.", mx=Q),
  mc("Dân tộc có số dân đông nhất nước ta là", ["Kinh", "Tày", "Thái", "Mường"], 23, "Trong 54 dân tộc, dân tộc Kinh đông nhất.", mx=Q)]),
 ("Câu 2", "Khoanh tròn chữ cái trước đáp án đúng.", "mc", [
  mc("Kinh đô của Nhà nước Văn Lang đặt ở", ["Phong Châu (Phú Thọ)", "Cổ Loa (Hà Nội)", "Hoa Lư (Ninh Bình)", "Thăng Long (Hà Nội)"], 26, "Văn Lang: Phong Châu.", mx=Q),
  mc("Sự ra đời của Nhà nước Văn Lang được phản ánh qua truyền thuyết", ["Con Rồng cháu Tiên", "Sự tích nỏ thần", "Thánh Gióng", "Sơn Tinh, Thuỷ Tinh"], 25, "Con Rồng cháu Tiên.", mx=Q),
  mc("Điểm độc đáo của bộ máy nhà nước thời Trần là", ["vua nhường ngôi sớm cho con, xưng Thượng hoàng, cùng vua quản lí đất nước", "có 15 bộ do Hùng Vương đứng đầu", "không có quân đội", "nhà sư làm vua"], 44, "Chế độ Thượng hoàng.", mx=Q),
  mc("Người nói “Đầu thần chưa rơi xuống đất, xin bệ hạ đừng lo” là", ["Trần Thủ Độ", "Trần Quốc Tuấn", "Trần Quang Khải", "Trần Quốc Toản"], 47, "Thái sư Trần Thủ Độ, năm 1258.", mx=Q)]),
 ("Câu 3", "Nối mỗi biểu tượng ở cột A với ý nghĩa ở cột B.", "noi", noi("own", "", Q)),
 ("Câu 4", "Điền Đ (đúng) hoặc S (sai).", "ds", [
  ds("Việt Nam có tài nguyên khoáng sản phong phú với nhiều loại khác nhau.", True, 11, "Đúng theo SGK.", mx=Q),
  ds("Nhiệt độ trung bình năm trên cả nước đều dưới 20°C.", False, 11, "Đều lớn hơn 20°C (trừ vùng núi cao).", mx=Q),
  ds("Sông ngòi nước ta chủ yếu là sông nhỏ, lượng nước thay đổi theo mùa.", True, 12, "Đúng theo SGK.", mx=Q),
  ds("Ở miền Nam có bốn mùa rõ rệt: xuân, hạ, thu, đông.", False, 11, "Miền Nam có hai mùa: mùa mưa và mùa khô.", mx=Q)]),
 ("Câu 5", "Điền Đ (đúng) hoặc S (sai).", "ds", [
  ds("Nguyên phi Ỷ Lan được vua Lý Thánh Tông giao trông coi việc nước khi vua đi đánh giặc.", True, 42, "Đúng là Lý Thánh Tông.", mx=Q),
  ds("Lý Thường Kiệt lãnh đạo cuộc kháng chiến chống quân Nam Hán.", False, 42, "Chống quân Tống.", mx=Q),
  ds("Chiến thắng Bạch Đằng năm 1288 kết thúc hoàn toàn cuộc kháng chiến chống quân Mông – Nguyên.", True, 48, "Đúng theo SGK.", mx=Q),
  ds("Trận Bạch Đằng năm 1288 do Ngô Quyền chỉ huy.", False, 48, "Do Trần Quốc Tuấn. Ngô Quyền là năm 938.", mx=Q)]),
 ("Câu 6", "Điền mốc thời gian hoặc sự kiện lịch sử còn thiếu vào bảng.", "moc", moc([
  ("Khoảng thế kỉ VII TCN", "Nhà nước Văn Lang ra đời", "t", 25), ("Năm 938", "Chiến thắng Bạch Đằng của Ngô Quyền", "s", 37), ("Năm 1010", "Vua Lý Thái Tổ dời đô ra thành Đại La", "s", 40), ("Năm 1075 – 1077", "Triều Lý kháng chiến chống quân Tống", "s", 42), ("Năm 1288", "Kết thúc hoàn toàn kháng chiến chống Mông – Nguyên", "t", 48)],
  ["Khoảng thế kỉ VII TCN", "Năm 938", "Năm 1010", "Năm 1288"], ["Chiến thắng Bạch Đằng của Ngô Quyền", "Vua Lý Thái Tổ dời đô ra thành Đại La", "Triều Lý kháng chiến chống quân Tống", "Triều Trần được thành lập"])),
 ("Câu 7", "", "dien", T1),
 ("Câu 8", "", "tl", [tl("Trình bày những nét chính về công cuộc xây dựng và bảo vệ đất nước của triều Lý.", LY, 42, mx=1.5)]),
 ("Câu 9", "", "tl", [tl("Gia tăng dân số nhanh gây ra những hậu quả gì ở nước ta?", DS1, 21, mx=1.5)])]),
 dict(ten="Đề 2", dien=(X2, W2, A2, "đoạn tư liệu về Chiếu dời đô"), g=[
 ("Câu 1", "Khoanh tròn chữ cái trước đáp án đúng.", "mc", [
  mc("Lãnh thổ Việt Nam gồm", ["vùng đất, vùng biển và vùng trời", "vùng đất và vùng biển", "vùng đất và vùng trời", "vùng đất, vùng hải đảo và vùng trời"], 7, "Ba phần: vùng đất, vùng biển, vùng trời.", mx=Q),
  mc("Quốc kì nước ta có chiều rộng bằng", ["hai phần ba chiều dài", "một phần hai chiều dài", "ba phần tư chiều dài", "một phần ba chiều dài"], 7, "Rộng bằng 2/3 dài.", mx=Q),
  mc("Gió mùa mùa đông ở nước ta chủ yếu có hướng", ["Đông Bắc", "Tây Nam", "Đông Nam", "Tây Bắc"], 11, "Mùa đông: Đông Bắc. Mùa hạ: Tây Nam, Đông Nam.", mx=Q),
  mc("Trong thời gian gần đây, tốc độ gia tăng dân số nước ta", ["có xu hướng giảm", "tăng rất nhanh", "không thay đổi", "có xu hướng tăng"], 21, "Có xu hướng giảm.", mx=Q)]),
 ("Câu 2", "Khoanh tròn chữ cái trước đáp án đúng.", "mc", [
  mc("Người lập ra Nhà nước Âu Lạc là", ["Thục Phán (An Dương Vương)", "Hùng Vương", "Lý Bí", "Ngô Quyền"], 26, "Năm 208 TCN.", mx=Q),
  mc("Kinh đô của Nhà nước Âu Lạc ở", ["Cổ Loa (Hà Nội)", "Phong Châu (Phú Thọ)", "Hoa Lư (Ninh Bình)", "Đại La (Hà Nội)"], 26, "Âu Lạc: Cổ Loa.", mx=Q),
  mc("Ba danh hiệu Trạng nguyên, Bảng nhãn, Thám hoa thời Trần gọi chung là", ["Tam khôi", "Thái học sinh", "Thượng hoàng", "Tư nghiệp"], 45, "Tam khôi tôn vinh ba người xuất sắc nhất.", mx=Q),
  mc("Người chỉ huy trận Bạch Đằng năm 1288 là", ["Trần Quốc Tuấn", "Trần Thủ Độ", "Trần Khánh Dư", "Ngô Quyền"], 48, "Trần Quốc Tuấn.", mx=Q)]),
 ("Câu 3", "Nối mỗi nhân vật ở cột A với sự kiện ở cột B.", "noi", [
  mc(f"{n} gắn với sự kiện nào?", ["Dời đô ra thành Đại La, đổi tên là Thăng Long", "Đánh tan quân Nam Hán trên sông Bạch Đằng", "Lãnh đạo kháng chiến chống quân Tống"], tr, w, "own", "", c, True, Q) for n, c, tr, w in
  (("Ngô Quyền", 1, 39, "Năm 938."), ("Lý Thái Tổ", 0, 40, "Năm 1010."), ("Lý Thường Kiệt", 2, 43, "Những năm 1075 – 1077."))]),
 ("Câu 4", "Điền Đ (đúng) hoặc S (sai).", "ds", [
  ds("Khoáng sản nước ta chỉ dùng để xuất khẩu.", False, 11, "Còn làm nguyên liệu, nhiên liệu cho nhiều ngành công nghiệp; chỉ một phần để xuất khẩu.", mx=Q),
  ds("Việt Nam có khí hậu nhiệt đới ẩm gió mùa, lượng mưa lớn.", True, 11, "Đúng theo SGK.", mx=Q),
  ds("Mùa cạn, mực nước sông dâng cao gây lũ lụt.", False, 12, "Đó là mùa lũ. Mùa cạn nước hạ thấp.", mx=Q),
  ds("Dân cư nước ta tập trung đông ở đồng bằng, ven biển và thưa ở vùng đồi núi.", True, 21, "Đúng theo SGK.", mx=Q)]),
 ("Câu 5", "Điền Đ (đúng) hoặc S (sai).", "ds", [
  ds("Chiếu dời đô thể hiện tầm nhìn sáng suốt của vua Lý Thái Tổ.", True, 41, "Đúng theo SGK.", mx=Q),
  ds("Nguyên phi Ỷ Lan được vua Lý Nhân Tông giao trông coi việc nước khi vua đi đánh giặc.", False, 42, "Là vua Lý Thánh Tông.", mx=Q),
  ds("Thời Lý, Phật giáo phát triển thịnh đạt, nhiều nhà sư giữ chức vụ quan trọng.", True, 42, "Đúng theo SGK, tiêu biểu là Từ Đạo Hạnh.", mx=Q),
  ds("Hoằng Tháo chỉ huy quân Mông – Nguyên trong trận Bạch Đằng năm 1288.", False, 48, "Hoằng Tháo là tướng Nam Hán, năm 938 (tr. 38).", mx=Q)]),
 ("Câu 6", "Điền mốc thời gian hoặc sự kiện lịch sử còn thiếu vào bảng.", "moc", moc([
  ("Năm 208 TCN", "Nhà nước Âu Lạc ra đời", "t", 26), ("Năm 40 – 43", "Khởi nghĩa Hai Bà Trưng", "s", 37), ("Năm 938", "Ngô Quyền chiến thắng trên sông Bạch Đằng", "t", 37), ("Năm 1226", "Triều Trần được thành lập", "s", 44), ("Năm 1288", "Trần Quốc Tuấn chiến thắng trên sông Bạch Đằng", "s", 48)],
  ["Năm 208 TCN", "Năm 938", "Năm 1010", "Năm 1258"], ["Khởi nghĩa Hai Bà Trưng", "Triều Trần được thành lập", "Trần Quốc Tuấn chiến thắng trên sông Bạch Đằng", "Triều Lý được thành lập"])),
 ("Câu 7", "", "dien", T2),
 ("Câu 8", "", "tl", [tl("Kể tóm tắt chiến thắng Bạch Đằng năm 1288 và nêu ý nghĩa của chiến thắng đó.", ["Quân Nguyên rút về nước, cánh quân thuỷ rút theo đường sông Bạch Đằng.", "Trần Quốc Tuấn chỉ huy bố trí trận địa cọc ở cửa sông; thuỷ triều lên thì khiêu chiến, giả thua để dụ giặc vào.", "Thuỷ triều rút, quân mai phục đổ ra đánh, thuyền giặc vướng cọc, Ô Mã Nhi bị bắt sống.", "Ý nghĩa: kết thúc hoàn toàn kháng chiến chống Mông – Nguyên, chứng tỏ tài năng quân sự của Trần Quốc Tuấn."], 48, mx=1.5)]),
 ("Câu 9", "", "tl", [tl("Phân bố dân cư chưa hợp lí gây ra những hậu quả gì ở nước ta?", DS2, 23, mx=1.5)])])]

# ---------------- Xuất dữ liệu game ----------------
def chang(cid, name, short, date, color, icon, blurb, secs, **kw):
    items, sections = [], []
    for nm, its in secs:
        a = len(items); items += its; sections.append([nm, a, len(items)])
    for i, it in enumerate(items):
        it["n"] = i + 1; it["id"] = f"{cid}-{i+1}"
    return dict(id=cid, name=name, short=short, date=date, color=color, icon=icon, blurb=blurb, items=items, sections=sections, **kw)
C = [chang("c1", "1. Đề cương: Địa lí", "Chặng 1", "Đúng câu 1–4, 10–12", "#3fa7f5", "compass", "Câu hỏi giống đề cương, phần Địa lí.", C1),
     chang("c2", "2. Đề cương: Lịch sử", "Chặng 2", "Đúng câu 5–9, 13", "#f5c542", "flame", "Câu hỏi giống đề cương, phần Lịch sử.", C2),
     chang("c3", "3. Đề cương: Tự luận", "Chặng 3", "Đúng câu 14–15", "#41d99b", "telescope", "Viết ra, rồi tự tích từng ý đã có.", C3),
     chang("c4", "4. Mở rộng: Địa lí", "Chặng 4", "Đề mới, bài 1, 2, 4", "#3fa7f5", "compass", "Cùng bài với đề cương, hỏi kiểu khác.", C4),
     chang("c5", "5. Mở rộng: Lịch sử", "Chặng 5", "Đề mới, bài 5, 8, 9, 10", "#f5c542", "flame", "Cùng bài với đề cương, hỏi kiểu khác.", C5),
     chang("c6", "6. Bẫy hay nhầm", "Chặng 6", "Thánh Tông hay Nhân Tông?", "#ff9147", "puzzle", "12 cặp dễ lẫn nhất. Làm kỹ chặng này!", C6)]
for i, d in enumerate(DE):
    C.append(chang(f"c{7+i}", f"7. Thi thử: {d['ten']}", f"Chặng 7 · {d['ten']}", "45 phút · 10 điểm", "#a58bff", "clock", "Làm như thi thật: nộp bài mới biết đúng sai.", [(a, x) for a, _, _, x in d["g"]], mins=45, exam=True, pdf=i + 1))
GEMS = {"tinhtao": dict(name="Tỉnh Táo", icon="compass", color="#3fa7f5", why="đọc kỹ, chọn đúng"), "canthan": dict(name="Cẩn Thận", icon="telescope", color="#41d99b", why="soi đúng sai từng chữ"),
        "kiennhan": dict(name="Kiên Nhẫn", icon="clock", color="#f5c542", why="nhớ mốc, điền đủ chỗ trống"), "benchi": dict(name="Bền Chí", icon="flame", color="#ff9147", why="viết trọn bài tự luận")}
J = lambda x: json.dumps(x, ensure_ascii=False)
(HERE / "data-sudia.js").write_text("// Sinh bởi gen.py, đừng sửa tay.\nconst BAI=" + J(BAI) + ";\nconst GEMS=" + J(GEMS) + ";\nconst CHANGS=" + J(C) + ";\n", encoding="utf-8")

# ---------------- Xuất đề in ----------------
CSS = """<style>@page{size:A4;margin:14mm 15mm 14mm 18mm}body{font:12.5pt/1.42 "Liberation Serif","Times New Roman",serif;color:#000;margin:0}
h1{font-size:15pt;text-align:center;margin:0}.s{text-align:center;margin:1mm 0 3mm}.nm{display:flex;gap:6mm;margin:0 0 3mm}.nm span{flex:1;border-bottom:1px dotted #000}.nm span:last-child{flex:0 0 38mm}
h2{font-size:13pt;margin:4mm 0 1mm}.q{margin:2.5mm 0 1mm;font-weight:bold;break-after:avoid}.i{break-inside:avoid;margin:1mm 0 1.5mm}.o{display:grid;grid-template-columns:1fr 1fr;gap:0 6mm;padding-left:7mm}.o.l{grid-template-columns:1fr}
table{border-collapse:collapse;width:100%;break-inside:avoid}td,th{border:1px solid #000;padding:1.8mm 2.5mm;vertical-align:top}.b{display:inline-block;width:6mm;height:6mm;border:1px solid #000;vertical-align:middle;margin-right:2mm}
.w{border:1px solid #000;padding:1.5mm;text-align:center;font-style:italic;margin:1mm 0 2mm}.ln{border-bottom:1px dotted #000;height:8.2mm}.d{line-height:2}.n td{border:0;padding:2mm 1mm}.n .x{border:1px solid #000}.k{break-inside:auto!important}.k tr{break-inside:avoid}.k td{font-size:11.5pt;padding:1.2mm 2mm}.pb{break-before:page}ul{margin:1mm 0;padding-left:6mm}</style>"""
L = "ABCDEFGH"
def de_html(i, d):
    h = f'<!doctype html><html lang="vi"><meta charset="utf-8"><title>Đề thi thử {i} - Lịch sử và Địa lí 5</title>{CSS}<h1>ĐỀ THI THỬ CUỐI HỌC KÌ 1 – ĐỀ SỐ {i}</h1><div class="s">Môn: Lịch sử và Địa lí – Lớp 5 &nbsp;·&nbsp; Thời gian làm bài: 45 phút</div><div class="nm">Họ và tên: <span></span> Lớp: <span></span></div><h2>I. Trắc nghiệm</h2>'
    for ten, cau, kind, its in d["g"]:
        pt = sum(x["max"] for x in its); p = f"({str(pt).rstrip('0').rstrip('.').replace('.', ',')} điểm)"
        if ten == "Câu 6": h += "<h2>II. Tự luận</h2>"
        if kind in ("mc", "ds", "noi", "moc"): h += f'<div class="q">{ten}. {cau} {p}</div>'
        if kind == "mc":
            for a, it in zip("abcd", its):
                h += f'<div class="i"><b>{a})</b> {it["q"]}<div class="o{" l" if max(map(len, it["o"])) > 36 else ""}">' + "".join(f"<div>{L[j]}. {o}</div>" for j, o in enumerate(it["o"])) + "</div></div>"
        if kind == "ds": h += "".join(f'<div class="i"><span class="b"></span>{it["raw"]}</div>' for it in its)
        if kind == "noi":
            A = [it["q"].split(" nước Cộng")[0].split(" gắn với")[0] for it in its]
            h += '<table class="n"><tr><td width="24%" align="center"><b>A</b></td><td width="16%"></td><td align="center"><b>B</b></td></tr>' + "".join(f'<tr><td class="x">{a}</td><td></td><td class="x">{b}</td></tr><tr><td style="padding:1mm"></td></tr>' for a, b in zip(A, its[0]["o"])) + "</table>"
        if kind == "moc": h += '<table><tr><th width="32%">Thời gian</th><th>Sự kiện</th></tr>' + "".join(f'<tr><td>{"&nbsp;" if it["row"][2]=="t" else it["row"][0]}</td><td>{"&nbsp;" if it["row"][2]=="s" else it["row"][1]}</td></tr>' for it in its) + "</table>"
        if kind == "dien":
            t, w, a, nd = d["dien"]
            h += f'<div class="i"><div class="q">{ten}. Chọn từ hoặc cụm từ cho sẵn để điền vào chỗ trống, hoàn thiện {nd}. (Có 1 cụm từ thừa) {p}</div><div class="w">{" ; ".join(w)}</div><div class="d">{t.replace("{}", "…………………………")}</div></div>'
        if kind == "tl": h += f'<div class="i"><div class="q">{ten}. {its[0]["q"]} {p}</div>' + '<div class="ln"></div>' * (9 if len(its[0]["pts"]) > 3 else 6) + "</div>"
    return h + "</html>"
def da_html():
    h = f'<!doctype html><html lang="vi"><meta charset="utf-8"><title>Đáp án 2 đề thi thử</title>{CSS}'
    for i, d in enumerate(DE, 1):
        h += f'<div class="{"pb" if i > 1 else ""}"><h1>ĐÁP ÁN – ĐỀ SỐ {i}</h1><div class="s">Lịch sử và Địa lí 5 · mỗi ý trắc nghiệm, điền 0,25 điểm · số trang theo SGK Kết nối tri thức, bản 2026</div><table class="k"><tr><th width="11%">Câu</th><th>Đáp án</th><th width="15%">SGK</th></tr>'
        for ten, _, kind, its in d["g"]:
            for a, it in zip("abcde", its):
                if kind == "tl": ans = "<ul>" + "".join(f"<li>{x}</li>" for x in it["pts"]) + "</ul>(" + ("mỗi ý khoảng 0,4 điểm" if len(it["pts"]) > 3 else "mỗi ý 0,5 điểm") + ")"
                elif kind == "ds": ans = f'<b>{"Đ" if it["c"] == 0 else "S"}</b> – {it["raw"]} ' + ("" if it["c"] == 0 else f'<i>({it["why"]})</i>')
                elif kind == "moc": ans = f'{it["row"][0]}: {it["row"][1]}'
                elif kind == "dien": ans = f'({"abcde".index(a)+1}) <b>{it["o"][it["c"]]}</b>' + (" <i>(b và c đổi chỗ cho nhau vẫn đúng)</i>" if i == 1 and a in "bc" else "")
                elif kind == "noi": ans = f'{it["q"].split(" nước Cộng")[0].split(" gắn với")[0]} → {it["o"][it["c"]]}'
                else: ans = f'<b>{L[it["c"]]}.</b> {it["o"][it["c"]]}'
                h += f'<tr><td>{ten[4:]}{a if len(its) > 1 else ""}</td><td>{ans}</td><td>tr. {it["tr"]}, bài {it["kt"][0][0]}</td></tr>'
        h += "</table></div>"
    return h + "</html>"
out = HERE / "in"; out.mkdir(exist_ok=True)
for i, d in enumerate(DE, 1):
    assert abs(sum(x["max"] for g in d["g"] for x in g[3]) - 10) < 1e-9, i
    (out / f"de-{i}.html").write_text(de_html(i, d), encoding="utf-8")
(out / "dap-an.html").write_text(da_html(), encoding="utf-8")
print([(c["id"], len(c["items"])) for c in C], sum(len(c["items"]) for c in C))
for c in C:
    for it in c["items"]:
        if it["k"] == "mc": assert len(set(it["o"])) == len(it["o"]) and 0 <= it["c"] < len(it["o"]), it
