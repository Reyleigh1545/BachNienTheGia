/* Bách Niên Thế Gia · 7.0.0-d.1.5.88 · QUAN TRƯỜNG: THĂNG CHUYỂN DO CẤP TRÊN QUYẾT (chủ dự án 3/12, CLAUDE.md mục 10 ý 16 đến 20, 30; 4/12 Tin 13 "làm nốt").
   - Bỏ nút Thăng tiến tự bấm xin xét. Mỗi năm (tháng 3, vòng năm của engine) có kỳ KHẢO CÔNG cho từng quan văn đang ngồi ghế:
     điểm việc của chức (theo loại việc của ghế: coi dân, thuế, án, học, giám sát, giấy tờ; chỉ số hợp việc, thông thạo, liêm, sức bỏ ra năm qua,
     tình hình thật của khu nếu là ghế địa phương) so với CHỈ TIÊU của bậc ghế → vượt, đạt, không đạt.
   - CẤP TRÊN TRỰC TIẾP là người thật đang ngồi ghế cao hơn TRỌN MỘT PHẨM (chánh Bát xét chánh Cửu, không tính tòng Bát) trong cùng nha môn,
     rồi lên phủ, tỉnh, bộ Lại (ghế trung ương: lên Thượng thư, nội các). Người ấy đề xuất; KHẢO CÔNG TY bộ Lại (người thật) duyệt;
     ghế từ Ngũ phẩm trở lên phải có HOÀNG ĐẾ phê (ở kinh xét gắt hơn).
   - Vượt chỉ tiêu: được khen (danh vọng, thưởng một tháng bổng, công trạng). Vượt hai lần ở ghế đang ngồi và đủ thời gian ở bậc, đủ thông thạo, trí
     thì được đề bạt lên ĐÚNG MỘT BẬC, ưu tiên cùng tỉnh, rồi khu kề, rồi nơi khác trong nước.
   - Điều đi xa chỉ khi BỊ LÀM KHÓ (cấp trên ghét, mang oán) hoặc CẤP TRÊN CỐ Ý THỬ (người giỏi, hiếm). Không đạt nhiều năm thì bị khiển trách, rồi giáng.
   - Người chơi điều khiển quan thì mỗi năm có hộp "Việc của chức" chọn cách làm (tận tâm, đúng phận, buông cho nha lại ăn lễ, biếu cấp trên);
     quan ở xa tự làm theo tính (liêm).
   - Quan võ: lên cấp quân do THƯỢNG QUAN THẬT (đời lính) xét theo công; ghế do BINH BỘ (Chức phương ty, người thật) bổ, ưu tiên cùng tỉnh;
     ghế từ Ngũ phẩm cần Hoàng đế phê.
   Mọi con số là tao chọn, chưa chơi tay. */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
const {R,chance,log,alive,inClan,enqueue,nameOf,pick,clamp,age,esc,money,fx}=X;
const S=()=>X.S;const E=()=>X.EC;const G=()=>X.EC.G;const D=()=>window.D;
const pN=p=>(D().PROV[p]||{}).n||'nơi xa';
const BONG=[2.8,3.3,4.5,6,8,12,20,32,52];
const bong=c=>{const T=E().seatTm(c.seat);if(!T)return 0;return Math.round(BONG[Math.min(8,T.r)]*(T.sg?1:0.9)*1000)};
const PHAM=['Cửu','Bát','Thất','Lục','Ngũ','Tứ','Tam','Nhị','Nhất'];
/* ---------- việc của chức ---------- */
const TAGW={dan:{tri:.45,eq:.35,mi:.2},thue:{tri:.55,eq:.35,mi:.1},an:{tri:.6,eq:.25,vo:.15},hoc:{tri:.85,eq:.15},giam:{tri:.6,eq:.3,mi:.1},kinh:{tri:.6,eq:.4},suc:{tri:.4,vo:.3,eq:.3},y:{tri:1}};
const VIEC={dan:['giữ dân yên, thu đủ thuế, xử án không để tồn','Đi khắp các làng, xử án ngay tại chỗ'],thue:['thu đủ ngạch thuế, không để thất thu, không để dân oán','Đích thân soát sổ thuế từng nơi'],
  an:['xử án cho rõ, bắt trộm cướp, giữ ngục','Đích thân tra án, đi tuần đêm'],hoc:['dạy học trò, lo số người đỗ','Ngày đêm giảng sách, chấm bài cho học trò'],
  giam:['can gián, dò xét quan lại sai phạm','Mở sổ dò xét từng nha môn'],kinh:['giấy tờ, chiếu chỉ, sổ sách không chậm trễ','Thức khuya cho xong mọi giấy tờ'],suc:['việc của nha','Đích thân lo từng việc'],y:['thuốc men','Đích thân bốc thuốc']};
const viec=T=>VIEC[T.tag]||VIEC.kinh;
/* d.1.5.115 (Tin 69: "lựa chọn cứ bị giống nhau, cứ làm hết sức hoặc làm theo bổn phận hoặc mặc kệ hoặc đi đút lót"):
   hộp Việc của chức chọn VIỆC TRỌNG TÂM riêng theo loại ghế. Mỗi hướng: sc điểm khảo công nền, s chỉ số hợp (giỏi thì thêm điểm, kém thì bớt),
   y tác dụng mỗi năm (khu: long lòng dân, trat trật tự, thuy thủy lợi, thinh độ thịnh; sup quan hệ cấp trên; người: suc, tam, fame, m),
   ev việc ghế hay gặp hơn khi theo hướng ấy. Hướng "le" (buông cho nha lại, nhận lễ) chỉ hiện khi liêm dưới 40. */
