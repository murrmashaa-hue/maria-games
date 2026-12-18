/* Проверка «Банка заданий»: слова и грамматика только из пройденного, структура и ответы */
const fs=require("fs"),vm=require("vm"),R=require("path").join(__dirname,"../../");
vm.runInThisContext(fs.readFileSync(R+"bank/core.js","utf8"));[2,3,4].forEach(g=>vm.runInThisContext(fs.readFileSync(R+`bank/k${g}.js`,"utf8")));
const known=new Set(),NAMES=new Set("alex mr mrs".split(" "));const words=s=>s.replace(/\{[^}]*\}/g," ").replace(/→.*$/g,m=>m.replace(/[а-яё]+/gi," ")).replace(/[_\[\]]/g," ").toLowerCase().replace(/’/g,"'").match(/[a-z][a-z']*(-[a-z]+)*/g)||[];
const has=w=>{if(w.length===1||known.has(w)||NAMES.has(w))return true;const t=[w.replace(/'s$/,""),w.replace(/s'$/,"s"),w.replace(/'(m|re|ll|ve)$/,"")];if(t.some(x=>x!==w&&has(x)))return true;
 if(w.includes("-")&&w.split("-").every(has))return true;const st=[];if(/s$/.test(w))st.push(w.slice(0,-1));if(/es$/.test(w))st.push(w.slice(0,-2));if(/ies$/.test(w))st.push(w.slice(0,-3)+"y");
 if(G>=3&&/ing$/.test(w)){const b=w.slice(0,-3);st.push(b,b+"e",b.slice(0,-1))}if(G===4&&/ed$/.test(w)){const b=w.slice(0,-2);st.push(b,b+"e",b.slice(0,-1),b.replace(/i$/,"y"))}return st.some(x=>known.has(x))};
let G,n=0;const rep=(id,m)=>{n++;console.log(id,m)};
for(G of [2,3,4])BANK[G].mods.forEach((m,a)=>m.subs.forEach((s,b)=>{(s.x+" "+(s.x2||"")).toLowerCase().replace(/’/g,"'").split(/\s+/).forEach(w=>known.add(w));const pos=G*100+a*10+b+1;
 const ex=[...s.p,s.r,s.wr,...(s.p2||[])];if(s.p.length!==4)rep(`${G}-${a}-${b+1}`,"упражнений "+s.p.length);if(new Set(s.p.map(e=>e.k)).size<3)rep(`${G}-${a}-${b+1}`,"мало форматов: "+s.p.map(e=>e.k));
 ex.forEach((e,i)=>{const id=`${G}-${a}-${b+1}-${i+1}`;let all=[];
  if(e.k==="S"){all=[...Object.keys(e.groups),...Object.values(e.groups).flat()];const f=Object.values(e.groups).flat();if(new Set(f).size!==f.length)rep(id,"повтор в группах")}else all=[...(e.items||[]),...(e.text?[e.text]:[]),...(e.extra||[]),...(e.k==="R"?[e.t]:[])];
  if(e.items&&(e.items.length<4))rep(id,"мало заданий");
  if(e.k==="C"||e.k==="R")e.items.forEach(q=>{const o=q.split("|").slice(1);if(o.length<2||new Set(o).size!==o.length)rep(id,"варианты: "+q)});
  if(e.k==="X")e.items.forEach(q=>{if((q.match(/_/g)||[]).length!==2||q.split("|").length!==2||/_[^_]* [^_]*_/.test(q))rep(id,"X: "+q)});
  if(e.k==="M"){const l=e.items.map(x=>x.split("|"));if(l.some(x=>x.length!==2)||new Set(l.map(x=>x[0])).size!==l.length||new Set(l.map(x=>x[1])).size!==l.length)rep(id,"M: пары")}
  if(e.k==="L")e.items.forEach(q=>{if(q.split("|").length!==2||/ /.test(q.split("|")[0]))rep(id,"L "+q)});if(e.k==="W")e.items.forEach(q=>{if(q.split("|").length<2)rep(id,"W "+q)});
  const un=new Set();all.forEach(t=>{let u=t;if(e.k==="W")u=u.replace(/\b[a-z]?( ?_ ?[a-z]*| [a-z]\b)+( [a-z]\b)*/gi," ");words(e.k==="C"||e.k==="R"||e.k==="O"||e.k==="M"||e.k==="X"||e.k==="W"?u:t).forEach(w=>has(w)||un.add(w))});if(un.size)rep(id,"слова: "+[...un].join(", "));
  const txt=all.join(" ¦ ").replace(/’/g,"'");const g=(re,till,nm)=>{const z=txt.match(re);if(z&&pos<till)rep(id,`грамматика ${nm}: ${z[0]}`)};
  g(/\b(was|were|wasn't|weren't)\b/i,452,"was");g(/\b\w+(ked|yed|ved|ped|shed|ched|ted|ned)\b/i,461,"-ed");g(/\bdid(n't)?\b/i,461,"did");g(/\b(going to|will|won't)\b/i,482,"future");g(/\b(i'm|is|are|'re|he's|she's|it's) (not )?(?!wearing|sing|swing|bring|morning|king)\w+ing\b/i,371,"-ing");g(/\b(there is|there are|there's)\b/i,361,"there is");g(/\b(has|hasn't) got\b/i,352,"has got");g(/\b(some|any)\b/i,332,"some");g(/\b(does|doesn't|likes)\b/i,333,"does");g(/\b(these|those)\b/i,342,"these");g(/\bthat\b/i,341,"that");g(/\b(must|mustn't|\w+er than)\b/i,443,"must/-er");g(/\b(the \w+est)\b/i,472,"-est");g(/\bmay\b/i,433,"may");g(/\b(has|have) to\b/i,422,"have to");g(/\bcan('t)?\b/i,233,"can");g(/\b[A-Z][a-z]+'s (?!in|on|a|at|the|under|his|her|my|sad|happy|this|your|like|not|it|got|he|she)\w+/,343,"'s");g(/\b(our|their|his|her)\b/i,321,"his/her");g(/\bwearing\b/i,252,"wearing");
 })}));
console.log("замечаний",n);
