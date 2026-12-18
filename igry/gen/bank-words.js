/* Словарь картинок для автоподстановки в банке заданий: английское слово → готовая картинка сайта.
   Пишет bank/words.js. Запуск: node igry/gen/bank-words.js */
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process"), R = path.join(__dirname, "../../"), IMG = R + "igry/img/";
const DIRS = ["animals", "zoo", "family", "food", "clothes", "toys", "school", "subj", "town", "jobs", "weather", "feel", "trip", "rooms", "3d", "doing", "who"];
/* имена файлов, которые не являются словом урока или слишком многозначны */
const SKIP = new Set(["sunny", "windy", "raining", "park", "party", "post", "fly", "run", "swim", "dance", "jump", "sing", "hot", "cold", "bush", "meadow", "plank", "living", "bday", "basket-front", "openbag", "case", "class", "room", "box", "office", "english", "orange", "painting2", "reading_b", "reading_g", "sandcastle", "dancing", "eating", "swimming", "sleeping", "painting", "mic", "bowl", "cloud", "flag", "school"]);
const ALIAS = { mum: "family/mummy", mother: "family/mummy", dad: "family/daddy", father: "family/daddy", granny: "family/grandma", gran: "family/grandma", grandad: "family/grandpa", grandfather: "family/grandpa", grandmother: "family/grandma",
  teddy: "toys/teddy", read: "doing/reading_g", reading: "doing/reading_g", paint: "doing/painting", school: "town/school", schoolbag: "school/bag", tortoise: "zoo/tortoise", music: "subj/music", pe: "subj/pe" };
const map = {};
for (const d of DIRS) for (const f of fs.readdirSync(IMG + d)) { const n = f.replace(/\.webp$/, ""); if (!f.endsWith(".webp") || /[-_\d]/.test(n) || SKIP.has(n) || map[n]) continue; map[n] = d + "/" + n; }
Object.assign(map, ALIAS);
const files = [...new Set(Object.values(map))];
const sz = JSON.parse(execFileSync("python3", ["-c", "import sys,json;from PIL import Image;print(json.dumps({f:Image.open(sys.argv[1]+f+'.webp').size for f in sys.argv[2:]}))", IMG, ...files]));
fs.writeFileSync(R + "bank/words.js", "/* создаётся igry/gen/bank-words.js */\nvar BANK_WORDS=" + JSON.stringify(Object.fromEntries(Object.entries(map).sort().map(([w, f]) => [w, [f, ...sz[f]]]))) + ";\n");
console.log("слов с картинками:", Object.keys(map).length);
