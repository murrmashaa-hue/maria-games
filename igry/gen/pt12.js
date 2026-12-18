/* Автопроверка новых игр: node igry/gen/pt12.js <игры|all> 360x740,820x1180,1280x800 <снимки 0/1> <сначала ошибаться 0/1> [адрес] */
const {chromium}=require('/Users/mariamurasheva/.npm/_npx/9833c18b2d85bc59/node_modules/playwright');
const S='/private/tmp/claude-501/s/026436277175/scratchpad/shots/';require('fs').mkdirSync(S,{recursive:true});
let [,,games,sizes,shots='0',bad='0',base='http://localhost:8767/']=process.argv;if(games==='all')games='hello-friends,birthday-candles,pack-your-school-bag,my-school-day,our-town,busy-people,zoo-champions,where-were-you,look-and-remember,hare-and-tortoise,my-holiday-album,pack-your-suitcase';
(async()=>{const br=await chromium.launch({channel:'chrome'});
for(const g of games.split(','))for(const sz of sizes.split(',')){const[w,h]=sz.split('x').map(Number),ctx=await br.newContext({viewport:{width:w,height:h},hasTouch:w<900}),p=await ctx.newPage(),log=[];let n=0,txt=[];
 p.on('pageerror',e=>log.push('ERR '+e.message));p.on('response',r=>{if(r.status()>=400)log.push('HTTP '+r.url())});
 await p.route('**/common.js*',async r=>{const x=await r.fetch();await r.fulfill({response:x,body:await x.text()+';{const o=Quiz.prototype.show;Quiz.prototype.show=function(){window.Z=this;return o.call(this)}}'})});
 await p.goto(base+'igry/'+g+'.html',{waitUntil:'load'});
 const over=async t=>{const o=await p.evaluate(()=>{const r=[];if(document.documentElement.scrollWidth>innerWidth)r.push('PAGEX');document.querySelectorAll('.opt,.tile,.msg,.q,.say,.pc span,.face span,.lot span,.tc span').forEach(e=>{if(!e.offsetParent)return;if(e.scrollWidth>e.clientWidth+2)r.push('CLIP '+e.className+':'+e.textContent);const s=e.closest('.scene');if(s){const a=e.getBoundingClientRect(),c=s.getBoundingClientRect();if(a.left<c.left-1||a.right>c.right+1||a.top<c.top-1||a.bottom>c.bottom+1)r.push('OUT '+e.className+':'+e.textContent)}});document.querySelectorAll('img').forEach(i=>{if(i.offsetParent&&i.complete&&!i.naturalWidth)r.push('IMG '+i.src)});return r});if(o.length)log.push(t+' '+o.join(' | '))};
 const snap=k=>shots==='1'?p.screenshot({path:`${S}${g}_${w}_${k}.png`}):0;
 for(let i=0;i<40&&!(await p.locator('#final:visible').count());i++){
  await p.waitForTimeout(420);if(await p.locator('#ready:visible').count()){await snap(String(i+1).padStart(2,'0')+'a');await over('look');await p.click('#ready');await p.waitForTimeout(1500)}
  await over('task '+(i+1));await snap(String(i+1).padStart(2,'0'));const q=await p.locator('#q').innerText();
  for(const b of bad==='1'?[1,0]:[0]){const r=await p.evaluate(async b=>{const z=window.Z,t=z.t,W=ms=>new Promise(r=>setTimeout(r,ms)),v=s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent&&!e.disabled);
    if(v('#go').length){const k=b?t.sol%10+1:t.sol;const have=document.querySelectorAll('.cn').length;for(let i=have;i<k;i++)document.querySelector('#plus').click();for(let i=k;i<have;i++)document.querySelector('#minus').click();document.querySelector('#go').click();return 'candles'}
    if(v('.opt').length){const a=String(t.ans);v('.opt').find(x=>b?x.textContent!==a:x.textContent===a).click();return a}
    if(t.build){let w=b?[...t.build].reverse():t.build;if(b&&w.join()===t.build.join())return'skip';for(const x of w){const e=v('.tiles .tile').find(y=>y.textContent===x);if(!e)return'NOTILE '+x;e.click()}if(b)await W(1000);else return t.full;while(document.querySelector('.slots .tile'))document.querySelector('.slots .tile').click();return'bad'}
    if(v('.pc').length){const sl=[...document.querySelectorAll('[data-slot]')];if(b){const e=v('.pc').find(x=>sl.length===1?!x.dataset.to:1);if(!e)return'skip';e.click();if(sl.length>1){if(!document.querySelector('.pc.sel'))e.click();const s=sl.find(s=>s.dataset.slot!==e.dataset.to);s&&s.click()}return'bad'}
      for(const e of v('.pc')){if(!e.dataset.to)continue;if(sl.length===1)e.click();else{if(!e.classList.contains('sel'))e.click();sl.find(s=>s.dataset.slot===e.dataset.to).click()}await W(40)}return'placed'}
    const ok=v('.scene [data-ok="1"]'),no=v('.scene [data-ok="0"]');if(b){if(no[0])no[0].click();return'bad'}ok.forEach(x=>x.click());return'tap '+ok.map(x=>x.textContent||x.getAttribute('aria-label')).join('+')},b);
   if(/NOTILE/.test(r))log.push(r);if(b){await p.waitForTimeout(120);if(r!=='skip'&&!(await p.locator('.msg.no').count()))log.push('нет реакции на ошибку: '+q);await over('wrong');}else txt.push(`${i+1}. ${q.replace(/\s+/g,' ')} => ${r} | ${await p.locator('#fb .msg').innerText().catch(()=>'')}`)}
  await p.waitForTimeout(g==='look-and-remember'?1200:150);await over('after');await snap(String(i+1).padStart(2,'0')+'z');const nx=p.locator('#next');if(!(await nx.count())){log.push('СТОП '+q);break}
  const bb=await nx.boundingBox();if(bb.y+bb.height>h+2)log.push('кнопка ниже экрана '+(i+1));await nx.click();n++}
 await p.waitForTimeout(500);await over('final');await snap('99');const fin=await p.locator('#final .res').innerText().catch(()=>'НЕТ ФИНАЛА');console.log(`== ${g} ${sz}: ${n} заданий | ${fin} | проблем ${log.length}`);if(log.length)console.log('   '+[...new Set(log)].slice(0,14).join('\n   '));if(process.env.V)console.log(txt.join('\n'));await ctx.close()}
await br.close()})();
