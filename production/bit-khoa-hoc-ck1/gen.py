"""Sinh data-khoahoc.js (game + đề in) từ MỘT nguồn câu hỏi. Chạy: python3 -I gen.py
Trang SGK đọc trực tiếp trên bản 2026 (trang in = số ảnh trừ 2):
https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-khoa-hoc-5.4699767702
"SGV" = sách giáo viên cùng bộ: https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-khoa-hoc-5.4915593158 (trang in = số ảnh trừ 1)"""
import json, pathlib, random
HERE = pathlib.Path(__file__).parent
R = random.Random(11)
BAI = {2: "Ô nhiễm, xói mòn đất và bảo vệ môi trường đất", 7: "Vai trò của năng lượng", 8: "Sử dụng năng lượng điện", 9: "Mạch điện đơn giản, vật dẫn điện và cách điện",
       10: "Năng lượng chất đốt", 11: "Năng lượng mặt trời, gió, nước chảy", 12: "Ôn tập chủ đề Năng lượng"}
TR = {2: (9, 13), 7: (27, 29), 8: (30, 33), 9: (34, 37), 10: (38, 41), 11: (42, 45), 12: (46, 47)}
def bai(tr):
    t = int(str(tr).split(",")[0].split("–")[0])
    return next(b for b, (a, z) in TR.items() if a <= t <= z)
def base(q, tr, why, src, ref, mx, g):
    for t in str(tr).split(","): bai(t)
    return dict(q=q, tr=str(tr), kt=[[bai(tr)], str(tr)], why=why, src=src, ref=ref, max=mx, g=g)
def mc(q, o, tr, why, src="own", ref="", c=0, keep=False, mx=1, g="tinhtao", **kw):
    o = list(o)
    if not keep:
        right = o[c]; R.shuffle(o); c = o.index(right)
    return dict(base(q, tr, why, src, ref, mx, g), k="mc", o=o, c=c, **kw)
def ds(q, ok, tr, why, src="own", ref="", mx=1):
    return dict(base("Đúng hay sai? " + q, tr, why, src, ref, mx, "canthan"), k="mc", o=["Đúng", "Sai"], c=0 if ok else 1, raw=q)
def tl(q, pts, tr, why="", src="own", ref="", mx=1):
    return dict(base(q, tr, why, src, ref, mx, "benchi"), k="tl", pts=pts)
def bank(text, words, ans, tr, src="own", ref="", mx=1, note=""):
    out = []; trs = tr if isinstance(tr, list) else [tr] * len(ans)
    assert text.count("{}") == len(ans) and all(a in words for a in ans)
    for i, a in enumerate(ans):
        s = text
        for j, b in enumerate(ans):
            s = s.replace("{}", f"【 ({i+1}) ? 】" if j == i else (b if j < i else "……"), 1)
        out.append(mc(f"Chọn từ cho chỗ trống ({i+1}):\n{s}", words, trs[i], f"Câu đủ: {text.replace('{}', '«%s»') % tuple(ans)}{note}", src, ref, words.index(a), True, mx, "kiennhan"))
    return out
def noi(rows, src="own", ref="", mx=1, tail=" dùng nguồn năng lượng nào?"):
    """rows: (A, B, trang, giải thích). Cột B xáo theo thứ tự cố định."""
    B = [b for _, b, _, _ in rows]; R.shuffle(B)
    return [mc(f"“{a}”{tail}", B, tr, w, src, ref, B.index(b), True, mx, lab=a) for a, b, tr, w in rows]
def dc(n): return dict(src="dc", ref=f"Đề cương câu {n}")
_sp = "".join(f'<line x1="150" y1="105" x2="{150+80*__import__("math").cos(i*0.5236):.1f}" y2="{105+80*__import__("math").sin(i*0.5236):.1f}"/>' for i in range(12))
_pd = "".join(f'<rect x="141" y="17" width="18" height="12" fill="#8a5a2b" stroke="none" transform="rotate({i*30} 150 105)"/>' for i in range(12))
CON_NUOC = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 220" width="300" height="220"><rect width="300" height="220" fill="#eef7e8"/>'
  '<path d="M0 172 Q40 160 80 172 T160 172 T240 172 T320 172 V220 H0 Z" fill="#5fb4e8"/>'
  f'<g stroke="#5b3a1a" stroke-width="4" fill="none"><circle cx="150" cy="105" r="80"/><circle cx="150" cy="105" r="34"/>{_sp}</g>{_pd}'
  '<circle cx="150" cy="105" r="9" fill="#5b3a1a"/><path d="M150 105 L118 210 M150 105 L182 210" stroke="#3d2712" stroke-width="7"/>'
  '<path d="M18 200 H70 M60 192 L72 200 L60 208" stroke="#ffffff" stroke-width="4" fill="none"/></svg>')
KNV = " (SGK không viết nguyên văn câu này.)"

# ================= CHẶNG 1: đề cương, phần Đất =================
C1 = [("Câu 1. Nguyên nhân ô nhiễm đất", [
  mc("Nguyên nhân gây ô nhiễm đất nào dưới đây DO CON NGƯỜI gây ra?", ["Xâm nhập mặn.", "Núi lửa phun trào.", "Chất thải không xử lí.", "Nhiễm phèn."], 9, "Không xử lí chất thải trước khi xả ra môi trường là do con người. Núi lửa, xâm nhập mặn, nhiễm phèn là hiện tượng tự nhiên.", c=2, keep=True, **dc(1))]),
 ("Câu 2. Việc phòng chống xói mòn đất", [
  ds("Làm ruộng bậc thang có thể phòng chống xói mòn đất.", True, 12, "Bậc thang giữ nước và đất trên sườn dốc. SGK tr. 12 yêu cầu kể thêm biện pháp, ý này nằm ở sách giáo viên tr. 31.", **dc(2)),
  ds("Dỡ bỏ các thảm cỏ có thể phòng chống xói mòn đất.", False, 12, "Ngược lại: phải TRỒNG thảm cỏ (hình 5b).", **dc(2)),
  ds("Phá và san phẳng đất rừng có thể phòng chống xói mòn đất.", False, "11, 13", "Chặt phá rừng là nguyên nhân gây xói mòn.", **dc(2)),
  ds("Đắp đê (con trạch) ngăn nước chảy ở ruộng có thể phòng chống xói mòn đất.", True, 12, "Bờ đất chặn dòng nước cuốn đất đi." + KNV, **dc(2)),
  ds("Trồng và bảo vệ rừng có thể phòng chống xói mòn đất.", True, 12, "Trồng cây gây rừng là một trong những biện pháp hiệu quả nhất.", **dc(2))]),
 ("Câu 3. Bảo vệ môi trường đất", [
  mc("Chọn phát biểu SAI về biện pháp bảo vệ môi trường đất?", ["Tăng cường sử dụng phân bón hoá học.", "Tăng cường sử dụng phân bón hữu cơ.", "Trồng cây gây rừng.", "Xây bờ kè."], "13, 12, 9", "Dùng phân bón hoá học trong thời gian dài làm ô nhiễm đất. SGK khuyên dùng phân bón hữu cơ.", c=0, keep=True, **dc(3))]),
 ("Câu 4. Phá rừng và môi trường đất", [
  mc("Phá rừng gây ảnh hưởng gì đến môi trường đất?", ["Đất chứa nhiều rác thải sinh hoạt khó phân huỷ như rác thải nhựa,…", "Đất không có thực vật che phủ, khi gặp mưa, gió sẽ bị rửa trôi dẫn đến xói mòn đất.", "Đất nhiễm mặn do nước biển dâng cao.", "Đất nhiễm chất độc hại do thuốc trừ sâu, thuốc diệt cỏ."], "11, 13", "Mất cây che phủ thì mưa, gió cuốn đất đi.", c=1, keep=True, **dc(4))]),
 ("Câu 9. Điền từ về xói mòn đất",
  bank("Đất bị {} sẽ bị mất lớp đất trên bề mặt hoặc bị phá huỷ tầng đất ở bên dưới. Ở những vùng {}, đất rất dễ bị xói mòn. Chặt phá rừng là một trong những nguyên nhân gây xói mòn đất do {} trực tiếp gây ra. Các nguyên nhân khác gây hiện tượng xói mòn đất như mưa, gió do {} gây ra.", ["núi dốc", "xói mòn", "thiên nhiên", "con người"], ["xói mòn", "núi dốc", "con người", "thiên nhiên"], 11, "dc", "Đề cương câu 9"))]

