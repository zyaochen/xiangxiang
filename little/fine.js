// Finer hand-drawn layers: fur, wood, quilts, the night room. Canvas stays 800 x 560.
// Everything here paints with currentColor-free named gradients that live once in a
// shared <defs> block (see SHARED_DEFS at the bottom); pages only reference them.

// -- Seeded random ------------------------------------------------------------
// Each character/scene owns a fixed seed so editing one never wiggles another.
function seeded(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
const num = (v) => +v.toFixed(1);

// -- Shared gradients ----------------------------------------------------------
// One <defs> block, one id per gradient. Registry of everything pages may use:
//   fur      kitten coat          radial, warm amber highlight -> caramel
//   cream    muzzle / paws        radial, ivory -> biscuit
//   blush    cheeks               radial, coral fading out
//   glow     lamp / moon halo     radial, honey fading out
//   iris     open eyes            radial, umber -> dark
//   wall     night wallpaper      linear, violet top -> mauve bottom
//   floor    night floorboards    linear, cocoa -> plum
//   wood     bed frame, dresser   linear, honey -> walnut
//   sky      window night sky     linear, deep navy -> slate
//   quilt    cat blanket          linear, pink -> rosewood stripe
//   sheet    sheets inside bed    linear, ivory -> linen
//   curtain  window curtains      linear, peach -> dusty rose
function buildSharedDefs() {
  const defs = [];
  const radial = (id, stops, cx = 0.4, cy = 0.3, r = 0.8) =>
    defs.push(`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a ?? 1}"/>`).join("")}</radialGradient>`);
  const linear = (id, a, b) =>
    defs.push(`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`);
  radial("xg-fur", [[0, "#FFD39A"], [0.55, "#F2AE63"], [1, "#D98B42"]]);
  radial("xg-cream", [[0, "#FFFBF2"], [1, "#F6DDBB"]]);
  radial("xg-blush", [[0, "#F0857C", 0.6], [1, "#F0857C", 0]], 0.5, 0.5, 0.5);
  radial("xg-glow", [[0, "#FFE7A8", 0.75], [1, "#FFE7A8", 0]], 0.5, 0.5, 0.5);
  radial("xg-iris", [[0, "#7A5230"], [1, "#2E1C12"]], 0.5, 0.8);
  linear("xg-wall", "#4C5282", "#6D6C97");
  linear("xg-floor", "#8A6F70", "#6B555F");
  linear("xg-wood", "#D8A878", "#A87449");
  linear("xg-sky", "#222E5C", "#4A5C96");
  linear("xg-quilt", "#F4AEA2", "#D97F78");
  linear("xg-sheet", "#FFFDF6", "#E9DCCB");
  linear("xg-curtain", "#E8B7A6", "#C08985");
  return defs.join("");
}
// Rendered once, off-screen, by index.html and print/sheet.html. NOT
// display:none — Chromium skips gradient defs inside display:none SVG and the
// scene below would paint black / missing fill. Zero-size + absolute keeps it
// out of layout while staying renderable for url(#xg-…) lookups.
const SHARED_DEFS = `<svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden"><defs>${buildSharedDefs()}</defs></svg>`;

// -- Fur ----------------------------------------------------------------------
// furry(shadow) paints one tufted body part as: outline sketch -> gradient
// ellipse -> a few hundred short hairs that hug the form. Look up toward the
// light (top-left, when rot<>0 the light swivels with the limb).
//   cx, cy     centre of the part
//   rx, ry     radii of the part ellipse
//   grad       gradient id (without "#")
//   dark       outline / shadow hair colour
//   light      highlight hair colour
//   R          a seeded() random function, unique to this character
//   hairs      how many hairs (231 head / 119 body / 25 arm after the -30% pass)
//   rot        optional rotate() around the part centre, for arm tilt
function furry(cx, cy, rx, ry, grad, dark, light, R, hairs, rot = 0) {
  let edge = "", darkStrokes = "", lightStrokes = "";
  const steps = Math.round((rx + ry) * 0.63);
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * 6.283 + R() * 0.04;
    const c = Math.cos(t), s = Math.sin(t), k = 3 + R() * 4;
    edge += `M${num(cx + c * (rx - 3))},${num(cy + s * (ry - 3))}q${num(c * k)},${num(s * k)} ${num(c * k + 1.5 * s)},${num(s * k + 2.5)}`;
  }
  for (let i = 0; i < hairs; i++) {
    const t = R() * 6.283, q = Math.sqrt(R()) * 0.93;
    const x = cx + Math.cos(t) * rx * q, y = cy + Math.sin(t) * ry * q;
    const dx = ((x - cx) / rx) * 5;
    const h = `M${num(x)},${num(y)}q${num(dx * 0.4)},4 ${num(dx)},${num(7 + R() * 4)}`;
    // Bottom half (and a third elsewhere) reads as shadow; the rest catches the light.
    (y > cy + ry * 0.15 || R() < 0.35) ? (darkStrokes += h) : (lightStrokes += h);
  }
  return `<g${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ""}><path d="${edge}" stroke="${dark}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${grad})"/><g fill="none" stroke-linecap="round" stroke-width="1.5"><path d="${darkStrokes}" stroke="${dark}" opacity=".38"/><path d="${lightStrokes}" stroke="${light}" opacity=".6"/></g></g>`;
}

