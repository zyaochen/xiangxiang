// Extra hand-crafted warm SVG art pieces for Books 4–9 of "想想的小小绘本".
// Matches the exact warm-brown ink (#6B4A36), soft paper tones and toddler-friendly
// rounded geometry of art.js & fine.js.

function sparkle(x, y, s = 1, c = "#FFE08A") {
  return `<g transform="translate(${x},${y}) scale(${s})"><path class="twinkle" d="M0,-18 Q2,-2 18,0 Q2,2 0,18 Q-2,2 -18,0 Q-2,-2 0,-18Z" fill="${c}" stroke="#E6B64B" stroke-width="1.6" stroke-linejoin="round"/></g>`;
}

// ---------- Book 4: 刷牙洗澡噗噗泡 (bath) ----------
function happyToothFine(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-54,-44 C-54,-78 -14,-82 0,-58 C14,-82 54,-78 54,-44 C56,-6 44,58 26,64 C14,68 10,32 0,32 C-10,32 -14,68 -26,64 C-44,58 -56,-6 -54,-44Z" fill="#FFFDF8" stroke="${LINE}" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="-24" cy="-36" rx="10" ry="18" transform="rotate(-14 -24 -36)" fill="#FFFFFF" opacity="0.85"/>
    ${at(0, -10, 0.85, OPEN_EYES + CHEEKS)}
    <path d="M-12,10 Q0,22 12,10" fill="none" stroke="${LINE}" stroke-width="3.6" stroke-linecap="round"/>
  </g>`;
}

function toothbrushFine(x, y, rot = -18) {
  return `<g transform="translate(${x},${y}) rotate(${rot})">
    <rect x="-135" y="-12" width="235" height="24" rx="12" fill="#89C4DF" stroke="${LINE}" stroke-width="3.6"/>
    <rect x="-120" y="-5" width="130" height="8" rx="4" fill="#CBE8F5" opacity="0.7"/>
    <rect x="60" y="-34" width="46" height="24" rx="7" fill="#FFFDF8" stroke="${LINE}" stroke-width="3.2"/>
    <path d="M72,-34 v22 M84,-34 v22 M96,-34 v22" stroke="#D9CFC2" stroke-width="2.4"/>
    <path d="M62,-36 Q74,-52 86,-40 Q96,-52 106,-38 Q110,-32 102,-32 H64Z" fill="#F6A5B4" stroke="${LINE}" stroke-width="2.6" stroke-linejoin="round"/>
  </g>`;
}

function bathtubFine() {
  return `<g>
    <ellipse cx="400" cy="492" rx="285" ry="26" fill="#D5C8B8" opacity="0.5"/>
    <path d="M135,310 H665 C662,435 605,478 400,478 C195,478 138,435 135,310Z" fill="#FFFDF7" stroke="${LINE}" stroke-width="4.5" stroke-linejoin="round"/>
    <rect x="116" y="290" width="568" height="32" rx="16" fill="#FFF8EA" stroke="${LINE}" stroke-width="4.2"/>
    <path d="M195,474 l-14,22 M605,474 l14,22" stroke="${LINE}" stroke-width="9" stroke-linecap="round"/>
    <g fill="#FFFFFF" stroke="#B7DAEC" stroke-width="2.4">
      <circle cx="205" cy="292" r="32"/><circle cx="258" cy="282" r="38"/><circle cx="322" cy="290" r="30"/>
      <circle cx="478" cy="288" r="34"/><circle cx="536" cy="280" r="38"/><circle cx="595" cy="294" r="30"/>
    </g>
  </g>`;
}

function towelHoodFine(x, y, s = 1.25) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-92,48 Q-96,-88 0,-100 Q96,-88 92,48 L112,135 Q0,158 -112,135Z" fill="#FBE5A4" stroke="${LINE}" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M-70,-80 Q-95,-118 -56,-116 Q-32,-114 -36,-86Z" fill="#FBE5A4" stroke="${LINE}" stroke-width="3.4"/>
    <path d="M70,-80 Q95,-118 56,-116 Q32,-114 36,-86Z" fill="#FBE5A4" stroke="${LINE}" stroke-width="3.4"/>
    ${at(0, 12, 0.92, girlFine())}
    <path d="M-74,62 Q0,92 74,62 L88,136 Q0,156 -88,136Z" fill="#FBE5A4" stroke="${LINE}" stroke-width="3.4" stroke-linejoin="round"/>
  </g>`;
}

