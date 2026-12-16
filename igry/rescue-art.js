/* Can You Save the Day? — зверята и сцены, всё нарисовано в SVG */
const rg = (id, a, b) => `<radialGradient id="${id}" cx=".38" cy=".28" r=".85"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const lg = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const ART_DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
${rg("gFrog", "#A6DC82", "#5FAE4B")}${rg("gFrogB", "#F4FBD8", "#D3EBA6")}${rg("gBird", "#9BD0F5", "#4C92CE")}${rg("gBirdB", "#FFFFFF", "#DCEEFA")}${rg("gBeak", "#FFCB5C", "#EE9A26")}
${rg("gDog", "#F3CC93", "#D69A55")}${rg("gDogB", "#FFF6E6", "#F3DDB9")}${rg("gEar", "#B4763E", "#8A5427")}${rg("gMon", "#B98158", "#855332")}${rg("gMonF", "#FFE7CB", "#F0C69C")}
${rg("gFish", "#FFB866", "#F07F2D")}${rg("gFin", "#FFCF7A", "#F29A32")}${lg("gSky", "#BFE3F7", "#EDF8FB")}${lg("gHill", "#BFDDA4", "#93C27F")}${lg("gHill2", "#D7EBC0", "#B3D79B")}${lg("gGrass", "#9CCB7B", "#6FAE5B")}${lg("gSoil", "#C99B68", "#A4764A")}
${lg("gWat", "#7EC4E8", "#3F8FC6")}${lg("gWatF", "#8FD0EF", "#4A9BD0")}${lg("gRock", "#C9CBD6", "#8F93A6")}${lg("gCur", "#E06A67", "#B63E45")}${lg("gWood", "#E0AE73", "#B9804A")}${lg("gNight", "#4B4F86", "#8D7FB8")}
<radialGradient id="gSpot"><stop offset="0" stop-color="#FFF4C4" stop-opacity=".95"/><stop offset="1" stop-color="#FFF4C4" stop-opacity="0"/></radialGradient></defs></svg>`;

