// Changes 1 & 2 — từ vựng mô tả sự thay đổi (IELTS Writing Task 1)
// b: câu trong sách, e: câu luyện thêm
// Mỗi câu: [câu có "___", đáp án, (tùy chọn) lựa chọn, (tùy chọn) mã biểu đồ trong FIGS_CH]

/* ---------- vẽ biểu đồ (SVG) ---------- */
const CH_COLORS = ["#FFD3B8", "#FF9494", "#C9505E", "#4A2A31"];
function chBar({ title, cats, series, yMax, yStep, yLabel, note }){
  const W = 640, H = 360, L = 56, R = 16, T = 74, B = 44, pw = W - L - R, ph = H - T - B;
  const y = v => T + ph - v / yMax * ph, gw = pw / cats.length, bw = Math.min(26, (gw - 16) / series.length);
  let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}" style="width:100%;height:auto;font-family:Quicksand,Arial,sans-serif">`;
  s += `<text x="${W/2}" y="20" text-anchor="middle" font-size="15" font-weight="700" fill="#4A2A31">${title}</text>`;
  series.forEach((se, i) => { const lx = L + 40 + (i % 2) * (pw / 2), ly = 30 + Math.floor(i / 2) * 18; s += `<rect x="${lx}" y="${ly}" width="12" height="12" rx="2" fill="${CH_COLORS[i]}" stroke="#4A2A31" stroke-width=".6"/><text x="${lx + 17}" y="${ly + 10}" font-size="12" fill="#4A2A31">${se.name}</text>`; });
  for (let v = 0; v <= yMax; v += yStep){ s += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#F0DADA"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#8C6A70">${v}</text>`; }
  cats.forEach((c, ci) => { const x0 = L + ci * gw + (gw - bw * series.length) / 2;
    series.forEach((se, si) => { const v = se.vals[ci]; s += `<rect x="${x0 + si * bw}" y="${y(v)}" width="${bw - 3}" height="${T + ph - y(v)}" fill="${CH_COLORS[si]}" stroke="#4A2A31" stroke-width=".6"><title>${se.name}, ${c}: ${v}</title></rect>`; });
    s += `<text x="${L + ci * gw + gw / 2}" y="${T + ph + 18}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#4A2A31">${c}</text>`; });
  s += `<line x1="${L}" x2="${W - R}" y1="${T + ph}" y2="${T + ph}" stroke="#4A2A31"/>`;
  s += `<text x="14" y="${T + ph / 2}" transform="rotate(-90 14 ${T + ph / 2})" text-anchor="middle" font-size="11.5" fill="#8C6A70">${yLabel}</text>`;
  if (note) s += `<text x="${W - R}" y="${H - 6}" text-anchor="end" font-size="10.5" fill="#8C6A70" font-style="italic">${note}</text>`;
  return s + `</svg>`;
}
function chLine({ title, cats, series, yMax, yStep, yLabel, note }){
  const W = 640, H = 340, L = 56, R = 24, T = 54, B = 44, pw = W - L - R, ph = H - T - B;
  const y = v => T + ph - v / yMax * ph, x = i => L + i * pw / (cats.length - 1), dash = ["", "7 4", "2 4", ""];
  let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}" style="width:100%;height:auto;font-family:Quicksand,Arial,sans-serif">`;
  s += `<text x="${W/2}" y="20" text-anchor="middle" font-size="15" font-weight="700" fill="#4A2A31">${title}</text>`;
  series.forEach((se, i) => { const lx = L + i * (pw / series.length); s += `<line x1="${lx}" x2="${lx + 22}" y1="36" y2="36" stroke="${["#C9505E","#4A2A31","#FF9494"][i]}" stroke-width="3" stroke-dasharray="${dash[i]}"/><text x="${lx + 28}" y="40" font-size="12" fill="#4A2A31">${se.name}</text>`; });
  for (let v = 0; v <= yMax; v += yStep){ s += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#F0DADA"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#8C6A70">${v}</text>`; }
  cats.forEach((c, i) => { s += `<text x="${x(i)}" y="${T + ph + 18}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#4A2A31">${c}</text>`; });
  series.forEach((se, si) => { const col = ["#C9505E","#4A2A31","#FF9494"][si];
    s += `<polyline fill="none" stroke="${col}" stroke-width="3" stroke-dasharray="${dash[si]}" points="${se.vals.map((v, i) => x(i) + "," + y(v)).join(" ")}"/>`;
    se.vals.forEach((v, i) => { s += `<circle cx="${x(i)}" cy="${y(v)}" r="4.5" fill="#fff" stroke="${col}" stroke-width="2.5"><title>${se.name}, ${cats[i]}: ${v}</title></circle>`; }); });
  s += `<line x1="${L}" x2="${W - R}" y1="${T + ph}" y2="${T + ph}" stroke="#4A2A31"/>`;
  s += `<text x="14" y="${T + ph / 2}" transform="rotate(-90 14 ${T + ph / 2})" text-anchor="middle" font-size="11.5" fill="#8C6A70">${yLabel}</text>`;
  if (note) s += `<text x="${W - R}" y="${H - 6}" text-anchor="end" font-size="10.5" fill="#8C6A70" font-style="italic">${note}</text>`;
  return s + `</svg>`;
}
function chTable(title, rows){
  return `<table class="figtable"><caption>${title}</caption><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<${i % 2 ? "td" : "th"}>${c}</${i % 2 ? "td" : "th"}>`).join("")}</tr>`).join("")}</tbody></table>`;
}
const FIGS_CH = {
  schools: chBar({ title: "English school student numbers: May – August", cats: ["May", "June", "July", "August"], yMax: 150, yStep: 10, yLabel: "Student numbers",
    series: [ { name: "Briarwood School of English", vals: [75, 85, 105, 125] }, { name: "Windsor Language Centre", vals: [115, 105, 95, 85] },
              { name: "Speakeasy School", vals: [95, 95, 95, 95] }, { name: "Harefield College", vals: [105, 120, 85, 105] } ] }),
  petrol: chTable("Petrol prices", [["January", "£1.10 / litre", "June", "£1.55 / litre"], ["February", "£1.12 / litre", "July", "£1.52 / litre"],
    ["March", "£1.15 / litre", "August", "£1.53 / litre"], ["April", "£1.18 / litre", "September", "£1.58 / litre"], ["May", "£1.16 / litre", "October", "£1.60 / litre"]]),
  internet: chLine({ title: "Households with internet access (%), 2000 – 2020", cats: ["2000", "2005", "2010", "2015", "2020"], yMax: 100, yStep: 10, yLabel: "% of households",
    note: "Số liệu minh hoạ (không có thật)",
    series: [ { name: "Country A", vals: [40, 55, 70, 85, 92] }, { name: "Country B", vals: [10, 15, 35, 60, 88] }, { name: "Country C", vals: [30, 45, 40, 50, 45] } ] }),
  coffee: chLine({ title: "Cups of coffee sold per day at a campus café, 2025", cats: ["Jan", "Mar", "May", "Jul", "Sep", "Nov"], yMax: 500, yStep: 50, yLabel: "Cups per day",
    note: "Số liệu minh hoạ (không có thật)",
    series: [ { name: "Hot coffee", vals: [420, 380, 250, 120, 300, 450] }, { name: "Iced coffee", vals: [100, 150, 300, 350, 200, 90] } ] })
};

