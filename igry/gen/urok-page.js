/* Собирает urok.html (страница проходного урока). Запуск: node igry/gen/urok-page.js */
const fs = require("fs"), R = require("path").join(__dirname, "../../"), V = 4, BV = 3;
const shell = fs.readFileSync(R + "konstruktor-urokov.html", "utf8"), css = shell.match(/href="(styles\.css\?v=\d+)"/)[1];
fs.writeFileSync(R + "urok.html", `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Проходной урок английского — Конструктор уроков</title>
<meta name="description" content="Готовый урок английского по теме Spotlight: разминка, новые слова, теория, тренировка, игра, рефлексия.">
<meta name="robots" content="noindex,follow">
<link rel="icon" href="favicon.ico" sizes="48x48"><link rel="icon" type="image/png" sizes="96x96" href="favicon-96.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="theme-color" content="#FBFBF8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Caveat:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${css}">
<link rel="stylesheet" href="bank/bank.css?v=4">
<script src="podpiska.js?v=4" data-lock></script>
<link rel="stylesheet" href="urok/urok.css?v=${V}">
</head>
<body class="uBody">
<main class="uWrap">
  <header class="uTop" id="uTop"></header>
  <div id="uBox" aria-live="polite"><div class="uCard uMsg"><p>Урок загружается…</p></div></div>
  <noscript><p class="uCard">Для урока нужен включённый JavaScript.</p></noscript>
</main>
<script>window.BANK_V=${BV}</script>
${["bank/core.js", "bank/k2.js", "bank/k3.js", "bank/k4.js", "bank/pics.js", "bank/words.js", "konstruktor/catalog.js", "urok/grammar.js", "urok/data.js", "urok/lesson.js", "bank/player.js", "urok/run.js"].map(f => `<script src="${f}?v=${f === "bank/player.js" ? 5 : f === "bank/words.js" ? 2 : f === "urok/run.js" ? 5 : /^bank/.test(f) ? BV : V}"></script>`).join("\n")}
</body>
</html>
`);
console.log("urok.html готов");

/* Короткий список тем для формы на главной (index.html): без банка, чтобы страница не тяжелела */
const vm = require("vm");
["bank/core.js", "bank/k2.js", "bank/k3.js", "bank/k4.js", "urok/grammar.js", "urok/data.js", "urok/lesson.js"].forEach(f => vm.runInThisContext(fs.readFileSync(R + f, "utf8")));
const home = UROK_LESSON.order().map(o => ({ id: "u" + o.id, grade: o.g, title: o.s.t, group: o.m.n + " · " + o.m.en }));
fs.writeFileSync(R + "konstruktor/topics-home.js", "/* Собирается igry/gen/urok-page.js. Темы конструктора для формы на главной. */\nvar KU_HOME = " + JSON.stringify(home) + ";\n");
console.log("konstruktor/topics-home.js:", home.length, "тем");
