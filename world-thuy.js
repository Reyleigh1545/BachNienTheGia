/* Bách Niên Thế Gia · d.1.5.132 · THỦY CHIẾN (chủ dự án chọn qua hộp 15/12, mảng 4 của chiến tranh giữa các nước).
   Nước có khu ven biển (cảng hay địa hình biển) nuôi thuyền chiến thật: S.kt.n[nước].thuyen. Mỗi năm đóng thêm tới mức cần (800 lạng mỗi chiếc, lấy từ quốc khố,
     tối đa 5 phần trăm thuế năm), khố âm thì thuyền hư 8 phần trăm. Mức cần theo số khu ven biển, quân số, đang căng thẳng với nước có biển thì thêm ba phần mười.
   Trong chiến tranh mà cả hai nước có biển: 2–5 tháng sau khi đánh, rồi cứ 5–10 tháng một trận. Đoàn thuyền xuất bến báo trước một tháng (w.bien.hen) rồi mới đánh:
     thế trận theo số thuyền, tài người chỉ huy (người đang giữ ghế thủy sư hay ghế võ cao nhất ở khu ven biển), bên giữ bờ lợi 15 phần trăm, cộng w.bien.hen.mod do người nhà góp.
     Thua mất 20–35 phần trăm thuyền, thắng mất 6–14 phần trăm; mỗi thuyền chìm mất 60 quân, trừ vào quân số cả nước.
     Bên thắng làm chủ mặt biển 4–9 tháng (w.bien.chu, den): cộng 4 sức trong BN_CT.suc, bên kia mỗi tháng mất tiền buôn biển, cảng kém thịnh.
     Bên đánh thắng thì cướp bờ: kho lương khu ấy mất 8–15 phần trăm, độ thịnh −5. Không chiếm đất qua biển (luật: chỉ chiếm khu giáp ranh).
   Người nhà (ev-d15132a.js): thc_tran (đi lính nước ấy, đóng ở khu ven biển hay giữ ghế thủy sư), thc_phong_toa (nhà buôn ở khu ven biển bị chặn biển), thc_cuop_bo (nhà ở khu bị cướp bờ).
   Hàm đọc (tau, ben, suc) không tạo dữ liệu. Tắt bằng S.thuyTat. Con số là ước lượng, chưa chơi tay. */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
const S=()=>X.S;const D=()=>window.D;const P=()=>window.D.PROV;const {R,chance,log,alive,inClan,head,nameOf}=X;const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const G=()=>X.EC.G;const tenN=n=>(D().NAT[n]||{}).n||n;const tenP=p=>(P()[p]||{}).n||p;
const N=n=>{const s=S();return s&&s.kt&&s.kt.n&&s.kt.n[n]||null};const K=p=>{const s=S();return s&&s.kt&&s.kt.k&&s.kt.k[p]||null};
const news=(m,rel)=>{try{X.EC.w_news(m,rel)}catch(e){log(m,'hi')}};
const nhaP=()=>{const s=S();return s.loc&&s.loc.p};const nhaNat=()=>{const p=nhaP();return p&&P()[p]?P()[p].nat:null};
const lienQuan=w=>{const n=nhaNat();return w.a===n||w.b===n};
const venBien=p=>!!P()[p]&&(P()[p].k==='cang'||(P()[p].dh||[]).includes('bien'));
const ben=n=>Object.keys(P()).filter(p=>P()[p].nat===n&&venBien(p));
const tau=n=>{const o=N(n);return o&&o.thuyen||0};
function can(n){const o=N(n);if(!o)return 0;const B=ben(n);if(!B.length)return 0;let v=B.reduce((a,p)=>a+(P()[p].k==='cang'?45:P()[p].k==='kinh'?40:18),0)+o.quan/3000;
  const s=S();const doa=D().BORDER.some((b,i)=>(b[0]===n||b[1]===n)&&((s.w.ten||{})[i]||0)>=50&&ben(b[0]===n?b[1]:b[0]).length);return Math.round(v*(doa?1.3:1))}
function dung(){const s=S();for(const n in s.kt.n){const o=s.kt.n[n];if(o.thuyen==null&&ben(n).length)o.thuyen=Math.round(can(n)*(0.8+Math.random()*0.3))}}
function nam(){const s=S();if(!s||!s.kt||!s.w||s.thuyTat)return;dung();
  for(const n in s.kt.n){const o=s.kt.n[n];if(o.thuyen==null)continue;if(!ben(n).length){o.thuyen=0;continue}
    if(o.bac<0){o.thuyen=Math.round(o.thuyen*0.92);continue}const thieu=can(n)-o.thuyen;if(thieu<=0)continue;
    const them=Math.min(Math.ceil(thieu*0.3),Math.floor(Math.max(0,o.thu||0)*0.05/800));if(them>0){o.thuyen+=them;o.bac-=them*800}}}
