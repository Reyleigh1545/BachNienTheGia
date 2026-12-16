// TEST d.1.5.139 (Tin 82): chơi thật nhiều hộp, xem còn kết quả nào chép lại lựa chọn không, có chữ lỗi không.
//   node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html#nam=30&van=3" tools/test-cauke.js
(async()=>{const G=BNTG,ad=G._adm,sl=ms=>new Promise(r=>setTimeout(r,ms)),out=[],errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(z=>z&&z.stack||String(z)).join(' ').slice(0,300));ce(...a)};
const q=new URLSearchParams(location.hash.slice(1)),NAM=+q.get('nam')||30,VAN=+q.get('van')||3;const M=document.getElementById('modal');const S=()=>G.S();ad.closeModal();await sl(80);const goc=structuredClone(S());
let n=0;const chep={},xau={};const tx=e=>(e.textContent||'').replace(/\s+/g,' ').trim();
for(let v=0;v<VAN;v++){ad.setS(structuredClone(goc));const t0=S().t;let g=0;while(S()&&S().t<t0+NAM*12&&!S().over&&g++<NAM*36){if(ad.modalOpen())ad.closeModal();ad.advance();
  for(let k=0;k<60;k++){if(!S()||S().over)break;if(!ad.modalOpen()){if(!S().queue.length)break;ad.nextPopup();if(!ad.modalOpen())break}
    const L=[...M.querySelectorAll('.choices [data-ch]:not(:disabled)')],ok=M.querySelector('[data-ok]'),K=[...M.querySelectorAll('.choices button:not(:disabled)')];
    if(L.length){const b=L[Math.floor(Math.random()*L.length)];const l=tx(b.querySelector('strong')||b).replace(/\s*\([^)]*\)\s*$/,'');const h=tx(M.querySelector('h2')||M);b.click();n++;const r=tx(M);
      if(l.length>3&&M.querySelector('[data-ok]')){const duoi=l.charAt(0).toLowerCase()+l.slice(1)+'.';if(r.includes(duoi))chep[h+' · '+l]=(chep[h+' · '+l]||0)+1}
      if(/undefined|NaN|\[object|(?<!\.)\.\.(?!\.)/.test(r))xau[h+' · '+l]=r.slice(-160)}
    else if(ok)ok.click();else if(K.length)K[Math.floor(Math.random()*K.length)].click();else{const b=M.querySelector('button:not(:disabled)');if(b)b.click();else{ad.closeModal();break}}}
  if(S()&&S().t%60===0)await sl(0)}}
out.push(`${VAN} ván ${NAM} năm, ${n} lựa chọn; chép lại lựa chọn ${Object.values(chep).reduce((a,b)=>a+b,0)}: ${Object.keys(chep).slice(0,14).join(' | ')||'không'}`);
out.push('chữ lỗi: '+(Object.entries(xau).slice(0,6).map(x=>x.join(' => ')).join(' || ')||'không'));
out.push('Lỗi trang: '+(errs.length?errs.slice(0,4).join(' | '):'không'));return out.join('\n')})()
