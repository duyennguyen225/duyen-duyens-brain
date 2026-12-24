# Sinh data-en5.js. Nguồn: phiếu + đáp án cô (Day 22 thi thử, Day 23 phiếu ôn tập, notes Day 22/23). python3 -I gen.py
import json
def mc(q,opts,c,why,ref,**x): return {**dict(k="mc",g="tinhtao",max=1,q=q,o=opts,c=c,why=why,ref=ref),**x}
def fl(q,acc,why,ref,**x): return {**dict(k="fill",g="canthan",max=1,q=q,accept=acc if isinstance(acc,list) else [acc],why=why,ref=ref),**x}
def rw(orig,frame,acc,why,ref): return fl(f"{orig}\n→ {frame}",acc,why,ref,hint="Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____")
R22="Thi thử Day 22 · Writing câu "
day22=[
 rw("Kim Anh keeps forgetting her keys.","Kim Anh is ____ her keys.","always forgetting","be always + V-ing: phàn nàn thói quen",R22+"1"),
 rw("I don’t think it’s good to exercise immediately after a meal.","If I were you, I ____ immediately after a meal.",["wouldn't exercise","would not exercise"],"Lời khuyên: If I were you, I would(n’t) + V",R22+"2"),
 rw("When did you start training as an athlete?","How long ____ as an athlete?",["have you trained","have you been training"],"Hỏi khoảng thời gian → hiện tại hoàn thành",R22+"3"),
 rw("The oil spill has seriously affected the environment. (effect)","The oil spill has ____ the environment.","had a serious effect on","have a ... effect ON",R22+"4"),
 rw("Stop interrupting me all the time!","I wish you ____ me all the time.",["would stop interrupting","wouldn't interrupt","would not interrupt"],"Bực mình, muốn người khác đổi: wish + would",R22+"5"),
 rw("I don’t learn English as well as my brother does.","My brother learns English ____ I do.","better than","so sánh hơn của well là better",R22+"6"),
 rw("Have you ever played a computer game before?","Is this the first time you ____ a computer game?","have played","This is the first time + hiện tại hoàn thành",R22+"7"),
 rw("We were so annoyed by the mosquitoes that we decided to buy a repellent.","The mosquitoes were ____ that we decided to buy a repellent.","so annoying","-ed tả cảm xúc người, -ing tả vật gây cảm xúc",R22+"8"),
 rw("That hotel is so dirty that no one wants to stay there.","It is ____ hotel that no one wants to stay there.","such a dirty","so + adj ↔ such + a + adj + N",R22+"9"),
 rw("I hate it when my parents make me study hard. (force)","I hate it when my parents ____ hard.","force me to study","force sb TO V (make sb V)",R22+"10"),
]
R23="Phiếu ôn Day 23 · mục "
day23=[
 rw("You can borrow my bike if you bring it back by 5 p.m. (providing)","You can borrow my bike ____ it back by 5 p.m.",["providing you bring","providing that you bring"],"providing (that) = với điều kiện là",R23+"2, câu 4"),
 rw("I’m sorry I didn’t go to Lan’s party.","I wish I ____ to Lan’s party.","had gone","Tiếc việc đã qua: wish + had + V3",R23+"3, câu 4"),
 rw("My bag is heavier than yours. (as)","Your bag is not ____ mine.",["as heavy as","so heavy as"],"not as/so + adj + as",R23+"4, câu 3"),
 rw("When it gets hotter, people use more electricity.","The hotter it gets, ____ people use.","the more electricity","The + so sánh hơn..., the + so sánh hơn...",R23+"4, câu 4"),
 rw("The box was too heavy for me to lift. (strong)","I wasn’t ____ the box.","strong enough to lift","adj + enough + to V",R23+"5, câu 3"),
 rw("The coffee was so hot that I couldn’t drink it. (too)","The coffee was ____.",["too hot to drink","too hot for me to drink"],"too + adj + to V, không lặp 'it'",R23+"5, câu 4"),
 rw("It isn’t necessary for you to bring food. (needn’t)","You ____ food.",["needn't bring","need not bring"],"needn’t + V nguyên mẫu",R23+"9, câu 4"),
 rw("Although he was ill, he went to school. (despite)","____, he went to school.",["despite being ill","despite the fact that he was ill","despite his illness","despite the fact he was ill"],"despite + V-ing / N / the fact that",R23+"11, câu 4"),
 rw("He is not the boss, but he behaves like one.","He behaves as if he ____ the boss.",["were","was"],"as if + quá khứ: không có thật",R23+"13, câu 4"),
 rw("Someone cleans the classroom every day.","The classroom ____ every day.","is cleaned","bị động hiện tại đơn",R23+"14, câu 1"),
 rw("They built this bridge in 2010.","This bridge ____ in 2010.","was built","bị động quá khứ đơn",R23+"14, câu 2"),
 rw("A hairdresser cuts my hair once a month.","I ____ once a month.",["have my hair cut","get my hair cut"],"have + vật + V3 (nhờ người khác làm)",R23+"14, câu 3"),
 rw("A mechanic is repairing our car at the moment.","We ____ at the moment.",["are having our car repaired","are getting our car repaired"],"truyền khiến ở hiện tại tiếp diễn",R23+"14, câu 4"),
 rw("They are building a new school in my village.","A new school ____ in my village.","is being built","is being + V3",R23+"14, câu 5"),
 rw("Someone has stolen my wallet.","My wallet ____.","has been stolen","has been + V3",R23+"14, câu 6"),
 rw("They will hold the meeting next Monday.","The meeting ____ next Monday.","will be held","will be + V3",R23+"14, câu 7"),
 rw("They had finished the work before we arrived.","The work ____ before we arrived.","had been finished","had been + V3",R23+"14, câu 8"),
 rw("I asked the mechanic to check my bike. (had)","I had ____.",["my bike checked","my bike checked by the mechanic","the mechanic check my bike"],"have sth V3 / have sb V",R23+"14, câu 9"),
 rw("She will ask her brother to fix the computer. (get)","She will get ____.",["her brother to fix the computer","the computer fixed","the computer fixed by her brother"],"get sb TO V / get sth V3",R23+"14, câu 10"),
 rw("My brother likes coffee. My sister likes tea. (whereas)","My brother likes coffee, ____.","whereas my sister likes tea","whereas: nối 2 ý trái ngược",R23+"15, câu 4"),
 rw("Hanoi is the capital of Vietnam. It has many old streets. (which)","Hanoi, ____, has many old streets.","which is the capital of Vietnam","mệnh đề không xác định: dấu phẩy + which",R23+"16, câu 4"),
]
# ---- từ vựng
UNITS={1:"ambassador=đại sứ|electronic=(thuộc) điện tử|innovation=sự đổi mới, sáng kiến|canvas=vải bạt để vẽ|generator=máy phát điện|germ=vi trùng, mầm bệnh|exhibition=cuộc triển lãm|obviously=rõ ràng, hiển nhiên|weird=kỳ lạ, khác thường|ignore=phớt lờ, lờ đi|curious=tò mò|interrupt=ngắt lời|announcement=lời thông báo",
2:"veterinarian=bác sĩ thú y|undergraduate=(thuộc) bậc đại học|specialize=chuyên về (+ in)|instructor=người hướng dẫn, huấn luyện viên|sculptor=nhà điêu khắc|inspiration=nguồn cảm hứng|convey=truyền tải, diễn đạt|gather around=tụ tập xung quanh|echo=vang vọng|disappointed=thất vọng|imitate=bắt chước|fascinating=hấp dẫn, lôi cuốn|rhythm=nhịp điệu",
3:"magma=mác-ma|continental plate=mảng lục địa|crater=miệng núi lửa|friction=sự ma sát|demolish=phá dỡ công trình|resistant=có khả năng chống chịu|funnel=cái phễu|hail=mưa đá|debris=mảnh vỡ, đống đổ nát|shattered=vỡ tan tành",
4:"acrobatics=môn nhào lộn|tragedy=bi kịch|puppeteer=nghệ nhân múa rối|mime=kịch câm|elaborate=công phu, cầu kỳ|characteristic=đặc điểm, nét đặc trưng|triplets=anh chị em sinh ba|attic=gác mái|disorganized=lộn xộn, bừa bộn|alibi=bằng chứng ngoại phạm|bandit=tên cướp"}
def units():
    parts=[]
    for u,s in UNITS.items():
        w=[p.split("=") for p in s.split("|")]; items=[]
        for i,(en,vi) in enumerate(w):
            d=[w[(i+k)%len(w)][0] for k in (3,5,7)]; c=(i*3+u)%4; o=d[:c]+[en]+d[c:]
            items.append(mc(f"Từ nào có nghĩa: “{vi}”?",o,c,f"{en} = {vi}",f"Phiếu Day 23 · Unit {u}",src="mix",g="kiennhan"))
        parts.append((f"Unit {u}",items))
    return parts
