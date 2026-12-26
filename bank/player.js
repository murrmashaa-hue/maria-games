/* Проигрыватель упражнений «Банка заданий». Результаты никуда не отправляются и не сохраняются. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const mixed = (a, key = x => x) => { if (new Set(a.map(key)).size < 2) return [...a]; let m; do m = mix(a); while (m.every((x, i) => key(x) === key(a[i]))); return m; };
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;"), P = window.BANK_PICS, PRAISE = ["Great!", "Well done!", "Super!", "Yes!", "Cool!"];
  const face = ok => `<svg class="face ${ok ? "ok" : "no"}" viewBox="0 0 40 40" role="img" aria-label="${ok ? "да" : "нет"}"><circle cx="20" cy="20" r="18"/><circle class="e" cx="14" cy="16" r="2.4"/><circle class="e" cx="26" cy="16" r="2.4"/><path d="${ok ? "M12 24q8 8 16 0" : "M12 29q8-8 16 0"}"/></svg>`;

  /* ---------- картинки: {cat}, {3*cat}, {cat@under@table}, {clock:7:30}, {#D9392F} ---------- */
  const img = (n, st = "") => { const p = P[n]; if (!p) return `<img src="igry/img/${n}.webp" alt="" ${st && `style="${st}"`}>`; return `<img src="igry/img/${p[0]}.webp" width="${p[1]}" height="${p[2]}" alt="" ${st && `style="${st}"`}>`; };
  const BASE = { table: [66, .84], desk: [60, .84], chair: [36, .5], bed: [84, .56], sofa: [78, .5], box: [50, .5], lamp: [36, 0] };
  function place(a, prep, b) {
    const H = (n, w) => w * P[n][2] / P[n][1] * 4 / 3, [bw, top] = BASE[b], bh = H(b, bw); let aw = 24, left, bot, bl = (100 - bw) / 2, z = 2, clip = "";
    const fit = max => { const h = H(a, aw); if (h > max) aw *= max / h; };
    if (prep === "next") { bl = b === "sofa" ? 2 : 8; let w = bw > 60 ? 60 : bw; aw = 30; fit(60); left = bl + w + 4; bot = 8; return `<span class="place">${img(b, `left:${bl}%;bottom:8%;width:${w}%`)}${img(a, `left:${left}%;bottom:${bot}%;width:${aw}%`)}</span>`; }
    if (prep === "on") { fit(Math.min(44, 96 - 4 - bh * top)); bot = 4 + bh * top; }
    if (prep === "under") { aw = b === "bed" ? 18 : 22; fit(b === "chair" ? 24 : b === "bed" ? 21 : 34); bot = 1; z = b === "bed" ? 3 : 2; }
    if (prep === "in") { aw = 26; fit(48); bot = 4 + bh * .52; }
    if (prep === "behind") { aw = 34; fit(60); z = 0; bot = 4 + bh * .62; }
    left = 50 - aw / 2 + (prep === "on" && b === "bed" ? 4 : 0);
    if (prep === "in") return `<span class="place">${img(b, `left:${bl}%;bottom:4%;width:${bw}%;z-index:1`)}<span class="inb" style="bottom:${4 + bh * .5}%;height:${100 - bh * .5 - 4}%">${img(a, `left:${left}%;bottom:-6%;width:${aw}%`)}</span></span>`;
    return `<span class="place">${img(b, `left:${bl}%;bottom:4%;width:${bw}%;z-index:1`)}${img(a, `left:${left}%;bottom:${bot}%;width:${aw}%;z-index:${z}`)}</span>`;
  }
  function clock(h, m = 0) {
    h = +h; m = +m; let s = ""; for (let i = 1; i < 13; i++) { const a = i * Math.PI / 6; s += `<text x="${50 + 35 * Math.sin(a)}" y="${50 - 35 * Math.cos(a) + 4}">${i}</text>`; }
    return `<svg class="clk" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/>${s}<line class="h" x1="50" y1="50" x2="50" y2="29" transform="rotate(${(h % 12) * 30 + m / 2} 50 50)"/><line class="m" x1="50" y1="50" x2="50" y2="19" transform="rotate(${m * 6} 50 50)"/><circle class="c" cx="50" cy="50" r="3"/></svg>`;
  }
  function token(t) {
    if (/^art:/.test(t)) { const [, id, en] = t.match(/^art:([^/]+)\/(.+)$/); return window.UROK_ART && UROK_ART(id, en) || ""; }
    if (t === "yes" || t === "no") return face(t === "yes"); if (t === "near" || t === "far") return `<span class="pill" lang="ru">${t === "near" ? "близко" : "далеко"}</span>`;
    if (t[0] === "#") return `<span class="sw" style="background:${t}"></span>`; if (/^clock/.test(t)) return clock(...t.split(":").slice(1));
    let m = t.match(/^(\d)\*(.+)/); if (m) return `<span class="many n${m[1]}">${img(m[2]).repeat(+m[1])}</span>`;
    if (t.includes("@")) return place(...t.split("@")); return img(t);
  }
  const rich = s => esc(s).replace(/\{([^}]+)\}/g, (_, t) => token(t)).replace("→ ", '<br><span class="task" lang="ru">').replace(/(<span class="task"[^>]*>)(.*)$/, "$1$2</span>");
  const split = s => { const pics = []; const txt = s.replace(/\{([^}]+)\}\s*/g, (_, t) => { pics.push(token(t)); return ""; }); return [pics.length ? `<div class="pics n${pics.length}">${pics.join("")}</div>` : "", txt.trim()]; };
  const isCol = x => /\b(red|blue|green|yellow|black|white|pink|brown|orange|purple|gr[ea]y)\b/i.test(x);
  const isPic = s => /^\{.*\}$/.test(s), plain = s => s.replace(/\{[^}]+\}\s*/g, "").trim();
  /* картинки к словам без явной пометки {…}: берём готовые иллюстрации сайта (bank/words.js) */
  const WP = window.BANK_WORDS || {};
  const stem = w => { w = w.toLowerCase().replace(/[’']s$/, ""); if (WP[w]) return w; for (const x of [w.replace(/ies$/, "y"), w.replace(/es$/, ""), w.replace(/s$/, "")]) if (x !== w && WP[x]) return x; return null; };
  const keys = t => String(t || "").replace(/\{[^}]+\}/g, " ").split(/[^A-Za-z’'-]+/).map(stem).filter(Boolean);
  const auto = (t, skip = [], max = 1, cls = "") => { const k = [...new Set(keys(t))].filter(x => !skip.includes(x)).slice(0, max); return k.length ? `<div class="pics auto n${k.length}${cls}" aria-hidden="true">${k.map(x => `<img src="igry/img/${WP[x][0]}.webp" width="${WP[x][1]}" height="${WP[x][2]}" alt="" loading="lazy">`).join("")}</div>` : ""; };
  const yesNo = o => o.some(x => /^(yes|no)\b/i.test(x.trim()));

  /* ---------- сверка письменного ответа: регистр, знаки и сокращения не считаются ошибкой ---------- */
  const norm = s => s.toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.,!?;:“”"«»()]/g, " ").replace(/-/g, " ").replace(/\s+/g, " ").trim()
    .replace(/\b(he|she|it)'s got\b/g, "$1 has got").replace(/\b(he|she|it|what|where|who|when|how|there|that|here)'s\b/g, "$1 is").replace(/\bi'm\b/g, "i am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will")
    .replace(/\bwon't\b/g, "will not").replace(/\b(can't|cannot)\b/g, "can not").replace(/n't\b/g, " not").replace(/^'s\b/, "is").replace(/\s+/g, " ").trim();
  window.bankNorm = norm;

  /* ---------- звук ---------- */
  let on = true, ctx; try { on = localStorage.getItem("gameSound") !== "0"; } catch (e) { }
  const beep = n => { window.bankOnBeep && window.bankOnBeep(n); if (!on) return; try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); ({ ok: [523, 659, 784], no: [260, 220], tap: [520], end: [523, 659, 784, 1047] })[n].forEach((f, i) => { const o = ctx.createOscillator(), g = ctx.createGain(), s = ctx.currentTime + i * .09; o.frequency.value = f; o.connect(g); g.connect(ctx.destination); g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.06, s + .015); g.gain.exponentialRampToValueAtTime(.0001, s + .22); o.start(s); o.stop(s + .25); }); } catch (e) { } };
  let voice; const synth = window.speechSynthesis, findVoice = () => { const v = synth ? synth.getVoices().filter(v => /^en/i.test(v.lang) && !/Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Grandma|Grandpa|Rocko|Eddy|Flo|Reed|Sandy|Shelley|Junior|Ralph|Fred|Kathy/.test(v.name)) : []; /* женский английский голос: сначала британские, потом американские; мужские голоса — только если других нет */
    const F = /Kate|Serena|Martha|Stephanie|Sonia|Libby|Hazel|Maisie|Mia|UK English Female|Samantha|Ava|Allison|Susan|Zoe|Nicky|Karen|Moira|Tessa|Fiona|Veena|Victoria|Aria|Jenny|Zira|Michelle|Emma|Female/i, M = /Daniel|Arthur|Oliver|Alex|Tom|Aaron|Fred|Ralph|Rishi|Gordon|Lee|Evan|Nathan|Ryan|Guy|George|Thomas|David|Mark|James|Male/i;
    const f = v.filter(x => F.test(x.name) && !M.test(x.name)), best = a => a.find(x => /enhanced|premium|natural|neural/i.test(x.name)) || a[0];
    voice = best(f.filter(x => /en.GB/i.test(x.lang))) || best(f) || v.find(x => !M.test(x.name)) || v[0]; };
  if (synth) { findVoice(); synth.addEventListener && synth.addEventListener("voiceschanged", findVoice); }
  let clip; const hush = () => { if (clip) { clip.onended = clip.onerror = null; clip.pause(); clip = null; } synth && synth.cancel(); };
  /* готовые записи: один голос на всём сайте. Файлы urok/audio/v/<имя>.mp3, список имён — urok/audio/golos.js (igry/gen/golos-*.js) */
  const GOLOS = new Set((window.GOLOS || "").split(" ")), key = t => String(t).toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + (/\?\s*$/.test(t) ? "?" : "");
  const rec = t => { let h = 2166136261; for (const c of key(t)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; h = h.toString(36); return GOLOS.has(h) ? h : ""; }, hasRec = t => !!rec(t);
  const sayRec = (text, done) => { hush(); const c = clip = new Audio((window.AUDIO_ROOT || "") + "urok/audio/v/" + rec(text) + ".mp3"); let bad = false; const fail = e => { if (bad || clip !== c || e && e.name === "AbortError") return; bad = true; clip = null; if (e && e.name === "NotAllowedError" || !sayTts(text, done)) done && done(); }; c.onended = () => { if (clip === c) clip = null; done && done(); }; c.onerror = () => fail(); c.play().catch(fail); return true; };
  const say = (text, done) => hasRec(text) ? sayRec(text, done) : sayTts(text, done);
  const sayTts = (text, done) => { if (!voice) return false; hush(); const u = new SpeechSynthesisUtterance(text); u.voice = voice; u.lang = voice.lang; u.rate = .8; if (done) u.onend = u.onerror = done; synth.speak(u); return true; };
  window.bankSay = say; window.bankBeep = beep; window.bankVoice = () => (voice || findVoice(), voice || !!window.GOLOS); window.bankHasRec = t => hasRec(t); window.bankToken = token; window.bankRich = rich; window.bankHush = () => hush();

  /* ---------- одно упражнение ---------- */
  let cur, list = [], marks, raw = [], bad, step, miss, over, hook = null;
  const stage = () => $("#bkStage"), fb = () => $("#bkFb");
  const total = e => e.k === "S" ? Object.values(e.groups).flat().length : e.k === "G" ? (e.text.match(/\[/g) || []).length : e.items.length;
  const board = e => "MSQG".includes(e.k);
  function dots() { const e = cur.ex, n = total(e); $("#bkDots").innerHTML = board(e) ? "" : e.items.map((_, i) => `<i class="${marks[i] === undefined ? (i === step ? "now" : "") : marks[i] ? "ok" : "mid"}"></i>`).join(""); $("#bkNum").textContent = board(e) ? "" : `${Math.min(step + 1, n)} из ${n}`; }
  const hint = () => (cur.ex.how.split("//")[1] || "");
  function wrong(extra) { miss++; beep("no"); fb().innerHTML = `<div class="msg no" role="status"><b lang="en">Try again!</b>${extra || (hint() ? ` <span>${esc(hint())}</span>` : "")}</div>`; }
  function next(label, fn) { const b = el("button", "btn honey", label); b.type = "button"; b.id = "bkNext"; b.onclick = () => { hush(); fn(); }; fb().append(b); b.focus({ preventScroll: true }); if (b.getBoundingClientRect().bottom > innerHeight) b.scrollIntoView({ block: "end", behavior: "smooth" }); }
  function right(answer, good = !miss, told) {
    if (over) return; over = true; marks[step] = good; if (!good) { bad.push(answer); if (cur.ex.k !== "R") raw.push({ k: cur.ex.k, t: cur.ex.t, how: cur.ex.how, it: cur.ex.items[step], html: answer }); } dots(); if (!told) beep("ok");
    fb().innerHTML = `<div class="msg ${told ? "told" : "ok"}" role="status"><b lang="en">${told ? "Look!" : PRAISE[Math.random() * PRAISE.length | 0]}</b> <span lang="en">${answer}</span></div>`;
    next(step + 1 < cur.ex.items.length ? "Дальше →" : cur.ex.go || "Итог →", () => { step++; step < cur.ex.items.length ? show() : end(); });
  }
  function boardEnd(okCount) { beep("ok"); fb().innerHTML = `<div class="msg ok" role="status"><b lang="en">${PRAISE[Math.random() * PRAISE.length | 0]}</b></div>`; next("Итог →", () => end(okCount)); }

  const RUN = {
    C(it) {
      const [q, ...o] = it.split("|"), [pics0, txt] = split(q), allPic = o.every(isPic);
      const pics = pics0 || (cur.ex.k === "R" || allPic || yesNo(o) || keys(o.join(" ")).length || /загадк/i.test(cur.ex.t) ? "" : auto(txt));
      stage().innerHTML = pics + (txt ? `<p class="q" lang="en">${esc(txt).replace("___", '<span class="gap">&nbsp;</span>')}</p>` : "");
      const box = el("div", "opts" + (allPic ? " pic" : o.every(x => x.length < 13) ? " short" : "") + (o.filter(isCol).length > 1 ? " calm" : "")); box.lang = "en";
      mix(o).forEach(x => { const b = el("button", "opt", rich(x)); b.type = "button"; b.dataset.v = x; if (isPic(x)) b.setAttribute("aria-label", "вариант " + (box.children.length + 1));
        b.onclick = () => { if (over) return; if (x === o[0]) { b.classList.add("ok"); $$("button", box).forEach(y => y.disabled = true); const g = $(".gap", stage()); if (g) { g.textContent = x; g.classList.add("ok"); } right(allPic ? esc(txt) : txt.includes("___") ? esc(txt.replace("___", x)) : (txt ? esc(txt) + " — " : "") + `<b>${esc(x)}</b>`); } else if (cur.ex.test) { b.classList.add("no"); beep("no"); $$("button", box).forEach(y => { y.disabled = true; if (y.dataset.v === o[0]) y.classList.add("ok"); }); right(txt.includes("___") ? esc(txt.replace("___", o[0])) : `<b>${rich(o[0])}</b>`, false, true); } else { b.classList.add("no"); b.disabled = true; wrong(); } }; box.append(b); });
      stage().append(box);
    },
    O(it) {
      const words = it.split(" "), slots = el("div", "slots"), tiles = el("div", "tiles"); slots.lang = tiles.lang = "en";
      mixed(words).forEach((w, k) => { const b = el("button", "tile k" + k % 4, esc(w)); b.type = "button"; b.onclick = () => { if (over || slots.classList.contains("no")) return; beep("tap"); (b.parentNode === tiles ? slots : tiles).append(b); if (slots.children.length < words.length) return;
        if ($$("button", slots).map(x => x.textContent).join(" ") === it) { slots.classList.add("ok"); right(esc(it)); } else if (cur.ex.test) { slots.classList.add("no"); beep("no"); right(esc(it), false, true); } else { slots.classList.add("no"); wrong(); setTimeout(() => { slots.classList.remove("no"); const a = $$("button", slots), k = a.findIndex((x, i) => x.textContent !== words[i]); a.slice(k).forEach(x => tiles.append(x)); }, 900); } }; tiles.append(b); });
      stage().innerHTML = auto(it); stage().append(slots, tiles);
    },
    L(it) {
      const [w, q] = it.split("|"), [pics, txt] = split(q), slots = el("div", "slots let"), tiles = el("div", "tiles let"); slots.lang = tiles.lang = "en";
      stage().innerHTML = pics + (txt ? `<p class="q" lang="en">${esc(txt).replace("___", '<span class="gap">&nbsp;</span>')}</p>` : "");
      mixed([...w]).forEach((c, k) => { const b = el("button", "tile k" + k % 4, c); b.type = "button"; b.onclick = () => { if (over || slots.classList.contains("no")) return; beep("tap"); (b.parentNode === tiles ? slots : tiles).append(b); if (slots.children.length < w.length) return;
        if (slots.textContent === w) { slots.classList.add("ok"); right(`<b>${w}</b>`); } else { slots.classList.add("no"); wrong(); setTimeout(() => { slots.classList.remove("no"); const a = $$("button", slots), k = a.findIndex((x, i) => x.textContent !== w[i]); a.slice(k).forEach(x => tiles.append(x)); }, 900); } }; tiles.append(b); });
      stage().append(slots, tiles);
    },
    W(it) {
      const [q, ...a] = it.split("|"), [pics0, txt] = split(q), pics = pics0 || auto(txt.replace(/→.*/, "") + " " + (a[0].split(" ").length < 3 ? a[0] : "")), long = a[0].split(" ").length > 2, gap = /___/.test(txt);
      const full = () => gap ? esc(txt).replace(/___( ___)?/, (_, x, at) => `<b>${esc(at ? a[0] : a[0][0].toUpperCase() + a[0].slice(1))}</b>`) : `<b>${esc(long ? a[0] + (/\?/.test(txt.split("→")[0]) && /вопрос/.test(txt) ? "?" : ".") : a[0])}</b>`;
      stage().innerHTML = pics + `<p class="q" lang="en">${rich(txt)}</p><form class="wr${long ? " long" : ""}"><input type="text" lang="en" aria-label="Ответ" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="90" class="ym-disable-keys"><button class="btn">Проверить</button></form>`;
      const f = $("form", stage()), inp = $("input", f), good = a.map(norm);
      f.onsubmit = e => { e.preventDefault(); if (over) return; const v = norm(inp.value); if (!v) { inp.focus(); return; }
        if (good.includes(v) || gap && norm(txt.replace(/___( ___)?/, a[0])) === v) { inp.readOnly = true; inp.classList.add("ok"); $("button", f).hidden = true; right(full()); }
        else { inp.classList.add("no"); setTimeout(() => inp.classList.remove("no"), 600); wrong(); if (miss > 1) { const b = el("button", "btn light", "Показать ответ"); b.type = "button"; b.id = "bkShow"; b.onclick = () => { inp.readOnly = true; $("button", f).hidden = true; right(full(), false, true); }; fb().append(b); } inp.focus({ preventScroll: true }); inp.select(); } };
      if (matchMedia("(pointer:fine)").matches) inp.focus({ preventScroll: true });
    },
    X(it) {
      const [q, a] = it.split("|"), [pics, txt] = split(q), box = el("div", "err"); box.lang = "en"; stage().innerHTML = pics || auto(txt.replace(/_[^_]+_/g, " ") + " " + a);
      const toks = txt.split(" ").reduce((r, w) => (/^[.,!?]+$/.test(w) && r.length ? r[r.length - 1] += w : r.push(w), r), []);
      toks.forEach(w => { const m = w.match(/^_(.+)_([.,!?]*)$/), b = el("button", "wd", esc(m ? m[1] + m[2] : w)); b.type = "button"; if (m) b.dataset.x = 1;
        b.onclick = () => { if (over) return; if (!m) { b.classList.add("no"); b.disabled = true; return wrong(); } b.innerHTML = `<s>${esc(m[1])}</s> <b>${esc(a)}</b>${m[2]}`; b.classList.add("ok"); $$("button", box).forEach(y => y.disabled = true); right(esc(txt).replace(/_([^_]+)_ ?/, (_, x) => `<b>${esc(a)}</b>` + (_.endsWith(" ") && !/_ [.,!?]/.test(txt) ? " " : ""))); }; box.append(b); });
      stage().append(box);
    },
    M(e) {
      const L1 = mix(e.items.map((x, i) => [i, x.split("|")[0]])), pairs = e.items.map(x => x.split("|")), R1 = mixed(e.items.map((x, i) => [i, pairs[i][1]]), x => x[0]); let sel, done = 0; const miss = new Set();
      const box = el("div", "match" + (pairs.every(p => isPic(p[1])) ? " pic" : pairs.every(p => p[0].length < 14 && p[1].length < 14) ? " short" : "")); if (pairs.filter(p => p.some(isCol)).length > 1) box.classList.add("calm"); box.lang = "en"; const cols = [L1, R1].map((col, side) => { const c = el("div", "col"); col.forEach(([i, t]) => { const b = el("button", "opt", rich(t)); b.type = "button"; b.dataset.i = i; b.dataset.s = side; if (isPic(t)) b.setAttribute("aria-label", "картинка " + (c.children.length + 1)); c.append(b); }); return c; });
      box.append(...cols); stage().replaceChildren(box);
      box.onclick = ev => { const b = ev.target.closest("button"); if (!b || b.disabled) return; if (!sel || sel.dataset.s === b.dataset.s) { sel && sel.classList.remove("sel"); sel = sel === b ? null : b; sel && sel.classList.add("sel"); beep("tap"); return; }
        const a = sel; sel = null; a.classList.remove("sel"); if (a.dataset.i === b.dataset.i) { done++; [a, b].forEach(x => { x.disabled = true; x.classList.add("ok"); x.insertAdjacentHTML("beforeend", `<em aria-hidden="true">${done}</em>`); }); fb().innerHTML = ""; if (done === pairs.length) { miss.forEach(i => { const h = pairs[i].map(rich).join(" — "), o = [...new Set(pairs.map(p => p[1]))].filter(x => x !== pairs[i][1]); bad.push(h); if (o.length) raw.push({ k: "C", t: e.t, how: "Найди пару.", it: [...pairs[i], ...mix(o).slice(0, 2)].join("|"), html: h }); }); boardEnd(pairs.length - miss.size); } else beep("ok"); }
        else { const k = a.dataset.s === "0" ? a : b; miss.add(+k.dataset.i); [a, b].forEach(x => { x.classList.add("no"); setTimeout(() => x.classList.remove("no"), 600); }); wrong(); } };
    },
    S(e) {
      const names = Object.keys(e.groups), all = mix(names.flatMap(n => e.groups[n].map(w => [w, n]))); let i = 0, err = 0, m = 0;
      stage().innerHTML = `<div class="card" lang="en" aria-live="polite"></div><div class="groups g${names.length}"></div>`; const card = $(".card", stage()), box = $(".groups", stage());
      const put = () => { m = 0; card.innerHTML = i < all.length ? (isPic(all[i][0]) || !stem(all[i][0]) || all[i][0].includes(" ") ? "" : auto(all[i][0], [], 1, " in")) + rich(all[i][0]) : ""; card.hidden = i >= all.length; $("#bkNum").textContent = `${Math.min(i + 1, all.length)} из ${all.length}`; };
      names.forEach(n => { const b = el("button", "group", `<b ${/[а-я]/i.test(n) ? "" : 'lang="en"'}>${rich(n)}</b><span lang="en"></span>`); b.type = "button"; b.dataset.g = n; b.onclick = () => { if (i >= all.length) return; const [w, g] = all[i]; if (g === n) { $("span", b).append(el("i", "", rich(w))); if (m) { const h = `${rich(w)} — ${rich(n)}`; err++; bad.push(h); raw.push({ k: "C", t: e.t, how: "Куда это подходит?", it: [w, n, ...names.filter(x => x !== n)].join("|"), html: h }); } i++; fb().innerHTML = ""; if (i === all.length) { put(); boardEnd(all.length - err); } else { beep("ok"); put(); } } else { m++; b.classList.add("no"); setTimeout(() => b.classList.remove("no"), 600); wrong(); } }; box.append(b); });
      put();
    },
    Q(e) {
      const out = el("ol", "seq"), src = el("div", "src"); out.lang = src.lang = "en"; let i = 0, m = 0, err = 0; if (e.items.every(x => x.length < 13)) { out.classList.add("sm"); src.classList.add("sm"); }
      mixed(e.items).forEach(t => { const b = el("button", "opt", esc(t)); b.type = "button"; b.onclick = () => { if (t === e.items[i]) { b.remove(); out.append(el("li", "", esc(t))); if (m) { err++; bad.push(`${i + 1}. ${esc(t)}`); } m = 0; i++; fb().innerHTML = ""; if (i === e.items.length) boardEnd(e.items.length - err); else beep("ok"); } else { m++; b.classList.add("no"); setTimeout(() => b.classList.remove("no"), 600); wrong(); } }; src.append(b); });
      stage().innerHTML = auto(e.items.join(" ").replace(/^[A-Z][\w ]{1,15}:/gm, ""), [], 3, " strip"); stage().append(out, src);
    },
    A(it) {
      const [s, ...o] = it.split("|"), allPic = o.every(isPic), v = !!voice || hasRec(s), ear = el("button", "btn light listen", "🔊 Послушать ещё раз"); ear.type = "button";
      stage().innerHTML = v ? "" : `<p class="q" lang="en">${esc(s)}</p>`; if (v) { ear.onclick = () => say(s); stage().append(ear); setTimeout(() => say(s), 250); }
      const box = el("div", "opts" + (allPic ? " pic" : o.every(x => x.length < 13) ? " short" : "") + (o.filter(isCol).length > 1 ? " calm" : "")); box.lang = "en";
      mix(o).forEach(x => { const b = el("button", "opt", rich(x)); b.type = "button"; b.dataset.v = x; if (isPic(x)) b.setAttribute("aria-label", "вариант " + (box.children.length + 1));
        b.onclick = () => { if (over) return; if (x === o[0]) { b.classList.add("ok"); $$("button", box).forEach(y => y.disabled = true); right(`<b>${esc(s)}</b>`); } else { b.classList.add("no"); b.disabled = true; wrong(); } }; box.append(b); });
      stage().append(box);
    },
    G(e) {
      const ans = []; const html = esc(e.text).replace(/\[([^\]]+)\]/g, (_, w) => { ans.push(w); return `<button type="button" class="gp" aria-label="пропуск ${ans.length}"></button>`; }); stage().innerHTML = auto(e.text.replace(/\[[^\]]+\]/g, " "), keys(ans.join(" ")), 3, " strip") + `<p class="cloze" lang="en">${html}</p><div class="tiles" lang="en"></div>`;
      const gaps = $$(".gp", stage()), tiles = $(".tiles", stage()), err = new Set(); let sel, fin;
      const back = g => { if (g._t) { tiles.append(g._t); g._t = null; g.textContent = ""; g.classList.remove("full"); } };
      const aim = g => { gaps.forEach(x => x.classList.remove("sel")); sel = g; g && g.classList.add("sel"); };
      mixed([...ans, ...e.extra]).forEach((w, k) => { const b = el("button", "tile k" + k % 4, esc(w)); b.type = "button"; b.onclick = () => { if (fin) return; const g = sel && !sel._t ? sel : gaps.find(x => !x._t); if (!g) return; beep("tap"); g._t = b; b.remove(); g.textContent = w; g.classList.add("full"); aim(gaps.find(x => !x._t));
        if (!gaps.every(x => x._t)) return; const wr = gaps.filter((x, i) => x.textContent !== ans[i]); if (!wr.length) { fin = true; gaps.forEach(x => { x.classList.add("ok"); x.disabled = true; }); tiles.remove(); err.forEach(i => bad.push(esc(ans[i]))); return boardEnd(ans.length - err.size); } wr.forEach(x => { err.add(gaps.indexOf(x)); x.classList.add("no"); }); wrong(" <span>Неверные слова вернулись вниз.</span>"); setTimeout(() => { wr.forEach(x => { x.classList.remove("no"); back(x); }); aim(wr[0]); }, 900); }; tiles.append(b); });
      gaps.forEach(g => g.onclick = () => { if (fin) return; back(g); aim(g); }); aim(gaps[0]);
    }
  };
  function show() {
    const e = cur.ex; miss = 0; over = false; fb().innerHTML = ""; dots();
    if (e.k === "R") RUN.C(e.items[step]); else if (e.k === "A") RUN.A(e.items[step]); else if (board(e)) RUN[e.k](e); else RUN[e.k](e.items[step]);
    if (!hook && (e.k !== "R" || !step)) scrollTo({ top: 0, behavior: "instant" });
  }
  function open(id) {
    const i = list.findIndex(x => x.id === id); if (i < 0) return false; cur = { ...list[i], i }; const e = cur.ex; marks = []; bad = []; step = 0; hush();
    const how = e.how.split("//")[0] + (e.k === "W" && e.items.some(x => /\{no\}/.test(x)) && !/Смайлик/.test(e.how) ? " Грустный смайлик — фраза с отрицанием." : "");
    const rd = e.k === "R", v = $("#bkPlay");
    v.innerHTML = `<div class="bkBar"><a class="bkBack" href="#${cur.sub}" aria-label="К списку заданий">←</a><div class="bkTtl"><span>${cur.grade} класс · ${esc(cur.subName)}</span><h1>${esc(e.t)}</h1></div><button type="button" class="bkIc" id="bkLink" title="Скопировать ссылку на упражнение" aria-label="Скопировать ссылку на упражнение"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700l-1.200 1.200M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700l1.200-1.200"/></svg></button><button type="button" class="bkIc" id="bkSnd" aria-pressed="${on}" aria-label="Звук"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path class="wv" d="M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/><path class="mt" d="M16 9.500l5 5m0-5l-5 5"/></svg></button></div>
      <div class="bkProg"><p>${esc(how)}</p><span id="bkNum"></span></div><div class="bkDots" id="bkDots" aria-hidden="true"></div><div class="bkBody${rd ? " rd" : ""}">${rd ? `<article class="txt">${auto(e.text.replace(/^([A-Z][\w ]{1,15}):/gm, ""), [], 3, " strip")}<h2 lang="en">${esc(e.t)}</h2>${e.text.split("\n").filter(Boolean).map(p => `<p lang="en">${esc(p).replace(/^([A-Z][\w ]{1,15}):/, "<b>$1:</b>")}</p>`).join("")}${voice || hasRec(e.text.replace(/^([A-Z][\w ]{1,15}):/gm, "").replace(/\n/g, " ")) ? '<button type="button" class="btn light" id="bkSay">Послушать</button>' : ""}</article>` : ""}<div><div id="bkStage"></div><div id="bkFb" class="fb"></div></div></div>`;
    if (rd) $("#bkPlay h1").textContent = "Чтение";
    $("#bkSnd").onclick = ev => { on = !on; ev.currentTarget.setAttribute("aria-pressed", on); try { localStorage.setItem("gameSound", on ? "1" : "0"); } catch (x) { } beep("tap"); };
    $("#bkLink").onclick = async ev => { const b = ev.currentTarget, u = location.href; try { await navigator.clipboard.writeText(u); } catch (x) { prompt("Ссылка на упражнение:", u); return; } b.classList.add("done"); let t = $("#bkToast"); t.textContent = "Ссылка скопирована: её можно отправить ученику"; t.hidden = false; setTimeout(() => { t.hidden = true; b.classList.remove("done"); }, 2600); };
    const btn = $("#bkSay"); if (btn) btn.onclick = () => { if (clip || synth && synth.speaking) { hush(); btn.textContent = "Послушать"; return; } btn.textContent = "Остановить"; say(e.text.replace(/^([A-Z][\w ]{1,15}):/gm, "").replace(/\n/g, " "), () => btn.textContent = "Послушать"); };
    v.hidden = false; $("#bkList").hidden = true; document.body.classList.add("playing"); document.title = `${e.k === "R" ? "Чтение: " : ""}${e.t} — ${cur.subName}, ${cur.grade} класс`; show(); return true;
  }
  /* упражнение внутри урока: urok.html */
  window.bankMount = (e, v, done) => {
    cur = { ex: e, i: -1 }; marks = []; bad = []; raw = []; step = 0; hush(); hook = done;
    const how = e.how.split("//")[0], rd = e.k === "R";
    v.innerHTML = `<div class="bkProg"><p>${esc(how)}</p><span id="bkNum"></span></div><div class="bkDots" id="bkDots" aria-hidden="true"></div><div class="bkBody${rd ? " rd" : ""}">${rd ? `<article class="txt">${auto(e.text.replace(/^([A-Z][\w ]{1,15}):/gm, ""), [], 3, " strip")}<h2 lang="en">${esc(e.t)}</h2>${e.text.split("\n").filter(Boolean).map(p => `<p lang="en">${esc(p).replace(/^([A-Z][\w ]{1,15}):/, "<b>$1:</b>")}</p>`).join("")}${voice || hasRec(e.text.replace(/^([A-Z][\w ]{1,15}):/gm, "").replace(/\n/g, " ")) ? '<button type="button" class="btn light" id="bkSay">Послушать текст</button>' : ""}</article>` : ""}<div><div id="bkStage"></div><div id="bkFb" class="fb"></div></div></div>`;
    const sb = $("#bkSay"); if (sb) sb.onclick = () => { if (clip || synth && synth.speaking) { hush(); sb.textContent = "Послушать текст"; return; } sb.textContent = "Остановить"; say(e.text.replace(/^([A-Z][\w ]{1,15}):/gm, "").replace(/\n/g, " "), () => sb.textContent = "Послушать текст"); };
    show();
  };
  function end(okc) {
    hush(); const e = cur.ex, n = total(e), good = okc === undefined ? marks.filter(Boolean).length : okc;
    if (hook) { const f = hook; hook = null; return f({ good, n, bad: [...bad], raw: [...raw] }); }
    const s = good >= n * .85 ? 3 : good >= n * .5 ? 2 : 1, nx = list[cur.i + 1], same = nx && nx.sub === cur.sub; beep("end");
    $("#bkNum").textContent = ""; $("#bkDots").innerHTML = "";
    $(".bkBody").className = "bkBody"; $(".bkBody").innerHTML = `<div class="final"><div class="stars" role="img" aria-label="${s} из 3">${[0, 1, 2].map(i => `<svg class="${i < s ? "on" : ""}" viewBox="0 0 24 24"><path d="M12 1.800l3.100 6.500 7.100.9-5.200 4.900 1.300 7.100L12 17.700l-6.300 3.500L7 14.100 1.800 9.200l7.100-.9z"/></svg>`).join("")}</div><h2 lang="en">Well done!</h2><p>С первого раза: <b>${good} из ${n}</b></p>${bad.length ? `<div class="rep"><h3>Повторить</h3><ul lang="en">${bad.map(b => `<li>${b}</li>`).join("")}</ul></div>` : ""}
      <div class="row">${same ? `<a class="btn honey" href="#${nx.id}">Следующее: ${esc(nx.ex.k === "R" ? "чтение" : nx.ex.t)}</a>` : `<a class="btn honey" href="#${cur.sub}">К списку заданий</a>`}<button type="button" class="btn light" id="bkAgain">Ещё раз</button>${same ? `<a class="btn light" href="#${cur.sub}">К списку</a>` : ""}</div></div>`;
    $("#bkAgain").onclick = () => open(cur.id); scrollTo(0, 0);
  }

  /* ---------- список ---------- */
  const load = g => BANK[g] ? Promise.resolve() : new Promise((ok, no) => { const s = el("script"); s.src = `bank/k${g}.js?v=${window.BANK_V}`; s.onload = ok; s.onerror = no; document.head.append(s); });
  const index = g => { list = []; BANK[g].mods.forEach((m, a) => m.subs.forEach((s, b) => [...s.p, s.r, s.wr, ...(s.p2 || [])].forEach((ex, c) => list.push({ id: `${g}-${a}-${b + 1}-${c + 1}`, sub: `${g}-${a}-${b + 1}`, subName: s.t, grade: g, ex })))); };
  window.bankAll = () => list;
  const grade = g => { $$(".bkTab").forEach(t => t.setAttribute("aria-selected", t.dataset.g === String(g))); $$(".bkGrade").forEach(s => s.hidden = s.dataset.g !== String(g)); };
  const title = document.title;
  async function route() {
    const h = location.hash.slice(1), m = h.match(/^([2345])(?:-(\d+))?(?:-(\d+))?(?:-(\d+))?$/);
    if (m && m[4]) { try { await load(m[1]); index(m[1]); if (location.hash.slice(1) !== h) return; if (open(h)) return; } catch (e) { $("#bkErr").hidden = false; } }
    hush(); const was = !$("#bkPlay").hidden; $("#bkPlay").hidden = true; $("#bkPlay").innerHTML = ""; $("#bkList").hidden = false; document.body.classList.remove("playing"); document.title = title;
    if (!m) return; grade(m[1]); const t = m[3] ? document.getElementById(h) : m[2] ? document.getElementById(`${m[1]}-${m[2]}`) : null;
    if (t) { let d = t; while (d) { d.open = true; d = d.parentElement.closest("details"); } t.scrollIntoView({ block: "start", behavior: "instant" }); } else if (was) scrollTo(0, 0);
  }
  if (!$("#bkList")) return;
  $$(".bkTab").forEach((t, i, a) => { t.onclick = () => { grade(t.dataset.g); history.replaceState(null, "", "#" + t.dataset.g); }; t.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = a[(i + d + a.length) % a.length]; n.focus(); n.click(); } }; });
  addEventListener("hashchange", route); grade(2); route();
})();
