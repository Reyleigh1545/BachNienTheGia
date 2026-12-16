/* Bách Niên Thế Gia · d.1.5.131 · TÙ BINH (chủ dự án chọn qua hộp 15/12, mảng 3 của chiến tranh giữa các nước).
   Cả nước: mỗi tháng chiến tranh mỗi bên bắt một ít quân bên kia (w.tb {nước: số tù đang giữ}, trừ thật vào quân bên bị bắt).
     Hết chiến tranh: đổi tù ngang số; phần dư bên thắng giữ thì bên thua chuộc 3 lạng mỗi người từ quốc khố (khố cạn thì chuộc phần trả nổi, còn lại bên thắng thả dần); phần dư bên thua giữ thì phải trả hết không lấy gì. Tù trở về thành quân lại.
   Người nhà đi lính: lúc chiến sự, lần "tử trận" có 40 phần trăm thành bị bắt (c.flags.tuBinh {n nước giữ, t, w cuộc chiến, khai, canh NPC lính canh, giu}). Không còn là người ở doanh trại:
     không quân bổng, không lập công, không xét thăng, không về phép, không mối, không gặp chuyện quân ngũ thường; tâm trạng nền thấp hơn 18; mỗi tháng sức −1 (khai rồi thì −0,4; trừ phần tự hồi còn khoảng −0,3), chết trong ngục 0,25 phần trăm mỗi tháng.
     2–5 tháng sau gặp tbb_giam (trốn, nhẫn, kết thân lính canh, khai tin quân); 6–14 tháng chiêu dụ làm nội gián (tbb_chieu_du); gia chủ nhận thư đòi chuộc sau 4–10 tháng (tbb_chuoc).
     Hết chiến tranh: được đổi về, trừ khi nước nhà là bên thua thì 35 phần trăm bị giữ lại chờ chuộc (thư chuộc lần nữa), không ai chuộc thì 1–4 năm sau được thả.
   Ra tù: nghỉ trận 6 tháng; người đã giả nhận làm nội gián thì gặp gdi_hai_mang (nhận thật thì đã thành gián điệp, world-giandiep.js); người đã khai tin quân 30 phần trăm bị tố thành án Thông địch nhẹ hai bậc. Gia chủ dâng đơn (tbb_chuoc) thì người ấy chắc có tên đổi tù. Tắt bằng S.tbTat. */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
const S=()=>X.S;const D=()=>window.D;const {R,chance,log,alive,inClan,P,head,later,enqueue,nameOf}=X;const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const tenN=n=>(D().NAT[n]||{}).n||n;
const N=n=>{const s=S();return s&&s.kt&&s.kt.n&&s.kt.n[n]};
const G=()=>X.EC.G;
const news=(m,a,b)=>{try{X.EC.w_news(m,X.EC.w_rel(a,b))}catch(e){log(m,'hi')}};
const nhaNat=()=>{const s=S();return s.loc&&D().PROV[s.loc.p]?D().PROV[s.loc.p].nat:null};
const tu=c=>!!(c&&c.flags&&c.flags.tuBinh&&c.dead==null);
const warOf=id=>(S().w&&S().w.wars||[]).find(w=>w.id===id)||null;
/* ---------- cả nước ---------- */
function thang(){const s=S();if(!s||!s.w||s.tbTat)return;
  if(s.w.tuCho){for(const x of s.w.tuCho){const v=Math.min(x.q,x.m);x.q-=v;const o=N(x.n);if(o)o.quan+=v}s.w.tuCho=s.w.tuCho.filter(x=>x.q>0);if(!s.w.tuCho.length)delete s.w.tuCho} /* d.1.5.137 */
  for(const w of s.w.wars||[]){w.tb=w.tb||{};
    for(const [ta,dich] of [[w.a,w.b],[w.b,w.a]]){const o=N(dich);if(!o||o.quan<=0)continue;const n=Math.round(o.quan*0.0004*(0.5+Math.random()));if(!n)continue;o.quan-=n;w.tb[ta]=(w.tb[ta]||0)+n}}
  for(const c of alive())if(tu(c))giam(c)}
