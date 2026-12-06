/* Ms. Kim Anh – IELTS Vocabulary: sound effects (real audio files, Web Audio with <audio> fallback) */
(function () {
  const base = (document.currentScript && document.currentScript.src || "").replace(/sound\.js.*$/, "") + "sounds/";
  const VOL = { click:.35, pop:.5, correct:.75, wrong:.6, streak:.7, tick:.32, tock:.32, timeup:.7, start:.55, flip:.55, fanfare:.85, soft:.7, applause:.6 };
  let on = true; try { on = localStorage.getItem("ka_sound") !== "off"; } catch (e) {}
  let ctx = null, gainOut = null; const buf = {}, tags = {};
  function initCtx() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); gainOut = ctx.createGain(); gainOut.connect(ctx.destination); } catch (e) { ctx = null; return; }
    Object.keys(VOL).forEach(n => fetch(base + n + ".mp3").then(r => r.arrayBuffer()).then(a => new Promise((ok, no) => ctx.decodeAudioData(a, ok, no))).then(b => buf[n] = b).catch(() => {}));
  }
  ["pointerdown", "keydown", "touchstart"].forEach(ev => window.addEventListener(ev, initCtx, { once: false, passive: true }));
  function play(n) {
    if (!on || !VOL[n]) return;
    initCtx();
    if (ctx && buf[n]) {
      const s = ctx.createBufferSource(), g = ctx.createGain();
      s.buffer = buf[n]; g.gain.value = VOL[n]; s.connect(g).connect(gainOut); s.start(); return;
    }
    try { // fallback while decoding / no Web Audio
      const a = (tags[n] = tags[n] || new Audio(base + n + ".mp3")).cloneNode();
      a.volume = VOL[n]; a.play().catch(() => {});
    } catch (e) {}
  }
  window.SFX = {
    play, get on() { return on; },
    toggle() { on = !on; try { localStorage.setItem("ka_sound", on ? "on" : "off"); } catch (e) {} }
  };
})();
