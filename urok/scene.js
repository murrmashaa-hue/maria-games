/* Игровой фон урока: тема → картинка-сцена и герои по бокам. Всё из igry/img.
   Формат: "тема": "фон | слева | справа". Нет темы в списке — берётся DEF. */
(function () {
  const DEF = "race/map|ask/d_point|ask/teddy", MAP = {
    "2-0-1": "ask/town|family/girl|family/boy", "2-0-2": "school/class|school/book|school/pencil", "2-0-3": "family/living|family/mummy|family/daddy",
    "2-1-1": "rooms/living|family/sister|3d/lamp", "2-1-2": "rooms/bedroom|3d/chair|family/boy", "2-1-3": "toys/room|toys/teddy|toys/box",
    "2-2-1": "rooms/party|family/boy|food/cake", "2-2-2": "family/living|family/girl|xmas/present-blue", "2-2-3": "race/sweet|cafe/icecream|food/apple",
    "2-3-1": "animals/meadow|animals/rabbit|animals/horse", "2-3-2": "rooms/garden|animals/cat|animals/dog", "2-3-3": "animals/meadow|animals/frog|animals/bird",
    "2-4-1": "toys/room|toys/teddy|toys/doll", "2-4-2": "toys/room|toys/ball|toys/soldier", "2-4-3": "toys/room|toys/box|toys/train",
    "2-5-1": "rooms/garden|week/kite|animals/bird", "2-5-2": "milo/room|clothes/coat|clothes/hat", "2-5-3": "weather/hot|trip/swimsuit|zoo/dolphin",
    "3-0-1": "race/map|family/sister|family/brother", "3-1-1": "school/class|school/bag|school/pen", "3-1-2": "school/class|subj/art|subj/science", "3-1-3": "ask/town|town/school|school/bag",
    "3-2-1": "family/living|family/grandma|family/grandpa", "3-2-2": "rooms/living|family/mummy|family/brother",
    "3-3-1": "rooms/kitchen|cafe/mum|cafe/chicken", "3-3-2": "rooms/kitchen|food/sandwich|food/banana", "3-3-3": "guests/cafe|cafe/lily|cafe/icecream",
    "3-4-1": "toys/room|toys/soldier|toys/train", "3-4-2": "rooms/bedroom|3d/lamp|toys/radio", "3-4-3": "toys/room|toys/doll|week/bike",
    "3-5-1": "rooms/garden|animals/dog|animals/cat", "3-5-2": "animals/meadow|animals/elephant|animals/mouse", "3-5-3": "animals/meadow|animals/horse|animals/duck",
    "3-6-1": "rooms/living|family/daddy|family/sister", "3-6-2": "rooms/kitchen|3d/chair|3d/lamp", "3-6-3": "rooms/bedroom|animals/cat|toys/box",
    "3-7-1": "doing/park|week/football|week/paint", "3-7-2": "doing/park|family/girl|week/kite", "3-7-3": "doing/park|week/bike|family/boy",
    "3-8-1": "race/map|week/headphones|week/football", "3-8-2": "rooms/bedroom|family/boy|week/tv", "3-8-3": "rooms/kitchen|family/sister|family/brother",
    "4-0-1": "race/map|family/girl|family/boy", "4-1-1": "ask/town|cafe/dad|cafe/lily", "4-1-2": "doing/park|family/girl|family/brother", "4-1-3": "rooms/bedroom|week/headphones|toys/radio",
    "4-2-1": "ask/town|town/cinema|town/bakers", "4-2-2": "ask/town|town/hospital|town/post", "4-2-3": "ask/town|family/sister|town/station",
    "4-3-1": "rooms/kitchen|cafe/gran|cafe/carrots", "4-3-2": "rooms/kitchen|cafe/biscuits|cafe/rice", "4-3-3": "guests/cafe|cafe/max|cafe/cake",
    "4-4-1": "animals/meadow|zoo/giraffe|zoo/lion", "4-4-2": "animals/meadow|zoo/monkey|zoo/hippo", "4-4-3": "animals/meadow|zoo/tortoise|zoo/crocodile",
    "4-5-1": "rooms/party|family/girl|toys/teddy", "4-5-2": "ask/town|town/cinema|town/cafe", "4-5-3": "ask/town|family/boy|town/school",
    "4-6-1": "animals/meadow|animals/rabbit|zoo/tortoise", "4-6-2": "animals/meadow|ask/d_joy|animals/bird",
    "4-7-1": "rooms/party|xmas/present-red|food/cake", "4-7-2": "race/sweet|family/sister|family/boy",
    "4-8-1": "weather/hot|trip/suitcase|week/kite", "4-8-2": "weather/hot|trip/flippers|zoo/dolphin", "4-8-3": "doing/park|trip/tent|trip/camera"
  };
  /* находки: за каждый уровень — одна картинка из набора */
  const SETS = {
    toys: ["toys/teddy=teddy bear", "toys/ball=ball", "toys/doll=doll", "week/kite=kite", "toys/train=train", "toys/soldier=toy soldier", "week/bike=bike", "week/football=football", "toys/radio=radio", "week/paint=paints", "toys/box=toy box", "week/headphones=headphones", "toys/book=book", "xmas/star=star"],
    party: ["xmas/present-red=present", "food/cake=cake", "cafe/icecream=ice cream", "xmas/present-blue=present", "toys/teddy=teddy bear", "xmas/candy-cane=candy cane", "cafe/biscuits=biscuits", "xmas/present-yellow=present", "cafe/jelly=jelly", "toys/ball=ball", "xmas/star=star", "xmas/present-pink=present", "week/kite=kite", "xmas/bell=bell"],
    food: ["food/apple=apple", "food/banana=banana", "food/sandwich=sandwich", "food/orange=orange", "cafe/cheese=cheese", "cafe/icecream=ice cream", "food/carrot=carrot", "cafe/chicken=chicken", "food/biscuit=biscuit", "cafe/potatoes=potatoes", "cafe/jelly=jelly", "cafe/rice=rice", "food/cake=cake", "cafe/carrots=carrots"],
    animals: ["animals/cat=cat", "animals/dog=dog", "animals/rabbit=rabbit", "animals/frog=frog", "animals/bird=bird", "animals/horse=horse", "animals/mouse=mouse", "animals/duck=duck", "animals/fish=fish", "animals/elephant=elephant", "animals/chick=chick", "animals/snake=snake", "zoo/tortoise=tortoise", "zoo/monkey=monkey"],
    zoo: ["zoo/lion=lion", "zoo/monkey=monkey", "zoo/giraffe=giraffe", "zoo/hippo=hippo", "zoo/crocodile=crocodile", "zoo/dolphin=dolphin", "zoo/tortoise=tortoise", "zoo/whale=whale", "animals/elephant=elephant", "animals/snake=snake", "animals/frog=frog", "animals/horse=horse", "animals/bird=bird", "animals/rabbit=rabbit"],
    school: ["school/bag=school bag", "school/pen=pen", "school/pencil=pencil", "school/book=book", "school/ruler=ruler", "school/rubber=rubber", "school/case=pencil case", "subj/art=Art", "subj/maths=Maths", "subj/music=Music", "subj/geography=Geography", "subj/science=Science", "subj/pe=PE", "subj/history=History"],
    home: ["3d/bed=bed", "3d/chair=chair", "3d/table=table", "3d/lamp=lamp", "3d/sofa=sofa", "3d/desk=desk", "toys/radio=radio", "week/tv=TV", "toys/box=box", "toys/book=book", "toys/teddy=teddy bear", "week/paint=paints", "week/house=house", "toys/ball=ball"],
    clothes: ["clothes/coat=coat", "clothes/hat=hat", "clothes/shoes=shoes", "items/tshirt_red=T-shirt", "items/jacket_blue=jacket", "clothes/jeans=jeans", "clothes/skirt=skirt", "clothes/socks=socks", "clothes/shorts=shorts", "items/tshirt_green=T-shirt", "items/jacket_pink=jacket", "trip/boots=boots", "items/jeans_yellow=jeans", "trip/swimsuit=swimsuit"],
    trip: ["trip/suitcase=suitcase", "trip/camera=camera", "trip/boots=boots", "clothes/hat=hat", "trip/tent=tent", "trip/swimsuit=swimsuit", "trip/sleepingbag=sleeping bag", "trip/flippers=flippers", "toys/ball=ball", "clothes/shorts=shorts", "food/sandwich=sandwich", "week/kite=kite", "clothes/shoes=shoes", "items/tshirt_yellow=T-shirt"],
    town: ["town/school=school", "town/cafe=café", "town/hospital=hospital", "town/cinema=cinema", "town/bakers=baker’s", "town/post=post office", "town/station=station", "town/greengrocers=greengrocer’s", "week/house=house", "toys/train=train", "week/bike=bike", "trip/camera=camera", "food/sandwich=sandwich", "week/football=football"]
  };
  /* миссия урока: набор находок, название, задание */
  const QUEST = {
    "2-0-1": ["toys", "Новые друзья", "Дракончик приехал в новый город и хочет подружиться со всеми. Собери игрушки, чтобы играть вместе!"],
    "2-0-2": ["school", "Волшебный рюкзак", "Дракончик впервые идёт в школу. Помоги ему собрать всё, что нужно для уроков!"],
    "2-0-3": ["party", "Семейный праздник", "Скоро придёт вся семья! Собери подарки и угощения для праздника."],
    "2-1-1": ["home", "Новый дом", "Дракончик переезжает в новый дом, а там пусто. Собери вещи для всех комнат!"],
    "2-1-2": ["home", "Уютная комната", "В комнате совсем ничего нет! Найди мебель и вещи для дракончика."],
    "2-1-3": ["toys", "Прятки с игрушками", "Игрушки спрятались по всей комнате. Отыщи их все!"],
    "2-2-1": ["party", "День рождения", "У дракончика сегодня день рождения! Собери подарки и угощения."],
    "2-2-2": ["party", "Подними настроение", "Дракончик загрустил. Собери подарки, чтобы он снова улыбался!"],
    "2-2-3": ["food", "Сладкая страна", "Дракончик проголодался в дороге. Наполни его корзинку едой!"],
    "2-3-1": ["animals", "Друзья на лугу", "Звери разбежались по лугу. Найди каждого!"],
    "2-3-2": ["animals", "Чей это хвост?", "Кто прячется в саду? Узнай всех зверей и собери их вместе!"],
    "2-3-3": ["animals", "Чемпионат зверей", "На лугу начинаются соревнования. Собери всех участников!"],
    "2-4-1": ["toys", "Коробка игрушек", "Игрушки разбежались из коробки. Верни их на место!"],
    "2-4-2": ["clothes", "Цветной гардероб", "Дракончик любит яркие вещи. Собери для него разноцветную одежду!"],
    "2-4-3": ["toys", "Пропавшие игрушки", "Где же игрушки? Ищи их под столом, на полке и в коробке!"],
    "2-5-1": ["clothes", "Любая погода", "То солнце, то дождь! Собери одежду, чтобы гулять в любую погоду."],
    "2-5-2": ["clothes", "Модный дракончик", "Дракончик не знает, что надеть. Собери ему целый гардероб!"],
    "2-5-3": ["trip", "Ура, каникулы!", "Дракончик едет к морю. Собери его чемодан!"],
    "3-0-1": ["toys", "Снова вместе", "Лето прошло, друзья опять встретились. Собери игрушки для общей игры!"],
    "3-1-1": ["school", "Собери портфель", "Завтра в школу, а портфель пустой! Найди всё, что нужно."],
    "3-1-2": ["school", "Перепутанное расписание", "Ветер унёс всё с парт. Верни вещи для каждого урока!"],
    "3-1-3": ["school", "Школьный обмен", "Дракончик едет учиться в другую страну. Собери его в дорогу!"],
    "3-2-1": ["party", "Большая семья", "Сегодня приедут все родственники. Собери подарки и угощения!"],
    "3-2-2": ["home", "Семейное гнёздышко", "Помоги семье сделать дом уютным. Собери вещи для комнат!"],
    "3-3-1": ["food", "Главный повар", "Дракончик открывает кухню. Собери для него продукты!"],
    "3-3-2": ["food", "Обед с собой", "Впереди долгий день. Наполни корзинку вкусной едой!"],
    "3-3-3": ["food", "Кафе дракончика", "В кафе пришли гости. Собери угощения на любой вкус!"],
    "3-4-1": ["toys", "Магазин игрушек", "Полки магазина опустели. Собери на них игрушки!"],
    "3-4-2": ["home", "Ремонт в комнате", "Ремонт закончен, пора расставлять вещи. Собери их все!"],
    "3-4-3": ["toys", "Бюро находок", "Кто-то потерял свои игрушки. Найди их все!"],
    "3-5-1": ["animals", "Большая ферма", "Звери потерялись. Помоги им вернуться домой!"],
    "3-5-2": ["animals", "Фотограф зверей", "Дракончик делает альбом о животных. Собери в него всех!"],
    "3-5-3": ["animals", "Цирк зверей", "Скоро представление! Собери всех артистов."],
    "3-6-1": ["home", "Дом мечты", "Дракончик построил большой дом. Собери вещи для каждого этажа!"],
    "3-6-2": ["home", "Новоселье", "Скоро придут гости, а вещи ещё не разобраны. Собери их все!"],
    "3-6-3": ["home", "Всё по местам", "Вещи в доме перепутались. Найди каждую!"],
    "3-7-1": ["toys", "Парк развлечений", "Чем заняться в парке? Собери всё для весёлых игр!"],
    "3-7-2": ["animals", "Кто что делает?", "Дракончик наблюдает за зверями в парке. Найди их всех!"],
    "3-7-3": ["trip", "Выходной на природе", "Завтра идём в поход! Собери всё, что пригодится."],
    "3-8-1": ["toys", "Неделя открытий", "Каждый день недели прячет сюрприз. Собери их все!"],
    "3-8-2": ["home", "Время не ждёт", "Часы тикают! Собери вещи по дому, пока не наступил вечер."],
    "3-8-3": ["food", "Доброе утро!", "Дракончик проспал! Помоги ему собрать еду на весь день."],
    "4-0-1": ["toys", "Встреча друзей", "Друзья снова вместе. Собери игрушки и вспомни всё, что знаешь!"],
    "4-1-1": ["clothes", "Детективное агентство", "Дракончик стал сыщиком. Собери одежду для маскировки!"],
    "4-1-2": ["party", "Сюрприз для друга", "У лучшего друга праздник. Собери для него подарки!"],
    "4-1-3": ["trip", "Рюкзак путешественника", "Дракончик собирается в дорогу. Найди все его вещи!"],
    "4-2-1": ["town", "Карта города", "Дракончик рисует карту. Открой все места города!"],
    "4-2-2": ["town", "Кем быть?", "Кто где работает? Обойди весь город и узнай!"],
    "4-2-3": ["town", "День в городе", "Дел на сегодня много. Успей побывать везде!"],
    "4-3-1": ["food", "Большая готовка", "Дракончик готовит обед для всех друзей. Собери продукты!"],
    "4-3-2": ["food", "Полная кладовая", "Кладовая опустела. Собери в неё запасы!"],
    "4-3-3": ["food", "За покупками", "Список покупок длинный. Собери всю корзину!"],
    "4-4-1": ["zoo", "Экспедиция", "Дракончик изучает диких животных. Найди всех!"],
    "4-4-2": ["zoo", "Дневник зоолога", "Что делают звери сегодня? Собери наблюдения о каждом!"],
    "4-4-3": ["zoo", "Открываем зоопарк", "Скоро придут посетители. Собери всех животных!"],
    "4-5-1": ["party", "Хорошее настроение", "Кому-то грустно, кому-то скучно. Собери подарки и подними всем настроение!"],
    "4-5-2": ["town", "Машина времени", "Дракончик вернулся во вчерашний день. Пройди по местам, где он был!"],
    "4-5-3": ["town", "Вчерашний маршрут", "Дракончик забыл, где был вчера. Восстанови его путь!"],
    "4-6-1": ["animals", "Сказочный лес", "Герои сказки разбежались. Собери их вместе!"],
    "4-6-2": ["animals", "Книга сказок", "Страницы книги перепутались. Верни героев на место!"],
    "4-7-1": ["party", "Праздничный календарь", "Праздники один за другим! Собери всё для веселья."],
    "4-7-2": ["party", "Лучший день", "Дракончик вспоминает самый счастливый день. Собери всё, что там было!"],
    "4-8-1": ["trip", "Вокруг света", "Впереди много стран. Собери чемодан!"],
    "4-8-2": ["trip", "Куда поедем?", "Море, горы или озеро? Собери вещи для любой поездки!"],
    "4-8-3": ["trip", "Большое путешествие", "Самолёт скоро взлетит. Собери всё в дорогу!"]
  };
  const src = f => `igry/img/${f}.webp`, props = (a, b) => [a, b].map((f, k) => `<img class="uProp ${k ? "r" : "l"}" src="${src(f)}" alt="">`).join("");
  window.UROK_SCENE = {
    MAP, DEF, src,
    quest(id) { const [a, title, text] = QUEST[id] || ["toys", "Поиск сокровищ", "Проходи уровни и собирай находки!"]; return { title, text, items: SETS[a].map(x => { const [f, en] = x.split("="); return { img: src(f), en }; }) }; },
    /* фон на весь экран и герои по бокам от карточки */
    mount(id) {
      const [bg, a, b] = (MAP[id] || DEF).split("|"), s = document.createElement("div");
      s.id = "uScene"; s.setAttribute("aria-hidden", "true"); s.innerHTML = props(a, b);
      document.body.style.setProperty("--scene", `url("${new URL(src(bg), document.baseURI).href}")`);
      document.body.classList.add("scn"); document.body.prepend(s);
      this.hero = `<div class="uHero" aria-hidden="true">${props(a, b)}</div>`;
    },
    /* герои подпрыгивают, когда упражнение закончено */
    cheer(c = "hop") { document.querySelectorAll("#uScene .uProp").forEach(p => { p.classList.remove("hop", "nod"); void p.offsetWidth; p.classList.add(c); }); }
  };
})();
