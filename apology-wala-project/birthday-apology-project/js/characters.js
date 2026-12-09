/* Replaceable SVG art. Keep the class hooks (.head .hat .arm .leg-a .leg-b .pupil .f-happy .f-awk .f-shock .f-sorry)
   and any new art will animate too. All art gets the hand-drawn wobble through class "hand". */
const INK = "#5a535e";
function instrumentSVG(kind) {
  if (kind === "drum") return `<g class="instr"><rect x="30" y="98" width="42" height="24" rx="4" fill="#e6a96b" stroke="${INK}" stroke-width="3"/><path d="M34 98l8 24M46 98l8 24M58 98l8 24" stroke="#fff4e6" stroke-width="2.5"/><ellipse cx="51" cy="98" rx="21" ry="6" fill="#fff4e6" stroke="${INK}" stroke-width="3"/></g>`;
  if (kind === "trumpet") return `<g class="instr"><path d="M38 100L82 96L96 84L96 112L82 104L38 108Z" fill="#f5d36b" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="52" cy="104" r="3" fill="${INK}"/></g>`;
  return `<g class="instr"><circle cx="54" cy="104" r="17" fill="none" stroke="${INK}" stroke-width="12"/><circle cx="54" cy="104" r="17" fill="none" stroke="#f5d36b" stroke-width="7"/><path d="M62 88L86 62L98 76L74 96Z" fill="#f5d36b" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>`;
}
function soldierSVG(o) {  // o = {coat, hat, ins, mus}
  const must = o.mus ? `<path d="M34 61q8-7 16-1q8-6 16 1q-5 8-16 3q-11 5-16-3z" fill="${INK}"/>` : "";
  return `<svg viewBox="0 0 100 150" class="soldier-svg hand">
  <g class="leg-a"><rect x="32" y="112" width="13" height="28" rx="6" fill="#7a5a66" stroke="${INK}" stroke-width="3"/><ellipse cx="36" cy="142" rx="12" ry="6.5" fill="${INK}"/></g>
  <g class="leg-b"><rect x="55" y="112" width="13" height="28" rx="6" fill="#7a5a66" stroke="${INK}" stroke-width="3"/><ellipse cx="64" cy="142" rx="12" ry="6.5" fill="${INK}"/></g>
  <rect x="27" y="78" width="46" height="42" rx="13" fill="${o.coat}" stroke="${INK}" stroke-width="3"/>
  <rect x="27" y="104" width="46" height="8" fill="${INK}"/><rect x="45" y="103" width="10" height="10" rx="2" fill="#f5d36b" stroke="${INK}" stroke-width="2"/>
  <circle cx="38" cy="90" r="6" fill="#f5d36b" stroke="${INK}" stroke-width="2.5"/><path d="M36 84l-3 -6M41 84l3 -6" stroke="#c9606f" stroke-width="3"/>
  <g class="head">
    <circle cx="21" cy="54" r="7" fill="#f8d9c4" stroke="${INK}" stroke-width="3"/><circle cx="79" cy="54" r="7" fill="#f8d9c4" stroke="${INK}" stroke-width="3"/>
    <circle cx="50" cy="52" r="29" fill="#f8d9c4" stroke="${INK}" stroke-width="3"/>
    <circle cx="30" cy="62" r="5.5" fill="#f4a0ab" opacity=".75"/><circle cx="70" cy="62" r="5.5" fill="#f4a0ab" opacity=".75"/>
    <g class="f-happy"><circle cx="40" cy="47" r="3.8" fill="${INK}"/><circle cx="60" cy="47" r="3.8" fill="${INK}"/><circle cx="41.5" cy="45.5" r="1.3" fill="#fff"/><circle cx="61.5" cy="45.5" r="1.3" fill="#fff"/><path d="M36 64Q50 80 64 64Z" fill="#7a2e3a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="50" cy="71" rx="6" ry="3.5" fill="#f48aa0"/></g>
    <g class="f-awk"><circle cx="39" cy="48" r="7" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="61" cy="48" r="7" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle class="pupil" cx="39" cy="49" r="2.8" fill="${INK}"/><circle class="pupil" cx="61" cy="49" r="2.8" fill="${INK}"/><path d="M31 36q8-6 15-1M56 34l15 3" stroke="${INK}" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M38 71q4-5 8 0t8 0t8 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/><path class="sweat" d="M78 30q6 10 0 14q-6-4 0-14" fill="#8ecbe8" stroke="${INK}" stroke-width="1.5"/></g>
    <g class="f-shock"><circle cx="39" cy="46" r="8.5" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="61" cy="46" r="8.5" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="39" cy="46" r="2" fill="${INK}"/><circle cx="61" cy="46" r="2" fill="${INK}"/><ellipse cx="50" cy="72" rx="7" ry="9" fill="#7a2e3a" stroke="${INK}" stroke-width="2.5"/><path d="M28 30q10-8 18-2M72 30q-10-8-18-2" stroke="${INK}" stroke-width="3" stroke-linecap="round" fill="none"/></g>
    <g class="f-sorry"><path d="M32 50q7 6 14 0M54 50q7 6 14 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M34 54q-3 14-1 20M66 54q3 14 1 20" stroke="#8ecbe8" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M40 73q10-9 20 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M30 38l14-5M70 38l-14-5" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>
    <circle cx="50" cy="58" r="5.5" fill="#f4a9a0" stroke="${INK}" stroke-width="2"/>${must}
    <g class="hat"><rect x="29" y="-8" width="42" height="30" rx="6" fill="${o.hat}" stroke="${INK}" stroke-width="3"/><rect x="24" y="20" width="52" height="8" rx="4" fill="${INK}"/><circle cx="50" cy="-12" r="6.5" fill="#f5d36b" stroke="${INK}" stroke-width="2.5"/><path d="M50 -16q16-14 22 2" stroke="#fff4e6" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M38 6h24" stroke="#f5d36b" stroke-width="3"/></g>
  </g>
  ${instrumentSVG(o.ins)}
  <g class="arm"><path d="M66 84Q82 96 64 108" stroke="${INK}" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M66 84Q82 96 64 108" stroke="${o.coat}" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="62" cy="108" r="6" fill="#f8d9c4" stroke="${INK}" stroke-width="2.5"/></g>
  </svg>`;
}
function carSVG(sideText) {
  return `<svg viewBox="0 0 240 125" class="car-svg hand">
  <g class="puff"><circle cx="6" cy="84" r="7" fill="#fff" opacity=".8"/><circle cx="-8" cy="80" r="5" fill="#fff" opacity=".6"/></g>
  <path d="M14 66Q14 50 32 50L58 50Q68 18 106 16L148 16Q182 18 194 50L214 54Q230 58 230 72L230 92L14 92Z" fill="#f0a3ac" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M70 50Q78 28 106 28L148 28Q168 30 178 50Z" fill="#cfe8f0" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <g class="driver"><circle cx="128" cy="42" r="13" fill="#f8d9c4" stroke="${INK}" stroke-width="3"/><path d="M114 38q14-18 28 0z" fill="#fff4e6" stroke="${INK}" stroke-width="3"/><path d="M128 24v8M124 28h8" stroke="#d94a5b" stroke-width="3"/><circle cx="123" cy="42" r="4" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="133" cy="42" r="4" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="124" cy="43" r="1.6" fill="${INK}"/><circle cx="134" cy="43" r="1.6" fill="${INK}"/><ellipse cx="128" cy="51" rx="4" ry="3" fill="#7a2e3a"/></g>
  <rect x="68" y="49" width="112" height="4" fill="#f0a3ac"/>
  <path d="M14 72H230" stroke="#fff4e6" stroke-width="7"/><text x="122" y="86" font-size="11" font-weight="700" text-anchor="middle" fill="#d27783" font-family="Trebuchet MS,sans-serif">${sideText}</text>
  <g class="siren"><rect x="104" y="4" width="26" height="13" rx="6" fill="#f5d36b" stroke="${INK}" stroke-width="3"/><path d="M98 2l-8-6M117 -2v-8M136 2l8-6" stroke="#e24b5d" stroke-width="3" stroke-linecap="round"/></g>
  <rect x="222" y="62" width="14" height="9" rx="4" fill="#fff4e6" stroke="${INK}" stroke-width="2.5"/><rect x="10" y="80" width="14" height="8" rx="3" fill="${INK}"/>
  <g class="wheel"><circle cx="60" cy="94" r="18" fill="${INK}"/><circle cx="60" cy="94" r="8" fill="#f3dccb"/><path d="M60 86v16M52 94h16" stroke="${INK}" stroke-width="2.5"/></g>
  <g class="wheel"><circle cx="184" cy="94" r="18" fill="${INK}"/><circle cx="184" cy="94" r="8" fill="#f3dccb"/><path d="M184 86v16M176 94h16" stroke="${INK}" stroke-width="2.5"/></g></svg>`;
}
// coat colour, hat colour, instrument, moustache
const SOLDIERS = [
  { coat: "#f0a3ac", hat: "#df8793", ins: "trumpet", mus: true },
  { coat: "#b7dcc1", hat: "#98c4a4", ins: "drum",    mus: true },
  { coat: "#f4cc9c", hat: "#e0ae78", ins: "tuba",    mus: false }
];
