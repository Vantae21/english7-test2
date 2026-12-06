/* English 7 · Unit 5 — ĐỀ KIỂM TRA (định dạng 40 câu như đề Test 01 của cô) và BÀI NGHE */
window.E7_SETS = window.E7_SETS || {};

const SIGN = (ico, txt, bg) => `<div class="sign" style="--sg:${bg||"#E53935"}"><div class="sg-i">${ico}</div><div class="sg-t">${txt}</div></div>`;

E7_SETS.t2 = { title: "Unit 5 · Test 02", sub: "Đề luyện 40 câu · 45 phút", icon: "🏆", cat: "test", time: 45, instant: false, exam: true,
  sections: [
  { inst: "Chọn từ có phần gạch chân phát âm khác ba từ còn lại.", items: [
    { t:"mc", q:"", o:["b<u>ee</u>f","t<u>ea</u>","br<u>ea</u>d","m<u>ea</u>t"], a:2, e:"bread /e/; beef, tea, meat /iː/." },
    { t:"mc", q:"", o:["f<u>or</u>k","p<u>or</u>k","b<u>o</u>ttle","s<u>au</u>ce"], a:2, e:"bottle /ɒ/; fork, pork, sauce /ɔː/." }
  ]},
  { inst: "Chọn từ có trọng âm chính khác ba từ còn lại.", items: [
    { t:"mc", q:"", o:["butter","sugar","pepper","delicious"], a:3, e:"delicious /dɪˈlɪʃəs/ trọng âm 2; các từ còn lại trọng âm 1." },
    { t:"mc", q:"", o:["omelette","lemonade","pancake","sausage"], a:1, e:"lemonade /ˌleməˈneɪd/ trọng âm 3; các từ còn lại trọng âm 1." }
  ]},
  { inst: "Chọn đáp án đúng.", items: [
    { t:"mc", q:"There aren't ___ eggs left in the fridge.", o:["some","any","a","an"], a:1, e:"Phủ định + số nhiều → any." },
    { t:"mc", q:"How ___ does a bowl of eel soup cost?", o:["many","much","long","often"], a:1, e:"Hỏi giá: How much does … cost?" },
    { t:"mc", q:"I'm thirsty. Can I have a glass of ___?", o:["pork","tofu","lemonade","bread"], a:2, e:"Khát → đồ uống: lemonade." },
    { t:"mc", q:"To make the broth, we ___ beef bones for a long time.", o:["fry","stew","order","beat"], a:1, e:"stew = hầm, ninh xương lâu để làm nước dùng." },
    { t:"mc", q:"You need two ___ of sugar for this recipe.", o:["tablespoons","slices","loaves","bars"], a:0, e:"two tablespoons of sugar = hai thìa canh đường." },
    { t:"mc", q:"My brother doesn't like sweet food, so he never eats ___ cake.", o:["many","much","a","an"], a:1, e:"cake (bánh nói chung) không đếm được, câu phủ định → much." },
    { t:"mc", q:"\"Would you like some more rice?\" – \"___\"", o:["No, thanks. I'm full.","Yes, I don't.","It's delicious rice.","I'd like to order."], a:0, e:"Từ chối lời mời lịch sự: No, thanks. I'm full." },
    { t:"mc", q:"The ___ of this dish are pork, onion and fish sauce.", o:["recipes","ingredients","menus","meals"], a:1, e:"ingredients = nguyên liệu." }
  ]},
  { inst: "Đọc thông báo và chọn đáp án đúng cho mỗi chỗ trống từ 13 đến 16.",
    passage: `<h4>🌯 Cooking Class for Teens – Learn to Make Vietnamese Spring Rolls!</h4><p>Do you want to cook <b class="bl">(13)</b> special dish for your family? Join our cooking class at the Community Centre <b class="bl">(14)</b> Sunday morning, from 8:30 to 10:30. Our chef will show you how to <b class="bl">(15)</b> spring rolls step by step. All the <b class="bl">(16)</b> such as pork, shrimp, carrots and rice paper are free. Places are limited, so sign up early!</p>`,
    items: [
    { t:"mc", q:"(13)", o:["a","an","some","any"], a:0, e:"a special dish (đếm được số ít, special bắt đầu bằng phụ âm)." },
    { t:"mc", q:"(14)", o:["in","at","on","from"], a:2, e:"on + thứ: on Sunday morning." },
    { t:"mc", q:"(15)", o:["do","make","take","go"], a:1, e:"make spring rolls = làm nem." },
    { t:"mc", q:"(16)", o:["ingredients","kitchens","menus","customers"], a:0, e:"Nguyên liệu (pork, shrimp, carrots…) được miễn phí." }
  ]},
  { inst: "Chọn thứ tự đúng để tạo thành đoạn hội thoại hợp lý.", items: [
    { t:"mc", q:"a. B: I'd like beef noodle soup, please.<br>b. A: Hello. What would you like to eat?<br>c. A: And what about drinks?<br>d. B: A glass of winter melon juice, please.", o:["b – a – c – d","b – c – a – d","a – b – c – d","d – c – b – a"], a:0, e:"Hỏi món ăn (b) → gọi món (a) → hỏi đồ uống (c) → gọi đồ uống (d)." },
    { t:"mc", q:"Chọn câu kết thúc phù hợp nhất cho đoạn hội thoại ở câu 17.", o:["OK. Your food will be ready in ten minutes.","No, I don't like it.","Yes, I'm a student.","Here's your money."], a:0, e:"Người phục vụ xác nhận đơn: món ăn sẽ có sau 10 phút." }
  ]},
  { inst: "Đọc đoạn văn và chọn đáp án đúng cho mỗi chỗ trống từ 19 đến 24.",
    passage: `<p>In my family, my mother usually <b class="bl">(19)</b> the meals. Every Sunday, she makes a special dish – fried spring rolls. First, she mixes minced pork, carrots, onions and <b class="bl">(20)</b> eggs together. Then she wraps the mixture in rice paper and fries the rolls until they are golden. The spring rolls are crispy and <b class="bl">(21)</b>. We often eat them <b class="bl">(22)</b> fresh herbs and fish sauce. My mother says that we shouldn't eat too <b class="bl">(23)</b> fried food because it is not good <b class="bl">(24)</b> our health. So we only have spring rolls once a week.</p>`,
    items: [
    { t:"mc", q:"(19)", o:["cooks","cook","cooking","to cook"], a:0, e:"Hiện tại đơn, chủ ngữ số ít → cooks." },
    { t:"mc", q:"(20)", o:["a","an","some","much"], a:2, e:"eggs số nhiều, khẳng định → some." },
    { t:"mc", q:"(21)", o:["delicious","deliciously","delicacy","delight"], a:0, e:"Sau be + and nối hai tính từ: crispy and delicious." },
    { t:"mc", q:"(22)", o:["on","with","at","for"], a:1, e:"eat … with fresh herbs = ăn kèm rau thơm." },
    { t:"mc", q:"(23)", o:["many","much","lots","a lot"], a:1, e:"too much + không đếm được (food)." },
    { t:"mc", q:"(24)", o:["at","with","for","to"], a:2, e:"good for one's health." }
  ]},
  { inst: "Chọn câu có nghĩa gần nhất với câu cho sẵn.", items: [
    { t:"mc", q:"How much is this bottle of fish sauce?", o:["What is the price of this bottle of fish sauce?","How many bottles of fish sauce are there?","How much fish sauce is in the bottle?","What is this bottle of fish sauce?"], a:0, e:"How much is …? = What is the price of …?" },
    { t:"mc", q:"There aren't many apples in the basket.", o:["There are only a few apples in the basket.","There are a lot of apples in the basket.","There isn't any apple in the basket.","There is much apple in the basket."], a:0, e:"not many = only a few (chỉ có một ít)." }
  ]},
  { inst: "Chọn câu được viết đúng từ các từ gợi ý.", items: [
    { t:"mc", q:"My sister / like / eat / pancakes / honey / breakfast.", o:["My sister likes eating pancakes with honey for breakfast.","My sister like eat pancakes with honey in breakfast.","My sister likes eat pancakes and honey to breakfast.","My sister liking eating pancakes with honey at breakfast."], a:0, e:"like + V-ing; with honey; for breakfast." },
    { t:"mc", q:"How many / cans / juice / we / need / party?", o:["How many cans of juice do we need for the party?","How many cans juice we need for party?","How much cans of juice do we need for the party?","How many can of juice does we need to the party?"], a:0, e:"How many + cans of juice + do we need + for the party?" }
  ]},
  { inst: "Đọc biển báo / thông báo và chọn đáp án đúng.", items: [
    { t:"mc", q:"What does the sign say?" + SIGN("🚫🍔🥤", "NO FOOD OR DRINK<br>IN THE LIBRARY"), o:["You can't eat or drink in the library.","You can buy food in the library.","You must bring drinks to the library.","Food and drink are free in the library."], a:0, e:"Không được mang đồ ăn, thức uống vào thư viện." },
    { t:"mc", q:"What does the notice ask you to do?" + SIGN("🧼🙌", "PLEASE WASH YOUR HANDS<br>BEFORE AND AFTER EATING", "#1E88E5"), o:["Wash your hands only after eating.","Wash your hands before and after meals.","Don't eat here.","Hand washing is not necessary."], a:1, e:"Rửa tay trước và sau khi ăn." }
  ]},
  { inst: "Đọc đoạn văn và chọn câu trả lời đúng cho các câu từ 31 đến 36.",
    passage: `<h4>🍳 Breakfast around Viet Nam</h4><p>Breakfast is an important meal of the day. In Viet Nam, people have many different kinds of breakfast. In the North, many people enjoy a hot bowl of pho or bun rieu. In the Central region, bun bo Hue is very popular because people there love spicy food. In the South, people often have com tam – broken rice with grilled pork, a fried egg and fish sauce. Nowadays, many students in big cities eat banh mi because it is cheap, quick and easy to carry. Doctors say that a good breakfast should include some protein, like eggs or meat, and some vegetables or fruit. Students who have breakfast every day can study better and feel less tired. So don't <b><u>skip</u></b> breakfast, even when you are in a hurry!</p>`,
    items: [
    { t:"mc", q:"What is the main idea of the passage?", o:["Breakfast in Viet Nam and why it is important.","How to cook pho.","Why students don't eat breakfast.","Food in the South of Viet Nam."], a:0, e:"Bài nói về các món ăn sáng ở Việt Nam và tầm quan trọng của bữa sáng." },
    { t:"mc", q:"Why is bun bo Hue popular in the Central region?", o:["People there love spicy food.","It is very cheap.","It is easy to carry.","It has a fried egg."], a:0, e:"\"…because people there love spicy food.\"" },
    { t:"mc", q:"Which of the following is NOT mentioned as part of com tam?", o:["broken rice","grilled pork","a fried egg","tofu"], a:3, e:"Com tam gồm broken rice, grilled pork, a fried egg, fish sauce – không có tofu." },
    { t:"mc", q:"Why do many students in big cities eat banh mi?", o:["It is cheap, quick and easy to carry.","Doctors tell them to.","It is spicy.","It has a lot of vegetables."], a:0, e:"\"…because it is cheap, quick and easy to carry.\"" },
    { t:"mc", q:"The word \"<b>skip</b>\" in the passage is CLOSEST in meaning to ___.", o:["miss","cook","enjoy","buy"], a:0, e:"skip = bỏ qua = miss." },
    { t:"mc", q:"According to doctors, a good breakfast should have ___.", o:["some protein and some vegetables or fruit","only bread","lots of sugar","spicy food"], a:0, e:"\"…should include some protein, like eggs or meat, and some vegetables or fruit.\"" }
  ]},
  { inst: "Bốn cụm từ / câu đã bị lấy ra khỏi đoạn văn. Chọn phương án phù hợp cho mỗi chỗ trống từ 37 đến 40.",
    passage: `<p><b>Banh xeo</b> is a crispy pancake from the South of Viet Nam. Its name comes from the sound the batter makes <b class="bl">(37)</b>. The batter is made from rice flour, water and turmeric, <b class="bl">(38)</b>. <b class="bl">(39)</b>? First, you pour the batter into a hot pan. Then you add some pork, shrimp and bean sprouts and fold the pancake in half. <b class="bl">(40)</b> with lettuce, fresh herbs and a sweet and sour fish sauce.</p>
<div class="opts4"><span><b>A</b> – which gives the pancake its yellow colour</span><span><b>B</b> – How do people cook it</span><span><b>C</b> – when it is poured into a hot pan</span><span><b>D</b> – Banh xeo is usually eaten</span></div>`,
    choices: ["A","B","C","D"],
    items: [
    { t:"sel", q:"(37)", a:2, e:"Tên gọi xuất phát từ tiếng xèo khi bột được đổ vào chảo nóng." },
    { t:"sel", q:"(38)", a:0, e:"which bổ nghĩa cho turmeric (nghệ) – làm bánh có màu vàng." },
    { t:"sel", q:"(39)", a:1, e:"Chỗ trống đứng trước dấu ? → câu hỏi How do people cook it." },
    { t:"sel", q:"(40)", a:3, e:"Banh xeo is usually eaten with lettuce…" }
  ]}
]};

