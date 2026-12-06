// Confusing words & false friends 2 (part 1) — ngân hàng câu hỏi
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
        ["Take every ___ to practise speaking English.", "chance"]] }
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

(window.LESSONS = window.LESSONS || {}).cw2 = window.LESSON = {
  id: "cw2", unit: 2, name: "Confusing words & false friends 2 (part 1)", kicker: "Unit 2 · Confusing words (part 1)",
  leadVi: "Confusing words &amp; false friends 2 — 10 nhóm từ dễ nhầm: <b>job / work</b>, <b>lay / lie</b>, <b>loose / lose</b>, <b>personal / personnel</b>…",
  leadEn: "Confusing words &amp; false friends 2 — 10 easily confused word groups: <b>job / work</b>, <b>lay / lie</b>, <b>loose / lose</b>, <b>personal / personnel</b>…",
  stack: ["lose", "loose?", "lie ✓"],
  pairs: PAIRS_CW2, notesEn: NOTES_CW2, words: WORDS_CW2
};