NOTES="backchat=sự cãi lại, hỗn hào|scold=mắng (ai)|react calmly=phản ứng bình tĩnh|feed on=sống nhờ, ăn (loại thức ăn chính)|clumsy=vụng về, lóng ngóng|starve to death=chết đói|become extinct=bị tuyệt chủng|an endangered species=loài có nguy cơ tuyệt chủng|breed=sinh sản|cub=con non (gấu, hổ, sư tử)|a national treasure=quốc bảo|deteriorate=trở nên xấu đi|give off=toả ra (mùi, khói, nhiệt)|give in=nhượng bộ, chịu thua|insist on=nhất quyết đòi|otherwise=nếu không thì|deliver a speech=đọc bài phát biểu|unsteadily=chao đảo, không vững|in a whisper=thì thầm|faint=ngất xỉu|hesitation=sự do dự|to everyone's relief=khiến mọi người nhẹ nhõm|the focal point=tâm điểm|blurry=mờ, nhoè|authorised personnel=nhân viên có thẩm quyền"
def notes():
    out=[]
    for p in NOTES.split("|"):
        en,vi=p.split("="); acc=[en]
        for a in ("a ","an ","the "):
            if en.startswith(a): acc.append(en[len(a):])
        if en=="cub": acc.append("a cub")
        if en=="authorised personnel": acc.append("authorized personnel")
        out.append(fl(f"Gõ tiếng Anh: “{vi}”",acc,f"{en} = {vi}. Chép 2 dòng vào vở notes rồi đặt câu.","Notes Day 22",g="kiennhan",hint=f"Bắt đầu bằng chữ “{en[0]}”, {len(en.split())} từ"))
    return out
