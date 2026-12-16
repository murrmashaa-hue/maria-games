/* Мебель и комната — картинки из своего 3D-рендера (gen/scene3d.html). Точка (0,0) у каждого предмета — середина снизу. */
const ROOM_DEFS = `<defs><radialGradient id="glow"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".8"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient></defs>`;
/* рамка картинки: x, y, ширина, высота */
const FRAME = { bed: [-250, -250, 500, 290], sofa: [-220, -230, 440, 270], desk: [-175, -225, 350, 260], table: [-165, -225, 330, 265], chair: [-90, -260, 180, 300], lamp: [-110, -152, 220, 180], cat: [-49, -126, 98, 131] };
/* кошка нарисована в том же стиле, что и звери в Guess the Animal */
const SRC = k => k === "cat" ? "img/animals/cat.webp" : `img/3d/${k}.webp`;
const ART = Object.fromEntries(Object.entries(FRAME).map(([k, [x, y, w, h]]) => [k, `${k === "lamp" ? '<circle cx="0" cy="-96" r="88" fill="url(#glow)"/>' : ""}<image href="${SRC(k)}" x="${x}" y="${y}" width="${w}" height="${h}"/>`]));
const BACK = `<image href="img/3d/room.webp" width="1200" height="760"/>`;
["room", ...Object.keys(FRAME)].forEach(k => { new Image().src = SRC(k); });
const piece = ([type, x, y, flip, s = 1], i) => `<g class="pc" data-t="${type}" transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><g class="pi">${ART[type]}</g></g>`;

/* ---------- комнаты: вопросы записаны рядом с расстановкой, чтобы всегда ей соответствовали ---------- */
const ROOMS = [
  {
    items: [["bed", 240, 640], ["desk", 815, 630], ["lamp", 870, 440], ["chair", 604, 644], ["chair", 1048, 644, 1]],
    is: ["There ___ a bed in the room.", "There ___ a lamp on the desk."], are: ["There ___ two chairs next to the desk.", "There ___ two chairs in the room."],
    where: [["Where is the lamp?", "on the desk", ["on the bed", "next to the bed"], "The lamp is on the desk.", "lamp"], ["Where are the chairs?", "next to the desk", ["on the bed", "under the desk"], "The chairs are next to the desk.", "chair"]],
    count: [["chairs", 2], ["beds", 1], ["lamps", 1]],
    prep: [["The lamp is ___ the desk.", "on", "lamp"], ["The bed is ___ the room.", "in", "bed"], ["The chairs are ___ the desk.", "next to", "chair"]],
    spots: [["The cat is under the desk.", 745, 632], ["The cat is next to the bed.", 500, 662], ["The cat is on the bed.", 250, 520]]
  },
  {
    items: [["sofa", 222, 630], ["table", 770, 650], ["lamp", 770, 456], ["cat", 770, 652], ["chair", 556, 654], ["chair", 988, 654, 1], ["chair", 1116, 654, 1]],
    is: ["There ___ a sofa in the room.", "There ___ a cat under the table."], are: ["There ___ three chairs next to the table.", "There ___ three chairs in the room."],
    where: [["Where is the cat?", "under the table", ["on the table", "next to the sofa"], "The cat is under the table.", "cat"], ["Where are the chairs?", "next to the table", ["on the sofa", "under the table"], "The chairs are next to the table.", "chair"]],
    count: [["chairs", 3], ["sofas", 1], ["tables", 1]],
    prep: [["The cat is ___ the table.", "under", "cat"], ["The sofa is ___ the room.", "in", "sofa"], ["The chairs are ___ the table.", "next to", "chair"]],
    spots: [["The cat is on the sofa.", 270, 540], ["The cat is next to the sofa.", 462, 662], ["The cat is under the table.", 770, 652, 1]]
  },
  {
    items: [["sofa", 214, 630], ["table", 578, 648], ["lamp", 512, 454], ["lamp", 644, 454], ["bed", 964, 640, 1]],
    is: ["There ___ a table in the room.", "There ___ a table next to the sofa."], are: ["There ___ two lamps on the table.", "There ___ two lamps in the room."],
    where: [["Where are the lamps?", "on the table", ["on the sofa", "on the bed"], "The lamps are on the table.", "lamp"], ["Where is the table?", "next to the sofa", ["on the sofa", "under the bed"], "The table is next to the sofa.", "table"]],
    count: [["lamps", 2], ["beds", 1], ["tables", 1]],
    prep: [["The lamps are ___ the table.", "on", "lamp"], ["The sofa is ___ the room.", "in", "sofa"], ["The table is ___ the sofa.", "next to", "table"]]
  }
];
/* ---------- «Собери комнату» ----------
   Пять мест на полу идут подряд, поэтому у каждого предложения «next to» ровно одно верное место. */
