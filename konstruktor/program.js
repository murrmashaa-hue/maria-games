/* Программа конструктора: подтемы банка заданий (Spotlight 2–5) в порядке модулей.
   К каждой подтеме есть проходной урок (urok.html). Новогодние темы берутся из демо-программы, урока по кнопке у них нет.
   Нужны: bank/core.js, bank/k2–k5.js, urok/data.js, urok/data5.js, urok/lesson.js, konstruktor/curriculum-demo.js. */
(function (root) {
  if (!root.BANK || !root.UROK_LESSON) return;
  const demo = root.KU_TOPICS || [], out = [];
  const eng = s => s.split(/[,;]/).map(x => x.trim()).filter(x => x && !/[а-яё]/i.test(x));
  root.UROK_LESSON.order().forEach(o => {
    const u = root.UROK[o.id] || {}, W = root.UROK_LESSON.words(u).map(w => w.en);
    out.push({ id: "u" + o.id, grade: o.g, title: o.s.t, group: o.m.n + " · " + o.m.en, vocabulary: W.length ? W : eng(o.s.w), grammar: o.s.g.split(/[;,]\s*(?![^()]*\))/).map(x => x.trim()).filter(Boolean),
      source: root.BANK[o.g].book + ", " + o.m.n.toLowerCase() + " «" + o.m.en + "»", notes: "", lesson: o.id });
  });
  demo.filter(t => /christmas/.test(t.id)).forEach(t => out.push(Object.assign({}, t, { group: "Праздники" })));
  root.KU_TOPICS = out;
  /* старые ссылки ?tema=… с главной */
  root.KU_ALIAS = { "g2-family": "u2-0-3", "g2-home": "u2-1-1", "g2-food": "u2-2-3", "g2-animals": "u2-3-3", "g2-toys": "u2-4-1", "g2-holidays": "u2-5-2", "g3-subjects": "u3-1-2", "g3-food": "u3-3-1", "g3-toys": "u3-4-1", "g3-animals": "u3-5-2", "g3-home": "u3-6-1", "g3-dayoff": "u3-7-1", "g3-day": "u3-8-1" };
})(globalThis);