# ---- ngữ pháp Day 23
def tn(q,acc,why,sec,n): return fl(q,acc,why,f"{R23}{sec}, câu {n}",hint="Chia động từ / điền từ vào ____")
tenses=[tn("This time next week, we ____ (fly) to Da Nang.",["will be flying"],"this time next week → tương lai tiếp diễn",1,1),
 tn("The film ____ (start) at 7.30 tonight, so don't be late.","starts","lịch chiếu → hiện tại đơn",1,2),
 tn("By the time we arrived at the station, the train ____ (already / leave).","had already left","xảy ra trước một việc quá khứ → had + V3",1,3),
 tn("My brother ____ (play) computer games for three hours. He should stop now.",["has been playing"],"for three hours, vẫn đang chơi",1,4),
 tn("Look! The children ____ (play) football in the rain.","are playing","Look! → hiện tại tiếp diễn",1,5),
 tn("My sister usually ____ (walk) to school, but today she is going by bus.","walks","usually → hiện tại đơn",1,6),
 tn("We ____ (visit) Ha Long Bay two years ago.","visited","ago → quá khứ đơn",1,7),
 tn("While I ____ (do) my homework, the phone rang.","was doing","đang làm thì có việc xen vào",1,8),
 tn("Look at those dark clouds! It ____ (rain).",["is going to rain","is going to be raining"],"dự đoán có căn cứ → be going to",1,9),
 tn("I ____ (never / see) such a beautiful sunset before.","have never seen","before → hiện tại hoàn thành",1,10)]
