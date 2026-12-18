/* Проверка проходных уроков: слова только из пройденного, картинки на месте, карточки теории есть */
const fs=require("fs"),vm=require("vm"),R=require("path").join(__dirname,"../../");
["bank/core.js","bank/k2.js","bank/k3.js","bank/k4.js","bank/pics.js","urok/grammar.js","urok/data.js"].forEach(f=>vm.runInThisContext(fs.readFileSync(R+f,"utf8")));
const SKIP=new Set("ann ben bill jill kate max pam sam sue tim tom rose paul masha london a b c d e f i s sh ch th ph f-i-sh".split(" "));
const cut = x => { const i = x.indexOf("@{"), j = i >= 0 ? i : x.lastIndexOf("@"); return j >= 0 ? [x.slice(0, j), x.slice(j + 1)] : [x, ""]; };
let n=0;const rep=(id,m)=>{n++;console.log(id,m)};const order=[];for(const g of [2,3,4])BANK[g].mods.forEach((m,a)=>m.subs.forEach((s,b)=>order.push([`${g}-${a}-${b+1}`,s])));
const firstUse={};order.forEach(([id])=>{const u=UROK[id];if(!u)return rep(id,"нет урока");u.gram.forEach(c=>{if(!UROK_GRAM[c])rep(id,"нет карточки "+c);else if(!firstUse[c])firstUse[c]=id})});
const pic=p=>{if(!p)return;if(p[0]==="{"){p.slice(1,-1).replace(/^\d\*/,"").split("@").forEach((x,i)=>{if(i!==1&&!/^#|^clock/.test(x)&&!BANK_PICS[x]&&!fs.existsSync(R+"igry/img/"+x+".webp"))rep("pic","нет "+x)});return}if(!fs.existsSync(R+"igry/img/"+p+".webp"))rep("pic","нет "+p)};
order.forEach(([id,s],k)=>{const u=UROK[id];if(!u)return;const known=new Set();order.slice(0,k+1).forEach(([,t])=>(t.x+" "+(t.x2||"")).toLowerCase().replace(/é/g,"e").replace(/’/g,"'").split(/\s+/).forEach(w=>known.add(w)));
 const ING=k>=order.findIndex(o=>o[0]==="3-7-1"),ED=k>=order.findIndex(o=>o[0]==="4-6-1"),ER=k>=order.findIndex(o=>o[0]==="4-4-3"),stem=w=>[...(ING&&/ing$/.test(w)?[w.slice(0,-3),w.slice(0,-3)+"e",w.slice(0,-4)]:[]),...(ED&&/ed$/.test(w)?[w.slice(0,-2),w.slice(0,-1),w.slice(0,-3),w.slice(0,-3)+"y"]:[]),...(ER&&/(er|est)$/.test(w)?[w.replace(/(er|est)$/,""),w.replace(/(r|st)$/,""),w.replace(/.(er|est)$/,""),w.replace(/i(er|est)$/,"y")]:[])];
 const has=w=>known.has(w)||stem(w).some(x=>known.has(x))||SKIP.has(w)||/^\d/.test(w)||[w.replace(/'s$/,""),w.replace(/s'$/,"s"),w.replace(/'(m|re|ll|ve|d|t)$/,""),w.replace(/n't$/,""),w.replace(/s$/,""),w.replace(/es$/,""),w.replace(/ies$/,"y"),w.replace(/ves$/,"f")].some(x=>x!==w&&known.has(x))||(/-/.test(w)&&w.split("-").every(has));
 const eng=[];const W=u.words?u.words.split(/,\s*(?=[^а-яё\s])/i).map(x=>x.trim()):[];W.forEach(x=>{const m=x.match(/^([^@=]+)(?:@([^=]+))?(?:=(.+))?$/);if(!m)return rep(id,"слово "+x);eng.push(m[1]);pic(m[2]&&m[2].trim());if(!m[2]&&!m[3])rep(id,"ни картинки, ни значения: "+x)});
 u.ex.forEach(x=>{const [t,p]=cut(x);eng.push(t);pic(p)});u.talk.slice(1).forEach(x=>eng.push(x));
 u.gram.forEach(c=>{const G=Object.assign({},UROK_GRAM[c],(u.over||{})[c]);if(!UROK_GRAM[c])return;G.form.forEach(f=>eng.push(f.replace(/\([^)]*\)/g,"")));eng.push(...G.ask.o.filter(o=>!/[а-я]/i.test(o)),...(G.tip||[]).slice(1).map(t=>t.replace(/[а-яё].*$/i,"")))});
 if(!u.can||!u.can.length)rep(id,"нет целей");if(!(u.v||"").split("").every(i=>s.p[+i-1]))rep(id,"v");
 const un=new Set();eng.forEach(t=>(t.replace(/[\[\]{}]/g,"").toLowerCase().replace(/é/g,"e").replace(/’/g,"'").replace(/[а-яё][а-яё ,()-]*/g," ").match(/[a-z][a-z'-]*/g)||[]).forEach(w=>{w=w.replace(/^-+|-+$/g,"");if(w&&!has(w))un.add(w)}));if(un.size)rep(id,"слова: "+[...un].join(", "))});
console.log("замечаний",n);
