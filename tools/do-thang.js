// ĐO d.1.5.138 (Tin 82): hộp sự kiện rơi vào tháng nào. Chơi tự động bằng bấm thật mọi hộp, nhiều gia tộc, đếm theo tháng và theo id.
//   node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html#nam=25&van=4" tools/do-thang.js
(async()=>{const G=BNTG,ad=G._adm,sl=ms=>new Promise(r=>setTimeout(r,ms)),out=[],errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(z=>z&&z.stack||String(z)).join(' ').slice(0,300));ce(...a)};
const q=new URLSearchParams(location.hash.slice(1)),NAM=+q.get('nam')||25,VAN=+q.get('van')||4;const M=document.getElementById('modal');const S=()=>G.S();ad.closeModal();await sl(80);
const goc=structuredClone(S());const mon=Array(12).fill(0),id=Array.from({length:12},()=>({}));let tong=0,nguoi=[];
for(let v=0;v<VAN;v++){ad.setS(structuredClone(goc));if(ad.tool&&ad.tool.bigClan)ad.tool.bigClan();const t0=S().t;let g=0;
  while(S().t<t0+NAM*12&&!S().over&&g++<NAM*12*3){if(ad.modalOpen())ad.closeModal();ad.advance();
    for(let k=0;k<60;k++){if(!ad.modalOpen()){if(!S().queue.length)break;ad.nextPopup();if(!ad.modalOpen())break}
      const L=[...M.querySelectorAll('.choices [data-ch]:not(:disabled)')],ok=M.querySelector('[data-ok]'),K=[...M.querySelectorAll('.choices button:not(:disabled)')];
      if(L.length)L[Math.floor(Math.random()*L.length)].click();else if(ok)ok.click();else if(K.length)K[Math.floor(Math.random()*K.length)].click();else{const b=M.querySelector('button:not(:disabled)');if(b)b.click();else{ad.closeModal();break}}}
    if(S().t%60===0)await sl(0)}
  nguoi.push(S().people.filter(p=>p.dead==null).length);
  S().evl.filter(e=>e[0]>=t0).forEach(e=>{const m=((e[0]%12)+12)%12,k=e[2]==='ev'?e[3]:e[2];mon[m]++;tong++;id[m][k]=(id[m][k]||0)+1})}
out.push(`${VAN} ván, ${NAM} năm, người cuối ván ${nguoi.join(' ')}, tổng ${tong} hộp`);out.push('theo tháng 1..12: '+mon.join(' '));
const all={};id.forEach((o,m)=>{for(const k in o){(all[k]=all[k]||Array(12).fill(0))[m]+=o[k]}});
out.push('dồn một tháng (từ 4 lần, trên 60%): '+Object.entries(all).map(([k,a])=>{const s=a.reduce((x,y)=>x+y,0),mx=Math.max(...a);return [k,s,mx,a.indexOf(mx)+1]}).filter(x=>x[1]>=4&&x[2]/x[1]>0.6).sort((a,b)=>b[1]-a[1]).map(x=>`${x[0]} ${x[2]}/${x[1]} T${x[3]}`).join(', '));
for(const k of ['ill_chua','np_qua_doi','np_thanh_dat','thu_lam_thu'])out.push(k+': '+(all[k]||[]).join(' '));
out.push('Lỗi trang: '+(errs.length?errs.slice(0,4).join(' | '):'không'));return out.join('\n')})()
