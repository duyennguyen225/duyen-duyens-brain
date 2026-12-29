# Sinh data-d114.js cho game "Hành Trình 14 Trạm" (Up English Day 1-14). Chạy: python3 -I gen.py
# Đáp án trắc nghiệm KHÔNG gõ tay từng câu: lấy từ KEYS (chép nguyên khoá đáp án của cô), câu nào sai khoá là do KEYS.
# Mỗi câu có kt=[[Day], "điểm kiến thức"] -> khung in "Kiến thức: Day N (ngày) · ..." trong phần giải thích.
import json
KEYS = {
 # nguồn: (chuỗi đáp án, tên hiển thị)
 "D1E1": ("BCCABCBACD", "Phiếu Day 1 · bài 1"),
 "D1E2": ("BDACA", "Phiếu Day 1 · bài 2"),
 "D1E3": ("BADDC", "Phiếu Day 1 · bài 3"),
 "D2PT": ("AACBCADCACBDCCBADCABACBDA", "Practice Test Day 2"),
 "D3S2": ("DBBAACBBDD", "Phiếu Day 3 · s/es bài 2"),
 "D3S3": ("DBCBDCABCA", "Phiếu Day 3 · s/es bài 3"),
 "D3I": ("AACCAABCDADAADA", "Phiếu Day 3 · trọng âm I"),
 "D3II": ("ABDDCCDABBBCADA", "Phiếu Day 3 · trọng âm II"),
 "D4": ("ABDBCBCA", "Phiếu Day 4 · trọng âm"),
 "D4PT": ("DBCDDBDADBBDBBABBDDB", "Practice Test Day 4"),
 "D5E1": ("AACBACAABCACCBBBCACB", "Phiếu Day 5 · bài 1"),
 "D6E3": ("CDADBACADBCDBDACBCCA", "Phiếu Day 6 · bài 3"),
 "D8E1": ("BCBABCBBAACCACBBCABCBCBCB", "Phiếu Day 8 · bài 1"),
 "D9PT": ("ACDCBCBBCCBCDACBDACBBBAACBCDAD", "Phiếu Day 9 · câu"),
 "D10": ("DDDACBAABDBCDBAACABDDBCDB", "Practice Test Day 10 · phần 2 câu"),
 "D11": ("CBBACBBBBA", "Phiếu Day 11 · bài 3.1"),
 "D12E2": ("BACABACADB", "Phiếu Day 12 · bài 2"),
 "D12E6": ("BCCBCBBABCACBBACBACACB", "Phiếu Day 12 · bài 6"),
 "D13": ("DBDABACDCACBCAADDDACABBBCBDCAABADBC", "Đề Ngôi Sao Day 13 · câu"),
 "D13P1": ("CCADAABDACDCD", "Phiếu Day 13 · ôn phát âm bài 1"),
 "D13P2": ("BCDAC", "Phiếu Day 13 · ôn s/es"),
 "D13P3": ("DCDBC", "Phiếu Day 13 · ôn -ed"),
 "D13P4": ("CCADC", "Phiếu Day 13 · -ed đặc biệt"),
 "D14": ("ACADCABBABDAC", "Stop and Check Day 14 · bài 1"),
}
def base(day, tp, why, ref, **x):
    d = day if isinstance(day, list) else [day]
    return dict(max=1, kt=[d, tp], why=why, ref=ref, **x)
def K(src, n, q, opts, why, day, tp, **x):
    """Câu trắc nghiệm của cô: đáp án lấy từ KEYS[src]."""
    key, name = KEYS[src]; o = opts.split(" / ")
    return dict(k="mc", g=x.pop("g", "tinhtao"), q=q, o=o, c="ABCD".index(key[n-1]), key=[src, n], **base(day, tp, why, f"{name} {n}" if name.endswith("câu") else f"{name} câu {n}", **x))
def O(q, opts, good, why, day, tp, ref, src="own", **x):
    """Câu vault soạn: đáp án đúng = good, vị trí xoay theo thứ tự soạn (cố định, không ngẫu nhiên)."""
    o = [a for a in opts.split(" / ") if a != good]; O.i = (O.i + 1) % (len(o) + 1); o.insert(O.i, good)
    return dict(k="mc", g=x.pop("g", "tinhtao"), q=q, o=o, c=O.i, **base(day, tp, why, ref, src=src, **x))
O.i = 0
def F(q, acc, why, day, tp, ref, **x):
    return dict(k="fill", g=x.pop("g", "canthan"), q=q, accept=acc.split(" | "), **base(day, tp, why, ref, **x))
def W(orig, frame, acc, why, day, tp, ref, **x):
    x.setdefault("g", "sangtao")
    return F(f"{orig}\n→ {frame}", acc, why, day, tp, ref, hint="Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____", **x)
def S(src, n, words, rule, day):
    return K(src, n, "Từ nào có trọng âm khác 3 từ còn lại?", words, rule, day, "Trọng âm")
def P(src, n, letters, words, rule, day, tp="Phát âm"):
    return K(src, n, f"Phần «{letters}» của từ nào đọc khác 3 từ còn lại?", words, rule, day, tp)

