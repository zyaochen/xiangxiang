// Hand-drawn SVG parts shared by every little book. Scene canvas is 800 x 560.
const LINE = "#6B4A36";

const OPEN_EYES = `<g class="eyes-open" fill="#3E2A20"><circle cx="-24" cy="-4" r="7"/><circle cx="24" cy="-4" r="7"/><g fill="#fff"><circle cx="-21.5" cy="-7" r="2.4"/><circle cx="26.500" cy="-7" r="2.4"/></g></g>`;
const SHUT_EYES = `<g class="eyes-shut" fill="none" stroke="#3E2A20" stroke-width="4" stroke-linecap="round"><path d="M-33,-4 q9,8 18,0"/><path d="M15,-4 q9,8 18,0"/></g>`;
const CHEEKS = `<g fill="#F59C93" opacity=".55"><ellipse cx="-39" cy="13" rx="11" ry="7.500"/><ellipse cx="39" cy="13" rx="11" ry="7.500"/></g>`;
const SMILE = `<path d="M-9,15 q4.500,7 9,0 q4.500,7 9,0" fill="none" stroke="${LINE}" stroke-width="3.500" stroke-linecap="round"/>`;

const KINDS = {
  bear: {
    fur: "#C99364",
    belly: "#F0D3AE",
    ears: `<g fill="#C99364"><circle cx="-46" cy="-46" r="21"/><circle cx="46" cy="-46" r="21"/></g><g fill="#F0D3AE"><circle cx="-46" cy="-46" r="11"/><circle cx="46" cy="-46" r="11"/></g>`,
    face: `<ellipse cy="15" rx="23" ry="17" fill="#F0D3AE"/><ellipse cy="7" rx="8" ry="6" fill="${LINE}"/>${SMILE}`,
  },
  bunny: {
    fur: "#FBF1E6",
    belly: "#FFFFFF",
    ears: `<g fill="#FBF1E6" stroke="#E5CDB6" stroke-width="3"><ellipse cx="-27" cy="-92" rx="17" ry="47" transform="rotate(-8 -27 -92)"/><ellipse cx="27" cy="-92" rx="17" ry="47" transform="rotate(8 27 -92)"/></g><g fill="#F8C4BC"><ellipse cx="-27" cy="-90" rx="8" ry="32" transform="rotate(-8 -27 -90)"/><ellipse cx="27" cy="-90" rx="8" ry="32" transform="rotate(8 27 -90)"/></g>`,
    face: `<ellipse cy="8" rx="6" ry="4.500" fill="#EC8F88"/>${SMILE}`,
  },
  cat: {
    fur: "#F4B66E",
    belly: "#FFF0DA",
    ears: `<g fill="#F4B66E" stroke="#F4B66E" stroke-width="8" stroke-linejoin="round"><path d="M-56,-32 L-50,-76 L-18,-54Z"/><path d="M56,-32 L50,-76 L18,-54Z"/></g><g fill="#F9CFC0"><path d="M-48,-44 L-45,-65 L-30,-53Z"/><path d="M48,-44 L45,-65 L30,-53Z"/></g>`,
    face: `<g stroke="#D98F45" stroke-width="6" stroke-linecap="round"><path d="M0,-58 v15"/><path d="M-15,-55 v10"/><path d="M15,-55 v10"/></g><g stroke="${LINE}" stroke-width="2.500" stroke-linecap="round" opacity=".55"><path d="M-50,6 h-24"/><path d="M-50,17 l-22,5"/><path d="M50,6 h24"/><path d="M50,17 l22,5"/></g><ellipse cy="8" rx="6" ry="4.500" fill="#E58079"/>${SMILE}`,
  },
  frog: {
    fur: "#93C47A",
    belly: "#E3F2CF",
    ears: `<g fill="#93C47A"><circle cx="-29" cy="-50" r="21"/><circle cx="29" cy="-50" r="21"/></g>`,
    face: `<path d="M-25,14 q25,22 50,0" fill="none" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/>`,
    eyeLift: -45,
  },
  owl: {
    fur: "#A98A74",
    belly: "#F1DFC8",
    ears: `<g fill="#A98A74"><path d="M-58,-26 L-58,-74 L-20,-54Z"/><path d="M58,-26 L58,-74 L20,-54Z"/></g>`,
    face: `<g fill="#FFF7E9"><circle cx="-24" cy="-4" r="24"/><circle cx="24" cy="-4" r="24"/></g><path d="M-8,11 h16 l-8,14Z" fill="#F0A143"/>`,
  },
  duck: {
    fur: "#FBDD74",
    belly: "#FFF2BE",
    ears: `<path d="M-4,-62 q-8,-24 8,-26 q-4,12 4,24Z" fill="#FBDD74"/>`,
    face: `<ellipse cy="14" rx="19" ry="9" fill="#F0A143"/><path d="M-17,14 q17,6 34,0" fill="none" stroke="#C97A25" stroke-width="2.500"/>`,
  },
};

