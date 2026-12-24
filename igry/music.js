/* Тихая фоновая музыка новогодних игр. Начинается с первого нажатия (раньше браузер не разрешает), идёт по кругу.
   Громкость заложена в сам файл: на iPhone её нельзя менять из кода. */
{
  const s = $(".snd"), a = new Audio("img/xmas/music.mp3"); a.loop = true; a.preload = "auto";
  let on = true, go = false; try { on = localStorage.getItem("gameMusic") !== "0"; } catch (e) { }
  const b = el("button", "snd mus", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 17.5V6l10-2v11.5"/><circle cx="6.7" cy="17.5" r="2.3" fill="currentColor"/><circle cx="16.7" cy="15.5" r="2.3" fill="currentColor"/><path class="off" d="M4 4l16 16"/></svg>'); b.type = "button";
  const sync = () => {
    b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", on ? "Выключить музыку" : "Включить музыку");
    if (on && go && Sound.on && !document.hidden) { const p = a.play(); if (p) p.catch(() => { }); } else a.pause();
  };
  b.onclick = () => { on = !on; go = true; try { localStorage.setItem("gameMusic", on ? "1" : "0"); } catch (e) { } sync(); };
  s.before(b); s.addEventListener("click", () => sync());
  document.addEventListener("click", () => { if (!go || (a.paused && on)) { go = true; sync(); } });
  document.addEventListener("visibilitychange", sync); addEventListener("pagehide", () => a.pause());
  window.gameMusic = a; sync();
}
