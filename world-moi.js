/* Bách Niên Thế Gia · d.1.5.129 · MỎI MỆT CHIẾN TRANH (Tin 75 "chiến tranh giữa các nước đã đủ nặng chưa"; chủ dự án chọn qua hộp 15/12).
   Mỗi nước có độ mỏi 0–100 (S.kt.n[nước].moi):
     đang đánh: mỗi tháng +1; quốc khố âm +0,5; đang vỡ nợ +0,5; mỗi khu nước mình đang bị chiếm +0,35. Hết đánh: −1,5 mỗi tháng.
   Tác dụng khi mỏi từ 30 (k = (mỏi − 30)/70):
     mỗi tháng lòng dân mọi khu −0,3k, trật tự −0,2k, quân đào ngũ 0,5k phần trăm;
     mỗi năm thuế thất thu 10k phần trăm thuế năm, người nhà đang đi lính ở nước ấy tâm trạng −5k;
     mỏi từ 75 thì mỗi tháng 5–17 phần trăm triều đình buộc giảng hòa (bên mỏi thành bên kém trong hòa ước);
     căng thẳng biên giới khó leo thang thành chiến tranh khi một trong hai nước còn mỏi (w_cause).
   Người nhà: mm_dan_oan (gia chủ, dân trong khu oán chiến tranh), mm_dao_ngu (người đi lính được đồng đội thật rủ trốn), mm_trieu_nghi (quan văn từ Ngũ phẩm ở kinh: chủ chiến hay chủ hòa; chủ hòa thắng thì 6 tháng sau dễ giảng hòa hơn: w.epHoa). */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
const S=()=>X.S;const P=()=>window.D.PROV;const cl=(v,a,b)=>Math.max(a,Math.min(b,v));const R=X.R;const chance=X.chance;
const tenN=n=>(window.D.NAT[n]||{}).n||n;
const N=n=>{const s=S();return s&&s.kt&&s.kt.n&&s.kt.n[n]};
const KK=()=>{const s=S();return s&&s.kt&&s.kt.k};
const news=(m,a,b)=>{try{X.EC.w_news(m,X.EC.w_rel(a,b))}catch(e){X.log(m,'hi')}};
const nhaNat=()=>{const s=S();return s.loc&&P()[s.loc.p]?P()[s.loc.p].nat:null};
const wars=()=>{const s=S();return (s&&s.w&&s.w.wars)||[]};
const warOf=n=>wars().find(w=>w.a===n||w.b===n)||null;
const dich=(w,n)=>w.a===n?w.b:w.a;
function moi(n){const o=N(n);return o?(o.moi||0):0}
function them(n,v){const o=N(n);if(o)o.moi=cl((o.moi||0)+v,0,100)}
const kOf=n=>cl((moi(n)-30)/70,0,1);
/* ---------- mỗi tháng ---------- */
function thang(){const s=S();if(!s||!s.kt||!s.kt.n||!s.w)return;const K=KK();
  for(const n in s.kt.n){const o=s.kt.n[n];const truoc=o.moi||0;const L=wars().filter(w=>w.a===n||w.b===n);
    if(L.length){let v=1*L.length+(o.bac<0?0.5:0)+((o.no||0)>0?0.5:0);
      for(const w of L)for(const p in (w.chiem||{}))if(w.chiem[p]!==n&&P()[p]&&P()[p].nat===n)v+=0.35;
      o.moi=cl(truoc+v,0,100)}
    else o.moi=cl(truoc-1.5,0,100);
    const m=o.moi;
    if(truoc<40&&m>=40)news(`Dân ${tenN(n)} bắt đầu oán chiến tranh: nhà nhà có người đi lính chưa về, thuế lương mỗi lúc một nặng.`,n,L[0]?dich(L[0],n):n);
    if(truoc<70&&m>=70)news(`Ở ${tenN(n)} lính đào ngũ từng toán, làng mạc kêu than, trong triều nhiều người dâng sớ xin hòa.`,n,L[0]?dich(L[0],n):n);
    const k=kOf(n);if(k>0&&K){for(const p in K){if(!P()[p]||P()[p].nat!==n)continue;const x=K[p];x.long=cl(x.long-0.3*k,0,100);x.trat=cl(x.trat-0.2*k,0,100)}
      o.quan=Math.round(o.quan*(1-0.005*k))}}
  /* bên quá mỏi buộc phải giảng hòa */
  for(const w of wars().slice()){let ep=null;for(const n of [w.a,w.b]){const m=moi(n);let p=m>=75?0.05+(m-75)/200:0;if(w.epHoa&&s.t<=w.epHoa.den&&w.epHoa.n===n)p+=0.2;if(p>0&&chance(p)&&(!ep||m>moi(ep)))ep=n}
    if(ep){w.moiThua=ep;try{X.fn.w_endWar(w,`${tenN(ep)} dân oán vì chiến tranh, triều đình buộc giảng hòa`)}catch(e){console.error(e)}}}
  nguoiNha()}
