/* Перетаскивание для новых игр: карточку можно тянуть к цели или просто нажать */
function dragify(card, { targets, drop, tap }) {
  let moved = false;
  card.onclick = () => { if (moved) { moved = false; return; } tap(); };
  card.onpointerdown = e => {
    if (e.button > 0 || card.disabled) return; moved = false; card.setPointerCapture(e.pointerId); const x0 = e.clientX, y0 = e.clientY; let f = null;
    const hit = ev => targets().find(t => { const r = t.getBoundingClientRect(), m = 10; return ev.clientX > r.left - m && ev.clientX < r.right + m && ev.clientY > r.top - m && ev.clientY < r.bottom + m; });
    card.onpointermove = ev => {
      if (!f) { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return; moved = true; const r = card.getBoundingClientRect(); f = card.cloneNode(true); f.removeAttribute("id"); f.classList.add("fly"); f.style.width = r.width + "px"; f.style.height = r.height + "px"; document.body.append(f); card.style.opacity = .3; }
      f.style.left = ev.clientX + "px"; f.style.top = ev.clientY + "px"; const h = hit(ev); targets().forEach(t => t.classList.toggle("over", t === h));
    };
    card.onpointerup = card.onpointercancel = ev => {
      card.onpointermove = card.onpointerup = card.onpointercancel = null; if (!f) return; f.remove(); card.style.opacity = ""; targets().forEach(t => t.classList.remove("over")); setTimeout(() => { moved = false; }, 60);
      const h = ev.type === "pointerup" && hit(ev); if (h) drop(h);
    };
  };
}
