/* English 7 · Global Success — ÔN TẬP CUỐI HỌC KÌ I (bổ sung 19/12/2026)
   • 3 đề mới (hk1c, hk1d, hk1e): 40 câu, CÙNG CẤU TRÚC đề kiểm tra cuối kì I của cô (có bài nghe):
     Nghe 1–6 · Phát âm 7–8 · Trọng âm 9–10 · Trắc nghiệm 11–16 · Sắp xếp câu 17 + câu kết 18 · Điền từ 19–23 ·
     Biển báo 24–25 · Đọc hiểu 26–30 · Điền câu 31–34 · Viết lại câu 35–37 · Dựng câu 38–40
   • 3 bộ luyện theo dạng bài (hk1p1–p3) bám đề cương THCS Thượng Thanh, đề Bắc Ninh và đề THCS Tân Triều 2025–2026.
   Câu hỏi biên soạn mới theo dạng các tài liệu (một số câu ngắn được phỏng theo đề cương). Bài nghe: lời thoại tự soạn, đọc bằng giọng máy. */
(function () {
window.E7_SETS = window.E7_SETS || {}; window.E7_THEORY = window.E7_THEORY || {}; window.E7_SCRIPTS = window.E7_SCRIPTS || {};
const S = window.E7_SETS;
const M = (q, o, a, e) => ({ t: "mc", q, o, a, e });
const F = (q, a, e) => ({ t: "fill", q, a: [].concat(a), e });
const O = (a, e) => ({ t: "order", a, e });
const SIGN = (img, q) => `<img src="img/${img}" alt="sign" style="display:block;max-width:260px;width:70%;margin:4px auto 8px;border-radius:10px">${q || "What does the sign / notice say?"}`;
const L = ["A", "B", "C", "D"];
// 40 câu – cấu trúc cố định
function exam(id, title, icon, X) {
  S[id] = { title, sub: "40 câu · có bài nghe · cấu trúc giống đề kiểm tra cuối kì I", icon, cat: "test", time: 60, instant: false, exam: true, listening: true, theory: "hk1x",
    sections: [
      { part: "Listening (1–6)", inst: X.listenInst, audio: `audio/${id}.mp3`, items: X.listen },
      { part: "Pronunciation (7–8)", inst: "Chọn từ có phần gạch chân phát âm khác các từ còn lại.", items: X.pron },
      { part: "Stress (9–10)", inst: "Chọn từ có trọng âm chính khác các từ còn lại.", items: X.stress },
      { part: "Vocabulary & Grammar (11–16)", inst: "Chọn đáp án đúng A, B, C hoặc D.", items: X.mcq },
      { part: "Arrangement (17–18)", inst: "Câu 17: sắp xếp các câu a–c thành đoạn văn hợp lý. Câu 18: chọn câu kết phù hợp nhất cho đoạn văn ở câu 17.", passage: X.arrP, items: X.arr },
      { part: "Cloze (19–23)", inst: "Đọc và chọn đáp án đúng cho mỗi chỗ trống.", passage: X.clozeP, items: X.cloze },
      { part: "Signs (24–25)", inst: "Đọc biển báo / thông báo và chọn câu trả lời đúng.", items: X.signs },
      { part: "Reading (26–30)", inst: "Đọc đoạn văn và chọn câu trả lời đúng.", passage: X.readP, items: X.read },
      { part: "Sentence insertion (31–34)", inst: "Chọn câu/cụm từ (A–D) phù hợp với mỗi chỗ trống. Mỗi lựa chọn chỉ dùng 1 lần.", passage: X.insP, choices: X.insC.map((c, i) => L[i] + ". " + c), items: X.ins.map((a, i) => ({ t: "sel", q: `(${31 + i})`, a, e: X.insE[i] })) },
      { part: "Rewrite (35–37)", inst: "Viết lại câu sao cho nghĩa không đổi. <b>Chỉ gõ phần còn thiếu</b> sau phần cho sẵn (gõ cả câu cũng được).", items: X.rewrite },
      { part: "Sentence building (38–40)", inst: "Dùng từ gợi ý viết thành câu hoàn chỉnh (thêm từ, chia động từ nếu cần).", items: X.cues },
    ] };
}
// viết lại câu: chấp nhận phần còn thiếu hoặc cả câu
const RW = (orig, start, rest, e, more) => F(`${orig}<br>→ <b>${start}</b> ______`, [rest, start + " " + rest].concat(more || []).concat((more || []).map(m => start + " " + m)), e);

/* ============================== ĐỀ 3 ============================== */
exam("hk1c", "Đề ôn tập cuối kì I · Đề 3 (40 câu, có nghe)", "📗", {
  listenInst: "🎧 Nghe Mai và Tom nói chuyện về câu lạc bộ và sở thích (nghe 2 lần). Chọn đáp án đúng.",
  listen: [
    M("Which club does Mai want to join?", ["the gardening club", "the photography club", "the art club", "the music club"], 1, "Mai: <i>I want to join the photography club.</i>"),
    M("Where did Mai get her new camera?", ["She bought it with her pocket money.", "It was a birthday present.", "Her teacher gave it to her.", "She won it in a competition."], 1, "<i>I got a new camera for my birthday last month.</i>"),
    M("When does the photography club meet this year?", ["on Monday afternoons", "on Wednesday afternoons", "on Friday afternoons", "on Sunday mornings"], 1, "<i>Every Wednesday afternoon… Last year it met on Fridays, but now it's on Wednesdays.</i>"),
    M("What is Tom's hobby now?", ["collecting stamps", "taking photos", "gardening", "making models"], 2, "<i>I stopped (collecting stamps) last year. Now I'm into gardening.</i>"),
    M("Why can't Tom join the school gardening club this term?", ["It is boring.", "It is full.", "It is too expensive.", "It meets on Sundays."], 1, "<i>…but it's full this term.</i>"),
    M("When will Mai visit Tom's garden?", ["on Wednesday afternoon", "in December", "on Sunday morning", "on Friday evening"], 2, "<i>I'll come on Sunday morning.</i>"),
  ],
  pron: [
    M("", ["h<u>o</u>t", "p<u>o</u>rk", "sh<u>o</u>p", "b<u>o</u>ttle"], 1, "<i>pork</i> /ɔː/; còn lại /ɒ/."),
    M("", ["donat<u>ed</u>", "plant<u>ed</u>", "clean<u>ed</u>", "need<u>ed</u>"], 2, "<i>cleaned</i> /d/; còn lại /ɪd/ (sau t, d)."),
  ],
  stress: [
    M("", ["healthy", "sunburn", "allergy", "advice"], 3, "<i>adVICE</i> nhấn âm 2; còn lại nhấn âm 1."),
    M("", ["volunteer", "community", "donation", "environment"], 0, "<i>volunTEER</i> nhấn âm 3; còn lại nhấn âm 2."),
  ],
  mcq: [
    M("My brother enjoys ______ model cars in his free time.", ["make", "to make", "making", "makes"], 2, "enjoy + V-ing."),
    M("You should wear a hat and use suncream to avoid ______.", ["flu", "sunburn", "acne", "a cough"], 1, "Đi nắng → <b>sunburn</b> (cháy nắng)."),
    M("Last summer, our club ______ 300 trees along the river.", ["plants", "planted", "planting", "is planting"], 1, "<i>Last summer</i> → quá khứ đơn."),
    M("Her taste in music is quite different ______ mine.", ["from", "with", "as", "like"], 0, "different <b>from</b>."),
    M("There isn't ______ butter in the fridge, but there are ______ eggs.", ["some – any", "any – some", "much – any", "a – some"], 1, "Câu phủ định → any; khẳng định → some."),
    M("– Would you like some more noodles?<br>– ______", ["Yes, I do.", "No, thanks. I'm full.", "I like noodles.", "Sounds great!"], 1, "Đáp lại lời mời: <i>Yes, please / No, thanks.</i>"),
  ],
  arrP: `<p><i>Lan started a new hobby last year. ………</i></p><p>a. Now she paints about two pictures every week.<br>b. Her aunt, an artist, showed her how to paint with watercolours.<br>c. At first, her pictures were not very good, but she kept practising.</p>`,
  arr: [
    M("Choose the correct order.", ["a – b – c", "b – c – a", "c – a – b", "b – a – c"], 1, "Dì dạy vẽ (b) → lúc đầu chưa đẹp nhưng vẫn luyện (c) → bây giờ vẽ 2 bức/tuần (a)."),
    M("Choose the sentence that best ends the text.", ["She thinks painting is boring and wants to stop.", "Her dream is to hold a small exhibition of her paintings one day.", "Her aunt doesn't like painting at all.", "She bought a new bike last week."], 1, "Câu kết phải nối tiếp ý tích cực về sở thích vẽ."),
  ],
  clozeP: `<h4 style="text-align:center">🎵 SCHOOL MUSIC FESTIVAL 🎵</h4><p>Do you love music? Our school is going to hold a Music Festival (19) ___ Saturday, December 20th, in the school hall. Students can sing, play a musical instrument (20) ___ perform a traditional dance. If you are (21) ___ in taking part, please give your name to Ms Hoa (22) ___ Friday, December 12th. Prizes will go to the most (23) ___ performances. Don't miss it!</p>`,
  cloze: [
    M("(19)", ["in", "on", "at", "for"], 1, "<b>on</b> + thứ/ngày tháng."),
    M("(20)", ["or", "but", "so", "because"], 0, "Liệt kê các lựa chọn: sing, play… <b>or</b> perform."),
    M("(21)", ["interest", "interesting", "interested", "interests"], 2, "be <b>interested</b> in."),
    M("(22)", ["before", "after", "during", "since"], 0, "Đăng ký <b>trước</b> ngày 12/12 (lễ hội 20/12)."),
    M("(23)", ["creative", "creativity", "create", "creatively"], 0, "the most + tính từ + N → <b>creative</b>."),
  ],
  signs: [
    M("" + SIGN("no-swimming.svg"), ["You can swim here.", "You must not swim here.", "The water is warm.", "Swimming lessons are free."], 1, "Biển cấm bơi."),
    M("" + SIGN("library-notice.svg", "What does the notice say?"), ["You can keep a book as long as you like.", "If you return a book late, you can't borrow books for a week.", "The library is closed for two weeks.", "You must pay for every book."], 1, "Trả muộn → không được mượn trong 1 tuần."),
  ],
  readP: `<p>Mr Hung is seventy-five years old, but he still looks young and strong. Every morning, he gets up at five and does tai chi with his friends in the park for an hour. After that, he has a light breakfast of porridge, an egg and some fruit. He never <b><u>skips</u></b> breakfast.</p><p>Mr Hung grows vegetables in a small garden behind his house. He says that working in the garden keeps him active and happy. He eats a lot of vegetables and fish, but very little red meat. He doesn't drink coffee in the afternoon because it keeps him awake at night.</p><p>In the evening, Mr Hung reads books or plays chess with his grandson. He goes to bed at half past nine and sleeps for about seven hours. "Being healthy is not difficult," he says. "Eat well, move a lot and keep your mind busy."</p>`,
  read: [
    M("What is the passage mainly about?", ["Mr Hung's garden", "The healthy lifestyle of an old man", "How to play chess", "Tai chi in the park"], 1, "Cả bài nói về lối sống khoẻ mạnh của ông Hùng."),
    M("What time does Mr Hung get up?", ["at 5 a.m.", "at 6 a.m.", "at 7 a.m.", "at 9.30 a.m."], 0, "<i>he gets up at five</i>."),
    M("The word \"skips\" is CLOSEST in meaning to ______.", ["eats", "misses", "cooks", "enjoys"], 1, "skip a meal = bỏ bữa = <b>miss</b>."),
    M("Why doesn't Mr Hung drink coffee in the afternoon?", ["He doesn't like its taste.", "It keeps him awake at night.", "His doctor told him not to.", "It is too expensive."], 1, "<i>…because it keeps him awake at night.</i>"),
    M("Which of the following is NOT true?", ["He does tai chi every morning.", "He eats a lot of red meat.", "He plays chess with his grandson.", "He sleeps for about seven hours."], 1, "Ông ăn <i>very little red meat</i>."),
  ],
  insP: `<p>Dong Ho painting is a traditional folk art of Viet Nam. (31) ______. The painters print the pictures on special paper called "giấy điệp", which is made from tree bark and sea shells. (32) ______. The pictures often show daily life, festivals and wishes for a happy new year. In the past, people bought Dong Ho paintings (33) ______. Today, the art is less popular. (34) ______.</p>`,
  insC: ["to decorate their houses at Tet", "It comes from a village in Bac Ninh Province", "However, some artists are still working hard to keep this beautiful art alive", "All the colours come from natural materials, such as leaves and flowers"],
  ins: [1, 3, 0, 2],
  insE: ["Giới thiệu nguồn gốc ngay sau câu mở đầu.", "Nói tiếp về chất liệu (giấy → màu).", "mua tranh <i>để trang trí nhà ngày Tết</i>.", "Câu hoàn chỉnh: <i>However, some artists are still working hard…</i>"],
  rewrite: [
    RW("My hobby is not the same as my sister's. (different)", "My hobby is", "different from my sister's", "not the same as… → <b>different from</b>.", ["different from my sister's hobby"]),
    RW("Nga is taller than Lan.", "Lan is not", "as tall as Nga", "A taller than B → B not as tall as A.", ["so tall as Nga"]),
    RW("What is the price of a kilo of beef?", "How much", "is a kilo of beef?", "What is the price of…? = How much is/does … cost?", ["does a kilo of beef cost?"]),
  ],
  cues: [
    F("My grandfather / enjoy / grow / vegetables / his free time.", ["My grandfather enjoys growing vegetables in his free time."], "enjoy + V-ing; in his free time."),
    F("Last Sunday / we / collect / rubbish / beach / near / our school.", ["Last Sunday, we collected rubbish on the beach near our school.", "Last Sunday, we collected rubbish at the beach near our school.", "We collected rubbish on the beach near our school last Sunday.", "We collected rubbish at the beach near our school last Sunday."], "Quá khứ đơn: collected; on/at the beach."),
    F("How many / bottles / water / you / drink / every day?", ["How many bottles of water do you drink every day?"], "How many + N số nhiều + do you + V…?"),
  ],
});
E7_SCRIPTS["audio/hk1c.mp3"] = `<p><b>Tom:</b> Hi Mai. Are you going to join a club this term?<br><b>Mai:</b> Yes, I am. I want to join the photography club. I got a new camera for my birthday last month.<br><b>Tom:</b> That's great! When does the club meet?<br><b>Mai:</b> Every Wednesday afternoon, from half past three to five. Last year it met on Fridays, but now it's on Wednesdays.<br><b>Tom:</b> How many members are there?<br><b>Mai:</b> About twenty. Mr Long, our art teacher, runs it. What about you, Tom? Are you still collecting stamps?<br><b>Tom:</b> Not really. I stopped last year. Now I'm into gardening. I grow tomatoes and herbs on our balcony with my grandmother.<br><b>Mai:</b> Really? Isn't it boring?<br><b>Tom:</b> Not at all. It's relaxing, and we eat the vegetables we grow. I'd like to join the school gardening club, but it's full this term.<br><b>Mai:</b> Oh, what a pity. Maybe you can join next term.<br><b>Tom:</b> Yes. Hey, the photography club is having a competition in December. You should take some photos of my garden!<br><b>Mai:</b> Good idea! I'll come on Sunday morning.</p>`;

/* ============================== ĐỀ 4 ============================== */
exam("hk1d", "Đề ôn tập cuối kì I · Đề 4 (40 câu, có nghe)", "📘", {
  listenInst: "🎧 Nghe Lan nói về thói quen ăn uống của gia đình bạn ấy (nghe 2 lần). Chọn đáp án đúng.",
  listen: [
    M("How many meals does Lan's family usually have a day?", ["two", "three", "four", "five"], 1, "<i>We usually have three meals a day.</i>"),
    M("Why do they have something quick for breakfast?", ["They don't like breakfast.", "Everyone is busy in the morning.", "The food is cheap.", "They get up very late."], 1, "<i>…because everyone is busy in the morning.</i>"),
    M("Where does Lan have lunch?", ["at home", "at work", "at school", "in a restaurant"], 2, "<i>My brother and I have lunch at school.</i>"),
    M("What time does the family have dinner?", ["at 6 o'clock", "at half past six", "at 7 o'clock", "at 8 o'clock"], 2, "<i>…at about seven o'clock.</i>"),
    M("What does Lan's father cook on Sundays?", ["fried rice", "beef noodle soup", "spring rolls", "fish soup"], 1, "<i>…his special dish: beef noodle soup.</i>"),
    M("What do they drink after dinner?", ["soft drinks", "milk", "green tea", "orange juice"], 2, "<i>…eat some fruit and drink green tea.</i>"),
  ],
  pron: [
    M("", ["<u>s</u>ure", "televi<u>s</u>ion", "<u>s</u>ugar", "ma<u>ch</u>ine"], 1, "<i>television</i> /ʒ/; còn lại /ʃ/."),
    M("", ["<u>f</u>arm", "o<u>f</u>", "<u>ph</u>oto", "lau<u>gh</u>"], 1, "<i>of</i> /v/; còn lại /f/."),
  ],
  stress: [
    M("", ["music", "compose", "guitar", "perform"], 0, "<i>MUsic</i> nhấn âm 1; còn lại nhấn âm 2."),
    M("", ["ingredient", "delicious", "omelette", "potato"], 2, "<i>OMelette</i> nhấn âm 1; còn lại nhấn âm 2."),
  ],
  mcq: [
    M("We ______ to Ha Long Bay last summer, and it ______ fantastic.", ["go – is", "went – was", "goes – was", "went – is"], 1, "<i>last summer</i> → went, was."),
    M("How ______ sugar do you need for the cake?", ["many", "much", "often", "long"], 1, "sugar không đếm được → How <b>much</b>."),
    M("My mum often ______ pho with beef, onions and herbs.", ["cook", "cooks", "cooking", "to cook"], 1, "Chủ ngữ số ít, hiện tại đơn → <b>cooks</b>."),
    M("Tuan's bike is not ______ expensive as mine.", ["too", "more", "as", "than"], 2, "not <b>as</b> … as."),
    M("Our club ______ money for poor children by selling handmade cards.", ["raised", "rose", "did", "made"], 0, "<b>raise money</b> = quyên góp tiền."),
    M("– I have a sore throat.<br>– ______", ["You should drink some warm water.", "You should eat more ice cream.", "Sounds great!", "Yes, I do."], 0, "Lời khuyên phù hợp khi đau họng."),
  ],
  arrP: `<p><i>My school organised a charity fair last month. ………</i></p><p>a. Then we sold them to parents and teachers at the fair.<br>b. First, each class made cakes and handmade cards.<br>c. In the end, we raised five million dong for a children's hospital.</p>`,
  arr: [
    M("Choose the correct order.", ["b – a – c", "a – b – c", "c – b – a", "b – c – a"], 0, "First (b) → Then (a) → In the end (c)."),
    M("Choose the sentence that best ends the text.", ["We felt very happy because we helped sick children.", "The cakes were not delicious, so nobody bought them.", "We will never do it again because it was boring.", "The hospital is very far from our school."], 0, "Kết thúc tích cực, phù hợp với việc quyên góp được tiền."),
  ],
  clozeP: `<h4>Fruit for health</h4><p>Fruit is very good for your health. It contains a lot of vitamins, (19) ___ it helps your body fight illnesses. Doctors say that we should eat (20) ___ five portions of fruit and vegetables every day. However, many teenagers prefer sweets and soft drinks (21) ___ fruit. To make fruit more fun, you can make a fruit salad or a smoothie. Both are quick, cheap and (22) ___. So next time you feel hungry, (23) ___ an apple instead of a packet of crisps!</p>`,
  cloze: [
    M("(19)", ["so", "but", "or", "because"], 0, "Nguyên nhân → kết quả: <b>so</b>."),
    M("(20)", ["at least", "at last", "at all", "at once"], 0, "<b>at least</b> = ít nhất."),
    M("(21)", ["than", "to", "from", "for"], 1, "prefer A <b>to</b> B."),
    M("(22)", ["health", "healthy", "healthily", "unhealthy"], 1, "quick, cheap and + tính từ → <b>healthy</b>."),
    M("(23)", ["eat", "eats", "eating", "to eat"], 0, "Câu mệnh lệnh → động từ nguyên mẫu."),
  ],
  signs: [
    M("" + SIGN("no-food.svg"), ["You can buy food and drinks here.", "You must not eat or drink here.", "Food and drinks are free here.", "You should drink a lot of water."], 1, "Biển cấm ăn uống."),
    M("" + SIGN("pool-notice.svg", "What does the notice say?"), ["Children under 10 cannot swim at all.", "Children under 10 must swim with an adult.", "Adults must not swim here.", "The pool is only for children."], 1, "Trẻ dưới 10 tuổi phải đi cùng người lớn."),
  ],
  readP: `<p>Trang is thirteen and she lives in Hai Phong. She started learning the piano when she was seven. At first, she didn't like it very much because practising was boring, and her mother had to remind her every day. But when she was ten, she watched a concert by a famous pianist on TV, and she fell in love with the piano.</p><p>Now Trang practises for two hours every day after school. She plays both classical music and pop songs. Last month, she won second prize in a music competition for young people in her city. She was very <b><u>proud</u></b> because she played a piece by Chopin, her favourite composer.</p><p>Trang also teaches piano to two younger children in her neighbourhood for free on Sunday mornings. In the future, she wants to study at a music school in Ha Noi and become a piano teacher.</p>`,
  read: [
    M("What is the passage mainly about?", ["A music competition", "Trang and her love of the piano", "Famous composers", "Teaching children"], 1, "Cả bài nói về Trang và niềm đam mê piano."),
    M("How old was Trang when she started learning the piano?", ["seven", "ten", "thirteen", "two"], 0, "<i>…when she was seven.</i>"),
    M("Why didn't Trang like the piano at first?", ["Her teacher was strict.", "Practising was boring.", "The piano was too expensive.", "She had no time."], 1, "<i>…because practising was boring.</i>"),
    M("The word \"proud\" is CLOSEST in meaning to ______.", ["sad", "pleased", "worried", "tired"], 1, "proud = tự hào ≈ <b>pleased</b>."),
    M("Which of the following is TRUE?", ["She won first prize last month.", "She teaches younger children for free on Sunday mornings.", "Her favourite composer is Mozart.", "She wants to become a pianist in Ho Chi Minh City."], 1, "Bài: <i>teaches piano to two younger children … for free on Sunday mornings</i>."),
  ],
  insP: `<p>Sleep is very important for teenagers. (31) ______. However, many students go to bed late because they play games or chat online. Here are some tips. First, try to go to bed at the same time every night. (32) ______. Second, don't drink tea or coffee in the evening (33) ______. Finally, keep your bedroom quiet and dark. If you follow these tips, (34) ______.</p>`,
  insC: ["because they can keep you awake", "you will wake up feeling fresh and ready for school", "Doctors say that they need about nine hours of sleep a night", "You should also turn off your phone an hour before bed"],
  ins: [2, 3, 0, 1],
  insE: ["Giải thích vì sao giấc ngủ quan trọng.", "Lời khuyên thứ nhất (thêm ý: tắt điện thoại).", "Lý do không uống trà/cà phê buổi tối.", "Kết quả khi làm theo lời khuyên."],
  rewrite: [
    RW("Let's go to the art museum this weekend.", "Why don't we", "go to the art museum this weekend?", "Let's + V = Why don't we + V?"),
    RW("This painting is more beautiful than that one.", "That painting is not", "as beautiful as this one", "A more … than B → B not as … as A.", ["as beautiful as this painting", "so beautiful as this one", "so beautiful as this painting"]),
    RW("My brother likes playing football more than watching it.", "My brother prefers", "playing football to watching it", "prefer V-ing <b>to</b> V-ing."),
  ],
  cues: [
    F("Mai / not / like / eat / fast food / because / it / unhealthy.", ["Mai doesn't like eating fast food because it is unhealthy.", "Mai doesn't like to eat fast food because it is unhealthy.", "Mai doesn't like eating fast food because it is not healthy."], "doesn't like + V-ing; it is unhealthy."),
    F("Our class / visit / the elderly / nursing home / last weekend.", ["Our class visited the elderly at a nursing home last weekend.", "Our class visited the elderly in a nursing home last weekend.", "Our class visited the elderly at the nursing home last weekend.", "Our class visited the elderly in the nursing home last weekend."], "last weekend → visited; at/in a nursing home."),
    F("Students / should / drink / lots / water / every day.", ["Students should drink lots of water every day."], "should + V; lots <b>of</b> water."),
  ],
});
E7_SCRIPTS["audio/hk1d.mp3"] = `<p><b>Lan:</b> Hello, I'm Lan. I'd like to tell you about the eating habits in my family. We usually have three meals a day. For breakfast, we often have something quick, like bánh mì or sticky rice, because everyone is busy in the morning. My parents have lunch at work, and my brother and I have lunch at school. Dinner is the main meal of the day, and we always have it together at about seven o'clock. We usually have rice, fish or pork, some vegetables and a bowl of soup. My mother cooks most of the meals, but on Sundays my father cooks his special dish: beef noodle soup. After dinner, we eat some fruit, like bananas or oranges, and drink green tea. We don't eat much fast food, and we hardly ever drink soft drinks. During dinner, we talk about our day at school and at work. I think our meals are simple but very healthy.</p>`;

/* ============================== ĐỀ 5 ============================== */
exam("hk1e", "Đề ôn tập cuối kì I · Đề 5 (40 câu, có nghe)", "📙", {
  listenInst: "🎧 Nghe cuộc phỏng vấn Nam về nhóm tình nguyện của bạn ấy (nghe 2 lần). Chọn đáp án đúng.",
  listen: [
    M("When did the group Green Hands start?", ["last year", "two years ago", "three years ago", "last month"], 1, "<i>We started it two years ago.</i>"),
    M("What do they do every Saturday morning?", ["plant trees", "pick up rubbish in the park", "visit a nursing home", "collect books"], 1, "<i>Every Saturday morning we pick up rubbish in the park near our school.</i>"),
    M("Where did the books and clothes go?", ["to a village in Ha Giang", "to a nursing home", "to their school library", "to a hospital"], 0, "<i>…for children in a village in Ha Giang.</i>"),
    M("How many warm jackets did they collect?", ["one hundred", "two hundred", "three hundred", "five hundred"], 1, "<i>…and two hundred warm jackets.</i> (500 là số sách)"),
    M("How often do they visit the nursing home?", ["every week", "once a month", "twice a month", "every Saturday"], 1, "<i>We also visit a nursing home once a month.</i>"),
    M("What will they do next month?", ["collect old clothes", "visit a village", "plant trees along the river", "sing at a nursing home"], 2, "<i>We're going to plant trees along the river.</i>"),
  ],
  pron: [
    M("", ["watch<u>ed</u>", "danc<u>ed</u>", "play<u>ed</u>", "help<u>ed</u>"], 2, "<i>played</i> /d/; còn lại /t/."),
    M("", ["h<u>er</u>", "w<u>or</u>k", "t<u>ur</u>n", "teach<u>er</u>"], 3, "<i>teacher</i> /ə/; còn lại /ɜː/."),
  ],
  stress: [
    M("", ["collect", "enjoy", "arrange", "carving"], 3, "<i>CARving</i> nhấn âm 1; còn lại nhấn âm 2."),
    M("", ["anthem", "artist", "concert", "perform"], 3, "<i>perFORM</i> nhấn âm 2; còn lại nhấn âm 1."),
  ],
  mcq: [
    M("Mozart was one of the most famous ______ of classical music.", ["composers", "painters", "actors", "dancers"], 0, "Mozart: nhà soạn nhạc; one of the + N số nhiều."),
    M("Would you like ______ lemonade?", ["any", "some", "many", "a"], 1, "Lời mời dùng <b>some</b>."),
    M("I don't like ______ junk food because it makes me put on weight.", ["eat", "eating", "ate", "eats"], 1, "like + V-ing."),
    M("Our school's sports day was ______ 27th March.", ["in", "on", "at", "for"], 1, "<b>on</b> + ngày tháng."),
    M("Volunteers ______ old people in the nursing home every Sunday.", ["take care of", "give", "look", "donate"], 0, "<b>take care of</b> = chăm sóc."),
    M("– Which do you prefer, pop music or rock music?<br>– ______", ["Yes, I do.", "I prefer pop music.", "It's on TV.", "Sounds great!"], 1, "Trả lời câu hỏi lựa chọn bằng <i>I prefer…</i>."),
  ],
  arrP: `<p><i>To make a cup of lemon tea, boil some water first. ………</i></p><p>a. Then add a slice of lemon and a spoon of honey.<br>b. Put a tea bag into a cup and pour the hot water on it.<br>c. Wait for three minutes and take out the tea bag.</p>`,
  arr: [
    M("Choose the correct order.", ["b – a – c", "c – b – a", "b – c – a", "a – c – b"], 2, "Cho túi trà, rót nước (b) → đợi 3 phút, lấy túi trà ra (c) → Then thêm chanh, mật ong (a)."),
    M("Choose the sentence that best ends the text.", ["Finally, stir it well and enjoy your tea while it is warm.", "Next, put the tea in the fridge for five hours.", "Then add some fish sauce.", "First, buy a new cup."], 0, "Bước cuối cùng hợp lý: <i>Finally, stir… enjoy</i>."),
  ],
  clozeP: `<h4 style="text-align:center">🌳 GREEN SUNDAY 🌳</h4><p>The Youth Union is organising a "Green Sunday" (19) ___ 14th December. We are going to clean the park near our school and plant (20) ___ trees. Students should bring gloves, a hat and a bottle of water. We (21) ___ meet at the school gate at 7 a.m. Volunteers who join this event will receive a certificate and a (22) ___ T-shirt. If you want to (23) ___ part, please write your name on the list in Room 12.</p>`,
  cloze: [
    M("(19)", ["in", "on", "at", "by"], 1, "<b>on</b> + ngày tháng."),
    M("(20)", ["much", "some", "any", "a"], 1, "Câu khẳng định, N số nhiều → <b>some</b>."),
    M("(21)", ["will", "were", "did", "was"], 0, "Kế hoạch sắp tới → <b>will</b> meet."),
    M("(22)", ["free", "freedom", "freely", "freeing"], 0, "a <b>free</b> T-shirt = áo miễn phí."),
    M("(23)", ["take", "make", "do", "get"], 0, "<b>take part</b> = tham gia."),
  ],
  signs: [
    M("" + SIGN("keep-off-grass.svg"), ["You can play football on the grass.", "You must not walk on the grass.", "You should water the grass.", "The grass is for sale."], 1, "Keep off the grass = không giẫm lên cỏ."),
    M("" + SIGN("canteen-notice.svg", "What does the notice say?"), ["Students can take the trays home.", "Students should put their trays back after eating.", "The canteen sells new trays.", "Students must not eat in the canteen."], 1, "Ăn xong để khay vào chỗ quy định."),
  ],
  readP: `<p>Last week, students of class 7A visited Bright Star School, a famous school in Da Nang. The school was built in 1995. It has excellent facilities: two computer rooms, a large library with more than 10,000 books, a science lab and a modern gym.</p><p>The visitors were most <b><u>impressed</u></b> by the school garden, where students grow vegetables and flowers. Students there also do many outdoor activities. Every month, they go on a field trip to a museum, a farm or a factory. Mr Phong, the principal, said that the school wants students not only to study well but also to have practical skills.</p><p>Before leaving, class 7A planted a tree in the school garden as a symbol of friendship between the two schools.</p>`,
  read: [
    M("What is the passage mainly about?", ["A field trip to a farm", "A visit to Bright Star School", "How to plant a tree", "The history of Da Nang"], 1, "Bài kể chuyến thăm trường Bright Star."),
    M("When was Bright Star School built?", ["in 1959", "in 1995", "in 2005", "in 2015"], 1, "<i>The school was built in 1995.</i>"),
    M("How many books are there in the library?", ["fewer than 1,000", "about 5,000", "more than 10,000", "exactly 100,000"], 2, "<i>…more than 10,000 books.</i>"),
    M("The word \"impressed\" is CLOSEST in meaning to ______.", ["bored", "amazed", "angry", "tired"], 1, "impressed = ấn tượng ≈ <b>amazed</b>."),
    M("Which of the following is NOT true?", ["The school has a science lab.", "Students go on a field trip every month.", "The principal's name is Mr Phong.", "Class 7A planted flowers in the school garden."], 3, "Lớp 7A trồng <b>một cái cây</b>, không phải hoa."),
  ],
  insP: `<p>Bánh chưng is a traditional food of Vietnamese people at Tet. (31) ______, so people say it is a symbol of the Earth. To make bánh chưng, people need sticky rice, green beans, pork and dong leaves. (32) ______ and then boil the cake for about ten hours. In the past, (33) ______. Today, many people buy bánh chưng from shops, but (34) ______.</p>`,
  insC: ["They wrap these things in the leaves", "families stayed up all night to cook it together", "some families still make it at home to keep the tradition", "It has a square shape"],
  ins: [3, 0, 1, 2],
  insE: ["Hình vuông → <i>so</i> tượng trưng cho Đất.", "<i>They wrap… and then boil…</i> (cùng chủ ngữ They).", "Ngày xưa: cả nhà thức đêm nấu bánh.", "Ngày nay: vẫn có gia đình tự gói để giữ truyền thống."],
  rewrite: [
    RW("Lan's hair is the same as her mother's. (like)", "Lan's hair is", "like her mother's", "the same as = <b>like</b>.", ["like her mother's hair"]),
    RW("Taking part in community activities is interesting.", "It is", "interesting to take part in community activities", "V-ing … is + adj = It is + adj + to V.", ["interesting to join community activities", "interesting to participate in community activities"]),
    RW("My brother is interested in collecting coins.", "My brother likes", "collecting coins", "be interested in + V-ing = like + V-ing.", ["to collect coins"]),
  ],
  cues: [
    F("Last year / my class / donate / books / children / mountainous areas.", ["Last year, my class donated books to children in mountainous areas.", "Last year, my class donated books to the children in mountainous areas.", "Last year, my class donated books to children in the mountainous areas.", "My class donated books to children in mountainous areas last year."], "Last year → donated; donate sth <b>to</b> sb; <b>in</b> mountainous areas."),
    F("My cousin / be / not / as / tall / me.", ["My cousin is not as tall as me.", "My cousin isn't as tall as me.", "My cousin is not as tall as I am.", "My cousin isn't as tall as I am."], "not as + adj + as."),
    F("There / not / any / milk / fridge / but / there / be / some / eggs.", ["There isn't any milk in the fridge, but there are some eggs.", "There isn't any milk in the fridge but there are some eggs.", "There is not any milk in the fridge, but there are some eggs.", "There is not any milk in the fridge but there are some eggs."], "milk không đếm được → isn't any; eggs số nhiều → are some."),
  ],
});
E7_SCRIPTS["audio/hk1e.mp3"] = `<p><b>Reporter:</b> Hello Nam. Can you tell us about your volunteer group?<br><b>Nam:</b> Sure. It's called Green Hands. We started it two years ago. Now we have about thirty members, all from grade seven and grade eight.<br><b>Reporter:</b> What activities do you do?<br><b>Nam:</b> We do many things. Every Saturday morning, we pick up rubbish in the park near our school. Last month, we collected old books and clothes for children in a village in Ha Giang.<br><b>Reporter:</b> How many books did you collect?<br><b>Nam:</b> More than five hundred books and two hundred warm jackets.<br><b>Reporter:</b> Wow! What else do you do?<br><b>Nam:</b> We also visit a nursing home once a month. We sing songs and read newspapers to the old people. They really enjoy it.<br><b>Reporter:</b> Why do you like volunteering?<br><b>Nam:</b> Because I can help other people, and I make a lot of new friends. It also makes me more confident.<br><b>Reporter:</b> What are your plans for next month?<br><b>Nam:</b> We're going to plant trees along the river with the local people.</p>`;

/* ===================== LUYỆN THEO DẠNG BÀI (từ đề cương & đề các trường) ===================== */
S.hk1p1 = { title: "Luyện dạng 1 · Ngữ âm & Từ vựng – Ngữ pháp", sub: "Theo đề cương THCS Thượng Thanh, đề Bắc Ninh, đề Tân Triều 2025–2026", icon: "🔤", cat: "vocab", time: 15, instant: true, theory: "hk1x",
  sections: [
    { part: "Ex 1", inst: "Chọn từ có phần gạch chân phát âm khác.", items: [
      M("", ["pea<u>c</u>eful", "so<u>c</u>ial", "spe<u>c</u>ial", "an<u>c</u>ient"], 0, "<i>peaceful</i> /s/; còn lại /ʃ/."),
      M("", ["m<u>or</u>ning", "f<u>or</u>k", "f<u>or</u>get", "p<u>or</u>k"], 2, "<i>forget</i> /ə/; còn lại /ɔː/."),
      M("", ["plant<u>ed</u>", "stopp<u>ed</u>", "cook<u>ed</u>", "watch<u>ed</u>"], 0, "<i>planted</i> /ɪd/; còn lại /t/."),
      M("", ["vi<u>s</u>ion", "<u>s</u>ugar", "u<u>s</u>ually", "lei<u>s</u>ure"], 1, "<i>sugar</i> /ʃ/; còn lại /ʒ/."),
      M("", ["p<u>o</u>ttery", "c<u>o</u>mpose", "m<u>o</u>del", "c<u>o</u>ncert"], 1, "<i>compose</i> /əʊ/; còn lại /ɒ/."),
    ]},
    { part: "Ex 2", inst: "Chọn từ có trọng âm chính khác.", items: [
      M("", ["compose", "provide", "gallery", "prefer"], 2, "<i>GALlery</i> nhấn âm 1; còn lại âm 2."),
      M("", ["equipment", "instrument", "favourite", "charity"], 0, "<i>eQUIPment</i> nhấn âm 2; còn lại âm 1."),
      M("", ["healthy", "avoid", "painter", "acne"], 1, "<i>aVOID</i> nhấn âm 2."),
      M("", ["belong", "benefit", "provide", "donate"], 1, "<i>BENefit</i> nhấn âm 1."),
      M("", ["fantastic", "volunteer", "collection", "unhealthy"], 1, "<i>volunTEER</i> nhấn âm 3; còn lại âm 2."),
    ]},
    { part: "Ex 3", inst: "Chọn đáp án đúng.", items: [
      M("My grandfather has a big bookshelf because he loves ______ old books.", ["collecting", "to collecting", "collect", "collects"], 0, "love + V-ing."),
      M("What ______ do I need to make a pancake? – Flour, eggs and milk.", ["food", "materials", "menu", "ingredients"], 3, "<b>ingredients</b> = nguyên liệu nấu ăn."),
      M("My classmates ______ lazy. They are really hard-working.", ["don't be", "aren't", "don't are", "not be"], 1, "Phủ định của to be: <b>aren't</b>."),
      M("______ bottles of water does your family need for a week?", ["How much", "How many", "How", "How often"], 1, "bottles đếm được → How many."),
      M("Mary is keen ______ reading comic books in her free time.", ["in", "by", "from", "on"], 3, "be keen <b>on</b>."),
      M("Do you know the national ______ of Viet Nam? – Yes, it's \"Tiến quân ca\".", ["music", "poem", "anthem", "composer"], 2, "national <b>anthem</b> = quốc ca."),
      M("Rob eats a lot of fast food, so he ______ on weight quickly.", ["takes", "spends", "puts", "brings"], 2, "<b>put on weight</b> = tăng cân."),
      M("Pho is usually served ______ fresh herbs, bean sprouts and lime.", ["for", "with", "in", "on"], 1, "served <b>with</b>."),
      M("Eating too much oily food can cause ______ on your face.", ["flu", "acne", "fever", "cough"], 1, "<b>acne</b> = mụn trứng cá."),
      M("I usually take care ______ my little sister when my parents are busy.", ["to", "at", "for", "of"], 3, "take care <b>of</b>."),
      M("We don't have ______ time, so we need to hurry.", ["many", "some", "any", "a few"], 2, "Câu phủ định → <b>any</b>; time không đếm được."),
      M("The villagers are ______ they were years ago. There is no change at all.", ["different from", "not as friendly as", "as friend as", "as friendly as"], 3, "Không thay đổi → <b>as friendly as</b>."),
    ]},
  ] };

S.hk1p2 = { title: "Luyện dạng 2 · Đọc: thông báo, biển báo, sắp xếp câu, điền câu", sub: "Các dạng đọc mới trong đề Hà Nội 2025–2026", icon: "📖", cat: "read", time: 20, instant: true, theory: "hk1x",
  sections: [
    { part: "Ex 1", inst: "Đọc thông báo và chọn đáp án đúng cho mỗi chỗ trống.", passage: `<h4 style="text-align:center">🏮 MID-AUTUMN PARTY! 🏮</h4><p>Don't miss (1) ___ on this wonderful event! We are excited to (2) ___ our Mid-Autumn Party. Join us on Friday, September 26th in the school yard from 6 p.m. to 8 p.m. There will be lantern parades, lion dances and delicious mooncakes. Think about (3) ___ you will bring to share with your friends. Come in your most (4) ___ costume for a chance to win a prize!</p>`, items: [
      M("(1)", ["out", "on", "off", "in"], 0, "<b>miss out on</b> = bỏ lỡ."),
      M("(2)", ["announcer", "announce", "announcement", "announced"], 1, "to + V nguyên mẫu → <b>announce</b>."),
      M("(3)", ["that", "this", "whose", "what"], 3, "Nghĩ xem em sẽ mang <b>gì</b>."),
      M("(4)", ["creative", "boring", "careless", "lazy"], 0, "Trang phục <b>sáng tạo</b> để nhận giải."),
    ]},
    { part: "Ex 2", inst: "Sắp xếp câu (a–c) và chọn câu kết.", passage: `<p><i>We decided to have a picnic by the lake last Sunday. Everything was perfect until something unexpected happened. ………</i></p><p>a. As soon as we finished setting up, dark clouds appeared in the sky.<br>b. We packed all the food and drinks and headed to the lake early in the morning.<br>c. Suddenly, it started raining heavily, and we had to rush back to the car.</p>`, items: [
      M("Choose the correct order.", ["b – a – c", "c – b – a", "a – c – b", "b – c – a"], 0, "Chuẩn bị đi (b) → mây đen (a) → mưa to, chạy về xe (c)."),
      M("Choose the best ending.", ["The rain stopped, and we enjoyed the rest of the day by the lake.", "We decided to drive home and have the picnic inside instead.", "We continued the picnic in the heavy rain.", "We forgot to bring food."], 1, "Đã chạy về xe → về nhà ăn picnic trong nhà là hợp lý."),
    ]},
    { part: "Ex 3", inst: "Biển báo / thông báo nói gì?", items: [
      M(SIGN("slow-children.svg"), ["There may be children here, so drive slowly.", "Children should play slowly.", "Stop and play with the children.", "The road is closed."], 0, "Biển: chú ý trẻ em, giảm tốc độ."),
      M(SIGN("computer-room.svg", "What does the notice say?"), ["You can buy food in the computer room.", "You mustn't eat or drink in the computer room.", "Go to the computer room to find food.", "Drinks are free in the computer room."], 1, "Không ăn uống trong phòng máy."),
    ]},
    { part: "Ex 4", inst: "Đọc đoạn văn và chọn câu trả lời đúng.", passage: `<h4>Water puppetry</h4><p>Vietnamese water puppetry is a <b><u>unique</u></b> folk art. During a show, you can only see the puppets and a small folk orchestra; the puppeteers stand behind a curtain in a pool of water. The puppets are made of fig wood, which goes well with water, and then they are carved and painted. The stories are very <b><u>familiar</u></b> to Vietnamese people: they show the daily life of farmers and village festivals. Foreign visitors don't understand Vietnamese, but they still enjoy the shows because the puppets clearly show Vietnamese life through their actions.</p>`, items: [
      M("What is the main idea of the passage?", ["The history of puppets", "Vietnamese water puppetry is a special folk art", "How to carve wood", "Farmers' daily life"], 1, "Ý chính: nghệ thuật múa rối nước đặc sắc."),
      M("Where do the puppeteers stand?", ["in front of the audience", "behind a curtain in a pool", "on the roof", "next to the orchestra"], 1, "<i>…behind a curtain in a pool of water.</i>"),
      M("The word \"unique\" is CLOSEST in meaning to ______.", ["common", "special", "ordinary", "boring"], 1, "unique ≈ <b>special</b>."),
      M("The word \"familiar\" is OPPOSITE in meaning to ______.", ["strange", "known", "usual", "popular"], 0, "familiar (quen thuộc) ↔ <b>strange</b>."),
      M("What are the puppets made of?", ["bamboo", "pine wood", "fig wood", "plastic"], 2, "<i>made of fig wood</i>."),
    ]},
    { part: "Ex 5", inst: "Chọn câu (A–D) điền vào mỗi chỗ trống.", passage: `<p>Mothers are often seen as the heart of the family. (1) ______. A mother's role is not only to take care of daily needs but also to teach important life lessons. (2) ______. In many families, mothers help (3) ______. A mother's love is special, and (4) ______.</p>`,
      choices: ["A. build a happy environment at home", "B. it makes children feel safe and loved", "C. They are always ready to listen and give advice", "D. They work hard both inside and outside the home"], items: [
      { t: "sel", q: "(1)", a: 2, e: "Mô tả mẹ luôn lắng nghe, khuyên bảo." },
      { t: "sel", q: "(2)", a: 3, e: "Thêm ý: mẹ làm việc vất vả." },
      { t: "sel", q: "(3)", a: 0, e: "help + V: <i>build a happy environment</i>." },
      { t: "sel", q: "(4)", a: 1, e: "Kết: tình yêu của mẹ làm con cảm thấy an toàn." },
    ]},
  ] };

S.hk1p3 = { title: "Luyện dạng 3 · Viết: chia động từ, sắp xếp, viết lại câu, tìm lỗi", sub: "Dạng tự luận trong đề Bắc Ninh & Tân Triều 2025–2026", icon: "✍️", cat: "write", time: 20, instant: true, theory: "hk1x",
  sections: [
    { part: "Ex 1", inst: "Chia động từ trong ngoặc (gõ dạng đúng).", items: [
      F("My mother (drink) ______ a glass of warm water every morning to stay healthy.", ["drinks"], "Thói quen, chủ ngữ số ít → <b>drinks</b>."),
      F("(they / plant) ______ trees in the school garden yesterday?", ["Did they plant"], "yesterday → <b>Did they plant</b>…?"),
      F("Look! They (decorate) ______ the Christmas tree now.", ["are decorating"], "Look!/now → hiện tại tiếp diễn."),
      F("We (not / go) ______ to the cinema last Saturday because it rained.", ["didn't go", "did not go"], "Quá khứ đơn phủ định."),
    ]},
    { part: "Ex 2", inst: "Sắp xếp các từ thành câu đúng.", items: [
      O("Trang always does her homework in the library.", "always đứng trước động từ thường."),
      O("People in my area cleaned their houses after the flood.", "S + V(quá khứ) + O + trạng ngữ."),
      O("The students like learning traditional music during their weekly arts lesson.", "like + V-ing."),
      O("They need volunteers to clean the park on Sunday.", "need + N + to V."),
    ]},
    { part: "Ex 3", inst: "Viết lại câu (gõ phần còn thiếu).", items: [
      RW("This painting is more expensive than that one.", "That painting is not", "as expensive as this one", "more … than ↔ not as … as.", ["as expensive as this painting"]),
      RW("Her idea is not the same as her brother's.", "Her idea is", "different from her brother's", "not the same as = different from.", ["different from her brother's idea"]),
      RW("It is not a good idea to eat too much fast food.", "You shouldn't", "eat too much fast food", "It's not a good idea to V = You shouldn't V."),
      RW("Let's go to the museum this weekend.", "How about", "going to the museum this weekend?", "How about + V-ing?"),
    ]},
    { part: "Ex 4", inst: "Tìm lỗi sai (chọn phần cần sửa).", items: [
      M("Does your sister <u>enjoy</u><sup>A</sup> <u>to do</u><sup>B</sup> yoga <u>in</u><sup>C</sup> the park <u>every</u><sup>D</sup> weekend?", ["A", "B", "C", "D"], 1, "enjoy + V-ing → <b>doing</b>."),
      M("<u>How much</u><sup>A</sup> spring rolls <u>did</u><sup>B</sup> your mother <u>cook</u><sup>C</sup> <u>last</u><sup>D</sup> weekend?", ["A", "B", "C", "D"], 0, "spring rolls đếm được → <b>How many</b>."),
      M("Many students <u>park</u><sup>A</sup> their bikes <u>in front</u><sup>B</sup> the gate <u>every</u><sup>C</sup> <u>morning</u><sup>D</sup>.", ["A", "B", "C", "D"], 1, "<b>in front of</b> the gate."),
      M("The hotels <u>in</u><sup>A</sup> London <u>weren't</u><sup>B</sup> <u>similar</u><sup>C</sup> <u>with</u><sup>D</sup> the hotels in Paris.", ["A", "B", "C", "D"], 3, "similar <b>to</b>."),
    ]},
    { part: "Ex 5", inst: "Dùng từ gợi ý viết câu hoàn chỉnh.", items: [
      F("This box / be / heavy / than / that box.", ["This box is heavier than that box.", "This box is heavier than that one."], "So sánh hơn: heavy → heavier."),
      F("It / be / very expensive / collect / old cars.", ["It is very expensive to collect old cars.", "It's very expensive to collect old cars."], "It is + adj + to V."),
    ]},
  ] };

/* ===================== LÝ THUYẾT / DẠNG BÀI ===================== */
E7_THEORY.hk1x = `<h4>🗂️ Đề cương & đề tham khảo 2025–2026 (THCS Thượng Thanh · Sở GD Bắc Ninh · THCS Tân Triều)</h4>
<table><tr><th>Nội dung</th><th>Cần ôn</th></tr>
<tr><td>Từ vựng</td><td>Unit 1 Hobbies · Unit 2 Healthy living · Unit 3 Community service · Unit 4 Music and arts · Unit 5 Food and drink (đề Tân Triều thêm Unit 6)</td></tr>
<tr><td>Âm</td><td>/ə/–/ɜː/ · /f/–/v/ · đuôi <b>-ed</b> /t/, /d/, /ɪd/ · /ʃ/–/ʒ/ · /ɒ/–/ɔː/ · trọng âm từ 2–3 âm tiết</td></tr>
<tr><td>Ngữ pháp</td><td>Hiện tại đơn · Câu đơn · Quá khứ đơn · So sánh: <b>like, different from, (not) as … as</b> · <b>some, any, a lot of / lots of</b> · How much / How many</td></tr></table>
<h4>📋 Các dạng bài thường gặp</h4><ul>
<li><b>Thông báo (announcement) điền từ:</b> chú ý cụm cố định <i>miss out on, take part in, be interested in</i>; sau <i>to</i> dùng V nguyên mẫu; sau <i>the most</i> là tính từ.</li>
<li><b>Sắp xếp câu a–c + chọn câu kết:</b> tìm từ nối <i>First, Then, Next, Suddenly, As soon as, In the end, Finally</i>; câu kết phải hợp với câu cuối đoạn.</li>
<li><b>Biển báo / thông báo:</b> No + V-ing = cấm; <i>must / mustn't</i>; đọc kỹ con số (tuổi, giờ, ngày).</li>
<li><b>Điền câu vào đoạn văn (4 chỗ trống):</b> xem chỗ trống cần câu hoàn chỉnh (viết hoa đầu câu) hay cụm từ (to V, because…, it/they…).</li>
<li><b>Đọc hiểu:</b> main idea · NOT true · CLOSEST / OPPOSITE meaning · từ <i>it/they</i> thay cho gì.</li>
<li><b>Viết lại câu:</b> not the same as = different from · more … than ↔ not as … as · Let's = Why don't we / How about V-ing · What is the price of …? = How much …? · It's not a good idea to V = You shouldn't V.</li>
<li><b>Tìm lỗi sai:</b> enjoy + V-ing · How many + N đếm được · in front <b>of</b> · similar <b>to</b> · different <b>from</b>.</li>
<li><b>Bài nghe:</b> đọc trước câu hỏi, gạch chân từ khoá (when / how many / why); nghe lần 1 chọn, lần 2 kiểm tra. Cẩn thận "bẫy" – trong bài thường nhắc 2 con số / 2 ngày nhưng chỉ 1 đúng.</li></ul>`;
// trộn đáp án các đề 40 câu (bộ có audio không được trang quiz tự trộn)
const SEED = { hk1c: "43", hk1d: "8", hk1e: "27" };
["hk1c", "hk1d", "hk1e"].forEach(id => { let sd = 0; for (const ch of id + SEED[id]) sd = (sd * 31 + ch.charCodeAt(0)) >>> 0; const r = () => ((sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296);
  S[id].sections.forEach(sec => sec.items.forEach(q => { if (q.t !== "mc" || /<sup>/.test(q.q) || /^[A-D]$/.test(q.o[0])) return; const idx = q.o.map((_, i) => i); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } q.o = idx.map(i => q.o[i]); q.a = idx.indexOf(q.a); })); });
})();
