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

// -- Night palette -------------------------------------------------------------
// Night scenes and the gradients they use paint from named colours, so the same
// drawing code runs against two palettes: the deep screen one in the reader, and
// a pale one for printed sheets (print/sheet.html sets window.XX_PAPER before
// this file loads) so the night pages stay light on ink. Day scenes never read
// this table and look the same on both.
const NIGHT_PALETTES = {
  screen: {
    wallTop: "#4C5282", wallBot: "#6D6C97", wallpaper: "#A9A6CF", wallpaperOp: ".14",
    floorTop: "#8A6F70", floorBot: "#6B555F", floorLine: "#4E3D48", baseboard: "#B9A3AC", baseboardLine: "#E2D0D2",
    woodTop: "#D8A878", woodBot: "#A87449", woodEdge: "#8B5D39", woodLight: "#F3CFA4", shadow: "#3E2A38",
    windowFrame: "#D8B48C", windowSill: "#B98C62",
    skyTop: "#222E5C", skyBot: "#4A5C96", haze: "#7E8EC0",
    hillFarTop: "#5E8078", hillFarBot: "#476761", hillNearTop: "#4C6E66", hillNearBot: "#395650",
    star: "#FFF3C4", twinkle: "#FFE08A", windowMoon: "#FFE9A6", windowHill: "#2C4650", curtainLine: "#A86F70",
    rug: "#B9787A", rugStitch: "#D9A29B", rugLine: "#E6BDB0",
    branch: "#6B5346", branchEdge: "#4E3C33", branchLight: "#8A7160", leaf: "#5E8F7E", leafEdge: "#47705F", leafVein: "#7FB29F",
    quiltTop: "#F4AEA2", quiltBot: "#D97F78", quiltLine: "#B9625E",
  },
  paper: {
    wallTop: "#DDE1F3", wallBot: "#E9EBF8", wallpaper: "#9C99C9", wallpaperOp: ".28",
    floorTop: "#E3D6DB", floorBot: "#D4C5CE", floorLine: "#A693A0", baseboard: "#D9C9D2", baseboardLine: "#F7F1F4",
    woodTop: "#F3DFC3", woodBot: "#D9B992", woodEdge: "#B08660", woodLight: "#FFF4E2", shadow: "#8E7D8A",
    windowFrame: "#EAD3B0", windowSill: "#C9A57D",
    skyTop: "#AFC3EA", skyBot: "#D9E4F8", haze: "#F2F6FE",
    hillFarTop: "#C2DAC8", hillFarBot: "#AACBB3", hillNearTop: "#B6D2BC", hillNearBot: "#9DBFA8",
    star: "#E2A93E", twinkle: "#E2A93E", windowMoon: "#F4C35E", windowHill: "#A9C2A9", curtainLine: "#D2A8A2",
    rug: "#E6C5C7", rugStitch: "#F4E0E1", rugLine: "#F9EFEF",
    branch: "#C9AE98", branchEdge: "#A78C79", branchLight: "#E6D5C4", leaf: "#B7D8C7", leafEdge: "#8FB8A5", leafVein: "#DCEFE4",
    quiltTop: "#F7CAC3", quiltBot: "#E9A39D", quiltLine: "#C97A74",
  },
};
const NIGHT = NIGHT_PALETTES[globalThis.XX_PAPER ? "paper" : "screen"];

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
//   face     xiangxiang / mum     radial, peach highlight -> soft tan (people.js)
//   hairgirl xiangxiang's hair    linear, chestnut -> dark umber
//   pyjama   pink star pyjamas    linear, salmon -> coral
//   hairmum  mum's long hair      linear, warm brown -> dark coffee
//   mumtop   mum's green blouse   linear, mint -> sage
//   bearfur  bear short fur       radial, light honey -> caramel
//   bearbelly bear tummy / muzzle radial, ivory -> biscuit
//   frogskin frog smooth skin     radial, pale lime highlight -> green
//   frogbelly frog tummy          radial, cream -> pale green
//   owl      owl plumage          radial, soft tan highlight -> umber
//   owlbelly owl chest feathers   radial, cream -> warm linen
//   duck     duck down            radial, pale yellow highlight -> gold
//   duckbelly duck tummy          radial, cream -> soft yellow
//   sun      day sun              radial, cream highlight -> butter
//   moon     moon disc            radial, cream -> honey gold
//   moonglow moon halo            radial, pale gold fading out
//   daywall  day room wallpaper   linear, milk cream -> warm peach
//   dayfloor day room floorboards linear, sand -> biscuit
//   windowday day window sky      linear, pale aqua -> soft blue
//   meadowsky meadow sky          linear, mist -> pale blue
//   hill1    far meadow hill      linear, sage -> soft green
//   hill2    near meadow hill     linear, green -> leaf green
//   hillnight1 far night hill     linear, dusk teal -> deep pine
//   hillnight2 near night hill    linear, deep teal -> night pine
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
  linear("xg-wall", NIGHT.wallTop, NIGHT.wallBot);
  linear("xg-floor", NIGHT.floorTop, NIGHT.floorBot);
  linear("xg-wood", NIGHT.woodTop, NIGHT.woodBot);
  linear("xg-sky", NIGHT.skyTop, NIGHT.skyBot);
  linear("xg-quilt", NIGHT.quiltTop, NIGHT.quiltBot);
  linear("xg-sheet", "#FFFDF6", "#E9DCCB");
  linear("xg-curtain", "#E8B7A6", "#C08985");
  radial("xg-bunnyfur", [[0, "#FFFDF9"], [0.6, "#F7EBDC"], [1, "#E8D2BC"]]);
  radial("xg-face", [[0, "#FFF0E2"], [0.65, "#FFE0CA"], [1, "#F6C6A8"]], 0.42, 0.38, 0.72);
  linear("xg-hairgirl", "#7A5442", "#4A3027");
  linear("xg-pyjama", "#FBC4BB", "#F0918A");
  linear("xg-hairmum", "#8A6350", "#5A3C30");
  linear("xg-mumtop", "#B9D8CB", "#8FB4A5");
  radial("xg-bearfur", [[0, "#F7D5A0"], [0.55, "#DFAE72"], [1, "#BE8A54"]]);
  radial("xg-bearbelly", [[0, "#FFF6E6"], [1, "#EFD5AC"]]);
  radial("xg-frogskin", [[0, "#D5EDB4"], [0.6, "#9FCB80"], [1, "#78AA60"]]);
  radial("xg-frogbelly", [[0, "#F8FCEE"], [1, "#DCEBC2"]]);
  radial("xg-owl", [[0, "#DDBB95"], [0.6, "#B58D66"], [1, "#8C684A"]]);
  radial("xg-owlbelly", [[0, "#FFF8E8"], [1, "#EAD4B4"]]);
  radial("xg-duck", [[0, "#FFF6BE"], [0.6, "#FFE07A"], [1, "#EFBE55"]]);
  radial("xg-duckbelly", [[0, "#FFFBE4"], [1, "#F7E19A"]]);
  radial("xg-sun", [[0, "#FFF7D2"], [0.6, "#FFE7A0"], [1, "#FFD977"]], 0.42, 0.38, 0.7);
  radial("xg-moon", [[0, "#FFF9DC"], [0.55, "#FFEDA8"], [1, "#F6CE77"]], 0.38, 0.32, 0.78);
  radial("xg-moonglow", [[0, "#FFF0B0", 0.5], [1, "#FFF0B0", 0]], 0.5, 0.5, 0.5);
  linear("xg-daywall", "#FFF4E4", "#F7DFC2");
  linear("xg-dayfloor", "#F4DAB6", "#E3C295");
  linear("xg-windowday", "#D8EFF5", "#BEE3EC");
  linear("xg-meadowsky", "#EAF7F5", "#CDE9EE");
  linear("xg-hill1", "#D8ECBC", "#BCDD9C");
  linear("xg-hill2", "#C4E0A2", "#A9CE88");
  linear("xg-hillnight1", NIGHT.hillFarTop, NIGHT.hillFarBot);
  linear("xg-hillnight2", NIGHT.hillNearTop, NIGHT.hillNearBot);
  radial("xg-skyhaze", [[0, NIGHT.haze, 0.42], [0.7, NIGHT.haze, 0.2], [1, NIGHT.haze, 0]], 0.5, 0.5, 0.5);
  radial("xg-leaf", [[0, "#B5D88F"], [0.6, "#8FBB78"], [1, "#6F9E60"]], 0.38, 0.28, 0.85);
  linear("xg-bark", "#BE9268", "#93694A");
  linear("xg-card", "#E6BA84", "#C99560");
  linear("xg-cardflap", "#F2D1A0", "#DDB07A");
  radial("xg-apple", [[0, "#F28C7C"], [1, "#D9605A"]], 0.38, 0.32, 0.8);
  linear("xg-pondsky", "#EAF7F5", "#CBE9EA");
  linear("xg-water", "#C6E8EC", "#9FD2DC");
  radial("xg-lotus", [[0, "#B4DE9C"], [0.6, "#8DBE7C"], [1, "#6A9E68"]], 0.36, 0.24, 0.9);
  radial("xg-bush", [[0, "#B5DB9A"], [0.6, "#8EBC7E"], [1, "#6E9E66"]], 0.36, 0.26, 0.9);
  linear("xg-throw", "#FBB6AD", "#E98C86");
  linear("xg-oak", "#F1D3A8", "#DBB07F");
  linear("xg-oaklight", "#FAE6C6", "#EDCDA2");
  linear("xg-washwall", "#EAF6F6", "#D2ECED");
  linear("xg-washfloor", "#CFE8E8", "#B8DADA");
  linear("xg-counter", "#CDE6E1", "#A9D1CB");
  linear("xg-bowl", "#AFD8E1", "#73AEC0");
  radial("xg-soap", [[0, "#FFFFFF", 0.95], [0.7, "#F1FAFD", 0.55], [1, "#BFE3F2", 0.45]], 0.4, 0.35, 0.75);
  radial("xg-bubble", [[0, "#FFFFFF", 0.92], [0.55, "#EAF7FD", 0.52], [0.85, "#CBE9F8", 0.48], [1, "#F7D9EA", 0.58]], 0.32, 0.28, 0.78);
  radial("xg-heart", [[0, "#FFCBC4"], [0.52, "#F28C82"], [1, "#D6655B"]], 0.34, 0.28, 0.82);
  linear("xg-ceramic", "#FFFFFF", "#D5E9E8");
  return defs.join("");
}
// Skin outline for the two people, same warm tan as their cheek shadow.
const SKIN_LINE = "#DDA283";
// Rendered once, off-screen, by index.html and print/sheet.html. NOT
// display:none — Chromium skips gradient defs inside display:none SVG and the
// scene below would paint black / missing fill. Zero-size + absolute keeps it
// out of layout while staying renderable for url(#xg-…) lookups.
const SHARED_DEFS = `<svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden"><defs>${buildSharedDefs()}</defs></svg>`;

