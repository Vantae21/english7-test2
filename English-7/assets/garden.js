/* English 7 · Ms. Kim Anh — Khu vườn học tập
   - E7Garden.stats(subs, games): tính điểm vườn, từ đã ôn, điểm cao, độ chăm chỉ cho từng học sinh
   - E7Garden.svg(points, name): vẽ khu vườn theo số điểm (phong cách tranh vẽ tay) */
(function () {
  const LEVELS = [
    [0, "Hòn đảo hoang", "🪨"], [20, "Cỏ xanh trở lại", "🌱"], [50, "Thảm hoa dại", "🌼"], [90, "Lối đi lát đá", "🪨"],
    [140, "Luống rau nhỏ", "🥕"], [200, "Hàng rào & đèn vườn", "🏮"], [280, "Cây liễu lớn", "🌳"], [380, "Xích đu dưới tán liễu", "🪢"],
    [500, "Hoa sen & đàn vịt", "🪷"], [650, "Thảm picnic", "🧺"], [820, "Cầu tàu gỗ", "⚓"], [1000, "Thuyền chèo", "🚣"],
    [1250, "Cây cầu trắng", "🌉"], [1600, "Vọng lâu & đom đóm", "✨"]
  ];
  const isE7 = l => String(l || "").indexOf("English 7") === 0;
  const norm = s => String(s || "").trim().replace(/\s+/g, " ").toLowerCase();
  const dayKey = t => { const d = new Date(t); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
  function level(p) { let i = 0; while (i + 1 < LEVELS.length && p >= LEVELS[i + 1][0]) i++; return i; }
  function levelInfo(p) {
    const i = level(p), cur = LEVELS[i], nx = LEVELS[i + 1];
    return { i, name: cur[1], icon: cur[2], next: nx ? nx[0] : null, nextName: nx ? nx[1] : null, nextIcon: nx ? nx[2] : null,
      pct: nx ? Math.round((p - cur[0]) / (nx[0] - cur[0]) * 100) : 100 };
  }
  const VOC = () => new Set((window.E7_VOCAB || []).map(w => w[0].toLowerCase()));
  const parseCls = n => (window.E7Student ? E7Student.parse(n).cls : ((String(n).match(/7\s*a\s*1[0-3]/i) || [""])[0].replace(/\s/g, "").toUpperCase()));

  function stats(subs, games) {
    const voc = VOC(), S = {};
    const st = nm => { const k = norm(nm); return S[k] = S[k] || { name: String(nm).trim(), cls: parseCls(nm), points: 0, words: new Set(), sets: {}, attempts: 0, retries: 0, games: 0, days: new Set(), lastSubmit: null, lastMark: null, lastSet: "", lastSeen: null }; };
    const seen = (x, t) => { const d = new Date(t); if (!x.lastSeen || d > x.lastSeen) x.lastSeen = d; x.days.add(dayKey(t)); };
    (subs || []).filter(s => isE7(s.lesson) && s.name && s.name !== "(chưa nhập tên)").slice().sort((a, b) => new Date(a.time) - new Date(b.time)).forEach(s => {
      const x = st(s.name), mark = +s.mark || 0, retry = /làm lại/.test(s.set || ""), set = String(s.set || "").replace(/\s*\(làm lại.*$/, "");
      if (retry) { x.retries++; x.points += 2 + Math.round(mark); }
      else { x.attempts++; x.points += 4 + Math.round(mark * 2); if (!(set in x.sets)) x.points += 10; x.sets[set] = Math.max(x.sets[set] == null ? -1 : x.sets[set], mark); }
      const t = new Date(s.time); if (!x.lastSubmit || t >= x.lastSubmit) { x.lastSubmit = t; x.lastMark = mark; x.lastSet = s.set; }
      seen(x, s.time);
    });
    (games || []).filter(g => isE7(g.lesson) && g.name && g.name !== "(chưa nhập tên)").forEach(g => {
      const x = st(g.name); x.games++; x.points += 3 + Math.min(15, +g.score || 0);
      const ps = Array.isArray(g.pairs) ? g.pairs : String(g.pairs || "").split(/;\s*/);
      ps.forEach(w => { w = String(w).trim().toLowerCase(); if (w && (!voc.size || voc.has(w))) x.words.add(w); });
      seen(x, g.time);
    });
    return Object.values(S).map(x => {
      const marks = Object.values(x.sets), sumBest = Math.round(marks.reduce((a, b) => a + b, 0) * 10) / 10;
      const wp = x.words.size * 2;
      return Object.assign(x, { wordCount: x.words.size, points: x.points + wp, sumBest, nSets: marks.length,
        best: marks.length ? Math.max(...marks) : null, avgBest: marks.length ? Math.round(sumBest / marks.length * 10) / 10 : null,
        nDays: x.days.size, diligence: x.attempts * 3 + x.retries * 2 + x.games * 2 + x.days.size * 5 });
    }).map(x => Object.assign(x, { level: levelInfo(x.points) }));
  }

  /* ---------- drawing ---------- */
  function rng(seed) { let s = 0; for (const c of String(seed)) s = (s * 31 + c.charCodeAt(0)) >>> 0; s = s || 7; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  const INK = "#3E2C23";
  function svg(points, name, uid) {
    const L = level(points || 0), R = rng(name || "garden"), id = uid || ("g" + Math.floor(Math.random() * 1e6));
    const u = s => id + s, U = s => `url(#${id}${s})`;
    const o = [];
    const defs = `<defs>
      <linearGradient id="${u("w")}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FC4C9"/><stop offset=".55" stop-color="#3FA7B4"/><stop offset="1" stop-color="#2B8798"/></linearGradient>
      <radialGradient id="${u("gr")}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="${L >= 1 ? "#9ED46A" : "#B9A07A"}"/><stop offset=".6" stop-color="${L >= 1 ? "#77B94A" : "#9C845E"}"/><stop offset="1" stop-color="${L >= 1 ? "#4F9433" : "#7A6646"}"/></radialGradient>
      <linearGradient id="${u("st")}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9D2C3"/><stop offset="1" stop-color="#8E8576"/></linearGradient>
      <linearGradient id="${u("wd")}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8D2AE"/><stop offset="1" stop-color="#B9946A"/></linearGradient>
      <linearGradient id="${u("tr")}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4A3020"/><stop offset=".45" stop-color="#8C6440"/><stop offset="1" stop-color="#3B2618"/></linearGradient>
      <radialGradient id="${u("lf")}" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#B7E36E"/><stop offset=".5" stop-color="#6FB43E"/><stop offset="1" stop-color="#2F7A2A"/></radialGradient>
      <filter id="${u("sh")}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
      <filter id="${u("tx")}"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .1  0 0 0 0 .25  0 0 0 0 .05  0 0 0 .6 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
      <clipPath id="${u("cl")}"><path d="M150 250 C160 180 300 150 420 158 C560 150 690 190 680 270 C700 360 600 420 440 420 C290 430 150 390 150 250 Z"/></clipPath>
    </defs>`;
    /* nước hồ */
    o.push(`<rect width="800" height="480" fill="${U("w")}"/>`);
    for (let i = 0; i < 26; i++) { const x = R() * 800, y = R() * 480, w = 20 + R() * 50; o.push(`<path d="M${x.toFixed(0)} ${y.toFixed(0)} q${(w / 2).toFixed(0)} -4 ${w.toFixed(0)} 0" stroke="rgba(255,255,255,${(.15 + R() * .25).toFixed(2)})" stroke-width="2" fill="none" stroke-linecap="round" class="rip" style="animation-delay:${(R() * 3).toFixed(1)}s"/>`); }
    /* bờ xa phía trên */
    o.push(`<path d="M0 0 H800 V60 C700 85 620 52 520 70 C420 88 330 50 220 72 C130 90 60 60 0 78 Z" fill="#6FAE48"/><path d="M0 70 C70 54 130 86 220 66 C330 44 420 82 520 64 C620 46 700 80 800 56 V70 C700 92 620 60 520 78 C420 96 330 58 220 80 C130 98 60 66 0 86 Z" fill="#8C7F6C"/>`);
    for (let i = 0; i < 9; i++) { const x = 30 + i * 95 + R() * 30, y = 30 + R() * 20, r = 22 + R() * 14; o.push(`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="${U("lf")}" opacity=".9"/>`); }
    /* sen & lá súng */
    const lily = (x, y, s, flower) => { let g = `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 L22 -4 A22 12 0 1 1 18 6 Z" fill="#5BAE4C"/><path d="M0 0 L22 -4 A22 12 0 1 1 18 6 Z" fill="none" stroke="#3E8A3A" stroke-width="1.2"/><path d="M-8 -2 Q2 0 14 4" stroke="rgba(255,255,255,.25)" stroke-width="1.5" fill="none"/>`;
      if (flower) g += [0, 1, 2, 3, 4].map(i => `<ellipse cx="0" cy="-8" rx="4" ry="9" transform="rotate(${-60 + i * 30}) translate(0 -2)" fill="#F7A8C4" stroke="#E07AA0" stroke-width=".8"/>`).join("") + `<circle cy="-6" r="3" fill="#FFD95A"/>`;
      return g + "</g>"; };
    if (L >= 8) [[90, 330, 1, 1], [60, 410, .8, 0], [720, 300, 1.1, 1], [740, 410, .9, 1], [640, 448, .8, 0], [110, 200, .8, 0], [700, 150, .9, 1], [380, 455, .7, 1]].forEach(a => o.push(lily(...a)));
    /* bóng đảo + đá viền */
    const isle = "M150 250 C160 180 300 150 420 158 C560 150 690 190 680 270 C700 360 600 420 440 420 C290 430 150 390 150 250 Z";
    o.push(`<path d="${isle}" transform="translate(6 16)" fill="rgba(10,50,60,.45)" filter="${U("sh")}"/>`);
    let rocks = ""; for (let i = 0; i < 46; i++) { const a = i / 46 * Math.PI * 2, rx = 262 + R() * 8, ry = 140 + R() * 6, x = 418 + Math.cos(a) * rx, y = 292 + Math.sin(a) * ry, s = 12 + R() * 10;
      rocks += `<ellipse cx="${x.toFixed(0)}" cy="${(y + 6).toFixed(0)}" rx="${s.toFixed(0)}" ry="${(s * .7).toFixed(0)}" fill="${U("st")}" stroke="#6E665A" stroke-width="1"/>`; }
    o.push(rocks);
    o.push(`<path d="${isle}" fill="${U("gr")}"/><path d="${isle}" fill="#000" opacity=".35" filter="${U("tx")}"/>`);
    if (L < 1) for (let i = 0; i < 14; i++) o.push(`<ellipse cx="${(220 + R() * 400).toFixed(0)}" cy="${(200 + R() * 190).toFixed(0)}" rx="${(10 + R() * 20).toFixed(0)}" ry="${(5 + R() * 8).toFixed(0)}" fill="rgba(90,70,40,.35)"/>`);
    /* cỏ & hoa */
    const tuft = (x, y, c) => `<path d="M${x} ${y} l-4 -12 M${x + 3} ${y} l0 -15 M${x + 6} ${y} l4 -11" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>`;
    for (let i = 0; i < (L >= 1 ? 60 : 12); i++) { const x = 190 + R() * 440, y = 190 + R() * 210; o.push(tuft(x.toFixed(0), y.toFixed(0), L >= 1 ? (R() < .5 ? "#4E9433" : "#8CCB5A") : "#8A7650")); }
    const flowers = (cx, cy, n, cols, spread) => { let g = ""; for (let i = 0; i < n; i++) { const x = cx + (R() - .5) * spread, y = cy + (R() - .5) * spread * .5, col = cols[Math.floor(R() * cols.length)];
      g += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${[0, 72, 144, 216, 288].map(r => `<ellipse rx="2.6" ry="4.4" transform="rotate(${r}) translate(0 -3.6)" fill="${col}"/>`).join("")}<circle r="1.8" fill="#FFD447"/></g>`; } return g; };
    if (L >= 2) { o.push(flowers(300, 360, 24, ["#FFFFFF", "#FFF5F8"], 90), flowers(560, 340, 18, ["#FFFFFF", "#F9D3E3"], 70), flowers(250, 250, 12, ["#E9A8F2", "#FFFFFF"], 60)); }
    /* lối đá */
    if (L >= 3) { let p = ""; [[250, 405], [290, 385], [330, 368], [372, 352], [415, 340], [458, 330], [500, 318]].forEach(([x, y], i) => p += `<ellipse cx="${x}" cy="${y + 3}" rx="19" ry="9" fill="rgba(0,0,0,.18)"/><ellipse cx="${x}" cy="${y}" rx="18" ry="9" fill="${U("st")}" stroke="#7A7264" stroke-width="1"/>`); o.push(p); }
    /* luống rau */
    if (L >= 4) { let g = `<g transform="translate(470 360)"><path d="M0 0 L90 -14 L120 8 L28 24 Z" fill="#6B4630"/><path d="M0 0 L90 -14 L90 -6 L0 8 Z" fill="#8C5A3C"/><path d="M0 0 L28 24 L28 32 L0 8 Z" fill="#5A3A24"/><path d="M28 24 L120 8 L120 16 L28 32 Z" fill="#7A4E30"/>`;
      for (let i = 0; i < 6; i++) { const x = 18 + i * 15 + (i % 2) * 4, y = 4 - i * 2 + (i % 2) * 8; g += i % 2 ? `<circle cx="${x}" cy="${y - 4}" r="7" fill="#8FD06A" stroke="#4E9433"/><path d="M${x - 4} ${y - 5} q4 -6 8 0" stroke="#4E9433" fill="none"/>` : `<path d="M${x} ${y} l-4 -12 M${x} ${y} l0 -14 M${x} ${y} l4 -12" stroke="#4E9433" stroke-width="3" stroke-linecap="round"/><path d="M${x - 3} ${y} l3 7 l3 -7Z" fill="#F08A3C"/>`; }
      o.push(g + "</g>"); }
    /* hàng rào & đèn lồng */
    if (L >= 5) { let g = `<g>`; for (let i = 0; i < 9; i++) { const x = 190 + i * 24, y = 214 - i * 6; g += `<rect x="${x}" y="${y - 30}" width="8" height="34" rx="2" fill="#C99A62" stroke="#7A5634"/><path d="M${x} ${y - 30} l4 -6 l4 6" fill="#C99A62" stroke="#7A5634"/>`; }
      g += `<path d="M190 200 L410 146" stroke="#A97B4A" stroke-width="5"/><path d="M190 188 L410 134" stroke="#A97B4A" stroke-width="5"/>`;
      [[600, 260], [230, 330]].forEach(([x, y]) => g += `<rect x="${x - 2}" y="${y - 50}" width="4" height="50" fill="#3E3E3E"/><rect x="${x - 8}" y="${y - 66}" width="16" height="18" rx="3" fill="#FFE7A0" stroke="#3E3E3E" stroke-width="2"/><circle cx="${x}" cy="${y - 57}" r="16" fill="rgba(255,220,120,.25)" class="glow"/>`);
      o.push(g + "</g>"); }
    /* thảm picnic */
    if (L >= 9) { let g = `<g transform="translate(440 372)"><path d="M0 0 L70 -16 L104 10 L32 28 Z" fill="#F4F0E8"/>`;
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) { const ax = i * 17.5 + j * 8, ay = -i * 4 + j * 7; g += `<path d="M${ax} ${ay} l17.5 -4 l8 7 l-17.5 4 Z" fill="#D9534F"/>`; }
      g += `<rect x="40" y="-22" width="26" height="16" rx="3" fill="#C8924E" stroke="#7A5634"/><path d="M42 -22 q11 -14 22 0" stroke="#7A5634" stroke-width="2.5" fill="none"/><circle cx="20" cy="6" r="5" fill="#E8483F"/><circle cx="78" cy="-2" r="4.5" fill="#F2C14E"/></g>`; o.push(g); }
    /* cây liễu */
    const willow = () => { let g = `<g transform="translate(300 250)"><ellipse cx="10" cy="62" rx="90" ry="24" fill="rgba(0,40,10,.35)" filter="${U("sh")}"/>`;
      g += `<path d="M-14 60 C-10 20 -24 -10 -6 -60 L16 -60 C26 -14 18 22 26 60 C14 66 -2 66 -14 60 Z" fill="${U("tr")}"/><path d="M-6 -30 C-30 -50 -50 -60 -70 -64 M14 -40 C40 -60 60 -66 82 -64" stroke="#5A3A24" stroke-width="7" stroke-linecap="round" fill="none"/>`;
      g += `<ellipse cx="2" cy="-4" rx="9" ry="13" fill="#2E1D12" opacity=".8"/><path d="M-14 60 q-14 4 -22 10 M26 60 q12 4 20 12" stroke="#4A3020" stroke-width="6" stroke-linecap="round"/>`;
      g += `<ellipse cx="0" cy="-92" rx="120" ry="62" fill="${U("lf")}"/>`;
      const greens = ["#3E8A2E", "#5BA83B", "#7CC24F", "#9BD467", "#4E9A36"];
      for (let i = 0; i < 70; i++) { const x = -118 + R() * 236, y0 = -120 + R() * 50, len = 60 + R() * 70, sw = 5 + R() * 6, bend = (R() - .5) * 18;
        g += `<path class="sway" style="animation-delay:${(R() * 3).toFixed(1)}s" d="M${x.toFixed(0)} ${y0.toFixed(0)} q${bend.toFixed(0)} ${(len / 2).toFixed(0)} ${(bend * .4).toFixed(0)} ${len.toFixed(0)}" stroke="${greens[Math.floor(R() * greens.length)]}" stroke-width="${sw.toFixed(1)}" stroke-linecap="round" fill="none" opacity=".92"/>`; }
      for (let i = 0; i < 18; i++) g += `<ellipse cx="${(-100 + R() * 200).toFixed(0)}" cy="${(-130 + R() * 60).toFixed(0)}" rx="${(18 + R() * 20).toFixed(0)}" ry="${(12 + R() * 12).toFixed(0)}" fill="${greens[Math.floor(R() * greens.length)]}" opacity=".85"/>`;
      for (let i = 0; i < 14; i++) g += `<ellipse cx="${(-90 + R() * 170).toFixed(0)}" cy="${(-140 + R() * 40).toFixed(0)}" rx="${(6 + R() * 8).toFixed(0)}" ry="4" fill="#D8F59A" opacity=".55"/>`;
      if (L >= 7) g += `<g class="swing"><path d="M-60 -62 L-58 18 M-24 -60 L-26 20" stroke="#E8E0CC" stroke-width="2"/><path d="M-66 18 L-18 20 L-20 28 L-64 26 Z" fill="#F7F4EC" stroke="#B8B0A0" stroke-width="1.5"/><path d="M-66 10 L-18 12" stroke="#F7F4EC" stroke-width="3"/></g>`;
      return g + "</g>"; };
    /* cầu tàu */
    const pier = () => { let g = `<g transform="translate(560 250)"><path d="M0 0 L150 -40 L196 -10 L46 32 Z" fill="rgba(0,40,60,.35)" transform="translate(4 18)" filter="${U("sh")}"/>`;
      [[10, 16], [60, 2], [110, -12], [150, -24], [190, -6], [48, 34]].forEach(([x, y]) => g += `<rect x="${x}" y="${y}" width="7" height="34" fill="#7A5634"/>`);
      g += `<path d="M0 0 L150 -40 L196 -10 L46 32 Z" fill="${U("wd")}" stroke="#8C6A44" stroke-width="1.5"/>`;
      for (let i = 1; i < 10; i++) { const t = i / 10; g += `<path d="M${(0 + 150 * t).toFixed(1)} ${(-40 * t).toFixed(1)} L${(46 + 150 * t).toFixed(1)} ${(32 - 40 * t).toFixed(1)}" stroke="rgba(120,85,50,.5)" stroke-width="1.2"/>`; }
      const rail = (x0, y0, x1, y1, n) => { let r = `<path d="M${x0} ${y0 - 22} L${x1} ${y1 - 22}" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>`; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; r += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} L${x.toFixed(1)} ${(y - 22).toFixed(1)}" stroke="#F2F2F2" stroke-width="${i % 4 === 0 ? 5 : 2.2}"/>`; } return r; };
      g += rail(4, 0, 150, -40, 16) + rail(150, -40, 196, -10, 6);
      [[40, -14], [100, -30]].forEach(([x, y]) => g += `<rect x="${x}" y="${y - 30}" width="26" height="9" rx="2" fill="#A06A3C"/>` + [0, 1, 2, 3, 4].map(k => `<circle cx="${x + 3 + k * 5}" cy="${y - 33 - (k % 2) * 2}" r="3.6" fill="${k % 2 ? "#F06A9A" : "#FF9FC0"}"/>`).join("") + `<path d="M${x} ${y - 31} q13 -6 26 0" stroke="#5BAE4C" stroke-width="2" fill="none"/>`);
      g += `<g transform="translate(176 -40)"><rect x="-2" y="-12" width="4" height="16" fill="#fff"/><circle cy="-20" r="10" fill="none" stroke="#E5484D" stroke-width="5"/><circle cy="-20" r="10" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="7.85 7.85"/></g>`;
      return g + "</g>"; };
    const boat = () => `<g transform="translate(705 395)"><g class="bob"><ellipse cx="0" cy="10" rx="60" ry="10" fill="rgba(0,40,60,.3)"/><path d="M-58 -4 Q-40 18 0 18 Q44 18 62 -8 L52 -14 Q0 -6 -52 -14 Z" fill="#EEF2F6" stroke="#9AA6B2" stroke-width="1.5"/><path d="M-52 -14 Q0 -6 52 -14 Q0 -26 -52 -14 Z" fill="#9B7350"/><path d="M-40 -4 Q0 4 44 -6" stroke="#4A6FA5" stroke-width="4" fill="none"/><path d="M-8 -16 L-6 -8 M16 -17 L16 -9" stroke="#6B4630" stroke-width="3"/><path d="M-20 -14 L-70 10" stroke="#C8A06A" stroke-width="3"/><ellipse cx="-72" cy="11" rx="8" ry="3" fill="#C8A06A"/></g></g>`;
    const bridge = () => { let g = `<g transform="translate(40 410)"><path d="M0 40 Q80 -40 170 20" stroke="#E9ECEF" stroke-width="18" fill="none"/><path d="M0 40 Q80 -40 170 20" stroke="#C9CED4" stroke-width="18" fill="none" stroke-dasharray="2 14"/>`;
      for (let i = 0; i <= 14; i++) { const t = i / 14, x = 170 * t, y = (1 - t) * (1 - t) * 40 + 2 * (1 - t) * t * -40 + t * t * 20; g += `<path d="M${x.toFixed(1)} ${(y - 6).toFixed(1)} L${x.toFixed(1)} ${(y - 30).toFixed(1)}" stroke="#FFFFFF" stroke-width="${i % 7 === 0 ? 7 : 3}"/>`; }
      g += `<path d="M0 10 Q80 -70 170 -10" stroke="#FFFFFF" stroke-width="5" fill="none"/>`; [[0, 10], [170, -10]].forEach(([x, y]) => g += `<rect x="${x - 6}" y="${y - 10}" width="12" height="44" fill="#fff" stroke="#C9CED4"/><circle cx="${x}" cy="${y - 14}" r="6" fill="#fff" stroke="#C9CED4"/>`);
      return g + "</g>"; };
    const gazebo = () => `<g transform="translate(560 160)"><ellipse cx="0" cy="60" rx="60" ry="16" fill="rgba(0,40,10,.3)" filter="${U("sh")}"/><path d="M-50 56 L50 56 L44 64 L-44 64 Z" fill="#E8E2D4"/>${[-40, -14, 14, 40].map(x => `<rect x="${x - 3}" y="0" width="6" height="58" fill="#FFFFFF" stroke="#D0CABC"/>`).join("")}<path d="M-58 4 L0 -40 L58 4 Z" fill="#7FB6C9" stroke="#4E8CA3" stroke-width="2"/><path d="M-58 4 L58 4" stroke="#fff" stroke-width="4"/><circle cy="-44" r="5" fill="#F2C14E"/><path d="M-40 30 Q0 22 40 30" stroke="#F06A9A" stroke-width="5" fill="none" stroke-dasharray="3 5" stroke-linecap="round"/></g>`;
    const duck = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="bob"><ellipse cx="0" cy="6" rx="16" ry="4" fill="rgba(0,40,60,.25)"/><path d="M-14 0 Q-16 -10 0 -9 Q4 -22 14 -17 Q20 -14 16 -8 L24 -7 L16 -3 Q18 6 0 6 Q-12 6 -14 0 Z" fill="#FFFFFF" stroke="#C9C2B4"/><circle cx="11" cy="-14" r="1.6" fill="#222"/></g></g>`;
    /* thứ tự vẽ (xa → gần) */
    if (L >= 13) o.push(gazebo());
    if (L >= 10) o.push(pier());
    if (L >= 11) o.push(boat());
    if (L >= 8) o.push(duck(130, 280, 1), duck(160, 300, .7), duck(470, 452, .8));
    if (L >= 6) o.push(willow());
    if (L >= 12) o.push(bridge());
    if (L >= 1 && L < 6) for (let i = 0; i < 7; i++) { const x = 300 + i * 30 + R() * 10, y = 300 + R() * 30; o.push(`<path d="M${x.toFixed(0)} ${y.toFixed(0)} v-12" stroke="#4E9433" stroke-width="2.5"/><path d="M${x.toFixed(0)} ${(y - 8).toFixed(0)} q-9 -8 -12 0 q6 5 12 0 M${x.toFixed(0)} ${(y - 10).toFixed(0)} q9 -9 12 -1 q-6 5 -12 1" fill="#8FC96A"/>`); }
    if (L >= 13) { for (let i = 0; i < 16; i++) o.push(`<circle cx="${(160 + R() * 520).toFixed(0)}" cy="${(120 + R() * 280).toFixed(0)}" r="2.6" fill="#FFF7A8" class="ff" style="animation-delay:${(R() * 3).toFixed(1)}s"/>`); }
    /* bảng tên */
    const nm = String(name || "Khu vườn của em").split(/\s*–\s*/)[0].trim().split(" ").slice(-2).join(" ");
    o.push(`<g transform="translate(205 388)"><rect x="34" y="22" width="6" height="40" fill="#6B4630"/><path d="M-6 0 L80 -4 L82 30 L-4 32 Z" fill="#D9B07A" stroke="#7A5634" stroke-width="2"/><text x="38" y="19" text-anchor="middle" font-family="'Dancing Script',cursive" font-size="17" font-weight="700" fill="#4A2E1A">${esc(nm).slice(0, 14)}</text></g>`);
    return `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" class="garden-svg" role="img" aria-label="Khu vườn cấp ${L}">${defs}${o.join("")}</svg>`;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
  const css = document.createElement("style");
  css.textContent = `.garden-svg{width:100%;height:auto;display:block}
  .garden-svg .rip{animation:grip 4s ease-in-out infinite}@keyframes grip{50%{opacity:.25;transform:translateX(8px)}}
  .garden-svg .sway{animation:gsway 4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0}@keyframes gsway{50%{transform:rotate(3deg)}}
  .garden-svg .swing{animation:gswing 3.5s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0}@keyframes gswing{50%{transform:rotate(-6deg)}}
  .garden-svg .bob{animation:gbob 3s ease-in-out infinite}@keyframes gbob{50%{transform:translateY(-3px)}}
  .garden-svg .glow{animation:gglow 2s ease-in-out infinite}@keyframes gglow{50%{opacity:.3}}
  .garden-svg .ff{animation:gff 2.4s ease-in-out infinite}@keyframes gff{50%{opacity:.15;transform:translate(6px,-8px)}}`;
  document.head.appendChild(css);
  window.E7Garden = { LEVELS, level, levelInfo, stats, svg, isE7 };
})();
