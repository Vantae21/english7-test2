/* English 7 · Ms. Kim Anh — NHẮC CHĂM VƯỜN & 🎁 TOP 3 NHẬN THƯỞNG
   E7Remind.card(el, { me, all, layout, compact })   → vẽ thẻ nhắc nhở vào el
   E7Remind.top3(all, cls)                            → 3 bạn có điểm vườn cao nhất lớp
   E7Remind.care(layout, points)                      → danh sách việc cần làm trong vườn
   Xếp hạng theo ĐIỂM VƯỜN (giống bảng "🌻 Khu vườn đẹp" ở trang quản lý của cô), tính riêng từng lớp. */
(function () {
  const RW = Object.assign({ scope: "class", prize: "phần thưởng từ cô Kim Anh", until: "" }, window.KA_CONFIG && KA_CONFIG.GARDEN_REWARD || {});
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = s => String(s || "").toLowerCase().normalize("NFC").replace(/\s+/g, " ").trim();
  const P = n => window.E7Student ? E7Student.parse(n) : { name: n, cls: "" };
  const short = n => P(n).name.split(" ").slice(-2).join(" ");

  function top3(all, cls) { return (all || []).filter(x => x.cls && (RW.scope !== "class" || !cls || x.cls === cls)).sort((a, b) => b.points - a.points).slice(0, 3); }

  function care(L, points) {
    const G = window.E7Garden2, out = []; if (!G) return out;
    const lay = L || G.emptyLayout(), z = lay.z || [0], cl = lay.cl || [], lv = window.E7Garden ? E7Garden.level(points || 0) : 0;
    const coins = Math.max(0, Math.round((points || 0) + (lay.bn || 0) - (lay.sp || 0)));
    const debris = G.DEBRIS.filter(d => z.indexOf(d.z) >= 0 && cl.indexOf(d.i) < 0).length;
    const canOpen = G.ZONES.filter(q => z.indexOf(q.id) < 0 && lv >= q.lv);
    const days = lay.t ? Math.floor((Date.now() - lay.t) / 864e5) : null;
    if (!L) out.push({ ic: "🌱", t: "Em chưa trang trí khu vườn – vào trồng cây đầu tiên nhé!", hot: 1 });
    else if (days != null && days >= 2) out.push({ ic: "💧", t: `Đã ${days} ngày em chưa ghé vườn – cây đang chờ em đấy!`, hot: 1 });
    if (debris) out.push({ ic: "🧹", t: `Còn <b>${debris}</b> đống cỏ dại / đá / gốc cây chưa dọn` });
    if (canOpen.length && coins >= canOpen[0].cost) out.push({ ic: "🗺️", t: `Em đủ xu để mở <b>${esc(canOpen[0].name)}</b> (🪙 ${canOpen[0].cost})` });
    else if (canOpen.length) out.push({ ic: "🗺️", t: `Có thể mở <b>${esc(canOpen[0].name)}</b> khi có 🪙 ${canOpen[0].cost} xu` });
    if (coins >= 25) out.push({ ic: "🪙", t: `Em có <b>${coins}</b> xu chưa dùng – mua thêm cây, hoa cho vườn nhé` });
    if (!out.length) out.push({ ic: "✨", t: "Vườn của em rất gọn gàng! Học thêm bài để có xu mua đồ mới nhé." });
    return out;
  }

  function card(el, o) {
    if (!el) return; o = o || {};
    const me = o.me || "", k = norm(me), cls = P(me).cls || "", all = o.all || [];
    const list = all.filter(x => x.cls && (RW.scope !== "class" || !cls || x.cls === cls)).sort((a, b) => b.points - a.points);
    const t3 = list.slice(0, 3), rank = list.findIndex(x => norm(x.name) === k), mine = rank >= 0 ? list[rank] : null;
    const pts = mine ? mine.points : (o.points || 0), gap = t3.length === 3 && rank > 2 ? t3[2].points - pts + 1 : 0;
    const scopeTxt = RW.scope === "class" && cls ? "lớp " + cls : "cả khối";
    const med = ["🥇", "🥈", "🥉"];
    let me3 = "";
    if (!me) me3 = `Chọn tên của em để biết em đang đứng thứ mấy nhé!`;
    else if (rank >= 0 && rank < 3) me3 = `🎉 Em đang ở <b>top ${rank + 1}</b> ${esc(scopeTxt)}! Giữ vững phong độ nhé!`;
    else if (rank >= 0) me3 = `Em đang hạng <b>${rank + 1}/${list.length}</b> · còn <b>${gap}</b> điểm vườn nữa là vào top 3!`;
    else me3 = `Làm bài và chăm vườn để có tên trên bảng nhé!`;
    const tasks = care(o.layout, pts).slice(0, o.compact ? 2 : 4);
    el.innerHTML = `<div class="rmd">
      <div class="rmd-h"><span class="rmd-gift">🎁</span><div><b>Chăm vườn mỗi ngày – Top 3 nhận thưởng!</b>
        <small>3 bạn có <b>điểm vườn cao nhất ${esc(scopeTxt)}</b> sẽ nhận ${esc(RW.prize)}${RW.until ? ` · chốt ngày <b>${esc(RW.until)}</b>` : ""}. Học bài để kiếm điểm, rồi ghé dọn dẹp, trồng cây cho vườn thật đẹp 🌷</small></div></div>
      <div class="rmd-top">${t3.map((x, i) => `<div class="rmd-p ${norm(x.name) === k ? "me" : ""}"><span>${med[i]}</span><b>${esc(short(x.name))}</b><small>${x.level ? x.level.icon : "🌳"} ${x.points}</small></div>`).join("") || `<div class="rmd-p"><span>🌱</span><b>Chưa có ai</b><small>Em hãy là người đầu tiên!</small></div>`}</div>
      <div class="rmd-me">${me3}</div>
      ${me ? `<ul class="rmd-t">${tasks.map(t => `<li class="${t.hot ? "hot" : ""}"><span>${t.ic}</span><span>${t.t}</span></li>`).join("")}</ul>` : ""}
      ${o.noBtn ? "" : `<a class="rmd-go" href="${o.href || "garden.html"}">🌳 Chăm vườn ngay</a>`}
    </div>`;
  }

  /* CSS dùng chung */
  const css = `.rmd{background:linear-gradient(135deg,#FFF6D8,#E9F5DA);border:2.5px solid #3E2C23;border-radius:20px;padding:14px 16px;box-shadow:0 4px 0 #3E2C23;color:#3E2C23;text-align:left}
.rmd-h{display:flex;gap:10px;align-items:flex-start}.rmd-h b{font-size:16.5px}.rmd-h small{display:block;font-size:13px;line-height:1.45;margin-top:2px;color:#5b4a3e}
.rmd-gift{font-size:30px;line-height:1;animation:rmdB 2.2s ease-in-out infinite}@keyframes rmdB{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg) scale(1.08)}}
.rmd-top{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0 8px}
.rmd-p{background:#fff;border:2px solid #E7D3B0;border-radius:14px;padding:7px 6px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:1px;min-width:0}
.rmd-p span{font-size:20px}.rmd-p b{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.rmd-p small{font-size:12px;color:#7a6a5c}.rmd-p.me{border-color:#6FA35A;background:#F0FAE8}
.rmd-me{font-size:14px;margin:4px 0}.rmd-t{list-style:none;padding:0;margin:6px 0 10px;display:grid;gap:5px}
.rmd-t li{display:flex;gap:8px;align-items:flex-start;font-size:13.5px;background:rgba(255,255,255,.7);border-radius:10px;padding:5px 9px}.rmd-t li.hot{background:#FFE8DF;border:1.5px dashed #E07B4F}
.rmd-go{display:inline-block;background:#6FA35A;color:#fff;font-weight:800;text-decoration:none;padding:8px 16px;border-radius:999px;border:2.5px solid #3E2C23;box-shadow:0 3px 0 #3E2C23}
.rmd-go:active{transform:translateY(2px);box-shadow:0 1px 0 #3E2C23}`;
  if (typeof document !== "undefined" && !document.getElementById("rmdCss")) { const s = document.createElement("style"); s.id = "rmdCss"; s.textContent = css; document.head.appendChild(s); }

  window.E7Remind = { card, top3, care, cfg: RW };
})();
