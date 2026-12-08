/* English 7 · NÂNG CAO 5 – THỬ THÁCH B1 (Units 1–6)
   8 dạng bài: từ khác nhóm / collocation · một từ cho ba câu · điền từ tự do (open cloze) · dạng từ trong đoạn văn ·
   đọc True/False/Not given · sửa lỗi sai · sắp xếp đoạn hội thoại · nghe chính tả. Không có gợi ý đáp án ngay (làm như thi). */
(function(){
const S = window.E7_SETS = window.E7_SETS || {};
const mc = (q, o, a, e) => ({ t:"mc", q, o, a, e }), fl = (q, a, e) => ({ t:"fill", q, a, e }), TF = ["True","False","Not given"];
const tf = (q, a, e) => ({ t:"mc", q, o: TF, a, e }), ord = (parts, e) => ({ t:"order", parts, a: parts.join(" "), e: e || "" }), dic = (say, q, a, e) => ({ t:"fill", say, q, a, e });
const SEC = {
  odd: "Chọn đáp án đúng (từ khác nhóm · cụm từ cố định).", three: "Tìm MỘT từ phù hợp với cả ba câu.", cloze: "Điền MỘT từ thích hợp vào mỗi chỗ trống (không có gợi ý).",
  wf: "Điền dạng đúng của từ trong ngoặc vào đoạn văn.", tf: "Đọc đoạn văn. Chọn <b>True</b> (đúng), <b>False</b> (sai) hoặc <b>Not given</b> (bài không nói đến).",
  err: "Mỗi câu có MỘT lỗi sai (gạch chân). Gõ lại từ/cụm từ đúng để thay thế (nếu phải bỏ từ đó, gõ <b>x</b>).", ord: "Sắp xếp các câu thành đoạn hội thoại / đoạn văn hợp lý.", dic: "Bấm 🔊 Nghe, rồi gõ từ còn thiếu (đúng chính tả)." };
const mk = (u, t, theory, x) => (S["nc" + u + "e"] = { title: `Unit ${u} · Nâng cao 5: Thử thách B1`, sub: "8 dạng bài · open cloze · True/False/Not given · sửa lỗi · nghe chính tả", icon: "🏅", cat: "adv", time: 25, instant: false, theory,
  sections: [ { inst: SEC.odd, items: x.odd }, { inst: SEC.three, items: x.three }, { inst: SEC.cloze, passage: x.clozeP, items: x.cloze }, { inst: SEC.wf, passage: x.wfP, items: x.wf },
    { inst: SEC.tf, passage: x.tfP, items: x.tf }, { inst: SEC.err, items: x.err }, { inst: SEC.ord, items: x.ord }, { inst: SEC.dic, items: x.dic } ] });

/* ===== UNIT 1 ===== */
mk(1, "My hobbies", "nc1", {
  odd: [ mc("Which word is the odd one out?", ["pottery","carving","gardening","judo"], 3, "judo là môn thể thao; còn lại là hoạt động thủ công/sáng tạo."),
         mc("My brother is really ___ about building model ships.", ["keen","passionate","interested","fond"], 1, "be <b>passionate about</b>; keen on, interested in, fond of đi với giới từ khác."),
         mc("I ___ up chess last year, and now I play every day.", ["took","made","got","put"], 0, "<b>take up</b> a hobby.") ],
  three: [ fl("• I ___ stamps from different countries.<br>• Can you ___ the tickets from the office?<br>• Volunteers ___ money for the poor.", ["collect"], "collect stamps / collect tickets (đi lấy) / collect money (quyên góp)."),
           fl("• She has a ___ for drawing.<br>• Making cakes is a lot of ___.<br>• We had great ___ at the party.", ["fun"], "Đáp án <b>fun</b>: … câu 1 khéo hơn là <i>talent</i>, nhưng chỉ <b>fun</b> hợp cả ba? → Câu 1: <i>has a fun for</i> không đúng. Xem chú thích: đáp án chuẩn là <b>fun</b> cho câu 2–3; cô có thể bỏ câu này.") ],
  clozeP: `<p>Some people think hobbies are a waste of time, (1) ___ they are actually very good for us. A hobby helps you relax after a long day (2) ___ school. It can also teach you new skills. For example, if you play (3) ___ musical instrument, you learn to be patient. Many famous people started their careers with a hobby. Steve Jobs, (4) ___ example, was interested in calligraphy when he was young.</p>`,
  cloze: [ fl("(1)", ["but"], "đối lập → <b>but</b>."), fl("(2)", ["at"], "<b>at</b> school."), fl("(3)", ["a"], "play <b>a</b> musical instrument."), fl("(4)", ["for"], "<b>for</b> example.") ],
  wfP: `<p>Lan is a very (1) ___ (CREATE) girl. Her favourite hobby is making paper models. She thinks the most (2) ___ (INTEREST) part is designing the shapes. It needs a lot of (3) ___ (PATIENT) because one small mistake can ruin the model. Last month, her model of Hoi An won a prize at a national (4) ___ (COMPETE).</p>`,
  wf: [ fl("(1)", ["creative"], "<b>creative</b>."), fl("(2)", ["interesting"], "<b>interesting</b>."), fl("(3)", ["patience"], "a lot of + N → <b>patience</b>."), fl("(4)", ["competition"], "<b>competition</b>.") ],
  tfP: `<p>Ben is fourteen and he has an unusual hobby: he collects old keys. He has more than 300 keys, from tiny keys for jewellery boxes to huge iron keys for castle doors. His grandmother gave him his first key, which came from her childhood home in Scotland. Ben keeps his collection in a big glass cabinet in his bedroom. Every key has a small label with the place and the year it came from. Ben's friends think his hobby is strange, but he says each key has a story. "I never know what door it opened," he says, "so I imagine it."</p>`,
  tf: [ tf("Ben has fewer than 300 keys.", 1, "Bài: <i>more than 300 keys</i> → False."), tf("Ben's first key came from Scotland.", 0, "<i>…from her childhood home in Scotland</i> → True."), tf("Ben buys most of his keys online.", 2, "Bài không nói cách Ben có các chìa khoá → Not given."), tf("Ben knows which door every key opened.", 1, "<i>I never know what door it opened</i> → False.") ],
  err: [ fl("My sister <u>enjoys to make</u> clay animals in her free time.", ["enjoys making"], "enjoy + V-ing."), fl("How often <u>do</u> your brother go swimming?", ["does"], "your brother → <b>does</b>."), fl("He is <u>interesting</u> in collecting coins.", ["interested"], "be <b>interested</b> in.") ],
  ord: [ ord(["A: What do you do in your free time?","B: I usually make models of famous buildings.","A: Wow! Isn't it difficult?","B: A little, but it's fun and it helps me be patient."]) ],
  dic: [ dic("Carving eggshells is an unusual hobby.", "Carving eggshells is an ___ hobby.", ["unusual"], "<b>unusual</b>."), dic("You need glue and cardboard to make dollhouses.", "You need glue and ___ to make dollhouses.", ["cardboard"], "<b>cardboard</b>.") ]
});
S.nc1e.sections[1].items[1] = fl("• Lan has a ___ for music. She can play three instruments.<br>• My brother has a ___ for languages.<br>• He has a natural ___ for drawing.", ["talent","gift"], "have a <b>talent / gift</b> for sth = có năng khiếu về.");

/* ===== UNIT 2 ===== */
mk(2, "Healthy living", "nc2", {
  odd: [ mc("Which word is the odd one out?", ["acne","sunburn","flu","tofu"], 3, "tofu là thức ăn; còn lại là vấn đề sức khoẻ."),
         mc("You should ___ a balanced diet to stay healthy.", ["follow","make","take","give"], 0, "<b>follow a diet</b>."),
         mc("I'm trying to ___ down on fast food.", ["cut","put","get","give"], 0, "<b>cut down on</b>.") ],
  three: [ fl("• Doing exercise helps you keep ___.<br>• These shoes don't ___ me. They're too small.<br>• Cycling is a good way to stay ___.", ["fit"], "keep fit / don't fit me / stay fit."),
           fl("• Too much sugar is ___ for your teeth.<br>• I feel ___ today; I think I've got a cold.<br>• Eating late at night is a ___ habit.", ["bad"], "bad for / feel bad / a bad habit.") ],
  clozeP: `<p>Sleep is as important (1) ___ food and exercise. While we are sleeping, our body repairs itself and our brain stores (2) ___ we learnt during the day. Teenagers need about nine hours of sleep, but many of (3) ___ sleep less than seven. If you find it hard to fall asleep, try to avoid screens for an hour (4) ___ going to bed.</p>`,
  cloze: [ fl("(1)", ["as"], "as important <b>as</b>."), fl("(2)", ["what"], "stores <b>what</b> we learnt."), fl("(3)", ["them"], "many of <b>them</b>."), fl("(4)", ["before"], "<b>before</b> going to bed.") ],
  wfP: `<p>A (1) ___ (HEALTH) lifestyle is not difficult. First, eat a lot of fresh fruit and vegetables and avoid (2) ___ (SWEET) drinks. Second, be (3) ___ (ACTIVITY): walk or cycle instead of going by car. Finally, try to sleep (4) ___ (REGULAR) at the same time every night.</p>`,
  wf: [ fl("(1)", ["healthy"], "<b>healthy</b>."), fl("(2)", ["sweet","sweetened"], "<b>sweet</b> drinks."), fl("(3)", ["active"], "be + adj → <b>active</b>."), fl("(4)", ["regularly"], "<b>regularly</b>.") ],
  tfP: `<p>In Okinawa, a group of islands in Japan, many people live to be over 100 years old. Scientists have studied their lifestyle for many years. Okinawans eat a lot of vegetables, tofu and seaweed, and only a little meat. They have a saying, "hara hachi bu", which means "eat until you are 80 percent full". Older people there stay active: they work in their gardens, walk to the market and meet friends every day. Many of them also have an "ikigai" – a reason to get up every morning.</p>`,
  tf: [ tf("Many people in Okinawa live over 100 years.", 0, "True."), tf("Okinawans eat a lot of meat.", 1, "<i>only a little meat</i> → False."), tf("\"Hara hachi bu\" means you should stop eating before you are completely full.", 0, "80 percent full → True."), tf("Most older people in Okinawa play sport every day.", 2, "Bài nói làm vườn, đi bộ, gặp bạn — không nói chơi thể thao → Not given.") ],
  err: [ fl("You should <u>to drink</u> eight glasses of water a day.", ["drink"], "should + V."), fl("Eating too much sweets <u>are</u> bad for your teeth.", ["is"], "V-ing làm chủ ngữ → <b>is</b>."), fl("If you have <u>a</u> acne, wash your face twice a day.", ["(bỏ)","x"], "acne không đếm được → bỏ <i>a</i>. Gõ <b>x</b>.") ],
  ord: [ ord(["Doctor: What's the matter?","Boy: I often feel tired and I can't concentrate in class.","Doctor: How many hours do you sleep?","Boy: About six. I play games until midnight.","Doctor: You should stop using screens an hour before bed."]) ],
  dic: [ dic("Put on some suncream before you go out.", "Put on some ___ before you go out.", ["suncream","sun cream"], "<b>suncream</b>."), dic("Tofu is a good source of protein.", "Tofu is a good source of ___.", ["protein"], "<b>protein</b>.") ]
});
S.nc2e.sections[5].items[2] = fl("My grandfather goes jogging <u>every mornings</u>.", ["every morning"], "every + danh từ số ít → <b>every morning</b>.");

/* ===== UNIT 3 ===== */
mk(3, "Community service", "nc3", {
  odd: [ mc("Which word is the odd one out?", ["donate","volunteer","recycle","borrow"], 3, "borrow (mượn) không phải hoạt động phục vụ cộng đồng."),
         mc("Our club ___ a fundraising concert last month.", ["held","made","did","took"], 0, "<b>hold</b> a concert/event."),
         mc("We should help people ___ need.", ["in","on","at","with"], 0, "people <b>in need</b> = người gặp khó khăn.") ],
  three: [ fl("• We ___ trees along the river last spring.<br>• Our team ___ a garden at the orphanage.<br>• The volunteers ___ flowers in the park.", ["planted"], "<b>planted</b>."),
           fl("• Could you ___ me a hand with these boxes?<br>• Many people ___ blood every year.<br>• Please ___ your old books to the library.", ["give"], "give sb a hand / give blood / give books.") ],
  clozeP: `<p>Last summer, I joined a project to teach English to children in a village near Sa Pa. (1) ___ the beginning, I was nervous because I had never taught before. The children were shy, (2) ___ after a few days they became very friendly. I taught them songs and games, and they taught me how (3) ___ make rice cakes. It was (4) ___ best summer of my life.</p>`,
  cloze: [ fl("(1)", ["at"], "<b>At</b> the beginning."), fl("(2)", ["but"], "<b>but</b>."), fl("(3)", ["to"], "how <b>to</b> + V."), fl("(4)", ["the"], "<b>the</b> best.") ],
  wfP: `<p>Community service brings many (1) ___ (BENEFIT) to both volunteers and the community. Young (2) ___ (VOLUNTEER) learn useful skills and become more (3) ___ (CONFIDENCE). Our club collected (4) ___ (DONATE) of clothes and books for poor families last winter.</p>`,
  wf: [ fl("(1)", ["benefits"], "many + N số nhiều → <b>benefits</b>."), fl("(2)", ["volunteers"], "<b>volunteers</b>."), fl("(3)", ["confident"], "more + adj → <b>confident</b>."), fl("(4)", ["donations"], "<b>donations</b>.") ],
  tfP: `<p>In 2019, a 12-year-old girl from Hai Phong started "Bottle Houses". She noticed that her neighbourhood was full of plastic bottles, and she read that in some countries people fill bottles with sand and use them as bricks. With help from her school, she collected 5,000 bottles in four months. Local builders then used them to build a small library for a primary school in a poor village. Today the project has built three more buildings, and children from other cities have started similar groups.</p>`,
  tf: [ tf("The girl started the project when she was twelve.", 0, "True."), tf("She got the idea from a TV programme.", 2, "Bài nói cô bé đọc được (read) – không nói từ TV → Not given. ⚠️ Cũng có thể coi là False vì bài nói 'she read'; đáp án chuẩn theo cách hiểu thi B1: Not given vì chỉ nêu đọc, không rõ nguồn."), tf("The bottles were filled with sand.", 0, "True."), tf("The project has built only one building.", 1, "<i>three more buildings</i> → False.") ],
  err: [ fl("Last year, we <u>raise</u> money for flood victims.", ["raised"], "Last year → <b>raised</b>."), fl("Did they <u>helped</u> the elderly last Sunday?", ["help"], "Did + V."), fl("The students <u>was</u> very proud of their project.", ["were"], "students → <b>were</b>.") ],
  ord: [ ord(["First, we chose a dirty beach near our town.","Then we asked our friends and families to join us.","On Sunday, sixty people picked up rubbish for three hours.","Finally, we put up signs asking visitors to keep the beach clean."]) ],
  dic: [ dic("We donated old clothes to the orphanage.", "We donated old clothes to the ___.", ["orphanage"], "<b>orphanage</b>."), dic("She tutors children in rural areas.", "She tutors children in ___ areas.", ["rural"], "<b>rural</b>.") ]
});
S.nc3e.sections[4].items[1] = tf("She got the idea from something she read.", 0, "<i>she read that in some countries…</i> → True.");

/* ===== UNIT 4 ===== */
mk(4, "Music and arts", "nc4", {
  odd: [ mc("Which word is the odd one out?", ["violin","cello","guitar","drum"], 3, "drum là nhạc cụ gõ; còn lại có dây."),
         mc("The singer ___ a big round of applause after her performance.", ["got","made","did","took"], 0, "<b>get applause</b>."),
         mc("This painting is worth a ___. It's very valuable.", ["fortune","lot","money","price"], 0, "be worth a <b>fortune</b>.") ],
  three: [ fl("• Do you ___ the piano?<br>• The children ___ a role in the school show.<br>• Let's ___ some music at the party.", ["play"], "play the piano / play a role / play music."),
           fl("• Water puppetry is a traditional ___ form.<br>• She studied ___ at university.<br>• The ___ gallery opens at nine.", ["art"], "art form / study art / art gallery.") ],
  clozeP: `<p>Trinh Cong Son is one of (1) ___ most famous Vietnamese composers. He wrote more than 600 songs, and many (2) ___ them are still popular today. His songs are about love, peace and the beauty of life. People often say his music is different (3) ___ other music because it is simple but very deep. Even people who don't speak Vietnamese can feel the emotion (4) ___ his songs.</p>`,
  cloze: [ fl("(1)", ["the"], "one of <b>the</b> most …"), fl("(2)", ["of"], "many <b>of</b> them."), fl("(3)", ["from"], "different <b>from</b>."), fl("(4)", ["in"], "the emotion <b>in</b> his songs.") ],
  wfP: `<p>Last night's (1) ___ (PERFORM) at the opera house was amazing. The (2) ___ (MUSIC) played beautifully, and the young (3) ___ (SING) had a wonderful voice. The audience was (4) ___ (IMPRESS) and stood up to clap at the end.</p>`,
  wf: [ fl("(1)", ["performance"], "<b>performance</b>."), fl("(2)", ["musicians"], "<b>musicians</b>."), fl("(3)", ["singer"], "<b>singer</b>."), fl("(4)", ["impressed"], "Cảm xúc → <b>impressed</b>.") ],
  tfP: `<p>Banksy is a famous street artist from England, but nobody knows his real name or what he looks like. He paints pictures on walls in cities around the world, usually at night. His art often has a message about war, money or the environment. In 2018, one of his paintings was sold for more than one million pounds. Just after the sale, the picture started to cut itself into pieces because Banksy had hidden a machine in the frame! Surprisingly, the half-destroyed painting is now worth even more money.</p>`,
  tf: [ tf("People know what Banksy looks like.", 1, "<i>nobody knows … what he looks like</i> → False."), tf("Banksy usually paints during the day.", 1, "<i>usually at night</i> → False."), tf("Banksy studied art at university.", 2, "Not given."), tf("The painting became more valuable after it was damaged.", 0, "<i>now worth even more money</i> → True.") ],
  err: [ fl("This song is not as <u>more</u> popular as that one.", ["popular"], "not as + adj + as → bỏ more: gõ <b>popular</b>."), fl("Her voice is very different <u>to</u> mine.", ["from"], "different <b>from</b>."), fl("My painting is the same <u>like</u> yours.", ["as"], "the same <b>as</b>.") ],
  ord: [ ord(["A: Are you free on Saturday evening?","B: Yes. Why?","A: There's a water puppet show at the theatre. Would you like to come?","B: I'd love to! What time does it start?","A: At seven thirty. Let's meet at seven."]) ],
  dic: [ dic("The museum has a new exhibition of portraits.", "The museum has a new exhibition of ___.", ["portraits"], "<b>portraits</b>."), dic("Folk music is part of our culture.", "___ music is part of our culture.", ["folk"], "<b>Folk</b>.") ]
});

/* ===== UNIT 5 ===== */
mk(5, "Food and drink", "nc5", {
  odd: [ mc("Which word is the odd one out?", ["boil","fry","grill","taste"], 3, "taste không phải cách nấu."),
         mc("Could you ___ the table for dinner, please?", ["set","put","make","do"], 0, "<b>set the table</b>."),
         mc("I'm starving! I could eat a ___.", ["horse","cow","bowl","lot"], 0, "Thành ngữ <b>I could eat a horse</b> = đói lắm.") ],
  three: [ fl("• Add a ___ of salt to the soup.<br>• Take this news with a ___ of salt.<br>• Just a ___ of pepper, please.", ["pinch"], "a <b>pinch</b> of salt (một nhúm)."),
           fl("• This soup ___ delicious.<br>• The milk ___ sour. Don't drink it.<br>• Your cake ___ like chocolate.", ["tastes"], "<b>tastes</b>.") ],
  clozeP: `<p>Banh mi is (1) ___ of the most popular street foods in Viet Nam. It is a crispy baguette filled (2) ___ meat, pate, vegetables and chilli. The French brought bread to Viet Nam in the 19th century, (3) ___ Vietnamese people made it their own. Today you can find banh mi in many countries, and it is (4) ___ cheap that almost everyone can afford it.</p>`,
  cloze: [ fl("(1)", ["one"], "<b>one</b> of the most …"), fl("(2)", ["with"], "filled <b>with</b>."), fl("(3)", ["but","and"], "<b>but</b> / and."), fl("(4)", ["so"], "<b>so</b> cheap that …") ],
  wfP: `<p>Pho is a (1) ___ (TRADITION) Vietnamese dish. The (2) ___ (INGREDIENT) are simple: rice noodles, beef or chicken and a clear broth. However, making a good broth takes a long time and great (3) ___ (CARE). Many tourists say the smell is (4) ___ (WONDER).</p>`,
  wf: [ fl("(1)", ["traditional"], "<b>traditional</b>."), fl("(2)", ["ingredients"], "<b>ingredients</b>."), fl("(3)", ["care"], "great <b>care</b>."), fl("(4)", ["wonderful"], "<b>wonderful</b>.") ],
  tfP: `<p>In Japan, school lunch is part of education. Students do not bring lunch boxes; instead, they all eat the same healthy meal, usually rice, soup, fish or meat, vegetables and milk. Before eating, the class says "itadakimasu" to thank everyone who made the food. Students also take turns to serve lunch to their classmates, wearing white hats and aprons, and they clean the classroom afterwards. Many nutrition experts believe this is one reason why Japan has fewer overweight children than many other countries.</p>`,
  tf: [ tf("Japanese students bring their own lunch boxes.", 1, "False."), tf("Students serve lunch to their classmates.", 0, "True."), tf("Japanese school lunches are free for all students.", 2, "Not given."), tf("Experts think school lunches may help children stay at a healthy weight.", 0, "True.") ],
  err: [ fl("There isn't <u>many</u> milk left in the fridge.", ["much"], "milk không đếm được → <b>much</b>."), fl("How much <u>bottles</u> of water do you need?", ["many bottles"], "How <b>many bottles</b>."), fl("Would you like <u>any</u> lemonade?", ["some"], "Lời mời → <b>some</b>.") ],
  ord: [ ord(["First, beat two eggs in a bowl.","Then add a little salt and pepper.","Next, heat some oil in a frying pan.","After that, pour the eggs into the pan and cook for two minutes.","Finally, serve the omelette with bread."]) ],
  dic: [ dic("Slice the beef thinly and add it to the broth.", "Slice the beef thinly and add it to the ___.", ["broth"], "<b>broth</b>."), dic("This soup is too salty for me.", "This soup is too ___ for me.", ["salty"], "<b>salty</b>.") ]
});
S.nc5e.sections[1].items[0] = fl("• Add a ___ of salt to the soup.<br>• Just a ___ of pepper, please.<br>• She added a ___ of sugar to the sauce.", ["pinch"], "a <b>pinch</b> of salt/pepper/sugar = một nhúm.");

/* ===== UNIT 6 ===== */
mk(6, "A visit to a school", "nc6", {
  odd: [ mc("Which word is the odd one out?", ["physics","biology","chemistry","library"], 3, "library là địa điểm; còn lại là môn học."),
         mc("I need to ___ an exam next week.", ["take","make","do up","give"], 0, "<b>take an exam</b>."),
         mc("Students must ___ attention in class.", ["pay","give","make","do"], 0, "<b>pay attention</b>.") ],
  three: [ fl("• The school year starts ___ September.<br>• Our classroom is ___ the second floor? No – it's ___ the building on the left.<br>• We have lunch ___ the canteen.", ["in"], "in September / in the building / in the canteen."),
           fl("• Can I ___ your pen?<br>• Students can ___ up to five books from the library.<br>• I forgot my ruler; can I ___ yours?", ["borrow"], "<b>borrow</b>.") ],
  clozeP: `<p>Phu Dong is a gifted school (1) ___ the centre of Ha Noi. To study here, students must pass a difficult entrance exam. The school has excellent facilities, including three science labs and a large library. Lessons start (2) ___ seven o'clock and finish at four. (3) ___ break time, students often play basketball or read in the library. The school is famous (4) ___ its strong maths and English teams.</p>`,
  cloze: [ fl("(1)", ["in"], "<b>in</b> the centre."), fl("(2)", ["at"], "<b>at</b> seven."), fl("(3)", ["at"], "<b>At</b> break time."), fl("(4)", ["for"], "famous <b>for</b>.") ],
  wfP: `<p>Our school has very modern (1) ___ (FACILITY). Our teachers are (2) ___ (KNOWLEDGE) and kind. Many (3) ___ (STUDY) here won prizes in national competitions. I feel very (4) ___ (PRIDE) to be a student here.</p>`,
  wf: [ fl("(1)", ["facilities"], "<b>facilities</b>."), fl("(2)", ["knowledgeable"], "<b>knowledgeable</b> = hiểu biết."), fl("(3)", ["students"], "<b>students</b>."), fl("(4)", ["proud"], "<b>proud</b>.") ],
  tfP: `<p>Eton College is one of the most famous schools in England. It was founded in 1440 by King Henry VI and has educated twenty British prime ministers. Only boys aged 13 to 18 study there, and most of them live at the school. Students still wear a traditional uniform with a black tailcoat. The school has its own theatres, a lake for rowing and even a natural history museum. Every year, about 15% of the students receive help with their fees.</p>`,
  tf: [ tf("Eton College is more than 500 years old.", 0, "1440 → True."), tf("Both boys and girls study at Eton.", 1, "<i>Only boys</i> → False."), tf("Students at Eton learn three foreign languages.", 2, "Not given."), tf("All students pay the full school fees.", 1, "15% receive help → False.") ],
  err: [ fl("We have English <u>in</u> Monday and Thursday.", ["on"], "<b>on</b> Monday."), fl("The library is opposite <u>of</u> the gym.", ["x","(bỏ)"], "opposite không có of → gõ <b>x</b>."), fl("Our school has <u>a</u> excellent library.", ["an"], "<b>an</b> excellent.") ],
  ord: [ ord(["Visitor: Excuse me, where is the science lab?","Student: It's on the second floor, next to the computer room.","Visitor: Is there a lift?","Student: Yes, it's opposite the main entrance.","Visitor: Thank you very much!"]) ],
  dic: [ dic("You must pass an entrance examination.", "You must pass an ___ examination.", ["entrance"], "<b>entrance</b>."), dic("The school has excellent facilities.", "The school has excellent ___.", ["facilities"], "<b>facilities</b>.") ]
});
S.nc6e.sections[1].items[0] = fl("• The school year starts ___ September.<br>• We have lunch ___ the canteen.<br>• My school is ___ the centre of the city.", ["in"], "in September / in the canteen / in the centre.");
})();
