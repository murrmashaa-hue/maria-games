/* Форматы упражнений банка. Данные — в k2.js, k3.js, k4.js, k5.js */
var BANK = {};
var C = (t, how, items) => ({ k: "C", t, how, items }), M = (t, how, items) => ({ k: "M", t, how, items }), O = (t, how, items) => ({ k: "O", t, how, items }), S = (t, how, groups) => ({ k: "S", t, how, groups }),
  W = (t, how, items) => ({ k: "W", t, how, items }), L = (t, how, items) => ({ k: "L", t, how, items }), R = (t, text, items) => ({ k: "R", t, how: "Прочитай текст и ответь на вопросы.", text, items }),
  G = (t, how, text, extra) => ({ k: "G", t, how, text, extra: extra || [] }), Q = (t, how, items) => ({ k: "Q", t, how, items }), X = (t, how, items) => ({ k: "X", t, how, items });
