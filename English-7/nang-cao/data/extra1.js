/* English 7 · BÀI NÂNG CAO MỞ RỘNG (Units 1–6)
   ncNc: Từ vựng chuyên sâu kiểu Destination (collocations · phrasal verbs · giới từ · key word transformation)
   ncNd: Nghe kiểu Cambridge A2 Key / B1 Preliminary — đoạn hội thoại do cô/em nghe bằng giọng đọc tự động của máy.
   Tất cả câu hỏi & lời thoại đều biên soạn mới. */
window.E7_SETS = window.E7_SETS || {};
var F = "f", M = "m";

/* ============ UNIT 1 ============ */
E7_SETS.nc1c = { title: "Unit 1 · Nâng cao 3: Từ vựng chuyên sâu", sub: "Collocations · phrasal verbs · giới từ · viết lại câu với từ cho sẵn", icon: "🧠", cat: "adv", time: 15, instant: true, theory: "nc1",
  sections: [
  { inst: "Chọn từ/cụm từ đúng (collocations & phrasal verbs).", items: [
    { t:"mc", q:"My brother ___ judo when he was eight and he still loves it.", o:["took up","took off","took after","took over"], a:0, e:"<b>take up</b> = bắt đầu một sở thích." },
    { t:"mc", q:"I ___ a lot of fun at the pottery class last weekend.", o:["made","had","did","got"], a:1, e:"<b>have fun</b>." },
    { t:"mc", q:"Lan ___ her free time drawing manga characters.", o:["spends","takes","passes by","uses up"], a:0, e:"<b>spend time + V-ing</b>." },
    { t:"mc", q:"Stamp collecting is a hobby that ___ a lot of patience.", o:["needs","makes","gives","does"], a:0, e:"<b>need patience</b>." },
    { t:"mc", q:"If you get bored with chess, you can ___ it up and try something new.", o:["give","put","look","pick"], a:0, e:"<b>give up</b> = từ bỏ." }
  ]},
  { inst: "Gõ giới từ thích hợp.", items: [
    { t:"fill", q:"My sister is crazy ___ K-pop dance.", a:"about", e:"be crazy <b>about</b>." },
    { t:"fill", q:"Are you good ___ making models?", a:"at", e:"be good <b>at</b>." },
    { t:"fill", q:"Nam is keen ___ collecting coins.", a:"on", e:"be keen <b>on</b>." }
  ]},
  { inst: "Viết lại câu dùng từ in hoa, không đổi từ đó (gõ phần còn thiếu, 2–4 từ).", items: [
    { t:"fill", q:"I really like gardening. (FOND) → I am ___ gardening.", a:["very fond of","really fond of","fond of"], e:"be <b>fond of</b> + V-ing." },
    { t:"fill", q:"Mai started playing the violin three years ago. (FOR) → Mai has played the violin ___ years.", a:["for three","for 3"], e:"has played … <b>for three</b> years." },
    { t:"fill", q:"Horse riding is more expensive than cycling. (AS) → Cycling is not ___ horse riding.", a:["as expensive as","so expensive as"], e:"not <b>as expensive as</b>." }
  ]}
]};
E7_SETS.nc1d = { title: "Unit 1 · Nâng cao 4: Nghe kiểu KET/PET", sub: "Nghe hội thoại · chọn đáp án · điền thông tin", icon: "🎧", cat: "adv", time: 15, instant: false, listening: true,
  sections: [
  { part: "Part 1", inst: "Nghe 4 đoạn hội thoại ngắn. Chọn câu trả lời đúng cho mỗi câu hỏi.",
    tts: [[M,"Number one. What hobby does Tom do now?"],[F,"Tom, do you still collect stamps?"],[M,"Not really. I stopped last year. And I tried painting, but it was too messy. Now I make model planes. I finished my fifth one yesterday!"],
      [M,"Number two. When is the photography club?"],[F,"Is the photography club on Monday this term?"],[M,"No, it moved. It's not on Monday or Tuesday any more. It's on Thursday after school."],
      [M,"Number three. How much is the dance course?"],[F,"The dance course is forty dollars for ten lessons."],[M,"Forty? I thought it was fifty."],[F,"It was fifty last year, but students get ten dollars off now, so you pay forty."],
      [M,"Number four. What does Lucy want for her birthday?"],[F,"Mum, for my birthday I don't want a doll or a new bike. I want a sewing kit so I can make clothes for my teddy bears."]],
    items: [
    { t:"mc", q:"1. What hobby does Tom do now?", o:["🖼️ Collecting stamps","🎨 Painting","✈️ Making model planes"], a:2, e:"\"Now I make model planes.\"" },
    { t:"mc", q:"2. When is the photography club?", o:["Monday","Tuesday","Thursday"], a:2, e:"\"It's on Thursday after school.\"" },
    { t:"mc", q:"3. How much is the dance course?", o:["$10","$40","$50"], a:1, e:"\"…so you pay forty.\"" },
    { t:"mc", q:"4. What does Lucy want for her birthday?", o:["🧸 A doll","🚲 A bike","🧵 A sewing kit"], a:2, e:"\"I want a sewing kit…\"" }
  ]},
  { part: "Part 2", inst: "Nghe thông báo về câu lạc bộ. Điền MỘT từ hoặc một con số vào mỗi chỗ trống.",
    tts: [[F,"Hello everyone. This term, our school is starting a new Board Games Club. We will meet every Wednesday in Room fifteen. That's one, five. The club starts at three thirty and finishes at five o'clock. It's free for all students, but please bring two dollars for snacks each week. Our first game will be chess, so if you have a chess board at home, please bring it. To join, write your name on the list outside the library. See you there!"]],
    passage: `<div class="form"><h4>🎲 BOARD GAMES CLUB</h4><div><span>Day:</span><b class="bl">(5)</b></div><div><span>Room:</span><b class="bl">(6)</b></div><div><span>Snack money:</span>$<b class="bl">(7)</b> a week</div><div><span>First game:</span><b class="bl">(8)</b></div><div><span>Sign up outside the:</span><b class="bl">(9)</b></div></div>`,
    items: [
    { t:"fill", q:"(5) Day: ___", a:["Wednesday","Wednesdays"], e:"\"every Wednesday\"" },
    { t:"fill", q:"(6) Room: ___", a:["15","fifteen"], e:"\"Room fifteen\"" },
    { t:"fill", q:"(7) Snack money: $___", a:["2","two"], e:"\"bring two dollars for snacks\"" },
    { t:"fill", q:"(8) First game: ___", a:["chess"], e:"\"Our first game will be chess\"" },
    { t:"fill", q:"(9) Sign up outside the ___", a:["library"], e:"\"…the list outside the library\"" }
  ]}
]};