const TRONG={
 dan:[{k:'de',l:'Lo đê điều, mương máng',cach:'lo đê điều',s:'tri',sc:3,y:{thuy:3,long:1,suc:-1},ev:['qtv_dan','qtv_dan2','qtv_dan6']},
  {k:'nong',l:'Khuyến nông, bớt phu dịch',cach:'khuyến nông',s:'eq',sc:1,y:{long:3,thinh:1,fame:1},ev:['qtv_dan4','qtv_dan5','qtv_dan8']},
  {k:'an',l:'Dẹp trộm cướp, giữ trật tự',cach:'giữ trật tự',s:'vo',sc:3,y:{trat:3,long:-1,suc:-1},ev:['qtv_dan3','qtv_dan9','qtv_dan10']},
  {k:'kien',l:'Ngồi công đường xử kiện cho nhanh',cach:'xử kiện nhanh',s:'tri',sc:4,y:{trat:1,tam:-2},ev:['qtv_dan7','qtv_dan11','qtv_dan12']}],
 thue:[{k:'du',l:'Thu đủ ngạch, không chậm một đồng',cach:'thu đủ ngạch',s:'tri',sc:5,y:{long:-2,sup:2},ev:['qtv_thue4','qtv_thue9','qtv_thue11']},
  {k:'khoan',l:'Giãn hạn cho nhà nghèo, thu nhà giàu trước',cach:'khoan cho dân nghèo',s:'eq',sc:0,y:{long:3,fame:2,sup:-1},ev:['qtv_thue3','qtv_thue6','qtv_thue12']},
  {k:'so',l:'Rà lại sổ đinh, sổ điền',cach:'rà sổ đinh điền',s:'tri',sc:3,y:{suc:-1,m:1},ev:['qtv_thue','qtv_thue5','qtv_thue7']},
  {k:'cho',l:'Nới thuế chợ cho buôn bán',cach:'nới thuế chợ',s:'mi',sc:1,y:{thinh:2,long:1},ev:['qtv_thue2','qtv_thue8','qtv_thue10']}],
 an:[{k:'tra',l:'Tra xét kỹ từng án, không để oan',cach:'tra án kỹ',s:'tri',sc:2,y:{long:2,fame:2,suc:-1},ev:['qtv_an','qtv_an4','qtv_an8','qtv_an11']},
  {k:'nhanh',l:'Xử nhanh, không để án tồn',cach:'xử nhanh',s:'eq',sc:5,y:{trat:1,long:-1},ev:['qtv_an6','qtv_an10']},
  {k:'tuan',l:'Tăng tuần đêm, lùng bắt trộm cướp',cach:'lùng bắt trộm cướp',s:'vo',sc:3,y:{trat:3,suc:-2},ev:['qtv_an2','qtv_an7','qtv_an9','qtv_an12']},
  {k:'nguc',l:'Sửa ngục, xét lại án cũ',cach:'xét lại án cũ',s:'eq',sc:1,y:{long:3,fame:1,sup:-1},ev:['qtv_an3','qtv_an5','qtv_an10']}],
 hoc:[{k:'thi',l:'Luyện thi, lo số người đỗ',cach:'luyện thi',s:'tri',sc:5,y:{tam:-2},ev:['qtv_hoc2','qtv_hoc5','qtv_hoc12']},
  {k:'ngheo',l:'Mở lớp cho con nhà nghèo',cach:'dạy con nhà nghèo',s:'eq',sc:1,y:{long:2,fame:3},ev:['qtv_hoc','qtv_hoc8','qtv_hoc10']},
  {k:'sach',l:'Khảo sách, soạn bài giảng',cach:'soạn sách',s:'tri',sc:2,y:{m:1,fame:1,suc:-1},ev:['qtv_hoc6','qtv_hoc11']},
  {k:'giao',l:'Mời danh sĩ về giảng, kết giao văn nhân',cach:'kết giao văn nhân',s:'mi',sc:2,y:{fame:2,sup:1,tam:1},ev:['qtv_hoc3','qtv_hoc7','qtv_hoc9']}],
 giam:[{k:'hac',l:'Dò xét kỹ, hặc thẳng tay',cach:'hặc thẳng tay',s:'tri',sc:5,y:{fame:2,sup:-2},ev:['qtv_giam','qtv_giam3','qtv_giam6','qtv_giam10']},
  {k:'gian',l:'Dâng sớ can gián việc lớn của triều',cach:'can gián',s:'eq',sc:2,y:{fame:4,tam:-2},ev:['qtv_giam5','qtv_giam8','qtv_giam10']},
  {k:'hoa',l:'Giữ hòa khí, chỉ hặc việc lớn',cach:'giữ hòa khí',s:'eq',sc:0,y:{sup:3,tam:1},ev:['qtv_giam3','qtv_giam9','qtv_giam11']},
  {k:'dan',l:'Nhận đơn kêu oan của dân',cach:'nhận đơn của dân',s:'eq',sc:2,y:{fame:2,suc:-1},ev:['qtv_giam2','qtv_giam4','qtv_giam7']}],
 kinh:[{k:'han',l:'Giữ đúng hạn mọi giấy tờ',cach:'giữ đúng hạn',s:'tri',sc:5,y:{suc:-1,tam:-1},ev:['qtv_kinh','qtv_kinh4','qtv_kinh5','qtv_kinh11']},
  {k:'gon',l:'Sửa lệ lối, bớt giấy tờ thừa',cach:'sửa lệ lối',s:'tri',sc:2,y:{m:1,fame:1},ev:['qtv_kinh3','qtv_kinh7','qtv_kinh9']},
  {k:'giao',l:'Lo quan hệ với các nha môn',cach:'lo quan hệ',s:'mi',sc:2,y:{sup:3},ev:['qtv_kinh2','qtv_kinh6','qtv_kinh10']},
  {k:'kem',l:'Kèm cặp thư lại mới',cach:'kèm thư lại',s:'eq',sc:3,y:{tam:-1,fame:1},ev:['qtv_kinh5','qtv_kinh8','qtv_kinh12']}]};
