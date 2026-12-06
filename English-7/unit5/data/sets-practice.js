/* English 7 · Unit 5 — BÀI LUYỆN TẬP
   Mỗi câu:
     { t:"mc",   q:"câu hỏi", o:["A","B","C","D"], a:chỉ số đáp án đúng (0 = A), e:"giải thích" }
     { t:"fill", q:"câu có ___", a:"đáp án" hoặc ["đáp án 1","đáp án 2"], e:"..." }   (học sinh gõ)
     { t:"order", a:"Câu đúng hoàn chỉnh.", e:"..." }                                  (bấm sắp xếp từ)
     { t:"sel",  q:"...", a:chỉ số trong section.choices }                             (chọn từ danh sách)
*/
window.E7_SETS = window.E7_SETS || {};
const ABCD = ["a", "an", "some", "any"];

/* ---------- LÝ THUYẾT NGỮ PHÁP ---------- */
window.E7_THEORY = {
  aan: `<h4>🍎 a / an / some / any</h4>
<table><tr><th></th><th>Danh từ đếm được số ít</th><th>Danh từ đếm được số nhiều</th><th>Danh từ không đếm được</th></tr>
<tr><td><b>(+)</b> khẳng định</td><td><b>a</b> banana · <b>an</b> egg</td><td><b>some</b> eggs</td><td><b>some</b> milk</td></tr>
<tr><td><b>(–)</b> phủ định</td><td>not … <b>a / an</b></td><td>not … <b>any</b> eggs</td><td>not … <b>any</b> milk</td></tr>
<tr><td><b>(?)</b> nghi vấn</td><td><b>a / an</b>?</td><td><b>any</b> eggs?</td><td><b>any</b> milk?</td></tr></table>
<ul><li><b>an</b> đứng trước từ bắt đầu bằng <u>nguyên âm</u> (a, e, i, o, u): <i>an apple, an onion, an omelette</i>; và trước <i>h</i> câm: <i>an hour</i>.</li>
<li><b>some</b> dùng trong <b>lời mời / đề nghị</b> dù là câu hỏi: <i>Would you like <b>some</b> tea? · Can I have <b>some</b> water?</i></li></ul>`,
  much: `<h4>🧂 much / many / a lot of / lots of</h4>
<table><tr><th></th><th>Đếm được số nhiều</th><th>Không đếm được</th></tr>
<tr><td><b>many</b></td><td>✔ (thường trong câu phủ định, câu hỏi)<br><i>There aren't <b>many</b> apples.</i></td><td>✘</td></tr>
<tr><td><b>much</b></td><td>✘</td><td>✔ (thường trong câu phủ định, câu hỏi)<br><i>There isn't <b>much</b> rice.</i></td></tr>
<tr><td><b>a lot of / lots of</b></td><td colspan="2">✔ cả hai loại, thường dùng trong câu khẳng định<br><i>She drinks <b>a lot of</b> water. · He eats <b>lots of</b> eggs.</i></td></tr></table>
<ul><li>Không nói <s>a lot</s> + danh từ, phải có <b>of</b>: <i>a lot <b>of</b> sugar</i>.</li><li><b>too much</b> + không đếm được: <i>too much salt</i> · <b>too many</b> + đếm được: <i>too many sweets</i>.</li></ul>`,
  how: `<h4>❓ How much / How many</h4>
<ul><li><b>How many</b> + danh từ đếm được số nhiều + are there / do you …?<br><i>How many <b>eggs</b> do we need? – Three.</i></li>
<li><b>How much</b> + danh từ không đếm được + is there / do you …?<br><i>How much <b>flour</b> do we need? – 200 grams.</i></li>
<li>Hỏi <b>giá</b>: <b>How much is</b> + danh từ số ít? · <b>How much are</b> + danh từ số nhiều?<br><i>How much <b>is</b> a bowl of pho? – It's 40,000 dong.<br>How much <b>are</b> the apples? – They're 50,000 dong.</i></li></ul>
<p>💡 Đơn vị đo giúp đếm danh từ không đếm được: <i>a glass of milk, two bottles of water, a can of juice, a tablespoon of sugar, a kilo of beef</i> → <b>How many glasses of milk …?</b></p>`
};

