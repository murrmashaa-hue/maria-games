/* Наборы слов по темам для карточек (cards.js) и анаграмм (anagrams.js).
   words — слова; src — картинки из img/; ana — слова для анаграмм, если они отличаются: [слово набора, что собрать, вопрос]; q и full — вопрос и ответ.
   Новая тема: добавить сюда и запустить node igry/gen/mksets.js */
(function (root) {
  const G = [2, 3], pics = (dir, l) => Object.fromEntries(l.split(" ").map(x => { const [w, f] = x.split("="); return [w.replace(/_/g, " "), (f || w).includes("/") ? f : dir + "/" + (f || w)]; }));
  const set = (en, ru, g, subs, src, o = {}) => ({ en, ru, g, subs, words: Object.keys(src), src, ...o });
  const text = (en, ru, g, subs, kind, src, o = {}) => ({ en, ru, g, subs, words: Object.keys(src), txt: src, kind, ...o });
  const F = [4, 5], ru = (en, r, g, subs, l, h = {}) => { const src = Object.fromEntries(l.split("|").map(x => x.split("="))); return text(en, r, g, subs.split(" "), "ru", src, { q: "What’s the word?", full: w => w[0].toUpperCase() + w.slice(1) + "!", ana: Object.keys(src).map(w => h[w] ? [w, ...h[w]] : [w]) }); };
  const list = (k, v) => Object.fromEntries(k.split(" ").map((x, i) => [x, v[i]]));
  const f3 = (a, b, c) => `<path fill="${a}" d="M0 0h30v60H0z"/><path fill="${b}" d="M30 0h30v60H30z"/><path fill="${c}" d="M60 0h30v60H60z"/>`, h3 = (a, b, c) => `<path fill="${a}" d="M0 0h90v20H0z"/><path fill="${b}" d="M0 20h90v20H0z"/><path fill="${c}" d="M0 40h90v20H0z"/>`;
  const star = (x, y, r, c, rot = 0) => `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${r})" fill="${c}" d="M0-1 .22-.31.95-.31.36.12.59.81 0 .38-.59.81-.36.12-.95-.31-.22-.31z"/>`;
  const FL = {
    ru: h3("#fff", "#2A5CAA", "#D43A33"), it: f3("#2E8B57", "#fff", "#CE3540"), fr: f3("#2A4B9B", "#fff", "#DF3B44"), pl: '<path fill="#fff" d="M0 0h90v30H0z"/><path fill="#D9304A" d="M0 30h90v30H0z"/>',
    es: '<path fill="#C8262C" d="M0 0h90v60H0z"/><path fill="#F9C51E" d="M0 15h90v30H0z"/>', jp: '<path fill="#fff" d="M0 0h90v60H0z"/><circle cx="45" cy="30" r="18" fill="#C4183C"/>',
    tr: `<path fill="#DD2333" d="M0 0h90v60H0z"/><circle cx="34" cy="30" r="15" fill="#fff"/><circle cx="38" cy="30" r="12" fill="#DD2333"/>${star(54, 30, 7.5, "#fff", -18)}`,
    gr: `<path fill="#fff" d="M0 0h90v60H0z"/><g fill="#2D6DB4">${[0, 2, 4, 6, 8].map(i => `<path d="M0 ${i * 6.667}h90v6.667H0z"/>`).join("")}<path d="M0 0h33.3v33.3H0z"/></g><path fill="#fff" d="M13.3 0h6.7v33.3h-6.7zM0 13.3h33.3V20H0z"/>`,
    gb: '<path fill="#253C78" d="M0 0h90v60H0z"/><path stroke="#fff" stroke-width="12" d="M0 0l90 60M90 0L0 60"/><path stroke="#CE2B37" stroke-width="4.5" d="M0 0l90 60M90 0L0 60"/><path stroke="#fff" stroke-width="20" d="M45 0v60M0 30h90"/><path stroke="#CE2B37" stroke-width="12" d="M45 0v60M0 30h90"/>',
    us: `<path fill="#fff" d="M0 0h90v60H0z"/><g fill="#B93544">${[0, 2, 4, 6, 8, 10, 12].map(i => `<path d="M0 ${i * 4.615}h90v4.615H0z"/>`).join("")}</g><path fill="#36406F" d="M0 0h38v32.3H0z"/>${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(c => star(5 + c * 7, 5 + r * 7.4, 2.3, "#fff")).join("")).join("")}`
  };
  /* части тела: кружок на картинке [картинка, ширина/высота, x, y, ширина, высота в %] */
  const BODY = { eyes: ["family/face_boy", 1, 45, 41, 54, 28], nose: ["family/face_boy", 1, 45, 52, 21, 18], mouth: ["family/face_boy", 1, 48, 65, 40, 22], ears: ["animals/rabbit", .724, 38, 21, 68, 45], tail: ["zoo/monkey", .893, 87, 53, 30, 38], legs: ["zoo/giraffe", .595, 53, 82, 76, 40], head: ["toys/teddy", .775, 50, 24, 86, 53] };
  const T = {
    /* 2–3 класс */
    animals: set("Animal", "Животные", G, ["2-3-1", "3-5-1"], pics("animals", "cat dog bird fish rabbit mouse horse frog")),
    body: { en: "Body", ru: "Части тела", g: G, subs: ["2-3-2", "3-5-2"], words: Object.keys(BODY), body: BODY, max: 7 },
    toys: set("Toy", "Игрушки", G, ["2-4-1", "3-4-1", "2-4-3", "3-4-3"], pics("toys", "ball doll train kite=week/kite teddy_bear=teddy toy_soldier=soldier"), { ana: [["ball"], ["doll"], ["train"], ["kite"], ["teddy bear", "teddy"], ["toy soldier", "soldier"]] }),
    rooms: set("House and home", "Дом и комнаты", G, ["2-1-1", "3-6-1", "3-6-3"], pics("rooms", "kitchen bedroom bathroom living_room=living garden house=week/house"), { ana: [["house"], ["garden"], ["kitchen"], ["bedroom"], ["bathroom"], ["living room", "living", "The ___ room."]] }),
    numbers: text("Numbers 1–10", "Числа", G, ["2-2-1", "5-0-2"], "num", list("one two three four five six seven eight nine ten", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]), { q: "What number is it?", full: w => `It’s ${w}.`, note: "от 1 до 10" }),
    numbers20: text("Numbers 11–20", "Числа", G, ["3-1-2", "5-1-2"], "num", list("eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty", [11, 12, 13, 14, 15, 16, 17, 18, 19, 20]), { q: "What number is it?", full: w => `It’s ${w}.`, note: "от 11 до 20" }),
    weather: set("Weather", "Погода", G, ["2-5-1"], pics("weather", "sunny=ask/s4_02 rainy=ask/s4_01 windy hot cold"), { q: "What’s the weather like?", full: w => `It’s ${w}.` }),
    seasons: set("Season", "Времена года", G, ["2-5-1", "5-7-1"], pics("season", "winter=weather/cold spring summer=weather/sunny autumn"), { q: "What season is it?", full: w => `It’s ${w}.` }),
    school: set("School things", "Школьные вещи", G, ["3-1-1"], pics("school", "pen pencil rubber ruler book school_bag=bag pencil_case=case"), { ana: [["pen"], ["book"], ["ruler"], ["rubber"], ["pencil"], ["school bag", "school", "A ___ bag."]] }),
    subjects: set("School subject", "Школьные предметы", G, ["3-1-2", "5-1-1"], pics("subj", "Maths=maths English=english Music=music Art=art Science=science History=history Geography=geography PE=pe"), { ana: [["Art"], ["Maths"], ["Music"], ["English"], ["Science"], ["History"], ["Geography"]], q: "What lesson is it?", full: w => `It’s ${w}.` }),
    cafe: set("Café food", "Еда в кафе", G, ["3-3-1", "3-3-2", "3-3-3"], pics("cafe", "chicken cheese rice jelly potatoes carrots biscuits ice_cream=icecream"), { ana: [["rice"], ["jelly"], ["cheese"], ["chicken"], ["carrots"], ["biscuits"], ["potatoes"]] }),
    actions: set("Action", "Занятия", G, ["3-7-1", "3-7-2", "3-7-3"], pics("doing", "swim=swimming dance=dancing sleep=sleeping paint=painting eat=eating read=reading_b climb=tree sing=memo/concert"), { q: "What can you do?", full: w => `I can ${w}.` }),
    days: text("Days of the week", "Дни недели", G, ["3-8-1", "5-1-1"], "leaf", list("Monday Tuesday Wednesday Thursday Friday Saturday Sunday", ["пн", "вт", "ср", "чт", "пт", "сб", "вс"]), { q: "What day is it?", full: w => `It’s ${w}.` }),
    day: set("My day", "Распорядок дня", G, ["3-8-1", "3-8-3"], pics("day", "get_up=getup have_breakfast=breakfast go_to_school=school have_lunch=lunch come_home=home watch_TV=tv have_supper=supper go_to_bed=bed"), { ana: [["go to bed", "bed", "Go to ___."], ["come home", "home", "Come ___."], ["have lunch", "lunch", "Have ___."], ["watch TV", "watch", "___ TV."], ["have supper", "supper", "Have ___."], ["go to school", "school", "Go to ___."], ["have breakfast", "breakfast", "Have ___."]] }),
    christmas: set("Christmas", "Новый год и Рождество", G, [], pics("xmas", "star bell tree present=present-red bauble=bauble-blue stocking snowman=flurry-happy candy_cane=candy-cane"), { ana: [["star"], ["bell"], ["tree"], ["bauble"], ["present"], ["snowman"], ["stocking"]] }),
    /* 4 класс */
    jobs: set("Job", "Профессии", [4, 5], ["4-2-2", "5-6-2"], pics("jobs", "doctor nurse postman baker mechanic waiter vet greengrocer"), { ana: [["vet"], ["baker"], ["nurse"], ["doctor"], ["waiter"], ["postman"], ["mechanic"]], q: "Who is it?" }),
    town: set("Town", "Город", [4, 5], ["4-2-1"], pics("town", "hospital school café=cafe cinema station post_office=post baker’s=bakers greengrocer’s=greengrocers"), { ana: [["café"], ["school"], ["cinema"], ["station"], ["hospital"], ["post office", "office", "The post ___."]] }),
    products: set("Shopping", "Покупки", [4, 5], ["4-3-1", "4-3-3"], pics("teen", "bread=t_bread milk=t_milk jam=t_jam tea=t_tea pizza=t_pizza lemons=t_lemons tomatoes=t_tomatoes olive_oil=t_oil"), { ana: [["jam"], ["tea"], ["milk"], ["bread"], ["pizza"], ["lemons"], ["tomatoes"], ["olive oil", "olive", "Some ___ oil."]] }),
    zoo: set("Zoo animal", "Зоопарк", [4, 5], ["4-4-1"], pics("zoo", "giraffe monkey dolphin whale hippo crocodile lion tortoise")),
    feelings: set("Feelings", "Чувства", [4, 5], ["4-5-1"], pics("feel", "happy sad angry bored scared tired hungry thirsty"), { q: "How do you feel?", full: w => `I’m ${w}.` }),
    ordinals: text("Ordinal number", "Порядковые числительные", [4, 5], ["4-5-3"], "num", list("first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth", ["1-й", "2-й", "3-й", "4-й", "5-й", "6-й", "7-й", "8-й", "9-й", "10-й", "11-й", "12-й"]), { q: "What’s the word?", full: w => `${w[0].toUpperCase() + w.slice(1)}!` }),
    months: text("Month", "Месяцы", [4, 5], ["4-4-2"], "leaf", list("January February March April May June July August September October November December", ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"]), { q: "What month is it?", full: w => `It’s ${w}.` }),
    tale: set("Story verb", "Сказка", [4, 5], ["4-6-1"], pics("fable", "run laugh jump rest finish dance"), { q: "What do they do?", full: w => `They ${w}.` }),
    events: set("Day out", "Праздники", [4, 5], ["4-7-1"], pics("memo", "museum funfair concert sea present photo party=rooms/party"), { ana: [["sea"], ["photo"], ["party"], ["museum"], ["concert"], ["funfair"], ["present"]] }),
    countries: { en: "Country", ru: "Страны", g: [4, 5], subs: ["4-8-1"], words: ["Russia", "Italy", "Spain", "Greece", "Turkey", "Poland"], flag: { Russia: "ru", Italy: "it", Spain: "es", Greece: "gr", Turkey: "tr", Poland: "pl" }, q: "What country is it?", full: w => `It’s ${w}.` },
    trip: set("Trip", "Поездка", [4, 5], ["4-8-2"], pics("trip", "tent boots camera flippers swimsuit suitcase sunglasses sleeping_bag=sleepingbag"), { ana: [["tent"], ["boots"], ["camera"], ["flippers"], ["swimsuit"], ["suitcase"], ["sunglasses"]] }),
    /* 5 класс */
    school5: set("Classroom", "Школьные вещи", [5], ["5-0-3"], pics("school", "eraser=rubber notebook=teen/t_notebook atlas=teen/t_atlas pencil pen ruler textbook=book")),
    nations: { en: "Nationality", ru: "Страны и национальности", g: [5], subs: ["5-2-1"], words: ["Russian", "British", "American", "Italian", "French", "Japanese", "Spanish"], flag: { Russian: "ru", British: "gb", American: "us", Italian: "it", French: "fr", Japanese: "jp", Spanish: "es" }, q: "What nationality is it?", full: w => `I’m ${w}.` },
    things: set("My things", "Личные вещи", [5], ["5-2-2"], pics("teen", "umbrella=t_umbrella glasses=t_glasses gloves=t_redgloves key=t_key bag=t_bag letter=t_letter camera=trip/camera map=t_map")),
    tens: text("Numbers 20–100", "Числа", [5], ["5-2-3"], "num", list("twenty thirty forty fifty sixty seventy eighty ninety hundred", [20, 30, 40, 50, 60, 70, 80, 90, 100]), { q: "What number is it?", full: w => w === "hundred" ? "It’s a hundred." : `It’s ${w}.`, note: "от 20 до 100" }),
    wild: set("Wild animal", "Животные", [5], ["5-5-1"], pics("teen", "tiger=a_tiger elephant=a_elephant parrot=a_parrot peacock=a_peacock giraffe=z_giraffe hippo=z_hippo monkey=z_funny crocodile=zoo/crocodile")),
    wear: set("Weather and clothes", "Одежда", [5], ["5-7-2"], pics("teen", "coat=t_coat boots=t_wboots gloves=t_wgloves shorts=t_shorts sunglasses=t_sunglasses jeans=clothes/jeans jacket=items/jacket_blue shoes=clothes/shoes")),
    city: set("City", "Город", [5], ["5-9-1", "5-9-2"], pics("teen", "bakery=b_baker garage=b_garage museum=b_museum hotel=b_hotel park=b_park zoo=b_zoo café=b_cafe hospital=b_hospital")),
    /* темы без картинок: карточка с переводом */
    abilities: ru("Ability", "Умения", G, "2-3-3 3-5-3", "run=бегать|jump=прыгать|swim=плавать|fly=летать|climb=лазать|dance=танцевать|sing=петь"),
    holiday: ru("Holiday", "Каникулы", G, "2-5-3", "holiday=каникулы|sea=море|boat=лодка|flowers=цветы|music=музыка|sail=плыть под парусом|swim=плавать"),
    schoollife: ru("School life", "Школа", G, "3-1-3", "primary school=начальная школа|uniform=форма|library=библиотека|lesson=урок|break=перемена|parent=родитель", { "primary school": ["primary", "A ___ school."] }),
    looks: ru("Appearance", "Внешность", F, "4-1-1", "tall=высокий|short=невысокий|slim=стройный|plump=полный|fair hair=светлые волосы|dark hair=тёмные волосы|eyes=глаза", { "fair hair": ["fair", "___ hair."], "dark hair": ["dark", "___ hair."] }),
    character: ru("Character", "Характер", F, "4-1-2 4-7-2", "kind=добрый|funny=забавный|friendly=дружелюбный|shy=застенчивый|strong=сильный|loud=громкий|pretty=симпатичная"),
    objects: ru("Everyday things", "Вещи", F, "4-1-3", "watch=часы|camera=фотоаппарат|guitar=гитара|mobile phone=мобильный телефон|keys=ключи|gloves=перчатки", { "mobile phone": ["mobile", "A ___ phone."] }),
    chores: ru("Busy day", "Дела", F, "4-2-3", "play sports=заниматься спортом|go shopping=ходить за покупками|wash the dishes=мыть посуду|clean your room=убирать комнату", { "play sports": ["sports", "Play ___."], "go shopping": ["shopping", "Go ___."], "wash the dishes": ["dishes", "Wash the ___."], "clean your room": ["clean", "___ your room."] }),
    packs: ru("Food packet", "Упаковки", F, "4-3-2", "packet=пачка|bar=плитка|kilo=килограмм|loaf=буханка|jar=стеклянная банка|carton=картонная упаковка|bottle=бутылка|tin=жестяная банка"),
    compare: ru("Adjective", "Прилагательные", F, "4-4-3", "fast=быстрый|slow=медленный|heavy=тяжёлый|tall=высокий|big=большой|quiet=тихий"),
    plans: ru("Travel plan", "Планы на поездку", F, "4-8-3", "trip=поездка|train=поезд|plane=самолёт|ticket=билет|hotel=гостиница|museum=музей"),
    flat: ru("House", "Дом и этажи", [5], "5-3-1", "hall=прихожая|dining room=столовая|garage=гараж|block of flats=жилой дом|ground floor=первый этаж|lift=лифт|roof=крыша", { "dining room": ["dining", "The ___ room."], "block of flats": ["flats", "A block of ___."], "ground floor": ["ground", "The ___ floor."] }),
    furniture5: ru("Home furniture", "Мебель и техника", [5], "5-3-2", "wardrobe=платяной шкаф|armchair=кресло|bookcase=книжный шкаф|carpet=ковёр|cooker=плита|fridge=холодильник|sink=кухонная раковина|washbasin=умывальник|mirror=зеркало"),
    myroom: ru("My room", "Моя комната", [5], "5-3-3", "poster=плакат|wall=стена|computer=компьютер|lamp=лампа|upstairs=наверху|downstairs=внизу|inside=внутри|outside=снаружи"),
    myfamily5: ru("My family", "Семья и характер", [5], "5-4-1", "parents=родители|grandparents=бабушка и дедушка|baby=малыш|caring=заботливый|naughty=непослушный|noisy=шумный|sweet=милый|cool=классный"),
    looks5: ru("Who is who", "Внешность", [5], "5-4-2", "height=рост|hair=волосы|moustache=усы|fat=толстый|thin=худой|pretty=симпатичная|lovely=прелестный"),
    famous: ru("Famous people", "Знаменитые люди", [5], "5-4-3", "singer=певец|voice=голос|full name=полное имя|hobbies=увлечения|jazz=джаз|comic book=комикс", { "full name": ["full", "A ___ name."], "comic book": ["comic", "A ___ book."] }),
    beasts: ru("Animal body", "Части тела животных", [5], "5-5-2", "trunk=хобот|tusks=бивни|mane=грива|paws=лапы|neck=шея|fur=мех|beak=клюв|wings=крылья|feathers=перья"),
    pets: ru("Pet and farm", "Питомцы и ферма", [5], "5-5-3", "budgie=волнистый попугайчик|goldfish=золотая рыбка|guinea pig=морская свинка|goat=коза|hen=курица|goose=гусь|sheep=овца", { "guinea pig": ["guinea", "A ___ pig."] }),
    routine: ru("Daily routine", "Распорядок дня", [5], "5-6-1", "wake up=просыпаться|get dressed=одеваться|go jogging=бегать трусцой|do homework=делать уроки|work on computer=работать на компьютере", { "wake up": ["wake", "___ up."], "get dressed": ["dressed", "Get ___."], "go jogging": ["jogging", "Go ___."], "do homework": ["homework", "Do ___."], "work on computer": ["computer", "Work on ___."] }),
    weekend: ru("Weekend", "Выходные", [5], "5-6-3", "write an email=писать письмо|make a phone call=звонить по телефону|plant flowers=сажать цветы|play with a friend=играть с другом", { "write an email": ["email", "Write an ___."], "make a phone call": ["phone", "Make a ___ call."], "plant flowers": ["flowers", "Plant ___."], "play with a friend": ["friend", "Play with a ___."] }),
    nature: ru("Outdoor fun", "Отдых на природе", [5], "5-7-3", "go skiing=кататься на лыжах|go camping=ходить в поход|have a picnic=устраивать пикник|make a snowman=лепить снеговика|sunbathe=загорать|play golf=играть в гольф", { "go skiing": ["skiing", "Go ___."], "go camping": ["camping", "Go ___."], "have a picnic": ["picnic", "Have a ___."], "make a snowman": ["snowman", "Make a ___."], "play golf": ["golf", "Play ___."] }),
    festival: ru("Festival", "Праздники", [5], "5-8-1", "festival=фестиваль|celebrate=праздновать|harvest=урожай|street parade=уличный парад|fireworks=фейерверк|exchange gifts=обмениваться подарками|dress up=наряжаться", { "street parade": ["parade", "A street ___."], "exchange gifts": ["gifts", "Exchange ___."], "dress up": ["dress", "___ up."] }),
    cook: ru("Cooking", "Продукты", [5], "5-8-2", "cereal=хлопья|pasta=макароны|garlic=чеснок|cabbage=капуста|sausage=сосиска|cherry=вишня|strawberry=клубника|grapes=виноград"),
    order: ru("Birthday meal", "День рождения и кафе", [5], "5-8-3", "balloon=воздушный шарик|crisps=чипсы|noodles=лапша|gift=подарок|menu=меню|takeaway=еда навынос|meal=приём пищи|order=заказывать"),
    films: ru("Film", "Фильмы", [5], "5-9-3", "action film=боевик|comedy=комедия|horror film=фильм ужасов|animated film=мультфильм|hero=герой|plot=сюжет", { "action film": ["action", "An ___ film."], "horror film": ["horror", "A ___ film."], "animated film": ["animated", "An ___ film."] }),
    travel: ru("Travel", "Путешествия", [5], "5-10-1", "coach=автобус для поездок|motorbike=мотоцикл|ship=корабль|cruise=круиз|safari=сафари|camp=лагерь|hotel=гостиница|brochure=брошюра"),
    health: ru("Health", "Здоровье", [5], "5-10-3", "headache=головная боль|stomachache=боль в животе|toothache=зубная боль|sunburn=солнечный ожог|dentist=зубной врач|pharmacy=аптека|lotion=лосьон|aspirin=аспирин"),
    hobbies: set("Summer activity", "Каникулы", [5], ["5-10-2"], pics("doing", "fishing=teen/t_rod camping=teen/t_campfire swimming painting reading=reading_b dancing"), { q: "What do you like?", full: w => `I like ${w}.` })
  };
  const OLD = {
    colours: { en: "Colour", ru: "Цвета", g: G, subs: ["2-4-2", "5-0-2"], q: "What colour is it?", full: w => `It’s ${w}.` }, family: { en: "Family", ru: "Семья", g: G, subs: ["2-0-3", "3-2-1", "3-2-2"], face: 1 }, furniture: { en: "Furniture", ru: "Мебель", g: G, subs: ["2-1-2", "3-6-2", "3-4-2"] },
    food: { en: "Food", ru: "Еда", g: G, subs: ["2-2-3"] }, clothes: { en: "Clothes", ru: "Одежда", g: G, subs: ["2-5-2"] }
  };
  const wrap = (c, h) => `<span class="art ${c}">${h}</span>`;
  Object.values(T).forEach(s => {
    s.art = s.src ? w => { const p = s.src[w]; return wrap(/^(rooms|weather|season|ask|jobs|day|doing|feel|memo|fable)\//.test(p) ? "photo" : "thing", `<img src="img/${p}.webp" alt="">`); }
      : s.flag ? w => wrap("flag", `<svg viewBox="0 0 90 60" aria-hidden="true">${FL[s.flag[w]]}</svg>`)
      : s.body ? w => { const [p, a, x, y, W, H] = s.body[w]; return wrap("ring", `<span style="--a:${a}"><img src="img/${p}.webp" alt=""><i style="left:${x}%;top:${y}%;width:${W}%;height:${H}%"></i></span>`); }
      : w => wrap(s.kind, `<b lang="ru"${s.kind === "ru" ? ` style="--l:${Math.max(5, ...s.txt[w].split(" ").map(x => x.length))};--r:${Math.min(3, s.txt[w].split(" ").length)}"` : ""}>${s.txt[w]}</b>`);
  });
  if (typeof SETS !== "undefined") { Object.assign(SETS, T); Object.keys(OLD).forEach(k => Object.assign(SETS[k], OLD[k])); }
  if (typeof module !== "undefined") module.exports = { T, OLD };
})(this);
