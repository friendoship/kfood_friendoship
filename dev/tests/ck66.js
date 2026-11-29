const {chromium}=require('playwright');const SP=process.argv[2];
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:740},hasTouch:true})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/cdnjs.*three/,r=>r.fulfill({path:require('path').join(__dirname,'three.min.js'),contentType:'application/javascript'}));await p.route(/fonts|unpkg|emqx|hivemq|mosquitto|eclipse/,r=>r.abort());
 await p.addInitScript(()=>{localStorage.setItem('kff_lang','ko');localStorage.setItem('kff.seen',String(Date.now()));localStorage.setItem('kfoodfight.ko.v2',JSON.stringify({acct:{ph:'z',tail:'1'},nick:'우정',tut:1,cash:100000,att:{last:new Date().toDateString(),st:1},shops:[{uid:1,d:'seochon',st:1,name:'A'}],cur:1,home:'seochon'}))});
 await p.goto('file://'+require('path').resolve(__dirname,'../../index.html'));await p.waitForTimeout(1500);const R=f=>p.evaluate(f);
 console.log('collisions',await R(()=>{let n=0,ex=[];const pre=(a,b)=>a.length<=b.length&&a.every((x,j)=>b[j]===x);DIST.forEach(d=>d.stages.forEach(st=>st.menu.forEach(a=>st.menu.forEach(b=>{if(a!==b&&a.s.length&&pre(a.s,b.s)){n++;if(ex.length<5)ex.push(d.id+':'+a.n+'/'+b.n)}}))));return n+' '+ex.join(',')}));
 console.log(await R(()=>DIST.find(d=>d.id==='seochon').stages.map(s=>s.menu.map(m=>m.n+'['+m.s+']').join(' ')).join('\n')));
 await R(()=>showGame());await p.waitForTimeout(1500);await R(()=>{const b=document.querySelector('#go')||[...document.querySelectorAll('button')].find(x=>/영업 시작/.test(x.textContent));b&&b.click()});await p.waitForTimeout(1200);
 for(let i=0;i<4;i++){await R(()=>{document.querySelectorAll('.veil').forEach(v=>v.remove());const b=document.querySelectorAll('#kit2 .k2t [data-t]')[0];b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));b.click()});await p.waitForTimeout(90)}
 console.log('it',await R(()=>K2.it.length+' running '+G.running));
 await R(()=>{K2.it=[];const m=ST().menu[0];k2Finish(m)});await p.waitForTimeout(300);await p.screenshot({path:'cook.png'});console.log('cap',await R(()=>[document.querySelector('#kit2 .k2cap').textContent,document.querySelector('#cap')&&document.querySelector('#cap').classList.contains('show')]));
 console.log(errs.join('\n')||'no errors');await b.close()})();
