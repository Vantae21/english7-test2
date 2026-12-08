/* Ms. Kim Anh – English 7: sends visits, activity and results to the teacher's Google Sheet */
(function () {
  const URL = (window.KA_CONFIG && window.KA_CONFIG.SCRIPT_URL || "").trim();
  let sid = "";
  try { sid = sessionStorage.getItem("ka_sid") || ""; } catch (e) {}
  if (!sid) { sid = Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-5); try { sessionStorage.setItem("ka_sid", sid); } catch (e) {} }
  const state = { lesson: "", status: "Trang chủ", lang: "vi" };
  const name = () => { try { return localStorage.getItem("ka_name") || ""; } catch (e) { return ""; } };
  function device() {
    const u = navigator.userAgent;
    const os = /iPhone|iPad/.test(u) ? "iOS" : /Android/.test(u) ? "Android" : /Windows/.test(u) ? "Windows" : /Mac/.test(u) ? "Mac" : /CrOS/.test(u) ? "Chromebook" : "Khác";
    return (/Mobi|iPhone|Android/.test(u) ? "Điện thoại" : "Máy tính") + " · " + os;
  }
  function send(type, data) {
    if (type === "submit" || type === "game") { /* lưu lịch sử trên máy để vẽ khu vườn khi chưa kết nối được máy chủ */
      try { const h = JSON.parse(localStorage.getItem("e7_hist") || "[]"); const rec = Object.assign({ type, time: new Date().toISOString(), name: name(), lesson: state.lesson }, data || {}); delete rec.detail; h.push(rec);
        localStorage.setItem("e7_hist", JSON.stringify(h.slice(-600))); } catch (e) {}
    }
    if (!URL) return;
    const body = JSON.stringify(Object.assign({ type, sid, name: name(), lesson: state.lesson, status: state.status, lang: state.lang, page: location.pathname, device: device(), clientTime: new Date().toISOString() }, data || {}));
    try { fetch(URL, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" }, body }).catch(() => {}); } catch (e) {}
  }
  /* Gửi lại một lần các bài nộp lưu trên máy (bản cũ gửi sai định dạng nên máy chủ chưa ghi được) */
  setTimeout(function () {
    try {
      if (!URL || localStorage.getItem("e7_resync_v1")) return;
      const h = JSON.parse(localStorage.getItem("e7_hist") || "[]").filter(x => x.type === "submit");
      h.forEach((x, i) => setTimeout(() => {
        const d = Object.assign({}, x, { type: "submit", when: x.time, resent: 1, sid: sid, wrong: Array.isArray(x.wrong) ? x.wrong : String(x.wrong || "").split(/,\s*/).filter(Boolean) });
        fetch(URL, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(d) }).catch(() => {});
      }, i * 1200));
      localStorage.setItem("e7_resync_v1", "1");
    } catch (e) {}
  }, 4000);
  window.KATrack = { enabled: !!URL, sid, send, set(s) { Object.assign(state, s); } };
  if (!URL) return;
  setTimeout(() => send("visit"), 400);
  setInterval(() => { if (!document.hidden) send("ping"); }, 60000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) send("ping"); });
  window.addEventListener("pagehide", () => send("leave"));
})();
