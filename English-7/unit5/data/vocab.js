/* English 7 · Unit 5: Food and drink — danh sách từ vựng (dùng cho trò chơi và bài từ vựng)
   Mỗi dòng: [từ, từ loại, phiên âm, nghĩa tiếng Việt, emoji, C = đếm được / U = không đếm được / "" = không xét] */
window.E7_VOCAB = [
  ["food","n","/fuːd/","thức ăn, thực phẩm","🍽️","U"],
  ["drink","n, v","/drɪŋk/","đồ uống; uống","🥤",""],
  ["rice","n","/raɪs/","gạo, cơm","🍚","U"],
  ["pork","n","/pɔːk/","thịt lợn (thịt heo)","🥓","U"],
  ["beef","n","/biːf/","thịt bò","🥩","U"],
  ["beef noodle soup","n","/biːf ˈnuːdl suːp/","phở bò","🍜",""],
  ["shrimp","n","/ʃrɪmp/","tôm","🦐","C"],
  ["fish","n","/fɪʃ/","cá","🐟",""],
  ["fish sauce","n","/fɪʃ sɔːs/","nước mắm","🫙","U"],
  ["chicken","n","/ˈtʃɪkɪn/","thịt gà, con gà","🐔",""],
  ["roast chicken","n","/rəʊst ˈtʃɪkɪn/","gà quay, gà rô-ti","🍗",""],
  ["fry","v","/fraɪ/","chiên, rán","🍳",""],
  ["fried vegetables","n","/fraɪd ˈvedʒtəblz/","rau xào","🥦",""],
  ["fried tofu","n","/fraɪd ˈtəʊfuː/","đậu phụ chiên, đậu hũ rán","🧈",""],
  ["soup","n","/suːp/","súp, canh","🥣",""],
  ["eel","n","/iːl/","lươn","🐍","C"],
  ["eel soup","n","/iːl suːp/","súp lươn, canh lươn","🍲",""],
  ["spring roll","n","/sprɪŋ rəʊl/","chả giò, nem rán","🌯","C"],
  ["omelette","n","/ˈɒmlət/","trứng tráng, trứng ốp-lết","🍳","C"],
  ["pancake","n","/ˈpænkeɪk/","bánh kếp, bánh xèo","🥞","C"],
  ["toast","n","/təʊst/","bánh mì nướng","🍞",""],
  ["butter","n","/ˈbʌtə(r)/","bơ","🧈","U"],
  ["milk","n","/mɪlk/","sữa","🥛","U"],
  ["sugar","n","/ˈʃʊɡə(r)/","đường","🍬","U"],
  ["salt","n","/sɔːlt/","muối","🧂","U"],
  ["flour","n","/ˈflaʊə(r)/","bột mì, bột","🌾","U"],
  ["onion","n","/ˈʌnjən/","củ hành tây","🧅","C"],
  ["pepper","n","/ˈpepə(r)/","hạt tiêu; ớt chuông","🫑",""],
  ["chili","n","/ˈtʃɪli/","ớt","🌶️",""],
  ["water","n","/ˈwɔːtə(r)/","nước","💧","U"],
  ["mineral water","n","/ˈmɪnərəl ˈwɔːtə(r)/","nước khoáng","🍶","U"],
  ["juice","n","/dʒuːs/","nước ép, nước trái cây","🧃","U"],
  ["winter melon juice","n","/ˈwɪntə ˈmelən dʒuːs/","nước bí đao","🍈","U"],
  ["lemonade","n","/ˌleməˈneɪd/","nước chanh","🍋","U"],
  ["tea","n","/tiː/","trà, chè","🫖","U"],
  ["green tea","n","/ɡriːn tiː/","trà xanh","🍵","U"],
  ["coffee","n","/ˈkɒfi/","cà phê","☕","U"],
  ["order","v, n","/ˈɔːdə(r)/","gọi món; đơn đặt hàng","📝",""],
  ["prepare","v","/prɪˈpeə(r)/","chuẩn bị","🔪",""],
  ["cook","v, n","/kʊk/","nấu ăn; đầu bếp","👩‍🍳",""],
  ["stew","v, n","/stjuː/","hầm, ninh; món hầm","🍲",""],
  ["broth","n","/brɒθ/","nước dùng, nước hầm","🥘","U"],
  ["fork","n","/fɔːk/","cái nĩa","🍴","C"],
  ["teaspoon","n","/ˈtiːspuːn/","thìa cà phê","🥄","C"],
  ["tablespoon","n","/ˈteɪblspuːn/","thìa canh","🥄","C"],
  ["can","n","/kæn/","lon, hộp","🥫","C"],
  ["glass","n","/ɡlɑːs/","cái ly, cái cốc (thủy tinh)","🥛","C"],
  ["cup","n","/kʌp/","cái tách, cái chén","☕","C"],
  ["dish","n","/dɪʃ/","món ăn; cái đĩa","🍛","C"],
  ["ingredient","n","/ɪnˈɡriːdiənt/","thành phần, nguyên liệu","🧺","C"]
];

/* Danh sách cho trò chơi "Đếm được hay không?" */
window.E7_COUNT = {
  C: ["apple","egg","banana","onion","sausage","spring roll","pancake","omelette","tomato","orange","sandwich","carrot","bottle","can","glass","cup","potato","bowl","shrimp","noodle"],
  U: ["rice","milk","water","bread","butter","sugar","salt","flour","juice","tea","coffee","beef","pork","meat","cheese","lemonade","broth","fish sauce","oil","pepper"]
};

/* Đăng ký bài cho trang quản lý của cô (dùng chung Google Sheet với IELTS Vocabulary) */
(window.LESSONS = window.LESSONS || {}).e7u5 = window.E7_LESSON = {
  id: "e7u5", unit: 5, name: "English 7 · Unit 5: Food and drink",
  pairs: window.E7_VOCAB.map((w, i) => ({ id: i + 1, words: [w[0]] })),
  words: window.E7_VOCAB
};
