/* Откуда берётся план. Сейчас подключён только демо-режим: правила, без ИИ и без сети.
   aiEndpoint — адрес СВОЕГО сервера (см. документацию серверного слоя). Ключи API сюда не вписывать:
   этот файл видят все посетители. Пока aiEndpoint пуст, страница никуда ничего не отправляет. */
(function (root) {
  const P = root.KU_PLANNER;
  const config = { aiEndpoint: "", timeoutMs: 45000 };
  const demo = { mode: "demo", async generate(req, topic, catalog) { return P.buildDemoPlan(req, topic, catalog); } };
  const ai = {
    mode: "ai",
    async generate(req, topic, catalog) {
      const stop = new AbortController(), timer = setTimeout(() => stop.abort(), config.timeoutMs);
      try {
        const r = await fetch(config.aiEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, signal: stop.signal,
          body: JSON.stringify({ grade: req.grade, durationMinutes: req.durationMinutes, focus: req.focus, level: req.level, revision: req.revision, topic: { id: topic.id || null, title: topic.title, vocabulary: topic.vocabulary, grammar: topic.grammar } }) });
        if (!r.ok) throw new Error("server_" + r.status);
        const { plan } = P.validatePlan((await r.json()).plan, req, topic, catalog), base = P.buildDemoPlan(req, topic, catalog);
        return Object.assign(base, { plan, extras: base.matches.filter(m => !plan.attachedExerciseIds.includes(m.ex.id)) });
      } finally { clearTimeout(timer); }
    }
  };
  root.KU_PROVIDER = { config, demo, ai, current: () => config.aiEndpoint ? ai : demo };
})(globalThis);
