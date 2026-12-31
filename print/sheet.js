// Lays out one book or one card deck as paper sheets: sheet.html?goodnight, sheet.html?animals
// A book sheet is folded with the print outside, so its left half is read first and its
// right half is what you see after turning the leaf. That turn replaces the tap on screen.
const PAPER = {
  goodnight: { turn: [2, 3, 4, 7] },
  peekaboo: { turn: [2, 3, 4, 5, 6], draw: "画一画：小兔这次藏在哪里？" },
  myself: { turn: [2, 3], draw: "画一画：今天我自己做了什么？" },
  bath: { turn: [] },
  fruits: { turn: [] },
  vehicles: { turn: [] },
  emotions: { turn: [] },
  seasons: { turn: [] },
  counting: { turn: [] },
};

// On paper there is nothing to tap, so a few hints are reworded for the reader.
// Each sits on the side of the leaf where it makes sense: before or after the turn.
const PAPER_TIPS = {
  "goodnight:2": { after: "翻过来，被子就盖上啦。可以一起轻轻拍三下。" },
  "peekaboo:2": { before: "先读这一句，等孩子把这页翻过去，再读下一句。" },
  "peekaboo:6": { before: "先别说答案，指一指露出来的耳朵，等三秒再翻。" },
  "myself:3": { after: "用手指点一点泡泡，数一数有几个，再真的搓一搓手心和手背。" },
};
const paperTip = (book, page) => PAPER_TIPS[`${book.id}:${page}`];

const picture = (art, state) => `<div class="art ${state}"><svg viewBox="0 0 800 560">${art}</svg></div>`;
const words = (lines) => `<div class="words">${lines.map((t) => `<p>${t}</p>`).join("")}</div>`;

function bookPages(book) {
  const { turn, draw } = PAPER[book.id];
  const cover = book.pages[book.id === "peekaboo" ? 6 : 0];
  const pages = [{ cls: "cover", html: picture(cover.art, "before") + words([book.title]) }];
  book.pages.forEach((p, i) => {
    const n = i + 1, tips = paperTip(book, n);
    if (turn.includes(n)) {
      if (pages.length % 2) throw new Error(`${book.id} page ${n} must start a new leaf`);
      pages.push({ html: picture(p.art, "before") + words([p.text[0]]), tip: tips && tips.before });
      pages.push({ html: picture(p.art, "after") + words([p.text[1]]), tip: (tips && tips.after) || (tips ? null : p.tip) });
    } else {
      pages.push({ html: picture(p.art, "after") + words(p.text), tip: p.tip });
    }
  });
  if (draw) pages.push({ html: `<div class="draw"></div>${words([draw])}` });
  if (pages.length % 2) throw new Error(`${book.id} has a blank half`);
  return pages;
}

function bookSheets(book) {
  const pages = bookPages(book);
  const total = pages.length / 2;
  const half = (p, i) =>
    `<div class="half ${p.cls || ""}">${p.html}${p.tip ? `<p class="tip">给大人：${p.tip}</p>` : ""}<p class="order">${book.title} · 第 ${Math.floor(i / 2) + 1} 张，共 ${total} 张</p></div>`;
  return Array.from({ length: total }, (_, n) =>
    `<section class="sheet book">${half(pages[n * 2], n * 2)}${half(pages[n * 2 + 1], n * 2 + 1)}</section>`);
}

function deckSheets(deck) {
  const card = (c) =>
    `<div class="card ${deck.id === "animals" ? "" : "whole"}"><img src="photos/${c.id}.jpg" alt="${c.name}"><strong>${c.name}</strong><p class="ask">${c.ask}</p><p class="credit">照片：${c.credit} · Wikimedia Commons</p></div>`;
  return Array.from({ length: Math.ceil(deck.cards.length / 4) }, (_, n) =>
    `<section class="sheet cards">${deck.cards.slice(n * 4, n * 4 + 4).map(card).join("")}</section>`);
}

const wanted = location.search.slice(1);
const book = BOOKS.find((b) => b.id === wanted);
const deck = DECKS.find((d) => d.id === wanted);
if (!book && !deck) throw new Error(`nothing to print for "${wanted}"`);
document.title = (book || deck).title;
document.body.insertAdjacentHTML("beforeend", (book ? bookSheets(book) : deckSheets(deck)).join(""));