E7_SETS.t3 = { title: "Unit 5 · Test 03", sub: "Đề luyện 40 câu · 45 phút", icon: "🥇", cat: "test", time: 45, instant: false, exam: true,
  sections: [
  { inst: "Chọn từ có phần gạch chân phát âm khác ba từ còn lại.", items: [
    { t:"mc", q:"", o:["s<u>ou</u>p","f<u>oo</u>d","j<u>ui</u>ce","c<u>oo</u>k"], a:3, e:"cook /ʊ/; soup, food, juice /uː/." },
    { t:"mc", q:"", o:["dr<u>i</u>nk","r<u>i</u>ce","ch<u>i</u>cken","f<u>i</u>sh"], a:1, e:"rice /aɪ/; drink, chicken, fish /ɪ/." }
  ]},
  { inst: "Chọn từ có trọng âm chính khác ba từ còn lại.", items: [
    { t:"mc", q:"", o:["prepare","order","butter","menu"], a:0, e:"prepare /prɪˈpeə/ trọng âm 2; còn lại trọng âm 1." },
    { t:"mc", q:"", o:["ingredient","potato","banana","vegetable"], a:3, e:"vegetable /ˈvedʒtəbl/ trọng âm 1; còn lại trọng âm 2." }
  ]},
  { inst: "Chọn đáp án đúng.", items: [
    { t:"mc", q:"Is there ___ orange juice in the bottle?", o:["some","any","a","an"], a:1, e:"Câu hỏi + không đếm được → any." },
    { t:"mc", q:"I usually have ___ apple and a glass of milk for breakfast.", o:["a","an","some","any"], a:1, e:"an apple." },
    { t:"mc", q:"Mix flour, eggs and milk, then fry the mixture to make ___.", o:["spring rolls","pancakes","broth","eel soup"], a:1, e:"Bột mì + trứng + sữa, rán lên → pancakes." },
    { t:"mc", q:"\"___ do you drink coffee?\" – \"Twice a day.\"", o:["How much","How often","How many","How long"], a:1, e:"Twice a day trả lời cho How often (bao lâu một lần)." },
    { t:"mc", q:"There is only ___ water in the bottle. You should buy more.", o:["many","a few","a little","lots"], a:2, e:"a little + không đếm được = một ít." },
    { t:"mc", q:"We don't have ___ bread, so I'll go to the bakery.", o:["some","many","much","a lot"], a:2, e:"Phủ định + không đếm được → much." },
    { t:"mc", q:"A: \"Can I take your order?\" – B: \"___\"", o:["Yes, I'd like fried rice and a glass of juice.","Yes, you can't.","I'm a waiter.","No, it's my food."], a:0, e:"Trả lời người phục vụ bằng cách gọi món." },
    { t:"mc", q:"Cooking at home is cheaper and ___ than eating out.", o:["healthier","healthy","more healthy","health"], a:0, e:"So sánh hơn của healthy → healthier." }
  ]},
  { inst: "Đọc thông báo và chọn đáp án đúng cho mỗi chỗ trống từ 13 đến 16.",
    passage: `<h4>🥗 Healthy Food Day at School!</h4><p>This Friday, our school canteen will <b class="bl">(13)</b> a Healthy Food Day. Students can try many dishes made <b class="bl">(14)</b> fresh vegetables, fruit and fish. There will <b class="bl">(15)</b> no soft drinks – only water, milk and fruit juice. Come and learn how to <b class="bl">(16)</b> healthy meals!</p>`,
    items: [
    { t:"mc", q:"(13)", o:["hold","holds","holding","held"], a:0, e:"will + V nguyên mẫu → hold." },
    { t:"mc", q:"(14)", o:["by","from","at","in"], a:1, e:"made from = được làm từ." },
    { t:"mc", q:"(15)", o:["are","be","is","being"], a:1, e:"will + be." },
    { t:"mc", q:"(16)", o:["prepare","prepares","preparing","preparation"], a:0, e:"how to + V nguyên mẫu." }
  ]},
  { inst: "Chọn thứ tự đúng để tạo thành đoạn hội thoại hợp lý.", items: [
    { t:"mc", q:"a. B: There are only three, so I'll buy some more.<br>b. A: Mum, how many eggs are there in the fridge?<br>c. A: Can you buy some milk too?<br>d. B: Sure. How much milk do you need?", o:["b – a – c – d","a – b – c – d","b – c – a – d","c – d – b – a"], a:0, e:"Hỏi về trứng (b) → trả lời (a) → nhờ mua sữa (c) → hỏi lượng sữa (d)." },
    { t:"mc", q:"Chọn câu kết thúc phù hợp nhất cho đoạn hội thoại ở câu 17.", o:["Two bottles, please.","Two kilos of eggs.","It's 30,000 dong.","Yes, I do."], a:0, e:"Trả lời How much milk? → Two bottles, please." }
  ]},
  { inst: "Đọc lá thư và chọn đáp án đúng cho mỗi chỗ trống từ 19 đến 24.",
    passage: `<p>Hi Tom,</p><p>Thank you for your email. You asked me about Vietnamese food, <b class="bl">(19)</b> I want to tell you about bun cha, my favourite dish. It's a popular dish in Ha Noi. It <b class="bl">(20)</b> of rice vermicelli, grilled pork and a bowl of sweet and sour fish sauce. People usually eat it with <b class="bl">(21)</b> fresh herbs. To make good bun cha, you need to choose good pork and grill it <b class="bl">(22)</b> charcoal. It's not very expensive – a bowl costs about 40,000 dong. If you come to Ha Noi, I will take you to the best bun cha restaurant <b class="bl">(23)</b> my neighbourhood. I'm sure you will love <b class="bl">(24)</b>!</p><p>Best wishes,<br>Mai</p>`,
    items: [
    { t:"mc", q:"(19)", o:["but","so","because","or"], a:1, e:"so = vì vậy (bạn hỏi nên mình kể)." },
    { t:"mc", q:"(20)", o:["consists","makes","includes","contains"], a:0, e:"consist of = gồm có." },
    { t:"mc", q:"(21)", o:["any","an","some","much"], a:2, e:"Khẳng định + số nhiều → some." },
    { t:"mc", q:"(22)", o:["over","under","at","in"], a:0, e:"grill over charcoal = nướng trên than hoa." },
    { t:"mc", q:"(23)", o:["on","at","in","to"], a:2, e:"in my neighbourhood." },
    { t:"mc", q:"(24)", o:["them","it","its","they"], a:1, e:"it thay cho bun cha (tân ngữ)." }
  ]},
  { inst: "Chọn câu có nghĩa gần nhất với câu cho sẵn.", items: [
    { t:"mc", q:"My mother cooks very well.", o:["My mother is a good cook.","My mother is a good cooker.","My mother cooks badly.","My mother doesn't cook."], a:0, e:"cook (n) = đầu bếp; cooker = cái nồi/bếp." },
    { t:"mc", q:"Lan likes tea more than coffee.", o:["Lan prefers tea to coffee.","Lan likes coffee more than tea.","Lan doesn't like tea.","Lan likes tea and coffee equally."], a:0, e:"like A more than B = prefer A to B." }
  ]},
  { inst: "Chọn câu được viết đúng từ các từ gợi ý.", items: [
    { t:"mc", q:"There / be / some / bread / and / two / sausages / plate.", o:["There is some bread and two sausages on the plate.","There are some bread and two sausage on plate.","There is some breads and two sausages in the plate.","There be some bread and two sausages on the plate."], a:0, e:"Danh từ đầu tiên (bread) không đếm được → There is; on the plate." },
    { t:"mc", q:"How much / it / cost / buy / ingredients / this dish?", o:["How much does it cost to buy the ingredients for this dish?","How much it costs buy ingredients this dish?","How many does it cost to buy the ingredients for this dish?","How much do it cost buying the ingredients for this dish?"], a:0, e:"How much does it cost + to V?" }
  ]},
  { inst: "Đọc biển báo / thông báo và chọn đáp án đúng.", items: [
    { t:"mc", q:"What does the sign mean?" + SIGN("🔥🍲", "CAUTION!<br>HOT SOUP", "#F57C00"), o:["Be careful, the soup is very hot.","The soup is free.","Don't eat soup here.","The soup is cold."], a:0, e:"Caution = cẩn thận: súp rất nóng." },
    { t:"mc", q:"What does the notice say?" + SIGN("👨‍🍳🚫", "KITCHEN<br>STAFF ONLY", "#6D4C41"), o:["Only workers can go into the kitchen.","Everyone can cook in the kitchen.","The kitchen is closed forever.","Customers must wash dishes."], a:0, e:"Staff only = chỉ dành cho nhân viên." }
  ]},
  { inst: "Đọc đoạn văn và chọn câu trả lời đúng cho các câu từ 31 đến 36.",
    passage: `<h4>🍔 Healthy eating for teenagers</h4><p>Many teenagers today love fast food like burgers, fried chicken and pizza. Fast food is tasty and quick, but it often has a lot of fat, salt and sugar. Eating too much fast food can make people put on weight and feel tired. Soft drinks are also popular, but a can of cola has about seven teaspoons of sugar! Experts say teenagers should eat three main meals a day with lots of vegetables, fruit, rice or bread, and some meat, fish, eggs or tofu. They should drink about two litres of water a day <b><u>instead of</u></b> soft drinks. Cooking at home with your family is a good idea, too. Home-cooked food is usually healthier and cheaper than food from restaurants, and it's a great chance to spend time together.</p>`,
    items: [
    { t:"mc", q:"What is the best title for the passage?", o:["Healthy eating for teenagers","How to make pizza","Popular soft drinks","Restaurants in the city"], a:0, e:"Bài đưa ra lời khuyên ăn uống lành mạnh cho tuổi teen." },
    { t:"mc", q:"Fast food often has a lot of ___.", o:["fat, salt and sugar","vitamins","vegetables","water"], a:0, e:"\"…it often has a lot of fat, salt and sugar.\"" },
    { t:"mc", q:"How much sugar is there in a can of cola?", o:["About seven teaspoons","Two litres","Seven tablespoons","A little"], a:0, e:"\"…a can of cola has about seven teaspoons of sugar!\"" },
    { t:"mc", q:"The phrase \"<b>instead of</b>\" is CLOSEST in meaning to ___.", o:["in place of","together with","because of","after"], a:0, e:"instead of = thay vì = in place of." },
    { t:"mc", q:"Which of the following is NOT true according to the passage?", o:["Teenagers should drink about two litres of water a day.","Home-cooked food is usually healthier.","Experts say teenagers should eat fast food every day.","Fast food can make people put on weight."], a:2, e:"Chuyên gia không khuyên ăn đồ ăn nhanh mỗi ngày." },
    { t:"mc", q:"Why is cooking at home a good idea?", o:["The food is healthier and cheaper, and families spend time together.","It is quicker than fast food.","You can eat a lot of fried chicken.","You don't need vegetables."], a:0, e:"\"Home-cooked food is usually healthier and cheaper… a great chance to spend time together.\"" }
  ]},
  { inst: "Bốn cụm từ / câu đã bị lấy ra khỏi đoạn văn. Chọn phương án phù hợp cho mỗi chỗ trống từ 37 đến 40.",
    passage: `<p><b>Banh chung</b> is a traditional square cake of Viet Nam. People often make it <b class="bl">(37)</b>. The main ingredients are sticky rice, green beans and pork, <b class="bl">(38)</b>. <b class="bl">(39)</b>? The cake has to be boiled for about ten to twelve hours. <b class="bl">(40)</b>, and they tell stories while waiting for the cake to be ready.</p>
<div class="opts4"><span><b>A</b> – which are wrapped in dong leaves</span><span><b>B</b> – How long does it take to cook</span><span><b>C</b> – before Tet, the Lunar New Year</span><span><b>D</b> – Many families sit around the fire all night</span></div>`,
    choices: ["A","B","C","D"],
    items: [
    { t:"sel", q:"(37)", a:2, e:"Người ta thường gói bánh chưng trước Tết." },
    { t:"sel", q:"(38)", a:0, e:"which are wrapped in dong leaves – được gói trong lá dong." },
    { t:"sel", q:"(39)", a:1, e:"Chỗ trống trước dấu ? và câu sau trả lời thời gian luộc → How long does it take to cook." },
    { t:"sel", q:"(40)", a:3, e:"Nhiều gia đình ngồi quanh bếp lửa cả đêm, kể chuyện chờ bánh chín." }
  ]}
]};

