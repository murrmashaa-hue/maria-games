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

/* Галерея кадров: миниатюры меняют большой кадр */
const mainShot = document.getElementById("shotMain");
document.querySelectorAll(".shotThumbs button").forEach(b => b.addEventListener("click", () => {
  mainShot.src = b.dataset.src;
  document.querySelectorAll(".shotThumbs button").forEach(x => x.classList.toggle("on", x === b));
}));

/* Просмотр картинок крупно с листанием: стрелки, клавиши ← →, свайп, Esc */
(() => {
  let lb = document.getElementById("lb");
  if (!lb) {
    lb = document.createElement("div"); lb.className = "lb"; lb.id = "lb"; lb.hidden = true;
    lb.innerHTML = '<figure class="lbf"><img alt=""><figcaption></figcaption></figure>' +
      '<button class="lbn prev" aria-label="Назад">‹</button><button class="lbn next" aria-label="Дальше">›</button>' +
      '<button class="lbx" aria-label="Закрыть">×</button>';
    document.body.appendChild(lb);
  }
  const lbImg = lb.querySelector("img"), lbCap = lb.querySelector("figcaption");
  let list = [], cur = 0;
  const show = i => {
    cur = (i + list.length) % list.length;
    lbImg.src = list[cur].src;
    lbCap.textContent = `${cur + 1} / ${list.length}` + (list[cur].cap ? ` · ${list[cur].cap}` : "");
    lb.querySelectorAll(".lbn").forEach(b => b.hidden = list.length < 2);
  };
  const open = (items, i) => { list = items; show(i); lb.hidden = false; document.body.style.overflow = "hidden"; };
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
  const item = el => {
    const im = el.tagName === "IMG" ? el : el.querySelector("img");
    const cap = (el.matches?.(".peek figure") && el.querySelector("figcaption b")?.textContent) || im.alt || "";
    return { src: im.dataset.full || im.src, cap: cap.trim() };
  };

  /* 1) кадры игры на её странице */
  const shots = [...document.querySelectorAll(".shot")];
  const shotItems = shots.map(item);
  shots.forEach((s, i) => s.addEventListener("click", () => open(shotItems, i)));
  const main = document.querySelector(".shotMain");
  if (main) main.addEventListener("click", () =>
    open(shotItems, Math.max(shotItems.findIndex(x => x.src === mainShot.src), 0)));

  /* 2) страницы методички: все картинки раздела листаются вместе */
  document.querySelectorAll("section").forEach(sec => {
    const els = [...sec.querySelectorAll(".peek figure, .fan img")];
    if (!els.length) return;
    const items = [];
    const idx = els.map(el => {
      const it = item(el); let k = items.findIndex(x => x.src === it.src);
      if (k < 0) { k = items.push(it) - 1; } else if (!items[k].cap) items[k].cap = it.cap;
      return k;
    });
    els.forEach((el, n) => el.addEventListener("click", () => open(items, idx[n])));
  });

  /* 3) карточки в каталоге: клик по картинке открывает кадры игры */
  document.querySelectorAll(".card .img[data-shots]").forEach(box => {
    const [dir, count, title] = box.dataset.shots.split("|");
    const items = Array.from({ length: +count }, (_, k) =>
      ({ src: dir.replace("#", String(k + 1).padStart(2, "0")), cap: title }));
    box.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); open(items, 0); });
  });

  lb.querySelector(".prev").addEventListener("click", e => { e.stopPropagation(); show(cur - 1); });
  lb.querySelector(".next").addEventListener("click", e => { e.stopPropagation(); show(cur + 1); });
  lb.querySelector(".lbx").addEventListener("click", e => { e.stopPropagation(); close(); });
  lbImg.addEventListener("click", e => { e.stopPropagation(); if (list.length > 1) show(cur + 1); });
  lb.addEventListener("click", close);
  addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(cur + 1);
    if (e.key === "ArrowLeft") show(cur - 1);
  });
  let x0 = null;
  lb.addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
  lb.addEventListener("touchend", e => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
  });
})();

/* ===== Аналитика и согласие на cookie =====
   Счётчики загружаются ТОЛЬКО после нажатия «Принять». Выбор хранится в этом браузере
   (localStorage "consent": "all" | "necessary"); изменить его можно ссылкой «Настройки cookie» в подвале. */
