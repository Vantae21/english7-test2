/* English 7 · Unit 1: My hobbies — LUYỆN TẬP CƠ BẢN (bám theo khung sách bài tập ngữ pháp – từ vựng & đề cương HK I; câu hỏi biên soạn mới) */
(function(){
const S = window.E7_SETS = window.E7_SETS || {}, T = window.E7_THEORY = window.E7_THEORY || {}, B = window.E7_BH = window.E7_BH || {};
const mc = (q, o, a, e) => ({ t:"mc", q, o, a, e }), fl = (q, a, e) => ({ t:"fill", q, a, e }), od = a => ({ t:"order", a, e:"" });
B[1] = { title: "My hobbies", icon: "🎨", sound: "/ə/ – /ɜː/", grammar: "Hiện tại đơn · like / love / enjoy / hate + V-ing",
  vocab: [["hobby","n","/ˈhɒbi/","sở thích"],["build dollhouses","phr","/bɪld ˈdɒlhaʊsɪz/","làm nhà búp bê"],["collect coins","phr","/kəˈlekt kɔɪnz/","sưu tầm tiền xu"],["do judo","phr","/duː ˈdʒuːdəʊ/","tập võ judo"],["horse riding","n","/ˈhɔːs ˌraɪdɪŋ/","cưỡi ngựa"],["make models","phr","/meɪk ˈmɒdlz/","làm mô hình"],["gardening","n","/ˈɡɑːdnɪŋ/","làm vườn"],["jogging","n","/ˈdʒɒɡɪŋ/","chạy bộ"],["creativity","n","/ˌkriːeɪˈtɪvəti/","sự sáng tạo"],["cardboard","n","/ˈkɑːdbɔːd/","bìa cứng"],["glue","n, v","/ɡluː/","keo dán; dán"],["unusual","adj","/ʌnˈjuːʒuəl/","khác thường"],["patient","adj","/ˈpeɪʃnt/","kiên nhẫn"],["carve","v","/kɑːv/","chạm, khắc"],["share","v","/ʃeə/","chia sẻ"],["upstairs","adv","/ˌʌpˈsteəz/","ở tầng trên"]],
  wf: [["collect","collection · collector · collectible"],["create","creative · creativity · creation · creator"],["patient","patience · patiently · impatient"],["use","useful · useless · usefully"],["interest","interesting · interested"],["usual","unusual · usually"]] };
T.bh1 = `<h4>🎨 Thì hiện tại đơn</h4><table><tr><th></th><th>to be</th><th>Động từ thường</th></tr>
<tr><td>(+)</td><td>I <b>am</b> · He/She/It <b>is</b> · We/You/They <b>are</b></td><td>I/You/We/They + V · He/She/It + <b>V-s/es</b></td></tr>
<tr><td>(–)</td><td>am/is/are + <b>not</b></td><td><b>don't / doesn't</b> + V</td></tr><tr><td>(?)</td><td><b>Am/Is/Are</b> + S …?</td><td><b>Do/Does</b> + S + V …?</td></tr></table>
<p>Dùng cho thói quen, sở thích, sự thật, lịch trình. Dấu hiệu: <i>always, usually, often, sometimes, rarely, never, every day, once/twice a week</i>.</p>
<h4>❤️ Động từ chỉ sự thích / ghét + V-ing</h4><ul><li><b>like, love, enjoy, fancy, adore</b> + V-ing = <b>be interested in</b> + V-ing</li><li><b>dislike, hate, detest, don't mind</b> + V-ing</li><li>Ví dụ: <i>My sister loves playing tennis. = My sister is interested in playing tennis.</i></li></ul>
<h4>🔊 Âm /ə/ và /ɜː/</h4><p>/ə/: <i>a</i>bout, coll<i>e</i>ct, comput<i>er</i> · /ɜː/: b<i>ir</i>d, l<i>ear</i>n, w<i>or</i>k, s<i>ur</i>f</p>`;
S.bh1p = { title: "Unit 1 · Phát âm & từ vựng", sub: "/ə/ – /ɜː/ · trọng âm · từ vựng sở thích", icon: "🔊", cat: "vocab", time: 12, instant: true, theory: "bh1", sections: [
  { inst: "Chọn từ có phần gạch chân phát âm khác.", items: [
    mc("", ["l<u>ear</u>n","w<u>or</u>k","h<u>ear</u>t","b<u>ir</u>d"], 2, "<i>heart</i> /ɑː/; còn lại /ɜː/."),
    mc("", ["<u>a</u>bout","<u>a</u>go","<u>a</u>ngry","<u>a</u>way"], 2, "<i>angry</i> /æ/; còn lại /ə/."),
    mc("", ["s<u>ur</u>f","t<u>ur</u>n","n<u>ur</u>se","c<u>ur</u>e"], 3, "<i>cure</i> /jʊə/; còn lại /ɜː/."),
    mc("", ["coll<u>e</u>ct","h<u>e</u>lp","p<u>e</u>t","b<u>e</u>d"], 0, "<i>collect</i> /ə/; còn lại /e/.") ]},
  { inst: "Chọn từ có trọng âm khác.", items: [
    mc("", ["hobby","collect","garden","model"], 1, "<i>colLECT</i> nhấn âm 2."),
    mc("", ["unusual","creative","interesting","amazing"], 2, "<i>INteresting</i> nhấn âm 1; còn lại âm 2.") ]},
  { inst: "Chọn từ / cụm từ đúng.", items: [
    mc("My brother ___ judo twice a week.", ["does","plays","goes","makes"], 0, "<b>do judo</b>."),
    mc("I like ___ coins from different countries.", ["collecting","making","doing","riding"], 0, "<b>collect coins</b>."),
    mc("You need glue and ___ to make dollhouses.", ["cardboard","coins","horses","judo"], 0, "<b>cardboard</b> = bìa cứng."),
    mc("Making models needs a lot of ___.", ["patience","patient","patiently","impatient"], 0, "a lot of + danh từ → <b>patience</b>."),
    mc("Horse riding is an ___ hobby in Viet Nam.", ["usual","unusual","usually","use"], 1, "an + tính từ bắt đầu nguyên âm → <b>unusual</b>."),
    mc("My grandma ___ gardening. She spends hours in the garden every day.", ["hates","adores","dislikes","detests"], 1, "adore = rất thích.") ]} ]};
S.bh1g = { title: "Unit 1 · Ngữ pháp", sub: "Hiện tại đơn · V-ing sau động từ chỉ sở thích", icon: "✏️", cat: "grammar", time: 15, instant: true, theory: "bh1", sections: [
  { inst: "Chọn đáp án đúng.", items: [
    mc("My father ___ fishing at weekends.", ["go","goes","going","to go"], 1, "He + V-s/es → <b>goes</b>."),
    mc("___ your sister like making cakes?", ["Do","Does","Is","Are"], 1, "<b>Does</b> + she …?"),
    mc("We don't ___ to the club on Sundays.", ["go","goes","going","went"], 0, "don't + V nguyên mẫu."),
    mc("Nam enjoys ___ photos of birds.", ["take","to take","taking","takes"], 2, "enjoy + <b>V-ing</b>."),
    mc("I hate ___ up early on Sundays.", ["get","getting","gets","got"], 1, "hate + <b>V-ing</b>."),
    mc("Lan ___ interested in carving eggshells.", ["is","are","does","do"], 0, "be interested in."),
    mc("They ___ board games after dinner.", ["usually play","play usually","usually plays","are usually play"], 0, "Trạng từ tần suất đứng trước động từ thường."),
    mc("How often ___ she go swimming? – Three times a week.", ["do","does","is","did"], 1, "<b>does</b> she go …?") ]},
  { inst: "Gõ dạng đúng của động từ trong ngoặc.", items: [
    fl("Mai (not like) ___ horse riding. She thinks it's dangerous.", ["doesn't like","does not like"], "<b>doesn't like</b>."),
    fl("My friends love (build) ___ dollhouses.", "building", "love + <b>V-ing</b>."),
    fl("He (watch) ___ TV every evening.", "watches", "He + <b>watches</b>."),
    fl("Do you mind (help) ___ me with my model?", "helping", "mind + <b>V-ing</b>.") ]},
  { inst: "Tìm lỗi sai.", items: [
    mc("She <u>don't</u><sup>A</sup> <u>enjoy</u><sup>B</sup> <u>playing</u><sup>C</sup> <u>chess</u><sup>D</sup>.", ["don't","enjoy","playing","chess"], 0, "She → <b>doesn't</b>."),
    mc("My brother <u>likes</u><sup>A</sup> <u>collect</u><sup>B</sup> stamps <u>in</u><sup>C</sup> his <u>free</u><sup>D</sup> time.", ["likes","collect","in","free"], 1, "likes + <b>collecting</b>.") ]} ]};
S.bh1r = { title: "Unit 1 · Đọc & viết", sub: "Đọc hiểu · sắp xếp câu · viết lại câu", icon: "📖", cat: "reading", time: 15, instant: true, theory: "bh1", sections: [
  { inst: "Đọc đoạn văn rồi chọn đáp án đúng.", passage: `<h4>My hobby: making paper flowers</h4><p>My name is Linh. My hobby is making paper flowers. I started it two years ago when my aunt gave me a book about paper art. To make a flower, I need coloured paper, scissors and glue. It is not difficult, but it needs patience. I usually make flowers on Saturday afternoons. I give them to my friends on their birthdays, and they love them. In the future, I want to open a small shop to sell my paper flowers.</p>`, items: [
    mc("When did Linh start her hobby?", ["Two years ago","Last week","When she was five","Every Saturday"], 0, "<i>two years ago</i>."),
    mc("Who gave Linh a book about paper art?", ["Her mother","Her aunt","Her friend","Her teacher"], 1, "<i>my aunt gave me a book</i>."),
    mc("What does Linh NOT need to make a flower?", ["Coloured paper","Scissors","Glue","Paint"], 3, "Không nhắc đến sơn."),
    mc("What does Linh want to do in the future?", ["Teach art","Open a shop","Write a book","Grow real flowers"], 1, "<i>open a small shop</i>.") ]},
  { inst: "Sắp xếp thành câu đúng.", items: [ od("My sister is interested in making models."), od("We usually go cycling on Sunday mornings.") ]},
  { inst: "Viết lại câu sao cho nghĩa không đổi (gõ phần còn thiếu).", items: [
    fl("I like reading comics. → I am interested ___ comics.", ["in reading"], "interested <b>in reading</b>."),
    fl("My hobby is gardening. → I enjoy ___.", ["gardening"], "enjoy <b>gardening</b>."),
    fl("He doesn't like doing judo. → He dislikes ___ judo.", ["doing"], "dislikes <b>doing</b>.") ]} ]};
})();
