/* Проходной урок: что даём на каждой подтеме банка заданий (bank/k2–k4.js).
   can — цели урока «Ты научишься…»; words — новые слова: «слово@картинка=значение» (картинка — путь в igry/img или {знак банка});
   gram — карточки теории из urok/grammar.js; rev — грамматика не новая, только повторяем; ex — примеры к теории «фраза@картинка»;
   talk — разговор в парах: [что делать, реплики…]; v — номера упражнений банка на слова (остальные — на грамматику).
   Все английские слова — только из этой и прошлых подтем (проверка: node igry/gen/urok-check.js). */
var UROK = {}; (function () { const U = (id, o) => { UROK[id] = o; };

/* ---------- 2 класс ---------- */
U("2-0-1", { can: ["здороваться и прощаться", "называть своё имя и спрашивать имя друга", "спрашивать, как дела, и отвечать"],
  words: "hello=привет, goodbye=до свидания, yes=да, no=нет, name=имя", gram: ["hello"],
  ex: ["Hello! I’m Ann.@who/ann", "My name is Tom.@who/tom", "What’s your name?", "How are you? — I’m fine, thank you."],
  talk: ["Поздоровайся с соседом по парте и узнай, как его зовут.", "Hello! What’s your name?", "Hello! My name is Max. How are you?", "I’m fine, thank you."], v: "" });
U("2-0-2", { can: ["узнавать большие и маленькие буквы", "слышать первый звук в слове", "читать sh, ch и th"], abc: true,
  words: "apple@food/apple, bed@3d/bed, cat@animals/cat, dog@animals/dog, fish@animals/fish, frog@animals/frog, horse@animals/horse, chick@animals/chick", gram: ["letters"],
  ex: ["fish@animals/fish", "chick@animals/chick", "this, that"],
  talk: ["Называйте с другом буквы алфавита по очереди: ты — A, друг — B, ты — C…", "A… C… E…", "B… D… F…"], v: "" });
U("2-0-3", { can: ["называть членов семьи", "знакомить друга со своей семьёй"],
  words: "mummy@family/mummy, daddy@family/daddy, sister@family/sister, brother@family/brother, grandma@family/grandma, grandpa@family/grandpa, friend=друг", gram: ["thisis"],
  ex: ["This is my mummy.@family/mummy", "This is my brother.@family/brother", "This is my friend Tom.@who/tom"],
  talk: ["Нарисуй свою семью. Покажи рисунок другу и познакомь его с каждым.", "This is my mummy. This is my sister.", "Hello!"], v: "12" });
U("2-1-1", { can: ["называть комнаты в доме", "говорить, что это за комната"],
  words: "house@week/house, bedroom@rooms/bedroom, kitchen@rooms/kitchen, bathroom@rooms/bathroom, living room@rooms/living, garden@rooms/garden, room=комната, home=дом (где ты живёшь)", gram: ["itsa"],
  ex: ["It’s a kitchen.@rooms/kitchen", "It’s a bathroom.@rooms/bathroom", "This is my house.@week/house"],
  talk: ["Нарисуй свой дом. Покажи другу комнаты и назови их.", "This is my house.", "Look! It’s a kitchen. It’s a bedroom."], v: "124" });
U("2-1-2", { can: ["называть мебель", "спрашивать «Что это?» и отвечать"],
  words: "bed@3d/bed, chair@3d/chair, table@3d/table, desk@3d/desk, radio@toys/radio, window=окно, door=дверь", gram: ["itsa"],
  ex: ["What’s this? — It’s a chair.@3d/chair", "What’s this? — It’s a desk.@3d/desk", "Is it a door? — No. It’s a window."],
  talk: ["Покажи на предмет в классе. Друг называет его.", "What’s this?", "It’s a door."], v: "12" });
U("2-1-3", { can: ["говорить, где находится вещь: in, on, under", "спрашивать «Где…?»"],
  words: "in@{chick@in@box}=в, внутри, on@{cat@on@table}=на, under@{cat@under@bed}=под", gram: ["where"],
  ex: ["Where’s the cat? — It’s under the bed.@{cat@under@bed}", "The lamp is on the desk.@{lamp@on@desk}", "Where’s the chick? — It’s in the box.@{chick@in@box}"],
  talk: ["Задумай, где спрятался кот: in, on или under. Друг угадывает.", "Where’s the cat? Is it under the bed?", "No! It’s on the chair."], v: "12" });
U("2-2-1", { can: ["считать до десяти", "спрашивать, сколько лет, и отвечать", "поздравлять с днём рождения"],
  words: "one=1, two=2, three=3, four=4, five=5, six=6, seven=7, eight=8, nine=9, ten=10, birthday@food/bday=день рождения, cake@food/cake, party@rooms/party, present@memo/present, candle=свеча", gram: ["howold"],
  ex: ["How old are you? — I’m seven.", "I’m eight today.@food/bday", "Happy birthday!@food/cake"],
  talk: ["Спроси трёх одноклассников, сколько им лет.", "How old are you?", "I’m eight. How old are you?", "I’m seven."], v: "123" });
U("2-2-2", { can: ["говорить, какое у тебя настроение", "правильно говорить am, is, are"],
  words: "happy@feel/happy=весёлый, радостный, sad@feel/sad=грустный", gram: ["be"], over: { be: { rule: ["С I — am: I am happy.", "С he, she, it и с одним человеком — is: He is sad.", "С you — are: You are happy."], form: ["[I] {am} happy.", "[He / She] {is} sad.", "[You] {are} happy."] } },
  ex: ["I am happy.", "Mummy is sad.@family/mummy", "Are you happy? — Yes!"],
  talk: ["Покажи лицом настроение. Друг угадывает.", "Are you happy?", "No, I’m sad."], v: "1" });
U("2-2-3", { can: ["называть еду", "говорить, что нравится и что не нравится", "вежливо просить: please, thank you"],
  words: "apple@food/apple, banana@food/banana, biscuit@food/biscuit, sandwich@food/sandwich, burger=бургер, chips=картошка фри, chocolate=шоколад", gram: ["like"],
  ex: ["I like bananas.@food/banana", "I don’t like chips.", "A sandwich, please. — Thank you!@food/sandwich"],
  talk: ["Скажи другу, что ты любишь и что нет. Друг отвечает про себя.", "I like apples. I don’t like chips.", "I like chips! I don’t like bananas."], v: "1" });
U("2-3-1", { can: ["называть животных", "спрашивать «Что это?» и угадывать"],
  words: "cat@animals/cat, dog@animals/dog, bird@animals/bird, fish@animals/fish, rabbit@animals/rabbit, mouse@animals/mouse, horse@animals/horse, frog@animals/frog", gram: ["itsa"], rev: true,
  ex: ["What’s this? — It’s a frog.@animals/frog", "It’s a rabbit.@animals/rabbit", "Is it a cat? — No. It’s a dog.@animals/dog"],
  talk: ["Изобрази животное жестами. Друг угадывает.", "Is it a rabbit?", "No. It’s a frog!"], v: "123" });
U("2-3-2", { can: ["называть части тела", "описывать животное: big, small, long, short"],
  words: "eyes=глаза, ears=уши, nose=нос, mouth=рот, legs=ноги, tail=хвост, big@animals/elephant=большой, small@animals/mouse=маленький, long=длинный, short=короткий", gram: ["adj"], over: { adj: { rule: ["Слово-признак (какой?) стоит перед предметом: a big dog.", "Или после is / are: The dog is big. My ears are long."], form: ["a {big} [dog]", "a {small} [cat]", "[The dog] is {big}."], tip: ["a dog big", "a big dog"] } },
  ex: ["It’s big.@animals/elephant", "It’s small.@animals/mouse", "My ears are long.@animals/rabbit"],
  talk: ["Опиши животное. Друг угадывает, кто это.", "It’s big. The ears are big. The nose is long.", "It’s an elephant!"], v: "123" });
U("2-3-3", { can: ["говорить, что умеют животные и ты сам", "спрашивать «Can you…?» и отвечать"],
  words: "run@fable/run=бегать, jump@fable/jump=прыгать, swim@doing/swimming=плавать, dance@fable/dance=танцевать, fly=летать, sing=петь", gram: ["can"],
  ex: ["A fish can swim.@animals/fish", "A fish can’t run.", "Can a frog jump? — Yes, it can.@animals/frog", "Can a horse fly? — No, it can’t.@animals/horse"],
  talk: ["Спроси друга, что он умеет.", "Can you swim?", "Yes, I can. Can you dance?", "No, I can’t."], v: "" });
U("2-4-1", { can: ["называть игрушки", "рассказывать о своей игрушке"],
  words: "doll@toys/doll, ball@toys/ball, teddy bear@toys/teddy, kite@week/kite, train@toys/train, car=машинка, robot=робот, toy=игрушка", gram: ["itsa"], rev: true,
  ex: ["This is my teddy bear.@toys/teddy", "What’s this? — It’s a kite.@week/kite", "It’s a ball.@toys/ball"],
  talk: ["Нарисуй любимую игрушку. Друг спрашивает, что это.", "What’s this?", "It’s my robot. This is my robot."], v: "1234" });
U("2-4-2", { can: ["называть цвета", "описывать игрушку: размер и цвет"],
  words: "red@{#D9392F}, blue@{#2F6FD9}, green@{#3E9B4F}, yellow@{#F2C230}, white@{#FFFFFF}, black@{#222222}, brown@{#8B5A2B}, pink@{#F29BC0}, old=старый, new=новый", gram: ["adj"],
  ex: ["It’s a big red ball.", "My robot is new.", "It’s a small blue bird."],
  talk: ["Опиши игрушку: какая она и какого цвета. Друг угадывает.", "It’s small. It’s brown.", "It’s a teddy bear!"], v: "12" });
U("2-4-3", { can: ["говорить, где игрушки", "говорить про одну вещь и про много: a doll — dolls"],
  words: "", gram: ["plural", "where"],
  ex: ["a doll — two dolls", "a ball — three balls", "Where’s the doll? — It’s in the box.@{doll@in@box}", "Where are my toys? — They’re in the toy box."],
  talk: ["Спрячь в комнате на рисунке две игрушки. Друг спрашивает, где они.", "Where are the cars?", "They’re under the table."], v: "1" });
U("2-5-1", { can: ["называть погоду и времена года", "спрашивать, какая погода, и отвечать"],
  words: "sunny@weather/sunny=солнечно, rainy@weather/raining=дождливо, windy@weather/windy=ветрено, cloudy@3d/cloud=облачно, hot@weather/hot=жарко, cold@weather/cold=холодно, summer=лето, winter=зима, spring=весна, autumn=осень", gram: ["weather"],
  ex: ["What’s the weather like? — It’s sunny.@weather/sunny", "It’s windy and cold.@weather/windy", "It’s hot in summer.@weather/hot"],
  talk: ["Посмотри в окно. Спроси друга, какая сегодня погода.", "What’s the weather like today?", "It’s cloudy and cold."], v: "123" });
U("2-5-2", { can: ["называть одежду", "говорить, что на тебе надето"],
  words: "coat@clothes/coat, hat@clothes/hat, shoes@clothes/shoes, T-shirt@items/shirt_white, jacket@items/jacket_blue, jeans@clothes/jeans, shorts@clothes/shorts, skirt@clothes/skirt, socks@clothes/socks, dress=платье", gram: ["wearing"],
  ex: ["I’m wearing a coat.@clothes/coat", "She’s wearing a pink skirt.@items/skirt_pink", "He’s wearing white shoes.@items/shoes_white"],
  talk: ["Расскажи, что на тебе надето сегодня. Потом друг расскажет о себе.", "I’m wearing blue jeans and a white T-shirt.", "I’m wearing a skirt."], v: "123" });
U("2-5-3", { can: ["рассказывать о каникулах", "говорить, что любишь и что умеешь"],
  words: "holiday=каникулы, sea@memo/sea=море, boat=лодка, flowers=цветы, music@doing/music=музыка, sail=плавать под парусом", gram: ["like", "can"], rev: true,
  ex: ["I like my summer holidays.", "I can swim in the sea.@memo/sea", "I like music.@doing/music"],
  talk: ["Расскажи другу, что ты любишь делать летом.", "I like the sea. I can swim.", "I can sail!"], v: "12" });

/* ---------- 3 класс ---------- */
U("3-0-1", { can: ["вспомнить слова 2 класса", "считать до двадцати", "рассказывать о себе с am, is, are"],
  words: "school bag@school/bag, pen@school/pen, pencil@school/pencil, book@school/book, ruler@school/ruler, eleven=11, twelve=12, thirteen=13, fourteen=14, fifteen=15, sixteen=16, seventeen=17, eighteen=18, nineteen=19, twenty=20", gram: ["be"], rev: true, known: "school bag, pen, pencil, book, ruler",
  ex: ["My school bag is red.@school/bag", "The pencils are in the bag.", "I am nine."],
  talk: ["Расскажи о себе: имя, возраст, любимый цвет.", "Hello! My name is Ann. I’m nine.", "My favourite colour is blue."], v: "13" });
U("3-1-1", { can: ["называть школьные вещи", "понимать команды учителя и давать команды"],
  words: "rubber@school/rubber=ластик, pencil case@school/case=пенал, open@school/openbag=открой, close=закрой, stand up=встань, sit down=сядь", gram: ["imper"],
  ex: ["Open your book, please.@school/book", "Close your pencil case.@school/case", "Stand up, please.", "Don’t be late!"],
  talk: ["Играем в учителя: дай другу три команды. Он выполняет, потом меняетесь.", "Stand up! Open your book!", "Sit down, please."], v: "12" });
U("3-1-2", { can: ["называть школьные предметы", "говорить, какие уроки у тебя сегодня", "рассказывать о любимом предмете"],
  words: "English@subj/english, Maths@subj/maths, Geography@subj/geography, PE@subj/pe, History@subj/history, Science@subj/science, Art@subj/art, Music@subj/music", gram: ["have"],
  ex: ["We have Maths today.@subj/maths", "I don’t have Art today.", "My favourite subject is Science.@subj/science"],
  talk: ["Узнай у друга его любимый предмет.", "What’s your favourite subject?", "My favourite subject is PE. And you?"], v: "13" });
U("3-1-3", { can: ["рассказывать о своей школе", "понимать слова про школьную жизнь"],
  words: "primary school=начальная школа, uniform=школьная форма, library=библиотека, lesson@school/class=урок, break=перемена, parents=родители", gram: ["have", "imper"], rev: true,
  ex: ["We have a big library.", "Children have lunch at school.", "Don’t run in the library!"],
  talk: ["Расскажи другу о своей школе.", "My school is big. We have a library.", "We have a uniform. It’s blue."], v: "12" });
U("3-2-1", { can: ["называть родственников", "говорить, чей это родственник: his, her, our, their"],
  words: "aunt=тётя, uncle=дядя, cousin=двоюродный брат, двоюродная сестра, family tree=семейное дерево", gram: ["poss"],
  ex: ["This is Tom and his sister.", "This is Ann and her cousin.", "This is our family tree.", "Their house is big."],
  talk: ["Расскажи о родственниках: кто это и как зовут.", "This is my aunt. Her name is Rose.", "This is my uncle. His name is Paul."], v: "1" });
U("3-2-2", { can: ["спрашивать «Who’s this?» и отвечать", "описывать семью с is и are"],
  words: "little=маленький, младший, tall=высокий, baby=малыш, photo@memo/photo=фотография, very=очень", gram: ["be"], rev: true,
  ex: ["Who’s this? — This is my little cousin.", "My parents are happy.", "Their family is very big."],
  talk: ["Покажи фото или рисунок семьи. Друг спрашивает, кто это.", "Who’s this?", "This is my little brother. He’s very happy."], v: "" });
U("3-3-1", { can: ["называть еду и напитки", "спрашивать «Do you like…?» и отвечать"],
  words: "chicken@cafe/chicken, jelly@cafe/jelly, ice cream@cafe/icecream, cheese@cafe/cheese, water=вода, lemonade=лимонад, pizza=пицца, eggs=яйца", gram: ["like"],
  ex: ["I like chicken.@cafe/chicken", "Do you like jelly? — Yes, I do.@cafe/jelly", "Do you like cheese? — No, I don’t.@cafe/cheese"],
  talk: ["Спроси друга про три блюда: нравятся или нет.", "Do you like pizza?", "Yes, I do! Do you like eggs?", "No, I don’t."], v: "12" });
U("3-3-2", { can: ["говорить, что у тебя есть: have got", "употреблять some и any"],
  words: "lunch box=ланч-бокс, коробка с обедом", gram: ["someany", "havegot"], over: { havegot: { rule: ["I’ve got = I have got — «у меня есть».", "Нет: I haven’t got.", "Вопрос: Have you got…? — Yes, I have. / No, I haven’t."], form: ["[I] {have got} some biscuits.", "[We] {haven’t got} any milk.", "{Have} [you] {got} any cheese?"], ask: { q: "Как спросить «У тебя есть сыр?»", o: ["Have you got any cheese?", "You have got any cheese?"] }, tip: ["I got a dog.", "I’ve got a dog."] } },
  ex: ["I’ve got some biscuits.@food/biscuit", "Have you got any cheese?", "We haven’t got any milk."],
  talk: ["Придумай, что лежит в твоём ланч-боксе. Друг спрашивает.", "Have you got any biscuits?", "No, I haven’t. I’ve got some apples and a sandwich."], v: "" });
U("3-3-3", { can: ["рассказывать, что любят другие люди", "спрашивать «Does he like…?» и отвечать"],
  words: "", gram: ["likes"],
  ex: ["My dad likes potatoes.@cafe/potatoes", "She doesn’t like milk.", "Does he like chicken? — Yes, he does."],
  talk: ["Расскажи, что любит кто-то из твоей семьи. Друг задаёт вопрос.", "My sister likes ice cream. She doesn’t like eggs.", "Does she like jelly?"], v: "" });
U("3-4-1", { can: ["называть игрушки", "показывать: this — рядом, that — далеко"],
  words: "toy soldier@toys/soldier=оловянный солдатик, elephant@animals/elephant, tea set=чайный сервиз, plane=самолёт", gram: ["thisthat"],
  ex: ["This is my ball.@toys/ball", "That is my kite.@week/kite", "Is this your doll?@toys/doll"],
  talk: ["Покажи на вещь рядом и на вещь вдалеке. Назови их.", "This is my pen. That is a door.", "Is this your ruler?"], v: "23" });
U("3-4-2", { can: ["показывать много вещей: these, those", "выбирать a или an"],
  words: "lamp@3d/lamp=лампа, sofa@3d/sofa=диван, armchair=кресло, umbrella=зонтик, orange@food/orange, egg=яйцо", gram: ["these"],
  ex: ["These are my books.@toys/book", "Those are lamps.", "an egg, an orange, a lamp"],
  talk: ["Показывай на вещи в классе — рядом и далеко.", "These are my books.", "Those are chairs."], v: "" });
U("3-4-3", { can: ["спрашивать, чья это вещь", "отвечать: It’s Tom’s"],
  words: "", gram: ["whose"],
  ex: ["Whose hat is this? — It’s Tom’s.", "It’s my sister’s doll.", "These are Tom’s books."],
  talk: ["Положите на парту по одной вещи. Спрашивай, чья вещь.", "Whose ruler is this?", "It’s Ann’s."], v: "" });
U("3-5-1", { can: ["называть домашних животных", "считать от 20 до 50"],
  words: "cow=корова, sheep=овца, goat=коза, parrot=попугай, spider=паук, tortoise@zoo/tortoise=черепаха, pet=домашний питомец, thirty=30, forty=40, fifty=50", gram: ["numbers"],
  ex: ["twenty-one", "thirty-five", "How many cows? — Forty."],
  talk: ["Загадай число от 20 до 50. Друг угадывает.", "Is it thirty?", "No! It’s forty-two."], v: "3" });
U("3-5-2", { can: ["называть части тела", "описывать животное с have got и has got"],
  words: "head=голова, body=туловище, thin=худой, fat=толстый, funny=смешной", gram: ["havegot"],
  ex: ["My dog has got short legs.@animals/dog", "It hasn’t got a tail.@animals/frog", "Has it got long ears? — Yes, it has.@animals/rabbit"],
  talk: ["Опиши животное. Друг угадывает.", "It has got long ears. It can jump.", "Is it a rabbit?"], v: "" });
U("3-5-3", { can: ["говорить, что умеют животные", "называть особые формы: mice, men, children"],
  words: "climb=лазать, walk=ходить, talk=разговаривать, crawl=ползать", gram: ["can", "irrplural"],
  ex: ["A spider can crawl.", "Children can run and jump.", "one mouse — two mice", "one sheep — three sheep"],
  talk: ["Спроси друга, что умеют животные.", "Can a sheep climb?", "No, it can’t. It can walk."], v: "" });
U("3-6-1", { can: ["называть комнаты и части дома", "рассказывать, что есть в доме: There is / There are"],
  words: "bath=ванна, upstairs=наверху, downstairs=внизу, flat=квартира", gram: ["thereis"],
  ex: ["There is a garden.@rooms/garden", "There are three bedrooms upstairs.", "Is there a bath in the bathroom?@rooms/bathroom"],
  talk: ["Расскажи другу о своём доме или квартире.", "There is a big kitchen. There are two bedrooms.", "Is there a garden?"], v: "3" });
U("3-6-2", { can: ["называть мебель и вещи на кухне", "говорить, где они: behind, next to"],
  words: "cupboard=шкаф, fridge=холодильник, mirror=зеркало, cooker=плита, sink=раковина, behind@{cat@behind@sofa}=за, позади, next to@{lamp@next@bed}=рядом с", gram: ["prep"],
  ex: ["The cat is behind the sofa.@{cat@behind@sofa}", "The lamp is next to the bed.@{lamp@next@bed}", "The fridge is next to the cooker."],
  talk: ["Опиши, где что стоит у тебя на кухне.", "The fridge is next to the cooker.", "Where is the mirror?"], v: "2" });
U("3-6-3", { can: ["описывать свою комнату", "говорить про много вещей: shelves, glasses"],
  words: "", gram: ["plural2", "thereis"],
  ex: ["There are two shelves in my room.", "There are three glasses on the table.", "There is a lamp next to the bed.@{lamp@next@bed}"],
  talk: ["Опиши свою комнату: что там есть и где.", "There is a bed next to the window. There are two shelves.", "Is there a lamp?"], v: "" });
U("3-7-1", { can: ["называть хобби", "говорить, что ты делаешь сейчас: I’m …-ing"],
  words: "play the piano@doing/piano, paint a picture@doing/painting, fly a kite@doing/kite, ride a bike@doing/bike, watch TV@day/tv, make a sandcastle@doing/sandcastle, play basketball@doing/basketball", gram: ["pcont"],
  ex: ["I’m playing the piano.@doing/piano", "I’m riding a bike.@doing/bike", "I’m not sleeping."],
  talk: ["Изобрази действие. Друг угадывает.", "You’re riding a bike!", "Yes!"], v: "1" });
U("3-7-2", { can: ["рассказывать, что происходит сейчас", "спрашивать «What are you doing?»"],
  words: "", gram: ["pcont"],
  ex: ["What are you doing? — I’m reading.@doing/reading_g", "He’s climbing a tree.@doing/tree", "They aren’t sleeping."],
  talk: ["Посмотрите на картинку в учебнике. Спрашивайте по очереди, кто что делает.", "What is Tom doing?", "He’s reading a book."], v: "" });
U("3-7-3", { can: ["задавать вопросы про сейчас: Is he…? Are they…?", "давать короткие ответы: Yes, he is."],
  words: "", gram: ["pcont"], rev: true,
  ex: ["Is he riding a bike? — Yes, he is.", "Are they having lunch? — No, they aren’t.", "What is your dad doing?"],
  talk: ["«Позвони» другу и спроси, что он делает.", "Hello! What are you doing?", "I’m watching TV. And you?"], v: "" });
U("3-8-1", { can: ["называть дни недели", "рассказывать, что делаешь в разные дни"],
  words: "Monday=понедельник, Tuesday=вторник, Wednesday=среда, Thursday=четверг, Friday=пятница, Saturday=суббота, Sunday=воскресенье, get up@day/getup=вставать, have breakfast@day/breakfast=завтракать, go to school@day/school=идти в школу, go to bed@day/bed=ложиться спать", gram: ["psimple"],
  ex: ["I go to school on Monday.@day/school", "We play football on Friday.@doing/football", "I don’t go to school on Sunday."],
  talk: ["Расскажи другу, что ты делаешь в субботу.", "On Saturday I play football.", "I visit my grandma on Saturday."], v: "123" });
U("3-8-2", { can: ["спрашивать и говорить время", "говорить, когда ты что делаешь: at, in"],
  words: "morning=утро, afternoon=день (после обеда), evening=вечер, night=ночь, o’clock@{clock:7}=ровно (о часах)", gram: ["time"],
  ex: ["What time is it? — It’s seven o’clock.@{clock:7}", "I have lunch at one o’clock.@day/lunch", "I watch TV in the evening.@day/tv"],
  talk: ["Нарисуй часы. Друг спрашивает, который час.", "What time is it?", "It’s three o’clock."], v: "13" });
U("3-8-3", { can: ["рассказывать о дне другого человека", "задавать вопросы с does"],
  words: "", gram: ["ps3"],
  ex: ["He gets up at seven o’clock.@day/getup", "She goes to school.", "Tom watches TV in the evening.", "Does she play the piano? — Yes, she does."],
  talk: ["Расскажи о дне мамы или друга. Друг задаёт вопрос.", "My mum gets up at seven o’clock. She has breakfast.", "Does she go to work?"], v: "" });

/* ---------- 4 класс ---------- */
U("4-0-1", { can: ["рассказывать о себе", "задавать вопросы с to be, have got и can"],
  words: "", gram: ["be", "havegot", "can"], rev: true,
  ex: ["How old is your sister?", "Have you got any pets?", "Can your brother ride a bike?"],
  talk: ["Возьми у друга «интервью».", "What’s your name? How old are you?", "Have you got a pet? Can you swim?"], v: "2" });
U("4-1-1", { can: ["описывать внешность человека", "спрашивать «What does he look like?»"],
  words: "tall=высокий, short=невысокий, slim=стройный, plump=полный, fair hair=светлые волосы, dark hair=тёмные волосы", gram: ["looks"],
  ex: ["What does he look like? — He’s tall and slim.", "She’s got long dark hair.", "My aunt has got green eyes."],
  talk: ["Опиши одноклассника. Друг угадывает, кто это.", "She’s tall. She’s got long fair hair and blue eyes.", "Is it Ann?"], v: "12" });
U("4-1-2", { can: ["описывать характер", "различать «Какой он?» и «Как он выглядит?»"],
  words: "kind=добрый, funny=весёлый, смешной, friendly=дружелюбный, clever=умный, best friend=лучший друг", gram: ["likewhat"],
  ex: ["What’s your best friend like? — She’s very kind.", "My brother is very funny.", "Is your aunt friendly?"],
  talk: ["Расскажи о лучшем друге: какой он и как выглядит.", "What’s your best friend like?", "He’s kind and funny. He’s got dark hair."], v: "13" });
U("4-1-3", { can: ["называть личные вещи", "говорить, где вещи и что люди делают сейчас"],
  words: "camera@trip/camera=фотоаппарат, watch=наручные часы, guitar=гитара, mobile phone=мобильный телефон, keys=ключи, gloves=перчатки, ski=кататься на лыжах, skate=кататься на коньках, violin=скрипка", gram: ["pcont", "prep"], rev: true,
  ex: ["My keys are on the table.", "He’s playing the guitar.", "She’s skating now."],
  talk: ["Спроси, где вещи друга и что он умеет.", "Where’s your mobile phone?", "It’s in my bag. Can you ski?"], v: "1" });
U("4-2-1", { can: ["называть здания в городе", "объяснять, где здание: opposite, between, behind"],
  words: "hospital@town/hospital, station@town/station, café@town/cafe, baker’s@town/bakers, greengrocer’s@town/greengrocers, post office@town/post, cinema@town/cinema, theatre=театр, garage=гараж, park=парк", gram: ["town"],
  ex: ["Excuse me, where’s the hospital? — It’s next to the station.@town/hospital", "The café is opposite the park.@town/cafe", "The baker’s is between the post office and the cinema.@town/bakers"],
  talk: ["Нарисуйте план улицы. Спрашивайте по очереди, где здание.", "Excuse me, where’s the cinema?", "It’s opposite the café."], v: "1" });
U("4-2-2", { can: ["называть профессии", "рассказывать, что человек должен делать на работе: has to"],
  words: "doctor@jobs/doctor, nurse@jobs/nurse, postman@jobs/postman, baker@jobs/baker, greengrocer@jobs/greengrocer, mechanic@jobs/mechanic, waiter@jobs/waiter, vet@jobs/vet", gram: ["hasto"],
  ex: ["She’s a doctor. She has to help sick people.@jobs/doctor", "A postman has to get up early.@jobs/postman", "What does your mum do? — She’s a nurse.@jobs/nurse"],
  talk: ["Спроси друга о профессии мамы или папы.", "What does your dad do?", "He’s a mechanic. He has to fix cars."], v: "1" });
U("4-2-3", { can: ["говорить время: half past, quarter", "рассказывать, как часто ты что-то делаешь"],
  words: "play sports=заниматься спортом, go shopping=ходить по магазинам, wash the dishes=мыть посуду, clean your room=убирать комнату, half past@{clock:7:30}=половина, quarter past@{clock:7:15}=четверть после, quarter to@{clock:7:45}=без четверти", gram: ["time2", "freq"],
  ex: ["It’s half past seven.@{clock:7:30}", "I always clean my teeth.", "She never goes to bed late.", "How often do you go shopping? — Sometimes."],
  talk: ["Расскажи, как часто ты помогаешь дома.", "How often do you wash the dishes?", "I sometimes wash the dishes. I always clean my room."], v: "12" });
U("4-3-1", { can: ["называть продукты", "различать, что можно посчитать, а что нет"],
  words: "lemon=лимон, beans=фасоль, mango=манго, butter=сливочное масло, coconut=кокос, flour=мука, pineapple=ананас, olive oil=оливковое масло, sugar=сахар, salt=соль, pepper=перец, tomato=помидор", gram: ["count"],
  ex: ["a lemon — two lemons", "some sugar, some flour", "an orange, some butter@food/orange"],
  talk: ["Придумайте вместе рецепт салата.", "We need some tomatoes and an onion.", "And some salt and olive oil!"], v: "23" });
U("4-3-2", { can: ["называть упаковки: bottle, packet, jar…", "спрашивать «Сколько?»: How much, How many"],
  words: "bottle=бутылка, carton=пакет (молока, сока), packet=пачка, bar=плитка, jar=банка (стеклянная), tin=консервная банка, loaf=буханка, kilo=килограмм", gram: ["muchmany"],
  ex: ["How many bottles do we need?", "How much sugar is there?", "We’ve got a lot of apples.@food/apple"],
  talk: ["Составьте список покупок.", "How many cartons of milk do we need?", "Two. And a loaf of bread."], v: "1" });
U("4-3-3", { can: ["делать покупки в магазине", "спрашивать цену: How much is it?"],
  words: "shop=магазин, buy=покупать, price=цена, money=деньги, pound=фунт, pence=пенсы", gram: ["price"],
  ex: ["How much is it? — It’s two pounds.", "How much are they? — They’re fifty pence.", "May I have a bottle of milk, please?"],
  talk: ["Играем в магазин: один — продавец, другой — покупатель.", "May I have a bar of chocolate, please? How much is it?", "It’s one pound."], v: "4" });
U("4-4-1", { can: ["называть животных зоопарка", "рассказывать, где они живут и что едят"],
  words: "giraffe@zoo/giraffe, monkey@zoo/monkey, dolphin@zoo/dolphin, whale@zoo/whale, hippo@zoo/hippo, crocodile@zoo/crocodile, seal=тюлень, lizard=ящерица", gram: ["ps3"], rev: true,
  ex: ["A giraffe eats leaves.@zoo/giraffe", "Dolphins live in the sea.@zoo/dolphin", "Does a hippo eat grass? — Yes, it does.@zoo/hippo"],
  talk: ["Загадай животное и опиши его. Друг угадывает.", "It lives in Africa. It’s got a long neck. It eats leaves.", "It’s a giraffe!"], v: "12" });
U("4-4-2", { can: ["называть месяцы", "различать «обычно» и «сейчас»"],
  words: "January=январь, February=февраль, March=март, April=апрель, May=май, June=июнь, July=июль, August=август, September=сентябрь, October=октябрь, November=ноябрь, December=декабрь", gram: ["simplecont"],
  ex: ["Monkeys climb trees.@zoo/monkey", "Look! The monkey is eating a banana now.", "My birthday is in May."],
  talk: ["Спроси друга, в каком месяце его день рождения.", "When is your birthday?", "It’s in March."], v: "34" });
U("4-4-3", { can: ["сравнивать животных: taller, faster", "говорить о правилах: must, mustn’t"],
  words: "fast=быстрый, slow=медленный, heavy=тяжёлый, feed@rules/feed=кормить, quiet@rules/quiet=тихий, rules=правила", gram: ["compar", "must"],
  ex: ["A giraffe is taller than a monkey.@zoo/giraffe", "A whale is heavier than a dolphin.@zoo/whale", "You mustn’t feed the animals.@rules/feed", "You must be quiet.@rules/quiet"],
  talk: ["Сравни двух животных. Потом придумай правило для зоопарка.", "A lion is faster than a hippo.", "You mustn’t climb into the cages!"], v: "" });
U("4-5-1", { can: ["называть чувства", "спрашивать, почему человек грустный или сердитый"],
  words: "happy@feel/happy, sad@feel/sad, bored@feel/bored=скучно, angry@feel/angry=сердитый, scared@feel/scared=испуганный, tired@feel/tired=уставший, hungry@feel/hungry=голодный, thirsty@feel/thirsty=хочет пить", gram: ["feel"],
  ex: ["I’m tired.@feel/tired", "Why are you angry?@feel/angry", "Are you hungry or thirsty?@feel/thirsty"],
  talk: ["Покажи чувство лицом. Друг спрашивает и угадывает.", "Are you scared?", "No, I’m not. I’m bored!"], v: "13" });
U("4-5-2", { can: ["рассказывать, где ты был вчера", "спрашивать «Where were you?»"],
  words: "yesterday=вчера, last week=на прошлой неделе, last night=вчера вечером, at the cinema@town/cinema=в кино, at the park=в парке", gram: ["was"],
  ex: ["I was at the park yesterday.", "They were at the cinema last night.@town/cinema", "Were you at home? — No, I wasn’t."],
  talk: ["Спроси друга, где он был вчера.", "Where were you yesterday?", "I was at the cinema. Were you at home?"], v: "2" });
U("4-5-3", { can: ["считать по порядку: first, second…", "рассказывать, что было раньше: There was / There were", "называть дату"],
  words: "first=1-й, second=2-й, third=3-й, fourth=4-й, fifth=5-й, sixth=6-й, seventh=7-й, eighth=8-й, ninth=9-й, tenth=10-й, eleventh=11-й, twelfth=12-й", gram: ["therewas"],
  ex: ["There was a park next to my house.", "There were three shops in this street.", "My birthday is on the ninth of May."],
  talk: ["Спроси друга, когда его день рождения.", "When is your birthday?", "It’s on the twelfth of March."], v: "13" });
U("4-6-1", { can: ["называть героев сказок", "рассказывать о прошлом: -ed"],
  words: "hare@fable/start=заяц, tortoise@zoo/tortoise=черепаха, wolf=волк, prince=принц, princess=принцесса, king=король, laugh@fable/laugh=смеяться, shout=кричать, walk=идти, stop=остановиться, want=хотеть", gram: ["ped"],
  ex: ["The hare laughed.@fable/laugh", "The tortoise walked and walked.", "The princess danced.", "The wolf stopped."],
  talk: ["Расскажи, что ты делал вчера. Используй слова с -ed.", "Yesterday I played football and watched TV.", "I cleaned my room."], v: "" });
U("4-6-2", { can: ["рассказывать историю по порядку", "спрашивать о прошлом: Did you…?"],
  words: "first=сначала, then=потом, after that=после этого, finally=наконец", gram: ["did"],
  ex: ["First, they walked to the river.", "Then the hare stopped.@fable/rest", "Did you like the story? — Yes, I did.", "He didn’t open the door."],
  talk: ["Расскажи сказку «Заяц и черепаха» по порядку.", "First, the hare laughed. Then he stopped.", "Finally, the tortoise was the winner!"], v: "" });
U("4-7-1", { can: ["рассказывать о празднике", "употреблять неправильные глаголы: went, saw, ate"],
  words: "New Year=Новый год, concert@memo/concert=концерт, museum@memo/museum=музей, funfair@memo/funfair=парк аттракционов", gram: ["irr"],
  ex: ["We went to a museum.@memo/museum", "I saw a dinosaur!", "I ate a lot of cake.@memo/cake", "Did you have a good time? — Yes, I did."],
  talk: ["Расскажи о празднике, который тебе запомнился.", "Last year I went to a funfair. I ate ice cream.", "Did you have a good time?"], v: "" });
U("4-7-2", { can: ["говорить «самый-самый»: the biggest, the best", "описывать людей: loud, shy, strong"],
  words: "loud=громкий, pretty=красивый, shy=застенчивый, strong=сильный", gram: ["super"],
  ex: ["It was the happiest day!", "He’s the fastest boy in the school.", "What was your best day?"],
  talk: ["Расскажи о своём самом лучшем дне.", "What was your best day?", "My birthday! It was the happiest day."], v: "2" });
U("4-8-1", { can: ["называть страны", "задавать вопросы: who, what, where, when, why, how"],
  words: "Greece=Греция, Italy=Италия, Spain=Испания, Turkey=Турция, Russia=Россия, Poland=Польша, Portugal=Португалия, Mexico=Мексика", gram: ["wh"],
  ex: ["Where did you go last summer?", "When is your birthday?", "Why do you like Italy?", "What’s the weather like in Spain? — It’s hot and sunny."],
  talk: ["Спроси друга, в какую страну он хочет поехать.", "Where do you want to go?", "I want to go to Italy.", "Why?", "It’s hot and sunny!"], v: "3" });
U("4-8-2", { can: ["рассказывать о планах: be going to", "говорить о будущем: will, won’t"],
  words: "go camping@trip/tent=пойти в поход, go to the seaside@memo/sea=поехать на море, go to the mountains=поехать в горы, go to the lake=поехать на озеро, swimsuit@trip/swimsuit=купальник, sunglasses@trip/sunglasses=солнечные очки, boots@trip/boots=ботинки", gram: ["goingto", "will"],
  ex: ["I’m going to go camping.@trip/tent", "We’re going to swim in the lake.", "It will be hot tomorrow.", "I won’t take my boots."],
  talk: ["Расскажи о планах на лето.", "I’m going to go to the seaside. I’ll take my swimsuit.", "We’re going to go to the mountains."], v: "2" });
U("4-8-3", { can: ["планировать поездку", "спрашивать о планах: Where are you going to…?"],
  words: "trip=поездка, ticket=билет, hotel=гостиница, plane=самолёт", gram: ["goingto"], rev: true,
  ex: ["Where are you going to stay? — In a hotel.", "We’re going to travel by train.@toys/train", "Are you going to take a camera?@trip/camera"],
  talk: ["Спланируйте поездку вдвоём.", "Where are you going to go?", "We’re going to go to London by plane."], v: "" });
})();
