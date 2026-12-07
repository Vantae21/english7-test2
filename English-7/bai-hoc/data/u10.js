/* English 7 · Unit 10: Energy sources — LUYỆN TẬP CƠ BẢN (biên soạn mới theo khung sách ngữ pháp nâng cao HK II) */
(function(){
const S = window.E7_SETS = window.E7_SETS || {}, T = window.E7_THEORY = window.E7_THEORY || {}, B = window.E7_BH = window.E7_BH || {};
const mc = (q, o, a, e) => ({ t:"mc", q, o, a, e }), fl = (q, a, e) => ({ t:"fill", q, a, e }), od = a => ({ t:"order", a, e:"" });
B[10] = { title: "Energy sources", icon: "⚡", sound: "Phát âm & trọng âm", grammar: "Thì hiện tại tiếp diễn",
  vocab: [["energy source","n","/ˈenədʒi sɔːs/","nguồn năng lượng"],["renewable","adj","/rɪˈnjuːəbl/","có thể tái tạo"],["non-renewable","adj","/ˌnɒnrɪˈnjuːəbl/","không tái tạo"],["solar energy","n","/ˈsəʊlər ˌenədʒi/","năng lượng mặt trời"],["wind energy","n","/wɪnd ˈenədʒi/","năng lượng gió"],["hydro energy","n","/ˈhaɪdrəʊ ˌenədʒi/","thủy năng"],["nuclear","adj","/ˈnjuːkliə/","hạt nhân"],["coal","n","/kəʊl/","than đá"],["oil","n","/ɔɪl/","dầu"],["natural gas","n","/ˌnætʃrəl ˈɡæs/","khí đốt tự nhiên"],["solar panel","n","/ˈsəʊlə ˌpænl/","tấm pin mặt trời"],["electricity","n","/ɪˌlekˈtrɪsəti/","điện"],["run out","v","/rʌn aʊt/","cạn kiệt"],["save","v","/seɪv/","tiết kiệm"],["pollution","n","/pəˈluːʃn/","sự ô nhiễm"],["harmful","adj","/ˈhɑːmfl/","có hại"]],
  wf: [["renew","renewable · non-renewable"],["pollute","pollution · polluted · pollutant"],["electric","electricity · electrical"],["harm","harmful · harmless"],["limit","limited · unlimited"],["nature","natural · naturally"]] };
T.bh10 = `<h4>⚡ Thì hiện tại tiếp diễn</h4><table><tr><td>(+)</td><td>S + <b>am / is / are + V-ing</b></td></tr><tr><td>(–)</td><td>S + am / is / are + <b>not</b> + V-ing</td></tr><tr><td>(?)</td><td><b>Am / Is / Are</b> + S + V-ing?</td></tr></table>
<p>Dùng cho hành động <b>đang xảy ra</b> lúc nói hoặc trong giai đoạn hiện tại. Dấu hiệu: <i>now, right now, at the moment, at present, these days, Look!, Listen!</i></p>
<p>⚠️ Không dùng với động từ chỉ trạng thái: <i>like, love, want, need, know, understand, believe</i>.</p>
<p>✍️ Quy tắc thêm -ing: <i>make → making · run → running · lie → lying</i>.</p>`;
S.bh10p = { title: "Unit 10 · Phát âm & từ vựng", sub: "Phát âm · trọng âm · năng lượng", icon: "🔊", cat: "vocab", time: 12, instant: true, theory: "bh10", sections: [
  { inst: "Chọn từ có phần gạch chân phát âm khác.", items: [
    mc("", ["s<u>o</u>lar","c<u>oa</u>l","n<u>o</u>n","h<u>o</u>le"], 2, "<i>non</i> /ɒ/; còn lại /əʊ/."),
    mc("", ["<u>e</u>nergy","<u>e</u>lectric","<u>e</u>nd","p<u>e</u>t"], 1, "<i>electric</i> /ɪ/; còn lại /e/."),
    mc("", ["poll<u>u</u>tion","s<u>u</u>n","r<u>u</u>n","f<u>u</u>n"], 0, "<i>pollution</i> /uː/; còn lại /ʌ/."),
    mc("", ["<u>h</u>ydro","<u>h</u>armful","<u>h</u>our","<u>h</u>eat"], 2, "<i>hour</i>: h câm.") ]},
  { inst: "Chọn từ có trọng âm khác.", items: [
    mc("", ["energy","nuclear","solar","renewable"], 3, "<i>reNEWable</i> nhấn âm 2; còn lại âm 1."),
    mc("", ["electric","pollution","harmful","produce"], 2, "<i>HARMful</i> nhấn âm 1; còn lại âm 2.") ]},
  { inst: "Chọn từ / cụm từ đúng.", items: [
    mc("Wind and solar energy are ___ sources of energy.", ["renewable","non-renewable","nuclear","harmful"], 0, "<b>renewable</b>."),
    mc("Coal and oil will ___ out one day.", ["run","go","get","take"], 0, "<b>run out</b>."),
    mc("We put ___ on the roof to make electricity from the sun.", ["solar panels","wind turbines","coal","gas"], 0, "<b>solar panels</b>."),
    mc("Burning coal causes air ___.", ["pollution","pollute","polluted","polluting"], 0, "<b>pollution</b>."),
    mc("Turn off the lights to ___ electricity.", ["save","waste","use","produce"], 0, "<b>save</b>."),
    mc("Hydro energy comes from ___.", ["water","wind","the sun","coal"], 0, "hydro = nước.") ]} ]};
S.bh10g = { title: "Unit 10 · Ngữ pháp", sub: "Hiện tại tiếp diễn · phân biệt với hiện tại đơn", icon: "✏️", cat: "grammar", time: 15, instant: true, theory: "bh10", sections: [
  { inst: "Chọn đáp án đúng.", items: [
    mc("Look! The workers ___ solar panels on the roof.", ["put","are putting","puts","is putting"], 1, "<b>are putting</b>."),
    mc("Listen! The wind ___ very hard.", ["blows","is blowing","blow","are blowing"], 1, "<b>is blowing</b>."),
    mc("At the moment, my family ___ to use less electricity.", ["try","tries","is trying","are trying"], 2, "my family (số ít) → <b>is trying</b>."),
    mc("We usually ___ the lights off when we leave the room.", ["turn","are turning","turns","turning"], 0, "Thói quen → hiện tại đơn <b>turn</b>."),
    mc("___ your brother doing his homework now?", ["Does","Is","Are","Do"], 1, "<b>Is</b> … doing?"),
    mc("I ___ an electric bike. It's good for the environment.", ["want","am wanting","wants","wanting"], 0, "Động từ trạng thái → <b>want</b>."),
    mc("Many countries ___ more wind farms these days.", ["build","are building","is building","builds"], 1, "these days → <b>are building</b>."),
    mc("She ___ TV now. She is reading a book.", ["isn't watching","doesn't watch","not watching","aren't watching"], 0, "<b>isn't watching</b>.") ]},
  { inst: "Gõ dạng đúng của động từ trong ngoặc.", items: [
    fl("Right now, my dad (fix) ___ the solar panel.", ["is fixing"], "<b>is fixing</b>."),
    fl("Look! The children (run) ___ in the park.", ["are running"], "<b>are running</b> (nhân đôi n)."),
    fl("We (not use) ___ the air conditioner at the moment.", ["aren't using","are not using"], "<b>aren't using</b>."),
    fl("The sun (give) ___ us light and heat every day.", ["gives"], "Sự thật → <b>gives</b>.") ]},
  { inst: "Tìm lỗi sai.", items: [
    mc("Scientists <u>is</u><sup>A</sup> <u>looking</u><sup>B</sup> for new <u>sources</u><sup>C</sup> of <u>energy</u><sup>D</sup>.", ["is","looking","sources","energy"], 0, "Scientists → <b>are</b>."),
    mc("Look! Two men <u>are</u><sup>A</sup> <u>put</u><sup>B</sup> a wind turbine <u>on</u><sup>C</sup> the <u>hill</u><sup>D</sup>.", ["are","put","on","hill"], 1, "are + <b>putting</b>.") ]} ]};
S.bh10r = { title: "Unit 10 · Đọc & viết", sub: "Đọc hiểu · sắp xếp câu · viết lại câu", icon: "📖", cat: "reading", time: 15, instant: true, theory: "bh10", sections: [
  { inst: "Đọc đoạn văn rồi chọn đáp án đúng.", passage: `<h4>Energy in Viet Nam</h4><p>For many years, Viet Nam got most of its electricity from coal and hydro power. Coal is cheap, but it pollutes the air. Hydro power is clean, but big dams can change rivers and affect people living nearby. These days, Viet Nam is building more solar and wind farms, especially in the central and southern provinces, where there is a lot of sunshine and strong wind. Many families are also putting solar panels on their roofs. Experts believe that renewable energy will be the main source of electricity in the future.</p>`, items: [
    mc("What is one problem with coal?", ["It is expensive.","It pollutes the air.","It is renewable.","It changes rivers."], 1, "<i>it pollutes the air</i>."),
    mc("What is a problem with big dams?", ["They are dirty.","They can change rivers.","They make noise.","They need coal."], 1, "<i>big dams can change rivers</i>."),
    mc("Where are many solar and wind farms built?", ["In the north","In the central and southern provinces","In big cities","On islands only"], 1, "<i>central and southern provinces</i>."),
    mc("What are many families doing?", ["Buying coal","Putting solar panels on their roofs","Building dams","Using more oil"], 1, "<i>putting solar panels on their roofs</i>.") ]},
  { inst: "Sắp xếp thành câu đúng.", items: [ od("My mother is turning off the lights in the kitchen."), od("Solar energy is a renewable source of energy.") ]},
  { inst: "Viết lại câu sao cho nghĩa không đổi (gõ phần còn thiếu).", items: [
    fl("Coal is not renewable. → Coal is a ___ source of energy.", ["non-renewable"], "<b>non-renewable</b>."),
    fl("He is in the garden. He is watering the plants now. → He ___ the plants in the garden now.", ["is watering"], "<b>is watering</b>."),
    fl("We will have no oil one day. → Oil will ___ out one day.", ["run"], "<b>run</b> out.") ]} ]};
})();
