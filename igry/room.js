/* Мебель и комнаты нарисованы в SVG. Точка (0,0) у каждого предмета — середина снизу. */
const ROOM_DEFS = `<defs>
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DCEBF3"/><stop offset="1" stop-color="#EDF4F1"/></linearGradient>
<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E2C49B"/><stop offset="1" stop-color="#F0D9B5"/></linearGradient>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9D6F0"/><stop offset="1" stop-color="#E6F5FB"/></linearGradient>
<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E0A765"/><stop offset="1" stop-color="#C4864A"/></linearGradient>
<linearGradient id="woodT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3C88B"/><stop offset="1" stop-color="#E0A867"/></linearGradient>
<linearGradient id="woodL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#DDA15F"/><stop offset="1" stop-color="#B57940"/></linearGradient>
<linearGradient id="white" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E4E9EC"/></linearGradient>
<linearGradient id="sofaA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9DC49A"/><stop offset="1" stop-color="#749F76"/></linearGradient>
<linearGradient id="sofaB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B4D5AE"/><stop offset="1" stop-color="#8AB48A"/></linearGradient>
<linearGradient id="quilt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CBEDF"/><stop offset="1" stop-color="#5F97C0"/></linearGradient>
<linearGradient id="seat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6CE74"/><stop offset="1" stop-color="#DFA640"/></linearGradient>
<linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9A8"/><stop offset="1" stop-color="#F7C252"/></linearGradient>
<linearGradient id="lampB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F29C8C"/><stop offset=".45" stop-color="#E77C6C"/><stop offset="1" stop-color="#BE5548"/></linearGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#FFF3C4" stop-opacity=".95"/><stop offset="1" stop-color="#FFF3C4" stop-opacity="0"/></radialGradient>
<radialGradient id="sh"><stop offset="0" stop-color="#5a4326" stop-opacity=".38"/><stop offset="1" stop-color="#5a4326" stop-opacity="0"/></radialGradient>
</defs>`;
const shd = (w, y = 0) => `<ellipse cx="0" cy="${y}" rx="${w}" ry="${Math.max(12, w * .085)}" fill="url(#sh)"/>`;
const leg = (x, y, w, h, f = "woodL") => `<path d="M${x - w / 2} ${y}h${w}l${-w * .14} ${h}q${-w * .36} 5 ${-w * .72} 0z" fill="url(#${f})"/>`;
const ART = {
  bed: shd(235) + leg(-196, -60, 24, 60) + leg(192, -60, 24, 60) +
    `<path d="M-222 -16V-196q0-26 26-26h14q22 0 22 26V-16z" fill="url(#wood)"/><path d="M-214 -190q0-24 22-24" fill="none" stroke="#F7D6A4" stroke-width="5" stroke-linecap="round"/>
    <path d="M186 -16V-112q0-22 20-22t20 22V-16z" fill="url(#wood)"/><rect x="-176" y="-84" width="374" height="42" rx="8" fill="url(#woodL)"/>
    <rect x="-168" y="-128" width="360" height="56" rx="20" fill="url(#white)"/><path d="M-158 -124q-8-44 34-46 60-4 72 4 16 12 4 40z" fill="#fff"/><path d="M-158 -126q50 12 112-2" fill="none" stroke="#CFDCE4" stroke-width="5" stroke-linecap="round"/>
    <path d="M-52 -134q60-22 130-16 70-6 114 14v74q-6 12-26 12H-40q-18 0-18-16z" fill="url(#quilt)"/><path d="M-54 -134q60-22 130-16 70-6 116 14v20q-60-16-120-12-60-4-128 12z" fill="#CFE6F4"/>
    <g fill="#fff" opacity=".55"><circle cx="-12" cy="-84" r="7"/><circle cx="46" cy="-102" r="7"/><circle cx="60" cy="-66" r="7"/><circle cx="112" cy="-88" r="7"/><circle cx="160" cy="-70" r="7"/><circle cx="4" cy="-62" r="5"/><circle cx="166" cy="-104" r="5"/></g>`,
  sofa: shd(205) + leg(-158, -26, 22, 26) + leg(158, -26, 22, 26) +
    `<path d="M-168 -60V-168q0-38 40-38h256q40 0 40 38V-60z" fill="url(#sofaA)"/><path d="M-150 -168q0-22 26-22h116v92h-142zM150 -168q0-22-26-22H4v92h146z" fill="url(#sofaB)"/>
    <path d="M-160 -78q0-28 26-28h126q8 0 8 10v38h-160zM160 -78q0-28-26-28H8q-8 0-8 10v38h160z" fill="#C3DFBC"/><path d="M0 -104v48" stroke="#88AE87" stroke-width="3"/>
    <path d="M-162 -58h324v22q0 14-14 14h-296q-14 0-14-14z" fill="url(#sofaA)"/>
    <path d="M-196 -22V-108q0-34 32-34t32 34V-22z" fill="url(#sofaB)"/><path d="M196 -22V-108q0-34-32-34t-32 34V-22z" fill="url(#sofaB)"/><path d="M-186 -108q2-24 22-24M142 -108q2-24 22-24" fill="none" stroke="#DCEFD7" stroke-width="5" stroke-linecap="round"/>`,
  desk: shd(160) + `<rect x="-128" y="-168" width="140" height="24" fill="#A86E38"/>` + leg(-128, -168, 22, 166) +
    `<rect x="16" y="-172" width="126" height="164" rx="8" fill="url(#woodL)"/><g fill="url(#woodT)"><rect x="26" y="-158" width="106" height="40" rx="7"/><rect x="26" y="-110" width="106" height="40" rx="7"/><rect x="26" y="-62" width="106" height="44" rx="7"/></g><g fill="#fff" stroke="#B57940" stroke-width="2"><circle cx="79" cy="-138" r="7"/><circle cx="79" cy="-90" r="7"/><circle cx="79" cy="-40" r="7"/></g>
    <rect x="-154" y="-192" width="308" height="26" rx="10" fill="url(#woodT)"/><path d="M-144 -186h288" stroke="#FBE0B6" stroke-width="5" stroke-linecap="round"/>`,
  table: shd(140) + leg(-92, -176, 18, 160) + leg(92, -176, 18, 160) + leg(-112, -172, 24, 172) + leg(112, -172, 24, 172) +
    `<path d="M-126 -178h252l-6 26h-240z" fill="url(#woodL)"/><ellipse cx="0" cy="-184" rx="146" ry="24" fill="#C08347"/><ellipse cx="0" cy="-192" rx="146" ry="23" fill="url(#woodT)"/><path d="M-118 -198q110-20 220-4" fill="none" stroke="#FBE3BC" stroke-width="5" stroke-linecap="round" opacity=".9"/>`,
  chair: shd(62) + leg(-34, -104, 14, 90) + leg(44, -104, 14, 90) + leg(-46, -104, 17, 104) + leg(34, -104, 17, 104) +
    `<path d="M-56 -100L-64 -226q-1-12 9-12t11 12l8 126z" fill="url(#wood)"/><path d="M-30 -100L-38 -220q0-9 7-9t8 9l7 120z" fill="url(#woodL)"/><path d="M-60 -214l30 2 2 26-30-2zM-57 -172l29 2 2 22-30-2z" fill="url(#woodT)"/>
    <path d="M-60 -118q0-12 14-12h86q16 0 16 14t-14 16h-90q-12 0-12-18z" fill="url(#seat)"/><path d="M-46 -122h84" stroke="#FCE7B4" stroke-width="5" stroke-linecap="round"/>`,
  lamp: `<circle cx="0" cy="-92" r="86" fill="url(#glow)"/><ellipse cx="0" cy="-3" rx="34" ry="8" fill="url(#sh)"/><ellipse cx="0" cy="-8" rx="27" ry="8" fill="#BE5548"/><path d="M-9 -12q-20-22-16-36 4-14 18-18v-12h14v12q14 4 18 18 4 14-16 36z" fill="url(#lampB)"/><path d="M-15 -42q2-10 10-13" fill="none" stroke="#FBD0C6" stroke-width="5" stroke-linecap="round"/>
    <path d="M-26 -134h52q5 0 6 5l15 48q2 8-7 8h-80q-9 0-7-8l15-48q1-5 6-5z" fill="url(#shade)"/><path d="M-22 -126l-13 44" stroke="#FFF7DD" stroke-width="6" stroke-linecap="round"/>`
};
const BACK = `<rect width="1200" height="760" fill="url(#wall)"/><g fill="#fff" opacity=".4">${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 124 + 20}" y="0" width="52" height="520"/>`).join("")}</g>
<g transform="translate(600 60)"><rect x="-150" y="0" width="300" height="236" rx="18" fill="#fff"/><rect x="-134" y="16" width="268" height="204" rx="8" fill="url(#sky)"/><circle cx="84" cy="62" r="24" fill="#FFE08A"/><path d="M-134 170q60-52 124-20 70-44 144 6v64h-268z" fill="#A9CFA0"/><path d="M-134 196q80-34 150-10 60-14 118 4v30h-268z" fill="#8DBB87"/><g fill="#fff"><ellipse cx="-70" cy="66" rx="34" ry="14"/><ellipse cx="-50" cy="56" rx="22" ry="15"/></g><path d="M0 16v204M-134 112H134" stroke="#fff" stroke-width="11"/><rect x="-166" y="230" width="332" height="18" rx="9" fill="#fff"/><path d="M-166 248h332" stroke="#C9D8DE" stroke-width="4"/></g>
<path d="M414 34q-4 130-46 262h66q22-140 40-262zM786 34q4 130 46 262h-66q-22-140-40-262z" fill="#F6E0AE"/><path d="M436 34q-4 130-30 262M764 34q4 130 30 262" stroke="#E5C67F" stroke-width="5" fill="none"/><rect x="390" y="26" width="420" height="14" rx="7" fill="#C4864A"/>
<rect y="506" width="1200" height="254" fill="url(#floor)"/><g stroke="#CDA877" stroke-width="3" opacity=".55"><path d="M0 560h1200M0 628h1200M0 700h1200M180 506v54M520 506v54M900 506v54M340 560v68M760 560v68M1080 560v68M120 628v72M600 628v72M960 628v72M380 700v60M820 700v60"/></g><rect y="488" width="1200" height="22" fill="#fff"/><rect y="508" width="1200" height="5" fill="#B88D5A" opacity=".4"/>
<ellipse cx="600" cy="690" rx="430" ry="52" fill="#DDE8D3"/><ellipse cx="600" cy="690" rx="372" ry="40" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="4 18" stroke-linecap="round"/>`;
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
const BOX = { bed: "-235 -232 470 246", sofa: "-206 -214 412 228", desk: "-166 -204 332 218", table: "-156 -226 312 240", chair: "-76 -248 152 262", lamp: "-60 -142 120 152" };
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