// Upper lid for the animals' open eyes: it hugs the top of the iris instead of crossing it.
// x, cy, rx, ry describe the iris; the sign of x tells left from right.
function lidLine(x, cy, rx, ry, color, w) {
  const m = Math.sign(x), a = (k) => num(x + (m * k * rx) / 9.5), b = (k) => num(cy + (k * ry) / 11);
  return `<path d="M${a(-9.5)},${b(-4.5)} Q${a(-5)},${b(-13)} ${a(1.5)},${b(-12.5)} Q${a(9)},${b(-11.5)} ${a(11.5)},${b(-3)}" stroke="${color}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
}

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
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#xg-wood)" stroke="${NIGHT.woodEdge}" stroke-width="3"/><path d="${grain}" stroke="${NIGHT.woodEdge}" stroke-width="1.6" fill="none" opacity=".4"/><path d="M${x + r},${y + 6} H${x + w - r}" stroke="${NIGHT.woodLight}" stroke-width="4" stroke-linecap="round" opacity=".8"/>`;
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
  return `<rect width="800" height="560" fill="url(#xg-wall)"/><path d="${paper}" fill="none" stroke="${NIGHT.wallpaper}" stroke-width="2" opacity="${NIGHT.wallpaperOp}"/>
    <rect y="428" width="800" height="132" fill="url(#xg-floor)"/><path d="${boards}" stroke="${NIGHT.floorLine}" stroke-width="2" opacity=".4"/><rect y="420" width="800" height="13" fill="${NIGHT.baseboard}"/><path d="M0,421H800" stroke="${NIGHT.baseboardLine}" stroke-width="2" opacity=".6"/>
    <circle cx="690" cy="235" r="190" fill="url(#xg-glow)"/>
    <rect x="72" y="52" width="176" height="176" rx="12" fill="url(#xg-sky)"/><g fill="${NIGHT.star}">${stars}</g><circle cx="190" cy="105" r="42" fill="url(#xg-glow)"/><path d="M196,82 a24,24 0 1 0 14,34 a20,20 0 0 1 -14,-34Z" fill="${NIGHT.windowMoon}"/><path d="M72,206 q30,-22 60,-8 t60,-6 t56,4 v32 H72Z" fill="${NIGHT.windowHill}"/>
    <path d="M160,52V228M72,140H248" stroke="${NIGHT.windowFrame}" stroke-width="7"/><rect x="72" y="52" width="176" height="176" rx="12" fill="none" stroke="${NIGHT.windowFrame}" stroke-width="11"/><path d="M60,236H260" stroke="${NIGHT.windowSill}" stroke-width="12" stroke-linecap="round"/>
    <g fill="url(#xg-curtain)" stroke="${NIGHT.curtainLine}" stroke-width="2"><path d="M50,40 H112 Q108,130 66,170 Q78,205 70,246 H44Z"/><path d="M270,40 H208 Q212,130 254,170 Q242,205 250,246 H276Z"/></g><path d="M66,44 Q70,110 58,160 M86,44 Q86,110 68,150 M254,44 Q250,110 262,160 M234,44 Q234,110 252,150" stroke="${NIGHT.curtainLine}" stroke-width="2" fill="none" opacity=".6"/><path d="M36,38H284" stroke="${NIGHT.woodEdge}" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="400" cy="502" rx="330" ry="38" fill="${NIGHT.rug}"/><path d="${rug}" stroke="${NIGHT.rugStitch}" stroke-width="3" stroke-linecap="round"/><ellipse cx="400" cy="500" rx="300" ry="30" fill="none" stroke="${NIGHT.rugLine}" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>
    ${wood(630, 330, 120, 112, 10, R)}<rect x="646" y="356" width="88" height="34" rx="6" fill="none" stroke="${NIGHT.woodEdge}" stroke-width="2.5"/><circle cx="690" cy="373" r="5" fill="${NIGHT.woodLight}"/>
    <path d="M678,326 q-8,-30 12,-46 q20,16 12,46Z" fill="#8FB9A8" stroke="#5E8979" stroke-width="2"/><path d="M652,280 L668,214 H712 L728,280Z" fill="#FFE7AE" stroke="#D9B06A" stroke-width="2.5" stroke-linejoin="round"/><path d="M672,220 l-10,54 M690,218 v56 M708,220 l10,54" stroke="#E8C27C" stroke-width="2"/>`;
}

// The wooden bed; shared across goodnight 2/3/4 (width 356) and 7 (width 500)
// so the headboard and pillow stay in the same place page to page. Own seed.
//   x, y   top-left of the headboard
//   w      bed width (356 for one animal, 500 for the girl + bunny page)
function bed(x = 222, y = 186, w = 356) {
  const R = seeded(20261224);
  const h = 296;
  return `<ellipse cx="${x + w / 2}" cy="${y + 298}" rx="${w * 0.55}" ry="16" fill="${NIGHT.shadow}" opacity=".35"/>${wood(x, y, w, h, 42, R)}<rect x="${x + 28}" y="${y + 40}" width="${w - 56}" height="236" rx="38" fill="url(#xg-sheet)"/><path d="M${x + 68},${y + 76} q${(w - 136) / 2},-34 ${w - 136},0 q18,50 0,84 q-${(w - 136) / 2},26 -${w - 136},0 q-18,-40 0,-84Z" fill="#FFFDF8" stroke="#DCC8B0" stroke-width="2.5"/><path d="M${x + 78},${y + 90} q10,14 4,28 M${x + w - 78},${y + 90} q-12,12 -6,30 M${x + 90},${y + 148} q20,2 30,-6 M${x + w - 90},${y + 148} q-18,2 -28,-6" stroke="#DCC8B0" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
}

// The patchwork quilt over whoever is sleeping. Geometry follows the bed:
//   x0, y0  top-left of the quilt panel (bed x, bed y + 186)
//   w       quilt width (matches the bed width)
//   pawsAt  x positions of the paws on the fold (one sleeper: [cx-w/4, cx+w/4]
//           spread around the sleeper; two sleepers: pass both face x's)
//   pawFill / pawStroke follow the sleeper's coat; an entry in pawsAt may be
//           {x, fill, stroke, toes} to paint that one paw differently (e.g.
//           the girl's bare hands vs the bunny's cream paws).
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
  const paws = pawsAt.map((p) => {
    const q = typeof p === "number" ? { x: p } : p;
    const fill = q.fill ?? pawFill, stroke = q.stroke ?? pawStroke;
    const toes = q.toes === false ? "" : `<path d="M-6,2v7M4,2v7" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`;
    return `<g transform="translate(${q.x},386)"><ellipse rx="19" ry="13" fill="${fill}" stroke="${stroke}" stroke-width="2"/>${toes}</g>`;
  }).join("");
  return `<g class="blanket"><path d="M${x0},${y0 + 14} q${w / 2},-22 ${w},0 v88 q0,24 -26,26 q-${w / 2 - 26},12 -${w - 52},0 q-26,-2 -26,-26Z" fill="url(#xg-quilt)" stroke="${NIGHT.quiltLine}" stroke-width="2.5"/><path d="${seams}" stroke="${NIGHT.quiltLine}" stroke-width="2.2" fill="none" stroke-dasharray="6 5" stroke-linecap="round" opacity=".7"/>${motifs}<path d="M${x0 - 3},${y0 + 14} q${w / 2 + 3},-28 ${w + 6},0 v18 q-${w / 2 + 3},-24 -${w + 6},0Z" fill="url(#xg-sheet)" stroke="#D8C3AC" stroke-width="2"/>${paws}</g>`;
}

// -- Scenes ----------------------------------------------------------------------
// Day room, meadow and the night sky, plus the moon. Finer than the flat blocks
// they replace, but paler and simpler than the characters so one face stays the
// focus. Light comes from the top-left everywhere. Each scene owns a fixed seed.

// Soft cloud puff made of overlapping ellipses with a pale blue underside.
function cloudFine(x, y, s, R) {
  const shade = `<ellipse cx="${num(x - 8 * s)}" cy="${num(y + 13 * s)}" rx="${num(62 * s)}" ry="${num(11 * s)}" fill="#BFDDE6" opacity=".55"/>`;
  return `<g>${shade}<ellipse cx="${num(x - 46 * s)}" cy="${num(y + 2 * s)}" rx="${num(34 * s)}" ry="${num(20 * s)}" fill="#fff"/><ellipse cx="${num(x + 4 * s)}" cy="${num(y - 10 * s)}" rx="${num(40 * s)}" ry="${num(28 * s)}" fill="#fff"/><ellipse cx="${num(x + 52 * s)}" cy="${num(y + 4 * s)}" rx="${num(32 * s)}" ry="${num(19 * s)}" fill="#fff"/><ellipse cx="${num(x - 14 * s)}" cy="${num(y + 8 * s)}" rx="${num(52 * s)}" ry="${num(16 * s)}" fill="#F7FDFF"/></g>`;
}

// Daytime room the "myself" pages and peekaboo page 6 sit in: cream wallpaper
// with faint hearts, floorboards, a sunny window with curtains, a plant and a
// woven rug. Same footprint as the old dayRoom so page compositions keep working.
function dayRoomFine() {
  const R = seeded(20261235);
  let paper = "";
  for (let y = 40; y < 420; y += 62) {
    for (let x = ((y / 62) % 2 | 0) * 36 + 24; x < 800; x += 72) {
      paper += `M${x},${y} C${x - 10},${y - 9} ${x - 5},${y - 16} ${x},${y - 8} C${x + 5},${y - 16} ${x + 10},${y - 9} ${x},${y}Z`;
    }
  }
  let boards = "";
  for (let y = 446; y < 560; y += 28) boards += `M0,${y}H800`;
  for (let i = 0; i < 12; i++) boards += `M${num(R() * 800)},${446 + (i % 4) * 28}v28`;
  let weave = "";
  for (let i = 0; i < 64; i++) {
    const t = (i / 64) * 6.283;
    weave += `M${num(400 + Math.cos(t) * 322)},${num(497 + Math.sin(t) * 40)}l${num(Math.cos(t) * 14)},${num(Math.sin(t) * 4)}`;
  }
  let rays = "";
  for (let i = 0; i < 4; i++) rays += `M${592 + i * 26},236 L${430 + i * 60},470`;
  const plant = `<g><ellipse cx="96" cy="492" rx="44" ry="11" fill="#C99E74" opacity=".35"/><path d="M74,418 Q72,380 64,356 Q86,372 92,410 M92,418 Q92,372 104,344 Q118,372 112,412 M108,420 Q124,392 142,382 Q136,410 118,424" fill="#8FB985" stroke="#6F9C6E" stroke-width="2" stroke-linejoin="round"/><path d="M62,420 Q96,412 130,420 L122,484 Q96,492 70,484Z" fill="#D9A98C" stroke="#B98367" stroke-width="2.4"/><path d="M62,420 Q96,430 130,420" stroke="#F2D3BE" stroke-width="5" fill="none" opacity=".8"/><path d="M84,444 Q96,452 108,444" stroke="#B98367" stroke-width="2" fill="none" opacity=".6"/></g>`;
  return `<rect width="800" height="560" fill="url(#xg-daywall)"/><path d="${paper}" fill="#E2AE87" opacity=".13"/>
    <rect y="428" width="800" height="132" fill="url(#xg-dayfloor)"/><path d="${boards}" stroke="#C49C70" stroke-width="2" opacity=".4"/><rect y="420" width="800" height="13" fill="#F7E2C6"/><path d="M0,421H800" stroke="#FFF8EC" stroke-width="2" opacity=".8"/>
    <path d="${rays}" stroke="#FFF6DE" stroke-width="18" stroke-linecap="round" opacity=".16"/>
    <circle cx="648" cy="104" r="120" fill="url(#xg-glow)" opacity=".55"/>
    <rect x="560" y="52" width="180" height="172" rx="14" fill="url(#xg-windowday)"/>${cloudFine(612, 132, 0.72, R)}<circle cx="694" cy="104" r="31" fill="url(#xg-sun)" stroke="#F6D27F" stroke-width="2.4"/><path d="M694,62 v-10 M694,156 v-10 M652,104 h-10 M746,104 h-10 M664,74 l-7,-7 M731,74 l7,-7 M664,134 l-7,7 M731,134 l7,7" stroke="#F6D27F" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <path d="M650,52V224M560,138H740" stroke="#FFF8EE" stroke-width="7"/><rect x="560" y="52" width="180" height="172" rx="14" fill="none" stroke="#FFF8EE" stroke-width="12"/><path d="M544,230H756" stroke="#D9B58C" stroke-width="12" stroke-linecap="round"/>
    <g fill="#F7D3C4" stroke="#D6A18E" stroke-width="2"><path d="M538,42 H592 Q588,126 552,162 Q562,196 554,232 H532Z"/><path d="M762,42 H708 Q712,126 748,162 Q738,196 746,232 H768Z"/></g><path d="M552,46 Q556,108 546,152 M570,46 Q570,106 554,144 M748,46 Q744,108 754,152 M730,46 Q730,106 746,144" stroke="#D6A18E" stroke-width="2" fill="none" opacity=".55"/><path d="M524,38H776" stroke="#C08E70" stroke-width="8" stroke-linecap="round"/>
    ${heart(112, 108, 1.25, "#F6C9BA")}${heart(196, 168, 0.8, "#F6C9BA")}
    <ellipse cx="400" cy="496" rx="326" ry="42" fill="#F4C4AE" opacity=".75"/><ellipse cx="400" cy="494" rx="304" ry="32" fill="none" stroke="#E6A892" stroke-width="3" stroke-dasharray="4 10" stroke-linecap="round"/><path d="${weave}" stroke="#E6A892" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>
    ${plant}`;
}

// Sunny meadow for peekaboo: soft gradient sky, layered clouds, two rolling hills
// with a few grass tufts and small flowers. Seed fixed so pages match each other.
function meadowFine() {
  const R = seeded(20261236);
  let tufts = "", dots = "";
  for (let i = 0; i < 46; i++) {
    const x = 20 + R() * 760, y = 420 + R() * 130, h = 8 + R() * 10;
    tufts += `M${num(x)},${num(y)}q${num(-4 - R() * 3)},${num(-h * 0.6)} ${num(-7 - R() * 4)},${num(-h)} M${num(x)},${num(y)}q${num(R() * 4 - 2)},${num(-h * 0.6)} ${num(R() * 3 - 1)},${num(-h - 3)} M${num(x)},${num(y)}q${num(4 + R() * 3)},${num(-h * 0.6)} ${num(8 + R() * 4)},${num(-h + 1)}`;
  }
  for (let i = 0; i < 26; i++) dots += `<circle cx="${num(R() * 800)}" cy="${num(400 + R() * 150)}" r="${num(2 + R() * 2)}" fill="${["#FFF3C4", "#F9D5C8", "#FFFFFF"][i % 3]}" opacity=".85"/>`;
  return `<rect width="800" height="560" fill="url(#xg-meadowsky)"/><circle cx="96" cy="72" r="150" fill="url(#xg-glow)" opacity=".7"/><circle cx="96" cy="72" r="46" fill="url(#xg-sun)" stroke="#F6D27F" stroke-width="2.4"/><path d="M96,14 v-10 M96,130 v10 M38,72 h-10 M154,72 h10 M55,31 l-7,-7 M137,31 l7,-7 M55,113 l-7,7 M137,113 l7,7" stroke="#F6D27F" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    ${cloudFine(150, 108, 1.05, R)}${cloudFine(628, 128, 0.95, R)}${cloudFine(430, 66, 0.55, R)}
    <path d="M0,356 Q200,300 420,342 T800,324 V560 H0Z" fill="url(#xg-hill1)" stroke="#BCDD9C" stroke-width="2"/>
    <path d="M0,438 Q250,398 510,438 T800,424 V560 H0Z" fill="url(#xg-hill2)" stroke="#A9CE88" stroke-width="2"/>
    <path d="${tufts}" stroke="#98C27A" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>${dots}
    ${flower(84, 492, 0.95, "#F7B7AE")}${flower(706, 500, 1.0, "#fff")}${flower(622, 466, 0.8, "#F7D07A")}${flower(246, 512, 0.7, "#CDB6E6")}`;
}

