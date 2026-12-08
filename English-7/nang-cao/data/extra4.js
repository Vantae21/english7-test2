/* English 7 · NÂNG CAO 5 – THỬ THÁCH B1 (Units 7–12) – cùng 8 dạng bài như extra3.js */
(function(){
const S = window.E7_SETS = window.E7_SETS || {};
const mc = (q, o, a, e) => ({ t:"mc", q, o, a, e }), fl = (q, a, e) => ({ t:"fill", q, a, e }), TF = ["True","False","Not given"];
const tf = (q, a, e) => ({ t:"mc", q, o: TF, a, e }), ord = (parts, e) => ({ t:"order", parts, a: parts.join(" "), e: e || "" }), dic = (say, q, a, e) => ({ t:"fill", say, q, a, e });
const SEC = {
  odd: "Chọn đáp án đúng (từ khác nhóm · cụm từ cố định).", three: "Tìm MỘT từ phù hợp với cả ba câu.", cloze: "Điền MỘT từ thích hợp vào mỗi chỗ trống (không có gợi ý).",
  wf: "Điền dạng đúng của từ trong ngoặc vào đoạn văn.", tf: "Đọc đoạn văn. Chọn <b>True</b> (đúng), <b>False</b> (sai) hoặc <b>Not given</b> (bài không nói đến).",
  err: "Mỗi câu có MỘT lỗi sai (gạch chân). Gõ lại từ/cụm từ đúng để thay thế (nếu phải bỏ từ đó, gõ <b>x</b>).", ord: "Sắp xếp các câu thành đoạn hội thoại / đoạn văn hợp lý.", dic: "Bấm 🔊 Nghe, rồi gõ từ còn thiếu (đúng chính tả)." };
const mk = (u, x) => (S["nc" + u + "e"] = { title: `Unit ${u} · Nâng cao 5: Thử thách B1`, sub: "8 dạng bài · open cloze · True/False/Not given · sửa lỗi · nghe chính tả", icon: "🏅", cat: "adv", time: 25, instant: false, theory: "nc" + u,
  sections: [ { inst: SEC.odd, items: x.odd }, { inst: SEC.three, items: x.three }, { inst: SEC.cloze, passage: x.clozeP, items: x.cloze }, { inst: SEC.wf, passage: x.wfP, items: x.wf },
    { inst: SEC.tf, passage: x.tfP, items: x.tf }, { inst: SEC.err, items: x.err }, { inst: SEC.ord, items: x.ord }, { inst: SEC.dic, items: x.dic } ] });

/* ===== UNIT 7 · Traffic ===== */
mk(7, {
  odd: [ mc("Which word is the odd one out?", ["pavement","zebra crossing","traffic light","seat belt"], 3, "seat belt ở trong xe; còn lại thuộc về đường phố."),
         mc("Drivers must ___ the traffic rules.", ["obey","follow up","keep up","take"], 0, "<b>obey</b> the rules."),
         mc("We got stuck in a traffic ___ for an hour.", ["jam","crowd","block","line"], 0, "<b>traffic jam</b>.") ],
  three: [ fl("• Don't ___ the road when the light is red.<br>• The bridge ___es the river.<br>• Please ___ out the wrong answers.", ["cross"], "cross the road / crosses the river / cross out."),
           fl("• It's about two kilometres ___ my house to school.<br>• Bicycles are different ___ motorbikes.<br>• He comes ___ Da Nang.", ["from"], "from … to / different from / come from.") ],
  clozeP: `<p>Ho Chi Minh City has more than eight million motorbikes. During rush hour, the roads are so crowded (1) ___ it can take an hour to travel five kilometres. The city is building a metro system to solve (2) ___ problem. The first line opened in 2024, and many people now use it (3) ___ of riding their motorbikes. In the future, the city hopes that people will not need (4) ___ drive into the centre.</p>`,
  cloze: [ fl("(1)", ["that"], "so … <b>that</b>."), fl("(2)", ["this","the"], "<b>this</b> problem."), fl("(3)", ["instead"], "<b>instead</b> of."), fl("(4)", ["to"], "need <b>to</b> + V.") ],
  wfP: `<p>Road (1) ___ (SAFE) is very important. Every year, many accidents happen because drivers are (2) ___ (CARE) or drive too fast. Riding a motorbike without a helmet is (3) ___ (DANGER). We should always obey the rules and drive (4) ___ (CAREFUL).</p>`,
  wf: [ fl("(1)", ["safety"], "<b>safety</b>."), fl("(2)", ["careless"], "nghĩa tiêu cực → <b>careless</b>."), fl("(3)", ["dangerous"], "<b>dangerous</b>."), fl("(4)", ["carefully"], "drive + adv → <b>carefully</b>.") ],
  tfP: `<p>Amsterdam, in the Netherlands, is often called the cycling capital of the world. There are more bicycles than people in the city, and about 60% of trips in the city centre are made by bike. The city has more than 500 kilometres of cycle lanes, and traffic lights for bikes. Children learn to cycle safely at school and take a cycling test when they are about eleven. However, the city has one big problem: there is not enough space to park all the bikes, so it has built an underground bike park for 7,000 bicycles near the central station.</p>`,
  tf: [ tf("There are fewer bikes than people in Amsterdam.", 1, "<i>more bicycles than people</i> → False."), tf("Children in Amsterdam take a cycling test at school.", 0, "True."), tf("Cycling in Amsterdam is free for students.", 2, "Not given."), tf("Finding a place to park a bike can be difficult.", 0, "<i>not enough space to park</i> → True.") ],
  err: [ fl("It is about 3 kilometres <u>to</u> my house to the market.", ["from"], "It is … <b>from</b> A to B."), fl("How far <u>does</u> it from here to the station?", ["is"], "How far <b>is</b> it…"), fl("You <u>should</u> not ride on the pavement. It's against the law.", ["must"], "Luật cấm → <b>must not</b>; gõ <b>must</b>.") ],
  ord: [ ord(["A: How do you usually get to school?","B: I used to go by bus, but now I cycle.","A: Why did you change?","B: The bus was often late because of traffic jams.","A: Cycling is healthier too!"]) ],
  dic: [ dic("Always wear a helmet when you ride a motorbike.", "Always wear a ___ when you ride a motorbike.", ["helmet"], "<b>helmet</b>."), dic("Walk on the pavement, not on the road.", "Walk on the ___, not on the road.", ["pavement"], "<b>pavement</b>.") ]
});

/* ===== UNIT 8 · Films ===== */
mk(8, {
  odd: [ mc("Which word is the odd one out?", ["comedy","horror","documentary","director"], 3, "director là người; còn lại là thể loại phim."),
         mc("The film was so ___ that I fell asleep.", ["boring","bored","bore","boredom"], 0, "Tính chất của phim → <b>boring</b>."),
         mc("The film ___ place in London in the 1900s.", ["takes","makes","has","gets"], 0, "<b>take place</b>.") ],
  three: [ fl("• Who ___ the main role in that film?<br>• The children ___ football after school.<br>• Which instrument do you ___?", ["plays","played","play"], "play a role / play football / play an instrument."),
           fl("• The ___ of the film was very exciting.<br>• I lost the ___ of the story halfway through.<br>• The ___ is about a boy who can fly.", ["plot"], "<b>plot</b> = cốt truyện.") ],
  clozeP: `<p>Have you seen "Coco"? It's an animated film about a boy (1) ___ dream is to become a musician. (2) ___ his family has banned music, he follows his dream and travels to the Land of the Dead. The film is funny, (3) ___ it also makes many people cry. It won two Oscars in 2018. I think it is one of the (4) ___ animated films ever made.</p>`,
  cloze: [ fl("(1)", ["whose"], "a boy <b>whose</b> dream … (nâng cao)."), fl("(2)", ["although","though"], "Mặc dù → <b>Although</b>."), fl("(3)", ["but"], "<b>but</b>."), fl("(4)", ["best","greatest"], "one of the <b>best</b>.") ],
  wfP: `<p>Last night I watched a horror film. It was really (1) ___ (FRIGHTEN). The (2) ___ (ACT) were excellent, and the special effects were (3) ___ (AMAZE). However, I was so (4) ___ (TERRIFY) that I couldn't sleep afterwards!</p>`,
  wf: [ fl("(1)", ["frightening"], "<b>frightening</b>."), fl("(2)", ["actors"], "<b>actors</b>."), fl("(3)", ["amazing"], "<b>amazing</b>."), fl("(4)", ["terrified"], "Cảm xúc người → <b>terrified</b>.") ],
  tfP: `<p>"Bố già" (Dad, I'm Sorry) is a Vietnamese comedy-drama from 2021. It tells the story of Sang, a kind but messy father who lives with his family in a small alley in Ho Chi Minh City, and his son Quan, a young YouTuber. The two often argue because they see life differently. The film was directed by Tran Thanh, who also played the father. It earned more than 400 billion dong, which made it one of the most successful Vietnamese films at that time. Many viewers said it made them think about their own parents.</p>`,
  tf: [ tf("The film is a horror film.", 1, "comedy-drama → False."), tf("The director also acted in the film.", 0, "Tran Thanh directed and played the father → True."), tf("The film was shown in American cinemas.", 2, "Not given."), tf("The father and son always agree with each other.", 1, "<i>often argue</i> → False.") ],
  err: [ fl("<u>Despite</u> the film was long, we enjoyed it.", ["although","though"], "Despite + N; mệnh đề → <b>Although</b>."), fl("Although it rained heavily, <u>but</u> we went to the cinema.", ["x","(bỏ)"], "Although không đi với but → gõ <b>x</b>."), fl("The ending was very <u>surprised</u>.", ["surprising"], "<b>surprising</b>.") ],
  ord: [ ord(["A: Shall we go to the cinema tonight?","B: Good idea. What's on?","A: There's a new science fiction film. People say it's gripping.","B: Great! What time does it start?","A: At 8 p.m. I'll book the tickets online."]) ],
  dic: [ dic("The special effects were really impressive.", "The special ___ were really impressive.", ["effects"], "<b>effects</b>."), dic("It's a gripping documentary about the ocean.", "It's a gripping ___ about the ocean.", ["documentary"], "<b>documentary</b>.") ]
});

/* ===== UNIT 9 · Festivals around the world ===== */
mk(9, {
  odd: [ mc("Which word is the odd one out?", ["parade","fireworks","costume","harvest"], 3, "harvest (mùa gặt) không phải hoạt động lễ hội."),
         mc("People ___ Easter by painting eggs.", ["celebrate","enjoy","hold","join"], 0, "<b>celebrate</b> a festival."),
         mc("The festival is held ___ the first full moon of the year.", ["on","in","at","by"], 0, "<b>on</b> + ngày cụ thể.") ],
  three: [ fl("• The town ___ a music festival every summer.<br>• She ___ her baby in her arms.<br>• The meeting was ___ in the main hall.", ["holds","held"], "hold a festival / hold a baby / be held."),
           fl("• Children wear colourful ___s at Halloween.<br>• The ___ of living in the city is high.<br>• What does it ___ to go to the festival?", ["cost","costume"], "Đáp án chuẩn: <b>cost</b> chỉ hợp câu 2–3; xem bản thay thế bên dưới.") ],
  clozeP: `<p>La Tomatina is a festival (1) ___ takes place in Buñol, Spain, every August. On the last Wednesday of the month, thousands of people throw tomatoes (2) ___ each other in the streets. The tomato fight lasts for (3) ___ hour. After that, fire trucks wash the streets. Surprisingly, the town becomes very clean (4) ___ the tomato juice contains acid.</p>`,
  cloze: [ fl("(1)", ["that","which"], "a festival <b>that</b> takes place."), fl("(2)", ["at"], "throw … <b>at</b> sb."), fl("(3)", ["an","one"], "<b>an</b> hour."), fl("(4)", ["because","as","since"], "<b>because</b>.") ],
  wfP: `<p>Diwali is the most important (1) ___ (CELEBRATE) for Hindus. It is a festival of lights. People decorate their houses with (2) ___ (COLOUR) lamps and enjoy (3) ___ (TRADITION) sweets. The festival is (4) ___ (SPECTACLE) at night, when fireworks light up the sky.</p>`,
  wf: [ fl("(1)", ["celebration"], "<b>celebration</b>."), fl("(2)", ["colourful","colorful"], "<b>colourful</b>."), fl("(3)", ["traditional"], "<b>traditional</b>."), fl("(4)", ["spectacular"], "<b>spectacular</b>.") ],
  tfP: `<p>The Harbin Ice and Snow Festival in north-east China is one of the largest winter festivals in the world. It started in 1985 and now runs from early January to late February. Workers cut huge blocks of ice from the frozen Songhua River and use them to build palaces, castles and even copies of famous buildings. At night, coloured lights inside the ice make the city glow. Temperatures can fall to minus 30°C, so visitors must wear very warm clothes. Every year, millions of tourists come to see it.</p>`,
  tf: [ tf("The festival takes place in summer.", 1, "January–February → False."), tf("The ice comes from a river.", 0, "True."), tf("The festival is free for children.", 2, "Not given."), tf("Visitors need warm clothes.", 0, "True.") ],
  err: [ fl("The festival <u>is hold</u> every year in March.", ["is held"], "Bị động → <b>is held</b>."), fl("Lanterns <u>are make</u> of paper and bamboo.", ["are made"], "<b>are made</b>."), fl("Christmas is celebrated <u>in</u> 25th December.", ["on"], "<b>on</b> + ngày.") ],
  ord: [ ord(["A: Which festival did you go to last year?","B: The Hoi An Lantern Festival.","A: What did you do there?","B: We floated lanterns on the river and watched a lion dance.","A: That sounds wonderful!"]) ],
  dic: [ dic("The parade was the highlight of the festival.", "The ___ was the highlight of the festival.", ["parade"], "<b>parade</b>."), dic("People decorate their homes with lanterns.", "People ___ their homes with lanterns.", ["decorate"], "<b>decorate</b>.") ]
});
S.nc9e.sections[1].items[1] = fl("• The ___ of the festival is to thank the gods for the harvest.<br>• What's the ___ of your visit?<br>• He broke the window on ___. It wasn't an accident.", ["purpose"], "<b>purpose</b> (mục đích) / on purpose (cố ý).");

/* ===== UNIT 10 · Energy sources ===== */
mk(10, {
  odd: [ mc("Which word is the odd one out?", ["solar","wind","hydro","coal"], 3, "coal là năng lượng không tái tạo."),
         mc("Please ___ off the lights when you leave the room.", ["turn","make","take","put"], 0, "<b>turn off</b>."),
         mc("We are ___ out of fossil fuels.", ["running","going","taking","making"], 0, "<b>run out of</b>.") ],
  three: [ fl("• Solar panels ___ energy from the sun.<br>• Did you ___ the 7 o'clock bus?<br>• The police ___ the thief.", ["catch","catches","caught"], "catch sunlight/energy / catch the bus / catch a thief."),
           fl("• We should ___ energy by using LED bulbs.<br>• The goalkeeper made a great ___.<br>• I'm trying to ___ money for a new bike.", ["save"], "save energy / a save / save money.") ],
  clozeP: `<p>Iceland is a small country, but it produces almost (1) ___ its electricity from renewable sources. (2) ___ is because the island has many volcanoes and hot springs. People use the heat from (3) ___ the ground to warm their homes and even to grow vegetables in greenhouses. As a result, Iceland has (4) ___ of the cleanest air in the world.</p>`,
  cloze: [ fl("(1)", ["all"], "almost <b>all</b>."), fl("(2)", ["this","that"], "<b>This</b> is because…"), fl("(3)", ["under","beneath","below"], "<b>under</b> the ground."), fl("(4)", ["some"], "<b>some</b> of the cleanest.") ],
  wfP: `<p>Fossil fuels are (1) ___ (RENEW) – once we use them, they are gone. They also cause air (2) ___ (POLLUTE). Many countries are turning to (3) ___ (ALTERNATE) sources such as wind and solar power, which are clean and (4) ___ (LIMIT).</p>`,
  wf: [ fl("(1)", ["non-renewable","nonrenewable"], "Nghĩa phủ định → <b>non-renewable</b>."), fl("(2)", ["pollution"], "<b>pollution</b>."), fl("(3)", ["alternative"], "<b>alternative</b>."), fl("(4)", ["unlimited"], "Ý: vô tận → <b>unlimited</b>.") ],
  tfP: `<p>In 2019, students at a secondary school in Da Nang started an energy-saving project. They checked how much electricity each classroom used and found that many fans and lights were left on during break time. They made posters and chose two "energy monitors" in each class to switch everything off. After three months, the school's electricity bill fell by 20%. The headteacher used the money saved to buy new books for the library. The students now want to install solar panels on the roof.</p>`,
  tf: [ tf("The students found that lights were often left on.", 0, "True."), tf("The electricity bill fell by more than a quarter.", 1, "20% < 25% → False."), tf("The money saved was spent on library books.", 0, "True."), tf("The school has already installed solar panels.", 1, "<i>now want to install</i> → chưa có → False.") ],
  err: [ fl("We <u>are use</u> more solar energy these days.", ["are using"], "Hiện tại tiếp diễn → <b>are using</b>."), fl("Look! The wind turbines <u>turn</u> very fast now.", ["are turning"], "Look!/now → <b>are turning</b>."), fl("Nuclear energy is <u>danger</u>.", ["dangerous"], "<b>dangerous</b>.") ],
  ord: [ ord(["First, the sun shines on the solar panels.","Then the panels change sunlight into electricity.","Next, the electricity is stored in batteries.","Finally, people use it to power their homes at night."]) ],
  dic: [ dic("Wind power is clean and renewable.", "Wind power is clean and ___.", ["renewable"], "<b>renewable</b>."), dic("Hydro power uses the energy of running water.", "___ power uses the energy of running water.", ["hydro"], "<b>Hydro</b>.") ]
});

/* ===== UNIT 11 · Travelling in the future ===== */
mk(11, {
  odd: [ mc("Which word is the odd one out?", ["hyperloop","skytrain","driverless car","pilot"], 3, "pilot là người; còn lại là phương tiện."),
         mc("Flying cars will help us avoid traffic ___.", ["jams","crowds","rush","blocks"], 0, "<b>traffic jams</b>."),
         mc("In the future, people ___ travel by teleporter.", ["might","must","should","have to"], 0, "Dự đoán khả năng → <b>might</b>.") ],
  three: [ fl("• This car ___s on electricity.<br>• I ___ every morning in the park.<br>• Who will ___ the company after he retires?", ["run"], "runs on / run / run the company."),
           fl("• The bus is ___ of passengers.<br>• I'm ___; I can't eat any more.<br>• Write your ___ name here.", ["full"], "full of / I'm full / full name.") ],
  clozeP: `<p>Imagine travelling from Ha Noi to Ho Chi Minh City in just one hour! This (1) ___ be possible with the hyperloop. Passengers will sit in a pod which moves through a tube at more (2) ___ 1,000 kilometres per hour. Because there is almost no air in the tube, the pod uses very (3) ___ energy. However, building a hyperloop is very expensive, so we will have to wait many years (4) ___ we can use one.</p>`,
  cloze: [ fl("(1)", ["will","might","may","could"], "<b>will/might</b> be possible."), fl("(2)", ["than"], "more <b>than</b>."), fl("(3)", ["little"], "very <b>little</b> energy."), fl("(4)", ["before","until"], "<b>before</b> we can use one.") ],
  wfP: `<p>Driverless cars are becoming more (1) ___ (POPULARITY). They are (2) ___ (ECONOMY) because they use less fuel. Some people think they are (3) ___ (SAFE) than cars with human drivers, but others feel (4) ___ (COMFORT) letting a computer drive.</p>`,
  wf: [ fl("(1)", ["popular"], "<b>popular</b>."), fl("(2)", ["economical"], "tiết kiệm → <b>economical</b>."), fl("(3)", ["safer"], "so sánh hơn → <b>safer</b>."), fl("(4)", ["uncomfortable"], "<b>uncomfortable</b>.") ],
  tfP: `<p>In 2023, a company in Dubai tested its first flying taxi. The taxi looks like a large drone with two seats and eighteen small propellers. It can fly for about 30 minutes on one battery charge and does not need a pilot – passengers just choose their destination on a screen. The company says the taxis will be quiet and will not pollute the air. The city plans to open several "vertiports", where people can get on and off the taxis. Tickets are expected to cost about the same as a luxury car ride.</p>`,
  tf: [ tf("The flying taxi has two seats.", 0, "True."), tf("A pilot must fly the taxi.", 1, "<i>does not need a pilot</i> → False."), tf("The taxi can fly for several hours without charging.", 1, "about 30 minutes → False."), tf("Flying taxis are already used in Ha Noi.", 2, "Not given.") ],
  err: [ fl("In 2050, people <u>travel</u> by flying cars.", ["will travel"], "Tương lai → <b>will travel</b>."), fl("Bullet trains will <u>to be</u> faster than planes.", ["be"], "will + V nguyên mẫu → <b>be</b>."), fl("The car <u>who</u> drives itself is very expensive.", ["which","that"], "Vật → <b>which/that</b>.") ],
  ord: [ ord(["A: How do you think we'll travel in 2050?","B: I think we'll use flying cars.","A: Won't they be dangerous?","B: Not really. They'll be controlled by computers, so there won't be many accidents."]) ],
  dic: [ dic("The hyperloop will be eco-friendly.", "The hyperloop will be ___.", ["eco-friendly","eco friendly","ecofriendly"], "<b>eco-friendly</b>."), dic("Driverless cars can reduce traffic accidents.", "Driverless cars can ___ traffic accidents.", ["reduce"], "<b>reduce</b>.") ]
});

/* ===== UNIT 12 · English-speaking countries ===== */
mk(12, {
  odd: [ mc("Which word is the odd one out?", ["Canada","Australia","New Zealand","Brazil"], 3, "Brazil không dùng tiếng Anh làm ngôn ngữ chính."),
         mc("The castle is a famous tourist ___ in Scotland.", ["attraction","attractive","attract","attracted"], 0, "<b>tourist attraction</b>."),
         mc("Kangaroos are ___ to Australia.", ["native","home","local","own"], 0, "be <b>native</b> to."),
  ],
  three: [ fl("• English is the ___ language of more than 50 countries.<br>• This is an ___ document from the government.<br>• The ___ opening of the bridge is next week.", ["official"], "<b>official</b>."),
           fl("• Can you ___ me the way to the museum?<br>• Don't ___ anyone my secret!<br>• Can you ___ the difference between the twins?", ["tell"], "tell sb the way / tell a secret / tell the difference.") ],
  clozeP: `<p>New Zealand is a country (1) ___ two main islands in the Pacific Ocean. It is famous (2) ___ its beautiful mountains, lakes and beaches. The native people of New Zealand are the Māori. Today, both English and Māori are official languages. Many tourists visit the country to try adventure sports, (3) ___ as bungee jumping. New Zealand also has more sheep (4) ___ people!</p>`,
  cloze: [ fl("(1)", ["with"], "a country <b>with</b> two islands."), fl("(2)", ["for"], "famous <b>for</b>."), fl("(3)", ["such"], "<b>such</b> as."), fl("(4)", ["than"], "more … <b>than</b>.") ],
  wfP: `<p>Scotland is famous for its (1) ___ (BREATH) scenery. Its capital, Edinburgh, attracts millions of (2) ___ (VISIT) every year. The people there are very (3) ___ (FRIEND), and the city has a (4) ___ (HISTORY) castle on a hill.</p>`,
  wf: [ fl("(1)", ["breathtaking"], "<b>breathtaking</b>."), fl("(2)", ["visitors"], "<b>visitors</b>."), fl("(3)", ["friendly"], "<b>friendly</b>."), fl("(4)", ["historic","historical"], "<b>historic</b>.") ],
  tfP: `<p>Canada is the second largest country in the world, but it has only about 40 million people. Most Canadians live in the south, near the border with the USA, because the north is very cold. Canada has two official languages: English and French. In the province of Quebec, most people speak French as their first language. Canada is famous for its maple trees – a red maple leaf is on its national flag – and for ice hockey, which many people call the national winter sport.</p>`,
  tf: [ tf("Canada is the largest country in the world.", 1, "second largest → False."), tf("Most Canadians live in the north.", 1, "Most live in the south → False."), tf("French is an official language in Canada.", 0, "True."), tf("Ice hockey was invented in Quebec.", 2, "Not given.") ],
  err: [ fl("Australia is <u>a</u> largest English-speaking country in the Southern Hemisphere.", ["the"], "so sánh nhất → <b>the</b>."), fl("<u>How many</u> is the population of the UK?", ["what"], "<b>What</b> is the population…"), fl("Sydney is famous <u>about</u> its Opera House.", ["for"], "famous <b>for</b>.") ],
  ord: [ ord(["A: Have you ever been to an English-speaking country?","B: Yes, I went to Australia last summer.","A: What was it like?","B: Amazing! I saw kangaroos and visited the Sydney Opera House.","A: I hope I can go there one day."]) ],
  dic: [ dic("The capital of Australia is Canberra.", "The capital of Australia is ___.", ["canberra"], "<b>Canberra</b>."), dic("Scotland has many ancient castles.", "Scotland has many ___ castles.", ["ancient"], "<b>ancient</b>.") ]
});
})();
