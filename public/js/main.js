"use strict";

/*
  ===== BUTON AYARLARI =====
  Yeni kategori eklemek için boş bir satırı şöyle değiştir:
    { label: "Oyunlar", href: "/oyunlar" },
  href: null ise buton "Yakında" olarak pasif görünür.
  Toplam 9 yer ayrılmıştır; hem menüde hem kartlarda otomatik çıkar.
*/
const ITEMS = [
  { label: "Kategori 1", href: null },
  { label: "Kategori 2", href: null },
  { label: "Kategori 3", href: null },
  { label: "Kategori 4", href: null },
  { label: "Kategori 5", href: null },
  { label: "Kategori 6", href: null },
  { label: "Kategori 7", href: null },
  { label: "Kategori 8", href: null },
  { label: "Kategori 9", href: null },
];

const $ = (id) => document.getElementById(id);

function makeLink(item, cls) {
  const el = document.createElement(item.href ? "a" : "span");
  el.className = cls;
  el.textContent = item.label;
  if (item.href) {
    el.href = item.href;
  } else {
    el.classList.add("is-empty");
    el.setAttribute("aria-disabled", "true");
    el.title = "Yakında";
  }
  return el;
}

// Menüleri ve kartları oluştur
const navDesktop = $("navDesktop");
const navMobile = $("navMobile");
const cards = $("cards");

ITEMS.forEach((item, i) => {
  navDesktop.appendChild(makeLink(item, "nav-link"));
  navMobile.appendChild(makeLink(item, "nav-link"));

  const card = makeLink(item, "card");
  const num = document.createElement("small");
  num.textContent = String(i + 1).padStart(2, "0");
  card.prepend(num);
  if (!item.href) {
    const soon = document.createElement("em");
    soon.textContent = "Yakında";
    card.appendChild(soon);
  }
  cards.appendChild(card);
});

// Telefon menüsü
const burger = $("burger");
const menu = $("mobileMenu");
const backdrop = $("backdrop");

function setMenu(open) {
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
  burger.classList.toggle("open", open);
  menu.hidden = !open;
  backdrop.hidden = !open;
  // hidden kalktıktan sonra animasyonun çalışması için
  requestAnimationFrame(() => {
    menu.classList.toggle("show", open);
    backdrop.classList.toggle("show", open);
  });
  document.body.classList.toggle("no-scroll", open);
}

burger.addEventListener("click", () => {
  setMenu(burger.getAttribute("aria-expanded") !== "true");
});
backdrop.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});
navMobile.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});

// Ekran büyürse menüyü kapat
window.matchMedia("(min-width: 981px)").addEventListener("change", (e) => {
  if (e.matches) setMenu(false);
});

// Kaydırınca header gölgesi
const header = $("header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

$("year").textContent = new Date().getFullYear();