cond=[tn("If I ____ (be) you, I would take an umbrella.",["were"],"If I were you",2,1),tn("If she had studied harder, she ____ (pass) the exam.","would have passed","câu điều kiện loại 3",2,2),
 tn("I wish I ____ (can) speak French.","could","ước ở hiện tại → quá khứ",3,1),tn("If only we ____ (not / miss) the bus yesterday!",["hadn't missed","had not missed"],"ước về quá khứ → had + V3",3,2),
 tn("She wishes she ____ (have) a bigger bedroom.","had","ước ở hiện tại",3,3),tn("She is not old enough ____ (drive) a car.","to drive","enough + to V",5,1),
 tn("Neither my mum nor my dad ____ (like) spicy food.","likes","chia theo chủ ngữ gần nhất",8,1),tn("Either the teacher or the students ____ (have) the key.","have","chia theo chủ ngữ gần nhất",8,2),
 tn("Both Lan and Mai ____ (be) in the school team.","are","Both A and B → số nhiều",8,3),tn("Neither the students nor the teacher ____ (know) the answer.","knows","chia theo the teacher",8,4),
 tn("She looks as if she ____ (see) a ghost.","had seen","as if + had V3",13,2),tn("They acted as though nothing ____ (happen).","had happened","as though + had V3",13,3)]
def M(q,o,c,why,sec,n): return mc(q,o,c,why,f"{R23}{sec}, câu {n}")
words=[M("____ you hurry, you will miss the bus.",["If","Unless","Providing","As long as"],1,"Unless = If ... not",2,3),
 M("This is ____ interesting book I have ever read.",["more","the most","most","the more"],1,"so sánh nhất",4,1),
 M("There are ____ students in my class this year than last year.",["much","more","most","many"],1,"có than → more",4,2),
 M("We don't have ____ chairs for everyone.",["too","enough","very","so"],1,"enough + danh từ",5,2),
 M("She bought a ____ dress.",["beautiful long red silk","long beautiful silk red","silk red long beautiful","red long beautiful silk"],0,"OSASCOMP",6,1),
 M("He lives in a ____ house.",["big old white","white old big","old big white","big white old"],0,"cỡ → tuổi → màu",6,2),
 M("My father is ill. He's in ____ hospital.",["a","an","the","Ø (không mạo từ)"],3,"nằm viện = mục đích chính → không mạo từ",7,1),
 M("Mum went to ____ hospital to visit Grandpa.",["a","an","the","Ø (không mạo từ)"],2,"đến thăm → the",7,2),
 M("The children go to ____ church every Sunday.",["a","an","the","Ø (không mạo từ)"],3,"đi lễ → không mạo từ",7,3),
 M("The workers are repairing the roof of ____ church.",["a","an","the","Ø (không mạo từ)"],2,"nói về toà nhà → the",7,4),
 M("You ____ shout. I can hear you clearly.",["mustn't","needn't","can't","couldn't"],1,"needn't = không cần",9,1),
 M("You ____ use your phone during the test. It's against the rules.",["needn't","don't have to","mustn't","must"],2,"mustn't = cấm",9,2),
 M("Students ____ wear uniforms on Mondays. It's a school rule.",["must","needn't","mightn't","mustn't"],0,"bắt buộc",9,3),
 M("____ the rain, they went to the park.",["Although","Despite","Even though","However"],1,"Despite + N",11,1),
 M("____ she was tired, she finished her homework.",["In spite of","Despite","Even though","Whatever"],2,"Even though + S + V",11,2),
 M("____ hard he tried, he couldn't open the door.",["However","Whatever","Although","No matter"],0,"However + adj/adv + S + V",11,3),
 M("She got up early ____ miss the bus.",["so as not to","in order to","so that","not to"],0,"so as not to + V",12,1),
 M("We whispered ____ we wouldn't wake the baby.",["so as","in order to","so that","to"],2,"so that + mệnh đề",12,2),
 M("He saves money ____ he can buy a new bike.",["in order to","so that","so as to","with a view to"],1,"so that + mệnh đề",12,3),
 M("He talks ____ he knew everything.",["as though","how","the way","like as"],0,"as though + quá khứ",13,1),
 M("It was raining heavily. ____, we stayed at home.",["However","Therefore","Although","Because"],1,"kết quả",15,1),
 M("She is very clever. ____, she is very kind.",["In addition","However","As a result","Although"],0,"thêm ý",15,2),
 M("The match was cancelled ____ the storm.",["because","because of","so","although"],1,"because of + N",15,3),
 M("The woman ____ lives next door is a doctor.",["which","who","whose","where"],1,"người → who",16,1),
 M("This is the house ____ I was born.",["which","that","where","when"],2,"nơi chốn → where",16,2),
 M("Do you know the boy ____ bike was stolen?",["who","whom","whose","which"],2,"sở hữu → whose",16,3)]