const LE={k:'le',l:'Giao việc cho nha lại, nhận lễ của kẻ cầu cạnh',cach:'buông việc cho nha lại',s:'eq',sc:-6,y:{long:-2,trat:-1,liem:-2,le:2}};
const trongDS=(T,c)=>{const L=(TRONG[T&&T.tag]||TRONG.kinh).slice();if(c&&(c.liem==null?50:c.liem)<40)L.push(LE);return L};
const trongOf=c=>{const k=c.flags&&c.flags.qtCach;if(k==null||typeof k!=='string')return null;if(k==='le')return LE;const T=E().seatTm(c.seat);return (TRONG[T&&T.tag]||TRONG.kinh).find(x=>x.k===k)||null};
/* điểm khảo công của hướng đã chọn: nền sc cộng độ hợp chỉ số (−3 … +4), quy về qtE (diem nhân 10) */
const trongE=(c,F)=>F?(F.sc+clamp(((c[F.s]||50)-60)/10,-3,4))/10:0;
/* tác dụng một năm của hướng: đổi khu thật, quan hệ cấp trên, chỉ số người; trả danh sách dòng để hộp hiện */
const KTEN={long:'Lòng dân trong vùng',trat:'Trật tự trong vùng',thuy:'Thủy lợi trong vùng',thinh:'Độ thịnh trong vùng'};
function trongAp(c,F){const y=F.y||{};const dong=[];const me={};
  try{const W=E().seatWh(c.seat);const kt=W&&W.local?(G().kt&&G().kt.ensure?G().kt.ensure():S().kt):null;const k=kt&&kt.k&&kt.k[W.p];
    if(k)for(const f in KTEN)if(y[f]){k[f]=clamp((k[f]==null?50:k[f])+y[f],0,100);dong.push([KTEN[f],y[f]])}}catch(e){}
  if(y.sup){const sp=c.flags.qtSup&&G().tie&&G().tie.get(c.flags.qtSup);if(sp)me.qhSup=[sp,y.sup]}
  ['suc','tam','fame','m','liem'].forEach(k=>{if(y[k])me[k]=y[k]});if(y.le)me.purse=bong(c)*y.le;return {dong,me}}
const chiTieu=T=>Math.round(clamp(((T.req&&T.req.tri)||40)*0.6+15+T.r*2.5+(T.sg?1:0),30,95));
function diem(c){const T=E().seatTm(c.seat);if(!T)return 0;const w=TAGW[T.tag]||TAGW.kinh;let ab=0,ws=0;for(const k in w){ab+=(c[k]||0)*w[k];ws+=w[k]}ab/=ws;
  let sc=ab*0.6+(c.m||0)*0.3+((c.liem==null?50:c.liem)-50)*0.1+R(-9,9)+(c.flags.qtE||0)*10+(c.flags.qtB||0); /* d.1.5.92: qtB = công khảo từ việc riêng của ghế (qtv_*) */
  const W=E().seatWh(c.seat);const k=W&&W.local&&S().kt&&S().kt.k?S().kt.k[W.p]:null;if(k)sc+=clamp(((k.long||50)-50)/6+((k.trat||50)-50)/8,-8,8);
  const sp=c.flags.qtSup&&G().tie&&G().tie.get(c.flags.qtSup);if(sp)sc+=clamp((sp.rel||0)/12,-4,4);
  if(c.suc<40)sc-=6;if(c.tam<30)sc-=4;return Math.round(clamp(sc,0,100))}
/* ---------- cấp trên trực tiếp ---------- */
let IDX=null,IDXk='';
function idx(nat){const key=nat+':'+Math.floor(S().t/12);if(IDX&&IDXk===key)return IDX;IDX={};IDXk=key;const O=E().OFFICES;
  for(const tid in O){const T=O[tid];if(T.mil||T.tag==='y')continue;(D().seatKeys(tid,nat)||[]).forEach(k=>{const u=k.split('|')[1];(IDX[u]=IDX[u]||[]).push(k)})}return IDX}
