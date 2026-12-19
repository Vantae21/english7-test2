// Confusing words & false friends 2 — ngân hàng câu hỏi
// b: câu trong sách (book), e: câu luyện thêm (extra)
// Mỗi câu: [câu có "___", đáp án đúng, (tùy chọn) danh sách lựa chọn riêng]
const PAIRS_CW2 = [
  { id: 1, words: ["job", "work"],
    note: "<b>job</b> (n, đếm được): một công việc, một nghề cụ thể — a job, get a job, a decent job.<br><b>work</b> (n, không đếm được): công việc, việc làm nói chung — go to work, have a lot of work, <i>be out of work</i> (thất nghiệp). KHÔNG nói “a work”.",
    b: [["Everybody has the right to a decent ___ with good pay.", "job"],
        ["During the economic recession, a lot of people found themselves out of ___.", "work"]],
    e: [["She's looking for a part-time ___ in a café.", "job"],
        ["I have a lot of ___ to do this weekend.", "work"],
        ["He goes to ___ by bus every day.", "work"],
        ["My brother has just got a new ___ as a software engineer.", "job"],
        ["After the factory closed, hundreds of people were out of ___.", "work"]] },

  { id: 2, words: ["lay", "lie"],
    note: "<b>lie</b> (v, nội động từ; lie – lay – lain, lying): nằm — lie down, lie in bed.<br><b>lay</b> (v, ngoại động từ, cần tân ngữ; lay – laid – laid): đặt, để cái gì nằm xuống — lay sth on/down, lay the table, lay eggs.<br>⚠️ Bẫy: quá khứ của <i>lie</i> là <i>lay</i>!",
    b: [["If you're suffering from dehydration, you should drink plenty of water and sit or ___ down for a while.", "lie"],
        ["Before you begin the experiment, you should ___ a large plastic sheet on the ground.", "lay"]],
    e: [["I'm really tired. I think I'll ___ down for an hour.", "lie"],
        ["Please ___ the books on the table carefully.", "lay"],
        ["Don't ___ in the sun for too long without sunscreen.", "lie"],
        ["Hens ___ eggs almost every day.", "lay"],
        ["She ___ the baby gently in its cot last night.", "laid", ["laid", "lay"]]] },

  { id: 3, words: ["look at", "watch"],
    note: "<b>look at</b>: nhìn vào (vật đứng yên); xem xét, cân nhắc một vấn đề — look at a photo, look at the problem.<br><b>watch</b>: theo dõi, xem (thứ đang chuyển động hoặc thay đổi theo thời gian) — watch TV, watch a match, watch the situation.",
    b: [["We need to ___ the situation carefully over the next few weeks and see how things develop.", "watch"],
        ["We need to ___ the problem carefully and decide if there is anything we can do about it.", "look at"]],
    e: [["___ this photo — it's me when I was five!", "look at"],
        ["We stayed up late to ___ the football match.", "watch"],
        ["Doctors will ___ her condition closely overnight.", "watch"],
        ["Could you ___ my essay and tell me what you think?", "look at"]] },

  { id: 4, words: ["loose", "lose"],
    note: "<b>loose</b> (adj) /luːs/: lỏng, rời, không chặt — loose soil, a loose tooth, loose clothes.<br><b>lose</b> (v) /luːz/: mất; thua — lose a game, lose your keys, lose weight.",
    b: [["Some people are very competitive and hate to ___ a game or competition.", "lose"],
        ["The surface is mainly composed of ___ soil and small stones.", "loose"]],
    e: [["If you don't revise, you'll ___ marks in the exam.", "lose"],
        ["These jeans are too ___; I need a belt.", "loose"],
        ["My little sister has a ___ tooth.", "loose"],
        ["Be careful not to ___ your passport while travelling.", "lose"],
        ["Many people want to ___ weight before the summer.", "lose"]] },

  { id: 5, words: ["make", "cause"],
    note: "<b>make</b> + O + adj / V: làm cho ai / cái gì như thế nào — make it hard to…, make sb happy, make sb laugh.<br><b>cause</b> + N: gây ra (thường là điều xấu) — cause damage / problems / an accident; cause sb to do sth.",
    b: [["The noise from traffic outside the school can ___ it hard to hear what the teacher is saying.", "make"],
        ["Hurricanes ___ widespread damage in urban areas.", "cause"]],
    e: [["Smoking can ___ serious health problems.", "cause"],
        ["Listening to music always ___ me feel relaxed.", "makes", ["makes", "causes"]],
        ["The heavy rain ___ flooding in many parts of the city.", "caused", ["made", "caused"]],
        ["Bright screens at night can ___ it difficult to fall asleep.", "make"]] },

  { id: 6, words: ["nature", "countryside"],
    note: "<b>nature</b> (n, không dùng “the”): thiên nhiên, thế giới tự nhiên — nature lovers, protect nature, in nature.<br><b>countryside</b> (n, thường dùng <i>the countryside</i>): vùng nông thôn, miền quê — live in the countryside.",
    b: [["Thousands of ___ lovers head for the national parks every weekend.", "nature"],
        ["I'd rather live in the ___ than in a city.", "countryside"]],
    e: [["I love walking in the ___ at weekends, far from the noisy city.", "countryside"],
        ["We should protect ___ for future generations.", "nature"],
        ["The documentary shows the beauty and power of ___.", "nature"],
        ["They moved from London to a small village in the ___.", "countryside"]] },

  { id: 7, words: ["per cent", "percentage"],
    note: "<b>per cent</b>: phần trăm — đứng SAU một con số: ten per cent, 70 per cent.<br><b>percentage</b> (n): tỷ lệ phần trăm — KHÔNG đi với con số: a small / large / high percentage of…, what percentage of…?",
    b: [["It is a myth that only ten ___ of Americans hold a passport.", "per cent"],
        ["Only a small ___ of land is privately owned.", "percentage"]],
    e: [["About 70 ___ of the Earth's surface is covered by water.", "per cent"],
        ["A high ___ of students passed the exam this year.", "percentage"],
        ["Prices rose by five ___ last year.", "per cent"],
        ["What ___ of your income do you spend on rent?", "percentage"]] },

  { id: 8, words: ["permission", "permit"],
    note: "<b>permission</b> (n, không đếm được): sự cho phép — ask for / get / give permission.<br><b>permit</b> (v) /pəˈmɪt/: cho phép — permit sth, permit sb to do sth; (n) /ˈpɜːmɪt/: giấy phép — a work permit.",
    b: [["I'm afraid we can't ___ photography in the museum.", "permit"],
        ["We received ___ to attend the meeting, as long as we didn't interrupt.", "permission"]],
    e: [["You need your parents' ___ to go on the school trip.", "permission"],
        ["Smoking is not ___ anywhere inside the building.", "permitted", ["permission", "permitted"]],
        ["The school does not ___ students to use phones in class.", "permit"],
        ["Did you ask for ___ before borrowing the car?", "permission"]] },

  { id: 9, words: ["personal", "personnel"],
    note: "<b>personal</b> (adj) /ˈpɜːsənl/: thuộc về cá nhân, riêng tư — my personal view, personal questions.<br><b>personnel</b> (n) /ˌpɜːsəˈnel/: nhân sự, toàn bộ nhân viên của một tổ chức — a change of personnel, the personnel department.",
    b: [["My own ___ view is that professional football players are paid far too much.", "personal"],
        ["The company was in trouble until there was a change of ___ on the management team.", "personnel"]],
    e: [["Please don't ask me such ___ questions.", "personal"],
        ["All ___ must wear ID cards at all times.", "personnel"],
        ["She writes in her ___ diary every night.", "personal"],
        ["The ___ department is responsible for hiring new staff.", "personnel"]] },

  { id: 10, words: ["possibility", "chance"],
    note: "<b>possibility</b> (n): khả năng có thể xảy ra; một phương án — another possibility is that…, consider the possibility of…<br><b>chance</b> (n): cơ hội; khả năng thành công — a good chance of doing sth, have a chance to do sth, take the chance.",
    b: [["We might go to Spain for our field trip. Another ___ is that we'll go to Italy instead.", "possibility"],
        ["If we act now, we have a good ___ of finding a cure for the disease.", "chance"]],
    e: [["She has a good ___ of winning the competition.", "chance"],
        ["This is your last ___ to hand in the homework.", "chance"],
        ["One ___ is to take the train instead of flying.", "possibility"],
        ["We must consider the ___ that the plan might fail.", "possibility"],
        ["Take every ___ to practise speaking English.", "chance"]] },
  { id: 11, words: ["practice", "practise"],
    note: "Anh – Anh: <b>practice</b> (n): sự luyện tập — need more practice, football practice, <i>Practice makes perfect</i>.<br><b>practise</b> (v): luyện tập — practise your English, practise speaking.<br>💡 Mẹo nhớ giống <i>advice (n) / advise (v)</i>: chữ <b>c</b> là danh từ, chữ <b>s</b> là động từ. (Anh – Mỹ dùng <i>practice</i> cho cả hai.)",
    b: [["It's important to ___ your English whenever possible.", "practise"],
        ["I think I need more ___ before I take the exam.", "practice"]],
    e: [["She goes to football ___ every Tuesday evening.", "practice"],
        ["You should ___ speaking with a partner every day.", "practise"],
        ["My brother ___ the piano for two hours a day.", "practises", ["practices", "practises"]],
        ["As the saying goes, ___ makes perfect.", "practice"]] },

  { id: 12, words: ["priceless", "worthless"],
    note: "<b>priceless</b> (adj): vô giá — quý đến mức không thể định giá (priceless paintings, priceless advice).<br><b>worthless</b> (adj): vô giá trị — không đáng một xu (worthless paper money).<br>⚠️ Hai từ đều có “không” trong nghĩa tiếng Việt nhưng nghĩa <b>trái ngược</b> nhau!",
    b: [["___ paintings by artists like Van Gogh and Rembrandt should not be in the hands of private collectors.", "priceless"],
        ["As inflation spiralled out of control, paper money suddenly became almost ___.", "worthless"]],
    e: [["Good friends are ___; you could never buy them with money.", "priceless"],
        ["The old car is ___ now; nobody wants to buy it.", "worthless"],
        ["Her advice was ___ — it helped me pass the exam.", "priceless"],
        ["Without a signature, this contract is completely ___.", "worthless"]] },

  { id: 13, words: ["principal", "principle"],
    note: "<b>principal</b> (adj) = main / chief / primary / key: chính, chủ yếu — the principal reason, principal food products; (n): hiệu trưởng — the University principal.<br><b>principle</b> (n): nguyên tắc, nguyên lý — believe in the principle that…; <i>on principle</i> (vì nguyên tắc), <i>in principle</i> (về nguyên tắc, theo lý thuyết).<br>🔊 Hai từ phát âm giống hệt nhau /ˈprɪnsəpl/.",
    b: [["Many people refuse to eat meat on ___.", "principle"],
        ["She was appointed University ___ in 2009.", "principal"],
        ["The country's ___ food products are coffee and sugar.", "principal"],
        ["I believe in the ___ that healthcare should be free for everyone.", "principle"]],
    e: [["The ___ reason for the delay was bad weather.", "principal"],
        ["I agree with the plan in ___, but I'm worried about the cost.", "principle"],
        ["The school ___ gave a speech on the first day of term.", "principal"],
        ["Honesty is one of her most important ___.", "principles", ["principals", "principles"]]] },

  { id: 14, words: ["problem", "trouble"],
    note: "<b>problem</b> (n, đếm được) ≈ issue: vấn đề cần giải quyết — have / face a problem → solve / deal with / tackle / handle / address a problem.<br><b>trouble</b> (n, thường không đếm được): rắc rối, phiền phức — cause trouble, get into trouble, <i>have trouble + V-ing</i> (gặp khó khăn khi làm gì).",
    b: [["At night, the streets are full of people fighting and generally causing ___.", "trouble"],
        ["I was wondering if you could help me with a little ___ I'm having.", "problem"]],
    e: [["Did you have any ___ finding our house?", "trouble"],
        ["Climate change is a serious global ___.", "problem"],
        ["If you ever get into ___, call me straight away.", "trouble"],
        ["The government must tackle the ___ of air pollution.", "problem"]] },

  { id: 15, words: ["process", "procession"],
    note: "<b>process</b> (n): quá trình, quy trình (gồm nhiều bước) — a long and frustrating process, the application process.<br><b>procession</b> (n): đoàn diễu hành, đám rước (người, xe đi thành hàng) — a carnival procession, a funeral procession.",
    b: [["The highlight of the carnival is a huge ___ along the town's main street.", "procession"],
        ["In some cases, applying for a visa can be a long and frustrating ___.", "process"]],
    e: [["Learning a language well is a slow ___.", "process"],
        ["Thousands of people joined the funeral ___.", "procession"],
        ["The university application ___ takes about six weeks.", "process"],
        ["A ___ of cars followed the wedding couple through the town.", "procession"]] },

  { id: 16, words: ["raise", "rise"],
    note: "<b>raise</b> (v) + tân ngữ (O): nâng, tăng cái gì; giơ lên — raise prices / fares / salaries, raise your hand, raise money. (raise – raised – raised)<br><b>rise</b> (v) KHÔNG có tân ngữ: tự tăng lên, mọc lên — prices rise, the sun rises. (rise – rose – risen)<br>💡 Mẹo: sau chỗ trống có danh từ làm tân ngữ → <i>raise</i>.",
    b: [["As prices ___, demand usually drops.", "rise"],
        ["In response to the oil crisis, most airlines had to ___ their fares.", "raise"]],
    e: [["The sun ___ in the east.", "rises", ["raises", "rises"]],
        ["If you have a question, please ___ your hand.", "raise"],
        ["Sea levels will continue to ___ over the next century.", "rise"],
        ["The charity ___ $5,000 for the hospital last month.", "raised", ["raised", "rose"]]] },

  { id: 17, words: ["remember", "remind"],
    note: "<b>remember</b> (v): nhớ (tự mình nhớ) — remember my first day, remember to do sth, remember doing sth.<br><b>remind</b> (v): nhắc, gợi nhớ cho người khác — <i>remind sb to V</i> (nhắc ai làm gì), <i>remind sb of sth/sb</i> (gợi cho ai nhớ đến), remind sb that…",
    b: [["I can ___ my first day at school really well.", "remember"],
        ["Language teachers often ___ their students that the best way to remember new words is to use them as much as possible.", "remind"]],
    e: [["Please ___ me to buy some milk on the way home.", "remind"],
        ["Do you ___ where you put the car keys?", "remember"],
        ["This song always ___ me of my childhood.", "reminds", ["remembers", "reminds"]],
        ["I'll always ___ the day we first met.", "remember"]] },

  { id: 18, words: ["respectable", "respectful"],
    note: "<b>respectable</b> (adj): đáng kính, đàng hoàng, tử tế (được xã hội coi trọng) — a respectable neighbourhood / family / job.<br><b>respectful</b> (adj): tỏ ra tôn trọng, lễ phép (với người khác) — respectful silence, be respectful of / towards sb.",
    b: [["We all listened in ___ silence as she outlined her plans for the museum's future.", "respectful"],
        ["Everybody wants to bring their children up in a ___ neighbourhood.", "respectable"]],
    e: [["Children should always be ___ towards their teachers.", "respectful"],
        ["He comes from a quiet, ___ family.", "respectable"],
        ["Please be ___ of other people's opinions, even if you disagree.", "respectful"],
        ["She wanted a ___ job with a good salary.", "respectable"]] },

  { id: 19, words: ["tolerable", "tolerant"],
    note: "<b>tolerable</b> (adj): có thể chịu đựng được, tạm chấp nhận được — the noise / pain / heat is tolerable.<br><b>tolerant</b> (adj): khoan dung, bao dung (con người) — <i>be tolerant of sb/sth</i> = put up with. Động từ: <i>tolerate</i> (chịu đựng, dung thứ).",
    b: [["People need to be more ___ of their neighbours, and not complain every time they make too much noise.", "tolerant"],
        ["The local authorities say that the noise from passing trains is ___, but many living near the railway lines disagree.", "tolerable"]],
    e: [["The pain was ___, so I didn't take any medicine.", "tolerable"],
        ["My grandmother is surprisingly ___ of loud music.", "tolerant"],
        ["The heat in July is barely ___ without air conditioning.", "tolerable"],
        ["We should be ___ of different cultures and beliefs.", "tolerant"]] },

  { id: 20, words: ["treat", "cure"],
    note: "<b>treat</b> (v): điều trị, chữa (chăm sóc y tế, chưa chắc khỏi) — treat patients / an injury. Danh từ: <i>treatment</i> (quá trình điều trị, phác đồ do bác sĩ chỉ định).<br><b>cure</b> (v, n): chữa khỏi hẳn; phương thuốc chữa khỏi — cure the disease, a cure for cancer.<br>Từ liên quan: <i>remedy</i> (bài thuốc, mẹo chữa), <i>therapy</i> (liệu pháp phục hồi chức năng).",
    b: [["Many hospitals are so understaffed that they are refusing to ___ patients with minor injuries.", "treat"],
        ["The new drug was unable to ___ the disease, and hundreds died as a result.", "cure"]],
    e: [["There is still no ___ for the common cold.", "cure"],
        ["She is being ___ for a back problem at the local hospital.", "treated", ["cured", "treated"]],
        ["Antibiotics can ___ many infections completely.", "cure"],
        ["Doctors ___ the injured passengers at the scene of the accident.", "treated", ["cured", "treated"]]] }
];

