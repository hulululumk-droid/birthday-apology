/* Sound engine. Plays your files from SOUND_FILES; if a file is missing it falls back to a synthesized sound.
   Starts only after the first click (browser autoplay rules). */
const Sound = (() => {
  let ctx, master, muted = false; const loops = {}, playing = new Set();
  const init = () => { if (ctx) return; ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = .5; master.connect(ctx.destination); };
  const tone = (f, d, type = "square", v = .15, at = 0, slideTo) => {
    if (!ctx) return; const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(master); o.start(t); o.stop(t + d + .02);
  };
  const noise = (d, v = .2, hp = 800, at = 0) => {
    if (!ctx) return; const n = ctx.sampleRate * d, b = ctx.createBuffer(1, n, ctx.sampleRate), c = b.getChannelData(0);
    for (let i = 0; i < n; i++) c[i] = Math.random() * 2 - 1;
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), t = ctx.currentTime + at;
    s.buffer = b; f.type = "highpass"; f.frequency.value = hp; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
    s.connect(f); f.connect(g); g.connect(master); s.start(t);
  };
  const synth = {
    rustle: () => { for (let i = 0; i < 6; i++) noise(.07, .12, 3000, i * .09); },
    pop: () => tone(300, .15, "sine", .3, 0, 900),
    whoosh: () => { noise(1.6, .18, 400); tone(300, 1.6, "sine", .08, 0, 900); },
    drumroll: () => { for (let i = 0; i < 40; i++) noise(.05, .05 + i * .004, 1500, i * .05); noise(.4, .3, 600, 2.05); },
    scratch: () => { tone(900, .25, "sawtooth", .2, 0, 90); noise(.25, .2, 2000); },
    cricket: () => { [0, .9, 1.8].forEach(o => { for (let i = 0; i < 4; i++) tone(4200, .05, "square", .04, o + i * .09); }); },
    rev: () => tone(70, 1, "sawtooth", .12, 0, 260),
    honk: () => { tone(420, .35, "square", .18); tone(530, .35, "square", .18); },
    screech: () => { noise(.7, .25, 2500); tone(1800, .7, "sawtooth", .05, 0, 700); },
    boing: () => { tone(200, .5, "sine", .3, 0, 700); tone(700, .3, "sine", .2, .45, 250); },
    fanfare: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, .22, "square", .16, i * .13)),
  };
  const fallback = n => { if (muted) return; init(); synth[n] && synth[n](); };
  const play = n => {
    if (muted) return;
    const f = SOUND_FILES[n]; if (!f) return fallback(n);
    const a = new Audio(f); a.volume = SOUND_VOLUME[n] ?? 1; let done = false;
    const bad = () => { if (!done) { done = true; playing.delete(a); fallback(n); } };
    a.onerror = bad; playing.add(a); a.onended = () => playing.delete(a); a.play().catch(bad);
  };
  const TUNES = {
    marchMusic: { ms: 230, type: "square", v: .09, notes: [262, 0, 392, 0, 330, 0, 392, 0, 262, 0, 392, 330, 294, 0, 349, 0], drum: true },
    creditsMusic: { ms: 520, type: "triangle", v: .08, notes: [330, 392, 494, 392, 294, 349, 440, 349] },
  };
  const synthLoop = n => { init(); const T = TUNES[n]; let i = 0;
    loops[n] = { id: setInterval(() => { const f = T.notes[i % T.notes.length]; if (f) tone(f, T.ms / 1000 * .9, T.type, T.v); if (T.drum && i % 2 === 0) tone(110, .1, "sine", .3, 0, 50); if (T.drum && i % 2) noise(.04, .08, 5000); i++; }, T.ms) }; };
  const loop = n => {
    stop(n); if (muted) return; const f = SOUND_FILES[n]; if (!f) return synthLoop(n);
    const a = new Audio(f); a.loop = true; a.volume = SOUND_VOLUME[n] ?? 1; loops[n] = { a };
    const bad = () => { if (loops[n] && loops[n].a === a) { delete loops[n]; synthLoop(n); } };
    a.onerror = bad; a.play().catch(bad);
  };
  const stop = n => { const l = loops[n]; if (!l) return; l.id && clearInterval(l.id); l.a && l.a.pause(); delete loops[n]; };
  const stopAll = () => { Object.keys(loops).forEach(stop); playing.forEach(a => a.pause()); playing.clear(); };
  const toggle = () => { muted = !muted; if (muted) stopAll(); return muted; };
  return { init, play, loop, stop, stopAll, toggle };
})();
