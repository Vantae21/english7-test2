/* English 7 · Unit 3: Community service — LUYỆN TẬP CƠ BẢN (biên soạn mới theo khung sách bài tập & đề cương HK I) */
(function(){
const S = window.E7_SETS = window.E7_SETS || {}, T = window.E7_THEORY = window.E7_THEORY || {}, B = window.E7_BH = window.E7_BH || {};
const mc = (q, o, a, e) => ({ t:"mc", q, o, a, e }), fl = (q, a, e) => ({ t:"fill", q, a, e }), od = a => ({ t:"order", a, e:"" });
B[3] = { title: "Community service", icon: "🤝", sound: "/t/ – /d/ · đuôi -ed", grammar: "Thì quá khứ đơn",
  vocab: [["community service","n","/kəˈmjuːnəti ˈsɜːvɪs/","hoạt động phục vụ cộng đồng"],["plant trees","phr","/plɑːnt triːz/","trồng cây"],["water vegetables","phr","/ˈwɔːtə ˈvedʒtəblz/","tưới rau"],["donate","v","/dəʊˈneɪt/","quyên góp"],["pick up litter","phr","/pɪk ʌp ˈlɪtə/","nhặt rác"],["recycle","v","/riːˈsaɪkl/","tái chế"],["exchange","v","/ɪksˈtʃeɪndʒ/","trao đổi"],["volunteer","n, v","/ˌvɒlənˈtɪə/","tình nguyện viên; tình nguyện"],["tutor","n, v","/ˈtjuːtə/","gia sư; dạy kèm"],["nursing home","n","/ˈnɜːsɪŋ həʊm/","viện dưỡng lão"],["homeless","adj","/ˈhəʊmləs/","vô gia cư"],["orphanage","n","/ˈɔːfənɪdʒ/","trại trẻ mồ côi"],["rural areas","n","/ˈrʊərəl ˈeəriəz/","vùng nông thôn"],["the elderly","n","/ði ˈeldəli/","người cao tuổi"],["benefit","n, v","/ˈbenɪfɪt/","lợi ích; có lợi"],["develop","v","/dɪˈveləp/","phát triển"]],
  wf: [["donate","donation · donor"],["volunteer","voluntary · voluntarily"],["community","communities"],["develop","development · developing · developed"],["benefit","beneficial"],["home","homeless · homeland"]] };
T.bh3 = `<h4>🤝 Thì quá khứ đơn</h4><table><tr><th></th><th>to be</th><th>Động từ thường</th></tr>
<tr><td>(+)</td><td>I/He/She/It <b>was</b> · We/You/They <b>were</b></td><td>S + <b>V-ed / V2</b> (bất quy tắc: go→went, teach→taught, give→gave)</td></tr>
<tr><td>(–)</td><td>wasn't / weren't</td><td>S + <b>didn't</b> + V</td></tr><tr><td>(?)</td><td>Was/Were + S …?</td><td><b>Did</b> + S + V …?</td></tr></table>
<p>Dấu hiệu: <i>yesterday, last week/month/year, … ago, in 2020, in the past</i>.</p>
<h4>🔊 Cách đọc đuôi -ed</h4><ul><li>/ɪd/ sau /t/, /d/: wanted, needed, donated, planted</li><li>/t/ sau /p, k, f, s, ʃ, tʃ/: helped, cooked, washed, watched</li><li>/d/ các trường hợp còn lại: played, cleaned, recycled</li></ul>`;
S.bh3p = { title: "Unit 3 · Phát âm & từ vựng", sub: "Đuôi -ed · trọng âm · hoạt động cộng đồng", icon: "🔊", cat: "vocab", time: 12, instant: true, theory: "bh3", sections: [
  { inst: "Chọn từ có phần gạch chân phát âm khác.", items: [
    mc("", ["donat<u>ed</u>","plant<u>ed</u>","need<u>ed</u>","clean<u>ed</u>"], 3, "<i>cleaned</i> /d/; còn lại /ɪd/."),
    mc("", ["help<u>ed</u>","wash<u>ed</u>","recycl<u>ed</u>","watch<u>ed</u>"], 2, "<i>recycled</i> /d/; còn lại /t/."),
    mc("", ["play<u>ed</u>","water<u>ed</u>","collect<u>ed</u>","tutor<u>ed</u>"], 2, "<i>collected</i> /ɪd/; còn lại /d/."),
    mc("", ["<u>t</u>each","<u>t</u>utor","<u>d</u>onate","<u>t</u>ree"], 2, "<i>donate</i> /d/; còn lại /t/.") ]},
  { inst: "Chọn từ có trọng âm khác.", items: [
    mc("", ["donate","recycle","develop","litter"], 3, "<i>LITter</i> nhấn âm 1; còn lại âm 2 (doNATE, reCYcle, deVElop)."),
    mc("", ["volunteer","orphanage","elderly","benefit"], 0, "<i>volunTEER</i> nhấn âm 3; còn lại âm 1.") ]},
  { inst: "Chọn từ / cụm từ đúng.", items: [
    mc("We ___ old clothes to children in rural areas.", ["donated","picked","exchanged","grew"], 0, "<b>donate</b> clothes."),
    mc("Students ___ up litter in the park last Sunday.", ["picked","took","made","got"], 0, "<b>pick up</b> litter."),
    mc("My sister ___ young children in her free time. She teaches them maths.", ["tutors","waters","recycles","plants"], 0, "<b>tutor</b> = dạy kèm."),
    mc("We visited a ___ home and sang for the old people.", ["nursing","homeless","rural","orphan"], 0, "<b>nursing home</b>."),
    mc("You can ___ used paper for notebooks.", ["exchange","donate to","plant","grow"], 0, "<b>exchange</b> A for B."),
    mc("Community service ___ both the community and the volunteers.", ["benefits","develops up","waters","grows"], 0, "<b>benefit</b> = mang lại lợi ích.") ]} ]};
S.bh3g = { title: "Unit 3 · Ngữ pháp", sub: "Quá khứ đơn: khẳng định, phủ định, câu hỏi", icon: "✏️", cat: "grammar", time: 15, instant: true, theory: "bh3", sections: [
  { inst: "Chọn đáp án đúng.", items: [
    mc("Last summer, we ___ 100 trees in our village.", ["plant","planted","planting","plants"], 1, "<b>planted</b>."),
    mc("They ___ to the orphanage two weeks ago.", ["go","goes","went","going"], 2, "<b>went</b>."),
    mc("___ you take part in the clean-up last month?", ["Do","Did","Were","Are"], 1, "<b>Did</b>."),
    mc("We ___ at home yesterday. We were at the community centre.", ["weren't","didn't","wasn't","aren't"], 0, "We → <b>weren't</b>."),
    mc("My father ___ blood last year.", ["give","gived","gave","given"], 2, "give → <b>gave</b>."),
    mc("Where ___ you volunteer last summer?", ["do","did","were","was"], 1, "Wh + <b>did</b> + S + V."),
    mc("She ___ like the trip because it rained all day.", ["don't","didn't","wasn't","isn't"], 1, "<b>didn't</b> like."),
    mc("The volunteers ___ very tired but happy.", ["was","were","did","are being"], 1, "volunteers → <b>were</b>.") ]},
  { inst: "Gõ dạng quá khứ đúng.", items: [
    fl("Our class (collect) ___ 300 books last term.", ["collected"], "<b>collected</b>."),
    fl("Mai (teach) ___ English to street children last year.", ["taught"], "<b>taught</b>."),
    fl("We (not have) ___ time to visit the nursing home yesterday.", ["didn't have","did not have"], "<b>didn't have</b>."),
    fl("(be) ___ you at the charity concert last night?", ["were"], "<b>Were</b> you …?") ]},
  { inst: "Tìm lỗi sai.", items: [
    mc("We <u>didn't</u><sup>A</sup> <u>picked</u><sup>B</sup> up <u>litter</u><sup>C</sup> <u>last</u><sup>D</sup> weekend.", ["didn't","picked","litter","last"], 1, "didn't + <b>pick</b>."),
    mc("Students in my school <u>collect</u><sup>A</sup> rubbish and <u>put</u><sup>B</sup> it <u>into</u><sup>C</sup> the bin <u>yesterday</u><sup>D</sup>.", ["collect","put","into","yesterday"], 0, "yesterday → <b>collected</b>.") ]} ]};
S.bh3r = { title: "Unit 3 · Đọc & viết", sub: "Đọc hiểu · sắp xếp câu · viết lại câu", icon: "📖", cat: "reading", time: 15, instant: true, theory: "bh3", sections: [
  { inst: "Đọc đoạn văn rồi chọn đáp án đúng.", passage: `<h4>A volunteer summer</h4><p>Last summer, Nam joined a volunteer group in a rural area of Ha Giang. Every morning, he taught English to primary students in a small school. In the afternoons, he and the other volunteers helped local people repair the school roof and build a small library. At the end of the trip, they donated 200 books and some school bags. Nam said it was the most meaningful summer of his life because he learnt a lot and made many new friends.</p>`, items: [
    mc("Where did Nam volunteer?", ["In Ha Noi","In a rural area of Ha Giang","At a nursing home","In a city school"], 1, "<i>a rural area of Ha Giang</i>."),
    mc("What did Nam do every morning?", ["Repaired the roof","Taught English","Built houses","Planted trees"], 1, "<i>he taught English</i>."),
    mc("What did the volunteers build?", ["A school","A small library","A bridge","A playground"], 1, "<i>build a small library</i>."),
    mc("How many books did they donate?", ["100","200","300","2,000"], 1, "<i>donated 200 books</i>.") ]},
  { inst: "Sắp xếp thành câu đúng.", items: [ od("We cleaned the beach last Sunday morning."), od("Did you donate your old clothes last winter?") ]},
  { inst: "Viết lại câu sao cho nghĩa không đổi (gõ phần còn thiếu).", items: [
    fl("We started volunteering three years ago. → We ___ volunteering in 2023.", ["started"], "<b>started</b>."),
    fl("Lan gave her old books to the library. → Lan ___ her old books to the library.", ["donated"], "<b>donated</b>."),
    fl("The trip was very interesting. → We ___ the trip very much.", ["enjoyed","liked","loved"], "<b>enjoyed</b>.") ]} ]};
})();
