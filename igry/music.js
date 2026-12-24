/* Тихая фоновая музыка новогодних игр и громкость. Музыка начинается с первого нажатия (раньше браузер не разрешает), идёт по кругу.
   Громкость меняется через Web Audio: на iPhone audio.volume не действует. */
{
  const s = $(".snd"), a = new Audio("img/xmas/music.mp3"); a.loop = true; a.preload = "auto";
  const read = (k, d) => { try { const v = localStorage.getItem(k); return v === null || isNaN(+v) ? d : Math.min(100, Math.max(0, +v)); } catch (e) { return d; } }, save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
  const gain = v => (v / 50) ** 2; /* 50 — обычная громкость */
  let old = 50; try { if (localStorage.getItem("gameMusic") === "0") old = 0; } catch (e) { }
  let mv = read("gameMusicVol", old), sv = read("gameSoundVol", 50), go = false, g = null;
  const wrap = el("div", "vol"), b = el("button", "snd mus", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 17.5V6l10-2v11.5"/><circle cx="6.7" cy="17.5" r="2.3" fill="currentColor"/><circle cx="16.7" cy="15.5" r="2.3" fill="currentColor"/><path class="cut" d="M4 4l16 16"/></svg>');
  const box = el("div", "volbox", `<label>Музыка<input id="vmus" type="range" min="0" max="100" step="5" value="${mv}"></label><label>Звуки ответов<input id="vsnd" type="range" min="0" max="100" step="5" value="${sv}"></label>`);
  b.type = "button"; b.setAttribute("aria-label", "Громкость"); box.lang = "ru"; box.hidden = true; s.before(wrap); wrap.append(b, box);
  const M = $("#vmus"), N = $("#vsnd"), open = o => { box.hidden = !o; b.setAttribute("aria-expanded", o); };
  const wire = () => { try {
    const c = Sound.ctx = Sound.ctx || new (window.AudioContext || window.webkitAudioContext)(); if (c.state !== "running") c.resume();
    if (!g) { g = c.createGain(); c.createMediaElementSource(a).connect(g); g.connect(c.destination); }
  } catch (e) { } };
  const sync = () => {
    b.classList.toggle("mute", !mv); [M, N].forEach(x => x.style.setProperty("--v", x.value + "%")); if (g) g.gain.value = gain(mv);
    if (mv && go && Sound.on && !document.hidden) { wire(); g ? g.gain.value = gain(mv) : a.volume = Math.min(1, gain(mv)); const p = a.play(); if (p) p.catch(() => { }); } else a.pause();
  };
  const note = Sound.note; Sound.note = function (f, t, d, v = .07, type) { if (sv) note.call(this, f, t, d, v * gain(sv), type); };
  const wake = () => { if (!Sound.on) { s.click(); open(true); } go = true; };
  M.oninput = () => { mv = +M.value; save("gameMusicVol", mv); if (mv) wake(); sync(); };
  N.oninput = () => { sv = +N.value; save("gameSoundVol", sv); sync(); }; N.onchange = () => { if (sv) wake(); Sound.play("ok"); sync(); };
  b.onclick = () => open(box.hidden); s.addEventListener("click", () => sync());
  document.addEventListener("click", e => { if (!wrap.contains(e.target)) open(false); if (!go || (a.paused && mv)) { go = true; sync(); } });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !box.hidden) { open(false); b.focus(); } });
  document.addEventListener("visibilitychange", sync); addEventListener("pagehide", () => a.pause());
  window.gameMusic = a; window.gameGain = () => g && g.gain.value; open(false); sync();
}
