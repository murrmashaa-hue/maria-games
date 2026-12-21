/* Логика конструктора: подбор заданий, демо-план по правилам, проверка плана.
   Без сети и без модели. Работает и в браузере, и на сервере (Node / Cloudflare Worker). */
(function (root) {
  const KINDS = ["warmup", "intro", "practice", "consolidation", "wrapup"];
  const NAMES = { warmup: "Разогрев", intro: "Введение материала", practice: "Основная практика", consolidation: "Закрепление", wrapup: "Итог урока" };
  const TYPES = { "game": "сюжетная игра", "interactive exercise": "интерактивное задание", "worksheet": "материал для печати", "other": "материал" };
  const NO_MATCH = "В каталоге пока нет подходящего задания для этой темы";

  const clean = s => String(s == null ? "" : s).toLowerCase().replace(/[‘’`]/g, "'").replace(/[‑–—]/g, "-").replace(/ё/g, "е").replace(/\s+/g, " ").trim();
  /* слово к единственному числу, чтобы apples = apple */
  const word = s => { const w = clean(s).replace(/^(a|an|the) /, ""); return /(ss|us|'s)$/.test(w) || w.length < 4 ? w : w.replace(/ies$/, "y").replace(/(sandwich|box|potato|dress)es$/, "$1").replace(/s$/, ""); };
  /* разные записи одной и той же темы грамматики */
  const ALIAS = [
    [/there (is|are)/, "there is / there are"], [/предлог|\bnext to\b|\bon\b.*\bunder\b|\bin\b.*\bon\b|prepositions?/, "предлоги места"],
    [/(have|has|haven't|hasn't|'ve|'s) got/, "have got"], [/\bcan\b|\bcan't\b/, "can / can’t"], [/present continuous|am\/is\/are \+ ?-?ing|\+ -ing/, "Present Continuous"],
    [/present simple/, "Present Simple"], [/irregular plural|children|mice/, "irregular plurals"], [/(^|[^r] )plurals?\b|множественн/, "plurals"], [/\bto be\b|am ?\/ ?is|is ?\/ ?are/, "to be"],
    [/this is my/, "This is my…"], [/\b(that|these|those)\b/, "this / that / these / those"], [/\bsome\b|\bany\b/, "some / any"], [/wearing/, "I’m wearing"],
    [/put on|take off/, "put on / take off"], [/\blikes?\b/, "like / likes"], [/o'clock|the time/, "telling the time"], [/where (is|are)|where's/, "Where is…?"], [/\ba ?\/ ?an\b/, "a / an"], [/possessive 's/, "possessive ’s"]
  ];
  const grammar = s => { const c = clean(s); if (!c) return []; const hit = ALIAS.filter(a => a[0].test(c)).map(a => a[1]); return hit.length ? hit : [c]; };
  const tags = list => [...new Set((list || []).flatMap(grammar))];
  const KNOWN = ALIAS.map(a => a[1]);
  const uniq = a => [...new Set(a)];
  const minutes = ex => ex.durationMinutes ? (ex.durationMinutes[0] === ex.durationMinutes[1] ? "≈ " + ex.durationMinutes[0] + " мин" : ex.durationMinutes.join("–") + " мин") : "время на сайте не указано";
  const long = ex => ex.durationMinutes ? ex.durationMinutes[1] : 0;
  const dot = t => /[.?!…]$/.test(t) ? t : t + ".";
  const least = ex => ex.durationMinutes ? ex.durationMinutes[0] : 0;
  const paid = ex => /платн/.test(ex.source);

  /* Совпадение задания с запросом. null — уверенного совпадения нет. */
  /* 5 классу подходят задания 4 класса: темы и грамматика повторяются */
  const suits = (ex, g) => !ex.grades.length || ex.grades.includes(g) || g === 5 && ex.grades.includes(4);
  function match(ex, q) {
    if (!suits(ex, q.grade)) return null;
    const exWords = new Map(ex.vocabulary.map(w => [word(w), w])), words = uniq(q.vocabulary.map(word)).filter(w => exWords.has(w)).map(w => exWords.get(w));
    const exTags = tags(ex.grammar), want = tags(q.grammar), gram = want.filter(g => exTags.includes(g)), focus = (q.focusTags || []).filter(g => exTags.includes(g));
    const title = clean(q.title), topic = ex.topics.find(t => clean(t).length > 3 && title.includes(clean(t)));
    const lexical = words.length >= 3 || (words.length >= 2 && words.length >= ex.vocabulary.length / 2) || (!!topic && (words.length > 0 || !ex.vocabulary.length || !q.vocabulary.length));
    if (!lexical && !gram.length && !focus.length) return null;
    const why = [];
    if (topic && lexical) why.push("тема: " + topic);
    if (words.length) why.push("слова: " + words.slice(0, 6).join(", ") + (words.length > 6 ? " и ещё " + (words.length - 6) : ""));
    const g = uniq([...focus, ...gram]); if (g.length) why.push("грамматика: " + g.join(", "));
    let text = "Что совпало — " + dot(why.join("; "));
    if (!lexical) text += " Слова в задании другие — посмотрите его заранее.";
    if (!ex.grades.length) text += " Класс на сайте не указан.";
    return { ex, lexical, words, grammar: g, why: text, score: Math.min(words.length, 6) + (topic && lexical ? 4 : 0) + gram.length * 3 + focus.length * 7 + (lexical ? 5 : 0) };
  }
  const findMatches = (q, catalog) => catalog.map(ex => match(ex, q)).filter(Boolean).sort((a, b) => b.score - a.score);

  /* Приёмы без экрана — только из статей сайта, с источником */
  const A1 = { page: "igry-na-uroke-anglijskogo-nachalnaya-shkola.html", name: "15 игр на уроке английского в начальной школе" }, A2 = { page: "kak-sdelat-urok-anglijskogo-interesnym.html", name: "Как сделать урок английского интересным: 12 приёмов" };
  const idea = (title, a, anchor, text) => ({ title, url: a.page + "#" + anchor, source: "Статья «" + a.name + "»", text });
  const IDEAS = {
    mood: idea("«Как ты сегодня?» с картинками", A2, "start", "На доске смайлики happy, sad, tired, hungry. Ученики по очереди показывают свой и говорят: I’m happy."),
    bag: idea("«Что в мешке?»", A2, "start", "В непрозрачном мешочке предметы по теме. Ученик на ощупь угадывает и называет по-английски."),
    simon: idea("Simon says", A1, "words", "Дети выполняют команду, только если она начинается со слов Simon says."),
    draw: idea("Угадай по рисунку", A1, "words", "Один молча рисует слово с карточки, остальные угадывают по-английски."),
    missing: idea("What’s missing?", A1, "words", "Выложите 5–8 карточек и назовите их вместе. Дети закрывают глаза, вы убираете одну: What’s missing?"),
    memory: idea("Memory (Найди пару)", A1, "words", "Карточки рубашкой вверх: ищем пары «картинка + слово» и называем их вслух."),
    toy: idea("Где игрушка?", A1, "grammar", "Спрячьте игрушку. Ученик ищет её вопросами: Is it under the desk? Is it in the bag?"),
    build: idea("Собери предложение", A1, "grammar", "Раздайте перемешанные карточки со словами. Нужно собрать предложение и прочитать его вслух."),
    grid: idea("Крестики-нолики", A1, "team", "Сетка 3×3 со словами. Чтобы поставить знак, нужно назвать слово или составить с ним предложение."),
    exit: idea("«Билет на выход»", A2, "end", "Каждый ученик называет одно слово или фразу с урока.")
  };
  const ACT = new Set("run jump swim fly sing dance climb".split(" ")), THINGS = new Set("apple banana orange carrot ball doll train book hat socks pen pencil bell star".split(" ").map(word).concat(["teddy bear", "toy soldier", "candy cane", "stocking"]));
  const count = (list, set) => list.map(word).filter(w => set.has(w)).length;

  function splitTime(total, revision) {
    const w = total >= 40 ? 5 : 4, end = 3, rest = total - w - end, cons = revision ? Math.round(rest * .22) : 0, intro = Math.round(rest * .28);
    return { warmup: w, intro, practice: rest - cons - intro, consolidation: cons, wrapup: end };
  }
  const LEVEL = {
    support: "Оставьте образец фразы на доске и начните вместе с учениками.",
    mixed: "Первый пример сделайте вместе. Тем, кому легко, предложите добавить своё предложение.",
    confident: "Попросите сначала сказать фразу самостоятельно и только потом проверить себя."
  };

  /* Демо-план: собирается по правилам из программы и каталога. ИИ здесь не участвует. */
  function buildDemoPlan(req, topic, catalog) {
    const focusTags = grammar(req.focus).filter(g => KNOWN.includes(g));
    const q = { grade: req.grade, title: topic.title, vocabulary: topic.vocabulary || [], grammar: topic.grammar || [], focusTags };
    const all = findMatches(q, catalog), time = splitTime(req.durationMinutes, req.revision), used = new Set();
    const take = (kind, test, max) => {
      const got = []; let left = time[kind];
      for (const m of all) { if (got.length >= max) break; if (used.has(m.ex.id) || !m.ex.durationMinutes || !test(m)) continue; if (least(m.ex) > left) continue; left -= long(m.ex); used.add(m.ex.id); got.push({ id: m.ex.id, why: m.why }); }
      return got;
    };
    const drill = m => m.ex.grammar.length > 0, mixed = m => m.ex.topics.includes("Повторение");
    const intro = !all.some(drill) ? [] : take("intro", m => m.lexical && !drill(m), 1);
    const last = req.revision ? take("consolidation", m => mixed(m) && m.lexical, 1) : [];
    const practice = take("practice", m => drill(m) && !mixed(m) && m.lexical && m.grammar.length, 1);
    /* Сюжетную игру длиннее этапа ставим, только если на её странице сказано, что её можно разделить на два урока */
    if (!practice.length) { const g = all.find(m => m.ex.type === "game" && m.lexical && m.grammar.length && /разделить на два/.test(m.ex.description) && long(m.ex) <= time.practice * 3); if (g) { used.add(g.ex.id); practice.push({ id: g.ex.id, why: g.why + (long(g.ex) > time.practice ? " Игра длиннее этапа: её можно разделить на два урока." : "") }); } }
    if (!practice.length) practice.push(...take("practice", m => drill(m) && !mixed(m), 1));
    if (!practice.length) practice.push(...take("practice", () => true, 1));
    const spare = time.practice - practice.reduce((n, e) => n + long(catalog.find(x => x.id === e.id)), 0);
    if (practice.length && spare >= 5) { const main = time.practice; time.practice = spare; practice.push(...take("practice", m => drill(m) && !mixed(m) && m.lexical, 1)); time.practice = main; }
    if (req.revision && !last.length) last.push(...take("consolidation", m => m.lexical, 1));

    const words = q.vocabulary.slice(0, 8).join(", "), gram = uniq([...focusTags, ...q.grammar]), sample = topic.notes ? " Образец: " + topic.notes : "";
    const tip = LEVEL[req.level] ? " " + LEVEL[req.level] : "", off = i => "«" + i.title.replace(/[«»]/g, "") + "»";
    const warm = count(q.vocabulary, ACT) >= 3 ? IDEAS.simon : count(q.vocabulary, THINGS) >= 3 ? IDEAS.bag : q.vocabulary.length >= 3 ? IDEAS.draw : IDEAS.mood;
    const prac = tags(gram).includes("предлоги места") ? IDEAS.toy : gram.length ? IDEAS.build : IDEAS.memory;
    const stage = (kind, text, ideas, exercises) => ({ id: kind, kind, title: NAMES[kind], minutes: time[kind], text, ideas, exercises });
    const stages = [
      stage("warmup", "Поздоровайтесь и войдите в тему игрой " + off(warm) + ".", [warm], []),
      stage("intro", (words ? "Покажите и назовите слова: " + words + "." : "Назовите вместе ключевые слова темы.") + (gram.length ? " Покажите, как работает: " + dot(gram.join(", ")) + sample : ""), [IDEAS.missing], intro),
      stage("practice", (practice.length ? "Ученики выполняют задание и проговаривают ответы вслух." : "Потренируйте материал игрой " + off(prac) + ".") + tip, [prac], practice)
    ];
    if (req.revision) stages.push(stage("consolidation", last.length ? "Короткое повторение того, что отработали на уроке." : "Повторите слова и фразы урока игрой " + off(IDEAS.grid) + ".", [IDEAS.grid], last));
    stages.push(stage("wrapup", "Спросите, что получилось лучше всего. Закончите «Билетом на выход».", [IDEAS.exit], []));
    const goals = []; if (words) goals.push("назвать слова по теме: " + words); if (gram.length) goals.push("использовать в речи: " + gram.join(", "));
    const own = req.focus && !focusTags.length ? req.focus.trim().replace(/\.?$/, ".") + " " : "";
    const plan = {
      grade: req.grade, topicId: topic.id || null, topic: topic.title, topicSource: topic.source, durationMinutes: req.durationMinutes,
      objective: own + (goals.length ? "К концу урока ученики смогут " + dot(goals.join("; ")) : "Впишите цель урока."),
      stages, attachedExerciseIds: [], generatedMode: "demo", createdAt: new Date().toISOString()
    };
    sync(plan);
    return { plan, matches: all, extras: all.filter(m => !used.has(m.ex.id)), noMatch: !all.length, focusMissing: focusTags.filter(g => !all.some(m => m.grammar.includes(g))) };
  }
  const sync = plan => { plan.attachedExerciseIds = uniq(plan.stages.flatMap(s => s.exercises.map(e => e.id))); return plan; };

  /* Проверка плана (для ответа модели): в плане остаётся только то, что есть в каталоге. */
  function validatePlan(raw, req, topic, catalog) {
    const removed = [], str = (v, n) => typeof v === "string" ? v.replace(/(https?:\/\/|www\.)\S+/gi, () => { removed.push("ссылка в тексте"); return ""; }).trim().slice(0, n) : "";
    if (!raw || typeof raw !== "object" || !Array.isArray(raw.stages)) throw new Error("bad_plan");
    const seen = new Set();
    const stages = raw.stages.slice(0, 8).filter(s => s && KINDS.includes(s.kind)).map((s, i) => ({
      id: s.kind + "-" + i, kind: s.kind, title: str(s.title, 80) || NAMES[s.kind], minutes: Math.min(60, Math.max(1, Math.round(+s.minutes) || 5)), text: str(s.text, 1200), ideas: [],
      exercises: (Array.isArray(s.exercises) ? s.exercises : []).filter(e => {
        const ex = e && catalog.find(x => x.id === e.id), ok = ex && suits(ex, req.grade) && !seen.has(ex.id);
        if (ok) seen.add(ex.id); else removed.push(String(e && e.id).slice(0, 60)); return ok;
      }).map(e => ({ id: e.id, why: str(e.why, 300) }))
    }));
    if (!stages.some(s => s.kind === "practice") || stages.some(s => !s.text)) throw new Error("bad_plan");
    const plan = sync({ grade: req.grade, topicId: topic.id || null, topic: topic.title, topicSource: topic.source, durationMinutes: req.durationMinutes, objective: str(raw.objective, 600) || "Впишите цель урока.", stages, attachedExerciseIds: [], generatedMode: "ai", createdAt: new Date().toISOString() });
    return { plan, removed };
  }

  root.KU_PLANNER = { KINDS, NAMES, TYPES, NO_MATCH, KNOWN, grammar, tags, match, findMatches, buildDemoPlan, validatePlan, sync, dot, minutes, long, least, paid };
})(globalThis);
