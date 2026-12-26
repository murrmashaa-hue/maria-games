/* Карточки: шаг 1 — соединить картинку и слово, шаг 2 — перевернуть и найти пары, шаг 3 — What’s missing? */
const PAINT = { red: ["#F0615F", "#CE3438"], yellow: ["#FFE17A", "#F2BE1F"], green: ["#7CCB80", "#43994B"], blue: ["#6AA3EE", "#2A65C8"], pink: ["#FFB3D3", "#F071A8"], brown: ["#B57C50", "#7C4A28"], white: ["#FFFFFF", "#E9EDF2"], black: ["#5B5E70", "#25262F"] };
const blob = c => `<svg viewBox="0 0 200 160" aria-hidden="true"><defs><radialGradient id="pt-${c}" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="${PAINT[c][0]}"/><stop offset="1" stop-color="${PAINT[c][1]}"/></radialGradient></defs><g fill="url(#pt-${c})"${c === "white" ? ' stroke="#B9C2CE" stroke-width="3"' : ""}><path d="M52 34c18-22 40-4 56-12 22-11 42-4 46 16 3 14 24 14 28 32 5 22-18 26-20 42-2 20-26 28-44 18-14-8-22 12-42 10-20-2-18-20-34-26-20-8-32-26-22-44 8-14 22-20 32-36z"/><circle cx="26" cy="32" r="10"/><circle cx="178" cy="126" r="9"/><circle cx="182" cy="30" r="6"/></g><path d="M62 52c8-12 20-16 32-16" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".6"/><circle cx="50" cy="70" r="5" fill="#fff" opacity=".6"/></svg>`;
const SETS = {
  food: { words: ["apple", "banana", "orange", "carrot", "cake", "biscuit", "sandwich"], art: w => `<span class="art"><img src="img/food/${w}.webp" alt=""></span>` },
  clothes: { words: ["hat", "coat", "jeans", "shoes", "socks", "skirt", "shorts"], art: w => `<span class="art"><img src="img/clothes/${w}.webp" alt=""></span>` },
  colours: { words: Object.keys(PAINT), art: w => `<span class="art">${blob(w)}</span>` },
  family: { words: ["mummy", "daddy", "sister", "brother", "grandma", "grandpa"], art: w => `<span class="art face"><img src="img/family/face_${w}.webp" alt=""></span>` },
  furniture: { words: ["bed", "chair", "desk", "table", "lamp", "sofa"], art: w => `<span class="art"><svg viewBox="${BOX[w]}" aria-hidden="true">${ART[w]}</svg></span>` }
};
function cardGame(name) {
  const set = SETS[name]; let W, n; const g = $("#game"), fin = $("#final"); let run = 0;
  if (name === "furniture") document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${ROOM_DEFS}</svg>`);
  /* в большой теме каждый раз новые 8 слов */
  /* тема «Цвета»: карточки одного цвета, чтобы не путать */
  const HUES = set.words.filter(w => /\b(red|blue|green|yellow|black|white|pink|brown)\b/i.test(w)).length > 2;
  const draw = () => { W = shuffle(set.words).slice(0, set.max || 8); n = W.length; };
  /* длинное слово уменьшается, чтобы поместиться в карточку */
  const longest = Math.max(...set.words.flatMap(w => w.split(" ")).map(x => x.length)), fit = w => `<span class="fw" style="--l:${Math.max(...w.split(" ").map(x => x.length))}">${w}</span>`;
  /* длинные слова и карточки с переводом: на телефоне по три в ряд */
  const big = longest > 8 || set.kind === "ru", T = !!set.txt;
  const wide = () => innerWidth > 860, cols = () => n === 4 ? (wide() ? 4 : 2) : n > 6 ? (!wide() && big ? 3 : 4) : 3;
  const frame = (step, tip) => {
    g.innerHTML = `<div class="steps">${["Соедини", "Найди пары", "What’s missing?"].map((s, i) => `<button type="button" aria-pressed="${step === i + 1}"><i>${i + 1}</i>${s}</button>`).join("")}</div>
      <div class="prog"><span id="num"></span><div class="dots" id="dots"></div></div><p class="tip" id="tip">${tip}</p><div class="board${n > 6 ? " eight" : ""}" id="board"></div><div class="nextbar" id="nb"></div>`;
    g.querySelectorAll(".steps button").forEach((b, i) => { b.onclick = () => { Sound.play("tap"); [match, memory, missing][i](); }; });
  };
  const prog = k => { $("#num").textContent = `Пары: ${k} из ${n}`; $("#dots").innerHTML = W.map((_, i) => `<i class="${i < k ? "ok" : ""}"></i>`).join(""); };

  /* ---------- шаг 1 ---------- */
  function match() {
    run++; onresize = null; fin.hidden = true; g.hidden = false; frame(1, `Нажми на слово и на ${T ? "карточку" : "картинку"} к нему.`); prog(0);
    const b = $("#board"), pics = el("div", "pics"), tray = el("div", "tray"); tray.lang = "en"; b.style.setProperty("--c", cols()); let word = null, pic = null, k = 0, dragged = false;
    const mark = (box, v) => box.querySelectorAll("button").forEach(x => { const on = x.dataset.w === v; x.classList.toggle("sel", on); x.setAttribute("aria-pressed", on); });
    const flash = x => { x.classList.remove("bad"); void x.offsetWidth; x.classList.add("bad"); setTimeout(() => x.classList.remove("bad"), 400); };
    const sel = () => { mark(tray, word); mark(pics, pic); };
    const test = () => {
      if (!word || !pic) return sel();
      const w = tray.querySelector(`[data-w="${word}"]`), p = pics.querySelector(`[data-w="${pic}"]`), ok = word === pic, t = word; word = pic = null; sel();
      if (!ok) { Sound.play("no"); flash(w); flash(p); $("#tip").innerHTML = '<b lang="en">Try again!</b>'; return; }
      k++; Sound.play("ok"); p.classList.add("done"); p.disabled = true; $(".slot", p).innerHTML = fit(t); p.setAttribute("aria-label", t); w.classList.add("gone"); w.disabled = true; $("#tip").innerHTML = `<b lang="en">${pick(PRAISE)}</b>`; prog(k);
      if (k === n) { tray.remove(); $("#nb").innerHTML = '<button class="btn honey" type="button" id="next">Теперь найди пары →</button>'; $("#next").onclick = () => { Sound.play("tap"); memory(); }; $("#next").scrollIntoView({ block: "nearest", behavior: "smooth" }); }
    };
    shuffle(W).forEach((w, i) => { const p = el("button", "pic-c", `${set.art(w)}<span class="slot" lang="en"></span>`); p.type = "button"; p.dataset.w = w; p.setAttribute("aria-label", `Картинка ${i + 1}`); p.onclick = () => { Sound.play("tap"); pic = pic === w ? null : w; test(); }; pics.append(p); });
    shuffle(W).forEach((w, i) => {
      const c = el("button", "w k" + (HUES ? "x" : i % 4), fit(w)); c.type = "button"; c.dataset.w = w;
      c.onclick = () => { if (dragged) { dragged = false; return; } Sound.play("tap"); word = word === w ? null : w; test(); };
      c.onpointerdown = e => {
        if (e.button > 0 || c.disabled) return; dragged = false; c.setPointerCapture(e.pointerId); const x0 = e.clientX, y0 = e.clientY; let f = null;
        const under = ev => { const h = document.elementFromPoint(ev.clientX, ev.clientY); const p = h && h.closest(".pic-c"); return p && !p.disabled ? p : null; };
        c.onpointermove = ev => { if (!f) { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return; dragged = true; f = c.cloneNode(true); f.classList.add("fly"); document.body.append(f); c.style.opacity = .3; } f.style.left = ev.clientX + "px"; f.style.top = ev.clientY + "px"; const u = under(ev); pics.querySelectorAll("button").forEach(p => p.classList.toggle("over", p === u)); };
        c.onpointerup = c.onpointercancel = ev => { c.onpointermove = c.onpointerup = c.onpointercancel = null; if (!f) return; f.remove(); c.style.opacity = ""; pics.querySelectorAll(".over").forEach(p => p.classList.remove("over")); setTimeout(() => { dragged = false; }, 60); const u = ev.type === "pointerup" && under(ev); if (u) { word = w; pic = u.dataset.w; test(); } };
      };
      tray.append(c);
    });
    b.append(pics, tray); scrollTo(0, 0);
  }

  /* ---------- шаг 2 ---------- */
  function memory() {
    const id = ++run; fin.hidden = true; g.hidden = false; frame(2, "Запомни, где лежат карточки."); prog(0);
    const b = $("#board"), grid = el("div", "mem"), all = shuffle(W.flatMap(w => [[w, 0], [w, 1]])); let a = null, busy = true, k = 0;
    const size = () => { const c = n === 4 ? (wide() ? 4 : 2) : wide() ? 4 : n > 6 && !big ? 4 : 3, rows = Math.ceil(all.length / c), top = wide() ? 220 : 190; b.style.setProperty("--m", c); b.style.setProperty("--h", Math.min(190, Math.max(84, (innerHeight - top - rows * 10) / rows)) + "px"); };
    size(); onresize = size;
    const label = (c, i, w) => c.setAttribute("aria-label", c.classList.contains("open") ? w : `Карточка ${i + 1}, закрыта`);
    const cards = all.map(([w, isWord], i) => {
      const c = el("button", "mc open", `<span class="in"><span class="b">${STAR}</span><span class="f${isWord ? " wd" : ""}" lang="en">${isWord ? fit(w) : set.art(w)}</span></span>`); c.type = "button"; c.dataset.w = w; c.dataset.k = isWord;
      const set2 = o => { c.classList.toggle("open", o); label(c, i, w); }; c.flip = set2; label(c, i, w);
      c.onclick = () => {
        if (busy || c.classList.contains("open")) return; Sound.play("tap"); set2(true); if (!a) { a = c; return; }
        const p = a; a = null; busy = true;
        if (p.dataset.w === w) setTimeout(() => { if (id !== run) return; [p, c].forEach(x => x.classList.add("ok")); Sound.play("ok"); prog(++k); $("#tip").innerHTML = `<b lang="en">${pick(PRAISE)}</b>`; busy = false; if (k === n) setTimeout(() => { if (id !== run) return; $("#nb").innerHTML = '<button class="btn honey" type="button" id="next">Дальше: What’s missing? →</button>'; $("#next").onclick = () => { Sound.play("tap"); missing(); }; $("#next").scrollIntoView({ block: "nearest", behavior: "smooth" }); }, 500); }, 420);
        else setTimeout(() => { if (id !== run) return; [p, c].forEach(x => x.classList.add("no")); Sound.play("no"); $("#tip").innerHTML = '<b lang="en">Try again!</b>'; setTimeout(() => { if (id !== run) return; [p, c].forEach(x => { x.classList.remove("no"); x.flip(false); }); busy = false; }, 850); }, 420);
      };
      grid.append(c); return c;
    });
    b.append(grid); scrollTo(0, 0);
    setTimeout(() => { if (id !== run) return; cards.forEach(c => c.flip(false)); busy = false; $("#tip").textContent = "Открывай по две карточки: найди слово и " + (T ? "карточку" : "картинку") + " к нему."; }, 3500);
  }

  /* ---------- шаг 3: каждое слово пропадает по одному разу ---------- */
  function missing() {
    const id = ++run, order = shuffle(W), marks = []; let i = 0; onresize = null; fin.hidden = true; g.hidden = false; frame(3, "");
    const b = $("#board"), grid = el("div", "mm"), ask = el("div", "mmask"); ask.lang = "en"; b.style.setProperty("--c", cols()); b.append(grid, ask);
    const bars = () => { $("#num").textContent = i < n ? `Задание ${i + 1} из ${n}` : "Повторим!"; $("#dots").innerHTML = order.map((_, k) => `<i class="${marks[k] || (k === i ? "now" : "")}"></i>`).join(""); };
    const deal = (gone, shut) => { grid.innerHTML = shuffle(W).map(w => `<div class="mmc${shut ? " shut" : ""}${w === gone ? " gone" : ""}" data-w="${w}">${w === gone ? '<span class="art qm">?</span>' : set.art(w)}<span class="cover">${STAR}</span></div>`).join(""); };
    const later = (fn, ms) => setTimeout(() => { if (id === run) fn(); }, ms);
    const round = () => {
      const t = order[i]; let miss = 0, over = false; bars(); ask.innerHTML = ""; $("#nb").innerHTML = ""; $("#tip").textContent = T ? "Посмотри и запомни карточки." : "Посмотри и запомни картинки."; deal(null);
      scrollTo(0, 0);
      later(() => { grid.querySelectorAll(".mmc").forEach(c => c.classList.add("shut")); Sound.play("tap"); }, i ? 2200 : 3200);
      later(() => {
        deal(t, true); later(() => grid.querySelectorAll(".mmc").forEach(c => c.classList.remove("shut")), 60);
        $("#tip").textContent = `Какой ${T ? "карточки" : "картинки"} не хватает? Выбери слово.`;
        ask.innerHTML = '<p class="q">What’s missing?</p>'; const o = el("div", "opts mmo" + (HUES ? " calm" : "")); ask.append(o);
        shuffle([t, ...shuffle(W.filter(w => w !== t)).slice(0, 3)]).forEach(w => {
          const x = el("button", "opt", w); x.type = "button"; o.append(x);
          x.onclick = () => {
            if (over) return;
            if (w !== t) { miss++; x.classList.add("no"); x.disabled = true; Sound.play("no"); $("#tip").innerHTML = '<b lang="en">Try again!</b>'; return; }
            over = true; marks[i] = miss ? "mid" : "ok"; if (miss && i < n && order.length < n + 2) order.push(t); bars(); /* слово с ошибкой вернётся в конце */ x.classList.add("ok"); o.classList.add("done"); o.querySelectorAll("button").forEach(q => { q.disabled = true; }); Sound.play("ok"); $("#tip").innerHTML = `<b lang="en">${pick(PRAISE)}</b>`;
            const c = grid.querySelector(".gone"); c.classList.add("back"); c.innerHTML = set.art(t) + `<span class="mmw" lang="en">${t}</span>`;
            $("#nb").innerHTML = `<button class="btn honey" type="button" id="next">${i === order.length - 1 ? "Итог →" : "Дальше →"}</button>`;
            $("#next").onclick = () => { Sound.play("tap"); if (++i === order.length) end(marks.slice(0, n).filter(m => m === "ok").length); else round(); }; $("#next").scrollIntoView({ block: "nearest", behavior: "smooth" });
          };
        });
      }, i ? 2700 : 3700);
    };
    round();
  }
  function end(good) {
    run++; g.hidden = true; g.innerHTML = ""; fin.hidden = false; Sound.play("end");
    fin.innerHTML = `<h2 lang="en">Well done!</h2>${stars(good, n)}<p class="res">С первого раза: ${good} из ${n}</p><div class="pairs" lang="en">${W.map(w => `<div>${set.art(w)}${fit(w)}</div>`).join("")}</div>
      <div class="row"><button class="btn honey" type="button" id="again">Играть ещё раз</button><a class="btn light" href="../besplatnye-materialy.html">Все игры</a></div>`;
    $("#again").onclick = () => { draw(); STEP[at](); }; scrollTo(0, 0);
  }
  /* ?s=2 — сразу «Найди пары», ?s=3 — сразу What’s missing? */
  const STEP = [match, memory, missing], at = Math.max(0, Math.min(2, (+new URLSearchParams(location.search).get("s") || 1) - 1));
  draw(); STEP[at]();
}