/* ---------- TỪ VỰNG ---------- */
E7_SETS.v1 = { title: "Vocabulary check", sub: "Kiểm tra từ vựng Unit 5", icon: "🥢", cat: "vocab", time: 12, instant: true,
  sections: [
  { inst: "Chọn nghĩa tiếng Việt đúng của từ in đậm.", items: [
    { t:"mc", q:"<b>broth</b>", o:["nước dùng","nước mắm","nước chanh","bột mì"], a:0, e:"broth /brɒθ/ = nước dùng, nước hầm." },
    { t:"mc", q:"<b>ingredient</b>", o:["món ăn","nguyên liệu","công thức","thực đơn"], a:1, e:"ingredient = thành phần, nguyên liệu." },
    { t:"mc", q:"<b>stew</b>", o:["chiên","xào","hầm, ninh","nướng"], a:2, e:"stew = hầm, ninh (nấu lâu trong nồi)." },
    { t:"mc", q:"<b>flour</b>", o:["hoa","bơ","đường","bột mì"], a:3, e:"flour /ˈflaʊə/ = bột mì. Đừng nhầm với flower (hoa) – hai từ phát âm giống nhau!" },
    { t:"mc", q:"<b>tablespoon</b>", o:["thìa canh","thìa cà phê","cái nĩa","cái bàn"], a:0, e:"tablespoon = thìa canh (to); teaspoon = thìa cà phê (nhỏ)." },
    { t:"mc", q:"<b>winter melon juice</b>", o:["nước dưa hấu","nước bí đao","nước ép táo","sinh tố"], a:1, e:"winter melon juice = nước bí đao." },
    { t:"mc", q:"<b>fried tofu</b>", o:["rau xào","trứng tráng","đậu phụ rán","cá chiên"], a:2, e:"fried tofu = đậu phụ (đậu hũ) rán." },
    { t:"mc", q:"<b>order</b> (v)", o:["chuẩn bị","nấu","dọn bàn","gọi món"], a:3, e:"order = gọi món (ở nhà hàng)." }
  ]},
  { inst: "Nhìn hình, chọn từ tiếng Anh đúng.", items: [
    { t:"mc", q:"<span class='emo'>🌯</span>", o:["pancake","spring roll","toast","omelette"], a:1, e:"🌯 spring roll = nem rán, chả giò." },
    { t:"mc", q:"<span class='emo'>🍋🥤</span>", o:["lemonade","mineral water","green tea","milk"], a:0, e:"lemonade = nước chanh." },
    { t:"mc", q:"<span class='emo'>🧂</span>", o:["sugar","pepper","salt","butter"], a:2, e:"🧂 salt = muối." },
    { t:"mc", q:"<span class='emo'>🥞</span>", o:["omelette","bread","sausage","pancake"], a:3, e:"🥞 pancake = bánh kếp." },
    { t:"mc", q:"<span class='emo'>🥫</span>", o:["can","glass","cup","bottle"], a:0, e:"🥫 can = lon, hộp." },
    { t:"mc", q:"<span class='emo'>🍗</span>", o:["eel soup","roast chicken","beef","shrimp"], a:1, e:"🍗 roast chicken = gà quay." }
  ]},
  { inst: "Gõ từ tiếng Anh có nghĩa cho sẵn (gợi ý chữ cái đầu).", items: [
    { t:"fill", q:"thịt bò → b___", a:"beef", e:"beef = thịt bò; pork = thịt lợn." },
    { t:"fill", q:"tôm → s___", a:"shrimp", e:"shrimp /ʃrɪmp/ = tôm." },
    { t:"fill", q:"nước mắm → f___ s___", a:"fish sauce", e:"fish sauce = nước mắm." },
    { t:"fill", q:"củ hành tây → o___", a:"onion", e:"onion /ˈʌnjən/ = hành tây – nhớ dùng <b>an</b> onion." },
    { t:"fill", q:"trứng tráng → o___", a:["omelette","omelet"], e:"omelette = trứng tráng (Anh-Mỹ viết omelet)." },
    { t:"fill", q:"chuẩn bị → p___", a:"prepare", e:"prepare = chuẩn bị." }
  ]}
]};

