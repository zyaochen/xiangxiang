// Minimalist 1-screen evening & 10-minute play controller for Xiangxiang Hub.
// Zero decision fatigue for parents; zero-text auto-voiced 3-round game for 3-6yo kids.
(function () {
  "use strict";

  const Core = window.XXCore;
  const shared = Core ? Core.getShared() : { theme: "day", font: "md", stage: "k1", voiceOn: true };

  // ---------- Stage-curated single play picks (no overwhelming lists) ----------
  const PICKS = {
    k1: [
      {
        ico: "🐰",
        title: "点一点《晚安，盖被被》小绘本",
        desc: "每页只有一句短话，宝宝点屏幕就有盖被、小猫呼噜和温柔回应。",
        href: "little/",
      },
      {
        ico: "🐾",
        title: "听真声音猜小动物",
        desc: "放一段真实狮吼、青蛙或鲸鱼叫声，和宝宝一起指一指是谁。",
        href: "https://zyaochen.github.io/xiangxiang-encyclopedia/?tab=quiz&mode=audio",
      },
      {
        ico: "🪄",
        title: "看图跟读 3 个英文生活词",
        desc: "不用背，吃饭或玩玩具时顺手点 3 张带图词卡听一听就行。",
        href: "https://zyaochen.github.io/xiangxiang-3to6/?tab=words",
      },
      {
        ico: "🎨",
        title: "用手指混色玩红黄蓝调色盘",
        desc: "红加黄变橙、蓝加黄变绿，不用颜料也能在屏幕上试颜色魔法。",
        href: "https://zyaochen.github.io/xiangxiang-art-music/?tab=mixer",
      },
    ],
    k2: [
      {
        ico: "📖",
        title: "共读 1 篇双图双语睡前故事",
        desc: "两幅手绘插画配温柔朗读，听完请宝宝用 3 句话讲讲最喜欢哪一幕。",
        href: "https://zyaochen.github.io/xiangxiang-3to6/?tab=library",
      },
      {
        ico: "🎵",
        title: "听一段古典乐猜小动物",
        desc: "放 15 秒古典乐，一起跟着节奏摇摆，猜猜像天鹅还是小狮子。",
        href: "https://zyaochen.github.io/xiangxiang-art-music/?tab=quiz",
      },
      {
        ico: "🏮",
        title: "听 1 个成语或生肖小故事",
        desc: "短小好懂，不用死记硬背，听完顺口演一演就行。",
        href: "https://zyaochen.github.io/xiangxiang-culture-time/?tab=idioms",
      },
      {
        ico: "🌈",
        title: "搭一盘今天的彩虹餐盘",
        desc: "挑食小魔法：让宝宝自己搭配五种颜色的健康食物。",
        href: "https://zyaochen.github.io/xiangxiang-city-life/?tab=rainbow",
      },
    ],
    k3: [
      {
        ico: "🛒",
        title: "在客厅玩小小商店买菜找零",
        desc: "自然练 20 以内加减和认钱，比刷口算题开心多了。",
        href: "https://zyaochen.github.io/xiangxiang-city-life/?tab=shop",
      },
      {
        ico: "⏰",
        title: "拨一拨地球昼夜小钟",
        desc: "一边认整点和半点，一边看看现在世界另一端是白天还是黑夜。",
        href: "https://zyaochen.github.io/xiangxiang-atlas/?tab=clock",
      },
      {
        ico: "🏮",
        title: "听 1 篇中国神话或历史小趣事",
        desc: "从盘古、大禹到趣味小历史，拓展表达和想象力。",
        href: "https://zyaochen.github.io/xiangxiang-culture-time/?tab=myths",
      },
      {
        ico: "📏",
        title: "和长颈鹿、大熊猫比身高",
        desc: "把抽象的长度变成直观柱子，顺便认识更多动物英文名。",
        href: "https://zyaochen.github.io/xiangxiang-encyclopedia/?tab=ruler",
      },
    ],
  };

  let curStage = shared.stage || "k1";
  let pickIdx = Math.floor(Date.now() / 86400000);

  function renderPick() {
    const list = PICKS[curStage] || PICKS.k1;
    const item = list[pickIdx % list.length];
    const ico = document.getElementById("pick-ico");
    const title = document.getElementById("pick-title");
    const desc = document.getElementById("pick-desc");
    const go = document.getElementById("pick-go");
    const kicker = document.getElementById("pick-kicker");
    const stageNames = { k1: "小班", k2: "中班", k3: "大班" };
    if (kicker) kicker.textContent = `🎮 场景二 · ${stageNames[curStage]}今晚 10 分钟`;
    if (ico) ico.textContent = item.ico;
    if (title) title.textContent = item.title;
    if (desc) desc.textContent = item.desc;
    if (go) go.href = item.href;
  }

  document.querySelectorAll("[data-stage]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.stage === curStage);
    btn.addEventListener("click", () => {
      curStage = btn.dataset.stage;
      if (Core) Core.setShared({ stage: curStage });
      document.querySelectorAll("[data-stage]").forEach((b) => {
        b.classList.toggle("active", b.dataset.stage === curStage);
      });
      renderPick();
    });
  });

  document.getElementById("btn-pick-next")?.addEventListener("click", () => {
    pickIdx += 1;
    renderPick();
  });

  // ---------- Bedtime 1-Tap Radio (15-min auto fade + Media Session) ----------
  const TRACKS = [
    { title: "🌙 《晚安，盖被被》温柔口播", album: "小小绘本", src: "little/audio/voice/goodnight_1.mp3" },
    { title: "🎹 德彪西 · 月光", album: "名画古典乐馆", src: "https://zyaochen.github.io/xiangxiang-art-music/assets/audio/clair-de-lune.mp3" },
    { title: "🎻 巴赫 · G 弦上的咏叹调", album: "名画古典乐馆", src: "https://zyaochen.github.io/xiangxiang-art-music/assets/audio/bach-air.mp3" },
    { title: "🔔 轻柔摇篮曲", album: "名画古典乐馆", src: "https://zyaochen.github.io/xiangxiang-art-music/assets/audio/bell-lullaby.mp3" },
    { title: "🦢 圣-桑 · 天鹅", album: "名画古典乐馆", src: "https://zyaochen.github.io/xiangxiang-art-music/assets/audio/animal-carnival-swan.mp3" },
    { title: "🎹 帕赫贝尔 · 卡农", album: "名画古典乐馆", src: "https://zyaochen.github.io/xiangxiang-art-music/assets/audio/canon-pachelbel.mp3" },
    { title: "🐋 蓝鲸深海歌声", album: "自然博物馆", src: "https://zyaochen.github.io/xiangxiang-encyclopedia/assets/audio/blue-whale.mp3" },
    { title: "🌿 夏夜温柔蝉鸣", album: "自然博物馆", src: "https://zyaochen.github.io/xiangxiang-encyclopedia/assets/audio/cicada.mp3" },
    { title: "🐸 池塘小青蛙晚安曲", album: "自然博物馆", src: "https://zyaochen.github.io/xiangxiang-encyclopedia/assets/audio/chinese-edible-frog.mp3" },
    { title: "🌙 《晚安，盖被被》盖好小被子", album: "小小绘本", src: "little/audio/voice/goodnight_6.mp3" },
    { title: "🌙 《晚安，盖被被》晚安好梦", album: "小小绘本", src: "little/audio/voice/goodnight_7.mp3" },
  ];

  const player = new Audio();
  player.preload = "none";
  let rIdx = 0;
  let rPlaying = false;
  let stopAt = 0;
  let tick = null;

  const rTitle = document.getElementById("radio-title");
  const rSub = document.getElementById("radio-sub");
  const btnPlay = document.getElementById("btn-radio-play");
  const btnNext = document.getElementById("btn-radio-next");
  const btnBlackout = document.getElementById("btn-radio-blackout");
  const trackWrap = document.getElementById("radio-tracks");
  const blackout = document.getElementById("xx-blackout");
  const boTitle = document.getElementById("xx-bo-title");
  const boSub = document.getElementById("xx-bo-sub");

  function renderTracks() {
    if (!trackWrap) return;
    trackWrap.innerHTML = "";
    TRACKS.forEach((tr, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "track-item" + (i === rIdx && rPlaying ? " playing" : "");
      b.textContent = tr.title;
      b.addEventListener("click", () => startTrack(i));
      trackWrap.appendChild(b);
    });
  }

  function syncRadioUI() {
    const tr = TRACKS[rIdx];
    if (rTitle) rTitle.textContent = rPlaying ? tr.title : "今晚晚安曲准备好了";
    if (boTitle) boTitle.textContent = rPlaying ? tr.title : "🌙 晚安曲已暂停";
    if (btnPlay) btnPlay.textContent = rPlaying ? "⏸ 暂停播放" : "▶ 开始今晚晚安曲";
    if (Core) {
      Core.setMediaSession({
        title: tr.title,
        artist: "想想今晚 10 分钟",
        album: tr.album,
        onPlay: () => resumeTrack(),
        onPause: () => pauseTrack(),
        onPrev: () => startTrack(rIdx - 1),
        onNext: () => startTrack(rIdx + 1),
      });
    }
    renderTracks();
  }

  function arm15MinTimer() {
    stopAt = Date.now() + 15 * 60 * 1000;
    if (tick) clearInterval(tick);
    tick = setInterval(() => {
      if (!rPlaying) return;
      const left = stopAt - Date.now();
      if (left <= 0) {
        pauseTrack();
        if (rSub) rSub.textContent = "🌙 15 分钟到啦，晚安曲已轻柔停播，祝宝宝好梦！";
        if (boSub) boSub.textContent = "祝宝宝晚安好梦";
        return;
      }
      player.volume = left < 15000 ? Math.max(0.05, (left / 15000) * 0.85) : 0.85;
      const mins = Math.ceil(left / 60000);
      const msg = `⏱ 约 ${mins} 分钟后温柔渐弱停播 · 支持手机锁屏切歌`;
      if (rSub) rSub.textContent = msg;
      if (boSub) boSub.textContent = msg;
    }, 1000);
  }

  function startTrack(i) {
    rIdx = (i + TRACKS.length) % TRACKS.length;
    player.src = TRACKS[rIdx].src;
    player.volume = 0.85;
    rPlaying = true;
    arm15MinTimer();
    player.play().catch(() => {
      rPlaying = false;
      syncRadioUI();
    });
    syncRadioUI();
  }

  function resumeTrack() {
    if (!player.src) {
      startTrack(rIdx);
      return;
    }
    rPlaying = true;
    player.volume = 0.85;
    arm15MinTimer();
    player.play().catch(() => {});
    syncRadioUI();
  }

  function pauseTrack() {
    rPlaying = false;
    player.pause();
    if (tick) {
      clearInterval(tick);
      tick = null;
    }
    syncRadioUI();
  }

  player.addEventListener("ended", () => {
    if (rPlaying) startTrack(rIdx + 1);
  });
  btnPlay?.addEventListener("click", () => (rPlaying ? pauseTrack() : resumeTrack()));
  btnNext?.addEventListener("click", () => startTrack(rIdx + 1));
  btnBlackout?.addEventListener("click", () => {
    if (!rPlaying) startTrack(rIdx);
    blackout?.classList.add("open");
    blackout?.setAttribute("aria-hidden", "false");
  });
  document.getElementById("xx-bo-wake")?.addEventListener("click", () => {
    blackout?.classList.remove("open");
    blackout?.setAttribute("aria-hidden", "true");
  });

  // ---------- Full-Screen 3-Round Zero-Text Toddler Game ----------
  const kidModal = document.getElementById("kid-modal");
  const kidDots = document.getElementById("kid-dots");
  const kidQ = document.getElementById("kid-q");
  const kidChoices = document.getElementById("kid-choices");
  const kidMsg = document.getElementById("kid-msg");
  const EMOJIS = ["🍓", "🐻", "🐥", "🍎", "🌸", "⭐"];
  const SHAPES = [
    { name: "圆形", svg: '<svg width="72" height="72" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#E87A5D"/></svg>' },
    { name: "三角形", svg: '<svg width="72" height="72" viewBox="0 0 64 64"><polygon points="32,6 58,56 6,56" fill="#3B82F6"/></svg>' },
    { name: "正方形", svg: '<svg width="72" height="72" viewBox="0 0 64 64"><rect x="10" y="10" width="44" height="44" rx="5" fill="#2A9D8F"/></svg>' },
    { name: "五角星", svg: '<svg width="72" height="72" viewBox="0 0 64 64"><polygon points="32,4 40,22 60,24 44,37 49,57 32,46 15,57 20,37 4,24 24,22" fill="#F4A261"/></svg>' },
  ];

  let round = 0;
  let curVoicePrompt = "";
  let voiceAudio = null;

  function playClip(stem) {
    if (Core && !Core.getShared().voiceOn) return;
    try {
      if (voiceAudio) {
        voiceAudio.pause();
        voiceAudio.currentTime = 0;
      }
      voiceAudio = new Audio(`little/audio/voice/${stem}.mp3`);
      voiceAudio.volume = 0.9;
      voiceAudio.play().catch(() => {});
    } catch (_) {
      /* optional */
    }
  }

  function speakPrompt(text) {
    curVoicePrompt = text;
    if (Core && !Core.getShared().voiceOn) return;
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-CN";
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    } catch (_) {
      /* optional */
    }
  }

  function nextToddlerRound() {
    if (round >= 3) {
      if (kidDots) kidDots.textContent = "⭐ ⭐ ⭐";
      if (kidQ) kidQ.textContent = "🎉 今天玩完 3 题啦！";
      if (kidChoices) {
        kidChoices.innerHTML =
          '<button type="button" class="btn-primary" style="grid-column:1/-1;" id="kid-done-btn">💛 抱抱妈妈，休息小眼睛</button>';
        document.getElementById("kid-done-btn")?.addEventListener("click", closeKidModal);
      }
      if (kidMsg) kidMsg.textContent = "小眼睛最珍贵，看看窗外远处吧！";
      playClip("hub_star");
      return;
    }

    if (kidDots) {
      kidDots.textContent = [0, 1, 2].map((i) => (i < round ? "⭐" : "○")).join(" ");
    }
    if (kidMsg) kidMsg.textContent = "";
    if (!kidChoices) return;
    kidChoices.innerHTML = "";

    const isShape = round === 1;
    let opts = [];
    if (isShape) {
      const shuffled = SHAPES.slice().sort(() => Math.random() - 0.5).slice(0, 2);
      const target = shuffled[Math.floor(Math.random() * 2)];
      if (kidQ) kidQ.textContent = `点一点，哪一个是${target.name}？`;
      speakPrompt(`点一点，哪一个是${target.name}？`);
      opts = shuffled.map((sh) => ({ html: sh.svg, ok: sh.name === target.name }));
    } else {
      const icon = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
      const maxN = curStage === "k1" ? 5 : 8;
      let a = 1 + Math.floor(Math.random() * maxN);
      let b = 1 + Math.floor(Math.random() * maxN);
      while (a === b) b = 1 + Math.floor(Math.random() * maxN);
      if (kidQ) kidQ.textContent = "点一点，哪一盘更多？";
      speakPrompt("点一点，哪一盘更多？");
      opts = [
        { html: icon.repeat(a), ok: a > b },
        { html: icon.repeat(b), ok: b > a },
      ];
    }

    let locked = false;
    opts.forEach((opt) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "kid-choice";
      b.innerHTML = opt.html;
      b.addEventListener("click", () => {
        if (locked) return;
        if (opt.ok) {
          locked = true;
          b.classList.add("ok");
          if (kidMsg) kidMsg.textContent = "🎉 答对啦！真棒！";
          playClip("hub_great");
          round += 1;
          setTimeout(nextToddlerRound, 950);
        } else {
          b.classList.add("no");
          if (kidMsg) kidMsg.textContent = "💛 再指指另一边试试看～";
          playClip("hub_try");
        }
      });
      kidChoices.appendChild(b);
    });
  }

  function closeKidModal() {
    kidModal?.classList.remove("open");
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }

  document.getElementById("btn-quick-game")?.addEventListener("click", () => {
    round = 0;
    kidModal?.classList.add("open");
    nextToddlerRound();
  });
  document.getElementById("kid-close")?.addEventListener("click", closeKidModal);
  document.getElementById("kid-replay-voice")?.addEventListener("click", () => {
    if (curVoicePrompt) speakPrompt(curVoicePrompt);
  });

  // ---------- Settings Popover & Shared Comfort Sync ----------
  const popBg = document.getElementById("pop-bg");
  const btnTheme = document.getElementById("btn-theme");
  const btnFont = document.getElementById("btn-font");
  const btnVoice = document.getElementById("btn-voice");

  function syncSettingsUI() {
    if (!Core) return;
    const s = Core.applyComfort({ themeBtn: btnTheme, fontBtn: btnFont });
    if (btnVoice) btnVoice.textContent = s.voiceOn ? "🔊 声音开" : "🔇 静音";
  }

  document.getElementById("btn-settings")?.addEventListener("click", () => {
    syncSettingsUI();
    popBg?.classList.add("open");
  });
  document.getElementById("pop-close")?.addEventListener("click", () => popBg?.classList.remove("open"));
  popBg?.addEventListener("click", (ev) => {
    if (ev.target === popBg) popBg.classList.remove("open");
  });
  btnTheme?.addEventListener("click", () => Core && Core.cycleTheme({ themeBtn: btnTheme, fontBtn: btnFont }));
  btnFont?.addEventListener("click", () => Core && Core.cycleFont({ themeBtn: btnTheme, fontBtn: btnFont }));
  btnVoice?.addEventListener("click", () => {
    if (!Core) return;
    const cur = Core.getShared();
    Core.setShared({ voiceOn: !cur.voiceOn });
    syncSettingsUI();
  });

  // ---------- Boot ----------
  renderPick();
  syncRadioUI();
  syncSettingsUI();
  if (Core) {
    Core.startEyeTimer({
      pillContainer: document.getElementById("pop-controls"),
      tip: "抱宝宝看看窗外远处 20 秒，或切到「🌙 今晚哄睡」闭眼听吧。",
    });
  }
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
