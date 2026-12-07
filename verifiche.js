// Verifiche automatiche della demo «Una geometria variabile per la rappresentazione intuitiva, leggibile e fedele dei file di log di sistemi complessi»
// Rodolfo Berretti, ORCID 0009-0008-3313-1951 · licenza MIT (codice)
// Uso: npm install, poi npm test (oppure: node verifiche.js). Esce con codice 1 se una verifica fallisce.
const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
const ROOT=__dirname,ES=s=>path.join(ROOT,`marte-log-scenario-${s}.rcap.gz`);
// testi attesi nelle due lingue della pagina
const LANG={it:{page:'it.html',rej:'malformato|Non è un file|nessun|decomprimere|supera|limite',blk:'FOTOGRAMMA NON VERIFICATO',nt:'non trasmesso',reg:'ultimo fotogramma ricevuto T\\+50 h; interruzione constatata a T\\+51 h',regb:'Registro della base'},
            en:{page:'en.html',rej:'malformed|Not an R.C.A.P.|no frames|no verified|decompress|exceeds|limit',blk:'FRAME NOT VERIFIED',nt:'not transmitted',reg:'last frame received T\\+50 h; interruption noticed at T\\+51 h',regb:'Base register'}};
const langs=process.argv.slice(2).filter(a=>LANG[a]);
const results=[];let TAG='';const check=(n,ok,det)=>{results.push({n:TAG+n,ok,det});console.log(`${ok?'SUPERATA':'FALLITA '}  ${TAG}${n}${det?'  ·  '+det:''}`)};
async function run(b,lg){const X=LANG[lg],PAGE='file://'+path.join(ROOT,X.page);TAG=`[${X.page}] `;console.log(`\n== ${X.page}`);const ctx=await b.newContext({acceptDownloads:true});const p=await ctx.newPage({viewport:{width:1366,height:1500}}); const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(PAGE);await p.waitForTimeout(800);
 const ev=(fn,arg)=>p.evaluate(fn,arg);const b64=s=>fs.readFileSync(ES(s)).toString('base64');
 const load=`const bin=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));`;

 // 1. file di esempio: struttura, impronte, coincidenza con i dati della simulazione
 for(const sc of ['A','B']){const r=await ev(new Function('a',load+`return (async()=>{const M=window.__marte;const R=await M.readTx(bin(a.f).buffer);M.setScen(a.sc);const T=await M.buildTx();const R2=await M.readTx(T.plain.buffer.slice(0));
   const same=R.fr.length===R2.fr.length&&R.fr.every((x,k)=>x.hash===R2.fr[k].hash);return {n:R.fr.length,ok:R.fr.filter(x=>x.ok).length,all:R.okAll,same,size:a.size}})()`),{f:b64(sc),sc,size:fs.statSync(ES(sc)).size});
  check(`Esempio ${sc}: 61 fotogrammi, impronte verificate, uguale ai dati della simulazione`,r.n===61&&r.ok===61&&r.all&&r.same,`${r.size} byte, ${r.ok}/${r.n} impronte, file ${r.all?'verificato':'NON verificato'}`)}

 for(const sc of ['A','B']){
  // 2. figure ricostruite identiche a quelle di bordo
  const f=await ev(async sc=>{const M=window.__marte;M.setScen(sc);const T=await M.buildTx();const R=await M.readTx(T.file.buffer.slice(0));
   const ref=[];for(let f=0;f<M.NF;f++)for(const q of [-1,0,1,2,3])ref.push(M.figSVG(f,q,Infinity).svg.replace(/<animate[^>]*\/>/g,''));const B=await M.rebuildLog(R);return [ref.filter(s=>B.doc.includes(s)).length,ref.length]},sc);
  check(`Scenario ${sc}: figure ricostruite alla base identiche a quelle di bordo`,f[0]===f[1],`${f[0]} su ${f[1]}`);
  // 3. tabella cifra per cifra
  const t=await ev(async sc=>{const M=window.__marte;M.setScen(sc);const T=await M.buildTx();const R=await M.readTx(T.file.buffer.slice(0));const L=M.rxLoad(R);
   const cells=h=>{const d=document.createElement('table');d.innerHTML=h;return [...d.querySelectorAll('tr')].map(tr=>[...tr.children].map(c=>c.textContent.trim()).join('|'))};
   let rows=0,diff=0;for(let k=0;k<R.fr.length;k++){const a=cells(M.tableHTML(k,-1)),b=M.withRx(L,()=>cells(M.rxTable(L,k)));for(let j=0;j<Math.max(a.length,b.length);j++){rows++;if(a[j]!==b[j])diff++}}return [rows,diff]},sc);
  check(`Scenario ${sc}: tabella dei valori alla base uguale cifra per cifra a quella di bordo`,t[1]===0&&t[0]>0,`${t[0]} righe, ${t[1]} differenze`);
  // 4. un bit alterato nel codice e in un valore
  const m=await ev(async ([sc,blk])=>{const M=window.__marte;M.setScen(sc);const T=await M.buildTx();const out=[];
   for(const where of ['codice','valore']){const pl=T.plain.slice();let pos=10;for(let k=0;k<30;k++){const L=pl[pos]<<8|pl[pos+1];pos+=2+L;const V=pl[pos]<<8|pl[pos+1];pos+=2+V+32}const L30=pl[pos]<<8|pl[pos+1];pl[where==='codice'?pos+2+7:pos+2+L30+2+100]^=1;
    const R=await M.readTx(pl.buffer);const L=M.rxLoad(R);const S=M.rxSection(L,30),S2=M.rxSection(L,31);
    out.push(!R.okAll&&R.fr.map((x,k)=>x.ok?null:k).filter(x=>x!==null).join()==='30'&&!S.ok&&!/<svg/.test(S.html)&&new RegExp(blk).test(S.html)&&S2.ok&&/<svg/.test(S2.html))}return out},[sc,X.blk]);
  check(`Scenario ${sc}: un bit alterato (nel codice e in un valore) viene rilevato e il fotogramma bloccato`,m.every(x=>x),`codice ${m[0]?'sì':'no'}, valore ${m[1]?'sì':'no'}`)}

 // 5. file malformati
 // file costruiti apposta per occupare memoria: una bomba gzip (80 MB di zeri compressi) e un file compresso oltre 16 MB
 const zlib=require('zlib');const bomb=zlib.gzipSync(Buffer.concat([Buffer.from('RCAPLOG2'),Buffer.alloc(80*1048576)]),{level:9}).toString('base64');
 const big=zlib.gzipSync(require('crypto').randomBytes(17*1048576),{level:0}).toString('base64');
 const mal=await ev(async ([REJ,BOMB,BIG])=>{const M=window.__marte;const bin=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));M.setScen('A');const T=await M.buildTx();const P=T.plain,body=P.slice(0,P.length-32);const sh=async b=>new Uint8Array(await crypto.subtle.digest('SHA-256',b));const seal=async x=>new Uint8Array([...x,...await sh(x)]);
  const rej=async buf=>{try{const R=await M.readTx(buf.buffer||buf);M.rxLoad(R);return false}catch(e){return new RegExp(REJ).test(e.message)}};const L0=body[10]<<8|body[11];const c={};
  c['troncato']=await rej(P.slice(0,P.length-100));c['troppo corto']=await rej(P.slice(0,20));c['byte in più']=await rej(await seal(new Uint8Array([...body,1,2,3])));
  {const x=body.slice();x[9]=62;c['62 fotogrammi dichiarati']=await rej(await seal(x))}{const x=body.slice();x[8]=0;x[9]=0;c['zero fotogrammi']=await rej(await seal(x))}
  {const x=body.slice();x[10]=0;x[11]=10;c['lunghezza del codice']=await rej(await seal(x))}{const x=body.slice();x[12+L0]=1144>>8;x[13+L0]=1144&255;c['143 valori']=await rej(await seal(x))}
  {const cc=new Uint8Array([...body.slice(12,12+L0),0]),v=body.slice(14+L0,14+L0+1152),h=await sh(new Uint8Array([...cc,...v]));const nb=new Uint8Array([...body.slice(0,10),(L0+1)>>8,(L0+1)&255,...cc,4,128,...v,...h,...body.slice(14+L0+1152+32)]);c['struttura errata con impronta rifatta']=await rej(await seal(nb))}
  {let pos=10;const fr=[];for(let k=0;k<61;k++){const L=body[pos]<<8|body[pos+1];const len=2+L+2+1152+32;fr.push(body.slice(pos,pos+len));pos+=len}c['fotogrammi fuori ordine']=await rej(await seal(new Uint8Array([...body.slice(0,10),...[fr[1],fr[0],...fr.slice(2)].flatMap(x=>[...x])])))}
  {const z=T.file.slice();z[20]^=255;z[40]^=255;c['compressione danneggiata']=await rej(z)}const lim=async (buf,re)=>{try{M.rxLoad(await M.readTx(buf.buffer||buf));return false}catch(e){return re.test(e.message)}};
  c['bomba gzip, fermata dal limite di 64 MB']=await lim(bin(BOMB),/64 MB/);c['file compresso oltre il limite di 16 MB']=await lim(bin(BIG),/16 MB/);{const x=body.slice();x[8]=255;x[9]=255;c['65535 fotogrammi, oltre il limite']=await lim(await seal(x),/20000/)}
  c['non è un log']=await rej(new TextEncoder().encode('questo non è un file di log, è solo testo qualsiasi..... not a log file'));
  let r=0,u=0;for(let k=0;k<300;k++){const g=new Uint8Array(10+Math.floor(Math.random()*3000));crypto.getRandomValues(g);if(k%3===0)g.set(new TextEncoder().encode('RCAPLOG2'));try{M.rxLoad(await M.readTx(g.buffer))}catch(e){if(new RegExp(REJ).test(e.message))r++;else u++}}
  return {c,r,u}},[X.rej,bomb,big]);
 const fail=Object.entries(mal.c).filter(([k,v])=>!v).map(([k])=>k);
 check('File malformati rifiutati senza interpretarli',fail.length===0,`${Object.keys(mal.c).length-fail.length} su ${Object.keys(mal.c).length}${fail.length?' · non rifiutati: '+fail.join(', '):''}`);
 check('300 file casuali rifiutati, nessun errore imprevisto',mal.r===300&&mal.u===0,`rifiutati ${mal.r}, errori imprevisti ${mal.u}`);

 // 6. formato precedente RCAPLOG1
 const v1=await ev(async NT0=>{const M=window.__marte;M.setScen('A');const sh=async b=>new Uint8Array(await crypto.subtle.digest('SHA-256',b));const parts=[...new TextEncoder().encode('RCAPLOG1'),0,61];
  for(let f=0;f<61;f++){const c=M.encode(f);parts.push(c.length>>8,c.length&255,...c,...await sh(c))}const body=new Uint8Array(parts);const R=await M.readTx(new Uint8Array([...body,...await sh(body)]).buffer);const L=M.rxLoad(R);
  return R.okAll&&R.fr.every(x=>x.ok)&&M.withRx(L,()=>M.rxTable(L,0)).includes(NT0)},X.nt);
 check('Il formato precedente RCAPLOG1 (senza valori) si legge ancora',v1,'');

 // 7. suoni nella rilettura: avanti sì, indietro e cursore no
 for(const [sc,exp] of [['A','42,43,44'],['B','36,41,42,44,50,55']]){await p.setInputFiles('#rxfile',ES(sc));await p.waitForTimeout(400);
  const s=await ev(()=>{const M=window.__marte,$=id=>document.getElementById(id);$('snd').checked=true;const got=[];for(let k=1;k<61;k++){$('rxnext').click();const R=M.getRX();if(R.lastSnd)got.push(R.X0[R.k].t)}
   let back=0;M.getRX().lastSnd=null;for(let k=0;k<10;k++){$('rxprev').click();if(M.getRX().lastSnd)back++}const sl=$('rxsl');sl.value=43;sl.dispatchEvent(new Event('input'));return {got:got.join(),back,slider:M.getRX().lastSnd}});
  check(`Scenario ${sc}: 3 toni nella rilettura del log agli stessi orari dal vivo`,s.got===exp&&s.back===0&&!s.slider,`T+ ${s.got} · indietro ${s.back} · cursore ${s.slider?'suona':'muto'}`)}

 // 8. perdita del segnale: registro della base e salvataggio dell'ultimo fotogramma ricevuto
 await ev(()=>{const M=window.__marte;M.setScen('A');M.step(55)});await p.check('#losschk');await p.waitForTimeout(200);
 const riga=await p.textContent('#loss');const [d]=await Promise.all([p.waitForEvent('download'),p.click('#save')]);const html=fs.readFileSync(await d.path(),'utf8');
 check('Perdita del segnale: registro della base e salvataggio del solo ultimo fotogramma ricevuto',new RegExp(X.reg).test(riga)&&/T\+50 h<\/h1>/.test(html)&&html.includes(X.regb),d.suggestedFilename());
 await p.uncheck('#losschk');

 // 9. impaginazione: nessuna scritta fuori dalla figura o sovrapposta; angoli visivi
 const lay=await ev(async()=>{const M=window.__marte;let bad=[];let minName=99;
  for(const sc of ['A','B'])for(const fr of [0,43,58])for(let pg=0;pg<4;pg++){M.setScen(sc);M.step(fr);document.querySelector(`#fig g[data-p="${pg}"]`).dispatchEvent(new MouseEvent('click',{bubbles:true}));await new Promise(r=>setTimeout(r,30));
   const s=document.querySelector('#fig'),H=s.viewBox.baseVal.height;const T=[...s.querySelectorAll('text')].filter(t=>!t.closest('g[data-p]'));
   const bb=T.map(t=>{const b=t.getBBox(),tr=t.getAttribute('transform');if(!tr)return {s:t.textContent,x1:b.x,x2:b.x+b.width,y1:b.y,y2:b.y+b.height};const m=tr.match(/rotate\(-90 ([\d.]+) ([\d.]+)\)/),xx=+m[1],yc=+m[2];const xs=[b.y,b.y+b.height].map(y=>xx+(y-yc)),ys=[b.x,b.x+b.width].map(x=>yc-(x-xx));return {s:t.textContent,x1:Math.min(...xs),x2:Math.max(...xs),y1:Math.min(...ys),y2:Math.max(...ys)}});
   for(const a of bb)if(a.x1<-0.5||a.x2>1000.5||a.y2>H+0.5)bad.push(`${sc} T+${fr} p${pg} fuori: ${a.s}`);
   for(let i=0;i<bb.length;i++)for(let j=i+1;j<bb.length;j++){const a=bb[i],c=bb[j],ix=Math.min(a.x2,c.x2)-Math.max(a.x1,c.x1),iy=Math.min(a.y2,c.y2)-Math.max(a.y1,c.y1);const same=(Math.abs(a.x1+a.x2-c.x1-c.x2)<2&&iy<4)||(Math.abs(a.y1+a.y2-c.y1-c.y2)<2&&ix<4);if(ix>1&&iy>1&&!same)bad.push(`${sc} T+${fr} p${pg}: ${a.s} / ${c.s}`)}
   for(const t of T){const fz=+t.getAttribute('font-size');if(t.getAttribute('text-anchor')==='middle'&&fz<=15.5&&!t.classList.contains('m')&&+t.getAttribute('y')>150)minName=Math.min(minName,fz)}}
  const ang=fz=>Math.atan(fz*0.7/(1000/21.5)*10/500)*180/Math.PI*60;return {bad:bad.slice(0,5),n:bad.length,names:ang(minName),tanr:ang(17),nr:ang(16)}});
 check('Impaginazione: nessuna scritta fuori dalla figura o sovrapposta (4 pagine × 2 scenari × 3 ore)',lay.n===0,lay.n?lay.bad.join(' ; '):'');
 check('Angoli visivi sullo schermo da 14,1" a 50 cm almeno 16′',lay.names>=15.95&&lay.tanr>=16&&lay.nr>=16,`nomi ${lay.names.toFixed(1)}′, tempo al non ritorno ${lay.tanr.toFixed(1)}′, valore ${lay.nr.toFixed(1)}′`);

 // 10. emergenze in coda: aprire «Variazioni» non deve rompere la riga delle emergenze
 const before=errs.length;const q=await ev(async()=>{const M=window.__marte;M.resetLock&&M.resetLock();M.setScen('A');for(let k=40;k<=44;k++)M.step(k);await new Promise(r=>setTimeout(r,50));const st=M.st();
  const g=document.querySelector('#fig g[data-p="-1"]');if(g)g.dispatchEvent(new MouseEvent('click',{bubbles:true}));await new Promise(r=>setTimeout(r,50));return {coda:st.queue.length,lock:st.lock,pagina:M.st().page,riga:document.getElementById('queue').textContent}});
 check('Emergenze in coda: aprire la pagina delle variazioni non dà errori',errs.length===before&&q.pagina===-1&&(q.coda>0||q.lock!==null),`in coda ${q.coda}, emergenza aperta ${q.lock}, riga: «${q.riga.slice(0,60)}…»`);
 check('Nessun errore nella pagina durante le verifiche',errs.length===0,errs.slice(0,3).join(' ; '));
 await ctx.close()}
(async()=>{const b=await chromium.launch();
 for(const lg of (langs.length?langs:['it','en']))if(fs.existsSync(path.join(ROOT,LANG[lg].page)))await run(b,lg);
 await b.close();const nf=results.filter(r=>!r.ok).length;console.log(`\n${results.length-nf} verifiche superate su ${results.length}${nf?`, ${nf} FALLITE`:''}.`);process.exit(nf?1:0)})().catch(e=>{console.error('Errore nelle verifiche:',e);process.exit(2)});