const PAIRS_CH = [
  { id: 1, words: ["increase", "rise", "go up"], label: "Tăng — increase / rise / go up",
    note: "<b>increase</b> (v, n), <b>rise</b> (v: rise – rose – risen; n: a rise), <b>go up</b> (went up): tăng.<br>Cấu trúc: <i>S + increased / rose / went up + from X to Y</i>; <i>by X</i> (tăng thêm X); <i>There was an increase / a rise in + N</i>.<br>⚠️ <i>rise</i> không có tân ngữ — không viết “prices raised”.",
    b: [["Between May and August, student numbers at the Briarwood School of English ___.", "increased", ["increased", "fell", "fluctuated", "remained steady"], "schools"]],
    e: [["The number of cars sold ___ from 2 million in 2010 to 3.5 million in 2020.", "rose", ["rose", "fell", "remained steady", "fluctuated"]],
        ["Profits ___ by 20% in 2021, so the company hired more staff.", "went up", ["went up", "went down", "went off", "went over"]],
        ["Between 2015 and 2020, there was a steady ___ in the number of online shoppers.", "rise", ["rise", "raise", "rose", "risen"]]] },

  { id: 2, words: ["decrease", "decline", "drop", "fall", "go down", "plummet"], label: "Giảm — decrease / decline / drop / fall / go down / plummet",
    note: "<b>decrease, decline, drop, fall</b> (fall – fell – fallen), <b>go down</b> (went down): giảm. Đều dùng được như danh từ: <i>a fall / drop / decline / decrease in + N</i>.<br><b>plummet</b> (v): giảm mạnh, lao dốc nhanh.",
    b: [["Between May and August, student numbers at the Windsor Language Centre ___.", "declined", ["declined", "rose", "peaked", "remained constant"], "schools"]],
    e: [["Unemployment ___ from 8% to 5% over the decade.", "declined", ["declined", "increased", "peaked", "rose"]],
        ["After the scandal, the company's share price ___ to almost nothing in a week.", "plummeted", ["plummeted", "peaked", "fluctuated", "remained"]],
        ["Prices ___ slightly in May before rising again in June.", "fell", ["fell", "rose", "remained", "peaked"]],
        ["There was a sharp ___ in the number of smokers, from 30% to 12%.", "drop", ["drop", "dropped", "dropping", "rise"]]] },

  { id: 3, words: ["remain constant", "remain steady", "remain unchanged", "fluctuate"], label: "Ổn định / dao động — remain constant / steady / unchanged · fluctuate",
    note: "<b>remain constant / steady / unchanged</b>: giữ nguyên, ổn định (không đổi) — remained steady <i>at</i> 95.<br><b>fluctuate</b> (v): dao động lên xuống thất thường; danh từ: <i>fluctuation(s)</i> — fluctuated <i>between</i> X and Y.",
    b: [["Between May and August, student numbers at the Speakeasy School of Languages ___.", "remained constant", ["remained constant", "went up", "dropped", "fluctuated"], "schools"],
        ["Between May and August, student numbers at Harefield College ___.", "fluctuated", ["fluctuated", "rose steadily", "fell steadily", "remained steady"], "schools"]],
    e: [["The price of rice ___ at around $500 per tonne from 2015 to 2020.", "remained steady", ["remained steady", "peaked", "fluctuated", "plummeted"]],
        ["Visitor numbers ___ between 40,000 and 60,000, rising in summer and falling in winter.", "fluctuated", ["fluctuated", "remained constant", "peaked", "increased steadily"]],
        ["Membership ___ unchanged at 300 throughout the year.", "remained", ["remained", "fluctuated", "rose", "peaked"]]] },

  { id: 4, words: ["peak at", "reach a peak of", "hit a high of"], label: "Đạt đỉnh — peak at / reach a peak of / hit a high of",
    note: "Đạt mức cao nhất: <i>peak <b>at</b> + số</i>, <i>reach a peak <b>of</b> + số</i>, <i>hit a high <b>of</b> + số</i>. Ngược lại: <i>hit a low of</i>, <i>fall to a low of</i>.<br>⚠️ Hay nhầm giới từ: peak <b>at</b> 120 (KHÔNG peak of / peak on).",
    b: [["Student numbers at Harefield College ___ 120 in June.", "peaked at", ["peaked at", "fluctuated at", "remained at", "declined at"], "schools"]],
    e: [["Sales ___ 900 units in December, the highest point of the year.", "reached a peak of", ["reached a peak of", "reached a peak at", "peaked of", "rose at"]],
        ["Ice-cream sales ___ a high of 5,000 in July.", "hit", ["hit", "peaked", "rose", "reached"]],
        ["Temperatures ___ 38°C in mid-August before cooling down.", "peaked at", ["peaked at", "peaked of", "peaked on", "peaked in"]]] },

  { id: 5, words: ["dramatically", "sharply", "gradually", "steadily", "slightly"], label: "Mức độ thay đổi — dramatically / sharply / gradually / steadily / slightly",
    note: "Trạng từ đi SAU động từ: <b>dramatically / sharply</b> (mạnh, đột ngột), <b>gradually</b> (dần dần), <b>steadily</b> (đều đặn), <b>slightly</b> (nhẹ). VD: rose dramatically, fell slightly.<br>Tính từ đi TRƯỚC danh từ: <i>a dramatic / sharp / gradual / steady / slight + rise / fall</i>.<br>⚠️ Sai thường gặp: “increased sharp” ✗ → increased sharply ✓.",
    b: [["Between January and April, petrol prices increased ___.", "steadily", ["steadily", "dramatically", "sharply", "upward"], "petrol"],
        ["In May, petrol prices fell ___.", "slightly", ["slightly", "dramatically", "sharply", "steadily"], "petrol"],
        ["In June, petrol prices rose ___.", "dramatically", ["dramatically", "slightly", "gradually", "steadily"], "petrol"]],
    e: [["Oil prices fell ___ from $110 to $40 in just six months.", "dramatically", ["dramatically", "slightly", "steadily", "gradually"]],
        ["The population grew ___, by about 1% every year.", "steadily", ["steadily", "sharply", "dramatically", "suddenly"]],
        ["There was a ___ increase in sales, from 1,000 to 1,050 units.", "slight", ["slight", "slightly", "sharp", "dramatic"]],
        ["The number of students went down ___ in July, from 80 to 78.", "slightly", ["slightly", "slight", "sharply", "dramatically"]]] },

  { id: 6, words: ["upward trend", "downward trend"], label: "Xu hướng — upward trend / downward trend",
    note: "<b>upward trend</b> = ascending trajectory: xu hướng tăng. <b>downward trend</b> = descending trajectory: xu hướng giảm.<br>Cấu trúc: <i>There has been an upward trend in + N</i>; <i>N + followed / showed a downward trend</i>. Hay dùng ở câu <b>tổng quan (overview)</b> của Task 1.",
    b: [["Overall, there has been an ___ in petrol prices.", "upward trend", ["upward trend", "downward trend", "upward", "increase steadily"], "petrol"]],
    e: [["Birth rates fell every year, showing a clear ___.", "downward trend", ["downward trend", "upward trend", "peak", "fluctuation"]],
        ["Overall, the number of people using public transport followed an ___ trend.", "upward", ["upward", "upwards", "up", "increase"]]] },

  { id: 7, words: ["adjust", "alter", "deteriorate", "exchange", "fade", "reduce", "renovate", "swell", "switch", "vary"], label: "Changes 2 · Khung 1 — adjust / alter / deteriorate / exchange / fade / reduce / renovate / swell / switch / vary",
    note: "<b>adjust</b> (to): điều chỉnh, thích nghi · <b>alter</b>: thay đổi, sửa đổi · <b>deteriorate</b> ~ worsen: xấu đi, trở nên tồi tệ · <b>exchange</b> (for): đổi lấy · <b>fade</b>: nhạt dần, mờ dần, nhỏ dần · <b>reduce</b>: giảm, cắt giảm · <b>renovate</b>: cải tạo, sửa sang (nhà cửa) · <b>swell</b>: tăng (về kích thước / số lượng), sưng lên · <b>switch</b> (to): chuyển sang · <b>vary</b>: thay đổi, khác nhau (vary according to…)",
    b: [["Moving to the countryside radically ___ our lifestyle.", "altered", ["altered", "swelled", "faded", "exchanged"]],
        ["Some people choose to ___ their appearance with surgery.", "alter", ["alter", "fade", "swell", "vary"]],
        ["By ___ to a different provider, it can be possible to pay much less for your mobile phone bills.", "switching", ["switching", "fading", "swelling", "renovating"]],
        ["I chose drama as an extra-curricular activity, but ___ to photography a few weeks later.", "switched", ["switched", "exchanged", "reduced", "deteriorated"]],
        ["It can take time to ___ to living in a different country.", "adjust", ["adjust", "vary", "fade", "exchange"]],
        ["Prices seem low, but when you ___ them to allow for tax, they are considerably higher.", "adjust", ["adjust", "swell", "renovate", "fade"]],
        ["The noise built up rapidly, and then just as quickly it ___ into the distance.", "faded", ["faded", "reduced", "switched", "varied"]],
        ["As the applause ___, the speaker started talking.", "faded", ["faded", "deteriorated", "adjusted", "altered"]],
        ["The amount of tax you pay on a car ___ according to the amount of carbon dioxide it emits.", "varies", ["varies", "swells", "fades", "switches"]],
        ["People's reactions to the medicine ___ a lot, with some people complaining it has no effect at all.", "vary", ["vary", "exchange", "renovate", "switch"]],
        ["Everyone should try to ___ the amount of fat in their diet.", "reduce", ["reduce", "fade", "deteriorate", "swell"]],
        ["Many companies were forced to ___ their workforce during the recession.", "reduce", ["reduce", "renovate", "vary", "fade"]],
        ["Economic crises often ___ into social unrest.", "deteriorate", ["deteriorate", "switch", "renovate", "adjust"]],
        ["The weather ___ rapidly when it started raining and the winds picked up.", "deteriorated", ["deteriorated", "renovated", "exchanged", "adjusted"]],
        ["Ankles and other joints often ___ when people travel by air.", "swell", ["swell", "fade", "switch", "vary"]],
        ["The town is home to 3,000 people, but this figure ___ to 12,000 in the summer.", "swells", ["swells", "fades", "adjusts", "exchanges"]],
        ["The tokens can be ___ for food in the student canteen.", "exchanged", ["exchanged", "switched", "adjusted", "altered"]],
        ["Shops will normally ___ damaged goods if you have a receipt.", "exchange", ["exchange", "renovate", "swell", "deteriorate"]]],
    e: [["The old cinema was ___ and turned into a modern library.", "renovated", ["renovated", "swelled", "faded", "varied"]],
        ["Her finger ___ up after the bee sting.", "swelled", ["swelled", "faded", "reduced", "switched"]],
        ["The colours of the curtains have ___ in the sun.", "faded", ["faded", "reduced", "switched", "swelled"]],
        ["You may need to ___ your seat so that you can reach the pedals.", "adjust", ["adjust", "exchange", "deteriorate", "swell"]],
        ["Prices ___ from shop to shop, so compare before you buy.", "vary", ["vary", "fade", "swell", "renovate"]]] },

  { id: 8, words: ["adapt", "cut", "decline", "disappear", "expand", "improve", "promote", "relax", "replace", "transform"], label: "Changes 2 · Khung 2 — adapt / cut / decline / disappear / expand / improve / promote / relax / replace / transform",
    note: "<b>adapt</b> (to): thích nghi; điều chỉnh cho phù hợp · <b>cut</b>: cắt giảm (cut prices / spending — spending = expense) · <b>decline</b>: suy giảm · <b>disappear</b>: biến mất · <b>expand</b>: mở rộng, nở ra · <b>improve</b>: cải thiện · <b>promote</b>: thăng chức (get promoted); quảng bá, thúc đẩy · <b>relax</b>: thả lỏng; <i>relax the rules (regarding…)</i> = nới lỏng quy định · <b>replace</b>: thay thế — <i>replace A with B</i> · <b>transform</b>: biến đổi hoàn toàn = undergo a transformation",
    b: [["Email has largely ___ the traditional letter as a means of written business communication.", "replaced", ["replaced", "promoted", "relaxed", "adapted"]],
        ["The plan is to ___ all the old desktop computers in the library with netbooks.", "replace", ["replace", "expand", "improve", "adapt"]],
        ["Some companies are slow to ___ to a changing market.", "adapt", ["adapt", "cut", "replace", "expand"]],
        ["Courses can be ___ to suit the needs of individual students.", "adapted", ["adapted", "disappeared", "promoted", "cut"]],
        ["The symptoms of illnesses like measles aren't usually serious, and ___ within a few days.", "disappear", ["disappear", "promote", "expand", "relax"]],
        ["As the sun ___ behind the clouds, the temperature quickly dropped.", "disappeared", ["disappeared", "declined", "transformed", "replaced"]],
        ["A college course can help you to find a job or get ___ at work.", "promoted", ["promoted", "improved", "expanded", "adapted"]],
        ["The ‘Peter Principle’ is a theory which says that in a big company, everyone eventually gets ___ to a job that is beyond their ability.", "promoted", ["promoted", "replaced", "relaxed", "cut"]],
        ["Some people think that the government should ___ the rules regarding building on protected land.", "relax", ["relax", "disappear", "adapt", "expand"]],
        ["For the final part of the exercise, you need to repeatedly tighten, then ___ your stomach muscles.", "relax", ["relax", "cut", "promote", "improve"]],
        ["The government's aim in the next five years is to ___ educational standards.", "improve", ["improve", "disappear", "relax", "decline"]],
        ["The best way of ___ your English is to practise using it as much as possible.", "improving", ["improving", "promoting", "expanding", "replacing"]],
        ["Water freezes in the pipes, forcing them to ___ and burst.", "expand", ["expand", "improve", "promote", "adapt"]],
        ["Britain's universities ___ at an unprecedented rate at the end of the twentieth century.", "expanded", ["expanded", "relaxed", "replaced", "cut"]],
        ["Supermarkets ___ prices on many basic items to attract more customers.", "cut", ["cut", "disappear", "adapt", "promote"]],
        ["I believe that governments should increase spending on the arts instead of ___ it.", "cutting", ["cutting", "disappearing", "relaxing", "adapting"]]],
    e: [["The company plans to ___ into Asian markets next year.", "expand", ["expand", "relax", "disappear", "replace"]],
        ["The internet has completely ___ the way we shop.", "transformed", ["transformed", "relaxed", "disappeared", "adapted"]],
        ["Rainforests are ___ at an alarming rate.", "disappearing", ["disappearing", "promoting", "improving", "expanding"]],
        ["The number of bees has ___ sharply in recent years.", "declined", ["declined", "promoted", "relaxed", "replaced"]],
        ["The band is touring Asia to ___ their new album.", "promote", ["promote", "relax", "decline", "cut"]]] }
];