/* ---------- người chỉ huy: ghế thủy sư trước, không có thì ghế võ cao nhất ở khu ven biển ---------- */
const THUY=['daithuy','thuydedoc','thuysuPho'];
function ghe(n){for(const tid of THUY){if(!D().OFFICES[tid])continue;let L=[];try{L=D().seatKeys(tid,n)||[]}catch(e){}
    for(const k of L){const st=X.EC.offState(k);if(!st||st.vac)continue;const c=st.holder&&X.P(st.holder);if(c&&c.dead==null&&inClan(c))return {k,c};if(!st.holder)try{return {k,np:X.EC.holderNp(st)}}catch(e){}}}
  for(const p of ben(n))try{const t=window.BN_WQ&&window.BN_WQ.tuongThat(p,n);if(t)return t}catch(e){}return null}
const taiC=c=>0.85+((c.vo||60)*0.6+(c.tri||60)*0.4)/400;
function chiHuy(n){const g=ghe(n);if(!g)return {ten:'một viên tướng',tai:1};if(g.c)return {ten:nameOf(g.c),tai:cl(taiC(g.c),0.85,1.25),cid:g.c.id};return {ten:g.np.n,tai:cl(taiC(g.np.st||{}),0.85,1.25),np:g.np.id}}
/* người nhà ra trận: lính nước n đang tại ngũ, đóng ở khu ven biển hay giữ ghế thủy sư */
function nguoiTran(n){return alive().filter(c=>{if(!inClan(c)||c.job!=='quan_ngu'||!c.away||c.away.type!=='army'||(c.flags&&(c.flags.tuBinh||c.flags.wqDao)))return false;
    if(c.seat&&THUY.includes(String(c.seat).split('|')[0]))return true;let p=null;try{p=X.EC.placeOf(c)}catch(e){}return !!p&&P()[p]&&P()[p].nat===n&&venBien(p)}).sort((a,b)=>(b.lv||0)-(a.lv||0))}
/* ---------- một cuộc chiến ---------- */
function gan(phe,thu){const A=ben(phe).map(p=>D().WORLD.khu[p]).filter(Boolean);let best=null;for(const p of ben(thu)){const q=D().WORLD.khu[p];if(!q||!A.length)continue;const d=Math.min(...A.map(a=>Math.hypot(a[0]-q[0],a[1]-q[1])))*(P()[p].k==='cang'?0.75:1)*(0.8+Math.random()*0.4);if(!best||d<best.d)best={p,d}}return best&&best.p}
function xuat(w){const ta=tau(w.a),tb=tau(w.b);const phe=Math.random()*(ta*ta+tb*tb)<ta*ta?w.a:w.b,thu=phe===w.a?w.b:w.a;if(tau(phe)<10)return false;const p=gan(phe,thu);if(!p)return false;
  const h=w.bien.hen={p,phe,thu,t:S().t+1,mod:{},nha:[]};news(`Thủy quân ${tenN(phe)} dong buồm ra khơi, nhắm ${tenP(p)} của ${tenN(thu)}.`,lienQuan(w));
  const nn=nhaNat();for(const n of [phe,thu]){const L=nguoiTran(n);if(!L.length||(n!==nn&&!L[0].seat))continue;h.nha.push({id:L[0].id,n,vai:null});if(X.EVMAP&&X.EVMAP.thc_tran)X.enqueue('ev',L[0].id,{ev:'thc_tran',data:{w:w.id,n,t:h.t}});break}
  return true}
function chim(n,tl){const o=N(n);if(!o)return 0;const m=Math.min(o.thuyen||0,Math.max(1,Math.round((o.thuyen||0)*tl)));o.thuyen=(o.thuyen||0)-m;o.quan=Math.max(0,o.quan-m*60);return m}
function danh(w){const b=w.bien,h=b.hen;b.hen=null;const s=S();b.next=s.t+R(5,10);if(!P()[h.p]||P()[h.p].nat!==h.thu)return null;
  const ca=chiHuy(h.phe),cb=chiHuy(h.thu);const A=Math.max(1,tau(h.phe))*ca.tai*(1+(h.mod[h.phe]||0)),B=Math.max(1,tau(h.thu))*cb.tai*1.15*(1+(h.mod[h.thu]||0));
  const an=Math.random()*(A*A+B*B)<A*A;const thang=an?h.phe:h.thu,thua=an?h.thu:h.phe;const mt=chim(thang,0.06+Math.random()*0.08),mb=chim(thua,0.2+Math.random()*0.15);
  b.chu=thang;b.den=s.t+R(4,9);b.tran=(b.tran||0)+1;const cx=an?ca:cb;
  const txt=`Thủy quân ${tenN(thang)} do ${cx.ten} cầm thắng trận ngoài khơi ${tenP(h.p)}, đánh chìm ${mb} thuyền của ${tenN(thua)}, mất ${mt} thuyền`;
  w.tran=w.tran||[];w.tran.unshift({t:s.t,s:`${tenN(thang)} thắng trận thủy ngoài khơi ${tenP(h.p)}`});if(w.tran.length>10)w.tran.pop();
  news('Chiến sự: '+txt+'.',lienQuan(w)||h.p===nhaP());
  if(an){const x=K(h.p);let lay=0;if(x){lay=Math.round(x.kho*(0.08+Math.random()*0.07));x.kho-=lay;x.thinh=cl(x.thinh-5,0,100);const o=N(h.phe);if(o)o.luong+=Math.round(lay*0.5)}
    if(nhaP()===h.p&&!s.journey&&head()&&X.EVMAP&&X.EVMAP.thc_cuop_bo)X.enqueue('ev',head().id,{ev:'thc_cuop_bo',data:{n:h.phe,p:h.p}})}
  nhaKq(w,h,thang);return {thang,thua,mt,mb}}