const ANALYTICS = { ym: 114982431, ga: "G-HJXF47BBNN" };   // ga: идентификатор вида G-XXXXXXXXXX
function loadAnalytics() {
  if (window.__analyticsOn) return; window.__analyticsOn = true;
  if (ANALYTICS.ym) {
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      for (var j = 0; j < document.scripts.length; j++) { if (document.scripts[j].src === r) return; }
      k = e.createElement(t), a = e.getElementsByTagName(t)[0], k.async = 1, k.src = r, a.parentNode.insertBefore(k, a);
    })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js?id=" + ANALYTICS.ym, "ym");
    ym(ANALYTICS.ym, "init", { ssr: true, webvisor: true, clickmap: true, referrer: document.referrer, url: location.href, accurateTrackBounce: true, trackLinks: true });
  }
  if (ANALYTICS.ga) {
    const g = document.createElement("script"); g.async = true; g.src = "https://www.googletagmanager.com/gtag/js?id=" + ANALYTICS.ga; document.head.appendChild(g);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date()); gtag("config", ANALYTICS.ga);
  }
}
function goal(name) {
  try { if (window.ym && ANALYTICS.ym) ym(ANALYTICS.ym, "reachGoal", name); if (window.gtag && ANALYTICS.ga) gtag("event", name); } catch (e) {}
}
// цели: покупка в боте, запуск бесплатной игры, скачивание методички
document.addEventListener("click", e => {
  const a = e.target.closest("a"); if (!a) return;
  if (a.dataset.bot === "free") goal("play_free");
  else if (a.dataset.bot) goal("buy_" + a.dataset.bot);
  else if (/grandma\/?$/.test(a.getAttribute("href") || "")) goal("play_free");
  else if (/\.pdf$/.test(a.getAttribute("href") || "")) goal("guide_download");
});
(() => {
  let choice = null;
  try { choice = localStorage.getItem("consent"); } catch (e) {}
  if (choice === "all") loadAnalytics();
  const services = ["Яндекс Метрика", ANALYTICS.ga && "Google Analytics"].filter(Boolean).join(" и ");
  const showBar = () => {
    if (document.querySelector(".cookie")) return;
    const bar = document.createElement("div");
    bar.className = "cookie";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Согласие на cookie");
    bar.innerHTML = '<p>Сайт использует cookie и ' + (ANALYTICS.ga && ANALYTICS.ym ? 'сервисы ' : 'сервис ') + services + ', чтобы понимать, какие страницы полезны посетителям. ' +
      'Счётчики включатся, только если вы нажмёте «Принять». Подробнее — в <a href="privacy.html#cookie">Политике конфиденциальности</a>.</p>' +
      '<div class="cbtns"><button type="button" class="btn" data-c="all">Принять</button><button type="button" class="btn light" data-c="necessary">Только необходимые</button></div>';
    bar.addEventListener("click", e => {
      const b = e.target.closest("button[data-c]"); if (!b) return;
      try { localStorage.setItem("consent", b.dataset.c); } catch (e) {}
      if (b.dataset.c === "all") loadAnalytics();
      else if (window.__analyticsOn) location.reload();   // отзыв согласия: перезагрузка без счётчиков
      bar.remove();
    });
    document.body.appendChild(bar);
  };
  if (choice !== "all" && choice !== "necessary") showBar();
  // «Настройки cookie» в подвале на всех страницах
  document.querySelectorAll("footer .legal").forEach(nav => {
    const l = document.createElement("a"); l.href = "#"; l.textContent = "Настройки cookie";
    l.addEventListener("click", e => { e.preventDefault(); showBar(); });
    nav.appendChild(l);
  });
  window.showCookieSettings = showBar;
})();

/* Лента игр на главной: стрелки листают по одной карточке */
document.querySelectorAll(".track").forEach(t => {
  const nav = t.previousElementSibling && t.previousElementSibling.classList.contains("slnav") ? t.previousElementSibling : null;
  if (!nav) return;
  const prev = nav.querySelector(".prev"), next = nav.querySelector(".next");
  const step = () => { const c = t.querySelector(".card"); return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(t).columnGap || 0) : t.clientWidth; };
  const sync = () => { prev.disabled = t.scrollLeft < 4; next.disabled = t.scrollLeft + t.clientWidth > t.scrollWidth - 4; nav.style.visibility = t.scrollWidth > t.clientWidth + 4 ? "" : "hidden"; };
  prev.addEventListener("click", () => t.scrollBy({ left: -step(), behavior: "smooth" }));
  next.addEventListener("click", () => t.scrollBy({ left: step(), behavior: "smooth" }));
  t.addEventListener("scroll", sync, { passive: true }); addEventListener("resize", sync); sync();
});
