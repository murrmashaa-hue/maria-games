/* Поиск по интерактивным заданиям: название, тема, слова (по-английски и по-русски), грамматика, класс. Данные: poisk-data.js */
(function () {
  var D = window.POISK, box = document.getElementById("poisk"); if (!D || !box) return;
  var inp = box.querySelector("input"), info = document.getElementById("pInfo"), clr = box.querySelector(".pClr"), tags = box.querySelectorAll("[data-q]"), grid = document.querySelector("#games .cards"), none = document.getElementById("pNone");
  var STOP = /^(и|в|на|по|про|для|с|о|а|the|игр[аыуе]?|задани[еяй]|упражнени[еяй]|тем[аыу]|слов[оа]|spotlight|спотлайт|класс[аеу]?|кл)$/, CYR = /[а-я]/;
  function norm(s) { return String(s).toLowerCase().replace(/ё/g, "е").replace(/[’`´]/g, "'").replace(/[‑–—]/g, "-"); }
  function words(s) { return norm(s).split(/[^a-zа-я0-9'-]+/).filter(Boolean); }
  /* русская основа слова: без окончания */
  function stem(t) { if (!CYR.test(t) || t.length < 3) return t; if (t.length === 3) return t.replace(/[аеиоуыюяэ]$/, ""); var s = t.replace(/(иями|ями|ами|ого|его|ому|ему|ыми|ими|ых|их|иях|ях|ах|ая|яя|ое|ее|ые|ие|ый|ий|ой|ей|ую|юю|ов|ев|ам|ям|ом|ем|ия|ию|ии|[аяоеиыуюьй])$/, ""); return s.length >= 3 ? s : t.slice(0, 3); }
  function same(w, t) { if (w === t) return true; if (CYR.test(t)) return stem(w) === stem(t); return w.replace(/'s$|s$/, "") === t.replace(/'s$|s$/, "") && t.length > 2 || w.replace(/'/g, "") === t.replace(/'/g, ""); }
  function begins(w, t) { if (t.length < 2) return false; var s = CYR.test(t) && t.length > 4 ? stem(t) : t; return w.indexOf(s) === 0; }
  function lev(a, b) { if (Math.abs(a.length - b.length) > 2) return 9; var p = [], i, j, c; for (j = 0; j <= b.length; j++) p[j] = j; for (i = 1; i <= a.length; i++) { c = [i]; for (j = 1; j <= b.length; j++) c[j] = Math.min(c[j - 1] + 1, p[j] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[b.length]; }
  var cards = [].slice.call(document.querySelectorAll("a.card")).filter(function (c) { return D[c.getAttribute("href")]; }).map(function (el, i) {
    var d = D[el.getAttribute("href")], w = d.w.map(function (p) { return { p: p, l: words(p[0] + " " + p[1]) }; });
    /* поля по важности: название, тема, слова, грамматика, описание и слова «Колёс» */
    return { el: el, i: i, home: el.parentNode, next: null, g: d.g, w: w, f: [[8, words(d.t)], [6, words(d.k)], [5, [].concat.apply([], w.map(function (x) { return x.l; }))], [5, words(d.r)], [2, words(d.d + " " + (d.x || ""))]] };
  });
  var EN = "qwertyuiop[]asdfghjkl;'zxcvbnm,.`", RUS = "йцукенгшщзхъфывапролджэячсмитьбюе";
  function flip(s) { return s.toLowerCase().split("").map(function (c) { var i = EN.indexOf(c); if (i >= 0) return RUS[i]; i = RUS.indexOf(c); return i >= 0 ? EN[i] : c; }).join(""); }
  function run(q, typo, part) {
    var grade = 0, s = norm(q).replace(/(?:spotlight|спотлайт)\s*([2-5])|([2-5])(?:\s*-?\s*[а-я]{1,2})?\s*(?:класс[а-я]*|кл)(?![а-я])/g, function (m, a, b) { grade = +(a || b); return " "; });
    var t = words(s).filter(function (x) { return !STOP.test(x); }), i; if (!t.length && !grade) return null;
    var test = t.map(function (x) {
      /* если есть точное слово, похожие начала не мешают: cat не находит carton */
      var hit = function (fn) { return cards.some(function (c) { return c.f.some(function (f) { return f[1].some(function (w) { return fn(w, x); }); }); }); };
      return hit(same) ? same : hit(begins) ? begins : typo && x.length > 4 ? function (w, y) { return w.length > 3 && lev(w, y) < (y.length > 6 ? 3 : 2); } : begins;
    });
    return cards.map(function (c) {
      if (grade && c.g.length && c.g.indexOf(grade) < 0) return null;
      var score = 0, got = 0; for (i = 0; i < t.length; i++) { var best = 0; c.f.forEach(function (f) { if (f[0] > best && f[1].some(function (w) { return test[i](w, t[i]); })) best = f[0]; }); if (!best && !part) return null; if (best && t[i].length > 2) got++; score += best; }
      if (part) { if (!got) return null; score += got * 50; }
      var ph = " " + t.join(" ") + " "; if (t.length > 1) c.f.forEach(function (f) { if ((" " + f[1].join(" ") + " ").indexOf(ph) >= 0) score += f[0] * 2; });
      if (grade && c.g.length) score += c.g.length === 1 ? 4 : 3;
      var why = c.w.filter(function (x) { return t.some(function (y, k) { return x.l.some(function (w) { return test[k](w, y); }); }); }).slice(0, 3).map(function (x) { return x.p[0] + " — " + x.p[1]; });
      return { c: c, score: score, why: why };
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score || a.c.i - b.c.i; });
  }
  function count(n) { var a = n % 10, b = n % 100; return n + (a === 1 && b !== 11 ? " задание" : a > 1 && a < 5 && (b < 12 || b > 14) ? " задания" : " заданий"); }
  function show() {
    var q = inp.value.trim(), r = q ? run(q) : null, note = "";
    if (r && !r.length) { var f = flip(q), r2 = run(f); if (r2 && r2.length) { r = r2; note = " по запросу «" + f + "»"; } else { r2 = run(q, true); if (r2 && r2.length) { r = r2; note = " с похожими словами"; } else if ((r2 = run(q, true, true)) && r2.length) { r = r2.filter(function (x) { return x.score > r2[0].score - 50; }); note = " по части слов"; } } }
    document.body.classList.toggle("poiskOn", !!r); clr.hidden = !q;
    [].forEach.call(document.querySelectorAll(".pWhy"), function (e) { e.remove(); });
    cards.forEach(function (c) { c.el.hidden = !!r; c.home.appendChild(c.el); });
    if (r) r.forEach(function (x) { x.c.el.hidden = false; grid.appendChild(x.c.el); if (x.why.length) { var p = document.createElement("div"); p.className = "pWhy"; p.textContent = x.why.join(", "); var m = x.c.el.querySelector(".meta"); m.parentNode.insertBefore(p, m); } });
    info.textContent = r ? (r.length ? "Найдено: " + count(r.length) + note : "") : ""; none.hidden = !(r && !r.length);
    [].forEach.call(tags, function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-q").toLowerCase() === q.toLowerCase()); });
    try { var u = new URL(location.href); if (q) u.searchParams.set("q", q); else u.searchParams.delete("q"); history.replaceState(history.state, "", u); } catch (e) {}
  }
  var tm; inp.addEventListener("input", function () { clearTimeout(tm); tm = setTimeout(show, 120); });
  box.addEventListener("submit", function (e) { e.preventDefault(); clearTimeout(tm); show(); inp.blur(); });
  clr.addEventListener("click", function () { inp.value = ""; show(); inp.focus(); });
  [].forEach.call(document.querySelectorAll("[data-q]"), function (b) { b.addEventListener("click", function () { var v = b.getAttribute("data-q"); inp.value = inp.value === v ? "" : v; show(); }); });
  box.hidden = false; var q0 = ""; try { q0 = new URLSearchParams(location.search).get("q") || ""; } catch (e) {} if (q0) { inp.value = q0; show(); }
})();
