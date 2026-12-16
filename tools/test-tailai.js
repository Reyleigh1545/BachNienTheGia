// node tools/test-tailai.js <url index.html> [số lần]: chơi bản thường bằng nút bấm, gặp hộp ngẫu nhiên thì TẢI LẠI TRANG THẬT, bấm Tiếp tục, xem hộp còn không (Tin 81, d.1.5.136).
const {spawn}=require('child_process');const fs=require('fs');const [url,N]=[process.argv[2],+process.argv[3]||6];
const prof='D:/BachNienTheGia/profshot'+Date.now();const port=9400+Math.floor(Math.random()*300);const CH=process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe';
const ch=spawn(CH,['--headless=new','--disable-gpu','--no-first-run','--user-data-dir='+prof,'--remote-debugging-port='+port,'--allow-file-access-from-files','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{let tabs;for(let i=0;i<40;i++){try{tabs=await (await fetch(`http://127.0.0.1:${port}/json`)).json();if(tabs.length)break}catch(e){}await sleep(250)}
 const ws=new WebSocket(tabs.find(x=>x.type==='page').webSocketDebuggerUrl);let id=0;const wait={};const loi=[];
 ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.method==='Runtime.exceptionThrown')loi.push(((d.params.exceptionDetails.exception||{}).description||'').slice(0,200));if(d.id&&wait[d.id]){wait[d.id](d);delete wait[d.id]}};await new Promise(r=>ws.onopen=r);
 const send=(method,params={})=>new Promise(r=>{const i=++id;wait[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
 const ev=async e=>{const q=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(q.result&&q.result.exceptionDetails)loi.push(JSON.stringify(q.result.exceptionDetails).slice(0,200));return q.result&&q.result.result&&q.result.result.value};
 await send('Runtime.enable');await send('Page.enable');await send('Page.navigate',{url});await sleep(3000);
 await ev(`document.querySelector('[data-m="new"]').click()`);await sleep(500);
 await ev(`(()=>{let b=document.querySelector('#modal [data-go]');if(!b){const a=[...document.querySelectorAll('#modal button')];b=a.find(x=>/Ô 1|Ô trống/.test(x.textContent))||a[0]}b.click()})()`);await sleep(700);
 await ev(`[...document.querySelectorAll('#modal button')].find(x=>/Bắt đầu/.test(x.textContent)).click()`);await sleep(1200);
 const HOP=`(()=>{const o=document.getElementById('overlay');const c=document.querySelector('#modal [data-ch]');return o.hidden||!c?'':document.querySelector('#modal').textContent.replace(/\\s+/g,' ').trim()})()`;
 let thu=0,con=0;const out=[];
 for(let v=0;v<400&&thu<N;v++){let t=await ev(HOP);
  if(t){const q=await ev(`(()=>{const S=window.BNTG&&BNTG.S&&BNTG.S();const e=S&&S.evl&&S.evl[S.evl.length-1];const h=document.querySelector('#modal h2');return JSON.stringify([e&&e[3],h?h.textContent:'',e&&e[2]])})()`);const [eid,ten,loai]=JSON.parse(q);
   if(loai==='ev'){thu++;await send('Page.reload');await sleep(3000);await ev(`document.querySelector('[data-m="cont"]').click()`);await sleep(1200);const t2=await ev(HOP);const ok=!!t2&&!!ten&&t2.includes(ten);if(ok)con++;out.push(`${eid} "${ten}": ${ok?'còn':'MẤT'}`)}
   await ev(`(()=>{const L=document.querySelectorAll('#modal [data-ch]');if(L.length)L[L.length-1].click()})()`);await sleep(60)}
  await ev(`(()=>{const o=document.getElementById('overlay');if(!o.hidden){const b=document.querySelector('#modal [data-ok]')||document.querySelector('#modal .choices button:not(:disabled)')||document.querySelector('#modal button:not(:disabled)');if(b)b.click()}else{const b=[...document.querySelectorAll('button')].find(x=>/^\\s*×10\\s*$/.test(x.textContent));if(b&&b.getAttribute('aria-pressed')!=='true')b.click()}})()`);await sleep(250)}
 console.log(out.join('\n')+`\nTải lại ${thu} lần, hộp còn ${con}. Lỗi trang: ${loi.length?loi.slice(0,3).join(' | '):'không'}`);
 ws.close();ch.kill();setTimeout(()=>{try{fs.rmSync(prof,{recursive:true,force:true})}catch(e){}process.exit(0)},800)})().catch(e=>{console.error(e);ch.kill();process.exit(1)});