const natP=p=>(D().PROV[p]||{}).nat||'trieu';
function chain(key){const W=E().seatWh(key);if(!W)return [];const nat=natP(W.p),suf=nat==='trieu'?'':'@'+nat;const I=idx(nat);
  const lai='B:lai'+suf,K=nat==='trieu'?'K':'K@'+nat;
  if(W.t==='K')return [W.u];if(W.t==='B')return [W.u,K];
  const F=Object.keys(I).filter(u=>u.indexOf('F:'+W.p+':')===0);
  if(W.t==='H'||W.t==='C')return [W.u].concat(F,['P:'+W.p,lai]);
  if(W.t==='F')return [W.u,'P:'+W.p,lai];
  return [W.u,'P:'+W.p,lai]}
function npcOf(st,key,why){const n=E().holderNp(st);if(!n)return null;try{if(G().tie&&G().tie.adopt)G().tie.adopt(n,{vai:['quan'],nghe:E().seatName(key),tier:clamp(3+Math.floor((E().seatTm(key).r||0)/2),3,6),rel:n.rel||0,liem:st.liem,key:'off:'+key,why})}catch(e){}return n}
function capTren(c){const key=c.seat;const T=E().seatTm(key);if(!T)return null;const W=E().seatWh(key);if(!W)return null;const I=idx(natP(W.p));
  for(const u of chain(key)){const L=(I[u]||[]).filter(k=>k!==key&&(E().seatTm(k).r||0)>=(T.r||0)+1).sort((a,b)=>(E().seatTm(a).r-E().seatTm(b).r)||((E().seatTm(b).tag===T.tag)-(E().seatTm(a).tag===T.tag))||((E().seatTm(b).tag==='dan')-(E().seatTm(a).tag==='dan')));
    for(const k of L){const st=E().offState(k);if(st.vac)continue;if(st.holder){const p=X.P(st.holder);if(p&&p.dead==null)return {key:k,fam:p,n:nameOf(p)};continue}const n=npcOf(st,k,'cấp trên');if(n)return {key:k,st,np:n,n:n.n}}}
  return null}
/* người xét ở bộ: Khảo công ty (bộ Lại) cho quan văn, Chức phương ty (bộ Binh) cho quan võ */
function boXet(mil,nat){const tid=mil?'chucphuong':'khaocong';const ks=D().seatKeys(tid,nat||D().curNat())||[];const k=ks[0];if(!k)return null;const st=E().offState(k);if(st.vac)return {key:k,n:null,liem:50};if(st.holder){const p=X.P(st.holder);return p?{key:k,fam:p,n:nameOf(p),liem:p.liem||50}:null}
  const n=npcOf(st,k,mil?'xét quan võ':'xét công quan lại');return {key:k,np:n,n:n?n.n:st.n,liem:st.liem==null?50:st.liem}}
function vuaXet(key,c){const k=(window.BN_VQ&&window.BN_VQ.vua&&window.BN_VQ.vua()&&window.BN_VQ.vua().k)||(S().dyn&&S().dyn.k)||{};const W=E().seatWh(key);const kinh=W&&(W.t==='K'||W.t==='B'||(D().PROV[W.p]&&D().PROV[W.p].k==='kinh'));
  return clamp(0.82-((k.nghi||40)-40)/150-(kinh?0.12:0)+((c.fame||0)>=600?0.05:0)+((c.liem||50)>=70?0.05:0)-((c.liem||50)<35?0.1:0),0.25,0.95)}
const vuaTen=()=>{const W=window.BN_VQ;const v=W&&W.vua&&W.vua();return v&&v.n?v.n:'Hoàng đế'};
/* ---------- tìm ghế ---------- */
function ke(p){return ((D().ADJ&&D().ADJ[p])||[]).map(z=>z[0])}
function ghe(c,tb,o){o=o||{};const mil=!!o.mil;const kp=E().kinPosts(c);const cur=c.seat;const curW=cur&&E().seatWh(cur);const p0=curW?curW.p:(S().loc&&S().loc.p);const nat=natP(p0);const O=E().OFFICES;const out=[];let moi=0;
  for(const tid in O){const T=O[tid];if(!!T.mil!==mil||T.tag==='y')continue;if(mil){if(T.ar!==tb)continue}else if(T.r*2+T.sg!==tb)continue;
    if(Object.keys(T.req||{}).some(k=>(c[k]||0)<T.req[k]*0.95))continue;
    for(const k of (D().seatKeys(tid,nat)||[])){if(k===cur)continue;const W=E().seatWh(k);if(!W)continue;const xa=W.p===p0?0:ke(p0).includes(W.p)?1:2;
      if(xa===2&&!(S().off&&S().off[k])){if(moi>=10||Math.random()>0.25)continue;moi++} /* ghế xa chưa có sổ: chỉ dò thêm vài ghế, không tạo sổ cho cả nước */if(E().barReason(c,k,kp))continue;const st=E().offState(k);
      const trong=st.vac&&!st.holder;const huu=!st.vac&&!st.holder&&((st.age||50)>=60||(o.nhuong&&(st.ab||60)<E().myAb(c)-8));if(!trong&&!huu)continue;const kt=S().kt&&S().kt.k?S().kt.k[W.p]:null;
      out.push({k,T,xa,trong,kho:(kt?100-(kt.trat||50):50)+(W.t==='A'?25:0)})}}
  if(o.xa){const L=out.filter(x=>x.xa===2).sort((a,b)=>b.kho-a.kho);return L.length?L[Math.floor(Math.random()*Math.min(3,L.length))]:null}
  out.sort((a,b)=>(a.xa-b.xa)||(b.trong-a.trong)||((b.T.mul||1)-(a.T.mul||1)));return out[0]||null}
