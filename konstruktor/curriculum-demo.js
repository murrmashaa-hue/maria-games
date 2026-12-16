/* ДЕМО-ПРОГРАММА. Это НЕ полная и НЕ официальная программа 2–3 класса.
   Несколько тем для показа работы конструктора. Ориентир — темы и слова учебников Spotlight 2 и 3
   и статьи сайта. Настоящую программу владелец вносит на странице (раздел «Программа») или заменяет этот файл.
   Поля: id, grade, title, vocabulary, grammar, source, notes. */
(function (root) {
  const t = (id, grade, title, vocabulary, grammar, where, notes) => ({ id, grade, title, vocabulary, grammar, source: "Демо-пример · ориентир: " + where, notes: notes || "" });
  const XMAS = ["Christmas tree", "star", "bauble", "present", "stocking", "bell", "gingerbread", "candy cane"], NY = "статья сайта «Новогодний урок английского во 2–3 классе»";
  root.KU_TOPICS = [
    t("g2-family", 2, "My Family — семья", ["mummy", "daddy", "sister", "brother", "grandma", "grandpa"], ["to be", "This is my…"], "Spotlight 2, вводный модуль", "This is my mummy."),
    t("g2-home", 2, "My Home — дом и мебель", ["bed", "chair", "table", "radio", "kitchen", "living room", "bedroom", "bathroom", "garden"], ["Where is…?"], "Spotlight 2, модуль 1", "Where is Daddy? He is in the kitchen."),
    t("g2-food", 2, "My Birthday — еда и праздник", ["apple", "banana", "sandwich", "cake", "biscuit", "pizza", "ice cream", "milk"], ["plurals"], "Spotlight 2, модуль 2"),
    t("g2-animals", 2, "My Animals — что умеют животные", ["fish", "frog", "bird", "horse", "swim", "jump", "sing", "run", "dance", "fly"], ["can / can’t"], "Spotlight 2, модуль 3", "A fish can swim. It can’t sing."),
    t("g2-toys", 2, "My Toys — игрушки и внешность", ["teddy bear", "toy soldier", "doll", "ball", "nose", "eyes", "mouth", "ears", "hair"], ["have got", "предлоги места"], "Spotlight 2, модуль 4", "She has got a doll."),
    t("g2-holidays", 2, "My Holidays — одежда и погода", ["jacket", "coat", "hat", "shorts", "jeans", "shoes", "skirt", "socks", "sunny", "hot", "windy", "cold", "raining"], ["I’m wearing"], "Spotlight 2, модуль 5", "It’s cold. I’m wearing a coat."),
    t("g2-christmas", 2, "Christmas — новогодний урок", XMAS, ["there is / there are", "предлоги места"], NY, "There is a star on the tree. There are three presents under the tree."),
    t("g3-subjects", 3, "School subjects — школьные предметы", ["Maths", "English", "History", "Geography", "Science", "Art", "Music"], [], "Spotlight 3, модуль 1"),
    t("g3-food", 3, "All the things I like — еда", ["jelly", "cheese", "egg", "chicken", "ice cream", "milk", "cake", "biscuit", "rice", "pasta", "carrot", "potato"], ["like / likes", "some / any"], "Spotlight 3, модуль 3", "He likes cheese. She doesn’t like eggs."),
    t("g3-toys", 3, "Come in and play — игрушки", ["elephant", "train", "doll", "ball", "teddy bear", "toy soldier"], ["this / that / these / those", "a / an", "possessive ’s"], "Spotlight 3, модуль 4", "This is a doll. Those are trains."),
    t("g3-animals", 3, "Furry friends — животные", ["head", "legs", "body", "tail", "ears", "eyes", "nose", "mouth", "big", "small", "long", "short"], ["have got", "can / can’t", "irregular plurals"], "Spotlight 3, модуль 5", "It has got a long tail."),
    t("g3-home", 3, "Home, sweet home — дом и мебель", ["bed", "chair", "desk", "table", "lamp", "sofa", "cupboard", "mirror", "fridge", "kitchen", "bedroom", "bathroom"], ["there is / there are", "предлоги места"], "Spotlight 3, модуль 6", "There is a lamp on the table."),
    t("g3-dayoff", 3, "A day off — занятия", ["play the piano", "ride a bike", "fly a kite", "paint a picture", "listen to music", "watch TV", "swim", "dance"], ["Present Continuous"], "Spotlight 3, модуль 7", "He is riding a bike."),
    t("g3-day", 3, "Day by day — распорядок дня", ["get up", "have breakfast", "go to school", "have lunch", "come home", "have supper", "watch TV", "go to bed"], ["Present Simple", "telling the time"], "Spotlight 3, модуль 8", "She gets up at seven o’clock."),
    t("g3-christmas", 3, "Christmas — новогодний урок", XMAS, ["there is / there are", "предлоги места"], NY, "Are there presents under the tree?")
  ];
})(globalThis);
