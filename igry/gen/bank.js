/* Собирает bank-zadanij.html и bank/pics.js из bank/k*.js.  Запуск: node igry/gen/bank.js (потом node igry/gen/seo.js) */
const fs = require("fs"), path = require("path"), vm = require("vm"), { execFileSync } = require("child_process"), R = path.join(__dirname, "../../"), V = 3;
vm.runInThisContext(fs.readFileSync(R + "bank/core.js", "utf8")); [2, 3, 4].forEach(g => vm.runInThisContext(fs.readFileSync(R + `bank/k${g}.js`, "utf8"))); require(R + "konstruktor/catalog.js");
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"), DIR = ["animals", "family", "food", "cafe", "3d", "toys", "clothes", "rooms", "weather", "day", "doing", "week", "items", "who"];
const raw = [2, 3, 4].map(g => JSON.stringify(BANK[g])).join(""), names = new Set();
for (const [, t] of raw.matchAll(/\{([#\w][^{}":]*(?::[\d:]+)?)\}/g)) { if (/^(yes|no|near|far|#.*|clock.*)$/.test(t)) continue; t.replace(/^\d\*/, "").split("@").forEach((n, i) => i === 1 || names.add(n)); }
const files = {}; for (const n of names) { const f = n.includes("/") ? n : (n === "house" ? "week/house" : (DIR.find(d => fs.existsSync(`${R}igry/img/${d}/${n}.webp`)) || "?") + "/" + n); if (!fs.existsSync(`${R}igry/img/${f}.webp`)) throw "нет картинки " + n; files[n] = f; }
const sz = JSON.parse(execFileSync("python3", ["-c", "import sys,json;from PIL import Image;print(json.dumps({f:Image.open(sys.argv[1]+f+'.webp').size for f in sys.argv[2:]}))", R + "igry/img/", ...new Set(Object.values(files))]));
fs.writeFileSync(R + "bank/pics.js", "var BANK_PICS=" + JSON.stringify(Object.fromEntries(Object.entries(files).map(([n, f]) => [n, [f, ...sz[f]]]))) + ";\n");
const FORM = { C: "выбор ответа", M: "найди пару", O: "порядок слов", S: "две группы", W: "впиши ответ", L: "слово из букв", R: "текст и вопросы", G: "слова в тексте", Q: "по порядку", X: "найди ошибку" };
const form = e => e.k === "S" && Object.keys(e.groups).length > 2 ? "разложи по группам" : FORM[e.k];
let nEx = 0, nSub = 0; const ex = (id, e, t) => (nEx++, `<li><a href="#${id}"><b>${t || esc(e.t)}</b><span>${form(e)}</span></a></li>`);
const grade = g => `<section class="bkGrade" data-g="${g}" id="${g}" role="tabpanel" aria-labelledby="tab${g}"><h2 class="vh">${g} класс</h2>
${BANK[g].mods.map((m, a) => `<details class="bkMod" id="${g}-${a}"><summary><span class="no">${esc(m.n)}</span><span class="nm"><b lang="en">${esc(m.en)}</b> <i>${esc(m.ru)}</i></span></summary><div class="in">
${m.subs.map((s, b) => { nSub++; const id = `${g}-${a}-${b + 1}`, gm = s.games.map(i => { const c = KU_CATALOG.find(x => x.id === i); if (!c) throw i; return `<a href="${c.url}" ${/[а-я]/i.test(c.title) ? "" : 'lang="en"'}>${esc(c.title)}</a>`; });
    return `<details class="bkSub" id="${id}"><summary>${esc(s.t)}</summary><div class="in"><p class="bkInfo"><b>Слова:</b> ${esc(s.w)}. <b>Грамматика:</b> ${esc(s.g)}${/[.?!…]$/.test(s.g) ? "" : "."}</p>
<div class="bkCols"><div><h4>Слова и грамматика</h4><ul>${s.p.map((e, i) => ex(`${id}-${i + 1}`, e)).join("")}${(s.p2 || []).map((e, i) => ex(`${id}-${s.p.length + 3 + i}`, e)).join("")}</ul></div><div><h4>Чтение</h4><ul>${ex(`${id}-${s.p.length + 1}`, s.r, s.r.k === "R" ? `<span lang="en">${esc(s.r.t)}</span>` : null)}</ul></div><div><h4>Письмо</h4><ul>${ex(`${id}-${s.p.length + 2}`, s.wr)}</ul></div></div>${gm.length ? `<p class="bkGames">Ещё по теме: ${gm.join(" ")}</p>` : ""}</div></details>`; }).join("\n")}
</div></details>`).join("\n")}
</section>`;
const body = [2, 3, 4].map(grade).join("\n");
const shell = fs.readFileSync(R + "konstruktor-urokov.html", "utf8"), header = shell.match(/<header class="top">[\s\S]*?<\/header>/)[0].replace(' aria-current="page"', "").replace('href="bank-zadanij.html"', 'href="bank-zadanij.html" aria-current="page"'), footer = shell.match(/<footer>[\s\S]*?<\/footer>/)[0], css = shell.match(/styles\.css\?v=\d+/)[0], js = shell.match(/script\.js\?v=\d+/)[0];
const T = "Банк заданий по английскому для 2–4 класса по модулям", D = `${nEx} упражнений с автоматической проверкой по модулям Spotlight 2, 3 и 4: слова, грамматика, чтение и письмо. Бесплатно и без регистрации.`, U = "https://mariagames.ru/bank-zadanij.html";
fs.writeFileSync(R + "bank-zadanij.html", `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${T}</title>
<meta name="description" content="${D}">
<link rel="canonical" href="${U}">
<link rel="icon" href="favicon.ico" sizes="48x48"><link rel="icon" type="image/png" sizes="96x96" href="favicon-96.png"><link rel="icon" type="image/png" sizes="192x192" href="favicon-192.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta property="og:locale" content="ru_RU">
<meta property="og:site_name" content="Maria Games">
<meta property="og:type" content="website">
<meta property="og:title" content="${T}">
<meta property="og:description" content="${D}">
<meta property="og:url" content="${U}">
<meta property="og:image" content="https://mariagames.ru/img/og-home.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="author" content="Кушкай Мария Андреевна">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "CollectionPage", name: T, description: D, url: U, inLanguage: "ru", isAccessibleForFree: true, educationalLevel: "2–4 класс" }, { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Главная", item: "https://mariagames.ru/" }, { "@type": "ListItem", position: 2, name: "Банк заданий" }] }] })}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Caveat:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${css}">
<link rel="stylesheet" href="bank/bank.css?v=4">
</head>
<body>
${header}
<main class="bk"><div class="wrap">
<div id="bkList">
  <h1>Банк заданий</h1>
  <p class="lead">${nEx} упражнений с автоматической проверкой для 2–⁠4 классов. Выберите класс, модуль и подтему.</p>
  <p class="bkErr" id="bkErr" role="alert" hidden>Упражнение не загрузилось. Проверьте интернет и откройте его ещё раз.</p>
  <div class="bkTabs" role="tablist" aria-label="Класс">${[2, 3, 4].map(g => `<button type="button" role="tab" class="bkTab" id="tab${g}" data-g="${g}" aria-selected="${g === 2}" aria-controls="${g}">${g} класс</button>`).join("")}</div>
${body}
  <p class="bkFine">Темы идут в порядке модулей Spotlight. Сайт не связан с авторами и издательством учебника: слова и порядок тем сверяйте со своим изданием. Ответы учеников не сохраняются и никуда не отправляются.</p>
  <noscript><p class="bkFine">Чтобы выполнять упражнения, включите JavaScript.</p></noscript>
</div>
<div id="bkPlay" hidden></div>
</div></main>
<div id="bkToast" role="status" hidden></div>
${footer}
<script src="${js}"></script>
<script>window.BANK_V=${V}</script>
<script src="bank/core.js?v=${V}"></script>
<script src="bank/pics.js?v=${V}"></script>
<script src="bank/words.js?v=2"></script>
<script src="bank/player.js?v=5"></script>
</body>
</html>
`);
console.log("подтем", nSub, "упражнений", nEx, "картинок", names.size, "| описание", D.length);