/* ---------- NGỮ PHÁP ---------- */
E7_SETS.g1 = { title: "a / an / some / any", sub: "Mạo từ & từ chỉ số lượng", icon: "🍎", cat: "grammar", time: 10, instant: true, theory: "aan",
  sections: [
  { inst: "Chọn <b>a, an, some</b> hoặc <b>any</b> để hoàn thành câu.", items: [
    { t:"mc", q:"There is ___ egg in the fridge.", o:ABCD, a:1, e:"egg bắt đầu bằng nguyên âm <b>e</b>, đếm được số ít → <b>an</b> egg." },
    { t:"mc", q:"Can I have ___ glass of water, please?", o:ABCD, a:0, e:"glass đếm được số ít, bắt đầu bằng phụ âm → <b>a</b> glass." },
    { t:"mc", q:"We need ___ flour to make pancakes.", o:ABCD, a:2, e:"flour không đếm được, câu khẳng định → <b>some</b>." },
    { t:"mc", q:"There isn't ___ milk left.", o:ABCD, a:3, e:"Câu phủ định + danh từ không đếm được → <b>any</b>." },
    { t:"mc", q:"Are there ___ onions in the basket?", o:ABCD, a:3, e:"Câu hỏi + danh từ số nhiều → <b>any</b>." },
    { t:"mc", q:"My mum buys ___ apples every week.", o:ABCD, a:2, e:"apples số nhiều, câu khẳng định → <b>some</b>." },
    { t:"mc", q:"Would you like ___ coffee?", o:ABCD, a:2, e:"Lời mời <i>Would you like …?</i> dùng <b>some</b>, không dùng any." },
    { t:"mc", q:"He eats ___ banana after lunch.", o:ABCD, a:0, e:"banana bắt đầu bằng phụ âm b → <b>a</b> banana." },
    { t:"mc", q:"I don't want ___ sugar in my tea.", o:ABCD, a:3, e:"Câu phủ định → <b>any</b> sugar." },
    { t:"mc", q:"She is cooking ___ omelette for breakfast.", o:ABCD, a:1, e:"omelette bắt đầu bằng nguyên âm o → <b>an</b> omelette." },
    { t:"mc", q:"There are ___ spring rolls on the plate.", o:ABCD, a:2, e:"Số nhiều, khẳng định → <b>some</b>." },
    { t:"mc", q:"Is there ___ butter in the kitchen?", o:ABCD, a:3, e:"Câu hỏi thông thường + không đếm được → <b>any</b>." },
    { t:"mc", q:"Let's buy ___ bottle of mineral water.", o:ABCD, a:0, e:"bottle đếm được số ít → <b>a</b> bottle." },
    { t:"mc", q:"Could I have ___ tea, please?", o:ABCD, a:2, e:"Lời đề nghị / xin <i>Could I have …?</i> dùng <b>some</b>." },
    { t:"mc", q:"It takes ___ hour to stew the beef bones.", o:ABCD, a:1, e:"hour có <b>h câm</b>, đọc bắt đầu bằng nguyên âm /aʊ/ → <b>an</b> hour." }
  ]}
]};

E7_SETS.g2 = { title: "much / many / a lot of / lots of", sub: "Lượng từ", icon: "🧂", cat: "grammar", time: 10, instant: true, theory: "much",
  sections: [
  { inst: "Chọn đáp án đúng A, B, C hoặc D.", items: [
    { t:"mc", q:"How ___ eggs do you need?", o:["much","many","a lot of","lots"], a:1, e:"eggs đếm được số nhiều → How <b>many</b>." },
    { t:"mc", q:"There isn't ___ rice in the bowl.", o:["many","much","a lot","lots"], a:1, e:"rice không đếm được, câu phủ định → <b>much</b>." },
    { t:"mc", q:"She drinks ___ water every day.", o:["many","much","a lot of","a few"], a:2, e:"Câu khẳng định + không đếm được → <b>a lot of</b> (much ít dùng trong câu khẳng định)." },
    { t:"mc", q:"We don't have ___ tomatoes.", o:["much","many","a lot","lot of"], a:1, e:"tomatoes số nhiều, câu phủ định → <b>many</b>." },
    { t:"mc", q:"There are ___ people at the food stall.", o:["much","lots of","a lot","many of"], a:1, e:"<b>lots of</b> + danh từ số nhiều. <i>a lot</i> phải có <i>of</i>." },
    { t:"mc", q:"Don't put too ___ salt in the soup.", o:["much","many","lots","a lot"], a:0, e:"too <b>much</b> + không đếm được (salt)." },
    { t:"mc", q:"How ___ milk is there in the fridge?", o:["many","lots","much","a lot of"], a:2, e:"milk không đếm được → How <b>much</b>." },
    { t:"mc", q:"I eat ___ vegetables because they are healthy.", o:["much","a lot","lots of","a much"], a:2, e:"Câu khẳng định → <b>lots of</b> vegetables." },
    { t:"mc", q:"There aren't ___ spring rolls left.", o:["much","many","a lot","lot"], a:1, e:"spring rolls số nhiều, câu phủ định → <b>many</b>." },
    { t:"mc", q:"My dad doesn't drink ___ coffee.", o:["many","much","a few","lots"], a:1, e:"coffee không đếm được → <b>much</b>." },
    { t:"mc", q:"___ students in my class like pho.", o:["Much","A lot of","A lot","Lots"], a:1, e:"<b>A lot of</b> + danh từ số nhiều (students)." },
    { t:"mc", q:"Is there ___ sugar in this cake?", o:["many","much","a lot","lots"], a:1, e:"Câu hỏi + không đếm được → <b>much</b>." },
    { t:"mc", q:"He has ___ friends at school.", o:["much","lots of","a lot","lot"], a:1, e:"<b>lots of</b> friends." },
    { t:"mc", q:"Choose the <b>correct</b> sentence.", o:["There is many butter in the fridge.","How many water do you drink?","There are a lot of bananas in the basket.","I don't have much eggs."], a:2, e:"<b>a lot of</b> dùng được với bananas. Các câu khác sai: much butter, much water, many eggs." },
    { t:"mc", q:"Choose the <b>WRONG</b> sentence.", o:["We have lots of fruit.","There isn't much flour left.","How much bread do you want?","She buys much apples."], a:3, e:"apples đếm được → phải là <i>a lot of / lots of apples</i>." }
  ]}
]};

