/* Экран конструктора. Данные: catalog.js, curriculum-demo.js и program.js (подтемы банка), логика: planner.js и urok/lesson.js, источник плана: provider.js.
   Всё введённое остаётся в этом браузере (localStorage). */
(() => {
  const P = KU_PLANNER, CAT = KU_CATALOG, SITE = "https://mariagames.ru/", $ = s => document.querySelector(s), byId = id => CAT.find(x => x.id === id);
  const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }, del(k) { try { localStorage.removeItem(k); } catch (e) {} } };
  /* h("p.cls", {attr, onclick}, дети…): текст всегда вставляется как текст, не как HTML */
  const h = (tag, props, ...kids) => {
    const [t, ...c] = tag.split("."), e = document.createElement(t); if (c.length) e.className = c.join(" ");
    Object.entries(props || {}).forEach(([k, v]) => { if (v == null || v === false) return; if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else if (k in e && typeof v !== "string") e[k] = v; else e.setAttribute(k, v === true ? "" : v); });
    e.append(...kids.flat().filter(x => x != null && x !== false)); return e;
  };
  const words = s => String(s || "").split(/[,;\n]/).map(x => x.trim()).filter(Boolean).slice(0, 60);
  const form = $("#kuForm"), out = $("#kuOut"), OTHER = "__own";
  let topics = cleanTopics(store.get("ku.topics")) || KU_TOPICS, own = topics !== KU_TOPICS, cur = null;   // cur: { plan, extras, noMatch, focusMissing }

  function cleanTopics(list) {
    if (!Array.isArray(list)) return null;
    const seen = new Set(), arr = v => (Array.isArray(v) ? v : []).filter(x => typeof x === "string" && x.trim()).map(x => x.trim().slice(0, 80)).slice(0, 60), s = (v, n) => typeof v === "string" ? v.trim().slice(0, n) : "";
    const ok = list.slice(0, 400).filter(t => t && typeof t === "object" && s(t.title, 120) && Number.isInteger(+t.grade) && +t.grade >= 1 && +t.grade <= 11).map((t, i) => {
      let id = s(t.id, 60) || "topic-" + (i + 1); while (seen.has(id) || id === OTHER) id += "-1"; seen.add(id);
      return { id, grade: +t.grade, title: s(t.title, 120), vocabulary: arr(t.vocabulary), grammar: arr(t.grammar), source: s(t.source, 200) || "Программа преподавателя", notes: s(t.notes, 300) };
    });
    return ok.length ? ok : null;
  }

  /* ---------- форма ---------- */
  const grade = () => +form.grade.value || 0;
  function fillTopics(keep) {
    const g = grade(), sel = form.topic, list = topics.filter(t => t.grade === g);
    const groups = [...new Set(list.map(t => t.group || ""))], opt = t => h("option", { value: t.id }, t.title);
    sel.disabled = !g; sel.replaceChildren(h("option", { value: "" }, g ? "Выберите тему" : "Сначала выберите класс"), ...groups.map(n => n ? h("optgroup", { label: n }, list.filter(t => t.group === n).map(opt)) : list.filter(t => !t.group).map(opt)).flat(), ...(g ? [h("option", { value: OTHER }, "Другая тема — впишу свою")] : []));
    sel.value = keep && [...sel.options].some(o => o.value === keep) ? keep : ""; topicInfo();
  }
  function topicInfo() {
    const t = topics.find(x => x.id === form.topic.value), box = $("#kuTopicInfo"); $("#kuOwn").hidden = form.topic.value !== OTHER; box.hidden = !t;
    if (t) box.replaceChildren(...[t.lesson ? h("div.kuLes", {}, "Есть готовый урок: после составления плана его можно провести по кнопке «Начать урок».") : null, t.vocabulary.length ? h("div", {}, h("b", {}, "Слова: "), t.vocabulary.join(", ")) : null, t.grammar.length ? h("div", {}, h("b", {}, "Грамматика: "), t.grammar.join(", ")) : null, h("div", {}, h("b", {}, "Источник: "), t.source)].filter(Boolean));
  }
  const fail = (msg, el) => { const b = $("#kuErr"); b.textContent = msg; b.hidden = !msg; if (el) el.focus(); };
  function read() {
    const g = grade(), f = form; if (!g) return fail("Выберите класс.", f.querySelector("[name=grade]"));
    if (!f.topic.value) return fail("Выберите тему или впишите свою.", f.topic);
    let t = topics.find(x => x.id === f.topic.value);
    if (f.topic.value === OTHER) {
      const title = f.ownTitle.value.trim(); if (title.length < 2) return fail("Впишите название темы.", f.ownTitle);
      t = { id: null, grade: g, title, vocabulary: words(f.ownWords.value), grammar: words(f.ownGrammar.value), source: "Введено преподавателем, в программе конструктора этой темы нет", notes: "" };
    }
    fail(""); return { req: { grade: g, durationMinutes: +f.duration.value, focus: f.focus.value.trim(), level: f.level.value, revision: f.revision.checked }, topic: t };
  }

  /* ---------- составление ---------- */
  const dragon = p => h("img", { src: "igry/img/ask/" + p + ".webp", alt: "", width: "190" });
  let run = 0;
  async function compose(input, provider) {
    if (!input) return; const my = ++run; provider = provider || KU_PROVIDER.current(); cur = null;
    out.setAttribute("aria-busy", "true"); out.replaceChildren(h("div.kuState", { role: "status" }, dragon("d_think"), h("b", {}, "Составляю план…"), h("p", {}, "Сверяю тему с программой и каталогом.")));
    if (innerWidth <= 900) out.scrollIntoView({ block: "start" });
    try {
      const [res] = await Promise.all([input.topic.lesson && window.UROK_LESSON ? lessonPlan(input.req, input.topic) : provider.generate(input.req, input.topic, CAT), new Promise(r => setTimeout(r, 400))]); if (my !== run) return;
      cur = { plan: res.plan, extras: res.extras.map(m => ({ id: m.ex.id, why: m.why })), noMatch: res.noMatch, focusMissing: res.focusMissing, level: input.req.level }; save(); render(); $("#kuTitle").focus({ preventScroll: true });
    } catch (e) {
      if (my !== run) return; console.error(e); const ai = provider.mode === "ai";
      out.replaceChildren(h("div.kuState", { role: "alert" }, dragon("d_point"), h("b", {}, "Не получилось составить план"), h("p", {}, ai ? "Сервис ИИ сейчас не ответил. Можно попробовать ещё раз или составить план в демо-режиме." : "Попробуйте ещё раз. Если не поможет, обновите страницу."),
        h("div.kuBar", {}, h("button.btn", { type: "button", onclick: () => compose(input, provider) }, "Попробовать ещё раз"), ai && h("button.btn.light", { type: "button", onclick: () => compose(input, KU_PROVIDER.demo) }, "Составить в демо-режиме"))));
    } finally { if (my === run) out.removeAttribute("aria-busy"); }
  }
  const save = () => { if (!cur) return; P.sync(cur.plan); store.set("ku.plan", cur); };

  /* ---------- проходной урок из банка заданий (urok/lesson.js) ---------- */
  const KIND = { hi: "warmup", wu: "warmup", nw: "intro", nt: "intro", li: "practice", sp: "practice", ck: "wrapup", ow: "warmup", ls: "intro", gr: "intro", vx: "practice", gx: "practice", lp: "practice", br: "practice", tk: "practice", gm: "consolidation", rd: "consolidation", wr: "consolidation", rp: "consolidation", rf: "wrapup" };
  const FORM = { C: "выбор ответа", M: "найди пару", O: "порядок слов", S: "разложи по группам", W: "впиши ответ", L: "слово из букв", R: "текст и вопросы", G: "слова в тексте", Q: "по порядку", X: "найди ошибку", A: "аудирование" };
  const many = e => e.k === "S" ? Object.values(e.groups).flat().length : e.k === "G" ? (e.text.match(/\[/g) || []).length : e.items.length;
  const end = s => /[.?!…]$/.test(s) ? s : s + ".";
  const tasks = e => { const n = many(e), a = n % 10, b = n % 100; return n + (a === 1 && b !== 11 ? " задание" : a > 1 && a < 5 && (b < 12 || b > 14) ? " задания" : " заданий"); };
  function describe(s, L) {
    const ex = s.ex ? "«" + s.ex.t.replace(/^Вспомним прошлый урок: /, "") + "» (" + FORM[s.ex.k] + ", " + tasks(s.ex) + ")" : "";
    return (({
      hi: () => "Приветствие. Цели для детей: " + end(L.can.join("; ")),
      wu: () => "Вспоминаем слова прошлых уроков: «" + s.from.join("», «") + "». Ученик называет слово по картинке и проверяет себя.",
      nw: () => "Новые слова: " + (s.part || L.words.map((_, k) => k)).map(k => L.words[k].en).join(", ") + ". Каждое слово по циклу MPF: значение по картинке → звучание (хором и по одному) → написание.",
      nt: () => "Запиши новые слова в тетрадь: " + s.part.map(k => L.words[k].en).join(", ") + ". Одно слово — одна строчка.",
      ow: () => "Вспоминаем знакомые слова: " + s.part.map(k => L.words[k].en).join(", ") + ". Ученик называет слово по картинке и проверяет себя.",
      ls: () => "Аудирование: слушаем новые слова и выбираем картинку.",
      vx: () => "Тренируем слова: " + ex + ".",
      br: () => "Физкультминутка: дети повторяют слова урока и двигаются.",
      gr: () => (s.rev ? "Повторяем правило: " : "Новая грамматика: ") + s.cards.map(c => UROK_GRAM[c].t).join("; ") + ". Сначала примеры и вопрос «Что ты заметил?», потом правило и схема.",
      gx: () => "Тренируем грамматику: " + ex + ".",
      lp: () => "Аудирование: слушаем фразу и выбираем её из трёх.",
      rp: () => "Повторяем подтему «" + s.fromName + "»: " + ex + ".",
      li: () => "Аудирование: короткая история «" + s.story.t + "» и " + s.ex.items.length + " вопроса. Текст закрыт, его можно открыть после ответов.",
      sp: () => "Каждый ребёнок говорит 5–6 своих фраз по образцу: " + (s.ask ? s.ask + " — " : "") + s.say.replace(/___\.?/, "…") + " Картинки: " + s.cards.join(", ") + ".",
      ck: () => "Возвращаемся к заданиям, где были ошибки. Потом " + s.test.length + " задания по целям урока без подсказок: " + s.test.map(t => t.goal.toLowerCase()).join("; ") + ".",
      tk: () => "Говорим в парах. " + (L.talk[0] || "") + " Образец: " + L.talk.slice(1).join(" — "),
      gm: () => "Интерактивная игра на 5–8 минут.",
      rd: () => "Чтение: " + ex + ".",
      wr: () => "Письмо: " + ex + ".",
      rf: () => "Рефлексия в игре: дети выбирают предмет и устно отвечают, какое слово, фразу или правило запомнили. Затем итоги урока." + (h => { const t = a => a.map(x => x.game ? "игра «" + x.game.title + "»" : "«" + x.ex.t + "»").join(", "); return (h.must.length ? " Домашнее задание: " + t(h.must) + "." : "") + (h.more.length ? " По желанию: " + t(h.more) + "." : ""); })(UROK_LESSON.split(L.homework))
    })[s.kind] || (() => ""))();
  }
  function lessonPlan(req, topic) {
    const L = UROK_LESSON.build(topic.lesson, req.durationMinutes, req.level), base = P.buildDemoPlan(req, topic, CAT);
    const stages = L.stages.map(s => ({ id: s.code, kind: KIND[s.kind] || "practice", run: s.code, title: s.title, minutes: s.min, text: describe(s, L), ideas: [], exercises: s.game ? [{ id: s.game.id, why: "Игра к этой подтеме из банка заданий." }] : [] }));
    const plan = P.sync({ grade: req.grade, topicId: topic.id, topic: topic.title, topicSource: topic.source, durationMinutes: req.durationMinutes, objective: "К концу урока ученики смогут: " + end(L.can.join("; ")), stages, attachedExerciseIds: [], generatedMode: "demo", lesson: topic.lesson, level: req.level, createdAt: new Date().toISOString() });
    return { plan, extras: base.matches.filter(m => !plan.attachedExerciseIds.includes(m.ex.id)), noMatch: false, focusMissing: [] };
  }
  /* ссылка на урок: этапы плана в том порядке, который оставил преподаватель */
  const lessonUrl = p => { const codes = p.stages.flatMap(s => [...(s.run ? [s.run] : []), ...s.exercises.filter(e => !(s.run && /^gm/.test(s.run) && e === s.exercises[0])).map(e => "g:" + e.id)]); return "urok.html?id=" + p.lesson + "&d=" + p.durationMinutes + "&l=" + (p.level || "mixed") + "&s=" + codes.join("."); };
  async function lessonLink() { const u = SITE + lessonUrl(cur.plan); try { await navigator.clipboard.writeText(u); toast("Ссылка на урок скопирована"); } catch (e) { prompt("Ссылка на урок:", u); } }

  /* ---------- план ---------- */
  const grow = t => { t.style.height = "auto"; t.style.height = t.scrollHeight + 4 + "px"; };
  const area = (value, label, set) => h("textarea", { rows: "2", "aria-label": label, maxlength: "2000", oninput: e => { set(e.target.value); grow(e.target); save(); } }, value);
  const modeName = p => p.generatedMode === "ai" ? "составлено с ИИ" : "";
  const total = () => cur.plan.stages.reduce((n, s) => n + (+s.minutes || 0), 0);
  const timeText = () => { const t = total(), d = cur.plan.durationMinutes; return "Этапы: " + t + " мин" + (t === d ? "" : t > d ? " — на " + (t - d) + " мин больше урока" : " — на " + (d - t) + " мин меньше урока"); };
  const openName = ex => ex.url.startsWith("igry/") ? "Открыть задание" : "Открыть страницу материала";
  const chips = ex => h("div.chips", {}, h("span.chip", {}, P.TYPES[ex.type]), h("span.chip.sage", {}, P.minutes(ex)), P.paid(ex) && h("span.chip.honey", {}, "платно, цена на странице"));
  const exBody = (ex, why) => [h("h4", { lang: /^[A-Z]/.test(ex.title) ? "en" : null }, ex.title), chips(ex), h("p", {}, ex.description), ex.vocabulary.length > 0 && h("p", {}, h("b", {}, "Слова: "), ex.vocabulary.slice(0, 12).join(", ") + (ex.vocabulary.length > 12 ? " и другие" : "")), ex.grammar.length > 0 && h("p", {}, h("b", {}, "Грамматика: "), ex.grammar.join(", ")), h("p", {}, h("b", {}, "Почему подходит: "), why || "Вы добавили это задание сами."), h("p", {}, h("b", {}, "Источник: "), ex.source)];
  const link = ex => h("a.btn", { href: ex.url, target: "_blank", rel: "noopener" }, openName(ex));

  function stageView(s, i) {
    const list = cur.plan.stages, name = s.title || "Этап " + (i + 1);
    const move = d => { list.splice(i + d, 0, list.splice(i, 1)[0]); save(); render(); const li = out.querySelectorAll(".kuStage")[i + d], b = li.querySelector(d < 0 ? ".up" : ".down"); (b.disabled ? li.querySelector(d < 0 ? ".down" : ".up") : b).focus({ preventScroll: true }); li.scrollIntoView({ block: "nearest" }); };
    const need = s.exercises.reduce((n, e) => n + P.least(byId(e.id)), 0), over = h("p.kuNote.warn", { hidden: need <= s.minutes }, "Задания занимают от " + need + " мин — дольше этапа. Увеличьте время или уберите лишнее.");
    const used = new Set(cur.plan.attachedExerciseIds), good = cur.extras.filter(x => !used.has(x.id)), goodIds = new Set(good.map(x => x.id)), rest = CAT.filter(x => !used.has(x.id) && !goodIds.has(x.id) && (!x.grades.length || x.grades.includes(cur.plan.grade) || cur.plan.grade === 5 && x.grades.includes(4)));
    const opt = id => h("option", { value: id }, byId(id).title);
    return h("li.kuStage", { "data-kind": s.kind || "own" },
      h("div.kuTop", {}, h("input", { type: "text", value: s.title, maxlength: "80", "aria-label": "Название этапа " + (i + 1), placeholder: "Название этапа", oninput: e => { s.title = e.target.value; save(); } }),
        h("label.kuMin", {}, h("input", { type: "number", min: "1", max: "90", value: String(s.minutes), "aria-label": "Минут на этап «" + name + "»", oninput: e => { s.minutes = Math.min(90, Math.max(0, Math.round(+e.target.value) || 0)); over.hidden = need <= s.minutes; $("#kuTime").textContent = timeText(); save(); } }), "мин")),
      area(s.text, "Что делаем: " + name, v => s.text = v),
      s.exercises.map(e => { const ex = byId(e.id); return h("div.kuEx", {}, exBody(ex, e.why), h("div.row", {}, link(ex), h("button.kuLink", { type: "button", "aria-label": "Убрать задание " + ex.title, onclick: () => { const back = snapshot(); s.exercises = s.exercises.filter(x => x !== e); if (!cur.extras.some(x => x.id === e.id) && e.why) cur.extras.unshift({ id: e.id, why: e.why }); save(); render(); toast("Задание убрано", back); } }, "Убрать"))); }),
      over,
      (s.ideas || []).map(d => h("p.kuIdea", {}, h("b", {}, "Без экрана: " + P.dot(d.title) + " "), d.text + " ", h("a", { href: d.url, target: "_blank", rel: "noopener" }, d.source))),
      h("div.kuTools", {}, h("button.up", { type: "button", disabled: i === 0, "aria-label": "Поднять этап «" + name + "»", onclick: () => move(-1) }, "↑"), h("button.down", { type: "button", disabled: i === list.length - 1, "aria-label": "Опустить этап «" + name + "»", onclick: () => move(1) }, "↓"),
        h("select", { "aria-label": "Добавить задание в этап «" + name + "»", onchange: e => { const id = e.target.value; if (!id) return; s.exercises.push({ id, why: (cur.extras.find(x => x.id === id) || {}).why || "" }); save(); render(); toast("Задание добавлено"); } }, h("option", { value: "" }, "+ Задание из каталога"), good.length > 0 && h("optgroup", { label: "Подходят к теме" }, good.map(x => opt(x.id))), h("optgroup", { label: "Остальные для этого класса" }, rest.map(x => opt(x.id)))),
        h("button.del", { type: "button", "aria-label": "Удалить этап «" + name + "»", onclick: () => { const back = snapshot(); list.splice(i, 1); save(); render(); toast("Этап удалён", back); } }, "Удалить")));
  }
  /* готовый урок карточками: что дети будут делать на каждом этапе */
  const KN = { hi: ["👋", "Начало"], wu: ["🔁", "Повторение"], ow: ["🔁", "Повторение"], rp: ["🔁", "Повторение"], nw: ["🆕", "Новые слова"], nt: ["📝", "Тетрадь"], ls: ["🎧", "Аудирование"], li: ["🎧", "Аудирование"], sp: ["🗣️", "Своя речь"], ck: ["✅", "Проверка"], lp: ["🎧", "Аудирование"], gr: ["📘", "Правило"], vx: ["✏️", "Слова"], gx: ["✏️", "Грамматика"], br: ["🤸", "Физкультминутка"], tk: ["💬", "Говорим"], gm: ["🎮", "Игра"], rd: ["📖", "Чтение"], wr: ["✍️", "Письмо"], rf: ["⭐", "Итог"] };
  const DEMO = 3;
  function lessonCards(p) {
    let L; try { L = UROK_LESSON.build(p.lesson, p.durationMinutes, p.level || "mixed"); } catch (e) { return null; }
    const by = Object.fromEntries(L.stages.map(s => [s.code, s])), acc = window.MG && MG.access(), pic = id => (window.KU_PICS || {})[id];
    const card = (st, i) => {
      const s = by[st.run] || {}, [ic, kind] = KN[s.kind] || ["📝", "Свой этап"], games = st.exercises.map(e => byId(e.id)).filter(Boolean), g = s.game || games[0], im = g && pic(g.id);
      const what = s.kind === "wu" ? "Слова прошлых уроков" : s.kind === "li" ? s.story.t : s.kind === "sp" ? s.say.replace(/___\.?/, "…") : s.kind === "ck" ? s.test.map(t => t.goal).join("; ") : s.ex ? FORM[s.ex.k] + " · " + tasks(s.ex) : /^n[wt]$/.test(s.kind) ? (s.part || L.words.map((_, k) => k)).map(k => L.words[k].en).join(", ") : s.kind === "gr" ? s.cards.map(c => UROK_GRAM[c].t).join("; ") : s.kind === "hi" ? "Цели урока" : s.kind === "rf" ? "Игра: дети устно подводят итог урока" : g ? g.title : (st.text || "").split(/(?<=\.)\s/)[0].slice(0, 90);
      return h("li.kuCard", { "data-kind": s.kind || "own" }, im ? h("img", { src: im, alt: "", loading: "lazy" }) : h("span.ic", { "aria-hidden": "true" }, ic),
        h("div", {}, h("span.k", {}, (i + 1) + " · " + kind + " · " + st.minutes + " мин", !acc && i < DEMO ? h("span.demo", {}, "в демо") : null), h("b", { lang: g && !s.ex && s.kind === "gm" ? "en" : null }, st.title || kind), what && h("p", {}, what)));
    };
    return h("div.kuCardsBox", {},
      h("div.kuCardsHead", {}, h("b", {}, "Урок: " + p.stages.length + " этапов"), h("span", {}, "Задания открываются по кнопке «Начать урок» и идут по порядку.")),
      h("ol.kuCards", {}, p.stages.map(card)),
      h("div.kuBar", {}, h("a.btn.honey", { href: lessonUrl(p), target: "_blank", rel: "noopener" }, acc ? "▶ Начать урок" : "▶ Начать урок 🔒"),
        !acc && h("a.btn.light", { href: lessonUrl(p) + "&demo=1", target: "_blank", rel: "noopener" }, "Посмотреть демо"),
        h("button.btn.light", { type: "button", onclick: lessonLink }, "Ссылка на урок"),
        h("a.btn.light", { href: "kabinet.html#igry" }, "+ Своё упражнение")),
      !acc && h("small", {}, "Демо бесплатно: первые " + DEMO + " этапа урока."));
  }
  function render() {
    const p = cur.plan, left = cur.extras.filter(x => !p.attachedExerciseIds.includes(x.id)).slice(0, 4), y = scrollY;
    out.replaceChildren(h("div.kuPlan.ym-hide-content", {},
      h("div.kuHead", {}, h("h2", { id: "kuTitle", tabindex: "-1" }, p.topic)),
      h("div.kuMeta", {}, h("span.chip", {}, p.grade + " класс"), h("span.chip", {}, p.durationMinutes + " минут"), modeName(p) ? h("span.chip.honey", {}, modeName(p)) : "", h("span.chip.sage", { id: "kuTime" }, timeText())),
      p.lesson && lessonCards(p),
      h("p.kuNote.draft", {}, "План — это черновик для преподавателя. Проверьте его перед занятием."),
      !p.topicId && h("p.kuNote.warn", {}, "Этой темы нет в программе конструктора. План составлен по вашим словам и грамматике, это не тема официальной программы."),
      cur.noMatch && h("p.kuNote.warn", { id: "kuNoMatch" }, h("b", {}, P.NO_MATCH + ". "), "Ниже план без заданий: в этапах есть приёмы из статей сайта. Можно выбрать другую тему или добавить задание вручную."),
      cur.focusMissing.length > 0 && h("p.kuNote.warn", {}, "Для «" + cur.focusMissing.join("», «") + "» в каталоге задания нет. Эту часть урока проведите без него."),
      h("div.kuBar", {}, h("button.btn", { type: "button", onclick: copy }, "Скопировать план"), h("button.btn.light", { type: "button", onclick: print }, "Распечатать"), h("button.kuLink", { type: "button", onclick: () => { const back = snapshot(); cur = null; store.del("ku.plan"); empty(); toast("План убран", back); } }, "Начать заново")),
      h("div.kuGoal", {}, h("label.t", { for: "kuObj" }, "Цель урока"), (() => { const a = area(p.objective, "Цель урока", v => p.objective = v); a.id = "kuObj"; return a; })(), h("small", {}, "Источник темы: " + (p.topicSource || "не указан"))),
      h("ol.kuStages", {}, p.stages.map(stageView)),
      h("button.btn.light", { type: "button", onclick: () => { p.stages.push({ id: "own-" + Date.now(), kind: "own", title: "Новый этап", minutes: 5, text: "", ideas: [], exercises: [] }); save(); render(); const li = out.querySelector(".kuStage:last-child input"); li.focus(); li.select(); } }, "+ Добавить этап"),
      left.length > 0 && h("div.kuExtra", {}, h("h3", {}, "Ещё подходит к теме"), h("small", {}, "В план не вошло. Добавить можно в любом этапе через список «+ Задание из каталога»."), left.map(x => { const ex = byId(x.id); return h("div.kuEx", {}, h("h4", { lang: /^[A-Z]/.test(ex.title) ? "en" : null }, ex.title), chips(ex), h("p", {}, h("b", {}, "Почему подходит: "), x.why), h("p", {}, h("b", {}, "Источник: "), ex.source), h("div.row", {}, link(ex))); }))));
    /* у готового урока подробный план свёрнут: сначала видно сами задания */
    if (p.lesson) {
      const box = out.querySelector(".kuPlan"), first = box.querySelector(".kuCardsBox"), d = h("details.kuMore", { open: store.get("ku.more") ? true : null, ontoggle: e => { store.set("ku.more", e.target.open); e.target.querySelectorAll("textarea").forEach(grow); } }, h("summary", {}, "Подробный план: изменить этапы, скопировать, распечатать"));
      let n = first.nextSibling; while (n) { const nx = n.nextSibling; d.append(n); n = nx; } box.append(d);
    }
    out.querySelectorAll("textarea").forEach(grow); scrollTo({ top: y, behavior: "instant" });
  }
  const empty = () => out.replaceChildren(h("div.kuEmpty", {}, dragon("d_joy"), h("b", {}, "Здесь появится план урока"), h("p", {}, "Выберите класс и тему. План можно будет изменить, скопировать и распечатать."), h("button.kuLink", { type: "button", onclick: example }, "Посмотреть готовый пример")));
  const snapshot = () => { const s = JSON.stringify(cur); return () => { cur = JSON.parse(s); save(); render(); }; };
  let tt; function toast(text, undo) { document.querySelectorAll(".kuToast").forEach(x => x.remove()); clearTimeout(tt); const t = h("div.kuToast", { role: "status" }, h("span", {}, text), undo && h("button", { type: "button", onclick: () => { t.remove(); undo(); } }, "Вернуть")); document.body.append(t); tt = setTimeout(() => t.remove(), undo ? 8000 : 3000); }

  /* ---------- копия и печать ---------- */
  function asText() {
    const p = cur.plan, L = ["ЧЕРНОВИК ПЛАНА УРОКА", p.topic, p.grade + " класс, " + p.durationMinutes + " минут" + (modeName(p) ? " (" + modeName(p) + ")" : ""), "", "Цель урока: " + p.objective, ""];
    if (cur.noMatch && !p.attachedExerciseIds.length) L.push(P.NO_MATCH + ".", "");
    p.stages.forEach((s, i) => { L.push((i + 1) + ". " + (s.title || "Этап") + " — " + s.minutes + " мин"); if (s.text) L.push(s.text); s.exercises.forEach(e => { const ex = byId(e.id); L.push("Задание: " + ex.title + " (" + P.TYPES[ex.type] + ", " + P.minutes(ex) + (P.paid(ex) ? ", платно" : "") + ")", SITE + ex.url, ...(e.why ? [e.why] : [])); }); (s.ideas || []).forEach(d => L.push("Без экрана: " + P.dot(d.title) + " " + d.text + " " + SITE + d.url)); L.push(""); });
    if (p.lesson) L.push("Провести урок: " + SITE + lessonUrl(p), "");
    L.push("План — это черновик для преподавателя. Проверьте его перед занятием."); return L.join("\n");
  }
  async function copy() {
    const text = asText();
    try { await navigator.clipboard.writeText(text); } catch (e) { const t = h("textarea", { style: "position:fixed;opacity:0" }, text); document.body.append(t); t.select(); const ok = document.execCommand("copy"); t.remove(); if (!ok) return toast("Не удалось скопировать. Попробуйте «Распечатать»"); }
    toast("План скопирован");
  }
  function sheet() {
    if (!cur) return; const p = cur.plan;
    $("#kuPrint").replaceChildren(h("h1", {}, p.topic), h("p.m", {}, "Черновик плана урока · " + p.grade + " класс · " + p.durationMinutes + " минут" + (modeName(p) ? " · " + modeName(p) : "")), h("p", {}, h("b", {}, "Цель урока: "), p.objective), cur.noMatch && !p.attachedExerciseIds.length ? h("p", {}, P.NO_MATCH + ".") : "",
      ...p.stages.map((s, i) => h("section", {}, h("h2", {}, (i + 1) + ". " + (s.title || "Этап") + " — " + s.minutes + " мин"), h("p", { style: "white-space:pre-wrap" }, s.text), s.exercises.map(e => { const ex = byId(e.id); return h("div.e", {}, h("p", {}, h("b", {}, ex.title), " (" + P.TYPES[ex.type] + ", " + P.minutes(ex) + (P.paid(ex) ? ", платно" : "") + ")"), h("p", {}, SITE + ex.url), e.why && h("p.m", {}, e.why)); }), (s.ideas || []).map(d => h("p.m", {}, "Без экрана: " + P.dot(d.title) + " " + d.text)))),
      h("p.m", {}, "План — это черновик для преподавателя. Проверьте его перед занятием. mariagames.ru"));
  }
  function print() { sheet(); window.print(); }
  addEventListener("beforeprint", sheet);

  /* ---------- программа: просмотр, правка, импорт ---------- */
  const prog = $("#kuProg");
  const setTopics = (list, mine) => { topics = list; own = mine; mine ? store.set("ku.topics", list) : store.del("ku.topics"); fillTopics(form.topic.value); progView(); };
  function progView(edit) {
    const f = (label, name, val, wide) => h(wide ? "div.wide" : "div", {}, h("label.t", { for: "pe-" + name }, label), h("input", { type: "text", id: "pe-" + name, value: val || "", maxlength: "1500" }));
    const row = t => h("li", {}, h("span", {}, h("b", {}, t.title), h("small", {}, t.grade + " класс · " + t.source)), h("span", {}, h("button.kuLink", { type: "button", "aria-label": "Изменить тему " + t.title, onclick: () => progView(t) }, "Изменить"), h("button.kuLink", { type: "button", "aria-label": "Удалить тему " + t.title, onclick: () => { const old = topics, was = own; if (topics.length < 2) return toast("В программе должна остаться хотя бы одна тема"); setTopics(topics.filter(x => x !== t), true); toast("Тема удалена", () => setTopics(old, was)); } }, "Удалить")));
    const editor = edit && h("form.kuEdit", { onsubmit: e => {
      e.preventDefault(); const v = n => $("#pe-" + n).value.trim(), g = +v("grade"); if (!v("title") || !(g >= 1 && g <= 11)) return toast("Нужны название и класс числом");
      const t = { id: edit.id || "own-" + Date.now(), grade: g, title: v("title"), vocabulary: words(v("vocabulary")), grammar: words(v("grammar")), source: v("source") || "Программа преподавателя", notes: v("notes") };
      setTopics(cleanTopics(edit.id ? topics.map(x => x.id === edit.id ? t : x) : [...topics, t]), true); toast("Тема сохранена в этом браузере");
    } }, f("Тема", "title", edit.title), f("Класс", "grade", String(edit.grade || grade() || 2)), f("Слова через запятую", "vocabulary", (edit.vocabulary || []).join(", "), true), f("Грамматика через запятую", "grammar", (edit.grammar || []).join(", "), true), f("Источник (учебник, страница, документ)", "source", edit.source), f("Образец фразы (необязательно)", "notes", edit.notes),
      h("div.wide.kuBar", {}, h("button.btn", {}, "Сохранить тему"), h("button.kuLink", { type: "button", onclick: () => progView() }, "Отмена")));
    const file = h("input", { type: "file", accept: ".json,application/json", hidden: true, onchange: async e => { const x = e.target.files[0]; if (!x) return; try { const d = JSON.parse(await x.text()), list = cleanTopics(Array.isArray(d) ? d : d.topics); if (!list) throw 0; const old = topics, was = own; setTopics(list, true); toast("Загружено тем: " + list.length, () => setTopics(old, was)); } catch (er) { toast("Файл не подошёл: нужен JSON со списком тем"); } } });
    prog.replaceChildren(...[h("p", {}, own ? "Сейчас используется ваша программа. Она хранится только в этом браузере." : "Сейчас загружены " + topics.length + " тем: модули и подтемы Spotlight 2–4, как в банке заданий, и новогодние уроки. Порядок тем сверяйте со своим изданием учебника."),
      h("div.kuBar", {}, h("button.btn", { type: "button", onclick: () => progView({}) }, "+ Добавить тему"), h("button.btn.light", { type: "button", onclick: () => file.click() }, "Загрузить файл"), h("button.btn.light", { type: "button", onclick: () => { const a = h("a", { href: URL.createObjectURL(new Blob([JSON.stringify({ topics }, null, 2)], { type: "application/json" })), download: "programma.json" }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); } }, "Скачать файл"), own && h("button.kuLink", { type: "button", onclick: () => { const old = topics; setTopics(KU_TOPICS, false); toast("Возвращены демо-темы", () => setTopics(old, true)); } }, "Вернуть демо-темы")), file, editor, h("ul", {}, topics.map(row))].filter(Boolean));
    if (edit) $("#pe-title").focus();
  }

  function example() { form.querySelector('[name=grade][value="2"]').checked = true; const ex = KU_TOPICS.some(x => x.id === "u2-0-3") ? "u2-0-3" : "g2-family"; fillTopics(ex); form.duration.value = "40"; form.focus.value = ""; form.revision.checked = true; form.querySelector('[name=level][value="mixed"]').checked = true; const t = KU_TOPICS.find(x => x.id === ex); return compose({ req: { grade: 2, durationMinutes: 40, focus: "", level: "mixed", revision: true }, topic: t }, KU_PROVIDER.demo); }

  form.addEventListener("submit", e => { e.preventDefault(); compose(read()); });
  form.addEventListener("change", e => { fail(""); if (e.target.name === "grade") fillTopics(); if (e.target.name === "topic") topicInfo(); });
  $("#kuGram").append(...P.KNOWN.map(g => h("option", { value: g })));
  if (KU_PROVIDER.config.aiEndpoint) $("#kuModeBox").replaceChildren(h("b", {}, "Подключён ИИ."), " План составляет модель, а задания проверяются по каталогу.");
  fillTopics(); progView();
  const old = store.get("ku.plan");
  /* переход с главной: ?klass=2&tema=g2-family; адрес очищаем, чтобы обновление страницы не стёрло правки */
  const arg = new URLSearchParams(location.search), tema = (window.KU_ALIAS || {})[arg.get("tema")] || arg.get("tema"), asked = topics.find(t => t.id === tema && String(t.grade) === arg.get("klass")) || null, demoPlan = arg.get("primer") === "1";
  if (location.search) history.replaceState(null, "", location.pathname + location.hash);
  if (demoPlan || asked) {
    const back = old && old.plan ? () => { cur = old; save(); render(); } : null;
    let job; if (demoPlan) job = example(); else { form.querySelector('[name=grade][value="' + asked.grade + '"]').checked = true; fillTopics(asked.id); job = compose(read()); }
    if (back) job.then(() => toast("Прежний план заменён новым", back));
  } else { try { if (!old || !old.plan.stages.every(s => s.exercises.every(e => byId(e.id)))) throw 0; cur = old; render(); } catch (e) { cur = null; empty(); } }
})();