const NOTES_CH = {
  1: "<b>increase</b> (v, n), <b>rise</b> (v: rise – rose – risen; n: a rise), <b>go up</b> (went up).<br>Patterns: <i>increased / rose / went up from X to Y</i>; <i>by X</i>; <i>there was an increase / a rise in + noun</i>.<br>⚠️ <i>rise</i> has no object — never “prices raised”.",
  2: "<b>decrease, decline, drop, fall</b> (fall – fell – fallen), <b>go down</b> (went down): to become less. Nouns: <i>a fall / drop / decline / decrease in + noun</i>.<br><b>plummet</b> (v): to fall very quickly and suddenly.",
  3: "<b>remain constant / steady / unchanged</b>: to stay the same — remained steady <i>at</i> 95.<br><b>fluctuate</b> (v): to go up and down irregularly; noun: <i>fluctuation(s)</i> — fluctuated <i>between</i> X and Y.",
  4: "To reach the highest point: <i>peak <b>at</b> + number</i>, <i>reach a peak <b>of</b> + number</i>, <i>hit a high <b>of</b> + number</i>. Opposite: <i>hit a low of</i>.<br>⚠️ Watch the preposition: peak <b>at</b> 120 (NOT peak of / peak on).",
  5: "Adverbs go AFTER the verb: <b>dramatically / sharply</b> (a lot, suddenly), <b>gradually</b> (little by little), <b>steadily</b> (at an even rate), <b>slightly</b> (a little).<br>Adjectives go BEFORE a noun: <i>a dramatic / sharp / gradual / steady / slight rise / fall</i>.<br>⚠️ “increased sharp” ✗ → increased sharply ✓.",
  6: "<b>upward trend</b> = ascending trajectory; <b>downward trend</b> = descending trajectory.<br>Patterns: <i>there has been an upward trend in + noun</i>; <i>followed / showed a downward trend</i>. Very useful in the <b>overview</b> of Task 1.",
  7: "<b>adjust</b> (to): change slightly; get used to · <b>alter</b>: change · <b>deteriorate</b> ~ worsen · <b>exchange</b> (for): give one thing and get another · <b>fade</b>: become weaker, quieter or paler · <b>reduce</b>: make smaller · <b>renovate</b>: repair and improve a building · <b>swell</b>: increase in size or amount · <b>switch</b> (to): change from one thing to another · <b>vary</b>: be different; change (vary according to…)",
  8: "<b>adapt</b> (to): change to suit a new situation · <b>cut</b>: reduce (cut prices / spending) · <b>decline</b>: become less or worse · <b>disappear</b>: go out of sight; stop existing · <b>expand</b>: become larger · <b>improve</b>: make better · <b>promote</b>: move to a higher job; advertise · <b>relax</b>: make less tight or strict (relax the rules) · <b>replace</b>: <i>replace A with B</i> · <b>transform</b>: change completely"
};