function nhan(c,k,why){const st=E().offState(k);if(!st.vac&&!st.holder){const cu=st.n;const gia=(st.age||50)>=60;st.vac=true;log(`${cu} ${gia?'cáo lão':'được điều sang nha môn khác'}, ghế ${E().seatName(k)} để trống.`,'gd')}
  const kq=E().assignPost(c,k);if(kq){c.flags.qtk={v:0,k:0,h:[]};c.flags.qtThu=null;log(`${nameOf(c)} ${why} ${E().seatName(k)}, ${E().phTxt(E().seatTm(k))}.`,'gd')
    /* d.1.5.116 (Tin 70, save họ Đồng: lên Tri châu tháng 3 năm 29 mà tới tháng 3 năm 30 mới có hộp Việc của chức): nhận ghế mới thì hỏi việc trọng tâm ngay, không chờ kỳ khảo công sau */
    if(c.job==='quan'&&E().isCtrl(c)&&!S().queue.some(q=>q.ev==='qt_viec'&&q.cid===c.id)){c.flags.qtVS=c.seat;c.flags.qtVT=S().t;enqueue('ev',c.id,{ev:'qt_viec',data:{sup:c.flags.qtSup||null}})}}return kq}
/* ---------- kỳ khảo công ---------- */
const qk=c=>c.flags.qtk||(c.flags.qtk={v:0,k:0,h:[]});
function khao(c){const T=E().seatTm(c.seat);if(!T)return;const q=qk(c);const sc=diem(c),tg=chiTieu(T);const gr=sc>=tg+10?2:sc>=tg-6?1:0;
  q.h.push({y:Math.floor(S().t/12),sc,tg,gr});if(q.h.length>6)q.h.shift();if(gr===2)q.v++;q.k=gr===0?q.k+1:0;
  const sup=capTren(c);c.flags.qtSup=sup&&sup.np?sup.np.id:null;const supT=sup?sup.n:'bộ Lại';const F0=trongOf(c);const cach=F0?`, ${F0.cach}`:c.flags.qtCach!=null&&CACH[c.flags.qtCach]?`, ${CACH[c.flags.qtCach]}`:''; /* d.1.5.113: một dòng ngắn */
  const n=sup&&sup.np;const ghet=n&&((n.rel||0)<=-25||(n.oan||0)>0);
  c.flags.qtE=0;c.flags.qtB=0;
  if(gr===2){const v=bong(c);c.purse=(c.purse||0)+v;c.cong=(c.cong||0)+5;E().addStat(c,'fame',3+T.r);log(`Khảo công: ${nameOf(c)}${cach}, vượt chỉ tiêu (${sc}/${tg}); ${supT} khen, thưởng ${money(v)}.`,'gd');
    if(n&&G().tie)G().tie.rel(n,3,'cấp dưới làm việc giỏi')}
  else if(gr===1)log(`Khảo công: ${nameOf(c)}${cach}, đạt chỉ tiêu (${sc}/${tg}).`,'gd');
  else{E().addStat(c,'fame',-3);E().addStat(c,'tam',-3);log(`Khảo công: ${nameOf(c)}${cach}, không đạt chỉ tiêu (${sc}/${tg}); ${supT} trách.`,'hi')}
  /* đề bạt */
  if(gr===2&&q.v>=(c.flags.qtThu?1:2)&&!E().promoWhy(c)){
    if(ghet&&chance(0.55)){log(`${supT} gác hồ sơ đề bạt ${nameOf(c)} lại.`,'hi');return}
    return deBat(c,sup)}
  /* bị làm khó hoặc thử năng lực: điều đi xa cùng bậc */
  if(ghet&&gr<2&&chance(0.2))return dieu(c,sup,'kho');
  if(gr===2&&(T.r||0)>=2&&!c.flags.qtThu&&chance(0.06))return dieu(c,sup,'thu');
  /* không đạt nhiều năm */
  if(q.k>=3)return giang(c,sup)}
