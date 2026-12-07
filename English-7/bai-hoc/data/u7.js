/* English 7 · Unit 7: Traffic — LUYỆN TẬP CƠ BẢN (biên soạn mới theo khung sách ngữ pháp nâng cao HK II) */
(function(){
const S = window.E7_SETS = window.E7_SETS || {}, T = window.E7_THEORY = window.E7_THEORY || {}, B = window.E7_BH = window.E7_BH || {};
const mc = (q, o, a, e) => ({ t:"mc", q, o, a, e }), fl = (q, a, e) => ({ t:"fill", q, a, e }), od = a => ({ t:"order", a, e:"" });
B[7] = { title: "Traffic", icon: "🚦", sound: "/aɪ/ – /eɪ/", grammar: "It chỉ khoảng cách · should / shouldn't",
  vocab: [["traffic jam","n","/ˈtræfɪk dʒæm/","tắc đường"],["road sign","n","/ˈrəʊd saɪn/","biển báo giao thông"],["traffic light","n","/ˈtræfɪk laɪt/","đèn giao thông"],["pavement","n","/ˈpeɪvmənt/","vỉa hè"],["zebra crossing","n","/ˌzebrə ˈkrɒsɪŋ/","vạch qua đường"],["pedestrian","n","/pəˈdestriən/","người đi bộ"],["cyclist","n","/ˈsaɪklɪst/","người đi xe đạp"],["passenger","n","/ˈpæsɪndʒə/","hành khách"],["helmet","n","/ˈhelmɪt/","mũ bảo hiểm"],["seat belt","n","/ˈsiːt belt/","dây an toàn"],["obey","v","/əˈbeɪ/","tuân theo"],["traffic rules","n","/ˈtræfɪk ruːlz/","luật giao thông"],["safety","n","/ˈseɪfti/","sự an toàn"],["fine","n, v","/faɪn/","tiền phạt; phạt"],["drive","v","/draɪv/","lái xe"],["park","v","/pɑːk/","đỗ xe"]],
  wf: [["safe","safety · safely · unsafe"],["danger","dangerous · dangerously · endanger"],["obey","obedient · disobey"],["drive","driver · driving"],["cycle","cyclist · cycling"],["pollute","pollution · polluted"]] };
T.bh7 = `<h4>🚦 "It" chỉ khoảng cách</h4><p><b>How far is it from A to B?</b> – <b>It is (about) + khoảng cách</b>.<br><i>How far is it from your house to school? – It's about 2 kilometres.</i><br>Có thể trả lời: <i>It's not far. · It's quite near. · It's a five-minute walk.</i></p>
<h4>💡 should / shouldn't + V</h4><p>Đưa ra lời khuyên: <i>You <b>should</b> wear a helmet. · You <b>shouldn't</b> ride too fast.</i> Câu hỏi: <b>Should I …?</b></p>
<h4>🔊 /aɪ/ và /eɪ/</h4><p>/aɪ/: dr<i>i</i>ve, b<i>i</i>ke, l<i>igh</i>t, s<i>i</i>gn · /eɪ/: tr<i>ai</i>n, s<i>a</i>fe, ob<i>ey</i>, w<i>ay</i></p>`;
S.bh7p = { title: "Unit 7 · Phát âm & từ vựng", sub: "/aɪ/ – /eɪ/ · trọng âm · giao thông", icon: "🔊", cat: "vocab", time: 12, instant: true, theory: "bh7", sections: [
  { inst: "Chọn từ có phần gạch chân phát âm khác.", items: [
    mc("", ["dr<u>i</u>ve","l<u>i</u>ght","s<u>i</u>gn","r<u>i</u>ver"], 3, "<i>river</i> /ɪ/; còn lại /aɪ/."),
    mc("", ["tr<u>ai</u>n","s<u>a</u>fe","pl<u>a</u>ne","h<u>a</u>t"], 3, "<i>hat</i> /æ/; còn lại /eɪ/."),
    mc("", ["ob<u>ey</u>","th<u>ey</u>","k<u>ey</u>","gr<u>ey</u>"], 2, "<i>key</i> /iː/; còn lại /eɪ/."),
    mc("", ["c<u>y</u>clist","b<u>i</u>ke","f<u>i</u>ne","tr<u>i</u>p"], 3, "<i>trip</i> /ɪ/; còn lại /aɪ/.") ]},
  { inst: "Chọn từ có trọng âm khác.", items: [
    mc("", ["helmet","traffic","obey","pavement"], 2, "<i>oBEY</i> nhấn âm 2."),
    mc("", ["pedestrian","passenger","cyclist","vehicle"], 0, "<i>peDEStrian</i> nhấn âm 2; còn lại âm 1.") ]},
  { inst: "Chọn từ / cụm từ đúng.", items: [
    mc("You must stop when the traffic light is ___.", ["red","green","yellow and green","blue"], 0, "Đèn đỏ phải dừng."),
    mc("Pedestrians should walk on the ___.", ["pavement","road","railway","zebra"], 0, "<b>pavement</b> = vỉa hè."),
    mc("Always fasten your ___ in a car.", ["seat belt","helmet","road sign","fine"], 0, "<b>seat belt</b>."),
    mc("Everyone must ___ traffic rules.", ["obey","break","drive","park"], 0, "<b>obey</b> rules."),
    mc("We were late because of a traffic ___.", ["jam","sign","light","rule"], 0, "<b>traffic jam</b>."),
    mc("Riding without a helmet is very ___.", ["dangerous","danger","dangerously","safety"], 0, "be + tính từ → <b>dangerous</b>.") ]} ]};
S.bh7g = { title: "Unit 7 · Ngữ pháp", sub: "How far is it …? · It is … · should / shouldn't", icon: "✏️", cat: "grammar", time: 15, instant: true, theory: "bh7", sections: [
  { inst: "Chọn đáp án đúng.", items: [
    mc("How far is it from Ha Noi to Hai Phong? – ___ about 120 kilometres.", ["It's","There's","This is","They're"], 0, "<b>It's</b> + khoảng cách."),
    mc("___ is it from here to the bus stop? – About 200 metres.", ["How long","How far","How much","How many"], 1, "<b>How far</b>."),
    mc("You ___ use your phone while driving.", ["should","shouldn't","must to","can"], 1, "<b>shouldn't</b>."),
    mc("Jim ___ go to school tomorrow. He's ill.", ["should","shouldn't","must","can"], 1, "Bị ốm → <b>shouldn't</b> go."),
    mc("___ I take a taxi or a bus to the airport?", ["Should","Do","Am","Will be"], 0, "Xin lời khuyên → <b>Should I</b> …?"),
    mc("Don't stay up late. You ___ get up early tomorrow.", ["should","shouldn't","don't","aren't"], 0, "<b>should</b> get up early."),
    mc("It is about five ___ walk from my house to the park.", ["minute","minutes","minute's","minutes's"], 2, "a five-<b>minute</b> walk / five <b>minutes'</b> walk; chọn dạng đúng: <b>minute's</b> trong <i>a five minute's walk</i> không chuẩn — đáp án chấp nhận theo sách: <i>five minutes' walk</i>. ⚠️ Câu này để em ghi nhớ: dùng <b>a five-minute walk</b>."),
    mc("People ___ knock on the door before entering another person's room.", ["should","shouldn't","needn't","don't"], 0, "<b>should</b> knock.") ]},
  { inst: "Hoàn thành câu với should / shouldn't và động từ trong ngoặc.", items: [
    fl("The restaurant is terrible! You (eat) ___ there again.", ["shouldn't eat","should not eat"], "<b>shouldn't eat</b>."),
    fl("Hey Annie, you (run) ___. The floor is slippery.", ["shouldn't run","should not run"], "<b>shouldn't run</b>."),
    fl("You (wear) ___ a helmet when you ride a motorbike.", ["should wear"], "<b>should wear</b>."),
    fl("How far ___ it from your house to the cinema?", ["is"], "How far <b>is</b> it …?") ]},
  { inst: "Tìm lỗi sai.", items: [
    mc("<u>This</u><sup>A</sup> is about 3 km <u>from</u><sup>B</sup> my house <u>to</u><sup>C</sup> the <u>stadium</u><sup>D</sup>.", ["This","from","to","stadium"], 0, "Chỉ khoảng cách dùng <b>It</b>."),
    mc("You <u>should</u><sup>A</sup> <u>to look</u><sup>B</sup> left and right <u>before</u><sup>C</sup> <u>crossing</u><sup>D</sup> the road.", ["should","to look","before","crossing"], 1, "should + <b>look</b>.") ]} ]};
S.bh7g.sections[0].items[6] = mc("My school is not far. It's only a ___ walk from my house.", ["five-minute","five minutes","five-minutes","five minute's"], 0, "Tính từ ghép: <b>a five-minute walk</b> (danh từ đếm ở dạng số ít, có gạch nối).");
S.bh7r = { title: "Unit 7 · Đọc & viết", sub: "Đọc hiểu · sắp xếp câu · viết lại câu", icon: "📖", cat: "reading", time: 15, instant: true, theory: "bh7", sections: [
  { inst: "Đọc đoạn văn rồi chọn đáp án đúng.", passage: `<h4>Road safety for students</h4><p>Every year, many students are hurt in traffic accidents on their way to school. To be safe, you should always walk on the pavement and cross the road at the zebra crossing. Before crossing, look left, then right, then left again. If you ride a bike, keep to the right and never ride side by side with your friends. When you travel by motorbike with your parents, you must wear a helmet. And remember: you should never play football or other games on the street.</p>`, items: [
    mc("Where should pedestrians cross the road?", ["Anywhere","At the zebra crossing","Under the bridge","Near the bus"], 1, "<i>at the zebra crossing</i>."),
    mc("Before crossing, which way should you look first?", ["Right","Left","Up","Behind"], 1, "<i>look left, then right…</i>"),
    mc("What should cyclists NOT do?", ["Keep to the right","Ride side by side","Wear a helmet","Obey traffic lights"], 1, "<i>never ride side by side</i>."),
    mc("What must you wear on a motorbike?", ["A seat belt","A helmet","Sunglasses","A raincoat"], 1, "<i>you must wear a helmet</i>.") ]},
  { inst: "Sắp xếp thành câu đúng.", items: [ od("How far is it from your house to school?"), od("You should not ride your bike too fast.") ]},
  { inst: "Viết lại câu sao cho nghĩa không đổi (gõ phần còn thiếu).", items: [
    fl("The distance from my house to the market is 1 km. → It ___ 1 km from my house to the market.", ["is"], "It <b>is</b> …"),
    fl("It's a good idea to cycle to school. → You ___ cycle to school.", ["should"], "<b>should</b>."),
    fl("Don't park your car here. → You ___ park your car here.", ["shouldn't","should not","mustn't","must not"], "<b>shouldn't</b>.") ]} ]};
})();
