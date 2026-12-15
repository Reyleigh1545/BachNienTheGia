/* Bách Niên Thế Gia · d.1.5.131 · GIÁN ĐIỆP (chủ dự án chọn qua hộp 15/12, mảng 3 của chiến tranh giữa các nước).
   Cả nước: mỗi cặp nước giáp biên đang thù (căng thẳng từ 40, đang đánh, hay vừa đánh trong 10 năm) nuôi mạng gián điệp hai chiều S.w.gd {'a>b': 0–100}.
     Mỗi tháng mạng lớn 0,4 (đang đánh 0,8; khố âm chỉ còn ba phần mười), hết thù thì tàn 0,3. Mỗi tháng có thể bị bắt (mức/4000): mạng −20 đến −35, căng thẳng +5, có tin.
     Trong chiến tranh bên có mạng hơn được cộng sức tới 5 trong BN_CT.suc (hơn 15 điểm mạng thêm 1).
   Người nhà:
     gdi_bat_gian: quan có ghế ở khu biên giáp nước thù, nha dịch ở khu ấy; mạng địch trong nước nhà từ 30; 4 phần trăm mỗi tháng, cả nhà cách 36 tháng. Kẻ bị nghi là NPC thật, 70 phần trăm đúng là gián điệp.
     gdi_moi_chao: người nhà ở nhà làm hàng rong, chủ cơ sở, tiêu sư, lái đò, tiểu nhị, thư lại ở khu biên; mạng địch từ 20; 3 phần trăm mỗi tháng, cả nhà cách 48 tháng. Người mời là NPC thật của nước kia.
     gdi_hai_mang: tù binh đã nhận lời làm nội gián lúc được thả (world-tubinh.js).
     Người đang làm gián điệp thật (c.flags.gdThat {n, t}): mỗi tháng nhận bạc của nước kia; mỗi năm 12 phần trăm bị lộ thành án Thông địch thật (Công đường). Người nhận làm giả mà giữ im (gdGia) mỗi năm 5 phần trăm bị nghi thành án. Tắt bằng S.gdTat. */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
const S=()=>X.S;const D=()=>window.D;const {R,chance,log,alive,inClan,P,head,later,mm,nameOf,age}=X;const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const G=()=>X.EC.G;const tenN=n=>(D().NAT[n]||{}).n||n;const N=n=>{const s=S();return s&&s.kt&&s.kt.n&&s.kt.n[n]};
const news=(m,a,b)=>{try{X.EC.w_news(m,X.EC.w_rel(a,b))}catch(e){log(m,'hi')}};
const nhaNat=()=>{const s=S();return s.loc&&D().PROV[s.loc.p]?D().PROV[s.loc.p].nat:null};
const gdO=()=>{const w=S().w;w.gd=w.gd||{};return w.gd};
const lv=(a,b)=>gdO()[a+'>'+b]||0;
const doi=(a,b,v)=>{const g=gdO();g[a+'>'+b]=cl((g[a+'>'+b]||0)+v,0,100)};
const dangDanh=(a,b)=>(S().w.wars||[]).some(w=>(w.a===a&&w.b===b)||(w.a===b&&w.b===a));
function thu(i){const s=S();const b=D().BORDER[i];const t=(s.w.ten||{})[i]||0;const last=(s.w.last||{})[i];return t>=40||dangDanh(b[0],b[1])||(last!=null&&s.t-last<120)}
/* khu biên của nước nhà giáp nước thù có mạng gián điệp từ m; trả [{p, n nước thù}] */
function bienThu(m){const s=S();const nn=nhaNat();const L=[];D().BORDER.forEach((b,i)=>{if(!thu(i))return;let p=null,z=null;if(b[0]===nn){p=b[4];z=b[1]}else if(b[1]===nn){p=b[5];z=b[0]}if(p&&z&&lv(z,nn)>=m)L.push({p,n:z})});return L}
function thang(){const s=S();if(!s||!s.w||s.gdTat)return;
  D().BORDER.forEach((b,i)=>{const h=thu(i);for(const [x,y] of [[b[0],b[1]],[b[1],b[0]]]){const o=N(x);if(!o||!N(y))continue;
    if(h){doi(x,y,(dangDanh(x,y)?0.8:0.4)*(o.bac<0?0.3:1));const m=lv(x,y);
      if(m>0&&chance(m/4000)){doi(x,y,-R(20,35));if(s.w.ten)s.w.ten[i]=Math.min(100,(s.w.ten[i]||0)+5);const pp=D().PROV[b[0]===y?b[4]:b[5]];news(`Quan quân ${tenN(y)} bắt được một toán gián điệp của ${tenN(x)} ở ${pp?pp.n:'vùng biên'}.`,x,y)}}
    else doi(x,y,-0.3)}});
  nguoiNha()}
