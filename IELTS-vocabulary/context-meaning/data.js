// Context & meaning — 15 từ vựng bài 2 (đoán nghĩa từ ngữ cảnh, IELTS Reading)
// b: điền từ dựa vào manh mối ngữ cảnh, e: luyện thêm (dạng từ, kết hợp từ)
// Mỗi câu: [câu có "___", đáp án, lựa chọn]

const PAIRS_CM = [
  { id: 1, words: ["burden", "arduous", "prohibitive"], label: "Khó khăn & chi phí — burden / arduous / prohibitive",
    note: "<b>burden</b> (n) /ˈbɜːdn/: gánh nặng — <i>a burden on sb</i>, <i>share the burden</i>, <i>a financial burden</i>; tính từ: <i>burdensome</i>.<br><b>arduous</b> (adj) /ˈɑːdjuəs/: gian khổ, rất vất vả, tốn sức — <i>an arduous journey / task / climb</i>.<br><b>prohibitive</b> (adj) /prəˈhɪbətɪv/: (giá) cao đến mức không ai mua nổi — <i>prohibitive cost(s)</i>; trạng từ: <i>prohibitively expensive</i>.",
    b: [["Many parents now share the ___ of domestic duties like washing, cooking and cleaning.", "burden", ["burden", "fringe", "initiative", "stacks"]],
        ["After a long, ___ trek on foot in temperatures of over 40°C, the explorers finally reached the oasis.", "arduous", ["arduous", "mediocre", "prolific", "elusive"]],
        ["House prices in the capital are so ___ that very few young people will ever be able to buy a flat there.", "prohibitive", ["prohibitive", "exhaustive", "resilient", "imperative"]]],
    e: [["Caring for an elderly parent can be a heavy ___ on a young family.", "burden", ["burden", "initiative", "fringe", "stack"]],
        ["Filling in all these tax forms is a ___ task that takes several days.", "burdensome", ["burdensome", "burden", "burdened", "burdening"]],
        ["The climb to the summit was long and ___, but the view made it worthwhile.", "arduous", ["arduous", "elusive", "prohibitive", "imperative"]],
        ["For most students, the cost of studying abroad is ___ expensive without a scholarship.", "prohibitively", ["prohibitively", "prohibitive", "prohibition", "prohibit"]],
        ["Small companies often cannot afford the ___ cost of advertising on national television.", "prohibitive", ["prohibitive", "prolific", "resilient", "mediocre"]]] },

  { id: 2, words: ["prolific", "resilient", "initiative"], label: "Phẩm chất con người — prolific / resilient / initiative",
    note: "<b>prolific</b> (adj) /prəˈlɪfɪk/: sáng tác / làm ra rất nhiều — <i>a prolific writer / artist / scorer</i>.<br><b>resilient</b> (adj) /rɪˈzɪliənt/: mau hồi phục, kiên cường (sau bệnh tật, khó khăn) — danh từ: <i>resilience</i>.<br><b>initiative</b> (n) /ɪˈnɪʃətɪv/: óc chủ động, sáng kiến — <i>take the initiative</i>, <i>use your initiative</i>, <i>on your own initiative</i>; cũng có nghĩa “kế hoạch, sáng kiến mới” (a government initiative).",
    b: [["She is a remarkably ___ author who publishes three or four novels a year.", "prolific", ["prolific", "arduous", "elusive", "mediocre"]],
        ["Children are often very ___: they get over an illness much faster than adults do.", "resilient", ["resilient", "prohibitive", "exhaustive", "imperative"]],
        ["With nobody more senior there to help them, the young staff had to use their own ___ to solve the problem.", "initiative", ["initiative", "burden", "fringe", "stacks"]]],
    e: [["Messi has been one of the most ___ goal scorers in football history.", "prolific", ["prolific", "resilient", "arduous", "elusive"]],
        ["The local economy proved surprisingly ___ and recovered quickly after the storm.", "resilient", ["resilient", "mediocre", "prohibitive", "exhaustive"]],
        ["Teachers are trying to build students' ___ so they don't give up after a bad test.", "resilience", ["resilience", "resilient", "resiliently", "resile"]],
        ["Nobody told him to clean the classroom — he did it on his own ___.", "initiative", ["initiative", "burden", "imperative", "fringe"]],
        ["The city has launched a new ___ to encourage people to cycle to work.", "initiative", ["initiative", "initial", "initiate", "initially"]]] },

  { id: 3, words: ["implement", "forage", "sway"], label: "Động từ hành động — implement / forage / sway",
    note: "<b>implement</b> (v) /ˈɪmplɪment/: thực hiện, triển khai (kế hoạch, chính sách, thay đổi) — danh từ: <i>implementation</i>.<br><b>forage</b> (v) /ˈfɒrɪdʒ/: (động vật / người) lục lọi, tìm kiếm thức ăn — <i>forage for food</i>.<br><b>sway</b> (v) /sweɪ/: đung đưa, lắc lư (trong gió…); còn có nghĩa “làm dao động / thuyết phục” — <i>be swayed by sb's argument</i>.",
    b: [["The manager tried to ___ the changes quickly, but they met with strong resistance from the staff.", "implement", ["implement", "forage", "sway", "burden"]],
        ["At night, urban foxes ___ in dustbins and gardens, looking for anything to eat.", "forage", ["forage", "implement", "sway", "stack"]],
        ["In strong winds the old bridge began to ___ from side to side — a frightening sensation for anyone crossing it.", "sway", ["sway", "forage", "implement", "fringe"]]],
    e: [["The school plans to ___ a new homework policy next term.", "implement", ["implement", "forage", "sway", "resilient"]],
        ["The ___ of the new law will take at least two years.", "implementation", ["implementation", "implement", "implemented", "implementing"]],
        ["Bears ___ for berries and nuts before winter comes.", "forage", ["forage", "sway", "implement", "stack"]],
        ["The tall palm trees ___ gently in the sea breeze.", "swayed", ["swayed", "foraged", "implemented", "burdened"]],
        ["Don't let yourself be ___ by advertisements — think before you buy.", "swayed", ["swayed", "foraged", "implemented", "stacked"]]] },

  { id: 4, words: ["exhaustive", "mediocre", "imperative"], label: "Mức độ & đánh giá — exhaustive / mediocre / imperative",
    note: "<b>exhaustive</b> (adj) /ɪɡˈzɔːstɪv/: toàn diện, thấu đáo, đầy đủ mọi chi tiết — <i>an exhaustive search / study / list</i>. ⚠️ Khác <i>exhausting</i> (làm kiệt sức) và <i>exhausted</i> (kiệt sức).<br><b>mediocre</b> (adj) /ˌmiːdiˈəʊkə/: xoàng, tầm thường, chất lượng không tốt.<br><b>imperative</b> (adj) /ɪmˈperətɪv/: cấp bách, cực kỳ quan trọng, bắt buộc — <i>It is imperative that sb (should) do / It is imperative to do</i>.",
    b: [["After ___ training, the new nurses knew everything they had to know about the hospital's procedures.", "exhaustive", ["exhaustive", "mediocre", "arduous", "elusive"]],
        ["The hotel was rather ___: small rooms, dull food and an uninspiring view of a car park.", "mediocre", ["mediocre", "prolific", "resilient", "imperative"]],
        ["Water is essential for human life, so it is ___ that we find new ways to save it.", "imperative", ["imperative", "mediocre", "prohibitive", "elusive"]]],
    e: [["The police carried out an ___ search of the area but found nothing.", "exhaustive", ["exhaustive", "exhausting", "exhausted", "exhaust"]],
        ["Running a marathon in the heat was absolutely ___ — I slept for twelve hours afterwards.", "exhausting", ["exhausting", "exhaustive", "exhausted", "exhaustion"]],
        ["The film had a famous cast, but the story was ___ and quite boring.", "mediocre", ["mediocre", "prolific", "resilient", "exhaustive"]],
        ["It is ___ that all passengers wear a seatbelt during take-off.", "imperative", ["imperative", "mediocre", "elusive", "arduous"]],
        ["He was a ___ student at school, but later became a brilliant scientist.", "mediocre", ["mediocre", "imperative", "prohibitive", "exhaustive"]]] },

  { id: 5, words: ["elusive", "fringe", "stacks"], label: "Khó tìm, vị trí & số lượng — elusive / fringe / stacks",
    note: "<b>elusive</b> (adj) /iˈluːsɪv/: khó tìm thấy, khó bắt, khó nắm bắt — <i>an elusive bird / answer / goal</i>.<br><b>fringe</b> (n) /frɪndʒ/: vùng rìa, ngoại ô; phần ngoài cùng — <i>on the fringe(s) of the city</i>. (Cũng có nghĩa “tóc mái”.)<br><b>stacks</b> (n) /stæks/: chồng, đống (xếp chồng lên nhau) — <i>stacks of books / paper</i>; thân mật: <i>stacks of</i> = rất nhiều.",
    b: [["The snow leopard is an ___ animal: it is often heard in the mountains but rarely seen.", "elusive", ["elusive", "prolific", "arduous", "imperative"]],
        ["Most of the shops are in the city centre, but the cheaper hotels are on the ___ of town.", "fringe", ["fringe", "burden", "initiative", "stacks"]],
        ["His office was very untidy, with ___ of old files and piles of paper everywhere.", "stacks", ["stacks", "fringes", "burdens", "initiatives"]]],
    e: [["For many athletes, an Olympic gold medal remains an ___ dream.", "elusive", ["elusive", "exhaustive", "resilient", "mediocre"]],
        ["Scientists are still searching for an answer to this ___ question.", "elusive", ["elusive", "prolific", "prohibitive", "arduous"]],
        ["New housing estates are being built on the ___s of the city.", "fringe", ["fringe", "stack", "burden", "initiative"]],
        ["Don't worry about food for the party — we've got ___ of it.", "stacks", ["stacks", "fringes", "burdens", "initiatives"]],
        ["The waiter carried a tall ___ of plates into the kitchen.", "stack", ["stack", "fringe", "burden", "sway"]]] }
];

