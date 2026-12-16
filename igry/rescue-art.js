/* Can You Save the Day? — зверята и сцены: картинки из своего 3D-рендера (gen/scene3d.html) */
const IMG = k => `img/3d/${k}.webp`;
/* В полосе семь кадров: стоит, моргнул, шаг, шаг, руки вверх, руки в стороны, поёт */
const beast = id => `<div class="beast b-${id}" aria-hidden="true"><i></i>${id === "fish" ? "<b></b>" : ""}</div>`;

/* значок действия на табличке */
const ICON = {
  swim: '<path d="M4 25q6-6 12 0t12 0 12 0M4 33q6-6 12 0t12 0 12 0"/><circle cx="31" cy="12" r="4" fill="currentColor" stroke="none"/><path d="M8 18l9-7 9 8"/>',
  jump: '<path d="M7 34C9 8 30 4 35 22"/><path d="M28 18l7 6 5-9"/><path d="M3 38h12M28 32h13"/>',
  fly: '<path d="M22 24C18 10 8 8 3 12c8 2 10 12 19 18 9-6 11-16 19-18-5-4-15-2-19 12z" fill="currentColor"/>',
  run: '<circle cx="28" cy="7" r="4" fill="currentColor" stroke="none"/><path d="M24 14l-7 11 8 5-2 9M17 25l-5 8H5M23 15l-9-1-4 6M24 15l5 7 7-1"/>',
  sing: '<path d="M15 33V10l18-5v23"/><ellipse cx="10.500" cy="33" rx="5" ry="4" fill="currentColor"/><ellipse cx="28.500" cy="28" rx="5" ry="4" fill="currentColor"/>',
  dance: '<circle cx="23" cy="7" r="4" fill="currentColor" stroke="none"/><path d="M22 13l-2 13M22 15l10-7 4-5M22 16l-10 3-5-5M20 26l8 5-1 9M20 26l-8 6-7-2"/>'
};
const icon = v => `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[v]}</svg>`;

/* ---------- сцены 1200×760 ---------- */
const flag = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><image class="flag" href="${IMG("flag")}" x="-20" y="-165" width="130" height="180"/></g>`;
const back = k => `<image href="${IMG(k)}" width="1200" height="760"/>`;
const puff = (x, y, w, o = 1) => `<image href="${IMG("cloud")}" x="${x}" y="${y}" width="${w}" height="${w / 2}" opacity="${o}"/>`;
/* плитки танцпола в той же перспективе, что на картинке */
const tiles = () => { const P = (x, z) => { const k = 14 / (14 - z); return `${(600 + x * 100 * k).toFixed(1)} ${(562 + 240 * (k - 1)).toFixed(1)}`; }; let s = ""; for (let i = -3; i < 3; i++) for (let j = 0; j < 3; j++) { const z = j - 2.28; s += `<path class="tile t${(i + j + 6) % 3}" d="M${P(i, z)}L${P(i + 1, z)}L${P(i + 1, z + 1)}L${P(i, z + 1)}z"/>`; } return s; };
/* back — за героем, front — перед ним; at: старт, цель [x %, низ %]; sign: где табличка */
const SCENES = {
  swim: {
    start: [13, 21], goal: [86, 21], sign: [9, 70], back: back("swim") + flag(1082, 606),
    /* та же вода поверх пловца: он погружён по грудь */
    front: `<defs><linearGradient id="gW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset=".5" stop-color="#fff" stop-opacity=".86"/><stop offset="1" stop-color="#fff" stop-opacity=".95"/></linearGradient><mask id="mW"><path class="wave" d="M230 668q30-12 58 0t58 0 58 0 58 0 58 0 58 0 58 0 58 0 58 0 58 0 58 0 58 0 58 0v100H230z" fill="url(#gW)"/></mask></defs><g mask="url(#mW)">${back("swim")}</g>`
  },
  jump: { start: [13, 21], goal: [74, 55.5], sign: [33, 24], back: back("jump") + flag(1080, 338), front: "" },
  fly: { start: [13, 21], goal: [75, 55], sign: [4, 61], back: back("fly") + flag(960, 336), front: `<g class="puffy">${puff(330, 600, 420)}</g>${puff(560, 640, 380, .9)}` },
  run: { start: [11, 15], goal: [86, 15], sign: [30, 46], back: back("run") + `<text x="989" y="371" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="43" fill="#fff">FINISH</text>`, front: "" },
  sing: {
    start: [12, 8], goal: [50, 26], sign: [16, 50],
    back: back("sing") + `<defs><linearGradient id="gB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6D0" stop-opacity=".85"/><stop offset="1" stop-color="#FFF6D0" stop-opacity=".25"/></linearGradient><filter id="fB"><feGaussianBlur stdDeviation="9"/></filter></defs><g class="beam"><path d="M545 60h110l130 505H415z" fill="url(#gB)" filter="url(#fB)"/><ellipse cx="600" cy="566" rx="190" ry="26" fill="#FFF3C0" opacity=".7" filter="url(#fB)"/></g><g class="late">${flag(920, 566)}</g>`,
    front: `<image href="${IMG("mic")}" x="662" y="388" width="110" height="215"/>`
  },
  dance: {
    start: [12, 8], goal: [50, 26], sign: [16, 50],
    back: back("dance") + tiles() + `<defs><linearGradient id="gB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE6FF" stop-opacity=".6"/><stop offset="1" stop-color="#FFE6FF" stop-opacity=".08"/></linearGradient><filter id="fB"><feGaussianBlur stdDeviation="8"/></filter></defs><g class="beam"><path d="M590 200L300 560h210zM610 200l290 360H690zM597 225L560 560h90z" fill="url(#gB)" filter="url(#fB)"/></g><g class="late">${flag(945, 566)}</g>`, front: ""
  }
};
[...Object.keys(SCENES), "flag", "mic", "cloud", "bowl", "dog", "monkey", "bird", "frog", "fish"].forEach(k => { new Image().src = IMG(k); });
const sceneSvg = s => `<svg viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
