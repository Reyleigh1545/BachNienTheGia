/* Bách Niên Thế Gia · d.1.5.94 · QUÂN TRÊN BẢN ĐỒ: DOANH TRẠI, ĐẠO QUÂN, VÂY THÀNH (chủ dự án 5/12, CLAUDE.md mục 10 ý 43, đợt 2:
   "doanh trại thật có số quân, hành quân trên đường, công thủ thành tốn tường, cổng, lương; địa hình ảnh hưởng trận"). Mỗi file một việc (Tin 23).
   - Doanh trại: mỗi khu kinh đô và mỗi khu giáp nước khác có một doanh trại đặt ngoài thành chính, phía nước láng giềng. Quân trong trại lấy từ quân
     trấn giữ khu thật (engine-tg.js, G.kt.tranSo): kinh 30%, khu biên 45%, trừ phần đang đi đánh. Không lưu: đổi chủ khu thì trại theo chủ mới.
   - Đạo quân: khi một chiến dịch nổ ra (ev-d1554a.js, chienDich) bên đánh không thắng ngay mà xuất quân từ trại gần nhất, đi trên đường thật
     (D.route, D.WORLD.road), tốc độ theo địa hình chỗ đang đi (rừng núi, đầm, sa mạc chậm; đất bắc mùa đông chậm và hao người).
     Đi qua khu của bên kia có doanh trại thì đụng trận dã chiến: bên giữ được lợi địa hình (núi rừng, đầm sông); thua thì lui.
   - Vây thành: tới nơi thì vây thành chính khu đích mỗi tháng. Bên đánh phá cổng, tường (world-so.js hong), hao người, ăn lương mang theo;
     bên giữ tiêu kho lương khu, hao quân giữ thành. Thành phá thì khu đổi cờ (BN_CT.thangTran); hết lương, hao quá nửa hay vây quá 8 tháng thì lui
     (BN_CT.giu). Thành trên cao, ven sông, ven biển khó phá hơn; kho cạn thì dễ vỡ.
   - Người chết trong đạo quân và quân giữ thành trừ thật vào quân số cả nước (S.kt.n[nước].quan); lương đạo quân trừ vào lương nước.
   - Nhà mình bị cuốn vào: thành nhà ở bị vây (wq_vay_thanh), quân nhà nước đi qua trưng thu (wq_trung_thu), giặc đi ngang (wq_giac_qua);
     thời bình cổng, tường thành nhà ở hư thì quan kêu góp tu sửa (wq_sua_thanh). Lựa chọn đổi thật cổng, tường, kho, quân, lương đạo quân.
   Sổ: S.wq = {dao:[đạo quân], n:số thứ tự, sua:tháng hỏi tu sửa gần nhất}. Xuất: window.BN_WQ, G.wq. Bản đồ (world-map.js) đọc trai(), dao(). */