// Night sky for goodnight pages 1 and 5: deep gradient, faint horizon haze,
// seeded stars, a handful of twinkling ones and soft far hills.
function nightSkyFine() {
  const R = seeded(20261237);
  let stars = "", twinkles = "";
  for (let i = 0; i < 40; i++) {
    stars += `<circle cx="${num(R() * 800)}" cy="${num(20 + R() * 360)}" r="${num(0.8 + R() * 1.8)}" fill="${NIGHT.star}" opacity="${num(0.5 + R() * 0.5)}"/>`;
  }
  for (const [x, y, s, d] of [[90, 78, 1.3, 0], [212, 150, 0.8, 1.1], [332, 62, 1.0, 0.5], [478, 122, 0.8, 1.6], [716, 206, 1.1, 0.8]]) {
    twinkles += `<g style="animation-delay:${d}s">${at(x, y, s, `<path class="twinkle" d="${STAR}" fill="${NIGHT.twinkle}" stroke="${NIGHT.twinkle}" stroke-width="3" stroke-linejoin="round"/>`)}</g>`;
  }
  return `<rect width="800" height="560" fill="url(#xg-sky)"/><ellipse cx="400" cy="440" rx="620" ry="230" fill="url(#xg-skyhaze)"/>
    <g fill="${NIGHT.star}">${stars}</g>${twinkles}
    <path d="M0,436 Q200,380 420,422 T800,406 V560 H0Z" fill="url(#xg-hillnight1)"/><path d="M0,494 Q260,454 520,490 T800,472 V560 H0Z" fill="url(#xg-hillnight2)"/>`;
}

// The moon with a gentle face: soft halo, craters, iris eyes whose lid hugs the
// iris, blush and a small smile. Eyes carry both states like the other faces.
function moonFine(x, y, s) {
  const eyeOpen = (m) => `<ellipse cx="${m * 22}" cy="-4" rx="7.5" ry="9.5" fill="url(#xg-iris)"/><circle cx="${m * 22 + 2.6}" cy="-7.6" r="2.8" fill="#fff"/><circle cx="${m * 22 - 2.6}" cy="1" r="1.4" fill="#fff" opacity=".85"/>${lidLine(m * 22, -4, 7.5, 9.5, "#9A7434", 2.2)}`;
  const eyeShut = (m) => `<path d="M${m * 22 - 9},-2 q9,9 18,0" stroke="#9A7434" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  return `<g transform="translate(${x},${y}) scale(${s})"><circle r="150" fill="url(#xg-moonglow)"/><circle r="66" fill="url(#xg-moon)" stroke="#E6BB66" stroke-width="2"/>
    <g fill="#F3D58C" opacity=".5"><ellipse cx="-38" cy="26" rx="10" ry="7"/><ellipse cx="36" cy="-32" rx="8" ry="6"/><ellipse cx="44" cy="34" rx="12" ry="8"/><ellipse cx="-30" cy="-38" rx="6" ry="5"/></g>
    <g class="eyes-open">${eyeOpen(-1)}${eyeOpen(1)}</g><g class="eyes-shut">${eyeShut(-1)}${eyeShut(1)}</g>
    <circle cx="-40" cy="16" r="13" fill="url(#xg-blush)"/><circle cx="40" cy="16" r="13" fill="url(#xg-blush)"/>
    <path d="M-13,22 Q0,35 13,22" stroke="#8A6234" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>`;
}

// Branch the owl sits on in goodnight page 5: one thick limb with a smaller
// twig, leaves that read as dark teal in the night palette.
function treeBranchFine() {
  return `<path d="M-10,486 Q240,438 520,462 T810,448 V520 Q500,500 240,504 T-10,530Z" fill="${NIGHT.branch}" stroke="${NIGHT.branchEdge}" stroke-width="3"/>
    <path d="M-10,492 Q240,444 520,468 T810,454" stroke="${NIGHT.branchLight}" stroke-width="4" fill="none" opacity=".7"/>
    <g fill="${NIGHT.leaf}" stroke="${NIGHT.leafEdge}" stroke-width="2"><ellipse cx="86" cy="440" rx="48" ry="21"/><ellipse cx="690" cy="430" rx="52" ry="21"/><ellipse cx="744" cy="478" rx="42" ry="18"/><ellipse cx="150" cy="486" rx="34" ry="15"/></g>
    <path d="M52,440 q34,-10 68,0 M658,430 q32,-10 64,0 M712,478 q30,-8 62,0" stroke="${NIGHT.leafVein}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>`;
}