# ================= CHẶNG 2: đề cương, phần Năng lượng =================
C2 = [("Câu 5. Năng lượng gió", [
  mc("Vật nào dưới đây hoạt động được nhờ năng lượng gió?", ["Pin mặt trời.", "Thuyền buồm.", "Quạt điện.", "Tua-bin nhà máy thuỷ điện."], "45, 43", "Gió đẩy thuyền buồm. Bẫy: quạt điện chạy bằng ĐIỆN, nó chỉ tạo ra gió (tr. 29).", c=1, keep=True, **dc(5))]),
 ("Câu 6. Đúng, sai về các nguồn năng lượng", [
  ds("Cây xanh hấp thụ năng lượng mặt trời để sinh trưởng và phát triển.", True, "42, 27", "Năng lượng mặt trời cần cho sự sống của mọi sinh vật.", **dc(6)),
  ds("Năng lượng mặt trời không có vai trò gì đối với sự sống của con người.", False, 42, "Mọi sinh vật trên Trái Đất đều cần năng lượng mặt trời.", **dc(6)),
  ds("Năng lượng nước chảy được dùng để chiếu sáng, sưởi ấm, truyền tin, làm chất đốt,…", False, 45, "Nước chảy dùng để vận chuyển hàng xuôi dòng, quay bánh xe nước, quay tua-bin máy phát điện.", **dc(6)),
  ds("Năng lượng chất đốt được dùng để đun nóng, thắp sáng, sản xuất điện,…", True, 41, "Đúng: nấu ăn, đun nước, sưởi ấm, thắp sáng, chạy máy, sản xuất điện.", **dc(6))]),
 ("Câu 7. Nhìn hình", [
  mc("Nguồn năng lượng nào cung cấp cho hoạt động trong hình?", ["Năng lượng thuỷ triều.", "Năng lượng nước chảy.", "Năng lượng gió.", "Năng lượng điện."], "27, 44", "Đây là bánh xe nước (con nước), quay nhờ nước chảy. Trong đề cương dùng ảnh hình 1g, SGK tr. 27.", c=1, keep=True, svg=CON_NUOC, **dc(7))]),
 ("Câu 8. Nối hoạt động với nguồn năng lượng", [
  mc(f"“{a}” dùng nguồn năng lượng nào?", ["Gió", "Củi", "Mặt trời", "Thức ăn"], tr, w, c=c, keep=True, **dc(8)) for a, c, tr, w in (
   ("Sưởi ấm cho Trái Đất", 2, 45, "Năng lượng mặt trời dùng để chiếu sáng, sưởi ấm."), ("Con cá bơi", 3, "28, 29", "Người và động vật lấy năng lượng từ thức ăn để vận động."),
   ("Rang ngô", 1, 41, "Củi là chất đốt, dùng để nấu thức ăn."), ("Quạt thóc", 0, "43, 45", "Gió thổi bay hạt lép, bụi (rê thóc)."))]),
 ("Câu 10. Điền từ về vai trò của năng lượng",
  bank("Con người, động vật, thực vật đều cần {} để sống và phát triển. Sử dụng năng lượng để chạy máy móc trong sản xuất nông nghiệp giúp con người nâng cao {} công việc. Ngày nay, dân số thế giới đang tăng mạnh nên chúng ta cần {} năng lượng.", ["năng lượng", "tiết kiệm", "hiệu quả"], ["năng lượng", "hiệu quả", "tiết kiệm"], [27, 39, 32], "dc", "Đề cương câu 10", note=" Ý về dân số không có nguyên văn trong SGK; phần tiết kiệm gần nhất ở tr. 32.")),
 ("Câu 11. Điền từ về năng lượng điện",
  bank("Trong cuộc sống {} được sử dụng để thắp sáng, chạy máy móc và các phương tiện giao thông. Để đảm bảo an toàn khi sử dụng điện cần tuân thủ các {} về an toàn điện. Các nguồn năng lượng như than đá, dầu mỏ, khí đốt tự nhiên dùng để sản xuất điện ngày càng cạn kiệt nên cần {} điện khi sử dụng.", ["năng lượng điện", "tiết kiệm", "quy tắc"], ["năng lượng điện", "quy tắc", "tiết kiệm"], ["46, 30", "32, 33", 32], "dc", "Đề cương câu 11"))]

