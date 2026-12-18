const {chromium}=require('/Users/mariamurasheva/.npm/_npx/9833c18b2d85bc59/node_modules/playwright');
const S='/private/tmp/claude-501/s/026436277175/scratchpad/';
const [,,games,sizes,shots='0',bad='0']=process.argv;
(async()=>{const br=await chromium.launch({channel:'chrome'});
for(const g of games.split(',')) for(const sz of sizes.split(',')){
 const [w,h]=sz.split('x').map(Number);const ctx=await br.newContext({viewport:{width:w,height:h},hasTouch:w<900});const p=await ctx.newPage();const log=[];
 p.on('pageerror',e=>log.push('ERR '+e.message));p.on('response',r=>{if(r.status()>=400)log.push('IMG '+r.url())});
 await p.route('**/igry/'+g+'.html',async r=>{const x=await r.fetch();let t=await x.text();t=t.replace('show() { scene.innerHTML = `<div class="hill">','show() { window.W = words; scene.innerHTML = `<div class="hill">').replace(/(function sentence\(quiz, words[^{]*\{)/,'$1 window.W = words;').replace(/const sentence = (\(quiz, words[^{]*=> \{)/,'const sentence = $1 window.W = words;');await r.fulfill({response:x,body:t})});
 await p.route('**/common.js*',async r=>{const x=await r.fetch();await r.fulfill({response:x,body:await x.text()+';{const o=Quiz.prototype.show;Quiz.prototype.show=function(){window.Z=this;return o.call(this)}}'})});
 await p.goto('http://localhost:8767/igry/'+g+'.html');await p.waitForTimeout(500);
 const vis=s=>p.locator(s+':visible');let n=0,step=0,lastQ='';const over=async tag=>{const o=await p.evaluate(()=>{const r=[];if(document.documentElement.scrollWidth>innerWidth)r.push('PAGEX');document.querySelectorAll('.opt,.tile,.car,.msg,.q,.b span,.kid b').forEach(e=>{if(e.offsetParent&&e.scrollWidth>e.clientWidth+2)r.push(e.className+':'+e.textContent)});const t=document.querySelector('.train');if(t){const a=t.getBoundingClientRect(),c=document.querySelector('.scene').getBoundingClientRect();if(a.right>c.right+1&&!t.getAnimations().length)r.push('TRAINWIDE '+Math.round(a.right-c.right)+' '+t.innerText.replace(/\n/g,' '))}return r});if(o.length)log.push('OVERFLOW '+tag+' '+o.join('|'))};
 const snap=async k=>{if(shots!=='0')await p.screenshot({path:`${S}p_${g}_${w}_${k}.png`})};
 await snap('00');
 for(let it=0;it<600;it++){
  if(await vis('#final').count()){break}
  if(await vis('[data-mode]').count()){await p.locator('[data-mode="'+(process.env.MODE||1)+'"]').click();continue}
  if(await vis('.dice:not(:disabled)').count()){if(n==0)await snap('dice');await p.locator('.dice').click();await p.waitForTimeout(1300);continue}
  if(await vis('#next').count()){await over('after');n++;if(shots==='1')await snap('d'+String(n).padStart(2,'0'));await p.locator('#next').click();await p.waitForTimeout(150);step=0;continue}
  const q=(await p.locator('#q').innerText()).replace(/\n/g,' ');
  if(step===0){await p.waitForTimeout(g==='word-train'?1000:g==='pop-the-balloons'?200:350);await over('q');if(shots==='1')await snap(String(n+1).padStart(2,'0'));log.push((n+1)+'. '+q)}
  step++;
  if(step>40){log.push('STUCK '+q);await snap('stuck');break}
  const bd=bad==='1'&&step===1;
  const r=await p.evaluate(([g,bd])=>{const v=s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent);const z=window.Z;if(!z||z.over)return'wait';
   if(v('.b').length){const b=v('.b').find(x=>x.dataset.ok===(bd?'0':'1')&&!x.dataset.off);if(!b)return'none';b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));return'b '+b.textContent}
   if(v('.kid').length){const o=v('.opt');if(o.length){o[0].click();return'ask '+o[0].textContent}
     const c=document.querySelector('#q').innerText,k=KIDS;let f;const m=c.match(/(has got|hasn’t got) (.*)\./);
     if(/boy|girl/.test(c))f=x=>x.g===(/girl/.test(c)?1:0);else if(m)f=x=>F.find(y=>y.has===m[2]).t(x)===(m[1]==='has got');else{const a=c.match(/got (.*)\?/);if(!a)return'wait';f=x=>F.find(y=>y.has===a[1]).t(x)===/Yes/.test(c)}
     const l=v('.kid').filter(x=>!x.classList.contains('off')),t=l.find(x=>f(k[x.dataset.k])===bd);if(!t)return'wait';t.click();return'k '+t.dataset.k}
   if(z.t.opts){const o=v('.opt').find(x=>bd?x.textContent!==z.t.ans:x.textContent===z.t.ans);o.click();return'o '+o.textContent+(bd?' BAD':'')}
   return 'words '+JSON.stringify(window.W)},[g,bd]);
  if(r.startsWith('words')){let W=JSON.parse(r.slice(6));if(bd)W=[...W].reverse();let i=0;for(const x of W){const t=vis('.tiles .tile').filter({hasText:new RegExp('^'+x.replace(/[.?]/g,'\\$&')+'$')}).first();if(await t.count())await t.click();else log.push('NOTILE '+x);await p.waitForTimeout(40)}await p.waitForTimeout(bd?1150:100);if(bd){await p.evaluate(()=>{});}
   if(!(await vis('#next').count())&&!bd)log.push('NOTOK '+W.join(' '));else if(!bd)log.push('   = '+W.join(' '))}
  else {if(!/^wait/.test(r)&&!/^b /.test(r))log.push('   '+r);await p.waitForTimeout(g==='guess-who'?120:g==='dragon-race'?600:60)}
 }
 await p.waitForTimeout(700);await over('final');await snap('final');
 const fin=await vis('#final').count()?(await p.locator('#final .res').innerText()):'NO FINAL';
 const badl=log.filter(x=>/ERR|IMG|OVERFLOW|STUCK|NOTILE|NOTOK/.test(x));
 console.log(`== ${g} ${sz} tasks ${n} | ${fin} | problems ${badl.length}`);console.log((process.env.V?log:badl).join('\n'));await ctx.close()}
await br.close()})();
