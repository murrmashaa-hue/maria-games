/* SEO: блок «Преподавателю» и разметка на страницах заданий, страницы по модулям Spotlight, каталог, карта сайта.
   Запуск из любой папки: node igry/gen/seo.js  (повторный запуск безопасен; запускать после пересборки «Колёс» и новых игр) */
const fs = require("fs"), path = require("path"), { execSync } = require("child_process"), R = path.join(__dirname, "../../"), U = "https://mariagames.ru/";
["catalog", "curriculum-demo", "planner"].forEach(f => require(R + "konstruktor/" + f + ".js")); const P = KU_PLANNER, read = f => fs.readFileSync(R + f, "utf8"), esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const write = (f, s) => { if (!fs.existsSync(R + f) || read(f) !== s) fs.writeFileSync(R + f, s); };
const ld = o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`, crumbs = a => ({ "@type": "BreadcrumbList", itemListElement: a.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, ...(u !== undefined ? { item: U + u } : {}) })) });
const HUB = { 2: "spotlight-2-interaktivnye-zadaniya.html", 3: "spotlight-3-interaktivnye-zadaniya.html", 4: "spotlight-4-interaktivnye-zadaniya.html" }, CATP = "besplatnye-materialy.html";
/* Подписка: бесплатны только эти задания, остальные закрыты замком podpiska.js */
const FREE = new Set(["igry/word-wheel-letter-teams.html", "igry/guess-who.html", "igry/can-you-save-the-day.html"]), isFree = e => FREE.has(e.url);
const unfree = t => t.replace(/([Бб])есплатн(?:ая|ое|ые|ый) (\S)/g, (m, b, c) => b === "Б" ? c.toUpperCase() : c).replace(/ — бесплатно онлайн/g, " — онлайн");
const GATE = `<!--GATE--><script src="../podpiska.js?v=4" data-lock></script><!--/GATE-->\n`;
const games = KU_CATALOG.filter(e => e.url.startsWith("igry/")), cat = read(CATP), img = e => { const m = cat.match(new RegExp(`href="${e.url}"[\\s\\S]*?<img src="([^"]+)" alt="([^"]*)"`)); return m ? { src: m[1], alt: m[2] } : { src: "img/og-home.jpg", alt: "" }; };
const mins = e => e.durationMinutes[0] === e.durationMinutes[1] ? (n => n + (n % 10 === 1 && n !== 11 ? " минуту" : n % 10 > 1 && n % 10 < 5 && (n < 10 || n > 20) ? " минуты" : " минут"))(e.durationMinutes[0]) : e.durationMinutes.join("–") + " минут";
const cls = e => e.grades.length ? (e.grades.length > 1 ? "2–3 класс" : e.grades[0] + " класс") : "учимся читать";
/* банк: у каждой подтемы есть список подходящих заданий */
const vm = require("vm"), BX = vm.createContext({}); ["core", "k2", "k3", "k4"].forEach(f => vm.runInContext(read("bank/" + f + ".js"), BX)); const BANK = vm.runInContext("BANK", BX);
const bankGames = m => [...new Set(m.subs.flatMap(s => s.games))].filter(i => !/dragon-race|pop-the-balloons/.test(i)).map(i => KU_CATALOG.find(e => e.id === i)), inBank = (g, e) => BANK[g].mods.some(m => bankGames(m).includes(e));
/* что подходит к теме программы: только уверенные совпадения по словам */
const fit = t => P.findMatches({ grade: t.grade, title: t.title, vocabulary: t.vocabulary, grammar: t.grammar, focusTags: [] }, KU_CATALOG).filter(m => m.lexical && m.ex.id !== "christmas-mission")
  .concat(/christmas/.test(t.id || "") ? KU_CATALOG.filter(e => e.id === "christmas-mission").map(ex => ({ ex, words: [], grammar: ["like / likes"], lexical: true })) : []);
const similar = e => games.filter(x => x !== e).map(x => { const w = x.vocabulary.filter(v => e.vocabulary.includes(v)).length, g = x.grammar.filter(v => e.grammar.includes(v)).length, t = x.topics.filter(v => e.topics.includes(v)).length; return [w + g * 4 + t * 5, x]; }).filter(a => a[0] >= 3).sort((a, b) => b[0] - a[0]).slice(0, 4).map(a => a[1]);

for (const e of games) {
  let s = read(e.url); s = s.replace(/<!--TINFO-->[\s\S]*?<!--\/TINFO-->\n?/g, "").replace(/<!--TLD-->[\s\S]*?<!--\/TLD-->\n?/g, "").replace(/<!--GATE-->[\s\S]*?<!--\/GATE-->\n?/g, "");
  if (!isFree(e)) s = unfree(s);
  const im = img(e), desc = (s.match(/name="description" content="([^"]*)"/) || [])[1], hubs = [2, 3, 4].filter(g => inBank(g, e) || KU_TOPICS.some(t => t.grade === g && fit(t).some(m => m.ex === e)));
  const block = `<!--TINFO--><aside class="tInfo" lang="ru"><div>
<h2>Преподавателю: что отрабатывает ${e.grades.length ? "это задание" : "эта игра"}</h2>
<p>${esc(e.description)} Занимает ${mins(e)}${e.grades.length ? ", подходит для " + (e.grades.length > 1 ? "2–3 класса" : e.grades[0] + " класса") : ""}. Открывается в браузере${isFree(e) ? ", бесплатно и без регистрации" : ` после <a href="../podpiska.html">оплаты доступа</a> (${"449"} ₽ за 30 дней, вместе с остальными заданиями и готовыми уроками)`}.</p>
<p><b>${e.grades.length ? "Слова" : "Примеры слов"}:</b> <span lang="en">${esc(e.vocabulary.join(", "))}</span>.</p>${e.grammar.length ? `\n<p><b>Грамматика:</b> ${esc(P.dot(e.grammar.join(", ")))}</p>` : ""}
<h3>${similar(e).length ? "Похожие задания" : "Ещё для урока"}</h3>
<ul>${similar(e).map(x => `<li><a href="${x.url.slice(5)}">${esc(x.title)}</a> — ${esc(x.topics[0].toLowerCase())}${x.grammar[0] ? ", " + esc(x.grammar[0]) : ""}</li>`).join("")}${hubs.map(g => `<li><a href="../${HUB[g]}">Все задания к Spotlight ${g} по модулям</a></li>`).join("")}<li><a href="../${CATP}">Каталог интерактивных заданий</a></li><li><a href="../konstruktor-urokov.html">Составить план урока в конструкторе</a></li></ul>
</div></aside><!--/TINFO-->
`;
  const data = `<!--TLD--><link rel="stylesheet" href="info.css?v=1">\n${ld({ "@context": "https://schema.org", "@graph": [{ "@type": "LearningResource", name: e.title, description: desc, url: U + e.url, image: U + im.src.split("?")[0], inLanguage: ["en", "ru"], learningResourceType: "Interactive exercise", ...(e.grades.length ? { educationalLevel: cls(e) } : {}), teaches: [...e.topics, ...e.grammar], timeRequired: "PT" + e.durationMinutes[1] + "M", isAccessibleForFree: isFree(e), ...(isFree(e) ? {} : { hasPart: { "@type": "WebPageElement", isAccessibleForFree: false, cssSelector: ".app" } }), author: { "@type": "Person", name: "Мария Кушкай" } }, crumbs([["Главная", ""], ["Интерактивные задания", CATP], [e.title]])] })}<!--/TLD-->\n${isFree(e) ? "" : GATE}`;
  const i = s.indexOf("</main>") + 7; if (i < 7) throw e.url; s = s.slice(0, i) + "\n" + block + s.slice(i).replace(/^\n/, "");
  const h = s.indexOf("</head>"); s = s.slice(0, h) + data + s.slice(h); write(e.url, s);
}

/* ---------- страницы по модулям ---------- */
const shell = read("konstruktor-urokov.html"), header = shell.match(/<header class="top">[\s\S]*?<\/header>/)[0].replace(' aria-current="page"', ""), footer = shell.match(/<footer>[\s\S]*?<\/footer>/)[0], ver = shell.match(/styles\.css\?v=\d+/)[0];
const MOD = {
  2: [["Вводный модуль: My Family", ["g2-family"]], ["Модуль 1: My Home", ["g2-home"]], ["Модуль 2: My Birthday", ["g2-food"]], ["Модуль 3: My Animals", ["g2-animals"]], ["Модуль 4: My Toys", ["g2-toys"]], ["Модуль 5: My Holidays", ["g2-holidays"]], ["К Новому году и Рождеству", ["g2-christmas"]]],
  3: [["Модуль 1: School days", ["g3-subjects"]], ["Модуль 3: All the things I like", ["g3-food"]], ["Модуль 4: Come in and play", ["g3-toys"]], ["Модуль 5: Furry friends", ["g3-animals"]], ["Модуль 6: Home, sweet home", ["g3-home"]], ["Модуль 7: A day off", ["g3-dayoff"]], ["Модуль 8: Day by day", ["g3-day"]], ["К Новому году и Рождеству", ["g3-christmas"]]]
};
/* Модуль 2 Spotlight 3 — семья; в демо-программе темы нет, слова проверены по учебнику */
const EXTRA = { id: null, grade: 3, title: "Family moments — семья", vocabulary: ["sister", "brother", "grandma", "grandpa"], grammar: ["to be"], notes: "" }; MOD[3].splice(1, 0, ["Модуль 2: Family moments", [EXTRA]]);
/* 4 класс: модули, слова и грамматика берутся из банка заданий */
MOD[4] = BANK[4].mods.map((m, i) => [(i ? "Модуль " + i : "Вводный модуль") + ": " + m.en.replace(/[!?.]$/, "") + " — " + m.ru.toLowerCase(), [{ id: null, grade: 4, bank: true, words: m.subs.map(s => s.w).join("; "), gram: m.subs.map(s => s.g).join("; ") }]]);
const PIC = { frostholm: ["img/og-frostholm.jpg", "Снеговик Флурри в снежном королевстве"], monster: ["img/og-monster.jpg", "Монстрик Мило собирается в школу"], "save-grandmas-birthday": ["img/og-grandma.jpg", "Семья Алекса готовит праздник"], "christmas-mission": ["img/og-christmas.jpg", "Новогодняя командная игра для печати"] };
for (const g of [2, 3, 4]) {
  const all = new Map(), other = [2, 3, 4].filter(x => x !== g);
  const secs = MOD[g].map(([name, ids], n) => {
    const t = typeof ids[0] === "string" ? KU_TOPICS.find(x => x.id === ids[0]) : ids[0], no = /Вводный/.test(name) ? 0 : +(name.match(/Модуль (\d)/) || [0, -1])[1], own = no < 0 ? [] : bankGames(BANK[g].mods[no]).map(ex => ({ ex, words: ex.vocabulary, grammar: [] })), fitted = t.bank ? [] : fit(t), key = m => m.ex.id, list = [...own.filter(m => m.ex.grades.length === 1 && m.ex.grades[0] === g), ...fitted, ...own].filter((m, i, a) => a.findIndex(x => key(x) === key(m)) === i).slice(0, 8); list.forEach(m => all.set(m.ex.id, m.ex));
    const card = m => { const e = m.ex, p = PIC[e.id] || (e.url.startsWith("igry/") ? Object.values(img(e)) : null); return `    <a href="${e.url}">${p ? `<img src="${p[0]}" alt="${esc(p[1])}" width="1000" height="750" loading="${n ? "lazy" : "eager"}">` : ""}<b lang="en">${esc(e.title)}</b><span>${e.type === "game" ? "Сюжетная игра" : e.type === "worksheet" ? "Для печати" : "Интерактивное задание"}${e.durationMinutes ? " · " + mins(e) : ""}${P.paid(e) ? " · платно" : e.url.startsWith("igry/") && !isFree(e) ? " · 🔒" : ""}</span><span>${esc(m.grammar.length ? m.grammar.join(", ") : "слова: " + m.words.slice(0, 4).join(", "))}</span></a>`; };
    return `<section class="spMod" id="m${n + 1}"><h2>${esc(name)}</h2>
  ${t.bank ? `<p><b>Слова темы:</b> ${esc(P.dot(t.words))}</p>
  <p><b>Грамматика:</b> ${esc(P.dot(t.gram))}</p>` : `<p><b>Слова темы:</b> <span lang="en">${esc(t.vocabulary.join(", "))}</span>.${t.grammar.length ? ` <b>Грамматика:</b> ${esc(P.dot(t.grammar.join(", ")))}` : ""}</p>`}
${list.length ? `  <div class="plGrid">\n${list.map(card).join("\n")}\n  </div>` : `  <p class="spNone">Для этой темы в каталоге пока нет подходящего задания. Попробуйте <a href="igry-na-uroke-anglijskogo-nachalnaya-shkola.html">игры без подготовки</a>: в них можно подставить любые слова.</p>`}
${t.id ? `  <p><a class="spPlan" href="konstruktor-urokov.html?klass=${g}&amp;tema=${t.id}" rel="nofollow">Составить план урока по этой теме →</a></p>` : ""}</section>`;
  });
  const T = `Spotlight ${g}: интерактивные задания для ${g} класса по модулям`, D = g === 4 ? "Интерактивные задания и игры к учебнику Spotlight 4 по модулям: город и профессии, еда, зоопарк, was / were, Past Simple, планы на каникулы. Онлайн." : g === 2 ? "Интерактивные задания и игры к учебнику Spotlight 2 по модулям: знакомство, числа, семья, дом, еда, животные, игрушки, одежда и погода. Открываются в браузере." : "Интерактивные задания и игры к учебнику Spotlight 3 по модулям: школа, еда, игрушки, животные, дом, Present Continuous, распорядок дня. Онлайн.";
  write(HUB[g], `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${T}</title>
<meta name="description" content="${D}">
<link rel="canonical" href="${U}${HUB[g]}">
<link rel="icon" href="favicon.ico" sizes="48x48"><link rel="icon" type="image/png" sizes="96x96" href="favicon-96.png"><link rel="icon" type="image/png" sizes="192x192" href="favicon-192.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta property="og:locale" content="ru_RU">
<meta property="og:site_name" content="Maria Games">
<meta property="og:type" content="website">
<meta property="og:title" content="${T}">
<meta property="og:description" content="${D}">
<meta property="og:url" content="${U}${HUB[g]}">
<meta property="og:image" content="${U}img/og-home.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="author" content="Кушкай Мария Андреевна">
${ld({ "@context": "https://schema.org", "@graph": [{ "@type": "CollectionPage", name: T, description: D, url: U + HUB[g], inLanguage: "ru", mainEntity: { "@type": "ItemList", itemListElement: [...all.values()].map((e, i) => ({ "@type": "ListItem", position: i + 1, name: e.title, url: U + e.url })) } }, crumbs([["Главная", ""], ["Интерактивные задания", CATP], ["Spotlight " + g]])] })}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Caveat:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${ver}">
</head>
<body>
${header}
<div class="wrap crumbs"><a href="index.html">Главная</a> → <a href="${CATP}">Интерактивные задания</a> → Spotlight ${g}</div>
<main class="sp"><div class="wrap">
  <h1>Интерактивные задания к Spotlight&nbsp;${g} по модулям</h1>
  <p class="lead">Задания и игры для ${g} класса, подобранные по словам и грамматике каждой темы. Задания открываются в браузере.</p>
  <nav class="spNav" aria-label="Модули">${MOD[g].map((m, i) => `<a href="#m${i + 1}">${esc(m[0])}</a>`).join("")}</nav>
${secs.join("\n")}
  <section class="spMod"><h2>Как использовать на уроке</h2>
  <p>Для новых слов начните с карточек или анаграмм, для грамматики возьмите одно задание на основную практику, а в конце повторите тему коротким заданием. Собрать всё в план поможет <a href="konstruktor-urokov.html">конструктор уроков</a>.</p>
  <p>Упражнения с автоматической проверкой к каждой теме — в <a href="bank-zadanij.html#${g}">банке заданий</a>. Другой класс: ${other.map(x => `<a href="${HUB[x]}">задания к Spotlight ${x}</a>`).join(", ")}. Учителю пригодятся <a href="igry-na-uroke-anglijskogo-nachalnaya-shkola.html">15 игр без подготовки</a> и <a href="test-na-uroven-anglijskogo-dlya-detej.html">тест на уровень английского</a>.</p>
  <p class="fine">Сайт не связан с авторами и издательством учебника Spotlight. Указана часть слов каждой темы; сверяйте задания со своей программой.</p></section>
</div></main>
${footer}
<script src="script.js?v=977"></script>
</body>
</html>
`);
}

/* ---------- каталог ---------- */
let c = cat.replace(/<!--TLD-->[\s\S]*?<!--\/TLD-->\n?/g, ""); const CT = "Интерактивные задания по английскому для 2–4 класса", CD = "Интерактивные игры-задания по английскому для 2–4 класса: слова, чтение, to be, can, have got, Present Simple, Past Simple. Онлайн, на уроке и дома.";
c = c.replace(/<title>.*?<\/title>/, `<title>${CT} — онлайн</title>`).replace(/(name="description" content=")[^"]*/, "$1" + CD).replace(/(og:title" content=")[^"]*/, "$1" + CT).replace(/(og:description" content=")[^"]*/, "$1" + CD).replace(/<h1>.*?<\/h1>/, `<h1>${CT}</h1>`).replace(/<h2 class="sub">.*?<\/h2>(\n  <p class="spLinks">.*?<\/p>)?/, `<h2 class="sub">Все задания</h2>\n  <p class="spLinks">По учебнику: <a href="${HUB[2]}">Spotlight 2</a> <a href="${HUB[3]}">Spotlight 3</a> <a href="${HUB[4]}">Spotlight 4</a></p>`);
c = c.replace("</head>", `<!--TLD-->${ld({ "@context": "https://schema.org", "@graph": [{ "@type": "CollectionPage", name: CT, description: CD, url: U + CATP, inLanguage: "ru", mainEntity: { "@type": "ItemList", itemListElement: games.map((e, i) => ({ "@type": "ListItem", position: i + 1, name: e.title, url: U + e.url })) } }, crumbs([["Главная", ""], ["Интерактивные задания"]])] })}<!--/TLD-->\n</head>`);
/* замки и пометки на карточках, строка о подписке под заголовком */
for (const e of games) c = c.replace(new RegExp(`(<a class="card" href="${e.url}">[\\s\\S]*?<div class="meta">)(?:<span class="chip (?:lock|freeC)">[^<]*</span>)?`), isFree(e) ? "$1" : `$1<span class="chip lock" title="По подписке" aria-label="По подписке">🔒</span>`);
c = c.replace(/<!--SUBNOTE-->[\s\S]*?<!--\/SUBNOTE-->\n?/g, "").replace(/(<h1>.*?<\/h1>\n)/, "$1");
write(CATP, c);
/* картинки заданий для карточек конструктора */
write("konstruktor/pics.js", "/* создаётся igry/gen/seo.js: картинка карточки для каждого задания каталога */\nwindow.KU_PICS = " + JSON.stringify(Object.fromEntries(KU_CATALOG.map(e => [e.id, PIC[e.id] ? PIC[e.id][0] : e.url.startsWith("igry/") ? img(e).src : ""]).filter(x => x[1]))) + ";\nwindow.KU_FREE = " + JSON.stringify([...FREE].map(u => u.slice(5, -5))) + ";\n");
/* ---------- карта сайта: дата меняется только у изменённых страниц ---------- */
const changed = new Set(execSync("git -c core.quotepath=off status --porcelain", { cwd: R }).toString().split("\n").map(l => l.slice(3).replace(/"/g, ""))), today = new Date().toLocaleDateString("sv");
const files = [...fs.readdirSync(R), ...fs.readdirSync(R + "igry").map(f => "igry/" + f)].filter(f => f.endsWith(".html") && !/^(404|yandex_)/.test(f)).filter(f => { const h = read(f); return !/noindex|http-equiv="refresh"/.test(h); });
const date = f => changed.has(f) ? today : execSync(`git log -1 --format=%cs -- "${f}"`, { cwd: R }).toString().trim() || today;
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${files.sort((a, b) => (b === "index.html") - (a === "index.html") || a.localeCompare(b)).map(f => `  <url><loc>${U}${f === "index.html" ? "" : f}</loc><lastmod>${date(f)}</lastmod></url>`).join("\n")}\n</urlset>\n`);
console.log("готово:", games.length, "заданий");