# ============ 1. PHÁT ÂM & TRỌNG ÂM ============
am = [
 P("D1E1",10,"ou","soup / route / group / could","could đọc /ʊ/ ngắn; 3 từ còn lại /uː/",1),
 P("D1E1",3,"o","photo / hotel / badminton / homework","badminton: o đọc /ə/; 3 từ còn lại /əʊ/",1),
 P("D1E1",7,"o","buffalo / mother / notice / folk","mother: o đọc /ʌ/; 3 từ còn lại /əʊ/",1),
 P("D1E2",1,"ea","leak / health / peace / stream","health: ea đọc /e/; 3 từ còn lại /iː/",1),
 P("D1E3",1,"th","thank / than / month / youth","than: th đọc /ð/ (rung); 3 từ còn lại /θ/",1),
 P("D1E3",4,"f","leaf / knife / café / of","of đọc /v/; 3 từ còn lại /f/",1),
 P("D9PT",1,"oo","flood / book / good / cook","flood: oo đọc /ʌ/; 3 từ còn lại /ʊ/",[1,9]),
 P("D13P1",3,"ch","champagne / chaos / scheme / chemist","champagne: ch đọc /ʃ/ (gốc Pháp); 3 từ còn lại /k/",[1,13]),
 P("D13P1",10,"ou","about / shout / wounded / count","wounded: ou đọc /uː/; 3 từ còn lại /aʊ/",[1,13]),
 P("D10",1,"b","climber / debtor / plumber / robber","robber: b đọc rõ; 3 từ còn lại b câm (mb, bt)",10),
]
duoi = [
 P("D1E1",1,"s","lakes / fields / forests / deserts","fields: sau âm rung d đọc /z/; k, t (âm câm) đọc /s/",[3,1],"Đuôi s/es"),
 P("D3S2",2,"s/es","asks / breathes / breaths / hopes","breathes: sau /ð/ rung đọc /z/; sau k, θ, p đọc /s/",3,"Đuôi s/es"),
 P("D3S3",3,"es","boxes / classes / potatoes / finishes","potatoes đọc /z/; sau s, sh, x đọc /ɪz/",3,"Đuôi s/es"),
 P("D3S3",7,"s/es","carriages / whistles / assures / costumes","carriages: sau /dʒ/ đọc /ɪz/; 3 từ còn lại /z/",3,"Đuôi s/es"),
 P("D13P2",4,"s","barracks / series / means / headquarters","barracks: sau k đọc /s/; 3 từ còn lại /z/",[3,13],"Đuôi s/es"),
 P("D1E2",4,"ed","depended / divided / impressed / instructed","impressed đọc /t/; sau t, d đọc /ɪd/",[1,13],"Đuôi -ed"),
 P("D9PT",5,"ed","received / worked / obtained / played","worked: sau k đọc /t/; 3 từ còn lại /d/",[13,9],"Đuôi -ed"),
 P("D13P3",2,"ed","visited / decided / engaged / disappointed","engaged đọc /d/; sau t, d đọc /ɪd/",13,"Đuôi -ed"),
 P("D13P4",5,"ed","increased / kissed / blessed / faced","blessed (thiêng liêng) là tính từ đặc biệt đọc /ɪd/; 3 từ còn lại /t/",13,"Đuôi -ed đặc biệt"),
]
nhan = [
 S("D3I",3,"common / purpose / machine / promise","maCHINE: danh từ 2 âm tiết ngoại lệ, nhấn âm 2",3),
 S("D3I",9,"volleyball / recognize / family / engineer","engiNEER: đuôi -eer nhấn chính nó",[4,3]),
 S("D3I",14,"affordable / reliable / variety / population","popuLAtion: đuôi -ion nhấn ngay trước (âm 3); 3 từ còn lại nhấn âm 2",[4,3]),
 S("D3II",8,"employee / capital / paradise / celebrate","employEE: đuôi -ee nhấn chính nó",[4,3]),
 S("D4",1,"politics / attraction / decision / librarian","POlitics: ngoại lệ của đuôi -ics",4),
 S("D4",4,"thirteen / thirty / fifteen / fourteen","-ty nhấn âm đầu, -teen nhấn chính đuôi",4),
 S("D4",8,"disappear / imperfect / committee / important","disapPEAR nhấn âm 3; 3 từ còn lại nhấn âm 2",4),
 S("D9PT",6,"invite / return / visit / decide","VIsit: động từ 2 âm tiết ngoại lệ, nhấn âm 1",[3,9]),
 S("D10",5,"Brazil / Iraq / Norway / Japan","NORway nhấn âm 1; 3 nước còn lại nhấn âm 2",[3,10]),
 S("D13",7,"preservation / recognition / electrical / exhibition","eLECtrical nhấn âm 2; đuôi -ion ở 3 từ còn lại nhấn âm 3",[4,13]),
]
# ============ 2. THÌ HIỆN TẠI ============
R21 = "Phiếu Day 2 · bài 1 câu "; R22 = "Phiếu Day 2 · bài 2 câu "
HTD, HTTD, HTHT, HTTT = "Hiện tại đơn", "Hiện tại tiếp diễn", "Hiện tại hoàn thành", "Hiện tại hoàn thành tiếp diễn"
def fix(sai, khung, acc, why, day, tp, ref): return F(f"Câu sai: {sai}\n→ {khung}", acc, why, day, tp, ref, hint="Gõ phần sửa đúng vào chỗ ____")
ht1 = [
 fix("Are top musicians studying for many years?","____ for many years?","Do top musicians study","Sự thật chung → "+HTD,2,HTD,R21+"1"),
 fix("What’s going on? I hope you don’t touch my things!","I hope you ____ my things!","aren't touching","Việc đang diễn ra ngay lúc nói → be + V-ing",2,HTTD,R21+"2"),
 fix("Does Christine listen to the radio, or is that the TV I can hear?","____ to the radio, or is that the TV I can hear?","Is Christine listening","Đang nghe ngay lúc này",2,HTTD,R21+"4"),
 fix("Our washing machine is starting when you press this button.","Our washing machine ____ when you press this button.","starts","Máy móc hoạt động thế nào = sự thật",2,HTD,R21+"6"),
 fix("How's the match going? Does our team win?","How's the match going? ____ ?","Is our team winning","Trận đấu đang diễn ra",2,HTTD,R21+"7"),
 fix("My dad is often getting up late on Saturday mornings.","My dad ____ late on Saturday mornings.","often gets up","often = thói quen → "+HTD,2,HTD,R22+"1"),
 fix("I already buy all my Christmas presents and it’s only October!","____ all my Christmas presents and it’s only October!","I've already bought | I have already bought","already → have + V3",2,HTHT,R22+"3"),
 fix("Carlo is never eating Chinese food before.","Carlo ____ Chinese food before.","has never eaten","never … before → "+HTHT,2,HTHT,R22+"6"),
 fix("Needs Melanie any help painting her new flat?","____ any help painting her new flat?","Does Melanie need","Câu hỏi hiện tại đơn: Does + S + V",2,HTD,R22+"8"),
]
R33 = "Phiếu Day 3 · III câu "; R34 = "Phiếu Day 3 · IV câu "; DH = "Dấu hiệu hiện tại hoàn thành"
def one(q, acc, why, ref): return F(q, acc, why, 3, DH, ref, hint="Gõ 1 từ")
ht2 = [
 one("Have you ____ dreamt of winning the lottery?","ever","Have you ever …? = đã từng",R33+"1"),
 one("My dad’s lived in the same house ____ he was born.","since","since + mốc thời gian",R33+"3"),
 one("The film’s only been on ____ a couple of minutes.","for","for + khoảng thời gian",R33+"4"),
 one("Bruce has knocked three men out of the competition ____ far.","so","so far = cho đến nay",R33+"5"),
 one("It’s eleven o’clock and Todd ____ hasn’t come home. Where could he be?","still","still đứng TRƯỚC hasn’t; yet đứng cuối câu",R33+"8"),
 one("I haven’t worked out how to set the timer on the video ____ .","yet","yet cuối câu phủ định",R33+"2"),
 F("Can I sit down? I ____ (walk) round town in the heat and I feel tired.","have been walking | 've been walking | I have been walking | I've been walking","Vừa đi suốt, giờ còn mệt → have been + V-ing",3,HTTT,R34+"4"),
 F("Be careful! I ____ (spill) some water by the door.","have spilt | have spilled | 've spilt | 've spilled | I've spilt | I've spilled","Kết quả còn thấy → have + V3",3,HTHT,R34+"7"),
 F("How long ____ (it / rain)?","has it been raining","How long + have/has + S + been V-ing",3,HTTT,R34+"8"),
]
ht3 = [
 K("D6E3",1,"John is a good boy. He ____ his room before he leaves for school.","is always tidying / always tidied / always tidies / had always tidied","Thói quen tốt → "+HTD+" (always tidies)",[2,6],HTD),
 K("D6E3",3,"You ____ things! Can't you be more careful?","are always losing / had always lost / always lost / has always lost","Phàn nàn: be always V-ing",[2,6],"be always V-ing (phàn nàn)"),
 K("D6E3",4,"These flowers ____ nice. What are they?","are smelling / have smelt / smelt / smell","smell = có mùi: không dùng tiếp diễn",[2,6],"Động từ giác quan"),
 K("D6E3",5,"Mr Jones ____ New York. He'll be back on Friday.","has been in / has gone to / has been to / has gone in","Chưa về → has gone to",[2,6],"gone to / been to"),
 K("D6E3",6,"I ____ Capri. I went there on holiday last year.","have been to / have gone in / have gone to / have been in","Đã đi và về → have been to",[2,6],"gone to / been to"),
 K("D6E3",11,"Susan works in a theatre. She ____ a lot of famous actors so far.","met / is meeting / has met / had met","so far → "+HTHT,[3,6],HTHT),
]
# ============ 3. THÌ QUÁ KHỨ ============
QKD, QKTD, QKHT = "Quá khứ đơn", "Quá khứ tiếp diễn", "Quá khứ hoàn thành"
UT = "used to / would / be used to"
qk1 = [
 K("D5E1",6,"I found my wallet ____ my room.","while I tidied / when I tidy / while I was tidying","Đang dọn thì tìm thấy → while + was V-ing",5,QKTD),
 K("D5E1",10,"It was a cold winter morning. A freezing wind ____ along the streets.","blow / would blow / was blowing","Tả cảnh nền trong truyện → was V-ing",5,QKTD),
 K("D5E1",12,"I ____ the supermarket five times this week.","'ve been / 'gone to / 've been to","Đã đi và về 5 lần → have been TO",[2,5],"gone to / been to"),
 K("D5E1",15,"There's something wrong with the printer and I ____ the technician.","already called / have already called / had already called","already, liên quan hiện tại → have V3",[2,5],HTHT),
 K("D5E1",16,"As soon as Susan ____ her homework, she went to bed.","has finished / had finished / finishes","Xong trước rồi mới ngủ → had + V3",5,QKHT),
 K("D5E1",17,"____ by the time you got up?","Have they left / Did they leave / Had they left","by the time + quá khứ đơn → vế kia had + V3",5,QKHT),
 K("D5E1",18,"We ____ for three hours when Angela finally arrived.","had been waiting / have waited / have been waiting","Chờ liên tục tới một thời điểm quá khứ",5,"Quá khứ hoàn thành tiếp diễn"),
 K("D5E1",19,"Their faces were red. They ____ in the sun for hours.","has lied / has been lying / had been lying","Kéo dài trước lúc đó → had been V-ing",5,"Quá khứ hoàn thành tiếp diễn"),
 K("D5E1",20,"She went to the supermarket because she ____ of milk.","has run out / had run out / was running out","Hết sữa trước, đi chợ sau → had + V3",5,QKHT),
 K("D6E3",7,"She ____ hard all day so she was too tired to go to the party.","is working / has worked / had been working / has been working","Làm suốt trước lúc đó → had been V-ing",[5,6],"Quá khứ hoàn thành tiếp diễn"),
 K("D6E3",8,"Daniel ____ in Australia for ten years, then he moved to England.","lived / has lived / lives / has been living","Đã kết thúc (then he moved) → "+QKD,[5,6],QKD),
 K("D6E3",12,"We ____ our tickets weeks before we went on holiday.","were booking / had been booking / have booked / had booked","Xảy ra trước một việc quá khứ → had + V3",[5,6],QKHT),
]
MAIL = """New Message
I was walking down the street this morning when I (1) ____ (see) a lot of people in front of me. They (2) ____ (watch) something. When I (3) ____ (get) nearer, I saw what (4) ____ (happen). A man (5) ____ (lie) on the pavement. He (6) ____ (bleed). Two other men (7) ____ (stand) near him. One of them (8) ____ (hold) a gun. A woman (9) ____ (cry). I froze! Then suddenly, someone (10) ____ (shout) 'Cut!' The woman (11) ____ (stop) crying and the wounded man (12) ____ (stand) up. Then I (13) ____ (notice) a camera and (14) ____ (realise) that they (15) ____ (make) a film!"""
def ml(n, v, acc, why, tp, **x): return F(f"Chỗ ({n}): {v}", acc, why, 5, tp, f"Phiếu Day 5 · bài 5 chỗ ({n})", ctx=MAIL, hint="Quá khứ đơn hay quá khứ tiếp diễn?", g="benchi", **x)
qk2 = [ml(1,"see","saw","Việc xen vào → V2",QKD), ml(2,"watch","were watching","Đang diễn ra lúc đó; they → were",QKTD), ml(3,"get","got","Hành động ngắn, nối tiếp",QKD),
 ml(4,"happen","was happening","Đang xảy ra lúc đó",QKTD,nid=1), ml(5,"lie","was lying","Cảnh nền đang diễn ra",QKTD,nid=2), ml(6,"bleed","was bleeding","Cảnh nền đang diễn ra",QKTD), ml(7,"stand","were standing","Cảnh nền; two men → were",QKTD,nid=3), ml(8,"hold","was holding","Cảnh nền đang diễn ra",QKTD,nid=4), ml(9,"cry","was crying","Đang khóc lúc đó",QKTD,nid=5), ml(10,"shout","shouted","suddenly = việc xen vào",QKD), ml(11,"stop","stopped","Chuỗi việc nối tiếp",QKD,nid=6), ml(12,"stand","stood","Chuỗi việc nối tiếp; stand → stood",QKD,nid=7), ml(13,"notice","noticed","Chuỗi việc nối tiếp",QKD), ml(14,"realise","realised | realized","Chuỗi việc nối tiếp",QKD,nid=8), ml(15,"make","were making","Lúc đó họ đang làm phim",QKTD)]