// -- Props -----------------------------------------------------------------------
// The big apple tree peekaboo page 2 hides the bear behind. The whole tree is the
// sliding lid, so it must cover the bear completely until tapped: trunk at least
// x 336..464 down to y 500, canopy over the face above y 360. Seed fixes leaf placement.
function treeFine() {
  const R = seeded(20261238);
  let leaves = "";
  for (let i = 0; i < 34; i++) {
    const a = R() * 6.283, d = Math.sqrt(R());
    const x = 400 + Math.cos(a) * d * 150, y = 200 + Math.sin(a) * d * 120;
    if (y > 150 && Math.abs(x - 400) < 80) continue;
    leaves += `M${num(x)},${num(y)}q6,-10 14,-8 M${num(x + 6)},${num(y - 12)}q7,-8 15,-4`;
  }
  const apple = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="15" fill="url(#xg-apple)" stroke="#B4544A" stroke-width="2"/><path d="M0,-14 q3,-8 9,-10" stroke="#7A563D" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="-5" cy="-5" rx="4.5" ry="3" fill="#fff" opacity=".55" transform="rotate(-30 -5 -5)"/></g>`;
  return `<g><ellipse cx="400" cy="500" rx="150" ry="20" fill="#6B8F55" opacity=".35"/>
    <path d="M300,498 Q326,486 324,446 L318,330 Q318,290 350,272 H450 Q482,290 482,330 L476,446 Q474,486 500,498 Q400,512 300,498Z" fill="url(#xg-bark)" stroke="#7A563D" stroke-width="3" stroke-linejoin="round"/>
    <path d="M338,282 L332,424 M368,276 q-4,66 0,136 M400,274 v140 M432,276 q4,66 0,136 M462,282 L468,424" stroke="#7A563D" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".45"/>
    <ellipse cx="398" cy="390" rx="11" ry="15" fill="#7A563D" opacity=".35"/><ellipse cx="398" cy="390" rx="5.5" ry="8" fill="#6A4832" opacity=".55"/>
    <circle cx="400" cy="196" r="118" fill="url(#xg-leaf)" stroke="#5F8F52" stroke-width="3"/>
    <circle cx="302" cy="246" r="82" fill="url(#xg-leaf)" stroke="#5F8F52" stroke-width="3"/><circle cx="498" cy="246" r="82" fill="url(#xg-leaf)" stroke="#5F8F52" stroke-width="3"/>
    <ellipse cx="400" cy="300" rx="86" ry="70" fill="url(#xg-leaf)" stroke="#5F8F52" stroke-width="3"/>
    <circle cx="400" cy="196" r="112" fill="url(#xg-leaf)"/><circle cx="302" cy="246" r="78" fill="url(#xg-leaf)"/><circle cx="498" cy="246" r="78" fill="url(#xg-leaf)"/><ellipse cx="400" cy="300" rx="82" ry="66" fill="url(#xg-leaf)"/>
    <path d="${leaves}" stroke="#8FBE78" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".65"/>
    <path d="M312,150 Q344,110 392,102" stroke="#C4E0A2" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>
    ${apple(330, 186, 1)}${apple(454, 156, 1.05)}${apple(478, 258, 1)}${apple(350, 300, 0.95)}${apple(430, 268, 0.9)}${apple(408, 340, 0.9)}</g>`;
}

// Cardboard box peekaboo page 3 pops the cat out of. Drawn in front of the cat, so
// the cat sits behind it until the riser lifts. Keeps the old footprint (245..555).
function boxFine() {
  const R = seeded(20261239);
  let corrug = "";
  for (let i = 0; i < 9; i++) corrug += `M${258 + i * 33},236 v6`;
  return `<g><ellipse cx="400" cy="486" rx="190" ry="22" fill="#B9895A" opacity=".32"/>
    <path d="M240,240 L196,198 H376 L400,240Z" fill="url(#xg-cardflap)" stroke="#A97A4D" stroke-width="3" stroke-linejoin="round"/>
    <path d="M560,240 L604,198 H424 L400,240Z" fill="url(#xg-cardflap)" stroke="#A97A4D" stroke-width="3" stroke-linejoin="round"/>
    <path d="M252,232 H548 V240 H252Z" fill="#B98550"/>
    <rect x="240" y="236" width="320" height="244" rx="10" fill="url(#xg-card)" stroke="#A97A4D" stroke-width="3"/>
    <path d="${corrug}" stroke="#B9895A" stroke-width="2" opacity=".7"/>
    <path d="M262,252 Q274,300 268,360 Q262,430 272,470" stroke="#C99560" stroke-width="2" fill="none" opacity=".5"/>
    <rect x="378" y="240" width="44" height="236" fill="#F3D9B2" stroke="#D9B78C" stroke-width="2"/>
    <path d="M382,248 v220" stroke="#E4C49B" stroke-width="2" opacity=".8"/>
    <path d="M244,470 Q400,482 556,470" stroke="#A97A4D" stroke-width="2" fill="none" opacity=".4"/>
    ${heart(318, 382, 1.55, "#C4875B")}${heart(318, 382, 0.75, "#E4B58A")}
    ${heart(494, 330, 0.8, "#D9A873")}</g>`;
}

// -- Props -----------------------------------------------------------------------
// Lotus pond peekaboo page 4 sits in: pale sky over soft water, with ripples and
// a lily pad for the frog. Seed fixes the ripple and highlight placement.
function pondFine() {
  const R = seeded(20261240);
  let ripples = "", glints = "";
  for (let i = 0; i < 14; i++) {
    const x = 40 + R() * 700, y = 320 + R() * 210, w = 36 + R() * 50;
    ripples += `M${num(x)},${num(y)} h${num(w)}`;
  }
  for (let i = 0; i < 18; i++) glints += `<circle cx="${num(R() * 800)}" cy="${num(310 + R() * 220)}" r="${num(1.5 + R() * 2)}" fill="#fff" opacity="${num(0.35 + R() * 0.3)}"/>`;
  return `<rect width="800" height="560" fill="url(#xg-pondsky)"/><rect y="290" width="800" height="270" fill="url(#xg-water)"/><path d="M0,290 H800" stroke="#E6F6F4" stroke-width="3" opacity=".8"/>
    <path d="${ripples}" stroke="#EAF8FA" stroke-width="5" stroke-linecap="round" opacity=".7"/>${glints}
    <ellipse cx="400" cy="492" rx="220" ry="46" fill="#6FAE78" stroke="#5C9768" stroke-width="3"/><path d="M204,486 Q300,470 400,474 T596,482" stroke="#8FC48F" stroke-width="2.5" fill="none" opacity=".6"/><path d="M400,446 l-4,66" stroke="#5C9768" stroke-width="2" opacity=".5"/>`;
}

// Big lotus leaf lid for peekaboo page 4: covers the frog completely until the
// tap slides it to the right. Sized to span x 150..650, y 150..485.
function lotusLeafFine() {
  const R = seeded(20261241);
  let veins = "";
  for (const [x2, y2] of [[210, 250], [240, 440], [310, 200], [480, 400], [560, 210], [610, 420]]) {
    veins += `M400,300 Q${(400 + x2) / 2 + (R() * 20 - 10)},${(300 + y2) / 2 - 20} ${x2},${y2}`;
  }
  return `<g><path d="M400,478 Q406,430 400,396" stroke="#5C9768" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M394,470 Q398,430 394,404" stroke="#85B98A" stroke-width="3" fill="none" opacity=".6"/>
    <path d="M400,150 Q560,152 640,300 Q600,420 500,470 Q400,492 300,470 Q200,420 150,300 Q230,152 400,150Z" fill="url(#xg-lotus)" stroke="#5C9768" stroke-width="4" stroke-linejoin="round"/>
    <path d="${veins}" stroke="#5C9768" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>
    <path d="M400,158 V474" stroke="#5C9768" stroke-width="3.5" stroke-linecap="round" opacity=".6"/>
    <path d="M246,232 Q300,180 372,168" stroke="#CBE9B0" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
    <g fill="#EAF6E0" opacity=".7"><circle cx="300" cy="250" r="4"/><circle cx="510" cy="240" r="4"/><circle cx="330" cy="410" r="4"/><circle cx="492" cy="420" r="4"/></g></g>`;
}

// Flower bush lid for peekaboo page 5: layered leafy mounds dotted with blossoms,
// covering the duck until tapped. Spans x 165..625, y 190..490.
function bushFine() {
  const bloom = (x, y, s, c, c2) => `<g transform="translate(${x},${y}) scale(${s})"><g fill="${c}" stroke="${c2}" stroke-width="2">${[0, 72, 144, 216, 288].map((a) => `<ellipse cy="-13" rx="10" ry="12" transform="rotate(${a})"/>`).join("")}</g><circle r="8" fill="#FFE08A" stroke="#E8BE55" stroke-width="1.6"/><circle cx="-3" cy="-3" r="2.2" fill="#fff" opacity=".7"/></g>`;
  return `<g><ellipse cx="400" cy="486" rx="220" ry="20" fill="#5E8F5B" opacity=".28"/>
    <circle cx="250" cy="360" r="105" fill="url(#xg-bush)" stroke="#5E8F5B" stroke-width="3.5"/>
    <circle cx="550" cy="360" r="105" fill="url(#xg-bush)" stroke="#5E8F5B" stroke-width="3.5"/>
    <circle cx="400" cy="310" r="140" fill="url(#xg-bush)" stroke="#5E8F5B" stroke-width="3.5"/>
    <ellipse cx="400" cy="425" rx="225" ry="68" fill="url(#xg-bush)" stroke="#5E8F5B" stroke-width="3.5"/>
    <circle cx="400" cy="310" r="132" fill="url(#xg-bush)"/><circle cx="250" cy="360" r="99" fill="url(#xg-bush)"/><circle cx="550" cy="360" r="99" fill="url(#xg-bush)"/><ellipse cx="400" cy="425" rx="219" ry="62" fill="url(#xg-bush)"/>
    <path d="M300,206 Q336,196 366,206 M236,296 Q270,282 300,294 M500,294 Q530,282 562,296 M330,420 q34,-12 68,0 M440,440 q34,-12 68,0" stroke="#C6E4AA" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".6"/>
    ${bloom(290, 300, 1.25, "#F9B5AC", "#DB837D")}${bloom(390, 222, 1.25, "#FFFDF8", "#D9C8B4")}${bloom(482, 320, 1.3, "#F9CF7E", "#D9A84E")}${bloom(566, 392, 1.2, "#F9B5AC", "#DB837D")}${bloom(352, 412, 1.25, "#CDB6E6", "#A98FC9")}${bloom(464, 432, 1.2, "#FFFDF8", "#D9C8B4")}${bloom(240, 430, 1.05, "#F9CF7E", "#D9A84E")}</g>`;
}

// Patterned throw as the peekaboo page 6 lid: covers the bunny but lets the two
// ears show above its top edge (y 225). Spans x 190..480, y 225..488.
function throwFine() {
  let dots = "", stripes = "";
  for (let i = 0; i < 3; i++) stripes += `M${258 + i * 77},214 V476`;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) dots += `<circle cx="${218 + c * 64 + (r % 2 ? 0 : 6)}" cy="${234 + r * 43}" r="5" fill="#FFE9DC" opacity=".85"/>`;
  return `<g><ellipse cx="335" cy="490" rx="170" ry="20" fill="#C9867C" opacity=".3"/>
    <path d="M190,215 Q335,197 480,215 Q490,215 490,226 V468 Q490,488 470,488 Q335,498 200,488 Q190,488 190,468Z" fill="url(#xg-throw)" stroke="#C4675F" stroke-width="3.5" stroke-linejoin="round"/>
    ${dots}<path d="${stripes}" stroke="#D1716A" stroke-width="9" stroke-linecap="round" opacity=".55"/>
    <path d="M190,222 Q335,204 480,222" stroke="#FFE1D8" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M240,330 Q262,356 244,392 M300,440 Q330,452 360,442 M420,360 Q446,382 428,420" stroke="#D1716A" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".5"/></g>`;
}

// -- Washroom props ----------------------------------------------------------
// Mint-tiled washroom for myself page 3. Calm and pale so the suds stand out.
function washRoomFine() {
  let tiles = "";
  for (let i = 1; i < 8; i++) tiles += `M${i * 100},0 V412`;
  for (let i = 1; i < 4; i++) tiles += `M0,${i * 103} H800`;
  return `<rect width="800" height="560" fill="url(#xg-washwall)"/><path d="${tiles}" stroke="#BFE0E2" stroke-width="2" opacity=".5"/>
    <rect y="412" width="800" height="148" fill="url(#xg-washfloor)"/><path d="M0,412 H800" stroke="#EAF7F6" stroke-width="3" opacity=".85"/>
    <path d="M58,128 H182" stroke="#D3AE86" stroke-width="8" stroke-linecap="round"/>
    <path d="M84,134 H158 V248 Q121,260 84,248Z" fill="#F9CFC7" stroke="#D99C93" stroke-width="2.6" stroke-linejoin="round"/><path d="M96,134 V252 M121,134 V257 M146,134 V252" stroke="#FDEBE6" stroke-width="4" opacity=".8"/>
    <path d="M620,444 q-10,-26 8,-40 q18,14 8,40Z" fill="#9FC9B4" stroke="#6F9E88" stroke-width="2"/><rect x="612" y="442" width="32" height="46" rx="9" fill="#F6D7B8" stroke="#D3A985" stroke-width="2.4"/><rect x="618" y="452" width="20" height="14" rx="4" fill="#FFF6EA" opacity=".85"/>
    <rect x="66" y="486" width="668" height="74" fill="url(#xg-counter)" stroke="#8FBDB5" stroke-width="3"/><rect x="66" y="486" width="668" height="15" rx="7" fill="#E4F4F1" opacity=".9"/>
    <path d="M120,520 H680 M120,540 H680" stroke="#8FBDB5" stroke-width="2" opacity=".35"/>`;
}