# ================= CHẶNG 3: đề cương, tự luận =================
LH = ["Năng lượng nước chảy có thể sử dụng linh hoạt nhất.", "Vì năng lượng mặt trời và năng lượng gió không có ở mọi thời điểm (đêm, trời râm không có nắng; có lúc lặng gió)."]
LHW = "Đáp án theo sách giáo viên Khoa học 5, tr. 68. SGK tr. 32 chỉ viết các nguồn này không dễ khai thác hoặc không sẵn có ở mọi thời điểm. Chú ý: trả lời “mặt trời” là chưa đúng."
XM = "Hiện tượng làm mất lớp đất trên bề mặt, phá huỷ tầng đất bên dưới"
TH3 = ["Đất mất chất dinh dưỡng, khô cằn, kém màu mỡ.", "Năng suất cây trồng giảm, ảnh hưởng nguồn thức ăn của động vật và đời sống con người.", "Kéo dài thì gây sạt lở đất, làm mất đất ở và đất trồng."]
BV3 = ["Xử lí chất thải trước khi đưa ra môi trường.", "Sử dụng phân bón hữu cơ, hạn chế sử dụng đồ nhựa.", "Trồng cây gây rừng; tuyên truyền, vận động mọi người cùng bảo vệ đất."]
TK3 = ["Than đá, dầu mỏ, khí tự nhiên dùng để sản xuất điện cần rất nhiều năm để hình thành và đang dần cạn kiệt.", "Năng lượng nước chảy, mặt trời, gió không dễ khai thác hoặc không sẵn có ở mọi thời điểm.", "Tiết kiệm điện giúp bảo vệ môi trường, bền vững cho tương lai."]
TKW = "Ý khác cũng hợp lí dù SGK không viết: giảm tiền điện, đồ dùng điện bền hơn."
C3 = [("Câu 12. Nguồn điện linh hoạt nhất", [tl("Sản xuất điện từ các nguồn năng lượng mặt trời, năng lượng gió và năng lượng nước chảy thì nguồn năng lượng nào có thể sử dụng linh hoạt nhất? Vì sao?", LH, 32, LHW, **dc(12))]),
 ("Câu 13. Khái niệm xói mòn đất", [tl("Thế nào là hiện tượng xói mòn đất?", [XM + ".", "Do gió thổi hoặc nước chảy.", "Ở những vùng đất dốc, đồi núi,…"], 11, **dc(13))]),
 ("Câu 14. Tác hại và biện pháp", [tl("Em hãy nêu 3 tác hại của hiện tượng xói mòn đất và 3 biện pháp bảo vệ môi trường đất.", ["Tác hại 1: " + TH3[0], "Tác hại 2: " + TH3[1], "Tác hại 3: " + TH3[2], "Biện pháp 1: " + BV3[0], "Biện pháp 2: " + BV3[1], "Biện pháp 3: " + BV3[2]], "11, 13", "Ý “gia tăng lũ” không có trong SGK, nên dùng 3 tác hại ở trên cho chắc điểm.", **dc(14))]),
 ("Câu 15. Vì sao phải tiết kiệm điện", [tl("Nêu 3 lí do cho biết tại sao chúng ta phải tiết kiệm khi sử dụng điện?", TK3, "32, 33", TKW, **dc(15))])]

# ================= CHẶNG 4: triển khai, phần Đất =================
C4 = [("Ô nhiễm đất: do ai?", [
  mc("Nguyên nhân gây ô nhiễm đất nào dưới đây là do HIỆN TƯỢNG TỰ NHIÊN?", ["Nhiễm phèn", "Rác thải không được xử lí", "Dùng phân bón hoá học lâu dài", "Nhà máy xả nước thải ra đất"], 9, "Tự nhiên: núi lửa phun trào, xâm nhập mặn, nhiễm phèn."),
  mc("Việc nào của con người làm đất bị ô nhiễm?", ["Dùng phân bón hoá học trong thời gian dài", "Ủ rau thừa làm phân bón hữu cơ", "Phân loại rác thải sinh hoạt", "Trồng cây gây rừng"], 9, "Phân bón hoá học dùng lâu dài gây ô nhiễm đất."),
  mc("Dãy nào gồm TOÀN nguyên nhân tự nhiên gây ô nhiễm đất?", ["Núi lửa phun trào, xâm nhập mặn, nhiễm phèn", "Núi lửa phun trào, rác thải, nhiễm phèn", "Xâm nhập mặn, thuốc trừ sâu, nhiễm phèn", "Nước thải nhà máy, rác thải, thuốc trừ sâu"], 9, "Rác thải, nước thải, thuốc trừ sâu là do con người."),
  mc("Đất bị ô nhiễm gây tác hại đến những đối tượng nào?", ["Thực vật, động vật và con người", "Chỉ thực vật", "Chỉ động vật", "Chỉ con người"], "10, 13", "Đất ô nhiễm còn ảnh hưởng đến nguồn nước ngầm.")]),
 ("Phòng chống ô nhiễm đất", [
  mc("Nhà máy cần làm gì với chất thải để không làm ô nhiễm đất?", ["Xử lí trước khi đưa ra môi trường", "Chôn thẳng xuống đất", "Xả ra ruộng làm phân bón", "Đổ ra sông gần đó"], "13, 11", "Hình 3c: chất thải đi qua khu xử lí rồi mới ra môi trường."),
  mc("Khi phải dùng thuốc trừ sâu, làm thế nào để hạn chế ô nhiễm đất?", ["Đúng thuốc, đúng liều lượng, đúng thời điểm, đúng cách", "Phun thật nhiều cho chắc", "Phun mỗi ngày một lần", "Trộn nhiều loại thuốc với nhau"], 10, "Đó là “4 đúng” ở hình 3b."),
  mc("Đập ngăn mặn được xây để làm gì?", ["Ngăn nước mặn xâm nhập vào đất", "Tạo gió cho tua-bin", "Giữ rác thải lại", "Ngăn núi lửa phun trào"], 11, "Hình 3d. Ngăn sự xâm nhập mặn (sách giáo viên tr. 29)."),
  mc("Vỏ lon nước ngọt nên bỏ vào đâu để góp phần bảo vệ môi trường đất?", ["Thùng rác tái chế", "Thùng rác hữu cơ", "Bồn cây trong sân trường", "Rãnh thoát nước"], "10, 13", "Tái chế phế liệu làm giảm chất thải ra môi trường."),
  ds("Hạn chế sử dụng đồ nhựa giúp bảo vệ môi trường đất.", True, 13, "Có trong mục Em đã học."),
  ds("Phân loại rác thải sinh hoạt không liên quan gì đến bảo vệ môi trường đất.", False, "13, 11", "Phân loại rác giúp tái chế, xử lí đúng, bớt chất độc vào đất.")]),
 ("Xói mòn đất: nguyên nhân", [
  mc("Nguyên nhân gây xói mòn đất nào do CON NGƯỜI trực tiếp gây ra?", ["Chặt phá rừng", "Mưa lớn", "Gió thổi mạnh", "Độ dốc của đất"], 11, "Mưa, gió, độ dốc là do thiên nhiên."),
  mc("Vì sao đất ở vùng đồi núi dốc dễ bị xói mòn hơn vùng bằng phẳng?", ["Nước chảy nhanh, cuốn lớp đất bề mặt đi", "Vì ở đó không bao giờ có mưa", "Vì đất ở đó nhiễm phèn", "Vì ở đó có quá nhiều cây"], 11, "Nước chảy, gió thổi ở vùng đất dốc làm mất lớp đất mặt." + KNV),
  mc("Ở Việt Nam, xói mòn đất DO GIÓ thường xảy ra ở đâu?", ["Một số dải đất cát ven biển miền Trung", "Đồng bằng sông Hồng", "Vùng núi phía Bắc", "Rừng ngập mặn Cà Mau"], 12, "Có trong mục Em có biết."),
  ds("Xói mòn đất chỉ do thiên nhiên gây ra.", False, 11, "Có thể do thiên nhiên HOẶC con người."),
  ds("Đất bị xói mòn trở nên khô cằn, kém màu mỡ.", True, 11, "Vì mất chất dinh dưỡng."),
  ds("Xói mòn đất làm cây trồng tăng năng suất.", False, 11, "Ngược lại, năng suất cây trồng giảm.")]),
 ("Xói mòn đất: phòng chống", [
  mc("Việc nào KHÔNG giúp phòng chống xói mòn đất?", ["Chặt cây lấy đất trống", "Trồng thảm cỏ", "Xây bờ kè", "Trồng cây gây rừng"], 12, "Hình 5: trồng cây gây rừng, trồng thảm cỏ, xây bờ kè."),
  mc("Vì sao trồng cây gây rừng giúp chống xói mòn đất?", ["Tán lá cản nước mưa, rễ cây giữ đất", "Cây làm mưa rơi mạnh hơn", "Cây làm đất dốc hơn", "Cây hút hết chất dinh dưỡng của đất"], 12, "Tán cây giảm lực nước mưa, hạn chế đất bị tách khỏi bề mặt (sách giáo viên tr. 31)."),
  mc("Sườn đồi ven đường hay bị sạt lở. Nên chọn cách nào?", ["Trồng cỏ và xây bờ kè", "Dọn sạch cây cỏ trên sườn đồi", "Đào thêm đất ở chân đồi", "Đổ rác xuống để lấp"], 12, "Hình 5b, 5c."),
  mc("Xói mòn đất kéo dài dẫn đến hậu quả gì?", ["Sạt lở đất, làm mất đất ở và đất trồng", "Đất ngày càng màu mỡ", "Có thêm nhiều đất trồng", "Núi lửa phun trào"], 11, "Có trong khung kiến thức.")]),
 ("Điền từ",
  bank("Đất bị ô nhiễm do đưa vào đất các {} chưa được xử lí hoặc sử dụng phân bón {} trong thời gian dài. Để bảo vệ môi trường đất cần sử dụng phân bón {}, hạn chế sử dụng đồ {}, trồng cây gây rừng.", ["hữu cơ", "nhựa", "chất thải", "hoá học"], ["chất thải", "hoá học", "hữu cơ", "nhựa"], 13)),
 ("Tự luận", [
  tl("Nêu 2 nguyên nhân gây ô nhiễm đất do con người và 2 nguyên nhân do tự nhiên.", ["Con người: không xử lí chất thải trước khi xả ra môi trường.", "Con người: sử dụng phân bón hoá học trong thời gian dài.", "Tự nhiên: núi lửa phun trào.", "Tự nhiên: xâm nhập mặn (hoặc nhiễm phèn)."], 9),
  tl("Vì sao trồng cây gây rừng là một trong những biện pháp hiệu quả nhất để phòng chống xói mòn đất?", ["Tán lá nhiều tầng cản bớt sức nước mưa rơi xuống mặt đất.", "Rễ cây và lớp cây che phủ giữ đất, hạn chế đất bị cuốn trôi.", "Lá rụng phân huỷ thành chất dinh dưỡng, cây mọc tốt lại càng che phủ đất."], 12, "SGK tr. 12 đặt câu hỏi, ý trả lời dựa theo sách giáo viên tr. 31.")])]

