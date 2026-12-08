// TEST ĐỆ TỬ PHÁI LÀ NGƯỜI THẬT (d.1.5.99, Tin 42 mục 4; d.1.5.100 sổ gọn: sc.dk số đếm, sc.dt người nổi bật): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-wphai.js
// 1. Sổ đệ tử từng phái khớp con số ds. 2. Chạy 15 năm: sổ vẫn khớp, có lên bậc, chết, về quê, trưởng lão lấy từ chân truyền.
// 3. Ép chiến tranh phái: có người tử trận. 4. Con số đổi (chiêu mộ, thua) thì sổ khớp lại. 5. Bốn hộp wph_* mở và bấm được. 6. Đoàn đệ tử đi đường có người cầm đầu thật.
(async()=>{const G=BNTG,ad=G._adm,out=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();const loi=[];
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));ce(...a)};
const txt=()=>{const M=document.querySelector('#modal');return M?(M.textContent||'').replace(/\s+/g,' ').trim():''};
const btns=()=>{const M=document.querySelector('#modal');return M?[...M.querySelectorAll('.choices button:not(:disabled), .choices .btn:not(:disabled)')]:[]};
const W=BN_WPHAI;const sects=()=>S().wr.sects;
W.month();const tg=sc=>sc.dk[0]+sc.dk[1]+sc.dk[2];const khop=()=>sects().every(sc=>sc.dt&&sc.dk&&tg(sc)===Math.round(sc.ds)&&[1,2,3].every(k=>sc.dt.filter(d=>d[5]===k).length<=sc.dk[k-1]));const co=()=>sects().reduce((a,sc)=>a+JSON.stringify(sc.dt).length+JSON.stringify(sc.dk).length,0);
out.push('1. phái: '+sects().map(sc=>`${sc.n} ${sc.dt.length} tên/${sc.ds}`).join(', '));if(!khop())loi.push('sổ không khớp lúc đầu');
const tong0=sects().reduce((a,sc)=>a+sc.dt.length,0);const ds0=sects().reduce((a,sc)=>a+sc.ds,0);const id0=new Set(sects().flatMap(sc=>sc.dt.map(d=>d[0])));
out.push('   tổng '+ds0+' đệ tử, '+tong0+' người có tên; độ dài sổ khi lưu khoảng '+JSON.stringify(S().wphai).length+' + '+co()+' ký tự');if(co()>80000)loi.push('sổ lúc đầu quá 80 nghìn ký tự');
// 2
const h=S().people.find(p=>p.id===S().head);for(let m=0;m<15*12;m++){if(S().over)break;h.suc=Math.max(h.suc,85);h.ill=null;try{ad.advance()}catch(e){loi.push('advance '+e.message);break}ad.closeModal&&ad.closeModal();S().queue=[]}
const conLai=sects().reduce((a,sc)=>a+sc.dt.filter(d=>id0.has(d[0])).length,0);const tong1=sects().reduce((a,sc)=>a+sc.dt.length,0);
out.push(`2. sau 15 năm: ${sects().reduce((a,sc)=>a+sc.ds,0)} đệ tử, ${tong1} người có tên, còn ${conLai} người cũ; khớp: ${khop()}; sổ khoảng ${co()} ký tự`);if(co()>80000)loi.push('sổ sau 15 năm quá 80 nghìn ký tự');if(!khop())loi.push('sổ không khớp sau 15 năm');if(conLai===tong0)loi.push('không ai rời phái');
const tl=sects().map(sc=>{const f=BN_TL.song().find(z=>z.sect===sc.id);return f?f.duoi.filter(z=>String(z.dt).startsWith('tu')).length:0}).reduce((a,b)=>a+b,0);out.push('   trưởng lão lấy từ chân truyền: '+tl+'; phản môn: '+(S().wphai.phan||[]).length);
const vd=sects()[0];out.push('   mẫu: '+W.html(vd));
// 3
{const [a,b]=sects();S().wr.gwar={a:a.id,b:b.id,t:S().t,len:3,yrs:0,da:0,db:2};const tt=S().t;W.nam();const n0=0;const n1=(S().wphai.tu||[]).filter(z=>z.t===tt).length;out.push(`3. chiến tranh phái: tử trận ${n1-n0} (${(S().wphai.tu||[]).slice(0,3).map(z=>z.n+' '+z.scN).join('; ')}); khớp ${khop()}`);if(n1<=n0)loi.push('chiến không mất người');S().wr.gwar=null}
// 4
{const sc=sects()[0];const n=tg(sc);sc.ds=n+12;W.month();const a=tg(sc);sc.ds=Math.round(a*0.85);W.month();out.push(`4. chiêu mộ +12: ${n}→${a}; thua còn 85%: →${tg(sc)} (ds ${sc.ds}, có tên ${sc.dt.length}); khớp ${khop()}`);if(a!==n+12||tg(sc)!==sc.ds||!khop())loi.push('khớp lại sai')}
// 5
{const sc=sects().find(z=>z.al!=='ta')||sects()[0];Object.assign(h,{job:'hiep',vo:90,eq:70,tri:70,purse:99999});h.away=h.away||{k:'jh',p:sc.p};h.flags.ghs=sc.id;h.flags.gh=3;
  S().wphai.tu.unshift({t:S().t,n:'Người Thử Tử',k:2,sc:sc.id,scN:sc.n});S().wphai.phan.unshift({t:S().t,n:'Kẻ Thử Phản',g:'nam',v:80,sc:sc.id,scN:sc.n,b:S().t-30*12});
  if(sc.dk[2]<1){sc.dk[2]++;sc.ds++}sc.dt.push([S().wphai.n++,S().t-16*12,30,50,92,3,0,S().t,0]);
  const EV=ad.EVENTS();for(const id of ['wph_dong_mon','wph_tu_tran','wph_phan_mon','wph_mon_do']){const e=EV.find(x=>x.id===id);let ok=false;try{ok=!e.c||e.c(h,{})}catch(er){loi.push(id+' c lỗi '+er.message)}if(!ok){loi.push(id+' không đủ điều kiện');continue}
    for(let i=0;i<3;i++){if(id==='wph_tu_tran'){h.flags.wphTu=[]}if(id==='wph_phan_mon')S().wphai.phan.forEach(z=>delete z.xong);if(id==='wph_mon_do'){sc.dk[2]++;sc.ds++;sc.dt.push([S().wphai.n++,S().t-16*12,30,50,92,3,0,S().t,0])}S().queue=[];G.enqueue('ev',h.id,{ev:id,data:{}});ad.nextPopup();await sl(10);const t=txt();if(!t){loi.push(id+' không hiện');break}
      if(/undefined|NaN|\[object/.test(t))loi.push(id+' lời lỗi '+t.slice(0,100));const b=btns();if(!b[i])break;const l=b[i].textContent.trim();b[i].click();await sl(10);const k=txt();if(/undefined|NaN|\[object/.test(k))loi.push(id+' kq lỗi '+k.slice(-120));
      if(i===0)out.push('5. '+id+': '+t.slice(0,170)+' || '+l.slice(0,40)+' → '+k.slice(-130));ad.closeModal();await sl(3)}}}
// 6
{let co=0,that=0;for(let i=0;i<30;i++){const o=BN_WLO.moi&&BN_WLO.moi('phai');if(o){co++;if(o.dtn)that++}}out.push(`6. đoàn đệ tử sinh ${co}, có người cầm đầu thật ${that}`);if(co&&!that)loi.push('đoàn đệ tử không có người thật')}
out.push('LỖI: '+(loi.length?loi.join(' | '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,6).join(' | '):'không'));return out.join('\n')})()
