/* Готовые уроки: 5 класс (Spotlight 5) и новые карточки теории для него.
   Формат тот же, что в urok/data.js и urok/grammar.js. Проверка: node igry/gen/urok-check.js */
Object.assign(UROK_GRAM, {
  spell: { t: "How do you spell it?", why: "Когда просишь назвать слово или имя по буквам.",
    rule: ["How do you spell it? — «Как это пишется?»", "В ответ назови буквы по порядку: M-A-X.", "Знакомясь, скажи: Nice to meet you! Ответ: Nice to meet you, too!"],
    form: ["{How do you spell} [it]?", "{Where} [are you] {from}?", "[I’m] {from} Russia."], ask: { q: "Как попросить назвать имя по буквам?", o: ["How do you spell it?", "How are you?", "Where are you from?"] }, tip: ["I from Russia.", "I’m from Russia."], hl: "\\b(How do you spell it|Where are you from|I’m from|Nice to meet you)\\b" },
  colour: { t: "What colour is it?", why: "Когда спрашиваешь о цвете.",
    rule: ["Один предмет — is: What colour is the sun?", "Много предметов — are: What colour are the flowers?", "Отвечаем так же: It’s yellow. They’re pink."],
    form: ["{What colour} {is} [the sky]?", "{What colour} {are} [the trees]?"], ask: { q: "Ты спрашиваешь о цветах (их много). Что выберешь?", o: ["are", "is"] }, tip: ["What colour is the trees?", "What colour are the trees?"], hl: "\\b(What colour|is|are|It’s|They’re)\\b" },
  an: { t: "a или an?", why: "Когда называешь один предмет.",
    rule: ["a — перед согласным звуком: a textbook.", "an — перед гласным звуком: an atlas, an eraser.", "Смотрим на первый звук следующего слова: a book, an English book."],
    form: ["{a} [notepad]", "{an} [atlas]", "{an} [English] book"], ask: { q: "Что поставить перед atlas?", o: ["an", "a"] }, tip: ["a atlas", "an atlas"], hl: "\\b(an|a)\\b" },
  caps: { t: "Когда пишем с большой буквы", why: "В английском большая буква нужна чаще, чем в русском.",
    rule: ["I (я) — всегда с большой.", "Имена и страны: Kevin, Russia.", "Дни недели, месяцы и языки: Monday, May, English. По-русски мы пишем их с маленькой."],
    form: ["{M}onday, {T}uesday", "{E}nglish, {S}panish", "Tom and {I}"], ask: { q: "Как написать «во вторник»?", o: ["on Tuesday", "on tuesday"] }, tip: ["i like english.", "I like English."], hl: "\\b(I|Monday|Tuesday|Wednesday|Thursday|Friday|English|Spanish|Russia)\\b" },
  nation: { t: "Россия — русский: -ish, -ian, -ese", why: "Когда говоришь, кто человек по национальности.",
    rule: ["-ish: Britain — British, Spain — Spanish.", "-ian: Russia — Russian, Italy — Italian.", "-ese: Japan — Japanese, China — Chinese.", "Особые слова: France — French. Пишем всегда с большой буквы."],
    form: ["Brit{ish}, Span{ish}", "Russ{ian}, Ital{ian}", "Japan{ese}, Chin{ese}"], ask: { q: "Как сказать «японец, японский»?", o: ["Japanese", "Japanian", "Japanish"] }, tip: ["He’s Russia.", "He’s Russian."], hl: "\\b(\\w+ish|\\w+ian|\\w+ese|French|has got|have got)\\b" },
  farnear: { t: "this, these, that, those", why: "Когда показываешь на вещи рядом или далеко.",
    rule: ["Близко: this — один, these — много.", "Далеко: that — один, those — много.", "С this и that — is, с these и those — are."],
    form: ["{This} [is] my scarf.", "{These} [are] my gloves.", "{That} [is] your watch.", "{Those} [are] your trainers."], ask: { q: "Кроссовки далеко, и их две. Что скажешь?", o: ["Those are my trainers.", "This is my trainers.", "That are my trainers."] }, tip: ["This are my gloves.", "These are my gloves."], hl: "\\b(This|These|That|Those|this|these|that|those)\\b" },
  buy: { t: "В магазине: How much is it?", why: "Когда выбираешь и покупаешь подарок.",
    rule: ["I want to buy… — «Я хочу купить…»", "How about…? — «Как насчёт…?»", "How much is it? — «Сколько это стоит?» Отдаёшь деньги — Here you are."],
    form: ["[I] {want to buy} a souvenir.", "{How about} [this mug]?", "{How much} [is it]?"], ask: { q: "Как спросить цену?", o: ["How much is it?", "How many is it?", "What is it?"] }, tip: ["I want buy a mug.", "I want to buy a mug."], hl: "\\b(want to buy|How about|How much is it|Here you are)\\b" },
  ordinal: { t: "Первый, второй, третий…", why: "Когда называешь этаж или дату.",
    rule: ["Запомни три слова: first (1st), second (2nd), third (3rd).", "Остальные — с -th: fourth, sixth, tenth.", "Меняют буквы: five — fifth, nine — ninth, twelve — twelfth, twenty — twentieth.", "«На этаже» — on: on the third floor."],
    form: ["six → six{th}", "twenty → twent{ieth}", "{on the} [second] {floor}"], ask: { q: "Как сказать «на пятом этаже»?", o: ["on the fifth floor", "in the five floor", "on the five floor"] }, tip: ["on the three floor", "on the third floor"], hl: "\\b(first|second|third|\\w+th|on the \\w+ floor)\\b" },
  place5: { t: "Где стоит? Предлоги места", why: "Когда описываешь комнату.",
    rule: ["in — в, on — на, under — под", "next to — рядом с, behind — за", "in front of — перед"],
    form: ["[The lamp] is {next to} the bed.", "[The dog] is {in front of} the fireplace.", "[The map] is {behind} the door."], ask: { q: "Собака лежит перед камином. Что скажешь?", o: ["in front of", "behind", "under"] }, tip: ["next of the bed", "next to the bed"], hl: "\\b(in front of|next to|behind|under|on|in)\\b" },
  obj: { t: "me, him, her, us, them", why: "Когда не хочешь повторять имя: «я люблю её», «посмотри на них».",
    rule: ["После действия берём особые слова:", "I — me, he — him, she — her, it — it", "we — us, they — them, you — you"],
    form: ["[he] → Look at {him}!", "[she] → I love {her}.", "[they] → Listen to {them}!"], ask: { q: "Look at Tom! Как сказать без имени?", o: ["Look at him!", "Look at he!", "Look at his!"] }, tip: ["I love she.", "I love her."], hl: "\\b(me|him|her|us|them)\\b" },
  owner: { t: "Чей? ’s и s’", why: "Когда говоришь, кому что принадлежит.",
    rule: ["Один хозяин — ’s: Bill’s sister, my dad’s car.", "Много хозяев (слово уже на -s) — только ’: the boys’ ball.", "Особое множественное — снова ’s: the children’s toys.", "Whose…? — «Чей?»"],
    form: ["[Bill]{’s} sister", "[the boys]{’} ball", "{Whose} [book] is this?"], ask: { q: "Это мяч мальчиков, их много. Как написать?", o: ["the boys’ ball", "the boy’s ball", "the boys ball"] }, tip: ["the sister of Bill", "Bill’s sister"], hl: "(\\w+’s|\\w+s’|Whose)" },
  profile: { t: "Рассказ о человеке", why: "Когда рассказываешь о любимом герое или певце.",
    rule: ["Имя и страна — is: Her name is… She is from…", "Внешность и голос — has got: She has got a great voice.", "Умения — can: She can sing."],
    form: ["[She] {is from} Canada.", "[She] {has got} a lovely voice.", "[She] {can} dance."], ask: { q: "Как сказать «У неё красивый голос»?", o: ["She has got a lovely voice.", "She is a lovely voice.", "She can a lovely voice."] }, tip: ["She can sings.", "She can sing."], hl: "\\b(is from|is|has got|can|hobbies are)\\b" },
  pquest: { t: "don’t, doesn’t, Do…? Does…?", why: "Когда спрашиваешь о привычках животных и людей или говоришь «нет».",
    rule: ["I, you, we, they — do / don’t: Monkeys don’t eat meat.", "He, she, it — does / doesn’t: The lion doesn’t eat fruit.", "После does и doesn’t окончание -s уходит: Does it eat fish?"],
    form: ["{Do} [penguins] fly?", "{Does} [the bear] sleep in winter?", "[It] {doesn’t} eat meat."], ask: { q: "Как спросить про жирафа?", o: ["Does it eat leaves?", "Do it eat leaves?", "Does it eats leaves?"] }, tip: ["It doesn’t eats meat.", "It doesn’t eat meat."], hl: "\\b(Do|Does|don’t|doesn’t|does|do)\\b" },
  vet: { t: "What’s the matter?", why: "Когда кому-то плохо и ты хочешь помочь.",
    rule: ["What’s the matter? / What’s wrong with him? — «Что случилось?»", "Ответ — с has got: He’s got toothache. It’s got a broken wing.", "О своём питомце рассказываем с -s: She sleeps a lot."],
    form: ["{What’s the matter}?", "{What’s wrong with} [him]?", "[He]{’s got} toothache."], ask: { q: "Как спросить «Что с ним случилось?»", o: ["What’s wrong with him?", "What’s he like?", "Who is he?"] }, tip: ["He has toothache got.", "He has got toothache."], hl: "\\b(What’s the matter|What’s wrong with \\w+|’s got|has got|\\w+s)\\b" },
  suggest: { t: "Приглашаем: Let’s…, How about…?", why: "Когда предлагаешь что-то сделать вместе.",
    rule: ["Let’s + действие: Let’s go to the park!", "Why don’t we + действие: Why don’t we play tennis?", "How about + действие с -ing: How about going to the cinema?", "Ответ: Sure, that’s a good idea. / Sorry, I’m busy."],
    form: ["{Let’s} [go] to the park!", "{Why don’t we} [play] tennis?", "{How about} [going] to the cinema?"], ask: { q: "Что идёт после How about?", o: ["going", "go", "to go"] }, tip: ["How about go to the park?", "How about going to the park?"], hl: "\\b(Let’s|Why don’t we|How about|Sure|Sorry|\\w+ing)\\b" },
  weather5: { t: "It’s raining. It rains.", why: "Когда говоришь о погоде сейчас и о погоде вообще.",
    rule: ["Сейчас — с -ing: It’s raining. The sun is shining.", "Обычно — без -ing: It often snows in January.", "Какая погода? — It’s + слово: It’s warm. It’s freezing."],
    form: ["[now]: It{’s} snow{ing}.", "[usually]: It snow{s} in winter."], ask: { q: "Посмотри в окно: идёт дождь. Что скажешь?", o: ["It’s raining.", "It rains.", "It’s rain."] }, tip: ["It’s snows now.", "It’s snowing now."], hl: "\\b(It’s \\w+|is shining|snows|rains|isn’t raining)\\b" },
  postcard: { t: "Пишем открытку", why: "Когда рассказываешь другу, где ты и что все делают.",
    rule: ["Начало: Dear Grandma! Конец: See you soon! Love, Nick.", "Что делаем сейчас — с -ing: We’re having a great time.", "В магазине одежды: I’m looking for a jumper. What size are you?"],
    form: ["[We]{’re having} a great time.", "[Dad] {is playing} golf.", "[I]{’m looking for} a jumper."], ask: { q: "Как написать «Мама плавает» (сейчас)?", o: ["Mum is swimming.", "Mum swims.", "Mum swimming."] }, tip: ["We having a great time.", "We’re having a great time."], hl: "\\b(\\w+ing|is|are|’re|’m|looking for|See you soon)\\b" },
  count5: { t: "a, an или some?", why: "Когда называешь продукты: одни считаем, другие нет.",
    rule: ["Один предмет — a или an: a biscuit, an apple.", "Много предметов — some: some potatoes.", "Нельзя посчитать — тоже some: some rice, some milk."],
    form: ["{a} [biscuit]", "{an} [apple]", "{some} [potatoes]", "{some} [rice]"], ask: { q: "Что поставить перед rice?", o: ["some", "a", "an"] }, tip: ["a milk", "some milk"], hl: "\\b(a|an|some)\\b" },
  shop5: { t: "some / any, much / many", why: "Когда проверяешь, что есть на кухне.",
    rule: ["some — есть немного: There are some grapes.", "any — в вопросе и с not: Is there any pasta? There isn’t any garlic.", "How many — можно посчитать: How many eggs?", "How much — нельзя посчитать: How much sugar?"],
    form: ["There are {some} [grapes].", "Is there {any} [pasta]?", "{How many} [eggs]?", "{How much} [sugar]?"], ask: { q: "Сколько яиц нам нужно? Что спросишь?", o: ["How many eggs?", "How much eggs?"] }, tip: ["There isn’t some milk.", "There isn’t any milk."], hl: "\\b(some|any|How much|How many)\\b" },
  polite: { t: "Would you like…? Shall we…?", why: "Когда вежливо предлагаешь и заказываешь.",
    rule: ["Would you like…? — «Хочешь…? Не желаете ли…?»", "Shall we…? — «Давай…?»", "I’d like… — «Я бы хотел…»: так заказывают в кафе."],
    form: ["{Would you like} [some noodles]?", "{Shall we} [buy balloons]?", "[I]{’d like} a pizza, please."], ask: { q: "Как вежливо заказать пиццу?", o: ["I’d like a pizza, please.", "I like a pizza.", "Give a pizza!"] }, tip: ["Do you would like tea?", "Would you like tea?"], hl: "(Would you like|Shall we|I’d like|I’d love to)" },
  the: { t: "a / an или the?", why: "Когда говоришь о вещи первый раз и когда уже понятно, о какой.",
    rule: ["Первый раз — a / an: I’ve got a new bag.", "Уже знаем, о чём речь, — the: The bag is blue.", "Такое в мире одно — the: the sun, the moon."],
    form: ["I’ve got {a} [bag].", "{The} [bag] is blue.", "{the} [sun]"], ask: { q: "There’s a café here. ___ café is nice.", o: ["The", "A", "An"] }, tip: ["Look at a sun!", "Look at the sun!"], hl: "\\b(a|an|the|The)\\b" },
  past5: { t: "Прошлое: -ed и did", why: "Когда рассказываешь, что делал вчера.",
    rule: ["Сделал — добавь -ed: visit — visited, dance — danced.", "study — studied, stop — stopped.", "Вопрос — Did: Did you like the play?", "Не сделал — didn’t. После did и didn’t окончания -ed нет."],
    form: ["[We] visit{ed} the gallery.", "{Did} [you] like it?", "[He] {didn’t} stay at home."], ask: { q: "Как правильно?", o: ["Did you visit the zoo?", "Did you visited the zoo?", "Do you visited the zoo?"] }, tip: ["I didn’t liked it.", "I didn’t like it."], hl: "\\b(\\w+ed|Did|didn’t)\\b" },
  film5: { t: "Неправильные глаголы", why: "Некоторые глаголы в прошлом меняются целиком.",
    rule: ["go — went, see — saw, eat — ate", "leave — left, meet — met, buy — bought", "После did и didn’t берём обычную форму: Did you see it? I didn’t go."],
    form: ["go → {went}", "leave → {left}", "meet → {met}"], ask: { q: "Как сказать «Мы посмотрели комедию»?", o: ["We saw a comedy.", "We seed a comedy.", "We see a comedy yesterday."] }, tip: ["We didn’t went.", "We didn’t go."], hl: "\\b(went|saw|ate|left|met|bought|found|Did|didn’t)\\b" },
  allow: { t: "can / can’t: можно и нельзя", why: "Когда спрашиваешь разрешения и читаешь правила.",
    rule: ["Can I…? — «Можно мне…?» Ответ: Yes, you can. / No, you can’t.", "You can’t… — «Здесь нельзя…»", "Едем — by: by coach, by ship. Но пешком — on foot."],
    form: ["{Can} [I] take photographs here?", "[You] {can’t} park here.", "{by} [coach], {on} [foot]"], ask: { q: "Как спросить «Можно здесь сфотографировать?»", o: ["Can I take photographs here?", "I can take photographs here?", "Do I can take photographs here?"] }, tip: ["You can’t to park here.", "You can’t park here."], hl: "\\b(Can|can’t|can|by \\w+|on foot)\\b" },
  eding: { t: "bored или boring?", why: "Когда говоришь о чувствах и о том, что их вызывает.",
    rule: ["-ed — что чувствует человек: I’m bored.", "-ing — какая сама вещь или занятие: The film is boring.", "excited — exciting, tired — tiring, relaxed — relaxing."],
    form: ["[I’m] bor{ed}.", "[The film] is bor{ing}.", "[Sailing] is excit{ing}."], ask: { q: "Тебе скучно. Что скажешь?", o: ["I’m bored.", "I’m boring."] }, tip: ["I’m boring. — «Я скучный человек»", "I’m bored."], hl: "\\b(bored|boring|excited|exciting|tired|tiring|relaxed|relaxing)\\b" },
  will5: { t: "I’ll help you! will / won’t", why: "Когда решил прямо сейчас, просишь или говоришь, что будет.",
    rule: ["Решил сейчас: I’ll help you.", "Просьба: Will you help me, please?", "Что будет: It will be sunny. Не будет — won’t: It won’t rain."],
    form: ["[I]{’ll} help you.", "{Will} [you] help me?", "[It] {won’t} rain."], ask: { q: "Друг несёт тяжёлую коробку. Что скажешь?", o: ["I’ll help you.", "I help you yesterday.", "I’m help you."] }, tip: ["It wills rain.", "It will rain."], hl: "(I’ll|\\bWill\\b|\\bwill\\b|won’t)" },
  health: { t: "What’s wrong? Советы больному", why: "Когда кто-то плохо себя чувствует.",
    rule: ["Что болит — have got / has got: I’ve got a headache.", "Совет — просто действие: See a dentist. Take an aspirin.", "Чего не делать — Don’t: Don’t eat so much ice cream!"],
    form: ["[She]{’s got} a temperature.", "{Stay} [in bed]!", "{Don’t} [go] to school today."], ask: { q: "У друга болит зуб. Что посоветуешь?", o: ["See a dentist.", "Eat ice cream.", "Go to the beach."] }, tip: ["I have headache.", "I’ve got a headache."], hl: "(What’s wrong|’s got|’ve got|\\bStay\\b|\\bTake\\b|\\bSee\\b|Don’t)" }
});
(function () { const U = (id, o) => { UROK[id] = o; };
/* ---------- Вводный модуль ---------- */
U("5-0-1", { can: ["называть буквы английского алфавита", "знакомиться и спрашивать, откуда человек", "называть имя по буквам"],
  words: "melon=дыня, garlic=чеснок, ink=чернила, nest=гнездо, yacht=яхта, spell=называть по буквам", gram: ["spell"],
  ex: ["Where are you from? — I’m from Russia.", "How do you spell it? — M-A-X.@who/max", "Nice to meet you! — Nice to meet you, too!"],
  talk: ["Познакомься с соседом так, как будто видишь его впервые.", "Hi! What’s your name?", "I’m Olga. O-L-G-A.", "Where are you from?", "I’m from Russia. Nice to meet you!"], v: "12" });
U("5-0-2", { can: ["считать и решать примеры по-английски", "спрашивать о цвете и отвечать"],
  words: "plus=плюс, minus=минус, equals=равно, purple@{#7E57C2}=фиолетовый, grey@{#9E9E9E}=серый, orange@{#F2912B}=оранжевый", gram: ["colour"],
  ex: ["What colour is the sky? — It’s blue.", "What colour are the trees? — They’re green.@doing/tree", "What colour is your bag? — It’s blue.@school/bag"],
  talk: ["Загадай предмет в классе. Друг угадывает его по цвету.", "What colour is it?", "It’s grey.", "Is it a bag?", "Yes, it is!"], v: "123" });
U("5-0-3", { can: ["называть школьные вещи", "понимать команды учителя", "спрашивать, как сказать по-английски"],
  words: "eraser@school/rubber=резинка, sharpener=точилка, glue=клей, crayon=цветной мелок, notebook@teen/t_notebook=тетрадь, blackboard=классная доска, draw=рисовать, count=считать, climb=лазать", gram: ["imper"],
  over: { imper: { rule: ["Команда начинается с действия: Open your notebook!", "Чтобы запретить, добавь Don’t: Don’t run!", "Вежливо — добавь please."], form: ["{Open} [your notebook], please.", "{Don’t} [run]!"], hl: "\\b(Open|Draw|Count|Write|Don’t|please)\\b" } },
  ex: ["Open your notebook, please.@teen/t_notebook", "Draw a picture, please.@teen/t_paints", "Don’t run in the classroom!"],
  talk: ["Один — учитель, другой — ученик. Дай три команды, потом поменяйтесь.", "Open your notebook, please.", "What’s this in English?", "It’s a sharpener. Write the word, please."], v: "134" });
/* ---------- Модуль 1 ---------- */
U("5-1-1", { can: ["называть школьные предметы", "рассказывать о своём расписании", "выбирать a или an"],
  words: "Science@subj/science, Geography@subj/geography, History@subj/history, atlas@teen/t_atlas, dictionary=словарь, textbook=учебник, timetable=расписание уроков, notepad=блокнот", gram: ["an"],
  ex: ["It’s an atlas.@teen/t_atlas", "I’ve got a new textbook.", "It’s an English book.@school/book"],
  talk: ["Спроси друга о расписании и любимом предмете.", "What subjects have you got on Monday?", "I’ve got Maths and English.", "What’s your favourite subject?", "It’s Science."], v: "23" });
U("5-1-2", { can: ["считать от 11 до 20", "говорить о себе и других: am, is, are", "спрашивать новенького"],
  words: "eleven=11, twelve=12, thirteen=13, fifteen=15, twenty=20, strange=странный, same=одинаковый, тот же, together=вместе", gram: ["be"],
  over: { be: { form: ["[I] {am} eleven.", "[He / She / It] {is} new.", "[We / You / They] {are} in the same class.", "{Are} [you] new here?"], tip: ["She new here.", "She is new here."], ask: { q: "Какое слово ставим после they?", o: ["are", "is", "am"] } } },
  ex: ["I am twelve years old.", "Are you new here? — Yes, I am.@teen/leo_wave", "They aren’t in the same class."],
  talk: ["Один из вас новенький. Познакомьтесь и пойдите на урок вместе.", "Are you new here?", "Yes, I am. Where is the English lesson?", "It’s in Room 12. Let’s go together!"], v: "" });
U("5-1-3", { can: ["здороваться и прощаться в разное время дня", "писать слова с большой буквы", "рассказывать, в какой ты школе и в каком классе"],
  words: "good morning=доброе утро, good afternoon=добрый день, good evening=добрый вечер, good night=спокойной ночи, secondary school=средняя школа, language=язык, choose=выбирать", gram: ["caps"],
  ex: ["The Art class is on Tuesday.@subj/art", "My friend is from Russia.", "Tom and I like English.@who/tom"],
  talk: ["Поздоровайся и узнай, в каком классе учится друг.", "Good morning! How are you?", "I’m fine, thanks. And you?", "I’m OK. What class are you in?", "I’m in Class 5A."], v: "13" });
/* ---------- Модуль 2 ---------- */
U("5-2-1", { can: ["называть страны и национальности", "рассказывать, что у кого есть: have got"],
  words: "British=британский, британец, Russian=русский, Italian=итальянский, итальянец, French=французский, француз, Japanese=японский, японец, American=американский, американец, Canadian=канадский, канадец", gram: ["nation", "havegot"],
  over: { havegot: { form: ["[I] {have got} an American friend.", "[He] {has got} special powers.", "[She] {hasn’t got} a pet."], ask: { q: "Какое слово после he?", o: ["has got", "have got", "is got"] }, tip: ["He have got a pet.", "He has got a pet."] } },
  ex: ["She’s Japanese.@teen/p_yoko", "My friend is British.", "He has got special powers.", "Have you got a pet?"],
  talk: ["Придумай супергероя и расскажи о нём другу.", "What nationality is your hero?", "She’s Italian.", "Has she got special powers?", "Yes, she has. She can fly!"], v: "12" });
U("5-2-2", { can: ["называть личные вещи", "говорить о нескольких предметах: scarves, watches, teeth", "показывать на вещи: this, these, that, those"],
  words: "helmet=шлем, skateboard=скейтборд, scarf=шарф, gloves@teen/t_wgloves=перчатки, handbag=дамская сумка, trainers=кроссовки, bicycle@teen/t_bikes=велосипед, digital camera@trip/camera=цифровой фотоаппарат", gram: ["farnear", "irrplural"],
  over: { irrplural: { t: "Особое множественное число", rule: ["Обычно + s: helmets. После s, x, sh, ch — es: watches, boxes.", "Согласная + y → ies: a lady — ladies. f → ves: a scarf — scarves.", "Запомни: man — men, woman — women, child — children, tooth — teeth, foot — feet, mouse — mice."], form: ["a watch → watch{es}", "a scarf → scar{ves}", "a child → {children}"], ask: { q: "Как сказать «два шарфа»?", o: ["two scarves", "two scarfs", "two scarf"] }, tip: ["two childs", "two children"], hl: "\\b(watches|scarves|children|teeth|feet|women|men)\\b" } },
  ex: ["These are my gloves.@teen/t_wgloves", "That is his bicycle.@teen/t_bikes", "I’ve got two watches and three scarves.", "The children have got new helmets."],
  talk: ["Покажи на вещи рядом и далеко. Друг отвечает, чьи они.", "Is this your bag?", "Yes, it is.", "Are those your trainers?", "No, they aren’t."], v: "" });
U("5-2-3", { can: ["считать до ста", "рассказывать о коллекции", "покупать сувенир"],
  words: "sixty=60, seventy=70, eighty=80, ninety=90, a hundred=100, stamp=марка, coin=монета, souvenir=сувенир, mug=кружка, key ring=брелок, umbrella@teen/t_umbrella=зонт", gram: ["buy"],
  ex: ["I want to buy a souvenir.", "How about this umbrella? — That’s a good idea.@teen/t_umbrella", "How much is it? — It’s nine pounds."],
  talk: ["Разыграйте разговор в магазине сувениров.", "How can I help you?", "I want to buy a mug. How much is it?", "It’s six pounds.", "Here you are. Thank you!"], v: "12" });
/* ---------- Модуль 3 ---------- */
U("5-3-1", { can: ["называть комнаты и этажи", "считать по порядку: first, second, third…"],
  words: "kitchen@rooms/kitchen, bathroom@rooms/bathroom, hall=прихожая, dining room=столовая, garage@teen/b_garage=гараж, lift=лифт, ground floor=первый этаж (в Британии), block of flats=многоквартирный дом, roof=крыша", gram: ["ordinal"],
  ex: ["The kitchen is on the first floor.@rooms/kitchen", "Lucy lives on the third floor.", "My flat is on the tenth floor."],
  talk: ["Спроси друга, где он живёт.", "Do you live in a house or in a flat?", "I live in a flat. It’s on the fifth floor.", "How many rooms are there?", "There are three."], v: "123" });
U("5-3-2", { can: ["называть мебель и технику", "рассказывать, что есть в комнате: There is / There are", "говорить, чьё это: our, their, his, her"],
  words: "wardrobe=шкаф для одежды, armchair=кресло, bookcase=книжный шкаф, carpet=ковёр, cooker@teen/t_cooker=плита, fridge@teen/t_fridge=холодильник, sink=раковина на кухне, washbasin=раковина в ванной, mirror=зеркало, painting@teen/t_painting=картина", gram: ["thereis", "poss"],
  over: { thereis: { form: ["{There is} [a mirror] in the hall.", "{There are} [two armchairs].", "{Is there} [a carpet]?", "{There aren’t} [any paintings]."], ask: { q: "В комнате два кресла. Что скажешь?", o: ["There are", "There is"] }, tip: ["There is two chairs.", "There are two chairs."] } },
  ex: ["There is a fridge in the kitchen.@teen/t_fridge", "There are two armchairs in our living room.", "Is there a painting on the wall?@teen/t_painting", "This is their flat."],
  talk: ["Расспроси друга о его комнате.", "What’s your room like?", "It’s small. There is a bed and a wardrobe.", "Are there any paintings?", "No, there aren’t."], v: "1" });
U("5-3-3", { can: ["говорить, где стоит вещь", "описывать свою комнату", "рассказывать, что наверху, внизу и снаружи"],
  words: "poster=плакат, wall=стена, upstairs=наверху, на верхнем этаже, downstairs=внизу, на нижнем этаже, inside=внутри, outside=снаружи, fireplace=камин", gram: ["place5"],
  ex: ["The ball is under the bed.@{ball@under@bed}", "The doll is next to the sofa.@{doll@next@sofa}", "The box is behind the table.@{box@behind@table}", "The dog is in front of the fireplace."],
  talk: ["Опиши свою комнату. Друг рисует её план.", "My desk is under the window.", "Where’s your bed?", "It’s next to the wardrobe. There’s a poster on the wall."], v: "2" });
/* ---------- Модуль 4 ---------- */
U("5-4-1", { can: ["рассказывать о семье и характере", "говорить, что кто умеет", "заменять имена: him, her, them"],
  words: "parents=родители, grandparents=бабушка и дедушка, caring=заботливый, naughty=непослушный, noisy=шумный, sweet=милый, pilot@teen/p_jack=лётчик, cookies=печенье", gram: ["can", "obj"],
  over: { can: { form: ["[He] {can} fly a plane.", "[He] {can’t} cook.", "{Can} [your sister] play the guitar?"], ask: { q: "Как спросить «Твоя сестра умеет танцевать?»", o: ["Can your sister dance?", "Your sister can dance?", "Does your sister can dance?"] }, tip: ["She cans dance.", "She can dance."] } },
  ex: ["My dad is a pilot. He can fly a plane.@teen/p_jack", "Can your sister play the guitar?", "I love my grandparents. I visit them every weekend.", "This is my brother. Look at him!"],
  talk: ["Расскажи другу о членах своей семьи.", "What’s your brother like?", "He’s sweet, but very noisy.", "Can he read?", "No, he can’t. He’s four."], v: "1" });
U("5-4-2", { can: ["описывать внешность", "говорить, чьё это: Bill’s, the boys’", "давать советы и команды гостям"],
  words: "tall=высокий, short=невысокий, plump=полный, thin=худой, moustache=усы, fair hair=светлые волосы, dark hair=тёмные волосы, pretty=хорошенькая", gram: ["looks", "owner"],
  over: { looks: { hl: "\\b(look like|tall|short|thin|plump|’s got|has got)\\b" } },
  ex: ["What does he look like? — He’s tall with dark hair.@teen/p_dark", "The baker has got a moustache.@teen/p_baker", "Whose dog is this? — It’s Max’s dog.@teen/dog_happy", "The boys’ ball is in the garden."],
  talk: ["Опиши одноклассника на воображаемой вечеринке. Друг угадывает.", "Who’s that girl?", "Which one?", "The tall one with the long fair hair.", "That’s Anna. She’s Tom’s sister."], v: "1" });
U("5-4-3", { can: ["рассказывать о любимом артисте или герое", "заполнять анкету", "задавать вопросы о человеке"],
  words: "singer=певец, певица, voice=голос, full name=полное имя, famous=знаменитый, comic book=комикс, hobby=хобби, saxophone=саксофон", gram: ["profile"],
  ex: ["Her full name is Mia Rose.", "She is from Canada.", "She has got a great voice.", "She can sing and dance."],
  talk: ["Загадай знаменитого человека. Друг задаёт вопросы.", "Is she a singer?", "Yes, she is.", "Where is she from?", "She’s from the USA. She has got a great voice."], v: "" });
/* ---------- Модуль 5 ---------- */
U("5-5-1", { can: ["называть диких животных", "рассказывать, как они живут: lives, eats, carries"],
  words: "tiger@teen/a_tiger=тигр, elephant@teen/a_elephant=слон, camel=верблюд, cobra=кобра, rhino=носорог, leopard=леопард, deer=олень, dangerous=опасный, hunt=охотиться, hide=прятаться, carry=носить, перевозить", gram: ["ps3"],
  over: { ps3: { rule: ["С he, she, it к действию добавляем -s: it lives, it eats.", "После s, sh, ch, o — -es: it washes, it goes.", "Согласная + y → -ies: carry — carries."], form: ["[The tiger] hunt{s} at night.", "[It] wash{es} in the river.", "[A camel] carr{ies} bags.", "[Tigers] {hunt} at night."], ask: { q: "Как правильно?", o: ["The tiger hunts at night.", "The tiger hunt at night.", "Tigers hunts at night."] }, tip: ["A camel carry bags.", "A camel carries bags."], hl: "\\b(lives|eats|hunts|carries|hides|washes|eat|live)\\b" } },
  ex: ["The tiger hunts at night.@teen/a_tiger", "A camel carries heavy bags.", "Elephants eat grass and fruit.@teen/a_elephantfood"],
  talk: ["Загадай животное и опиши его. Друг угадывает.", "It lives in India. It hunts at night. It has got stripes.", "Is it a tiger?", "Yes, it is!"], v: "1" });
U("5-5-2", { can: ["описывать животных: хобот, крылья, лапы", "спрашивать и говорить «нет»: Does it…? It doesn’t…"],
  words: "trunk=хобот, wings=крылья, beak=клюв, feathers=перья, mane=грива, paws=лапы, fur=шерсть, мех, peacock@teen/a_peacock=павлин, parrot@teen/a_parrot=попугай, thick=толстый, густой", gram: ["pquest"],
  ex: ["Does the peacock fly? — Yes, it does.@teen/a_peacock", "Do monkeys live in the sea? — No, they don’t.@teen/z_monkeys", "The giraffe doesn’t eat meat.@teen/z_giraffe"],
  talk: ["Загадай животное. Друг задаёт пять вопросов.", "Does it live in Africa?", "Yes, it does.", "Has it got a trunk?", "Yes, it has!"], v: "1" });
U("5-5-3", { can: ["рассказывать о питомце", "говорить с ветеринаром: What’s the matter?"],
  words: "budgie=волнистый попугайчик, goldfish=золотая рыбка, guinea pig=морская свинка, goat=коза, hen=курица, goose=гусь, sheep=овца, broken=сломанный, toothache=зубная боль, earache=боль в ухе", gram: ["vet"],
  ex: ["What’s the matter? — My dog is ill.@teen/team_dog", "What’s wrong with him? — He’s got toothache.", "My parrot has got a broken wing.@teen/a_parrot"],
  talk: ["Один — ветеринар, другой пришёл с питомцем.", "Good morning. What’s the matter?", "It’s my cat. She’s got an earache.", "How old is she?", "She’s two years old."], v: "12" });
/* ---------- Модуль 6 ---------- */
U("5-6-1", { can: ["рассказывать о своём дне", "говорить время: half past, quarter", "говорить, как часто ты что-то делаешь"],
  words: "wake up=просыпаться, get dressed=одеваться, go jogging=бегать трусцой, do homework=делать уроки, half past@{clock:6:30}=половина, quarter past@{clock:9:15}=четверть после, quarter to@{clock:11:45}=без четверти", gram: ["freq", "time2"],
  over: { freq: { form: ["[I] {always} have breakfast.", "[She] {never} goes to bed late.", "[He] is {often} late."], rule: ["always — всегда, usually — обычно, often — часто, sometimes — иногда, never — никогда.", "Эти слова стоят перед действием: I always have breakfast.", "Но после is / are: He is often late."], tip: ["I go always to school.", "I always go to school."] } },
  ex: ["I always have breakfast at home.", "He is often late for school.", "It’s half past six.@{clock:6:30}", "It’s quarter to twelve.@{clock:11:45}"],
  talk: ["Расспроси друга о его дне.", "What time do you wake up?", "I usually wake up at half past seven.", "Do you go jogging?", "No, never!"], v: "1" });
U("5-6-2", { can: ["называть профессии", "рассказывать, что люди делают сейчас"],
  words: "mechanic@teen/p_mechanic, nurse@teen/p_nurse, postman@teen/p_postman, painter=маляр, художник, taxi driver=таксист, repair=чинить, deliver letters=разносить письма, serve=обслуживать, подавать", gram: ["pcont"],
  over: { pcont: { rule: ["am / is / are + действие с -ing.", "drive — driving (e уходит), swim — swimming (буква удваивается).", "Не делает: She isn’t working.", "Вопрос: What are you doing?"], form: ["[I] {am} wait{ing}.", "[He] {is} repair{ing} a car.", "{What are} [you] {doing}?"], ask: { q: "Чего не хватает? «He ___ driving a taxi.»", o: ["is", "are", "ничего"] }, tip: ["He driving a taxi.", "He is driving a taxi."], hl: "\\b(am|is|are|’m|’s|’re|isn’t|aren’t|repairing|delivering|doing|waiting)\\b" } },
  ex: ["The mechanic is repairing a car.@teen/p_mechanic", "The postman is delivering letters.@teen/p_postman", "What are you doing? — I’m waiting for my dad."],
  talk: ["Изобрази профессию. Друг угадывает.", "What am I doing?", "You’re driving a taxi! You’re a taxi driver!", "Yes, I am."], v: "1" });
U("5-6-3", { can: ["рассказывать, чем семья занята в выходной", "приглашать друга и отвечать на приглашение", "писать письмо другу"],
  words: "write an email=писать электронное письмо, make a phone call=звонить по телефону, plant flowers=сажать цветы, boring=скучный, hard work=тяжёлая работа, free=свободный, busy=занятый", gram: ["suggest"],
  ex: ["Let’s go to the park!@teen/b_park", "How about going to the café? — Sure!@teen/b_cafe", "Why don’t we play football? — Sorry, I’m busy."],
  talk: ["Договорись с другом о выходных.", "Are you free on Saturday?", "Yes, I am. Why?", "How about going to the zoo?", "That’s a good idea!"], v: "1" });
/* ---------- Модуль 7 ---------- */
U("5-7-1", { can: ["называть времена года и месяцы", "говорить о погоде сейчас и обычно"],
  words: "winter=зима, spring=весна, summer=лето, autumn=осень, warm=тёплый, freezing=очень холодно, морозно, snow=снег, pick flowers=собирать цветы, rake leaves=сгребать листья", gram: ["weather5"],
  ex: ["It’s raining at the moment.@weather/raining", "The sun is shining.@weather/sunny", "It often snows in January."],
  talk: ["Поговори с другом по телефону: вы в разных странах.", "What’s the weather like?", "It’s freezing and it’s snowing!", "You’re not lucky! It’s warm here."], v: "123" });
U("5-7-2", { can: ["называть одежду", "различать «обычно ношу» и «сейчас на мне»"],
  words: "jumper=свитер, raincoat=плащ, blouse=блузка, suit=костюм, trousers=брюки, boots@teen/t_wboots=сапоги, ботинки, high heels=туфли на каблуке, tight=узкий, тесный, loose=свободный, light=лёгкий", gram: ["simplecont"],
  over: { simplecont: { rule: ["Обычно, каждый день — I wear, she wears.", "Сейчас — I’m wearing, she’s wearing.", "Слова-подсказки: always, usually, every day — обычно; now, today, at the moment — сейчас."], form: ["[usually]: She {wears} jeans.", "[now]: She {is wearing} a dress."], ask: { q: "Есть слово now. Что выбираем?", o: ["is wearing", "wears"] }, tip: ["She wears a coat now.", "She is wearing a coat now."], hl: "\\b(usually|always|now|today|wears|wear|wearing|is|’m)\\b" } },
  ex: ["She usually wears jeans.@clothes/jeans", "She’s wearing a warm coat today.@teen/t_coat", "I always wear boots in winter.@teen/t_wboots"],
  talk: ["Спроси друга об одежде.", "What do you usually wear to school?", "I usually wear trousers and a jumper.", "What are you wearing now?", "I’m wearing jeans."], v: "12" });
U("5-7-3", { can: ["рассказывать об отдыхе", "писать открытку", "покупать одежду"],
  words: "go skiing=кататься на лыжах, go camping@teen/t_campfire=ходить в поход, have a picnic=устраивать пикник, make a snowman@teen/dog_snowman=лепить снеговика, sunbathe=загорать, play golf=играть в гольф, postcard=открытка, beach=пляж", gram: ["postcard"],
  ex: ["We’re having a great time.", "We’re making a snowman.@teen/dog_snowman", "I’m looking for a coat. — What size are you?@teen/t_coat"],
  talk: ["Разыграйте разговор в магазине одежды.", "How can I help you?", "I’m looking for a jumper.", "What size are you?", "I’m a size ten."], v: "12" });
/* ---------- Модуль 8 ---------- */
U("5-8-1", { can: ["рассказывать о праздниках", "выбирать a, an или some"],
  words: "festival=фестиваль, праздник, celebrate=праздновать, harvest=урожай, street parade=уличный парад, fireworks=салют, gift=подарок, exchange=обмениваться, decorate=украшать, dress up=наряжаться", gram: ["count5"],
  ex: ["Can I have an apple?@food/apple", "We need some tomatoes.@teen/t_tomatoes", "There is some milk in the fridge.@teen/t_milk", "I’d like a biscuit.@food/biscuit"],
  talk: ["Спроси друга о его любимом празднике.", "What’s your favourite festival?", "New Year! We decorate the house and exchange gifts.", "Do you watch fireworks?", "Yes, we do!"], v: "1" });
U("5-8-2", { can: ["называть продукты и упаковки", "спрашивать, сколько нужно: How much, How many", "составлять список покупок"],
  words: "cereal=хлопья, pasta=макароны, garlic=чеснок, cabbage=капуста, sausage=сосиска, strawberry=клубника, cherry=вишня, grapes=виноград, cupboard=кухонный шкаф", gram: ["shop5"],
  ex: ["There are some lemons in the box.@teen/t_lemons", "Is there any milk?@teen/t_milk", "How many tomatoes do we need?@teen/t_tomatoes", "How much olive oil is there?@teen/t_oil"],
  talk: ["Решите вместе, что готовить, и проверьте продукты.", "How about pizza for dinner?", "Sounds great! Is there any cheese?", "Yes, there is. How many tomatoes do we need?", "Four."], v: "1" });
U("5-8-3", { can: ["приглашать на день рождения", "заказывать еду в кафе", "вежливо предлагать: Would you like…?"],
  words: "balloon=воздушный шарик, crisps=чипсы, noodles=лапша, menu=меню, order=заказ, заказывать, takeaway=еда с собой, meal=еда, обед или ужин", gram: ["polite"],
  ex: ["Would you like some noodles? — Yes, please.", "Shall we buy some balloons? — That’s a great idea.", "I’d like a pizza, please.@teen/t_pizza"],
  talk: ["Один — кассир в кафе, другой — покупатель.", "Can I take your order?", "I’d like a pizza, please.", "Would you like anything to drink?", "An orange juice, please."], v: "4" });
/* ---------- Модуль 9 ---------- */
U("5-9-1", { can: ["называть магазины и покупки", "выбирать a / an или the", "рассказывать, где ты был: was, were"],
  words: "chemist’s=аптека, florist’s=цветочный магазин, newsagent’s=газетный киоск, jeweller’s=ювелирный магазин, bakery@teen/b_baker=пекарня, shopping centre=торговый центр, cheap=дешёвый, expensive=дорогой, sale=распродажа", gram: ["the", "was"],
  over: { was: { form: ["[I] {was} at the bakery.", "[They] {were} in the shoe shop.", "{Were} [the boots] expensive?"], ask: { q: "They ___ at the shopping centre yesterday.", o: ["were", "was"] } } },
  ex: ["There’s a bakery here. The bakery is new.@teen/b_baker", "I was at the shopping centre yesterday.", "Were the boots expensive? — No, they weren’t.@teen/t_boots"],
  talk: ["Узнай, где друг был вчера и что там было.", "Where were you yesterday?", "I was at the bookshop.", "Was there a sale?", "Yes, there was. The books were very cheap."], v: "1" });
U("5-9-2", { can: ["называть места, куда можно сходить", "рассказывать о прошлом: visited, stopped, studied", "спрашивать Did you…?"],
  words: "museum@teen/b_museum=музей, art gallery=картинная галерея, theatre=театр, concert hall=концертный зал, theme park=тематический парк, roller coaster=американские горки, exhibition=выставка, queue=очередь", gram: ["past5"],
  ex: ["We visited a museum last week.@teen/b_museum", "Did you like the exhibition? — Yes, I did.", "He didn’t stay at the hotel.@teen/b_hotel"],
  talk: ["Расспроси друга о его выходных.", "Did you visit the art gallery?", "No, I didn’t. I visited the theme park.", "Did you like it?", "Yes! The roller coaster was great!"], v: "1" });
U("5-9-3", { can: ["рассказывать о фильме", "говорить о прошлом: went, saw, found", "спрашивать и объяснять дорогу"],
  words: "comedy=комедия, horror film=фильм ужасов, action film=боевик, hero=герой, plot=сюжет, turn left=поверни налево, turn right=поверни направо, opposite=напротив, corner=угол", gram: ["film5"],
  ex: ["We went to London last summer.@teen/t_bus", "He found an old map.@teen/t_map", "Did you see the comedy? — No, I didn’t."],
  talk: ["Расскажи другу о фильме, который ты видел.", "What film did you see?", "I saw an adventure film. A boy found an old map.", "Did you like it?", "Yes! The plot was exciting."], v: "2" });
/* ---------- Модуль 10 ---------- */
U("5-10-1", { can: ["выбирать отдых и транспорт", "понимать правила: You can’t park here", "просить разрешения: Can I…?"],
  words: "coach=туристический автобус, motorbike=мотоцикл, ship=корабль, plane@teen/t_plane=самолёт, cruise=круиз, sightseeing tour=обзорная экскурсия, castle=замок, abroad=за границу, за границей, brochure=буклет", gram: ["allow"],
  ex: ["Can I take photographs here? — No, you can’t.@trip/camera", "You can camp here.@teen/t_campfire", "We travel by plane.@teen/t_plane"],
  talk: ["Вы в незнакомом городе. Спросите друг у друга, что здесь можно.", "Can I take photographs in the museum?", "No, you can’t.", "Can I use my credit card?", "Yes, you can."], v: "12" });
U("5-10-2", { can: ["называть летние занятия", "различать bored и boring", "предлагать помощь: I’ll help you"],
  words: "fishing@teen/t_rod=рыбалка, hiking=пеший поход, sailing=парусный спорт, windsurfing=виндсёрфинг, scuba diving=подводное плавание, excited=взволнованный, в восторге, relaxed=расслабленный, difficult=трудный", gram: ["eding", "will5"],
  ex: ["Fishing is boring. I’m bored!@teen/t_rod", "Scuba diving is exciting.@teen/t_goggles", "This bag is heavy. — I’ll help you!@teen/t_bag", "It won’t rain tomorrow."],
  talk: ["Выберите вместе занятие на сегодня.", "Would you like to come fishing?", "No, thanks. Fishing is boring.", "How about sailing?", "Great! I’ll be there at three."], v: "1" });
U("5-10-3", { can: ["говорить, что болит", "давать советы", "писать короткую записку"],
  words: "headache@teen/max_head=головная боль, stomachache=боль в животе, toothache=зубная боль, temperature=температура, sunburn=солнечный ожог, dentist=зубной врач, pharmacy=аптека, lotion=лосьон, крем", gram: ["health"],
  ex: ["What’s wrong? — I’ve got a headache.@teen/max_head", "Take an aspirin.", "She’s got a temperature. Stay in bed!", "Don’t eat so much pizza!@teen/t_pizza"],
  talk: ["Один заболел, другой даёт советы.", "What’s wrong with you?", "I’ve got stomachache.", "Don’t eat ice cream! Stay in bed.", "OK. Thank you!"], v: "12" });
})();