// -- Wood ----------------------------------------------------------------------
// wood(shadow) draws a plank panel with long grain lines and a top highlight.
//   x, y, w, h, r  panel bounds and corner radius
//   R              seeded random for grain wobble
function wood(x, y, w, h, r, R) {
  let grain = "";
  for (let i = 0; i < 13; i++) {
    const yy = y + 14 + (i * (h - 24)) / 12;
    grain += `M${x + 14},${num(yy)}q${num(w * 0.25)},${num(R() * 8 - 4)} ${num(w * 0.5)},0t${num(w * 0.5 - 28)},${num(R() * 6 - 3)}`;
  }
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#xg-wood)" stroke="#8B5D39" stroke-width="3"/><path d="${grain}" stroke="#8B5D39" stroke-width="1.6" fill="none" opacity=".4"/><path d="M${x + r},${y + 6} H${x + w - r}" stroke="#F3CFA4" stroke-width="4" stroke-linecap="round" opacity=".8"/>`;
}

// -- Bedroom -------------------------------------------------------------------
// The night bedroom goodnight/pages 2,3,4 sit in. One wallpaper motif, one
// red rug, one window with a moon, one dresser, one lamp. Owns its seed so
// the wallpaper never reshuffles when characters change.
function nightRoomFine() {
  const R = seeded(20261223);
  let paper = "";
  for (let y = 30; y < 430; y += 58) {
    for (let x = ((y / 58) % 2 | 0) * 34 + 20; x < 800; x += 68) {
      paper += `M${x},${y}q4,-9 8,0q-4,9 -8,0M${x + 4},${y + 7}v8`;
    }
  }
  let boards = "";
  for (let y = 446; y < 560; y += 28) boards += `M0,${y}H800`;
  for (let i = 0; i < 12; i++) boards += `M${num(R() * 800)},${446 + (i % 4) * 28}v28`;
  let stars = "";
  for (let i = 0; i < 22; i++) stars += `<circle cx="${num(92 + R() * 136)}" cy="${num(72 + R() * 130)}" r="${num(0.8 + R() * 1.7)}"/>`;
  let rug = "";
  for (let i = 0; i < 120; i++) {
    const t = (i / 120) * 6.283;
    rug += `M${num(400 + Math.cos(t) * 330)},${num(500 + Math.sin(t) * 38)}l${num(Math.cos(t) * 9)},${num(Math.sin(t) * 7 + 2)}`;
  }
  return `<rect width="800" height="560" fill="url(#xg-wall)"/><path d="${paper}" fill="none" stroke="#A9A6CF" stroke-width="2" opacity=".14"/>
    <rect y="428" width="800" height="132" fill="url(#xg-floor)"/><path d="${boards}" stroke="#4E3D48" stroke-width="2" opacity=".4"/><rect y="420" width="800" height="13" fill="#B9A3AC"/><path d="M0,421H800" stroke="#E2D0D2" stroke-width="2" opacity=".6"/>
    <circle cx="690" cy="235" r="190" fill="url(#xg-glow)"/>
    <rect x="72" y="52" width="176" height="176" rx="12" fill="url(#xg-sky)"/><g fill="#FFF3C4">${stars}</g><circle cx="190" cy="105" r="42" fill="url(#xg-glow)"/><path d="M196,82 a24,24 0 1 0 14,34 a20,20 0 0 1 -14,-34Z" fill="#FFE9A6"/><path d="M72,206 q30,-22 60,-8 t60,-6 t56,4 v32 H72Z" fill="#2C4650"/>
    <path d="M160,52V228M72,140H248" stroke="#D8B48C" stroke-width="7"/><rect x="72" y="52" width="176" height="176" rx="12" fill="none" stroke="#D8B48C" stroke-width="11"/><path d="M60,236H260" stroke="#B98C62" stroke-width="12" stroke-linecap="round"/>
    <g fill="url(#xg-curtain)" stroke="#A86F70" stroke-width="2"><path d="M50,40 H112 Q108,130 66,170 Q78,205 70,246 H44Z"/><path d="M270,40 H208 Q212,130 254,170 Q242,205 250,246 H276Z"/></g><path d="M66,44 Q70,110 58,160 M86,44 Q86,110 68,150 M254,44 Q250,110 262,160 M234,44 Q234,110 252,150" stroke="#A86F70" stroke-width="2" fill="none" opacity=".6"/><path d="M36,38H284" stroke="#8B5D39" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="400" cy="502" rx="330" ry="38" fill="#B9787A"/><path d="${rug}" stroke="#D9A29B" stroke-width="3" stroke-linecap="round"/><ellipse cx="400" cy="500" rx="300" ry="30" fill="none" stroke="#E6BDB0" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>
    ${wood(630, 330, 120, 112, 10, R)}<rect x="646" y="356" width="88" height="34" rx="6" fill="none" stroke="#8B5D39" stroke-width="2.5"/><circle cx="690" cy="373" r="5" fill="#F3CFA4"/>
    <path d="M678,326 q-8,-30 12,-46 q20,16 12,46Z" fill="#8FB9A8" stroke="#5E8979" stroke-width="2"/><path d="M652,280 L668,214 H712 L728,280Z" fill="#FFE7AE" stroke="#D9B06A" stroke-width="2.5" stroke-linejoin="round"/><path d="M672,220 l-10,54 M690,218 v56 M708,220 l10,54" stroke="#E8C27C" stroke-width="2"/>`;
}

