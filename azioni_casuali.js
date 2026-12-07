// Prova con azioni casuali su tutti i comandi della pagina: scenari, ore (anche una alla volta), pagine, forma delle caselle,
// perdita del segnale, apertura automatica, presa visione, suono, avvio, log ricevuto, salvataggi. Si ferma al primo errore.
// Rodolfo Berretti, ORCID 0009-0008-3313-1951 · licenza MIT (codice). Uso: node azioni_casuali.js [numero di azioni per pagina]
const path=require('path');const {chromium}=require('playwright');const ROOT=__dirname;const ES=s=>path.join(ROOT,`marte-log-scenario-${s}.rcap.gz`);let fail=0;
(async()=>{const b=await chromium.launch();for(const f of ['it.html','en.html'].map(x=>path.join(ROOT,x))){const c=await b.newContext({acceptDownloads:true});const p=await c.newPage({viewport:{width:1366,height:900}});
 const errs=[];p.on('pageerror',e=>errs.push(e.stack.split('\n').slice(0,2).join(' | ')));p.on('console',m=>{if(m.type()==='error'&&!/fonts|ERR_|Failed to load/.test(m.text()))errs.push('console: '+m.text())});p.on('download',d=>d.cancel().catch(()=>{}));
 await p.goto('file://'+f);await p.waitForTimeout(600);let seed=12345;const rnd=n=>{seed=(seed*1103515245+12345)%2147483648;return seed%n};
 const acts=[];const N=+process.argv[2]||3000;seed=12345+Date.now()%100000;let k=0;
 for(k=0;k<N;k++){const a=rnd(20);let d='';
  try{switch(a){
   case 0:d='scenario';await p.evaluate(s=>window.__marte.setScen(s),rnd(2)?'A':'B');break;
   case 1:case 2:d='passo';await p.evaluate(t=>window.__marte.step(t),rnd(61));break;
   case 3:case 4:d='pagina';await p.evaluate(pg=>{const g=document.querySelector(`#fig g[data-p="${pg}"]`);if(g)g.dispatchEvent(new MouseEvent('click',{bubbles:true}))},rnd(5)-1);break;
   case 5:d='caselle';await p.selectOption('#cellmode',['cn','cs','s'][rnd(3)]);break;
   case 6:d='perdita';await p.evaluate(()=>{const x=document.getElementById('losschk');x.checked=!x.checked;x.dispatchEvent(new Event('change'))});break;
   case 7:d='presa visione';await p.evaluate(()=>{const x=document.getElementById('ack');if(x&&!x.disabled)x.click()});break;
   case 8:d='auto';await p.evaluate(()=>{const x=document.getElementById('auto');if(x){x.checked=!x.checked;x.dispatchEvent(new Event('change'))}});break;
   case 9:d='suono';await p.evaluate(()=>{const x=document.getElementById('snd');x.checked=!x.checked;x.dispatchEvent(new Event('change'))});break;
   case 10:d='avvia/pausa';await p.evaluate(()=>{const x=document.getElementById('play');if(x)x.click()});await p.waitForTimeout(rnd(3)*120);break;
   case 11:d='apri log';await p.setInputFiles('#rxfile',ES(rnd(2)?'A':'B'));await p.waitForTimeout(60);break;
   case 12:d='naviga log';await p.evaluate(r=>{const ids=['rxprev','rxnext','rxhot','rxclose'];const v=document.getElementById('rxview');if(v.hidden)return;if(r<4)document.getElementById(ids[r]).click();else{const s=document.getElementById('rxsl');s.value=r*7%61;s.dispatchEvent(new Event('input'))}},rnd(6));break;
   case 13:d='salva';await p.evaluate(r=>{const id=['save','savelog','savearch','rxsave'][r];const x=document.getElementById(id);if(x&&!x.disabled&&x.offsetParent)x.click()},rnd(4));await p.waitForTimeout(30);break;
   case 14:d='tabella/variazioni';await p.evaluate(()=>{const rows=document.querySelectorAll('#fig [data-i], #fig g[data-row], #tab tr');const r=rows[Math.floor(Math.random()*rows.length)];if(r)r.dispatchEvent(new MouseEvent('click',{bubbles:true}))});break;
   case 16:case 17:case 18:case 19:d='avanti di un\'ora';await p.evaluate(()=>{const M=window.__marte;const c=M.st().cur;M.step(c>=60?0:c+1)});break;
   case 15:d='altri tasti';await p.evaluate(r=>{const bs=[...document.querySelectorAll('button')].filter(x=>!x.disabled&&x.offsetParent&&!['savelog','savearch','rxsave','save','rxlog'].includes(x.id));const x=bs[r%bs.length];if(x)x.click()},rnd(1000));break;}
  }catch(e){errs.push('azione '+d+': '+e.message.split('\n')[0])}
  acts.push(d);if(errs.length)break}
 await p.waitForTimeout(500);
 console.log(`${errs.length?'FALLITA ':'SUPERATA'}  ${path.basename(f)}: ${k} azioni casuali, errori ${errs.length}`);if(errs.length)fail++;errs.slice(0,5).forEach(e=>console.log('  ',e));if(errs.length)console.log('   ultime azioni:',acts.slice(-8).join(' → '));await c.close()}
 await b.close();process.exit(fail?1:0)})();
