/* Анаграммы: картинка → собрать слово из перепутанных букв (нажать или перетащить) */
const MANY = "jeans shoes socks shorts boots sunglasses flippers gloves glasses lemons tomatoes potatoes carrots biscuits eyes ears legs".split(" "), MASS = "rice jelly cheese chicken bread milk jam tea".split(" ");
function anagrams(name) {
  const set = SETS[name], scene = $("#scene"); scene.classList.add(name); if (set.src || set.txt || set.flag || set.body) scene.classList.add("lex");
  /* слово набора → что собрать из букв и подсказка-фраза */
  const ANA = (set.ana || set.words.map(w => [w])).map(([w, s, q]) => ({ w, s: s || w, q }));
  if (name === "furniture") document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${ROOM_DEFS}</svg>`);
  const mix = w => { let m; do m = shuffle([...w]); while (m.join("").toLowerCase() === w.toLowerCase() || m[0] === w[0] && w.length > 3 && Math.random() < .7 || ["palm"].includes(m.join(""))); return m; };
  const task = ({ w: pic, s: w, q: hint }) => ({
    how: "Собери слово из букв.", q: hint || (set.q ? set.q : name === "family" ? "Who’s this?" : MANY.includes(w) ? "What are these?"   : "What’s this?"), full: hint ? hint.replace("___", w).replace(/^./, c => c.toUpperCase()) : set.full ? set.full(w) : MASS.includes(w) ? `It’s ${w}.` : w === "sea" ? "It’s the sea." : MANY.includes(w) ? `They’re ${w}.` : name === "family" ? `This is my ${w}.` : `It’s ${/^[aeiou]/.test(w) ? "an" : "a"} ${w}.`,
    show() { scene.classList.remove("yes"); scene.innerHTML = set.art(pic); }, done() { scene.classList.add("yes"); },
    custom(quiz) {
      const box = el("div", "wbox"), cells = el("div", "cells"), lets = el("div", "lets"); box.style.setProperty("--n", w.length); let lock = false;
      const C = [...w].map((_, i) => { const c = el("div", "cell"); c.setAttribute("aria-label", `Буква ${i + 1}`); cells.append(c); return c; }), free = () => C.find(c => !c.firstChild);
      const clear = () => lets.querySelectorAll(".clue").forEach(x => x.classList.remove("clue"));
      const check = () => {
        if (free()) return; lock = true; const bad = C.filter((c, i) => c.textContent !== w[i]); C.forEach(c => { if (!bad.includes(c)) { c.classList.add("good"); c.firstChild.disabled = true; } });
        if (!bad.length) return quiz.right();
        bad.forEach(c => c.classList.add("bad")); quiz.wrong();
        setTimeout(() => { if (quiz.t !== me) return; bad.forEach(c => { c.classList.remove("bad"); lets.append(c.firstChild); }); lock = false; if (quiz.miss > 1) { const i = C.indexOf(free()); [...lets.children].find(x => x.textContent === w[i]).classList.add("clue"); } }, 900);
      };
      const me = quiz.t, place = (b, c) => { if (lock || !c) return; clear(); const old = c.firstChild, from = b.parentNode; if (c.classList.contains("good")) return; if (old && old !== b) (from === lets ? lets : from).append(old); c.append(b); Sound.play("tap"); $("#fb").innerHTML = ""; check(); };
      const home = b => { if (lock || b.parentNode === lets) return; lets.append(b); Sound.play("tap"); };
      mix(w).forEach((ch, i) => {
        const b = el("button", "let k" + i % 4, ch); b.type = "button"; const tap = () => b.parentNode === lets ? place(b, free()) : home(b);
        b.onclick = e => { if (e.detail === 0) tap(); };
        b.onpointerdown = e => {
          if (e.button > 0 || lock || b.disabled) return; b.setPointerCapture(e.pointerId); const x0 = e.clientX, y0 = e.clientY; let f = null;
          const under = ev => C.find(c => { const r = c.getBoundingClientRect(); return !c.classList.contains("good") && ev.clientX > r.left - 4 && ev.clientX < r.right + 4 && ev.clientY > r.top - 24 && ev.clientY < r.bottom + 24; });
          b.onpointermove = ev => { if (!f) { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return; f = el("div", "let fly", ch); f.style.setProperty("--fw", b.offsetWidth + "px"); document.body.append(f); b.style.opacity = .25; } f.style.left = ev.clientX + "px"; f.style.top = ev.clientY + "px"; const u = under(ev); C.forEach(c => c.classList.toggle("over", c === u)); };
          b.onpointerup = b.onpointercancel = ev => { b.onpointermove = b.onpointerup = b.onpointercancel = null; if (!f) { if (ev.type === "pointerup") tap(); return; } f.remove(); b.style.opacity = ""; C.forEach(c => c.classList.remove("over")); const u = ev.type === "pointerup" && under(ev); if (u) place(b, u); else home(b); };
        };
        lets.append(b);
      });
      box.append(cells, lets); $("#answers").append(box);
    }
  });
  /* короткие слова идут первыми */
  new Quiz({ retry: true, words: ANA.map(a => a.s), pic: () => `<div class="pairs" lang="en">${(set.words.length > 8 ? set.words.slice(0, 8) : set.words).map(w => `<div>${set.art(w)}</div>`).join("")}</div>`, make: () => shuffle(ANA).slice(0, 8).sort((a, b) => a.s.length - b.s.length).map(task) });
}