E7_SETS.g3 = { title: "How much? / How many?", sub: "Hỏi số lượng & giá tiền", icon: "💰", cat: "grammar", time: 10, instant: true, theory: "how",
  sections: [
  { inst: "Chọn đáp án đúng.", items: [
    { t:"mc", q:"How ___ bottles of water do we need for the picnic?", o:["much","many","long","often"], a:1, e:"bottles đếm được → How <b>many</b>." },
    { t:"mc", q:"How ___ cheese do we need?", o:["much","many","long","often"], a:0, e:"cheese không đếm được → How <b>much</b>." },
    { t:"mc", q:"How ___ is a bowl of pho? – It's 40,000 dong.", o:["many","much","old","far"], a:1, e:"Hỏi giá: <b>How much is</b> + danh từ số ít." },
    { t:"mc", q:"How much ___ these spring rolls? – They're 30,000 dong.", o:["is","are","do","does"], a:1, e:"spring rolls số nhiều → How much <b>are</b>." },
    { t:"mc", q:"How ___ cans of juice did you buy?", o:["much","many","any","some"], a:1, e:"cans đếm được → How <b>many</b> cans." },
    { t:"mc", q:"\"___ pork do we need?\" – \"500 grams.\"", o:["How many","How much","How","What"], a:1, e:"pork không đếm được → <b>How much</b> pork." },
    { t:"mc", q:"\"How many eggs are there?\" – \"___\"", o:["There's some.","There are six.","It's 6,000 dong.","Yes, there are."], a:1, e:"Hỏi số lượng đếm được → trả lời bằng con số: <b>There are six.</b>" },
    { t:"mc", q:"\"How much is a kilo of beef?\" – \"___\"", o:["It's 250,000 dong.","Two kilos.","Many.","There is a lot."], a:0, e:"How much is …? hỏi giá → trả lời giá tiền." },
    { t:"mc", q:"How much ___?", o:["water do you drink","eggs do you need","apples are there","bananas you buy"], a:0, e:"How much + danh từ không đếm được (water)." }
  ]},
  { inst: "Gõ <b>much</b> hoặc <b>many</b> vào chỗ trống.", items: [
    { t:"fill", q:"How ___ sugar do you put in your tea?", a:"much", e:"sugar không đếm được → much." },
    { t:"fill", q:"How ___ tablespoons of flour do we need?", a:"many", e:"tablespoons đếm được → many (dù flour không đếm được, ta đang đếm <i>số thìa</i>)." },
    { t:"fill", q:"How ___ is a glass of lemonade? – It's 15,000 dong.", a:"much", e:"Hỏi giá → How much." }
  ]}
]};