/* cộng sức trong chiến tranh (gọi từ BN_CT.suc) */
function intel(w,n){if(!w||S().gdTat)return 0;const d=w.a===n?w.b:w.b===n?w.a:null;if(!d)return 0;return cl((lv(n,d)-lv(d,n))/15,0,5)}
const placeP=c=>{try{const p=G().placeOf(c);return p&&p.p||p}catch(e){return null}};
function seatP(c){try{const W=X.EC.seatWh(c.seat);return W&&W.p}catch(e){return null}}
const BUON=['hangrong','chu','tieu','laido','tieunhi','thulai'];
function nguoiNha(){const s=S();if(!head()||!X.EVMAP)return;const L=alive().filter(c=>inClan(c)&&age(c)>=18);
  if(X.EVMAP.gdi_bat_gian&&s.t>=(s.gdCdB||0)&&chance(0.04)){const B=bienThu(30);if(B.length){
    const c=L.find(c=>c.job==='quan'&&c.seat&&!c.away&&B.some(x=>x.p===seatP(c)))||L.find(c=>c.job==='nhadich'&&!c.away&&B.some(x=>x.p===s.loc.p));
    if(c){const b=B.find(x=>x.p===(c.job==='quan'?seatP(c):s.loc.p));s.gdCdB=s.t+36;let n=null;
      try{n=G().tie.ensure(c,{key:'gd:'+s.t+':'+c.id,vai:'quen',nghe:pickNghe(),g:chance(0.8)?'nam':'nu',age:R(25,50),tier:2,main:'eq',noHouse:1,why:'bị nghi là gián điệp '+tenN(b.n)})}catch(e){console.error(e)}
      if(n)X.enqueue('ev',c.id,{ev:'gdi_bat_gian',data:{n:b.n,npc:n.id,that:chance(0.7)?1:0}})}}}
  if(X.EVMAP.gdi_moi_chao&&s.t>=(s.gdCdM||0)&&chance(0.03)){const B=bienThu(20).filter(x=>x.p===s.loc.p);if(B.length){
    const c=L.find(c=>BUON.includes(c.job)&&!c.away&&!c.flags.gdThat);
    if(c){s.gdCdM=s.t+48;let n=null;try{n=G().tie.ensure(c,{key:'gdm:'+s.t+':'+c.id,vai:'quen',nghe:'khách buôn từ '+tenN(B[0].n),g:'nam',age:R(30,55),tier:3,main:'tri',noHouse:1,why:'người lạ từ '+tenN(B[0].n)})}catch(e){console.error(e)}
      if(n)X.enqueue('ev',c.id,{ev:'gdi_moi_chao',data:{n:B[0].n,npc:n.id}})}}}
  for(const c of L){const f=c.flags;if(f.gdThat){c.purse=(c.purse||0)+mm(2)}}}
const NGHE=['người buôn vải','thầy bói dạo','người bán thuốc rong','phu thuyền','người hành hương'];
function pickNghe(){return NGHE[R(0,NGHE.length-1)]}
function nam(){const s=S();if(!s||s.gdTat)return;
  for(const c of alive()){if(!inClan(c))continue;const f=c.flags;
    if(f.gdThat&&chance(0.12)){const n=f.gdThat.n;delete f.gdThat;log(`Quan nha bắt được thư từ qua lại giữa ${nameOf(c)} với người của ${tenN(n)}.`,'hi');try{G().law.case(c,'thong_dich',{ev:70})}catch(e){console.error(e)}}
    else if(f.gdGia&&chance(0.05)){delete f.gdGia;log(`Có kẻ tố ${nameOf(c)} từng nhận lời làm nội gián cho giặc lúc bị bắt.`,'hi');try{G().law.case(c,'thong_dich',{ev:35,mi:1})}catch(e){console.error(e)}}}}
X.yearly.push(()=>{try{nam()}catch(e){console.error(e)}});
X.fn.gdThang=thang;
window.BN_GD={thang,nam,intel,lv,doi,bienThu,tenN,nhaNat,get X(){return X}};
});
