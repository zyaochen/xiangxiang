// Kid-first interactive mini-games, daily habit stars, English media ladder,
// and K1/K2/K3 parent roadmap for Xiangxiang's Family Hub.
(function () {
  "use strict";

  const PREF_KEY = "xiangxiang_hub_pref_v2";

  const DEFAULT_PREF = {
    theme: "day",
    font: "md",
    stage: "k1", // k1 (小班 3-4) | k2 (中班 4-5) | k3 (大班 5-6)
    voiceOn: true,
    habits: {},
    score: 0,
  };

  function loadPref() {
    try {
      const saved = JSON.parse(localStorage.getItem(PREF_KEY) || "{}");
      const merged = Object.assign({}, DEFAULT_PREF, saved, {
        habits: Object.assign({}, saved.habits || {}),
      });
      if (window.XXCore) {
        const sh = window.XXCore.getShared();
        merged.theme = sh.theme;
        merged.font = sh.font;
        merged.stage = sh.stage;
        merged.voiceOn = sh.voiceOn;
      }
      return merged;
    } catch {
      return Object.assign({}, DEFAULT_PREF, { habits: {} });
    }
  }

  const pref = loadPref();
  function savePref() {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify(pref));
      if (window.XXCore) {
        window.XXCore.setShared({
          theme: pref.theme,
          font: pref.font,
          stage: pref.stage,
          voiceOn: pref.voiceOn,
        });
      }
    } catch (_) {
      // Ignore storage quota / private mode errors.
    }
  }

  // Gentle synthesized chime + Xiaoxiao neural voice playback.
  let audioCtx = null;
  let neuralAudio = null;
  function playVoiceClip(stem) {
    if (!pref.voiceOn) return;
    try {
      if (neuralAudio) {
        neuralAudio.pause();
        neuralAudio.currentTime = 0;
      }
      neuralAudio = new Audio(`little/audio/voice/${stem}.mp3`);
      neuralAudio.volume = 0.9;
      neuralAudio.play().catch(() => {});
    } catch (_) {
      // Optional neural voice feedback.
    }
  }
  function playChime(ok) {
    if (!pref.voiceOn) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const notes = ok ? [523.25, 659.25, 783.99] : [330, 293.66];
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);
        gain.gain.setValueAtTime(0.001, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.09 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.24);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.26);
      });
    } catch (_) {
      // Audio playback is optional.
    }
  }

  // ---------- Stage metadata ----------
  const STAGES = {
    k1: {
      label: "🌱 小班（3–4 岁）",
      focus: "培养阅读与英语兴趣 · 每天 3 个象形字 · 一眼识数/比大小/识图形 · 生活自理起步",
      tonightTitle: "🌱 小班今晚 10 分钟陪玩组合",
      tonightSub: "点 1 本《小小绘本》→ 玩 2 题一眼识数 → 磨耳朵听 1 首《Super Simple Songs》",
      tonightLinks: [
        ["🐰 玩小小绘本", "little/"],
        ["🌿 听自然真音", "https://zyaochen.github.io/xiangxiang-encyclopedia/playground/?tab=quiz&mode=audio"],
        ["🎠 600 英语词卡", "https://zyaochen.github.io/xiangxiang-3to6/playground/?tab=words"],
      ],
    },
    k2: {
      label: "🌼 中班（4–5 岁）",
      focus: "亲子共读 + 看图练表达 · 10 以内加减 & 正倒数 1–100 · 中班下启跳绳/轮滑/音乐跳舞 & 英语 1v1 开口",
      tonightTitle: "🌼 中班今晚 10 分钟陪玩组合",
      tonightSub: "听 1 篇晓晓双语故事并让想想复述 3 句话 → 玩 3 题 10 以内加减 → 摇一次看图编故事",
      tonightLinks: [
        ["🌙 双语有声故事", "https://zyaochen.github.io/xiangxiang-3to6/playground/?tab=library"],
        ["🎨 听古典乐猜画", "https://zyaochen.github.io/xiangxiang-art-music/playground/?tab=quiz"],
        ["🏮 听成语小故事", "https://zyaochen.github.io/xiangxiang-culture-time/playground/?tab=idioms"],
      ],
    },
    k3: {
      label: "🚀 大班（5–6 岁）",
      focus: "20 以内加减 · 认钟表与认钱 · 大班启拼音歌/必背古诗/自然拼读/桥梁书/手部控笔写字",
      tonightTitle: "🚀 大班今晚 10 分钟陪玩组合",
      tonightSub: "玩 2 题 20 以内加减与认钟表 → 接龙 1 首必背古诗/拼音碰碰卡 → 逛小小商店算找零",
      tonightLinks: [
        ["🏙️ 小小商店找零", "https://zyaochen.github.io/xiangxiang-city-life/playground/?tab=shop"],
        ["🌍 地球昼夜小钟", "https://zyaochen.github.io/xiangxiang-atlas/playground/?tab=clock"],
        ["🏮 20 神话 & 20 历史", "https://zyaochen.github.io/xiangxiang-culture-time/playground/?tab=myths"],
      ],
    },
  };

  // ---------- Game 1: Math (stage-adaptive) ----------
  const MATH_ICONS = ["🍓", "🐻", "⭐", "🍎", "🐥", "🌸"];
  const SHAPES = [
    { name: "圆形", svg: '<circle cx="32" cy="32" r="22" fill="#E87A5D" />' },
    { name: "三角形", svg: '<polygon points="32,8 56,54 8,54" fill="#3B82F6" />' },
    { name: "正方形", svg: '<rect x="11" y="11" width="42" height="42" rx="4" fill="#2A9D8F" />' },
    { name: "五角星", svg: '<polygon points="32,6 39,23 58,24 43,36 48,55 32,44 16,55 21,36 6,24 25,23" fill="#F4A261" />' },
  ];

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function uniqueChoices(answer, min, max, count) {
    const set = new Set([answer]);
    let guard = 0;
    while (set.size < count && guard < 40) {
      guard++;
      const delta = randInt(-3, 3);
      const cand = Math.max(min, Math.min(max, answer + delta));
      set.add(cand);
    }
    while (set.size < count) set.add(randInt(min, max));
    return shuffle(Array.from(set));
  }

  function clockSvg(hour, half) {
    const minAngle = half ? 180 : 0;
    const hourAngle = ((hour % 12) + (half ? 0.5 : 0)) * 30;
    let ticks = "";
    for (let i = 1; i <= 12; i++) {
      const rad = ((i * 30 - 90) * Math.PI) / 180;
      const x = 60 + Math.cos(rad) * 42;
      const y = 60 + Math.sin(rad) * 42 + 4;
      ticks += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5A4634">${i}</text>`;
    }
    return `
      <svg viewBox="0 0 120 120" width="128" height="128" aria-label="小钟表">
        <circle cx="60" cy="60" r="54" fill="#FFFDF8" stroke="#C85A32" stroke-width="4" />
        ${ticks}
        <line x1="60" y1="60" x2="60" y2="30" stroke="#2F261E" stroke-width="4" stroke-linecap="round" transform="rotate(${hourAngle} 60 60)" />
        <line x1="60" y1="60" x2="60" y2="20" stroke="#C85A32" stroke-width="2.5" stroke-linecap="round" transform="rotate(${minAngle} 60 60)" />
        <circle cx="60" cy="60" r="4.5" fill="#C85A32" />
      </svg>`;
  }

  function buildMathQuestion(stage) {
    if (stage === "k1") {
      const mode = randInt(0, 2);
      if (mode === 0) {
        // Subitizing 1-6
        const n = randInt(1, 6);
        const ico = MATH_ICONS[randInt(0, MATH_ICONS.length - 1)];
        return {
          badge: "小班 · 一眼识数",
          prompt: `快用眼睛扫一下，一共有几个 ${ico}？`,
          visual: `<div class="mg-icons">${Array(n).fill(`<span>${ico}</span>`).join("")}</div>`,
          options: uniqueChoices(n, 1, 8, 3).map((v) => ({ label: `${v} 个`, ok: v === n })),
          okMsg: `太棒了！一眼就看出是 ${n} 个 ${ico}！`,
          hintMsg: `再指着慢慢数一遍：1、2……一共 ${n} 个哦！`,
        };
      }
      if (mode === 1) {
        // Compare size
        const a = randInt(1, 6);
        let b = randInt(1, 6);
        if (b === a) b = a === 6 ? 4 : a + 1;
        const ico = MATH_ICONS[randInt(0, MATH_ICONS.length - 1)];
        const ans = a > b ? "left" : "right";
        return {
          badge: "小班 · 比大小",
          prompt: `左边和右边，哪一盘的 ${ico} 更多？`,
          visual: `<div class="mg-compare"><div class="mg-plate"><b>左边</b><div>${ico.repeat(a)}</div></div><span class="mg-vs">VS</span><div class="mg-plate"><b>右边</b><div>${ico.repeat(b)}</div></div></div>`,
          options: [
            { label: "👈 左边多", ok: ans === "left" },
            { label: "👉 右边多", ok: ans === "right" },
          ],
          okMsg: `答对啦！${Math.max(a, b)} 比 ${Math.min(a, b)} 多！`,
          hintMsg: "我们一边配对一个，看看哪一边还剩下多出来的！",
        };
      }
      // Shape recognition
      const picked = shuffle(SHAPES).slice(0, 3);
      const target = picked[0];
      return {
        badge: "小班 · 识图形",
        prompt: `找一找，哪一个是「${target.name}」？`,
        visual: `<div class="mg-shapes">${shuffle(picked).map((s) => `<svg viewBox="0 0 64 64" width="60" height="60">${s.svg}</svg>`).join("")}</div>`,
        options: shuffle(picked).map((s) => ({
          label: `<svg viewBox="0 0 64 64" width="34" height="34" style="vertical-align:middle">${s.svg}</svg> ${s.name}`,
          ok: s.name === target.name,
        })),
        okMsg: `耶！认出「${target.name}」啦！`,
        hintMsg: `再摸一摸边角，看看哪一个是「${target.name}」？`,
      };
    }

    if (stage === "k2") {
      // Addition / subtraction within 10 with visual dots
      const isAdd = Math.random() < 0.6;
      if (isAdd) {
        const a = randInt(2, 6);
        const b = randInt(1, 10 - a);
        const ans = a + b;
        return {
          badge: "中班 · 10 以内加法",
          prompt: `盘子里先放了 ${a} 颗 🍓，妈妈又放进 ${b} 颗 🫐，合起来有几颗？`,
          visual: `<div class="mg-tenframe">${"🍓".repeat(a)} <span class="mg-op">+</span> ${"🫐".repeat(b)}</div>`,
          options: uniqueChoices(ans, 2, 10, 3).map((v) => ({ label: `${v}`, ok: v === ans })),
          okMsg: `超厉害！${a} + ${b} = ${ans}！`,
          hintMsg: `接着 ${a} 往后数 ${b} 个试试看～`,
        };
      }
      const total = randInt(5, 10);
      const eat = randInt(1, total - 1);
      const ans = total - eat;
      return {
        badge: "中班 · 10 以内减法",
        prompt: `原来有 ${total} 颗 🍓，想想吃掉了 ${eat} 颗，还剩几颗？`,
        visual: `<div class="mg-tenframe">${"🍓".repeat(ans)}<span class="mg-dim">${"🍓".repeat(eat)}</span></div>`,
        options: uniqueChoices(ans, 1, 9, 3).map((v) => ({ label: `${v}`, ok: v === ans })),
        okMsg: `真棒！${total} - ${eat} = ${ans}！`,
        hintMsg: `数一数前面亮晶晶还没吃掉的草莓哦～`,
      };
    }

    // k3: within 20 add/sub OR clock OR coins
    const mode = randInt(0, 2);
    if (mode === 0) {
      const hour = randInt(1, 12);
      const half = Math.random() < 0.5;
      const ansText = half ? `${hour}:30（${hour}点半）` : `${hour}:00（${hour}点整）`;
      const alt1 = half ? `${hour}:00（${hour}点整）` : `${hour}:30（${hour}点半）`;
      const h2 = (hour % 12) + 1;
      const alt2 = half ? `${h2}:30（${h2}点半）` : `${h2}:00（${h2}点整）`;
      return {
        badge: "大班 · 认识钟表",
        prompt: "小钟表现在指向几点啦？",
        visual: `<div class="mg-clock">${clockSvg(hour, half)}</div>`,
        options: shuffle([
          { label: ansText, ok: true },
          { label: alt1, ok: false },
          { label: alt2, ok: false },
        ]),
        okMsg: `太准啦！短针指着 ${hour}，现在就是 ${ansText}！`,
        hintMsg: "先看短粗的时针，再看细长的分针指着 12（整点）还是 6（半点）！",
      };
    }
    if (mode === 1) {
      // Money / coins within 20
      const p1 = randInt(3, 9);
      const p2 = randInt(2, 9);
      const ans = p1 + p2;
      return {
        badge: "大班 · 认钱买东西",
        prompt: `小商店里 🍎 ${p1} 元，🥛 ${p2} 元，一共要付几元？`,
        visual: `<div class="mg-tenframe">🍎 ${p1}元 <span class="mg-op">+</span> 🥛 ${p2}元 <span class="mg-op">=</span> 🪙 ?</div>`,
        options: uniqueChoices(ans, 5, 20, 3).map((v) => ({ label: `${v} 元`, ok: v === ans })),
        okMsg: `小小收银员上线！${p1} + ${p2} = ${ans} 元！`,
        hintMsg: `可以用凑十法：先把 ${p1} 凑成 10 再加剩下的哦！`,
      };
    }
    // Make-ten within 20
    const a = randInt(6, 9);
    const b = randInt(11 - a, 9);
    const ans = a + b;
    return {
      badge: "大班 · 20 以内凑十法",
      prompt: `想想算一算：${a} + ${b} = ？`,
      visual: `<div class="mg-tenframe"><strong>${a} + ${b} = ?</strong><div class="mg-sub">提示：把 ${b} 分出 ${10 - a} 帮 ${a} 凑成 10！</div></div>`,
      options: uniqueChoices(ans, 11, 20, 3).map((v) => ({ label: `${v}`, ok: v === ans })),
      okMsg: `太聪明了！${a} 凑 10 剩 ${b - (10 - a)}，答案就是 ${ans}！`,
      hintMsg: `${a} 还差 ${10 - a} 满 10，再加上剩下的 ${b - (10 - a)} 试试！`,
    };
  }

  // ---------- Game 2: Expression / Storytelling Spinner ----------
  const STORY_WHO = ["🐰 爱问为什么的小兔", "🐻 害羞的布丁熊", "🐱 戴红围巾的小花猫", "🦕 找不到妈妈的小恐龙", "👧 勇敢的想想"];
  const STORY_WHERE = ["☔ 下雨的公园滑梯旁", "🛒 热闹的菜市场", "🌙 亮晶晶的星空帐篷", "🚇 叮咚响的地铁站", "🏖️ 暖暖的游泳池边"];
  const STORY_PROP = ["🍓 一颗超大草莓", "🎈 飞上树的蓝气球", "🔦 会发光的小手电", "☂️ 一把彩虹小雨伞", "🗺️ 一张神秘藏宝图"];
  const EXPRESSION_PROMPTS = [
    "读完绘本别考背诵！试试问：「你最喜欢刚才哪一页？为什么呀？」",
    "睡前 3 句话小广播：「今天最开心的一件事是什么？有没有哪一下觉得有点难？」",
    "角色互换超管用：「今晚想想当小老师，把刚才那页故事讲给小熊布丁听好不好？」",
    "用「先……然后……最后……」帮孩子把一件事说清楚，妈妈只帮忙接词不打断！",
  ];

  // ---------- Game 3: Daily Habits, Social & Safety Scenarios ----------
  const SAFETY_SCENARIOS = [
    {
      tag: "安全规范",
      icon: "🍬",
      q: "在公园门口，一个笑眯眯的陌生人拿出糖果说「我带你去找妈妈」，想想应该怎么办？",
      options: [
        { label: "🚫 大声说「不行！」，立刻回到熟悉的大人或穿制服工作人员身边", ok: true },
        { label: "🍭 接过糖果跟他去门口看看", ok: false },
      ],
      okMsg: "超棒！不跟陌生人走、不拿陌生人食物，保护自己第一名！",
      hintMsg: "记住安全红线：再好吃的糖果也不能跟陌生人走哦！",
    },
    {
      tag: "安全规范",
      icon: "🔥",
      q: "看到桌上有打火机，或者水边很深的池塘，想想应该怎么做？",
      options: [
        { label: "✋ 不玩火、不独自靠近深水边，离得远远的", ok: true },
        { label: "👀 趁大人不注意按一下玩玩", ok: false },
      ],
      okMsg: "安全小卫士！水火无情，绝不玩水玩火！",
      hintMsg: "打火机和深水边非常危险，小手一定要远离哦！",
    },
    {
      tag: "安全规范",
      icon: "📞",
      q: "万一在商场和爸妈走散了，站在原地找穿制服的工作人员时，需要说出什么？",
      options: [
        { label: "🏠 说出自己家地址和爸爸/妈妈的手机号（平时当儿歌背熟）", ok: true },
        { label: "🏃 自己往商场外面跑着找", ok: false },
      ],
      okMsg: "太冷静啦！记住地址和爸爸手机号，原地找穿制服的工作人员！",
      hintMsg: "不要自己乱跑，原地找穿制服工作人员报爸爸手机号最安全！",
    },
    {
      tag: "社交原则",
      icon: "🤝",
      q: "在幼儿园或者游乐场，如果有小朋友推了你、让你觉得不舒服或受了委屈，怎么办？",
      options: [
        { label: "💛 大声说「不可以推我！」，并且回家一定要告诉爸爸妈妈", ok: true },
        { label: "🤐 藏在心里害怕，什么都不敢说", ok: false },
      ],
      okMsg: "勇敢的想想！受到任何伤害或委屈，爸爸妈妈永远是你最稳的靠山！",
      hintMsg: "不管发生什么，一定要第一时间告诉爸爸妈妈，我们永远保护你！",
    },
    {
      tag: "社交原则",
      icon: "👴",
      q: "在小区电梯里遇到提着菜篮子的老奶奶，还有比自己小的小弟弟，应该怎么做？",
      options: [
        { label: "😊 微笑问好、尊老爱幼，不推挤、不欺负比自己小的小朋友", ok: true },
        { label: "😤 抢先挤进去，把小弟弟推到旁边", ok: false },
      ],
      okMsg: "礼貌又善良！尊老爱幼、以诚待人，大家都喜欢想想！",
      hintMsg: "我们约好啦：尊老爱幼，友善真诚，绝不欺负别人哦！",
    },
    {
      tag: "生活习惯",
      icon: "🪥",
      q: "吃完晚饭准备讲睡前故事啦，上床前哪两件小事要自己先做好？",
      options: [
        { label: "✨ 自己洗脸刷牙，并把玩完的玩具放回小筐里", ok: true },
        { label: "🧸 玩具撒一地，不刷牙直接钻被窝", ok: false },
      ],
      okMsg: "自理小达人！早晚洗脸刷牙、自己整理玩具，牙齿和房间都亮晶晶！",
      hintMsg: "晚上不刷牙，小蛀牙细菌会开派对哦，先洗脸刷牙收玩具吧！",
    },
    {
      tag: "生活习惯",
      icon: "👕",
      q: "早上起床和上完厕所后，下面哪件事是想想可以练习自己做的？",
      options: [
        { label: "🌟 自己穿脱衣服、自己擦干净小屁屁，再用肥皂洗手", ok: true },
        { label: "🙈 全部等大人帮忙，自己什么也不试", ok: false },
      ],
      okMsg: "太厉害了！穿衣、擦屁屁、洗手一步步自己来，越来越独立！",
      hintMsg: "慢慢练就会越来越顺手，自己穿脱衣、擦屁屁和洗手超神气！",
    },
  ];

  // ---------- Game 4: Hanzi / Pinyin / Poetry ----------
  const HANZI_CARDS = [
    { char: "日", hint: "像天上圆圆的太阳，中间一横是光芒", words: "红日 · 日出" },
    { char: "月", hint: "像夜空里弯弯的月牙", words: "月亮 · 明月" },
    { char: "山", hint: "像三座连在一起高高低低的山峰", words: "高山 · 爬山" },
    { char: "水", hint: "像一条弯弯流淌的小河和溅起的水花", words: "喝水 · 河水" },
    { char: "火", hint: "像熊熊跳动的火苗", words: "火车 · 萤火虫" },
    { char: "木", hint: "像一棵有树干、树枝和树根的大树", words: "积木 · 树木" },
  ];
  const PINYIN_CARDS = [
    { sheng: "b", yun: "ā", full: "bā", word: "八（数字 8）", rhyme: "右下半圆 b b b，b - ā → bā！" },
    { sheng: "m", yun: "ā", full: "mā", word: "妈（最爱的妈妈）", rhyme: "两个门洞 m m m，m - ā → mā！" },
    { sheng: "h", yun: "uā", full: "huā", word: "花（春天的花朵）", rhyme: "像把椅子 h h h，h - u - ā → huā！" },
    { sheng: "y", yun: "ú", full: "yú", word: "鱼（游来游去的小鱼）", rhyme: "y 见 ü 擦干泪，y - ú → yú！" },
  ];
  const POEMS = [
    { title: "《咏鹅》· 骆宾王", lead: "鹅，鹅，鹅，曲项向天歌。", ask: "下一句是什么？", ans: "白毛浮绿水，红掌拨清波。", wrong: "春眠不觉晓，处处闻啼鸟。" },
    { title: "《静夜思》· 李白", lead: "床前明月光，疑是地上霜。", ask: "下一句是什么？", ans: "举头望明月，低头思故乡。", wrong: "野火烧不尽，春风吹又生。" },
    { title: "《春晓》· 孟浩然", lead: "春眠不觉晓，处处闻啼鸟。", ask: "下一句是什么？", ans: "夜来风雨声，花落知多少。", wrong: "谁知盘中餐，粒粒皆辛苦。" },
    { title: "《悯农》· 李绅", lead: "锄禾日当午，汗滴禾下土。", ask: "下一句是什么？", ans: "谁知盘中餐，粒粒皆辛苦。", wrong: "白日依山尽，黄河入海流。" },
  ];

  // ---------- English Listening Ladder (from user mindnote) ----------
  const EN_LADDER = {
    tpr: {
      title: "🎵 TPR 儿歌磨耳朵（小班起步 · 尊重静默期）",
      tip: "兴趣是第一位！每天放 10–15 分钟当背景音，边听边做动作，不考翻译、不逼开口。",
      items: [
        { name: "《Super Simple Songs》", tag: "洗脑律动", desc: "旋律超洗脑、语速友好，配合肢体动作孩子自然会跟着哼唱。" },
        { name: "游乐场 600 有声英语词卡", tag: "Jenny 甜美女声", desc: "点图听美式甜美女声朗读，随时跟读生活高频词。", url: "https://zyaochen.github.io/xiangxiang-3to6/playground/?tab=words" },
      ],
    },
    starter: {
      title: "🐣 入门互动动画（小班下 ~ 中班上）",
      tip: "画面直观、词汇重复率高，帮孩子把声音和真实画面直接挂钩。",
      items: [
        { name: "《Wow English》", tag: "真人外教", desc: "外教 Steve 与小鸟 Maggie 真人互动超欢乐，喜剧夸张动作秒懂词意。" },
        { name: "《Didi's Day》", tag: "每日一句", desc: "贴近日常起床吃饭玩耍的每日一句开口神器。" },
        { name: "《Yakka Dee》", tag: "BBC 单词", desc: "BBC 出品单词魔性洗脑，一集把一个高频词玩透，孩子特别爱跟着喊。" },
      ],
    },
    levelup: {
      title: "🦊 能力提升动画（中班）",
      tip: "听懂常用词后进入完整故事情节，自然吸收句型与语法；中班下学期再安排 1v1 外教开口。",
      items: [
        { name: "《Big Muzzy》", tag: "牛津经典", desc: "牛津大学经典外星人故事动画，在笑声里自然磨出基础语法语感。" },
        { name: "《动物王国大冒险》", tag: "探险对话", desc: "边跟着小动物探险边听真实高频对话，拓展科普词汇。" },
        { name: "《Little Fox》", tag: "科学分级", desc: "从 Level 1 起步的科学分级动画故事库，循序渐进无缝衔接分级阅读。" },
      ],
    },
    fluent: {
      title: "🐷 流利运用动画 & 分级阅读（中班下 ~ 大班）",
      tip: "积累足够听力词汇后，大班再启自然拼读与桥梁书，亲子共读牛津树 / RAZ / 洪恩英语。",
      items: [
        { name: "《小猪佩奇》", tag: "地道日常", desc: "最地道的英式家庭生活用语库，涵盖公园、旅行、医院等真实场景。" },
        { name: "《小鼠波波》", tag: "童趣视角", desc: "画面明快柔和、语速适中，保持轻松愉悦的英语阅读兴趣。" },
        { name: "《蓝色小考拉》", tag: "BBC 语感", desc: "BBC 出品温柔礼貌的日常语感培养，特别适合睡前温和听看。" },
        { name: "牛津树 / RAZ / 洪恩英语", tag: "亲子共读", desc: "认识 26 字母 → 亲子共读绘本 → 大班自然拼读 & 桥梁书过渡。" },
      ],
    },
  };

  // ---------- Daily Habits & Sports Stars ----------
  const DAILY_HABITS = [
    { id: "brush", icon: "🪥", label: "早晚洗脸刷牙" },
    { id: "toilet", icon: "🧻", label: "自己擦PP洗手" },
    { id: "dress", icon: "👕", label: "自己穿脱衣服" },
    { id: "tidy", icon: "🧹", label: "自己整理收玩具" },
    { id: "read", icon: "📖", label: "今天亲子共读啦" },
    { id: "swim", icon: "🏊", label: "游泳（每周2次）" },
    { id: "sport", icon: "🪢", label: "跳绳/轮滑/律动" },
  ];

  // ---------- 3-Year Parent Roadmap (exact sync with user mindnote) ----------
  const ROADMAP = {
    k1: [
      {
        title: "📖 语文 · 兴趣 + 识字起步",
        points: [
          "小班下学期开始重点抓阅读习惯：输入靠各类绘本 + 清华附推荐百本书单",
          "识字起步：洪恩识字节奏（约 3 个/天、15 个/周，累计冲刺学前 700+ 字）",
          "暂不学拼音、古诗背诵和写字（留到大班，避免提前学遗忘与伤手）",
        ],
      },
      {
        title: "🌈 英语 · 兴趣第一，尊重静默期",
        points: [
          "磨耳朵为主：TPR 儿歌《Super Simple Songs》+ 入门动画《Wow English》《Didi's Day》《Yakka Dee》",
          "认识 26 个字母，搭配洪恩英语词汇与 600 有声词卡轻松跟读",
          "允许较长的语言静默期，不强迫翻译和背诵",
        ],
      },
      {
        title: "🔢 数学 · 数感启蒙",
        points: [
          "核心内容：比大小、识图形、一眼识数、正数和倒数 1–20",
          "工具节奏：洪恩数学（约每周 2 次，按小班计划稳步走）+ 摩比爱数学作趣味补充",
        ],
      },
      {
        title: "🏊 运动兴趣 & 🛡️ 生活安全习惯",
        points: [
          "运动：坚持游泳（2 次/周），多做大户外跑跳",
          "生活自理：早晚洗脸刷牙、自己擦 PP、自己穿脱衣服、自己整理打扫",
          "社交与安全：尊老爱幼不欺负人、受伤害一定告诉爸妈；不玩水火、不跟陌生人走、记牢家庭地址与爸爸手机号",
        ],
      },
    ],
    k2: [
      {
        title: "📖 语文 · 稳固阅读 + 练习表达输出",
        points: [
          "持续输入：清华附百本书单 + 多题材绘本，每天固定亲子共读时间",
          "重点补强「输出与表达」：读完不考背诵，用「先/然后/最后」和角色扮演鼓励复述故事",
          "识字继续按 15 个/周稳步推进（搭配《成长手账》200 象形字加深字源记忆）",
        ],
      },
      {
        title: "🌈 英语 · 动画进阶 + 中班下启开口",
        points: [
          "进阶动画：《Big Muzzy》《动物王国大冒险》《Little Fox》→ 过渡到《小猪佩奇》《小鼠波波》《蓝色小考拉》",
          "亲子共读：牛津树 / RAZ / 英文原版书，继续攒足听力词汇",
          "说：中班下学期再引入 1v1 外教开口，顺其自然度过静默期",
        ],
      },
      {
        title: "🔢 数学 · 10 以内加减 + 数到 100",
        points: [
          "核心内容：10 以内加减法（用十格阵和实物理解分合）、正数和倒数 1–100",
          "工具组合：洪恩数学中班进度 + 摩比爱数学 / 摩比爱计算趣味拓展",
        ],
      },
      {
        title: "🤸 运动与艺术拓展",
        points: [
          "继续游泳 2 次/周；中班下学期开启「跳绳」（学前必会）与「轮滑」",
          "中班开启「音乐」与「跳舞」兴趣培养（搭配名画古典乐馆听曲律动）",
          "持续巩固生活自理、以诚待人与安全边界",
        ],
      },
    ],
    k3: [
      {
        title: "📖 语文 · 学前四大目标收官",
        points: [
          "识字收官 700+，进入自主桥梁书阅读与自信复述表达",
          "大班/下学期再学拼音（会读会拼写，配合拼音歌，不易遗忘）",
          "大班开始背诵小学一/二年级必背古诗词；手部力量成熟后再练写字（书法留待上小学后）",
        ],
      },
      {
        title: "🌈 英语 · 自然拼读 + 桥梁书",
        points: [
          "在充足听力词汇基础上，大班启动自然拼读（牛津树体系）",
          "阅读过渡到桥梁书（介于图画书与章节书之间）+ 流利运用原版动画",
          "保持 1v1 交流与生活英文对话，听/读/说均衡落地",
        ],
      },
      {
        title: "🔢 数学 · 20 以内加减 + 钟表与钱",
        points: [
          "核心内容：20 以内加减法（凑十/破十法）、认识钟表（整点半点）、认识钱币与找零、规范书写数字",
          "配合《成长手账》新加坡 CPA 与《城市生活馆》小小商店游戏实战",
        ],
      },
      {
        title: "🏅 运动收官 & 入学自理准备",
        points: [
          "巩固跳绳、游泳、轮滑与音乐舞蹈习惯，保持每天充足户外护眼",
          "独立完成洗漱、穿衣、整理物品，熟练掌握求助与安全规范，从容迈入小学",
        ],
      },
    ],
  };

  // ---------- DOM Wiring ----------
  const btnTheme = document.getElementById("btn-theme");
  const btnFont = document.getElementById("btn-font");
  const themeNames = { day: "☀️ 暖纸", sepia: "🍑 暖杏", night: "🌙 暗夜" };
  const fontNames = { md: "A 标准", lg: "A+ 大字", xl: "A++ 特大" };

  function applyThemeAndFont() {
    document.body.classList.toggle("sepia", pref.theme === "sepia");
    document.body.classList.toggle("night", pref.theme === "night");
    document.body.classList.toggle("font-lg", pref.font === "lg");
    document.body.classList.toggle("font-xl", pref.font === "xl");
    btnTheme.textContent = themeNames[pref.theme] || themeNames.day;
    btnFont.textContent = fontNames[pref.font] || fontNames.md;
  }

  btnTheme.addEventListener("click", () => {
    const order = ["day", "sepia", "night"];
    pref.theme = order[(order.indexOf(pref.theme) + 1) % order.length];
    savePref();
    applyThemeAndFont();
  });

  btnFont.addEventListener("click", () => {
    const order = ["md", "lg", "xl"];
    pref.font = order[(order.indexOf(pref.font) + 1) % order.length];
    savePref();
    applyThemeAndFont();
  });

  const btnVoice = document.getElementById("btn-voice");
  function syncVoiceBtn() {
    if (!btnVoice) return;
    btnVoice.textContent = pref.voiceOn ? "🔊 语音" : "🔇 静音";
    btnVoice.setAttribute("aria-pressed", pref.voiceOn ? "true" : "false");
  }
  if (btnVoice) {
    btnVoice.addEventListener("click", () => {
      pref.voiceOn = !pref.voiceOn;
      if (!pref.voiceOn && neuralAudio) neuralAudio.pause();
      savePref();
      syncVoiceBtn();
    });
    syncVoiceBtn();
  }

  // Score badge
  function bumpScore() {
    pref.score = (pref.score || 0) + 1;
    savePref();
    const el = document.getElementById("star-score");
    if (el) el.textContent = String(pref.score);
  }

  // Stage switcher (syncs top pills, tonight card, active mini-game, and roadmap tab)
  let activeGame = "math";
  let safetyIdx = 0;
  let litIdx = 0;

  function renderTonight() {
    const s = STAGES[pref.stage] || STAGES.k1;
    const tEl = document.getElementById("tonight-title");
    const subEl = document.getElementById("tonight-sub");
    const focusEl = document.getElementById("stage-focus-line");
    const actEl = document.getElementById("tonight-actions");
    if (tEl) tEl.textContent = s.tonightTitle;
    if (subEl) subEl.textContent = s.tonightSub;
    if (focusEl) focusEl.textContent = `${s.label} 重点：${s.focus}`;
    if (actEl) {
      actEl.innerHTML = "";
      s.tonightLinks.forEach(([label, href], i) => {
        const a = document.createElement("a");
        a.className = i === 0 ? "btn-main" : "btn-sub";
        a.href = href;
        a.textContent = label;
        actEl.appendChild(a);
      });
    }
  }

  function renderRoadmap(stageKey) {
    const box = document.getElementById("roadmap-grid");
    if (!box) return;
    document.querySelectorAll("[data-rm-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-rm-tab") === stageKey);
    });
    const list = ROADMAP[stageKey] || ROADMAP.k1;
    box.innerHTML = list
      .map(
        (card) => `
      <div class="rm-card">
        <h3>${card.title}</h3>
        <ul>${card.points.map((p) => `<li>${p}</li>`).join("")}</ul>
      </div>`
      )
      .join("");
  }

  function setStage(stageKey) {
    if (!STAGES[stageKey]) return;
    pref.stage = stageKey;
    savePref();
    document.querySelectorAll("[data-stage-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-stage-btn") === stageKey);
    });
    renderTonight();
    renderRoadmap(stageKey);
    renderActiveGame();
  }

  document.querySelectorAll("[data-stage-btn]").forEach((btn) => {
    btn.addEventListener("click", () => setStage(btn.getAttribute("data-stage-btn")));
  });
  document.querySelectorAll("[data-rm-tab]").forEach((btn) => {
    btn.addEventListener("click", () => renderRoadmap(btn.getAttribute("data-rm-tab")));
  });

  // ---------- Mini-Game Stage Rendering ----------
  const gameBoard = document.getElementById("game-board");

  function bindQuizOptions(container, options, okMsg, hintMsg, onNext) {
    const fb = container.querySelector(".mg-feedback");
    const optWrap = container.querySelector(".mg-options");
    optWrap.innerHTML = "";
    options.forEach((opt) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mg-opt-btn";
      b.innerHTML = opt.label;
      b.addEventListener("click", () => {
        if (opt.ok) {
          playChime(true);
          playVoiceClip("hub_great");
          bumpScore();
          b.classList.add("is-ok");
          fb.className = "mg-feedback ok";
          fb.innerHTML = `🎉 ${okMsg} <button type="button" class="mg-next-inline">再来一题 →</button>`;
          fb.querySelector(".mg-next-inline").addEventListener("click", onNext);
        } else {
          playChime(false);
          playVoiceClip("hub_try");
          b.classList.add("is-no");
          fb.className = "mg-feedback hint";
          fb.textContent = `💡 ${hintMsg}`;
        }
      });
      optWrap.appendChild(b);
    });
  }

  function renderMathGame() {
    const q = buildMathQuestion(pref.stage);
    gameBoard.innerHTML = `
      <div class="mg-head">
        <span class="mg-badge">${q.badge}</span>
        <button type="button" class="ctrl-btn" id="mg-refresh">🔄 换一题</button>
      </div>
      <div class="mg-prompt">${q.prompt}</div>
      ${q.visual}
      <div class="mg-options"></div>
      <div class="mg-feedback">👆 让想想伸出小手指，点一个答案试试看！</div>`;
    gameBoard.querySelector("#mg-refresh").addEventListener("click", renderMathGame);
    bindQuizOptions(gameBoard, q.options, q.okMsg, q.hintMsg, renderMathGame);
  }

  function renderStorySpinner() {
    const who = STORY_WHO[randInt(0, STORY_WHO.length - 1)];
    const where = STORY_WHERE[randInt(0, STORY_WHERE.length - 1)];
    const prop = STORY_PROP[randInt(0, STORY_PROP.length - 1)];
    const tip = EXPRESSION_PROMPTS[randInt(0, EXPRESSION_PROMPTS.length - 1)];
    gameBoard.innerHTML = `
      <div class="mg-head">
        <span class="mg-badge">🎤 练表达 · 看图编 1 分钟小故事</span>
        <button type="button" class="ctrl-btn" id="mg-spin">🎲 再摇 3 个故事宝物</button>
      </div>
      <div class="mg-spinner">
        <div class="mg-slot"><span>谁？</span><strong>${who}</strong></div>
        <div class="mg-slot"><span>在哪里？</span><strong>${where}</strong></div>
        <div class="mg-slot"><span>神奇宝物</span><strong>${prop}</strong></div>
      </div>
      <div class="mg-scaffold">
        <div><b>① 先说开头：</b>「有一天，${who} 来到了 ${where}……」</div>
        <div><b>② 遇到了什么？</b>「突然发现了一件神奇的东西——${prop}！」</div>
        <div><b>③ 最后呢？</b> 请想想接着编完结局，说完点下面领一颗故事小星星！</div>
      </div>
      <div class="mg-actions-row">
        <button type="button" class="btn-main" id="mg-story-done">⭐ 想想讲完啦！领星星</button>
        <a class="btn-sub" href="https://zyaochen.github.io/xiangxiang-3to6/playground/?tab=library">🌙 去听 120 篇双语故事</a>
      </div>
      <div class="mg-feedback hint">💬 爸妈练表达小妙招：${tip}</div>`;
    gameBoard.querySelector("#mg-spin").addEventListener("click", () => {
      playVoiceClip("hub_story");
      renderStorySpinner();
    });
    gameBoard.querySelector("#mg-story-done").addEventListener("click", () => {
      playChime(true);
      playVoiceClip("hub_great");
      bumpScore();
      const fb = gameBoard.querySelector(".mg-feedback");
      fb.className = "mg-feedback ok";
      fb.textContent = "🎉 太会讲故事啦！小小故事大王收获 1 颗闪亮星星！";
    });
  }

  function renderSafetyGame() {
    const sc = SAFETY_SCENARIOS[safetyIdx % SAFETY_SCENARIOS.length];
    const next = () => {
      safetyIdx = (safetyIdx + 1) % SAFETY_SCENARIOS.length;
      renderSafetyGame();
    };
    gameBoard.innerHTML = `
      <div class="mg-head">
        <span class="mg-badge">🛡️ ${sc.tag}（${(safetyIdx % SAFETY_SCENARIOS.length) + 1}/${SAFETY_SCENARIOS.length}）</span>
        <button type="button" class="ctrl-btn" id="mg-next-sc">➡️ 下一幕</button>
      </div>
      <div class="mg-scene-ico">${sc.icon}</div>
      <div class="mg-prompt">${sc.q}</div>
      <div class="mg-options mg-options-col"></div>
      <div class="mg-feedback">👆 爸妈把情景念出来，请想想自己选一选！</div>`;
    gameBoard.querySelector("#mg-next-sc").addEventListener("click", next);
    bindQuizOptions(gameBoard, sc.options, sc.okMsg, sc.hintMsg, next);
  }

  function renderLiteracyGame() {
    if (pref.stage === "k3") {
      // Alternate Pinyin & Grade 1-2 required poetry for K3
      if (litIdx % 2 === 0) {
        const card = PINYIN_CARDS[(litIdx >> 1) % PINYIN_CARDS.length];
        const next = () => {
          litIdx++;
          renderLiteracyGame();
        };
        gameBoard.innerHTML = `
          <div class="mg-head">
            <span class="mg-badge">🚀 大班 · 拼音碰碰卡</span>
            <button type="button" class="ctrl-btn" id="mg-lit-next">🔄 换一张</button>
          </div>
          <div class="mg-pinyin"><span>${card.sheng}</span><b>+</b><span>${card.yun}</span><b>=</b><strong>${card.full}</strong></div>
          <div class="mg-prompt">拼一拼：${card.word}</div>
          <div class="mg-feedback ok">🎵 拼音歌口诀：${card.rhyme}</div>
          <div class="mg-actions-row">
            <button type="button" class="btn-main" id="mg-py-ok">⭐ 我会拼读啦！领星星</button>
          </div>`;
        gameBoard.querySelector("#mg-lit-next").addEventListener("click", next);
        gameBoard.querySelector("#mg-py-ok").addEventListener("click", () => {
          playChime(true);
          bumpScore();
          next();
        });
        return;
      }
      const p = POEMS[(litIdx >> 1) % POEMS.length];
      const next = () => {
        litIdx++;
        renderLiteracyGame();
      };
      gameBoard.innerHTML = `
        <div class="mg-head">
          <span class="mg-badge">🚀 大班 · 小学必背古诗接龙</span>
          <button type="button" class="ctrl-btn" id="mg-lit-next">🔄 换一首</button>
        </div>
        <div class="mg-prompt">${p.title}：<b>${p.lead}</b> ${p.ask}</div>
        <div class="mg-options mg-options-col"></div>
        <div class="mg-feedback">🎵 跟着爸爸妈妈一起轻声念出来～</div>`;
      gameBoard.querySelector("#mg-lit-next").addEventListener("click", next);
      bindQuizOptions(
        gameBoard,
        shuffle([
          { label: p.ans, ok: true },
          { label: p.wrong, ok: false },
        ]),
        `接对啦！${p.lead} ${p.ans}`,
        "再轻轻读一遍上句韵脚，猜猜是哪一句～",
        next
      );
      return;
    }

    // K1 / K2: Pictograph Hanzi (3 words/day gentle pace)
    const h = HANZI_CARDS[litIdx % HANZI_CARDS.length];
    const distractors = shuffle(HANZI_CARDS.filter((x) => x.char !== h.char)).slice(0, 2);
    const next = () => {
      litIdx++;
      renderLiteracyGame();
    };
    gameBoard.innerHTML = `
      <div class="mg-head">
        <span class="mg-badge">🏮 象形猜字（小班/中班每天 3 字节奏）</span>
        <button type="button" class="ctrl-btn" id="mg-lit-next">🔄 换一个字</button>
      </div>
      <div class="mg-prompt">猜猜看：${h.hint}，它是哪一个汉字？</div>
      <div class="mg-options"></div>
      <div class="mg-feedback">💡 每天轻松认 3 个字（15 个/周），大班再学拼音和写字不着急！</div>`;
    gameBoard.querySelector("#mg-lit-next").addEventListener("click", next);
    bindQuizOptions(
      gameBoard,
      shuffle([h, ...distractors]).map((x) => ({
        label: `<span class="mg-big-char">${x.char}</span>`,
        ok: x.char === h.char,
      })),
      `猜对啦！就是「${h.char}」（${h.words}）！`,
      `再想一想画面：${h.hint}～`,
      next
    );
  }

  function renderActiveGame() {
    document.querySelectorAll("[data-game-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-game-tab") === activeGame);
    });
    if (activeGame === "math") renderMathGame();
    else if (activeGame === "story") renderStorySpinner();
    else if (activeGame === "safety") renderSafetyGame();
    else renderLiteracyGame();
  }

  document.querySelectorAll("[data-game-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeGame = btn.getAttribute("data-game-tab");
      renderActiveGame();
    });
  });

  // ---------- English Ladder Tabs ----------
  function renderEnLadder(key) {
    const data = EN_LADDER[key] || EN_LADDER.tpr;
    document.querySelectorAll("[data-en-tab]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-en-tab") === key);
    });
    const box = document.getElementById("en-ladder-body");
    if (!box) return;
    box.innerHTML = `
      <div class="en-tip">${data.title} — ${data.tip}</div>
      <div class="en-cards">
        ${data.items
          .map(
            (it) => `
          <div class="en-item">
            <div class="en-item-top"><strong>${it.name}</strong><span class="chip">${it.tag}</span></div>
            <p>${it.desc}</p>
            ${it.url ? `<a class="btn-sub" href="${it.url}">🎧 打开跟读 →</a>` : ""}
          </div>`
          )
          .join("")}
      </div>`;
  }

  document.querySelectorAll("[data-en-tab]").forEach((b) => {
    b.addEventListener("click", () => renderEnLadder(b.getAttribute("data-en-tab")));
  });

  // ---------- Daily Habit & Sports Stars ----------
  function renderHabits() {
    const wrap = document.getElementById("habit-stars");
    if (!wrap) return;
    const today = new Date().toISOString().slice(0, 10);
    if (pref.habitDate !== today) {
      pref.habitDate = today;
      pref.habits = {};
      savePref();
    }
    wrap.innerHTML = "";
    DAILY_HABITS.forEach((h) => {
      const done = Boolean(pref.habits[h.id]);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "habit-pill" + (done ? " done" : "");
      btn.innerHTML = `<span>${h.icon}</span><span>${h.label}</span><b>${done ? "⭐" : "○"}</b>`;
      btn.addEventListener("click", () => {
        pref.habits[h.id] = !pref.habits[h.id];
        if (pref.habits[h.id]) {
          playChime(true);
          playVoiceClip("hub_star");
          bumpScore();
        } else {
          savePref();
        }
        renderHabits();
      });
      wrap.appendChild(btn);
    });
  }

  // ---------- Cross-Museum Bedtime Screen-Off Radio ----------
  const BEDTIME_TRACKS = [
    { title: "🌙 《晚安，盖被被》晚安口播 · 1", album: "小小绘本 · 晓晓女声", src: "little/audio/voice/goodnight_1.mp3" },
    { title: "🌙 《晚安，盖被被》晚安口播 · 2", album: "小小绘本 · 晓晓女声", src: "little/audio/voice/goodnight_6.mp3" },
    { title: "🌙 《晚安，盖被被》温柔说晚安", album: "小小绘本 · 晓晓女声", src: "little/audio/voice/goodnight_7.mp3" },
    { title: "🎹 德彪西 · 月光（Clair de Lune）", album: "名画古典乐馆 · 开放许可", src: "https://zyaochen.github.io/xiangxiang-art-music/assets/audio/clair-de-lune.mp3" },
    { title: "🎻 巴赫 · G 弦上的咏叹调", album: "名画古典乐馆 · 开放许可", src: "https://zyaochen.github.io/xiangxiang-art-music/assets/audio/bach-air.mp3" },
    { title: "🔔 轻柔摇篮曲（Bell Lullaby）", album: "名画古典乐馆 · 开放许可", src: "https://zyaochen.github.io/xiangxiang-art-music/assets/audio/bell-lullaby.mp3" },
    { title: "🦢 圣-桑 · 天鹅", album: "名画古典乐馆 · 开放许可", src: "https://zyaochen.github.io/xiangxiang-art-music/assets/audio/animal-carnival-swan.mp3" },
    { title: "🎹 帕赫贝尔 · 卡农", album: "名画古典乐馆 · 开放许可", src: "https://zyaochen.github.io/xiangxiang-art-music/assets/audio/canon-pachelbel.mp3" },
    { title: "🐋 蓝鲸深海歌声", album: "自然万物大百科 · 真实自然音", src: "https://zyaochen.github.io/xiangxiang-encyclopedia/assets/audio/blue-whale.mp3" },
    { title: "🌿 夏夜温柔蝉鸣", album: "自然万物大百科 · 真实自然音", src: "https://zyaochen.github.io/xiangxiang-encyclopedia/assets/audio/cicada.mp3" },
    { title: "🐸 池塘小青蛙晚安曲", album: "自然万物大百科 · 真实自然音", src: "https://zyaochen.github.io/xiangxiang-encyclopedia/assets/audio/chinese-edible-frog.mp3" },
  ];

  function initBedtimeRadio() {
    const trackWrap = document.getElementById("xx-radio-tracks");
    const nowEl = document.getElementById("xx-radio-now");
    const subEl = document.getElementById("xx-radio-sub");
    const btnPlay = document.getElementById("xx-radio-play");
    const btnPrev = document.getElementById("xx-radio-prev");
    const btnNext = document.getElementById("xx-radio-next");
    const selTimer = document.getElementById("xx-radio-timer");
    const btnBlackout = document.getElementById("xx-radio-blackout");
    const blackout = document.getElementById("xx-blackout");
    const boTitle = document.getElementById("xx-bo-title");
    const boSub = document.getElementById("xx-bo-sub");
    const boWake = document.getElementById("xx-bo-wake");
    if (!trackWrap || !btnPlay) return;

    const player = new Audio();
    player.preload = "none";
    let idx = 0;
    let playing = false;
    let stopAt = 0;
    let tickId = null;

    function renderTracks() {
      trackWrap.innerHTML = "";
      BEDTIME_TRACKS.forEach((tr, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "radio-track-btn" + (i === idx && playing ? " playing" : "");
        b.innerHTML = `<span>${tr.title}</span><small>${tr.album}</small>`;
        b.addEventListener("click", () => startTrack(i));
        trackWrap.appendChild(b);
      });
    }

    function syncMeta() {
      const tr = BEDTIME_TRACKS[idx];
      if (nowEl) nowEl.textContent = playing ? `🔊 正在播放：${tr.title}` : `🌙 已暂停：${tr.title}`;
      if (boTitle) boTitle.textContent = playing ? tr.title : "🌙 睡前电台已暂停";
      btnPlay.textContent = playing ? "⏸ 暂停" : "▶ 开始连播";
      if (window.XXCore) {
        window.XXCore.setMediaSession({
          title: tr.title,
          artist: "想想的睡前熄屏电台",
          album: tr.album,
          onPlay: () => resumeRadio(),
          onPause: () => pauseRadio(),
          onPrev: () => startTrack((idx - 1 + BEDTIME_TRACKS.length) % BEDTIME_TRACKS.length),
          onNext: () => startTrack((idx + 1) % BEDTIME_TRACKS.length),
        });
      }
      renderTracks();
    }

    function armTimer() {
      const mins = Number(selTimer ? selTimer.value : 0) || 0;
      stopAt = mins > 0 ? Date.now() + mins * 60 * 1000 : 0;
      if (tickId) clearInterval(tickId);
      if (stopAt > 0) {
        tickId = setInterval(() => {
          if (!playing || !stopAt) return;
          const left = stopAt - Date.now();
          if (left <= 0) {
            pauseRadio();
            if (subEl) subEl.textContent = "🌙 定时已到，电台已温柔淡出停播，祝想想好梦！";
            if (boSub) boSub.textContent = "定时已到，祝想想晚安好梦";
            return;
          }
          if (left < 15000) {
            player.volume = Math.max(0.05, (left / 15000) * 0.85);
          } else {
            player.volume = 0.85;
          }
          const m = Math.ceil(left / 60000);
          const msg = `⏱ 约 ${m} 分钟后温柔淡出停播 · 支持锁屏切歌`;
          if (subEl) subEl.textContent = msg;
          if (boSub) boSub.textContent = msg;
        }, 1000);
      } else if (subEl) {
        subEl.textContent = "支持手机/iPad 锁屏切歌与暂停 · 循环播放 11 首晚安音频";
      }
    }

    function startTrack(nextIdx) {
      idx = (nextIdx + BEDTIME_TRACKS.length) % BEDTIME_TRACKS.length;
      player.src = BEDTIME_TRACKS[idx].src;
      player.volume = 0.85;
      playing = true;
      armTimer();
      player.play().catch(() => {
        playing = false;
        syncMeta();
      });
      syncMeta();
    }

    function resumeRadio() {
      if (!player.src) {
        startTrack(idx);
        return;
      }
      playing = true;
      player.volume = 0.85;
      armTimer();
      player.play().catch(() => {});
      syncMeta();
    }

    function pauseRadio() {
      playing = false;
      player.pause();
      if (tickId) {
        clearInterval(tickId);
        tickId = null;
      }
      syncMeta();
    }

    player.addEventListener("ended", () => {
      if (playing) startTrack(idx + 1);
    });
    btnPlay.addEventListener("click", () => (playing ? pauseRadio() : resumeRadio()));
    btnPrev?.addEventListener("click", () => startTrack(idx - 1));
    btnNext?.addEventListener("click", () => startTrack(idx + 1));
    selTimer?.addEventListener("change", () => {
      if (playing) armTimer();
    });
    btnBlackout?.addEventListener("click", () => {
      if (!playing) startTrack(idx);
      blackout?.classList.add("open");
      blackout?.setAttribute("aria-hidden", "false");
    });
    boWake?.addEventListener("click", () => {
      blackout?.classList.remove("open");
      blackout?.setAttribute("aria-hidden", "true");
    });
    renderTracks();
  }

  // ---------- Unified 6-Museum Family Passport & Full Backup ----------
  function renderFamilyPassport() {
    const grid = document.getElementById("xx-passport-grid");
    const eyeEl = document.getElementById("xx-passport-eye");
    const statusEl = document.getElementById("xx-passport-status");
    const btnExport = document.getElementById("xx-btn-export-all");
    const inputImport = document.getElementById("xx-input-import-all");
    if (!grid || !window.XXCore) return;

    function refresh() {
      const data = window.XXCore.readAllPassports();
      if (eyeEl) {
        eyeEl.textContent = `👀 今日全六馆累计用屏 ${data.todayEyeMin} 分钟 · 首页小星星 ${data.hub.stars} 颗 · 今日习惯 ${data.hub.habitsToday}/7`;
      }
      grid.innerHTML = data.museums
        .map(
          (m) => `
          <a class="passport-tile" href="${m.url}">
            <strong>${m.name}</strong>
            <span>${m.summary}</span>
          </a>`
        )
        .join("");
    }
    refresh();

    btnExport?.addEventListener("click", async () => {
      try {
        const res = await window.XXCore.exportFamilyBackup();
        if (statusEl) {
          statusEl.textContent = `✓ 已导出全六馆完整备份（${res.lsKeys} 份成长记录 + ${res.photoCount} 张实拍照片），妥善保存即可跨设备恢复！`;
        }
      } catch (e) {
        if (statusEl) statusEl.textContent = `⚠️ 导出失败：${e.message || e}`;
      }
    });

    inputImport?.addEventListener("change", async (ev) => {
      const file = ev.target.files && ev.target.files[0];
      if (!file) return;
      try {
        const res = await window.XXCore.importFamilyBackup(file);
        if (statusEl) {
          statusEl.textContent = `✓ 恢复成功（已写回 ${res.lsCount} 份成长记录与 ${res.photoCount} 张照片），正在刷新视图…`;
        }
        setTimeout(() => location.reload(), 700);
      } catch (e) {
        if (statusEl) statusEl.textContent = `⚠️ 导入失败：${e.message || e}`;
      } finally {
        inputImport.value = "";
      }
    });
  }

  // ---------- Boot ----------
  const scoreEl = document.getElementById("star-score");
  if (scoreEl) scoreEl.textContent = String(pref.score || 0);
  applyThemeAndFont();
  setStage(pref.stage || "k1");
  renderEnLadder("tpr");
  renderHabits();
  initBedtimeRadio();
  renderFamilyPassport();

  if (window.XXCore) {
    window.XXCore.startEyeTimer({
      pillContainer: document.querySelector(".controls"),
      tip: "抱想想看看窗外远处 20 秒，或切到「🌙 跨馆睡前熄屏电台」闭眼听吧。",
    });
    window.XXCore.initKidMode({
      container: document.querySelector(".controls"),
    });
    window.XXCore.onSharedChange((sh) => {
      let changed = false;
      if (sh.theme !== pref.theme) {
        pref.theme = sh.theme;
        changed = true;
      }
      if (sh.font !== pref.font) {
        pref.font = sh.font;
        changed = true;
      }
      if (changed) applyThemeAndFont();
    });
  }

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
