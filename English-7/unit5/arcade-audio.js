/* English 7 · Game Arcade — âm thanh tổng hợp bằng Web Audio (không dùng file), riêng cho từng game.
   E7Audio.play("tên") phát hiệu ứng; E7Audio.music("tên") bật nhạc nền; E7Audio.engine(tốc độ) cho tiếng động cơ xe. */
(function () {
  let ctx = null, master = null, musicGain = null, on = true, musicOn = true;
  try { on = localStorage.getItem("ka_sound") !== "off"; musicOn = localStorage.getItem("e7a_music") !== "off"; } catch (e) {}
  function init() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return true; }
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return false; }
    master = ctx.createGain(); master.gain.value = .5; master.connect(ctx.destination);
    musicGain = ctx.createGain(); musicGain.gain.value = .22; musicGain.connect(master);
    return true;
  }
  ["pointerdown", "keydown", "touchstart"].forEach(ev => window.addEventListener(ev, init, { passive: true }));
  const now = () => ctx.currentTime;
  let noiseBuf = null;
  function noise() { if (noiseBuf) return noiseBuf; noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1.5, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return noiseBuf; }
  /* tone: type, f0 → f1, dur, vol, delay, out */
  function tone(type, f0, f1, dur, vol, delay, out) {
    const t = now() + (delay || 0), o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0008, t + dur);
    o.connect(g).connect(out || master); o.start(t); o.stop(t + dur + .02);
  }
  function hiss(dur, vol, f0, f1, delay, q, type) {
    const t = now() + (delay || 0), s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise(); f.type = type || "lowpass"; f.Q.value = q || 1; f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur);
    s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + dur + .02);
  }
  const N = n => 440 * Math.pow(2, (n - 69) / 12);
  const arp = (type, notes, step, vol, dur) => notes.forEach((n, i) => tone(type, N(n), 0, dur || step * 1.4, vol, i * step));
  let waka = 0;
  const FX = {
    /* chung */
    hurt: () => { tone("square", 440, 110, .35, .18); hiss(.25, .12, 2000, 300); },
    level: () => arp("square", [72, 76, 79, 84, 88], .09, .12),
    correct: () => arp("triangle", [76, 83], .08, .2),
    wrong: () => { tone("sawtooth", 220, 150, .25, .12); },
    /* platformer */
    jump: () => tone("square", 330, 880, .16, .12),
    coin: () => { tone("square", N(83), 0, .07, .1); tone("square", N(88), 0, .35, .1, .07); },
    stomp: () => { tone("square", 200, 60, .12, .18); hiss(.08, .1, 1500, 400); },
    block: () => { tone("triangle", 180, 120, .08, .2); arp("square", [79, 84], .06, .08); },
    flag: () => { arp("square", [67, 72, 76, 79, 84, 79, 84, 88], .1, .1); },
    /* bomber */
    bombSet: () => { tone("sine", 160, 70, .15, .35); },
    fuse: () => hiss(.05, .04, 6000, 5000, 0, 1, "highpass"),
    boom: () => { hiss(.9, .55, 1800, 60); tone("sine", 120, 35, .6, .5); },
    item: () => arp("square", [72, 79, 84, 91], .05, .09),
    enemyDie: () => tone("square", 900, 120, .25, .1),
    /* pac maze */
    waka: () => { waka = !waka; tone("triangle", waka ? 520 : 260, waka ? 260 : 520, .11, .22); },
    power: () => { for (let i = 0; i < 6; i++) tone("square", 300 + i * 90, 900 + i * 60, .06, .07, i * .05); },
    eatGhost: () => tone("square", 200, 1600, .35, .12),
    fruit: () => arp("square", [84, 91, 96], .06, .1),
    pacDie: () => { for (let i = 0; i < 9; i++) tone("square", 900 - i * 80, 500 - i * 50, .12, .1, i * .11); tone("triangle", 200, 60, .4, .2, 1.05); },
    ready: () => arp("square", [64, 71, 76, 71, 76, 79, 76, 83], .12, .08),
    /* racer */
    crash: () => { hiss(.8, .5, 3000, 100); tone("sawtooth", 160, 40, .5, .25); },
    star: () => arp("triangle", [84, 88, 91], .05, .15),
    skid: () => hiss(.3, .15, 3000, 1200, 0, 8, "bandpass"),
    /* penguin */
    hop: () => tone("sine", 300, 700, .18, .25),
    hop2: () => tone("sine", 500, 1000, .15, .2),
    splash: () => { hiss(.6, .35, 2500, 300, 0, 1); tone("sine", 400, 80, .3, .2); },
    fish: () => { tone("sine", 600, 1200, .08, .2); tone("sine", 900, 1500, .1, .15, .07); },
    bump: () => { tone("triangle", 180, 70, .2, .35); hiss(.15, .2, 1200, 200); },
    /* garden defense */
    plant: () => { tone("sine", 140, 60, .18, .45); hiss(.12, .15, 900, 200); },
    shoot: () => { tone("sine", 900, 300, .07, .22); hiss(.04, .08, 4000, 2000); },
    splat: () => { hiss(.12, .25, 1600, 300, 0, 2, "bandpass"); tone("sine", 220, 90, .08, .15); },
    sun: () => arp("sine", [84, 88, 91, 96], .045, .16, .25),
    chomp: () => { hiss(.07, .25, 900, 300, 0, 3, "bandpass"); hiss(.07, .2, 800, 250, .12, 3, "bandpass"); },
    mower: () => { tone("sawtooth", 70, 90, 1.2, .18); hiss(1.2, .2, 600, 400); },
    wave: () => { for (let i = 0; i < 3; i++) tone("sawtooth", 300, 700, .45, .12, i * .5); },
    grumble: () => { tone("sawtooth", 110, 80, .5, .08); tone("sawtooth", 95, 70, .5, .06, .15); },
    pop: () => { hiss(.5, .5, 2500, 80); tone("sine", 160, 40, .5, .45); },
    seed: () => tone("triangle", 600, 900, .06, .15),
    nope: () => tone("square", 160, 140, .15, .1),
    winGarden: () => arp("triangle", [72, 76, 79, 84, 79, 84, 88], .12, .16)
  };
  /* âm thanh từ file (Pixabay – giấy phép miễn phí): tiếng nhảy */
  const FILES = { jump: ["sfx/jump.mp3", 1, .7], hop: ["sfx/jump.mp3", 1, .6], hop2: ["sfx/jump.mp3", 1.3, .55],
    hurt: ["sfx/lose.mp3", 1, .7], pacDie: ["sfx/lose.mp3", 1, .7] }, BUF = {};   /* lose.mp3: hiệu ứng "mất mạng" (TiengDong.com) */
  function loadFiles() { [...new Set(Object.values(FILES).map(f => f[0]))].forEach(u => { if (BUF[u] !== undefined) return; BUF[u] = null;
    fetch(u).then(r => r.arrayBuffer()).then(a => ctx.decodeAudioData(a)).then(b => BUF[u] = b).catch(() => {}); }); }
  function playFile(n) { const f = FILES[n], b = f && BUF[f[0]]; if (!b) return false; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.playbackRate.value = f[1]; g.gain.value = f[2]; s.connect(g).connect(master); s.start(); return true; }
  function play(n) { if (!on || !init()) return; loadFiles(); try { if (playFile(n)) return; FX[n] && FX[n](); } catch (e) {} }

  /* ---- nhạc nền (giai điệu tự soạn) ---- */
  const SONGS = {
    nam: { bpm: 150, lead: [76, 0, 76, 79, 0, 76, 74, 72, 74, 0, 74, 77, 0, 74, 72, 71, 72, 0, 72, 76, 0, 79, 81, 79, 77, 76, 74, 72, 74, 0, 0, 0], bass: [48, 55, 48, 55, 50, 57, 50, 57, 52, 59, 52, 59, 43, 50, 43, 50], lt: "square", bt: "triangle" },
    bom: { bpm: 140, lead: [72, 75, 77, 0, 77, 75, 72, 0, 70, 72, 75, 0, 72, 0, 0, 0, 72, 75, 77, 79, 80, 79, 77, 75, 77, 0, 75, 72, 70, 0, 0, 0], bass: [36, 0, 43, 0, 36, 0, 43, 0, 41, 0, 48, 0, 43, 0, 38, 0], lt: "square", bt: "square" },
    me:  { bpm: 120, lead: [0], bass: [0], siren: true },
    xe:  { bpm: 168, lead: [69, 0, 72, 69, 74, 0, 72, 69, 67, 0, 69, 67, 64, 0, 67, 0, 69, 0, 72, 74, 76, 74, 72, 69, 72, 0, 69, 0, 67, 0, 0, 0], bass: [45, 45, 57, 45, 43, 43, 55, 43, 41, 41, 53, 41, 43, 43, 55, 43], lt: "sawtooth", bt: "square" },
    cut: { bpm: 132, lead: [79, 0, 84, 83, 81, 79, 76, 0, 77, 0, 81, 79, 77, 76, 72, 0, 74, 76, 77, 79, 81, 79, 77, 74, 72, 0, 76, 0, 79, 0, 0, 0], bass: [48, 0, 52, 0, 53, 0, 55, 0, 45, 0, 48, 0, 50, 0, 55, 0], lt: "triangle", bt: "sine" },
    vuon:{ bpm: 96, lead: [69, 0, 72, 0, 76, 0, 74, 72, 71, 0, 69, 0, 68, 0, 71, 0, 69, 0, 72, 0, 76, 79, 77, 76, 74, 0, 71, 0, 69, 0, 0, 0], bass: [45, 52, 57, 52, 44, 52, 56, 52, 45, 52, 57, 52, 40, 47, 52, 47], lt: "triangle", bt: "triangle" }
  };
  let mTimer = null, mStep = 0, sirenOsc = null, sirenRate = 1;
  /* nhạc nền từ file (Pixabay – giấy phép miễn phí): đua xe */
  const MFILES = { xe: ["sfx/race-bgm.mp3", .32] }; let mAudio = null;
  function music(name) {
    stopMusic(); if (!musicOn || !on || !init()) return; loadFiles();
    if (MFILES[name]) { mAudio = mAudio && mAudio._src === MFILES[name][0] ? mAudio : Object.assign(new Audio(MFILES[name][0]), { loop: true, _src: MFILES[name][0] }); mAudio.volume = MFILES[name][1]; mAudio.play().catch(() => {}); return; }
    const S = SONGS[name]; if (!S) return;
    if (S.siren) { sirenOsc = ctx.createOscillator(); const g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
      sirenOsc.type = "triangle"; sirenOsc.frequency.value = 420; lfo.frequency.value = 2.2; lg.gain.value = 110; lfo.connect(lg).connect(sirenOsc.frequency); g.gain.value = .07;
      sirenOsc.connect(g).connect(musicGain); sirenOsc.start(); lfo.start(); sirenOsc._lfo = lfo; return; }
    const step = 60 / S.bpm / 2; mStep = 0;
    mTimer = setInterval(() => { if (!ctx || ctx.state !== "running") return;
      const l = S.lead[mStep % S.lead.length], b = S.bass[Math.floor(mStep / 2) % S.bass.length];
      if (l) tone(S.lt, N(l), 0, step * .95, .09, 0, musicGain);
      if (mStep % 2 === 0 && b) tone(S.bt, N(b), 0, step * 1.8, .12, 0, musicGain);
      if (mStep % 4 === 2) hiss(.04, .05, 8000, 6000, 0, 1, "highpass");
      mStep++; }, step * 1000);
  }
  function siren(rate) { if (sirenOsc && sirenOsc._lfo) sirenOsc._lfo.frequency.value = 2.2 * rate; }
  function stopMusic() { if (mAudio) mAudio.pause(); clearInterval(mTimer); mTimer = null; if (sirenOsc) { try { sirenOsc.stop(); sirenOsc._lfo.stop(); } catch (e) {} sirenOsc = null; } engineOff(); }
  /* động cơ xe */
  let eng = null;
  function engine(speed) { if (!on || !init()) return; if (!eng) { const o = ctx.createOscillator(), o2 = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      o.type = "sawtooth"; o2.type = "square"; f.type = "lowpass"; f.frequency.value = 700; g.gain.value = .07; o.connect(f); o2.connect(f); f.connect(g).connect(master); o.start(); o2.start(); eng = { o, o2, g }; }
    const fr = 55 + speed * .18; eng.o.frequency.setTargetAtTime(fr, now(), .1); eng.o2.frequency.setTargetAtTime(fr * 1.505, now(), .1); }
  function engineOff() { if (eng) { try { eng.o.stop(); eng.o2.stop(); } catch (e) {} eng = null; } }
  window.E7Audio = { play, music, stopMusic, siren, engine, engineOff,
    get on() { return on; }, get musicOn() { return musicOn; },
    setOn(v) { on = v; try { localStorage.setItem("ka_sound", v ? "on" : "off"); } catch (e) {} if (!v) stopMusic(); },
    setMusic(v) { musicOn = v; try { localStorage.setItem("e7a_music", v ? "on" : "off"); } catch (e) {} } };
})();