# ================= CHẶNG 5: triển khai, phần Năng lượng =================
C5 = [("Nguồn năng lượng quanh ta", [
  mc("Nồi cơm điện hoạt động nhờ nguồn năng lượng nào?", ["Năng lượng điện", "Năng lượng gió", "Năng lượng nước chảy", "Năng lượng thức ăn"], "27, 29", "Hình 1e."),
  mc("Em đạp xe đến trường. Năng lượng giúp em đạp xe lấy từ đâu?", ["Thức ăn, đồ uống", "Xăng", "Pin", "Ổ cắm điện"], "28, 29", "Con người lấy năng lượng từ thức ăn, đồ uống để vận động."),
  mc("Con trâu lấy năng lượng để kéo cày từ đâu?", ["Cỏ và thức ăn", "Ánh trăng", "Dầu đi-ê-den", "Nước chảy"], "27, 28", "Hình 1c: trâu ăn cỏ."),
  mc("Khi thắp nến, ngọn nến cung cấp năng lượng cho việc gì?", ["Phát sáng và toả nhiệt", "Làm gió thổi", "Làm nước chảy", "Làm xe chuyển động"], 27, "Có trong khung kiến thức."),
  mc("Quạt điện đang quay. Câu nào ĐÚNG?", ["Quạt dùng năng lượng điện và tạo ra gió", "Quạt dùng năng lượng gió để chạy", "Quạt dùng năng lượng nước chảy", "Quạt tự chạy, không cần năng lượng"], 29, "Đây là bẫy của câu 5 đề cương: quạt TẠO ra gió chứ không chạy BẰNG gió."),
  ds("Thực vật không cần năng lượng để sống.", False, "27, 29", "Con người, động vật, thực vật đều cần năng lượng.")]),
 ("Mặt trời, gió, nước chảy", [
  mc("Vật nào hoạt động nhờ năng lượng NƯỚC CHẢY?", ["Tua-bin nhà máy thuỷ điện", "Thuyền buồm", "Pin mặt trời", "Quạt điện"], "45, 44", "Nước chảy làm quay tua-bin."),
  mc("Vật nào hoạt động nhờ năng lượng MẶT TRỜI?", ["Pin mặt trời", "Cối xay gió", "Bánh xe nước", "Bếp ga"], 42, "Pin mặt trời biến năng lượng mặt trời thành điện."),
  mc("Người dân phơi thóc, phơi muối nhờ nguồn năng lượng nào là chính?", ["Năng lượng mặt trời", "Năng lượng điện", "Năng lượng nước chảy", "Năng lượng chất đốt"], 42, "Hình 2a, 2b."),
  mc("Thả diều cần nguồn năng lượng nào?", ["Năng lượng gió", "Năng lượng mặt trời", "Năng lượng điện", "Năng lượng nước chảy"], "43, 45", "Hình 4d."),
  mc("Bè gỗ trôi trên sông xuôi về hạ lưu nhờ nguồn năng lượng nào?", ["Năng lượng nước chảy", "Năng lượng mặt trời", "Năng lượng chất đốt", "Năng lượng điện"], "45, 44", "Nước chảy dùng để vận chuyển hàng xuôi dòng."),
  mc("Than đá, dầu mỏ, khí đốt tự nhiên đều bắt nguồn từ đâu?", ["Năng lượng mặt trời", "Năng lượng gió", "Năng lượng nước chảy", "Năng lượng điện"], 42, "Năng lượng trong thức ăn, than đá, dầu mỏ, khí đốt tự nhiên đều bắt nguồn từ mặt trời."),
  mc("Phát biểu nào SAI?", ["Năng lượng mặt trời, gió, nước chảy luôn dễ khai thác, lúc nào cũng có sẵn", "Có thể sản xuất điện từ mặt trời, gió, nước chảy", "Năng lượng gió giúp thuyền buồm chạy", "Năng lượng nước chảy làm quay bánh xe nước"], 32, "SGK: các nguồn này không dễ khai thác hoặc không sẵn có ở mọi thời điểm."),
  ds("Ban đêm, tấm pin mặt trời vẫn tạo ra nhiều điện như ban ngày.", False, 32, "Đêm không có nắng. Vì vậy điện mặt trời kém linh hoạt hơn điện từ nước chảy (sách giáo viên tr. 68)."),
  ds("Khi thuyền buồm đi ngược chiều gió, người ta hạ buồm xuống để giảm sức cản của gió.", True, 44, "SGK tr. 44 đặt câu hỏi, đáp án theo sách giáo viên tr. 67.")]),
 ("Nối hoạt động với nguồn năng lượng", noi([
  ("Tàu hoả chạy đường dài", "Chất đốt (dầu)", "28, 41", "Chất đốt vận hành máy móc. Hình 2c."), ("Phơi quần áo ngoài sân", "Mặt trời", 45, "Mặt trời làm khô đồ vật."),
  ("Bánh xe nước đưa nước lên ruộng cao", "Nước chảy", 45, "Nước chảy làm quay bánh xe nước."), ("Bật đèn học", "Điện", 46, "Năng lượng điện để thắp sáng.")])),
 ("Điện: an toàn và tiết kiệm", [
  mc("Vì sao phải tiết kiệm điện?", ["Than đá, dầu mỏ, khí tự nhiên để sản xuất điện đang dần cạn kiệt", "Vì điện làm đất bị xói mòn", "Vì điện chỉ dùng được ban ngày", "Vì than đá hình thành rất nhanh"], 32, "Các nguồn này cần rất nhiều năm để hình thành."),
  mc("Việc nào giúp TIẾT KIỆM điện?", ["Tắt thiết bị điện khi không sử dụng", "Mở tủ lạnh thật lâu", "Bật ti vi cả ngày cho vui", "Mở cửa phòng khi bật điều hoà"], 33, "Có trong mục Em đã học."),
  mc("Việc nào KHÔNG an toàn khi dùng điện?", ["Tay ướt cắm phích điện", "Đứng xa trạm biến áp", "Đọc biển báo an toàn điện", "Nhờ người lớn sửa ổ điện hỏng"], "33, 31", "Tay ướt chạm ổ điện dễ bị điện giật (sách giáo viên tr. 55)."),
  mc("Thấy dây điện đứt rơi xuống đường, em nên làm gì?", ["Đứng xa và báo ngay cho người lớn", "Nhặt dây lên để gọn", "Lấy chân đá sang bên", "Lại gần xem dây còn điện không"], 33, "Tuyệt đối không chạm vào chỗ hở của đường dây điện."),
  ds("Thả diều gần đường dây điện là an toàn nếu trời không mưa.", False, "31, 33", "Không chơi gần đường dây dẫn điện."),
  ds("Nên hạn chế số lần mở tủ lạnh và thời gian mở tủ.", True, 33, "Hình 6.")]),
 ("Điền từ",
  bank("Năng lượng {} được dùng để chiếu sáng, sưởi ấm, làm khô đồ vật. Năng lượng {} giúp thuyền buồm chạy xuôi chiều, rê thóc. Năng lượng {} làm quay bánh xe nước. Củi, than, xăng cung cấp năng lượng {}.", ["gió", "chất đốt", "mặt trời", "nước chảy"], ["mặt trời", "gió", "nước chảy", "chất đốt"], [45, 45, 45, 41])),
 ("Tự luận", [
  tl("Nêu 3 việc em có thể làm để tiết kiệm điện ở nhà hoặc ở trường.", ["Tắt các thiết bị điện khi không sử dụng.", "Dùng loại đèn tiết kiệm điện.", "Không mở tủ lạnh quá lâu và nhiều lần (hoặc: chỉ dùng quạt, điều hoà khi cần thiết)."], 33),
  tl("Nêu 3 quy tắc an toàn khi sử dụng điện.", ["Tuân thủ các biển báo an toàn điện.", "Không chơi hoặc đến gần đường dây dẫn điện, trạm biến áp.", "Không chạm tay vào chỗ hở của đường dây điện, lỗ ở ổ cắm điện."], 33)])]