const NOTES_CW2 = {
  1: "<b>job</b> (n, countable): a particular paid position — a job, get a job, a decent job.<br><b>work</b> (n, uncountable): work or employment in general — go to work, have a lot of work, <i>be out of work</i> (unemployed). NOT “a work”.",
  2: "<b>lie</b> (v, no object; lie – lay – lain, lying): to be in a flat position — lie down, lie in bed.<br><b>lay</b> (v, needs an object; lay – laid – laid): to put something down flat — lay sth on/down, lay the table, lay eggs.<br>⚠️ Trap: the past tense of <i>lie</i> is <i>lay</i>!",
  3: "<b>look at</b>: to direct your eyes at something (usually still); to examine or consider a problem — look at a photo, look at the problem.<br><b>watch</b>: to look at something that moves or changes over time — watch TV, watch a match, watch the situation.",
  4: "<b>loose</b> (adj) /luːs/: not tight or firmly fixed — loose soil, a loose tooth, loose clothes.<br><b>lose</b> (v) /luːz/: to no longer have; to be defeated — lose a game, lose your keys, lose weight.",
  5: "<b>make</b> + object + adj / verb: to cause someone or something to be or do — make it hard to…, make sb happy.<br><b>cause</b> + noun: to make something (usually bad) happen — cause damage / problems / an accident; cause sb to do sth.",
  6: "<b>nature</b> (n, no “the”): the natural world — nature lovers, protect nature.<br><b>countryside</b> (n, usually <i>the countryside</i>): land outside towns and cities — live in the countryside.",
  7: "<b>per cent</b>: used AFTER a number — ten per cent, 70 per cent.<br><b>percentage</b> (n): a proportion, NOT used with a number — a small / large / high percentage of…, what percentage of…?",
  8: "<b>permission</b> (n, uncountable): the act of allowing — ask for / get / give permission.<br><b>permit</b> (v) /pəˈmɪt/: to allow — permit sth, permit sb to do sth; (n) /ˈpɜːmɪt/: an official document — a work permit.",
  9: "<b>personal</b> (adj) /ˈpɜːsənl/: belonging to or about one person — my personal view, personal questions.<br><b>personnel</b> (n) /ˌpɜːsəˈnel/: the people who work for an organisation — a change of personnel, the personnel department.",
  10: "<b>possibility</b> (n): something that might happen or be true; an option — another possibility is that…, consider the possibility of…<br><b>chance</b> (n): an opportunity; how likely success is — a good chance of doing sth, have a chance to do sth, take the chance."
};