# ---- Day 4: làm lại thi thử Day 22
def T(q,o,c,why,n,**x): return mc(q,o,c,why,f"Thi thử Day 22 · Part B.I câu {n}",**x)
use=[T("I disapprove ____ the way you spoke to your sister yesterday.",["of","about","on","with"],0,"disapprove of",1),
 T("Since I ____ back from holiday, I have been very busy.",["come","came","have come","had come"],1,"since + quá khứ đơn",2),
 T("If she had been more careful, she ____ her handbag.",["won't lose","doesn't lose","wouldn't have lost","wouldn't lose"],2,"điều kiện loại 3",3),
 T("Closest in meaning: Mary hasn't GOT OVER the death of her husband.",["caused","feared","explained","recovered from"],3,"get over = recover from",4),
 T("Opposite: Mary is always TURNING UP late. I can't stand waiting for her any longer.",["finishing work","disappearing","getting up","arriving"],1,"turn up = xuất hiện; đáp án cô: B",5),
 T("You can't get a job ____ you have experience.",["in case","when","unless","if"],2,"unless = if not",6),
 T("David objected ____ overtime for 5 days on end.",["to working","working","work","to work"],0,"object to + V-ing",7),
 T("____ she was ill, she got out of bed to cook dinner.",["Meanwhile","However","Despite","Although"],3,"Although + S + V",8),
 T("____ problems you have, ____ you feel.",["The fewer … the happier","The less … the more happy","Fewer and fewer … happier and happier","Fewer … happier"],0,"The + so sánh hơn...",9),
 T("Margaret is wearing a ____ dress today.",["red long party new","party long new red","long new red party","long party new red"],2,"cỡ → tuổi → màu → mục đích",10)]
def V(q,a,why,part,n): return fl(q,a,why,f"Thi thử Day 22 · {part} câu {n}",hint="Điền vào ____")
forms=[V("Becky refused ____ (give) him another loan.","to give","refuse + to V","B.II",1),
 V("Don't touch that cat, or it ____ (scratch) you.","will scratch","mệnh lệnh + or + will","B.II",2),
 V("Anna ____ (catch) a cold three times this year.","has caught","this year, chưa hết → HTHT","B.II",3),
 V("What ____ (you / do) if you were in my situation?",["would you do"],"điều kiện loại 2","B.II",4),
 V("The teacher saw some students ____ (sing) when she entered the classroom.","singing","see sb V-ing: thấy đang làm","B.II",5),
 V("You shouldn't let your little son walk ____ the street by himself.","across","walk across = đi băng qua","B.III",1),
 V("My parents live ____ 24 King Street.","at","at + số nhà","B.III",2),
 V("____ a very cold day, I just want to stay at home.","on","on + ngày cụ thể","B.III",3),
 V("Tim blames his lack of confidence ____ how his parents brought him up.","on","blame sth on","B.III",4),
 V("I'm still writing my essay, but I will be done ____ about 10 minutes.","in","in + khoảng thời gian","B.III",5)]
