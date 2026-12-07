/* English 7 · Ms. Kim Anh — KHU VƯỜN TỰ TRANG TRÍ (v2)
   Vẽ hoàn toàn bằng canvas (tự vẽ, không dùng hình ảnh của game nào).
   - E7Garden2.CATALOG / ZONES
   - E7Garden2.create(canvas, opts) → { setLayout, getLayout, setPoints, setEdit, place(id), ... }
   Bố cục lưu dạng: { v:1, it:[[id,c,r,flip],...], cl:[chỉ số đống rác đã dọn], z:[vùng đã mở], sp: xu đã tiêu, bn: xu thưởng, q:[nhiệm vụ đã nhận] } */
(function () {
  const TW = 64, TH = 46, COLS = 30, ROWS = 22, S = 2; // S: độ phân giải sprite
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function rng(seed) { let s = (seed >>> 0) || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  const hash = (a, b) => ((a * 73856093) ^ (b * 19349663)) >>> 0;

  /* ---------------- VÙNG ĐẤT ---------------- */
  const ZONES = [
    { id: 0, name: "Sân trước nhà", lv: 0, cost: 0, rects: [[10, 8, 10, 7]] },
    { id: 1, name: "Vườn hoa phía đông", lv: 2, cost: 40, rects: [[20, 7, 7, 9]] },
    { id: 2, name: "Bờ ao phía tây", lv: 4, cost: 90, rects: [[3, 7, 7, 9]] },
    { id: 3, name: "Vườn cây ăn quả", lv: 6, cost: 160, rects: [[5, 15, 20, 4]] },
    { id: 4, name: "Vườn Nhật Bản", lv: 8, cost: 260, rects: [[3, 2, 8, 5]] },
    { id: 5, name: "Đồi hoa oải hương", lv: 10, cost: 380, rects: [[20, 2, 7, 5]] }
  ];
  const ZMAP = []; for (let c = 0; c < COLS; c++) { ZMAP[c] = []; for (let r = 0; r < ROWS; r++) ZMAP[c][r] = -1; }
  ZONES.forEach(z => z.rects.forEach(([c0, r0, w, h]) => { for (let c = c0; c < c0 + w; c++) for (let r = r0; r < r0 + h; r++) ZMAP[c][r] = z.id; }));
  // nhà ở giữa phía trên (cố định)
  const HOUSE = { c: 12, r: 3, w: 6, h: 5 };
  for (let c = HOUSE.c; c < HOUSE.c + HOUSE.w; c++) for (let r = HOUSE.r; r < HOUSE.r + HOUSE.h; r++) ZMAP[c][r] = -2;
  const zoneOf = (c, r) => (c < 0 || r < 0 || c >= COLS || r >= ROWS) ? -1 : ZMAP[c][r];
  const zoneCenter = z => { const [c0, r0, w, h] = z.rects[0]; return [(c0 + w / 2) * TW, (r0 + h / 2) * TH]; };

  /* đống rác ban đầu (cố định theo bản đồ) */
  const DEBRIS = [];
  (function () { const R = rng(777); ZONES.forEach(z => { const [c0, r0, w, h] = z.rects[0], n = Math.round(w * h / 5);
    const used = { "12,10": 1, "15,9": 1, "16,9": 1, "14,8": 1, "14,9": 1, "15,10": 1 }; for (let i = 0; i < n; i++) { const c = c0 + Math.floor(R() * w), r = r0 + Math.floor(R() * h), k = c + "," + r; if (used[k]) continue; used[k] = 1;
      const t = ["weed", "weed", "rock", "stump", "puddle", "dry"][Math.floor(R() * 6)]; DEBRIS.push({ i: DEBRIS.length, c, r, t, z: z.id, cost: { weed: 3, rock: 6, stump: 8, puddle: 4, dry: 4 }[t] }); } }); })();

  /* ---------------- BẢNG MÀU ---------------- */
  const PAL = {
    oak: ["#1F5A2A", "#2F7D32", "#4FA33D", "#8FD15A", "#D6F59A"],
    oak2: ["#1D4F2C", "#2C6E3A", "#3F9248", "#7CC25E", "#C8EE9C"],
    cypress: ["#123F25", "#1C5A33", "#2B7A42", "#55A65A", "#A9DB8A"],
    cherry: ["#B2456E", "#D96A95", "#F08DB2", "#FFB8D2", "#FFE6F0"],
    maple: ["#8E1F1A", "#B9382A", "#DE5B33", "#F28A45", "#FFD08A"],
    apple: ["#1F5A2A", "#2F7D32", "#4FA33D", "#86C95A", "#D3F29A"],
    hedge: ["#1E5128", "#2A6B33", "#3C8A3F", "#69B04F", "#B5E08A"],
    lav: ["#2E5A35", "#3F7444", "#5C9158", "#8DB97A", "#CFE6B8"]
  };
  /* ---------------- HÀM VẼ CƠ BẢN ---------------- */
  function ell(g, x, y, rx, ry, col) { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); }
  function shadow(g, rx, ry, a) { const gr = g.createRadialGradient(0, 0, 1, 0, 0, rx); gr.addColorStop(0, `rgba(20,45,15,${a || .35})`); gr.addColorStop(1, "rgba(20,45,15,0)"); g.save(); g.scale(1, ry / rx); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, 7); g.fill(); g.restore(); }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function lin(g, x0, y0, x1, y1, stops) { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; }
  /* tán lá rậm rạp: nhiều lớp chùm lá, sáng phía trên-trái */
  function foliage(g, cx, cy, rx, ry, P, R, dens) {
    dens = dens || 1;
    const back = g.createRadialGradient(cx - rx * .3, cy - ry * .4, 2, cx, cy, Math.max(rx, ry) * 1.1);
    back.addColorStop(0, P[2]); back.addColorStop(.7, P[1]); back.addColorStop(1, P[0]);
    ell(g, cx, cy, rx, ry, back);
    const N = Math.round(26 * dens);
    for (let i = 0; i < N; i++) { // chùm lá
      const a = R() * Math.PI * 2, d = Math.sqrt(R()) * .85, x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d, r = (rx + ry) / 2 * (.22 + R() * .18);
      const lightK = clamp(.5 - ((x - cx) / rx) * .35 - ((y - cy) / ry) * .55, 0, 1);
      const gr = g.createRadialGradient(x - r * .35, y - r * .45, r * .1, x, y, r);
      gr.addColorStop(0, lightK > .55 ? P[3] : P[2]); gr.addColorStop(.75, lightK > .4 ? P[2] : P[1]); gr.addColorStop(1, P[0] + "00");
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
    const L = Math.round(160 * dens * (rx * ry) / 2500 + 40);
    for (let i = 0; i < L; i++) { // lá nhỏ
      const a = R() * Math.PI * 2, d = Math.sqrt(R()), x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d;
      const lk = clamp(.5 - ((x - cx) / rx) * .4 - ((y - cy) / ry) * .6 + (R() - .5) * .3, 0, 1);
      g.fillStyle = lk > .78 ? P[4] : lk > .55 ? P[3] : lk > .3 ? P[2] : P[1];
      g.globalAlpha = .55 + R() * .45; g.beginPath(); g.ellipse(x, y, 2.2 + R() * 2.2, 1.1 + R() * 1.1, R() * 3, 0, 7); g.fill();
    }
    g.globalAlpha = 1;
  }
  function trunk(g, x0, y0, x1, y1, w0, w1, col) {
    col = col || ["#5B3B24", "#8A5A36", "#B07A4C"];
    const nx = -(y1 - y0), ny = x1 - x0, L = Math.hypot(nx, ny) || 1, ux = nx / L, uy = ny / L;
    g.fillStyle = lin(g, x0 - w0, y0, x0 + w0, y0, [[0, col[0]], [.45, col[1]], [1, col[2]]]);
    g.beginPath(); g.moveTo(x0 - ux * w0, y0 - uy * w0); g.quadraticCurveTo((x0 + x1) / 2 - ux * w0 * .8, (y0 + y1) / 2, x1 - ux * w1, y1 - uy * w1);
    g.lineTo(x1 + ux * w1, y1 + uy * w1); g.quadraticCurveTo((x0 + x1) / 2 + ux * w0 * .8, (y0 + y1) / 2, x0 + ux * w0, y0 + uy * w0); g.closePath(); g.fill();
    g.strokeStyle = "rgba(60,35,20,.35)"; g.lineWidth = 1; for (let i = 0; i < 4; i++) { const t = .2 + i * .18; g.beginPath(); g.moveTo(x0 + (x1 - x0) * t - 2, y0 + (y1 - y0) * t); g.lineTo(x0 + (x1 - x0) * (t + .12) - 1, y0 + (y1 - y0) * (t + .12)); g.stroke(); }
  }
  function flower(g, x, y, r, col, mid, petals) {
    petals = petals || 5; g.fillStyle = col;
    for (let i = 0; i < petals; i++) { const a = i / petals * Math.PI * 2; g.beginPath(); g.ellipse(x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .55, r * .55, r * .38, a, 0, 7); g.fill(); }
    g.fillStyle = mid || "#FFD23F"; g.beginPath(); g.arc(x, y, r * .32, 0, 7); g.fill();
  }
  function stoneBlock(g, x, y, w, h, light) {
    g.fillStyle = lin(g, x, y, x, y + h, [[0, light || "#D9D4C7"], [1, "#9C9585"]]); rr(g, x, y, w, h, Math.min(5, h / 3)); g.fill();
    g.strokeStyle = "rgba(70,60,50,.35)"; g.lineWidth = 1; g.stroke();
  }
  function wood(g, x, y, w, h, dark) { g.fillStyle = lin(g, x, y, x, y + h, [[0, dark ? "#8A5130" : "#C98A56"], [1, dark ? "#5E3520" : "#9A6038"]]); g.fillRect(x, y, w, h); }

  /* ---------------- DANH MỤC VẬT PHẨM ---------------- */
  // box: [trái, trên, phải, dưới] so với điểm neo (giữa đáy ô)
  const CAT = [];
  function add(o) { o.fw = o.fw || 1; o.fh = o.fh || 1; CAT.push(o); return o; }
  /* --- CÂY --- */
  add({ id: "oak", cat: "tree", name: "Cây sồi tròn", price: 40, lv: 0, box: [-62, -168, 62, 14], sway: .9, draw(g, R) {
    shadow(g, 52, 14); trunk(g, 0, 4, 0, -70, 10, 6); trunk(g, 0, -50, -24, -84, 5, 3); trunk(g, 2, -58, 24, -92, 5, 3);
    foliage(g, -26, -98, 34, 30, PAL.oak, R); foliage(g, 26, -104, 34, 30, PAL.oak, R); foliage(g, 0, -128, 44, 36, PAL.oak, R, 1.2); } });
  add({ id: "cypress", cat: "tree", name: "Cây tùng tháp", price: 35, lv: 0, box: [-30, -190, 30, 10], sway: .5, draw(g, R) {
    shadow(g, 26, 9); trunk(g, 0, 4, 0, -16, 5, 4);
    for (let i = 0; i < 7; i++) { const y = -24 - i * 22, w = 26 - i * 3.2; foliage(g, 0, y, w, 20, PAL.cypress, R, .55); } foliage(g, 0, -172, 8, 14, PAL.cypress, R, .3); } });
  add({ id: "cherry", cat: "tree", name: "Cây hoa anh đào", price: 90, lv: 3, box: [-74, -170, 74, 14], sway: 1, draw(g, R) {
    shadow(g, 58, 15); trunk(g, 0, 4, -6, -62, 9, 5, ["#3E2A24", "#5D3F33", "#7A584A"]); trunk(g, -4, -48, -36, -80, 5, 3, ["#3E2A24", "#5D3F33", "#7A584A"]); trunk(g, -4, -54, 30, -90, 5, 3, ["#3E2A24", "#5D3F33", "#7A584A"]);
    foliage(g, -36, -100, 36, 28, PAL.cherry, R); foliage(g, 34, -106, 36, 28, PAL.cherry, R); foliage(g, -2, -128, 48, 34, PAL.cherry, R, 1.2);
    for (let i = 0; i < 40; i++) { const x = (R() - .5) * 120, y = -150 + R() * 80; flower(g, x, y, 2.6, R() < .5 ? "#FFF0F6" : "#FFC9DD", "#E05A8A"); }
    for (let i = 0; i < 10; i++) ell(g, (R() - .5) * 90, 6 + (R() - .5) * 14, 2.5, 1.4, "#F7A9C6"); } });
  add({ id: "maple", cat: "tree", name: "Cây phong đỏ", price: 80, lv: 5, box: [-64, -160, 64, 14], sway: .9, draw(g, R) {
    shadow(g, 50, 14); trunk(g, 0, 4, 2, -66, 8, 5); trunk(g, 0, -50, -22, -80, 4, 3); trunk(g, 2, -56, 24, -86, 4, 3);
    foliage(g, -24, -96, 32, 28, PAL.maple, R); foliage(g, 24, -100, 32, 28, PAL.maple, R); foliage(g, 0, -122, 42, 34, PAL.maple, R, 1.2); } });
  add({ id: "apple", cat: "tree", name: "Cây táo", price: 70, lv: 6, box: [-60, -150, 60, 14], sway: .8, draw(g, R) {
    shadow(g, 48, 13); trunk(g, 0, 4, 0, -56, 8, 5); trunk(g, 0, -42, -22, -70, 4, 3); trunk(g, 0, -46, 22, -74, 4, 3);
    foliage(g, -22, -88, 30, 26, PAL.apple, R); foliage(g, 22, -90, 30, 26, PAL.apple, R); foliage(g, 0, -112, 40, 30, PAL.apple, R, 1.1);
    for (let i = 0; i < 16; i++) { const a = R() * 6.28, d = Math.sqrt(R()), x = Math.cos(a) * 44 * d, y = -100 + Math.sin(a) * 34 * d; const gr = g.createRadialGradient(x - 1.5, y - 1.5, .5, x, y, 4.5); gr.addColorStop(0, "#FF8A80"); gr.addColorStop(1, "#C62828"); g.fillStyle = gr; g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fill(); } } });
  add({ id: "bonsai", cat: "tree", name: "Cây tùng bonsai", price: 120, lv: 8, box: [-60, -120, 60, 12], sway: .4, draw(g, R) {
    shadow(g, 46, 12); g.lineCap = "round"; trunk(g, 0, 4, -10, -40, 9, 6, ["#4A3326", "#6E4D38", "#8F6B52"]); trunk(g, -10, -40, 18, -70, 6, 4, ["#4A3326", "#6E4D38", "#8F6B52"]); trunk(g, -8, -36, -40, -56, 4, 3, ["#4A3326", "#6E4D38", "#8F6B52"]);
    [[-44, -62, 26, 10], [22, -78, 32, 12], [-6, -96, 26, 10], [30, -50, 18, 8]].forEach(([x, y, a, b]) => foliage(g, x, y, a, b, PAL.cypress, R, .6)); } });
  /* --- BỤI & HÀNG RÀO XANH --- */
  add({ id: "hedge", cat: "bush", name: "Hàng rào cây xanh", price: 12, lv: 0, box: [-36, -52, 36, 10], draw(g, R) {
    shadow(g, 34, 8, .3); g.fillStyle = lin(g, 0, -46, 0, 4, [[0, "#5FA448"], [1, "#24592C"]]); rr(g, -32, -44, 64, 48, 12); g.fill(); foliage(g, 0, -26, 32, 22, PAL.hedge, R, .8); } });
  add({ id: "topiary", cat: "bush", name: "Bụi cây tròn", price: 18, lv: 1, box: [-30, -70, 30, 10], draw(g, R) {
    shadow(g, 24, 7); stoneBlock(g, -16, -14, 32, 18, "#E8D9C4"); trunk(g, 0, -12, 0, -26, 3, 2); foliage(g, 0, -44, 24, 22, PAL.hedge, R, .9); } });
  add({ id: "spiral", cat: "bush", name: "Cây xoắn ốc", price: 45, lv: 4, box: [-30, -130, 30, 10], draw(g, R) {
    shadow(g, 24, 7); stoneBlock(g, -16, -14, 32, 18, "#E8D9C4");
    for (let i = 0; i < 5; i++) foliage(g, (i % 2 ? 5 : -5), -28 - i * 19, 20 - i * 2.6, 11, PAL.hedge, R, .5); } });
  add({ id: "rose", cat: "flower", name: "Bụi hoa hồng", price: 15, lv: 0, box: [-34, -56, 34, 10], draw(g, R) {
    shadow(g, 30, 8); foliage(g, 0, -24, 30, 22, PAL.hedge, R, .8); for (let i = 0; i < 16; i++) { const x = (R() - .5) * 50, y = -36 + R() * 26; flower(g, x, y, 4.5, R() < .5 ? "#E53950" : "#FF6B81", "#A01530", 6); } } });
  add({ id: "hydrangea", cat: "flower", name: "Bụi cẩm tú cầu", price: 22, lv: 1, box: [-36, -60, 36, 10], draw(g, R) {
    shadow(g, 32, 8); foliage(g, 0, -26, 32, 24, PAL.hedge, R, .8);
    const cols = [["#8FB6FF", "#C7DAFF"], ["#E9A6E8", "#F8D2F5"], ["#B6A2FF", "#E0D6FF"]][Math.floor(R() * 3)];
    for (let k = 0; k < 6; k++) { const x = (R() - .5) * 46, y = -40 + R() * 22; for (let i = 0; i < 14; i++) flower(g, x + (R() - .5) * 14, y + (R() - .5) * 10, 2.4, R() < .5 ? cols[0] : cols[1], "#fff", 4); } } });
  add({ id: "tulips", cat: "flower", name: "Luống tulip", price: 14, lv: 0, box: [-32, -46, 32, 10], draw(g, R) {
    g.fillStyle = "#6B4A33"; rr(g, -30, -12, 60, 18, 8); g.fill(); g.fillStyle = "#7E5940"; rr(g, -28, -12, 56, 12, 6); g.fill();
    const cs = [["#FF4D6D", "#C9184A"], ["#FFD23F", "#E0A800"], ["#FF8FAB", "#E0567A"], ["#9B5DE5", "#6A2CB8"]][Math.floor(R() * 4)];
    for (let i = 0; i < 9; i++) { const x = -24 + i * 6 + (R() - .5) * 3, h = 18 + R() * 12; g.strokeStyle = "#3C8A3F"; g.lineWidth = 2; g.beginPath(); g.moveTo(x, -6); g.lineTo(x, -6 - h); g.stroke();
      ell(g, x + 3, -10 - h * .4, 4, 1.6, "#4FA33D"); g.fillStyle = lin(g, x - 4, -12 - h, x + 4, -6 - h, [[0, cs[0]], [1, cs[1]]]); g.beginPath(); g.moveTo(x - 4, -6 - h); g.quadraticCurveTo(x - 5, -14 - h, x - 2, -15 - h); g.lineTo(x, -11 - h); g.lineTo(x + 2, -15 - h); g.quadraticCurveTo(x + 5, -14 - h, x + 4, -6 - h); g.closePath(); g.fill(); } } });
  add({ id: "sunflower", cat: "flower", name: "Khóm hoa hướng dương", price: 20, lv: 2, box: [-30, -96, 30, 10], sway: .6, draw(g, R) {
    shadow(g, 24, 7); for (let i = 0; i < 3; i++) { const x = -14 + i * 14, h = 54 + R() * 26; g.strokeStyle = "#3C8A3F"; g.lineWidth = 3; g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x - 4, -h / 2, x, -h); g.stroke();
      ell(g, x - 7, -h * .45, 8, 3.5, "#4FA33D"); ell(g, x + 7, -h * .6, 8, 3.5, "#3C8A3F");
      for (let k = 0; k < 14; k++) { const a = k / 14 * 6.28; g.fillStyle = k % 2 ? "#FFC21A" : "#FFD84D"; g.beginPath(); g.ellipse(x + Math.cos(a) * 9, -h + Math.sin(a) * 9, 6, 2.6, a, 0, 7); g.fill(); }
      const gr = g.createRadialGradient(x - 2, -h - 2, 1, x, -h, 7); gr.addColorStop(0, "#8D5524"); gr.addColorStop(1, "#4A2B12"); g.fillStyle = gr; g.beginPath(); g.arc(x, -h, 7, 0, 7); g.fill(); } } });
  add({ id: "lavender", cat: "flower", name: "Khóm oải hương", price: 16, lv: 3, box: [-32, -54, 32, 10], sway: .5, draw(g, R) {
    shadow(g, 28, 7); foliage(g, 0, -10, 28, 10, PAL.lav, R, .5);
    for (let i = 0; i < 26; i++) { const x = (R() - .5) * 52, h = 22 + R() * 22, lean = (x / 30) * 8; g.strokeStyle = "#6E9B5E"; g.lineWidth = 1.3; g.beginPath(); g.moveTo(x * .5, -6); g.lineTo(x + lean, -h); g.stroke();
      for (let k = 0; k < 6; k++) ell(g, x + lean * (1 - k * .05), -h + k * 3.2, 2.2, 1.8, k < 2 ? "#B9A3F0" : R() < .5 ? "#8E6CD8" : "#7A57C9"); } } });
  add({ id: "daisy", cat: "flower", name: "Thảm hoa cúc", price: 10, lv: 0, box: [-32, -26, 32, 10], draw(g, R) {
    for (let i = 0; i < 26; i++) ell(g, (R() - .5) * 56, -6 + (R() - .5) * 16, 4, 2, R() < .5 ? "#4FA33D" : "#3C8A3F");
    for (let i = 0; i < 18; i++) flower(g, (R() - .5) * 54, -8 + (R() - .5) * 16, 3.6, "#FFFFFF", "#FFC21A", 8); } });
  /* --- TRANG TRÍ --- */
  add({ id: "bench", cat: "decor", name: "Ghế gỗ", price: 25, lv: 0, box: [-40, -50, 40, 10], draw(g) {
    shadow(g, 36, 8, .3); wood(g, -32, -40, 64, 6, true); wood(g, -32, -32, 64, 5, true); wood(g, -34, -18, 68, 7); g.fillStyle = "#A8693F"; g.fillRect(-34, -12, 68, 3);
    wood(g, -30, -12, 5, 14, true); wood(g, 25, -12, 5, 14, true); wood(g, -32, -42, 4, 26, true); wood(g, 28, -42, 4, 26, true); } });
  add({ id: "lantern", cat: "decor", name: "Đèn đá", price: 30, lv: 1, box: [-22, -82, 22, 8], draw(g) {
    shadow(g, 18, 6, .3); stoneBlock(g, -14, -10, 28, 10); stoneBlock(g, -5, -40, 10, 30); stoneBlock(g, -16, -46, 32, 8);
    g.fillStyle = "#B8B1A1"; g.fillRect(-11, -64, 22, 18); g.fillStyle = "#FFE08A"; g.fillRect(-6, -60, 12, 10); g.fillStyle = "rgba(255,230,140,.35)"; g.beginPath(); g.arc(0, -55, 14, 0, 7); g.fill();
    g.fillStyle = lin(g, 0, -80, 0, -62, [[0, "#CFC8B8"], [1, "#8F887A"]]); g.beginPath(); g.moveTo(-20, -62); g.quadraticCurveTo(0, -84, 20, -62); g.closePath(); g.fill(); ell(g, 0, -80, 4, 4, "#ADA696"); } });
  add({ id: "redlamp", cat: "decor", name: "Cột đèn lồng đỏ", price: 28, lv: 2, box: [-20, -110, 22, 8], sway: .3, draw(g) {
    shadow(g, 12, 5, .3); wood(g, -3, -100, 6, 100, true); wood(g, -3, -100, 22, 4, true); g.strokeStyle = "#3E2C23"; g.lineWidth = 1; g.beginPath(); g.moveTo(15, -96); g.lineTo(15, -88); g.stroke();
    const gr = g.createRadialGradient(13, -76, 2, 15, -72, 14); gr.addColorStop(0, "#FF7A59"); gr.addColorStop(1, "#C0241C"); g.fillStyle = gr; g.beginPath(); g.ellipse(15, -72, 10, 15, 0, 0, 7); g.fill();
    g.strokeStyle = "rgba(60,10,10,.5)"; for (let k = -2; k <= 2; k++) { g.beginPath(); g.ellipse(15, -72, Math.abs(k) * 3.5, 15, 0, 0, 7); g.stroke(); } g.fillStyle = "#2B1B14"; g.fillRect(9, -89, 12, 3); g.fillRect(9, -58, 12, 3); } });
  add({ id: "birdbath", cat: "decor", name: "Chậu tắm chim", price: 35, lv: 2, box: [-26, -56, 26, 8], draw(g) {
    shadow(g, 20, 6, .3); stoneBlock(g, -12, -8, 24, 10); stoneBlock(g, -5, -34, 10, 28); g.fillStyle = lin(g, 0, -44, 0, -32, [[0, "#E4DED0"], [1, "#A29B8C"]]); g.beginPath(); g.ellipse(0, -38, 24, 8, 0, 0, 7); g.fill();
    ell(g, 0, -40, 19, 5, "#7FC8E8"); ell(g, -5, -41, 7, 1.5, "#D8F3FF");
    g.fillStyle = "#5B7FA3"; g.beginPath(); g.ellipse(10, -48, 6, 4, -.3, 0, 7); g.fill(); g.beginPath(); g.arc(15, -52, 3.2, 0, 7); g.fill(); g.fillStyle = "#F2A541"; g.beginPath(); g.moveTo(17.5, -52); g.lineTo(21, -51); g.lineTo(17.5, -50); g.fill(); } });
  add({ id: "birdhouse", cat: "decor", name: "Nhà chim", price: 22, lv: 1, box: [-20, -96, 20, 8], draw(g) {
    shadow(g, 10, 4, .3); wood(g, -2, -64, 5, 64, true); g.fillStyle = "#F1D7A8"; g.fillRect(-14, -84, 28, 22); g.fillStyle = "#C0392B"; g.beginPath(); g.moveTo(-18, -82); g.lineTo(0, -96); g.lineTo(18, -82); g.closePath(); g.fill();
    ell(g, 0, -74, 4.5, 4.5, "#3E2C23"); g.fillStyle = "#8A5A36"; g.fillRect(-1, -67, 2, 5); } });
  add({ id: "well", cat: "decor", name: "Giếng đá", price: 60, lv: 4, box: [-34, -96, 34, 10], draw(g) {
    shadow(g, 32, 9, .3); for (let row = 0; row < 3; row++) for (let i = 0; i < 6; i++) stoneBlock(g, -30 + i * 10 + (row % 2) * 5 - 2, -12 - row * 9, 11, 9, row % 2 ? "#CFC6B3" : "#DDD5C3");
    ell(g, 0, -38, 26, 7, "#6A645A"); ell(g, 0, -38, 21, 5, "#2D4E63");
    wood(g, -28, -86, 5, 50, true); wood(g, 23, -86, 5, 50, true); g.fillStyle = "#A33B2B"; g.beginPath(); g.moveTo(-36, -80); g.lineTo(0, -100); g.lineTo(36, -80); g.lineTo(30, -76); g.lineTo(0, -92); g.lineTo(-30, -76); g.closePath(); g.fill();
    g.strokeStyle = "#5E3520"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -84); g.lineTo(0, -56); g.stroke(); g.fillStyle = "#8A5A36"; g.fillRect(-6, -58, 12, 9); } });
  add({ id: "fountain", cat: "decor", name: "Đài phun nước", price: 140, lv: 5, fw: 2, fh: 2, box: [-70, -130, 70, 16], fx: "fountain", draw(g) {
    shadow(g, 66, 18, .3); g.fillStyle = lin(g, 0, -40, 0, 8, [[0, "#EAE3D3"], [1, "#A39B8A"]]); g.beginPath(); g.ellipse(0, -10, 62, 22, 0, 0, 7); g.fill();
    ell(g, 0, -14, 54, 17, "#5FB4D9"); ell(g, -14, -17, 26, 5, "rgba(255,255,255,.35)");
    stoneBlock(g, -8, -64, 16, 52); g.fillStyle = lin(g, 0, -74, 0, -60, [[0, "#EAE3D3"], [1, "#A39B8A"]]); g.beginPath(); g.ellipse(0, -66, 28, 9, 0, 0, 7); g.fill(); ell(g, 0, -68, 22, 6, "#6EC1E4");
    stoneBlock(g, -4, -96, 8, 30); g.fillStyle = "#D9D2C2"; g.beginPath(); g.ellipse(0, -96, 12, 4, 0, 0, 7); g.fill(); } });
  add({ id: "gazebo", cat: "decor", name: "Vọng lâu", price: 220, lv: 7, fw: 2, fh: 2, box: [-82, -200, 82, 16], draw(g) {
    shadow(g, 74, 18, .3); g.fillStyle = lin(g, 0, -20, 0, 10, [[0, "#E9DCC4"], [1, "#B5A486"]]); g.beginPath(); g.ellipse(0, -4, 70, 20, 0, 0, 7); g.fill();
    g.fillStyle = "#F7F1E6"; [-56, -20, 20, 56].forEach(x => g.fillRect(x - 4, -112, 8, 104 - Math.abs(x) * .1));
    g.strokeStyle = "#FFFFFF"; g.lineWidth = 3; g.beginPath(); g.moveTo(-58, -40); g.lineTo(58, -40); g.stroke(); for (let x = -54; x <= 54; x += 9) { g.beginPath(); g.moveTo(x, -40); g.lineTo(x, -14); g.stroke(); }
    g.fillStyle = lin(g, 0, -190, 0, -110, [[0, "#6C8FB8"], [1, "#3F5F86"]]); g.beginPath(); g.moveTo(-82, -110); g.quadraticCurveTo(-40, -140, 0, -190); g.quadraticCurveTo(40, -140, 82, -110); g.quadraticCurveTo(0, -122, -82, -110); g.fill();
    g.strokeStyle = "rgba(255,255,255,.25)"; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(k * 20, -114); g.quadraticCurveTo(k * 8, -150, 0, -186); g.stroke(); }
    ell(g, 0, -194, 5, 7, "#F2C14E"); } });
  add({ id: "swing", cat: "decor", name: "Xích đu", price: 70, lv: 4, fw: 2, box: [-60, -110, 60, 10], draw(g) {
    shadow(g, 56, 10, .3); g.lineCap = "round"; g.strokeStyle = "#7A4B2C"; g.lineWidth = 6; g.beginPath(); g.moveTo(-54, 0); g.lineTo(-44, -104); g.lineTo(-34, 0); g.moveTo(54, 0); g.lineTo(44, -104); g.lineTo(34, 0); g.stroke();
    g.lineWidth = 7; g.beginPath(); g.moveTo(-48, -102); g.lineTo(48, -102); g.stroke(); g.strokeStyle = "#E8DCC4"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-18, -100); g.lineTo(-18, -36); g.moveTo(18, -100); g.lineTo(18, -36); g.stroke();
    wood(g, -24, -38, 48, 7); for (let i = 0; i < 8; i++) flower(g, -42 + (i % 2) * 4, -100 + i * 9, 3, "#FF8FAB", "#fff"); } });
  add({ id: "mat", cat: "decor", name: "Thảm picnic", price: 30, lv: 3, fw: 2, box: [-64, -30, 64, 10], ground: true, draw(g) {
    g.save(); g.transform(1, 0, -.25, 1, 0, 0); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { g.fillStyle = (i + j) % 2 ? "#E84A5F" : "#FFF4E8"; g.fillRect(-48 + i * 16, -28 + j * 10, 16, 10); } g.restore();
    g.fillStyle = "#C98A56"; rr(g, 8, -40, 26, 16, 4); g.fill(); g.strokeStyle = "#8A5A36"; g.lineWidth = 2; g.beginPath(); g.arc(21, -40, 9, Math.PI, 0); g.stroke(); ell(g, -20, -20, 7, 4, "#F4D35E"); ell(g, -6, -14, 5, 4, "#E63946"); } });
  add({ id: "fence", cat: "decor", name: "Hàng rào gỗ", price: 6, lv: 0, box: [-34, -46, 34, 6], draw(g) {
    shadow(g, 30, 4, .2); g.fillStyle = "#F7F1E6"; for (let i = 0; i < 4; i++) { const x = -30 + i * 18; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, -34); g.lineTo(x + 5, -40); g.lineTo(x + 10, -34); g.lineTo(x + 10, 0); g.fill(); }
    g.fillRect(-32, -28, 64, 5); g.fillRect(-32, -12, 64, 5); g.strokeStyle = "rgba(120,100,80,.4)"; g.lineWidth = 1; g.strokeRect(-32, -28, 64, 5); } });
  add({ id: "cart", cat: "decor", name: "Xe cút kít hoa", price: 40, lv: 3, box: [-44, -56, 44, 8], draw(g, R) {
    shadow(g, 38, 8, .3); g.strokeStyle = "#5E3520"; g.lineWidth = 4; g.beginPath(); g.moveTo(20, -20); g.lineTo(42, -6); g.stroke();
    g.fillStyle = lin(g, 0, -36, 0, -10, [[0, "#7FB3D5"], [1, "#3E6E8E"]]); g.beginPath(); g.moveTo(-36, -36); g.lineTo(24, -36); g.lineTo(16, -12); g.lineTo(-26, -12); g.closePath(); g.fill();
    ell(g, -30, -6, 9, 9, "#3E2C23"); ell(g, -30, -6, 4, 4, "#8A8A8A");
    for (let i = 0; i < 12; i++) flower(g, -30 + R() * 50, -40 - R() * 10, 4, ["#FF6B81", "#FFD23F", "#FFFFFF", "#B48CF0"][i % 4], "#E07A1F"); } });
  add({ id: "statue", cat: "decor", name: "Tượng mèo may mắn", price: 90, lv: 6, box: [-26, -84, 26, 8], draw(g) {
    shadow(g, 22, 6, .3); stoneBlock(g, -20, -14, 40, 16, "#E8D9C4");
    g.fillStyle = "#FFFDF7"; g.beginPath(); g.ellipse(0, -36, 16, 22, 0, 0, 7); g.fill(); g.beginPath(); g.arc(0, -62, 15, 0, 7); g.fill();
    g.beginPath(); g.moveTo(-13, -70); g.lineTo(-10, -82); g.lineTo(-3, -74); g.fill(); g.beginPath(); g.moveTo(13, -70); g.lineTo(10, -82); g.lineTo(3, -74); g.fill();
    g.fillStyle = "#F7A1B4"; g.beginPath(); g.moveTo(-11, -72); g.lineTo(-9, -79); g.lineTo(-5, -74); g.fill(); g.beginPath(); g.moveTo(11, -72); g.lineTo(9, -79); g.lineTo(5, -74); g.fill();
    g.strokeStyle = "#3E2C23"; g.lineWidth = 1.6; g.beginPath(); g.arc(-6, -63, 3, 0, Math.PI); g.moveTo(9, -63); g.arc(6, -63, 3, 0, Math.PI); g.stroke(); ell(g, 0, -57, 2, 1.4, "#E85A75");
    g.fillStyle = "#D7263D"; g.fillRect(-12, -50, 24, 4); ell(g, 0, -44, 4, 4, "#F2C14E");
    g.fillStyle = "#FFFDF7"; g.beginPath(); g.ellipse(14, -74, 5, 9, -.3, 0, 7); g.fill(); ell(g, -8, -28, 8, 9, "#F2C14E"); } });
  /* --- LỐI ĐI & NƯỚC (lớp mặt đất) --- */
  add({ id: "path", cat: "ground", name: "Đá lát lối đi", price: 3, lv: 0, layer: "ground" });
  add({ id: "deck", cat: "ground", name: "Sàn gỗ", price: 5, lv: 2, layer: "ground" });
  add({ id: "pond", cat: "ground", name: "Ao nước", price: 8, lv: 2, layer: "ground" });
  add({ id: "flowerbed", cat: "ground", name: "Thảm cỏ hoa dại", price: 4, lv: 0, layer: "ground" });
  add({ id: "bridge", cat: "decor", name: "Cầu gỗ nhỏ", price: 50, lv: 4, water: "only", box: [-44, -44, 44, 12], draw(g) {
    g.fillStyle = "#8A5130"; g.beginPath(); g.moveTo(-40, 0); g.quadraticCurveTo(0, -36, 40, 0); g.lineTo(40, 6); g.quadraticCurveTo(0, -28, -40, 6); g.fill();
    for (let i = 0; i < 9; i++) { const x = -36 + i * 9, y = -Math.sin((i + .5) / 9 * Math.PI) * 18; wood(g, x, y - 6, 8, 8); }
    g.strokeStyle = "#5E3520"; g.lineWidth = 3; g.beginPath(); g.moveTo(-38, -14); g.quadraticCurveTo(0, -50, 38, -14); g.stroke(); [-30, -10, 10, 30].forEach(x => { const y = -Math.sin((x + 40) / 80 * Math.PI) * 18; g.beginPath(); g.moveTo(x, y - 4); g.lineTo(x, y - 18); g.stroke(); }); } });
  add({ id: "lily", cat: "decor", name: "Hoa súng", price: 12, lv: 2, water: "only", box: [-30, -24, 30, 8], draw(g, R) {
    for (let i = 0; i < 3; i++) { const x = -16 + i * 16 + (R() - .5) * 6, y = -6 + (R() - .5) * 8; g.fillStyle = "#3C8A3F"; g.beginPath(); g.moveTo(x, y); g.arc(x, y, 9, .3, Math.PI * 2 - .1); g.closePath(); g.fill(); ell(g, x - 2, y - 2, 4, 2, "#69B04F"); }
    for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; g.fillStyle = k % 2 ? "#FF8FB3" : "#FFC1D6"; g.beginPath(); g.ellipse(0 + Math.cos(a) * 5, -12 + Math.sin(a) * 2.5, 6, 2.6, a, 0, 7); g.fill(); } ell(g, 0, -13, 3, 2, "#FFD23F"); } });
  /* --- CON VẬT --- */
  add({ id: "cat", cat: "animal", name: "Mèo cam", price: 45, lv: 2, box: [-26, -46, 26, 6], anim: "breathe", draw(g) {
    shadow(g, 20, 5, .3); g.fillStyle = "#F29A4A"; g.beginPath(); g.ellipse(0, -14, 18, 12, 0, 0, 7); g.fill(); g.strokeStyle = "#F29A4A"; g.lineWidth = 5; g.lineCap = "round"; g.beginPath(); g.moveTo(16, -10); g.quadraticCurveTo(30, -14, 22, -30); g.stroke();
    g.fillStyle = "#F29A4A"; g.beginPath(); g.arc(-12, -28, 11, 0, 7); g.fill(); g.beginPath(); g.moveTo(-21, -32); g.lineTo(-20, -44); g.lineTo(-13, -37); g.fill(); g.beginPath(); g.moveTo(-3, -32); g.lineTo(-5, -44); g.lineTo(-11, -37); g.fill();
    g.strokeStyle = "#D9772A"; g.lineWidth = 2; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-4 + i * 7, -24); g.lineTo(-1 + i * 7, -14); g.stroke(); }
    ell(g, -12, -24, 7, 4.5, "#FFE9D2"); g.strokeStyle = "#3E2C23"; g.lineWidth = 1.5; g.beginPath(); g.arc(-16, -29, 2.2, 0, Math.PI); g.moveTo(-6, -29); g.arc(-8, -29, 2.2, 0, Math.PI); g.stroke(); ell(g, -12, -25, 1.6, 1.1, "#E85A75"); } });
  add({ id: "duck", cat: "animal", name: "Vịt con", price: 30, lv: 3, water: "only", box: [-22, -36, 22, 6], anim: "bob", draw(g) {
    ell(g, 0, -2, 18, 5, "rgba(255,255,255,.35)"); g.fillStyle = "#FFFFFF"; g.beginPath(); g.ellipse(0, -10, 15, 9, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(12, -12); g.lineTo(20, -20); g.lineTo(14, -6); g.fill();
    g.beginPath(); g.arc(-10, -22, 7, 0, 7); g.fill(); g.fillStyle = "#F2A541"; g.beginPath(); g.moveTo(-16, -22); g.lineTo(-24, -20); g.lineTo(-16, -18); g.fill(); ell(g, -11, -24, 1.4, 1.4, "#2B1B14"); ell(g, 2, -12, 7, 4, "#E8E4DA"); } });
  add({ id: "rabbit", cat: "animal", name: "Thỏ trắng", price: 35, lv: 3, box: [-22, -50, 22, 6], anim: "hop", draw(g) {
    shadow(g, 16, 4, .3); g.fillStyle = "#FAF7F2"; g.beginPath(); g.ellipse(4, -12, 14, 11, 0, 0, 7); g.fill(); g.beginPath(); g.arc(-8, -22, 9, 0, 7); g.fill();
    g.beginPath(); g.ellipse(-12, -40, 3.5, 11, -.2, 0, 7); g.fill(); g.beginPath(); g.ellipse(-5, -40, 3.5, 11, .15, 0, 7); g.fill(); ell(g, -12, -40, 1.5, 7, "#F7B6C8"); ell(g, -5, -40, 1.5, 7, "#F7B6C8");
    ell(g, 17, -12, 4, 4, "#FFFFFF"); ell(g, -11, -23, 1.6, 1.6, "#2B1B14"); ell(g, -16, -20, 1.4, 1, "#E85A75"); } });
  add({ id: "hen", cat: "animal", name: "Gà mái", price: 28, lv: 6, box: [-22, -46, 22, 6], anim: "peck", draw(g) {
    shadow(g, 16, 4, .3); g.fillStyle = "#C97B3A"; g.beginPath(); g.ellipse(2, -16, 15, 12, 0, 0, 7); g.fill(); g.fillStyle = "#A8602B"; g.beginPath(); g.ellipse(6, -16, 9, 7, .3, 0, 7); g.fill();
    g.fillStyle = "#C97B3A"; g.beginPath(); g.arc(-10, -28, 7.5, 0, 7); g.fill(); g.fillStyle = "#E53950"; g.beginPath(); g.arc(-12, -36, 3, 0, 7); g.arc(-8, -36, 3, 0, 7); g.fill(); ell(g, -16, -25, 2, 3, "#E53950");
    g.fillStyle = "#F2A541"; g.beginPath(); g.moveTo(-17, -29); g.lineTo(-22, -27); g.lineTo(-17, -25); g.fill(); ell(g, -11, -30, 1.4, 1.4, "#2B1B14"); g.fillStyle = "#8A4A1E"; g.beginPath(); g.moveTo(15, -20); g.lineTo(26, -30); g.lineTo(18, -12); g.fill(); g.strokeStyle = "#F2A541"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -4); g.lineTo(0, 2); g.moveTo(6, -4); g.lineTo(6, 2); g.stroke(); } });
  /* --- CHỈ DÙNG KHI VẼ BẢN ĐỒ (không bán) --- */
  const SYS = {};
  SYS.weed = { box: [-30, -34, 30, 6], draw(g, R) { for (let i = 0; i < 22; i++) { const x = (R() - .5) * 44, h = 12 + R() * 20; g.strokeStyle = R() < .5 ? "#7A8B3A" : "#9AA548"; g.lineWidth = 2; g.beginPath(); g.moveTo(x * .5, 0); g.quadraticCurveTo(x, -h * .6, x + (R() - .5) * 12, -h); g.stroke(); } for (let i = 0; i < 4; i++) ell(g, (R() - .5) * 30, -18 - R() * 8, 2.4, 2.4, "#E8E2B0"); } };
  SYS.dry = { box: [-30, -34, 30, 6], draw(g, R) { foliage(g, 0, -14, 26, 16, ["#5E4A2A", "#7A6036", "#9A7B44", "#B89B5E", "#D8C08A"], R, .6); } };
  SYS.rock = { box: [-30, -34, 30, 6], draw(g) { shadow(g, 26, 6, .3); g.fillStyle = lin(g, -10, -30, 10, 0, [[0, "#C9C3B4"], [1, "#7D776A"]]); g.beginPath(); g.moveTo(-24, 0); g.lineTo(-20, -18); g.lineTo(-4, -28); g.lineTo(14, -22); g.lineTo(24, -4); g.lineTo(18, 2); g.closePath(); g.fill(); ell(g, -6, -20, 7, 3, "rgba(255,255,255,.25)"); ell(g, 12, -4, 10, 5, "#8BAF5A"); } };
  SYS.stump = { box: [-30, -34, 30, 6], draw(g) { shadow(g, 24, 6, .3); g.fillStyle = lin(g, -16, 0, 16, 0, [[0, "#5B3B24"], [1, "#9A6A44"]]); g.beginPath(); g.moveTo(-18, 0); g.lineTo(-14, -24); g.lineTo(14, -24); g.lineTo(18, 0); g.closePath(); g.fill(); ell(g, 0, -24, 14, 5, "#D9B98C"); g.strokeStyle = "#A9825A"; g.lineWidth = 1; g.beginPath(); g.ellipse(0, -24, 8, 3, 0, 0, 7); g.stroke(); ell(g, -20, -2, 7, 3, "#7A8B3A"); } };
  SYS.puddle = { box: [-32, -14, 32, 8], draw(g) { ell(g, 0, -2, 28, 9, "#6B5338"); ell(g, -2, -3, 22, 6, "#8A7356"); ell(g, -6, -4, 8, 2, "rgba(255,255,255,.25)"); } };
  SYS.tree_border = { box: [-66, -176, 66, 14], draw(g, R) { (R() < .5 ? CATBY.oak : CATBY.cypress).draw(g, R); } };
  const CATBY = {}; CAT.forEach(o => CATBY[o.id] = o);

  /* ---------------- SPRITE CACHE ---------------- */
  const SPR = {};
  function sprite(key, def, variant) {
    const k = key + ":" + (variant || 0); if (SPR[k]) return SPR[k];
    const [l, t, r, b] = def.box, w = Math.ceil((r - l) * S), h = Math.ceil((b - t) * S), cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    const g = cv.getContext("2d"); g.scale(S, S); g.translate(-l, -t); def.draw(g, rng(hash(key.length * 977 + key.charCodeAt(0), (variant || 0) + 3)));
    return (SPR[k] = { cv, l, t, w: w / S, h: h / S });
  }
  function icon(id) { const d = CATBY[id]; if (!d) return ""; if (d.layer === "ground") { const cv = document.createElement("canvas"); cv.width = 96; cv.height = 72; const g = cv.getContext("2d"); g.scale(1.4, 1.4); groundTile(g, id, 2, 4, rng(5), true); return cv.toDataURL(); }
    const sp = sprite(id, d, 0); return sp.cv.toDataURL(); }

  /* ---------------- MẶT ĐẤT ---------------- */
  function grassBase(g, W, H) {
    g.fillStyle = lin(g, 0, 0, 0, H, [[0, "#78B94B"], [1, "#5FA23E"]]); g.fillRect(0, 0, W, H);
    const R = rng(42);
    for (let i = 0; i < 70; i++) { const x = R() * W, y = R() * H, r = 40 + R() * 120, gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, R() < .5 ? "rgba(140,200,80,.35)" : "rgba(60,120,40,.25)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
    for (let i = 0; i < W * H / 55; i++) { const x = R() * W, y = R() * H, h = 3 + R() * 6; g.strokeStyle = ["#4E9134", "#6DB246", "#8ACB5A", "#A6DA72", "#3F7E2C"][Math.floor(R() * 5)]; g.globalAlpha = .45 + R() * .45; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - .5) * 3, y - h); g.stroke(); }
    g.globalAlpha = 1;
    for (let i = 0; i < W * H / 2600; i++) { const x = R() * W, y = R() * H; flower(g, x, y, 2 + R() * 1.4, ["#FFFFFF", "#FFE27A", "#F7B6D2", "#C9B6FF"][Math.floor(R() * 4)], "#F2C14E", 5); }
  }
  function groundTile(g, id, x, y, R, solo) {
    const w = TW, h = TH;
    if (id === "path") { for (let i = 0; i < 3; i++) { const sx = x + 10 + (i % 2) * 26 + R() * 6, sy = y + 8 + Math.floor(i / 1.5) * 13 + R() * 4, sw = 22 + R() * 10, sh = 13 + R() * 5;
        ell(g, sx + sw / 2 + 1, sy + sh / 2 + 2, sw / 2, sh / 2, "rgba(40,60,30,.35)"); g.fillStyle = lin(g, sx, sy, sx, sy + sh, [[0, "#E7E2D6"], [1, "#A9A292"]]); g.beginPath(); g.ellipse(sx + sw / 2, sy + sh / 2, sw / 2, sh / 2, (R() - .5) * .4, 0, 7); g.fill(); ell(g, sx + sw / 2 - 3, sy + sh / 2 - 3, sw / 4, sh / 5, "rgba(255,255,255,.3)"); } }
    else if (id === "deck") { for (let i = 0; i < 5; i++) { g.fillStyle = lin(g, x, y + i * h / 5, x, y + (i + 1) * h / 5, [[0, i % 2 ? "#C48A58" : "#D19A66"], [1, "#9E6A40"]]); g.fillRect(x + 1, y + i * h / 5 + .5, w - 2, h / 5 - 1); } g.fillStyle = "rgba(60,35,20,.4)"; for (let i = 0; i < 5; i++) { g.fillRect(x + 6, y + i * h / 5 + 3, 2, 2); g.fillRect(x + w - 8, y + i * h / 5 + 3, 2, 2); } }
    else if (id === "flowerbed") { for (let i = 0; i < 14; i++) flower(g, x + 6 + R() * (w - 12), y + 6 + R() * (h - 12), 3 + R() * 1.5, ["#FFFFFF", "#FFD23F", "#FF8FAB", "#B48CF0", "#FF6B6B"][Math.floor(R() * 5)], "#F2A541", 5); }
    else if (id === "pond" && solo) { ell(g, x + w / 2, y + h / 2, w / 2 - 2, h / 2 - 2, "#C9B48A"); ell(g, x + w / 2, y + h / 2, w / 2 - 7, h / 2 - 6, "#4FA6CF"); }
  }
  /* ao: vẽ hợp các ô thành mặt hồ có bờ cát và bờ đá */
  function drawPonds(g, tiles) {
    if (!tiles.length) return;
    const has = {}; tiles.forEach(([c, r]) => has[c + "," + r] = 1);
    const pass = (pad, fill) => { g.fillStyle = fill; tiles.forEach(([c, r]) => { const x = c * TW, y = r * TH; rr(g, x - pad, y - pad, TW + pad * 2, TH + pad * 2, Math.max(6, 18 + pad));
        g.fill(); if (has[(c + 1) + "," + r]) g.fillRect(x + TW / 2, y - pad, TW, TH + pad * 2); if (has[c + "," + (r + 1)]) g.fillRect(x - pad, y + TH / 2, TW + pad * 2, TH);
        if (has[(c + 1) + "," + r] && has[c + "," + (r + 1)] && has[(c + 1) + "," + (r + 1)]) g.fillRect(x + TW / 2, y + TH / 2, TW, TH); }); };
    pass(9, "#6E9C4A"); pass(6, "#D9C69A"); pass(2, "#B5A27A");
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; tiles.forEach(([c, r]) => { x0 = Math.min(x0, c * TW); y0 = Math.min(y0, r * TH); x1 = Math.max(x1, (c + 1) * TW); y1 = Math.max(y1, (r + 1) * TH); });
    const wg = g.createRadialGradient((x0 + x1) / 2, (y0 + y1) / 2, 4, (x0 + x1) / 2, (y0 + y1) / 2, Math.max(x1 - x0, y1 - y0) * .7); wg.addColorStop(0, "#7FD0EC"); wg.addColorStop(.6, "#4AA3CC"); wg.addColorStop(1, "#2F7FA8");
    pass(-2, wg);
    const R = rng(9);
    const set = {}; tiles.forEach(([c, r]) => set[c + "," + r] = 1);
    tiles.forEach(([c, r]) => { [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(([dc, dr]) => { if (set[(c + dc) + "," + (r + dr)]) return; for (let i = 0; i < 3; i++) { const x = c * TW + (dc ? (dc > 0 ? TW + 3 : -3) : 8 + R() * (TW - 16)), y = r * TH + (dr ? (dr > 0 ? TH + 2 : -3) : 6 + R() * (TH - 12)); const s = 4 + R() * 4; g.fillStyle = lin(g, x, y - s, x, y + s, [[0, "#DAD4C6"], [1, "#8F887A"]]); g.beginPath(); g.ellipse(x, y, s * 1.3, s * .9, 0, 0, 7); g.fill(); }
      if (R() < .5) for (let k = 0; k < 5; k++) { const x = c * TW + (dc ? (dc > 0 ? TW + 6 : -6) : R() * TW), y = r * TH + (dr ? (dr > 0 ? TH + 6 : -6) : R() * TH); g.strokeStyle = "#4E8A34"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - .5) * 4, y - 10 - R() * 8); g.stroke(); } }); });
  }

  /* ---------------- BỐ CỤC MẶC ĐỊNH ---------------- */
  function emptyLayout() { return { v: 1, it: [["daisy", 12, 10, 0], ["bench", 15, 9, 0], ["path", 14, 8, 0], ["path", 14, 9, 0], ["path", 15, 10, 0]], cl: [], z: [0], sp: 0, bn: 0, q: [] }; }
  /* cây viền rừng phía ngoài (cố định) */
  const BORDER = []; (function () { const R = rng(31);
    for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) { if (ZMAP[c][r] !== -1) continue; const edge = (c < 2 || c > COLS - 3 || r < 1 || r > ROWS - 3);
      const near = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const z = zoneOf(c + a, r + b); return z >= 0; });
      const p = R(); if (edge ? p < .85 : near ? p < .7 : p < .8) { const k = near && R() < .55 ? ["rose", "hydrangea", "hedge", "topiary", "lavender"][Math.floor(R() * 5)] : R() < .42 ? "cypress" : R() < .6 ? "oak" : R() < .5 ? "cherry" : "maple";
        BORDER.push({ c, r, v: Math.floor(R() * 4), k, dx: (R() - .5) * 24, dy: (R() - .5) * 10 }); } } })();

  /* ---------------- BỘ MÁY VẼ ---------------- */
  function create(cv, opts) {
    opts = opts || {}; const ctx = cv.getContext("2d");
    let L = emptyLayout(), points = 0, lvIdx = 0, edit = !!opts.edit, readonly = !!opts.readonly, placing = null, sel = null, moving = null, hover = null;
    let cam = { x: 15 * TW, y: 11 * TH, z: .8 }, W = 800, H = 500, DPR = 1, t0 = performance.now(), dirty = true, groundCv = null;
    const fx = []; const bugs = []; for (let i = 0; i < 9; i++) bugs.push({ x: (8 + Math.random() * 14) * TW, y: (7 + Math.random() * 9) * TH, a: Math.random() * 6, s: .6 + Math.random() * .6, col: ["#FFB703", "#FB8500", "#8ECAE6", "#FFFFFF", "#F28482"][i % 5] });
    const unlocked = z => L.z.indexOf(z) >= 0;
    const coins = () => Math.max(0, Math.round(points + (L.bn || 0) - (L.sp || 0)));
    function emit(type, data) { opts.on && opts.on(type, data); }
    function fit() { const r = cv.getBoundingClientRect(); DPR = Math.min(2, window.devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * DPR; cv.height = H * DPR; clampCam(); }
    function clampCam() { const zMin = Math.max(W / (COLS * TW), H / (ROWS * TH)); cam.z = clamp(cam.z, Math.max(.45, zMin), 2.2); const hw = W / 2 / cam.z, hh = H / 2 / cam.z; cam.x = clamp(cam.x, hw, COLS * TW - hw); cam.y = clamp(cam.y, hh, ROWS * TH - hh); }
    const toWorld = (sx, sy) => [(sx - W / 2) / cam.z + cam.x, (sy - H / 2) / cam.z + cam.y];
    const tileAt = (wx, wy) => [Math.floor(wx / TW), Math.floor(wy / TH)];

    /* ---- chiếm chỗ ---- */
    function occ() { const m = {}; L.it.forEach((it, i) => { const d = CATBY[it[0]]; if (!d) return; const k = d.layer === "ground" ? "g" : "o";
        for (let c = it[1]; c < it[1] + d.fw; c++) for (let r = it[2]; r < it[2] + d.fh; r++) { m[k + c + "," + r] = i; } });
      DEBRIS.forEach(d => { if (L.cl.indexOf(d.i) < 0) m["d" + d.c + "," + d.r] = d.i; }); return m; }
    function canPlace(id, c, r, ignore) {
      const d = CATBY[id], m = occ();
      for (let x = c; x < c + d.fw; x++) for (let y = r; y < r + d.fh; y++) {
        const z = zoneOf(x, y); if (z < 0 || !unlocked(z)) return "Chỗ này chưa mở hoặc không trồng được";
        if (m["d" + x + "," + y] != null) return "Cần dọn rác ở đây trước";
        const isPond = (() => { const gi = m["g" + x + "," + y]; return gi != null && L.it[gi][0] === "pond"; })();
        if (d.layer === "ground") { const gi = m["g" + x + "," + y]; if (gi != null && gi !== ignore) return "Ô này đã có " + CATBY[L.it[gi][0]].name.toLowerCase(); if (id === "pond") { const oi = m["o" + x + "," + y]; if (oi != null && oi !== ignore) return "Ô này đã có đồ vật"; } }
        else { const oi = m["o" + x + "," + y]; if (oi != null && oi !== ignore) return "Ô này đã có đồ vật";
          if (d.water === "only" && !isPond) return "Phải đặt trên ao nước"; if (!d.water && isPond) return "Không đặt được trên mặt nước"; }
      } return "";
    }
    /* ---- vẽ mặt đất (cache) ---- */
    function buildGround() {
      const gw = COLS * TW, gh = ROWS * TH; if (!groundCv) { groundCv = { base: document.createElement("canvas"), deco: document.createElement("canvas") }; groundCv.base.width = groundCv.deco.width = gw; groundCv.base.height = groundCv.deco.height = gh; grassBase(groundCv.base.getContext("2d"), gw, gh); }
      const g = groundCv.deco.getContext("2d"); g.clearRect(0, 0, gw, gh);
      // vùng chưa mở & ngoài rìa: đất tối hơn
      for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) { const z = ZMAP[c][r]; if (z === -1) { g.fillStyle = "rgba(25,70,25,.22)"; g.fillRect(c * TW, r * TH, TW, TH); } }
      // lối vào nhà
      g.fillStyle = "rgba(0,0,0,0)"; const R = rng(3);
      const ponds = L.it.filter(it => it[0] === "pond").map(it => [it[1], it[2]]); drawPonds(g, ponds);
      L.it.forEach(it => { const d = CATBY[it[0]]; if (d && d.layer === "ground" && it[0] !== "pond") groundTile(g, it[0], it[1] * TW, it[2] * TH, rng(hash(it[1], it[2])), false); });
      // viền vùng đã mở: hàng đá nhỏ mờ
      g.strokeStyle = "rgba(255,255,255,.12)"; g.lineWidth = 2; g.setLineDash([6, 8]); ZONES.forEach(z => { if (!unlocked(z.id)) return; z.rects.forEach(([c0, r0, w, h]) => g.strokeRect(c0 * TW + 2, r0 * TH + 2, w * TW - 4, h * TH - 4)); }); g.setLineDash([]);
      void R; dirty = false;
    }
    /* ---- nhà ---- */
    let houseCv = null;
    function drawHouse() {
      if (houseCv) return houseCv; const w = HOUSE.w * TW, h = 330, cvh = document.createElement("canvas"); cvh.width = w * S; cvh.height = h * S; const g = cvh.getContext("2d"); g.scale(S, S); const R = rng(88);
      const baseY = h - 20, x0 = 20, x1 = w - 20;
      shadow((g.save(), g.translate(w / 2, baseY), g), w / 2, 22, .3); g.restore();
      // tường
      g.fillStyle = lin(g, 0, baseY - 170, 0, baseY, [[0, "#FFF4D6"], [1, "#F2D9A6"]]); g.fillRect(x0 + 10, baseY - 170, x1 - x0 - 20, 170);
      g.fillStyle = "rgba(160,120,70,.15)"; for (let y = baseY - 165; y < baseY; y += 14) g.fillRect(x0 + 10, y, x1 - x0 - 20, 1);
      // tháp giữa
      const cx = w / 2; g.fillStyle = lin(g, 0, baseY - 250, 0, baseY, [[0, "#FFF8E6"], [1, "#F0D29A"]]); g.fillRect(cx - 52, baseY - 235, 104, 235);
      g.fillStyle = lin(g, 0, baseY - 300, 0, baseY - 230, [[0, "#7FA3C8"], [1, "#4E6F95"]]); g.beginPath(); g.moveTo(cx - 64, baseY - 232); g.lineTo(cx, baseY - 300); g.lineTo(cx + 64, baseY - 232); g.closePath(); g.fill();
      // mái hai bên
      g.fillStyle = lin(g, 0, baseY - 230, 0, baseY - 165, [[0, "#8FB0D2"], [1, "#58799E"]]); g.beginPath(); g.moveTo(x0, baseY - 165); g.lineTo(x0 + 40, baseY - 222); g.lineTo(cx - 52, baseY - 222); g.lineTo(cx - 52, baseY - 165); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(x1, baseY - 165); g.lineTo(x1 - 40, baseY - 222); g.lineTo(cx + 52, baseY - 222); g.lineTo(cx + 52, baseY - 165); g.closePath(); g.fill();
      g.strokeStyle = "rgba(255,255,255,.22)"; g.lineWidth = 1; for (let y = baseY - 218; y < baseY - 166; y += 7) { g.beginPath(); g.moveTo(x0 + 6, y); g.lineTo(x1 - 6, y); g.stroke(); }
      // ống khói
      g.fillStyle = "#B5654A"; g.fillRect(x0 + 50, baseY - 250, 22, 40); g.fillStyle = "#8E4A35"; g.fillRect(x0 + 46, baseY - 254, 30, 8);
      // cửa sổ
      const win = (x, y, ww, hh, arch) => { g.fillStyle = "#FFFFFF"; rr(g, x - 4, y - 4, ww + 8, hh + 8, arch ? ww / 2 + 4 : 4); g.fill(); g.fillStyle = lin(g, x, y, x, y + hh, [[0, "#9FD3F0"], [1, "#4D8DB8"]]); rr(g, x, y, ww, hh, arch ? ww / 2 : 2); g.fill(); g.strokeStyle = "#FFFFFF"; g.lineWidth = 3; g.beginPath(); g.moveTo(x + ww / 2, y + 2); g.lineTo(x + ww / 2, y + hh); g.moveTo(x, y + hh * .5); g.lineTo(x + ww, y + hh * .5); g.stroke(); g.fillStyle = "rgba(255,255,255,.4)"; g.fillRect(x + 3, y + 3, ww / 2 - 5, hh * .3); };
      [[x0 + 34, baseY - 140], [x0 + 92, baseY - 140], [x1 - 70, baseY - 140], [x1 - 128, baseY - 140]].forEach(([x, y]) => { win(x, y, 30, 44); g.fillStyle = "#8A5A36"; g.fillRect(x - 6, y + 48, 42, 8); for (let i = 0; i < 6; i++) flower(g, x - 2 + i * 7, y + 48, 4, ["#FF6B81", "#FFD23F", "#FF8FAB"][i % 3], "#fff"); });
      win(cx - 20, baseY - 210, 40, 52, true);
      // cửa
      g.fillStyle = "#FFFFFF"; rr(g, cx - 34, baseY - 96, 68, 98, 32); g.fill(); g.fillStyle = lin(g, 0, baseY - 92, 0, baseY, [[0, "#3F7A5A"], [1, "#245640"]]); rr(g, cx - 28, baseY - 90, 56, 92, 28); g.fill();
      g.strokeStyle = "rgba(255,255,255,.25)"; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, baseY - 88); g.lineTo(cx, baseY); g.stroke(); ell(g, cx + 10, baseY - 40, 3, 3, "#F2C14E");
      // bậc thềm & cột
      g.fillStyle = "#E6DCC8"; g.fillRect(cx - 50, baseY - 6, 100, 10); g.fillStyle = "#D2C6AE"; g.fillRect(cx - 58, baseY + 2, 116, 10);
      g.fillStyle = "#FFFFFF"; g.fillRect(cx - 46, baseY - 110, 8, 104); g.fillRect(cx + 38, baseY - 110, 8, 104); g.fillStyle = "#EDE3CF"; g.fillRect(cx - 52, baseY - 116, 104, 10);
      // bụi hoa trước nhà
      [x0 + 30, x0 + 90, x1 - 90, x1 - 30].forEach((x, i) => { foliage(g, x, baseY - 16, 28, 18, PAL.hedge, R, .7); for (let k = 0; k < 9; k++) flower(g, x + (R() - .5) * 40, baseY - 22 + (R() - .5) * 14, 3.5, i % 2 ? "#FFD23F" : "#FF8FAB", "#fff"); });
      houseCv = { cv: cvh, w, h }; return houseCv;
    }

    /* ---- danh sách vật cần vẽ, sắp theo chiều sâu ---- */
    function drawList() {
      const list = [];
      BORDER.forEach(b => list.push({ y: (b.r + 1) * TH + b.dy, x: (b.c + .5) * TW + b.dx, sp: sprite(b.k, CATBY[b.k], b.v), sway: CATBY[b.k].sway || .3, ph: b.c * 1.3 + b.r, border: 1, flip: b.v % 2 }));
      const hc = drawHouse(); list.push({ y: (HOUSE.r + HOUSE.h) * TH, house: hc, x: (HOUSE.c + HOUSE.w / 2) * TW });
      DEBRIS.forEach(d => { if (L.cl.indexOf(d.i) >= 0) return; list.push({ y: (d.r + 1) * TH - 6, x: (d.c + .5) * TW, sp: sprite("deb_" + d.t, SYS[d.t], d.i % 3), debris: d }); });
      L.it.forEach((it, i) => { const d = CATBY[it[0]]; if (!d || d.layer === "ground") return; if (moving && moving.i === i) return;
        list.push({ y: (it[2] + d.fh) * TH - 6 - (d.ground ? 40 : 0), x: (it[1] + d.fw / 2) * TW, sp: sprite(d.id, d, hash(it[1], it[2]) % 3), sway: d.sway || 0, ph: it[1] * 1.7 + it[2], flip: it[3], item: i, d }); });
      return list.sort((a, b) => a.y - b.y || a.x - b.x);
    }

    /* ---- khung hình ---- */
    function frame(now) {
      if (!cv.isConnected) return; requestAnimationFrame(frame);
      const t = (now - t0) / 1000; if (dirty) buildGround();
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.fillStyle = "#2F5E2A"; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(cam.z, cam.z); ctx.translate(-cam.x, -cam.y);
      ctx.drawImage(groundCv.base, 0, 0); ctx.drawImage(groundCv.deco, 0, 0);
      // mặt nước lấp lánh
      L.it.forEach(it => { if (it[0] !== "pond") return; const x = it[1] * TW, y = it[2] * TH; ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = 1.3; for (let k = 0; k < 2; k++) { const ph = t * 1.2 + it[1] * 2 + it[2] * 3 + k * 3, xx = x + 14 + ((ph * 9) % 40), yy = y + 12 + k * 18; ctx.globalAlpha = .3 + .3 * Math.sin(ph * 2); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.quadraticCurveTo(xx + 6, yy - 2, xx + 12, yy); ctx.stroke(); } ctx.globalAlpha = 1; });
      // ô lưới khi sửa
      if (edit && (placing || moving)) { ZONES.forEach(z => { if (!unlocked(z.id)) return; ctx.strokeStyle = "rgba(255,255,255,.16)"; ctx.lineWidth = 1; z.rects.forEach(([c0, r0, w, h]) => { for (let c = c0; c <= c0 + w; c++) { ctx.beginPath(); ctx.moveTo(c * TW, r0 * TH); ctx.lineTo(c * TW, (r0 + h) * TH); ctx.stroke(); } for (let r = r0; r <= r0 + h; r++) { ctx.beginPath(); ctx.moveTo(c0 * TW, r * TH); ctx.lineTo((c0 + w) * TW, r * TH); ctx.stroke(); } }); }); }
      // ô đang chọn đặt
      const ghostId = placing || (moving && L.it[moving.i][0]);
      if (edit && ghostId && hover) { const d = CATBY[ghostId], ok = !canPlace(ghostId, hover[0], hover[1], moving ? moving.i : -1); ctx.fillStyle = ok ? "rgba(120,255,150,.28)" : "rgba(255,90,90,.3)"; ctx.fillRect(hover[0] * TW, hover[1] * TH, d.fw * TW, d.fh * TH); ctx.strokeStyle = ok ? "#B9FFC9" : "#FF8A8A"; ctx.lineWidth = 2; ctx.strokeRect(hover[0] * TW + 1, hover[1] * TH + 1, d.fw * TW - 2, d.fh * TH - 2); }
      // vật thể
      const list = drawList();
      if (edit && ghostId && hover && CATBY[ghostId].layer !== "ground") { const d = CATBY[ghostId]; list.push({ y: (hover[1] + d.fh) * TH - 6, x: (hover[0] + d.fw / 2) * TW, sp: sprite(d.id, d, 0), ghost: 1, flip: moving ? L.it[moving.i][3] : 0 }); list.sort((a, b) => a.y - b.y); }
      list.forEach(o => {
        if (o.house) { ctx.drawImage(o.house.cv, o.x - o.house.w / 2, o.y - o.house.h + 20, o.house.w, o.house.h); return; }
        const sp = o.sp; ctx.save(); ctx.translate(o.x, o.y);
        if (o.ghost) ctx.globalAlpha = .65;
        if (o.flip) ctx.scale(-1, 1);
        const d = o.d; let dy = 0;
        if (d && d.anim === "bob") dy = Math.sin(t * 2 + o.x) * 1.5; if (d && d.anim === "hop") dy = -Math.max(0, Math.sin(t * 3 + o.x)) * 6 * (Math.sin(t * .7 + o.x) > .3 ? 1 : 0); if (d && d.anim === "breathe") ctx.scale(1, 1 + Math.sin(t * 2.4 + o.x) * .015);
        if (d && d.anim === "peck") { const a = Math.sin(t * 2 + o.x) > .7 ? .25 : 0; ctx.rotate(-a * .4); }
        if (o.sway) { const s = Math.sin(t * 1.3 + o.ph) * .018 * o.sway + Math.sin(t * 2.9 + o.ph) * .006 * o.sway; ctx.transform(1, 0, s, 1, 0, 0); }
        if (sel != null && o.item === sel) { ctx.shadowColor = "#FFF6A8"; ctx.shadowBlur = 18; }
        ctx.drawImage(sp.cv, sp.l, sp.t + dy, sp.w, sp.h);
        ctx.restore();
        if (d && d.fx === "fountain") fountainFx(o.x, o.y, t);
        if (o.debris && edit && unlocked(o.debris.z)) { ctx.font = "700 13px Quicksand, sans-serif"; ctx.textAlign = "center"; const lbl = "🪙" + o.debris.cost; const w = ctx.measureText(lbl).width + 10; ctx.fillStyle = "rgba(0,0,0,.45)"; rr(ctx, o.x - w / 2, o.y - 46, w, 18, 9); ctx.fill(); ctx.fillStyle = "#FFF"; ctx.fillText(lbl, o.x, o.y - 33); }
      });
      // bướm
      bugs.forEach((b, i) => { b.a += (Math.sin(t * .7 + i) * .04); b.x += Math.cos(b.a) * b.s; b.y += Math.sin(b.a) * b.s * .6; if (b.x < 4 * TW || b.x > 26 * TW) b.a = Math.PI - b.a; if (b.y < 3 * TH || b.y > 19 * TH) b.a = -b.a;
        const f = Math.abs(Math.sin(t * 14 + i)); ctx.save(); ctx.translate(b.x, b.y - 30 + Math.sin(t * 3 + i) * 6); ctx.fillStyle = b.col; ctx.beginPath(); ctx.ellipse(-3, 0, 4 * f + 1, 3, -.4, 0, 7); ctx.ellipse(3, 0, 4 * f + 1, 3, .4, 0, 7); ctx.fill(); ctx.fillStyle = "#3E2C23"; ctx.fillRect(-.6, -2.5, 1.2, 5); ctx.restore(); });
      // hiệu ứng
      for (let i = fx.length - 1; i >= 0; i--) { const p = fx[i]; p.t += 1 / 60; p.x += p.vx; p.y += p.vy; p.vy += .08; if (p.t > p.life) { fx.splice(i, 1); continue; } ctx.globalAlpha = 1 - p.t / p.life; if (p.txt) { ctx.font = "800 18px 'Baloo 2', sans-serif"; ctx.textAlign = "center"; ctx.fillStyle = p.col; ctx.fillText(p.txt, p.x, p.y); } else { ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
      // vùng khoá: sương mù + biển báo
      ZONES.forEach(z => { if (unlocked(z.id)) return; z.rects.forEach(([c0, r0, w, h]) => { const x = c0 * TW, y = r0 * TH, ww = w * TW, hh = h * TH;
        ctx.fillStyle = "rgba(28,58,24,.38)"; rr(ctx, x + 2, y + 2, ww - 4, hh - 4, 26); ctx.fill();
        for (let k = 0; k < 8; k++) { const cx2 = x + ((k * 97 + t * 6) % ww), cy2 = y + ((k * 53 + 20) % hh); const gr = ctx.createRadialGradient(cx2, cy2, 4, cx2, cy2, 80); gr.addColorStop(0, "rgba(235,245,255,.28)"); gr.addColorStop(1, "rgba(235,245,255,0)"); ctx.fillStyle = gr; ctx.fillRect(cx2 - 80, cy2 - 80, 160, 160); }
        const [mx, my] = zoneCenter(z), can = lvIdx >= z.lv; ctx.fillStyle = can ? "#FFF6D6" : "#FFFFFF"; ctx.strokeStyle = "#5E3520"; ctx.lineWidth = 3; rr(ctx, mx - 92, my - 30, 184, 60, 14); ctx.fill(); ctx.stroke();
        ctx.textAlign = "center"; ctx.fillStyle = "#3E2C23"; ctx.font = "800 15px Quicksand, sans-serif"; ctx.fillText((can ? "🔓 " : "🔒 ") + z.name, mx, my - 6); ctx.font = "700 13px Quicksand, sans-serif"; ctx.fillStyle = can ? "#C27A00" : "#8A7D72"; ctx.fillText(can ? "Mở rộng: 🪙 " + z.cost : "Đạt cấp " + (z.lv + 1) + " để mở", mx, my + 16); }); });
      ctx.restore();
      // ánh nắng nhẹ
      const sun = ctx.createRadialGradient(W * .85, -40, 10, W * .85, -40, Math.max(W, H)); sun.addColorStop(0, "rgba(255,240,190,.28)"); sun.addColorStop(.5, "rgba(255,240,190,.06)"); sun.addColorStop(1, "rgba(255,240,190,0)"); ctx.fillStyle = sun; ctx.fillRect(0, 0, W, H);
      const vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .45, W / 2, H / 2, Math.max(W, H) * .75); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(10,30,10,.28)"); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    }
    function fountainFx(x, y, t) { ctx.save(); for (let i = 0; i < 14; i++) { const ph = (t * .9 + i / 14) % 1, a = i / 14 * Math.PI * 2, px = x + Math.cos(a) * 24 * ph, py = y - 96 + (-60 * ph + 90 * ph * ph); ctx.globalAlpha = .7 * (1 - ph); ctx.fillStyle = "#D9F4FF"; ctx.beginPath(); ctx.arc(px, py, 2.2, 0, 7); ctx.fill(); } ctx.globalAlpha = .5; ctx.strokeStyle = "#E6F8FF"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y - 14, 30 + Math.sin(t * 3) * 4, 8, 0, 0, 7); ctx.stroke(); ctx.restore(); }
    function puff(wx, wy, col, txt) { for (let i = 0; i < 16; i++) fx.push({ x: wx, y: wy - 20, vx: (Math.random() - .5) * 3, vy: -Math.random() * 3, r: 2 + Math.random() * 3, col: col || "#FFF6C2", t: 0, life: .9 }); if (txt) fx.push({ x: wx, y: wy - 40, vx: 0, vy: -.6, txt, col: "#FFF", t: 0, life: 1.4 }); }

    /* ---- tương tác ---- */
    function hitItem(wx, wy) { const list = drawList().reverse(); for (const o of list) { if (o.item == null && !o.debris) continue; const sp = o.sp, lx = (o.flip ? -1 : 1) * (wx - o.x), ly = wy - o.y; if (lx >= sp.l && lx <= sp.l + sp.w && ly >= sp.t && ly <= sp.t + sp.h && ly > sp.t + sp.h * .15) return o; } return null; }
    function groundItemAt(c, r) { for (let i = L.it.length - 1; i >= 0; i--) { const it = L.it[i], d = CATBY[it[0]]; if (d && d.layer === "ground" && it[1] === c && it[2] === r) return i; } return -1; }
    function changed(msg) { dirty = true; emit("change", { coins: coins(), layout: getLayout(), msg }); }
    function tap(sx, sy) {
      const [wx, wy] = toWorld(sx, sy), [c, r] = tileAt(wx, wy);
      // vùng khoá
      for (const z of ZONES) { if (unlocked(z.id)) continue; const [mx, my] = zoneCenter(z); if (Math.abs(wx - mx) < 100 && Math.abs(wy - my) < 34) { if (readonly) return; if (lvIdx < z.lv) { emit("toast", "🔒 Em cần đạt cấp " + (z.lv + 1) + " để mở " + z.name); return; } emit("ask", { type: "zone", z, cost: z.cost }); return; } }
      if (readonly) { const o = hitItem(wx, wy); if (o && o.d) emit("toast", o.d.name); return; }
      if (!edit) { const o = hitItem(wx, wy); if (o && o.d) { puff(o.x, o.y - 30, "#FFE6F0"); emit("toast", o.d.name); } return; }
      if (moving) { const err = canPlace(L.it[moving.i][0], c, r, moving.i); if (err) { emit("toast", "⚠️ " + err); return; } L.it[moving.i][1] = c; L.it[moving.i][2] = r; puff((c + .5) * TW, (r + 1) * TH); moving = null; sel = null; emit("sel", null); changed("Đã chuyển chỗ"); return; }
      if (placing) { const d = CATBY[placing]; if (coins() < d.price) { emit("toast", "🪙 Không đủ xu! Làm bài để có thêm xu nhé."); return; } const err = canPlace(placing, c, r, -1); if (err) { emit("toast", "⚠️ " + err); return; }
        L.it.push([placing, c, r, 0]); L.sp = (L.sp || 0) + d.price; puff((c + d.fw / 2) * TW, (r + d.fh) * TH, "#C8FFB0", "−🪙" + d.price); emit("sfx", "place"); changed("Đã đặt " + d.name); return; }
      const o = hitItem(wx, wy);
      if (o && o.debris) { emit("ask", { type: "debris", d: o.debris, cost: o.debris.cost }); return; }
      if (o && o.item != null) { sel = o.item; emit("sel", { i: o.item, it: L.it[o.item], d: CATBY[L.it[o.item][0]], sx, sy }); return; }
      const gi = groundItemAt(c, r); if (gi >= 0 && zoneOf(c, r) >= 0) { sel = gi; emit("sel", { i: gi, it: L.it[gi], d: CATBY[L.it[gi][0]], sx, sy }); return; }
      sel = null; emit("sel", null);
    }
    /* kéo để di chuyển bản đồ, chạm để chọn */
    let drag = null, pinch = null; const ptrs = {};
    cv.addEventListener("pointerdown", e => { cv.setPointerCapture(e.pointerId); ptrs[e.pointerId] = [e.offsetX, e.offsetY];
      const ids = Object.keys(ptrs); if (ids.length === 2) { const [a, b] = ids.map(k => ptrs[k]); pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: cam.z }; drag = null; return; }
      drag = { x: e.offsetX, y: e.offsetY, cx: cam.x, cy: cam.y, moved: 0 }; });
    cv.addEventListener("pointermove", e => { const [wx, wy] = toWorld(e.offsetX, e.offsetY); hover = tileAt(wx, wy);
      if (ptrs[e.pointerId]) ptrs[e.pointerId] = [e.offsetX, e.offsetY];
      if (pinch) { const ids = Object.keys(ptrs); if (ids.length === 2) { const [a, b] = ids.map(k => ptrs[k]); cam.z = pinch.z * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d; clampCam(); } return; }
      if (drag) { const dx = e.offsetX - drag.x, dy = e.offsetY - drag.y; drag.moved = Math.max(drag.moved, Math.hypot(dx, dy)); if (drag.moved > 6) { cam.x = drag.cx - dx / cam.z; cam.y = drag.cy - dy / cam.z; clampCam(); } } });
    const up = e => { delete ptrs[e.pointerId]; if (pinch) { if (Object.keys(ptrs).length < 2) pinch = null; return; } if (drag && drag.moved <= 6) tap(e.offsetX, e.offsetY); drag = null; };
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", e => { delete ptrs[e.pointerId]; drag = null; pinch = null; });
    cv.addEventListener("wheel", e => { e.preventDefault(); const [wx, wy] = toWorld(e.offsetX, e.offsetY); cam.z *= e.deltaY < 0 ? 1.1 : .9; clampCam(); const [nx, ny] = toWorld(e.offsetX, e.offsetY); cam.x += wx - nx; cam.y += wy - ny; clampCam(); }, { passive: false });
    window.addEventListener("resize", fit);

    /* ---- API ---- */
    function getLayout() { return JSON.parse(JSON.stringify(L)); }
    function setLayout(l) { if (l && l.v === 1 && Array.isArray(l.it)) { L = Object.assign(emptyLayout(), l); L.it = L.it.filter(it => CATBY[it[0]]); } else L = emptyLayout(); if (L.z.indexOf(0) < 0) L.z.push(0); dirty = true; }
    function setPoints(p) { points = Math.max(0, p || 0); lvIdx = window.E7Garden ? E7Garden.level(points) : 0; emit("coins", coins()); }
    function api_place(id) { placing = id; moving = null; sel = null; emit("sel", null); }
    function cancel() { placing = null; moving = null; sel = null; emit("sel", null); }
    function flip(i) { L.it[i][3] = L.it[i][3] ? 0 : 1; changed("Đã lật"); }
    function move(i) { moving = { i }; placing = null; }
    function sell(i) { const d = CATBY[L.it[i][0]], back = Math.floor(d.price / 2); const it = L.it.splice(i, 1)[0]; L.sp = Math.max(0, (L.sp || 0) - back); sel = null; emit("sel", null); puff((it[1] + .5) * TW, (it[2] + 1) * TH, "#FFE08A", "+🪙" + back); changed("Đã bán " + d.name); }
    function clearDebris(d) { if (coins() < d.cost) { emit("toast", "🪙 Không đủ xu để dọn!"); return false; } L.cl.push(d.i); L.sp = (L.sp || 0) + d.cost; puff((d.c + .5) * TW, (d.r + 1) * TH, "#E8F5C8", "✨ Sạch rồi!"); emit("sfx", "clean"); changed("Đã dọn " + ({ weed: "cỏ dại", rock: "tảng đá", stump: "gốc cây", puddle: "vũng bùn", dry: "bụi khô" })[d.t]); return true; }
    function openZone(z) { if (coins() < z.cost) { emit("toast", "🪙 Cần " + z.cost + " xu để mở rộng"); return false; } L.z.push(z.id); L.sp = (L.sp || 0) + z.cost; const [mx, my] = zoneCenter(z); puff(mx, my, "#FFFFFF", "🎉 Mở rộng!"); emit("sfx", "zone"); changed("Đã mở " + z.name); focus(z.id); return true; }
    function addBonus(n) { L.bn = (L.bn || 0) + n; changed(); }
    function focus(zid) { const z = ZONES[zid] || ZONES[0], [mx, my] = zoneCenter(z); cam.x = mx; cam.y = my - (zid === 0 ? 110 : 30); if (zid === 0) cam.z = Math.min(cam.z, .8); clampCam(); }
    function zoom(k) { cam.z *= k; clampCam(); }
    function debrisLeft(zid) { return DEBRIS.filter(d => d.z === zid && L.cl.indexOf(d.i) < 0).length; }
    function setEdit(v) { edit = !!v; if (!edit) cancel(); }
    setTimeout(() => { fit(); focus(0); requestAnimationFrame(frame); }, 0);
    function toScreen(c, r) { const r0 = cv.getBoundingClientRect(); return [r0.left + ((c + .5) * TW - cam.x) * cam.z + W / 2, r0.top + ((r + .5) * TH - cam.y) * cam.z + H / 2]; }
    return { toScreen, setLayout, getLayout, setPoints, coins, place: api_place, cancel, flip, move, sell, clearDebris, openZone, addBonus, focus, zoom, setEdit, debrisLeft, fit, level: () => lvIdx, unlocked, isPlacing: () => placing };
  }
  window.E7Garden2 = { CATALOG: CAT, CATBY, ZONES, DEBRIS, create, icon, emptyLayout };
})();
