/* Собирает 12 игр декабря 2026 (пробелы по модулям). Запуск: node igry/gen/mk12.js, потом gen/seo.js */
const fs = require("fs"), path = require("path"), D = path.join(__dirname, "../");
const V = 1, games = {}; require("./g12a.js")(games); require("./g12b.js")(games);
const snd = fs.readFileSync(D + "word-train.html", "utf8").match(/<button class="snd"[\s\S]*?<\/button>/)[0];
for (const [id, g] of Object.entries(games)) {
  const u = "https://mariagames.ru/igry/" + id + ".html", og = "https://mariagames.ru/igry/img/og-" + g.pic + ".jpg";
  fs.writeFileSync(D + id + ".html", `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${g.title}</title>
<meta name="description" content="${g.desc}">
<link rel="canonical" href="${u}">
<link rel="icon" href="../favicon.ico" sizes="48x48"><link rel="icon" type="image/png" sizes="96x96" href="../favicon-96.png">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<meta property="og:locale" content="ru_RU"><meta property="og:type" content="website"><meta property="og:title" content="${g.title}"><meta property="og:description" content="${g.desc}"><meta property="og:url" content="${u}"><meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#FBFBF8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="games.css?v=4"><link rel="stylesheet" href="stage.css?v=${V}">
<style>${g.css ? "\n" + g.css.trim() + "\n" : ""}</style>
</head>
<body>
<main class="app">
<header class="bar"><a class="back" href="../besplatnye-materialy.html" aria-label="Все игры">←<span> Все игры</span></a><h1 lang="en">${g.h}</h1>${snd}</header>
<section id="game">
  <div class="prog"><span id="num"></span><div class="dots" id="dots"></div></div>
  <div class="play"><div class="scene" id="scene" role="group" aria-label="${g.aria}"></div>
    <div class="task"><p class="how" id="how"></p><div class="q" id="q" lang="en"></div><div id="answers" lang="en"></div><div class="fb" id="fb" lang="en"></div></div></div>
</section>
<section id="final" class="final" hidden></section>
</main>
<script src="common.js?v=5"></script>
<script src="drag.js?v=1"></script>
<script src="stage.js?v=${V}"></script>
<script>
${g.js.trim()}
</script>
</body>
</html>
`);
}
console.log(Object.keys(games).join(","));
