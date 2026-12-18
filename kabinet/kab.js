/* Личный кабинет учителя: вход по почте, расписание, заметки, свои игры.
   Данные лежат на сервере (maria-games-bot, /me/*) и копией в этом браузере (mgKab) — на случай, если сервер недоступен. */
(() => {
  const box = document.getElementById("kab"), API = MG.api, LS = localStorage;
  const h = (tag, props, ...kids) => {
    const [t, ...c] = tag.split("."), e = document.createElement(t); if (c.length) e.className = c.join(" ");
    Object.entries(props || {}).forEach(([k, v]) => { if (v == null || v === false) return; if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else if (k in e && typeof v !== "string") e[k] = v; else e.setAttribute(k, v === true ? "" : v); });
    e.append(...kids.flat().filter(x => x != null && x !== false)); return e;
  };
  const get = k => { try { return JSON.parse(LS.getItem(k)); } catch (e) { return null; } }, set = (k, v) => { try { LS.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const post = (p, b) => fetch(API + p, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Object.assign({ s: MG.sid() }, b)) }).then(async r => Object.assign(await r.json().catch(() => ({})), { status: r.status }));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const DAYS = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"], SHORT = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
  const TOP = window.KU_HOME || [], topic = id => TOP.find(t => t.id === id);
  let D = null, tab = (location.hash.slice(1) || "raspisanie"), offline = false;

  /* ---------- вход ---------- */
  function loginView(note) {
    const msg = h("p.kMsg", { role: "status" }), inp = h("input", { type: "email", placeholder: "Почта, указанная при оплате", autocomplete: "email", required: true });
    box.replaceChildren(h("div.kLogin", {}, h("span.hand", {}, "для учителя"), h("h1", {}, "Личный кабинет"),
      h("p", {}, note || "Войдите по почте, на которую оформлена подписка. Пароль не нужен: придёт письмо со ссылкой для входа."),
      h("form", { novalidate: true, onsubmit: e => { e.preventDefault(); const em = inp.value.trim(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { msg.textContent = "Проверьте адрес почты."; return; }
        msg.textContent = "Отправляю…"; MG.login(em).then(() => msg.textContent = "Письмо со ссылкой отправлено на " + em + ". Проверьте почту и папку «Спам». Ссылка действует 1 час.").catch(() => msg.textContent = "Нет связи с сервером. Попробуйте через минуту."); } },
        inp, h("button.btn", {}, "Прислать ссылку для входа")), msg,
      h("p.kSm", {}, "Ещё нет подписки? ", h("a", { href: "podpiska.html" }, "Что в неё входит и как оформить"))));
  }

  /* ---------- загрузка ---------- */
  async function load() {
    if (!MG.sid()) return loginView();
    try {
      const r = await post("/me/data", {});
      if (r.status === 401) { MG.logout(); return loginView("Сессия закончилась. Войдите ещё раз по почте."); }
      if (!r.ok) throw 0;
      D = r; offline = false; set("mgKab", { email: r.email, kab: r.kab, games: r.games }); set("mgAcc", { until: r.active ? r.until : 0, checked: Date.now(), email: r.email });
    } catch (e) {
      const c = get("mgKab"), a = get("mgAcc"); if (!c) { box.replaceChildren(h("div.kLogin", {}, h("h1", {}, "Нет связи с сервером"), h("p", {}, "Попробуйте обновить страницу через минуту."))); return; }
      D = Object.assign({ active: false, until: a ? a.until : 0 }, c); offline = true;
    }
    draw();
  }

  /* ---------- сохранение (с задержкой, чтобы не слать запрос на каждую букву) ---------- */
  let tm, saving = h("span.kSave", { role: "status" });
  const can = () => D.active && !offline;
  function save() {
    set("mgKab", { email: D.email, kab: D.kab, games: D.games }); if (!can()) return;
    clearTimeout(tm); saving.textContent = "Сохраняю…";
    tm = setTimeout(async () => { try { const r = await post("/me/save", { kab: D.kab }); saving.textContent = r.ok ? "Сохранено" : r.error === "big" ? "Слишком много текста: сократите заметки" : "Не сохранилось"; } catch (e) { saving.textContent = "Нет связи — сохранится позже"; } }, 2000);
  }

  /* ---------- экран кабинета ---------- */
  function draw() {
    const back = get("mgBack"), backOk = back && /^https:\/\/mariagames\.ru\//.test(back) && !/vhod|podpiska|kabinet/.test(back);
    const tabs = [["raspisanie", "Расписание"], ["zametki", "Заметки"], ["igry", "Мои игры"], ["podpiska", "Подписка"]];
    box.replaceChildren(...[
      h("div.kHead", {}, h("div", {}, h("span.hand", {}, "для учителя"), h("h1", {}, "Личный кабинет"), h("p.kWho", {}, D.email, " · ", D.active ? "доступ до " + MG.date(D.until) : h("a", { href: "podpiska.html" }, "доступ не открыт — продлить"))),
        h("div.kTop", {}, backOk && h("a.btn.light", { href: back }, "← Вернуться к заданию"), h("button.kLink", { type: "button", onclick: () => { MG.logout(); LS.removeItem("mgKab"); loginView("Вы вышли из кабинета."); } }, "Выйти"))),
      offline && h("p.kWarn", {}, "Нет связи с сервером: показана копия из этого браузера, изменения пока не сохраняются."),
      !offline && !D.active && h("p.kWarn", {}, "Оплаченный период закончился: кабинет можно посмотреть, но изменения не сохраняются. ", h("a", { href: "podpiska.html" }, "Продлить подписку")),
      h("div.kQuick", {}, [["besplatnye-materialy.html", "🎮", "Игры-задания", "38 игр по Spotlight 2–4"], ["konstruktor-urokov.html", "▶", "Готовые уроки", "65 уроков на экране"], ["bank-zadanij.html", "📚", "Банк заданий", "390 упражнений"], ["#igry", "🧩", "Конструктор игр", "свои игры по 8 механикам"]].map(([u, i, t, s]) =>
        h("a", { href: u, onclick: u[0] === "#" ? e => { e.preventDefault(); go("igry"); } : null }, h("span.ic", { "aria-hidden": "true" }, i), h("b", {}, t), h("span", {}, s)))),
      h("div.kTabs", { role: "tablist" }, tabs.map(([id, t]) => h("button", { type: "button", role: "tab", "aria-selected": String(tab === id), onclick: () => go(id) }, t)), saving),
      h("div.kPane", { id: "kPane" })].filter(Boolean));
    pane();
  }
  const go = id => { tab = id; history.replaceState(null, "", "#" + id); draw(); };
  function pane() { const p = document.getElementById("kPane"); ({ raspisanie: schedule, zametki: notes, igry: games, podpiska: subInfo }[tab] || schedule)(p); }

  /* ---------- расписание ---------- */
  function schedule(p) {
    const S = D.kab.schedule, today = (new Date().getDay() + 6) % 7;
    const sel = h("select", { "aria-label": "День" }, DAYS.map((d, i) => h("option", { value: i, selected: i === today }, d)));
    const time = h("input", { type: "time", value: "09:00", "aria-label": "Время" }), who = h("input", { type: "text", maxlength: "60", placeholder: "Класс или группа: 3 «Б»", "aria-label": "Класс или группа" });
    const tp = h("select", { "aria-label": "Тема урока" }, h("option", { value: "" }, "Тема — необязательно"), [2, 3, 4].map(g => h("optgroup", { label: g + " класс" }, TOP.filter(t => t.grade === g).map(t => h("option", { value: t.id }, t.title)))));
    const add = h("form.kAdd", { onsubmit: e => { e.preventDefault(); if (!who.value.trim()) { who.focus(); return; } S.push({ id: uid(), day: +sel.value, time: time.value || "", title: who.value.trim().slice(0, 60), topic: tp.value }); save(); pane(); } },
      sel, time, who, tp, h("button.btn", { disabled: !can() }, "+ Добавить урок"));
    const item = x => { const t = topic(x.topic); return h("li", {}, h("span.tm", {}, x.time), h("div", {}, h("b", {}, x.title), t && h("a", { href: "konstruktor-urokov.html?klass=" + t.grade + "&tema=" + t.id }, t.title + " →")),
      h("button.del", { type: "button", disabled: !can(), "aria-label": "Удалить " + x.title, onclick: () => { D.kab.schedule = S.filter(y => y !== x); save(); pane(); } }, "×")); };
    p.replaceChildren(add, h("small", {}, "Не вписывайте фамилии и другие данные детей."),
      h("div.kWeek", {}, DAYS.map((d, i) => { const L = S.filter(x => x.day === i).sort((a, b) => a.time.localeCompare(b.time));
        return h("section", { class: i === today ? "today" : "" }, h("h3", {}, h("span.l", {}, d), h("span.s", {}, SHORT[i]), i === today ? h("em", {}, "сегодня") : null), L.length ? h("ul", {}, L.map(item)) : h("p.kEmpty", {}, "—")); })));
  }

  /* ---------- заметки ---------- */
  function notes(p) {
    const N = D.kab.notes;
    const card = n => { const ta = h("textarea", { rows: "5", maxlength: "5000", placeholder: "Текст заметки", "aria-label": "Текст заметки", readOnly: !can(), oninput: e => { n.text = e.target.value; n.updated = Date.now(); save(); } }, n.text || "");
      return h("li", {}, h("input", { type: "text", value: n.title || "", maxlength: "100", placeholder: "Заголовок", "aria-label": "Заголовок заметки", readOnly: !can(), oninput: e => { n.title = e.target.value; n.updated = Date.now(); save(); } }), ta,
        h("div.row", {}, h("small", {}, n.updated ? "Изменено " + new Date(n.updated).toLocaleDateString("ru-RU", { day: "numeric", month: "long" }) : ""), h("button.kLink", { type: "button", disabled: !can(), onclick: () => { if (!confirm("Удалить заметку?")) return; D.kab.notes = N.filter(y => y !== n); save(); pane(); } }, "Удалить"))); };
    p.replaceChildren(h("div.kBar", {}, h("button.btn", { type: "button", disabled: !can(), onclick: () => { N.unshift({ id: uid(), title: "", text: "", updated: Date.now() }); save(); pane(); p.querySelector("li input").focus(); } }, "+ Заметка"), h("small", {}, "Идеи к урокам, что повторить, что не успели. Не вписывайте фамилии и данные детей.")),
      N.length ? h("ul.kNotes", {}, N.map(card)) : h("p.kEmpty", {}, "Заметок пока нет."));
  }

  /* ---------- мои игры ---------- */
  function games(p) {
    const G = D.games, T = MYG.TYPES;
    const saveGame = async g => {
      if (!can()) return "Изменения не сохраняются: подписка не активна или нет связи.";
      try { const r = await post("/me/game", { game: g }); if (!r.ok) return r.error === "many" ? "Можно хранить до 60 игр. Удалите ненужные." : r.error === "big" ? "Игра слишком большая: уберите часть строк." : "Не сохранилось, попробуйте ещё раз.";
        const rec = Object.assign({}, g, { id: r.id, updated: Date.now() }), i = G.findIndex(x => x.id === r.id); if (i < 0) G.unshift(rec); else G[i] = rec; set("mgKab", { email: D.email, kab: D.kab, games: G }); pane(); return ""; } catch (e) { return "Нет связи с сервером, попробуйте ещё раз."; }
    };
    const edit = g => MYG.editor(p, g, saveGame, pane);
    p.replaceChildren(h("div.kBar", {}, h("button.btn", { type: "button", disabled: !can(), onclick: () => edit(null) }, "+ Создать игру"), h("small", {}, "8 механик: пары, викторина, анаграмма, группы, пропуски, правда или нет, карточки, колесо. Игры видны только вам.")),
      G.length ? h("ul.kGames", {}, G.map(g => { const t = T[g.type] || { icon: "🎲", name: "" }; return h("li", {}, h("span.ic", { "aria-hidden": "true" }, t.icon), h("div", {}, h("b", {}, g.title), h("span", {}, t.name + " · " + MYG.ready(g).length + " строк")),
        h("div.row", {}, h("button.btn.honey", { type: "button", onclick: () => MYG.play(g) }, "▶ Играть"), h("button.btn.light", { type: "button", disabled: !can(), onclick: () => edit(g) }, "Изменить"),
          h("button.kLink", { type: "button", disabled: !can(), onclick: async () => { if (!confirm("Удалить игру «" + g.title + "»?")) return; const r = await post("/me/game/del", { id: g.id }).catch(() => ({})); if (r.ok) { D.games = G.filter(x => x !== g); pane(); } } }, "Удалить"))); }))
        : h("div.kEmptyBig", {}, h("img", { src: "igry/img/ask/d_joy.webp", alt: "", width: "150" }), h("b", {}, "Здесь будут ваши игры"), h("p", {}, "Выберите механику, впишите слова — игра готова. Её можно открыть на доске во весь экран.")));
  }

  /* ---------- подписка ---------- */
  function subInfo(p) {
    p.replaceChildren(h("div.kSub", {}, h("p", {}, D.active ? h("b", {}, "Доступ открыт до " + MG.date(D.until) + ".") : h("b", {}, "Доступ не открыт."), " Стоимость — ", MG.price, " ₽ за 30 дней, оплата разовая, без автосписаний."),
      h("ul", {}, ["38 интерактивных игр-заданий по Spotlight 2–4", "65 готовых уроков: проводятся с экрана по этапам", "Конструктор своих игр — 8 механик, игры хранятся в кабинете", "Расписание и заметки в личном кабинете", "Новые игры и уроки, которые выходят на сайте"].map(t => h("li", {}, t))),
      h("p", {}, "За 3 дня до конца срока придёт письмо со ссылкой для продления. Если продлить заранее, новые 30 дней прибавятся к оставшимся. Новинки и анонсы — в Telegram-канале ", h("a", { href: "https://t.me/englishgamesmaria", target: "_blank", rel: "noopener" }, "t.me/englishgamesmaria"), "."),
      h("a.btn", { href: "podpiska.html?email=" + encodeURIComponent(D.email || "") }, D.active ? "Продлить на 30 дней" : "Открыть доступ")));
  }

  load();
})();