# ================= CHẶNG 6: kiến thức cùng chủ đề + bẫy =================
C6 = [("Chất đốt (bài 10)", [
  mc("Chất đốt nào do CON NGƯỜI tạo ra từ việc ủ chất thải hữu cơ?", ["Khí sinh học (bi-ô-ga)", "Than đá", "Dầu mỏ", "Khí tự nhiên"], 38, "Ủ mùn, rác, phân động vật trong bể chứa."),
  mc("Xăng, dầu hoả, dầu đi-ê-den được tách ra từ đâu?", ["Dầu mỏ", "Than đá", "Khí sinh học", "Củi"], 38, "Có trong hình 1b."),
  mc("Khi cháy, các chất đốt đều sinh ra khí gì?", ["Khí các-bô-níc", "Khí ô-xi", "Khí ni-tơ", "Hơi nước mặn"], 40, "Cùng nhiều khí và chất độc làm ô nhiễm không khí."),
  mc("Vì sao KHÔNG dùng bếp than để sưởi ấm trong phòng kín?", ["Khi cháy sinh ra khí độc, nguy hiểm cho người", "Vì than không toả nhiệt", "Vì phòng sẽ quá sáng", "Vì than cháy quá nhanh"], "41, 40", "Tr. 41 đặt câu hỏi, ý trả lời suy từ tr. 40."),
  mc("Nấu ăn bằng bếp ga xong, cần làm gì để phòng cháy, nổ?", ["Khoá van bếp", "Để lửa nhỏ cho ấm", "Đặt bình ga sát bếp", "Phủ giấy lên bếp"], 40, "Khoá van bếp sau khi nấu, bình ga cách bếp khoảng 150 cm."),
  ds("Để can xăng cạnh tủ điện là an toàn.", False, 40, "Có tia lửa điện sẽ gây cháy, nổ. Hình 3b."),
  ds("Điều chỉnh ngọn lửa bếp ga vừa phải giúp tiết kiệm chất đốt.", True, 41, "Lửa trùm ra ngoài đáy nồi là lãng phí. SGK hỏi ở câu 2, tr. 41.")]),
 ("Mạch điện (bài 9, đề cương không hỏi)", [
  mc("Mạch điện thắp sáng đơn giản gồm những gì?", ["Nguồn điện, bóng đèn, dây dẫn điện, công tắc", "Nguồn điện, bóng đèn, quạt gió", "Bóng đèn, công tắc, nước", "Pin, giấy, dây len"], 37, "Có trong mục Em đã học."),
  mc("Dãy nào gồm toàn vật DẪN điện?", ["Sắt, đồng, nhôm", "Sắt, nhựa, đồng", "Gỗ, sứ, cao su", "Đồng, thuỷ tinh, thép"], 37, "Kim loại dẫn điện. SGK kể sắt, thép, đồng, thiếc,…; nhôm có ở sách giáo viên tr. 60."),
  ds("Cao su, nhựa, sứ là vật cách điện.", True, 37, "Không cho dòng điện chạy qua."),
  ds("Khi mở công tắc (mạch hở), bóng đèn vẫn sáng.", False, 37, "Mạch hở, dòng điện không qua bóng đèn, đèn tắt.")]),
 ("Bẫy: nguyên nhân hay hậu quả, tự nhiên hay con người", [
  mc("Câu nào nói về XÓI MÒN đất, không phải ô nhiễm đất?", ["Nước chảy cuốn mất lớp đất trên bề mặt", "Đất chứa chất thải nguy hại", "Đất nhiễm mặn vì nước biển", "Thuốc trừ sâu ngấm vào đất"], "11, 9", "Xói mòn là MẤT đất. Ô nhiễm là đất có CHẤT ĐỘC HẠI."),
  mc("Mưa, gió, độ dốc là nguyên nhân gì?", ["Thiên nhiên gây xói mòn đất", "Con người gây xói mòn đất", "Con người gây ô nhiễm đất", "Tác hại của xói mòn đất"], "11, 13", "Con người thì có chặt phá rừng."),
  mc("“Làm mất đất ở và đất trồng” là gì?", ["Tác hại của xói mòn đất", "Nguyên nhân gây xói mòn đất", "Biện pháp chống xói mòn đất", "Nguyên nhân gây ô nhiễm đất"], 11, "Đọc kỹ đề hỏi nguyên nhân, tác hại hay biện pháp."),
  mc("Loại phân bón nào nên dùng để bảo vệ đất?", ["Phân bón hữu cơ", "Phân bón hoá học thật nhiều", "Phân hoá học trộn thuốc diệt cỏ", "Không loại nào, phải dùng rác thải"], 13, "Hữu cơ thì nên, hoá học lâu dài thì hại đất.")]),
 ("Bẫy: chạy BẰNG gì, TẠO RA gì", [
  mc("Tua-bin gió ngoài biển chạy BẰNG gì và TẠO RA gì?", ["Bằng gió, tạo ra điện", "Bằng điện, tạo ra gió", "Bằng nước, tạo ra gió", "Bằng nắng, tạo ra nước"], "45, 43", "Ngược với quạt điện: bằng điện, tạo ra gió."),
  mc("Máy bơm nước nối với tấm pin mặt trời dùng năng lượng có nguồn gốc từ đâu?", ["Mặt trời", "Nước chảy", "Gió", "Củi"], "43, 42", "Hình 3a: nước chảy ra là kết quả, không phải nguồn năng lượng."),
  mc("Nguồn nào sản xuất điện LINH HOẠT nhất: mặt trời, gió hay nước chảy?", ["Nước chảy", "Mặt trời", "Gió", "Cả ba như nhau"], 32, "Đáp án ở sách giáo viên tr. 68: vì mặt trời và gió không có ở mọi thời điểm."),
  mc("Trời nắng to, nên phơi hay dùng máy sấy để làm khô quần áo cho tiết kiệm?", ["Phơi nắng, dùng năng lượng mặt trời", "Máy sấy, vì nhanh hơn", "Hơ trên bếp than", "Cả ba tiết kiệm như nhau"], "45, 42", "Vừa tiết kiệm vừa giảm ô nhiễm môi trường."),
  ds("Năng lượng nước chảy dùng để làm chất đốt.", False, "45, 41", "Chất đốt là củi, than, xăng, dầu, khí,…")])]

