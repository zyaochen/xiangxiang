// Lays out one book or one card deck as paper sheets: sheet.html?goodnight, sheet.html?animals
// A book sheet is folded with the print outside, so its left half is read first and its
// right half is what you see after turning the leaf. That turn replaces the tap on screen.
const PAPER = {
  goodnight: { turn: [2, 3, 4, 7] },
  peekaboo: { turn: [2, 3, 4, 5, 6], draw: "画一画：小兔这次藏在哪里？" },
  myself: { turn: [2, 3], draw: "画一画：今天我自己做了什么？" },
};

// Dark night scenes would drink a whole ink cartridge; use pale ones on paper.
const PALE = {
  "#3C4A74": "#D3DBF1", "#4F5D8A": "#E6EAF7", "#5E7C74": "#BAD2C4", "#4F6B66": "#BAD2C4",
  "#5A5F86": "#E4E2F2", "#7C6A72": "#DDCDCB", "#35426B": "#A5B2DA", "#FFE08A": "#F6C94F",
};
const pale = (art) => art.replace(/#[0-9A-F]{6}/g, (c) => PALE[c] || c);

const picture = (art, state) => `<div class="art ${state}"><svg viewBox="0 0 800 560">${art}</svg></div>`;
const words = (lines) => `<div class="words">${lines.map((t) => `<p>${t}</p>`).join("")}</div>`;

function bookPages(book) {
  const { turn, draw } = PAPER[book.id];
  const art = (p) => (book.night ? pale(p.art) : p.art);
  const cover = book.pages[book.id === "peekaboo" ? 6 : 0];
  const pages = [{ cls: "cover", html: picture(art(cover), "before") + words([book.title]) }];
  book.pages.forEach((p, i) => {
    if (turn.includes(i + 1)) {
      if (pages.length % 2) throw new Error(`${book.id} page ${i + 1} must start a new leaf`);
      pages.push({ html: picture(art(p), "before") + words([p.text[0]]) });
      pages.push({ html: picture(art(p), "after") + words([p.text[1]]), tip: p.tip });
    } else {
      pages.push({ html: picture(art(p), "after") + words(p.text), tip: p.tip });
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
