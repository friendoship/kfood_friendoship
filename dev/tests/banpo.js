const {chromium}=require('playwright');const SP=process.argv[2];
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:740}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/cdnjs.*three/,r=>r.fulfill({path:require('path').join(__dirname,'three.min.js'),contentType:'application/javascript'}));await p.route(/fonts|unpkg|emqx|hivemq|mosquitto|eclipse/,r=>r.abort());
 await p.addInitScript(()=>{localStorage.setItem('kff_lang','ko');localStorage.setItem('kff.seen',String(Date.now()));localStorage.setItem('kfoodfight.ko.v2',JSON.stringify({acct:{ph:'z',tail:'1'},nick:'우정',tut:1,cash:100000,att:{last:new Date().toDateString(),st:1},shops:[{uid:1,d:'banpo',st:0,name:'A'}],cur:1,home:'banpo'}))});
 await p.goto('file://'+require('path').resolve(__dirname,'../../index.html'));await p.waitForTimeout(1500);const R=f=>p.evaluate(f);
 console.log(await R(()=>JSON.stringify([ANI.banpo.map(a=>a.shop),DIST.find(d=>d.id==='banpo').stages.filter(s=>s.local).map(s=>s.ko+':'+s.menu.map(m=>m.n+'['+m.s.join(',')+']').join('/'))])));
 await R(()=>showHub('banpo'));await p.waitForTimeout(800);await p.screenshot({path:'banhub.png'});
 await R(()=>showTown('banpo'));await p.waitForTimeout(2500);await p.screenshot({path:'bantown.png'});
 console.log(errs.join('\n')||'no errors');await b.close()})();