// ---------- Book 5: 彩虹水果咔嚓嚓 (fruits) ----------
function picnicSceneFine() {
  return `<rect width="800" height="560" fill="#FFF7E6"/>
    <rect y="365" width="800" height="195" fill="#F5DFC3"/>
    <g stroke="#E9C7A0" stroke-width="3" opacity="0.55">
      <line x1="0" y1="415" x2="800" y2="415"/><line x1="0" y1="470" x2="800" y2="470"/><line x1="0" y1="525" x2="800" y2="525"/>
      <line x1="130" y1="365" x2="130" y2="560"/><line x1="265" y1="365" x2="265" y2="560"/><line x1="400" y1="365" x2="400" y2="560"/><line x1="535" y1="365" x2="535" y2="560"/><line x1="670" y1="365" x2="670" y2="560"/>
    </g>
    <ellipse cx="400" cy="455" rx="235" ry="52" fill="#FFFDF8" stroke="#E0CCB2" stroke-width="4"/>`;
}

function strawberryFine(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M0,98 C-76,94 -102,-4 -76,-54 C-52,-94 52,-94 76,-54 C102,-4 76,94 0,98Z" fill="#EC6863" stroke="${LINE}" stroke-width="4.2"/>
    <path d="M-54,-66 Q-18,-96 0,-68 Q18,-96 54,-66 Q24,-46 0,-62 Q-24,-46 -54,-66Z" fill="#77B466" stroke="${LINE}" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M0,-74 v-22" stroke="#5A8F4C" stroke-width="7" stroke-linecap="round"/>
    <g fill="#FFE8A3">
      <ellipse cx="-38" cy="-16" rx="4.5" ry="7" transform="rotate(-14 -38 -16)"/>
      <ellipse cx="38" cy="-16" rx="4.5" ry="7" transform="rotate(14 38 -16)"/>
      <ellipse cx="-48" cy="24" rx="4.5" ry="7" transform="rotate(-18 -48 24)"/>
      <ellipse cx="48" cy="24" rx="4.5" ry="7" transform="rotate(18 48 24)"/>
      <ellipse cx="0" cy="60" rx="4.5" ry="7"/>
    </g>
    ${at(0, 12, 0.85, OPEN_EYES + CHEEKS + SMILE)}
  </g>`;
}

function bananaFine(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-98,46 C-42,108 66,86 108,-18 C118,-44 102,-66 86,-66 C66,-22 14,30 -72,20 C-94,18 -110,32 -98,46Z" fill="#F9DA67" stroke="${LINE}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M88,-66 L102,-88 L114,-82 L102,-58Z" fill="#9E7B54" stroke="${LINE}" stroke-width="3.2"/>
    <path d="M-40,40 Q18,48 64,2" fill="none" stroke="#FFF4BE" stroke-width="8" stroke-linecap="round" opacity="0.7"/>
    ${at(8, 22, 0.72, OPEN_EYES + CHEEKS + SMILE)}
  </g>`;
}

