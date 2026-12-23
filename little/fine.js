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
//   bunnyfur milk-white coat      radial, ivory -> warm grey shadow
//   skin     xiangxiang / mum     radial, peach highlight -> soft tan
//   girlhair xiangxiang's hair    radial, chestnut -> dark umber
//   pyjama   pink star pyjamas    linear, salmon -> coral
//   mumhair  mum's long hair      radial, warm brown -> dark coffee
//   mumtop   mum's green blouse   linear, mint -> sage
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
  radial("xg-bunnyfur", [[0, "#FFFDF9"], [0.6, "#F7EBDC"], [1, "#E8D2BC"]]);
  radial("xg-skin", [[0, "#FFEDDC"], [0.6, "#FBDBC0"], [1, "#F0BFA0"]]);
  radial("xg-girlhair", [[0, "#6B4A3A"], [1, "#3A261D"]], 0.45, 0.35, 0.9);
  linear("xg-pyjama", "#FBC4BB", "#F0918A");
  radial("xg-mumhair", [[0, "#7A5644"], [1, "#4A3026"]], 0.45, 0.3, 0.95);
  linear("xg-mumtop", "#B9D8CB", "#8FB4A5");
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

// The wooden bed; shared across goodnight 2/3/4 (width 356) and 7 (width 500)
// so the headboard and pillow stay in the same place page to page. Own seed.
//   x, y   top-left of the headboard
//   w      bed width (356 for one animal, 500 for the girl + bunny page)
function bed(x = 222, y = 186, w = 356) {
  const R = seeded(20261224);
  const h = 296;
  return `<ellipse cx="${x + w / 2}" cy="${y + 298}" rx="${w * 0.55}" ry="16" fill="#3E2A38" opacity=".35"/>${wood(x, y, w, h, 42, R)}<rect x="${x + 28}" y="${y + 40}" width="${w - 56}" height="236" rx="38" fill="url(#xg-sheet)"/><path d="M${x + 68},${y + 76} q${(w - 136) / 2},-34 ${w - 136},0 q18,50 0,84 q-${(w - 136) / 2},26 -${w - 136},0 q-18,-40 0,-84Z" fill="#FFFDF8" stroke="#DCC8B0" stroke-width="2.5"/><path d="M${x + 78},${y + 90} q10,14 4,28 M${x + w - 78},${y + 90} q-12,12 -6,30 M${x + 90},${y + 148} q20,2 30,-6 M${x + w - 90},${y + 148} q-18,2 -28,-6" stroke="#DCC8B0" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
}

// The patchwork quilt over whoever is sleeping. Geometry follows the bed:
//   x0, y0  top-left of the quilt panel (bed x, bed y + 186)
//   w       quilt width (matches the bed width)
//   pawsAt  x positions of the paws on the fold (one sleeper: [cx-w/4, cx+w/4]
//           spread around the sleeper; two sleepers: pass both face x's)
//   pawFill / pawStroke follow the sleeper's coat.
function quilt(x0 = 222, y0 = 372, w = 356, pawsAt = [354, 446], pawFill = "url(#xg-cream)", pawStroke = "#D9A874") {
  let seams = "", motifs = "";
  const cols = Math.max(4, Math.round(w / 60));
  for (let i = 1; i < cols; i++) seams += `M${num(x0 + (i * w) / cols)},${y0 + 26}q${i % 2 ? 4 : -4},50 0,86`;
  seams += `M${x0 + 6},${y0 + 68}q${w / 2},10 ${w - 12},0`;
  for (let r = 0; r < 2; r++) {
    for (let i = 0; i < cols; i++) {
      const x = x0 + (i + 0.5) * (w / cols), y = y0 + 48 + r * 42;
      motifs += (i + r) % 2
        ? `<path transform="translate(${num(x)},${y}) scale(.62)" d="M0,16 C-34,-6 -18,-30 0,-14 C18,-30 34,-6 0,16Z" fill="#FFF3E2"/>`
        : `<g transform="translate(${num(x)},${y - 3})" fill="#FBD9A0">${[0, 72, 144, 216, 288].map((a) => `<circle cy="-6.5" r="4.6" transform="rotate(${a})"/>`).join("")}<circle r="3.6" fill="#D97F78"/></g>`;
    }
  }
  return `<g class="blanket"><path d="M${x0},${y0 + 14} q${w / 2},-22 ${w},0 v88 q0,24 -26,26 q-${w / 2 - 26},12 -${w - 52},0 q-26,-2 -26,-26Z" fill="url(#xg-quilt)" stroke="#B9625E" stroke-width="2.5"/><path d="${seams}" stroke="#B9625E" stroke-width="2.2" fill="none" stroke-dasharray="6 5" stroke-linecap="round" opacity=".7"/>${motifs}<path d="M${x0 - 3},${y0 + 14} q${w / 2 + 3},-28 ${w + 6},0 v18 q-${w / 2 + 3},-24 -${w + 6},0Z" fill="url(#xg-sheet)" stroke="#D8C3AC" stroke-width="2"/>${pawsAt.map((px) => `<g transform="translate(${px},386)"><ellipse rx="19" ry="13" fill="${pawFill}" stroke="${pawStroke}" stroke-width="2"/><path d="M-6,2v7M4,2v7" stroke="${pawStroke}" stroke-width="2" stroke-linecap="round"/></g>`).join("")}</g>`;
}

// -- Bunny ---------------------------------------------------------------------
// Milk-white short fur; separated from pale backgrounds by warm-grey shading
// and outline, per the style notes. (0,0) is the middle of the face, same as
// catFine. Ears rise ~130 above the face.
function bunnyFine() {
  const R = seeded(20261226);
  const D = "#C9A98D", L = "#FFFFFF";
  const ear = (m) => `<g transform="scale(${m},1)"><path d="M-34,-48 Q-46,-118 -26,-148 Q-6,-120 -12,-50Z" fill="url(#xg-bunnyfur)" stroke="${D}" stroke-width="2" stroke-linejoin="round"/><path d="M-28,-58 Q-36,-112 -25,-136 Q-12,-112 -17,-56Z" fill="#F3B8B0"/></g>`;
  const eyeOpen = (x) => `<ellipse cx="${x}" cy="-3" rx="10" ry="11.5" fill="url(#xg-iris)"/><circle cx="${x + 3.5}" cy="-7.5" r="3.6" fill="#fff"/><circle cx="${x - 3.5}" cy="1.5" r="1.6" fill="#fff" opacity=".8"/><path d="M${x - 12},-7 Q${x},-18 ${x + 12},-6" stroke="#8A6A50" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  const eyeShut = (x) => `<path d="M${x - 12},-2 q12,10 24,0" stroke="#8A6A50" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  return `${furry(0, 100, 50, 55, "xg-bunnyfur", D, L, R, 119)}<ellipse cy="108" rx="30" ry="36" fill="url(#xg-cream)"/>
  ${furry(-46, 92, 13, 28, "xg-bunnyfur", D, L, R, 25, 20)}${furry(46, 92, 13, 28, "xg-bunnyfur", D, L, R, 25, -20)}
  ${[-32, 32].map((x) => `<ellipse cx="${x}" cy="150" rx="24" ry="15" fill="url(#xg-cream)" stroke="${D}" stroke-width="1.6"/>`).join("")}
  ${ear(-1)}${ear(1)}${furry(0, 0, 62, 55, "xg-bunnyfur", D, L, R, 231)}
  <ellipse cx="-12" cy="20" rx="17" ry="13" fill="url(#xg-cream)"/><ellipse cx="12" cy="20" rx="17" ry="13" fill="url(#xg-cream)"/>
  <g class="eyes-open">${eyeOpen(-24)}${eyeOpen(24)}</g><g class="eyes-shut">${eyeShut(-24)}${eyeShut(24)}</g>
  <circle cx="-40" cy="14" r="15" fill="url(#xg-blush)"/><circle cx="40" cy="14" r="15" fill="url(#xg-blush)"/>
  <path d="M-6,8 Q0,4 6,8 Q4,15 0,15 Q-4,15 -6,8Z" fill="#EC8F88"/><path d="M0,15 v4 M-11,22 q5,7 11,0 q6,7 11,0" stroke="#9A6B4B" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
}

