/* Упражнение на весь экран: если у сцены есть картинка-фон, она становится фоном страницы, а рамка исчезает.
   <html data-keep> — предметы привязаны к рисунку сцены, рамка остаётся. На телефоне рамка остаётся всегда. */
{
  const app = document.querySelector(".app"), sc = document.getElementById("scene"), wide = matchMedia("(min-width:861px)"), keepAll = "keep" in document.documentElement.dataset;
  const own = sc && getComputedStyle(sc), url = s => (s && s.match(/url\("?[^")]+"?\)/) || [])[0], css0 = own && !keepAll && url(own.backgroundImage), ar = own && own.aspectRatio.match(/([\d.]+)\s*(?:\/\s*([\d.]+))?/);
  if (ar) sc.style.setProperty("--ar", (ar[1] / (ar[2] || 1)).toFixed(3));
  const put = u => { u ? app.style.setProperty("--bg", u) : app.style.removeProperty("--bg"); };
  /* сцены, которые сами рисуют весь кадр: темнота, дождь, круглое окошко, карта */
  const WHOLE = ".dim,.hole,.rm.dk,.rm.tor,.street";
  const sync = () => {
    const mis = document.querySelector("#intro .misS"); if (mis) return put(url(mis.style.backgroundImage));
    if (!sc || keepAll) return; const b = sc.querySelector(":scope>.bgi,:scope>.bk");
    put((b && url(b.style.backgroundImage)) || css0); sc.classList.toggle("open", wide.matches && !sc.querySelector(WHOLE));
  };
  if (sc) new MutationObserver(sync).observe(sc, { childList: true });
  if (app) { new MutationObserver(sync).observe(app, { childList: true }); wide.addEventListener("change", sync); sync(); }
}