function watermelonFine(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-126,-20 A126,126 0 0,0 126,-20 Z" fill="#63A562" stroke="${LINE}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M-112,-20 A112,112 0 0,0 112,-20 Z" fill="#F7F4E4"/>
    <path d="M-100,-20 A100,100 0 0,0 100,-20 Z" fill="#F1736E"/>
    <g fill="#4A3528">
      <ellipse cx="-52" cy="18" rx="4.5" ry="7.5" transform="rotate(-18 -52 18)"/>
      <ellipse cx="52" cy="18" rx="4.5" ry="7.5" transform="rotate(18 52 18)"/>
      <ellipse cx="-26" cy="50" rx="4.5" ry="7.5" transform="rotate(-8 -26 50)"/>
      <ellipse cx="26" cy="50" rx="4.5" ry="7.5" transform="rotate(8 26 50)"/>
    </g>
    ${at(0, 14, 0.82, OPEN_EYES + CHEEKS + SMILE)}
  </g>`;
}

function orangeFine(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <circle r="86" fill="#F6A247" stroke="${LINE}" stroke-width="4.2"/>
    <ellipse cx="-32" cy="-34" rx="22" ry="12" transform="rotate(-28 -32 -34)" fill="#FFD598" opacity="0.65"/>
    <path d="M4,-86 Q28,-118 58,-96 Q32,-74 4,-86Z" fill="#77B466" stroke="${LINE}" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M0,-84 v-16" stroke="#7A5A3E" stroke-width="6" stroke-linecap="round"/>
    ${at(0, 6, 0.9, OPEN_EYES + CHEEKS + SMILE)}
  </g>`;
}

