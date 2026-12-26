/* Общий движок мини-игр: звук, прогресс, варианты ответа, итог раунда */
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- звук ---------- */
const Sound = {
  on: true, ctx: null,
  init() {
    try { this.on = localStorage.getItem("gameSound") !== "0"; } catch (e) { }
    const b = $(".snd"); if (!b) return;
    const show = () => { b.setAttribute("aria-pressed", this.on); b.setAttribute("aria-label", this.on ? "Выключить звук" : "Включить звук"); };
    show();
    b.onclick = () => { this.on = !this.on; try { localStorage.setItem("gameSound", this.on ? "1" : "0"); } catch (e) { } show(); this.play("tap"); };
  },
  note(f, t, d, v = .07, type = "sine") {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(), s = c.currentTime + t;
    o.type = type; o.frequency.value = f; o.connect(g); g.connect(c.destination);
    g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .015); g.gain.exponentialRampToValueAtTime(.0001, s + d);
    o.start(s); o.stop(s + d + .02);
  },
  play(n) {
    if (!this.on) return;
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === "suspended") this.ctx.resume();
      ({
        tap: () => this.note(520, 0, .09, .04), wear: () => { this.note(420, 0, .1); this.note(660, .07, .16); },
        ok: () => [523, 659, 784].forEach((f, i) => this.note(f, i * .08, .25)), no: () => { this.note(260, 0, .16, .05, "triangle"); this.note(220, .1, .2, .05, "triangle"); },
        end: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => this.note(f, i * .12, .35))
      })[n]();
    } catch (e) { }
  }
};
Sound.init();

const PRAISE = ["Great!", "Yes!", "Super!", "Well done!", "Cool!"];
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.7l-6.3 3.5L7 14.1 1.8 9.2l7.1-.9z"/></svg>';

function stars(good, total) { const n = good >= total * .85 ? 3 : good >= total * .5 ? 2 : 1; return `<div class="stars" role="img" aria-label="${n} из 3">${[0, 1, 2].map(i => STAR.replace("<svg", `<svg class="${i < n ? "on" : ""}"`)).join("")}</div>`; }

/* ---------- раунд ----------
   task: { how, q, full, opts:[..], ans, cols, show(), done() } — варианты ответа
         { ..., build:[слова] }  — собрать фразу
         hint — подсказка после ошибки; retry: true у раунда — задания с ошибкой (до двух) повторяются в конце
         { ..., custom(api) }    — ответ прямо на картинке: api.right() / api.wrong()        */
