/* Начало новогодних игр: вводная → изучение слов (посмотреть, потом подписать картинки) → основная часть.
   warm({ intro: { how, q, btn, scene }, groups: [[слова [что показать, слово, перевод]]], ready: { how, q, btn, scene }, words: [] }, запуск основной части) */
function warm(o, go) {
  const S = $("#scene"), pic = p => p[0] === "<" ? p : img(p);
  const page = (p, last) => ({ how: p.how, q: p.q, page: true, show() { S.innerHTML = p.scene; }, custom(z) {
    const row = el("div", "wbtns"), b = el("button", "btn honey", p.btn); b.type = "button"; b.id = "wgo"; b.lang = "ru"; b.onclick = () => { Sound.play("wear"); z.step(); }; row.append(b);
    if (!last) { const k = el("button", "btn light", "Пропустить слова"); k.type = "button"; k.id = "wskip"; k.lang = "ru"; k.onclick = () => { Sound.play("tap"); z.leave(); }; row.append(k); } $("#answers").append(row); } });
  const learn = g => ({ how: "Новые слова. Прочитай вслух. Нажми на карточку, чтобы увидеть перевод.", q: "Look and say.",
    show() { const c = g.length > 4 || g.length === 3 ? 3 : 2; S.innerHTML = ""; const w = el("div", "cards c" + c); w.style.setProperty("--n", c); w.lang = "en"; g.forEach(([p, t, ru]) => { const b = el("button", "tc", pic(p) + `<span>${t}</span>`); b.type = "button"; b.onclick = () => { Sound.play("tap"); const s = b.lastElementChild, r = s.lang === "ru"; s.lang = r ? "en" : "ru"; s.textContent = r ? t : ru; }; w.append(b); }); S.append(w); },
    custom(z) { const b = el("button", "btn honey", "Подписать картинки →"); b.type = "button"; b.id = "wgo"; b.lang = "ru"; b.onclick = () => { Sound.play("tap"); z.step(); }; $("#answers").append(b); } });
  const check = g => { const c = g.length > 4 || g.length === 3 ? 3 : 2; return place("Подпиши картинки: перетащи слово или нажми на слово и на картинку.", "Match the words.", `<div class="cards c${c}" style="--n:${c}" lang="en">${shuffle(g).map(([p, t]) => `<button type="button" class="tc" data-slot="${t}" aria-label="Картинка">${pic(p)}</button>`).join("")}</div>`, g.map(([, t]) => ({ cap: t, to: t })), { hint: "Посмотри на картинку и прочитай слово ещё раз.", tray: "two" }); };
  class Warm extends Quiz {
    start() { S.classList.add("warm"); super.start(); }
    show() { super.show(); scrollTo({ top: 0, behavior: "instant" }); }
    progress() { const t = this.tasks[this.i], n = o.groups.length, k = Math.ceil(this.i / 2); $("#num").textContent = t.page ? "" : `Слова: ${k} из ${n}`; $("#dots").innerHTML = t.page ? "" : o.groups.map((_, i) => `<i class="${i < k - 1 ? "ok" : i === k - 1 ? "now" : ""}"></i>`).join(""); }
    right() { super.right(); const b = $("#next"); if (b) b.textContent = "Дальше →"; }
    step() { this.i++; this.show(); }
    leave() { this.over = true; S.classList.remove("warm"); S.innerHTML = ""; $("#answers").innerHTML = ""; $("#fb").innerHTML = ""; go(); }
    end() { this.leave(); }
  }
  preload(o.groups.flat().map(x => x[0]).filter(p => p[0] !== "<"));
  const last = page(o.ready, true), c0 = last.custom; last.custom = z => { c0(z); $("#wgo").onclick = () => { Sound.play("wear"); z.leave(); }; };
  new Warm({ words: [], make: () => [page(o.intro), ...o.groups.flatMap(g => [learn(g), check(g)]), last] });
}