/* ---------- mỗi năm ---------- */
function nam(){const s=S();if(!s||!s.kt||!s.kt.n)return;
  for(const n in s.kt.n){const o=s.kt.n[n];const k=kOf(n);if(!k)continue;
    const mat=Math.round((o.thu||0)*0.1*k);if(mat>0){o.bac-=mat;if(k>=0.3)news(`${tenN(n)} thất thu thuế vì dân mỏi mệt chiến tranh, nhiều làng không nộp đủ.`,n,n)}
    if(warOf(n))X.alive().filter(c=>X.inClan(c)&&c.job==='quan_ngu'&&nuocCua(c)===n).forEach(c=>{try{X.EC.G.addStat(c,'tam',-Math.round(5*k))}catch(e){}})}}
function nuocCua(c){const p=(c.away&&c.away.p)||S().loc.p;return P()[p]?P()[p].nat:null}
/* ---------- việc của người nhà ---------- */
function nguoiNha(){const s=S();const EV=X.EVMAP||{};const nn=nhaNat();const w=nn&&warOf(nn);if(!w)return;const m=moi(nn);const hd=X.head();
  s.mmT=s.mmT||{};
  if(m>=40&&hd&&EV.mm_dan_oan&&s.t-(s.mmT.dan||-999)>=30&&chance(0.08)){s.mmT.dan=s.t;X.enqueue('ev',hd.id,{ev:'mm_dan_oan',data:{w:w.id,n:nn}})}
  if(m>=50&&EV.mm_dao_ngu&&s.t-(s.mmT.dao||-999)>=24){const G=X.EC.G;const L=X.alive().filter(c=>X.inClan(c)&&c.job==='quan_ngu'&&(c.lv||0)<=2&&nuocCua(c)===nn&&G.dt&&G.dt.linh(c)&&((c.flags&&c.flags.doi&&c.flags.doi.dd)||[]).some(id=>{const n=G.tie&&G.tie.get(id);return n&&n.ok!==0}));
    if(L.length&&chance(0.06)){const c=L[Math.floor(Math.random()*L.length)];s.mmT.dao=s.t;X.enqueue('ev',c.id,{ev:'mm_dao_ngu',data:{w:w.id,n:nn}})}}
  if(m>=55&&EV.mm_trieu_nghi&&s.t-(w.mmTN||-999)>=24){const L=X.alive().filter(c=>X.inClan(c)&&c.job==='quan'&&c.seat&&(c.lv||0)>=4&&!c.away&&kinh(c));
    if(L.length&&chance(0.1)){const c=L.sort((a,b)=>(b.lv||0)-(a.lv||0))[0];w.mmTN=s.t;X.enqueue('ev',c.id,{ev:'mm_trieu_nghi',data:{w:w.id,n:nn}})}}}
function kinh(c){try{const Wh=X.EC.seatWh(c.seat);return !!Wh&&P()[Wh.p]&&P()[Wh.p].k==='kinh'}catch(e){return false}}
/* nguyên cớ chiến tranh nhẹ đi khi một bên còn mỏi (gọi từ w_cause) */
function ngai(pair){const m=Math.max(moi(pair[0]),moi(pair[1]));return m>=20?-(m/60):0}
/* lời tả cho sự kiện */
function ta(n){const m=moi(n);return m>=70?'dân kêu than khắp nơi, lính đào ngũ từng toán':m>=50?'dân oán, lính nhớ nhà':m>=30?'dân bắt đầu mỏi mệt':'dân còn chịu được'}
const thangDanh=w=>Math.max(0,S().t-(w.since||S().t));
X.yearly.push(()=>{try{nam()}catch(e){console.error(e)}});
X.fn.moiThang=thang;X.fn.moiInfo=()=>{const s=S();const o={};for(const n in ((s.kt&&s.kt.n)||{}))o[n]=Math.round(moi(n)*10)/10;return o};
/* người nhà trốn lính về: rời quân ngũ như giải ngũ (discharge chỉ có ở X.EC) */
function daoNgu(c){X.EC.discharge(c);X.log(X.EC.nameOf?X.EC.nameOf(c)+" trốn khỏi doanh trại về quê.":"Có người trốn lính về quê.")}
window.BN_MOI={daoNgu,thang,nam,moi,them,ngai,ta,warOf,dich,tenN,thangDanh,kOf,nhaNat,get X(){return X}};
});