// Ceramic wash basin for myself page 3. Call it twice: basinBackFine() goes behind
// the girl (rim back + water), basinFrontFine() goes in front of her, so the front
// arc of the rim hides the lower half of her hands. Rim spans x 210..590, y 265..325;
// the base rests on the counter at y 486.
function basinBackFine() {
  return `<g><ellipse cx="400" cy="490" rx="180" ry="16" fill="#6E9C98" opacity=".3"/>
    <ellipse cx="400" cy="295" rx="190" ry="30" fill="#F7FDFC" stroke="#9FC9C7" stroke-width="3"/>
    <ellipse cx="400" cy="298" rx="164" ry="22" fill="url(#xg-water)" stroke="#A9D4D6" stroke-width="2"/>
    <path d="M300,290 q34,-8 68,0 M436,295 q34,-8 68,0" stroke="#EAF8F8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
}
function basinFrontFine() {
  return `<g><path d="M210,295 A190,30 0 0 0 590,295 L586,372 Q590,462 466,488 H334 Q210,462 214,372 Z" fill="url(#xg-ceramic)" stroke="#9FC9C7" stroke-width="3" stroke-linejoin="round"/>
    <path d="M210,295 A190,30 0 0 0 590,295" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".85"/>
    <path d="M236,346 Q244,432 302,468" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" opacity=".75"/>
    <path d="M264,398 Q300,420 344,434" stroke="#BFDCDC" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/></g>`;
}

// Soap suds floating in the basin's water either side of her hands.
function sudsFine() {
  return `<g fill="url(#xg-soap)" stroke="#B7DDEE" stroke-width="1.6"><circle cx="288" cy="305" r="14"/><circle cx="512" cy="305" r="14"/><circle cx="322" cy="314" r="10"/><circle cx="478" cy="314" r="10"/><circle cx="350" cy="320" r="11"/><circle cx="450" cy="320" r="11"/></g>`;
}

// Arms brought forward for myself page 3, in the girl's local coordinates (drawn
// right after girlFine() under the same at()). The sleeves cover her hanging arms
// and the cupped hands sit just above the basin rim, which hides their lower half.
function washHandsFine() {
  const P = "#DB8580";
  const arm = (m) => {
    const d = `M${m * 26},62 Q${m * 58},62 ${m * 62},92 Q${m * 62},110 ${m * 42},110 Q${m * 30},106 ${m * 22},94`;
    return `<path d="${d}" fill="none" stroke="${P}" stroke-width="27" stroke-linecap="round"/><path d="${d}" fill="none" stroke="url(#xg-pyjama)" stroke-width="22" stroke-linecap="round"/><path d="M${m * 53},105 Q${m * 45},111 ${m * 33},106" stroke="#FFF1E4" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  };
  const hand = (m) => `<g transform="rotate(${m * -26} ${m * 17} 88)"><ellipse cx="${m * 17}" cy="88" rx="16" ry="19" fill="url(#xg-face)" stroke="${SKIN_LINE}" stroke-width="2.4"/><ellipse cx="${m * 30}" cy="83" rx="5" ry="7.5" transform="rotate(${m * 48} ${m * 30} 83)" fill="url(#xg-face)" stroke="${SKIN_LINE}" stroke-width="2.2"/></g>`;
  return `${arm(-1)}${arm(1)}${hand(-1)}${hand(1)}<path d="M-11,86 Q0,92 11,86 M-10,93 Q0,99 10,93" stroke="${SKIN_LINE}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
}

// Soft sock over the foot for myself page 2. Leg + bare foot stay in the
// un-touched picture; the sock lives in <g class="reward"> so the tap pulls it on.
// No sole, no heel: the knit just hugs the foot, with a ribbed cuff at the ankle.
//   x   anchor x of the leg (same as the old foot())
//   c   sock colour; dark / light come from a fixed pair per colour
function footFine(x, c) {
  const pair = { "#E9736A": ["#C25850", "#FFE1DC"], "#7DB4C9": ["#5B93AA", "#DCEFF5"] }[c] || ["#8A6A5A", "#FFF1E4"];
  const P = "#DB8580";
  let ribs = "";
  for (let i = 0; i < 8; i++) ribs += `M${4 + i * 12},296 v30`;
  let knit = "";
  for (let i = 0; i < 3; i++) knit += `M${-2 + i * 6},352 q4,52 2,104`; // soft wales down the side
  return `<g transform="translate(${x},0)">
    <path d="M-6,0 H92 Q96,96 92,192 Q42,206 -6,192Z" fill="url(#xg-pyjama)" stroke="${P}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-6,190 Q42,204 92,190" stroke="#FFF1E4" stroke-width="5" fill="none" opacity=".85"/>
    <g fill="#FFF4D2"><circle cx="18" cy="58" r="7"/><circle cx="66" cy="112" r="7"/><circle cx="22" cy="156" r="7"/></g>
    <path d="M-4,204 H90 V340 Q92,424 62,452 Q50,466 28,466 H14 Q-4,464 -4,442Z" fill="url(#xg-face)" stroke="${SKIN_LINE}" stroke-width="2.4" stroke-linejoin="round"/>
    <g fill="none" stroke="${SKIN_LINE}" stroke-width="2.4" stroke-linecap="round"><path d="M96,438 q-8,-6 -16,-1"/><path d="M96,452 q-7,-6 -15,-1"/></g>
    <g class="reward"><ellipse cx="44" cy="472" rx="66" ry="9" fill="${pair[0]}" opacity=".25"/>
      <path d="M-12,298 H98 Q102,360 98,414 Q94,454 58,470 Q36,478 16,474 Q-12,468 -12,440Z" fill="${c}" stroke="${pair[0]}" stroke-width="3" stroke-linejoin="round"/>
      <path d="${knit}" stroke="${pair[1]}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".45"/>
      <path d="M78,360 Q88,404 74,444" stroke="${pair[1]}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".5"/>
      <path d="M10,300 H76 Q84,452 44,464 Q12,458 10,436Z" fill="#FFFFFF" opacity=".16"/>
      <rect x="-16" y="278" width="118" height="38" rx="16" fill="${pair[1]}" stroke="${pair[0]}" stroke-width="2.4"/>
      <path d="${ribs}" stroke="${pair[0]}" stroke-width="3" stroke-linecap="round" opacity=".55"/>
      <path d="M-8,286 Q44,280 94,286" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round" opacity=".75"/></g></g>`;
}

// Low kids' table for myself page 4: oak top with a front apron, the tabletop
// surface runs y 400..462 so a bowl can stand on it with a soft shadow.
function tableFine() {
  const R = seeded(20261243);
  let grain = "";
  for (let i = 0; i < 6; i++) grain += `M96,${num(474 + i * 14)} q160,${num(R() * 6 - 3)} 320,0 t290,0`;
  let topgrain = "";
  for (let i = 0; i < 3; i++) topgrain += `M110,${412 + i * 16} q150,${num(R() * 4 - 2)} 300,0 t290,0`;
  return `<g><ellipse cx="400" cy="546" rx="350" ry="16" fill="#8B6A48" opacity=".25"/>
    <path d="M78,404 Q78,392 92,392 H708 Q722,392 722,404 V462 H78Z" fill="url(#xg-oaklight)" stroke="#C49A66" stroke-width="3"/>
    <path d="${topgrain}" stroke="#C49A66" stroke-width="2" fill="none" stroke-linecap="round" opacity=".5"/>
    <path d="M84,398 H716" stroke="#FFF3DC" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <path d="M78,462 H722 V544 Q722,556 708,556 H92 Q78,556 78,544Z" fill="url(#xg-oak)" stroke="#B98A58" stroke-width="3"/>
    <path d="${grain}" stroke="#B98A58" stroke-width="2" fill="none" stroke-linecap="round" opacity=".45"/>
    <path d="M96,470 H704" stroke="#F7E2BF" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>`;
}

// Blue bowl of rice and veggies for myself page 4. Anchored so the base sits at
// y 462 on the tabletop, with a soft shadow right under it.
function bowlFine() {
  return `<g><ellipse cx="400" cy="446" rx="70" ry="11" fill="#8B5D39" opacity=".28"/>
    <path d="M302,378 H498 Q490,432 434,446 H366 Q310,432 302,378Z" fill="url(#xg-bowl)" stroke="#5E97A8" stroke-width="3" stroke-linejoin="round"/>
    <path d="M326,398 Q330,424 358,436" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>
    <ellipse cx="400" cy="378" rx="98" ry="26" fill="url(#xg-bowl)" stroke="#5E97A8" stroke-width="3"/>
    <ellipse cx="400" cy="381" rx="86" ry="19" fill="#FFF8EA" stroke="#E4D3BD" stroke-width="2"/>
    <g fill="#F0A143"><circle cx="362" cy="376" r="10"/><circle cx="428" cy="372" r="10"/><circle cx="402" cy="386" r="9"/></g>
    <g fill="#93C47A"><circle cx="396" cy="367" r="9"/><circle cx="452" cy="382" r="8"/><circle cx="336" cy="384" r="8"/></g>
    ${heart(400, 418, 1.05, "#FFFFFF")}</g>`;
}

// Spilled bits on the tabletop (myself page 4), a few grains and peas.
function spillsFine() {
  return `<g><ellipse cx="560" cy="440" rx="9" ry="7" fill="#F0A143" stroke="#D3832C" stroke-width="1.6"/><ellipse cx="592" cy="452" rx="8" ry="6.5" fill="#F0A143" stroke="#D3832C" stroke-width="1.6"/><ellipse cx="230" cy="442" rx="8.5" ry="7" fill="#93C47A" stroke="#6E9E58" stroke-width="1.6"/><circle cx="542" cy="452" r="3.5" fill="#FFF8EA"/><circle cx="614" cy="438" r="3.5" fill="#FFF8EA"/><circle cx="252" cy="452" r="3" fill="#FFF8EA"/></g>`;
}

// Wooden toy block, 78 px like the old one, with a soft bevel and a painted circle.
//   x, y  top-left;  c  face colour;  dark / light outline and highlight
function blockFine(x, y, c, dark, light) {
  const cx = x + 39, cy = y + 39;
  return `<ellipse cx="${cx}" cy="${y + 80}" rx="44" ry="8" fill="#8B6A48" opacity=".25"/>
    <rect x="${x}" y="${y}" width="78" height="78" rx="14" fill="${c}" stroke="${dark}" stroke-width="3"/>
    <path d="M${x + 12},${y + 10} Q${x + 14},${y + 4} ${x + 24},${y + 4} H${x + 54}" stroke="${light}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>
    <path d="M${x + 70},${y + 22} Q${x + 74},${y + 30} ${x + 74},${y + 44}" stroke="${dark}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".35"/>
    <circle cx="${cx}" cy="${cy}" r="16" fill="${light}" opacity=".85"/><circle cx="${cx}" cy="${cy}" r="16" fill="none" stroke="${dark}" stroke-width="2" opacity=".35"/>
    <path d="M${cx - 9},${cy - 4} Q${cx - 7},${cy - 10} ${cx - 1},${cy - 11}" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
}

// -- Bunny ---------------------------------------------------------------------
// Milk-white short fur; separated from pale backgrounds by warm-grey shading
// and outline, per the style notes. (0,0) is the middle of the face, same as
// catFine. Ears rise ~130 above the face.
// The open eye's lid follows the top of the iris instead of crossing it; the
// old lid line cut across the iris and read as a glare (see people.js).
function bunnyEyeOpen(x) {
  const m = Math.sign(x);
  return `<ellipse cx="${x}" cy="-3" rx="9.5" ry="11" fill="url(#xg-iris)"/><circle cx="${x + 3}" cy="-7.5" r="3.6" fill="#fff"/><circle cx="${x - 3}" cy="1.5" r="1.7" fill="#fff" opacity=".85"/><path d="M${x - m * 9.5},-7.5 Q${x - m * 5},-16 ${x + m * 1.5},-15.5 Q${x + m * 9},-14.5 ${x + m * 11.5},-6" stroke="#8A6A50" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
}
function bunnyFine(k = 1) {
  const R = seeded(20261226);
  const D = "#C9A98D", L = "#FFFFFF";
  const ear = (m) => `<g transform="scale(${m},1)"><path d="M-34,-48 Q-46,-118 -26,-148 Q-6,-120 -12,-50Z" fill="url(#xg-bunnyfur)" stroke="${D}" stroke-width="2" stroke-linejoin="round"/><path d="M-28,-58 Q-36,-112 -25,-136 Q-12,-112 -17,-56Z" fill="#F3B8B0"/></g>`;
  const eyeShut = (x) => `<path d="M${x - 12},-2 q12,10 24,0" stroke="#8A6A50" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  return `${furry(0, 100, 50, 55, "xg-bunnyfur", D, L, R, Math.round(119 * k))}<ellipse cy="108" rx="30" ry="36" fill="url(#xg-cream)"/>
  ${furry(-46, 92, 13, 28, "xg-bunnyfur", D, L, R, Math.round(25 * k), 20)}${furry(46, 92, 13, 28, "xg-bunnyfur", D, L, R, Math.round(25 * k), -20)}
  ${[-32, 32].map((x) => `<ellipse cx="${x}" cy="150" rx="24" ry="15" fill="url(#xg-cream)" stroke="${D}" stroke-width="1.6"/>`).join("")}
  ${ear(-1)}${ear(1)}${furry(0, 0, 62, 55, "xg-bunnyfur", D, L, R, Math.round(231 * k))}
  <ellipse cx="-12" cy="20" rx="17" ry="13" fill="url(#xg-cream)"/><ellipse cx="12" cy="20" rx="17" ry="13" fill="url(#xg-cream)"/>
  <g class="eyes-open">${bunnyEyeOpen(-24)}${bunnyEyeOpen(24)}</g><g class="eyes-shut">${eyeShut(-24)}${eyeShut(24)}</g>
  <circle cx="-40" cy="14" r="15" fill="url(#xg-blush)"/><circle cx="40" cy="14" r="15" fill="url(#xg-blush)"/>
  <path d="M-6,8 Q0,4 6,8 Q4,15 0,15 Q-4,15 -6,8Z" fill="#EC8F88"/><path d="M0,15 v4 M-11,22 q5,7 11,0 q6,7 11,0" stroke="#9A6B4B" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
}