OLY="""Game over – life after the Olympics
For athletes, the Olympic Games is often considered the most important event of their career. It is the chance to compete with the best sportsmen and women from around the world. But what happens to athletes when they are too old to ___(1) part at this level? At this point many athletes are still young: often between 25 and 35 years old. This can be a difficult time. Only a ___(2) number of them are as famous as Usain Bolt and can earn a lot of money as a celebrity. Others are lucky enough to start a career connected with their sport, for instance as coaches. But for most athletes, when they ___(3) from being a professional sportsperson, their whole ___(4) of life changes. They often start studying again and go to university. In fact, nowadays many athletes study for a ___(5) while they are training."""
TRAVEL="""The travel choices of young adults
The topic of travel at the stage when teenagers become old enough to drive, go to university or start a job has received little public or government attention. Yet it is essential to encourage young adults to make sensible choices, given that traffic is becoming worse and worse. In Britain, a lot of young people start using family cars or running their own car as soon as they can. In their early teens, many have depended on the car and know the disadvantages of bus and rail travel from personal experience. By contrast, teenagers are given a positive view of driving through TV advertising, and know nothing about the problems of car use. Traditional attitudes to transport do often change once young adults move to new places and meet new people, such as at university. Research suggests that cycling is seen as a childish activity, although a general cycling culture in Oxford and Cambridge encourages students there to use bikes. Some British universities have banned students from bringing cars on site and instead provide buses. Not everyone wants to own a car. Many cannot afford to buy one, while a growing number are against cars altogether, saying what they produce is bad for the environment. Travel habits are hard to break, so young adults need to be shown which transport choices will be sustainable over the next twenty years."""
def Rd(ctx,q,o,c,why,ref): return mc(q,o,c,why,ref+" (đáp án vault tự giải, phiếu cô không đánh dấu)",ctx=ctx,src="ai",g="benchi")
read=[Rd(OLY,"Chỗ (1)",["be","get","take","have"],2,"take part = tham gia","Reading I câu 1"),Rd(OLY,"Chỗ (2)",["tiny","few","little","narrow"],0,"a tiny number of","Reading I câu 2"),
 Rd(OLY,"Chỗ (3)",["finish","miss","stop","retire"],3,"retire from = giải nghệ","Reading I câu 3"),Rd(OLY,"Chỗ (4)",["method","road","kind","way"],3,"way of life","Reading I câu 4"),Rd(OLY,"Chỗ (5)",["degree","university","grade","practice"],0,"study for a degree","Reading I câu 5"),
 Rd(TRAVEL,"Why has the writer written this text?",["to complain about the attitudes of today's youth","to discuss an issue that is important for young people","to explain why so many students travel around","to describe the various benefits of owning a car"],1,"Đoạn đầu: cần khuyến khích người trẻ chọn đúng","Reading III câu 1"),
 Rd(TRAVEL,"Many British children …",["enjoy travelling to school by bus or by train","learn about the negative side of cars from their parents","grow up feeling that a car is essential in their lives","are annoyed by car advertisements on television"],2,"Phụ thuộc xe hơi từ nhỏ","Reading III câu 2"),
 Rd(TRAVEL,"What does the writer say about transport choices at British universities?",["Travelling by bus at night is unsafe at one university.","Cycling isn't considered suitable at any university.","There aren't enough buses where cars are prohibited.","When they reach university, many students reconsider how they travel."],3,"attitudes do often change … at university","Reading III câu 3"),
 Rd(TRAVEL,"More young people are refusing to drive because …",["they believe that pollution caused by cars is dangerous","they don't have enough money to keep a car","their parents persuade them it is unnecessary","their friends give them lifts everywhere"],0,"against cars … bad for the environment","Reading III câu 4"),
 Rd(TRAVEL,"What advice would the writer give to someone of 18?",["Carry on using your bike, it's safer!","Learn to drive before university; all universities allow cars.","A car might be convenient now, but think about the future before you choose.","Don't save for a car, you can depend on the bus."],2,"Đoạn cuối: lựa chọn bền vững","Reading III câu 5")]
# ---- Day 5: viết đoạn + Boss
def P(q,o,c,why,**x): return mc(q,o,c,why,"Hướng dẫn viết đoạn văn (Day 22)",src="own",g="sangtao",**x)
para=[P("Một đoạn văn gồm những phần nào, theo thứ tự?",["Body → Topic sentence → Closing","Topic sentence → Body → Closing sentence","Closing → Body → Topic sentence","Topic sentence → Closing → Body"],1,"Khung cô dạy"),
 P("Đề: “benefits of reading books”. Câu chủ đề nào tốt nhất?",["I have many books at home.","Reading books brings us several important benefits.","My friend likes comics.","Books are made of paper."],1,"Topic sentence nêu đúng ý của cả đoạn"),
 P("Đoạn về lợi ích đọc sách: ý nào KHÔNG thuộc Body?",["widen our knowledge","reduce stress","improve vocabulary","books are very expensive"],3,"Giá đắt không phải lợi ích"),
 P("Thứ tự từ nối đúng cho 3 ý:",["Finally … Secondly … Firstly","Firstly … Secondly … Lastly","However … Therefore … Because","Secondly … Firstly … Lastly"],1,"Firstly, Secondly, Lastly"),
 P("Từ nào mở câu kết (closing sentence)?",["In conclusion","For example","Because","Whereas"],0,"In conclusion / In short"),
 P("Câu kết nào nhắc lại ý chính tốt nhất?",["I will buy a new pen.","In conclusion, these benefits make reading an essential habit.","Firstly, books are interesting.","Do you like reading?"],1,"Kết = nhắc lại ý chính bằng từ khác")]