class Quiz {
  constructor({ make, words, pic, other, retry }) { Object.assign(this, { make, words, pic, other, retry }); this.start(); }
  start() { this.tasks = this.make(); this.base = this.tasks.length; this.i = 0; this.marks = []; $("#final").hidden = true; $("#game").hidden = false; this.show(); }
  progress() {
    $("#num").textContent = this.i < this.base ? `Задание ${this.i + 1} из ${this.base}` : "Повторим!";
    $("#dots").innerHTML = this.tasks.map((_, k) => `<i class="${this.marks[k] || (k === this.i ? "now" : "")}"></i>`).join("");
  }
  show() {
    const t = this.t = this.tasks[this.i]; this.miss = 0; this.over = false;
    this.progress();
    $("#how").textContent = t.how; $("#q").innerHTML = t.q.replace("___", '<span class="gap" aria-label="пропуск">&nbsp;</span>');
    const box = $("#answers"); box.innerHTML = ""; $("#fb").innerHTML = "";
    t.show && t.show(this);
    if (t.opts) this.options(box, t); else if (t.build) this.builder(box, t);
    if (t.custom) t.custom(this);
    if (innerWidth <= 860) scrollTo({ top: 0, behavior: "instant" });
  }
  options(box, t) {
    const wrap = el("div", "opts " + (t.cols || "") + (t.opts.filter(o => /\b(red|blue|green|yellow|black|white|pink|brown|orange|purple|gr[ea]y)\b/i.test(o)).length > 1 ? " calm" : ""));
    (t.keep ? t.opts : shuffle(t.opts)).forEach(o => {
      const b = el("button", "opt"); b.type = "button"; b.textContent = o;
      b.onclick = () => {
        if (this.over) return;
        if (o === t.ans) { b.classList.add("ok"); wrap.classList.add("done"); wrap.querySelectorAll("button").forEach(x => x.disabled = true); this.right(); }
        else { b.classList.add("no"); b.disabled = true; this.wrong(); }
      };
      wrap.append(b);
    });
    box.append(wrap);
  }
  builder(box, t) {
    const slots = el("div", "slots"), tiles = el("div", "tiles"); let mix; do mix = shuffle(t.build); while (mix.join() === t.build.join());
    const check = () => {
      if (slots.children.length < t.build.length) return;
      if ([...slots.children].map(x => x.textContent).join(" ") === t.build.join(" ")) { slots.classList.add("ok"); slots.querySelectorAll("button").forEach(x => x.disabled = true); this.right(); }
      else { /* слова, которые уже стоят верно с начала фразы, остаются на месте */
        slots.classList.add("no"); this.wrong(); setTimeout(() => { slots.classList.remove("no"); const w = [...slots.children], k = w.findIndex((x, i) => x.textContent !== t.build[i]); w.slice(k).forEach(x => tiles.append(x)); }, 900); }
    };
    mix.forEach((w, i) => {
      const b = el("button", "tile k" + i % 4); b.type = "button"; b.textContent = w;
      b.onclick = () => { if (this.over || slots.classList.contains("no")) return; Sound.play("tap"); (b.parentNode === tiles ? slots : tiles).append(b); check(); };
      tiles.append(b);
    });
    box.append(slots, tiles);
  }
  wrong() { if (this.over) return; this.miss++; Sound.play("no"); $("#fb").innerHTML = '<div class="msg no" role="status"><b>Try again!</b>' + (this.t.hint ? ` <span lang="ru">${this.t.hint}</span>` : "") + "</div>"; }
  right() {
    if (this.over) return; this.over = true; const t = this.t;
    this.marks[this.i] = this.miss ? "mid" : "ok"; if (this.retry && this.miss && this.i < this.base && this.tasks.length < this.base + 2) this.tasks.push(t); this.progress(); Sound.play("ok");
    const g = $("#q .gap"); if (g) { g.textContent = t.ans; g.classList.add("ok"); g.removeAttribute("aria-label"); }
    t.done && t.done(this);
    const fb = $("#fb"); fb.innerHTML = `<div class="msg ok" role="status"><b>${pick(PRAISE)}</b> ${t.full || ""}</div>`;
    const last = this.i === this.tasks.length - 1, n = el("button", "btn honey", last ? "Итог раунда →" : "Дальше →"); n.type = "button"; n.id = "next";
    n.onclick = () => { Sound.play("tap"); this.i++; last ? this.end() : this.show(); };
    fb.append(n); n.focus({ preventScroll: true });
    if (n.getBoundingClientRect().bottom > innerHeight) n.scrollIntoView({ block: "end", behavior: "smooth" });
  }
  end() {
    const n = this.base, good = this.marks.slice(0, n).filter(m => m === "ok").length, f = $("#final");
    $("#game").hidden = true; f.hidden = false; Sound.play("end");
    if (typeof this.pic === "function") { $("#scene").innerHTML = ""; $("#answers").innerHTML = ""; } // иначе цвета итоговой картинки берутся из скрытой сцены
    f.innerHTML = `<div class="pic">${typeof this.pic === "function" ? this.pic() : this.pic}</div><h2>Well done!</h2>${stars(good, n)}<p class="res">С первого раза: ${good} из ${n}</p><div class="words">${this.words.map(w => `<span>${w}</span>`).join("")}</div>
      <div class="row"><button class="btn honey" type="button" id="again">Играть ещё раз</button>${this.other ? `<button class="btn light" type="button" id="other">${this.other[0]}</button>` : ""}<a class="btn light" href="../besplatnye-materialy.html">Все игры</a></div>`;
    $("#again").onclick = () => this.start(); if (this.other) $("#other").onclick = this.other[1]; scrollTo(0, 0);
  }
}