# ================= 3 ĐỀ 30 PHÚT =================
P, Q = 0.5, 0.25
def M(*a, **k): return mc(*a, mx=P, **k)
def D(*a, **k): return ds(*a, mx=Q, **k)
def dien(text, words, ans, tr): return bank(text, words, ans, tr, mx=Q), [text, words]
def de(ten, m, d5, d6, n7, d8, d9, t10, t11):
    g = [(f"Câu {i+1}", "mc", "", [x], None) for i, x in enumerate(m)]
    g += [("Câu 5", "ds", "Đúng ghi Đ, sai ghi S vào ô trống (về môi trường đất):", d5, None), ("Câu 6", "ds", "Đúng ghi Đ, sai ghi S vào ô trống (về năng lượng):", d6, None),
          ("Câu 7", "noi", "Nối mỗi hoạt động ở cột A với nguồn năng lượng ở cột B cho phù hợp:", n7, None),
          ("Câu 8", "dien", "Chọn từ/cụm từ trong khung để điền vào chỗ trống:", d8[0], d8[1]), ("Câu 9", "dien", "Chọn từ/cụm từ trong khung để điền vào chỗ trống:", d9[0], d9[1]),
          ("Câu 10", "tl", "", [t10], None), ("Câu 11", "tl", "", [t11], None)]
    return dict(ten=ten, g=g)