/* ---------- LISTENING (audio + đề của cô) ---------- */
const IMG = (q) => ["a","b","c"].map(x => `img:img/l1/q${q}${x}.jpg`);
E7_SETS.l1 = { title: "Listening · Unit 5", sub: "5 phần · 25 câu", icon: "🎧", cat: "listening", time: 35, instant: false, exam: true, listening: true,
  sections: [
  { part: "Part 1", inst: "Questions 1 – 5. For each question, choose the correct picture (A, B or C).", audio: "audio/part1.mp3", script: 1, items: [
    { t:"mc", q:"What does Mark want to eat for his dinner?", o:IMG(1), a:1, e:"Mark: \"And I'd like some <b>fried tofu and spring rolls</b> too.\"" },
    { t:"mc", q:"How much is a can of winter melon juice?", o:IMG(2), a:2, e:"\"It says it's <b>10,000 dong</b>.\"" },
    { t:"mc", q:"What does Peter need to buy to make an omelette?", o:IMG(3), a:0, e:"\"There isn't any <b>butter</b> left… I have to go to the supermarket to buy some.\"" },
    { t:"mc", q:"What is Phong's favourite food?", o:IMG(4), a:2, e:"\"I really want a bowl of <b>pho</b>.\" (eel soup is not his favourite)" },
    { t:"mc", q:"How much water does the girl drink every day?", o:IMG(5), a:1, e:"\"No, I drink <b>two litres</b> of mineral water every day.\"" }
  ]},
  { part: "Part 2", inst: "Questions 6 – 10. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.", audio: "audio/part2.mp3",
    passage: `<div class="form"><h4>👩‍🍳 COOKING CLUB</h4><div><span>Day:</span><b>Thursday</b></div><div><span>Time:</span><b class="bl">(6)</b> p.m.</div><div><span>Place:</span>Room <b class="bl">(7)</b></div><div><span>Dish to cook:</span>Linh's <b class="bl">(8)</b> pie</div><div><span>Teacher in charge:</span>Mr. <b class="bl">(9)</b></div><div><span>What to bring:</span>Some <b class="bl">(10)</b></div></div>`,
    items: [
    { t:"fill", q:"(6) Time: ___ p.m.", a:["4.15","4:15","4.15 p.m","4:15 p.m","4.15pm","4:15pm","four fifteen","a quarter past four"], e:"\"The club starts at <b>4.15 p.m.</b>\"" },
    { t:"fill", q:"(7) Place: Room ___", a:["20","twenty"], e:"\"…the school kitchen, which is <b>Room 20</b> on the second floor.\"" },
    { t:"fill", q:"(8) Dish to cook: Linh's ___ pie", a:"apple", e:"\"…to make a delicious <b>apple</b> pie.\"" },
    { t:"fill", q:"(9) Teacher in charge: Mr. ___", a:"cook", e:"\"The teacher for this club is <b>Mr. Cook</b>. C-O-O-K.\"" },
    { t:"fill", q:"(10) What to bring: Some ___", a:"apples", e:"\"…please bring some <b>apples</b> from home.\"" }
  ]},
  { part: "Part 3", inst: "Questions 11 – 15. For each question, choose the correct answer. You will hear Nick talking to his friend, Mai, about a traditional Vietnamese dish.", audio: "audio/part3.mp3", items: [
    { t:"mc", q:"Pho is a special kind of traditional dish in …", o:["Japan","China","Viet Nam"], a:2, e:"\"It is a special kind of traditional dish in <b>Viet Nam</b>.\"" },
    { t:"mc", q:"What are the main ingredients of pho?", o:["Rice noodles and slices of beef or chicken.","Bread and roast pork.","Sticky rice and fried eggs."], a:0, e:"\"The main ingredients are <b>rice noodles and slices of beef or chicken</b>.\"" },
    { t:"mc", q:"The broth for pho is made by stewing …", o:["pork and onions.","beef or chicken bones.","fish and seafood."], a:1, e:"\"…made by stewing <b>beef or chicken bones</b> for a long time.\"" },
    { t:"mc", q:"How is the meat served in pho?", o:["It is cut into big pieces.","It is boneless and cut into thin slices.","It is cooked with lots of butter."], a:1, e:"\"…the meat is <b>boneless and cut into very thin slices</b>.\"" },
    { t:"mc", q:"When do people enjoy pho?", o:["Only for breakfast.","Only for dinner.","At all times of the day."], a:2, e:"\"…people enjoy pho <b>at all times of the day</b>.\"" }
  ]},
  { part: "Part 4", inst: "Questions 16 – 20. For each question, choose the correct answer.", audio: "audio/part4.mp3", items: [
    { t:"mc", q:"You will hear a boy talking about breakfast. What do people in his area often have for breakfast?", o:["Pancakes and milk","Eel soup or toast","Rice, pork and vegetables"], a:1, e:"\"We usually have a bowl of <b>eel soup or just some toast</b> with green tea.\"" },
    { t:"mc", q:"You will hear two friends at a market. How much are two kilos of apples?", o:["20,000 dong","30,000 dong","50,000 dong"], a:2, e:"\"They're <b>50,000 dong</b> for two kilos.\"" },
    { t:"mc", q:"You will hear a family ordering food at a restaurant. What kind of canh (soup) do they order?", o:["Canh with shrimp","Canh with fish","Canh with beef"], a:0, e:"\"<b>With shrimp</b>, please. My children love it.\"" },
    { t:"mc", q:"You will hear two friends talking about a recipe. What ingredient is NOT needed for pancakes?", o:["Milk","Pepper","Flour"], a:1, e:"\"No, <b>pepper</b> and salt are for making an omelette, not pancakes!\"" },
    { t:"mc", q:"You will hear a mother ordering drinks. What drink does she order for her children?", o:["Mineral water","Green tea","Juice"], a:2, e:"\"…and <b>juice</b> for my children.\"" }
  ]},
  { part: "Part 5", inst: "Questions 21 – 25. You will hear Lan talking to her teacher about her friends' favourite food and drink. What is each person's favourite?", audio: "audio/part5.mp3",
    passage: `<div class="opts8"><span><b>A</b> fried tofu</span><span><b>B</b> apple pie</span><span><b>C</b> spring rolls</span><span><b>D</b> winter melon juice</span><span><b>E</b> eel soup</span><span><b>F</b> omelette</span><span><b>G</b> pho</span><span><b>H</b> lemonade</span></div>`,
    choices: ["A","B","C","D","E","F","G","H"],
    items: [
    { t:"sel", q:"21. Mi", a:3, e:"\"Her favourite is <b>winter melon juice</b>.\"" },
    { t:"sel", q:"22. Mark", a:0, e:"\"He really loves <b>fried tofu</b>.\"" },
    { t:"sel", q:"23. Phong", a:6, e:"\"His absolute favourite is <b>pho</b>.\"" },
    { t:"sel", q:"24. Linh", a:1, e:"\"…her favourite food is <b>apple pie</b>.\"" },
    { t:"sel", q:"25. Peter", a:5, e:"\"…his favourite dish is a tomato and cheese <b>omelette</b>!\"" }
  ]}
]};