const WORDS_CH = [
  ["increase","v/n","tăng; sự tăng","to become larger in number"], ["rise","v","tăng lên (không có tân ngữ)","to go up"], ["go up","v","tăng lên","to increase"],
  ["decrease","v/n","giảm; sự giảm","to become smaller in number"], ["decline","v/n","suy giảm","to become less or worse"], ["drop","v/n","giảm, sụt","to fall"],
  ["fall","v/n","giảm, rơi","to go down"], ["go down","v","giảm xuống","to decrease"], ["plummet","v","giảm mạnh, lao dốc","to fall very quickly"],
  ["remain constant","v","giữ nguyên, ổn định","to stay the same"], ["remain steady","v","giữ ổn định","to stay at the same level"], ["remain unchanged","v","không thay đổi","not to change"],
  ["fluctuate","v","dao động lên xuống","to go up and down irregularly"], ["peak at","v","đạt đỉnh ở mức","to reach the highest point of"], ["reach a peak of","v","đạt đỉnh","to reach the highest level of"],
  ["hit a high of","v","đạt mức cao nhất","to reach the highest level of"], ["dramatically","adv","(thay đổi) mạnh, đột ngột","by a very large amount"], ["sharply","adv","mạnh, đột ngột","suddenly and by a lot"],
  ["gradually","adv","dần dần","slowly, over a long period"], ["steadily","adv","đều đặn","at an even, regular rate"], ["slightly","adv","nhẹ, một chút","a little"],
  ["upward trend","n","xu hướng tăng","a general movement up"], ["downward trend","n","xu hướng giảm","a general movement down"],
  ["adjust","v","điều chỉnh; thích nghi","to change slightly; to get used to"], ["alter","v","thay đổi, sửa đổi","to change"], ["deteriorate","v","xấu đi, tồi tệ hơn","to become worse"],
  ["exchange","v","đổi (cái này lấy cái khác)","to give one thing and get another"], ["fade","v","nhạt dần, mờ dần","to become weaker or quieter"], ["reduce","v","giảm, cắt giảm","to make smaller"],
  ["renovate","v","cải tạo, sửa sang","to repair and improve a building"], ["swell","v","tăng lên; sưng lên","to increase in size or amount"], ["switch","v","chuyển sang","to change from one thing to another"],
  ["vary","v","thay đổi, khác nhau","to be different"], ["adapt","v","thích nghi","to change to suit a new situation"], ["cut","v","cắt giảm","to reduce"],
  ["disappear","v","biến mất","to stop being seen or to stop existing"], ["expand","v","mở rộng, nở ra","to become larger"], ["improve","v","cải thiện","to make better"],
  ["promote","v","thăng chức; quảng bá","to give a higher job; to advertise"], ["relax","v","thả lỏng; nới lỏng (quy định)","to make less tight or strict"],
  ["replace","v","thay thế","to put something new in place of"], ["transform","v","biến đổi hoàn toàn","to change completely"]
];

