// Three toddler books. One or two short lines per page; `tip` is only for the grown-up.
// tap(): one touchable thing. opts.mode "sleep" closes eyes, "peek" opens a flap, "pop" bounces.
function tap(label, say, inner, opts) {
  const o = opts || {};
  return `<g class="tap ${o.mode || "pop"}" role="button" tabindex="0" aria-label="${label}" data-say="${say}"${o.sound ? ` data-sound="${o.sound}"` : ""}><g class="inner">${inner}</g></g>`;
}

const sleepy = (name, say, kind, colour, sound) =>
  `<rect x="225" y="190" width="350" height="290" rx="40" fill="#D9B48C"/><rect x="255" y="235" width="290" height="225" rx="40" fill="#FFF8EA"/>${tap(name, say, animal(kind, 400, 285, 1.12) + blanket(400, 370, 350, 120, colour), { mode: "sleep", sound })}`;

const peek = (name, say, friend, lid, sound) =>
  tap(name, say, `<g class="friend">${friend}</g><g class="lid">${lid}</g>`, { mode: "peek", sound });

// Like peek(), but the friend pops up from inside instead of the cover sliding away.
const rise = (name, say, friend, front) =>
  tap(name, say, `<g class="riser">${friend}</g>${front}`, { mode: "peek" });

const block = (x, y, c) => `<rect x="${x}" y="${y}" width="78" height="78" rx="12" fill="${c}"/><circle cx="${x + 39}" cy="${y + 39}" r="15" fill="#fff" opacity=".55"/>`;
const bubble = (x, y, r) => tap("泡泡", "啵！", `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".65" stroke="#8CC7E8" stroke-width="4"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.2}" fill="#fff"/>`, { mode: "burst" });
// A bare foot; touching it pulls the sock on.
const foot = (x, c) => `<g transform="translate(${x},0)"><path d="M0,200 h84 v210 q56,8 58,42 q0,20 -22,20 H26 Q0,470 0,440Z" fill="#FFE1CB"/><g fill="none" stroke="#EDB99B" stroke-width="4" stroke-linecap="round"><path d="M124,452 q-10,2 -12,10"/><path d="M106,448 q-10,4 -11,13"/></g><g class="reward"><path d="M-5,300 h94 v106 q60,8 62,46 q0,26 -28,26 H24 Q-5,476 -5,442Z" fill="${c}"/><rect x="-9" y="292" width="102" height="28" rx="13" fill="#FFF8EA"/><path d="M12,350 h60 M12,378 h60" stroke="#FFF8EA" stroke-width="9" stroke-linecap="round"/></g><path d="M-14,0 H98 V214 q-56,18 -112,0Z" fill="#F9B8AE"/><g fill="#FFF4D2"><circle cx="20" cy="60" r="8"/><circle cx="66" cy="110" r="8"/><circle cx="22" cy="160" r="8"/></g></g>`;

