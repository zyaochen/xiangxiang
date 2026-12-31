(() => {
  const $ = (id) => document.getElementById(id);
  const svg = (inner, label) => `<svg viewBox="0 0 800 560" role="group" aria-label="${label}">${inner}</svg>`;
  const BUBBLE_PAGES = new Set(["myself_3", "bath_5", "emotions_3", "emotions_4"]);
  let book = null;
  let page = 0;
  let sound = null;
  let muted = false;
  let useWatercolor = true;
  try {
    muted = localStorage.getItem("xx-little-muted") === "1";
    if (localStorage.getItem("xx-little-art") === "svg") useWatercolor = false;
  } catch (err) {
    console.warn("preferences unavailable", err);
  }

  let voice = null;

  function stopVoice() {
    if (voice) {
      voice.pause();
      voice.currentTime = 0;
    }
    voice = null;
    if ($("read-aloud")) $("read-aloud").classList.remove("speaking");
  }

  function stopSound() {
    if (sound) sound.pause();
    sound = null;
    stopVoice();
  }

  function readPage() {
    if (!book) return;
    if (voice) {
      stopVoice();
      return;
    }
    if (muted) {
      muted = false;
      try { localStorage.setItem("xx-little-muted", "0"); } catch (_) {}
      showMute();
    }
    if (sound) { sound.pause(); sound = null; }
    const clip = new Audio(`audio/voice/${book.id}_${page + 1}.mp3`);
    clip.volume = book.night ? 0.72 : 0.92;
    voice = clip;
    if ($("read-aloud")) $("read-aloud").classList.add("speaking");
    clip.addEventListener("ended", stopVoice);
    clip.addEventListener("error", stopVoice);
    clip.play().catch(() => stopVoice());
  }

  function play(name) {
    if (sound) sound.pause();
    sound = null;
    if (muted || !name) return;
    const clip = new Audio(`audio/${name}.mp3`);
    clip.volume = book && book.night ? 0.25 : 0.5;
    sound = clip;
    clip.play().catch((err) => console.warn("sound skipped", err));
    setTimeout(() => clip.pause(), 3500);
  }

  function showSay(text) {
    if (!text) return;
    $("say").textContent = text;
    $("say").classList.remove("show");
    void $("say").offsetWidth;
    $("say").classList.add("show");
  }

  function extractPageMeta(artStr) {
    const sayMatch = artStr.match(/data-say="([^"]+)"/);
    const soundMatch = artStr.match(/data-sound="([^"]+)"/);
    const isSleep = /class="tap sleep/.test(artStr);
    return {
      say: sayMatch ? sayMatch[1] : "真棒！",
      sound: soundMatch ? soundMatch[1] : "",
      isSleep,
    };
  }

  function spawnParticles(host, xPct, yPct, isSleep) {
    const glyphs = isSleep ? ["✦", "⋆", "☾", "✦"] : ["♥", "✦", "✿", "✦", "♥"];
    const colors = isSleep ? ["#F5D076", "#D9C4F7", "#FFE8A3"] : ["#E58468", "#F3BE5B", "#E891A5", "#7AB49A"];
    glyphs.forEach((g, idx) => {
      const sp = document.createElement("span");
      sp.className = "wc-particle";
      sp.textContent = g;
      const dx = (idx - (glyphs.length - 1) / 2) * 28 + (Math.random() * 14 - 7);
      const dy = -45 - Math.random() * 38;
      sp.style.left = `${xPct}%`;
      sp.style.top = `${yPct}%`;
      sp.style.color = colors[idx % colors.length];
      sp.style.setProperty("--dx", `${dx.toFixed(0)}px`);
      sp.style.setProperty("--dy", `${dy.toFixed(0)}px`);
      host.appendChild(sp);
      setTimeout(() => sp.remove(), 950);
    });
  }

  function touch(el) {
    const wasOn = el.classList.contains("on");
    if (el.classList.contains("burst") && wasOn) return;
    el.classList.toggle("on", el.classList.contains("sleep") || el.classList.contains("peek") ? !wasOn : true);
    el.classList.remove("wiggle");
    void el.getBoundingClientRect();
    el.classList.add("wiggle");
    if (el.classList.contains("on")) {
      showSay(el.dataset.say);
      play(el.dataset.sound);
    } else {
      $("say").classList.remove("show");
      stopSound();
    }
  }

  function renderWatercolorScene(p) {
    const stem = `${book.id}_${page + 1}`;
    const meta = extractPageMeta(p.art);
    const hasBubbles = BUBBLE_PAGES.has(stem);
    const bubblesHtml = hasBubbles
      ? [
          { l: 16, t: 24, s: 58 },
          { l: 78, t: 22, s: 64 },
          { l: 24, t: 62, s: 50 },
          { l: 74, t: 58, s: 54 },
          { l: 50, t: 18, s: 46 },
        ]
          .map(
            (b, i) =>
              `<button type="button" class="wc-bubble" data-bubble="${i}" aria-label="戳泡泡" style="left:${b.l}%;top:${b.t}%;width:${b.s}px;height:${b.s}px;"></button>`
          )
          .join("")
      : "";

    $("scene").innerHTML = `
      <div class="wc-stage${meta.isSleep ? " wc-sleep-page" : ""}" role="button" tabindex="0" aria-label="点一点画面互动：${book.title}">
        <img class="wc-img" src="assets/pages/${stem}.webp" alt="${book.title} 第 ${page + 1} 页水彩插画" />
        <div class="wc-glow" aria-hidden="true"></div>
        ${bubblesHtml}
        <span class="wc-tap-hint" aria-hidden="true">👆 点一点画面</span>
      </div>`;

    const stage = $("scene").querySelector(".wc-stage");
    const img = stage.querySelector(".wc-img");
    img.addEventListener("error", () => {
      $("scene").innerHTML = svg(p.art, book.title);
    });

    stage.querySelectorAll(".wc-bubble").forEach((b) => {
      b.addEventListener("click", (ev) => {
        ev.stopPropagation();
        if (b.classList.contains("popped")) return;
        b.classList.add("popped");
        showSay("啵！");
        const rect = stage.getBoundingClientRect();
        const xPct = ((ev.clientX - rect.left) / rect.width) * 100;
        const yPct = ((ev.clientY - rect.top) / rect.height) * 100;
        spawnParticles(stage, xPct, yPct, false);
      });
    });

    function triggerStage(ev) {
      stage.classList.add("interacted");
      if (meta.isSleep) {
        stage.classList.toggle("sleeping");
      } else {
        stage.classList.remove("hop");
        void stage.offsetWidth;
        stage.classList.add("hop");
      }
      showSay(meta.say);
      play(meta.sound);
      let xPct = 50;
      let yPct = 46;
      if (ev && typeof ev.clientX === "number" && ev.clientX > 0) {
        const rect = stage.getBoundingClientRect();
        xPct = Math.max(12, Math.min(88, ((ev.clientX - rect.left) / rect.width) * 100));
        yPct = Math.max(16, Math.min(82, ((ev.clientY - rect.top) / rect.height) * 100));
      }
      spawnParticles(stage, xPct, yPct, meta.isSleep);
    }

    stage.addEventListener("click", triggerStage);
    stage.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerStage(null);
      }
    });
  }

  function renderShelf() {
    $("books").innerHTML = BOOKS.map((b) => {
      const coverIdx = b.id === "peekaboo" ? b.pages.length : 1;
      const coverArt = useWatercolor
        ? `<div class="book-wc-wrap"><img class="book-wc-img" loading="lazy" src="assets/pages/${b.id}_${coverIdx}.webp" alt="${b.title} 水彩封面" /></div>`
        : svg(b.pages[coverIdx - 1].art.replace(/ role="button" tabindex="0"/g, ""), b.title);
      return `<a class="book" href="#${b.id}/1" style="--c:${b.colour}">${coverArt}<strong>${b.title}</strong><span>${b.when} · ${b.pages.length} 页 · 水彩互动</span></a>`;
    }).join("");
  }

  function showArtMode() {
    const btn = $("art-mode");
    if (!btn) return;
    btn.textContent = useWatercolor ? "🎨" : "✏️";
    btn.title = useWatercolor ? "当前：水彩绘本（点此切换简笔翻页）" : "当前：简笔翻页（点此切回水彩绘本）";
  }

  function render() {
    stopSound();
    $("shelf").hidden = Boolean(book);
    $("reader").hidden = !book;
    document.body.classList.toggle("xx-reading-little", Boolean(book));
    document.body.classList.toggle("night", Boolean(book && book.night));
    if (!book) {
      document.title = "想想的小小绘本";
      return;
    }
    const p = book.pages[page];
    const last = page === book.pages.length - 1;
    document.title = `${book.title} · 想想的小小绘本`;
    if (useWatercolor) {
      renderWatercolorScene(p);
    } else {
      $("scene").innerHTML = svg(p.art, book.title);
    }
    $("say").classList.remove("show");
    $("words").innerHTML = p.text.map((t) => `<p>${t}</p>`).join("");
    $("tip-text").textContent = p.tip;
    $("prev").disabled = page === 0;
    $("next").textContent = last ? "♥" : "›";
    $("next").setAttribute("aria-label", last ? "读完了，回到书架" : "下一页");
    $("dots").innerHTML = book.pages.map((_, i) => `<i class="${i === page ? "now" : ""}"></i>`).join("");
    $("dots").setAttribute("aria-label", `第 ${page + 1} 页，共 ${book.pages.length} 页`);
  }

  function readHash() {
    const [id, n] = location.hash.slice(1).split("/");
    book = BOOKS.find((b) => b.id === id) || null;
    page = book ? Math.min(Math.max((parseInt(n, 10) || 1) - 1, 0), book.pages.length - 1) : 0;
    render();
  }

  function go(step) {
    if (!book) return;
    const n = page + step;
    if (n < 0) return;
    if (n >= book.pages.length) {
      location.hash = "";
      return;
    }
    history.replaceState(null, "", `#${book.id}/${n + 1}`);
    readHash();
  }

  function showMute() {
    $("mute").textContent = muted ? "🔇" : "🔈";
    $("mute").setAttribute("aria-label", muted ? "打开声音" : "关掉声音");
  }

  renderShelf();

  $("scene").addEventListener("click", (e) => {
    const el = e.target.closest(".tap");
    if (el) touch(el);
  });
  $("scene").addEventListener("keydown", (e) => {
    const el = e.target.closest(".tap");
    if (el && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      touch(el);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  });

  let startX = null;
  let startY = 0;
  $("scene").addEventListener("touchstart", (e) => {
    startX = e.touches.length === 1 ? e.touches[0].clientX : null;
    startY = e.touches[0].clientY;
  }, { passive: true });
  $("scene").addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    startX = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
  });

  $("prev").addEventListener("click", () => go(-1));
  $("next").addEventListener("click", () => go(1));
  $("read-aloud")?.addEventListener("click", readPage);
  $("words")?.addEventListener("click", readPage);
  $("art-mode")?.addEventListener("click", () => {
    useWatercolor = !useWatercolor;
    try { localStorage.setItem("xx-little-art", useWatercolor ? "wc" : "svg"); } catch (_) {}
    showArtMode();
    renderShelf();
    render();
  });
  $("home").addEventListener("click", () => {
    location.hash = "";
  });
  $("mute").addEventListener("click", () => {
    muted = !muted;
    if (muted) stopSound();
    try {
      localStorage.setItem("xx-little-muted", muted ? "1" : "0");
    } catch (err) {
      console.warn("sound preference not saved", err);
    }
    showMute();
  });
  window.addEventListener("hashchange", readHash);

  showArtMode();
  showMute();
  readHash();
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch((err) => console.warn("offline mode unavailable", err));
  }
})();