DE = [
 de("Đề 1", [
   M("Nguyên nhân gây ô nhiễm đất nào dưới đây do con người gây ra?", ["Không xử lí chất thải trước khi xả ra môi trường", "Núi lửa phun trào", "Xâm nhập mặn", "Nhiễm phèn"], 9, "Ba ý còn lại là hiện tượng tự nhiên."),
   M("Phát biểu nào SAI về biện pháp phòng chống xói mòn đất?", ["Dỡ bỏ các thảm cỏ", "Trồng cây gây rừng", "Xây bờ kè", "Trồng thảm cỏ"], 12, "Thảm cỏ giữ đất, không được dỡ bỏ."),
   M("Vật nào dưới đây hoạt động được nhờ năng lượng gió?", ["Thuyền buồm", "Quạt điện", "Pin mặt trời", "Bánh xe nước"], "45, 43", "Quạt điện chạy bằng điện."),
   M("Việc làm nào giúp tiết kiệm năng lượng điện?", ["Tắt các thiết bị điện khi không sử dụng", "Mở tủ lạnh nhiều lần", "Để ti vi bật khi đi ngủ", "Bật điều hoà và mở cửa phòng"], 33, "Mục Em đã học.")],
  [D("Xói mòn đất có thể do thiên nhiên hoặc con người gây ra.", True, 11, ""), D("Chặt phá rừng giúp đất màu mỡ hơn.", False, "11, 13", "Chặt phá rừng gây xói mòn, đất mất chất dinh dưỡng."),
   D("Sử dụng phân bón hoá học trong thời gian dài gây ô nhiễm đất.", True, 9, ""), D("Đất bị ô nhiễm không ảnh hưởng đến con người.", False, "9, 13", "Ảnh hưởng tiêu cực đến sinh vật và sức khoẻ con người.")],
  [D("Con người, động vật, thực vật đều cần năng lượng để sống.", True, 27, ""), D("Năng lượng mặt trời chỉ dùng để phơi quần áo.", False, 45, "Còn chiếu sáng, sưởi ấm, làm nóng nước, sản xuất điện,…"),
   D("Năng lượng chất đốt được dùng để nấu ăn, sưởi ấm, sản xuất điện.", True, 41, ""), D("Than đá, dầu mỏ là nguồn năng lượng không bao giờ cạn kiệt.", False, 32, "Chúng đang dần cạn kiệt.")],
  noi([("Sưởi ấm cho Trái Đất", "Mặt trời", 45, ""), ("Con chim bay", "Thức ăn", "28, 29", ""), ("Đun nước bằng bếp củi", "Củi", 41, ""), ("Rê thóc (quạt thóc)", "Gió", "43, 45", "")], mx=Q),
  dien("Hiện tượng làm mất lớp đất trên {}, phá huỷ tầng đất bên dưới do gió thổi hoặc {} ở những vùng đất {}, đồi núi,… gọi là hiện tượng {}.", ["dốc", "xói mòn", "bề mặt", "nước chảy"], ["bề mặt", "nước chảy", "dốc", "xói mòn"], 11),
  dien("Các nguồn năng lượng như than đá, {}, khí tự nhiên dùng để sản xuất {}. Chúng cần rất nhiều năm để {} và đang dần cạn kiệt. Do đó, chúng ta cần sử dụng điện một cách hợp lí và {}.", ["tiết kiệm", "dầu mỏ", "hình thành", "điện"], ["dầu mỏ", "điện", "hình thành", "tiết kiệm"], 32),
  tl("Em hãy nêu 3 tác hại của hiện tượng xói mòn đất.", TH3, 11, mx=1.5),
  tl("Nêu 3 lí do vì sao chúng ta phải tiết kiệm khi sử dụng điện.", TK3, "32, 33", TKW, mx=1.5)),
 de("Đề 2", [
   M("Phá rừng ảnh hưởng thế nào đến môi trường đất?", ["Đất mất lớp cây che phủ, dễ bị mưa, gió gây xói mòn", "Đất bị nhiễm mặn do nước biển", "Đất chứa nhiều rác thải nhựa", "Đất trở nên màu mỡ hơn"], "11, 13", "Mất cây che phủ thì dễ xói mòn."),
   M("Việc làm nào bảo vệ môi trường đất?", ["Sử dụng phân bón hữu cơ", "Chôn pin cũ xuống vườn", "Phun thuốc trừ sâu mỗi ngày", "Đổ nước thải ra ruộng"], 13, "Mục Em đã học."),
   M("Nhà máy thuỷ điện sản xuất điện nhờ nguồn năng lượng nào?", ["Năng lượng nước chảy", "Năng lượng gió", "Năng lượng mặt trời", "Năng lượng chất đốt"], "45, 44", "Nước chảy làm quay tua-bin."),
   M("Việc nào dưới đây KHÔNG an toàn khi sử dụng điện?", ["Chạm tay vào lỗ ở ổ cắm điện", "Tránh xa trạm biến áp", "Tuân thủ biển báo an toàn điện", "Không chơi gần đường dây điện"], 33, "Tuyệt đối không chạm vào ổ cắm.")],
  [D("Núi lửa phun trào có thể gây ô nhiễm đất.", True, 9, ""), D("Trồng cây gây rừng làm đất dễ bị xói mòn hơn.", False, 12, "Trồng cây gây rừng chống xói mòn."),
   D("Xói mòn đất kéo dài dẫn đến sạt lở đất.", True, 11, ""), D("Chỉ mưa mới gây xói mòn đất, gió thì không.", False, "11, 12", "Gió thổi cũng gây xói mòn.")],
  [D("Năng lượng gió có thể làm quay tua-bin của máy phát điện.", True, 45, ""), D("Năng lượng nước chảy được dùng để sưởi ấm và làm chất đốt.", False, 45, "Dùng chở hàng xuôi dòng, quay bánh xe nước, quay tua-bin."),
   D("Pin mặt trời biến năng lượng mặt trời thành điện.", True, 42, ""), D("Quạt điện hoạt động nhờ năng lượng gió.", False, 29, "Quạt chạy bằng điện và tạo ra gió.")],
  noi([("Phơi muối", "Mặt trời", 42, ""), ("Bè gỗ trôi trên sông", "Nước chảy", "45, 44", ""), ("Xe máy chạy", "Xăng", "27, 38", ""), ("Thả diều", "Gió", "43, 45", "")], mx=Q),
  dien("Ô nhiễm đất có thể do {} gây ra như không xử lí {} trước khi xả ra môi trường, hoặc do các hiện tượng {} như núi lửa phun trào, xâm nhập {}, nhiễm phèn.", ["chất thải", "mặn", "con người", "tự nhiên"], ["con người", "chất thải", "tự nhiên", "mặn"], 9),
  dien("Để {} khi sử dụng điện cần tuân thủ các {} an toàn điện, không đến gần trạm {}. Để tiết kiệm điện cần {} các thiết bị khi không sử dụng.", ["biển báo", "tắt", "an toàn", "biến áp"], ["an toàn", "biển báo", "biến áp", "tắt"], 33),
  tl("Thế nào là hiện tượng xói mòn đất? Nêu 2 việc làm để phòng chống xói mòn đất.", [XM + ", do gió thổi hoặc nước chảy ở những vùng đất dốc, đồi núi.", "Việc 1: trồng cây gây rừng.", "Việc 2: trồng thảm cỏ (hoặc xây bờ kè, làm ruộng bậc thang)."], "11, 12", mx=1.5),
  tl("Trong các nguồn năng lượng mặt trời, gió, nước chảy dùng để sản xuất điện, nguồn nào có thể sử dụng linh hoạt nhất? Vì sao?", LH, 32, LHW, mx=1.5)),
 de("Đề 3", [
   M("Dãy nào gồm toàn việc làm giúp bảo vệ môi trường đất?", ["Phân loại rác, trồng cây, dùng phân bón hữu cơ", "Phân loại rác, phá rừng, dùng phân bón hữu cơ", "Trồng cây, dùng nhiều phân hoá học, phân loại rác", "Vứt pin ra vườn, trồng cây, phân loại rác"], 13, "Mỗi dãy sai có 1 việc hại đất."),
   M("Nguyên nhân gây xói mòn đất nào do con người trực tiếp gây ra?", ["Chặt phá rừng", "Mưa lớn", "Gió mạnh", "Đất dốc"], 11, "Hình 4d."),
   dict(M("Nguồn năng lượng nào làm quay bánh xe trong hình?", ["Năng lượng nước chảy", "Năng lượng thuỷ triều", "Năng lượng gió", "Năng lượng điện"], "27, 44", "Bánh xe nước quay nhờ nước chảy."), svg=CON_NUOC),
   M("Nguồn năng lượng nào dùng sản xuất điện đang dần cạn kiệt?", ["Than đá", "Gió", "Mặt trời", "Nước chảy"], 32, "Than đá, dầu mỏ, khí tự nhiên đang dần cạn kiệt.")],
  [D("Đất bị xói mòn mất chất dinh dưỡng, trở nên khô cằn.", True, 11, ""), D("Hạn chế sử dụng đồ nhựa giúp bảo vệ môi trường đất.", True, 13, ""),
   D("Tăng cường sử dụng phân bón hoá học là cách bảo vệ đất tốt nhất.", False, "9, 13", "Nên dùng phân bón hữu cơ."), D("Nhiễm phèn là nguyên nhân gây ô nhiễm đất do con người gây ra.", False, 9, "Nhiễm phèn là hiện tượng tự nhiên.")],
  [D("Năng lượng mặt trời cần cho sự sống của mọi sinh vật trên Trái Đất.", True, 42, ""), D("Năng lượng gió giúp thuyền buồm chạy xuôi chiều gió.", True, 45, ""),
   D("Con người không cần năng lượng khi đi bộ.", False, 28, "Vận động cần năng lượng lấy từ thức ăn, đồ uống."), D("Củi, than, xăng không phải là chất đốt.", False, 41, "Đó đều là chất đốt.")],
  noi([("Bơi trong bể bơi", "Thức ăn", "28, 29", ""), ("Nồi cơm điện nấu cơm", "Điện", 27, ""), ("Rang lạc trên bếp củi", "Củi", 41, ""), ("Bánh xe nước đưa nước lên cao", "Nước chảy", 45, "")], mx=Q),
  dien("Đất bị xói mòn do mưa, gió, độ {}, chặt phá {},… làm mất chất {} trong đất, ảnh hưởng đến năng suất {}.", ["rừng", "cây trồng", "dốc", "dinh dưỡng"], ["dốc", "rừng", "dinh dưỡng", "cây trồng"], 13),
  dien("Con người sử dụng năng lượng lấy từ {}, đồ uống để sống, phát triển và {}. Con người có thể tạo ra năng lượng hoặc sử dụng năng lượng lấy từ {} để chạy {}, thắp sáng phục vụ cuộc sống hằng ngày.", ["máy móc", "tự nhiên", "thức ăn", "vận động"], ["thức ăn", "vận động", "tự nhiên", "máy móc"], 28),
  tl("Em hãy nêu 3 biện pháp bảo vệ môi trường đất.", BV3, 13, mx=1.5),
  tl("Nêu 3 việc em có thể làm để sử dụng điện an toàn và tiết kiệm.", ["Tắt các thiết bị điện khi không sử dụng.", "Dùng đèn tiết kiệm điện, không mở tủ lạnh quá lâu và nhiều lần.", "Không chạm tay vào ổ cắm, chỗ hở của dây điện; không chơi gần đường dây điện, trạm biến áp."], 33, "Ý nào đúng ở phần an toàn hoặc tiết kiệm (tr. 33) đều được.", mx=1.5))]