function deBat(c,sup){const tb=E().bacOf(c)+1;const g=ghe(c,tb,{nhuong:1});const supT=sup?`${E().seatName(sup.key)} ${sup.n}`:'bộ Lại';
  if(!g){log(`${supT} muốn đề bạt ${nameOf(c)} nhưng chưa có ghế bậc trên trống; tên ghi vào sổ chờ.`,'gd');return}
  const W=E().seatWh(g.k);const kc=boXet(false,natP(W.p));const pK=clamp(0.8+((kc?kc.liem:50)-50)/250+((c.fame||0)>=300?0.05:0),0.45,0.95);
  const canVua=(g.T.r||0)>=4;const pV=canVua?vuaXet(g.k,c):1;
  /* d.1.5.98 (Tin 41, mục 11 "thế gia chưa tham gia tranh ghế" khi đề bạt): ghế bậc trên đang trống thì một thế gia cùng nước có thể đưa người tranh (ứng viên chốt theo ghế, seatCands);
     thế gia thân với nhà (quan hệ từ 40) thì nhường; còn lại so tài với người được đề bạt, thua thì người của thế gia ngồi ghế thật (rivalNote), mình chờ năm sau, vẫn giữ một lần vượt */
  /* d.1.5.117 (Tin 43, chủ dự án chọn "Cho chen cả hai"): thế gia chen cả ghế trống lẫn ghế người cũ cáo lão hay nhường lại; thắng ghế người cũ thì người cũ rời ghế trước rồi người của thế gia ngồi vào */
  {const st=X.EC.offState(g.k);const trong=st&&st.vac&&!st.holder;const huu=st&&!st.vac&&!st.holder&&!g.trong;if(trong||huu){const cd=(X.EC.seatCands(g.k,st)||[]).filter(z=>z.house)[0];const hs=cd&&X.EC.house?X.EC.house(cd.house):null;
    if(cd&&hs&&(hs.rel||0)<40){const ta=X.EC.myAb(c)+(sup?5:0);const pT=clamp(cd.ab/(cd.ab+ta)-((hs.rel||0)/400),0.1,0.8);
      if(chance(pT)){if(huu){const cu=st.n;const gia=(st.age||50)>=60;st.vac=true;log(`${cu} ${gia?'cáo lão':'nhường ghế, được điều sang nha môn khác'}, ghế ${E().seatName(g.k)} để trống.`,'gd')}const t=X.EC.rivalNote(c,g.k);qk(c).v=Math.max(0,qk(c).v-1);log(`${supT} đề bạt ${nameOf(c)} lên ${E().seatName(g.k)}, nhưng ${String(t).replace(/<[^>]+>/g,'').trim()}`,'hi');return}}}}
  const d={key:g.k,sup:sup&&sup.np?sup.np.id:null,supN:sup?sup.n:'',supG:sup?E().seatName(sup.key):'',kc:kc&&kc.np?kc.np.id:null,kcN:kc?kc.n:'',vua:canVua?vuaTen():'',okK:chance(pK),okV:chance(pV),xa:g.xa};
  if(!d.okK||!d.okV){qk(c).v=Math.max(0,qk(c).v-1);log(`${supT} đề bạt ${nameOf(c)} lên ${E().seatName(g.k)}, nhưng ${!d.okK?'Khảo công ty '+(d.kcN||'bộ Lại')+' gạt đi':vuaTen()+' chưa phê'}.`,'hi');
    if(E().isCtrl(c))enqueue('ev',c.id,{ev:'qt_debat',data:d});return}
  if(E().isCtrl(c)){enqueue('ev',c.id,{ev:'qt_debat',data:d});return}
  nhan(c,g.k,`được ${supT} đề bạt, Khảo công ty duyệt${canVua?', '+vuaTen()+' phê':''}, lên`)}
function dieu(c,sup,why){const g=ghe(c,E().bacOf(c),{xa:1});if(!g)return;const d={key:g.k,sup:sup&&sup.np?sup.np.id:null,supN:sup?sup.n:'',supG:sup?E().seatName(sup.key):'',why};
  if(E().isCtrl(c)){enqueue('ev',c.id,{ev:'qt_dieu',data:d});return}
  if(why==='thu')c.flags.qtThu=1;nhan(c,g.k,why==='thu'?'được cấp trên điều đi thử sức ở':'bị cấp trên điều đi xa, nhận');if(why==='thu')c.flags.qtThu=1}
function giang(c,sup){const tb=E().bacOf(c)-1;if(tb<0)return;const g=ghe(c,tb);qk(c).k=0;if(!g){log(`${nameOf(c)} nhiều năm không đạt chỉ tiêu, bị phạt bổng.`,'hi');E().addStat(c,'fame',-6);return}
  nhan(c,g.k,'nhiều năm không đạt chỉ tiêu, bị giáng xuống');E().addStat(c,'tam',-8)}
/* hộp Việc của chức: người chơi chọn cách làm năm nay; quan ở xa tự làm theo liêm */
/* d.1.5.96 (Tin 33: "việc thì ít mà lặp lại thì nhiều, giá trị không có"): hộp chỉ hiện khi mới nhận ghế hoặc đã ba năm; năm khác làm theo cách đã chọn, ghi nhật ký */
const CACH={1:'tận tâm với việc',0:'làm đúng phận',[-1]:'buông việc cho nha lại'};
function vungQ(c,dl,dt){try{const W=E().seatWh(c.seat);if(!W||!W.local)return;const kt=G().kt&&G().kt.ensure?G().kt.ensure():S().kt;const k=kt&&kt.k&&kt.k[W.p];if(!k)return;if(dl)k.long=clamp((k.long||50)+dl,0,100);if(dt)k.trat=clamp((k.trat||50)+dt,0,100)}catch(e){}}
function viecNam(c){if(E().isCtrl(c)){const f=c.flags;const moi=f.qtVS!==c.seat||f.qtCach==null||S().t-(f.qtVT==null?-999:f.qtVT)>=36;
    if(moi){f.qtVS=c.seat;f.qtVT=S().t;enqueue('ev',c.id,{ev:'qt_viec',data:{sup:f.qtSup||null}});return}
    const F=trongOf(c);if(!F){f.qtE=0;return}f.qtE=trongE(c,F);const a=trongAp(c,F);for(const k in a.me){if(k==='qhSup'){const [sp,v]=a.me.qhSup;if(G().tie)G().tie.rel(sp,v,'cách làm việc của cấp dưới')}else if(k==='purse')c.purse=(c.purse||0)+a.me.purse;else if(k==='liem')c.liem=clamp((c.liem==null?50:c.liem)+a.me.liem,0,100);else E().addStat(c,k,a.me[k])}
    return} /* d.1.5.113 (Tin 63): không ghi dòng riêng, cách làm ghi chung dòng khảo công */
  const l=c.liem==null?50:c.liem;c.flags.qtE=l>=70&&chance(0.6)?1:l<35&&chance(0.5)?-1:0;if(c.flags.qtE<0){c.purse=(c.purse||0)+bong(c)*2;c.liem=clamp(l-2,0,100)}}