function grapesFine(x, y, s = 1) {
  const pts = [
    [-44, -22], [0, -24], [44, -22],
    [-26, 14], [26, 14],
    [0, 52],
  ];
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M0,-48 v-32" stroke="#7A5A3E" stroke-width="7" stroke-linecap="round"/>
    <path d="M4,-74 Q42,-96 58,-64 Q26,-52 4,-74Z" fill="#77B466" stroke="${LINE}" stroke-width="3.4" stroke-linejoin="round"/>
    ${pts.map(([gx, gy]) => `<circle cx="${gx}" cy="${gy}" r="30" fill="#A57AC8" stroke="${LINE}" stroke-width="3.6"/><circle cx="${gx - 9}" cy="${gy - 10}" r="7" fill="#DEC9F0" opacity="0.72"/>`).join("")}
    ${at(0, 8, 0.78, OPEN_EYES + CHEEKS + SMILE)}
  </g>`;
}

// ---------- Book 6: 滴滴叭叭去哪里？ (vehicles) ----------
function roadSceneFine() {
  return `<rect width="800" height="560" fill="#DCEFF4"/>
    ${cloudFine(150, 95, 0.95)}${cloudFine(620, 118, 0.85)}
    <path d="M0,335 Q200,280 420,330 T800,315 V410 H0Z" fill="#C6DFA6"/>
    <rect y="395" width="800" height="165" fill="#9E988E"/>
    <path d="M30,478 H140 M210,478 H320 M390,478 H500 M570,478 H680 M740,478 H795" stroke="#FFF7E0" stroke-width="9" stroke-linecap="round" opacity="0.8"/>`;
}

function seaSceneFine() {
  return `<rect width="800" height="560" fill="#DCEFF6"/>
    <circle cx="670" cy="112" r="46" fill="#FCE08B"/>
    ${cloudFine(165, 105, 0.95)}
    <path d="M0,360 Q100,336 200,360 T400,360 T600,360 T800,360 V560 H0Z" fill="#89C4DF"/>
    <path d="M0,435 Q120,412 240,435 T480,435 T720,435 T800,435 V560 H0Z" fill="#70B2D2"/>`;
}

function skySceneFine() {
  return `<rect width="800" height="560" fill="#D5ECF7"/>
    <circle cx="130" cy="110" r="46" fill="#FCE08B"/>
    ${cloudFine(190, 420, 1.3)}${cloudFine(580, 445, 1.45)}${cloudFine(650, 130, 0.9)}`;
}

function wheelFine(x, y, r = 34) {
  return `<g transform="translate(${x},${y})"><circle r="${r}" fill="#534945" stroke="${LINE}" stroke-width="3.6"/><circle r="${Math.round(r * 0.45)}" fill="#FFF8EA" stroke="${LINE}" stroke-width="2.6"/></g>`;
}

function littleCarFine(x, y, c = "#EC7B6E") {
  return `<g transform="translate(${x},${y})">
    <path d="M-135,12 H135 C150,12 158,28 158,46 V68 H-158 V46 C-158,28 -150,12 -135,12Z" fill="${c}" stroke="${LINE}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M-92,14 L-60,-56 H58 L98,14Z" fill="${c}" stroke="${LINE}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M-74,6 L-48,-42 H-6 V6Z M8,-42 H46 L76,6 H8Z" fill="#E3F4FA" stroke="${LINE}" stroke-width="3.2" stroke-linejoin="round"/>
    <circle cx="144" cy="36" r="10" fill="#FFE694" stroke="${LINE}" stroke-width="2.6"/>
    ${wheelFine(-88, 72, 34)}${wheelFine(88, 72, 34)}
  </g>`;
}

function fireTruckFine(x, y) {
  return `<g transform="translate(${x},${y})">
    <rect x="-175" y="-58" width="235" height="126" rx="16" fill="#E45D55" stroke="${LINE}" stroke-width="4.2"/>
    <path d="M58,-46 H132 C152,-46 168,-26 172,4 V68 H58Z" fill="#E45D55" stroke="${LINE}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M74,-30 H122 C136,-30 148,-16 152,6 H74Z" fill="#E3F4FA" stroke="${LINE}" stroke-width="3.2"/>
    <rect x="-162" y="-82" width="205" height="18" rx="8" fill="#FBE5A4" stroke="${LINE}" stroke-width="3.4"/>
    <path d="M-135,-82 v18 M-95,-82 v18 M-55,-82 v18 M-15,-82 v18 M20,-82 v18" stroke="${LINE}" stroke-width="3"/>
    <rect x="78" y="-66" width="28" height="20" rx="8" fill="#FFE08A" stroke="${LINE}" stroke-width="3"/>
    <rect x="-160" y="6" width="200" height="14" rx="7" fill="#FFF8EA"/>
    ${wheelFine(-105, 72, 34)}${wheelFine(112, 72, 34)}
  </g>`;
}

function littleTrainFine(x, y) {
  return `<g transform="translate(${x},${y})">
    <rect x="-185" y="-26" width="142" height="92" rx="14" fill="#F4C361" stroke="${LINE}" stroke-width="4"/>
    <rect x="-165" y="-8" width="44" height="34" rx="7" fill="#E3F4FA" stroke="${LINE}" stroke-width="3"/>
    <rect x="-105" y="-8" width="44" height="34" rx="7" fill="#E3F4FA" stroke="${LINE}" stroke-width="3"/>
    <line x1="-43" y1="42" x2="-12" y2="42" stroke="${LINE}" stroke-width="7" stroke-linecap="round"/>
    <rect x="-14" y="-68" width="92" height="134" rx="14" fill="#77B48E" stroke="${LINE}" stroke-width="4.2"/>
    <rect x="78" y="-22" width="102" height="88" rx="16" fill="#EC7B6E" stroke="${LINE}" stroke-width="4.2"/>
    <rect x="4" y="-50" width="56" height="40" rx="8" fill="#E3F4FA" stroke="${LINE}" stroke-width="3.2"/>
    <rect x="116" y="-68" width="32" height="48" rx="8" fill="#685A52" stroke="${LINE}" stroke-width="3.6"/>
    ${wheelFine(-142, 72, 26)}${wheelFine(-76, 72, 26)}${wheelFine(28, 72, 34)}${wheelFine(136, 72, 28)}
  </g>`;
}

function airplaneFine(x, y) {
  return `<g transform="translate(${x},${y}) rotate(-8)">
    <path d="M-155,8 L-185,-48 H-132 L-92,-12 H112 C164,-12 192,10 192,26 C192,46 154,56 108,56 H-118 C-146,56 -164,34 -155,8Z" fill="#FFFDF8" stroke="${LINE}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M-38,14 L22,-68 H68 L36,14Z" fill="#89C4DF" stroke="${LINE}" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M-42,36 L8,96 H56 L30,36Z" fill="#EC7B6E" stroke="${LINE}" stroke-width="3.8" stroke-linejoin="round"/>
    <circle cx="96" cy="18" r="11" fill="#CBEAF7" stroke="${LINE}" stroke-width="2.8"/>
    <circle cx="58" cy="18" r="11" fill="#CBEAF7" stroke="${LINE}" stroke-width="2.8"/>
    <circle cx="20" cy="18" r="11" fill="#CBEAF7" stroke="${LINE}" stroke-width="2.8"/>
    <path d="M132,2 C156,4 172,14 176,24 H132Z" fill="#CBEAF7" stroke="${LINE}" stroke-width="2.8"/>
  </g>`;
}

function sailboatFine(x, y) {
  return `<g transform="translate(${x},${y})">
    <line x1="0" y1="-155" x2="0" y2="28" stroke="${LINE}" stroke-width="7" stroke-linecap="round"/>
    <path d="M6,-146 L124,14 H6Z" fill="#FFFDF8" stroke="${LINE}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-8,-126 L-98,14 H-8Z" fill="#FBE192" stroke="${LINE}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-136,24 H136 L102,94 H-102Z" fill="#EC7B6E" stroke="${LINE}" stroke-width="4.2" stroke-linejoin="round"/>
    <line x1="-116" y1="54" x2="116" y2="54" stroke="#FFF8EA" stroke-width="8" stroke-linecap="round"/>
  </g>`;
}

// ---------- Book 7: 生气的小乌云飞走啦 (emotions) ----------
function greyCloudFine(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-92,34 C-122,34 -132,-10 -96,-24 C-92,-68 -36,-86 -6,-56 C20,-86 82,-72 86,-26 C122,-18 122,34 86,34 Z" fill="#9FA8B8" stroke="${LINE}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-36,-6 l18,10 M36,-6 l-18,10" stroke="#4A3528" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="-24" cy="10" r="5.5" fill="#4A3528"/><circle cx="24" cy="10" r="5.5" fill="#4A3528"/>
    <path d="M-16,24 Q0,14 16,24" fill="none" stroke="#4A3528" stroke-width="3.6" stroke-linecap="round"/>
  </g>`;
}