E7_SETS.g4 = { title: "Grammar challenge", sub: "Tổng hợp: điền từ & tìm lỗi sai", icon: "🔥", cat: "grammar", time: 15, instant: true, theory: "aan",
  sections: [
  { inst: "Gõ <b>a, an, some, any, much</b> hoặc <b>many</b> vào chỗ trống.", items: [
    { t:"fill", q:"I'd like ___ sandwich, please.", a:"a", e:"sandwich đếm được số ít → a." },
    { t:"fill", q:"There isn't ___ juice in the fridge.", a:["any","much"], e:"Phủ định + không đếm được → any (much cũng đúng)." },
    { t:"fill", q:"How ___ glasses of milk do you drink a day?", a:"many", e:"glasses đếm được → many." },
    { t:"fill", q:"She needs ___ onion for the soup.", a:"an", e:"onion bắt đầu bằng nguyên âm → an." },
    { t:"fill", q:"We have ___ bread, so we don't need to buy more.", a:"some", e:"Khẳng định + không đếm được → some." },
    { t:"fill", q:"Are there ___ sausages on the table?", a:"any", e:"Câu hỏi + số nhiều → any." },
    { t:"fill", q:"How ___ money do you have?", a:"much", e:"money không đếm được → much." },
    { t:"fill", q:"Would you like ___ green tea?", a:"some", e:"Lời mời → some." }
  ]},
  { inst: "Tìm lỗi sai trong mỗi câu (phần gạch chân A, B, C hoặc D).", items: [
    { t:"mc", q:"There <u>are</u><sup>A</sup> <u>some</u><sup>B</sup> milk <u>in</u><sup>C</sup> <u>the</u><sup>D</sup> fridge.", o:["are","some","in","the"], a:0, e:"milk không đếm được → <b>is</b>, không phải are." },
    { t:"mc", q:"How <u>many</u><sup>A</sup> water <u>do</u><sup>B</sup> you <u>drink</u><sup>C</sup> <u>every</u><sup>D</sup> day?", o:["many","do","drink","every"], a:0, e:"water không đếm được → How <b>much</b>." },
    { t:"mc", q:"I'd like <u>a</u><sup>A</sup> apple <u>and</u><sup>B</sup> <u>some</u><sup>C</sup> <u>bread</u><sup>D</sup>.", o:["a","and","some","bread"], a:0, e:"apple bắt đầu bằng nguyên âm → <b>an</b> apple." },
    { t:"mc", q:"There <u>aren't</u><sup>A</sup> <u>some</u><sup>B</sup> eggs <u>in</u><sup>C</sup> the <u>basket</u><sup>D</sup>.", o:["aren't","some","in","basket"], a:1, e:"Câu phủ định → <b>any</b> eggs." },
    { t:"mc", q:"She <u>doesn't eat</u><sup>A</sup> <u>many</u><sup>B</sup> rice <u>for</u><sup>C</sup> <u>dinner</u><sup>D</sup>.", o:["doesn't eat","many","for","dinner"], a:1, e:"rice không đếm được → <b>much</b> rice." },
    { t:"mc", q:"Would you like <u>any</u><sup>A</sup> lemonade? – Yes, <u>please</u><sup>B</sup>. I'm <u>very</u><sup>C</sup> <u>thirsty</u><sup>D</sup>.", o:["any","please","very","thirsty"], a:0, e:"Lời mời → <b>some</b> lemonade." }
  ]}
]};

/* ---------- WRITING ---------- */
E7_SETS.w1 = { title: "Writing", sub: "Viết câu từ gợi ý · câu đồng nghĩa", icon: "✍️", cat: "writing", time: 15, instant: true,
  sections: [
  { inst: "Chọn câu được viết đúng từ các từ gợi ý.", items: [
    { t:"mc", q:"There / not / any / milk / fridge.", o:["There isn't any milk in the fridge.","There aren't any milk in fridge.","There not any milk in the fridge.","There isn't some milk in the fridge."], a:0, e:"milk không đếm được → There isn't any milk in the fridge." },
    { t:"mc", q:"How much / beef / you / need / make / soup?", o:["How much beef you need make the soup?","How much beef do you need to make the soup?","How much beef do you need making soup?","How many beef do you need to make the soup?"], a:1, e:"How much + N không đếm được + do you need + <b>to V</b>." },
    { t:"mc", q:"My mother / often / cook / pho / breakfast / Sunday.", o:["My mother often cook pho for breakfast on Sunday.","My mother often cooks pho in breakfast at Sundays.","My mother often cooks pho for breakfast on Sundays.","My mother cooks often pho for breakfast on Sundays."], a:2, e:"Chủ ngữ số ít → cooks; for breakfast; <b>on</b> Sundays; often đứng trước động từ thường." },
    { t:"mc", q:"We / need / two eggs / some flour / make / pancakes.", o:["We need two eggs and some flour to make pancakes.","We need two eggs and any flour to make pancakes.","We needs two egg and some flour make pancakes.","We need two eggs some flour for make pancakes."], a:0, e:"Câu khẳng định → some flour; need … <b>to make</b>." },
    { t:"mc", q:"I / not / drink / much / coffee / because / it / bad / health.", o:["I don't drink many coffee because it bad for health.","I not drink much coffee because it is bad to my health.","I don't drink much coffee because it is bad for my health.","I doesn't drink much coffee because it is bad for my health."], a:2, e:"be bad <b>for</b> one's health." }
  ]},
  { inst: "Chọn câu có nghĩa gần nhất với câu cho sẵn.", items: [
    { t:"mc", q:"There is no bread left.", o:["There isn't any bread left.","There is some bread left.","There isn't a bread left.","There are no breads left."], a:0, e:"no + N = not … any + N." },
    { t:"mc", q:"What is the price of a bowl of pho?", o:["How many is a bowl of pho?","How much is a bowl of pho?","How much bowls of pho are there?","What is a bowl of pho?"], a:1, e:"What is the price of …? = How much is …?" },
    { t:"mc", q:"My favourite food is fried rice.", o:["I don't like fried rice.","Fried rice is not my favourite.","I like fried rice best.","I like fried rice less than other food."], a:2, e:"favourite = like … best." },
    { t:"mc", q:"Let's make spring rolls for dinner.", o:["Why don't we make spring rolls for dinner?","We made spring rolls for dinner.","Do you make spring rolls for dinner?","We don't make spring rolls for dinner."], a:0, e:"Let's + V = Why don't we + V? (rủ rê)." },
    { t:"mc", q:"Lan drinks a lot of water every day.", o:["Lan drinks lots of water every day.","Lan doesn't drink much water every day.","Lan drinks many water every day.","Lan drinks a little water every day."], a:0, e:"a lot of = lots of." }
  ]},
  { inst: "Viết tiếp câu sao cho nghĩa không đổi (gõ phần còn thiếu).", items: [
    { t:"fill", q:"There is no sugar in the jar. → There isn't ___ in the jar.", a:"any sugar", e:"There isn't <b>any sugar</b> in the jar." },
    { t:"fill", q:"What is the price of these sausages? → How much ___?", a:["are these sausages","are these sausages?"], e:"How much <b>are these sausages</b>? (sausages số nhiều → are)" },
    { t:"fill", q:"I like pho more than any other food. → My favourite ___ is pho.", a:["food","dish"], e:"My favourite <b>food</b> (dish) is pho." }
  ]}
]};

