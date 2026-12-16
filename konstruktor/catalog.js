/* Каталог для «Конструктора уроков».
   Каждая запись повторяет карточку или страницу сайта: ничего не придумано.
   Поля: id, title, type, grades, topics, vocabulary, grammar, durationMinutes, url, description, source, isDemo.
   type: "game" — сюжетная игра, "interactive exercise", "worksheet" — PDF для печати.
   durationMinutes: [от, до]; если на сайте одно число — оно повторено.
   grades: [] означает «на сайте класс не указан».
   Новая игра на сайте → добавьте сюда такую же запись. */
(function (root) {
  const CAT = "Каталог «Интерактивные задания»", FAM = ["mummy", "daddy", "sister", "brother", "grandma", "grandpa"], FUR = ["bed", "chair", "desk", "table", "lamp", "sofa"];
  const WEAR = ["hat", "T-shirt", "shirt", "jacket", "skirt", "shorts", "jeans", "shoes"], COL = ["red", "blue", "green", "yellow", "pink", "brown", "white", "black"];
  const DO = ["fly a kite", "ride a bike", "play the piano", "read a book", "swim", "dance"];
  const ex = (id, title, grades, min, topics, vocabulary, grammar, description, more) => Object.assign({
    id, title, type: "interactive exercise", grades, topics, vocabulary, grammar, durationMinutes: min, url: "igry/" + id + ".html", description, source: CAT, isDemo: false
  }, more);
  const G = [2, 3];
  root.KU_CATALOG = [
    /* сюжетные игры и материалы со своими страницами */
    ex("probnyj-urok", "Пробный урок для 2–3 классов — Welcome to English World", G, [15, 20], ["Пробный урок", "Диагностика"], [], [], "Сюжетная игра по Spotlight с отчётом в PDF для учителя.", { type: "game", url: "probnyj-urok-2-3-klass.html", source: "Страница игры, платная" }),
    ex("frostholm", "Frostholm", G, [40, 40], ["Christmas", "Новый год и Рождество"], ["Christmas tree", "star", "bauble", "present", "stocking", "bell", "gingerbread", "candy cane"], ["there is / there are", "предлоги места"], "Сюжетная игра: ребёнок помогает снеговику Флурри найти волшебный колокольчик. Можно провести за один урок или разделить на два.", { type: "game", url: "frostholm.html", source: "Страница игры, платная" }),
    ex("monster", "The Monster’s First Day at School", G, [30, 30], ["Clothes & Colours", "Одежда"], [], ["put on / take off", "I’m wearing"], "Сюжетная история в трёх эпизодах: шкаф, сборы, дорога в школу. Можно провести за один урок или разделить на два.", { type: "game", url: "monster.html", source: "Страница игры, платная" }),
    ex("save-grandmas-birthday", "Save Grandma’s Birthday!", [2], [10, 10], ["Family", "Семья"], FAM, ["to be"], "Короткий урок-история: ребёнок знакомится с семьёй Алекса и помогает подготовить праздник. Присылает Telegram-бот, бесплатно.", { type: "game", url: "besplatnaya-igra.html" }),
    ex("christmas-mission", "Christmas Mission: Save the Presents!", [2, 3, 4], [20, 25], ["Christmas", "Новый год и Рождество"], ["teddy bear", "doll", "train", "ball", "robot"], ["like / likes"], "Командная игра для печати: 4 миссии, карточки, ответы и сертификат. Присылает Telegram-бот, бесплатно.", { type: "worksheet", url: "christmas-mission.html", source: "Страница материала" }),
    ex("christmas-adventure", "Christmas Adventure", [3, 4], null, ["Christmas", "Новый год и Рождество"], [], ["there is / there are", "like / likes"], "Игра-бродилка для печати: поле на 20 клеток. Присылает Telegram-бот, бесплатно.", { type: "worksheet", url: "christmas-adventure.html", source: "Страница материала" }),
    /* чтение: класс на сайте не указан */
    ex("word-wheel-closed-syllable", "Колесо слов: закрытый слог", [], [5, 15], ["Чтение", "Закрытый слог"], ["cat", "pen", "pig", "dog", "sun"], [], "Крути колесо и читай вслух все слова, которые выпали."),
    ex("word-wheel-open-syllable", "Колесо слов: открытый слог", [], [5, 15], ["Чтение", "Открытый слог"], ["cake", "he", "kite", "home", "cube"], [], "Крути колесо и читай вслух все слова, которые выпали."),
    ex("word-wheel-letter-teams", "Колесо слов: буквосочетания", [], [5, 15], ["Чтение", "Буквосочетания"], ["ship", "lunch", "moon", "train", "farm"], [], "Крути колесо и читай вслух все слова, которые выпали."),
    /* интерактивные задания */
    ex("dragon-race", "Dragon Race", G, [10, 15], ["Повторение"], ["cat", "dog", "bird", "fish", "frog", "horse", "rabbit", "mouse", "elephant", "apple", "orange", "banana", "kitchen", "bathroom"], ["предлоги места", "have got", "can / can’t", "a / an", "Present Continuous", "irregular plurals"], "Бросай кубик, отвечай на вопросы и веди дракончика к башне. Можно играть одному или вдвоём."),
    ex("guess-who", "Guess Who!", G, [15, 15], ["Внешность"], ["fair hair", "dark hair", "long hair", "hat", "ball", "book", "teddy bear"], ["have got"], "Дракончик кого-то загадал. Читай подсказки, закрывай карточки и угадай, кто это."),
    ex("word-train", "The Word Train", G, [10, 15], ["Порядок слов"], DO, ["Present Continuous"], "Прицепи вагоны со словами по порядку и отправь поезд в путь."),
    ex("pop-the-balloons", "Pop the Balloons!", G, [5, 10], ["Повторение"], ["cat", "dog", "bird", "frog", "horse", "mouse", "rabbit", "elephant", "apple", "banana", "orange", "carrot", "cake", "biscuit", "sandwich", "hat", "coat", "jeans", "shoes", "socks", "skirt", "shorts", "ball", "train", "doll", "teddy bear", "toy soldier", ...FAM, "kitchen", "bedroom", "bathroom", "living room"], ["irregular plurals", "Present Continuous", "Present Simple"], "Лови шарики: лопни только те, на которых нужные слова."),
    ex("dress-up-the-monster", "Dress up the monster!", G, [5, 5], ["Clothes & Colours", "Одежда", "Цвета"], [...WEAR, ...COL], [], "Одень монстрика Мило и выбери цвет каждой вещи."),
    ex("whats-in-the-room", "What’s in the room?", G, [5, 5], ["Мебель"], [...FUR, "cat"], ["there is / there are", "предлоги места"], "Рассмотри комнату, посчитай мебель и расставь её по описанию."),
    ex("where-is-grandma", "Where is grandma?", G, [10, 10], ["Комнаты"], ["kitchen", "living room", "bedroom", "bathroom", "garden"], ["Where is…?", "to be"], "Посели семью в доме: выбери комнату для каждого и скажи, кто где."),
    ex("this-or-that", "This or that?", G, [10, 10], ["Игрушки"], ["ball", "train", "doll", "teddy bear", "toy soldier", "book", "radio"], ["this / that / these / those"], "Помоги дракончику собрать игрушки: одни лежат рядом, другие далеко."),
    ex("my-family", "My family", G, [5, 5], ["Family", "Семья"], FAM, ["This is my…"], "Познакомься с семьёй, узнай каждого и собери фразы."),
    ex("family-photo", "Family Photo", G, [5, 5], ["Family", "Семья"], [...FAM, "grandparents"], ["to be"], "Напиши своё имя, выбери am, is или are и собери всю семью на одном фото."),
    ex("can-you-save-the-day", "Can You Save the Day?", G, [5, 5], ["Животные"], ["run", "jump", "swim", "fly", "sing", "dance", "frog", "bird", "fish", "dog", "rabbit"], ["can / can’t"], "Собери команду зверят: кто переплывёт реку, кто взлетит, а кто споёт?"),
    ex("shopping-basket", "Shopping Basket", G, [5, 5], ["Еда"], ["apple", "banana", "orange", "carrot", "cake", "biscuit", "sandwich"], ["plurals", "numbers"], "Прочитай список, собери полную корзину продуктов и посчитай их вместе с кассой."),
    ex("guess-the-animal", "Guess the Animal", G, [6, 6], ["Животные"], ["big", "small", "long", "short", "ears", "eyes", "nose", "mouth", "legs", "tail"], ["have got"], "Кто спрятался в кусте? Прочитай подсказки, угадай животное и расскажи о нём."),
    ex("is-it-a-cat", "Is it a cat?", G, [10, 10], ["Вопросы с to be"], ["cat", "train", "teddy bear", "socks", "book", "happy", "sad"], ["to be"], "Задай вопрос, открой волшебную дверь и ответь, кто за ней."),
    ex("whats-the-weather-like", "What’s the weather like?", G, [7, 7], ["Погода"], ["sunny", "raining", "windy", "cold", "hot", ...WEAR], ["I’m wearing"], "Узнай погоду за окном и одень Мило на прогулку."),
    ex("dragon-cafe", "Dragon Café", [3], [6, 6], ["Еда"], ["cake", "cheese", "jelly", "carrot", "potato", "rice", "ice cream", "chicken", "biscuit", "egg", "milk", "pasta"], ["like / likes", "Present Simple"], "Прочитай, что любит гость, и принеси только это."),
    ex("my-busy-week", "My Busy Week", [3], [8, 8], ["Дни недели"], ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "play football", "ride a bike", "fly a kite", "paint a picture", "listen to music", "watch TV", "visit friends"], ["Present Simple"], "Составь неделю Мило: прочитай, что он делает, и поставь картинку на нужный день."),
    ex("what-are-they-doing", "What are they doing?", G, [10, 10], ["Занятия"], [...DO, "climb a tree"], ["Present Continuous"], "Прояви фотографии в парке и скажи, кто что делает."),
    ex("whats-the-time", "What’s the time?", G, [10, 10], ["Распорядок дня"], ["get up", "have breakfast", "go to school", "have lunch", "come home", "watch TV", "have supper", "go to bed"], ["telling the time", "Present Simple"], "Поставь стрелки на часах и расскажи, как проходит день девочки."),
    ...[["colours", "Colour", "Цвета", COL], ["family", "Family", "Семья", FAM], ["furniture", "Furniture", "Мебель", FUR]].map(([k, n, t, w]) => ex("cards-" + k, n + " cards", G, [5, 5], [t], w, [], "Соедини картинку и слово, найди пары и угадай, какой карточки не хватает.")),
    ...[["food", "Food", "Еда", ["apple", "banana", "orange", "carrot", "cake", "biscuit", "sandwich"]], ["clothes", "Clothes", "Одежда", ["hat", "coat", "jeans", "shoes", "socks", "skirt", "shorts"]], ["family", "Family", "Семья", FAM], ["furniture", "Furniture", "Мебель", FUR]].map(([k, n, t, w]) => ex("anagrams-" + k, n + " anagrams", G, [3, 3], [t], w, [], "Посмотри на картинку и собери слово из перепутанных букв."))
  ];
})(globalThis);