const NOTES_CM = {
  1: "<b>burden</b> (n): a heavy duty or responsibility — <i>a burden on sb</i>, <i>share the burden</i>; adj: <i>burdensome</i>.<br><b>arduous</b> (adj): very difficult and tiring — <i>an arduous journey / task</i>.<br><b>prohibitive</b> (adj): (of a price) so high that people cannot pay it — <i>prohibitive costs</i>, <i>prohibitively expensive</i>.",
  2: "<b>prolific</b> (adj): producing a lot of work — <i>a prolific writer / scorer</i>.<br><b>resilient</b> (adj): able to recover quickly from illness or difficulty — noun: <i>resilience</i>.<br><b>initiative</b> (n): the ability to act without being told — <i>use your initiative</i>, <i>take the initiative</i>, <i>on your own initiative</i>; also a new plan (a government initiative).",
  3: "<b>implement</b> (v): to put a plan, decision or change into action — noun: <i>implementation</i>.<br><b>forage</b> (v): to search for food — <i>forage for food</i>.<br><b>sway</b> (v): to move slowly from side to side; also to influence someone — <i>be swayed by</i>.",
  4: "<b>exhaustive</b> (adj): complete and thorough — <i>an exhaustive search</i>. ⚠️ Not <i>exhausting</i> (very tiring) or <i>exhausted</i> (very tired).<br><b>mediocre</b> (adj): not very good; average or below average.<br><b>imperative</b> (adj): extremely important or urgent — <i>It is imperative that…</i>",
  5: "<b>elusive</b> (adj): difficult to find, catch or achieve — <i>an elusive animal / answer</i>.<br><b>fringe</b> (n): the outer edge of an area — <i>on the fringe(s) of the city</i>.<br><b>stacks</b> (n): neat piles of things on top of each other — <i>stacks of paper</i>; informal: a lot."
};

