/* English 7 · Unit 2: Healthy living — LUYỆN TẬP CƠ BẢN (biên soạn mới theo khung sách bài tập & đề cương HK I) */
(function(){
const S = window.E7_SETS = window.E7_SETS || {}, T = window.E7_THEORY = window.E7_THEORY || {}, B = window.E7_BH = window.E7_BH || {};
const mc = (q, o, a, e) => ({ t:"mc", q, o, a, e }), fl = (q, a, e) => ({ t:"fill", q, a, e }), od = a => ({ t:"order", a, e:"" });
B[2] = { title: "Healthy living", icon: "🥗", sound: "/f/ – /v/", grammar: "Câu đơn · hiện tại đơn · lời khuyên",
  vocab: [["health","n","/helθ/","sức khỏe"],["healthy","adj","/ˈhelθi/","khỏe mạnh, lành mạnh"],["keep fit","v. phr","/kiːp fɪt/","giữ dáng, giữ sức khỏe"],["go cycling","v. phr","/ɡəʊ ˈsaɪklɪŋ/","đi đạp xe"],["active","adj","/ˈæktɪv/","năng động"],["outdoor activities","n","/ˌaʊtdɔːr ækˈtɪvətiz/","hoạt động ngoài trời"],["suncream","n","/ˈsʌnkriːm/","kem chống nắng"],["sunburn","n","/ˈsʌnbɜːn/","cháy nắng"],["lip balm","n","/ˈlɪp bɑːm/","son dưỡng môi"],["chapped lips","n","/tʃæpt lɪps/","môi nứt nẻ"],["acne / spots","n","/ˈækni/","mụn"],["tofu","n","/ˈtəʊfuː/","đậu phụ"],["soft drinks","n","/sɒft drɪŋks/","nước ngọt có ga"],["affect","v","/əˈfekt/","ảnh hưởng"],["avoid","v","/əˈvɔɪd/","tránh"],["diet","n","/ˈdaɪət/","chế độ ăn"]],
  wf: [["health","healthy · unhealthy · healthily"],["active","activity · inactive · actively"],["fit","fitness · unfit"],["care","careful · careless · carefully"],["sleep","sleepy · asleep · sleepless"],["harm","harmful · harmless"]] };
T.bh2 = `<h4>🥗 Câu đơn (simple sentence)</h4><p>Câu đơn có <b>một mệnh đề độc lập</b> (một chủ ngữ + một động từ chính), có thể có chủ ngữ ghép hoặc động từ ghép: <i>Lan and Mai go jogging. · She eats well and sleeps early.</i></p>
<h4>💡 Lời khuyên</h4><ul><li><b>should / shouldn't + V</b>: <i>You should drink more water.</i></li><li><b>It's a good idea to + V</b> · <b>Why don't you + V?</b></li></ul>
<h4>🔊 /f/ và /v/</h4><p>/f/: <i>f</i>it, <i>ph</i>oto, lau<i>gh</i> · /v/: <i>v</i>egetable, acti<i>v</i>e, o<i>f</i></p>`;
S.bh2p = { title: "Unit 2 · Phát âm & từ vựng", sub: "/f/ – /v/ · trọng âm · sức khỏe", icon: "🔊", cat: "vocab", time: 12, instant: true, theory: "bh2", sections: [
  { inst: "Chọn từ có phần gạch chân phát âm khác.", items: [
    mc("", ["<u>f</u>ast","<u>ph</u>one","o<u>f</u>","li<u>f</u>e"], 2, "<i>of</i> /v/; còn lại /f/."),
    mc("", ["<u>v</u>egetable","acti<u>v</u>e","<u>v</u>itamin","<u>f</u>ruit"], 3, "<i>fruit</i> /f/; còn lại /v/."),
    mc("", ["cou<u>gh</u>","enou<u>gh</u>","lau<u>gh</u>","hi<u>gh</u>"], 3, "<i>high</i>: gh câm; còn lại /f/."),
    mc("", ["h<u>ea</u>lth","h<u>ea</u>vy","br<u>ea</u>d","m<u>ea</u>t"], 3, "<i>meat</i> /iː/; còn lại /e/.") ]},
  { inst: "Chọn từ có trọng âm khác.", items: [
    mc("", ["healthy","active","avoid","sunburn"], 2, "<i>aVOID</i> nhấn âm 2."),
    mc("", ["affect","protein","diet","vegetable"], 0, "<i>afFECT</i> nhấn âm 2.") ]},
  { inst: "Chọn từ / cụm từ đúng.", items: [
    mc("Put on ___ before you go to the beach.", ["suncream","lip balm","tofu","acne"], 0, "Chống nắng → <b>suncream</b>."),
    mc("My lips are ___ because of the cold weather.", ["chapped","fit","active","healthy"], 0, "<b>chapped lips</b>."),
    mc("Tofu is a good source of ___.", ["protein","sugar","fat","salt"], 0, "Đậu phụ giàu <b>protein</b>."),
    mc("Too many soft drinks can ___ your health.", ["affect","avoid","keep","eat"], 0, "<b>affect</b> = ảnh hưởng."),
    mc("To keep ___, I go cycling every morning.", ["fit","fat","sick","tired"], 0, "<b>keep fit</b>."),
    mc("Staying up late is ___ for your health.", ["harmful","harmless","healthy","useful"], 0, "<b>harmful</b> = có hại.") ]} ]};
S.bh2g = { title: "Unit 2 · Ngữ pháp", sub: "Câu đơn · hiện tại đơn · should", icon: "✏️", cat: "grammar", time: 15, instant: true, theory: "bh2", sections: [
  { inst: "Chọn đáp án đúng.", items: [
    mc("Which is a SIMPLE sentence?", ["I like fish, but my sister doesn't.","Mai and her mother cook healthy food.","It rained, so we stayed at home.","I eat a lot because I am hungry."], 1, "Chỉ một mệnh đề (chủ ngữ ghép)."),
    mc("You ___ eat too many sweets. They are bad for your teeth.", ["should","shouldn't","must","can"], 1, "<b>shouldn't</b>."),
    mc("My grandfather ___ tai chi every morning.", ["do","does","doing","is do"], 1, "He + <b>does</b>."),
    mc("If you have acne, you ___ wash your face twice a day.", ["should","shouldn't","don't","aren't"], 0, "<b>should</b>."),
    mc("It's a good idea ___ more vegetables.", ["eat","to eat","eating","eats"], 1, "a good idea <b>to + V</b>."),
    mc("People in Japan ___ a lot of fish and tofu.", ["eat","eats","eating","is eating"], 0, "People + <b>eat</b>."),
    mc("___ you often go to bed late? – No, I don't.", ["Are","Do","Does","Did"], 1, "<b>Do</b> you …?"),
    mc("He feels tired because he ___ enough sleep.", ["doesn't get","don't get","isn't get","not gets"], 0, "<b>doesn't get</b>.") ]},
  { inst: "Gõ dạng đúng của từ trong ngoặc.", items: [
    fl("Eating fast food every day is very ___. (HEALTH)", ["unhealthy"], "<b>unhealthy</b>."),
    fl("We should do more outdoor ___. (ACTIVE)", ["activities"], "<b>activities</b>."),
    fl("Please read the instructions ___. (CARE)", ["carefully"], "<b>carefully</b>."),
    fl("My mum (cook) ___ healthy meals for us every day.", ["cooks"], "<b>cooks</b>.") ]},
  { inst: "Tìm lỗi sai.", items: [
    mc("You <u>should</u><sup>A</sup> <u>to wear</u><sup>B</sup> a hat <u>when</u><sup>C</sup> it is <u>sunny</u><sup>D</sup>.", ["should","to wear","when","sunny"], 1, "should + <b>wear</b>."),
    mc("My father <u>don't</u><sup>A</sup> <u>smoke</u><sup>B</sup> <u>because</u><sup>C</sup> it is <u>harmful</u><sup>D</sup>.", ["don't","smoke","because","harmful"], 0, "My father → <b>doesn't</b>.") ]} ]};
S.bh2r = { title: "Unit 2 · Đọc & viết", sub: "Đọc hiểu · sắp xếp câu · viết lại câu", icon: "📖", cat: "reading", time: 15, instant: true, theory: "bh2", sections: [
  { inst: "Đọc đoạn văn rồi chọn đáp án đúng.", passage: `<h4>Tips for a healthy life</h4><p>Many students today spend too much time sitting in front of screens. To stay healthy, you should do at least one hour of exercise every day. You can walk, cycle or play a sport with your friends. Eat a lot of fruit and vegetables, and drink plenty of water instead of soft drinks. Try to go to bed before ten o'clock, because teenagers need eight to ten hours of sleep. Finally, wash your hands before meals to avoid getting sick.</p>`, items: [
    mc("How much exercise should students do every day?", ["At least one hour","Ten minutes","Eight hours","Two days"], 0, "<i>at least one hour of exercise every day</i>."),
    mc("What should you drink instead of soft drinks?", ["Coffee","Water","Milk tea","Juice"], 1, "<i>drink plenty of water instead of soft drinks</i>."),
    mc("How many hours of sleep do teenagers need?", ["Five to six","Six to seven","Eight to ten","Twelve"], 2, "<i>eight to ten hours</i>."),
    mc("Why should you wash your hands before meals?", ["To avoid getting sick","To eat faster","To sleep well","To keep fit"], 0, "<i>to avoid getting sick</i>.") ]},
  { inst: "Sắp xếp thành câu đúng.", items: [ od("You should eat more fruit and vegetables."), od("My brother and I go jogging every morning.") ]},
  { inst: "Viết lại câu sao cho nghĩa không đổi (gõ phần còn thiếu).", items: [
    fl("Why don't you drink more water? → You ___ drink more water.", ["should"], "<b>should</b>."),
    fl("Don't eat too much salt. → You ___ eat too much salt.", ["shouldn't","should not"], "<b>shouldn't</b>."),
    fl("Cycling is good for your health. → Cycling ___ you healthy.", ["keeps","makes"], "<b>keeps</b> you healthy.") ]} ]};
})();
