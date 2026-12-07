/* English 7 · Unit 11: Travelling in the future — LUYỆN TẬP CƠ BẢN (biên soạn mới theo khung sách ngữ pháp nâng cao HK II) */
(function(){
const S = window.E7_SETS = window.E7_SETS || {}, T = window.E7_THEORY = window.E7_THEORY || {}, B = window.E7_BH = window.E7_BH || {};
const mc = (q, o, a, e) => ({ t:"mc", q, o, a, e }), fl = (q, a, e) => ({ t:"fill", q, a, e }), od = a => ({ t:"order", a, e:"" });
B[11] = { title: "Travelling in the future", icon: "🚀", sound: "Phát âm & trọng âm", grammar: "Tương lai đơn (will) · đại từ sở hữu",
  vocab: [["driverless car","n","/ˈdraɪvələs kɑː/","xe tự lái"],["flying car","n","/ˈflaɪɪŋ kɑː/","ô tô bay"],["hyperloop","n","/ˈhaɪpəluːp/","tàu siêu tốc trong ống"],["teleporter","n","/ˈtelɪpɔːtə/","máy dịch chuyển tức thời"],["bamboo-copter","n","/bæmˌbuː ˈkɒptə/","chong chóng tre"],["solar-powered","adj","/ˈsəʊlə ˌpaʊəd/","chạy bằng năng lượng mặt trời"],["eco-friendly","adj","/ˌiːkəʊ ˈfrendli/","thân thiện với môi trường"],["autopilot","n","/ˈɔːtəʊpaɪlət/","chế độ lái tự động"],["fuel","n","/ˈfjuːəl/","nhiên liệu"],["passenger","n","/ˈpæsɪndʒə/","hành khách"],["convenient","adj","/kənˈviːniənt/","tiện lợi"],["comfortable","adj","/ˈkʌmftəbl/","thoải mái"],["traffic jam","n","/ˈtræfɪk dʒæm/","tắc đường"],["pollution","n","/pəˈluːʃn/","ô nhiễm"],["invent","v","/ɪnˈvent/","phát minh"],["future","n","/ˈfjuːtʃə/","tương lai"]],
  wf: [["drive","driver · driverless"],["convenient","convenience · inconvenient"],["comfort","comfortable · uncomfortable"],["invent","invention · inventor"],["environment","environmental · environmentally"],["fly","flight · flying"]] };
T.bh11 = `<h4>🚀 Tương lai đơn</h4><table><tr><td>(+)</td><td>S + <b>will</b> + V</td></tr><tr><td>(–)</td><td>S + <b>won't</b> (will not) + V</td></tr><tr><td>(?)</td><td><b>Will</b> + S + V? – Yes, S will. / No, S won't.</td></tr></table>
<p>Dùng để dự đoán tương lai, quyết định tức thời, lời hứa. Dấu hiệu: <i>tomorrow, next week, in 2050, in the future, I think, probably</i>.</p>
<h4>👜 Đại từ sở hữu</h4><table><tr><th>Tính từ sở hữu</th><td>my</td><td>your</td><td>his</td><td>her</td><td>our</td><td>their</td></tr><tr><th>Đại từ sở hữu</th><td>mine</td><td>yours</td><td>his</td><td>hers</td><td>ours</td><td>theirs</td></tr></table>
<p>Đại từ sở hữu đứng một mình, thay cho <i>tính từ sở hữu + danh từ</i>: <i>This is my bike. → This bike is <b>mine</b>.</i></p>`;
S.bh11p = { title: "Unit 11 · Phát âm & từ vựng", sub: "Phát âm · trọng âm · phương tiện tương lai", icon: "🔊", cat: "vocab", time: 12, instant: true, theory: "bh11", sections: [
  { inst: "Chọn từ có phần gạch chân phát âm khác.", items: [
    mc("", ["dr<u>i</u>verless","fl<u>y</u>ing","p<u>i</u>lot","c<u>i</u>ty"], 3, "<i>city</i> /ɪ/; còn lại /aɪ/."),
    mc("", ["f<u>u</u>el","f<u>u</u>ture","p<u>u</u>pil","b<u>u</u>s"], 3, "<i>bus</i> /ʌ/; còn lại /juː/."),
    mc("", ["c<u>a</u>r","f<u>a</u>st","pl<u>a</u>ne","p<u>a</u>rk"], 2, "<i>plane</i> /eɪ/; còn lại /ɑː/."),
    mc("", ["tr<u>a</u>ffic","p<u>a</u>ssenger","b<u>a</u>mboo","tr<u>a</u>vel"], 2, "<i>bamboo</i> /æ/ … ⚠️ Câu này có tranh cãi; em hãy ghi nhớ: <i>traffic, passenger, travel</i> đều /æ/ và <i>bamboo</i> cũng /æ/ trong nhiều từ điển.") ]},
  { inst: "Chọn từ có trọng âm khác.", items: [
    mc("", ["convenient","comfortable","invention","pollution"], 1, "<i>COMfortable</i> nhấn âm 1; còn lại âm 2."),
    mc("", ["future","passenger","travel","invent"], 3, "<i>inVENT</i> nhấn âm 2.") ]},
  { inst: "Chọn từ / cụm từ đúng.", items: [
    mc("A ___ car can drive itself without a driver.", ["driverless","flying","solar","fast"], 0, "<b>driverless</b>."),
    mc("Electric buses are ___ because they don't pollute the air.", ["eco-friendly","dangerous","noisy","expensive"], 0, "<b>eco-friendly</b>."),
    mc("A ___ can move you from one place to another in a second.", ["teleporter","bicycle","bus","boat"], 0, "<b>teleporter</b>."),
    mc("Cars need ___ such as petrol or electricity.", ["fuel","traffic","passengers","roads"], 0, "<b>fuel</b>."),
    mc("Travelling by hyperloop will be fast and ___.", ["convenient","convenience","conveniently","inconvenience"], 0, "<b>convenient</b>."),
    mc("The seats on the new train are very ___.", ["comfortable","comfort","comfortably","uncomfortably"], 0, "<b>comfortable</b>.") ]} ]};
S.bh11p.sections[0].items[3] = mc("", ["tr<u>a</u>ffic","p<u>a</u>ssenger","tr<u>a</u>vel","s<u>a</u>fe"], 3, "<i>safe</i> /eɪ/; còn lại /æ/.");
S.bh11g = { title: "Unit 11 · Ngữ pháp", sub: "will / won't · đại từ sở hữu", icon: "✏️", cat: "grammar", time: 15, instant: true, theory: "bh11", sections: [
  { inst: "Chọn đáp án đúng.", items: [
    mc("I think people ___ flying cars in 2050.", ["use","will use","are using","used"], 1, "Dự đoán → <b>will use</b>."),
    mc("Will cars fly in the future? – No, they ___.", ["will","won't","don't","aren't"], 1, "<b>won't</b>."),
    mc("This bike isn't mine. It's ___.", ["her","hers","she","her's"], 1, "<b>hers</b>."),
    mc("Our car is red, and ___ is blue.", ["their","theirs","them","they"], 1, "<b>theirs</b> = their car."),
    mc("Is this helmet ___? – Yes, it's my helmet.", ["your","yours","you","you's"], 1, "<b>yours</b>."),
    mc("In the future, we ___ to school by bamboo-copter.", ["will travel","travels","travelling","are travel"], 0, "<b>will travel</b>."),
    mc("I'm tired. I think I ___ a taxi home.", ["take","will take","took","taking"], 1, "Quyết định tức thời → <b>will take</b>."),
    mc("The red suitcase is ___. We bought it yesterday.", ["our","ours","us","we"], 1, "<b>ours</b>.") ]},
  { inst: "Gõ từ thích hợp.", items: [
    fl("This is his skateboard. → This skateboard is ___.", ["his"], "<b>his</b>."),
    fl("These are my tickets. → These tickets are ___.", ["mine"], "<b>mine</b>."),
    fl("Robots (drive) ___ taxis in the future.", ["will drive"], "<b>will drive</b>."),
    fl("Flying cars (not be) ___ cheap at first.", ["won't be","will not be"], "<b>won't be</b>.") ]},
  { inst: "Tìm lỗi sai.", items: [
    mc("People <u>will</u><sup>A</sup> <u>travelling</u><sup>B</sup> <u>to</u><sup>C</sup> Mars <u>in</u><sup>D</sup> 2080.", ["will","travelling","to","in"], 1, "will + <b>travel</b>."),
    mc("<u>Your</u><sup>A</sup> car is <u>faster</u><sup>B</sup> <u>than</u><sup>C</sup> <u>my</u><sup>D</sup>.", ["Your","faster","than","my"], 3, "Đứng một mình → <b>mine</b>.") ]} ]};
S.bh11r = { title: "Unit 11 · Đọc & viết", sub: "Đọc hiểu · sắp xếp câu · viết lại câu", icon: "📖", cat: "reading", time: 15, instant: true, theory: "bh11", sections: [
  { inst: "Đọc đoạn văn rồi chọn đáp án đúng.", passage: `<h4>The SkyPod</h4><p>The SkyPod is a new kind of transport that some engineers are designing for the future. It is a small capsule that will carry four passengers along cables high above the city. It will run on solar energy, so it won't cause any pollution. Because it travels above the streets, there will be no traffic jams. Engineers say a SkyPod will travel at 150 km per hour and a ticket will be cheaper than a taxi. The first SkyPod line will probably open in 2035.</p>`, items: [
    mc("How many passengers can a SkyPod carry?", ["Two","Four","Ten","Forty"], 1, "<i>four passengers</i>."),
    mc("What energy will it use?", ["Oil","Coal","Solar energy","Wind energy"], 2, "<i>run on solar energy</i>."),
    mc("Why will there be no traffic jams?", ["It travels above the streets.","It is very small.","It is slow.","Nobody uses it."], 0, "<i>it travels above the streets</i>."),
    mc("When will the first line probably open?", ["In 2025","In 2030","In 2035","In 2050"], 2, "<i>in 2035</i>.") ]},
  { inst: "Sắp xếp thành câu đúng.", items: [ od("I think we will travel by flying cars in the future."), od("This solar-powered bike is mine.") ]},
  { inst: "Viết lại câu sao cho nghĩa không đổi (gõ phần còn thiếu).", items: [
    fl("These books belong to them. → These books are ___.", ["theirs"], "<b>theirs</b>."),
    fl("I predict that trains will be faster. → I think trains ___ be faster.", ["will"], "<b>will</b>."),
    fl("That is Mai's electric scooter. → That electric scooter is ___.", ["hers","mai's"], "<b>hers</b>.") ]} ]};
})();