const at = (x, y, s, inner) => `<g transform="translate(${x},${y}) scale(${s})">${inner}</g>`;

function eyes(kind, extra) {
  return `<g transform="translate(0,${KINDS[kind] && KINDS[kind].eyeLift ? KINDS[kind].eyeLift : 0})"${extra || ""}>${OPEN_EYES}${SHUT_EYES}</g>`;
}

// A plush animal sitting at (x, y); (0, 0) is the middle of the face.
function animal(kind, x, y, s) {
  const k = KINDS[kind];
  return at(x, y, s, `
    <g fill="${k.fur}"><ellipse cx="-34" cy="150" rx="25" ry="15"/><ellipse cx="34" cy="150" rx="25" ry="15"/>
    <ellipse cy="102" rx="54" ry="54"/><ellipse cx="-52" cy="88" rx="14" ry="27" transform="rotate(24 -52 88)"/><ellipse cx="52" cy="88" rx="14" ry="27" transform="rotate(-24 52 88)"/></g>
    <ellipse cy="108" rx="33" ry="37" fill="${k.belly}"/>
    ${k.ears}<ellipse rx="67" ry="59" fill="${k.fur}"/>
    ${kind === "owl" ? k.face + eyes(kind) : eyes(kind) + k.face}${CHEEKS}`);
}

// Xiangxiang: two little buns, star pyjamas. mood: "happy" | "sad"
function girl(x, y, s, mood) {
  const mouth = mood === "sad"
    ? `<path d="M-10,26 q10,-10 20,0" fill="none" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/><path d="M-30,12 q-7,12 0,15 q7,-3 0,-15Z" fill="#8CC7E8"/>`
    : `<path d="M-11,17 q11,14 22,0Z" fill="#D9695F" stroke="${LINE}" stroke-width="2.500" stroke-linejoin="round"/>`;
  return at(x, y, s, `
    <g fill="#4B342B"><circle cx="-52" cy="-52" r="23"/><circle cx="52" cy="-52" r="23"/><circle r="69"/></g>
    <g fill="#F28C82"><circle cx="-42" cy="-41" r="8"/><circle cx="42" cy="-41" r="8"/></g>
    <g fill="#FFE1CB"><ellipse cx="-22" cy="153" rx="17" ry="11"/><ellipse cx="22" cy="153" rx="17" ry="11"/><circle cx="-60" cy="104" r="12"/><circle cx="60" cy="104" r="12"/></g>
    <path d="M-36,58 Q-64,72 -66,98 L-50,108 L-42,96 L-46,148 H46 L42,96 L50,108 L66,98 Q64,72 36,58Z" fill="#F9B8AE"/>
    <g fill="#FFF4D2"><circle cx="-18" cy="88" r="5"/><circle cx="16" cy="100" r="5"/><circle cx="-12" cy="124" r="5"/><circle cx="26" cy="132" r="5"/></g>
    <ellipse cy="8" rx="58" ry="53" fill="#FFE1CB"/>
    <path d="M-60,2 Q-56,-54 0,-56 Q56,-54 60,2 Q42,-14 34,-32 Q8,-14 -30,-24 Q-42,-10 -60,2Z" fill="#4B342B"/>
    ${at(0, 8, 1, OPEN_EYES + SHUT_EYES)}${mouth}${CHEEKS}`);
}

function mum(x, y, s) {
  return at(x, y, s, `
    <path d="M-72,0 Q-76,-74 0,-76 Q76,-74 72,0 Q82,62 58,88 H-58 Q-82,62 -72,0Z" fill="#5E4033"/>
    <path d="M-78,128 Q-108,172 -76,174 H76 Q108,172 78,128Z" fill="#7FA99A"/>
    <path d="M-40,62 Q-80,78 -84,150 H84 Q80,78 40,62Z" fill="#A9CDBE"/>
    <path d="M-16,52 h32 v18 q-16,14 -32,0Z" fill="#F8D3BA"/>
    <ellipse cy="8" rx="56" ry="54" fill="#FFE1CB"/>
    <path d="M-58,6 Q-58,-56 6,-58 Q58,-54 58,6 Q50,-22 18,-36 Q-14,-10 -58,6Z" fill="#5E4033"/>
    ${at(0, 8, 1, OPEN_EYES + SHUT_EYES)}<path d="M-13,22 q13,12 26,0" fill="none" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/>${CHEEKS}`);
}