/* ============ UNIT 2 ============ */
E7_SETS.nc2c = { title: "Unit 2 · Nâng cao 3: Từ vựng chuyên sâu", sub: "Collocations · phrasal verbs · giới từ · viết lại câu", icon: "🧠", cat: "adv", time: 15, instant: true, theory: "nc2",
  sections: [
  { inst: "Chọn từ/cụm từ đúng.", items: [
    { t:"mc", q:"You should ___ down on sweets and fizzy drinks.", o:["cut","put","take","get"], a:0, e:"<b>cut down on</b> = giảm bớt." },
    { t:"mc", q:"My dad ___ smoking two years ago, and now he feels much better.", o:["gave up","gave in","took up","put on"], a:0, e:"<b>give up</b> = bỏ (thói quen)." },
    { t:"mc", q:"I try to ___ fit by cycling to school.", o:["keep","make","do","have"], a:0, e:"<b>keep fit</b>." },
    { t:"mc", q:"Don't eat too much fast food or you will ___ weight.", o:["put on","take off","get up","turn on"], a:0, e:"<b>put on weight</b> = tăng cân." },
    { t:"mc", q:"Doctors say we should ___ at least eight hours' sleep a night.", o:["get","make","do","take"], a:0, e:"<b>get enough sleep</b>." }
  ]},
  { inst: "Gõ giới từ thích hợp.", items: [
    { t:"fill", q:"Too much sugar is bad ___ your teeth.", a:"for", e:"bad <b>for</b>." },
    { t:"fill", q:"My brother is allergic ___ peanuts.", a:"to", e:"allergic <b>to</b>." },
    { t:"fill", q:"She suffers ___ headaches when she sleeps too little.", a:"from", e:"suffer <b>from</b>." }
  ]},
  { inst: "Viết lại câu dùng từ in hoa (gõ phần còn thiếu).", items: [
    { t:"fill", q:"You shouldn't eat late at night. (BETTER) → You had ___ eat late at night.", a:["better not"], e:"had <b>better not</b> + V." },
    { t:"fill", q:"Jogging every day is good for you. (IT) → ___ good for you to jog every day.", a:["it is","it's"], e:"<b>It is</b> good for you to …" },
    { t:"fill", q:"He started doing yoga last year. (TOOK) → He ___ yoga last year.", a:["took up"], e:"<b>took up</b> yoga." }
  ]}
]};
E7_SETS.nc2d = { title: "Unit 2 · Nâng cao 4: Nghe kiểu KET/PET", sub: "Nghe hội thoại · chọn đáp án · điền thông tin", icon: "🎧", cat: "adv", time: 15, instant: false, listening: true,
  sections: [
  { part: "Part 1", inst: "Nghe 4 đoạn hội thoại. Chọn câu trả lời đúng.",
    tts: [[M,"Number one. What is wrong with the girl?"],[M,"You look tired, Mai. Have you got a headache?"],[F,"No, my head's fine. But I've got a terrible stomachache. I ate too much ice cream at the party."],
      [M,"Number two. How does Peter usually get to school?"],[F,"Do you still go to school by bus, Peter?"],[M,"Sometimes, when it rains. But I usually cycle now. It's good exercise. My sister walks because she lives near the school."],
      [M,"Number three. How many hours did Lan sleep last night?"],[F,"I usually sleep for eight hours, but last night I only slept for six because I studied for my test."],
      [M,"Number four. What will the boy drink?"],[F,"Would you like a cola?"],[M,"No, thanks. Fizzy drinks are bad for me. And I don't like milk very much. Can I just have a glass of water?"]],
    items: [
    { t:"mc", q:"1. What is wrong with Mai?", o:["🤕 A headache","🤢 A stomachache","🤧 A cold"], a:1, e:"\"I've got a terrible stomachache.\"" },
    { t:"mc", q:"2. How does Peter usually get to school?", o:["🚌 By bus","🚲 By bike","🚶 On foot"], a:1, e:"\"I usually cycle now.\"" },
    { t:"mc", q:"3. How many hours did Lan sleep last night?", o:["Six","Seven","Eight"], a:0, e:"\"last night I only slept for six\"" },
    { t:"mc", q:"4. What will the boy drink?", o:["🥤 Cola","🥛 Milk","💧 Water"], a:2, e:"\"Can I just have a glass of water?\"" }
  ]},
  { part: "Part 2", inst: "Nghe lời khuyên của bác sĩ trường học. Điền MỘT từ hoặc số.",
    tts: [[F,"Good morning, students. I'm Doctor Hanh, the school doctor. Exams are coming, so here is some advice. First, try to sleep at least eight hours every night. Second, eat breakfast every morning. A banana and a glass of milk is a good start. Third, drink lots of water, about two litres a day. And finally, take a short break every forty minutes when you study. Walk around or stretch your arms. Good luck!"]],
    passage: `<div class="form"><h4>🩺 EXAM HEALTH TIPS</h4><div><span>Sleep:</span>at least <b class="bl">(5)</b> hours</div><div><span>Breakfast idea:</span>a <b class="bl">(6)</b> and a glass of milk</div><div><span>Water:</span>about <b class="bl">(7)</b> litres a day</div><div><span>Take a break every:</span><b class="bl">(8)</b> minutes</div></div>`,
    items: [
    { t:"fill", q:"(5) Sleep at least ___ hours", a:["8","eight"], e:"\"at least eight hours\"" },
    { t:"fill", q:"(6) a ___ and a glass of milk", a:["banana"], e:"\"A banana and a glass of milk\"" },
    { t:"fill", q:"(7) about ___ litres a day", a:["2","two"], e:"\"about two litres a day\"" },
    { t:"fill", q:"(8) a break every ___ minutes", a:["40","forty"], e:"\"every forty minutes\"" }
  ]}
]};

