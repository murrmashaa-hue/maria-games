/* Как собирается проходной урок. Работает в браузере (urok.html, конструктор) и в Node (проверки).
   Порядок этапов — по методике урока иностранного языка в начальной школе:
   приветствие и цели → разминка (повторяем прошлый урок) → новые слова: показ, слушание, тренировка →
   физкультминутка → грамматика: примеры, «что заметил?», правило → тренировка от узнавания к своей речи →
   разговор в парах → игра → чтение → письмо → рефлексия и домашнее задание.
   Нужны: bank/core.js, bank/k2–k4.js, urok/grammar.js, urok/data.js, konstruktor/catalog.js. */
(function (root) {
  const B = () => root.BANK, U = () => root.UROK, CAT = () => root.KU_CATALOG || [];
  const NAME = { hi: "Hello! Цели урока", wu: "Разминка", nw: "Новые слова", ls: "Послушай и выбери", vx: "Тренируем слова", br: "Физкультминутка", gr: "Грамматика", gx: "Тренируем грамматику", lp: "Послушай фразу", rp: "Повторяем пройденное", tk: "Говорим в парах", gm: "Игра", rd: "Чтение", wr: "Письмо", rf: "Итог урока" };
  /* на сколько минут рассчитан этап */
  const EXMIN = { M: 2, S: 2, Q: 2, C: 2.5, A: 2, L: 2.5, X: 2.5, O: 3, G: 3, W: 3.5, R: 5 };
  const LEVEL = { M: 1, S: 1, Q: 1, A: 1, C: 2, L: 3, X: 3, O: 3, G: 4, W: 5, R: 2 };
  const order = () => { const o = []; [2, 3, 4].forEach(g => B()[g] && B()[g].mods.forEach((m, a) => m.subs.forEach((s, b) => o.push({ id: `${g}-${a}-${b + 1}`, g, a, b, s, m })))); return o; };
  const find = id => order().find(x => x.id === id);
  const words = u => (u.words ? u.words.split(/,\s*(?=[^а-яё\s])/i) : []).map(x => { const m = x.trim().match(/^([^@=]+)(?:@([^=]+))?(?:=(.+))?$/); return { en: m[1].trim(), pic: m[2] ? m[2].trim() : "", ru: m[3] ? m[3].trim() : "" }; });
  const tok = p => p ? (p[0] === "{" ? p : `{${p}}`) : "";
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* короткая версия упражнения для разминки */
  function short(e) {
    if (!e || e.k === "G" || e.k === "R") return null; const c = JSON.parse(JSON.stringify(e));
    if (c.items) c.items = c.items.slice(0, c.k === "Q" ? 8 : 4);
    if (c.k === "S") Object.keys(c.groups).forEach(k => c.groups[k] = c.groups[k].slice(0, 2));
    c.t = "Вспомним прошлый урок: " + e.t; return c;
  }
  /* «Послушай и выбери»: слово → картинка (или слово, если картинок мало) */
  function listen(u) {
    const w = words(u), pics = w.filter(x => x.pic), use = pics.length >= 3 ? pics : w;
    if (use.length < 3) return null;
    const items = mix(use).slice(0, 6).map(x => { const other = mix(use.filter(y => y !== x)).slice(0, 2); return [x.en, ...[x, ...other].map(y => pics.length >= 3 ? tok(y.pic) : y.en)].join("|"); });
    return { k: "A", t: "Послушай и выбери", how: pics.length >= 3 ? "Послушай слово и нажми на нужную картинку." : "Послушай слово и выбери, как оно пишется.", items };
  }
  /* «Послушай фразу»: фраза из «Собери фразу» → выбери, какую ты услышал */
  function listenPhrase(s) {
    const o = s.p.filter(e => e.k === "O").flatMap(e => e.items).filter(x => x.split(" ").length > 2);
    if (o.length < 3) return null;
    return { k: "A", t: "Послушай и выбери фразу", how: "Послушай фразу и выбери, какую ты услышал.", items: mix(o).slice(0, 4).map(x => [x, x, ...mix(o.filter(y => y !== x)).slice(0, 2)].join("|")) };
  }
  const minOf = e => e.k === "M" || e.k === "S" || e.k === "Q" || e.k === "G" || e.k === "R" ? EXMIN[e.k] : Math.min(4, Math.max(2, (e.items || []).length * .45));
  const game = id => CAT().find(c => c.id === id);

  /* собрать урок: id «3-1-2», dur — минуты, level — support | mixed | confident */
  function build(id, dur = 40, level = "mixed") {
    const all = order(), k = all.findIndex(x => x.id === id); if (k < 0) return null;
    const { g, a, b, s, m } = all[k], u = U()[id] || { can: [], words: "", gram: [], ex: [], talk: [], v: "" }, st = [];
    const add = (code, min, extra) => st.push(Object.assign({ code, kind: code.replace(/\d+$/, ""), title: NAME[code.replace(/\d+$/, "")], min }, extra || {}));
    const voc = (u.v || "").split("").map(i => +i - 1), ex = [...s.p.map((e, i) => ({ e, i, v: voc.includes(i) })), ...(s.p2 || []).map((e, j) => ({ e, i: s.p.length + 2 + j, v: false }))], byLevel = (x, y) => LEVEL[x.e.k] - LEVEL[y.e.k] || x.i - y.i;
    const W = words(u), prev = all[k - 1];
    add("hi", 2);
    if (prev) { const pu = U()[prev.id] || {}, pv = (pu.v || "").split("").map(i => +i - 1), cand = [...pv, 0, 1, 2, 3].map(i => short(prev.s.p[i])).find(Boolean); if (cand) add("wu", 3, { ex: cand, from: prev.id, fromName: prev.s.t }); }
    if (W.length) { add("nw", Math.min(6, 2 + W.length * .3)); const l = listen(u); if (l) add("ls", 2, { ex: l }); }
    ex.filter(x => x.v).sort(byLevel).forEach((x, i) => add("vx" + (i + 1), minOf(x.e), { ex: x.e, n: x.i + 1 }));
    const gx = ex.filter(x => !x.v).sort(byLevel), brk = () => add("br", 2);
    if (W.length) brk();
    if (u.gram && u.gram.length) add("gr", u.gram.length > 1 ? 7 : 5, { cards: u.gram, rev: !!u.rev });
    gx.forEach((x, i) => { add("gx" + (i + 1), minOf(x.e), { ex: x.e, n: x.i + 1 }); if (!W.length && i === 0) brk(); });
    const lp = listenPhrase(s); if (lp) add("lp", 2, { ex: lp });
    if (dur >= 60 && all[k - 2]) { const o = all[k - 2], ou = U()[o.id] || {}, r = [1, 2, 3, 0].map(i => short(o.s.p[i])).find(Boolean); if (r) add("rp", 3, { ex: Object.assign(r, { t: "Повторяем: " + r.t.replace(/^Вспомним прошлый урок: /, "") }), from: o.id, fromName: o.s.t }); }
    if (u.talk && u.talk.length > 1) add("tk", 3);
    const gms = (s.games || []).filter(x => !/dragon-race|pop-the-balloons/.test(x) || s.games.length === 1 || x === s.games[0]).map(game).filter(Boolean);
    if (gms[0]) add("gm", dur >= 60 ? 8 : 5, { game: gms[0] });
    add("rd", 5, { ex: s.r, n: s.p.length + 1 });
    add("wr", 4, { ex: s.wr, n: s.p.length + 2 });
    if (dur >= 60 && gms[1]) add("gm2", 6, { game: gms[1] });
    add("rf", 2);
    /* укладываемся во время: лишнее уходит в домашнее задание */
    const total = () => st.reduce((n, x) => n + x.min, 0), home = [], cut = [];
    const drop = code => { const i = st.findIndex(x => x.code === code); if (i < 0) return false; const [x] = st.splice(i, 1); cut.push(x); if ((x.ex && x.n) || x.game) home.push(x); return true; };
    const plan = [...(level === "support" ? st.filter(x => /^gx/.test(x.code) && x.ex.k === "X").map(x => x.code) : []), "rp", "rd", "gm2", "lp", "wr", "gm", st.filter(x => /^gx/.test(x.code)).slice(2).map(x => x.code).pop(), st.filter(x => /^vx/.test(x.code)).slice(1).map(x => x.code).pop(), "wu"].filter(Boolean);
    for (const c of plan) { if (total() <= dur + 1) break; drop(c); }
    st.forEach(x => x.min = Math.round(x.min));
    return { id, grade: g, mod: a, sub: b, book: B()[g].book, modName: m.n, modEn: m.en, title: s.t, words: W, can: u.can || [], talk: u.talk || [], cards: u.gram || [], over: u.over || {}, ex: u.ex || [], abc: !!u.abc, dur, level, stages: st, homework: home, cut, total: st.reduce((n, x) => n + x.min, 0) };
  }
  root.UROK_LESSON = { build, order, find, words, NAME };
})(typeof window !== "undefined" ? window : globalThis);