// -- Xiangxiang ------------------------------------------------------------------
// Two-and-a-half years old: two little hair buns, pink star pyjamas, round
// face. Skin is smooth soft gradient + blush only — no fur strokes on faces
// (style notes). Hair is painted as lock strands + highlights. (0,0) = face
// centre. Body below is the seated pyjama body used on goodnight p7.
function girlFine() {
  const R = seeded(20261227);
  const eyeOpen = (x) => `<ellipse cx="${x}" cy="-2" rx="7.5" ry="8.5" fill="url(#xg-iris)"/><circle cx="${x + 2.8}" cy="-5.5" r="2.8" fill="#fff"/><circle cx="${x - 2.6}" cy="1.5" r="1.2" fill="#fff" opacity=".8"/><path d="M${x - 9},-5 Q${x},-13 ${x + 9},-4.5" stroke="#4A3227" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const eyeShut = (x) => `<path d="M${x - 9},-1 q9,8 18,0" stroke="#4A3227" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  // Hair fringes down from the crown; buns are small and hug the cap.
  const locks = (n, x0, x1, y0, y1, wig) => {
    let s = "";
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 0.5 : i / (n - 1);
      const sx = x0 + (x1 - x0) * t + (R() - 0.5) * wig;
      s += `M${num(sx)},${num(y0 + (R() - 0.5) * wig)} q${num((R() - 0.5) * 7)},${num((y1 - y0) * 0.45)} ${num((R() - 0.3) * 12)},${num(y1 - y0)}`;
    }
    return s;
  };
  const bun = (sx) => `<g transform="translate(${sx * 47},-56)"><circle r="17" fill="url(#xg-girlhair)"/><ellipse cx="${sx * -3}" cy="-5" rx="6" ry="3.5" fill="#8A6150" opacity=".75" transform="rotate(${sx * 30})"/><path d="${locks(6, -9, 9, -8, 5, 3)}" stroke="#2E1C14" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".55"/><circle r="17" fill="none" stroke="#2E1C14" stroke-width="1.8" opacity=".55"/></g>`;
  return `${bun(-1)}${bun(1)}
  <path d="M-50,4 Q-53,-46 0,-52 Q53,-46 50,4 Q34,-8 0,-9 Q-34,-8 -50,4Z" fill="url(#xg-girlhair)"/>
  <path d="${locks(22, -38, 38, -26, -2, 6)}" stroke="#2E1C14" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".5"/>
  <path d="${locks(7, -28, -8, -28, -10, 5)}" stroke="#9A7460" stroke-width="2" fill="none" stroke-linecap="round" opacity=".85"/>
  <ellipse cy="6" rx="50" ry="46" fill="url(#xg-skin)" stroke="#D89A78" stroke-width="1.8"/>
  <g class="eyes-open">${eyeOpen(-17)}${eyeOpen(17)}</g><g class="eyes-shut">${eyeShut(-17)}${eyeShut(17)}</g>
  <path d="M-25,-13 q6,-2 11,0 M14,-13 q6,-2 11,0" stroke="#4A3227" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <circle cx="-32" cy="14" r="11" fill="url(#xg-blush)"/><circle cx="32" cy="14" r="11" fill="url(#xg-blush)"/>
  <path d="M-4,12 q4,5 8,0" stroke="#D89A78" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <path d="M-9,22 q9,9 18,0" stroke="#B4544C" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g transform="translate(0,120) scale(0.78)"><path d="M-52,-32 Q-56,8 -50,44 L50,44 Q56,8 52,-32 Q26,-14 0,-14 Q-26,-14 -52,-32Z" fill="url(#xg-pyjama)" stroke="#D97F78" stroke-width="2"/><g fill="#FFF4D2"><circle cx="-24" cy="-8" r="4.6"/><circle cx="14" cy="4" r="4.6"/><circle cx="-12" cy="22" r="4.6"/><circle cx="28" cy="28" r="4.6"/></g><ellipse cx="-50" cy="22" rx="10" ry="18" fill="url(#xg-pyjama)" stroke="#D97F78" stroke-width="1.8" transform="rotate(18 -50 22)"/><ellipse cx="50" cy="22" rx="10" ry="18" fill="url(#xg-pyjama)" stroke="#D97F78" stroke-width="1.8" transform="rotate(-18 50 22)"/><circle cx="-56" cy="42" r="8" fill="url(#xg-skin)" stroke="#D89A78" stroke-width="1.6"/><circle cx="56" cy="42" r="8" fill="url(#xg-skin)" stroke="#D89A78" stroke-width="1.6"/><path d="M-46,44 Q-50,64 -36,68 L36,68 Q50,64 46,44Z" fill="url(#xg-pyjama)" stroke="#D97F78" stroke-width="2"/><ellipse cx="-22" cy="71" rx="11" ry="6.5" fill="url(#xg-skin)" stroke="#D89A78" stroke-width="1.6"/><ellipse cx="22" cy="71" rx="11" ry="6.5" fill="url(#xg-skin)" stroke="#D89A78" stroke-width="1.6"/></g>`;
}