// Danh sách từ cho trò chơi: [từ, từ loại, nghĩa tiếng Việt, nghĩa tiếng Anh]
const WORDS_CW2 = [
  ["job","n","một công việc, một nghề (đếm được)","a particular paid position"],
  ["work","n","công việc nói chung (không đếm được)","work or employment in general"],
  ["lay","v","đặt, để (cái gì) nằm xuống","to put something down flat"],
  ["lie","v","nằm","to be in a flat position"],
  ["look at","v","nhìn vào; xem xét (vấn đề)","to direct your eyes at; to examine"],
  ["watch","v","theo dõi, xem (vật chuyển động)","to look at something moving or changing"],
  ["loose","adj","lỏng, rời, không chặt","not tight or firmly fixed"],
  ["lose","v","mất; thua","to no longer have; to be defeated"],
  ["make","v","làm cho (+ tân ngữ + tính từ)","to cause someone or something to be or do"],
  ["cause","v","gây ra (thường là điều xấu)","to make something bad happen"],
  ["nature","n","thiên nhiên","the natural world"],
  ["countryside","n","vùng nông thôn, miền quê","land outside towns and cities"],
  ["per cent","n","phần trăm (đứng sau con số)","used after a number, e.g. 10 per cent"],
  ["percentage","n","tỷ lệ phần trăm","a proportion, e.g. a high percentage"],
  ["permission","n","sự cho phép","the act of allowing something"],
  ["permit","v","cho phép","to allow"],
  ["personal","adj","thuộc về cá nhân, riêng tư","belonging to or about one person"],
  ["personnel","n","nhân sự, toàn bộ nhân viên","the people who work for an organisation"],
  ["possibility","n","khả năng có thể xảy ra; phương án","something that might happen or be true"],
  ["chance","n","cơ hội; khả năng thành công","an opportunity; likelihood of success"]
];

