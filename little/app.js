(() => {
  const $ = (id) => document.getElementById(id);
  const svg = (inner, label) => `<svg viewBox="0 0 800 560" role="group" aria-label="${label}">${inner}</svg>`;
  let book = null;
  let page = 0;
  let sound = null;
  let muted = false;
  try {
    muted = localStorage.getItem("xx-little-muted") === "1";
  } catch (err) {
    console.warn("sound preference unavailable", err);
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
    // Clips are up to several seconds long; a short call is enough for a toddler.
    setTimeout(() => clip.pause(), 3500);
  }

  function touch(el) {
    const wasOn = el.classList.contains("on");
    if (el.classList.contains("burst") && wasOn) return;
    el.classList.toggle("on", el.classList.contains("sleep") || el.classList.contains("peek") ? !wasOn : true);
    el.classList.remove("wiggle");
    void el.getBoundingClientRect();
    el.classList.add("wiggle");
    if (el.classList.contains("on")) {
      $("say").textContent = el.dataset.say;
      $("say").classList.remove("show");
      void $("say").offsetWidth;
      $("say").classList.add("show");
      play(el.dataset.sound);
    } else {
      $("say").classList.remove("show");
      stopSound();
    }
  }

  function render() {
    stopSound();
    $("shelf").hidden = Boolean(book);
    $("reader").hidden = !book;
    document.body.classList.toggle("night", Boolean(book && book.night));
    if (!book) {
      document.title = "想想的小小绘本";
      return;
    }
    const p = book.pages[page];
    const last = page === book.pages.length - 1;
    document.title = `${book.title} · 想想的小小绘本`;
    $("scene").innerHTML = svg(p.art, book.title);
    $("say").classList.remove("show");
    $("words").innerHTML = p.text.map((t) => `<p>${t}</p>`).join("");
    $("tip-text").textContent = p.tip;
    $("prev").disabled = page === 0;
    $("next").textContent = last ? "♥" : "›";
    $("next").setAttribute("aria-label", last ? "读完了，回到书架" : "下一页");
    $("dots").innerHTML = book.pages.map((_, i) => `<i class="${i === page ? "now" : ""}"></i>`).join("");
    $("dots").setAttribute("aria-label", `第 ${page + 1} 页，共 ${book.pages.length} 页`);
  }

  // The hash is the single source of truth, so the phone's back button works.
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

  $("books").innerHTML = BOOKS.map(
    (b) => `<a class="book" href="#${b.id}/1" style="--c:${b.colour}">${svg(b.pages[b.id === "peekaboo" ? b.pages.length - 1 : 0].art.replace(/ role="button" tabindex="0"/g, ""), b.title)}<strong>${b.title}</strong><span>${b.when} · ${b.pages.length} 页</span></a>`
  ).join("");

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

  showMute();
  readHash();
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch((err) => console.warn("offline mode unavailable", err));
  }
})();