R54 = "Phiếu Day 5 · bài 4 câu "
qk3 = [
 K("D5E1",7,"We ____ early every morning.","are used to waking up / are used to wake up / are used waking up","be used TO + V-ing = quen với việc",5,UT),
 K("D5E1",8,"That building over there ____ a theatre.","used to be / would be / used to being","used to + V: trạng thái quá khứ nay đã hết (would không dùng cho trạng thái)",5,UT),
 K("D5E1",9,"____ football when you were at school?","Did you used to play / Did you use to play / Did you used to playing","Có did thì use to (bỏ d)",5,UT),
 W("I told Louise everything when we were close friends. (used)","I ____ Louise everything when we were close friends.","used to tell","used to + V",5,UT,R54+"1",g="canthan"),
 W("My new bike felt strange at first, but it soon felt normal. (used)","My new bike felt strange at first, but I soon ____ it.","got used to","get used to + N = dần quen",5,UT,R54+"3",g="canthan"),
 W("It isn’t normal for her to go everywhere by bus. (going)","She isn’t ____ everywhere by bus.","used to going","be used to + V-ing",5,UT,R54+"4",g="canthan"),
 W("I didn’t like olives at all when I was younger, but I love them now. (use)","I ____ olives at all when I was younger, but I love them now.","didn't use to like","didn’t use to + V",5,UT,R54+"5",g="canthan"),
]
# ============ 4. THÌ TƯƠNG LAI ============
WG = "will hay be going to"; TLTD, TLHT = "Tương lai tiếp diễn", "Tương lai hoàn thành"
LT6 = "Bảng lý thuyết Day 6"
tl1 = [
 O("Oh, I've left the door open. I ____ and shut it.","will go / am going to go / go / am going","will go","Quyết định ngay lúc nói → will",6,WG,LT6,"mix"),
 O("I have won $1,000. I ____ a new TV.","am going to buy / will buy / buy / bought","am going to buy","Đã có kế hoạch → be going to",6,WG,LT6,"mix"),
 O("The sky is very black. It ____ .","is going to snow / will snow / snows / snowed","is going to snow","Có bằng chứng trước mắt → be going to",6,WG,LT6,"mix"),
 O("I promise I ____ you as soon as I arrive.","will call / am calling / am going to call / call","will call","Lời hứa → will",6,WG,LT6,"mix"),
 O("My dad ____ a beard, but my mum doesn’t like the idea.","will grow / is going to grow","is going to grow","Ý định đã có từ trước",6,WG,"Phiếu Day 6 · bài 1 câu 5","ai"),
 O("I have to revise tonight because we ____ an exam tomorrow.","are having / will have","are having","Lịch đã định → hiện tại tiếp diễn",6,"Hiện tại tiếp diễn chỉ tương lai","Phiếu Day 6 · bài 1 câu 6","ai"),
 O("I am sure you ____ your driving test. Don’t worry.","are passing / will pass","will pass","I am sure + dự đoán → will",6,WG,"Phiếu Day 6 · bài 1 câu 9","ai"),
 K("D6E3",2,"We ____ for Paris at 7 o'clock next Monday morning.","had left / have been leaving / have left / are leaving","Lịch đã định, có giờ → be V-ing",6,"Hiện tại tiếp diễn chỉ tương lai"),
 K("D6E3",19,"He can't leave the office until he ____ writing that report.","finished / will finish / finishes / is going to finish","until + hiện tại đơn (không dùng will)",6,"Mệnh đề thời gian"),
 K("D6E3",17,"I suppose Martha ____ by the time we get to her house.","will wake up / will have woken up / wakes up / has been waking up","by the time + hiện tại đơn → will have V3",[7,6],TLHT),
]
JP = """Jack: Are you coming to the concert on Saturday?
Peter: No, I (2) ____ (be) in London then.
Jack: Really? Why (3) ____ (you/go) there?
Peter: I (4) ____ (visit) my sister. It's her birthday at the weekend and we (5) ____ (go shopping) for a present.
Jack: (6) ____ (you/give) me a ring before you (7) ____ (leave)? There (8) ____ (be) a few things I'd like you to buy me while you are there.
Peter: Sure. No problem. I (9) ____ (call) you on Friday."""
def jp(n, v, acc, why, tp, **x): return F(f"Chỗ ({n}): {v}", acc, why, 6, tp, f"Phiếu Day 6 · bài 2 chỗ ({n})", ctx=JP, g="benchi", **x)
tl2 = [jp(2,"be","will be | 'll be | I'll be | I will be","then = một lúc trong tương lai → will + V","will (tương lai đơn)",nid=1), jp(3,"you / go","are you going","Kế hoạch của Peter → be V-ing","Hiện tại tiếp diễn chỉ tương lai"), jp(4,"visit","am visiting | 'm visiting | I'm visiting | I am visiting","Kế hoạch đã định","Hiện tại tiếp diễn chỉ tương lai"),
 jp(5,"go shopping","are going shopping | 're going shopping | we're going shopping | we are going shopping","Đã định sẵn cho cuối tuần → be V-ing","Hiện tại tiếp diễn chỉ tương lai",nid=2), jp(6,"you / give","Will you give","Nhờ vả → Will you …?",WG), jp(7,"leave","leave","before + hiện tại đơn","Mệnh đề thời gian"), jp(8,"be","are","There + be: a few things số nhiều → are","there is / there are",nid=3), jp(9,"call","will call | 'll call | I'll call | I will call","Quyết định / hứa ngay lúc nói",WG)]
