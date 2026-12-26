/* Герой идёт по дорожке к цели: шаг за каждое задание, прыжок за верный ответ, покачивание за ошибку.
   Перед файлом: window.WAY = ["герой", "цель"] — картинки из img/ */
{
  const P = Quiz.prototype, { progress, right, wrong } = P, dots = $("#dots"), box = el("div", "way"), RD = /^(who|day|doing|rooms|mood|life|star|out|memo|rules|act)\//;
  dots.before(box); box.append(dots);
  const add = (p, c) => { const i = new Image(); i.src = `img/${p}.webp`; i.alt = ""; i.draggable = false; i.className = c + (RD.test(p) ? " rd" : ""); box.append(i); return i; };
  const goal = add(WAY[1], "wayG"), hero = add(WAY[0], "wayH"), play = (x, c) => { x.classList.remove("hop", "sad", "got"); void x.offsetWidth; x.classList.add(c); };
  P.progress = function () { progress.call(this); hero.style.setProperty("--p", Math.min(1, (this.i + (this.over ? 1 : 0)) / this.tasks.length)); };
  P.right = function () { if (this.over) return; right.call(this); play(hero, "hop"); if (this.i === this.tasks.length - 1) play(goal, "got"); };
  P.wrong = function () { if (!this.over) play(hero, "sad"); wrong.call(this); };
}