/* ============ UNIT 3 ============ */
E7_SETS.nc3c = { title: "Unit 3 · Nâng cao 3: Từ vựng chuyên sâu", sub: "Collocations · phrasal verbs · giới từ · viết lại câu", icon: "🧠", cat: "adv", time: 15, instant: true, theory: "nc3",
  sections: [
  { inst: "Chọn từ/cụm từ đúng.", items: [
    { t:"mc", q:"Our class ___ money for children in the flooded areas.", o:["raised","rose","grew","lifted"], a:0, e:"<b>raise money</b>." },
    { t:"mc", q:"Let's ___ the rubbish on the beach this Sunday.", o:["pick up","pick out","look up","get up"], a:0, e:"<b>pick up</b> rubbish = nhặt rác." },
    { t:"mc", q:"Volunteers ___ care of elderly people at the nursing home.", o:["take","make","do","have"], a:0, e:"<b>take care of</b>." },
    { t:"mc", q:"Small actions can ___ a big difference.", o:["make","do","take","get"], a:0, e:"<b>make a difference</b>." },
    { t:"mc", q:"Our school ___ part in a tree-planting campaign last spring.", o:["took","made","did","got"], a:0, e:"<b>take part in</b>." }
  ]},
  { inst: "Gõ giới từ thích hợp.", items: [
    { t:"fill", q:"We donated books ___ a village school.", a:"to", e:"donate sth <b>to</b> sb." },
    { t:"fill", q:"Thank you ___ helping us.", a:"for", e:"thank sb <b>for</b> V-ing." },
    { t:"fill", q:"They provide food ___ homeless people.", a:"for", e:"provide sth <b>for</b> sb." }
  ]},
  { inst: "Viết lại câu dùng từ in hoa (gõ phần còn thiếu).", items: [
    { t:"fill", q:"We started the project two years ago. (SINCE) → We have worked on the project ___ 2024.", a:["since"], e:"<b>since</b> + mốc thời gian." },
    { t:"fill", q:"It rained, so we didn't go to the beach. (BECAUSE) → We didn't go to the beach ___ rained.", a:["because it"], e:"<b>because it</b> rained." },
    { t:"fill", q:"Planting trees helps the environment. (GOOD) → Planting trees is ___ the environment.", a:["good for"], e:"is <b>good for</b>." }
  ]}
]};
E7_SETS.nc3d = { title: "Unit 3 · Nâng cao 4: Nghe kiểu KET/PET", sub: "Nghe hội thoại · chọn đáp án · điền thông tin", icon: "🎧", cat: "adv", time: 15, instant: false, listening: true,
  sections: [
  { part: "Part 1", inst: "Nghe 4 đoạn hội thoại. Chọn câu trả lời đúng.",
    tts: [[M,"Number one. What did the class do at the weekend?"],[F,"Did your class plant trees at the weekend?"],[M,"We wanted to, but it rained. So we collected old books and clothes for a charity shop instead."],
      [M,"Number two. Where will the volunteers meet?"],[F,"Are we meeting at the school gate on Saturday?"],[M,"No, at the bus stop opposite the park. The bus leaves at seven."],
      [M,"Number three. How many people joined the clean-up?"],[F,"How many people came to clean the beach?"],[M,"We expected about twenty, but forty-five came! Even some tourists helped."],
      [M,"Number four. What does Hoa do at the nursing home?"],[F,"I don't cook or clean there. I read newspapers to the old people, and sometimes we play cards."]],
    items: [
    { t:"mc", q:"1. What did the class do at the weekend?", o:["🌳 Planted trees","📚 Collected books and clothes","🏖️ Cleaned the beach"], a:1, e:"\"…we collected old books and clothes for a charity shop instead.\"" },
    { t:"mc", q:"2. Where will the volunteers meet?", o:["At the school gate","At the bus stop","In the park"], a:1, e:"\"…at the bus stop opposite the park.\"" },
    { t:"mc", q:"3. How many people joined the clean-up?", o:["20","40","45"], a:2, e:"\"…forty-five came!\"" },
    { t:"mc", q:"4. What does Hoa do at the nursing home?", o:["🍲 Cooks","📰 Reads newspapers","🧹 Cleans"], a:1, e:"\"I read newspapers to the old people…\"" }
  ]},
  { part: "Part 2", inst: "Nghe thông báo về chiến dịch. Điền MỘT từ hoặc số.",
    tts: [[M,"Attention please. Our Green Saturday campaign is back! This month we will clean Hoan Kiem Lake. Meet us at six thirty in the morning on the twenty-first of March. Please wear a hat and bring a water bottle. We will give everyone free gloves and bags. After the clean-up, there will be a picnic in the park. For more information, call Mr Long."]],
    passage: `<div class="form"><h4>🌿 GREEN SATURDAY</h4><div><span>Place:</span>Hoan Kiem <b class="bl">(5)</b></div><div><span>Time:</span><b class="bl">(6)</b> a.m.</div><div><span>Date:</span><b class="bl">(7)</b> March</div><div><span>Bring:</span>a hat and a water <b class="bl">(8)</b></div><div><span>Contact:</span>Mr <b class="bl">(9)</b></div></div>`,
    items: [
    { t:"fill", q:"(5) Hoan Kiem ___", a:["Lake"], e:"\"Hoan Kiem Lake\"" },
    { t:"fill", q:"(6) Time: ___ a.m.", a:["6.30","6:30","six thirty","half past six"], e:"\"six thirty in the morning\"" },
    { t:"fill", q:"(7) Date: ___ March", a:["21","21st","twenty-first","the twenty-first"], e:"\"the twenty-first of March\"" },
    { t:"fill", q:"(8) a water ___", a:["bottle"], e:"\"bring a water bottle\"" },
    { t:"fill", q:"(9) Mr ___", a:["Long"], e:"\"call Mr Long\"" }
  ]}
]};

