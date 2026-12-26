/* Конструктор своих игр учителя: 8 механик, редактор и проигрыватель.
   Игры хранятся на сервере в кабинете учителя (kab.js), здесь только интерфейс. */
(function (root) {
  const h = (tag, props, ...kids) => {
    const [t, ...c] = tag.split("."), e = document.createElement(t); if (c.length) e.className = c.join(" ");
    Object.entries(props || {}).forEach(([k, v]) => { if (v == null || v === false) return; if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else if (k in e && typeof v !== "string") e[k] = v; else e.setAttribute(k, v === true ? "" : v); });
    e.append(...kids.flat().filter(x => x != null && x !== false)); return e;
  };
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const clean = s => String(s == null ? "" : s).trim();
  const isEn = s => /[a-z]/i.test(s) && !/[а-яё]/i.test(s);
  /* женский английский голос, как в банке заданий */
  const F = /Kate|Serena|Martha|Stephanie|Sonia|Libby|Hazel|Maisie|Mia|UK English Female|Samantha|Ava|Allison|Susan|Zoe|Nicky|Karen|Moira|Tessa|Fiona|Veena|Victoria|Aria|Jenny|Zira|Michelle|Emma|Female/i, M = /Daniel|Arthur|Oliver|Alex|Tom|Aaron|Fred|Ralph|Rishi|Gordon|Lee|Evan|Nathan|Ryan|Guy|George|Thomas|David|Mark|James|Male/i;
  let voice = null; const pick = () => { try { const v = speechSynthesis.getVoices().filter(x => /^en/i.test(x.lang)), f = v.filter(x => F.test(x.name) && !M.test(x.name)), best = a => a.find(x => /enhanced|premium|natural|neural/i.test(x.name)) || a[0];
    voice = best(f.filter(x => /en.GB/i.test(x.lang))) || best(f) || v.find(x => !M.test(x.name)) || v[0] || null; } catch (e) {} };
  if (root.speechSynthesis) { pick(); speechSynthesis.addEventListener && speechSynthesis.addEventListener("voiceschanged", pick); }
  /* слова и фразы, для которых на сайте есть готовая запись, — тем же голосом, что в уроках; остальное читает голос устройства */
  const GOLOS = new Set((root.GOLOS || "").split(" ")), file = t => { let h = 2166136261; for (const c of t.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + (/\?\s*$/.test(t) ? "?" : "")) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; h = h.toString(36); return GOLOS.has(h) ? "urok/audio/v/" + h + ".mp3" : ""; };
  let clip = null; const hush = () => { if (clip) { clip.pause(); clip = null; } try { speechSynthesis.cancel(); } catch (e) {} };
  const say = t => { if (!isEn(t)) return; hush(); const f = file(t); if (!f) return tts(t); const c = clip = new Audio(f); c.onerror = () => { if (clip === c) { clip = null; tts(t); } }; c.play().catch(() => {}); };
  const tts = t => { try { if (!root.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); if (voice) u.voice = voice; u.lang = voice ? voice.lang : "en-GB"; u.rate = .9; speechSynthesis.speak(u); } catch (e) {} };
  const PRAISE = ["Well done!", "Great job!", "Super!", "Excellent!"];

  /* f: [поле, подпись, вид]; min/max — сколько строк */
  const TYPES = {
    match: { name: "Найди пару", icon: "🔗", hint: "Слово и перевод, вопрос и ответ, начало и конец фразы.", f: [["a", "Слово"], ["b", "Пара"]], min: 3, max: 12,
      ex: [["cat", "кошка"], ["dog", "собака"], ["frog", "лягушка"], ["horse", "лошадь"]] },
    quiz: { name: "Викторина", icon: "❓", hint: "Вопрос, верный ответ и до трёх неверных.", f: [["q", "Вопрос"], ["ok", "Верный ответ"], ["w1", "Неверный"], ["w2", "Неверный"], ["w3", "Неверный"]], min: 2, max: 30,
      ex: [["A cat can…", "climb", "fly", "swim", ""], ["What colour is the sun?", "yellow", "blue", "green", "pink"]] },
    anagram: { name: "Анаграмма", icon: "🔤", hint: "Ученик собирает слово из перемешанных букв.", f: [["w", "Слово"], ["hint", "Подсказка"]], min: 2, max: 30,
      ex: [["apple", "яблоко"], ["banana", "банан"], ["orange", "апельсин"]] },
    group: { name: "Разложи по группам", icon: "🗂️", hint: "2–4 группы, в каждой слова через запятую.", f: [["name", "Группа"], ["words", "Слова через запятую"]], min: 2, max: 4,
      ex: [["can", "fly, swim, run"], ["can’t", "read, cook, write"]] },
    gap: { name: "Пропущенное слово", icon: "✍️", hint: "Пропущенное слово возьмите в квадратные скобки: I [can] swim.", f: [["t", "Предложение"]], min: 2, max: 30,
      ex: [["I [have got] a dog."], ["She [has got] a cat."], ["We [have got] a big house."]] },
    tf: { name: "Правда или нет", icon: "✅", hint: "Утверждение и верно ли оно.", f: [["t", "Утверждение"], ["ok", "Верно", "bool"]], min: 2, max: 30,
      ex: [["A fish can swim.", true], ["A dog can fly.", false], ["Snow is white.", true]] },
    cards: { name: "Карточки", icon: "🃏", hint: "Карточка переворачивается: слово — перевод или вопрос — ответ.", f: [["a", "Лицевая сторона"], ["b", "Обратная сторона"]], min: 1, max: 40,
      ex: [["Monday", "понедельник"], ["Tuesday", "вторник"], ["Wednesday", "среда"]] },
    wheel: { name: "Колесо", icon: "🎡", hint: "Колесо выбирает слово, вопрос или номер ученика.", f: [["t", "Сектор"]], min: 2, max: 16,
      ex: [["What’s your name?"], ["How old are you?"], ["What colour do you like?"], ["Have you got a pet?"]] }
  };
  /* строка считается заполненной, если есть первое поле (и второе — где оно обязательно) */
  const filled = (type, it) => {
    if (type === "quiz") return clean(it.q) && clean(it.ok) && [it.w1, it.w2, it.w3].some(clean);
    if (type === "match" || type === "cards") return clean(it.a) && clean(it.b);
    if (type === "group") return clean(it.name) && clean(it.words);
    if (type === "gap") return /\[[^\]]+\]/.test(it.t || "");
    if (type === "anagram") return clean(it.w).replace(/\s/g, "").length > 1;
    return clean(it[TYPES[type].f[0][0]]);
  };
  const ready = g => g.items.filter(it => filled(g.type, it));

  /* ---------- редактор ---------- */
  function editor(box, game, onSave, onCancel) {
    const g = game ? JSON.parse(JSON.stringify(game)) : { type: "", title: "", items: [] };
    const draw = () => g.type ? form() : pick();
    function pick() {
      box.replaceChildren(h("div.gEd", {}, h("h2", {}, "Новая игра: выберите механику"),
        h("div.gTypes", {}, Object.entries(TYPES).map(([k, T]) => h("button.gType", { type: "button", onclick: () => { g.type = k; g.items = T.ex.map(r => Object.fromEntries(T.f.map((f, i) => [f[0], r[i] == null ? "" : r[i]]))); draw(); } },
          h("span.ic", { "aria-hidden": "true" }, T.icon), h("b", {}, T.name), h("span", {}, T.hint)))),
        h("div.gBar", {}, h("button.btn.light", { type: "button", onclick: onCancel }, "Отмена"))));
    }
    function form() {
      const T = TYPES[g.type], msg = h("p.gMsg", { role: "status" });
      const row = (it, i) => h("div.gRow", { style: "--n:" + T.f.length }, h("span.no", {}, i + 1), T.f.map(([k, label, kind]) => kind === "bool"
        ? h("label.gBool", {}, h("input", { type: "checkbox", checked: !!it[k], onchange: e => it[k] = e.target.checked }), label)
        : h("input", { type: "text", value: it[k] || "", maxlength: "200", placeholder: label, "aria-label": label + " " + (i + 1), oninput: e => it[k] = e.target.value })),
        h("button.del", { type: "button", "aria-label": "Удалить строку " + (i + 1), onclick: () => { g.items.splice(i, 1); form(); } }, "×"));
      const add = () => { if (g.items.length >= T.max) return; g.items.push(Object.fromEntries(T.f.map(f => [f[0], f[2] === "bool" ? true : ""]))); form(); const ins = box.querySelectorAll(".gRow:last-child input[type=text]"); if (ins[0]) ins[0].focus(); };
      const check = () => {
        if (!clean(g.title)) { msg.textContent = "Впишите название игры."; box.querySelector("#gTitle").focus(); return false; }
        const n = ready(g).length; if (n < T.min) { msg.textContent = "Заполните хотя бы " + T.min + " строк" + (T.min === 1 ? "у" : "и") + (g.type === "gap" ? " и возьмите пропуск в [скобки]" : "") + "."; return false; }
        return true;
      };
      box.replaceChildren(h("div.gEd", {},
        h("div.gHead", {}, h("span.ic", { "aria-hidden": "true" }, T.icon), h("div", {}, h("h2", {}, T.name), h("p", {}, T.hint)), !game && h("button.kLink", { type: "button", onclick: () => { g.type = ""; draw(); } }, "Другая механика")),
        h("label.t", { for: "gTitle" }, "Название игры"), h("input", { id: "gTitle", type: "text", value: g.title, maxlength: "120", placeholder: "Например: Animals — найди пару", oninput: e => g.title = e.target.value }),
        h("div.gRows", {}, g.items.map(row)),
        g.items.length < T.max && h("button.btn.light.gAdd", { type: "button", onclick: add }, "+ Строка"),
        h("small", {}, "Не вписывайте фамилии и другие данные детей. Игра видна только вам."),
        msg,
        h("div.gBar", {}, h("button.btn", { type: "button", onclick: async e => { if (!check()) return; e.target.disabled = true; msg.textContent = "Сохраняю…"; const r = await onSave(Object.assign({}, g, { items: g.items.filter(it => filled(g.type, it)) })); e.target.disabled = false; msg.textContent = r || ""; } }, "Сохранить"),
          h("button.btn.light", { type: "button", onclick: () => { if (check()) play(Object.assign({}, g, { items: ready(g) })); } }, "▶ Попробовать"),
          h("button.kLink", { type: "button", onclick: onCancel }, "Отмена"))));
    }
    draw();
  }

  /* ---------- проигрыватель ---------- */
  function play(g) {
    const host = document.getElementById("kabPlay"), T = TYPES[g.type], items = ready(g);
    const stage = h("div.pStage"), close = () => { host.hidden = true; host.replaceChildren(); document.body.classList.remove("pOpen"); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); hush(); };
    host.replaceChildren(h("div.pTop", {}, h("span.ic", { "aria-hidden": "true" }, T.icon), h("b", {}, g.title),
      h("button.pBtn", { type: "button", "aria-label": "Во весь экран", onclick: () => document.fullscreenElement ? document.exitFullscreen() : host.requestFullscreen && host.requestFullscreen().catch(() => {}) }, "⤢"),
      h("button.pBtn", { type: "button", "aria-label": "Закрыть игру", onclick: close }, "×")), stage);
    host.hidden = false; document.body.classList.add("pOpen"); host.onkeydown = e => { if (e.key === "Escape" && !document.fullscreenElement) close(); };
    let good = 0, total = 0;
    const end = () => {
      const s = total ? (good / total >= .85 ? 3 : good / total >= .5 ? 2 : 1) : 3;
      stage.replaceChildren(h("div.pEnd", {}, h("p.hand", { lang: "en" }, PRAISE[Math.random() * PRAISE.length | 0]), h("div.stars", { "aria-label": s + " из 3" }, [0, 1, 2].map(i => h("span", { class: i < s ? "on" : "" }, "★"))),
        total ? h("p", {}, "Верно: " + good + " из " + total) : null, h("div.gBar", {}, h("button.btn.honey", { type: "button", onclick: () => play(g) }, "Ещё раз"), h("button.btn.light", { type: "button", onclick: close }, "Закрыть"))));
    };
    const ok = el => { el.classList.add("ok"); good++; total++; }, no = el => { el.classList.add("no"); total++; setTimeout(() => el.classList.remove("no"), 600); };
    const progress = (i, n) => h("div.pProg", {}, h("span", { style: "width:" + Math.round(i / n * 100) + "%" }));
    const V = {
      match() {
        let sel = null, left = items.length;
        const L = mix(items.map((it, i) => ({ t: it.a, i }))), R = mix(items.map((it, i) => ({ t: it.b, i })));
        const btn = (x, side) => h("button.pTile", { type: "button", lang: isEn(x.t) ? "en" : null, onclick: e => {
          const b = e.currentTarget; if (b.classList.contains("ok")) return;
          if (side === "a") { say(x.t); stage.querySelectorAll(".pCol.a .pTile").forEach(z => z.classList.remove("sel")); b.classList.add("sel"); sel = { x, b }; return; }
          if (!sel) return; if (sel.x.i === x.i) { ok(b); sel.b.classList.remove("sel"); sel.b.classList.add("ok"); sel = null; if (!--left) setTimeout(end, 700); } else { no(b); }
        } }, x.t);
        stage.replaceChildren(h("p.pAsk", {}, "Нажмите слово слева, потом его пару справа."), h("div.pMatch", {}, h("div.pCol.a", {}, L.map(x => btn(x, "a"))), h("div.pCol.b", {}, R.map(x => btn(x, "b")))));
      },
      quiz() {
        const Q = mix(items); let i = 0;
        const next = () => { if (i >= Q.length) return end(); const it = Q[i], opts = mix([it.ok, it.w1, it.w2, it.w3].map(clean).filter(Boolean)); let done = false;
          stage.replaceChildren(progress(i, Q.length), h("p.pQ", { lang: isEn(it.q) ? "en" : null }, it.q), h("div.pOpts", {}, opts.map(o => h("button.pTile", { type: "button", lang: isEn(o) ? "en" : null, onclick: e => { if (done) return; done = true; const b = e.currentTarget;
            if (o === clean(it.ok)) ok(b); else { b.classList.add("no"); total++; stage.querySelectorAll(".pOpts .pTile").forEach(z => { if (z.textContent === clean(it.ok)) z.classList.add("ok"); }); }
            i++; setTimeout(next, 1100); } }, o)))); };
        next();
      },
      anagram() {
        const Q = mix(items); let i = 0;
        const next = () => { if (i >= Q.length) return end(); const w = clean(Q[i].w), target = w.replace(/\s+/g, ""), letters = target.split(""); let bag = mix(letters.map((c, k) => ({ c, k }))), tries = 0;
          if (bag.map(x => x.c).join("") === target && target.length > 1) bag = bag.slice(1).concat(bag[0]);
          const ans = [], slots = h("div.pSlots"), pool = h("div.pPool"), hint = clean(Q[i].hint);
          const redraw = () => { slots.replaceChildren(...letters.map((_, k) => h("button.pSlot", { type: "button", onclick: () => { if (ans[k]) { ans.splice(k, 1); redraw(); } } }, ans[k] ? ans[k].c : ""))); pool.replaceChildren(...bag.map(x => h("button.pTile.l", { type: "button", disabled: ans.includes(x), onclick: () => { ans.push(x); redraw(); if (ans.length === letters.length) test(); } }, x.c))); };
          const test = () => { const got = ans.map(x => x.c).join(""); if (got.toLowerCase() === target.toLowerCase()) { slots.classList.add("ok"); if (!tries) good++; total++; say(w); i++; setTimeout(next, 1100); } else { tries++; slots.classList.add("no"); setTimeout(() => { slots.classList.remove("no"); ans.length = 0; redraw(); }, 650); } };
          stage.replaceChildren(progress(i, Q.length), h("p.pAsk", {}, hint ? "Соберите слово: " + hint : "Соберите слово из букв."), slots, pool); redraw(); };
        next();
      },
      group() {
        const G = items.map(it => ({ name: clean(it.name), words: it.words.split(",").map(clean).filter(Boolean) })), W = mix(G.flatMap((g, gi) => g.words.map(w => ({ w, gi })))); let i = 0;
        const next = () => { if (i >= W.length) return end(); const x = W[i]; let done = false;
          stage.replaceChildren(progress(i, W.length), h("p.pAsk", {}, "В какую группу?"), h("p.pWord", { lang: isEn(x.w) ? "en" : null }, x.w), h("div.pOpts.g", {}, G.map((g, gi) => h("button.pTile", { type: "button", lang: isEn(g.name) ? "en" : null, onclick: e => { if (done) return; done = true; say(x.w);
            if (gi === x.gi) ok(e.currentTarget); else { e.currentTarget.classList.add("no"); total++; stage.querySelectorAll(".pOpts .pTile")[x.gi].classList.add("ok"); } i++; setTimeout(next, 1000); } }, g.name)))); };
        next();
      },
      gap() {
        const all = items.flatMap(it => (it.t.match(/\[([^\]]+)\]/g) || []).map(s => s.slice(1, -1).trim())), Q = mix(items); let i = 0;
        const next = () => { if (i >= Q.length) return end(); const parts = Q[i].t.split(/\[([^\]]+)\]/), gaps = parts.filter((_, k) => k % 2).map(clean); let at = 0, miss = 0;
          const line = h("p.pQ.gap", { lang: "en" }), opts = h("div.pOpts");
          const draw = () => { line.replaceChildren(...parts.map((p, k) => k % 2 ? h("span", { class: "pGap" + ((k - 1) / 2 < at ? " ok" : (k - 1) / 2 === at ? " now" : "") }, (k - 1) / 2 < at ? p : "_____") : p));
            if (at >= gaps.length) { total++; if (!miss) good++; say(Q[i].t.replace(/[\[\]]/g, "")); i++; setTimeout(next, 1200); opts.replaceChildren(); return; }
            const want = gaps[at], other = mix([...new Set(all.filter(w => w.toLowerCase() !== want.toLowerCase()))]).slice(0, 3);
            opts.replaceChildren(...mix([want, ...other]).map(o => h("button.pTile", { type: "button", onclick: e => { if (o === want) { at++; draw(); } else { miss++; e.currentTarget.classList.add("no"); } } }, o))); };
          stage.replaceChildren(progress(i, Q.length), h("p.pAsk", {}, "Выберите пропущенное слово."), line, opts); draw(); };
        next();
      },
      tf() {
        const Q = mix(items); let i = 0;
        const next = () => { if (i >= Q.length) return end(); const it = Q[i]; let done = false;
          const b = (val, label) => h("button.pTile.tf", { type: "button", lang: "en", onclick: e => { if (done) return; done = true; if (!!it.ok === val) ok(e.currentTarget); else { e.currentTarget.classList.add("no"); total++; } i++; setTimeout(next, 1000); } }, label);
          stage.replaceChildren(progress(i, Q.length), h("p.pQ", { lang: isEn(it.t) ? "en" : null }, it.t), h("div.pOpts.g", {}, b(true, "True ✓"), b(false, "False ✗"))); };
        next();
      },
      cards() {
        let Q = items.slice(), i = 0;
        const draw = () => { const it = Q[i], c = h("button.pCard", { type: "button", "aria-label": "Перевернуть карточку", onclick: () => { c.classList.toggle("flip"); if (!c.classList.contains("flip")) say(it.a); } }, h("span.f", { lang: isEn(it.a) ? "en" : null }, it.a), h("span.b", { lang: isEn(it.b) ? "en" : null }, it.b));
          stage.replaceChildren(h("p.pAsk", {}, "Карточка " + (i + 1) + " из " + Q.length + ". Нажмите, чтобы перевернуть."), c,
            h("div.gBar.c", {}, h("button.btn.light", { type: "button", disabled: i === 0, onclick: () => { i--; draw(); } }, "←"), h("button.btn.light", { type: "button", onclick: () => { Q = mix(Q); i = 0; draw(); } }, "Перемешать"), h("button.btn.light", { type: "button", disabled: i === Q.length - 1, onclick: () => { i++; draw(); } }, "→")));
          say(it.a); };
        draw();
      },
      wheel() {
        let Q = items.map(it => clean(it.t)), turn = 0, drop = false;
        const COL = ["#F2C94C", "#A8D5BA", "#9CC3E4", "#F4B6A6", "#D9C8F0", "#F7DFA3"];
        const draw = res => { const n = Q.length, R = 150, sl = 360 / n, pt = a => [R + R * Math.cos((a - 90) * Math.PI / 180), R + R * Math.sin((a - 90) * Math.PI / 180)];
          const svg = `<svg viewBox="0 0 300 300" class="pWheelSvg" style="transform:rotate(${turn}deg)">${Q.map((t, k) => { const [x1, y1] = pt(k * sl), [x2, y2] = pt((k + 1) * sl), [tx, ty] = [R + R * .62 * Math.cos(((k + .5) * sl - 90) * Math.PI / 180), R + R * .62 * Math.sin(((k + .5) * sl - 90) * Math.PI / 180)];
            return `<path d="M150 150 L${x1} ${y1} A150 150 0 ${sl > 180 ? 1 : 0} 1 ${x2} ${y2}Z" fill="${COL[k % COL.length]}" stroke="#fff" stroke-width="2"/><text x="${tx}" y="${ty}" transform="rotate(${(k + .5) * sl} ${tx} ${ty})" text-anchor="middle" dominant-baseline="middle" font-size="${n > 10 ? 10 : String(t).length > 16 ? 12 : 14}" font-weight="700" fill="#2D3142">${String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").slice(0, 24)}</text>`; }).join("")}</svg>`;
          const w = h("div.pWheel"); w.innerHTML = svg + '<span class="pArrow" aria-hidden="true">▼</span>';
          stage.replaceChildren(w, h("p.pWord", { role: "status", lang: res && isEn(res) ? "en" : null }, res || " "),
            h("div.gBar.c", {}, h("button.btn.honey", { type: "button", disabled: Q.length < 1, onclick: spin }, "Крутить"), h("label.gBool", {}, h("input", { type: "checkbox", checked: drop, onchange: e => drop = e.target.checked }), "убирать выпавшее"))); };
        const spin = () => { const n = Q.length, k = Math.random() * n | 0, sl = 360 / n; turn += 360 * 4 + (360 - (k + .5) * sl - (turn % 360));
          const svg = stage.querySelector(".pWheelSvg"); svg.style.transform = "rotate(" + turn + "deg)"; stage.querySelectorAll("button").forEach(b => b.disabled = true);
          setTimeout(() => { const t = Q[k]; say(t); if (drop && Q.length > 1) { Q = Q.filter((_, j) => j !== k); turn = 0; } draw(t); }, 3200); };
        draw();
      }
    };
    V[g.type]();
    host.querySelector(".pBtn:last-child").focus();
  }

  root.MYG = { TYPES, editor, play, ready };
})(window);