const NOTES_CW2_B = {
  11: "British English: <b>practice</b> (n): training, doing something regularly — need more practice, football practice, <i>Practice makes perfect</i>.<br><b>practise</b> (v): to do something regularly to improve — practise your English.<br>💡 Like <i>advice (n) / advise (v)</i>: <b>c</b> = noun, <b>s</b> = verb. (American English uses <i>practice</i> for both.)",
  12: "<b>priceless</b> (adj): so valuable that no price can be put on it — priceless paintings, priceless advice.<br><b>worthless</b> (adj): having no value at all — worthless paper money.<br>⚠️ Both end in <i>-less</i> but they mean the <b>opposite</b>!",
  13: "<b>principal</b> (adj) = main / chief / primary / key — the principal reason; (n): the head of a school or university.<br><b>principle</b> (n): a basic rule or belief — believe in the principle that…; <i>on principle</i> (because of a moral belief), <i>in principle</i> (in theory).<br>🔊 Both are pronounced /ˈprɪnsəpl/.",
  14: "<b>problem</b> (n, countable) ≈ issue: something that needs to be solved — have / face a problem → solve / deal with / tackle / handle / address it.<br><b>trouble</b> (n, usually uncountable): difficulties, bad behaviour — cause trouble, get into trouble, <i>have trouble + V-ing</i>.",
  15: "<b>process</b> (n): a series of steps — a long and frustrating process, the application process.<br><b>procession</b> (n): a line of people or vehicles moving along slowly — a carnival procession, a funeral procession.",
  16: "<b>raise</b> (v) + object: to lift or increase something — raise prices, raise your hand, raise money (raise – raised – raised).<br><b>rise</b> (v), NO object: to go up by itself — prices rise, the sun rises (rise – rose – risen).<br>💡 A noun object after the gap → <i>raise</i>.",
  17: "<b>remember</b> (v): to keep something in your own memory — remember my first day, remember to do sth.<br><b>remind</b> (v): to make someone else remember — <i>remind sb to do sth</i>, <i>remind sb of sth/sb</i>, remind sb that…",
  18: "<b>respectable</b> (adj): considered good and acceptable by society — a respectable neighbourhood / family / job.<br><b>respectful</b> (adj): showing respect to others — respectful silence, be respectful of / towards sb.",
  19: "<b>tolerable</b> (adj): bearable, acceptable — the noise / pain is tolerable.<br><b>tolerant</b> (adj): accepting of other people and their ways — <i>be tolerant of</i> = put up with. Verb: <i>tolerate</i>.",
  20: "<b>treat</b> (v): to give medical care — treat patients / an injury (noun: <i>treatment</i>), not always successful.<br><b>cure</b> (v, n): to make an illness go away completely; a medicine that does this — cure the disease, a cure for cancer.<br>Related: <i>remedy</i> (a simple treatment), <i>therapy</i> (treatment to help recovery)."
};
Object.assign(NOTES_CW2, NOTES_CW2_B);