TN = """A: Can you meet me in town tomorrow at one?
B: Um … no. I'll be out at one. I'll be having lunch with Peter. What about later? Two thirty or three? Or (1) ____ (you / watch) the match then?
A: Yes, I will. Are you playing tennis with Jamie in the afternoon?
B: Yes, at half past four.
A: Well, I could meet you at the tennis court at about six. Is that OK?
B: Yes, that's fine. We (2) ____ (practise) for our match on Sunday.
A: Yes, I can imagine it. He (3) ____ (try) to do all kinds of clever shots and you (4) ____ (not pay) attention! And you (5) ____ (shout) at each other!
B: No, no! You haven't seen us for ages! We (6) ____ (work) together perfectly. Like a machine!"""
def tn(n, v, acc, why, **x): return F(f"Chỗ ({n}): {v}", acc, why, 7, TLTD, f"Phiếu Day 7 · bài 1 chỗ ({n})", ctx=TN, g="benchi", **x)
R72 = "Phiếu Day 7 · bài 2 câu "
tl3 = [tn(1,"you / watch","will you be watching","Câu hỏi: will + S + be V-ing"), tn(2,"practise","will be practising | we'll be practising | 'll be practising | we will be practising","Lúc 6 giờ mai đang tập"), tn(3,"try","will be trying | 'll be trying | he'll be trying | he will be trying","Lúc đó anh ấy đang cố → will be V-ing",nid=4), tn(4,"not pay","won't be paying","Phủ định: won’t be V-ing"), tn(5,"shout","will be shouting | 'll be shouting | you'll be shouting | you will be shouting","will be + V-ing",nid=5), tn(6,"work","will be working | we'll be working | 'll be working | we will be working","will be + V-ing"),
 F("We ____ (not make) any food by the time they arrive.","won't have made","by the time → will have + V3",7,TLHT,R72+"1"),
 F("We won't have made any food by the time they ____ (arrive).","arrive","by the time + hiện tại đơn",7,"Mệnh đề thời gian",R72+"1"),
 F("We ____ (move) to Scotland by the beginning of May.","will have moved | 'll have moved | we'll have moved | we will have moved","by + mốc tương lai → will have V3",7,TLHT,R72+"2"),
 F("Don't call late tonight. I ____ (go) to bed by ten.","will have gone | 'll have gone | I'll have gone | I will have gone","Trước 10 giờ đã đi ngủ",7,TLHT,R72+"4"),
 F("By the time we perform the play on Saturday, we ____ (rehearse) it thirty times.","will have rehearsed | 'll have rehearsed | we'll have rehearsed | we will have rehearsed","by the time → will have V3",7,TLHT,R72+"6"),
]
# ============ 5. BỊ ĐỘNG ============
def bd(n, q, o, why, tp="Câu bị động", day=8): return K("D8E1", n, q, o, why, day, tp)
bd1 = [
 bd(1,"The baby was covered ____ a blanket.","by / with / for","Vật dùng để làm → with; người làm → by","by hay with",[9,8]),
 bd(14,"Poor Fran, she was kicked ____ a horse.","with / from / by","Con ngựa là kẻ gây ra hành động → by","by hay with",[9,8]),
 bd(2,"Breakfast ____ every morning in the garden.","serves / are served / is served","Hiện tại đơn bị động; breakfast số ít"),
 bd(5,"The robbers ____ last night.","caught / were caught / are caught","last night → was/were + V3"),
 bd(3,"Many people ____ in ghosts.","are believed / believe / is believed","Bẫy: người TỰ tin → câu chủ động"),
 bd(9,"The cat ____ the mice in the garden.","chases / is chased / was chased","Bẫy: con mèo đuổi chuột → chủ động"),
 bd(23,"The children ____ the baby.","were awaken / woke / were woken","Bẫy: bọn trẻ đánh thức em bé → chủ động"),
 bd(12,"Jill ____ a parking ticket yesterday.","gives / was gave / was given","Jill bị phạt (nhận vé) → was given"),
 bd(17,"The film must ____ by noon.","develop / developed / be developed","Modal + be + V3","Bị động với modal",[9,8]),
 bd(20,"The shopping centre ____ next month.","has completed / is completed / will be completed","next month → will be + V3"),
 bd(18,"A package ____ for you.","has been delivered / had delivered / was being delivered","Vừa giao, còn liên quan hiện tại → has been V3"),
 bd(10,"It ____ that people will live in space soon.","is believed / believes / had believed","It is believed that … = người ta tin rằng"),
 bd(22,"When ____ the Eiffel Tower ____ ?","has … built / is … built / was … built","Hỏi quá khứ: When was … built?"),
 bd(25,"Karen doesn't like ____ what to do.","be told / being told / telling","like + V-ing; bị bảo → being told"),
]
R82, R83, R9G = "Phiếu Day 8 · bài 2 câu ", "Phiếu Day 8 · bài 3 câu ", "Bài trên lớp Day 9 · câu "
def bw(o, f, a, why, ref, tp="Câu bị động", day=8): return W(o, f, a, why, day, tp, ref, g="canthan")
bd2 = [
 bw("They can’t make tea with cold water.","Tea ____ with cold water.","can't be made","can’t + be + V3",R83+"1","Bị động với modal",[9,8]),
 bw("The chief engineer was instructing all the workers of the plant.","All the workers of the plant ____ by the chief engineer.","were being instructed","was/were + being + V3",R83+"2"),
 bw("Somebody has taken some of my books away.","Some of my books ____ away.","have been taken","have been + V3; books số nhiều",R83+"3"),
 bw("They will hold the meeting before May Day.","The meeting ____ before May Day.","will be held","hold – held – held",R83+"4"),
 bw("They have to repair the engine of the car.","The engine of the car ____ .","has to be repaired","have to + be + V3; engine số ít → has",R83+"5","Bị động với modal",[9,8]),
 bw("People spend a lot of money on advertising every day.","A lot of money ____ on advertising every day.","is spent","money không đếm được → is",R83+"7"),
 bw("The teacher is going to tell a story.","A story ____ by the teacher.","is going to be told","be going to + be + V3",R83+"9"),
 bw("Mary is cutting the cake with a sharp knife.","The cake ____ with a sharp knife by Mary.","is being cut","is being + V3; cut – cut – cut",R83+"10"),
]
bd3 = [
 bw("You need to have your hair cut. (needs)","Your hair ____ .","needs cutting | needs to be cut","need + V-ing = need to be V3",R82+"1","need V-ing",[9,8]),
 bw("He wants someone to take some photographs. (have)","He wants to have some photographs ____ .","taken","have sth + V3: nhờ người làm",R82+"3","have/get sth done",[9,8]),
 bw("The hairdresser at the corner cuts my sister’s hair. (has)","My sister ____ the hairdresser at the corner.","has her hair cut by","have sth V3 + by sb","Phiếu Day 8 · VI câu 2","have/get sth done",[9,8]),
 F("I ____ (not / allow) to go out last night.","wasn't allowed","last night → wasn’t + V3",9,"Chọn chủ động hay bị động",R9G+"3"),
 F("The students ____ (do) the exercises when I came.","were doing","Bẫy: học sinh tự làm → chủ động, quá khứ tiếp diễn",9,"Chọn chủ động hay bị động",R9G+"2"),
 F("Clothes and food ____ (just / carry) to the flooded area.","have just been carried","just + have been V3",9,"Chọn chủ động hay bị động",R9G+"6"),
 F("Who ____ (invent) the generator?","invented","Bẫy: Who là người làm → chủ động",9,"Chọn chủ động hay bị động",R9G+"7"),
]
# ============ 6. GIỚI TỪ & CỤM ĐỘNG TỪ ============
E3 = "about from of in of in to about for of from for to in on of with for with to".split()
def g3(n, q, o, why):
    ops = o.split("/"); assert E3[n-1] in ops, n
    return dict(k="mc", g="tinhtao", q=q, o=ops, c=ops.index(E3[n-1]), key=["D12E3", n], **base(12, "Giới từ đi với tính từ, động từ", why, f"Phiếu Day 12 · bài 3 câu {n}"))
gt1 = [g3(1,"She was confused ____ the dates.","with/on/about/in","confused ABOUT = nhầm lẫn về"), g3(4,"He was successful ____ his job.","in/with/of/to","successful IN, succeed IN"),
 g3(5,"We are ashamed ____ his behavior.","at/in/to/of","ashamed OF = xấu hổ về"), g3(6,"Iraq is rich ____ oil.","on/at/to/in","rich IN = dồi dào"), g3(7,"Smoking is harmful ____ our health.","for/with/to/about","harmful TO (nhưng bad FOR)"),
 g3(9,"I have some tickets available ____ you.","for/to/of/with","available FOR"), g3(10,"Are you capable ____ doing that job?","with/of/for/to","capable OF + V-ing"), g3(11,"She has suffered ____ her heart attack.","from/to/with/about","suffer FROM"),
 g3(12,"Most children are ill-prepared ____ employment.","to/for/from/at","prepared FOR"), g3(15,"My father insisted ____ building a new house.","in/on/of/at","insist ON + V-ing"), g3(17,"The streets are crowded ____ vehicles at the rush hour.","at/in/with/of","crowded WITH"),
 g3(19,"I’m not acquainted ____ those flowers.","at/in/with/of","acquainted WITH = quen biết"), g3(20,"Your words are contrary ____ your acts.","to/in/on/of","contrary TO = trái với")]
