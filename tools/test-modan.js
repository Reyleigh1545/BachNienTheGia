// TEST d.1.5.120 (mộ dân khai hoang cách B): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-modan.js
// 1. Khu có quan giỏi, khố dư, còn đất: moNam làm ruộng khu tăng, quốc khố giảm. Quan kém thì không.
// 2. Người nhà làm quan địa phương được hẹn mdk_mo_dan. 3. Bấm bốn cách; mdk_ket làm ruộng tăng thật hay lưu dân làm loạn. 4. Rời ghế thì mdk_ket không ra.
(async()=>{const G=BNTG,ad=G._adm,out=[],loi=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));ce(...a)};
const M=document.querySelector('#modal');const txt=()=>(M.textContent||'').replace(/\s+/g,' ').trim();
const h=S().people.find(p=>p.id===S().head);Object.assign(h,{tri:95,eq:80,mi:60,vo:50,suc:90,liem:60,purse:999999});h.born=S().t-40*12;S().money=5e6;
const all=ad.tool.seats();const kt=G.kt.ensure();const moNam=ad.xfn.moNam;
const sk=all.find(x=>{const T=G.seatTm(x.k);const W=G.seatWh(x.k);return T&&T.tag==='dan'&&!T.mil&&W&&W.local});h.job='quan';ad.tool.seatForce(h,sk.k);h.job='quan';
const p=G.seatWh(sk.k).p;const x=kt.k[p];const n=kt.n[window.D.PROV[p].nat];x.datMax=Math.max(x.datMax,Math.round(x.dat*1.3));x.trat=60;n.bac=Math.max(n.bac,1e7);n.no=0;n.thu=0;
// 1
{h.tri=95;const d0=x.dat,b0=n.bac;h.flags.mdkT=S().t;moNam();out.push(`1. quan giỏi (tài ${h.tri}): ruộng ${d0} → ${x.dat}, quốc khố ${b0} → ${n.bac}`);
 const tb=(()=>{const Q=G.wso.quan(p).filter(q=>q.local&&!q.trong);return Q.map(q=>q.ab).join(',')})();out.push('   tài quan trong khu: '+tb);
 if(!(x.dat>d0))loi.push('quan giỏi mà ruộng không tăng');if(!(n.bac<b0))loi.push('quốc khố không trả');
 h.tri=40;for(const q of all){const W=G.seatWh(q.k);if(W&&W.p===p){const st=G._adm.tool.offState?null:null}}const d1=x.dat;for(const k in S().off){const W=G.seatWh(k);if(W&&W.p===p&&S().off[k]&&!S().off[k].holder)S().off[k].ab=40}
 moNam();out.push(`   quan kém (tài 40): ruộng ${d1} → ${x.dat}`);if(x.dat!==d1)loi.push('quan kém mà ruộng vẫn tăng');h.tri=95}
// 2
{let co=0;for(let i=0;i<40&&!co;i++){h.flags.mdkT=-999;S().queue=[];x.luu=5000;moNam();co=S().queue.some(q=>q.ev==='mdk_mo_dan'&&q.cid===h.id)?1:0}out.push('2. việc ghế mộ dân được hẹn: '+(co?'có':'KHÔNG'));if(!co)loi.push('không hẹn mdk_mo_dan');S().queue=[]}
// 3
for(let i=0;i<4;i++){S().queue=[];S().sched=(S().sched||[]).filter(z=>z.ev!=='mdk_ket');G.enqueue('ev',h.id,{ev:'mdk_mo_dan',data:{seat:h.seat,p}});ad.nextPopup();await sl(10);const t=txt();if(i===0)out.push('3. lời kể: '+t.slice(0,240));
 const b=M.querySelectorAll('[data-ch]');if(!b[i]){loi.push('thiếu lựa chọn '+i);ad.closeModal();continue}const l=b[i].textContent.trim();b[i].click();await sl(10);const r=(M.querySelector('.result')||{}).textContent||'';ad.closeModal();
 out.push('   '+l.slice(0,60)+' → '+r.replace(/\s+/g,' ').slice(0,200));if(/undefined|NaN/.test(r))loi.push('kết quả lỗi '+l);
 const hen=(S().sched||[]).find(z=>z.ev==='mdk_ket'&&z.cid===h.id);if(i<3&&i!==1&&!hen)loi.push('cách '+(i+1)+' không hẹn mdk_ket');
 if(hen){const d0=x.dat;S().queue=[];G.enqueue('ev',h.id,{ev:'mdk_ket',data:hen.data||hen.d||{}});ad.nextPopup();await sl(10);const b2=M.querySelectorAll('[data-ch]');let r2='';if(b2[0]){b2[0].click();await sl(10);r2=(M.querySelector('.result')||{}).textContent||''}else r2=txt();ad.closeModal();
  out.push('     mdk_ket: ruộng '+d0+' → '+x.dat+' · '+r2.replace(/\s+/g,' ').slice(0,160));if(x.dat===d0&&!/làm loạn|phá kho/.test(r2))loi.push('mdk_ket cách '+(i+1)+' không đổi ruộng mà cũng không loạn')}}
// 4
{const d={seat:h.seat,p};const sk2=all.find(z=>{const T=G.seatTm(z.k);const W=G.seatWh(z.k);return T&&T.tag==='dan'&&!T.mil&&W&&W.local&&z.k!==h.seat});ad.tool.seatForce(h,sk2.k);h.job='quan';const e=ad.EVENTS().find(z=>z.id==='mdk_ket');const ok=e.c(h,d);out.push('4. đã rời ghế, mdk_ket còn ra: '+(ok?'CÓ':'không'));if(ok)loi.push('rời ghế mà việc hẹn vẫn ra')}
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,5).join(' | '):'không'));return out.join('\n')})()