boss=[dict(x) for x in day22[::2]+day23[1::3]+words[::4]+forms[1::3]]+[dict(x) for x in notes()[1::4]]
def ch(i,name,short,date,color,icon,blurb,parts,**x): return dict(id=i,name=name,short=short,date=date,color=color,icon=icon,blurb=blurb,parts=[dict(name=a,items=b) for a,b in parts],**x)
C=[ch("b1","Day 1 — Viết lại câu","Day 1","CN 27/12 · 70 phút","#41d99b","book","Làm lại đúng đề thi thử Day 22 rồi sang phiếu ôn Day 23.",[("Làm lại thi thử Day 22",day22),("Phiếu ôn Day 23",day23)]),
 ch("b2","Day 2 — Từ vựng","Day 2","T2 28/12 · 75 phút","#f5c542","bolt","4 Unit trong phiếu Day 23, rồi tự gõ 25 từ notes Day 22.",units()+[("Notes Day 22 (tự gõ)",notes())]),
 ch("b3","Day 3 — Ngữ pháp","Day 3","T3 29/12 · 60 phút","#3fa7f5","shield","Phiếu ôn Day 23: thì, điều kiện, ước, giới từ nối, mạo từ, mệnh đề quan hệ.",[("Chia động từ: thì",tenses),("Điều kiện, ước, hoà hợp",cond),("Chọn đáp án",words)]),
 ch("b4","Day 4 — Thi lại Day 22","Day 4","T4 30/12 · 25 phút trong game + mock giấy","#ff9147","belt","Làm liền, có đồng hồ, không tra vở.",[("Use of English",use),("Dạng từ, giới từ",forms),("Đọc hiểu",read)],mins=25),
 ch("b5","Day 5 — Viết đoạn + Boss","Day 5","T5 31/12 · 60 phút","#ff5a5f","bolt","Khung viết đoạn văn, rồi đấu Boss trộn cả 4 ngày.",[("Viết đoạn văn",para),("Boss tổng hợp",boss)])]
G=dict(tinhtao=dict(name="Tỉnh Táo",icon="compass",color="#3fa7f5",why="đọc kỹ, chọn đúng"),canthan=dict(name="Cẩn Thận",icon="telescope",color="#41d99b",why="gõ đúng từng chữ"),kiennhan=dict(name="Kiên Nhẫn",icon="clock",color="#f5c542",why="nhớ từ, không bỏ sót"),sangtao=dict(name="Sáng Tạo",icon="puzzle",color="#a58bff",why="sắp ý mạch lạc"),benchi=dict(name="Bền Chí",icon="flame",color="#ff9147",why="đọc trọn bài dài"))
js="// Sinh bởi gen.py, đừng sửa tay.\nconst GEMS="+json.dumps(G,ensure_ascii=False)+";\nconst CHANGS="+json.dumps(C,ensure_ascii=False)+";\nCHANGS.forEach(ch=>{ch.items=[];ch.sections=[];ch.parts.forEach(p=>{const a=ch.items.length;p.items.forEach(it=>ch.items.push(it));ch.sections.push([p.name,a,ch.items.length]);});ch.items.forEach((it,i)=>{it.n=i+1;it.id=ch.id+'-'+(i+1);});});\n"
open("data-en5.js","w",encoding="utf-8").write(js)
for c in C: print(c["id"],sum(len(p["items"]) for p in c["parts"]))
