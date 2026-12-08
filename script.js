/* ===== НАСТРОЙКИ: впишите свой ник в Telegram (без @) ===== */
const TELEGRAM = "kuskay_m";

/* Имя Telegram-бота (без @). Кнопки с data-bot="frostholm" открывают бота сразу на игре,
   data-bot="order" — на заказе своей игры, data-bot="" — на главном меню бота */
const BOT = "englishchildrengame";
document.querySelectorAll("[data-bot]").forEach(a => {
  a.href = "https://t.me/" + BOT + (a.dataset.bot ? "?start=" + encodeURIComponent(a.dataset.bot) : "");
  a.target = "_blank"; a.rel = "noopener";
});

/* Кнопки с data-tg="текст" открывают личный Telegram с готовым сообщением */
document.querySelectorAll("[data-tg]").forEach(a => {
  a.href = "https://t.me/" + TELEGRAM + "?text=" + encodeURIComponent(a.dataset.tg);
  a.target = "_blank"; a.rel = "noopener";
});

/* Тонкая линия под шапкой при прокрутке */
const topBar = document.querySelector(".top");
addEventListener("scroll", () => topBar && topBar.classList.toggle("scrolled", scrollY > 10), { passive: true });

/* Плавное появление блоков */
document.documentElement.classList.add("rv");
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* Год в подвале */
document.querySelectorAll(".year").forEach(el => el.textContent = new Date().getFullYear());

/* Лёгкий параллакс первого экрана за курсором */
const art = document.querySelector(".heroArt.live");
if (art && matchMedia("(pointer:fine)").matches && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
  const layers = [...art.querySelectorAll("[data-depth]")];
  addEventListener("pointermove", e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    layers.forEach(l => { const d = +l.dataset.depth; l.style.translate = `${-x * d}px ${-y * d}px`; });
  }, { passive: true });
}

/* Галерея кадров: миниатюры меняют большой кадр, клик открывает крупно */
const mainShot = document.getElementById("shotMain");
document.querySelectorAll(".shotThumbs button").forEach(b => b.addEventListener("click", () => {
  mainShot.src = b.dataset.src;
  document.querySelectorAll(".shotThumbs button").forEach(x => x.classList.toggle("on", x === b));
}));
const lb = document.getElementById("lb");
if (lb) {
  const shots = [...document.querySelectorAll(".shot")];
  const lbImg = lb.querySelector("img"), lbCap = lb.querySelector("figcaption");
  let cur = 0;
  const show = i => {
    cur = (i + shots.length) % shots.length;
    lbImg.src = shots[cur].querySelector("img").src;
    lbCap.textContent = `${cur + 1} / ${shots.length} · ${shots[cur].querySelector("img").alt}`;
  };
  const open = i => { show(i); lb.hidden = false; };
  const close = () => lb.hidden = true;
  shots.forEach((s, i) => s.addEventListener("click", () => open(i)));
  const main = document.querySelector(".shotMain");
  if (main) main.addEventListener("click", () => {
    const i = shots.findIndex(s => s.querySelector("img").src === mainShot.src); open(Math.max(i, 0));
  });
  lb.querySelector(".prev").addEventListener("click", e => { e.stopPropagation(); show(cur - 1); });
  lb.querySelector(".next").addEventListener("click", e => { e.stopPropagation(); show(cur + 1); });
  lbImg.addEventListener("click", e => { e.stopPropagation(); show(cur + 1); });
  lb.addEventListener("click", close);
  addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(cur + 1);
    if (e.key === "ArrowLeft") show(cur - 1);
  });
  let x0 = null;   // свайп на телефоне
  lb.addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
  lb.addEventListener("touchend", e => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
  });
}

/* увеличение страниц методички по клику */
(() => {
  const imgs = document.querySelectorAll(".fan img, .peek figure");
  if (!imgs.length) return;
  const lb = document.createElement("div"); lb.className = "lb";
  const big = document.createElement("img"); big.alt = ""; lb.appendChild(big);
  document.body.appendChild(lb);
  const close = () => lb.classList.remove("on");
  lb.addEventListener("click", close);
  addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  imgs.forEach(n => n.addEventListener("click", () => {
    const im = n.tagName === "IMG" ? n : n.querySelector("img");
    big.src = im.dataset.full || im.src; lb.classList.add("on");
  }));
})();
