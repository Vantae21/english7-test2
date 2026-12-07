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
    level: () => jingle("clear"),
    correct: () => arp("triangle", [76, 83], .08, .2),
    wrong: () => { tone("sawtooth", 220, 150, .25, .12); },
    /* platformer */
    jump: () => tone("square", 330, 880, .16, .12),
    coin: () => { tone("square", N(83), 0, .07, .1); tone("square", N(88), 0, .35, .1, .07); },
    stomp: () => { tone("square", 200, 60, .12, .18); hiss(.08, .1, 1500, 400); },
    block: () => { tone("triangle", 180, 120, .08, .2); arp("square", [79, 84], .06, .08); },
    flag: () => jingle("clear"),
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
    ready: () => jingle("intro"),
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
    winGarden: () => jingle("clear")
  };
  /* âm thanh từ file (Pixabay – giấy phép miễn phí): tiếng nhảy */
  const FILES = { jump: ["sfx/jump.mp3", 1, .7], hop: ["sfx/jump.mp3", 1, .6], hop2: ["sfx/jump.mp3", 1.3, .55],
    hurt: ["sfx/lose.mp3", 1, .7], pacDie: ["sfx/lose.mp3", 1, .7] }, BUF = {};   /* lose.mp3: hiệu ứng "mất mạng" (TiengDong.com) */
  function loadFiles() { [...new Set(Object.values(FILES).map(f => f[0]))].forEach(u => { if (BUF[u] !== undefined) return; BUF[u] = null;
    fetch(u).then(r => r.arrayBuffer()).then(a => ctx.decodeAudioData(a)).then(b => BUF[u] = b).catch(() => {}); }); }
  function playFile(n) { const f = FILES[n], b = f && BUF[f[0]]; if (!b) return false; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.playbackRate.value = f[1]; g.gain.value = f[2]; s.connect(g).connect(master); s.start(); return true; }
  function play(n) { if (!on || !init()) return; loadFiles(); try { if (playFile(n)) return; FX[n] && FX[n](); } catch (e) {} }

  /* ---- nhạc nền tự sáng tác (chiptune 4 kênh: giai điệu, hoà âm rải, bass, trống) ---- */
  const SCALE = { maj: [0, 2, 4, 5, 7, 9, 11], min: [0, 2, 3, 5, 7, 8, 10] };
  const deg = (key, sc, d) => { const i = d - 1, o = Math.floor(i / 7); return key + o * 12 + SCALE[sc][((i % 7) + 7) % 7]; };
  const SONGS = {
    nam:  { bpm: 150, key: 72, sc: "maj", lead: "square", vol: .07, bassT: "triangle", bass: "oct", drums: "four", arp: 1,
            prog: [1, 6, 4, 5, 1, 6, 5, 1],
            mel: ["5 . 5 6 5 3 1 .", "6 . 6 5 6 8 - .", "4 . 4 6 8 6 4 .", "5 6 7 8 9 - 7 .", "8 . 8 7 8 5 3 .", "6 5 6 8 10 - 8 .", "9 8 7 6 5 . 7 .", "8 - - . 5 . 8 ."] },
    bom:  { bpm: 146, key: 69, sc: "min", lead: "square", vol: .06, bassT: "sawtooth", bass: "pulse", drums: "four", arp: 2,
            prog: [1, 6, 3, 7, 1, 6, 7, 7],
            mel: ["1 3 5 8 5 3 1 3", "6 8 10 8 6 . 5 6", "3 5 7 10 7 5 3 5", "7 . 7 9 7 6 5 .", "8 . 7 . 5 . 3 5", "6 . 8 . 10 - 8 .", "7 9 11 9 7 . 5 7", "9 - 8 - 7 - 5 -"] },
    vuon: { bpm: 104, key: 65, sc: "maj", lead: "triangle", vol: .12, bassT: "triangle", bass: "walk", drums: "light", arp: 1, pluck: 1,
            prog: [1, 4, 2, 5, 1, 4, 5, 1],
            mel: ["1 . 3 . 5 . 3 4", "6 . 4 . 1 . 2 3", "4 . 2 . 6 5 4 2", "5 - . 3 2 . 1 .", "3 . 5 . 8 . 7 6", "6 . 8 . 6 5 4 .", "5 . 7 . 9 8 7 5", "8 - - . . . . ."] },
    cut:  { bpm: 128, key: 67, sc: "maj", lead: "sine", vol: .13, bassT: "triangle", bass: "oct", drums: "half", arp: 1, bell: 1,
            prog: [1, 5, 6, 4, 1, 5, 4, 5],
            mel: ["8 . 10 . 12 - 10 .", "9 . 7 . 5 - . .", "6 . 8 . 10 9 8 6", "8 - 6 - 4 . . .", "5 6 8 . 10 . 12 .", "12 11 9 . 7 . 9 .", "8 . 6 . 4 6 8 .", "9 - - . 7 . . ."] }
  };
  function toneAt(type, f, dur, vol, t, out, f1) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .005); g.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(g).connect(out); o.start(t); o.stop(t + dur + .03); }
  function noiseAt(dur, vol, f, type, t, out) { const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise(); fl.type = type; fl.frequency.value = f;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(fl).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + dur + .02); }
  function compile(S) {   /* chuyển bài nhạc thành các nốt theo từng nhịp 1/16 */
    const bars = S.mel.map((m, b) => { const tok = m.trim().split(/\s+/), notes = []; let last = null;
      tok.forEach((x, i) => { if (x === ".") { last = null; return; } if (x === "-") { if (last) last.len += 2; return; } last = { at: i * 2, len: 2, n: deg(S.key, S.sc, +x) }; notes.push(last); });
      return { notes, root: S.prog[b % S.prog.length] }; });
    return bars;
  }
  let mTimer = null, mStep = 0, sirenOsc = null, sirenRate = 1, mNext = 0, mBars = null, mSong = null;
  const MFILES = { xe: ["sfx/race-bgm.mp3", .32] }; let mAudio = null;
  function scheduleStep(S, st, t) {
    const sd = 60 / S.bpm / 4, bar = mBars[Math.floor(st / 16) % mBars.length], s = st % 16, out = musicGain;
    bar.notes.forEach(n => { if (n.at === s) { const d = n.len * sd * (S.pluck ? .7 : .92), f = N(n.n);
      if (S.bell) { toneAt("sine", f, d * 1.6, S.vol, t, out); toneAt("sine", f * 2, d * .8, S.vol * .35, t, out); }
      else { toneAt(S.lead, f, d, S.vol, t, out); if (S.lead === "square") toneAt("square", f * 1.003, d, S.vol * .4, t, out); } } });
    const ch = [0, 2, 4].map(k => deg(S.key - 12, S.sc, bar.root + k));
    if (S.arp && s % (S.arp === 2 ? 1 : 2) === 0) toneAt(S.arp === 2 ? "square" : "triangle", N(ch[(s / (S.arp === 2 ? 1 : 2)) % 3] + (S.arp === 2 ? 12 : 0)), sd * .9, S.arp === 2 ? .025 : .04, t, out);
    const r = deg(S.key - 24, S.sc, bar.root);
    if (S.bass === "oct" && s % 4 === 0) toneAt(S.bassT, N(r + (s % 8 ? 12 : 0)), sd * 3.6, .14, t, out);
    if (S.bass === "pulse" && s % 2 === 0) toneAt(S.bassT, N(r + (s % 8 === 6 ? 12 : 0)), sd * 1.7, .06, t, out);
    if (S.bass === "walk" && s % 4 === 0) toneAt(S.bassT, N(r + [0, 7, 12, 7][s / 4]), sd * 3, .13, t, out);
    if (S.drums === "four") { if (s % 4 === 0) toneAt("sine", 150, .12, .35, t, out, 45); if (s % 8 === 4) noiseAt(.12, .18, 1800, "bandpass", t, out); if (s % 2 === 0) noiseAt(.03, .05, 7000, "highpass", t, out); }
    if (S.drums === "half") { if (s % 8 === 0) toneAt("sine", 140, .14, .28, t, out, 45); if (s % 8 === 4) noiseAt(.08, .1, 3000, "bandpass", t, out); if (s % 4 === 2) noiseAt(.03, .04, 8000, "highpass", t, out); }
    if (S.drums === "light") { if (s % 8 === 0) toneAt("sine", 120, .1, .2, t, out, 50); if (s % 4 === 2) noiseAt(.025, .04, 9000, "highpass", t, out); }
  }
  function music(name) {
    stopMusic(); if (!musicOn || !on || !init()) return; loadFiles();
    if (MFILES[name]) { mAudio = mAudio && mAudio._src === MFILES[name][0] ? mAudio : Object.assign(new Audio(MFILES[name][0]), { loop: true, _src: MFILES[name][0] }); mAudio.volume = MFILES[name][1]; mAudio.play().catch(() => {}); return; }
    if (name === "me") { sirenOsc = ctx.createOscillator(); const g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
      sirenOsc.type = "triangle"; sirenOsc.frequency.value = 420; lfo.frequency.value = 2.2; lg.gain.value = 110; lfo.connect(lg).connect(sirenOsc.frequency); g.gain.value = .07;
      sirenOsc.connect(g).connect(musicGain); sirenOsc.start(); lfo.start(); sirenOsc._lfo = lfo; return; }
    const S = SONGS[name]; if (!S) return; mSong = S; mBars = compile(S); mStep = 0; mNext = ctx.currentTime + .08;
    mTimer = setInterval(() => { if (!ctx || ctx.state !== "running") return; const sd = 60 / S.bpm / 4;
      while (mNext < ctx.currentTime + .15) { scheduleStep(S, mStep, mNext); mNext += sd; mStep++; } }, 25);
  }
  /* đoạn nhạc ngắn: mở màn, qua màn, kết thúc */
  const JINGLES = { intro: [[72, 0, .1], [76, .1, .1], [79, .2, .1], [84, .3, .35], [79, .65, .1], [84, .75, .45]],
    clear: [[67, 0, .12], [72, .12, .12], [76, .24, .12], [79, .36, .25], [76, .62, .1], [79, .72, .1], [84, .82, .55], [88, .82, .55]],
    over: [[79, 0, .2], [76, .22, .2], [72, .44, .2], [67, .66, .5]] };
  function jingle(n) { if (!on || !init()) return; const J = JINGLES[n]; if (!J) return; const t = ctx.currentTime + .03;
    J.forEach(([m, at, d]) => { toneAt("square", N(m), d, .08, t + at, master); toneAt("triangle", N(m - 12), d, .1, t + at, master); }); }
  function siren(rate) { if (sirenOsc && sirenOsc._lfo) sirenOsc._lfo.frequency.value = 2.2 * rate; }
  function stopMusic() { if (mAudio) mAudio.pause(); clearInterval(mTimer); mTimer = null; if (sirenOsc) { try { sirenOsc.stop(); sirenOsc._lfo.stop(); } catch (e) {} sirenOsc = null; } engineOff(); }
  /* động cơ xe */
  let eng = null;
  function engine(speed) { if (!on || !init()) return; if (!eng) { const o = ctx.createOscillator(), o2 = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      o.type = "sawtooth"; o2.type = "square"; f.type = "lowpass"; f.frequency.value = 700; g.gain.value = .07; o.connect(f); o2.connect(f); f.connect(g).connect(master); o.start(); o2.start(); eng = { o, o2, g }; }
    const fr = 55 + speed * .18; eng.o.frequency.setTargetAtTime(fr, now(), .1); eng.o2.frequency.setTargetAtTime(fr * 1.505, now(), .1); }
  function engineOff() { if (eng) { try { eng.o.stop(); eng.o2.stop(); } catch (e) {} eng = null; } }
  window.E7Audio = { play, music, stopMusic, siren, engine, engineOff, jingle,
    get on() { return on; }, get musicOn() { return musicOn; },
    setOn(v) { on = v; try { localStorage.setItem("ka_sound", v ? "on" : "off"); } catch (e) {} if (!v) stopMusic(); },
    setMusic(v) { musicOn = v; try { localStorage.setItem("e7a_music", v ? "on" : "off"); } catch (e) {} } };
})();
