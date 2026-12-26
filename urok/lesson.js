/* Как собирается проходной урок. Работает в браузере (urok.html, конструктор) и в Node (проверки).
   Порядок этапов — по методике урока иностранного языка в начальной школе:
   приветствие и цели → разминка (слова уроков, которые были 1, 3 и 7 занятий назад) → новые слова: показ, запись в тетрадь,
   слушание, тренировка каждого слова → физкультминутка → грамматика: примеры, «что заметил?», правило → тренировка →
   история на слух → своя фраза по образцу → разговор в парах → игра → чтение → письмо →
   проверь себя (сначала то, что не получилось, потом три задания по целям) → рефлексия и домашнее задание.
   Нужны: bank/core.js, bank/k2–k5.js, urok/grammar.js, urok/data.js, urok/data5.js, urok/speak.js, konstruktor/catalog.js. */
(function (root) {
  const B = () => root.BANK, U = () => root.UROK, CAT = () => root.KU_CATALOG || [];
  const NAME = { hi: "Hello! Цели урока", wu: "Вспомни слова", nw: "Новые слова", ls: "Послушай и выбери", nt: "Пишем в тетради", ow: "Вспомним слова", vx: "Тренируем слова", br: "Физкультминутка", gr: "Грамматика", gx: "Тренируем грамматику", lp: "Послушай фразу", rp: "Повторяем пройденное", tk: "Говорим в парах", li: "Послушай историю", sp: "Скажи свою фразу", ck: "Проверь себя", gm: "Игра", rd: "Чтение", wr: "Письмо", rf: "Итог урока" };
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
  /* картинка слова: из данных урока или из словаря urok/pics.js (рисует bank/player.js) */
  const art = (w, id) => w.pic ? tok(w.pic) : `{art:${id}/${w.en}}`;
  /* слова, которые на картинке легко спутать: вместе в варианты ответа не ставим */
  const NEAR = ["kind friendly funny clever", "house home flat room", "slim thin", "plump fat", "ski skate", "fair hair,dark hair", "sad bored angry tired scared", "big tall long", "small short little", "walk run", "talk laugh shout sing", "loud noisy", "cousin brother friend best friend", "uncle daddy", "aunt mummy", "prince king", "princess pretty", "parents family tree", "trip holiday plane", "price money", "shop buy go shopping", "bottle lemonade", "carton milk", "packet biscuit", "bar chocolate", "jar tin", "tin beans", "loaf bread", "strong heavy", "old new", "primary school,library,lesson", "eraser sharpener", "notebook notepad textbook dictionary", "strange same", "excited relaxed", "castle abroad", "park at the park", "yesterday last week last night", "boring tired", "hard work busy", "festival celebrate street parade fireworks", "celebrate dress up", "meal menu order", "sale cheap", "expensive cheap sale", "hero famous singer", "full name name", "caring sweet", "naughty noisy", "wake up get dressed", "garage park", "upstairs downstairs", "inside outside", "same together", "gift exchange", "sweet cookies", "thick fur", "feathers wings", "warm summer", "freezing winter snow", "climb crawl", "music holiday", "sea sail boat", "toy doll", "language spell", "choose count", "hunt hide dangerous", "tomato lemon", "hotel ticket"];
  /* по картинке не угадать: в разминку и проверку не берём */
  const VAGUE = /^(then|after that|finally|very|want|yes|no|name|room|strange|same|together|choose|spell|count|last week|last night|language|same|free|hard work|abroad|corner|plot|hero|quiet|rules|price|pence|kilo)$/i;
  const near = (a, b) => { a = base(a.en); b = base(b.en); return a === b || a.includes(b) || b.includes(a) || NEAR.some(x => { const y = " " + x.replace(/,/g, " ") + " "; return y.includes(" " + a + " ") && y.includes(" " + b + " "); }); };
  const others = (w, pool, n, id) => { const p = mix(pool.filter(y => y !== w && art(y, id) !== art(w, id))), good = p.filter(y => !near(w, y)); return [...good, ...p.filter(y => near(w, y))].slice(0, n); };
  /* «Послушай и выбери»: все новые слова урока, слово → картинка */
  function listen(part, pool, id) {
    if (pool.length < 3) return null;
    const items = mix(part).slice(0, 8).map(x => [x.en, ...[x, ...others(x, pool, 2, id)].map(y => art(y, id))].join("|"));
    return { k: "A", t: "Послушай и выбери", how: "Послушай слово и нажми на нужную картинку.", items };
  }
  /* картинка → слово */
  const name = (part, pool, id) => part.map(x => [art(x, id), x.en, ...others(x, pool, 2, id).map(y => y.en)].join("|"));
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

  /* что сказано или спрошено на этапах: по этому тексту видно, каких новых слов ещё не было в тренировке */
  const flat = x => " " + JSON.stringify(x).toLowerCase().replace(/[^a-z0-9а-яё{}\/@’']+/g, " ") + " ";
  const met = (w, t) => { const e = base(w.en).replace(/s$/, ""); return new RegExp("[ {/@]" + e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(s|es)?[ }@’']").test(t) || !!w.pic && !/^\{#/.test(w.pic) && t.includes(tok(w.pic).toLowerCase()); };
  /* домашнее задание: одно-два обязательных (письмо и тренировка), остальное по желанию */
  function split(list, weak = []) {
    const uniq = [...new Map([...weak, ...list].map(x => [x.code, x])).values()], wr = uniq.find(x => x.kind === "wr"), first = weak.find(x => x.n) || uniq.find(x => /^(vx|gx)$/.test(x.kind) && x.n) || uniq.find(x => x.kind === "rd"), must = [first, wr].filter(Boolean);
    return { must, more: uniq.filter(x => !must.includes(x)) };
  }

  /* собрать урок: id «3-1-2», dur — минуты, level — support | mixed | confident; pick — коды этапов, которые оставил преподаватель */
  function build(id, dur = 40, level = "mixed", pick) {
    const all = order(), k = all.findIndex(x => x.id === id); if (k < 0) return null;
    const { g, a, b, s, m } = all[k], u = U()[id] || { can: [], words: "", gram: [], ex: [], talk: [], v: "" }, st = [];
    const add = (code, min, extra) => st.push(Object.assign({ code, kind: code.replace(/\d+$/, ""), title: NAME[code.replace(/\d+$/, "")], min: Math.max(1, Math.round(min)) }, extra || {}));
    const voc = (u.v || "").split("").map(i => +i - 1), ex = [...s.p.map((e, i) => ({ e, i, v: voc.includes(i) })), ...(s.p2 || []).map((e, j) => ({ e, i: s.p.length + 2 + j, v: false }))], byLevel = (x, y) => LEVEL[x.e.k] - LEVEL[y.e.k] || x.i - y.i;
    const W = words(u), prev = all[k - 1], OLD = known(id, u), fresh = W.filter(w => !OLD.has(base(w.en))), old = W.filter(w => OLD.has(base(w.en)));
    add("hi", 1);
    /* разминка: новые слова уроков, которые были 1, 3 и 7 занятий назад (урок без новых слов пропускаем) */
    const back = [], used = new Set(W.map(w => base(w.en))), seen = new Set();
    [[1, 3], [3, 3], [7, 2]].forEach(([d, n]) => { for (let j = k - d; j >= 0; j--) { const o = all[j], pu = U()[o.id]; if (seen.has(j) || !pu || pu.abc) continue; const kn = known(o.id, pu), ws = words(pu).filter(w => !kn.has(base(w.en)) && !VAGUE.test(w.en) && !used.has(base(w.en))); if (!ws.length) continue; seen.add(j); mix(ws).slice(0, n).forEach(w => { used.add(base(w.en)); back.push(Object.assign({ id: o.id }, w)); }); break; } });
    if (back.length > 1) add("wu", 3, { recall: mix(back), from: [...seen].map(j => all[j].s.t) });
    /* Новые слова — порциями не больше 5 (6 → 3+3, 8 → 4+4, 11 → 4+4+3).
       Каждое слово вводится по базовому циклу MPF: значение → звучание → написание.
       Слушаем и тренируем сразу все слова, после записи в тетрадь. */
    if (old.length) add("ow", 1 + old.length * .25, { part: old.map(w => W.indexOf(w)) });
    const parts = chunks(fresh.length).map(ix => ix.map(i => W.indexOf(fresh[i]))), many = parts.length > 1;
    parts.forEach((ix, c) => {
      const part = ix.map(i => W[i]);
      add("nw" + (c + 1), .5 + part.length * .5, { part: ix, title: NAME.nw + (many ? ` · часть ${c + 1} из ${parts.length}` : "") });
      /* все новые слова показаны: дети записывают их в тетрадь, одно слово — одна строчка */
      if (c === parts.length - 1) add("nt", Math.min(4, 1 + fresh.length * .35), { part: parts.flat() });
    });
    const heard = fresh.length && listen(fresh, W, id); if (heard) add("ls1", 2, { ex: heard });
    if (fresh.length) add("vx0", 2, { ex: null, title: "Тренируем все новые слова" });
    ex.filter(x => x.v).sort(byLevel).forEach((x, i) => add("vx" + (i + 1), minOf(x.e), { ex: x.e, n: x.i + 1 }));
    const gx = ex.filter(x => !x.v).sort(byLevel), brk = () => add("br", 2);
    if (W.length) brk();
    if (u.gram && u.gram.length) add("gr", u.gram.length > 1 ? 7 : 5, { cards: u.gram, rev: !!u.rev });
    gx.forEach((x, i) => { add("gx" + (i + 1), minOf(x.e), { ex: x.e, n: x.i + 1 }); if (!W.length && i === 0) brk(); });
    const Z = (root.UROK_SPEAK || {})[id], frame = Z && Z[0].split("|");
    if (Z) add("li", 2, { story: { t: Z[1], text: Z[2] }, ex: { k: "C", t: Z[1], how: "Послушай историю и ответь на вопросы.", items: Z.slice(3) } });
    else { const lp = listenPhrase(s); if (lp) add("lp", 2, { ex: lp }); }
    if (dur >= 60 && all[k - 2]) { const o = all[k - 2], ou = U()[o.id] || {}, r = [1, 2, 3, 0].map(i => short(o.s.p[i])).find(Boolean); if (r) add("rp", 3, { ex: Object.assign(r, { t: "Повторяем: " + r.t.replace(/^Вспомним прошлый урок: /, "") }), from: o.id, fromName: o.s.t }); }
    if (frame) add("sp", 3, { ask: frame[0], say: frame[1], cards: frame[2].split(";") });
    if (u.talk && u.talk.length > 1) add("tk", frame && dur < 45 ? 2 : 3);
    const gms = (s.games || []).filter(x => !/dragon-race|pop-the-balloons/.test(x) || s.games.length === 1 || x === s.games[0]).map(game).filter(Boolean);
    if (gms[0]) add("gm", dur >= 60 ? 8 : 5, { game: gms[0] });
    /* на уроке — весь текст и первые вопросы, все вопросы есть в банке заданий */
    add("rd", dur >= 60 ? 5 : 3, { ex: dur >= 60 ? s.r : Object.assign({}, s.r, { items: s.r.items.slice(0, 3) }), n: s.p.length + 1 });
    add("wr", 4, { ex: s.wr, n: s.p.length + 2 });
    if (dur >= 60 && gms[1]) add("gm2", 6, { game: gms[1] });
    /* проверка по целям: слово, правило, своя фраза — по одному заданию без подсказок */
    const test = [], tw = fresh.length > 2 ? fresh : W.length > 2 ? W : [];
    if (tw.length) test.push({ goal: "Новые слова", ex: { k: "C", t: "Слово", how: "Как это по-английски?", items: name(mix(tw).sort((x, y) => VAGUE.test(x.en) - VAGUE.test(y.en)).slice(0, 1), tw, id) } });
    const tgx = [...gx].reverse(), tg = ["O", "C"].map(q => tgx.find(x => x.e.k === q && x.e.items.length)).find(Boolean) || ex.find(x => x.e.k === "O") || ex.find(x => x.e.k === "C");
    if (tg) test.push({ goal: u.gram && u.gram.length && root.UROK_GRAM ? root.UROK_GRAM[u.gram[0]].t : "Фраза", ex: Object.assign({}, tg.e, { items: mix(tg.e.items).slice(0, 1) }) });
    if (frame) test.push({ goal: "Своя фраза", ask: frame[0], say: frame[1], card: mix(frame[2].split(";"))[0] });
    if (test.length) add("ck", 3, { test });
    add("rf", 2);
    /* новые слова, которых нет в оставшейся тренировке, собираем в отдельное упражнение */
    const auto = keep => {
      const v = st.find(x => x.code === "vx0"); if (!v) return; const t = flat((keep || st).filter(x => /^(vx|gx|sp)$/.test(x.kind) && x !== v).map(x => [x.ex && [x.ex.items, x.ex.groups, x.ex.text], x.cards])), miss = fresh.filter(w => !met(w, t));
      if (!miss.length || W.length < 3) { st.splice(st.indexOf(v), 1); return; }
      const part = [...miss, ...mix(fresh.filter(w => !miss.includes(w))).slice(0, Math.max(0, 4 - miss.length))].slice(0, 12);
      v.ex = { k: "C", t: "Назови слово", how: "Посмотри на картинку, скажи слово и выбери его.", items: name(mix(part), W, id) }; v.min = part.length > 7 ? 3 : 2; v.miss = miss.map(w => w.en);
    };
    /* укладываемся во время: лишнее уходит в домашнее задание */
    const total = () => st.reduce((n, x) => n + x.min, 0), home = [], cut = [];
    const drop = code => { const i = st.findIndex(x => x.code === code); if (i < 0) return false; const [x] = st.splice(i, 1); cut.push(x); if ((x.ex && x.n) || x.game) home.push(x); return true; };
    /* порядок, в котором этапы уходят в домашнее задание: сначала письмо, потом лишние упражнения (по одному, с конца) и игра;
       разминка, слова, правило, своя фраза, проверка и рефлексия остаются всегда */
    const last = (re, keep) => () => { const x = st.filter(s => re.test(s.code)); return x.length > keep ? x[x.length - 1].code : null; };
    const plan = [...(level === "support" ? st.filter(x => /^gx/.test(x.code) && x.ex.k === "X").map(x => x.code) : []), "rp", "gm2", "wr", last(/^gx/, 3), last(/^gx/, 2), last(/^vx[1-9]/, 1), last(/^vx[1-9]/, 1), "gm", ...(dur < 40 ? ["rd", "li"] : []), last(/^gx/, 1), last(/^vx[1-9]/, 0), "ls1", ...(dur < 40 ? ["tk"] : []), "li", "tk", "rd", last(/^gx/, 0)];
    if (pick) auto(st.filter(x => pick.includes(x.code) || pick.includes(x.kind)));
    else { for (const c of plan) { if (total() <= dur + 1) break; const code = typeof c === "function" ? c() : c; if (code) drop(code); } auto(); }
    st.forEach(x => x.min = Math.round(x.min));
    return { id, grade: g, mod: a, sub: b, book: B()[g].book, modName: m.n, modEn: m.en, title: s.t, words: W, can: u.can || [], talk: u.talk || [], cards: u.gram || [], over: u.over || {}, ex: u.ex || [], abc: !!u.abc, dur, level, stages: st, homework: home, cut, total: st.reduce((n, x) => n + x.min, 0) };
  }
  root.UROK_LESSON = { build, order, find, words, chunks, split, NAME };
})(typeof window !== "undefined" ? window : globalThis);
