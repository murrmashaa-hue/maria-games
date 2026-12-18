/* Печатает, как собирается урок для каждой подтемы: node igry/gen/urok-plan.js [40] */
const fs=require("fs"),vm=require("vm"),R=require("path").join(__dirname,"../../");
["bank/core.js","bank/k2.js","bank/k3.js","bank/k4.js","urok/grammar.js","urok/data.js","konstruktor/catalog.js","urok/lesson.js"].forEach(f=>vm.runInThisContext(fs.readFileSync(R+f,"utf8")));
const d=+(process.argv[2]||40);UROK_LESSON.order().forEach(o=>{const L=UROK_LESSON.build(o.id,d);console.log(o.id.padEnd(6),String(L.total).padStart(3),L.stages.map(s=>s.code+(s.ex?":"+s.ex.k:"")).join(" "),"| дома:",L.homework.map(h=>h.code).join(","))});
