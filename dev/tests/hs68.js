const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:740}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/cdnjs.*three/,r=>r.fulfill({path:path.join(__dirname,'three.min.js'),contentType:'application/javascript'}));await p.route(/fonts|unpkg|emqx|hivemq|mosquitto|eclipse/,r=>r.abort());
 await p.addInitScript(()=>{localStorage.setItem('kff_lang','ko');localStorage.setItem('kff.seen',String(Date.now()));localStorage.setItem('kfoodfight.ko.v2',JSON.stringify({acct:{ph:'z',tail:'1'},nick:'우정',tut:1,cash:1,att:{last:new Date().toDateString(),st:1},shops:[{uid:1,d:'banpo',st:0,name:'A'}],cur:1,home:'banpo'}))});
 await p.goto('file://'+path.resolve(__dirname,'../../index.html'));await p.waitForTimeout(1500);const R=(f,a)=>p.evaluate(f,a);
 await R(()=>{const ids=[HUB.id,'zz'];HSG=hsNew(ids,{[HUB.id]:'우정',zz:'빵또아'},'net');HSG.gid='g1';HSG.turn=1;HSW=null;showHansang();HS_TT.at=Date.now()-80000});
 await p.waitForTimeout(2600);console.log('turn now mine',await R(()=>hsMyTurn()+' zz hand '+HSG.hands.zz.length));
 await R(()=>{hsQuit(true);showHub('banpo')});await p.waitForTimeout(1200);await R(()=>{document.querySelectorAll('.msbtn').forEach(b=>{b.dataset.n='3';b.classList.add('has')});document.querySelector('.hubgrid').scrollIntoView()});await p.waitForTimeout(300);await p.screenshot({path:'msbadge.png'});
 console.log(errs.join('\n')||'no errors');await b.close()})();
