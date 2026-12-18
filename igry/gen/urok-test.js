/* Автотест проходных уроков: node igry/gen/urok-test.js [id,id|all] [360x740,1280x800] [минуты] [адрес] */
const { chromium } = require("/Users/mariamurasheva/.npm/_npx/9833c18b2d85bc59/node_modules/playwright");
const fs = require("fs"), vm = require("vm"), R = require("path").join(__dirname, "../../");
["bank/core.js", "bank/k2.js", "bank/k3.js", "bank/k4.js", "urok/grammar.js", "urok/data.js", "konstruktor/catalog.js", "urok/lesson.js"].forEach(f => vm.runInThisContext(fs.readFileSync(R + f, "utf8")));
const ids = process.argv[2] && process.argv[2] !== "all" ? process.argv[2].split(",") : UROK_LESSON.order().map(o => o.id);
const sizes = (process.argv[3] || "1280x800").split(","), dur = process.argv[4] || "40", base = process.argv[5] || "http://localhost:8767/";
(async () => {
  const b = await chromium.launch({ channel: "chrome" }); let total = 0;
  for (const sz of sizes) {
    const [w, h] = sz.split("x").map(Number), p = await b.newPage({ viewport: { width: w, height: h } }), err = [];
    p.on("pageerror", e => err.push(e.message)); p.on("response", r => { if (r.status() >= 400) err.push(r.status() + " " + r.url()); });
    for (const id of ids) {
      err.length = 0; const bad = [];
      await p.goto(base + "urok.html?id=" + id + "&d=" + dur, { waitUntil: "load" }); await p.waitForTimeout(150);
      const n = await p.evaluate(() => uLesson.L.stages.length);
      for (let i = 0; i < n; i++) {
        const st = await p.evaluate(i => { const s = uLesson.L.stages[i]; return { code: s.code, kind: s.kind, ex: s.ex || null, part: s.part || null }; }, i);
        if (i) await p.evaluate(i => document.querySelector('[data-go="' + i + '"]').click(), i);
        await p.waitForTimeout(80);
        const chk = await p.evaluate(() => ({ x: document.documentElement.scrollWidth > innerWidth + 1, h: !!document.querySelector(".uCard h2,.uCard h1"), img: [...document.querySelectorAll(".uCard img")].filter(i => i.complete && !i.naturalWidth).map(i => i.src) }));
        if (chk.x) bad.push(st.code + " шире экрана"); if (!chk.h) bad.push(st.code + " нет заголовка"); chk.img.forEach(s => bad.push(st.code + " картинка " + s));
        if (st.kind === "gr") {
          const r = await p.evaluate(() => { const out = [], s = uLesson.L.stages[uLesson.at()]; document.querySelectorAll(".uGram").forEach((g, k) => { const G = Object.assign({}, UROK_GRAM[s.cards[k]], uLesson.L.over[s.cards[k]] || {}), b = [...g.querySelectorAll(".uAsk .opt")].find(x => x.textContent === G.ask.o[0]); if (!b) { out.push("нет верного варианта"); return; } b.click(); if (g.querySelector(".uRule").hidden) out.push("правило не открылось"); if (k === 0 && !g.querySelectorAll(".uSee li").length) out.push("нет примеров"); }); return out; });
          r.forEach(x => bad.push("gr " + x));
        }
        if (st.ex && st.ex.k === "A") {
          for (let k = 0; k < st.ex.items.length; k++) {
            const ok = await p.evaluate(a => { const b = [...document.querySelectorAll("#bkStage .opt")].find(x => x.dataset.v === a); if (!b) return false; b.click(); return true; }, st.ex.items[k].split("|")[1]);
            if (!ok) { bad.push(st.code + " A: нет ответа " + k); break; }
            await p.waitForTimeout(30); await p.evaluate(() => document.querySelector("#bkNext").click()); await p.waitForTimeout(30);
          }
          const r = await p.evaluate(c => uLesson.res[c], st.code); if (!r || r.good !== r.n) bad.push(st.code + " A итог " + JSON.stringify(r));
        }
        if (st.kind === "nw") { const cnt = st.part.length; for (let k = 0; k < cnt * 3 && !(await p.$(".uSumW")); k++) { await p.click("#uW1"); await p.waitForTimeout(20); } const n = await p.$$eval(".uSumW li", x => x.length).catch(() => 0); if (n !== cnt) bad.push("nw: слов в итоге " + n + " из " + cnt); }
        if (st.kind === "ow") { await p.$$eval(".uFlip", b => b.forEach(x => x.click())); const n = await p.$$eval(".uFlip.open", x => x.length); if (n !== st.part.length) bad.push("ow " + n); }
        if (st.kind === "rf") { await p.evaluate(() => document.querySelectorAll('.uSelf [data-k="yes"]').forEach(b => b.click())); if (await p.isHidden(".uEnd")) bad.push("rf: финал не показался"); }
        if (st.kind === "gm") {
          await p.waitForTimeout(700);
          const g = await p.evaluate(() => { const f = document.querySelector(".uGame iframe"); try { const d = f.contentDocument, bk = d.querySelector(".back"); return { ok: !!d.querySelector("main"), back: bk ? getComputedStyle(bk).display : "none" }; } catch (e) { return { ok: false }; } });
          if (!g.ok) bad.push("игра не загрузилась"); if (g.back !== "none") bad.push("в игре видна кнопка «назад»");
        }
      }
      const all = [...bad, ...err]; total += all.length; console.log(id + " " + sz + " этапов " + n + (all.length ? " | " + all.join(" ; ") : " ok"));
    }
    await p.close();
  }
  console.log("проблем", total); await b.close();
})();
