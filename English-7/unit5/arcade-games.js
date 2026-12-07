/* English 7 · Unit 5 — Game Arcade (canvas 800×450).
   Nhân vật, hình vẽ, âm thanh và nhạc đều tự thiết kế; luật chơi mô phỏng các thể loại game cổ điển
   (đi cảnh, đặt bom, mê cung ăn hạt, đua xe, chạy vô tận, phòng thủ vườn).
   Mỗi game: { id, name, icon, desc, tag, keys, pad, a, touch, init(api), update(dt,k), draw(c), tap(x,y) }
   api: diff (0–3), score(n), hurt(silent), next(msg), toast(t), snd(name) */
window.E7_ARCADE = [];
(function () {
  const G = window.E7_ARCADE;
  const rnd = (a, b) => a + Math.random() * (b - a), ri = (a, b) => Math.floor(rnd(a, b + 1)), pick = a => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), T0 = () => performance.now() / 1000;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function lin(c, x0, y0, x1, y1, st) { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach((s, i) => g.addColorStop(i / (st.length - 1), s)); return g; }
  function rad(c, x, y, r0, r1, st, ox, oy) { const g = c.createRadialGradient(x + (ox || 0), y + (oy || 0), r0, x, y, r1); st.forEach((s, i) => g.addColorStop(i / (st.length - 1), s)); return g; }
  function shadow(c, x, y, w, h, a) { c.fillStyle = `rgba(0,0,0,${a || .22})`; c.beginPath(); c.ellipse(x, y, w, h, 0, 0, 7); c.fill(); }
  function off(w, h, fn) { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; fn(cv.getContext("2d")); return cv; }
  function txt(c, t, x, y, size, col, align, stroke) { c.font = `800 ${size}px 'Baloo 2', Quicksand, sans-serif`; c.textAlign = align || "center"; c.textBaseline = "middle"; if (stroke) { c.lineWidth = 5; c.strokeStyle = stroke; c.strokeText(t, x, y); } c.fillStyle = col; c.fillText(t, x, y); }
  function parts(list, dt) { list.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.g || 0) * dt; p.t -= dt; }); return list.filter(p => p.t > 0); }
  function drawParts(c, list, ox) { list.forEach(p => { if (p.coin) return; c.globalAlpha = clamp(p.t / (p.T || .6), 0, 1); c.fillStyle = p.col; c.beginPath(); c.arc(p.x - (ox || 0), p.y, p.r, 0, 7); c.fill(); }); c.globalAlpha = 1; }
  const burst = (arr, x, y, n, cols, sp, g, r, T) => { for (let i = 0; i < n; i++) { const a = Math.random() * 7, s = rnd(sp * .3, sp); arr.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: g || 0, t: T || .6, T: T || .6, r: r || rnd(2, 4), col: pick(cols) }); } };
  function shade(hex, a) { const n = parseInt(hex.slice(1), 16); const f = v => clamp(v + a, 0, 255); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }

  /* ================================================================ 1. NẤM PHIÊU LƯU — đi cảnh màn ngang */
  let TILES = null;
  function star(c, x, y, r) { c.beginPath(); for (let i = 0; i < 10; i++) { const rr2 = i % 2 ? r * .45 : r, a = i / 10 * Math.PI * 2 - Math.PI / 2; c.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } c.closePath(); c.fill(); }
  function platformTiles() {
    if (TILES) return TILES; const T = 32;
    TILES = {
      top: off(T, T, c => { c.fillStyle = lin(c, 0, 0, 0, T, ["#C58B57", "#9C6438"]); c.fillRect(0, 0, T, T);
        for (let i = 0; i < 6; i++) { c.fillStyle = "rgba(70,40,20,.25)"; c.beginPath(); c.ellipse(rnd(3, 29), rnd(14, 30), rnd(1.5, 3), rnd(1, 2), 0, 0, 7); c.fill(); }
        c.fillStyle = lin(c, 0, 0, 0, 12, ["#8FD35F", "#5DA83A"]); c.fillRect(0, 0, T, 11);
        c.fillStyle = "#4E9530"; for (let x = 0; x < T; x += 4) { c.beginPath(); c.moveTo(x, 11); c.lineTo(x + 2, 15); c.lineTo(x + 4, 11); c.fill(); }
        c.fillStyle = "rgba(255,255,255,.35)"; c.fillRect(0, 1, T, 2); }),
      dirt: off(T, T, c => { c.fillStyle = lin(c, 0, 0, 0, T, ["#9C6438", "#7E4E2B"]); c.fillRect(0, 0, T, T);
        for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? "rgba(255,220,180,.12)" : "rgba(60,30,10,.25)"; c.beginPath(); c.ellipse(rnd(3, 29), rnd(3, 29), rnd(1.5, 3.5), rnd(1, 2.5), 0, 0, 7); c.fill(); } }),
      brick: off(T, T, c => { c.fillStyle = "#7A3B1E"; c.fillRect(0, 0, T, T);
        [[0, 0, 15, 7], [16, 0, 16, 7], [0, 8, 7, 7], [8, 8, 15, 7], [24, 8, 8, 7], [0, 16, 15, 7], [16, 16, 16, 7], [0, 24, 7, 8], [8, 24, 15, 8], [24, 24, 8, 8]].forEach(([x, y, w, h]) => {
          c.fillStyle = lin(c, x, y, x, y + h, ["#E08A4E", "#C2652E"]); c.fillRect(x + .5, y + .5, w - 1, h - 1); c.fillStyle = "rgba(255,255,255,.25)"; c.fillRect(x + .5, y + .5, w - 1, 1.5); }); }),
      q: off(T, T, c => { c.fillStyle = lin(c, 0, 0, 0, T, ["#FFD966", "#F2A93B"]); rr(c, 1, 1, T - 2, T - 2, 5); c.fill(); c.strokeStyle = "#A8641A"; c.lineWidth = 2; c.stroke();
        c.fillStyle = "#A8641A"; [[5, 5], [27, 5], [5, 27], [27, 27]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 1.6, 0, 7); c.fill(); });
        c.fillStyle = "#A8641A"; star(c, 17, 18, 9); c.fillStyle = "#FFF6D0"; star(c, 16, 16.5, 9); }),
      used: off(T, T, c => { c.fillStyle = lin(c, 0, 0, 0, T, ["#B88A5E", "#8C6440"]); rr(c, 1, 1, T - 2, T - 2, 5); c.fill(); c.strokeStyle = "#5E4128"; c.lineWidth = 2; c.stroke(); })
    }; return TILES;
  }
  const NAM_SKINS = [
    { name: "Nấm Đỏ", perk: "Cân bằng", cap: ["#FF7A6E", "#E2342D", "#9E1712"], sp: 240, jump: 560, inv: 2 },
    { name: "Nấm Xanh", perk: "Chạy nhanh hơn", cap: ["#7FC8FF", "#2F86E0", "#14518F"], sp: 290, jump: 540, inv: 2 },
    { name: "Nấm Vàng", perk: "Nhảy cao hơn", cap: ["#FFE07A", "#F2A93B", "#B06A12"], sp: 235, jump: 620, inv: 2 },
    { name: "Nấm Tím", perk: "Bất tử lâu hơn khi bị thương", cap: ["#D6A8FF", "#9B59E0", "#5B2A94"], sp: 245, jump: 560, inv: 3.5 }];
  function drawMush(c, x, y, face, sk, leg, ground) {
    c.save(); c.translate(x, y); c.scale(face, 1); shadow(c, 0, 30, 11, 3, ground ? .25 : .1);
    c.fillStyle = "#5A3A24"; rr(c, -9 + leg, 25, 8, 6, 3); c.fill(); rr(c, 1 - leg, 25, 8, 6, 3); c.fill();
    c.fillStyle = lin(c, -8, 12, 8, 12, ["#FFF9EC", "#F2DFC0"]); rr(c, -8, 12, 16, 15, 6); c.fill(); c.strokeStyle = "#3E2C23"; c.lineWidth = 1.6; c.stroke();
    c.fillStyle = "#3E2C23"; c.beginPath(); c.ellipse(2.5, 18, 1.6, 2.6, 0, 0, 7); c.ellipse(6.5, 18, 1.6, 2.6, 0, 0, 7); c.fill(); c.fillStyle = "#F3A0A0"; c.beginPath(); c.arc(-2, 22, 2, 0, 7); c.fill();
    c.fillStyle = rad(c, 0, 8, 2, 18, sk.cap, -5, -6); c.beginPath(); c.ellipse(0, 11, 17, 13, 0, Math.PI, 0); c.quadraticCurveTo(0, 15, -17, 11); c.fill(); c.stroke();
    c.fillStyle = "#FFF6E8"; [[-8, 4, 3.5], [3, 1, 4.5], [11, 7, 2.6], [-2, 9, 2]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); });
    c.restore(); }
  G.push({ id: "nam", name: "Nấm phiêu lưu", skins: NAM_SKINS, drawSkin(c, i) { c.save(); c.translate(45, 14); c.scale(2, 2); drawMush(c, 0, 0, 1, NAM_SKINS[i], 0, true); c.restore(); }, icon: "🍄", tag: "nhảy · đạp bọ · cắm cờ", keys: "⌨️ ← → chạy · Space / ↑ nhảy (giữ lâu nhảy cao hơn)",
    desc: "Đi cảnh cổ điển: chạy, nhảy qua hố, đạp bọ cánh cứng, đội hộp ⭐ lấy xu và chạm cột cờ.", pad: "lr", a: "Nhảy",
    init(api) { this.api = api; this.lv = api.startLevel || 1; this.sk = NAM_SKINS[api.skin || 0]; this.fx = []; platformTiles(); this.build(); },
    build() {
      const d = this.api.diff, T = 32, len = 80 + 15 * d + this.lv * 8, rows = 14; this.T = T; this.len = len;
      const m = []; for (let x = 0; x < len; x++) m[x] = new Array(rows).fill(0);
      let h = 12, x = 0; this.pipes = [];
      while (x < len) { const seg = ri(6, 11);
        for (let i = 0; i < seg && x < len; i++, x++) for (let y = h; y < rows; y++) m[x][y] = y === h ? 1 : 2;
        if (x > 12 && x < len - 14 && Math.random() < .5 + d * .1) x += ri(2, 2 + Math.min(2, d));
        h = clamp(h + ri(-1, 1), 10, 12); }
      for (let i = len - 12; i < len; i++) for (let y = 12; y < rows; y++) m[i][y] = y === 12 ? 1 : 2;
      for (let i = len - 11; i < len - 7; i++) for (let k = 0; k <= i - (len - 11); k++) m[i][11 - k] = 2;
      this.coins = [];
      for (let k = 0; k < len / 9; k++) { const px = ri(12, len - 16), py = ri(7, 8), w = ri(3, 5);
        for (let i = 0; i < w; i++) if (m[px + i] && !m[px + i][py + 1] && !m[px + i][py + 2]) { m[px + i][py] = Math.random() < .3 ? 4 : 3; if (m[px + i][py] === 3 && Math.random() < .6) this.coins.push({ x: (px + i) * T + 16, y: (py - 1) * T + 14 }); } }
      for (let k = 0; k < len / 14; k++) { const px = ri(14, len - 16); let gy = 0; while (gy < rows && !m[px][gy]) gy++;
        if (gy < rows && gy > 6 && m[px + 1] && m[px + 1][gy] && !m[px][gy - 1] && !m[px + 1][gy - 1]) { const ph = ri(1, 2); for (let y = gy - ph; y < gy; y++) { m[px][y] = 6; m[px + 1][y] = 6; } this.pipes.push({ x: px, y: gy - ph, h: ph }); } }
      this.m = m; this.en = [];
      const ne = Math.floor(len / 10 * (1 + d * .45));
      for (let k = 0; k < ne; k++) { const ex = ri(16, len - 14); let ey = 0; while (ey < rows && !m[ex][ey]) ey++; if (ey < rows && ey > 3 && m[ex][ey] !== 6) this.en.push({ x: ex * T, y: (ey - 1) * T + 6, w: 26, h: 24, vx: -(45 + 22 * d) * (Math.random() < .5 ? 1 : -1), dead: 0, vy: 0, ph: Math.random() * 6 }); }
      this.flag = (len - 4) * T; this.p = { x: 64, y: 200, w: 22, h: 30, vx: 0, vy: 0, on: false, inv: 1.5, face: 1, coy: 0, jt: 0 }; this.cam = 0; this.check = 64; this.flagY = 120; this.win = 0;
    },
    solid(x, y) { const tx = Math.floor(x / this.T), ty = Math.floor(y / this.T); if (tx < 0 || tx >= this.len) return true; if (ty < 0 || ty >= 14) return false; return this.m[tx][ty] > 0; },
    move(o, dt, isP) {
      const T = this.T; o.x += o.vx * dt;
      if (o.vx > 0 && (this.solid(o.x + o.w, o.y + 3) || this.solid(o.x + o.w, o.y + o.h - 3))) { o.x = Math.floor((o.x + o.w) / T) * T - o.w - .01; if (!isP) o.vx *= -1; else o.vx = 0; }
      else if (o.vx < 0 && (this.solid(o.x, o.y + 3) || this.solid(o.x, o.y + o.h - 3))) { o.x = Math.floor(o.x / T + 1) * T + .01; if (!isP) o.vx *= -1; else o.vx = 0; }
      o.vy = Math.min(o.vy + 1900 * dt, 900); o.y += o.vy * dt; const was = o.on; o.on = false;
      if (o.vy > 0 && (this.solid(o.x + 3, o.y + o.h) || this.solid(o.x + o.w - 3, o.y + o.h))) { o.y = Math.floor((o.y + o.h) / T) * T - o.h - .01; if (isP && !was && o.vy > 500) burst(this.fx, o.x + o.w / 2, o.y + o.h, 6, ["#D9C3A5", "#BFA27E"], 60, 0, 2.5, .35); o.vy = 0; o.on = true; }
      else if (o.vy < 0 && (this.solid(o.x + 4, o.y) || this.solid(o.x + o.w - 4, o.y))) {
        const tx = Math.floor((o.x + o.w / 2) / T), ty = Math.floor(o.y / T); o.y = (ty + 1) * T + .01; o.vy = 0;
        if (isP && this.m[tx] && (this.m[tx][ty] === 4 || this.m[tx][ty] === 3)) {
          if (this.m[tx][ty] === 4) { this.m[tx][ty] = 5; this.api.score(200); this.api.snd("coin"); this.fx.push({ coin: 1, x: tx * T + 16, y: ty * T - 6, vx: 0, vy: -380, g: 1400, t: .55, T: .55 }); }
          else this.api.snd("block");
          this.bump = { tx, ty, t: .15 };
          this.en.forEach(e => { if (!e.dead && Math.abs(e.x + 13 - (tx * T + 16)) < 26 && Math.abs(e.y + e.h - ty * T) < 6) { e.dead = .01; e.flip = 1; e.vy = -300; this.api.score(100); } }); }
      }
    },
    update(dt, k) {
      const p = this.p, d = this.api.diff;
      if (this.win) { this.win -= dt; this.flagY = Math.min(this.flagY + 220 * dt, 350); if (this.win <= 0) { this.lv++; this.api.next("🚩 Qua màn! Màn " + this.lv); this.build(); } return; }
      const tv = (k.right ? 1 : 0) - (k.left ? 1 : 0); p.vx += (tv * this.sk.sp - p.vx) * Math.min(1, dt * (p.on ? 14 : 6)); if (tv) p.face = tv;
      p.coy = p.on ? .1 : p.coy - dt;
      if ((k.a || k.up) && p.coy > 0 && !p.jl) { p.vy = -this.sk.jump; p.coy = 0; p.jl = 1; p.jt = .22; this.api.snd("jump"); }
      if ((k.a || k.up) && p.jt > 0 && p.vy < 0) { p.vy -= 1500 * dt; p.jt -= dt; }
      if (!(k.a || k.up)) { p.jl = 0; p.jt = 0; }
      this.move(p, dt, true); p.inv = Math.max(0, p.inv - dt);
      if (p.x > this.len * this.T / 2 && this.check < this.len * this.T / 2) { this.check = this.len * this.T / 2; this.api.toast("🚩 Đã lưu điểm hồi sinh!"); }
      if (p.y > 470) return this.die();
      this.en.forEach(e => { e.ph += dt * 10; if (e.dead) { e.dead += dt; if (e.flip) { e.vy += 1500 * dt; e.y += e.vy * dt; } return; }
        if (Math.abs(e.x - p.x) > 900) return;
        this.move(e, dt, false); const ahead = e.vx > 0 ? e.x + e.w + 2 : e.x - 2; if (!this.solid(ahead, e.y + e.h + 4)) e.vx *= -1;
        if (e.y > 480) e.dead = 1;
        if (p.x < e.x + e.w && p.x + p.w > e.x && p.y < e.y + e.h && p.y + p.h > e.y) {
          if (p.vy > 50 && p.y + p.h - e.y < 16) { e.dead = .01; p.vy = (k.a || k.up) ? -620 : -380; this.api.score(100); this.api.snd("stomp"); burst(this.fx, e.x + 13, e.y + 10, 8, ["#fff", "#FFE08A"], 120, 0, 2.5, .35); }
          else if (!p.inv) this.die(); } });
      this.coins = this.coins.filter(c => { if (Math.abs(p.x + p.w / 2 - c.x) < 18 && Math.abs(p.y + p.h / 2 - c.y) < 22) { this.api.score(50); this.api.snd("coin"); burst(this.fx, c.x, c.y, 6, ["#FFF3B0", "#FFD34D"], 90, 0, 2, .3); return false; } return true; });
      this.fx = parts(this.fx, dt);
      if (this.bump) { this.bump.t -= dt; if (this.bump.t <= 0) this.bump = null; }
      if (p.x + p.w > this.flag) { this.api.score(500 + this.lv * 100 + Math.max(0, Math.round((350 - p.y) * 5))); this.api.snd("flag"); this.win = 1.8; this.flagY = 120; }
      this.cam += (clamp(p.x - 320, 0, this.len * this.T - 800) - this.cam) * Math.min(1, dt * 8);
    },
    die() { this.api.hurt(); const p = this.p; p.x = this.check; p.y = 60; p.vy = 0; p.vx = 0; p.inv = this.sk.inv; },
    draw(c) {
      const T = this.T, cam = this.cam, t = T0(), TL = TILES;
      c.fillStyle = lin(c, 0, 0, 0, 450, ["#7EC8F2", "#BFE6F7", "#FFF4DA"]); c.fillRect(0, 0, 800, 450);
      c.fillStyle = "rgba(255,240,190,.8)"; c.beginPath(); c.arc(680, 70, 34, 0, 7); c.fill();
      for (let i = -1; i < 5; i++) { const x = i * 300 - (cam * .1) % 300; c.fillStyle = "#9BB7D9"; c.beginPath(); c.moveTo(x, 330); c.lineTo(x + 150, 150); c.lineTo(x + 300, 330); c.fill();
        c.fillStyle = "#F4F8FF"; c.beginPath(); c.moveTo(x + 112, 195); c.lineTo(x + 150, 150); c.lineTo(x + 188, 195); c.lineTo(x + 165, 188); c.lineTo(x + 150, 200); c.lineTo(x + 135, 188); c.fill(); }
      [[90, 70, 1.1], [420, 110, .8], [700, 50, .9]].forEach(([x, y, s], i) => { const cx = ((x - cam * (.15 + i * .03)) % 1000 + 1000) % 1000 - 100; c.fillStyle = "rgba(255,255,255,.95)";
        c.beginPath(); c.arc(cx, y, 20 * s, 0, 7); c.arc(cx + 24 * s, y - 12 * s, 26 * s, 0, 7); c.arc(cx + 52 * s, y, 20 * s, 0, 7); c.rect(cx, y, 52 * s, 20 * s); c.fill(); });
      for (let i = -1; i < 6; i++) { const x = i * 230 - (cam * .35) % 230; c.fillStyle = "#86C46B"; c.beginPath(); c.ellipse(x + 115, 380, 150, 110, 0, Math.PI, 0); c.fill();
        c.fillStyle = "#5E9E4C"; c.beginPath(); c.arc(x + 70, 300, 18, 0, 7); c.arc(x + 82, 288, 14, 0, 7); c.fill(); c.fillStyle = "#6B4630"; c.fillRect(x + 74, 312, 4, 14); }
      const x0 = Math.max(0, Math.floor(cam / T)), x1 = Math.min(this.len, x0 + 27);
      for (let x = x0; x < x1; x++) for (let y = 0; y < 14; y++) { const v = this.m[x][y]; if (!v || v === 6) continue; const px = Math.round(x * T - cam); let py = y * T;
        if (this.bump && this.bump.tx === x && this.bump.ty === y) py -= Math.sin(this.bump.t / .15 * Math.PI) * 8;
        c.drawImage(v === 1 ? TL.top : v === 2 ? TL.dirt : v === 3 ? TL.brick : v === 4 ? TL.q : TL.used, px, py); }
      this.pipes.forEach(pp => { const px = pp.x * T - cam; if (px < -80 || px > 820) return; const py = pp.y * T;
        c.fillStyle = lin(c, px, 0, px + 64, 0, ["#6B4226", "#A9713F", "#8A5A32", "#5A3820"]); c.fillRect(px + 4, py + 8, 56, pp.h * T - 8);
        c.strokeStyle = "rgba(60,35,15,.5)"; c.lineWidth = 2; for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(px + 4 + i * 11, py + 12); c.lineTo(px + 4 + i * 11, py + pp.h * T); c.stroke(); }
        c.fillStyle = "#D9B07A"; c.beginPath(); c.ellipse(px + 32, py + 8, 30, 9, 0, 0, 7); c.fill(); c.strokeStyle = "#8A5A32"; c.lineWidth = 2; c.stroke();
        c.strokeStyle = "rgba(138,90,50,.6)"; c.beginPath(); c.ellipse(px + 32, py + 8, 18, 5, 0, 0, 7); c.stroke(); c.beginPath(); c.ellipse(px + 32, py + 8, 8, 2.5, 0, 0, 7); c.stroke(); });
      const fx = this.flag - cam; c.fillStyle = lin(c, fx, 0, fx + 6, 0, ["#ddd", "#fff", "#999"]); c.fillRect(fx, 110, 6, 274); c.fillStyle = "#F2C14E"; c.beginPath(); c.arc(fx + 3, 108, 6, 0, 7); c.fill();
      c.fillStyle = "#2FBF94"; c.beginPath(); c.moveTo(fx, this.flagY); c.lineTo(fx - 44, this.flagY + 18); c.lineTo(fx, this.flagY + 36); c.fill(); txt(c, "★", fx - 16, this.flagY + 18, 16, "#fff");
      c.fillStyle = "#C9A27A"; rr(c, fx + 60, 290, 90, 94, 4); c.fill(); c.fillStyle = "#8C5A3C"; c.beginPath(); c.moveTo(fx + 52, 296); c.lineTo(fx + 105, 255); c.lineTo(fx + 158, 296); c.fill(); c.fillStyle = "#3E2C23"; rr(c, fx + 92, 330, 26, 54, 12); c.fill();
      this.coins.forEach(o => { const x = o.x - cam; if (x < -20 || x > 820) return; const w = Math.abs(Math.cos(t * 4 + o.x)) * 8 + 1;
        c.fillStyle = lin(c, x - w, 0, x + w, 0, ["#E8A317", "#FFE680", "#E8A317"]); c.beginPath(); c.ellipse(x, o.y, w, 11, 0, 0, 7); c.fill(); c.strokeStyle = "#B07A0E"; c.lineWidth = 1.5; c.stroke(); });
      this.fx.forEach(f => { if (f.coin) { c.fillStyle = "#FFD34D"; c.beginPath(); c.ellipse(f.x - cam, f.y, 6, 10, 0, 0, 7); c.fill(); } }); drawParts(c, this.fx, cam);
      this.en.forEach(e => { if (e.dead > (e.flip ? 2 : .4)) return; const x = e.x - cam + 13, y = e.y + 12; if (x < -40 || x > 840) return;
        c.save(); c.translate(x, y); if (e.flip) c.scale(1, -1); else if (e.dead) c.scale(1.2, .35); if (e.vx > 0) c.scale(-1, 1);
        shadow(c, 0, 13, 14, 3, .2);
        c.strokeStyle = "#2A1A12"; c.lineWidth = 2; for (let i = -1; i <= 1; i++) { const s = Math.sin(e.ph + i) * 3; c.beginPath(); c.moveTo(i * 6, 4); c.lineTo(i * 7 - 4 + s, 12); c.stroke(); }
        c.fillStyle = "#2A1A12"; c.beginPath(); c.arc(-12, 2, 7, 0, 7); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(-14, 0, 2.6, 0, 7); c.fill(); c.fillStyle = "#000"; c.beginPath(); c.arc(-14.5, 0, 1.3, 0, 7); c.fill();
        c.fillStyle = rad(c, 0, 0, 2, 16, ["#FF8A6B", "#D7261E", "#7E0E0B"], -4, -6); c.beginPath(); c.ellipse(1, 0, 13, 11, 0, Math.PI, 0); c.ellipse(1, 0, 13, 6, 0, 0, Math.PI); c.fill();
        c.strokeStyle = "#5E0A08"; c.beginPath(); c.moveTo(1, -11); c.lineTo(1, 6); c.stroke(); c.fillStyle = "#2A1A12"; [[-5, -4], [7, -3], [3, 2], [-3, 3]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 2.2, 0, 7); c.fill(); });
        c.fillStyle = "rgba(255,255,255,.55)"; c.beginPath(); c.ellipse(-3, -7, 4, 2, -.4, 0, 7); c.fill(); c.restore(); });
      const p = this.p; if (!(p.inv && Math.floor(p.inv * 10) % 2)) { const run = p.on && Math.abs(p.vx) > 20; drawMush(c, p.x - cam + 11, p.y, p.face, this.sk, run ? Math.sin(t * 18) * 4 : 0, p.on); }
      if (this.win) txt(c, "HOÀN THÀNH!", 400, 160, 46, "#fff", "center", "#3E2C23");
    } });

  /* ================================================================ 2. BOM KẸO — đặt bom mê cung */
  let BT = null;
  function bomberTiles(S) {
    if (BT) return BT;
    BT = { floor: off(S, S, c => { c.fillStyle = "#4F9A3C"; c.fillRect(0, 0, S, S); c.fillStyle = "#5BAA46"; c.fillRect(2, 2, S - 4, S - 4); for (let i = 0; i < 10; i++) { c.fillStyle = i % 2 ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.08)"; c.fillRect(rnd(2, S - 6), rnd(2, S - 6), 3, 2); } }),
      hard: off(S, S, c => { c.fillStyle = "#4A5260"; c.fillRect(0, 0, S, S); c.fillStyle = "#E8ECF2"; c.beginPath(); c.moveTo(3, 3); c.lineTo(S - 3, 3); c.lineTo(S - 9, 9); c.lineTo(9, 9); c.lineTo(9, S - 9); c.lineTo(3, S - 3); c.fill();
        c.fillStyle = "#5E6775"; c.beginPath(); c.moveTo(S - 3, S - 3); c.lineTo(3, S - 3); c.lineTo(9, S - 9); c.lineTo(S - 9, S - 9); c.lineTo(S - 9, 9); c.lineTo(S - 3, 3); c.fill();
        c.fillStyle = lin(c, 9, 9, S - 9, S - 9, ["#B4BCC8", "#9AA3B0"]); c.fillRect(9, 9, S - 18, S - 18); }),
      soft: off(S, S, c => { c.fillStyle = "#6B3518"; c.fillRect(0, 0, S, S); const bw = S / 2, bh = S / 4;
        for (let r = 0; r < 4; r++) for (let k = -1; k < 3; k++) { const x = k * bw + (r % 2 ? bw / 2 : 0), y = r * bh; c.fillStyle = lin(c, x, y, x, y + bh, ["#E49A5C", "#B8622C"]); c.fillRect(x + 1.5, y + 1.5, bw - 3, bh - 3); c.fillStyle = "rgba(255,255,255,.22)"; c.fillRect(x + 1.5, y + 1.5, bw - 3, 2); }
        c.fillStyle = "rgba(0,0,0,.18)"; c.fillRect(0, S - 4, S, 4); }) };
    return BT;
  }
  const BOM_SKINS = [
    { name: "Bếp Xanh", perk: "Cân bằng", suit: ["#5C7CFA", "#3B5BDB", "#2E4A9E"], range: 2, max: 1, sp: 3.6 },
    { name: "Bếp Hồng", perk: "Bom nổ xa hơn (+1)", suit: ["#FF8FB8", "#E5487A", "#A92A57"], range: 3, max: 1, sp: 3.5 },
    { name: "Bếp Lục", perk: "Chạy nhanh hơn", suit: ["#7BE08A", "#2FBF6A", "#1E8A4A"], range: 2, max: 1, sp: 4.4 },
    { name: "Bếp Cam", perk: "Đặt được 2 bom ngay từ đầu", suit: ["#FFB870", "#F2852B", "#B85A14"], range: 2, max: 2, sp: 3.5 }];
  function drawChef(c, px, py, face, sk) {
    c.save(); c.translate(px, py); c.scale(face, 1);
    c.fillStyle = sk.suit[2]; rr(c, -9, 10, 8, 10, 3); c.fill(); rr(c, 1, 10, 8, 10, 3); c.fill();
    c.fillStyle = lin(c, -12, 0, 12, 0, [sk.suit[0], sk.suit[1]]); rr(c, -12, -2, 24, 16, 6); c.fill();
    c.fillStyle = rad(c, 0, -10, 2, 14, ["#FFE8D0", "#F2C49B"], -3, -3); c.beginPath(); c.arc(0, -10, 12, 0, 7); c.fill();
    c.fillStyle = "#fff"; c.beginPath(); c.arc(-7, -22, 7, 0, 7); c.arc(0, -26, 8, 0, 7); c.arc(7, -22, 7, 0, 7); c.fill(); c.fillRect(-10, -22, 20, 6);
    c.fillStyle = "#3E2C23"; c.beginPath(); c.arc(4, -10, 2, 0, 7); c.arc(-3, -10, 2, 0, 7); c.fill(); c.strokeStyle = "#3E2C23"; c.lineWidth = 1.5; c.beginPath(); c.arc(1, -5, 3, .2, Math.PI - .2); c.stroke();
    c.restore(); }
  G.push({ id: "bom", name: "Bom kẹo", skins: BOM_SKINS, drawSkin(c, i) { c.save(); c.translate(45, 56); c.scale(1.6, 1.6); drawChef(c, 0, 0, 1, BOM_SKINS[i]); c.restore(); }, icon: "💣", tag: "đặt bom · phá tường · tìm cửa", keys: "⌨️ Mũi tên để đi · Space để đặt bom",
    desc: "Đặt bom phá tường gạch, hạ hết quái bóng bay, nhặt vật phẩm 🔥 💣 ⚡ và tìm cánh cửa bí mật.", pad: "dpad", a: "Bom",
    init(api) { this.api = api; this.lv = api.startLevel || 1; this.sk = BOM_SKINS[api.skin || 0]; this.p = null; this.build(); },
    build() {
      const C = 15, R = 9, d = this.api.diff; this.C = C; this.R = R; this.S = 50; this.ox = 25; bomberTiles(this.S);
      const g = []; for (let x = 0; x < C; x++) { g[x] = []; for (let y = 0; y < R; y++) g[x][y] = (x === 0 || y === 0 || x === C - 1 || y === R - 1 || (x % 2 === 0 && y % 2 === 0)) ? 1 : 0; }
      const free = []; for (let x = 1; x < C - 1; x++) for (let y = 1; y < R - 1; y++) if (!g[x][y] && x + y > 3) { if (Math.random() < .45 + d * .05) g[x][y] = 2; else free.push([x, y]); }
      const crates = []; for (let x = 0; x < C; x++) for (let y = 0; y < R; y++) if (g[x][y] === 2) crates.push([x, y]);
      this.items = {}; const far = crates.filter(c => c[0] + c[1] > 8); this.exit = (far.length ? pick(far) : pick(crates)).join(",");
      crates.slice().sort(() => Math.random() - .5).slice(0, 4).forEach((c, i) => { const k = c.join(","); if (k !== this.exit) this.items[k] = ["fire", "bomb", "speed", "fire"][i]; });
      this.g = g; this.bombs = []; this.fl = []; this.fx = []; this.shown = {}; this.told = 0;
      const P = this.p || { range: this.sk.range, max: this.sk.max, sp: this.sk.sp }; this.p = { x: 1, y: 1, inv: 2, range: P.range, max: P.max, sp: P.sp, face: 1, walk: 0 };
      const ne = Math.min(free.length, 3 + d + this.lv); this.en = [];
      const cand = free.filter(f => f[0] + f[1] >= 6);
      for (let i = 0; i < ne && cand.length; i++) { const f = cand.splice(ri(0, cand.length - 1), 1)[0]; this.en.push({ x: f[0], y: f[1], tx: f[0], ty: f[1], sp: 1.3 + d * .4 + this.lv * .1, smart: Math.random() < d * .25, hue: pick([0, 30, 280, 200]) }); }
    },
    free(x, y, isP) { if (x < 0 || y < 0 || x >= this.C || y >= this.R) return false; if (this.g[x][y]) return false; if (this.bombs.some(b => b.x === x && b.y === y) && !(isP && Math.round(this.p.x) === x && Math.round(this.p.y) === y)) return false; return true; },
    update(dt, k) {
      const p = this.p, sp = p.sp * dt; p.inv = Math.max(0, p.inv - dt);
      const dx = (k.right ? 1 : 0) - (k.left ? 1 : 0), dy = (k.down ? 1 : 0) - (k.up ? 1 : 0);
      const tryMove = (ax, ay) => { const cx = Math.round(p.x), cy = Math.round(p.y); p.walk += dt * 10;
        if (ax) { p.face = ax; if (Math.abs(p.y - cy) > .06) { if (this.free(cx + ax, cy, true)) p.y += Math.sign(cy - p.y) * Math.min(sp, Math.abs(cy - p.y)); else { const ny = p.y > cy ? cy + 1 : cy - 1; if (this.free(cx + ax, ny, true)) p.y += Math.sign(ny - p.y) * sp; } return; }
          p.y = cy; const nx = p.x + ax * sp, tx = ax > 0 ? Math.ceil(nx) : Math.floor(nx); if (this.free(tx, cy, true) || tx === cx) p.x = nx; else p.x = cx; }
        else { if (Math.abs(p.x - cx) > .06) { if (this.free(cx, cy + ay, true)) p.x += Math.sign(cx - p.x) * Math.min(sp, Math.abs(cx - p.x)); else { const nx = p.x > cx ? cx + 1 : cx - 1; if (this.free(nx, cy + ay, true)) p.x += Math.sign(nx - p.x) * sp; } return; }
          p.x = cx; const ny = p.y + ay * sp, ty = ay > 0 ? Math.ceil(ny) : Math.floor(ny); if (this.free(cx, ty, true) || ty === cy) p.y = ny; else p.y = cy; } };
      if (dx) tryMove(dx, 0); else if (dy) tryMove(0, dy);
      if (k.a && !this.al) { this.al = 1; const bx = Math.round(p.x), by = Math.round(p.y);
        if (this.bombs.length < p.max && !this.bombs.some(b => b.x === bx && b.y === by)) { this.bombs.push({ x: bx, y: by, t: 2.4 }); this.api.snd("bombSet"); } }
      if (!k.a) this.al = 0;
      this.bombs.forEach(b => { b.t -= dt; if (Math.random() < dt * 12) this.fx.push({ x: this.ox + b.x * 50 + 35, y: b.y * 50 + 7, vx: rnd(-30, 30), vy: rnd(-60, -20), g: 120, t: .3, T: .3, r: 1.8, col: pick(["#FFE38A", "#FF9F40", "#fff"]) }); });
      if (this.bombs.length && Math.random() < dt * 4) this.api.snd("fuse");
      this.bombs.filter(b => b.t <= 0).forEach(b => this.explode(b));
      this.fl.forEach(f => f.t -= dt); this.fl = this.fl.filter(f => f.t > 0); this.fx = parts(this.fx, dt);
      const pk = Math.round(p.x) + "," + Math.round(p.y);
      if (this.shown[pk] && this.items[pk] && this.items[pk] !== "taken") { const it = this.items[pk];
        if (it === "fire") { p.range++; this.api.toast("🔥 Bom nổ xa hơn!"); } else if (it === "bomb") { p.max++; this.api.toast("💣 Đặt thêm được 1 bom!"); } else { p.sp = Math.min(5.5, p.sp + .7); this.api.toast("⚡ Chạy nhanh hơn!"); }
        this.items[pk] = "taken"; this.api.snd("item"); this.api.score(100); }
      if (!p.inv && this.fl.some(f => f.x === Math.round(p.x) && f.y === Math.round(p.y))) this.die();
      this.en.forEach(e => {
        if (Math.abs(e.x - e.tx) < .02 && Math.abs(e.y - e.ty) < .02) { e.x = e.tx; e.y = e.ty;
          const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => this.free(e.x + a, e.y + b));
          if (dirs.length) { let ch; if (e.smart && Math.random() < .6) { dirs.sort((u, v) => (Math.abs(e.x + u[0] - p.x) + Math.abs(e.y + u[1] - p.y)) - (Math.abs(e.x + v[0] - p.x) + Math.abs(e.y + v[1] - p.y))); ch = dirs[0]; }
            else { const same = dirs.find(([a, b]) => a === e.dx && b === e.dy); ch = same && Math.random() < .75 ? same : pick(dirs); }
            e.dx = ch[0]; e.dy = ch[1]; e.tx = e.x + ch[0]; e.ty = e.y + ch[1]; } }
        else { e.x += Math.sign(e.tx - e.x) * Math.min(e.sp * dt, Math.abs(e.tx - e.x)); e.y += Math.sign(e.ty - e.y) * Math.min(e.sp * dt, Math.abs(e.ty - e.y)); }
        if (this.fl.some(f => f.x === Math.round(e.x) && f.y === Math.round(e.y))) { e.dead = 1; this.api.score(200); this.api.snd("enemyDie"); burst(this.fx, this.ox + e.x * 50 + 25, e.y * 50 + 25, 14, [`hsl(${e.hue},90%,70%)`, "#fff"], 160, 200, 3, .6); }
        if (!p.inv && Math.abs(e.x - p.x) < .6 && Math.abs(e.y - p.y) < .6) this.die(); });
      this.en = this.en.filter(e => !e.dead);
      if (!this.en.length && this.shown[this.exit] && pk === this.exit) { this.api.score(500 + this.lv * 100); this.lv++; this.api.snd("level"); this.api.next("🚪 Qua màn! Màn " + this.lv); this.build(); }
      else if (!this.en.length && !this.told) { this.told = 1; this.api.toast(this.shown[this.exit] ? "Hết quái! Chạy vào cửa 🚪" : "Hết quái! Cửa đang giấu dưới một bức tường gạch 🚪"); }
    },
    explode(b) {
      this.bombs = this.bombs.filter(x => x !== b); this.api.snd("boom"); this.shake = .3;
      const add = (x, y, dir) => this.fl.push({ x, y, t: .55, dir }); add(b.x, b.y, "c");
      [[1, 0, "h"], [-1, 0, "h"], [0, 1, "v"], [0, -1, "v"]].forEach(([a, c, dir]) => { for (let i = 1; i <= this.p.range; i++) { const x = b.x + a * i, y = b.y + c * i, v = this.g[x] && this.g[x][y];
        if (v === 1) break; if (v === 2) { this.g[x][y] = 0; this.shown[x + "," + y] = 1; this.api.score(10); add(x, y, dir); burst(this.fx, this.ox + x * 50 + 25, y * 50 + 25, 12, ["#E49A5C", "#B8622C", "#6B3518"], 180, 400, 3.5, .7); if (x + "," + y === this.exit) this.api.toast("🚪 Tìm thấy cửa!"); break; }
        add(x, y, dir); const ob = this.bombs.find(o => o.x === x && o.y === y); if (ob) ob.t = Math.min(ob.t, .06); } });
    },
    die() { this.api.hurt(); this.p.x = 1; this.p.y = 1; this.p.inv = 2.2; },
    draw(c) {
      const S = this.S, B = BT, t = T0(); let ox = this.ox, oy = 0;
      if (this.shake > 0) { this.shake -= 1 / 60; ox += rnd(-4, 4); oy = rnd(-3, 3); }
      c.fillStyle = "#2E3A2A"; c.fillRect(0, 0, 800, 450); c.save(); c.translate(0, oy);
      for (let x = 0; x < this.C; x++) for (let y = 0; y < this.R; y++) { const px = ox + x * S, py = y * S, v = this.g[x][y], k = x + "," + y;
        c.drawImage(B.floor, px, py);
        if (!v && this.shown[k]) { if (k === this.exit) { c.fillStyle = "#3E2C23"; rr(c, px + 8, py + 4, 34, 42, 8); c.fill(); c.fillStyle = lin(c, px, py, px, py + 46, ["#9C6B4A", "#6B4630"]); rr(c, px + 11, py + 7, 28, 39, 6); c.fill(); c.fillStyle = "#F4C443"; c.beginPath(); c.arc(px + 33, py + 28, 3, 0, 7); c.fill(); }
          else if (this.items[k] && this.items[k] !== "taken") { const it = this.items[k], col = it === "fire" ? "#E5484D" : it === "bomb" ? "#3D5AFE" : "#F2A93B", s = 1 + Math.sin(t * 6) * .05;
            c.save(); c.translate(px + 25, py + 25); c.scale(s, s); c.fillStyle = col; rr(c, -18, -18, 36, 36, 8); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 3; c.stroke(); txt(c, it === "fire" ? "🔥" : it === "bomb" ? "💣" : "⚡", 0, 1, 20, "#fff"); c.restore(); } }
        if (v === 1) c.drawImage(B.hard, px, py); if (v === 2) c.drawImage(B.soft, px, py); }
      this.bombs.forEach(b => { const px = ox + b.x * S + 25, py = b.y * S + 28, s = 1 + Math.sin(b.t * (b.t < .8 ? 30 : 10)) * .07;
        shadow(c, px, py + 15, 15, 4, .3); c.save(); c.translate(px, py); c.scale(s, s);
        c.fillStyle = rad(c, 0, 0, 2, 17, ["#6B6B7A", "#1C1C24", "#000"], -6, -6); c.beginPath(); c.arc(0, 0, 16, 0, 7); c.fill();
        c.fillStyle = "#555"; c.fillRect(-4, -20, 8, 6); c.strokeStyle = "#C8A060"; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, -20); c.quadraticCurveTo(6, -28, 10, -22); c.stroke();
        c.fillStyle = "rgba(255,255,255,.75)"; c.beginPath(); c.ellipse(-6, -6, 5, 3, -.6, 0, 7); c.fill(); c.restore(); });
      this.fl.forEach(f => { const px = ox + f.x * S, py = f.y * S, a = clamp(f.t / .55, 0, 1), w = 40 * (.6 + a * .4);
        c.save(); c.translate(px + 25, py + 25); c.globalAlpha = Math.min(1, a * 1.6);
        const bar = (ww, hh, col) => { c.fillStyle = col; rr(c, -ww / 2, -hh / 2, ww, hh, Math.min(ww, hh) / 2); c.fill(); };
        if (f.dir === "h") { bar(50, w, "#FF6A1A"); bar(50, w * .6, "#FFC23D"); bar(50, w * .25, "#FFF6C8"); }
        else if (f.dir === "v") { bar(w, 50, "#FF6A1A"); bar(w * .6, 50, "#FFC23D"); bar(w * .25, 50, "#FFF6C8"); }
        else { c.fillStyle = rad(c, 0, 0, 2, 28, ["#FFFDE8", "#FFC23D", "#FF6A1A", "rgba(255,80,0,0)"]); c.beginPath(); c.arc(0, 0, 28, 0, 7); c.fill(); }
        c.restore(); });
      this.en.forEach(e => { const px = ox + e.x * S + 25, py = e.y * S + 22 + Math.sin(t * 4 + e.x * 2) * 3;
        shadow(c, px, e.y * S + 44, 13, 3.5, .25);
        c.fillStyle = rad(c, px, py, 2, 19, [`hsl(${e.hue},95%,82%)`, `hsl(${e.hue},85%,60%)`, `hsl(${e.hue},70%,38%)`], -6, -7); c.beginPath(); c.arc(px, py, 17, 0, 7); c.fill();
        c.strokeStyle = `hsl(${e.hue},60%,30%)`; c.lineWidth = 1.5; c.beginPath(); c.moveTo(px, py + 17); c.lineTo(px + Math.sin(t * 5) * 3, py + 25); c.stroke();
        c.fillStyle = "#fff"; c.beginPath(); c.ellipse(px - 6, py - 2, 4.5, 6, 0, 0, 7); c.ellipse(px + 6, py - 2, 4.5, 6, 0, 0, 7); c.fill();
        c.fillStyle = "#1A1A2E"; c.beginPath(); c.arc(px - 5 + (e.dx || 0) * 2, py - 1 + (e.dy || 0) * 2, 2.4, 0, 7); c.arc(px + 7 + (e.dx || 0) * 2, py - 1 + (e.dy || 0) * 2, 2.4, 0, 7); c.fill();
        c.fillStyle = "rgba(255,255,255,.6)"; c.beginPath(); c.ellipse(px - 7, py - 10, 5, 3, -.5, 0, 7); c.fill(); });
      drawParts(c, this.fx);
      const p = this.p; if (!(p.inv && Math.floor(p.inv * 10) % 2)) { const px = ox + p.x * S + 25, py = p.y * S + 24, bob = Math.abs(Math.sin(p.walk)) * 2;
        shadow(c, px, p.y * S + 45, 13, 4, .3); drawChef(c, px, py - bob, p.face, this.sk); }
      c.restore();
      c.fillStyle = "rgba(0,0,0,.45)"; rr(c, 6, 6, 196, 28, 10); c.fill(); txt(c, `🔥 ${this.p.range}   💣 ${this.p.max}   👾 ${this.en.length}`, 104, 21, 16, "#fff");
    } });

  /* ================================================================ 3. MÊ CUNG BÁNH BAO — mê cung ăn hạt (đi từng ô) */
  const MAZE = ["#############################", "#o.....#......#......#.....o#", "#.###..#.####.#.####.#..###.#", "#...........................#", "#.###.#.######.######.#.###.#", "#.....#...............#.....#", "#####.#.##.###-###.##.#.#####", "........##.#GGGGG#.##........", "#####.#.##.#######.##.#.#####", "#...........................#", "#.###.###.###.#.###.###.###.#", "#o..#...................#..o#", "###.#.#.#####.#.#####.#.#.###", "#.....#...#.......#...#.....#", "#.#######.#.#####.#.#######.#", "#...........................#", "#############################"];
  const MW = 29, MH = 17, MS = 26, MOX = 23, MOY = 4;
  let MZI = null;
  function mazeImage(w, flash) {
    return off(800, 450, c => { c.fillStyle = lin(c, 0, 0, 0, 450, ["#1B0F2E", "#0E1630"]); c.fillRect(0, 0, 800, 450);
      const wall = (x, y) => x >= 0 && x < MW && y >= 0 && y < MH && w[x][y];
      c.save(); c.translate(MOX, MOY);
      for (let x = 0; x < MW; x++) for (let y = 0; y < MH; y++) if (wall(x, y)) { const X = x * MS, Y = y * MS;
        c.fillStyle = flash ? "#FFFFFF" : lin(c, X, Y, X, Y + MS, ["#2A9D8F", "#1F7A6F"]); c.fillRect(X, Y, MS, MS); }
      c.strokeStyle = flash ? "#FFE8F4" : "#7CF2DD"; c.lineWidth = 2; c.shadowColor = "#5FF0D2"; c.shadowBlur = flash ? 0 : 8; c.beginPath();
      for (let x = 0; x < MW; x++) for (let y = 0; y < MH; y++) { if (!wall(x, y)) continue; const X = x * MS, Y = y * MS;
        if (!wall(x, y - 1)) { c.moveTo(X, Y + 1); c.lineTo(X + MS, Y + 1); } if (!wall(x, y + 1)) { c.moveTo(X, Y + MS - 1); c.lineTo(X + MS, Y + MS - 1); }
        if (!wall(x - 1, y)) { c.moveTo(X + 1, Y); c.lineTo(X + 1, Y + MS); } if (!wall(x + 1, y)) { c.moveTo(X + MS - 1, Y); c.lineTo(X + MS - 1, Y + MS); } }
      c.stroke(); c.shadowBlur = 0;
      for (let x = 0; x < MW; x++) for (let y = 0; y < MH; y++) if (wall(x, y) && !flash) { c.fillStyle = "rgba(255,255,255,.08)"; c.fillRect(x * MS + 4, y * MS + 4, MS - 8, 3); }
      c.restore(); });
  }
  const GERMS = [{ name: "Đỏ", col: "#FF4D5E", corner: [27, 0] }, { name: "Tím", col: "#B06BFF", corner: [1, 0] }, { name: "Vàng", col: "#F7D046", corner: [27, 16] }, { name: "Xanh lá", col: "#6BE36B", corner: [1, 16] }];
  const ME_SKINS = [
    { name: "Bánh bao", perk: "Cân bằng", body: ["#FFFFFF", "#FFF2DA", "#EBCB98"], line: "#D9B27A", sp: 6.2, fr: 0 },
    { name: "Bánh trôi", perk: "Đi nhanh hơn", body: ["#FFF0F5", "#FFC9DC", "#F29BB8"], line: "#E07AA0", sp: 7, fr: 0 },
    { name: "Bánh khoai", perk: "Phản công lâu hơn", body: ["#F1E2FF", "#C9A2F2", "#9466C9"], line: "#7C4DB5", sp: 6.2, fr: 2 },
    { name: "Bánh bí", perk: "Đi nhanh + phản công lâu", body: ["#FFF6D6", "#FFD27A", "#E89A2B"], line: "#C27A12", sp: 6.6, fr: 1 }];
  function drawBun(c, x, y, ang, sk, mo) {
    c.save(); c.translate(x, y);
    c.fillStyle = rad(c, 0, 0, 2, 13, sk.body, -3, -4); c.beginPath(); c.arc(0, 1, 12, 0, 7); c.fill();
    c.strokeStyle = sk.line; c.lineWidth = 1.4; c.beginPath(); for (let i = -2; i <= 2; i++) { c.moveTo(i * 2, -10); c.quadraticCurveTo(i * 3.5, -6, i * 4.5, -2); } c.stroke();
    c.fillStyle = "#E89A6A"; c.beginPath(); c.arc(0, -11, 2.2, 0, 7); c.fill();
    const fx = Math.cos(ang) * 4, fy = Math.sin(ang) * 3;
    c.fillStyle = "#3E2C23"; c.beginPath(); c.arc(fx - 4, fy + 1, 1.8, 0, 7); c.arc(fx + 4, fy + 1, 1.8, 0, 7); c.fill();
    c.fillStyle = "#B83A4B"; c.beginPath(); c.ellipse(fx, fy + 6, 3.4, mo + .5, 0, 0, 7); c.fill();
    c.fillStyle = "rgba(240,130,150,.55)"; c.beginPath(); c.arc(fx - 7, fy + 4, 2.3, 0, 7); c.arc(fx + 7, fy + 4, 2.3, 0, 7); c.fill();
    c.restore(); }
  G.push({ id: "me", name: "Mê cung bánh bao", skins: ME_SKINS, drawSkin(c, i) { c.save(); c.translate(45, 45); c.scale(2.2, 2.2); drawBun(c, 0, 0, 0, ME_SKINS[i], 1.5); c.restore(); }, icon: "🥟", tag: "ăn hạt · né vi khuẩn · phản công", keys: "⌨️ Mỗi lần bấm mũi tên = đi 1 ô (giữ phím để đi liên tục)",
    desc: "Mê cung arcade cổ điển: ăn hết hạt cơm, né 4 vi khuẩn mỗi con một tính cách, ăn bánh bao vàng để vi khuẩn sợ hãi rồi ăn ngược lại. Có trái cây thưởng!", pad: "dpad", a: null,
    init(api) { this.api = api; this.lv = api.startLevel || 1; this.sk = ME_SKINS[api.skin || 0]; this.build(); },
    build() {
      this.w = []; this.dots = {}; this.door = null;
      MAZE.forEach((row, y) => [...row].forEach((ch, x) => { (this.w[x] = this.w[x] || [])[y] = ch === "#"; if (ch === ".") this.dots[x + "," + y] = 1; if (ch === "o") this.dots[x + "," + y] = 2; if (ch === "-") this.door = [x, y]; }));
      ["14,9", "13,9", "15,9"].forEach(k => delete this.dots[k]);
      MZI = MZI || { n: mazeImage(this.w, false), f: mazeImage(this.w, true) };
      this.total = Object.keys(this.dots).length; this.left = this.total; this.eatenN = 0; this.fruit = null; this.pop = [];
      this.resetPos();
    },
    resetPos() {
      const d = this.api.diff;
      this.p = { x: 14, y: 9, tx: 14, ty: 9, dx: 0, dy: 0, face: [1, 0], mouth: 0, dying: 0, q: null };
      this.ghosts = GERMS.slice(0, Math.min(4, 2 + d + (this.lv > 2 ? 1 : 0))).map((g, i) => ({ ...g, x: i === 0 ? 14 : 12 + i, y: i === 0 ? 5 : 7, tx: i === 0 ? 14 : 12 + i, ty: i === 0 ? 5 : 7, dx: -1, dy: 0, state: i === 0 ? "out" : "home", release: [0, 3, 7, 11][i] / (1 + d * .25), fright: 0 }));
      this.mode = "scatter"; this.modeT = 7; this.fright = 0; this.combo = 0; this.ready = 1.6; this.flash = 0; this.api.snd("ready");
    },
    open(x, y, ghost, g) { x = (x + MW) % MW; if (y < 0 || y >= MH) return false; if (this.w[x][y]) return false;
      if (this.door && x === this.door[0] && y === this.door[1]) return !!ghost && g && (g.state === "leaving" || g.state === "eyes");
      if (MAZE[y][x] === "G") return !!ghost; return true; },
    update(dt, k) {
      if (this.flash) { this.flash -= dt; if (this.flash <= 0) { this.lv++; this.api.next("🍚 Sạch bóng! Màn " + this.lv); this.build(); } return; }
      if (this.ready > 0) { this.ready -= dt; return; }
      const p = this.p, d = this.api.diff;
      if (p.dying) { p.dying -= dt; if (p.dying <= 0) { this.api.hurt(true); this.resetPos(); } return; }
      const want = k.left ? [-1, 0] : k.right ? [1, 0] : k.up ? [0, -1] : k.down ? [0, 1] : null, wk = want ? want.join() : null;
      if (want && wk !== this.prevWant) p.q = want;          /* mỗi lần bấm = 1 bước */
      this.prevWant = wk;
      if (p.x === p.tx && p.y === p.ty) {
        let dir = null;
        if (p.q && this.open(p.x + p.q[0], p.y + p.q[1])) { dir = p.q; p.q = null; }
        else if (want && this.held > .22 && this.open(p.x + want[0], p.y + want[1])) dir = want;   /* giữ phím → đi liên tục */
        if (p.q && !this.open(p.x + p.q[0], p.y + p.q[1]) && !want) p.q = null;
        if (dir) { p.tx = p.x + dir[0]; p.ty = p.y + dir[1]; p.dx = dir[0]; p.dy = dir[1]; p.face = dir; } else { p.dx = p.dy = 0; }
      } else if (p.q && p.q[0] === -p.dx && p.q[1] === -p.dy) { p.tx -= p.dx; p.ty -= p.dy; p.dx = p.q[0]; p.dy = p.q[1]; p.face = p.q; p.q = null; }
      this.held = want ? (this.held || 0) + dt : 0;
      const step = (o, s) => { o.x += Math.sign(o.tx - o.x) * Math.min(s, Math.abs(o.tx - o.x)); o.y += Math.sign(o.ty - o.y) * Math.min(s, Math.abs(o.ty - o.y));
        if (Math.abs(o.x - o.tx) < 1e-4) o.x = o.tx; if (Math.abs(o.y - o.ty) < 1e-4) o.y = o.ty;
        if (o.x === o.tx && (o.tx < 0 || o.tx >= MW)) { o.tx = o.x = (o.tx + MW) % MW; } };
      if (p.dx || p.dy) { step(p, (this.sk.sp + Math.min(this.lv, 6) * .15) * dt); p.mouth += dt * 18; }
      const key = ((Math.round(p.x) + MW) % MW) + "," + Math.round(p.y);
      if (this.dots[key]) { const big = this.dots[key] === 2; delete this.dots[key]; this.left--; this.eatenN++;
        if (big) { this.fright = Math.max(2, 7 - d * 1.2 - Math.min(this.lv, 10) * .3) + this.sk.fr; this.combo = 0; this.ghosts.forEach(g => { if (g.state === "out") { g.fright = 1; if (g.x !== g.tx || g.y !== g.ty) { g.tx -= g.dx; g.ty -= g.dy; } g.dx *= -1; g.dy *= -1; } }); this.api.snd("power"); this.api.score(50); }
        else { this.api.score(10); this.api.snd("waka"); }
        if ((this.eatenN === 70 || this.eatenN === 170) && !this.fruit) this.fruit = { t: 9, kind: pick(["🍒", "🍓", "🍊", "🍎", "🍇"]) };
        if (this.left <= 0) { this.flash = 2; this.api.score(800 + this.lv * 200); this.api.snd("level"); return; } }
      if (this.fruit) { this.fruit.t -= dt; if (this.fruit.t <= 0) this.fruit = null; else if (Math.abs(p.x - 14) < .5 && p.y === 9) { const v = 100 * (this.lv + 2); this.api.score(v); this.pop.push({ x: 14, y: 9, t: 1.2, txt: v }); this.api.snd("fruit"); this.fruit = null; } }
      if (this.fright) { this.fright -= dt; if (this.fright <= 0) { this.fright = 0; this.ghosts.forEach(g => g.fright = 0); } }
      else { this.modeT -= dt; if (this.modeT <= 0) { this.mode = this.mode === "scatter" ? "chase" : "scatter"; this.modeT = this.mode === "scatter" ? Math.max(3, 7 - d) : 20 + d * 3; this.ghosts.forEach(g => { if (g.state === "out") { if (g.x !== g.tx || g.y !== g.ty) { g.tx -= g.dx; g.ty -= g.dy; } g.dx *= -1; g.dy *= -1; } }); } }
      window.E7Audio && E7Audio.siren(this.fright ? 2.2 : 1 + (1 - this.left / this.total));
      const red = this.ghosts[0];
      this.ghosts.forEach((g, gi) => {
        if (g.state === "home") { g.release -= dt; g.y = 7 + Math.sin(T0() * 6 + gi) * .15; if (g.release <= 0) { g.state = "leaving"; g.x = Math.round(g.x); g.y = 7; g.tx = g.x; g.ty = 7; } return; }
        let gs = (4.3 + d * .45 + Math.min(this.lv, 6) * .15) * dt;
        if (g.state === "eyes") gs = 11 * dt; else if (g.fright) gs = 2.6 * dt; else if (Math.round(g.y) === 7 && (g.x < 5 || g.x > 23)) gs *= .55;
        if (g.x === g.tx && g.y === g.ty) {
          if (g.state === "leaving") { if (g.x !== 14) { g.tx = g.x + Math.sign(14 - g.x); g.ty = g.y; } else if (g.y > 5) { g.ty = g.y - 1; } else { g.state = "out"; g.dx = -1; g.dy = 0; } }
          else if (g.state === "eyes") { if (g.x === 14 && g.y === 7) { g.state = "leaving"; g.fright = 0; } else if (g.x === 14 && (g.y === 5 || g.y === 6)) { g.tx = 14; g.ty = g.y + 1; } }
          if ((g.state === "out" || g.state === "eyes") && g.x === g.tx && g.y === g.ty) {
            let target;
            if (g.state === "eyes") target = [14, 5];
            else if (this.mode === "scatter") target = g.corner;
            else if (gi === 0) target = [p.x, p.y];
            else if (gi === 1) target = [p.x + p.face[0] * 4, p.y + p.face[1] * 4];
            else if (gi === 2) { const a = [p.x + p.face[0] * 2, p.y + p.face[1] * 2]; target = [a[0] * 2 - red.x, a[1] * 2 - red.y]; }
            else target = Math.hypot(g.x - p.x, g.y - p.y) > 8 ? [p.x, p.y] : g.corner;
            let dirs = [[0, -1], [-1, 0], [0, 1], [1, 0]].filter(([a, b]) => this.open(g.x + a, g.y + b, true, g) && !(a === -g.dx && b === -g.dy) && !(g.state === "out" && this.door && g.x + a === this.door[0] && g.y + b === this.door[1]));
            if (!dirs.length) dirs = [[-g.dx, -g.dy]];
            const ch = g.fright && g.state === "out" ? pick(dirs) : dirs.reduce((best, dd) => { const dist = Math.hypot(g.x + dd[0] - target[0], g.y + dd[1] - target[1]); return !best || dist < best[1] ? [dd, dist] : best; }, null)[0];
            g.dx = ch[0]; g.dy = ch[1]; g.tx = g.x + ch[0]; g.ty = g.y + ch[1]; }
        }
        step(g, gs);
        const gx = (g.x + MW) % MW;
        if (g.state === "out" && Math.abs(gx - p.x) < .6 && Math.abs(g.y - p.y) < .6) {
          if (g.fright) { this.combo++; const v = 200 * Math.pow(2, this.combo - 1); this.api.score(v); this.pop.push({ x: g.x, y: g.y, t: 1, txt: v }); g.state = "eyes"; g.fright = 0; this.api.snd("eatGhost"); }
          else { p.dying = 1.6; this.api.snd("pacDie"); } } });
      this.pop.forEach(o => o.t -= dt); this.pop = this.pop.filter(o => o.t > 0);
    },
    draw(c) {
      const t = T0(); c.drawImage(this.flash && Math.floor(this.flash * 6) % 2 ? MZI.f : MZI.n, 0, 0);
      c.save(); c.translate(MOX, MOY); const S = MS, h = S / 2;
      if (this.door) { c.fillStyle = "#FFB8DE"; c.fillRect(this.door[0] * S, this.door[1] * S + h - 2, S, 4); }
      Object.keys(this.dots).forEach(kk => { const [x, y] = kk.split(",").map(Number);
        if (this.dots[kk] === 2) { const s = 1 + Math.sin(t * 6) * .12; c.save(); c.translate(x * S + h, y * S + h); c.scale(s, s);
          c.fillStyle = rad(c, 0, 0, 1, 10, ["#FFF6D8", "#FFD27A", "#E8A040"], -2, -3); c.beginPath(); c.arc(0, 1, 9, Math.PI, 0); c.quadraticCurveTo(9, 9, 0, 9); c.quadraticCurveTo(-9, 9, -9, 1); c.fill();
          c.strokeStyle = "#C98A3A"; c.lineWidth = 1; c.beginPath(); c.moveTo(-3, -6); c.lineTo(0, -1); c.lineTo(3, -6); c.stroke(); c.restore(); }
        else { c.fillStyle = "#FFF3DA"; c.beginPath(); c.ellipse(x * S + h, y * S + h, 2.2, 3.2, .6, 0, 7); c.fill(); } });
      if (this.fruit) { c.font = "22px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji'"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(this.fruit.kind, 14 * S + h, 9 * S + h); }
      if (!this.flash) this.ghosts.forEach(g => { const x = g.x * S + h, y = g.y * S + h; const blink = g.fright && this.fright < 2 && Math.floor(t * 8) % 2;
        if (g.state !== "eyes") { const col = g.fright ? (blink ? "#F0F0FF" : "#7D8CC4") : g.col;
          c.fillStyle = rad(c, x, y, 1, 14, [shade(col.length === 7 ? col : "#7D8CC4", 50), col, shade(col.length === 7 ? col : "#7D8CC4", -60)], -3, -4);
          c.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + t * 1.5, r = 11 + (i % 2 ? 2.5 : 0) + Math.sin(t * 6 + i) * .6; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); c.fill(); }
        if (g.fright && g.state !== "eyes") { c.strokeStyle = blink ? "#E5484D" : "#fff"; c.lineWidth = 1.5; [-4.5, 4.5].forEach(ex => { c.beginPath(); for (let a = 0; a < 9; a += .5) c.lineTo(x + ex + Math.cos(a + t * 8) * a * .35, y - 2 + Math.sin(a + t * 8) * a * .35); c.stroke(); });
          c.beginPath(); c.moveTo(x - 5, y + 5); c.quadraticCurveTo(x, y + 2, x + 5, y + 5); c.stroke(); }
        else { const ex = g.dx * 1.8, ey = g.dy * 1.8; c.fillStyle = "#fff"; c.beginPath(); c.ellipse(x - 4.5, y - 2, 3.6, 4.4, 0, 0, 7); c.ellipse(x + 4.5, y - 2, 3.6, 4.4, 0, 0, 7); c.fill();
          c.fillStyle = "#14112A"; c.beginPath(); c.arc(x - 4.5 + ex, y - 2 + ey, 1.9, 0, 7); c.arc(x + 4.5 + ex, y - 2 + ey, 1.9, 0, 7); c.fill();
          if (g.state !== "eyes") { c.strokeStyle = "#14112A"; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - 8, y - 8); c.lineTo(x - 2, y - 6); c.moveTo(x + 8, y - 8); c.lineTo(x + 2, y - 6); c.stroke(); } } });
      const p = this.p; if (!this.flash) { const x = p.x * S + h, y = p.y * S + h, ang = Math.atan2(p.face[1], p.face[0]);
        c.save(); c.translate(x, y); if (p.dying) { const kk = 1 - p.dying / 1.6; c.rotate(kk * 8); c.scale(1 - kk, 1 - kk); }
        drawBun(c, 0, 0, ang, this.sk, (p.dx || p.dy) ? (Math.sin(p.mouth) + 1) * 2.2 : 1); c.restore(); }
      this.pop.forEach(o => txt(c, String(o.txt), o.x * S + h, o.y * S + h - (1 - o.t) * 12, 14, "#FFE14D"));
      c.restore();
      if (this.ready > 0) txt(c, "SẴN SÀNG!", 14 * MS + MOX + 13, 9 * MS + MOY + 13, 22, "#FFE14D");
      txt(c, "Màn " + this.lv, 776, 14, 13, "#9FE8D8", "right");
    } });

  /* ================================================================ 4. ĐUA XE ĐƯỜNG PHỐ */
  let ROAD = null;
  const XE_SKINS = [{ name: "Thể thao đỏ", perk: "Cân bằng", col: "#E5302B" }, { name: "Xanh tia chớp", perk: "Chuyển làn nhanh hơn", col: "#2F86E0", lane: 18 }, { name: "Taxi vàng", perk: "Xe chắc: mất ít năng lượng hơn", col: "#F2C14E", tough: 1 }, { name: "Đen bóng", perk: "Nhặt sao được điểm gấp đôi", col: "#30343F", star: 2 }];
  G.push({ id: "xe", name: "Đua xe đường phố", skins: XE_SKINS, drawSkin(c, i) { c.save(); c.translate(45, 46); c.scale(.8, .8); this.car(c, 0, 0, XE_SKINS[i].col, true, false, 0); c.restore(); }, icon: "🏎️", tag: "chuyển làn · nhặt sao · về đích", keys: "⌨️ Mỗi lần bấm ← → = chuyển 1 làn",
    desc: "Lái xe trên đường cao tốc: chuyển làn để lách xe và xe tải, nhặt sao ⭐ và xăng ⛽, vượt qua từng chặng.", pad: "lr", a: null,
    init(api) { this.api = api; this.lv = api.startLevel || 1; this.sk = XE_SKINS[api.skin || 0]; this.lvStart = 0; this.lane = 1; this.px = 355; this.inv = 1.5; this.obs = []; this.dist = 0; this.scroll = 0; this.spawn = 1; this.fx = []; this.sp = 0; this.tilt = 0;
      ROAD = ROAD || off(360, 120, c => { c.fillStyle = "#4A4E57"; c.fillRect(0, 0, 360, 120); for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(${Math.random() < .5 ? "255,255,255" : "0,0,0"},${rnd(.03, .09)})`; c.fillRect(rnd(0, 360), rnd(0, 120), 2, 2); } });
      this.side = [...Array(14)].map((_, i) => ({ s: i % 2, y: i * 70, k: pick(["tree", "bush", "tree"]) })); },
    update(dt, k) {
      const d = this.api.diff; this.sp += ((300 + d * 60 + Math.min(this.lv, 10) * 25) - this.sp) * Math.min(1, dt * 1.5); const sp = this.sp;
      const dir = k.left ? -1 : k.right ? 1 : 0; if (dir && dir !== this.lastDir) { const nl = clamp(this.lane + dir, 0, 3); if (nl !== this.lane) { this.lane = nl; this.api.snd("skid"); } } this.lastDir = dir;
      const tx = 265 + this.lane * 90; this.tilt = (tx - this.px) / 90; this.px += (tx - this.px) * Math.min(1, dt * (this.sk.lane || 12));
      this.inv = Math.max(0, this.inv - dt); this.scroll = (this.scroll + sp * dt) % 120; this.dist += sp * dt / 10;
      this.side.forEach(s => { s.y += sp * dt; if (s.y > 500) s.y -= 980; });
      window.E7Audio && E7Audio.engine(sp);
      this.spawn -= dt;
      if (this.spawn <= 0) { this.spawn = clamp(1.05 - d * .17 - this.lv * .04, .38, 2);
        const lanes = [0, 1, 2, 3].sort(() => Math.random() - .5), n = Math.random() < .25 + d * .1 ? 2 : 1;
        for (let i = 0; i < n; i++) { const x = 265 + lanes[i] * 90; if (Math.random() < .18) this.obs.push({ x, y: -40, t: Math.random() < .6 ? "star" : "fuel" }); else this.obs.push({ x, y: -80, t: "car", v: rnd(70, 150), col: pick(["#3D9BF0", "#2FBF94", "#8B6CF0", "#F2C14E", "#F5F5F5", "#30343F"]), truck: Math.random() < .2 }); } }
      this.obs.forEach(o => { o.y += (sp - (o.v || 0)) * dt; const h = o.t === "car" ? (o.truck ? 60 : 42) : 18;
        if (Math.abs(o.x - this.px) < (o.t === "car" ? 40 : 30) && Math.abs(o.y - 370) < h + 26) {
          if (o.t === "star") { o.gone = 1; this.api.score(100 * (this.sk.star || 1)); this.api.snd("star"); burst(this.fx, o.x, o.y, 10, ["#FFE14D", "#fff"], 140, 0, 3, .4); }
          else if (o.t === "fuel") { o.gone = 1; this.api.score(50); this.api.snd("item"); }
          else if (!this.inv) { this.api.hurt(true, this.sk.tough ? .5 : 1); this.api.snd("crash"); this.inv = 2; this.sp *= .4; burst(this.fx, this.px, 360, 22, ["#FFB13D", "#FF5A1F", "#666", "#ddd"], 220, 0, 4, .8); this.obs.forEach(x => { if (x.y > 180) x.gone = 1; }); } } });
      this.obs = this.obs.filter(o => o.y < 540 && !o.gone); this.fx = parts(this.fx, dt);
      this.api.score(sp * dt / 25);
      if (this.dist - this.lvStart > 1500) { this.lvStart = this.dist; this.lv++; this.api.score(300); this.api.snd("level"); this.api.next("🏁 Qua chặng " + (this.lv - 1) + "!"); }
    },
    car(c, x, y, col, me, truck, tilt) {
      const L = truck ? 120 : 84, W = truck ? 54 : 48; c.save(); c.translate(x, y); if (tilt) c.rotate(tilt * .12);
      c.fillStyle = "rgba(0,0,0,.3)"; rr(c, -W / 2 + 4, -L / 2 + 6, W, L, 12); c.fill();
      c.fillStyle = "#151515"; [[-W / 2 - 3, -L / 2 + 12], [W / 2 - 5, -L / 2 + 12], [-W / 2 - 3, L / 2 - 30], [W / 2 - 5, L / 2 - 30]].forEach(([a, b]) => { rr(c, a, b, 8, 18, 3); c.fill(); });
      c.fillStyle = lin(c, -W / 2, 0, W / 2, 0, [shade(col, -35), shade(col, 25), col, shade(col, -40)]); rr(c, -W / 2, -L / 2, W, L, truck ? 8 : 14); c.fill();
      if (truck) { c.fillStyle = lin(c, -W / 2, 0, W / 2, 0, ["#ccc", "#fff", "#bbb"]); rr(c, -W / 2 + 2, me ? -L / 2 + 4 : -L / 2 + 34, W - 4, L - 38, 4); c.fill(); }
      const fr = me ? -1 : 1, wy = fr < 0 ? -L / 2 + 14 : L / 2 - 30, ry = fr < 0 ? L / 2 - 22 : -L / 2 + 10;
      c.fillStyle = lin(c, 0, wy, 0, wy + 16, ["#1B2838", "#4D6A8A"]); rr(c, -W / 2 + 6, wy, W - 12, 16, 5); c.fill();
      c.fillStyle = "#22303F"; rr(c, -W / 2 + 7, ry, W - 14, 10, 4); c.fill();
      c.fillStyle = "rgba(255,255,255,.35)"; rr(c, -W / 2 + 9, wy + 2, 10, 5, 2); c.fill();
      c.fillStyle = me ? "#FFF6C8" : "#FF4040"; c.fillRect(-W / 2 + 4, fr < 0 ? -L / 2 + 1 : L / 2 - 4, 9, 3); c.fillRect(W / 2 - 13, fr < 0 ? -L / 2 + 1 : L / 2 - 4, 9, 3);
      if (me) { c.fillStyle = "#fff"; c.fillRect(-3, -L / 2 + 2, 6, L - 4); c.fillStyle = "rgba(255,240,180,.16)"; c.beginPath(); c.moveTo(-W / 2, -L / 2); c.lineTo(-W, -L / 2 - 90); c.lineTo(W, -L / 2 - 90); c.lineTo(W / 2, -L / 2); c.fill(); }
      c.restore();
    },
    draw(c) {
      const sc = this.scroll;
      c.fillStyle = "#6FAE4E"; c.fillRect(0, 0, 800, 450); c.fillStyle = "#64A245"; for (let y = -120 + sc; y < 450; y += 120) { c.fillRect(0, y, 210, 60); c.fillRect(590, y + 60, 210, 60); }
      for (let y = -120 + sc; y < 450; y += 120) c.drawImage(ROAD, 220, y);
      for (let y = -40 + sc % 40; y < 450; y += 40) { const a = Math.floor((y - sc) / 40) % 2; c.fillStyle = a ? "#E5484D" : "#fff"; c.fillRect(210, y, 10, 20); c.fillRect(580, y, 10, 20); c.fillStyle = a ? "#fff" : "#E5484D"; c.fillRect(210, y + 20, 10, 20); c.fillRect(580, y + 20, 10, 20); }
      c.fillStyle = "#F4E9C9"; for (let l = 1; l < 4; l++) for (let y = -120 + sc; y < 450; y += 60) c.fillRect(220 + l * 90 - 3, y, 6, 30);
      this.side.forEach(s => { const x = s.s ? 690 : 110, y = s.y, r = s.k === "tree" ? 32 : 18;
        shadow(c, x + 8, y + 10, r + 2, r * .8, .25);
        c.fillStyle = rad(c, x, y, 3, r + 2, s.k === "tree" ? ["#8FD16A", "#4E9A36", "#2E6B22"] : ["#A6DB7E", "#5FA843", "#3D7A2C"], -8, -8); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); });
      this.obs.forEach(o => { if (o.t === "star") { const s = 1 + Math.sin(T0() * 8) * .1; c.save(); c.translate(o.x, o.y); c.scale(s, s); c.fillStyle = "#FFD34D"; c.strokeStyle = "#C98A0E"; c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 7 : 16, a = i / 10 * Math.PI * 2 - Math.PI / 2; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.stroke(); c.restore(); }
        else if (o.t === "fuel") { c.fillStyle = "#E5484D"; rr(c, o.x - 13, o.y - 16, 26, 32, 5); c.fill(); c.strokeStyle = "#8E1B1E"; c.lineWidth = 2; c.stroke(); c.fillStyle = "#fff"; c.fillRect(o.x - 7, o.y - 7, 14, 10); c.fillStyle = "#333"; c.fillRect(o.x + 6, o.y - 20, 6, 6); }
        else this.car(c, o.x, o.y, o.col, false, o.truck); });
      if (!(this.inv && Math.floor(this.inv * 10) % 2)) this.car(c, this.px, 370, this.sk.col, true, false, this.tilt);
      drawParts(c, this.fx);
      c.fillStyle = "rgba(0,0,0,.5)"; rr(c, 10, 10, 220, 52, 12); c.fill(); txt(c, Math.floor(this.sp / 3) + " km/h", 22, 26, 18, "#fff", "left"); txt(c, `🛣️ ${Math.floor(this.dist)} m · chặng ${this.lv}`, 22, 47, 14, "#FFE14D", "left");
    } });

  /* ================================================================ 5. CHIM CÁNH CỤT PHIÊU LƯU */
  const CUT_SKINS = [{ name: "Khăn hồng", perk: "Cân bằng", scarf: "#E5487A" }, { name: "Mũ len xanh", perk: "Nhảy cao hơn", scarf: "#3D9BF0", hat: "#3D9BF0", jump: 1.1 },
    { name: "Nơ vàng", perk: "Cá được điểm gấp đôi", scarf: "#F2C14E", bow: 1, fish: 2 }, { name: "Kính râm", perk: "Bất tử lâu hơn khi va chạm", scarf: "#2FBF94", shades: 1, inv: 3.5 }];
  function drawPeng(c, x, y, sk, rot, w, flap) {
    c.save(); c.translate(x, y); c.rotate(rot);
    c.fillStyle = "#F2994A"; c.beginPath(); c.ellipse(-7 + w, 18, 7, 3, 0, 0, 7); c.ellipse(7 - w, 18, 7, 3, 0, 0, 7); c.fill();
    c.fillStyle = rad(c, 0, 0, 3, 24, ["#4A5670", "#232A3A", "#141821"], -6, -8); c.beginPath(); c.ellipse(0, 0, 17, 21, 0, 0, 7); c.fill();
    c.fillStyle = lin(c, 0, -10, 0, 20, ["#FFFFFF", "#E5EEF5"]); c.beginPath(); c.ellipse(4, 4, 11, 15, 0, 0, 7); c.fill();
    c.fillStyle = "#F7C948"; c.beginPath(); c.ellipse(9, -9, 6, 3, .3, 0, 7); c.fill();
    c.fillStyle = "#1E2533"; c.beginPath(); c.ellipse(-14, 2, 5, 12, flap, 0, 7); c.fill();
    if (sk.shades) { c.fillStyle = "#111"; rr(c, 2, -15, 12, 7, 3); c.fill(); c.fillRect(-4, -13, 7, 2); }
    else { c.fillStyle = "#fff"; c.beginPath(); c.arc(7, -11, 4.2, 0, 7); c.fill(); c.fillStyle = "#111"; c.beginPath(); c.arc(8.2, -11, 2.2, 0, 7); c.fill(); }
    c.fillStyle = "#F2994A"; c.beginPath(); c.moveTo(12, -7); c.lineTo(23, -4); c.lineTo(12, -1); c.fill();
    c.fillStyle = sk.scarf; rr(c, -12, -6, 24, 5, 2); c.fill(); c.fillRect(-16, -5, 6, 12);
    if (sk.hat) { c.fillStyle = sk.hat; c.beginPath(); c.ellipse(0, -16, 14, 9, 0, Math.PI, 0); c.fill(); c.fillStyle = "#fff"; c.fillRect(-14, -17, 28, 4); c.beginPath(); c.arc(0, -26, 4, 0, 7); c.fill(); }
    if (sk.bow) { c.fillStyle = "#F2C14E"; c.beginPath(); c.moveTo(-2, -20); c.lineTo(-12, -26); c.lineTo(-12, -14); c.closePath(); c.moveTo(2, -20); c.lineTo(12, -26); c.lineTo(12, -14); c.closePath(); c.fill(); }
    c.restore(); }
  G.push({ id: "cut", name: "Chim cánh cụt phiêu lưu", skins: CUT_SKINS, drawSkin(c, i) { c.save(); c.translate(45, 46); c.scale(1.4, 1.4); drawPeng(c, 0, 0, CUT_SKINS[i], 0, 0, -.3); c.restore(); }, icon: "🐧", tag: "nhảy đôi · bắt cá · né khe nứt", keys: "⌨️ Space / ↑ hoặc chạm màn hình để nhảy (nhảy được 2 lần)",
    desc: "Chạy trên băng Nam Cực: nhảy qua khe nứt, khối băng, hải cẩu và người tuyết, bắt cá 🐟 để ghi điểm.", pad: "none", a: "Nhảy",
    init(api) { this.api = api; this.lv = api.startLevel || 1; this.sk = CUT_SKINS[api.skin || 0]; this.lvStart = 0; this.p = { y: 330, vy: 0, jumps: 0, inv: 1.5, rot: 0 }; this.obs = []; this.next = 1.2; this.bg = 0; this.dist = 0; this.fx = []; this.snow = [...Array(50)].map(() => ({ x: rnd(0, 800), y: rnd(0, 450), r: rnd(1, 3), v: rnd(20, 60) })); },
    update(dt, k) {
      const d = this.api.diff, sp = 280 + d * 55 + Math.min(this.lv, 10) * 25, p = this.p, G0 = 360;
      this.bg += sp * dt; this.dist += sp * dt / 12;
      if (k.a || k.up) { if (!this.jl && p.jumps < 2) { p.vy = (p.jumps ? -560 : -650) * (this.sk.jump || 1); p.jumps++; this.api.snd(p.jumps === 2 ? "hop2" : "hop"); if (p.jumps === 2) burst(this.fx, 160, p.y + 30, 8, ["#fff", "#D6ECF7"], 90, 0, 2.5, .4); } this.jl = 1; } else this.jl = 0;
      const py0 = p.y; p.vy += 1800 * dt; p.y += p.vy * dt; p.inv = Math.max(0, p.inv - dt); p.rot = p.jumps === 2 ? p.rot + dt * 12 : 0;
      const overGap = this.obs.some(o => o.t === "gap" && o.x < 148 && o.x + o.w > 172);
      if (!overGap && p.vy >= 0 && p.y >= G0 - 30 && py0 <= G0 - 28) { if (p.jumps) burst(this.fx, 160, G0, 6, ["#fff", "#E3F2FB"], 70, 0, 2.5, .3); p.y = G0 - 30; p.vy = 0; p.jumps = 0; }
      if (p.y > 470) { this.api.hurt(true); this.api.snd("splash"); p.y = 150; p.vy = 0; p.inv = 2; this.obs = this.obs.filter(o => o.x > 520); }
      this.next -= dt;
      if (this.next <= 0) { const r = Math.random(), gapW = 70 + d * 15;
        if (r < .35) this.obs.push({ t: "gap", x: 820, w: gapW }); else if (r < .7) this.obs.push({ t: pick(["ice", "snow", "ice"]), x: 820, w: 42 }); else this.obs.push({ t: "seal", x: 820, w: 50 });
        if (Math.random() < .75) { const fy = rnd(170, 300), n = ri(1, 4); for (let i = 0; i < n; i++) this.obs.push({ t: "fish", x: 900 + i * 36, y: fy - Math.sin(i / Math.max(1, n - 1) * Math.PI) * 30, w: 30 }); }
        this.next = clamp(rnd(1.0, 1.8) - d * .15 - this.lv * .05, .55, 2); }
      this.obs.forEach(o => { o.x -= sp * dt;
        if (o.t === "fish" && Math.abs(o.x - 160) < 26 && Math.abs(o.y - (p.y + 15)) < 32) { o.gone = 1; this.api.score(30 * (this.sk.fish || 1)); this.api.snd("fish"); burst(this.fx, o.x, o.y, 6, ["#7FD4FF", "#fff"], 80, 0, 2, .3); }
        const hgt = o.t === "snow" ? 64 : o.t === "seal" ? 36 : 44;
        if ((o.t === "ice" || o.t === "snow" || o.t === "seal") && !p.inv && o.x < 174 && o.x + o.w > 146 && p.y + 30 > G0 - hgt) { this.api.hurt(true); this.api.snd("bump"); p.inv = this.sk.inv || 2; o.gone = 1; burst(this.fx, o.x + 20, G0 - 30, 14, ["#fff", "#BDE3F5", "#8FC9E5"], 160, 300, 3, .6); } });
      this.obs = this.obs.filter(o => o.x > -150 && !o.gone); this.fx = parts(this.fx, dt);
      this.snow.forEach(s => { s.y += s.v * dt; s.x -= (sp * .15 + 10) * dt; if (s.y > 450) s.y = -5; if (s.x < -5) s.x = 805; });
      this.api.score(sp * dt / 25);
      if (this.dist - this.lvStart > 1200) { this.lvStart = this.dist; this.lv++; this.api.score(300); this.api.snd("level"); this.api.next("🧊 Chặng " + this.lv + "!"); }
    },
    draw(c) {
      const t = T0();
      c.fillStyle = lin(c, 0, 0, 0, 360, ["#0F2A4A", "#2E6A9E", "#9FD3EE", "#E9F6FC"]); c.fillRect(0, 0, 800, 360);
      c.globalAlpha = .35; for (let i = 0; i < 3; i++) { c.fillStyle = lin(c, 0, 30, 800, 30, ["rgba(80,255,180,0)", i % 2 ? "#6CFFC0" : "#7AA8FF", "rgba(80,255,180,0)"]); c.beginPath(); c.moveTo(0, 60 + i * 25); for (let x = 0; x <= 800; x += 40) c.lineTo(x, 60 + i * 25 + Math.sin(x / 90 + t + i) * 18); c.lineTo(800, 110 + i * 25); c.lineTo(0, 110 + i * 25); c.fill(); } c.globalAlpha = 1;
      for (let i = -1; i < 5; i++) { const x = i * 260 - (this.bg * .15) % 260; c.fillStyle = lin(c, x, 170, x + 260, 360, ["#F2FAFF", "#B9DCEF"]); c.beginPath(); c.moveTo(x, 360); c.lineTo(x + 70, 220); c.lineTo(x + 120, 250); c.lineTo(x + 170, 180); c.lineTo(x + 260, 360); c.fill(); }
      for (let i = -1; i < 7; i++) { const x = i * 150 - (this.bg * .45) % 150; c.fillStyle = "#D2EAF7"; c.beginPath(); c.moveTo(x, 360); c.lineTo(x + 40, 310); c.lineTo(x + 90, 325); c.lineTo(x + 150, 360); c.fill(); }
      c.fillStyle = lin(c, 0, 360, 0, 450, ["#FFFFFF", "#DDEFF8"]); c.fillRect(0, 360, 800, 90); c.fillStyle = "#BCDDEE"; c.fillRect(0, 360, 800, 4);
      this.obs.forEach(o => { if (o.t !== "gap") return; c.fillStyle = lin(c, 0, 360, 0, 450, ["#1E5F8C", "#0B2E4A"]); c.fillRect(o.x, 362, o.w, 88);
        c.fillStyle = "rgba(255,255,255,.35)"; for (let i = 0; i < 3; i++) c.fillRect(o.x + 6 + ((t * 40 + i * 25) % Math.max(1, o.w - 20)), 395 + i * 14, 14, 2);
        c.fillStyle = "#9CCBE3"; c.beginPath(); c.moveTo(o.x - 2, 360); c.lineTo(o.x + 8, 372); c.lineTo(o.x - 2, 380); c.fill(); c.beginPath(); c.moveTo(o.x + o.w + 2, 360); c.lineTo(o.x + o.w - 8, 370); c.lineTo(o.x + o.w + 2, 382); c.fill(); });
      this.obs.forEach(o => {
        if (o.t === "ice") { c.fillStyle = lin(c, o.x, 316, o.x + 44, 360, ["#E8F8FF", "#9ED6F0", "#5FA8C9"]); rr(c, o.x, 316, 44, 44, 6); c.fill(); c.strokeStyle = "#4D93B5"; c.lineWidth = 2; c.stroke(); c.fillStyle = "rgba(255,255,255,.8)"; c.fillRect(o.x + 7, 322, 5, 22); c.fillRect(o.x + 15, 322, 3, 10); }
        if (o.t === "snow") { const sx = o.x + 21; c.fillStyle = rad(c, sx, 338, 2, 24, ["#fff", "#E6F3FA", "#BFDCEC"], -6, -6); c.beginPath(); c.arc(sx, 338, 22, 0, 7); c.fill(); c.beginPath(); c.arc(sx, 304, 15, 0, 7); c.fill();
          c.fillStyle = "#222"; c.beginPath(); c.arc(sx - 5, 300, 2, 0, 7); c.arc(sx + 5, 300, 2, 0, 7); c.fill(); c.fillStyle = "#F2994A"; c.beginPath(); c.moveTo(sx, 305); c.lineTo(sx - 14, 307); c.lineTo(sx, 309); c.fill(); c.fillStyle = "#C9505E"; c.fillRect(sx - 14, 314, 28, 5); c.fillStyle = "#3E2C23"; c.fillRect(sx - 11, 282, 22, 8); c.fillRect(sx - 15, 289, 30, 3); }
        if (o.t === "seal") { const sx = o.x + 25; c.fillStyle = rad(c, sx, 346, 2, 28, ["#B9C2CC", "#7D8894", "#56606B"], -6, -8); c.beginPath(); c.ellipse(sx, 346, 26, 15, 0, 0, 7); c.fill(); c.beginPath(); c.arc(sx - 20, 334, 11, 0, 7); c.fill();
          c.fillStyle = "#111"; c.beginPath(); c.arc(sx - 24, 331, 2, 0, 7); c.arc(sx - 30, 336, 1.8, 0, 7); c.fill(); c.fillStyle = "#56606B"; c.beginPath(); c.ellipse(sx + 26, 352, 9, 4, .6, 0, 7); c.fill(); }
        if (o.t === "fish") { const y = o.y + Math.sin(t * 5 + o.x / 30) * 3; c.save(); c.translate(o.x, y); c.fillStyle = lin(c, 0, -7, 0, 7, ["#9AE1FF", "#3D9BF0"]); c.beginPath(); c.ellipse(0, 0, 12, 7, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(10, 0); c.lineTo(19, -7); c.lineTo(19, 7); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(-6, -2, 2.4, 0, 7); c.fill(); c.fillStyle = "#000"; c.beginPath(); c.arc(-6.5, -2, 1.2, 0, 7); c.fill(); c.restore(); } });
      const p = this.p; if (!(p.inv && Math.floor(p.inv * 10) % 2)) { const x = 160, y = p.y + 15, w = !p.jumps ? Math.sin(t * 22) * 4 : 0;
        if (!p.jumps) shadow(c, x, 361, 16, 4, .18);
        drawPeng(c, x, y, this.sk, p.rot, w, p.jumps ? -1.2 : -.3 + Math.sin(t * 22) * .2); }
      drawParts(c, this.fx);
      c.fillStyle = "#fff"; c.globalAlpha = .8; this.snow.forEach(s => { c.beginPath(); c.arc(s.x, s.y, s.r, 0, 7); c.fill(); }); c.globalAlpha = 1;
      c.fillStyle = "rgba(0,30,60,.45)"; rr(c, 10, 10, 170, 36, 12); c.fill(); txt(c, `❄️ ${Math.floor(this.dist)} m`, 22, 28, 18, "#fff", "left");
    } });

  /* ================================================================ 6. VƯỜN RAU NỔI GIẬN — phòng thủ theo hàng */
  const PL = { sun: { name: "Hướng dương", cost: 50, cd: 7, hp: 6 }, pea: { name: "Ớt chuông bắn hạt", cost: 100, cd: 7, hp: 6 }, ice: { name: "Bắp cải băng", cost: 175, cd: 9, hp: 6 }, nut: { name: "Dừa chắn", cost: 50, cd: 22, hp: 40 }, bomb: { name: "Bom bắp rang", cost: 150, cd: 35, hp: 99 } };
  const FOE = { burger: { hp: 10, sp: 13 }, cone: { hp: 24, sp: 13 }, soda: { hp: 16, sp: 22 }, fries: { hp: 50, sp: 10 } };
  let LAWN = null;
  function lawnImage() {
    if (LAWN) return LAWN;
    LAWN = off(800, 450, c => {
      c.fillStyle = lin(c, 0, 0, 0, 450, ["#8FCB6A", "#6FAE4A"]); c.fillRect(0, 0, 800, 450);
      c.fillStyle = lin(c, 0, 0, 112, 0, ["#B88F62", "#D9B98E"]); c.fillRect(0, 70, 108, 380);
      for (let y = 70; y < 450; y += 26) { c.fillStyle = "rgba(90,60,30,.25)"; c.fillRect(0, y, 108, 2); }
      c.fillStyle = "#EFE6D6"; c.fillRect(0, 0, 112, 70); c.fillStyle = "#8C4A3C"; c.beginPath(); c.moveTo(0, 70); c.lineTo(60, 10); c.lineTo(120, 70); c.fill();
      for (let r = 0; r < 5; r++) for (let k = 0; k < 9; k++) { const x = 112 + k * 74, y = 82 + r * 72;
        c.fillStyle = (r + k) % 2 ? "#6DB443" : "#7CC24F"; c.fillRect(x, y, 74, 72);
        for (let i = 0; i < 14; i++) { c.strokeStyle = (r + k) % 2 ? "rgba(40,110,30,.45)" : "rgba(60,140,40,.45)"; c.lineWidth = 1.5; const gx = x + rnd(4, 70), gy = y + rnd(10, 70); c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + rnd(-3, 3), gy - rnd(5, 9)); c.stroke(); } }
      c.fillStyle = "#5D9A3A"; c.fillRect(112, 442, 666, 8);
      c.fillStyle = lin(c, 0, 0, 0, 82, ["#9FD8F2", "#D9F0F8"]); c.fillRect(112, 0, 688, 82);
      for (let x = 524; x < 800; x += 22) { c.fillStyle = lin(c, x, 0, x + 18, 0, ["#F3F1EA", "#FFFFFF", "#D9D4C6"]); c.fillRect(x, 50, 16, 30); c.beginPath(); c.moveTo(x, 50); c.lineTo(x + 8, 42); c.lineTo(x + 16, 50); c.fill(); }
      c.fillStyle = "#8A8E95"; c.fillRect(778, 82, 22, 368); for (let y = 82; y < 450; y += 30) { c.fillStyle = "#9BA0A8"; c.fillRect(778, y, 22, 2); }
    }); return LAWN;
  }
  function drawPlant(c, k, x, y, t, pl) {
    const sway = Math.sin(t * 2 + x) * 2;
    c.save(); c.translate(x, y); if (pl && pl.squash) c.scale(1 + pl.squash * .3, 1 - pl.squash * .3);
    shadow(c, 0, 24, 20, 5, .25);
    if (k === "sun") {
      c.strokeStyle = "#3F8A2A"; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 24); c.quadraticCurveTo(sway, 6, sway * 1.5, -8); c.stroke();
      c.fillStyle = "#5CA83A"; c.beginPath(); c.ellipse(-10, 14, 11, 5, -.5, 0, 7); c.ellipse(10, 10, 11, 5, .5, 0, 7); c.fill();
      c.save(); c.translate(sway * 1.5, -12); c.rotate(Math.sin(t * 1.5 + x) * .08);
      for (let i = 0; i < 16; i++) { c.save(); c.rotate(i / 16 * Math.PI * 2); c.fillStyle = lin(c, 0, -8, 0, -24, ["#F5A623", "#FFD34D", "#FFE98A"]); c.beginPath(); c.ellipse(0, -15, 4.6, 10, 0, 0, 7); c.fill(); c.restore(); }
      c.fillStyle = rad(c, 0, 0, 1, 10, ["#8C5A2B", "#5E3A18", "#3E2410"]); c.beginPath(); c.arc(0, 0, 9.5 + (pl && pl.t < 1.2 ? (1.2 - pl.t) * 2 : 0), 0, 7); c.fill();
      c.fillStyle = "rgba(255,220,120,.35)"; for (let i = 0; i < 9; i++) { const a = i * 2.4, r = Math.sqrt(i) * 3; c.beginPath(); c.arc(Math.cos(a) * r, Math.sin(a) * r, 1, 0, 7); c.fill(); }
      c.restore();
    } else if (k === "pea" || k === "ice") {
      c.strokeStyle = "#3F8A2A"; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 24); c.quadraticCurveTo(-4 + sway, 10, sway, -2); c.stroke();
      c.fillStyle = "#4E9A30"; c.beginPath(); c.ellipse(-12, 18, 12, 5, -.3, 0, 7); c.ellipse(11, 16, 11, 5, .4, 0, 7); c.fill();
      c.save(); c.translate(sway - (pl && pl.recoil || 0) * 3, -10);
      if (k === "pea") { c.fillStyle = rad(c, 0, 0, 2, 20, ["#9BE36A", "#3FA22A", "#1F6B16"], -6, -7); c.beginPath(); c.moveTo(-14, -4); c.bezierCurveTo(-18, -20, 6, -24, 10, -12); c.bezierCurveTo(16, -4, 14, 12, 2, 14); c.bezierCurveTo(-14, 14, -16, 4, -14, -4); c.fill();
        c.fillStyle = "#2E7A1E"; c.beginPath(); c.moveTo(-4, -18); c.lineTo(-2, -26); c.lineTo(2, -18); c.fill(); }
      else { for (let i = 0; i < 5; i++) { c.fillStyle = rad(c, 0, 0, 2, 20, ["#E6F7FF", "#9ED7F2", "#4FA5D1"], -5, -6); c.beginPath(); c.ellipse(Math.cos(i * 1.3) * 4, Math.sin(i * 1.3) * 3, 16 - i * 2, 14 - i * 2, i, 0, 7); c.fill(); c.strokeStyle = "rgba(40,110,160,.35)"; c.lineWidth = 1; c.stroke(); } }
      c.fillStyle = k === "pea" ? "#2D7A1A" : "#3D8BB8"; rr(c, 10, -6, 16, 11, 4); c.fill(); c.fillStyle = "#123D0A"; c.beginPath(); c.ellipse(26, -.5, 3, 5, 0, 0, 7); c.fill();
      c.fillStyle = "rgba(255,255,255,.4)"; c.beginPath(); c.ellipse(-6, -10, 5, 3, -.5, 0, 7); c.fill();
      c.restore();
    } else if (k === "nut") {
      const dmg = pl ? 1 - pl.hp / PL.nut.hp : 0;
      c.fillStyle = rad(c, 0, 0, 3, 26, ["#A9774A", "#7A4E2A", "#4A2E16"], -8, -10); c.beginPath(); c.ellipse(0, 2, 22, 25, 0, 0, 7); c.fill();
      c.strokeStyle = "rgba(40,20,8,.6)"; c.lineWidth = 1.5; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(-18 + i * 5, -16 + (i % 3) * 3); c.lineTo(-16 + i * 5, 20 - (i % 2) * 6); c.stroke(); }
      c.fillStyle = "#2E1A0C"; [[-6, -10], [6, -10], [0, -3]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 3, 0, 7); c.fill(); });
      c.strokeStyle = "#1C0F06"; c.lineWidth = 2.5; if (dmg > .33) { c.beginPath(); c.moveTo(-14, -14); c.lineTo(-4, -2); c.lineTo(-10, 8); c.stroke(); } if (dmg > .66) { c.beginPath(); c.moveTo(14, -12); c.lineTo(4, 2); c.lineTo(12, 14); c.stroke(); }
    } else if (k === "bomb") {
      const s = 1 + (pl ? (1 - pl.t) * .5 : 0); c.scale(s, s);
      c.fillStyle = lin(c, -18, 0, 18, 0, ["#C81E1E", "#FF5A4A", "#C81E1E"]); c.beginPath(); c.moveTo(-18, -8); c.lineTo(18, -8); c.lineTo(13, 22); c.lineTo(-13, 22); c.fill();
      c.fillStyle = "#fff"; for (let i = -1; i <= 1; i++) c.fillRect(i * 10 - 3, -8, 6, 30);
      for (let i = 0; i < 9; i++) { c.fillStyle = i % 3 ? "#FFF6D8" : "#FFE08A"; c.beginPath(); c.arc(-12 + (i % 5) * 6, -12 - Math.floor(i / 5) * 7 + Math.sin(t * 20 + i) * (pl ? 2 : 0), 5, 0, 7); c.fill(); }
    }
    if (pl && pl.hit > 0) { c.globalCompositeOperation = "source-atop"; c.fillStyle = "rgba(255,255,255,.45)"; c.fillRect(-30, -40, 60, 70); }
    c.restore();
  }
  function drawFoe(c, f, x, y, t) {
    const walk = f.eat > 0 ? Math.sin(t * 14) * 2 : Math.sin(t * 6 + f.ph) * 3;
    c.save(); c.translate(x, y); shadow(c, 0, 28, 20, 5, .25);
    c.strokeStyle = "#3E2C23"; c.lineWidth = 4; c.lineCap = "round"; c.beginPath(); c.moveTo(-7, 14); c.lineTo(-9 + walk, 27); c.moveTo(7, 14); c.lineTo(9 - walk, 27); c.stroke();
    c.fillStyle = "#3E2C23"; c.beginPath(); c.ellipse(-11 + walk, 28, 6, 3, 0, 0, 7); c.ellipse(7 - walk, 28, 6, 3, 0, 0, 7); c.fill();
    c.rotate(Math.sin(t * 3 + f.ph) * .05 + (f.eat > 0 ? Math.sin(t * 14) * .08 : 0));
    if (f.k === "burger" || f.k === "cone") {
      c.fillStyle = lin(c, 0, 2, 0, 16, ["#E8A55A", "#B8732E"]); rr(c, -21, 4, 42, 12, 6); c.fill();
      c.fillStyle = "#5A2E12"; rr(c, -22, -3, 44, 9, 4); c.fill();
      c.fillStyle = "#F4C443"; c.beginPath(); c.moveTo(-22, -4); for (let i = 0; i <= 8; i++) c.lineTo(-22 + i * 5.5, i % 2 ? 2 : -4); c.lineTo(22, -4); c.fill();
      c.fillStyle = "#6DBE45"; c.beginPath(); c.moveTo(-23, -6); for (let i = 0; i <= 10; i++) c.lineTo(-23 + i * 4.6, i % 2 ? -1 : -7); c.lineTo(23, -6); c.fill();
      c.fillStyle = lin(c, 0, -28, 0, -6, ["#F7C27A", "#D98A3C"]); c.beginPath(); c.ellipse(0, -8, 23, 20, 0, Math.PI, 0); c.fill();
      c.fillStyle = "#FFF4D6"; [[-10, -18], [-2, -23], [7, -19], [13, -12], [-15, -11], [2, -14]].forEach(([a, b]) => { c.beginPath(); c.ellipse(a, b, 2, 1.2, .5, 0, 7); c.fill(); });
      if (f.k === "cone" && f.hp > FOE.burger.hp) { c.fillStyle = lin(c, -10, 0, 10, 0, ["#E2621B", "#FF9A3C", "#E2621B"]); c.beginPath(); c.moveTo(-12, -24); c.lineTo(0, -52); c.lineTo(12, -24); c.fill(); c.fillStyle = "#fff"; c.fillRect(-7, -36, 14, 4); }
    } else if (f.k === "soda") {
      c.fillStyle = lin(c, -16, 0, 16, 0, ["#C81E2E", "#FF5A5A", "#B01624"]); c.beginPath(); c.moveTo(-17, -26); c.lineTo(17, -26); c.lineTo(13, 16); c.lineTo(-13, 16); c.fill();
      c.fillStyle = "#fff"; c.beginPath(); c.moveTo(-15, -4); c.quadraticCurveTo(0, -12, 15, -4); c.lineTo(14, 4); c.quadraticCurveTo(0, -4, -14, 4); c.fill();
      c.fillStyle = "#EDEDED"; rr(c, -19, -31, 38, 7, 3); c.fill(); c.strokeStyle = "#F4C443"; c.lineWidth = 4; c.beginPath(); c.moveTo(4, -30); c.lineTo(10, -50); c.lineTo(18, -52); c.stroke();
    } else if (f.k === "fries") {
      ["#F7D156", "#FFE27A", "#E9B93A"].forEach((cl, i) => { for (let j = 0; j < 4; j++) { c.fillStyle = cl; c.save(); c.rotate((j - 1.5) * .12 + i * .04); c.fillRect(-14 + j * 8 + i * 2, -44 + (j % 2) * 5 + i * 3, 6, 30); c.restore(); } });
      c.fillStyle = lin(c, -20, 0, 20, 0, ["#B8141F", "#F0313C", "#B8141F"]); c.beginPath(); c.moveTo(-22, -20); c.lineTo(22, -20); c.lineTo(16, 18); c.lineTo(-16, 18); c.fill();
      c.fillStyle = "#F4C443"; c.beginPath(); c.arc(0, -2, 8, 0, 7); c.fill(); c.fillStyle = "#B8141F"; c.beginPath(); c.arc(0, -2, 4, 0, 7); c.fill();
    }
    const ey = f.k === "fries" ? -8 : f.k === "soda" ? -16 : -12;
    c.fillStyle = "#fff"; c.beginPath(); c.ellipse(-8, ey, 5.5, 6.5, 0, 0, 7); c.ellipse(5, ey, 5.5, 6.5, 0, 0, 7); c.fill();
    c.fillStyle = "#1A1A1A"; c.beginPath(); c.arc(-9.5, ey + 1, 2.6, 0, 7); c.arc(3.5, ey + 1, 2.6, 0, 7); c.fill();
    c.strokeStyle = "#1A1A1A"; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-14, ey - 9); c.lineTo(-4, ey - 6); c.moveTo(11, ey - 9); c.lineTo(1, ey - 6); c.stroke();
    if (f.eat > 0) { c.fillStyle = "#5A1414"; c.beginPath(); c.ellipse(-2, ey + 12, 7, 3 + Math.abs(Math.sin(t * 14)) * 4, 0, 0, 7); c.fill(); }
    if (f.slow > 0) { c.globalCompositeOperation = "source-atop"; c.fillStyle = "rgba(120,200,255,.4)"; c.fillRect(-30, -60, 60, 95); }
    if (f.hit > 0) { c.globalCompositeOperation = "source-atop"; c.fillStyle = "rgba(255,255,255,.55)"; c.fillRect(-30, -60, 60, 95); }
    c.restore();
  }
  function drawSun(c, x, y, r, t) { c.save(); c.translate(x, y); c.rotate(t * .8); c.fillStyle = "rgba(255,210,80,.35)"; c.beginPath(); c.arc(0, 0, r * 1.6, 0, 7); c.fill();
    c.fillStyle = "#FFC93C"; for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); c.beginPath(); c.moveTo(-r * .25, -r * .8); c.lineTo(0, -r * 1.35); c.lineTo(r * .25, -r * .8); c.fill(); }
    c.fillStyle = rad(c, 0, 0, 1, r, ["#FFFBE0", "#FFE066", "#FFB703"], -r * .3, -r * .3); c.beginPath(); c.arc(0, 0, r * .85, 0, 7); c.fill(); c.restore(); }
  const VUON_SKINS = [{ name: "Bác nông dân", perk: "Cân bằng", hat: "#E9C46A", shirt: "#2A9D8F" }, { name: "Cô làm vườn", perk: "Thêm 75 nắng khi bắt đầu", hat: "#F4A3C0", shirt: "#E76F51", sun: 75 },
    { name: "Bé tưới cây", perk: "Hạt giống hồi nhanh hơn 25%", hat: "#8ECAE6", shirt: "#3D9BF0", cd: .75 }, { name: "Ông thợ máy", perk: "Máy cắt cỏ dùng được 2 lần", hat: "#F2994A", shirt: "#6C757D", mow: 2 }];
  function drawGardener(c, x, y, sk) {
    c.save(); c.translate(x, y);
    c.fillStyle = "#3E5C76"; rr(c, -10, 14, 8, 16, 3); c.fill(); rr(c, 2, 14, 8, 16, 3); c.fill();
    c.fillStyle = sk.shirt; rr(c, -13, -6, 26, 22, 7); c.fill();
    c.fillStyle = rad(c, 0, -16, 2, 13, ["#FFE8D0", "#F2C49B"], -3, -3); c.beginPath(); c.arc(0, -16, 11, 0, 7); c.fill();
    c.fillStyle = "#3E2C23"; c.beginPath(); c.arc(-4, -16, 1.8, 0, 7); c.arc(4, -16, 1.8, 0, 7); c.fill(); c.strokeStyle = "#3E2C23"; c.lineWidth = 1.4; c.beginPath(); c.arc(0, -12, 3, .2, Math.PI - .2); c.stroke();
    c.fillStyle = sk.hat; c.beginPath(); c.ellipse(0, -24, 18, 5, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, -27, 9, 7, 0, Math.PI, 0); c.fill();
    c.restore(); }
  G.push({ id: "vuon", name: "Vườn rau nổi giận", skins: VUON_SKINS, drawSkin(c, i) { c.save(); c.translate(45, 52); c.scale(1.5, 1.5); drawGardener(c, 0, 0, VUON_SKINS[i]); c.restore(); }, icon: "🌻", tag: "trồng cây · chặn đồ ăn vặt", touch: true, pad: "none", a: null,
    keys: "👆 Chạm ☀️ để nhặt nắng · chọn thẻ hạt giống rồi chạm ô cỏ để trồng · xẻng để nhổ cây",
    desc: "Phòng thủ theo hàng: đồ ăn vặt kéo đến phá vườn! Trồng hướng dương lấy nắng, ớt chuông bắn hạt, bắp cải băng làm chậm, dừa chắn đường. Mỗi hàng có 1 máy cắt cỏ cứu nguy.",
    init(api) { this.api = api; this.lv = api.startLevel || 1; this.sk = VUON_SKINS[api.skin || 0]; lawnImage(); this.build(); },
    build() {
      const d = this.api.diff; this.x0 = 112; this.y0 = 82; this.cw = 74; this.ch = 72;
      this.grid = [...Array(5)].map(() => Array(9).fill(null)); this.foes = []; this.shots = []; this.suns = []; this.fx = []; this.sunAmt = (d === 0 ? 150 : 100) + (this.sk.sun || 0); this.sel = null;
      this.cds = {}; Object.keys(PL).forEach(k => this.cds[k] = k === "bomb" || k === "nut" ? PL[k].cd * .5 : 0);
      this.mowers = [0, 1, 2, 3, 4].map(r => ({ r, x: 86, on: false, used: false, left: this.sk.mow || 1 }));
      const n = 10 + d * 4 + this.lv * 3; this.waves = []; let tt = 18;
      for (let i = 0; i < n; i++) { tt += clamp(rnd(5, 9) - d - this.lv * .4 - i * .12, 1.6, 9); const pool = ["burger", "burger", "cone", "soda", "fries"].slice(0, 2 + Math.min(3, d + Math.floor(this.lv / 2) + Math.floor(i / 5)));
        this.waves.push({ t: tt, k: pick(pool), r: ri(0, 4) }); }
      const big = tt + 6; for (let i = 0; i < 4 + d * 2 + this.lv; i++) this.waves.push({ t: big + i * .8, k: pick(["burger", "cone", "soda", "fries"].slice(0, 2 + Math.min(2, d + 1))), r: ri(0, 4), big: 1 });
      this.time = 0; this.skyT = 4; this.spawned = 0; this.bigTold = 0; this.done = 0;
    },
    tap(x, y) {
      for (const s of this.suns) if (!s.fly && Math.hypot(s.x - x, s.y - y) < 32) { s.fly = 1; this.api.snd("sun"); return; }
      const keys = Object.keys(PL);
      for (let i = 0; i < keys.length; i++) { const bx = 122 + i * 66; if (x > bx && x < bx + 60 && y > 4 && y < 76) { const k = keys[i];
        if (this.cds[k] > 0) { this.api.snd("nope"); this.api.toast("⏳ Hạt giống đang hồi"); return; }
        if (this.sunAmt < PL[k].cost) { this.api.snd("nope"); this.api.toast("☀️ Chưa đủ nắng (cần " + PL[k].cost + ")"); return; }
        this.sel = this.sel === k ? null : k; this.api.snd("seed"); return; } }
      if (x > 456 && x < 512 && y > 4 && y < 76) { this.sel = this.sel === "shovel" ? null : "shovel"; this.api.snd("seed"); return; }
      const cx = Math.floor((x - this.x0) / this.cw), cy = Math.floor((y - this.y0) / this.ch);
      if (cx < 0 || cx > 8 || cy < 0 || cy > 4 || !this.sel) return;
      if (this.sel === "shovel") { if (this.grid[cy][cx]) { this.grid[cy][cx] = null; this.api.snd("plant"); } this.sel = null; return; }
      if (this.grid[cy][cx]) { this.api.snd("nope"); return; }
      const P = PL[this.sel]; this.sunAmt -= P.cost; this.cds[this.sel] = P.cd * (1 + this.api.diff * .1) * (this.sk.cd || 1);
      this.grid[cy][cx] = { k: this.sel, hp: P.hp, t: this.sel === "sun" ? 6 : this.sel === "bomb" ? 1 : .6, hit: 0, squash: .6, recoil: 0 }; this.api.snd("plant");
      burst(this.fx, this.x0 + cx * this.cw + 37, this.y0 + cy * this.ch + 60, 8, ["#8C5A2B", "#6B4630", "#A7784A"], 90, 300, 3, .4); this.sel = null;
    },
    update(dt) {
      const d = this.api.diff; this.time += dt; Object.keys(this.cds).forEach(k => this.cds[k] = Math.max(0, this.cds[k] - dt));
      this.skyT -= dt; if (this.skyT <= 0) { this.skyT = 9 + d * 1.5; this.suns.push({ x: rnd(160, 740), y: -20, ty: rnd(150, 420), life: 10, v: 25 }); }
      this.suns.forEach(s => { if (s.fly) { s.x += (40 - s.x) * dt * 7; s.y += (40 - s.y) * dt * 7; if (Math.hypot(s.x - 40, s.y - 40) < 14) { s.got = 1; this.sunAmt += s.v; } } else { if (s.y < s.ty) s.y += 55 * dt; s.life -= dt; if (s.life < 0) s.got = 1; } });
      this.suns = this.suns.filter(s => !s.got);
      while (this.spawned < this.waves.length && this.waves[this.spawned].t <= this.time) { const w = this.waves[this.spawned++], F = FOE[w.k];
        if (w.big && !this.bigTold) { this.bigTold = 1; this.api.next("⚠️ Một đợt lớn đang kéo đến!"); this.api.snd("wave"); }
        const hp = F.hp * (1 + this.lv * .12 + d * .1); this.foes.push({ k: w.k, hp, max: hp, sp: F.sp * (1 + d * .12), r: w.r, x: 800 + rnd(0, 40), eat: 0, ph: Math.random() * 6, slow: 0, hit: 0 });
        if (Math.random() < .3) this.api.snd("grumble"); }
      for (let r = 0; r < 5; r++) for (let c2 = 0; c2 < 9; c2++) { const pl = this.grid[r][c2]; if (!pl) continue; pl.t -= dt; pl.hit = Math.max(0, pl.hit - dt); pl.squash = Math.max(0, pl.squash - dt * 3); pl.recoil = Math.max(0, pl.recoil - dt * 6);
        const px = this.x0 + c2 * this.cw + 37, py = this.y0 + r * this.ch + 40;
        if ((pl.k === "pea" || pl.k === "ice") && pl.t <= 0 && this.foes.some(f => f.r === r && f.x > px && f.x < 830)) { pl.t = 1.5; pl.recoil = 1; this.shots.push({ x: px + 26, y: py - 11, r, ice: pl.k === "ice" }); this.api.snd("shoot"); }
        if (pl.k === "sun" && pl.t <= 0) { pl.t = rnd(14, 18) + d * 2; this.suns.push({ x: px + rnd(-14, 14), y: py - 20, ty: py + 10, life: 9, v: 25 }); }
        if (pl.k === "bomb" && pl.t <= 0) { this.grid[r][c2] = null; this.api.snd("pop"); burst(this.fx, px, py, 40, ["#FFF6D8", "#FFE08A", "#FF9A3C", "#fff"], 260, 300, 4, .8);
          this.foes.forEach(f => { if (Math.abs(f.r - r) <= 1 && Math.abs(f.x - px) < this.cw * 1.5) { f.hp = 0; f.burnt = 1; } }); } }
      this.shots.forEach(s => { s.x += 340 * dt; const f = this.foes.find(f => f.r === s.r && Math.abs(f.x - s.x) < 18 && f.hp > 0);
        if (f) { f.hp -= 1; f.hit = .1; if (s.ice) f.slow = 4; s.gone = 1; this.api.snd("splat"); burst(this.fx, s.x, s.y, 6, s.ice ? ["#CFF0FF", "#7FC8EE"] : ["#B8F07A", "#4E9A30"], 90, 200, 2.5, .35); }
        if (s.x > 820) s.gone = 1; }); this.shots = this.shots.filter(s => !s.gone);
      this.foes.forEach(f => { f.hit = Math.max(0, f.hit - dt); f.slow = Math.max(0, f.slow - dt); f.eat = Math.max(0, f.eat - dt);
        const col = Math.floor((f.x - 18 - this.x0) / this.cw), pl = col >= 0 && col < 9 ? this.grid[f.r][col] : null;
        if (pl && f.x - 18 < this.x0 + col * this.cw + 66) { f.eat = .2; pl.hp -= dt * (f.slow ? .5 : 1); pl.hit = .08; if (Math.random() < dt * 2.5) this.api.snd("chomp"); if (pl.hp <= 0) { this.grid[f.r][col] = null; this.api.snd("chomp"); } }
        else f.x -= f.sp * (f.slow ? .5 : 1) * dt;
        if (f.hp <= 0 && !f.dead) { f.dead = 1; this.api.score(80); burst(this.fx, f.x, this.y0 + f.r * this.ch + 30, 16, f.burnt ? ["#333", "#555", "#888"] : ["#F7C27A", "#6DBE45", "#5A2E12", "#F4C443"], 160, 400, 3.5, .7); }
        const m = this.mowers[f.r];
        if (!f.dead && f.x < this.x0 + 4) { if (!m.used && !m.on) { m.on = true; m.left--; m.used = m.left <= 0; m.x = 86; this.api.snd("mower"); } else if (f.x < this.x0 - 40) { f.dead = 1; this.api.hurt(); this.api.toast("🏠 Đồ ăn vặt lọt vào nhà!"); } } });
      this.mowers.forEach(m => { if (!m.on) return; m.x += 420 * dt; this.foes.forEach(f => { if (!f.dead && f.r === m.r && Math.abs(f.x - m.x) < 30) { f.dead = 1; this.api.score(50); burst(this.fx, f.x, this.y0 + f.r * this.ch + 30, 14, ["#F7C27A", "#6DBE45", "#F4C443"], 200, 400, 3, .6); } }); if (m.x > 840) m.on = false; });
      this.foes = this.foes.filter(f => !f.dead); this.fx = parts(this.fx, dt);
      if (this.spawned >= this.waves.length && !this.foes.length && !this.done) { this.done = 1; this.api.score(600 + this.lv * 150); this.api.snd("winGarden"); this.lv++; this.api.next("🌻 Bảo vệ vườn thành công! Màn " + this.lv); this.rebuildT = 1.5; }
      if (this.rebuildT) { this.rebuildT -= dt; if (this.rebuildT <= 0) { this.rebuildT = 0; this.build(); } }
    },
    draw(c) {
      const t = T0(); c.drawImage(LAWN, 0, 0);
      this.mowers.forEach(m => { if (m.used && !m.on) return; if (!m.on && m.x > 86) m.x = 86; const y = this.y0 + m.r * this.ch + 44, x = m.x; shadow(c, x, y + 14, 22, 5, .3);
        c.fillStyle = lin(c, x - 22, 0, x + 22, 0, ["#B71C1C", "#EF5350", "#B71C1C"]); rr(c, x - 22, y - 8, 40, 20, 6); c.fill(); c.fillStyle = "#333"; c.beginPath(); c.arc(x - 14, y + 12, 6, 0, 7); c.arc(x + 12, y + 12, 6, 0, 7); c.fill();
        c.strokeStyle = "#555"; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 18, y - 6); c.lineTo(x - 30, y - 26); c.stroke(); c.fillStyle = "#ddd"; c.fillRect(x - 6, y - 14, 14, 7); });
      for (let r = 0; r < 5; r++) for (let k = 0; k < 9; k++) { const pl = this.grid[r][k]; if (pl) drawPlant(c, pl.k, this.x0 + k * this.cw + 37, this.y0 + r * this.ch + 40, t, pl); }
      this.foes.slice().sort((a, b) => a.r - b.r).forEach(f => drawFoe(c, f, f.x, this.y0 + f.r * this.ch + 34, t));
      this.shots.forEach(s => { c.fillStyle = rad(c, s.x, s.y, 1, 7, s.ice ? ["#fff", "#9ED7F2", "#3D8BB8"] : ["#E8FFC8", "#7BCB3A", "#3F8A1E"], -2, -2); c.beginPath(); c.arc(s.x, s.y, 7, 0, 7); c.fill(); });
      drawParts(c, this.fx);
      c.fillStyle = "rgba(92,58,30,.94)"; rr(c, 4, 4, 512, 74, 12); c.fill(); c.strokeStyle = "#3E2410"; c.lineWidth = 3; c.stroke();
      c.fillStyle = "#F7EBD0"; rr(c, 12, 10, 100, 60, 10); c.fill(); drawSun(c, 40, 36, 16, t); txt(c, String(this.sunAmt), 84, 40, 24, "#3E2C23");
      Object.keys(PL).forEach((k, i) => { const P = PL[k], bx = 122 + i * 66, ok = this.sunAmt >= P.cost && this.cds[k] <= 0;
        c.fillStyle = this.sel === k ? "#FFF3B0" : "#EFE3C4"; rr(c, bx, 8, 60, 64, 8); c.fill(); c.strokeStyle = this.sel === k ? "#F2A93B" : "#9C7A4E"; c.lineWidth = this.sel === k ? 4 : 2; c.stroke();
        c.save(); rr(c, bx, 8, 60, 50, 8); c.clip(); c.translate(bx + 30, 34); c.scale(.6, .6); drawPlant(c, k, 0, 0, t, null); c.restore();
        c.fillStyle = "#3E2C23"; c.fillRect(bx + 4, 56, 52, 13); txt(c, String(P.cost), bx + 30, 63, 12, "#FFE08A");
        if (!ok) { c.fillStyle = "rgba(0,0,0,.45)"; const f = this.cds[k] > 0 ? this.cds[k] / (P.cd * (1 + this.api.diff * .1)) : 1; rr(c, bx, 8, 60, Math.max(8, 64 * f), 8); c.fill(); } });
      c.fillStyle = this.sel === "shovel" ? "#FFF3B0" : "#EFE3C4"; rr(c, 456, 8, 54, 64, 8); c.fill(); c.strokeStyle = "#9C7A4E"; c.lineWidth = 2; c.stroke();
      c.save(); c.translate(483, 40); c.rotate(-.6); c.fillStyle = "#8C5A2B"; c.fillRect(-3, -22, 6, 26); c.fillStyle = lin(c, -10, 0, 10, 0, ["#9AA0A6", "#E8ECEF", "#9AA0A6"]); c.beginPath(); c.moveTo(-10, 4); c.lineTo(10, 4); c.lineTo(8, 20); c.quadraticCurveTo(0, 28, -8, 20); c.fill(); c.restore();
      const prog = Math.min(1, this.spawned / this.waves.length); c.fillStyle = "rgba(0,0,0,.4)"; rr(c, 610, 24, 176, 18, 9); c.fill(); c.fillStyle = "#7CC24F"; rr(c, 610 + 176 * (1 - prog), 24, Math.max(18, 176 * prog), 18, 9); c.fill();
      txt(c, "🍔", 786 - 176 * prog, 33, 14, "#000"); txt(c, `Màn ${this.lv}`, 698, 58, 14, "#3E2C23"); txt(c, "🚩", 616, 16, 12, "#000");
      this.suns.forEach(s => drawSun(c, s.x, s.y, 20, t));
      if (this.sel) { const lbl = this.sel === "shovel" ? "Chạm vào cây muốn nhổ" : "Chạm vào ô cỏ để trồng " + PL[this.sel].name; c.fillStyle = "rgba(0,0,0,.55)"; rr(c, 240, 420, 340, 26, 13); c.fill(); txt(c, lbl, 410, 433, 13, "#fff"); }
    } });
})();