// -- Mum -------------------------------------------------------------------------
// Long brown hair, mint-green blouse. Same smooth-skin treatment as the girl;
// hair falls in long strands past the shoulders. (0,0) = face centre; the
// blouse and shoulders extend to about y+150.
function mumFine() {
  const R = seeded(20261228);
  const eyeOpen = (x) => `<ellipse cx="${x}" cy="-2" rx="7.5" ry="9" fill="url(#xg-iris)"/><circle cx="${x + 3}" cy="-5.5" r="2.8" fill="#fff"/><circle cx="${x - 2.8}" cy="1.5" r="1.2" fill="#fff" opacity=".8"/><path d="M${x - 9.5},-5 Q${x},-13 ${x + 9.5},-4.5" stroke="#3E2A20" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const eyeShut = (x) => `<path d="M${x - 9.5},-1 q9.5,8 19,0" stroke="#3E2A20" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  // Long strands fall on both sides but stay close to the head, no fly-aways.
  let strands = "", hilight = "";
  for (let i = 0; i < 22; i++) {
    const side = i % 2 ? 1 : -1;
    const t = R(), x0 = side * (26 + t * 18), y0 = -36 + R() * 8;
    strands += `M${num(x0)},${num(y0)} q${num(side * (4 + R() * 8))},${num(40 + R() * 16)} ${num(side * (1 + R() * 6))},${num(88 + R() * 22)}`;
  }
  for (let i = 0; i < 10; i++) {
    const t = 3.7 + (i / 9) * 1.1, r = 28 + R() * 14;
    hilight += `M${num(Math.cos(t) * r)},${num(-30 - R() * 8)} q6,${num(14 + R() * 6)} 8,${num(28 + R() * 12)}`;
  }
  return `<path d="M-52,-4 Q-56,-58 0,-64 Q56,-58 52,-4 Q60,50 50,84 L38,80 Q46,34 42,2 Q26,-8 0,-8 Q-26,-8 -42,2 Q-46,34 -38,80 L-50,84 Q-60,50 -52,-4Z" fill="url(#xg-mumhair)"/>
  <path d="${strands}" stroke="#33221A" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".42"/>
  <path d="${hilight}" stroke="#9A7460" stroke-width="2" fill="none" stroke-linecap="round" opacity=".72"/>
  <ellipse cy="4" rx="50" ry="48" fill="url(#xg-skin)" stroke="#D89A78" stroke-width="1.8"/>
  <path d="M-50,-2 Q-50,-52 3,-54 Q50,-50 50,-2 Q44,-22 14,-33 Q-16,-11 -50,-2Z" fill="url(#xg-mumhair)"/>
  <g class="eyes-open">${eyeOpen(-16)}${eyeOpen(16)}</g><g class="eyes-shut">${eyeShut(-16)}${eyeShut(16)}</g>
  <path d="M-24,-14 q7,-2 13,0 M11,-14 q7,-2 13,0" stroke="#3E2A20" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <circle cx="-31" cy="12" r="10.5" fill="url(#xg-blush)"/><circle cx="31" cy="12" r="10.5" fill="url(#xg-blush)"/>
  <path d="M-4,10 q4,5 8,0" stroke="#D89A78" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <path d="M-10,20 q10,10 20,0" stroke="#B4544C" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g transform="translate(0,116) scale(0.8)"><path d="M-56,-18 Q-62,28 -46,64 L46,64 Q62,28 56,-18 Q28,-2 0,-2 Q-28,-2 -56,-18Z" fill="url(#xg-mumtop)" stroke="#5E8979" stroke-width="2.2"/><path d="M-12,-6 Q0,4 12,-6 L12,8 Q0,16 -12,8Z" fill="url(#xg-skin)" stroke="#D89A78" stroke-width="1.8"/><ellipse cx="-60" cy="18" rx="11" ry="21" fill="url(#xg-mumtop)" stroke="#5E8979" stroke-width="2" transform="rotate(13 -60 18)"/><ellipse cx="60" cy="18" rx="11" ry="21" fill="url(#xg-mumtop)" stroke="#5E8979" stroke-width="2" transform="rotate(-13 60 18)"/><circle cx="-68" cy="42" r="8.5" fill="url(#xg-skin)" stroke="#D89A78" stroke-width="1.6"/><circle cx="68" cy="42" r="8.5" fill="url(#xg-skin)" stroke="#D89A78" stroke-width="1.6"/></g>`;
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
