const {chromium}=require('playwright');const SP=process.argv[2];
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:740}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
 await p.route(/cdnjs.*three/,r=>r.fulfill({path:require('path').join(__dirname,'three.min.js'),contentType:'application/javascript'}));await p.route(/fonts|unpkg|emqx|hivemq|mosquitto|eclipse/,r=>r.abort());
 await p.addInitScript(()=>{localStorage.setItem('kff_lang','ko');localStorage.setItem('kff.seen',String(Date.now()));localStorage.setItem('kfoodfight.ko.v2',JSON.stringify({acct:{ph:'z',tail:'1'},nick:'우정',tut:1,cash:1,att:{last:new Date().toDateString(),st:1},shops:[{uid:1,d:'yeomchang',st:0,name:'A'}],cur:1,home:'yeomchang'}))});
 await p.goto('file://'+require('path').resolve(__dirname,'../../index.html'));await p.waitForTimeout(1200);
 for(const n of [1,2,3]){await p.evaluate(n=>hsStartAI(n),n);
  for(let step=0;step<260;step++){
   const st=await p.evaluate(()=>{if(!HSG)return 'gone';if(HSG.winner)return 'win';
     const vis=e=>e&&!e.disabled;const pick=a=>a[Math.floor(Math.random()*a.length)];
     if(!hsMyTurn())return 'wait';
     const r=Math.random();const hand=[...document.querySelectorAll('#hshand .hst')],tab=[...document.querySelectorAll('#hstab .hst.pick')],add=[...document.querySelectorAll('[data-add]')];
     if(r<.08)document.querySelector('#hssort').click();
     else if(r<.45&&hand.length)pick(hand).click();
     else if(r<.55&&tab.length)pick(tab).click();
     else if(r<.62&&add.length)pick(add).click();
     else if(r<.75){const b=document.querySelector('#hsnew');vis(b)&&b.click()}
     else if(r<.8)document.querySelector('#hsundo').click();
     else if(r<.9){/* try a real meld from hand */const m=hsFindMelds(HSW.hand)[0];if(m){HSW.sel=m.map(t=>t.id);hsRender();document.querySelector('#hsnew').click()}}
     else document.querySelector('#hsend').click();
     return 'act'});
   if(st==='gone'||st==='win'){console.log('bots',n,st,'at',step);break}
   await p.waitForTimeout(st==='wait'?1000:30);
   if(errs.length)break;
  }
  await p.evaluate(()=>{document.querySelectorAll('.sheet,.ov').forEach(e=>e.remove());if(HSG)hsQuit(true)});if(errs.length)break}
 const shown=await p.evaluate(()=>document.body.innerText.includes('오류'));
 console.log(errs.join('\n')||'no errors','| 오류표시',shown);await b.close()})();