function sunlessMeadowFine() {
  return `<rect width="800" height="560" fill="#DDF0F5"/>
    ${cloudFine(150, 95, 0.92)}${cloudFine(640, 118, 0.88)}
    <path d="M0,360 Q220,305 440,350 T800,335 V560 H0Z" fill="#CBE3AF"/>
    <path d="M0,440 Q260,400 520,440 T800,430 V560 H0Z" fill="#B7D79A"/>
    ${flower(95, 495, 0.9, "#F7B7AE")}${flower(700, 500, 1.0, "#FFFDF8")}${flower(620, 465, 0.72, "#F7D07A")}`;
}

function happySunFine(x, y, s = 1) {
  const rays = Array.from({ length: 10 }, (_, i) => {
    const a = (i * 36 * Math.PI) / 180;
    const x1 = Math.cos(a) * 86;
    const y1 = Math.sin(a) * 86;
    const x2 = Math.cos(a) * 116;
    const y2 = Math.sin(a) * 116;
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#F5B841" stroke-width="9" stroke-linecap="round"/>`;
  }).join("");
  return `<g transform="translate(${x},${y}) scale(${s})">
    <circle r="118" fill="#FFF1B8" opacity="0.34"/>
    ${rays}
    <circle r="72" fill="#FDE07B" stroke="${LINE}" stroke-width="4"/>
    ${at(0, 2, 0.85, OPEN_EYES + CHEEKS + SMILE)}
  </g>`;
}

