/* Мебель и комната — картинки из своего 3D-рендера (gen/scene3d.html). Точка (0,0) у каждого предмета — середина снизу. */
const ROOM_DEFS = `<defs><radialGradient id="glow"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".8"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient></defs>`;
/* рамка картинки: x, y, ширина, высота */
const FRAME = { bed: [-250, -250, 500, 290], sofa: [-220, -230, 440, 270], desk: [-175, -225, 350, 260], table: [-165, -225, 330, 265], chair: [-90, -260, 180, 300], lamp: [-110, -152, 220, 180] };
const ART = Object.fromEntries(Object.entries(FRAME).map(([k, [x, y, w, h]]) => [k, `${k === "lamp" ? '<circle cx="0" cy="-96" r="88" fill="url(#glow)"/>' : ""}<image href="img/3d/${k}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>`]));
const BACK = `<image href="img/3d/room.webp" width="1200" height="760"/>`;
["room", ...Object.keys(FRAME)].forEach(k => { new Image().src = `img/3d/${k}.webp`; });
const piece = ([type, x, y, flip, s = 1], i) => `<g class="pc" data-t="${type}" transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><g class="pi">${ART[type]}</g></g>`;

/* ---------- комнаты: вопросы записаны рядом с расстановкой, чтобы всегда ей соответствовали ---------- */
const ROOMS = [
  {
    items: [["bed", 240, 640], ["desk", 815, 630], ["lamp", 870, 440], ["chair", 604, 644], ["chair", 1048, 644, 1]],
    is: ["There ___ a bed in the room.", "There ___ a lamp on the desk."], are: ["There ___ two chairs next to the desk.", "There ___ two chairs in the room."],
    where: [["Where is the lamp?", "on the desk", ["under the desk", "next to the bed"], "The lamp is on the desk.", "lamp"], ["Where are the chairs?", "next to the desk", ["on the bed", "under the desk"], "The chairs are next to the desk.", "chair"]],
    count: [["chairs", 2], ["beds", 1], ["lamps", 1]],
    prep: [["The lamp is ___ the desk.", "on", "lamp"], ["The bed is ___ the room.", "in", "bed"], ["The chairs are ___ the desk.", "next to", "chair"]],
    spots: [["The lamp is under the desk.", 745, 626], ["The lamp is next to the bed.", 492, 654], ["The lamp is on the desk.", 870, 440, 1]]
  },
  {
    items: [["sofa", 222, 630], ["lamp", 770, 648], ["table", 770, 650], ["chair", 556, 654], ["chair", 988, 654, 1], ["chair", 1116, 654, 1]],
    is: ["There ___ a sofa in the room.", "There ___ a lamp under the table."], are: ["There ___ three chairs next to the table.", "There ___ three chairs in the room."],
    where: [["Where is the lamp?", "under the table", ["on the table", "next to the sofa"], "The lamp is under the table.", "lamp"], ["Where are the chairs?", "next to the table", ["on the sofa", "under the table"], "The chairs are next to the table.", "chair"]],
    count: [["chairs", 3], ["sofas", 1], ["tables", 1]],
    prep: [["The lamp is ___ the table.", "under", "lamp"], ["The sofa is ___ the room.", "in", "sofa"], ["The chairs are ___ the table.", "next to", "chair"]],
    spots: [["The lamp is on the table.", 770, 456], ["The lamp is next to the sofa.", 458, 654], ["The lamp is under the table.", 770, 648, 1]]
  },
  {
    items: [["sofa", 214, 630], ["table", 578, 648], ["lamp", 512, 454], ["lamp", 644, 454], ["bed", 964, 640, 1]],
    is: ["There ___ a table in the room.", "There ___ a table next to the sofa."], are: ["There ___ two lamps on the table.", "There ___ two lamps in the room."],
    where: [["Where are the lamps?", "on the table", ["under the table", "on the bed"], "The lamps are on the table.", "lamp"], ["Where is the table?", "next to the sofa", ["on the sofa", "under the bed"], "The table is next to the sofa.", "table"]],
    count: [["lamps", 2], ["beds", 1], ["tables", 1]],
    prep: [["The lamps are ___ the table.", "on", "lamp"], ["The sofa is ___ the room.", "in", "sofa"], ["The table is ___ the sofa.", "next to", "table"]]
  }
];
/* ---------- «Собери комнату» ----------
   Пять мест на полу идут подряд, поэтому у каждого предложения «next to» ровно одно верное место. */
const SIZE = { bed: 448, sofa: 396, desk: 312, table: 294, chair: 132 };
const BOX = { bed: "-235 -236 470 262", sofa: "-212 -224 424 248", desk: "-172 -216 344 240", table: "-160 -218 320 246", chair: "-84 -250 168 276", lamp: "-60 -146 120 162" };
/* «Собери комнату»: table и desk есть всегда, к ним два предмета из трёх и две лампы.
   Предлоги чередуются: in ×2, next to ×2, on, under. У каждого описания одно верное место. */
function buildPlan() {
  const [s1, s2] = shuffle(["table", "desk"]), [b1, b2] = shuffle(["bed", "sofa", "chair"]), [p1, p2] = shuffle(["on", "under"]);
  const first = Math.random() < .5, order = first ? [s1, b1, s2, b2] : [b1, s1, b2, s2];
  const mirror = Math.random() < .5, S = .71, Y = 648, places = [], gap = 22;
  let x = (1200 - order.reduce((a, t) => a + SIZE[t] * S, 0) - gap * 3) / 2;
  order.forEach(t => { const w = SIZE[t] * S; places.push({ x: x + w / 2, y: Y, on: "floor", want: t }); x += w + gap; });
  if (mirror) places.forEach(p => { p.x = 1200 - p.x; });
  [[s1, p1], [s2, p2]].forEach(([s, prep]) => {
    const tx = places.find(p => p.want === s).x, h = s === "table" ? 194 : 192;
    places.push({ x: tx, y: Y - h * S, on: "on", base: s, want: prep === "on" ? "lamp" : "" }, { x: tx + (s === "desk" ? -58 * S : 0), y: Y - 3, on: "under", base: s, want: prep === "under" ? "lamp" : "" });
  });
  const at = (t, on, base) => places.find(p => p.on === on && (base ? p.base === base : p.want === t));
  const room = t => ({ t, p: at(t, "floor"), any: true, text: `There is a ${t} in the room.` });
  const near = (t, b) => ({ t, p: at(t, "floor"), text: `There is a ${t} next to the ${b}.` });
  const lamp = (prep, s) => ({ t: "lamp", p: at("lamp", prep, s), text: `There is a lamp ${prep} the ${s}.` });
  const steps = first ? [room(s1), lamp(p1, s1), near(b1, s1), room(s2), lamp(p2, s2), near(b2, s2)] : [room(b1), near(s1, b1), lamp(p1, s1), room(b2), near(s2, b2), lamp(p2, s2)];
  /* стул поворачиваем сиденьем к столу */
  const item = (t, p) => [t, p.x, p.y, t === "chair" && first !== mirror, S];
  return { places, steps, item };
}
function roomSvg(items, extra = "") { return `<svg viewBox="0 0 1200 760" role="img" aria-label="Комната с мебелью">${ROOM_DEFS}${BACK}${items.map(piece).join("")}${extra}</svg>`; }