(function(){
const WD=()=>window.D.WORLD;const P=()=>window.D.PROV;
let X=null;const S=()=>X&&X.S;const G=()=>X.EC.G;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const tenN=n=>(window.D.NAT[n]||{}).n||n;const tenP=p=>(P()[p]||{}).n||p;
const KT=()=>{try{return G().kt.ensure?G().kt.ensure():S().kt}catch(e){return S()&&S().kt}};
const NO=n=>{const k=KT();return k&&k.n&&k.n[n]};
const KK=p=>{const k=KT();return k&&k.k&&k.k[p]};
const tranSo=p=>{try{return G().kt.tranSo(p)}catch(e){return 0}};
const so=()=>{const s=S();if(!s)return null;if(!s.wq)s.wq={dao:[],n:1,sua:-999};return s.wq};
const ke=p=>(window.BN_CT&&window.BN_CT.giap?window.BN_CT.giap(p):(window.D.ADJ[p]||[]).map(z=>z[0]));
const thang=()=>(S().t%12)+1;

/* ---------- địa hình ---------- */
const GO=new Set(['da','tuyet','caonguyen','rungtaiga','rungram','rung','doi','doithao']); /* gồ ghề: núi đá, núi tuyết, cao nguyên, rừng, đồi */
const UOT=new Set(['dam','ho','song']);const CAT=new Set(['samac','bansamac','cat']);
const bio=(x,y)=>WD().bioAt?WD().bioAt(x,y):'dongbang';
/* hệ số tốc độ hành quân ở một điểm */
function tocDo(x,y){const b=bio(x,y);let v=GO.has(b)?0.65:UOT.has(b)?0.7:CAT.has(b)?0.75:1;const mo=thang();if((mo>=11||mo<=2)&&y<700)v*=0.75;return v}
/* hệ số lợi thế của bên giữ tại một điểm */
function thuDia(x,y){const b=bio(x,y);return GO.has(b)?1.35:UOT.has(b)?1.2:CAT.has(b)?1.05:1}
/* thành khó phá: trên cao, ven sông, ven biển */
function thuThanh(st){return 1+(st.e>0.55?0.25:st.e>0.4?0.1:0)+(st.song?0.12:0)+(st.bien?0.08:0)}
const DIA_TXT=(x,y)=>{const b=bio(x,y);return GO.has(b)?'núi rừng':UOT.has(b)?'đầm sông':CAT.has(b)?'cát':'đồng bằng'};

/* ---------- doanh trại ---------- */
let TRAI_C={};
function laBien(p){const n=P()[p].nat;return ke(p).some(q=>P()[q]&&P()[q].nat!==n)}
function viTri(p){const k=p+'|'+P()[p].nat;if(TRAI_C[k])return TRAI_C[k];const W=WD();const th=W.thanhOf(p);if(!th)return null;const n=P()[p].nat;
  const ng=ke(p).filter(q=>P()[q]&&P()[q].nat!==n);let dx=0,dy=1;
  if(ng.length){const c=ng.map(q=>W.khu[q]).filter(Boolean);if(c.length){dx=c.reduce((a,z)=>a+z[0],0)/c.length-th.x;dy=c.reduce((a,z)=>a+z[1],0)/c.length-th.y}}
  else{const h=W.hash(p);dx=Math.cos(h%360*Math.PI/180);dy=Math.sin(h%360*Math.PI/180)}
  const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;let xy=[th.x+dx*14,th.y+dy*14];
  /* d.1.5.95 (Tin 34): trại đặt xa thành hơn và tránh nơi ở, cửa ải khác để ký hiệu không đè lên nhau */
  const gan=(x,y)=>(W.stOf[p]||[]).some(s=>s.t>=1&&Math.hypot(s.x-x,s.y-y)<26)||(W.poiOf&&(W.poiOf[p]||[]).some(q=>q.k==='ai'&&Math.hypot(q.x-x,q.y-y)<26));
  const ok=(x,y)=>W.ownerAt(x,y)===p&&bio(x,y)!=='bien'&&bio(x,y)!=='ho';let tim=null;
  for(const r of [60,52,44,36]){for(const da of [0,0.35,-0.35,0.7,-0.7]){const c=Math.cos(da),s2=Math.sin(da);const ux=dx*c-dy*s2,uy=dx*s2+dy*c;const x=th.x+ux*r,y=th.y+uy*r;if(ok(x,y)&&!gan(x,y)){tim=[x,y];break}}if(tim)break}
  if(!tim)for(const r of [34,28,22,16]){const x=th.x+dx*r,y=th.y+dy*r;if(ok(x,y)){tim=[x,y];break}}if(tim)xy=tim;
  return TRAI_C[k]=xy}
function coTrai(p){return !!P()[p]&&(P()[p].k==='kinh'||laBien(p))}
function quanTrai(p){const kinh=P()[p].k==='kinh';const goc=Math.round(tranSo(p)*(kinh?0.3:0.45));const ra=(so().dao||[]).filter(a=>a.tu===p&&a.nat===P()[p].nat).reduce((s,a)=>s+a.q0,0);return Math.max(0,goc-ra)}
function trai(){if(!S())return [];const out=[];for(const p in P()){if(!coTrai(p))continue;const xy=viTri(p);if(!xy)continue;const kinh=P()[p].k==='kinh';
  out.push({id:'tr_'+p,p,nat:P()[p].nat,x:xy[0],y:xy[1],kinh,ten:kinh?'Cấm quân doanh '+tenP(p):'Doanh trại '+tenP(p),quan:quanTrai(p),dia:DIA_TXT(xy[0],xy[1])})}return out}
const traiCua=p=>trai().find(t=>t.p===p);

/* ---------- đạo quân ---------- */
const TUONG_HO=['Trần','Lê','Phạm','Vũ','Đỗ','Hà','Lý','Tô','Đinh','Mạc','Kiều','Tạ'],TUONG_TEN=['Uy','Dũng','Hùng','Cương','Liệt','Trấn','Bá','Định','Kiên','Võ','Hổ','Phong'];
function duong(tu,muc){const r=window.D.route(tu,muc,thang());if(!r||!r.di)return null;const W=WD();let pts=[];
  for(let i=1;i<r.di.length;i++){const seg=W.road(r.di[i-1],r.di[i])||[];pts=pts.concat(i>1?seg.slice(1):seg)}
  const th=W.thanhOf(muc);if(th)pts.push([th.x,th.y]);const tr=viTri(tu);if(tr)pts.unshift(tr);
  const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  return {pts,cum,len:cum[cum.length-1],thang:Math.max(1,r.thang),di:r.di}}
function diem(a,d){const {pts,cum}=a.dg;if(d<=0)return pts[0];for(let i=1;i<cum.length;i++)if(cum[i]>=d){const u=(d-cum[i-1])/Math.max(1e-6,cum[i]-cum[i-1]);return [pts[i-1][0]+(pts[i][0]-pts[i-1][0])*u,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*u]}return pts[pts.length-1]}
function khuTai(a){const [x,y]=diem(a,a.di);return WD().ownerAt(x,y)}
/* gọi từ BN_CT.chienDich: trả true nếu đã lo việc chiến dịch này (xuất quân hoặc bỏ lượt vì đạo quân bên ấy còn ngoài trận) */
function xuat(w,phe,thu,m,p0){const s=so();if(!s||!m)return false;
  if(s.dao.some(a=>a.w===w.id&&a.nat===phe))return true;
  const giu=q=>(w.chiem&&w.chiem[q])||P()[q].nat;
  const cand=Object.keys(P()).filter(q=>q!==m.p&&giu(q)===phe&&(coTrai(q)||ke(m.p).includes(q))); /* d.1.5.98: không xuất quân từ chính khu đích */
  let best=null;for(const q of cand){const r=window.D.route(q,m.p,thang());if(!r)continue;const v=r.thang+(coTrai(q)?0:0.8);if(!best||v<best.v)best={q,v}}
  if(!best)return false;const tu=best.q;const dg=duong(tu,m.p);if(!dg||!dg.pts.length)return false;
  const goc=coTrai(tu)&&P()[tu].nat===phe?quanTrai(tu):Math.round(tranSo(tu)*0.4);const thuNoi=window.BN_WSO&&WD().thanhOf(m.p)?(window.BN_WSO.noi(WD().thanhOf(m.p).id)||{}).binh||0:0;const q0=Math.max(2000,Math.round(Math.max(goc*0.6,thuNoi*1.6)/100)*100); /* đủ gấp rưỡi quân giữ thành đích */
  const h=WD().hash(String(s.n)+tu);const a={id:'d'+(s.n++),w:w.id,nat:phe,thu,tu,muc:m.p,lay:!!m.lay,st:(WD().thanhOf(m.p)||{}).id,q0,quan:q0,luong:8+(h%4),
    tuong:TUONG_HO[(h>>>0)%TUONG_HO.length]+' '+TUONG_TEN[(h>>>4)%TUONG_TEN.length],t0:S().t,dg,di:0,pha:'di',vay:0,p0,dc:[],thuMod:0,bao:{}};
  {const tt=tuongThat(tu,phe);if(tt){a.tkey=tt.k;if(tt.c){a.tcid=tt.c.id;a.tuong=X.nameOf(tt.c)}else if(tt.np){a.tnp=tt.np.id;a.tuong=tt.np.n;const st=tt.np.st||{};a.ttai=Math.round((st.vo||60)*0.6+(st.tri||60)*0.4)}}}
  s.dao.push(a);theoQuan(a);
  if(X.EC.w_news)X.EC.w_news(`${tenN(phe)} xuất ${a.q0.toLocaleString('vi-VN')} quân từ ${tenP(tu)}, nhắm ${tenP(m.p)}.`,nhaGan(m.p)||nhaGan(tu));
  return true}
/* d.1.5.97 (Tin 39, đợt 2 còn thiếu): chủ tướng là người thật đang ngồi ghế võ cao nhất ở khu xuất quân (Đô chỉ huy sứ, Chỉ huy sứ…); người nhà ngồi ghế ấy thì người nhà làm chủ tướng */
function tuongThat(tu,nat){const O=window.D.OFFICES;let best=null;for(const tid in O){const T=O[tid];if(!T.mil||(T.ar||0)<4)continue;for(const k of (window.D.seatKeys(tid,nat)||[])){const w=window.D.seatWhere(k);if(!w||w.p!==tu)continue;if(!best||T.ar>best.T.ar)best={k,T}}}
  if(!best||!X.EC.offState)return null;const st=X.EC.offState(best.k);if(!st||st.vac)return null;const c=st.holder&&X.P(st.holder);if(c&&X.inClan(c)&&c.dead==null)return {k:best.k,c};
  try{return {k:best.k,np:X.EC.holderNp(st)}}catch(e){return null}}
/* người nhà làm quan võ (từ Thập trưởng) của nước xuất quân, đang ở doanh trại, đóng ở khu xuất quân, khu trên đường, hay từ Phó tướng thì theo đạo quân (tối đa hai người) */
const VAI_TXT={tuong:'chủ tướng',tien:'tiên phong',hau:'hậu quân',luong:'lo lương'};
function theoQuan(a){if(a.loai==='xung')return;a.nha=[];const tren=new Set([a.tu].concat(a.dg.di||[]));
  const L=X.alive().filter(c=>X.inClan(c)&&c.dead==null&&c.job==='quan_ngu'&&(c.lv||0)>=2&&c.away&&!(c.flags&&c.flags.wqDao&&daoCua(c.flags.wqDao))).filter(c=>{let p=null;try{p=X.EC.placeOf(c)}catch(e){}return p&&P()[p]&&P()[p].nat===a.nat&&(tren.has(p)||(c.lv||0)>=5||c.id===a.tcid)});
  L.sort((x,y)=>(y.id===a.tcid)-(x.id===a.tcid)||(y.lv||0)-(x.lv||0));for(const c of L.slice(0,2)){a.nha.push({id:c.id,vai:c.id===a.tcid?'tuong':null});c.flags.wqDao=a.id}
  if(a.nha.length)X.enqueue('ev',a.nha[0].id,{ev:'wq_xuat_quan',data:{dao:a.id}})}
/* kết quả trận cho người nhà theo quân: chiến công, danh vọng, thương tích theo vai */
/* d.1.5.98 (Tin 41, phần .97 còn thiếu): chủ tướng NPC thật cũng chịu kết quả trận: thắng dã chiến thêm võ, hạ thành có thể lên bậc; thua có thể bị thương, hiếm khi tử trận (ghế võ bỏ trống qua npc.die) */
function tuongKq(a,loai,thang){if(!a.tnp)return;const g=G();const n=g&&g.np&&g.np.get&&g.np.get(a.tnp);if(!n||n.dead!=null||n.ok===0)return;n.st=n.st||{};
  const ghi=x=>{n.past=n.past||[];n.past.push({t:S().t,x:String(x).slice(0,90)})};const noi=tenP(a.muc);
  if(loai==='ha'){n.st.vo=Math.min(150,(n.st.vo||60)+2);if((n.tier||3)<6&&Math.random()<0.5)n.tier=(n.tier||3)+1;ghi('Hạ thành '+noi);return}
  if(loai==='dc'&&thang){n.st.vo=Math.min(150,(n.st.vo||60)+1);ghi('Thắng trận dã chiến ở '+noi);return}
  const r=Math.random();if(loai==='dc'&&r<0.06){ghi('Tử trận ở '+noi);try{g.npc.die(n)}catch(e){n.dead=S().t;n.ok=0}const ten=a.tuong;delete a.tnp;a.ttai=null;if(X.EC.w_news)X.EC.w_news(`Chủ tướng ${ten} tử trận ở ${noi}.`,nhaGan(a.muc));return}
  if(r<0.3){n.hp=Math.max(5,(n.hp||80)-(8+Math.floor(Math.random()*13)));ghi((loai==='lui'?'Lui quân, ':'Thua trận, ')+'bị thương')}}
function nhaKq(a,loai,thang){try{tuongKq(a,loai,thang)}catch(e){console.error(e)}if(!a.nha||!a.nha.length)return;for(const o of a.nha){const c=X.P(o.id);if(!c||c.dead!=null||!X.inClan(c))continue;const v=o.vai||'thuong';let m=0,ex={};
  if(loai==='dc'){m=thang?{tuong:40,tien:30,hau:8,luong:6,thuong:12}[v]:{tuong:-8,tien:6,hau:2,luong:1,thuong:3}[v];if(!thang&&(v==='tien'||v==='thuong')&&Math.random()<0.5)ex={suc:-(10+Math.floor(Math.random()*20))};if(!thang&&v==='tien'&&Math.random()<0.2)ex.hpMax=-2}
  else if(loai==='ha'){m={tuong:90,tien:50,hau:25,luong:20,thuong:30}[v];ex={fame:v==='tuong'?20:8}}
  else if(loai==='lui'){m=v==='tuong'?-10:0;if(v==='tuong')ex={fame:-6}}
  if(!m&&!Object.keys(ex).length)continue;let r='';try{r=X.fx(c,Object.assign({merit:m},ex))}catch(e){}
  const tt=loai==='dc'?(thang?'thắng trận dã chiến':'thua trận dã chiến'):loai==='ha'?'hạ thành '+((WD().stById[a.st]||{}).n||tenP(a.muc)):'lui quân';
  X.log(`${X.nameOf(c)} (${VAI_TXT[v]||'theo quân'}, đạo quân ${tenN(a.nat)} đánh ${tenP(a.muc)}): ${tt}.`+String(r).replace(/<[^>]+>/g,' ').replace(/\s+/g,' '),thang||loai==='ha'?'gd':'hi')}
  if(loai==='ha'||loai==='lui')a.nha.forEach(o=>{const c=X.P(o.id);if(c&&c.flags&&c.flags.wqDao===a.id)delete c.flags.wqDao})}
const nhaGan=p=>{const s=S();return !!(s&&s.loc&&(s.loc.p===p||ke(s.loc.p).includes(p)))};
function lui(a,ly){nhaKq(a,'lui',false);const w=(S().w.wars||[]).find(z=>z.id===a.w);if(w&&window.BN_CT&&window.BN_CT.giu)window.BN_CT.giu(w,a.muc,a.nat,a.thu,ly);bo(a)}
function bo(a){const s=so();s.dao=s.dao.filter(z=>z!==a)}
function hao(a,n){n=Math.min(a.quan,Math.round(n));a.quan-=n;const o=NO(a.nat);if(o)o.quan=Math.max(0,o.quan-n);return n}
/* trận dã chiến khi đi vào khu của bên kia có doanh trại */
function daChien(a,p){const tr=traiCua(p);if(!tr||tr.nat!==a.thu||tr.quan<500||a.dc.includes(p))return null;a.dc.push(p);const [x,y]=diem(a,a.di);
  const D0=tr.quan*0.7*thuDia(x,y),A0=a.quan*(a.luong>0?1:0.7)*taiMod(a)*(1+(a.dcMod||0));const thang=Math.random()<A0/(A0+D0*1.1);
  const lossA=a.quan*(thang?0.05+Math.random()*0.05:0.15+Math.random()*0.1),lossD=tr.quan*(thang?0.15+Math.random()*0.1:0.05+Math.random()*0.05);hao(a,lossA);const od=NO(a.thu);if(od)od.quan=Math.max(0,od.quan-Math.round(lossD));
  const w=(S().w.wars||[]).find(z=>z.id===a.w);const txt=thang?`${tenN(a.nat)} phá trại ${tenP(p)} giữa vùng ${DIA_TXT(x,y)}`:`${tenN(a.thu)} chặn được quân ${tenN(a.nat)} ở ${tenP(p)} nhờ thế ${DIA_TXT(x,y)}`;
  if(w){w.tran=w.tran||[];w.tran.unshift({t:S().t,s:txt});if(w.tran.length>10)w.tran.pop()}
  if(X.EC.w_news)X.EC.w_news('Chiến sự: '+txt+'.',nhaGan(p));nhaKq(a,'dc',thang);if(a.loai==='xung'){a.loi=(a.loi||0)+(thang?6:-6)}return thang}
/* tài chủ tướng: người thật thì theo võ, trí của người ấy */
function taiMod(a){let t=a.ttai;if(a.tcid){const c=X.P(a.tcid);if(c&&c.dead==null)t=Math.round((c.vo||60)*0.6+(c.tri||60)*0.4)}return t?cl(0.85+t/400,0.85,1.25):1}
/* một tháng vây thành */
function vayThang(a){const st=WD().stById[a.st];if(!st){lui(a);return}const N=window.BN_WSO&&window.BN_WSO.noi(st.id);if(!N){lui(a);return}const x=KK(a.muc);a.vay++;
  const Dp=Math.max(300,N.binh)*(1+N.tuong/100)*(0.6+N.cong/250)*(0.7+N.si/170)*thuThanh(st)*(1+a.thuMod);const A0=a.quan*(a.luong>0?1:0.6)*taiMod(a);
  const congH=Math.round((5+Math.random()*7)*Math.min(2,A0/Math.max(1,Dp)/2+0.4)),tuongH=Math.round(1+Math.random()*3);if(window.BN_WSO)window.BN_WSO.hong(st.id,tuongH,congH);
  const anKho=x?Math.round(Math.max(x.kho*0.06,N.binh*0.3)):0;if(x)x.kho=Math.max(0,x.kho-anKho);const doi=x&&x.kho<N.binh*1.5;
  hao(a,a.quan*(0.02+0.03*Dp/(A0+Dp)));const od=NO(a.thu);if(od)od.quan=Math.max(0,od.quan-Math.round(N.binh*(0.02+Math.random()*0.03)));
  a.luong--;const mo=thang();if((mo>=11||mo<=2)&&st.y<700)hao(a,a.quan*0.02);
  let pb=(A0/(A0+Dp*2.5))*(1.2-N.cong/100)*0.7+((a.p0||0.47)-0.47)*0.3+(doi?0.15:0);pb=cl(pb,0.02,0.6);
  if(Math.random()<pb){const w=(S().w.wars||[]).find(z=>z.id===a.w);if(w&&window.BN_CT&&window.BN_CT.thangTran)window.BN_CT.thangTran(w,a.nat,a.muc,a.lay);nhaKq(a,'ha',true);bo(a);return}
  if(a.luong<=0)return lui(a,'quân '+tenN(a.nat)+' hết lương phải lui');if(a.quan<a.q0*0.45)return lui(a,'quân '+tenN(a.nat)+' hao quá nửa phải lui');if(a.vay>8)return lui(a,'vây lâu không hạ được');
  /* nhà mình ở trong thành bị vây */
  const s=S();const h=s.loc&&WD().stFor?WD().stFor(s.loc.p,s.loc.t,s.loc.v):null;if(h&&h.id===st.id&&!s.journey&&!a.bao.vay){a.bao.vay=1;X.enqueue('ev',s.head,{ev:'wq_vay_thanh',data:{dao:a.id}})}}
/* d.1.5.97 (đợt 2 còn thiếu): xung đột biên giới có đạo quân nhỏ. Một bên (bên nóng hơn) xuất quân từ khu tiền tuyến của mình đánh phá khu tiền tuyến bên kia:
   gặp trại thì đánh dã chiến, tới nơi thì cướp kho lương, đốt phá rồi rút; thắng thua cộng vào thế của bên ấy khi xung đột lắng (BN_CT.ketXung đọc x.loi) */
function xungQuan(x){const s=so();if(!s||!x||!x.front)return;const phe=Math.random()<0.5?x.a:x.b;const thu=phe===x.a?x.b:x.a;const tu=phe===x.a?x.front[0]:x.front[1],muc=phe===x.a?x.front[1]:x.front[0];
  if(!P()[tu]||!P()[muc]||P()[tu].nat!==phe)return;const dg=duong(tu,muc);if(!dg||!dg.pts.length)return;const goc=coTrai(tu)?quanTrai(tu):Math.round(tranSo(tu)*0.3);const q0=Math.max(800,Math.round(goc*0.3/100)*100);
  const h=WD().hash(String(s.n)+tu+'x');const a={id:'d'+(s.n++),loai:'xung',xi:x.i,w:null,nat:phe,thu,tu,muc,st:(WD().thanhOf(muc)||{}).id,q0,quan:q0,luong:4,tuong:TUONG_HO[(h>>>0)%TUONG_HO.length]+' '+TUONG_TEN[(h>>>4)%TUONG_TEN.length],t0:S().t,dg,di:0,pha:'di',vay:0,dc:[],thuMod:0,bao:{},hist:[]};
  const tt=tuongThat(tu,phe);if(tt&&tt.np){a.tnp=tt.np.id;a.tuong=tt.np.n;const st=tt.np.st||{};a.ttai=Math.round((st.vo||60)*0.6+(st.tri||60)*0.4)}else if(tt&&tt.c){a.tcid=tt.c.id;a.tuong=X.nameOf(tt.c)}
  s.dao.push(a);x.dao=a.id;if(X.EC.w_news)X.EC.w_news(`${tenN(phe)} đem ${q0.toLocaleString('vi-VN')} quân từ ${tenP(tu)} sang quấy phá ${tenP(muc)}.`,nhaGan(muc)||nhaGan(tu))}
function xungToi(a){const x=KK(a.muc);const lay=x?Math.round(x.kho*(0.04+Math.random()*0.05)):0;if(x)x.kho=Math.max(0,x.kho-lay);const W=S().w;W.dmg=W.dmg||{};W.dmg[a.muc]=cl((W.dmg[a.muc]||0)+3+Math.floor(Math.random()*5),0,100);
  const xx=(W.xung||[]).find(z=>z.i===a.xi);if(xx){xx.loi=xx.loi||{};xx.loi[a.nat]=(xx.loi[a.nat]||0)+6+(a.loi||0)}
  if(X.EC.w_news)X.EC.w_news(`Quân ${tenN(a.nat)} cướp phá ${tenP(a.muc)}, lấy đi khoảng ${lay.toLocaleString('vi-VN')} thạch lương rồi rút về.`,nhaGan(a.muc));
  const s=S();if(s.loc&&s.loc.p===a.muc&&!s.journey&&!a.bao.cuop){a.bao.cuop=1;X.enqueue('ev',s.head,{ev:'wq_cuop_bien',data:{dao:a.id,lay}})}a.pha='ve';a.veT=S().t}
/* tin trễ: ghi vị trí mỗi tháng để bản đồ hiện đúng bản tin đã tới tay */
function ghiHist(a){a.hist=a.hist||[];a.hist.push({t:S().t,di:a.di,pha:a.pha,quan:a.quan,vay:a.vay,luong:a.luong});while(a.hist.length>14)a.hist.shift()}
/* mỗi tháng (engine-xc.js gọi sau BN_WTIN.month) */
function month(){const s=so();if(!s)return;const W=S().w;
  for(const a of s.dao.slice()){
    if(a.loai==='xung'){if((a.pha==='ve'&&S().t-a.veT>=2)||!(W.xung||[]).some(z=>z.i===a.xi)){bo(a);continue}if(a.pha==='ve')continue}
    else if(!(W.wars||[]).some(w=>w.id===a.w)){bo(a);continue}
    if(a.pha==='vay'){vayThang(a);if(s.dao.includes(a))ghiHist(a);continue}
    const [x,y]=diem(a,a.di);const buoc=a.dg.len/Math.max(1,a.dg.thang*1.3)*tocDo(x,y)*(a.nhanh||1);if(a.nhanh>1)hao(a,a.quan*0.01);const p0=khuTai(a);a.di=Math.min(a.dg.len,a.di+buoc);const p1=khuTai(a);
    if(CAT.has(bio(x,y)))hao(a,a.quan*0.015);if(thang()>=11||thang()<=2){if(y<700)hao(a,a.quan*0.01)}
    a.luong-=0.5;
    for(const p of [p0,p1])if(p&&p!==a.muc&&P()[p]&&P()[p].nat===a.thu){const kq=daChien(a,p);if(kq===false){lui(a,null);break}}
    if(!s.dao.includes(a))continue;
    nhaQua(a,p1);ghiHist(a);
    if(a.loai==='xung'&&a.di>=a.dg.len-0.5){xungToi(a);continue}
    if(a.di>=a.dg.len-0.5){a.pha='vay';if(X.EC.w_news)X.EC.w_news(`Quân ${tenN(a.nat)} vây ${(WD().stById[a.st]||{}).n||tenP(a.muc)}.`,nhaGan(a.muc))}}}
/* đạo quân đi ngang khu nhà mình */
function nhaQua(a,p){const s=S();if(!p||!s.loc||s.loc.p!==p||s.journey||a.muc===p||a.bao['q'+p])return;a.bao['q'+p]=1;
  const ta=P()[s.loc.p].nat===a.nat;X.enqueue('ev',s.head,{ev:ta?'wq_trung_thu':'wq_giac_qua',data:{dao:a.id}})}
/* thời bình: cổng hay tường thành nhà ở hư thì quan kêu góp tu sửa (mỗi năm xét một lần, cách nhau ít nhất 5 năm) */
function nam(){const s=S();const q=so();if(!s||!q||!s.loc||s.journey||s.loc.t<2)return;if(s.t-q.sua<60)return;const h=WD().stFor(s.loc.p,s.loc.t,s.loc.v);if(!h||h.t<2)return;
  if((S().w.wars||[]).some(w=>w.a===P()[s.loc.p].nat||w.b===P()[s.loc.p].nat))return;const N=window.BN_WSO&&window.BN_WSO.noi(h.id);if(!N||(N.cong>=55&&N.tuong>=45))return;
  q.sua=s.t;X.enqueue('ev',s.head,{ev:'wq_sua_thanh',data:{st:h.id}})}
const daoCua=id=>(so()&&so().dao||[]).find(a=>a.id===id);
/* cho bản đồ: vị trí hiện tại, đoạn đường còn lại */
/* d.1.5.97 (Tin 39, đợt 2 còn thiếu: "tin trễ chưa áp cho đạo quân"): bản đồ hiện đạo quân theo bản tin đã tới tay (BN_WTIN.tre theo khu đạo quân đang ở); có người nhà theo quân thì biết ngay; tin chưa tới thì không hiện */
function tinDao(a){if(a.nha&&a.nha.length)return {b:a,cu:0};const T=window.BN_WTIN;const p=khuTai(a);const d=T&&p?T.tre(p):0;if(!d)return {b:a,cu:0};const L=a.hist||[];let b=null;for(const h of L)if(h.t<=S().t-d)b=h;if(!b)return null;return {b,cu:S().t-b.t}}
function dao(){const s=so();if(!s)return [];return s.dao.map(a0=>{const tn=tinDao(a0);if(!tn)return null;const a=Object.assign({},a0,tn.b===a0?{}:{di:tn.b.di,pha:tn.b.pha,quan:tn.b.quan,vay:tn.b.vay,luong:tn.b.luong});const [x,y]=diem(a,a.di);const con=[];const {pts,cum}=a.dg;con.push([x,y]);for(let i=0;i<pts.length;i++)if(cum[i]>a.di)con.push(pts[i]);
  return {id:a.id,nat:a.nat,thu:a.thu,muc:a.muc,st:a.st,x,y,con,quan:a.quan,q0:a.q0,tuong:a.tuong,pha:a.pha,vay:a.vay,luong:Math.max(0,Math.round(a.luong)),tu:a.tu,dia:DIA_TXT(x,y),p:WD().ownerAt(x,y),cu:tn.cu,loai:a.loai||'chien',nha:(a.nha||[]).map(o=>o.id),tnp:a.tnp||null}}).filter(Boolean)}

window.BN_WQ={trai,dao,xuat,xungQuan,month,nam,tocDo,thuDia,thuThanh,daoCua,tuongThat,tuongKq,VAI_TXT,get X(){return X}};
window.ENGX=window.ENGX||[];window.ENGX.push(x=>{X=x;x.yearly.push(()=>{try{nam()}catch(e){console.error(e)}});if(x.EC.G)x.EC.G.wq=window.BN_WQ});

/* ---------- sự kiện ---------- */
window.EVF=window.EVF||[];window.EVF.push(g=>{
const {R,fx,esc}=g;const SS=()=>g.S();const N=c=>esc(c.given);
const tien=v=>(X&&X.money?X.money(v):v.toLocaleString('vi-VN')+' đồng');
const mm=n=>X&&X.mm?X.mm(n):n*60;
const tra=(ten,v)=>`<span class="fx"><span class="${v>=0?'up':'down'}">${ten} ${v>=0?'+':'−'}${Math.abs(v)}</span></span>`;
const noiO=()=>{const s=SS();return WD().stFor(s.loc.p,s.loc.t,s.loc.v)};
const nguoiTrai=c=>X.alive().filter(q=>X.inClan(q)&&!q.away&&q.g==='nam'&&X.age(q)>=18&&X.age(q)<=50).sort((a,b)=>(b.vo||0)-(a.vo||0))[0];
return [
{id:'wq_vay_thanh',t:'Thành bị vây',k:'Chiến sự',fixed:1,tags:{},
 c:(c,d)=>!!daoCua(d.dao),
 x:(c,d)=>{const a=daoCua(d.dao);const st=WD().stById[a.st];const n=window.BN_WSO.noi(st.id);
  return `Quân ${esc(tenN(a.nat))} do ${esc(a.tuong)} cầm đã vây ${esc(st.n)} ${a.vay} tháng. Cổng thành còn ${n.cong}/100, tường ${n.tuong}/100, quân giữ thành chừng ${n.binh.toLocaleString('vi-VN')} người, sĩ khí ${esc(n.siTxt)}. Kho lương trong thành ${n.kho>n.binh*3?'còn khá':n.kho>n.binh?'đã vơi':'sắp cạn'}. Quan giữ thành cho người gõ cửa từng nhà.`},
 o:(c,d)=>{const a=daoCua(d.dao);const st=a&&WD().stById[a.st];const v=mm(20);const tt=nguoiTrai(c);const o=[];
  o.push({l:`Góp lương vào kho thành (${tien(v)})`,c:()=>g.money()>=v,f:cc=>{const x=KK(a.muc);const th=Math.round(v/6);if(x)x.kho+=th;a.thuMod+=0.05;return 'Xe thóc nhà mình vào kho giữa ban ngày, lính trên mặt thành hò reo.'+tra('Kho lương thành (thạch)',th)+tra('Sức giữ thành (%)',5)+fx(cc,{money:-v,fame:12,cfame:8})}});
  if(tt)o.push({l:`Cho ${tt.given} lên mặt thành giữ cửa`,ax:{gan:2},r:[{_g:1,vo:0.8,suc:0.3},50],y:cc=>{a.thuMod+=0.08;const n=hao(a,a.quan*0.02);return `${esc(tt.given)} giữ cửa tây ba đêm liền, đẩy lui một đợt thang mây.`+tra('Sức giữ thành (%)',8)+tra('Quân vây hao',-n)+fx(tt,{merit:20,fame:15,vo:1})},n:cc=>`Tên bay như mưa, ${esc(tt.given)} bị khiêng xuống.`+fx(tt,{suc:-R(12,30),merit:5,tam:-6})});
  o.push({l:'Đóng cửa giữ nhà, chờ qua cơn',f:cc=>'Cả nhà sống bằng lương khô, đêm nghe trống trận.'+fx(cc,{tam:-6})});
  o.push({l:'Lén mở cửa sau, dắt nhà chạy khỏi thành',r:[{_g:1,tri:0.5,eq:0.5},40],y:cc=>{const lost=Math.round(SS().money*0.15);return 'Đi trong đêm qua lối cống, ra được ngoài vòng vây. Đồ đạc bỏ lại gần hết.'+fx(cc,{money:-lost,tam:-10,fame:-6})},n:cc=>{const lost=Math.round(SS().money*0.3);return 'Bị lính tuần bắt lại ở cửa cống, phải nộp bạc chuộc người.'+fx(cc,{money:-lost,tam:-14,fame:-10})}});
  return o}},
{id:'wq_trung_thu',t:'Quân đi qua, trưng thu lương',k:'Chiến sự',fixed:1,tags:{},
 c:(c,d)=>!!daoCua(d.dao),
 x:(c,d)=>{const a=daoCua(d.dao);return `Đạo quân ${a.quan.toLocaleString('vi-VN')} người của ${esc(a.tuong)} đi ngang, nhắm ${esc(tenP(a.muc))}. Lương mang theo chỉ còn chừng ${Math.max(0,Math.round(a.luong))} tháng. Quân nhu quan tới từng nhà khá giả đòi góp thóc.`},
 o:(c,d)=>{const a=daoCua(d.dao);const v1=mm(8),v2=mm(20),v3=mm(4);return [
  {l:`Nộp đúng phần được giao (${tien(v1)})`,c:()=>g.money()>=v1,f:cc=>{a.luong+=0.5;return 'Xe thóc lên đường theo quân.'+tra('Lương đạo quân (tháng)',0.5)+fx(cc,{money:-v1,fame:3})}},
  {l:`Nộp hậu cho quân đi đánh giặc (${tien(v2)})`,c:()=>g.money()>=v2,f:cc=>{a.luong+=1.5;return `${esc(a.tuong)} cho người ghi tên nhà mình vào sổ công.`+tra('Lương đạo quân (tháng)',1.5)+fx(cc,{money:-v2,fame:14,cfame:8})}},
  {l:`Lo lót quân nhu quan cho nhẹ phần (${tien(v3)})`,c:()=>g.money()>=v3,f:cc=>'Người thu thóc bỏ qua cổng nhà mình.'+fx(cc,{money:-v3,liem:-3,fame:-3})},
  {l:'Giấu thóc, khai nhà nghèo',r:[{_g:1,muu:0.7,eq:0.4},50],y:cc=>'Kho trống trơn trước mắt người thu.'+fx(cc,{tam:1}),n:cc=>{const v=mm(14);return 'Lính lật vách tìm ra thóc, tịch thu cả rồi phạt.'+fx(cc,{money:-Math.min(g.money(),v),fame:-12,tam:-8})}}]}},
{id:'wq_giac_qua',t:'Giặc đi ngang',k:'Chiến sự',fixed:1,tags:{},
 c:(c,d)=>!!daoCua(d.dao),
 x:(c,d)=>{const a=daoCua(d.dao);return `Quân ${esc(tenN(a.nat))}, chừng ${a.quan.toLocaleString('vi-VN')} người, đi qua vùng nhà mình trên đường đánh ${esc(tenP(a.muc))}. Toán đi trước rẽ vào cướp lương.`},
 o:(c,d)=>{const a=daoCua(d.dao);const v=mm(10);const tt=nguoiTrai(c);const o=[
  {l:'Lánh vào chỗ kín, bỏ của giữ người',f:cc=>{const lost=Math.round(SS().money*0.08);a.luong+=0.3;return 'Về nhà thì kho thóc đã bị vét.'+tra('Lương quân giặc (tháng)',0.3)+fx(cc,{money:-lost,tam:-6})}},
  {l:`Nộp bạc cho yên cửa (${tien(v)})`,c:()=>g.money()>=v,f:cc=>'Một lá cờ nhỏ cắm trước cổng, giặc đi qua không vào.'+fx(cc,{money:-v,fame:-8})}];
  if(tt)o.push({l:`${tt.given} lập dân binh chặn đường`,ax:{gan:2},r:[{_g:1,vo:0.7,eq:0.4},52],y:cc=>{const n=hao(a,a.quan*0.04);a.luong-=0.5;return 'Đốt được mấy xe lương, giặc phải đi vòng.'+tra('Quân giặc hao',-n)+tra('Lương quân giặc (tháng)',-0.5)+fx(tt,{merit:15,fame:20,cfame:10})},n:cc=>'Dân binh tan, nhà bị đốt một gian.'+fx(tt,{suc:-R(10,25),tam:-10})});
  return o}},
{id:'wq_sua_thanh',t:'Góp tu sửa thành',k:'Làng xóm',fixed:1,tags:{},
 x:(c,d)=>{const n=window.BN_WSO.noi(d.st);return `Nha môn dán cáo thị: cổng ${esc(n.ten)} đã hư (${n.cong}/100), tường ${n.tuong}/100. Quốc khố ${n.cong<35?'chưa chi tới':'chỉ đủ vá víu'}, quan xin các nhà trong thành góp tiền thuê thợ.`},
 o:(c,d)=>{const v1=mm(30),v2=mm(8);const x=()=>KK(WD().stById[d.st].p);return [
  {l:`Góp hậu, đứng đầu bảng (${tien(v1)})`,c:()=>g.money()>=v1,f:cc=>{window.BN_WSO.congSua(d.st,12);const X0=x();if(X0)X0.thanh=Math.min(100,X0.thanh+4);return 'Cổng mới dựng lại, tên nhà mình khắc trên bia đá.'+tra('Cổng thành',12)+tra('Tường thành',4)+fx(cc,{money:-v1,fame:20,cfame:12})}},
  {l:`Góp như mọi nhà (${tien(v2)})`,c:()=>g.money()>=v2,f:cc=>{window.BN_WSO.congSua(d.st,4);return 'Đủ bổn phận.'+tra('Cổng thành',4)+fx(cc,{money:-v2,fame:3})}},
  {l:'Không góp',f:cc=>'Người đi thu liếc vào nhà rồi ghi vài chữ.'+fx(cc,{fame:-6})}]}}
]});
})();