const BOOKS = [
  {
    id: "goodnight",
    title: "晚安，盖被被",
    when: "睡觉前",
    colour: "#4B5A88",
    night: true,
    pages: [
      {
        text: ["天黑黑，星星亮。", "月亮出来啦。"],
        tip: "把灯调暗，声音放轻。问“月亮在哪里？”，等孩子自己指。",
        art: nightSkyFine() + tap("月亮", "晚上好", moonFine(560, 190, 1.25)) + at(210, 330, 0.85, bunnyFine()),
      },
      {
        text: ["小猫困了。", "盖被被，晚安，小猫。"],
        tip: "点一下小猫，被子就盖上。可以一起轻轻拍三下。",
        art: nightRoomFine() + bed() + tap("小猫", "呼噜，呼噜……", `<g transform="translate(400,288) scale(1.12)">${catFine()}</g>` + quilt(), { mode: "sleep", sound: "domestic-cat" }),
      },
      {
        text: ["小熊困了。", "盖被被，晚安，小熊。"],
        tip: "句子和上一页一样。停在“晚安”后面，让孩子接“小熊”。",
        art: nightRoomFine() + bed() + tap("小熊", "呼……", at(400, 288, 1.12, bearFine()) + quilt(222, 372, 356, [
          { x: 354, fill: "url(#xg-bearfur)", stroke: "#AD7E4E" },
          { x: 446, fill: "url(#xg-bearfur)", stroke: "#AD7E4E" },
        ]), { mode: "sleep" }),
      },
      {
        text: ["小青蛙困了。", "盖被被，晚安，小青蛙。"],
        tip: "打一个大大的哈欠，看看孩子会不会跟着打。",
        art: nightRoomFine() + bed() + tap("小青蛙", "呱……", at(400, 288, 1.12, frogFine()) + quilt(222, 372, 356, [
          { x: 354, fill: "url(#xg-frogskin)", stroke: "#6E9E58", toes: false },
          { x: 446, fill: "url(#xg-frogskin)", stroke: "#6E9E58", toes: false },
        ]), { mode: "sleep", sound: "chinese-edible-frog" }),
      },
      {
        text: ["猫头鹰不困。", "他在树上，陪着大家。"],
        tip: "怕黑的孩子可以多停一会儿：“有人陪着我们呢。”",
        art: nightSkyFine() + treeBranchFine() + tap("猫头鹰", "呜——呜——", at(400, 306, 1.35, owlFine()), { sound: "owl" }),
      },
      {
        text: ["想想也困了。", "亲亲左边，亲亲右边。"],
        tip: "读到这里，真的亲一亲：左脸一下，右脸一下。",
        art: nightRoomFine() + tap("妈妈和想想", "么么！", `<g transform="translate(290,270) scale(1.3)">${mumFine()}</g><g transform="translate(485,330) scale(1.05)">${girlFine()}</g><g class="reward">${heart(405, 185, 1.4)}${heart(480, 165, 0.9)}${heart(570, 205, 0.8)}</g>`),
      },
      {
        text: ["盖被被，抱抱小兔。", "晚安，想想。"],
        tip: "合上书，说一句每晚都一样的话，比如“妈妈在，睡吧”。",
        art: nightRoomFine() + bed(150, 186, 500) + tap("想想", "晚安……", `<g transform="translate(320,290) scale(1.05)">${girlFine()}</g><g transform="translate(500,312) scale(0.8)">${bunnyFine()}</g>` + quilt(150, 372, 500, [
          { x: 285, fill: "url(#xg-face)", stroke: SKIN_LINE, toes: false },
          { x: 355, fill: "url(#xg-face)", stroke: SKIN_LINE, toes: false },
          { x: 475, fill: "url(#xg-cream)", stroke: "#D9A874" },
          { x: 525, fill: "url(#xg-cream)", stroke: "#D9A874" },
        ]), { mode: "sleep" }),
      },
    ],
  },
  {
    id: "peekaboo",
    title: "小兔，在哪里？",
    when: "想玩的时候",
    colour: "#7FA65F",
    pages: [
      {
        text: ["小兔说：“来找我呀！”", "一、二、三！"],
        tip: "用手捂住眼睛，一起慢慢数一、二、三。",
        art: meadow + tap("小兔", "来找我呀！", animal("bunny", 400, 280, 1.35)),
      },
      {
        text: ["在大树后面吗？", "不是，是小熊！"],
        tip: "先只读第一句，等孩子点开大树，再读第二句。",
        art: meadow + peek("大树", "是我呀！", animal("bear", 400, 300, 1.1), `<rect x="355" y="270" width="90" height="215" rx="24" fill="#A9795A"/><g fill="#7FB07A"><circle cx="400" cy="170" r="115"/><circle cx="300" cy="235" r="85"/><circle cx="500" cy="235" r="85"/><circle cx="400" cy="265" r="95"/></g><g fill="#E9736A"><circle cx="330" cy="190" r="14"/><circle cx="455" cy="150" r="14"/><circle cx="480" cy="250" r="14"/></g>`),
      },
      {
        text: ["在纸箱里面吗？", "不是，是小猫！"],
        tip: "“里面”“后面”边说边用手比一比，比讲解更好懂。",
        art: dayRoom + rise("纸箱", "喵！", animal("cat", 400, 320, 0.92), `<rect x="245" y="235" width="310" height="240" rx="16" fill="#D9A873"/><path d="M245,250 L205,205 H375 L400,250Z M555,250 L595,205 H425 L400,250Z" fill="#E8BE8D"/><rect x="380" y="250" width="40" height="225" fill="#F3D8B2"/>${heart(310, 380, 1.5, "#C4875B")}`),
      },
      {
        text: ["在荷叶下面吗？", "不是，是小青蛙！"],
        tip: "学一声“呱呱”，再学小青蛙蹲下、跳起来。",
        art: `<rect width="800" height="560" fill="#CFE9EA"/><rect y="300" width="800" height="260" fill="#93CBD6"/><g stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"><path d="M80,380 h90"/><path d="M620,350 h100"/><path d="M600,510 h120"/></g>` + cushion(400, 485, 210, "#7DB787") + peek("荷叶", "呱呱！", animal("frog", 400, 290, 1.2), `<path d="M400,300 Q410,400 390,490" stroke="#5C9A6B" stroke-width="18" fill="none"/><path d="M160,330 Q190,160 400,155 Q610,160 640,330 Q600,375 540,345 Q470,390 400,350 Q330,390 260,345 Q200,375 160,330Z" fill="#74B27F"/><g stroke="#5C9A6B" stroke-width="6" fill="none"><path d="M400,165 V340"/><path d="M400,170 Q290,230 260,335"/><path d="M400,170 Q510,230 540,335"/></g>`, "chinese-edible-frog"),
      },
      {
        text: ["在花丛后面吗？", "不是，是小鸭！"],
        tip: "孩子抢着说“小鸭”就让他说。猜错了也接一句“我看看”。",
        art: meadow + peek("花丛", "嘎嘎！", animal("duck", 400, 280, 1.15), `<g fill="#8DBB7C"><circle cx="265" cy="385" r="95"/><circle cx="400" cy="315" r="125"/><circle cx="535" cy="385" r="95"/><rect x="200" y="380" width="400" height="105" rx="40"/></g>${flower(270, 360, 1.7, "#F7B7AE")}${flower(375, 265, 1.7, "#fff")}${flower(465, 340, 1.8, "#F7D07A")}${flower(550, 410, 1.6, "#F7B7AE")}${flower(350, 425, 1.6, "#CDB6E6")}`),
      },
      {
        text: ["咦，两只长耳朵！", "找到啦，是小兔！"],
        tip: "先别说答案，指一指露出来的耳朵，等三秒。",
        art: dayRoom + peek("小毯子", "找到啦！", animal("bunny", 330, 285, 1.15), `<rect x="190" y="225" width="290" height="260" rx="14" fill="#F2A49A"/><g stroke="#E08A80" stroke-width="8" stroke-linecap="round"><path d="M250,250 V465"/><path d="M335,250 V465"/><path d="M420,250 V465"/></g>`),
      },
      {
        text: ["大家抱一抱。", "再玩一次，好吗？"],
        tip: "孩子要“再来”就再来。同一本读很多遍，正是这个年纪喜欢的。",
        art: meadow + tap("好朋友们", "抱一抱！", animal("bear", 165, 310, 0.88) + animal("cat", 300, 330, 0.85) + animal("frog", 535, 330, 0.85) + animal("duck", 665, 325, 0.85) + animal("bunny", 418, 320, 1) + `<g class="reward">${heart(300, 160, 1.4)}${heart(540, 170, 1.4)}${heart(170, 190, 1)}</g>`),
      },
    ],
  },
  {
    id: "myself",
    title: "我自己来！",
    when: "白天",
    colour: "#D9776A",
    pages: [
      {
        text: ["早上好！", "想想说：“我自己来！”"],
        tip: "一起举起小手，大声说一遍“我自己来！”",
        art: dayRoom + tap("想想", "我自己来！", girl(400, 265, 1.4)),
      },
      {
        text: ["穿袜子。", "一只，两只。"],
        tip: "点一只，数一只。穿反了也没关系，先夸“你穿上了”。",
        art: dayRoom + tap("左脚", "一只！", foot(240, "#E9736A")) + tap("右脚", "两只！", foot(450, "#7DB4C9")),
      },
      {
        text: ["洗小手。", "搓搓搓，泡泡飞！"],
        tip: "把泡泡一个个点破，再真的搓一搓手心和手背。",
        art: `<rect width="800" height="560" fill="#DDF1F1"/><rect y="420" width="800" height="140" fill="#BFDFDF"/>` + girl(400, 215, 1.2) + `<rect x="130" y="470" width="540" height="90" rx="20" fill="#A9CFCF"/><g fill="#FFE1CB" stroke="#EDB99B" stroke-width="4"><ellipse cx="372" cy="338" rx="38" ry="24" transform="rotate(28 372 338)"/><ellipse cx="428" cy="338" rx="38" ry="24" transform="rotate(-28 428 338)"/></g><path d="M225,385 H575 Q565,500 470,505 H330 Q235,500 225,385Z" fill="#fff" stroke="#C9DEDE" stroke-width="6"/><g fill="#fff" opacity=".95"><circle cx="320" cy="382" r="30"/><circle cx="370" cy="370" r="36"/><circle cx="430" cy="372" r="34"/><circle cx="482" cy="384" r="28"/></g>` + bubble(130, 190, 46) + bubble(210, 90, 32) + bubble(640, 150, 52) + bubble(700, 300, 34) + bubble(110, 340, 30),
      },
      {
        text: ["吃饭饭，啊——呜！", "洒了一点点，没关系。"],
        tip: "洒了就递一块布：“我们一起擦擦。”",
        art: dayRoom + girl(400, 215, 1.2) + `<rect x="90" y="395" width="620" height="165" rx="26" fill="#D9A873"/><rect x="90" y="395" width="620" height="24" rx="12" fill="#E8BE8D"/>` + tap("小碗", "啊——呜！", `<ellipse cx="400" cy="372" rx="92" ry="30" fill="#FFF8EA"/><g fill="#F0A143"><circle cx="365" cy="360" r="11"/><circle cx="430" cy="356" r="11"/></g><g fill="#93C47A"><circle cx="398" cy="352" r="10"/><circle cx="455" cy="368" r="9"/></g><path d="M300,372 H500 Q490,448 435,450 H365 Q310,448 300,372Z" fill="#7DB4C9"/>${heart(400, 412, 1.1, "#fff")}`) + `<g fill="#F0A143"><circle cx="560" cy="440" r="9"/><circle cx="592" cy="455" r="8"/></g><circle cx="230" cy="448" r="9" fill="#93C47A"/>`,
      },
      {
        text: ["哗啦！积木倒了。", "想想有点想哭。"],
        tip: "不急着说“不哭”。先替孩子说出来：“倒了，好难过呀。”",
        art: dayRoom + tap("想想", "呜……", girl(300, 270, 1.25, "sad")) + tap("积木", "哗啦！", block(500, 405, "#F3C46F") + `<g transform="rotate(20 645 445)">${block(604, 400, "#8FB9A8")}</g><g transform="rotate(-14 705 470)">${block(690, 412, "#F28C82")}</g>`),
      },
      {
        text: ["妈妈说：“我在这儿。”", "抱一抱，抱一抱。"],
        tip: "停下来抱一会儿，数五下呼吸，再翻页。",
        art: dayRoom + tap("抱一抱", "抱抱！", mum(345, 255, 1.4) + girl(470, 320, 1.05) + `<g class="reward">${heart(490, 140, 1.6)}${heart(560, 95, 1)}${heart(220, 110, 1.1)}</g>`),
      },
      {
        text: ["再来一次。", "一块，两块，三块！"],
        tip: "从下往上点，一块数一声。家里有积木就拿来搭一搭。",
        art: dayRoom + girl(245, 280, 1.2) + tap("第一块积木", "一块！", block(500, 405, "#F3C46F")) + tap("第二块积木", "两块！", block(500, 325, "#8FB9A8")) + tap("第三块积木", "三块！", block(500, 245, "#F28C82")),
      },
      {
        text: ["会说“我自己来！”", "也会说“帮帮我”。"],
        tip: "两句都值得夸。今天想想自己做了哪件小事？",
        art: dayRoom + tap("想想和妈妈", "真好！", girl(300, 290, 1.25) + mum(520, 260, 1.3) + `<g class="reward">${heart(408, 170, 1.5)}${heart(255, 130, 0.9)}${heart(510, 125, 0.9)}</g>`),
      },
    ],
  },
];
