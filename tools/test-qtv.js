// TEST VIỆC RIÊNG CỦA GHẾ (d.1.5.92): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-qtv.js
(async()=>{const G=BNTG,ad=G._adm,out=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const txt=()=>{const M=document.querySelector('#modal');return M?(M.textContent||'').replace(/\s+/g,' ').trim():''};
const btns=()=>{const M=document.querySelector('#modal');return M?[...M.querySelectorAll('.choices button:not(:disabled), .choices .btn:not(:disabled)')]:[]};
const h=S().people.find(p=>p.id===S().head);Object.assign(h,{tri:80,eq:70,mi:60,suc:90,liem:60});h.born=S().t-35*12;const p0=S().loc.p;
const GHE={dan:'trihuyen|H:',thue:null,an:null,hoc:null,giam:null,kinh:null};const all=ad.tool.seats();
for(const tg of ['dan','thue','an','hoc','giam','kinh']){
  const sk=all.find(x=>G.seatTm(x.k)&&G.seatTm(x.k).tag===tg&&!G.seatTm(x.k).mil&&(x.k.indexOf(':'+p0)>0||tg==='kinh'||tg==='giam'))||all.find(x=>G.seatTm(x.k)&&G.seatTm(x.k).tag===tg&&!G.seatTm(x.k).mil);
  if(!sk){out.push(tg+': KHÔNG CÓ GHẾ');continue}ad.tool.seatForce(h,sk.k);
  const nb=0;for(let i=0;i<4;i++){S().queue=[];h.flags.qtB=0;const W=G.seatWh(h.seat);const K=W&&W.local&&S().kt&&S().kt.k[W.p];const l0=K?K.long:null;
    G.enqueue('ev',h.id,{ev:'qtv_'+tg,data:{}});ad.nextPopup();await sl(15);const t=txt();if(i===0)out.push(`[${tg}] ${ad.tool.seatName(h.seat)} · `+t.slice(0,330));const b=btns();if(!b[i]){break}const l=b[i].textContent.trim().slice(0,60);
    const sc0=G.kc.diem(h);b[i].click();await sl(15);out.push(`   ${i+1}. ${l} → qtB ${h.flags.qtB}${K?' · lòng dân '+l0+'→'+K.long:''} · `+txt().slice(-170));ad.closeModal();await sl(5)}}
// khảo công đọc qtB rồi xóa
h.flags.qtB=10;const a=G.kc.diem(h);h.flags.qtB=0;const b2=G.kc.diem(h);out.push('điểm khảo có qtB 10 vs 0 (xúc xắc ±9): '+a+' / '+b2);h.postT=S().t-24;h.flags.qtB=7;G.kc.khao(h);out.push('sau khảo qtB='+h.flags.qtB);
// hẹn hằng năm
let hen=0;for(let i=0;i<30;i++){S().sched=S().sched.filter(x=>!/^qtv_/.test(x.ev));h.postT=S().t-24;ad.qtNam?ad.qtNam():G._adm.fn&&0;(window.ENGX&&0);G.kc&&0;const X=S().sched.length;try{BNTG._adm.wp&&0}catch(e){} }
return out.join('\n')})()