// -- People ----------------------------------------------------------------------
// Approved look from people-v2.js (people-v2.png supersedes people.js): same
// face centre origin, same footprint as the original girl() / mum(). Paint
// order: back hair -> body (neck tucked under the chin) -> head -> fringe.
// Copied verbatim; do not tweak features or proportions here.

// One eye pair. The lid follows the top of the iris instead of crossing it, which is what
// keeps the look friendly. dx = half the distance between the eyes, k = size.
function personEyes(dx, y, k, line) {
  const open = (m) => `<g transform="translate(${m * dx},${y}) scale(${k})"><ellipse rx="8" ry="9.6" fill="url(#xg-iris)"/><path d="M${m * -8.6},-3.5 Q${m * -5},-11.8 ${m * 1.5},-11 Q${m * 7.5},-10 ${m * 9.4},-3.4" stroke="${line}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="2.6" cy="-3.8" r="3.1" fill="#fff"/><circle cx="-2.8" cy="3.4" r="1.5" fill="#fff" opacity=".85"/></g>`;
  const shut = (m) => `<g transform="translate(${m * dx},${y + 2}) scale(${k})"><path d="M-9.500,-1 Q0,8.500 9.500,-1 M${m * 9},-0.5 l${m * 2.6},1.6" stroke="${line}" stroke-width="2.600" fill="none" stroke-linecap="round"/></g>`;
  return `<g class="eyes-open">${open(-1)}${open(1)}</g><g class="eyes-shut">${shut(-1)}${shut(1)}</g>`;
}