/* kết quả cho người nhà ra trận: theo vai đã chọn ở thc_tran */
function nhaKq(w,h,thang){for(const z of h.nha||[]){const c=X.P(z.id);if(!c||c.dead!=null||!inClan(c)||!z.vai)continue;const ok=z.n===thang;const V={xung:[R(22,34),R(4,8)],hoa:[R(18,28),0],luong:[R(6,10),R(2,4)],giu:[R(10,16),R(2,5)]}[z.vai];if(!V)continue;
    const ex={merit:ok?V[0]:V[1]};if(ok)ex.fame=z.vai==='luong'?2:6;const dau=z.vai==='xung'?(ok?0.35:0.7):z.vai==='luong'?0.1:(ok?0.15:0.4);if(chance(dau))ex.suc=-R(8,ok?14:22);
    let r='';try{r=X.fx(c,ex)}catch(e){console.error(e)}log(`${nameOf(c)} theo thủy quân ${tenN(z.n)} đánh ngoài khơi ${tenP(h.p)}: ${ok?'thắng trận':(z.vai==='luong'?'thua trận, thuyền tải lui về bến':'thua trận, thuyền vỡ phải bơi vào bờ')}.`+String(r).replace(/<[^>]+>/g,' ').replace(/\s+/g,' '),ok?'gd':'hi');
    if(!ok&&z.vai==='xung'&&window.BN_TB&&chance(0.4))window.BN_TB.bat(c)}}
const chu=w=>w&&w.bien&&w.bien.chu&&S().t<w.bien.den?w.bien.chu:null;
/* nước đang bị chặn biển */
const biChan=n=>(S().w&&S().w.wars||[]).find(w=>(w.a===n||w.b===n)&&chu(w)&&chu(w)!==n)||null;
function thang(){const s=S();if(!s||!s.w||!s.kt||s.thuyTat)return;dung();
  for(const w of s.w.wars||[]){if(!ben(w.a).length||!ben(w.b).length)continue;if(!w.bien)w.bien={next:s.t+R(2,5),chu:null,den:0,hen:null,tran:0};const b=w.bien;
    if(b.hen){if(s.t>=b.hen.t)danh(w)}else if(s.t>=b.next&&!xuat(w))b.next=s.t+R(5,10);
    const c=chu(w);if(c){const t=c===w.a?w.b:w.a;const B=ben(t);const o=N(t);if(o)o.bac-=Math.round((o.thu||0)/12*Math.min(0.2,0.04*B.length));B.forEach(p=>{const x=K(p);if(x&&P()[p].k==='cang')x.thinh=cl(x.thinh-0.6,0,100)});
      if(t===nhaNat()&&venBien(nhaP())&&!s.journey&&!b.nhaBuon&&X.EVMAP&&X.EVMAP.thc_phong_toa&&chance(0.3)){const L=alive().filter(q=>inClan(q)&&!q.away&&X.age(q)>=18&&['hangrong','chu','tieunhi','laido','ngu'].includes(q.job));if(L.length){b.nhaBuon=1;X.enqueue('ev',L[0].id,{ev:'thc_phong_toa',data:{w:w.id}})}}}}}
function suc(w,n){return w&&!S().thuyTat&&chu(w)===n?4:0}
function moTa(w){if(!w||!w.bien)return '';const c=chu(w);return (c?` · ${tenN(c)} làm chủ mặt biển`:'')+(w.bien.hen?` · thủy quân ${tenN(w.bien.hen.phe)} đang ra khơi`:'')}
X.yearly.push(()=>{try{nam()}catch(e){console.error(e)}});
X.fn.thuyThang=thang;
window.BN_THUY={thang,nam,xuat,danh,suc,moTa,chu,biChan,ben,venBien,tau,can,chiHuy,nguoiTran,tenN,tenP,nhaNat,get X(){return X}};
});