/* ============ UNIT 4 ============ */
E7_SETS.nc4c = { title: "Unit 4 · Nâng cao 3: Từ vựng chuyên sâu", sub: "Collocations · phrasal verbs · giới từ · viết lại câu", icon: "🧠", cat: "adv", time: 15, instant: true, theory: "nc4",
  sections: [
  { inst: "Chọn từ/cụm từ đúng.", items: [
    { t:"mc", q:"The band will ___ a concert in the park tonight.", o:["give","make","do","take"], a:0, e:"<b>give a concert</b>." },
    { t:"mc", q:"Can you ___ the music down? I'm studying.", o:["turn","take","put","get"], a:0, e:"<b>turn down</b> = vặn nhỏ." },
    { t:"mc", q:"She ___ a beautiful portrait of her grandmother.", o:["painted","composed","performed","played"], a:0, e:"<b>paint a portrait</b>." },
    { t:"mc", q:"Thousands of fans ___ up outside the theatre to buy tickets.", o:["queued","stood","lined off","waited"], a:0, e:"<b>queue up</b> = xếp hàng." },
    { t:"mc", q:"The audience ___ loudly at the end of the show.", o:["clapped","shouted out","knocked","beat"], a:0, e:"<b>clap</b> = vỗ tay." }
  ]},
  { inst: "Gõ giới từ thích hợp.", items: [
    { t:"fill", q:"My taste in music is similar ___ yours.", a:"to", e:"similar <b>to</b>." },
    { t:"fill", q:"He is famous ___ his water paintings.", a:"for", e:"famous <b>for</b>." },
    { t:"fill", q:"The song was written ___ Trinh Cong Son.", a:"by", e:"written <b>by</b>." }
  ]},
  { inst: "Viết lại câu dùng từ in hoa (gõ phần còn thiếu).", items: [
    { t:"fill", q:"Your guitar and my guitar look the same. (LIKE) → Your guitar looks ___ my guitar.", a:["like"], e:"look <b>like</b>." },
    { t:"fill", q:"The concert was more exciting than the film. (AS) → The film was not ___ the concert.", a:["as exciting as","so exciting as"], e:"not <b>as exciting as</b>." },
    { t:"fill", q:"Lan and Mai have different favourite artists. (SAME) → Lan's favourite artist is not ___ Mai's.", a:["the same as"], e:"<b>the same as</b>." }
  ]}
]};
E7_SETS.nc4d = { title: "Unit 4 · Nâng cao 4: Nghe kiểu KET/PET", sub: "Nghe hội thoại · chọn đáp án · điền thông tin", icon: "🎧", cat: "adv", time: 15, instant: false, listening: true,
  sections: [
  { part: "Part 1", inst: "Nghe 4 đoạn hội thoại. Chọn câu trả lời đúng.",
    tts: [[M,"Number one. Which instrument does Anna play?"],[M,"Anna, is that your violin?"],[F,"No, it's my sister's. I tried the violin but it was too hard. I play the piano, and I'm learning the drums too, but I'm not very good yet."],
      [M,"Number two. What time does the concert start?"],[F,"The doors open at seven, and the concert starts half an hour later."],[M,"So, half past seven. Great."],
      [M,"Number three. Where are the tickets cheapest?"],[F,"Tickets are twenty dollars at the theatre and fifteen online. But at the school office, they're only ten dollars for students."],
      [M,"Number four. What did the boy think of the exhibition?"],[M,"The paintings were OK, but the photos were the best part. I want to go back next week."]],
    items: [
    { t:"mc", q:"1. Which instrument does Anna play?", o:["🎻 Violin","🎹 Piano","🥁 Drums"], a:1, e:"\"I play the piano…\" (đang học trống nhưng chưa giỏi)" },
    { t:"mc", q:"2. What time does the concert start?", o:["7.00","7.30","8.00"], a:1, e:"\"…starts half an hour later\" → 7.30." },
    { t:"mc", q:"3. Where are the tickets cheapest?", o:["At the theatre","Online","At the school office"], a:2, e:"\"…only ten dollars for students\" ở văn phòng trường." },
    { t:"mc", q:"4. What did the boy like best?", o:["The paintings","The photos","The music"], a:1, e:"\"…the photos were the best part.\"" }
  ]},
  { part: "Part 2", inst: "Nghe giới thiệu cuộc thi. Điền MỘT từ hoặc số.",
    tts: [[F,"Do you love art? Then enter our Young Artists Competition! This year's topic is My Neighbourhood. You can send a painting or a drawing, but not a photo. Your picture must be smaller than fifty centimetres. Send it to the art room before the thirtieth of April. The winner will get a prize of two hundred dollars and their picture will be shown in the city museum."]],
    passage: `<div class="form"><h4>🎨 YOUNG ARTISTS COMPETITION</h4><div><span>Topic:</span>My <b class="bl">(5)</b></div><div><span>Size:</span>smaller than <b class="bl">(6)</b> cm</div><div><span>Deadline:</span><b class="bl">(7)</b> April</div><div><span>Prize:</span>$<b class="bl">(8)</b></div><div><span>Picture shown in the city:</span><b class="bl">(9)</b></div></div>`,
    items: [
    { t:"fill", q:"(5) My ___", a:["neighbourhood","neighborhood"], e:"\"My Neighbourhood\"" },
    { t:"fill", q:"(6) smaller than ___ cm", a:["50","fifty"], e:"\"smaller than fifty centimetres\"" },
    { t:"fill", q:"(7) ___ April", a:["30","30th","thirtieth","the thirtieth"], e:"\"before the thirtieth of April\"" },
    { t:"fill", q:"(8) $___", a:["200","two hundred"], e:"\"two hundred dollars\"" },
    { t:"fill", q:"(9) the city ___", a:["museum"], e:"\"in the city museum\"" }
  ]}
]};