const WORDS_CM = [
  ["burden","n","gánh nặng","a heavy duty or responsibility"],
  ["prolific","adj","sáng tác nhiều, năng suất","producing a lot of work"],
  ["initiative","n","sự chủ động, óc sáng kiến","the ability to act without being told"],
  ["resilient","adj","mau hồi phục, kiên cường","able to recover quickly"],
  ["sway","v","đung đưa, lắc lư","to move slowly from side to side"],
  ["elusive","adj","khó tìm thấy, khó nắm bắt","difficult to find or catch"],
  ["implement","v","thực hiện, triển khai","to put a plan into action"],
  ["arduous","adj","gian khổ, vất vả","very difficult and tiring"],
  ["fringe","n","vùng rìa, ngoại ô","the outer edge of an area"],
  ["prohibitive","adj","đắt đến mức không mua nổi","so expensive that people cannot pay"],
  ["exhaustive","adj","toàn diện, thấu đáo","complete and including everything"],
  ["forage","v","lục lọi kiếm ăn","to search for food"],
  ["stacks","n","chồng, đống","neat piles of things on top of each other"],
  ["imperative","adj","cấp bách, bắt buộc","extremely important and urgent"],
  ["mediocre","adj","tầm thường, xoàng","not very good; only average"]
];

// ===== LUYỆN 4 KỸ NĂNG =====
const SKILLS_CM = {
  homophones: [],
  reading: {
    title: "City wildlife: the new urban neighbours",
    intro: "Đọc bài, dùng manh mối ngữ cảnh để chọn từ đúng cho mỗi chỗ trống. Sau đó làm câu TRUE / FALSE / NOT GIVEN.",
    passage: [
      "Twenty years ago, foxes were rarely seen in towns. Today, they are among the most {{prolific|prolific|mediocre}} urban animals: a single pair can raise five or six cubs every spring. At night they {{forage|forage|implement}} in dustbins and gardens, eating almost anything they can find.",
      "Scientists say that city foxes are remarkably {{resilient|resilient|elusive}}. They recover quickly from injuries and adapt to noise, traffic and bright lights. Badgers, by contrast, remain {{elusive|elusive|prolific}}: they are often heard but rarely seen, and most live on the {{fringe|fringe|burden}} of the city, where there are parks and woods.",
      "Not everyone welcomes these new neighbours. Some residents say that cleaning up after foxes is a real {{burden|burden|initiative}}, and they want the council to {{implement|implement|sway}} strict controls. However, an {{exhaustive|exhaustive|arduous}} study by a local university found that foxes cause far less damage than most people believe.",
      "Experts argue that it is {{imperative|imperative|mediocre}} to educate the public rather than remove the animals. Removing them would be {{arduous|arduous|resilient}} work, and the cost would be {{prohibitive|prohibitive|exhaustive}} for most councils. Some schools have already taken the {{initiative|initiative|fringe}} and set up wildlife clubs, where children learn how to live alongside foxes and badgers."
    ],
    tfng: [
      ["Foxes have more young each year than badgers.", "NOT GIVEN", "Bài chỉ nói cáo đẻ 5–6 con mỗi mùa xuân; không nói gì về số con của lửng."],
      ["City foxes recover quickly from injuries.", "TRUE", "“They recover quickly from injuries” → resilient."],
      ["Badgers are easy to see in the city centre.", "FALSE", "“often heard but rarely seen” và sống ở vùng rìa thành phố (on the fringe)."],
      ["The university study found that foxes cause a lot of damage.", "FALSE", "“foxes cause far less damage than most people believe”."],
      ["Most councils could not afford to remove all the foxes.", "TRUE", "“the cost would be prohibitive for most councils”."],
      ["Wildlife clubs have been set up in every school in the city.", "FALSE", "“Some schools have already…” — chỉ một số trường, không phải mọi trường."]
    ]
  },
  speaking: [
    { q: "Do you prefer living in the city centre or on the edge of a city? Why?", part: "IELTS Speaking Part 1",
      targets: ["fringe", "prohibitive", "burden", "resilient"],
      model: "I'd rather live on the fringe of the city. Rents in the centre are almost prohibitive for young people like me, and paying them would be a real burden. On the edge of town it's quieter and greener, although the journey to school can be a bit long." },
    { q: "Describe a time when you had to do something difficult without anyone's help. You should say what it was, why it was difficult and how you dealt with it.", part: "IELTS Speaking Part 2",
      targets: ["arduous", "initiative", "resilient", "implement", "imperative"],
      model: "Last summer my parents were away, and our kitchen flooded after a storm. It was an arduous job, because the water was everywhere and nobody could come and help me. I had to use my own initiative: I switched off the electricity, moved everything to a dry place and called a plumber. I made a simple plan and implemented it step by step. I think it was imperative to stay calm. Looking back, I'm proud that I was resilient and didn't panic, and I learned that I can deal with problems on my own." },
    { q: "Should governments make public transport free? Why or why not?", part: "IELTS Speaking Part 3",
      targets: ["implement", "prohibitive", "burden", "imperative", "exhaustive"],
      model: "I think it's a good idea in theory, but it would be hard to implement. For some cities the cost could be prohibitive, and it might become a burden on taxpayers. However, it is imperative to reduce traffic and pollution, so governments should carry out an exhaustive study first and perhaps start with free buses for students and older people." }
  ],
  writing: {
    errors: [
      ["The marathon was really exhaustive, so I slept all afternoon.", "exhaustive", "exhausting", 4],
      ["Caring for three children alone is a heavy burdensome.", "burdensome", "burden", 1],
      ["The price of the tickets was prohibitive expensive.", "prohibitive", "prohibitively", 1],
      ["Children show amazing resilient after an illness.", "resilient", "resilience", 2],
      ["She took the initiate and organised the whole event.", "initiate", "initiative", 2],
      ["The new rules were implementation last year.", "implementation", "implemented", 3],
      ["Monkeys forage on food in the forest every morning.", "on", "for", 3],
      ["It is imperatively that every cyclist wears a helmet.", "imperatively", "imperative", 4],
      ["The hotel was mediocre: the rooms were huge and the food was delicious.", "mediocre", "excellent", 4],
      ["Most cheap hotels are on the fringe in the city.", "in", "of", 5],
      ["The answer to this problem remains elusively.", "elusively", "elusive", 5],
      ["There were stack of books on every table.", "stack", "stacks", 5]
    ],
    prompts: [
      { q: "IELTS Writing Task 2: In many cities, house prices are now so high that young people cannot afford to buy a home. What problems does this cause, and what measures could governments take to solve them? Write at least 150 words.",
        minWords: 150, min: 5,
        targets: ["prohibitive", "burden", "fringe", "implement", "imperative", "initiative", "exhaustive", "resilient"],
        model: "In many large cities, house prices have become prohibitive for young people. This essay will discuss the main problems this causes and suggest some solutions.\n\nThe first problem is financial. Many young adults spend more than half of their salary on rent, which is a heavy burden and leaves little money for saving or starting a family. In addition, people are forced to move to the fringe of the city, where housing is cheaper. As a result, they face long and arduous journeys to work every day, which increases traffic and pollution.\n\nGovernments could take several measures. First, it is imperative that they build more affordable homes and implement rules to limit sharp rent increases. Second, they could take the initiative by offering low-interest loans to first-time buyers. Finally, an exhaustive study of empty buildings could show which ones can be turned into flats.\n\nIn conclusion, high house prices create serious problems, but with the right policies, cities can become fairer places for young people." },
      { q: "Write a short paragraph (at least 80 words) about an animal or a person that you admire. Use at least 5 target words.",
        minWords: 80, min: 5,
        targets: ["resilient", "prolific", "initiative", "arduous", "elusive", "forage", "mediocre", "imperative"],
        model: "I really admire my grandmother. When she was young, life was arduous: she had to walk ten kilometres to school and help on the farm every day. However, she was incredibly resilient and never gave up. She was also a prolific cook — she could make dozens of dishes from very simple ingredients. She always showed great initiative, for example by starting a small business selling cakes. For her, it was imperative to work hard and help others, and success was never an elusive dream." }
    ]
  }
};