TG = "Giới từ thời gian, nơi chốn"
gt2 = [
 K("D12E2",1,"This organization is quick ____ sending relief goods to the flooded areas.","with / at / for / about","quick AT = nhanh nhạy trong việc",12,"Giới từ đi với tính từ, động từ"),
 K("D12E2",4,"That house reminds me ____ the one where I used to live.","of / for / about / with","remind sb OF = gợi nhớ",12,"Giới từ đi với tính từ, động từ"),
 K("D12E2",7,"Clearing forests for timber has resulted ____ the loss of biodiversity.","with / at / in / for","result IN = dẫn đến",12,"Giới từ đi với tính từ, động từ"),
 K("D12E2",9,"We have to cope ____ the fact that many species are ____ danger ____ extinction.","over, at, for / at, upon, over / for, on, with / with, in, of","cope WITH · IN danger OF",12,"Giới từ đi với tính từ, động từ"),
 K("D12E6",4,"What did you do ____ Friday night?","at / on / in","Có tên ngày → ON (dù là buổi tối)",12,TG),
 K("D12E6",11,"Jake will be here ____ 7 o'clock.","by / since / to","by = muộn nhất là",12,TG),
 K("D12E6",12,"Walk ____ the bridge and then turn right.","on / above / across","across = băng qua",12,"Giới từ chuyển động"),
 K("D12E6",16,"They met six months ____ .","before / previous / ago","quá khứ đơn → ago",12,TG),
 K("D12E6",20,"I like the song ____ the end of the CD.","at / on / in","at the end OF = ở đoạn cuối",12,TG),
 K("D12E6",21,"I'll call you ____ tomorrow morning.","on / in / không cần giới từ","tomorrow/next/last/this: không dùng giới từ",12,TG),
]
def sua(q, sai, dung, why, ref, day, tp): return F(f"Giới từ sai: «{sai}»\n{q}", dung, why, day, tp, ref, hint="Gõ giới từ đúng thay cho từ sai")
G2 = "Động từ + giới từ"
gt3 = [
 sua("I'll come to your house in the holidays during a few days.","during","for","for + khoảng thời gian; during + danh từ sự kiện","Phiếu Day 12 · bài 5 câu 5",12,TG),
 sua("I need to finish this letter because I must post it until 3 o'clock.","until","by","by = trước/muộn nhất là; until = kéo dài tới","Phiếu Day 12 · bài 5 câu 8",12,TG),
 sua("I was travelling from Latvia at 10th December.","at","on","on + ngày tháng","Phiếu Day 12 · bài 5 câu 10",12,TG),
 sua("I am not sure why your brother is always rude with me.","with","to","rude TO sb","Bài trên lớp Day 13 · câu 2",[13,12],G2),
 sua("I accused him about cheating in the game.","about","of","accuse sb OF V-ing","Bài trên lớp Day 13 · câu 4",13,G2),
 sua("Could you please forgive me with being late in sending this letter to you?","with","for","forgive sb FOR V-ing","Bài trên lớp Day 13 · câu 6",13,G2),
 sua("He congratulated my sister with passing her exams.","with","on","congratulate sb ON V-ing","Bài trên lớp Day 13 · câu 8",13,G2),
 W("Did they give you a map of the area? (provide)","Did they ____ a map of the area?","provide you with","provide sb WITH sth",12,"Giới từ đi với động từ","Phiếu Day 12 · bài 1 câu 1",g="canthan"),
 W("Be careful when you leave the bus. (off)","Be careful when you ____ the bus.","get off","get off / get on: bus, train",12,"Giới từ chuyển động","Phiếu Day 12 · bài 1 câu 4",g="canthan"),
 W("I like to watch the planes leaving the ground when I’m at the airport. (off)","I like to watch the planes ____ when I’m at the airport.","taking off","take off = cất cánh; watch sth V-ing",12,"Cụm động từ","Phiếu Day 12 · bài 1 câu 8",g="canthan"),
]
def pv(cum, nghia, sai, why): return O(f"«{cum}» có nghĩa là gì?", nghia+" / "+sai, nghia, why, 13, "Cụm động từ", "Bài trên lớp Day 13 · bài 4 (trang 61)", "mix")
gt4 = [pv("turn up","arrive","refuse / become / remove","turn up = đến, xuất hiện (Day 2, 6 cũng gặp)"), pv("hold up","delay","enter / connect / arrive","be held up = bị kẹt, bị hoãn (Day 1: held up in a traffic jam)"),
 pv("turn down","refuse","arrive / enter / delay","turn down = từ chối (Day 2)"), pv("turn into","become","connect / refuse / remove","turn into = trở thành"), pv("put through","connect (nối máy)","remove / delay / become","put sb through = nối điện thoại")]
# ============ 7. TỪ VỰNG 14 BUỔI (gõ) ============
def V(day, vi, acc, note=""):
    a = acc.split(" | ")[0]
    hint = "Gợi ý: " + " ".join(w[0] + " _" * (len(w) - 1) if w.isalpha() else w for w in a.split(" ")).replace(" _", "_")
    return F(f"«{vi}» tiếng Anh là gì?", acc, note or f"{a} = {vi}", day, "Từ mới (notes)", f"Notes Day {day}", g="kiennhan", hint=hint)
tu1 = [V(1,"cố ý","on purpose","on purpose = cố ý; trái với by accident"), V(1,"đặt trước","book in advance"), V(1,"hành lý xách tay","hand luggage"),
 V(2,"tinh quái, nghịch ngợm","mischievous"), V(2,"phân biệt","distinguish","distinguish = tell apart"), V(2,"trêu chọc ai","tease"),
 V(3,"bằng chứng","proof","have proof = có bằng chứng"), V(3,"quyết tâm (tính từ)","determined"), V(3,"bảo tồn, gìn giữ","preserve"),
 V(4,"phổ biến, lan rộng","widespread"), V(4,"sự xa xỉ","luxury"), V(4,"lắp đặt","install"),
 V(5,"tham gia (cụm 2 từ)","get involved","get involved (in) = tham gia"), V(5,"nạn bắt nạt","bullying"), V(5,"nhiều loại (a …)","a variety of")]
tu2 = [V(6,"thiết yếu (tính từ)","essential"), V(6,"bị ám ảnh bởi","be obsessed with"), V(6,"buổi tập dượt","rehearsal"),
 V(7,"tuân theo nội quy","obey rules"), V(7,"chịu đựng (cụm 3 từ)","put up with"), V(7,"theo kịp (cụm 3 từ)","keep up with"),
 V(8,"hợp vệ sinh","hygienic"), V(8,"sự đặt chỗ trước","reservation"), V(8,"đưa ra quyết định (make …)","make up one's mind | make up your mind | make up my mind"),
 V(10,"thành thạo (tính từ)","adept"), V(10,"vụng về","clumsy"), V(10,"nhớ nhà","homesick")]
tu3 = [V(11,"tận dụng cái gì (take …)","take advantage of"), V(11,"nực cười, lố bịch","ridiculous"), V(11,"kiềm chế không làm gì","refrain from","refrain from + V-ing"),
 V(12,"có trách nhiệm về việc gì (be …)","be responsible for","responsible FOR việc; TO người"), V(12,"nhận thức về (be …)","be aware of"),
 V(13,"tiến hóa, phát triển","evolve"), V(13,"được bày bán","go on sale"), V(13,"gắn liền với (be …)","be associated with"),
 V(14,"khoe khoang về","boast about","boast ABOUT; Day 4 cũng gặp"), V(14,"hỏng (máy móc)","out of order"), V(14,"đang đình công","on strike"), V(14,"tiến bộ (make …)","make progress")]
