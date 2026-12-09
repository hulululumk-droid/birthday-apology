/* Wires up content, buttons, and runs the scene sequence. */
document.querySelectorAll("[data-content]").forEach(el => el.textContent = CONTENT[el.dataset.content]);
$("#band").innerHTML = SOLDIERS.map((o, n) => `<div class="soldier s${n}"><div class="bubble"></div>${soldierSVG(o)}</div>`).join("");
$("#carArt").innerHTML = carSVG(CONTENT.carSide);
$("#creditsRoll").innerHTML = CONTENT.credits.map(([t, x]) => `<div class="cr-${t}">${x}</div>`).join("");

async function playSequence() {                  // full automatic run after the envelope click
  try {
    await Scenes.envelope(); await Scenes.flowers(); await Scenes.parade();
    await Scenes.wrong(); await Scenes.car(); await Scenes.apology();
  } catch (e) { if (e !== "cancelled") console.error(e); }
}
function reset() {                               // back to the very start
  runId++; Sound.stopAll(); Scenes.stopNotes();
  const band = $("#band"); band.style.transition = "none";     // stop the band visibly sliding back
  $("#stage").querySelectorAll("[class]").forEach(el => el.classList.remove("open", "in", "gone", "marching", "halt", "salute", "dodge", "drop", "crumple", "rush", "brake", "on", "title-on", "mood-proud", "mood-awkward", "mood-shock", "mood-sorry", "final"));
  void band.offsetWidth; band.style.transition = "";
  document.querySelectorAll(".note").forEach(n => n.remove()); document.querySelectorAll(".bubble").forEach(b => b.textContent = "");
  $("#confetti").innerHTML = ""; $("#balloons").innerHTML = ""; caption("");
  $("#creditsRoll").getAnimations().forEach(a => a.cancel()); showScene("scene-envelope");
}
$("#openEnvelope").onclick = () => { if (!$(".envelope-wrap").classList.contains("open")) playSequence(); };
$("#showCredits").onclick = () => { runId++; Sound.stopAll(); Scenes.credits(); };
$("#restart").onclick = reset;
$("#mute").onclick = e => { e.target.textContent = Sound.toggle() ? "🔇" : "🔊"; };