// ===== LUYỆN 4 KỸ NĂNG (trọng tâm: Writing Task 1) =====
const SKILLS_CH = {
  homophones: [],
  reading: {
    title: "Model answer: households with internet access",
    fig: "internet",
    intro: "Đây là một bài mẫu IELTS Writing Task 1 mô tả biểu đồ. Chọn từ đúng cho mỗi chỗ trống.",
    passage: [
      "The line graph {{illustrates|illustrates|illustrate}} the percentage of households with internet access in three countries between 2000 and 2020. Overall, there was an {{upward trend|upward trend|downward trend}} in all three countries, although the figure for Country C {{fluctuated|fluctuated|remained steady}}.",
      "In 2000, 40% of households in Country A had internet access. This figure {{rose|rose|raised}} {{steadily|steadily|dramatically}} over the period and {{reached a peak of|reached a peak of|peaked of}} 92% in 2020.",
      "Country B started at only 10%, and its figure increased only {{slightly|slightly|sharply}} to 15% by 2005. After that, however, it {{went up|went up|went down}} {{dramatically|dramatically|slightly}}, almost catching up with Country A at 88% in 2020.",
      "In contrast, the figure for Country C went up and down. It rose to 45% in 2005, {{dropped|dropped|increased}} slightly to 40% in 2010 and {{peaked at|peaked at|reached at}} 50% in 2015, before {{declining|declining|declined}} to 45% in 2020."
    ],
    tfng: [
      ["Country A had the highest figure in 2020.", "TRUE", "Country A: 92%, Country B: 88%, Country C: 45%."],
      ["The figure for Country B rose sharply between 2000 and 2005.", "FALSE", "“increased only slightly to 15% by 2005”"],
      ["Country C's figure was higher in 2015 than in any other year.", "TRUE", "“peaked at 50% in 2015”"],
      ["Internet access was cheaper in Country B than in Country A.", "NOT GIVEN", "Biểu đồ và bài viết không nói gì về giá."],
      ["The percentage in Country C fell every five years.", "FALSE", "Country C lúc tăng, lúc giảm (fluctuated)."],
      ["By 2020, Country B had almost caught up with Country A.", "TRUE", "“almost catching up with Country A at 88% in 2020”"]
    ]
  },
  speaking: [
    { q: "Look at the bar chart. In about one minute, describe the main changes in student numbers at the four schools.", part: "Mô tả biểu đồ (nói)", fig: "schools",
      targets: ["increase", "decline", "remain", "fluctuate", "peak"],
      model: "Overall, the chart shows different trends at the four schools. Student numbers at Briarwood increased steadily from about 75 in May to 125 in August. In contrast, the Windsor Language Centre declined gradually from 115 to 85. The Speakeasy School remained constant at 95 throughout the period, while Harefield College fluctuated, peaking at 120 in June." },
    { q: "How has your town or city changed in the last ten years?", part: "IELTS Speaking Part 1",
      targets: ["increase", "decline", "improve", "transform", "replace"],
      model: "My city has been transformed in the last ten years. The number of high-rise buildings has increased dramatically, and many old markets have been replaced with shopping malls. Public transport has improved a lot, but the amount of green space has declined, which is a shame." },
    { q: "How have people's shopping habits changed in recent years?", part: "IELTS Speaking Part 3",
      targets: ["rise", "decline", "dramatically", "replace", "switch"],
      model: "Online shopping has risen dramatically, especially among young people. Many people have switched from going to the shops to ordering on their phones, so the number of customers in traditional markets has declined. In some ways, apps have replaced shop assistants." },
    { q: "Describe a skill that you have improved recently. How did you improve it?", part: "IELTS Speaking Part 2 (rút gọn)",
      targets: ["improve", "gradually", "steadily", "adapt", "switch"],
      model: "Recently I have improved my English listening. At first I found it difficult, so I switched from films with subtitles to short podcasts. My listening improved gradually, and now my scores are rising steadily. I had to adapt my study plan, but it was worth it." }
  ],
  writing: {
    errors: [
      ["Sales increased sharp in March.", "sharp", "sharply", 5],
      ["The number of visitors raised from 200 to 500.", "raised", "rose", 1],
      ["There was a dramatically fall in prices.", "dramatically", "dramatic", 5],
      ["Unemployment peaked on 12% in 2009.", "on", "at", 4],
      ["Profits reached a peak at $5 million.", "at", "of", 4],
      ["Oil prices fluctuate between $60 and $80 last year.", "fluctuate", "fluctuated", 3],
      ["There has been an upward trends in car sales.", "trends", "trend", 6],
      ["The number of students went down slight in July.", "slight", "slightly", 5],
      ["The weather deteriorate rapidly yesterday afternoon.", "deteriorate", "deteriorated", 7],
      ["Companies must adapt with a changing market.", "with", "to", 8],
      ["The price remained constantly at $2 per kilo.", "constantly", "constant", 3],
      ["Petrol prices fallen slightly in May.", "fallen", "fell", 2]
    ],
    prompts: [
      { q: "The bar chart shows the number of students at four English schools between May and August. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 120 words.",
        fig: "schools", minWords: 120, min: 6,
        targets: ["increase", "rise", "decline", "fall", "remain", "fluctuate", "peak", "steadily", "gradually", "overall"],
        model: "The bar chart compares the number of students at four English schools from May to August. Overall, the schools showed very different trends: Briarwood grew, Windsor declined, Speakeasy remained stable and Harefield fluctuated.\n\nThe Briarwood School of English had the fewest students in May, at about 75. However, its numbers rose steadily every month and reached 125 in August, the highest figure on the chart. By contrast, the Windsor Language Centre started with around 115 students, but this figure declined gradually to about 85 by the end of the period.\n\nThe Speakeasy School of Languages remained constant at 95 students throughout the four months. Harefield College, meanwhile, fluctuated. Its numbers increased from 105 in May and peaked at 120 in June, then fell sharply to 85 in July before recovering to 105 in August." },
      { q: "The table shows petrol prices in the UK from January to October. Summarise the information by selecting and reporting the main features. Write at least 120 words.",
        fig: "petrol", minWords: 120, min: 5,
        targets: ["increase", "rise", "fall", "slightly", "steadily", "dramatically", "upward trend", "peak", "overall"],
        model: "The table shows the price of petrol per litre over a ten-month period, from January to October. Overall, there was a clear upward trend, with prices rising from £1.10 to £1.60.\n\nBetween January and April, petrol prices increased steadily, from £1.10 to £1.18 per litre. In May, however, they fell slightly to £1.16. The most dramatic change happened in June, when the price rose sharply by almost 40 pence to £1.55.\n\nAfter this jump, prices dipped slightly to £1.52 in July and then went up again gradually. In September the figure was £1.58, and petrol reached a peak of £1.60 per litre in October, the highest price in the period." },
      { q: "Write the OVERVIEW (2–3 sentences) for the line graph: what are the main trends? Do not include small details or every number.",
        fig: "coffee", minWords: 30, min: 3,
        targets: ["overall", "upward trend", "downward trend", "fluctuate", "while", "peak", "rise", "fall"],
        model: "Overall, sales of the two drinks moved in opposite directions. Hot coffee was more popular in the cooler months, while iced coffee sales rose in the middle of the year and peaked in July, when hot coffee sales were at their lowest." }
    ]
  }
};

(window.LESSONS = window.LESSONS || {}).ch1 = window.LESSON = {
  id: "ch1", unit: 3, name: "Changes 1 & 2 (Writing Task 1)", kicker: "Unit 3 · Changes – Writing Task 1",
  leadVi: "Changes 1 &amp; 2 — từ vựng mô tả sự thay đổi cho <b>IELTS Writing Task 1</b>: <b>rise / fall / fluctuate / peak at</b>, <b>sharply / gradually</b>, <b>upward trend</b> và 20 động từ chỉ sự thay đổi.",
  leadEn: "Changes 1 &amp; 2 — vocabulary for describing change in <b>IELTS Writing Task 1</b>: <b>rise / fall / fluctuate / peak at</b>, <b>sharply / gradually</b>, <b>upward trend</b> and 20 verbs of change.",
  stack: ["rose sharply", "fell?", "peaked at ✓"],
  hideGroupInChip: true, synGroups: true,
  pairs: PAIRS_CH, notesEn: NOTES_CH, words: WORDS_CH, skills: SKILLS_CH, figs: FIGS_CH
};
