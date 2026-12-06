/* English 7 · Ms. Kim Anh — tải dữ liệu bảng xếp hạng & khu vườn từ Google Sheet của cô */
(function () {
  const URL = (window.KA_CONFIG && KA_CONFIG.SCRIPT_URL || "").trim();
  function local() {
    let h = []; try { h = JSON.parse(localStorage.getItem("e7_hist") || "[]"); } catch (e) {}
    return { subs: h.filter(x => x.type === "submit"), games: h.filter(x => x.type === "game"), source: "local" };
  }
  function demo() {
    const first = ["An","Bình","Chi","Dũng","Giang","Hà","Hải","Hân","Khoa","Linh","Minh","My","Nam","Ngọc","Phúc","Quân","Thảo","Trang","Tú","Vy"], last = ["Nguyễn","Trần","Lê","Phạm","Hoàng","Vũ","Đỗ"];
    const sets = ["a / an / some / any","much / many / a lot of / lots of","How much? / How many?","Reading 1 · Điền từ","Writing","Listening · Unit 5","Unit 5 · Test 02"], gm = ["Ghép thẻ","Chọn nghĩa","Arcade: Nấm phiêu lưu","Arcade: Bom kẹo","Đúng hay Sai"];
    const voc = (window.E7_VOCAB || []).map(w => w[0]); let seed = 5; const r = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const subs = [], games = [], now = Date.now();
    ["7A10","7A11","7A12","7A13"].forEach((c, ci) => { for (let i = 0; i < 7; i++) {
      const nm = last[Math.floor(r()*7)] + " " + ["Minh","Thu","Gia","Bảo","Khánh","Ngọc"][Math.floor(r()*6)] + " " + first[(ci*7+i)%20] + " – " + c, act = Math.floor(r()*14);
      for (let k = 0; k < act; k++) subs.push({ time: new Date(now - r()*6*864e5), name: nm, lesson: "English 7 · Unit 5: Food and drink", set: sets[Math.floor(r()*sets.length)], mark: Math.round((4 + r()*6)*10)/10 });
      for (let k = 0; k < act; k++) games.push({ time: new Date(now - r()*6*864e5), name: nm, lesson: "English 7 · Unit 5: Food and drink", game: gm[Math.floor(r()*gm.length)], score: Math.floor(r()*12), pairs: voc.filter(() => r() < .12) });
    } });
    return { subs, games, source: "demo" };
  }
  async function load() {
    if (/[?&]demo/.test(location.search)) return demo();
    if (!URL) return local();
    try {
      const c = sessionStorage.getItem("e7_board"); if (c) { const o = JSON.parse(c); if (Date.now() - o.t < 45000) return o.d; }
    } catch (e) {}
    try {
      const res = await fetch(URL + "?action=e7board&t=" + Date.now()); const j = await res.json();
      if (!j || !j.subs) throw new Error("no board");
      const d = { subs: j.subs.map(r => ({ time: r[0], name: r[1], lesson: "English 7", set: r[2], mark: r[3] })),
                  games: j.games.map(r => ({ time: r[0], name: r[1], lesson: "English 7", game: r[2], score: r[3], pairs: r[4] })), source: "server" };
      /* thêm các bài vừa làm trên máy mà máy chủ chưa kịp ghi */
      const l = local(), last = Math.max(0, ...d.subs.concat(d.games).map(x => +new Date(x.time)));
      l.subs.forEach(x => { if (+new Date(x.time) > last + 5000) d.subs.push(x); }); l.games.forEach(x => { if (+new Date(x.time) > last + 5000) d.games.push(x); });
      try { sessionStorage.setItem("e7_board", JSON.stringify({ t: Date.now(), d })); } catch (e) {}
      return d;
    } catch (e) { const l = local(); l.source = "local-fallback"; return l; }
  }
  window.E7Board = { load, local };
})();
