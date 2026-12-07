/* English 7 · Unit 4: Music and arts — LUYỆN TẬP CƠ BẢN (biên soạn mới theo khung sách bài tập & đề cương HK I) */
(function(){
const S = window.E7_SETS = window.E7_SETS || {}, T = window.E7_THEORY = window.E7_THEORY || {}, B = window.E7_BH = window.E7_BH || {};
const mc = (q, o, a, e) => ({ t:"mc", q, o, a, e }), fl = (q, a, e) => ({ t:"fill", q, a, e }), od = a => ({ t:"order", a, e:"" });
B[4] = { title: "Music and arts", icon: "🎵", sound: "/ʃ/ – /ʒ/", grammar: "So sánh: like · (not) as … as · different from · the same as",
  vocab: [["classical music","n","/ˈklæsɪkl ˈmjuːzɪk/","nhạc cổ điển"],["folk music","n","/ˈfəʊk ˌmjuːzɪk/","nhạc dân gian"],["musical instrument","n","/ˌmjuːzɪkl ˈɪnstrəmənt/","nhạc cụ"],["musician","n","/mjuˈzɪʃn/","nhạc sĩ, nhạc công"],["composer","n","/kəmˈpəʊzə/","nhà soạn nhạc"],["art gallery","n","/ˈɑːt ˌɡæləri/","phòng trưng bày nghệ thuật"],["painter","n","/ˈpeɪntə/","họa sĩ"],["paintbrush","n","/ˈpeɪntbrʌʃ/","cọ vẽ"],["portrait","n","/ˈpɔːtrət/","chân dung"],["landscape","n","/ˈlændskeɪp/","phong cảnh"],["photography","n","/fəˈtɒɡrəfi/","nhiếp ảnh"],["puppet","n","/ˈpʌpɪt/","con rối"],["water puppet show","n","/ˈwɔːtə ˈpʌpɪt ʃəʊ/","múa rối nước"],["concert","n","/ˈkɒnsət/","buổi hòa nhạc"],["perform","v","/pəˈfɔːm/","biểu diễn"],["exhibition","n","/ˌeksɪˈbɪʃn/","triển lãm"]],
  wf: [["music","musical · musician"],["art","artist · artistic"],["perform","performance · performer"],["paint","painter · painting"],["compose","composer · composition"],["exhibit","exhibition"],["photograph","photographer · photography · photographic"]] };
T.bh4 = `<h4>🎵 So sánh</h4><ul><li><b>S1 + be + like + S2</b> (giống): <i>Your voice is like your mother's.</i></li>
<li><b>S1 + be + (not) as + adj + as + S2</b> (bằng / không bằng): <i>Folk music is not as popular as pop music.</i></li>
<li><b>S1 + be + the same as + S2</b> (giống hệt) · <b>S1 + be + different from + S2</b> (khác)</li></ul>
<h4>🔊 /ʃ/ và /ʒ/</h4><p>/ʃ/: <i>sh</i>ow, musi<i>c</i>ian, o<i>c</i>ean, <i>s</i>ure · /ʒ/: plea<i>s</i>ure, u<i>s</i>ually, televi<i>s</i>ion, trea<i>s</i>ure</p>`;
S.bh4p = { title: "Unit 4 · Phát âm & từ vựng", sub: "/ʃ/ – /ʒ/ · trọng âm · âm nhạc & nghệ thuật", icon: "🔊", cat: "vocab", time: 12, instant: true, theory: "bh4", sections: [
  { inst: "Chọn từ có phần gạch chân phát âm khác.", items: [
    mc("", ["plea<u>s</u>ure","trea<u>s</u>ure","mea<u>s</u>ure","<u>s</u>ure"], 3, "<i>sure</i> /ʃ/; còn lại /ʒ/."),
    mc("", ["musi<u>c</u>ian","spe<u>c</u>ial","o<u>c</u>ean","musi<u>c</u>"], 3, "<i>music</i> /k/; còn lại /ʃ/."),
    mc("", ["televi<u>s</u>ion","deci<u>s</u>ion","u<u>s</u>ually","mu<u>s</u>eum"], 3, "<i>museum</i> /z/; còn lại /ʒ/."),
    mc("", ["<u>sh</u>ow","ma<u>ch</u>ine","<u>ch</u>oose","<u>s</u>ugar"], 2, "<i>choose</i> /tʃ/; còn lại /ʃ/.") ]},
  { inst: "Chọn từ có trọng âm khác.", items: [
    mc("", ["perform","painting","concert","puppet"], 0, "<i>perFORM</i> nhấn âm 2."),
    mc("", ["musician","composer","exhibit","landscape"], 3, "<i>LANDscape</i> nhấn âm 1; còn lại âm 2.") ]},
  { inst: "Chọn từ / cụm từ đúng.", items: [
    mc("Van Gogh was a famous Dutch ___.", ["painter","composer","musician","puppet"], 0, "<b>painter</b>."),
    mc("A picture of a person is a ___.", ["landscape","portrait","sculpture","photo album"], 1, "<b>portrait</b> = chân dung."),
    mc("We went to the ___ to see paintings by young artists.", ["art gallery","concert hall","puppet theatre","stadium"], 0, "<b>art gallery</b>."),
    mc("The piano is my favourite musical ___.", ["instrument","composer","concert","performance"], 0, "musical <b>instrument</b>."),
    mc("Water puppetry is a traditional ___ of Viet Nam.", ["art form","music festival","portrait","national anthem"], 0, "a traditional <b>art form</b>."),
    mc("Her ___ at the concert was wonderful.", ["performance","perform","performer","performing"], 0, "Her + danh từ → <b>performance</b>.") ]} ]};
S.bh4g = { title: "Unit 4 · Ngữ pháp", sub: "like · (not) as … as · different from · the same as", icon: "✏️", cat: "grammar", time: 15, instant: true, theory: "bh4", sections: [
  { inst: "Chọn đáp án đúng.", items: [
    mc("Juan and Patricia are not the same height. Juan is ___ Patricia.", ["as tall as","not as tall as","more tall than","tall as"], 1, "Không cao bằng → <b>not as tall as</b>."),
    mc("The instrument sounds ___ a cello.", ["like","similar","same","different"], 0, "sound <b>like</b>."),
    mc("Rap music is very different ___ classical music.", ["with","to","from","as"], 2, "different <b>from</b>."),
    mc("My taste in art is the same ___ my sister's.", ["like","as","from","with"], 1, "the same <b>as</b>."),
    mc("This concert is not ___ exciting as the last one.", ["so","more","most","much"], 0, "not <b>so/as</b> … as."),
    mc("Her painting looks exactly ___ a photo.", ["as","like","the same","different"], 1, "look <b>like</b>."),
    mc("Is the new song ___ good as the old one?", ["as","like","same","than"], 0, "<b>as</b> good as."),
    mc("Thomas Newman ___ music for many films.", ["composed","painted","performed","exhibited"], 0, "<b>compose music</b>.") ]},
  { inst: "Gõ một từ thích hợp.", items: [
    fl("A film is not as long ___ a play.", ["as"], "<b>as</b>."),
    fl("Your guitar is the same ___ mine.", ["as"], "the same <b>as</b>."),
    fl("Pop music is different ___ folk music.", ["from"], "different <b>from</b>."),
    fl("This painting looks ___ a real landscape.", ["like"], "looks <b>like</b>.") ]},
  { inst: "Tìm lỗi sai.", items: [
    mc("The film <u>is</u><sup>A</sup> not <u>as</u><sup>B</sup> interesting <u>than</u><sup>C</sup> the <u>book</u><sup>D</sup>.", ["is","as","than","book"], 2, "as … <b>as</b>."),
    mc("Nick <u>prefers</u><sup>A</sup> <u>making</u><sup>B</sup> models <u>than</u><sup>C</sup> <u>cutting</u><sup>D</sup> wood.", ["prefers","making","than","cutting"], 2, "prefer A <b>to</b> B.") ]} ]};
S.bh4r = { title: "Unit 4 · Đọc & viết", sub: "Đọc hiểu · sắp xếp câu · viết lại câu", icon: "📖", cat: "reading", time: 15, instant: true, theory: "bh4", sections: [
  { inst: "Đọc đoạn văn rồi chọn đáp án đúng.", passage: `<h4>The Dong Ho painting village</h4><p>Dong Ho is a small village in Bac Ninh, about 35 kilometres from Ha Noi. It is famous for a kind of folk painting with more than 300 years of history. The artists print the pictures on special paper made from the bark of a tree. They use natural colours from leaves, flowers and even shells. The paintings show daily life in the countryside, like children playing or farmers working. Today, many tourists visit the village to watch the artists at work and buy paintings as gifts.</p>`, items: [
    mc("Where is Dong Ho village?", ["In Ha Noi","In Bac Ninh","In Hue","In Hai Phong"], 1, "<i>in Bac Ninh</i>."),
    mc("How old is this kind of painting?", ["35 years","Over 300 years","100 years","3,000 years"], 1, "<i>more than 300 years</i>."),
    mc("Where do the colours come from?", ["Shops","Nature","Factories","Computers"], 1, "<i>natural colours from leaves, flowers and shells</i>."),
    mc("What do the paintings show?", ["City life","Daily life in the countryside","Famous people","Animals only"], 1, "<i>daily life in the countryside</i>.") ]},
  { inst: "Sắp xếp thành câu đúng.", items: [ od("Water puppetry is a traditional art form of Viet Nam."), od("Classical music is not as exciting as pop music.") ]},
  { inst: "Viết lại câu dùng từ trong ngoặc (gõ phần còn thiếu).", items: [
    fl("This poet is talented. That poet is talented too. (AS) → This poet is ___ that poet.", ["as talented as"], "<b>as talented as</b>."),
    fl("Folk music and pop music are not similar. (FROM) → Folk music is ___ pop music.", ["different from"], "<b>different from</b>."),
    fl("My drawing and your drawing look alike. (LIKE) → My drawing looks ___ yours.", ["like"], "looks <b>like</b>.") ]} ]};
})();
