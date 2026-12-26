/* Проходной урок: показывает этапы из urok/lesson.js по очереди. Ответы никуда не отправляются и не сохраняются. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const arg = new URLSearchParams(location.search), id = arg.get("id") || "", dur = +arg.get("d") || 40, lvl = arg.get("l") || "mixed", pick = (arg.get("s") || "").split(".").filter(Boolean);
  const box = $("#uBox"), say = (t, done) => window.bankSay && window.bankSay(t, done), voice = () => window.bankVoice && window.bankVoice();
  const tok = p => !p ? "" : window.bankToken(p[0] === "{" ? p.slice(1, -1) : p), STAR = '<svg viewBox="0 0 24 24"><path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.7l-6.3 3.5L7 14.1 1.8 9.2l7.1-.9z"/></svg>';
  const stars = r => { const s = r.good >= r.n * .85 ? 3 : r.good >= r.n * .5 ? 2 : 1; return `<span class="stars" role="img" aria-label="${s} из 3">${[0, 1, 2].map(i => STAR.replace("<svg", `<svg class="${i < s ? "on" : ""}"`)).join("")}</span>`; };
  const PRAISE = ["Great!", "Well done!", "Super!", "Excellent!", "Good job!"], praise = () => PRAISE[Math.random() * PRAISE.length | 0];
  const ear = (t, label = "Послушать") => `<button type="button" class="uEar" data-say="${esc(t)}" aria-label="${label}: ${esc(t)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="w" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg></button>`;
  document.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) say(b.dataset.say); });

  const cut = x => { const i = x.indexOf("@{"), j = i >= 0 ? i : x.lastIndexOf("@"); return j >= 0 ? [x.slice(0, j), x.slice(j + 1)] : [x, ""]; };
  const L0 = window.UROK_LESSON && UROK_LESSON.build(id, dur, lvl, pick.length ? pick : null);
  if (!L0) { box.innerHTML = `<div class="uCard uMsg"><h1>Урок не найден</h1><p>Соберите урок в <a href="konstruktor-urokov.html">конструкторе уроков</a>.</p></div>`; return; }
  const gUrl = g => g.url + (g.parts ? "?p=" + L.id.split("-")[2] : "");
  const extra = (c, k) => { const g = (window.KU_CATALOG || []).find(x => x.id === c.slice(2)); return g && /^igry\//.test(g.url) ? { code: "g" + k, kind: "gm", title: "Игра", min: 5, game: g } : null; };
  const L = pick.length ? Object.assign({}, L0, { stages: pick.flatMap((c, k) => /^g:/.test(c) ? [extra(c, k)] : L0.stages.some(s => s.code === c) ? [L0.stages.find(s => s.code === c)] : L0.stages.filter(s => s.kind === c)).filter(Boolean) }) : L0;
  if (pick.length) L.homework = L0.stages.filter(s => !pick.includes(s.code) && !pick.includes(s.kind) && (s.ex && s.n || s.game));
  if (!L.stages.some(s => s.kind === "hi")) L.stages.unshift(L0.stages.find(s => s.kind === "hi")); if (!L.stages.some(s => s.kind === "rf")) L.stages.push(L0.stages.find(s => s.kind === "rf"));
  /* демо из конструктора: первые этапы бесплатно, дальше — предложение подписки */
  const DEMO = arg.get("demo") === "1" && !(window.MG && MG.access());
  if (DEMO) { L.stages = L.stages.slice(0, 3).concat([{ code: "demo", kind: "demo", title: "Дальше — по подписке", min: 0 }]); L.homework = []; }
  const S = L.stages, res = {}; let at = 0;
  /* урок-игра: фон и герои темы, миссия, за каждый уровень — находка (urok/scene.js) */
  const SC = window.UROK_SCENE, Q = SC.quest(L.id), LV = S.filter(s => !/^(hi|rf|demo)$/.test(s.kind)), got = new Set();
  const lvNo = s => LV.indexOf(s) + 1, find = s => Q.items[LV.indexOf(s) % Q.items.length], lvName = s => lvNo(s) ? `Уровень ${lvNo(s)} из ${LV.length}` : s.kind === "hi" ? "Старт" : "Финиш";
  SC.mount(L.id);
  /* спутник: его выбирает ребёнок на старте */
  const TEEN = !!SC.teen(L.id), tp = (n, o = {}) => p => `igry/img/teen/${n}_${o[p] || p}.webp`;
  const HERO = TEEN ? { zoe: ["Зои", tp("zoe")], leo: ["Лео", tp("leo", { point: "wave" })], max: ["Макс", tp("max", { think: "head" })] } : { green: ["Зелёный дракончик", p => `igry/img/ask/d_${p}.webp`], lily: ["Лили", () => "igry/img/cafe/lily.webp"], max: ["Макс", () => "igry/img/cafe/max.webp"] };
  const HKEY = TEEN ? "urokHeroTeen" : "urokHero"; let hero = Object.keys(HERO)[0]; try { hero = HERO[localStorage.getItem(HKEY)] ? localStorage.getItem(HKEY) : hero; } catch (e) { }
  const pose = p => HERO[hero][1](p), fem = t => !/^(lily|zoe)$/.test(hero) ? t : t.replace(/(я|Я|^|[.!] )( ?)(нашёл|потерял|забыл|перепутал|узнал|был|готов|Нашёл|Вспомнил)(?![а-яё])/g, (m, a, b, w) => a + b + (w === "нашёл" ? "нашла" : w === "Нашёл" ? "Нашла" : w + "а"));
  const LINES = SC.lines(L.id, LV.map(s => s.kind)), line = s => lvNo(s) ? fem(LINES[lvNo(s) - 1]) : "";
  const P = window.UROK_PLAY, nth = s => LV.filter(x => x.ex && /^[CA]$/.test(x.ex.k)).indexOf(s);
  /* движение после упражнения: команда по-английски */
  const MOVE = [["Jump three times!", "Подпрыгни три раза!"], ["Clap your hands!", "Хлопай в ладоши!"], ["Touch your nose!", "Дотронься до носа!"], ["Turn around!", "Повернись вокруг себя!"], ["Stand up! Sit down!", "Встань! Сядь!"], ["Touch your ears!", "Дотронься до ушей!"], ...(TEEN ? [["Stretch your arms!", "Потянись!"], ["Run on the spot!", "Беги на месте!"]] : [["Fly like a bird!", "Полетай как птица!"], ["Jump like a frog!", "Попрыгай как лягушка!"]])];
  /* дракончик отвечает на ответы: радуется или подбадривает */
  const YES = ["Yes!", "Great!", "Super!", "Cool!", "Wow!"], NO = ["Try again!", "Almost!", "One more time!"]; let calm;
  function react(ok) {
    const b = $(".uBub"), pet = $(".uPet"); if (!b || !pet) return; const w = ok ? YES : NO;
    b.innerHTML = `<p class="say" lang="en">${w[Math.random() * w.length | 0]}</p>`; b.className = "uBub " + (ok ? "yes" : "try"); pet.src = pose(ok ? "joy" : "think");
    pet.classList.remove("hop", "tilt"); void pet.offsetWidth; pet.classList.add(ok ? "hop" : "tilt"); if (ok) SC.cheer("nod");
    clearTimeout(calm); calm = setTimeout(() => { if (!b.isConnected) return; b.className = "uBub"; b.innerHTML = `<p>${esc(line(S[at]))}</p>`; pet.src = pet.dataset.src; }, 2200);
  }
  window.bankOnBeep = n => { if (n === "ok") { react(true); P.ok(); } };
  /* слова и подсказки для учителя видны только по кнопке */
  let T = false; try { T = localStorage.getItem("urokTeacher") === "1"; } catch (e) { }
  const tch = () => { document.body.classList.toggle("tch", T); $$(".uTch").forEach(b => b.setAttribute("aria-pressed", T)); };
  document.addEventListener("click", e => { if (!e.target.closest(".uTch")) return; T = !T; try { localStorage.setItem("urokTeacher", T ? "1" : "0"); } catch (x) { } tch(); });
  const BULB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>';  function award(s, quiet) {
    if (!lvNo(s) || got.has(s)) return; got.add(s); bar(); SC.cheer(); tell("level"); if (!quiet && window.bankBeep) window.bankBeep("end");
    const f = find(s), o = el("div", "uGot", `<div><b lang="en">Level ${lvNo(s)} complete!</b><img src="${f.img}" alt=""><span lang="en">${esc(f.en)}</span></div>`); o.setAttribute("role", "status");
    $$(".uGot").forEach(x => x.remove()); document.body.append(o); setTimeout(() => o.remove(), 1900);
  }
  /* события для urok/space.js */
  const tell = d => document.dispatchEvent(new CustomEvent("urok", { detail: d }));
  const place = `${L.grade} класс · ${L.modName} «${L.modEn}»`;
  document.title = `Урок: ${L.title} — ${L.grade} класс`;

  /* что подсказать учителю на каждом этапе */
  const TIP = {
    hi: "Поздоровайтесь, назовите тему, прочитайте миссию и цели вслух. Эти подсказки включаются кнопкой с лампочкой, детям они не нужны. Урок идёт как игра: за каждый уровень класс получает находку, пропущенный уровень можно пройти позже. В конце урока дети сыграют в игру-рефлексию и увидят итоги.",
    wu: "Слова прошлых уроков: дети называют слово по картинке, потом нажимают и проверяют себя. Если слово забыли, нажмите под ним «Повторить»: оно вернётся в конце урока.",
    nw: "Каждое слово — по циклу MPF. 1) Значение: покажите картинку, дети догадываются, что это; слово ещё не пишем. 2) Звучание: дети слушают, повторяют хором 2 раза, потом 2–3 ученика по одному. 3) Написание: показываем слово, читаем вместе. Сначала слышим, потом видим.",
    ow: "Эти слова дети уже встречали. Ученик называет слово по картинке, потом нажимает на карточку и проверяет себя. Можно хором.",
    nt: "Дети открывают тетради и записывают новые слова так же, как на экране: одно слово — одна строчка. Пройдите по классу и проверьте буквы. Кто закончил раньше, выбирает три слова и придумывает с ними фразы вслух.",
    ls: "Аудирование: дети слушают и сначала показывают ответ рукой, потом один ученик нажимает.",
    vx: "Тренируем слова: от узнавания к письму. Пусть ученик скажет ответ вслух, а потом нажмёт.",
    br: "Дети встают. Повторяют слово за диктором и делают движение. 1–2 минуты.",
    gr: "Сначала примеры: пусть дети сами заметят правило и ответят на вопрос. Потом правило и схема. Схему можно перерисовать на доску.",
    gx: "Сначала выбор, потом порядок слов и поиск ошибок. Просите сказать фразу целиком вслух.",
    lp: "Фраза звучит один раз. Повторить можно кнопкой.",
    li: "Сначала дети слушают историю целиком, без текста. Потом читают вопрос и слушают ещё раз. Если классу трудно, откройте текст. После ответов послушайте историю, следя по тексту.",
    sp: "Каждый ребёнок говорит 5–6 своих фраз: выбирает картинку, говорит фразу целиком и только потом слушает образец. Можно по цепочке: один спрашивает, другой отвечает. Кому легко — «Спрятать слова» и своё окончание фразы.",
    ck: "Сначала возвращаются задания, где сегодня были ошибки. Потом три задания по целям урока без подсказок: слово, правило, своя фраза. По итогу видно, что повторить на следующем уроке.",
    tk: "Пары 2–3 минуты. Сначала послушайте образец, потом дети говорят о себе, затем меняются ролями. Послушайте 2–3 пары. Кому трудно, читают образец по ролям; кому легко, говорят со спрятанным образцом.",
    gm: "Игра закрепляет слова и грамматику урока. Можно играть всем классом на доске по очереди.",
    rd: "Дети читают текст про себя, потом отвечают на вопросы. Просите найти в тексте предложение с ответом и прочитать его вслух.",
    wr: "Письмо: ученик пишет сам. Если не успеваете, оставьте на дом.",
    rf: "Игра-рефлексия: ребёнок отвечает вслух, вы слушаете и нажимаете «Готово». Готовить ничего не нужно. Другую игру можно выбрать кнопкой внизу. Потом откройте итоги и домашнее задание."
  };

  /* ---------- каркас ---------- */
  const FLAG = '<svg viewBox="0 0 24 24"><path d="M6 2v20H4V2zM7 3h13l-4 5 4 5H7z"/></svg>';
  const bar = () => {
    $("#uTop").innerHTML = `<a class="uBack" href="konstruktor-urokov.html" aria-label="К конструктору уроков">←</a><div class="uTtl"><span>${esc(place)}</span><b>${esc(L.title)}</b></div><button type="button" class="uTch" title="Подсказки учителю" aria-label="Подсказки учителю">${BULB}</button>
      <ol class="uMap" aria-label="Уровни урока">${S.map((s, i) => { const g = got.has(s), n = lvNo(s); return `<li class="${g ? "got" : i < at ? "done" : ""}${i === at ? " now" : ""}"><button type="button" data-go="${i}" title="${esc(s.title)}" aria-label="${lvName(s)}: ${esc(s.title)}${g ? ", находка собрана" : ""}"${i === at ? ' aria-current="step"' : ""}>${g ? `<img src="${find(s).img}" alt="">` : n || (s.kind === "hi" ? FLAG : STAR)}</button>${i === at ? `<img class="uHere" src="${pose("joy")}" alt="">` : ""}</li>`; }).join("")}</ol><div class="uProg" aria-hidden="true"><i style="width:${Math.round(at / Math.max(1, S.length - 1) * 100)}%"></i></div>`;
    const map = $(".uMap"), now = $(".uMap .now"); map.classList.toggle("lots", S.length > 15); if (now) map.scrollLeft = now.offsetLeft - map.clientWidth / 2 + 20;
    tch(); $$("#uTop [data-go]").forEach(b => b.onclick = () => go(+b.dataset.go));
  };
  const nav = (next = "Дальше →", ok = true) => {
    const n = el("div", "uNav"); n.innerHTML = `${at ? '<button type="button" class="btn light" id="uPrev">← Назад</button>' : "<span></span>"}<button type="button" class="btn honey" id="uNext"${ok ? "" : " hidden"}>${next}</button>`;
    $("#uPrev", n) && ($("#uPrev", n).onclick = () => go(at - 1)); $("#uNext", n).onclick = () => { const s = S[at]; if (!s.ex && !s.test || res[s.code]) award(s); go(at + 1); }; return n;
  };
  /* фаза урока: цвет и дракончик в шапке этапа */
  const PH = { hi: "start", wu: "start", ow: "start", nw: "new", nt: "new", ls: "new", gr: "new", ck: "end", rf: "end" }, PHN = { start: "Начало урока", new: "Новое", work: "Тренировка", end: "Итог" };
  const PET = { start: "d_point", new: "d_point", work: "d_joy", end: "d_joy" }, phase = s => PH[s.kind] || "work";
  const head = (s, sub) => { const f = phase(s), c = S[at], src = pose(s.kind === "gr" ? "think" : PET[f].slice(2)), n = lvNo(c);
    const cap = `<div class="uCap"><span class="uPh ph-${f}"><b>${lvName(c)}</b><span class="uT"> · ${PHN[f]} · ≈ ${s.min} мин</span></span><h2>${esc(s.title)}</h2></div>`, low = sub ? `<p class="uSub">${sub}</p>` : "";
    return `<div class="uHead">${n ? `<div class="uTalkie"><img class="uPet" src="${src}" data-src="${src}" alt=""><div class="uPan">${cap}<div class="uBub" aria-live="off"><p>${esc(line(c))}</p></div>${low}</div><div class="uSil${got.has(c) ? " open" : ""}" aria-hidden="true"><img src="${find(c).img}" alt=""></div></div>` : cap + low}</div>`; };
  const teacher = s => { const t = TIP[s.kind]; return t ? `<details class="uTip"><summary><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>Подсказка учителю</summary><p>${esc(t)}</p></details>` : ""; };
  function go(i) {
    if (i < 0 || i >= S.length) return; window.bankHush && window.bankHush(); clearInterval(timer); later.splice(0).forEach(clearTimeout); at = i; bar();
    const s = S[at], card = el("section", "uCard k-" + s.kind + (s.ex ? " isEx" : "")); box.replaceChildren(card); (VIEW[s.kind] || VIEW.ex)(s, card);
    scrollTo({ top: 0, behavior: "instant" }); const h = $("h2", card) || $("h1", card); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }
  let timer, finale = false; const later = [], wait = (f, ms) => later.push(setTimeout(f, ms));

  /* ---------- упражнение банка ---------- */
  function exercise(s, card, intro) {
    card.innerHTML = head(s, intro) + teacher(s); const host = el("div", "uEx"); card.append(host);
    new MutationObserver(m => { if (m.some(x => x.type === "attributes" ? x.target.classList.contains("no") && !/\bno\b/.test(x.oldValue || "") : [...x.addedNodes].some(n => n.nodeType === 1 && n.matches(".msg.no")))) react(false); }).observe(host, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"], attributeOldValue: true });
    const run = () => window.bankMount(s.ex, host, r => { if (s.story) $(".uStory", card).classList.add("open"); res[s.code] = Object.assign(r, { title: s.title, ex: s.ex.t }); result(s, host, r); }), dress = () => P.mount(host, s.ex, Math.max(0, nth(s)), find(s).img, pose("point"), TEEN);
    run(); dress(); card.append(nav("Пропустить →"));
    function result(s, host, r) {
      award(s, true); const mv = lvNo(s) % 2 ? MOVE[(lvNo(s) >> 1) % MOVE.length] : null; wait(() => say("Great job!" + (mv ? " " + mv[0] : "")), 700); clearTimeout(calm); const bub = $(".uBub", card); if (bub) { bub.className = "uBub yes"; bub.innerHTML = `<p>Ура, находка наша! Идём дальше.</p>`; $(".uPet", card).src = pose("joy"); }
      host.className = "uEx"; host.innerHTML = `<div class="uRes">${stars(r)}<h3 lang="en">${r.good === r.n ? "Excellent!" : praise()}</h3><p>С первого раза: <b>${r.good} из ${r.n}</b></p>${mv ? `<div class="uMove"><b lang="en">${mv[0]}</b>${ear(mv[0])}<span>${mv[1]}</span></div>` : ""}${r.bad.length ? `<div class="rep"><h4>Повторить</h4><ul lang="en">${r.bad.map(b => `<li>${b}</li>`).join("")}</ul></div>` : ""}<button type="button" class="btn light" id="uAgain">Ещё раз</button></div>`;
      $("#uAgain", host).onclick = () => { host.innerHTML = ""; run(); dress(); }; $("#uNext").textContent = "Дальше →"; $("#uNext").focus({ preventScroll: true });
    }
  }

  /* картинка слова: из данных урока или из словаря urok/pics.js */
  const art = w => w.pic ? tok(w.pic) : (window.UROK_ART && UROK_ART(L.id, w.en)) || `<span class="ru" lang="ru">${esc(w.ru)}</span>`;
  const artOf = (w, id) => w.pic ? tok(w.pic) : (window.UROK_ART && UROK_ART(id, w.en)) || `<span class="ru" lang="ru">${esc(w.ru)}</span>`;
  const goalsHtml = g => `<ul class="uGoals">${g.map(x => `<li class="${x.ok ? "ok" : "no"}"><span>${esc(x.goal)}</span><b>${x.ok ? "получилось" : "повторить"}</b></li>`).join("")}</ul>`;
  /* картинка к карточке фразы: «a red car», «under the table», «six o’clock» */
  const NUM = "one two three four five six seven eight nine ten eleven twelve".split(" "), WHO = { sam: "who/sam", ann: "who/ann", ben: "who/ben", kate: "who/kate", tom: "who/tom", max: "cafe/max" }, COL = { red: "#D9392F", blue: "#3E7CC0", green: "#4E9A4A", yellow: "#F4C430", white: "#fff", brown: "#8A5A33", purple: "#8A5BB5", grey: "#9AA1AB", orange: "#F08A2C" };
  const CW = (() => { const o = UROK_LESSON.order(), k = o.findIndex(x => x.id === L.id), out = []; for (let j = k; j >= 0; j--) UROK_LESSON.words(window.UROK[o[j].id] || {}).forEach(w => out.push({ w, id: o[j].id, e: w.en.toLowerCase().replace(/^(a|an|the) /, "") })); return out; })();
  function picOf(c, ask) {
    const fx = (window.UROK_SPEAK_PIC || {})[c]; if (fx != null) return fx.includes("*") ? tok(fx) : fx && `<img src="igry/img/${fx}.webp" alt="">`; const t = c.toLowerCase(); if (WHO[t]) return tok(WHO[t]); let m = t.match(/^(\w+) o’clock$/); if (m) return tok("clock:" + (NUM.indexOf(m[1]) + 1));
    m = t.match(/^(on|under|in|behind|next to) the (bed|table|desk|chair|sofa|box|lamp)$/); if (m) return tok(`${/cat/i.test(ask) ? "cat" : "ball"}@${m[1].split(" ")[0]}@${m[2]}`);
    const look = q => { const p = " " + q.replace(/[^a-z’ -]/g, " ") + " ", at = e => Math.max(...[e, e + "s", e + "es", e.replace(/y$/, "ies"), e.replace(/s$/, "")].map(x => p.lastIndexOf(" " + x + " ") + (p.includes(" " + x + " ") ? x.length : 0))); let b = null; const L1 = CW.map(x => Object.assign({ at: at(x.e) }, x)).filter(x => x.at > 0); L1.forEach(x => { if (!b || x.at > b.at || x.at === b.at && x.e.length > b.e.length) b = x; }); if (b && !/^\{#/.test(b.w.pic)) { const h = artOf(b.w, b.id); if (!/class="ru"/.test(h)) return h; }
      const BW = window.BANK_WORDS || {}, k = p.trim().split(" ").reverse().flatMap(x => [x, x.replace(/s$/, ""), x.replace(/es$/, "")]).find(x => BW[x]); return k ? `<img src="igry/img/${BW[k][0]}.webp" alt="">` : ""; };
    const of = t.match(/ of (.+)$/), h = of && look(of[1]) || look(t), col = Object.keys(COL).find(x => new RegExp("\\b" + x + "\\b").test(t)); if (col && !h) return tok(COL[col]); return h && col ? h + `<i class="uCol" style="background:${COL[col]}"></i>` : h;
  }
  const VIEW = {
    demo(s, card) {
      card.innerHTML = `<div class="uHi"><img src="${pose("point")}" alt="" width="200"><div><span class="uNo">Демо урока</span><h1>Это было начало урока</h1>
        <p>Дальше: новые слова, правило, тренировка, игра, письмо и итог. Весь урок, все игры-задания и личный кабинет — по подписке, ${window.MG ? MG.price : 449} ₽ за 30 дней.</p>
        <p><a class="btn honey" href="podpiska.html">Открыть доступ</a> <a class="btn light" href="podpiska.html#login">Я уже оплатил(а) — войти</a></p></div></div>`;
      card.append(nav("", false));
    },
    hi(s, card) {
      card.innerHTML = SC.hero + `<div class="uHi"><div class="uWho"><img id="uHero" src="${pose("joy")}" alt="" width="220"><p>Кто пойдёт с тобой?</p><div role="radiogroup" aria-label="Выбери спутника">${Object.keys(HERO).map(k => `<button type="button" role="radio" data-h="${k}" aria-checked="${k === hero}" aria-label="${HERO[k][0]}"><img src="${HERO[k][1]("joy")}" alt=""></button>`).join("")}</div></div><div><p class="hand" lang="en">${TEEN ? "Hello, everyone!" : "Hello, children!"}</p><span class="uNo">${esc(place)}</span><h1>${esc(L.title)}</h1>
        <div class="uQuest"><div><span>Твоя миссия</span><b>${esc(Q.title)}</b><p>${esc(Q.text)}</p><small>За каждый уровень — новая находка.</small></div><ul aria-hidden="true">${Q.items.slice(0, 3).map(f => `<li><img src="${f.img}" alt=""></li>`).join("")}<li>?</li></ul></div>
        <h3>Сегодня на уроке ты научишься:</h3><ul class="uCan">${L.can.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
        <p class="uSm"><span class="uT">Уровней: ${LV.length}. Около ${S.reduce((n, x) => n + x.min, 0)} минут.</span><span id="uNoVoice" hidden> <b>На этом устройстве нет английского голоса:</b> слова не озвучиваются, читайте их вслух сами.</span></p></div></div>` + teacher(s);
      $$(".uWho button", card).forEach(b => b.onclick = () => { hero = b.dataset.h; try { localStorage.setItem(HKEY, hero); } catch (e) { } $$(".uWho button", card).forEach(x => x.setAttribute("aria-checked", x === b)); const i = $("#uHero", card); i.src = pose("joy"); i.classList.remove("hop"); void i.offsetWidth; i.classList.add("hop"); bar(); });
      card.append(nav("Начать игру →")); $(".uNav span", card).outerHTML = `<button type="button" class="uTch wide">${BULB}Подсказки учителю</button>`; tch(); setTimeout(() => { const n = $("#uNoVoice"); if (n && !voice()) n.hidden = false; }, 1500);
    },
    /* слова прошлых уроков: назвать по картинке, проверить себя; забытое слово помечаем, оно вернётся в «Проверь себя» */
    wu(s, card) {
      const W = s.recall, again = new Set(), open = new Set();
      card.innerHTML = head(s, "Назови слово по картинке, потом нажми и проверь себя.") + teacher(s) + `<div class="uSumW old again"><ul lang="en">${W.map((w, k) => `<li><button type="button" class="uFlip" data-say="${esc(w.en)}"><span class="p">${artOf(w, w.id)}</span><b>${esc(w.en)}</b></button><button type="button" class="uRe" lang="ru" aria-pressed="false" aria-label="Повторить слово ${esc(w.en)}" hidden>Повторить</button></li>`).join("")}</ul></div>`;
      const save = () => res[s.code] = { title: s.title, good: W.length - again.size, n: W.length, bad: [...again].map(k => `<b>${esc(W[k].en)}</b>`), raw: [...again].map(k => ({ k: "C", t: "Слово", how: "Как это по-английски?", it: [`{${W[k].pic ? W[k].pic.replace(/^\{|\}$/g, "") : `art:${W[k].id}/${W[k].en}`}}`, W[k].en, ...mix(W.filter((x, j) => j !== k)).slice(0, 2).map(x => x.en)].join("|"), html: `<b>${esc(W[k].en)}</b>` })) };
      $$("li", card).forEach((li, k) => { const re = $(".uRe", li); $(".uFlip", li).onclick = e => { e.currentTarget.classList.add("open"); re.hidden = false; open.add(k); save(); }; re.onclick = () => { again.has(k) ? again.delete(k) : again.add(k); re.setAttribute("aria-pressed", again.has(k)); save(); }; });
      card.append(nav());
    },
    /* история на слух: текст закрыт, пока дети не ответят */
    li(s, card) {
      exercise(s, card, "");
      const b = el("div", "uStory"), v = voice(); b.innerHTML = `<div><b lang="en">${esc(s.story.t)}</b><button type="button" class="btn honey" id="uPlay">Послушать историю</button><button type="button" class="btn light" id="uText" aria-expanded="false">Показать текст</button></div><p lang="en">${esc(s.story.text)}</p>`;
      $(".uEx", card).before(b); const t = $("#uText", b), p = $("#uPlay", b); let on = false;
      const show = o => { b.classList.toggle("open", o); }; t.onclick = () => show(!b.classList.contains("open"));
      new MutationObserver(() => { const o = b.classList.contains("open"); t.textContent = o ? "Спрятать текст" : "Показать текст"; t.setAttribute("aria-expanded", o); refit(); }).observe(b, { attributes: true, attributeFilter: ["class"] });
      p.onclick = () => { if (on) { on = false; window.bankHush(); p.textContent = "Послушать историю"; return; } on = true; p.textContent = "Остановить"; if (say(s.story.text, () => { on = false; p.textContent = "Послушать ещё раз"; }) === false) { on = false; show(true); p.hidden = true; } };
      if (!v) setTimeout(() => { if (!voice() && b.isConnected) show(true); }, 1500);
    },
    /* своя фраза: картинка встаёт в пропуск, ребёнок говорит фразу целиком и потом слушает образец */
    sp(s, card) {
      const [a, z] = s.say.split("___"), n = new Set(); let hide = L.level === "confident";
      card.innerHTML = head(s, "Нажми на картинку, скажи фразу целиком, потом послушай.") + teacher(s) + `<div class="uSp"><div class="uPhrase">${s.ask ? `<p class="ask" lang="en">${esc(s.ask)}${ear(s.ask)}</p>` : ""}<p class="ans" lang="en" aria-live="polite">${esc(a)}<span class="slot">&nbsp;</span>${esc(z)}<span class="e"></span></p></div>
        <ul lang="en">${s.cards.map((c, k) => { const p = picOf(c, s.ask); return `<li><button type="button" class="uPick${p ? "" : " np"}" data-k="${k}" aria-label="${esc(c)}">${p ? `<span class="p">${p}</span>` : ""}<b>${esc(c)}</b></button></li>`; }).join("")}</ul>
        <p class="uMore"><button type="button" class="btn light" id="uHid"></button><span>Сказано фраз: <b id="uSaid">0</b>. Теперь закончи фразу по-своему!</span></p></div>`;
      const sp = $(".uSp", card), h = $("#uHid", card), lab = () => { sp.classList.toggle("hid", hide); h.textContent = hide ? "Показать слова" : "Спрятать слова"; }; h.onclick = () => { hide = !hide; lab(); }; lab();
      $$(".uPick", card).forEach(b => b.onclick = () => { const k = +b.dataset.k, c = s.cards[k]; n.add(k); window.bankBeep && window.bankBeep("tap"); $$(".uPick", card).forEach(x => x.classList.toggle("on", x === b)); b.classList.add("ok"); const sl = $(".slot", card); sl.textContent = a ? c : c[0].toUpperCase() + c.slice(1); sl.classList.add("full"); $(".ans .e", card).innerHTML = ear(s.say.replace("___", c)); $("#uSaid", card).textContent = n.size; });
      card.append(nav());
    },
    /* проверь себя: сначала то, что сегодня не получилось, потом по одному заданию на каждую цель — без подсказок */
    ck(s, card) {
      const err = Object.entries(res).filter(([c]) => c !== s.code && !/^(li|rd)/.test(c)).flatMap(([c, r]) => (r.raw || []).map(x => Object.assign({ from: r }, x))), Tq = [...err.slice(0, 4).map(x => ({ back: x, ex: { k: x.k, t: x.t, how: x.how, items: [x.it] } })), ...s.test], nb = Math.min(err.length, 4); let i = 0, fixed = 0; const goals = [];
      card.innerHTML = head(s, "") + teacher(s) + `<p class="uCkN" role="status"></p><div class="uEx"></div>`; const host = $(".uEx", card), lab = $(".uCkN", card);
      card.append(nav("Пропустить →"));
      const step = () => {
        if (i >= Tq.length) return fin(); const q = Tq[i]; lab.innerHTML = q.back ? `<b>Попробуй ещё раз</b> ${i + 1} из ${nb}` : `<b>${esc(q.goal)}</b> задание ${i - nb + 1} из ${s.test.length}, без подсказок`;
        if (q.ex) { host.innerHTML = ""; window.bankMount(Object.assign({}, q.ex, { test: !q.back, go: "Дальше →" }), host, r => { if (q.back) { if (r.good) { fixed++; const f = q.back.from, j = f.bad.indexOf(q.back.html); if (j >= 0) f.bad.splice(j, 1); f.raw = f.raw.filter(x => x.it !== q.back.it); } } else goals.push({ goal: q.goal, ok: !!r.good, bad: r.bad }); i++; step(); }); P.mount(host, q.ex, i, find(s).img, pose("point"), TEEN); return; }
        const [a, z] = q.say.split("___"), full = q.say.replace("___", q.card); host.className = "uEx uSp test"; host.innerHTML = `<div class="uPhrase">${q.ask ? `<p class="ask" lang="en">${esc(q.ask)}${ear(q.ask)}</p>` : ""}<p class="ans" lang="en">${esc(a)}<span class="slot">&nbsp;</span>${esc(z)}<span class="e"></span></p></div><div class="one">${picOf(q.card, q.ask) || `<b lang="en">${esc(q.card)}</b>`}</div><div class="fb"><p>Скажи фразу целиком. Получилось?</p><button type="button" class="btn" data-ok="1">Получилось</button> <button type="button" class="btn light" data-ok="">Ещё потренируем</button></div>`;
        $$("[data-ok]", host).forEach(b => b.onclick = () => { goals.push({ goal: q.goal, ok: !!b.dataset.ok, bad: b.dataset.ok ? [] : [esc(full)] }); const sl = $(".slot", host); sl.textContent = a ? q.card : q.card[0].toUpperCase() + q.card.slice(1); sl.classList.add("full"); $(".e", host).innerHTML = ear(full); say(full); $(".fb", host).innerHTML = `<button type="button" class="btn honey" id="bkNext">Дальше →</button>`; $("#bkNext", host).onclick = () => { i++; step(); }; });
      };
      const fin = () => {
        const good = goals.filter(g => g.ok).length; res[s.code] = { title: s.title, good, n: goals.length, bad: goals.flatMap(g => g.bad), goals }; award(s, true); lab.textContent = "";
        host.className = "uEx"; host.innerHTML = `<div class="uRes">${stars(res[s.code])}<h3 lang="en">${good === goals.length ? "Excellent!" : good * 2 < goals.length ? "Good try!" : praise()}</h3>${goalsHtml(goals)}${nb ? `<p>Ошибок исправлено: <b>${fixed} из ${nb}</b></p>` : ""}</div>`;
        $("#uNext", card).textContent = "Дальше →"; $("#uNext", card).focus({ preventScroll: true });
      };
      step();
    },
    ex: (s, card) => exercise(s, card, ""),
    /* тетрадь: слово в начале строки, одно слово — одна строчка; больше шести слов — разворот */
    nt(s, card) {
      const W = s.part.map(k => L.words[k].en), n = W.length > 6 ? Math.ceil(W.length / 2) : W.length, page = a => `<ol>${a.map(w => `<li>${esc(w)}</li>`).join("")}${a.length < n || W.length < 4 ? "<li aria-hidden=\"true\"></li>".repeat(Math.max(n - a.length, W.length < 4 ? 4 - W.length : 0)) : ""}</ol>`;
      card.innerHTML = head(s, "Одно слово — одна строчка.") + teacher(s) + `<div class="uNote${W.length > n ? " two" : ""}" lang="en">${page(W.slice(0, n))}${W.length > n ? page(W.slice(n)) : ""}</div><p class="uFast"><b>Кто закончил раньше:</b> выбери три слова и скажи с ними фразы.</p>`;
      card.append(nav("Слова записаны →"));
    },
    /* Новые слова по базовому циклу MPF: Meaning → Pronunciation → Form.
       Значение даёт картинка (или русское слово, если картинки нет), потом слово звучит и его повторяют, и только потом видим, как оно пишется. */
    nw(s, card) {
      const W = (s.part || L.words.map((_, k) => k)).map(k => L.words[k]), STEP = [["Значение", "Смотрим"], ["Звучание", "Слушаем и повторяем"], ["Написание", "Читаем"]];
      let i = 0, step = 0, end = false; const seen = new Set();
      card.innerHTML = head(s, "") + teacher(s) + `<ol class="uMpf">${STEP.map(([a, b], k) => `<li data-k="${k}"><button type="button"><b><i class="uK">${k + 1}</i><i class="uT">${"MPF"[k]}</i></b><span>${b}</span><small class="uT">${a}</small></button></li>`).join("")}</ol>
        <div class="uWord" aria-live="polite"></div>
        <div class="uArrows"><button type="button" class="btn light" id="uW0" aria-label="Назад">←</button><span class="uCnt"><span class="uDots" aria-hidden="true">${W.map(() => "<i></i>").join("")}</span><span id="uWn"></span></span><button type="button" class="btn" id="uW1"></button></div>`;
      /* люди на картинке: спрашиваем «Кто это?», а не «Что это?» */
      const isWho = w => /^\{?(family\/|who\/|jobs\/|teen\/p_|teen\/a_|animals\/|zoo\/)/.test(w.pic) || /^(teacher|friend|boy|girl|baby|man|woman|men|women|children|child|pupil|kid|clown|king|queen|prince|princess|pirate|farmer|policeman|police officer|fireman|firefighter|cook|chef|driver|pilot|singer|dancer|family|parents|mum|dad|mummy|daddy|grandma|grandpa|granny|sister|brother|aunt|uncle|cousin|painter|taxi driver|dentist|hero|best friend|grandparents|pet|wolf|cow|spider|sheep|goat|hen|goose|parrot|budgie|goldfish|guinea pig|camel|cobra|rhino|leopard|deer|seal|lizard)s?$/i.test(w.en.trim());
      const pic = art, odd = w => !w.pic && (/(ть|ться|ти|ый|ий|ой|ая)$/.test(w.ru.split(/[,;(]/)[0].trim()) || /^(very|yes|no|hello|goodbye|then|after that|finally|first|yesterday|last |at the|upstairs|downstairs|inside|outside|together|abroad|opposite|good |turn |plus|minus|equals|close|stand|sit)/i.test(w.en));
      const ask = w => { const k = w.pic ? "" : UROK_ART.kind(L.id, w.en); return k === "num" && /^\d/.test(w.ru) ? "Какое это число?" : k === "leaf" ? (/day$/.test(w.en) ? "Какой это день недели?" : "Какой это месяц?") : odd(w) || k ? "Какое это слово? Как ты думаешь?" : isWho(w) ? "Кто это? Как ты думаешь?" : "Что это? Как ты думаешь?"; };
      const rus = w => w.ru && !/^\{#/.test(w.pic) ? `<details class="ru"${odd(w) ? " open" : ""}><summary>Как это по-русски?</summary><span>${esc(w.ru)}</span></details>` : "";
      const spell = w => w.en.split("").map((c, k) => c === " " ? "<i> </i>" : `<i style="animation-delay:${k * 70}ms"${L.abc && !k ? ' class="first"' : ""}>${esc(c)}</i>`).join("");
      const show = () => {
        later.splice(0).forEach(clearTimeout); window.bankHush && window.bankHush();
        $$(".uMpf li", card).forEach((li, k) => { li.className = end ? "ok" : k === step ? "now" : k < step ? "ok" : ""; });
        $$(".uDots i", card).forEach((d, k) => d.className = !end && k === i ? "now" : seen.has(k) ? "ok" : "");
        const box = $(".uWord", card); card.classList.toggle("fin", end);
        if (end) {
          box.className = "uWord all"; box.innerHTML = `<div class="uSumW"><h3>Все новые слова${s.part && L.words.length > W.length ? " этой части" : ""}</h3><p>Назови каждое слово по картинке, потом нажми и проверь себя.</p><ul lang="en">${W.map(w => `<li><button type="button" class="uFlip" data-say="${esc(w.en)}"><span class="p">${pic(w)}</span><b>${esc(w.en)}</b></button></li>`).join("")}</ul></div>`;
          $$(".uFlip", box).forEach(b => b.onclick = () => b.classList.add("open"));
          $(".uDots", card).hidden = true; $("#uWn").textContent = "Готово"; $("#uW1").textContent = "Ещё раз сначала"; $("#uW0").disabled = false; return;
        }
        const w = W[i]; box.className = "uWord st" + step; $(".uDots", card).hidden = false;
        if (step === 0) box.innerHTML = `<div class="pic">${pic(w)}</div><p class="q">${ask(w)}</p>`;
        if (step === 1) { box.innerHTML = `<div class="pic sm">${pic(w)}</div><div class="uSay">${ear(w.en)}<ol class="uRep"><li>Слушай</li><li>Повтори хором — 2 раза</li><li>Скажи сам</li></ol></div><p class="en hide" aria-hidden="true">• • •</p>`;
          const rep = $$(".uRep li", box), lit = k => rep.forEach((x, j) => x.className = j < k ? "ok" : j === k ? "now" : "");
          lit(0); wait(() => say(w.en, () => wait(() => say(w.en), 500)), 250); wait(() => lit(1), 2600); wait(() => lit(2), 7000); }
        if (step === 2) { box.innerHTML = `<div class="pic sm">${pic(w)}</div><p class="en spell" lang="en">${spell(w)}</p>${ear(w.en)}${rus(w)}`; seen.add(i); wait(() => say(w.en), 300 + w.en.length * 70); }
        $("#uWn").textContent = `${i + 1} из ${W.length}`; $("#uWn").title = "Слово"; $("#uW0").disabled = !i && !step;
        $("#uW1").textContent = step === 0 ? "Послушать →" : step === 1 ? "Как пишется →" : i < W.length - 1 ? "Следующее слово →" : "Все слова →";
      };
      $("#uW1", card).onclick = () => { if (end) { end = false; i = 0; step = 0; } else if (step < 2) step++; else if (i < W.length - 1) { i++; step = 0; } else end = true; show(); };
      $("#uW0", card).onclick = () => { if (end) end = false; else if (step) step--; else if (i) { i--; step = 2; } show(); };
      $$(".uMpf button", card).forEach(b => b.onclick = () => { if (end) return; step = +b.parentNode.dataset.k; show(); });
      card.append(nav()); show();
    },
    /* знакомые слова: вспоминаем по картинке, проверяем нажатием */
    ow(s, card) {
      const W = s.part.map(k => L.words[k]);
      card.innerHTML = head(s, "Эти слова ты уже знаешь. Назови слово, потом нажми на карточку и проверь себя.") + teacher(s) + `<div class="uSumW old"><ul lang="en">${W.map(w => `<li><button type="button" class="uFlip" data-say="${esc(w.en)}"><span class="p">${art(w)}</span><b>${esc(w.en)}</b></button></li>`).join("")}</ul></div>`;
      $$(".uFlip", card).forEach(b => b.onclick = () => b.classList.add("open"));
      card.append(nav());
    },
    br(s, card) {
      const pool = []; for (let k = UROK_LESSON.order().findIndex(o => o.id === L.id); k >= 0 && pool.length < 6; k--) { const o = UROK_LESSON.order()[k], u = window.UROK[o.id]; if (u) UROK_LESSON.words(u).filter(w => w.pic && !/^\{/.test(w.pic)).forEach(w => pool.length < 8 && !pool.some(x => x.en === w.en) && pool.push(w)); }
      const ACT = ["Хлопни в ладоши и скажи:", "Подпрыгни и скажи:", "Шагай на месте и скажи:", "Потянись вверх и скажи:", "Присядь и скажи шёпотом:", "Покружись и скажи громко:"], W = mix(pool).slice(0, 6);
      card.innerHTML = head(s, "Встань! Повторяй слово за диктором и делай движение.") + teacher(s) + `<div class="uBreak"><img src="${pose("point")}" alt="" width="200"><button type="button" class="btn honey big" id="uGo">Начать зарядку</button></div>`;
      $("#uGo", card).onclick = () => { let k = 0; const step = () => { if (k >= W.length) { clearInterval(timer); $(".uBreak", card).innerHTML = `<p class="hand" lang="en">Great job!</p><p>Садитесь. Продолжаем урок.</p>`; return; }
          const w = W[k++]; $(".uBreak", card).innerHTML = `<p class="act">${ACT[(k - 1) % ACT.length]}</p><div class="pic">${tok(w.pic)}</div><p class="en" lang="en">${esc(w.en)}</p><div class="uDots">${W.map((_, j) => `<i class="${j < k ? "ok" : ""}"></i>`).join("")}</div>`; say(w.en, () => wait(() => say(w.en), 350)); };
        step(); timer = setInterval(step, 5200); };
      card.append(nav());
    },
    gr(s, card) {
      card.innerHTML = head(Object.assign({}, s, { title: s.rev ? "Вспомним правило" : "Грамматика" }), "Сначала посмотри на примеры. Что ты замечаешь?") + teacher(s);
      const cards = s.cards.map(c => Object.assign({}, UROK_GRAM[c], L.over[c] || {})), text = x => cut(x)[0], shown = new Set(), mine = (G, k) => { if (cards.length < 2) return L.ex; const own = L.ex.filter(x => new RegExp(G.hl).test(text(x))), fresh = own.filter(x => !shown.has(x)), got = fresh.length ? fresh : own.length ? own : k ? [] : L.ex; got.forEach(x => shown.add(x)); return got; };
      cards.forEach((G, k) => {
        const re = new RegExp(G.hl, "g"), ex = mine(G, k), part = el("div", "uGram");
        const hl = t => esc(t).replace(re, m => `<mark>${m}</mark>`);
        const chip = f => esc(f).replace(/\[([^\]]+)\]/g, '<span class="s">$1</span>').replace(/\{([^}]+)\}/g, '<span class="k">$1</span>');
        part.innerHTML = `<h3>${esc(G.t)}</h3>${ex.length ? `<div class="uSee"><h4>1. Посмотри и послушай</h4><ul>${ex.map(x => { const [t, p] = cut(x); return `<li>${p ? `<span class="p">${tok(p)}</span>` : ""}<span class="t" lang="en">${hl(t)}</span>${ear(t.replace(/ — /g, ". "))}</li>`; }).join("")}</ul></div>` : ""}
          <div class="uAsk"><h4>${ex.length ? "2" : "1"}. Что ты заметил?</h4><p>${esc(G.ask.q)}</p><div class="opts short"></div><div class="fb" aria-live="polite"></div></div>
          <div class="uRule" hidden><h4>${ex.length ? "3" : "2"}. Правило</h4><p class="why">${esc(G.why)}</p><ul>${G.rule.map(r => `<li>${esc(r)}</li>`).join("")}</ul><div class="uForm" lang="en">${G.form.map(f => `<p>${chip(f)}</p>`).join("")}</div>${G.tip ? `<div class="uMind"><b>Запомни:</b> <span class="no" lang="en"><s>${esc(G.tip[0])}</s></span> <span class="ok" lang="en">${esc(G.tip[1])}</span></div>` : ""}</div>`;
        const o = $(".opts", part), fb = $(".fb", part); let miss = 0;
        mix(G.ask.o).forEach(x => { const b = el("button", "opt", esc(x)); b.type = "button"; if (!/[а-я]/i.test(x)) b.lang = "en";
          b.onclick = () => { if (x === G.ask.o[0]) { b.classList.add("ok"); $$("button", o).forEach(y => y.disabled = true); fb.innerHTML = `<div class="msg ok"><b lang="en">${praise()}</b></div>`; open(); }
            else { b.classList.add("no"); b.disabled = true; miss++; fb.innerHTML = `<div class="msg no"><b lang="en">Try again!</b> <span>Посмотри на примеры ещё раз.</span></div>`; if (miss > 1) open(); } }; o.append(b); });
        const open = () => { const r = $(".uRule", part); if (!r.hidden) return; r.hidden = false; r.scrollIntoView({ block: "nearest", behavior: "smooth" }); };
        card.append(part);
      });
      card.append(nav());
    },
    tk(s, card) {
      const [task, ...lines] = L.talk;
      card.innerHTML = head(s, esc(task)) + teacher(s) + `<div class="uTalk"><p class="how">1. Послушайте образец. 2. Разыграйте его с соседом, но говорите о себе. 3. Поменяйтесь ролями.</p>
        <div class="uChat" lang="en">${lines.map((t, k) => `<div class="b ${k % 2 ? "r" : "l"}"><span class="who">${k % 2 ? "B" : "A"}</span><p>${esc(t)}</p>${ear(t)}</div>`).join("")}</div>
        ${voice() ? '<button type="button" class="btn light" id="uAll">Послушать весь разговор</button>' : ""} <button type="button" class="btn light" id="uHid">Спрятать образец</button></div>`;
      const hd = $("#uHid", card); hd.onclick = () => hd.textContent = $(".uChat", card).classList.toggle("hid") ? "Показать образец" : "Спрятать образец";
      const all = $("#uAll", card); if (all) all.onclick = () => { let k = 0; const next = () => { if (k < lines.length) say(lines[k++], next); }; next(); };
      card.append(nav("Мы поговорили →"));
    },
    gm(s, card) {
      const g = s.game;
      card.innerHTML = head(s, `<span lang="en">${esc(g.title)}</span>. <span class="uT">Поиграйте около ${s.min} минут. Закончить можно раньше: нажмите «Дальше».</span>`) + teacher(s) + `<div class="uGame"><iframe src="${esc(gUrl(g))}" title="Игра ${esc(g.title)}" allow="autoplay"></iframe></div><p class="uSm"><a href="${esc(gUrl(g))}" target="_blank" rel="noopener">Открыть игру в новой вкладке</a></p>`;
      const f = $("iframe", card), hide = () => { try { const d = f.contentDocument; if (!d || !d.head || d.getElementById("uHide")) return !!(d && d.getElementById("uHide")); const st = d.createElement("style"); st.id = "uHide"; st.textContent = ".back,.tInfo,footer{display:none!important}"; d.head.append(st); return true; } catch (e) { return true; } };
      f.onload = hide; let tries = 0; const tick = setInterval(() => { if ((f.contentDocument && f.contentDocument.URL !== "about:blank" && hide()) || ++tries > 200) clearInterval(tick); }, 50);
      card.append(nav());
    },
    /* рефлексия: одна из трёх игр (чемодан, торт, тропа к сундуку), от урока к уроку они чередуются; после игры — итоги */
    rf(s, card) {
      const G = [["reflection-suitcase", "Чемодан"], ["reflection-cake", "Торт"], ["reflection-treasure", "Тропа к сундуку"]]; let k = Math.max(0, UROK_LESSON.order().findIndex(o => o.id === L.id)) % 3;
      card.classList.add("rfGame"); card.innerHTML = head(s, "") + teacher(s) + `<div class="uGame"><iframe title="Рефлексия" allow="autoplay"></iframe></div>`;
      $(".uCap h2", card).textContent = "Рефлексия"; const f = $("iframe", card);
      f.onload = () => { try { const d = f.contentDocument, st = d.createElement("style"); st.textContent = "a.round,#look,.tInfo,footer{display:none!important}"; d.head.append(st); } catch (e) { } };
      const n = nav("К итогам урока →"), swap = el("button", "btn light uSwap"); swap.type = "button"; n.insertBefore(swap, $("#uNext", n));
      const load = () => { f.src = `igry/${G[k][0]}.html?${TEEN ? "teen" : "kids"}`; swap.textContent = "Другая игра: " + G[(k + 1) % 3][1]; }; swap.onclick = () => { k = (k + 1) % 3; load(); };
      $("#uNext", n).onclick = () => { const c = el("section", "uCard k-rf"); box.replaceChildren(c); VIEW.sum(s, c); scrollTo({ top: 0, behavior: "instant" }); $("#uPrev", c).onclick = () => go(at); };
      card.append(n); load();
    },
    sum(s, card) {
      const done = Object.values(res), good = done.reduce((n, r) => n + r.good, 0), all = done.reduce((n, r) => n + r.n, 0), bad = [...new Set(done.flatMap(r => r.bad))].slice(0, 12);
      const full = got.size === LV.length, guests = (TEEN ? ["leo_joy", "zoe_joy", "max_joy", "dog_happy", "team_zoe"].map(x => `igry/img/teen/${x}.webp`).filter(g => g !== pose("joy")) : ["igry/img/ask/d_point.webp", ...SC.GUESTS]).filter(g => g !== pose("point")).slice(0, 4);
      const hw = UROK_LESSON.split(L.homework, S.filter(x => x.n && res[x.code] && res[x.code].good < res[x.code].n * .5)), gl = Object.values(res).map(r => r.goals).find(Boolean), rows = a => `<ul>${a.map(x => `<li>${link(x)}</li>`).join("")}</ul>`;
      const link = x => x.game ? `<a href="${esc(gUrl(x.game))}" target="_blank" rel="noopener">Игра <span lang="en">${esc(x.game.title)}</span></a>` : x.n ? `<a href="bank-zadanij.html#${L.id}-${x.n}" target="_blank" rel="noopener">${x.kind === "rd" ? "Чтение" : x.kind === "wr" ? "Письмо" : "Упражнение"}: <span ${/[а-я]/i.test(x.ex.t) ? "" : 'lang="en"'}>${esc(x.ex.t)}</span></a>` : "";
      card.innerHTML = head(s, "") + teacher(s) + `<div class="uFinds${full ? " full" : ""}">${full ? `<div class="uConf" aria-hidden="true">${Array.from({ length: 40 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${(i * 53) % 24 / 10}s;--c:${["#E8B04A", "#A7C08F", "#8FB4D1", "#E58F7B", "#fff"][i % 5]}"></i>`).join("")}</div>` : ""}
        <h3 lang="en">${full ? "Mission complete!" : "Your collection"}</h3><p>${full ? esc(fem(Q.fin)) : `Собрано <b>${got.size} из ${LV.length}</b>. Нажми на «?», и вернёмся за находкой!`}</p>
        <ul>${LV.map((x, i) => got.has(x) ? `<li style="animation-delay:${i * 90}ms"><button type="button" class="uFind" data-say="${esc(find(x).en)}" aria-label="${esc(find(x).en)}"><img src="${find(x).img}" alt=""><b lang="en">${esc(find(x).en)}</b></button></li>` : `<li><button type="button" class="uFind no" data-go="${S.indexOf(x)}" aria-label="${lvName(x)}: вернуться">?</button></li>`).join("")}</ul>
        <div class="uGuests" aria-hidden="true">${full ? guests.slice(0, 2).map(g => `<img src="${g}" alt="">`).join("") : ""}<img class="me" src="${pose(full ? "joy" : "point")}" alt="">${full ? guests.slice(2).map(g => `<img src="${g}" alt="">`).join("") : ""}</div></div><div class="uRef">
        ${gl ? `<div class="uSum"><h3>Цели урока</h3>${goalsHtml(gl)}</div>` : ""}
        ${all ? `<div class="uSum"><h3>Как прошёл урок</h3><p>Ответов с первого раза: <b>${good} из ${all}</b></p><ul>${S.filter(x => res[x.code]).map(x => `<li><span>${esc(x.title)}</span>${stars(res[x.code])}</li>`).join("")}</ul></div>` : ""}
        ${bad.length ? `<div class="rep"><h4>Повтори эти слова и фразы</h4><ul lang="en">${bad.map(b => `<li>${b}</li>`).join("")}</ul></div>` : ""}
        ${hw.must.length + hw.more.length ? `<div class="uHome"><h3>Домашнее задание</h3>${rows(hw.must)}${hw.more.length ? `<h4>По желанию</h4>${rows(hw.more)}` : ""}</div>` : ""}
        <div class="uEnd"><img src="${pose("joy")}" alt="" width="180"><p class="hand" lang="en">Well done! Goodbye!</p></div></div>`;
      $$(".uFind.no", card).forEach(b => b.onclick = () => go(+b.dataset.go)); $$(".uFind:not(.no)", card).forEach(b => b.onclick = () => b.classList.add("open")); if (full && !finale) { finale = true; SC.cheer(); wait(() => say("Mission complete! Great job!"), 900); }
      const n = nav("", false); n.innerHTML += `<a class="btn honey" href="konstruktor-urokov.html">К конструктору</a>`; n.querySelector("#uNext").remove(); const again = el("button", "btn light", "Пройти урок заново"); again.type = "button"; again.onclick = () => { Object.keys(res).forEach(k => delete res[k]); got.clear(); finale = false; go(0); }; n.append(again); card.append(n); tell("finish");
    }
  };
  ["ls", "vx", "gx", "lp", "rd", "wr", "rp"].forEach(k => VIEW[k] = VIEW.ex); VIEW.gm2 = VIEW.gm;
  /* этап целиком на экране: урок растёт и сжимается вместе с окном, лишняя высота этапа ужимается ещё немного */
  const wrap = $(".uWrap"), root = document.documentElement; let raf = 0;
  /* Safari не увеличивает окно игры вместе с уроком: даём игре полную ширину и уменьшаем её целиком */
  const frames = z => $$(".uGame iframe", box).forEach(f => { if (z >= 1) { f.style.cssText = ""; return; } const g = f.parentNode; let w = 0; f.style.cssText = ""; try { w = f.contentWindow.innerWidth; } catch (e) { } const r = w / g.clientWidth; if (w && r < .97) { g.style.position = "relative"; g.style.overflow = "hidden"; f.style.cssText = `position:absolute;left:0;top:0;flex:none;max-width:none;width:${100 / r}%;height:${100 / r}%;transform:scale(${r});transform-origin:0 0`; } });
  function fit(fresh) {
    raf = 0; const card = box.firstElementChild; if (!card) return;
    if (innerWidth < 761) { wrap.style.zoom = card.style.zoom = card.style.minHeight = ""; root.style.removeProperty("--uw"); return; }
    const z = Math.max(.8, Math.min(1.35, innerHeight / 760, Math.max(1, innerWidth / 1060))); wrap.style.zoom = z; root.style.setProperty("--uw", Math.min(innerWidth, 1040 * z) - 40 * z + "px");
    if (fresh || card.querySelector(".uRes")) card._k = 1; card.style.zoom = 1; card.style.minHeight = "";
    const free = innerHeight / z - $("#uTop").offsetHeight - 40; let k = card._k || 1;
    for (let i = 0; i < 5; i++) { card.style.zoom = k; const h = card.offsetHeight * k; if (h <= free + 1 || k <= .66) break; k = Math.max(.66, k * free / h - .004); }
    /* несколько правил подряд на один экран не ужать: крупный текст и прокрутка */ if (k <= .66 && card.offsetHeight * k > free * 1.1) { card.style.zoom = k = 1; card._k = 1; card.style.minHeight = ""; return; }
    card._k = k; card.style.zoom = k; card.style.minHeight = free / k + "px"; frames(z * k);
  }
  const refit = () => { if (!raf) raf = requestAnimationFrame(() => fit()); };
  new MutationObserver(refit).observe(box, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "open"] }); box.addEventListener("load", refit, true); box.addEventListener("toggle", refit, true);
  addEventListener("resize", () => fit(true)); document.fonts && document.fonts.ready.then(() => fit(true));
  window.uLesson = { L, at: () => at, res, sum() { const v = Object.values(res), add = k => v.reduce((n, r) => n + r[k], 0); return { done: got.size, total: LV.length, good: add("good"), n: add("n"), bad: v.flatMap(r => r.bad) }; } }; bar(); go(0);
  addEventListener("keydown", e => { if (e.target.closest("input,textarea")) return; if (e.key === "ArrowRight" && e.altKey) go(at + 1); if (e.key === "ArrowLeft" && e.altKey) go(at - 1); });
})();
