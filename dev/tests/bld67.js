const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await (await b.newContext({viewport:{width:390,height:740}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/cdnjs.*three/,r=>r.fulfill({path:path.join(__dirname,'three.min.js'),contentType:'application/javascript'}));await p.route(/fonts|unpkg|emqx|hivemq|mosquitto|eclipse/,r=>r.abort());
 await p.addInitScript(()=>{localStorage.setItem('kff_lang','ko');localStorage.setItem('kff.seen',String(Date.now()));localStorage.setItem('kfoodfight.ko.v2',JSON.stringify({acct:{ph:'z',tail:'1'},nick:'우정',tut:1,cash:100000,att:{last:new Date().toDateString(),st:1},shops:[{uid:1,d:'banpo',st:1,name:'A'}],cur:1,home:'banpo'}))});
 await p.goto('file://'+path.resolve(__dirname,'../../index.html'));await p.waitForTimeout(1500);const R=(f,a)=>p.evaluate(f,a);
 console.log('oksu',await R(()=>{const d=DIST.find(x=>x.id==='oksu');return d&&[d.tier,d.stages.length,d.stages.map(s=>s.ko).join('/')].join(' | ')}));
 await R(()=>showHub('oksu'));await p.waitForTimeout(1000);await p.screenshot({path:'oksu_hub.png'});
 for(const [d,n] of [['banpo','세화여고'],['cheongdam','삼강빌딩'],['cheongdam','동국제약 본사']]){
   await R(d=>showTown(d),d);await p.waitForTimeout(2500);
   const ok=await R(n=>{const e=(window.__ents||[]);return true},n);
   await R(([d,n])=>{showRoom(d,{svc:{'세화여고':'school','삼강빌딩':'samgang','동국제약 본사':'dkhq'}[n],n,foods:['🏫']})},[d,n]);await p.waitForTimeout(2000);
   await R(()=>document.querySelectorAll('.veil').forEach(v=>v.remove()));await p.screenshot({path:'room_'+n+'.png'});
 }
 await R(()=>showTown('oksu'));await p.waitForTimeout(2500);await p.screenshot({path:'oksu_town.png'});
 console.log(errs.join('\n')||'no errors');await b.close()})();
