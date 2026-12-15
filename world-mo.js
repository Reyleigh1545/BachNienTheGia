/* Bách Niên Thế Gia · d.1.5.120 · MỘ DÂN KHAI HOANG (chủ dự án chọn cách B sau Tin 43; Tin 74 "làm tiếp các việc trên đi").
   Một việc: mỗi năm, khu nào có quan địa phương giỏi (tài trung bình theo phẩm từ 68), quốc khố còn dư, trật tự từ 40 và còn đất hoang
   thì quan tự mộ dân khai hoang: ruộng khu (S.kt.k[p].dat) tăng dần tới datMax, quốc khố trả công, lưu dân trong khu có chỗ làm ăn, lòng dân nhích lên.
   Người nhà đang làm quan ở ghế địa phương có khu còn đất hoang thì gặp việc ghế "Mộ dân khai hoang" (mdk_mo_dan ở ev-d15120a.js), cách 4 năm mỗi người.
   Ghi: x.mo = {t, n} lần mộ dân gần nhất của khu; c.flags.mdkT lần cuối người nhà gặp việc. */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
const S=()=>X.S;const G=()=>X.EC.G;const P=()=>window.D.PROV;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const natOf=p=>P()[p]&&P()[p].nat;
const tenP=p=>(P()[p]||{}).n||p;
const ke=p=>{try{return G().kt.ke(p)}catch(e){return []}};
function quanGioi(p){let Q=[];try{Q=G().wso.quan(p).filter(q=>q.local&&!q.trong)}catch(e){}if(!Q.length)return 0;let w=0,ab=0;Q.forEach(q=>{const k=1+q.r*0.5;w+=k;ab+=(q.ab||60)*k});return ab/w}
function khoDu(o){return !!o&&o.bac>0&&!o.no&&(!o.thu||o.bac>o.thu*0.8)}
function moNam(){const s=S();if(!s||!s.kt||!s.kt.k)return;const KK=s.kt.k;const nha=s.loc&&s.loc.p;
  for(const p in KK){const x=KK[p];const o=s.kt.n[natOf(p)];const cho=(x.datMax||0)-(x.dat||0);if(cho<(x.dat||0)*0.02||x.trat<40||!khoDu(o))continue;
    const ab=quanGioi(p);if(ab<68)continue;
    const them=Math.round(Math.min(cho,x.dat*(0.008+Math.min(0.012,(ab-68)/2500))));if(them<=0)continue;
    o.bac=Math.round(o.bac-them*3);x.dat+=them;const nhan=Math.min(x.luu||0,Math.round(them*0.5));x.luu=Math.max(0,(x.luu||0)-nhan);x.long=cl((x.long||50)+1,0,100);x.mo={t:s.t,n:them};
    if(nha&&(p===nha||ke(nha).includes(p))&&s.t-(x.moLog==null?-999:x.moLog)>=60){x.moLog=s.t;X.log(`Quan ở ${tenP(p)} mộ dân khai hoang, thêm khoảng ${them.toLocaleString('vi-VN')} mẫu ruộng.`,'hi')}}
  /* người nhà làm quan địa phương: việc ghế mộ dân */
  X.alive().filter(c=>X.inClan(c)&&c.job==='quan'&&c.seat).forEach(c=>{const W=G().seatWh&&G().seatWh(c.seat);if(!W||!W.local)return;const x=KK[W.p];if(!x)return;
    if((c.flags.mdkT||-999)>s.t-48)return;const cho=(x.datMax||0)-(x.dat||0);if(cho<(x.dat||0)*0.02)return;
    const luu=(x.luu||0)+ke(W.p).reduce((a,q)=>a+((KK[q]&&KK[q].luu)||0),0);if(!X.chance(luu>0?0.3:0.12))return;
    if(s.queue.some(q=>q.ev==='mdk_mo_dan'&&q.cid===c.id))return;c.flags.mdkT=s.t;X.enqueue('ev',c.id,{ev:'mdk_mo_dan',data:{seat:c.seat,p:W.p}})})}
X.yearly.push(()=>{try{moNam()}catch(e){console.error(e)}});
X.fn.moNam=moNam;
});