// Xiangxiang, two and a half: big round head, low wide-set eyes, two buns, pink dotted pyjamas.
// mood: "happy" | "sad"
function girlFine(mood) {
  const H = "#3F2920", P = "#DB8580";
  const bun = (m) => `<g transform="translate(${m * 47},-53)"><circle r="22" fill="url(#xg-hairgirl)" stroke="${H}" stroke-width="1.600"/><path d="M-13,-6 Q-2,-18 12,-9 M-15,4 Q-2,-9 15,2 M-10,13 Q0,2 12,11" stroke="${H}" stroke-width="1.500" fill="none" stroke-linecap="round" opacity=".45"/><path d="M-11,-10 Q-5,-16 3,-16" stroke="#B48A74" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/></g>`;
  const tie = (m) => `<path d="M${m * 25},-54 Q${m * 36},-47 ${m * 53},-31" stroke="#F0857C" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  const leg = (m) => `<path d="M${m * 3},126 Q${m * 2},146 ${m * 8},149 H${m * 36} Q${m * 44},142 ${m * 40},122Z" fill="url(#xg-pyjama)" stroke="${P}" stroke-width="1.800"/><ellipse cx="${m * 24}" cy="152" rx="17" ry="10.500" fill="url(#xg-face)" stroke="${SKIN_LINE}" stroke-width="1.600"/><path d="M${m * 14},155 q${m * 3},-5 ${m * 7},-1" stroke="${SKIN_LINE}" stroke-width="1.400" fill="none" stroke-linecap="round"/>`;
  const arm = (m) => `<g fill="url(#xg-face)" stroke="${SKIN_LINE}" stroke-width="1.600"><ellipse cx="${m * 58}" cy="114" rx="9.500" ry="11"/><ellipse cx="${m * 49}" cy="113" rx="4" ry="6.500" transform="rotate(${m * 24} ${m * 49} 113)"/></g><path d="M${m * 26},62 Q${m * 54},66 ${m * 67},102 Q${m * 60},111 ${m * 47},109 Q${m * 40},96 ${m * 33},88Z" fill="url(#xg-pyjama)" stroke="${P}" stroke-width="1.800" stroke-linejoin="round"/><path d="M${m * 66},99 Q${m * 58},107 ${m * 47},105" stroke="#FFF1E4" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const dots = [[-20, 84], [17, 92], [-7, 106], [-28, 116], [26, 118], [-52, 86], [52, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#FFF4D2"/>`).join("");
  const mouth = mood === "sad"
    ? `<path d="M-8,35 Q0,27 8,35" fill="none" stroke="#B4544C" stroke-width="3" stroke-linecap="round"/><path d="M-27,26 q-6,10 0,13 q6,-3 0,-13Z" fill="#9BD0EC" stroke="#6FB4D8" stroke-width="1"/>`
    : `<path class="eyes-shut" d="M-8,31 Q0,38 8,31" fill="none" stroke="#B4544C" stroke-width="2.800" stroke-linecap="round"/><g class="eyes-open"><path d="M-9,29 Q0,33 9,29 Q7,40 0,40 Q-7,40 -9,29Z" fill="#C9605A" stroke="#A94D48" stroke-width="1.600" stroke-linejoin="round"/><path d="M-4.500,37.500 Q0,34 4.500,37.500 Q0,41 -4.500,37.500Z" fill="#F29C93"/></g>`; // asleep: a quiet closed smile
  const brow = mood === "sad" ? "M-30,-3 Q-24,-9 -16,-10 M30,-3 Q24,-9 16,-10" : "M-30,-6 Q-24,-11 -17,-9 M30,-6 Q24,-11 17,-9";
  return `${bun(-1)}${bun(1)}<ellipse cy="-2" rx="65" ry="62" fill="url(#xg-hairgirl)" stroke="${H}" stroke-width="1.600"/>
  ${leg(-1)}${leg(1)}<path d="M-22,56 Q-40,64 -43,128 Q0,140 43,128 Q40,64 22,56Z" fill="url(#xg-pyjama)" stroke="${P}" stroke-width="1.800"/>${arm(-1)}${arm(1)}${dots}
  <path d="M0,70 V131" stroke="${P}" stroke-width="1.500" opacity=".6"/><g fill="#FFF8EC" stroke="${P}" stroke-width="1"><circle cx="4" cy="84" r="2.600"/><circle cx="4" cy="101" r="2.600"/><circle cx="4" cy="118" r="2.600"/></g>
  <path d="M-26,58 Q-22,76 -5,74 L0,66 L5,74 Q22,76 26,58Z" fill="#FFF1E4" stroke="${P}" stroke-width="1.600" stroke-linejoin="round"/>
  <g fill="url(#xg-face)" stroke="${SKIN_LINE}" stroke-width="1.600"><circle cx="-57" cy="16" r="9"/><circle cx="57" cy="16" r="9"/></g>
  <path d="M-56,4 Q-56,-46 0,-46 Q56,-46 56,4 Q57,34 34,50 Q18,60 0,60 Q-18,60 -34,50 Q-57,34 -56,4Z" fill="url(#xg-face)" stroke="${SKIN_LINE}" stroke-width="1.600"/>
  <path d="M-61,8 Q-68,-60 0,-63 Q68,-60 61,8 Q53,-2 49,-19 Q42,-13 33,-12 Q34,-18 32,-24 Q20,-12 4,-12 Q7,-18 6,-24 Q-8,-11 -26,-11 Q-23,-17 -24,-23 Q-34,-15 -48,-16 Q-52,-3 -61,8Z" fill="url(#xg-hairgirl)" stroke="${H}" stroke-width="1.600" stroke-linejoin="round"/>
  <path d="M0,-61 Q-3,-44 6,-26 M-10,-59 Q-22,-44 -23,-26 M12,-60 Q28,-46 32,-27 M-24,-54 Q-42,-40 -48,-20 M26,-54 Q44,-40 49,-22" stroke="${H}" stroke-width="1.500" fill="none" stroke-linecap="round" opacity=".45"/>
  <path d="M-38,-41 Q-24,-51 -8,-51 M12,-51 Q24,-49 33,-43" stroke="#B48A74" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".7"/>${tie(-1)}${tie(1)}
  <path d="${brow}" stroke="#7A5442" stroke-width="2.200" fill="none" stroke-linecap="round" opacity=".7"/>${personEyes(23, 11, 1, H)}
  <circle cx="-37" cy="28" r="13" fill="url(#xg-blush)"/><circle cx="37" cy="28" r="13" fill="url(#xg-blush)"/><path d="M-3,22 Q0,25 3,22" stroke="#D98F72" stroke-width="2.200" fill="none" stroke-linecap="round"/>${mouth}`;
}

// Mum, sitting: longer face, smaller eyes, side-parted long hair resting on her shoulders, green top.
// hug=true swaps the lap arm on her right for a shoulder reaching round; draw mumHugArmFine() after the girl.
function mumFine(hug) {
  const H = "#4A3026", T = "#6E9C8B";
  const arm = (m) => `<path d="M${m * 40},84 Q${m * 70},88 ${m * 76},128 Q${m * 78},150 ${m * 40},158 L${m * 24},156 Q${m * 20},146 ${m * 26},142 Q${m * 46},140 ${m * 48},128Z" fill="url(#xg-mumtop)" stroke="${T}" stroke-width="1.800" stroke-linejoin="round"/>`;
  const round = `<path d="M44,80 Q92,84 126,106 L118,138 Q80,134 40,128Z" fill="url(#xg-mumtop)" stroke="${T}" stroke-width="1.800" stroke-linejoin="round"/>`;
  const lock = (m) => `<path d="M${m * 47},-14 Q${m * 70},24 ${m * 62},62 Q${m * 60},88 ${m * 58},106 Q${m * 54},118 ${m * 42},122 Q${m * 47},110 ${m * 40},96 Q${m * 34},78 ${m * 42},52 Q${m * 50},22 ${m * 47},-14Z" fill="url(#xg-hairmum)" stroke="${H}" stroke-width="1.600" stroke-linejoin="round"/><path d="M${m * 56},16 Q${m * 60},44 ${m * 51},68 Q${m * 47},84 ${m * 54},100 M${m * 50},30 Q${m * 52},50 ${m * 44},70 Q${m * 40},84 ${m * 45},96" stroke="${H}" stroke-width="1.500" fill="none" stroke-linecap="round" opacity=".45"/><path d="M${m * 60},34 Q${m * 61},50 ${m * 57},64" stroke="#C09A82" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>`;
  return `<path d="M-60,-6 Q-64,-70 0,-72 Q64,-70 60,-6 Q66,50 52,92 H-52 Q-66,50 -60,-6Z" fill="url(#xg-hairmum)" stroke="${H}" stroke-width="1.600"/>
  <g stroke="#5F7194" stroke-width="1.800" stroke-linejoin="round"><path d="M46,136 Q92,136 95,158 Q95,176 70,177 L-24,177 Q-34,170 -22,163 L30,156Z" fill="#7185A8"/><g fill="url(#xg-face)" stroke="${SKIN_LINE}" stroke-width="1.600"><ellipse cx="-34" cy="172" rx="14" ry="7"/><ellipse cx="38" cy="173" rx="14" ry="7"/></g><path d="M-46,136 Q-92,136 -95,158 Q-95,176 -70,177 L22,178 Q34,171 22,163 L-30,156Z" fill="#7C8FB0"/></g><path d="M-78,152 Q-62,146 -48,152 M-60,168 Q-30,164 2,170 M78,152 Q64,147 52,152" stroke="#5F7194" stroke-width="1.500" fill="none" stroke-linecap="round" opacity=".55"/>
  <path d="M-20,74 Q-46,78 -54,92 Q-48,120 -52,150 Q0,162 52,150 Q48,120 54,92 Q46,78 20,74Z" fill="url(#xg-mumtop)" stroke="${T}" stroke-width="1.800"/>
  <path d="M-14,50 V74 Q-14,90 0,91 Q14,90 14,74 V50Z" fill="#F9D3BA"/><path d="M-14,60 Q0,72 14,60 V54 H-14Z" fill="#E5A98A" opacity=".45"/><path d="M-20,74 Q-17,94 0,95 Q17,94 20,74" stroke="#E4F1EA" stroke-width="5" fill="none" stroke-linecap="round"/>
  ${arm(-1)}${hug ? round : arm(1)}<g fill="url(#xg-face)" stroke="${SKIN_LINE}" stroke-width="1.600"><path d="M27,142 Q10,140 0,147 Q-4,154 4,158 Q18,160 28,156Z"/><path d="M-27,142 Q-8,138 8,144 Q15,147 13,151 Q12,156 4,157 Q-14,161 -28,156Z"/><path d="M12,148.500 Q4,148 -3,147 M10,153.500 Q3,153 -3,152" fill="none" stroke-width="1.300" stroke-linecap="round"/></g>
  <path d="M-51,0 Q-50,-54 0,-54 Q50,-54 51,0 Q50,30 27,53 Q13,65 0,65 Q-13,65 -27,53 Q-50,30 -51,0Z" fill="url(#xg-face)" stroke="${SKIN_LINE}" stroke-width="1.600"/>
  ${lock(-1)}${lock(1)}
  <path d="M-57,14 Q-68,-68 2,-71 Q68,-68 57,14 Q53,-14 38,-28 Q24,-38 14,-52 Q0,-24 -30,-16 Q-50,-10 -57,14Z" fill="url(#xg-hairmum)" stroke="${H}" stroke-width="1.600" stroke-linejoin="round"/>
  <path d="M14,-55 Q2,-32 -28,-22 M9,-61 Q-10,-40 -42,-24 M-2,-66 Q-32,-54 -52,-20 M20,-58 Q30,-42 46,-28 M26,-62 Q46,-48 54,-18" stroke="${H}" stroke-width="1.500" fill="none" stroke-linecap="round" opacity=".45"/><path d="M-42,-42 Q-28,-55 -10,-58 M32,-54 Q42,-47 47,-38" stroke="#C09A82" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".7"/>
  <path d="M-29,-9 Q-22,-14 -13,-11 M29,-9 Q22,-14 13,-11" stroke="#7A5442" stroke-width="2.200" fill="none" stroke-linecap="round" opacity=".75"/>${personEyes(21, 7, 0.88, H)}
  <circle cx="-33" cy="25" r="12" fill="url(#xg-blush)"/><circle cx="33" cy="25" r="12" fill="url(#xg-blush)"/><path d="M-3.500,20 Q0,23.500 3.500,20" stroke="#D98F72" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M-12,34 Q0,45 12,34" stroke="#B4544C" stroke-width="3" fill="none" stroke-linecap="round"/>`;
}

// The hugging arm, in mum's local coordinates; goes after the girl so it wraps in front of her.
function mumHugArmFine() {
  return `<path d="M40,76 Q80,76 116,88 Q146,96 162,104 Q176,114 168,128 Q158,140 140,134 Q108,124 82,122 Q56,120 34,124Z" fill="url(#xg-mumtop)" stroke="#6E9C8B" stroke-width="1.800" stroke-linejoin="round"/><path d="M166,110 Q171,119 166,128" stroke="#E4F1EA" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="url(#xg-face)" stroke="${SKIN_LINE}" stroke-width="1.600"><ellipse cx="173" cy="119" rx="14" ry="10.5" transform="rotate(36 173 119)"/></g>`;
}

// -- Cat ----------------------------------------------------------------------
// The kitten. Proportions and lockdown numbers come from fine.js: head 231
// hairs / body 119 / arm 25, edge step 0.63. D = outline, L = highlight.
function catFine(k = 1) {
  const R = seeded(20261225);
  const D = "#B96F2D", L = "#FFE3BC";
  const ear = (m) => `<g transform="scale(${m},1)"><path d="M-60,-28 Q-62,-66 -50,-84 Q-30,-72 -14,-54Z" fill="url(#xg-fur)" stroke="${D}" stroke-width="2" stroke-linejoin="round"/><path d="M-50,-40 Q-52,-62 -46,-70 Q-34,-62 -25,-52Z" fill="#F3AFA2"/><path d="M-44,-38 q-3,-12 -1,-20 M-38,-42 q-2,-10 1,-14 M-32,-46 q0,-6 3,-8" stroke="#FFF3E0" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
  const eyeOpen = (x) => `<ellipse cx="${x}" cy="-3" rx="11" ry="12.5" fill="url(#xg-iris)"/><circle cx="${x + 4}" cy="-8" r="4" fill="#fff"/><circle cx="${x - 4}" cy="2" r="1.8" fill="#fff" opacity=".8"/>${lidLine(x, -3, 11, 12.5, "#5A371F", 3)}`;
  const eyeShut = (x) => `<path d="M${x - 13},-3 q13,11 26,0 M${x - 9},2 l-3,4 M${x},4.5 v5 M${x + 9},2 l3,4" stroke="#5A371F" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const stripes = `<g fill="none" stroke="#C4752F" stroke-linecap="round" opacity=".8"><path d="M0,-56 q2,12 0,20 M-15,-53 q3,9 2,15 M15,-53 q-3,9 -2,15" stroke-width="5.5"/><path d="M-63,-6 q10,1 15,5 M-64,8 q9,-1 14,2 M63,-6 q-10,1 -15,5 M64,8 q-9,-1 -14,2" stroke-width="4"/></g>`;
  return `<path d="M44,138 Q106,136 95,102 Q91,88 81,95 Q84,118 40,120Z" fill="url(#xg-fur)" stroke="${D}" stroke-width="2"/>
  ${furry(0, 100, 52, 56, "xg-fur", D, L, R, Math.round(119 * k))}<ellipse cy="110" rx="31" ry="38" fill="url(#xg-cream)"/><path d="M-14,84 q3,7 7,8 M2,80 q2,8 7,9 M-8,100 q3,7 7,8 M12,98 q2,7 5,8 M-18,112 q3,6 6,7" stroke="#E3BE90" stroke-width="2" fill="none" stroke-linecap="round"/>
  ${furry(-48, 92, 14, 29, "xg-fur", D, L, R, Math.round(25 * k), 20)}${furry(48, 92, 14, 29, "xg-fur", D, L, R, Math.round(25 * k), -20)}
  ${[-33, 33].map((x) => `<ellipse cx="${x}" cy="150" rx="25" ry="16" fill="url(#xg-cream)" stroke="#D9A874" stroke-width="2"/><g fill="#EFA79A"><ellipse cx="${x}" cy="153" rx="8" ry="6"/><circle cx="${x - 11}" cy="145" r="3.4"/><circle cx="${x}" cy="142" r="3.4"/><circle cx="${x + 11}" cy="145" r="3.4"/></g>`).join("")}
  <ellipse cy="55" rx="40" ry="9" fill="#9C5A25" opacity=".25"/>${ear(1)}${ear(-1)}${furry(0, 0, 67, 58, "xg-fur", D, L, R, Math.round(231 * k))}
  <ellipse cx="-13" cy="22" rx="20" ry="16" fill="url(#xg-cream)"/><ellipse cx="13" cy="22" rx="20" ry="16" fill="url(#xg-cream)"/>${stripes}
  <g class="eyes-open">${eyeOpen(-26)}${eyeOpen(26)}</g><g class="eyes-shut">${eyeShut(-26)}${eyeShut(26)}</g>
  <circle cx="-43" cy="17" r="17" fill="url(#xg-blush)"/><circle cx="43" cy="17" r="17" fill="url(#xg-blush)"/>
  <path d="M-8,9 Q0,5 8,9 Q5,18 0,18 Q-5,18 -8,9Z" fill="#E3736D"/><path d="M-4,10 q4,-2 7,0" stroke="#fff" stroke-width="2" opacity=".7" fill="none" stroke-linecap="round"/>
  <path d="M0,18 v5 M-13,24 q6,8 13,0 q7,8 13,0" stroke="#7A4526" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g stroke="#FFF8EC" stroke-width="2" fill="none" stroke-linecap="round" opacity=".9"><path d="M-27,20 q-28,-7 -50,-3 M-27,26 q-26,2 -46,10 M27,20 q28,-7 50,-3 M27,26 q26,2 46,10"/></g>`;
}

// -- Animals --------------------------------------------------------------------
// The rest of the cast. Same origin (face centre), same sitting footprint and
// the same eye language as catFine(): the lid follows the top of the iris so
// nobody looks cross. Each owns a fixed seed and the same lock-down hair counts.
// Furry ones use furry() (bear, duck); frog and owl are smooth / feathered.

// Bear: light honey short fur, round ears, cream muzzle and tummy. The earlier
// draft was too dark with a heavy lid; this follows the light row of bears.png.
function bearFine(k = 1) {
  const R = seeded(20261231);
  const D = "#AD7E4E", L = "#FFEBC8";
  const ear = (m) => `<g transform="scale(${m},1)"><circle cx="-50" cy="-44" r="21" fill="url(#xg-bearfur)" stroke="${D}" stroke-width="2"/><circle cx="-50" cy="-44" r="11.5" fill="url(#xg-bearbelly)"/><path d="M-58,-51 q4,-5 9,-6" stroke="#FFF4DE" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".85"/></g>`;
  const eyeOpen = (x) => `<ellipse cx="${x}" cy="-4" rx="10" ry="11.5" fill="url(#xg-iris)"/><circle cx="${x + 3.6}" cy="-8.5" r="3.7" fill="#fff"/><circle cx="${x - 3.6}" cy="1.4" r="1.7" fill="#fff" opacity=".8"/>${lidLine(x, -4, 10, 11.5, "#7A5230", 2.4)}`;
  const eyeShut = (x) => `<path d="M${x - 12},-4 q12,10.5 24,0 M${x - 8},1 l-2.4,3.6 M${x},3.6 v4.4 M${x + 8},1 l2.4,3.6" stroke="#7A5230" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  return `${furry(0, 100, 53, 56, "xg-bearfur", D, L, R, Math.round(119 * k))}<ellipse cy="110" rx="33" ry="39" fill="url(#xg-bearbelly)"/><path d="M-14,84 q3,7 7,8 M3,80 q2,8 7,9 M-8,100 q3,7 7,8 M12,98 q2,7 5,8 M-18,112 q3,6 6,7" stroke="#D8B282" stroke-width="2" fill="none" stroke-linecap="round"/>
  ${furry(-48, 92, 14, 28, "xg-bearfur", D, L, R, Math.round(25 * k), 18)}${furry(48, 92, 14, 28, "xg-bearfur", D, L, R, Math.round(25 * k), -18)}
  ${[-34, 34].map((x) => `<ellipse cx="${x}" cy="150" rx="25" ry="16" fill="url(#xg-bearfur)" stroke="${D}" stroke-width="2"/><g fill="#C98A5E"><ellipse cx="${x}" cy="154" rx="8.5" ry="6"/><circle cx="${x - 12}" cy="145.5" r="3.2"/><circle cx="${x}" cy="142.5" r="3.2"/><circle cx="${x + 12}" cy="145.5" r="3.2"/></g>`).join("")}
  <ellipse cy="55" rx="42" ry="9.5" fill="#A9794A" opacity=".2"/>${ear(-1)}${ear(1)}${furry(0, 0, 68, 58, "xg-bearfur", D, L, R, Math.round(231 * k))}
  <ellipse cy="24" rx="32" ry="24" fill="url(#xg-bearbelly)"/><path d="M-22,14 q-3,4 -2,8 M22,14 q3,4 2,8 M-16,34 q2,4 6,5 M16,34 q-2,4 -6,5" stroke="#CBA476" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".5"/>
  <g class="eyes-open">${eyeOpen(-26)}${eyeOpen(26)}</g><g class="eyes-shut">${eyeShut(-26)}${eyeShut(26)}</g>
  <circle cx="-44" cy="18" r="15" fill="url(#xg-blush)"/><circle cx="44" cy="18" r="15" fill="url(#xg-blush)"/>
  <path d="M-10,10 Q0,6 10,10 Q9,19 0,21 Q-9,19 -10,10Z" fill="#6B4630"/><path d="M-5,11 q4,-2 7,0" stroke="#fff" stroke-width="2" opacity=".55" fill="none" stroke-linecap="round"/>
  <path d="M0,21 v5 M-13,28 q6.5,8 13,0 q6.5,8 13,0" stroke="#7A5230" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
}

// Frog: smooth skin, no fur. Soft highlights and a few scattered pale spots
// separate it from the meadow; the eyes bulge on top of the head.
function frogFine() {
  const R = seeded(20261232);
  const D = "#6E9E58", L = "#E8F7CE";
  const bump = (m) => `<circle cx="${m * 36}" cy="-46" r="21" fill="url(#xg-frogskin)" stroke="${D}" stroke-width="2"/><path d="M${m * 49},-58 q-4,-6 -10,-7" stroke="${L}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>`;
  const eyeOpen = (m) => `<ellipse cx="${m * 36}" cy="-44" rx="9.5" ry="11" fill="url(#xg-iris)"/><circle cx="${m * 36 + 3.4}" cy="-48.5" r="3.5" fill="#fff"/><circle cx="${m * 36 - 3.2}" cy="-40" r="1.6" fill="#fff" opacity=".8"/>${lidLine(m * 36, -44, 9.5, 11, "#5F8E4C", 2.6)}`;
  const eyeShut = (m) => `<path d="M${m * 36 - 11},-45 q11,10 22,0" stroke="#5F8E4C" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  let spots = "";
  const s = [[-44, 18], [-22, -18], [4, 24], [30, -14], [46, 20], [-10, 36], [24, 34]];
  for (const [x, y] of s) {
    const px = x + (R() - 0.5) * 8, py = y + (R() - 0.5) * 5;
    spots += `<ellipse cx="${num(px)}" cy="${num(py)}" rx="${num(3.4 + R() * 1.8)}" ry="${num(2.4 + R() * 1.2)}" fill="#EDF8D2" opacity=".42"/>`;
  }
  return `<ellipse cx="-50" cy="96" rx="15" ry="27" transform="rotate(18 -50 96)" fill="url(#xg-frogskin)" stroke="${D}" stroke-width="2"/><ellipse cx="50" cy="96" rx="15" ry="27" transform="rotate(-18 50 96)" fill="url(#xg-frogskin)" stroke="${D}" stroke-width="2"/>
  <ellipse cy="101" rx="53" ry="56" fill="url(#xg-frogskin)" stroke="${D}" stroke-width="2"/><ellipse cy="110" rx="32" ry="38" fill="url(#xg-frogbelly)"/><path d="M-40,120 q10,26 40,30 q30,-4 40,-30" stroke="#CBE0AC" stroke-width="2" fill="none" stroke-linecap="round" opacity=".65"/>
  ${[-34, 34].map((x) => `<ellipse cx="${x}" cy="150" rx="24" ry="15" fill="url(#xg-frogskin)" stroke="${D}" stroke-width="2"/><path d="M${x - 9},149 q9,-3 18,0" stroke="${L}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".5"/>`).join("")}
  ${bump(-1)}${bump(1)}<ellipse cy="0" rx="66" ry="55" fill="url(#xg-frogskin)" stroke="${D}" stroke-width="2"/>
  <path d="M-42,-30 Q-28,-44 -6,-45" stroke="${L}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".45"/>${spots}
  <g class="eyes-open">${eyeOpen(-1)}${eyeOpen(1)}</g><g class="eyes-shut">${eyeShut(-1)}${eyeShut(1)}</g>
  <circle cx="-46" cy="16" r="15" fill="url(#xg-blush)"/><circle cx="46" cy="16" r="15" fill="url(#xg-blush)"/>
  <path d="M-24,22 Q0,40 24,22" stroke="#4E7A42" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="-7" cy="19" r="1.5" fill="#4E7A42"/><circle cx="7" cy="19" r="1.5" fill="#4E7A42"/>`;
}

// Owl: one plump egg silhouette with small ear tufts, big pale eye discs
// side by side, a round belly of layered scalloped feathers (not fur), wings
// out to the sides with feathered tips, and orange feet. Shape follows the
// user's reference; palette stays in the set.
function owlFine() {
  const R = seeded(20261233);
  const D = "#8A6648", L = "#F0D5B2";
  let chest = "";
  const rows = [[32, 30, 3], [50, 32, 3], [68, 30, 3], [86, 24, 2], [103, 14, 1]];
  for (const [y, half, n] of rows) {
    const step = (half * 2) / n;
    for (let i = 0; i < n; i++) {
      const x = -half + (i + 0.5) * step;
      chest += `M${num(x - step / 2)},${y} q${num(step / 2)},13 ${num(step)},0`;
    }
  }
  const wing = (m) => `<g transform="scale(${m},1.15) translate(0,10)"><path d="M50,14 Q86,18 104,48 Q104,64 94,62 Q98,80 84,78 Q76,92 66,84 Q60,96 50,88 Q44,60 50,14Z" fill="url(#xg-owl)" stroke="${D}" stroke-width="2" stroke-linejoin="round"/><path d="M58,34 Q80,40 94,54 M56,52 Q74,58 86,68 M54,70 Q66,76 74,80" stroke="#9A7450" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".5"/></g>`;
  const eyeOpen = (x) => `<ellipse cx="${x}" cy="-18" rx="10" ry="11.5" fill="url(#xg-iris)"/><circle cx="${x + 3.6}" cy="-22.5" r="3.7" fill="#fff"/><circle cx="${x - 3.6}" cy="-11.6" r="1.6" fill="#fff" opacity=".85"/>${lidLine(x, -18, 10, 11.5, "#6B4A30", 2.4)}`;
  const eyeShut = (x) => `<path d="M${x - 12.5},-17 q12.5,10.5 25,0" stroke="#6B4A30" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  const foot = (m) => `<g transform="translate(${m * 24},30)"><path d="M-9,72 Q-17,78 -13,88 Q-9,94 -4,89 Q0,98 5,92 Q10,98 14,90 Q20,94 22,86 Q23,76 9,72Z" fill="#F0A143" stroke="#C97A25" stroke-width="2" stroke-linejoin="round"/></g>`;
  return `${wing(-1)}${wing(1)}${foot(-1)}${foot(1)}
  <path d="M-40,-44 L-46,-72 Q-32,-66 -22,-54Z M40,-44 L46,-72 Q32,-66 22,-54Z" fill="url(#xg-owl)" stroke="${D}" stroke-width="2" stroke-linejoin="round"/>
  <ellipse cy="36" rx="60" ry="78" fill="url(#xg-owl)" stroke="${D}" stroke-width="2"/>
  <ellipse cy="64" rx="44" ry="46" fill="url(#xg-owlbelly)" stroke="#CBA87F" stroke-width="1.8"/>
  <path d="${chest}" fill="none" stroke="#B08A62" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
  <ellipse cx="-28" cy="-16" rx="28" ry="29" fill="url(#xg-owlbelly)" stroke="#CBA87F" stroke-width="5"/><ellipse cx="28" cy="-16" rx="28" ry="29" fill="url(#xg-owlbelly)" stroke="#CBA87F" stroke-width="5"/>
  <g class="eyes-open">${eyeOpen(-28)}${eyeOpen(28)}</g><g class="eyes-shut">${eyeShut(-28)}${eyeShut(28)}</g>
  <circle cx="-56" cy="16" r="11" fill="url(#xg-blush)"/><circle cx="56" cy="16" r="11" fill="url(#xg-blush)"/>
  <path d="M0,-4 L10,6 L0,16 L-10,6Z" fill="#F0A143" stroke="#C97A25" stroke-width="2" stroke-linejoin="round"/>
  <path d="M0,16 v3 M-9,24 q9,7 18,0" stroke="#8A6648" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
}

// Duck: pale yellow fluffy down, flat orange bill, little tuft on top. Down is
// the same furry() treatment in a much lighter, softer palette.
function duckFine(k = 1) {
  const R = seeded(20261234);
  const D = "#D9A84A", L = "#FFFBD6";
  const tuft = `<path d="M-10,-56 Q-20,-82 -2,-86 Q-4,-72 6,-56Z M4,-56 Q14,-78 26,-70 Q16,-68 14,-54Z" fill="url(#xg-duck)" stroke="${D}" stroke-width="2" stroke-linejoin="round"/>`;
  const eyeOpen = (x) => `<ellipse cx="${x}" cy="-4" rx="9.5" ry="11" fill="url(#xg-iris)"/><circle cx="${x + 3.4}" cy="-8.5" r="3.4" fill="#fff"/><circle cx="${x - 3.2}" cy="1" r="1.6" fill="#fff" opacity=".8"/>${lidLine(x, -4, 9.5, 11, "#8A6A2E", 2.5)}`;
  const eyeShut = (x) => `<path d="M${x - 11.5},-5 q11.5,10 23,0" stroke="#8A6A2E" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  return `<path d="M38,128 Q76,124 70,96 Q66,84 58,90 Q62,110 34,116Z" fill="url(#xg-duck)" stroke="${D}" stroke-width="2"/>
  ${furry(0, 102, 52, 55, "xg-duck", D, L, R, Math.round(119 * k))}<ellipse cy="110" rx="31" ry="36" fill="url(#xg-duckbelly)"/>
  ${furry(-46, 94, 13, 25, "xg-duck", D, L, R, Math.round(25 * k), 22)}${furry(46, 94, 13, 25, "xg-duck", D, L, R, Math.round(25 * k), -22)}
  ${[-30, 30].map((x) => `<g transform="translate(${x},152)"><path d="M-23,0 Q-25,-10 -11,-9 Q0,-12 11,-9 Q25,-10 23,0 Q23,10 0,10 Q-23,10 -23,0Z" fill="#F3A94C" stroke="#D9862E" stroke-width="2"/><path d="M-12,2 v5 M0,3 v5 M12,2 v5" stroke="#D9862E" stroke-width="2" stroke-linecap="round"/></g>`).join("")}
  ${tuft}${furry(0, 0, 63, 55, "xg-duck", D, L, R, Math.round(231 * k))}
  <g class="eyes-open">${eyeOpen(-25)}${eyeOpen(25)}</g><g class="eyes-shut">${eyeShut(-25)}${eyeShut(25)}</g>
  <circle cx="-42" cy="14" r="15" fill="url(#xg-blush)"/><circle cx="42" cy="14" r="15" fill="url(#xg-blush)"/>
  <path d="M-22,20 Q-24,12 -8,11 L0,14 L8,11 Q24,12 22,20 Q24,30 0,31 Q-24,30 -22,20Z" fill="#F3A94C" stroke="#D9862E" stroke-width="2" stroke-linejoin="round"/><path d="M-14,21 Q0,16 14,21" stroke="#D9862E" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-7,21 q3,-1.6 6,0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".5"/>`;
}
