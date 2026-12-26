/* Как собирается проходной урок. Работает в браузере (urok.html, конструктор) и в Node (проверки).
   Порядок этапов — по методике урока иностранного языка в начальной школе:
   приветствие и цели → разминка (повторяем прошлый урок) → новые слова: показ, запись в тетрадь, слушание, тренировка →
   физкультминутка → грамматика: примеры, «что заметил?», правило → тренировка от узнавания к своей речи →
   разговор в парах → игра → чтение → письмо → рефлексия и домашнее задание.
   Нужны: bank/core.js, bank/k2–k5.js, urok/grammar.js, urok/data.js, urok/data5.js, konstruktor/catalog.js. */
(function (root) {
  const B = () => root.BANK, U = () => root.UROK, CAT = () => root.KU_CATALOG || [];
  const NAME = { hi: "Hello! Цели урока", wu: "Разминка", nw: "Новые слова", ls: "Послушай и выбери", nt: "Пишем в тетради", ow: "Вспомним слова", vx: "Тренируем слова", br: "Физкультминутка", gr: "Грамматика", gx: "Тренируем грамматику", lp: "Послушай фразу", rp: "Повторяем пройденное", tk: "Говорим в парах", gm: "Игра", rd: "Чтение", wr: "Письмо", rf: "Итог урока" };
  /* на сколько минут рассчитан этап */
  const EXMIN = { M: 2, S: 2, Q: 2, C: 2.5, A: 2, L: 2.5, X: 2.5, O: 3, G: 3, W: 3.5, R: 5 };
  const LEVEL = { M: 1, S: 1, Q: 1, A: 1, C: 2, L: 3, X: 3, O: 3, G: 4, W: 5, R: 2 };
  const order = () => { const o = []; [2, 3, 4, 5].forEach(g => B()[g] && B()[g].mods.forEach((m, a) => m.subs.forEach((s, b) => o.push({ id: `${g}-${a}-${b + 1}`, g, a, b, s, m })))); return o; };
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
  /* «Послушай и выбери»: слова этой порции → картинка (или написание, если картинок мало).
     Неверные варианты — из этой порции, а если в ней меньше трёх слов, то из уже введённых слов урока. */
  function listen(part, known) {
    const pool = part.length >= 3 ? part : known, pics = pool.filter(x => x.pic), byPic = pics.length >= 3, use = byPic ? pics : pool;
    const aim = part.filter(x => use.includes(x)); if (use.length < 3 || !aim.length) return null;
    const items = mix(aim).slice(0, 6).map(x => { const other = mix(use.filter(y => y !== x)).slice(0, 2); return [x.en, ...[x, ...other].map(y => byPic ? tok(y.pic) : y.en)].join("|"); });
    const pics_ = byPic;
    return { k: "A", t: "Послушай и выбери", how: pics_ ? "Послушай слово и нажми на нужную картинку." : "Послушай слово и выбери, как оно пишется.", items };
  }
  /* «Послушай фразу»: фраза из «Собери фразу» → выбери, какую ты услышал */
  function listenPhrase(s) {
    const o = s.p.filter(e => e.k === "O").flatMap(e => e.items).filter(x => x.split(" ").length > 2);
    if (o.length < 3) return null;
    return { k: "A", t: "Послушай и выбери фразу", how: "Послушай фразу и выбери, какую ты услышал.", items: mix(o).slice(0, 4).map(x => [x, x, ...mix(o.filter(y => y !== x)).slice(0, 2)].join("|")) };
  }
  /* Слова, которые дети уже встречали: были в прошлых уроках (кроме урока-алфавита, где слова только примеры к буквам)
     или прямо отмечены в данных как повторение (known). Их не вводим заново, а вспоминаем. */
  const base = w => w.toLowerCase().replace(/^(a|an|the) /, "");
  function known(id, u) {
    const out = new Set((u.known || "").split(",").map(x => base(x.trim())).filter(Boolean));
    for (const o of order()) { if (o.id === id) break; const pu = U()[o.id]; if (pu && !pu.abc) words(pu).forEach(w => out.add(base(w.en))); }
    return out;
  }
  /* разбить n слов на порции не больше 5, по возможности поровну */
  const chunks = n => { const k = Math.ceil(n / 5), out = []; let i = 0; for (let c = 0; c < k; c++) { const m = Math.floor(n / k) + (c < n % k ? 1 : 0); out.push(Array.from({ length: m }, (_, j) => i + j)); i += m; } return out; };
  const minOf = e => e.k === "M" || e.k === "S" || e.k === "Q" || e.k === "G" || e.k === "R" ? EXMIN[e.k] : Math.min(4, Math.max(2, (e.items || []).length * .45));
  const game = id => CAT().find(c => c.id === id);

  /* собрать урок: id «3-1-2», dur — минуты, level — support | mixed | confident */
  function build(id, dur = 40, level = "mixed") {
    const all = order(), k = all.findIndex(x => x.id === id); if (k < 0) return null;
    const { g, a, b, s, m } = all[k], u = U()[id] || { can: [], words: "", gram: [], ex: [], talk: [], v: "" }, st = [];
    const add = (code, min, extra) => st.push(Object.assign({ code, kind: code.replace(/\d+$/, ""), title: NAME[code.replace(/\d+$/, "")], min: Math.max(1, Math.round(min)) }, extra || {}));
    const voc = (u.v || "").split("").map(i => +i - 1), ex = [...s.p.map((e, i) => ({ e, i, v: voc.includes(i) })), ...(s.p2 || []).map((e, j) => ({ e, i: s.p.length + 2 + j, v: false }))], byLevel = (x, y) => LEVEL[x.e.k] - LEVEL[y.e.k] || x.i - y.i;
    const W = words(u), prev = all[k - 1], OLD = known(id, u), fresh = W.filter(w => !OLD.has(base(w.en))), old = W.filter(w => OLD.has(base(w.en)));
    add("hi", 2);
    if (prev) { const pu = U()[prev.id] || {}, pv = (pu.v || "").split("").map(i => +i - 1), cand = [...pv, 0, 1, 2, 3].map(i => short(prev.s.p[i])).find(Boolean); if (cand) add("wu", 3, { ex: cand, from: prev.id, fromName: prev.s.t }); }
    /* Новые слова — порциями не больше 5 (6 → 3+3, 8 → 4+4, 11 → 4+4+3).
       Каждое слово вводится по базовому циклу MPF: значение → звучание → написание.
       После каждой порции — короткое аудирование только на эти слова. */
    if (old.length) add("ow", 1 + old.length * .25, { part: old.map(w => W.indexOf(w)) });
    const parts = chunks(fresh.length).map(ix => ix.map(i => W.indexOf(fresh[i]))), many = parts.length > 1;
    parts.forEach((ix, c) => {
      const part = ix.map(i => W[i]), known = [...old, ...fresh.slice(0, fresh.indexOf(W[ix[ix.length - 1]]) + 1)];
      add("nw" + (c + 1), 1 + part.length * .5, { part: ix, title: NAME.nw + (many ? ` · часть ${c + 1} из ${parts.length}` : "") });
      /* все новые слова показаны: дети записывают их в тетрадь, одно слово — одна строчка */
      if (c === parts.length - 1) add("nt", Math.min(4, 1 + fresh.length * .35), { part: parts.flat() });
      const l = listen(part, known.length >= 3 ? known : W); if (l) add("ls" + (c + 1), many ? 1.5 : 2, { ex: l, title: NAME.ls + (many ? ` · часть ${c + 1}` : "") });
    });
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
    /* порядок, в котором этапы уходят в домашнее задание: сначала то, что можно сделать дома,
       потом лишние упражнения (по одному, с конца), игра, разминка; слова, правило и рефлексия остаются всегда */
    const last = (re, keep) => () => { const x = st.filter(s => re.test(s.code)); return x.length > keep ? x[x.length - 1].code : null; };
    const plan = [...(level === "support" ? st.filter(x => /^gx/.test(x.code) && x.ex.k === "X").map(x => x.code) : []), "rp", "rd", "gm2", "lp", "wr", last(/^gx/, 2), last(/^gx/, 2), last(/^vx/, 1), last(/^vx/, 1), "gm", "wu", last(/^gx/, 1), "tk", last(/^vx/, 0)];
    for (const c of plan) { if (total() <= dur + 1) break; const code = typeof c === "function" ? c() : c; if (code) drop(code); }
    st.forEach(x => x.min = Math.round(x.min));
    return { id, grade: g, mod: a, sub: b, book: B()[g].book, modName: m.n, modEn: m.en, title: s.t, words: W, can: u.can || [], talk: u.talk || [], cards: u.gram || [], over: u.over || {}, ex: u.ex || [], abc: !!u.abc, dur, level, stages: st, homework: home, cut, total: st.reduce((n, x) => n + x.min, 0) };
  }
  root.UROK_LESSON = { build, order, find, words, chunks, NAME };
})(typeof window !== "undefined" ? window : globalThis);
