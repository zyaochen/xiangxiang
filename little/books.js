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
const bubble = (x, y, r) => tap("泡泡", "啵！", `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#xg-bubble)" stroke="#88C5E4" stroke-width="2.6"/><path d="M${(x - r * 0.52).toFixed(1)},${(y - r * 0.16).toFixed(1)} A${(r * 0.56).toFixed(1)},${(r * 0.56).toFixed(1)} 0 0,1 ${(x - r * 0.12).toFixed(1)},${(y - r * 0.58).toFixed(1)}" fill="none" stroke="#FFFFFF" stroke-width="${Math.max(2.4, r * 0.09).toFixed(1)}" stroke-linecap="round" opacity="0.92"/><circle cx="${(x - r * 0.34).toFixed(1)}" cy="${(y - r * 0.36).toFixed(1)}" r="${(r * 0.12).toFixed(1)}" fill="#FFFFFF" opacity="0.9"/><path d="M${(x + r * 0.24).toFixed(1)},${(y + r * 0.56).toFixed(1)} A${(r * 0.54).toFixed(1)},${(r * 0.54).toFixed(1)} 0 0,0 ${(x + r * 0.56).toFixed(1)},${(y + r * 0.22).toFixed(1)}" fill="none" stroke="#F8D2E6" stroke-width="${Math.max(2, r * 0.07).toFixed(1)}" stroke-linecap="round" opacity="0.72"/>`, { mode: "burst" });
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
        art: meadowFine() + tap("小兔", "来找我呀！", at(400, 280, 1.35, bunnyFine())),
      },
      {
        text: ["在大树后面吗？", "不是，是小熊！"],
        tip: "先只读第一句，等孩子点开大树，再读第二句。",
        art: meadowFine() + peek("大树", "是我呀！", at(400, 300, 1.1, bearFine()), treeFine()),
      },
      {
        text: ["在纸箱里面吗？", "不是，是小猫！"],
        tip: "“里面”“后面”边说边用手比一比，比讲解更好懂。",
        art: dayRoomFine() + rise("纸箱", "喵！", at(400, 320, 0.92, catFine()), boxFine()),
      },
      {
        text: ["在荷叶下面吗？", "不是，是小青蛙！"],
        tip: "学一声“呱呱”，再学小青蛙蹲下、跳起来。",
        art: pondFine() + peek("荷叶", "呱呱！", at(400, 268, 1.2, frogFine()), lotusLeafFine(), "chinese-edible-frog"),
      },
      {
        text: ["在花丛后面吗？", "不是，是小鸭！"],
        tip: "孩子抢着说“小鸭”就让他说。猜错了也接一句“我看看”。",
        art: meadowFine() + peek("花丛", "嘎嘎！", at(400, 280, 1.15, duckFine()), bushFine()),
      },
      {
        text: ["咦，两只长耳朵！", "找到啦，是小兔！"],
        tip: "先别说答案，指一指露出来的耳朵，等三秒。",
        art: dayRoomFine() + peek("小毯子", "找到啦！", at(330, 285, 1.15, bunnyFine()), throwFine()),
      },
      {
        text: ["大家抱一抱。", "再玩一次，好吗？"],
        tip: "孩子要“再来”就再来。同一本读很多遍，正是这个年纪喜欢的。",
        art: meadowFine() + tap("好朋友们", "抱一抱！", at(165, 310, 0.88, bearFine(0.22)) + at(300, 330, 0.85, catFine(0.22)) + at(535, 330, 0.85, frogFine()) + at(665, 325, 0.85, duckFine(0.22)) + at(418, 320, 1, bunnyFine(0.22)) + `<g class="reward">${heart(300, 160, 1.4)}${heart(540, 170, 1.4)}${heart(170, 190, 1)}</g>`),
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
        art: dayRoomFine() + tap("想想", "我自己来！", at(400, 265, 1.4, girlFine())),
      },
      {
        text: ["穿袜子。", "一只，两只。"],
        tip: "点一只，数一只。穿反了也没关系，先夸“你穿上了”。",
        art: dayRoomFine() + tap("左脚", "一只！", footFine(240, "#E9736A")) + tap("右脚", "两只！", footFine(450, "#7DB4C9")),
      },
      {
        text: ["洗小手。", "搓搓搓，泡泡飞！"],
        tip: "把泡泡一个个点破，再真的搓一搓手心和手背。",
        art: washRoomFine() + basinBackFine() + `<g transform="translate(400,215) scale(1.2)">${girlFine()}${washHandsFine()}</g>` + basinFrontFine() + sudsFine() + bubble(130, 190, 46) + bubble(210, 90, 32) + bubble(640, 150, 52) + bubble(700, 300, 34) + bubble(110, 340, 30),
      },
      {
        text: ["吃饭饭，啊——呜！", "洒了一点点，没关系。"],
        tip: "洒了就递一块布：“我们一起擦擦。”",
        art: dayRoomFine() + at(400, 215, 1.2, girlFine()) + tableFine() + tap("小碗", "啊——呜！", bowlFine()) + spillsFine(),
      },
      {
        text: ["哗啦！积木倒了。", "想想有点想哭。"],
        tip: "不急着说“不哭”。先替孩子说出来：“倒了，好难过呀。”",
        art: dayRoomFine() + tap("想想", "呜……", at(300, 270, 1.25, girlFine("sad"))) + tap("积木", "哗啦！", blockFine(500, 405, "#F3C46F", "#D19A3E", "#FFE9B8") + `<g transform="rotate(20 645 445)">${blockFine(604, 400, "#8FB9A8", "#5E8A78", "#D4ECE2")}</g><g transform="rotate(-14 705 470)">${blockFine(690, 412, "#F28C82", "#C45E56", "#FFD7D0")}</g>`),
      },
      {
        text: ["妈妈说：“我在这儿。”", "抱一抱，抱一抱。"],
        tip: "停下来抱一会儿，数五下呼吸，再翻页。",
        art: dayRoomFine() + tap("抱一抱", "抱抱！", at(300, 262, 1.4, mumFine(true) + at(122, 42, 0.75, girlFine()) + mumHugArmFine()) + `<g class="reward">${heart(490, 140, 1.6)}${heart(560, 95, 1)}${heart(220, 110, 1.1)}</g>`),
      },
      {
        text: ["再来一次。", "一块，两块，三块！"],
        tip: "从下往上点，一块数一声。家里有积木就拿来搭一搭。",
        art: dayRoomFine() + at(245, 280, 1.2, girlFine()) + tap("第一块积木", "一块！", blockFine(500, 405, "#F3C46F", "#D19A3E", "#FFE9B8")) + tap("第二块积木", "两块！", blockFine(500, 325, "#8FB9A8", "#5E8A78", "#D4ECE2")) + tap("第三块积木", "三块！", blockFine(500, 245, "#F28C82", "#C45E56", "#FFD7D0")),
      },
      {
        text: ["会说“我自己来！”", "也会说“帮帮我”。"],
        tip: "两句都值得夸。今天想想自己做了哪件小事？",
        art: dayRoomFine() + tap("想想和妈妈", "真好！", at(300, 290, 1.25, girlFine()) + at(520, 260, 1.3, mumFine()) + `<g class="reward">${heart(408, 170, 1.5)}${heart(255, 130, 0.9)}${heart(510, 125, 0.9)}</g>`),
      },
    ],
  },
  {
    id: "bath",
    title: "刷牙洗澡噗噗泡",
    when: "洗澡前",
    colour: "#5CA3C6",
    pages: [
      {
        text: ["挤一点点草莓牙膏，", "小牙刷准备好了！"],
        tip: "让孩子点一下牙刷，再真的一起比一比“一颗豌豆大”的牙膏。",
        art: washRoomFine() + at(260, 275, 1.15, girlFine()) + tap("小牙刷", "挤好啦！", toothbrushFine(540, 320, -16) + `<g class="reward">${sparkle(600, 210, 1.2)}${sparkle(490, 230, 0.9)}</g>`),
      },
      {
        text: ["刷刷门牙，刷刷大牙，", "小牙齿亮晶晶！"],
        tip: "每点一次牙齿，一起张大嘴“啊——”刷三下。",
        art: washRoomFine() + tap("小牙齿", "亮晶晶！", happyToothFine(400, 290, 1.7) + `<g class="reward">${sparkle(250, 170, 1.3)}${sparkle(560, 165, 1.3)}${sparkle(520, 390, 1.0)}</g>`),
      },
      {
        text: ["咕噜咕噜，吐出来，", "小嘴巴香喷喷！"],
        tip: "鼓起腮帮子学小金鱼漱口，再轻轻吐掉。",
        art: washRoomFine() + basinBackFine() + `<g transform="translate(400,220) scale(1.22)">${girlFine()}</g>` + basinFrontFine() + tap("泡泡水花", "香喷喷！", sudsFine() + `<g class="reward">${sparkle(260, 165, 1.2)}${sparkle(550, 175, 1.2)}</g>`) + bubble(160, 210, 36) + bubble(645, 200, 40),
      },
      {
        text: ["跳进暖暖浴缸里，", "小黄鸭也来陪洗啦！"],
        tip: "点一点小黄鸭，听它嘎嘎笑。",
        art: washRoomFine() + tap("小黄鸭", "嘎嘎！", at(510, 240, 1.05, duckFine())) + at(315, 235, 1.02, girlFine()) + bathtubFine(),
      },
      {
        text: ["噗噗噗，泡泡满天飞，", "戳破它！啵、啵、啵！"],
        tip: "让孩子自己把所有大泡泡一个个点破，每点一个数一声。",
        art: washRoomFine() + at(400, 245, 1.0, girlFine()) + bathtubFine() + bubble(150, 155, 52) + bubble(310, 105, 38) + bubble(500, 110, 48) + bubble(655, 165, 54) + bubble(210, 245, 32) + bubble(610, 250, 34),
      },
      {
        text: ["大毛巾包成小鸭鸭，", "擦擦头，擦擦脚。"],
        tip: "洗完澡用连帽浴巾把宝宝裹起来抱紧，暖呼呼最有安全感。",
        art: dayRoomFine() + tap("小毛巾想想", "暖呼呼！", towelHoodFine(400, 285, 1.25) + `<g class="reward">${heart(235, 165, 1.2)}${heart(565, 165, 1.2)}</g>`),
      },
      {
        text: ["香香软软去睡觉，", "妈妈亲亲小脸蛋！"],
        tip: "闻一闻宝宝洗完澡香香的头发，说一句“好香呀”。",
        art: dayRoomFine() + tap("妈妈和想想", "好香呀！", at(295, 270, 1.32, mumFine()) + at(505, 310, 1.12, girlFine()) + `<g class="reward">${heart(400, 155, 1.5)}${sparkle(220, 150, 1.0)}${sparkle(590, 165, 1.0)}</g>`),
      },
    ],
  },
  {
    id: "fruits",
    title: "彩虹水果咔嚓嚓",
    when: "吃点心",
    colour: "#E47E58",
    pages: [
      {
        text: ["红红的草莓像爱心，", "点一下，甜滋滋！"],
        tip: "说说红色，再一起张嘴假装咬一口“咔嚓”。",
        art: picnicSceneFine() + tap("红草莓", "甜滋滋！", strawberryFine(400, 285, 1.45) + `<g class="reward">${heart(245, 150, 1.2)}${heart(555, 155, 1.1)}</g>`),
      },
      {
        text: ["弯弯的香蕉像月亮，", "剥开来，软绵绵！"],
        tip: "两只手一起做“剥香蕉皮”的动作：左边剥一下，右边剥一下。",
        art: picnicSceneFine() + tap("黄香蕉", "软绵绵！", bananaFine(400, 305, 1.45) + `<g class="reward">${sparkle(250, 185, 1.2)}${sparkle(560, 175, 1.2)}</g>`),
      },
      {
        text: ["绿皮红瓤大西瓜，", "咔嚓一口，汁多多！"],
        tip: "假装吐西瓜籽“噗、噗、噗”，宝宝通常都会笑出声。",
        art: picnicSceneFine() + tap("大西瓜", "咔嚓嚓！", watermelonFine(400, 320, 1.45) + `<g class="reward">${sparkle(240, 195, 1.2)}${sparkle(565, 195, 1.2)}</g>`),
      },
      {
        text: ["圆圆的橘子像太阳，", "滚呀滚，酸酸甜甜！"],
        tip: "闻一闻假想的橘子香味，深吸一口气“好香呀”。",
        art: picnicSceneFine() + tap("大橘子", "酸酸甜甜！", orangeFine(400, 295, 1.38) + `<g class="reward">${sparkle(240, 175, 1.2)}${sparkle(560, 175, 1.2)}</g>`),
      },
      {
        text: ["一串紫葡萄亮晶晶，", "一颗两颗数不清！"],
        tip: "用小手指顺着葡萄一颗一颗点着数。",
        art: picnicSceneFine() + tap("紫葡萄", "亮晶晶！", grapesFine(400, 295, 1.55) + `<g class="reward">${sparkle(255, 170, 1.1)}${sparkle(555, 170, 1.1)}</g>`),
      },
      {
        text: ["红黄绿橙紫都在这，", "拼一盘彩虹水果吧！"],
        tip: "指着果盘问宝宝：“今天最想先吃哪一种颜色呀？”",
        art: picnicSceneFine() + tap("草莓", "红草莓！", strawberryFine(225, 330, 0.72)) + tap("香蕉", "黄香蕉！", bananaFine(335, 365, 0.72)) + tap("西瓜", "大西瓜！", watermelonFine(475, 355, 0.72)) + tap("橘子", "圆橘子！", orangeFine(585, 335, 0.68)) + tap("葡萄", "紫葡萄！", grapesFine(400, 250, 0.72)),
      },
      {
        text: ["啊呜一口吃光光，", "小肚子真开心！"],
        tip: "拍拍小肚子夸一夸：“各种颜色都尝一口，身体真有劲儿！”",
        art: dayRoomFine() + tap("想想", "真好吃！", at(400, 275, 1.35, girlFine()) + `<g class="reward">${heart(250, 165, 1.3)}${heart(555, 165, 1.3)}${sparkle(400, 105, 1.2)}</g>`),
      },
    ],
  },
  {
    id: "vehicles",
    title: "滴滴叭叭去哪里？",
    when: "出门玩",
    colour: "#5B9A8B",
    pages: [
      {
        text: ["小红车，滴滴滴！", "轱辘转呀去公园。"],
        tip: "两只手握着空气方向盘，跟着一起喊“滴滴——”。",
        art: roadSceneFine() + tap("小红车", "滴——滴滴！", littleCarFine(400, 345, "#EC7B6E") + `<g class="reward">${sparkle(595, 340, 1.2)}</g>`),
      },
      {
        text: ["消防车，呜哇呜哇！", "跑得快，来帮忙！"],
        tip: "学一学消防车警笛“呜哇——呜哇——”，问车顶上长长的东西是什么（梯子）。",
        art: roadSceneFine() + tap("消防车", "呜哇——呜哇！", fireTruckFine(400, 345) + `<g class="reward">${sparkle(492, 240, 1.4)}${sparkle(530, 255, 0.95)}</g>`),
      },
      {
        text: ["小火车，呜——咔嚓咔嚓，", "长长队伍过山洞！"],
        tip: "大人和小宝排成一列，搭着肩膀原地“咔嚓咔嚓”走三步。",
        art: roadSceneFine() + tap("小火车", "呜——咔嚓咔嚓！", littleTrainFine(400, 345) + `<g class="reward">${cloudFine(545, 225, 0.55)}${cloudFine(585, 175, 0.42)}</g>`),
      },
      {
        text: ["大飞机，呼——飞上天，", "穿过软软白云朵！"],
        tip: "张开双臂当翅膀，在客厅里轻轻“飞”一小圈。",
        art: skySceneFine() + tap("大飞机", "呼——飞起来！", airplaneFine(400, 265) + `<g class="reward">${sparkle(605, 200, 1.3)}${sparkle(215, 220, 1.0)}</g>`),
      },
      {
        text: ["小帆船，哗啦啦，", "顺着海风摇呀摇。"],
        tip: "抱着宝宝左右轻轻摇晃，感受“像小船在海上晃”。",
        art: seaSceneFine() + tap("小帆船", "哗啦啦！", sailboatFine(400, 305) + `<g class="reward">${sparkle(545, 185, 1.1)}</g>`),
      },
      {
        text: ["车车停在窗外面，", "是谁坐在里面呀？"],
        tip: "先问“猜猜谁来接我们啦？”，等孩子点开再揭晓！",
        art: roadSceneFine() + peek("小红车", "是小兔！", at(400, 260, 1.05, bunnyFine()), littleCarFine(400, 345, "#7DB4C9")),
      },
      {
        text: ["玩了一圈回家啦，", "明天再去兜风吧！"],
        tip: "出门回家前可以念这句，帮宝宝顺滑结束户外玩耍。",
        art: meadowFine() + tap("想想和小熊", "回家啦！", at(315, 295, 1.22, girlFine()) + at(515, 315, 1.0, bearFine()) + `<g class="reward">${heart(415, 165, 1.45)}</g>`),
      },
    ],
  },
  {
    id: "emotions",
    title: "生气的小乌云飞走啦",
    when: "有点生气",
    colour: "#8478A6",
    pages: [
      {
        text: ["头顶飘来小乌云，", "想想现在有点气。"],
        tip: "不急着讲道理，先帮宝宝命名：“头顶飘来一朵小乌云，好生气呀。”",
        art: dayRoomFine() + at(400, 330, 1.18, girlFine("sad")) + tap("小乌云", "哼！好生气！", greyCloudFine(400, 130, 1.05)),
      },
      {
        text: ["气呼呼，跺跺脚！", "咚、咚、咚，不打人。"],
        tip: "真的陪宝宝原地用力跺三下脚，把身体里的力气安全放出来。",
        art: dayRoomFine() + tap("左脚", "咚！", footFine(240, "#E9736A")) + tap("右脚", "咚！", footFine(450, "#F3B562")),
      },
      {
        text: ["深深吸一口草莓香，", "呼——把乌云吹走！"],
        tip: "点破灰灰的小泡泡，每点一个一起长长地“呼——”吹一口气。",
        art: meadowFine() + at(240, 310, 1.1, girlFine()) + tap("第一朵乌云", "呼——飞走啦！", greyCloudFine(490, 185, 0.78), { mode: "burst" }) + tap("第二朵乌云", "呼——散开啦！", greyCloudFine(640, 260, 0.65), { mode: "burst" }) + bubble(435, 295, 38) + bubble(565, 135, 32),
      },
      {
        text: ["点一点，吹个大泡泡，", "烦恼装进泡泡里！"],
        tip: "把剩下的泡泡全部戳破，坏心情也跟着“啵”一下散开啦。",
        art: meadowFine() + at(400, 325, 1.12, girlFine()) + bubble(180, 175, 50) + bubble(335, 125, 44) + bubble(500, 130, 52) + bubble(640, 195, 46),
      },
      {
        text: ["小乌云飘远啦，", "大太阳探出头！"],
        tip: "点一下太阳，让阳光照亮整页画面。",
        art: sunlessMeadowFine() + tap("大太阳", "亮晶晶！", happySunFine(400, 215, 1.2) + `<g class="reward">${sparkle(180, 150, 1.2)}${sparkle(620, 155, 1.2)}</g>`),
      },
      {
        text: ["妈妈张开大臂弯，", "抱一抱，心软软。"],
        tip: "此时真地抱紧五秒钟，感受彼此的心跳慢下来。",
        art: dayRoomFine() + tap("抱一抱", "心里暖暖的！", at(300, 262, 1.4, mumFine(true) + at(122, 42, 0.75, girlFine()) + mumHugArmFine()) + `<g class="reward">${heart(490, 140, 1.6)}${heart(560, 95, 1)}${heart(220, 110, 1.1)}</g>`),
      },
      {
        text: ["生气也没关系，", "吹吹泡泡就会好！"],
        tip: "平时开心时也多翻这本，真生气时宝宝就会记得“吹泡泡”。",
        art: meadowFine() + tap("想想和小兔", "我好啦！", at(325, 295, 1.2, girlFine()) + at(520, 315, 0.98, bunnyFine()) + `<g class="reward">${heart(420, 165, 1.4)}${sparkle(220, 175, 1.0)}${sparkle(610, 180, 1.0)}</g>`),
      },
    ],
  },
  {
    id: "seasons",
    title: "春风夏雨秋叶冬雪",
    when: "看窗外",
    colour: "#7FA65F",
    pages: [
      {
        text: ["春风轻轻吹过来，", "点一点，花朵开啦！"],
        tip: "让孩子逐个点亮草地上的小花，一起数开了几朵。",
        art: meadowFine() + tap("粉花", "开啦！", flower(210, 330, 3.0, "#F6A6B2") + `<g class="reward">${sparkle(210, 245, 1.0)}</g>`) + tap("黄花", "开啦！", flower(400, 285, 3.4, "#FBE082") + `<g class="reward">${sparkle(400, 195, 1.1)}</g>`) + tap("紫花", "开啦！", flower(595, 330, 3.0, "#C2A5DF") + `<g class="reward">${sparkle(595, 245, 1.0)}</g>`),
      },
      {
        text: ["夏天云朵鼓鼓的，", "滴答滴答下小雨！"],
        tip: "用手指在宝宝掌心轻轻点几下，像小雨滴落在手里。",
        art: pondFine() + tap("雨云朵", "滴答滴答！", rainCloudFine(400, 155, 1.2) + `<g class="reward">${raindropFine(310, 265, 1.0)}${raindropFine(400, 290, 1.1)}${raindropFine(490, 265, 1.0)}</g>`),
      },
      {
        text: ["小青蛙最爱夏天雨，", "跳上荷叶呱呱唱！"],
        tip: "点开荷叶或小青蛙，听真实的青蛙叫声！",
        art: pondFine() + tap("小青蛙", "呱呱呱！", at(400, 275, 1.28, frogFine()), { sound: "chinese-edible-frog" }),
      },
      {
        text: ["秋天大树换新衣，", "红枫叶呀转圈落！"],
        tip: "点一点枫叶，把手举高高学树叶飘呀飘落下来。",
        art: autumnSceneFine() + tap("红枫叶", "飘呀飘！", mapleLeafFine(240, 235, 1.35, "#E06D44", -18)) + tap("黄枫叶", "转圈圈！", mapleLeafFine(415, 185, 1.45, "#F0B64C", 14)) + tap("橙枫叶", "落下来！", mapleLeafFine(585, 255, 1.3, "#E68D45", -10)),
      },
      {
        text: ["冬天飘下白雪花，", "冰冰凉，软绵绵！"],
        tip: "点点飘落的雪花，把手搓暖暖哈一口热气。",
        art: snowSceneFine() + tap("大雪花", "冰冰凉！", sparkle(220, 175, 1.7, "#FFFFFF")) + tap("中雪花", "软绵绵！", sparkle(405, 145, 2.0, "#FFFFFF")) + tap("小雪花", "下雪啦！", sparkle(590, 195, 1.7, "#FFFFFF")) + at(400, 355, 1.0, bunnyFine()),
      },
      {
        text: ["滚两个圆圆大雪球，", "堆个笑眯眯小雪人！"],
        tip: "点一下小雪人，问宝宝雪人的鼻子是用什么做的（胡萝卜）。",
        art: snowSceneFine() + tap("小雪人", "冬天好！", snowmanFine(400, 295, 1.35) + `<g class="reward">${sparkle(235, 165, 1.1)}${sparkle(570, 165, 1.1)}</g>`),
      },
      {
        text: ["春夏秋冬都好玩，", "爸爸妈妈陪着看！"],
        tip: "看看今天窗外是什么天气，说说现在是哪一个季节吧。",
        art: meadowFine() + tap("全家福", "四季真美！", at(295, 275, 1.3, mumFine()) + at(505, 310, 1.15, girlFine()) + `<g class="reward">${heart(400, 155, 1.45)}${sparkle(215, 150, 1.0)}${sparkle(590, 150, 1.0)}</g>`),
      },
    ],
  },
  {
    id: "counting",
    title: "一二三，数一数！",
    when: "数数玩",
    colour: "#E2A642",
    pages: [
      {
        text: ["一！一轮暖暖大太阳，", "照得草地亮堂堂。"],
        tip: "伸出 1 根小手指，点一下大太阳，一起大声喊“一！”。",
        art: sunlessMeadowFine() + tap("太阳", "一！", happySunFine(400, 225, 1.3) + `<g class="reward">${sparkle(210, 160, 1.1)}${sparkle(590, 160, 1.1)}</g>`),
      },
      {
        text: ["二！两只长长小兔耳，", "竖起来，听风声。"],
        tip: "伸出 2 根手指做成兔耳朵放在头顶，数“一、二”。",
        art: meadowFine() + tap("第一只小兔", "一！", at(280, 305, 1.15, bunnyFine())) + tap("第二只小兔", "二！", at(520, 305, 1.15, bunnyFine())),
      },
      {
        text: ["三！三条金色小鲤鱼，", "池塘里，吐泡泡。"],
        tip: "从左到右一只一只点过去：一、二、三！",
        art: pondFine() + tap("第一条小鱼", "一！", goldfishFine(205, 385, 0.95, 1)) + tap("第二条小鱼", "二！", goldfishFine(410, 445, 1.0, -1)) + tap("第三条小鱼", "三！", goldfishFine(605, 395, 0.95, -1)),
      },
      {
        text: ["四！四朵香香小红花，", "点一朵，香一朵。"],
        tip: "让孩子手口一致点四朵花，最后问“一共有几朵呀？”。",
        art: meadowFine() + tap("花1", "一！", flower(175, 315, 2.7, "#F59A92")) + tap("花2", "二！", flower(325, 260, 2.7, "#FBE082")) + tap("花3", "三！", flower(475, 260, 2.7, "#9CCBE8")) + tap("花4", "四！", flower(625, 315, 2.7, "#C8A7E2")),
      },
      {
        text: ["五！五颗闪闪小星星，", "挂在天空眨眼睛。"],
        tip: "伸出一整只小手掌，五根手指正好配五颗小星星！",
        art: nightSkyFine() + tap("星星1", "一！", star(150, 200, 4.2)) + tap("星星2", "二！", star(275, 145, 4.2)) + tap("星星3", "三！", star(400, 185, 4.6)) + tap("星星4", "四！", star(525, 145, 4.2)) + tap("星星5", "五！", star(650, 200, 4.2)),
      },
      {
        text: ["一、二、三、四、五，", "五位好朋友都来啦！"],
        tip: "点每位小伙伴打招呼，数清一共有几位朋友。",
        art: meadowFine() + tap("小熊", "一！", at(145, 315, 0.85, bearFine())) + tap("小猫", "二！", at(275, 330, 0.82, catFine()), { sound: "domestic-cat" }) + tap("小兔", "三！", at(400, 315, 0.92, bunnyFine())) + tap("小青蛙", "四！", at(525, 330, 0.82, frogFine()), { sound: "chinese-edible-frog" }) + tap("小鸭", "五！", at(655, 325, 0.82, duckFine())),
      },
      {
        text: ["想想的小手真灵巧，", "拍拍五下表扬你！"],
        tip: "一起击掌五次：一、二、三、四、五，耶！",
        art: dayRoomFine() + tap("想想", "一二三四五，耶！", at(400, 275, 1.35, girlFine()) + `<g class="reward">${star(225, 155, 3.0)}${star(315, 115, 3.0)}${star(400, 95, 3.5)}${star(485, 115, 3.0)}${star(575, 155, 3.0)}</g>`),
      },
    ],
  },
];