function ket(w,h){const s=S();if(!w||s.tbTat)return;const tb=w.tb||{};const A=tb[w.a]||0,B=tb[w.b]||0;const doi=Math.min(A,B);
  const oa=N(w.a),ob=N(w.b);if(oa)oa.quan+=doi;if(ob)ob.quan+=doi;
  let lai='';
  if(A!==B){const giu=A>B?w.a:w.b,mat=A>B?w.b:w.a,du=Math.abs(A-B);const og=N(giu),om=N(mat);
    if(h&&h.thang===giu&&om&&og){const tra=Math.min(du,Math.max(0,Math.floor(Math.max(0,om.bac)*0.3/3)));om.bac-=tra*3;og.bac+=tra*3;om.quan+=tra;const con=du-tra;if(con>0)(s.w.tuCho=s.w.tuCho||[]).push({n:mat,g:giu,q:con,m:Math.max(1,Math.ceil(con/24))});
      lai=tra?` ${tenN(mat)} nộp ${(tra*3).toLocaleString('vi-VN')} lạng chuộc ${tra.toLocaleString('vi-VN')} quân${con>0?`, còn ${con.toLocaleString('vi-VN')} người bị ${tenN(giu)} giữ lại, thả dần trong hai năm`:` còn bị ${tenN(giu)} giữ`}.`:` ${tenN(mat)} không còn bạc chuộc, ${con.toLocaleString('vi-VN')} quân bị ${tenN(giu)} giữ lại, thả dần trong hai năm.`}
    else if(om){om.quan+=du;lai=` ${tenN(giu)} phải thả hết ${du} tù binh không đòi gì.`}}
  if(A||B)news(`Hai bên ${tenN(w.a)} và ${tenN(w.b)} đổi ${doi} tù binh.${lai}`,w.a,w.b);
  const nn=nhaNat();
  for(const c of alive()){if(!tu(c)||c.flags.tuBinh.w!==w.id)continue;
    if(h&&h.thua===nn&&!c.flags.tuBinh.uu&&chance(0.35)){c.flags.tuBinh.giu=s.t+R(12,48);log(`${nameOf(c)} không có tên trong danh sách đổi tù: ${tenN(c.flags.tuBinh.n)} giữ lại chờ chuộc.`,'hi');
      if(head()&&!c.flags.tuBinh.chuoc2){c.flags.tuBinh.chuoc2=1;later(head(),'tbb_chuoc',R(1,3),{tu:c.id})}}
    else tha(c,'được đổi về sau hòa ước')}}
/* ---------- người nhà ---------- */
function bat(c){const s=S();if(s.tbTat||!s.war||!s.war.wid||!s.war.enemy||!N(s.war.enemy))return false;if(!inClan(c)||tu(c))return false;if(!chance(0.4))return false;
  c.flags.tuBinh={n:s.war.enemy,t:s.t,w:s.war.wid,khai:0,canh:null,giu:0};const w=warOf(s.war.wid);if(w){w.tb=w.tb||{};w.tb[s.war.enemy]=(w.tb[s.war.enemy]||0)+1}
  log(`${nameOf(c)} bị quân ${tenN(s.war.enemy)} bắt sống sau một trận thua, nay đang bị giam.`,'hi');
  later(c,'tbb_giam',R(2,5),{});
  if(chance(0.6)){let n=null;try{n=G().tie.ensure(c,{key:'tbcd:'+c.id+':'+s.t,vai:'quan',nghe:'viên quan coi tù binh',g:'nam',age:R(35,58),tier:4,main:'tri',noHouse:1,why:'coi ngục khi mình bị bắt'})}catch(e){console.error(e)}if(n)later(c,'tbb_chieu_du',R(6,14),{npc:n.id})}
  if(head()&&head().id!==c.id)later(head(),'tbb_chuoc',R(4,10),{tu:c.id});return true}
function giam(c){const s=S();const t=c.flags.tuBinh;
  if(t.giu){if(s.t>=t.giu)tha(c,'được thả sau mấy năm bị giữ');return}
  if(!warOf(t.w)){tha(c,'được thả khi chiến sự đã yên');return}
  c.suc=Math.max(1,(c.suc||0)-(t.khai?0.4:1)); /* bù lại phần sức tự hồi mỗi tháng */
  if(chance(t.khai?0.0012:0.0025)){try{X.EC.die(c,'chết trong ngục '+tenN(t.n))}catch(e){console.error(e)}}}
function tha(c,why){const t=c.flags.tuBinh;if(!t)return;delete c.flags.tuBinh;c.flags.nghiTran=S().t+6;c.flags.tbDa=(c.flags.tbDa||0)+1;
  log(`${nameOf(c)} ${why}, trở về doanh trại sau ${Math.max(1,S().t-t.t)} tháng ở ngục ${tenN(t.n)}.`,'gd');
  if(t.haiMang===1&&window.BN_GD)later(c,'gdi_hai_mang',R(1,3),{n:t.n});
  if(t.khai&&chance(0.3)){log('Có tù binh khác về khai rằng '+nameOf(c)+' đã nói tin quân cho giặc lúc bị giam.','hi');try{G().law.case(c,'thong_dich',{ev:40,mi:2})}catch(e){console.error(e)}}}
function moTa(w){const tb=w&&w.tb;if(!tb)return '';const L=[w.a,w.b].filter(n=>tb[n]>0).map(n=>`${tenN(n)} giữ ${tb[n]} tù binh`);return L.length?' · '+L.join(', '):''}
X.fn.tbThang=thang;
window.BN_TB={moTa,thang,ket,bat,giam,tha,tu,tenN,nhaNat,warOf,get X(){return X}};
});
