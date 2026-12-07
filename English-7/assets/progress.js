/* English 7 · Ms. Kim Anh — tiến độ học: lịch hoạt động, streak, bài được giao, biểu đồ điểm, kỹ năng cần cải thiện
   Dùng chung cho trang học sinh (hoc-tap.html) và trang quản lý của cô (quan-ly-e7.html).
   Cần nạp trước: unit5/data/sets-practice.js, sets-tests.js (E7_SETS) */
(function () {
  const norm = s => String(s || "").trim().replace(/\s+/g, " ").toLowerCase();
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pad = n => String(n).padStart(2, "0");
  const dkey = t => { const d = new Date(t); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
  const baseTitle = s => String(s || "").replace(/\s*\(làm lại.*$/, "").trim();

  /* ---- kỹ năng ---- */
  const CATS = { vocab: ["📚", "Từ vựng"], grammar: ["✏️", "Ngữ pháp"], reading: ["📖", "Đọc hiểu"], writing: ["✍️", "Viết"], order: ["🧩", "Sắp xếp câu"], listening: ["🎧", "Nghe"], test: ["🏆", "Bài kiểm tra"], adv: ["🚀", "Nâng cao"] };
  const TIPS = { vocab: "ôn lại thẻ từ vựng và chơi game Ghép thẻ / Chọn nghĩa", grammar: "xem lại 📘 Lý thuyết a/an/some/any, much/many rồi làm lại bài ngữ pháp",
    reading: "đọc chậm, gạch chân từ khoá trong câu hỏi rồi tìm trong bài", writing: "chú ý thì của động từ và mạo từ khi viết câu",
    order: "tìm chủ ngữ + động từ trước rồi mới ghép phần còn lại", listening: "nghe lại từng phần, xem lời thoại sau khi làm", test: "làm lại các câu sai và luyện thêm từng phần", adv: "đọc kỹ 📘 lý thuyết và phần giải thích, rồi làm lại bài nâng cao" };
  function setInfo() {
    const m = {}; const S = window.E7_SETS || {};
    Object.keys(S).forEach(id => { m[norm(S[id].title)] = { id, title: S[id].title, icon: S[id].icon, cat: S[id].cat }; });
    return m;
  }
  const INFO = () => (setInfo._c = setInfo._c || setInfo());
  const catOf = title => (INFO()[norm(baseTitle(title))] || {}).cat || "";

  /* trung bình điểm theo kỹ năng (dùng điểm tốt nhất mỗi bài để không phạt việc luyện lại) + lần gần nhất */
  function cats(subs) {
    const best = {}, cnt = {};
    subs.forEach(s => { const t = baseTitle(s.set), c = catOf(t); if (!c) return; const m = +s.mark || 0; cnt[c] = (cnt[c] || 0) + 1; best[t] = Math.max(best[t] == null ? -1 : best[t], m); });
    const out = {}; Object.keys(best).forEach(t => { const c = catOf(t); (out[c] = out[c] || { sum: 0, n: 0 }); out[c].sum += best[t]; out[c].n++; });
    return Object.keys(CATS).filter(c => out[c]).map(c => ({ c, icon: CATS[c][0], name: CATS[c][1], avg: Math.round(out[c].sum / out[c].n * 10) / 10, sets: out[c].n, tries: cnt[c] }));
  }
  function weak(catList) {
    const w = catList.filter(x => x.avg < 7).sort((a, b) => a.avg - b.avg);
    return w.map(x => Object.assign({ tip: TIPS[x.c] }, x));
  }
  /* xu hướng: TB 3 bài gần nhất so với 3 bài trước đó */
  function trend(subs) {
    const m = subs.slice().sort((a, b) => new Date(a.time) - new Date(b.time)).map(s => +s.mark || 0);
    if (m.length < 4) return null;
    const k = Math.min(3, Math.floor(m.length / 2)), a = m.slice(-k), b = m.slice(-2 * k, -k), av = x => x.reduce((p, q) => p + q, 0) / x.length;
    return Math.round((av(a) - av(b)) * 10) / 10;
  }

  /* ---- ngày hoạt động & streak ---- */
  function days(subs, games) { const m = {}; (subs || []).concat(games || []).forEach(x => { if (!x.time) return; const k = dkey(x.time); m[k] = (m[k] || 0) + 1; }); return m; }
  /* Giữ streak: mỗi 7 ngày liên tiếp được 1 🧊 đóng băng (giữ tối đa 2). Lỡ 1 ngày thì tự dùng 1 đóng băng để giữ chuỗi. */
  function streak(dm, now) {
    now = now ? new Date(now) : new Date(); const keys = Object.keys(dm).sort(); const frozen = {};
    if (!keys.length) return { cur: 0, best: 0, freezes: 0, frozen, today: false, total: 0 };
    let d = new Date(keys[0] + "T12:00:00"), cur = 0, best = 0, fr = 0; const end = dkey(now);
    for (let i = 0; i < 800; i++) { const k = dkey(d);
      if (dm[k]) { cur++; if (cur % 7 === 0) fr = Math.min(2, fr + 1); best = Math.max(best, cur); }
      else if (k !== end) { if (cur > 0 && fr > 0) { fr--; frozen[k] = 1; } else cur = 0; }
      if (k === end) break; d.setDate(d.getDate() + 1); }
    return { cur, best, freezes: fr, frozen, today: !!dm[end], total: keys.length };
  }
  const LV = ["#E6E8EE", "#BDEFD0", "#8FE3AE", "#3CCB72", "#1EA552", "#5B21E6"];
  const lvOf = n => n <= 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 5 ? 3 : n <= 8 ? 4 : 5;
  /* lịch hoạt động kiểu ô vuông: cột = tuần, hàng = thứ (T2 → CN) */
  function heatmap(dm, st, weeks, now) {
    weeks = weeks || 13; now = now ? new Date(now) : new Date();
    const today = new Date(now); today.setHours(12, 0, 0, 0);
    const dow = (today.getDay() + 6) % 7, start = new Date(today); start.setDate(today.getDate() - dow - (weeks - 1) * 7);
    const cell = 18, gap = 4, L = 34, T = 22, W = L + weeks * (cell + gap), H = T + 7 * (cell + gap);
    let s = `<svg class="hm" viewBox="0 0 ${W + 30} ${H + 4}" role="img" aria-label="Lịch học tập">`, lastM = -1, lastW = -9;
    ["T2", "", "T4", "", "T6", "", "CN"].forEach((t, i) => { if (t) s += `<text x="0" y="${T + i * (cell + gap) + 13}" class="hl">${t}</text>`; });
    for (let w = 0; w < weeks; w++) for (let r = 0; r < 7; r++) {
      const d = new Date(start); d.setDate(start.getDate() + w * 7 + r); if (d > today) continue;
      if (r === 0 && d.getMonth() !== lastM) { lastM = d.getMonth(); if (w - lastW >= 3 && (d.getDate() <= 7 || w === 0)) { lastW = w; s += `<text x="${L + w * (cell + gap)}" y="13" class="hl">Tháng ${d.getMonth() + 1}</text>`; } }
      const k = dkey(d), n = dm[k] || 0, fz = st && st.frozen[k];
      s += `<rect x="${L + w * (cell + gap)}" y="${T + r * (cell + gap)}" width="${cell}" height="${cell}" rx="5" fill="${fz ? "#19B6F0" : LV[lvOf(n)]}"${k === dkey(today) ? ` stroke="#3E2C23" stroke-width="1.6"` : ""}><title>${pad(d.getDate())}/${pad(d.getMonth() + 1)}: ${fz ? "🧊 dùng đóng băng giữ streak" : n ? n + " hoạt động" : "chưa học"}</title></rect>`;
    }
    return s + `</svg>`;
  }
  function legend(st) {
    return `<div class="hlg"><span>🧊 Đóng băng <i style="background:#19B6F0"></i> x ${st ? st.freezes : 0}</span><span>Ít ${LV.map(c => `<i style="background:${c}"></i>`).join("")} Nhiều</span></div>`;
  }
  /* linh vật streak: chú rồng mây nhỏ (tự vẽ) — xám khi chưa có streak, có màu và lửa khi đang giữ chuỗi */
  function mascot(n) {
    const on = n > 0, b = on ? "#7C5CFF" : "#A7ABB8", bl = on ? "#B9A6FF" : "#D3D6DE", bel = on ? "#FFE7A8" : "#ECEEF2", f = on ? "" : ` opacity=".0"`;
    return `<svg viewBox="0 0 160 90" class="masc" aria-hidden="true">
      <g class="${on ? "fly" : ""}">
      <path d="M18 58 C32 40 48 70 64 52 S96 40 112 50" fill="none" stroke="${b}" stroke-width="15" stroke-linecap="round"/>
      <path d="M18 58 C32 40 48 70 64 52 S96 40 112 50" fill="none" stroke="${bel}" stroke-width="5" stroke-linecap="round" stroke-dasharray="3 6"/>
      <path d="M14 60 l-10 -8 l4 12 z" fill="${bl}"/>
      ${[30, 52, 76, 96].map((x, i) => `<path d="M${x} ${i % 2 ? 44 : 46} l4 -9 l4 9" fill="${bl}"/>`).join("")}
      <path d="M56 50 q-6 -20 10 -22 q-4 10 4 18" fill="${bl}" opacity=".9"/>
      <ellipse cx="124" cy="44" rx="20" ry="15" fill="${b}"/><ellipse cx="138" cy="50" rx="10" ry="7" fill="${bel}"/>
      <circle cx="127" cy="39" r="4.2" fill="#fff"/><circle cx="128.5" cy="39" r="2.2" fill="#2B2140"/>
      <path d="M114 31 q-4 -12 6 -14 M124 29 q2 -12 12 -10" stroke="${bl}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M140 53 q8 4 14 -2" stroke="${b}" stroke-width="2" fill="none"/>
      <g${f}><path d="M150 46 q10 -6 6 -16 q-2 8 -8 6 q4 -8 -2 -14 q0 10 -8 14 z" fill="#FF8A3D"/><path d="M151 44 q5 -4 3 -9 q-3 5 -5 4 z" fill="#FFD23F"/></g>
      </g></svg>`;
  }

  /* ---- bài được giao ---- */
  function status(a, mySubs, now) {
    now = now ? new Date(now) : new Date(); const t = norm(a.title), at = a.at ? new Date(a.at) - 6 * 3600e3 : 0;
    const done = mySubs.filter(s => norm(baseTitle(s.set)) === t && new Date(s.time) >= at);
    const due = a.due ? new Date(a.due) : null, mark = done.length ? Math.max(...done.map(s => +s.mark || 0)) : null;
    const first = done.length ? done.reduce((m, s) => new Date(s.time) < m ? new Date(s.time) : m, new Date(8.6e15)) : null;
    const state = done.length ? (due && first > due ? "late-done" : "done") : due && now > due ? "overdue" : "todo";
    return { state, mark, tries: done.length, due, first };
  }
  const isToday = (d, now) => d && dkey(d) === dkey(now || new Date());
  const fmtDue = d => { if (!d) return "Không hạn"; d = new Date(d); return `${pad(d.getHours())}:${pad(d.getMinutes())} · ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; };
  const linkOf = setId => (window.E7_SETS && E7_SETS[setId] ? "quiz.html?id=" + setId : "");

  /* ---- biểu đồ đường (điểm /10) ---- */
  function line(series, opt) {
    opt = Object.assign({ w: 640, h: 220, max: 10 }, opt || {});
    const pts = series.reduce((a, s) => a.concat(s.data), []); if (!pts.length) return `<p class="muted" style="text-align:center;padding:20px">Chưa có bài nộp để vẽ biểu đồ.</p>`;
    const L = 30, R = 12, T = 12, B = 26, W = opt.w, H = opt.h, iw = W - L - R, ih = H - T - B;
    const t0 = Math.min(...pts.map(p => +new Date(p.t))), t1 = Math.max(...pts.map(p => +new Date(p.t))), span = Math.max(1, t1 - t0);
    const X = t => L + (pts.length === 1 ? iw / 2 : (new Date(t) - t0) / span * iw), Y = v => T + ih - v / opt.max * ih;
    let s = `<svg viewBox="0 0 ${W} ${H}" class="lc" role="img">`;
    for (let v = 0; v <= opt.max; v += 2) s += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#EFE7DC" stroke-width="1"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" class="ax">${v}</text>`;
    s += `<rect x="${L}" y="${Y(10)}" width="${iw}" height="${Y(8) - Y(10)}" fill="#2FBF9410"/><rect x="${L}" y="${Y(5)}" width="${iw}" height="${Y(0) - Y(5)}" fill="#E5486F0C"/>`;
    const ticks = 5; for (let i = 0; i <= ticks; i++) { const t = t0 + span * i / ticks, d = new Date(t); if (pts.length === 1 && i !== ticks / 2 && i) continue; s += `<text x="${X(t)}" y="${H - 6}" text-anchor="middle" class="ax">${pad(d.getDate())}/${pad(d.getMonth() + 1)}</text>`; if (pts.length === 1) break; }
    series.forEach(se => { const d = se.data.slice().sort((a, b) => new Date(a.t) - new Date(b.t)); if (!d.length) return;
      if (d.length > 1) s += `<polyline fill="none" stroke="${se.color}" stroke-width="${se.w || 2.5}" stroke-linejoin="round" stroke-linecap="round" ${se.dash ? `stroke-dasharray="${se.dash}"` : ""} points="${d.map(p => X(p.t).toFixed(1) + "," + Y(p.v).toFixed(1)).join(" ")}"/>`;
      if (!se.noDots) d.forEach(p => { s += `<circle cx="${X(p.t)}" cy="${Y(p.v)}" r="4" fill="#fff" stroke="${se.color}" stroke-width="2.2"><title>${esc(p.label || "")} ${p.v}</title></circle>`; }); });
    s += `</svg>`;
    if (series.length > 1 || series[0].name) s += `<div class="lcl">${series.map(se => `<span><i style="background:${se.color}"></i>${esc(se.name || "")}</span>`).join("")}</div>`;
    return s;
  }
  /* trung bình theo ngày (cho lớp) */
  function daily(subs) { const m = {}; subs.forEach(s => { const k = dkey(s.time); (m[k] = m[k] || []).push(+s.mark || 0); });
    return Object.keys(m).sort().map(k => ({ t: k + "T12:00:00", v: Math.round(m[k].reduce((a, b) => a + b, 0) / m[k].length * 10) / 10, label: k.slice(8) + "/" + k.slice(5, 7) + " · TB " + m[k].length + " bài" })); }
  /* thanh kỹ năng */
  function bars(list) {
    if (!list.length) return `<p class="muted">Chưa đủ dữ liệu.</p>`;
    return `<div class="sk">${list.map(x => `<div class="skr"><span>${x.icon} ${x.name}</span><div class="skb"><i style="width:${x.avg * 10}%;background:${x.avg >= 8 ? "#2FBF94" : x.avg >= 6.5 ? "#F2B33D" : "#E5486F"}"></i></div><b>${x.avg}</b></div>`).join("")}</div>`;
  }
  const CSS = `.hm{width:100%;max-width:450px;display:block}.hm .hl{font:700 11px Quicksand,sans-serif;fill:#6B7280}
    .hlg{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:13px;color:#6B7280;font-weight:700;margin-top:6px}.hlg i{display:inline-block;width:13px;height:13px;border-radius:4px;margin:0 2px;vertical-align:-2px}
    .masc{width:150px;height:84px}.masc .fly{animation:mfly 2.4s ease-in-out infinite}@keyframes mfly{50%{transform:translateY(-5px)}}
    .lc{width:100%;height:auto;display:block}.lc .ax{font:700 10.5px Quicksand,sans-serif;fill:#8A7D72}.lcl{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;font-weight:700;color:#6B7280;justify-content:center}.lcl i{display:inline-block;width:14px;height:4px;border-radius:2px;margin-right:5px;vertical-align:3px}
    .sk{display:flex;flex-direction:column;gap:8px}.skr{display:grid;grid-template-columns:130px 1fr 36px;gap:8px;align-items:center;font-size:14px;font-weight:700}.skb{height:12px;border-radius:99px;background:#F1E6D8;overflow:hidden}.skb i{display:block;height:100%;border-radius:99px}.skr b{text-align:right}`;
  if (!document.getElementById("e7prog-css")) { const st = document.createElement("style"); st.id = "e7prog-css"; st.textContent = CSS; document.head.appendChild(st); }

  const hrefOf = id => (/^bh\d/.test(id) ? "bai-hoc/quiz.html?id=" : /^nc\d/.test(id) ? "nang-cao/quiz.html?id=" : /^(v6|p6|g6|wf6|r6|w6|l6|t6)$/.test(id) ? "unit6/quiz.html?id=" : /^hk1/.test(id) ? "on-tap/quiz.html?id=" : "unit5/quiz.html?id=") + encodeURIComponent(id);
  window.E7Prog = { hrefOf, norm, esc, dkey, baseTitle, CATS, TIPS, setInfo: INFO, catOf, cats, weak, trend, days, streak, heatmap, legend, mascot, status, isToday, fmtDue, linkOf, line, daily, bars };
})();
