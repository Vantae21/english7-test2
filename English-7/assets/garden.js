/* English 7 · Ms. Kim Anh — Khu vườn học tập
   - E7Garden.stats(subs, games): tính điểm vườn, từ đã ôn, điểm cao, độ chăm chỉ cho từng học sinh
   - E7Garden.svg(points, name): vẽ khu vườn theo số điểm (phong cách tranh vẽ tay) */
(function () {
  const LEVELS = [
    [0, "Mảnh đất trống", "🟫"], [20, "Mầm non nhú lên", "🌱"], [50, "Bãi cỏ xanh", "🌿"], [90, "Luống hoa tulip", "🌷"],
    [140, "Vườn rau nhỏ", "🥕"], [200, "Hàng rào gỗ", "🪵"], [280, "Hướng dương", "🌻"], [380, "Cây táo", "🍎"],
    [500, "Ao vịt", "🦆"], [650, "Chú bù nhìn", "👒"], [820, "Tổ ong mật", "🐝"], [1000, "Nhà kính", "🏡"],
    [1250, "Cối xay gió", "🌬️"], [1600, "Vườn cầu vồng", "🌈"]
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
    const j = (v, a) => (v + (R() - .5) * a).toFixed(1);
    const wob = (pts, close) => "M" + pts.map(p => j(p[0], 2.2) + " " + j(p[1], 2.2)).join(" L") + (close ? " Z" : "");
    const st = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
    let o = [];
    /* sky */
    o.push(`<rect width="800" height="480" fill="#F6EBD3"/><rect width="800" height="300" fill="#D7E9E2"/>`);
    if (L >= 13) { const cols = ["#E9897E", "#F1B36B", "#F4D97A", "#A9CF8C", "#86BCD8", "#A79BD3"]; cols.forEach((c, i) => o.push(`<path d="M120 300 A280 ${230 - i * 14} 0 0 1 680 300" fill="none" stroke="${c}" stroke-width="13" opacity=".85"/>`)); }
    o.push(`<g transform="translate(690 70)"><circle r="34" fill="#F4C95D" ${st}/>${[...Array(10)].map((_, i) => { const a = i / 10 * Math.PI * 2; return `<path d="M${(Math.cos(a) * 44).toFixed(1)} ${(Math.sin(a) * 44).toFixed(1)} L${(Math.cos(a) * 56).toFixed(1)} ${(Math.sin(a) * 56).toFixed(1)}" ${st}/>`; }).join("")}<path d="M-12 4 Q0 14 12 4" fill="none" ${st}/><circle cx="-11" cy="-6" r="2.6" fill="${INK}"/><circle cx="11" cy="-6" r="2.6" fill="${INK}"/></g>`);
    const cloud = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 20 Q-4 2 14 4 Q20 -12 40 -2 Q58 -10 64 8 Q82 8 78 22 Z" fill="#FFFDF6" ${st}/>`;
    o.push(cloud(90, 60, 1), cloud(380, 40, .8));
    /* hills */
    o.push(`<path d="${wob([[0, 250], [120, 205], [260, 232], [400, 196], [560, 228], [700, 200], [800, 222], [800, 300], [0, 300]], true)}" fill="#B9CFA0" ${st}/>`);
    if (L >= 12) { /* windmill */
      o.push(`<g transform="translate(630 132)"><path d="${wob([[-16, 80], [-9, 0], [9, 0], [16, 80]], true)}" fill="#EFE2C6" ${st}/><path d="M-6 80 L-6 62 Q0 56 6 62 L6 80" fill="#8C5A3C" ${st}/>
      <g class="spin"><path d="M0 0 L-6 -58 L6 -58 Z M0 0 L58 -6 L58 6 Z M0 0 L6 58 L-6 58 Z M0 0 L-58 6 L-58 -6 Z" fill="#F7F1E3" ${st}/></g><circle r="5" fill="#C9505E" ${st}/></g>`); }
    o.push(`<path d="${wob([[0, 290], [180, 262], [330, 282], [520, 258], [680, 280], [800, 266], [800, 310], [0, 310]], true)}" fill="#97B97C" ${st}/>`);
    /* ground */
    const lawn = L >= 2;
    o.push(`<path d="${wob([[0, 300], [200, 292], [420, 302], [620, 290], [800, 298], [800, 480], [0, 480]], true)}" fill="${lawn ? "#A7C77E" : "#C99E70"}" ${st}/>`);
    if (lawn) for (let i = 0; i < 26; i++) { const x = R() * 780 + 10, y = 320 + R() * 150; o.push(`<path d="M${x.toFixed(0)} ${y.toFixed(0)} l3 -10 M${(x + 5).toFixed(0)} ${y.toFixed(0)} l1 -13 M${(x + 9).toFixed(0)} ${y.toFixed(0)} l-2 -9" stroke="#5E8A4A" stroke-width="2" stroke-linecap="round"/>`); }
    else for (let i = 0; i < 18; i++) o.push(`<circle cx="${(R() * 780 + 10).toFixed(0)}" cy="${(320 + R() * 150).toFixed(0)}" r="${(1.5 + R() * 2).toFixed(1)}" fill="#8F6644" opacity=".6"/>`);
    /* fence */
    if (L >= 5) { let f = `<g>`; f += `<path d="M20 296 L780 296 M20 318 L780 318" stroke="${INK}" stroke-width="5"/><path d="M20 296 L780 296 M20 318 L780 318" stroke="#D9A86C" stroke-width="2.5"/>`;
      for (let x = 30; x < 780; x += 42) f += `<path d="${wob([[x, 330], [x, 288], [x + 7, 280], [x + 14, 288], [x + 14, 330]], true)}" fill="#E3B57A" ${st}/>`; o.push(f + `</g>`); }
    /* cottage / greenhouse */
    if (L >= 11) o.push(`<g transform="translate(420 196)"><path d="${wob([[0, 110], [0, 40], [70, 0], [140, 40], [140, 110]], true)}" fill="#F3E3C3" ${st}/><path d="${wob([[-10, 46], [70, -8], [150, 46]])}" fill="none" stroke="#C9505E" stroke-width="10" stroke-linecap="round"/><path d="${wob([[-10, 46], [70, -8], [150, 46]])}" fill="none" ${st}/>
      <rect x="56" y="62" width="30" height="48" rx="3" fill="#9C6B4A" ${st}/><rect x="14" y="56" width="28" height="24" fill="#BFE0E6" ${st}/><rect x="98" y="56" width="28" height="24" fill="#BFE0E6" ${st}/><path d="M28 56 V80 M14 68 H42 M112 56 V80 M98 68 H126" ${st}/><path d="M100 18 V-6 H114 V26" fill="#C9505E" ${st}/></g>`);
    /* apple tree */
    if (L >= 7) { let t = `<g transform="translate(110 210)"><path d="${wob([[-10, 120], [-6, 40], [6, 40], [12, 120]], true)}" fill="#9C6B4A" ${st}/>
      <path d="${wob([[-70, 40], [-80, 0], [-50, -40], [0, -58], [50, -42], [80, -4], [70, 40], [20, 54], [-30, 54]], true)}" fill="#7FAE68" ${st}/>`;
      for (let i = 0; i < 9; i++) t += `<circle cx="${(-55 + R() * 110).toFixed(0)}" cy="${(-35 + R() * 75).toFixed(0)}" r="7" fill="#E0614F" ${st}/>`;
      o.push(t + `</g>`); }
    /* beehive */
    if (L >= 10) o.push(`<g transform="translate(208 300)"><path d="M0 -40 V-20" ${st}/><path d="${wob([[-18, 0], [-22, -10], [-16, -20], [16, -20], [22, -10], [18, 0], [10, 8], [-10, 8]], true)}" fill="#F2C14E" ${st}/><path d="M-20 -10 H20 M-14 0 H14" ${st}/><circle cy="-6" r="3.5" fill="${INK}"/>
      ${[[30, -40], [-34, -52], [44, -14]].map(([x, y]) => `<g transform="translate(${x} ${y})"><g class="bee"><ellipse rx="7" ry="5" fill="#F2C14E" ${st}/><path d="M-1 -5 V5 M3 -4 V4" stroke="${INK}" stroke-width="2"/><ellipse cx="-2" cy="-8" rx="4" ry="3" fill="#fff" stroke="${INK}" stroke-width="1.5"/></g></g>`).join("")}</g>`);
    /* scarecrow */
    if (L >= 9) o.push(`<g transform="translate(330 250)"><path d="M0 0 V90 M-40 26 H40" stroke="#9C6B4A" stroke-width="7" stroke-linecap="round"/><path d="${wob([[-22, 18], [22, 18], [26, 64], [-26, 64]], true)}" fill="#D96C4F" ${st}/><circle cy="0" r="16" fill="#F3D9A4" ${st}/>
      <path d="${wob([[-28, -8], [28, -8], [14, -14], [10, -30], [-10, -30], [-14, -14]], true)}" fill="#E6B65A" ${st}/><circle cx="-6" cy="0" r="2" fill="${INK}"/><circle cx="6" cy="0" r="2" fill="${INK}"/><path d="M-5 7 Q0 10 5 7" fill="none" ${st}/>
      <g transform="translate(36 18)"><ellipse rx="9" ry="6" fill="#6C7FB5" ${st}/><circle cx="7" cy="-5" r="5" fill="#6C7FB5" ${st}/><path d="M12 -5 l5 1 -5 2" fill="#F2C14E" stroke="${INK}" stroke-width="1.5"/></g></g>`);
    /* sunflowers */
    if (L >= 6) { let g = `<g>`; [[640, 330, 1], [690, 316, .9], [730, 336, 1.05]].forEach(([x, y, s]) => {
        g += `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V70" stroke="#5E8A4A" stroke-width="5"/><path d="M0 40 q-20 -6 -26 6 q16 6 26 -6 M0 30 q20 -6 26 6 q-16 6 -26 -6" fill="#7FAE68" ${st}/>`;
        for (let k = 0; k < 12; k++) { const a = k / 12 * 360; g += `<ellipse transform="rotate(${a}) translate(0 -20)" rx="6" ry="12" fill="#F4C443" ${st}/>`; }
        g += `<circle r="13" fill="#8C5A3C" ${st}/></g>`; });
      g += [[600, 250], [720, 240]].map(([x, y]) => `<g transform="translate(${x} ${y})"><g class="fly"><path d="M0 0 q-14 -16 -18 0 q4 12 18 0 q14 -16 18 0 q-4 12 -18 0" fill="#E98AA6" ${st}/></g></g>`).join("");
      o.push(g + `</g>`); }
    /* pond */
    if (L >= 8) o.push(`<g transform="translate(600 420)"><path d="${wob([[-110, 0], [-90, -30], [-20, -40], [70, -34], [115, -8], [90, 24], [0, 32], [-80, 24]], true)}" fill="#8EC3CF" ${st}/><path d="M-60 0 q14 -5 28 0 M20 10 q14 -5 28 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <g transform="translate(-10 -8)"><g class="duck"><path d="M-16 0 Q-18 -14 0 -12 Q4 -26 16 -20 Q22 -16 18 -10 L26 -8 L18 -4 Q20 6 0 8 Q-14 8 -16 0 Z" fill="#FFFDF6" ${st}/><circle cx="12" cy="-17" r="2" fill="${INK}"/></g></g></g>`);
    /* vegetable beds */
    if (L >= 4) { let v = `<g>`; [[300, 370], [430, 370]].forEach(([x, y], b) => {
        v += `<path d="${wob([[x, y], [x + 110, y], [x + 116, y + 34], [x - 6, y + 34]], true)}" fill="#8C5A3C" ${st}/><path d="M${x + 4} ${y + 6} H${x + 106}" stroke="#6B4630" stroke-width="3"/>`;
        for (let k = 0; k < 4; k++) { const cx = x + 16 + k * 26;
          v += b === 0 ? `<path d="M${cx} ${y + 2} l-6 -18 M${cx} ${y + 2} l0 -22 M${cx} ${y + 2} l6 -18" stroke="#5E8A4A" stroke-width="3.5" stroke-linecap="round"/><path d="M${cx - 5} ${y + 2} l5 12 l5 -12 Z" fill="#E9873F" ${st}/>`
                       : `<circle cx="${cx}" cy="${y - 4}" r="11" fill="#9CCB7A" ${st}/><path d="M${cx - 6} ${y - 4} q6 -8 12 0" fill="none" ${st}/>`; } });
      o.push(v + `</g>`); }
    /* tulips */
    if (L >= 3) { let t = `<g>`; const cols = ["#E0614F", "#F4C443", "#E98AA6", "#B78BD6"];
      for (let k = 0; k < 7; k++) { const x = 150 + k * 22, y = 440 - (k % 2) * 10;
        t += `<path d="M${x} ${y} V${y - 34}" stroke="#5E8A4A" stroke-width="3.5"/><path d="M${x} ${y - 10} q-12 -4 -14 -16 q12 2 14 16" fill="#7FAE68" ${st}/><path d="${wob([[x - 9, y - 46], [x - 4, y - 38], [x, y - 48], [x + 4, y - 38], [x + 9, y - 46], [x + 8, y - 32], [x - 8, y - 32]], true)}" fill="${cols[k % 4]}" ${st}/>`; }
      o.push(t + `</g>`); }
    /* sprouts */
    if (L >= 1) { let s = `<g>`; const n = L >= 2 ? 6 : 5;
      if (L < 2) s += `<path d="${wob([[300, 400], [500, 400], [510, 440], [290, 440]], true)}" fill="#A9784F" ${st}/>`;
      for (let k = 0; k < n; k++) { const x = L >= 2 ? 250 + k * 70 + R() * 20 : 320 + k * 38, y = L >= 2 ? 460 : 420;
        s += `<path d="M${x} ${y} V${y - 18}" stroke="#5E8A4A" stroke-width="3"/><path d="M${x} ${y - 14} q-12 -10 -16 0 q8 6 16 0 M${x} ${y - 16} q12 -12 16 -2 q-8 6 -16 2" fill="#8FC06E" ${st}/>`; }
      o.push(s + `</g>`); }
    /* sparkles at top level */
    if (L >= 13) for (let k = 0; k < 10; k++) o.push(`<g transform="translate(${(R() * 760 + 20).toFixed(0)} ${(R() * 180 + 120).toFixed(0)})"><path class="tw" style="animation-delay:${(R() * 2).toFixed(2)}s" d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z" fill="#FFF3B0" stroke="${INK}" stroke-width="1.2"/></g>`);
    /* name sign */
    const nm = String(name || "Khu vườn của em").split(/\s*–\s*/)[0].trim().split(" ").slice(-2).join(" ");
    o.push(`<g transform="translate(60 380)"><path d="M28 30 V80" stroke="#8C5A3C" stroke-width="7"/><path d="${wob([[-14, 0], [74, -4], [78, 34], [-10, 36]], true)}" fill="#EBC995" ${st}/><text x="32" y="22" text-anchor="middle" font-family="'Dancing Script',cursive" font-size="17" font-weight="700" fill="${INK}">${esc(nm).slice(0, 14)}</text></g>`);
    /* paper grain */
    o.push(`<rect width="800" height="480" filter="url(#${id}n)" opacity=".18"/>`);
    return `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" class="garden-svg" role="img" aria-label="Khu vườn cấp ${L}"><defs><filter id="${id}n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .3  0 0 0 0 .2  0 0 0 0 .1  0 0 0 .55 0"/></filter></defs>${o.join("")}</svg>`;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
  const css = document.createElement("style");
  css.textContent = `.garden-svg{width:100%;height:auto;display:block}.garden-svg .spin{animation:gspin 6s linear infinite;transform-origin:0 0}@keyframes gspin{to{transform:rotate(360deg)}}
  .garden-svg .bee{animation:gbee 2.4s ease-in-out infinite}.garden-svg .fly{animation:gbee 3.2s ease-in-out infinite}@keyframes gbee{50%{transform:translate(var(--x,0),-8px)}}
  .garden-svg .duck{animation:gduck 4s ease-in-out infinite}@keyframes gduck{50%{transform:translate(18px,-8px)}}.garden-svg .tw{animation:gtw 1.6s ease-in-out infinite}@keyframes gtw{50%{opacity:.2}}`;
  document.head.appendChild(css);
  window.E7Garden = { LEVELS, level, levelInfo, stats, svg, isE7 };
})();