/* ---------- SẮP XẾP ---------- */
E7_SETS.s1 = { title: "Sắp xếp từ thành câu", sub: "Bấm vào từ theo đúng thứ tự", icon: "🧩", cat: "order", time: 12, instant: true,
  sections: [
  { inst: "Bấm lần lượt vào các từ để tạo thành câu đúng. Bấm vào từ đã chọn để bỏ ra.", items: [
    { t:"order", a:"There isn't any milk in the fridge.", e:"Phủ định + không đếm được → any." },
    { t:"order", a:"How much is a bowl of beef noodle soup?", e:"Hỏi giá: How much is + N số ít?" },
    { t:"order", a:"Would you like some green tea?", e:"Lời mời dùng some." },
    { t:"order", a:"How many eggs do we need for the omelette?", e:"How many + N số nhiều + do we need?" },
    { t:"order", a:"My mother buys some pork at the market.", e:"S + V(s) + some + N + nơi chốn." },
    { t:"order", a:"We need a lot of flour to make pancakes.", e:"need + N + to V." },
    { t:"order", a:"There aren't many apples in the basket.", e:"Phủ định + N số nhiều → many." },
    { t:"order", a:"Pho is a popular dish in Ha Noi.", e:"a + adj + N." },
    { t:"order", a:"Don't put too much salt in the soup.", e:"too much + N không đếm được." },
    { t:"order", a:"How much water do you drink every day?", e:"How much + N không đếm được + do you …?" },
    { t:"order", a:"I'd like an orange and some bread, please.", e:"an orange (nguyên âm), some bread (không đếm được)." },
    { t:"order", a:"People usually have rice with fish sauce.", e:"have rice with … = ăn cơm với …" }
  ]}
]};

E7_SETS.s2 = { title: "Sắp xếp hội thoại & đoạn văn", sub: "Chọn thứ tự hợp lý", icon: "💬", cat: "order", time: 10, instant: true,
  sections: [
  { inst: "Chọn thứ tự đúng để tạo thành hội thoại / đoạn văn hợp lý.", items: [
    { t:"mc", q:"a. B: Yes, please. I'd like some spring rolls.<br>b. A: Good evening. Are you ready to order?<br>c. A: Anything to drink?<br>d. B: A glass of lemonade, please.", o:["b – a – c – d","a – b – c – d","b – c – a – d","c – a – b – d"], a:0, e:"Phục vụ chào và hỏi gọi món (b) → khách gọi món (a) → hỏi đồ uống (c) → khách trả lời (d)." },
    { t:"mc", q:"<b>How to make an omelette</b><br>a. Then, pour the eggs into a hot pan.<br>b. First, beat two eggs in a bowl.<br>c. Finally, serve the omelette with bread.<br>d. Next, add some salt and pepper.", o:["a – b – c – d","b – d – a – c","b – a – d – c","d – b – a – c"], a:1, e:"First → Next → Then → Finally." },
    { t:"mc", q:"a. A: How much are they?<br>b. B: Good morning. Can I help you?<br>c. A: Yes, I'd like two kilos of apples.<br>d. B: They're 50,000 dong.", o:["b – a – c – d","c – b – a – d","b – c – a – d","b – c – d – a"], a:2, e:"Người bán chào (b) → khách muốn mua (c) → hỏi giá (a) → trả lời giá (d)." },
    { t:"mc", q:"a. It is made from rice noodles, beef and a tasty broth.<br>b. Hi Mai, I want to tell you about my favourite dish.<br>c. You should try it when you come to Ha Noi!<br>d. It's pho, a traditional dish of Viet Nam.", o:["b – d – a – c","b – a – d – c","d – b – a – c","b – c – d – a"], a:0, e:"Mở thư (b) → giới thiệu món (d) → nguyên liệu (a) → lời khuyên kết thư (c)." },
    { t:"mc", q:"a. A: Mum, is there any milk in the fridge?<br>b. B: No, there isn't. We need to buy some.<br>c. A: How about eggs?<br>d. B: There are only two eggs left.", o:["a – c – b – d","a – b – c – d","c – d – a – b","a – d – c – b"], a:1, e:"Hỏi về sữa (a) → trả lời (b) → hỏi về trứng (c) → trả lời (d)." }
  ]}
]};

