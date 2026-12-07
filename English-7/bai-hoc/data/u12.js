/* English 7 · Unit 12: English-speaking countries — LUYỆN TẬP CƠ BẢN (biên soạn mới theo khung sách ngữ pháp nâng cao HK II) */
(function(){
const S = window.E7_SETS = window.E7_SETS || {}, T = window.E7_THEORY = window.E7_THEORY || {}, B = window.E7_BH = window.E7_BH || {};
const mc = (q, o, a, e) => ({ t:"mc", q, o, a, e }), fl = (q, a, e) => ({ t:"fill", q, a, e }), od = a => ({ t:"order", a, e:"" });
B[12] = { title: "English-speaking countries", icon: "🌍", sound: "Phát âm & trọng âm", grammar: "Mạo từ a / an / the / không mạo từ",
  vocab: [["English-speaking country","n","/ˈɪŋɡlɪʃ ˌspiːkɪŋ ˈkʌntri/","nước nói tiếng Anh"],["native speaker","n","/ˌneɪtɪv ˈspiːkə/","người bản ngữ"],["official language","n","/əˌfɪʃl ˈlæŋɡwɪdʒ/","ngôn ngữ chính thức"],["capital","n","/ˈkæpɪtl/","thủ đô"],["landmark","n","/ˈlændmɑːk/","địa danh nổi tiếng"],["castle","n","/ˈkɑːsl/","lâu đài"],["palace","n","/ˈpæləs/","cung điện"],["kangaroo","n","/ˌkæŋɡəˈruː/","chuột túi"],["koala","n","/kəʊˈɑːlə/","gấu túi"],["kilt","n","/kɪlt/","váy truyền thống Scotland"],["bagpipes","n","/ˈbæɡpaɪps/","kèn túi"],["tourist attraction","n","/ˈtʊərɪst əˌtrækʃn/","điểm thu hút du khách"],["culture","n","/ˈkʌltʃə/","văn hóa"],["symbol","n","/ˈsɪmbl/","biểu tượng"],["unique","adj","/juˈniːk/","độc đáo"],["scenery","n","/ˈsiːnəri/","phong cảnh"]],
  wf: [["culture","cultural · culturally"],["history","historic · historical"],["tour","tourist · tourism"],["nation","national · nationality"],["attract","attraction · attractive"],["speak","speaker · speech · spoken"]] };
T.bh12 = `<h4>🌍 Mạo từ</h4><ul><li><b>a / an</b>: danh từ đếm được số ít, nhắc lần đầu. <b>an</b> trước âm nguyên âm: <i>an island, an hour, an honest man</i>; <b>a</b> trước âm phụ âm: <i>a university, a European city</i>.</li>
<li><b>the</b>: đã xác định / nhắc lại / duy nhất: <i>the sun, the capital of …</i>; tên sông, biển, dãy núi, nước có "Kingdom/States/Republic": <i>the Thames, the Pacific, the UK, the USA</i>; so sánh nhất: <i>the biggest</i>.</li>
<li><b>Không mạo từ</b>: tên nước, thành phố, châu lục, ngôn ngữ, môn thể thao, bữa ăn: <i>Australia, London, English, football, breakfast</i>.</li></ul>`;
S.bh12p = { title: "Unit 12 · Phát âm & từ vựng", sub: "Phát âm · trọng âm · các nước nói tiếng Anh", icon: "🔊", cat: "vocab", time: 12, instant: true, theory: "bh12", sections: [
  { inst: "Chọn từ có phần gạch chân phát âm khác.", items: [
    mc("", ["c<u>a</u>stle","l<u>a</u>ndmark","p<u>a</u>lace","k<u>a</u>ngaroo"], 0, "<i>castle</i> /ɑː/ (Anh-Anh); còn lại /æ/."),
    mc("", ["cas<u>t</u>le","lis<u>t</u>en","cul<u>t</u>ure","of<u>t</u>en"], 2, "<i>culture</i> /tʃ/; còn lại t câm."),
    mc("", ["<u>u</u>nique","<u>u</u>niversity","<u>u</u>seful","<u>u</u>ncle"], 3, "<i>uncle</i> /ʌ/; còn lại /juː/."),
    mc("", ["sc<u>e</u>nery","p<u>eo</u>ple","Gr<u>ee</u>ce","w<u>e</u>st"], 3, "<i>west</i> /e/; còn lại /iː/.") ]},
  { inst: "Chọn từ có trọng âm khác.", items: [
    mc("", ["kangaroo","capital","landmark","symbol"], 0, "<i>kangaROO</i> nhấn âm 3; còn lại âm 1."),
    mc("", ["unique","culture","castle","scenery"], 0, "<i>uNIQUE</i> nhấn âm 2.") ]},
  { inst: "Chọn từ / cụm từ đúng.", items: [
    mc("London is the ___ of the UK.", ["capital","country","landmark","culture"], 0, "<b>capital</b>."),
    mc("Men in Scotland sometimes wear a ___.", ["kilt","bagpipe","kangaroo","palace"], 0, "<b>kilt</b>."),
    mc("The kangaroo is a ___ of Australia.", ["symbol","capital","language","castle"], 0, "<b>symbol</b>."),
    mc("English is the ___ language in New Zealand.", ["official","native","capital","unique"], 0, "<b>official language</b>."),
    mc("Big Ben is a famous ___ in London.", ["landmark","scenery","culture","speaker"], 0, "<b>landmark</b>."),
    mc("Canada is famous for its beautiful ___.", ["scenery","scene","scenic","scenes of"], 0, "<b>scenery</b>.") ]} ]};
S.bh12g = { title: "Unit 12 · Ngữ pháp", sub: "a / an / the / không mạo từ", icon: "✏️", cat: "grammar", time: 15, instant: true, theory: "bh12", sections: [
  { inst: "Chọn đáp án đúng.", items: [
    mc("Sydney is ___ biggest city in Australia.", ["a","an","the","Ø"], 2, "So sánh nhất → <b>the</b>."),
    mc("I saw ___ koala at the zoo. ___ koala was sleeping.", ["a / The","the / A","an / The","a / A"], 0, "Lần đầu <b>a</b>, nhắc lại <b>the</b>."),
    mc("They speak ___ English in Ireland.", ["the","a","an","Ø"], 3, "Ngôn ngữ → không mạo từ."),
    mc("We visited ___ USA last summer.", ["a","an","the","Ø"], 2, "<b>the</b> USA."),
    mc("She is ___ university student in London.", ["a","an","the","Ø"], 0, "university bắt đầu âm /j/ → <b>a</b>."),
    mc("It takes ___ hour to get to the castle.", ["a","an","the","Ø"], 1, "hour (h câm) → <b>an</b>."),
    mc("___ Thames flows through London.", ["A","An","The","Ø"], 2, "Tên sông → <b>The</b>."),
    mc("My cousin lives in ___ Canada.", ["a","an","the","Ø"], 3, "Tên nước → không mạo từ.") ]},
  { inst: "Gõ a, an, the hoặc <b>x</b> (không cần mạo từ).", items: [
    fl("New Zealand is ___ island country.", ["an"], "<b>an</b> island."),
    fl("We had ___ lunch in a small café.", ["x","0"], "Bữa ăn → <b>x</b>."),
    fl("___ sun is very hot in Australia in January.", ["the"], "<b>The</b> sun."),
    fl("He plays ___ football every Sunday.", ["x","0"], "Môn thể thao → <b>x</b>.") ]},
  { inst: "Tìm lỗi sai.", items: [
    mc("<u>The</u><sup>A</sup> Sydney Opera House is <u>one</u><sup>B</sup> of <u>a</u><sup>C</sup> most famous buildings <u>in</u><sup>D</sup> the world.", ["The","one","a","in"], 2, "<b>the</b> most famous."),
    mc("People <u>in</u><sup>A</sup> <u>the</u><sup>B</sup> Scotland <u>sometimes</u><sup>C</sup> wear <u>kilts</u><sup>D</sup>.", ["in","the","sometimes","kilts"], 1, "Scotland không mạo từ.") ]} ]};
S.bh12r = { title: "Unit 12 · Đọc & viết", sub: "Đọc hiểu · sắp xếp câu · viết lại câu", icon: "📖", cat: "reading", time: 15, instant: true, theory: "bh12", sections: [
  { inst: "Đọc đoạn văn rồi chọn đáp án đúng.", passage: `<h4>Australia</h4><p>Australia is the sixth largest country in the world, but it has only about 27 million people. Most Australians live in big cities near the coast, such as Sydney and Melbourne. The capital, however, is Canberra. English is the main language. Australia is famous for its unique animals like kangaroos and koalas, which you cannot find in the wild anywhere else. Every year, millions of tourists visit the Great Barrier Reef, the Sydney Opera House and the red rock called Uluru in the middle of the country.</p>`, items: [
    mc("What is the capital of Australia?", ["Sydney","Melbourne","Canberra","Uluru"], 2, "<i>The capital, however, is Canberra.</i>"),
    mc("Where do most Australians live?", ["In the middle of the country","In big cities near the coast","On farms","On islands"], 1, "<i>in big cities near the coast</i>."),
    mc("What is special about kangaroos and koalas?", ["They are big.","They live only in Australia in the wild.","They live in cities.","They are dangerous."], 1, "<i>which you cannot find in the wild anywhere else</i>."),
    mc("What is Uluru?", ["A beach","A building","A red rock","A city"], 2, "<i>the red rock called Uluru</i>.") ]},
  { inst: "Sắp xếp thành câu đúng.", items: [ od("London is the capital of the United Kingdom."), od("We saw a kangaroo in the park near Sydney.") ]},
  { inst: "Viết lại câu sao cho nghĩa không đổi (gõ phần còn thiếu).", items: [
    fl("No city in the USA is bigger than New York. → New York is ___ biggest city in the USA.", ["the"], "<b>the</b> biggest."),
    fl("People in Canada speak English and French. → English and French ___ spoken in Canada.", ["are"], "<b>are</b> spoken."),
    fl("Canberra is Australia's capital. → Canberra is the capital ___ Australia.", ["of"], "the capital <b>of</b>.") ]} ]};
})();
