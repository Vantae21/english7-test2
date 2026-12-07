/* English 7 · Unit 8: Films — LUYỆN TẬP CƠ BẢN (biên soạn mới theo khung sách ngữ pháp nâng cao HK II) */
(function(){
const S = window.E7_SETS = window.E7_SETS || {}, T = window.E7_THEORY = window.E7_THEORY || {}, B = window.E7_BH = window.E7_BH || {};
const mc = (q, o, a, e) => ({ t:"mc", q, o, a, e }), fl = (q, a, e) => ({ t:"fill", q, a, e }), od = a => ({ t:"order", a, e:"" });
B[8] = { title: "Films", icon: "🎬", sound: "Phát âm & trọng âm", grammar: "Although / though · However · tính từ -ed / -ing",
  vocab: [["comedy","n","/ˈkɒmədi/","phim hài"],["horror film","n","/ˈhɒrə fɪlm/","phim kinh dị"],["science fiction (sci-fi)","n","/ˌsaɪəns ˈfɪkʃn/","phim khoa học viễn tưởng"],["animated film","n","/ˈænɪmeɪtɪd fɪlm/","phim hoạt hình"],["documentary","n","/ˌdɒkjuˈmentri/","phim tài liệu"],["fantasy","n","/ˈfæntəsi/","phim giả tưởng"],["director","n","/dəˈrektə/","đạo diễn"],["actor / actress","n","/ˈæktə/","nam / nữ diễn viên"],["star","v","/stɑː/","đóng vai chính"],["review","n","/rɪˈvjuː/","bài đánh giá"],["plot","n","/plɒt/","cốt truyện"],["scary","adj","/ˈskeəri/","đáng sợ"],["gripping","adj","/ˈɡrɪpɪŋ/","hấp dẫn"],["hilarious","adj","/hɪˈleəriəs/","rất buồn cười"],["moving","adj","/ˈmuːvɪŋ/","cảm động"],["confusing","adj","/kənˈfjuːzɪŋ/","khó hiểu"]],
  wf: [["bore","boring · bored · boredom"],["excite","exciting · excited · excitement"],["frighten","frightening · frightened"],["direct","director · direction"],["act","actor · actress · action"],["entertain","entertaining · entertainment"]] };
T.bh8 = `<h4>🎬 Although / though · However</h4><ul><li><b>Although / Though + S + V</b>, S + V: <i>Although the film was long, I enjoyed it.</i></li>
<li>S + V. <b>However,</b> S + V: <i>The film was long. However, I enjoyed it.</i></li>
<li>⚠️ Không dùng <s>although … but</s> trong một câu.</li></ul>
<h4>😮 Tính từ -ing / -ed</h4><p><b>-ing</b>: tính chất của sự vật (<i>a boring film</i>) · <b>-ed</b>: cảm xúc của người (<i>I was bored</i>).</p>`;
S.bh8p = { title: "Unit 8 · Phát âm & từ vựng", sub: "Phát âm · trọng âm · thể loại phim", icon: "🔊", cat: "vocab", time: 12, instant: true, theory: "bh8", sections: [
  { inst: "Chọn từ có phần gạch chân phát âm khác.", items: [
    mc("", ["c<u>o</u>medy","h<u>o</u>rror","d<u>o</u>cumentary","m<u>o</u>vie"], 3, "<i>movie</i> /uː/; còn lại /ɒ/."),
    mc("", ["scar<u>y</u>","fantas<u>y</u>","comed<u>y</u>","sh<u>y</u>"], 3, "<i>shy</i> /aɪ/; còn lại /i/."),
    mc("", ["<u>a</u>ction","f<u>a</u>ntasy","<u>a</u>nimated","dr<u>a</u>ma"], 3, "<i>drama</i> /ɑː/; còn lại /æ/."),
    mc("", ["<u>th</u>riller","<u>th</u>eatre","<u>th</u>ink","<u>th</u>ey"], 3, "<i>they</i> /ð/; còn lại /θ/.") ]},
  { inst: "Chọn từ có trọng âm khác.", items: [
    mc("", ["director","fantasy","comedy","horror"], 0, "<i>diRECtor</i> nhấn âm 2; còn lại âm 1."),
    mc("", ["review","actor","ticket","movie"], 0, "<i>reVIEW</i> nhấn âm 2.") ]},
  { inst: "Chọn từ / cụm từ đúng.", items: [
    mc("A film that makes people laugh is a ___.", ["comedy","horror film","documentary","thriller"], 0, "<b>comedy</b>."),
    mc("A film about real events and facts is a ___.", ["documentary","fantasy","cartoon","sci-fi"], 0, "<b>documentary</b>."),
    mc("The ___ of the film was so confusing that I didn't understand the ending.", ["plot","actor","review","ticket"], 0, "<b>plot</b> = cốt truyện."),
    mc("Tom Holland ___ in the new Spider-Man film.", ["stars","directs","reviews","shows"], 0, "<b>star</b> = đóng vai chính."),
    mc("The ending was so ___ that many people cried.", ["moving","hilarious","boring","scary"], 0, "<b>moving</b> = cảm động."),
    mc("We were ___ by the special effects.", ["amazed","amazing","amaze","amazement"], 0, "Cảm xúc của người → <b>amazed</b>.") ]} ]};
S.bh8g = { title: "Unit 8 · Ngữ pháp", sub: "Although / though · However · -ed / -ing", icon: "✏️", cat: "grammar", time: 15, instant: true, theory: "bh8", sections: [
  { inst: "Chọn đáp án đúng.", items: [
    mc("___ the film had good reviews, I didn't like it.", ["However","Although","Because","So"], 1, "<b>Although</b>."),
    mc("The film was very long. ___, we enjoyed every minute.", ["Although","Though","However","Because"], 2, "<b>However,</b>"),
    mc("___ it was raining, the cinema was full.", ["Though","However","But","So"], 0, "<b>Though</b> + mệnh đề."),
    mc("I found the documentary ___.", ["bored","boring","boredom","bore"], 1, "Tính chất → <b>boring</b>."),
    mc("The children were ___ during the horror film.", ["frightening","frightened","fright","frighten"], 1, "Cảm xúc → <b>frightened</b>."),
    mc("Although the tickets were expensive, ___.", ["but we bought them","we bought them","however we bought them","so we bought them"], 1, "Không dùng but/so sau although."),
    mc("The plot was simple. ___, the acting was excellent.", ["However","Although","Though","Because of"], 0, "<b>However,</b>"),
    mc("It's an ___ film. You should see it.", ["excited","exciting","excite","excitedly"], 1, "<b>exciting</b> film.") ]},
  { inst: "Nối hai câu bằng từ trong ngoặc (gõ phần còn thiếu).", items: [
    fl("The film was scary. I watched it to the end. (ALTHOUGH) → ___ the film was scary, I watched it to the end.", ["although"], "<b>Although</b>."),
    fl("He is a famous actor. He is very friendly. (HOWEVER) → He is a famous actor. ___, he is very friendly.", ["however"], "<b>However</b>."),
    fl("The cartoon made the children laugh a lot. → The cartoon was very ___. (FUN)", ["funny"], "<b>funny</b>."),
    fl("I was not interested in the film. → The film was not ___ to me.", ["interesting"], "<b>interesting</b>.") ]},
  { inst: "Tìm lỗi sai.", items: [
    mc("<u>Although</u><sup>A</sup> he was tired, <u>but</u><sup>B</sup> he <u>went</u><sup>C</sup> to the <u>cinema</u><sup>D</sup>.", ["Although","but","went","cinema"], 1, "Bỏ <b>but</b>."),
    mc("The audience <u>was</u><sup>A</sup> very <u>exciting</u><sup>B</sup> <u>about</u><sup>C</sup> the new <u>film</u><sup>D</sup>.", ["was","exciting","about","film"], 1, "Cảm xúc → <b>excited</b>.") ]} ]};
S.bh8r = { title: "Unit 8 · Đọc & viết", sub: "Đọc hiểu · sắp xếp câu · viết lại câu", icon: "📖", cat: "reading", time: 15, instant: true, theory: "bh8", sections: [
  { inst: "Đọc đoạn văn rồi chọn đáp án đúng.", passage: `<h4>My favourite film</h4><p>My favourite film is "Coco", an animated film made in 2017. It is about Miguel, a boy who dreams of becoming a musician, although his family hates music. On the Day of the Dead, he goes to the Land of the Dead and meets his great-great-grandfather. The colours in the film are beautiful and the songs are wonderful. Although some parts are a little scary for young children, the ending is very moving. I think everyone should watch it with their family.</p>`, items: [
    mc("What kind of film is \"Coco\"?", ["A horror film","An animated film","A documentary","A comedy"], 1, "<i>an animated film</i>."),
    mc("What does Miguel dream of?", ["Becoming a musician","Becoming a doctor","Travelling","Making films"], 0, "<i>dreams of becoming a musician</i>."),
    mc("What does his family think about music?", ["They love it.","They hate it.","They teach it.","They don't know it."], 1, "<i>his family hates music</i>."),
    mc("What does the writer say about the ending?", ["It is boring.","It is scary.","It is very moving.","It is confusing."], 2, "<i>the ending is very moving</i>.") ]},
  { inst: "Sắp xếp thành câu đúng.", items: [ od("Although the film was long, we enjoyed it."), od("The special effects were amazing. However, the story was boring.") ]},
  { inst: "Viết lại câu sao cho nghĩa không đổi (gõ phần còn thiếu).", items: [
    fl("The film was boring. I watched it. → Although the film was boring, I ___ it.", ["watched"], "<b>watched</b>."),
    fl("Though it was late, they went to the cinema. → It was late. ___, they went to the cinema.", ["however"], "<b>However</b>."),
    fl("The horror film frightened me. → I was ___ by the horror film.", ["frightened"], "<b>frightened</b>.") ]} ]};
})();
