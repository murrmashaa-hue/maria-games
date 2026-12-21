/* Связь урока с личным сайтом English Space. Работает, только если урок открыт оттуда (в адресе есть #space=номер.ключ):
   после каждого уровня отправляет ход урока, на финише — итог для журнала. Обычные уроки этот файл не меняет. */
(function () {
  const m = location.hash.match(/^#space=([a-z0-9]{4,24})\.([\w-]{24,64})$/), U = window.uLesson; if (!m || !U || !U.sum) return;
  const API = (location.hostname === "localhost" ? "http://localhost:8769" : "https://english-space.mariagames.workers.dev") + "/api/lesson";
  const text = h => new DOMParser().parseFromString(h, "text/html").body.textContent.trim(); let saved = false, chain = Promise.resolve();
  const send = finish => { const s = U.sum(), b = JSON.stringify({ id: m[1], key: m[2], done: s.done, total: s.total, good: s.good, n: s.n, bad: s.bad.map(text).filter(Boolean).slice(0, 60), finish: !!finish });
    return chain = chain.then(() => fetch(API, { method: "POST", headers: { "content-type": "application/json" }, body: b })).then(r => r.json()).catch(() => ({ ok: false })); };
  const OK = "Урок записан в журнал English Space.", bar = document.createElement("p"); bar.className = "uSpace"; bar.setAttribute("role", "status");
  const finish = async () => { bar.textContent = "Записываю урок в журнал…"; const r = await send(true); if (r.finished || r.gone) { saved = true; bar.textContent = r.finished ? OK : "Этот урок уже записан или отменён в English Space."; return; } ask("Не получилось записать: нет связи. ", "Попробовать ещё раз"); };
  const ask = (t, b) => { const x = document.createElement("button"); x.type = "button"; x.className = "btn light"; x.textContent = b; x.onclick = finish; bar.replaceChildren(t, x); };
  document.addEventListener("urok", e => {
    if (e.detail === "finish") { const s = U.sum(); const h = document.querySelector(".k-rf"); if (h) h.append(bar); if (saved) return; if (s.done >= s.total) finish(); else { send(); ask(`Пройдено ${s.done} из ${s.total}. `, "Записать урок в журнал"); } }
    else if (!saved) send();
  });
  send();
})();
