/* One async function per scene. They only change CSS classes, speech bubbles and sounds; the look lives in CSS/SVG. */
let runId = 0;                                   // bumping this cancels any sequence in progress (used by replay)
const $ = s => document.querySelector(s);
const wait = ms => { const id = runId; return new Promise((res, rej) => setTimeout(() => id === runId ? res() : rej("cancelled"), ms)); };
const showScene = id => { document.querySelectorAll(".scene").forEach(s => s.classList.toggle("active", s.id === id)); };
const caption = t => { const c = $("#caption"); c.textContent = t || ""; c.classList.toggle("on", !!t); };
const say = (i, t) => { const b = i === "car" ? $("#car .bubble") : document.querySelector(`.s${i} .bubble`); b.textContent = t || ""; b.classList.toggle("on", !!t); };
const mood = m => { const s = $("#scene-show"); ["proud", "awkward", "shock", "sorry"].forEach(x => s.classList.remove("mood-" + x)); if (m) s.classList.add("mood-" + m); };

const Scenes = {
  async envelope() {                              // SCENE 1 (after the click)
    Sound.init(); Sound.play("rustle"); $(".envelope-wrap").classList.add("open");
    await wait(900); Sound.play("pop"); await wait(TIMING.envelopeOpen - 900);
  },
  async flowers() {                               // SCENE 2: rose wall fades in, holds, then splits like doors
    const wall = $("#wall"); wall.classList.add("in"); await wait(TIMING.wallFadeIn + TIMING.wallHold);
    showScene("scene-show"); Sound.play("whoosh"); wall.classList.add("open"); await wait(TIMING.doorsOpen);
    wall.classList.remove("in"); wall.classList.add("gone");
  },
  async parade() {                                // SCENE 3
    const show = $("#scene-show"), band = $("#band");
    show.classList.add("title-on"); await wait(TIMING.titlePause);
    band.style.transitionDuration = TIMING.marchIn + "ms"; band.classList.add("in", "marching");
    caption(CONTENT.paradeCaption); Sound.loop("marchMusic"); this.startNotes(); await wait(TIMING.marchIn);
    band.classList.remove("marching"); band.classList.add("halt"); this.stopNotes(); caption(""); say(0, CONTENT.haltShout);
    await wait(TIMING.haltPause); say(0, ""); band.classList.add("salute"); await wait(TIMING.salute);
  },
  async wrong() {                                 // SCENE 4: drumroll, banner, music cut, awkward silence
    Sound.play("drumroll"); await wait(TIMING.drumroll - TIMING.bannerLand);
    $("#banner").classList.add("drop"); await wait(TIMING.bannerLand);
    Sound.stop("marchMusic"); Sound.play("scratch"); $("#band").classList.remove("salute"); mood("proud"); say(1, CONTENT.proudLine);
    await wait(TIMING.proud); say(1, ""); mood("awkward");
    await wait(TIMING.silence); Sound.play("cricket"); await wait(900);
    for (let i = 0; i < 3; i++) { say(i, CONTENT.awkwardLines[i]); await wait(TIMING.awkwardLine); }
    await wait(TIMING.afterLines); for (let i = 0; i < 3; i++) say(i, "");
  },
  async car() {                                   // SCENE 5
    const car = $("#car"); say(1, CONTENT.carHearing); await wait(TIMING.hearing * .5); Sound.play("honk"); await wait(TIMING.hearing * .5); say(1, "");
    Sound.play("rev"); car.classList.add("rush"); await wait(TIMING.carArrive - 300);
    Sound.play("honk"); $("#band").classList.add("dodge"); mood("shock"); await wait(300); Sound.play("screech"); Sound.play("boing"); car.classList.add("brake");
    await wait(TIMING.carBrake); say("car", CONTENT.carShout); caption(CONTENT.carCaption); Sound.play("honk");
    await wait(TIMING.shockPause); $("#banner").classList.add("crumple"); say("car", ""); await wait(TIMING.carHold - TIMING.shockPause); caption("");
  },
  async apology() {                               // SCENE 6
    const show = $("#scene-show"); Sound.play("drumroll"); await wait(TIMING.preReveal);
    mood("sorry"); show.classList.add("final"); Sound.play("fanfare"); this.confetti(); await wait(TIMING.cardReveal);
    $("#showCredits").classList.add("on");
  },
  startNotes() {                                  // little music notes puffing out of the band
    this._n = setInterval(() => { const s = document.querySelectorAll(".soldier")[Math.random() * 3 | 0]; const n = document.createElement("span"); n.className = "note"; n.textContent = ["♪", "♫", "♬"][Math.random() * 3 | 0]; s.appendChild(n); setTimeout(() => n.remove(), 1600); }, 320);
  },
  stopNotes() { clearInterval(this._n); },
  confetti() {
    const cols = ["#f7b6c2", "#fbd3a8", "#fff1e3", "#d9707f", "#a8d5b5", "#f5d36b"], box = $("#confetti"), b = $("#balloons");
    for (let i = 0; i < 80; i++) { const d = document.createElement("i"); d.style.cssText = `left:${Math.random() * 100}%;background:${cols[i % 6]};animation-delay:${Math.random() * 2.5}s;animation-duration:${3 + Math.random() * 3}s`; box.appendChild(d); }
    for (let i = 0; i < 5; i++) { const d = document.createElement("i"); d.style.cssText = `left:${8 + i * 20}%;background:${cols[(i * 2) % 6]};animation-delay:${i * .4}s`; b.appendChild(d); }
  },
  credits() {                                     // SCENE 7
    Sound.loop("creditsMusic"); showScene("scene-credits");
    const roll = $("#creditsRoll"), win = $(".credits-window");
    roll.getAnimations().forEach(a => a.cancel());
    const a = roll.animate([{ transform: `translateY(${win.clientHeight}px)` }, { transform: `translateY(-${roll.scrollHeight + 20}px)` }], { duration: TIMING.creditsScroll, easing: "linear", fill: "forwards" });
    a.onfinish = () => $("#restart").classList.add("on");
  },
};
