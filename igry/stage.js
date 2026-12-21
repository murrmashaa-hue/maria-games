/* Общие задания новых игр: выбор, порядок слов, «нажми на картинку», «положи на место» */
PRAISE.splice(PRAISE.indexOf("Yes!"), 1); // в играх есть вопросы с ответом Yes / No
const scene = $("#scene"), img = (p, cls = "") => !p ? "" : `<img src="img/${p}.webp" alt=""${cls ? ` class="${cls}"` : ""} draggable="false">`, cap = s => s[0].toUpperCase() + s.slice(1), some = (a, n) => shuffle(a).slice(0, n);
const photo = (p, tag) => () => { scene.innerHTML = `<div class="ph">${img(p, /^(town|toys)/.test(p) ? "fit" : "")}${tag ? `<div class="tag${tag === "now" ? " now" : ""}" lang="en">${tag}</div>` : ""}</div>`; };
const preload = list => list.forEach(p => { new Image().src = `img/${p}.webp`; });
/* выбрать ответ: первый вариант верный */
const choose = (how, q, opts, show, o = {}) => ({ how, q, ans: opts[0], opts, cols: opts.length === 2 ? "two" : "", full: q.includes("___") ? q.replace("___", opts[0]) : opts[0], show, ...o });
/* слова по порядку */
const build = (how, s, show, o = {}) => ({ how, q: s.endsWith("?") ? "Make a question." : "Make a sentence.", build: s.split(" "), full: s, show, ...o });
/* нажать на картинку: cards = [{p, t, cap, ok, sq}] */
const tap = (how, q, cards, o = {}) => ({
  how, q, full: "", ...o,
  show() { o.back && o.back(); const n = cards.length, c = n <= 3 ? n : n === 4 ? 2 : 3, w = el("div", "cards c" + c + (cards[0].sq ? " p" : "")); w.style.setProperty("--n", c); w.lang = "en"; if (!o.back) scene.innerHTML = "";
    shuffle(cards).forEach(x => { const b = el("button", "tc" + (x.sq ? " sq" : ""), (x.p ? img(x.p) : `<b>${x.t}</b>`) + (x.cap ? `<span>${x.cap}</span>` : "")); b.type = "button"; b.dataset.ok = x.ok ? 1 : 0; b.setAttribute("aria-label", x.alt || x.cap || x.t || "Картинка"); w.append(b); }); scene.append(w); },
  custom(quiz) { tapOn(quiz, [...scene.querySelectorAll(".tc")]); }
});
const tapOn = (quiz, list) => { let left = list.filter(b => b.dataset.ok === "1").length; list.forEach(b => { b.onclick = () => {
  if (quiz.over || b.disabled) return; b.disabled = true; if (b.dataset.ok !== "1") { b.classList.add("no"); return quiz.wrong(); }
  b.classList.add("ok"); b.dataset.ok = "done"; if (--left) { Sound.play("wear"); $("#fb").innerHTML = ""; } else quiz.right(); }; }); };
/* положить карточки на места: в сцене — элементы [data-slot="имя"], cards = [{p, cap, to, sq}] (без to — лишняя) */
const place = (how, q, draw, cards, o = {}) => ({
  how, q, full: "", ...o, show() { scene.innerHTML = draw; },
  custom(quiz) {
    const S = [...scene.querySelectorAll("[data-slot]")], tray = el("div", "tray " + (o.tray || "")); tray.lang = "en"; $("#answers").append(tray); let left = cards.filter(c => c.to).length, sel = null;
    const mark = b => { sel && sel.classList.remove("sel"); sel = b; b && b.classList.add("sel"); };
    const put = (b, s) => {
      if (quiz.over || !s || s.dataset.full || b.classList.contains("used")) return; mark(null);
      if (b.dataset.to !== s.dataset.slot) { b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); return quiz.wrong(); }
      const x = el("div", "in", img(b.c.p) + (b.c.cap ? `<span>${b.c.cap}</span>` : "")); s.append(x); if (!("multi" in s.dataset)) { s.dataset.full = 1; s.classList.add("full"); } b.classList.add("used"); b.disabled = true; $("#fb").innerHTML = ""; if (--left) Sound.play("wear"); else { tray.remove(); quiz.right(); }
      if (left === 1 && S.length > 1) { const l = [...tray.children].filter(y => !y.disabled); if (l.length === 1) mark(l[0]); }
    };
    shuffle(cards).forEach(c => { const b = el("button", "pc" + (c.sq ? " sq" : ""), img(c.p) + (c.cap ? `<span>${c.cap}</span>` : "")); b.type = "button"; b.c = c; b.dataset.to = c.to || ""; if (!c.cap) b.setAttribute("aria-label", c.alt || "Картинка"); tray.append(b);
      dragify(b, { targets: () => S.filter(s => !s.dataset.full), drop: s => put(b, s), tap: () => { if (quiz.over) return; if (S.length === 1) put(b, S[0]); else { Sound.play("tap"); mark(sel === b ? null : b); } } }); });
    if (cards.length === 1) mark(tray.firstChild);
    S.forEach(s => { s.onclick = () => { if (sel) put(sel, s); }; });
  }
});