// The wooden bed the three sleepy animals lie in; shared across goodnight 2-4
// so the headboard and pillow stay in the same place page to page. Own seed.
function bed() {
  const R = seeded(20261224);
  return `<ellipse cx="400" cy="484" rx="196" ry="16" fill="#3E2A38" opacity=".35"/>${wood(222, 186, 356, 296, 42, R)}<rect x="250" y="226" width="300" height="236" rx="38" fill="url(#xg-sheet)"/><path d="M290,262 q110,-34 220,0 q18,50 0,84 q-110,26 -220,0 q-18,-40 0,-84Z" fill="#FFFDF8" stroke="#DCC8B0" stroke-width="2.5"/><path d="M300,276 q10,14 4,28 M500,276 q-12,12 -6,30 M312,334 q20,2 30,-6 M490,334 q-18,2 -28,-6" stroke="#DCC8B0" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
}

// The patchwork quilt over a sleeping animal. `pawFill`/`pawStroke` follow the
// sleeper's coat so the two little paws resting on the fold belong to whoever
// is in the bed (cat amber here; bear / frog supply their own in later batches).
function quilt(pawFill = "url(#xg-cream)", pawStroke = "#D9A874") {
  let seams = "", motifs = "";
  const x0 = 222, y0 = 372, w = 356;
  for (let i = 1; i < 6; i++) seams += `M${num(x0 + (i * w) / 6)},${y0 + 26}q${i % 2 ? 4 : -4},50 0,86`;
  seams += `M${x0 + 6},${y0 + 68}q178,10 344,0`;
  for (let r = 0; r < 2; r++) {
    for (let i = 0; i < 6; i++) {
      const x = x0 + (i + 0.5) * (w / 6), y = y0 + 48 + r * 42;
      motifs += (i + r) % 2
        ? `<path transform="translate(${num(x)},${y}) scale(.62)" d="M0,16 C-34,-6 -18,-30 0,-14 C18,-30 34,-6 0,16Z" fill="#FFF3E2"/>`
        : `<g transform="translate(${num(x)},${y - 3})" fill="#FBD9A0">${[0, 72, 144, 216, 288].map((a) => `<circle cy="-6.5" r="4.6" transform="rotate(${a})"/>`).join("")}<circle r="3.6" fill="#D97F78"/></g>`;
    }
  }
  return `<g class="blanket"><path d="M${x0},${y0 + 14} q178,-22 ${w},0 v88 q0,24 -26,26 q-152,12 -304,0 q-26,-2 -26,-26Z" fill="url(#xg-quilt)" stroke="#B9625E" stroke-width="2.5"/><path d="${seams}" stroke="#B9625E" stroke-width="2.2" fill="none" stroke-dasharray="6 5" stroke-linecap="round" opacity=".7"/>${motifs}<path d="M${x0 - 3},${y0 + 14} q181,-28 ${w + 6},0 v18 q-181,-24 -${w + 6},0Z" fill="url(#xg-sheet)" stroke="#D8C3AC" stroke-width="2"/>${[-1, 1].map((m) => `<g transform="translate(${400 + m * 46},386)"><ellipse rx="19" ry="13" fill="${pawFill}" stroke="${pawStroke}" stroke-width="2"/><path d="M-6,2v7M4,2v7" stroke="${pawStroke}" stroke-width="2" stroke-linecap="round"/></g>`).join("")}</g>`;
}

// -- Cat ----------------------------------------------------------------------
// The kitten. Proportions and lockdown numbers come from fine.js: head 231
// hairs / body 119 / arm 25, edge step 0.63. D = outline, L = highlight.
function catFine() {
  const R = seeded(20261225);
  const D = "#B96F2D", L = "#FFE3BC";
  const ear = (m) => `<g transform="scale(${m},1)"><path d="M-60,-28 Q-62,-66 -50,-84 Q-30,-72 -14,-54Z" fill="url(#xg-fur)" stroke="${D}" stroke-width="2" stroke-linejoin="round"/><path d="M-50,-40 Q-52,-62 -46,-70 Q-34,-62 -25,-52Z" fill="#F3AFA2"/><path d="M-44,-38 q-3,-12 -1,-20 M-38,-42 q-2,-10 1,-14 M-32,-46 q0,-6 3,-8" stroke="#FFF3E0" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
  const eyeOpen = (x) => `<ellipse cx="${x}" cy="-3" rx="11" ry="12.5" fill="url(#xg-iris)"/><circle cx="${x + 4}" cy="-8" r="4" fill="#fff"/><circle cx="${x - 4}" cy="2" r="1.8" fill="#fff" opacity=".8"/><path d="M${x - 13},-8 Q${x},-20 ${x + 13},-7" stroke="#5A371F" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const eyeShut = (x) => `<path d="M${x - 13},-3 q13,11 26,0 M${x - 9},2 l-3,4 M${x},4.5 v5 M${x + 9},2 l3,4" stroke="#5A371F" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const stripes = `<g fill="none" stroke="#C4752F" stroke-linecap="round" opacity=".8"><path d="M0,-56 q2,12 0,20 M-15,-53 q3,9 2,15 M15,-53 q-3,9 -2,15" stroke-width="5.5"/><path d="M-63,-6 q10,1 15,5 M-64,8 q9,-1 14,2 M63,-6 q-10,1 -15,5 M64,8 q-9,-1 -14,2" stroke-width="4"/></g>`;
  return `<path d="M44,136 Q104,132 92,86 Q88,70 78,78 Q84,112 40,118Z" fill="url(#xg-fur)" stroke="${D}" stroke-width="2"/>
  ${furry(0, 100, 52, 56, "xg-fur", D, L, R, 119)}<ellipse cy="110" rx="31" ry="38" fill="url(#xg-cream)"/><path d="M-14,84 q3,7 7,8 M2,80 q2,8 7,9 M-8,100 q3,7 7,8 M12,98 q2,7 5,8 M-18,112 q3,6 6,7" stroke="#E3BE90" stroke-width="2" fill="none" stroke-linecap="round"/>
  ${furry(-48, 92, 14, 29, "xg-fur", D, L, R, 25, 20)}${furry(48, 92, 14, 29, "xg-fur", D, L, R, 25, -20)}
  ${[-33, 33].map((x) => `<ellipse cx="${x}" cy="150" rx="25" ry="16" fill="url(#xg-cream)" stroke="#D9A874" stroke-width="2"/><g fill="#EFA79A"><ellipse cx="${x}" cy="153" rx="8" ry="6"/><circle cx="${x - 11}" cy="145" r="3.4"/><circle cx="${x}" cy="142" r="3.4"/><circle cx="${x + 11}" cy="145" r="3.4"/></g>`).join("")}
  <ellipse cy="55" rx="40" ry="9" fill="#9C5A25" opacity=".25"/>${ear(1)}${ear(-1)}${furry(0, 0, 67, 58, "xg-fur", D, L, R, 231)}
  <ellipse cx="-13" cy="22" rx="20" ry="16" fill="url(#xg-cream)"/><ellipse cx="13" cy="22" rx="20" ry="16" fill="url(#xg-cream)"/>${stripes}
  <g class="eyes-open">${eyeOpen(-26)}${eyeOpen(26)}</g><g class="eyes-shut">${eyeShut(-26)}${eyeShut(26)}</g>
  <circle cx="-43" cy="17" r="17" fill="url(#xg-blush)"/><circle cx="43" cy="17" r="17" fill="url(#xg-blush)"/>
  <path d="M-8,9 Q0,5 8,9 Q5,18 0,18 Q-5,18 -8,9Z" fill="#E3736D"/><path d="M-4,10 q4,-2 7,0" stroke="#fff" stroke-width="2" opacity=".7" fill="none" stroke-linecap="round"/>
  <path d="M0,18 v5 M-13,24 q6,8 13,0 q7,8 13,0" stroke="#7A4526" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g stroke="#FFF8EC" stroke-width="2" fill="none" stroke-linecap="round" opacity=".9"><path d="M-27,20 q-28,-7 -50,-3 M-27,26 q-26,2 -46,10 M27,20 q28,-7 50,-3 M27,26 q26,2 46,10"/></g>`;
}