/* Lời thoại bài nghe (hiện ở phần xem lại sau khi nộp bài) */
window.E7_SCRIPTS = {
 "audio/part1.mp3": `<p><b>1.</b> Waiter: Good evening. What can I get you today? – Mother: We'd like rice with some pork. Oh, could we also have an order of roast chicken and fried vegetables? – Mark: And I'd like some fried tofu and spring rolls too. – Waiter: OK. I'll bring them right away.</p><p><b>2.</b> Girl: What kind of juice would you like? Do you have winter melon juice? – Boy: Yes, we do. How many cans would you like? – Girl: Two, please. By the way, how much is a can of winter melon juice? – Boy: Let me check the menu. It says it's 10,000 dong.</p><p><b>3.</b> Girl: Are you making Peter's omelette recipe? – Boy: Yes. I have five eggs, two tomatoes, an onion, some salt and pepper. – Girl: That's great! But do you have any butter? You need 40 grams of butter. – Boy: Oh no, there isn't any butter left in the fridge. I have to go to the supermarket to buy some now.</p><p><b>4.</b> Girl: Let's go out for lunch, Phong. Do you like eel soup? – Phong: It's okay, but it's not my favourite. I really want a bowl of pho. It's a popular dish in my neighbourhood. – Girl: Sounds great! I love beef noodle soup too. Let's go.</p><p><b>5.</b> Boy: You are very fit. Do you drink lots of water? – Girl: Yes, water is very important for our health. – Boy: How much water do you drink every day? One litre? – Girl: No, I drink two litres of mineral water every day. It keeps me healthy.</p>`,
 "audio/part2.mp3": `<p>Teacher: Hello everyone. If you love food and drink, please join our new Cooking Club! We will meet once a week on Thursdays. The club starts at 4.15 p.m. Please don't be late. We will use the school kitchen, which is Room 20 on the second floor. In our first lesson, we are going to learn how to make a dessert. We will follow Linh's recipe to make a delicious apple pie. The teacher for this club is Mr. Cook. You spell his name C-O-O-K. We have flour, sugar, and milk, but please bring some apples from home because we need a lot of them. See you on Thursday!</p>`,
 "audio/part3.mp3": `<p>Nick: Hi Mai. I am reading a blog post by Phong about a Vietnamese dish. It looks delicious! – Mai: Let me see. Oh, that's pho! It is a special kind of traditional dish in Viet Nam. Have you tried it? – Nick: Not yet. What are its main ingredients? – Mai: The main ingredients are rice noodles and slices of beef or chicken. – Nick: It says here the broth is really tasty. How do they make the soup? – Mai: The broth for pho is made by stewing beef or chicken bones for a long time in a big pot. – Nick: Wow. And what about the meat? Is it cut into big pieces? – Mai: No, the meat is boneless and cut into very thin slices. It's really delicious. – Nick: I want to try it for lunch. When do people usually have pho? – Mai: Well, people enjoy pho at all times of the day, even for breakfast or a late night snack!</p>`,
 "audio/part4.mp3": `<p><b>16.</b> Boy: In my neighbourhood, people often have three or four meals a day. Lunch is the main meal, and we usually have rice, fresh vegetables, and seafood or meat for dinner. But for breakfast, people in my area often eat simply. We usually have a bowl of eel soup or just some toast with green tea.</p><p><b>17.</b> Mark: The fruit here looks very fresh. How much is a bottle of mineral water? – Mi: It's 5,000 dong. – Mark: I see. And how much are two kilos of apples? I want to buy some. – Mi: They're 50,000 dong for two kilos.</p><p><b>18.</b> Waiter: Would you like any canh? It's a kind of Vietnamese soup. We often have it with rice. – Father: Let me see... I think we'll try some canh. – Waiter: Would you like canh with shrimp or fish? – Father: With shrimp, please. My children love it.</p><p><b>19.</b> Boy: What do we need to make pancakes this afternoon? – Girl: Let's look at the recipe. We need two eggs, a tablespoon of sugar, five tablespoons of flour, 100 millilitres of milk, and 15 grams of butter. – Boy: Okay. Do we need any pepper or salt? – Girl: No, pepper and salt are for making an omelette, not pancakes!</p><p><b>20.</b> Waiter: Would you like anything to drink? We have a lot of drinks: juice, lemonade, green tea, mineral water... – Mother: Let's see. Mineral water for me, green tea for my husband, and juice for my children. – Waiter: Thank you. I'll be right back.</p>`,
 "audio/part5.mp3": `<p>Teacher: Lan, we are planning a food festival. Can you tell me what your friends like? What about Mi? – Lan: Mi loves sweet drinks. Her favourite is winter melon juice. – Teacher: Great. And Mark? Does he like roast chicken? – Lan: No, Mark prefers vegetarian food. He really loves fried tofu. – Teacher: What about Phong? – Lan: Phong is a big fan of traditional food. His absolute favourite is pho - beef noodle soup. He eats it every weekend! – Teacher: And Linh? – Lan: Linh loves baking. She makes excellent desserts, but her favourite food is apple pie. – Teacher: Excellent. What about Peter? – Lan: Peter loves eggs. He can't cook many things, but his favourite dish is a tomato and cheese omelette!</p>`
};
