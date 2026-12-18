/* Подписка mariagames.ru: замок на платных страницах и вход по почте.
   Подключается в <head> платных страниц (без defer), чтобы игра не мелькала до проверки.
   Доступ хранится в браузере: mgSid — сессия, mgAcc — {until, checked, email}.
   Если сервер не отвечает, а в браузере записано, что подписка оплачена, страница открывается. */
(function () {
  var API = "https://maria-games-bot.mariagames.workers.dev";
  var PRICE = 449;
  var LS = window.localStorage, D = document, now = Date.now();
  function get(k) { try { return JSON.parse(LS.getItem(k) || "null"); } catch (e) { return null; } }
  function set(k, v) { try { LS.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var MG = window.MG = window.MG || {};
  MG.api = API; MG.price = PRICE;
  /* опечатки в домене почты: yande.ru → yandex.ru, gmial.com → gmail.com */
  MG.emailFix = function (email) {
    var m = /^([^@\s]+)@([^@\s]+)$/.exec(String(email || "").trim().toLowerCase()); if (!m) return null;
    var dom = m[2], best = null, bd = dom.length <= 6 ? 2 : 3, L = ["yandex.ru", "ya.ru", "mail.ru", "gmail.com", "bk.ru", "inbox.ru", "list.ru", "rambler.ru", "icloud.com", "outlook.com", "hotmail.com", "yahoo.com", "internet.ru", "me.com", "yandex.com", "googlemail.com"];
    if (L.indexOf(dom) >= 0) return null;
    function lev(a, b) { var d = [], i, j; for (i = 0; i <= a.length; i++) { d[i] = [i]; } for (j = 1; j <= b.length; j++) d[0][j] = j;
      for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; }
    for (var k = 0; k < L.length; k++) { var x = lev(dom, L[k]); if (x < bd && (x === 1 || L[k].length > 6)) { bd = x; best = L[k]; } }
    if (/^(yandex|gmail|rambler)\.[a-z]+$/.test(dom)) best = { yandex: "yandex.ru", gmail: "gmail.com", mail: "mail.ru", rambler: "rambler.ru" }[dom.split(".")[0]];
    return best && best !== dom ? m[1] + "@" + best : null;
  };
  /* показывает «возможно, вы имели в виду …»; возвращает true, если нужно остановиться */
  MG.askFix = function (inp, el) {
    var v = inp.value.trim(), f = MG.emailFix(v);
    if (!f || inp.getAttribute("data-ok") === v) return false;
    inp.setAttribute("data-ok", v);
    el.className = (el.className || "").replace(/\s*err/g, "") + " err"; el.textContent = "Проверьте почту: возможно, вы имели в виду ";
    var a = D.createElement("a"); a.href = "#"; a.textContent = f; a.onclick = function (e) { e.preventDefault(); inp.value = f; inp.setAttribute("data-ok", f); el.textContent = "Исправлено: " + f + ". Нажмите кнопку ещё раз."; };
    el.appendChild(a); el.appendChild(D.createTextNode("? Если адрес верный, нажмите кнопку ещё раз."));
    return true;
  };
  /* ответ на «прислать ссылку»: если доступа нет, письмо не отправляется, показываем ссылку на оплату */
  MG.loginNote = function (el, email, j) {
    el.textContent = "";
    if (j && j.active === false) {
      el.className = (el.className || "").replace(/\s*err/g, "") + " err";
      el.appendChild(D.createTextNode("На почту " + email + " доступ не открыт. Проверьте адрес или "));
      var a = D.createElement("a"); a.href = (/\/igry\//.test(location.pathname) ? "../" : "") + "podpiska.html?email=" + encodeURIComponent(email); a.textContent = "откройте доступ"; el.appendChild(a);
      el.appendChild(D.createTextNode("."));
    } else el.textContent = "Письмо со ссылкой для входа отправлено на " + email + ". Проверьте почту и папку «Спам». Ссылка действует 1 час.";
  };
  MG.access = function () { var a = get("mgAcc"); return a && a.until > Date.now() ? a : null; };
  MG.sid = function () { return get("mgSid"); };
  MG.check = function () {
    var sid = MG.sid(); if (!sid) return Promise.resolve(null);
    return fetch(API + "/auth/me?s=" + encodeURIComponent(sid), { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.ok) { LS.removeItem("mgSid"); LS.removeItem("mgAcc"); return { active: false }; }
      var a = { until: j.active ? j.until : 0, checked: Date.now(), email: j.email }; set("mgAcc", a); return { active: j.active, until: j.until, email: j.email };
    });
  };
  MG.login = function (email) {
    set("mgBack", location.href);
    return fetch(API + "/auth/start", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: email }) }).then(function (r) { return r.json(); }).then(function (j) { if (j.error === "slow") throw new Error("slow"); return j; });
  };
  MG.logout = function () {
    var sid = MG.sid(); LS.removeItem("mgSid"); LS.removeItem("mgAcc");
    if (sid) fetch(API + "/auth/logout", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ s: sid }) }).catch(function () {});
  };
  MG.date = function (t) { return new Date(t).toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" }); };

  /* Страница без замка (podpiska.html, vhod.html) только берёт MG */
  var me = D.currentScript; if (!me || me.getAttribute("data-lock") === null) return;

  /* демо урока из конструктора открыто без подписки: урок сам покажет только первые этапы */
  if (/\/urok\.html$/.test(location.pathname) && /[?&]demo=1(&|$)/.test(location.search)) return;
  var root = /\/igry\//.test(location.pathname) ? "../" : "";
  var css = D.createElement("style");
  css.textContent =
    "html.mgLock body>*:not(#mgGate){filter:blur(7px);pointer-events:none;user-select:none}" +
    "html.mgLock body{overflow:hidden}" +
    "#mgGate{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:18px;background:rgba(45,49,66,.32);font-family:Manrope,system-ui,sans-serif;color:#2D3142}" +
    "#mgGate .box{width:min(460px,100%);max-height:calc(100vh - 36px);overflow:auto;background:#FBFBF8;border-radius:26px;padding:26px 24px 22px;box-shadow:0 20px 60px rgba(45,49,66,.3);text-align:center}" +
    "#mgGate .ic{width:54px;height:54px;margin:0 auto 10px;border-radius:50%;background:#F6EEDC;display:grid;place-items:center;font-size:26px}" +
    "#mgGate h2{margin:0 0 8px;font-size:23px;line-height:1.2;font-weight:800}" +
    "#mgGate p{margin:0 0 12px;font-size:15.5px;line-height:1.5;color:#4A4F5E}" +
    "#mgGate .pr{font-weight:800;font-size:20px;color:#2D3142;margin:4px 0 14px}" +
    "#mgGate a.b,#mgGate button.b{display:block;width:100%;box-sizing:border-box;border:0;border-radius:999px;padding:14px 18px;font:700 16px Manrope,system-ui,sans-serif;cursor:pointer;text-decoration:none;margin:0 0 9px}" +
    "#mgGate .b1{background:#2D3142;color:#fff}#mgGate .b2{background:#E9EEF2;color:#2D3142}" +
    "#mgGate form{display:none;margin:4px 0 10px}#mgGate.in form{display:block}#mgGate.in .b2{display:none}" +
    "#mgGate input{width:100%;box-sizing:border-box;border:1.5px solid #CBD3DB;border-radius:14px;padding:12px 14px;font:600 16px Manrope,system-ui,sans-serif;margin:0 0 9px;background:#fff;color:#2D3142}" +
    "#mgGate .msg{font-size:14.5px;color:#2c5f39;margin:2px 0 10px;min-height:0}#mgGate .msg.err{color:#A2412C}" +
    "#mgGate .sm{font-size:13.5px;color:#6A7080;margin:6px 0 0}#mgGate .sm a{color:#9A6A12}";
  D.head.appendChild(css);

  function lock() {
    D.documentElement.classList.add("mgLock");
    if (D.getElementById("mgGate") || !D.body) return;
    var g = D.createElement("div"); g.id = "mgGate"; g.setAttribute("role", "dialog"); g.setAttribute("aria-modal", "true"); g.setAttribute("aria-labelledby", "mgT");
    g.innerHTML =
      '<div class="box"><div class="ic" aria-hidden="true">🔒</div>' +
      '<h2 id="mgT">Доступно после оплаты</h2>' +
      '<p>Все игры-задания для 2–4 классов, готовые уроки, личный кабинет с расписанием и конструктор своих игр. Доступ на 30 дней, оплата разовая, без автосписаний.</p>' +
      '<div class="pr">' + PRICE + ' ₽ за 30 дней</div>' +
      '<a class="b b1" href="' + root + 'podpiska.html">Открыть доступ</a>' +
      '<button class="b b2" type="button">Я уже оплатил(а) — войти</button>' +
      '<form novalidate><input class="ym-disable-keys" type="email" name="email" placeholder="Почта, указанная при оплате" autocomplete="email" required><button class="b b1" type="submit">Прислать ссылку для входа</button></form>' +
      '<div class="msg" role="status"></div>' +
      '<p class="sm">Бесплатно: <a href="' + root + 'igry/word-wheel-letter-teams.html">Колесо слов</a>, <a href="' + root + 'igry/guess-who.html">Guess Who!</a>, <a href="' + root + 'igry/can-you-save-the-day.html">Can You Save the Day?</a>, <a href="' + root + 'bank-zadanij.html">банк заданий</a>.<br><a href="' + root + 'besplatnye-materialy.html">← Все задания</a></p></div>';
    D.body.appendChild(g);
    var msg = g.querySelector(".msg"), form = g.querySelector("form"), inp = g.querySelector("input");
    g.querySelector(".b2").onclick = function () { g.classList.add("in"); inp.focus(); };
    form.onsubmit = function (e) {
      e.preventDefault(); var em = inp.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { msg.className = "msg err"; msg.textContent = "Проверьте адрес почты."; return; }
      if (MG.askFix(inp, msg)) return;
      msg.className = "msg"; msg.textContent = "Отправляю…";
      MG.login(em).then(function (j) { msg.className = "msg"; MG.loginNote(msg, em, j); })
        .catch(function () { msg.className = "msg err"; msg.textContent = "Не получилось связаться с сервером. Попробуйте ещё раз через минуту."; });
    };
  }
  function unlock() { D.documentElement.classList.remove("mgLock"); var g = D.getElementById("mgGate"); if (g) g.remove(); }

  var a = get("mgAcc"), open = !!(a && a.until > now);
  if (!open) { D.documentElement.classList.add("mgLock"); if (D.body) lock(); else D.addEventListener("DOMContentLoaded", lock); }
  /* Проверка на сервере: сразу, если доступа нет, и раз в 6 часов, если есть */
  if (MG.sid() && (!open || !a.checked || now - a.checked > 6 * 3600 * 1000)) {
    MG.check().then(function (r) { if (!r) return; if (r.active) unlock(); else if (D.body) lock(); else D.addEventListener("DOMContentLoaded", lock); }).catch(function () {});
  }
})();