/* ---------- READING ---------- */
E7_SETS.r1 = { title: "Reading 1 · Điền từ", sub: "Thông báo, quảng cáo & đoạn văn", icon: "📰", cat: "reading", time: 15, instant: true,
  sections: [
  { inst: "Đọc quảng cáo và chọn đáp án đúng cho mỗi chỗ trống.",
    passage: `<h4>🍎 Eat Well, Live Happy</h4><p>Do you want to feel <b class="bl">(1)</b> ? Good eating habits can help! Eat a good <b>breakfast</b> every day. Try to eat many <b class="bl">(2)</b> and vegetables. You should drink <b class="bl">(3)</b> water, not too much soda. Also, remember to eat <b class="bl">(4)</b> the same time every day. This simple routine is good for your body and your energy. Start today!</p>`,
    items: [
    { t:"mc", q:"(1)", o:["strong","small","fast","cold"], a:0, e:"feel strong = cảm thấy khỏe mạnh." },
    { t:"mc", q:"(2)", o:["fruit","fruity","fruits","fruitfully"], a:2, e:"many + danh từ số nhiều → fruits (đi cùng vegetables)." },
    { t:"mc", q:"(3)", o:["few","a lot of","many","a little"], a:1, e:"water không đếm được, khuyên uống nhiều → a lot of." },
    { t:"mc", q:"(4)", o:["on","in","from","at"], a:3, e:"at the same time = vào cùng một giờ." }
  ]},
  { inst: "Đọc thông báo và chọn đáp án đúng cho mỗi chỗ trống.",
    passage: `<h4>🍳 The Big Cooking Challenge!</h4><p>Do you love <b>cooking</b>? Join our fun competition! It happens <b class="bl">(5)</b> Saturday afternoon. We need good <b class="bl">(6)</b> to join the challenge. You can show your best dishes and win great <b class="bl">(7)</b> ! Bring your favorite ingredients and make a delicious meal for our judges. It is a great chance <b class="bl">(8)</b> other food lovers! Sign up now!</p>`,
    items: [
    { t:"mc", q:"(5)", o:["on","in","at","for"], a:0, e:"on + thứ trong tuần (on Saturday afternoon)." },
    { t:"mc", q:"(6)", o:["tables","chefs","judges","plates"], a:1, e:"Cần những đầu bếp giỏi (chefs) tham gia thử thách." },
    { t:"mc", q:"(7)", o:["prize","prizing","prizes","prizely"], a:2, e:"great + danh từ số nhiều → prizes." },
    { t:"mc", q:"(8)", o:["to meeting","meet","to meet","meeting"], a:2, e:"a chance + <b>to V</b> → to meet." }
  ]},
  { inst: "Đọc đoạn văn và chọn từ đúng cho mỗi chỗ trống.",
    passage: `<p><b>Pho</b> might be Vietnam's <b class="bl">(9)</b> famous dish, but <b>bun cha</b> is the top choice when it comes to lunchtime in Hanoi. It doesn't matter if you eat bun cha in a restaurant or a small cart on the street, you will be <b class="bl">(10)</b> by a plate of vermicelli (<b>bun</b>), a bowl of broth with grilled pork and a <b class="bl">(11)</b> of fresh herbs. Vermicelli and fresh herbs are pretty common in a Vietnamese restaurant. The broth and the pork are the ones that make this dish <b class="bl">(12)</b>. <b>Bun cha</b> sets often come with the delicious <b>nem cua be</b> – fried crab spring <b class="bl">(13)</b>. Still not convinced? It's what Obama ate during his night <b class="bl">(14)</b> with Bourdain.</p>`,
    items: [
    { t:"mc", q:"(9)", o:["most","the most","best","the best"], a:1, e:"So sánh nhất của tính từ dài: <b>the most</b> famous." },
    { t:"mc", q:"(10)", o:["cooked","made","served","tried"], a:2, e:"be served = được phục vụ (món ăn được mang ra)." },
    { t:"mc", q:"(11)", o:["bottle","pot","bar","basket"], a:3, e:"a basket of fresh herbs = một rổ rau thơm." },
    { t:"mc", q:"(12)", o:["simple","comfort","specially","unique"], a:3, e:"make + O + adj → make this dish <b>unique</b> (độc đáo)." },
    { t:"mc", q:"(13)", o:["pieces","rolls","halves","slices"], a:1, e:"spring rolls = nem." },
    { t:"mc", q:"(14)", o:["out","in","towards","along"], a:0, e:"a night out = một buổi tối đi chơi bên ngoài." }
  ]}
]};