const STAR = "M0,-10 L2.900,-3.200 L10,-3 L4.500,1.700 L6.300,9 L0,5 L-6.300,9 L-4.500,1.700 L-10,-3 L-2.900,-3.200Z";
const star = (x, y, s) => at(x, y, s, `<path class="twinkle" d="${STAR}" fill="#FFE08A" stroke="#FFE08A" stroke-width="3" stroke-linejoin="round"/>`);
const heart = (x, y, s, c) => at(x, y, s, `<path d="M0,16 C-34,-6 -18,-30 0,-14 C18,-30 34,-6 0,16Z" fill="${c || "url(#xg-heart)"}" stroke="${c ? "none" : "#C45D54"}" stroke-width="${c ? "0" : "1.4"}" stroke-linejoin="round"/>${c ? "" : '<ellipse cx="-10" cy="-10" rx="5.5" ry="3.2" transform="rotate(-24 -10 -10)" fill="#FFF8F5" opacity="0.62"/>'}`);
const flower = (x, y, s, c) => at(x, y, s, `<g fill="${c}"><circle cy="-11" r="9"/><circle cx="10.500" cy="-3" r="9"/><circle cx="6.500" cy="9" r="9"/><circle cx="-6.500" cy="9" r="9"/><circle cx="-10.500" cy="-3" r="9"/></g><circle r="7" fill="#FFE08A"/>`);
const moon = (x, y, s) => at(x, y, s, `<circle r="92" fill="#FFF0B8" opacity=".16"/><circle r="66" fill="#FFE9A6"/>${at(0, 4, 0.9, OPEN_EYES + SHUT_EYES)}<path d="M-12,22 q12,11 24,0" fill="none" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/>${CHEEKS}`);
const blanket = (x, y, w, h, c) => `<g class="blanket"><rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="30" fill="${c}"/><rect x="${x - w / 2}" y="${y}" width="${w}" height="26" rx="13" fill="#FFF8EA"/>${heart(x - w / 4, y + h * 0.6, 0.8, "#FFF8EA")}${heart(x, y + h * 0.6, 0.8, "#FFF8EA")}${heart(x + w / 4, y + h * 0.6, 0.8, "#FFF8EA")}</g>`;
const cushion = (x, y, w, c) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.2}" fill="${c}"/>`;

const nightSky = (ground) => `<rect width="800" height="560" fill="#3C4A74"/><rect y="250" width="800" height="310" fill="#4F5D8A" opacity=".55"/>${star(90, 80, 1.3)}${star(210, 150, 0.8)}${star(330, 60, 1)}${star(480, 120, 0.8)}${star(720, 210, 1.1)}<path d="M0,430 Q200,370 420,420 T800,400 V560 H0Z" fill="${ground || "#5E7C74"}"/>`;
const nightRoom = `<rect width="800" height="560" fill="#5A5F86"/><rect y="440" width="800" height="120" fill="#7C6A72"/><rect x="60" y="60" width="190" height="180" rx="20" fill="#35426B" stroke="#E9D3B4" stroke-width="12"/>${star(110, 110, 1)}${star(200, 180, 0.8)}<circle cx="190" cy="115" r="24" fill="#FFE9A6"/><ellipse cx="400" cy="500" rx="330" ry="38" fill="#C98F88" opacity=".6"/>`;
const meadow = `<rect width="800" height="560" fill="#DDF0F2"/><g fill="#fff" opacity=".9"><ellipse cx="150" cy="95" rx="62" ry="24"/><ellipse cx="185" cy="78" rx="38" ry="26"/><ellipse cx="620" cy="120" rx="56" ry="20"/></g><path d="M0,360 Q220,300 440,350 T800,330 V560 H0Z" fill="#CBE3AF"/><path d="M0,440 Q260,400 520,440 T800,430 V560 H0Z" fill="#B7D79A"/>${flower(80, 490, 0.9, "#F7B7AE")}${flower(700, 500, 1, "#fff")}${flower(620, 465, 0.7, "#F7D07A")}`;
const dayRoom = `<rect width="800" height="560" fill="#FDEBD3"/><rect y="430" width="800" height="130" fill="#EBCFA9"/><rect x="560" y="55" width="180" height="170" rx="20" fill="#CDE9EF" stroke="#fff" stroke-width="12"/><circle cx="690" cy="110" r="26" fill="#FBD36B"/>${heart(110, 110, 1.1, "#F9CDBD")}${heart(190, 170, 0.7, "#F9CDBD")}<ellipse cx="400" cy="495" rx="320" ry="40" fill="#F5B9A6" opacity=".55"/>`;