const SIZE = { bed: 448, sofa: 396, desk: 312, table: 294, chair: 132 };
const BOX = { bed: "-235 -236 470 262", sofa: "-212 -224 424 248", desk: "-172 -216 344 240", table: "-160 -218 320 246", chair: "-84 -250 168 276", lamp: "-60 -146 120 162", cat: "-58 -132 116 142" };
/* «Собери комнату»: вся мебель — кровать, диван, стул, стол и письменный стол, плюс лампа НА одном столе и кошка ПОД другим.
   Мебель ставим по порядку слева направо (или справа налево), поэтому у каждого описания одно верное место. */
function buildPlan() {
  const [s1, s2] = shuffle(["table", "desk"]), [b1, b2, b3] = shuffle(["bed", "sofa", "chair"]), lampOn = pick([s1, s2]);
  const order = pick([[s1, b1, b2, s2, b3], [b1, s1, b2, s2, b3], [b1, s1, b2, b3, s2]]);
  const mirror = Math.random() < .5, S = .68, Y = 648, places = [], gap = 20;
  let x = (1200 - order.reduce((a, t) => a + SIZE[t] * S, 0) - gap * 4) / 2;
  order.forEach(t => { const w = SIZE[t] * S; places.push({ x: x + w / 2, y: Y, on: "floor", want: t }); x += w + gap; });
  if (mirror) places.forEach(p => { p.x = 1200 - p.x; });
  [s1, s2].forEach(s => {
    const tx = places.find(p => p.want === s).x, h = s === "table" ? 194 : 192;
    places.push({ x: tx, y: Y - h * S, on: "on", base: s, want: s === lampOn ? "lamp" : "" }, { x: tx + (s === "desk" ? -58 * S : 0), y: Y + 2, on: "under", base: s, want: s === lampOn ? "" : "cat" });
  });
  const at = (on, t) => places.find(p => p.on === on && (p.base || p.want) === t);
  const steps = order.flatMap((t, i) => {
    /* первый и третий предмет — «in the room», остальные — «next to» предыдущего */
    const a = [i % 4 && i !== 2 || i === 4 ? { t, p: at("floor", t), text: `There is a ${t} next to the ${order[i - 1]}.` } : { t, p: at("floor", t), any: true, text: `There is a ${t} in the room.` }];
    if (t === s1 || t === s2) a.push(t === lampOn ? { t: "lamp", p: at("on", t), text: `There is a lamp on the ${t}.` } : { t: "cat", p: at("under", t), text: `There is a cat under the ${t}.` });
    return a;
  });
  /* стул поворачиваем сиденьем к столу */
  const c = order.indexOf("chair"), right = [s1, s2].includes(order[c + 1]);
  const item = (t, p) => [t, p.x, p.y, t === "chair" && right === mirror, S];
  return { places, steps, item };
}
/* лампа не бывает под столом, а мебель — на столе: такие места только подсвечиваем ошибкой, но не рисуем */
const fits = (t, p) => p.on === "floor" || t === "cat" || t === "lamp" && p.on === "on";
function roomSvg(items, extra = "") { return `<svg viewBox="0 0 1200 760" role="img" aria-label="Комната с мебелью">${ROOM_DEFS}${BACK}${items.map(piece).join("")}${extra}</svg>`; }
