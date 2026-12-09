/* ALL EDITABLE WORDING, TIMING AND SOUND FILES LIVE HERE. */
const CONTENT = {
  envelopeTitle: "PLEASE OPEN WITH CAUTION",
  envelopeHint: "CLICK THE ENVELOPE",
  doorLabel: "AN UNNECESSARILY GRAND ENTRANCE",
  paradeTitle: "THE OFFICIAL APOLOGY PARADE",
  paradeCaption: "LEFT... RIGHT... LEFT... RIGHT...",
  haltShout: "HALT!",
  wrongBanner: "HAPPY... TUESDAY?",              // the deliberately wrong announcement
  proudLine: "Nailed it.",
  awkwardLines: ["...is that right?", "Tuesday??", "WHO WROTE THIS?!"],   // soldier 1, 2, 3 in order
  carHearing: "Do you hear... a car?",
  carShout: "MOVE IT!!",
  carSide: "APOLOGY RESPONSE UNIT",
  carCaption: "MAKE WAY. THIS IS AN EMERGENCY.",
  apologyKicker: "AFTER A THOROUGH INTERNAL INVESTIGATION",
  apologyTitle: "I'M SORRY.",
  apologySubtitle: "PLEASE ACCEPT THIS EXTREMELY ELABORATE APOLOGY.",
  creditsButton: "PROCEED TO THE CREDITS →",
  replayButton: "REPLAY THE APOLOGY ↻",
  // Credits: [type, text]. Types: small | title | role | name | end
  credits: [
    ["small","A PRODUCTION OF QUESTIONABLE NECESSITY"],
    ["title","THE GREAT APOLOGY"],
    ["role","Starring"],["name","THE PERSON WHO MESSED UP"],
    ["role","Featuring"],["name","THREE VERY CONFUSED SOLDIERS"],
    ["role","Special Appearance By"],["name","THE EMERGENCY CAR"],
    ["role","Floral Department"],["name","AN UNREASONABLE NUMBER OF ROSES"],
    ["role","Music & Dramatic Pauses"],["name","THE APOLOGY ORCHESTRA"],
    ["role","Executive Producer"],["name","PURE PANIC"],
    ["small","NO FLOWERS WERE HARMED IN THE MAKING OF THIS APOLOGY"],
    ["end","THE END."]
  ]
};

// All durations in milliseconds. (Whole show is now roughly 55s before the credits button.)
const TIMING = {
  envelopeOpen: 3200,
  wallFadeIn: 1100, wallHold: 1500, doorsOpen: 2800,
  titlePause: 1500, marchIn: 6500, haltPause: 1500, salute: 1800,
  drumroll: 2200, bannerLand: 1100, proud: 1800,
  silence: 1800, awkwardLine: 2000, afterLines: 1500,
  hearing: 1800, carArrive: 1100, carBrake: 800, shockPause: 1400, carHold: 3200,
  preReveal: 2000, cardReveal: 2200,
  creditsScroll: 50000
};

/* SOUNDS. Put your own files in assets/sounds/ (or assets/music/) using these names (mp3 or edit the extension here).
   If a file is missing, a built-in synthesized sound plays instead, so you can add them one at a time.
   One-shots: rustle pop whoosh drumroll scratch cricket rev honk screech boing fanfare
   Loops:     marchMusic creditsMusic */
const SOUND_FILES = {
  rustle: "assets/sounds/rustle.mp3", pop: "assets/sounds/pop.mp3", whoosh: "assets/sounds/whoosh.mp3",
  marchMusic: "assets/music/marchMusic.mp3", drumroll: "assets/sounds/drumroll.mp3", scratch: "assets/sounds/scratch.mp3",
  cricket: "assets/sounds/cricket.mp3", rev: "assets/sounds/rev.mp3", honk: "assets/sounds/honk.mp3",
  screech: "assets/sounds/screech.mp3", boing: "assets/sounds/boing.mp3", fanfare: "assets/sounds/fanfare.mp3",
  creditsMusic: "assets/music/creditsMusic.mp3"
};
const SOUND_VOLUME = { marchMusic: .7, creditsMusic: .6 };   // per-sound volume 0..1 (default 1)