# ============ 8. NÂNG CAO: VIẾT LẠI CÂU ============
def r(day, tp, ref, o, f, a, why): return W(o, f, a, why, day, tp, ref)
P2, P4, P9, P10, P11 = "Practice Test Day 2 · câu ", "Phiếu Day 4 · ", "Phiếu Day 9 · câu ", "Practice Test Day 10 · câu ", "Phiếu Day 11 · 4.1 câu "
nc1 = [
 r(3,HTTT,"Phiếu Day 3 · V câu 1","It started raining four hours ago and it hasn’t stopped yet. (been)","It ____ four hours.","has been raining for","Kéo dài tới giờ → has been V-ing for"),
 r(3,"since / for","Phiếu Day 3 · V câu 3","They moved to Stockport in 2003. (lived)","They ____ 2003.","have lived in Stockport since","since + mốc"),
 r([2,3],"never … before","Phiếu Day 3 · V câu 2","This is the first time I’ve ever driven a van. (never)","I ____ a van before.","have never driven | 've never driven","first time ↔ never … before"),
 r([5,4],HTHT,"Phiếu Day 5 · bài 3 câu 7","It’s months since I saw Celine. (for)","I ____ months.","haven't seen Celine for","It’s … since ↔ haven’t V3 for"),
 r([5,4],"The last time …","Phiếu Day 5 · bài 3 câu 9","I haven't spoken to him for a week. (last)","The last time I ____ a week ago.","spoke to him was","The last time + quá khứ đơn + was"),
 r([5,4],"How long is it since …","Phiếu Day 5 · bài 3 câu 8","When did she come home? (since)","How long is it ____ home?","since she came","How long is it since + quá khứ đơn"),
 r([5,2],"the first time + hoàn thành","Phiếu Day 5 · bài 3 câu 6","He’s never played cricket before. (ever)","It's the first time he ____ cricket.","has ever played | 's ever played | has played","It’s the first time + have/has (ever) V3"),
 r(5,"would = thói quen cũ","Phiếu Day 5 · bài 3 câu 1","People walked more fifty years ago than they do now. (would)","Fifty years ago, people ____ than they do now.","would walk more","would + V: thói quen lặp lại trong quá khứ"),
 r(10,"last … when",P10+"49","I haven't met my aunt since I was 10 years old. (last)","I ____ when I was 10 years old.","last met my aunt","last + V2 … when"),
]
nc2 = [
 r(2,"If I were you",P2+"37","I advise you to be more truthful in future.","If I were you, I ____ more truthful.","would be | 'd be | I would be | I'd be","Lời khuyên: If I were you, I would + V"),
 r(2,"unless",P2+"43","If he doesn't practise writing every day, he can't improve his writing skill. (unless)","Unless ____ writing every day, he can't improve his writing skill.","he practises | he practices","unless = if … not → động từ khẳng định"),
 r([2,9],"unless","Phiếu Day 9 · câu 39","We can only get into the house if we have a key.","Unless ____ , we cannot get into the house.","we have a key","unless + khẳng định"),
 r([9,14],"Câu điều kiện loại 2","Phiếu Day 9 · câu 42","I’m very busy. I can’t go with you. (if)","If I were free, I ____ with you.","would go | 'd go | I would go | I'd go","Trái hiện tại: If + V2, would + V"),
 r(2,"too … to",P2+"38","The car was so expensive that my dad didn’t buy it.","The car was too ____ .","expensive for my dad to buy","too + adj + for sb + to V (bỏ it)"),
 r(2,"enough to",P2+"45","The water is quite cold. I can’t drink it. (enough)","The water isn't ____ .","warm enough for me to drink","adj + enough + for sb + to V"),
 r(2,"so / such … that",P2+"40","That restaurant is so dirty that no one wants to eat there.","It is ____ that no one wants to eat there.","such a dirty restaurant","such + a + adj + N ↔ so + adj"),
 r(4,"the more … the more",P4+"viết lại câu 39","As I get older, I want to travel less.","The older I get, ____ want to travel.","the less I","the + so sánh hơn, the + so sánh hơn"),
 r(4,"It’s time + quá khứ",P4+"viết lại câu 40","You ought to go to school now.","It’s time you ____ .","went to school","It’s time + S + V2"),
 r(4,"although / in spite of",P4+"viết lại câu 38","In spite of his intelligence, he doesn’t do well at school.","Although ____ , he doesn’t do well at school.","he is intelligent | he's intelligent","in spite of + N ↔ although + mệnh đề"),
]
nc3 = [
 r([10,13],"apologise for",P10+"46","I'm sorry I was rude to you yesterday. (apologise)","I ____ to you yesterday.","apologise for being rude | apologize for being rude | apologise for having been rude","apologise FOR + V-ing"),
 r(10,"prefer A to B",P10+"47","Susan enjoys pizza more than she enjoys burgers. (to)","Susan ____ burgers.","prefers pizza to","prefer A TO B"),
 r([10,13],"so sánh nhất ↔ No other",P10+"48","Ann is the best reporter of all. (other)","No other reporter ____ Ann.","is as good as","No other … as … as = nhất"),
 r([13,10],"so sánh nhất ↔ No … as","Đề Ngôi Sao Day 13 · câu 36","Mount Everest is the highest mountain in the world. (as)","No mountain in the world ____ Mount Everest.","is as high as","No … as … as"),
 r([4,13],"take / spend time","Đề Ngôi Sao Day 13 · câu 41","It took me 4 hours to read the first chapter of the book.","I spent ____ the first chapter of the book.","4 hours reading | four hours reading","spend time V-ing ↔ it takes … to V"),
 r(13,"be busy V-ing","Đề Ngôi Sao Day 13 · câu 44","Revising for exams takes up all my time at the moment.","I am busy ____ at the moment.","revising for exams","be busy + V-ing"),
 r(13,"don’t have to","Đề Ngôi Sao Day 13 · câu 37","It isn’t necessary to bring drinks as they are included in the package. (have)","You ____ drinks as they are included in the package.","don't have to bring","don’t have to = không cần"),
 r(11,"Câu tường thuật",P11+"1","Maria said 'Do you want to go swimming this afternoon?' (we)","Maria asked if ____ this afternoon.","we wanted to go swimming","asked if + lùi thì, không đảo ngữ"),
 r(9,"Would you mind","Phiếu Day 9 · câu 38","Please don’t touch the things on display.","Would you mind ____ the things on display?","not touching","mind + (not) V-ing"),
 r([11,2],"so / such … that",P11+"5","The book was so good that I recommended it to all my friends. (such)","It was ____ I recommended it to all my friends.","such a good book that","such a + adj + N + that"),
]
# ============ 9. TỔNG HỢP (có giờ) ============
def E(src, n, q, o, why, day, tp): return K(src, n, "Phần nào SAI cần sửa?\n" + q, o, why, day, tp)
th1 = [
 E("D13",8,"The nearer Tet comes, the more exciting the children feel.","The nearer / comes / the more / exciting","→ excited (người có cảm xúc: -ed)",[4,13],"the more …, tính từ -ed/-ing"),
 E("D13",9,"My parents let me to go out without saying anything.","let / me / to go / saying","→ go: let sb + V nguyên",13,"let sb V"),
 E("D13",10,"The girl who living next to me is getting married next year.","who living / to / getting / next","→ who lives",13,"Mệnh đề quan hệ"),
 E("D9PT",8,"In the past, Vietnamese women hadn’t to stay at home doing housework.","In the past / hadn’t / stay at / doing","→ had to (hoặc didn’t have to)",9,"have to ở quá khứ"),
 E("D9PT",9,"When the children were at the zoo, the lions roar loudly in their cage.","children / at / roar / loudly","→ roared / were roaring: cùng quá khứ",[5,9],"Quá khứ đơn, quá khứ tiếp diễn"),
 E("D9PT",10,"Parents often prevent their children to play computer games.","Parents / prevent / to play / games","→ from playing: prevent sb FROM V-ing",[12,9],"prevent sb from"),
 E("D2PT",9,"The asleep children lay peacefully in their comfortable bed.","asleep children / lay / in their / bed","→ sleeping children: asleep không đứng trước danh từ",2,"Vị trí tính từ"),
]
th2 = [
 K("D13",11,"After ____ for 3 hours, we managed ____ up with our team.","walk, to catch / walk, catch / walking, to catch / walking, catch","after + V-ing; manage TO V",13,"V-ing hay to V"),
 K("D13",15,"It’s time to say goodbye, but I’m ____ meeting you all again soon.","looking forward to / getting on with / catching up with / putting up with","look forward to + V-ing",[13,7],"Cụm động từ"),
 K("D13",17,"This is the girl ____ father owns the biggest shop in the area.","who / which / her / whose","whose + danh từ = của ai đó",[11,13],"Mệnh đề quan hệ"),
 K("D11",1,"Tell them to stop and take a rest. They ____ long enough.","have worked / had worked / have been working / had been working","Làm liên tục tới giờ → have been V-ing",[3,11],HTTT),
 K("D11",7,"He acts as if he ____ English perfectly.","know / knew / have known / had known","as if + V2: không có thật",11,"as if"),
 K("D11",3,"Three days ____ long enough for a good holiday.","aren't / isn't / don't / doesn't","Khoảng thời gian = 1 khối → số ít",[11,14],"Hoà hợp chủ ngữ, động từ"),
 K("D10",10,"The soup ____ weird. I think you ____ sugar instead of salt.","is tasting, use / is tasting, have / tastes, have / tastes, used","taste không tiếp diễn; việc bỏ đường đã xong → V2",[2,10],"Động từ giác quan"),
 K("D10",15,"I love ____ beer.","tasty dark German / tasty German dark / German tasty dark / German dark tasty","Ý kiến → màu → xuất xứ (OSASCOM)",10,"Trật tự tính từ"),
 K("D10",17,"I'd prefer ____ rather than ____ the evening inside watching TV.","to go out, to spend / going out, spending / to go out, spend / go out, spend","prefer to V rather than V",[2,10],"prefer / would rather"),
 K("D10",20,"I saw someone ____ a stone at the window and run away.","is throwing / threw / to throw / throw","see sb V: thấy trọn hành động",10,"Động từ tri giác"),
 K("D4PT",18,"You ____ collect me from the bus stop. I can take a taxi home.","don't have / mustn't / couldn't / needn't","needn’t + V = không cần",4,"needn’t / mustn’t"),
 K("D2PT",11,"Let’s do this crossword, ____ ?","do we / shall we / don’t we / won’t we","Let’s … , shall we?",2,"Câu hỏi đuôi"),
]
th3 = [
 K("D13",23,"Từ GẦN nghĩa nhất với «didn’t work»:\nThe new camera didn’t work, so she took it back to the shop.","was out of date / was out of order / didn’t break down / went missing","out of order = hỏng",[14,13],"Đồng nghĩa"),
 K("D9PT",23,"Từ GẦN nghĩa nhất với «packed»:\nAt weekends, the city is always packed with people.","crowded / dirty / noisy / polluted","packed with = crowded with",[12,9],"Đồng nghĩa"),
 K("D13",24,"Từ TRÁI nghĩa với «lengthy»:\nWatching the movie was fun, but it was too lengthy.","ordinary / short / silly / funny","lengthy = dài dòng",13,"Trái nghĩa"),
 K("D2PT",24,"Cụm TRÁI nghĩa với «ran into»:\nI ran into my old friend in the night market.","called loudly / met very quickly / saw by chance / arranged to meet","run into = tình cờ gặp",2,"Trái nghĩa"),
]
SCH = """Some people believe that schools will soon become unnecessary. They say that (26) ____ the Internet and other new technologies, (27) ____ no need for school buildings, formal class, or teachers any more. This may be true one day, but this is hard to (28) ____ a world without schools. In fact, we need to look at how we can use new technology to (29) ____ school better, not to eliminate them. We should invent a new kind of school that can better prepare students (30) ____ their future career."""
JOB = """DREAM JOB
Since 1969, Mark Harris has worked for a well-known toy manufacturer designing cars. When he started, he was the only man in the department, but now he is in charge of a team of 35 designers.
Mark first got interested in cars during his teens. His dad was a football coach and one day he took a car magazine away from one of his players during a practice session. He brought it home and gave it to Mark. From that moment on, cars became the love of Mark’s life. He went on to study car design at university and then worked for a car company designing actual cars, before being persuaded by a friend to join the toy company and set up their design department.
Of all the cars he has designed, his favorite is the Silver Sunrise. It may not have achieved such high sales as some other cars, but it is important to Mark because it was the first time he was allowed to make a model that looked like a real car. ‘Before that, the wheels on all the cars stuck out so they would go straight,’ explained Mark. ‘The Silver Sunrise was the first one where the wheels were under the body. It meant it didn’t work so well on a race but it looked amazing.’
Now in his 60s, Mark is approaching retirement. He finds it hard to imagine what that will be like. ‘I have expensive hobbies, so it might be difficult to continue with them when I am no longer earning! Plus, I like coming in to work. Ideally I’d like to retire part time and work part time.’"""
def cz(n, o, why, tp, day=13, **x): return K("D13", n, f"Chỗ ({n})", o, why, day, tp, ctx=SCH, g="benchi", **x)
def rd(n, q, o, why, **x): return K("D13", n, q, o, why, 13, "Đọc hiểu", ctx=JOB, g="benchi", **x)
th4 = [cz(26,"despite / because of / although / because","because of + danh từ (the Internet)","because / because of"), cz(27,"there are / they are / it is / there is","there is no need","there is / there are",[2,13]), cz(28,"know / realize / imagine / consider","hard to imagine = khó hình dung","Từ vựng",nid=1), cz(29,"make / create / form / do","make sth + adj","make sth + tính từ"), cz(30,"for / with / about / to","prepare sb FOR sth","Giới từ đi với động từ",[12,13]),
 rd(31,"In this text, the writer is ____ .","giving information about how to become a toy designer / describing the career of one successful toy designer / persuading people to consider a career as a toy designer / saying what qualities are needed in a good toy designer","Cả bài kể sự nghiệp của Mark"),
 rd(32,"Mark first became interested in cars ____ .","after reading about them / while he was at university / when his father began to talk about them / by talking to someone from his football team","Đoạn 2: bố mang tạp chí xe về cho Mark"),
 rd(33,"Why does Mark like the Silver Sunrise so much?","It is his top-selling design. / It is very easy to play with. / It is the first toy car he ever designed. / It is more realistic than his earlier designs.","Đoạn 3: lần đầu được làm mẫu giống xe thật"),
 rd(34,"What does Mark say about retiring?","He has no plans to retire in the near future. / He would prefer not to give up work completely. / He is looking forward to taking up some new hobbies. / He has saved enough money to allow him to follow his interests.","Cuối bài: nghỉ một phần, làm một phần"),
 rd(35,"What would Mark say about his job?","It wasn’t easy taking over such a big department as a young man, but I’ll miss everyone when I leave. / I’m proud of all the models I’ve designed. My only regret is that I never worked with real cars! / My degree and previous work experience have been very helpful to me in my job. It’s great to see how the design department has grown over the years. / As soon as I saw the advertisement for this job I knew it was for me. Luckily the company agreed.","Mark học thiết kế xe, từng làm ở hãng xe; phòng thiết kế nay có 35 người",nid=2)]