E7_SETS.r2 = { title: "Reading 2 · Đọc hiểu", sub: "Ẩm thực Việt Nam", icon: "📖", cat: "reading", time: 15, instant: true,
  sections: [
  { inst: "Đọc đoạn văn và chọn câu trả lời đúng.",
    passage: `<p>Vietnamese cuisine is <b><u>unique</u></b>. <b><u>It</u></b> balances five tastes: spice, sour, bitter, salt and sweet. According to Vietnamese tradition, each of the tastes corresponds with an organ of the body. Cooks also try to include five types of nutrients – powder, water, minerals, protein and fat, as well as five colors – white, green, yellow, red and black – in each dish. Therefore, the dishes are balanced and colorful, attractive to both the eye and the tongue. There is also a balance between "heating" and "cooling". Duck meat, for example, is considered cool, and is thus served in summer with ginger, which is considered warm. Chicken, on the other hand, is a warm food, so it's usually eaten in the winter, and served with a sour sauce, which is considered cool.</p>`,
    items: [
    { t:"mc", q:"The word \"<b>unique</b>\" in line 1 is closest in meaning to ___.", o:["common","strange","special","simple"], a:2, e:"unique = độc đáo, đặc biệt = special." },
    { t:"mc", q:"Which of the following is NOT one of the five tastes mentioned in the passage?", o:["sweet","salt","spice","salty"], a:3, e:"Bài viết liệt kê: spice, sour, bitter, salt, sweet – không có từ <i>salty</i>." },
    { t:"mc", q:"The word \"<b>It</b>\" in line 1 refers to ___.", o:["A dish","Vietnamese cuisine","The body","An organ"], a:1, e:"It thay cho Vietnamese cuisine ở câu trước." },
    { t:"mc", q:"What is the reason for serving chicken, a \"warm\" food, with a sour sauce?", o:["To make the chicken more colorful.","To make the dish sweeter.","To create a balance with a \"cool\" ingredient.","To replace the missing salt."], a:2, e:"Nước chấm chua được coi là \"mát\" → cân bằng với thịt gà \"nóng\"." },
    { t:"mc", q:"What is the purpose of including five colors in each Vietnamese dish?", o:["To make the dishes boring.","To make the dishes balanced and attractive.","To replace the five types of nutrients.","To make the dishes taste better than they look."], a:1, e:"\"…the dishes are balanced and colorful, attractive to both the eye and the tongue.\"" }
  ]},
  { inst: "Đọc đoạn văn và chọn câu trả lời đúng.",
    passage: `<h4>🥣 Canh – a soup for every meal</h4><p>Canh is a kind of soup that Vietnamese families often have for lunch or dinner. It is usually served with rice, fish or meat, and some vegetables. There are many kinds of canh. In summer, people like canh with crab and vegetables because it is cool and light. In winter, they <b><u>prefer</u></b> canh made from pork bones and potatoes or carrots. To make a simple canh, you need some water, some vegetables, a little salt and fish sauce. Some people also add shrimp or tofu. Canh does not take much time to cook, so it is a popular dish in busy families. For many Vietnamese people, a meal without canh is not a complete meal.</p>`,
    items: [
    { t:"mc", q:"When do Vietnamese families often have canh?", o:["For breakfast","For lunch or dinner","Only at parties","Only in winter"], a:1, e:"\"…families often have for lunch or dinner.\"" },
    { t:"mc", q:"Why do people like canh with crab in summer?", o:["It is cool and light.","It is very spicy.","It is cheap.","It has a lot of meat."], a:0, e:"\"…because it is cool and light.\"" },
    { t:"mc", q:"Which is NOT mentioned as an ingredient of a simple canh?", o:["water","vegetables","fish sauce","sugar"], a:3, e:"Nguyên liệu: water, vegetables, salt, fish sauce – không có sugar." },
    { t:"mc", q:"The word \"<b>prefer</b>\" is closest in meaning to ___.", o:["cook","like better","hate","sell"], a:1, e:"prefer = thích hơn = like better." },
    { t:"mc", q:"Why is canh popular in busy families?", o:["It is expensive.","It doesn't take much time to cook.","Children don't like it.","It needs a lot of meat."], a:1, e:"\"Canh does not take much time to cook, so it is a popular dish in busy families.\"" }
  ]}
]};