/* ============ UNIT 5 ============ */
E7_SETS.nc5c = { title: "Unit 5 · Nâng cao 3: Từ vựng chuyên sâu", sub: "Collocations · phrasal verbs · giới từ · viết lại câu", icon: "🧠", cat: "adv", time: 15, instant: true, theory: "nc5",
  sections: [
  { inst: "Chọn từ/cụm từ đúng.", items: [
    { t:"mc", q:"Could you ___ the table? Dinner is ready.", o:["set","put","make","do"], a:0, e:"<b>set the table</b> = dọn bàn ăn." },
    { t:"mc", q:"We ran ___ of milk, so I made black coffee.", o:["out","off","over","away"], a:0, e:"<b>run out of</b> = hết." },
    { t:"mc", q:"I'd like a ___ of chocolate and a can of lemonade.", o:["bar","loaf","slice","carton"], a:0, e:"<b>a bar of chocolate</b>." },
    { t:"mc", q:"This soup ___ delicious! What's in it?", o:["tastes","eats","cooks","feels"], a:0, e:"<b>taste</b> + adj." },
    { t:"mc", q:"Let's ___ out tonight. I don't want to cook.", o:["eat","have","go","take"], a:0, e:"<b>eat out</b> = ăn ngoài." }
  ]},
  { inst: "Gõ giới từ thích hợp.", items: [
    { t:"fill", q:"Pho is made ___ rice noodles and beef.", a:"with", e:"made <b>with</b> (nguyên liệu)." },
    { t:"fill", q:"I'm not very keen ___ spicy food.", a:"on", e:"keen <b>on</b>." },
    { t:"fill", q:"Serve the pancakes ___ honey.", a:"with", e:"serve sth <b>with</b> sth." }
  ]},
  { inst: "Viết lại câu dùng từ in hoa (gõ phần còn thiếu).", items: [
    { t:"fill", q:"There isn't much rice left. (LITTLE) → There is only ___ rice left.", a:["a little"], e:"only <b>a little</b>." },
    { t:"fill", q:"We have no eggs. (RUN) → We have ___ of eggs.", a:["run out"], e:"have <b>run out</b> of." },
    { t:"fill", q:"What is the price of this cake? (COST) → How much ___ this cake cost?", a:["does"], e:"How much <b>does</b> … cost?" }
  ]}
]};
E7_SETS.nc5d = { title: "Unit 5 · Nâng cao 4: Nghe kiểu KET/PET", sub: "Nghe hội thoại · chọn đáp án · điền thông tin", icon: "🎧", cat: "adv", time: 15, instant: false, listening: true,
  sections: [
  { part: "Part 1", inst: "Nghe 4 đoạn hội thoại. Chọn câu trả lời đúng.",
    tts: [[M,"Number one. What will they buy for the picnic?"],[F,"We've got sandwiches and fruit. Shall we buy some cake?"],[M,"No, there's a cake at home. But we haven't got any drinks. Let's buy some orange juice."],
      [M,"Number two. How much does the boy pay?"],[M,"A bowl of noodles and a lemonade, please. How much is that?"],[F,"The noodles are thirty-five thousand and the lemonade is fifteen, so that's fifty thousand dong."],
      [M,"Number three. What is missing for the recipe?"],[F,"For the omelette we need eggs, butter and cheese. We've got eggs and cheese."],[M,"I'll go and buy some butter then."],
      [M,"Number four. Which dish does the girl order?"],[F,"I don't eat meat, so not the beef noodles. And fried fish is too oily. I'll have the vegetable fried rice, please."]],
    items: [
    { t:"mc", q:"1. What will they buy?", o:["🍰 Cake","🧃 Orange juice","🥪 Sandwiches"], a:1, e:"\"Let's buy some orange juice.\"" },
    { t:"mc", q:"2. How much does the boy pay?", o:["15,000 dong","35,000 dong","50,000 dong"], a:2, e:"\"…so that's fifty thousand dong.\"" },
    { t:"mc", q:"3. What do they need to buy?", o:["🥚 Eggs","🧀 Cheese","🧈 Butter"], a:2, e:"\"I'll go and buy some butter.\"" },
    { t:"mc", q:"4. Which dish does the girl order?", o:["🍜 Beef noodles","🐟 Fried fish","🍚 Vegetable fried rice"], a:2, e:"\"I'll have the vegetable fried rice.\"" }
  ]},
  { part: "Part 2", inst: "Nghe giới thiệu lớp nấu ăn. Điền MỘT từ hoặc số.",
    tts: [[M,"Welcome to Little Chefs! Our cooking class for teenagers is every Saturday morning from nine to eleven. In the first lesson, you will learn how to make spring rolls. The class costs one hundred and twenty thousand dong each time, and we give you all the ingredients. Please bring an apron and a box to take your food home. The class is on the second floor of the Green Market building."]],
    passage: `<div class="form"><h4>👩‍🍳 LITTLE CHEFS</h4><div><span>Day:</span><b class="bl">(5)</b> morning</div><div><span>First dish:</span>spring <b class="bl">(6)</b></div><div><span>Price:</span><b class="bl">(7)</b> thousand dong</div><div><span>Bring:</span>an apron and a <b class="bl">(8)</b></div><div><span>Floor:</span><b class="bl">(9)</b></div></div>`,
    items: [
    { t:"fill", q:"(5) ___ morning", a:["Saturday","Saturdays"], e:"\"every Saturday morning\"" },
    { t:"fill", q:"(6) spring ___", a:["rolls","roll"], e:"\"spring rolls\"" },
    { t:"fill", q:"(7) ___ thousand dong", a:["120","one hundred and twenty","one hundred twenty"], e:"\"one hundred and twenty thousand dong\"" },
    { t:"fill", q:"(8) an apron and a ___", a:["box"], e:"\"…and a box to take your food home\"" },
    { t:"fill", q:"(9) Floor: ___", a:["second","2nd","2"], e:"\"on the second floor\"" }
  ]}
]};