WORDS_CW2.push(
  ["practice","n","sự luyện tập (danh từ)","training; doing something regularly"],
  ["practise","v","luyện tập (động từ)","to do something regularly to improve"],
  ["priceless","adj","vô giá, cực kỳ quý","extremely valuable"],
  ["worthless","adj","vô giá trị","having no value"],
  ["principal","adj","chính, chủ yếu; hiệu trưởng","main, most important; head of a school"],
  ["principle","n","nguyên tắc, nguyên lý","a basic rule or belief"],
  ["problem","n","vấn đề (cần giải quyết)","something that needs to be solved"],
  ["trouble","n","rắc rối, phiền phức","difficulties; bad or violent behaviour"],
  ["process","n","quá trình, quy trình","a series of steps"],
  ["procession","n","đoàn diễu hành, đám rước","a line of people or vehicles moving along"],
  ["raise","v","nâng lên, tăng (cái gì)","to lift or increase something"],
  ["rise","v","tự tăng lên, mọc lên","to go up by itself"],
  ["remember","v","nhớ (tự mình nhớ)","to keep in your memory"],
  ["remind","v","nhắc, gợi nhớ (cho ai)","to make someone remember"],
  ["respectable","adj","đáng kính, đàng hoàng","considered good by society"],
  ["respectful","adj","tôn trọng, lễ phép","showing respect to others"],
  ["tolerable","adj","có thể chịu đựng được","bearable, acceptable"],
  ["tolerant","adj","khoan dung, bao dung","accepting of others"],
  ["treat","v","điều trị (bệnh, vết thương)","to give medical care to"],
  ["cure","v","chữa khỏi hẳn","to make an illness go away completely"]
);