# ============ 10. VỀ ĐÍCH ============
def sc(n, q, o, why, day, tp): return K("D14", n, q, o, why, day, tp)
vd1 = [
 P("D1E3",3,"s","secret / season / serious / sugar","sugar: s đọc /ʃ/",1),
 K("D2PT",19,"“Why don’t we stop ____ (get) something to eat on the way home?”\n“OK, but we should really stop ____ (spend) money on junk food.”","to get, spending / getting, spending / to get, to spend / getting, to spend","stop TO V = dừng để làm; stop V-ing = thôi hẳn",2,"stop to V / stop V-ing"),
 S("D3II",5,"curious / cinema / introduce / scientist","introDUCE nhấn âm 3; 3 từ còn lại âm 1",3),
 K("D4PT",19,"____ bacon and eggs every morning when I was 7.","I am used to eat / I used to eating / I am used to eating / I used to eat","used to + V: thói quen đã hết",[5,4],UT),
 K("D5E1",13,"Lisa is my best friend. I ____ her for ten years!","know / knew / have known","for ten years tới giờ → have known",[2,5],HTHT),
 K("D6E3",14,"It was clever of him ____ the crossword in five minutes.","do / doing / did / to do","It + be + adj + of sb + TO V",6,"It is + adj + to V"),
 F("Will you ____ (start) your course by the time I see you again?","have started","by the time → will have V3",7,TLHT,"Phiếu Day 7 · bài 2 câu 3"),
 bd(19,"Sorry, cameras ____ in the theatre.","not allowed / are not allowed / don't allow","are not + V3"),
 K("D9PT",17,"Jack ____ by the policeman because he passed the speed limit.","stops / stopped / has stopped / was stopped","by the policeman → bị động quá khứ",[8,9],"Câu bị động"),
 K("D10",14,"The Internet has brought ____ great changes.","up / about / out / back","bring about = gây ra, đem lại",10,"Cụm động từ"),
 K("D11",10,"That's the man ____ daughter works at the TV studio.","whose / that / who / whom","whose + danh từ",11,"Mệnh đề quan hệ"),
 g3(16,"We are proud ____ our people’s heroic tradition.","at/in/on/of","proud OF"),
 K("D13",14,"The children ____ TV while their mum was preparing the dinner.","were watching / watched / have watched / watch","2 việc song song → cùng was/were V-ing",[5,13],QKTD),
]
vd2 = [
 sc(1,"John ____ about being the fastest runner in the school.","boasted / insisted / exclaimed / demanded","boast about = khoe",[14,4],"Từ mới (notes)"),
 sc(2,"If only I ____ travel around Europe, but I don't have the money.","would / will / could / should","If only + V2/could: ước trái hiện tại",14,"If only"),
 sc(3,"It was such a surprise ____ Penny at the wedding.","to see / see / saw / be seeing","a surprise TO V",14,"V-ing hay to V"),
 sc(4,"Rebecca ____ that the concert started at 8 o'clock.","spoke / asked / told / said","said that; told phải có người nghe",[13,14],"say / tell"),
 sc(5,"Three miles ____ a long distance to travel on foot.","has / were / is / are","Khoảng cách = 1 khối → is",[11,14],"Hoà hợp chủ ngữ, động từ"),
 sc(6,"She is by far ____ student in the class.","the smartest / smarter / more smart / smart","by far + so sánh nhất",14,"by far + so sánh nhất"),
 sc(7,"Maggie knows how to dance ____ waltz.","a / the / an / –","the waltz: tên điệu nhảy, nhạc cụ → the",14,"Mạo từ"),
 sc(8,"____ we get up on time, we could catch the early train to Glasgow.","What if / Providing / Otherwise / Unless","providing = miễn là",14,"Từ nối điều kiện"),
 sc(9,"Ann said she would go shopping the ____ day.","following / past / after / before","tomorrow → the following day",[11,14],"Câu tường thuật"),
 sc(10,"If I have time, I ____ my grandparents tomorrow.","would visit / will visit / visit / am visiting","Loại 1: If + hiện tại, will + V",[4,14],"Câu điều kiện loại 1"),
 sc(11,"The Odyssey was written ____ Homer.","as / with / from / by","Người làm → by",[8,14],"by hay with"),
 sc(12,"He said that he ____ for me for half an hour.","had been waiting / is waiting / waits / will be waiting","Tường thuật lùi thì: have been → had been",[11,5,14],"Câu tường thuật"),
 sc(13,"The dentist advised me to brush my teeth twice ____ day.","an / the / a / one","twice A day = mỗi ngày 2 lần",14,"Mạo từ"),
]
S2, S3, S4 = "Stop and Check Day 14 · bài 2 câu ", "Stop and Check Day 14 · bài 3 câu ", "Stop and Check Day 14 · bài 4 câu "
CU, GT = "Cụm động từ", "Giới từ cố định"
def w1(q, a, why, tp, ref, day=14): return F(q, a, why, day, tp, ref, hint="Gõ 1 từ")
vd3 = [
 w1("They have organised a babysitter to look ____ their child while they are out.","after","look after = trông nom",CU,S2+"1"),
 w1("Pull yourself ____ and stop acting like a 5-year-old!","together","pull yourself together = bình tĩnh lại",CU,S2+"2"),
 w1("Suzanne puts ____ £100 from her wages each month to save for a holiday.","away","put away = để dành",CU,S2+"3"),
 w1("Jane's grandmother passed ____ in March last year.","away","pass away = qua đời",CU,S2+"4"),
 w1("I'd like to make a cake but we've run ____ of flour.","out","run out of = hết",CU,S2+"5",[5,14]),
 w1("I'll let you ____ this time, but if I catch you speeding again, you'll be in trouble.","off","let sb off = bỏ qua, tha",CU,S2+"6"),
 w1("Carla spends a large amount of her wages ____ rent.","on","spend money ON",GT,S3+"1",[8,14]),
 w1("My grandmother made these woollen gloves ____ hand.","by","by hand = bằng tay",GT,S3+"2"),
 w1("The elevator was ____ of order, so they were forced to take the stairs.","out","out of order = hỏng",GT,S3+"3",[13,14]),
 w1("She was ____ a loss for words when her brother announced his engagement.","at","at a loss for words = không nói nên lời",GT,S3+"4"),
 w1("Students are being warned ____ walking alone at night.","about","warn sb about = cảnh báo về (khoá của cô: about)",GT,S3+"5"),
 w1("The factory workers are ____ strike due to poor working conditions.","on","on strike = đình công",GT,S3+"6"),
 r([13,10,14],"apologise for",S4+"1","“I'm sorry I broke the plate,” he said. (apologised)","He ____ the plate.","apologised for breaking | apologised for having broken | apologized for breaking | apologized for having broken","apologise FOR + V-ing"),
 r([2,14],"If I were you",S4+"2","I advise you to wear a suit to the interview. (would)","If I ____ a suit to the interview.","were you, I would wear | were you, I'd wear","If I were you, I would + V"),
 r([8,14],"Câu bị động",S4+"3","They gave us some very beautiful furniture. (given)","The furniture ____ very beautiful.","we were given was | that was given to us was | which was given to us was | that we were given was | given to us was","furniture không đếm được → was"),
 r(14,"Câu điều kiện loại 3",S4+"4","They got lost because they didn't ask for directions. (not)","They ____ if they had asked for directions.","would not have got lost | would not have gotten lost","Trái quá khứ: would have V3 + had V3"),
 r(14,"a small amount of",S4+"5","A little oil is in the bottle. (amount)","A ____ in the bottle.","small amount of oil is","amount of + không đếm được → is"),
 r(14,"complain to sb about",S4+"6","The couple told the manager they were dissatisfied with their room. (complained)","The couple ____ their room.","complained to the manager about","complain TO sb ABOUT sth"),
]
def ch(i, name, short, date, color, icon, blurb, parts, **x):
    return dict(id=i, name=name, short=short, date=date, color=color, icon=icon, blurb=blurb, parts=[dict(name=a, items=b) for a, b in parts], **x)