(window.LESSONS = window.LESSONS || {}).cm2 = window.LESSON = {
  id: "cm2", unit: 4, name: "Context & meaning – Vocabulary (bài 2)", kicker: "Unit 4 · Context & meaning – từ vựng",
  leadVi: "15 từ vựng học thuật ở <b>bài 2 – Context &amp; meaning</b>: <b>burden, prolific, initiative, resilient, sway, elusive, implement, arduous, fringe, prohibitive, exhaustive, forage, stacks, imperative, mediocre</b>. Đọc kỹ <b>manh mối trong câu</b> để chọn từ đúng.",
  leadEn: "15 academic words from <b>exercise 2 – Context &amp; meaning</b>: <b>burden, prolific, initiative, resilient, sway, elusive, implement, arduous, fringe, prohibitive, exhaustive, forage, stacks, imperative, mediocre</b>. Use the <b>clues in each sentence</b> to choose the right word.",
  stack: ["elusive?", "arduous?", "context clue ✓"],
  hideGroupInChip: true,
  strVi: { h1: "Đoán nghĩa từ <em>ngữ cảnh</em> thật giỏi!", set_book: "Manh mối ngữ cảnh (15 câu)", chipBook: "🔍 Manh mối ngữ cảnh · ",
           note: "Tìm <b>manh mối</b> trong câu (ví dụ, giải thích, từ trái nghĩa, kết quả) trước khi chọn. Chú ý <b>dạng từ</b> (n / v / adj / adv) ở phần luyện thêm. Làm xong nhớ gửi kết quả cho cô!" },
  strEn: { h1: "Become a <em>context</em> detective!", set_book: "Context clues (15 sentences)", chipBook: "🔍 Context clues · ",
           note: "Look for <b>clues</b> in the sentence (examples, explanations, opposites, results) before you choose. Watch the <b>word form</b> (n / v / adj / adv) in the extra practice. Send your result to your teacher when you finish!" },
  pairs: PAIRS_CM, notesEn: NOTES_CM, words: WORDS_CM, skills: SKILLS_CM
};