/* ---------- quan võ ---------- */
function voXet(c){if(c.flags&&c.flags.tuBinh)return; /* d.1.5.131 */const ARMY=E().ARMY;const nx=ARMY[c.lv+1];if(!nx)return;const tq=G().dt&&G().dt.thuongQuan?G().dt.thuongQuan(c):null;
  const p=clamp((dauCap(c)?0.1:0)+0.35+((c.merit||0)/nx[2]-1)*0.5+((c.vo||0)-50)/200+(tq?(tq.rel||0)/200:0),0.08,0.9);const ten=tq?`Thượng quan ${tq.n}`:'Thượng quan';
  if(!chance(p)){c.flags.noPromoUntil=S().t+R(10,18);log(`${ten} xét công ${nameOf(c)} chưa đủ để lên ${nx[0]}, gác lại.`,'hi');return}
  const jump=c.lv+2<ARMY.length&&c.merit>=ARMY[c.lv+2][2]*1.3&&c.vo>=80&&chance(0.3)?2:1;
  fx(c,{lv:jump,fame:6+c.lv*4,tam:8});if(tq&&G().tie)G().tie.rel(tq,4,'được đề bạt');log(`${ten} đề bạt ${nameOf(c)} lên ${ARMY[c.lv][0]}.`,'gd');
  try{E().achieve(c,'được thăng '+ARMY[c.lv][0])}catch(e){}if(c.lv>=3)boVo(c)}
function boVo(c){if(c.job!=='quan_ngu'||c.lv<3)return;const g=ghe(c,c.lv,{mil:1});const W=c.seat?E().seatWh(c.seat):null;const nat=W?natP(W.p):D().curNat();const bx=boXet(true,nat);
  if(!g){c.flags.mpAt=S().t+10;return}
  if((g.T.r||0)>=4&&!chance(vuaXet(g.k,c))){c.flags.mpAt=S().t+12;log(`Binh bộ trình bổ ${nameOf(c)} làm ${E().seatName(g.k)} nhưng ${vuaTen()} chưa phê.`,'hi');return}
  const kq=E().assignPost(c,g.k);if(kq)log(`Binh bộ${bx&&bx.n?' (Chức phương ty '+bx.n+')':''} bổ ${nameOf(c)} làm ${E().seatName(g.k)}${g.xa===0?' ngay nơi đang đóng':''}.`,'gd')}
/* ---------- chức danh trong từng cấp quân (d.1.5.89; chủ dự án 4/12 chọn cách a cho ý 21): giữ 8 cấp, thêm chức kiểu Minh theo chiến công trong cấp ---------- */
const VOCHUC=[['Binh sĩ','Tinh binh'],['Ngũ trưởng','Đội trưởng'],['Tiểu kỳ','Tổng kỳ'],['Thí bách hộ','Bách hộ','Chánh bách hộ'],['Phó thiên hộ','Thiên hộ','Chánh thiên hộ'],
  ['Chỉ huy thiêm sự','Chỉ huy đồng tri','Chỉ huy sứ'],['Đô chỉ huy thiêm sự','Đô chỉ huy đồng tri','Đô chỉ huy sứ'],['Đô đốc thiêm sự','Đô đốc đồng tri','Đô đốc']];
const VOTOP=[1500,2200,3000];
function voSub(c){const A=E().ARMY;const lv=Math.max(0,Math.min(A.length-1,c.lv||0));const L=VOCHUC[lv];const m=c.merit||0;
  if(lv===A.length-1)return m>=VOTOP[2]?2:m>=VOTOP[1]?1:0;const a=A[lv][2],b=A[lv+1][2];const f=b>a?(m-a)/(b-a):0;return Math.max(0,Math.min(L.length-1,Math.floor(f*L.length)))}
/* d.1.5.90: tác dụng của chức (bổng vẫn theo cấp): quản bao nhiêu quân, danh vọng mỗi năm, chức đứng đầu trong cấp được thượng quan ưu tiên và giữ lòng quân, góp thế lực khi mưu đại sự đường Võ quan */
const VOQUAN=[['lẫn trong hàng quân','được chọn làm tinh binh'],['quản năm người','quản một đội'],['quản mười người','quản năm mươi người'],['tạm quản một trăm quân','quản một trăm quân','quản trăm quân, đứng đầu các bách hộ trong sở'],
  ['phó quản một ngàn quân','quản một ngàn quân','quản ngàn quân, đứng đầu các thiên hộ trong vệ'],['phó quản một vệ','cùng quản một vệ','quản một vệ năm ngàn sáu trăm quân'],
  ['phó quản đô ty một tỉnh','cùng quản đô ty một tỉnh','quản đô ty, mọi vệ sở trong tỉnh'],['dự bàn việc quân ở Ngũ quân đô đốc phủ','cùng coi một quân phủ','đứng đầu một quân phủ, coi quân cả một miền']];