// ===== LUYỆN 4 KỸ NĂNG =====
// Các nhóm từ đồng âm (phát âm giống nhau) bị loại khỏi phần Nghe chọn từ
const SKILLS_CW2 = {
  homophones: [11, 13],
  reading: {
    title: "The rise of community gardens",
    // {{đáp án|lựa chọn 1|lựa chọn 2}}
    passage: [
      "Over the past twenty years, the {{percentage|per cent|percentage}} of people living in cities has continued to {{rise|raise|rise}}, and today more than half of the world's population lives in urban areas. For many city dwellers, contact with {{nature|nature|countryside}} is limited to a few trees along a busy road. However, an increasing number of local councils now {{permit|permit|permission}} residents to turn empty land into community gardens.",
      "The {{process|process|procession}} of setting up a garden is not always easy. Residents must first get {{permission|permit|permission}} from the owner of the land, and they often have {{trouble|trouble|problem}} finding enough volunteers. Yet supporters say the gardens are {{priceless|priceless|worthless}} for local people.",
      "Doctors report that time spent outdoors can help to {{treat|treat|cure}} stress and anxiety, although it cannot {{cure|treat|cure}} serious illness. Gardens also give older residents the {{chance|chance|possibility}} to share their skills, and they {{remind|remember|remind}} younger people where their food comes from.",
      "Of course, not everyone is happy. Some neighbours complain that the noise from weekend events is barely {{tolerable|tolerable|tolerant}}. The {{principal|principal|principle}} challenge, however, is money: without funding, many gardens {{lose|loose|lose}} their volunteers within a few years."
    ],
    tfng: [
      ["More than half of the people in the world now live in cities.", "TRUE", "“today more than half of the world's population lives in urban areas”"],
      ["Residents need the land owner's agreement before they start a garden.", "TRUE", "“Residents must first get permission from the owner of the land”"],
      ["Spending time in a garden can cure serious illnesses.", "FALSE", "“it cannot cure serious illness”"],
      ["Most community gardens close within five years.", "NOT GIVEN", "Bài chỉ nói nhiều vườn mất tình nguyện viên, không nói vườn đóng cửa hay con số 5 năm."],
      ["Older people can teach their skills to others in the gardens.", "TRUE", "“give older residents the chance to share their skills”"],
      ["Finding volunteers is the main challenge for community gardens.", "FALSE", "“The principal challenge, however, is money”"]
    ]
  },
  speaking: [
    { q: "Describe a time when you had trouble with something. What was the problem, and how did you deal with it?", part: "IELTS Speaking Part 2 (rút gọn)",
      targets: ["trouble", "problem", "remember", "chance"],
      model: "I remember having a lot of trouble with maths in Grade 9. The main problem was that I didn't practise enough at home. My teacher reminded me to do a few exercises every day, and she gave me the chance to ask questions after class. Slowly, my marks started to rise." },
    { q: "Do you think people today are tolerant of others? Why or why not?", part: "IELTS Speaking Part 3",
      targets: ["tolerant", "respectful", "principle", "personal"],
      model: "In principle, I think most people are tolerant of others, especially young people who use the internet and meet different cultures. However, in my personal experience, some people are not very respectful online. We should remember that other people's feelings matter." },
    { q: "What job would you like to do in the future? How are you preparing for it?", part: "IELTS Speaking Part 1",
      targets: ["job", "work", "practise", "possibility"],
      model: "I'd like to get a job as a doctor, because I want to treat people and help them feel better. It's hard work, so I practise biology every day. Another possibility is to become a nurse, which would also let me work in a hospital." },
    { q: "Describe something you own that is very valuable to you, even if it is not expensive.", part: "IELTS Speaking Part 2 (rút gọn)",
      targets: ["priceless", "worthless", "remind", "personal"],
      model: "I have an old letter from my grandmother. To other people it is probably worthless, but to me it is priceless. It reminds me of the summers I spent at her house in the countryside, so it has a very personal meaning for me." },
    { q: "Is it better to live in a city or in the countryside? Give reasons.", part: "IELTS Speaking Part 3",
      targets: ["countryside", "nature", "percentage", "cause"],
      model: "I think the countryside is better for your health, because you are close to nature and the air is cleaner. However, a large percentage of jobs are in the city. Traffic in big cities can cause stress, but city life also gives young people more chances." }
  ],
  writing: {
    errors: [
      ["Prices have raised sharply this year.", "raised", "risen", 16],
      ["Can you remember me to call my mum later?", "remember", "remind", 17],
      ["The principle of our school is very kind.", "principle", "principal", 13],
      ["I need more practise before the speaking test.", "practise", "practice", 11],
      ["He lost his job and has been out of job for months.", "job", "work", 1],
      ["There is still no treat for this disease.", "treat", "cure", 20],
      ["Please lie the papers on my desk.", "lie", "lay", 2],
      ["My trousers are too lose; I need a belt.", "lose", "loose", 4],
      ["We need your permit to use your photo.", "permit", "permission", 8],
      ["She is very tolerable of other people's mistakes.", "tolerable", "tolerant", 19]
    ],
    prompts: [
      { q: "Write a short paragraph (60–100 words) about a problem in your town or city and how it could be solved.", targets: ["problem", "trouble", "cause", "rise", "percentage", "process", "principal", "chance"], min: 5,
        model: "The principal problem in my city is traffic. Every morning, a large percentage of people travel by motorbike, which causes long traffic jams and air pollution. As the population continues to rise, the problem will get worse. In my opinion, the government should improve public transport. The process will take time, but it would give people the chance to travel safely and cheaply, and there would be less trouble on the roads." },
      { q: "Write a short paragraph (60–100 words) about a person who has taught you something important.", targets: ["remember", "remind", "principle", "respectful", "tolerant", "practise", "priceless", "personal"], min: 5,
        model: "I will always remember my grandfather. He was a man of strong principles who was respectful to everyone, rich or poor. He was also tolerant of my mistakes and reminded me to practise patience every day. His advice was priceless to me. Even now, when I face a difficult personal decision, I think about what he would do." }
    ]
  }
};

(window.LESSONS = window.LESSONS || {}).cw2 = window.LESSON = {
  id: "cw2", unit: 2, name: "Confusing words & false friends 2", aliases: ["Confusing words & false friends 2 (part 1)"], kicker: "Unit 2 · Confusing words",
  leadVi: "Confusing words &amp; false friends 2 — 20 nhóm từ dễ nhầm: <b>job / work</b>, <b>lay / lie</b>, <b>raise / rise</b>, <b>principal / principle</b>, <b>remember / remind</b>…",
  leadEn: "Confusing words &amp; false friends 2 — 20 easily confused word groups: <b>job / work</b>, <b>lay / lie</b>, <b>raise / rise</b>, <b>principal / principle</b>, <b>remember / remind</b>…",
  stack: ["rise", "raise?", "remind ✓"],
  pairs: PAIRS_CW2, notesEn: NOTES_CW2, words: WORDS_CW2, skills: SKILLS_CW2
};