# ================= Xuất =================
def chang(cid, name, short, date, color, icon, blurb, secs, **kw):
    items, sections = [], []
    for nm, its in secs:
        a = len(items); items += its; sections.append([nm, a, len(items)])
    for i, it in enumerate(items):
        it["n"] = i + 1; it["id"] = f"{cid}-{i+1}"
    return dict(id=cid, name=name, short=short, date=date, color=color, icon=icon, blurb=blurb, items=items, sections=sections, **kw)
C = [chang("c1", "1. Đề cương: Đất", "Chặng 1", "Đúng câu 1–4, 9", "#41d99b", "planet", "Câu hỏi giống đề cương, phần đất.", C1),
     chang("c2", "2. Đề cương: Năng lượng", "Chặng 2", "Đúng câu 5–8, 10, 11", "#f5c542", "bolt", "Câu hỏi giống đề cương, phần năng lượng.", C2),
     chang("c3", "3. Đề cương: Tự luận", "Chặng 3", "Đúng câu 12–15", "#ff9147", "book", "Viết ra, rồi tự tích từng ý đã có.", C3),
     chang("c4", "4. Triển khai: Đất", "Chặng 4", "Đề mới, bài 2", "#41d99b", "planet", "Cùng ý với đề cương, hỏi kiểu khác.", C4),
     chang("c5", "5. Triển khai: Năng lượng", "Chặng 5", "Đề mới, bài 7, 8, 11", "#f5c542", "bolt", "Cùng ý với đề cương, hỏi kiểu khác.", C5),
     chang("c6", "6. Kiến thức gần và bẫy", "Chặng 6", "Bài 9, 10 và chỗ hay nhầm", "#3fa7f5", "puzzle", "Chất đốt, mạch điện, các cặp dễ lẫn.", C6)]
for i, d in enumerate(DE):
    assert abs(sum(x["max"] for g in d["g"] for x in g[3]) - 10) < 1e-9, d["ten"]
    C.append(chang(f"c{7+i}", f"7. Thi thử: {d['ten']}", f"Chặng 7 · {d['ten']}", "30 phút · 10 điểm", "#a58bff", "clock", "Làm như thi thật: nộp bài mới biết đúng sai.", [(g[0], g[3]) for g in d["g"]],
                   mins=30, exam=True, pdf=i + 1, pr=[dict(kind=g[1], cau=g[2], dien=g[4]) for g in d["g"]]))
GEMS = {"tinhtao": dict(name="Tỉnh Táo", icon="compass", color="#3fa7f5", why="đọc kỹ, chọn đúng"), "canthan": dict(name="Cẩn Thận", icon="telescope", color="#41d99b", why="soi đúng sai từng chữ"),
        "kiennhan": dict(name="Kiên Nhẫn", icon="clock", color="#f5c542", why="điền đủ chỗ trống"), "benchi": dict(name="Bền Chí", icon="flame", color="#ff9147", why="viết trọn bài tự luận")}
J = lambda x: json.dumps(x, ensure_ascii=False)
(HERE / "data-khoahoc.js").write_text("// Sinh bởi gen.py, đừng sửa tay.\nconst BAI=" + J(BAI) + ";\nconst GEMS=" + J(GEMS) + ";\nconst CHANGS=" + J(C) + ";\n", encoding="utf-8")
print([(c["id"], len(c["items"])) for c in C], sum(len(c["items"]) for c in C))
seen = {}
for c in C:
    for it in c["items"]:
        if it["k"] == "mc": assert len(set(it["o"])) == len(it["o"]) and 0 <= it["c"] < len(it["o"]), it
        if not c.get("exam"):
            assert it["q"] not in seen, it["q"]
            seen[it["q"]] = 1