// ---------- Book 8: 春风夏雨秋叶冬雪 (seasons) ----------
function autumnSceneFine() {
  return `<rect width="800" height="560" fill="#FDF0DC"/>
    <path d="M0,395 Q200,340 420,390 T800,375 V560 H0Z" fill="#E8C089"/>
    <path d="M0,455 Q240,420 500,460 T800,445 V560 H0Z" fill="#DCAC70"/>`;
}

function snowSceneFine() {
  return `<rect width="800" height="560" fill="#DDEBF5"/>
    <path d="M0,385 Q210,335 430,382 T800,368 V560 H0Z" fill="#F4F9FC"/>
    <path d="M0,450 Q250,418 520,452 T800,440 V560 H0Z" fill="#FFFFFF"/>`;
}

function mapleLeafFine(x, y, s = 1, c = "#E06D44", rot = 0) {
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
    <path d="M0,-44 L14,-16 L44,-22 L24,4 L42,24 L12,20 L0,46 L-12,20 L-42,24 L-24,4 L-44,-22 L-14,-16Z" fill="${c}" stroke="${LINE}" stroke-width="3.2" stroke-linejoin="round"/>
    <line x1="0" y1="22" x2="0" y2="62" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function snowmanFine(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <circle cx="0" cy="68" r="82" fill="#FFFFFF" stroke="#B7CFE0" stroke-width="4"/>
    <circle cx="0" cy="-42" r="56" fill="#FFFFFF" stroke="#B7CFE0" stroke-width="4"/>
    <path d="M-46,-2 Q0,14 46,-2 L52,18 Q0,32 -52,18Z" fill="#E66E5E" stroke="${LINE}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M22,10 L42,64 L18,68 L4,16Z" fill="#E66E5E" stroke="${LINE}" stroke-width="3.2" stroke-linejoin="round"/>
    <circle cx="-18" cy="-52" r="5.5" fill="#4A3528"/><circle cx="18" cy="-52" r="5.5" fill="#4A3528"/>
    <path d="M0,-42 L34,-34 L0,-28Z" fill="#F29340" stroke="${LINE}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M-16,-20 Q0,-8 16,-20" fill="none" stroke="#4A3528" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M-74,42 L-124,10 M74,42 L124,10" stroke="#8C6344" stroke-width="7" stroke-linecap="round"/>
  </g>`;
}

function rainCloudFine(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-92,30 C-122,30 -132,-12 -96,-24 C-92,-68 -36,-86 -6,-56 C20,-86 82,-72 86,-26 C122,-18 122,30 86,30 Z" fill="#C4DCF0" stroke="${LINE}" stroke-width="3.8" stroke-linejoin="round"/>
    ${at(0, -4, 0.72, OPEN_EYES + CHEEKS + SMILE)}
  </g>`;
}

function raindropFine(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-22 C14,-2 18,16 0,24 C-18,16 -14,-2 0,-22Z" fill="#7AC0E6" stroke="#4D8EB5" stroke-width="2.8" stroke-linejoin="round"/></g>`;
}

// ---------- Book 9: 一二三，数一数！ (counting) ----------
function goldfishFine(x, y, s = 1, flip = 1) {
  return `<g transform="translate(${x},${y}) scale(${s * flip},${s})">
    <path d="M-58,0 L-96,-30 Q-84,0 -96,30 Z" fill="#F8A85B" stroke="${LINE}" stroke-width="3.4" stroke-linejoin="round"/>
    <ellipse cx="0" cy="0" rx="58" ry="36" fill="#F58D4E" stroke="${LINE}" stroke-width="3.8"/>
    <path d="M-8,-34 Q10,-56 26,-30Z" fill="#F8A85B" stroke="${LINE}" stroke-width="3.2"/>
    <circle cx="26" cy="-6" r="6" fill="#3E2A20"/><circle cx="28" cy="-8" r="2.2" fill="#FFFFFF"/>
    <path d="M36,10 Q46,14 52,8" fill="none" stroke="${LINE}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}
