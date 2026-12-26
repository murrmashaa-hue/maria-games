/* Скидка на Frostholm с таймером. Пока срок не вышел, <… data-sale="frostholm">970 ₽</…> показывает новую цену,
   потом страница сама возвращается к обычной. Срок и цена повторяются в обработчике оплаты: Телеграм-бот/src/worker.js (SALE). */
(() => {
  const END = Date.parse("2026-12-30T00:00:00+03:00"), NEW = "790 ₽", OLD = "970 ₽", TILL = "до 29 декабря включительно";
  if (Date.now() >= END) return;
  const st = document.createElement("style");
  st.textContent = `.sale{display:inline-flex;align-items:baseline;gap:.4em;flex-wrap:wrap}.sale s{font-size:1em;opacity:.8;font-weight:600;color:var(--soft);text-decoration-thickness:2px;text-decoration-color:#C8402F}.sale b{color:#C8402F;font-weight:800}
.mini .sale,.mini [data-sale]{display:inline;padding:0}.price .sale s{font-size:.66em;opacity:1}.price .sale b{font-size:1.25em;line-height:1}.saleTag{display:inline-block;background:#C8402F;color:#fff;font-size:14px;font-weight:800;line-height:1;padding:7px 11px;border-radius:99px;letter-spacing:0;align-self:center}
.saleBox{background:#FDF0EC;border:1.5px solid #F0C4BA;border-radius:18px;padding:14px 16px;margin:14px 0 4px}.saleBox p{margin:0 0 10px;font-size:15px;font-weight:700;color:var(--ink)}
.saleT{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.saleT>span{background:#fff;border-radius:12px;padding:8px 2px 7px;text-align:center;font-size:12px;color:var(--soft);line-height:1.2}.saleT b{display:block;font-size:26px;font-weight:800;color:#C8402F;font-variant-numeric:tabular-nums;line-height:1.1}
.contact .saleBox{max-width:360px;margin:16px auto 0}.saleLine{margin-top:16px;background:#FDF0EC;border-radius:12px;padding:9px 13px;font-size:14px;font-weight:700;color:#A93324;font-variant-numeric:tabular-nums}.saleLine+.foot{margin-top:12px}
.btn .sale b,.btn .sale s{color:inherit}.btn .sale{flex-wrap:nowrap;white-space:nowrap}.btn .sale s{opacity:.7;text-decoration-color:currentColor}.card.onSale{border-color:#E7A093}`;
  document.head.append(st);
  const undo = [], live = [], add = (ref, how, cls, html) => { const d = document.createElement("div"); d.className = cls; d.innerHTML = html; ref[how](d); undo.push(() => d.remove()); live.push(d); };
  const box = `<p>Скидка ${TILL}</p><div class="saleT" role="timer" aria-label="До конца скидки"><span><b data-t="d"></b><i data-w="d"></i></span><span><b data-t="h"></b><i data-w="h"></i></span><span><b data-t="m"></b>мин</span><span><b data-t="s"></b>сек</span></div>`.replace(/<(\/?)i/g, "<$1span");
  document.querySelectorAll('[data-sale="frostholm"]').forEach(e => {
    const was = e.innerHTML, mode = e.dataset.saleTimer; undo.push(() => { e.innerHTML = was; });
    e.innerHTML = `<span class="sale"><s aria-label="Прежняя цена ${OLD}">${OLD}</s> <b aria-label="Цена со скидкой ${NEW}">${NEW}</b>${mode === "box" ? '<span class="saleTag">−180 ₽</span>' : ""}</span>`;
    if (mode === "box") add(e, "after", "saleBox", box);
    if (mode === "line") { const c = e.closest(".card"); add(e.closest(".foot"), "before", "saleLine", 'Скидка закончится через <span data-t="all" style="white-space:nowrap"></span>'); if (c) { c.classList.add("onSale"); undo.push(() => c.classList.remove("onSale")); } }
  });
  const word = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? b : c, two = n => String(n).padStart(2, "0");
  let id; const tick = () => {
    const x = Math.floor((END - Date.now()) / 1000); if (x <= 0) { clearInterval(id); undo.forEach(f => f()); return; }
    const d = Math.floor(x / 86400), h = Math.floor(x / 3600) % 24, m = Math.floor(x / 60) % 60, s = x % 60, W = { d: word(d, "день", "дня", "дней"), h: word(h, "час", "часа", "часов") };
    const T = { d, h: two(h), m: two(m), s: two(s), all: `${d ? `${d} ${W.d} ` : ""}${two(h)}:${two(m)}:${two(s)}` };
    live.forEach(b => { b.querySelectorAll("[data-t]").forEach(e => { e.textContent = T[e.dataset.t]; }); b.querySelectorAll("[data-w]").forEach(e => { e.textContent = W[e.dataset.w]; }); });
  };
  tick(); id = setInterval(tick, 1000);
})();
