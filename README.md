# A Very Serious Apology

## Run it
Open this folder in VS Code and open `index.html` in a browser (or Live Server). No internet or libraries needed.

## Where to edit
- Wording, soldier lines, credits, labels: `js/config.js` (`CONTENT`)
- Timings (ms): `js/config.js` (`TIMING`)
- Colours/fonts: `:root` at the top of `css/style.css`, then overridden by the sketch theme in `css/sketch-theme.css` (remove its `<link>` in `index.html` to go back to the old look; `--hatch` and `--smudge` there control the rough patches)
- Soldiers and car art: `js/characters.js`
- Rose wall: `assets/images/flower-left.svg` and `flower-right.svg` (replace with your own images, or edit and run `python3 tools/make_flower_wall.py`)
- Scene logic: `js/scenes.js` (one function per scene); order in `js/main.js`

## Adding your sounds
Drop files in `assets/sounds/` (and `assets/music/` for the two loops) with these exact names (.mp3):
- `rustle` `pop` `whoosh` `drumroll` `scratch` `cricket` `rev` `honk` `screech` `boing` `fanfare`
- loops (in assets/music): `marchMusic` `creditsMusic`
Missing files fall back to built-in beeps, so you can add them one at a time. Different filename or format (wav/ogg)? Edit `SOUND_FILES` in `js/config.js`.

## Sounds currently in place
cricket, whoosh, honk, fanfare, drumroll (best guess), marchMusic, creditsMusic. The rest (rustle pop scratch rev screech boing) still use the built-in beeps.
`assets/sounds/unsorted/compilation-55s.mp3` is a 55s file of many short clips, not assigned to any slot yet.
