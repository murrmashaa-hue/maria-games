module.exports = G => {
const R = String.raw;
/* ---------- 2 класс ---------- */
G["hello-friends"] = { h: "Hello, Friends!", pic: "hello", aria: "Дети знакомятся", title: "Hello, Friends! — игра «Знакомство» по английскому, 2 класс", desc: "Бесплатная игра по английскому для 2 класса: знакомимся и здороваемся. Hello, Goodbye, What’s your name?, How are you? — ответы на вопросы и фразы по словам.",
css: R`
.scene{background:url(img/rooms/party.webp) 50% 30%/cover}
.talk{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;align-items:end;padding:0 4cqw 4cqh;gap:4cqw}.kid{display:grid;justify-items:center;gap:3.4cqh;min-width:0}.kid .say{max-width:100%;text-align:center}.kid .say.wait{color:#9aa0ad;letter-spacing:.15em}
.face{position:relative;height:56cqh;aspect-ratio:1;max-width:100%;border-radius:4cqh;overflow:hidden;border:1cqh solid #fff;box-shadow:0 1.4cqh 3cqh #2d314233}.face img{width:100%;height:100%;object-fit:cover;display:block}.face span{position:absolute;left:50%;bottom:1.6cqh;translate:-50% 0;background:var(--honey);color:#3b2a06;font-weight:800;border-radius:99px;padding:.1em .9em;font-size:clamp(14px,3.2cqw,26px)}
`, js: R`
const N = ["ann", "ben", "bill", "jill", "kate", "max", "pam", "sam", "sue", "tim", "tom"]; preload(N.map(n => "who/" + n));
const face = n => '<div class="face">' + img("who/" + n) + "<span>" + cap(n) + "</span></div>";
/* двое разговаривают: a спрашивает, b отвечает */
const draw = (a, b, q, w = "· · ·") => { scene.innerHTML = '<div class="talk" lang="en"><div class="kid"><div class="say">' + q + "</div>" + face(a) + '</div><div class="kid"><div class="say wait"' + (w ? "" : ' style="visibility:hidden"') + ">" + w + "</div>" + face(b) + "</div></div>"; };
const talk = (a, b, q, opts, hint) => choose("Что ответить? Имя написано на карточке.", "“" + q + "”", opts, () => draw(a, b, q), { hint, done() { const s = $(".wait", scene); s.textContent = opts[0]; s.classList.remove("wait"); } });
const say = (a, b, s, hint) => build("Поставь слова по порядку.", s, () => draw(a, b, "· · ·", ""), { hint, done() { $(".say", scene).textContent = s; } });
const who = l => tap("Кто это говорит? Нажми на карточку с этим именем.", "“" + pick(["Hello! I’m ", "My name is "]) + cap(l[0]) + ".”", l.map((n, i) => ({ p: "who/" + n, cap: cap(n), ok: !i, sq: 1 })), { hint: "Найди имя на карточке.", back: () => { scene.innerHTML = ""; } });
new Quiz({
  words: ["Hello!", "Goodbye!", "What’s your name?", "My name is Ann.", "How are you?", "Fine, thank you."], pic: () => '<div class="zoo">' + some(N, 3).map(n => img("who/" + n, "sq")).join("") + "</div>",
  make() {
    let s = []; const two = () => { if (s.length < 2) s = shuffle(N); return [s.pop(), s.pop()]; };
    const hello = () => { const [a, b] = two(), A = cap(a); return talk(a, b, "Hello! I’m " + A + ".", ["Hello, " + A + "!", "Goodbye, " + A + "!", "Fine, thanks."], "Hello — привет. Ответь на приветствие."); };
    const name = () => { const [a, b] = two(), B = cap(b); return talk(a, b, "What’s your name?", [pick(["My name is ", "I’m "]) + B + ".", "Fine, thank you.", "Goodbye!"], "Здесь спрашивают имя."); };
    const how = () => { const [a, b] = two(); return talk(a, b, "How are you?", [pick(["Fine, thank you.", "I’m fine, thanks."]), "My name is " + cap(b) + ".", "Goodbye!"], "Здесь спрашивают, как дела."); };
    const bye = () => { const [a, b] = two(), B = cap(b); return talk(a, b, "Goodbye, " + B + "!", ["Goodbye, " + cap(a) + "!", "Hello, " + cap(a) + "!", "I’m " + B + "."], "Goodbye — пока. Попрощайся тоже."); };
    const order = (f, hint) => { const [a, b] = two(); return say(a, b, f(cap(a)), hint); };
    return [who(some(N, 3)), hello(), who(some(N, 4)), name(), how(), order(A => "My name is " + A + ".", "Сначала My name."), bye(), name(), order(() => "What’s your name?", "Вопрос начинается с What’s."), how(), who(some(N, 4)), order(() => "How are you?", "Вопрос начинается с How."), hello(), order(() => "I’m fine, thank you.", "Сначала I’m fine."), bye()];
  }
});` };

G["birthday-candles"] = { h: "Birthday Candles", pic: "candles", aria: "Торт со свечами", title: "Birthday Candles — игра «Числа и возраст» по английскому, 2 класс", desc: "Бесплатная игра по английскому для 2 класса: поставь на торт столько свечей, сколько лет ребёнку. Числа 1–10, How old are you? — I’m seven.",
css: R`
.scene{background:url(img/rooms/party.webp) 50% 100%/cover}
.cake{position:absolute;left:50%;bottom:5cqh;width:64cqw;max-width:98cqh;translate:-50% 0;padding:0;display:block;cursor:default}.cake>img{width:100%;display:block;filter:drop-shadow(0 1cqh 1.6cqh #5b3a1a44)}button.cake{cursor:pointer}
.cn{position:absolute;width:3.2%;height:24%;translate:-50% -100%;border-radius:99px;background:repeating-linear-gradient(160deg,#ffffffcc 0 12%,transparent 12% 26%),var(--c);box-shadow:inset -2px 0 3px #0002;animation:drop .3s;z-index:2}.cn::before{content:"";position:absolute;left:50%;bottom:102%;width:88%;height:40%;translate:-50% 0;border-radius:50% 50% 50% 50%/70% 70% 34% 34%;background:radial-gradient(circle at 50% 72%,#fff6c9 0 22%,#FFC531 48%,#F58A1F);box-shadow:0 0 14px #ffce5c;animation:fl 1s ease-in-out infinite alternate}
@keyframes drop{from{transform:translateY(-60%);opacity:0}}@keyframes fl{to{transform:scale(.9,1.1) rotate(3deg)}}
.kid{position:absolute;left:3cqw;top:3cqh;display:flex;align-items:center;gap:3cqw;z-index:4}.kid>img{height:25cqh;aspect-ratio:1;object-fit:cover;border-radius:50%;border:.9cqh solid #fff;box-shadow:0 1cqh 2.4cqh #2d314233}.kid .say::after{left:-1.4cqh;top:50%;translate:-50% -50%;border:1.8cqh solid transparent;border-right-color:#fff;border-left:0}.wait{color:#9aa0ad}
.pm{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}.pm button{min-height:60px;border-radius:18px;background:var(--sky2);border:2px solid #C9DDEA;font-weight:800;font-size:30px;line-height:1}.go{width:100%}
`, js: R`
const NUM = " one two three four five six seven eight nine ten".split(" "), N = ["ann", "ben", "bill", "jill", "kate", "max", "pam", "sam", "sue", "tim", "tom"], COL = ["#E0574C", "#3C8FC9", "#E8B04A", "#5BA658", "#C46AAB"]; preload(N.map(n => "who/" + n));
/* места свечей: сначала передний ряд, потом задний */
const POS = [[50, 27], [35, 25.5], [65, 25.5], [21, 22], [79, 22], [43, 15], [57, 15], [29, 14], [71, 14], [50, 8]].map(p => [p[0], p[1]]);
const draw = (n, text, kid, btn) => { scene.innerHTML = '<div class="kid">' + img("who/" + kid) + '<div class="say' + (text.startsWith("·") ? " wait" : "") + '" lang="en">' + text + "</div></div><" + (btn ? 'button type="button" aria-label="Поставить свечу"' : "div") + ' class="cake">' + img("food/bday") + "</" + (btn ? "button" : "div") + ">"; light(n); };
const light = n => { const c = $(".cake", scene); while (c.querySelectorAll(".cn").length > n) c.querySelector(".cn:last-of-type").remove(); for (let i = c.querySelectorAll(".cn").length; i < n; i++) { const s = el("i", "cn"); s.style.cssText = "left:" + POS[i][0] + "%;top:" + POS[i][1] + "%;--c:" + COL[i % 5] + ";z-index:" + Math.round(POS[i][1]); c.append(s); } };
const put = (n, kid) => ({ how: "Сколько лет? Поставь столько свечей на торт и нажми «Готово».", q: "“" + pick(["I’m " + NUM[n] + " today!", "I’m " + NUM[n] + "!"]) + "”", full: "I’m " + NUM[n] + ".", hint: "Посчитай свечи ещё раз.", sol: n,
  show() { draw(0, this.q.slice(1, -1), kid, true); },
  custom(quiz) { let k = 0; const set = d => { if (quiz.over) return; k = Math.max(0, Math.min(10, k + d)); Sound.play("tap"); light(k); $("#fb").innerHTML = ""; }, pm = el("div", "pm", '<button type="button" id="minus" aria-label="Убрать свечу">−</button><button type="button" id="plus" aria-label="Добавить свечу">+</button>'), go = el("button", "btn go", "Готово"); go.type = "button"; go.id = "go"; go.lang = "ru"; $("#answers").append(pm, go);
    $("#plus").onclick = $(".cake", scene).onclick = () => set(1); $("#minus").onclick = () => set(-1); go.onclick = () => { if (quiz.over) return; if (k === n) { pm.remove(); go.remove(); quiz.right(); } else quiz.wrong(); }; } });
const count = (n, kid) => { const o = shuffle([n - 2, n - 1, n + 1, n + 2].filter(x => x > 0 && x < 11)).slice(0, 2); return choose("Посчитай свечи и ответь за ребёнка.", "“How old are you?”", [n, ...o].map(x => "I’m " + NUM[x] + "."), () => draw(n, "· · ·", kid), { hint: "Посчитай свечи на торте.", done() { const s = $(".say", scene); s.textContent = "I’m " + NUM[n] + "."; s.classList.remove("wait"); } }); };
const find = n => { const o = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(x => x !== n)).slice(0, 5); return tap("Прочитай слово и нажми на это число.", NUM[n], [n, ...o].map((x, i) => ({ t: x, ok: !i })), { full: n + " — " + NUM[n], hint: "Прочитай слово ещё раз." }); };
const order = (s, n, kid, hint) => build("Поставь слова по порядку.", s, () => draw(n, "· · ·", kid), { hint, done() { const x = $(".say", scene); x.textContent = s; x.classList.remove("wait"); } });
new Quiz({
  words: ["one, two, three", "four, five, six", "seven, eight", "nine, ten", "How old are you?", "I’m seven."], pic: img("food/bday"),
  make() { const s = shuffle([2, 3, 4, 5]), b = shuffle([6, 7, 8, 9, 10]), c = shuffle([3, 4, 5, 6]), d = shuffle([7, 8, 9, 10]), f = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]), k = shuffle([...N, ...N]), K = () => k.pop();
    return [find(f[0]), put(s[0], K()), count(c[0], K()), put(s[1], K()), find(f[1]), count(c[1], K()), put(b[0], K()), order("How old are you?", 5, K(), "Вопрос начинается с How old."), count(d[0], K()), put(b[1], K()), find(f[2]), count(d[1], K()), order("Happy birthday to you!", 7, K(), "Сначала Happy birthday."), put(b[2], K()), count(d[2], K()), put(b[3], K())]; }
});` };

/* ---------- 3 класс ---------- */
G["pack-your-school-bag"] = { h: "Pack Your School Bag", pic: "bag", aria: "Школьный рюкзак на парте", title: "Pack Your School Bag — игра «Школьные вещи» по английскому, 3 класс", desc: "Бесплатная игра по английскому для 3 класса: собери рюкзак. Pen, pencil, rubber, ruler, book, pencil case и команды: Open your book! Don’t be late!",
css: R`
.scene{background:url(img/school/class.webp) 50% 100%/cover}
.bagx{position:absolute;left:50%;bottom:7cqh;height:66cqh;translate:-50% 0;background:none;border-radius:4cqh;display:block}.bagx>img{height:100%;display:block;filter:drop-shadow(0 1.4cqh 1.6cqh #3b2a1666)}.bagx .in{position:absolute;bottom:38cqh;left:50%;height:27cqh;translate:calc(-50% + var(--x,0px)) 0;animation:into .5s;z-index:-1}.bagx{isolation:isolate}.bagx .in img{height:100%;display:block;filter:drop-shadow(0 .6cqh .8cqh #0004)}.bagx .in:nth-of-type(1){--x:-11cqh;rotate:-8deg}.bagx .in:nth-of-type(2){--x:10cqh;rotate:7deg}.bagx .in:nth-of-type(3){--x:0px;bottom:44cqh}.bagx .front{position:absolute;inset:0;clip-path:inset(47% 0 0 0);height:100%}
@keyframes into{from{transform:translateY(-30cqh);opacity:0}}
.teach{position:absolute;left:50%;bottom:4cqh;height:56cqh;translate:-50% 0;filter:drop-shadow(0 1.2cqh 1.4cqh #2d314244)}.say.up{position:absolute;left:50%;top:21cqh;translate:-50% 0;white-space:nowrap}
`, js: R`
const IT = ["pen", "pencil", "rubber", "ruler", "book", "case"], WORD = { case: "pencil case" }; preload([...IT.map(x => "school/" + x), "school/openbag", "ask/d_point"]);
const BAG = '<button type="button" class="bagx" data-slot="bag" data-multi aria-label="Рюкзак">' + img("school/openbag") + img("school/openbag", "front") + "</button>";
const pack = (q, need, hint = "Прочитай ещё раз: какие вещи нужны?") => place("Положи в рюкзак то, что просят: нажимай или перетаскивай.", q, BAG, IT.map(p => ({ p: "school/" + p, to: need.includes(p) ? "bag" : "", alt: "Предмет" })), { tray: "six", hint, full: need.map(x => "a " + (WORD[x] || x)).join(", ") });
const teacher = t => () => { scene.innerHTML = '<div class="say up" lang="en">' + t + "</div>" + img("ask/d_point", "teach"); };
const cmd = (q, opts, hint) => choose("Что говорит дракончик-учитель? Выбери слово.", q, opts, teacher("· · ·"), { hint, done() { $(".say", scene).textContent = q.replace("___", opts[0]); } });
const ord = (s, hint) => build("Собери команду.", s, teacher("· · ·"), { q: "Make a sentence.", hint, done() { $(".say", scene).textContent = s; } });
new Quiz({
  words: ["pen", "pencil", "rubber", "ruler", "book", "pencil case", "Open your book!", "Don’t be late!"], pic: img("school/bag"),
  make() { const a = shuffle(["pen", "rubber", "ruler", "book"]), w = x => WORD[x] || x, b = some(IT, 2), c = some(IT.filter(x => !b.includes(x)), 2), d = some(IT, 2), e = some(IT, 3), clue = shuffle([["It’s for my pens and pencils.", ["case"]], ["It’s long. It isn’t a pen or a pencil.", ["ruler"]], ["Open it and read!", ["book"]], ["Write with it! It isn’t a pencil.", ["pen"]]]), H = "Догадайся, о какой вещи говорят.";
    return [pack("Take the " + a[0] + "!", [a[0]]), pack("Take the " + b.map(w).join(" and the ") + "!", b), cmd("___ your book, please!", ["Open", "Stand", "Sit"], "Open — открой."), pack(...clue[0], H), pack("Take the " + c.map(w).join(" and the ") + "!", c), cmd("___ be late!", ["Don’t", "Isn’t", "Not"], "Запрет начинается с Don’t."), pack(...clue[1], H),
      pack("Don’t take the " + w(d[0]) + ". Take the " + w(d[1]) + ".", [d[1]], "Don’t take — не бери."), ord("Don’t sit on the desk!", "Запрет начинается с Don’t."), pack("Take the " + w(e[0]) + ", the " + w(e[1]) + " and the " + w(e[2]) + "!", e), cmd("Sit ___, please!", ["down", "late", "open"], "Sit down — садись."), pack(...clue[2], H), ord("Close your books, please.", "Команда начинается с действия."),
      pack(...clue[3], H), cmd("Stand ___, please!", ["up", "late", "open"], "Stand up — встань."), ord("Take your school bag!", "Команда начинается с действия.")]; }
});` };

G["my-school-day"] = { h: "My School Day", pic: "schoolday", aria: "Доска с расписанием", title: "My School Day — игра «Школьные предметы» по английскому, 3 класс", desc: "Бесплатная игра по английскому для 3 класса: заполни расписание на доске. Maths, Art, PE, Music, Science, числа 11–20, We have / don’t have.",
css: R`
.scene{background:none}.cls{position:absolute;left:50%;top:0;height:100%;aspect-ratio:3/2;translate:-50% 0;background:url(img/school/class.webp) 0 0/100% 100%}
.brd{position:absolute;left:14%;top:14%;width:64%;height:55%;display:grid;gap:2%;padding:1.4%;color:#fff;align-content:center}
.les{position:relative;display:grid;justify-items:center;align-content:start;gap:6%;border:.5cqh dashed #ffffff88;border-radius:2.6cqh;color:#fff;font-weight:800;font-size:clamp(16px,6cqh,40px);height:44cqh;padding:1.4cqh 0}.les.full,.les.fix{border-style:solid;border-color:#ffffff55;background:#ffffff1c}.les .in{display:grid;justify-items:center;gap:1cqh}.les img{height:20cqh;max-width:92%;object-fit:contain;display:block}.les span{font-size:clamp(12px,4.2cqh,27px)}.les.over{outline-color:#E8B04A}
.chalk{display:grid;place-items:center;text-align:center;font-weight:800;font-size:clamp(46px,25cqh,160px);height:100%;text-shadow:0 0 6px #ffffff55}.dr{position:absolute;left:50%;bottom:2cqh;height:50cqh;translate:-50% 0;filter:drop-shadow(0 1cqh 1.2cqh #0003)}.it{position:absolute;left:50%;bottom:8cqh;height:52cqh;max-width:60cqw;object-fit:contain;translate:-50% 0;filter:drop-shadow(0 1cqh 1.2cqh #0004)}
`, js: R`
const SB = { english: "English", maths: "Maths", geography: "Geography", pe: "PE", history: "History", science: "Science", art: "Art", music: "Music" }, K = Object.keys(SB), N = ["", "one", "two", "three", "four"]; preload(K.map(k => "subj/" + k));
const board = h => '<div class="cls"><div class="brd">' + h + "</div></div>", grid = (n, h) => board('<div style="display:grid;gap:2.4%;grid-template-columns:repeat(' + n + ',1fr)">' + h + "</div>");
const fill = (n, more) => { const l = some(K, n), rest = some(K.filter(k => !l.includes(k)), more); return place("Поставь уроки в расписание: нажми на предмет, потом на место. Можно перетаскивать.", l.map((k, i) => "Lesson " + N[i + 1] + " is " + SB[k] + ".").join(" "), grid(n, l.map((k, i) => '<button type="button" class="les" data-slot="' + k + '" aria-label="Урок ' + (i + 1) + '">' + (i + 1) + "</button>").join("")), [...l, ...rest].map(k => ({ p: "subj/" + k, to: l.includes(k) ? k : "", alt: "Школьный предмет" })), { tray: n + more > 4 ? "" : "four", hint: "Найди номер урока и прочитай предмет." }); };
const today = yes => { const l = some(K, 4), k = yes ? pick(l) : pick(K.filter(x => !l.includes(x))); return choose("Посмотри на доску: есть ли сегодня этот урок?", "We ___ " + SB[k] + " today.", yes ? ["have", "don’t have"] : ["don’t have", "have"], () => { scene.innerHTML = grid(4, l.map((x, i) => '<div class="les fix">' + (i + 1) + '<div class="in">' + img("subj/" + x) + "</div></div>").join("")); }, { keep: true, opts: ["have", "don’t have"], hint: "Есть урок — have, нет урока — don’t have." }); };
const CLUE = { maths: "2 + 10 = 12", pe: "Run, jump and play football!", art: "Red, blue, green and yellow!", music: "Sing and dance!", english: "A, B, C! Hello!" };
const what = k => { const o = some(K.filter(x => x !== k && !(k === "english" && x === "geography")), 3); return tap("Какой это урок? Нажми на картинку.", CLUE[k], [k, ...o].map((x, i) => ({ p: "subj/" + x, ok: !i })), { full: "It’s " + SB[k] + ".", hint: "Подумай, на каком уроке это делают." }); };
const num = (t, opts) => choose("Прочитай число на доске и выбери слово.", "What number is it?", opts, () => { scene.innerHTML = board('<div class="chalk">' + t + "</div>"); }, { hint: "Числа от 13 до 19 заканчиваются на -teen." });
const life = (q, opts, p, hint) => choose("Выбери слово.", q, opts, () => { scene.innerHTML = '<div class="cls"></div>' + img(p, "it"); }, { hint });
const ord = (s, hint, k) => build("Поставь слова по порядку.", s, () => { scene.innerHTML = '<div class="cls"></div>' + img(k, "it"); }, { hint });
new Quiz({
  words: [...Object.values(SB), "We have Maths.", "We don’t have Art.", "library", "break", "uniform"], pic: () => '<div class="zoo">' + ["art", "geography", "music"].map(k => img("subj/" + k)).join("") + "</div>",
  make() { const w = some(Object.keys(CLUE), 3), y = shuffle([true, false, true]), n = shuffle([["13", ["thirteen", "three", "twelve"]], ["15", ["fifteen", "five", "fourteen"]], ["12", ["twelve", "two", "twenty"]], ["20", ["twenty", "twelve", "two"]], ["18", ["eighteen", "eight", "nineteen"]], ["11", ["eleven", "twelve", "one"]]]), s = shuffle([["10 + 4", ["fourteen", "four", "fifteen"]], ["9 + 8", ["seventeen", "seven", "eighteen"]], ["10 + 6", ["sixteen", "six", "seventeen"]]]);
    return [fill(2, 2), what(w[0]), today(y[0]), num(...n[0]), fill(3, 2), life("The books are in the ___.", ["library", "break", "uniform"], "school/book", "Library — комната с книгами."), what(w[1]), today(y[1]), ord("What’s your favourite subject?", "Вопрос начинается с What’s.", "ask/d_think"), num(...n[1]), fill(3, 3), life("It’s ___ time! We can play!", ["break", "lesson", "uniform"], "toys/ball", "Break — перемена."), today(y[2]), what(w[2]), num(...s[0]), ord("We have four lessons today.", "Сначала We have.", "school/bag"), fill(4, 2)]; }
});` };
};