const hang=c=>c&&c.job==='quan_ngu'?(c.lv||0)*3+voSub(c):0;
const dauCap=c=>c&&c.job==='quan_ngu'&&voSub(c)===VOCHUC[Math.max(0,Math.min(7,c.lv||0))].length-1;
const quanVo=c=>c&&c.job==='quan_ngu'?VOQUAN[Math.max(0,Math.min(7,c.lv||0))][voSub(c)]:'';
const chucVo=c=>c&&c.job==='quan_ngu'?VOCHUC[Math.max(0,Math.min(7,c.lv||0))][voSub(c)]:'';
/* mỗi năm: chức trong cấp đổi theo chiến công thì ghi nhật ký (không có hộp, không đổi bổng) */
function voChucNam(){for(const c of alive()){if(!inClan(c)||c.dead!=null||c.job!=='quan_ngu')continue;const k=c.lv+':'+voSub(c);const o=c.flags.voChuc;c.flags.voChuc=k;
  if(o&&o!==k&&o.split(':')[0]===String(c.lv)&&+o.split(':')[1]<voSub(c))log(`${nameOf(c)} lập thêm công, được thăng ${chucVo(c)}, ${quanVo(c)}.`,'gd');
  if(c.away){const dv=Math.floor(hang(c)/5);if(dv>0)E().addStat(c,'fame',dv);if(dauCap(c)&&c.lv>=3)c.flags.qtam=clamp((c.flags.qtam==null?55:c.flags.qtam)+2,0,100)}}}
/* nói đỡ (sự kiện cũ gọi 'promo' cho quan văn): tính như một lần vượt chỉ tiêu */
function nang(c){if(c.job!=='quan')return;qk(c).v++}
function nam(){for(const c of alive()){if(!inClan(c)||c.dead!=null)continue;
  if(c.job==='quan'&&c.seat&&E().seatTm(c.seat)){if(c.postT!=null&&S().t-c.postT<10){viecNam(c);continue}try{khao(c)}catch(e){console.error(e)}if(c.job==='quan'&&c.seat){viecNam(c);viecGhe(c)}}
  /* d.1.5.98 (Tin 41): ngự y ngồi ghế Thái y viện và quan võ có ghế cũng gặp việc riêng của ghế (ev-d1598a.js) */
  else if((c.job==='nguy'||c.job==='quan_ngu')&&c.seat&&E().seatTm(c.seat)){try{viecGhe(c)}catch(e){console.error(e)}}}}
/* d.1.5.92 (ý 17): việc riêng của loại ghế, hẹn vài tháng sau kỳ khảo công, chỉ cho quan người chơi điều khiển */
/* d.1.5.96 (Tin 33): mỗi loại ghế ba việc (ev-d1592a.js, ev-d1596a.js), bốc việc chưa gặp gần đây; việc hẹn nhớ ghế, đổi ghế thì bỏ (seatChk) */
/* Tin 38: mỗi loại ghế 12 việc (qtv_<loại>, qtv_<loại>2 … qtv_<loại>12), lấy từ kho theo tên, việc nào không hợp ghế (địa phương, trung ương, phẩm) thì bỏ */
let VG=null;const VGHE=tg=>{if(!VG){VG={};const re=/^qtv_(dan|thue|an|hoc|giam|kinh|y|vo)([0-9]*)$/;for(const e of X.EVENTS){const m=e.id.match(re);if(m)(VG[m[1]]=VG[m[1]]||[]).push(e.id)}}return VG[tg]||[]};
function viecGhe(c){const T=E().seatTm(c.seat); /* d.1.5.97 (Tin 39, Tin 33 còn thiếu): quan ở xa người chơi không điều khiển cũng gặp việc ghế; engine tự quyết theo tính cách (autoEv), ghi thư nhà, việc lớn mới hiện hộp Tin nhà */const L=T&&VGHE(T.tag).filter(id=>{const ev=X.EVMAP[id];try{return ev&&(!ev.c||ev.c(c,{}))}catch(e){return false}});if(!L||!L.length||!chance(0.7))return;
  const da=c.flags.qtvL||[];const con=L.filter(id=>!da.includes(id));const F=trongOf(c);const hop=F&&F.ev?(con.length?con:L).filter(id=>F.ev.includes(id)):[];const id=hop.length&&chance(0.5)?pick(hop):pick(con.length?con:L);c.flags.qtvL=da.concat(id).slice(-Math.max(1,L.length-1));G().later(c,id,R(3,7),{seatChk:c.seat})}
X.yearly.push(nam,voChucNam);
X.EC.G.kc={trongDS,trongOf,trongE,trongAp,quanVo,hang,dauCap,chucVo,voSub,VOCHUC,khao,capTren,boXet,diem,chiTieu,deBat,dieu,giang,voXet,boVo,nang,viec,bong,ghe,nhan,qk,vuaTen,PHAM};X.fn.qtNam=nam;
});