const eye = (x, y, r = 10) => `<g class="eye"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.14}" fill="#2B2733"/><circle cx="${x + r * .32}" cy="${y - r * .42}" r="${r * .36}" fill="#fff"/><circle cx="${x - r * .32}" cy="${y + r * .42}" r="${r * .17}" fill="#fff" opacity=".85"/></g>`;
const blush = (x, y, c = "#F58E86") => `<ellipse cx="${x}" cy="${y}" rx="9" ry="6" fill="${c}" opacity=".45"/>`;
const mouth = (x, y, w) => `<path class="shut" d="M${x - w} ${y}q${w} ${w * .95} ${w * 2} 0" fill="none" stroke="#5A3A33" stroke-width="4" stroke-linecap="round"/><g class="wide"><ellipse cx="${x}" cy="${y + 7}" rx="${w * .8}" ry="${w * .85}" fill="#8E3340"/><ellipse cx="${x}" cy="${y + 7 + w * .45}" rx="${w * .5}" ry="${w * .34}" fill="#F58E96"/></g>`;
/* viewBox 0 0 200 210, ноги на y = 206; la/ra — руки, ll/rl — ноги */
const BEAST = {
  frog: `<g class="ll"><path d="M66 150c-34-4-46 26-32 46 10 12 34 10 44 2z" fill="url(#gFrog)"/><path d="M24 206c-8-12 8-20 22-16 16-4 34 2 34 10 0 5-4 6-10 6z" fill="#8CCB68"/></g><g class="rl"><path d="M134 150c34-4 46 26 32 46-10 12-34 10-44 2z" fill="url(#gFrog)"/><path d="M176 206c8-12-8-20-22-16-16-4-34 2-34 10 0 5 4 6 10 6z" fill="#8CCB68"/></g>
    <ellipse cx="100" cy="158" rx="46" ry="46" fill="url(#gFrog)"/><ellipse cx="100" cy="166" rx="31" ry="36" fill="url(#gFrogB)"/>
    <g class="la"><path d="M64 136c-18 8-22 30-16 46 4 8 16 6 16-4 0-12 4-20 12-28z" fill="url(#gFrog)"/></g><g class="ra"><path d="M136 136c18 8 22 30 16 46-4 8-16 6-16-4 0-12-4-20-12-28z" fill="url(#gFrog)"/></g>
    <circle cx="60" cy="50" r="27" fill="url(#gFrog)"/><circle cx="140" cy="50" r="27" fill="url(#gFrog)"/><ellipse cx="100" cy="90" rx="70" ry="48" fill="url(#gFrog)"/><circle cx="60" cy="48" r="19" fill="#fff"/><circle cx="140" cy="48" r="19" fill="#fff"/>${eye(63, 49, 12)}${eye(137, 49, 12)}
    ${blush(48, 98)}${blush(152, 98)}<circle cx="93" cy="80" r="2.6" fill="#4B8A3B"/><circle cx="107" cy="80" r="2.6" fill="#4B8A3B"/>${mouth(100, 96, 23)}`,
  bird: `<g class="ll"><path d="M82 176v22m-13 7q13-12 26 0" fill="none" stroke="#EE9A26" stroke-width="7" stroke-linecap="round"/></g><g class="rl"><path d="M118 176v22m-13 7q13-12 26 0" fill="none" stroke="#EE9A26" stroke-width="7" stroke-linecap="round"/></g>
    <path d="M44 138L8 124q4 22 22 28-10 6-12 16 22 2 38-10z" fill="#3F83BE"/><path d="M92 44C84 20 98 8 106 10c-4 8 0 12 2 16 6-10 18-10 22-4-10 4-14 14-18 26z" fill="#4C92CE"/>
    <ellipse cx="100" cy="112" rx="64" ry="70" fill="url(#gBird)"/><ellipse cx="102" cy="138" rx="43" ry="41" fill="url(#gBirdB)"/>
    <g class="la"><path d="M48 98C20 104 8 134 18 160c10-2 14-8 18-12 0 8 4 14 8 16 14-12 22-38 18-58z" fill="#3F83BE"/></g><g class="ra"><path d="M152 98c28 6 40 36 30 62-10-2-14-8-18-12 0 8-4 14-8 16-14-12-22-38-18-58z" fill="#3F83BE"/></g>
    ${eye(76, 84, 11)}${eye(124, 84, 11)}${blush(60, 106)}${blush(140, 106)}<g class="shut"><path d="M84 98q16-10 32 0-6 20-16 20t-16-20z" fill="url(#gBeak)"/><path d="M85 100q15 6 30 0" stroke="#C9761A" stroke-width="2.5" fill="none"/></g><g class="wide"><path d="M84 112q16 26 32 0z" fill="#8E3340"/><path d="M82 98q18-18 36 0-8 14-18 14T82 98z" fill="url(#gBeak)"/><path d="M86 118q14 24 28 0-4 20-14 20t-14-20z" fill="#EE9A26"/></g>`,
  dog: `<g class="tail"><path d="M134 166c24 0 36-16 34-34-1-8-12-8-13 0-2 12-12 18-26 18z" fill="url(#gDog)"/></g><g class="ll"><path d="M64 172h30v22c0 12-34 16-36 4z" fill="url(#gDog)"/><ellipse cx="74" cy="200" rx="20" ry="9" fill="#FFF3DD"/></g><g class="rl"><path d="M136 172h-30v22c0 12 34 16 36 4z" fill="url(#gDog)"/><ellipse cx="126" cy="200" rx="20" ry="9" fill="#FFF3DD"/></g>
    <ellipse cx="100" cy="156" rx="42" ry="38" fill="url(#gDog)"/><ellipse cx="100" cy="164" rx="25" ry="28" fill="url(#gDogB)"/><g class="la"><path d="M68 134c-16 6-22 24-18 38 4 8 16 8 18-1 0-10 4-18 12-24z" fill="url(#gDog)"/></g><g class="ra"><path d="M132 134c16 6 22 24 18 38-4 8-16 8-18-1 0-10-4-18-12-24z" fill="url(#gDog)"/></g>
    <path d="M64 126q36 20 72 0l2 10q-38 20-76 0z" fill="#D9534F"/><circle cx="100" cy="146" r="8" fill="#FFD25E"/>
    <ellipse cx="100" cy="78" rx="60" ry="54" fill="url(#gDog)"/><path d="M128 36c26 10 36 34 28 62-10 8-30 4-38-12-8-18-4-40 10-50z" fill="#FFF0D6" opacity=".75"/><path d="M52 34C24 30 10 58 16 92c4 18 24 18 30 4 4-14 8-26 18-38z" fill="url(#gEar)"/><path d="M148 34c28-4 42 24 36 58-4 18-24 18-30 4-4-14-8-26-18-38z" fill="url(#gEar)"/>
    <ellipse cx="100" cy="100" rx="33" ry="26" fill="url(#gDogB)"/>${eye(76, 74, 10.5)}${eye(124, 74, 10.5)}<path d="M86 86q14-9 28 0 0 13-14 14-14-1-14-14z" fill="#3A2C30"/><ellipse cx="96" cy="87" rx="5" ry="2.6" fill="#fff" opacity=".6"/>${blush(58, 98)}${blush(142, 98)}${mouth(100, 106, 14)}`,
  monkey: `<g class="tail"><path d="M132 176c36 4 52-18 46-42-5-18-30-16-28 2 1 10 13 10 14 3" fill="none" stroke="#855332" stroke-width="10" stroke-linecap="round"/></g><g class="ll"><path d="M66 172h28v22c0 12-32 14-34 4z" fill="url(#gMon)"/><ellipse cx="74" cy="200" rx="20" ry="9" fill="#F0C69C"/></g><g class="rl"><path d="M134 172h-28v22c0 12 32 14 34 4z" fill="url(#gMon)"/><ellipse cx="126" cy="200" rx="20" ry="9" fill="#F0C69C"/></g>
    <ellipse cx="100" cy="156" rx="40" ry="38" fill="url(#gMon)"/><ellipse cx="100" cy="164" rx="25" ry="27" fill="url(#gMonF)"/><g class="la"><path d="M70 132c-22 6-32 30-28 50" fill="none" stroke="#96623D" stroke-width="15" stroke-linecap="round"/><circle cx="42" cy="186" r="10" fill="#F0C69C"/></g><g class="ra"><path d="M130 132c22 6 32 30 28 50" fill="none" stroke="#96623D" stroke-width="15" stroke-linecap="round"/><circle cx="158" cy="186" r="10" fill="#F0C69C"/></g>
    <circle cx="38" cy="78" r="22" fill="url(#gMon)"/><circle cx="38" cy="80" r="13" fill="#F0C69C"/><circle cx="162" cy="78" r="22" fill="url(#gMon)"/><circle cx="162" cy="80" r="13" fill="#F0C69C"/><path d="M92 30c-4-14 8-20 16-16-4 4-2 8 2 8 8-2 12 4 8 12z" fill="#855332"/><circle cx="100" cy="78" r="57" fill="url(#gMon)"/>
    <path d="M100 58c-14-20-46-10-42 18 1 8 5 12 8 16-4 24 14 36 34 36s38-12 34-36c3-4 7-8 8-16 4-28-28-38-42-18z" fill="url(#gMonF)"/>${eye(80, 76, 10.5)}${eye(120, 76, 10.5)}<ellipse cx="95" cy="92" rx="2.6" ry="2" fill="#8A5427"/><ellipse cx="105" cy="92" rx="2.6" ry="2" fill="#8A5427"/>${blush(68, 98)}${blush(132, 98)}${mouth(100, 101, 19)}`,
  fish: `<g class="bowl"><path d="M34 98c-26 44-6 96 34 104h64c40-8 60-60 34-104z" fill="#A9DAF0" opacity=".75"/></g>
    <g class="swimmer"><path d="M52 138c-18-26-36-24-40-18 8 8 8 28 0 38 6 6 24 6 40-12z" fill="url(#gFin)"/><path d="M84 106c8-22 34-22 44-8-4 4-6 10-6 16z" fill="url(#gFin)"/><ellipse cx="102" cy="140" rx="58" ry="41" fill="url(#gFish)"/><path d="M80 102q-14 38 2 76 10 3 18 3-18-40-2-81-10-1-18 2z" fill="#fff" opacity=".9"/><g class="ra"><path d="M104 152c-6 18 8 26 20 24 2-10-2-20-10-26z" fill="url(#gFin)"/></g>${eye(132, 130, 11.5)}${blush(128, 152)}<g transform="translate(46 44)">${mouth(106, 102, 8)}</g></g>
    <g class="bowl"><path d="M34 98c-26 44-6 96 34 104h64c40-8 60-60 34-104" fill="#E6F6FD" opacity=".22"/><path d="M46 76c-46 34-40 112 18 128h72c58-16 64-94 18-128z" fill="none" stroke="#fff" stroke-width="6"/><path d="M46 76c-46 34-40 112 18 128h72c58-16 64-94 18-128" fill="none" stroke="#8FC3DD" stroke-width="2.5"/><ellipse cx="100" cy="76" rx="56" ry="10" fill="#E9F7FD" stroke="#8FC3DD" stroke-width="3"/><path d="M32 110c-12 24-8 46 2 62" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/><circle class="bub" cx="140" cy="106" r="4.5" fill="#fff" opacity=".9"/><circle class="bub" cx="152" cy="118" r="3" fill="#fff" opacity=".9"/></g>`
};
const beast = id => `<svg class="beast b-${id}" viewBox="0 0 200 210" aria-hidden="true">${BEAST[id]}</svg>`;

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
const cloud = (x, y, s = 1, o = .95) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity="${o}"><ellipse cx="0" cy="0" rx="62" ry="26"/><circle cx="-24" cy="-16" r="26"/><circle cx="16" cy="-24" r="34"/></g>`;
const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0l4-70h12l4 70z" fill="#A4764A"/><circle cx="-26" cy="-84" r="34" fill="#7DB866"/><circle cx="28" cy="-82" r="36" fill="#74AF5E"/><circle cx="2" cy="-116" r="42" fill="#8CC573"/><circle cx="-10" cy="-126" r="14" fill="#A5D78C" opacity=".8"/></g>`;
const flower = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M0 0v-18" stroke="#5E9E4C" stroke-width="4"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${Math.round(8 * Math.cos(a / 57.3))}" cy="${Math.round(-22 + 8 * Math.sin(a / 57.3))}" r="6" fill="${c}"/>`).join("")}<circle cy="-22" r="5" fill="#FFD25E"/></g>`;
const flag = (x, y) => `<g class="flag" transform="translate(${x} ${y})"><path d="M0 0v-150" stroke="#8A5427" stroke-width="10" stroke-linecap="round"/><path class="cloth" d="M5-148q30-14 52 2t46 0v58q-26 14-48 0t-50 2z" fill="#E8574F"/><path d="M42-134l6 12 13 2-10 9 3 13-12-6-11 6 2-13-9-9 12-2z" fill="#FFE08A"/></g>`;
const sky = `<path fill="url(#gSky)" d="M0 0h1200v760H0z"/><circle cx="1050" cy="110" r="54" fill="#FFE08A"/><circle cx="1050" cy="110" r="80" fill="#FFE08A" opacity=".3"/>${cloud(230, 130, 1.2)}${cloud(660, 90, .9)}${cloud(890, 210, .7, .8)}`;
const hills = `<path d="M0 470q180-150 400-40t420-50 380 40v340H0z" fill="url(#gHill2)"/><path d="M0 540q260-120 560-30t640-40v290H0z" fill="url(#gHill)"/>`;
const ground = `<path d="M0 600h1200v160H0z" fill="url(#gSoil)"/><path d="M0 596q150-14 300-2t300 0 300 0 300 2v48q-40 18-80 0t-80 0-80 0-80 0-80 0-80 0-80 0-80 0-80 0-80 0-80 0-80 0-80 0-80 0-80 0z" fill="url(#gGrass)"/>`;
const stage = (floor, dark) => `<path fill="${dark ? "url(#gNight)" : "#F3DDB9"}" d="M0 0h1200v760H0z"/>${dark ? [[140, 120], [330, 70], [860, 90], [1050, 170], [250, 260], [980, 300]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#FFF3C0"/>`).join("") : `<path d="M60 60h1080v470H60z" fill="#FBEFD8"/>`}
  <path d="M170 540h860l70 70H100z" fill="url(#gWood)"/><path d="M100 610h1000v70H100z" fill="#A66E3C"/><path d="M0 660h1200v100H0z" fill="${dark ? "#5D558F" : "#CFE0B8"}"/>${floor}
  <path d="M0 0h1200v88q-60 46-120 0-60 46-120 0-60 46-120 0-60 46-120 0-60 46-120 0-60 46-120 0-60 46-120 0-60 46-120 0-60 46-120 0-60 46-120 0z" fill="url(#gCur)"/><path d="M0 70h150q10 260-60 560H0z" fill="url(#gCur)"/><path d="M1200 70h-150q-10 260 60 560h90z" fill="url(#gCur)"/><path d="M50 90q10 250-20 530M105 90q8 250-34 530M1150 90q-10 250 20 530M1095 90q-8 250 34 530" stroke="#8E2C36" stroke-width="6" fill="none" opacity=".45"/>`;
/* back — за героем, front — перед ним; at: старт, цель [x %, низ %]; sign: где табличка */
const SCENES = {
  swim: {
    start: [13, 21], goal: [86, 21], sign: [9, 61],
    back: sky + hills + tree(1130, 600, .9) + `<path d="M270 596h690v164H270z" fill="url(#gWat)"/><path d="M0 596q140-12 250-4c50 4 54 30 34 60s10 70-14 108H0zM1200 596q-120-12-210-4c-50 4-56 30-36 60s-10 70 14 108h232z" fill="url(#gSoil)"/><path d="M0 594q140-12 262-2c30 6 30 34 6 40q-30 14-60 4t-70 4-70 0-68 2zM1200 594q-120-12-222-2c-30 6-30 34-6 40q30 14 60 4t70 4 98-2z" fill="url(#gGrass)"/>` + flower(60, 600, "#F49AC1") + flag(1085, 600),
    front: `<path class="wave" d="M262 664q30-16 58 0t58 0 58 0 58 0 58 0 58 0 58 0 58 0 58 0 58 0 58 0 54-4v100H262z" fill="url(#gWatF)" opacity=".86"/><path d="M360 700h60M560 722h80M780 696h60" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>`
  },
  jump: {
    start: [13, 21], goal: [74, 55.5], sign: [33, 24],
    back: sky + hills + tree(70, 600, 1) + ground + flower(360, 610, "#F49AC1") + flower(400, 620, "#fff") + `<path d="M742 616V366q0-26 28-28h430v278z" fill="url(#gRock)"/><path d="M742 480h150v-142M890 480h210v136M1010 338v142M820 480v136" stroke="#7C8095" stroke-width="5" fill="none" opacity=".5"/><path d="M734 352q10-24 60-22 200-8 406 0v34q-40 20-80 0t-80 4-80-2-80 2-76-2-70-14z" fill="url(#gGrass)"/>` + flag(1080, 338), front: ""
  },
  fly: {
    start: [13, 21], goal: [75, 55], sign: [4, 61],
    back: `<path fill="url(#gSky)" d="M0 0h1200v760H0z"/><circle cx="150" cy="100" r="50" fill="#FFE08A"/>${cloud(430, 130, 1.1)}${cloud(1060, 100, .9)}<path d="M380 760q160-150 340-60t480-70v130z" fill="#CFE6BD" opacity=".7"/><path d="M0 600h330q30 6 10 60t-30 100H0z" fill="url(#gSoil)"/><path d="M0 594q170-14 330-4c36 6 30 40 4 44q-34 14-66 2t-68 4-66-2-66 4-68-2z" fill="url(#gGrass)"/>${flower(50, 600, "#F49AC1")}<path d="M740 352q30 130 190 150 190-30 200-150z" fill="url(#gSoil)"/><path d="M716 348q10-26 220-24t220 24q0 24-40 22-34 14-66 0t-66 4-66-4-66 4-66-6-70-20z" fill="url(#gGrass)"/>` + flag(1070, 340),
    front: `<g class="puffy">${cloud(470, 716, 1.5)}</g>${cloud(690, 750, 1.3, .9)}${cloud(1000, 740, 1.4, .9)}`
  },
  run: {
    start: [11, 15], goal: [86, 15], sign: [30, 41],
    back: sky + hills + tree(110, 560, .9) + tree(620, 545, .7) + `<path d="M0 556h1200v204H0z" fill="url(#gGrass)"/><path d="M0 586h1200v130H0z" fill="#E7A16F"/><path d="M0 650h1200" stroke="#fff" stroke-width="6" stroke-dasharray="46 26" opacity=".85"/><path d="M0 588h1200M0 714h1200" stroke="#fff" stroke-width="7"/><g transform="translate(960 0)"><path d="M0 586h22v130H0zM44 586h22v130H44z" fill="#fff"/><path d="M0 586h22v22H0zM22 608h22v22H22zM0 630h22v22H0zM22 652h22v22H22zM0 674h22v22H0zM22 696h22v20H22zM44 586h22v22H44zM44 630h22v22H44zM44 674h22v22H44z" fill="#3A3F52"/><path d="M22 586h22v22H22zM22 630h22v22H22zM22 674h22v22H22z" fill="#fff"/><path d="M33 590V330" stroke="#8A5427" stroke-width="12"/><path d="M33 336h190v66H33z" fill="#E8574F"/><text x="128" y="384" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="40" fill="#fff">FINISH</text></g>`, front: ""
  },
  sing: {
    start: [12, 8], goal: [50, 26], sign: [14, 52],
    back: stage(`<ellipse cx="600" cy="576" rx="220" ry="32" fill="#FFE9B0" opacity=".8"/>`, false) + `<g class="beam"><path d="M540 60h120l150 520H390z" fill="url(#gSpot)" opacity=".75"/></g><g class="late">${flag(930, 560)}</g>`,
    front: `<g transform="translate(715 590)"><path d="M0 0V-120" stroke="#4A4F63" stroke-width="8"/><ellipse cy="2" rx="34" ry="9" fill="#4A4F63"/><path d="M0-120l-26-18" stroke="#4A4F63" stroke-width="8" stroke-linecap="round"/><circle cx="-34" cy="-144" r="17" fill="#7C8095"/><path d="M-46-150l22 14M-42-158l20 12" stroke="#B9BDCB" stroke-width="3"/></g>`
  },
  dance: {
    start: [12, 8], goal: [50, 26], sign: [14, 52],
    back: stage([0, 1, 2, 3, 4, 5].map(i => `<path class="tile t${i % 3}" d="M${250 + i * 118} 546h108l${(i - 2.5) * 7} 56h-118z" fill="${["#F49AC1", "#FFD25E", "#8FD0EF"][i % 3]}"/>`).join(""), true) + `<path d="M600 60v70" stroke="#CDD0DE" stroke-width="5"/><g class="ball"><circle cx="600" cy="176" r="50" fill="#DDE3F3"/><path d="M552 160h96M550 182h100M560 204h80M578 130q-20 46 0 92M600 126v100M622 130q20 46 0 92" stroke="#8D95B8" stroke-width="4" fill="none"/></g><g class="beam"><path d="M590 200L300 560h210zM610 200l290 360H690z" fill="#FFF4C4" opacity=".28"/></g><g class="late">${flag(930, 560)}</g>`, front: ""
  }
};
const sceneSvg = s => `<svg viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
