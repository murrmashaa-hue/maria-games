/* Игровой вид упражнений внутри урока. Проверка ответов — в bank/player.js, здесь только оформление:
   вид выбирается по формату задания, дракончик идёт по дорожке к находке. */
(function () {
  const HINT = { bal: "Поймай верный шарик!", feed: "Угости дракончика верным ответом!", door: "Открой нужную дверь!", sign: "Выбери верный указатель!", train: "Собери поезд из слов!", basket: "Разложи всё по корзинкам!", cube: "Собери слово из кубиков!", chalk: "Напиши ответ на доске!", brick: "Поймай слово с ошибкой!", pair: "", stone: "Перейди по камешкам!", note: "", book: "" };
  const TEEN = { bal: "Выбери верную картинку.", door: "Какая дверь верная?", sign: "Выбери верный ответ.", train: "Собери фразу.", basket: "Разложи по группам.", cube: "Собери слово.", chalk: "Напиши ответ.", brick: "Найди слово с ошибкой.", stone: "Восстанови порядок." };
  const clean = x => x.replace(/\{[^}]+\}/g, "").trim(), isPic = x => /^\{.*\}$/.test(x);
  const total = e => e.k === "S" ? Object.values(e.groups).flat().length : e.k === "G" ? 1 : e.items.length;
  /* n — который раз за урок встретился такой формат: виды чередуются */
  function skin(e, n, teen) {
    if (e.k === "C" || e.k === "A") {
      const o = e.items.flatMap(x => x.split("|").slice(1)), len = Math.max(...o.map(x => isPic(x) ? 0 : clean(x).length)), many = Math.max(...e.items.map(x => x.split("|").length - 1));
      if (teen && !len) return "bal"; if (teen) return many < 4 && len < 31 ? ["door", "sign"][n % 2] : "sign";
      return len < 13 ? ["bal", "feed"][n % 2] : len < 31 && many < 4 ? ["door", "sign"][n % 2] : "sign";
    }
    return { R: "book", O: "train", S: "basket", L: "cube", W: "chalk", X: "brick", M: "pair", Q: "stone", G: "note" }[e.k];
  }
  let host, sk, ex, oks, hero;
  const track = () => {
    const t = host && host.querySelector(".uTrack"); if (!t) return;
    const n = total(ex), done = /[MSQG]/.test(ex.k) ? Math.min(oks, n) : host.querySelectorAll("#bkDots .ok,#bkDots .mid").length;
    t.style.setProperty("--p", done / n); t.classList.toggle("end", done >= n);
  };
  window.UROK_PLAY = {
    skin, HINT,
    mount(h, e, n, find, heroSrc, teen) {
      host = h; ex = e; oks = 0; hero = heroSrc; sk = skin(e, n, teen); h.className = "uEx sk-" + sk;
      const p = h.querySelector(".bkProg p"); const hint = teen && TEEN[sk] != null ? TEEN[sk] : HINT[sk]; if (p && hint) p.insertAdjacentHTML("beforeend", ` <b>${hint}</b>`);
      const d = h.querySelector("#bkDots"), t = document.createElement("div"); t.className = "uTrack"; t.setAttribute("aria-hidden", "true");
      t.innerHTML = `<i></i><img class="go" src="${hero}" alt=""><span><img src="${find}" alt=""></span>`; d.after(t); t.style.setProperty("--n", total(e));
      new MutationObserver(track).observe(d, { childList: true });
      const lab = () => { if (sk === "door") h.querySelectorAll(".opt:not(:has(.lab))").forEach(o => { const x = document.createElement("span"); x.className = "lab"; x.append(...o.childNodes); o.append(x); }); };
      new MutationObserver(lab).observe(h.querySelector("#bkStage"), { childList: true }); lab();
    },
    ok() {
      oks++; setTimeout(track, 0); if (sk !== "feed" || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
      const a = host.querySelector(".opt.ok"), b = document.querySelector(".uTalkie .uPet"); if (!a || !b) return;
      const r = a.getBoundingClientRect(), q = b.getBoundingClientRect(), c = a.cloneNode(true); c.className = "uFly"; c.removeAttribute("id");
      Object.assign(c.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" }); document.body.append(c);
      c.animate([{ transform: "none" }, { transform: `translate(${(q.left + q.width / 2 - r.left - r.width / 2) * .5}px,${Math.min(q.top - r.top, 0) * .7 - 60}px) scale(.8) rotate(-15deg)`, offset: .5 }, { transform: `translate(${q.left + q.width / 2 - r.left - r.width / 2}px,${q.top + q.height * .45 - r.top - r.height / 2}px) scale(.12) rotate(-40deg)` }], { duration: 850, easing: "ease-in-out" }).onfinish = () => c.remove();
    }
  };
})();
