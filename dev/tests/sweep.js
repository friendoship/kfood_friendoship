const {chromium}=require('playwright');const SP=process.argv[2];
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await (await b.newContext({viewport:{width:390,height:740}})).newPage();let cur='';const errs=[];p.on('pageerror',e=>errs.push(cur+': '+e.message+' @'+(e.stack||'').split('\n')[1]));
 await p.route(/cdnjs.*three/,r=>r.fulfill({path:require('path').join(__dirname,'three.min.js'),contentType:'application/javascript'}));await p.route(/fonts|unpkg/,r=>r.abort());
 await p.addInitScript(()=>{localStorage.setItem('kff_lang',localStorage.getItem('kff_lang')||'ko');localStorage.setItem('kfoodfight.ko.v2',JSON.stringify({acct:{ph:'z',tail:'1'},nick:'우정',tut:1,styled:1,cash:9000000,rep:40,shops:[{uid:1,d:'noryangjin',st:0,name:'우정 가게',staff:0,alba:0,sign:'wood',decor:[]}],cur:1,home:'noryangjin',pubId:'pz'}))});
 await p.goto('file://'+require('path').resolve(__dirname,'../../index.html'));await p.waitForTimeout(2000);
 const ids=await p.evaluate(()=>DIST.map(d=>d.id));
 for(const id of ids){for(const fn of [`showHub('${id}')`,`showHub('${id}','road')`,`showTown('${id}')`,`(S.shops[0].d='${id}',S.home='${id}',S.cur=1,showGame())`]){cur=id+' '+fn.slice(0,14);try{await p.evaluate(f=>{closeSheet();eval(f)},fn);await p.waitForTimeout(fn.includes('Town')||fn.includes('Game')?900:250);
   const blank=await p.evaluate(()=>document.querySelector('#app').innerText.trim().length);if(blank<5)errs.push(cur+': BLANK')}catch(e){errs.push(cur+' EVAL '+e.message.slice(0,200))}}}
 for(const t of ['seoul','korea']){cur='map '+t;await p.evaluate(t=>{S.mapTab=t;showMap()},t);await p.waitForTimeout(1200)}
 console.log([...new Set(errs)].join('\n')||'no errors');await b.close()})();
