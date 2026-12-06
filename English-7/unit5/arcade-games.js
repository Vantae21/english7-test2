/* English 7 · Unit 5 — 6 trò chơi arcade (vẽ bằng canvas 800×450).
   Mỗi game: { id, name, icon, desc, tag, pad: "dpad" | "lr" | "none", a: "nhãn nút A", init(api), update(dt, k), draw(c), tap(x, y) }
   api: W, H, diff (0–3), score(n), hurt(), next(), toast(t), sfx(n) */
window.E7_ARCADE = [];
(function () {
  const G = window.E7_ARCADE;
  const rnd = (a, b) => a + Math.random() * (b - a), ri = (a, b) => Math.floor(rnd(a, b + 1)), pick = a => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function emo(c, e, x, y, s) { c.font = s + "px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(e, x, y); }
  const INK = "#3E2C23";
  function sky(c, W, H, t, a, b) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  function cloud(c, x, y, s) { c.fillStyle = "rgba(255,255,255,.9)"; c.beginPath(); c.arc(x, y, 18 * s, 0, 7); c.arc(x + 20 * s, y - 10 * s, 22 * s, 0, 7); c.arc(x + 44 * s, y, 18 * s, 0, 7); c.fill(); }

  /* =============== 1. NẤM PHIÊU LƯU (platformer) =============== */
  G.push({ id: "nam", name: "Nấm phiêu lưu", icon: "🍄", tag: "nhảy · đạp bọ · cắm cờ", desc: "Chạy, nhảy qua hố, đạp bọ rùa và chạm lá cờ cuối màn.", pad: "lr", a: "Nhảy", keys: "⌨️ Máy tính: ← → để chạy, Space hoặc ↑ để nhảy",
    init(api) { this.api = api; this.lv = 1; this.build(); },
    build() {
      const d = this.api.diff, T = 32, len = 70 + 15 * d + this.lv * 6, rows = 14; this.T = T; this.len = len;
      const m = []; for (let x = 0; x < len; x++) { m[x] = new Array(rows).fill(0); }
      let h = 12, x = 0; const gaps = [];
      while (x < len) {
        const seg = ri(5, 10);
        for (let i = 0; i < seg && x < len; i++, x++) for (let y = h; y < rows; y++) m[x][y] = y === h ? 1 : 2;
        if (x > 10 && x < len - 12 && Math.random() < .55 + d * .1) { const g = ri(2, 2 + Math.min(2, d)); gaps.push([x, g]); x += g; }
        h = clamp(h + ri(-1, 1), 10, 12);
      }
      for (let i = len - 10; i < len; i++) for (let y = 12; y < rows; y++) m[i][y] = y === 12 ? 1 : 2;
      this.coins = []; this.blocks = [];
      for (let k = 0; k < len / 9; k++) { const px = ri(12, len - 14), py = ri(7, 8), w = ri(3, 5);
        for (let i = 0; i < w; i++) { if (m[px + i]) { m[px + i][py] = 3; if (Math.random() < .35) { m[px + i][py] = 4; this.blocks.push(px + i + "," + py); } else this.coins.push({ x: (px + i) * T + 16, y: (py - 1) * T + 16 }); } } }
      gaps.forEach(([gx, g]) => { for (let i = 0; i < g; i++) this.coins.push({ x: (gx + i) * T + 16, y: 9 * T }); });
      this.m = m; this.enemies = [];
      const ne = Math.floor(len / 11 * (1 + d * .4));
      for (let k = 0; k < ne; k++) { const ex = ri(14, len - 12); let ey = 0; while (ey < rows && !m[ex][ey]) ey++; if (ey < rows && ey > 3) this.enemies.push({ x: ex * T, y: (ey - 1) * T + 4, w: 26, h: 26, vx: -(40 + 22 * d) * (Math.random() < .5 ? 1 : -1), dead: 0 }); }
      this.flag = (len - 5) * T; this.p = { x: 64, y: 200, w: 22, h: 28, vx: 0, vy: 0, on: false, inv: 1, face: 1, coy: 0 }; this.cam = 0; this.check = 64;
    },
    solid(x, y) { const tx = Math.floor(x / this.T), ty = Math.floor(y / this.T); if (tx < 0 || tx >= this.len) return true; if (ty < 0) return false; if (ty >= 14) return false; return this.m[tx][ty] > 0; },
    move(o, dt, isP) {
      o.x += o.vx * dt; const T = this.T;
      if (o.vx > 0 && (this.solid(o.x + o.w, o.y + 2) || this.solid(o.x + o.w, o.y + o.h - 2))) { o.x = Math.floor((o.x + o.w) / T) * T - o.w - .01; o.hitWall = 1; if (!isP) o.vx *= -1; }
      else if (o.vx < 0 && (this.solid(o.x, o.y + 2) || this.solid(o.x, o.y + o.h - 2))) { o.x = Math.floor(o.x / T + 1) * T + .01; o.hitWall = 1; if (!isP) o.vx *= -1; }
      o.vy += 1900 * dt; o.vy = Math.min(o.vy, 900); o.y += o.vy * dt; o.on = false;
      if (o.vy > 0 && (this.solid(o.x + 3, o.y + o.h) || this.solid(o.x + o.w - 3, o.y + o.h))) { o.y = Math.floor((o.y + o.h) / T) * T - o.h - .01; o.vy = 0; o.on = true; }
      else if (o.vy < 0 && (this.solid(o.x + 3, o.y) || this.solid(o.x + o.w - 3, o.y))) {
        const tx = Math.floor((o.x + o.w / 2) / T), ty = Math.floor(o.y / T); o.y = (ty + 1) * T + .01; o.vy = 0;
        if (isP && this.m[tx] && this.m[tx][ty] === 4) { this.m[tx][ty] = 5; this.api.score(50); this.api.sfx("pop"); this.pops = (this.pops || []).concat({ x: tx * T + 16, y: ty * T - 10, t: .6 }); }
      }
    },
    update(dt, k) {
      const p = this.p, d = this.api.diff, sp = 230;
      p.vx = (k.right ? sp : 0) - (k.left ? sp : 0); if (p.vx) p.face = Math.sign(p.vx);
      p.coy = p.on ? .1 : p.coy - dt;
      if ((k.a || k.up) && p.coy > 0 && !p.jl) { p.vy = -660; p.coy = 0; p.jl = 1; this.api.sfx("click"); }
      if (!(k.a || k.up)) { p.jl = 0; if (p.vy < -250) p.vy = -250; }
      this.move(p, dt, true); p.inv = Math.max(0, p.inv - dt);
      if (p.x > this.len * this.T / 2 && this.check < this.len * this.T / 2) { this.check = this.len * this.T / 2; this.api.toast("🚩 Đã lưu điểm hồi sinh!"); }
      if (p.y > 470) return this.die();
      this.enemies.forEach(e => { if (e.dead) { e.dead += dt; return; }
        this.move(e, dt, false);
        const ahead = e.vx > 0 ? e.x + e.w + 2 : e.x - 2; if (!this.solid(ahead, e.y + e.h + 4)) e.vx *= -1;
        if (e.y > 480) e.dead = 1;
        if (p.x < e.x + e.w && p.x + p.w > e.x && p.y < e.y + e.h && p.y + p.h > e.y) {
          if (p.vy > 60 && p.y + p.h - e.y < 18) { e.dead = .01; p.vy = -430; this.api.score(100); this.api.sfx("correct"); }
          else if (!p.inv) this.die(); } });
      this.coins = this.coins.filter(c => { if (Math.abs(p.x + p.w / 2 - c.x) < 18 && Math.abs(p.y + p.h / 2 - c.y) < 22) { this.api.score(20); this.api.sfx("tick"); return false; } return true; });
      (this.pops || []).forEach(o => { o.t -= dt; o.y -= 40 * dt; }); this.pops = (this.pops || []).filter(o => o.t > 0);
      if (p.x > this.flag) { this.api.score(500 + this.lv * 100); this.api.sfx("fanfare"); this.lv++; this.api.next("🚩 Qua màn! Màn " + this.lv); this.build(); }
      this.cam = clamp(p.x - 300, 0, this.len * this.T - 800);
    },
    die() { this.api.hurt(); const p = this.p; p.x = this.check; p.y = 100; p.vy = 0; p.inv = 2; },
    draw(c) {
      const W = 800, H = 450, T = this.T, cam = this.cam;
      sky(c, W, H, 0, "#BFE6F5", "#FDF3DC");
      c.fillStyle = "#CFE5B5"; for (let i = -1; i < 6; i++) { const x = i * 220 - (cam * .3) % 220; c.beginPath(); c.arc(x + 110, 360, 130, Math.PI, 0); c.fill(); }
      cloud(c, 120 - (cam * .15) % 900 + 900 * (cam * .15 > 120 ? 1 : 0), 70, 1); cloud(c, 520 - (cam * .1) % 900, 100, .8);
      const x0 = Math.floor(cam / T), x1 = Math.min(this.len, x0 + 27);
      for (let x = x0; x < x1; x++) for (let y = 0; y < 14; y++) { const v = this.m[x][y]; if (!v) continue; const px = x * T - cam, py = y * T;
        if (v === 1) { c.fillStyle = "#B57F50"; c.fillRect(px, py, T, T); c.fillStyle = "#7DBB5A"; c.fillRect(px, py, T, 10); c.fillStyle = "#5E9A45"; c.fillRect(px, py + 8, T, 3); }
        else if (v === 2) { c.fillStyle = "#A06E44"; c.fillRect(px, py, T, T); c.fillStyle = "rgba(0,0,0,.08)"; c.fillRect(px + 6, py + 8, 6, 4); c.fillRect(px + 20, py + 20, 5, 4); }
        else if (v === 3) { c.fillStyle = "#D9824B"; rr(c, px + 1, py + 1, T - 2, T - 2, 4); c.fill(); c.strokeStyle = "#8C4A24"; c.lineWidth = 2; c.stroke(); c.beginPath(); c.moveTo(px, py + 16); c.lineTo(px + T, py + 16); c.moveTo(px + 16, py); c.lineTo(px + 16, py + 16); c.stroke(); }
        else if (v === 4 || v === 5) { c.fillStyle = v === 4 ? "#F4C443" : "#C9A37A"; rr(c, px + 1, py + 1, T - 2, T - 2, 5); c.fill(); c.strokeStyle = "#8C5A1C"; c.lineWidth = 2; c.stroke(); if (v === 4) { c.fillStyle = "#8C5A1C"; c.font = "bold 20px 'Baloo 2', sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("?", px + 16, py + 17); } } }
      const fx = this.flag - cam; c.fillStyle = "#6B4630"; c.fillRect(fx, 120, 6, 264); c.fillStyle = "#E5487A"; c.beginPath(); c.moveTo(fx + 6, 124); c.lineTo(fx + 56, 144); c.lineTo(fx + 6, 164); c.fill(); emo(c, "⭐", fx + 26, 144, 16);
      this.coins.forEach(o => { const x = o.x - cam; if (x < -20 || x > 820) return; c.fillStyle = "#F4C443"; c.beginPath(); c.ellipse(x, o.y, 8, 10, 0, 0, 7); c.fill(); c.strokeStyle = "#B8860B"; c.lineWidth = 2; c.stroke(); c.fillStyle = "#FFF3B0"; c.fillRect(x - 2, o.y - 6, 3, 8); });
      (this.pops || []).forEach(o => { c.fillStyle = "#F4C443"; c.beginPath(); c.arc(o.x - cam, o.y, 8, 0, 7); c.fill(); });
      this.enemies.forEach(e => { if (e.dead > .4) return; const x = e.x - cam; if (x < -40 || x > 840) return;
        c.save(); c.translate(x + 13, e.y + 13); if (e.dead) c.scale(1, .4); emo(c, "🐞", 0, 0, 28); c.restore(); });
      const p = this.p; if (!(p.inv && Math.floor(p.inv * 10) % 2)) { const x = p.x - cam, y = p.y;
        c.save(); c.translate(x + 11, y); c.scale(p.face, 1);
        c.fillStyle = "#FFF3DE"; rr(c, -8, 12, 16, 14, 4); c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
        c.fillStyle = "#E5484D"; c.beginPath(); c.ellipse(0, 10, 15, 11, 0, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = "#fff"; c.beginPath(); c.arc(-6, 4, 3, 0, 7); c.arc(5, 2, 3.5, 0, 7); c.fill();
        c.fillStyle = INK; c.fillRect(1, 15, 2.5, 4); c.fillRect(5, 15, 2.5, 4);
        c.fillStyle = "#6B4630"; const leg = p.on && p.vx ? Math.sin(performance.now() / 70) * 3 : 0; c.fillRect(-6 + leg, 26, 5, 3); c.fillRect(2 - leg, 26, 5, 3);
        c.restore(); }
    } });

  /* =============== 2. BOM KẸO (bomber) =============== */
  G.push({ id: "bom", name: "Bom kẹo", icon: "💣", tag: "đặt bom · phá thùng · tìm cửa", desc: "Đặt bom kẹo phá thùng gỗ, hạ hết quái và tìm cánh cửa bí mật.", pad: "dpad", a: "Đặt bom", keys: "⌨️ Máy tính: phím mũi tên để đi, Space để đặt bom",
    init(api) { this.api = api; this.lv = 1; this.build(); },
    build() {
      const C = 15, R = 9, d = this.api.diff; this.C = C; this.R = R; this.S = 50; this.ox = 25;
      const g = []; for (let x = 0; x < C; x++) { g[x] = []; for (let y = 0; y < R; y++) g[x][y] = (x === 0 || y === 0 || x === C - 1 || y === R - 1 || (x % 2 === 0 && y % 2 === 0)) ? 1 : 0; }
      const free = []; for (let x = 1; x < C - 1; x++) for (let y = 1; y < R - 1; y++) if (!g[x][y] && x + y > 3) { if (Math.random() < .42 + d * .06) g[x][y] = 2; else free.push([x, y]); }
      const crates = []; for (let x = 0; x < C; x++) for (let y = 0; y < R; y++) if (g[x][y] === 2) crates.push([x, y]);
      this.items = {}; const ex = pick(crates); this.exit = ex.join(",");
      crates.forEach(c => { const k = c.join(","); if (k !== this.exit && Math.random() < .14) this.items[k] = Math.random() < .5 ? "fire" : "bomb"; });
      this.g = g; this.bombs = []; this.fl = []; this.p = { x: 1, y: 1, inv: 1.5, range: this.p ? this.p.range : 2, max: this.p ? this.p.max : 1 }; this.shown = {};
      const ne = Math.min(free.length, 3 + d + this.lv); this.en = [];
      for (let i = 0; i < ne; i++) { const f = free.splice(ri(0, free.length - 1), 1)[0]; if (!f) break; if (f[0] + f[1] < 6) { i--; if (!free.length) break; continue; } this.en.push({ x: f[0], y: f[1], tx: f[0], ty: f[1], sp: 1.4 + d * .45 + this.lv * .1, smart: Math.random() < d * .25, col: pick(["#9B7FD9", "#E98AA6", "#5FB4D9", "#F2994A"]) }); }
    },
    free(x, y, isP) { if (x < 0 || y < 0 || x >= this.C || y >= this.R) return false; if (this.g[x][y]) return false; if (this.bombs.some(b => b.x === x && b.y === y) && !(isP && Math.round(this.p.x) === x && Math.round(this.p.y) === y)) return false; return true; },
    update(dt, k) {
      const p = this.p, sp = 4.2 * dt; p.inv = Math.max(0, p.inv - dt);
      const dx = (k.right ? 1 : 0) - (k.left ? 1 : 0), dy = (k.down ? 1 : 0) - (k.up ? 1 : 0);
      const tryMove = (ax, ay) => { const cx = Math.round(p.x), cy = Math.round(p.y);
        if (ax) { if (Math.abs(p.y - cy) > .08) { p.y += Math.sign(cy - p.y) * Math.min(sp, Math.abs(cy - p.y)); return; } p.y = cy; const nx = p.x + ax * sp; const tx = ax > 0 ? Math.ceil(nx) : Math.floor(nx);
          if (this.free(tx, cy, true) || (tx === cx)) p.x = nx; else p.x = cx; }
        else { if (Math.abs(p.x - cx) > .08) { p.x += Math.sign(cx - p.x) * Math.min(sp, Math.abs(cx - p.x)); return; } p.x = cx; const ny = p.y + ay * sp; const ty = ay > 0 ? Math.ceil(ny) : Math.floor(ny);
          if (this.free(cx, ty, true) || ty === cy) p.y = ny; else p.y = cy; } };
      if (dx) tryMove(dx, 0); else if (dy) tryMove(0, dy);
      if (k.a && !this.al) { this.al = 1; const bx = Math.round(p.x), by = Math.round(p.y);
        if (this.bombs.length < p.max && !this.bombs.some(b => b.x === bx && b.y === by)) { this.bombs.push({ x: bx, y: by, t: 2.2 }); this.api.sfx("pop"); } }
      if (!k.a) this.al = 0;
      this.bombs.forEach(b => b.t -= dt); const boom = this.bombs.filter(b => b.t <= 0); boom.forEach(b => this.explode(b));
      this.fl.forEach(f => f.t -= dt); this.fl = this.fl.filter(f => f.t > 0);
      const pk = Math.round(p.x) + "," + Math.round(p.y);
      if (this.shown[pk] && this.items[pk] && this.items[pk] !== "taken") { if (this.items[pk] === "fire") { p.range++; this.api.toast("🔥 Bom nổ xa hơn!"); } else { p.max++; this.api.toast("💣 Đặt thêm được 1 bom!"); } this.items[pk] = "taken"; this.api.sfx("streak"); this.api.score(50); }
      if (!p.inv && this.fl.some(f => f.x === Math.round(p.x) && f.y === Math.round(p.y))) this.die();
      this.en.forEach(e => {
        if (Math.abs(e.x - e.tx) < .02 && Math.abs(e.y - e.ty) < .02) { e.x = e.tx; e.y = e.ty;
          const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => this.free(e.x + a, e.y + b));
          if (dirs.length) { let ch; if (e.smart && Math.random() < .6) { dirs.sort((u, v) => (Math.abs(e.x + u[0] - p.x) + Math.abs(e.y + u[1] - p.y)) - (Math.abs(e.x + v[0] - p.x) + Math.abs(e.y + v[1] - p.y))); ch = dirs[0]; }
            else { const same = dirs.find(([a, b]) => a === e.dx && b === e.dy); ch = same && Math.random() < .7 ? same : pick(dirs); }
            e.dx = ch[0]; e.dy = ch[1]; e.tx = e.x + ch[0]; e.ty = e.y + ch[1]; } }
        else { e.x += Math.sign(e.tx - e.x) * Math.min(e.sp * dt, Math.abs(e.tx - e.x)); e.y += Math.sign(e.ty - e.y) * Math.min(e.sp * dt, Math.abs(e.ty - e.y)); }
        if (this.fl.some(f => f.x === Math.round(e.x) && f.y === Math.round(e.y))) { e.dead = 1; this.api.score(100); this.api.sfx("correct"); }
        if (!p.inv && Math.abs(e.x - p.x) < .6 && Math.abs(e.y - p.y) < .6) this.die(); });
      this.en = this.en.filter(e => !e.dead);
      if (!this.en.length && this.shown[this.exit] && pk === this.exit) { this.api.score(400 + this.lv * 100); this.lv++; this.api.sfx("fanfare"); this.api.next("🚪 Qua màn! Màn " + this.lv); this.build(); }
      else if (!this.en.length && !this.told) { this.told = 1; this.api.toast(this.shown[this.exit] ? "Hết quái rồi! Chạy vào cửa 🚪" : "Hết quái rồi! Tìm cánh cửa giấu dưới thùng gỗ 🚪"); }
    },
    explode(b) {
      this.bombs = this.bombs.filter(x => x !== b); this.api.sfx("wrong");
      const add = (x, y) => this.fl.push({ x, y, t: .5 }); add(b.x, b.y);
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, c]) => { for (let i = 1; i <= this.p.range; i++) { const x = b.x + a * i, y = b.y + c * i; const v = this.g[x] && this.g[x][y];
        if (v === 1) break; if (v === 2) { this.g[x][y] = 0; this.shown[x + "," + y] = 1; this.api.score(10); add(x, y); if (x + "," + y === this.exit) this.api.toast("🚪 Tìm thấy cửa!"); break; }
        add(x, y); const ob = this.bombs.find(o => o.x === x && o.y === y); if (ob) ob.t = Math.min(ob.t, .05); } });
    },
    die() { this.api.hurt(); this.p.x = 1; this.p.y = 1; this.p.inv = 2; },
    draw(c) {
      const S = this.S, ox = this.ox; c.fillStyle = "#6E9F55"; c.fillRect(0, 0, 800, 450);
      for (let x = 0; x < this.C; x++) for (let y = 0; y < this.R; y++) { const px = ox + x * S, py = y * S, v = this.g[x][y];
        c.fillStyle = (x + y) % 2 ? "#9CCB7A" : "#A9D487"; c.fillRect(px, py, S, S);
        const k = x + "," + y;
        if (!v && this.shown[k]) { if (k === this.exit) { c.fillStyle = "#8C5A3C"; rr(c, px + 9, py + 6, 32, 40, 6); c.fill(); c.fillStyle = "#F4C443"; c.beginPath(); c.arc(px + 34, py + 28, 3, 0, 7); c.fill(); }
          else if (this.items[k] && this.items[k] !== "taken") emo(c, this.items[k] === "fire" ? "🔥" : "🍬", px + 25, py + 26, 26); }
        if (v === 1) { c.fillStyle = "#8B95A1"; rr(c, px + 1, py + 1, S - 2, S - 2, 6); c.fill(); c.fillStyle = "#A7B1BC"; rr(c, px + 4, py + 4, S - 8, S - 16, 5); c.fill(); }
        if (v === 2) { c.fillStyle = "#D9A066"; rr(c, px + 3, py + 3, S - 6, S - 6, 5); c.fill(); c.strokeStyle = "#8C5A3C"; c.lineWidth = 3; c.stroke(); c.beginPath(); c.moveTo(px + 6, py + 6); c.lineTo(px + S - 6, py + S - 6); c.moveTo(px + S - 6, py + 6); c.lineTo(px + 6, py + S - 6); c.stroke(); } }
      this.bombs.forEach(b => { const px = ox + b.x * S + 25, py = b.y * S + 27, s = 1 + Math.sin(b.t * 12) * .06;
        c.save(); c.translate(px, py); c.scale(s, s); c.fillStyle = "#E5487A"; c.beginPath(); c.moveTo(-14, 0); c.lineTo(-24, -9); c.lineTo(-24, 9); c.fill(); c.beginPath(); c.moveTo(14, 0); c.lineTo(24, -9); c.lineTo(24, 9); c.fill();
        c.fillStyle = "#3B2A4A"; c.beginPath(); c.arc(0, 0, 15, 0, 7); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(-5, -5, 4, 0, 7); c.fill(); c.restore();
        if (Math.floor(b.t * 8) % 2) emo(c, "✨", px + 10, py - 18, 14); });
      this.fl.forEach(f => { const px = ox + f.x * S, py = f.y * S; c.fillStyle = `rgba(255,${120 + Math.floor(f.t * 200)},60,.85)`; rr(c, px + 4, py + 4, S - 8, S - 8, 14); c.fill(); c.fillStyle = "rgba(255,240,180,.9)"; rr(c, px + 14, py + 14, S - 28, S - 28, 8); c.fill(); });
      this.en.forEach(e => { const px = ox + e.x * S + 25, py = e.y * S + 25 + Math.sin(performance.now() / 150 + e.x) * 2;
        c.fillStyle = e.col; c.beginPath(); c.arc(px, py - 2, 17, Math.PI, 0); c.lineTo(px + 17, py + 15); for (let i = 0; i < 4; i++) c.lineTo(px + 17 - (i + .5) * 8.5, py + (i % 2 ? 15 : 9)); c.lineTo(px - 17, py + 15); c.closePath(); c.fill();
        c.fillStyle = "#fff"; c.beginPath(); c.arc(px - 6, py - 3, 5, 0, 7); c.arc(px + 6, py - 3, 5, 0, 7); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(px - 5, py - 2, 2.4, 0, 7); c.arc(px + 7, py - 2, 2.4, 0, 7); c.fill(); });
      const p = this.p; if (!(p.inv && Math.floor(p.inv * 10) % 2)) { const px = ox + p.x * S + 25, py = p.y * S + 27;
        c.fillStyle = "#FFDDB8"; c.beginPath(); c.arc(px, py + 2, 15, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
        c.fillStyle = "#fff"; c.beginPath(); c.arc(px - 8, py - 13, 8, 0, 7); c.arc(px, py - 17, 9, 0, 7); c.arc(px + 8, py - 13, 8, 0, 7); c.fill(); c.stroke(); c.fillRect(px - 12, py - 12, 24, 6);
        c.fillStyle = INK; c.beginPath(); c.arc(px - 5, py + 1, 2, 0, 7); c.arc(px + 5, py + 1, 2, 0, 7); c.fill(); c.beginPath(); c.arc(px, py + 6, 4, 0, Math.PI); c.stroke(); }
    } });

  /* =============== 3. MÊ CUNG BÁNH BAO (maze chase) =============== */
  const MAZE = [
    "###################",
    "#o.......#.......o#",
    "#.##.###.#.###.##.#",
    "#.................#",
    "#.##.#.##-##.#.##.#",
    "#....#.#GGG#.#....#",
    "####.#.#####.#.####",
    "#........P........#",
    "#.##.###.#.###.##.#",
    "#o..#....#....#..o#",
    "###################"];
  G.push({ id: "me", name: "Mê cung bánh bao", icon: "🥟", tag: "ăn hạt cơm · né vi khuẩn", desc: "Điều khiển bánh bao ăn hết hạt cơm, né vi khuẩn. Ăn bánh bao vàng để phản công!", pad: "dpad", a: null, keys: "⌨️ Máy tính: phím mũi tên để đi",
    init(api) { this.api = api; this.lv = 1; this.build(); },
    build() {
      this.S = 40; this.ox = 20; this.oy = 5; this.w = []; this.dots = {}; let ghosts = [];
      MAZE.forEach((row, y) => [...row].forEach((ch, x) => { (this.w[x] = this.w[x] || [])[y] = ch === "#"; if (ch === ".") this.dots[x + "," + y] = 1; if (ch === "o") this.dots[x + "," + y] = 2; if (ch === "P") this.start = [x, y]; if (ch === "G") ghosts.push([x, y]); if (ch === "-") this.door = [x, y]; }));
      this.left = Object.keys(this.dots).length; this.reset(); const d = this.api.diff, n = Math.min(4, 2 + d + (this.lv > 2 ? 1 : 0));
      const cols = ["#E5486F", "#2FBF94", "#8B6CF0", "#F2994A"];
      this.gh = []; for (let i = 0; i < n; i++) { const g = ghosts[i % 3]; this.gh.push({ x: g[0], y: g[1], tx: g[0], ty: g[1], hx: g[0], hy: g[1], col: cols[i], wait: i * 2.5, dx: 0, dy: -1 }); }
      this.fright = 0;
    },
    reset() { this.p = { x: this.start[0], y: this.start[1], tx: this.start[0], ty: this.start[1], dx: 0, dy: 0, qx: 0, qy: 0, inv: 1.5, mouth: 0 }; (this.gh || []).forEach(g => { g.x = g.tx = g.hx; g.y = g.ty = g.hy; g.wait = 2; }); },
    open(x, y, ghost) { if (x < 0) x = 18; if (x > 18) x = 0; if (this.w[x] && this.w[x][y]) return false; if (!ghost && this.door && x === this.door[0] && y === this.door[1]) return false; return true; },
    update(dt, k) {
      const p = this.p, d = this.api.diff, ps = (4.6 + this.lv * .1) * dt;
      if (k.left) { p.qx = -1; p.qy = 0; } else if (k.right) { p.qx = 1; p.qy = 0; } else if (k.up) { p.qx = 0; p.qy = -1; } else if (k.down) { p.qx = 0; p.qy = 1; }
      if (p.x === p.tx && p.y === p.ty) {
        if ((p.qx || p.qy) && this.open(p.x + p.qx, p.y + p.qy)) { p.dx = p.qx; p.dy = p.qy; }
        if ((p.dx || p.dy) && this.open(p.x + p.dx, p.y + p.dy)) { p.tx = p.x + p.dx; p.ty = p.y + p.dy; } else { p.dx = p.dy = 0; }
      } else if (p.qx === -p.dx && p.qy === -p.dy && (p.qx || p.qy)) { p.tx -= p.dx; p.ty -= p.dy; p.dx = p.qx; p.dy = p.qy; }
      const step = (o, s) => { o.x += Math.sign(o.tx - o.x) * Math.min(s, Math.abs(o.tx - o.x)); o.y += Math.sign(o.ty - o.y) * Math.min(s, Math.abs(o.ty - o.y));
        if (o.tx < 0) { o.tx = 18; o.x = 18.99; } if (o.tx > 18) { o.tx = 0; o.x = -.99; }
        if (Math.abs(o.x - o.tx) < 1e-3) o.x = o.tx; if (Math.abs(o.y - o.ty) < 1e-3) o.y = o.ty; };
      step(p, ps); p.mouth += dt * 10; p.inv = Math.max(0, p.inv - dt);
      const key = Math.round(p.x) + "," + Math.round(p.y);
      if (this.dots[key]) { if (this.dots[key] === 2) { this.fright = 6 - d; this.api.toast("🥟 Phản công!"); this.api.sfx("streak"); this.api.score(50); } else { this.api.score(10); if (Math.random() < .3) this.api.sfx("tick"); } delete this.dots[key]; this.left--; }
      if (this.left <= 0) { this.api.score(500 + this.lv * 100); this.lv++; this.api.sfx("fanfare"); this.api.next("🍚 Sạch bóng! Màn " + this.lv); this.build(); return; }
      this.fright = Math.max(0, this.fright - dt);
      this.gh.forEach(g => {
        if (g.wait > 0) { g.wait -= dt; return; }
        const gs = (this.fright ? 2.2 : 3 + d * .55 + this.lv * .12) * dt;
        if (g.x === g.tx && g.y === g.ty) {
          let dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => this.open(g.x + a, g.y + b, true) && !(a === -g.dx && b === -g.dy));
          if (!dirs.length) dirs = [[-g.dx, -g.dy]];
          let ch; const chase = !this.fright && Math.random() < .45 + d * .15;
          if (this.fright) dirs.sort((u, v) => (Math.hypot(g.x + v[0] - p.x, g.y + v[1] - p.y)) - (Math.hypot(g.x + u[0] - p.x, g.y + u[1] - p.y)));
          else if (chase) dirs.sort((u, v) => (Math.hypot(g.x + u[0] - p.x, g.y + u[1] - p.y)) - (Math.hypot(g.x + v[0] - p.x, g.y + v[1] - p.y)));
          ch = (this.fright || chase) ? dirs[0] : pick(dirs); g.dx = ch[0]; g.dy = ch[1]; g.tx = g.x + ch[0]; g.ty = g.y + ch[1]; }
        step(g, gs);
        if (Math.abs(g.x - p.x) < .7 && Math.abs(g.y - p.y) < .7) {
          if (this.fright) { this.api.score(200); this.api.sfx("correct"); g.x = g.tx = g.hx; g.y = g.ty = g.hy; g.wait = 3; }
          else if (!p.inv) { this.api.hurt(); this.reset(); } } });
    },
    draw(c) {
      const S = this.S, ox = this.ox, oy = this.oy; c.fillStyle = "#24304A"; c.fillRect(0, 0, 800, 450);
      for (let x = 0; x < 19; x++) for (let y = 0; y < 11; y++) if (this.w[x][y]) { c.fillStyle = "#4E6BB0"; rr(c, ox + x * S + 3, oy + y * S + 3, S - 6, S - 6, 9); c.fill(); c.fillStyle = "#6F8ED1"; rr(c, ox + x * S + 7, oy + y * S + 6, S - 14, 8, 4); c.fill(); }
      if (this.door) { c.fillStyle = "#F4C443"; c.fillRect(ox + this.door[0] * S + 4, oy + this.door[1] * S + 17, S - 8, 6); }
      Object.keys(this.dots).forEach(k => { const [x, y] = k.split(",").map(Number); const px = ox + x * S + 20, py = oy + y * S + 20;
        if (this.dots[k] === 2) { const s = 1 + Math.sin(performance.now() / 200) * .12; c.save(); c.translate(px, py); c.scale(s, s); c.fillStyle = "#F4C443"; c.beginPath(); c.arc(0, 2, 11, Math.PI, 0); c.quadraticCurveTo(11, 10, 0, 10); c.quadraticCurveTo(-11, 10, -11, 2); c.fill(); c.restore(); }
        else { c.fillStyle = "#FFF6E0"; c.beginPath(); c.ellipse(px, py, 3, 4.5, .6, 0, 7); c.fill(); } });
      this.gh.forEach(g => { const px = ox + g.x * S + 20, py = oy + g.y * S + 20, fr = this.fright, blink = fr && fr < 1.5 && Math.floor(fr * 6) % 2;
        c.fillStyle = fr ? (blink ? "#fff" : "#7FA7E8") : g.col; c.beginPath();
        for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, r = 15 + (i % 2 ? 4 : 0); c.lineTo(px + Math.cos(a + performance.now() / 600) * r, py + Math.sin(a + performance.now() / 600) * r); } c.closePath(); c.fill();
        c.fillStyle = "#fff"; c.beginPath(); c.arc(px - 5, py - 2, 5, 0, 7); c.arc(px + 5, py - 2, 5, 0, 7); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(px - 5 + g.dx * 2, py - 2 + g.dy * 2, 2.3, 0, 7); c.arc(px + 5 + g.dx * 2, py - 2 + g.dy * 2, 2.3, 0, 7); c.fill(); });
      const p = this.p; if (!(p.inv && Math.floor(p.inv * 10) % 2)) { const px = ox + p.x * S + 20, py = oy + p.y * S + 20, mo = (Math.sin(p.mouth) + 1) * 3.2;
        c.fillStyle = "#FFF4DD"; c.beginPath(); c.arc(px, py + 2, 16, Math.PI, 0); c.lineTo(px + 16, py + 4); c.quadraticCurveTo(px + 16, py + 17, px, py + 17); c.quadraticCurveTo(px - 16, py + 17, px - 16, py + 4); c.closePath(); c.fill();
        c.strokeStyle = "#E3C79B"; c.lineWidth = 2; c.beginPath(); for (let i = -2; i <= 2; i++) { c.moveTo(px + i * 4, py - 14); c.lineTo(px + i * 2, py - 6); } c.stroke();
        c.fillStyle = INK; c.beginPath(); c.arc(px - 6, py + 2, 2.2, 0, 7); c.arc(px + 6, py + 2, 2.2, 0, 7); c.fill();
        c.fillStyle = "#C9505E"; c.beginPath(); c.ellipse(px, py + 9, 4, 1 + mo / 2, 0, 0, 7); c.fill();
        c.fillStyle = "rgba(233,138,166,.6)"; c.beginPath(); c.arc(px - 10, py + 7, 3, 0, 7); c.arc(px + 10, py + 7, 3, 0, 7); c.fill(); }
    } });

  /* =============== 4. ĐUA XE (racer) =============== */
  G.push({ id: "xe", name: "Đua xe đường phố", icon: "🏎️", tag: "lách xe · nhặt sao · về đích", desc: "Lái xe lách qua dòng xe, nhặt sao và chạy qua các chặng đường.", pad: "lr", a: null, keys: "⌨️ Máy tính: ← → để lách xe",
    init(api) { this.api = api; this.lv = 1; this.p = { x: 400, inv: 1 }; this.obs = []; this.dist = 0; this.scroll = 0; this.spawn = 0; this.trees = [...Array(10)].map((_, i) => ({ side: i % 2, y: i * 90 })); },
    update(dt, k) {
      const d = this.api.diff, sp = 260 + d * 60 + Math.min(this.lv, 10) * 25, p = this.p;
      p.x = clamp(p.x + ((k.right ? 1 : 0) - (k.left ? 1 : 0)) * 330 * dt, 245, 555); p.inv = Math.max(0, p.inv - dt);
      this.scroll = (this.scroll + sp * dt) % 60; this.dist += sp * dt / 10; this.trees.forEach(t => { t.y += sp * dt; if (t.y > 480) t.y -= 900; });
      this.spawn -= dt;
      if (this.spawn <= 0) { this.spawn = clamp(1.1 - d * .18 - this.lv * .05, .35, 2);
        const lane = ri(0, 3), x = 265 + lane * 90; if (Math.random() < .2) this.obs.push({ x, y: -40, t: "star", v: 0 }); else this.obs.push({ x, y: -70, t: "car", v: rnd(60, 140), col: pick(["#3D9BF0", "#2FBF94", "#8B6CF0", "#F2994A", "#F4C443"]) }); }
      this.obs.forEach(o => { o.y += (sp - o.v) * dt;
        if (Math.abs(o.x - p.x) < (o.t === "car" ? 40 : 34) && Math.abs(o.y - 370) < (o.t === "car" ? 58 : 34)) {
          if (o.t === "star") { o.gone = 1; this.api.score(50); this.api.sfx("tick"); }
          else if (!p.inv) { this.api.hurt(); p.inv = 2; this.obs.forEach(x => { if (x.y > 200) x.gone = 1; }); } } });
      this.obs = this.obs.filter(o => o.y < 520 && !o.gone);
      this.api.score(sp * dt / 25);
      if (this.dist > this.lv * 1500) { this.lv++; this.api.score(300); this.api.sfx("fanfare"); this.api.next("🏁 Qua chặng " + (this.lv - 1) + "! Tốc độ tăng"); }
    },
    car(c, x, y, col, me) { c.save(); c.translate(x, y); c.fillStyle = "rgba(0,0,0,.18)"; rr(c, -24, -40, 52, 86, 14); c.fill();
      c.fillStyle = col; rr(c, -26, -44, 52, 88, 14); c.fill(); c.strokeStyle = INK; c.lineWidth = 2.5; c.stroke();
      c.fillStyle = "#CFEAF6"; rr(c, -18, me ? -26 : 10, 36, 18, 5); c.fill(); c.stroke(); rr(c, -18, me ? 14 : -26, 36, 12, 4); c.fill(); c.stroke();
      c.fillStyle = INK; [[-30, -30], [22, -30], [-30, 16], [22, 16]].forEach(([a, b]) => { rr(c, a, b, 8, 18, 3); c.fill(); });
      if (me) { c.fillStyle = "#fff"; c.fillRect(-4, -44, 8, 88); } c.restore(); },
    draw(c) {
      c.fillStyle = "#8CC56B"; c.fillRect(0, 0, 800, 450); c.fillStyle = "#7BB35C"; for (let y = -60 + this.scroll * 2 % 120; y < 450; y += 120) { c.fillRect(0, y, 220, 60); c.fillRect(580, y + 60, 220, 60); }
      this.trees.forEach(t => emo(c, t.side ? "🌳" : "🌴", t.side ? 690 : 110, t.y, 46));
      c.fillStyle = "#5B5F6B"; c.fillRect(220, 0, 360, 450); c.fillStyle = "#fff"; c.fillRect(222, 0, 6, 450); c.fillRect(572, 0, 6, 450);
      c.fillStyle = "#F4E9C9"; for (let l = 1; l < 4; l++) for (let y = -60 + this.scroll; y < 450; y += 60) c.fillRect(220 + l * 90 - 3, y, 6, 32);
      this.obs.forEach(o => { if (o.t === "star") { const s = 1 + Math.sin(performance.now() / 150) * .1; c.save(); c.translate(o.x, o.y); c.scale(s, s); emo(c, "⭐", 0, 0, 34); c.restore(); } else this.car(c, o.x, o.y, o.col); });
      if (!(this.p.inv && Math.floor(this.p.inv * 10) % 2)) this.car(c, this.p.x, 370, "#E5484D", true);
      c.fillStyle = "rgba(255,255,255,.85)"; rr(c, 10, 10, 170, 40, 12); c.fill(); c.fillStyle = INK; c.font = "bold 18px Quicksand, sans-serif"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText("🛣️ " + Math.floor(this.dist) + " m · chặng " + this.lv, 22, 30);
    } });

  /* =============== 5. CHIM CÁNH CỤT PHIÊU LƯU (runner) =============== */
  G.push({ id: "cut", name: "Chim cánh cụt phiêu lưu", icon: "🐧", tag: "nhảy đôi · bắt cá · né khe nứt", desc: "Chạy trên băng Nam Cực, nhảy (2 lần) qua khe nứt và người tuyết, bắt cá.", pad: "none", a: "Nhảy", keys: "⌨️ Space / ↑ hoặc chạm vào màn hình để nhảy (nhảy được 2 lần)",
    init(api) { this.api = api; this.lv = 1; this.t = 0; this.p = { y: 330, vy: 0, jumps: 0, inv: 1 }; this.obs = []; this.next = 1.2; this.bg = 0; this.dist = 0; },
    update(dt, k) {
      const d = this.api.diff, sp = 280 + d * 55 + Math.min(this.lv, 10) * 25, p = this.p, G0 = 360;
      this.bg += sp * dt; this.dist += sp * dt / 12;
      if (k.a || k.up) { if (!this.jl && p.jumps < 2) { p.vy = p.jumps ? -560 : -640; p.jumps++; this.api.sfx("click"); } this.jl = 1; } else this.jl = 0;
      const py0 = p.y; p.vy += 1800 * dt; p.y += p.vy * dt; p.inv = Math.max(0, p.inv - dt);
      const overGap = this.obs.some(o => o.t === "gap" && o.x < 150 && o.x + o.w > 170);
      if (!overGap && p.vy >= 0 && p.y >= G0 - 30 && py0 <= G0 - 28) { p.y = G0 - 30; p.vy = 0; p.jumps = 0; }
      if (p.y > 470) { this.api.hurt(); p.y = 200; p.vy = 0; p.inv = 2; this.obs = this.obs.filter(o => o.x > 500); }
      this.next -= dt;
      if (this.next <= 0) { const r = Math.random(); const gapW = 70 + d * 15;
        if (r < .35) this.obs.push({ t: "gap", x: 820, w: gapW }); else if (r < .7) this.obs.push({ t: pick(["ice", "snow"]), x: 820, w: 40 });
        if (Math.random() < .7) this.obs.push({ t: "fish", x: 900 + rnd(0, 120), y: rnd(190, 300), w: 30 });
        this.next = clamp(rnd(1.0, 1.8) - d * .15 - this.lv * .05, .55, 2); }
      this.obs.forEach(o => { o.x -= sp * dt;
        if (o.t === "fish" && Math.abs(o.x - 160) < 28 && Math.abs(o.y - (p.y + 15)) < 34) { o.gone = 1; this.api.score(30); this.api.sfx("tick"); }
        if ((o.t === "ice" || o.t === "snow") && !p.inv && o.x < 175 && o.x + o.w > 145 && p.y + 30 > G0 - (o.t === "snow" ? 62 : 44)) { this.api.hurt(); p.inv = 2; o.gone = 1; } });
      this.obs = this.obs.filter(o => o.x > -150 && !o.gone);
      this.api.score(sp * dt / 25);
      if (this.dist > this.lv * 1200) { this.lv++; this.api.score(300); this.api.sfx("fanfare"); this.api.next("🧊 Chặng " + this.lv + "! Nhanh hơn rồi"); }
    },
    draw(c) {
      sky(c, 800, 450, 0, "#BFE3F6", "#EAF6FB");
      c.fillStyle = "#D6ECF7"; for (let i = -1; i < 5; i++) { const x = i * 260 - (this.bg * .2) % 260; c.beginPath(); c.moveTo(x, 360); c.lineTo(x + 130, 180); c.lineTo(x + 260, 360); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.moveTo(x + 100, 220); c.lineTo(x + 130, 180); c.lineTo(x + 160, 220); c.fill(); c.fillStyle = "#D6ECF7"; }
      c.fillStyle = "#FFFFFF"; c.fillRect(0, 360, 800, 90); c.fillStyle = "#CFE6F2"; c.fillRect(0, 360, 800, 6);
      this.obs.forEach(o => { if (o.t === "gap") { c.fillStyle = "#3C6E91"; c.fillRect(o.x, 360, o.w, 90); c.fillStyle = "#2B5574"; c.fillRect(o.x, 360, o.w, 14); } });
      this.obs.forEach(o => {
        if (o.t === "ice") { c.fillStyle = "#A8DCF0"; rr(c, o.x, 316, 44, 44, 6); c.fill(); c.strokeStyle = "#5FA8C9"; c.lineWidth = 2.5; c.stroke(); c.fillStyle = "rgba(255,255,255,.7)"; c.fillRect(o.x + 8, 324, 8, 18); }
        if (o.t === "snow") { c.fillStyle = "#fff"; c.strokeStyle = "#9CC5DA"; c.lineWidth = 2.5; c.beginPath(); c.arc(o.x + 20, 340, 20, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(o.x + 20, 308, 14, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(o.x + 15, 305, 2, 0, 7); c.arc(o.x + 25, 305, 2, 0, 7); c.fill(); c.fillStyle = "#F2994A"; c.beginPath(); c.moveTo(o.x + 20, 309); c.lineTo(o.x + 32, 311); c.lineTo(o.x + 20, 313); c.fill(); }
        if (o.t === "fish") emo(c, "🐟", o.x, o.y + Math.sin(performance.now() / 200 + o.x) * 4, 30); });
      const p = this.p; if (!(p.inv && Math.floor(p.inv * 10) % 2)) { const x = 160, y = p.y + 15, w = Math.sin(performance.now() / 80) * (p.jumps ? 0 : 3);
        c.fillStyle = "#F2994A"; c.beginPath(); c.ellipse(x - 7 + w, y + 16, 7, 3, 0, 0, 7); c.ellipse(x + 7 - w, y + 16, 7, 3, 0, 0, 7); c.fill();
        c.fillStyle = "#2C3446"; c.beginPath(); c.ellipse(x, y, 17, 20, 0, 0, 7); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.ellipse(x + 3, y + 3, 11, 15, 0, 0, 7); c.fill();
        c.fillStyle = "#2C3446"; c.beginPath(); c.ellipse(x - 15, y + 2, 5, 12, p.jumps ? -1 : -.3, 0, 7); c.fill();
        c.fillStyle = "#fff"; c.beginPath(); c.arc(x + 6, y - 10, 4, 0, 7); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(x + 7, y - 10, 2, 0, 7); c.fill();
        c.fillStyle = "#F4C443"; c.beginPath(); c.moveTo(x + 12, y - 6); c.lineTo(x + 22, y - 3); c.lineTo(x + 12, y); c.fill();
        c.fillStyle = "#E5487A"; c.fillRect(x - 10, y - 4, 20, 4); }
      c.fillStyle = "rgba(255,255,255,.85)"; rr(c, 10, 10, 160, 40, 12); c.fill(); c.fillStyle = INK; c.font = "bold 18px Quicksand, sans-serif"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText("❄️ " + Math.floor(this.dist) + " m", 22, 30);
    } });

  /* =============== 6. VƯỜN RAU NỔI GIẬN (lane defense) =============== */
  const PLANTS = { pea: { e: "🌱", name: "Đậu bắn", cost: 50, hp: 6 }, sun: { e: "🌻", name: "Hướng dương", cost: 25, hp: 5 }, nut: { e: "🥥", name: "Dừa chắn", cost: 50, hp: 30 }, chili: { e: "🌶️", name: "Ớt nổ", cost: 125, hp: 99 } };
  const FOES = [{ e: "🍔", hp: 10, sp: 15 }, { e: "🍩", hp: 6, sp: 26 }, { e: "🍟", hp: 22, sp: 11 }, { e: "🥤", hp: 14, sp: 18 }];
  G.push({ id: "vuon", name: "Vườn rau nổi giận", icon: "🌻", tag: "trồng cây · chặn đồ ăn vặt", desc: "Đồ ăn vặt kéo đến phá vườn! Nhặt nắng ☀️, trồng cây bắn đậu để bảo vệ ngôi nhà.", pad: "none", a: null, touch: true, keys: "👆 Chạm vào ☀️ để nhặt nắng, chọn cây ở trên rồi chạm vào ô cỏ để trồng",
    init(api) { this.api = api; this.lv = 1; this.build(); },
    build() { const d = this.api.diff; this.R = 5; this.C = 9; this.cw = 78; this.ch = 72; this.x0 = 74; this.y0 = 86;
      this.grid = [...Array(5)].map(() => Array(9).fill(null)); this.foes = []; this.peas = []; this.suns = []; this.sunAmt = d === 0 ? 200 : 150; this.sel = "pea";
      this.total = 8 + d * 4 + this.lv * 3; this.spawned = 0; this.spawnT = 8; this.skyT = 4; this.fx = []; },
    tap(x, y) {
      for (const s of this.suns) if (Math.hypot(s.x - x, s.y - y) < 30) { s.got = 1; this.sunAmt += 25; this.api.sfx("tick"); return; }
      const keys = Object.keys(PLANTS); for (let i = 0; i < keys.length; i++) { const bx = 150 + i * 92; if (x > bx && x < bx + 84 && y > 6 && y < 74) { this.sel = keys[i]; this.api.sfx("click"); return; } }
      const cx = Math.floor((x - this.x0) / this.cw), cy = Math.floor((y - this.y0) / this.ch);
      if (cx >= 0 && cx < 9 && cy >= 0 && cy < 5 && !this.grid[cy][cx]) { const P = PLANTS[this.sel];
        if (this.sunAmt < P.cost) { this.api.toast("☀️ Chưa đủ nắng (cần " + P.cost + ")"); this.api.sfx("wrong"); return; }
        this.sunAmt -= P.cost; this.grid[cy][cx] = { k: this.sel, hp: P.hp, t: this.sel === "chili" ? .8 : 1 }; this.api.sfx("pop"); }
    },
    update(dt) {
      const d = this.api.diff; this.skyT -= dt;
      if (this.skyT <= 0) { this.skyT = 7 + d; this.suns.push({ x: rnd(120, 760), y: -20, ty: rnd(140, 420), life: 9 }); }
      this.suns.forEach(s => { if (s.y < s.ty) s.y += 60 * dt; s.life -= dt; if (s.life < 0) s.got = 1; }); this.suns = this.suns.filter(s => !s.got);
      this.spawnT -= dt;
      if (this.spawnT <= 0 && this.spawned < this.total) { this.spawned++; const f = FOES[ri(0, Math.min(3, d + Math.floor(this.lv / 2)))]; const row = ri(0, 4);
        this.foes.push({ e: f.e, hp: f.hp * (1 + this.lv * .12), max: f.hp * (1 + this.lv * .12), sp: f.sp * (1 + d * .15), row, x: 800 + rnd(0, 30), eat: 0 });
        this.spawnT = clamp(rnd(4, 7) - d * .8 - this.lv * .3 - this.spawned * .08, 1.2, 8); }
      for (let r = 0; r < 5; r++) for (let c2 = 0; c2 < 9; c2++) { const pl = this.grid[r][c2]; if (!pl) continue; pl.t -= dt;
        const px = this.x0 + c2 * this.cw + 39, py = this.y0 + r * this.ch + 36;
        if (pl.k === "pea" && pl.t <= 0 && this.foes.some(f => f.row === r && f.x > px)) { pl.t = 1.4; this.peas.push({ x: px + 16, y: py - 6, row: r }); }
        if (pl.k === "sun" && pl.t <= 0) { pl.t = 9; this.suns.push({ x: px + rnd(-10, 10), y: py - 10, ty: py, life: 8 }); }
        if (pl.k === "chili" && pl.t <= 0) { this.foes.forEach(f => { if (f.row === r) f.hp = 0; }); this.fx.push({ row: r, t: .6 }); this.grid[r][c2] = null; this.api.sfx("wrong"); } }
      this.peas.forEach(p => { p.x += 320 * dt; const f = this.foes.find(f => f.row === p.row && Math.abs(f.x - p.x) < 20); if (f) { f.hp -= 1; p.gone = 1; } if (p.x > 820) p.gone = 1; }); this.peas = this.peas.filter(p => !p.gone);
      this.foes.forEach(f => { const col = Math.floor((f.x - 20 - this.x0) / this.cw), pl = col >= 0 && col < 9 ? this.grid[f.row][col] : null;
        if (pl && f.x - 20 < this.x0 + col * this.cw + 70) { pl.hp -= dt; if (pl.hp <= 0) this.grid[f.row][col] = null; } else f.x -= f.sp * dt;
        if (f.hp <= 0 && !f.dead) { f.dead = 1; this.api.score(60); }
        if (f.x < this.x0 - 20 && !f.dead) { f.dead = 1; this.api.hurt(); this.api.toast("🏠 Đồ ăn vặt lọt vào nhà!"); } });
      this.foes = this.foes.filter(f => !f.dead); this.fx.forEach(e => e.t -= dt); this.fx = this.fx.filter(e => e.t > 0);
      if (this.spawned >= this.total && !this.foes.length) { this.api.score(400 + this.lv * 100); this.lv++; this.api.sfx("fanfare"); this.api.next("🌻 Bảo vệ thành công! Đợt " + this.lv); this.build(); }
    },
    draw(c) {
      c.fillStyle = "#E9DDBF"; c.fillRect(0, 0, 800, 450);
      for (let r = 0; r < 5; r++) for (let k = 0; k < 9; k++) { c.fillStyle = (r + k) % 2 ? "#8DC26A" : "#9CCF77"; c.fillRect(this.x0 + k * this.cw, this.y0 + r * this.ch, this.cw, this.ch); }
      c.fillStyle = "#C98B5B"; c.fillRect(0, this.y0, this.x0, 360); emo(c, "🏡", 36, 260, 52);
      c.fillStyle = "rgba(255,255,255,.92)"; rr(c, 8, 8, 132, 66, 14); c.fill(); emo(c, "☀️", 38, 41, 30); c.fillStyle = INK; c.font = "bold 26px 'Baloo 2', sans-serif"; c.textAlign = "left"; c.fillText(this.sunAmt, 62, 43);
      Object.keys(PLANTS).forEach((k, i) => { const P = PLANTS[k], bx = 150 + i * 92, ok = this.sunAmt >= P.cost;
        c.fillStyle = this.sel === k ? "#FFF3B0" : "rgba(255,255,255,.92)"; rr(c, bx, 8, 84, 66, 12); c.fill(); c.strokeStyle = this.sel === k ? "#E89A20" : "#D9C9A8"; c.lineWidth = 3; c.stroke();
        c.globalAlpha = ok ? 1 : .4; emo(c, P.e, bx + 42, 32, 28); c.fillStyle = INK; c.font = "bold 13px Quicksand, sans-serif"; c.textAlign = "center"; c.fillText("☀️" + P.cost, bx + 42, 62); c.globalAlpha = 1; });
      c.fillStyle = INK; c.font = "bold 15px Quicksand, sans-serif"; c.textAlign = "right"; c.fillText("Đợt " + this.lv + " · còn " + (this.total - this.spawned + this.foes.length) + " 🍔", 790, 30);
      for (let r = 0; r < 5; r++) for (let k = 0; k < 9; k++) { const pl = this.grid[r][k]; if (!pl) continue; const x = this.x0 + k * this.cw + 39, y = this.y0 + r * this.ch + 38;
        const b = Math.sin(performance.now() / 300 + k) * 2; emo(c, PLANTS[pl.k].e, x, y + b, pl.k === "chili" ? 32 + (1 - pl.t) * 20 : 40); }
      this.fx.forEach(e => { c.fillStyle = `rgba(255,120,40,${e.t})`; c.fillRect(this.x0, this.y0 + e.row * this.ch, 9 * this.cw, this.ch); });
      this.peas.forEach(p => { c.fillStyle = "#5E9A45"; c.beginPath(); c.arc(p.x, p.y, 7, 0, 7); c.fill(); c.fillStyle = "#A8DD7E"; c.beginPath(); c.arc(p.x - 2, p.y - 2, 3, 0, 7); c.fill(); });
      this.foes.forEach(f => { const y = this.y0 + f.row * this.ch + 36 + Math.sin(performance.now() / 160 + f.x) * 3; emo(c, f.e, f.x, y, 42);
        c.fillStyle = "rgba(0,0,0,.25)"; c.fillRect(f.x - 18, y - 30, 36, 5); c.fillStyle = "#E5486F"; c.fillRect(f.x - 18, y - 30, 36 * Math.max(0, f.hp / f.max), 5); });
      this.suns.forEach(s => { const r = 22 + Math.sin(performance.now() / 200) * 2; c.fillStyle = "rgba(255,214,90,.35)"; c.beginPath(); c.arc(s.x, s.y, r + 8, 0, 7); c.fill(); emo(c, "☀️", s.x, s.y, 36); });
    } });
})();