C = [
 ch("c1","1. Trạm Âm Thanh","Chặng 1","Day 1, 3, 4, 13 · buổi 3","#3fa7f5","bolt","Phát âm, đuôi s/es và -ed, trọng âm.",[("Nguyên âm, phụ âm",am),("Đuôi s/es và -ed",duoi),("Trọng âm",nhan)]),
 ch("c2","2. Trạm Hiện Tại","Chặng 2","Day 2, 3, 6 · buổi 1","#41d99b","compass","Hiện tại đơn, tiếp diễn, hoàn thành; gone to / been to.",[("Sửa câu sai",ht1),("Dấu hiệu, chia động từ",ht2),("Chọn đáp án",ht3)]),
 ch("c3","3. Trạm Quá Khứ","Chặng 3","Day 5, 6 · buổi 1","#f5c542","clock","4 thì quá khứ và used to / be used to.",[("Chọn thì",qk1),("Bức thư đóng phim",qk2),("used to",qk3)]),
 ch("c4","4. Trạm Tương Lai","Chặng 4","Day 6, 7 · buổi 2","#a58bff","telescope","will, be going to, tương lai tiếp diễn, tương lai hoàn thành.",[("will hay be going to",tl1),("Hội thoại Jack và Peter",tl2),("Tiếp diễn, hoàn thành",tl3)]),
 ch("c5","5. Trạm Bị Động","Chặng 5","Day 8, 9 · buổi 2","#ff9147","shield","Bị động các thì, bẫy chủ động, need V-ing, have sth done.",[("Chọn đáp án",bd1),("Đổi sang bị động",bd2),("Cấu trúc đặc biệt",bd3)]),
 ch("c6","6. Trạm Giới Từ","Chặng 6","Day 12, 13 · buổi 3","#ff5a5f","puzzle","Giới từ đi với tính từ, động từ; thời gian; cụm động từ.",[("Tính từ, động từ + giới từ",gt1),("Chọn đáp án",gt2),("Sửa giới từ, viết lại",gt3),("Cụm động từ",gt4)]),
 ch("c7","7. Trạm Từ Vựng","Chặng 7","Notes Day 1–14 · buổi 5","#3fa7f5","book","Tự gõ từ mới của 14 buổi, mỗi buổi 2–4 từ.",[("Day 1–5",tu1),("Day 6–10",tu2),("Day 11–14",tu3)]),
 ch("c8","8. Nâng cao","Chặng 8 · Nâng cao","Day 2–13 · buổi 4","#a58bff","flame","Viết lại câu: 29 mẫu cô đã cho trong 14 buổi.",[("Thì và mốc thời gian",nc1),("Điều kiện, too, enough, such",nc2),("Các mẫu hay gặp",nc3)]),
 ch("c9","9. Tổng hợp","Chặng 9 · Tổng hợp","Đề Day 2, 4, 9, 10, 11, 13 · buổi 6","#f5c542","belt","Đề trộn như đề thi: tìm lỗi, ngữ pháp, đồng nghĩa, đọc hiểu. Có đồng hồ.",[("Tìm lỗi sai",th1),("Ngữ pháp",th2),("Đồng nghĩa, trái nghĩa",th3),("Đọc hiểu",th4)],mins=30),
 ch("c10","10. Về đích","Chặng 10 · Về đích","Day 1–14 · buổi 7","#41d99b","bolt","Mỗi buổi 1 câu, rồi làm lại Stop and Check Day 14. Có đồng hồ, không tra vở.",[("Mỗi buổi 1 câu (Day 1–13)",vd1),("Stop and Check 1",vd2),("Stop and Check 2–4",vd3)],mins=35),
]
DAYS = {1:"20/6",2:"4/7",3:"11/7",4:"18/7",5:"25/7",6:"1/8",7:"8/8",8:"15/8",9:"22/8",10:"12/9",11:"19/9",12:"26/9",13:"3/10",14:"10/10"}
G = dict(tinhtao=dict(name="Tỉnh Táo",icon="compass",color="#3fa7f5",why="đọc kỹ, chọn đúng"),canthan=dict(name="Cẩn Thận",icon="telescope",color="#41d99b",why="gõ đúng từng chữ"),kiennhan=dict(name="Kiên Nhẫn",icon="clock",color="#f5c542",why="nhớ từ, không bỏ sót"),sangtao=dict(name="Sáng Tạo",icon="puzzle",color="#a58bff",why="viết lại câu linh hoạt"),benchi=dict(name="Bền Chí",icon="flame",color="#ff9147",why="đọc trọn bài dài"))
if __name__ == "__main__":
    js = "// Sinh bởi gen.py, đừng sửa tay.\nconst DAYS=" + json.dumps(DAYS) + ";\nconst GEMS=" + json.dumps(G, ensure_ascii=False) + ";\nconst CHANGS=" + json.dumps(C, ensure_ascii=False) + ";\nCHANGS.forEach(ch=>{ch.items=[];ch.sections=[];ch.parts.forEach(p=>{const a=ch.items.length;p.items.forEach(it=>ch.items.push(it));ch.sections.push([p.name,a,ch.items.length]);});let o=0;ch.items.forEach((it,i)=>{it.n=i+1;it.id=ch.id+'-'+(it.nid?'x'+it.nid:++o);});});\n"
    open("data-d114.js", "w", encoding="utf-8").write(js)
    import collections
    tot = 0; days = collections.Counter()
    for c in C:
        its = [i for p in c["parts"] for i in p["items"]]; tot += len(its); pos = collections.Counter("ABCD"[i["c"]] for i in its if i["k"] == "mc")
        for i in its: days[i["kt"][0][0]] += 1
        print(c["id"], len(its), dict(sorted(pos.items())), [len(p["items"]) for p in c["parts"]])
    print("tổng", tot, "| theo Day:", dict(sorted(days.items())))