/* ============ UNIT 6 ============ */
E7_SETS.nc6c = { title: "Unit 6 · Nâng cao 3: Từ vựng chuyên sâu", sub: "Collocations · phrasal verbs · giới từ · viết lại câu", icon: "🧠", cat: "adv", time: 15, instant: true, theory: "nc6",
  sections: [
  { inst: "Chọn từ/cụm từ đúng.", items: [
    { t:"mc", q:"I need to ___ a word in the dictionary.", o:["look up","look after","look for","look at"], a:0, e:"<b>look up</b> = tra (từ điển)." },
    { t:"mc", q:"Please ___ your homework before Friday.", o:["hand in","hand out","give up","take in"], a:0, e:"<b>hand in</b> = nộp." },
    { t:"mc", q:"Tom ___ his English test and got 9 points.", o:["passed","succeeded","won","failed in"], a:0, e:"<b>pass a test</b>." },
    { t:"mc", q:"I always ___ notes during history lessons.", o:["take","make","do","write up"], a:0, e:"<b>take notes</b>." },
    { t:"mc", q:"The teacher asked us to ___ in groups of four.", o:["work","make","do","play"], a:0, e:"<b>work in groups</b>." }
  ]},
  { inst: "Gõ giới từ thích hợp.", items: [
    { t:"fill", q:"Mai is very good ___ physics.", a:"at", e:"good <b>at</b>." },
    { t:"fill", q:"Students are proud ___ their school.", a:"of", e:"proud <b>of</b>." },
    { t:"fill", q:"We will learn ___ the history of our school.", a:"about", e:"learn <b>about</b>." }
  ]},
  { inst: "Viết lại câu dùng từ in hoa (gõ phần còn thiếu).", items: [
    { t:"fill", q:"The library is behind the gym. (FRONT) → The gym is ___ the library.", a:["in front of"], e:"<b>in front of</b>." },
    { t:"fill", q:"Our school has three science labs. (THERE) → ___ three science labs in our school.", a:["there are"], e:"<b>There are</b> …" },
    { t:"fill", q:"You must pass an exam to study here. (UNLESS) → You can't study here ___ an exam.", a:["unless you pass"], e:"<b>unless you pass</b> = nếu không đỗ." }
  ]}
]};
E7_SETS.nc6d = { title: "Unit 6 · Nâng cao 4: Nghe kiểu KET/PET", sub: "Nghe hội thoại · chọn đáp án · điền thông tin", icon: "🎧", cat: "adv", time: 15, instant: false, listening: true,
  sections: [
  { part: "Part 1", inst: "Nghe 4 đoạn hội thoại. Chọn câu trả lời đúng.",
    tts: [[M,"Number one. Which subject does the girl like best?"],[M,"Do you still love maths, Hoa?"],[F,"It's OK. History is interesting too. But biology is my favourite. We do experiments every week."],
      [M,"Number two. Where is the headmaster's office?"],[F,"Excuse me, where's the headmaster's office? Is it next to the library?"],[M,"No, the library's on the first floor. His office is on the ground floor, opposite the canteen."],
      [M,"Number three. When is the school trip?"],[F,"Is our school trip on the fifteenth of October?"],[M,"It was, but they changed it. It's on the twenty-second now."],
      [M,"Number four. What does the boy need to bring tomorrow?"],[F,"For the art lesson tomorrow, you don't need paper. The teacher has some. Just bring your pencils and a ruler."]],
    items: [
    { t:"mc", q:"1. Which subject does Hoa like best?", o:["➗ Maths","🏛️ History","🧬 Biology"], a:2, e:"\"…biology is my favourite.\"" },
    { t:"mc", q:"2. Where is the headmaster's office?", o:["Next to the library","On the first floor","Opposite the canteen"], a:2, e:"\"…on the ground floor, opposite the canteen.\"" },
    { t:"mc", q:"3. When is the school trip?", o:["15th October","22nd October","25th October"], a:1, e:"\"It's on the twenty-second now.\"" },
    { t:"mc", q:"4. What does the boy need to bring?", o:["📄 Paper","✏️ Pencils and a ruler","🎨 Paints"], a:1, e:"\"Just bring your pencils and a ruler.\"" }
  ]},
  { part: "Part 2", inst: "Nghe giới thiệu ngày mở cửa của trường. Điền MỘT từ hoặc số.",
    tts: [[F,"Welcome to Sunrise School's Open Day. It is on Sunday, the ninth of November. The doors open at eight fifteen. Visitors can see our new swimming pool and our three science labs. At ten o'clock, there will be a music show in the hall. Lunch will be in the canteen, and it costs thirty thousand dong. Parking is behind the gym."]],
    passage: `<div class="form"><h4>🏫 OPEN DAY</h4><div><span>Date:</span>Sunday, <b class="bl">(5)</b> November</div><div><span>Doors open:</span><b class="bl">(6)</b></div><div><span>New:</span>swimming <b class="bl">(7)</b></div><div><span>10 o'clock:</span>music show in the <b class="bl">(8)</b></div><div><span>Parking:</span>behind the <b class="bl">(9)</b></div></div>`,
    items: [
    { t:"fill", q:"(5) Sunday, ___ November", a:["9","9th","ninth","the ninth"], e:"\"the ninth of November\"" },
    { t:"fill", q:"(6) Doors open: ___", a:["8.15","8:15","eight fifteen","quarter past eight","a quarter past eight"], e:"\"eight fifteen\"" },
    { t:"fill", q:"(7) swimming ___", a:["pool"], e:"\"our new swimming pool\"" },
    { t:"fill", q:"(8) in the ___", a:["hall"], e:"\"a music show in the hall\"" },
    { t:"fill", q:"(9) behind the ___", a:["gym"], e:"\"Parking is behind the gym.\"" }
  ]}
]};
