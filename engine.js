/* Bách Niên Thế Gia v6.7.10-d9.10 · engine (v6.7.0-d6: cân bằng chuỗi cốt truyện, sự kiện thường nối vào cốt truyện đang chạy; v6.7.0-d5.1: sửa lỗi từ hai save và bản rà soát ngoài; v6.7.0-d5: rà soát quan trường, danh sách chờ, tạo nhân vật ngẫu nhiên, học tập, dự án có sổ thu chi, dời cơ sở, nhan sắc phai theo tuổi; v6.7.0-d4: hoàng tộc thật, người đương chức bền, thay người theo tài và công, Phò mã, Tú nữ, dự án đáng tiền hơn, sửa gia quy rượu thuốc; v6.7.0-d3: ân oán họ Phạm viết lại, hôn lễ ba mức, lính cưới vợ có định hôn, dự án có quy mô, kỳ ngộ thưởng gấp 2,5, sửa sự kiện lệch vương vị; v6.7.0-d2: rà tiền toàn bộ, sức khỏe bẩm sinh, Đại Minh luật, dự án gia nghiệp, bộ nhớ sự kiện; v6.7.0-d1: khung đại cốt truyện, hạt giống thế giới, sử sách, hậu sử chung; v6.7.0-d0: tiền theo bậc, chi họ dời hộ, khóa cướp ngôi theo đường, thất bại là tru di, sự kiện thử; v6.6.0: sửa lỗi, thuế gia nghiệp, chi theo phần quỹ, kết thúc đa dạng, đối thủ, tầng quyết định; v6.5.4.2: sửa hệ số tiền áp nhầm cho khoản thu, eligibleWhy thêm lvr và hai điều kiện metadata; v6.5.4.1: hệ số tiền chỉ nhân mạnh cho sự kiện chi tiêu theo cỡ nhà; v6.5.4: kho sự kiện có metadata, gia tộc, kinh tế, học tập, chỉ số, nhánh rẽ đường lên ngôi; v6.5.3: gia chủ nhậm chức xa thì cả nhà dọn, bảng thời thế theo kinh thành, gia đình lính, sự kiện quân ngũ theo cấp; v6.5.2: gia phả ẩn người bị trục xuất và lọc theo chi, quan võ từ quan và cần trí, Đại tướng quân 1500 công, nơi ở của người nhậm chức; v6.5.1: vua đầu Trường Thịnh, tranh ngôi cuối đời, ba đường lên ngôi khó hơn; v6.4.1.8: ba đường cướp ngôi, lên ngôi, hậu sử; v6.4.1.7: hoàng đế và thiên hạ, kế vị, thanh trừng, danh hiệu cấp Thần, thiên mệnh, chiến tranh tại nơi ở, mốc chỉ số riêng; v6.4.1.6: tình duyên, chi họ xa ở nơi nhậm chức, gia đình người đi lính; v6.4.1.5.1: chỉ số lớn chậm theo tư chất, khoa thi khó hơn và tối đa 100 điểm, chức tạm khi chờ ghế, bỏ chú thích dưới lựa chọn, nội trợ, gia phả, họ khác; v6.4.1.5: quan hệ giữa các họ, hôn nhân và gả đi, họ gốc · hộ · chi, ruộng riêng cho chi, sửa lỗi test; v6.4.1.4: quan trường, phe phái, tội trạng, thang hậu quả tới tru di, sử ký quan trường; v6.4.1.3: quyền điều khiển và tự quyết theo tính cách, thư nhà, gia quy chia nhóm phạt, uy gia pháp, sửa hàng đợi sự kiện; v6.4.1.2: cân bằng độ khó: khoa cử theo chỉ tiêu, tước tích công trạng, bậc gia tộc, danh vọng cá nhân, kinh doanh, bớt hộp thoại; v6.4.1.1: trang admin, tàng thư theo hộ, người trông cơ sở, truyền việc khi nghỉ hưu, thu nhỏ gia phả) */
(function(){
'use strict';
/* ================= tiện ích ================= */
const {NAT,PROV,BORDER,DIS,REGIONS,DIST,SUBS,PERSONA,PATHS,STATS,SN,MS,SURN,MNAME,FNAME,HOMES,LIFE,TIERS,EXPECT,TK,TUOC,TUOC_PAY,TUOC_HOME,TUOC_LAND,RANKS,SALARY,VACANCY,ARMY,JOBS,STARTJOBS,FOCUS,SCHOOL,HABITS,TRAITS,CROPS,GOODS,ROUTES,ROLES,BIZ,RULES,WARS}=window.D;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const chance=p=>Math.random()<p;
const fmt=n=>Math.round(n).toLocaleString('vi-VN');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const strip=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').replace(/ ([.,;:!?)])/g,'$1').trim();
/* tiền: đồng → chữ */
function cf(v,why){const o=S.fame;S.fame=Math.max(0,S.fame+v);const d=S.fame-o;if(d){S.fw=S.fw||{};S.fw[why]=(S.fw[why]||0)+d}return d}
function money(v,short){
  const neg=v<0;v=Math.abs(Math.round(v));let s;
  if(v>=1000000){const g=Math.floor(v/1000000),b=Math.floor((v%1000000)/1000);s=`${fmt(g)} vàng${b?` ${fmt(b)} bạc`:''}`}
  else if(v>=1000){const b=Math.floor(v/1000),d=v%1000;s=`${fmt(b)} bạc${d&&!short&&b<100?` ${fmt(d)} đồng`:''}`}
  else s=`${fmt(v)} đồng`;
  return (neg?'−':'')+s;
}
const ROLE_ST={tt:'Thông tuệ',sm:'Sức mạnh',kl:'Khéo léo',tl:'Tiềm lực'};

let S=null, sel=null, speed=1, running=false, acc=0, centerNext=true, page='giapha';

/* ================= lưu trữ ================= */
/* v6.4.1.1: trang admin lưu riêng, không đụng save của bản thường */
const ADK=window.BN_ADMIN?'.adm':'';
const KEY_OLD='bnthegia.save.v4'+ADK,KEY_META='bnthegia.v6.meta'+ADK,slotKey=n=>'bnthegia.v6'+ADK+'.slot'+n;
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}};
const lsDel=k=>{try{localStorage.removeItem(k)}catch(e){}};
function meta(){try{return JSON.parse(lsGet(KEY_META))||{slots:{}}}catch(e){return {slots:{}}}}
function slotInfo(st){const a=st.people.filter(p=>p.dead==null&&!p.left).length;return {surname:st.surname,year:Math.floor(st.t/12)+1,n:a,at:Date.now(),over:!!st.over,tier:st.tierSeen||0,region:st.region}}
/* d.1.5.133: hộp đang mở đã rời hàng chờ; chuyển tab hay tắt màn hình thì game tự lưu, nạp lại là mất hộp ấy (mất hộp tang gia chủ là mất luôn kế vị, mất hộp tang người cuối là ván treo).
   HOPMO giữ việc đang hiện mà người chơi chưa chọn; lúc lưu thì trả nó về đầu hàng chờ. Chọn xong, tự quyết xong hay mở hộp kế tiếp thì thôi giữ. Chỉ các loại không đổi gì lúc mới hiện.
   d.1.5.136 (Tin 81): hộp trả về mang dấu hien; lúc nạp lại showPopup không xét lại hồi chiêu, điều kiện, vì lần hiện đầu đã ghi hồi chiêu rồi nên chính nó chặn nó. */
let HOPMO=null;const HOPGIU=['ev','death','heir','birth','wed'];
function save(){const h=HOPMO;if(S&&!DRY&&h&&h.S===S&&h.n===1&&!S.over&&modalOpen()){S.queue.unshift(h.it);h.it.hien=1;try{saveNow()}finally{delete h.it.hien;const i=S.queue.indexOf(h.it);if(i>=0)S.queue.splice(i,1)}return}saveNow()}
let LUUT=0;
function saveNow(){if(DRY||!S)return;LUUT=Date.now();const n=S.slot||1;let txt=BNSER.enc(S,VERLBL());if(!lsSet(slotKey(n),txt)){ /* d.1.5.24: hết chỗ lưu thì bớt nhật ký kiểm thử (S.evl) và thư nhà cũ rồi lưu lại, không im lặng mất bản lưu */
    const ev0=S.evl;S.evl=(ev0||[]).slice(-600);txt=BNSER.enc(S,VERLBL());if(!lsSet(slotKey(n),txt)){S.evl=ev0;S._saveFail=(S._saveFail||0)+1;try{console.error('Không lưu được ô '+n+': bộ nhớ trình duyệt đầy')}catch(e){}return}}const m=meta();m.slots[n]=slotInfo(S);m.last=n;lsSet(KEY_META,JSON.stringify(m))}
function load(n){try{const t=lsGet(slotKey(n));return t?BNSER.dec(t):null}catch(e){try{console.error('Đọc ô '+n+' lỗi: '+e.message)}catch(er){}return null}}
function VERLBL(){try{const e=document.querySelector('.verlbl');return e?e.textContent.trim():''}catch(er){return ''}}
function loadOld(){try{const t=lsGet(KEY_OLD);return t?JSON.parse(t):null}catch(e){return null}}
function wipe(n){lsDel(slotKey(n));const m=meta();delete m.slots[n];if(m.last==n)m.last=null;lsSet(KEY_META,JSON.stringify(m))}

/* ================= thời gian ================= */
const dOf=t=>({y:Math.floor(t/12)+1,m:t%12+1});
const dateStr=t=>{const d=dOf(t);return `Tháng ${d.m} năm ${d.y}`};
const month=()=>S.t%12+1;
const season=()=>{const m=month();return m<=3?'xuan':m<=6?'ha':m<=9?'thu':'dong'};
const age=c=>Math.floor(((c.dead??(c.left==='luuvong'?c.leftT:null)??S.t)-c.born)/12);

/* ================= người ================= */
let uidN=0;const uid=()=>'p'+Date.now().toString(36)+(uidN++);
const P=id=>S.people.find(p=>p.id===id)||CAND[id]; /* 7.0.0-d.1.5.17: người bà mối đưa (CAND) tra được qua P để thẻ chân dung ở hộp mai mối hiện cả ở giao diện cũ */
const CAND={}; /* 7.0.0-d.1.5.14: người bà mối đưa (chưa vào gia phả) để bấm thẻ xem popup */
const nameOf=c=>c.surname+' '+c.given;
const inClan=p=>p.dead==null&&!p.left;
const alive=()=>S.people.filter(inClan);
const home=()=>alive().filter(p=>!p.away);
const spouseOf=c=>c&&c.spouse?P(c.spouse):null;
const kidsOf=c=>S.people.filter(p=>p.parents.includes(c.id));
const married=c=>{const s=spouseOf(c);return !!(s&&inClan(s))};
/* v6.4.1: lịch sử hôn nhân. Vẫn một vợ một chồng, nhưng người cũ (đã mất hoặc đã ly) được giữ trên gia phả.
   c.sph=[{id,k:'chanh'|'ke',t0,t1,e:null|'mat'|'ly'}]; e ghi vì sao cuộc hôn nhân này chấm dứt (với người còn sống). */
const sphEnd=(a,bid,e)=>{const m=(a.sph||[]).find(x=>x.id===bid&&x.t1==null);if(m){m.t1=S.t;m.e=e}};
const sphKind=a=>{const L=a.sph||[];return L.length&&L[L.length-1].e==='mat'?'ke':'chanh'};
const sphAdd=(a,b)=>{const k=sphKind(a);(a.sph=a.sph||[]).push({id:b.id,k,t0:S.t,t1:null,e:null})};
const lone=c=>alive().length===1&&age(c)<50;
const head=()=>P(S.head);
const isHead=c=>c&&c.id===S.head;

/* gen: mỗi chỉ số hai alen 15..100; tiềm năng = 0,65·alen lớn + 0,35·alen nhỏ */
function rollGenes(lift){const g={};STATS.forEach(([k])=>{if(k!=='suc')g[k]=[R(15,85)+(lift||0),R(15,85)+(lift||0)].map(v=>clamp(v,10,100))});g.suc=[R(40,100),R(40,100)];return g}
const pot=(c,k)=>{const a=c.gn&&c.gn[k];if(!a)return 60;const hi=Math.max(...a),lo=Math.min(...a);return hi*0.65+lo*0.35};
/* d9.12: p là XÁC SUẤT BIỂU HIỆN của đặc điểm trong dân số (không phải xác suất mỗi bản sao gen). Kiểu lặn cần hai bản sao nên xác suất mỗi bản sao là căn bậc hai của p; kiểu trội cần một bản sao nên 1-căn(1-p). Trước đây dùng thẳng p làm xác suất bản sao nên đặc điểm lặn (Khéo tay, Thiên tài, Ốm yếu...) chỉ hiện ở p² người: tưởng như "bị mất" (chủ dự án 24/11) */
const alleleP=T=>T.gene==='r'?Math.sqrt(T.p):1-Math.sqrt(1-T.p);
function rollTraitGenes(){const tg={};for(const k in TRAITS){const T=TRAITS[k];if(!T.gene)continue;const q=alleleP(T);tg[k]=(chance(q)?1:0)+(chance(q)?1:0)}return tg}
function expressed(c,k){const T=TRAITS[k];if(!T)return false;if(c.traits.includes(k))return true;if(!T.gene||!c.tg)return false;const n=c.tg[k]||0;return T.gene==='D'?n>=1:n>=2}
function traitsOf(c){const s=new Set(c.traits);if(c.tg)for(const k in c.tg)if(TRAITS[k]&&expressed(c,k))s.add(k);axLabels(c).forEach(t=>s.add(t));if(c.degree>0)s.add('dg_'+Math.min(3,c.degree));if(c.tuoc>0)s.add('tu_'+Math.min(5,c.tuoc));return [...s]}
const realTraits=c=>traitsOf(c).filter(t=>!TRAITS[t].ax&&!TRAITS[t].ct);
const has=(c,t)=>traitsOf(c).includes(t);
function tsum(c,key){let v=0;traitsOf(c).forEach(t=>{const T=TRAITS[t];if(typeof T[key]==='number')v+=T[key]});return v}
function addTrait(...a){return ENGX.fn.addTrait(...a)}
/* v6.3.4: nhận đặc tính giữa chừng (sự kiện, kỳ ngộ) thì gen và chỉ số phải khớp theo, không để "khuynh thành" mà mị lực vẫn như người thường */
function addTraitEv(...a){return ENGX.fn.addTraitEv(...a)}
function removeTrait(c,t){if(TRAITS[t]&&TRAITS[t].ax){setLabel(c,t,false);return}const had=c.traits.includes(t);c.traits=c.traits.filter(x=>x!==t);if(c.tg&&c.tg[t]&&expressed(c,t))c.tg[t]=0;const dz=had&&TRAITS[t]&&TRAITS[t].duyen;if(dz&&c.duyen!=null)c.duyen=clamp(c.duyen-dz,1,100)}
function randomTraits(c){
  const pool=Object.keys(TRAITS).filter(k=>!TRAITS[k].gene&&!TRAITS[k].ax&&!TRAITS[k].ct&&!TRAITS[k].tm&&!TRAITS[k].than); /* v6.6.0: danh hiệu Thần và thiên mệnh không bao giờ được bốc ngẫu nhiên */
  const n=chance(0.5)?1:chance(0.3)?2:0;
  for(let i=0;i<n;i++){const k=pick(pool);const T=TRAITS[k];if(T.c==='p'&&!chance(0.3))continue;addTrait(c,k)}
}
const capOf=(c,k)=>Math.min(hardCap(c,k),gateCap(c,k)+((tsum2(c,'capUp')[k])||0));
function tsum2(c,key){const o={};traitsOf(c).forEach(t=>{const T=TRAITS[t];if(T[key])for(const k in T[key])o[k]=(o[k]||0)+T[key][k]});return o}

function mkPerson(...a){return ENGX.fn.mkPerson(...a)}

/* ================= hộ gia đình ================= */
const mainHH=()=>{const h=head();return h?h.hh:'h0'};
const HH=id=>S.hh[id];
/* d.1.5.37 (chủ dự án 26/11: "nhà càng tốt, chất lượng cuộc sống càng cao thì tỉ lệ bị bệnh càng thấp"): hệ số nguy cơ bệnh theo nhà ở và mức sống của hộ người đó. Nhà (Lều tranh đến Thế gia trang viên) và mức sống (Kham khổ đến Xa hoa) nhân với nhau, trong khoảng 0,4 đến 2. */
/* d.1.5.61 (chủ dự án 27/11: "tăng chiều sâu của việc sống ở làng, trấn hay thành, về chi tiêu, ăn uống, đi học, thu nhập"; "nguy cơ dịch bệnh phải ngược lại"). Thứ tự [làng, trấn, thành]; duyệt 27/11 */
const NOI_SONG=[0.85,1,1.35],NOI_NHA=[0.8,1,1.4],NOI_BENH=[1.2,1,0.9];
const NOI_NGHE=[[['nong','tieuphu','chan','ngu','thosan'],[1.15,0.8,0.5]],[['tho','det','tho_ren','bep'],[0.85,1.1,1.2]],[['tieunhi','hangrong','nghe'],[0.75,1.1,1.35]],[['y','su'],[0.9,1,1.2]]];
const noiT=()=>(S&&S.loc&&S.loc.t)||0;
const noiThu=j=>{const x=NOI_NGHE.find(z=>z[0].includes(j));const kt=window.BNTG&&window.BNTG.kt&&S&&S.kt?window.BNTG.kt.thuMul(j):1; /* d.1.5.85: thu nhập theo độ thịnh, mùa màng khu đang ở */return (x?x[1][noiT()]:1)*kt};
/* d.1.5.68 (chủ dự án 28/11: "dựa theo cấp nhà và số người thì … chi tiêu mỗi tháng vẫn khá ít"): nhà lớn phải nuôi gia nhân, mỗi người 450 đồng một tháng */
const GIA_NHAN=[0,0,0,4,12,30],LUONG_GN=450,gnTien=i=>(GIA_NHAN[i]||0)*LUONG_GN;
const homeCost=i=>Math.round(HOMES[i].cost*NOI_NHA[noiT()]),homeUp=i=>Math.round(HOMES[i].upkeep*NOI_NHA[noiT()]);
/* cơ sở học theo nơi ở: nơi thấp nhất và cao nhất có cơ sở ấy; không ghi thì ở đâu cũng có. Nhà ở nơi thấp hơn được gửi con lên trọ học, không phải dời nhà */
const TRUONG_NOI={1:{lang:[0,0],vodo:[0,2],nucong:[0,2],daychu:[0,2,1],tu:[1,2],giasu:[2,2,1]},
 2:{truonglang2:[0,0],hoctho:[0,2],hocdet:[0,2],hocmo:[0,2],huyen:[1,2],vodd:[1,2],hocy:[1,2],hocbuon:[1,2],nucong:[1,2],daychu:[1,2,1],danhsu:[2,2]},
 3:{thaydo:[0,0],hocdet:[0,2],phu:[1,2],vohk:[1,2],hocbep:[1,2],thoi:[1,2],daychu:[1,2,1],yhd:[2,2],vop:[2,2],khue:[2,2],qtg:[2,2,2]}};
const TIEN_TRO=[0,150,300];
/* trả về null nếu nơi ở không tới được cơ sở ấy; còn lại {tro: tiền ăn trọ mỗi tháng} */
const tenTruong=(k,n)=>k==='huyen'&&S.loc&&PROV[S.loc.p]&&PROV[S.loc.p].k==='kinh'?'Trường phủ':n; /* d.1.5.141: ở kinh không có trường huyện */
function truongO(k,lv){const z=(TRUONG_NOI[lv]||{})[k];if(!z)return {tro:0};const t=noiT();
  if(z[2]===2)return t===2&&S.loc&&PROV[S.loc.p]&&PROV[S.loc.p].k==='kinh'?{tro:0}:null; /* Quốc tử giám chỉ có ở kinh đô */
  if(t>z[1])return null;if(t>=z[0])return {tro:0};if(z[2]===1)return null; /* thầy tới tận nhà thì không có chuyện đi trọ */
  return {tro:TIEN_TRO[z[0]],noi:z[0]}}
const HEALTH_HOME=[1.4,1.2,1,0.85,0.72,0.62],HEALTH_LIFE=[1.45,1.2,1,0.82,0.68];
function healthMul(p){try{const h=HH(p&&p.hh&&S.hh[p.hh]?p.hh:mainHH());if(!h)return 1;return clamp((HEALTH_HOME[h.home]??1)*(HEALTH_LIFE[h.life]??1)*NOI_BENH[noiT()],0.4,2.4)}catch(e){return 1}}
const ILLEV=new Set(['v63_k_sot_co_giat','v63_k_tieu_chay','v63_k_cum_lanh_dong','v63_k_dich_tre','v63_k_uon_van','v63_k_vet_nhiem','v63_k_thieu_sua','ho_lao','dau_mua','benh_dich']);
const hhMembers=id=>home().filter(p=>p.hh===id);
const hhCount=id=>alive().filter(p=>p.hh===id&&!(p.away&&p.away.type!=='trade')).length;

/* ================= gia thế ================= */
function landValue(){return S.farm.own*8000+S.farm.fief*8000}
function wealth(){
  let v=S.money+landValue();
  for(const id in S.hh){const h=S.hh[id];if(h.sold)continue;for(let i=1;i<=h.home;i++)v+=HOMES[i].cost*0.7;if(h.money)v+=h.money*0.6}
  alive().forEach(p=>{if(inClan(p)&&p.purse>0)v+=p.purse*0.4});
  S.biz.forEach(b=>{const B=BIZ[b.type];for(let i=0;i<=b.lv;i++)v+=B.lv[i][1]*0.6});
  for(const k in S.kho)v+=S.kho[k]*GOODS[k].p;
  return Math.max(0,v);
}
const clanTuoc=()=>alive().reduce((m,p)=>Math.max(m,p.tuoc||0),0);
/* v6.4.1.2: tước chỉ cộng 300 điểm mỗi bậc (trước 1.500) */
function tierScore(){return S.fame+wealth()/1000+clanTuoc()*300+(S.royal?50000:0)}
/* v6.4.1.2: Thế gia và Danh môn vọng tộc cần thêm điều kiện ngoài của cải: danh vọng gia tộc, số đời, người làm quan to hoặc có tước.
   Điều kiện đạt thì được giữ thêm 30 năm; quá 30 năm không còn ai đủ thì hạ bậc. */
const clanGens=()=>{const g=S.people.filter(p=>inClan(p)||p.dead!=null).map(p=>p.gen||1);return g.length?Math.max(...g):1};
const bigOff=(lq,lm,tu)=>alive().some(p=>inClan(p)&&((p.job==='quan'&&p.lv>=lq)||(p.job==='quan_ngu'&&p.lv>=lm)||(p.tuoc||0)>=tu));
/* v6.5.4: Tiểu hộ khá giả cần ít nhất một sản nghiệp kinh doanh; Hương thân cần nhà có người làm quan; Thế gia thêm: sản nghiệp, người làm quan, thu nhập từ 50 bạc một tháng; Danh môn vọng tộc cần người giữ tước từ Hầu tước */
const hasBizOwn=()=>S.biz.length>0,hasOffAny=()=>alive().some(p=>inClan(p)&&['quan','quan_ngu'].includes(p.job));
/* v6.6.0: căn cơ làm ăn có thể là cơ sở, ruộng, quan chức hoặc tước, không bắt buộc riêng cơ sở kinh doanh */
const hasBase=()=>S.biz.length>0||(S.farm&&(S.farm.own>0||S.farm.fief>0))||hasOffAny()||clanTuoc()>0;
const TIER_GATE={5:{fame:250,gen:3,ok:()=>bigOff(6,6,3)&&totalIncome()>=50000,txt:'danh vọng gia tộc từ 250, từ đời thứ ba, có sản nghiệp kinh doanh, có người làm quan từ Tam phẩm hoặc Tướng quân hoặc có tước từ Bá tước, thu nhập từ 50 bạc một tháng'},
  6:{fame:500,gen:4,ok:()=>bigOff(7,7,4)&&clanTuoc()>=4,txt:'danh vọng gia tộc từ 500, từ đời thứ tư, có người làm quan từ Nhị phẩm hoặc Đại tướng quân và có người giữ tước từ Hầu tước'}};
function tierGateOk(k){const T=TIER_GATE[k];if(!T)return true;S.tgT=S.tgT||{};
  if(S.fame>=T.fame&&clanGens()>=T.gen&&T.ok())S.tgT[k]=S.t;
  return S.tgT[k]!=null&&S.t-S.tgT[k]<=360}
function tierIdx(){const s=tierScore();let i=0;TIERS.forEach(([,v],k)=>{if(s>=v)i=k});
  if(!S.royal){if(i>=6&&!tierGateOk(6))i=5;if(i>=5&&!tierGateOk(5))i=4;
    if(i>=2&&!hasBase())i=1; /* chưa có căn cơ (cơ sở, ruộng, quan, tước) thì chưa thể khá giả */
    if(i===3&&!(hasOffAny()||S.biz.length>=2||clanTuoc()>0))i=2} /* Hương thân: có người làm quan, hoặc từ hai cơ sở, hoặc có tước */
  return i}
function tierName(){return S.royal?'Hoàng tộc':TIERS[tierIdx()][0]}
/* v6.3.5: uy gia chủ. Làm gia chủ thì được cộng thẳng vào cả năm chỉ số, mức theo địa vị gia tộc: Bần hộ 0 đến Danh môn vọng tộc +10.
   Là phần của chức, không phải của người: đổi gia chủ thì người cũ mất, người mới được; địa vị lên xuống thì mức cộng lên xuống theo. */
const HEADB=[0,2,3,5,7,8,10];
const headBonus=()=>S.royal?10:(HEADB[tierIdx()]||0);
function headBSync(){
  if(!S||!S.people)return;const hb=headBonus();
  S.people.forEach(p=>{
    const cur=p.hb||0;const want=(p.dead==null&&!p.left&&p.id===S.head)?hb:0;
    if(want===cur)return;
    p.hb=want;if(!want)delete p.hb;
    if(p.dead!=null||p.left)return;
    const d=want-cur;
    ['tri','vo','mi','eq'].forEach(k=>{p.cap[k]=Math.max(1,p.cap[k]+d);p[k]=Math.max(0,p[k]+d)});
    p.cap.suc=Math.max(10,p.cap.suc+d);p.suc=clamp(p.suc+d,1,p.cap.suc);
    if(cur>0&&want>0&&!DRY)log(`Địa vị gia tộc ${d>0?'lên':'xuống'}, uy gia chủ của ${p.given} ${d>0?'thêm':'bớt'} ${Math.abs(d)} mọi chỉ số, nay +${want}.`,d>0?'gd':'hi')
  })}
let MMCTX=null,MMWHO=null;
/* d.1.5.64 (chủ dự án 28/11 duyệt, mục 7 Test 2: "việc rất cao nhưng tiền bỏ ra và thu về lại rất thấp"): người làm quan gặp việc quan thì khoản tiền lấy số lớn hơn giữa mức theo bậc nhà và bổng của người ấy nhân số tháng theo cỡ việc: nhỏ 0,5 · vừa 2 · lớn 6 · đại 12. Cỡ dưới 5 là chuyện vặt, giữ nguyên */
const VQ_KRE=/Quan|Hoạn|Triều|Quân|Chiến|Tranh ngôi|Phe/i;
const laViecQuan=(e,c)=>{if(!e||!c||!['quan','quan_ngu','nguy'].includes(c.job))return false;const j=[].concat(e.job||[]);if(j.length&&j.every(x=>['quan','quan_ngu','nguy'].includes(x)))return true;if(window.BN_GHE&&window.BN_GHE.CONG&&window.BN_GHE.CONG[e.id])return true;return VQ_KRE.test(String(e.k||''))};
const bongCua=c=>c.job==='quan_ngu'?(ARMY[c.lv]?ARMY[c.lv][1]:0):offPay(c.lv,c.sg);
const thangViec=v=>v<5?0:v<=20?0.5:v<=60?2:v<=200?6:12;
const quanTien=v=>{if(!MMCTX||!MMWHO||v<=0||!laViecQuan(MMCTX,MMWHO))return 0;return Math.round(bongCua(MMWHO)*thangViec(v))};
/* v6.7.0: tiền trong sự kiện theo bảng cố định theo bậc gia thế (bảy bậc). Cỡ việc v: nhỏ 10, vừa 30, lớn 100, đại 300.
   CHI: việc chi theo cỡ nhà (e.ms); THU: khoản nhận (e.th); NHE: việc lặt vặt (mặc định). */
const MM_CHI=[1,2,4,10,30,100,300],MM_THU=[1,1.5,2.5,4,7,12,20],MM_NHE=[1,1.3,1.8,2.5,3.5,5,7];
const TC={s:null,t:-1,v:0};
const tierNow=()=>{if(!S)return 0;if(TC.s===S&&TC.t===S.t)return TC.v;let v=0;try{v=tierIdx()}catch(e){}TC.s=S;TC.t=S.t;TC.v=v;return v};
/* v6.7.0-d2: trong sự kiện: theo cờ của sự kiện (ms = CHI, th = THU, còn lại NHẸ); ngoài sự kiện (hộp của engine: tang lễ, khen thưởng, đỡ đầu, hôn lễ…) mặc định thang CHI.
   mmn: thang nhẹ (ngưỡng túi riêng, lộ phí, lương chức trong tộc); mmt: khoản nhận. */
const mmTier=()=>Math.max(0,Math.min(6,tierNow()));
/* 7.0.0-d.1.5.4 phần A4 (chủ dự án 24/11: sinh con, tang lễ, cưới xin dùng một mức chung cho mọi cấp bậc): mmF không nhân hệ số bậc gia thế, hằng FLAT_CHI = 3 (giữa Thường dân 2 và Tiểu hộ 4) */
const FLAT_CHI=3;const mmF=v=>Math.round(v*60*FLAT_CHI);
/* d.1.5.68 (chủ dự án 28/11: "cùng một nơi cùng một người cùng 1 tác dụng mà chỉ vì nhà giàu hơn lại tốn nhiều tiền hơn thì không đúng"): chuyện chữa bệnh và thầy dạy tính một giá cho mọi nhà */
/* d.1.5.110 (chủ dự án 10/12, Tin 57; chọn qua hộp): trong sự kiện chỉ việc thể diện (e.ms, danh sách ở ev-d15110a.js) còn nhân theo bậc (CHI); mọi khoản khác một giá cho mọi nhà, hệ số FLAT_SK = 1,5. Hộp của engine ngoài sự kiện vẫn CHI. */
const FLAT_SK=1.5;
/* d.1.5.142 (Tin 87): lễ với quan, với hoàng tộc có giá sàn theo thân phận người nhận, bảng BN_LE ở ev-d15142a.js */
const leSan=v=>{const L=MMCTX&&window.BN_LE&&window.BN_LE[MMCTX.id];return L&&L[v]?L[v]*1000:0};
const mm=v=>{const le=leSan(v);return le?Math.max(le,mmGoc(v)):mmGoc(v)};
const mmGoc=v=>{if(MMCTX&&MMCTX.phang)return mmF(v);if(MMCTX&&!MMCTX.ms)return Math.max(Math.round(v*60*FLAT_SK),quanTien(v));return Math.max(Math.round(v*60*MM_CHI[mmTier()]),quanTien(v))};
const mmn=v=>Math.round(v*60*MM_NHE[mmTier()]);
const mmt=v=>Math.round(v*60*MM_THU[mmTier()]);
const MS_RE=/tiệc|yến tiệc|đám cưới|lễ cưới|sính|mừng thọ|lễ mừng|đám tang|tang lễ|biếu|hối lộ|quyên|từ thiện|chủ tế|khao quân|cúng|xây từ đường|xây nhà|sửa nhà|tế lễ|lễ vật|trọng thưởng|chiêu đãi/i;
/* v6.5.4.2: sự kiện có chữ biếu/hối lộ/tiệc nhưng là NHẬN tiền hoặc chi nhỏ thì không dùng hệ số mạnh */
const MS_NO=new Set(['n633_quan_le','qt3_nhan_thay','nd631_hoi_lo','q_hoi_lo','n633_bep_doc']);
/* v6.6.0: thêm các việc vay mượn, góp tiền, cháy nhà, cứu đói, hùn vốn, các bước mưu đại sự vào nhóm chi theo cỡ nhà */
const MS_YES=new Set(['hoi_lang_xuan','quyen_gop_dinh','chay_nha','n_kho_cuu_doi','noi_gio','tai_cuu_doi','hh_hoa_hoan','v6_ban_vay','w63_ho_xin_vay','w631_ho_gop_dinh','c631_chay_nha_lang','c631_cau_ben_lang','c631_phat_gao_cuu_doi','c631_hoi_lang_xuan','vil_l_dan','vil_p_dot','n633_chu_hun','v61_gop_xay_tu_duong','c631_den_chua_cau_an','hau631_chuoc_than','br_dong_gop','tet_nguyen_dan','chuan_bi_tet','ky_niem_cuoi','n_thue_nguoi','qh_mo_truong','qh_tro_gioi','hr631_mua_tet','c631_don_thay_day','h_ng_duyet','h_ng_nguaquy','h_du_phatthuoc','v62_q_quyen_quy_moi','n633_y_ngheo','qn653_ban_no','thuoc_bo','su_so_sach','vil_bd_chan','tre_om_vat','y_nguoi_ngheo','su_tro_do_dat','tr_thanh_tra','v63_k_thoi_noi','d631_nguoi_tai_tro_truong','qt1_khuyen_hoc','vil_z_phap','vil_bp_don','vil_bp_thaykien','c631_hop_phu_lao','n633_y_oan','v64_con_hoc_nha_mon','tre_hoc_gioi_ve','d631_thay_dia_ly','w631_thay_lang_rong','c631_thay_lang_dao','c631_gia_nhan_xin_nghi','stf_sick','lu_lut','w63_dis_lu','trom_cuoi_nam','c631_trom_ga_dem','v62_trom_ngam_nha']); /* v6.7.0-d1, d2: thêm theo bản rà tiền */
/* d9.12.68 (chủ dự án 24/11: lời kể gọi ông cho người nữ, gọi sai tuổi): sau khi tạo NPC (d.npc), lời kể, tên lựa chọn, kết quả của sự kiện được chỉnh xưng hô theo giới và tuổi thật của NPC. Chỉ đổi khi đoạn chỉ có kiểu xưng hô sai và không có kiểu đúng; che tên người trước khi đổi; không đụng ông bà nội ngoại, ông trời... */
const PRO_KEEP=/(ông|bà|Ông|Bà)\s+(nội|ngoại|bà|ông|con|trời|tơ|địa|táo|cố|tổ|thầy|mụ|đỡ|mối)/g;
function proFix(t,n){if(typeof t!=='string'||!n||!n.g||!t)return t;const a=n.born!=null?Math.floor((S.t-n.born)/12):40;
  const names=[];S.people.forEach(p=>{if(p.given&&p.given.length>=2)names.push(p.given)});if(S.np&&S.np.l)Object.values(S.np.l).forEach(x=>{if(x.n)names.push(x.n)});names.sort((x,y)=>y.length-x.length);
  return t.split(/(<[^>]*>)/).map(seg=>{if(!seg||seg[0]==='<')return seg;const keep=[];let s=seg.replace(PRO_KEEP,m=>{keep.push(m);return '\u0001'+(keep.length-1)+'\u0002'});
    names.forEach(nm=>{if(s.includes(nm)){keep.push(nm);const k='\u0001'+(keep.length-1)+'\u0002';s=s.split(nm).join(k)}});
    const L=String.raw`(?<![\p{L}\u0001\u0002])`,E=String.raw`(?![\p{L}\u0001\u0002])`;const has=w=>new RegExp(L+'(?:'+w+')'+E,'iu').test(s);
    const rep=(w,to)=>{s=s.replace(new RegExp(L+'('+w+')'+E,'giu'),m=>m[0]===m[0].toUpperCase()?to[0].toUpperCase()+to.slice(1):to)};
    const MW='ông|lão|chàng|cụ ông|ông lão|ông già',FW='bà|nàng|cô gái|cụ bà|bà lão|bà già';
    /* đoạn nhắc tới một người thân khác giới thì đại từ có thể đang chỉ người ấy, để nguyên */
    if(has(n.g==='nữ'?'cha|bố|chồng|ông nội|ông ngoại|con trai|người anh':'mẹ|vợ|bà nội|bà ngoại|con gái|người chị'))return s.replace(/\u0001(\d+)\u0002/g,(m0,i)=>keep[+i]);
    /* d.1.5.115: đoạn giới thiệu một người khác giới không tên ("Một bà cụ quỳ trước nha" trong việc của thư lại nam) thì đại từ chỉ người ấy, để nguyên */
    if(has(n.g==='nữ'?'một ông|một cụ ông|một ông lão|một ông cụ|một chàng|một người đàn ông':'một bà|một cụ bà|một bà lão|một bà cụ|một cô|một người đàn bà|một thiếu phụ'))return s.replace(/\u0001(\d+)\u0002/g,(m0,i)=>keep[+i]);
    if(n.g==='nữ'&&a<35&&has('ông')&&!has(FW)){rep('ông','cô')}
    if(n.g==='nữ'&&has(MW)&&!has(FW)){rep('cụ ông','cụ bà');rep('ông lão|ông già','bà lão');rep('ông|lão','bà');rep('chàng trai','cô gái');rep('chàng','nàng')}
    else if(n.g==='nam'&&has(FW)&&!has(MW)){rep('cụ bà','cụ ông');rep('bà lão|bà già','ông lão');rep('bà','ông');rep('cô gái','chàng trai');rep('nàng','chàng')}
    /* 7.0.0-d.1.5.11: NPC nữ mà lời kể viết "hắn", "gã" (chủ dự án 24/11: bà Thôi Lệ Vịnh 52 tuổi bị gọi là hắn) */
    if(n.g==='nữ'&&has('hắn|gã')&&!has('ông ta|anh ta|y ta'))rep('hắn|gã',a>=40?'bà ta':'ả');
    /* d.1.5.19: đại từ "y" (không phải "y thuật, y học, y quán…") cho NPC nữ */
    {const YP='y(?! thuật| học| quán| viện| sư| đức| lý| phục| tế| giới| thư| khoa| sĩ| đạo| sinh| bạ| thánh| án)';if(n.g==='nữ'&&has(YP)&&!has('ông ta|anh ta'))rep(YP,a>=40?'bà ta':'ả')}
    const OLD='lão|cụ|già|bà lão|ông lão',YG='cậu|chàng|cô gái|thiếu nữ|thiếu niên|đứa bé';
    if(a<50&&has(OLD)&&!has(YG)){rep('lão|cụ',n.g==='nữ'?'bà':'ông');rep('bà lão|ông lão',n.g==='nữ'?'bà':'ông')}
    else if(a>=50&&has(YG)&&!has(OLD)){rep('cậu|chàng',n.g==='nữ'?'bà':'ông');rep('cô gái|thiếu nữ',n.g==='nữ'?'bà':'ông')}
    return s.replace(/\u0001(\d+)\u0002/g,(m0,i)=>keep[+i])}).join('')}
/* d.1.5.67: chuyện có nhân vật cố định (Thiên Kinh, họ Phạm, danh gia) viết sẵn đúng giới, không tự đổi xưng hô: trong cùng một lời thường nhắc người khác giới với người trên thẻ */
const PRO_CODINH=/^(tki_|pm_|h_)/;
function wrapPro(){EVENTS.forEach(e=>{if(e._pw||PRO_CODINH.test(e.id))return;e._pw=1;const npcOf=d=>d&&d.npc&&S&&S.np&&S.np.l?S.np.l[d.npc]:null;const fixR=(r,n)=>typeof r==='string'&&n?proFix(r,n):r;
    if(typeof e.x==='function'){const x0=e.x;e.x=function(c,d){return fixR(x0.apply(this,arguments),npcOf(d))}}
    if(typeof e.o==='function'){const o0=e.o;e.o=function(c,d){const arr=o0.apply(this,arguments);const n=npcOf(d);if(!n||!Array.isArray(arr))return arr;
      return arr.map(o=>{if(!o||typeof o!=='object')return o;const q=Object.assign({},o);if(typeof q.l==='string')q.l=proFix(q.l,n);['f','y','n','yy','nn'].forEach(k=>{if(typeof q[k]==='function'){const f0=q[k];q[k]=function(){return fixR(f0.apply(this,arguments),npcOf(d))}}});return q})}}})}
/* d.1.5.141 (Tin 82, 85: "mời thú y −450 đồng không báo giá"; luật 16): lựa chọn trả tiền ngay thì nhãn ghi giá. `gia` là số theo m() của sự kiện, `giaD` là số đồng sẵn; giá cũ nằm ở dòng chú thích `s` (đã thôi hiện từ d0) thì đưa lên nhãn */
function ghiGia(q){if(typeof q.l!=='string'||/\([^()]*(?:vàng|bạc|đồng)[^()]*\)\s*$/.test(q.l))return q;let t='';
  if(q.gia!=null&&S)t=money(mm(q.gia));else if(q.giaD!=null&&S)t=money(Math.round(q.giaD));
  else if(q.s){const x=String(q.s).match(/^(?:Tốn khoảng|Mất khoảng|Bỏ ra khoảng|Cho vay) ([0-9][^,]*?(?:vàng|bạc|đồng))(?=$|,| đường)/);if(x)t=x[1]}
  if(t)q.l=`${q.l} (${t})`;return q}
function wrapEvMoney(){
  EVENTS.forEach(e=>{if(e._mw)return;e._mw=1;if(e.ms===undefined)e.ms=!e.ky&&!MS_NO.has(e.id)&&(MS_YES.has(e.id)||/^(ts_|rv_|wl_)/.test(e.id)||MS_RE.test(typeof e.t==='string'?e.t:''));
    const ai=a=>a&&a.id&&a.born!=null?a:null;
    const wf=f=>typeof f==='function'?function(){const p=MMCTX,w=MMWHO;MMCTX=e;MMWHO=ai(arguments[0])||w;try{return f.apply(this,arguments)}finally{MMCTX=p;MMWHO=w}}:f;
    const REC_K=[['tam','Tâm trạng'],['suc','Sức khỏe'],['tri','Trí tuệ'],['vo','Võ lực'],['mi','Mị lực'],['eq','EQ'],['fame','Danh vọng']];
    const recSnap=a=>{const c=a&&a.id&&a.born!=null?a:null;return {c,v:c?REC_K.map(([k])=>c[k]):[],cf:S.fame,hu:S.hung,on:S.on}};
    const recLines=(sn,r)=>{if(typeof r!=='string'||!sn.c||!RECON)return r;const c=sn.c;const sh=RECON[c.id]||{},cl=RECON._clan||{};const L=[];
      REC_K.forEach(([k,n],i)=>{const that=c[k]-sn.v[i];const d=Math.round(that-(sh[n]||0));if(Math.abs(d)>=1)L.push([n,d])});
      [['Danh vọng gia tộc',S.fame-sn.cf],['Hưng thịnh',S.hung-sn.hu],['Ổn định',S.on-sn.on]].forEach(([n,that])=>{const d=Math.round(that-(cl[n]||0));if(Math.abs(d)>=1)L.push([n,d])});
      if(!L.length)return r;const them=[];
      L.forEach(([n,v])=>{const re=new RegExp('<span class="(?:up|down)">'+n+' ([+-]?[0-9]+)</span>');const m=r.match(re);if(m){const t=(+m[1])+v;r=r.replace(re,t?`<span class="${t>0?'up':'down'}">${n} ${t>0?'+':''}${t}</span>`:'')}else them.push([n,v])});
      if(!them.length)return r;return r+`<span class="fx">${them.map(([n,v])=>`<span class="${v>0?'up':'down'}">${n} ${v>0?'+':''}${v}</span>`).join('')}</span>`};
    const wr=f=>typeof f==='function'?function(){const pt=RELTR,pr=RECON;RELTR=[];RECON={};const sn=recSnap(arguments[0]);try{let r=f.apply(this,arguments);r=recLines(sn,r);if(typeof r==='string'&&RELTR.length&&!/Quan hệ với/.test(r)){const ag={};RELTR.forEach(([n,v])=>{ag[n]=(ag[n]||0)+v});const ls=Object.entries(ag).filter(([n,v])=>Math.round(v)).map(([n,v])=>`<span class="${v>0?'up':'down'}">Quan hệ với ${esc(n)} ${v>0?'+':''}${Math.round(v)}</span>`).join('');if(ls)r+=`<span class="fx">${ls}</span>`}return r}finally{RELTR=pt;RECON=pr}}:f;
    const wo=arr=>Array.isArray(arr)?arr.map(o=>{if(!o||typeof o!=='object')return o;const q=ghiGia(Object.assign({},o));['f','y','n','yy','nn','c'].forEach(k=>{if(q[k])q[k]=['f','y','n','yy','nn'].includes(k)?wr(wf(q[k])):wf(q[k])});return q}):arr;
    if(Array.isArray(e.o)&&e.o.some(o=>o&&o.gia!=null)){const tinh=e.o;e.o=()=>tinh} /* giá theo bậc nhà lúc hộp hiện, không phải lúc nạp */
    if(typeof e.o==='function'){const o0=e.o;e.o=function(){const p=MMCTX,w=MMWHO;MMCTX=e;MMWHO=ai(arguments[0])||w;try{return wo(o0.apply(this,arguments))}finally{MMCTX=p;MMWHO=w}}}else e.o=wo(e.o);
    if(typeof e.x==='function')e.x=wf(e.x);if(typeof e.c==='function')e.c=wf(e.c)})}
const famLuck=()=>{const a=alive();return a.length?a.reduce((s,p)=>s+p.duyen,0)/a.length:50};

/* ================= tỉ lệ thành công ================= */
function cond(c){return 0.55+0.25*c.tam/100+0.2*Math.min(1,c.suc/70)+tsum(c,'cond')+(S.on-50)/600+(S.hung-50)/800}
function prob(c,spec,diff){
  /* v6.5.4: mị lực chỉ là một phần nhỏ của giao tiếp; khẩu tài, mưu, quản lý còn cần trí tuệ */
  /* d.1.5.47: spec._p thì số là tỉ lệ thành (%); spec._g thì số là tỉ lệ gốc, người ra mặt giỏi kém cộng trừ thêm. Không có hai khóa ấy thì số là ĐỘ KHÓ như cũ */
  if(spec._p)return clamp(diff/100,0.03,0.97);
  const base=spec._g?diff:null;if(base!=null){spec=Object.assign({},spec);delete spec._g}
  const multi=Object.keys(spec).length>1;let triAdd=0;if(spec.tri==null)for(const k of ['khau','muu','ql'])if(spec[k])triAdd+=spec[k]*0.35;
  let v=0,w=0;for(const k in spec){const val=k==='m'?c.m:k==='fame'?Math.min(150,(c.fame+S.fame*0.2)/4):k==='duyen'?c.duyen:SKN[k]?skv(c,k):AXN[k]?axv(c,k):c[k];const sw=(k==='mi'&&multi)?spec[k]*0.5:spec[k];v+=val*sw;w+=sw}
  if(triAdd){v+=c.tri*triAdd;w+=triAdd}
  const eff=(w?v/w:50)*cond(c)+(c.duyen-50)/25;
  if(base!=null)return clamp((base+(eff-60)*0.6)/100,0.03,0.97);
  return clamp(1/(1+Math.exp(-(eff-diff)/9)),0.03,0.97);
}
const roll=(c,spec,diff)=>chance(prob(c,spec,diff));

/* ================= chỉ số và hiệu ứng ================= */
/* v6.3.4: được khen thưởng thì vui lâu, không chỉ nhích lên một tháng rồi tụt lại; vui nhiều tháng sau, rồi nhạt dần */
function cheer(c,v,months){if(!c||c.dead!=null||!v)return;const o=c.flags.cheer;const cur=o&&o.until>S.t?o.v*(o.until-S.t)/o.dur:0;
  c.flags.cheer={v:clamp(cur+v,-12,12),until:S.t+months,dur:months};addStat(c,'tam',v)}
function addStat(...a){return ENGX.fn.addStat(...a)}
let FXMN=0; /* d.1.5.116 (Tin 72): tổng tiền công quỹ đã có dòng hiện trong fx; runOpt và hộp sự kiện so với số công quỹ thật để thêm dòng còn thiếu */
function fx(c,d){
  if(!c)return '';
  const out=[];const over=!!d.over;let close=false;
  /* d.1.5.67 (chủ dự án 29/11 chọn cách A): quan và lính bổng cố định, thưởng "thu nhập +x%" đổi thành tiền một lần bằng x% của 12 tháng bổng; người không có lương thì không ghi dòng ấy */
  let bongRa=0;if(d.bonus&&['quan','quan_ngu','huu','none','noi','vua'].includes(c.job)){const nen=c.job==='quan'?offPay(c.lv,c.sg):c.job==='quan_ngu'?armyPay(c.lv):0;bongRa=Math.round(d.bonus*12*nen);d=Object.assign({},d);delete d.bonus}
  /* v6.7.0-d3: kỳ ngộ thưởng gấp 2,5 lần sự kiện thường cho các khoản tiền và danh vọng nhận được */
  const KYB=MMCTX&&MMCTX.ky?3:1; /* d9.7: hệ số kỳ ngộ 2,5 -> 3 (chủ dự án 23/11: thưởng kỳ ngộ hơi thấp) */
  const CHN=MMCTX&&MMCTX.arc===1; /* v6.7.0-d6: bước chuỗi cốt truyện cũ: thưởng theo gia thế, phạt có trần */
  const KY=!!(MMCTX&&MMCTX.ky); /* d9.9 (chủ dự án 23/11: nâng thưởng tất cả kỳ ngộ): kỳ ngộ có SÀN thưởng (tiền từ mm(4) theo bậc gia thế, danh vọng từ 4, danh vọng gia tộc từ 2) áp trước hệ số 3, và chỉ số trí, võ, mị lực, EQ, thông thạo nhận được nhân 1,5 làm tròn lên */
  for(const k in d){let v=d[k];/* d9.12: luật giảm nửa danh vọng trên 8 của sự kiện thường đã BỎ theo lời chủ dự án (24/11, câu hỏi 2) */
    if(KY&&v>0){if(k==='money'||k==='purse')v=Math.max(v,mm(4));else if(k==='fame')v=Math.max(v,4);else if(k==='cfame')v=Math.max(v,2)}
    if(KYB>1&&v>0&&['money','purse','fame','cfame','hung','merit'].includes(k))v=Math.round(v*KYB);
    if(KY&&v>0&&['tri','vo','mi','eq','m'].includes(k))v=Math.ceil(v*1.5);
    {const tn=MMCTX&&MMCTX.tune&&MMCTX.tune[k];if(tn&&typeof v==='number'&&v>0){if(tn.mul)v=Math.round(v*tn.mul);if(tn.min)v=Math.max(v,tn.min)}} /* d9.12: bảng TUNE (ev-d912.js): nhân hoặc sàn cho khoản NHẬN của từng sự kiện, theo số HIỂN THỊ chủ dự án yêu cầu */
    if(CHN){const tt=mmTier();if(v>0&&k==='money')v=Math.round(v*MM_THU[tt]/MM_NHE[tt]);else if(v>0&&(k==='fame'||k==='cfame'))v=Math.round(v*(1+0.3*tt));else if(v<0&&k==='hpMax')v=Math.max(v,-3);else if(v<0&&k==='suc')v=Math.max(v,-30)}if(['over','lethal','habit','unhabit','trait','untrait','ax','sk'].includes(k)||!v)continue;
    if(k==='money'){ghiVi(c,v,out)}
    else if(k==='quy'){/* d.1.5.128: công quỹ nhà chính, đúng số, không nhân thưởng kỳ ngộ hay thang bậc */S.money+=v;FXMN+=v;out.push(['Công quỹ',v,'$'])}
    else if(k==='quyDa'){/* d.1.5.128: khoản công quỹ sự kiện đã trừ tại chỗ (S().money-=) để giữ thứ tự với hàm đọc tiền ở giữa; fx chỉ ghi dòng */FXMN+=v;out.push(['Công quỹ',v,'$'])}
    else if(k==='purse'){c.purse+=v;out.push(['Túi riêng',v,'$'])}
    else if(k==='fame'){const o=c.fame;c.fame+=v;cf(v*0.3,v>=0?'Thành viên được tiếng tốt':'Thành viên mang tiếng xấu');out.push(['Danh vọng',Math.round(c.fame-o)])}
    else if(k==='qh'){/* d9.12: dòng quan hệ: qh:['Tên',n] hoặc [['Tên',n],...]; sổ thật do G.rg/G.tie ghi */if(Array.isArray(v))(Array.isArray(v[0])?v:[v]).forEach(q=>{if(q&&q[1])out.push(['Quan hệ với '+q[0],Math.round(q[1])])})}
    else if(k==='cfame'){const o=S.fame;cf(v,v>=0?'Kỳ ngộ của gia tộc':'Kỳ ngộ bất lợi cho gia tộc');out.push(['Danh vọng gia tộc',Math.round(S.fame-o)])}
    else if(k==='hung'){const o=S.hung;S.hung=clamp(S.hung+v,0,100);out.push(['Hưng thịnh',Math.round(S.hung-o)])}
    else if(k==='on'){const o=S.on;S.on=clamp(S.on+v,0,100);out.push(['Ổn định',Math.round(S.on-o)])}
    else if(k==='m'){const ev=MMCTX;let pj=ev&&(ev.pj||(Array.isArray(ev.job)&&ev.job.length===1?ev.job[0]:null));if(Array.isArray(pj))pj=pj.includes(c.job)||(c.job==='chu'&&pj.includes(c.bizFrom))?null:pj[0]; /* d.1.5.46: nhiều nghề hợp thì ai đang làm một trong số đó cộng vào nghề đang làm */
      if(pj&&JOBS[pj]&&!(c.job===pj||(c.job==='chu'&&c.bizFrom===pj))){c.pre=c.pre||{};const o=c.pre[pj]||0;c.pre[pj]=clamp(o+v,0,60);out.push(['Thông thạo '+JOBS[pj].n.toLowerCase(),Math.round((c.pre[pj]-o)*10)/10])} /* d.1.5.28 (chủ dự án 25/11): sự kiện của nghề khác không cộng thông thạo vào nghề đang làm; người chưa theo nghề thì cất vào vốn nghề (setJob lấy ra) */
      else{const o=c.m;c.m=clamp(c.m+v,0,120);out.push(['Thông thạo',Math.round((c.m-o)*10)/10])}}
    else if(k==='merit'){c.merit=Math.max(0,c.merit+v*(1+tsum(c,'merit')+(v>0&&rule('thuongvo')?0.2:0)));meritFold(c);out.push(['Chiến công',v])}
    else if(k==='lv'&&c.job==='quan'&&v>0&&G.kc&&c.seat){G.kc.nang(c);out.push(['Công khảo ghi thêm',1])} /* d.1.5.88 (ý 16): sự kiện không tự thăng quan văn; được ghi như một lần vượt chỉ tiêu để cấp trên xét */
    else if(k==='lv'&&c.job==='quan'){const o=c.lv;const nr=clamp(c.lv+v,0,8);if(nr!==o){const r=appoint(c,nr,true);out.push([`Chức: ${seatName(r.key)}`,v>0?'+':'-']);if(nr>o&&!DRY)achieve(c,`thăng làm ${seatName(r.key)}`)}}
    else if(k==='lv'){const L=JOBS[c.job].lv.length;const o=c.lv;c.lv=clamp(c.lv+v,0,L-1);if(c.lv!==o){out.push(['Bậc',c.lv-o]);if(!DRY&&inClan(c))ledAdd('thang',[c.id],{job:c.job,lv:c.lv},{w:50,uniq:1})}if(c.lv>o&&!DRY&&LAQUAN(c))achieve(c,`lên làm ${JOBS[c.job].lv[c.lv].n.toLowerCase()}`)}
    else if(k==='cheer'){cheer(c,v,8);out.push(['Tâm trạng khá lên một thời gian',v>0?'+':'-'])}
    else if(k==='bonus'){c.bonus=clamp(c.bonus+v,-0.5,3);out.push(['Thu nhập',(v>0?'+':'')+Math.round(v*100)+'%'])}
    else if(k==='liem'){const o=c.liem;c.liem=clamp(c.liem+v,0,100);out.push(['Liêm chính',c.liem-o])}
    else if(['cor','risk','fav','loy'].includes(k)){const q=qtOf(c);const o=q[k];qtAdd(c,{[k]:v});const dv=Math.round(q[k]-o);if(dv)out.push([{cor:'Sai phạm',risk:'Nguy cơ bị tra',fav:'Thánh ân',loy:'Trung thành với phe'}[k]+(dv>0?' tăng':' giảm'),(['cor','risk'].includes(k)?-1:1)*dv>0?'+':'-'])} /* d.1.5.116 (Tin 70): số ẩn nhưng phải ghi tăng hay giảm, nhật ký trước chỉ còn chữ "Thánh ân" trơn */
    else if(k==='hpMax'){const o=c.cap.suc;c.cap.suc=clamp(c.cap.suc+v,1,v>0?Math.max(c.cap.suc,Math.min(hardCap(c,'suc'),gateCap(c,'suc'))):hardCap(c,'suc'));if(c.suc>c.cap.suc)c.suc=c.cap.suc;out.push(['Sức khỏe tối đa',c.cap.suc-o])}
    else if(SN[k]){const r=addStat(c,k,v,over);if(r)out.push([SN[k],Math.round(r)]);if(k==='suc'&&c.suc<=0&&((!d.lethal&&age(c)<55)||lone(c))){c.suc=1;close=true}}
  }
  if(d.habit&&HABITS[d.habit]){if(addHabit(c,d.habit,25))out.push([(isVice(d.habit)?'Tật xấu: ':'Thói quen: ')+HABITS[d.habit].n,isVice(d.habit)?'-':'+'])}
  if(d.unhabit&&c.habits.includes(d.unhabit)){const nat=c.vnat&&c.vnat[d.unhabit];cutVice(c,d.unhabit,100);out.push([(c.habits.includes(d.unhabit)?'Bớt được: ':'Bỏ được: ')+HABITS[d.unhabit].n,isVice(d.unhabit)?'+':'-'])}
  if(d.sk)for(const k in d.sk){const r=addSk(c,k,d.sk[k]);if(Math.round(r))out.push([SKN[k],Math.round(r)])}
  if(d.trait&&addTrait(c,d.trait)){const T=TRAITS[d.trait];out.push([`Đặc tính: ${T.n}`,T.c==='r'?'-':'+',T.c])}
  if(d.untrait&&has(c,d.untrait)){removeTrait(c,d.untrait);out.push([`Mất đặc tính: ${TRAITS[d.untrait].n}`,TRAITS[d.untrait].c==='r'?'+':'-'])}
  if(close)out.push(['Thập tử nhất sinh','-']);
  if(bongRa)ghiVi(c,bongRa,out);
  const axs=d.ax?shiftAx(c,d.ax):'';
  if(RECON){const R0=RECON[c.id]=RECON[c.id]||{};out.forEach(([n,v,t])=>{if(typeof v==='number'&&t!=='$'&&t!=='p'){if(n==='Danh vọng gia tộc'||n==='Hưng thịnh'||n==='Ổn định')RECON._clan=RECON._clan||{},RECON._clan[n]=(RECON._clan[n]||0)+v;else R0[n]=(R0[n]||0)+v}})}
  const shown=out.filter(([,v])=>v!==0); /* v6.7.0-d1: hiện đủ mọi dòng cộng trừ, kể cả ±1 */
  if(!shown.length)return axs;
  const fxWho=(FXLEAD&&c.given&&c.id&&c.id!==FXLEAD.id)?`<span class="fxwho" data-who="${c.id}">${esc(c.given)}:</span>`:'';
  return `<span class="fx">${fxWho}${shown.map(([n,v,t])=>{const num=typeof v==='number';const pos=num?v>0:!String(v).startsWith('-');
    const cls=t==='p'?'purple':pos?'up':'down';
    return `<span class="${cls}">${n}${num?' '+(v>0?'+':'')+(t==='$'?money(v):fmt(v)):(v==='+'||v==='-'?'':' '+v)}</span>`}).join('')}</span>`+axs;
}
function fxAll(d){const pr=RECON;RECON=null;try{alive().forEach(p=>fx(p,d))}finally{RECON=pr}return ''} /* d.1.5.82: dòng của cả nhà không hiện, nên không tính là đã hiện */

/* ================= kinh tế ================= */
const atHome=c=>!c.away;
function jobInc(...a){return ENGX.fn.jobInc(...a)}
/* v6.3.4: danh hiệu làm thu nhập các nghề hợp với nó cao hơn */
function titleInc(c){let v=0;traitsOf(c).forEach(t=>{const T=TRAITS[t];if(T&&T.inc&&(!T.incJobs||T.incJobs.includes(c.job)))v+=T.inc});return v}
const offPay=(r,sg)=>Math.round(SALARY[Math.max(0,Math.min(8,r|0))]*(sg===0?0.9:1));
const armyPay=r=>Math.round(ARMY[r][1]*0.7);
/* d.1.5.59 (chủ dự án 27/11): cả nhà đang trên đường thì người đi cùng không làm ra tiền */
const dangDi=c=>!!(S&&S.journey)&&!c.away;
const HOAN_DI=/^(cd_|qs_|qt|tki_|tlb_(?!chan)|vq_|cx_(?!doi)|w63_|rg_|hg_|tq_|qx_|qg_|qa_|qd_|qh_|q_|vuong_|dx_|hv_|v64_|tt_|kinh_|tc_|pm_|dp_|tn_|lut_|dich_|f633_|c631_|noi631_|v62_q_|n633_quan)/;
const incThem=c=>(c.bonus||0)+titleInc(c)+fameInc(c); /* tổng phần trăm cộng thêm của người tự kiếm: thưởng, danh hiệu, danh tiếng */
function income(c){
  if(!inClan(c)||age(c)<16||dangDi(c))return 0;
  if(c.away&&c.away.type==='trade')return 0;
  if(c.away&&['jh','odo','sep'].includes(c.away.type))return 0;
  const moodF=0.85+0.3*c.tam/100;const hung=0.9+S.hung/500;
  const ti=1+titleInc(c);
  if(c.job==='quan')return offPay(c.lv,c.sg); /* d.1.5.48 (chủ dự án 27/11): bổng cố định theo phẩm, chánh tòng; ghế, thông thạo, tước, thưởng không đổi bổng; chỉ lộc ngoài khác */
  if(c.job==='quan_ngu')return c.flags&&c.flags.tuBinh?0:armyPay(c.lv); /* quân bổng cố định theo cấp; d.1.5.131: tù binh không có bổng */
  if(c.job==='chu')return 0;
  /* v6.4.1.5: tá điền ở chi họ: làm ruộng của chi, ruộng chi không đủ thì đi cày thuê; tiền vào quỹ chi */
  if(c.job==='nong'&&inMain(c)){return Math.round(450*noiThu('nong')*(1+c.m/90)*moodF*(S.disaster?0.6:1)*(typeof BUSY!=='undefined'&&BUSY.includes(month())?1.15:0.8)*(1+incThem(c)))} /* d8: tá điền nhà chính làm thuê lấy công */
  if(c.job==='nong'){const H=S.hh[c.hh];const fs=alive().filter(p=>p.hh===c.hh&&p.job==='nong'&&age(p)>=16&&inClan(p)).length||1;
    const own=Math.min((H&&H.land||0)/fs,4+c.m/40);const crop=own*CROPS.lua.y/12*mk('lua')*(0.8+c.m/200);const hire=Math.max(0,1-own/(4+c.m/40))*450*(1+c.m/90);
    return Math.max(0,Math.round((crop+hire)*noiThu('nong')*moodF*(S.disaster?0.6:1)*(1+incThem(c))))}
  const J=JOBS[c.job];if(!J.inc)return 0;
  let v=jobInc(c)*(1+c.m/90)*(1+c.bonus)*moodF*hung*viceWork(c);
  if(c.job==='ngu'&&season()==='dong')v*=0.5;
  if(pieceJob(c))v*=pieceF(c);
  v*=1+fameInc(c);v*=ti;v*=noiThu(c.job);
  return Math.max(0,Math.round(v));
}
const sideIncome=c=>{if(c.job!=='quan'||!inClan(c)||c.away||dangDi(c))return 0;const O0=c.post?window.D.OFFICES[c.post]:null;return Math.round(SALARY[c.lv]*(100-c.liem)/100*2*(O0?O0.side:1)*(rule('thanhliem')?0.5:1))};
const titlePay=()=>alive().reduce((s,p)=>s+TUOC_PAY[p.tuoc||0],0)+(S.royal?300000:0);
const fiefIncome=()=>toIncome();
/* d9.5: làm việc thiện chỉ trích khoảng 10% thu nhập tháng của người đó (trước là 600 đồng cố định, đầu game vượt cả thu nhập) */
const habC=(c,x)=>x==='tuthien'?Math.round(0.1*income(c)):HABITS[x].cost;
function personalSpend(c){
  const a=age(c);if(c.away&&c.away.type!=='trade'&&c.away.type!=='follow'){let t=0;
    /* d.1.5.67 (chủ dự án 29/11: "ở trong doanh trại thì những thói quen tốn tiền lại trở thành không mất tiền"): ăn ở trại lo, thói quen thì vẫn phải trả; chỉ người bị đày, ở đợ không có mà tiêu */
    if(c.away.type==='army'||c.away.type==='jh')c.habits.forEach(x=>t+=habC(c,x)*(isVice(x)?0.3+vlv(c,x)/70:1));
    return {base:0,ranh:0,hoc:0,thoi:t*(1+tsum(c,'spend'))}}
  const h=HH(c.hh)||HH(mainHH());const L=LIFE[h.life];
  let base=(a<6?0.4:a<16?0.6:1)*L[1]*(1+h.home*0.12)*NOI_SONG[noiT()];
  if(c.job==='hau'&&a>=16)base*=0.4;
  let ranh=0,hoc=0,thoi=0;
  if(a>=6&&a<18&&c.school!=='nha'){const lvl=a<10?1:a<14?2:3;const sc=SCHOOL[lvl][c.school];if(sc){hoc=sc.fee*(clanLv()>=4?0.5:1);const o=truongO(c.school,lvl);if(o)hoc+=o.tro;if(sc.chore)base*=0.6}}
  if(a>=6){const F=FOCUS[c.focus]||FOCUS.nghi;ranh=F.cost>0?F.cost:0}
  c.habits.forEach(x=>thoi+=habC(c,x)*(isVice(x)?0.3+vlv(c,x)/70:1));
  const sp=1+tsum(c,'spend');
  return {base:base*sp,ranh:ranh>0?ranh*sp:ranh,hoc,thoi:thoi*sp};
}
function hhExpense(id){
  const h=HH(id);const mem=alive().filter(p=>p.hh===id);
  const parts={sinh:0,nha:homeUp(h.home)+gnTien(h.home),ranh:0,hoc:0,thoi:0};
  mem.forEach(p=>{const s=personalSpend(p);parts.sinh+=s.base;parts.ranh+=s.ranh;parts.hoc+=s.hoc;parts.thoi+=s.thoi});
  const total=(parts.sinh+parts.nha+parts.ranh+parts.hoc+parts.thoi)*hhFactor(id);
  return {total:Math.round(total),parts};
}
function expenses(){
  const parts={sinh:0,nha:0,ranh:0,hoc:0,thoi:0,ruong:0,kd:0};let total=0;
  for(const id in S.hh){if(!alive().some(p=>p.hh===id))continue;const e=hhExpense(id);total+=e.total;for(const k in e.parts)parts[k]+=e.parts[k]}
  parts.ruong=S.farm.hired*450;total+=parts.ruong;
  return {total:Math.round(total),parts};
}
function totalIncome(){
  let v=alive().reduce((a,p)=>a+income(p)+sideIncome(p),0)+titlePay()+fiefIncome();
  if(S.rules.includes('nghia'))v*=0.98;
  return Math.round(v);
}

/* ================= thị trường ================= */
const mk=g=>S.mk[g]||1;
function marketTick(){
  for(const g in GOODS){let v=S.mk[g]||1;v+= (1-v)*0.08+(Math.random()-0.5)*0.12;
    if(S.war&&['sat','lua','muoi'].includes(g))v+=0.02;
    if(S.epi&&g==='duoc')v+=0.05;
    if(S.disaster&&['lua','ngo'].includes(g))v+=0.03;
    S.mk[g]=clamp(v,0.45,2.6)}
}
const REG=()=>REGIONS[S.region||'trung'];
const regP=(g,r)=>(r||!S||!S.w||!S.loc||!PROV[S.loc.p])?(REGIONS[r||(S&&S.region)||'trung'].p[g]||1):locP(S.loc.p,g);
const rule=k=>S.rules.includes(k);
const priceOf=g=>Math.round(GOODS[g].p*mk(g)*regP(g));

/* ================= nhật ký ================= */
/* d.1.5.73: mô tả người quen lúc mới gặp thường kèm cảnh ("vừa trở về, mang quà"); từ hộp sau chỉ giữ cụm đầu làm danh xưng, khỏi lặp cảnh cũ suốt đời */
function gonNghe(){const L=S.np&&S.np.l;if(!L)return;for(const k in L){const n=L[k];if(n.nghe&&n.nghe.indexOf(', ')>=6&&!n.ngheDay){n.ngheDay=n.nghe;n.nghe=n.nghe.slice(0,n.nghe.indexOf(', '))}}}
function log(m,c){if(DRY)return;S.log.unshift({t:dateStr(S.t),m:strip(m),c:c||''});if(S.log.length>250)S.log.length=250}

/* ================= hàng đợi, lên lịch ================= */
function enqueue(kind,cid,data,front){const it=Object.assign({kind,cid},data||{});front?S.queue.unshift(it):S.queue.push(it)}
/* d9.12.67: việc hẹn có NPC (data.npc) chưa đủ tuổi thì lùi tới khi đủ tuổi; mọi đường hẹn (G.later, G.tie.later, later trong gói sự kiện) đều qua đây. Chuỗi trẻ np_tre_* được ra khi còn nhỏ; mc_2 cần 13 tuổi, còn lại 18 */
const KIDMIN={mc_2:13};
/* d.1.5.102: hẹn từ 13 tháng trở lên (theo ý người viết, trước khi lùi vì tuổi NPC) mang dấu dai, người giữ mất thì truyền cho con cháu như chuỗi dài */
function later(c,ev,months,data){const dai=months>=13;if(data&&data.npc&&S.np&&S.np.l&&S.np.l[data.npc]&&!/^np_tre_/.test(ev)){const nn=S.np.l[data.npc];if(nn.born!=null){const a=Math.floor((S.t-nn.born)/12),need=KIDMIN[ev]||18;if(a<need)months=Math.max(months,(need-a)*12+R(0,12))}}S.sched.push(Object.assign({t:S.t+Math.max(1,months),cid:c.id,ev,data:data||{}},dai?{dai:1}:{}));if(c.flags&&EVMAP&&EVMAP[ev]&&EVMAP[ev].arc===1)c.flags.chainUntil=Math.max(c.flags.chainUntil||0,S.t+Math.max(1,months)+6)}
/* ================= khởi tạo ================= */
function newGame(o){
  S={t:0,money:0,fame:0,hung:25,on:60,royal:0,people:[],head:null,queue:[],sched:[],cool:{},log:[],won:{},over:false,lastNet:null,
    epi:false,epiRisk:0,war:null,recruit:0,disaster:null,tierSeen:0,hh:{h0:{home:0,life:1,name:'Nhà chính'}},
    farm:{own:0,rent:0,fief:0,hired:0,alloc:{lua:0},store:false,unlock:['lua','ngo','dau','bong','che','mia']},mk:{},kho:{},biz:[],trips:[],cand:[],candT:-1,rules:[],surname:o.surname,region:o.region||'trung',ruleT:-99,ver:6.2,slot:o.slot||1,poem:o.poem??null,origin:o.origin||null,kyT:{},opt:{preview:false},ver:6.3};
  S.dyn=mkDyn(0,true);
  (REGIONS[S.region].unlock||[]).forEach(k=>{if(!S.farm.unlock.includes(k))S.farm.unlock.push(k)});
  for(const g in GOODS)S.mk[g]=0.9+Math.random()*0.2;
  const h=mkPerson({g:o.g,surname:o.surname,given:o.given,age:18,gn:o.gn,tg:o.tg,hh:'h0',traits:false});
  STATS.forEach(([k])=>h[k]=o.stats[k]);h.cap.suc=Math.max(h.suc,R(85,100));h.duyen=o.duyen;h.traits=o.traits.slice();h.nat0=null;ensureNat(h,true);rollHealthTitle(h);
  h.focus='nghi';h.job=o.job;
  ensurePersona(h);const OR=ORIGINS[o.origin];if(OR){for(const k in OR.ax||{})h.sub[k]=clamp(h.sub[k]+OR.ax[k],0,100);harmonize(h.sub);h.nat=Object.assign({},h.sub);for(const k in OR.sk||{})h.sk[k]=clamp(h.sk[k]+OR.sk[k],0,100)}
  STATS.forEach(([k])=>h.ms[k]=MS.filter(t=>h[k]>=t));
  S.people.push(h);S.head=h.id;sel=h.id;
  /* v6.7.0-d1: khởi đầu có thể mang sẵn thói quen tốt rẻ tiền, đôi khi một tật xấu nhẹ, và một đặc tính tốt */
  if(chance(0.55)){const k=pick(['chay','chay','chim','dacsu']);if(!h.habits.includes(k))h.habits.push(k)}
  if(chance(0.2)){const v=pick(['ruou','bac','donhau']);if(!h.habits.includes(v)){h.habits.push(v);h.vlv=h.vlv||{};h.vlv[v]=R(15,30);h.vt=h.vt||{};h.vt[v]=0}}
  if(chance(0.4)){const pool=Object.keys(TRAITS).filter(k=>!TRAITS[k].gene&&!TRAITS[k].ax&&!TRAITS[k].ct&&!TRAITS[k].tm&&!TRAITS[k].than&&TRAITS[k].c==='g');if(pool.length)addTrait(h,pick(pool))}
  // của khởi nghiệp tương đương 1 mẫu ruộng
  if(o.job==='nong'){S.money=600}
  else if(o.job==='ngu'){S.money=1500}
  else if(o.job==='chan'){S.money=2500}
  else S.money=6000+600;
  if(o.job==='hau')S.money=8600;
  ensureEcon();h.kidW=R(45,90);w_ensure(S);worldInit();gbApply(o.gb);
  log(`${nameOf(h)} mười tám tuổi, xuất thân ${OR?OR.n.toLowerCase():'bình dân'}, dựng lều tranh ở ${locName()}, ${REGIONS[S.region].n}, lập nghiệp, làm ${JOBS[o.job].lv[0].n.toLowerCase()}. Của khởi nghiệp: ${JOBS[o.job].gift}.`,'gd');
}

/* ================= vòng tháng ================= */
function advance(){
  if(!alive().length){if(!S.over&&!DRY&&!modalOpen()&&!S.queue.length)gameOver();return} /* d.1.5.133: không còn ai mà hộp tang cuối đã mất thì vẫn khép ván, không đứng im */
  {const h=head();if((!h||h.dead!=null)&&!DRY&&!modalOpen()&&!S.queue.some(q=>q.kind==='heir'||q.kind==='death')&&alive().some(inClan)){S.lastHead=S.lastHead||S.head;enqueue('heir',alive().find(inClan).id,null,true);return}} /* gia chủ đã mất mà chưa chọn người kế */
  S.t++;const mo=month();
  marketTick();
  for(const c of alive()){
    const a=age(c);
    if((S.t-c.born)%12===0){onBirthday(c,a);if(!inClan(c))continue}
    monthlyPerson(c,a);
    if(inClan(c))checkMilestones(c,a);
  }
  // kinh tế
  econMonth();habitBroke();
  if(S.money<0){alive().forEach(p=>{addStat(p,'tam',S.money<-mm(3)?-2:-1);if(S.money<-mm(6))addStat(p,'suc',-0.3)});if(S.money<-mm(3))cf(-1,'Nợ nần quá '+money(mm(3)));S.on=clamp(S.on-0.5,0,100);if(mo%3===1&&(S.debtLogT||-99)<=S.t-12){S.debtLogT=S.t;log('Gia cảnh nợ nần, cả nhà lo âu. Hãy giảm mức sống hoặc bớt chi tiêu.','hi')}}
  // nợ quá sức: xử ở v62Month (debtTick)
  // danh vọng cá nhân thấm vào gia tộc
  if(mo===1){S.fwPrev=S.fw||{};S.fw={}}
  alive().forEach(p=>{if(p.fame>0)cf(p.fame*0.002,'Danh vọng thành viên thấm dần');else if(p.fame<0)cf(p.fame*0.01,'Thành viên có tiếng xấu');const nf=tsum(p,'fame');if(nf)p.fame+=nf/12});
  if(S.rules.includes('nghia'))cf(0.4,'Gia quy Trọng nghĩa');
  if(rule('trongthuong'))cf(-0.15,'Trọng thương bị kẻ sĩ chê');
  clanDrift();
  pregnancy();
  world(mo);
  officeTick();
  fiefSync();
  qtMonth(mo);relTick();fixMonth();
  /* v6.4.1.3: gia quy, thư nhà, nhắc lập gia quy */
  if(mo===1){vioTick();if(head()&&!S.noRuleRemind&&S.rules.length<ruleSlots()&&!((S.ruleT||-99)+12>S.t))enqueue('ruleRemind',S.head)}
  if(mo===12&&head()&&letterDue())enqueue('letter',S.head);
  alive().forEach(c=>{const h=c.flags&&c.flags.hauBo;if(h&&!h.q&&S.t>=h.t&&inClan(c)&&!c.away){h.q=1;enqueue('haubo',c.id)}});
  // kỳ thi: v6.4.1.2 ba năm một khoa. Thi Hương tháng Tám năm thứ nhất, thi Hội tháng Hai và thi Đình tháng Ba năm sau
  const ey=Math.floor(S.t/12)%3;
  /* v6.4.1.7: khoa thi ân điển: thi Hương ngay năm ấy, thi Hội và thi Đình năm sau */
  const ak=S.anK?S.anK.y:-9,yy=Math.floor(S.t/12);
  const stage=mo===8&&(ey===0||ak===yy)?0:mo===2&&(ey===1||ak===yy-1)?1:mo===3&&(ey===1||ak===yy-1)?2:-1;
  /* d.1.5.68 (chủ dự án 28/11: "có sự kiện mua mẩu giấy bài thi nhưng lại xuất hiện sau khi thi xong … nên xảy ra trước sát lúc thi cử"): chuyện trước trường thi xếp ngay trước vòng một của đúng kỳ ấy */
  if(stage>=0)alive().forEach(c=>{if(c.exam&&(OFFJ.includes(c.job)||!!c.seat)){c.exam=null;return}if(c.exam&&c.exam.stage===stage&&!c.away){
    if(age(c)>=16&&chance(0.28)){const L=THI_TRUOC.filter(id=>EVMAP[id]&&(c.seen[id]||-1e9)<=S.t-72);if(L.length){const id=pick(L);c.seen[id]=S.t;enqueue('ev',c.id,{ev:id})}}
    enqueue('exam',c.id,{stage})}});
  if(mo===9)alive().forEach(c=>{if(c.vexam&&['quan','quan_ngu','vua'].includes(c.job)){c.vexam=null;return}if(c.vexam&&!c.away)enqueue('vexam',c.id,{})});
  // việc đã hẹn
  thuongXaTick();
  if(ENGX.fn.dtMonth)ENGX.fn.dtMonth();
  if(ENGX.fn.congMonth)ENGX.fn.congMonth();
  const due=S.sched.filter(s=>s.t<=S.t);S.sched=S.sched.filter(s=>s.t>S.t);
  due.forEach(s=>{const c=P(s.cid);if(!c||!inClan(c))return;if(s.data&&s.data.seatChk&&c.seat!==s.data.seatChk)return; /* d.1.5.96 (Tin 33): việc hẹn của một ghế quan bỏ nếu người ấy đã đổi ghế hoặc thôi chức */const E0=EVMAP[s.ev];if(E0&&E0.job&&!(s.data&&s.data._force)&&!jobMatch(E0,c))return; /* d9.12.68: việc hẹn có điều kiện nghề thì kiểm lại lúc tới hạn: người đã nghỉ hưu, mất chức, đổi nghề không còn gặp việc của nghề cũ */
  /* d.1.5.116 (Tin 70, save họ Đồng: Thiên Quảng đã cưới qua bà mối, bốn tháng sau bước hẹn của chuyện tình cũ vẫn ra, "đi hỏi cưới" trừ tiền mà không cưới ai): việc hẹn tới hạn phải còn đúng điều kiện c của sự kiện (còn độc thân, còn cờ cốt truyện…); không còn thì bỏ */
  if(E0&&typeof E0.c==="function"&&!(s.data&&s.data._force)){let ok=true;try{ok=!!E0.c(c,s.data||{})}catch(e){ok=true}if(!ok)return}
  if((c.busyUntil||0)>S.t&&!(E0&&E0.fixed)&&(s.def||0)<6){S.sched.push(Object.assign({},s,{t:c.busyUntil+1,def:(s.def||0)+1}));return}enqueue('ev',c.id,{ev:s.ev,data:s.data})});
  // đi buôn về
  S.trips=S.trips.filter(tr=>{if(S.t<tr.until)return true;const c=tr.cid?P(tr.cid):null;if(c){if(c.away&&c.away.type==='trade')c.away=null;if(!inClan(c))return false}enqueue('trade',c?c.id:S.head,{trip:tr});return false});
  // sự kiện đời thường: thường xuyên. Kỳ ngộ: hiếm, theo cơ duyên
  /* v6.4.1.2: nhà đông thì mỗi người ít gặp chuyện hơn, và cả nhà mỗi năm chỉ có chừng ấy hộp sự kiện đời thường (kỳ ngộ không tính) */
  const yr0=Math.floor(S.t/12);if(!S.evY||S.evY.y!==yr0)S.evY={y:yr0,n:0};
  const nHome=home().length;const crowd=Math.sqrt(15/Math.max(15,nHome));const evCap=Math.round(12+Math.min(12,nHome*0.3));
  const NH=ENGX.fn.nhipThang?ENGX.fn.nhipThang():null; /* d.1.5.124 (Tin 75): bộ máy điều nhịp (engine-nhip.js): yên quá thì tăng, dồn dập thì cho nghỉ */
  for(const p of alive()){
    const a=age(p);const baby=a<5;if(baby&&S.t-p.born<2)continue;if(p.away&&['trade','odo','sep','luuday'].includes(p.away.type))continue;if((p.busyUntil||0)>S.t)continue;
    let pr=(baby?0.052:0.075+p.duyen/100*0.05)*crowd*(a>=16?1.1:1); /* d9.12.63: bù phần sự kiện không ghi tuổi đã bị chặn với người dưới 16 */if(a<16&&!baby)pr*=0.55;if(isHead(p))pr*=1.3;if(p.away&&p.away.type!=='army')pr*=1.3;
    if(S.evY.n>=evCap)pr*=isHead(p)?0.3:0;
    if(NH){pr*=NH.mul;if(NH.mo&&isHead(p))pr=Math.max(pr,0.5)}
    if(chance(pr)){const ev=pickEvent(p,false,baby);if(ev){enqueue('ev',p.id,ev);S.evY.n++}}
    if(baby)continue;
    let pk=(0.006+p.duyen/100*0.014)*(a<16?0.5:1)*(p.focus==='du'?1.6:1)*(isHead(p)?1.2:1)*0.85; /* d9.12.63: chủ dự án 24/11 báo kỳ ngộ ra liên tục, sự kiện thường ít hơn: số kỳ ngộ đủ điều kiện tăng nhiều (thêm hơn 60 cái) nên cùng một xác suất bốc lại ra nhiều hơn; hạ 15% (đo: 0,7 xuống còn khoảng 64 kỳ ngộ mỗi 60 năm, bản main 108, nên chọn 0,85) */
    if(NH)pk*=NH.ky;
    if(chance(pk)){const ev=pickEvent(p,true);if(ev)enqueue('ev',p.id,ev)}
  }
  viceTick();
  personaTick();
  v61Month();
  v62Month();
  // tước vị: kỳ ngộ cực hiếm, chỉ tăng nhờ cơ duyên gia tộc
  const fl=famLuck();if(!((S.kyT&&S.kyT.tuoc_ky_ngo)>S.t)&&chance(0.0001*(1+Math.max(0,fl-50)/8))){const cand=alive().filter(p=>age(p)>=20&&!p.away);if(cand.length){enqueue('ev',pick(cand).id,{ev:'tuoc_ky_ngo'});{const te=EVMAP.tuoc_ky_ngo;if(te)kyMark(te)}}} /* d.1.5.35: ghi chu kỳ 100 đến 1000 năm ngay khi xếp hàng (save năm 47: kỳ ngộ ngàn năm ra hai lần trong 5 năm vì việc xếp hàng thẳng không qua commitEv nên không ghi kyT) */
  // quan lại
  alive().forEach(c=>{if(c.job==='quan'&&!c.away&&chance((100-c.liem)/100*0.006*(1+c.lv*0.1)))enqueue('ev',c.id,{ev:'q_hactoi'})});
  // thăng tiến khi đủ điều kiện
  /* v6.4.1.2: một họ quá nhiều người làm quan thì triều đình nghi bè đảng, thăng chậm hơn */
  const bdF=1/(1+0.2*Math.max(0,clanQuan()-3))*kingPromoF(); /* v6.4.1.7: minh quân thăng chức công bằng hơn, hôn quân, bạo quân thì chậm */
  alive().forEach(c=>{if(c.job==='quan')return; /* d.1.5.88: quan văn thăng ở kỳ khảo công (engine-qt.js) */if(age(c)>=16&&(c.job==='quan_ngu'?!!c.away:(!c.away||c.job==='hiep'&&c.away.type==='jh'))&&canPromote(c)&&chance(c.job==='quan_ngu'?(c.merit>=ARMY[c.lv+1][2]*1.5?0.16:0.08)*bdF:0.05*bdF))enqueue('promo',c.id)});
  // nghỉ hưu
  /* d.1.5.67 (chủ dự án 29/11: "hộp nghỉ hưu hiện quá nhiều, chỉ hiện khi sức khỏe giảm về dưới 10"): không còn hộp theo tuổi; hỏi một lần khi sức xuống dưới 10. Muốn nghỉ sớm thì bấm nút Nghỉ hưu ở trang Việc và tiền. */
  alive().forEach(c=>{if(!JOBS[c.job]||['none','huu','noi','vua'].includes(c.job)||age(c)<16||c.suc>=10||c.flags.hoiHuu||c.flags.noRetireUntil>S.t)return;c.flags.hoiHuu=1;enqueue(age(c)<50?'sick':'retire',c.id)});
  // ứng viên làm thuê làm mới mỗi quý
  if(S.t-S.candT>=3){S.cand=[0,1,2,3].map(()=>mkStaff());S.candT=S.t}
  // gia thế
  const ti=tierIdx();if(ti>S.tierSeen){S.tierSeen=ti;log(`Gia tộc ${S.surname} được người đời xếp vào hàng ${TIERS[ti][0]}. Ăn ở, giao thiệp theo nếp mới cũng tốn hơn trước.`,'gd');S.hung=clamp(S.hung+4,0,100)}
  if(S.t%12===0||(!DRY&&Date.now()-LUUT>20000))save(); /* d.1.5.137 (Tin 82: trình duyệt chết là mất tới mười một tháng): ngoài đầu năm, đang chạy thì cứ khoảng 20 giây lưu một lần */
}
function clanDrift(){
  const a=alive();if(!a.length)return;
  const h=head();
  let hungT=10+Math.min(30,a.length*2.5)+tierIdx()*6+clanTuoc()*4+a.filter(p=>['quan','nguy'].includes(p.job)).length*4+(S.lastNet>0?5:-8);
  let onT=50+(h?(h.eq-50)/4:0)+(a.reduce((s,p)=>s+p.tam,0)/a.length-50)/3+a.reduce((s,p)=>s+tsum(p,'on'),0)
    +(S.rules.includes('nghiem')?8:0)+(rule('tohuan')?6:0)+(rule('truongau')?4:0)+(rule('camngoai')?3:0)+(rule('kinhto')?2:0)+(rule('nghiadien')?4:0)-(rule('khoandung')?2:0)+(S.tuduong?3:0)+(S.rules.includes('cambac')?4:0)-(rule('thuongvo')?3:0)-(rule('thetap')?2:0)+(S.rules.includes('hoathuan')?4:0)+(rule('hieudao')?3:0)+(rule('dichton')?4:0)+(offHolder('tudu')?3+offV('tudu')/10:0)-(S.money<0?12:0)-a.filter(p=>p.fame<0).length*3;
  S.hung=clamp(S.hung+(clamp(hungT,0,100)-S.hung)*0.03,0,100);
  S.on=clamp(S.on+(clamp(onT,0,100)-S.on)*0.04,0,100);
}
const JH_G={vo:78,tri:16,eq:5}; /* mức tăng mỗi năm khi đi giang hồ, trước hệ số tư chất và giảm dần */
function monthlyPerson(c,a){
  if(c.ill&&ENGX.fn.illTick)ENGX.fn.illTick(c,a); /* d9.12: bệnh tật thật (engine-ill.js) */
  if(a<1)return;
  if(S.gb&&S.gb.length&&!c.gbA)gbBonus(c);
  if(!c.nat0)ensureNat(c);
  if(a<18)natGrowth(c,a);
  if(c.job==='nong')c.lv=farmerLv();
  const F=a>=6?FOCUS[c.focus]:FOCUS.nghi;
  const love=a>=6&&!c.away&&!c.brk&&c.focus===prefFocus(c);c._love=love?1:0;
  const away=c.away&&!['trade','army'].includes(c.away.type); /* v6.4.1.5: người ở doanh trại vẫn rèn luyện, học hành */
  const moodF=0.6+0.6*c.tam/100;const kidm=a<16?1.3:1;
  const tg=tsum2(c,'grow');const all=tsum(c,'growAll');
  const grow=(k,perYear)=>{perYear=(perYear||0)+(perYear?ruleGrow(c,k):0);if(!perYear)return;const cap=capOf(c,k);if(c[k]>=cap)return;const dim=growDim(c,k,cap);
    const tb=inClan(c)&&a<30?((k==='vo'&&thanHas('vothan'))?0.15:(k==='mi'&&thanHas('camthanh'))?0.1:0):0;const tmB=(()=>{const T=tmOf(c);return T&&(T.tm==='kytai'||(THAN[T.tm]&&THAN[T.tm].sk===k))?0.5:0})();
    const gene=0.5+pot(c,k)/100;addStat(c,k,perYear/12*dim*moodF*kidm*gene*potSpeed(c,k)*(0.7+axv(c,'cc')/170)*(1)*(1+(tg[k]||0)+all+tb+tmB+(k==='vo'&&rule('thuongvo')?0.15:0)+(k==='vo'&&c.flags.armyTrain?(S.war?1.2:0.6):0)+(k==='vo'&&c.flags.bk&&c.flags.bk.kiem?0.25:0)))};
  if(a>=4&&!away){for(const k in F.g)grow(k,F.g[k]*(love?1.2:1))}
  /* d9.9 (chủ dự án 23/11: người đi giang hồ không tự tăng chỉ số): đi giang hồ tăng võ lực, trí tuệ và EQ theo thời gian, KHÔNG tăng mị lực; võ từ 80 lên 120 mất khoảng 5 đến 10 năm tùy tư chất (gồm cả thời gian đột phá mốc 100 và 120). Dùng chung hàm grow nên theo tư chất, tâm trạng, giảm dần khi gần trần. */
  if(c.job==='hiep'&&c.away&&c.away.type==='jh'&&a>=16){for(const k in JH_G)grow(k,JH_G[k])}
  /* d9.11: nhập phái thật, có lợi (rèn võ theo bậc và sức phái, bổng) và có bổn phận (nợ nhiệm vụ lâu thì bị hạ bậc) */
  if(c.job==='hiep'&&c.flags.gh>=1&&c.flags.ghs&&c.flags.ghs!=='none'&&a>=16){const sc=((S.wr&&S.wr.sects)||[]).find(x=>x.id===c.flags.ghs);if(sc){if(c.away&&c.away.type==='jh')grow('vo',9*c.flags.gh*((sc.pow||50)/50));if(S.t%12===0){if((c.flags.ghDue||0)>=3){c.flags.ghDue=0;c.flags.gh=Math.max(1,c.flags.gh-1);log(`${nameOf(c)} bỏ bê nhiệm vụ phái nhiều lần, bị hạ một bậc trong ${sc.n}.`)}else if(c.flags.ghDue>0&&chance(0.4))c.flags.ghDue--}}}
  if(a>=6&&a<18&&c.school!=='nha'&&!away){const lvl=a<10?1:a<14?2:3;const sc=SCHOOL[lvl][c.school];
    if(sc){const teach=(1+Math.min(0.5,home().reduce((s,p)=>s+(age(p)>=16&&!p.away?tsum(p,'teach'):0),0)))*(home().some(p=>['su'].includes(p.job)&&age(p)>=16||p.job==='chu'&&S.biz.find(b=>b.id===p.biz&&b.type==='truong'))?1.3:1)*(S.rules.includes('hieuhoc')?1.15:1)*(thanHas('thanhnhan')?1.15:1)*(inMain(c)&&offHolder('giaothu')?1.1+offV('giaothu')/200:1);
      for(const k in sc.g)grow(k,sc.g[k]*teach);for(const j in (sc.pre||{}))c.pre[j]=(c.pre[j]||0)+sc.pre[j]/12}}
  if(S.rules.includes('hoathuan'))grow('eq',1);
  c.habits.forEach(h=>{const H=HABITS[h];if(!H)return;const f=H.vice?vlv(c,h)/50:1;if(H.tri)grow('tri',H.tri);if(H.eq)grow('eq',H.eq);if(H.fame)c.fame+=H.fame*f;if(H.hp)addStat(c,'suc',H.hp*f)});
  if(F.fame&&chance(F.fame*(love?1.2:1)/12))c.fame++;
  if(has(c,'thamlam')&&c.job==='quan'&&!rule('thanhliem'))c.liem=Math.max(0,c.liem-0.04);
  if(rule('thanhliem')&&c.job==='quan')c.liem=Math.min(100,c.liem+0.05);
  // sức khỏe
  let hp=(a>=c.decl?0.4:0.7)+(c.flags.bk&&c.flags.bk.noi?0.15:0)+(F.hp||0)+(c.vo>=80?0.2:0)+tsum(c,'hp')-(HH(c.hh)&&HH(c.hh).life===0?0.4:0);
  if(G.dt)hp+=G.dt.hpThem(c); /* d.1.5.65: quân y, nghỉ giữa trận, lui về dưỡng thương */
  addStat(c,'suc',hp);if(c.suc>c.cap.suc)c.suc=c.cap.suc;
  // tâm trạng
  const tgt=moodTarget(c,a);c.tam=clamp(c.tam+(tgt-c.tam)*0.12+(Math.random()-0.5)*3,0,100);
  // thông thạo
  if(a>=16&&!['none','vua','huu','quan_ngu'].includes(c.job)&&!(c.away&&c.away.type==='trade')){const J=JOBS[c.job];
    let yr=1.4+(c[J.st]>=80?0.5:0)+(c.tam>=70?0.3:0)+(F.mm||0)*(love?1.2:1)+tsum(c,'mm');
    traitsOf(c).forEach(t=>{const T=TRAITS[t];if(T.mmJobs&&T.mm&&!T.mmJobs.includes(c.job))yr-=T.mm});
    if(['tho','tho_ren','y','nghe','chan','nguy'].includes(c.job))yr+=(skv(c,'ky')-40)/80;
    if(c.job==='chu')yr*=0.4; /* v6.4.1.2: làm chủ thì thông thạo nghề gốc vẫn lên, nhưng chậm */
    c.m=Math.min(120,c.m+Math.max(0.2,yr*viceWork(c))/12)}
  // quân ngũ: rủi ro tử trận
  if(c.job==='quan_ngu'&&!c.away&&inClan(c)&&a>=16&&!(c.flags.oNha&&(c.flags.hamNhan||G.cong&&!G.cong.chienSu()))){c.away={type:'army'};log(`${nameOf(c)} được gọi về doanh trại.`)} /* d.1.5.66: được ban nhà và chọn về ở thì thời bình ở nhà */
  /* d9.6: bỏ ép chiến công theo cấp (chủ dự án 22/11): mọi lính bắt đầu từ 0, chiến công chỉ do lập công mà có */
  if(c.job==='quan_ngu'&&c.away&&c.flags.tuBinh){} /* d.1.5.131: tù binh do world-tubinh.js lo mỗi tháng */
  else if(c.job==='quan_ngu'&&c.away){const risk=(S.war?0.0028:0.0006)*(thanHas('vothan')?0.7:1)*(1.6-(c.vo+c.suc)/200)*(1-c.duyen/250)*(1-Math.min(0.25,c.lv*0.04));if(chance(risk)){if(S.war&&window.BN_TB&&window.BN_TB.bat(c))return; /* d.1.5.131: 40 phần trăm lần tử trận lúc chiến sự thành bị bắt sống */const tt=Math.round(ARMY[c.lv][1]*10);S.money+=tt;cf(1+c.lv,'Con em tử trận vì nước');log(`Triều đình gửi ${money(tt)} tiền tuất về nhà ${nameOf(c)}.`);die(c,S.war?'tử trận nơi sa trường':'tử nạn trong quân');return}
    {const alert=!S.war&&S.w&&S.w.ph&&Object.values(S.w.ph).some(v=>v>=2);
     const vm=clamp((c.vo-20)/45,0.5,1.8),rk=1+c.lv*0.12;
     const hit=S.war?chance(0.18)?R(3,9):0:alert?chance(0.14)?R(2,5):0:chance(0.12)?R(1,4):0;
     if(hit){c.merit+=hit*vm*rk*(0.75+Math.min(c.tri,100)/400)*(1+tsum(c,'merit')+(rule('thuongvo')?0.2:0))*(c.lv>=3&&c.flags.qtam!=null?1+(c.flags.qtam-50)/250:1);if(S.war)c.flags.thuongDot=S.t;meritFold(c)}}}
  // giang hồ
  if(c.job==='hiep'&&c.away){if(G.gh)G.gh.tien(c);else c.purse-=Math.round(LIFE[1][1]*1.5); /* d.1.5.84: bổng theo chức và sức phái, tiền kiếm theo võ và tiếng, chỗ ở (engine-gh.js) */
    if(chance(0.0015*(1.5-c.vo/150)*(c.flags.bk&&c.flags.bk.khinh?0.6:1))){die(c,'bỏ mạng nơi giang hồ');return}
    if(c.purse<0&&!(G.gh&&G.gh.cao(c))&&S.t-(c.flags.tuiRong||-99)>=18&&chance(0.2)){c.flags.tuiRong=S.t;enqueue('ev',c.id,{ev:'jh_het_tien'})}} /* d.1.5.73: đo một người đi giang hồ gặp lại gần như mỗi năm */
  if(c.suc<=0){if(lone(c))c.suc=1;else die(c,'kiệt sức qua đời')}
}
function moodTarget(c,a){
  const h=HH(c.hh)||HH(mainHH());const L=LIFE[h.life];
  let t=52+L[2]+(h.life-EXPECT[tierIdx()])*3+HOMES[h.home].tam;
  const doanh=!!(G.dt&&G.dt.linh(c)); /* d.1.5.65: người ở doanh trại không tính theo nhà và mức sống ở quê */
  if(doanh)t=G.dt.tamNen(c)+JOBS[c.job].stress;
  if(c.flags&&c.flags.tuBinh)t-=18; /* d.1.5.131: trong ngục giặc */
  if(a>=6)t+=FOCUS[c.focus].tam;
  if(c._love)t+=3;
  if(married(c))t+=5;if(kidsOf(c).some(k=>inClan(k)))t+=3;
  if(a>=16)t-=JOBS[c.job].stress;
  if(a>=18&&c.job==='none')t-=6;
  if(S.money<0)t-=15;
  t+=(c.eq-50)/12;if(c.suc<40)t-=10;
  c.habits.forEach(x=>t+=HABITS[x].tam||0);
  t+=tsum(c,'tam');
  if(c.flags.griefUntil>S.t)t-=15;
  {const ch=c.flags.cheer;if(ch){if(ch.until>S.t)t+=ch.v*(ch.until-S.t)/ch.dur;else delete c.flags.cheer}}
  if(home().some(p=>p.job==='nghe'))t+=3;
  t+=(S.on-50)/10;
  if(S.rules.includes('tietkiem'))t-=3;if(S.rules.includes('nghiem'))t-=2;if(rule('tuquyet'))t+=4;
  if(rule('dichton')&&!c.inLaw&&c.parents.length&&siblingRank(c)>0)t-=3;
  t+=relMood(c);
  if(a>=18&&inMain(c)&&!isHead(c)&&income(c)>0){const g=GOP.find(x=>x[0]===S.gop);if(g)t+=g[2]} /* d.1.5.31 (chủ dự án 25/11): trừ tâm trạng vì góp quỹ chỉ từ 18 tuổi, ở nhà chính, không phải gia chủ */
  if((c.anbam||0)>4)t-=4;
  if(c.job==='noi'&&(c.tri>=70||axv(c,'tv')>=65))t-=5;
  return clamp(t,0,100);
}
/* v6.3.5: dung nhan bẩm sinh không tự phai, chỉ ngoại cảnh đặc biệt (thương tật, bệnh nặng) mới làm giảm vài điểm */
/* v6.7.0-d5: nhan sắc phai theo tuổi: từ 38 tuổi mị lực giảm dần (nhanh hơn sau 50 và 60), người có nét đẹp bẩm sinh phai chậm hơn; danh hiệu mị lực mất theo */
const miLoss=a=>a<38?0:0.6*(Math.min(a,49)-37)+(a>=50?1.2*(Math.min(a,59)-49):0)+(a>=60?1.8*(a-59):0);
function miAging(c,a){if(a<38||c.dead!=null)return;const d=a>=60?1.8:a>=50?1.2:0.6;const slow=traitsOf(c).some(t=>TRAITS[t]&&TRAITS[t].look)?0.6:1;c.mi=Math.max(20,c.mi-d*slow);
  if(c.ct&&c.ct.mi!=null&&c.ct.mi>=0){let r=c.ct.mi;while(r>=0&&c.mi<STITLE.mi[r][0]-12)r--;if(r!==c.ct.mi){for(let j=0;j<STITLE.mi.length;j++)removeTrait(c,'ct_mi_'+j);if(r>=0){addTrait(c,'ct_mi_'+r);c.ct.mi=r}else delete c.ct.mi}}}
function lookFix(c){if(age(c)<18||age(c)>=38||!c.gn)return;const m=innateMap(c).mi;if(m&&m.min>=80&&c.mi<m.min-12)c.mi=m.min-6}
/* v6.7.0-d2: danh hiệu sức khỏe là bẩm sinh, hiếm dần theo bậc. Không rèn lên được, không qua sự kiện. Tác dụng (sống lâu hơn, ít ốm, hồi sức nhanh) nằm trong CTFX.suc */
const HP_TITLE_P=[0.07,0.03,0.012,0.005,0.002,0.0008,0.0003,0.0001];
function rollHealthTitle(c){c.ct=c.ct||{};c.ttl=c.ttl||{};
  if(c.ct.suc==null){let g=-1;for(let i=HP_TITLE_P.length-1;i>=0;i--)if(chance(HP_TITLE_P[i])){g=i;break}if(g<0)return;c.ct.suc=g;c.ttl.suc=g}
  const t='ct_suc_'+c.ct.suc;if(TRAITS[t]&&!c.traits.includes(t))c.traits.push(t)}
/* d.1.5.67 (chủ dự án 29/11: "người có công việc, tùy theo mức nặng nhọc về trí hay võ mà tăng tốc độ giảm tuổi thọ, nhưng người võ lực cao cường sẽ già chậm hơn người khác, các danh hiệu giảm tốc độ giảm tuổi thọ thì … già chậm hơn bao nhiêu phần trăm … tuổi thọ trung bình phải ở ngưỡng 60 tuổi").
   Mỗi năm từ tuổi bắt đầu suy (ẩn), trần sức khỏe giảm = mức nền theo tuổi x (1 + độ nặng của nghề) x (1 - phần võ lực giữ được) x các phần trăm của danh hiệu, đặc tính. */
const LAO_NGHE={quan_ngu:.3,khuanvac:.3,tieuphu:.22,ngu:.22,tho_ren:.22,tieu:.22,thosan:.2,laido:.2,nong:.2,nguy:.2,vua:.3,hiep:.18,nhadich:.15,tho:.15,quan:.12,det:.12,bep:.12,hau:.12,hangrong:.12,thulai:.12,y:.12,chan:.1,tieunhi:.1,mo:.1,su:.08,nghe:.08,chu:.08,diaky:.06,noi:.05,none:0,huu:-.1};
const LAO_NEN=a=>a<50?2.1:a<60?3.6:5.2;
/* thể trạng bẩm sinh, ẩn: người trời cho bền, người mau mòn */
/* chủ dự án 29/11: mỗi ván phải có vài người sống tới 90. Khoảng tám phần trăm người trời cho bền khác thường, nhà nghèo cũng có thể gặp */
const theTrang=c=>{if(!c.theT){c.theT=Math.random()<0.08?0.42+Math.random()*0.22:0.74+(Math.random()+Math.random())*0.37}return c.theT};
/* "phải có người sinh ra với những đặc tính hỗ trợ sống lâu hơn để có ít nhất 1 người có thể sống trên 100 tuổi": nếu tới lần sinh thứ vài trong tộc mà chưa ai mang Trường thọ thì đứa trẻ ấy mang */
function sinhTho(k){if(!S||!k)return;S.nSinh=(S.nSinh||0)+1;if(!S.thoAt)S.thoAt=R(3,8);
  if(has(k,'truongtho')){S.coTho=1;return}
  if(!S.coTho&&S.nSinh>=S.thoAt&&!has(k,'doanmenh')){/* d.1.5.137: đứa mang Đoản mệnh thì nhường lần sinh sau */S.coTho=1;if(addTrait(k,'truongtho')){if(k.tg)k.tg.truongtho=Math.max(k.tg.truongtho||0,1);k.theT=0.42+Math.random()*0.1}}}
function laoNang(c){let v=LAO_NGHE[c.job]!=null?LAO_NGHE[c.job]:.1;if(c.job==='quan')v+=0.015*(c.lv||0);if(c.job==='quan_ngu'){v+=0.012*(c.lv||0);if(S.war&&c.away)v+=0.15}return v}
/* chủ dự án 29/11: "võ lực cao cũng cần ảnh hưởng nhiều hơn thay vì chỉ 3-5 năm" */
const laoVo=c=>clamp(((c.vo||0)-50)/120*0.55,0,0.52);
/* chủ dự án 29/11: "60 tuổi là tuổi thọ trung bình của thường dân, 70 của hương thân đến hào phú, 80 đến 90 là từ thế gia … mức sống, ăn uống, nơi ở ảnh hưởng nhiều tới tuổi thọ".
   Tính theo đúng nhà đang ở và mức sống của hộ; người ở doanh trại tính theo cấp bậc. */
const LAO_NHA=[1.18,1,0.85,0.84,0.55,0.53],LAO_SONG=[1.18,1,0.84,0.82,0.76];
function laoOm(c){if(c.away&&c.away.type==='army'){const k=(c.lv||0)>=5?3:(c.lv||0)>=3?2:1;return LAO_NHA[k]*LAO_SONG[k]}
  if(c.away&&['luuday','odo'].includes(c.away.type))return LAO_NHA[0]*LAO_SONG[0];
  const h=HH(c.hh&&S.hh[c.hh]?c.hh:mainHH());return h?(LAO_NHA[h.home]||1)*(LAO_SONG[h.life]||1):1}
function laoHs(c){let k=(1+laoNang(c))*(1-laoVo(c))*laoOm(c);traitsOf(c).forEach(t=>{const T=TRAITS[t];if(T&&T.lao)k*=1-T.lao});return Math.max(0.34,k)}
/* một năm già đi; trả true khi người ấy chết già. Không ép nghỉ việc: còn sức thì làm tới cuối đời. */
function laoNam(c,a){if(a>=c.decl&&!(thanHas('thany')&&inClan(c)&&chance(0.2))){const d=LAO_NEN(a)*laoHs(c)*theTrang(c)*(0.6+Math.random()*0.8);c.cap.suc=Math.max(0,c.cap.suc-d);c.suc=Math.min(c.suc,c.cap.suc)}return c.cap.suc<1||c.suc<=0}
function onBirthday(c,a){lookFix(c);miAging(c,a);
  if(laoNam(c,a)){die(c,'tuổi già sức yếu, qua đời');return}
  driftYear(c,a);
  if(THO[a]&&inClan(c))enqueue('tho',c.id,{a});
  if(!c.inLaw||a<18){
    if(a===6||a===10||a===14){if(isArmyKid(c))c.school='doanh';else enqueue('school',c.id,{lvl:a===6?1:a===10?2:3})}
    if(a===18&&c.job==='none'&&!c.away)enqueue('job18',c.id);
  }
  if(a>18&&a<60&&c.job==='none'&&!c.away&&!c.left&&(c.g==='nam'||!married(c)))enqueue('job',c.id);
}
function checkMilestones(c,a){
  if(a<8)return;
  gateCheck(c,a);
  if(a>=16&&!['none','vua','huu','quan_ngu','chu','noi'].includes(c.job)){const l=c.mms[c.job]=c.mms[c.job]||[];
    for(let t=20;t<=120;t+=20)if(c.m>=t&&!l.includes(t)){l.push(t)}} /* d9.6: bỏ hộp thông thạo (chủ dự án 22/11); mốc 100 sẽ chuyển sang hệ thống Việc lớn */
  if(['y'].includes(c.job)&&c.m>=80&&c.tri>=80&&!c.flags.ngu&&c.fame+S.fame*0.2>=120&&nguOpen(c)){c.flags.ngu=1;enqueue('ev',c.id,{ev:'y_chieumo'})}
}
function die(c,cause){
  if(c.dead!=null)return;c.dead=S.t;c.preg=null;ledDeath(c,cause);if(/binh lửa|sa trường|giặc/.test(cause||''))c.flags.chetBinh=1;
  if(c.seat||c.pst)leaveSeat(c);else if(followers(c).length)unpostFol(c);
  if(c.away){S.trips=S.trips.filter(t=>t.cid!==c.id);c.away=null}
  if(c.biz){const b=S.biz.find(x=>x.id===c.biz);if(b)b.owner=null}
  if(isHead(c))S.lastHead=c.id;
  const est=!c.left?settleEstate(c):'';
  const sp0=spouseOf(c);if(sp0&&sp0.dead==null){sp0.flags.widowT=S.t;sphEnd(sp0,c.id,'mat')}
  kidsOf(c).forEach(k=>{if(k.dead!=null)return;const w=spouseOf(k);if(w&&w.dead==null&&w.g==='nữ'&&inClan(w))w.flags.tangCM=S.t});
  log(`${nameOf(c)} ${cause}, hưởng ${age(c)} tuổi.${est}`,'hi');
  passLong(c); /* d9.12.68: duyên nợ, cốt truyện dài và kỳ vật đang nuôi truyền cho con cháu */
  alive().forEach(p=>{if(p.spouse===c.id||c.parents.includes(p.id)||p.parents.includes(c.id)){p.flags.griefUntil=S.t+12;p.flags.lostParent=c.parents.length?S.t:p.flags.lostParent}});
  alive().forEach(p=>{if(c.parents.includes(p.id))p.flags.lostKid=S.t;if(p.parents.includes(c.id))p.flags.parentDied=S.t});
  S.on=clamp(S.on-2,0,100);
  enqueue('death',c.id,{cause},true);
}
/* d9.12.68 (chủ dự án 24/11: "việc hoặc vật kéo dài, khó thành cho phép truyền lại cho con cháu"): chuỗi dài đang hẹn (arc hoặc id thuộc LONGRE) và kỳ vật đang nuôi (c.flags.ccv) của người mất chuyển sang người thừa kế phù hợp nhất: con đã trưởng thành, rồi cháu, rồi vợ hoặc chồng, rồi con còn nhỏ (việc chờ tới khi đủ 18 tuổi). Kỳ vật còn kèm hộp Di nguyện cho người nhận. */
const LONGRE=/^(cv_nuoi|cv_dom_ngo|yl_|tpha_|hd_|bd_|kt_|hc_|tdt_|kiem_|ky_o_|ky_lua_|ky_tranh_|dan_|cau_|bg_|cp_|ky_hd_)/;
function longHeir(c){const kids=kidsOf(c).filter(k=>inClan(k)&&!k.inLaw).sort((a,b)=>a.born-b.born);const ad=kids.filter(k=>age(k)>=18);if(ad.length)return ad[0];
  const gk=[];kids.forEach(k=>kidsOf(k).forEach(g=>{if(inClan(g)&&age(g)>=18)gk.push(g)}));if(gk.length)return gk.sort((a,b)=>a.born-b.born)[0];
  const sp=spouseOf(c);if(sp&&inClan(sp))return sp;return kids.filter(k=>age(k)>=8)[0]||null}
const DEBTRE=/(^|_)tra_no/; /* khoản vay của gia tộc (công quỹ) đang hẹn trả: truyền cho gia chủ hiện tại (7.0.0-d.1.5.4 phần A2) */
const isLongX=x=>!!(x.dai||EVMAP[x.ev]&&(EVMAP[x.ev].arc||LONGRE.test(x.ev)));
function hasLong(c){return ((c.flags.ccv||0)>0&&!c.flags.ccv_x)||S.sched.some(x=>x.cid===c.id&&isLongX(x))}
function passLong(c){const debts=S.sched.filter(x=>x.cid===c.id&&DEBTRE.test(x.ev));if(debts.length){const dh=head();const nd=dh&&dh.id!==c.id&&inClan(dh)?dh:longHeir(c);if(nd)debts.forEach(x=>{x.cid=nd.id});else S.sched=S.sched.filter(x=>!debts.includes(x))}
  const arcs=S.sched.filter(x=>x.cid===c.id&&EVMAP[x.ev]&&isLongX(x));const kv=(c.flags.ccv||0)>0&&!c.flags.ccv_x;if(!arcs.length&&!kv)return;
  const wl=c.will&&c.will.long?P(c.will.long):null;const heir=wl&&inClan(wl)&&wl.dead==null?wl:longHeir(c); /* người được dặn trong di chúc ưu tiên */
  if(!heir){if(kv){c.flags.ccv_x=1;c.flags.ccv=0;log(`Không còn ai trong nhà nối nghiệp, kỳ vật của ${nameOf(c)} thất lạc.`,'gd')}arcs.forEach(x=>{x.t=-1});S.sched=S.sched.filter(x=>x.t!==-1);return}
  const wait=Math.max(0,18-age(heir))*12;arcs.forEach(x=>{x.cid=heir.id;x.t=Math.max(x.t,S.t+R(6,24)+wait)});
  if(kv){heir.flags.ccv=c.flags.ccv;heir.flags.ccvT=c.flags.ccvT||0;heir.flags.ccvFrom=c.id;c.flags.ccv=0;if(!arcs.some(x=>/^cv_(nuoi|dom_ngo)/.test(x.ev)))later(heir,'cv_nuoi',R(12,24)+wait);
    if(isCtrl(heir))enqueue('ev',heir.id,{ev:'di_nguyen',data:{from:c.id,lvl:heir.flags.ccv,kind:'kyvat'}},true)}
  log(`${nameOf(heir)} gánh tiếp ${kv?'kỳ vật và ':''}chuyện dang dở của ${c.given}.`,'gd')}
/* tước truyền: con trai ruột lớn nhất còn sống; nếu đã mất thì con trai của người ấy (cháu đích tôn); rồi các con trai kế tiếp; con nuôi chỉ khi không còn huyết thống; không có nam thì thu hồi; hạ một bậc, tước bậc 1 không truyền (d9.12.68) */
function inheritTitle(c){
  if(!c.tuoc)return '';
  const n=c.tuoc-1;
  if(n<1)return ` Tước ${TUOC[c.tuoc]} là bậc thấp nhất, theo lệ không truyền cho đời sau, triều đình thu hồi.`;
  const byAge=ks=>ks.slice().sort((a,b)=>a.born-b.born);const male=ks=>ks.filter(k=>k.g==='nam');
  const blood=kidsOf(c).filter(k=>!k.adopted);let heir=null;
  for(const s of byAge(male(blood))){if(inClan(s)){heir=s;break}const gs=byAge(male(kidsOf(s).filter(k=>!k.adopted&&inClan(k))));if(gs.length){heir=gs[0];break}}
  if(!heir){const gd=[];blood.filter(k=>k.g!=='nam').forEach(d=>male(kidsOf(d).filter(k=>!k.adopted&&inClan(k))).forEach(k=>gd.push(k)));if(gd.length)heir=byAge(gd)[0]}
  if(!heir){const dg=byAge(blood.filter(k=>k.g!=='nam'&&inClan(k)&&age(k)>=18));if(dg.length)heir=dg[0]}
  if(!heir){const ad=byAge(male(kidsOf(c).filter(k=>k.adopted&&inClan(k))));if(ad.length)heir=ad[0]}
  if(!heir)return ` Tước ${TUOC[c.tuoc]} không có người trong nhà đủ điều kiện kế tục, triều đình thu hồi.`;
  heir.tuoc=Math.max(heir.tuoc||0,n);heir.tuocPrev=heir.tuoc;heir.cong=Math.max(heir.cong||0,TUOC_CONG[n]);fiefSync();
  log(`${nameOf(heir)} kế tập tước ${TUOC[n]}.`,'gd');
  return ` ${heir.parents&&heir.parents.includes(c.id)?(heir.adopted?'Con nuôi':heir.g==='nam'?'Con trai':'Con gái'):(kidsOf(c).some(k=>k.id===(heir.parents||[])[0]&&k.g!=='nam')?'Cháu ngoại':'Cháu nội')} ${esc(nameOf(heir))} kế tập tước ${TUOC[n]}.`;
}
function inheritTitleOld(c){
  if(!c.tuoc)return '';
  const sons=kidsOf(c).filter(k=>k.g==='nam'&&inClan(k)&&!k.adopted).sort((a,b)=>a.born-b.born);
  const n=c.tuoc-1;if(!sons.length||n<1)return `Tước ${TUOC[c.tuoc]} không có người kế tục, triều đình thu hồi.`;
  sons[0].tuoc=Math.max(sons[0].tuoc||0,n);sons[0].tuocPrev=sons[0].tuoc;log(`${nameOf(sons[0])} kế tập tước ${TUOC[n]}.`,'gd');
  return ` Con trai trưởng ${esc(nameOf(sons[0]))} kế tập tước ${TUOC[n]}.`;
}
/* v6.4.1.2: tước phải tích công trạng. Mỗi lần lập công được ghi công (sự kiện càng lớn ghi càng nhiều), đủ mốc mới được phong.
   Không còn ban nhà; ruộng ban tính theo tước những người đang giữ (fiefSync), con kế tập hạ bậc thì ruộng cũng giảm theo. */
const TUOC_CONG=[0,100,250,500,850,1300];
let tuocMsg='';
function fiefSync(){if(!S||!S.farm)return;S.farm.fief=alive().reduce((s,p)=>s+(inClan(p)&&p.tuoc?TUOC_LAND[p.tuoc]||0:0),0)}
function grantTitle(c,n,why){
  n=Math.min(5,Math.max(1,n|0));tuocMsg='';
  if(!c)return false;
  c.cong=(c.cong||0)+40+30*n;return tuocCheck(c,why,true)}
/* v6.4.1.5: công trạng tới mốc bậc nào thì tước bậc ấy, không tùy sự kiện lớn hay nhỏ */
function tuocCheck(c,why,fromGrant){if(!c||c.dead!=null)return false;
  const cur=c.tuoc||0;let to=cur;for(let k=5;k>cur;k--)if((c.cong||0)>=TUOC_CONG[k]){to=k;break}
  if(to<=cur){if(!fromGrant)return false;const nx=Math.min(5,cur+1);
    tuocMsg=cur>=5?' Triều đình ghi thêm công.':` Triều đình ghi công, công trạng ${Math.round(c.cong)}/${TUOC_CONG[nx]}, chưa đủ để phong ${TUOC[nx]}.`;
    log(`Triều đình ghi công ${nameOf(c)}${why?' vì '+why:''}, công trạng ${Math.round(c.cong)}.`,'gd');return false}
  /* d.1.5.66 (chủ dự án 28/11): nữ nhân được ban tước vì công thì tước về chồng, chồng ở rể hoặc chưa chồng thì về cha; không còn ai hoặc góa thì nàng giữ */
  if(c.g==='nữ'&&ENGX.fn.tuocNu){const kq=ENGX.fn.tuocNu(c,to,why);if(kq){tuocMsg=kq.msg;return kq.ok}}
  c.tuoc=to;c.tuocPrev=to;fiefSync();if(ENGX.fn.thomLay)ENGX.fn.thomLay(c,to);
  S.hung=clamp(S.hung+4,0,100);c.fame+=30*to;cf(15*to,'Được phong tước');
  tuocMsg=` Được phong <b>${TUOC[to]}</b>, ban ${TUOC_LAND[to]} mẫu điền trang và bổng ${money(TUOC_PAY[to])} mỗi tháng.`;
  log(`${nameOf(c)} được phong ${TUOC[to]}${why?' vì '+why:''}. Triều đình ban ${TUOC_LAND[to]} mẫu điền trang và bổng ${money(TUOC_PAY[to])} mỗi tháng.`,'gd');
  return true;
}
const tuocNote=()=>{const t=tuocMsg;tuocMsg='';return t};
/* v6.4.1.2: đỗ Tiến sĩ rồi phải chờ ghế trống (hậu bổ). Nhà có nhiều người làm quan thì triều đình dè dặt, chờ lâu hơn */
const clanQuan=()=>alive().filter(p=>inClan(p)&&['quan','quan_ngu'].includes(p.job)).length;
function hauBo(c){const n=clanQuan();const w=R(3,15)+Math.max(0,n-2)*R(3,6);const r=c.flags.examRank||0;c.flags.hauBo={r,t:S.t+w};
  /* v6.4.1.5.1: trong lúc chờ ghế đúng bậc, tạm giữ một chức thấp hơn để làm quen việc */
  let tmp='';if(r>0){c.bonus=0;c.m=Math.min(c.m,20);const a=appoint(c,r-1);c.flags.hauBo.tmp=1;tmp=` Trong lúc chờ, bộ Lại cho tạm giữ chức ${seatName(a.key)}, ${rankTxt(c)}, để làm quen việc.`}
  log(`${nameOf(c)} được ghi tên vào sổ hậu bổ, chờ ghế ${RANKS[r]}.`);
  return `Tên ${esc(c.given)} được ghi vào sổ hậu bổ của bộ Lại, chờ ghế ${RANKS[r]}${n>=3?'. Nhà đã có nhiều người làm quan, triều đình dè dặt nên có lẽ phải chờ lâu':''}.${tmp}`}
function hauBoPopup(c){const h=c.flags.hauBo;if(!h||!inClan(c)||(c.job==='quan'&&!h.tmp)||(c.flags.noOffice||0)>S.t){if(c)delete c.flags.hauBo;setTimeout(nextPopup,0);return}delete c.flags.hauBo;
  const k0=c.job==='quan'&&seatOfC(c);const tmpN=h.tmp&&k0?seatName(k0):'';
  choicePopup(c,'Quan trường','Bộ Lại gọi nhậm chức',`Có ghế ${RANKS[h.r]} trống. Bộ Lại gửi công văn hỏi ${esc(c.given)} có nhận không.${tmpN?` Hiện đang tạm giữ chức ${esc(tmpN)}.`:''}`,[
    {l:'Nhận chức',f:c=>{c.bonus=0;c.m=Math.min(c.m,20);const r=appoint(c,h.r,c.job==='quan');return `Được bổ làm ${seatName(r.key)}, ${rankTxt(c)}, thay ${r.old}.`+fx(c,{fame:10,tam:10})}},
    tmpN?{l:'Ở lại chức đang giữ',f:c=>'Việc đã quen tay, ở lại cũng tốt.'+fx(c,{m:2})}:{l:'Từ chối, ở nhà giữ nghề cũ',f:c=>'Người đời tiếc cho.'+fx(c,{fame:3})}])}

/* ================= mang thai ================= */
function pregnancy(){
  for(const c of alive()){
    if(c.preg){const cost=c.preg.care===2?mmF(3):c.preg.care===1?mmF(1):0;if(cost)charge(c,cost);
      if(S.t===c.preg.due-6&&!c.preg.lost&&chance(Math.max(0.02,0.08-c.preg.care*0.025+(age(c)>35?0.05:0)+(c.suc<40?0.05:0)))){c.preg=null;addStat(c,'tam',-15);addStat(c,'suc',-6);const sp=spouseOf(c);if(sp)addStat(sp,'tam',-8);c.flags.griefUntil=S.t+6;if(isCtrl(c)&&EVMAP.say_thai)enqueue('ev',c.id,{ev:'say_thai',data:{}});else log(`${nameOf(c)} không may sảy thai.`,'hi');continue} /* d.1.5.138 (Tin 82): có hộp riêng */
      if(S.t===c.preg.due-5&&chance(0.25+(c.preg.care?-0.12:0)))enqueue('ev',c.id,{ev:'thai_dong'});
      if(S.t>=c.preg.due&&!c.preg.q){c.preg.q=1;enqueue('birth',c.id)}continue}
    if(c.g!=='nữ'||!c.spouse||(c.away&&!(c.away.type==='follow'&&c.away.of===c.spouse))||!inClan(c)||!canConceive(c))continue;const sp=P(c.spouse);
    /* v6.4.1.6: chồng đi lính: vợ theo vào doanh trại thì vẫn có con nhưng ít hơn; vợ ở quê thì chỉ có con khi chồng về phép (dịp ấy dễ có hơn một chút) */
    let lqF=1;
    if(sp&&sp.away&&sp.away.type==='army'){if(c.away&&c.away.type==='follow'&&c.away.of===sp.id)lqF=0.6;else if(S.t-(sp.flags.phepT??-99)<=1)lqF=1.6;else continue}
    else if(!sp||!inClan(sp)||(sp.away&&!(sp.away.type==='follow'&&sp.away.of===c.id)))continue;
    const a=age(c);if(a<16||a>46||c.suc<25)continue;
    if(hhCount(c.hh)>=HOMES[HH(c.hh).home].cap){if(wantsKid(c)&&wantsKid(sp)&&(c.flags.chatT==null||c.flags.chatT+48<=S.t)){c.flags.chatT=S.t;log(`Nhà chật, ${nameOf(c)} và ${nameOf(sp)} chưa dám sinh thêm.`)}continue}
    const both=wantsKid(c)&&wantsKid(sp);c.wantChild=sp.wantChild=both;
    const fert=(c.fert||1)*(sp.fert||1)*(c.suc/100+0.3)*(a>36?0.5:1)*(a>42?0.4:1)*lqF;
    if(both?chance(0.09*fert):chance(0.012*fert)){c.preg={due:S.t+9,father:sp.id,twins:chance(0.035)&&(kidCap()-kidsOf(c).filter(k=>k.dead==null&&!k.adopted).length)>=2,care:0};if(!both)log(`${nameOf(c)} có tin mừng ngoài dự tính.`);enqueue('preg',c.id)}
    else if(both&&(c.fert||1)<0.6&&!c.flags.hiemT&&kidsOf(c).length===0&&a>=24&&marriedMonths(c)>=36){c.flags.hiemT=S.t;enqueue('ev',c.id,{ev:'v61_hiem_muon'})}
  }
}

/* ================= thời cuộc ================= */
function world(mo){
  // chiến tranh
  w63Month(mo);
  if(!S.war&&mo===1&&chance(0.12)){S.recruit=S.t+6;log('Triều đình mở đợt tuyển quân trong sáu tháng.')}
  // bắt lính
  /* d.1.5.112 (save họ Quách năm 33: con quan Tòng lục phẩm bị bắt lính): lệ nhà quan, người có học vị miễn binh dịch */
  const linhMien=p=>(p.degree||0)>=1||alive().some(q=>inClan(q)&&(q.job==='quan'||q.job==='nguy'||(q.job==='quan_ngu'&&(q.lv||0)>=3)||(q.tuoc||0)>0));
  if(S.war&&S.t>=36&&chance(0.5))alive().forEach(p=>{if(p.g==='nam'&&age(p)>=16&&age(p)<20&&!p.away&&!p.flags.exempt&&!isHead(p)&&!linhMien(p)&&alive().filter(q=>q.g==='nam'&&q.hh===p.hh&&age(q)>=16&&age(q)<60&&!q.away).length>1&&(income(p)<ARMY[0][1]||['none','tieuphu','khuanvac','chan','hangrong','nong'].includes(p.job))&&chance(0.05))enqueue('ev',p.id,{ev:'bat_linh'})});
  // thiên tai mùa hạ
  // dịch bệnh: mùa đông, hoặc sau chiến tranh, thiên tai
  if(mo===11){S.epi=chance((0.18+S.epiRisk*0.5)*REG().epi);S.epiRisk=0;if(S.epi)log('Mùa đông năm nay dịch bệnh hoành hành khắp vùng.','hi')}
  else if(!S.epi&&S.epiRisk>0&&chance(S.epiRisk/6)){S.epi=true;S.epiEnd=S.t+4;S.epiRisk=0;log('Sau tai ương, dịch bệnh bùng phát.','hi')}
  if(S.epi&&(mo===3||(S.epiEnd&&S.t>=S.epiEnd))){S.epi=false;S.epiEnd=0}
  if(S.epi){
    const doc=home().some(p=>p.job==='y'&&p.m>=20||p.job==='nguy'||p.job==='chu'&&S.biz.some(b=>b.id===p.biz&&b.type==='yquan'));
    home().forEach(p=>{const a=age(p);const h=HH(p.hh);let pr=0.022*(1.5-p.suc/100)*(h.home<2?1.4:0.9)*(a<6||a>55?1.5:1)*(doc?0.6:1)*(thanHas('thany')&&inClan(p)?0.8:1)*(h.life===0?1.3:1);
      const sk=traitsOf(p).reduce((m,t)=>m*(TRAITS[t].sick||1),1);pr*=sk;
      if(chance(pr))enqueue('ev',p.id,{ev:'benh_dich'})});
  }
}

/* ================= ruộng vườn ================= */
function farmLabor(){
  /* v6.4.1.5: ruộng nhà chính chỉ dùng sức người nhà chính; người chi họ làm ruộng của chi */
  const farmers=home().filter(p=>p.job==='nong'&&age(p)>=16&&inMain(p));
  let cap=farmers.reduce((s,p)=>s+4+p.m/40,0)+S.farm.hired*4;
  home().filter(p=>p.focus==='giup'&&age(p)>=12&&p.job!=='nong'&&inMain(p)).forEach(()=>cap+=1);
  return cap;
}
/* v6.7.0-d8: nhà không tự cày. Đất phong (tước vị) và đất mua (chỉ khi có quan hoặc tước) chia thành: dự án, ruộng đã khai hoang cho tá điền, và đất hoang. farmArea là số mẫu ruộng đã khai hoang. */
/* d9.6: 40% đất phong theo tước là ruộng đã khai (cho tá điền); đất được cho qua sự kiện cũng có phần ruộng (xem landDelta) */
const fiefFld=()=>Math.round((S.farm.fief||0)*0.4);
const farmArea=()=>(S.farm.fld||0)+fiefFld();
const landTotal=()=>(S.farm.fief||0)+(S.farm.own||0);
const clrN=()=>(S.farm.clr||[]).reduce((s,x)=>s+x.n,0);
const projAc=(P,n)=>{const a=window.D.PROJ_AC&&window.D.PROJ_AC[P.id];if(a==null)return 0;return Array.isArray(a)?Math.ceil(a[0]+a[1]*(n!=null?n:(P.sc?P.sc.n0:0))):a};
const projUsedAc=()=>(S.proj||[]).reduce((s,p)=>{const P=projDef(p.id);return s+((P&&(p.st==='xay'||p.st==='xong'))?projAc(P,p.n):0)},0);
const wildAcres=()=>Math.max(0,landTotal()-farmArea()-clrN()-projUsedAc());
/* d9: đất cộng, trừ từ sự kiện. Nhà không có quan, tước thì không giữ được đất: bán lại lấy tiền. */
function landDelta(n){const F=S.farm;if(n>0){if(!landRight()){const v=Math.round(n*landCost()*0.5);S.money+=v;FXMN+=v;return `<span class="fx"><span class="up">Không giữ được đất, bán lại ${money(v)}</span></span>`}F.own=(F.own||0)+n;const rf=Math.round(n*0.35);F.fld=(F.fld||0)+rf;return `<span class="fx"><span class="up">Đất +${n} mẫu${rf?`, trong đó ${rf} mẫu ruộng đã khai`:''}</span></span>`}
  const k=landLose(-n);return k?`<span class="fx"><span class="down">Đất -${k} mẫu</span></span>`:''}
function landLose(n){const F=S.farm;let k=Math.min(n,F.own||0);F.own=(F.own||0)-k;const r=n-k;if(r>0&&(F.fld||0)>0){const j=Math.min(r,F.fld);F.fld-=j;k+=j;trimAlloc()}return k}
const landRight=()=>alive().some(p=>inClan(p)&&(p.job==='quan'||p.tuoc>0));
const allocated=()=>Object.values(S.farm.alloc).reduce((a,b)=>a+b,0);
function farmSkill(){const f=home().filter(p=>p.job==='nong'&&inMain(p));return f.length?Math.max(...f.map(p=>0.8+p.m/200+(p.suc-50)/500)):0.7}
function farmMonth(){
  const F=S.farm;const mo=month();let v=0;
  if(F.clr&&F.clr.length){let xong=0;F.clr=F.clr.filter(x=>{if(S.t>=x.t){xong+=x.n;return false}return true});if(xong){F.fld=(F.fld||0)+xong;log(`Khai hoang xong ${xong} mẫu, nay có ${F.fld} mẫu ruộng cho tá điền cày.`,'gd')}}
  const area=farmArea();if(!area)return 0;
  const rate=TOLV[F.to==null?1:F.to][1]; /* tô: phần trăm giá trị nông sản tá điền thu về trong năm */
  const plan=Object.assign({},F.alloc);const free=Math.max(0,area-allocated());if(free>0)plan.lua=(plan.lua||0)+free; /* chưa chia thì tá điền tự trồng lúa */
  const notes=[];
  for(const k in plan){const n=plan[k];if(!n)continue;const C=CROPS[k];if(!C||!C.harv.includes(mo))continue;
    let q=0.9*(0.85+Math.random()*0.3)*(REG().crop[k]||1)*(rule('trongnong')?1.1:1)*(1+offV('quansu')/300);
    if(S.disaster){const cf0=S.disaster.crop||0.5;q*=(k==='ngo'||k==='khoai')?Math.min(1,cf0+0.25):cf0}
    if(thanHas('thannong'))q*=1.05;
    if(chance(C.risk*(thanHas('thannong')?0.4:1))){q*=0.5;notes.push(`${C.n} bị mất mùa một nửa`)}
    const base=n*C.y/C.harv.length*q*rate;
    let units=base/GOODS[C.g].p;
    if(rule('tichcoc')&&!S.farm.store){const keep=units*0.1;S.kho[C.g]=(S.kho[C.g]||0)+keep;units-=keep}
    if(S.farm.store){S.kho[C.g]=(S.kho[C.g]||0)+units;notes.push(`${C.n}: ${fmt(units)} ${GOODS[C.g].u} vào kho`)}
    else{const val=units*priceOf(C.g);v+=val;notes.push(`${C.n}: bán được ${money(val)}`)}
  }
  if(notes.length)log('Thu hoạch: '+notes.join('; ')+'.','gd');
  return Math.round(v);
}
const landCost=()=>Math.round(8000*(1+S.farm.own*0.03)*(0.8+mk('lua')*0.2));

/* ================= kinh doanh ================= */
let staffN=0;
function mkStaff(role){
  const g=chance(0.6)?'nam':'nữ';
  const st={id:'s'+Date.now().toString(36)+(staffN++),n:fullOutsider(g),g,tt:R(10,85),sm:R(10,85),kl:R(10,85),tl:R(5,100),m:R(0,25),role:role||null,ms:[]};
  st.wage=Math.round((350+((st.tt+st.sm+st.kl)/3)*9)*(1+st.m/80)/10)*10;
  return staffInit(st);
}
function staffEff(...a){return ENGX.fn.staffEff(...a)}
function bizSlots(...a){return ENGX.fn.bizSlots(...a)}
function bizCalc(...a){return ENGX.fn.bizCalc(...a)}
function bizMonth(...a){return ENGX.fn.bizMonth(...a)}
/* v6.4.1.2: chính sách lương. Tự tăng (mặc định): không hỏi; Giữ lương: người làm bực dần; Hỏi tôi: gộp một hộp cuối năm cho mỗi cơ sở */
const WPOL={auto:'Tự tăng theo thông thạo',giu:'Giữ lương',hoi:'Hỏi tôi'};
function raiseReq(b,st,t){const pol=b.wpol||'auto';
  if(pol==='auto'){const w=Math.round(st.wage*1.15/10)*10;log(`${st.n} ở ${BIZ[b.type].lv[b.lv][0].toLowerCase()} đã thạo việc, được tăng lương lên ${money(w)}.`);st.wage=w;st.loy=clamp((st.loy||60)+6,0,100);return}
  if(pol==='giu'){st.loy=clamp((st.loy||60)-8,0,100);return}
  (b.rq=b.rq||[]).push({sid:st.id,t})}
function raiseYPopup(it){const b=S.biz.find(x=>x.id===it.biz);if(!b){setTimeout(nextPopup,0);return}
  const L=(b.rq||[]).map(q=>({q,st:b.staff.find(s=>s.id===q.sid)})).filter(x=>x.st);b.rq=[];if(!L.length){setTimeout(nextPopup,0);return}
  const ask=st=>Math.round(st.wage*1.3/10)*10;const add=L.reduce((s,x)=>s+ask(x.st)-x.st.wage,0);
  const ow=P(b.owner);const c=ow&&inClan(ow)&&!ow.away?ow:head();const bn=BIZ[b.type].lv[b.lv][0].toLowerCase();
  const yes=x=>{x.st.wage=ask(x.st);x.st.loy=clamp((x.st.loy||60)+8,0,100)};const no=x=>{x.st.loy=clamp((x.st.loy||60)-10,0,100)};
  const opts=[{l:`Tăng cho cả ${L.length} người (thêm ${money(add)}/tháng)`,f:()=>{L.forEach(yes);return 'Ai nấy vui vẻ làm tiếp.'}},
    {l:'Không tăng cho ai',s:'Người làm bực, dễ bỏ đi',f:()=>{L.forEach(no);return 'Người làm lặng lẽ cúi đầu, có kẻ đã tính chuyện tìm chỗ khác.'}}];
  if(L.length>1)L.slice(0,4).forEach(x=>opts.push({l:`Chỉ tăng cho ${x.st.n}, ${ROLES[x.st.role]?ROLES[x.st.role].n.toLowerCase():'người làm'} (${money(ask(x.st))}/tháng)`,f:()=>{L.forEach(y=>y===x?yes(y):no(y));return `Chỉ ${esc(x.st.n)} được tăng lương.`}}));
  choicePopup(c,'Kinh doanh',`Sổ lương cuối năm: ${L.length} người xin tăng`,`Ở ${esc(bn)}, ${L.map(x=>`${esc(x.st.n)}, lương ${money(x.st.wage)} lên ${money(ask(x.st))}`).join(', ')} xin tăng lương vì đã thạo việc.`,opts)}
/* v6.4.1.2: từ bậc 3, cơ sở bật "Tự tuyển bù" thì người trông tự thuê người vào chỗ trống */
function autoFill(...a){return ENGX.fn.autoFill(...a)}
/* v6.4.1.2: mở cơ sở và trông cơ sở chỉ lấy người đang làm nghề hợp với cơ sở: thông thạo nghề ấy từ 50 (võ quán: hoặc võ lực từ 90), quản trị từ 35, từ 18 tuổi */
const BIZREL={quantra:['tieunhi','hangrong','bep'],tiem:['tieunhi','hangrong'],xuong:['tho','det'],loren:['tho_ren','tho'],yquan:['y','mo'],truong:['su'],voquan:['tieu','hiep'],tieucuc:['tieu'],ganhhat:['nghe'],thuyen:['ngu'],trai:['chan']};
const QL_NEED=35,BM_NEED=50,MGR_QL=50; /* d9.6: mở cơ sở cần đúng nghề, thông thạo 50 và quản trị 35; QUẢN LÝ cơ sở chỉ cần quản trị từ 50, bất kể nghề (chủ dự án 22/11) */
const relJob=(p,type)=>{const L=BIZREL[type]||[];return L.includes(p.job)?p.job:(p.job==='chu'&&L.includes(p.bizFrom))?p.bizFrom:null};
const relNames=type=>(BIZREL[type]||[]).map(x=>JOBS[x].n.toLowerCase()).join(', ');
function bizSkillWhy(...a){return ENGX.fn.bizSkillWhy(...a)}
function canOwn(c,type){
  if(!BIZ[type]||age(c)<18||c.job==='chu')return false;
  return !bizSkillWhy(c,type).length;
}
/* nhận trông cơ sở: thông thạo nghề gốc giữ nguyên (v6.4.1.2), nhớ nghề và bậc cũ để thôi làm chủ thì quay về */
function becomeChu(p,b){if(p.biz&&p.biz!==b.id){const ob=bizOf(p);if(ob)ob.owner=null}
  p.mexp=p.mexp||{};if(p.m>0&&!['none','huu','chu'].includes(p.job))p.mexp[p.job]=Math.max(p.mexp[p.job]||0,p.m);
  if(p.job!=='chu'){p.bizFrom=p.job;p.bizLv=p.lv}p.job='chu';p.biz=b.id;p.lv=0;p.bonus=0;b.owner=p.id}
function unChu(p){const j=p.bizFrom;p.biz=null;p.bonus=0;
  if(j&&JOBS[j]&&!['none','huu','chu','vua','quan','quan_ngu','nguy'].includes(j)){p.mexp=p.mexp||{};p.mexp[j]=Math.max(p.mexp[j]||0,p.m||0);p.job=j;p.lv=Math.min(p.bizLv||0,JOBS[j].lv.length-1);p.m=p.mexp[j];return true}
  p.job='none';p.lv=0;return false}
const bizOf=c=>c.biz?S.biz.find(b=>b.id===c.biz):null;
/* v6.4.1.1: ai được trông cơ sở. Cơ sở của tộc chỉ giao cho người nhà chính, cơ sở của chi giao cho người trong chi;
   từ 18 tuổi, không đi xa, không nghỉ hưu, không làm quan, chưa trông nơi khác, thông thạo nghề tương ứng từ 50 (võ quán: hoặc võ lực từ 90), quản trị từ 50 */
const bizHH=b=>b.own&&b.own!=='clan'&&S.hh[b.own]?b.own:mainHH();
const jobM=(p,j)=>Math.max(p.job===j||(p.job==='chu'&&p.bizFrom===j)?(p.m||0):0,(p.pre&&p.pre[j])||0,(p.mexp&&p.mexp[j])||0);
const qlOf=p=>(p.sk&&p.sk.ql)||0;
function mgrWhy(p,b){const out=[];
  if(age(p)<18)out.push('chưa đủ 18 tuổi');
  if(p.hh!==bizHH(b))out.push(bizHH(b)===mainHH()?'không ở nhà chính':'không ở chi này');
  if(p.away)out.push('đang đi xa');
  if(p.job==='huu')out.push('đã nghỉ hưu');else if(['quan','quan_ngu','nguy','vua'].includes(p.job))out.push('đang giữ chức');
  if(p.biz&&p.biz!==b.id)out.push('đang trông cơ sở khác');
  if(qlOf(p)<MGR_QL)out.push(`quản trị ${Math.floor(qlOf(p))}/${MGR_QL}`);
  return out}
/* v6.4.1.2: quản trị lên theo chức vụ trong nghề: bậc thấp rất ít, bậc cao nhanh hơn (0,1 đến 0,8 mỗi năm); làm chủ cơ sở thì 1 mỗi năm */
const QL_NOJOB=['none','huu','vua','quan','quan_ngu','nguy','hiep','noi','thulai'];
function qlYear(c){if(c.job==='chu')return bizOf(c)?1:0;if(QL_NOJOB.includes(c.job))return 0;const J=JOBS[c.job];const n=J&&J.lv?J.lv.length:1;if(n<2)return 0;
  return 0.1+0.7*Math.pow(Math.min(c.lv,n-1)/(n-1),1.5)}

/* ================= thăng tiến ================= */
function nextReq(c){
  const J=JOBS[c.job];if(!J||['quan','quan_ngu','nong','none','huu','vua','chu','hiep','noi'].includes(c.job))return null;
  const L=J.lv[c.lv+1];return L?L.req:null;
}
function meetsReq(c,req){
  for(const k in req){const v=req[k];
    if(k==='m'){if(c.m<v)return false}else if(k==='fame'){if(c.fame<v)return false}else if(k==='degree'){if(c.degree<v&&c.tri<(req.tri||0)+15)return false}
    else if(k==='flag'){if(!c.flags[v])return false}else if(k==='land'){continue}else if(c[k]<v)return false}
  return true;
}
/* v6.5.2: chỉ có võ mà thiếu trí thì không lên được cấp cao. Mốc trí cần để lên cấp thứ i của ARMY. */
const ARMY_TRI=[0,0,0,35,42,52,62,72];
const AWAY_BLOCK=new Set(['society/village','society/neighbors','society/local_elite','society/clan_relations','society/four_great_clans','life/season','life/disaster','economy/land','economy/agriculture']);
/* v6.7.0-d7 (B): phải ngồi đủ lâu ở bậc hiện tại (10 + 2×bậc tháng) mới được xét lên; càng lên cao càng có người tranh và nhớ chuyện cũ */
function promoWhy(c){if(c.job!=='quan')return '';if((c.flags.noPromoUntil||0)>S.t)return `đợi thêm ${c.flags.noPromoUntil-S.t} tháng nữa mới được xét lại`;const b=bacOf(c);if(b>=17)return 'đã ở bậc cao nhất';
  const l=ledLast(c.id,'chuc');const t0=l!=null?l:(c.postT!=null?c.postT:null);const need=Math.round(10+2*b);if(t0!=null&&S.t-t0<need)return `phải ngồi ở bậc này thêm ${need-(S.t-t0)} tháng nữa`;
  if(c.m<Math.min(92,(b+1)*5))return 'chưa đủ thông thạo nghề quan';if(c.tri<Math.min(92,45+b*2.8))return 'chưa đủ trí để gánh chức cao hơn';return ''}
function tigOk(c,b){const l=ledLast(c.id,'chuc');const t0=l!=null?l:(c.postT!=null?c.postT:null);return t0==null||S.t-t0>=Math.round(10+2*b)}
function promoPen(c){const b=bacOf(c);let pen=clamp((b-3)*2.2,0,32);const q=c.qt||{};pen-=clamp((q.fav||0)/12,0,8);
  const gw=k=>{const m=mFind(c,k);return m?m.w:0};pen-=Math.min(8,gw('tien_cu')/10);pen+=Math.min(10,gw('doi_thu')/8)+Math.min(6,gw('bi_hac')/12);return Math.round(clamp(pen,-5,40))}
/* ứng viên cạnh tranh một ghế trống: một đến ba người, chốt một lần theo ghế; chỉ thành NPC thật khi thắng */
function seatCands(key,st){if(st.cd&&st.cd.length)return st.cd;const n=R(1,3);st.cd=[];for(let i=0;i<n;i++)st.cd.push({n:pick(SURN)+' '+mkGiven('nam'),age:R(30,58),ab:clamp(Math.round((st.ab||60)+R(-10,12)),30,140)});
  /* d9.10: thế gia cũng tham gia tranh ghế (mục 12): một ứng viên là người của một thế gia, mạnh hơn mặt bằng */
  const wn=seatWh(key),nc=wn&&PROV[wn.p]?PROV[wn.p].nat:'trieu';const hdL=typeof HOUSE_DEF!=='undefined'?HOUSE_DEF.filter(h=>PROV[h.p]&&PROV[h.p].nat===nc):[]; /* d.1.5.53: người nước nào làm quan nước đó */
  if(hdL.length&&chance(0.3)){const hd=pick(hdL);const i=R(0,st.cd.length-1);st.cd[i]={n:hd.sur+' '+mkGiven('nam'),age:R(32,56),ab:clamp(Math.round((st.ab||60)+R(4,16)),30,140),house:hd.id}}
  return st.cd}
function holderNp(st){if(st.np&&npGet(st.np))return npGet(st.np);const np=npNew({n:st.n,g:'nam',age:st.age||50,role:'quan',f:st.f});st.np=np.id;return np}
/* người đương chức bị thay hoặc bị hặc thành NPC thật nhớ mối oán với người đã thay họ */
function holderGrudge(st,c,kind){const np=holderNp(st);memP(np,'oan',{o:c.id,w:kind==='hac'?85:65});ledAdd(kind==='hac'?'bi_hac':'doi_thu',[c.id],{n:np.n,np:np.id,k:st.key||null},{w:kind==='hac'?65:60});return np}
function rivalNote(c,key){const st0=offState(key);const cd=(st0.cd&&st0.cd.length)?st0.cd.slice().sort((a,b)=>b.ab-a.ab)[0]:null;const np=npNew(cd?{n:cd.n,g:'nam',role:'quan',age:cd.age}:{g:'nam',role:'quan',age:clamp(age(c)+R(-8,8),28,60)});memP(np,'oan',{o:c.id,w:70});ledAdd('doi_thu',[c.id],{n:np.n,np:np.id,k:key},{w:70});
  const st=offState(key);if(st&&st.vac&&!st.holder){Object.assign(st,{n:np.n,np:np.id,age:npAge(np),ab:cd?cd.ab:clamp(Math.round((st.ab||60)+R(0,14)),30,140),liem:R(20,85),f:pick(FACK),tc:pick(NPC_TC),vac:false,since:S.t});delete st.why;delete st.vacT;delete st.cd} /* ứng viên thắng thì ngồi vào ghế thật */
  if(cd&&cd.house){const hd=hdef(cd.house);if(hd){houseRel(cd.house,3);return `${esc(np.n)}, người của ${esc(hd.sur)} Gia, được chọn trước. `}}
  return `${esc(np.n)} được chọn trước. `}
function canPromote(c){
  if((c.flags.noPromoUntil||0)>S.t)return false;
  if(c.job==='quan'){const b=bacOf(c);return b<17&&c.m>=Math.min(92,(b+1)*5)&&c.tri>=Math.min(92,45+b*2.8)&&tigOk(c,b)&&!((c.flags.noPromoUntil||0)>S.t)}
  if(c.job==='quan_ngu')return c.lv<ARMY.length-1&&c.merit>=ARMY[c.lv+1][2]&&c.tri>=(ARMY_TRI[c.lv+1]||0)&&c.away;
  if(c.job==='nguy'){const r=nextReq(c);return !!r&&meetsReq(c,r)&&!!nguFree(c,c.lv+1)}
  if(c.job==='hiep')return false; /* d.1.5.84 (chủ dự án 3/12): bậc giang hồ chỉ là danh xưng, tự đổi theo võ và tiếng (engine-gh.js), không có hộp thăng */
  if(c.job==='thulai'&&c.lv>=JOBS.thulai.lv.length-1)return !c.flags.lai&&age(c)>=30&&c.m>=55&&c.tri>=50; /* làm đề lại đủ lâu thì được xét xuất thân */
  const r=nextReq(c);return !!r&&meetsReq(c,r);
}
function farmerLv(){const o=S.farm.own;return o>=40?3:o>=15?2:o>=3?1:0}
/* ================= chọn kỳ ngộ ================= */
let EVENTS=[],EVMAP={};
function buildEvents(){EVENTS=[];window.EVMEM=window.EVMEM||{};(window.EVF||[]).forEach(f=>{try{EVENTS.push(...f(G))}catch(e){console.error(e)}});(window.EVPATCH||[]).forEach(f=>{try{EVENTS=f(EVENTS,G)||EVENTS}catch(e){console.error('EVPATCH',e)}});EVMAP=Object.fromEntries(EVENTS.map(e=>[e.id,e]));classifyEvents();tagEvents();patchEvents();initBrk62();guard6415();guard6416();guardYeu();guard653();attachMeta();attachMem();wrapEvMoney();wrapPro()}
/* v6.5.4: gắn metadata kho sự kiện (window.EVMETA, sinh bởi tools/classify.js) để lọc và thống kê ở trang admin. Không ảnh hưởng cách game chọn sự kiện. */
/* d9.6 Q5: mức sự kiện và kỳ ngộ (chủ dự án 22/11): 0 vặt, 1 thường, 2 quan trọng, 3 lớn. Khóa e.lv ghi đè; mặc định suy từ loại (cốt truyện 3, kỳ ngộ và việc cố định 2) và độ hiếm (rare trở lên 3, uncommon 2). */
function evLvOf(...a){return ENGX.fn.evLvOf(...a)}
function attachMeta(){const M=window.EVMETA||{};EVENTS.forEach(e=>{const m=M[e.id];e.meta=m?{d:m[0],s:m[1],tr:m[2],ra:m[3],who:m[4],sit:m[5]}:{d:'unclassified',s:'unclassified',tr:e.arc?'arc':e.fixed?'fixed':e.ky?'encounter':'random',ra:'na',who:'any',sit:'any'};e.lv=evLvOf(e)})}
let EVTH={};function buildTheme(){EVTH={};const T=window.EVTHEME||{};for(const k in T)T[k].forEach(id=>{EVTH[id]=k})} /* d9.12.63: chủ đề sự kiện (events-theme.js) */
function attachMem(){buildTheme();const M=window.EVMEM||{};EVENTS.forEach(e=>{const m=M[e.id];if(!m)return;if(m.mem&&!e.mem)e.mem=m.mem;if(m.led&&!e.led)e.led=m.led})}
/* v6.5.3: gắn cấp (lvr) cho các sự kiện quân ngũ có từ trước, để cấp cao không gặp chuyện của lính mới */
function guard653(){const T={qn_tan_binh:[0,1],qn_luyen_quan:[0,4],qn_tuan_tra:[0,3],qn_thieu_luong:[0,4],qn_tran_lon:[3,7],qn_tuong_quan:[5,7],d631_chi_huy_nhan_tai:[0,3],d631_lao_tuong_truyen_phap:[0,4],d631_cuu_tuong_bi_thuong:[0,4],n633_qn_linh:[0,2],n633_qn_ngua:[0,5],n633_qn_luong:[0,4],n633_qn_lui:[3,7],qt4_giao_binh_quyen:[5,7]};
  for(const id in T){const e=EVMAP[id];if(e&&!e.lvr)e.lvr=T[id]}}
/* v6.4.1.5: mấy kỳ ngộ "xin vào làm thư lại, theo đoàn buôn" không đến với người đang làm quan, đang giữ chức võ, có tước hay làm chủ */
function guard6415(){['d631_ban_hoc_lam_quan','d631_quan_xe_sa_lay','d631_ban_nho_cho_von'].forEach(id=>{const e=EVMAP[id];if(!e||e._g)return;e._g=1;const oc=e.c;e.c=(c,d)=>!['quan','quan_ngu','nguy','vua','chu'].includes(c.job)&&!(c.tuoc>0)&&(!oc||oc(c,d))})}
function jobMatch(...a){return ENGX.fn.jobMatch(...a)}
/* d9.5: sự kiện cho đất, khai hoang, mua ruộng chỉ ra khi nhà có quan hoặc tước (nhà thường không giữ được ruộng) */
const LANDGIVE=new Set(['qd_hao_cuong','v61_ta_dien_tron','v61_ta_dien_on','v61_ta_dien_xin_giam','c631_ta_dien_xin_giam','lo_24','tg_40','kn_17','dh_66','lw_26','lw_32','lw_37','lw_21','rv_thon_tinh','pm_k6','rg_tranh_ruong','nong_ban_ruong_re','t_n_dia_chu_ban','t_n_khai_hoang','t_n_dien_trang_thue','t_q_dong_dien','nong631_khai_hoang','nong631_ruong_cong','d631_goa_phu_hien_dat']);
/* d9.12 KHÓA NGỮ CẢNH (kế hoạch mục 3.8; chủ dự án: sự kiện không hợp thời điểm, kể cả lúc mưu đại sự lật đổ vua): việc vui, giải trí, khoe của, kỳ ngộ lẻ không bốc khi nhà đang mưu đại sự, có tang, bị điều tra, loạn lạc hay dịch bệnh */
const FUNRE=/hội|tiệc|yến|Tết|hát|gánh|thi vật|đua|đấu|vui|lầu|ngắm|du |xuân|cưới|mừng|thọ|nhạc|cờ|trà|rượu|chợ phiên|thả|hoa|cảnh|chim|so bì|khoe|đồ cổ|bán đồ/i;
function ctxBlocked(...a){return ENGX.fn.ctxBlocked(...a)}
/* d.1.5.63 (chủ dự án 28/11, đã duyệt: kỳ ngộ và chuỗi cốt truyện mỗi nhà một lần một ván; việc đời thường vẫn lặp) */
const daGap=e=>!!((e.ky||e.opener)&&S.evn&&S.evn[e.id]);
function eligible(e,c){
  if(e.arc||e.fixed)return false;
  if(daGap(e))return false;
  if(S.journey&&c&&!c.away)return false; /* d.1.5.49: đang trên đường */
  if(ctxBlocked(e,c))return false;
  if(LANDGIVE.has(e.id)&&!landRight())return false;
  if(c.away&&!(e.job&&jobMatch(e,c)))return false;
  if(G.dt&&G.dt.oNhaChan(c,e))return false;
  if(e.once&&c.seen[e.id])return false;
  if(e.mem&&!ledOk(e,c))return false;
  if(!kyOk(e,c))return false;
  if((S.cool[e.id]||-1e9)>S.t)return false;
  {const th=EVTH[e.id];if(th&&c.th&&(c.th[th]||-1e9)>S.t-(window.EVTHEME_CD||30))return false} /* d9.12.63: cùng chủ đề (thao luyện, thư nhà…) không ra liền nhau trên một người */
  if((c.seen[e.id]||-1e9)>S.t-(e.fixed||e.arc||e.ky?(e.pcd||60):Math.max(e.pcd||0,120)))return false; /* v6.7.0-d5: sự kiện ngẫu nhiên ít nhất mười năm mới gặp lại trên cùng một người */
  if(!jobMatch(e,c))return false;
  if(!ctxOk(e,c))return false;
  if(e.ptag&&!((c.job==='quan'||c.job==='quan_ngu')&&c.post&&window.D.OFFICES[c.post]&&e.ptag.includes(window.D.OFFICES[c.post].tag)))return false;
  if(e.lvr&&c.job==='quan_ngu'&&(c.lv<e.lvr[0]||c.lv>e.lvr[1]))return false; /* v6.5.3: sự kiện quân ngũ theo cấp */
  if(e.meta&&!e.fixed&&!e.arc&&!e.ky){ /* v6.5.4: nhóm sự kiện chặn theo nơi ở và hoàn cảnh */
    const M=e.meta;
    if(awayFromHome(c)&&AWAY_BLOCK.has(M.d+'/'+M.s))return false; /* người ở nơi khác (nhậm chức, theo quan, chi họ xa) không gặp chuyện làng và mùa vụ của nhà chính */
    if(M.sit==='war'&&!(S.war||(S.w&&S.w.ph&&Object.values(S.w.ph).some(v=>v>=1))))return false;
  }
  if(e.rmin!=null&&!(c.job==='quan'&&c.lv>=e.rmin))return false;
  if(e.rmax!=null&&c.job==='quan'&&c.lv>e.rmax)return false;
  if(e.st!=null&&stg(c)<e.st)return false;
  if(e.stMax!=null&&stg(c)>e.stMax)return false;
  if(e.age&&(age(c)<e.age[0]||age(c)>e.age[1]))return false;
  if(!e.age&&!e.baby&&!e.ky&&age(c)<16&&!(e.meta&&e.meta.who==='child'))return false;
  if(e.u==='clan'&&!e.age&&!e.baby&&age(c)<16&&!(e.meta&&e.meta.who==='child'))return false; /* d.1.5.112 (save họ Quách năm 33: "Cụ già cho mượn đất" rơi vào đứa trẻ 5 tuổi): kỳ ngộ gia tộc là việc của người lớn */ /* d9.12 R9: sự kiện không ghi tuổi và không phải việc của trẻ thì không ra cho người dưới 16 (24/11 chủ dự án chọn 16, câu 3) */
  if(e.sea&&!e.sea.includes(season()))return false;
  if(e.tier&&(tierIdx()<e.tier[0]||tierIdx()>e.tier[1]))return false;
  if(e.fame&&c.fame+S.fame*0.2<e.fame)return false;
  if(e.g&&c.g!==e.g)return false;
  if(e.head&&!isHead(c))return false;
  if(e.hh&&c.hh===mainHH())return false;
  try{if(e.c&&!e.c(c))return false}catch(err){return false}
  if(e.pair){try{if(!alive().some(o=>o.id!==c.id&&!o.away&&e.pair(o,c)))return false}catch(err){return false}}
  return true;
}
/* v6.4.1.1 (admin): giống eligible() nhưng trả về điều kiện đầu tiên bị trượt; rỗng là đủ điều kiện */
function eligibleWhy(e,c){
  const T=[[()=>LANDGIVE.has(e.id)&&!landRight(),'nhà không có quan hoặc tước, không giữ được đất'],[()=>e.arc||e.fixed,'chỉ do cốt truyện gọi, không bốc ngẫu nhiên'],[()=>c.away&&!(e.job&&jobMatch(e,c)),'người này đang đi xa'],
   [()=>{const M=e.meta;if(!M||e.fixed||e.arc||e.ky)return false;return awayFromHome(c)&&AWAY_BLOCK.has(M.d+'/'+M.s)},'người này đang ở xa nhà, không gặp chuyện làng và mùa vụ'],[()=>{const M=e.meta;return !!M&&!e.fixed&&!e.arc&&!e.ky&&M.sit==='war'&&!(S.war||(S.w&&S.w.ph&&Object.values(S.w.ph).some(v=>v>=1)))},'chưa có chiến sự'],[()=>e.once&&c.seen[e.id],'chỉ xảy ra một lần, đã xảy ra'],[()=>!kyOk(e,c),'kỳ ngộ chưa đủ điều kiện (kyOk)'],
   [()=>(S.cool[e.id]||-1e9)>S.t,`đang hồi chung, còn ${(S.cool[e.id]||0)-S.t} tháng`],[()=>(c.seen[e.id]||-1e9)>S.t-(e.pcd||60),'người này mới gặp gần đây'],
   [()=>!jobMatch(e,c),'sai nghề: cần '+(e.job||[]).join(', ')],[()=>!ctxOk(e,c),'sai hoàn cảnh (ctx)'],
   [()=>e.ptag&&!((c.job==='quan'||c.job==='quan_ngu')&&c.post&&window.D.OFFICES[c.post]&&e.ptag.includes(window.D.OFFICES[c.post].tag)),'sai loại việc của chức: '+(e.ptag||[]).join(', ')],
   [()=>e.lvr&&c.job==='quan_ngu'&&(c.lv<e.lvr[0]||c.lv>e.lvr[1]),'sai cấp quân ngũ (lvr)'],[()=>e.rmin!=null&&!(c.job==='quan'&&c.lv>=e.rmin),'phẩm quá thấp'],[()=>e.rmax!=null&&c.job==='quan'&&c.lv>e.rmax,'phẩm quá cao'],
   [()=>e.st!=null&&stg(c)<e.st,'chưa đủ bậc nghề'],[()=>e.stMax!=null&&stg(c)>e.stMax,'bậc nghề quá cao'],
   [()=>e.age&&(age(c)<e.age[0]||age(c)>e.age[1]),e.age?`tuổi phải từ ${e.age[0]} đến ${e.age[1]}`:''],[()=>e.sea&&!e.sea.includes(season()),'sai mùa'],
   [()=>e.tier&&(tierIdx()<e.tier[0]||tierIdx()>e.tier[1]),'sai bậc gia tộc'],[()=>e.fame&&c.fame+S.fame*0.2<e.fame,`danh vọng chưa tới ${e.fame}`],
   [()=>e.g&&c.g!==e.g,'sai giới'],[()=>e.head&&!isHead(c),'chỉ cho gia chủ'],[()=>e.hh&&c.hh===mainHH(),'chỉ cho người ở chi họ'],
   [()=>{try{return e.c&&!e.c(c)}catch(err){return true}},'điều kiện riêng của sự kiện (c) không đạt'],
   [()=>{if(!e.pair)return false;try{return !alive().some(o=>o.id!==c.id&&!o.away&&e.pair(o,c))}catch(err){return true}},'không có người thứ hai phù hợp (pair)'],
   [()=>e.mem&&!ledOk(e,c),'thiếu ký ức cần thiết (mem)']];
  for(const [f,t] of T){let b=false;try{b=f()}catch(err){b=true}if(b)return t}return ''}
const stg=c=>c.job==='quan_ngu'?(c.lv>=6?3:c.lv>=4?2:c.lv>=2?1:0):c.m<20?0:c.m<60?1:c.m<100?2:3;
const noble=c=>(c.tuoc||0)>0||(spouseOf(c)&&(spouseOf(c).tuoc||0)>0)||S.royal;
function pickEvent(c,ky,baby){
  /* v6.4.1.3: người ở doanh trại chỉ gặp chuyện quân ngũ, không gặp chuyện nhà */
  const army=!!(c.away&&c.away.type==='army');
  const ok=EVENTS.filter(e=>(ky==null||!!e.ky===ky)&&(!baby||e.baby)&&(!army||e.job)&&(!c.flags.tuBinh||e.tb)&&eligible(e,c)); /* d.1.5.131: tù binh chỉ gặp chuyện trong ngục */if(!ok.length)return null;
  const jobEv=ok.filter(e=>e.job);
  const pool=jobEv.length&&chance(c.away?1:Math.min(0.45,0.11*jobEv.length))?jobEv:ok;
  S.evn=S.evn||{};S.evLast=S.evLast||{};
  /* v6.3.1: dòng họ nhớ sự kiện vừa xảy ra với bất kỳ ai; càng gần càng khó lặp, hồi dần sau 8 năm (kỳ ngộ: 20 năm) */
  const arcW=e=>{let w=1;const dm=e.meta&&e.meta.d;
    if(c.flags.chainUntil>S.t&&(e.ky||dm==='encounter'))w*=0.3; /* đang giữa một chuỗi thì bớt kỳ ngộ khác chen vào */
    for(const id in (S.arcs||{})){const a=S.arcs[id],d=ARC[id];if(!a||!a.on||a.end||!d||!d.theme)continue;const T=d.theme(a);if(!T)continue;
      if(T.dom&&T.dom.includes(dm))w*=T.boost||1.4;if(T.quiet&&(e.ky||dm==='encounter'||dm==='jianghu'||dm==='dynasty'))w*=T.quiet}
    return w};
  const wt=e=>{const last=S.evLast[e.id];const rec=last==null?1:clamp((S.t-last)/(e.rep||(e.ky?240:96)),0.12,1);
    return arcW(e)*(e.w||1)*(ILLEV.has(e.id)?healthMul(c):1)*({0:1.4,1:1,2:0.85,3:0.7}[e.lv]||1)*(e.td&&noble(c)?0.03:1)*(e.good?(c.duyen>60?1.6:1.2):1)*(c.seen[e.id]?1:2)*rec*(e.opener&&(S.pace||[]).filter(t=>t>S.t-12).length>=3?0.25:1)/(1+(S.evn[e.id]||0)*0.3)*(ENGX.fn.nhipW?ENGX.fn.nhipW(e):1)};
  /* d.1.5.124: bộ máy điều nhịp chọn mạch trước (gia đạo, kinh tế, quan trường…), rồi mới rút trong mạch */
  let pool2=pool;if(ENGX.fn.nhipMach)try{pool2=ENGX.fn.nhipMach(pool,c,wt,ky)||pool}catch(e){console.error(e)}
  const tot=pool2.reduce((a,e)=>a+wt(e),0);let r=Math.random()*tot;let ev=pool2[0];
  for(const e of pool2){r-=wt(e);if(r<=0){ev=e;break}}
  /* v6.4.1.3: chưa ghi nhận ở đây. Chỉ ghi lịch sử và thời gian hồi khi hộp thật sự mở (commitEv trong showPopup) */
  const data={};
  if(ev.pair){const os=alive().filter(o=>o.id!==c.id&&!o.away&&ev.pair(o,c));data.oid=pick(os).id}
  stt('pick');
  return {ev:ev.id,data,rnd:1};
}
function commitEv(c,ev){S.evn=S.evn||{};if(ev.fixed||ev.arc){S.pace=(S.pace||[]).filter(t=>t>S.t-12);S.pace.push(S.t)} /* d9.12 ARC.budget: ghi nhịp bước chuỗi */
  {const th=EVTH[ev.id];if(th){c.th=c.th||{};c.th[th]=S.t}}
  S.evLast=S.evLast||{};c.seen[ev.id]=S.t;S.evLast[ev.id]=S.t;S.cool[ev.id]=S.t+(ev.fixed||ev.arc||ev.ky?(ev.cd??(ev.ky?24:10)):Math.max(36,ev.cd??36));S.evn[ev.id]=(S.evn[ev.id]||0)+1;kyMark(ev);if(ENGX.fn.nhipGhi)try{ENGX.fn.nhipGhi(c,ev)}catch(e){}}
/* v6.4.1.3 (admin): đếm số hộp theo năm, giữ 12 năm gần nhất */
function stt(k,v){if(DRY||!S)return;const y=Math.floor(S.t/12);S.stat=S.stat||[];let o=S.stat[S.stat.length-1];
  if(!o||o.y!==y){o={y,pick:0,show:0,drop:0,auto:0,big:0,other:0,evm:0,m0:S.money};S.stat.push(o);if(S.stat.length>12)S.stat.shift()}
  o[k]=(o[k]||0)+(v==null?1:v)}

/* ================= popup ================= */
const O=document.getElementById('overlay'),M=document.getElementById('modal');
const modalOpen=()=>!O.hidden;
function openModal(html,arc,cls){if(DRY)return;dropPeek();if(HOPMO&&++HOPMO.n>1)HOPMO=null;if(html.startsWith('<div class="evband"'))cls=(cls?cls+' ':'')+'ev1';const si=html.indexOf('<!--/side-->');const two=si>=0;if(two)html=html.slice(0,si)+'<div class="mmain">'+html.slice(si+12)+'</div>';M.className='modal'+(arc?' arc':'')+(two?' two':'')+(cls?' '+cls:'');M.innerHTML=html;O.hidden=false;M.scrollTop=0;const f=M.querySelector('button:not(:disabled)');if(f)f.focus({preventScroll:true});nutDung()}
function dropPeek(){try{const x=document.getElementById('npov');if(x)x.remove()}catch(e){}} /* d.1.5.38: popup thông tin sơ bộ không được sống sót qua hộp mới hoặc khi đóng hộp */
function closeModal(){if(DRY)return;HOPMO=null;dropPeek();O.hidden=true;M.innerHTML='';nutDung();render();setTimeout(nextPopup,0)}
function nextPopup(){
  if(DRY||modalOpen()||!S||S.over)return;
  while(S.queue.length){
    const it=S.queue.shift();const c=P(it.cid);
    if(!c)continue;
    if(!inClan(c)&&it.kind!=='death')continue;
    if(it.kind==='birth'&&!c.preg)continue;
    if(it.kind!=='ev')stt('other');
    if(sel!==c.id&&page==='giapha'){sel=c.id;centerNext=true;render()}else sel=c.id;
    showPopup(it,c);return;
  }
}
/* v6.7.0-d9.2: giao diện mới (chỉ admin, BN_ADMIN.ui2). Thẻ chân dung bấm được; hồ sơ nhiều trang; kết quả có thanh; ô đất. */
const U2=()=>window.UI2&&(window.BN_ADMIN?window.BN_ADMIN.ui2:window.BN_UI2!==false)?window.UI2:null; /* 7.0.0-d.1.5.4: giao diện mới vào bản chính (không kèm avatar mới); ?ui=old để dùng giao diện cũ */
function cardInfo(p){const a=age(p);const ok=p.dead==null&&inClan(p)&&a>=16;const inc=ok?Math.round((p.job==='hiep'&&p.away&&G.gh?G.gh.net(p):earnOf(p,true))||0):null;
  return {id:p.id,g:p.g,age:a,dead:p.dead!=null||!!p.left,name:nameOf(p),tuoc:p.tuoc?TUOC[p.tuoc]:'',sub:`${relation(p)} · ${jobName(p)}${p.away?' · '+awayText(p):''}`,job:jobName(p),rel:relation(p),purse:ok&&inMain(p)?money(p.purse||0,1):'',inc,incTxt:inc==null?'':(inc>=0?'+':'')+money(inc,1)+'/tháng',av:avatarSVG(p,76)}}
function npCardInfo(...a){return ENGX.fn.npCardInfo(...a)}
function headerFor(c,other){
  {const u=U2();if(u){const arr=[].concat(other||[]).filter(Boolean);return u.header(cardInfo(c),arr.map(o=>o&&o.__npc?npCardInfo(o.n):cardInfo(o)))}}
  return `<aside class="mside"><div class="mhead">${avatarSVG(c,48)}<div><b>${esc(nameOf(c))}</b>${c.tuoc?` <span class="chip gold">${TUOC[c.tuoc]}</span>`:''}<div class="mini">${relation(c)} · ${age(c)} tuổi · ${esc(jobName(c))}${c.away?' · '+awayText(c):''}</div></div></div>
  <div class="chips">${ctChips(c)}${axChips(c)}${realTraits(c).map(traitChip).join('')}${viceChips(c)}</div>${statBlock(c,true)}</aside><!--/side-->`;
}
let AUTO_C=null,AUTO_UQ=null;
function autoChoice(...a){return ENGX.fn.autoChoice(...a)}
/* v6.4.1.5: trẻ con, người già không chọn được những việc phải đi xa */
const FAR_RE=/chu du|lên kinh|bốn phương|vạn dặm|giang hồ|du ngoạn|biên ải|ra trận|tòng quân|đi xa|viễn du|ngao du|vân du/i;
const farBad=c=>{const a=age(c);return a<14||a>=70};
/* v6.6.0: sự kiện có người thứ hai thì hiện rõ người ấy là ai, bao nhiêu tuổi, nghề gì, chỉ số nổi nhất */
function relLine(...a){return ENGX.fn.relLine(...a)}
/* d9.7 (chủ dự án 23/11, ảnh mẫu Mockup giao dien/d9.7): hộp sự kiện một cột, thẻ chân dung mọi người liên quan cạnh nhau ở đầu hộp, lựa chọn đánh số, giá bên phải; bỏ cột trái (hồ sơ nhỏ, bảy thanh chỉ số). Chỉ dùng ở bản chính; giao diện admin (ui2) giữ như cũ. */
/* d9.10: hdrEv dùng cho mọi hộp có người (infoPopup, Mối, tang lễ, hôn lễ, chuyển dạ…): ở bản chính là dải thẻ chân dung một cột, ở admin ui2 là hồ sơ cũ */
const hdrEv=(c,other)=>U2()?headerFor(c,other):(c?evBand(c,other?{who:other.id}:null):'');
function evCard(...a){return ENGX.fn.evCard(...a)}
/* d9.12: người ngoài gia tộc (sổ nhân vật S.np) hiện bằng thẻ chân dung trong hộp: data.npc là id hoặc mảng id */
function npPseudo(...a){return ENGX.fn.npPseudo(...a)}
function npSum(...a){return ENGX.fn.npSum(...a)}
function npCard(...a){return ENGX.fn.npCard(...a)}
/* d9.12.63: MỘT hàm gom mọi người liên quan tới hộp sự kiện (người nhà và NPC), quét cả các khóa dữ liệu chứa id người (who, oid, xg, oth, kid, w, hp, npc, và mọi giá trị là id người hoặc id NPC); tối đa 3 thẻ. Sửa lỗi "hai người mà chỉ hiện một". */
const ID_P=/^p[0-9a-z]{8,}$/,ID_N=/^n\d+$/;
function evPeople(...a){return ENGX.fn.evPeople(...a)}
function evBand(...a){return ENGX.fn.evBand(...a)}
/* d9.12.63: hồ sơ người ngoài gia tộc (bấm vào thẻ NPC). Không hiện mục tiêu ẩn. */
function personBrief(id){const p=CAND[id]||P(id);if(!p||typeof document==='undefined')return;const old=document.getElementById('npov');if(old)old.remove();const a=age(p);
  const L=AXES.map(x=>[x,axv(p,x[0])-50]).sort((u,v)=>Math.abs(v[1])-Math.abs(u[1])).slice(0,2).map(([x,dv])=>dv>=0?x[2]:x[3]);
  const ci=cardInfo(p);const rows=[['Nét nổi bật',L.join(', ').toLowerCase()],['Tài',`trí ${Math.floor(p.tri)}, võ ${Math.floor(p.vo)}, mị ${Math.floor(p.mi)}, EQ ${Math.floor(p.eq)}`],['Sức khỏe',Math.floor(p.suc)+'/100'],['Tâm trạng',p.tam>=70?'vui vẻ':p.tam>=45?'bình thường':p.tam>=25?'buồn phiền':'chán nản'],ci.incTxt?['Thu nhập',ci.incTxt]:null,p.flags&&p.flags.menhTen?['Mệnh phụ',p.flags.menhTen]:null,p.tuoc?['Tước',TUOC[p.tuoc]]:null,p.away?['Hiện',awayText(p)]:null,p._cand?['Gia thế',famLine(p)]:null,p._cand&&traitsOf(p).filter(t=>!TRAITS[t].ct).length?['Đặc điểm',traitsOf(p).filter(t=>!TRAITS[t].ct).slice(0,4).map(t=>TRAITS[t].n).join(', ')]:null].filter(Boolean);
  const d=document.createElement('div');d.id='npov';d.className='npov';
  d.innerHTML=`<div class="npbox" role="dialog" aria-label="Thông tin sơ bộ"><button type="button" class="npx" aria-label="Đóng">×</button><div class="nphead"><span class="npav">${avatarSVG(p,84)}</span><div><b>${esc(nameOf(p))}</b><small>${a} tuổi · ${esc(relation(p))} · ${esc(jobName(p))}</small></div></div>${rows.map(r=>`<div class="nprow"><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join('')}${p._cand?'':`<div class="npfull"><button type="button" class="btn" data-npfull="${p.id}">Xem hồ sơ đầy đủ</button></div>`}</div>`;
  document.body.appendChild(d);const close=()=>{const x=document.getElementById('npov');if(x)x.remove()};
  d.addEventListener('click',e=>{if(e.target===d||(e.target.closest&&e.target.closest('.npx')))return close();const f=e.target.closest&&e.target.closest('[data-npfull]');if(f){close();try{openSheet(f.dataset.npfull);SH().classList.add('top')}catch(er){console.error(er)}}})}
function npSheet(...a){return ENGX.fn.npSheet(...a)}
if(typeof document!=='undefined')document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ncard]');if(!b||!S)return;e.preventDefault();e.stopPropagation();try{npSheet(b.dataset.ncard)}catch(er){console.error(er)}},true);

/* d9.12 (luật R3): mọi kết quả làm đổi quan hệ với họ khác/danh gia đều hiện dòng "Quan hệ với X ±n", kể cả sự kiện cũ gọi rel0/rel+= trực tiếp: chụp trước, so sau */
function relSnap(...a){return ENGX.fn.relSnap(...a)}
function relDiffTxt(...a){return ENGX.fn.relDiffTxt(...a)}
/* d.1.5.137 (Tin 82): tên họ khác để dạng "họ Hạng", đứng đầu câu thì viết hoa */
const hoaHo=t=>typeof t==='string'?t.replace(/(^|[.!?]\s+)((?:<[^>]+>)*)họ (?=(?:<[^>]+>)*\p{Lu})/gu,'$1$2Họ '):t;
function choicePopup(c,eyebrow,title,text,opts,arc,data,evId){
  text=hoaHo(text);
  if(window.BN_LOI){title=window.BN_LOI(title);text=window.BN_LOI(text)} /* d.1.5.53: ở tiểu quốc vua chỉ xưng vương */
  if(DRY)return;
  data=data||{};
  if(AUTO_C&&AUTO_C===c){AUTO_C=null;const uq=AUTO_UQ;AUTO_UQ=null;if(autoChoice(c,title,opts,data,uq)){HOPMO=null;return}}
  AUTO_C=null;AUTO_UQ=null;
  if(evId&&farBad(c)){const keep=opts.filter(o=>!FAR_RE.test(String(o.l||'')+' '+String(o.s||'')));if(keep.length)opts=keep}
  const ok=opts.filter(o=>{try{return (!o.c||o.c(c,data))&&(!evId||optOk(c,o))}catch(e){return false}});
  if(!ok.length)ok.push({l:'Cho qua',f:()=>'Mọi chuyện trôi qua.'});
  // người ra mặt: trẻ con gặp chuyện thì người lớn đứng ra, tỉ lệ theo chỉ số người lớn
  const kidCase=age(c)<16&&ok.some(o=>o.h);
  let helpers=[];
  if(kidCase){helpers=home().filter(p=>p.id!==c.id&&age(p)>=16&&!p.away&&(p.hh===c.hh||isHead(p))&&(c.parents.includes(p.id)||isHead(p)||['ae','chau'].includes(kin(c,p))));
    if(!helpers.length)helpers=[c];
    const spec=ok.find(o=>o.h&&o.r);const score=p=>spec?prob(p,spec.r[0],spec.r[1]):p.eq;
    if(!data.hp||!helpers.some(p=>p.id===data.hp))data.hp=helpers.slice().sort((a,b)=>score(b)-score(a))[0].id}
  const hp=kidCase?P(data.hp):null;
  const who=o=>o.h&&hp?hp:c;
  const probs=ok.map(o=>o.r?prob(who(o),o.r[0],o.r[1]):null);
  const AD=window.BN_ADMIN; /* v6.4.1.1: chỉ có ở admin.html */
  const pv=false?ok.map((o,i)=>{if(o.go)return null;try{return previewOpt(evId,c.id,data,opts.filter(x=>{try{return !x.c||x.c(c,data)}catch(e){return false}}).indexOf(o))}catch(e){return null}}):[];
  const pvTxt=p=>!p?'':p.f!=null?`<small class="pv">→ ${esc(p.f)}</small>`:`<small class="pv"><span class="up">Thành:</span> ${esc(p.y||'?')}${p.n?` · <span class="down">Bại:</span> ${esc(p.n)}`:''}</small>`;
  const ky=evId&&EVMAP[evId]&&EVMAP[evId].ky;
  /* 7.0.0-d.1.5.12 (chủ dự án 24/11, ảnh tham khảo): giao diện mới đưa TÊN SỰ KIỆN và NGÀY THÁNG lên đầu thẻ thành một dải tiêu đề một dòng (cắt bằng dấu ba chấm), bỏ nhãn loại việc và tiêu đề lớn khỏi thân hộp để hộp gọn, không tràn màn hình */
  openModal(`${U2()?`<div class="evtitle"><b title="${esc(title)}">${esc(title)}</b><small>${esc(eyebrow)} · ${dateStr(S.t)}</small></div>`:''}${U2()?headerFor(c,(()=>{const ev=evPeople(c,data,text);return ev.L.filter(p=>p.id!==c.id).concat(ev.NL.map(n=>({__npc:1,n})))})())+kinStrip(c,data):evBand(c,data,text)}<div class="evbody">${U2()?'':`<span class="eyebrow">${eyebrow} · ${dateStr(S.t)}</span><h2>${esc(title)}</h2>`}<p>${text}</p>${U2()?relLine(data,c):''}</div>
   ${kidCase&&helpers.length>1?`<div class="helper"><span>Người ra mặt</span><div class="seg">${helpers.map(p=>`<button class="btn" data-hp="${p.id}" aria-pressed="${p.id===data.hp}">${esc(p.given)} <small>${KIN_N[kin(c,p)]||''}</small></button>`).join('')}</div></div>`:kidCase&&hp&&hp.id!==c.id?`<div class="helper"><span>Người ra mặt: <b>${esc(hp.given)}</b></span></div>`:''}
   <div class="choices">${ok.map((o,i)=>`<button class="btn${U2()?'':' evch'}" data-ch="${i}">${U2()?'':`<span class="chno">${i+1}</span>`}<span class="chl"><strong>${esc(o.l)}${o.h&&hp&&hp.id!==c.id?` <small class="muted">· ${esc(hp.given)}</small>`:''}</strong></span>${o.price?(U2()?`<small>${esc(o.price)}</small>`:`<span class="chpr">${esc(o.price)}</span>`):''}${evId&&!isHead(c)&&vioOf(o)?`<small class="down">Phạm gia quy: ${esc(RULES[vioOf(o)].n)}</small>`:''}${pvTxt(pv[i])}${AD&&AD.odds?`<small class="adodds">${probs[i]!=null?`Tỉ lệ thành ${Math.round(probs[i]*100)}%`:'Không gieo xúc xắc'}</small>`:''}</button>`).join('')}</div>
`,arc,(U2()?'':'ev1 ')+(ky?'ky':''));
  M.querySelectorAll('[data-hp]').forEach(b=>b.onclick=()=>{data.hp=b.dataset.hp;if(HOPMO&&HOPMO.n===1)HOPMO.n=0;/* d.1.5.136: đổi người ra mặt là vẽ lại cùng một hộp */choicePopup(c,eyebrow,title,text,opts,arc,data,evId)});
  M.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{
    HOPMO=null;const i=+b.dataset.ch;const o=ok[i];let r;popOpt(c,o);if(evId)optTook(c,o);
    if(o.go){const truoc=M.innerHTML;o.go(c,data);if(M.innerHTML===truoc){closeModal();setTimeout(nextPopup,0)}return} /* d.1.5.54: bước sau không mở được hộp mới (nhà đã dời đi, không còn người đứng ra) thì đóng hộp, không kẹt */
    const m0=S.money;const fm0=FXMN;const rs0=relSnap();const fl0=FXLEAD;FXLEAD=c;curEvSet(evId,title,o.l,c.id); /* d.1.5.112: dòng của người thứ hai ghi tên */
    try{
      if(o.r){const p=probs[i];const x=AD&&AD.rollX?AD.rollX(p,o):Math.random();
        if(x<p){r=(o.yy&&x<p*0.18)?'<b>Đại thành công!</b> '+o.yy(c,data):o.y(c,data)}
        else{r=(o.nn&&x>1-(1-p)*0.2)?'<b>Thảm bại!</b> '+o.nn(c,data):o.n(c,data)}}
      else r=o.f(c,data);
    }catch(e){console.error(e);r='Mọi chuyện trôi qua.'}finally{FXLEAD=fl0;curEvSet(null)}
    if(S.over)return;
    if(evId){stt('evm',S.money-m0);ruleHit(c,o,true)}
    r=hoaHo(withLead(c,o,r));r+=tienAn(m0,fm0,r);ledEv(c,evId,o,data);r+=relDiffTxt(rs0,r);r+=arcTouch(c,evId);
    if(o.h&&hp&&hp.id!==c.id)r=`<i>${esc(hp.given)} ra mặt.</i> `+r;
    const axd=o.ax||autoAx(o.l);if(axd&&c.dead==null)r+=shiftAx(c,axd);
    log(`${nameOf(c)} · ${title}: ${r}`,/class="down"/.test(r)&&!/class="up"/.test(r)?'hi':'gd');
    M.querySelector('.choices').outerHTML=`<div class="result">${r}</div><div class="choices"><button class="btn primary" data-ok>Tiếp tục</button></div>`;
    const hl=M.querySelector('.helper');if(hl)hl.remove();
    const nn=M.querySelector('.note');if(nn)nn.remove();
    const okb=M.querySelector('[data-ok]');
    okb.onclick=()=>{if(S.over)return;if(c.suc<=0&&c.dead==null)die(c,'không qua khỏi');closeModal()};
    {const u=U2();if(u)u.result(M,c.id)}
    okb.focus();
    if(AD&&AD.onResult)AD.onResult();
  });
  if(AD&&AD.onChoice)AD.onChoice({c,ok,probs,evId,data,opts});
}
/* v6.1: kết quả luôn có một câu dẫn trước phần cộng trừ */
/* v6.7.0-d6: cốt truyện đang chạy có thể nhận một dấu nhỏ từ sự kiện thường vừa xảy ra (ARC.<id>.touch), tối đa mỗi sáu tháng một lần */
function arcTouch(...a){return ENGX.fn.arcTouch(...a)}
function withLead(c,o,r){
  r=r||'';const plain=r.replace(/<span class="fx">[\s\S]*$/,'').replace(/<[^>]+>/g,'').trim();
  if(plain.length>=4)return r;
  const l=String(o.l||'').replace(/\s*\([^)]*\)\s*$/,'').replace(/^Thôi,\s*/,''); /* d.1.5.139: "Thôi, ở lại" kể là "Khanh ở lại."; nút thoát trơn thì một câu chung */
  if(/^(thôi|cho qua|bỏ qua)$/i.test(l))return 'Chuyện dừng ở đó.'+(r?' '+r:'');
  /* d.1.5.112 (save họ Quách: "Ánh Thiến (8 tuổi) kèm con học buổi tối"): sự kiện của trẻ dưới 16 thì lựa chọn là việc của cha mẹ, người đứng tên là cha hay mẹ đang ở nhà, không thì gia chủ */
  const ai=age(c)<16?(alive().find(p=>(c.parents||[]).includes(p.id)&&!p.away&&inClan(p))||P(S.head)||c):c;
  const lead=l?`${esc(ai.given)} ${esc(l.charAt(0).toLowerCase()+l.slice(1))}.`:'Mọi chuyện trôi qua.';
  return lead+(r?' '+r:'');
}
/* d9.6 Q11: chọn người nhà thật cho việc phải bỏ người (chủ dự án 22/11, sự kiện vua ban thưởng kèm điều kiện 'gửi con vào kinh' trước đây chỉ là chữ).
   kinList(c,lọc): người nhà chính đang ở nhà, từ 12 tuổi, không phải người ở rể, qua bộ lọc. pickKin(c,{title,text,list,cb,none}): hộp liệt kê từng người kèm tuổi, nghề, quan hệ, chỉ số, đặc tính; người chơi chọn một người rồi cb(w) chạy và trả kết quả (chuỗi HTML); có nút Thôi. */
function kinList(...a){return ENGX.fn.kinList(...a)}
function pickKin(c,cfg){const L=cfg.list||kinList(c,cfg.filter);
  if(!L.length){infoPopup(c,cfg.eyebrow||'Việc nhà',cfg.title,cfg.none||'Trong nhà không có ai hợp để đảm nhận việc này.');return}
  const row=p=>`<button class="btn pkrow" data-pk="${p.id}">${pview(p,44)}<span><strong>${esc(nameOf(p))} · ${age(p)} tuổi · ${esc(jobName(p))}</strong><small>${esc(relation(p))} · Trí ${Math.floor(p.tri)} · Võ ${Math.floor(p.vo)} · Sức khỏe ${Math.floor(p.suc)} · Mị lực ${Math.floor(p.mi)} · EQ ${Math.floor(p.eq)} · Tâm trạng ${Math.floor(p.tam)}${traitsOf(p).length?' · '+esc(traitsOf(p).slice(0,3).map(x=>TRAITS[x]?TRAITS[x].n:x).join(', ')):''}${p.spouse&&spouseOf(p)&&inClan(spouseOf(p))?' · đã có vợ chồng':''}</small></span></button>`;
  openModal(`${hdrEv(c)}<span class="eyebrow">${cfg.eyebrow||'Việc nhà'} · ${dateStr(S.t)}</span><h2>${esc(cfg.title)}</h2><p>${cfg.text||'Chọn một người trong nhà. Người ấy sẽ thật sự đảm nhận việc này và chịu hậu quả của nó.'}</p><div class="choices">${L.map(row).join('')}<button class="btn ghost" data-pk="">Thôi, không làm</button></div>`);
  M.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{const id=b.dataset.pk;if(!id){closeModal();return}const w=P(id);if(!w)return;let r='';try{r=cfg.cb(w)||''}catch(e){console.error(e);r='Mọi chuyện trôi qua.'}
    if(S.over)return;log(`${nameOf(c)} · ${cfg.title}: ${nameOf(w)}. ${String(r).replace(/<[^>]+>/g,' ').slice(0,160)}`,'gd');infoPopup(c,cfg.eyebrow||'Việc nhà',cfg.title,r,null,w)})}
/* d9.10: việc lớn (BIGS, bigP, bigWait, bigAvail, bigMenu, bigDone) nay ở engine-x.js; engine giữ mảng BIGS dùng chung và các hàm gọi chuyển. */
const BIGS=[];
function bigAvail(c){return ENGX.fn.bigAvail(c)}
function bigMenu(c){return ENGX.fn.bigMenu(c)}
function bigDone(c){return ENGX.fn.bigDone(c)}
/* d9.6 Q15: hộp sự kiện hiện ảnh đại diện của MỌI người liên quan (người chính, người thứ hai, người được chọn), bấm vào ảnh để xem đặc điểm người ấy ngay lúc chọn. Dùng ảnh đại diện hiện tại, giữ màu hiện tại. */
const pview=(p,sz)=>`<span class="pview" role="button" tabindex="0" data-pcard="${p.id}" title="Bấm để xem đặc điểm">${avatarSVG(p,sz||44)}</span>`;
function kinStrip(...a){return ENGX.fn.kinStrip(...a)}
if(typeof document!=='undefined')document.addEventListener('click',e=>{if(U2())return;const b=e.target.closest&&e.target.closest('[data-pcard]');if(!b||!S)return;e.preventDefault();e.stopPropagation();try{if(b.closest('.evband')){personBrief(b.dataset.pcard)}else{openSheet(b.dataset.pcard);SH().classList.add('top')}}catch(er){console.error(er)}},true); /* d9.7: hồ sơ mở từ thẻ nổi lên trên hộp sự kiện (trước nằm sau, không xem không tắt được) */
function infoPopup(c,eyebrow,title,text,after,other){
  if(window.BN_LOI){title=window.BN_LOI(title);text=window.BN_LOI(text)}
  if(DRY)return;
  openModal(`${c?hdrEv(c,other):''}<span class="eyebrow">${eyebrow}</span><h2>${esc(title)}</h2><p>${text}</p><div class="choices"><button class="btn primary" data-ok>Tiếp tục</button></div>`);
  M.querySelector('[data-ok]').onclick=()=>{if(after)after();if(S&&!S.over)closeModal()};
}
/* v6.7.0-d7.5: nhật ký popup cho kiểm thử: mỗi popup được gọi ra ghi [tháng, id người, loại, id sự kiện, lựa chọn, tuổi, nghề, giới, tự quyết, id người thứ hai]; lựa chọn điền sau khi chọn. Người chơi không thấy. */
function popLog(it,c,lai){if(DRY||!S||!c)return;S.evl=S.evl||[];if(lai)for(let i=S.evl.length-1,n=0;i>=0&&n<40;i--,n++){const e=S.evl[i];if(e[1]===c.id&&e[2]===it.kind&&e[3]===(it.ev||'')&&e[4]==null)return POPROW=e} /* d.1.5.136: hộp hiện lại sau khi nạp, dùng dòng đã ghi */const d=it.data||{};const o2=d.oid||d.who||d.xg||d.oth||null;
  const le=[S.t,c.id,it.kind,it.ev||'',null,age(c),c.job||'',c.g==='nữ'?'f':'m',isCtrl(c)?0:1,o2];S.evl.push(le);
  if(S.evl.length>9000)S.evl.splice(0,1000);return POPROW=le} /* d.1.5.24: trả về dòng vừa ghi để việc bị bỏ qua (không hiện hộp) thì xóa đúng dòng ấy */
function popSkip(c){if(DRY||!S||!S.evl||!c)return;for(let i=S.evl.length-1,n=0;i>=0&&n<40;i--,n++){const e=S.evl[i];if(e[1]===c.id&&e[4]==null){e[4]='(bỏ qua)';return}}}
/* kiểm tra sau ván: đối chiếu từng popup đã gọi với điều kiện của sự kiện tại thời điểm gọi */
function ledCheck(...a){return ENGX.fn.ledCheck(...a)}
let POPROW=null; /* d.1.5.137: hộp của người này mà gia chủ đứng ra chọn (xin thêm gia quy) trước đây để trống, rồi lựa chọn của hộp sau ghi nhầm vào */
function popOpt(c,o){if(DRY||!S||!S.evl||!c)return;if(POPROW){const e=POPROW;POPROW=null;if(e[4]==null&&S.evl.includes(e)){e[4]=String(o&&o.l||'').replace(/<[^>]*>/g,'').slice(0,40);return}}for(let i=S.evl.length-1,n=0;i>=0&&n<40;i--,n++){const e=S.evl[i];if(e[1]===c.id&&e[4]==null){e[4]=String(o&&o.l||'').replace(/<[^>]*>/g,'').slice(0,40);return}}}
const FIXCD={tie_an_nhan_tra:[36,120],tie_quy_nhan_giup:[36,120],tie_ket_nghia_giup:[36,120],tie_ban_nho:[24,96],w63_duong_xa:[12,60],w63_thue_luong:[12,24],w63_giac_tran:[12,24],w63_chay_loan:[12,36],w63_ti_nan:[12,24],wlo_buon:[12,60], /* d.1.5.116 (Tin 72): thương đoàn ghé, một người gặp lại cách ít nhất 5 năm */tc_cuop_duong:[24,120],rg_tranh_cai:[12,48],rg_chen_ep:[18,60],hg_n_tindon:[18,48],hg_n_thu:[36,120],hg_n_thuonglai:[36,120],thu_lam_thu:[36,120]};
/* d.1.5.43: người quen chỉ đến xin giúp khi thân (từ 40), quen đã lâu, và đang thật sự sa sút */
const ASKIDS=new Set(['np_sa_co','tie_ban_nho','tie_lang_gieng']);
function askOk(n){return !!(n&&n.ok!==0&&(n.rel||0)>=40&&n.sa!=null&&S.t-n.sa<=60&&S.t-(n.t||0)>=12)}
/* người trong nhà đang làm ăn buôn bán (chủ cơ sở, buôn gánh, tiểu nhị, người trông cơ sở) */
function traders(){return alive().filter(p=>inClan(p)&&age(p)>=16&&!p.away&&(['chu','hangrong','tieunhi'].includes(p.job)||(S.biz||[]).some(b=>b.owner===p.id||b.mgr===p.id)))}
function showPopup(it,c){
  HOPMO=HOPGIU.includes(it.kind)?{it,n:0,S}:null;
  const lai=!!it.hien;delete it.hien;
  const logE=popLog(it,c,lai);
  const skip=()=>{if(logE&&S&&S.evl){const i=S.evl.lastIndexOf(logE);if(i>=0)S.evl.splice(i,1)}setTimeout(nextPopup,0)}; /* d.1.5.24 (chủ dự án 25/11: 'tao không hề chọn bỏ qua'): việc bị chặn trước khi hiện hộp không phải popup, xóa khỏi nhật ký thay vì gán nhầm '(bỏ qua)' cho dòng khác */
  /* v6.4.1.5: hộp mốc chỉ số, mốc thông thạo của người ngoài quyền điều khiển cũng tự quyết */
  AUTO_C=(['ms','mm','preg','sick','retire','job','job18','law'].includes(it.kind)&&!isCtrl(c))?c:null;
  AUTO_UQ=null;if(!AUTO_C&&['preg','sick'].includes(it.kind)&&ENGX.fn.uqMuc){const mu=ENGX.fn.uqMuc('benh');if(mu!=='hoi'){AUTO_C=c;AUTO_UQ={uq:mu,max:Math.max(1,S.money)*0.1}}} /* d.1.5.107: nhóm Bệnh, thai sản đã ủy quyền */ /* v6.6.0: người ngoài quyền điều khiển tự quyết cả chuyện thai sản, bệnh, hưu, nghề */
  if(it.kind==='ev'&&it.data&&it.data.xg){const p=P(it.data.xg);if(p&&p.outSp){if(it.ev==='v62_xg_bi_bat_nat'){p.outSp.coi=1;p.outSp.nhin=1}if(it.ev==='v62_xg_ly_hon_ve')p.outSp.back=1}}
  switch(it.kind){
    case 'ev':{const ev=EVMAP[it.ev];if(!ev){skip();return}const d=it.data||{};const ep=d._force||lai; /* d.1.5.136: bị ép, hay hiện lại sau khi nạp: đã qua mọi cửa xét ở lần hiện đầu */
      /* d.1.5.59: đang đi đường thì chuyện gắn với nha môn, phố phường, làng xóm đợi tới nơi mới xảy ra */
      if(S.journey&&!c.away&&!ep&&HOAN_DI.test(it.ev)){later(c,it.ev,S.journey.left+1,d);skip();return}
      if(d.npc&&!ep&&!/^np_(qua_doi|bao_an|bao_thu)|nho_on|gio|tang/.test(it.ev)){try{const nn=G.tie.get(d.npc);if(nn&&(nn.ok===0||nn.dead!=null)){skip();return}}catch(er){}} /* d.1.5.22 (chủ dự án 25/11: người đã mất vẫn tham gia sự kiện): NPC chết giữa lúc xếp hàng và lúc hiện hộp thì bỏ sự kiện */
      if(window.BN_TRIEU&&window.D.curNat()!=='trieu'&&(window.BN_TRIEU.has(it.ev)||/^pm_/.test(it.ev))){skip();return} /* d.1.5.50: chuyện riêng của Đại Nguyễn */
      if(window.BN_DIA&&!window.BN_DIA.ok(it.ev,c)){skip();return} /* d.1.5.47: sai thành, sai khu vực thì bỏ, kể cả việc đã hẹn */
      if(!ep){if(window.BN_OFF&&window.BN_OFF.has(it.ev)){skip();return} /* d.1.5.43 */
        if(window.BN_TIERBLOCK&&window.BN_TIERBLOCK.has(it.ev)&&tierIdx()<2){skip();return} /* thường dân không bị họ khác cầu cạnh, không diện kiến quốc công, phiên vương */
        if(window.BN_DISPUTE&&window.BN_DISPUTE.has(it.ev)&&!traders().length){skip();return}
        if(ASKIDS.has(it.ev)&&!askOk(d.npc&&G.tie.get(d.npc))){skip();return}}
      if(d.lo&&!ep&&window.BN_WLO&&!window.BN_WLO.cua(d.lo)){skip();return} /* d.1.5.124: hộp gắn một đoàn người (world-lo.js) mà đoàn đã tới nơi, tan trước khi hộp mở thì bỏ (wlo_pchien đọc đoàn không còn làm treo hộp) */
      if(ev.job&&!ep&&!jobMatch(ev,c)){skip();return} /* d9.12.68: nghề đổi giữa lúc xếp hàng và lúc hiện hộp */
      {const rc=FIXCD[it.ev];if(rc&&!ep){const k1='fcd|'+it.ev,k2=k1+'|'+c.id;if((S.cool[k1]||-1e9)>S.t||(S.cool[k2]||-1e9)>S.t){if(d.npc&&(d._dly||0)<4)later(c,it.ev,12,Object.assign({},d,{_dly:(d._dly||0)+1}));skip();return}S.cool[k1]=S.t+rc[0];S.cool[k2]=S.t+rc[1]}} /* d9.12.69: chống lặp cho việc cố định hay lặp (save họ Công Tôn: tie_an_nhan_tra 10 lần, 2 lần cùng tháng; w63_duong_xa cách 3 tháng; tc_cuop_duong cách 4 tháng): [tháng giữa hai lần trong cả nhà, tháng trên cùng một người] */
      if(it.ev==='bat_linh'&&(c.away||c.job==='quan_ngu')){skip();return}
      if(/^tc_/.test(it.ev)&&!(S.dyn&&S.dyn.cr)){skip();return}
      /* v6.7.0-d5.1: sự kiện cố định do hệ thống khác gọi thẳng (nhà chật, thời thế, sứ giả...) cũng phải cách nhau mười năm; bước nối tiếp trong chuỗi (có dữ liệu kèm theo) thì không bị chặn */
      if(ev.fixed&&!ev.arc&&!it.rnd&&!ep&&/^(gt_|hg_n_|hg_a_|tt_|v62_|v6_)/.test(it.ev)&&Object.keys(d).length===0){const kk='fx|'+it.ev;if((S.cool[kk]||-1e9)>S.t){skip();return}S.cool[kk]=S.t+120}
      /* quan hệ với họ khác: cùng một họ thì mười năm, nói chung thì hai năm rưỡi giữa hai lần */
      if(ev.fixed&&!ev.arc&&!it.rnd&&!ep&&/^(rg_|w63_ho_|hg_n_|hg_a_)/.test(it.ev)&&!/tra_no|tra_han|khat|lai_|_tra/.test(it.ev)){const k1='fx|'+it.ev+'|'+JSON.stringify(d),k2='fx|'+it.ev;if((S.cool[k1]||-1e9)>S.t||(S.cool[k2]||-1e9)>S.t){skip();return}S.cool[k1]=S.t+120;S.cool[k2]=S.t+30} /* v6.7.0-d4: bước tranh ngôi chỉ mở khi khủng hoảng còn đó */
      if(ev.ct&&(ctRank(c,ev.ct[0])>=ev.ct[1]||c.away||c.dead!=null)){skip();return}
      if(d.oid){const o=P(d.oid);if(!o||!inClan(o)){skip();return}}
      if(d.xg){const o=P(d.xg);if(!o||o.dead!=null||!o.left){skip();return}}
      if(d.who){const o=P(d.who);if(!o||!inClan(o)){skip();return}}
      try{if(!ep&&ev.c&&!ev.c(c,d)&&!ev.arc&&!ev.fixed){skip();return}}catch(e){skip();return}
      /* v6.4.1.3: sự kiện bốc ngẫu nhiên được xét lại đủ điều kiện lúc mở hộp; không còn hợp lệ thì bỏ, không tốn thời gian hồi */
      gonNghe(); /* d.1.5.73 */
      if(G.dt&&!ep){const kq=G.dt.chan(c,ev,it);if(kq!=='qua'){stt('drop');skip();return}}
      if(G.gh&&!ep){const kq=G.gh.chan(c,ev,it);if(kq!=='qua'){stt('drop');skip();return}} /* d.1.5.84: người đi giang hồ không gặp chuyện ở quê */ /* d.1.5.65: chuyện ở quê không tới tay người ở doanh trại; có người lớn ở nhà thì chuyển cho họ */
      if(it.rnd&&!ep){let okE=false;try{okE=eligible(ev,c)}catch(e){}if(!okE||(c.away&&c.away.type==='army'&&!ev.job)){stt('drop');skip();return}commitEv(c,ev)}
      const txt=(typeof ev.x==='function'?ev.x(c,d):ev.x)+thongGiaCau(it.ev,d);
      const opts=typeof ev.o==='function'?ev.o(c,d):ev.o;
      const ttl=typeof ev.t==='function'?ev.t(c,d):ev.t;
      /* v6.7.0-d5: một lựa chọn duy nhất, không xúc xắc, không tiền: không bắt người chơi bấm, ghi vào nhật ký */
      if(!window.BN_ADMIN&&Array.isArray(opts)&&opts.length===1&&!opts[0].r&&!opts[0].c&&!opts[0].go&&typeof opts[0].f==='function'&&!ev.arc&&!/^(pm|pc|vp|vpv|tk|tc)_/.test(it.ev)){let res='';try{res=String(opts[0].f(c,d)||'')}catch(e){}/* d.1.5.112 (save họ Quách: "ang năm có thi Hội", năm dòng chỉ có tên sự kiện): \s+ chứ không phải s+; kết quả rỗng (sự kiện mất dữ liệu) thì không ghi */
        if(res.replace(/<[^>]+>/g,'').trim())log(`${ttl}: ${res.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()}`.slice(0,220),'gd');skip();return}
      /* v6.4.1.3: người chơi không điều khiển người này thì người ấy tự quyết theo tính cách */
      if(!d._force&&!isCtrl(c)&&autoEv(c,ev,d,ttl,txt,opts))return;
      if(!d._force&&ENGX.fn.uqGiao&&ENGX.fn.uqGiao(c,ev,it,d,ttl,txt,opts))return; /* d.1.5.107: việc gia chủ đã ủy quyền theo chính sách */
      if(!lai)stt('show');if(window.BN_ADMIN&&!lai){S.evc=S.evc||{};S.evc[it.ev]=(S.evc[it.ev]||0)+1;S.evp=S.evp||{};const kk=c.id+'|'+it.ev;S.evp[kk]=(S.evp[kk]||0)+1;if(Array.isArray(opts)&&opts.length<=1){S.ev1=S.ev1||{};S.ev1[it.ev]=1}}
      choicePopup(c,ev.k||(ev.arc?'Cốt truyện':ev.ky?'Kỳ ngộ':'Sự kiện'),ttl,txt,opts,ev.arc,d,ev.id);break}
    case 'vio':return vioPopup(c,it);
    case 'letter':return letterPopup(c);
    case 'ruleRemind':if(G.dt&&G.dt.linh(c)&&!G.dt.nguoiLonONha(c).length){skip();return}return ruleRemindPopup(c); /* d.1.5.65: không còn ai ở nhà thì không có gia quy để bàn */
    case 'ms':if(!c.brk&&gateCap(c,it.k)===it.t)return msPopup(c,it.k,it.t);skip();return;
    case 'ttl':return ttlPopup(c,it);
    case 'wpend':return wpPopup(it);
    case 'big':if(c.viec||true)return bigDone(c);skip();return;
    case 'thienco':if(!c.brk)return thiencoPopup(c,it);skip();return;
    case 'ly':return lyPopup(c,it);
    case 'tumat':return tumatPopup(c,it);
    case 'oan':if(inClan(c)&&(c.oan||0)>=40)return oanPopup(c);skip();return;
    case 'chuno':return chunoPopup(c,it.st);
    case 'tranhvi':return tranhviPopup(c,it);
    case 'rulechg':if(isHead(c))return rulechgPopup(c,it);skip();return;
    case 'ruleprop':if(inClan(c))return rulepropPopup(c,it);skip();return;
    case 'ruleforce':return ruleforcePopup(c,it);
    case 'vuotsinh':return vuotsinhPopup(c,it);
    case 'namekid':return namekidPopup(c,it);
    case 'mm':if(!['none','vua','huu'].includes(c.job))return mmPopup(c,it.t);skip();return;
    case 'promo':if(c.job==='quan'){if(G.kc)G.kc.nang(c);skip();return} /* d.1.5.88: quan văn không tự xin thăng; lời nói đỡ tính như một lần vượt chỉ tiêu */
      if(c.job==='quan_ngu'&&G.kc){if(canPromote(c))G.kc.voXet(c);skip();return} /* d.1.5.88: thượng quan thật xét lên cấp */
      if(canPromote(c))return promoPopup(c);skip();return;
    case 'post':if(inPost(c)&&seatOfC(c)===it.key)return postPopup(c,it.key);skip();return;
    case 'term':if(isOff(c))termAuto(c);skip();return;
    case 'office':if(G.kc){if(c.job==='quan_ngu'&&c.lv>=3&&!c.seat)G.kc.boVo(c);skip();return} /* d.1.5.88: ghế do bộ bổ, không tự chọn */
      if(isOff(c)||(c.job==='quan_ngu'&&c.lv>=3))return officePopup(c);skip();return;
    case 'resign':if(c.job==='quan')return resignPopup(c);if(c.job==='quan_ngu')return dischargePopup(c);skip();return;
    case 'retire':return retirePopup(c);
    case 'sick':return sickPopup(c);
    case 'exam':if((OFFJ.includes(c.job)||!!c.seat)){c.exam=null;skip();return}if(c.exam&&c.exam.stage===it.stage)return examPopup(c,it.stage,it.round||0);skip();return;
    case 'vexam':if(c.vexam&&!c.away&&!['quan','quan_ngu','vua'].includes(c.job))return vexamPopup(c,it.round);skip();return;
    case 'job18':if(c.job==='none'&&!c.away&&!(c.tuoc>0))return jobChoice(c,true);skip();return;
    case 'job':if(c.job==='none'&&!c.away&&!(c.tuoc>0)&&!(c.flags.jobRetry>S.t+1))return jobChoice(c,false);skip();return;
    case 'ask':if(inClan(c)&&!c.away)return askPopup(c,it.t);skip();return;
    case 'conflict':return conflictPopup(it);
    case 'vice':return vicePopup(P(it.by),c,it.k);
    case 'school':if(!isCtrl(c)){schoolAuto(c,it.lvl);skip();return}return schoolPopup(c,it.lvl);
    case 'law':return lawPopup(c,it);
    case 'preg':if(c.preg)return pregPopup(c);skip();return;
    case 'birth':if(c.preg){if(!isCtrl(c)){AUTO_B=true;const mw=MIDWIFE[1];doBirth(c,mw[2],mw[3],mw[0]);return}
      {const uw=ENGX.fn.uqDe?ENGX.fn.uqDe(c,birthMW(c)):null;if(uw){S.money-=uw[1]?mmF(uw[1]/10):0;log(`${nameOf(c)} trở dạ · việc đã giao: mời ${uw[0].toLowerCase()}.`);doBirth(c,uw[2],uw[3],uw[0]);return}} /* d.1.5.107: nhóm Bệnh, thai sản đã ủy quyền; hộp kết quả sinh vẫn hiện */
      return birthPopup(c)}skip();return;
    case 'wed':{const q=P(it.pid);if(q&&q.dead==null&&inClan(c)){return weddingPopup(c,q,it.free)}skip();return}
    case 'death':return deathPopup(c,it.cause);
    case 'heir':return heirPopup();
    case 'trade':return tradeReturn(c,it.trip);
    case 'raise':return raisePopup(it);
    case 'raiseY':return raiseYPopup(it);
    case 'haubo':return hauBoPopup(c);
    case 'brEnd':return brEndPopup(c,it);
    case 'coro':return coroPopup();
    case 'reward':return rewardPopup(c,it.what);
    case 'bhelp':if(S.hh[it.hh]&&S.hh[it.hh].money<0)return branchHelpPopup(c,it.hh);skip();return;
    case 'headseat':return headSeatPopup(c);
    case 'honsu':return ENGX.fn.honPopup(c,it);
    case 'xetcong':return ENGX.fn.xetPopup(c,it);
    case 'xcden':return ENGX.fn.xcdenPopup(c,it);
    case 'hetchien':return ENGX.fn.hetChienPopup(c,it);
    case 'nhakinh':return ENGX.fn.nhaKinhPopup(c);
    case 'tuhon':return ENGX.fn.tuHonPopup(c);
    case 'thuongnu':return ENGX.fn.thuongNuPopup(c,it);
    case 'danhhieu':return ENGX.fn.danhHieuPopup(c,it);
    case 'thuongxa':return thuongXaPopup(c,it);
    case 'vacant':return vacantPopup(c,it.hh);
    case 'braise':if(EMPLOYEE(c)&&!c.away)return bossRaisePopup(c);skip();return;
    case 'brkmid':if(c.brk)return brkMidPopup(c);skip();return;
    case 'brkend':if(c.brk)return brkEndPopup(c);skip();return;
    case 'tho':return thoPopup(c,it.a);
  }
}

/* ================= mốc chỉ số ================= */
const MS_TXT={
  tri:{50:'Học vấn đã có nền. Tú tài trong làng mời bình văn.',80:'Kiến thức uyên bác, người trong huyện tìm đến hỏi chuyện.',100:'Đọc hết sách trong thư khố, cảm thấy chạm đến giới hạn của sách vở.',120:'Có cao tăng mời luận đạo trên đỉnh núi mây mù.',150:'Thông kim bác cổ, mưu lược sâu xa như biển.'},
  vo:{50:'Gân cốt đã cứng cáp, tay không đánh ngã được trai làng.',80:'Võ nghệ có tiếng, võ đường quanh vùng đều biết tên.',100:'Khổ luyện đến cực hạn, mỗi chiêu đều không thể nhanh hơn.',120:'Một ẩn sĩ râu tóc bạc phơ chặn đường, nói muốn thử chiêu.',150:'Võ công đăng phong tạo cực, thiên hạ hiếm người địch nổi.'},
  suc:{50:'Thân thể dẻo dai, ít khi ốm vặt.',80:'Khí huyết sung mãn, làm việc cả ngày không biết mệt.',100:'Thân thể cường tráng đến cực hạn của người thường.',120:'Một đạo sĩ chỉ cho phép dưỡng sinh luyện khí.',150:'Kim cương bất hoại, trăm bệnh không xâm.'},
  mi:{50:'Đi đến đâu cũng có người ngoái nhìn.',80:'Dung mạo và phong thái được cả phố khen ngợi.',100:'Danh tiếng phong nhã lan khắp phủ huyện.',120:'Họa sĩ cung đình xin vẽ chân dung.',150:'Khuynh quốc khuynh thành, một nụ cười làm nghiêng ngả lòng người.'},
  eq:{50:'Ăn nói khéo léo, hàng xóm quý mến.',80:'Hiểu lòng người, ai cũng muốn tâm sự.',100:'Thấu tình đạt lý đến mức ít ai bì kịp.',120:'Bậc trưởng lão trong vùng mời làm người hòa giải.',150:'Thu phục lòng người không cần một lời.'}};
/* mốc 100: mỗi lần xuất hiện bốc ngẫu nhiên vài con đường khác nhau, luôn giữ lựa chọn nhờ cao nhân chỉ điểm. Thất bại thì 1 đến 3 năm sau có cơ hội lại */
const BRK={
  tri:[['Bế quan đọc lại kinh điển từ đầu','Ôn cố tri tân',{tri:1,eq:0.3}],['Lên kinh tranh luận với các danh nho','Thắng thua đều mở mang',{tri:1,mi:0.3}],['Chu du thiên hạ ghi chép phong tục','Đi vạn dặm đường',{tri:1,suc:0.4}],['Giải thế cờ tàn của tiền nhân','Một nước cờ ngộ cả đạo',{tri:1}],['Dịch một bộ sách ngoại quốc','Học cái người chưa học',{tri:1,eq:0.2}]],
  vo:[['Bế quan khổ luyện trong hang núi','Hao tổn sức lực',{vo:1,suc:0.4}],['Tìm cao thủ giang hồ luận võ','Thua thì bị thương',{vo:1}],['Luyện dưới thác nước giữa mùa đông','Rèn gân cốt tới cực hạn',{vo:1,suc:0.6}],['Quan sát hổ báo trong rừng sâu','Học thế của mãnh thú',{vo:1,tri:0.3}],['Nghiên cứu binh thư, đem mưu vào võ','Lấy trí dẫn lực',{vo:1,tri:0.4}]],
  suc:[['Tịch cốc dưỡng sinh ba tháng','Thanh lọc thân thể',{suc:1,eq:0.3}],['Theo đạo sĩ học phép thở','Khí hành chu thiên',{suc:1}],['Tắm suối nước nóng trên núi tuyết','Đường xa hiểm trở',{suc:1,vo:0.3}],['Lao động khổ luyện ngoài đồng một mùa','Thân thể tự rèn',{suc:1}]],
  mi:[['Học lễ nghi cung đình','Từng cử chỉ đều thành phong thái',{mi:1,eq:0.4}],['Theo danh kỹ học đàn ca','Thanh sắc đều lên',{mi:1}],['Mở một buổi nhã tập mời văn nhân','Danh tiếng lan xa',{mi:1,tri:0.3}],['Tĩnh tâm dưỡng nhan','Đẹp từ trong ra',{mi:1,eq:0.3}]],
  eq:[['Làm người hòa giải các vụ tranh chấp','Thấu lòng người',{eq:1}],['Lặng lẽ quan sát chợ búa một năm','Hiểu muôn kiểu người',{eq:1,tri:0.3}],['Ngồi thiền ở chùa','Tâm tĩnh thì sáng',{eq:1}],['Kết giao với kẻ mình ghét nhất','Đổi thù thành bạn',{eq:1,mi:0.3}]]};
function msPopup(c,k,t){
  const N=SN[k];t=t||100;const paths=brkPaths(c,k,t);
  const opts=paths.map(p=>({l:p.l,price:p.cost?'Tốn '+money(mmF(p.cost)):'',c:()=>!p.cost||canPay(c,mmF(p.cost)),f:c=>brkStart(c,k,p,t)}));
  opts.push({l:'Chưa vội, để sau',f:c=>{c.ms[k]=(c.ms[k]||[]).filter(x=>x!==100);c.msRetry[k]=S.t+R(12,30);if(c.msQ)c.msQ[k]=null;return 'Biết mình đã chạm ngưỡng, nhưng chưa phải lúc dốc sức.'+fx(c,{tam:2})}});
  choicePopup(c,`${N} ${t}`,`Chạm ngưỡng ${N.toLowerCase()} ${t}`,(t===100?MS_TXT[k][100]:(GATE_TXT[k]&&GATE_TXT[k][t])||MS_TXT[k][100])+` Muốn vượt qua phải bỏ ra nhiều tháng${t>100?', ải càng cao càng chậm và càng dễ hỏng':''}. Mỗi người có những con đường hợp với mình.`,opts);
}

/* ================= mốc thông thạo, thăng tiến, nghỉ hưu ================= */
function mmPopup(c,t){
  const J=JOBS[c.job];const st=J.st;const opts=[];
  if(c.job==='chu'){const b=bizOf(c);opts.push({l:'Dồn tâm vào cơ sở',f:c=>{if(b)b.bonus=Math.min(0.5,(b.bonus||0)+0.05);return 'Sổ sách gọn gàng, khách quen tăng dần.'+fx(c,{m:2,sk:{ql:2}})}})}
  else if(c.job==='quan')opts.push({l:'Dồn tâm vào việc công',f:c=>'Án tồn đọng giải quyết xong, dân trong hạt khen ngợi.'+fx(c,{m:2,fame:4,liem:2})},{l:'Kết giao đồng liêu',f:c=>'Quan hệ trong nha môn rộng thêm.'+fx(c,{eq:1,fame:2,sk:{khau:1}})});
  if(EMPLOYEE(c))opts.push({l:'Xin tăng tiền công',r:[{eq:1,mi:0.4},55],y:c=>'Được tăng công.'+fx(c,{bonus:0.12}),n:c=>'Bị từ chối, còn bị để ý.'+fx(c,{bonus:-0.04,tam:-4})});
  opts.push({l:'Dồn tâm vào tay nghề',f:c=>'Tay nghề thêm vững.'+fx(c,{m:2,[st]:2})});
  opts.push({l:'Truyền nghề cho con cháu',c:()=>home().some(p=>p.hh===c.hh&&age(p)>=8&&age(p)<18),f:c=>{home().filter(p=>p.hh===c.hh&&age(p)>=8&&age(p)<18).forEach(p=>p.pre[c.job]=(p.pre[c.job]||0)+3);return 'Con cháu học được ít nghề.'+fx(c,{tam:3})}});
  if(t>=100&&c.job!=='quan')opts.push({l:'Dấn thân vào việc lớn',s:'Cơ hội lớn, rủi ro lớn',r:[{[st]:1,m:1,eq:0.5},95],y:c=>'Thành công vang dội!'+fx(c,{money:mm(R(30,90)),fame:30}),n:c=>'Thất bại, hao tổn nặng.'+fx(c,{money:-mm(R(15,40)),suc:-10,tam:-10})});
  const r=nextReq(c);const need=r?Object.entries(r).filter(([k,v])=>k!=='land').map(([k,v])=>k==='m'?`thông thạo ${v}`:k==='fame'?`danh vọng ${v}`:k==='degree'?'đỗ cử nhân':k==='flag'?'một cơ duyên riêng':`${SN[k]} ${v}`).join(', '):'';
  choicePopup(c,'Thông thạo '+t,`${J.n}: thông thạo ${t}`,`${esc(c.given)} đã thông thạo nghề tới mức ${t}/120. ${t>=60?'Người trong nghề bắt đầu nể trọng.':'Tay nghề dần vững.'}${need?` Muốn lên ${J.lv[c.lv+1].n.toLowerCase()} cần: ${need}.`:''}`,opts);
}
function promoPopup(c){
  const J=JOBS[c.job];
  if(c.job==='quan')return officePopup(c);
  if(c.job==='nguy')return nguPromo(c);
  if(false){const vac=0,next='';
    return choicePopup(c,'Hoạn lộ','Có chức trống?',`Nghe tin trên ${['huyện','phủ','tỉnh','bộ'][Math.min(3,Math.floor(c.lv/2))]} có chức ${next} sắp trống. Người tranh không ít, còn phải xem thượng quan có ưng không.`,[
      {l:'Xin khảo hạch công bằng',r:[{tri:1,eq:0.6,fame:0.4},52+c.lv*6],y:c=>chance(vac*1.6)?`Được thăng ${next}!`+fx(c,{lv:1,fame:10+c.lv*4,tam:6}):'Đủ năng lực nhưng chức đã có người ngồi.'+fx(c,{tam:-3})+((c.flags.noPromoUntil=S.t+R(6,18)),''),n:c=>{c.flags.noPromoUntil=S.t+R(12,24);return 'Thượng quan gác lại hồ sơ.'+fx(c,{tam:-4})}},
      {l:`Lo lót thượng quan (${money(mm(10*(c.lv+1)))})`,c:()=>S.money>=mm(10*(c.lv+1)),f:c=>{const cost=-mm(10*(c.lv+1));return chance(0.4+vac)?`Được cất nhắc lên ${next}.`+fx(c,{money:cost,lv:1,liem:-8}):'Tiền mất, chức không lên.'+fx(c,{money:cost,liem:-5})}},
      {l:'Nhường cho người khác',f:c=>{c.flags.noPromoUntil=S.t+24;return 'Được tiếng khiêm nhường.'+fx(c,{fame:5,eq:1})}}]);}
  if(c.job==='quan_ngu'){const next=ARMY[c.lv+1][0];
    return choicePopup(c,'Quân công',`Xét công: ${next}`,`Chiến công của ${esc(c.given)} đã đủ ${fmt(c.merit)}. Trong doanh có chức ${next} khuyết.`,[
      {l:'Trình công lên tướng quân',r:[{vo:1,tri:0.5,eq:0.4},Math.max(30,50+c.lv*7-famePromo(c))],y:c=>{const jump=c.lv+2<ARMY.length&&c.merit>=ARMY[c.lv+2][2]&&c.vo>=75?2:1;if(c.lv+jump>=3)enqueue('office',c.id);return (jump>1?`Công lao quá lớn, được vượt cấp lên ${ARMY[c.lv+2][0]}!`:`Được thăng ${next}!`)+fx(c,{lv:jump,fame:6+c.lv*4,tam:8})},n:c=>{c.flags.noPromoUntil=S.t+R(14,26);return 'Hồ sơ bị gác lại, có kẻ giành mất chỗ trống. Công lao vẫn còn ghi sổ.'+fx(c,{merit:-2,tam:-6})}},
      {l:'Lặng lẽ chờ',f:c=>{if(chance(0.4)){if(c.lv+1>=3)enqueue('office',c.id);return `Thượng cấp tự đề bạt lên ${next}.`+fx(c,{lv:1})}c.flags.noPromoUntil=S.t+R(10,18);return 'Chưa đến lượt.'}}]);}
  if(c.job==='thulai'&&c.lv>=J.lv.length-1)return laiPopup(c);
  const L=J.lv[c.lv+1];
  choicePopup(c,c.job==='hiep'?'Giang hồ':'Thăng tiến',`Cơ hội làm ${L.n.toLowerCase()}`,c.job==='hiep'?`Võ nghệ và tiếng tăm của ${esc(c.given)} nay đã đủ để được gọi là ${L.n.toLowerCase()}. Đồng đạo còn chờ xem người ấy xử một việc cho ra lẽ.`:`${esc(c.given)} đã đủ điều kiện gánh vác việc của ${L.n.toLowerCase()}. Chủ cũ, thầy cũ hoặc phường hội đang cân nhắc.`,[
    {l:'Nhận trọng trách',r:[{[J.st]:1,eq:0.5,m:0.5},40+c.lv*8-famePromo(c)],y:c=>`Lên ${L.n}!`+fx(c,{lv:1,fame:3+c.lv*2,tam:6}),n:c=>{c.flags.noPromoUntil=S.t+12;return 'Chưa được tin tưởng, đợi dịp sau.'+fx(c,{tam:-5})}},
    {l:'Từ chối, giữ việc cũ cho nhàn',f:c=>{c.flags.noPromoUntil=S.t+24;return 'Người khác nhận việc ấy. Chiều vẫn về kịp bữa cơm.'+fx(c,{tam:3})}}]);
}
/* v6.7.0-d5: thư lại làm đề lại nhiều năm, ghi công tốt thì được xét "xuất thân" làm quan phẩm thấp, nhưng thường chỉ lên tới Lục phẩm (như thực tế các đời Minh, Thanh) */
function laiPopup(c){choicePopup(c,'Thăng tiến','Xin xét xuất thân làm quan',`${esc(c.given)} làm thư lại nhiều năm, giấy tờ tinh thông, chưa lần nào sai. Theo lệ, thư lại làm việc đủ năm mà ghi công tốt thì được xét cho xuất thân, bổ làm quan phẩm thấp. Người xuất thân từ thư lại hiếm khi lên quá Lục phẩm, và bị sĩ phu coi khinh.`,[
    {l:'Dâng đơn xin xét xuất thân',r:[{_g:1,tri:1,eq:0.6,m:0.4},clamp(40+c.m/4+(c.liem-50)/4,20,85)],y:c=>{c.flags.lai=1;c.flags.noPromoUntil=0;appoint(c,0,false);return `${esc(c.given)} được bổ làm quan phẩm thấp. Từ nay là quan, dù ai cũng biết gốc thư lại.`+fx(c,{fame:8,tam:8})},n:c=>{c.flags.noPromoUntil=S.t+36;return 'Đơn bị gác lại: chưa đến lượt. Xin xét lại sau ba năm.'+fx(c,{tam:-4})}},
    {l:'Ở lại làm đề lại, giữ nghề cha ông',f:c=>{c.flags.noPromoUntil=S.t+60;return 'Giữ chức đề lại, ít việc mà ổn.'+fx(c,{tam:2})}}])}
function leaveJob(c){if(c.seat)leaveSeat(c);if(c.biz){const b=bizOf(c);if(b)b.owner=null;c.biz=null}c.away=null;c.job='none';c.lv=0;c.bonus=0}
function sickPopup(c){
  const J=JOBS[c.job];const mil=['quan_ngu','hiep'].includes(c.job);
  choicePopup(c,'Bệnh tật','Sức khỏe suy kiệt',`${esc(c.given)} mới ${age(c)} tuổi mà sức đã cạn, việc ${J.n.toLowerCase()} không gánh nổi nữa. Thầy thuốc bảo cần dưỡng sức lâu dài, chưa phải hết đường.`,[
    {l:`Nghỉ dưỡng bệnh, uống thuốc (${money(mm(10))})`,c:()=>S.money>=mm(10)&&!mil,f:x=>{S.money-=mm(10);x.busyUntil=S.t+R(6,12);x.flags.noRetireUntil=S.t+48;return 'Nằm dưỡng nhiều tháng, thuốc thang đủ đầy, sức dần hồi.'+fx(x,{suc:R(14,24),tam:2})}},
    {l:mil?'Xin giải ngũ, về quê dưỡng thương':'Đổi sang việc nhẹ hơn',f:x=>{leaveJob(x);x.flags.noRetireUntil=S.t+48;enqueue('job',x.id);return mil?'Được cho về quê, mang theo vết thương cũ.'+fx(x,{suc:R(6,12),tam:-2}):'Bỏ việc nặng, tìm việc vừa sức hơn.'+fx(x,{suc:R(6,12)})}},
    {l:'Cắn răng làm tiếp',r:[{suc:1,eq:0.3},40],y:x=>'Gượng được qua cơn bệnh.'+fx(x,{tam:-2}),n:x=>'Gục ngã giữa chừng.'+fx(x,{suc:-R(6,12),hpMax:-R(1,3),tam:-6})}]);
}
/* v6.4.1.1: truyền việc khi nghỉ hưu: người chơi chọn người nối, chỉ người cùng hộ (nhà chính hoặc chi), ưu tiên con cháu trực hệ.
   Chủ cơ sở truyền việc thì chuyển luôn quyền trông cơ sở, người nhận phải đủ điều kiện trông. Việc có ghế (quan, ngự y) không truyền được. */
function retireHand(c){
  if(c.seat||['quan','quan_ngu','hiep','nguy','vua'].includes(c.job))return [];
  const b=c.job==='chu'?bizOf(c):null;const jj=k=>b?relJob(k,b.type):c.job;
  const desc=p=>p.parents.includes(c.id)||p.parents.some(id=>{const q=P(id);return q&&q.parents.includes(c.id)});
  /* v6.4.1.2: cơ sở chỉ truyền cho người đang làm nghề hợp với cơ sở và đủ điều kiện trông; việc khác truyền cho người chưa có nghề */
  const L=alive().filter(p=>p.id!==c.id&&inClan(p)&&p.hh===c.hh&&!p.away&&age(p)>=16&&(b?!p.biz&&!mgrWhy(p,b).length:p.job==='none'))
    .sort((x,y)=>(desc(y)-desc(x))||(jobM(y,jj(y))-jobM(x,jj(x))));
  return L.slice(0,4).map(k=>({l:`Truyền việc cho ${k.given}, ${age(k)} tuổi`,s:`${desc(k)?'Con cháu trực hệ · ':''}${b?esc(jobName(k))+' · ':''}thông thạo ${JOBS[jj(k)]?JOBS[jj(k)].n.toLowerCase():''} ${Math.floor(jobM(k,jj(k)))}${b?' · quản trị '+Math.floor(qlOf(k)):''}`,f:c=>{
    retireMark(c);
    if(b){c.biz=null;becomeChu(k,b)}
    else{setJob(k,c.job);k.m=Math.max(k.m,c.m*0.3)}
    c.job='huu';c.lv=0;c.bonus=0;log(`${nameOf(c)} nghỉ hưu, ${nameOf(k)} nối việc${b?' trông '+BIZ[b.type].lv[b.lv][0].toLowerCase():''}.`);
    return `${esc(k.given)} nối nghiệp${b?', nhận trông cơ sở':''}.`+fx(c,{tam:8})}}))}
function retirePopup(c,tuTay){
  const a=age(c);const J=JOBS[c.job];
  choicePopup(c,'Tuổi tác',tuTay?'Xin nghỉ hưu':'Nghỉ ngơi hay gắng sức?',tuTay?`${esc(c.given)} đã ${a} tuổi, tính gác lại việc ${J.n.toLowerCase()}.`:`${esc(c.given)} đã ${a} tuổi, sức gần cạn. Việc ${J.n.toLowerCase()} không còn gánh nổi như trước.`,[
    {l:'Nghỉ hưu, an hưởng tuổi già',f:c=>{retireMark(c);if(c.seat)leaveSeat(c);if(c.job==='quan_ngu'||c.job==='hiep'){c.away=null}if(c.biz){const b=bizOf(c);if(b)b.owner=null;c.biz=null}c.job='huu';c.lv=0;c.bonus=0;return 'Gác lại công việc.'+fx(c,{tam:10,fame:c.job==='quan'?10:2})}},
    tuTay?{l:'Thôi, làm tiếp',f:()=>''}:{l:'Còn gắng làm thêm',f:c=>'Còn thở là còn làm. Người xưa nhiều người làm việc tới lúc nằm xuống.'+fx(c,{tam:2})},
    ...retireHand(c)]);
}

/* ================= khoa cử: mỗi kỳ nhiều vòng ================= */
const EXAM_N=['thi Hương','thi Hội','thi Đình'];
const ROUNDS=[
  [['Kinh nghĩa','Giải nghĩa Tứ thư Ngũ kinh'],['Chiếu biểu','Thảo chiếu, biểu, luận'],['Văn sách','Bàn việc nước']],
  [['Kinh nghĩa','Đề hiểm hóc hơn, giám khảo khắt khe'],['Thơ phú','Phú theo đề bài'],['Văn sách','Kế sách trị quốc']],
  [['Điện thí','Vua ra đề sách vấn'],['Sách vấn','Vua hỏi kế trị nước'],['Luận sử','Bàn chuyện hưng vong đời trước'],['Thơ ứng chế','Làm thơ theo đề vua ra'],['Đối đáp','Vua hỏi trực tiếp']]];
const AP1={ /* d.1.5.141 (Tin 82: đề thi Hội y hệt thi Hương): vòng trùng tên ở thi Hội có đề riêng, độ khó như cũ */
  'Kinh nghĩa':[['Theo sát lời chú, giải từng chữ khó',{tri:1},0,0],['Phá lối cũ, lập ý mới từ câu hiểm',{tri:1,mi:0.2},-15,22],['Đối chiếu nhiều nhà chú giải',{tri:1},-5,10]],
  'Văn sách':[['Bàn việc kho lẫm, cứu đói',{tri:1},0,4],['Bàn phép dùng binh giữ nước lâu dài',{tri:1,vo:0.3},-6,12],['Vạch mối tệ mua quan bán tước',{tri:1,eq:-0.2},-20,25]]};
const AP={
  'Kinh nghĩa':[['Bám sát chú giải của tiên nho',{tri:1},0,0],['Đưa kiến giải riêng',{tri:1,mi:0.2},-15,22],['Dẫn nhiều điển tích',{tri:1},-5,10]],
  'Chiếu biểu':[['Văn phong trang trọng chuẩn mực',{tri:1,eq:0.3},0,0],['Lời lẽ hoa mỹ',{tri:0.6,mi:0.6},-10,15]],
  'Văn sách':[['Bàn chuyện thủy lợi, nông tang',{tri:1},0,4],['Bàn chuyện biên phòng',{tri:1,vo:0.3},-6,12],['Chỉ thẳng tệ nạn quan trường',{tri:1,eq:-0.2},-20,25]],
  'Thơ phú':[['Theo đúng niêm luật',{tri:1},0,0],['Phóng khoáng tài hoa',{mi:0.7,tri:0.7},-12,18]],
  'Điện thí':[['Ca ngợi thánh đức, khuyên nhủ nhẹ nhàng',{tri:1,eq:0.6},0,0],['Can gián thẳng thắn',{tri:1},-18,28],['Đưa kế sách cụ thể',{tri:1,eq:0.3},-6,14]],
  'Đối đáp':[['Khiêm cung, dè dặt',{eq:1,tri:0.5},0,0],['Ứng đối nhanh nhạy, dí dỏm',{eq:0.6,mi:0.6,tri:0.6},-10,16]],
  'Sách vấn':[['Theo phép cũ, giữ nước bằng nhân nghĩa',{tri:1,eq:0.3},0,0],['Đề xuất cải cách thuế khóa',{tri:1},-12,18],['Bàn việc biên phòng, quân lương',{tri:0.8,vo:0.3},-6,10]],
  'Luận sử':[['Dẫn chính sử, bàn điều được mất',{tri:1},0,0],['Lấy chuyện xưa răn việc nay',{tri:1,eq:0.3},-10,16]],
  'Thơ ứng chế':[['Ngợi ca thái bình, đúng niêm luật',{tri:0.8,mi:0.4},0,0],['Ý thơ sâu xa, gửi lời can gián',{tri:0.7,mi:0.7},-14,20]]};
function examPopup(c,stage,round){
  const rs=ROUNDS[stage];const [rn,rd]=rs[round];
  if(round===0)c.exam.cur=[];
  const aps=((stage===1&&AP1[rn])||AP[rn]).slice();
  const opts=aps.map(([l,spec,lo,hi])=>({l,s:hi?`Có thể cao hơn hoặc thấp hơn hẳn`:'Chắc chắn, ít bất ngờ',f:c=>{
    let v=0,w=0;for(const k in spec){v+=c[k]*spec[k];w+=Math.abs(spec[k])}
    /* v6.4.1.5.1: điểm mỗi vòng tối đa 100, kể cả cộng danh hiệu; chỉ số nặng ít hơn, cộng danh hiệu còn một nửa */
    const sc=Math.round(clamp((v/w*0.7+R(0,20)+tsum(c,'exam')*0.5+fameExam(c)+(thanHas('thanhnhan')?2:0)+(thanHas('giamchinh')?2:0)+(c.flags.exHelp?2*c.flags.exHelp.lv:0))*cond(c)/0.9-stage*5+R(lo,hi),0,100));
    c.exam.cur.push(sc);return `Vòng ${rn}: được ${sc} điểm.`}}));
  if(round===0&&stage<2)opts.push({l:`Mua đề từ kẻ lạ (${money(mmF(8+stage*8))})`,s:'Gian lận có thể bị bắt',c:()=>S.money>=mmF(8+stage*8),f:c=>{S.money-=mmF(8+stage*8);if(chance(0.35)){c.exam=null;return 'Bị bắt quả tang gian lận! Đuổi khỏi trường thi.'+fx(c,{fame:-40,tam:-20,cfame:-15})}c.exam.cheat=12;c.exam.cur.push(clamp(Math.round(c.tri*0.6+30),0,100));return 'Đề trúng y như mua.'}});
  const warn=(c.tam<40||c.suc<50?' Tinh thần và sức khỏe không tốt sẽ kéo điểm xuống.':'')+(round===0&&c.flags.exHelp?` ${esc(c.flags.exHelp.n)} đã chỉ lối làm bài, bài thi sẽ được điểm hơn.`:'');
  choicePopup(c,'Khoa cử',`Kỳ ${EXAM_N[stage]} · vòng ${round+1}/${rs.length}: ${rn}`,`${rd}.${round===0?(stage===2?' Thi Đình không đánh trượt, chỉ xếp hạng.':` Khoa này lấy đỗ theo chỉ tiêu: xếp hạng với ${stage===0?'sĩ tử cả tỉnh':'cử nhân cả nước'}, chỉ vài chục người đầu được đỗ.`):` Điểm các vòng trước: ${c.exam.cur.join(', ')}.`}${warn}`,opts);
  // sau khi chọn: chuyển vòng
  const okWrap=()=>{const b=M.querySelector('[data-ok]');if(!b){setTimeout(okWrap,30);return}const orig=b.onclick;b.onclick=()=>{
    if(!c.exam){orig();return}
    if(round+1<rs.length){enqueue('exam',c.id,{stage,round:round+1},true);orig();return}
    const avg=Math.round(c.exam.cur.reduce((a,b)=>a+b,0)/c.exam.cur.length);
    const txt=finishExam(c,stage,avg);log(`${nameOf(c)} · Khoa cử · Yết bảng: ${txt}`,'gd');O.hidden=true;M.innerHTML='';infoPopup(c,'Khoa cử','Yết bảng',txt)}};
  M.querySelectorAll('[data-ch]').forEach(b=>b.addEventListener('click',okWrap));
}
/* v6.4.1.2: đỗ theo chỉ tiêu. Thi Hương xếp hạng với sĩ tử cả tỉnh, thi Hội với cử nhân cả nước; mỗi khoa số người dự và số lấy đỗ thay đổi.
   Nhà có từ bốn người làm quan thì khảo quan dè chừng, thi Hội bị trừ điểm. Mốc đỗ thực tế khoảng 62 (thi Hương) và 72 (thi Hội). */
const EXQ=[{n:[350,700],q:[18,32],mu:44,sd:11},{n:[250,450],q:[10,18],mu:56,sd:9}];
function ncdf(z){const t=1/(1+0.2316419*Math.abs(z));const d=0.3989423*Math.exp(-z*z/2);const p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p}
function examRank(stage,s,pen){const E=EXQ[stage];const N=R(E.n[0],E.n[1]),Q=R(E.q[0],E.q[1]);
  const rank=Math.min(N,Math.max(1,Math.round(N*(1-ncdf((s-pen-E.mu)/E.sd)))+1));return {N,Q,rank,ok:rank<=Q}}
function finishExam(c,stage,s){
  if(c.g==='nữ'&&!S.royal&&chance(clamp(0.32-(c.tri-100)/250-skv(c,'muu')/300,0.04,0.32))){c.exam=null;return 'Giám khảo phát hiện nữ cải nam trang! Bị đuổi khỏi trường thi, cả nhà mang tiếng.'+fx(c,{fame:-20,tam:-15,cfame:-10})}
  c.exam.scores[stage]=s;
  if(stage<2){const nq=clanQuan();const pen=stage===1?Math.min(10,Math.max(0,nq-3)*2.5):0;const X=examRank(stage,s,pen);
    const rt=`Trung bình ${s} điểm, xếp thứ ${X.rank} trong ${X.N} ${stage===0?'sĩ tử':'cử nhân'}, khoa này lấy ${X.Q} người.${pen?' Nhà đã nhiều người làm quan, khảo quan chấm khắt khe hơn.':''}`;
    if(stage===0){if(X.ok){c.exam.stage=1;c.degree=Math.max(c.degree,1);achieve(c,'đỗ thi Hương, thành Cử nhân');return `${rt} Đỗ thi Hương, thành Cử nhân. Tháng Hai năm sau dự thi Hội.`+fx(c,{fame:12,tam:10,cfame:5})}
      examFailed(c);return `${rt} Trượt thi Hương. Ba năm nữa mới có khoa sau.`+fx(c,{tri:2,tam:-8})}
    if(X.ok){c.exam.stage=2;c.degree=Math.max(c.degree,2);achieve(c,'đỗ thi Hội');return `${rt} Đỗ thi Hội! Tháng Ba vào điện thi Đình.`+fx(c,{fame:20,tam:10,cfame:8})}
    examFailed(c);return `${rt} Trượt thi Hội. Ba năm nữa mới có khoa sau.`+fx(c,{tri:2,tam:-8})}
  /* v6.4.1.5.1: danh hiệu và chức được bổ chỉ theo điểm thi Đình. Trạng nguyên được tới Lục phẩm, Bảng nhãn và Thám hoa tới Thất phẩm, Tiến sĩ tới Bát phẩm hoặc Cửu phẩm */
  const title=s>=95?'Trạng nguyên':s>=90?'Bảng nhãn':s>=86?'Thám hoa':'Tiến sĩ';
  const rank=s>=95?3:s>=86?2:s>=76?1:0;
  c.degree=3;c.exam=null;achieve(c,'đỗ thi Đình');ledAdd('thi_dinh',[c.id],{rank},{fam:true,keep:1});c.flags.examRank=rank;c.flags.examTitle=title;
  enqueue('ev',c.id,{ev:'sauthi'},true);if(!c.flags.yenTK){c.flags.yenTK=1;enqueue('ev',c.id,{ev:'qt1_yen_tan_khoa'})}
  return `Thi Đình được ${s} điểm, đỗ <b>${title}</b>, có thể được bổ chức <b>${RANKS[rank]}</b>.`+fx(c,{fame:title==='Tiến sĩ'?40:90,tam:15,cfame:title==='Tiến sĩ'?20:50});
}
const THI_TRUOC=['qt1_truong_thi','lw_53','lw_54'];
/* kỳ thi của một tháng bất kỳ: -1 không thi, 0 thi Hương, 1 thi Hội, 2 thi Đình */
function kyThi(t){const y=Math.floor(t/12),m=t%12+1,ey=y%3,ak=S.anK?S.anK.y:-9;return m===8&&(ey===0||ak===y)?0:m===2&&(ey===1||ak===y-1)?1:m===3&&(ey===1||ak===y-1)?2:-1}
/* có kỳ thi (đúng loại nếu nêu) trong khoảng từ a đến b tháng tính từ nay; số âm là đã qua */
function thiGan(a,b,loai){for(let d=a;d<=b;d++){const k=kyThi(S.t+d);if(k>=0&&(loai==null||k===loai))return true}return false}
const OFFJ=['quan','quan_ngu','vua','nguy']; /* d9.12.64 (chủ dự án 24/11: "làm quan vẫn ghi danh đi thi"): người đang giữ chức không ghi danh khoa cử */
function register(c){
  if((OFFJ.includes(c.job)||!!c.seat)){c.exam=null;return}
  if((S.noExamClan||0)>S.t){log(`Họ ${S.surname} đang bị cấm ứng thí, ${nameOf(c)} không ghi danh được.`);return}
  /* v6.4.1: rút tên rồi ghi danh lại thì thi tiếp từ kỳ đang dở, học vị đã đỗ vẫn còn */
  const sv=c.flags.exSave;const st=sv?Math.min(sv.stage,c.degree):0;
  c.exam={stage:st,scores:sv&&st>0?sv.scores.slice(0,st):[]};delete c.flags.exSave;
  if(window.BNHELP){if(st===0)delete c.flags.exHelp;const h=BNHELP.find('exam',{who:c});if(h){c.flags.exHelp={lv:h.lv,n:h.name};BNHELP.use(h,'exam',`chỉ lối làm bài cho ${c.given} trước khoa thi`)}} /* d.1.5.44 */
  log(`${nameOf(c)} ${st>0?'ghi danh thi tiếp':'ghi danh khoa cử'}.`)}
function withdrawPopup(c){
  const opts=[];
  if(c.exam)opts.push({l:`Rút tên khỏi khoa thi văn, kỳ ${EXAM_N[c.exam.stage]}`,s:'Học vị đã đỗ vẫn giữ, nghỉ thi hai năm',f:c=>{
    c.flags.exSave={stage:c.exam.stage,scores:c.exam.scores.slice()};c.exam=null;c.flags.noExam=S.t+24;
    log(`${nameOf(c)} rút tên khỏi khoa thi.`);
    return `${esc(c.given)} gác bút nghiên. Hai năm nữa ghi danh lại sẽ thi tiếp từ kỳ đang dở.`+fx(c,{tam:-2})}});
  if(c.vexam)opts.push({l:'Rút tên khỏi kỳ thi võ cử',s:'Nghỉ thi hai năm',f:c=>{
    c.vexam=null;c.flags.noVoExam=S.t+24;log(`${nameOf(c)} rút tên khỏi kỳ thi võ cử.`);
    return `${esc(c.given)} cất cung đao, không đi thi võ nữa. Hai năm sau mới ghi danh lại được.`+fx(c,{tam:-2})}});
  opts.push({l:'Thôi, cứ theo đến cùng',f:c=>''});
  choicePopup(c,'Khoa cử',`${nameOf(c)} có muốn rút tên?`,'Rút tên thì khỏi phải đi thi, nhưng phải đợi một thời gian mới ghi danh lại được.',opts)}
/* ----- v6.4.1: võ cử, thi mỗi năm vào tháng Chín; đỗ thì được bổ chức trong quân ----- */
function registerVo(c){if(['quan','quan_ngu','vua'].includes(c.job)){c.vexam=null;return}c.vexam={t:S.t};log(`${nameOf(c)} ghi danh thi võ cử.`)}
/* d.1.5.67 (chủ dự án 29/11: "việc thi quan võ khá dễ dàng, người chỉ cần võ 60-70 cũng đủ qua và nhận được chức bách hộ rồi, cần tăng độ khó lên, thi cử thì nên yêu cầu cả trí cả võ, làm thành 3 vòng như thi văn").
   Ba vòng Cung mã, Quyền côn, Binh thư; mỗi vòng tối đa 100. Đỗ phải đủ ba điều: hai vòng võ mỗi vòng từ 50, vòng binh thư từ 55, và điểm trung bình xếp trong chỉ tiêu của khoa. */
const VO_ROUNDS=[['Cung mã','Cưỡi ngựa bắn cung giữa trường đấu'],['Quyền côn','Đấu côn quyền, vác tạ trước quan giám khảo'],['Binh thư','Hạch binh thư, bàn thế trận. Không thuộc sách thì võ giỏi cũng không được cầm quân']];
/* chủ dự án 29/11: "3 vòng thì có 2 vòng lấy điểm võ, 1 vòng lấy điểm trí để làm giảm điểm trung bình đi". Cách đánh chỉ đổi độ may rủi, không đổi chỉ số được chấm. */
const VO_AP={'Cung mã':[['Bắn chắc từng mũi',{vo:1},0,0],['Phi nước đại, bắn liên châu',{vo:1},-16,20],['Giữ ngựa đi đều, lấy ổn định',{vo:1},-5,7]],
  'Quyền côn':[['Đấu theo bài bản',{vo:1},0,0],['Ra đòn hiểm, cầu thắng nhanh',{vo:1},-18,22],['Thủ kỹ, chờ sơ hở',{vo:1},-6,9]],
  'Binh thư':[['Thuộc sách, đáp theo binh pháp',{tri:1},0,0],['Bàn thế trận theo ý riêng',{tri:1},-16,22],['Kể chuyện trận mạc, lấy việc thật mà bàn',{tri:1},-8,12]]};
const VOQ={n:[250,450],q:[10,18],mu:58,sd:10};
const VO_SAN=[50,50,55];
function voDiem(c,spec,lo,hi){let v=0,w=0;for(const k in spec){v+=c[k]*spec[k];w+=Math.abs(spec[k])}
  return Math.round(clamp((v/w*0.7+R(0,20)+(thanHas('vothan')?3:0))*cond(c)/0.9+R(lo,hi),0,100))}
/* d.1.5.88 (chủ dự án 3/12 ý 23: "điểm binh thư chỉ để xét nhận vị trí từ binh lính thường đến cao nhất là Bách hộ, không phải điều kiện để đỗ"): đỗ xét theo hai vòng võ; binh thư định cấp nhận */
const voCap=bt=>bt>=70?3:bt>=55?2:bt>=40?1:0;
function voKet(c,d){const avg=Math.round((d[0]+d[1])/2);const truot=d.slice(0,2).map((x,i)=>x<VO_SAN[i]?VO_ROUNDS[i][0]:'').filter(Boolean);
  const N=R(VOQ.n[0],VOQ.n[1]),Q=R(VOQ.q[0],VOQ.q[1]);const rank=Math.min(N,Math.max(1,Math.round(N*(1-ncdf((avg-VOQ.mu)/VOQ.sd)))+1));
  return {avg,truot,N,Q,rank,ok:!truot.length&&rank<=Q,top:!truot.length&&rank<=3&&avg>=86,cap:voCap(d[2]||0)}}
/* thi một lượt không hỏi lại, dùng khi người trong doanh được tiến cử */
function voThiNhanh(c){return voKet(c,VO_ROUNDS.map(([n])=>voDiem(c,VO_AP[n][0][1],0,0)))}
function vexamPopup(c,round){
  round=round||0;const [rn,rd]=VO_ROUNDS[round];if(round===0)c.vexam.cur=[];c.vexam.cur=c.vexam.cur||[];
  const opts=VO_AP[rn].map(([l,spec,lo,hi])=>({l,s:hi?'Có thể cao hơn hoặc thấp hơn hẳn':'Chắc chắn, ít bất ngờ',f:c=>{const sc=voDiem(c,spec,lo,hi);c.vexam.cur.push(sc);return `Vòng ${rn}: được ${sc} điểm.`}}));
  const okWrap=()=>{const b=M.querySelector('[data-ok]');if(!b){setTimeout(okWrap,30);return}const orig=b.onclick;b.onclick=()=>{
    if(!c.vexam){orig();return}
    if(round+1<VO_ROUNDS.length){enqueue('vexam',c.id,{round:round+1},true);orig();return}
    const txt=finishVo(c);log(`${nameOf(c)} · Võ cử · Yết bảng: ${txt}`,'gd'); /* d.1.5.116 (Tin 70): kết quả đỗ trượt vào nhật ký, trước chỉ có ở hộp */O.hidden=true;M.innerHTML='';infoPopup(c,'Võ cử','Yết bảng',txt)}};
  choicePopup(c,'Võ cử',`Võ cử · vòng ${round+1}/3: ${rn}`,`${rd}.${round===0?' Lấy đỗ theo chỉ tiêu, xét theo hai vòng võ, mỗi vòng từ 50 điểm. Vòng binh thư không đánh trượt ai, chỉ định cấp được nhận khi vào quân, cao nhất là Bách hộ.':` Điểm các vòng trước: ${c.vexam.cur.join(', ')}.`}${c.tam<40||c.suc<50?' Tinh thần và sức khỏe không tốt sẽ kéo điểm xuống.':''}`,opts);
  M.querySelectorAll('[data-ch]').forEach(b=>b.addEventListener('click',okWrap));
}
function finishVo(c){const K=voKet(c,c.vexam.cur);const bang=`Ba vòng ${c.vexam.cur.join(', ')}, trung bình hai vòng võ ${K.avg} điểm, xếp thứ ${K.rank} trong ${K.N} người thi, khoa này lấy ${K.Q} người.`;
  if(!K.ok){c.vexam={t:S.t};return `${bang} ${K.truot.length?'Vòng '+K.truot.join(' và ')+' dưới mức tối thiểu. ':''}Trượt võ cử, sang năm thi lại hoặc rút tên.`+fx(c,{vo:1,tri:1,tam:-6})}
  const top=K.top;c.vexam=null;c.flags.voDo=1;c.flags.voTop=top?1:0;c.flags.voCu=1;c.flags.voCap=K.cap;
  achieve(c,top?'đỗ đầu bảng võ cử':'đỗ võ cử');enqueue('ev',c.id,{ev:'v641_vo_do'},true);
  return `${bang} ${top?'Đỗ đầu bảng võ cử!':'Đỗ võ cử!'}`+fx(c,{fame:top?60:30,tam:10,cfame:top?30:12})}
/* d9.6: chiến công vượt mốc cao nhất của quân ngũ (Đại tướng quân, 1.500) đổi thành điểm thánh ân: 5 chiến công = 1 điểm công trạng (c.cong, dùng phong tước) */
const MERIT_TOP=()=>ARMY[ARMY.length-1][2];
/* d.1.5.67 (chủ dự án 29/11: "chiến công dừng cứng tại mốc 1500"): chiến công tiếp tục tăng; phần vượt mốc mỗi 5 điểm vẫn đổi thêm 1 điểm công trạng, chỉ đổi phần mới */
function meritFold(c){if(!c||(c.merit||0)<=MERIT_TOP())return;c.flags=c.flags||{};const vuot=c.merit-MERIT_TOP();const moi=vuot-(c.flags.vuotDoi||0);if(moi<=0)return;c.flags.vuotDoi=vuot;const pts=moi/5;c.cong=(c.cong||0)+pts;c.flags.thanAn=(c.flags.thanAn||0)+pts;if(!DRY){try{tuocCheck(c,'thánh ân từ chiến công');tuocMsg=''}catch(e){}}}
function voEnlist(c,lv){c.vexam=null;c.exam=null;enlist(c,false);c.lv=lv;c.flags.mpAt=S.t+10;enqueue('office',c.id,{})} /* d9.6: nhậm cấp nào cũng không tự có chiến công của cấp đó */
/* ================= quan trường v6.4: ghế theo nơi, chống trùng, hồi tị, đi nhậm chức, nhiệm kỳ ================= */
const {OFFICES}=window.D;
const DX=window.D;
const seatT=k=>String(k).split('|')[0];
const seatTm=k=>OFFICES[seatT(k)];
const seatName=k=>{const T=seatTm(k);return T?(DX.seatLabel?DX.seatLabel(k):T.n):String(k)};
const seatWh=k=>DX.seatWhere?DX.seatWhere(k):null;
const sgOf=c=>c.sg==null?1:c.sg;
const bacOf=c=>c.lv*2+sgOf(c);
const phTxt=T=>`${T.sg?'Chánh':'Tòng'} ${RANKS[Math.min(8,T.r)].toLowerCase()}`;
const rankTxt=c=>`${sgOf(c)?'Chánh':'Tòng'} ${RANKS[Math.min(8,c.lv)].toLowerCase()}`;
const seatOfC=c=>c.seat||c.post||null;
const isOff=c=>c.job==='quan'||(c.job==='quan_ngu'&&!!c.seat);
/* v6.4.1: ngự y cũng ngồi một ghế ở Thái y viện (không có nhiệm kỳ ba năm như quan) */
const inPost=c=>isOff(c)||(c.job==='nguy'&&!!c.seat);
const provN=p=>(PROV[p]?PROV[p].n:'').replace(/ quan$/,'');
const homeProv=()=>S.loc&&PROV[S.loc.p]&&PROV[S.loc.p].nat==='trieu'?S.loc.p:null;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* v6.7.0-d4: người đương chức là nhân vật bền: tài (ab), công (cong), tiếng (liem), phe (f), tính (tc), cảm tình/oán với nhà mình (rel, oan) */
const NPC_TC=['liêm khiết','tham lam','cương trực','nhút nhát','mưu mô','xu nịnh'];
function mkHolder(...a){return ENGX.fn.mkHolder(...a)}
const inKinh=c=>{if(!c||!c.seat)return false;const W=seatWh(c.seat);return !!W&&!!PROV[W.p]&&PROV[W.p].k==='kinh'};
const homeP=()=>S.loc&&S.loc.p;
/* thượng quan ở cùng tỉnh với ghế của c, cao phẩm hơn hoặc ngang, chọn cố định (không ngẫu nhiên) để lời kể và lựa chọn khớp nhau */
function npcBoss(...a){return ENGX.fn.npcBoss(...a)}
const npcAdd=(st,k,v)=>{st[k]=clamp((st[k]||0)+v,-100,100);return ''};
const myAb=c=>c.job==='quan_ngu'?c.vo*0.55+c.tri*0.2+c.eq*0.25:c.tri*0.55+c.eq*0.3+c.mi*0.15;
const cmpW=(d,hi,eq,lo)=>d>=12?hi[0]:d>=3?hi[1]:d>-3?eq:d>-12?lo[0]:lo[1];
/* so mình với người đương chức: dương là mình hơn */
function seatCmp(c,st){const dt=myAb(c)-st.ab*0.9;const dc=(c.cong||0)-(st.cong||0);return {dt,dc,out:dt>=5&&dc>=0,both:dt>=15&&dc>=25,
  tai:cmpW(-dt,['hơn hẳn mình','nhỉnh hơn mình'],'ngang mình',['kém mình đôi chút','kém xa mình']),cong:cmpW(-dc/4,['hơn hẳn mình','hơn mình'],'ngang mình',['ít hơn mình','ít hơn mình nhiều'])}}
/* trạng thái một ghế: người đương nhiệm (nếu không phải người nhà), trống hay không */
function offState(key){
  if(!S.off)S.off={};
  let o=S.off[key];
  if(!o){const T=seatTm(key)||{r:0};const vac=chance(0.07);
    o=S.off[key]=Object.assign(mkHolder(T),{vac:vac,since:S.t-R(3,60)});
    /* d9.6: người giữ ghế cao hoặc ở tỉnh nhà là NPC thật ngay từ đầu (trước chỉ thành NPC khi bị thay, bị hặc hoặc thắng ghế nên hầu như không xuất hiện) */
    if(!vac){const w=seatWh(key);if((T.r||0)>=5||(w&&w.p===homeP())){try{holderNp(o)}catch(e){}}}
    if(vac){o.vacT=S.t-R(0,4);o.why=pick(['cáo bệnh về quê','đang chịu tang','được điều đi nơi khác'])}}
  return o;
}
/* d9: kẻ thù NPC đàn hặc ngược lại (mỗi năm, nếu còn sống): rủi ro quan trường của người bị nhắm tăng */
function officeFeud(){if(DRY||!S.np)return;alive().filter(c=>c.job==='quan'&&inClan(c)).forEach(c=>{const m=mFind(c,'doi_thu')||mFind(c,'bi_hac');if(!m)return;
    const e=ledLast(c.id,'doi_thu')!=null||ledLast(c.id,'bi_hac')!=null;const ent=LEDAPI.find(c.id,mFind(c,'bi_hac')&&!mFind(c,'doi_thu')?'bi_hac':'doi_thu');const np=ent&&ent.d&&ent.d.np?npGet(ent.d.np):null;
    if(!np||!np.ok||!chance(0.06+(np.mm&&mFind(np,'oan')?mFind(np,'oan').w/1500:0)))return;
    qtAdd(c,{risk:R(6,14)});ledAdd('bi_dan_hac',[c.id],{n:np.n,np:np.id},{w:55});log(`${np.n} ngầm dâng sớ đàn hặc ${nameOf(c)} vì mối oán cũ.`,'hi')})}
/* d9.6: họ Phạm có người thật ngồi ghế quan ngay cả khi người chơi chưa mở cốt truyện (chủ dự án 22/11). Phạm Trung Kiên đi theo lịch thăng chức của ARC.pm (sched 72,192,312,408,504 tháng): Tri huyện, Tri phủ, Bố chính sứ, Thượng thư, Đại học sĩ nội các, Thái sư; hai người thân giữ ghế thấp hơn. Mỗi người là NPC thật (S.np). */
const PHAM_RK=['trihuyen','triphu','bochinh','thuongthu','daihocsi','thaisu'];
function phamKey(tid,kinh,avoid){const ks=DX.seatKeys(tid,'trieu').filter(k=>{if(avoid&&avoid.includes(k))return false;const w=seatWh(k);if(!w)return false;const isK=!!PROV[w.p]&&PROV[w.p].k==='kinh';if(kinh)return isK;return w.p===homeP()&&!isK});const free=ks.filter(k=>{const o=S.off&&S.off[k];return !(o&&(o.holder||o.pham))&&!alive().some(p=>inClan(p)&&seatOfC(p)===k)});return (free.length?free:ks)[0]||null}
function phamPut(key,name,age,role,tag){if(!key)return null;const st=offState(key);S.phS=S.phS||{};let np=S.phS[tag]?npGet(S.phS[tag]):null;
  Object.assign(st,{n:name,age,f:'quyen',vac:false,holder:null,pham:tag,liem:R(10,45),ab:clamp(st.ab||60,60,130)});delete st.why;
  if(!np){np=npNew({n:name,g:'nam',age,role:'quan',f:'quyen'});S.phS[tag]=np.id}
  st.np=np.id;np.age=age;return np}
function phamFree(tag){const key=S.phS&&S.phS['k_'+tag];if(!key||!S.off||!S.off[key]||S.off[key].pham!==tag)return;const o=S.off[key];const T=seatTm(key);mkHolder(T,o);o.pham=null;o.np=null;o.vac=false;o.since=S.t}
function phamSeats(){if(DRY||!S||!S.dyn)return;S.phS=S.phS||{};const arc=S.arcs&&S.arcs.pm;const K=arc&&arc.K;
  /* d.1.5.63: chưa mở chuyện thì Kiên dừng ở Thượng thư, không quá 48 tuổi và chưa mất; mở rồi thì ghế theo đúng người trong chuyện, kể cả người nối */
  const sched=(K&&K.sched)||[72,192,312,408,504];const lag=(K&&K.lag)||0;const rank=K&&K.rank!=null?K.rank:Math.min(3,sched.filter(s=>S.t>=s+lag).length);
  const yr=Math.floor(S.t/12);const age=K?K.age:Math.min(24+yr,48);const life=K?K.life:99;
  const dead=!!K&&(!K.ok||age>life);const tenK=(K&&K.n)||'Phạm Trung Kiên';if(!dead&&S.phS.tenK&&S.phS.tenK!==tenK){delete S.phS.kien;delete S.phS.kienDead}if(!dead)S.phS.tenK=tenK;
  /* Kiên */
  const tid=PHAM_RK[Math.min(5,rank)];const kinh=rank>=3;
  if(dead){['kien','than1','than2'].forEach(tg=>{const np=S.phS[tg]?npGet(S.phS[tg]):null;if(np&&np.ok!==false&&tg==='kien'&&!S.phS.kienDead){S.phS.kienDead=S.t;np.ok=false}phamFree(tg)});return}
  const keyNow=S.phS.k_kien;const cur=keyNow&&S.off&&S.off[keyNow]&&S.off[keyNow].pham==='kien'&&seatT(keyNow)===tid;
  if(!cur){if(keyNow)phamFree('kien');const key=phamKey(tid,kinh);if(key){phamPut(key,tenK,age,'quan','kien');S.phS.k_kien=key}}
  else{const np=npGet(S.phS.kien);if(np)np.age=age;S.off[keyNow].age=age}
  /* hai người thân giữ ghế thấp hơn */
  [['than1','Phạm Trung Hòa',Math.max(0,rank-1)],['than2','Phạm Văn Cẩn',Math.max(0,rank-2)]].forEach(([tg,nm,rk],i)=>{if(rank<1&&i===1)return;const tt=PHAM_RK[Math.min(5,rk)];const k0=S.phS['k_'+tg];const ok=k0&&S.off&&S.off[k0]&&S.off[k0].pham===tg&&seatT(k0)===tt;if(!ok){if(k0)phamFree(tg);const key=phamKey(tt,rk>=3,[S.phS.k_kien]);if(key){phamPut(key,nm,age-(i?14:6),'quan',tg);S.phS['k_'+tg]=key}}})}
function officeTick(){
  if(S.t%12===1)phamSeats();
  if(S.off)for(const key in S.off){const o=S.off[key];const T=seatTm(key);if(!T){delete S.off[key];continue}
    if(o.holder){const h=P(o.holder);
      if(!h||!inClan(h)||seatOfC(h)!==key||!['quan','quan_ngu','nguy'].includes(h.job)){o.holder=null;o.vac=true;o.vacT=S.t;o.why='người cũ không còn giữ chức'}
      continue}
    if(o.vac){if(S.t-o.vacT>=2&&waitFill(key))continue;if(S.t-o.vacT>6){mkHolder(T,o);o.vac=false;o.since=S.t;delete o.why}continue}
    if(S.t%12===0)o.age++;
    const p=0.003+(o.age>=65?0.02:0)+(o.age>=72?0.04:0)+(o.liem<30?0.004:0);
    if(chance(p)){o.vac=true;o.vacT=S.t;o.why=o.age>=65?pick(['cáo lão về quê','qua đời']):o.liem<30?'bị hặc tội cách chức':pick(['được thăng chức nơi khác','đinh ưu về chịu tang','bị điều đi xa']);
      alive().filter(c=>isOff(c)&&c.flags.wait&&c.flags.wait.key===key).forEach(c=>{log(`Chức ${seatName(key)} trống: ${o.n} ${o.why}.`,'gd')});
      nguNotify(key)}
  }
  termTick();
  if(S.t%12===3)waitTick();
  if(S.t%12===7)officeFeud();
  if(S.t%12===0)dynYear();
}
const postOf=c=>c.post?OFFICES[c.post]:null;
const meetsPost=(c,key)=>{const T=seatTm(key);if(!T)return false;for(const k in T.req)if(c[k]<T.req[k])return false;return true};

/* nhà vua và triều đại */
const ERA_A=['Hưng','Thái','Vĩnh','Bảo','Cảnh','Thịnh','Chính','Thuận','Hoằng','Gia'];
const ERA_B=['Bình','Hòa','Định','Trị','Đức','Phúc','Long','Minh','An','Thái'];
function mkDyn(...a){return ENGX.fn.mkDyn(...a)}
/* ================= v6.4.1.7: hoàng đế và thiên hạ ================= */
/* d.k: vua đang trị vì (age tuổi, hp sức khỏe, tai tài, duc đức, uy uy quyền, nghi đa nghi; 0..100).
   d.dt dân tâm thiên hạ, d.qk quốc khố, d.loan mức loạn (0..100). d.heir: thái tử (set đã lập hay chưa).
   d.cr: khủng hoảng kế vị đang diễn ra (a: thái tử hoặc hoàng tử thứ nhất, b: thân vương; ours: phe nhà mình). */
const KT_N={minh:'Minh quân',thu:'Thủ thành',hon:'Hôn quân',bao:'Bạo quân',au:'Ấu chúa'};
function mkKing(...a){return ENGX.fn.mkKing(...a)}
function kType(k){if(!k)return 'thu';if(k.age<16)return 'au';if(k.duc<30)return 'bao';if(k.tai<38&&k.duc<65)return 'hon';if(k.tai>=70&&k.duc>=60)return 'minh';return 'thu'}
function dynEns(d){d=d||S.dyn||(S.dyn=mkDyn(S.t));if(!d.k)d.k=mkKing(R(24,46));if(d.dt==null){d.dt=R(45,70);d.qk=R(40,70);d.loan=R(5,25)}
  if(!d.heir)d.heir={set:false,n:mkGiven('nam'),age:0};return d}
const kingT=()=>{const d=S.dyn;return d&&d.k?kType(d.k):'thu'};
const KT_W={minh:{dt:1.2,qk:1,loan:-1.5},thu:{dt:0,qk:0.3,loan:0},hon:{dt:-1.5,qk:-1.5,loan:1.5},bao:{dt:-2.5,qk:-0.5,loan:2.5},au:{dt:-0.5,qk:-1,loan:1}};
function dynYear(){
  const d=dynEns();const k=d.k;
  k.age++;k.hp=clamp(k.hp+R(-6,4)-(k.age>50?(k.age-50)/3:0),0,100);k.uy=clamp(k.uy+R(-3,3)+(k.tai-50)/40+(S.war?-1:0),0,100);
  const W0=KT_W[kType(k)];
  if(window.BNTG&&window.BNTG.kt&&S.kt){d.loan=clamp(d.loan+W0.loan,0,100);window.BNTG.kt.dyn(d)} /* d.1.5.85: quốc khố, dân tình, loạn của Đại Nguyễn lấy từ kinh tế thật (engine-tg.js) */
  else{d.dt=clamp(d.dt+W0.dt+R(-3,3)+(S.war?-2:0)+(S.disaster?-2:0)+(d.qk<20?-2:0),0,100);
  d.qk=clamp(d.qk+W0.qk+R(-3,3)+(S.war?-3:0),0,100);d.loan=clamp(d.loan+W0.loan+R(-3,3)+(d.dt<30?3:0)+(d.dt>65?-2:0),0,100)}
  famYear(d);
  dynSnap(d);
  if(d.fixed&&S.t<d.fixed+120){
    /* vua đầu: giữ đúng tư cách minh quân đến lúc gần mất, không lập thái tử, không chết sớm. Cuối đời thì tranh ngôi nổ ra. */
    if(S.t<d.fixed-60){k.hp=Math.max(k.hp,80);k.tai=Math.max(k.tai,78);k.duc=Math.max(k.duc,70);k.nghi=Math.min(k.nghi,35)}
    else if(!d.cr&&!d.heir.set&&S.t>=d.fixed-40)crStart(d,true);
    else if(!d.cr&&d.heir.set&&S.t>=d.fixed)d.fixed=null; /* d6: đã hòa giải xong và đến hạn thì thả vua về luật thường, không mở lại khủng hoảng */
    return}
  if(!d.heir.set&&k.age>=28&&chance(0.15)){const pr=famHeir(d);if(pr){pr.st='heir';d.heir={set:true,n:pr.n,age:pr.age,id:pr.id};log(`Hoàng đế lập hoàng tử ${pr.n} làm thái tử.`,'gd')}}
  /* khủng hoảng kế vị: vua già yếu mà chưa lập thái tử */
  if(!d.cr&&!d.heir.set&&(k.age>=55||k.hp<40)&&chance(0.25))crStart(d);
  /* vua băng hà theo tuổi và sức khỏe */
  const dieP=0.004+Math.max(0,k.age-50)*0.004+(k.hp<30?0.06:0)+(k.hp<15?0.15:0);
  if(chance(dieP))kingDie(d);
}
function kingDie(...a){return ENGX.fn.kingDie(...a)}
/* v6.5.2/6.5.3: bảng thời thế chỉ chụp lại mỗi năm (hoặc khi có biến động: vua đổi, tranh ngôi, thanh trừng). Nhà có người giữ chức ở kinh thành hoặc có Giám chính thì thấy rõ; không thì chỉ nghe đồn. */
const imperialTitle=d=>`Triều ${d.name} · ${d.era} · Hoàng Đế ${d.emp}`;
function kinhOff(...a){return ENGX.fn.kinhOff(...a)}
function thoiTheBuild(){const d=dynEns();const k=d.k;const t=kType(k);
  const KTX={minh:"Hoàng đế sáng suốt, thưởng phạt phân minh",thu:"Hoàng đế giữ nếp cũ, không làm gì lớn",hon:"Hoàng đế ham vui, bỏ bê triều chính",bao:"Hoàng đế tàn bạo, giết người không ghê tay",au:"Vua còn nhỏ tuổi, quyền nằm trong tay quan nhiếp chính"};
  const dtx=d.dt>=65?"dân chúng an cư":d.dt>=40?"lòng dân tạm yên":d.dt>=20?"dân oán khắp nơi":"dân tình như nồi nước sôi";
  const qtx=d.qk>=60?"quốc khố đầy":d.qk>=30?"quốc khố vừa đủ":"quốc khố trống rỗng";const ltx=d.loan>=60?"giặc giã nổi lên nhiều nơi":d.loan>=30?"đây đó có trộm cướp":"thiên hạ yên ổn";
  const ktx=k.hp<35?" Nghe nói long thể bất an.":"";const ntx=k.nghi>=65?" Vua đa nghi, quan lại ai cũng giữ mình.":"";
  const htx=d.heir.set?` Thái tử ${d.heir.n} đã được lập.`:" Ngôi thái tử còn bỏ trống.";
  return {full:`${KTX[t]}; ${dtx}, ${qtx}, ${ltx}.${ktx}${ntx}${htx}`,rumor:`Người ta đồn: ${pick([KTX[t].toLowerCase(),"trong triều có chuyện lớn","mọi sự vẫn như cũ"])}; ${dtx}.`}}
function dynSnap(d){d=d||dynEns();d.snap=Object.assign(thoiTheBuild(),{t:S.t});return d.snap}
function thoiTheTxt(full){const d=dynEns();if(!d.snap)dynSnap(d);return (full||thanHas("giamchinh")||kinhOff())?d.snap.full:d.snap.rumor}
const relW=v=>v>=40?'quý mến nhà mình':v>=15?'có thiện cảm':v>-15?'xã giao':v>-40?'có ác cảm':'thù ghét nhà mình';
function famCard(...a){return ENGX.fn.famCard(...a)}
function thoiTheCard(){const d=dynEns();const k=d.k;const AD=window.BN_ADMIN;const clear=thanHas('giamchinh')||kinhOff();
  return `<section class="card"><span class="eyebrow">Thời thế</span><h2>${esc(imperialTitle(d))}</h2><p class="kvline">${thoiTheTxt()}</p>
   ${d.cr&&clear?`<p class="kvline down">Triều đình đang tranh ngôi: ${window.BN_CD?esc(window.BN_CD.crTxt(d.cr)):esc(d.cr.a.n)+' và '+esc(d.cr.b.n)}.${d.cr.kin&&CR_KIN[d.cr.kin]?' '+CR_KIN[d.cr.kin]:''}${d.cr.ours!=='n'?` Nhà mình đứng về phía ${esc(d.cr[d.cr.ours].n)}.`:''}</p>`:''}
   ${AD?`<p class="kvline muted"><small>(admin) ${KT_N[kType(k)]} · tuổi ${k.age} · sức ${Math.round(k.hp)} · tài ${k.tai} · đức ${k.duc} · uy ${Math.round(k.uy)} · nghi ${k.nghi} · dân tâm ${Math.round(d.dt)} · quốc khố ${Math.round(d.qk)} · loạn ${Math.round(d.loan)}</small></p>`:''}</section>`}
/* ---------- v6.7.0-d4: hoàng tộc (S.dyn.fam) ----------
   Mỗi người có id, tên, tuổi, vai (hau phi tu cong vuong qc), met (nhà mình đã gặp chưa, đặt bằng việc có thật: yến cung, đại lễ, tuần du, tuyển tú...), rel (thiện cảm với nhà mình).
   tu = hoàng tử (st: tu chưa phong, heir thái tử), vuong = thân vương có đất phong, cong = công chúa (wed tên chồng), qc = quốc công. */
function famNew(...a){return ENGX.fn.famNew(...a)}
const famProvs=()=>Object.keys(PROV).filter(p=>PROV[p].nat==='trieu'&&PROV[p].k!=='kinh');
function famEnsure(...a){return ENGX.fn.famEnsure(...a)}
const famName=(p,role)=>p?(({hau:'Hoàng hậu',phi:'Phi',tu:'Hoàng tử',cong:'Công chúa',vuong:'Thân vương',qc:'Quốc công'})[role||p.role]||'')+' '+(p.sur&&(p.role==='hau'||p.role==='phi'||p.role==='qc')?p.sur+' '+p.n:p.n):'';
function famPerson(...a){return ENGX.fn.famPerson(...a)}
function famHeir(...a){return ENGX.fn.famHeir(...a)}
function famYear(...a){return ENGX.fn.famYear(...a)}
/* vua mới: đổi hậu, thái hậu, các hoàng tử còn lại thành thân vương */
function famReign(...a){return ENGX.fn.famReign(...a)}
/* ---------- khủng hoảng kế vị (tuyến 6 của file quan trường) ---------- */
const CR_STEPS=['tc_vua_benh','tc_loi_keo','tc_chieu_binh','tc_lam_chung','tc_phe_lap','tc_danh_trao','tc_gioi_nghiem'];
const CR_KIN={anhem:'Hai người là anh em, cùng con vua, khác mẹ, nay thành đối thủ của nhau.',anhho:'Hai người là anh em họ, ai cũng nói mình mới đáng ngồi ngai vàng.',chucau:'Người chú là em ruột nhà vua, người cháu là con vua. Chú muốn nối ngôi anh, cháu muốn giữ ngôi của cha.'};
function crStart(d,hard){const F=famEnsure(d);
  if(window.BN_CD)return crStartN(d,F,hard);
  const pr=F.tu.filter(p=>p.dead==null&&p.age>=12).sort((a,b)=>b.age-a.age);
  while(pr.length<1){const p=famNew('tu',R(14,24),{m:F.hau.id,tai:R(30,90),duc:R(30,90),st:'tu'});F.tu.push(p);pr.push(p)}
  const A=pr[0];const bro=F.vuong.filter(p=>p.dead==null&&p.age>=20);
  const two=pr.length>=2&&(!bro.length||chance(0.5));const Bp=two?pr[1]:(bro.length?pick(bro):(()=>{const p=famNew('vuong',R(28,50),{land:famProvs().length?pick(famProvs()):null,td:'nghi',tai:R(40,90),duc:R(30,80),f:'quyen',st:'vuong'});F.vuong.push(p);return p})());
  const kin=two?'anhem':'chucau';const hp=hard?()=>R(46,56):null;
  d.cr={st:0,t:S.t,next:S.t+R(1,4),kin,a:{id:A.id,n:'Hoàng tử '+A.n,f:'hoang',pow:hp?hp():R(40,60)},b:{id:Bp.id,n:(two?'Hoàng tử ':'Thân vương ')+Bp.n,f:'quyen',pow:hp?hp():R(35,65)},ours:'n',act:0,seen:{}};
  if(hard)d.loan=clamp((d.loan||0)+R(4,9),0,100);dynSnap(d);
  log(hard?'Hoàng đế tuổi đã cao, long thể suy yếu mà chưa lập thái tử. Triều đình ngầm chia hai phe, không khí căng như dây đàn.':'Hoàng đế lâm bệnh mà chưa lập thái tử. Các hoàng tử, thân vương bắt đầu lôi kéo đại thần.','hi');
  qtLog('Khủng hoảng kế vị',`Hoàng đế ${d.emp} lâm bệnh, chưa lập thái tử. ${d.cr.a.n} và ${d.cr.b.n} tranh ngôi. ${CR_KIN[kin]}`)}
/* d.1.5.52 (chủ dự án 27/11: "tranh ngôi không phải lúc nào cũng chỉ 2 người, chỉ những hoàng tử đa mưu đa tài, có tham vọng lớn"): chỉ người đủ sức và có chí mới tranh, tối đa bốn; mỗi phe quan phò một người. Không đủ hai người thì không có khủng hoảng (trừ cuối đời vua đầu). */
function crStartN(d,F,hard){const chon=window.BN_CD.chonTranh(F,hard);if(!chon)return;const L=chon.L;while(hard&&L.length<2){const p=famNew('vuong',R(28,50),{land:famProvs().length?pick(famProvs()):null,td:'nghi',tai:R(55,90),duc:R(30,80),f:'quyen',st:'vuong',tv:R(66,90),muu:R(60,85)});F.vuong.push(p);L.push(p)}if(L.length<2)return;
  let A=L.find(p=>p.role==='tu')||L[0];const con=L.filter(p=>p!==A);const Bp=con[0];const ten=p=>(p.role==='tu'?'Hoàng tử ':'Thân vương ')+p.n;
  const kin=A.role==='tu'&&Bp.role==='tu'?'anhem':A.role==='tu'?'chucau':'anhho';const sp=()=>hard?R(46,56):R(38,62);
  d.cr={st:0,t:S.t,next:S.t+R(1,4),kin,a:{id:A.id,n:ten(A),f:'hoang',pow:sp()},b:{id:Bp.id,n:ten(Bp),f:'quyen',pow:sp()},ours:'n',act:0,seen:{}};
  con.slice(1,3).forEach((p,i)=>{d.cr[i?'d':'c']={id:p.id,n:ten(p),f:'thuc',pow:R(28,50)}});window.BN_CD.phoNgoi(d.cr);
  if(hard)d.loan=clamp((d.loan||0)+R(4,9),0,100);dynSnap(d);const may=['a','b','c','d'].filter(k=>d.cr[k]).length;
  log(hard?'Hoàng đế tuổi đã cao, long thể suy yếu mà chưa lập thái tử. Triều đình ngầm chia phe, không khí căng như dây đàn.':'Hoàng đế lâm bệnh mà chưa lập thái tử. Hoàng tử, thân vương có chí lớn bắt đầu lôi kéo đại thần.','hi');
  qtLog('Khủng hoảng kế vị',`Hoàng đế ${d.emp} lâm bệnh, chưa lập thái tử. ${may} người tranh ngôi. ${window.BN_CD.crTxt(d.cr)}.`)}
const crActor=()=>alive().filter(p=>inClan(p)&&p.job==='quan'&&p.lv>=3).sort((a,b)=>b.lv-a.lv)[0]||alive().filter(p=>inClan(p)&&p.job==='quan_ngu'&&p.lv>=5).sort((a,b)=>b.lv-a.lv)[0]||alive().filter(p=>inClan(p)&&(p.tuoc||0)>=2).sort((a,b)=>b.tuoc-a.tuoc)[0]||null; /* d9.12: không còn gọi người đã nghỉ hưu vì nhà giàu */
function crMonth(){const d=S.dyn;if(!d||!d.cr||S.t<d.cr.next)return;const cr=d.cr;
  if(cr.st>=CR_STEPS.length){if(d.fixed&&S.t<d.fixed)return;kingDie(d,'băng hà giữa lúc tranh ngôi');return}
  if(cr.c&&cr.st>=1&&!cr.moi3){const w3=crActor();if(w3&&EVMAP.cd_hoang_tu_thu_ba){cr.moi3=1;enqueue('ev',w3.id,{ev:'cd_hoang_tu_thu_ba',data:{}});cr.next=S.t+R(2,4);return}}
  const who=crActor();const ev=CR_STEPS[cr.st];cr.st++;cr.next=S.t+R(4,8);cr.seen=cr.seen||{};if(cr.seen[ev])return;cr.seen[ev]=S.t;
  if(who&&EVMAP[ev])enqueue('ev',who.id,{ev,data:{}});else{cr.a.pow+=R(-5,5);cr.b.pow+=R(-5,5)}}
/* ai thắng: phe mạnh hơn, cộng phần nhà mình góp; thắng thì phò tá có công, thua thì bị thanh toán */
function crRes(d){const cr=d.cr;const w=window.BN_CD?window.BN_CD.ketQua(cr):(cr.a.pow+R(-20,20)>=cr.b.pow+R(-20,20)?'a':'b');const win=cr[w];
  const offs=alive().filter(p=>inClan(p)&&['quan','quan_ngu'].includes(p.job));
  if(cr.ours===w){offs.forEach(p=>{qtAdd(p,{fav:25});p.cong=(p.cong||0)+(cr.act?120:50);tuocCheck(p,'phò tá tân đế');tuocMsg=''});cf(20,'Phò tá tân đế');{const w4=WP.find(x=>x.id==='T4');if(cr.act>=2&&!S.over&&w4.st()>=2)setTimeout(()=>{if(S&&!S.over)wpWin(w4)},0)}
    qtLog('Phò tá tân đế',`Họ ${esc(S.surname)} đứng về phía ${win.n} từ đầu. Tân đế lên ngôi, cả họ được trọng thưởng.`);log(`${win.n} thắng trong cuộc tranh ngôi. Nhà mình phò tá có công, được trọng thưởng.`,'gd')}
  else if(cr.ours!=='n'){offs.forEach(p=>{qtAdd(p,{risk:cr.safe?25:45,fav:-30});if(cr.act>=2){qtAdd(p,{crime:4});const q=qtOf(p);if(q.st<2){q.st=2;enqueue('ev',p.id,{ev:'qt_dan_hac'})}}});cf(-25,'Theo nhầm phe tranh ngôi');
    qtLog('Theo nhầm phe tranh ngôi',`Họ ${esc(S.surname)} đứng về phía ${cr[cr.ours].n}. ${win.n} lên ngôi và bắt đầu thanh toán.`);log(`${win.n} thắng trong cuộc tranh ngôi. Nhà mình đứng nhầm phe, tân đế bắt đầu thanh toán.`,'hi')}
  else{offs.forEach(p=>qtAdd(p,{fav:-5}));log(`${win.n} thắng trong cuộc tranh ngôi. Nhà mình đứng ngoài, không được gì cũng không mất gì.`)}
  const wp=win.id?famPerson(win.id):null;return {n:win.n.replace(/^(Hoàng tử|Hoàng tôn|Thân vương) /,''),age:wp?wp.age:R(18,40),id:win.id}}
/* ---------- nhà vua với triều chính: thăng chức, quan tham, sự kiện thời thế ---------- */
const kingPromoF=()=>({minh:1.25,thu:1,hon:0.85,bao:0.75,au:0.9})[kingT()]||1;
function kingMonth(...a){return ENGX.fn.kingMonth(...a)}
/* ---------- thanh trừng khi vua đa nghi (tuyến 4) ---------- */
function purgeYear(){if(window.D.curNat()!=='trieu')return;const d=S.dyn;if(!d||!d.k)return;const k=d.k;if(k.nghi<60||!chance((k.nghi-50)/120+(S.dx&&S.dx.pow>=70?0.08:0)))return;
  const C=court();const big=FACK.slice().sort((a,b)=>C.f[b].pow-C.f[a].pow)[0];
  qtLog('Vua bắt đầu thanh trừng',`Hoàng đế ${d.emp} nghi kỵ phe ${facN(big)} lộng quyền.`);log(`Hoàng đế nghi kỵ phe ${facN(big)}, trong triều bắt đầu thanh trừng.`,'hi');
  alive().filter(p=>inClan(p)&&p.job==='quan').forEach(p=>{const q=qtOf(p);qtAdd(p,{risk:q.f===big?20:6});if(chance(0.5))enqueue('ev',p.id,{ev:pick(q.f===big?['qt4_danh_sach_bi_thu','qt4_dong_minh_quay','qt4_goi_doi_chat']:['qt4_trieu_kien','qt4_mat_chi','qt4_tu_sat_nguc']),data:{f:big}})});
  if(chance(0.5))facFall(big,'bị vua nghi lộng quyền, bắt ngay giữa triều');
  /* d9: các quan giữ ghế cao thuộc phe bị nghi bị cách chức, thành NPC nhớ mối hận */
  {let n=0;if(S.off)for(const key in S.off){const o=S.off[key];const T=seatTm(key);if(!T||T.r<5||o.vac||o.holder||o.f!==big||!chance(0.35))continue;const np=holderNp(o);memP(np,'oan',{o:null,w:60});o.vac=true;o.vacT=S.t;o.why='bị thanh trừng';n++;if(n>=6)break}
   if(n)ledAdd('thanh_trung',[],{f:big,n},{fam:true,w:40,m:false})}}

/* ================= v6.4.1.7: danh hiệu cấp Thần ================= */
/* Mỗi danh hiệu trong họ chỉ một người giữ cùng lúc. Tác dụng lên cả họ, nhẹ, phần lớn là giảm thiệt hại; mất ngay khi người giữ qua đời.
   Sau khi người giữ mất, trẻ sinh ra trong họ có 3% mang đặc tính "cái thế" (thiên mệnh) tương ứng; mỗi lúc chỉ một người mang. */
const THAN={
  thany:{n:'Thần Y',jobs:[['y',3],['nguy',2]],biz:'yquan',st:{tri:200},d:'Người trong họ ít mắc bệnh hơn, khi có dịch ít bị nhiễm hơn khoảng 20%; người già yếu đi chậm hơn',tm:'tm_thany',sk:'tri'},
  vothan:{n:'Võ Thần',jobs:[['hiep',3]],biz:'voquan',st:{vo:200,tri:100},d:'Con cháu luyện võ nhanh hơn 15%; người nhà đi lính ít tử trận hơn; giặc đến làng thì người nhà được che chở',tm:'tm_vothan',sk:'vo'},
  thanhnhan:{n:'Thánh Nhân',jobs:[['su',4]],biz:'truong',st:{tri:200},d:'Con cháu đi học tiến nhanh hơn 15%, đi thi được cộng điểm; danh vọng gia tộc tăng dần',tm:'tm_thanhnhan',sk:'tri'},
  thuongthanh:{n:'Thương Thánh',jobs:[['tieunhi',3]],biz:'tiem',st:{eq:170},d:'Mọi cơ sở của họ lãi thêm 8%; buôn chuyến ít gặp nạn hơn',tm:'tm_thuongthanh',sk:'eq'},
  camthanh:{n:'Cầm Thánh',jobs:[['nghe',3]],biz:'ganhhat',st:{mi:170},d:'Con cháu mị lực lớn nhanh hơn 10%; danh vọng gia tộc tăng dần',tm:'tm_camthanh',sk:'mi'},
  detieu:{n:'Thiên hạ đệ nhất tiêu',jobs:[['tieu',3]],biz:'tieucuc',st:{vo:170},d:'Chuyến buôn và tiêu cục của họ gần như không bị cướp',tm:'tm_detieu',sk:'vo'},
  thannong:{n:'Thần Nông',jobs:[['nong',3]],st:{suc:160},d:'Ruộng ít mất mùa hơn nhiều, được mùa thêm',tm:'tm_thannong',sk:'suc'},
  thantuong:{n:'Thần Tượng',jobs:[['tho',4]],biz:'xuong',st:{vo:150},sk2:{ky:90},d:'Xưởng của họ lãi thêm 10%',tm:'tm_thantuong',sk:'vo'},
  giamchinh:{n:'Giám Chính',jobs:[['diaky',3]],st:{tri:200},d:'Chọn được ngày lành: đi thi được cộng điểm; báo trước thiên tai nên thiệt hại giảm; đọc được thiên mệnh của triều đình',tm:'tm_giamchinh',sk:'tri'}};
const THK=Object.keys(THAN);
(function(){THK.forEach(id=>{const T=THAN[id];TRAITS['than_'+id]={n:T.n,c:'y',than:id,d:`${T.d}.`};
  TRAITS[T.tm]={n:T.n.replace(/^Thiên hạ đệ nhất /,'Đệ nhất ')+' cái thế',c:'y',tm:id,d:`Tư chất cao, học nghề ấy nhanh gấp đôi, dễ mở trần 200. Lắm kiếp nạn.`}});
  TRAITS.tm_devuong={n:'Đế vương chi tướng',c:'y',tm:'devuong',d:'Người gặp đều kính sợ, uy và danh vọng lớn nhanh. Triều đình mà biết thì chẳng để yên.'};
  TRAITS.tm_kytai={n:'Kỳ tài',c:'y',tm:'kytai',d:'Học gì cũng nhanh, mọi chỉ số có tư chất cao. Kiếp nạn cũng nhiều.'}})();
const thanHolder=id=>{S.than=S.than||{};const h=S.than[id];const p=h?P(h):null;return p&&p.dead==null&&inClan(p)?p:null};
const thanHas=id=>!!(S&&S.than&&thanHolder(id));
const jobTop=(c,T)=>T.jobs.some(([j,lv])=>c.job===j&&c.lv>=lv)||(T.biz&&c.job==='chu'&&bizOf(c)&&bizOf(c).type===T.biz&&bizOf(c).lv>=BIZ[T.biz].lv.length-1);
function thanEligible(c,id){const T=THAN[id];if(!inClan(c)||c.away||age(c)<35||(c.fame||0)<FAME_SELF[2][0]||(c.m||0)<110)return false;if(!jobTop(c,T))return false;
  for(const k in T.st)if((c[k]||0)<T.st[k])return false;for(const k in (T.sk2||{}))if(skv(c,k)<T.sk2[k])return false;
  if(thanHolder(id)||(c.flags['thT_'+id]||0)>S.t)return false;return true}
function thanYear(){if(!head())return;S.than=S.than||{};
  THK.forEach(id=>{const h=S.than[id];if(h){const p=P(h);if(!p||p.dead!=null||!inClan(p)){S.than[id]=null;(S.thanDead=S.thanDead||{})[id]={t:S.t,by:h};
      if(p){removeTrait(p,'than_'+id);qtLog(`${THAN[id].n} qua đời`,`${nameOf(p)}, ${THAN[id].n.toLowerCase()} của họ ${esc(S.surname)}, đã qua đời. Từ nay chờ người cái thế.`)}}}
    if(!thanHolder(id)){const c=alive().find(p=>thanEligible(p,id));if(c&&chance(0.5))enqueue('ev',c.id,{ev:'th_kn1',data:{id}})}})}
function thanGrant(c,id){S.than=S.than||{};S.than[id]=c.id;addTrait(c,'than_'+id);c.fame+=200;cf(80,`Có người được tôn là ${THAN[id].n}`);
  qtLog(`Phong ${THAN[id].n}`,`${nameOf(c)} được thiên hạ tôn là ${THAN[id].n}.`);log(`${nameOf(c)} được thiên hạ tôn là ${THAN[id].n}.`,'gd')}
const thanFail=(c,id)=>{c.flags['thT_'+id]=S.t+60};
/* thiên mệnh lúc sinh: 1/2000 đứa trẻ có một thiên mệnh, chọn đều trong khoảng 11 loại (nên mỗi loại, kể cả Đế vương chi tướng, chỉ khoảng 1/22.000); nếu một danh hiệu cấp Thần trong họ đã khuất mà chưa ai mang cái thế thì 3% (con cháu trực hệ của người khuất 6%) */
function tmBirth(p){p.tmChk=1;const have=t=>alive().some(x=>inClan(x)&&(x.traits||[]).includes(t));
  const pool=[];Object.entries(S.thanDead||{}).forEach(([id,v])=>{const T=THAN[id];if(!T||have(T.tm)||thanHolder(id))return;const up=x=>x&&(x.parents.includes(v.by)||x.parents.some(i=>{const q=P(i);return q&&q.parents.includes(v.by)}));pool.push([T.tm,up(p)?0.06:0.03])});
  for(const [t,pr] of pool)if(chance(pr)){tmGive(p,t);return}
  if(chance(1/2000)){const t=pick(['tm_devuong','tm_kytai',...THK.map(id=>THAN[id].tm)]);if(!have(t))tmGive(p,t)}}
function tmGive(p,t){addTrait(p,t);const T=TRAITS[t];const id=T.tm;const th=THAN[id];p.gn=p.gn||{};
  const up=k=>{if(p.gn[k])p.gn[k]=p.gn[k].map(v=>Math.max(v,R(88,100)))};if(th)up(th.sk);else if(id==='kytai')['tri','vo','mi','eq'].forEach(up);else if(id==='devuong'){up('eq');up('mi')}
  p.nat0=null;p.nb=null;log(`Đứa trẻ ${nameOf(p)} sinh ra, có người bảo mang ${T.n.toLowerCase()}.`,'gd')}
const tmOf=c=>(c.traits||[]).map(t=>TRAITS[t]).find(T=>T&&T.tm)||null;
function tmYear(){alive().forEach(c=>{const T=tmOf(c);if(!T||!inClan(c)||age(c)<12||c.away)return;if(!c.flags.tmW){c.flags.tmW=1;enqueue('ev',c.id,{ev:'tm_thuc_tinh',data:{}});return}if(chance(0.06))enqueue('ev',c.id,{ev:'tm_kiep_nan',data:{}})})}

/* ================= v6.4.1.7: chiến tranh tại nơi ở ================= */
/* giặc tới làng: mỗi người ở nhà có thể mất mạng; người võ giỏi nhất nhà che chở cho cả nhà, Võ Thần trong họ che chở thêm */
function warRaid(sev){const mem=alive().filter(p=>inClan(p)&&inMain(p)&&!p.away);if(!mem.length)return {dead:[],best:null};
  const best=mem.filter(p=>age(p)>=16&&age(p)<65).sort((a,b)=>b.vo-a.vo)[0];const shield=(best?best.vo:20)/250+(thanHas('vothan')?0.3:0)+Math.min(0.35,projN('giabinh')/400);
  const base=[0,0.04,0.09,0.18][sev]||0.06;const dead=[];
  mem.forEach(p=>{const a=age(p);const pr=base*Math.max(0.1,1-shield)*(a<10||a>65?1.5:1)*(p.vo>=70?0.5:1)*(p===best?0.7:1);if(chance(pr))dead.push(p)});
  dead.forEach(p=>die(p,'chết trong binh lửa'));return {dead,best}}
function chMonth(){const w=S.war;if(!w||!head())return;
  if(w.near===0&&chance(0.07)){const id=pick(['ch_giac_den','ch_cuop_luong','ch_lang_chay','ch_bat_phu','ch_cuu_nguoi']);if(EVMAP[id]&&(S.cool[id]||-1e9)<=S.t){S.cool[id]=S.t+8;enqueue('ev',S.head,{ev:id,data:{}})}}
  else if(w.near===1&&chance(0.02)){const id=pick(['ch_tan_quan','ch_bat_phu']);if(EVMAP[id]&&(S.cool[id]||-1e9)<=S.t){S.cool[id]=S.t+12;enqueue('ev',S.head,{ev:id,data:{}})}}}

/* ----- người nhà đi theo khi nhậm chức xa ----- */
const baseFollow=p=>!!p&&inClan(p)&&!isHead(p)&&!['quan','quan_ngu','hiep','vua'].includes(p.job)&&!Object.values(S.coff||{}).includes(p.id);
function famOf(...a){return ENGX.fn.famOf(...a)}
const followers=c=>S.people.filter(p=>p.dead==null&&p.away&&p.away.type==='follow'&&p.away.of===c.id);
function unpostFol(c,quiet){
  const f=followers(c);f.forEach(p=>{p.away=null});
  if(f.length&&!quiet)log(`${f.map(p=>p.given).join(', ')} theo ${c.given} trở về nhà.`,'gd');
  return f}
function setPost(c,key,mode){
  const W=seatWh(key);
  const prev=followers(c);const f=famOf(c);
  prev.forEach(p=>{p.away=null});
  c.pst={p:W.p,u:W.unit,fam:mode,t:S.t};
  const go=[];if(mode>=1&&f.sp)go.push(f.sp);if(mode>=2)f.kids.forEach(k=>go.push(k));
  go.forEach(p=>{p.away={type:'follow',of:c.id,p:W.p}});
  return go;
}
function needMove(c,key){
  if(isHead(c))return false;
  const W=seatWh(key);if(!W||!S.loc)return false;
  return W.p!==whereP(c); /* v6.7.0-d5: so với nơi người ấy thật sự ở (chi họ ở xa tính theo tỉnh của chi) */
}
function postPopup(c,key){
  if(seatOfC(c)!==key||!inPost(c))return;
  const nm=seatName(key),W=seatWh(key);
  if(isHead(c)){
    /* v6.5.3: gia chủ phải ở nhà chính, nên nhận ghế ở tỉnh khác thì cả nhà phải dọn tới, hoặc từ chối ghế */
    const W0=seatWh(key);unpostFol(c,true);c.pst=null;
    if(!W0||!S.loc||W0.p===S.loc.p){delete c.flags.prevSeat;return}
    const to=W0.p,tmax=({lang:1,bien:1})[PROV[to].k]!=null?1:2,tden=Math.min((S.loc&&S.loc.t)||0,tmax),info=moveCost({p:to},tden),blk=w_closed(to)?`Đường vào ${PROV[to].n} đang có giặc, không thể đến.`:'';
    const refuse=c=>{const pv=c.flags.prevSeat;delete c.flags.prevSeat;releaseSeat(c);c.post=null;c.seat=null;c.sg=null;c.postT=null;
      if(pv&&seatTm(pv.seat)&&assignPost(c,pv.seat,true)){c.lv=pv.lv;c.postT=pv.postT||S.t;c.flags.noPromoUntil=S.t+18;return `${esc(c.given)} từ chối đi xa, xin ở lại chức cũ ${esc(seatName(pv.seat))}.`+fx(c,{fame:-2})}
      /* d.1.5.73: võ quan từ chối ghế xa không bị đuổi khỏi quân ngũ như quan văn chờ bổ; lui một cấp, chờ ghế khác */
      if(c.job==='quan_ngu'){c.lv=Math.max(0,(c.lv||1)-1);c.flags.noPromoUntil=S.t+18;return `${esc(c.given)} từ chối đi xa nhậm chức, ở lại quân ngũ, lui về cấp ${jobName(c).toLowerCase()} chờ ghế khác.`+fx(c,{fame:-2})}
      c.flags.hauBo={r:Math.max(0,(c.lv||1)-1),t:S.t+R(8,20)};c.job='none';c.lv=0;c.bonus=0;c.flags.noPromoUntil=S.t+12;
      return `${esc(c.given)} từ chối đi xa nhậm chức, xin ở lại với gia đình. Tên vẫn nằm trong sổ hậu bổ chờ ghế khác.`+fx(c,{fame:-2})};
    choicePopup(c,'Hoạn lộ','Nhậm chức ở xa',`${esc(c.given)} được bổ <b>${esc(seatName(key))}</b> ở ${esc(provN(to))}. Gia chủ không thể bỏ nhà mà đi, nên muốn nhận chức thì <b>${alive().filter(p=>inClan(p)&&inMain(p)).length>1?'cả nhà':'người ấy'} phải dọn tới ${esc(provN(to))}</b>: ${[(S.farm.own>0||S.farm.rent>0)?'bán ruộng ở nơi cũ':'',S.biz.length?'dời cơ sở làm ăn theo':'','mất bớt quan hệ cũ'].filter(Boolean).join(', ')}. Không muốn thì xin từ chối.${blk?' <b class="down">'+esc(blk)+'</b>':''}`,[
      {l:`Dời cả nhà tới ${provN(to)}`,c:()=>!blk,f:c=>{delete c.flags.prevSeat;const rt=moveRoute(to);const mo=Math.max(1,Math.ceil(rt?rt.thang:info.mo));/* d.1.5.63 (chủ dự án duyệt 28/11): một tháng bổng của phẩm sắp nhận nhân với số tháng đường cộng một; xe ngựa do triều đình lo */const bo=Math.round(offPay(seatTm(key).r,seatTm(key).sg));const cap=bo*(mo+1);S.money+=cap;log(`Triều đình cấp cho ${nameOf(c)} ${money(cap)} tiền đi đường.`,'gd');const kq=startMove(to,tden,false,true,Math.round(cap*0.85/mo));if(!S.journey){S.money-=cap;return kq||'Chưa đi được.'}return `Triều đình cấp trước ${money(cap)} đi đường. Cả nhà ${esc(c.given)} lên đường đi ${esc(provN(to))}, khoảng ${mo} tháng nữa ${c.g==='nữ'?'bà':'ông'} mới tới nhậm chức ${esc(seatName(key))}.`+fx(c,{fame:3})}},
      {l:'Từ chối chức này',f:refuse}]);
    return}
  if(!needMove(c,key)){unpostFol(c,true);c.pst=null;return}
  const f=famOf(c);const fare=mmn(1+bacOf(c)*0.5);
  const alone=c=>{setPost(c,key,0);const fam=f.sp||f.kids.length;
    if(f.sp)fx(f.sp,{tam:-3});f.kids.forEach(k=>fx(k,{tam:-2}));
    return `${esc(c.given)} một mình lên đường tới ${esc(provN(W.p))}, nhậm chức ${esc(nm)}.`+(fam?fx(c,{tam:-4}):'')};
  if(!f.sp&&!f.kids.length){log(`${nameOf(c)} lên đường tới ${provN(W.p)}, nhậm chức ${nm}.`);setPost(c,key,0);return}
  const opts=[{l:'Đi một mình',s:`Gia đình ở lại nhà, mình nhớ nhà, nhưng đỡ tốn kém và được tự do làm việc.`,f:alone}];
  if(f.sp)opts.push({l:`Dắt ${f.sp.given} đi cùng`,s:'Triều đình cấp lộ phí. Có người chăm sóc cơm nước, vợ chồng không xa cách.',f:c=>{const go=setPost(c,key,1);return `${esc(c.given)} dắt ${esc(f.sp.given)} tới ${esc(provN(W.p))} nhậm chức ${esc(nm)}.`+fx(c,{tam:5})+fx(f.sp,{tam:2})}});
  /* v6.4.1.6: cả nhà dọn đến, lập chi họ ở nơi nhậm chức (gia chủ không được chọn: gia chủ phải ở nhà chính) */
  if(!isHead(c)&&(f.sp||f.kids.length))opts.push({l:`Cả nhà dọn đến, lập chi họ ở ${provN(W.p)} (${money(fare*2)})`,c:()=>S.money>=fare*2,f:c=>{S.money-=fare*2;setPost(c,key,0);const id=farBranch(c,W.p,[f.sp,...f.kids].filter(Boolean));
    return `Cả nhà ${esc(c.given)} dọn hẳn tới ${esc(provN(W.p))}, dựng nhà mới, lập ${esc(S.hh[id].name)}. Lương quan vào quỹ của chi; chi tự lo ăn tiêu.`+fx(c,{tam:4})}});
  if(f.kids.length)opts.push({l:`Dắt cả nhà đi cùng${f.sp?'':', chỉ con nhỏ'} `,s:`Triều đình cấp lộ phí. ${f.kids.length} con nhỏ theo cha mẹ, học hỏi từ quan trường nhưng xa quê.`,f:c=>{const go=setPost(c,key,2);return `Cả nhà ${esc(c.given)} dọn tới ${esc(provN(W.p))}, nhậm chức ${esc(nm)}.`+fx(c,{tam:6,fame:2})}});
  choicePopup(c,'Hoạn lộ','Đi nhậm chức',`${esc(c.given)} được bổ <b>${esc(nm)}</b> ở ${esc(provN(W.p))}, cách quê nhà khá xa. Quan thời xưa thường dắt cả nhà đi cùng, nhưng cũng có người để vợ con ở lại lo việc nhà. Đi đâu cũng phải theo lệ hồi tị, không làm quan ở quê, không ngồi cùng nha môn với người nhà.`,opts);
}

/* nhả ghế khi thôi chức, qua đời, đổi nghề */
function releaseSeat(...a){return ENGX.fn.releaseSeat(...a)}
function leaveSeat(c){
  releaseSeat(c);unpostFol(c);
  c.post=null;c.seat=null;c.pst=null;c.postT=null;c.sg=null;
}
/* ghế có người nhà giữ, nhà đang cùng nha môn */
function kinPosts(...a){return ENGX.fn.kinPosts(...a)}
function barReason(c,key,kp){
  const T=seatTm(key);if(!T)return 'chức không còn';
  const st=S.off&&S.off[key];
  if(st&&st.holder&&st.holder!==c.id)return 'người nhà đang giữ';
  const W=seatWh(key);
  if(W&&PROV[W.p]&&PROV[W.p].nat!==window.D.curNat())return 'chức của nước khác';
  if(W){
    if(!T.mil&&W.local&&!isHead(c)&&homeProv()&&W.p===homeProv())return 'hồi tị: quê nhà';
    const o=kp&&kp.get(W.grp);if(o&&o.id!==c.id)return `hồi tị: cùng nha môn với ${o.given}`;
  }
  return '';
}
function assignPost(c,key,quiet){
  const st=offState(key);
  if(st.holder&&st.holder!==c.id)return false;
  const coGhe=!!c.seat;
  if(seatOfC(c)!==key){if(isHead(c)&&c.seat&&c.job==='quan')c.flags.prevSeat={seat:c.seat,lv:c.lv,postT:c.postT};releaseSeat(c)}
  const T=seatTm(key);
  const lv0=c.lv,sg0=c.sg;c.post=seatT(key);c.seat=key;c.sg=T.sg;
  if(c.job!=='quan_ngu'&&c.job!=='nguy')c.lv=T.r;
  if(c.job==='quan'&&(c.lv!==lv0||c.sg!==sg0)&&inClan(c))ledAdd('chuc',[c.id],{r:c.lv,s:c.sg},{uniq:1}); /* d7.2: mọi lần đổi phẩm qua ghế đều ghi sổ (tigOk dựa vào đây) */
  st.vac=false;st.holder=c.id;st.since=S.t;delete st.why;
  c.postT=S.t;
  if(c.flags.want===key)c.flags.want=null;
  if(c.flags.wait&&!gheHon(c,c.flags.wait.key))c.flags.wait=null;
  if(coGhe&&c.job==='quan'&&c.lv>lv0)achieve(c,`được thăng làm ${seatName(key)}`);
  if(!quiet)enqueue('post',c.id,{key});
  return true;
}

/* ----- v6.4.1: nghề ngự y ánh xạ vào ghế Thái y viện -----
   cấp nghề 0, 1, 2 (Ngự y, Viện phán, Thái y lệnh) ứng với ghế ngyy, vienphan2, vienphan.
   Chiếu mời chỉ phát khi nhà chưa có ai ở trong cung và còn ghế Ngự y trống; lên cấp phải có ghế cấp trên trống. */
const NGU_TID=['ngyy','vienphan2','vienphan'];
const nguTid=lv=>NGU_TID[Math.max(0,Math.min(2,lv))];
function nguFree(c,lv){
  const tid=nguTid(lv);if(!OFFICES[tid])return null;
  const kp=kinPosts(c);
  const ks=shuf(DX.seatKeys(tid)).filter(k=>{if(k===seatOfC(c)||barReason(c,k,kp))return false;const st=offState(k);return st.vac&&!st.holder});
  return ks[0]||null}
const nguHave=()=>alive().some(p=>p.job==='nguy');
const nguOpen=c=>!nguHave()&&!!nguFree(c,0);
function nguInvite(c){
  const key=nguFree(c,0);if(!key)return null;
  if(c.biz){const b=bizOf(c);if(b)b.owner=null;c.biz=null}
  c.job='nguy';c.lv=0;c.bonus=0;
  assignPost(c,key);
  return key}
/* ghế Thái y viện vừa trống: báo cho người nhà đang ở cấp liền dưới và đủ điều kiện lên */
function nguNotify(key){
  const tid=seatT(key);const lv=NGU_TID.indexOf(tid);if(lv<1)return;
  alive().forEach(c=>{if(c.job==='nguy'&&c.lv===lv-1&&!c.away&&canPromote(c))enqueue('promo',c.id)})}
function nguPromo(c){
  const L=JOBS.nguy.lv[c.lv+1];if(!L)return;
  const key=nguFree(c,c.lv+1);
  if(!key){c.flags.noPromoUntil=S.t+6;return}
  const nm=seatName(key).replace(/ \(\d+\)$/,'');
  choicePopup(c,'Thái y viện',`Thái y viện khuyết ${nm}`,`${esc(c.given)} đủ tài thuốc để nhận chức <b>${esc(nm)}</b>, ${phTxt(seatTm(key))}. Ghế này vừa trống, người trong viện đang cân nhắc.`,[
    {l:'Nhận chức',r:[{tri:1,eq:0.5,m:0.5},40+c.lv*8-famePromo(c)],y:c=>{if(!assignPost(c,key,true))return 'Ghế vừa có người khác nhận.';achieve(c,`được đề bạt lên ${nm.toLowerCase()}`);return `Lên ${esc(nm)}!`+fx(c,{lv:1,fame:3+c.lv*2,tam:6})},n:c=>{c.flags.noPromoUntil=S.t+12;return 'Chưa được tin tưởng, đợi dịp sau.'+fx(c,{tam:-5})}},
    {l:'Từ chối, giữ chức cũ',f:c=>{c.flags.noPromoUntil=S.t+24;return 'Xin lỗi người trên, vẫn ngồi chỗ cũ, làm việc đã thuộc tay.'+fx(c,{tam:3})}}]);
}
/* gợi ý ghế để xin: văn thăng một hai bậc hoặc đổi sang việc khác cùng bậc, võ cùng cấp bậc quân */
function pickSeats(c){
  const mil=c.job==='quan_ngu';const b=bacOf(c);const cur=seatOfC(c);const curTag=(postOf(c)||{}).tag;
  const kp=kinPosts(c);const out=[];
  for(const tid in OFFICES){const T=OFFICES[tid];if(!!T.mil!==mil||T.tag==='y')continue;
    if(mil){if(T.ar!==c.lv)continue}
    else{const tb=T.r*2+T.sg;const cT=cur?seatTm(cur):null;const sv=x=>(x.mul||1)+(x.side||0)*0.3;if(!(tb===b+1||(tb===b&&cT&&sv(T)>sv(cT)*1.08)))continue}
    if(Object.keys(T.req).some(k=>c[k]<T.req[k]))continue;
    const keys=shuf(DX.seatKeys(tid).filter(k=>k!==cur)).slice(0,6).filter(k=>!barReason(c,k,kp));
    if(!keys.length)continue;
    const vac=keys.filter(k=>offState(k).vac);
    out.push({tid,T,key:vac.length?pick(vac):keys[0],vac:vac.length>0,rnd:Math.random(),tb:T.r*2+T.sg})}
  out.sort((a,b)=>(b.tb-a.tb)||((b.T.mul||1)-(a.T.mul||1))||(a.rnd-b.rnd));
  return out.slice(0,6);
}
/* d.1.5.29 (chủ dự án 25/11): đút lót mua chức quan. Giá theo phẩm của chức nhận: Cửu phẩm 500 bạc, mỗi phẩm cao hơn gấp đôi (Bát 1.000, Thất 2.000, Lục 4.000...). Chỉ tự mua được tới Lục phẩm (bậc 3); cao hơn cần người từ Tam phẩm trở lên chống lưng (người nhà làm quan từ Tam phẩm, hoặc quý nhân có thế đang thân với nhà). */
const BRIBE_MAX_FREE=3;
function bribePrice(r){return Math.round(500*1000*Math.pow(2,Math.max(0,r|0)))}
function bribeBacker(c){
  const f=alive().find(p=>p.id!==c.id&&inClan(p)&&p.job==='quan'&&(p.lv||0)>=6);if(f)return {n:nameOf(f),id:f.id,kind:'nhà'};
  try{const L=Object.values((S.np&&S.np.l)||{}).filter(n=>n.ok!==0&&(n.vai||[]).includes('quy_nhan')&&(n.tier||0)>=5&&(n.rel||0)>=20);if(L.length)return {n:L[0].n,id:L[0].id,kind:'quý nhân'}}catch(e){}
  return null}
/* d.1.5.44: người chống lưng là quý nhân thân thì nhờ một lần là dùng một phần ân tình */
function useBacker(bk,c){if(!bk||bk.kind!=='quý nhân'||!window.BNHELP)return '';const n=S.np&&S.np.l[bk.id];return n?BNHELP.use({key:'n:'+n.id,name:n.n,npc:n,lv:(n.rel||0)>=70?2:1},'bribe',`đứng ra chống lưng cho ${c.given}`):''}
/* d.1.5.47: đã thi trượt ít nhất một lần mà nhà đủ tiền thì được quyên mua chức Cửu phẩm (giá bậc thấp nhất, 500 bạc) */
function buyOfficeWhy(c){if(!c||c.dead!=null||!inClan(c))return 'không còn ở nhà';if(c.g!=='nam'&&!S.royal)return 'nữ nhi không được bổ chức';const a=age(c);if(a<18||a>60)return 'ngoài tuổi nhận chức';if(c.away)return 'đang đi xa';
  if(['quan','vua','nguy','quan_ngu'].includes(c.job))return 'đang giữ chức';if(!((c.flags&&c.flags.exFail)>=1))return 'chưa từng thi';if(S.money<bribePrice(0))return `cần ${money(bribePrice(0))}`;return ''}
function buyOffice(c){if(buyOfficeWhy(c))return null;S.money-=bribePrice(0);c.exam=null;c.flags.mua=1;c.flags.noPromoUntil=S.t+24;const r=appoint(c,0,false);log(`${nameOf(c)} quyên bạc, được bổ chức quan Cửu phẩm.`,'gd');return r&&r.key?'Được bổ làm '+seatName(r.key)+'.':'Được bổ chức Cửu phẩm.'}
function examFailed(c){c.flags.exFail=(c.flags.exFail||0)+1;buyChance(c)}
/* d.1.5.48 (chủ dự án 27/11: "phải dựa vào cơ hội và quan hệ … tỉ lệ cao nên là khi kẻ bán quan cho mình là quan tham … mua quan bán tước là tội chém đầu") */
function buyContact(c){const kin=alive().find(p=>p.id!==c.id&&inClan(p)&&p.job==='quan');if(kin)return {n:kin.given,kin:1};const h=window.BNHELP?window.BNHELP.find('law',{who:c,noCd:true}):null;return h?{n:h.name}:null}
function buySeller(c){const here=placeOf(c);const pool=()=>Object.keys(S.off||{}).filter(k=>{const st=S.off[k],T=seatTm(k),w=seatWh(k);return st&&!st.vac&&!st.holder&&T&&!T.mil&&(T.r||0)>=2&&w&&w.p===here&&(st.liem||50)<45});
  const quan=()=>Object.keys(S.off||{}).filter(k=>{const T=seatTm(k),w=seatWh(k);return T&&!T.mil&&(T.r||0)>=2&&w&&w.p===here}).length;
  if(quan()<6){let n=0; /* chỉ tạo thêm khi vùng còn quá ít quan, không tạo cho tới khi ra quan tham */for(const tid of shuf(Object.keys(OFFICES))){if(n>=4)break;const T=OFFICES[tid];if(T.mil||T.tag==='y'||(T.r||0)<2)continue;const k=DX.seatKeys(tid).find(z=>{const w=seatWh(z);return w&&w.p===here});if(k){offState(k);n++}}}
  const L=pool().sort((a,b)=>(S.off[a].liem||50)-(S.off[b].liem||50));return L.length?L[0]:null}
function buyChance(c){if(buyOfficeWhy(c)||(c.flags.buyT||-1e9)>S.t-18)return false;const mg=buyContact(c);if(!mg)return false;const k=buySeller(c);if(!k)return false;const st=S.off[k];
  const p=clamp(0.15+(45-(st.liem||45))*0.012+(S.war||S.disaster?0.1:0),0,0.75);if(!chance(p))return false;c.flags.buyT=S.t;enqueue('ev',c.id,{ev:'mua_chuc_cuu',data:{qk:k,qn:st.n,mg:mg.n}});return true}
function buyPay(c,fee,qk,qn){if(S.money<fee)return null;S.money-=fee;c.exam=null;const r=appoint(c,0,false);if(!r)return null;c.flags.noPromoUntil=S.t+24;c.flags.muaQuan={k:qk,n:qn,t:S.t};log(`${nameOf(c)} nhận chức quan Cửu phẩm qua cửa của ${qn}.`,'hi');return r.key?'Được bổ làm '+seatName(r.key)+'.':'Được bổ chức Cửu phẩm.'}
/* mỗi năm: người đã trượt có thể lại gặp mối; chức đã mua có thể bị phát giác, nhất là khi kẻ bán bị hạ */
function muaYear(){const k0=(window.BN_VQ&&window.BN_VQ.vua()&&window.BN_VQ.vua().k)||(S.dyn&&S.dyn.k)||{};for(const c of alive()){if(!inClan(c))continue;const mq=c.flags&&c.flags.muaQuan;
    if(mq){if(c.job!=='quan'||S.t-mq.t>180){if(S.t-mq.t>180)delete c.flags.muaQuan;continue}
      const st=S.off&&S.off[mq.k];const do_=!st||st.n!==mq.n||st.vac&&/tham|hặc|cách|nghi/.test(st.why||'');
      if(chance((0.02+(inKinh(c)?0.03:0)+((k0.nghi||0)>=55?0.04:0))*(window.BN_CD?0.5+window.BN_CD.soiC(c):1)+(do_?0.3:0))){delete c.flags.muaQuan;const ten=mq.n;leaveSeat(c);c.job='none';c.lv=0;log(`Việc ${nameOf(c)} mua chức bị phát giác, bằng sắc bị thu.`,'hi');
        enqueue('law',c.id,{law:'mua_quan',o:{ctx:`${nameOf(c)} bị giải ra công đường: sổ nhận bạc của ${ten} có tên mình`}},true)}}
    else if((c.flags&&c.flags.exFail)>=1&&chance(0.35))buyChance(c)}}
/* d.1.5.47: tìm ghế đang trống hợp người, cao nhất trong giới hạn; mil thì giới hạn theo cấp quân (T.ar), văn theo phẩm (T.r) */
function vacantSeat(c,mil,max){const kp=kinPosts(c);const found=[];
  for(const tid in OFFICES){const T=OFFICES[tid];if(!!T.mil!==!!mil||T.tag==='y')continue;const lv=mil?T.ar:T.r;if(lv>max||(T.r||0)>4)continue; /* mời ra làm quan không quá Ngũ phẩm */if(Object.keys(T.req||{}).some(k=>c[k]<T.req[k]))continue;
    const keys=shuf(DX.seatKeys(tid)).slice(0,4).filter(k=>!barReason(c,k,kp));const v=keys.find(k=>{const o=offState(k);return o.vac&&!o.holder});if(v)found.push({k:v,lv,w:(T.sg||0)})}
  if(!found.length)return null;const top=Math.max(...found.map(x=>x.lv));return pick(found.filter(x=>x.lv===top)).k}
const seatFree=k=>{const o=S.off&&S.off[k];return !!o&&o.vac&&!o.holder};
function takeSeat(c,key){if(!seatFree(key))return false;const T=seatTm(key);c.exam=null;if(T.mil){if(c.job!=='quan_ngu')setJob(c,'quan_ngu');c.lv=T.ar}else{if(c.job!=='quan')setJob(c,'quan')}
  if(!assignPost(c,key))return false;log(`${nameOf(c)} được mời ra nhậm chức ${seatName(key)}.`,'gd');return true}
function bribeOk(c,r){return r<=BRIBE_MAX_FREE||!!bribeBacker(c)}
function officePopup(c){
  const oh=window.BNHELP?BNHELP.find('office',{who:c}):null,ofe=window.BNHELP?BNHELP.foe('office',{who:c}):null; /* d.1.5.44: quan, quý nhân thân nói giúp; kẻ thù cản */
  const mil=c.job==='quan_ngu';
  const cand=pickSeats(c);
  /* d9.12: không còn ghế khả dĩ thì không hiện hộp chỉ có nút Yên phận (hộp một lựa chọn trơn, mục 6) */
  if(!cand.length&&!(c.flags.wait&&seatTm(c.flags.wait.key))){c.flags.noPromoUntil=S.t+18;setTimeout(nextPopup,0);return}
  const opts=[];
  const tryWait=(c,key,why)=>{c.flags.wait={key,t:S.t};c.flags.noPromoUntil=S.t+12;return `${why} Tên được ghi vào danh sách chờ ghế này; khi ghế trống hoặc khi tài và công của mình vượt người đương chức thì sẽ được xét.`};
  cand.forEach(({tid,T,key})=>{const st=offState(key);
    const nm=seatName(key);const ph=phTxt(T);
    const spec=mil?{vo:1,tri:0.4,eq:0.4}:{tri:1,eq:0.6,fame:0.4};
    if(st.vac){const cd=seatCands(key,st);const best=cd.reduce((m,x)=>Math.max(m,x.ab),0);const mine=Math.round(myAb(c)+(c.cong||0)/10);const tgt=clamp(Math.round(55+(mine-best)*1.2-promoPen(c)+(oh?5*oh.lv:0)-(ofe?5:0)),10,90); /* d.1.5.47: tgt là tỉ lệ thành (%), đọc bằng spec._p; trước đây bị hiểu là độ khó nên mình càng giỏi càng khó */
      opts.push({l:`Xin xét ${nm}, ${ph}, đang trống, ${cd.length} người cùng xin`,r:[{_p:1},tgt],y:c=>{if(!assignPost(c,key))return 'Ghế đã có người khác.';delete st.cd;return `Được bổ nhiệm ${nm}!`+fx(c,{fame:8+T.r*4,tam:8})},n:c=>tryWait(c,key,rivalNote(c,key))+fx(c,{tam:-4})})}
    else{const cm=seatCmp(c,st);
      const p0=cm.out?clamp(0.12+cm.dt/80+cm.dc/300+(st.liem<35?0.1:0)+((qtOf(c).fav||0)/400),0.08,0.7):clamp(0.04+cm.dt/200,0.02,0.2);const p=clamp(p0*(1-promoPen(c)/100)+(oh?0.05*oh.lv:0)-(ofe?0.03:0),0.01,0.75);
      opts.push({l:`Xin xét thay ${st.n}, ${st.age} tuổi, tài ${cm.tai}, công ${cm.cong}, ở ${nm}, ${ph}`,f:c=>{
        if(!chance(p)||!S.off[key]||S.off[key].vac||S.off[key].holder)return tryWait(c,key,`Triều đình cân nhắc rồi để ${esc(st.n)} ở lại.`)+fx(c,{tam:-3});
        const old=st.n;const sn0=Object.assign({key},st);if(!assignPost(c,key))return 'Ghế đã có người khác.';holderGrudge(sn0,c,'thay');memSet('oan_thay:'+key,480,{n:old});c.flags.wait=null;
        log(`${nameOf(c)} được triều đình cho thay ${old} ở ghế ${nm}.`,'gd');return `Triều đình xét tài và công của ${esc(c.given)} hơn ${esc(old)}, cho thay. ${esc(old)} được điều đi nơi khác.`+fx(c,{fame:8+T.r*4,tam:8})}})}
  });
  if(oh)opts.forEach(o=>['y','n','nn','f'].forEach(k=>{const fn=o[k];if(typeof fn==='function')o[k]=c=>String(fn(c)||'')+BNHELP.use(oh,'office',`nói giúp ${c.given} khi xin xét`)}));
  /* hặc tội và lo lót: nhằm vào ghế có người ở trên cùng danh sách */
  const top=cand.find(x=>{const s=offState(x.key);return !s.vac&&!s.holder});
  if(top){const tkey=top.key,tT=top.T,tst=offState(tkey),tnm=seatName(tkey);const cost=bribePrice(tT.r);const bk=tT.r>BRIBE_MAX_FREE?bribeBacker(c):null;
    opts.push({l:`Dâng sớ hặc tội ${tst.n} · ghế ${tnm} · ${tst.age} tuổi · tiếng ${tst.liem>=65?'sạch':tst.liem>=35?'bình thường':'không sạch'}`,r:[{tri:1,eq:0.8,liem:0.4},clamp(tst.ab*0.6+tst.liem*0.5,12,88)],
      y:c=>{holderGrudge(Object.assign({key:tkey},tst),c,'hac');tst.vac=true;tst.vacT=S.t;tst.why='bị hặc tội';memSet('oan_thay:'+tkey,480,{n:tst.n});c.flags.wait={key:tkey,t:S.t};waitFill(tkey);return `${tst.n} bị cách chức. Ghế ${tnm} đã trống.`+fx(c,{fame:6,liem:3})},
      n:c=>{c.flags.noPromoUntil=S.t+24;return 'Bị phản đòn, mang tiếng hãm hại đồng liêu.'+fx(c,{fame:-15,tam:-10})},
      nn:c=>{if(c.lv>0&&!mil)c.lv=Math.max(0,c.lv-1);return 'Bị giáng một bậc vì vu cáo.'+fx(c,{fame:-25,tam:-15})}});
    if(bribeOk(c,tT.r))opts.push({l:`Lo lót thượng quan để chen ghế ${tnm}, thay ${tst.n}${bk?`, nhờ ${bk.n} chống lưng`:''} (${money(cost)})`,c:()=>S.money>=cost,f:c=>{S.money-=cost;
      const used=useBacker(bk,c);if(chance(bk?0.55:0.35)&&assignPost(c,tkey))return `Thượng quan điều ${tst.n} đi nơi khác, nhường ghế cho mình.`+fx(c,{liem:-10})+used;return 'Tiền mất, ghế vẫn chưa đến lượt.'+fx(c,{liem:-5})+used}})}
  opts.push({l:mil?'Ở lại đồn hiện tại':'Yên phận với chức hiện tại',f:c=>{c.flags.noPromoUntil=S.t+18;return 'Làm tốt việc trước mắt.'+fx(c,{m:1})}});
  const here=seatOfC(c);const w=c.flags.wait&&seatTm(c.flags.wait.key)?` Mình đang trong danh sách chờ ghế ${esc(seatName(c.flags.wait.key))}.`:'';
  choicePopup(c,mil?'Quân ngũ':'Hoạn lộ',mil?'Xin chức võ':'Đường thăng tiến',`${esc(c.given)} đang ${mil?'giữ':'làm'} ${esc(here?seatName(here):(mil?ARMY[c.lv][0]:RANKS[c.lv]))}${mil?'':`, ${rankTxt(c)}`}. Các ghế bên dưới xếp từ cao xuống thấp.${w}`,opts);
}
/* d.1.5.67: ghế chờ chỉ còn giá trị khi vẫn cao hơn ghế đang ngồi (chủ dự án 28/11, lỗi bị kéo về ghế cùng chức cùng phẩm) */
function gheHon(c,key){const T=seatTm(key);if(!T)return false;const cur=seatOfC(c);if(cur===key)return false;const cT=cur?seatTm(cur):null;const sv=x=>(x.mul||1)+(x.side||0)*0.3;
  if(c.job==='quan_ngu')return !!T.mil&&(!cT?T.ar<=c.lv:T.ar>cT.ar||(T.ar===cT.ar&&sv(T)>sv(cT)*1.08));
  const tb=T.r*2+T.sg;const b=bacOf(c);return tb>b||(tb===b&&!!cT&&sv(T)>sv(cT)*1.08)}
/* v6.7.0-d5: danh sách chờ. Ghế trống thì người chờ có tên được bổ ngay; ghế có người thì mỗi năm xét tài và công, vượt thì được thay */
function waitFill(key){const st=S.off&&S.off[key];const T=seatTm(key);if(!st||!T||!st.vac||st.holder)return false;
  const L=alive().filter(c=>(c.job==='quan'||c.job==='quan_ngu')&&inClan(c)&&c.flags.wait&&c.flags.wait.key===key&&gheHon(c,key)&&tigOk(c,bacOf(c))&&!barReason(c,key,kinPosts(c))&&Object.keys(T.req).every(k=>c[k]>=T.req[k]*0.9));
  if(!L.length)return false;L.sort((a,b)=>(myAb(b)+(b.cong||0)/10)-(myAb(a)+(a.cong||0)/10));const c=L[0];
  if(!assignPost(c,key))return false;c.flags.wait=null;log(`Chức ${seatName(key)} trống, ${nameOf(c)} đã có tên trong danh sách chờ nên được bổ nhiệm.`,'gd');return true}
function waitTick(){alive().forEach(c=>{const w=c.flags.wait;if(!w)return;
  if((c.job!=='quan'&&c.job!=='quan_ngu')||!inClan(c)||S.t-w.t>120){c.flags.wait=null;return}
  const key=w.key,T=seatTm(key),st=S.off&&S.off[key];if(!T||!st||st.holder||!gheHon(c,key)){c.flags.wait=null;return}
  if(barReason(c,key,kinPosts(c))||Object.keys(T.req).some(k=>c[k]<T.req[k]*0.9)||!tigOk(c,bacOf(c)))return;
  if(st.vac){waitFill(key);return}
  const cm=seatCmp(c,st);const p=(cm.both?0.35:cm.out?0.2:(cm.dt>=0&&cm.dc>=0?0.08:0.02))+(st.age>=65?0.2:0);
  if(chance(p)){const old=st.n;const sn=Object.assign({key},st);if(assignPost(c,key)){holderGrudge(sn,c,'thay');memSet('oan_thay:'+key,480,{n:old});c.flags.wait=null;log(`${nameOf(c)} được xét thay ${old} ở ghế ${seatName(key)} sau thời gian chờ: tài và công đã đủ.`,'gd')}}})}
/* hết nhiệm kỳ ba năm: khảo khóa */
function termTick(){
  alive().forEach(c=>{
    if(c.job==='quan_ngu'&&c.lv>=3&&!c.seat&&(c.flags.mpAt||0)<=S.t&&c.away&&!((c.flags.noPromoUntil||0)>S.t)&&!c.flags.wait){c.flags.mpAt=S.t+10;enqueue('office',c.id);return}
    if(!isOff(c))return;
    if(c.postT==null){c.postT=S.t;return}
    if(S.t-c.postT>=36&&(c.flags.termAt||0)<=S.t){c.flags.termAt=S.t+10;enqueue('term',c.id)}
    if(c.pst&&c.pst.fam===0&&S.t%12===6){const f=famOf(c);if(f.sp||f.kids.length)addStat(c,'tam',-2)}
  })}
/* v6.7.0-d5: hết nhiệm kỳ tự xử, chỉ ghi nhật ký; hộp thăng tiến mở khi đủ điều kiện */
function termAuto(c){const key=seatOfC(c);if(!key||!isOff(c))return;const T=seatTm(key),nm=seatName(key),mil=c.job==='quan_ngu';
  const sc=(mil?(c.vo*0.5+c.tri*0.2+c.eq*0.3):(c.tri*0.45+c.eq*0.35))+(c.liem-50)*0.25+R(-14,14);
  const grade=sc>=62?2:sc>=44?1:0;c.flags.termGrade=grade;c.postT=S.t;
  if(grade===2){c.flags.noPromoUntil=0;c.cong=(c.cong||0)+25;tuocCheck(c,'nhiều nhiệm kỳ xếp thượng đẳng');tuocMsg='';fx(c,{fame:8+T.r*2,tam:6,m:3})}
  else if(grade===1)fx(c,{m:1});else{c.flags.noPromoUntil=S.t+12;fx(c,{fame:-6,tam:-6})}
  log(`${nameOf(c)} hết nhiệm kỳ ${nm}, xếp hạng ${['hạ đẳng','trung đẳng','thượng đẳng'][grade]}.`,grade===0?'hi':'gd');
  /* d.1.5.88: hết nhiệm kỳ không còn mở hộp xin thăng; đề bạt do cấp trên ở kỳ khảo công */}
function termPopup(c){
  const key=seatOfC(c);if(!key||!isOff(c))return;
  const T=seatTm(key),nm=seatName(key),mil=c.job==='quan_ngu';
  const sc=(mil?(c.vo*0.5+c.tri*0.2+c.eq*0.3):(c.tri*0.45+c.eq*0.35))+(c.liem-50)*0.25+R(-14,14);
  const grade=sc>=62?2:sc>=44?1:0;
  const gtxt=['hạ đẳng','trung đẳng','thượng đẳng'][grade];
  const body=`Đã đủ ba năm giữ ${esc(nm)}. Triều đình xét công trạng của ${esc(c.given)}: ${gtxt}. ${grade===2?'Được ghi công, dân chúng mến mộ.':grade===0?'Nhiều việc trì trệ, bị trách là làm việc cẩu thả.':'Không công không tội.'}`;
  const bonus=()=>grade===2?fx(c,{fame:8+T.r*2,tam:6,m:3}):grade===0?fx(c,{fame:-6,tam:-6}):fx(c,{m:1});
  c.flags.termGrade=grade;
  if(grade===2){c.flags.noPromoUntil=0;c.cong=(c.cong||0)+25;tuocCheck(c,'nhiều nhiệm kỳ xếp thượng đẳng');tuocMsg=''} /* v6.4.1.2: nhiệm kỳ thượng đẳng được ghi công, tích dần tới phong tước */
  const opts=[{l:'Ở lại thêm một nhiệm kỳ',f:c=>{c.postT=S.t;if(grade===0)c.flags.noPromoUntil=S.t+12;return 'Tiếp tục giữ chức cũ.'+bonus()}}];
  opts.push({l:grade===0?'Xin đổi chức khác để làm lại':'Xin thuyên chuyển lên chức cao hơn',f:c=>{c.postT=S.t;enqueue('office',c.id);return 'Dâng đơn lên bộ Lại xin điều động.'+bonus()}});
  opts.push({l:mil?'Xin giải ngũ':'Xin từ quan',f:c=>{enqueue('resign',c.id);return (mil?'Dâng đơn xin giải ngũ.':'Dâng đơn xin về.')+bonus()}});
  choicePopup(c,'Khảo khóa',`Hết nhiệm kỳ ${esc(nm)}`,body,opts);
}

/* ================= nghề ================= */
const jobName=c=>{if(c.job==='none'&&age(c)<18){const a=age(c);const T=a>=6&&c.school&&c.school!=='nha'?(SCHOOL[a<10?1:a<14?2:3]||{})[c.school]:null;if(T)return tenTruong(c.school,T.n);if(a<16)return a>=6?'Ở nhà':'Còn nhỏ'} /* d.1.5.137 (Tin 82) */
  if(c.job==='quan'){const k=seatOfC(c);return (k&&seatTm(k)?seatName(k).replace(/ \(\d+\)$/,'')+' · ':'')+rankTxt(c)};if(c.job==='chu'){const b=bizOf(c);return b?`Chủ ${BIZ[b.type].lv[b.lv][0].toLowerCase()}`:'Chủ cơ sở'}
  if(c.job==='quan_ngu'){const k=c.seat;const vc=G.kc?G.kc.chucVo(c):'';const ten=vc&&vc!==ARMY[c.lv][0]?`${vc} (${ARMY[c.lv][0]})`:ARMY[c.lv][0];return k&&seatTm(k)?`${ten} · ${seatName(k)}`:ten} /* d.1.5.89: chức danh trong cấp */
  if(c.job==='nguy'&&c.seat&&seatTm(c.seat))return seatName(c.seat).replace(/ \(\d+\)$/,'')+' · '+phTxt(seatTm(c.seat));
  if(c.job==='hiep'&&G.gh)return G.gh.ten(c);
  const J=JOBS[c.job];return J.lv[Math.min(c.lv,J.lv.length-1)].n+(['none','huu','noi','vua','hiep'].includes(c.job)||J.lv[0].n===J.n?'':` · ${J.n}`)};
/* 7.0.0-d.1.5.10 (chủ dự án 24/11): dòng nghề trên thẻ Gia phả ngắn để hiện đủ: quan chỉ hiện phẩm vị; nghề khác chỉ hiện tên bậc hiện tại (không kèm tên nghề); lính hiện cấp bậc; chủ cơ sở hiện như jobName */
const cardJob=c=>{if(c.job==='quan')return rankTxt(c);
  if(c.job==='nguy'&&c.seat&&seatTm(c.seat))return phTxt(seatTm(c.seat));
  if(c.job==='quan_ngu')return (G.kc&&G.kc.chucVo(c))||ARMY[c.lv][0];
  if(c.job==='chu')return jobName(c);
  const J=JOBS[c.job];return J?J.lv[Math.min(c.lv,J.lv.length-1)].n:jobName(c)};
function relation(...a){return ENGX.fn.relation(...a)}
function meets(c,id){const J=JOBS[id];{const need=JOB_DH[id];if(need&&c&&!window.D.hasDH(placeOf(c),need))return false} /* d.1.5.49: nghề cần địa hình */
  if(J.gen&&(c.gen||1)<J.gen)return false; /* d9.10: nghề chỉ mở từ đời J.gen */
  if(!J.req)return true;return Object.entries(J.req).every(([k,v])=>c[k]>=v)}
function setJob(c,id){if(c.seat&&id!==c.job)leaveSeat(c);if(c.biz){const b=bizOf(c);if(b)b.owner=null;c.biz=null}c.mexp=c.mexp||{};const mj=c.job==='chu'&&c.bizFrom&&JOBS[c.bizFrom]?c.bizFrom:c.job;if(mj&&c.m>0&&!['none','huu','vua'].includes(mj))c.mexp[mj]=Math.max(c.mexp[mj]||0,c.m);if(id==='huu')retireMark(c);c.job=id;c.lv=0;c.bonus=0;c.m=Math.min(55,Math.round(expOf(c,id)));(c.mms[id]=c.mms[id]||[]).push(...[20,40].filter(t=>t<=c.m));if(id==='nong')c.lv=farmerLv()}
function jobPopup(...a){return ENGX.fn.jobPopup(...a)}
/* từ quan cần lý do hợp lý */
/* v6.5.2: quan võ cũng từ quan được. Giải ngũ khó hơn lúc có chiến sự; bỏ trốn thì mang tiếng đào ngũ. */
function discharge(c){leaveSeat(c);c.away=null;c.job='none';c.lv=0;c.bonus=0;c.flags.noRetireUntil=S.t+24;log(`${nameOf(c)} rời quân ngũ.`)}
function dischargePopup(c){
  const war=!!S.war,a=age(c),pay=Math.round(ARMY[c.lv][1]*(2+c.lv*0.5));
  choicePopup(c,'Quân ngũ','Xin giải ngũ',`${esc(c.given)} nghĩ chuyện rời doanh trại. Quân pháp nghiêm, muốn đi phải có lý do chính đáng.${war?' Nước đang có chiến sự, đơn xin giải ngũ rất khó được duyệt.':''}`,[
    {l:'Xin giải ngũ về quê',r:[{eq:1,fame:0.3},war?18:58],y:c=>{discharge(c);S.money+=pay;return `Được cấp ${money(pay)} tiền lộ phí, cho về quê.`+fx(c,{tam:6})},n:c=>'Thượng cấp bác đơn, bảo việc quân chưa xong.'+fx(c,{tam:-4})},
    {l:'Cáo thương, xin về dưỡng',c:()=>c.suc<60,r:[{eq:1},war?45:70],y:c=>{discharge(c);S.money+=Math.round(pay/2);return 'Quân y khám xét, chuẩn cho về dưỡng thương.'+fx(c,{tam:5})},n:c=>'Quân y bảo chưa đến nỗi, bác đơn.'+fx(c,{tam:-4})},
    {l:'Xin về hưu',c:()=>a>=55,f:c=>{retireMark(c);discharge(c);c.job='huu';S.money+=pay;return 'Vinh quy về hưu, được thưởng bổng.'+fx(c,{fame:8+c.lv*2,tam:10})}},
    {l:'Bỏ trốn khỏi doanh trại',f:c=>{discharge(c);return 'Đêm đó có người biến mất khỏi doanh trại. Quân lệnh coi là đào ngũ, cả nhà mang tiếng.'+fx(c,{fame:-40,cfame:-15,tam:-5})}},
    {l:'Thôi, ở lại',f:c=>''}]);
}
function resignPopup(c){
  const par=S.people.filter(p=>c.parents.includes(p.id));
  const mourn=par.some(p=>p.dead!=null&&S.t-p.dead<=3);
  const oldPar=par.some(p=>inClan(p)&&age(p)>=70);
  choicePopup(c,'Quan trường','Xin từ quan',`Muốn rời quan trường phải có lý do chính đáng. Tự ý bỏ chức là coi thường triều đình.`,[
    {l:'Về chịu tang cha mẹ',s:'Nghỉ 27 tháng rồi được phục chức',c:()=>mourn,f:c=>{unpostFol(c);c.pst=null;c.away={type:'mourn',until:S.t+27};later(c,'q_phuc_chuc',27);return 'Được về quê chịu tang.'+fx(c,{fame:4})}},
    {l:'Cáo bệnh',c:()=>c.suc<55,r:[{eq:1},45],y:c=>{quitOffice(c);return 'Triều đình chuẩn cho về dưỡng bệnh.'+fx(c,{tam:6})},n:c=>'Bị nghi giả bệnh, bác đơn.'+fx(c,{fame:-5,tam:-5})},
    {l:'Xin về phụng dưỡng cha mẹ già',c:()=>oldPar,r:[{eq:1,fame:0.3},40],y:c=>{quitOffice(c);return 'Vua khen là người con hiếu, chuẩn cho về.'+fx(c,{fame:10,tam:6})},n:c=>'Vua giữ lại, bảo việc nước quan trọng hơn.'+fx(c,{tam:-4})},
    {l:'Trí sĩ',c:()=>age(c)>=60,f:c=>{retireMark(c);quitOffice(c);c.job='huu';return 'Vinh quy trí sĩ, được ban lụa vàng.'+fx(c,{money:mmt(30),fame:15,tam:10})}},
    {l:'Treo ấn từ quan không cần lý do',s:'Mạo phạm triều đình',f:c=>{quitOffice(c);return 'Bị coi là coi thường triều đình. Cả nhà bị tai tiếng.'+fx(c,{fame:-30,cfame:-15,tam:-5})}},
    {l:'Thôi, ở lại',f:c=>''}]);
}
/* v6.3.4: bị cách chức vì tội nặng thì có thể mất cả danh phận.
   mức 1 thất trách: không mất gì · 2 nhận hối lộ, xử án sai, bỏ nhiệm sở: có thể hạ một bậc tước, mất danh hiệu đức hạnh
   mức 3 tham ô lớn, mưu phản: mất hết tước, có thể mất cả học vị và danh hiệu đức hạnh. Trả về dòng chữ để nối vào kết quả. */
function stripHonors(c,sev,why){
  if(!c||sev<2)return '';const out=[];
  if(c.tuoc&&(sev>=3||chance(0.5))){const from=c.tuoc,to=sev>=3?0:from-1;
    c.tuoc=to;c.tuocPrev=to;fiefSync();
    out.push(to?`Bị giáng từ ${TUOC[from]} xuống ${TUOC[to]}`:`Bị tước ${TUOC[from]}`)}
  if(sev>=3&&c.degree&&chance(0.6)){const dn=['','Cử nhân','Cống sĩ',c.flags.examTitle||'Tiến sĩ'][c.degree];
    c.degree=0;delete c.flags.examTitle;delete c.flags.examRank;delete c.flags.exSave;c.exam=null;c.flags.noExam=S.t+180;out.push(`Bị tước học vị ${dn}`)}
  const ei=ctRank(c,'eq');
  if(ei>=0&&chance(sev>=3?0.75:0.3)){const nm=STITLE.eq[ei][1];
    for(let j=0;j<STITLE.eq.length;j++)removeTrait(c,'ct_eq_'+j);
    c.ct.eq=-1;c.flags.ctF_eq=S.t+120;delete c.flags['ctS_eq'+ei];out.push(`Mất danh hiệu "${nm}"`)}
  if(!out.length)return '';
  log(`${nameOf(c)} ${why||'bị cách chức'}: ${out.join('; ').toLowerCase()}.`,'bd');
  return ` <span class="muted">${out.join('. ')}.</span>`}
function quitOffice(c){leaveSeat(c);c.job='none';c.lv=0;c.m=0;c.bonus=0;log(`${nameOf(c)} rời quan trường.`)}

/* ================= tòng quân, giang hồ ================= */
function dropTrips(c){S.trips.forEach(t=>{if(t.cid===c.id){t.cid=null;t.hired=true;t.skill=R(35,65)}})}
function enlist(c,forced){dropTrips(c);setJob(c,'quan_ngu');c.merit=0;c.enlistT=S.t;c.away={type:'army'};
  {const sp=spouseOf(c);if(sp&&inClan(sp)&&!sp.away&&!(sp.away&&sp.away.type==='follow')&&head())enqueue('ev',S.head,{ev:'lq_dua_vo',data:{who:c.id}})}log(`${nameOf(c)} ${forced?'bị bắt đi lính':'tòng quân'}, rời nhà ra doanh trại.`,'gd')}
function jhPopup(c){
  const amts=[0,mm(5),mm(20),mm(60)];
  openModal(`${hdrEv(c)}<span class="eyebrow">Giang hồ</span><h2>Mang theo bao nhiêu lộ phí?</h2>
   <p class="muted">Người hành tẩu giang hồ rời nhà, sống bằng túi tiền riêng. Túi rỗng thì phải tự kiếm, có khi phải làm chuyện chẳng đặng đừng. Muốn về nhà lúc nào cũng được, túi còn bao nhiêu mang về bấy nhiêu.</p>
   <div class="choices">${amts.map((v,i)=>`<button class="btn" data-a="${i}" ${S.money<v?'disabled':''}><strong>${v?money(v):'Tay không'}</strong></button>`).join('')}<button class="btn ghost" data-x>Thôi</button></div>`);
  M.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const v=amts[+b.dataset.a];S.money-=v;dropTrips(c);setJob(c,'hiep');c.purse=v;c.away={type:'jh',p:whereP(c)};log(`${nameOf(c)} khoác kiếm hành tẩu giang hồ, mang theo ${money(v)}.`,'gd');closeModal()});
  M.querySelector('[data-x]').onclick=closeModal;
}
function marriedMonths(c){const x=(S.led||[]).slice().reverse().find(e=>e.k==='cuoi'&&e.a&&e.a.includes(c.id));return x?S.t-x.t:999} /* d9.12: số tháng đã cưới theo sổ; không có sổ (hôn nhân lúc mở ván) coi là lâu */
function awayText(c){const a=c.away;if(!a)return '';if(c.flags&&c.flags.tuBinh&&window.BN_TB)return 'đang bị giam trong ngục '+window.BN_TB.tenN(c.flags.tuBinh.n); /* d.1.5.131 */return a.type==='luuday'?'đang bị lưu đày nơi biên viễn':a.type==='army'?'đang ở doanh trại':a.type==='jh'?'đang bôn ba giang hồ':a.type==='odo'?(a.why||'đang đi đường xa'):a.type==='sep'?'đang ly thân':a.type==='mourn'?'đang chịu tang':a.type==='trade'?'đang đi buôn':a.type==='follow'?(a.p?`đang theo ${(P(a.of)&&P(a.of).given)||'người thân'} nhậm chức ở ${provN(a.p)}`:`đang theo ${(P(a.of)&&P(a.of).given)||'người thân'} ở trại gia binh`):'đang đi xa'}

/* ================= học hành ================= */
/* v6.3.4: con gái đi học tùy nếp nhà, không tùy mỗi chuyện nhà giàu hay có quan
   Nho gia: «nữ tử vô tài tiện thị đức», «nam chủ ngoại, nữ chủ nội», đạo tam tòng tứ đức; đến giữ khuê môn cũng là giữ lễ.
   Lão Tử: «tri kỳ hùng, thủ kỳ thư» (biết cứng mà giữ mềm), «nhu thắng cương»; nhà thuận tự nhiên, không câu nệ lễ giáo thì cho con gái học chữ dễ hơn.
   0 giữ khuê môn · 1 cho dạy chữ trong nhà · 2 cho học thầy riêng · 3 gia quy «Nữ nhi được đi học» mới vào trường công */
function girlStance(){
  if(rule('nuhoc'))return 3;
  const h=head();if(!h)return 0;let s=0;
  if(axv(h,'rong')>=65)s++;
  if(axv(h,'dl')>=65)s++;
  if(h.g==='nữ')s++;
  const sp=spouseOf(h);
  if(alive().some(p=>p.g==='nữ'&&inClan(p)&&age(p)>=25&&(p.tri>=60||(p.degree||0)>0)&&(p.id===(sp&&sp.id)||h.parents.includes(p.id))))s++;
  if(axv(h,'ht')>=70)s--;
  if(S.rules.includes('nghiem')||rule('dichton')||rule('nutac'))s--;
  return clamp(s,0,2)}
const STANCE_TXT=[
  'Nếp nhà giữ lễ xưa: «nữ tử vô tài tiện thị đức», con gái không cần học nhiều chữ, học nữ công và đức hạnh để về nhà chồng. Nhà giàu hay có quan cũng không đổi nếp ấy.',
  'Gia chủ cho con gái học chữ trong nhà, nhưng con gái không ra cổng đến trường: «nam chủ ngoại, nữ chủ nội».',
  'Gia chủ thuận lẽ tự nhiên như lời Lão Tử, cho con gái học thầy riêng ngay trong nhà. Vào trường công vẫn không được.',
  'Gia quy «Nữ nhi được đi học»: con gái được đến trường như con trai.'];
const STANCE_NEED=['','Nếp nhà chưa cho con gái học chữ nghĩa với thầy','Nếp nhà chưa cho con gái học thầy riêng','Trường công không nhận con gái, trừ nhà đã lập gia quy «Nữ nhi được đi học»'];
/* v6.4.1.3: tư chất bẩm sinh khi chọn trường, nói bằng chữ */
const potW=v=>v>=85?'xuất chúng':v>=72?'cao':v>=58?'khá':v>=45?'trung bình':v>=32?'thấp':'kém';
const potLine=c=>['tri','vo','suc','mi','eq'].map(k=>`${SN[k]} ${potW(pot(c,k))}`).join(' · ');
function schoolPopup(c,lvl){
  const girl=c.g==='nữ';const opts=SCHOOL[lvl];const ti=tierIdx();const gs=girl?girlStance():3;
  const can=(s)=>{if(girl&&(s.need||0)>gs)return false;if(girl&&gs<3&&!s.anyGirl&&!(s.need||0)&&s!==opts.nha)return false;if(s.tier&&ti<s.tier)return false;if(s.noble&&!(clanTuoc()>0||alive().some(p=>p.job==='quan')||S.royal||ti>=5))return false;return true};
  const why=(s)=>{if(girl&&(s.need||0)>gs)return STANCE_NEED[s.need];if(s.tier&&ti<s.tier)return `Cần gia thế ${TIERS[s.tier][0]}`;if(s.noble)return 'Cần nhà có tước, quan lại hoặc thế gia';return ''};
  /* v6.5.4: nói rõ học ai, học nghề gì */
  const exTxt=k=>{if(k==='cha'){const ps=S.people.filter(p=>c.parents.includes(p.id)&&inClan(p)&&!p.away&&age(p)>=18);if(!ps.length)return '';const best=['tri','vo','mi','eq'].map(s=>[s,Math.max(...ps.map(p=>p[s]))]).sort((a,b)=>b[1]-a[1])[0];return ` · theo ${ps.map(p=>p.given).join(' và ')}, học nhất về ${SN[best[0]].toLowerCase()}`}
    if(k==='hocviec'){const j=apprJob(c,k);return j&&JOBS[j]?` · học nghề ${JOBS[j].n.toLowerCase()}`:''}
    if(k==='gui'&&S.biz.length)return ` · học việc ở ${BIZ[S.biz[0].type].n.toLowerCase()}`;return ''};
  openModal(`${hdrEv(c)}<span class="eyebrow">${age(c)} tuổi · ${['','Vỡ lòng','Trung học','Cao học'][lvl]}</span><h2>Cho ${esc(c.given)} đi học ở đâu?</h2>
   <p class="muted">Học phí tính theo tháng. Mức tăng là mỗi năm, nhân với tư chất bẩm sinh và tâm trạng.</p>
   <p class="kvline"><b>Tư chất của ${esc(c.given)}:</b> ${potLine(c)}</p>${girl?`<p class="muted"><b>Nếp nhà:</b> ${STANCE_TXT[gs]}</p>`:''}
   <div class="choices">${Object.entries(opts).filter(([k,s])=>(girl||!s.girlOnly)&&!s.army&&truongO(k,lvl)).map(([k,s])=>{const ok=can(s)&&schoolCan62(c,k);const noi=truongO(k,lvl);const sd=SPEC_D[k];const g=Object.entries(s.g).map(([kk,v])=>`${SN[kk]} +${v}`).concat(Object.entries(s.pre||{}).map(([j,v])=>`học việc ${JOBS[j].n.toLowerCase()} +${v}`)).join(', ');
     return `<button class="btn" data-s="${k}" ${ok?'':'disabled'}><strong>${tenTruong(k,s.n)}${noi.tro?`, trọ học ở ${noi.noi===2?'thành':'trấn'}`:''}${s.fee||noi.tro?` · ${money(s.fee+noi.tro)}/tháng`:''}</strong><small>${sd?sd+(g?' · '+g:''):(g||'Không học gì thêm')}${exTxt(k)}${ok?'':' · '+(why(s)||(k==='cha'?'Cha mẹ không ở nhà':k==='gui'?'Gia tộc chưa có cơ sở làm ăn':'Chưa đủ chữ để tự học'))}</small></button>`}).join('')}</div>`);
  M.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const k=b.dataset.s;c.school=k;const sc=opts[k];c.appr=(sc.appr||sc.gui)?apprJob(c,k):null;if(c.focus==='nghi'&&!sc.chore)c.focus='hoc';log(`${nameOf(c)} ${k==='nha'?'ở nhà':sc.appr?'theo người học nghề '+JOBS[c.appr].n.toLowerCase():sc.gui?'được gửi vào cơ sở của gia tộc học việc '+JOBS[c.appr].n.toLowerCase():sc.par?'ở nhà theo cha mẹ học':sc.chore?'ở nhà phụ việc':'vào '+sc.n.toLowerCase()}.`);closeModal()});
}

/* ================= hôn nhân ================= */
function mkSpouse(...a){return ENGX.fn.mkSpouse(...a)}
/* ================= sinh nở ================= */
function pregPopup(c){
  choicePopup(c,'Tin vui','Có tin mừng',`${esc(nameOf(c))} đã mang thai.${c.preg.twins?' Thầy thuốc bắt mạch nói có thể là song thai, cần chăm sóc kỹ.':''} Chín tháng nữa gia tộc đón thêm thành viên. Chăm sóc thế nào?`,[
    {l:'Như thường lệ',s:'Không tốn thêm',f:c=>{c.preg.care=0;return 'Người mẹ vẫn làm việc như thường.'}},
    {l:`Bồi bổ, nghỉ ngơi (${money(mmF(1))}/tháng)`,s:'Giảm rủi ro sinh khó',f:c=>{c.preg.care=1;return 'Người mẹ được nghỉ ngơi bồi bổ.'+fx(c,{tam:5})}},
    {l:`Mời thầy thuốc theo dõi (${money(mmF(3))}/tháng)`,s:'Giảm mạnh rủi ro',f:c=>{c.preg.care=2;return 'Thầy thuốc bắt mạch đều đặn.'+fx(c,{tam:6})}}]);
}
const MIDWIFE=[['Tự đỡ ở nhà',0,0.22,1.3],['Bà mụ trong làng',3,0.12,1],['Bà đỡ có tiếng',20,0.06,0.7],['Thầy thuốc giỏi',80,0.03,0.5]];
function birthMW(m){const mw=home().filter(p=>p.job==='mo'&&p.id!==m.id&&!p.away).sort((a,b)=>b.lv-a.lv||b.m-a.m)[0];
  return mw?[[`${mw.given} trong nhà đỡ`,0,Math.max(0.03,0.13-mw.lv*0.03-mw.m/2000),Math.max(0.5,1-mw.lv*0.15)],...MIDWIFE]:MIDWIFE}
const baMu=n=>n==='Bà mụ trong làng'&&S.loc&&S.loc.t?(S.loc.t===2?'Bà mụ trong phường':'Bà mụ trong trấn'):n; /* d.1.5.141 */
function birthPopup(m){
  const MW=birthMW(m);
  openModal(`${hdrEv(m,m.preg&&P(m.preg.father))}<span class="eyebrow">Chuyển dạ · ${dateStr(S.t)}</span><h2>Mời ai đỡ đẻ?</h2>
   <p>${esc(m.given)} trở dạ.${m.preg.twins?' Song thai, ca sinh nguy hiểm hơn.':''} Người đỡ đẻ quyết định nhiều đến sống chết của cả mẹ và con.</p>
   <div class="choices">${MW.map(([n,c,r,h],i)=>`<button class="btn" data-w="${i}" ${S.money<mmF(c/10)*1&&c?'disabled':''}><strong>${baMu(n)}${c?` · ${money(mmF(c/10))}`:''}</strong><small>Rủi ro sinh khó ${(x=>x<0.06?'rất thấp':x<0.12?'thấp':x<0.2?'khá cao':'cao')(r+(age(m)>35?0.08:0)+(m.suc<50?0.08:0)+(m.preg.twins?0.12:0)-(m.preg.care*0.06))} · mẹ mất sức ${h>=1.2?'nhiều':h>=0.9?'vừa':h>=0.65?'ít':'rất ít'}</small></button>`).join('')}</div>`);
  M.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const [n,cost,risk,harmF]=MW[+b.dataset.w];S.money-=cost?mmF(cost/10):0;doBirth(m,risk,harmF,baMu(n))});
}
function childOf(m,f,g){
  const blood=m.inLaw&&f?f:m;
  const gn={};STATS.forEach(([k])=>{const a=(m.gn&&m.gn[k])||[50,50],b=(f&&f.gn&&f.gn[k])||[R(20,80),R(20,80)];gn[k]=[pick(a),pick(b)].map(v=>clamp(v+(chance(0.05)?R(-15,15):0),10,100))});
  const tg={};for(const k in TRAITS){if(!TRAITS[k].gene)continue;const pa=(m.tg&&m.tg[k])||0,pb=f?((f.tg&&f.tg[k])||0):((chance(alleleP(TRAITS[k]))?1:0)+(chance(alleleP(TRAITS[k]))?1:0));tg[k]=(chance(pa/2)?1:0)+(chance(pb/2)?1:0)}
  const kid=mkPerson({g,surname:blood.surname,age:0,young:true,gn,tg,hh:m.hh});
  kid.born=S.t;kid.parents=[m.id].concat(f?[f.id]:[]);kid.gen=(blood.gen||1)+1;kid.focus='nghi';
  kid.given=clanGiven(g,kid.gen);
  kid.duyen=clamp(Math.round(((m.duyen+(f?f.duyen:50))/2)*0.5+R(5,50)),1,100);
  return kid;
}
let AUTO_B=false;
/* v6.6.0: trẻ của người ngoài quyền điều khiển tự vào trường: con gái ở nhà, con trai theo cha mẹ nếu được, không thì ở nhà */
function schoolAuto(c,lvl){const opts=SCHOOL[lvl];if(!opts)return;const ti=tierIdx();
  const ok=k=>{const s=opts[k];const o=truongO(k,lvl);if(!s||s.army||!o||o.tro)return false; /* trọ học xa nhà là việc người chơi tự quyết */if(s.tier&&ti<s.tier)return false;if(s.noble)return false;if(c.g==='nữ'&&(s.need||0)>0)return false;try{return schoolCan62(c,k)}catch(e){return false}};
  /* v6.7.0-d5: trẻ không do người chơi trực tiếp lo vẫn được vào trường hợp với tiềm năng, nếu nhà đủ tiền (đo thấy: ở nhà hay "cha mẹ dạy" chỉ đạt khoảng nửa tiềm năng) */
  const PLAN={tri:{1:['giasu','tu','lang'],2:['danhsu','huyen','truonglang2'],3:['phu','thaydo']},vo:{1:['vodo'],2:['vodd'],3:['vop','vohk']},mi:{1:['nucong'],2:['nucong'],3:['khue']}};
  const girl=c.g==='nữ';const pt=pot(c,'tri'),pv=pot(c,'vo'),pm=pot(c,'mi');
  const line=girl?(pm>pt+6?'mi':'tri'):(pv>pt+8?'vo':'tri');
  const afford=k=>{const s=opts[k];const f=s.fee+((truongO(k,lvl)||{}).tro||0);return !f||S.money>=f*48+mm(20)};
  const pk=(PLAN[line][lvl]||[]).find(k=>ok(k)&&afford(k))||(girl?(PLAN.mi[lvl]||[]).find(k=>ok(k)&&afford(k)):null);
  const k=pk||['cha','hocviec','nha'].find(ok)||'nha';c.school=k;const sc=opts[k];
  c.appr=(sc&&(sc.appr||sc.gui))?apprJob(c,k):null;if(c.focus==='nghi'&&sc&&!sc.chore)c.focus='hoc'}
function doBirth(m,risk,harmF,who){
  const f=P(m.preg.father);const tw=m.preg.twins;
  risk+=(age(m)>35?0.08:0)+(m.suc<50?0.08:0)+(tw?0.12:0)-m.preg.care*0.06; /* d.1.5.64: chăm kỹ giảm rủi ro gấp đôi trước */
  const comp=chance(Math.max(0.01,risk));
  const kids=[childOf(m,f,chance(0.5)?'nam':'nữ')];if(tw)kids.push(childOf(m,f,chance(0.5)?'nam':'nữ'));kids.forEach(sinhTho);
  const giu=m.preg.care===2?0.5:1; /* thầy thuốc theo dõi thì mẹ mất sức chỉ còn một nửa */
  const lossHp=Math.round((R(2,5)+(comp?R(4,10):0)+(tw?R(2,4):0))*harmF*giu);const harm=Math.round((R(4,10)+(comp?R(10,22):0))*harmF*giu);
  let txt=`${esc(nameOf(m))} hạ sinh ${tw?'một cặp song sinh':`một ${kids[0].g==='nam'?'bé trai':'bé gái'}`}${comp?'. Ca sinh khó, người mẹ mất nhiều máu':''}. ${esc(who)} đỡ đẻ.`;
  const lost=[];kids.forEach(k=>{if(comp&&chance(0.25*harmF)){lost.push(k)}else{S.people.push(k);if(m.away&&m.away.type==='follow')k.away={type:'follow',of:m.away.of,p:m.away.p}}});
  if(lost.length)txt+=` Đau đớn thay, ${lost.length===kids.length?'đứa bé không qua khỏi':'một bé không qua khỏi'}.`;
  addStat(m,'suc',-harm);m.cap.suc=Math.max(1,m.cap.suc-lossHp);if(m.suc>m.cap.suc)m.suc=m.cap.suc;
  addStat(m,'tam',lost.length?-15:10);if(f)addStat(f,'tam',lost.length?-10:10);
  const live=kids.filter(k=>!lost.includes(k));ledBirth(m,f,live,lost);
  log(`${nameOf(m)} hạ sinh ${live.map(k=>nameOf(k)).join(' và ')||'nhưng con không qua khỏi'}.${comp?' Ca sinh khó.':''}`,lost.length?'hi':'gd');
  m.preg=null;m.flags.ppUntil=S.t+R(24,36)+(comp?R(4,8):0); /* v6.5.4: cách nhau lâu hơn (trước 10 đến 16 tháng) */if(live.length)overBirth(m);
  if(AUTO_B){AUTO_B=false;if(m.suc<=0)die(m,'mất sau khi sinh');letterAdd(m,`${esc(m.given)} hạ sinh ${live.map(k=>esc(k.given)).join(' và ')||'nhưng con không qua khỏi'}${comp?', ca sinh khó':''}.`,2);setTimeout(nextPopup,0);return}
  openModal(`${hdrEv(m,f)}<span class="eyebrow">${comp?'Sinh khó':live.some(k=>has(k,'omyeu')||has(k,'doanmenh'))?'Đứa bé yếu ớt':'Mẹ tròn con vuông'} · ${dateStr(S.t)}</span><h2>Chào đời</h2>
   <p>${txt} Sức khỏe người mẹ giảm ${harm}, sức khỏe tối đa giảm ${lossHp}.</p>
   ${live.map((k,i)=>`<div class="field"><label for="kn${i}">Tên ${k.g==='nam'?'bé trai':'bé gái'}, họ ${esc(k.surname)}${traitsOf(k).length?` · bẩm sinh: ${traitsOf(k).map(t=>TRAITS[t].n).join(', ')}`:''}</label><input id="kn${i}" maxlength="20" value="${esc(k.given)}"></div>`).join('')}
   <p class="note">Vợ chồng vẫn giữ ý định có thêm con. Muốn dừng thì bấm trong hồ sơ.</p>
   <div class="choices"><button class="btn primary" data-ok>Ghi vào gia phả</button></div>`);
  M.querySelector('[data-ok]').onclick=()=>{live.forEach((k,i)=>{const v=M.querySelector('#kn'+i).value.trim();if(v)k.given=v});if(m.suc<=0)die(m,'mất sau khi sinh');closeModal()};
}
function adopt(parent,o){
  const kid=mkPerson(Object.assign({age:R(0,6),young:true,surname:parent.inLaw&&spouseOf(parent)?spouseOf(parent).surname:parent.surname,hh:parent.hh},o||{}));
  kid.parents=[parent.id].concat(married(parent)?[parent.spouse]:[]);kid.gen=(parent.gen||1)+1;kid.adopted=true;kid.focus='nghi';
  S.people.push(kid);log(`${nameOf(parent)} nhận ${nameOf(kid)} làm con nuôi.`,'gd');ledAdd('nhan_con',[parent.id,kid.id],null,{keep:1});
  if(isCtrl(parent)&&!S.over)enqueue('namekid',parent.id,{k:kid.id}); /* 24/11 chủ dự án trả lời câu 8: cho người chơi đặt tên con nuôi */
  return kid;
}
function namekidPopup(c,it){const k=P(it.k);if(!k||k.dead!=null||!inClan(k)){setTimeout(nextPopup,0);return}
  openModal(`${hdrEv(c)}<span class="eyebrow">Con nuôi · ${dateStr(S.t)}</span><h2>Đặt tên cho con</h2>
   <p>${esc(c.given)} đón ${k.g==='nam'?'một bé trai':'một bé gái'} về nuôi, ${age(k)<1?'mới sinh':age(k)+' tuổi'}. Bé sẽ mang họ ${esc(k.surname)}. Giữ tên bé đang có hoặc đặt tên mới.</p>
   <div class="field"><label for="kn0">Tên ${k.g==='nam'?'bé trai':'bé gái'}, họ ${esc(k.surname)}</label><input id="kn0" maxlength="20" value="${esc(k.given)}"></div>
   <div class="choices"><button class="btn primary" data-ok>Ghi vào gia phả</button></div>`);
  M.querySelector('[data-ok]').onclick=()=>{const v=(M.querySelector('#kn0').value||'').trim().slice(0,20);if(v)k.given=v;closeModal()}}

/* ================= tang lễ, kế nghiệp ================= */
function deathPopup(...a){return ENGX.fn.deathPopup(...a)} /* d9.10: thân hàm ở engine-x.js */
function weddingPopup(...a){return ENGX.fn.weddingPopup(...a)} /* d9.10: thân hàm ở engine-x.js */
function heirPopup(){
  const old=S.people.find(x=>x.id===S.lastHead);const wh=old&&old.will&&old.will.heir;
  const cands=alive().filter(p=>inClan(p)&&age(p)>=14).sort((a,b)=>((b.id===wh)-(a.id===wh))||(a.inLaw-b.inLaw)||(!!a.away-!!b.away)||(age(b)-age(a)));
  const list=cands.length?cands:alive();
  openModal(`<span class="eyebrow">Kế nghiệp</span><h2>Chọn gia chủ mới</h2><p>Ai sẽ gánh vác gia tộc ${esc(S.surname)}? Gia chủ phân xử việc nhà, đặt gia quy, có quyền trục xuất người làm hại gia tộc. EQ của gia chủ ảnh hưởng độ ổn định.</p>
   <div class="choices">${list.map((p,i)=>`<button class="btn" data-h="${i}"><strong>${esc(nameOf(p))} · ${age(p)} tuổi</strong><small>${p.id===wh?'<b>Di chúc chọn</b> · ':''}${relation(p)} · ${esc(jobName(p))} · ${STATS.map(([k,n])=>`${n} ${Math.floor(p[k])}`).join(' · ')}</small></button>`).join('')}</div>`);
  M.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{const p=list[+b.dataset.h];becomeHead(p);sel=p.id;centerNext=true;log(`${nameOf(p)} trở thành gia chủ.`,'gd');afterHeir(p);newHeadRules(p);closeModal()});
}
function gameOver(why,title){
  if(DRY)return;
  /* d.1.5.141 (Tin 82: kết Loạn thế không ai tới được): nhà tuyệt người mà trong ba năm cuối có người chết vì binh lửa thì là Loạn thế, không phải tuyệt tự thường */
  const loan=!why&&S.people.some(p=>p.dead!=null&&S.t-p.dead<=36&&p.flags&&p.flags.chetBinh);
  {const w=String(why||'');metaEnd(!why?(loan?'L5':'L3'):/Tự bỏ xứ/.test(w)?'L6':/Nợ nần/.test(w)?'L2':/một sống một còn/i.test(w)?'L4':/tru di/i.test(w)?'L1':'L3')}
  S.over=true;save();running=false;
  openModal(`<span class="eyebrow">Hết một dòng họ</span><h2>${title||(why?'Tru di':loan?'Loạn thế':'Hương khói lạnh tanh')}</h2><p>${why?esc(why)+' ':loan?'Binh lửa cuốn qua, người trong nhà lần lượt ngã xuống. ':''}Gia tộc ${esc(S.surname)} khép lại sau ${Math.floor(S.t/12)} năm, ${S.people.length} người trong gia phả.</p>
   <p class="muted">Danh vọng ${fmt(S.fame)} · Gia thế ${tierName()}</p>${gbLine()}
   <div class="choices"><button class="btn primary" data-n>Lập gia tộc mới</button></div>`);
  M.querySelector('[data-n]').onclick=()=>{S=null;O.hidden=true;mainMenu()};
}
function wipeClan(why){alive().forEach(p=>{p.dead=S.t;ledAdd('chet',[p.id],{cause:'diệt tộc'},{m:false})});log(why,'hi');gameOver(why)}

/* ================= gia chủ: trục xuất, ở riêng ================= */
function expelPopup(c){
  const bad=c.fame<0||c.habits.some(h=>['bac','thanhlau','xahoa'].includes(h))||traitsOf(c).some(t=>['thamlam','nongtinh','hoangphi'].includes(t));
  choicePopup(head(),'Gia pháp',`Trục xuất ${nameOf(c)}?`,`Gia chủ muốn đuổi ${esc(nameOf(c))} ra khỏi gia tộc. ${bad?'Người này quả có nhiều điều tiếng.':'Người này chưa làm gì quá đáng, cả nhà sẽ thấy bất công.'}`,[
    {l:'Mở từ đường, tuyên bố trục xuất',f:()=>{c.left='expelled';c.leftT=S.t;if(c.biz){const b=bizOf(c);if(b)b.owner=null}const sp=spouseOf(c);
      log(`${nameOf(c)} bị trục xuất khỏi gia tộc.`,'hi');return bad?'Gia phong được giữ, mọi người tâm phục.'+fx(head(),{on:6,cfame:5}):'Cả nhà bàng hoàng, lòng người ly tán.'+fx(head(),{on:-15,cfame:-8})}},
    {l:'Thôi, cho thêm một cơ hội',f:()=>'Người có lỗi quỳ tạ, hứa sửa. Trong nhà có người tin, có người chưa.'+fx(c,{tam:-8,eq:1})}]);
}
function moveOutPopup(c){
  const sp=spouseOf(c);const purse=Math.max(0,c.purse)+(sp&&inClan(sp)?Math.max(0,sp.purse):0);
  const fam=()=>{const f=[c,sp].concat(kidsOf(c).filter(k=>inClan(k)&&(!k.spouse||k.inLaw))).filter(x=>x&&inClan(x));
    alive().filter(p=>kidsOf(c).includes(p)&&inClan(p)).forEach(k=>{f.push(k);const s2=spouseOf(k);if(s2)f.push(s2)});return [...new Set(f)]};
  const maxH=Math.min(HH(mainHH()).home,HOMES.length-2);
  const shares=[0,mm(15),mm(50)];let share=0;
  const go=(home,payBy,vac)=>{const members=fam();const own=members.reduce((s,p)=>s+Math.max(0,p.purse),0);
    let id;if(vac){id=vac;const h=S.hh[id];h.name=branchName(c);h.founder=c.id;h.since=S.t;h.rent=0;h.keep=0;h.life=chiLife(c,0);h.money=0}else id=newBranch(c,home,0);
    const h=S.hh[id];
    if(payBy==='clan'&&!vac)S.money-=homeCost(home);
    members.forEach(p=>{h.money+=Math.max(0,p.purse);p.purse=0;p.hh=id});
    if(payBy==='self'&&!vac)h.money-=homeCost(home);
    if(share){S.money-=share;h.money+=share}
    Object.keys(CLANOFF).forEach(k=>{if(S.coff[k]&&members.some(p=>p.id===S.coff[k]))S.coff[k]=null});
    log(`${nameOf(c)} ra ở riêng, lập ${h.name}${vac?` ở ${HOMES[h.home].n.toLowerCase()} để trống`:`, dựng ${HOMES[h.home].n.toLowerCase()}`}${payBy==='self'?' bằng tiền riêng':''}${share?`, được chia ${money(share)}`:''}.`,'gd');
    fx(c,{tam:payBy==='self'?10:6,on:2});closeModal()};
  const draw=()=>{
    const opts=[];
    [0,1,2].filter(i=>i<=maxH).forEach(i=>opts.push(`<button class="btn" data-hm="${i}" ${S.money<homeCost(i)+share?'disabled':''}><strong>Gia tộc dựng ${HOMES[i].n.toLowerCase()} · ${homeCost(i)?money(homeCost(i)):'gần như không tốn'}</strong><small>Ở được ${HOMES[i].cap} người · trả bằng công quỹ</small></button>`));
    [1,2,3].filter(i=>i<=maxH).forEach(i=>opts.push(`<button class="btn" data-self="${i}" ${purse<homeCost(i)||S.money<share?'disabled':''}><strong>Tự bỏ tiền riêng dựng ${HOMES[i].n.toLowerCase()} · ${money(homeCost(i))}</strong><small>Vợ chồng đang có ${money(purse)}</small></button>`));
    vacantHomes().forEach(id=>{const h=S.hh[id];const o=P(h.owner);opts.push(`<button class="btn" data-vac="${id}" ${S.money<share?'disabled':''}><strong>Dọn vào ${esc(h.name)} · ${HOMES[h.home].n.toLowerCase()} để trống</strong><small>${o&&o.dead==null?`Nhà của ${esc(o.given)}`:'Nhà của gia tộc'}${h.rent?' · đang cho thuê, sẽ thôi':''}</small></button>`)});
    openModal(`${hdrEv(c)}<span class="eyebrow">Phân gia</span><h2>Cho ${esc(c.given)} ra ở riêng</h2>
     <p class="muted">Ra riêng là lập một chi mới: tiền riêng của cả nhà gom thành quỹ hộ, tự lo ăn ở, tự xây nhà, tự chọn mức sống, không cần hỏi gia chủ. Nhà không được to hơn nhà chính. Người đang giữ chức trong tộc sẽ thôi chức.</p>
     <div class="field"><label>Chia gia sản cho chi mới</label><div class="seg">${shares.map((v,i)=>`<button class="btn" data-sh="${i}" aria-pressed="${share===v}">${v?money(v):'Không chia'}</button>`).join('')}</div></div>
     <div class="choices">${opts.join('')}<button class="btn ghost" data-x>Thôi</button></div>`);
    M.querySelectorAll('[data-sh]').forEach(b=>b.onclick=()=>{share=shares[+b.dataset.sh];draw()});
    M.querySelectorAll('[data-hm]').forEach(b=>b.onclick=()=>go(+b.dataset.hm,'clan'));
    M.querySelectorAll('[data-self]').forEach(b=>b.onclick=()=>go(+b.dataset.self,'self'));
    M.querySelectorAll('[data-vac]').forEach(b=>b.onclick=()=>{const h=S.hh[b.dataset.vac];const o=P(h.owner);
      if(o&&o.dead==null&&inClan(o)&&o.id!==c.id&&!isHead(o)&&chance(clamp(0.4+relOf(o,c)/150+(axv(o,'rong')-50)/150,0.1,0.95))===false){addRel(c,o,-6);log(`${nameOf(o)} không đồng ý cho ${nameOf(c)} ở nhà cũ.`,'hi');closeModal();return}
      go(h.home,'vac',b.dataset.vac)});
    M.querySelector('[data-x]').onclick=closeModal};
  draw();
}

/* ================= kinh doanh ================= */
function openBiz(c,type,own){
  const B=BIZ[type];const cost=B.lv[0][1];own=own||'clan';
  const have=own==='clan'?S.money:own.startsWith('p:')?c.purse:(S.hh[own]?S.hh[own].money:0);if(have<cost)return;
  if(own==='clan')S.money-=cost;else if(own.startsWith('p:'))c.purse-=cost;else S.hh[own].money-=cost;
  const b={id:'b'+S.t+R(100,999),type,lv:0,owner:c.id,staff:[],bonus:0,own};S.biz.push(b);
  becomeChu(c,b);
  log(`${nameOf(c)} khai trương ${B.lv[0][0].toLowerCase()}.`,'gd');c.fame+=5;cf(5,'Khai trương cơ sở');render();save();
}
/* v6.5.4: mở rộng lên bậc mới cần người trông đạt mốc thông thạo nghề (bậc 2: 50, bậc 3: 70, bậc 4: 90). Trông cơ sở thì thông thạo lên chậm nên tiền không đổ về quá nhanh. */
const BIZ_M_NEED=[0,50,70,90];
function expandWhy(b){const nx=BIZ[b.type].lv[b.lv+1];if(!nx)return '';const need=BIZ_M_NEED[b.lv+1]||0;const o=P(b.owner);
  const m=o?Math.max(o.m||0,jobM(o,relJob(o,b.type)||o.job)):0;
  return m<need?`Người trông cần thông thạo nghề từ ${need}, hiện ${Math.floor(m)}`:''}
function expandBiz(b){const B=BIZ[b.type];const nx=B.lv[b.lv+1];if(!nx||bizFundGet(b)<nx[1]||expandWhy(b))return;bizFundAdd(b,-nx[1]);b.lv++;cf(5*b.lv,'Mở rộng cơ sở');log(`Mở rộng thành ${nx[0].toLowerCase()}.`,'gd');render();save()}
function raisePopup(it){
  const b=S.biz.find(x=>x.id===it.biz);if(!b){setTimeout(nextPopup,0);return}const st=b.staff.find(s=>s.id===it.sid);if(!st){setTimeout(nextPopup,0);return}
  const ask=Math.round(st.wage*1.3/10)*10;const ow=P(b.owner);const c=ow&&inClan(ow)&&!ow.away?ow:head();
  choicePopup(c,'Kinh doanh',`${st.n} xin tăng lương`,`${esc(st.n)} làm ${esc(ROLES[st.role]?ROLES[st.role].n.toLowerCase():'việc')} ở ${esc(BIZ[b.type].lv[b.lv][0].toLowerCase())}, thông thạo đã đạt ${it.t}. Người này xin tăng lương từ ${money(st.wage)} lên ${money(ask)} mỗi tháng.`,[
    {l:'Đồng ý',f:()=>{st.wage=ask;return 'Nhân viên vui vẻ làm tiếp.'}},
    {l:'Từ chối khéo',r:[{eq:1},50+it.t/3],y:()=>'Người đó chịu ở lại.',n:()=>{b.staff=b.staff.filter(s=>s!==st);return `${esc(st.n)} bỏ đi làm cho đối thủ.`}},
    {l:'Tăng một nửa mức xin',f:()=>{st.wage=Math.round((st.wage+ask)/20)*10;return chance(0.75)?'Tạm chấp nhận.':(b.staff=b.staff.filter(s=>s!==st),`${esc(st.n)} vẫn bỏ đi.`)}}]);
}

/* ================= đi buôn ================= */
function maxTrips(){return 1+S.biz.filter(b=>['tiem','thuyen'].includes(b.type)).reduce((a,b)=>a+b.lv+1,0)}
const dist=(a,b)=>(DIST[a]&&DIST[a][b])||(DIST[b]&&DIST[b][a])||3;
function routesOld(){const h=S.region||'trung';const out=[
  {id:'cho',n:'Chợ huyện lân cận',mo:1,risk:.04,mm:0,cap:15000,sell:{lua:1.05,ngo:1.05,muoi:1.08},buy:{},d:'Gần, an toàn, lãi mỏng.'},
  {id:'phu',n:'Phủ thành trong vùng',mo:2,risk:.07,mm:15,cap:80000,sell:{to:1.12,che:1.12,gom:1.08,duoc:1.08},buy:{},d:'Phố xá đông đúc.'}];
  for(const k in REGIONS){if(k===h)continue;const mo=dist(h,k);const R0=REGIONS[k];const sell={},buy={};
    for(const g in GOODS){const ratio=R0.p[g]/REGIONS[h].p[g];if(ratio>=1.12)sell[g]=+ratio.toFixed(2);if(ratio<=0.88)buy[g]=+ratio.toFixed(2)}
    out.push({id:k,n:R0.n,mo,risk:+(0.06+0.022*mo).toFixed(2),mm:10+mo*6,cap:30000*mo,sell,buy,d:R0.d,war:(k==='bac'||k==='tay')?1:0,reg:k})}
  if(REGIONS[h].sea)out.push({id:'sea',n:'Vượt biển sang ngoại quốc',mo:9,risk:.3,mm:70,cap:600000,sell:{to:1.9,gom:2,che:1.8,duoc:1.4},buy:{huong:.55,sat:.8},d:'Một vốn bốn lời hoặc mất trắng.',sea:1});
  return out}
function routes(){return routes63()}
/* v6.5.4: chênh giá theo mùa và tin tức. Mỗi nửa năm, mỗi tuyến và mặt hàng có một hệ số lệch (xa thì lệch mạnh hơn). Chiến sự, dịch, thiên tai đẩy giá một số mặt hàng lên. */
function tpEns(){S.tp=S.tp||{t:-99,sw:{}};if(S.t-S.tp.t>=6){S.tp.t=S.t;S.tp.sw={}}}
function swOf(r,g){tpEns();const k=r.n+'|'+g;if(S.tp.sw[k]==null){const amp=0.14+0.04*(r.mo||1);let v=1+(Math.random()+Math.random()-1)*amp*1.6;
    if(S.war&&['lua','sat','muoi'].includes(g))v+=0.15;if(S.epi&&g==='duoc')v+=0.25;if(S.disaster&&['lua','ngo'].includes(g))v+=0.15;if(season()==='dong'&&['che','duoc'].includes(g))v+=0.08;
    S.tp.sw[k]=clamp(+v.toFixed(2),0.65,1.8)}return S.tp.sw[k]}
const sellOf=(r,g)=>+((r.sell[g]||1)*swOf(r,g)).toFixed(2);
const bietGia=(r,g)=>!window.BN_BIET||window.BN_BIET.coGia(r,g);
const tinGia=r=>{const L=Object.keys(GOODS).filter(g=>bietGia(r,g)).map(g=>[g,swOf(r,g)]);const hot=L.filter(x=>x[1]>=1.2).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>GOODS[x[0]].n.toLowerCase());const cold=L.filter(x=>x[1]<=0.85).sort((a,b)=>a[1]-b[1]).slice(0,2).map(x=>GOODS[x[0]].n.toLowerCase());
  return (hot.length?`Tin giá: đang hời ${hot.join(', ')}.`:'Tin giá: chưa có mặt hàng nào đặc biệt hời.')+(cold.length?` Đang rớt giá: ${cold.join(', ')}.`:'')};
const tradeCapMul=c=>c?clamp(1+(c.job==='chu'?Math.max(c.m,40):c.m)/55,1,3):1;
function tradePopup(){
  if(S.trips.length>=maxTrips())return;
  const traders=alive().filter(p=>age(p)>=16&&!p.away&&(['tieunhi','hangrong'].includes(p.job)||p.job==='chu'&&bizOf(p)&&['tiem','thuyen'].includes(bizOf(p).type)||p.eq>=55));
  const st={who:traders[0]?traders[0].id:'hire',route:w_routeIdx(),src:'buy',good:'lua',pct:50};
  const draw=()=>{
    const c=st.who==='hire'?null:P(st.who);const mmv=c?(c.job==='chu'?Math.max(c.m,40):c.m):35;
    const RT=routes();if(st.route>=RT.length)st.route=0;const r=RT[st.route];const routeOk=mmv>=r.mm&&!r.war;
    const capMax=Math.min(r.cap*tradeCapMul(c),Math.max(0,S.money));const cap=Math.round(capMax*st.pct/100);
    const kq=S.kho[st.good]||0;
    const qty=st.src==='kho'?Math.floor(kq*st.pct/100):Math.floor(cap/priceOf(st.good));
    const sellM=1+(sellOf(r,st.good)-1)*w_damp(st.good)*(r.fr||1);
    openModal(`<span class="eyebrow">Thương mại</span><h2>Đi buôn chuyến</h2>
    <div class="field"><label>Người đi buôn</label><select class="sel" id="tw">${traders.map(p=>`<option value="${p.id}" ${st.who===p.id?'selected':''}>${esc(nameOf(p))} · EQ ${Math.floor(p.eq)} · thông thạo ${Math.floor(p.m)} · danh vọng ${Math.round(p.fame)}</option>`).join('')}<option value="hire" ${st.who==='hire'?'selected':''}>Thuê lái buôn bên ngoài · ăn 20% tiền lãi, tay nghề trung bình</option></select></div>
    <div class="field"><label>Tuyến</label><select class="sel" id="tr">${RT.map((x,i)=>`<option value="${i}" ${st.route===i?'selected':''}>${x.n} · ${x.mo} tháng · rủi ro ${Math.round(x.risk*100)}%${x.mm?` · cần thông thạo ${x.mm}`:''}${x.war?' · đang đóng vì chiến sự':''}</option>`).join('')}</select><p class="note">${r.d} ${(()=>{const d=Object.entries(r.sell).filter(([g])=>bietGia(r,g)),m=Object.entries(r.buy).filter(([g])=>bietGia(r,g));return d.length||m.length?(d.length?`Đắt hơn ở nhà: ${d.map(([g,v])=>`${GOODS[g].n} ×${v}`).join(', ')}.`:'')+(m.length?` Rẻ hơn ở nhà, mua mang về: ${m.map(([g,v])=>`${GOODS[g].n} ×${v}`).join(', ')}.`:''):'Chưa nghe được giá cả ở đó, buôn một chuyến mới biết.'})()}</p></div>
    <div class="field"><label>Hàng mang đi</label><div class="seg"><button class="btn" data-src="buy" aria-pressed="${st.src==='buy'}">Bỏ vốn mua hàng</button><button class="btn" data-src="kho" aria-pressed="${st.src==='kho'}">Lấy hàng trong kho</button></div>
    <select class="sel" id="tg">${Object.entries(GOODS).map(([k,g])=>`<option value="${k}" ${st.good===k?'selected':''}>${g.n} · giá nhà ${money(priceOf(k))}/${g.u}${st.src==='kho'?` · kho có ${fmt(S.kho[k]||0)}`:''} · nơi đến ${bietGia(r,k)?'×'+sellOf(r,k).toFixed(2):'chưa rõ giá'}</option>`).join('')}</select><p class="note">${tinGia(r)}</p></div>
    <div class="field"><label>Lượng: ${st.pct}%</label><div class="seg">${[25,50,75,100].map(v=>`<button class="btn" data-pct="${v}" aria-pressed="${st.pct===v}">${v}%</button>`).join('')}</div>
    <p class="note">${st.src==='kho'?`Mang ${fmt(qty)} ${GOODS[st.good].u} từ kho gia tộc.`:`Bỏ vốn ${money(cap)} mua ${fmt(qty)} ${GOODS[st.good].u}. Vốn tối đa của tuyến với người này: ${money(r.cap*tradeCapMul(c))}.`} ${bietGia(r,st.good)?`Ước bán được khoảng ${money(qty*priceOf(st.good)*sellM)}, còn tùy thời vận, mùa màng, dịch bệnh, chiến sự và danh vọng.`:'Chưa biết giá nơi đến nên không ước được tiền bán.'}</p></div>
    <div class="choices"><button class="btn primary" data-go ${routeOk&&qty>0?'':'disabled'}>Lên đường</button><button class="btn ghost" data-x>Thôi</button></div>`);
    const q=s=>M.querySelector(s);
    q('#tw').onchange=e=>{st.who=e.target.value;draw()};q('#tr').onchange=e=>{st.route=+e.target.value;draw()};q('#tg').onchange=e=>{st.good=e.target.value;draw()};
    M.querySelectorAll('[data-src]').forEach(b=>b.onclick=()=>{st.src=b.dataset.src;draw()});M.querySelectorAll('[data-pct]').forEach(b=>b.onclick=()=>{st.pct=+b.dataset.pct;draw()});
    q('[data-x]').onclick=closeModal;
    q('[data-go]').onclick=()=>{if(st.src==='kho')S.kho[st.good]-=qty;else S.money-=qty*priceOf(st.good);
      const tr={until:S.t+r.mo,route:st.route,r:JSON.parse(JSON.stringify(r)),sv:sellOf(r,st.good),good:st.good,qty,cost:st.src==='kho'?qty*priceOf(st.good):qty*priceOf(st.good),cid:c?c.id:null,hired:!c,skill:c?null:R(35,65)};
      S.trips.push(tr);if(c)c.away={type:'trade',until:tr.until};
      log(`${c?nameOf(c):'Lái buôn thuê'} mang ${fmt(qty)} ${GOODS[st.good].u} ${GOODS[st.good].n.toLowerCase()} đi ${r.n.toLowerCase()}.`);closeModal()};
  };
  draw();
}
function tradeReturn(c0,tr,probe){
  const r=tr.r||routes()[tr.route]||routes()[0];const c=tr.cid?P(tr.cid):null;const who=c||head();
  const sk=c?((c.eq+c.tri*0.5)/150+c.m/200+tsum(c,'trade')):tr.skill/120;
  const fameB=Math.min(0.15,((c?c.fame:0)+S.fame*0.1)/2000);
  let risk=r.risk*(c?(1.2-c.vo/200-Math.min(0.2,c.m/600)):1.1)*(S.war?1.4:1)*(season()==='dong'&&(r.sea||r.war)?1.3:1)*(S.epi?1.2:1);
  if(window.BN_BIET&&!probe)window.BN_BIET.buon(r,tr.good);
  const spoil=w_spoil(tr.good,r.mo);const val0=tr.qty*(tr.pv||priceOf(tr.good))*(1+((tr.sv||r.sell[tr.good]||1)-1)*w_damp(tr.good)*(r.fr||1))*(1-spoil)*(rule('trongthuong')?1.08:1)*(rule('trongnong')?0.95:1)*(0.92+Math.random()*0.25+sk*0.32+fameB)*(S.epi&&tr.good==='duoc'?1.4:1)*(S.war&&['lua','sat','muoi'].includes(tr.good)?1.15:1);
  let val=val0+Math.max(0,val0-tr.cost)*0.5;
  {const KT=window.BNTG&&window.BNTG.kt;const kx=KT&&S.kt&&r.prov?S.kt.k[r.prov]:null;if(kx)val*=Math.max(0.88,Math.min(1.08,0.85+kx.thinh/400))} /* d.1.5.86: chợ nơi đến giàu thì bán được nhiều, nghèo thì ế (engine-tg.js) */ /* 24/11 chủ dự án trả lời câu 1: lãi chuyến buôn tăng thêm 50% nữa (phần lãi gộp trên vốn nhân 1,5; không đụng phần lỗ) */
  const tlP=(window.BN_TL&&r.prov)?((window.D.route(S.loc.p,r.prov,month())||{}).di||[]):[S.loc.p];const tlN=window.BN_TL?window.BN_TL.nguyHiem(tlP):{them:0,gap:[]};risk=Math.min(0.9,risk+tlN.them); /* d.1.5.51: thế lực trên đường */
  let helpLine=''; /* d.1.5.44: người quen, họ thân làm nghề buôn giúp chuyến hàng; kẻ thù ép giá */
  if(!probe&&window.BN_BIET&&tlN.gap&&tlN.gap[0])window.BN_BIET.hocTl(tlN.gap[0]);
  if(!probe&&tlN.che)helpLine+=`<span class="fx"><span class="up">${esc(tlN.che.n)} cho người đi kèm qua địa bàn</span></span>`;
  if(!probe&&window.BNHELP){const th=BNHELP.find('trade',{who}),tf=BNHELP.foe('trade',{who});if(th){val+=tr.cost*0.05*th.lv;risk*=1-0.15*th.lv;helpLine+=BNHELP.use(th,'trade','chỉ mối mua rẻ, bán được giá, đường đi an toàn hơn')}if(tf){val-=tr.cost*0.05;helpLine+=`<span class="fx"><span class="down">${esc(tf.name)} ngầm ép giá</span></span>`;log(`${tf.name} ngầm ép giá chuyến buôn.`,'hi')}}
  const toll=Math.round(tr.cost*(0.01+0.02*r.mo+0.04*(r.cross||0))*tollOff());
  const fee=tr.hired?Math.max(0,(val-toll-tr.cost)*0.2):0;
  const got=Math.max(0,Math.round(val-fee-toll));
  if(probe)return {got,val,toll,cost:tr.cost,risk:Math.min(1,risk*(thanHas('detieu')?0.2:1)*(thanHas('thuongthanh')?0.8:1))}; /* d9.12: tools/tradetest.js đo lãi mà không mở hộp */
  const buyable=Object.entries(r.buy);
  /* v6.4.1.7: Thiên hạ đệ nhất tiêu trong họ thì chuyến buôn hiếm khi gặp nạn, Thương Thánh thì bớt một phần */
  if(chance(risk*(thanHas('detieu')?0.2:1)*(thanHas('thuongthanh')?0.8:1))){
    return choicePopup(who,'Đi buôn chuyến','Gặp nạn trên đường về',`Đoàn hàng ${esc(r.n.toLowerCase())} gặp ${tlN.gap.length&&chance(Math.min(0.9,tlN.them/Math.max(0.01,risk)+0.25))?`người của ${esc(tlN.gap[0].n)} chặn đường ở ${esc(PROV[tlN.gap[0].p].n)}`:pick(['cướp núi','bão lớn','quan ải sách nhiễu','dịch bệnh trong đoàn','hải tặc'])}.${helpLine}`,[
      {l:'Liều giữ hàng',r:[{vo:1,eq:0.5},60],y:x=>`Giữ được hàng, thu ${money(got)}.`+fx(x,{money:got,m:2,fame:5}),n:x=>'Mất trắng, người bị thương.'+fx(x,{suc:-R(15,30),hpMax:-R(0,3),tam:-15}),nn:x=>'Mất trắng, suýt mất mạng.'+fx(x,{suc:-R(30,45),hpMax:-R(3,6),tam:-20})},
      {l:'Bỏ bớt hàng giữ mạng',f:x=>`Cứu được một phần, thu ${money(got*0.4)}.`+fx(x,{money:Math.round(got*0.4),tam:-6})}]);
  }
  const opts=[
    {l:`Bán hết, mang tiền về (${money(got)})`,f:x=>`Lãi ${money(got-tr.cost)}.`+fx(x,{money:got,m:R(1,3),tam:got>tr.cost?6:-6,fame:got>tr.cost*1.5?3:0})},
    {l:'Găm hàng chờ giá lên',r:[{eq:1,tri:1},60],y:x=>`Giá lên đúng lúc, thu ${money(got*1.15)}.`+fx(x,{money:Math.round(got*1.15),m:2,tam:8}),n:x=>`Giá rớt, chỉ thu ${money(got*0.8)}.`+fx(x,{money:Math.round(got*0.8),tam:-6})}];
  buyable.forEach(([g,m00])=>{const m0=+(1-(1-m00)*(r.fr||1)*w_damp(g)).toFixed(2);opts.push({l:`Bán xong, mua ${GOODS[g].n.toLowerCase()} giá rẻ (×${m0}) mang về kho`,s:'Hàng về kho, có thể bán ở nhà hoặc chở đi nơi khác',f:x=>{const q=Math.floor(got*0.7/(priceOf(g)*m0));S.kho[g]=(S.kho[g]||0)+q;return `Mang về ${fmt(q)} ${GOODS[g].u} ${GOODS[g].n.toLowerCase()}, cộng ${money(got*0.3)} tiền mặt.`+fx(x,{money:Math.round(got*0.3),m:2})}})});
  opts.push({l:'Biếu quan sở tại để kết giao',f:x=>`Thu ${money(got*0.85)}, quen thêm người có thế lực.`+fx(x,{money:Math.round(got*0.85),fame:8,eq:2,hung:2})});
  choicePopup(who,'Đi buôn chuyến','Hàng về đến nơi',`${c?esc(c.given):'Lái buôn thuê'} đưa ${fmt(tr.qty)} ${GOODS[tr.good].u} ${GOODS[tr.good].n.toLowerCase()} tới ${esc(r.n.toLowerCase())}. Bán được khoảng ${money(got)}. Vốn ${money(tr.cost)}, đã trừ lộ phí và thuế ải ${money(toll)}${spoil>0.015?`, hàng hao hụt ${Math.round(spoil*100)}%`:''}${fee?`, tiền công lái buôn ${money(fee)}`:''}.${helpLine}`,opts);
}
function sellKho(g,pct){const q=Math.floor((S.kho[g]||0)*pct);if(!q)return;const drop=Math.min(0.6,q*GOODS[g].p/200000);const v=Math.round(q*priceOf(g)*0.95*(1-drop/2));S.kho[g]-=q;S.money+=v;S.mk[g]=Math.max(0.45,mk(g)-drop);log(`Bán ${fmt(q)} ${GOODS[g].u} ${GOODS[g].n.toLowerCase()} ở chợ nhà, thu ${money(v)}.`);render();save()}

/* ================= v5: tính cách, quan hệ, ý muốn riêng, chọn nghề, phỏng vấn ================= */
const subOf=(c,k)=>(c.sub&&c.sub[k]!=null)?c.sub[k]+(k==='ht'&&rule('hieudao')?15:0)+(k==='ht'&&rule('tuquyet')?-10:0):50;
function kin(...a){return ENGX.fn.kin(...a)}
const KIN_N={vc:'vợ chồng',con:'cha mẹ',cha:'con',ae:'anh chị em',chau:'ông bà',ong:'cháu',ho:'người nhà'};
const baseRel=(a,b)=>({vc:30,con:35,cha:35,ae:20,chau:30,ong:30,ho:5})[kin(a,b)];
const relOf=(a,b)=>{ensurePersona(a);return a.rel[b.id]!=null?a.rel[b.id]:baseRel(a,b)};
function addRel(...a){return ENGX.fn.addRel(...a)}
const relWord=v=>v>=75?'Thân thiết':v>=40?'Hòa thuận':v>=10?'Bình thường':v>=-30?'Lạnh nhạt':'Bất hòa';
function siblingRank(c){if(!c.parents.length)return 0;return S.people.filter(p=>p.id!==c.id&&!p.inLaw&&p.g===c.g&&p.parents.some(x=>c.parents.includes(x))&&p.born<c.born).length}
function relMood(...a){return ENGX.fn.relMood(...a)}
function compat(a,b){
  const A=k=>axv(a,k),B=k=>axv(b,k);
  let v=8+(S?(S.on-50)/12:0)+(A('hd')+B('hd')-100)/5-Math.abs(A('tv')-B('tv'))/14+(a.tam+b.tam-100)/12+(A('rong')+B('rong')-100)/9+(A('diem')+B('diem')-100)/9;
  if(A('tv')>=75&&B('tv')>=75)v-=6;
  if(A('thanh')<=25||B('thanh')<=25)v-=3;
  if(A('diem')<=25&&B('diem')<=25)v-=6;
  if(Math.abs(A('ht')-B('ht'))>45&&['con','cha'].includes(kin(a,b)))v-=4;
  if(rule('doanket'))v+=7;if(rule('hoathuan'))v+=3;
  return v;
}
const ACTS={
  vc:{p:['cùng nhau ra chợ phiên','thủ thỉ chuyện nhà đến khuya','cùng chăm mảnh vườn sau nhà','cùng nhau đi lễ chùa'],n:['cãi nhau vì chuyện tiền nong','giận nhau mấy ngày không nói','to tiếng vì chuyện con cái','lục đục vì chuyện bên nội bên ngoại']},
  cha:{p:['{tr} dạy bảo {du}','{tr} và {du} kể chuyện ngày xưa cho nhau nghe','{tr} và {du} cùng làm việc nhà','{tr} khen {du}'],n:['{tr} mắng {du} vì lười','{du} cãi lại {tr}','{tr} và {du} bất đồng chuyện tương lai','{du} giận {tr}, bỏ cơm']}, /* d.1.5.57: câu có hướng, không gán cho cả cặp */
  ae:{p:['rủ nhau đi câu cá','giúp nhau việc nặng','cùng bày trò nghịch','tâm sự chuyện riêng'],n:['tranh phần với nhau','ganh tị nhau','đánh nhau một trận','nói xấu nhau với người ngoài']},
  ong:{p:['{tr} kể chuyện cổ tích cho {du} nghe','{tr} dúi quà cho {du}','{du} đấm lưng cho {tr}'],n:['{du} làm {tr} phật ý','{tr} trách {du}']},
  ho:{p:['chuyện trò hợp ý','giúp nhau một việc','cùng uống chén trà'],n:['nói xấu sau lưng nhau','va chạm chuyện nhỏ','xích mích vì việc bếp núc']}};
function interactTick(){
  const fam=home().filter(p=>age(p)>=6);if(fam.length<2)return;
  const n=Math.min(4,1+Math.floor(fam.length/5));
  for(let i=0;i<n;i++){if(!chance(0.55))continue;
    const a=pick(fam);const cand=fam.filter(p=>p.id!==a.id&&(p.hh===a.hh||kin(a,p)!=='ho'));if(!cand.length)continue;const b=pick(cand);
    ensurePersona(a);ensurePersona(b);
    let k=kin(a,b);if(k==='con')k='cha';if(k==='chau')k='ong';
    const d=Math.round(compat(a,b)/5+R(-4,4));
    addRel(a,b,d);
    if(d>=3&&k==='cha'){const par=a.parents.includes(b.id)?b:a;const kid=par===a?b:a;if(age(kid)<18){const best=STATS.filter(([x])=>x!=='suc').sort((x,y)=>par[y[0]]-par[x[0]])[0][0];addStat(kid,best,0.4)}}
    if(Math.abs(d)>=4||chance(0.15)){const t=pick(ACTS[k][d>=0?'p':'n']);
      if(t.includes('{')){const tr=a.born<=b.born?a:b,du=tr===a?b:a;log(t.replace('{tr}',nameOf(tr)).replace('{du}',nameOf(du))+'.',d<0?'hi':'')}else log(`${nameOf(a)} và ${nameOf(b)} ${t}.`,d<0?'hi':'')}
    const r=relOf(a,b);
    if(r<=-50&&!(a.flags.cfT>S.t)&&head()&&!isHead(a)&&!isHead(b)){a.flags.cfT=S.t+24;enqueue('conflict',S.head,{a:a.id,b:b.id})}
  }
}
/* ý muốn riêng */
function wishOf(c){
  ensurePersona(c);
  if(c.wish!==undefined&&c.wishT>S.t-12)return c.wish;
  c.wishT=S.t;
  if(subOf(c,'cc')<25&&chance(0.6)||has(c,'luoi')&&chance(0.4)){c.wish='none';return c.wish}
  const pj=S.people.filter(p=>c.parents.includes(p.id)).map(p=>p.job);
  const bias={tieunhi:subOf(c,'tv')/4+subOf(c,'hd')/6,hangrong:subOf(c,'hd')/5,su:subOf(c,'tv')/6,y:subOf(c,'cc')/6,nghe:(subOf(c,'tiet')<40||subOf(c,'hd')>65)?12:0,
    tieu:subOf(c,'dl')/5+subOf(c,'gan')/6,tieuphu:subOf(c,'dl')/5,ngu:subOf(c,'dl')/6,nong:subOf(c,'cc')/4,tho:subOf(c,'cc')/5,tho_ren:subOf(c,'cc')/5+subOf(c,'gan')/12,khuanvac:0,chan:subOf(c,'cc')/6,hau:subOf(c,'ht')/5};
  c.wish=wishPick(c);return c.wish;
}
function thoughts(c){
  ensurePersona(c);const out=[];const a=age(c);if(c.dead!=null||!inClan(c))return out;
  const w=a>=16?wishOf(c):null;
  if(a>=16&&w==='none'&&c.job==='none')out.push('Chưa muốn đi làm, chỉ thích ở nhà.');
  else if(a>=16&&w&&w!=='none'&&c.job!==w&&!['quan','vua','chu','quan_ngu','huu'].includes(c.job))out.push(`Muốn được làm ${JOBS[w].n.toLowerCase()}.`);
  if(a>=16&&c.job!=='chu'&&Object.keys(BIZ).some(t=>canOwn(c,t))&&subOf(c,'tv')>=50)out.push('Muốn tự ra làm chủ.');
  if(a>=19&&!married(c)&&a<35)out.push(subOf(c,'hd')>=50?'Mong sớm lập gia thất.':'Chưa nghĩ tới chuyện vợ chồng.');
  if(married(c)&&a<45){const w=kidWish(c);out.push(w>=70?(kidsOf(c).length?'Muốn có thêm con.':'Mong có con lắm.'):w>=55?'Cũng muốn có con.':kidsOf(c).length>=3?'Đông con rồi, không muốn sinh thêm.':'Chưa muốn có con lúc này.')}
  if(a>=18&&!clanKeeps(c)&&inMain(c)&&c.purse<mmn(1))out.push((c.anbam||0)>4?'Ngại ngửa tay xin gia tộc mãi.':'Túi riêng sắp cạn.');
  if(c.job==='noi'&&(c.tri>=70||axv(c,'tv')>=65))out.push('Không cam lòng chỉ quanh quẩn bếp núc.');
  if(c.brk){const p=BRK100[c.brk.k].find(x=>x.id===c.brk.id);if(p)out.push(`Đang dốc sức: ${p.l.toLowerCase()}.`)}
  if(c.focusUntil&&c.focusUntil>S.t){const p=prefFocus(c);if(p!==c.focus)out.push(`Thật lòng muốn ${FOCUS[p].n.toLowerCase()} hơn.`)}
  if(a>=16&&c.tri>=55&&subOf(c,'tv')>=55&&!c.exam&&c.degree<3&&!(c.flags.noExam>S.t)&&c.job!=='quan')out.push('Ấp ủ chuyện thi cử đỗ đạt.');
  if(c.away&&c.away.type==='army')out.push('Nhớ nhà.');
  if(S.money<0)out.push('Lo vì nhà nợ nần.');
  if(c.tam<30)out.push('Chán nản, buồn bực.');
  const fam=alive().filter(p=>p.id!==c.id&&c.rel&&c.rel[p.id]!=null);
  const love=fam.filter(p=>relOf(c,p)>=75).sort((x,y)=>relOf(c,y)-relOf(c,x))[0];if(love)out.push(`Rất quý ${esc(love.given)}.`);
  const hate=fam.filter(p=>relOf(c,p)<=-30).sort((x,y)=>relOf(c,x)-relOf(c,y))[0];if(hate)out.push(`Không ưa ${esc(hate.given)}.`);
  const h=head();if(h&&h.id!==c.id&&relOf(c,h)<0)out.push('Bất mãn với gia chủ.');
  c.habits.filter(isVice).forEach(k=>{const L=vlv(c,k);if(L>=25)out.push({bac:L>=60?'Đầu óc chỉ nghĩ tới chiếu bạc, thua thì muốn gỡ.':'Thèm vài ván bạc.',ruou:L>=60?'Không có rượu thì bứt rứt.':'Thèm chén rượu.',thanlau:'',thanhlau:'Lòng để ở chốn lầu hồng.',xahoa:'Muốn sắm thứ gì đó cho người ta trầm trồ.',trom:'Thấy của người khác là ngứa tay.',donhau:'Ai nói gì trái tai là muốn đánh.'}[k]||'')});
  if(!out.length)out.push(sayOf(c));
  return out;
}
function wishTick(){
  if(S.queue.some(q=>q.kind==='ask'))return;
  const cands=home().filter(c=>age(c)>=16&&inClan(c)&&!isHead(c)&&isCtrl(c));
  for(const c of cands){ensurePersona(c);const dl0=subOf(c,'dl');const bump=(married(c)&&!c.inLaw&&c.hh===mainHH())?(dl0>=80?3:dl0>=70?1.6:dl0<=40?0.5:1):1; /* v6.7.0: tự lập cao thì hay muốn ra riêng */if(!chance(0.012*bump))continue;const a=age(c);const F=c.flags;
    const T=[];
    if(c.job!=='chu'&&!['quan','vua','quan_ngu'].includes(c.job)&&(subOf(c,'tv')>=55||subOf(c,'dl')>=65)&&Object.keys(BIZ).some(t=>canOwn(c,t)&&bizFree(t)))T.push('biz');
    if(!married(c)&&a>=19&&a<=32&&subOf(c,'hd')>=40)T.push('marry');
    if(a<=30&&c.tri>=75&&subOf(c,'tv')>=60&&!c.exam&&c.degree<3&&!(c.flags.noExam>S.t)&&!(OFFJ.includes(c.job)||!!c.seat)&&alive().filter(p=>p.exam&&inClan(p)).length<4)T.push('exam'); /* v6.6.0: chặt hơn: trí từ 75, tham vọng từ 60, tuổi tới 30, không quá bốn người cùng thi */
    if(c.g==='nam'&&a>=16&&a<=30&&c.vo>=60&&subOf(c,'tv')>=50&&!c.vexam&&!c.exam&&!['quan','quan_ngu','vua'].includes(c.job)&&!(c.flags.noVoExam>S.t)&&alive().filter(p=>p.vexam&&inClan(p)).length<3)T.push('vexam'); /* v6.6.0: có người muốn thi võ cử */
    const w=wishOf(c);if(w&&w!=='none'&&w!==c.job&&meets(c,w)&&subOf(c,'dl')>=50&&c.tam<50&&a<45&&!['quan','vua','chu','quan_ngu','huu'].includes(c.job)&&(c.job!=='noi'||c.tri>=70||axv(c,'tv')>=65))T.push('job');
    if(married(c)&&!c.inLaw&&((c.gen||1)>=2||subOf(c,'dl')>=80)&&a>=24&&subOf(c,'dl')>=62&&c.hh===mainHH())T.push('moveout');
    if(c.g==='nam'&&a<=30&&c.vo>=55&&subOf(c,'tv')>=55&&(S.war||S.recruit>S.t)&&['none','nong','khuanvac','tieuphu','hangrong'].includes(c.job))T.push('army');
    const t=T.filter(x=>!(F['ask_'+x]>S.t));if(!t.length)continue;
    const k=pick(t);F['ask_'+k]=S.t+30;enqueue('ask',c.id,{t:k});return;
  }
}
/* v6.3: tâm tư xếp hàng lâu có thể đã hết hợp thời (đã cưới, đã nhập ngũ...) */
function askStale(c,t){
  if(t==='marry')return married(c)||!!(c.spouse&&P(c.spouse)&&P(c.spouse).dead==null);
  if(t==='biz')return c.job==='chu'||['quan','vua','quan_ngu'].includes(c.job)||!Object.keys(BIZ).some(x=>canOwn(c,x));
  if(t==='exam')return !!c.exam||c.degree>=3||(OFFJ.includes(c.job)||!!c.seat);
  if(t==='vexam')return !!c.vexam||['quan','quan_ngu','vua'].includes(c.job);
  if(t==='job')return !c.wish||c.wish===c.job||['quan','vua','chu','quan_ngu','huu'].includes(c.job);
  if(t==='moveout')return !married(c)||c.hh!==mainHH();
  if(t==='army')return c.job==='quan_ngu'||!!c.away;
  return false}
const bizFree=t=>S.biz.filter(b=>b.type===t).length<1+Math.floor(alive().filter(p=>inClan(p)).length/25); /* v6.6.0: mỗi loại cơ sở có mức bão hòa theo quy mô nhà */
function askPopup(c,t){
  if(askStale(c,t)){setTimeout(nextPopup,0);return}
  const h=head();const ht=subOf(c,'ht'),dl=subOf(c,'dl');
  const B=t==='biz'?Object.keys(BIZ).filter(x=>canOwn(c,x)&&bizFree(x)).sort((x,y)=>BIZ[x].lv[0][1]-BIZ[y].lv[0][1])[0]:null;
  if(t==='biz'&&!B){setTimeout(nextPopup,0);return}
  const L0=B?BIZ[B].lv[0]:null;
  const T={biz:[`Muốn tự ra làm chủ`,`"Con làm thuê cho người ta đã lâu, nay muốn tự mở ${L0?L0[0].toLowerCase():''}. Xin gia chủ cho phép và giúp vốn ${L0?money(L0[1]):''}."`],
    marry:['Muốn lập gia thất',`"Con cũng đến tuổi rồi, xin gia chủ tìm cho con một mối."`],
    exam:['Muốn đi thi',`"Con muốn ghi danh khoa cử, thử sức một phen."`],
    vexam:['Muốn thi võ cử',`"Con luyện võ đã lâu, xin cho con ghi danh thi võ cử."`],
    job:['Muốn đổi nghề',`"Nghề này không hợp với con. Con muốn đi làm ${JOBS[c.wish]?JOBS[c.wish].n.toLowerCase():''}."`],
    moveout:['Muốn ra ở riêng',`"Vợ chồng con muốn dựng nhà riêng, tự lo liệu."`],
    army:['Muốn tòng quân',`"Đất nước có biến, con muốn ra trận lập công."`]}[t];
  const ob=obey(c);
  const refuse=()=>{
    if(ob>=60||(ht>=60&&ob>=45))return 'Vâng lời, không nhắc lại nữa.'+fx(c,{tam:-4});
    let r='';if(h)addRel(c,h,-15);
    if((dl>=72&&ht<40&&chance(0.4))||(ob<25&&chance(0.5))){
      if(t==='biz'&&L0&&S.money>=L0[1]*0.5){S.money-=Math.round(L0[1]*0.5);const id=newBranch(c,1,Math.max(0,c.purse));c.purse=0;c.hh=id;const sp=spouseOf(c);if(sp&&inClan(sp))sp.hh=id;kidsOf(c).filter(k=>inClan(k)&&age(k)<16).forEach(k=>k.hh=id);
        const bz={id:'b'+S.t+R(100,999),type:B,lv:0,staff:[],owner:c.id,own:id};S.biz.push(bz);becomeChu(c,bz);log(`${nameOf(c)} không nghe lời, tự ra riêng mở ${L0[0].toLowerCase()}, vay họ hàng nửa vốn.`,'hi');return 'Không nghe lời, tự ra riêng làm chủ!'+fx(c,{tam:5})}
      if(t==='marry'){mkSpouse(c,true);return 'Không đợi gia chủ, tự tìm được người rồi dắt về ra mắt.'+fx(c,{tam:8,fame:-3})}
      if(t==='exam'){register(c);return 'Vẫn lén ghi danh đi thi.'+fx(c,{tam:2})}
      if(t==='vexam'){registerVo(c);return 'Vẫn lén ghi danh thi võ cử.'+fx(c,{tam:2})}
      if(t==='army'){enlist(c,false);return 'Bỏ nhà đi tòng quân.'}
    }
    return 'Buồn bực, giận gia chủ.'+fx(c,{tam:-10});
  };
  const ok={biz:{l:`Đồng ý, gia tộc bỏ vốn (${L0?money(L0[1]):''})`,c:()=>L0&&S.money>=L0[1],f:c=>{openBiz(c,B);if(h)addRel(c,h,10);return 'Mừng rỡ cảm tạ.'+fx(c,{tam:12})}},
    marry:{l:'Mời bà mối',f:c=>{setTimeout(()=>matchmaker(c),0);if(h)addRel(c,h,5);return 'Gia chủ nhận lời lo liệu.'}},
    exam:{l:'Cho đi thi',f:c=>{register(c);if(h)addRel(c,h,8);return 'Hăm hở sửa soạn bút nghiên.'+fx(c,{tam:8})}},
    vexam:{l:'Cho ghi danh',f:c=>{registerVo(c);if(h)addRel(c,h,8);return 'Hăm hở mài gươm luyện cung.'+fx(c,{tam:8})}},
    job:{l:'Cho đổi nghề',f:c=>{setTimeout(()=>interviewPopup(c,c.wish,1),0);if(h)addRel(c,h,6);return 'Đi xin việc mới.'}},
    moveout:{l:'Cho ra ở riêng',f:c=>{setTimeout(()=>moveOutPopup(c),0);return 'Gia chủ gật đầu.'}},
    army:{l:'Cho đi',f:c=>{enlist(c,false);return 'Khoác áo lính lên đường.'+fx(c,{tam:4})}}}[t];
  choicePopup(c,'Tâm tư',T[0],T[1],[ok,{l:'Không cho',s:`${obeyWord(ob)}. `+(ob>=60?'Chắc sẽ nghe lời':ob<25||dl>=72?'Có thể tự ý làm':'Sẽ buồn bực'),f:c=>refuse()}]);
}
function conflictPopup(it){
  const a=P(it.a),b=P(it.b),h=head();if(!a||!b||!inClan(a)||!inClan(b)||!h)return setTimeout(nextPopup,0);
  const k=KIN_N[kin(a,b)];
  choicePopup(h,'Gia sự',`${a.given} và ${b.given} bất hòa`,`${esc(nameOf(a))}, ${persWord(a)}, và ${esc(nameOf(b))}, ${persWord(b)}, là ${k}, mâu thuẫn ngày càng sâu. Người trong nhà xì xào.`,[
    {l:'Gọi cả hai ra hòa giải',r:[{eq:0.7,khau:0.6},45],y:x=>{addRel(a,b,35);S.on=clamp(S.on+3,0,100);return 'Hai người bắt tay làm hòa.'},n:x=>{addRel(a,b,-5);return 'Hòa giải không thành, còn giận thêm.'}},
    {l:'Phân xử nghiêm, bắt nhận lỗi',f:x=>{const lo=subOf(a,'ht')<subOf(b,'ht')?a:b;addRel(a,b,15);addStat(lo,'tam',-10);S.on=clamp(S.on+4,0,100);return `${esc(lo.given)} bị bắt nhận lỗi, ấm ức nhưng phải nghe.`}},
    {l:'Mặc kệ',f:x=>{addRel(a,b,-5);S.on=clamp(S.on-3,0,100);return 'Chuyện trong nhà cứ âm ỉ.'}}]);
}
/* chọn nghề: 3 lựa chọn */
const EMPLOYER={tieunhi:'chưởng quỹ tửu lâu',hangrong:'bà trùm chợ phiên',su:'thầy đồ trường làng',y:'lang y hiệu thuốc',nghe:'ông bầu gánh hát',tieu:'tiêu đầu tiêu cục',tho:'ông thợ cả trong phường',khuanvac:'cai phu bến sông',tieuphu:'thợ săn đầu nguồn',hau:'quản gia nhà viên ngoại',ngu:'chủ thuyền chài',chan:'chủ trại chăn nuôi'};
function jobChoice(...a){return ENGX.fn.jobChoice(...a)}
function pathJob(c,p){let L=PATHS[p].jobs.filter(id=>meets(c,id)&&id!==c.job);const F=L.filter(id=>jobFit(c,id));if(F.length)L=F;if(!L.length)return null;
  return L.map(id=>[id,c[JOBS[id].st]+(c.pre[id]||0)*0.4+R(0,12)]).sort((a,b)=>b[1]-a[1])[0][0]}
function pathPopup(c){
  const opts=Object.keys(PATHS).map(p=>{const id=pathJob(c,p);return id?{l:`${PATHS[p].n}: ${JOBS[id].lv[0].n}`,s:`${PATHS[p].d} · ${SN[JOBS[id].st]} ${Math.floor(c[JOBS[id].st])}`,go:()=>{const w=wishOf(c);let mot=w===id?1:w==='none'?-2:-1;
    if(mot<0&&subOf(c,'ht')<40){const h=head();if(h&&h.id!==c.id)addRel(c,h,-8);addStat(c,'tam',-6)}
    interviewPopup(c,id,mot)}}:null}).filter(Boolean);
  opts.push({l:c.job&&!['none','huu'].includes(c.job)?'Thôi, không đổi nghề nữa':'Thôi, để sau',go:()=>closeModal()});
  choicePopup(c,'Gia chủ định nghề','Văn, võ hay thương?',`Gia chủ chọn đường cho ${esc(c.given)}.`,opts);
}
function interviewPopup(c,id,mot){
  const J=JOBS[id];
  if(id==='nong'||id==='noi'){setJob(c,id);log(`${nameOf(c)} bắt đầu làm ${J.lv[0].n.toLowerCase()}.`);return infoPopup(c,'Nghề nghiệp',`Làm ${J.n.toLowerCase()}`,`${esc(c.given)} bắt đầu làm ${J.lv[0].n.toLowerCase()} ở nhà.`)}
  const st=J.st;let diff=48+(J.req?6:0)-(mot>0?8:0)+(mot===-2?15:mot<0?4:0)-(mot>0&&rule('tuquyet')?6:0)-Math.min(15,(c.pre[id]||0)*0.3);
  const pt=protect();if(['thulai','nhadich'].includes(id)&&pt>=1)diff-=Math.min(20,pt*5);
  const ap=[{l:'Thật thà kể mình làm được gì',sp:{[st]:0.6,eq:0.4}},{l:'Khéo ăn nói, lấy lòng',sp:{eq:0.4,khau:0.6,mi:0.2}},{l:'Xin làm thử cho xem tay nghề',sp:{[st]:1}}];
  const boss=EMPLOYER[id]||'người tuyển';
  choicePopup(c,'Xin việc',`Xin làm ${J.lv[0].n.toLowerCase()}`,`${esc(c.given)} đến gặp ${boss}. ${startLv(c,id)>0?`Năng lực và kinh nghiệm sẵn có đủ để vào thẳng bậc ${esc(J.lv[startLv(c,id)].n.toLowerCase())}.`:'Qua thì được nhận, gây ấn tượng tốt có thể vào bậc cao hơn.'} Trượt thì năm sau thử lại.`,
    ap.map(o=>({l:o.l,r:[o.sp,diff],y:x=>hired(c,id,chance(0.2)?2:chance(0.45)?1:0),yy:x=>hired(c,id,2),n:x=>{c.flags.jobRetry=S.t+12;log(`${nameOf(c)} xin làm ${J.lv[0].n.toLowerCase()} mà không được nhận.`,'hi');return 'Bị từ chối. Năm sau thử lại.'+fx(c,{tam:-6})}})).concat([{l:c.job&&!['none','huu'].includes(c.job)?'Thôi, không đổi nghề nữa':'Thôi, không xin nữa',go:()=>closeModal()}]));
}
function hired(c,id,up){
  const J=JOBS[id];const base=startLv(c,id);setJob(c,id);const lv=Math.min(J.lv.length-1,base+(up>0?1:0));
  if(lv>0){c.lv=lv;const q=J.lv[lv].req||{};if(q.m)c.m=Math.max(c.m,Math.round(q.m*0.85))}
  if(lv>0&&LAQUAN(c))achieve(c,`được nhận thẳng làm ${J.lv[lv].n.toLowerCase()}`);
  log(`${nameOf(c)} được nhận làm ${J.lv[c.lv].n.toLowerCase()}.`,'gd');
  if(base>0)return `Nhờ năng lực sẵn có, được nhận làm ${J.lv[c.lv].n.toLowerCase()} với tiền công cao hơn.`+fx(c,{tam:12});
  return lv>0?`Gây ấn tượng mạnh, được nhận thẳng làm ${J.lv[c.lv].n.toLowerCase()}!`+fx(c,{tam:12}):`Được nhận làm ${J.lv[0].n.toLowerCase()}.`+fx(c,{tam:8});
}
function personaTick(){alive().forEach(ensurePersona);interactTick();wishTick()}

const SAY={siengnang:'Còn sức thì còn làm.',luoi:'Việc hôm nay cứ để mai tính.',tamvong:'Phải làm nên chuyện lớn.',anphan:'Có bát cơm no là đủ.',hieuthao:'Cha mẹ còn thì chưa đi xa.',ngonghich:'Việc của con, con tự quyết.',
  hoadong:'Nhà phải đông vui mới là nhà.',codoc:'Để ta yên một mình.',tulap:'Không cần ai giúp.',duadam:'Có người nhà lo rồi.',ganda:'Sợ gì mà không làm.',nhutnhat:'Thôi, chẳng dám đâu.',
  thatthat:'Có sao nói vậy.',gianxao:'Thật thà thì chỉ thiệt thân.',rongluong:'Giúp được ai thì giúp.',ichky:'Phần mình trước đã.',diemtinh:'Việc gì cũng nên nghĩ kỹ.',nongtinh:'Đừng chọc giận ta.',
  tietche:'Cái gì cũng vừa phải thôi.',buongtha:'Đời người ngắn ngủi, vui được thì vui.',kiendinh:'Đã quyết thì không đổi.',nhunhuoc:'Ai bảo sao nghe vậy.',khokhao:'Người ta nói thì chắc là thật.',muuluoc:'Đi một nước phải nhìn ba nước.'};
function sayOf(c){const L=axLabels(c);return L.length?SAY[L[0]]||'Ngày qua ngày.':'Ngày qua ngày, chẳng có gì đặc biệt.'}
function persWord(c){const L=axLabels(c);return L.length?L.slice(0,2).map(t=>TRAITS[t].n.toLowerCase()).join(', '):'tính tình bình thường'}
/* ================= v6.0: tên, tính cách động, năng lực phụ, tật xấu, kỳ ngộ hiếm, xem trước hệ quả ================= */
const {MMID,MGIV,FMID,FGIV,RNAME,POEMS,ORIGINS,AXES,SKILLS,JOBX,SCHOOLX,FOCUSX,LIFEX,VICES}=window.D;
const AXK=AXES.map(a=>a[0]);
const AXN=Object.fromEntries(AXES.map(a=>[a[0],a[1]]));
const SKN=Object.fromEntries(SKILLS);

/* ---------- tên ---------- */
function avoidNames(){
  const s=new Set();
  S.people.forEach(p=>{if(p.inLaw)return;if(p.dead!=null&&S.t-p.dead>600)return;s.add(p.given);const w=String(p.given).split(' ');s.add(w[w.length-1])});
  return s;
}
/* v6.7.0-d7.4: sổ NPC thật (S.np): có tên duy nhất, tuổi tăng theo năm, có thể mất; ký ức riêng (np.mm) dùng cùng memP với người trong nhà */
function npTaken(...a){return ENGX.fn.npTaken(...a)}
function npNew(o){o=o||{};S.np=S.np||{n:0,l:{}};const g=o.g||'nam';let nm=o.n,i=0;if(!nm){do{nm=pick(SURN)+' '+mkGiven(g)}while(npTaken(nm)&&++i<40)}else if(npTaken(nm)){nm=nm+' '+(S.np.n+2)}
  const id='n'+(++S.np.n);const n={id,n:nm,g,born:S.t-12*(o.age!=null?o.age:40),role:o.role||'quan',f:o.f||null,ok:1,t:S.t,mm:[]};S.np.l[id]=n;return n}
const npGet=id=>(S.np&&S.np.l&&S.np.l[id])||null;
const npAge=n=>Math.floor((S.t-n.born)/12);
/* hoàng tộc, thế gia là NPC có hồ sơ khi nhà đã gặp: tạo theo yêu cầu, sống chết theo nguồn */
function npFam(...a){return ENGX.fn.npFam(...a)}
function npHouse(...a){return ENGX.fn.npHouse(...a)}
/* d9.12.65 (chủ dự án 24/11, "làm cả ba": NPC có ở đúng nơi không, quan thu thuế có thật trên quan trường không, họ NPC có thật không):
   placeOf: nơi người đang đứng (ghế quan, doanh trại, hoặc tỉnh nhà); houseFor: danh gia thật gần nơi ấy hợp bậc NPC; localOfficer: người đang ngồi ghế thật ở tỉnh nhà (S.off) làm NPC; officerDepose: cách chức người ấy ở ghế thật. */
function placeOf(c){return (c&&c.pst&&c.pst.p)||(c&&c.away&&c.away.p)||homeP()}
function houseFor(...a){return ENGX.fn.houseFor(...a)}
const houseSur=id=>{const d=HOUSE_DEF.find(x=>x.id===id);return d?d.sur:''};
function localSeat(id,p){p=p||homeP();if(!p||!DX.seatKeys)return null;const key=DX.seatKeys(id).find(k=>{const w=seatWh(k);return w&&w.p===p});return key?{key,st:offState(key)}:null}
function localOfficer(id,p){const L=localSeat(id,p);if(!L||L.st.vac||L.st.holder)return null;return {key:L.key,st:L.st,np:holderNp(L.st)}}
/* d.1.5.47 (chủ dự án 27/11: "quan trường biến động không lớn … chèn ép, tranh chấp còn ít"): mỗi năm quan NPC bị hặc, bị phe khác chen ghế hoặc bị điều đi; người nhà làm quan bị chèn ép bằng chuyện có người giữ ghế thật */
function officeChurn(){if(DRY||!S.off)return;muaYear();const vn=window.BN_VQ?window.BN_VQ.vua():null;const d=vn?{loan:vn.loan}:(S.dyn||{}),k=vn?vn.k:(d.k||{}); /* vua của nước nhà đang ở */
  const mine=alive().filter(c=>inClan(c)&&(c.job==='quan'||c.job==='quan_ngu')&&c.seat);
  const myP=new Set(mine.map(c=>(seatWh(c.seat)||{}).p).filter(Boolean));const news=[];let n=0;
  for(const key of shuf(Object.keys(S.off))){if(n>=6)break;const st=S.off[key];if(!st||st.vac||st.holder||st.pham)continue;const T=seatTm(key);if(!T)continue; /* d.1.5.57: ghế của người trong cốt truyện không bị đấu đá thường chạm tới */
    const kem=(st.liem||50)<35,yeu=(st.ab||60)<39+(T.r||0)*9,ngo=(k.nghi||0)>=55&&(T.r||0)>=5;
    const wk=seatWh(key),mat=window.BN_CD&&wk?0.6+window.BN_CD.soi(wk.p)*0.7:1; /* d.1.5.52: nơi tai mắt gắt thì ghế đổi nhiều hơn */
    if(!chance((0.02+(kem?0.05:0)+(yeu?0.03:0)+(ngo?0.04:0)+((d.loan||0)>=50?0.02:0))*mat))continue;n++;
    const cu=st.n,x=Math.random();let tin;
    if(kem&&x<0.65||ngo&&x<0.4){const why=ngo&&!kem?'bị vua nghi kỵ':'bị hặc tham nhũng';const lo={st,np:st.np&&npGet(st.np)};officerDepose(lo,why);delete st.np;tin=`${cu} ${why}, mất chức ${seatName(key)}`}
    else if(x<0.8){const phe=shuf(FACK.filter(f=>f!==st.f))[0];const moi=mkHolder(T);moi.f=phe;Object.keys(st).forEach(z=>delete st[z]);Object.assign(st,moi,{vac:false,since:S.t});tin=`phe ${FAC[phe]?FAC[phe].n:'khác'} đẩy ${cu} khỏi ${seatName(key)}, đưa ${st.n} vào thay`}
    else{officerDepose({st},'bị điều đi trấn xa');delete st.np;tin=`${cu} bị điều đi xa, ghế ${seatName(key)} bỏ trống`}
    const w=seatWh(key);if(w&&PROV[w.p]&&PROV[w.p].nat===homeNat()&&(w.p===homeP()||myP.has(w.p)||(T.r||0)>=7&&mine.length))news.push(tin)} /* d.1.5.59: chỉ tin ghế ở nơi nhà ở, nơi người nhà làm quan, hoặc đại thần nước mình khi nhà có người làm quan */
  news.slice(0,3).forEach(t=>log(`Quan trường: ${t}.`));
  for(const c of mine){if((c.flags.qsT||-1e9)>S.t-24||c.away&&c.job!=='quan_ngu')continue;const T=seatTm(c.seat)||{r:0};
    if(!chance(0.2+((T.r||0)>=4?0.06:0)+((c.liem||50)>=70?0.04:0)+((k.nghi||0)>=55?0.04:0)+(inKinh(c)?0.12:0)))continue;const w=seatWh(c.seat); /* d.1.5.52: kinh đô tranh chấp gay gắt nhất */
    /* cùng tỉnh chưa có đồng liêu nào được tạo thì tạo dần */
    if(w){let them=0;for(const tid of shuf(Object.keys(OFFICES))){if(them>=3)break;const T3=OFFICES[tid];if(!!T3.mil!==!!T.mil||T3.tag==='y'||(T3.r||0)<(T.r||0)-1||(T3.r||0)>(T.r||0)+2)continue;const k3=DX.seatKeys(tid).find(z=>{const q=seatWh(z);return q&&q.p===w.p&&z!==c.seat});if(k3){offState(k3);them++}}}
    const L=Object.keys(S.off).filter(z=>{const s2=S.off[z],T2=seatTm(z),w2=seatWh(z);return s2&&!s2.vac&&!s2.holder&&!s2.pham&&T2&&!!T2.mil===!!T.mil&&w&&w2&&w2.p===w.p&&(T2.r||0)>=(T.r||0)-1});
    if(!L.length)continue;const z=pick(L);c.flags.qsT=S.t;enqueue('ev',c.id,{ev:pick((T.r||0)>=2?['qs_do_loi','qs_tranh_cong','qs_ep_phe']:['qs_do_loi','qs_tranh_cong']),data:{qk:z,qn:S.off[z].n}})}}
function officerDepose(lo,why){if(!lo||!lo.st)return;lo.st.vac=true;lo.st.vacT=S.t;lo.st.why=why||'bị cách chức';if(lo.np)lo.np.cond='vừa bị cách chức'}
/* d9.12.67: NPC làm quan nhỏ ngồi vào ghế thật (S.off) còn trống ở tỉnh mình; chết hoặc bị thay thì nhả ghế */
function npTakeSeat(...a){return ENGX.fn.npTakeSeat(...a)}
function npFreeSeat(...a){return ENGX.fn.npFreeSeat(...a)}
function npSeatLost(...a){return ENGX.fn.npSeatLost(...a)}
function npSync(...a){return ENGX.fn.npSync(...a)}
function npYear(...a){return ENGX.fn.npYear(...a)}
/* v6.7.0-d7.5: không cấm tên nào; chỉ ưu tiên tên chưa có người trong nhà hoặc hoàng tộc dùng (hết lượt thử thì vẫn dùng tên trùng) */
function usedGivens(){const u=new Set();if(S&&S.people)S.people.forEach(p=>u.add(p.given));const f=S&&S.dyn&&S.dyn.fam;if(f){[f.hau].concat(f.thai||[],f.phi||[],f.tu||[],f.cong||[],f.vuong||[],f.qc||[]).forEach(p=>{if(p&&p.n)u.add(String(p.n).replace(/^(Hoàng tử|Hoàng tôn|Thân vương|Công chúa|Phạm|Nguyễn)s+/,''))});}return u}
function mkGiven(...a){return ENGX.fn.mkGiven(...a)}
/* tên con cháu trong họ: tránh trùng người thân, con trai theo chữ lót của đời nếu gia tộc chọn */
function clanGiven(g,gen){
  let mid=null;
  if(g==='nam'&&S&&S.poem!=null&&POEMS[S.poem]&&gen>=2){const w=POEMS[S.poem].w;mid=w[(gen-2)%w.length]}
  return mkGiven(g,{mid,avoid:avoidNames()});
}
/* người ngoài: vùng biên có họ tên riêng */
function outsiderName(g,reg){
  reg=reg||(S&&S.region)||'trung';const RN=RNAME[reg];
  if(RN&&chance(reg==='dong'?0.5:0.55)){
    const sur=pick(RN.s);const list=g==='nam'?RN.m:RN.f;
    return {surname:sur,given:list?pick(list):mkGiven(g)};
  }
  return {surname:pick(SURN),given:mkGiven(g)};
}
const fullOutsider=(g,reg)=>{const n=outsiderName(g||(chance(0.6)?'nam':'nữ'),reg);return n.surname+' '+n.given};

/* ---------- tính cách: 11 trục ---------- */
const plast=a=>a<6?1:a<12?0.85:a<18?0.6:a<30?0.35:a<50?0.2:0.1;
const axv=(c,k)=>(c.sub&&c.sub[k]!=null)?c.sub[k]:50;
const skv=(c,k)=>(c.sk&&c.sk[k]!=null)?c.sk[k]:30;
function axLabels(c){
  const out=[];if(!c||!c.sub)return out;
  for(const [k,,,,hi,lo] of AXES){const v=c.sub[k];if(v==null)continue;if(v>=75)out.push(hi);else if(v<=25)out.push(lo)}
  if(c.tri!=null&&c.tri<35&&axv(c,'thanh')>=60&&c.born!=null&&S&&S.t-c.born>=120)out.push('khokhao');
  if(c.tri>=70&&skv(c,'muu')>=60)out.push('muuluoc');
  return out;
}
function harmonize(s){
  if(s.tv>=70&&s.yc<45)s.yc=45;
  if(s.yc<=25&&s.tv>60)s.tv=60;
  if(s.tiet<=25&&s.cc>70)s.cc=70;
  if(s.gan<=25&&s.tv>70)s.tv=70;
  if(s.dl>=75&&s.ht>80)s.ht=80;
  if(s.diem>=75&&s.gan<20)s.gan=20;
}
/* tính cách cũ (v5) quy ra trục mới */
const PC_MAP={tram:{diem:15,hd:-5},hoat:{hd:10},cuong:{thanh:15,diem:-5},khon:{thanh:-8},langman:{tiet:-10},thucte:{cc:5},cochap:{yc:12},nhumi:{gan:-10,diem:8},
  hieuthang:{diem:-12,tv:5},phongtung:{tiet:-15},cantrong:{gan:-10,tiet:8},mongmo:{cc:-5},kieu:{rong:-10,hd:-5},khiem:{rong:10},dasau:{diem:-8},haosang:{rong:20}};
const TRAIT_AX={thamlam:{rong:-15,thanh:-10},hoangphi:{tiet:-15},tietkiem:{tiet:10,rong:-5},nhanhau:{rong:20,thanh:5},danghi:{hd:-10},xauxa:{hd:-6},lacquan:{diem:5}};
function ensurePersona(c){
  if(c.sub&&c.sub.yc!=null&&c.rel&&c.sk&&c.nat)return;
  c.rel=c.rel||{};
  const par=S.people.filter(p=>c.parents.includes(p.id)&&p.sub&&p.sub.yc!=null);
  const s=c.sub=c.sub||{};
  AXK.forEach(k=>{if(s[k]!=null)return;let v=Math.round((R(8,92)+R(8,92))/2);
    if(par.length)v=Math.round(v*0.55+par.reduce((a,p)=>a+p.sub[k],0)/par.length*0.45);s[k]=v});
  if(c.pc&&PC_MAP[c.pc]){for(const k in PC_MAP[c.pc])s[k]=clamp(s[k]+PC_MAP[c.pc][k],0,100);delete c.pc}
  // đặc tính tính cách cũ chuyển thành trục
  (c.traits||[]).slice().forEach(t=>{const T=TRAITS[t];if(T&&T.ax){c.traits=c.traits.filter(x=>x!==t);setLabel(c,t,true)}});
  if(c.tg){['nongtinh'].forEach(t=>{if(c.tg[t]){if(c.tg[t]>=1&&chance(0.7))s.diem=Math.min(s.diem,R(10,25));delete c.tg[t]}})}
  for(const t in TRAIT_AX)if((c.traits||[]).includes(t))for(const k in TRAIT_AX[t])s[k]=clamp(s[k]+TRAIT_AX[t][k],0,100);
  harmonize(s);
  if(!c.nat)c.nat=Object.assign({},s);
  if(!c.sk){const a=c.born!=null?age(c):18;
    if(a<10)c.sk={muu:R(0,6),khau:R(0,6),ql:R(0,4),ky:R(0,6)};
    else c.sk={muu:clamp(Math.round((c.tri||40)*0.45+R(-10,10)),0,90),khau:clamp(Math.round((c.eq||40)*0.4+(c.mi||40)*0.15+R(-8,8)),0,90),
      ql:clamp(Math.round(((c.tri||40)+(c.eq||40))*0.2+R(-8,8)),0,90),ky:clamp(Math.round((c.vo||40)*0.2+(c.suc||60)*0.1+R(0,15)),0,90)};
    if(['tho','tho_ren','y','nghe','chan'].includes(c.job))c.sk.ky=clamp(c.sk.ky+Math.round(c.m*0.3),0,100);
    if(['tieunhi','hangrong','hau','su'].includes(c.job))c.sk.khau=clamp(c.sk.khau+Math.round(c.m*0.25),0,100);
    if(c.job==='quan')c.sk.muu=clamp(c.sk.muu+15,0,100);
    if(c.job==='chu'||c.job==='noi')c.sk.ql=clamp(c.sk.ql+15,0,100)}
  // tật xấu cũ chưa có mức độ
  c.habits.forEach(h=>{if(HABITS[h]&&HABITS[h].vice){c.vlv=c.vlv||{};if(c.vlv[h]==null)c.vlv[h]=40;c.vt=c.vt||{};if(c.vt[h]==null)c.vt[h]=S.t}});
}
/* đặt một nhãn tính cách (dùng khi kỳ ngộ thêm/bớt đặc tính kiểu cũ) */
function setLabel(c,t,on){
  const row=AXES.find(a=>a[4]===t||a[5]===t);if(!row)return false;
  const k=row[0];const hi=row[4]===t;c.sub=c.sub||{};const v=c.sub[k]!=null?c.sub[k]:50;
  if(on)c.sub[k]=hi?Math.max(v,R(78,88)):Math.min(v,R(12,22));
  else c.sub[k]=hi?Math.min(v,R(55,65)):Math.max(v,R(35,45));
  return true;
}
/* đẩy trục tính cách; trả về đoạn báo nếu nhãn thay đổi */
function shiftAx(c,d,mult){
  if(!c||!d)return '';ensurePersona(c);
  const before=axLabels(c);const k0=mult??(0.45+plast(age(c))*0.9);
  for(const k in d){if(c.sub[k]==null||!d[k])continue;c.sub[k]=clamp(c.sub[k]+d[k]*k0,0,100)}
  harmonize(c.sub);
  const after=axLabels(c);
  const gained=after.filter(t=>!before.includes(t)),lost=before.filter(t=>!after.includes(t));
  if(!gained.length&&!lost.length)return '';
  if(DRY)return '';
  /* d.1.5.112 (save họ Quách: Cảnh Liệt mất rồi lại được "gan dạ" trong cùng tháng): trong cùng tháng đổi ngược lại thì xóa dòng trước, không ghi dòng mới */
  const huyLog=s=>{const m=strip(s),t=dateStr(S.t);const i=S.log.findIndex(l=>l.t===t&&l.m===m);if(i<0)return false;S.log.splice(i,1);return true};
  gained.forEach(t=>{if(!huyLog(`${nameOf(c)} không còn ${TRAITS[t].n.toLowerCase()} như trước.`))log(`${nameOf(c)} trở nên ${TRAITS[t].n.toLowerCase()}.`,TRAITS[t].c==='r'?'hi':'gd')});
  lost.forEach(t=>{if(!huyLog(`${nameOf(c)} trở nên ${TRAITS[t].n.toLowerCase()}.`))log(`${nameOf(c)} không còn ${TRAITS[t].n.toLowerCase()} như trước.`)});
  return `<span class="fx">${gained.map(t=>`<span class="${TRAITS[t].c==='r'?'down':'up'}">Tính cách: ${TRAITS[t].n}</span>`).join('')}${lost.map(t=>`<span class="purple">Hết ${TRAITS[t].n.toLowerCase()}</span>`).join('')}</span>`;
}
/* lựa chọn tự kéo tính cách theo chữ trong nhãn (chỉ khi kỳ ngộ không ghi rõ ax) */
const AXKW=[
  [/lừa|gian|lén|ăn bớt|bớt xén|hối lộ|lo lót|đút lót|giả mạo|gian lận|chiếm|cướp|ăn cắp|trộm|mua đề|nói dối|giấu/i,{thanh:-3}],
  [/thật thà|nói thật|trả lại|khai thật|thẳng thắn|từ chối hối lộ|không nhận/i,{thanh:3}],
  [/cứu|giúp|cho vay|quyên|bố thí|chia|tặng|nhường|thương tình|cưu mang|nuôi/i,{rong:2.5}],
  [/mặc kệ|làm ngơ|bỏ đi|đuổi|không cho|giữ lấy|bỏ mặc/i,{rong:-2}],
  [/liều|xông|đánh|thách|đấu|chống|đối đầu|tử chiến|mạo hiểm|truy|lao vào|nhảy xuống/i,{gan:2.5}],
  [/bỏ chạy|trốn|né|tránh|nhịn|lùi|chịu thua|cúi đầu|van xin/i,{gan:-2}],
  [/uống|đánh bạc|chơi thử|hưởng lạc|ăn chơi|linh đình|vung tiền|xa hoa|thanh lâu|lầu xanh/i,{tiet:-2.5}],
  [/tiết kiệm|dành dụm|vừa phải|từ chối|kiêng|cai|thề/i,{tiet:2}],
  [/học|luyện|chăm|khổ luyện|cày|làm thêm|rèn/i,{cc:1.5}],
  [/nghỉ|lười|bỏ bê|ngủ/i,{cc:-1.5}],
  [/mắng|quát|nổi giận|trả thù|báo thù|đánh cho/i,{diem:-2}],
  [/bình tĩnh|nhẫn|hòa giải|khuyên|nói chuyện|thương lượng|kiên nhẫn/i,{diem:2}],
  [/vâng lời|nghe lời|theo ý cha|theo ý mẹ|phụng dưỡng|hiếu/i,{ht:2}],
  [/cãi|bất chấp|tự ý|bỏ nhà/i,{ht:-2,dl:1.5}],
  [/tự làm|tự lo|tự mình|một mình/i,{dl:2}],
  [/nhờ|cầu cứu|xin gia chủ|xin người nhà/i,{dl:-1.5}],
  [/thề độc|quyết|kiên trì|đến cùng|không bỏ cuộc/i,{yc:2}],
  [/bỏ cuộc|thôi|buông/i,{yc:-1}],
  [/lên kinh|tranh|giành|làm lớn|dấn thân|việc lớn|ứng cử|thể hiện/i,{tv:2}],
  [/an phận|yên ổn|cho qua|vừa đủ/i,{tv:-1.5}]];
function autoAx(...a){return ENGX.fn.autoAx(...a)}

/* ---------- năng lực phụ ---------- */
function addSk(...a){return ENGX.fn.addSk(...a)}

/* ---------- mỗi năm: tính cách trôi theo môi trường, năng lực lớn theo việc ---------- */
const RULEX={nghiem:{ht:1,tiet:1},hoathuan:{hd:1,diem:.5},tuquyet:{dl:1},hieudao:{ht:1},trongthuong:{tv:.5},thanhliem:{thanh:1},cambac:{tiet:1},hieuhoc:{yc:.5},nghia:{rong:1},tietkiem:{tiet:.5,rong:-.3},thuongvo:{gan:.5},doanket:{hd:.5,rong:.5},dichton:{}};
const VICEX={bac:{thanh:-1,tiet:-1.5,yc:-.5},ruou:{diem:-1,cc:-1,tiet:-1},thanhlau:{tiet:-1.5},xahoa:{tiet:-1.5,rong:.5},trom:{thanh:-2,tiet:-.5},donhau:{diem:-2},tuthien:{rong:2},chay:{diem:1,tiet:1},dacsu:{yc:.5}};
function driftYear(c,a){
  ensurePersona(c);const d={};
  const add=(o,m)=>{if(o)for(const x in o)d[x]=(d[x]||0)+o[x]*(m||1)};
  if(a>=16&&!c.away){const J=JOBX[c.job];if(J)add(J.ax)}
  if(c.away&&c.away.type==='army')add(JOBX.quan_ngu.ax);
  if(a>=6&&a<18&&c.school!=='nha')add((SCHOOLX[c.school]||{}).ax);
  if(a>=6)add((FOCUSX[c.focus]||{}).ax);
  const h=HH(c.hh);if(h)add(LIFEX[h.life]);
  c.habits.forEach(x=>add(VICEX[x],HABITS[x]&&HABITS[x].vice?0.5+(c.vlv&&c.vlv[x]||40)/80:1));
  // cha mẹ và gia chủ nhào nặn đứa trẻ
  if(a<18){const ps=S.people.filter(p=>c.parents.includes(p.id)&&inClan(p)&&p.sub&&!p.away);const hd=head();if(hd&&hd.id!==c.id&&!ps.includes(hd)&&hd.sub)ps.push(hd);
    ps.forEach(p=>{const w=0.07*(0.6+relOf(c,p)/120)*(p.id===S.head?1.15:1);AXK.forEach(x=>{d[x]=(d[x]||0)+(p.sub[x]-c.sub[x])*w})})}
  // chỉ số nhào nặn tính cách
  if(a>=8){if(c.tri<35)add({thanh:1.2});if(c.tri>=80)add({tv:.6});if(c.vo>=70)add({gan:.6});if(c.eq>=70)add({hd:.5,diem:.5});if(c.eq<30)add({diem:-.6});
    if(c.tam<25)add({hd:-1,diem:-.6,tiet:-.5});if(c.tam>=80)add({hd:.5});if(S.money<0)add({rong:-.5});}
  S.rules.forEach(r=>add(RULEX[r]));
  // bản tính kéo về
  AXK.forEach(x=>{d[x]=(d[x]||0)+((c.nat?c.nat[x]:50)-c.sub[x])*0.09});
  shiftAx(c,d,plast(a));
  // năng lực phụ
  const g={};const addg=(o,m)=>{if(o)for(const x in o)g[x]=(g[x]||0)+o[x]*(m||1)};
  if(a>=16&&!c.away){const J=JOBX[c.job];if(J)addg(J.sk);const q=qlYear(c);if(q)addSk(c,'ql',q)}
  /* v6.4.1.2: trẻ 10 đến 17 tuổi học cách quản việc từ cha mẹ, ông bà cùng nhà (tới khoảng 70% quản trị của người giỏi nhất) */
  if(a>=10&&a<18){const up=p=>c.parents.includes(p.id)||c.parents.some(id=>{const q=P(id);return q&&q.parents.includes(p.id)});
    const best=S.people.reduce((m,p)=>p.dead==null&&up(p)&&inClan(p)&&p.hh===c.hh&&!p.away?Math.max(m,qlOf(p)):m,0);const tg=best*0.7;if(tg>qlOf(c))addSk(c,'ql',(tg-qlOf(c))*0.18)}
  if(a>=6&&a<18&&c.school!=='nha')addg((SCHOOLX[c.school]||{}).sk);
  if(a>=6)addg((FOCUSX[c.focus]||{}).sk);
  if(a>=10)addg({muu:c.tri/220,khau:c.eq/240});
  const f=(0.55+plast(a)*0.6)*(0.7+axv(c,'cc')/170)*(0.85+c.tam/400);
  for(const x in g)if(g[x])addSk(c,x,g[x]*f*Math.max(0.05,1-(c.sk[x]||0)/110));
}

/* ---------- thói quen, tật xấu ---------- */
const isVice=k=>!!(HABITS[k]&&HABITS[k].vice);
const vlv=(c,k)=>(c.vlv&&c.vlv[k])||0;
const viceOf=c=>c.habits.filter(isVice).sort((a,b)=>vlv(c,b)-vlv(c,a));
function addHabit(...a){return ENGX.fn.addHabit(...a)}
/* v6.7.0-d1: nhà túng thiếu thì bỏ các thói quen tốt tốn tiền; tật xấu thì vẫn giữ */
function habitBroke(){alive().forEach(p=>{if(!inClan(p))return;
    const gh=p.habits.filter(h=>HABITS[h]&&!isVice(h)&&HABITS[h].cost>0);if(!gh.length)return;
    const hh=HH(p.hh);let poor;
    if(p.hh===mainHH()&&clanKeeps(p))poor=S.money<=0;
    else if(p.hh===mainHH())poor=(p.purse||0)<=HABITS[gh[0]].cost*2;
    else poor=hh?(hh.money<=0&&(p.purse||0)<=HABITS[gh[0]].cost*2):false;
    if(poor&&chance(0.3)){const k=pick(gh);dropHabit(p,k);if(!DRY)log(`${nameOf(p)} túng thiếu nên đành bỏ ${HABITS[k].n.toLowerCase()}.`,'hi')}})}
function dropHabit(c,k){c.habits=c.habits.filter(h=>h!==k);if(c.vlv)delete c.vlv[k];if(c.vt)delete c.vt[k];if(c.vnat)delete c.vnat[k]}
/* bớt tật xấu: đã thành bản tính thì chỉ bớt được một phần */
function cutVice(c,k,v){if(!c.habits.includes(k))return 0;if(!isVice(k)){dropHabit(c,k);return 100}
  const nat=c.vnat&&c.vnat[k];const d=Math.round(v*(nat?0.45:1)*(0.7+axv(c,'yc')/170));c.vlv[k]=vlv(c,k)-d;
  if(c.vlv[k]<=0){dropHabit(c,k);if(!DRY)log(`${nameOf(c)} đã bỏ hẳn được ${HABITS[k].n.toLowerCase()}.`,'gd')}return d}
/* v6.3.5: ai có quyền khuyên can, ai có quyền đánh phạt: không đảo lộn vai vế trong nhà.
   Gia chủ mắc tật thì chỉ trưởng bối hoặc vợ chồng khuyên can; người danh vọng cao thì chỉ trưởng bối hoặc gia chủ khuyên can;
   người thường thì trưởng bối hoặc gia chủ xử, nhưng gia chủ không đánh phạt người lớn tuổi hơn mình hay bậc trên mình. */
const elderOf=(p,c)=>{const k=kin(c,p);return k==='con'||k==='chau'||(k==='ho'&&age(p)-age(c)>=15)};
function viceActors(...a){return ENGX.fn.viceActors(...a)}
function canPunish(by,c){
  if(isHead(c)||(c.fame||0)>=FAME_SELF[2][0])return false;
  if(elderOf(by,c))return true;
  return isHead(by)&&!elderOf(c,by)&&age(c)<40&&age(c)<=age(by)+5}
function viceBy(...a){return ENGX.fn.viceBy(...a)}
/* người đủ tư cách được báo khi người nhà nhiễm tật */
function viceAlert(...a){return ENGX.fn.viceAlert(...a)}
const VWORK={bac:.3,ruou:.25,thanhlau:.1,xahoa:.05,donhau:.12,trom:.05};
function viceWork(...a){return ENGX.fn.viceWork(...a)}
function viceTick(...a){return ENGX.fn.viceTick(...a)}
const VTXT={bac:'chiếu bạc',ruou:'men rượu',thanhlau:'chốn lầu xanh',xahoa:'thói vung tiền',trom:'thói tắt mắt',donhau:'thói gây gổ'};
function vicePopup(...a){return ENGX.fn.vicePopup(...a)}

/* ---------- kỳ ngộ: phân loại và độ hiếm ---------- */
const KY_IDS=new Set(['tui_bac','dao_si_xem_tuong','chua_co','giac_mo_to','nguoi_la_tro','cuu_nguoi_duoi_nuoc','tre_than_dong','tre_ky_vat','vua_ban_bien','tu_thien_qua_ngot','ke_lua_dao','tin_don_ky','do_co','sach_hiem',
  't_bi_kip','tp_nhan_sam','tp_an_si','ng_ngoc_trai','nong_giong_chiem','nong_khoai_tay','nong_duoc_lieu','jh_bi_kip','hk_mon_phai','hau_chuoc_than','ng_vao_cung','buon_hang_hiem','y_chieumo','tuoc_ky_ngo']);
/* bảo vật, cơ duyên có một không hai: cả gia tộc trăm năm mới gặp một lần */
const KY_CLAN=new Set(['t_bi_kip','jh_bi_kip','tp_an_si','t_g_tho_dia','t_n_hu_vang','vv_vo_binh_khi','vv_suc_linh_chi','vv_tri_tang_kinh','vv_vo_tham_tham','tre_than_dong','vua_ban_bien','ng_ngoc_trai','tp_nhan_sam']);
function classifyEvents(){
  EVENTS.forEach(e=>{
    if(e.ky==null)e.ky=!!(KY_IDS.has(e.id)||/^vv_|^t_[gcnq]_/.test(e.id)||e.k==='Mở đầu cốt truyện'||e.k==='Kỳ ngộ'||e.k==='Kỳ ngộ hiếm'||e.k==='Kỳ ngộ cực hiếm');
    if(e.u==null)e.u=(KY_CLAN.has(e.id)||e.k==='Mở đầu cốt truyện')?'clan':e.ky?'person':null;
    if(e.u==='clan'&&!e.cyc)e.cyc=e.k==='Mở đầu cốt truyện'?[80,200]:[100,300];
    if(e.id==='tuoc_ky_ngo'){e.u='world';e.cyc=[100,1000]}
  });
}
function kyOk(e,c){
  if(e.u==='clan'||e.u==='world')return !((S.kyT&&S.kyT[e.id])>S.t);
  if(e.u==='person')return !c.seen[e.id];
  return true;
}
function kyMark(e){if((e.u==='clan'||e.u==='world')&&e.cyc){S.kyT=S.kyT||{};S.kyT[e.id]=S.t+12*R(e.cyc[0],e.cyc[1])}}

/* ---------- xem trước hệ quả: chạy thử trên bản sao rồi bỏ ---------- */
let DRY=false;
function dryRun(fn){
  const real=S,st=window.setTimeout;let out=null;
  try{DRY=true;S=structuredClone(real);window.setTimeout=()=>0;out=fn()}catch(e){out=null}
  finally{S=real;DRY=false;window.setTimeout=st}
  return out;
}
function fxNames(html){
  const o={};if(!html)return o;
  const re=/<span class="(up|down|purple)">([^<]*)<\/span>/g;let m;
  while((m=re.exec(html))){let n=m[2].replace(/\s*[+−-]?[\d.,]+.*$/,'').replace(/\s*[+−-]$/,'').trim();if(!n)continue;
    if(/^Tính cách|^Hết /.test(n))continue;n=n.replace(/^Chức: .*/,'Chức vụ').replace(/^Đặc tính: .*/,'Đặc tính mới').replace(/^Thói quen: .*/,'Thói quen mới').replace(/^Bỏ được: .*/,'Bỏ thói quen');
    const s=m[1]==='down'?-1:1;o[n]=(o[n]||0)+s}
  return o;
}
function sumTxt(o){const e=Object.entries(o);if(!e.length)return '';return e.slice(0,5).map(([n,v])=>`${n}${v>0?'▲':v<0?'▼':'↕'}`).join(' ')}
/* trả về chuỗi tóm tắt cho lựa chọn thứ i của kỳ ngộ: thành / bại hoặc kết quả chắc chắn */
/* v6.4.1.1 (admin): điểm lợi hại của lựa chọn thứ i (không gieo): chạy thử trên bản sao, cộng số mục tăng trừ số mục giảm */
function previewScore(evId,cid,data,i){
  const ev=EVMAP[evId];if(!ev)return null;let tot=0,n=0;
  for(let k=0;k<2;k++){const r=dryRun(()=>{const c=P(cid);if(!c)return null;const d=structuredClone(data||{});
    const opts=(typeof ev.o==='function'?ev.o(c,d):ev.o).filter(o=>{try{return !o.c||o.c(c,d)}catch(e){return false}});
    const o=opts[i];if(!o||o.go||!o.f)return null;return o.f(c,d)});
    if(r==null)continue;n++;const m=fxNames(r);for(const x in m)tot+=m[x]}
  return n?tot/n:null}
function previewOpt(evId,cid,data,i){
  const ev=EVMAP[evId];if(!ev)return null;
  const run=w=>dryRun(()=>{const c=P(cid);if(!c)return null;const d=structuredClone(data||{});
    const opts=(typeof ev.o==='function'?ev.o(c,d):ev.o).filter(o=>{try{return !o.c||o.c(c,d)}catch(e){return false}});
    const o=opts[i];if(!o||o.go)return null;const f=o[w];if(!f)return null;return f(c,d)});
  const agg=w=>{const o={};let ok=false;for(let k=0;k<2;k++){const r=run(w);if(r==null)continue;ok=true;const n=fxNames(r);for(const x in n)o[x]=(o[x]||0)+Math.sign(n[x])}return ok?sumTxt(o)||'không đổi gì đáng kể':null};
  const ev0=(typeof ev.o==='function'?null:ev.o);
  const y=agg('y');if(y!=null)return {y,n:agg('n')};
  const f=agg('f');return f!=null?{f}:null;
}
/* ================= v6.1: công quỹ, quỹ hộ, tiền riêng · chi phái · chức trong tộc · đột phá 100 · mừng thọ · truyền nghề ================= */
const {CLANOFF,TOLV,GOP,THO,BRK100}=window.D;
/* v6.4.1.7: con đường riêng cho mốc 120 và mốc 140, mỗi chỉ số hai con đường ở mỗi mốc */
(function(){const G0={
  tri:{120:[['ngo','Bế môn ba năm, tự ngộ điều sách không dạy','Ngồi một chỗ mà nghĩ cho tới cùng',{tri:1,yc:0.6}],['bien','Đi khắp các thư viện lớn, tranh biện với bậc túc nho','Lấy người khác làm đá mài',{tri:0.8,khau:0.6},16]],
       140:[['truoc','Soạn một bộ sách cho đời sau','Viết ra điều chưa ai viết',{tri:1,cc:0.6}],['thien','Đêm đêm xem thiên văn, suy lẽ trời đất','Hỏi trời mà tự trả lời',{tri:1,diem:0.6}]]},
  vo:{120:[['dau','Tìm cao thủ khắp nơi thách đấu','Thắng thua đều học được',{vo:1,gan:0.6},12],['nhap','Vào núi sâu một mình luyện công','Lấy núi rừng làm thầy',{vo:1,yc:0.6}]],
      140:[['vo','Quên hết chiêu thức đã học','Không chiêu thắng có chiêu',{vo:1,diem:0.6}],['sinh','Đối mặt với cái chết một lần','Qua lằn ranh sống chết mới thấy đạo',{vo:0.9,gan:0.8}]]},
  suc:{120:[['khi','Luyện khí, điều tức mỗi ngày','Thở theo trời đất',{suc:1,tiet:0.6}],['han','Tắm suối lạnh mùa đông, phơi nắng mùa hè','Rèn thân như rèn sắt',{suc:1,yc:0.5}]],
       140:[['coc','Tịch cốc trăm ngày','Bỏ bớt cái thường để giữ cái gốc',{suc:1,tiet:0.8}],['duong','Tìm phương dưỡng sinh thất truyền','Thuốc quý, thầy hiếm',{suc:0.9,tri:0.4},20]]},
  mi:{120:[['dan','Học một môn nghệ thuật đến chỗ tinh vi','Nghệ cao thì người đẹp',{mi:1,cc:0.5}],['le','Học lễ nghi chốn cung đình','Cốt cách quý phái',{mi:0.9,eq:0.4},12]],
      140:[['tam','Tu tâm, bỏ cái đẹp bề ngoài','Cái đẹp từ bên trong mới bền',{mi:0.9,diem:0.7}],['danh','Nổi danh khắp kinh thành một phen','Để cả thiên hạ nhìn mình',{mi:1,khau:0.5},20]]},
  eq:{120:[['hoa','Đứng ra hòa giải những mối thù lớn','Hiểu cả hai bên',{eq:1,rong:0.6}],['du','Đi khắp nơi kết giao đủ hạng người','Biết người thì biết mình',{eq:1,hd:0.6},12]],
      140:[['lang','Lắng nghe mà không phán xét','Người tri kỷ của muôn người',{eq:1,diem:0.7}],['thau','Thấu lòng người như đọc sách','Không ai giấu được gì',{eq:1,tri:0.5}]]}};
  for(const k in G0){const L=BRK100[k];if(!L||!L.length)continue;const g=L[0].gain;for(const t in G0[k])G0[k][t].forEach(([id,l,d,sp,cost])=>{const pid='g'+t+'_'+id;if(!L.some(p=>p.id===pid))L.push({id:pid,l,d,mo:t==='120'?[14,24]:[18,30],sp,gain:g,gate:+t,cost:cost||0})})}})();
/* v6.4.1.5: mỗi chỉ số thêm một con đường cho trẻ dưới 16 tuổi và một con đường cho người từ 60 tuổi */
(function(){const A={
  tri:[['tre_hoi','Đọc hết tủ sách trong nhà, hỏi người lớn từng chữ','Trẻ con học bằng tò mò',{tri:1,cc:0.4}],['gia_chiem','Ngồi chiêm nghiệm cả đời, viết lại điều mình biết','Già rồi mới thấu',{tri:1,diem:0.5}]],
  vo:[['tre_vo','Theo người lớn tập võ mỗi sớm','Tập từ gốc, chưa vội cầu nhanh',{vo:1,cc:0.5}],['gia_vo','Đúc kết võ học, luyện dưỡng sinh','Sức yếu đi, công phu sâu thêm',{vo:0.8,diem:0.6}]],
  suc:[['tre_suc','Chạy nhảy, leo đồi, tắm sông','Trẻ khỏe nhờ chơi',{suc:1,gan:0.3}],['gia_suc','Dưỡng sinh, ăn uống điều độ','Giữ gìn hơn là gắng sức',{suc:1,tiet:0.6}]],
  mi:[['tre_mi','Học đàn hát, lễ nghi trong nhà','Cốt cách từ nhỏ',{mi:1,hd:0.4}],['gia_mi','Giữ phong thái người xưa','Tuổi già cũng có cái đẹp riêng',{mi:0.8,diem:0.6}]],
  eq:[['tre_eq','Chơi với trẻ trong xóm, học cách cư xử','Học người từ chuyện nhỏ',{eq:1,hd:0.5}],['gia_eq','Làm người hòa giải trong họ','Hiểu người, người hiểu mình',{eq:1,rong:0.5}]]};
  for(const k in A){const L=BRK100[k];if(!L||!L.length)continue;const g=L[0].gain;const [t,o]=A[k];
    if(!L.some(p=>p.id===t[0]))L.push({id:t[0],l:t[1],d:t[2],mo:[10,18],sp:t[3],gain:g,age:[6,15]});
    if(!L.some(p=>p.id===o[0]))L.push({id:o[0],l:o[1],d:o[2],mo:[10,20],sp:o[3],gain:g,age:[60,120]})}})();

function ensureEcon(st){
  st=st||S;if(!st)return;
  if(st.gop==null||st.gop<0.3)st.gop=0.3; /* d9.6: mức góp tối thiểu 30% */
  st.coff=st.coff||{};st.books=st.books||[];
  /* v6.4.1.1: sách trong save cũ chưa gắn hộ: xếp về hộ hiện tại của người viết, không rõ thì về nhà chính */
  if(st.books.some(b=>!b.hh)){const pp=id=>(st.people||[]).find(p=>p.id===id);const hd=pp(st.head);const mh=hd?hd.hh:'h0';
    st.books.forEach(b=>{if(b.hh)return;const w=pp(b.by);b.hh=w&&st.hh[w.hh]?w.hh:mh})}
  const F=st.farm;if(F.lease==null)F.lease=0;if(F.to==null)F.to=1;
  for(const id in st.hh){const h=st.hh[id];if(h.money==null)h.money=0}
  st.biz.forEach(b=>{if(!b.own)b.own='clan'});
  st.people.forEach(p=>{if(p.purse==null)p.purse=0;if(p.kidW==null)p.kidW=R(40,92);if(p.fert==null)p.fert=chance(0.12)?R(25,55)/100:R(85,115)/100;p.mexp=p.mexp||{};p.capB=p.capB||{}});
}

/* ---------- quỹ ---------- */
const inMain=c=>c.hh===mainHH();
const fundOf=c=>inMain(c)?'clan':c.hh;
const fundGet=f=>f==='clan'||!S.hh[f]?S.money:S.hh[f].money;
function fundAdd(f,v){if(f==='clan'||!S.hh[f])S.money+=v;else S.hh[f].money+=v}
const fundName=f=>f==='clan'||!S.hh[f]?'Công quỹ':'Quỹ '+S.hh[f].name;
const ownPerson=b=>b.own&&b.own.startsWith('p:')?P(b.own.slice(2)):null;
function bizFundAdd(...a){return ENGX.fn.bizFundAdd(...a)}
function bizFundGet(...a){return ENGX.fn.bizFundGet(...a)}
const bizOwnName=b=>{const p=ownPerson(b);if(p)return 'Riêng của '+p.given;return !b.own||b.own==='clan'?'Gia tộc':(S.hh[b.own]?S.hh[b.own].name:'Gia tộc')};
const offOf=c=>Object.keys(CLANOFF).find(k=>S.coff&&S.coff[k]===c.id)||null;
/* ai nuôi người này: gia tộc nuôi trẻ dưới 18, người già, nội trợ, người làm ruộng chung, người giữ chức trong tộc và gia chủ. Còn lại tự lo */
/* v6.3.5: gia tộc chỉ nuôi trẻ chưa đủ 18, gia chủ, và người làm ruộng của tộc. Người lớn thì tự lo bằng việc mình làm;
   không có việc thì cha mẹ (hoặc vợ chồng, con cháu khi đã già) lo; chỉ khi cả nhà thật sự túng thì gia tộc mới đỡ đần. */
function clanKeeps(c){const a=age(c);if(!inMain(c))return false;if(a<18||isHead(c))return true;if(c.job==='nong')return true;return false}
function keepTxt(c){
  if(isHead(c))return ' · chi dùng từ công quỹ';
  if(age(c)<18)return ' · gia tộc nuôi';
  if(c.job==='nong')return ' · ăn theo ruộng của tộc';
  if(earnOf(c,true)>0||c.purse>=mmn(1))return ' · tự lo ăn tiêu';
  const a=age(c);
  if(a>=60)return kidsOf(c).some(k=>inClan(k)&&k.dead==null&&k.hh===c.hh&&age(k)>=18)?' · con cháu phụng dưỡng':' · gia tộc đỡ đần';
  return c.parents.some(id=>{const q=P(id);return q&&inClan(q)&&q.dead==null&&q.hh===c.hh})?' · cha mẹ lo ăn tiêu':spouseOf(c)&&inClan(spouseOf(c))?' · vợ chồng lo ăn tiêu':' · gia tộc đỡ đần'}
/* trả một khoản cho người này: tiền riêng trước (nếu tự lo), thiếu thì quỹ hộ hoặc công quỹ bù */
/* d.1.5.141 (Tin 82: lúc ghi "Tiền", lúc ghi "Công quỹ"): khoản chi ghi đúng tiền ra từ túi nào; tiền riêng không đủ thì công quỹ bù, ghi thành hai dòng */
function ghiVi(c,v,out){const a0=S.money;if(v>0)gain(c,v);else charge(c,-v);const q=Math.round(S.money-a0);FXMN+=S.money-a0;
  if(!inMain(c)&&S.hh[c.hh]){out.push(['Quỹ hộ',v,'$']);return}
  if(v>0){out.push([q?'Công quỹ':'Tiền riêng',v,'$']);return}
  if(q)out.push(['Công quỹ',q,'$']);if(Math.round(v-q))out.push(['Tiền riêng',v-q,'$'])}
function charge(c,v){
  if(!inMain(c)&&S.hh[c.hh]){S.hh[c.hh].money-=v;return}
  if(!clanKeeps(c)){const t=Math.min(Math.max(0,c.purse),v);c.purse-=t;v-=t}
  S.money-=v}
const canPay=(c,v)=>(!inMain(c)&&S.hh[c.hh]?S.hh[c.hh].money:S.money+(clanKeeps(c)?0:Math.max(0,c.purse)))>=v;
/* tiền về tay người này: gia chủ thì vào công quỹ, người ở riêng vào quỹ hộ, còn lại vào tiền riêng */
function gain(c,v){if(isHead(c)||(age(c)<16&&inMain(c)))S.money+=v;else if(!inMain(c)&&S.hh[c.hh])S.hh[c.hh].money+=v;else c.purse+=v}

/* ---------- việc phụ ---------- */
const BUSY=[2,3,6,10];
function sideInc(c,est){const a=age(c);const F=FOCUS[c.focus];if(!F||!F.side||a<12||c.away||c.brk)return 0;
  const s=F.side;const mo=month();if(s.mo&&!s.mo.includes(mo))return 0;
  let v=s.inc*(0.75+(c.suc+c.vo)/400)*(0.85+skv(c,'ky')/300)*(0.6+axv(c,'cc')/125)*(0.75+c.tam/200); /* v6.5.4: nghề phụ tùy cần cù và tâm trạng */
  if(c.job==='nong'&&BUSY.includes(mo))v*=0.3;else if(c.job!=='nong'&&(income(c)>0||['chu','quan','quan_ngu'].includes(c.job)))v*=0.5;
  if(a<16)v*=0.6;
  if(loveNow(c))v*=1.12;
  if(s.vary&&!est)v*=Math.random()*2;
  return Math.round(v)}
function earnOf(c,est){if(!inClan(c))return 0;return income(c)+sideIncome(c)+sideInc(c,est)}
const sideNow=c=>{const F=FOCUS[c.focus];return F&&F.side&&(!F.side.mo||F.side.mo.includes(month()))};

/* ---------- chi tiêu hộ ---------- */
function hhFactor(id){
  const mem=alive().filter(p=>p.hh===id);
  /* v6.4.1.5.1: nội trợ không còn bậc, không còn thông thạo; giỏi quản việc, khéo cư xử thì nhà bớt chi tiêu */
  const noi=mem.filter(p=>p.job==='noi'&&age(p)>=16&&!p.away).reduce((m,p)=>Math.max(m,0.06+skv(p,'ql')/600+Math.max(0,p.eq-50)/1500),0);
  let k=1-Math.min(0.25,noi);
  if(S.rules.includes('tietkiem'))k*=0.9;if(S.rules.includes('hieuhoc'))k*=1.05;if(rule('thuhuong'))k*=1.04;if(rule('vanvo'))k*=1.04;if(rule('thuongvo')||rule('thetap'))k*=1.03;
  if(id===mainHH())k*=1-Math.min(0.12,offV('truongphong')/400);
  return k}
function hhExpenseAt(id,life){const h=S.hh[id];const o=h.life;h.life=life;const e=hhExpense(id).total;h.life=o;return e}
function toIncome(){return 0} /* d8: tô thu theo mùa gặt trong farmMonth; toEst chỉ để hiển thị trung bình */
function toEst(){const F=S.farm;const n=farmArea();if(!n)return 0;return Math.round(n*CROPS.lua.y*0.9*TOLV[F.to==null?1:F.to][1]*mk('lua')/12*(S.disaster?(S.disaster.crop||0.6):1))}

/* ---------- dòng tiền hằng tháng ---------- */
function aidMonth(){if(!window.BNHELP||S.money>=mm(3)||(S.aidT||-1e9)>S.t-12)return;const h=BNHELP.find('aid');if(!h)return;const g=Math.round(6*h.lv*60*MM_THU[mmTier()]);S.money+=g;S.aidT=S.t;BNHELP.use(h,'aid',`gửi ${money(g)} đỡ nhà lúc túng thiếu`)} /* d.1.5.44 */
function econMonth(){
  ensureEcon();
  const main=mainHH();const L={in:{},out:{},t:S.t};const add=(o,k,v)=>{v=Math.round(v);if(v)o[k]=(o[k]||0)+v};
  const m0=S.money;
  const farmV=farmMonth();bizMonth();aidMonth();
  const tp=titlePay(),to=toIncome();
  S.money+=tp+to+farmV;add(L.in,'tuoc',tp);add(L.in,'to',to);add(L.in,'mua',farmV);
  {const u=projUpkeep();if(u>0){S.money-=u;add(L.out,'duan',u)}} /* v6.7.0-d2: duy trì dự án gia nghiệp */
  const hw=S.farm.hired*450;S.money-=hw;add(L.out,'ruong',hw);
  S.biz.forEach(b=>{const pr=S.journey?0:(b.last?b.last.profit:0);const o=P(b.owner);let mg=0;
    if(b.own==='clan'&&o&&inClan(o)&&pr>0){mg=Math.round(pr*((BIZX[b.type]||{}).mgr||0.15));o.purse+=mg;add(L.out,'quanly',mg)}
    bizFundAdd(b,pr-mg);if(b.own==='clan')add(L.in,'kd',pr)});
  for(const c of alive()){if(!inClan(c)||dangDi(c))continue;const e=earnOf(c);if(!e)continue;const f=fundOf(c);
    if(f==='clan'){if(isHead(c)){const kp=Math.round(e*hKeep());S.money+=e-kp;c.purse+=kp;add(L.in,'luong',e-kp)}else{const g=Math.round(e*S.gop);S.money+=g;c.purse+=e-g;add(L.in,'gop',g)}}
    else{const g=Math.round(e*(rule('chigop')?0.1:0.05));S.money+=g;const rest=e-g;const sh=Math.round(rest*Math.max(0.5,S.gop)); /* d9.6 Q14: người ở chi cũng góp quỹ chi (ít nhất một nửa), phần còn lại là tiền riêng */ S.hh[f].money+=sh;c.purse+=rest-sh;add(L.in,'chi',g)}}
  for(const id in S.hh){const h=S.hh[id];const mem=alive().filter(p=>p.hh===id&&inClan(p));
    if(!mem.length){if(h.rent&&!h.sold){const r=Math.round(HOMES[h.home].cost*0.004);const o=P(h.owner);if(o&&o.dead==null&&inClan(o))o.purse+=r;else{S.money+=r;add(L.in,'thue',r)}}continue}
    const k=hhFactor(id);
    if(id===main){const up=homeUp(h.home);S.money-=up;add(L.out,'nha',up);const gn=gnTien(h.home);S.money-=gn;add(L.out,'gianhan',gn);
      if(S.nhaKinhP&&S.loc.p!==S.nhaKinhP.p){const tr=Math.round(HOMES[S.nhaKinhP.cap].upkeep*0.5);S.money-=tr;add(L.out,'nhakinh',tr)}
      /* v6.4.1.5: người ở doanh trại, đi đày, ở đợ không ăn ở nhà; người đi theo quan thì người làm quan nuôi */
      mem.forEach(p=>{if(p.away&&['luuday','odo'].includes(p.away.type))return;const fo=p.away&&p.away.type==='follow'?P(p.away.of):null;
        const s=personalSpend(p);const r=Math.max(0,s.ranh);const vc=Math.min(s.thoi,viceSpend(p)*k);const tot=(s.base+r+s.hoc+s.thoi)*k-vc;
        if(fo&&inClan(fo)&&!isHead(fo)&&fo.dead==null){const sh=selfPay(fo,tot);if(sh)add(L.out,'nuoi',sh)}
        else if(clanKeeps(p)){S.money-=tot;add(L.out,'an',s.base*k);add(L.out,'ranh',r*k);add(L.out,'hoc',s.hoc*k);add(L.out,'thoi',s.thoi*k-vc)}
        else{const sh=selfPay(p,tot);if(sh)add(L.out,'nuoi',sh);const tu=Math.round(tot)-sh;if(tu>0)L.rieng=(L.rieng||0)+tu}
        if(vc>0){const lk=payVice(p,vc);if(lk)add(L.out,'tat',lk)}})}
    else h.money-=hhExpense(id).total}
  for(const k in CLANOFF){const p=offHolder(k);if(!p)continue;const pay=mmn(CLANOFF[k].pay);S.money-=pay;p.purse+=pay;add(L.out,'chuc',pay)}
  if(S.money<0){let got=0;const who=[];alive().filter(p=>inClan(p)&&inMain(p)&&!isHead(p)&&p.purse>mmn(0.5)).forEach(p=>{if(S.money>=0)return;const w=(axv(p,'ht')+axv(p,'rong'))/2+relOf(p,head()||p)/5;if(w<45)return;const v=Math.round(Math.min(p.purse*0.3,-S.money));p.purse-=v;S.money+=v;got+=v;who.push(p.given)});
    if(got){add(L.in,'cuu',got);if((S.cuuT||0)<=S.t){S.cuuT=S.t+6;log(`Công quỹ túng thiếu, ${who.slice(0,3).join(', ')}${who.length>3?' và mấy người nữa':''} góp tiền riêng đỡ đần.`,'gd')}}}
  L.net=S.money-m0;S.flow=L;S.lastNet=L.net-farmV;S.lastFarm=farmV;
}
/* tật xấu chỉ tiêu được bằng tiền riêng; hết tiền thì lén lấy của nhà một ít, còn lại là nợ nần, bứt rứt */
function viceSpend(...a){return ENGX.fn.viceSpend(...a)}
function payVice(p,v){v=Math.round(v);const t=Math.min(Math.max(0,p.purse),v);p.purse-=t;const short=v-t;if(!short)return 0;
  const leak=Math.min(Math.round(short*0.3),mmn(1.5));if(!inMain(p)&&S.hh[p.hh])S.hh[p.hh].money-=leak;else S.money-=leak;
  addStat(p,'tam',-1);if(chance(0.04)&&(p.flags.vleakT||0)<=S.t){p.flags.vleakT=S.t+12;log(`${nameOf(p)} hết tiền riêng, lén lấy tiền nhà để theo thói ${HABITS[viceOf(p)[0]||'bac'].n.toLowerCase()}.`,'hi')}
  return inMain(p)?leak:0}
function selfPay(p,tot){tot=Math.round(tot);const t=Math.min(Math.max(0,p.purse),tot);p.purse-=t;let short=tot-t;
  if(!short){p.anbam=Math.max(0,(p.anbam||0)-0.5);return 0}
  /* thiếu thì lần lượt: vợ chồng; người chưa có việc thì cha mẹ, đã già thì con cháu; cuối cùng mới đến gia tộc */
  const take=(q,fr)=>{if(!q||q.id===p.id||short<=0||!inClan(q)||q.dead!=null||q.hh!==p.hh)return;const t2=Math.min(Math.max(0,q.purse)*(fr||1),short);q.purse-=t2;short-=t2};
  take(spouseOf(p),0.8);
  const working=earnOf(p,true)>0,a=age(p);
  if(short>0&&!working){
    if(a<60)p.parents.forEach(id=>take(P(id),0.6));
    else kidsOf(p).filter(k=>age(k)>=18).forEach(k=>take(k,0.5))}
  if(short>0){S.money-=short;if(a<60)p.anbam=Math.min(24,(p.anbam||0)+1)}
  return short}
/* ước tính một tháng cho trang Cơ ngơi (không đổi gì) */
function econEst(){
  const main=mainHH();const L={in:{},out:{}};const add=(o,k,v)=>{v=Math.round(v);if(v)o[k]=(o[k]||0)+v};
  add(L.in,'tuoc',titlePay());add(L.in,'to',toEst());add(L.out,'ruong',S.farm.hired*450);add(L.out,'duan',projUpkeep());{const U=S.usurp;if(U&&U.st>=1)add(L.out,'muu',(U.troops||0)*60000)}
  S.biz.forEach(b=>{if(b.own!=='clan')return;const pr=b.last?b.last.profit:0;add(L.in,'kd',pr);const o=P(b.owner);if(o&&inClan(o)&&pr>0)add(L.out,'quanly',pr*((BIZX[b.type]||{}).mgr||0.15))});
  alive().forEach(c=>{if(!inClan(c))return;const e=earnOf(c,true);if(!e)return;if(fundOf(c)==='clan'){if(isHead(c))add(L.in,'luong',e*(1-hKeep()));else add(L.in,'gop',e*S.gop)}else add(L.in,'chi',e*(rule('chigop')?0.1:0.05))});
  const h=S.hh[main];if(h){add(L.out,'nha',homeUp(h.home));add(L.out,'gianhan',gnTien(h.home));const k=hhFactor(main);
    alive().filter(p=>p.hh===main&&inClan(p)).forEach(p=>{const s=personalSpend(p);const r=Math.max(0,s.ranh);const vc=Math.min(s.thoi,viceSpend(p)*k);if(clanKeeps(p)){add(L.out,'an',s.base*k);add(L.out,'ranh',r*k);add(L.out,'hoc',s.hoc*k);add(L.out,'thoi',s.thoi*k-vc)}else{const tot=(s.base+r+s.hoc+s.thoi)*k-vc;if(p.purse<tot*2)add(L.out,'nuoi',Math.max(0,tot-Math.max(0,p.purse)/2))}})}
  for(const k in CLANOFF){if(offHolder(k))add(L.out,'chuc',mmn(CLANOFF[k].pay))}
  return L}
const FLOWN={tat:'Người nghiện lén lấy tiền nhà',cuu:'Người nhà góp lúc túng thiếu',tuoc:'Bổng tước',to:'Tô ruộng phát canh',mua:'Thu hoạch',kd:'Lãi cơ sở của gia tộc',luong:'Lương gia chủ',gop:'Người nhà góp quỹ',chi:'Chi phái góp giỗ chạp',thue:'Cho thuê nhà',
  duan:'Duy trì dự án gia nghiệp',gianhan:'Lương gia nhân',nhakinh:'Trông nom nhà ở kinh',muu:'Nuôi quân cho mưu đại sự',ruong:'Thuê người làm ruộng',quanly:'Lương người trông cơ sở',nha:'Bảo dưỡng nhà chính',an:'Nuôi ăn ở',ranh:'Nuôi thời gian rảnh',hoc:'Học phí',thoi:'Nuôi thói quen, sở thích',nuoi:'Bù cho người không đủ tiền tự lo',chuc:'Lương chức trong tộc'};

/* ---------- chức trong tộc ---------- */
function offHolder(k){const id=S.coff&&S.coff[k];if(!id)return null;const p=P(id);
  if(!p||p.dead!=null||!inClan(p)||!inMain(p)||isHead(p)||age(p)<16){S.coff[k]=null;if(p&&p.dead==null&&!DRY)log(`${nameOf(p)} thôi giữ chức ${CLANOFF[k].n.toLowerCase()} trong tộc.`);return null}
  return p.away&&p.away.type!=='trade'?null:p}
function offV(k){if(!S.coff)return 0;const id=S.coff[k];const p=id?P(id):null;if(!p||p.dead!=null||p.away)return 0;const [s,v]=CLANOFF[k].need;return Math.max(0,(s==='ql'?skv(p,'ql'):p[s])-v+10)}
const offOk=(p,k)=>{const [s,v]=CLANOFF[k].need;return inClan(p)&&inMain(p)&&!isHead(p)&&age(p)>=18&&!p.away&&(s==='ql'?skv(p,'ql'):p[s])>=v};
const clanFormed=()=>alive().some(p=>(p.gen||1)>=2&&married(p)&&inClan(p));

/* ---------- chi phái ---------- */
function branchName(c){const w=String(c.given||'').split(' ').filter(Boolean);const key=(S.poem!=null&&w.length>1)?w[w.length-1]:(w[0]||'Mới');
  const used=new Set(Object.values(S.hh).map(h=>h.name));let n='Chi '+key;if(used.has(n)&&w.length>1)n='Chi '+w.slice(0,2).join(' ');const sx=['Đông','Tây','Nam','Bắc','Thượng','Hạ','Tiền','Hậu'];let i=0;while(used.has(n)&&i<sx.length)n='Chi '+key+' '+sx[i++];return n} /* v6.7.0: trùng tên thì thêm tên đệm hoặc hướng, không thêm số */
/* d9.6: mức sống chi mới theo danh vọng và của cải THẬT của người lập chi, không lấy theo gia tộc (chủ dự án 22/11), tránh chi tiêu quá cao so với chi */
function chiLife(c,money){const mainL=HH(c.hh)?HH(c.hh).life:1;const sc=Math.max(0,c.fame||0)+(money||0)/1000+(c.purse||0)/1000;let tt=0;TIERS.forEach(([,v],k)=>{if(sc>=v)tt=k});return Math.max(0,Math.min(mainL,Math.floor(tt/2)))}
function newBranch(c,home,money){const id='h'+S.t+R(100,999);S.hh[id]={home,life:chiLife(c,money),name:branchName(c),money:money||0,founder:c.id,since:S.t};return id}
function branchLeader(id){const h=S.hh[id];const f=h&&P(h.founder);if(f&&f.dead==null&&f.hh===id&&inClan(f))return f;return alive().filter(p=>p.hh===id&&inClan(p)&&age(p)>=16).sort((a,b)=>a.born-b.born)[0]||null}
const branches=()=>Object.keys(S.hh).filter(id=>id!==mainHH()&&alive().some(p=>p.hh===id&&inClan(p)));
const vacantHomes=()=>Object.keys(S.hh).filter(id=>{const h=S.hh[id];return !h.sold&&h.home>0&&!alive().some(p=>p.hh===id)});
function branchTick(){
  const mainH=HH(mainHH());
  branches().forEach(id=>{const h=S.hh[id];const L=branchLeader(id);if(!L)return;const e=hhExpense(id).total;
    if(h.debt&&S.t>=h.debtT&&h.money>h.debt){h.money-=h.debt;S.money+=h.debt;log(`${h.name} trả đủ ${money(h.debt)} nợ công quỹ.`,'gd');h.debt=0}
    else if(h.debt&&S.t>=h.debtT+24){const hd=head();if(hd)addRel(hd,L,-8);log(`${h.name} khất nợ công quỹ mãi chưa trả.`,'hi');h.debtT=S.t+12}
    if(h.money<0&&h.life>0&&chance(0.2)){h.life--;log(`${h.name} túng thiếu, phải sống ${LIFE[h.life][0].toLowerCase()}.`,'hi')}
    else if(h.money<-Math.max(mm(4),e*3)&&!(h.helpT>S.t)&&head()){h.helpT=S.t+24;enqueue('bhelp',L.id,{hh:id})}
    const tiet=axv(L,'tiet');
    if(h.life<4&&chance(0.06)){const e2=hhExpenseAt(id,h.life+1);if(h.money>e2*(tiet>=60?40:24)){h.life++;log(`${h.name} khấm khá, chuyển sang sống ${LIFE[h.life][0].toLowerCase()}.`,'gd')}}
    const nx=HOMES[h.home+1];const cap=Math.min(mainH.home,HOMES.length-2);
    if(nx&&h.home+1<=cap&&h.money>nx.cost+e*12&&chance(0.04)){h.money-=nx.cost;h.home++;cf(nx.fame*0.3,'Chi phái xây nhà');log(`${h.name} tự bỏ tiền xây ${nx.n.toLowerCase()}.`,'gd')}
    if(h.money>mm(30)&&chance(0.01)&&(axv(L,'rong')>=60||axv(L,'ht')>=65)){const g=Math.round(h.money*0.15);h.money-=g;S.money+=g;cf(2,'Chi phái góp công quỹ');const hd=head();if(hd)addRel(hd,L,6);log(`${h.name} gửi về công quỹ ${money(g)}.`,'gd')}
  })}
function branchHelpPopup(L,id){const h=S.hh[id];const need=Math.round(-h.money+mm(2));
  choicePopup(L,'Chi phái',`${h.name} xin giúp đỡ`,`${esc(L.given)} đến gặp gia chủ, mặt mày khắc khổ. ${esc(h.name)} đang nợ ${money(-h.money)}, chủ nợ đã đến tận cửa. "Xin gia tộc dang tay, chúng con không dám quên ơn."`,[
    {l:`Lấy công quỹ trả nợ cho (${money(need)})`,c:()=>S.money>=need,f:()=>{S.money-=need;h.money+=need;const hd=head();if(hd)addRel(L,hd,12);return `${esc(h.name)} qua cơn hoạn nạn, cả chi cảm kích.`+fx(hd||L,{on:3})}},
    {l:'Cho vay, hẹn ba năm trả',c:()=>S.money>=need,f:()=>{S.money-=need;h.money+=need;h.debt=(h.debt||0)+need;h.debtT=S.t+36;return `${esc(L.given)} nhận khoản vay, hứa ba năm sau trả đủ.`}},
    {l:'Từ chối, bảo tự lo liệu',f:()=>{const hd=head();if(hd)addRel(L,hd,-15);return `${esc(L.given)} lặng lẽ ra về, trong lòng oán trách.`+fx(hd||L,{on:-4})}}]);
}

/* ---------- v6.3.5: gia chủ giữ lại một phần thu nhập làm tiền riêng; chuyển giao gia chủ phải có người nhà đồng thuận ---------- */
const HKEEP=[0,0.1,0.2,0.3];
const hKeep=()=>S.hkeep==null?0.1:S.hkeep;
function handoverOdds(p){
  const hd=head();if(!hd)return 0;
  const fam=alive().filter(x=>inClan(x)&&inMain(x)&&age(x)>=18&&!x.away&&x.id!==hd.id&&x.id!==p.id);
  const trust=fam.length?fam.reduce((a,x)=>a+relOf(x,hd),0)/fam.length:25;
  let q=0.30+clamp((hd.fame||0)/500,0,0.25)+clamp(trust/250,-0.2,0.25)      /* gia chủ hiện tại được tin đến đâu */
    +clamp((p.fame||0)/600,0,0.18)+((p.eq+p.tri+skv(p,'ql'))/3-50)/180        /* người nhận có danh vọng, có tài */
    +(axv(p,'tv')-50)/400;                                                     /* người nhận có muốn gánh không */
  const rivals=fam.filter(x=>x.id!==p.id&&((x.oan||0)>=30||(axv(x,'tv')>=65&&((x.fame||0)>(p.fame||0)||age(x)>age(p)))));
  q-=Math.min(0.28,rivals.length*0.07);
  const hc=heirCands();const mh=hc.filter(x=>x.g==='nam');const eldest=(mh.length?mh:hc).slice().sort((a,b)=>a.born-b.born)[0];
  if(rule('truongau')&&eldest&&eldest.id!==p.id&&eldest.id!==hd.id)q-=0.15;
  if(age(p)<25)q-=0.12;if(p.inLaw)q-=0.15;if(S.on<35)q-=0.08;
  const W=hd.will;if(W&&W.heir===p.id)q+=0.12;
  return clamp(q,0.05,0.95)}
function handoverPopup(p){
  const hd=head();if(!hd||!inClan(p)||p.id===hd.id)return;
  const wait=(S.headT||0)-S.t;
  if(wait>0){confirmBox('Chuyển giao gia chủ',`Việc nhà vừa mới xáo trộn. Phải đợi thêm ${wait} tháng nữa người nhà mới chịu bàn lại chuyện giao quyền.`,'Thôi',closeModal,closeModal);return}
  const q=handoverOdds(p);
  const word=q>=0.75?'người nhà phần lớn sẽ ủng hộ':q>=0.55?'đa số có thể đồng thuận':q>=0.35?'còn nhiều người chần chừ':'rất khó được người nhà chấp thuận';
  choicePopup(hd,'Chuyển giao gia chủ',`Giao quyền gia chủ cho ${p.given}?`,
    `${esc(hd.given)} muốn giao quyền cho ${esc(nameOf(p))}. Việc này phải họp họ, người nhà nhìn vào danh vọng và sự tin cậy của gia chủ hiện tại, tài năng và danh vọng của người nhận, và những người khác trong nhà cũng muốn ngôi ấy. Theo tình hình, ${word}. Giao rồi, ${esc(p.given)} nắm công quỹ, đặt gia quy, phân xử việc nhà; ${esc(hd.given)} lui về làm người thường, giữ nguyên tiền riêng và chức tước.`,[
    {l:'Họp họ, chính thức trao quyền',f:()=>{
      if(chance(q)){S.lastHead=null;becomeHead(p);sel=p.id;centerNext=true;S.headT=S.t+36;S.on=clamp(S.on+2,0,100);
        log(`${nameOf(hd)} trao quyền gia chủ cho ${nameOf(p)} trước cả họ.`,'gd');afterHeir(p);newHeadRules(p);
        return `Cả họ đứng dậy, ${esc(p.given)} nhận ấn gia chủ từ tay ${esc(hd.given)}.`}
      S.headT=S.t+12;S.on=clamp(S.on-3,0,100);addStat(p,'tam',-5);cf(-1,'Họp họ giao quyền không thành');
      return `Họp họ không thành. Có người nói ${esc(p.given)} chưa đủ tin cậy, có người đòi ngôi ấy về mình. ${esc(hd.given)} vẫn là gia chủ, nhưng lời nói bớt nặng đi ít nhiều.`}},
    {l:'Thôi, để dịp khác',f:()=>''}]);
}
function headGopPopup(c){
  const v=Math.max(0,c.purse);if(!v)return;
  const opts=[0.25,0.5,1].map(fr=>({l:fr===1?`Góp hết (${money(v)})`:`Góp ${Math.round(fr*100)}% (${money(Math.round(v*fr))})`,f:()=>{const g=Math.round(v*fr);c.purse-=g;S.money+=g;c.flags.hgT=S.t+12;log(`Gia chủ ${nameOf(c)} góp ${money(g)} tiền riêng vào công quỹ.`,'gd');return `${money(g)} vào công quỹ, phần còn lại ${esc(c.given)} giữ làm của riêng.`}}));
  opts.push({l:'Giữ lại hết, không góp',f:()=>''});
  choicePopup(c,'Tiền riêng gia chủ',`Góp tiền riêng vào công quỹ?`,`${esc(c.given)} đang có ${money(v)} tiền riêng. Của riêng của gia chủ là của riêng: giữ lại tiêu dùng cá nhân, làm tài sản, để lại cho con cháu cũng được. Tự nguyện góp thì công quỹ rộng thêm.`,opts)}

/* d.1.5.63 (chủ dự án 28/11: trao quyền cho người con đang làm quan nơi khác thì người đó về nhà mà chức ở xa vẫn còn). Luật mục 4: gia chủ nhậm chức xa thì dời cả nhà hoặc từ chối */
const noiGhe=p=>{const w=p&&p.seat&&seatWh(p.seat);return w?w.p:null};
function headSeatPopup(c){const to=noiGhe(c);if(!isHead(c)||c.job!=='quan'||!to||to===S.loc.p){setTimeout(nextPopup,0);return}
  const blk=moveBlock(to,true)||(S.journey?'Cả nhà đang trên đường.':'');const phi=Math.round(moveCost({p:to},S.loc.t).cost*(PROV[to].nat!==PROV[S.loc.p].nat?1.5:1));const L=[];
  if(!blk&&S.money>=phi)L.push({l:`Dời cả nhà tới ${provN(to)}, giữ chức (${money(phi)})`,f:cc=>startMove(to,S.loc.t,false)||`Cả nhà theo gia chủ lên đường đi ${esc(provN(to))}.`});
  L.push({l:'Từ quan, ở lại giữ việc nhà',f:cc=>{const gh=seatName(cc.seat);quitOffice(cc);return `${esc(cc.given)} trả ấn chức ${esc(gh)}, ở lại lo việc gia tộc.`}});
  choicePopup(c,'Gia chủ và chức quan','Gia chủ không thể ở một nơi, ghế ở một nơi',`${esc(c.given)} nay là gia chủ, mà chức ${esc(seatName(c.seat))} ở ${esc(provN(to))}.${blk?' Cả nhà chưa dời được: '+esc(blk):!blk&&S.money<phi?` Dời cả nhà cần ${money(phi)}, quỹ chưa đủ.`:''}`,L)}
/* ---------- gia chủ mới đang ở riêng thì về nhà chính ---------- */
function becomeHead(p){
  const old=mainHH();S.head=p.id;headBSync();
  if(p.job==='quan'&&p.seat&&noiGhe(p)&&noiGhe(p)!==S.loc.p&&!DRY)enqueue('headseat',p.id,{},true); /* d.1.5.63 */
  if(p.pst||followers(p).length){unpostFol(p);p.pst=null}
  if(p.hh===old||!S.hh[old])return;
  const from=p.hh;const sp=spouseOf(p);
  const movers=alive().filter(x=>x.hh===from&&(x===p||x===sp||((x.parents.includes(p.id)||(sp&&x.parents.includes(sp.id)))&&(!married(x)||age(x)<18))));
  movers.forEach(x=>x.hh=old);
  log(`${nameOf(p)} dọn về nhà chính để lo việc gia tộc.`,'gd');
  const h=S.hh[from];
  if(!alive().some(x=>x.hh===from)){if(h.money>0)p.purse+=h.money;else S.money+=h.money;h.money=0;h.owner=p.id;if(h.home>0)enqueue('vacant',p.id,{hh:from},true)}
}
/* v6.6.0: chi họ đã hết người: tiền còn lại về quỹ, nhà không ai giữ thì bán lại, không để nằm im mãi */
/* v6.7.0-d7: vợ chồng còn sống không được ở hai hộ khác nhau (vợ theo chồng; nếu vợ giữ chức ở chi thì chồng theo) */
/* v6.7.0-d7.3: gia quy tăng tốc cho con cháu thì trẻ phải gánh: tâm trạng và sức khỏe giảm mỗi năm */
function ruleYear(){if(DRY)return;const R1=rule('hieuhoc'),R2=rule('thuhuong'),R3=rule('vanvo'),R4=rule('thuongvo'),R5=rule('thetap');if(!(R1||R2||R3||R4||R5))return;
  alive().forEach(p=>{if(!inClan(p)||p.away)return;const a=age(p);if(a<6||a>17)return;let tam=0,suc=0;
    if(R1)tam-=1;if(R2)tam-=1;if(R3){tam-=1;suc-=1}if(R4){suc-=2;if(p.g==='nam')tam-=1}if(R5&&p.g==='nam'){suc-=2}
    if(tam)addStat(p,'tam',tam);if(suc)addStat(p,'suc',suc)})}
function hhSpouseSync(){if(DRY)return;alive().forEach(p=>{if(!inClan(p)||!p.spouse||p.away)return;const s=P(p.spouse);if(!s||s.dead!=null||!inClan(s)||s.away||s.spouse!==p.id)return;if(p.hh===s.hh)return;
    const mover=(p.g==='nữ'&&s.g==='nam')?p:(s.g==='nữ'&&p.g==='nam')?s:(p.born>s.born?p:s);const stay=mover===p?s:p;
    if(mover.hh===mainHH()&&isHead(mover))return;mover.hh=stay.hh;log(`${nameOf(mover)} về ở cùng ${nameOf(stay)}.`)})}
function hhSweep(){const main=mainHH();for(const id in S.hh){if(id===main)continue;const h=S.hh[id];if(!h||alive().some(p=>p.hh===id&&inClan(p)))continue;
  if(h.money>0){const v=Math.round(h.money);S.money+=v;h.money=0;log(`Tiền còn lại của ${h.name} (${money(v)}) được thu về quỹ gia tộc.`)}else if(h.money<0)h.money=0;
  if(!h.sold&&!h.keep&&!h.rent&&HOMES[h.home]&&h.home>0){const pr=Math.round(HOMES[h.home].cost*0.5);S.money+=pr;h.sold=1;log(`Nhà cũ của ${h.name} bỏ trống, gia tộc bán lại được ${money(pr)}.`)}}}
function vacantPopup(c,id){const h=S.hh[id];if(!h){setTimeout(nextPopup,0);return}const H=HOMES[h.home];const price=Math.round(H.cost*0.6*(S.war?0.8:1));const rent=Math.round(H.cost*0.004);
  choicePopup(c,'Nhà cũ',`${h.name} để trống`,`Cả nhà đã dọn về nhà chính. ${H.n} của ${esc(h.name)} bỏ không. Nhà là của riêng ${esc(c.given)}, muốn xử thế nào tùy ý.`,[
    {l:`Bán đi (${money(price)})`,f:()=>{h.sold=1;c.purse+=price;log(`${nameOf(c)} bán ${H.n.toLowerCase()} cũ được ${money(price)}.`);return `Bán được ${money(price)}, tiền vào túi riêng của ${esc(c.given)}.`}},
    {l:`Cho thuê (${money(rent)}/tháng)`,f:()=>{h.rent=1;return 'Cho người ngoài thuê, tháng tháng thu tiền vào túi riêng.'}},
    {l:'Giữ lại cho con cháu, anh em sau này',f:()=>{h.keep=1;return 'Khóa cửa cẩn thận, nhờ hàng xóm trông giùm. Sau này con cháu hay anh em ra ở riêng có thể xin về ở.'}}]);
}

/* ---------- của chung, của riêng: thưởng, góp quỹ, xin cha mẹ ---------- */
/* d.1.5.63 (chủ dự án 28/11: "chỉ ban thưởng khi nhận được danh hiệu", "chỉ ai làm quan mới được thưởng", "đỗ khoa cử vẫn thưởng, quan võ cũng tính nhưng vì quan võ ở xa nên … gửi tiền qua sau khi nghe tin"; người ở xa khác không thưởng) */
const LAQUAN=c=>['quan','quan_ngu','nguy'].includes(c.job);
const oXa=c=>!!c.away||placeOf(c)!==S.loc.p;
function achieve(c,what){if(!c||!inClan(c)||isHead(c)||age(c)<12||DRY)return;if((c.flags.rwT||0)>S.t)return;
  if(oXa(c)){if(!LAQUAN(c))return;c.flags.rwT=S.t+12;S.thXa=S.thXa||[];S.thXa.push({id:c.id,what,t:S.t+R(1,3)});return}
  c.flags.rwT=S.t+12;if(head())enqueue('reward',c.id,{what})}
function thuongXaTick(){if(!S.thXa||!S.thXa.length)return;const den=S.thXa.filter(x=>x.t<=S.t);S.thXa=S.thXa.filter(x=>x.t>S.t);den.forEach(x=>{const c=P(x.id);if(c&&c.dead==null&&inClan(c)&&head()&&!isHead(c))enqueue('thuongxa',c.id,{what:x.what})})}
function thuongXaPopup(c,it){const hd=head();if(!hd||c.dead!=null||!inClan(c)||isHead(c)){setTimeout(nextPopup,0);return}
  const big=mm(25),mid=mm(8);choicePopup(hd,'Tin từ xa',`${c.given} ${it.what||'lập được công'}`,`Thư về tới nhà: ${esc(nameOf(c))} ở xa đã ${esc(it.what||'lập được công')}. Có gửi tiền thưởng sang hay không là quyền của gia chủ.`,[
    {l:`Gửi thưởng hậu (${money(big)})`,c:()=>S.money>=big,f:()=>{S.money-=big;c.purse+=big;addRel(c,hd,10);cheer(c,10,12);cf(2,'Gia tộc khen thưởng');return `Tiền và thư nhà được gửi đi. ${esc(c.given)} đọc thư, lòng ấm hẳn.`}},
    {l:`Gửi thưởng vừa phải (${money(mid)})`,c:()=>S.money>=mid,f:()=>{S.money-=mid;c.purse+=mid;addRel(c,hd,5);cheer(c,6,9);return `Tiền thưởng được gửi theo thư nhà.`}},
    {l:'Chỉ gửi thư khen',f:()=>{addRel(c,hd,3);cheer(c,3,6);return `Thư nhà được gửi đi.`}}])}
function rewardPopup(c,what){const hd=head();if(!hd){setTimeout(nextPopup,0);return}
  const big=mm(25),mid=mm(8);
  choicePopup(hd,'Khen thưởng',`${c.given} ${what||'lập được thành tựu'}`,`Gia tộc chỉ thưởng khi có công. ${esc(nameOf(c))} ${esc(what||'vừa làm rạng danh dòng họ')}. Thưởng gì là quyền của gia chủ.`,[
    {l:`Thưởng hậu (${money(big)})`,c:()=>S.money>=big,f:()=>{S.money-=big;c.purse+=big;addRel(c,hd,10);cheer(c,10,12);cf(2,'Gia tộc khen thưởng');return `${esc(c.given)} nhận thưởng trước mặt cả họ, ai cũng nể.`}},
    {l:`Thưởng vừa phải (${money(mid)})`,c:()=>S.money>=mid,f:()=>{S.money-=mid;c.purse+=mid;addRel(c,hd,5);cheer(c,6,9);return `${esc(c.given)} vui vẻ nhận thưởng.`}},
    {l:'Khen trước từ đường, không thưởng tiền',f:()=>{addRel(c,hd,3);cheer(c,4,6);c.fame+=2;return `Tên ${esc(c.given)} được đọc trước bàn thờ tổ tiên.`}},
    {l:'Việc nên làm, không cần thưởng',f:()=>{addRel(c,hd,-4);cheer(c,-4,6);return `${esc(c.given)} có phần chạnh lòng.`}}]);
}
function askGopPopup(c){const hd=head();if(!hd)return;const p=Math.max(0,c.purse);
  const w=clamp(0.3+(axv(c,'ht')-50)/120+(axv(c,'rong')-50)/120+relOf(c,hd)/250-(axv(c,'tiet')>70?0.1:0),0.05,0.95);
  const go=fr=>()=>{c.flags.gopT=S.t+12;const v=Math.round(p*fr);
    if(chance(fr>0.3?w-0.15:w)){c.purse-=v;S.money+=v;addRel(c,hd,fr>0.3?-2:1);if(v>=mm(10))cf(1,'Người nhà góp công quỹ');log(`${nameOf(c)} góp ${money(v)} vào công quỹ.`,'gd');return `${esc(c.given)} gật đầu, đem ${money(v)} góp vào công quỹ.`}
    addRel(c,hd,-6);return `${esc(c.given)} khéo từ chối: "Con còn phải lo cho vợ con, cho con giữ lại ít."`+fx(c,{tam:-2})};
  choicePopup(hd,'Công quỹ',`Xin ${c.given} góp công quỹ`,`${esc(c.given)} có ${money(p)} tiền riêng. Góp hay không là quyền của người ấy. Người hiếu thuận, rộng lượng, thân với gia chủ thì dễ gật đầu.`,[
    {l:`Xin một phần năm (${money(p*0.2)})`,f:go(0.2)},{l:`Xin một nửa (${money(p*0.5)})`,f:go(0.5)},{l:'Thôi, không xin nữa',f:()=>''}]);
}
function askParentPopup(c){const par=S.people.filter(p=>c.parents.includes(p.id)&&p.dead==null&&inClan(p)&&p.purse>0).sort((a,b)=>b.purse-a.purse)[0];if(!par)return;
  const v=Math.round(Math.min(par.purse*0.3,mm(6)));const w=clamp(0.35+relOf(par,c)/200+(axv(par,'rong')-50)/150-(c.anbam>6?0.2:0),0.05,0.95);
  choicePopup(c,'Tiền riêng',`Xin ${par.g==='nam'?'cha':'mẹ'} giúp`,`${esc(c.given)} ngỏ ý xin ${esc(par.given)} giúp ít tiền. Cha mẹ cho được nhưng có giới hạn, mỗi năm chỉ một lần.`,[
    {l:`Xin ${money(v)}`,f:()=>{c.flags.xinT=S.t+12;if(chance(w)){par.purse-=v;c.purse+=v;addRel(c,par,4);return `${esc(par.given)} thở dài rồi dúi vào tay ${money(v)}: "Lần này thôi đấy."`}addRel(c,par,-3);return `${esc(par.given)} lắc đầu: "Lớn rồi, phải tự lo lấy."`+fx(c,{tam:-3})}},
    {l:'Thôi, tự lo được',f:()=>'Nói với cha mẹ dăm câu chuyện mùa màng rồi về. Chuyện tiền không nhắc tới.'+fx(c,{tam:1})}]);
}
function yearEcon(){
  const hd=head();
  alive().filter(c=>inClan(c)&&inMain(c)&&!isHead(c)&&c.purse>mmn(20)).forEach(c=>{
    if((axv(c,'rong')>=62||axv(c,'ht')>=68)&&chance(0.15)){const v=Math.round(c.purse*0.2);c.purse-=v;S.money+=v;if(hd)addRel(hd,c,4);cf(1,'Người nhà tự nguyện góp quỹ');log(`${nameOf(c)} tự nguyện góp ${money(v)} vào công quỹ.`,'gd')}});
  const F=S.farm;const n=(F.lease||0)+F.fief;
  if(n){const T=TOLV[F.to];if(T[2])cf(T[2]*n/10,'Tô ruộng: '+T[0].toLowerCase());
    if(hd&&F.to===2&&chance(Math.min(0.5,0.12*n/10)))enqueue('ev',hd.id,{ev:'v61_ta_dien_tron'});
    if(hd&&F.to===0&&chance(Math.min(0.4,0.08*n/10)))enqueue('ev',hd.id,{ev:'v61_ta_dien_on'});
    if(hd&&S.disaster&&F.to>=1&&chance(0.5))enqueue('ev',hd.id,{ev:'v61_ta_dien_xin_giam'})}
  const td=offHolder('tudu');if(td)cf(1+offV('tudu')/15,'Từ đường lo hương khói');
}

/* ---------- bán, mở sản nghiệp ---------- */
function bizValue(...a){return ENGX.fn.bizValue(...a)}
function sellBiz(b){const v=bizValue(b);const B=BIZ[b.type];S.biz=S.biz.filter(x=>x!==b);bizFundAdd(b,v);const o=P(b.owner);
  if(o&&o.biz===b.id){if(!unChu(o)&&inClan(o)&&age(o)<60)enqueue('job',o.id)}
  log(`Bán ${B.lv[b.lv][0].toLowerCase()} được ${money(v)}, tiền về ${bizOwnName(b).toLowerCase()}.`,'gd')}
function openBizPopup(c,type){const L0=BIZ[type].lv[0];const cost=L0[1];const src=[];
  if((inMain(c)||isHead(c))&&S.money>=cost)src.push(['clan','Công quỹ bỏ vốn','Cơ sở là của gia tộc, lãi vào công quỹ. Người trông được trả 15% lãi.']);
  if(!inMain(c)&&S.hh[c.hh]&&S.hh[c.hh].money>=cost)src.push([c.hh,`${S.hh[c.hh].name} bỏ vốn`,'Cơ sở là của hộ, lãi vào quỹ hộ, ra riêng vẫn mang theo.']);
  if(!isHead(c)&&c.purse>=cost)src.push(['p:'+c.id,`${c.given} tự bỏ tiền riêng`,'Cơ sở là của riêng người này, lãi vào tiền riêng.']);
  if(!src.length)return;
  if(src.length===1){openBiz(c,type,src[0][0]);return}
  choicePopup(c,'Kinh doanh',`Mở ${L0[0].toLowerCase()}`,`Vốn ${money(cost)}. Ai bỏ vốn thì sản nghiệp là của người đó.`,src.map(([own,l,s])=>({l,s,f:()=>{openBiz(c,type,own);return `Khai trương ${esc(L0[0].toLowerCase())}.`}})));
}
const canOpenAny=(c,cost)=>((inMain(c)||isHead(c))&&S.money>=cost)||(!inMain(c)&&S.hh[c.hh]&&S.hh[c.hh].money>=cost)||(!isHead(c)&&c.purse>=cost);

/* ---------- vào nghề theo năng lực, kinh nghiệm, sách truyền ---------- */
/* v6.4.1.1: tàng thư theo hộ. Sách viết ở đâu thì để ở đó (nhà chính hoặc chi họ); chỉ người cùng hộ được hưởng.
   Hộ không còn ai (đã nhập về nhà chính hoặc tuyệt) thì sách của hộ ấy về nhà chính. */
function bookSweep(){const L=S.books||[];if(!L.length)return L;const mh=mainHH();
  L.forEach(b=>{if(!b.hh||!S.hh[b.hh]||!alive().some(p=>p.hh===b.hh&&inClan(p)))b.hh=mh});return L}
const booksOf=hh=>bookSweep().filter(b=>b.hh===hh);
const bookLv=(id,c)=>booksOf(c?c.hh:mainHH()).filter(b=>b.job===id).reduce((m,b)=>Math.max(m,b.lv),0);
function expOf(c,id){return Math.max(c.pre[id]||0,(c.mexp&&c.mexp[id])||0,bookLv(id,c)*0.4)}
function startLv(c,id){const J=JOBS[id];let best=0;const e=expOf(c,id);
  for(let i=1;i<J.lv.length;i++){const q=J.lv[i].req||{};let ok=true;
    for(const k in q){const v=q[k];if(k==='land'||k==='flag'){ok=false;break}
      if(k==='m'){if(e<v*0.8){ok=false;break}}else if(k==='fame'){if(c.fame<v){ok=false;break}}else if(k==='degree'){if(c.degree<v){ok=false;break}}else if((c[k]||0)<v){ok=false;break}}
    if(ok)best=i;else break}
  return Math.min(best,2)}

/* ---------- cấp trên tự tăng lương, đề bạt ---------- */
const EMPLOYEE=c=>{const J=JOBS[c.job];return J&&J.inc>0&&!['chu','quan','quan_ngu','hiep','nong','noi','huu','none','vua','nguy'].includes(c.job)&&!selfEmp(c)};
function bossTick(){alive().forEach(c=>{if(!inClan(c)||c.away||age(c)<16||!EMPLOYEE(c))return;const J=JOBS[c.job];
  const p=0.004*(c.m/60)*(c[J.st]/60)*cond(c);if((c.flags.braiseT||0)<=S.t&&chance(p)){c.flags.braiseT=S.t+18;enqueue('braise',c.id)}})}
function bossRaisePopup(c){const J=JOBS[c.job];if(!J||!J.lv||!J.lv[c.lv]||!EMPLOYEE(c)||c.dead!=null||c.away){setTimeout(nextPopup,0);return}const boss=EMPLOYER[c.job]||'cấp trên';const promo=c.job!=='nguy'&&canPromote(c)&&!!J.lv[c.lv+1];
  const opts=[{l:'Cảm tạ, càng ra sức làm',f:c=>`${esc(boss.charAt(0).toUpperCase()+boss.slice(1))} gật gù hài lòng.`+fx(c,{bonus:0.1,m:1,tam:5})},
    {l:'Xin nhường phần thưởng cho người dưới',f:c=>'Người dưới quý, cấp trên càng tin.'+fx(c,{bonus:0.04,fame:4,eq:1,ax:{rong:3}})},
    {l:'Nhân dịp xin thêm',r:[{khau:0.6,eq:0.4},62],y:c=>'Được tăng hẳn một mức lớn.'+fx(c,{bonus:0.18,tam:6}),n:c=>'Cấp trên phật ý: "Được đằng chân lân đằng đầu."'+fx(c,{bonus:0.05,tam:-4})}];
  if(promo)opts.unshift({l:`Nhận lời đề bạt lên ${J.lv[c.lv+1].n.toLowerCase()}`,f:c=>{if(LAQUAN(c))achieve(c,`được đề bạt lên ${J.lv[c.lv+1].n.toLowerCase()}`);return `Được đề bạt làm ${esc(J.lv[c.lv+1].n.toLowerCase())}.`+fx(c,{lv:1,fame:3+c.lv*2,tam:8})}});
  choicePopup(c,'Công việc',promo?'Được cấp trên đề bạt':'Cấp trên tăng tiền công',`${esc(c.given)} làm ${esc(J.lv[c.lv].n.toLowerCase())} chăm chỉ, tay nghề đã ${Math.floor(c.m)}. ${esc(boss.charAt(0).toUpperCase()+boss.slice(1))} để ý từ lâu, nay ${promo?'muốn cất nhắc lên chức cao hơn':'tự tăng tiền công mà không cần xin'}.`,opts);
}

/* ---------- sinh con theo ý cả hai vợ chồng ---------- */
function kidWish(...a){return ENGX.fn.kidWish(...a)}
const wantsKid=c=>kidWish(c)>=55;
function kidAdj(...a){return ENGX.fn.kidAdj(...a)}
function persuadeKids(c,v){const hd=head();const sp=spouseOf(c);if(!hd||!sp)return;c.flags.kidT=S.t+12;
  const p=prob(hd,{eq:0.5,khau:0.5},48+(axv(c,'dl')+axv(sp,'dl'))/8);
  if(chance(p)){kidAdj(c,v,36);log(`Gia chủ ${v>0?'khuyên':'can'} vợ chồng ${c.given} ${v>0?'sớm sinh con':'tạm hoãn chuyện con cái'}, hai người nghe theo.`);return true}
  addRel(c,hd,-4);addRel(sp,hd,-4);log(`Vợ chồng ${c.given} không muốn gia chủ xen vào chuyện con cái.`,'hi');return false}

/* ---------- thời gian rảnh theo ý từng người ---------- */
const hashN=s=>{let h=0;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))|0;return Math.abs(h)};
function focusCost(c,k){const F=FOCUS[k];const h=HH(c.hh)||HH(mainHH());return F.cost>0?F.cost*(1+h.life*0.25):0}
/* d.1.5.112 (save họ Quách năm 33: Tiến sĩ, rồi quan, đi phu đắp đê lúc rảnh): việc làm thuê tay chân lúc rảnh không hợp người làm quan hay có học vị */
const FOCUS_THUE=['phu','cui','ca','thue'];
/* d.1.5.116 (Tin 70, chủ dự án chọn 14/12): người nhà chính của nhà có quan, ngự y, quan võ từ Bách hộ hay có tước không đi làm thuê lúc rảnh; hết tiền đọc sách thì chuyển nghỉ ngơi, việc nhà */
const nhaQuyen=c=>inMain(c)&&alive().some(q=>inClan(q)&&inMain(q)&&(['quan','nguy','vua'].includes(q.job)||(q.job==='quan_ngu'&&(q.lv||0)>=3)||(q.tuoc||0)>0));
const viecCam=(c,k)=>(FOCUS_THUE.includes(k)&&(hocViQuan(c)||nhaQuyen(c)||(inMain(c)&&tierIdx()>=4)))||(['ca','cui'].includes(k)&&inMain(c)&&S.loc&&S.loc.t===2); /* d.1.5.112: ở thành không có sông chài, rừng củi cho nhà chính */
const hocViQuan=c=>['quan','nguy','vua'].includes(c.job)||(c.job==='quan_ngu'&&(c.lv||0)>=3)||(c.degree||0)>=1;
function affordFocus(c,k){const v=focusCost(c,k);if(!v)return true;
  if(['hoc','vo'].includes(k)&&inMain(c)&&((c.degree||0)>=1||(c.job==='none'&&age(c)<25)))return S.money>v*12||c.purse>v*3; /* d.1.5.112: người chưa có nghề dưới 25 tuổi (đang chờ thi, chờ việc) cũng được nhà nuôi học */
  if(!inMain(c)&&S.hh[c.hh])return S.hh[c.hh].money>v*6;
  if(clanKeeps(c))return S.money>v*12;
  return c.purse>v*3}
/* v6.3.4: lúc rảnh mà làm đúng việc mình thích thì lớn nhanh hơn, vui hơn, kiếm thêm khá hơn một chút */
const loveNow=c=>age(c)>=6&&!c.away&&!c.brk&&c.focus===prefFocus(c);
function prefFocus(c){const a=age(c);const A=k=>axv(c,k);const poor=!clanKeeps(c)&&c.purse<mmn(1);
  const job=c.job;const keep=['nghi','hoc','vo','ren','cam','phat','giup'];
  const sc={
    nghi:(100-A('cc'))*0.5+(a>55?25:0)+(c.suc<40?25:0),
    hoc:c.tri*0.4+A('cc')*0.3+A('yc')*0.2+(['su','thulai','quan','y'].includes(job)||c.exam?20:0),
    vo:c.vo*0.5+A('gan')*0.3+(['tieu','quan_ngu','nhadich','hiep'].includes(job)?15:0),
    ren:(c.cap.suc-c.suc)*0.6+A('yc')*0.2,
    nghe:(income(c)>0||job==='chu'?A('cc')*0.4+A('tv')*0.4:-50),
    giao:A('hd')*0.45+c.mi*0.25+(100-A('tiet'))*0.2-10,
    cam:c.mi*0.35+c.tri*0.2+A('thanh')*0.15,
    phat:A('diem')*0.35+A('thanh')*0.25+(a>50?15:0),
    du:(100-A('diem'))*0.2+A('dl')*0.3+c.duyen*0.2-15,
    lac:(100-A('tiet'))*0.55+(100-A('cc'))*0.3-35,
    muu:skv(c,'muu')*0.4+c.tri*0.3,
    so:skv(c,'ql')*0.5+A('cc')*0.2,
    bien:skv(c,'khau')*0.5+A('hd')*0.2,
    giup:(S.farm.own+S.farm.rent>0?A('ht')*0.4+A('cc')*0.3:-50)};
  Object.keys(FOCUS).forEach(k=>{if(FOCUS[k].side)sc[k]=A('cc')*0.35+(poor?35:0)+(HH(c.hh)&&HH(c.hh).life<=1?12:0)+(['nong','none','noi','hau'].includes(job)?12:0)-(sideNow({focus:k})?0:30)});
  if(sc.cui!=null)sc.cui+=c.vo*0.1;if(sc.phu!=null)sc.phu+=c.vo*0.1+c.suc*0.05;if(sc.dan!=null)sc.dan+=(c.g==='nữ'?10:0)+skv(c,'ky')*0.1;if(sc.buonnho!=null)sc.buonnho+=skv(c,'khau')*0.15+(c.purse>=mm(2)?5:-30);if(sc.ca!=null)sc.ca+=(REG().coast?10:0);
  let best='nghi',bv=-1e9;
  for(const k in sc){if(!FOCUS[k])continue;if(a<12&&!keep.includes(k))continue;if(a<16&&['giao','lac','du','thue','phu'].includes(k))continue;if(k==='thue'&&['quan','nguy','quan_ngu','chu','vua'].includes(job))continue;if(viecCam(c,k))continue;if(!affordFocus(c,k))continue;
    const v=sc[k]+(hashN(c.id+k+Math.floor(S.t/36))%18);if(v>bv){bv=v;best=k}}
  return best}
function focusHold(c){return clamp(Math.round(6+obey(c)/5+(axv(c,'ht')-50)/8-(axv(c,'dl')-50)/8),3,30)}
function focusTick(c){const a=age(c);if(a<6||(c.away&&c.away.type!=='army')||c.brk)return;
  if(c.focusUntil&&S.t>=c.focusUntil){const p=prefFocus(c);c.focusUntil=0;if(p!==c.focus){const o=c.focus;c.focus=p;if(a>=10&&inClan(c))log(`${nameOf(c)} chán ${FOCUS[o].n.toLowerCase()}, lại quay về ${FOCUS[p].n.toLowerCase()}.`)}return}
  if(viecCam(c,c.focus)){c.focus=prefFocus(c);c.focusUntil=0;return}
  if(!affordFocus(c,c.focus)){const o=c.focus;c.focus=prefFocus(c);c.focusUntil=0;if(o!==c.focus&&a>=12&&inClan(c))log(`${nameOf(c)} hết tiền theo ${FOCUS[o].n.toLowerCase()}, chuyển sang ${FOCUS[c.focus].n.toLowerCase()}.`);return}
  if(!c.focusUntil&&(S.t+hashN(c.id))%6===0)c.focus=prefFocus(c)}
function setFocus(c,k){c.focus=k;const p=prefFocus(c);c.focusUntil=k===p?0:S.t+focusHold(c)}

/* ---------- đột phá chỉ số 100: một quá trình nhiều tháng ---------- */
function vget(c,k){return SN[k]?(c[k]||0):AXN[k]?axv(c,k):SKN[k]?skv(c,k):k==='duyen'?c.duyen:0}
function brkScore(...a){return ENGX.fn.brkScore(...a)}
function brkAgeOk(...a){return ENGX.fn.brkAgeOk(...a)}
/* v6.4.1.7: mỗi mốc có những con đường riêng (p.gate); mốc 100 dùng các con đường cũ */
function brkPaths(...a){return ENGX.fn.brkPaths(...a)}
function brkStart(...a){return ENGX.fn.brkStart(...a)}
function brkTick(...a){return ENGX.fn.brkTick(...a)}
const BRK_MID={tri:['đọc mãi một đoạn mà không thông','chữ nghĩa như rối thành một mớ'],vo:['một chiêu luyện mãi vẫn vướng','gân cốt đau nhức, tay chân nặng trĩu'],suc:['người mệt rã, ăn không ngon','khí huyết lúc thịnh lúc suy'],mi:['soi gương thấy mình vẫn thế','người ta khen chê lẫn lộn'],eq:['lòng người khó đoán hơn tưởng','có kẻ lợi dụng lòng tốt']};
function brkMidPopup(...a){return ENGX.fn.brkMidPopup(...a)}
function brkEndPopup(...a){return ENGX.fn.brkEndPopup(...a)}

/* ---------- mừng thọ ---------- */
function thoPopup(c,a){const big=a>=100;const T=THO[a]||'Mừng thọ';const f=fundOf(c);const kids=kidsOf(c).filter(k=>inClan(k)&&k.dead==null);
  const pool=kids.reduce((s,k)=>s+Math.max(0,k.purse)*0.25,0);const hi=mm(big?100:10+a/10),lo=mm(big?30:5);const exp=EXPECT[tierIdx()];
  const all=()=>alive().filter(p=>inClan(p)&&p.id!==c.id);
  choicePopup(c,'Mừng thọ',`${T}: ${c.given} tròn ${a} tuổi`,`Con cháu sửa soạn mừng thọ ${esc(nameOf(c))}. ${big?'Trăm tuổi là chuyện hiếm có, cả vùng đều biết.':'Người xưa nói "nhân sinh thất thập cổ lai hy", sống lâu là phúc của cả nhà.'}`,[
    {l:`Mở đại tiệc linh đình (${money(hi)})`,c:()=>fundGet(f)>=hi,f:c=>{fundAdd(f,-hi);all().forEach(p=>addRel(p,c,3));if(big&&S.fame>=200&&chance(0.6)){const g=mmt(15);S.money+=g;cf(30,'Triều đình ban chiếu khen người trăm tuổi');return `Khách khứa đông nghịt. Quan huyện mang chiếu vua đến khen, ban ${money(g)} lụa vàng.`+fx(c,{tam:20,fame:30,cfame:10})}return 'Cỗ bàn bày khắp sân, khách đến chúc không ngớt.'+fx(c,{tam:15,fame:big?20:8,cfame:big?12:3+exp})}},
    {l:`Con cháu góp tiền riêng làm (${money(pool)})`,c:()=>pool>=lo,f:c=>{kids.forEach(k=>{const v=Math.max(0,k.purse)*0.25;k.purse-=v;addRel(k,c,6);addRel(c,k,6)});return 'Mỗi người góp một ít, tiệc tuy không lớn nhưng ấm cúng, cha mẹ cảm động.'+fx(c,{tam:14,fame:4,cfame:2})}},
    {l:`Làm vừa phải trong nhà (${money(lo)})`,c:()=>fundGet(f)>=lo,f:c=>{fundAdd(f,-lo);return 'Con cháu quây quần, dâng rượu chúc thọ.'+fx(c,{tam:8,fame:2})}},
    {l:'Đơn sơ, thắp nén hương báo tổ tiên',f:c=>'Không bày vẽ.'+fx(c,{tam:2,...(exp>=2?{cfame:-(exp*2)}:{})})}]);
}

/* ---------- nghỉ hưu: viết sách, dạy con cháu ---------- */
function retireMark(c){if(c.job&&!['huu','none','noi','vua'].includes(c.job)&&c.m>0){c.lastJob=c.job;c.lastM=c.m;c.mexp=c.mexp||{};c.mexp[c.job]=Math.max(c.mexp[c.job]||0,c.m)}}
function students(c){const grand=p=>p.parents.some(id=>{const q=P(id);return q&&q.parents.includes(c.id)});
  return alive().filter(p=>p.id!==c.id&&inClan(p)&&inMain(p)&&!p.away&&age(p)>=8&&age(p)<=30&&(p.parents.includes(c.id)||grand(p)||p.hh===c.hh))}
function teachPopup(c){const J=JOBS[c.lastJob];if(!J)return;const st=students(c).filter(p=>p.id!==c.id).slice(0,6);
  const opts=[{l:'Viết sách truyền nghề',s:`Mất một hai năm. Sách để lại trong ${inMain(c)?'nhà chính':'chi họ đang ở'}, ai trong nhà theo nghề ${J.n.toLowerCase()} sau này cũng không phải học từ đầu`,c:()=>c.tri>=35,f:c=>{const mo=R(12,24);c.writing={job:c.lastJob,until:S.t+mo};return `${esc(c.given)} bày giấy mực, bắt đầu ghi lại những gì đã học được cả đời. Dự kiến ${mo} tháng.`+fx(c,{tam:4})}}];
  st.forEach(p=>opts.push({l:`Dạy trực tiếp cho ${p.given}, ${age(p)} tuổi`,s:'Hai năm kèm cặp. Học là một chuyện, có theo nghề hay không là chuyện khác',f:c=>{c.teach={job:c.lastJob,id:p.id,until:S.t+24};addRel(p,c,5);return `${esc(c.given)} nhận ${esc(p.given)} làm học trò, ngày ngày chỉ bảo.`+fx(c,{tam:5})}}));
  opts.push({l:'Thôi, an hưởng tuổi già',f:c=>'Đồ nghề lau sạch, cất lên kệ. Chiều ra hiên ngồi uống trà.'+fx(c,{tam:2})});
  choicePopup(c,'Truyền nghề',`Truyền lại nghề ${J.n.toLowerCase()}`,`${esc(c.given)} làm ${J.n.toLowerCase()} đến độ thông thạo ${Math.floor(c.lastM)}. Nghỉ rồi, có thể truyền lại cho con cháu.`,opts)}
function teachTick(c){
  if(c.writing&&S.t>=c.writing.until){const job=c.writing.job;const lv=Math.round(Math.min(120,c.lastM*0.6+c.tri/5));const J=JOBS[job];
    const n=`${pick(['Bí quyết','Tâm đắc','Bút ký','Chân truyền'])} nghề ${J.n.toLowerCase()} của ${c.given}`;
    S.books.push({job,lv,by:c.id,t:S.t,n,hh:c.hh});c.writing=null;c.fame+=5;cf(2,'Viết sách truyền nghề');log(`${nameOf(c)} viết xong cuốn "${n}". Người ${inMain(c)?'nhà chính':'trong chi'} theo nghề ${J.n.toLowerCase()} khởi đầu với thông thạo ${Math.round(lv*0.4)}.`,'gd')}
  if(c.teach){const p=P(c.teach.id);if(!p||!inClan(p)||p.away){c.teach=null;return}
    p.pre[c.teach.job]=Math.min(60,(p.pre[c.teach.job]||0)+(c.lastM/120)*1.4);if(chance(0.05))addRel(p,c,1);
    if(qlOf(c)*0.7>qlOf(p))addSk(p,'ql',(qlOf(c)*0.7-qlOf(p))*0.03); /* v6.4.1.2: dạy cả cách quản việc */
    if(S.t>=c.teach.until){log(`${nameOf(c)} dạy xong cho ${nameOf(p)}, nghề ${JOBS[c.teach.job].n.toLowerCase()} đã thấm ${Math.round(p.pre[c.teach.job])}.`,'gd');c.teach=null}}}

/* ---------- tick chung của v6.1 ---------- */
function v61Month(){
  alive().forEach(c=>{if(!inClan(c))return;focusTick(c);brkTick(c);if(c.writing||c.teach)teachTick(c)});
  branchTick();bossTick();
  if(month()===1)yearEcon();
}
/* ================= v6.2: gia đình và xã hội · ngữ cảnh sự kiện · di chúc · nợ nần · hôn nhân · gia quy · cảnh giới sau 100 ================= */
const {JOBMETA,EMPLOYER62,BIZX,RULEREQ,RULEX62,RULEX_CONFLICT,GATES,STITLE,GATE_TXT,THATXUAT,BATKHU}=window.D;
Object.assign(EMPLOYER,EMPLOYER62);Object.assign(RULEX,RULEX62);
const KIN62={};

/* ---------- thế lực của gia tộc: 0 là dân thường ---------- */
/* ================= v6.3.1 · ĐẶC QUYỀN DANH VỌNG ================= */
const FAME_CLAN=[
 [25,'Biết mặt','Chủ nợ nể mặt: lãi nợ giảm từ 1,2% xuống 0,9% mỗi tháng.'],
 [60,'Có tiếng','Khi bị bắt lính, được nhờ người có tiếng nói giúp mà không tốn tiền. Phí qua đường buôn xa giảm 20%.'],
 [200,'Được nể','Mở nút Kêu gọi. Phí mối lái và sính lễ giảm 40%, các họ khác ngỏ lời kết thông gia nhiều gấp đôi, hạn mức nợ rộng thêm một nửa.'],
 [500,'Danh gia','Quan trên che chở nên ít bị hà hiếp, vu oan. Học phí cho con em giảm một nửa.'],
 [1500,'Vọng tộc','Quan địa phương che chở thêm một bậc. Gặp thiên tai được cấp tiền cứu trợ. Chỉ có khi nhà có người giữ tước từ Hầu tước.']];
/* v6.4.1.2: nâng mốc danh vọng cá nhân (trước 20, 50, 100, 200) */
const FAME_SELF=[
 [60,'Có tiếng tăm','Thu nhập nghề tự kiếm tăng 3%. Bổng quan và quân bổng không đổi.'],
 [150,'Được tin dùng','Thu nhập nghề tự kiếm tăng 6%. Khảo hạch thăng bậc dễ hơn một chút.'],
 [350,'Danh nhân','Thu nhập nghề tự kiếm tăng 10%. Thăng bậc và thi cử dễ hơn. Được mời làm chứng, hòa giải.'],
 [800,'Bậc quốc sĩ','Thu nhập nghề tự kiếm tăng 15%. Người quyền quý tìm đến mời mọc.']];
const clanLv=()=>S?FAME_CLAN.filter((p,i)=>S.fame>=p[0]&&(i<4||clanTuoc()>=4)).length:0; /* v6.5.4: Vọng tộc phải có tước từ Hầu tước */
const selfLv=c=>FAME_SELF.filter(p=>(c.fame||0)>=p[0]).length;
/* ================= d9.6 Q10: CẢ GIA TỘC ĐỒNG LÒNG (chủ dự án 22/11) =================
   Sức mạnh của một con đường không chỉ từ người theo đường đó mà từ cả họ hỗ trợ nhau: quan võ hỗ trợ quan võ (binh, tin tức, cấp dưới), quan văn hỗ trợ quan võ và người ngoài (chiếu chỉ,
   lương thảo, che giấu, tiến cử), người trong cung hỗ trợ người ngoài cung (tin, bảo lãnh, che chở khi lộ), người ở kinh thành hỗ trợ người ở ngoài (đường dây, thăng tiến).
   clanSupport(c) tính từ mọi người nhà (trừ chính c) còn sống, đang làm quan; trả về điểm từng loại và số người. Dùng cho thăng tiến, mưu đại sự (thế lực, danh nghĩa, lộ), và hiện rõ trong thẻ mưu đại sự. */
function clanSupport(c){return ENGX.fn.clanSupport(c)} /* d9.10: thân hàm ở engine-x.js */
const famePromo=c=>{const b=selfLv(c)>=3?8:selfLv(c)>=2?4:0;const sp=clanSupport(c);/* người nhà làm quan cao, nhất là ở kinh, đỡ cho người đang xin thăng tiến */return b+Math.min(10,Math.round(sp.civ/4+sp.kinh*2+(c&&c.job==='quan_ngu'?sp.mil/5:0)+sp.court/3))};
const fameExam=c=>selfLv(c)>=3?4:selfLv(c)>=2?2:0;
const fameInc=c=>[0,0.03,0.06,0.10,0.15][selfLv(c)];
const tollOff=()=>clanLv()>=2?0.8:1;
const perkTitle=c=>{const l=selfLv(c);return l?FAME_SELF[l-1][1]:''};
function perksCard(){
  const cl=clanLv();
  const rows=FAME_CLAN.map((p,i)=>`<li class="${i<cl?'':'muted'}"><b>${i<cl?'✓':'○'} ${p[1]}</b> <small>· từ ${p[0]} danh vọng</small><br><small>${p[2]}</small></li>`).join('');
  return `<section class="card"><span class="eyebrow">${I('fame','Đặc quyền danh vọng')}</span><h2>${cl?FAME_CLAN[cl-1][1]:'Chưa có tiếng'}</h2><ul class="plain">${rows}</ul><p class="muted"><small>Danh vọng cá nhân của từng người cũng mở đặc quyền riêng: xem ở thẻ người đó.</small></p></section>`}
/* v6.3.5: danh vọng cá nhân chỉ hiện một nhãn (Có tiếng tăm, Danh nhân...), bấm vào mới xem giải thích; nhãn nằm hàng đầu thẻ người */
function selfPerks(c){const l=selfLv(c);return l?`<button class="chip gold" data-info="fp:${l}">${FAME_SELF[l-1][1]}</button>`:''}
function protect(){
  if(!S)return 0;if(S._protT===S.t&&S._prot!=null)return S._prot;
  let v=0;alive().forEach(p=>{if(p.job==='quan')v=Math.max(v,p.lv+1);if(p.job==='nguy')v=Math.max(v,4);if(p.tuoc)v=Math.max(v,5+p.tuoc);
    if(p.job==='quan_ngu'&&p.lv>=3)v=Math.max(v,p.lv-1);if(p.degree>=3)v=Math.max(v,3);else if(p.degree>=1)v=Math.max(v,1)});
  const fl=clanLv();if(fl>=4)v=Math.max(v,1);if(fl>=5)v=Math.max(v,2);
  if(S.royal)v=15;S._prot=v;S._protT=S.t;return v}
const protName=()=>{const q=alive().filter(p=>p.job==='quan').sort((a,b)=>b.lv-a.lv)[0];if(q)return `${q.given} đang làm ${postOf(q)?postOf(q).n:RANKS[q.lv]}`;const t=alive().find(p=>p.tuoc);if(t)return `${t.given} là ${TUOC[t.tuoc]}`;const d=alive().find(p=>p.degree>=1);return d?`${d.given} đã đỗ đạt`:clanLv()>=4?'danh tiếng của dòng họ':'người nhà'};

/* ---------- thể diện nghề ---------- */
function jobDig(...a){return ENGX.fn.jobDig(...a)}
function minDig(){if(!S)return 0;if(S.royal)return 5;const p=protect(),t=tierIdx();return p>=5||t>=5?3:p>=1||t>=3?2:t>=2?1:0}
const passion=(c,id)=>!!c&&(c.passion===id||(c.wish===id&&axv(c,'yc')>=70));
const jobFit=(c,id)=>jobDig(id,startLv(c,id))>=minDig()||passion(c,id);
const selfEmp=c=>{const M=JOBMETA[c.job];return !!M&&M.self!=null&&c.lv>=M.self};
const pieceJob=c=>{const M=JOBMETA[c.job];return !!M&&M.piece!=null&&c.lv>=M.piece};
/* thu theo năng suất: mỗi tháng một khác, người giỏi thì đều tay hơn */
function pieceF(c){const J=JOBS[c.job];const h=(hashN(c.id+':'+S.t)%1000)/1000;const skill=clamp(((c[J.st]||50)+c.m)/160,0.3,1.2);
  let f=0.55+h*(0.6+skill*0.5)+skill*0.15;const mo=month();
  if(c.job==='det'&&[11,12,1].includes(mo))f*=1.2;if(c.job==='diaky'&&[12,1,2].includes(mo))f*=1.3;if(c.job==='khuanvac'&&[6,10].includes(mo))f*=1.25;
  return f}
const paid=c=>EMPLOYEE(c)||['quan','nguy'].includes(c.job);
const working=c=>age(c)>=16&&!['none','huu','noi','vua'].includes(c.job);
/* việc tay chân, làm thuê: chỉ hợp với người nghèo, còn sức, nhà không có thế */
function laborOk(c){const a=age(c);if(a<14||a>58||c.tuoc||c.degree>=1)return false;if(protect()>=2||tierIdx()>=4)return false;
  return ['none','nong','khuanvac','tieuphu','ngu','hangrong','chan','noi','det','bep'].includes(c.job)||(c.job==='tho'&&c.lv<=1)||(c.job==='tho_ren'&&c.lv<=1)||(c.job==='hau'&&c.lv===0)}

/* ---------- lọc sự kiện theo hoàn cảnh ---------- */
const RX={bully:/bắt nạt|chèn ép|ức hiếp|hà hiếp|cậy thế|sách nhiễu|vu oan|vu cho|ăn hiếp|hạch sách|bắt bẻ|nạt nộ|trấn tiền|gây sự|cắm cọc|ngầm đe dọa/i,
  labor:/làm thuê|khuân thóc|đi phu|làm mướn|ở đợ|gánh thuê|cày thuê|gặt thuê|đi làm công/i,
  raise:/tăng lương|tăng công|tăng tiền công/i,
  long:/một mùa|lên kinh|đi xa|chu du|bế quan|nửa năm|ba tháng|mấy tháng|một năm|vài năm/i};
function evSrc(...a){return ENGX.fn.evSrc(...a)}
function tagEvents(){EVENTS.forEach(e=>{if(e.tags)return;const s=evSrc(e);const jq=e.job&&e.job.some(j=>['quan','nguy','quan_ngu'].includes(j));
  e.tags={bully:!jq&&RX.bully.test(s),labor:!e.job&&RX.labor.test(s),pay:!e.job&&/bonus:/.test(s)}})}
const adoptOk=(c,kin)=>!rule('camnuoi')&&(!rule('nuoiho')||!!kin);
const remarryOk=c=>{if(married(c))return false;if(c.g==='nữ'&&rule('nutac')&&age(c)<55&&c.spouse)return false;return true};
const CTX={
  lam_thue_nha_giau:laborOk,t_g_lam_thue_kinh:laborOk,t_g_dan_den:laborOk,t_g_che_dong:c=>protect()<2&&tierIdx()<=3&&age(c)<65,mua_gat:c=>protect()<4,
  nguoi_xin_lam:()=>S.biz.length>0||S.farm.own>=8||S.farm.fief>0,
  quan_huyen_tham:c=>protect()<3&&!['quan','nguy'].includes(c.job),yen_tiec_huyen:c=>protect()<4&&!(c.job==='quan'&&c.lv>=2),
  v6_ky_tai_bay:c=>!['quan','nguy'].includes(c.job)&&protect()<3&&!c.tuoc,v6_vu_oan:c=>protect()<2&&!c.tuoc&&!['quan','nguy'].includes(c.job),
  bi_kham_nha:()=>protect()<2,c8_ruong:()=>protect()<3,mua_nha_bon:()=>protect()<5,vay_nang_lai:()=>protect()<2,
  tre_bi_bat_nat:()=>protect()<1&&tierIdx()<4,v6_tre_bi_danh:()=>protect()<1&&tierIdx()<4,tre_danh_nhau:()=>protect()<2,bi_danh:c=>protect()<2&&!c.tuoc,
  tinh_dich:()=>protect()<3,c1_cau_am:()=>protect()<3,v6_bat_binh:c=>!(c.job==='quan'&&c.lv>=4),
  v61_cui_kiem_lam:()=>protect()<2,v61_ca_tranh:()=>protect()<2,v61_thue_chu_ac:()=>protect()<1,v61_phu_quan_de:()=>protect()<1,v61_phu_cai_an:()=>protect()<1,
  hr_bi_cuop_dat:()=>protect()<2,su_bi_bat_nat:()=>protect()<2,su_bi_coi_thuong:()=>protect()<3,tp_cam_rung:()=>protect()<3,ti_thue:()=>protect()<4,cs_kiem_tra:()=>protect()<4,
  q_chen_ep:c=>c.lv<=6,q_cuu_pham:c=>c.lv<=2,qa_cuop_lon:c=>c.lv<=6,q_thu_thue:c=>c.lv<=4,
  nuoi_tre_bo_roi:c=>adoptOk(c,false),nuoi_chau_mo_coi:c=>adoptOk(c,true),nuoi_hiem_muon:c=>adoptOk(c,false),
  tai_gia:remarryOk,tinh_goa_bua:remarryOk,
  gd_hieu_thao:working,t_c_dat_hang:working,ns_quyen_the:working,
  nm_tuyen_nguoi:c=>!['thulai','nhadich','quan','nguy','chu'].includes(c.job)&&jobDig('nhadich',0)>=minDig()-1,
  t_g_hoc_nghe:c=>protect()<2&&tierIdx()<=2,thieu_nien_bo_nha:c=>!isHead(c),v6_xa_que:c=>!isHead(c)};
function ctxOk(...a){return ENGX.fn.ctxOk(...a)}
/* lựa chọn không hợp người thì ẩn đi */
function optOk(c,o){const l=String(o.l||'');
  if(RX.labor.test(l)&&!laborOk(c))return false;
  if(RX.raise.test(l)&&!paid(c))return false;
  if(RX.long.test(l)&&(['quan','nguy'].includes(c.job)||age(c)>=70||c.brk||(c.busyUntil||0)>S.t))return false;
  return true}
function busyMonths(l){l=String(l);if(/vài năm/i.test(l))return R(18,30);if(/một năm/i.test(l))return R(10,12);if(/nửa năm|sáu tháng/i.test(l))return R(5,6);if(/bế quan/i.test(l))return R(6,12);if(/ba tháng|một mùa/i.test(l))return R(3,4);if(/lên kinh|chu du|đi xa/i.test(l))return R(4,8);return R(2,5)}
function optTook(c,o){if(RX.long.test(String(o.l||''))&&c.dead==null){c.busyUntil=S.t+busyMonths(o.l)}}
/* sửa vài sự kiện cũ cho hợp hoàn cảnh */
function patchEvents(){
  const e=EVMAP.nm_tuyen_nguoi;if(e&&Array.isArray(e.o)){const base=e.o;e.o=c=>{const L=base.map(o=>Object.assign({},o));const p=protect();
    if(p>=1){const j=c.tri>=c.vo?'thulai':'nhadich';L.unshift({l:'Nhờ người nhà nói giúp một tiếng',s:`${protName()}`,f:c=>{setJob(c,j);return `Chỉ một lời của ${esc(protName().split(' ')[0])}, nha môn nhận ngay, lại được nể mặt.`+fx(c,{tam:8,fame:1})}});
      const ap=L[1];if(ap&&ap.r){ap.r=[ap.r[0],Math.max(25,ap.r[1]-p*5)];ap.n=c=>'Năm nay người nộp đơn quá đông, chưa đến lượt.'+fx(c,{tam:-2})}}
    return L}}
}

/* ---------- tiền công theo ngành, theo vị trí ---------- */
function wageFor(st,b,role){const R0=ROLES[role];const X=BIZX[b.type]||{w:1};
  return Math.round(R0.w*X.w*(1+0.18*b.lv)*(0.7+Math.min(1.25,staffEff(st,role))*0.4)*(1+st.m/150)/10)*10}

/* ---------- nghe lời gia chủ ---------- */
function obey(c){const h=head();if(!h||h.id===c.id)return 100;
  const hf=Math.max(0,h.fame)+Math.max(0,S.fame)*0.3;
  let v=36+Math.min(28,Math.log10(1+hf)*9)+relOf(c,h)/5+(axv(c,'ht')-50)*0.7-Math.max(0,axv(c,'yc')-60)*0.5-Math.max(0,axv(c,'dl')-55)*0.45
    +(rule('hieudao')?8:0)+(rule('nghiem')?5:0)+(rule('tohuan')?3:0)-(rule('tuquyet')?8:0)+(age(c)<16?12:0)-(c.passion?8:0)-((c.oan||0)/4)+(h.eq-50)/8;
  if(has(c,'ngonghich'))v-=8;v+=(c.flags.nuoi||0); /* v6.5.4: cách nuôi dạy lúc nhỏ */
  return clamp(Math.round(v),0,100)}
const obeyWord=v=>v>=80?'Rất nghe lời':v>=60?'Nghe lời':v>=40?'Nửa nghe nửa không':v>=20?'Khó bảo':'Ương ngạnh';

/* ---------- chỉ số lớn lên ---------- */
/* v6.4.1.5.1: chỉ số học thêm được tới một "trần mềm" theo tư chất (mức tự nhiên năm 18 tuổi + 10 + 15% tiềm năng);
   vượt trần mềm thì chậm hẳn, qua 100 chậm thêm, qua 120 chậm nữa. Trước đây trẻ tiềm năng 30 đến 50 đi học tới 13, 14 tuổi đã chạm 100. */
function growDim(c,k,cap){const v=c[k];let d=Math.max(0.15,1-v/(cap+15));
  if(k!=='suc'){const soft=(NATK.includes(k)?natOf(c,k):pot(c,k)*0.6)+10+pot(c,k)*0.15;if(v>soft)d*=Math.max(v>=100?0.5:0.05,0.3-(v-soft)/50)}
  if(v>=100)d*=0.6;if(v>=120)d*=0.8;if(v>=150)d*=0.85;return d} /* d9.5: sau 100 hệ số 0,45; từ 120 là 0,32; từ 150 là 0,26 (trước đó 0,33 / 0,2 / 0,14) */
/* d.1.5.42 (chủ dự án 26/11: "giảm tốc độ tăng chỉ số đi, tốc độ phụ thuộc vào tư chất tiềm năng, xuất chúng thì như hiện tại, còn thấp hơn thì giảm đi"): hệ số tốc độ rèn theo tiềm năng từng chỉ số (cùng thang chữ của potW), áp cho trí, võ, mị lực, EQ; sức khỏe giữ nguyên. */
const potSpeed=(c,k)=>{if(k==='suc')return 1;const v=pot(c,k);return v>=85?1:v>=72?0.82:v>=58?0.66:v>=45?0.52:v>=32?0.42:0.34};
function growStat(c,k,perYear){if(!perYear)return;const cap=k==='suc'?c.cap.suc:capOf(c,k);if(c[k]>=cap)return;
  const dim=growDim(c,k,cap);const gene=0.5+pot(c,k)/100;const moodF=0.6+0.6*c.tam/100;
  addStat(c,k,perYear/12*dim*moodF*gene*potSpeed(c,k))}
/* gia quy làm chỉ số lớn nhanh hơn */
function ruleGrow(...a){return ENGX.fn.ruleGrow(...a)}
/* làm nghề lâu thì chỉ số liên quan cũng lên */
function jobGrow(...a){return ENGX.fn.jobGrow(...a)}

/* ---------- mong muốn nghề ---------- */
function eduLv(c){return Math.max(0,c.tri-45)*0.6+(c.degree||0)*18+Math.min(12,c.eduY||0)*1.6}
/* d.1.5.112: mệnh phụ không làm nghề thuê (chủ dự án 12/12) */
const MP_THUE=window.BN_MP_THUE=['mo','hau','tieunhi','khuanvac','hangrong','bep','tieuphu','ngu','laido','chan','nong','nghe','thosan','tho','tho_ren','nhadich','tieu'];
function wishScore(c,id){const J=JOBS[id];if(!J||!meets(c,id))return -1e9;if(c.flags&&c.flags.menh!=null&&MP_THUE.includes(id))return -1e9;const M=JOBMETA[id]||{};
  const pj=S.people.filter(p=>c.parents.includes(p.id)).map(p=>p.job);
  let v=statFit(c,id)*0.7+(c.pre[id]||0)*0.6+Math.min(40,expOf(c,id)*0.4);if(!jobOk(c,id))v-=25;
  { /* v6.7.0-d5: nhà đã có nhiều người cùng nghề thì nghề đó kém hấp dẫn, để con cháu không dồn vào một nghề */
    if(!['nong','noi','quan','quan_ngu','chu','none','huu'].includes(id)){const same=alive().filter(p=>p.id!==c.id&&inClan(p)&&p.job===id&&age(p)>=16).length;if(same>=2)v-=Math.min(28,(same-1)*8)}}
  const ed=eduLv(c);if(M.hand)v-=ed*0.8;if(M.light)v+=ed*0.5;
  const md=minDig(),dg=jobDig(id,0);if(dg<md)v-=(md-dg)*14;
  v+=(axv(c,'tv')-50)*0.15*Math.min(2,(J.inc||300)/400)+(axv(c,'tv')-50)*0.1*(dg-2);
  if(pj.includes(id))v+=(axv(c,'ht')-40)*0.25;
  if(c.g==='nữ'){if(['det','mo'].includes(id))v+=12;if(['khuanvac','tieu','nhadich','tieuphu','ngu'].includes(id))v-=25}else if(['det','mo'].includes(id))v-=18;
  const B={tieunhi:axv(c,'tv')/5+axv(c,'hd')/7,hangrong:axv(c,'hd')/6,su:axv(c,'diem')/6,y:axv(c,'rong')/6,nghe:axv(c,'hd')>65||axv(c,'tiet')<40?10:0,mo:axv(c,'rong')/6+axv(c,'gan')/8,
    tieu:axv(c,'gan')/5,tieuphu:axv(c,'dl')/6,ngu:axv(c,'dl')/7,nong:axv(c,'cc')/5,tho:axv(c,'cc')/6,tho_ren:axv(c,'cc')/6+axv(c,'gan')/12,det:axv(c,'cc')/6+axv(c,'diem')/8,chan:axv(c,'diem')/7,hau:axv(c,'ht')/6,bep:axv(c,'cc')/7,diaky:axv(c,'diem')/6+skv(c,'khau')/8,thulai:axv(c,'ht')/6,nhadich:axv(c,'gan')/6};
  v+=B[id]||0;v+=(J.gen?8:0);v+=hashN(c.id+id)%26; /* d9.10: nghề mở từ đời sau cộng 8 điểm để người đời sau thật sự chọn */
  {const same=alive().filter(p=>inClan(p)&&p.id!==c.id&&p.job===id).length;v-=Math.max(0,same-1)*9} /* v6.5.4: nhà đã đông người một nghề thì con cháu muốn nghề khác */
  
  if(['thulai','nhadich'].includes(id))v-=protect()>=1?0:12;
  return v}
function wishPick(c){ /* d9.10: xuất ở _adm để thử */const pool=STARTJOBS.concat(['thulai','nhadich']);let best='none',bv=-1e9;pool.forEach(id=>{const v=wishScore(c,id);if(v>bv){bv=v;best=id}});
  /* v6.3.5: người đã có nghề thì mong muốn nghề khác chỉ khi nghề ấy hơn hẳn (lương cao hơn hoặc nhẹ nhọc hơn mà lương không kém),
     làm lâu, đã lên bậc, lương khá thì càng ít khi bỏ đi làm nghề thấp và nặng hơn */
  const cur=c.job,J0=JOBS[cur];
  if(J0&&best!=='none'&&best!==cur&&!['none','noi','huu','quan','vua','chu','quan_ngu','nguy','hiep'].includes(cur)){
    const J2=JOBS[best];const ci=Math.max(J0.inc||0,income(c)||0),cp=J0.phys||0,c2=J2.inc||0,p2=J2.phys||0;
    const settled=(c.lv||0)>=1||(c.m||0)>=40;const better=c2>=ci*1.15||(p2<=cp-8&&c2>=ci*0.9);
    const curScore=wishScore(c,cur);
    if(settled){if(!better||bv<curScore+12)best=cur}
    else if(c2<ci*0.85||p2>cp+6||bv<curScore+4)best=cur}
  if(best!=='none'&&!c.passion&&axv(c,'yc')>=72&&chance(0.25))c.passion=best;return bv>-1e8?best:'none'}

/* ---------- tính cách theo tuổi, nghề, hoàn cảnh và người mình nể ---------- */
function v62Drift(c,a){if(a<16)return;const d={};const add=(k,v)=>d[k]=(d[k]||0)+v;
  if(a<=25){add('tv',.3);add('gan',.3)}if(a>=50){add('diem',.6);add('tv',-.5);add('gan',-.3)}if(a>=65){add('diem',.4);add('hd',.3);add('tiet',.3)}
  const h=HH(c.hh);if(h&&h.life===0){add('cc',.5);add('rong',-.3)}if(h&&h.life>=4){add('tiet',-.4)}
  if(c.job==='quan'&&c.lv>=4)add('tv',.3);if((c.oan||0)>=50){add('diem',-.6);add('ht',-.5)}if(c.flags.divorced&&S.t-c.flags.divorced<24)add('hd',-.6);
  const inf=home().filter(p=>p.id!==c.id&&age(p)>=16&&p.sub&&(p.hh===c.hh||isHead(p)));
  inf.forEach(p=>{const r=relOf(c,p);const fw=Math.min(1.5,Math.max(0,(p.fame+50)/200));let w=(isHead(p)?0.05:0.025)*(0.5+fw);
    if(r>=40)w*=1+r/100;else if(r<=-30&&axv(c,'rong')<45)w*=-0.6;else if(r<10)w*=0.3;
    AXK.forEach(x=>add(x,(p.sub[x]-c.sub[x])*w))});
  shiftAx(c,d,plast(a)*0.8)}

/* ================= di chúc, thừa kế ================= */
const WILLN={auto:'Chưa lập, theo lệ: chia đều cho con',kids:'Chia đều cho các con',spouse:'Để hết cho vợ hoặc chồng',split:'Một phần cho gia tộc, còn lại cho gia đình',fav:'Dồn phần lớn cho một người con',clan:'Hiến hết cho gia tộc'};
function willTxt(c){const W=c.will||{to:'auto'};let t=WILLN[W.to]||WILLN.auto;if(W.to==='split')t=`${Math.round((W.clan||0.3)*100)}% cho gia tộc, còn lại cho gia đình`;if(W.to==='fav'&&P(W.fav))t=`Dồn phần lớn cho ${P(W.fav).given}`;return t}
function willPopup(c){const kids=kidsOf(c).filter(k=>inClan(k)&&k.dead==null);const sp=spouseOf(c);const spOk=sp&&inClan(sp);const pct=inMain(c)?30:10;
  const set=(W,txt)=>()=>{c.will=W;log(`${nameOf(c)} lập di chúc: ${willTxt(c).toLowerCase()}.`);if(hasLong(c))enqueue('ev',c.id,{ev:'di_chuc_viec_dai',data:{}},true);return txt}; /* A3: có việc dở dang thì hỏi giao cho ai */
  const opts=[];
  if(kids.length)opts.push({l:'Chia đều cho các con',f:set({to:'kids'},'Các con mỗi người một phần như nhau.')});
  if(spOk)opts.push({l:`Để hết cho ${sp.given}`,f:set({to:'spouse'},'Người bạn đời sẽ giữ toàn bộ.')});
  opts.push({l:'Một phần năm cho gia tộc, còn lại cho gia đình',f:set({to:'split',clan:0.2},'Gia tộc được thêm một phần, gia đình giữ phần còn lại.')});
  opts.push({l:'Một nửa cho gia tộc, một nửa cho gia đình',f:set({to:'split',clan:0.5},'Nửa về công quỹ, nửa cho người thân.')});
  kids.forEach(k=>opts.push({l:`Dồn phần lớn cho ${k.given}`,s:'Các con khác sẽ để bụng',f:set({to:'fav',fav:k.id},`${esc(k.given)} sẽ được hai phần ba.`)}));
  opts.push({l:'Hiến hết cho gia tộc',f:set({to:'clan'},'Toàn bộ tiền riêng sẽ về công quỹ, cả họ ghi ơn.')});
  if(isHead(c)){const cand=alive().filter(p=>p.id!==c.id&&inClan(p)&&!p.inLaw&&age(p)>=14).sort((a,b)=>a.born-b.born).slice(0,6);
    cand.forEach(p=>opts.push({l:`Chỉ định ${p.given} nối ngôi gia chủ`,s:`${relation(p)} · ${age(p)} tuổi`,f:()=>{c.will=Object.assign({},c.will||{to:'auto'},{heir:p.id});log(`Gia chủ ${nameOf(c)} viết di chúc chọn ${nameOf(p)} nối nghiệp.`,'gd');return `Di chúc đã niêm phong trong từ đường: ${esc(p.given)} sẽ nối nghiệp.`}}))}
  opts.push({l:'Thôi, để sau',f:()=>''});
  choicePopup(c,'Di chúc',`${c.given} lập di chúc`,`Hiện ${esc(c.given)} có ${money(c.purse)} tiền riêng. Khi mất, gia tộc luôn giữ lại ${pct}%${inMain(c)?'':''}, phần còn lại chia theo di chúc. Hiện tại: ${esc(willTxt(c).toLowerCase())}.${isHead(c)&&c.will&&P(c.will.heir)?` Người được chọn nối nghiệp: ${esc(P(c.will.heir).given)}.`:''}`,opts)}
/* chia tiền riêng khi người đó mất */
function settleEstate(c){let v=Math.round(c.purse||0);c.purse=0;if(!v)return '';
  if(v<0){const D=-v;const sp0=spouseOf(c);const ks=kidsOf(c).filter(k=>inClan(k)&&k.dead==null&&age(k)>=16).sort((a,b)=>a.born-b.born);const heir=(sp0&&inClan(sp0)&&sp0.dead==null?sp0:null)||ks[0]||null; /* A2: nợ riêng truyền riêng cho người thừa kế (vợ chồng, rồi con lớn nhất) */
    if(!heir){fundAdd(inMain(c)?'clan':c.hh,v);return ` Món nợ riêng ${money(D)} không ai thừa kế, gia đình phải gánh.`}
    heir.purse=(heir.purse||0)-D;
    if(!inMain(heir)){const fund=(S.hh[heir.hh]&&S.hh[heir.hh].money)||0;const short=-(heir.purse)-Math.max(0,fund);if(short>mm(1))enqueue('ev',head().id,{ev:'no_chi_cau_cuu',data:{who:heir.id,amt:Math.round(short)}},true)} /* chi không trả nổi thì cầu cứu gia tộc */
    return ` Món nợ riêng ${money(D)} chuyển sang ${esc(heir.given)} gánh.`}
  const tax=Math.round(v*(inMain(c)?0.3:0.1));fundAdd(inMain(c)?'clan':c.hh,tax);v-=tax;
  const W=c.will||{to:'auto'};const sp=spouseOf(c);const spOk=sp&&inClan(sp)&&sp.dead==null;
  const shares=[];kidsOf(c).forEach(k=>{if(k.dead==null&&inClan(k))shares.push([k,1]);else if(k.dead!=null){const g=kidsOf(k).filter(x=>x.dead==null&&inClan(x));g.forEach(x=>shares.push([x,1/g.length]))}});
  const kids=shares.map(x=>x[0]);
  const give=(arr,amt)=>{if(!arr.length||amt<=0)return false;const w=arr.map(p=>{const s=shares.find(x=>x[0]===p);return s?s[1]:1});const tw=w.reduce((a,b)=>a+b,0);arr.forEach((p,i)=>p.purse+=Math.round(amt*w[i]/tw));return true};
  let to=W.to||'auto';if(to==='auto')to=kids.length?'kids':spOk?'spouse':'clan';
  if((to==='kids'||to==='fav')&&!kids.length)to=spOk?'spouse':'clan';if(to==='spouse'&&!spOk)to=kids.length?'kids':'clan';
  let clanX=0,txt='';
  if(to==='split'){clanX=Math.round(v*(W.clan||0.3));const rest=v-clanX;if(!give([...(spOk?[sp]:[]),...kids],rest))clanX+=rest;txt=`chia cho gia tộc và người nhà`}
  else if(to==='fav'){const f=P(W.fav);if(f&&inClan(f)){const big=Math.round(v*2/3);f.purse+=big;const others=kids.filter(k=>k.id!==f.id);if(!give(others,v-big))f.purse+=v-big;others.forEach(k=>{k.oan=Math.min(100,(k.oan||0)+25);addRel(k,f,-15)});txt=`phần lớn về tay ${f.given}`}else{give(kids,v);txt='chia đều cho các con'}}
  else if(to==='kids'){give(kids,v);txt='chia đều cho các con'}else if(to==='spouse'){give([sp],v);txt=`để lại cho ${sp.given}`}else{clanX=v;txt='hiến cho gia tộc'}
  if(clanX){fundAdd(inMain(c)?'clan':c.hh,clanX);if(to==='clan')cf(2,'Người mất hiến tiền riêng cho gia tộc')}
  return ` Tiền riêng ${money(v+tax)}: gia tộc giữ ${money(tax)}, ${txt}.`}

/* ---------- tranh vị: gia chủ mất ---------- */
function heirCands(){const h=S.people.find(p=>p.id===S.lastHead);const sons=h?kidsOf(h).filter(k=>inClan(k)&&!k.inLaw&&age(k)>=16):[];
  return sons.length?sons:alive().filter(p=>inClan(p)&&!p.inLaw&&age(p)>=18)}
function afterHeir(p){const old=S.people.find(x=>x.id===S.lastHead);const W=old&&old.will;const will=W&&W.heir&&P(W.heir)&&inClan(P(W.heir))?P(W.heir):null;
  const cands=heirCands().filter(x=>x.id!==p.id);const _hc=heirCands();const _mh=_hc.filter(x=>x.g==='nam');const eldest=(_mh.length?_mh:_hc).slice().sort((a,b)=>a.born-b.born)[0];
  if(will&&will.id!==p.id){S.on=clamp(S.on-8,0,100);will.oan=Math.min(100,(will.oan||0)+45);addRel(will,p,-30);log(`Di chúc chọn ${nameOf(will)}, nhưng người lên làm gia chủ lại là ${nameOf(p)}. Cả họ xì xào.`,'hi')}
  if(rule('tuuhien'))return;
  cands.forEach(x=>{let o=0;if(eldest&&x.id===eldest.id&&!(will&&will.id===p.id))o+=rule('truongau')?40:25;if(axv(x,'tv')>=65)o+=20;if(x.fame>p.fame+30)o+=10;if(will&&will.id===p.id)o*=0.4;
    if(o>0){x.oan=Math.min(100,(x.oan||0)+Math.round(o));addRel(x,p,-o/3)}});
  const angry=cands.filter(x=>(x.oan||0)>=45&&axv(x,'tv')>=55);
  if(angry.length&&!(will&&will.id===p.id)){S.on=clamp(S.on-5*angry.length,0,100);enqueue('tranhvi',p.id,{r:angry[0].id})}}
function tranhviPopup(h,it){const r=P(it.r);if(!r||!inClan(r)||!inClan(h)){setTimeout(nextPopup,0);return}
  const share=mm(30);
  choicePopup(h,'Tranh vị',`${r.given} không phục`,`${esc(nameOf(r))} cho rằng ngôi gia chủ lẽ ra thuộc về mình. Một số người trong họ ngả theo, từ đường chia hai phe. ${obey(r)<35?'Người này tính ương ngạnh, khó mà nói được.':''}`,[
    {l:'Mời các bậc trưởng lão phân xử công khai',r:[{eq:0.6,khau:0.4,fame:0.4},55+(r.fame-h.fame)/10],y:x=>{r.oan=Math.max(0,(r.oan||0)-40);S.on=clamp(S.on+6,0,100);return `Trưởng lão xét công tội, cả họ đứng về phía ${esc(h.given)}. ${esc(r.given)} đành cúi đầu.`+fx(h,{fame:5})},n:x=>{r.oan=Math.min(100,(r.oan||0)+10);S.on=clamp(S.on-6,0,100);return 'Phân xử không xong, mỗi bên một ý, lòng người càng ly tán.'}},
    {l:`Chia của cho ${r.given} ra ở riêng (${money(share)})`,c:()=>S.money>=share&&married(r),f:x=>{S.money-=share;r.purse+=share;r.oan=Math.max(0,(r.oan||0)-50);setTimeout(()=>moveOutPopup(r),0);return `Được chia của, ${esc(r.given)} dọn ra lập chi riêng.`}},
    {l:'Ban chức trong tộc để xoa dịu',c:()=>Object.keys(CLANOFF).some(k=>!offHolder(k)&&offOk(r,k)),f:x=>{const k=Object.keys(CLANOFF).find(k=>!offHolder(k)&&offOk(r,k));S.coff[k]=r.id;r.oan=Math.max(0,(r.oan||0)-30);return `${esc(r.given)} nhận chức ${esc(CLANOFF[k].n.toLowerCase())}, tạm yên.`}},
    {l:'Dùng gia pháp trấn áp',f:x=>{if(obey(r)>=40){r.oan=Math.max(0,(r.oan||0)-15);S.on=clamp(S.on+2,0,100);return `${esc(r.given)} không dám làm gì thêm, nhưng trong lòng chưa phục.`}
      r.oan=Math.min(100,(r.oan||0)+20);S.on=clamp(S.on-8,0,100);if(chance(0.4)){r.left='botron';r.leftT=S.t;log(`${nameOf(r)} uất ức bỏ đi khỏi gia tộc.`,'hi');return `${esc(r.given)} bỏ đi ngay trong đêm, thề không quay về.`}return 'Hai phe càng thêm căng thẳng.'}}])}

/* ---------- oán giận vì bị bất công ---------- */
function oanTick(c){if(!c.oan)return;c.oan=Math.max(0,c.oan-(rule('khoandung')?1.5:0.5)-(axv(c,'rong')-50)/100);
  if(c.oan>=60&&!isHead(c)&&head()&&!((c.flags.oanT||0)>S.t)&&chance(0.03)){c.flags.oanT=S.t+24;enqueue('oan',c.id)}}
function oanPopup(c){const h=head();if(!h||!inClan(c)){setTimeout(nextPopup,0);return}
  choicePopup(h,'Gia sự',`${c.given} ôm hận`,`${esc(nameOf(c))} lâu nay mặt nặng mày nhẹ, gặp ai cũng kể mình bị đối xử bất công. Người trong nhà bắt đầu xì xào. ${obey(c)<35?'Người này ương ngạnh, không dễ nói.':''}`,[
    {l:`Bù đắp bằng của (${money(mm(25))})`,c:()=>S.money>=mm(25),f:x=>{S.money-=mm(25);c.purse+=mm(25);c.oan=Math.max(0,c.oan-40);addRel(c,h,8);return `${esc(c.given)} nhận của, nét mặt dịu đi.`}},
    {l:'Gặp riêng, nói chuyện thấu tình',r:[{eq:0.7,khau:0.5},50+c.oan/4],y:x=>{c.oan=Math.max(0,c.oan-35);addRel(c,h,10);return 'Nói hết những điều chất chứa, hai bên hiểu nhau hơn.'},n:x=>{c.oan=Math.min(100,c.oan+8);return 'Càng nói càng to tiếng.'}},
    {l:'Răn đe bằng gia pháp',f:x=>{if(obey(c)>=45){c.oan=Math.max(0,c.oan-20);return 'Bị răn đe, không dám ho he nữa.'+fx(c,{tam:-6})}c.oan=Math.min(100,c.oan+15);S.on=clamp(S.on-4,0,100);
      if(axv(c,'thanh')<35&&chance(0.5)){const v=Math.min(Math.max(0,S.money)*0.1,mm(6));S.money-=v;return `Đêm ấy ${esc(c.given)} lén lấy ${money(v)} của công quỹ rồi bỏ đi mấy hôm.`}return 'Bề ngoài vâng dạ, trong lòng càng hận.'}},
    {l:'Mặc kệ',f:x=>{S.on=clamp(S.on-3,0,100);if(chance(0.3)){cf(-4,'Người nhà nói xấu gia tộc ra ngoài');return `${esc(c.given)} đi rêu rao chuyện trong nhà khắp xóm.`}return 'Chuyện cứ âm ỉ.'}}])}

/* ================= nợ nần: khất, bán của, ở đợ, bán con, lưu vong ================= */
function debtLim(){return Math.max(mm(5),expenses().total*2)*(clanLv()>=3?1.5:1)}
function debtTick(){
  if(S.money>=0){if(S.debt){if(S.debt.stage)log('Gia tộc đã trả hết nợ, chủ nợ thôi tới cửa.','gd');S.debt=null}return}
  S.debt=S.debt||{since:S.t,stage:0,grace:0};const D=S.debt;
  if(S.t-D.since>=6&&S.money<-mm(1))S.money=Math.round(S.money*(clanLv()>=1?1.009:1.012));
  if(S.money>-debtLim())return;
  if((D.grace||0)>S.t||S.queue.some(q=>q.kind==='chuno'))return;
  if(S.t-D.since>=6||S.money<-debtLim()*3){D.stage++;D.grace=S.t+3;if(head())enqueue('chuno',S.head,{st:D.stage},true)}}
function assets(){const out=[];
  for(const g in S.kho)if(S.kho[g]>=1)out.push({k:'kho',g,n:`${fmt(S.kho[g])} ${GOODS[g].u} ${GOODS[g].n.toLowerCase()} trong kho`,v:Math.round(S.kho[g]*priceOf(g)*0.6)});
  if(S.farm.own>0)out.push({k:'land',n:`Một nửa ruộng, ${Math.ceil(S.farm.own/2)} mẫu`,v:Math.round(Math.ceil(S.farm.own/2)*landCost()*0.65)});
  S.biz.filter(b=>(b.own||'clan')==='clan').forEach(b=>out.push({k:'biz',id:b.id,n:BIZ[b.type].lv[b.lv][0],v:Math.round(bizValue(b)*0.7)}));
  const h=HH(mainHH());if(h&&h.home>0)out.push({k:'home',n:`Bán nhà, dọn xuống ${HOMES[h.home-1].n.toLowerCase()}`,v:Math.round(HOMES[h.home].cost*0.5)});
  return out}
function sellAsset(a){S.money+=a.v;
  if(a.k==='kho')S.kho[a.g]=0;
  if(a.k==='land'){const n=Math.ceil(S.farm.own/2);S.farm.own-=n;S.farm.lease=Math.min(S.farm.lease||0,S.farm.own);let over=allocated()-farmArea();for(const k of Object.keys(S.farm.alloc).reverse()){if(over<=0)break;const d=Math.min(over,S.farm.alloc[k]);S.farm.alloc[k]-=d;over-=d}}
  if(a.k==='biz'){const b=S.biz.find(x=>x.id===a.id);if(b){S.biz=S.biz.filter(x=>x!==b);const o=P(b.owner);if(o&&o.biz===b.id)unChu(o)}}
  if(a.k==='home'){const h=HH(mainHH());h.home--}
  log(`Bán ${a.n.toLowerCase()} trả nợ, được ${money(a.v)}.`,'hi')}
function chunoPopup(h,st){const D=S.debt;if(!D||S.money>=0){setTimeout(nextPopup,0);return}
  const owe=-S.money;const A=assets();const kids=alive().filter(p=>inClan(p)&&age(p)>=5&&age(p)<14&&!isHead(p));
  const servants=alive().filter(p=>inClan(p)&&!isHead(p)&&age(p)>=14&&age(p)<50&&!p.away&&!['quan','nguy'].includes(p.job));
  const brMoney=branches().reduce((s,id)=>s+Math.max(0,S.hh[id].money),0);
  const opts=[{l:'Xin khất thêm ít lâu',r:[{eq:0.6,khau:0.6,fame:0.3},42+st*9],y:x=>{D.grace=S.t+R(6,10);return 'Chủ nợ miễn cưỡng cho khất, nhưng tiền lãi vẫn chạy.'},n:x=>{D.grace=S.t+2+st*2;cf(-3,'Bị chủ nợ làm nhục');return 'Chủ nợ chửi bới ngay trước cổng, cả xóm kéo ra xem.'+fx(x,{tam:-6})}}];
  if(st>=2)opts.push({l:'Cả nhà làm công trả nợ, ăn uống kham khổ',s:'Một năm không bị đòi, nhưng ai cũng mệt mỏi',f:x=>{D.grace=S.t+12;alive().forEach(p=>{if(inClan(p))addStat(p,'tam',-4)});S.on=clamp(S.on-2,0,100);const v=mm(3)+Math.round(owe*0.05);S.money+=v;log('Cả nhà xoay xở làm công, nhịn ăn nhịn mặc để trả nợ dần.','hi');return `Làm lụng quần quật, trừ được ${money(v)}. Chủ nợ cho thư thả một năm.`}});
  A.slice(0,5).forEach(a=>opts.push({l:`Bán ${a.n.toLowerCase()} (${money(a.v)})`,f:x=>{sellAsset(a);D.grace=S.t+4;return `Gán ${esc(a.n.toLowerCase())} lấy ${money(a.v)}.`}}));
  if(brMoney>mm(2))opts.push({l:'Cầu cứu các chi phái',f:x=>{let got=0;branches().forEach(id=>{const H=S.hh[id];const L=branchLeader(id);const w=L?clamp(0.4+relOf(L,x)/150+(axv(L,'rong')-50)/120,0.1,0.9):0.3;if(H.money>0&&chance(w)){const v=Math.round(H.money*0.5);H.money-=v;S.money+=v;got+=v;if(L)addRel(L,x,-3)}});D.grace=S.t+4;return got?`Các chi gom góp được ${money(got)}.`:'Các chi đều kêu khó, không ai giúp.'}});
  if(st>=2&&servants.length)servants.slice(0,3).forEach(p=>opts.push({c:()=>!p.away&&inClan(p),l:`Cho ${p.given} đi ở đợ trừ nợ ba năm`,s:'Người đi ở mất ba năm, cả nhà mất mặt',f:x=>{const v=mm(18)+Math.round(owe*0.25);S.money+=v;p.away={type:'odo',until:S.t+36};addStat(p,'tam',-25);addRel(p,x,-25);cf(-6,'Người nhà phải đi ở đợ');D.grace=S.t+8;log(`${nameOf(p)} phải đi ở đợ ba năm để trừ nợ.`,'hi');return `${esc(p.given)} khăn gói sang nhà chủ nợ, trừ được ${money(v)}.`}}));
  if(st>=3&&S.t-D.since>=18&&kids.length)opts.push({c:()=>inClan(kids[0]),l:`Bán ${kids[0].given} cho nhà giàu`,s:'Chuyện cùng đường, cả đời ân hận',f:x=>{const k=kids[0];const v=mm(25)+Math.round(owe*0.2);S.money+=v;k.left='ban';k.leftT=S.t;alive().forEach(p=>{addStat(p,'tam',-15);if(k.parents.includes(p.id)){p.flags.griefUntil=S.t+36;p.oan=Math.min(100,(p.oan||0)+50)}});cf(-25,'Bán con cháu trừ nợ');S.on=clamp(S.on-20,0,100);D.grace=S.t+10;log(`Cùng đường, gia tộc phải bán ${nameOf(k)} cho nhà giàu.`,'hi');return `Tiếng khóc của ${esc(k.given)} vang cả xóm. Được ${money(v)}.`}});
  if(st>=4&&S.t-D.since>=36&&A.length<=1)opts.push({l:'Cả nhà bỏ xứ lưu vong',s:'Gia tộc tan tác, chấm hết',go:()=>confirmBox('Bỏ xứ lưu vong?','Cả nhà trốn nợ trong đêm, gia tộc tan tác. Ván chơi sẽ kết thúc.','Bỏ xứ',()=>exileEnd(1),()=>chunoPopup(h,st))});
  if(st>=4&&!A.length&&S.t-D.since>=36)seizeAll(st);if(S.over)return;
  choicePopup(h,'Nợ nần',st<=1?'Chủ nợ đến cửa':st===2?'Chủ nợ dọa kiện lên quan':'Cùng đường',`Gia tộc đang nợ ${money(owe)}${S.t-D.since>=6?', tiền lãi mỗi tháng một nặng':''}. ${st<=1?'Chủ nợ cho người đến đòi, lời lẽ còn giữ ý.':st===2?'Lần này chủ nợ mang theo văn tự, nói sẽ kiện lên huyện, đòi siết nhà siết ruộng.':'Của cải đã gần hết. Chủ nợ đòi người, đòi nhà, không còn đường lùi.'}`,opts)}
function seizeAll(st){const got=[];assets().forEach(a=>{if(S.money<0){sellAsset(a);got.push(a.n.toLowerCase())}});if(got.length){cf(-10,'Chủ nợ siết tài sản');S.on=clamp(S.on-8,0,100);log(`Chủ nợ cùng nha dịch kéo đến siết ${got.join(', ')}.`,'hi')}
  if((st||0)>=5&&S.money<-debtLim()*4)exileEnd()}
function exileEnd(tu){if(S.over)return;log('Nợ nần không trả nổi, cả nhà bỏ xứ lưu vong trong đêm.','hi');alive().forEach(p=>{p.left='luuvong';p.leftT=S.t});gameOver(tu?'Tự bỏ xứ trong đêm, cả nhà trốn nợ đi phương khác, không còn chỗ nào nhận là quê.':'Nợ nần chồng chất, của cải bị siết sạch, cả nhà phải bỏ xứ lưu vong.','Bỏ xứ lưu vong')}

/* ================= trẻ con: học ở đâu cũng lớn ================= */
const SPEC_D={cha:'Cha mẹ giỏi gì thì dạy nấy, học cả chữ lẫn nghề nhà, không tốn tiền',tuhoc:'Tự đọc sách mượn, ai chăm thì tiến nhanh',viecnha:'Đỡ đần việc nhà, nhà bớt chi tiêu, thân thể và tính nết vững vàng',
  daychu:'Mời thầy đồ về dạy chữ riêng trong nhà, học kín đáo trong khuê phòng, không phải ra cổng',hocviec:'Theo một người thợ, người buôn trong vùng học nghề hợp với mình',gui:'Gửi vào cơ sở làm ăn của gia tộc để người ta chỉ bảo, có ít tiền công'};
const BIZJOB={loren:'tho_ren',quantra:'tieunhi',tiem:'tieunhi',xuong:'tho',yquan:'y',truong:'su',voquan:'tieu',tieucuc:'tieu',ganhhat:'nghe',thuyen:'ngu',trai:'chan'};
function schoolCan62(c,k){const a=age(c);
  if(k==='cha')return S.people.some(p=>c.parents.includes(p.id)&&inClan(p)&&!p.away&&age(p)>=18);
  if(k==='tuhoc')return c.tri>=30||axv(c,'cc')>=55;
  if(k==='gui')return S.biz.length>0;
  return true}
function apprJob(c,k){if(k==='gui'){const b=S.biz[0];return b?(BIZJOB[b.type]||'tieunhi'):'tieunhi'}
  return STARTJOBS.filter(id=>meets(c,id)||age(c)<16).map(id=>[id,wishScore(c,id)]).sort((a,b)=>b[1]-a[1])[0][0]}
function kidLearn(...a){return ENGX.fn.kidLearn(...a)}

/* ================= vợ chồng: tình cảm, bất hòa, ngoại tình, ly hôn ================= */
const loveWord=v=>v>=80?'Mặn nồng':v>=60?'Thương yêu':v>=40?'Êm ấm':v>=20?'Nhạt nhẽo':'Lạnh như băng';
function setLove(a,b,free){const v=free?R(62,85):clamp(28+compat(a,b)*1.5+((a.mi+b.mi)/2-50)/5+R(-10,10),5,60);a.love=b.love=Math.round(v)}
function loveTick(){alive().forEach(a=>{const b=spouseOf(a);if(!b||!inClan(b)||a.id>b.id)return;
  if(a.love==null)a.love=b.love=clamp(Math.round(38+compat(a,b)*1.5+relOf(a,b)/4),10,85);
  if((a.flags.sepUntil||0)>S.t)return;
  const kids=kidsOf(a).filter(k=>k.parents.includes(b.id)&&k.dead==null).length;
  const vice=p=>(p.habits.includes('thanhlau')?vlv(p,'thanhlau')/7:0)+(p.habits.includes('donhau')?vlv(p,'donhau')/9:0)+(p.habits.includes('bac')?vlv(p,'bac')/15:0);
  const t=42+compat(a,b)*1.2+((a.mi+b.mi)/2-50)/6+Math.min(12,kids*3)+(a.eq+b.eq-100)/12-(S.money<0?6:0)-vice(a)-vice(b)-(a.flags.ngoai||b.flags.ngoai?15:0);
  const v=clamp(a.love+(clamp(t,0,100)-a.love)*0.015+(Math.random()-0.5)*1.4,0,100);a.love=b.love=v;
  ensurePersona(a);ensurePersona(b);a.rel[b.id]=relOf(a,b)+(v-relOf(a,b))*0.02;b.rel[a.id]=relOf(b,a)+(v-relOf(b,a))*0.02;
  if(v<20)a.flags.lowL=(a.flags.lowL||0)+1;else a.flags.lowL=Math.max(0,(a.flags.lowL||0)-2);
  if(a.flags.lowL>=12&&!((a.flags.lyT||0)>S.t)&&head()){a.flags.lyT=S.t+36;enqueue('ly',S.head,{a:a.id,b:b.id})}
  [a,b].forEach(p=>{const o=p===a?b:a;if(p.flags.ngoai){if(chance(0.04)){p.flags.ngoaiLo=1;enqueue('ev',o.id,{ev:'v62_ngoai_tinh_lo',data:{who:p.id}})}if(S.t-p.flags.ngoai>36&&chance(0.05))p.flags.ngoai=0;return}
    if(age(p)<18||age(p)>58||p.away)return;
    const pr=0.0011*(v<35?2.2:v>70?0.25:1)*(axv(p,'tiet')<35?1.6:1)*(p.habits.includes('thanhlau')?2.5:1)*(p.mi>=70?1.3:1)*(p.g==='nữ'?0.55:1)*(rule('nghiem')?0.7:1);
    if(chance(pr))p.flags.ngoai=S.t})})}
function groundsOf(w,h){const g=[];const sons=kidsOf(w).filter(k=>k.g==='nam'&&k.dead==null&&k.parents.includes(h.id));
  if(!sons.length&&age(w)>=40)g.push('votu');if(w.flags.dam)g.push('dam');
  if(S.people.filter(p=>h.parents.includes(p.id)&&inClan(p)).some(p=>relOf(w,p)<=-30))g.push('batsu');
  if(axv(w,'hd')>=70&&axv(w,'diem')<=35)g.push('khau');if(w.habits.includes('trom'))g.push('dao');if(w.flags.ghen||has(w,'danghi'))g.push('do');if(w.cap.suc<35)g.push('tat');return g}
function batkhuOf(w){const g=[];if(w.flags.tangCM)g.push('tang');if(w.marTier!=null&&tierIdx()-w.marTier>=2)g.push('ngheo');if(w.flags.coi)g.push('coi');return g}
function lyPopup(hd,it){const a=P(it.a),b=P(it.b);if(!a||!b||!inClan(a)||!inClan(b)||a.spouse!==b.id){setTimeout(nextPopup,0);return}
  const self=isHead(a)||isHead(b);
  choicePopup(hd,'Phân xử',`${a.given} và ${b.given} bất hòa`,`Vợ chồng ${esc(a.given)} và ${esc(b.given)} lạnh nhạt với nhau đã hơn một năm. ${self?'Chuyện của chính gia chủ, cả họ đang nhìn.':'Hai người đến xin gia chủ phân xử.'}`,[
    {l:'Hòa giải, khuyên nhủ',r:[{eq:0.7,khau:0.5},48+(20-a.love)],y:x=>{a.love=b.love=Math.min(100,a.love+22);a.flags.lowL=0;return 'Nói hết nỗi lòng, hai người nhìn nhau rơi nước mắt, hứa làm lại.'},n:x=>{a.love=b.love=Math.max(0,a.love-4);return 'Hòa giải không thành, mỗi người một phòng.'}},
    {l:'Cho ly thân một thời gian',s:'Không sinh con trong lúc này',f:x=>{const u=S.t+R(12,30);a.flags.sepUntil=b.flags.sepUntil=u;a.flags.lowL=0;const o=b.inLaw?b:a.inLaw?a:null;if(o&&o.g==='nữ'&&!o.away)o.away={type:'sep',until:u};return `Hai người tạm xa nhau${o&&o.away?', '+esc(o.given)+' về nhà mẹ đẻ':''}. Hết hạn sẽ tính tiếp.`}},
    {l:'Cho ly hôn',go:()=>divorcePopup(hd,a,b)},
    {l:'Cấm ly hôn, bắt sống cho trọn đạo',f:x=>{S.on=clamp(S.on+2,0,100);[a,b].forEach(p=>addStat(p,'tam',-8));a.love=b.love=Math.max(0,a.love-4);a.flags.lowL=6;return 'Hai người cúi đầu nghe lệnh, nhưng nhà như có bóng ma.'}}])}
function divorcePopup(hd,a,b){const out=b.inLaw?b:a.inLaw?a:b;const stay=out===a?b:a;const wife=out.g==='nữ'?out:null;
  const G0=wife?groundsOf(wife,stay):[];const BK=wife?batkhuOf(wife):[];const mutual=a.love<30;const kidsS=kidsOf(out).filter(k=>inClan(k)&&age(k)<7);
  const gtx=G0.length?`Theo lệ thất xuất, có thể bỏ vợ vì: ${G0.map(k=>THATXUAT[k].toLowerCase()).join(', ')}.`:'';const btx=BK.length?` Nhưng có lẽ tam bất khứ: ${BK.map(k=>BATKHU[k].toLowerCase()).join(', ')}, bỏ thì trái đạo.`:'';
  const opts=[];
  if(mutual)opts.push({l:'Hòa ly: hai bên thuận tình chia tay',s:'Hợp lệ, ít điều tiếng',f:x=>divorce(out,stay,'hoaly',false)},
    ...(kidsS.length?[{l:'Hòa ly, cho mẹ mang con nhỏ theo',s:`${kidsS.length} đứa dưới 7 tuổi`,c:()=>out.g==='nữ',f:x=>divorce(out,stay,'hoaly',true)}]:[]));
  if(wife&&G0.length)opts.push({l:`Viết hưu thư bỏ vợ: ${THATXUAT[G0[0]].toLowerCase()}`,s:BK.length?'Trái tam bất khứ, mang tiếng bạc tình':'Đúng lệ thất xuất',f:x=>divorce(out,stay,BK.length?'trai':'thatxuat',false)});
  if(wife&&!G0.length&&!mutual)opts.push({l:'Cứ bỏ vợ dù không có lý do',s:'Trái lệ, cả họ chê trách',f:x=>divorce(out,stay,'trai',false)});
  if(!wife)opts.push({l:`Để ${out.given} rời khỏi gia tộc`,s:'Con rể ra đi, con cái ở lại',f:x=>divorce(out,stay,mutual?'hoaly':'trai',false)});
  opts.push({l:'Thôi, để nghĩ lại',f:x=>'Chưa quyết.'});
  choicePopup(hd,'Ly hôn',`Ly hôn: ${a.given} và ${b.given}`,`${gtx}${btx}${mutual?' Cả hai đều đã cạn tình, có thể hòa ly.':''} Người rời đi là ${esc(nameOf(out))}, mang theo tiền riêng của mình.`,opts,null,{who:a.id,oid:b.id})}
function divorce(out,stay,mode,takeKids){
  sphEnd(out,stay.id,'ly');sphEnd(stay,out.id,'ly');
  out.left='lyhon';out.leftT=S.t;out.spouse=null;stay.spouse=null;stay.love=out.love=null;stay.flags.divorced=S.t;out.flags.divorced=S.t;
  if(out.biz){const b=bizOf(out);if(b)b.owner=null;out.biz=null}
  Object.keys(CLANOFF).forEach(k=>{if(S.coff[k]===out.id)S.coff[k]=null});
  const kids=kidsOf(out).filter(k=>inClan(k));let tk='';
  if(takeKids){const sm=kids.filter(k=>age(k)<7);sm.forEach(k=>{k.left='theome';k.leftT=S.t});tk=` ${sm.length} đứa con nhỏ theo mẹ.`}
  kids.filter(k=>inClan(k)).forEach(k=>{const bad=out.habits.some(h=>['donhau','ruou'].includes(h)&&vlv(out,h)>=40);addStat(k,'tam',bad?4:-12);if(!bad)addRel(k,stay,-6);shiftAx(k,bad?{dl:2}:{hd:-3,ht:-2})});
  let d=0;if(mode==='hoaly')d=-2;else if(mode==='thatxuat')d=-3;else d=-15;cf(d,mode==='trai'?'Ly hôn trái lệ':'Ly hôn');S.on=clamp(S.on+(mode==='trai'?-8:-3),0,100);
  if(mode==='trai'&&out.g==='nữ')addStat(stay,'tam',-4);
  log(`${nameOf(stay)} và ${nameOf(out)} ${mode==='hoaly'?'hòa ly':'ly hôn'}. ${nameOf(out)} rời khỏi gia tộc.${tk}`,'hi');
  return `${esc(out.given)} thu dọn đồ đạc, lặng lẽ ra khỏi cổng.${tk}${mode==='trai'?' Người ngoài chê gia tộc bạc tình.':''} Từ nay ${esc(stay.given)} có thể lập gia thất mới.`}

/* ---------- con gái gả đi vẫn ở cây gia phả ---------- */
function marryOut(c,p){dutTinh(c,p);c.left='xuatgia';c.leftT=S.t;c.outSp={n:nameOf(p),sur:p.surname,tier:p.needT||0,t0:tierIdx(),kids:0,son:0};outLink(c,p);const got=Math.round(p.fee*0.6);S.money+=got;cf(3,'Gả con gái');S.hung=clamp(S.hung+2,0,100);
  (S.inlaws=S.inlaws||[]).push({sur:p.surname,tier:p.needT||0,pid:c.id,t:S.t});log(`${nameOf(c)} xuất giá về nhà họ ${p.surname}, nhà trai đưa sính lễ ${money(got)}.`,'gd')}
function outsTick(){const outs=S.people.filter(p=>p.dead==null&&p.left&&!['luuvong'].includes(p.left));
  outs.forEach(p=>{const a=Math.floor((S.t-p.born)/12);if(a>58&&chance(0.0012*(a-50))){p.dead=S.t;ledAdd('chet',[p.id],{cause:'tuổi già'},{m:false});if(p.left==='xuatgia')log(`Tin từ nhà họ ${p.outSp?p.outSp.sur:'bên chồng'}: ${nameOf(p)} đã qua đời, hưởng ${a} tuổi.`,'hi');return}
    if(!head())return;
    if(p.left==='xuatgia'){xgYear(p);const yrs=(S.t-(p.leftT||S.t))/12;if(chance(0.0025*(yrs<10?2:0.4))){const ev=xgPick(p);if(ev)enqueue('ev',S.head,{ev,data:{xg:p.id}})}}
    if(['expelled','botron','tumat'].includes(p.left)&&S.t-(p.leftT||S.t)>=36&&a<70&&chance(0.002))enqueue('ev',S.head,{ev:'v62_tro_ve',data:{xg:p.id}})})}
function comeHome(p,kid){p.left=null;p.leftT=null;p.hh=mainHH();p.spouse=null;p.flags.divorced=S.t;p.away=null;
  if(kid&&Math.floor((S.t-p.born)/12)>=18&&Math.floor((S.t-p.born)/12)<=44){const pa=Math.floor((S.t-p.born)/12);const k=mkPerson({g:chance(0.5)?'nam':'nữ',surname:(p.outSp&&p.outSp.sur)||pick(SURN),age:Math.max(1,Math.min(R(2,8),pa-16)),young:true,hh:mainHH()});k.parents=[p.id];k.gen=(p.gen||1)+1;k.ngoai=1;ensurePersona(k);S.people.push(k)}}

/* ================= trục xuất, từ mặt ================= */
function expelScope(c,sc){let L=[c];
  if(sc==='hh'){const sp=spouseOf(c);if(sp&&inClan(sp))L.push(sp);const desc=p=>kidsOf(p).filter(k=>inClan(k)).forEach(k=>{L.push(k);const s2=spouseOf(k);if(s2&&inClan(s2)&&s2.inLaw)L.push(s2);desc(k)});desc(c)}
  if(sc==='chi')L=alive().filter(p=>p.hh===c.hh);
  return [...new Set(L)].filter(p=>!isHead(p))}
function expelPopup2(c){const hd=head();if(!hd)return;const br=c.hh!==mainHH();
  const bad=c.fame<0||c.habits.some(h=>['bac','thanhlau','xahoa','trom'].includes(h)&&vlv(c,h)>=40)||traitsOf(c).some(t=>['thamlam','gianxao'].includes(t))||(c.oan||0)>=70;
  const go=sc=>()=>{const L=expelScope(c,sc);confirmBox(`Trục xuất ${L.length} người?`,`${L.map(p=>esc(p.given)).join(', ')} sẽ bị xóa tên khỏi gia phả chính. Việc này khó mà rút lại.`,'Trục xuất',()=>{O.hidden=true;M.innerHTML='';doExpel(L,bad);closeModal()},closeModal)};
  const opts=[{l:`Chỉ trục xuất ${c.given}`,go:go('one')}];
  if(spouseOf(c)||kidsOf(c).some(inClan))opts.push({l:`Trục xuất cả nhà ${c.given}`,s:`${expelScope(c,'hh').length} người: vợ chồng, con cháu`,go:go('hh')});
  if(br)opts.push({l:`Trục xuất cả ${HH(c.hh).name}`,s:`${expelScope(c,'chi').length} người`,go:go('chi')});
  opts.push({l:'Thôi, cho thêm một cơ hội',f:()=>'Tên vẫn còn trên gia phả. Người có lỗi cúi đầu rất lâu rồi mới lui ra.'+fx(c,{tam:-6,ax:{ht:2}})});
  choicePopup(hd,'Gia pháp',`Trục xuất ${nameOf(c)}?`,`Mở từ đường, gạch tên khỏi gia phả. ${bad?'Người này quả có nhiều điều tiếng, cả họ sẽ hiểu.':'Người này chưa làm gì quá đáng, cả nhà sẽ thấy bất công.'} Vợ hay chồng không bị trục xuất thì được tự do tái giá.`,opts)}
function doExpel(L,bad){const ids=new Set(L.map(p=>p.id));
  L.forEach(p=>{p.left='expelled';p.leftT=S.t;if(p.biz){const b=bizOf(p);if(b)b.owner=null;p.biz=null}Object.keys(CLANOFF).forEach(k=>{if(S.coff[k]===p.id)S.coff[k]=null});
    const sp=spouseOf(p);if(sp&&!ids.has(sp.id)&&inClan(sp)){if(sp.inLaw&&(sp.love||40)>=55&&chance(0.6)){sp.left='theochong';sp.leftT=S.t;log(`${nameOf(sp)} đi theo ${p.given}.`)}else{sphEnd(sp,p.id,'ly');sphEnd(p,sp.id,'ly');sp.spouse=null;p.spouse=null;sp.flags.divorced=S.t}}});
  alive().forEach(q=>{if(L.some(p=>p.parents.includes(q.id)||q.parents.includes(p.id))){addStat(q,'tam',-12);if(!bad)q.oan=Math.min(100,(q.oan||0)+25)}});
  const n=L.length;if(bad){S.on=clamp(S.on+4,0,100);cf(3,'Giữ nghiêm gia phong')}else{S.on=clamp(S.on-6-n*2,0,100);cf(-4-n,'Trục xuất bất công')}
  log(`${L.map(p=>nameOf(p)).join(', ')} bị trục xuất khỏi gia tộc.`,'hi')}
function tumatCheck(){alive().forEach(k=>{if(k.inLaw||age(k)<16||(k.flags.tmT||0)>S.t)return;S.people.filter(p=>k.parents.includes(p.id)&&inClan(p)).forEach(p=>{
  if(relOf(p,k)<=-60&&relOf(k,p)<=-45&&head()&&chance(0.25)){k.flags.tmT=S.t+60;enqueue('tumat',S.head,{p:p.id,k:k.id})}})})}
function tumatPopup(hd,it){const p=P(it.p),k=P(it.k);if(!p||!k||!inClan(p)||!inClan(k)){setTimeout(nextPopup,0);return}
  const pw=p.g==='nam'?'cha':'mẹ';
  choicePopup(hd,'Gia sự',`${p.given} muốn từ ${k.given}`,`${esc(nameOf(p))} tuyên bố không nhận ${esc(k.given)} là con nữa. ${esc(k.given)} cũng chẳng coi ${pw} ra gì. Luật xưa coi con bất hiếu là tội nặng trong mười tội ác, nhưng cha mẹ quá khắt khe cũng chẳng phải lẽ.`,[
    {l:'Gọi hai bên ra hòa giải',r:[{eq:0.7,khau:0.5},55],y:x=>{addRel(p,k,45);addRel(k,p,40);return `${esc(k.given)} quỳ xuống xin lỗi, ${pw} ôm con mà khóc.`},n:x=>{addRel(p,k,-5);return 'Hai bên càng nói càng xa.'}},
    {l:'Trị tội bất hiếu',f:x=>{if(obey(k)>=35){shiftAx(k,{ht:12});addRel(p,k,15);S.on=clamp(S.on+3,0,100);return `${esc(k.given)} bị phạt quỳ ở từ đường ba ngày, từ đó không dám hỗn.`+fx(k,{tam:-15,fame:-5})}
      k.left='botron';k.leftT=S.t;S.on=clamp(S.on-6,0,100);log(`${nameOf(k)} bỏ nhà ra đi, không chịu nhận tội.`,'hi');return `${esc(k.given)} không chịu tội, bỏ nhà ra đi ngay trong đêm.`}},
    {l:'Chấp thuận cho từ mặt',s:married(k)?'Ra ở riêng, không qua lại':'Bị gạch tên khỏi gia phả',f:x=>{k.flags.tumat=p.id;ensurePersona(p);ensurePersona(k);p.rel[k.id]=-90;k.rel[p.id]=-90;cf(-4,'Cha con từ mặt');
      if(married(k)){const id=newBranch(k,0,Math.max(0,k.purse));k.purse=0;[k,spouseOf(k),...kidsOf(k).filter(q=>inClan(q)&&age(q)<18)].filter(Boolean).forEach(q=>q.hh=id);return `${esc(k.given)} dọn ra túp lều riêng, từ nay không bước qua cổng nhà ${pw} nữa.`}
      k.left='tumat';k.leftT=S.t;return `Tên ${esc(k.given)} bị gạch khỏi gia phả chính.`}},
    {l:'Mặc kệ',f:x=>{S.on=clamp(S.on-3,0,100);return 'Chuyện cha con cứ âm ỉ.'}}])}

/* ================= sinh nở: nghỉ hồi sức, gia quy số con ================= */
const kidCap=()=>rule('han3')?3:rule('han5')?5:99;
function canConceive(c){if((c.flags.ppUntil||0)>S.t)return false;
  {const cap=kidCap();if(cap<99&&kidsOf(c).filter(k=>k.dead==null&&!k.adopted).length>=cap)return false} /* v6.5.4: gia quy số con là tuyệt đối */if((c.flags.sepUntil||0)>S.t)return false;if(c.suc<Math.min(60,c.cap.suc*0.75))return false;return true}
function overBirth(m){const n=kidsOf(m).filter(k=>k.dead==null&&!k.adopted).length;if(n>kidCap()&&head())enqueue('vuotsinh',S.head,{m:m.id,n})}
function vuotsinhPopup(hd,it){const m=P(it.m);if(!m){setTimeout(nextPopup,0);return}const sp=spouseOf(m);const fine=mm(15);
  choicePopup(hd,'Gia quy',`Sinh vượt gia quy`,`${esc(nameOf(m))} vừa sinh đứa thứ ${it.n}, quá số con gia quy cho phép là ${kidCap()}. Cả họ nhìn xem gia chủ xử thế nào.`,[
    {l:`Phạt tiền riêng (${money(fine)})`,f:x=>{const pay=[m,sp].filter(Boolean);pay.forEach(p=>p.purse-=Math.round(fine/pay.length));S.money+=fine;pay.forEach(p=>{addRel(p,hd,-6)});S.on=clamp(S.on+1,0,100);return 'Nộp phạt vào công quỹ, gia quy được giữ.'}},
    {l:'Phạt quỳ từ đường',f:x=>{[m,sp].filter(Boolean).forEach(p=>{addStat(p,'tam',-8);shiftAx(p,{ht:2})});return 'Hai vợ chồng quỳ trước bàn thờ tổ tiên nhận lỗi.'}},
    {l:'Châm chước lần này',f:x=>{S.on=clamp(S.on-3,0,100);return 'Có người lẩm bẩm gia quy chỉ để làm cảnh.'}}])}

/* ================= gia quy động ================= */
function ruleSlots(...a){return ENGX.fn.ruleSlots(...a)}
function ruleState(...a){return ENGX.fn.ruleState(...a)}
function ruleReq(...a){return ENGX.fn.ruleReq(...a)}
function ruleClash(...a){return ENGX.fn.ruleClash(...a)}
function ruleWhy(...a){return ENGX.fn.ruleWhy(...a)}
function addRule(...a){return ENGX.fn.addRule(...a)}
/* ================= v6.4.1.5: họ gốc · hộ · chi họ ================= */
/* Ba khái niệm tách riêng: họ gốc (p.bf: họ sinh ra; người trong họ thì là họ mình, dâu rể thì là họ bên kia, có cid nếu là một họ trong vùng),
   hộ đang sống (p.hh), chi họ (S.hh[id].br, mặc định trùng với hộ; bản 6.4.1.6 sẽ cho một chi có nhiều hộ ở nơi khác). */
const brOf=p=>{const h=S.hh[p.hh];return h&&h.br||p.hh};
const birthOf=p=>p.bf||(p.inLaw?{sur:p.surname}:{sur:S.surname,own:1});
/* ================= v6.4.1.5: quan hệ giữa các họ ================= */
/* Mỗi họ khác (họ trong vùng, danh gia, bốn đại gia) có: rel hảo cảm (-100..100), oan thù oán (0..100, nhớ qua đời gia chủ),
   hon số lần thông gia, canh cảnh giác, gp gia phong, nhg số lần nhà mình đã nhường, book sổ ân oán. Uy tín và lợi ích suy từ danh vọng và làm ăn chung. */
const GP={trongle:{n:'Trọng lễ',y:8,d:'coi trọng lễ nghĩa, ghét kẻ thất lễ'},nhanhau:{n:'Nhân hậu',y:15,d:'dễ tha thứ, hay giúp người'},hamloi:{n:'Hám lợi',y:-5,gift:1.6,d:'việc gì cũng tính lời lỗ, của biếu dễ mua lòng'},
  ngangnguoc:{n:'Ngang ngược',y:-15,d:'cậy thế lấn người'},thucuu:{n:'Thủ cựu',y:0,d:'giữ nếp cũ, khó đổi ý'},trongvo:{n:'Trọng võ',y:-5,d:'phục kẻ mạnh, khinh kẻ yếu'}};
const GPK=Object.keys(GP);
const REL_B=[[70,'Tri kỷ'],[50,'Đồng minh'],[25,'Mến'],[-15,'Xa lạ'],[-45,'Bất hòa'],[-80,'Thù oán'],[-100,'Cực đoan'],[-101,'Một sống một còn']];
const relBandN=r=>(REL_B.find(([v])=>r>=v)||REL_B[REL_B.length-1])[1];
const relBandK=r=>r>=70?'trike':r>=50?'dongminh':r>=25?'men':r>-15?'xala':r>-45?'bathoa':r>-80?'thuoan':r>-100?'cucdoan':'songcon';
function relEns(...a){return ENGX.fn.relEns(...a)}
const relBase=o=>-(o.oan||0)*0.4+Math.min(3,o.hon||0)*8;
function relBook(...a){return ENGX.fn.relBook(...a)}
function relRefs(...a){return ENGX.fn.relRefs(...a)}
const ctierC=c=>c.house?c.house.tier:c.fame>=120?3:c.fame>=60?2:c.fame>=20?1:0;
const ctierOf=(I)=>I.t==='H'?(I.tier||5):I.obj.house?I.obj.house.tier:I.fame>=120?3:I.fame>=60?2:I.fame>=20?1:0;
function rinfo(r){const I=hinfo(r);if(!I)return null;const o=relEns(I.obj);I.gp=o.gp;I.gpN=GP[o.gp].n;I.gpD=GP[o.gp].d;I.tier=ctierOf(I);I.oan=o.oan;I.hon=o.hon;I.canh=o.canh;I.nhg=o.nhg;I.book=o.book;
  I.diff=I.tier-tierIdx();I.dir=I.diff>=1?'up':I.diff<=-1?'down':'eq';I.band=relBandK(I.rel);I.bandN=relBandN(I.rel);I.ref=r;
  I.rel0=v=>{const b0=o.rel;o.rel=clamp(o.rel+v,-100,100);o.last=S.t;I.rel=o.rel;if(RELTR&&o.rel!==b0)RELTR.push([I.name,o.rel-b0]);return v};I.addOan=v=>{o.oan=clamp(o.oan+v,0,100);I.oan=o.oan};I.log=t=>relBook(o,t);return I}
/* nhường nhịn: thành bại theo EQ người ra mặt, chênh lệch địa vị, gia phong bên kia, hảo cảm hiện tại, số lần đã nhường, lễ vật */
function yieldT(I,gift){const G0=GP[I.gp]||GP.thucuu;return clamp(55-(tierIdx()-I.tier)*8-G0.y-I.rel/4+(I.nhg||0)*6-(gift?12*(G0.gift||1):0),15,95)}
function yieldOpts(I,c){const cost=mm(30+I.tier*20);const ok=(gift)=>x=>{if(gift)S.money-=cost;I.rel0(gift?14:10);I.addOan(-6);I.obj.nhg=Math.max(0,(I.obj.nhg||0)-1);return 'Bên kia nguôi giận, chuyện tạm êm.'+fx(x,{tam:-2})};
  const bad=(gift)=>x=>{if(gift)S.money-=cost;I.obj.nhg=(I.obj.nhg||0)+1;I.rel0(-4);return 'Nhường mà họ được thể lấn tới.'+fx(x,{tam:-5,fame:-2})};
  return [{l:'Nhường nhịn, chịu thiệt một phen',s:'Hòa hoãn; nhường mãi thì họ lấn tới',ax:{diem:1,rong:1},r:[{eq:1,khau:0.5},yieldT(I,false)],y:ok(false),n:bad(false)},
    {l:`Nhường nhịn kèm lễ vật (${money(cost)})`,s:'Dễ êm chuyện hơn',ax:{diem:1},c:()=>S.money>=cost,r:[{eq:1,khau:0.5},yieldT(I,true)],y:ok(true),n:bad(true)}]}
/* mỗi tháng: có thể có một chuyện với một họ khác, chọn theo mức hảo cảm và chênh lệch địa vị */
function relTick(...a){return ENGX.fn.relTick(...a)}
/* một sống một còn: thắng thì nhà kia suy tàn, dời đi; thua thì hết game */
function relWin(...a){return ENGX.fn.relWin(...a)}
function relLose(...a){return ENGX.fn.relLose(...a)}
/* dâu rể từ một họ trong vùng: hai họ thành thông gia */
const MAR_N={mondang:'Môn đăng hộ đối',chinhtri:'Hôn nhân chính trị',loiich:'Hôn nhân lợi ích',cuongep:'Hôn nhân cưỡng ép',sasut:'Kết thân với nhà sa sút',traon:'Hôn nhân trả ơn',thuong:'Hôn nhân thông thường'};
function marKind(c,tier,cl){const d=(tier||0)-tierIdx();if(cl&&cl.rel>=70)return 'traon';if(axv(c,'dl')>=70&&chance(0.4))return 'cuongep';
  if(alive().some(p=>inClan(p)&&p.job==='quan'&&p.lv>=4)&&d>=1)return 'chinhtri';if(d<=-2)return 'sasut';if(Math.abs(d)<=0)return 'mondang';if(d>=1)return 'loiich';return 'thuong'}
/* v6.5.2: nơi một người đang thực sự ở: nơi nhậm chức, nơi theo cha/chồng đi làm quan, chi họ xa, hoặc nhà chính */
/* d.1.5.73: sự kiện gả đi, ở rể ghi đủ họ nhà bên kia như đường mai mối */
function goOut(c){let s;do{s=pick(SURN)}while(s===c.surname||s==='Nguyễn');c.left='xuatgia';c.leftT=S.t;c.outSp={n:'con nhà họ '+s,sur:s,tier:Math.min(6,tierIdx()+2),t0:tierIdx(),kids:0,son:0};outLink(c,{surname:s,needT:Math.min(6,tierIdx()+2)});return s}
function whereP(c){const ok=p=>p&&PROV[p]?p:null;
  return (c.pst&&ok(c.pst.p))||(c.away&&c.away.type==='jh'&&ok(c.away.p))||(c.away&&c.away.type==='follow'&&ok(c.away.p))||(S.hh&&S.hh[c.hh]&&S.hh[c.hh].far&&ok(S.hh[c.hh].p))||(S.loc&&S.loc.p)}
const awayFromHome=c=>inClan(c)&&S.loc&&whereP(c)!==S.loc.p;
function clanBySur(sur,pv){if(!S.w||!S.loc||!sur)return null;return w_clans(pv||S.loc.p).find(c=>c.sur===sur)||null}
function inlawLink(c,p){p.bf={sur:p.surname};c.flags.wedT=S.t;p.flags.wedT=S.t;const cl=clanBySur(p.surname,whereP(c));
  const k=marKind(c,p.famT||0,cl);c.marT=p.marT=k;if(k==='cuongep')addStat(c,'tam',-10);
  if(cl){relEns(cl);p.bf.cid=cl.id;p.bf.p=whereP(c);cl.hon++;cl.rel=clamp(cl.rel+12,-100,100);relBook(cl,`${nameOf(c)} cưới người họ ${cl.sur}`)}}
/* d.1.5.141 (Tin 82: họ Hạng là nhà vợ mà lời kể coi như người lạ): chuyện với một họ đã có dâu rể đang sống với nhà mình thì nói rõ */
function thongGiaCau(id,d){const cid=d&&(d.cl||(d.rr&&d.rr.t==='C'&&d.rr.id));if(!cid||!/^(w63|w631|rg)_/.test(id))return '';
  const p=alive().find(q=>inClan(q)&&q.bf&&q.bf.cid===cid)||S.people.find(q=>q.dead==null&&q.outSp&&q.outSp.cid===cid);if(!p)return '';
  return p.bf&&p.bf.cid===cid?` Đây là nhà mẹ đẻ của ${esc(nameOf(p))}, hai nhà vốn là thông gia.`:` Đây là nhà chồng của ${esc(nameOf(p))}, hai nhà vốn là thông gia.`}
function outLink(c,p){const cl=clanBySur(p.surname,whereP(c));const k=marKind(c,p.needT||0,cl);c.marT=k;
  if(cl){relEns(cl);c.outSp.cid=cl.id;c.outSp.p=whereP(c);cl.hon++;cl.rel=clamp(cl.rel+15,-100,100);relBook(cl,`Gả ${nameOf(c)} về họ ${cl.sur}`)}}
/* thế đứng của con gái đã gả đi ở nhà chồng */
function xgStand(p){const o=p.outSp||{};ensurePersona(p);const tal=((p.tri||40)+(p.eq||40)+(p.mi||40))/3;const vir=(axv(p,'ht')+axv(p,'thanh')+axv(p,'rong')+axv(p,'tiet'))/4;
  const cl=o.cid?w_clan(o.p,o.cid):null;
  return clamp(tal*0.35+vir*0.3+(o.son?15:0)+(tierIdx()-(o.tier||0))*10+(alive().some(q=>inClan(q)&&q.job==='quan')?8:0)+(cl?cl.rel/5:0)+({mondang:5,traon:10,sasut:8,cuongep:-10,loiich:-3}[p.marT]||0)-(o.coi?15:0),0,100)}
function xgYear(p){if(S.t%12!==0)return;const o=p.outSp;if(!o)return;const a=Math.floor((S.t-p.born)/12);if(a<45&&chance(0.22)){o.kids=(o.kids||0)+1;if(chance(0.5))o.son=(o.son||0)+1}}
function xgPick(p){const st=xgStand(p);const o=p.outSp||{};const yrs=(S.t-(p.leftT||S.t))/12;const L=[];
  const cause=(yrs>=5&&!o.kids)||(tierIdx()<(o.t0??tierIdx())-1)||(o.cid&&(w_clan(o.p,o.cid)||{}).rel<=-15)||(o.coi&&o.nhin);
  L.push(['v62_xg_ve_tham',2],['xg_qua_tet',1.2]);
  if(st>=60)L.push(['xg_chu_mau',yrs>=12?1.5:0.2],['xg_chau_ngoai',o.kids?1:0],['xg_thong_gia_giup',1]);
  if(st<45)L.push(['v62_xg_bi_bat_nat',st<30?1.6:0.8],['v62_xg_thong_gia_nho',0.8]);else L.push(['v62_xg_thong_gia_nho',0.4]);
  if(st<40&&cause&&!o.back)L.push(['v62_xg_ly_hon_ve',0.8]);
  if(o.cid)L.push(['xg_nha_chong_nan',0.3]);
  /* d.1.5.73: người đi ở rể không bị mẹ chồng hắt hủi, không bị trả về */
  const TRAI=['v62_xg_ve_tham','xg_qua_tet','xg_thong_gia_giup','v62_xg_thong_gia_nho','xg_nha_chong_nan'];
  const ok=L.filter(([id,w])=>w>0&&EVMAP[id]&&(p.g!=='nam'||TRAI.includes(id)));if(!ok.length)return null;let tot=ok.reduce((s,x)=>s+x[1],0),r=Math.random()*tot;for(const [id,w] of ok){r-=w;if(r<=0)return id}return ok[0][0]}
/* ================= v6.4.1.6: chi họ xa ================= */
/* S.hh[id].p là tỉnh chi đang ở (không có thì ở cùng nhà chính), far: chi ở xa, gan: mức gắn bó với chính họ (0..100),
   st: 'tuquan' tự quản (mặc định) hoặc 'doclap' độc lập (không nộp gì, chính họ không sai bảo được), off: người làm quan đã lập chi */
function farBranch(c,p,mem){
  /* v6.7.0: trưởng một chi xa dời tới nơi khác thì dời chính hộ đó, không lập hộ mới; nhà ruộng ở nơi cũ bán đi */
  const oh=S.hh[c.hh];
  if(oh&&oh.far&&c.hh!==mainHH()){const Lr=branchLeader(c.hh);if(Lr&&Lr.id===c.id){const from=oh.p;let sold=0;
    if(oh.home>0&&HOMES[oh.home]&&!oh.rent&&!oh.keep){sold+=Math.round(HOMES[oh.home].cost*0.5)}
    if(oh.land>0){sold+=Math.round(oh.land*landCost()*0.8);oh.land=0}
    oh.money+=sold;oh.home=1;oh.p=p;oh.gan=70;oh.off=c.id;oh.sold=0;oh.keep=0;oh.rent=0;
    [c,...mem].forEach(x=>{if(x&&inClan(x)){x.hh=c.hh;if(x.away&&x.away.type==='follow')x.away=null}});
    log(`${nameOf(c)} đưa cả chi từ ${from?provN(from):'nơi cũ'} tới ${provN(p)}.${sold?` Nhà ruộng cũ bán được ${money(sold)}, tiền về quỹ chi.`:''}`,'gd');return c.hh}}
  const id=newBranch(c,1,Math.max(0,Math.round((c.purse||0)*0.5)));c.purse=Math.round((c.purse||0)*0.5);
  const H=S.hh[id];H.p=p;H.far=1;H.gan=70;H.st='tuquan';H.off=c.id;H.land=0;
  [c,...mem].forEach(x=>{if(x&&inClan(x)){x.hh=id;if(x.away&&x.away.type==='follow')x.away=null}});
  log(`${nameOf(c)} đưa cả nhà tới ${provN(p)}, lập ${H.name}.`,'gd');return id}
const brAt=p=>Object.keys(S.hh).filter(id=>id!==mainHH()&&S.hh[id].p===p&&alive().some(x=>x.hh===id&&inClan(x)));
function brEndPopup(c,it){const H=S.hh[it.hh];if(!H||!alive().some(x=>x.hh===it.hh&&inClan(x))){setTimeout(nextPopup,0);return}
  const mem=alive().filter(x=>x.hh===it.hh&&inClan(x));
  choicePopup(c,'Chi họ',`${H.name}: về hay ở`,`Việc quan ở ${esc(provN(H.p))} đã xong. ${H.name}, ${mem.length} người, sống ở đó đã quen. Về nhập lại nhà chính, hay ở lại thành chi định cư?`,[
    {l:'Về nhập lại nhà chính',f:()=>{mem.forEach(x=>x.hh=mainHH());S.money+=Math.max(0,H.money);H.money=0;H.p=null;H.far=0;H.off=null;log(`${H.name} dọn về nhập lại nhà chính.`,'gd');return 'Cả chi khăn gói trở về quê, đoàn tụ với họ hàng.'}},
    {l:`Ở lại, thành chi định cư ở ${provN(H.p)}`,f:()=>{H.off=null;H.settled=1;log(`${H.name} ở lại ${provN(H.p)}, thành chi định cư.`,'gd');return 'Chi họ bám rễ ở đất mới. Từ nay quê nhà có thêm một nhánh ở phương xa.'}}])}
/* mỗi năm chi xa gửi một phần quỹ về công quỹ, tùy lòng hiếu thuận của chi chủ và mức gắn bó */
function brYear(){for(const id in S.hh){const H=S.hh[id];if(!H.far||id===mainHH()||H.st==='doclap')continue;const L=branchLeader(id);if(!L||H.money<=0)continue;
  const rate=clamp(0.04+(axv(L,'ht')-50)/500+((H.gan??60)-50)/800,0,0.2);const v=Math.round(H.money*rate);if(v<=0)continue;H.money-=v;S.money+=v;log(`${H.name} gửi về công quỹ ${money(v)}.`,'gd')}}
/* ================= v6.4.1.6: gia đình người đi lính ================= */
/* vợ con có thể theo vào doanh trại (away follow); mỗi năm người lính có thể được về phép, nhân dịp ấy cưới vợ hoặc vợ chồng gặp nhau */
/* v6.5.3: gia đình lính đi cùng nhau. Vợ theo thì con nhỏ cũng theo; con theo cha vào doanh thì chỉ học trong doanh; tới 14 tuổi chọn học tiếp hay theo nghề binh. */
const isArmyKid=c=>!!(c&&c.away&&c.away.type==='follow'&&(()=>{const o=P(c.away.of);return !!o&&o.dead==null&&o.job==='quan_ngu'&&o.away&&o.away.type==='army'})());
function lqSync(){
  alive().forEach(s=>{if(s.job!=='quan_ngu'||!s.away||s.away.type!=='army')return;
    const sp=spouseOf(s);const spF=!!(sp&&inClan(sp)&&sp.away&&sp.away.type==='follow'&&sp.away.of===s.id);
    kidsOf(s).filter(k=>inClan(k)&&!k.inLaw).forEach(k=>{const a=age(k);
      if(a<16&&spF&&!k.away)k.away={type:'follow',of:s.id,p:null};
      if(a>=16&&k.flags.armyTrain&&isArmyKid(k)){delete k.flags.armyTrain;k.away=null;enlist(k,false)}})});
  alive().forEach(k=>{if(k.inLaw)return;const a=age(k);
    if(isArmyKid(k)){if(a>=6&&k.school!=='doanh'){k.school='doanh';k.appr=null}
      if(a===14&&!k.flags.lq14){k.flags.lq14=1;const o=P(k.away.of);if(o&&head())enqueue('ev',S.head,{ev:'lq_14_chon',data:{kid:k.id,w:o.id}})}}
    else if(k.school==='doanh')k.school='nha'})}
function lqYear(){lqSync();
  /* d.1.5.65 (chủ dự án 28/11): hôn sự chỉ do người lớn trong họ lo, có hộp và được từ chối; đã định hôn hoặc có người trong lòng thì kỳ này chắc chắn được phép */
  alive().forEach(c=>{if(c.job==='quan_ngu'&&c.away&&c.away.type==='army'&&!c.flags.tuBinh&&inClan(c)&&!c.inLaw&&age(c)>=18&&!spouseOf(c)&&!c.flags.dinhhon&&(c.flags.honHoi||0)<=S.t&&G.dt&&G.dt.nguoiLonHo(c).length&&chance(0.2))G.dt.dinhHon(c)});
  alive().forEach(c=>{if(c.job==='quan_ngu'&&c.away&&c.away.type==='army'&&!c.flags.tuBinh&&inClan(c)&&age(c)>=17){const cho=!spouseOf(c)&&(!!c.flags.dinhhon||!!(c.tinh&&c.tinh.pt&&!c.tinh.don&&c.tinh.st>=1));if(cho||chance(S.war?0.15:0.35))enqueue('ev',S.head,{ev:'lq_phep',data:{who:c.id}})}})}
/* ================= v6.4.1.6: tình duyên ================= */
/* Sự kiện mở đầu một mối tình chỉ đến với người 18 đến 25 tuổi, có tài (một chỉ số chính từ 70, hoặc danh vọng cá nhân từ mốc đầu, hoặc đã đỗ đạt)
   và có đức (trung bình hiếu thuận, thật thà, rộng lượng, tiết chế từ 60). Tính cách quyết định ai dễ rung động: hòa đồng, buông thả thì dễ; cô độc, tiết chế thì khó. */
const ROM_OPEN=['tinh_hoi_xuan','tinh_thu_tinh','tinh_dich','tinh_thanh_mai','tinh_tieu_thu','tt_a','lnh_a','c7_thu'];
function romOk(c){const a=age(c);if(a<18||a>25||c.spouse||c.away||c.left)return false;ensurePersona(c);
  const tal=Math.max(c.tri,c.vo,c.mi,c.eq)>=60||(c.fame||0)>=FAME_SELF[0][0]||(c.degree||0)>=1||c.job!=='none'&&(c.m||0)>=30; /* d9.12: ngưỡng tài 70 -> 60 (người khởi đầu đã 60 đến 80) */
  const duc=(axv(c,'ht')+axv(c,'thanh')+axv(c,'rong')+axv(c,'tiet'))/4>=50;return tal&&duc} /* d9.12: ngưỡng đức 60 -> 50 */
const romP=c=>clamp(0.45+(axv(c,'hd')-50)/100+(50-axv(c,'tiet'))/150-(axv(c,'tv')>=70?0.1:0),0.1,0.9);
function guard6416(){ROM_OPEN.forEach(id=>{const e=EVMAP[id];if(!e||e._r)return;e._r=1;const oc=e.c;e.age=[18,25];e.w=(e.w||1)*1.3;e.c=(c,d)=>romOk(c)&&(!oc||oc(c,d))})}
/* d.1.5.141 (Tin 86, save họ Nam Cung: cưới Vương Vân Oanh tháng 67 mà tháng 77 tới 117 vẫn theo đuổi, xin cưới Lưu Kiều Nguyệt): thành thân bằng đường nào cũng dứt mọi mối tình dở dang.
   YEU_BUOC: bước giữa chừng của các chuỗi yêu đương, chỉ ra khi còn độc thân; người trong cuộc là data.who (bước gửi tới gia chủ) hoặc chính người nhận */
const YEU_BUOC=['td_b','td_c','td_d','td_e','c7_b','c7_c','tt_c','tt_d','tinh_hoi_xuan_b','tinh_tieu_thu_b','tinh_tieu_thu_c','rd_don_phuong','rd_thien_cam','rd_nay_sinh','rd_lua_chon','rd_ra_mat','rd_tieng_don','rd_xa_cach'];
const yeuAi=x=>(x.data&&x.data.who)||x.cid;
const laBuocYeu=(x,c)=>YEU_BUOC.includes(x.ev)&&yeuAi(x)===c.id;
const dangYeu=c=>!!(c.tinh&&c.tinh.pt)||S.sched.some(x=>laBuocYeu(x,c))||(S.queue||[]).some(x=>laBuocYeu(x,c));
function guardYeu(){YEU_BUOC.forEach(id=>{const e=EVMAP[id];if(!e||e._yb)return;e._yb=1;const oc=e.c;e.c=(c,d)=>{const w=d&&d.who?P(d.who):c;return !!w&&!married(w)&&(!oc||oc(c,d))}});
  ['y_trung_nhan','td_gap','rd_gap','tinh_hoi_xuan','tinh_thu_tinh','tinh_thanh_mai','tinh_tieu_thu','tt_a','lnh_a','c7_thu'].forEach(id=>{const e=EVMAP[id];if(!e||e._yc)return;e._yc=1;const oc=e.c;e.c=(c,d)=>!dangYeu(c)&&(!oc||oc(c,d))})}
function dutTinh(c,p,im){if(!S||!c||!p)return;const ten=nameOf(p),cu=new Set();const bo=x=>{if(!laBuocYeu(x,c))return false;const n=x.data&&x.data.npc&&npGet(x.data.npc);if(n&&n.n!==ten)cu.add(n.n);return true};
  S.sched=(S.sched||[]).filter(x=>!bo(x));S.queue=(S.queue||[]).filter(x=>!bo(x));
  if(c.tinh&&c.tinh.pt&&c.tinh.pt.sur){const t=c.tinh.pt.sur+' '+c.tinh.pt.given;if(t!==ten&&!c.tinh.don)cu.add(t)}
  c.tinh=null;delete c.flags.yeu;delete c.flags.lvP;
  Object.values((S.np&&S.np.l)||{}).forEach(n=>{if(n.src!==c.id||!n.vai)return;const th=n.vai.includes('nguoi_thuong'),td=n.vai.includes('tinh_dich');
    if(n.n===ten&&n.g===p.g){n.vai=[];n.vaiTxt='';n.key=null;Object.values(S.np.l).forEach(k=>{if(k.parent===n.id){k.vai=[];k.vaiTxt=''}});return} /* nay là người trong gia phả, không còn là người quen có đời sống riêng */
    if(!th&&!td)return;
    n.vai=n.vai.filter(v=>v!=='nguoi_thuong'&&v!=='tinh_dich');if(!n.vai.length)n.vai=['quen'];n.vaiTxt=n.vai.map(v=>(G.tie.VAI&&G.tie.VAI[v])||v).join(', ');n.key=null;n.nghe=th?`người quen từ thuở ${c.given} còn trẻ`:`từng để ý cùng một người với ${c.given}`;if(n.ngheDay)delete n.ngheDay});
  if(!im&&!DRY&&cu.size)log(`${nameOf(c)} đã thành thân, chuyện với ${[...cu].join(', ')} từ đó khép lại.`)}
const ROM_TINH=['hiền hậu','kiêu kỳ','phóng khoáng','e lệ','sắc sảo','chân chất','nhanh nhẹn','đa sầu đa cảm'];
function romPartner(c){const g=c.g==='nam'?'nữ':'nam';const L=(S.w&&S.loc)?w_clans(whereP(c)):[];const cl=pick(L.filter(x=>x.kids.some(k=>k.g===g&&k.age>=16&&k.age<=28)));
  const base={g,tri:R(35,80),mi:R(40,85),eq:R(35,80),tinh:pick(ROM_TINH),age:clamp(age(c)+R(-3,3),16,30)};
  if(cl&&chance(0.6)){const k=cl.kids.find(k=>k.g===g&&k.age>=16&&k.age<=28);return Object.assign(base,{given:k.given,sur:cl.sur,cid:cl.id,kid:k.id,p:whereP(c),tier:ctierC(cl),age:k.age})}
  const n=outsiderName(g,S.region);return Object.assign(base,{given:n.given,sur:n.surname,tier:clamp(tierIdx()+R(-2,1),0,6)})}
function romMarry(c,pt){if(!pt)return '';const cl=pt.cid?w_clan(pt.p,pt.cid):null;if(cl&&pt.kid)cl.kids=cl.kids.filter(k=>k.id!==pt.kid);
  if(c.g==='nữ'){marryOut(c,{surname:pt.sur,given:pt.given,fee:mm(30+pt.tier*20),needT:pt.tier})}
  else{const sp=mkMatch(c,{hh:c.hh});sp.surname=pt.sur;sp.given=pt.given;sp.g=pt.g;sp.tri=pt.tri;sp.mi=pt.mi;sp.eq=pt.eq;sp.famT=pt.tier;mkSpouse(c,true,sp)}
  c.tinh=null;return ''}
function romElope(c,pt){c.left='botron';c.leftT=S.t;c.tinh=null;cf(-6,'Con cháu bỏ nhà theo người thương');alive().forEach(p=>{if(inClan(p)&&(c.parents.includes(p.id)||p.parents.includes(c.id)))addStat(p,'tam',-10)});
  log(`${nameOf(c)} bỏ nhà đi theo ${pt?pt.sur+' '+pt.given:'người thương'}.`,'hi');return ''}

/* ================= v6.4.1.8: ba đường cướp ngôi · lên ngôi · hậu sử ================= */
/* S.usurp = {path, who, st (đã qua mấy bước), the, danh, tai, lo (thế lực, danh nghĩa, tài lực, lộ; 0..100), next, pending}.
   Đạt địa vị thì sau 12 đến 24 tháng tự kích hoạt (S.usWait). Người chơi bỏ được bất cứ lúc nào (usAbandon), kể cả ở bước cuối.
   Thất bại đi qua đường thang hậu quả của quan trường (usFail → qtSentence cấp 5), không bao giờ diệt tộc ngay.
   Lên ngôi: hộp đặt quốc hiệu, niên hiệu (coroPopup), rồi màn hậu sử (hauSu) và hết game. */
const US_N={quyen:'Quyền thần lật đổ',vo:'Võ quan tạo phản',nghia:'Khởi nghĩa'};
const US_STEPS={quyen:['ts_q1','ts_q2','ts_q3','ts_q4','ts_q5','ts_q6','ts_q_cuoi'],
  vo:['ts_v1','ts_v2','ts_v3','ts_v4','ts_v5','ts_v6','ts_v7','ts_v8','ts_v_cuoi'],
  nghia:['ts_n1','ts_n2','ts_n3','ts_n4','ts_n5','ts_n6','ts_n_cuoi']};
/* v6.5.4: ván mới có thêm một bước rẽ nhánh ở giữa mỗi đường (ts_nh_*). Ván đang chạy dở (không có U.v) giữ danh sách bước cũ để chỉ số bước không lệch. */
const US_STEPS2={quyen:['ts_q1','ts_q2','ts_q3','ts_nh_q','ts_q4','ts_q5','ts_q6','ts_q_cuoi'],
  vo:['ts_v1','ts_v2','ts_v3','ts_nh_v','ts_v4','ts_v5','ts_v6','ts_v7','ts_v8','ts_v_cuoi'],
  nghia:['ts_n1','ts_n2','ts_n3','ts_nh_n','ts_n4','ts_n5','ts_n6','ts_n_cuoi']};
const usSteps=U=>(U.v>=2?US_STEPS2:US_STEPS)[U.path];
const US_START={quyen:{the:25,danh:15,tai:20,lo:5},vo:{the:20,danh:10,tai:20,lo:5},nghia:{the:20,danh:30,tai:15,lo:0}};
const usU=()=>S&&S.usurp||null;
function usStatus(...a){return ENGX.fn.usStatus(...a)} /* d9.10: thân hàm ở engine-x.js */
const usActors=path=>alive().filter(p=>usStatus(path,p));
const usTarget=a=>(a&&isCtrl(a))?a:head();
function usEnq(...a){return ENGX.fn.usEnq(...a)} /* d9.10: thân hàm ở engine-x.js */
function usStart(...a){return ENGX.fn.usStart(...a)} /* d9.10: thân hàm ở engine-x.js */
function usAdd(...a){return ENGX.fn.usAdd(...a)} /* d9.10: thân hàm ở engine-x.js */
/* d9.6: nuôi quân mỗi đội (100 người) 30 bạc mỗi tháng (trước 60 bạc), hiện rõ trong thẻ mưu đại sự (chủ dự án 22/11: phí hơi cao, không hiện) */
const US_COST=30000;
/* số binh ước lượng theo nơi (chỉ hiện khi nhà có võ quan từ Thiên hộ): kinh thành, biên ải, tỉnh nhà; loạn càng cao thì triều đình càng mỏng */
function usGarrison(...a){return ENGX.fn.usGarrison(...a)} /* d9.10: thân hàm ở engine-x.js */
function usSupportInfo(...a){return ENGX.fn.usSupportInfo(...a)} /* d9.10: thân hàm ở engine-x.js */
function usArmyInfo(...a){return ENGX.fn.usArmyInfo(...a)} /* d9.10: thân hàm ở engine-x.js */
function usNext(...a){return ENGX.fn.usNext(...a)} /* d9.10: thân hàm ở engine-x.js */
function usWin(...a){return ENGX.fn.usWin(...a)} /* d9.10: thân hàm ở engine-x.js */
function usAbandon(...a){return ENGX.fn.usAbandon(...a)} /* d9.10: thân hàm ở engine-x.js */
function usFail(...a){return ENGX.fn.usFail(...a)} /* d9.10: thân hàm ở engine-x.js */
function usCrown(...a){return ENGX.fn.usCrown(...a)} /* d9.10: thân hàm ở engine-x.js */
function usMonth(...a){return ENGX.fn.usMonth(...a)} /* d9.10: thân hàm ở engine-x.js */
function usCard(...a){return ENGX.fn.usCard(...a)} /* d9.10: thân hàm ở engine-x.js */
/* đăng cơ: đặt quốc hiệu, niên hiệu */
const QH_L=['Đại Hưng','Đại Thịnh','Đại Phúc','Đại Lương','Đại Vĩnh','Đại Khang','Đại Trị','Đại An','Đại Định'];
function coroPopup(){const K=S.usCoro;const a=K&&P(K.who);if(!K||!a){setTimeout(nextPopup,0);return}
  const dq=pick(QH_L.filter(x=>x!==(S.dyn&&S.dyn.name)));const dn=pick(ERA_A)+' '+pick(ERA_B);
  openModal(`<span class="eyebrow">Đăng cơ</span><h2>${esc(nameOf(a))} lên ngôi</h2>
   <p>Kinh thành đã đổi chủ. Họ ${esc(S.surname)} từ nay là hoàng tộc. Trước khi làm lễ đăng cơ, hãy đặt quốc hiệu và niên hiệu đầu tiên.</p>
   <div class="field"><label for="qh">Quốc hiệu</label><input id="qh" class="sel" maxlength="24" value="${esc(dq)}"></div>
   <div class="field" style="margin-top:8px"><label for="nh">Niên hiệu đầu tiên</label><input id="nh" class="sel" maxlength="24" value="${esc(dn)}"></div>
   <div class="acts" style="margin-top:12px"><button class="btn primary" data-ok>Làm lễ đăng cơ</button></div>`,false,'menu');
  M.querySelector('[data-ok]').onclick=()=>{const q1=(M.querySelector('#qh').value||'').trim().slice(0,24)||dq;const n1=(M.querySelector('#nh').value||'').trim().slice(0,24)||dn;hauSu(q1,n1)}}
/* hậu sử: chạy một chuỗi các đời vua, bám theo tài đức người khai quốc, danh nghĩa, tình hình thiên hạ lúc lên ngôi, con cháu, gia phong */
function hauSu(qh,nh){const K=S.usCoro;const U=K.U;const a=P(K.who);ensurePersona(a);S.royal=1;a.job='vua';a.lv=0;a.away=null;
  const PN=U.path;const tai=clamp(Math.round(((a.tri||40)+(a.eq||40)+skv(a,'muu')+(PN==='vo'?a.vo:(a.mi||40)))/4*1.15),0,100);
  const duc=Math.round((axv(a,'rong')+axv(a,'thanh')+axv(a,'ht')+axv(a,'tiet'))/4);
  const kids=kidsOf(a).filter(k=>k.dead==null);const hq=kids.length?Math.round(kids.reduce((s0,k)=>s0+(k.tri+k.eq)/2,0)/kids.length):45;
  const d=S.dyn||{};const dt=d.dt??50,loan=d.loan??25;const gpb=['nghiem','tohuan','thuhuong','thanhliem','nghia','hieudao','thuongdan'].filter(k=>rule(k)).length*3;
  let s=clamp(38+(tai-50)*0.3+(duc-50)*0.25+U.danh*0.18+(dt-50)*0.12-(loan-30)*0.1+gpb+(hq-50)*0.1+({nghia:6,quyen:0,vo:-2}[PN]||0)+((tmOf(a)||{}).tm==='devuong'?5:0)-(U.lo>=60?3:0),15,85);
  const TH=['Thái Tổ','Thái Tông','Nhân Tông','Anh Tông','Hiến Tông','Thế Tông','Thánh Tông','Hiếu Tông','Dụ Tông','Mục Tông','Cảnh Tông','Huệ Tông','Trang Tông','Hy Tông','Thần Tông','Ai Đế'];
  const NOTE={minh:['mở khoa thi lấy người tài','giảm thuế, dân được nghỉ sức','dẹp yên loạn biên ải','chỉnh đốn lại quan lại, xử nghiêm quan tham','xây đê điều, kênh mương khắp nơi'],
    thu:['giữ nếp cũ, thiên hạ yên ổn','ít việc lớn, triều chính trôi theo lệ','vài năm mất mùa nhưng qua được','sửa sang luật lệ đôi chút'],
    hon:['ham vui, bỏ bê triều chính','tin dùng gian thần','xây cung điện hao tốn quốc khố','nhiều năm thiên tai, dân oán'],
    bao:['giết công thần không ghê tay','sưu cao thuế nặng, dân bỏ làng đi','tuyển tú, bắt phu liên miên','trong triều ai cũng sợ, dân thì oán']};
  const CAUSE=['giặc cỏ nổi khắp nơi, triều đình không dẹp nổi','ngoại bang xâm lấn, kinh thành thất thủ','quyền thần cướp ngôi, họ khác lên thay','cung biến liên miên, các hoàng tử giết nhau','mất mùa liền năm, dân đói nổi loạn'];
  const L0=clamp(Math.round(R(8,22)+(tai-50)/8),5,30);const reigns=[];let yr=0,i=0,q=Math.round((tai+duc)/2),dead=false,cause='';
  const typ=q=>q>=72?'minh':q<28?'bao':q<42?'hon':'thu';const used=new Set();
  while(yr<320&&i<TH.length){
    if(i>0){q=clamp(Math.round(q*0.5+(i===1?hq*0.15:0)+R(22,78)*(i===1?0.35:0.5)),8,95)}
    const ty=typ(q);s=clamp(s+(q-52)*0.3+R(-7,7)-(i>=3?4:0)-(ty==='hon'?3:ty==='bao'?6:0),0,100);
    let L=i===0?L0:clamp(Math.round(R(6,26)+(s-45)/7-(ty==='bao'?4:0)),3,42);L=Math.max(1,Math.min(L,320-yr));
    const pool=NOTE[ty].filter(x=>!used.has(x));const nt=pick(pool.length?pool:NOTE[ty]);used.add(nt);
    reigns.push({n:TH[i],y0:yr+1,y1:yr+L,ty,note:nt});yr+=L;i++;
    if(s<=10){dead=true;cause=pick(CAUSE);break}}
  const Y=yr,N=reigns.length;const people=S.people.length,gens=S.people.reduce((m,p)=>Math.max(m,p.gen||1),1);
  const KT={minh:'minh quân',thu:'vua giữ nếp',hon:'hôn quân',bao:'bạo quân'};
  const verdict=Y<40?'Triều đại đoản mệnh, như ngọn đèn lóe sáng rồi tắt.':Y<100?'Triều đại tồn tại chưa tròn một thế kỷ, đủ để người đời nhớ tên nhưng chưa đủ để thành nếp.':Y<200?'Triều đại kéo dài mấy thế hệ, qua được nhiều cơn sóng gió.':'Triều đại trường tồn nhiều thế kỷ, thành một phần của lịch sử.';
  const fnd=tai>=70&&duc>=65?'bậc hùng chủ, có tài có đức':tai>=70?'người tài giỏi nhưng ít nhân hậu':duc>=65?'người nhân hậu nhưng tài chưa tới':'người khai quốc nhiều dã tâm hơn đức độ';
  const later=Y>=150&&duc>=55?'Đời sau tôn người khai quốc là bậc đại đế, miếu thờ khói hương không dứt.':U.lo>=60||duc<40?'Đời sau chê người khai quốc là kẻ cướp ngôi, dù triều đại do người dựng nên vẫn còn tồn tại thêm một thời gian.':'Đời sau nhắc người khai quốc với lòng kính nể lẫn dè dặt, như một nhân vật khó đánh giá.';
  const PATH_TXT={quyen:'ép vua thiền nhượng hoặc chính biến cung đình',vo:'khởi binh đánh thẳng về kinh',nghia:'dấy nghĩa quân, từ huyện này tới phủ khác rồi vào kinh'}[PN];
  S.ending={qh,nh,path:PN,years:Y,reigns:N,who:a.id};S.over=true;running=false;metaEnd({quyen:'T1',vo:'T2',nghia:'T3'}[PN]||'T1');
  log(`${nameOf(a)} lên ngôi, quốc hiệu ${qh}, niên hiệu ${nh}.`,'gd');qtLog('Lên ngôi',`${nameOf(a)} lên ngôi, lập quốc hiệu ${qh}, niên hiệu ${nh}.`);save();
  const rows=reigns.map(r=>`<li><b>Năm ${r.y0}–${r.y1}${r.n==='Thái Tổ'?` · ${esc(nameOf(a))}, Thái Tổ`:` · ${r.n}`}</b> <small class="muted">${KT[r.ty]}</small><br><small>${r.n==='Thái Tổ'?`Lên ngôi, niên hiệu ${esc(nh)}. ${PATH_TXT.charAt(0).toUpperCase()+PATH_TXT.slice(1)}. Về sau ${r.note}.`:esc(r.note.charAt(0).toUpperCase()+r.note.slice(1))+'.'}</small></li>`).join('');
  openModal(`<span class="eyebrow">Hậu sử</span><h2>Triều ${esc(qh)}</h2>
   <p>${esc(nameOf(a))} lên ngôi, ${PATH_TXT}. Sử gia chép: ${fnd}.${U.br?' '+({quan:'Người ta nói thành nghiệp nhờ binh quyền nắm chắc trong tay.',si:'Người ta nói thành nghiệp nhờ sĩ phu ủng hộ và danh nghĩa đường hoàng.',tien:'Người ta nói thành nghiệp nhờ của cải và lòng dân.'})[U.br]:''}</p>
   <h3 style="margin:10px 0 4px;font-size:14px">Biên niên</h3><ul class="plain" style="max-height:34vh;overflow:auto">${rows}</ul>
   <p>${dead?`Năm thứ ${Y}, ${cause}. Triều ${esc(qh)} chấm dứt sau ${N} đời vua.`:`Sử sách ghi tới năm thứ ${Y}, triều ${esc(qh)} vẫn còn đứng vững sau ${N} đời vua.`} ${verdict}</p>
   <p>${later}</p>${gbLine()}
   <dl class="kv"><dt>Con đường lên ngôi</dt><dd>${US_N[PN]}</dd><dt>Họ ${esc(S.surname)} chơi</dt><dd class="num">${Math.floor(S.t/12)} năm</dd><dt>Số đời</dt><dd class="num">${gens}</dd><dt>Người trong gia phả</dt><dd class="num">${people}</dd><dt>Danh vọng gia tộc</dt><dd class="num">${fmt(S.fame)}</dd></dl>
   <div class="acts" style="margin-top:12px"><button class="btn" data-menu>Về màn hình chính</button></div>`,false,'menu');
  M.querySelector('[data-menu]').onclick=()=>{S=null;O.hidden=true;M.innerHTML='';mainMenu()}}
/* ================= v6.6.0: kết thúc đa dạng và đối thủ ================= */
const yrs=()=>Math.floor(S.t/12);
/* đối thủ: nhà càng lớn càng bị nhòm ngó; từ chối họ lớn làm họ thù thêm */
const RV_IDS=['rv_thon_tinh','rv_to_cao','rv_cai_nguoi','rv_lien_hon','rv_che_gieu','wl_thue_nang','wl_phu_ho','wl_dan_xin'];
function rivalTick(){if(!head()||S.over)return;const ti=tierIdx();S.rv=S.rv||{h:0,cd:{}};S.rv.h=Math.max(0,S.rv.h-0.15);if(ti<3||S.money<2e6)return;
  if(!chance(Math.min(0.7,0.2+ti*0.06+S.rv.h*0.08)))return;
  const pool=RV_IDS.filter(id=>EVMAP[id]&&(id!=='rv_thon_tinh'||landMat()>0)&&(id!=='rv_lien_hon'||!!rvKin())&&(S.rv.cd[id]||0)<=S.t&&(id!=='rv_cai_nguoi'||S.biz.length)&&(id!=='rv_to_cao'||!(alive().some(p=>inClan(p)&&p.job==='quan'&&p.liem>=70)&&chance(0.9))));if(!pool.length)return; /* v6.7.0-d5: nhà có quan thanh liêm hiếm khi bị tố trốn thuế */const id=pick(pool);S.rv.cd[id]=S.t+72;enqueue('ev',S.head,{ev:id,data:{}})}
/* các lỗi lặt vặt sửa ở v6.4.1.5 */
function fixMonth(){
  usMonth();
  /* v6.4.1.7: hoàng đế, danh hiệu cấp Thần, thiên mệnh, chiến tranh tại nơi ở */
  moveTick();quanXa();kingMonth();chMonth();arcMonth();projMonth();xMonth();if(month()===3){wpYear();thanYear();tmYear();hhSweep();projYear();ledYear();hhSpouseSync();ruleYear();npYear()}if(month()===6)purgeYear();if(month()===9){officeChurn();if(window.BN_VQ)window.BN_VQ.year();if(window.BN_CD)window.BN_CD.year()}if(month()===10&&ENGX.fn.taxCollect)ENGX.fn.taxCollect();if(month()===9)rivalTick();
  alive().forEach(p=>{if(!p.tmChk&&inClan(p)&&S.t-p.born<=1&&!p.inLaw)tmBirth(p)});
  /* v6.4.1.6: chi xa hết nhiệm kỳ thì hỏi về hay ở; mỗi năm gửi quỹ về; lính về phép */
  for(const id in S.hh){const H=S.hh[id];if(!H.far||!H.off||H.asked)continue;const o=P(H.off);if(!o||o.dead!=null||!inClan(o)||!o.pst){H.asked=1;const L=branchLeader(id);enqueue('brEnd',(L&&inClan(L)?L:head()).id,{hh:id})}}
  if(month()===12)brYear();if(month()===1)lqYear();
  /* quan về quê mà còn giữ ghế, người nhà còn "đi theo" ở nơi xa */
  alive().forEach(p=>{if((p.seat||p.pst)&&!['quan','quan_ngu','nguy'].includes(p.job))leaveSeat(p)});
  alive().forEach(p=>{const a=p.away;if(a&&a.type==='follow'){const o=P(a.of);if(!o||o.dead!=null||!inClan(o)||!(o.pst||o.seat||(o.away&&o.away.type==='army'))){p.away=null;if(inClan(p))log(`${nameOf(p)} trở về nhà.`)}}});
  /* chi họ dư dả thì tự mua thêm ruộng cho tá điền của chi */
  if(month()===1)for(const id in S.hh){if(id===mainHH())continue;const H=S.hh[id];const fs=alive().filter(p=>p.hh===id&&p.job==='nong'&&inClan(p)).length;if(!fs)continue;
    const need=fs*5-(H.land||0);const lc=landCost();if(need>0&&H.money>=lc*3){H.money-=lc;H.land=(H.land||0)+1;log(`${H.name} mua thêm một mẫu ruộng.`)}}}

/* ================= v6.4.1.4: quan trường · phe phái · tội trạng · thang hậu quả · sử ký ================= */
/* Mỗi quan trong họ có hồ sơ c.qt: f (phe), loy (trung thành với phe), cor (sai phạm tích lũy), crime (cấp tội 0..5),
   risk (nguy cơ bị tra), fav (thánh ân), st (0 bình thường, 1 bị giám sát, 2 bị đàn hặc, 3 đang xét án).
   Thang hậu quả: giám sát → đàn hặc → xét án → khiển trách / bãi quan / tịch biên, lưu đày / xử tử, liên lụy / tru di.
   Tru di không bao giờ đến ngay: luôn có một hộp cảnh báo với các đường thoát, vài tháng sau mới có chiếu. */
const QT={giamsat:35,danhac:50,warnM:[3,6],noOffice:60,tich:[0,0,0,0.4,0.6,1]};
const FAC={thanh:{n:'Thanh lưu',d:'Trọng danh tiết, cải cách, chống tham nhũng; được sĩ lâm ủng hộ nhưng dễ bị cô lập'},
  quyen:{n:'Quyền thần',d:'Nắm thế lực và quan hệ, kiểm soát triều đình; thăng tiến nhanh nhưng dễ bị thanh trừng'},
  hoang:{n:'Hoàng đảng',d:'Trung thành với hoàng thất, được hoàng thất che chở; dễ bị cuốn vào chuyện tranh ngôi'},
  thuc:{n:'Thực dụng phái',d:'Không trung thành tuyệt đối với ai; linh hoạt, dễ sống sót nhưng không ai tin'}};
const FACK=Object.keys(FAC);
const CRIME_N=['Trong sạch','Vi phạm nhỏ','Nhận hối lộ, bao che','Tham ô, cấu kết thương nhân','Kết bè, can thiệp triều chính','Mưu phản, thông đồng ngoại bang'];
const QST_N=['','Bị ngự sử giám sát','Bị dâng sớ đàn hặc','Đang bị xét án'];
const facN=k=>FAC[k]?FAC[k].n:'';
function court(){if(!S.court){S.court={f:{}};FACK.forEach(k=>S.court.f[k]={pow:R(30,60),fav:R(35,70),loy:R(45,80),lead:fullOutsider('nam'),fall:-999})}return S.court}
function qtOf(...a){return ENGX.fn.qtOf(...a)}
function qtLog(...a){return ENGX.fn.qtLog(...a)}
const qtH=()=>S.qtHist=S.qtHist||{fac:{}};
function qtAdd(...a){return ENGX.fn.qtAdd(...a)}
function qtJoin(...a){return ENGX.fn.qtJoin(...a)}
/* cấp tội thực tế khi bị xét: tội của chính mình, hoặc bị kéo theo khi phe mình vừa thất thế (có thể là vu oan) */
function qtLevel(...a){return ENGX.fn.qtLevel(...a)}
const qtFramed=c=>qtLevel(c)>qtOf(c).crime;
function qtDismiss(...a){return ENGX.fn.qtDismiss(...a)}
function qtConfiscate(...a){return ENGX.fn.qtConfiscate(...a)}
/* xử theo cấp tội L, trả về đoạn kết quả */
function qtSentence(...a){return ENGX.fn.qtSentence(...a)}
/* tru di: tam tộc diệt nhà chính và thân thích gần của kẻ phạm; chi họ ở hộ khác sống sót thì chơi tiếp từ chi ấy. Cửu tộc là hết game. */
function truDi(c,cuu){ledAdd('tru_di',[c.id],{cuu:cuu?1:0},{fam:true,keep:1});const kin=new Set([c.id,...c.parents]);kidsOf(c).forEach(k=>kin.add(k.id));const sp=spouseOf(c);if(sp)kin.add(sp.id);
  alive().forEach(p=>{if(p.parents.some(x=>c.parents.includes(x)))kin.add(p.id)});
  const mh=mainHH();const vic=alive().filter(p=>inClan(p)&&(cuu||p.hh===mh||kin.has(p.id)));const surv=alive().filter(p=>inClan(p)&&!vic.includes(p));
  qtH().trudi=S.t;qtLog(cuu||!surv.length?'Tru di cửu tộc':'Tru di tam tộc',`${nameOf(c)} mang tội lớn. ${vic.length} người trong họ ${esc(S.surname)} bị xử.`);
  if(cuu||!surv.length){wipeClan(`${nameOf(c)} phạm tội tày đình. Chiếu chỉ ban xuống: tru di cửu tộc. Họ ${S.surname} không còn ai.`);return ''}
  vic.forEach(p=>{if(p.seat||p.pst)leaveSeat(p);if(p.biz){const b=bizOf(p);if(b)b.owner=null;p.biz=null}p.dead=S.t;p.tuoc=0;ledAdd('chet',[p.id],{cause:'tru di'},{m:false})});
  S.biz=S.biz.filter(b=>b.own&&b.own!=='clan'&&S.hh[b.own]&&b.own!==mh);S.money=0;S.farm.own=0;S.farm.rent=0;fiefSync();S.fame=Math.round(Math.min(S.fame*0.1,S.fame))-30;S.on=20;S.hung=5;
  const h=surv.filter(p=>age(p)>=16).sort((a,b)=>(b.g==='nam')-(a.g==='nam')||a.born-b.born)[0]||surv[0];becomeHead(h);
  log(`Tru di tam tộc: ${vic.length} người họ ${S.surname} bị xử. ${nameOf(h)} cùng chi họ sống sót, gánh lấy tông đường.`,'hi');
  return `${vic.length} người trong họ bị xử. Nhà chính tan hoang, của cải sung công. ${esc(nameOf(h))} cùng những người còn lại ở chi họ sống sót, từ nay gánh lấy tông đường.`}
/* mỗi năm: triều đình xoay vần */
function courtTick(){const C=court();
  FACK.forEach(k=>{const F=C.f[k];F.pow=clamp(F.pow+R(-6,6)+(F.fav-50)/15+(k==='quyen'?2:0),5,95);F.fav=clamp(F.fav+R(-5,5)-(k==='quyen'&&F.pow>65?4:0)+(k==='hoang'?1:0),5,95);F.loy=clamp(F.loy+R(-6,5),10,95);
    if(F.loy<25&&chance(0.3)){F.pow=Math.round(F.pow*0.6);F.loy=55;const o=F.lead;F.lead=fullOutsider('nam');qtLog(`Phe ${facN(k)} chia rẽ`,`Phe ${facN(k)} lục đục, ${o} mất ngôi đứng đầu, ${F.lead} lên thay.`)}
    if(S.t-F.fall>120&&((F.pow>=70&&F.fav<35&&chance(0.35))||(F.pow<12&&chance(0.3))))facFall(k,F.pow>=70?'bị vua nghi kỵ, bắt ngay giữa triều':'thế cô, bị đàn hặc mất chức')})}
function facFall(k,why){const C=court(),F=C.f[k];const o=F.lead;F.fall=S.t;F.pow=15;F.fav=30;F.loy=40;F.lead=fullOutsider('nam');FACK.forEach(x=>{if(x!==k)C.f[x].pow=clamp(C.f[x].pow+5,5,95)});
  qtLog(`Phe ${facN(k)} thất thế`,`${o}, người đứng đầu phe ${facN(k)}, ${why}. Môn sinh khắp nơi bị tra xét.`);log(`Triều đình: phe ${facN(k)} thất thế, ${o} ${why}.`,'hi');
  alive().filter(p=>inClan(p)&&p.qt&&p.qt.f===k&&p.job==='quan').forEach(p=>{qtAdd(p,{risk:35});enqueue('ev',p.id,{ev:'qt_that_the',data:{f:k,lead:o}})});
  /* thông gia với phe vừa đổ thì cả họ bị soi */
  if(qtH().hon===k){alive().filter(p=>inClan(p)&&p.job==='quan').forEach(p=>qtAdd(p,{risk:15}));qtLog('Thông gia liên lụy',`Nhà thông gia trong phe ${facN(k)} sa cơ, người làm quan họ ${esc(S.surname)} bị soi xét.`)}}
/* mỗi năm: nguy cơ bị tra của từng quan trong họ */
function qtTick(...a){return ENGX.fn.qtTick(...a)}
function qtMonth(...a){return ENGX.fn.qtMonth(...a)}
/* v6.4.1.7: các phe chỉ hiện khi nhà mình có người làm quan; thế lực và thái độ của vua chỉ biết khi có người từ Ngũ phẩm trở lên */
function courtCard(){const offs=alive().filter(p=>inClan(p)&&p.job==='quan');const L=(S.qtLog||[]).slice(-15).reverse();
  const lockP=['quyen','vo','nghia'].filter(pp=>((S.usNoP||{})[pp]||0)>S.t&&usActors(pp).length);const lockN=lockP.length?`<section class="card"><span class="eyebrow">Thế cờ</span><p class="kvline">Trong họ có người đủ địa vị làm việc lớn, nhưng sau biến cố trước chưa ai dám liều. Còn khoảng ${Math.ceil(Math.max(...lockP.map(pp=>S.usNoP[pp]))/12-S.t/12)} năm nữa.</p></section>`:'';
  const hist=lockN+(L.length?`<section class="card"><span class="eyebrow">Sử ký quan trường</span><h2>Họ ${esc(S.surname)}</h2><ul class="plain">${L.map(x=>`<li><b>${dateStr(x.t)} · ${esc(x.title)}</b><br><small>${x.txt}</small></li>`).join('')}</ul></section>`:'');
  if(!offs.length)return hist;const C=court();const see=offs.some(p=>p.lv>=4)||!!window.BN_ADMIN;
  const w=v=>v>=75?'thế lực rất mạnh':v>=55?'thế lực mạnh':v>=35?'thế lực vừa':v>=20?'thế lực yếu':'suy tàn';const fw=v=>v>=70?'được vua tin':v>=45?'vua đối đãi bình thường':v>=25?'bị vua dè chừng':'bị vua ghét';
  const mem=k=>offs.filter(p=>p.qt&&p.qt.f===k).map(p=>esc(p.given)+(p.qt.st?`, ${QST_N[p.qt.st].toLowerCase()}`:''));
  return `<section class="card"><span class="eyebrow">Triều đình</span><h2>Các phe trong triều</h2>${see?'':'<p class="kvline muted">Quan nhỏ chưa đủ tầm để biết phe nào mạnh, phe nào yếu.</p>'}<ul class="plain">${FACK.map(k=>{const F=C.f[k];const m=mem(k);return `<li><b>${FAC[k].n}</b>${see?` · ${w(F.pow)} · ${fw(F.fav)}`:''}<br><small class="muted">${FAC[k].d}. Đứng đầu: ${esc(F.lead)}.${m.length?' Người nhà: '+m.join(', ')+'.':''}</small></li>`}).join('')}</ul></section>${hist}`}

/* ================= v6.4.1.3: quyền điều khiển · tự quyết theo tính cách · thư nhà ================= */
/* Người chơi điều khiển gia chủ, người nhà chính đang ở nhà, và các chi chủ. Những người khác (thành viên chi họ,
   người nhà chính đi làm quan, đi lính, đi xa) gặp chuyện thì tự quyết theo tính cách; việc nhỏ ghi nhật ký và thư nhà cuối năm,
   việc lớn (kỳ ngộ, cốt truyện, chết, mất nhiều tiền hay danh vọng) mới hiện hộp báo tin. */
/* v6.4.1.7: người nhà chính đi lính vẫn do người chơi quyết định; chỉ người đi lính ở chi họ (không phải chi chủ) mới tự quyết */
/* v6.6.0: mức tự quyết do người chơi chọn ở trang Gia tộc: 0 như cũ; 1 chỉ gia chủ, cha mẹ, vợ con (và trưởng chi) tự mình quyết; 2 chỉ gia chủ cùng cha mẹ, vợ con */
const CTRL_N=['Như cũ: người nhà chính và trưởng chi','Gia chủ, cha mẹ, vợ con và trưởng chi','Chỉ gia chủ, cha mẹ, vợ con'];
const ctrlLv=()=>(S&&S.opt&&S.opt.ctrl)||0;
function closeKin(c){const h=head();if(!h)return false;return c.parents.includes(h.id)||h.parents.includes(c.id)||c.spouse===h.id}
/* d9.6: người đi giang hồ (away jh) do người chơi điều khiển như người đi lính, hộp giang hồ hiện ra thật (chủ dự án 22/11) */
function isCtrl(c){if(!c||isHead(c))return true;const lv=ctrlLv();
  if(c.hh===mainHH()){if(lv>=1&&!closeKin(c))return false;return !c.away||c.away.type==='army'||c.away.type==='jh'||(c.away.type==='follow'&&c.away.of!=null&&c.away.of!==c.id&&(()=>{const s=P(c.away.of);return !!s&&s.away&&s.away.type==='army'&&(isHead(s)||s.hh===mainHH())})())} /* d7.3: vợ con theo chồng, cha đi lính ở nhà chính vẫn do người chơi điều khiển */
  if(lv>=2)return false;const L=branchLeader(c.hh);return !!L&&L.id===c.id}
/* v6.6.0: chia chi tự động cho nhà quá đông: cặp vợ chồng lớn nhất ra ở riêng cùng con cháu của họ */
function autoSplit(...a){return ENGX.fn.autoSplit(...a)}
const AUTO_K={bold:2.4,vio:{phat:1.5,truc:3,tu:6}};
function autoPick(...a){return ENGX.fn.autoPick(...a)}
/* d.1.5.112 (save họ Quách: "Tâm trạng +2 EQ +1 Tâm trạng +5", +5 là của chồng): người đang gặp sự kiện; fx của người khác thì ghi tên người ấy trước các dòng */
let FXLEAD=null;
/* d.1.5.118 (Tin 43, 74: ơn oán việc ghế có hộp riêng): sự kiện đang chạy, để việc ghế ghi vào NPC đúng tên việc, ghế, cách xử */
let CUREV=null;const curEvSet=(id,t,l,cid)=>{CUREV=id?{id,t,l,cid}:null};
function qtvNho(n,v){const e=CUREV;if(!n||!e||!/^qtv_/.test(e.id||''))return;const c=P(e.cid);if(!c)return;n.qtv={id:e.id,t:String(e.t||'').replace(/<[^>]*>/g,''),l:String(e.l||'').replace(/<[^>]*>/g,''),who:c.id,ghe:c.seat?seatName(c.seat):'',at:S.t,k:v>0?'on':'oan'}}
/* d.1.5.116 (Tin 72, ảnh 20:18: "Đưa bạc" trừ 2 bạc 700 mà hộp chỉ hiện Tâm trạng): sự kiện trừ, cộng công quỹ thẳng bằng S.money mà không qua fx thì thêm dòng Công quỹ cho đủ (luật 0.12) */
function tienAn(m0,fm0,r){const lech=Math.round((S.money-m0)-(FXMN-fm0));if(!lech)return '';if(FXMN===fm0&&/Công quỹ/.test(r||''))return '';return `<span class="fx"><span class="${lech>0?'up':'down'}">Công quỹ ${lech>0?'+':'−'}${money(Math.abs(lech))}</span></span>`}
function runOpt(c,o,p,d){HOPMO=null;let r;const m0=S.money;const fm0=FXMN;const fl0=FXLEAD;FXLEAD=c;try{
  try{if(o.r){const x=Math.random();if(x<p)r=(o.yy&&x<p*0.18)?'<b>Đại thành công!</b> '+o.yy(c,d):o.y(c,d);else r=(o.nn&&x>1-(1-p)*0.2)?'<b>Thảm bại!</b> '+o.nn(c,d):o.n(c,d)}else r=o.f(c,d)}
  catch(e){console.error(e);r='Mọi chuyện trôi qua.'}
  }finally{FXLEAD=fl0}
  if(S.over)return r||'';r=withLead(c,o,r);r+=tienAn(m0,fm0,r);const axd=o.ax||autoAx(o.l);if(axd&&c.dead==null)r+=shiftAx(c,axd);
  if(c.suc<=0&&c.dead==null)die(c,'không qua khỏi');stt('evm',S.money-m0);return r}
function autoEv(...a){return ENGX.fn.autoEv(...a)}
/* d9.10: thư tay (letterLv, letterLvEv, letterAdd, letterLines, letterDue, letterPopup) nay ở engine-x.js; engine giữ hàm gọi chuyển. */
function letterLv(...a){return ENGX.fn.letterLv(...a)}
function letterLvEv(...a){return ENGX.fn.letterLvEv(...a)}
function letterAdd(...a){return ENGX.fn.letterAdd(...a)}
function letterLines(...a){return ENGX.fn.letterLines(...a)}
function letterDue(...a){return ENGX.fn.letterDue(...a)}
function letterPopup(...a){return ENGX.fn.letterPopup(...a)}
/* ================= v6.4.1.3: gia quy chia nhóm phạt · uy gia pháp ================= */
const RG_N={tang:'Tăng trưởng',phat:'Phạt tiền, đòn roi',truc:'Trục xuất',tu:'Xử tử tại gia'};
const RULE_G={cambac:'phat',camxa:'phat',trugian:'truc',camdang:'truc',chiquan:'truc',quan3:'truc',quan5:'truc',camphan:'tu'};
const ruleG=k=>RULE_G[k]||'tang';
Object.assign(RULES,{
  chiquan:{n:'Chi phái không dấn thân quan trường',d:'Ngoài chi chủ, người các chi không được làm quan. Vi phạm thì trục xuất'},
  quan3:{n:'Trong tộc không quá ba người làm quan',d:'Tránh bị nghi bè đảng. Người thứ tư nhận chức là phạm, vi phạm thì trục xuất'},
  quan5:{n:'Trong tộc không quá năm người làm quan',d:'Người thứ sáu nhận chức là phạm, vi phạm thì trục xuất'},
  camphan:{n:'Không mưu phản, không thông đồng giặc',d:'Điều tối quan trọng: ai phạm bị xử tử tại từ đường, để cả họ khỏi bị liên lụy'}});
RULEX_CONFLICT.push(['quan3','quan5']);
RULES.trugian.d='Người làm quan liêm chính tăng dần, danh vọng tăng dần. Ai tham ô, nhận hối lộ thì trục xuất';
RULES.camdang.d='Quan trong nhà ít bị cuốn vào đảng tranh, ít bị hặc tội, nhưng thăng chậm. Ai kết bè phái thì trục xuất';
RULES.cambac.d='Khó nhiễm thói xấu, ổn định +4. Ai cờ bạc, rượu chè thì phạt tiền hoặc đòn roi';
RULES.camxa.d='Không ai được sống xa hoa. Ít nhiễm thói phung phí, chi tiêu -5%. Ai phung phí thì phạt tiền hoặc đòn roi';
/* lựa chọn trong sự kiện bị coi là phạm gia quy khi chữ của nó khớp, trừ khi là chữ chối từ, tố giác */
const VIO_RE=[['cambac',/cờ bạc|đánh bạc|sát phạt|gá bạc|chiếu bạc|đỏ đen|uống rượu|say rượu|rượu chè|nhậu nhẹt|nhậu|chè chén|bia rượu/i],['camxa',/xa hoa|phung phí|vung tiền|linh đình|ăn chơi/i],
  ['trugian',/hối lộ|nhận vàng|ăn chặn|biển thủ|tham ô|đút lót|bớt xén|nhận bạc|ăn tiền|nhận quà/i],['camdang',/kết bè|theo phe|vào phe|bè cánh|phe cánh|kéo bè/i],
  ['camphan',/mưu phản|khởi sự|tạo phản|làm phản|thông đồng (với )?giặc|thông địch|phản nghịch/i]];
const VIO_NOT=/thuốc|chữa|thầy thuốc|bệnh|sát trùng|xoa bóp|cúng|tế lễ|biếu|tặng|quà|từ chối|không nhận|chẳng nhận|trả lại|tố giác|vạch mặt|bắt (giữ|hắn|bọn)|cấm|khuyên|can ngăn|bỏ (rượu|bạc)|cai /i;
function vioOf(o){if(o&&o.vio&&S&&rule(o.vio))return o.vio;if(!o||!o.l||!S||!S.rules.length)return null;const l=String(o.l);if(VIO_NOT.test(l))return null;for(const [k,re] of VIO_RE)if(rule(k)&&re.test(l))return k;return null}
function ruleHit(...a){return ENGX.fn.ruleHit(...a)}
function vioAdd(c,k,seen){c.vio=c.vio||{};c.vio[k]=(c.vio[k]||0)+1;
  const disc=seen!=null?seen:clamp(0.3+(100-c.tri)/300+(S.uy??50)/400,0.1,0.9);
  if(chance(disc))enqueue('vio',S.head,{who:c.id,k});else{(S.rumor=S.rumor||[]).push({id:c.id,k,t:S.t});if(S.rumor.length>20)S.rumor.shift()}}
const uyAdd=d=>{S.uy=clamp((S.uy??50)+d,0,100)};
const uyWord=()=>{const u=S.uy??50;return u>=80?'Nghiêm như sắt':u>=60?'Được nể sợ':u>=40?'Vừa phải':u>=20?'Lỏng lẻo':'Không ai sợ'};
function vioPopup(h,it){const c=P(it.who);const k=it.k;if(!h||!c||!inClan(c)||!RULES[k]||isHead(c)){setTimeout(nextPopup,0);return}
  S.rumor=(S.rumor||[]).filter(x=>!(x.id===c.id&&x.k===k));
  const n=(c.vio&&c.vio[k])||1;let g=ruleG(k);if(g==='phat'&&n>=3)g='truc';
  const fine=Math.max(mm(5),Math.round((c.purse||0)*0.3));const fam=()=>alive().filter(p=>inClan(p)&&(c.parents.includes(p.id)||p.parents.includes(c.id)));
  const opts=[];
  if(g==='phat')opts.push(
    {l:`Phạt tiền ${money(fine)}`,f:()=>{const v=Math.min(fine,Math.max(0,c.purse||0));c.purse=(c.purse||0)-v;S.money+=fine-v;addStat(c,'tam',-8);addRel(c,h,-5);uyAdd(3);S.on=clamp(S.on+1,0,100);return `${esc(c.given)} nộp phạt, cúi đầu nhận lỗi.`}},
    {l:'Phạt đòn trước từ đường',s:'Đau nhưng nhớ đời',f:()=>{addStat(c,'suc',-R(6,14));addStat(c,'tam',-12);addRel(c,h,-10);uyAdd(4);S.on=clamp(S.on+1,0,100);c.flags.ran=S.t;c.habits.forEach(x=>{if(c.vlv&&c.vlv[x])c.vlv[x]=Math.max(0,c.vlv[x]-15)});return `Roi mây vụt xuống trước bàn thờ tổ. ${esc(c.given)} không dám tái phạm, ít nhất là một thời gian.`}},
    {l:'Tha lần này',s:'Gia pháp lỏng đi',f:()=>{uyAdd(-6);S.on=clamp(S.on-1,0,100);addRel(c,h,4);return 'Gia chủ cho qua. Người trong nhà nhìn nhau, hiểu rằng gia quy cũng chỉ đến thế.'}});
  if(g==='truc')opts.push(
    {l:'Trục xuất khỏi gia phả',s:'Đúng gia quy, người nhà đau lòng',f:()=>{doExpel([c],true);uyAdd(8);log(`${nameOf(c)} bị trục xuất vì phạm gia quy "${RULES[k].n}".`,'hi');return `Tên ${esc(c.given)} bị gạch khỏi gia phả. Từ nay việc của người ấy không còn dính đến gia tộc.`}},
    {l:'Phạt nặng thay cho trục xuất',s:'Giữ người, gia pháp kém nghiêm',f:()=>{const v=Math.min(fine*2,Math.max(0,c.purse||0));c.purse=(c.purse||0)-v;addStat(c,'suc',-R(8,16));addStat(c,'tam',-15);addRel(c,h,-12);uyAdd(-2);c.flags.ran=S.t;return `${esc(c.given)} chịu đòn, chịu phạt, được giữ lại trong họ.`}},
    {l:'Tha, chỉ răn dạy',s:'Uy gia pháp giảm mạnh',f:()=>{uyAdd(-10);S.on=clamp(S.on-3,0,100);c.flags.ran=S.t;return 'Gia chủ nói vài lời rồi thôi. Cả họ xì xào.'}});
  if(g==='tu')opts.push(
    {l:'Xử tử tại từ đường',s:'Giữ cả họ khỏi liên lụy. Quan phủ biết thì gia chủ khó yên',f:()=>{const mid=alive().some(p=>inClan(p)&&p.job==='quan'&&p.lv>=4);let t='';
      fam().forEach(p=>{addStat(p,'tam',-18);p.oan=Math.min(100,(p.oan||0)+20)});die(c,'bị xử theo gia pháp tại từ đường');uyAdd(15);S.on=clamp(S.on-5,0,100);
      if(rule('nghiem')||rule('tohuan'))cf(3,'Giữ nghiêm gia pháp');else cf(-5,'Xử tử người nhà');
      if(chance(mid?0.15:0.3)){const v=mm(40);S.money-=v;cf(-10,'Tư hình bị quan phủ tra hỏi');addStat(h,'suc',-15);t=` Quan phủ nghe tin, đòi gia chủ lên hầu tra vì tội tự tiện xử người. Phải nộp ${money(v)} mới yên.`}
      return `Cửa từ đường đóng lại. Cả họ quỳ lặng trước bàn thờ tổ.${t}`}},
    {l:'Trục xuất thay vì xử tử',s:'Người ấy còn sống ở ngoài',f:()=>{doExpel([c],true);uyAdd(3);return `${esc(c.given)} bị đuổi khỏi họ trong đêm. Từ nay tội của người ấy không còn dính đến gia tộc.`}},
    {l:'Bao che, giấu chuyện',s:'Uy gia pháp sụp, mầm họa còn đó',f:()=>{uyAdd(-25);S.on=clamp(S.on-8,0,100);c.flags.cover={k,t:S.t};return 'Gia chủ ra lệnh không ai được hé răng. Nhưng lửa giấu trong giấy, chẳng biết đến bao giờ.'}});
  const GT={phat:'Điều này thuộc nhóm phạt tiền, đòn roi.',truc:n>=3&&ruleG(k)==='phat'?'Đã tái phạm nhiều lần, theo gia quy phải trục xuất.':'Điều này thuộc nhóm trục xuất.',tu:'Đây là điều tối quan trọng: phạm thì xử tử tại gia.'};
  choicePopup(h,'Gia pháp',`${c.given} phạm gia quy`,`${esc(nameOf(c))} phạm điều <b>${esc(RULES[k].n)}</b>${n>1?`, lần thứ ${n}`:''}. ${GT[g]} Uy gia pháp hiện: ${uyWord().toLowerCase()}.`,opts)}
/* mỗi năm: dò các vi phạm không đến từ lựa chọn (tật xấu kéo dài, quan tham, chi phái làm quan, quá số người làm quan) */
function nuoiYear(){ /* v6.5.4: con nhỏ lớn lên dưới gia pháp nghiêm thì nghe lời, buông lỏng thì ngỗ nghịch */
  const u=S.uy??50;const d=(u>=60?1:u<35?-1:0)+(rule('nghiem')?1:0)+(rule('hieudao')?1:0)-(rule('tuquyet')?1:0);
  alive().forEach(p=>{if(age(p)<16&&!isHead(p)&&d)p.flags.nuoi=clamp((p.flags.nuoi||0)+d,-12,12)})}
function nhaChat(){const h=mainHH();const cap=HOMES[HH(h).home].cap;
  if(head()&&hhCount(h)>=cap&&HH(h).home<HOMES.length-1&&S.t-(S.nhaChatT??-99)>=36&&alive().some(p=>inClan(p)&&inMain(p)&&!p.inLaw&&age(p)>=25&&p.parents.some(x=>x===S.head||x===head().spouse))){S.nhaChatT=S.t;enqueue('ev',S.head,{ev:'gt_nha_chat',data:{}})}}
function vioTick(){nuoiYear();nhaChat();
  /* d.1.5.101: chuyện gia chủ bao che có thể lộ (lời kể đã hứa "lửa giấu trong giấy") */
  alive().forEach(p=>{const cv=p.flags.cover;if(!cv)return;if(!inClan(p)){delete p.flags.cover;return}if(chance(0.08)){delete p.flags.cover;const nm=RULES[cv.k]?RULES[cv.k].n:'gia quy';cf(-6,'Chuyện bao che trong họ lộ ra');uyAdd(-5);log(`Chuyện ${nameOf(p)} phạm điều ${nm} mà được bao che đã lộ ra ngoài. Họ ${S.surname} mang tiếng, uy gia pháp giảm thêm.`,'hi')}});if(!head()||!S.rules.length)return;const mh=mainHH();
  const L=alive().filter(p=>inClan(p)&&!isHead(p)&&age(p)>=12);const once=(p,k)=>!(p.vio&&p.vio[k]);
  L.forEach(p=>{
    if(rule('cambac')&&p.habits.some(x=>['bac','ruou','donhau'].includes(x)&&vlv(p,x)>=40)&&chance(0.5))vioAdd(p,'cambac');
    if(rule('camxa')&&p.habits.includes('xahoa')&&chance(0.5))vioAdd(p,'camxa');
    if(rule('trugian')&&p.job==='quan'&&p.liem<35&&chance(0.4))vioAdd(p,'trugian');
    if(rule('chiquan')&&['quan','quan_ngu'].includes(p.job)&&p.hh!==mh&&!(branchLeader(p.hh)&&branchLeader(p.hh).id===p.id)&&once(p,'chiquan'))vioAdd(p,'chiquan',1)});
  const k=rule('quan3')?'quan3':rule('quan5')?'quan5':null;
  if(k){const lim=k==='quan3'?3:5;const all=alive().filter(p=>inClan(p)&&['quan','quan_ngu'].includes(p.job));
    if(all.length>lim)all.filter(p=>!isHead(p)).sort((a,b)=>(b.postT||b.enlistT||0)-(a.postT||a.enlistT||0)).slice(0,all.length-lim).forEach(p=>{if(once(p,k))vioAdd(p,k,1)})}
  S.rumor=(S.rumor||[]).filter(x=>S.t-x.t<120)}
/* mỗi năm một lần: còn chỗ trống gia quy và đã hết thời gian chờ thì nhắc gia chủ */
function ruleRemindPopup(h){const free=ruleSlots()-S.rules.length;if(!h||free<=0||S.noRuleRemind){setTimeout(nextPopup,0);return}
  choicePopup(h,'Gia quy','Gia quy còn chỗ trống',`Gia quy của họ ${esc(S.surname)} còn trống ${free} điều. Lập thêm gia quy giúp người nhà, nhất là những người ở xa không ở dưới mắt gia chủ, biết điều gì được làm, điều gì không. Gia quy chia bốn nhóm: tăng trưởng; phạt tiền, đòn roi; trục xuất; xử tử tại gia.`,[
    {l:'Mở trang Gia tộc để lập gia quy',go:()=>{running=false;closeModal();page='giatoc';render()}},
    {l:'Để sau, năm sau nhắc lại',f:()=>'Gia chủ gác chuyện gia quy lại.'},
    {l:'Thôi, đừng nhắc nữa',f:()=>{S.noRuleRemind=1;return 'Từ nay không nhắc chuyện gia quy nữa.'}}])}
function dropRule(k){if(!S.rules.includes(k))return;S.rules=S.rules.filter(x=>x!==k);if(S.t>0)S.on=clamp(S.on-3-(rule('tohuan')&&k!=='tohuan'?4:0),0,100);log(`Bỏ gia quy: ${RULES[k].n.toLowerCase()}.`)}
/* gia chủ mới muốn bỏ điều trái tính mình */
const RULE_HATE={thanhliem:c=>axv(c,'thanh')<30||has(c,'thamlam'),trugian:c=>axv(c,'thanh')<30||has(c,'thamlam'),tietkiem:c=>axv(c,'tiet')<30,camxa:c=>axv(c,'tiet')<30,cambac:c=>c.habits.includes('bac')||c.habits.includes('ruou'),
  hieuhoc:c=>c.tri<35,thuhuong:c=>c.tri<35,nghiem:c=>axv(c,'diem')>=75&&axv(c,'rong')>=70,khoandung:c=>axv(c,'diem')<30,thuongvo:c=>c.vo<30&&c.tri>=70,trongthuong:c=>axv(c,'tv')<30,nghia:c=>axv(c,'rong')<25,nghiadien:c=>axv(c,'rong')<25};
function newHeadRules(h){const k=S.rules.find(r=>RULE_HATE[r]&&RULE_HATE[r](h));if(k)enqueue('rulechg',h.id,{k})}
function rulechgPopup(...a){return ENGX.fn.rulechgPopup(...a)}
/* họ hàng đòi thêm, người trong tộc đề nghị */
function ruleYear(...a){return ENGX.fn.ruleYear(...a)}
function rulepropPopup(...a){return ENGX.fn.rulepropPopup(...a)}
function ruleforcePopup(...a){return ENGX.fn.ruleforcePopup(...a)}
/* hiệu ứng hằng tháng của các gia quy mới */
function ruleMonth(...a){return ENGX.fn.ruleMonth(...a)}

/* ================= cảnh giới sau 100: danh hiệu, cửa ải, thiên cơ mở 200 ================= */
const gateCap=(c,k)=>k==='suc'?100:Math.max(150,(c.gate&&c.gate[k])||0); /* d.1.5.36 (chủ dự án 25/11): bỏ hộp mốc 100, 120, 140; chỉ số tăng tự do tới 150, vượt 150 chỉ bằng Thiên cơ (mở tới 200) */ /* v6.7.0-d2: sức khỏe không có cổng đột phá */
const hardCap=(c,k)=>k==='suc'?100:(c.g200&&c.g200[k])?200:150;
const nextGate=g=>g===100?120:g===120?140:g===140?150:g===150?200:g;
const statV=(c,k)=>c[k];
/* v6.3.2: danh hiệu không còn tự hiện khi chỉ số đủ; phải được công nhận qua sự kiện hoặc kỳ ngộ (xem confer) */
function titleIdx(c,k){return ctRank(c,k)}
function titleOf(c,k){const i=ctRank(c,k);return i>=0?STITLE[k][i][1]:null}
function autoTitle(c,k,g){const pr=g===100?0.4:g===120?0.3:0.25;if(!chance(pr))return;let L=[];try{L=brkPaths(c,k,g)}catch(e){}
  const p=L.find(x=>x.gain&&!has(c,x.gain));if(!p)return;addTrait(c,p.gain);const T=TRAITS[p.gain];
  log(`${nameOf(c)} ${SN[k].toLowerCase()} đạt ${g}, được đặc tính ${T?T.n:p.gain}.`,'gd');}
function gateCheck(c,a){if(a<8)return;c.msQ=c.msQ||{};c.ttl=c.ttl||{};
  for(const [k] of STATS){if(k==='suc')continue;const g=gateCap(c,k);const v=c[k];
    {c.msAuto=c.msAuto||{};for(const gg of GATES){if(v>=gg-0.6&&!c.msAuto[k+gg]){c.msAuto[k+gg]=1;autoTitle(c,k,gg)}}} /* d.1.5.36: chạm mốc 100, 120, 140 không còn hộp đột phá; có xác suất tự nhận đặc tính (danh hiệu) hợp người, ghi vào thư nhà */
    const i=titleIdx(c,k);if(i>(c.ttl[k]??-1)){const first=c.ttl[k]==null&&i>0&&S.t-c.born<12*20;c.ttl[k]=i;if(i>=1&&!first)enqueue('ttl',c.id,{k,i})}}}
function ttlPopup(c,it){const [n,t]=STITLE[it.k][it.i];const f=Math.round(4+it.i*4);c.fame+=f;cf(f*0.3,'Người nhà đạt danh hiệu');log(`${nameOf(c)} ${SN[it.k].toLowerCase()} đạt ${n}, người đời gọi là "${t}".`,'gd');
  infoPopup(c,`${SN[it.k]} ${n}`,`"${t}"`,`${esc(c.given)} đã đạt ${SN[it.k].toLowerCase()} ${n}. Tiếng tăm lan ra, người ta bắt đầu gọi là <b>${esc(t)}</b>.${it.i+1<STITLE[it.k].length?` Danh hiệu kế tiếp ở mốc ${STITLE[it.k][it.i+1][0]}.`:''}`+fx(c,{tam:5}))}
const THIENCO={tri:'Một đêm sao Văn Khúc sáng rực, trong mộng có người đưa cho một cuốn sách không chữ.',vo:'Trên đỉnh núi tuyết, một bóng người áo trắng múa kiếm giữa trăng, mỗi đường kiếm như vẽ ra trời đất.',
  suc:'Một vị lão nhân tóc bạc mà mặt hồng như trẻ thơ chỉ vào ngọn núi phía tây: "Nơi ấy có suối thuốc ba trăm năm mới chảy một lần."',mi:'Trong giấc mơ, một nữ nhân không rõ mặt mỉm cười, cả vườn hoa nở bung trong đêm đông.',eq:'Một vị cao tăng trăm tuổi gõ cửa, chỉ nói một câu: "Ngươi đã thấu lòng người, nay có muốn thấu lòng trời?"'};
function thiencoTick(c){if(age(c)<20||c.brk)return; /* d9.8: bỏ c.away (chủ dự án 23/11: lính, quan xa không mở được mốc 200, về nhà mới mở) */for(const [k] of STATS){if(gateCap(c,k)!==150||(c.flags['tc_'+k]))continue;const v=k==='suc'?c.cap.suc:c[k];if(v<148)continue;
  if(chance(0.012*(0.5+c.duyen/100)*(1+famLuck()/150)*(1+tsum(c,'brk')/20))){c.flags['tc_'+k]=1;enqueue('thienco',c.id,{k});return}}}
function thiencoPopup(c,it){const k=it.k;const p=BRK100[k].find(x=>x.id==='thien');
  choicePopup(c,'Thiên cơ',`Thiên cơ: ${SN[it.k].toLowerCase()}`,`${THIENCO[k]} ${esc(c.given)} biết đây là cơ duyên ngàn năm có một, qua được thì ${SN[k].toLowerCase()} có thể vượt khỏi giới hạn của người phàm. Mất một hai năm, thành bại khó lường.`,[
    {l:'Dốc hết lòng lĩnh ngộ',f:x=>brkStart(c,k,p,150)},{l:'Phàm nhân không dám mơ cao',f:x=>'Lòng tiếc nuối mãi về sau.'+fx(c,{tam:-4})}])}
function initBrk62(){for(const [k] of STATS){if(!BRK100[k].some(p=>p.id==='thien'))BRK100[k].push({id:'thien',l:'Lĩnh ngộ thiên cơ',d:'Cơ duyên ngàn năm',mo:[16,30],sp:{[k]:1,duyen:.6},hidden:1})}}

/* ================= kêu gọi nhờ danh vọng ================= */
function keugoiPopup(){const h=head();if(!h)return;const f=S.fame;const pool=mm(Math.max(10,f/10));
  choicePopup(h,'Danh vọng','Kêu gọi',`Danh vọng gia tộc ${fmt(f)}. Nhà có tiếng thì một lời kêu gọi, người trong vùng sẵn lòng góp sức góp của. Mỗi ba năm chỉ nên kêu gọi một lần.`,[
    {l:'Kêu gọi quyên góp đắp đê, sửa đường',f:x=>{S.kgT=S.t+36;cf(Math.max(5,f*0.03),'Đứng ra lo việc làng');S.on=clamp(S.on+3,0,100);S.hung=clamp(S.hung+3,0,100);return `Dân làng góp được ${money(pool)}, đường đê sửa xong, ai cũng nhắc tên họ ${esc(S.surname)}.`}},
    {l:'Kêu gọi lập nghĩa thương cứu đói',c:()=>!!S.disaster||tierIdx()>=3,f:x=>{S.kgT=S.t+36;const own=Math.min(Math.max(0,S.money),mm(40));S.money-=own;cf(Math.max(8,f*0.05),'Lập nghĩa thương cứu đói');return `Gia tộc bỏ ${money(own)}, các nhà khác góp thêm ${money(pool)}. Kho thóc nghĩa thương mở cửa, dân đói kéo đến lạy tạ.`}},
    {l:'Kêu gọi họ hàng góp xây từ đường',c:()=>!S.tuduong,f:x=>{S.kgT=S.t+36;let got=0;alive().forEach(p=>{if(p.purse>mmn(1)&&chance(0.3+obey(p)/200)){const v=Math.round(p.purse*0.15);p.purse-=v;got+=v}});const need=mm(20);if(got+S.money*0.3>=need){S.money-=Math.max(0,need-got);S.tuduong=1;S.on=clamp(S.on+6,0,100);cf(10,'Xây từ đường');return `Con cháu góp ${money(got)}. Từ đường khánh thành, hương khói nghi ngút.`}S.money+=got;return `Mới góp được ${money(got)}, chưa đủ xây, tạm gửi vào công quỹ.`}},
    {l:'Thôi',f:x=>''}])}

/* ================= hằng tháng, hằng năm ================= */
function v62Month(){
  ensure62();
  alive().forEach(c=>{if(!inClan(c))return;const a=age(c);
    if(c.away&&c.away.until&&S.t>=c.away.until&&['odo','sep'].includes(c.away.type)){const aw0=c.away,t=c.away.type;c.away=null;if(aw0.back){log(String(aw0.back).replace('{n}',nameOf(c)),'gd')}else if(t==='odo'){log(`${nameOf(c)} hết hạn ở đợ, trở về nhà.`,'gd');addStat(c,'tam',10)}else log(`${nameOf(c)} trở về sau thời gian ly thân.`)}
    if(c.viec&&!c.viec.q&&S.t>=c.viec.end){c.viec.q=1;enqueue('big',c.id,{})}
    jobGrow(c);kidLearn(c,a);oanTick(c);thiencoTick(c);ctTick(c)});
  loveTick();outsTick();debtTick();ruleMonth();
  if(S.on<30&&chance(0.03)){const ps=alive().filter(p=>age(p)>=14&&!p.away&&!isHead(p));if(ps.length)enqueue('ev',pick(ps).id,{ev:pick(['v62_on_trom_nha','v62_on_bo_nha','v62_on_cai_va'])})}
  if(month()===1)v62Year()}
function v62Year(){
  alive().forEach(c=>{const a=age(c);v62Drift(c,a);
    if(rule('phanho')&&inMain(c)&&married(c)&&!c.inLaw&&!isHead(c)&&a>=25&&(c.gen||1)>=2&&!offOf(c)&&chance(0.35)&&!S.queue.some(q=>q.kind==='ask'))enqueue('ask',c.id,{t:'moveout'})});
  tumatCheck();ruleYear()}
function ensure62(){if(S.v62)return;S.v62=1;S.inlaws=S.inlaws||[];
  S.people.forEach(p=>{p.gate=p.gate||{};STATS.forEach(([k])=>{if(p.gate[k]==null&&p.ms&&p.ms[k]&&p.ms[k].includes(100)&&!(p.brk&&p.brk.k===k)&&(k==='suc'?p.cap.suc:p[k])>=99)p.gate[k]=120})})}
/* ================= bổ nhiệm quan ================= */
/* chọn chức cao nhất không vượt phẩm r mà người đó gần đủ điều kiện */
function appoint(c,r,keepJob){
  if(c.flags&&c.flags.phoma&&r>5)r=5;
  if(c.flags&&c.flags.lai&&r>3)r=3; /* xuất thân thư lại: tới Lục phẩm là cùng */ /* phò mã không nắm thực quyền */
  if(r>7&&pmBlock()&&inClan(c))r=7;
 /* ân oán họ Phạm chưa khép: nhà mình không lên được Nhất phẩm văn */
  if(c.job!=='quan'){if(!keepJob)setJob(c,'quan');else{c.job='quan';c.m=c.m||0}}
  const kp=kinPosts(c);const cur=seatOfC(c);
  const soft=T=>{for(const k in T.req)if(c[k]<T.req[k]*0.85)return false;return true};
  const tids=Object.keys(OFFICES).filter(id=>!OFFICES[id].mil&&OFFICES[id].tag!=='y'&&OFFICES[id].r<=r&&soft(OFFICES[id])).map(id=>[id,OFFICES[id].r+Math.random()*0.9]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  const free=k=>k!==cur&&!barReason(c,k,kp);
  let key=null;
  for(const tid of tids){const ks=shuf(DX.seatKeys(tid)).filter(free);if(!ks.length)continue;
    const vac=ks.filter(k=>S.off&&S.off[k]&&S.off[k].vac);key=vac.length?vac[0]:ks[0];break}
  if(!key){const ks=shuf(DX.seatKeys('dichthua').concat(DX.seatKeys('chubo'))).filter(free);key=ks[0]||DX.seatKeys('dichthua')[0]}
  const old=offState(key).n;
  assignPost(c,key);
  /* v6.4.1.4: sử ký quan trường */
  if(!DRY){const H=qtH();if(!H.first){H.first=S.t;qtLog('Khai khoa nhập sĩ',`${nameOf(c)} là người đầu tiên của họ ${esc(S.surname)} bước vào quan trường.`)}
    if(r>=6&&!c.flags.qtHi){c.flags.qtHi=1;qtLog('Vào hàng đại thần',`${nameOf(c)} lên tới ${RANKS[r]}.`)}}
  return {id:seatT(key),key,old};
}
const hasJob=(...js)=>home().some(p=>js.some(j=>j===p.job||(j.startsWith('biz:')||['yquan','tiem','xuong','loren','truong','voquan'].includes(j))&&p.job==='chu'&&bizOf(p)&&bizOf(p).type===j.replace('biz:','')));
const isOfficialFamily=()=>alive().some(p=>['quan','nguy'].includes(p.job));

/* ================= chân dung sinh từ tên ================= */
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function avatarSVG(c,size){
  /* d.1.5.56: ảnh vẽ sẵn; không có thì vẽ kiểu cũ bên dưới */
  if(window.BN_ANH){const anh=window.BN_ANH.svg(c,size,c._age!=null?c._age:age(c),S,!!S&&!!S.people&&S.people.indexOf(c)>=0&&married(c)&&tierIdx()>=4);if(anh)return anh}
  const h=hashStr(c.surname+c.given+c.id);const a=c._age!=null?c._age:age(c);const f=c.g==='nữ';
  const r=k=>(h>>>(k*3))%7;
  const skins=['#f1d3b3','#e8c29c','#d9ab83','#c99370'];const skin=skins[h%4];
  const old=a>=55;const kid=a<12;
  const hair=old?'#b9b6ae':a>=45&&r(2)<3?'#5e5a55':['#1d1a17','#2b211b','#3a2a1e'][r(3)%3];
  const hue=(h>>>8)%360;
  let robe=`hsl(${hue},38%,${f?52:40}%)`;
  if(c.job==='quan')robe=c.lv>=6?'#7a1f1f':c.lv>=3?'#a33a2a':'#2f5a7a';
  if(c.job==='quan_ngu')robe='#5d6266';if(c.job==='vua')robe='#c9a227';if((c.tuoc||0)>0&&c.job!=='quan')robe='#6a3f8a';
  const eyeY=31,ew=r(4)%3;
  const eyes=f?`<path d="M23 ${eyeY}q3-${2+ew/2} 6 0M35 ${eyeY}q3-${2+ew/2} 6 0" stroke="#2a1d16" stroke-width="1.6" fill="none" stroke-linecap="round"/>`
             :`<path d="M23 ${eyeY}h6M35 ${eyeY}h6" stroke="#2a1d16" stroke-width="${1.8+ew*0.3}" stroke-linecap="round"/>`;
  const brow=`<path d="M22 ${eyeY-4}l7 ${f?0:-1}M35 ${eyeY-4+(f?0:-1)}l7 ${f?0:1}" stroke="${hair}" stroke-width="${f?1:1.8}" stroke-linecap="round"/>`;
  const mouth=c.dead!=null?`<path d="M28 41h8" stroke="#7a3b30" stroke-width="1.4"/>`:`<path d="M28 40q4 ${c.tam>=50?3:-1} 8 0" stroke="#7a3b30" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
  const blush=f&&!old?`<circle cx="22" cy="37" r="2.6" fill="#e58f86" opacity=".45"/><circle cx="42" cy="37" r="2.6" fill="#e58f86" opacity=".45"/>`:'';
  let back='',top='',beard='';
  if(f){
    back=`<path d="M14 34q-2-22 18-23q20 1 18 23v10q-4-6-6-14h-24q-2 8-6 14z" fill="${hair}"/>`;
    const st=r(5)%3;
    top=st===0?`<circle cx="32" cy="9" r="7" fill="${hair}"/><path d="M22 9h20" stroke="#c9a227" stroke-width="1.6"/>`
      :st===1?`<circle cx="18" cy="14" r="6" fill="${hair}"/><circle cx="46" cy="14" r="6" fill="${hair}"/>`
      :`<ellipse cx="32" cy="10" rx="11" ry="6" fill="${hair}"/><circle cx="42" cy="9" r="2" fill="#a5342a"/>`;
    if(kid)top=`<circle cx="20" cy="13" r="4.5" fill="${hair}"/><circle cx="44" cy="13" r="4.5" fill="${hair}"/>`;
    top+=`<path d="M19 26q2-13 13-13q11 0 13 13q-6-7-13-7q-7 0-13 7z" fill="${hair}"/>`;
  }else{
    top=`<path d="M19 27q0-15 13-15q13 0 13 15q-5-8-13-8q-8 0-13 8z" fill="${hair}"/>`;
    if(kid)top+=`<circle cx="32" cy="10" r="3.5" fill="${hair}"/>`;
    else if(c.job==='quan')top+=`<path d="M20 18q12-12 24 0v-3q-12-10-24 0z" fill="#16130f"/><rect x="21" y="7" width="22" height="11" rx="4" fill="#16130f"/><rect x="8" y="12" width="13" height="3" rx="1.5" fill="#16130f"/><rect x="43" y="12" width="13" height="3" rx="1.5" fill="#16130f"/>`;
    else if(c.job==='quan_ngu')top+=`<path d="M18 22q0-14 14-14t14 14z" fill="#6f7478"/><path d="M32 3v6" stroke="#a5342a" stroke-width="3"/>`;
    else if(c.job==='hiep')top+=`<path d="M8 20l24-12 24 12z" fill="#b7975a"/><path d="M8 20h48" stroke="#7a4f32" stroke-width="1.2"/>`;
    else if(c.job==='vua')top+=`<rect x="22" y="5" width="20" height="9" fill="#c9a227"/><path d="M18 5h28" stroke="#c9a227" stroke-width="2"/>`;
    else top+=`<circle cx="32" cy="10" r="4.5" fill="${hair}"/><path d="M28 12h8" stroke="#7a4f32" stroke-width="1.6"/>`;
    if(a>=35&&r(6)<4)beard=r(6)%2?`<path d="M26 43q6 ${old?14:8} 12 0" fill="${hair}"/>`:`<path d="M25 39q-2 3 0 5M39 39q2 3 0 5M27 38q5-2 10 0" stroke="${hair}" stroke-width="1.6" fill="none"/>`;
  }
  const wrin=old?`<path d="M21 35l3 1M43 35l-3 1" stroke="#8a6a55" stroke-width=".8"/>`:'';
  const s=size||40;
  return `<svg class="ava" width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true" style="${c.dead!=null||c.left?'filter:grayscale(1);opacity:.75':''}">
  <circle cx="32" cy="32" r="32" fill="hsl(${(hue+150)%360},28%,86%)"/>${back}
  <path d="M8 64q2-16 24-17q22 1 24 17z" fill="${robe}"/><path d="M26 47l6 8 6-8" fill="${f?'#f3e6d0':'#ece3d2'}"/>
  <rect x="28" y="40" width="8" height="8" fill="${skin}"/>
  <ellipse cx="32" cy="31" rx="${kid?12:13}" ry="${kid?13:15}" fill="${skin}"/>${top}${brow}${eyes}${blush}${mouth}${beard}${wrin}</svg>`;
}

/* ================= nhà cửa vẽ tay ================= */
function roof(x1,x2,y,h){const m=(x1+x2)/2;return `<path class="r" d="M${x1-10} ${y+h} Q${x1-2} ${y+h-3} ${x1+6} ${y} L${x2-6} ${y} Q${x2+2} ${y+h-3} ${x2+10} ${y+h} Z"/><path d="M${x1+6} ${y} Q${m} ${y-5} ${x2-6} ${y}" stroke-width="3" fill="none" style="stroke:var(--roof)"/>`}
function hall(x,w,y,h){return `<rect class="w" x="${x}" y="${y}" width="${w}" height="${h}"/>`+Array.from({length:Math.max(1,Math.floor(w/22))},(_,i)=>`<rect class="d" x="${x+8+i*22}" y="${y+h-20}" width="10" height="20"/>`).join('')+`<rect class="d" x="${x}" y="${y+h-3}" width="${w}" height="3"/>`}
function homeSVG(t){
  let g='';
  if(t===0)g=`<path class="s" d="M80 118 L120 70 L160 118 Z"/><rect class="d" x="113" y="100" width="14" height="18"/>`;
  if(t===1)g=`<rect class="w" x="84" y="94" width="72" height="26"/><path class="s" d="M72 98 L120 64 L168 98 Z"/><rect class="d" x="113" y="102" width="14" height="18"/><rect class="d" x="92" y="102" width="12" height="8"/><rect class="d" x="136" y="102" width="12" height="8"/>`;
  if(t===2)g=hall(72,96,92,28)+roof(72,168,76,18)+`<circle class="tr" cx="50" cy="96" r="12"/><rect class="d" x="48" y="100" width="4" height="20"/>`;
  if(t===3)g=hall(30,52,96,24)+roof(30,82,82,15)+hall(158,52,96,24)+roof(158,210,82,15)+hall(88,64,86,34)+roof(88,152,68,19);
  if(t===4)g=hall(20,50,98,22)+roof(20,70,86,13)+hall(170,50,98,22)+roof(170,220,86,13)+hall(80,80,82,38)+roof(80,160,66,18)+roof(92,148,52,15)+`<rect class="se" x="113" y="104" width="14" height="16"/><circle class="se" cx="74" cy="104" r="4"/><circle class="se" cx="166" cy="104" r="4"/>`;
  if(t===5)g=`<ellipse class="wa" cx="190" cy="122" rx="40" ry="6"/>`+hall(14,46,100,20)+roof(14,60,90,11)+hall(76,88,82,38)+roof(76,164,66,18)+roof(90,150,52,15)+`<rect class="w" x="186" y="58" width="22" height="58"/>`+roof(186,208,48,12)+roof(186,208,70,10)+roof(186,208,90,10)+`<circle class="tr" cx="226" cy="100" r="11"/><rect class="se" x="113" y="104" width="14" height="16"/>`;
  return `<svg viewBox="0 0 240 130" role="img" aria-label="${HOMES[t].n}"><style>.r{fill:var(--roof)}.w{fill:var(--wall)}.d{fill:var(--wood)}.s{fill:var(--straw)}.tr{fill:var(--jade)}.se{fill:var(--seal)}.wa{fill:var(--sky);stroke:var(--jade);stroke-width:1}</style>
  <rect width="240" height="130" style="fill:var(--sky)"/><path d="M0 60 Q40 40 80 58 T160 50 T240 56 V130 H0 Z" style="fill:var(--ground);opacity:.35"/>
  <rect y="118" width="240" height="12" style="fill:var(--ground)"/>${g}</svg>`;
}

/* ================= trang ================= */
const PAGES=[
  ['giapha','Gia phả',()=>true],
  ['cosngoi','Cơ ngơi',()=>true],
  ['ruong','Đất phong',()=>landTotal()>0||farmArea()>0||tierNow()>=2||(S.proj||[]).length>0], /* d9.5: dự án cơ sở gia tộc nằm ở đây (chủ dự án 21/11) */
  ['kinhdoanh','Kinh doanh',()=>S.biz.length>0||alive().some(p=>Object.keys(BIZ).some(t=>canOwn(p,t)))],
  ['kho','Kho & buôn',()=>Object.values(S.kho).some(v=>v>=1)||S.trips.length>0||alive().some(p=>['tieunhi','hangrong'].includes(p.job)||p.job==='chu')],
  ['bando','Thế giới',()=>true],
  ['quan','Quan trường',()=>alive().some(p=>inClan(p)&&p.job==='quan')], /* d9.6: chỉ hiện khi nhà có người đang làm quan, hết người thì ẩn (chủ dự án 22/11), không hiện chỉ vì ứng thí */
  ['giatoc','Gia tộc',()=>true],
  ['nhatky','Nhật ký',()=>true]];
function unlockPages(){
  S.pages=S.pages||['giapha','cosngoi','giatoc','nhatky'];S.newPages=S.newPages||[];
  PAGES.forEach(([id,n,ok])=>{if(!S.pages.includes(id)){let v=false;try{v=ok()}catch(e){}if(v){S.pages.push(id);S.newPages.push(id);log(`Mở trang mới: ${n}.`,'gd')}}});
}

/* ================= giải thích khi bấm ================= */
const INFO={
  focus:['Thời gian rảnh','Mỗi người tự chọn việc rảnh theo ý thích, tính cách và túi tiền. Gia chủ ép được, nhưng chỉ giữ được một thời gian rồi người đó quay về ý mình. Không đủ tiền thì không theo được thú vui tốn kém. Việc phụ đem tiền về túi riêng, có mùa và có chuyện riêng.'],
  gop:['Góp công quỹ','Phần tiền công mà mọi người đi làm ở nhà chính đều phải nộp về công quỹ chung. Góp nhiều thì công quỹ dày nhưng người nhà kém vui. Gia chủ thì nộp hết. Chi phái ở riêng góp một phần hai mươi làm giỗ chạp.'],
  coff:['Chức trong tộc','Khi đời thứ hai đã lập gia đình, gia tộc có thể đặt chức. Người giữ chức phải ở nhà chính, được trả lương từ công quỹ vào tiền riêng, được gia tộc nuôi. Ra ở riêng thì thôi chức.'],
  purse:['Tiền riêng','Người trên 18 tuổi ở nhà chính phải tự lo ăn tiêu bằng tiền riêng. Tiền công làm được trừ phần góp công quỹ thì vào đây. Hết tiền riêng thì công quỹ phải bù, người đó thấy mình ăn bám. Có thể góp vào công quỹ, xin cha mẹ giúp, hay được gia tộc thưởng khi lập công.'],
  money:['Công quỹ','Tiền chung của gia tộc: nuôi trẻ dưới 18, người già, nội trợ, người làm ruộng chung, người giữ chức, gia chủ. Thu từ ruộng, cơ sở của gia tộc, tô, bổng tước, lương gia chủ và phần góp của người nhà. 1.000 đồng = 1 lạng bạc, 1.000 lạng = 1 lượng vàng. Âm là đang nợ: cả nhà buồn, nợ lớn bị trừ danh vọng, quá nặng thì chủ nợ siết tài sản.'],
  net:['Thu chi tháng','Lương và lãi trừ chi tiêu của tháng trước, chưa tính mùa vụ. Xem chi tiết ở trang Cơ ngơi.'],
  fame:['Danh vọng gia tộc','Cùng tài sản quyết định gia thế. Lên nhờ người nhà có tiếng, xây nhà, đỗ đạt, tang lễ xứng đáng. Xuống vì nợ, tai tiếng, tang lễ sơ sài. Mỗi mốc danh vọng mở một đặc quyền. Xem nguồn tăng giảm và các đặc quyền ở trang Gia tộc.'],
  hung:['Hưng thịnh','Nhà đông người, có quan, có tước, làm ăn có lãi thì lên. Cao thì mọi việc thuận hơn.'],
  on:['Ổn định','Gia chủ EQ cao, mọi người vui, gia quy nghiêm, không nợ, ít bất hòa thì lên. Cao thì mọi lựa chọn dễ thành hơn.'],
  tier:['Gia thế','Điểm = danh vọng + tài sản/1000 + tước vị. Gia thế cao thì giá cả, lễ nghĩa, kỳ ngộ đều đổi theo.'],
  speed:['Tốc độ','×1 là 5 giây một tháng. Thời gian dừng khi có cửa sổ mở.'],
  tri:['Trí tuệ','Học hành, thi cử, làm quan, làm thầy, làm thuốc.'],vo:['Võ lực','Đánh nhau, tòng quân, tiêu cục, việc nặng.'],suc:['Sức khỏe','Hết là chết. Phần gạch chéo là sức khỏe tối đa đã mất vì tuổi, bệnh, sinh nở, thương tích.'],
  mi:['Mị lực','Dung mạo, phong thái. Hôn nhân, đàn hát, giao tế.'],eq:['EQ','Ăn nói, đối nhân xử thế. Buôn bán, hòa giải, làm gia chủ.'],
  tam:['Tâm trạng','Ảnh hưởng mọi cơ hội thành công và tốc độ rèn luyện. Lên xuống theo nhà cửa, mức sống, nghề, quan hệ trong nhà, kỳ ngộ.'],
  duyen:['Cơ duyên','Càng cao càng hay gặp kỳ ngộ, kỳ ngộ tốt nhiều hơn, việc khó dễ thành hơn.'],
  tv:['Tham vọng','Cao thì muốn làm chủ, muốn thi cử, muốn hơn người. Thấp thì an phận.'],cc:['Cần cù','Cao thì siêng, rèn luyện nhanh. Thấp thì lười, có thể không muốn đi làm.'],ht:['Hiếu thuận','Cao thì nghe lời bề trên. Thấp thì ngỗ nghịch, bị ép là chống đối.'],
  hd:['Hòa đồng','Cao thì dễ thân với mọi người. Thấp thì cô độc, khó gần.'],dl:['Tự lập','Cao thì muốn tự lo, có thể tự ý làm khi bị cấm. Thấp thì dựa dẫm.'],
  gan:['Gan dạ','Cao thì dám liều, lựa chọn mạo hiểm dễ thành. Thấp thì nhút nhát.'],thanh:['Thành thật','Cao thì thật thà, được tin. Thấp thì gian xảo. Trí thấp mà thật thà thì dễ bị lừa.'],
  rong:['Rộng lượng','Cao thì hay giúp người, được quý. Thấp thì ích kỷ, người nhà khó chịu.'],diem:['Điềm tĩnh','Cao thì gặp chuyện không rối. Thấp thì nóng nảy, hay gây chuyện.'],
  tiet:['Tiết chế','Cao thì khó sa vào tật xấu. Thấp thì buông thả, rất dễ nhiễm cờ bạc, rượu chè.'],yc:['Ý chí','Cao thì kiên định, dễ bỏ tật xấu. Thấp thì nhu nhược, dễ bị rủ rê.'],
  axes:['Tính cách','Mười một trục, 50 là trung bình. Từ 75 trở lên hoặc từ 25 trở xuống thì hiện thành nét tính cách. Tính cách do bẩm sinh và cha mẹ truyền, rồi thay đổi theo cách nuôi dạy, trường học, nghề, mức sống, gia quy, thói quen và những lựa chọn trong đời. Trẻ con dễ đổi, người già khó đổi.'],
  muu:['Cơ mưu','Tính kế, nhìn thấu mưu người. Lên nhờ đọc binh thư, làm quan, học cao.'],khau:['Khẩu tài','Ăn nói, thuyết phục. Phỏng vấn, buôn bán, hòa giải, khuyên răn. Lên nhờ giao du, buôn bán, dạy học.'],
  ql:['Quản trị','Quản người, quản tiền. Làm chủ cơ sở lãi hơn, nội trợ giỏi thì nhà bớt chi tiêu. Lên chậm theo chức vụ trong nghề, làm chủ cơ sở thì mỗi năm thêm 1; học sổ sách, nội trợ cũng lên. Trẻ con học được từ cha mẹ, ông bà cùng nhà. Muốn trông hay mở cơ sở cần từ 35.'],ky:['Kỹ nghệ','Tay nghề khéo. Thợ, thầy thuốc, nghệ nhân, chăn nuôi lên thông thạo nhanh hơn.'],
  vice:['Tật xấu','Có mức độ 0 đến 100. Người buông thả, nhu nhược, trẻ tuổi, mức sống xa hoa, người trong nhà cũng mắc thì dễ nhiễm. Càng nặng càng hại việc, hại tiền, dễ kéo theo tật khác. Giữ lâu trên 5 năm thì ăn vào bản tính, rất khó bỏ. Cha mẹ, gia chủ có thể răn dạy.'],
  preview:['Xem trước hệ quả','Dưới mỗi lựa chọn hiện những gì có thể tăng (▲) hoặc giảm (▼) khi thành hay bại. Thay đổi tính cách ngầm thì không hiện. Bật tắt trong Menu.'],
  pot:['Tiềm năng','Chỉ số mà người này tự đạt tới năm 18 tuổi, chưa kể học hành rèn luyện. Do gen cha mẹ và năng khiếu bẩm sinh quyết định. Tiềm năng cao thì lớn nhanh hơn và rèn luyện cũng nhanh hơn.'],
  mm:['Thông thạo','Tay nghề trong nghề hiện tại, tăng theo năm làm việc. Đủ thông thạo và chỉ số thì được thăng bậc.'],
  liem:['Liêm chính','Thấp thì lộc ngoài nhiều nhưng dễ bị hặc tội.'],merit:['Chiến công','Đủ thì thăng cấp trong quân, rất cao có thể được phong tước.'],
  rel:['Quan hệ','Thân hay sơ với từng người trong nhà. Tính cách hợp nhau thì thân dần, xung khắc thì hay cãi vã. Quan hệ tốt làm tâm trạng tốt.'],
  think:['Tâm tư','Điều người này đang nghĩ. Có lúc họ sẽ tự đến xin gia chủ cho làm điều mình muốn.'],
  rules:['Gia quy','Số điều được giữ tùy gia thế và số người trong họ. Thêm điều mới làm Ổn định giảm 5, mỗi năm chỉ thêm một điều. Bỏ điều cũ cũng làm lòng người xáo động.'],
  region:['Vùng','Mỗi vùng sản vật khác nhau nên giá khác nhau. Mang hàng từ nơi rẻ tới nơi đắt mà bán. Đường càng xa càng lâu, càng nhiều rủi ro.']};
function infoText(k){
  if(k.startsWith('hb:')){return ['Uy gia chủ',`Làm gia chủ thì được cộng thẳng +${+k.slice(3)} vào cả năm chỉ số. Mức cộng theo địa vị gia tộc, hiện là ${tierName().toLowerCase()}: ${TIERS.map(([n],i)=>n+' +'+HEADB[i]).join(', ')}. Đó là uy của chức, không phải của người: không còn làm gia chủ thì mất, địa vị gia tộc xuống thì mức cộng cũng giảm.`]}
  if(k.startsWith('fp:')){const q=FAME_SELF[+k.slice(3)-1];return q?[q[1],'Từ '+q[0]+' danh vọng cá nhân. '+q[2]]:['','']}
  if(k.startsWith('tr:')){const T=TRAITS[k.slice(3)];return [T.n,T.d+'.']}
  if(k.startsWith('org:')){const O0=ORIGINS[k.slice(4)];return [O0.n,O0.d]}
  if(k.startsWith('job:')){const J=JOBS[k.slice(4)];return [J.n,J.d]}
  if(k.startsWith('reg:')){const R0=REGIONS[k.slice(4)];return [R0.n,R0.d+' Sản vật: '+R0.spec+'.']}
  if(k.startsWith('hab:')){const H=HABITS[k.slice(4)];return [H.n,H.d+'.'+(H.vice?' '+INFO.vice[1]:'')]}
  return INFO[k]||['',''];
}
const I=(k,html)=>`<span class="tap" data-info="${k}">${html}</span>`;
function showTip(el){
  const t=document.getElementById('tip');const [h,b]=infoText(el.dataset.info);if(!h&&!b)return;
  t.innerHTML=`<b>${esc(h)}</b><span>${esc(b)}</span>`;t.hidden=false;
  const r=el.getBoundingClientRect();const w=Math.min(300,innerWidth-24);t.style.width=w+'px';
  let x=Math.min(Math.max(12,r.left+r.width/2-w/2),innerWidth-w-12);let y=r.bottom+8;
  t.style.left=x+'px';t.style.top=y+'px';const th=t.offsetHeight;if(y+th>innerHeight-8)t.style.top=Math.max(8,r.top-th-8)+'px';
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-info]');const t=document.getElementById('tip');
  if(el){e.preventDefault();e.stopPropagation();if(!t.hidden&&t.dataset.k===el.dataset.info){t.hidden=true;return}t.dataset.k=el.dataset.info;showTip(el);return}
  if(t&&!t.hidden)t.hidden=true},true);

/* ================= thanh trên ================= */
const moodWord=v=>v>=80?'Hân hoan':v>=60?'Vui vẻ':v>=40?'Bình thường':v>=20?'Buồn bã':'Suy sụp';
function topHTML(){
  const d=dOf(S.t);const net=S.lastNet??(totalIncome()-expenses().total);
  const tags=[S.war?'chiến sự':'',S.epi?'có dịch':'',S.disaster?(DIS[S.disaster.k]?DIS[S.disaster.k].n.toLowerCase():'thiên tai'):'',S.recruit>S.t?'tuyển quân':''].filter(Boolean);
  return `<div class="brand"><div class="sealmark" aria-hidden="true" title="${esc(window.hanChars?window.hanChars(S.surname):'')}">${window.hanMarkHtml?window.hanMarkHtml(S.surname):esc((S.surname||'家').slice(0,1))}</div><div><h1>Họ ${esc(S.surname)}</h1><small>${I('tier',tierName())} · ${I('reg:'+(S.region||'trung'),REGIONS[S.region||'trung'].n)}${S.journey?` · <em class="down">đang đi ${esc(PROV[S.journey.to].n)}, còn ${S.journey.left} tháng</em>`:S.loc&&PROV[S.loc.p]?' · '+esc(PROV[S.loc.p].n):''} · ${alive().length} người</small></div></div>
   <div class="stat"><b class="num">T${d.m} · năm ${d.y}</b><span>${tags.length?'<em class="down">'+tags.join(', ')+'</em>':'&nbsp;'}</span></div>
   <button class="stat" data-info="money"><b class="num ${S.money<0?'down':''}">${money(S.money,1)}</b><span class="${net>=0?'up':'down'}">công quỹ ${net>=0?'+':''}${money(net,1)}</span></button>
   <button class="stat" data-info="fame"><b class="num">${fmt(S.fame)}</b><span>danh vọng</span></button>
   <button class="stat" data-info="hung"><b class="num">${Math.round(S.hung)}</b><span>hưng thịnh</span></button>
   <button class="stat" data-info="on"><b class="num">${Math.round(S.on)}</b><span>ổn định</span></button>
   <button class="stat gm" id="gmenu" aria-label="Menu"><b>☰</b><span>menu</span></button>
   <div class="speed" role="group" aria-label="Tốc độ thời gian">${[[0,'❚❚'],[1,'×1'],[2,'×2'],[5,'×5'],[10,'×10']].map(([v,l])=>`<button data-speed="${v}" aria-pressed="${(running?speed:0)===v}" aria-label="${v?'Tốc độ '+l:'Dừng'}">${l}</button>`).join('')}</div>`;
}
function navHTML(){
  return `<nav class="tabs" aria-label="Trang">${PAGES.filter(([id,,ok])=>S.pages.includes(id)&&(id!=='quan'||ok())).map(([id,n])=>`<button data-page="${id}" aria-pressed="${page===id}">${n}${S.newPages.includes(id)?'<i class="dot" aria-label="mới"></i>':id==='kinhdoanh'&&bizVacant()?'<i class="dot warn" aria-label="thiếu người"></i>':''}</button>`).join('')}</nav>`;
}

/* ================= gia phả ================= */
function nodeHTML(p,old){
  const cls=['node',p.g==='nữ'?'fem':'mal'];if(old)cls.push('old');if(p.dead!=null)cls.push('dead');if(p.left)cls.push('left');if(p.id===S.head)cls.push('head');
  const badge=p.preg?'<span class="badge preg">thai</span>':p.away?`<span class="badge away">${p.flags&&p.flags.tuBinh?'tù binh':p.away.type==='army'?'lính':p.away.type==='jh'?'giang hồ':p.away.type==='mourn'?'cư tang':p.away.type==='follow'?'theo quan':'đi buôn'}</span>`:p.tuoc?`<span class="badge">${TUOC[p.tuoc]}</span>`:p.exam?'<span class="badge">ứng thí</span>':p.hh!==mainHH()&&inClan(p)?'<span class="badge away">ở riêng</span>':'';
  const a=age(p);
  if(true){ /* 7.0.0-d.1.5.16: thẻ Gia phả kiểu ui2 cho cả giao diện cũ (lớp body.gp2 trong ui2.css). 7.0.0-d.1.5.5 phần C: thẻ gia phả cùng kiểu thẻ chân dung ở hộp sự kiện: cùng bề rộng, tuổi, ảnh, tên, nghề, thu nhập mỗi tháng */
    const ci=cardInfo(p);const showInc=p.dead==null&&inClan(p)&&a>=16;
    const incH=showInc?`<span class="pinc ${ci.inc>0?'up':ci.inc<0?'dn':'nl'}">${ci.inc===0?'0/tháng':ci.incTxt}</span>`:'<span class="pinc ph">&nbsp;</span>';
    const sub=p.dead!=null?`† ${dOf(p.dead).y} · thọ ${a}`:p.left?relation(p):(a<16?(a>=6&&p.school!=='nha'?'đang đi học':'còn nhỏ'):cardJob(p));
    const hpv=Math.floor(clamp(p.suc,0,100)),mdv=Math.round(clamp(p.tam,0,100));/* d.1.5.137 (Tin 82): sức khỏe trần 100, trước đây còn chia 1,5 nên thẻ ghi 57 khi hồ sơ ghi 85 */const bars=p.dead==null&&inClan(p)?`<span class="bars"><span class="bar hpb" title="Sức khỏe ${hpv}"><i style="width:${hpv}%"></i></span><span class="bar mdb" title="Tâm trạng ${mdv}"><i style="width:${mdv}%"></i></span></span>`:'<span class="bars ph"><span class="bar"></span><span class="bar"></span></span>'; /* thanh sức khỏe (đỏ) và tâm trạng (xanh) dưới ảnh, cùng màu với chú thích cuối trang */
    return `<button class="${cls.join(' ')}" data-sel="${p.id}" aria-pressed="${sel===p.id}">${badge}<span class="pa">${p.dead!=null?'†':a}</span><span class="pav">${avatarSVG(p,76)}</span><b>${esc(nameOf(p))}</b><small>${esc(sub)}</small>${bars}${incH}</button>`}
  return `<button class="${cls.join(' ')}" data-sel="${p.id}" aria-pressed="${sel===p.id}">${badge}<span class="nrow">${avatarSVG(p,30)}<span><b>${esc(nameOf(p))}</b>
   <small>${p.dead!=null?`† ${dOf(p.dead).y} · thọ ${a}`:p.left?relation(p):`${a} · ${a<16?(a>=6&&p.school!=='nha'?'đi học':'nhỏ'):esc(jobName(p))}`}</small></span></span>
   ${inClan(p)?`<span class="hp"><i style="width:${clamp(p.suc,0,100)}%"></i></span><span class="md"><i style="width:${p.tam}%"></i></span>`:''}</button>`;
}
/* các lần hôn nhân của p theo thứ tự, gồm cả người cũ; save cũ chưa có sph thì dùng dây nối spouse */
function spList(p){
  const L=(p.sph||[]).map(m=>({m,s:P(m.id)})).filter(x=>x.s);
  const cur=spouseOf(p);if(cur&&!L.some(x=>x.s.id===cur.id))L.push({m:{id:cur.id,k:'chanh',e:null},s:cur});
  return L}
const spTag=(p,m)=>(p.g==='nam'?(m.k==='ke'?'Kế thất':'Chính thất'):(m.k==='ke'?'Chồng sau':'Chồng'))+(m.e==='ly'?' · đã ly':'');
function treeHTML(p,tag,vis){
  /* v6.5.2: người bị trục xuất biến mất khỏi gia phả; khi xem riêng một chi thì chỉ vẽ người của chi đó (vis) */
  const L=spList(p).filter(x=>x.s.left!=='expelled'&&(!vis||vis(x.s)));const multi=L.length>1;
  /* v6.4.1.5.1: người bị trục xuất bị xóa khỏi gia phả; con cháu còn trong họ của họ thì treo lên dưới ông bà */
  const lift=k=>k.left==='expelled'?S.people.filter(x=>x.parents.includes(k.id)&&!x.inLaw).flatMap(lift):[k];
  const blood=S.people.filter(k=>k.parents.includes(p.id)&&!k.inLaw).flatMap(lift).filter(k=>!vis||vis(k));
  /* con của người vợ/chồng góa tái hôn với người ngoài họ: cả cha lẫn mẹ đều ở rể/về dâu, không nhánh nào khác vẽ tới */
  const chain=L.map(({m,s})=>{
    if(!s.inLaw)return {m,s,later:[]};
    const i=(s.sph||[]).findIndex(x=>x.id===p.id);
    const later=(s.sph||[]).slice(i+1).map(x=>({m:x,s:P(x.id)})).filter(x=>x.s&&x.s.inLaw&&x.s.id!==p.id);
    return {m,s,later}});
  const extra=[];
  chain.forEach(({s,later})=>later.forEach(l=>S.people.forEach(k=>{if(!k.inLaw&&k.parents.includes(s.id)&&k.parents.includes(l.s.id)&&!k.parents.includes(p.id)&&!extra.includes(k))extra.push(k)})));
  const kids=blood.concat(extra.filter(k=>k.left!=='expelled'&&(!vis||vis(k)))).sort((a,b)=>a.born-b.born);
  const kidTag=k=>{if(!multi&&!extra.includes(k))return '';const o=k.parents.filter(id=>id!==p.id).map(P).filter(Boolean);return o.length?`con ${o.map(q=>q.given).join(' và ')}`:''};
  const sps=chain.map(({m,s,later},i)=>{
    const old=m.e==='ly'||(multi&&i<chain.length-1);
    const lb=multi||m.e==='ly'||later.length?`<small class="mk">${spTag(p,m)}</small>`:'';
    return `<span class="knot"></span><span class="spw">${lb}${nodeHTML(s,old)}</span>${later.map(l=>`<span class="knot"></span><span class="spw"><small class="mk">${s.g==='nữ'?'Chồng sau':'Vợ sau'}${l.m.e==='ly'?' · đã ly':''}</small>${nodeHTML(l.s,l.m.e==='ly')}</span>`).join('')}`}).join('');
  return `<li><div class="couple"><span class="spw">${tag?`<small class="mk">${esc(tag)}</small>`:''}${nodeHTML(p)}</span>${sps}</div>${kids.length?`<ul>${kids.map(k=>treeHTML(k,kidTag(k),vis)).join('')}</ul>`:''}</li>`;
}
const bar=(l,v,cap,c,k)=>`<div class="bar ${c||''}">${k?I(k,l):`<span>${l}</span>`}<i><em class="${v>100?'over':''}" style="width:${clamp(c==='hp'?v:v/1.5,0,100)}%"></em>${cap<100&&c==='hp'?`<s style="left:${cap}%;right:0"></s>`:''}</i><b class="num">${Math.floor(v)}<small>/${Math.floor(cap)}</small></b></div>`;
const traitChip=t=>{const T=TRAITS[t];return `<button class="chip t${T.c}" data-info="tr:${t}">${T.n}</button>`};
const axChips=c=>axLabels(c).map(t=>`<button class="chip pc ${TRAITS[t].c==='r'?'neg':''}" data-info="tr:${t}">${TRAITS[t].n}</button>`).join('');
const viceChips=c=>c.habits.filter(isVice).map(k=>`<button class="chip red" data-info="hab:${k}">${HABITS[k].n} ${Math.round(vlv(c,k))}${c.vnat&&c.vnat[k]?' · bản tính':''}</button>`).join('');
const habChips=c=>c.habits.filter(k=>!isVice(k)).map(x=>`<button class="chip blue" data-info="hab:${x}">${HABITS[x].n}</button>`).join('');
function statBlock(c,compact){
  ensurePersona(c);
  return `<div class="bars ${compact?'tight':''}">${STATS.map(([k,n])=>bar(n,c[k],k==='suc'?c.cap.suc:Math.max(capOf(c,k),c.cap[k]),k==='suc'?'hp':'',k)).join('')}
   <div class="bar mdb">${I('tam','Tâm trạng')}<i><em style="width:${c.tam}%"></em></i><b class="num">${Math.round(c.tam)}<small> ${compact?'':moodWord(c.tam)}</small></b></div>
   <div class="bar dy">${I('duyen','Cơ duyên')}<i><em style="width:${c.duyen}%"></em></i><b class="num">${Math.round(c.duyen)}</b></div></div>
   ${compact?'':`<div class="subs ax">${AXES.map(([k,n])=>{const v=Math.round(axv(c,k));return `<button class="sub ${v>=75?'hi':v<=25?'lo':''}" data-info="${k}"><b class="num">${v}</b><small>${n}</small></button>`}).join('')}</div>`}
   <div class="subs sk">${SKILLS.map(([k,n])=>`<button class="sub" data-info="${k}"><b class="num">${Math.round(skv(c,k))}</b><small>${n}</small></button>`).join('')}</div>`;
}
function sheetHTML(...a){return ENGX.fn.sheetHTML(...a)}
const SH=()=>document.getElementById('sheetO'),SM=()=>document.getElementById('sheetM');
const sheetOpen=()=>SH()&&!SH().hidden;
/* d9.7 (chủ dự án 23/11: "tối giản giao diện chỉ số nhân vật, chia thành nhiều trang, loại bỏ các chi tiết thừa"): sau khi dựng hồ sơ cũ, sắp các khối vào trang (Tổng quan, Tính cách và kỹ năng, Tâm tư, Việc và tiền, Gia đình, Việc nhà); trang rỗng ẩn; bỏ lưới 8 chỉ số tự lập và dòng tiềm năng ở Tổng quan. Chỉ bản chính (admin ui2 có hồ sơ riêng). Mọi nút vẫn là nút cũ nên bindSheet chạy bình thường. */
function sheetPages(...a){return ENGX.fn.sheetPages(...a)}
function openSheet(id){sel=id;const c=P(id);if(!c)return;SH().classList.remove('top');SM().innerHTML=sheetHTML(c);SH().hidden=false;bindSheet(c);{if(!U2()){SM()._pgm=null;sheetPages(c)}}{const u=U2();if(u){SM()._pg=null;u.sheet(SM(),id,false,cardInfo(c))}}const x=SM().querySelector('[data-close]');if(x)x.focus({preventScroll:true})}
function closeSheet(){SH().hidden=true;SH().classList.remove('top');SM().innerHTML='';render()}
function refreshSheet(){if(!sheetOpen())return;const c=P(sel);if(!c){closeSheet();return}const y=SM().scrollTop;SM().innerHTML=sheetHTML(c);SM().scrollTop=y;bindSheet(c);if(!U2())sheetPages(c,SM()._pgm);{const u=U2();if(u)u.sheet(SM(),c.id,true,cardInfo(c))}}
function bindSheet(c){
  const M2=SM();const done=()=>{render();save()};
  M2.querySelector('[data-close]').onclick=closeSheet;
  SH().onclick=e=>{if(e.target===SH())closeSheet()};
  M2.querySelectorAll('[data-sel]').forEach(b=>b.onclick=()=>{openSheet(b.dataset.sel);render()});
  const fs=M2.querySelector('#focusSel');if(fs)fs.onchange=()=>{setFocus(c,fs.value);done()};
  M2.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{openBizPopup(c,b.dataset.open);done()});
  M2.querySelectorAll('[data-do]').forEach(b=>b.onclick=()=>{
    const k=b.dataset.do;const a=age(c);
    if(k==='job')return jobChoice(c,false);
    if(k==='office'){const w=c.job==='quan'?promoWhy(c):'';if(w)return infoPopup(c,'Hoạn lộ','Chưa đến lúc',`${esc(c.given)} ${esc(w)}.`);return officePopup(c)}
    if(k==='resign')return c.job==='quan_ngu'?dischargePopup(c):resignPopup(c);
    if(k==='nghihuu'){closeSheet();return retirePopup(c,true)}
    if(k==='school')return schoolPopup(c,a<10?1:a<14?2:3);
    if(k==='big')return bigMenu(c);
    if(k==='jh')return jhPopup(c);
    if((k==='tkc'||k==='lapphai'||k==='phaiminh')&&G.gh&&G.gh.bam)return G.gh.bam(c,k); /* d.1.5.87 */
    if(k==='mai'){if(G.dt&&G.dt.linh(c))return G.dt.moi(c);return matchmaker(c)}
    if(k==='expel')return expelPopup2(c);
    if(k==='moveout')return moveOutPopup(c);
    if(k==='randay'){const v=viceOf(c)[0],vb=viceBy(c);if(v&&vb){closeSheet();return vicePopup(vb,c,v)}}
    if(k==='army')enlist(c,false);
    if(k==='back'){S.money+=Math.max(0,c.purse);log(`${nameOf(c)} rời giang hồ về nhà${c.purse>0?`, mang về ${money(c.purse)}`:''}.`,'gd');c.purse=0;c.away=null;c.job='none';c.lv=0;enqueue('job',c.id)}
    if(k==='boat'){S.money-=7200;c.flags.thuyen=1;log(`${nameOf(c)} sắm được thuyền lớn.`,'gd')}
    if(k==='exam')register(c);
    if(k==='vexam')registerVo(c);
    if(k==='rut'){closeSheet();return withdrawPopup(c)}
    if(k==='kid+'||k==='kid-')persuadeKids(c,k==='kid+'?30:-30);
    if(k==='head'){closeSheet();return handoverPopup(c)}
    if(k==='headgop'){closeSheet();return headGopPopup(c)}
    if(k==='hkeep'){S.hkeep=HKEEP[(HKEEP.indexOf(hKeep())+1)%HKEEP.length]}
    if(k==='gop'){closeSheet();return askGopPopup(c)}
    if(k==='xin'){closeSheet();return askParentPopup(c)}
    if(k==='teach'){closeSheet();return teachPopup(c)}
    if(k==='will'){closeSheet();return willPopup(c)}
    if(k==='ly'){const sp=spouseOf(c);closeSheet();return lyPopup(head(),{a:c.id,b:sp.id})}
    done();
  });
}
let chiF='';
/* v6.4.1.1: thu nhỏ gia phả (cả bản thường lẫn admin), nhớ mức thu nhỏ trên máy */
let treeZ=(()=>{const v=+lsGet('bnthegia.treeZoom');return v>=0.3&&v<=1.5?v:1})();
const setTreeZ=v=>{treeZ=Math.round(clamp(v,0.3,1.5)*20)/20;lsSet('bnthegia.treeZoom',String(treeZ))};
function pageGiapha(){
  if(chiF&&(!S.hh[chiF]||!alive().some(p=>p.hh===chiF)))chiF='';
  const vis=chiF?(p=>p.hh===chiF&&inClan(p)):null;
  let roots;
  if(!vis)roots=S.people.filter(p=>!p.parents.length&&!p.inLaw&&p.left!=='expelled');
  else{ /* chỉ người đang sống của chi được chọn; mỗi người không còn cha mẹ trong chi (hoặc góa không còn ai cùng chi) là một gốc */
    const inV=S.people.filter(vis);
    roots=inV.filter(p=>p.inLaw?!spList(p).some(x=>vis(x.s)):!p.parents.some(id=>{const q=P(id);return q&&vis(q)}))}
  const br=branches();
  return `<button class="gbbtn" data-gbpop type="button" aria-label="Gia bảo"><span class="gbi">◈</span><b>Gia bảo</b><small>${(S.gb&&S.gb.length)||0}</small></button>${br.length?`<div class="chif"><label for="chiF">Xem chi</label><select class="sel" id="chiF"><option value="">Cả họ</option><option value="${mainHH()}" ${chiF===mainHH()?'selected':''}>Nhà chính</option>${br.map(id=>`<option value="${id}" ${chiF===id?'selected':''}>${esc(S.hh[id].name)}</option>`).join('')}</select></div>`:''}<section class="card treecard"><div class="tzoom" role="group" aria-label="Thu nhỏ gia phả"><button class="btn small ghost" data-tz="-" aria-label="Thu nhỏ">−</button><span class="num">${Math.round(treeZ*100)}%</span><button class="btn small ghost" data-tz="+" aria-label="Phóng to">+</button><button class="btn small ghost" data-tz="fit">Vừa khung</button>${treeZ!==1?'<button class="btn small ghost" data-tz="1">100%</button>':''}</div><div class="treescroll"><div class="tree" style="zoom:${treeZ}"><ul>${roots.map(r=>treeHTML(r,'',vis)).join('')}</ul></div></div>
   <div class="legend"><span><i class="lg hp"></i>sức khỏe</span><span><i class="lg md"></i>tâm trạng</span><span><i class="lg hd"></i>gia chủ</span><span class="muted">Bấm vào người để xem</span></div></section>`;
}
/* ================= bản đồ ================= */
const REG_SHAPE={
  bac:'M120 18 L380 10 L420 70 L360 120 L250 130 L150 118 L95 80 Z',
  tay:'M20 95 L95 80 L150 118 L160 200 L130 280 L60 300 L15 230 Z',
  trung:'M150 118 L250 130 L360 120 L345 210 L300 260 L190 262 L130 280 L160 200 Z',
  dong:'M360 120 L420 70 L480 120 L470 230 L420 300 L345 290 L300 260 L345 210 Z',
  nam:'M130 280 L190 262 L300 260 L345 290 L420 300 L380 370 L250 392 L120 365 L60 300 Z'};
function mapSVGOld(selR,opts){
  const home=S?S.region:null;
  return `<svg viewBox="0 0 500 400" class="mapsvg" role="img" aria-label="Bản đồ năm vùng">
   <rect x="0" y="0" width="500" height="400" class="sea"/>
   ${Object.entries(REG_SHAPE).map(([k,d])=>`<path d="${d}" class="rg rg-${k} ${k===selR?'on':''} ${k===home?'home':''}" data-reg="${k}" tabindex="0" role="button" aria-label="${REGIONS[k].n}"/>`).join('')}
   ${Object.keys(REG_SHAPE).map(k=>{const R0=REGIONS[k];const x=R0.x*5,y=R0.y*4;return `<g class="rl" pointer-events="none"><text x="${x}" y="${y}" text-anchor="middle">${R0.n}</text>${k===home?`<text x="${x}" y="${y+16}" text-anchor="middle" class="hm">★ quê nhà</text>`:''}</g>`}).join('')}
  </svg>`;
}
let mapSel=null;
function pageBandoOld(...a){return ENGX.fn.pageBandoOld(...a)}
/* ================= gia tộc ================= */
function fameWhy(...a){return ENGX.fn.fameWhy(...a)}
function pageGiatoc(...a){return ENGX.fn.pageGiatoc(...a)}
function pageNhatky(...a){return ENGX.fn.pageNhatky(...a)}

/* ================= cơ ngơi ================= */
function pageCosngoi(...a){return ENGX.fn.pageCosngoi(...a)}

/* ================= ruộng vườn ================= */
function pageRuong(...a){return ENGX.fn.pageRuong(...a)}

/* ================= kinh doanh ================= */
/* v6.3.3: pageKinhdoanh và bizDetail nằm trong w633_core */
function hirePopup(bid,role){
  const b=S.biz.find(x=>x.id===bid);if(!b)return;
  const back=()=>{closeModal();setTimeout(()=>{if(!modalOpen()&&S.biz.includes(b))bizDetail(bid)},10)};
  openModal(`<span class="eyebrow">Tuyển người</span><h2>${esc(ROLES[role].n)} cho ${esc(BIZ[b.type].lv[b.lv][0].toLowerCase())}</h2>
  <p class="muted">Tiền công tùy ngành, vị trí và tay nghề. Cần ${Object.entries(ROLES[role].req).map(([k,v])=>`${ROLE_ST[k]} ${v}`).join(', ')}. Ứng viên mới vào mỗi quý. Người lớn tuổi, sức yếu thì làm kém đi và dễ ốm đau.</p>
  <div class="choices">${S.cand.map((st,i)=>`<button class="btn" data-c="${i}"><strong>${esc(st.n)} · ${stAge(st)} tuổi · hiệu quả ${Math.round(staffEff(st,role)*100)}% · ${money(wageFor(st,b,role))}/tháng</strong><small class="num">${esc(stHealthTxt(st))} · Thông tuệ ${st.tt} · Sức mạnh ${st.sm} · Khéo léo ${st.kl} · Tiềm lực ${st.tl} · thông thạo ${st.m}</small></button>`).join('')||'<p class="note">Hết ứng viên, đợi quý sau.</p>'}<button class="btn ghost" data-x>Thôi</button></div>`);
  M.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{const st=S.cand.splice(+x.dataset.c,1)[0];st.role=role;st.wage=wageFor(st,b,role);st.since=S.t;b.staff.push(st);log(`Thuê ${st.n} làm ${ROLES[role].n.toLowerCase()}.`);back()});
  M.querySelector('[data-x]').onclick=back;
}

/* ================= kho, buôn bán ================= */
function pageKho(...a){return ENGX.fn.pageKho(...a)}

/* ================= quan trường ================= */
let qProv='',qKind='',qOpenB=null,qOpenT='';
function pageQuan(...a){return ENGX.fn.pageQuan(...a)}

/* ================= vẽ lại ================= */
/* d9.10 (mục 12, trang Gia tộc và Cơ ngơi gọn lại): từ thẻ thứ ba trong lưới, mỗi thẻ thành khối gập (details), nhớ trạng thái mở trong S.fold. */
function foldCards(app){S.fold=S.fold||{};const L=[...app.querySelectorAll('.grid2>section.card')];L.forEach((sec,i)=>{if(i<2||sec.querySelector('details'))return;
    const eb=sec.querySelector('.eyebrow');const h2=sec.querySelector('h2');const key=page+':'+String((eb&&eb.textContent)||i).trim().slice(0,30);
    const d=document.createElement('details');d.className=sec.className+' fold';d.open=!!S.fold[key];
    const sm=document.createElement('summary');sm.innerHTML='<b>'+((eb&&eb.textContent)||'Mục')+'</b>'+(h2?' · <span class="muted">'+h2.textContent+'</span>':'');
    d.appendChild(sm);[...sec.childNodes].forEach(n=>{if(n!==sm)d.appendChild(n)});if(eb&&eb.parentNode===d)eb.remove();
    d.addEventListener('toggle',()=>{S.fold[key]=d.open});sec.replaceWith(d)})}
/* d.1.5.111 (Tin 58): tháng trôi thì trang vẽ lại; giữ những gì người chơi đang mở dở (khối gập <details>, vị trí cuộn trong khung con) theo từng trang, để không phải dừng game khi lập gia quy hay xem các khối. */
let uiPage=null;const UIKEEP={};
const uiKey=d=>{const sm=d.querySelector(':scope>summary');return String(sm?sm.textContent:'').replace(/[0-9.,·()]+/g,'').replace(/\s+/g,' ').trim().slice(0,40)};
const uiScrollers=r=>[...r.querySelectorAll('main div,main section,main ul,main table')].filter(el=>el.scrollHeight>el.clientHeight+4||el.scrollWidth>el.clientWidth+4).filter(el=>{const cs=getComputedStyle(el);return /auto|scroll/.test(cs.overflowY+cs.overflowX)&&!el.classList.contains('treescroll')});
function uiSave(app){if(!uiPage)return;const K=UIKEEP[uiPage]=UIKEEP[uiPage]||{d:{},sc:[]};const seen={};
  app.querySelectorAll('main details').forEach(d=>{const k=uiKey(d);const i=seen[k]=(seen[k]||0)+1;K.d[k+'#'+i]=d.open});
  try{K.sc=uiScrollers(app).map(el=>[el.className,el.scrollTop,el.scrollLeft])}catch(e){}}
function uiLoad(app){const K=UIKEEP[page];uiPage=page;if(!K)return;const seen={};
  app.querySelectorAll('main details').forEach(d=>{const k=uiKey(d);const i=seen[k]=(seen[k]||0)+1;const v=K.d[k+'#'+i];if(v!=null&&d.open!==v)d.open=v});
  try{const L=uiScrollers(app);(K.sc||[]).forEach(([cn,t,l],i)=>{const el=L[i];if(el&&el.className===cn){el.scrollTop=t;el.scrollLeft=l}})}catch(e){}}
function render(){if(window.BN_VQ&&S&&S.people)window.BN_VQ.ensure();/* d.1.5.50: tên bốn tiểu quốc theo thế giới */if(window.BN_TL&&S&&S.people)window.BN_TL.ensure();if(window.BN_CT&&S&&S.people)window.BN_CT.apNat(S);
  if(!S||DRY)return;
  unlockPages();
  if(!S.pages.includes(page))page='giapha';
  S.newPages=S.newPages.filter(x=>x!==page);
  const app=document.getElementById('app');
  const tree=document.querySelector('.treescroll');const sx=tree?tree.scrollLeft:0;
  const wy=window.scrollY;
  if(page==='quan'&&!alive().some(p=>inClan(p)&&p.job==='quan'))page='giapha';
  const body=({giapha:pageGiapha,cosngoi:pageCosngoi,ruong:pageRuong,kinhdoanh:pageKinhdoanh,kho:pageKho,bando:pageBando,quan:pageQuan,giatoc:pageGiatoc,nhatky:pageNhatky}[page]||pageGiapha)();
  try{uiSave(app)}catch(e){}
  app.innerHTML=`<header class="top" id="top">${topHTML()}</header>${navHTML()}<main>${body}</main>`;
  if(!U2()&&(page==='giatoc'||page==='cosngoi')){try{foldCards(app)}catch(e){console.error('foldCards',e)}}
  try{uiLoad(app)}catch(e){} /* d9.10 (lỗi thật: ném lỗi ở đây làm render dừng, trang không bấm được gì nữa; nay bọc try): các thẻ từ thẻ thứ ba trở đi gập lại, bấm tiêu đề để mở */
  const nt=document.querySelector('.treescroll');
  if(nt){nt.scrollLeft=sx;const n=nt.querySelector(`[data-sel="${sel}"]`);
    if(n){const x=n.getBoundingClientRect().left-nt.getBoundingClientRect().left;if(centerNext||x<0||x+n.offsetWidth>nt.clientWidth)nt.scrollLeft+=x-nt.clientWidth/2+n.offsetWidth/2}centerNext=false}

  if(Math.abs(window.scrollY-wy)>2)window.scrollTo(0,wy);
  bind();refreshSheet();
}
function renderTop(){const t=document.getElementById('top');if(t){t.innerHTML=topHTML();bindTop()}}
function bindTop(){
  const gm=document.getElementById('gmenu');if(gm)gm.onclick=gameMenu;
  document.querySelectorAll('[data-speed]').forEach(b=>b.onclick=()=>{const v=+b.dataset.speed;if(v===0)running=false;else{running=true;speed=v}renderTop()});
}
function bind(){
  bindTop();
  const app=document.getElementById('app');const c=P(sel);
  const done=()=>{render();save()};
  app.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>{page=b.dataset.page;centerNext=true;render();window.scrollTo(0,0)});
  app.querySelectorAll('[data-sel]').forEach(b=>b.onclick=()=>openSheet(b.dataset.sel));
  w_bind(app);
  app.querySelectorAll('[data-life]').forEach(s=>s.onchange=()=>{const h=S.hh[s.dataset.life];h.life=+s.value;log(`${h.name} chuyển sang sống ${LIFE[h.life][0].toLowerCase()}.`);done()});
  app.querySelectorAll('[data-psz]').forEach(b=>b.onclick=()=>{const [id,d]=b.dataset.psz.split(':');if(projSize(id,+d)){render();save()}});
  app.querySelectorAll('[data-pstop]').forEach(b=>b.onclick=()=>{const P=projDef(b.dataset.pstop);if(!P)return;confirmBox(esc(P.n),'Giải tán dự án này? Muốn có lại phải làm từ đầu.','Giải tán',()=>{closeModal();S.proj=(S.proj||[]).filter(x=>x.id!==P.id);if(P.id==='giabinh')memClear('nghi_binh');log(P.n+': đã giải tán.','hi');render();save()},closeModal)});
  app.querySelectorAll('[data-proj]').forEach(b=>b.onclick=()=>{const P=projDef(b.dataset.proj);if(!P)return;confirmBox(esc(P.n),`${esc(P.d)} Tốn ${money(projCost(P))}${P.mo?`, xây ${P.mo} tháng`:''}${P.up>0?`, duy trì ${money(mm(P.up))} mỗi tháng`:''}.`,'Làm',()=>{closeModal();if(projStart(P.id)){render();save()}},closeModal)});
  app.querySelectorAll('[data-build]').forEach(b=>b.onclick=()=>{if(b.dataset.build!==mainHH()||homeWhy())return;const h=S.hh[b.dataset.build];const nx=HOMES[h.home+1];if(!nx||S.money<homeCost(h.home+1))return;S.money-=homeCost(h.home+1);h.home++;cf(nx.fame,'Xây nhà mới');S.hung=clamp(S.hung+3,0,100);log(`Xây xong ${nx.n}.`,'gd');done()});
  app.querySelectorAll('[data-openb]').forEach(b=>b.onclick=()=>{const [pid,t]=b.dataset.openb.split(':');openBizPopup(P(pid),t);done()});
  app.querySelectorAll('[data-gop]').forEach(b=>b.onclick=()=>{S.gop=+b.dataset.gop;log(`Gia quy góp công quỹ: ${GOP.find(x=>x[0]===S.gop)[1].toLowerCase()} tiền công.`);done()});
  app.querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>{S.farm.to=+b.dataset.to;log(`Đổi mức tô: ${TOLV[S.farm.to][0].toLowerCase()}.`);done()});
  app.querySelectorAll('[data-coff]').forEach(sl=>sl.onchange=()=>{const k=sl.dataset.coff;const p=sl.value?P(sl.value):null;S.coff[k]=p?p.id:null;log(p?`${nameOf(p)} nhận chức ${CLANOFF[k].n.toLowerCase()} trong tộc.`:`Chức ${CLANOFF[k].n.toLowerCase()} để trống.`);if(p)addStat(p,'tam',5);done()});
  {const gb=app.querySelector('[data-gbpop]');if(gb)gb.onclick=gbPopup}
  const cf2=app.querySelector('#chiF');if(cf2)cf2.onchange=()=>{chiF=cf2.value;render()};
  app.querySelectorAll('[data-tz]').forEach(b=>b.onclick=()=>{const k=b.dataset.tz;
    if(k==='fit'){const sc=app.querySelector('.treescroll'),tr=app.querySelector('.tree');if(sc&&tr&&tr.scrollWidth)setTreeZ(treeZ*sc.clientWidth/tr.scrollWidth)}
    else setTreeZ(k==='+'?treeZ+0.1:k==='-'?treeZ-0.1:1);centerNext=true;render()});
  app.querySelectorAll('tr[data-bz]').forEach(r=>{r.onclick=()=>bizDetail(r.dataset.bz);r.onkeydown=e=>{if(e.key==='Enter')bizDetail(r.dataset.bz)}});app.querySelectorAll('button[data-bz]').forEach(b=>b.onclick=e=>{e.stopPropagation();bizDetail(b.dataset.bz)});
  app.querySelectorAll('[data-qhire]').forEach(b=>b.onclick=e=>{e.stopPropagation();const [bid,r]=b.dataset.qhire.split(':');hirePopup(bid,r)});
  app.querySelectorAll('[data-sell]').forEach(b=>b.onclick=()=>{const [g,p]=b.dataset.sell.split(':');sellKho(g,+p)});
  app.querySelectorAll('[data-qb]').forEach(b=>b.onclick=()=>{const v=+b.dataset.qb;qOpenB=(qOpenB===v)?-1:v;qOpenT='';render()});
  app.querySelectorAll('[data-qt]').forEach(b=>b.onclick=()=>{qOpenT=(qOpenT===b.dataset.qt)?'':b.dataset.qt;render()});
  {const a1=app.querySelector('#qKind');if(a1)a1.onchange=()=>{qKind=a1.value;qOpenT='';render()};const a2=app.querySelector('#qProv');if(a2)a2.onchange=()=>{qProv=a2.value;qOpenT='';render()}}
  const tp=app.querySelector('[data-trip]');if(tp)tp.onclick=()=>tradePopup();
  app.querySelectorAll('[data-rule]').forEach(b=>b.onclick=()=>{const k=b.dataset.rule;if(S.rules.includes(k)||ruleWhy(k))return;addRule(k);done()});
  app.querySelectorAll('[data-ctrl]').forEach(b=>b.onclick=()=>{S.opt=S.opt||{};S.opt.ctrl=+b.dataset.ctrl;save();render()});
  if(ENGX.fn.uqBind)ENGX.fn.uqBind(app,()=>{save();render()}); /* d.1.5.107 */
  app.querySelectorAll('[data-drop]').forEach(b=>b.onclick=()=>{const k=b.dataset.drop;confirmBox(`Bỏ điều "${esc(RULES[k].n)}"?`,`Bỏ gia quy làm Ổn định giảm${rule('tohuan')&&k!=='tohuan'?' nhiều':''}. Muốn thêm lại phải đợi đủ hạn.`,'Bỏ',()=>{dropRule(k);O.hidden=true;M.innerHTML='';done()},()=>{O.hidden=true;M.innerHTML='';render()})});
  const kg=app.querySelector('[data-kg]');if(kg)kg.onclick=()=>keugoiPopup();
  const tsb=app.querySelector('[data-tsbo]');if(tsb)tsb.onclick=()=>confirmBox('Từ bỏ mưu đại sự?','Con đường này sẽ khép lại. Mọi thứ đã bỏ ra là mất. Lộ càng cao thì càng dễ có tin lọt ra ngoài.','Từ bỏ',()=>{const t=usAbandon();closeModal();setTimeout(()=>{const hd=head();if(hd)infoPopup(hd,'Mưu đại sự','Đã từ bỏ',t)},50)},closeModal);
  app.querySelectorAll('[data-crop]').forEach(b=>b.onclick=()=>{const k=b.dataset.crop,d=+b.dataset.d;const v=(S.farm.alloc[k]||0)+d;if(v<0||(d>0&&allocated()>=farmArea()))return;S.farm.alloc[k]=v;done()});
  app.querySelectorAll('[data-farm]').forEach(b=>b.onclick=()=>{const k=b.dataset.farm;const F=S.farm;
    if(k==='buy'){const c0=Math.round(landCost()*0.6);if(S.money<c0||!landRight())return;S.money-=c0;F.own++;log(`Mua thêm một mẫu đất hoang, nay có ${landTotal()} mẫu đất.`)}
    if(k==='sell'&&F.own>=1&&wildAcres()>=1){S.money+=Math.round(landCost()*0.5);F.own--;log(`Bán một mẫu đất hoang.`)}
    if(k==='clear'){const c0=Math.round(landCost()*0.4);if(S.money<c0||wildAcres()<1)return;S.money-=c0;F.clr=F.clr||[];F.clr.push({n:1,t:S.t+12});{const d0=S.log[0];const dang=F.clr.filter(x=>x.t===S.t+12).length;if(dang>1&&d0&&d0.t===dateStr(S.t)&&d0.m.startsWith('Bắt đầu khai hoang'))S.log.shift();log(`Bắt đầu khai hoang ${dang} mẫu, mười hai tháng nữa thành ruộng.`)}}
    if(k==='rent+')F.rent++;if(k==='rent-'&&F.rent>0){F.rent--;trimAlloc()}
    if(k==='hire+')F.hired++;if(k==='hire-'&&F.hired>0)F.hired--;
    if(k==='lease+'&&F.own-(F.lease||0)>=1){F.lease=(F.lease||0)+1;trimAlloc()}if(k==='lease-'&&F.lease>0)F.lease--;
    if(k==='store')F.store=true;if(k==='sellnow')F.store=false;
    done()});
}
function trimAlloc(){let over=allocated()-farmArea();if(over<=0)return;for(const k of Object.keys(S.farm.alloc).reverse()){const d=Math.min(over,S.farm.alloc[k]);S.farm.alloc[k]-=d;over-=d;if(over<=0)break}}

/* ================= đồng hồ: mặc định 5 giây một tháng ================= */
setInterval(()=>{
  if(!S||S.over||!running||modalOpen()||sheetOpen())return;
  if(document.activeElement&&document.activeElement.tagName==='SELECT')return;
  acc+=speed/50;
  if(acc<1)return;acc=0;
  advance();
  render();
  if(S.queue.length)nextPopup();
},100);
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(sheetOpen()&&(!modalOpen()||SH().classList.contains('top'))){closeSheet();return}
  /* d9.10: Escape đóng hộp có nút thôi/quay lại/tiếp tục duy nhất; hộp bắt buộc chọn thì không đóng */
  if(modalOpen()){const b=M.querySelector('[data-x],[data-back],[data-bx]');if(b){b.click();return}const L=M.querySelectorAll('.choices button');if(L.length===1&&L[0].hasAttribute('data-ok'))L[0].click()}});
/* d.1.5.138 (Tin 82: "không có cách dừng khi hộp che thanh tốc độ"): phím cách dừng hoặc chạy tiếp, kể cả lúc hộp đang mở; nút nhỏ trên lớp phủ làm cùng việc cho điện thoại.
   Người đang đi bằng phím Tab thì phím cách vẫn bấm nút đang chọn như thường. */
let TABK=false;document.addEventListener('keydown',e=>{if(e.key==='Tab')TABK=true},true);document.addEventListener('pointerdown',()=>{TABK=false},true);
function dungChay(){if(!S||S.over)return;running=!running;if(running&&!speed)speed=1;renderTop();nutDung()}
function nutDung(){let b=document.getElementById('odung');const co=S&&!S.over&&modalOpen()&&!M.classList.contains('menu')&&!!document.getElementById('top');
  if(!co){if(b)b.hidden=true;return}
  if(!b){b=document.createElement('button');b.id='odung';b.type='button';b.onclick=dungChay;O.appendChild(b)}
  b.hidden=false;b.textContent=running?'❚❚ Dừng thời gian':'▶ Chạy tiếp';b.setAttribute('aria-label',running?'Dừng thời gian sau hộp này':'Cho thời gian chạy tiếp sau hộp này')}
document.addEventListener('keydown',e=>{if(e.key!==' '||e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;const t=e.target;
  if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT|SUMMARY)$/.test(t.tagName)))return;if(TABK&&t&&/^(BUTTON|A)$/.test(t.tagName))return;
  if(!S||S.over||!document.getElementById('top')||(modalOpen()&&M.classList.contains('menu')))return;
  e.preventDefault();if(t&&t.tagName==='BUTTON')t.blur();dungChay()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S)save()});

/* ================= menu chính, bản lưu ================= */
const fmtAt=t=>{try{return new Date(t).toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'})}catch(e){return ''}};
function slotLine(n){const m=meta().slots[n];return m?`Họ ${esc(m.surname)} · năm ${m.year} · ${m.n} người${TIERS[m.tier]?' · '+TIERS[m.tier][0]:''}${m.over?' · đã khép lại':''}<br><small class="muted">Lưu lúc ${fmtAt(m.at)}</small>`:'<span class="muted">Ô trống</span>'}
function brandHead(){
  document.getElementById('app').innerHTML=`<header class="top"><div class="brand"><img class="sealimg" src="icon.svg" alt="" width="44" height="44"><div><h1>Bách Niên Thế Gia</h1><small>Từ túp lều tranh đến danh gia vọng tộc</small></div></div></header>`;
}
function migrate(st){if(st&&st.farm&&st.farm.fld==null){st.farm.fld=0;st.farm.clr=[]}if(st&&!st.led){st.led=[];st.ledN=0;st.fm=[]}if(st&&!st.evl)st.evl=[];
  if(!st)return st;
  st.kyT=st.kyT||{};st.opt=st.opt||{};st.opt.preview=false;if(st.poem===undefined)st.poem=null;
  {const real=S;S=st;try{ensureEcon(st);if((st.ver||5)<6.1){st.people.forEach(p=>{if(p.dead==null&&p.spouse&&p.wantChild){p.kidAdj={v:20,until:st.t+24}}});for(const id in st.hh){const h=st.hh[id];if(/^Nhà /.test(h.name)&&id!=='h0'){const f=st.people.find(p=>p.hh===id&&p.dead==null&&!p.inLaw);if(f)h.name=branchName(f)}}}}finally{S=real}}
  if((st.ver||5)<6){const real=S;S=st;try{st.people.forEach(p=>{if(p.dead==null)ensurePersona(p)})}finally{S=real}}
  w_ensure(st);if((st.ver||5)<6.32)ctGrand(st);
  {const real=S;S=st;try{if((st.ver||5)<6.33)w633Migrate(st)}finally{S=real}}
  {const real=S;S=st;try{if((st.ver||5)<6.34)w634Migrate(st);if((st.ver||5)<6.35)w635Migrate(st)}finally{S=real}}
  {const real=S;S=st;try{if((st.ver||5)<6.4)w64Migrate(st);if((st.ver||5)<6.41)w641Migrate(st)}finally{S=real}}
  if(!st.fix660){st.fix660=1;st.than=st.than||{}; /* v6.6.0: gỡ danh hiệu Thần/thiên mệnh bốc nhầm lúc sinh */
    st.people.forEach(p=>{if(!p.traits)return;p.traits=p.traits.filter(t=>{const T=TRAITS[t];return !(T&&T.than)||st.than[T.than]===p.id})});
    const tmP=st.people.filter(p=>p.dead==null&&(p.traits||[]).some(t=>TRAITS[t]&&TRAITS[t].tm)).sort((a,b)=>a.born-b.born);
    tmP.slice(4).forEach(p=>{p.traits=p.traits.filter(t=>!(TRAITS[t]&&TRAITS[t].tm))});
    tmP.slice(0,4).forEach(p=>{let seen=false;p.traits=p.traits.filter(t=>{if(!(TRAITS[t]&&TRAITS[t].tm))return true;if(seen)return false;seen=true;return true})});}
  {const real=S;S=st;try{alive().forEach(c=>{const sp=spouseOf(c);if(sp&&sp.dead==null&&!c.inLaw)dutTinh(c,sp,true)})}catch(e){}finally{S=real}} /* d.1.5.141 (Tin 86): save cũ, người đã có vợ chồng mà còn mối tình dở dang */
  st.ver=6.41;return st;
}
function playSlot(n){
  const st=load(n);if(!st)return;S=migrate(st);S.slot=n;sel=S.head;O.hidden=true;M.innerHTML='';running=false;centerNext=true;page='giapha';
  const m=meta();m.last=n;lsSet(KEY_META,JSON.stringify(m));
  render();nextPopup();
}
function mainMenu(){
  running=false;S=null;page='giapha';brandHead();
  const m=meta();const last=m.last&&m.slots[m.last]&&!m.slots[m.last].over?m.last:null;
  const any=Object.keys(m.slots).length||loadOld();
  openModal(`<div class="menu"><div class="sealbig" aria-hidden="true"><img src="icon.svg" alt="" width="84" height="84"></div><h2>Bách Niên Thế Gia</h2><p class="muted menu-sub">Từ túp lều tranh đến danh gia vọng tộc</p><p class="muted menu-ver">Phiên bản ${((document.querySelector('.verlbl')||{}).textContent||'').replace(/^v/,'').trim()}</p>
   <div class="choices">${last?`<button class="btn primary" data-m="cont"><strong>Tiếp tục</strong><small>${slotLine(last)}</small></button>`:''}
   <button class="btn ${last?'':'primary'}" data-m="new"><strong>Trò chơi mới</strong><small>Lập một dòng họ mới</small></button>
   <button class="btn" data-m="load" ${any?'':'disabled'}><strong>Tải bản lưu</strong><small>Ba ô lưu, mỗi ô một gia tộc</small></button>
   <button class="btn" data-m="imp"><strong>Nhập từ file</strong><small>Mở bản lưu đã xuất ra máy</small></button>
   <button class="btn" data-m="hist"><strong>Sử sách</strong><small>Kết cục đã đạt, xuất thân mở khóa</small></button></div></div>`,false,'menu');
  const b=k=>M.querySelector(`[data-m="${k}"]`);
  if(b('cont'))b('cont').onclick=()=>playSlot(last);
  b('new').onclick=()=>slotPick('Chọn ô lưu cho gia tộc mới',n=>startScreen(n));
  b('load').onclick=loadMenu;
  b('imp').onclick=importMenu;
  b('hist').onclick=historyMenu;
}
function slotPick(title,after,back){
  const m=meta();
  openModal(`<span class="eyebrow">Ô lưu</span><h2>${esc(title)}</h2><div class="choices">${[1,2,3].map(n=>`<button class="btn" data-s="${n}"><strong>Ô ${n}</strong><small>${slotLine(n)}</small></button>`).join('')}
   <button class="btn ghost" data-back>Quay lại</button></div>`,false,'menu');
  M.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{const n=+x.dataset.s;
    if(m.slots[n])return confirmBox(`Ghi đè ô ${n}?`,`Gia tộc ${esc(m.slots[n].surname)} ở ô này sẽ mất hẳn.`,'Ghi đè',()=>after(n),()=>slotPick(title,after,back));
    after(n)});
  M.querySelector('[data-back]').onclick=back||mainMenu;
}
function confirmBox(h,p,yes,onYes,onNo){
  openModal(`<h2>${h}</h2><p>${p}</p><div class="choices"><button class="btn primary" data-y>${esc(yes)}</button><button class="btn ghost" data-n>Thôi</button></div>`,false,'menu');
  M.querySelector('[data-y]').onclick=onYes;M.querySelector('[data-n]').onclick=onNo;
}
function loadMenu(){
  const m=meta();const old=loadOld();
  openModal(`<span class="eyebrow">Tải bản lưu</span><h2>Các gia tộc đã lưu</h2>
   <div class="slots">${[1,2,3].map(n=>`<div class="slot"><div><b>Ô ${n}</b><br>${slotLine(n)}</div>${m.slots[n]?`<div class="acts"><button class="btn small primary" data-play="${n}">Chơi</button><button class="btn small" data-exp="${n}">Xuất file</button><button class="btn small ghost" data-del="${n}">Xóa</button></div>`:''}</div>`).join('')}
   ${old?`<div class="slot"><div><b>Bản lưu phiên bản cũ</b><br>Họ ${esc(old.surname)} · năm ${Math.floor(old.t/12)+1}<br><small class="muted">Được chuyển sang cách tính tính cách mới. Kinh tế, sự kiện vẫn chạy được.</small></div><div class="acts"><button class="btn small" data-old>Chuyển vào một ô</button></div></div>`:''}</div>
   <div class="choices"><button class="btn ghost" data-back>Quay lại</button></div>`,false,'menu');
  M.querySelectorAll('[data-play]').forEach(x=>x.onclick=()=>playSlot(+x.dataset.play));
  M.querySelectorAll('[data-exp]').forEach(x=>x.onclick=()=>exportSave(load(+x.dataset.exp),loadMenu));
  M.querySelectorAll('[data-del]').forEach(x=>x.onclick=()=>{const n=+x.dataset.del;confirmBox(`Xóa ô ${n}?`,`Gia tộc ${esc(m.slots[n].surname)} sẽ mất hẳn khỏi trình duyệt này.`,'Xóa',()=>{wipe(n);loadMenu()},loadMenu)});
  const ob=M.querySelector('[data-old]');if(ob)ob.onclick=()=>slotPick('Chuyển bản cũ vào ô nào?',n=>{const st=migrate(loadOld());st.slot=n;lsSet(slotKey(n),JSON.stringify(st));const mm0=meta();mm0.slots[n]=slotInfo(st);mm0.last=n;lsSet(KEY_META,JSON.stringify(mm0));lsDel(KEY_OLD);playSlot(n)},loadMenu);
  M.querySelector('[data-back]').onclick=mainMenu;
}
function exportSave(st,back){
  if(!st)return;const txt=BNSER.enc(st,VERLBL());const fn=`bach-nien-the-gia_ho-${st.surname}_nam-${Math.floor(st.t/12)+1}.json`;
  let ok=false;try{const b=new Blob([txt],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fn;document.body.appendChild(a);a.click();ok=true;setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}catch(e){}
  openModal(`<span class="eyebrow">Xuất bản lưu</span><h2>Họ ${esc(st.surname)}, năm ${Math.floor(st.t/12)+1}</h2>
   <p>${ok?`Đã gửi file <b>${esc(fn)}</b> về máy. Nếu trình duyệt chặn tải xuống, sao chép đoạn mã dưới đây và cất vào đâu đó.`:'Trình duyệt không cho tải file. Sao chép đoạn mã dưới đây và cất vào đâu đó.'} Khi cần, vào Nhập từ file và dán lại.</p>
   <textarea class="code" readonly rows="5">${esc(txt)}</textarea>
   <div class="choices"><button class="btn" data-copy>Sao chép mã</button><button class="btn ghost" data-back>Xong</button></div>`,false,'menu');
  M.querySelector('[data-copy]').onclick=e=>{const ta=M.querySelector('textarea');ta.select();let done=false;try{done=document.execCommand('copy')}catch(x){}if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>{e.target.textContent='Đã chép'},()=>{});if(done)e.target.textContent='Đã chép'};
  M.querySelector('[data-back]').onclick=()=>{O.hidden=true;M.innerHTML='';if(back)back();else render()}; /* d.1.5.116 (Tin 71): đóng hộp trước rồi mới quay lại; gameMenu không mở khi còn hộp, nên nút Xong trước đây bấm không ăn */
}
function importMenu(){
  openModal(`<span class="eyebrow">Nhập bản lưu</span><h2>Mở bản lưu từ máy</h2>
   <div class="field"><label for="impF">Chọn file .json đã xuất</label><input id="impF" type="file" accept=".json,application/json"></div>
   <div class="field"><label for="impT">Hoặc dán mã bản lưu</label><textarea id="impT" class="code" rows="4"></textarea></div>
   <p class="kvline down" id="impE" hidden></p>
   <div class="choices"><button class="btn primary" data-go>Nhập</button><button class="btn ghost" data-back>Quay lại</button></div>`,false,'menu');
  const err=t=>{const e=M.querySelector('#impE');e.textContent=t;e.hidden=false};
  const take=txt=>{let st;try{st=BNSER.dec(txt)}catch(e){return err(/Mã kiểm/.test(e.message)?'File save bị hỏng hoặc bị sửa.':'Mã không đọc được. Kiểm tra lại file hoặc đoạn đã dán.')}
    if(!st||!Array.isArray(st.people)||!st.surname||st.t==null)return err('Đây không phải bản lưu của Bách Niên Thế Gia.');
    slotPick('Nhập vào ô nào?',n=>{st.slot=n;migrate(st);lsSet(slotKey(n),BNSER.enc(st,VERLBL()));const m=meta();m.slots[n]=slotInfo(st);m.last=n;lsSet(KEY_META,JSON.stringify(m));playSlot(n)},importMenu)};
  M.querySelector('[data-go]').onclick=()=>{const f=M.querySelector('#impF').files[0];const t=M.querySelector('#impT').value.trim();
    if(f){const r=new FileReader();r.onload=()=>take(String(r.result));r.onerror=()=>err('Không đọc được file.');r.readAsText(f)}else if(t)take(t);else err('Chưa chọn file hoặc dán mã.')};
  M.querySelector('[data-back]').onclick=mainMenu;
}
function gameMenu(){
  if(!S||modalOpen())return;running=false;renderTop();
  openModal(`<span class="eyebrow">Menu · ô ${S.slot||1}</span><h2>Họ ${esc(S.surname)}</h2>
   <div class="choices"><button class="btn" data-g="save"><strong>Lưu ngay</strong><small>Game tự lưu mỗi năm và khi đóng trang</small></button>
   <button class="btn" data-g="exp"><strong>Xuất file bản lưu</strong><small>Cất ra máy để không mất khi trình duyệt xóa dữ liệu</small></button>
   <button class="btn" data-g="menu"><strong>Về menu chính</strong><small>Lưu rồi thoát ra</small></button>
   <button class="btn ghost" data-g="drop"><strong>Bỏ gia tộc này</strong><small>Xóa ô ${S.slot||1}</small></button>
   <button class="btn primary" data-g="x">Chơi tiếp</button></div>`,false,'menu');
  const b=k=>M.querySelector(`[data-g="${k}"]`);
  b('save').onclick=()=>{save();b('save').querySelector('small').textContent='Đã lưu lúc '+fmtAt(Date.now())};
  b('exp').onclick=()=>{save();exportSave(S,gameMenu)}; const veMenu=()=>{O.hidden=true;M.innerHTML='';gameMenu()};
  b('menu').onclick=()=>{save();O.hidden=true;M.innerHTML='';mainMenu()};
  b('drop').onclick=()=>confirmBox('Bỏ gia tộc này?',`Gia tộc ${esc(S.surname)} sẽ bị xóa hẳn khỏi ô ${S.slot||1}.`,'Xóa và về menu',()=>{wipe(S.slot||1);S=null;mainMenu()},veMenu); /* d.1.5.116: nút Thôi cũng phải đóng hộp xác nhận trước khi mở lại menu */
  b('x').onclick=closeModal;
}

/* ================= tạo gia tộc mới ================= */
function rollFounder(org,reg){
  const OR=ORIGINS[org];
  const gn=rollGenes(0);const tmp={traits:[],tg:rollTraitGenes(),gn};
  randomTraits(tmp);innateGenes(tmp);
  const stats={};STATS.forEach(([k])=>stats[k]=k==='suc'?clamp(Math.round(pot(tmp,'suc')*R(85,100)/100),45,100):clamp(Math.round(pot(tmp,k)*R(50,82)/100),8,90));
  innateStats(tmp,stats,false);
  for(const k in OR.b||{})stats[k]=clamp(stats[k]+OR.b[k],5,95);
  let jobs=OR.jobs.slice();if(org==='sondan')jobs=REGIONS[reg].sea?['ngu','ngu','tieuphu']:['tieuphu','tieuphu','ngu'];
  const job=pick(jobs);
  const req=Object.assign({},OR.req||{},JOBS[job].req||{});for(const k in req)if(stats[k]<req[k])stats[k]=req[k]+R(0,8);
  return {gn,tg:tmp.tg,traits:tmp.traits,stats,duyen:R(15,85),job};
}
function startScreen(slot){
  running=false;page='giapha';brandHead();
  const st={g:'nam',reg:'trung',sur:pick(SURN.filter(x=>x!=='Nguyễn')),name:mkGiven('nam'),org:'rand',poem:-1,gb:[]};
  const draw=()=>{
    const R0=st.reg==='rand'?null:REGIONS[st.reg];const OR=st.org==='rand'?null:ORIGINS[st.org];
    openModal(`<span class="eyebrow">Lập gia tộc · ô ${slot}</span><h2>Người khai sáng dòng họ</h2>
    <div class="row2"><div class="field"><label for="fSur">Họ</label><input id="fSur" maxlength="12" value="${esc(st.sur)}"><small id="surErr" class="muted" style="color:#b33;display:none">Họ Nguyễn là họ của hoàng tộc, không chọn được.</small></div>
    <div class="field"><label for="fName">Tên</label><input id="fName" maxlength="20" value="${esc(st.name)}"></div></div>
    <div class="field"><label>Giới tính</label><div class="seg">${['nam','nữ'].map(g=>`<button class="btn" data-g="${g}" aria-pressed="${st.g===g}">${g==='nam'?'Nam':'Nữ'}</button>`).join('')}</div></div>
    ${(()=>{const L=gbOwned();if(!L.length)return '';const sl=gbSlots();return `<div class="field"><label>Gia bảo mang theo · chọn tối đa ${sl}</label><div class="seg" style="flex-wrap:wrap">${L.map(g=>`<button class="btn" data-gb="${g.id}" aria-pressed="${st.gb.includes(g.id)}">${esc(g.n)}</button>`).join('')}</div><small class="muted">${st.gb.length?st.gb.map(id=>esc(gbItems()[id].d)).join(' '):'Chưa chọn món nào; mỗi cái kết đã đạt cho một món gia bảo.'}</small></div>`})()}
    <p class="kvline muted">Xuất thân, nghề khởi đầu và nơi lập nghiệp do trời định, mỗi ván một khác.</p>
    <div class="choices"><button class="btn primary" data-go>Bắt đầu</button><button class="btn ghost" data-back>Quay lại</button></div>`,false,'menu');
    const keep=()=>{st.sur=M.querySelector('#fSur').value;st.name=M.querySelector('#fName').value};
    M.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{keep();if(st.g!==b.dataset.g){st.g=b.dataset.g;st.name=mkGiven(st.g)}draw()});
    M.querySelectorAll('[data-gb]').forEach(b=>b.onclick=()=>{keep();const id=b.dataset.gb;if(st.gb.includes(id))st.gb=st.gb.filter(x=>x!==id);else if(st.gb.length<gbSlots())st.gb.push(id);draw()});
    M.querySelector('[data-back]').onclick=mainMenu;
    M.querySelector('[data-go]').onclick=()=>{
      keep();if(['nguyễn','nguyen'].includes(String(st.sur).normalize('NFC').trim().toLowerCase())){const e=M.querySelector('#surErr');if(e)e.style.display='block';return}
      const org=st.org==='rand'?pick(Object.keys(ORIGINS).filter(k=>!ORIGINS[k].lock||unlockedKey(ORIGINS[k].lock))):st.org;const reg=st.reg==='rand'?pick(Object.keys(REGIONS)):st.reg;const f=rollFounder(org,reg);
      /* v6.7.0-d1: nhân vật khởi đầu có ít nhất hai chỉ số (ngoài sức khỏe) từ 80; gen của hai chỉ số ấy cũng được nâng theo để không bị kẹt trần */
      {const ks=['tri','vo','mi','eq'].sort((a,b)=>f.stats[b]-f.stats[a]);[ks[0],ks[1]].forEach(k=>{if(f.stats[k]<60)f.stats[k]=R(60,66);if(f.gn&&f.gn[k])f.gn[k]=f.gn[k].map(v=>Math.max(v,R(62,80)))})}
      const sur=st.sur.trim()||pick(SURN);const given=st.name.trim()||mkGiven(st.g);
      newGame({g:st.g,surname:sur,given,stats:f.stats,gn:f.gn,tg:f.tg,traits:f.traits,duyen:f.duyen,job:f.job,region:reg,origin:org,poem:st.poem>=0?st.poem:null,slot,gb:st.gb});
      O.hidden=true;M.innerHTML='';running=false;speed=1;centerNext=true;page='giapha';save();render();
      const h=head();h.wish=f.job;
      const HINT={ruong:'Trước lúc mất, người già nhất họ dặn con cháu đừng quên mảnh đất bờ sông, nơi có mộ tổ nay nằm sau tường rào nhà người khác.',so:'Trong rương nhà còn một cuốn sổ cũ ghi tên tổ tiên làm thư lại trong kho lương năm xưa, và một lời dặn giữ cho kỹ, chưa phải lúc nói.',hon:'Trên bàn thờ có một lá thư cũ, chữ đã nhòe, không ai trong nhà chịu nhắc lại nội dung.',buon:'Nhà vốn có một tuyến buôn lâu đời, nay chỉ còn nằm trong lời kể của người già, và họ kể rất nhỏ giọng.'};
      const hint=(S.wr&&S.wr.pm&&HINT[S.wr.pm.org])||'';
      infoPopup(h,'Khởi đầu',`${nameOf(h)}`,`Mười tám tuổi, xuất thân <b>${esc(ORIGINS[org].n.toLowerCase())}</b>. ${esc(ORIGINS[org].d)} Nay lập nghiệp ở ${esc(REGIONS[S.region].n)}, làm <b>${esc(JOBS[f.job].lv[0].n.toLowerCase())}</b>. Của khởi nghiệp: ${esc(JOBS[f.job].gift)}.${axLabels(h).length?` Tính tình ${esc(persWord(h))}.`:''} ${esc(hint)} Có một chuyện cũ trong nhà mà người lớn không bao giờ chịu kể hết.`,()=>{running=true});
    };
  };
  draw();
}

/*@@V63-BEGIN@@*/
/* ================= v6.3: THẾ GIỚI · lõi mô phỏng ================= */
/* trạng thái: S.loc = {p: tỉnh, t: 0 làng | 1 trấn | 2 thành, v: tên làng}
   S.w = {ten:{chỉ số cặp:căng thẳng}, ph:{cặp:giai đoạn}, wars:[], dis:[], sk:{tỉnh:{hàng:hệ số}}, dmg:{tỉnh:0-100}, clans:{tỉnh:[...]}, news:[], prep}  */
const VILL63=['Phù Sa','An Lạc','Đông Phù','Hòa Bình','Thanh Hà','Vĩnh Phúc','Tân Hưng','Bình Dương','Phú Lộc','Long Thọ','Kim Bảng','Nghĩa Trang','Thạch Bích','Hương Canh','Văn Giang','Cổ Loa','Yên Mỹ','Quảng Bá','Trúc Lâm','Đại Từ'];
const TIERN63=['làng','trấn','thành'];
const CJOB63={nong:'làm ruộng',buon:'buôn bán',tho:'thợ thủ công',hoc:'nho học',vo:'võ nghệ',quan:'quan lại',thuoc:'thầy thuốc'};
const CTR63=['nhân hậu','tham lam','hẹp hòi','phóng khoáng','mưu mô','chính trực','ngạo mạn','khéo léo'];
const pairName63=i=>`${NAT[BORDER[i][0]].n} và ${NAT[BORDER[i][1]].n}`;
function w_new(...a){return ENGX.fn.w_new(...a)}
function w_startProv(...a){return ENGX.fn.w_startProv(...a)}
function w_setLoc(...a){return ENGX.fn.w_setLoc(...a)}
function w_ensure(st){ /* gọi khi tạo ván mới hoặc nạp save cũ */
  const real=S;S=st;try{
    if(!st.w)st.w=w_new();
    if(window.BN_CT)window.BN_CT.apNat(st); /* d.1.5.54: đặt bản đồ theo đúng ván này */
    if(!st.loc||!PROV[st.loc.p]){const p=w_startProv(st.region||'trung');w_setLoc(p,0)}
    const W=st.w;['ten','ph','sk','dmg','clans'].forEach(k=>W[k]=W[k]||{});['wars','dis','news'].forEach(k=>W[k]=W[k]||[]);W.wid=W.wid||1;W.did=W.did||1;W.cid=W.cid||1;
    houseEnsure(st);vilEnsure(st);
    if(!st.dyn)st.dyn=mkDyn(st.t);
  }finally{S=real}}
const w_nat=(p)=>PROV[p].nat;
const homeNat=()=>PROV[S.loc.p].nat;
function locName(){const L=S.loc,P0=PROV[L.p];return `${TIERN63[L.t]} ${L.v}, ${P0.n}`}
function locP(p,g){const P0=PROV[p];const base=(REGIONS[P0.r].p[g]||1)*((P0.pm&&P0.pm[g])||1);const sk=(S.w&&S.w.sk[p]&&S.w.sk[p][g])||1;const KT=window.BNTG&&window.BNTG.kt;const kt=KT&&S.kt?KT.giaMul(p,g):1; /* d.1.5.85: lúa ngô theo kho khu, hàng xa xỉ theo độ thịnh */return base*sk*kt}
function w_shock(...a){return ENGX.fn.w_shock(...a)}
const w_news=(m,rel)=>{const W=S.w;W.news.unshift({t:S.t,m,rel:!!rel});if(W.news.length>40)W.news.length=40;if(rel)log(m,'hi')};
/* ---------- khoảng cách, tuyến buôn ---------- */
const w_sea=(a,b)=>{const A=PROV[a],B=PROV[b];return (A.k==='cang'||A.r==='dong')&&(B.k==='cang'||B.r==='dong')&&a!==b};
function w_mo(...a){return ENGX.fn.w_mo(...a)}
function w_front(...a){return ENGX.fn.w_front(...a)}
function w_closed(...a){return ENGX.fn.w_closed(...a)}
function w_warRisk(...a){return ENGX.fn.w_warRisk(...a)}
function routes63(){
  const h=S.loc.p,H=PROV[h];const T=S.loc.t;
  const out=[
    {id:'cho',n:'Chợ huyện lân cận',mo:1,risk:.04,mm:0,cap:15000,sell:{lua:1.05,ngo:1.05,muoi:1.08},buy:{},d:'Gần, an toàn, lãi mỏng.',cross:0},
    {id:'phu',n:T===2?'Các phủ lân cận':'Phủ thành trong vùng',mo:2,risk:.07,mm:15,cap:80000,sell:{to:1.12,che:1.12,gom:1.08,duoc:1.08},buy:{},d:'Phố xá đông đúc.',cross:0}];
  for(const p in PROV){if(p===h)continue;const Pd=PROV[p];const mo=w_mo(h,p);const sea=w_sea(h,p);const sell={},buy={};
    for(const g in GOODS){const ratio=locP(p,g)/locP(h,g);if(ratio>=1.12)sell[g]=+ratio.toFixed(2);if(ratio<=0.88)buy[g]=+ratio.toFixed(2)}
    const cross=(Pd.nat!==H.nat?1:0)+(Pd.r!==H.r?1:0);
    const closed=w_closed(p);
    out.push({id:p,prov:p,n:`${Pd.n} · ${REGIONS[Pd.r].n}`,mo,fr:+Math.min(1,0.45+0.11*mo).toFixed(2),risk:+Math.min(0.7,0.03+0.016*mo+(sea?0.05:0)+w_warRisk(p)).toFixed(2),mm:10+mo*5,cap:Math.round(30000*Math.pow(mo,1.3)),sell,buy,d:Pd.d+(sea?' Đi đường biển.':''),war:closed?1:0,sea:sea?1:0,reg:Pd.r,cross})}
  if(REGIONS[S.region].sea)out.push({id:'sea',n:'Vượt biển sang ngoại quốc',mo:9,risk:.3,mm:70,cap:600000,sell:{to:1.9,gom:2,che:1.8,duoc:1.4},buy:{huong:.55,sat:.8},d:'Một vốn bốn lời hoặc mất trắng. Bão biển, hải tặc.',sea:1,cross:2});
  const first=out.slice(0,2),rest=out.slice(2).sort((a,b)=>a.mo-b.mo||a.n.localeCompare(b.n));
  return first.concat(rest)}
/* hàng hóa hao hụt khi đi đường */
const w_spoil=(g,mo)=>1-Math.pow(1-((GOODS[g]&&GOODS[g].dec)||0),mo);
/* ---------- chiến tranh và căng thẳng ---------- */
const w_rel=(a,b)=>{const hn=homeNat();return [a,b].includes(hn)||PROV[S.loc.p].r===NAT[a].r||PROV[S.loc.p].r===NAT[b].r};
function w_warName(...a){return ENGX.fn.w_warName(...a)}
function w_startWar(...a){return ENGX.fn.w_startWar(...a)}
function w_endWar(...a){return ENGX.fn.w_endWar(...a)}
function w_tension(...a){return ENGX.fn.w_tension(...a)}
/* ---------- thiên tai theo vùng ---------- */
const disActive=d=>S.t>=d.since&&S.t<d.until;
function w_dis(...a){return ENGX.fn.w_dis(...a)}
/* ---------- chiếu chiến sự xuống nhà mình ---------- */
function w_home(...a){return ENGX.fn.w_home(...a)}
/* ---------- dòng họ khác ---------- */
function w_jobKind(...a){return ENGX.fn.w_jobKind(...a)}
/* ---------- v6.3.5: mỗi nơi có một hai danh gia vọng tộc riêng; bốn nơi của bốn thế gia lớn thì chỉ có bốn nhà ấy hùng cứ ---------- */
const SEATS=['nhan_mon','thien_kinh','duoc_coc','bach_sa'];
/* v6.3.5: danh gia gọi bằng chữ "Gia" (Hoàng Gia, Đào Gia, Cổ Nguyệt Gia); gia chủ là tên người riêng. Gia chủ giữ ghế 20 đến 50 năm rồi nhường. */
const cname=c=>c.house?`${c.sur} Gia`:`họ ${c.sur}`;
const cnameU=c=>c.house?`${c.sur} Gia`:`Họ ${c.sur}`;
const cHeadFull=c=>`${c.sur} ${c.head.given}`;
const COMPOUND_SUR=['Cổ Nguyệt','Âu Dương','Thượng Quan','Tư Mã','Hoàng Phủ','Đông Phương','Nam Cung','Bạch Lộc','Lạc Hà','Tây Môn','Mộ Dung','Thiên Phong','Liễu Diệp','Hạ Hầu','Vân Khánh','Trúc Lâm','Thanh Lăng','Lăng Tiêu'];
function w_houseSur(...a){return ENGX.fn.w_houseSur(...a)}
const termYears=a=>Math.max(6,Math.min(R(20,50),84-a));
function clanSucc(o,reg,minKid){
  if(o.oan)o.oan*=0.8; /* v6.4.1.5: gia chủ mới vẫn nhớ chuyện cũ, nhưng nhạt bớt */
  const heir=o.kids.filter(k=>k.g==='nam'&&k.age>=minKid).sort((a,b)=>b.age-a.age)[0];
  if(heir){o.head={given:heir.given,age:heir.age,tr:pick(CTR63)};o.kids=o.kids.filter(k=>k!==heir)}
  else o.head={given:outsiderName('nam',reg).given,age:R(32,46),tr:pick(CTR63)};
  o.gen=(o.gen||0)+1;o.end=S.t+12*termYears(o.head.age)}
const HOUSE_TITLE={vo:['Tổng binh trấn thủ','Quản cơ về hưu'],quan:['Thị lang về hưu','Tri phủ nghỉ việc'],hoc:['Đại nho một vùng','Tế tửu về hưu'],buon:['Hội trưởng thương hội','Đại phú thương'],thuoc:['Ngự y về hưu','Danh y mấy đời'],tho:['Tổ sư nghề thủ công','Chủ xưởng lớn nhất vùng'],nong:['Đại điền chủ','Chủ trang điền']};
function w_markHouses(...a){return ENGX.fn.w_markHouses(...a)}
function w_genClan(...a){return ENGX.fn.w_genClan(...a)}
function w_clans(...a){return ENGX.fn.w_clans(...a)}
function w_clansYear(...a){return ENGX.fn.w_clansYear(...a)}
const w_clan=(p,id)=>(S.w.clans[p]||[]).find(c=>c.id===id);
function w_ourKind(...a){return ENGX.fn.w_ourKind(...a)}
/* ---------- dời nhà ---------- */
function moveCost(to,tier){
  const mo=to.p===S.loc.p?1:w_mo(S.loc.p,to.p);const n=alive().filter(p=>inClan(p)).length;const tm=[1,1.5,2.5][tier||0]||1;
  return {mo,cost:Math.round((mm(3+mo*2)+n*mm(0.3)*mo+(HOMES[HH(mainHH()).home].cost*0.25)*(to.p===S.loc.p?0.5:1))*tm)}}
/* d.1.5.63 (chủ dự án 28/11): chỉ người nhà chính đang sống cùng nhà mà ghế không ở nơi đến mới vướng; người làm quan ở xa, ở chi riêng, hoặc ghế ngay nơi đến thì không */
function moveBlock(to,boQuan){const hd=head();if(hd&&hd.away&&!['trade','follow'].includes(hd.away.type))return `${hd.given} đang ${hd.away.type==='army'?'ở doanh trại':'ở xa nhà'}, phải về nhà mới dời nhà được.`;if(boQuan)return '';/* d.1.5.83: gia chủ đi nhậm chức thì người nhà làm quan khác ở lại nơi làm việc, không bị chặn */const q=alive().find(p=>{if(p.job!=='quan'||!p.post||!inClan(p)||p.away||p.hh!==mainHH())return false;const g=noiGhe(p);if(g!==S.loc.p)return false;return g!==to});if(q)return `${q.given} đang giữ chức quan ở đây, phải từ quan trước khi dời nhà.`;return ''}
/* d.1.5.49: dời nhà đi theo đường, kéo dài theo khoảng cách; sang nước khác phải có giấy thông hành */
/* d.1.5.67 (chủ dự án 29/11: "ở xa nhà vẫn có thể nâng nhà ở quê") */
function homeWhy(){if(S.journey)return 'Cả nhà đang trên đường';const co=alive().some(p=>inClan(p)&&inMain(p)&&!p.away&&age(p)>=16);return co?'':'Không có người lớn nào đang ở nhà để trông việc dựng sửa'}
/* d.1.5.67: sống ở kinh thì ở ngôi nhà được ban; đi nơi khác thì trở lại hạng nhà mình tự dựng, nhà ở kinh vẫn còn đó */
/* d.1.5.83 (chủ dự án 3/12: làm quan mà không sống trong thành, lại ở ngoài làng): gia chủ đang giữ ghế ngay nơi ở thì ở quan xá đúng cấp nha môn: huyện, ải, cảng ở trấn; phủ, châu, tỉnh, trung ương ở thành. Thôi chức hoặc ghế ở nơi khác thì trở lại nơi ở cũ */
function quanXa(){const L=S.loc;if(!L||S.journey)return;const hd=head();const w=hd&&isOff(hd)&&hd.seat&&!hd.away&&!hd.pst?seatWh(hd.seat):null;
  if(w&&w.p===L.p&&PROV[L.p]){const need=({H:1,A:1,G:1,F:2,C:2,P:2,K:2,B:2})[w.t]||1;const mx=({lang:1,bien:1})[PROV[L.p].k]!=null?1:2;const nd=Math.min(need,mx);if((L.t||0)<nd){if(L.tCu==null)L.tCu=L.t||0;L.t=nd;log(`${nameOf(hd)} giữ chức ${seatName(hd.seat)} nên cả nhà dọn vào quan xá ${nd>=2?'trong thành':'ở trấn'}, gần nha môn.`,'gd')}}
  else if(L.tCu!=null){L.t=L.tCu;delete L.tCu;log('Không còn giữ chức ở đây, cả nhà trở về nơi ở cũ.','gd')}}
function nhaKinhHop(){const k=S.nhaKinhP;if(!k)return;const h=S.hh[mainHH()];if(!h)return;
  if(S.loc.p===k.p){if(h.home<k.cap){if(h.homeNgoai==null)h.homeNgoai=h.home;h.home=k.cap}else if(h.homeNgoai!=null)k.cap=Math.max(k.cap,h.home)}
  else if(h.homeNgoai!=null){k.cap=Math.max(k.cap,h.home);h.home=h.homeNgoai;delete h.homeNgoai}}
/* người được gọi về kinh: gia chủ đi thì cả nhà đi, xe ngựa triều đình lo */
function veKinh(c){const hn=PROV[S.loc.p].nat;const k=Object.keys(PROV).find(p=>PROV[p].k==='kinh'&&PROV[p].nat===hn);if(k&&isHead(c)&&S.loc.p!==k&&!S.journey)startMove(k,2,false,true)}
/* d.1.5.67: người trong nhà còn độc thân để một họ khác có thể ngỏ thông gia, và tên họ ấy: một họ đang sống ở đây, không lấy họ Phạm */
const landMat=()=>(S.farm.own||0)+(S.farm.fld||0); /* đất có thể bị lấy: đất mua và ruộng khai hoang, không tính đất phong theo tước */
function rvKin(){const L=alive().filter(p=>inClan(p)&&inMain(p)&&!p.inLaw&&!p.away&&!spouseOf(p)&&age(p)>=17&&age(p)<=35);return L.length?pick(L):null}
function rvHo(){const L=w_clans(S.loc.p).map(c=>c.sur).filter(s=>s&&s!=='Phạm'&&s!==S.surname);return L.length?pick(L):'Đặng'}
function moveRoute(to){return window.D.route(S.loc.p,to,month())}
function crossWhy(to){if(PROV[to].nat===PROV[S.loc.p].nat)return '';const q=alive().find(p=>inClan(p)&&(p.job==='quan'||p.job==='quan_ngu')&&!p.away);if(q)return `${q.given} đang giữ chức, quan lại không được bỏ nước mà đi. Phải từ quan hoặc giải ngũ trước.`;
  if((S.permitT||-1e9)>S.t)return `Đơn xin thông hành vừa bị bác, ${S.permitT-S.t} tháng nữa mới được xin lại.`;return ''}
const permitFee=()=>mm(25);
function permitChance(to){let p=0.62+Math.min(0.2,S.fame/2000)+tierIdx()*0.03;const hn=PROV[S.loc.p].nat,dn=PROV[to].nat;const i=BORDER.findIndex(b=>(b[0]===hn&&b[1]===dn)||(b[1]===hn&&b[0]===dn));if(i>=0&&S.w){p-=Math.max(0,(S.w.ten[i]||0)-40)/150}else p-=0.12;return clamp(p,0.15,0.9)}
function startMove(to,tier,flee,quanLo,tuyTung){if(to===S.loc.p){doMove(to,tier,flee);return ''}if(S.journey)return 'Cả nhà đang trên đường rồi.';
  const cross=PROV[to].nat!==PROV[S.loc.p].nat;if(cross&&!flee){const w=crossWhy(to);if(w)return w;const fee=permitFee();if(S.money<fee)return `Không đủ tiền lo giấy thông hành, cần ${money(fee)}.`;S.money-=fee;
    if(!chance(permitChance(to))){S.permitT=S.t+12;log(`Đơn xin thông hành sang ${PROV[to].n} bị bác.`,'hi');return `Nha môn bác đơn xin thông hành. Mất ${money(fee)}, một năm nữa mới được xin lại.`}}
  const r=moveRoute(to);const info=moveCost({p:to},tier);const cost=flee?Math.min(Math.max(0,Math.round(S.money)),Math.round(info.cost*0.4)):Math.round(info.cost*(cross?1.5:1));if(!flee&&!quanLo&&S.money<cost)return `Không đủ lộ phí, cần ${money(cost)}.`;
  const tra=quanLo?0:cost;S.money-=tra;const mo=Math.max(1,Math.ceil(r?r.thang:info.mo));S.journey={to,tier,flee:!!flee,from:S.loc.p,di:r?r.di:[S.loc.p,to],total:mo,left:mo,cost:tra,cross,tuyTung:tuyTung||0};
  log(`Cả nhà ${flee?'chạy nạn':'lên đường'} đi ${PROV[to].n}: ${r?r.dam:'?'} dặm, dự tính ${mo} tháng.${tra?` Lộ phí ${money(tra)}.`:tuyTung?' Phu trạm, hộ vệ, ăn trọ dọc đường nhà trả từng tháng.':' Xe ngựa do triều đình lo.'}`,'hi');
  return `Cả nhà gói ghém lên đường đi ${PROV[to].n}, qua ${(r?r.di.slice(1,-1):[]).map(p=>PROV[p].n).join(', ')||'đường thẳng'}. Dự tính ${mo} tháng mới tới.`}
function moveTick(){const j=S.journey;if(!j)return;j.left--;
  /* d.1.5.67 (chủ dự án 29/11: "trên đường đi phải tạo ra các phí đi đường để giảm lượng tiền đi"): đoàn tùy tùng theo phẩm cộng ăn trọ từng người và xe */
  if(j.tuyTung){const n=Math.max(1,alive().filter(p=>inClan(p)&&inMain(p)&&!p.away).length);const v=j.tuyTung+150*n+300*Math.ceil(n/5);S.money-=v;j.phi=(j.phi||0)+v}
  if(j.left<=0){S.journey=null;doMove(j.to,j.tier,j.flee,true);if(j.phi)log(`Dọc đường tốn ${money(j.phi)} cho phu trạm, hộ vệ, ăn trọ và xe.`);log(`Cả nhà đã tới ${locName()}.`,'gd');return}
  alive().forEach(p=>{if(inClan(p)&&!p.away&&age(p)>=5)p.busyUntil=Math.max(p.busyUntil||0,S.t+1)});
  const i=Math.min(j.di.length-1,Math.max(0,Math.round((1-j.left/j.total)*(j.di.length-1))));const p=j.di[i];const dh=(PROV[p]&&PROV[p].dh)||[];const hd=head();if(!hd||!chance(0.38))return;
  const L=[];if(dh.includes('nui')||dh.includes('samac')||dh.includes('rung'))L.push('dl_cuop','dl_cuop');if(dh.includes('song')||dh.includes('ho')||dh.includes('bien'))L.push('dl_nuoc');if(dh.includes('dam')||dh.includes('rung')||dh.includes('tuyet')||dh.includes('samac'))L.push('dl_om');if(j.cross&&(PROV[p].k==='bien'||PROV[p].nat!==PROV[j.from].nat))L.push('dl_quanai','dl_quanai');
  if(!L.length)L.push('dl_cuop','dl_nuoc','dl_om');const tlf=window.BN_TL&&window.BN_TL.trenDuong(p);if(tlf){enqueue('ev',hd.id,{ev:'tlb_chan_duong',data:{fz:tlf.id}},true);return}const gap=j.gap||(j.gap=[]);const L2=L.filter(x=>!gap.includes(x));if(!L2.length)return;const tr=pick(L2);gap.push(tr);/* d.1.5.137 (Tin 82): đi vòng tránh cướp rồi tháng sau gặp lại y nguyên */enqueue('ev',hd.id,{ev:tr,data:{p,to:j.to}},true)}
function doMove(to,tier,flee,paid){
  const W=S.w,from=S.loc.p;const info=moveCost({p:to},tier);const cost=paid?0:flee?Math.min(Math.max(0,Math.round(S.money)),Math.round(info.cost*0.4)):info.cost;
  const sameProv=to===from;
  if(!sameProv){
    /* bán ruộng, cơ sở làm ăn ở nơi cũ */
    if(S.farm.own>0||S.farm.rent>0){const v=Math.round(S.farm.own*landCost()*(flee?0.4:0.6));S.money+=v;if(v)log(`Bán ruộng ở nơi cũ được ${money(v)}.`);S.farm.own=0;S.farm.lease=0;S.farm.hired=0;S.farm.alloc={lua:0};
      S.farm.rent=0}
    /* v6.4.1.6: cơ sở của chi họ ở xa không bị bán theo khi nhà chính dời đi */
    /* v6.7.0-d5: cơ sở làm ăn được dời theo, không bán; chỉ thêm một khoản phí di chuyển theo giá trị cơ sở */
    {let fee=0;S.biz.filter(b=>!(b.own&&S.hh[b.own]&&S.hh[b.own].p)).forEach(b=>{fee+=Math.round(bizValue(b)*(flee?0.25:0.1))});if(fee){S.money-=fee;log(`Dời các cơ sở làm ăn theo cả nhà, phí di chuyển ${money(fee)}.`,'hi')}}
    S.trips.forEach(t=>{t.pv=priceOf(t.good)});
    cf(-S.fame*(flee?0.15:0.1),'Dời đi nơi khác, mất quan hệ cũ');
    const old=(W.clans[from]||[]);old.forEach(c=>{c.rel*=0.7});
  }
  S.money-=cost;
  const v=sameProv?S.loc.v:pick(VILL63);
  /* d.1.5.83 (chủ dự án 3/12): gia chủ dời đi thì người nhà làm quan khác, có ghế ở nơi cũ, ở lại nơi làm việc (cùng vợ con), không bị kéo theo cả nhà */
  const lai=[];if(!DRY&&!sameProv&&!flee)alive().forEach(p=>{if(isHead(p)||!inClan(p)||!isOff(p)||!p.seat||p.hh!==mainHH()||p.away||p.pst)return;const Wp=seatWh(p.seat);if(Wp&&Wp.p===from&&Wp.p!==to)lai.push(p)});
  w_setLoc(to,tier,v);nhaKinhHop();
  lai.forEach(p=>{const f=famOf(p);setPost(p,p.seat,(f.sp||f.kids.length)?2:0);log(`${nameOf(p)} ở lại ${provN(from)} giữ chức ${seatName(p.seat)}${(f.sp||f.kids.length)?', vợ con ở lại cùng':''}, không theo cả nhà dọn đi ${provN(to)}.`,'hi')});
  const mo=paid?0:info.mo;S.moveUntil=S.t+(paid?6:mo);
  alive().forEach(p=>{if(inClan(p)){if(age(p)>=5&&mo>0)p.busyUntil=Math.max(p.busyUntil||0,S.t+Math.min(mo,6));addStat(p,'tam',sameProv?2:-5)}});
  S.hung=clamp(S.hung-(sameProv?0:4),0,100);S.on=clamp(S.on-(sameProv?0:3),0,100);
  if(!sameProv&&!DRY)log(`Rời ${provN(from)}, mối quen cũ thưa dần: danh vọng gia tộc giảm ${flee?15:10} phần trăm, hưng thịnh giảm 4, ổn định giảm 3.`,'hi'); /* d.1.5.141 */
  S.mk=S.mk||{};
  if(!paid)log(`Cả nhà ${flee?'chạy nạn':'dọn'} về ${locName()}. Tốn ${money(cost)}.`,'hi');
  if(!sameProv&&mo>=2&&!flee&&!paid){const hd=head();if(hd)enqueue('ev',hd.id,{ev:'w63_duong_xa',data:{mo}},true)}
  w_clans(to);
  /* v6.5.4: gia chủ dọn đi thì quan khác của họ đang giữ ghế ở quê mới phải đổi ghế (hồi tị) */
  if(!DRY&&!sameProv)alive().forEach(p=>{if(p.job!=='quan'||isHead(p)||!p.seat)return;const W=seatWh(p.seat);
    if(W&&W.local&&W.p===to){log(`${nameOf(p)} đang giữ ghế ở nơi gia đình dọn tới, phạm lệ hồi tị nên bị điều đi nơi khác.`,'hi');appoint(p,p.lv,true)}});
}
/* ---------- phí kho hàng buôn ---------- */
function w_khoFee(...a){return ENGX.fn.w_khoFee(...a)}
/* ---------- nhịp tháng ---------- */
function w63Month(...a){return ENGX.fn.w63Month(...a)}
const w_damp=g=>['ngua','ngoc','traichau','huong'].includes(g)?0.9:0.72; /* d9.12: 0,82/0,55 -> 0,9/0,72 (chủ dự án nhiều lần báo lãi đi buôn phải tăng; con số đề xuất, chờ duyệt Q9) */

/* ================= v6.3: THẾ GIỚI · giao diện ================= */
let mapProv=null,preRoute63=null;
const w_label=n=>n>=75?'rất căng':n>=55?'căng thẳng':n>=35?'có hiềm khích':'êm ả';
const w_wealthTxt=n=>n>=75?'giàu có':n>=50?'khá giả':n>=25?'bình thường':'sa sút';
function w_routeIdx(){if(!preRoute63)return 0;const i=routes().findIndex(r=>r.id===preRoute63);preRoute63=null;return i<0?0:i}
function mapSVG(selP){
  const W=S.w,home=S.loc.p,J=S.journey;
  const act=W.dis.filter(d=>S.t>=d.since-1&&S.t<d.until);
  const parts=[];
  parts.push(`<svg viewBox="0 0 900 700" class="mapsvg map48" role="img" aria-label="Bản đồ thế giới">`,`<rect x="0" y="0" width="900" height="700" class="sea"/>`);
  /* nền năm vực */
  const NEN={trung:'M300 170 L470 150 L560 250 L610 370 L590 450 L470 480 L395 535 L350 470 L260 430 L200 330 L260 280 Z',bac:'M250 20 L440 4 L640 40 L630 140 L520 168 L470 150 L300 170 L250 120 Z',
    dong:'M640 290 L720 270 L850 290 L890 440 L885 560 L820 560 L760 470 L660 515 L625 480 L610 370 Z',nam:'M350 470 L395 535 L470 480 L590 560 L580 690 L420 698 L200 690 L215 610 L290 540 Z',
    tay:'M30 110 L200 50 L250 120 L300 170 L260 280 L200 330 L200 420 L120 465 L30 420 L18 250 Z'};
  if(!window.BN_CT)parts.push(Object.entries(NEN).map(([k,d])=>`<path d="${d}" class="rg rg-${k}" style="cursor:default"/>`).join(''));
  const LBL={trung:[330,225],bac:[560,40],dong:[780,258],nam:[270,690],tay:[130,505]};
  parts.push(Object.keys(NEN).map(k=>`<text x="${LBL[k][0]}" y="${LBL[k][1]}" text-anchor="middle" class="rn" pointer-events="none">${REGIONS[k].n}</text>`).join(''));
  if(window.BN_CT)parts.push(window.BN_CT.lanhTho());
  /* đường: liền là đường bộ, đứt là đường biển; lộ trình đang đi hoặc đang xem tô đậm */
  const lo=J?J.di:(selP&&selP!==home?(window.D.route(home,selP,month())||{}).di:null);const tren=(a,b)=>{if(!lo)return false;const i=lo.indexOf(a);return i>=0&&(lo[i+1]===b||lo[i-1]===b)};
  parts.push(window.D.ROADS.map(([a,b,d,sea])=>{const A=PROV[a],B=PROV[b],on=tren(a,b);return `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="${on?'#b3261e':'#8a7b5c'}" stroke-width="${on?3.2:1.2}" stroke-opacity="${on?1:0.55}"${sea?' stroke-dasharray="5 4"':''} pointer-events="none"/>`}).join(''));
  /* thiên tai */
  act.forEach(d=>d.provs.forEach(p=>{const P0=PROV[p];parts.push(`<circle cx="${P0.x}" cy="${P0.y}" r="${15+d.sev*3}" class="dz ${S.t<d.since?'warn':''}" pointer-events="none"/>`)}));
  /* căng thẳng và chiến tranh */
  BORDER.forEach((b,i)=>{const ph=W.ph[i]||0;if(!ph)return;const tt=window.BN_CT?window.BN_CT.tienTuyen(i):[b[4],b[5]];if(!tt)return;const A=PROV[tt[0]],B=PROV[tt[1]];
    parts.push(`<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" class="tl ph${ph}" pointer-events="none"/>`)});
  Object.keys(w_front()).forEach(p=>{const P0=PROV[p];parts.push(`<circle cx="${P0.x}" cy="${P0.y}" r="13" class="wz" pointer-events="none"/>`)});
  for(const p in PROV){const P0=PROV[p],N0=NAT[P0.nat];const kinh=P0.k==='kinh';const r=kinh?8:P0.k==='lang'?4.5:6;
    const shape=P0.k==='bien'?`<rect x="${P0.x-5.5}" y="${P0.y-5.5}" width="11" height="11" transform="rotate(45 ${P0.x} ${P0.y})"`:`<circle cx="${P0.x}" cy="${P0.y}" r="${r}"`;
    parts.push(`<g class="pv ${p===selP?'on':''} ${p===home?'home':''}" data-prov="${p}" tabindex="0" role="button" aria-label="${esc(P0.n)}"><circle cx="${P0.x}" cy="${P0.y}" r="13" fill="transparent"/>${shape} fill="${N0.col}" class="pd"/><text x="${P0.x}" y="${P0.y+(kinh?19:15)}" text-anchor="middle" class="pl">${esc(P0.n)}</text>${p===home?`<text x="${P0.x}" y="${P0.y-10}" text-anchor="middle" class="hm">★</text>`:''}${S&&brAt(p).length?`<text x="${P0.x+11}" y="${P0.y-7}" text-anchor="middle" class="hm">⌂</text>`:''}</g>`)}
  if(window.BN_TL)parts.push(window.BN_TL.dau());
  if(window.BN_CT)parts.push(window.BN_CT.dauBanDo());
  if(J){const k=Math.min(J.di.length-1,Math.max(0,Math.round((1-J.left/J.total)*(J.di.length-1))));const P0=PROV[J.di[k]];parts.push(`<circle cx="${P0.x}" cy="${P0.y}" r="10" fill="none" stroke="#b3261e" stroke-width="3" pointer-events="none"/>`)}
  parts.push('</svg>');return parts.join('')}
function w_priceTable(...a){return ENGX.fn.w_priceTable(...a)}
function w_provPanel(...a){return ENGX.fn.w_provPanel(...a)}
function w_situation(...a){return ENGX.fn.w_situation(...a)}
function pageBando(...a){return ENGX.fn.pageBando(...a)}
/* ---------- họ khác ---------- */
/* d9.5: trang Họ khác đã bỏ (chủ dự án 21/11): quan hệ với họ khác chỉ đổi qua sự kiện, hôn nhân, giao thương. */
/* ---------- hành động ---------- */
/* ---------- v6.3.4: biếu quà tính theo thân phận người nhận ---------- */
/* lễ vừa phải là mức hợp với danh vọng và của cải của họ nhận, không phụ thuộc túi tiền nhà mình;
   quà quá nhẹ thì không thân thêm, biếu dồn dập thì tình nghĩa thêm ít dần */
function giftNorm(...a){return ENGX.fn.giftNorm(...a)}
function giftTiers(...a){return ENGX.fn.giftTiers(...a)}
const giftRecent=g=>(g||[]).filter(t=>S.t-t<24).length;
/* tình nghĩa thêm (có thể âm) từ một món quà. ratio = giá quà / mức tương xứng */
function giftGain(...a){return ENGX.fn.giftGain(...a)}
function giftWhy(...a){return ENGX.fn.giftWhy(...a)}
function giftPopup(...a){return ENGX.fn.giftPopup(...a)}
function w_gift(...a){return ENGX.fn.w_gift(...a)}
function w_peace(...a){return ENGX.fn.w_peace(...a)}
/* nghề và địa vị của con cháu một họ láng giềng: định một lần, hiện ra khi chọn mối */
const NPCJ63={nong:'nong',buon:'tieunhi',tho:'tho',hoc:'su',vo:'tieu',quan:'thulai',thuoc:'y'};
function w_kidProfile(...a){return ENGX.fn.w_kidProfile(...a)}
const w_kidJob=k=>{const J=JOBS[k.jb];return (J.lv[k.jl]||J.lv[0]).n.toLowerCase()};
function w_wed(...a){return ENGX.fn.w_wed(...a)}
function movePopup(to,stId){
  const hd=head();if(!hd)return;const same=to===S.loc.p;const P0=PROV[to];
  /* d.1.5.94: chọn đúng một nơi ở trên bản đồ thế giới mới (world-map.js) */const WD0=window.D.WORLD;const stW=stId&&WD0?WD0.stById[stId]:null;const tW=stW?(stW.t>=2?2:stW.t):null;
  const blk=moveBlock(to)||(S.journey?'Cả nhà đang trên đường.':'')||(!same&&w_closed(to)?`Đường vào ${P0.n} đang có giặc, không thể đến.`:'')||(!same?crossWhy(to):'');
  const maxT=({lang:1,bien:1})[P0.k]!=null?({lang:1,bien:1})[P0.k]:2;
  const tiers=stW?(tW<=maxT||stW.t>=1?[tW]:[]):[0,1,2].filter(t=>t<=maxT&&(!same||t!==S.loc.t));
  const opts=tiers.map(t=>{const info=moveCost({p:to},t);const rt=same?null:moveRoute(to);const cr=!same&&PROV[to].nat!==PROV[S.loc.p].nat;return {l:`${same?'Dọn lên':'Đến ở'} ${TIERN63[t]}`,s:`${rt?rt.dam+' dặm, '+Math.max(1,Math.ceil(rt.thang))+' tháng đường · ':''}Tốn khoảng ${money(Math.round(info.cost*(cr?1.5:1)))}${cr?' · giấy thông hành '+money(permitFee()):''}`,c:()=>S.money>=info.cost&&!blk,f:x=>{S.mvV=stW?{p:to,t,v:stW.n}:null;const kq=startMove(to,t,false);return kq||`Cả nhà dọn về ${esc(locName())}.`}}});
  opts.push({l:'Thôi, ở lại',f:()=>''});
  choicePopup(hd,'Dời nhà',stW?`Dời nhà tới ${stW.n}`:same?`Đổi nơi ở trong ${P0.n}`:`Dời nhà tới ${P0.n}`,same?`Dọn sang chỗ khác trong tỉnh. Quan hệ cũ vẫn còn, ruộng đất và cơ sở làm ăn giữ nguyên.`:
    `Dời cả nhà tới ${esc(P0.n)}, thuộc ${esc(NAT[P0.nat].n)}. Phải bán ruộng ở nơi cũ; cơ sở làm ăn được dời theo, chịu thêm một khoản phí di chuyển, mất bớt quan hệ và danh vọng cũ, ngoài ra đường xa còn có thể gặp chuyện. ${NAT[P0.nat].n===NAT[homeNat()].n?'':`Nơi đó thuộc ${esc(NAT[P0.nat].n)}.`}${blk?' <b class="down">'+esc(blk)+'</b>':''}`,opts)}
/* ---------- chạy nạn ---------- */
function fleeTargets(){const W=S.w,here=S.loc.p;const dis=p=>W.dis.some(d=>d.provs.includes(p)&&S.t>=d.since-1&&S.t<d.until);const fr=w_front();
  return Object.keys(PROV).filter(p=>p!==here&&!w_closed(p)&&!dis(p)&&!fr[p]&&(W.dmg[p]||0)<10).sort((a,b)=>w_mo(here,a)-w_mo(here,b)||a.localeCompare(b)).slice(0,4)}
function fleePopup(why){
  const hd=head();if(!hd)return;const blk=moveBlock();
  if(blk){choicePopup(hd,'Chạy nạn','Không thể bỏ đi',esc(blk),[{l:'Đành ở lại',f:()=>''}]);return}
  const L=fleeTargets();
  const opts=L.map(p=>{const P0=PROV[p];const info=moveCost({p},0);return {l:`Chạy về ${P0.n}`,s:`${NAT[P0.nat].n} · ${REGIONS[P0.r].n} · ${info.mo} tháng đường · tốn khoảng ${money(Math.round(info.cost*0.4))}`,
    f:x=>startMove(p,P0.k==='lang'?0:1,true)||`Cả nhà dắt díu nhau về ${esc(locName())}.`}});
  opts.push({l:'Thôi, ở lại',f:()=>''});
  choicePopup(hd,'Chạy nạn','Chạy nạn tới đâu',`${why||'Không thể ở lại.'} Bỏ ruộng, bỏ cơ sở làm ăn lại, mất phần lớn tài sản mang theo được, nhưng giữ được mạng người. Những nơi dưới đây tạm yên ổn.`,opts)}
function w_bind(app){
  if(window.BN_WMAP)window.BN_WMAP.bind(app,p=>{mapProv=p;render()},{doi:(p,id)=>movePopup(p,id),front:()=>w_front(),dis:()=>{const W=S.w;return W.dis.filter(d=>S.t>=d.since-1&&S.t<d.until).map(d=>({provs:d.provs,sev:d.sev,n:(DIS[d.k]||{}).n||'thiên tai',sap:S.t<d.since}))},chi:()=>Object.keys(S.hh).filter(id=>id!==mainHH()&&S.hh[id]&&alive().some(x=>x.hh===id&&inClan(x))).map(id=>({id,p:S.hh[id].p,n:S.hh[id].n||S.hh[id].name||'Chi họ',so:alive().filter(x=>x.hh===id&&inClan(x)).length})),thang:()=>month()}); /* d.1.5.94: bản đồ thế giới mới (world-map.js) */
  app.querySelectorAll('[data-prov]').forEach(b=>{const go=()=>{mapProv=b.dataset.prov;render()};b.onclick=go;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}});
  app.querySelectorAll('[data-w633]').forEach(b=>b.onclick=()=>{const t=b.dataset.w633;const k=t.slice(0,t.indexOf(':')),v=t.slice(t.indexOf(':')+1);if(k==='gift')h_gift(v);else if(k==='letter')h_letter(v)});
  app.querySelectorAll('[data-w63]').forEach(b=>b.onclick=()=>{const [k,v]=b.dataset.w63.split(':');
    if(k==='move')movePopup(v);else if(k==='trade'){preRoute63=v;tradePopup()}else if(k==='gift')w_gift(v);else if(k==='peace')w_peace(v);else if(k==='wed')w_wed(v)})}

/* ================= v6.3.2 · chức danh · đặc tính khởi đầu · mai mối theo địa vị ================= */

/* ---------- chức danh: chỉ số đủ cao mới có tư cách, nhưng phải được công nhận bằng sự kiện hoặc kỳ ngộ ---------- */
const ctRank=(c,k)=>(c.ct&&c.ct[k]!=null)?c.ct[k]:-1;
/* chỉ số dùng để xét tư cách: sức khỏe lấy theo mức tối đa, không để một trận ốm làm mất tư cách */
const ctStat=(c,k)=>k==='suc'?Math.min(c.cap.suc,c.suc+12):c[k];
function ctRaw(...a){return ENGX.fn.ctRaw(...a)}
/* các chức danh đã đủ chỉ số mà chưa được công nhận */
function ctPending(...a){return ENGX.fn.ctPending(...a)}
function ctNote(...a){return ENGX.fn.ctNote(...a)}
function confer(c,k,i,quiet){ /* d.1.5.116 (Tin 70): quiet khi lời kết quả của sự kiện đã ghi danh hiệu, khỏi trùng dòng nhật ký */
  c.ct=c.ct||{};c.ttl=c.ttl||{};
  if(i<=ctRank(c,k))return '';
  const name=STITLE[k][i][1];
  for(let j=0;j<STITLE[k].length;j++)removeTrait(c,'ct_'+k+'_'+j);
  addTrait(c,'ct_'+k+'_'+i);
  c.ct[k]=i;c.ttl[k]=Math.max(c.ttl[k]==null?-1:c.ttl[k],i);
  const f=Math.round(6+i*5);c.fame+=f;cf(f*0.35,'Người nhà được công nhận danh hiệu');
  S.hung=clamp(S.hung+Math.min(6,1+i*0.6),0,100);
  achieve(c,`được công nhận ${SN[k].toLowerCase()} ${name}`);
  if(!quiet)log(`${nameOf(c)} được người đời công nhận là "${name}".`,'gd');
  const T=TRAITS['ct_'+k+'_'+i];
  return ` Từ nay người đời gọi là <b>${esc(name)}</b>. <span class="muted">${esc(String(T.d).replace(/\.\s*$/,''))}.</span>`}
const CT_P=[0.04,0.03,0.022,0.017,0.012,0.008,0.006,0.0045,0.0035];
let CTEV=null;
function ctEvents(k,i){if(!CTEV){CTEV={};EVENTS.forEach(e=>{if(e.ct){const key=e.ct[0]+e.ct[1];(CTEV[key]=CTEV[key]||[]).push(e)}})}return CTEV[k+i]||[]}
function ctTick(...a){return ENGX.fn.ctTick(...a)}
const ctChips=c=>{let h='';for(const [k] of STATS){const i=ctRank(c,k);if(i>=0)h+=`<button class="chip gold" data-info="tr:ct_${k}_${i}">${esc(STITLE[k][i][1])}</button>`}return h};
/* nạp save cũ: ai đang mang danh hiệu theo chỉ số thì giữ nguyên, kèm năng lực */
function ctGrand(st){const real=S;S=st;try{st.people.forEach(c=>{if(c.ct)return;c.ct={};c.ttl=c.ttl||{};
  for(const [k] of STATS){let i=-1;STITLE[k].forEach(([n],j)=>{if(c[k]>=n)i=j});
    if(i>=0){c.ct[k]=i;c.ttl[k]=Math.max(c.ttl[k]==null?-1:c.ttl[k],i);if(c.dead==null)addTrait(c,'ct_'+k+'_'+i)}}})}finally{S=real}}

/* ---------- đặc tính tăng tốc: sinh ra đã hơn người ---------- */
/* grow/growAll/capUp dương nghĩa là có năng khiếu ở chỉ số ấy: gen cao hơn, chỉ số khởi đầu cao hơn; âm thì thấp hơn */
function innateMap(c){
  const out={};const add=(k,min,plus,al)=>{const o=out[k]=out[k]||{min:0,plus:0,al:0};o.min=Math.max(o.min,min);o.plus+=plus;o.al=Math.max(o.al,al)};
  traitsOf(c).forEach(t=>{const T=TRAITS[t];if(!T||T.ct)return;
    if(T.grow)for(const k in T.grow){const v=T.grow[k];if(v>0)add(k,36+Math.round(v*70),Math.round(v*12),60+Math.round(v*75));else add(k,0,Math.round(v*22),0)}
    if(T.growAll>0)['tri','vo','mi','eq'].forEach(k=>add(k,36+Math.round(T.growAll*40),Math.round(T.growAll*10),60+Math.round(T.growAll*45)));
    if(T.growAll<0)['tri','vo','mi','eq'].forEach(k=>add(k,0,Math.round(T.growAll*12),0));
    if(T.capUp)for(const k in T.capUp)if(k!=='suc'&&!(T.grow&&T.grow[k]))add(k,38+Math.round(T.capUp[k]*1.5),Math.round(T.capUp[k]*0.25),60+Math.round(T.capUp[k]*1.4))
    if(T.look)add('mi',80,0,86)});
  if(traitsOf(c).includes('omyeu'))add('suc',0,-10,0);
  return out}
function innateGenes(c){const m=innateMap(c);if(!c.gn)return;for(const k in m){const o=m[k];if(!o.al||!c.gn[k])continue;
  const [a,b]=c.gn[k];const hi=Math.max(a,b,o.al),lo=Math.max(Math.min(a,b),o.al-25);c.gn[k]=[hi,lo]}}
function innateStats(c,stats,young){const m=innateMap(c);
  for(const k in m){const o=m[k];const b=stats[k];if(b==null)continue;
    if(k==='suc'){stats[k]=clamp(b+o.plus,30,100);continue}
    stats[k]=young?clamp(b+Math.round((o.min-40)*0.12)+Math.round(o.plus*0.4),1,30):clamp(Math.max(b,o.min)+o.plus+(o.min?R(0,3):0),5,96)}}
function innate(c,young){innateGenes(c);innateStats(c,c,young);c.cap.suc=Math.max(c.cap.suc,c.suc)}

/* ---------- v6.3.4: tiềm năng = chỉ số tự nhiên đạt tới năm 18 tuổi ----------
   Không học, không rèn gì thêm thì đến 18 tuổi nhân vật cũng đạt chừng ấy; học hành rèn luyện cộng thêm vào.
   Tiềm năng cao thì trẻ tự lớn nhanh hơn, và rèn luyện cũng nhanh hơn (gen). Tướng mạo bẩm sinh (khuynh thành) có ngay từ nhỏ. */
const NATK=['tri','vo','mi','eq'];
function ensureNat(c,adult){
  if(c.nat0||!c.gn)return;
  const m=innateMap(c);const a=age(c);const isAdult=adult!=null?adult:a>=18;c.nat0={};
  if(isAdult){NATK.forEach(k=>{const o=m[k];c.nat0[k]=clamp(Math.round(c[k]-(o?o.plus:0)),5,95)});return}
  const nb={};
  NATK.forEach(k=>{c.nat0[k]=clamp(Math.round(pot(c,k)*R(62,92)/100),5,95);nb[k]=Math.min(c[k],clamp(Math.round(pot(c,k)*0.12)+3,1,30))});
  c.nb=nb;
  /* tướng mạo bẩm sinh: mới sinh đã đẹp hơn người, chứ không đợi lớn */
  if(traitsOf(c).some(t=>TRAITS[t]&&TRAITS[t].look)){const t=natOf(c,'mi');nb.mi=Math.max(nb.mi,Math.round(t*0.6));c.mi=Math.max(c.mi,nb.mi)}
  if(a>0)catchUpYoung(c)}
/* trẻ đã bị thiếu tăng trưởng tự nhiên so với đường tự nhiên của tuổi mình thì bù một lần */
function catchUpYoung(c){
  if(!c.nat0||!c.nb)return;const a=Math.min(18,age(c));if(a<=0)return;
  NATK.forEach(k=>{const t=natOf(c,k),b=Math.min(c.nb[k],t);if(c.nb[k]>t)c.nb[k]=t;const fl=Math.round(b+(t-b)*a/18);if(c[k]<fl)c[k]=Math.min(fl,Math.max(capOf(c,k),c.cap[k]||0))})}
function natAll(c){ensureNat(c);const m=innateMap(c);const o={};NATK.forEach(k=>{const i=m[k];o[k]=clamp(i?Math.max(c.nat0[k],i.min)+i.plus:c.nat0[k],5,96)});return o}
function natOf(c,k){if(!c.nat0)ensureNat(c);if(!c.nat0)return Math.round(pot(c,k)*0.62);const i=innateMap(c)[k];const b=c.nat0[k];return clamp(i?Math.max(b,i.min)+i.plus:b,5,96)}
/* mỗi tháng, trẻ dưới 18 lớn dần về chỉ số tự nhiên */
function natGrowth(c,a){
  if(a<1||a>=18||!c.nat0||!c.nb)return;const N=natAll(c);
  /* v6.4.1.5.1: lớn tự nhiên chỉ kéo người đang thấp hơn đường tự nhiên của tuổi mình lên; đã học vượt thì không cộng chồng thêm */
  NATK.forEach(k=>{const d=(N[k]-c.nb[k])/216;if(d<=0)return;const tgt=c.nb[k]+(N[k]-c.nb[k])*Math.min(18,a+1/12)/18;if(c[k]<tgt)addStat(c,k,Math.min(d*1.5,tgt-c[k]))})}

/* ---------- địa vị của người đi tìm mối, và những người xứng với địa vị ấy ---------- */
function standOf(c){
  let s=tierIdx()*1.1+(c.tuoc||0)*0.9+(c.degree||0)*0.7+clamp((c.fame||0)/180,0,1.5)+clamp(S.fame/1500,0,1.2)+tsum(c,'match');
  if(c.job==='quan')s+=0.3*c.lv;else if(c.job==='quan_ngu')s+=0.25*c.lv;else if(c.job==='chu')s+=0.3*c.lv;else if(['y','su','nghe','tieu'].includes(c.job))s+=0.15*c.lv;
  const sp=spouseOf(c);if(sp&&(sp.tuoc||0))s+=0.4*sp.tuoc;
  return clamp(s,0,10)}
const MJOB_M=[['nong','nong','nong','khuanvac','tieuphu','ngu','chan','hau','hangrong'],['nong','nong','tho','tieunhi','tieuphu','chan','hangrong','tieu'],
  ['tho','tieunhi','tieu','y','su','nghe','tho'],['tho','tieu','y','su','nghe','diaky','thulai'],['y','su','tieu','nghe','thulai','diaky','tho'],
  ['y','su','nghe','thulai','tieu','diaky'],['y','su','nghe','thulai','nguy','diaky']];
const MJOB_F=[['nong','det','hangrong','hau','noi','bep','chan'],['det','noi','nong','tieunhi','bep','mo','noi'],['noi','det','nghe','mo','bep','tieunhi'],
  ['noi','nghe','y','det','mo','su'],['noi','nghe','y','det','mo','su','diaky'],['noi','nghe','y','det','su','diaky','mo'],['noi','nghe','y','su','diaky','det','mo']];
const MTAL={tri:['thongminh','vankhuc','muusi'],vo:['khoemanh','thanluc','satinh'],mi:['duyendang','phongnha','khuynhthanh'],eq:['thaunhan','tamtinh','lacquan'],suc:['khoemanh']};
/* v6.3.5: nghề phải hợp chỉ số. Nghề nặng nhọc cần võ lực và sức khỏe, nghề trí óc cần trí tuệ... */
const PHYS_ST=['vo','suc'];
function statFit(p,id){const J=JOBS[id];if(!J)return 0;
  let v=p[J.st||'eq'];if(v==null)v=40;
  if(PHYS_ST.includes(J.st)){const body=(p.vo*0.5+Math.min(p.suc,100)*0.5);v=Math.min(v,body+8)}
  if(p.g==='nữ'&&['khuanvac','tieu','nhadich','tieuphu','ngu','tho'].includes(id))v-=10;
  return v}
const jobOk=(p,id)=>['none','noi','huu'].includes(id)||statFit(p,id)>=40;
function fitPick(p,list){const pool=list.filter(id=>JOBS[id]);if(!pool.length)return 'nong';
  const w=pool.map(id=>Math.exp((statFit(p,id)-50)/9));const tot=w.reduce((a,b)=>a+b,0);let r=Math.random()*tot;
  for(let i=0;i<pool.length;i++){r-=w[i];if(r<=0)return pool[i]}return pool[0]}
function mjobFor(g,grade,p){const L=(g==='nam'?MJOB_M:MJOB_F)[clamp(grade,0,6)];return p?fitPick(p,L):pick(L)}
/* bậc nghề hợp với địa vị; dừng trước bậc đòi cơ duyên riêng hay học vị */
function npcLv(...a){return ENGX.fn.npcLv(...a)}
/* đặt nghề cho người chưa vào nhà: chỉ số và thông thạo đủ để xứng với bậc nghề */
function setNpcJob(p,id,st,fixLv){
  const J=JOBS[id];p.job=id;p.lv=0;p.m=0;
  if(J.req)for(const k in J.req)if(p[k]<J.req[k])p[k]=J.req[k]+R(0,6);
  const want=fixLv!=null?Math.min(fixLv,J.lv.length-1):npcLv(id,st,true);
  if(want>0){
    for(let l=1;l<=want;l++){const r=J.lv[l].req||{};for(const k in r){if(k==='m'||k==='flag'||k==='degree')continue;if(k==='fame')p.fame=Math.max(p.fame,r.fame);else if(p[k]<r[k])p[k]=r[k]+R(0,5)}}
    p.lv=want;p.m=(J.lv[want].req.m||0)+R(0,10)}
  else p.m=R(0,30);
  p.mms=p.mms||{};p.mms[id]=[20,40,60,80,100,120].filter(t=>t<=p.m)}
function mkMatch(...a){return ENGX.fn.mkMatch(...a)}
const famLine=p=>p.famT>0?`con nhà ${TIERS[p.famT][0].toLowerCase()}`:'nhà bình dân';
/* d9.7: opts (dùng cho lính về phép, chủ dự án 23/11 "làm như hộp Mối"): free (miễn phí bà mối, vẫn trả sính lễ), noOut (không hiện nút gả), pt (người trong lòng, hiện làm ứng viên đầu), after(vợ hoặc chồng mới) trả chuỗi HTML hiện sau khi chọn, eyebrow, title. */
/* 7.0.0-d.1.5.17 (chủ dự án 24 và 25/11): bà mối chỉ đưa những mối CÓ THỂ cưới (đủ gia thế, danh vọng, sính lễ); một người mỗi lần (tối đa ba người một lần trả công), thẻ chân dung người ấy nằm cạnh thẻ mình, BẤM THẺ để xem chỉ số và đặc điểm trong popup (hộp không liệt kê chỉ số); "Làm quen, tìm hiểu thêm" chỉ bấm một lần: thành thì cưới, không thành thì thôi (mối ấy mất, trừ chút tâm trạng); hoặc cưới luôn (tình cảm thấp vì do mai mối); hoặc bỏ đi tìm mối khác. Làm quen và cưới luôn đều có hộp KẾT QUẢ với dòng cộng trừ (tiền làm quen, sính lễ, tâm trạng, tình cảm vợ chồng). Không có mối hợp thì không mất công bà mối. */
function matchmaker(c,opts){
  opts=opts||{};
  if(married(c))return;
  const fee=opts.free?0:mm(1.5);if(S.money<fee)return;
  const st=standOf(c);
  const outOk=!opts.noOut&&c.g==='nữ'&&!isHead(c)&&!c.inLaw&&!married(c);
  const mh=window.BNHELP?BNHELP.find('match',{who:c}):null,mf=window.BNHELP?BNHELP.foe('match',{who:c}):null; /* d.1.5.44 */
  const mkCand=up=>{const p=mkMatch(c,{up,g:c.g==='nam'?'nữ':'nam'});ensurePersona(p);
    const q=(p.tri+p.vo+p.mi+p.eq)/4;
    p.needT=clamp(p.famT+(up>0.5?1:0),0,6);p.needF=Math.max(0,Math.round((q-48)*3+p.famT*6));
    p.fee=Math.round(mm(q/5+p.famT*0.5)*(1-Math.min(c.mi,100)/250)*(clanLv()>=3?0.6:1)*(mh?1-0.1*mh.lv:1)*(mf?1.1:1));if(mh)['tri','vo','mi','eq'].forEach(k=>{p[k]=Math.round(p[k]+3*mh.lv)});
    return p};
  /* chỉ giữ mối cưới được: đủ gia thế, danh vọng, đủ tiền sính lễ (sau khi trả bà mối), hoặc gả được nếu là con gái */
  const elig=p=>(tierIdx()>=p.needT&&(c.fame+S.fame*0.2)>=p.needF&&S.money-fee>=p.fee)||(outOk&&tierIdx()+1>=p.needT);
  const list=[];
  if(opts.pt&&c.g!=='nữ'){const pt=opts.pt;const p=mkMatch(c,{hh:c.hh});p.surname=pt.sur;p.given=pt.given;p.g=pt.g;p.tri=pt.tri;p.mi=pt.mi;p.eq=pt.eq;p.famT=pt.tier;p._pt=pt;ensurePersona(p);p.needT=0;p.needF=0;p.fee=mm(1);if(elig(p))list.push(p)}
  const toiDa=opts.max||3;if(list.length>toiDa)list.length=toiDa;
  for(let k=0;k<16&&list.length<toiDa;k++){const p=mkCand([-0.9,0,0.9,-1.4,0.4][k%5]+(opts.boost||0));if(elig(p))list.push(p)}
  if(!list.length){infoPopup(c,opts.eyebrow2||'Hôn sự','Chưa có mối hợp',`Bà mối đi hỏi một vòng nhưng chưa có mối nào hợp với nhà mình lúc này. Chưa mất công bà mối.`);return}
  S.money-=fee;
  if(mh)BNHELP.use(mh,'match',`nói giúp với bà mối cho ${c.given}`);
  Object.keys(CAND).forEach(k=>delete CAND[k]);list.forEach(p=>{p._cand=1;CAND[p.id]=p});
  let idx=0,msg='',failLines='';const gone=list.map(()=>false);
  const ok=p=>tierIdx()>=p.needT&&(c.fame+S.fame*0.2)>=p.needF&&S.money>=p.fee;
  const knowCost=()=>mm(0.4);
  const fxl=a=>`<span class="fx">${a.map(([k,t])=>`<span class="${k}">${t}</span>`).join('')}</span>`;
  /* hộp kết quả (cùng khuôn kết quả sự kiện): lời kể + dòng cộng trừ + nút Tiếp tục */
  function resultBox(p,title,text,lines,after){
    openModal(`${hdrEv(c,p)}<span class="eyebrow">${opts.eyebrow||('Bà mối · đã trả '+money(fee))}${mh?` · ${esc(mh.name)} nói giúp`:''}</span><h2>${title}</h2>
     <div class="result"><p>${text}</p>${fxl(lines)}</div>
     <div class="choices"><button class="btn primary" data-ok>Tiếp tục</button></div>`,false,'mm');
    M.querySelector('[data-ok]').onclick=()=>{closeModal();after()}}
  /* cưới: trả sính lễ, lập vợ chồng, đặt tình cảm, rồi hiện kết quả */
  function finish(p,mode,pre){let sp=null;const lines=(pre||[]).slice();
    if(!married(c)){S.money-=p.fee;lines.push(['down',`Sính lễ −${money(p.fee)}`]);
      if(p._pt){romMarry(c,p._pt);sp=spouseOf(c)}
      else{sp=mkSpouse(c,false,p);if(sp){
        if(mode==='good')c.love=sp.love=clamp(Math.round(52+R(60,80)*0.42+(compat(c,sp)||0)*0.6),50,92);
        else c.love=sp.love=clamp(Math.round((c.love||30)*0.7),5,42)}}}
    const lv=sp&&sp.love!=null?Math.round(sp.love):null;const n=esc(p.given);
    if(lv!=null)lines.push([lv>=60?'up':'',`Tình cảm vợ chồng ${lv}`]);
    const text=p._pt?`${n}, người trong lòng, về làm ${p.g==='nữ'?'vợ':'chồng'} của ${esc(c.given)}. Hai nhà định ngày cưới.`
      :mode==='good'?`${n} nhận lời sau buổi gặp. Hai nhà định ngày cưới, hai người đã có tình cảm từ trước.`
      :`Hai nhà nhờ bà mối định hôn sự luôn. Hai người chưa quen nhau nhiều nên tình cảm còn nhạt, phải từ từ vun đắp.`;
    const go=()=>{if(opts.after){let h='';try{h=opts.after(sp)||''}catch(e){}infoPopup(c,opts.eyebrow2||'Hôn sự',opts.title2||'Đã chọn người',h)}};
    if(mode==='good'&&!p._pt){closeModal();go();return}
    resultBox(p,p._pt?'Hôn sự thành':'Hôn sự do mai mối',text,lines,go)}
  /* làm quen thành: hợp ý nhau, người chơi đồng ý rồi mới cưới */
  function agreeBox(p,pre){const n=esc(p.given);
    openModal(`${hdrEv(c,p)}<span class="eyebrow">${opts.eyebrow||('Bà mối · đã trả '+money(fee))}${mh?` · ${esc(mh.name)} nói giúp`:''}</span><h2>Hợp ý nhau</h2>
     <div class="result"><p>${n} và ${esc(c.given)} trò chuyện rất hợp, người nào cũng ưng ý người kia. Hai nhà đã có ý, chỉ chờ mình gật đầu là định ngày cưới.</p>${fxl(pre.concat([['up','Hai người hợp ý nhau']]))}</div>
     <div class="choices"><button class="btn primary" data-yes><strong>Đồng ý, định ngày cưới</strong><small>Sính lễ ${money(p.fee)}</small></button><button class="btn ghost" data-no>Chưa vội, để dịp khác</button></div>`,false,'mm');
    M.querySelector('[data-yes]').onclick=()=>finish(p,'good');
    M.querySelector('[data-no]').onclick=()=>{closeModal();if(opts.after&&opts.none){let h='';try{h=opts.none()||''}catch(e){}infoPopup(c,opts.eyebrow2||'Hôn sự','Chưa vội',h)}}}
  /* làm quen một lần: thành thì cưới (tình cảm tốt), không thành thì thôi và trừ chút tâm trạng */
  function know(p){const cost=knowCost();if(S.money<cost||!ok(p))return;S.money-=cost;
    const cl=['down',`Công quỹ −${money(cost)}`];
    const cp=compat(c,p)||0;const pr=clamp(0.34+cp*0.022+(c.eq-50)/220+(c.mi-50)/260,0.15,0.85);
    if(chance(pr)){agreeBox(p,[cl]);return}
    const dt=R(2,5);addStat(c,'tam',-dt);gone[idx]=true;
    msg=`${esc(p.given)} gặp mình một buổi rồi nhẹ nhàng từ chối, chưa có ý. Mối này không thành, mình buồn mất mấy hôm.`;
    failLines=fxl([cl,['down',`Tâm trạng −${dt}`]]);render()}
  function render(){
    const p=list[idx],can=ok(p),cost=knowCost();
    const lastOne=idx>=list.length-1;
    const canOut=outOk&&tierIdx()+1>=p.needT;
    const btn=(a,label,small)=>`<button class="btn" ${a}><strong>${label}</strong>${small?`<small>${small}</small>`:''}</button>`;
    const bind=()=>{const q=s=>M.querySelector(s);
      if(q('[data-wed]'))q('[data-wed]').onclick=()=>finish(p,'good');
      if(q('[data-now]'))q('[data-now]').onclick=()=>finish(p,'now');
      if(q('[data-know]'))q('[data-know]').onclick=()=>know(p);
      if(q('[data-next]'))q('[data-next]').onclick=()=>{idx++;msg='';failLines='';render()};
      if(q('[data-o]'))q('[data-o]').onclick=()=>{marryOut(c,p);closeModal()};
      q('[data-x]').onclick=()=>{closeModal();if(opts.after&&opts.none){let h='';try{h=opts.none()||''}catch(e){}infoPopup(c,opts.eyebrow2||'Hôn sự','Chưa ưng ai',h)}}};
    if(gone[idx]){
      openModal(`${hdrEv(c,p)}<span class="eyebrow">${opts.eyebrow||('Bà mối · đã trả '+money(fee))}${mh?` · ${esc(mh.name)} nói giúp`:''}</span><h2>Mối không thành</h2>
       <div class="result"><p>${msg}</p>${failLines}</div>
       <div class="choices">${!lastOne?btn('data-next','Nghe bà mối nói mối khác',''):''}<button class="btn ghost" data-x>Thôi, chưa ưng ai</button></div>`,false,'mm');
      bind();return}
    openModal(`${hdrEv(c,p)}<span class="eyebrow">${opts.eyebrow||('Bà mối · đã trả '+money(fee))}${mh?` · ${esc(mh.name)} nói giúp`:''}</span><h2>${opts.title||'Mối lương duyên'} ${idx+1}/${list.length}</h2>
     <div class="mmbody"><p>${st>=7?'Nhà mình danh giá nên bà mối đem đến mối cao.':st>=4?'Nhà mình có tiếng nên mối khá hơn người thường.':'Nhà mình bình dân nên mối vừa sức.'} Bà mối nói về <b>${esc(nameOf(p))}</b>: ${age(p)} tuổi, ${esc(jobName(p).toLowerCase())}, ${famLine(p)}${p._pt?', người trong lòng của mình':''}.</p>
     <p class="muted">Bấm vào thẻ ở trên để xem thêm về ${p.g==='nữ'?'cô ấy':'anh ấy'}. Sính lễ ${money(p.fee)}. Hiện có ${money(S.money)}.</p></div>
     <div class="choices">
      ${p._pt&&can?btn('data-wed','Mở lễ cưới: người trong lòng',`Sính lễ ${money(p.fee)}`):''}
      ${!p._pt&&can&&S.money>=cost?btn('data-know','Làm quen, tìm hiểu thêm',money(cost)):''}
      ${!p._pt&&can?btn('data-now','Cưới luôn',`Sính lễ ${money(p.fee)}`):''}
      ${!lastOne?btn('data-next','Bỏ, tìm mối khác',''):''}
      ${canOut?btn('data-o',`Gả ${esc(c.given)} về nhà họ ${esc(p.surname)}`,`nhận lại khoảng ${money(Math.round(p.fee*0.6))} sính lễ`):''}
      <button class="btn ghost" data-x>Chưa ưng ai</button></div>`,false,'mm');
    bind()}
  render();
}

/* ================= v6.3.3 · nhân viên là người thật · bảng sản nghiệp gọn ================= */

/* ---------- nhân viên: có tuổi, sức khỏe, lòng trung thành; có thể ốm, nghỉ hưu, bỏ việc, chết ---------- */
const stAge=st=>Math.floor((S.t-(st.born!=null?st.born:S.t-12*30))/12);
function staffInit(...a){return ENGX.fn.staffInit(...a)}
function staffFix(...a){return ENGX.fn.staffFix(...a)}
/* sức làm việc theo tình trạng: ốm thì kém xa, già hoặc còn quá trẻ thì kém hơn, người được cho làm nhẹ chỉ còn một nửa */
const ageEff=a=>a>=70?0.6:a>=65?0.75:a>=60?0.85:a>=55?0.93:a>=50?0.97:1; /* v6.5.4: năng suất giảm dần theo tuổi */
function staffVigor(...a){return ENGX.fn.staffVigor(...a)}
const stHealthTxt=st=>st.sick>0?`đang ốm, còn ${st.sick} tháng`:st.hp>=75?'khỏe mạnh':st.hp>=50?'sức bình thường':st.hp>=30?'yếu, hay đau':'rất yếu';
/* nghề nặng, dễ tai nạn: xác suất mỗi tháng gặp nạn */
const STACC={phu:.0016,thuyenphu:.0022,tieusu:.0024,vosu:.0012,tho:.0011,thoca:.0009,chantrau:.0012,laibuon:.0012,bep:.0006,dao:.0004};
function stfHazard(...a){return ENGX.fn.stfHazard(...a)} /* xác suất chết vì tuổi, mỗi năm */
function stfActor(...a){return ENGX.fn.stfActor(...a)}
/* v6.4.1.2: ốm, nghỉ hưu, bỏ việc, qua đời của người làm thường chỉ ghi nhật ký; chỉ quản lý, thợ cả, thầy giáo, võ sư mới hiện hộp */
const STF_KEY=['quanly','thoca','thay','vosu'];
function stfEvent(...a){return ENGX.fn.stfEvent(...a)}
function stfRemove(...a){return ENGX.fn.stfRemove(...a)}
function stfSnap(...a){return ENGX.fn.stfSnap(...a)}
function staffDie(...a){return ENGX.fn.staffDie(...a)}
function staffTick(...a){return ENGX.fn.staffTick(...a)}
function stfRecruitKin(...a){return ENGX.fn.stfRecruitKin(...a)}

/* ---------- chỗ trống ---------- */
function bizStaffInfo(...a){return ENGX.fn.bizStaffInfo(...a)}
const bizVacant=()=>S&&S.biz?S.biz.reduce((n,b)=>n+bizStaffInfo(b).empty.length,0):0;

/* ---------- bảng sản nghiệp gọn ---------- */
function pageKinhdoanh(...a){return ENGX.fn.pageKinhdoanh(...a)}
function bizDetail(...a){return ENGX.fn.bizDetail(...a)}

/* người đã nghỉ mà nhà chủ giữ lại: lập lại hồ sơ (dùng cho cả "ở lại làm nhẹ" và "tăng lương giữ chân") */
function stfRehire(...a){return ENGX.fn.stfRehire(...a)}

/* ================= v6.3.3 · BỐN NHÀ THẾ GIA ================= */
/* Bốn dòng họ có tên, sống ở bốn vùng, đứng đầu bốn việc: võ (biên ải), văn (triều đình), thuốc (Dược Cốc), thủy quân (cảng) */
const HOUSE_DEF=[
  {id:'nguyen',sur:'Nguyễn',given:'Hoàng Long Vũ',age:52,tr:'chính trực',p:'nhan_mon',kind:'vo',tier:6,fame:300,wealth:78,title:'Trấn Bắc đại đô đốc',seat:'ải Nhạn Môn',job:'quan võ',
    kids:[['Hoàng Nam','nam',26],['Lam Anh','nữ',19],['Bảo Vũ','nam',12]]},
  {id:'vu',sur:'Vũ',given:'Quang Tuấn',age:58,tr:'khéo léo',p:'thien_kinh',kind:'quan',tier:6,fame:320,wealth:85,title:'Thượng thư bộ Lại',seat:'kinh thành Thiên Kinh',job:'quan văn',
    kids:[['Minh Triết','nam',31],['Thanh Vân','nữ',22],['Quang Huy','nam',15]]},
  {id:'duong',sur:'Dương',given:'Văn Phương',age:61,tr:'nhân hậu',p:'duoc_coc',kind:'thuoc',tier:5,fame:235,wealth:66,title:'Y gia đệ nhất Dược Cốc',seat:'Dược Cốc',job:'thầy thuốc',
    kids:[['Tuệ Lâm','nữ',27],['Văn Thảo','nam',20],['Bích Hạnh','nữ',14]]},
  {id:'kieu',sur:'Kiều',given:'Quang Duy',age:46,tr:'phóng khoáng',p:'bach_sa',kind:'vo',tier:5,fame:215,wealth:70,title:'Chủ đội thuyền Bạch Sa',seat:'cảng Bạch Sa',job:'thủy thương, thuyền chiến',
    kids:[['Hải Yến','nữ',21],['Quang Hải','nam',17]]}];
const HOUSE_TIER={4:'Danh gia',5:'Thế gia',6:'Danh môn vọng tộc'};
const hdef=id=>HOUSE_DEF.find(d=>d.id===id);
function houseEnsure(...a){return ENGX.fn.houseEnsure(...a)}
const house=id=>S.w&&S.w.houses?S.w.houses[id]:null;
const houseName=id=>{const d=hdef(id),h=house(id);return `${d.sur} ${h?h.head.given:d.given}`};
/* d.1.5.82 (luật 0.20, chủ dự án 3/12: kết quả phải xảy ra thật, không lời suông, không hệ quả giấu): sổ các dòng đã hiện cho từng người trong một lựa chọn; sau khi lựa chọn chạy xong, phần thay đổi thật chưa hiện sẽ được thêm thành dòng */
let RECON=null;
let RELTR=null; /* 7.0.0-d.1.5.4 (luật R3 áp tự động): mọi đổi quan hệ với họ khác trong một lựa chọn được gom và hiện thành dòng "Quan hệ với …" nếu kết quả chưa có */
function houseRel(...a){return ENGX.fn.houseRel(...a)}
const houseAlly=(id,n)=>{const h=house(id);return !!h&&h.rel>=(n||50)};
const houseRelTxt=r=>r>=70?'tri kỷ':r>=50?'đồng minh':r>=25?'mến':r>-15?'xa lạ':r>-45?'bất hòa':'thù oán';
const houseKid=(id,pred)=>{const h=house(id);return h?h.kids.find(pred):null};
function houseYear(...a){return ENGX.fn.houseYear(...a)}
/* ---------- v6.3.5: chỉ những nhà ở ngay nơi mình sống ("tại") hoặc ở gần (trong hai tháng đường) mới có chuyện với nhà mình ---------- */
const NEAR_MO=2;
const JOB_DH={ngu:['song','bien','ho','dam'],tieuphu:['rung','nui'],thosan:['rung','nui','thao','tuyet'],laido:['song','ho','bien','dam']};
function houseRefs(...a){return ENGX.fn.houseRefs(...a)}
/* hồ sơ chung của một nhà (bốn thế gia lớn hay danh gia địa phương) cho các sự kiện dùng chung */
function hinfo(r){
  if(!r)return null;
  if(r.t==='H'){const d=hdef(r.id),h=house(r.id);if(!d||!h)return null;
    return {t:'H',id:r.id,p:d.p,name:`${d.sur} Gia`,sur:d.sur,kind:d.kind,job:d.job,tier:d.tier,seat:d.seat,title:d.title,tr:h.head.tr,headN:houseName(r.id),rel:h.rel,fame:h.fame,wealth:h.wealth,kids:h.kids,addRel:dv=>houseRel(r.id,dv),obj:h}}
  const c=w_clan(r.p,r.id);if(!c)return null;
  return {t:'C',id:c.id,p:r.p,name:cname(c),sur:c.sur,kind:c.job,job:CJOB63[c.job],tier:c.house?c.house.tier:3,seat:PROV[r.p].n,title:c.house?c.house.title:'',tr:c.head.tr,headN:cHeadFull(c),rel:c.rel,fame:c.fame,wealth:c.wealth,kids:c.kids,addRel:dv=>{c.rel=clamp(c.rel+dv,-100,100);c.last=S.t},obj:c}}
const hnear=id=>{const d=hdef(id);return !!d&&!!S.loc&&(d.p===S.loc.p||w_mo(S.loc.p,d.p)<=NEAR_MO)};
/* mỗi tháng có thể có một chuyện từ các nhà ấy. Nhà nhỏ vô danh thì ít ai để mắt tới */
function houseTick(...a){return ENGX.fn.houseTick(...a)}
function houseCard(...a){return ENGX.fn.houseCard(...a)}
function h_refFromKey(key){const a=key.split(':');return a[0]==='H'?{t:'H',id:a[1],at:true,mo:0,key:'H'+a[1],p:hdef(a[1]).p}:{t:'C',p:a[1],id:a[2],at:a[1]===S.loc.p,mo:a[1]===S.loc.p?0:w_mo(S.loc.p,a[1]),key:'C'+a[2]}}
function h_gift(key){
  const r=h_refFromKey(key);const I=hinfo(r);if(!I)return;const o=I.obj;o.gifts=o.gifts||[];
  giftPopup({title:`Gửi lễ đến ${I.name}`,who:I.name,norm:giftNorm(I.fame,I.wealth),gifts:o.gifts,tr:I.tr,rel:I.rel,big:1,low:tierIdx()<2&&S.fame<40,
    intro:`${r.at?'Lễ vật mang sang tận nhà.':`Lễ vật gửi người đi đường xa tới ${esc(I.seat)}.`}`,
    apply:(dv)=>{
      if(!r.at&&dv>0)dv=Math.max(0,Math.round(dv*0.7));
      const cap=(I.fame>=110&&S.fame<I.fame/4)?45:100;if(dv>0&&I.rel+dv>cap)dv=Math.max(0,cap-I.rel);
      I.addRel(dv);o.gT=S.t;if(I.t==='C'&&I.fame>=110&&dv>=5)cf(0.6,'Kết thân với danh gia')}})}
function h_letter(key){
  const r=h_refFromKey(key);const I=hinfo(r);if(!I)return;const o=I.obj;const cost=mm(0.3);
  if(S.money<cost||S.t-(o.lT||-99)<6){confirmBox('Thư thăm hỏi',S.t-(o.lT||-99)<6?'Mới gửi thư chưa lâu. Đợi vài tháng nữa.':'Không đủ tiền gửi thư.','Thôi',closeModal,closeModal);return}
  S.money-=cost;o.lT=S.t;I.addRel(R(1,3));log(`Gửi thư thăm hỏi ${I.name}.`);render();save()}

/* ================= v6.3.3 · ÂN OÁN PHẠM TRUNG KIÊN VÀ NGUYỄN THÀNH DUY ================= */
/* Kéo dài từ 10 đến 40 năm. S.vil: trạng thái cả câu chuyện. K = Kiên (nắm quyền), D = Duy (mưu sĩ).
   ch: 0 chưa bắt đầu, 1 chờ mưu sĩ, 2 giằng co, 3 Duy bán ải, 4 thời cơ. pf = chứng cứ, wit = nhân chứng, dt = dân tâm (0 đến 100). */
const KIEN='Phạm Trung Kiên',DUY='Nguyễn Thành Duy';
const KRANK=['hào lý','chánh tổng','tri huyện','tri phủ','tổng trấn'];
const KPOW=[30,46,62,78];
function vilEnsure(...a){return ENGX.fn.vilEnsure(...a)}
const vil=()=>S.vil;
/* v6.3.5: nhánh ân oán. Sau giai đoạn mở đầu nhà mình chọn một hướng; mỗi hướng có chuỗi chuyện riêng, đổi điều kiện cần của con đường kết thúc tương ứng */
const VBR={phap:{n:'Đường công đường',st:'watch',k:'Xp'},vo:{n:'Đường võ lực',st:'fight',k:'Xv'},tai:{n:'Đường tiền bạc',st:'watch',k:'Xt'},tam:{n:'Đường dân tâm',st:'fight',k:'Xd'},nhan:{n:'Nhẫn nhịn chờ thời',st:'hide',k:'Xn'}};
function vBranch(b){const v=S.vil;if(!v||!VBR[b])return '';v.br=b;v.brT=S.t;v.stance=VBR[b].st;v.hideN=0;vilLog(`Nhà mình chọn hướng: ${VBR[b].n.toLowerCase()}.`);return ''}
const vFi=k=>{const v=S.vil;v.fl[k]=(v.fl[k]||0)+1;return ''};
function vilLog(...a){return ENGX.fn.vilLog(...a)}
/* kết thúc một bước: xóa cờ đang chờ, hẹn bước sau sau a đến b tháng (kéo dài thêm tùy thế lực Kiên và thái độ gia tộc) */
function vd(a,b,note){const v=S.vil;if(!v)return '';v.q=0;const extra=v.stance==='hide'?R(2,5):v.stance==='fight'?-R(0,2):0;
  v.next=S.t+Math.max(3,R(a,b)+extra+(v.K.rank>=3?2:0));if(note)vilLog(note);return ''}
function vAdd(k,n,cap){const v=S.vil;v[k]=clamp((v[k]||0)+n,0,cap==null?100:cap);return ''}
function kPow(n){const v=S.vil;v.K.pow=clamp(v.K.pow+n,0,100);return ''}
function vFlag(k,val){S.vil.fl[k]=val==null?1:val;return ''}
function vStance(s){const v=S.vil;v.stance=s;return ''}
function vPick(arr){return arr[Math.floor(Math.random()*arr.length)]}
const vilQuan=()=>Math.max(-1,...alive().filter(p=>inClan(p)&&!p.away&&p.job==='quan').map(p=>p.lv));
const vilFighters=()=>alive().filter(p=>inClan(p)&&p.dead==null&&age(p)>=17&&age(p)<=58&&p.vo>=60).length;
/* các con đường kết thúc câu chuyện, mỗi đường cần nhiều điều kiện khác nhau của gia tộc */
function vilRoutes(...a){return ENGX.fn.vilRoutes(...a)}
const vilReady=()=>vilRoutes().filter(r=>r.ok);
function vilPool(...a){return ENGX.fn.vilPool(...a)}
function vWPick(L){let tot=L.reduce((a,e)=>a+(e.vw||1),0),r=Math.random()*tot;for(const e of L){r-=(e.vw||1);if(r<=0)return e}return L[0]}
function vilStart(...a){return ENGX.fn.vilStart(...a)}
function vilTick(...a){return ENGX.fn.vilTick(...a)}
function vilNext(...a){return ENGX.fn.vilNext(...a)}
const D_ok=()=>S.vil.D.ok;
function pickWho(f,minAge){const L=alive().filter(p=>inClan(p)&&!p.away&&p.dead==null&&age(p)>=(minAge==null?14:minAge)&&(()=>{try{return f(p)}catch(err){return false}})());return L.length?pick(L):null}
/* sau 40 năm, hoặc khi cả hai đã khuất: câu chuyện khép lại không phải bằng công lý mà bằng thời gian */
function vilNatural(...a){return ENGX.fn.vilNatural(...a)}
/* kết thúc: thắng */
function vilEnd(...a){return ENGX.fn.vilEnd(...a)}
function vilYears(...a){return ENGX.fn.vilYears(...a)}
/* bảng hồ sơ ở trang Gia tộc */
function vilCard(...a){return ENGX.fn.vilCard(...a)}

/* ---------- nhịp tháng của lớp 6.3.3 ---------- */
function w633Month(mo){
  if(S.t%12===0)houseYear();
  houseTick(mo);
  vilTick(mo)}
/* ---------- nạp save cũ ---------- */
/* ================= v6.3.4 ================= */
function w634Migrate(st){
  st.people.forEach(p=>{if(p.dead!=null||p.left||!p.gn)return;innateGenes(p);ensureNat(p);
    /* danh hiệu mị lực đã cấp ở bản cũ mà chưa cộng cơ duyên */
    if(!p.flags.dz634){p.flags.dz634=1;const dz=traitsOf(p).reduce((a,t)=>a+((TRAITS[t]&&TRAITS[t].ct&&!TRAITS[t].hon&&TRAITS[t].duyen)||0),0);if(dz)p.duyen=clamp(p.duyen+dz,1,100)}})
}
/* ================= v6.3.5 ================= */
function w635Migrate(st){
  /* dung nhan bẩm sinh: người đã có đặc tính khuynh thành thì mị lực không thể thấp bất thường; trẻ nhỏ bù theo đường tự nhiên mới */
  st.people.forEach(p=>{if(p.dead!=null||p.left||!p.gn)return;lookFix(p);if(p.nat0&&age(p)<18)catchUpYoung(p)});
  /* mỗi nơi có danh gia riêng, bốn nơi của bốn thế gia lớn thì không có nhà nào khác nổi bật */
  if(st.w&&st.w.clans)for(const pv in st.w.clans)if(PROV[pv])w_markHouses(pv)}
/* ================= v6.4 ================= */
function w64Migrate(st){
  if(!st.dyn)st.dyn=mkDyn(st.t-R(2,10)*12);
  st.off={};
  st.people.forEach(c=>{
    if(c.flags&&typeof c.flags.want==='string'&&!c.flags.want.includes('|'))c.flags.want=null;
  });
  st.people.forEach(c=>{
    if(c.dead!=null||c.left)return;
    if(c.job==='quan'&&c.post&&!c.seat&&OFFICES[c.post]&&OFFICES[c.post].units){
      const keys=shuf(DX.seatKeys(c.post));const kp=kinPosts(c);
      const k=keys.find(x=>!barReason(c,x,kp))||keys.find(x=>!(S.off[x]&&S.off[x].holder));
      if(k){const T=seatTm(k);c.seat=k;c.sg=T.sg;const o=offState(k);o.holder=c.id;o.vac=false;c.postT=st.t-R(0,30)}
    }
  })}
/* v6.4.1: ngự y có sẵn trong save cũ được xếp vào ghế Thái y viện ứng với cấp nghề */
function w641Migrate(st){
  if(!st.off)st.off={};
  /* gia phả: dựng lịch sử hôn nhân từ dây nối cũ, cứu người vợ/chồng cũ bị ghi đè nhưng còn trỏ về người còn sống */
  {st.people.forEach(x=>{if(!x.sph)x.sph=[]});
   const byId={};st.people.forEach(p=>{byId[p.id]=p});const lost={};
   st.people.forEach(x=>{const y=x.spouse?byId[x.spouse]:null;if(y&&y.spouse!==x.id)(lost[y.id]=lost[y.id]||[]).push(x)});
   st.people.forEach(y=>{
     const L=(lost[y.id]||[]).filter(x=>!y.sph.some(m=>m.id===x.id)).sort((a,b)=>(a.dead||0)-(b.dead||0));
     y.sph=L.map(x=>({id:x.id,k:'chanh',t0:null,t1:x.dead!=null?x.dead:null,e:x.dead!=null?'mat':'ly'})).concat(y.sph);
     if(y.spouse&&!y.sph.some(m=>m.id===y.spouse)){const sp=byId[y.spouse];const last=y.sph[y.sph.length-1];
       y.sph.push({id:y.spouse,k:last&&last.e==='mat'?'ke':'chanh',t0:null,t1:null,e:sp&&sp.dead!=null&&y.dead==null?'mat':null})}})}
  st.people.forEach(c=>{
    if(c.dead!=null||c.left||c.job!=='nguy'||c.seat)return;
    const tid=nguTid(c.lv);if(!OFFICES[tid])return;
    const k=shuf(DX.seatKeys(tid)).find(x=>!(st.off[x]&&st.off[x].holder));
    if(k){const T=seatTm(k);c.seat=k;c.post=tid;c.sg=T.sg;const o=offState(k);o.holder=c.id;o.vac=false;c.postT=st.t}
  })}
function w633Migrate(st){
  (st.biz||[]).forEach(b=>(b.staff||[]).forEach(staffFix));
  houseEnsure(st);vilEnsure(st)}

/*@@V63-END@@*/
/* ================= cổng cho các tệp kỳ ngộ ================= */
/* ================= v6.7.0-d1: khung đại cốt truyện · hạt giống thế giới · hậu sử chung · sử sách ================= */
/* ARC[id] = {name, start:()=>bool, onStart:(a)=>{}, tick:(a)=>{}, gap:[a,b], ends:{endId:{title,log,q:{khóa:[lo,hi]},mark,over}}}
   S.arcs[id] = {on, ch, t0, next, c:{}, fl:{}, lock:{}, done:{}, hist:[], end, q}
   Sự kiện bước khai arc:'<id>', ch:<chương>, vc:(c,a)=>bool, vw, vonce, vcd. Tiến độ ẩn hoàn toàn với người chơi (chỉ admin xem được). */
/* ---------- bộ nhớ sự kiện (v6.7.0-d2): một việc xảy ra để lại dấu, sự kiện khác kiểm tra và đổi theo ---------- */
/* ================= v6.7.0-d7: SỔ SỰ KIỆN + KÝ ỨC (đợt A) =================
   S.led = sổ chung (nguồn sự thật): {i,t,k,a:[id…],d}. Mỗi người có c.mm = danh sách ký ức {k,t,w,o,l,n,keep}; gia tộc có S.fm.
   Người chơi không thấy và không tác động gì. Sự kiện dùng khóa e.mem={need,not,fneed,fnot,gap} trong eligible(), và e.led để ghi sau khi xong.
   Ký ức phai mỗi năm (trừ loại keep); trần: 60 ký ức/người, 200 ký ức gia tộc, 3000 dòng sổ (cũ hơn gộp vào S.ledSum). */
const LED_CAP=3000,MEM_CAP=60,FM_CAP=200;
const MKD={arc_open:{keep:1,w:70},arc_fork:{keep:1,w:80},arc_step:{w:30,d:4},hai:{w:55,d:3},tha:{w:45,d:3},thang:{w:50,d:3},doi_thu:{w:70,d:2},bi_hac:{w:65,d:2},tien_cu:{w:75,d:2},tien_cu_nguoi:{w:60,d:2},day_hoc:{w:80,d:2},cuu:{w:80,d:2},cuu_oan:{w:85,d:2},nhan_con:{keep:1,w:85},gap:{w:25,d:5},sinh:{keep:1,w:80},co_con:{keep:1,w:80},mat:{keep:1,w:90},cuoi:{keep:1,w:90},chuc:{w:40,d:3},an:{w:70,d:2},oan:{w:70,d:2},cuu:{w:70,d:2},thi_dinh:{keep:1,w:80},arc_end:{keep:1,w:80},tru_di:{keep:1,w:95},qt:{w:40,d:5},doi_vua:{keep:1,w:60},mat_con:{keep:1,w:95}};
const LAB_RULES=[{k:'cuu',re:/^(Giúp|Cứu|Chu cấp|Phát chẩn|Cho mượn|Biếu|Mở kho|Nhận nuôi|Dạy không lấy tiền|Che chở)/,w:55},{k:'hai',re:/^(Đuổi đi|Đánh|Tố cáo|Bỏ mặc|Đòi nợ|Vu cáo)/,w:55},{k:'tha',re:/^(Tha |Tha thứ|Bỏ qua cho)/,w:45}];
const mkCfg=k=>MKD[k]||{w:60,d:4};
const mFind=(p,k,o)=>{const L=p&&p.mm;if(!L)return null;for(let i=0;i<L.length;i++){const x=L[i];if(x.k===k&&(o==null||x.o===o))return x}return null};
function memP(p,k,o){if(!p||DRY)return null;o=o||{};p.mm=p.mm||[];const cf=mkCfg(k);const w0=o.w||cf.w||60;
  const ex=mFind(p,k,o.o);
  if(ex){ex.w=clamp(Math.max(ex.w,w0)+(o.add||0),0,100);ex.t=S.t;ex.n=(ex.n||1)+1;if(o.l)ex.l=o.l;return ex}
  const m={k,t:S.t,w:clamp(w0,1,100),n:1};if(o.o!=null)m.o=o.o;if(o.l)m.l=o.l;if(o.keep||cf.keep)m.keep=1;p.mm.push(m);
  if(p.mm.length>MEM_CAP){let ix=-1,lo=1e9;p.mm.forEach((x,i)=>{const s=x.keep?x.w+1000:x.w;if(s<lo){lo=s;ix=i}});if(ix>=0)p.mm.splice(ix,1)}
  return m}
function famMemAdd(...a){return ENGX.fn.famMemAdd(...a)}
function ledAdd(...a){return ENGX.fn.ledAdd(...a)}
function ledLast(...a){return ENGX.fn.ledLast(...a)}
function famHas(...a){return ENGX.fn.famHas(...a)}
function ledOk(...a){return ENGX.fn.ledOk(...a)}
function ledDeath(...a){return ENGX.fn.ledDeath(...a)}
function ledBirth(...a){return ENGX.fn.ledBirth(...a)}
function ledEv(...a){return ENGX.fn.ledEv(...a)}
function ledYear(...a){return ENGX.fn.ledYear(...a)}
function ledAudit(...a){return ENGX.fn.ledAudit(...a)}
function ledDump(...a){return ENGX.fn.ledDump(...a)}
const LEDAPI={check:ledCheck,hist:(id)=>(S.evl||[]).filter(e=>e[1]===id||e[9]===id),evl:()=>S.evl||[],np:{fam:npFam,house:npHouse,new:npNew,get:npGet,age:npAge,mem:memP},add:ledAdd,has:(p,k,o)=>!!mFind(p,k,o),w:(p,k,o)=>{const m=mFind(p,k,o);return m?m.w:0},get:mFind,mem:memP,fam:{has:famHas,add:famMemAdd},last:ledLast,find:(id,k)=>{const L=S.led||[];for(let i=L.length-1;i>=0;i--)if(L[i].k===k&&L[i].a.includes(id))return L[i];return null},drop:(p,k)=>{if(p&&p.mm)p.mm=p.mm.filter(m=>m.k!==k)},ok:ledOk,audit:ledAudit,dump:ledDump,year:ledYear,sum:()=>S.ledSum||{},size:()=>(S.led||[]).length};
const memSet=(k,months,v)=>{S.mem=S.mem||{};S.mem[k]={until:S.t+(months||120),v:v==null?1:v}};
const memHas=k=>{const o=S&&S.mem&&S.mem[k];return !!o&&o.until>S.t};
const memGet=k=>{const o=S&&S.mem&&S.mem[k];return o&&o.until>S.t?o.v:0};
const memAdd=(k,n,months)=>{memSet(k,months||120,memGet(k)+n)};
const memClear=k=>{if(S&&S.mem)delete S.mem[k]};
const ARC={};
/* ân oán họ Phạm: chặn Nhất phẩm văn khi Kiên đã vào nội các mà chuyện chưa khép; đường Quyền thần chỉ mở khi chuyện khép bằng E1 đến E5 */
const pmBlock=()=>{const a=S&&S.arcs&&S.arcs.pm;return !!a&&a.on&&!a.end&&!!a.K&&a.K.rank>=4};
const pmOpen=()=>{const a=S&&S.arcs&&S.arcs.pm;if(!a)return true;if(!a.end)return false;if(a.end==='E6')return false;if(a.end==='E8')return S.t>=(a.q&&a.q.until||0);return true};
const arcSt=id=>(S&&S.arcs&&S.arcs[id])||null;
const arcDef=(id,def)=>{ARC[id]=def};
function arcStart(...a){return ENGX.fn.arcStart(...a)}
const arcAdd=(id,k,n,cap)=>{const a=arcSt(id);if(!a)return 0;a.c[k]=clamp((a.c[k]||0)+n,0,cap==null?100:cap);return a.c[k]};
const arcFlag=(id,k,v)=>{const a=arcSt(id);if(a)a.fl[k]=v==null?1:v};
/* ngã rẽ vĩnh viễn: đặt được đúng một lần */
const arcFork=(id,key,val)=>{const a=arcSt(id);if(!a||a.lock[key]!=null)return false;a.lock[key]=val;ledAdd('arc_fork',[],{id,key,val:String(val).slice(0,24)},{fam:true,keep:1,m:false});return true};
const arcLocked=(id,key)=>{const a=arcSt(id);return a?a.lock[key]:undefined};
const arcLog=(id,m)=>{const a=arcSt(id);if(a){a.hist.unshift({t:S.t,m});if(a.hist.length>40)a.hist.length=40}};
function arcEnd(...a){return ENGX.fn.arcEnd(...a)}
function arcPool(...a){return ENGX.fn.arcPool(...a)}
function arcMonth(...a){return ENGX.fn.arcMonth(...a)}
/* ================= v6.7.0-d2: Đại Minh luật (không có trang tra cứu) · dự án gia nghiệp ================= */
const LAWM=id=>(window.D.LAW||[]).find(x=>x.id===id);
function lawLvText(...a){return ENGX.fn.lawLvText(...a)}
/* phẩm cấp được giảm: quan từ Ngũ phẩm giảm một bậc, từ Tam phẩm hoặc có tước giảm thêm; thập ác không được giảm */
function lawPriv(...a){return ENGX.fn.lawPriv(...a)}
function lawFine(...a){return ENGX.fn.lawFine(...a)}
function lawApply(...a){return ENGX.fn.lawApply(...a)}
/* mở một vụ án cho người c, tội id. o: {ctx: câu dẫn, ag: tình tiết tăng nặng 0 đến 2, mi: tình tiết giảm nhẹ 0 đến 2, ev: độ chắc của chứng cứ 0 đến 100} */
function lawCase(...a){return ENGX.fn.lawCase(...a)}
function lawPopup(...a){return ENGX.fn.lawPopup(...a)}
/* ---------- dự án gia nghiệp ---------- */
const projDef=id=>(window.D.PROJ||[]).find(p=>p.id===id);
const projOf=id=>(S.proj||[]).find(p=>p.id===id);
const projOn=id=>{const p=projOf(id);return !!p&&p.st==='xong'};
function projWhy(...a){return ENGX.fn.projWhy(...a)}
const projCost=P=>{const o=projOf(P.id);return Math.round(mm(P.v)*(o&&o.st==='hu'?0.5:1))};
function projStart(...a){return ENGX.fn.projStart(...a)}
function projFinish(...a){return ENGX.fn.projFinish(...a)}
const projK=(p,P)=>P.sc?Math.max(P.sc.min,p.n||P.sc.n0)/P.sc.n0:1;
const projN=id=>{const p=projOf(id),P=projDef(id);return p&&p.st==='xong'&&P&&P.sc?(p.n||P.sc.n0):0};
const projCap=P=>P.sc&&P.sc.cap?P.sc.cap[tierNow()]||0:0;
function projSize(...a){return ENGX.fn.projSize(...a)}
const projLed=(id,k,v)=>{if(!S||DRY)return;const p=projOf(id);if(!p)return;p.led=p.led||{in:0,out:0};p.led[k]+=Math.round(v)};
const projUpkeep=()=>(S.proj||[]).reduce((s,p)=>{const P=projDef(p.id);return s+(p.st==='xong'&&P&&P.up>0?mm(P.up)*projK(p,P):0)},0);
function projMonth(...a){return ENGX.fn.projMonth(...a)}
function projYear(...a){return ENGX.fn.projYear(...a)}
function projTile(...a){return ENGX.fn.projTile(...a)}
function projCard(...a){return ENGX.fn.projCard(...a)}
/* ---------- hạt giống thế giới ---------- */
function worldInit(){const D=window.D;const pk=a=>a[Math.floor(Math.random()*a.length)];const provs=Object.keys(D.PROV);
  /* d.1.5.84 (chủ dự án 3/12): số phái theo hạt giống, ít nhất 6 chính phái; mỗi phái đóng ở một khu thật của Đại Nguyễn, ưu tiên núi rừng, mỗi khu tối đa hai phái */
  const three=(al,n)=>shuf(D.SECT_POOL.filter(x=>x.al===al)).slice(0,n);
  const dn=provs.filter(p=>D.PROV[p].nat==='trieu');const nui=p=>(D.PROV[p].dh||[]).some(h=>h==='nui'||h==='rung');const dem={};
  const noi=()=>{const L=shuf(dn).sort((a,b)=>(dem[a]||0)-(dem[b]||0)||(nui(b)?1:0)-(nui(a)?1:0));const p=L[0]||pk(provs);dem[p]=(dem[p]||0)+1;return p};
  const sects=[].concat(three('chinh',R(6,9)),three('ta',R(2,4)),three('trung',R(2,4))).map((x,i)=>{const pow=R(30,80);return {id:'sc'+i,n:x.n,al:x.al,st:x.st,p:noi(),boss:pick(SURN)+' '+mkGiven('nam'),age:R(45,70),pow,kho:Math.round((pow*25+R(0,600))*1000),ds:Math.round(pow*5+R(10,80))}});
  S.wr={seed:Math.floor(Math.random()*1e9),pm:{org:pk(D.PM_ORG).id,kind:pk(D.PM_KIND).id},sects,hot:shuf(provs).slice(0,3),mt:pk(D.MENH_THE).id,
    fo:{bac:pk(D.FOREIGN),tay:pk(D.FOREIGN),dong:pk(D.FOREIGN)}}}
/* ---------- sử sách (meta, nằm ngoài save ván) ---------- */
function metaSave(m){lsSet(KEY_META,JSON.stringify(m))}
function metaFlag(k){if(DRY)return;const m=meta();m.flags=m.flags||{};m.flags[k]=1;metaSave(m)}
const unlockedKey=k=>{if(!k)return true;const m=meta();return !!((m.flags&&m.flags[k])||(m.end&&m.end[k]))};
/* d9.5: gia bảo (data-giabao.js). Mỗi kết ghi một lần mỗi ván; ván tiếp tục sau kết thắng phụ thì kết sau vẫn ghi. */
const gbItems=()=>(window.D.GIABAO&&window.D.GIABAO.items)||{};
function gbGrant(...a){return ENGX.fn.gbGrant(...a)}
function gbOwned(...a){return ENGX.fn.gbOwned(...a)}
function gbSlots(...a){return ENGX.fn.gbSlots(...a)} /* d9.5: mỗi 3 điểm gia bảo thêm một ô, tối đa 3 */
/* d9.7 (chủ dự án 23/11: "cộng cho tất cả người thuộc gia tộc, kể cả dâu rể con nuôi con thứ gì cũng được hết"): gia bảo cộng chỉ số cho MỌI người thuộc gia tộc, một lần mỗi người (cờ p.gbA): người có sẵn lúc tạo ván, và người vào sau (sinh ra, cưới vào, con nuôi) được cộng ở tháng đầu tiên từ 1 tuổi trở đi (monthlyPerson). Chỉ cộng 7 chỉ số chính; tiền, danh vọng, hưng thịnh, ổn định, Thiết khoán nếu món còn khóa cũ vẫn chỉ áp một lần cho cả nhà. */
/* d9.10: gbBonus và gbApply (gia bảo cộng cả nhà) nay ở engine-x.js; engine chỉ giữ hàm gọi chuyển. */
function gbBonus(p){const f=ENGX.fn.gbBonus;if(f)f(p)}
function gbApply(ids){const f=ENGX.fn.gbApply;if(f)f(ids)}
function gbPopup(...a){return ENGX.fn.gbPopup(...a)}
function gbLine(...a){return ENGX.fn.gbLine(...a)}
function metaEnd(id){if(DRY||!S)return;S._mes=S._mes||{};if(S._mes[id])return;S._mes[id]=1;const E=(window.D.ENDINGS||[]).find(x=>x.id===id);if(!E)return;
  const m=meta();m.end=m.end||{};m.end[id]=(m.end[id]||0)+1;m.hist=m.hist||[];
  m.hist.unshift({sur:S.surname,yrs:Math.floor(S.t/12),gens:S.people.reduce((x,p)=>Math.max(x,p.gen||1),1),id,n:E.n,kind:E.kind,at:Date.now()});if(m.hist.length>60)m.hist.length=60;{const g=gbGrant(m,id);if(g){S.gbNew=(S.gbNew||[]).concat(g.id);log(`Gia bảo mới của họ ${S.surname}: ${g.n}.`,'gd')}}metaSave(m)}
/* ---------- hậu sử chung cho mọi cái kết không phải lên ngôi ---------- */
function finishGame(o){const E=(window.D.ENDINGS||[]).find(x=>x.id===o.id)||{id:o.id,n:o.name||'Khép lại',kind:o.kind||'win',t:o.text||''};
  const gens=S.people.reduce((m,p)=>Math.max(m,p.gen||1),1);
  const top=S.people.slice().sort((a,b)=>(b.fame||0)-(a.fame||0)).slice(0,6);
  const hist=(S.qtLog||[]).slice(-10);
  S.ending={id:E.id,name:E.n,kind:E.kind,years:Math.floor(S.t/12),gens,who:S.head};S.over=true;running=false;metaEnd(E.id);save();
  const win=E.kind==='win';
  openModal(`<span class="eyebrow">${win?'Gia sử':'Hết một dòng họ'}</span><h2>${esc(E.n)} · họ ${esc(S.surname)}</h2><p>${esc(o.text||E.t)}</p>${gbLine()}
   ${hist.length?`<h3 style="margin:10px 0 4px;font-size:14px">Lược sử</h3><ul class="plain" style="max-height:26vh;overflow:auto">${hist.map(x=>`<li><b>${dateStr(x.t)} · ${esc(x.title)}</b><br><small>${x.txt}</small></li>`).join('')}</ul>`:''}
   <h3 style="margin:10px 0 4px;font-size:14px">Những người được nhớ</h3><ul class="plain">${top.map(p=>`<li><b>${esc(nameOf(p))}</b> <small class="muted">· ${p.dead!=null?'đã mất':'còn sống'}, ${esc(jobName(p))}</small></li>`).join('')}</ul>
   <dl class="kv"><dt>Họ chơi</dt><dd class="num">${Math.floor(S.t/12)} năm</dd><dt>Số đời</dt><dd class="num">${gens}</dd><dt>Người trong gia phả</dt><dd class="num">${S.people.length}</dd><dt>Danh vọng gia tộc</dt><dd class="num">${fmt(S.fame)}</dd><dt>Công quỹ</dt><dd class="num">${money(S.money)}</dd></dl>
   <div class="acts" style="margin-top:12px"><button class="btn" data-menu>Về màn hình chính</button></div>`,false,'menu');
  M.querySelector('[data-menu]').onclick=()=>{S=null;O.hidden=true;M.innerHTML='';mainMenu()}}
/* ================= d9.5: các đường phá đảo ngoài lên ngôi (T4 đến T11) =================
   Mỗi đường có 3 chặng; chặng tăng thì nhật ký ghi một lời đồn (dấu hiệu), thẻ "Con đường phía trước" ở khối Triều đình và thời thế hiện manh mối.
   Đủ chặng 3 và giữ đủ số năm (S.wp[id].y) thì kết thúc ván, ghi Sử sách. Tiến độ chỉ hiện chữ, không hiện số. */
const wpOffs=(job,lv)=>alive().filter(p=>inClan(p)&&p.job===job&&(p.lv||0)>=lv);
const wpProj=(id,n)=>(S.proj||[]).some(p=>p.id===id&&p.st==='xong'&&(p.n||0)>=(n||0));
const wpBizTop=()=>S.biz.filter(b=>BIZ[b.type]&&b.lv>=BIZ[b.type].lv.length-1).length;
const wpRoyal=()=>alive().some(p=>inClan(p)&&p.flags&&(p.flags.phoma||p.flags.vp||p.flags.hau));
const WP=[
 {id:'T3',noWin:1,n:'Khởi nghĩa',h:['Thiên hạ loạn, dân đói; người có võ nghệ và tiếng nghĩa hiệp sẽ có kẻ theo.','Đã có người nổi tiếng võ nghệ cùng gia binh, môn khách; chỉ thiếu danh phận để dấy cờ.','Có Võ Thần hoặc người mang mệnh đế vương trong họ; khi nghĩa quân dấy lên, con đường này sẽ tự mở.'],
  st:()=>{if(alive().some(p=>usStatus('nghia',p)))return 3;const v=alive().some(p=>inClan(p)&&age(p)>=22&&p.vo>=100);const f=wpProj('giabinh',3)||wpProj('monkhach',3);const loan=(S.dyn&&S.dyn.loan)||0;return v&&f&&loan>=40?2:(v&&loan>=30?1:0)}},
 {id:'T4',hold:0,n:'Tĩnh nạn công thần',h:['Triều đình nay mai ắt có biến kế vị. Người có quan, có binh trong tay sẽ có chỗ đứng.','Khi hoàng tử tranh ngôi, đứng về phe nào và ra sức bao nhiêu sẽ định đoạt phần thưởng.','Nhà đã có người giữ ghế cao ở kinh; chỉ cần đúng phe đúng lúc là thành công thần.'],
  st:()=>{const k=wpOffs('quan',5).length+wpOffs('quan_ngu',3).length;return k>=1&&tierIdx()>=3?(k>=2&&kinhOff()&&wpOffs('quan',6).length?3:2):(tierIdx()>=2?1:0)}},
 {id:'T5',hold:5,n:'Biên vương',h:['Nơi biên ải xa kinh thành, ai nắm được quân ở đó thì không ai quản nổi.','Có tướng giỏi, có gia binh riêng, thiên hạ lại bắt đầu loạn: đó là lúc cát cứ.','Quân đã là của mình, triều đình thì suy; giữ vững thêm mấy năm nữa là lập được nước riêng.'],
  st:()=>{const g=wpOffs('quan_ngu',ARMY.length-3).length&&wpProj('giabinh',5);const loan=(S.dyn&&S.dyn.loan)||0;return g&&loan>=55?3:(g?2:(wpOffs('quan_ngu',4).length?1:0))}},
 {id:'T6',hold:0,n:'Nhiếp chính vương',h:['Nhà có người trong hoàng tộc thì tiếng nói ở triều đình nặng hơn.','Có ngoại thích lại có quan lớn: chỉ chờ một vị vua yếu hay còn thơ.','Vua đau ốm, thái tử còn nhỏ; người nắm quyền sẽ là ngoại thích có quan lớn trong triều.'],
  st:()=>{const r=wpRoyal(),o=wpOffs('quan',7).length>0;const d=S.dyn;const weak=!!(d&&d.k&&d.heir&&d.k.hp<45&&(d.heir.age||0)<14);return r&&o&&weak?3:(r&&o?2:(r?1:0))}},
 {id:'T7',hold:5,n:'Phú khả địch quốc',h:['Buôn bán lớn dần có thể thành thương hội cả miền.','Nhiều cơ sở đã lên tới bậc cao nhất, tiền của hơn hẳn họ khác.','Của cải bậc nhất thiên hạ; giữ được vài năm nữa thì thương hội thành thế lực nuốt thị trường.'],
  st:()=>{const n=wpBizTop();return n>=5&&tierIdx()>=5?3:(n>=3?2:(n>=1&&S.biz.length>=3?1:0))}},
 {id:'T8',hold:10,n:'Văn tông',h:['Học phái riêng cần nơi dạy, nơi chép sách và nhiều người đỗ đạt.','Đã có nghĩa thục, tàng thư lầu và vài quan văn; tiếng tăm bắt đầu lan.','Con cháu đỗ đạt đầy triều, bảng vàng đầy cửa; thêm mười năm nữa học phái thành chính thống.'],
  st:()=>{const a=wpProj('nghiathuc')&&wpProj('tangthu'),q=wpOffs('quan',4).length;return a&&q>=3&&S.fame>=3000?3:(a&&q>=1?2:(a||q>=2?1:0))}},
 {id:'T9',hold:10,n:'Trấn quốc võ gia',h:['Có tướng cầm quân giữ ải thì võ nghiệp cha truyền con nối.','Đã có tướng cao cấp cùng một người nữa theo võ; biên ải đang yên.','Mười năm giữ ải yên ổn, con cháu đời đời cầm quân.'],
  st:()=>{const hi=wpOffs('quan_ngu',ARMY.length-3).length,all=alive().filter(p=>inClan(p)&&p.job==='quan_ngu').length;return hi&&all>=2?3:(hi?2:(wpOffs('quan_ngu',3).length?1:0))}},
 {id:'T10',hold:10,n:'Võ lâm chí tôn',h:['Giang hồ có người nể phục thì có thể làm minh chủ.','Đã là đại hiệp, hoặc đã tự lập môn phái, hoặc ngồi ngôi minh chủ.','Vừa là minh chủ vừa có môn phái mình lập đủ mạnh; giữ được mười năm thì thành chí tôn.'],
  st:()=>{const gh=G.gh;const L=alive().filter(p=>inClan(p)&&p.job==='hiep');const lap=L.some(p=>gh&&gh.phaiMinh&&gh.phaiMinh(p));const lapM=L.some(p=>{const sc=gh&&gh.phaiMinh&&gh.phaiMinh(p);return sc&&(sc.pow||0)>=60});const lord=L.some(p=>gh&&gh.isLord(p));
    return lord&&lapM?3:(lord||lap||L.some(p=>(p.lv||0)>=2))?2:(L.some(p=>(p.lv||0)>=1)?1:0)}}, /* d.1.5.87 (chủ dự án 3/12 ý 8): chặng 3 là minh chủ và có phái tự lập sức từ 60 */
 {id:'T11',hold:0,n:'Thế gia ngàn năm',h:['Giữ được họ qua nhiều đời đã là một thành tựu.','Nhà đã qua nhiều đời, vẫn đứng vững trong nhóm đầu thiên hạ.','Gần năm đời, một trăm năm; chỉ cần giữ thêm cho đủ.'],
  st:()=>{const g=S.people.reduce((m,p)=>Math.max(m,p.gen||1),1),y=Math.floor(S.t/12);return g>=5&&y>=100&&tierIdx()>=4?3:(g>=4&&tierIdx()>=4?2:(g>=3&&tierIdx()>=3?1:0))}}
];
/* d9.5: thế lực tự phát. Ba điểm nóng của hạt giống thế giới tăng độ nóng dần; từ 60 thì loạn thiên hạ tăng theo, từ 85 thỉnh thoảng giặc nổi. */
function tlYear(){const w=S.wr;if(!w||!w.hot||!S.dyn)return;w.heat=w.heat||{};const ky=(S.dyn.k&&S.dyn.k.uy)||60;
  w.hot.forEach(p=>{w.heat[p]=clamp((w.heat[p]==null?R(5,20):w.heat[p])+R(-1,3)-(ky>75?1:0)+(S.dyn.loan>60?1:0),0,100) /* d9.12.60: -2..3 thành -1..3: đo bằng bot 60 năm thì độ nóng chỉ lên 5 đến 33 và thế lực tự phát không bao giờ nổi dậy; thử -1..4 thì lên 48 đến 92, loạn thiên hạ chạm 100 ở 2 trên 6 ván (quá nóng) */});
  const top=w.hot.slice().sort((a,b)=>w.heat[b]-w.heat[a])[0];const mx=w.heat[top];
  if(mx>=60)S.dyn.loan=clamp((S.dyn.loan||0)+1,0,100);
  if(mx>=85&&chance(0.2)){S.dyn.loan=clamp((S.dyn.loan||0)+3,0,100);w.heat[top]-=10;log('Giặc cỏ nổi lên ở '+provN(top)+', thiên hạ thêm xáo động.','hi');qtLog('Giặc nổi',provN(top)+': thế lực tự phát nổi dậy, triều đình chưa dẹp nổi.')}}
/* d9.10: các hàm hằng năm của giang hồ, quân hộ, Đông xưởng, Thiết khoán và chi phí giữ quan hệ nay ở engine-x.js (ENGX); engine chỉ gọi xYear mỗi năm. */
const ENGX={yearly:[],monthly:[],rai:{},fn:{}};
/* d.1.5.138 (Tin 82: 8/8 hộp lâm bệnh của save Nam Cung rơi vào tháng 3): việc mỗi năm không còn dồn vào vòng năm tháng 3.
   slot(id): mỗi người mỗi năm một tháng riêng (băm id và năm), không lưu gì. ENGX.monthly: chạy mỗi tháng, hàm tự lọc người theo slot.
   ENGX.rai[k]=hàm: mỗi năm chạy đúng một lần vào một tháng bốc đầu năm (S.rai). Việc có lịch thật (thi, khảo công, thuế, lễ) vẫn ở ENGX.yearly hoặc tháng của nó. */
ENGX.slot=id=>{const s=id+'|'+Math.floor(S.t/12);let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);h^=h>>>13;h=Math.imul(h,1540483477);h^=h>>>15;return (h>>>0)%12===S.t%12};
ENGX.rai.theGia=()=>{if(window.BN_TL)window.BN_TL.year()}; /* trước luôn ở tháng 9 */
function xMonth(){if(DRY||S.over||!head())return;const y=Math.floor(S.t/12),m=S.t%12;if(!S.rai||S.rai.y!==y)S.rai={y,m:{}};
  ENGX.monthly.forEach(f=>{try{f()}catch(e){console.error(e)}});
  for(const k in ENGX.rai){if(S.rai.m[k]==null)S.rai.m[k]=R(m,11);if(S.rai.m[k]===m)try{ENGX.rai[k]()}catch(e){console.error(e)}}}
function xYear(){ENGX.yearly.forEach(f=>{try{f()}catch(e){console.error(e)}})}
function wpYear(){if(DRY||S.over||!head())return;S.wp=S.wp||{};tlYear();xYear();
  WP.forEach(w=>{if(S.over)return;const r=S.wp[w.id]||(S.wp[w.id]={s:0,y:0});let s=0;try{s=w.st()}catch(e){s=0}
    if(s>r.s){r.s=s;log('Lời đồn: '+w.h[s-1],'hi');qtLog('Dấu hiệu',w.h[s-1])}else if(s<r.s)r.s=s;
    if(w.id==='T4'||w.noWin)return; /* T4 chốt trong crRes */
    r.y=s>=3?r.y+1:0;
    if(s>=3&&r.y>=Math.max(1,w.hold)&&!(S.wpDone&&S.wpDone[w.id]))wpWin(w)})}
/* d9.10: hộp thành tựu và hậu sử các kết phụ T4 đến T11 (WPREW, wpPopup, wpWin, wpCard) nay ở engine-x.js; mảng WP vẫn ở engine. */
function wpPopup(...a){return ENGX.fn.wpPopup(...a)}
function wpWin(...a){return ENGX.fn.wpWin(...a)}
function wpCard(...a){return ENGX.fn.wpCard(...a)}
function historyMenu(){const m=meta();const E=window.D.ENDINGS;const got=k=>(m.end&&m.end[k])||0;
  const og=Object.entries(ORIGINS).filter(([k,o])=>o.lock);
  openModal(`<span class="eyebrow">Sử sách</span><h2>Những trang đã viết</h2>
   <h3 style="margin:8px 0 4px;font-size:14px">Kết cục · ${E.filter(x=>got(x.id)).length}/${E.length}</h3>
   <div class="choices">${E.map(x=>`<div class="btn" style="cursor:default;${got(x.id)?'':'opacity:.5'}"><strong>${got(x.id)?esc(x.n):'???'}${got(x.id)>1?` ×${got(x.id)}`:''}</strong><small>${got(x.id)?esc(x.t):(x.kind==='win'?'Một kết cục tốt chưa đạt':'Một kết cục buồn chưa gặp')}</small></div>`).join('')}</div>
   <h3 style="margin:10px 0 4px;font-size:14px">Gia bảo · ${gbOwned().length}/${Object.keys(gbItems()).length}${(meta().gbPts||0)?' · điểm gia bảo '+meta().gbPts:''}</h3>
   <ul class="plain">${gbOwned().map(g=>`<li><b>${esc(g.n)}</b> <small class="muted">${esc(((window.D.ENDINGS||[]).find(x=>x.id===g.end)||{}).n||g.end)} · ${esc(g.d)}</small></li>`).join('')||'<li class="muted">Chưa có món nào. Mỗi cái kết đạt được cho một món gia bảo ngẫu nhiên.</li>'}</ul>
   <h3 style="margin:10px 0 4px;font-size:14px">Xuất thân mở khóa</h3>
   <ul class="plain">${og.map(([k,o])=>`<li><b>${unlockedKey(o.lock)?esc(o.n):'???'}</b> <small class="muted">${unlockedKey(o.lock)?esc(o.d):'Chưa mở'}</small></li>`).join('')}</ul>
   <h3 style="margin:10px 0 4px;font-size:14px">Các ván đã kết thúc</h3>
   ${(m.hist||[]).length?`<ul class="plain" style="max-height:24vh;overflow:auto">${m.hist.slice(0,30).map(h=>`<li><b>Họ ${esc(h.sur)}</b> · ${esc(h.n)} <small class="muted">· ${h.yrs} năm, ${h.gens} đời</small></li>`).join('')}</ul>`:'<p class="muted">Chưa có ván nào kết thúc.</p>'}
   <h3 style="margin:10px 0 4px;font-size:14px">Chuyển Sử sách và gia bảo giữa các bản</h3><p class="muted" style="margin:0 0 6px">Sử sách và gia bảo lưu trong trình duyệt theo từng địa chỉ trang, và bản admin tách riêng bản chính. Dùng để chuyển sang nơi khác hoặc lấy lại gia bảo từ file save cũ.</p>
   <div class="choices"><button class="btn" data-mex>Xuất Sử sách</button><label class="btn" style="cursor:pointer">Nhập Sử sách hoặc file save<input type="file" accept=".json,application/json" data-mim style="display:none"></label><button class="btn ghost" data-back>Quay lại</button></div>`,false,'menu');
  M.querySelector('[data-back]').onclick=mainMenu;
  M.querySelector('[data-mex]').onclick=()=>{const blob=new Blob([JSON.stringify({bntgMeta:meta()})],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='bach-nien-the-gia_su-sach.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
  M.querySelector('[data-mim]').onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{let r;try{r=metaImport(JSON.parse(rd.result))}catch(er){r='Không đọc được file này.'}infoPopup(null,'Sử sách','Nhập xong',esc(r),()=>setTimeout(historyMenu,0))};rd.readAsText(f)}}
/* d9.6: nhập Sử sách (file xuất) hoặc file save: gộp gia bảo và các kết đã đạt vào kho hiện tại */
function metaImport(j){const m=meta();let nGb=0,nEnd=0;const I=gbItems();
  const addGb=id=>{if(I[id]){m.gb=m.gb||{};if(!m.gb[id]){m.gb[id]=1;nGb++}}};const addEnd=id=>{if((window.D.ENDINGS||[]).some(x=>x.id===id)){m.end=m.end||{};if(!m.end[id]){m.end[id]=1;nEnd++}}};
  if(j&&j.bntgMeta){const o=j.bntgMeta;Object.keys(o.gb||{}).forEach(addGb);Object.keys(o.end||{}).forEach(addEnd);m.flags=Object.assign({},o.flags||{},m.flags||{});if((o.hist||[]).length&&!(m.hist||[]).length)m.hist=o.hist}
  else if(j&&(j.gbNew||j._mes||j.people)){(j.gbNew||[]).forEach(addGb);(j.gb||[]).forEach(addGb);Object.keys(j._mes||{}).forEach(addEnd);if(j.ending&&j.ending.id)addEnd(j.ending.id)}
  else return 'File này không phải Sử sách hay file save của game.';
  metaSave(m);return `Đã thêm ${nGb} gia bảo và ${nEnd} kết cục mới vào Sử sách của trình duyệt này.`}

function gbGiveMid(...a){return ENGX.fn.gbGiveMid(...a)}
const G={totalIncome:()=>totalIncome(),romOk:c=>romOk(c),romP:c=>romP(c),ROM_OPEN:()=>ROM_OPEN,np:{new:npNew,get:npGet,age:npAge,taken:npTaken,card:npCard,pseudo:npPseudo},gbGiveMid,matchmaker,pickKin,kinList,landDelta,landLose,landOk:()=>landRight(),led:LEDAPI,inKinh,homeP,npc:{boss:npcBoss,add:npcAdd,cmp:seatCmp,ab:myAb},fam:{ens:famEnsure,person:famPerson,name:famName,heir:famHeir,year:famYear},pmBlock,pmOpen,romMarry,proj:{led:projLed,n:projN,size:projSize,on:projOn,def:projDef,start:projStart,cost:projCost,why:projWhy},law:{case:lawCase,get:LAWM},mem:{set:memSet,has:memHas,get:memGet,add:memAdd,clear:memClear},mmn,mmt,arc:{ARC,def:arcDef,start:arcStart,get:arcSt,add:arcAdd,flag:arcFlag,fork:arcFork,locked:arcLocked,log:arcLog,end:arcEnd,finish:finishGame,pool:arcPool,unlocked:unlockedKey,metaFlag},cname,cnameU,cHeadFull,R,pick,chance,clamp,fmt,esc,fx,fxAll,roll,prob,later,age,nameOf,spouseOf,kidsOf,alive,home,married,stg,season,month,tierIdx,tierName,hasJob,grantTitle,tuocNote,tuocCheck,landCost,hauBo,mkSpouse,ts:{end:()=>{S.usurp=null;S.usNo=S.t+R(240,480)},crown:usCrown,U:usU,start:usStart,add:usAdd,next:usNext,win:usWin,abandon:usAbandon,fail:usFail,crown:usCrown,N:US_N,steps:US_STEPS,stepsOf:usSteps,actors:usActors,
  force:(path,who)=>{const a=who||head();S.usurp=null;return usStart(path,a,true)},hauSu,noPath:(path)=>{(S.usNoP=S.usNoP||{})[path]=S.t+R(240,480)}},vua:{d:()=>dynEns(),type:kingT,TN:KT_N,txt:thoiTheTxt,die:kingDie},than:{has:thanHas,holder:thanHolder,T:THAN,ok:thanEligible,grant:thanGrant,fail:thanFail,tm:tmOf},ch:{raid:warRaid},tinh:{ok:romOk,p:romP,partner:romPartner,marry:romMarry,elope:romElope},br:{far:farBranch,at:brAt,lead:branchLeader},rel:{info:rinfo,refs:relRefs,yieldOpts,win:relWin,lose:relLose,book:relBook,GP,MAR_N,bandN:relBandN,stand:xgStand,bySur:clanBySur,ens:relEns},qt:{autoSplit,rv:{add:n=>{S.rv=S.rv||{h:0,cd:{}};S.rv.h+=n},get:()=>(S.rv&&S.rv.h)||0},of:qtOf,add:qtAdd,join:qtJoin,log:qtLog,court,facN,FAC,FACK,CRIME_N,level:qtLevel,framed:qtFramed,sentence:qtSentence,truDi,fall:facFall,dismiss:qtDismiss,expel:p=>doExpel([p],true),newBranch,becomeHead,clanQuan,ruleSlots,addRule},mkPerson,addStat,setJob,
  S:()=>S,P,D:window.D,JOBS,RANKS,TUOC,ROUTES,routes,REGIONS,relOf,addRel,kin,subOf,ensurePersona,HABITS,TRAITS,CROPS,GOODS,OFFICES,BIZ,isOfficialFamily,log,enqueue,die,mm,money:()=>S.money,fame:()=>S.fame,fmtMoney:money,
  head,isHead,has,addTrait:addTraitEv,removeTrait,traitsOf,shiftAx,axv,skv,addSk,addHabit,dropHabit,cutVice,vlv,isVice,viceOf,axLabels,outsiderName,mkGiven,fullOutsider,inClan,adopt,enlist,wipeClan,assignPost,nguOpen,nguInvite,voEnlist,appoint,postOf,offState,quitOffice,seatName,rankTxt,provN,seatOfC,isOff,famOf,followers,bizOf,priceOf,mk,lone,noble,famLuck,clanTuoc,
  hhOf:c=>HH(c.hh),mainHH,HOMES,LIFE,setAway:(c,a)=>{c.away=a},childOf,doBirth,newHH:(c,home)=>newBranch(c,home,0),
  unlockCrop:k=>{if(!S.farm.unlock.includes(k)){S.farm.unlock.push(k);log(`Gia tộc có thêm giống ${CROPS[k].n.toLowerCase()}.`,'gd');return true}return false},
  _v61:{prefFocus,becomeHead,econMonth,brkPaths,brkStart,thoPopup,teachPopup,vacantPopup,moveOutPopup,rewardPopup,askGopPopup,askParentPopup,bossRaisePopup,sellBiz,openBizPopup,offHolder,prefFocus,kidWish,startLv,branches,newBranch,msPopup,pageCosngoi,econEst},
  kidAdj,gain,charge,canPay,fundOf,inMain,clanKeeps,branchLeader,purse:c=>c.purse,
  tierIdx,season,famePromo,clanLv,selfLv,FAME_CLAN,FAME_SELF,
  kho:()=>S.kho,war:()=>S.war,epi:()=>S.epi,expandBiz,gameOver,openBiz,homeLv:()=>HH(mainHH()).home,healthMul,lifeLv:()=>HH(mainHH()).life,fmtMoney:money,relation,jobName,matchmaker,canOwn,mkStaff,staffEff,stfRecruitKin,stfRehire,ROLES,bizDetail,bizVacant,bizStaffInfo,staffTick,staffDie,stAge,isHead,
  protect,protName,obey,comeHome,marryOut,confer,ctRank,ctPending,mkMatch,standOf,innate,divorce,lyPopup,gateCap,hardCap,titleOf,stripHonors,cheer,jobFit,laborOk,working,selfEmp,remarryOk,adoptOk,setLove,settleEstate,kidCap,inClanP:inClan,rule,cf,addTraitP:addTrait,
  _v63:{fleePopup,fleeTargets,w_wed,w_gift,w_peace,w_spoil,w_front,w_damp,w_khoFee,mapSVG,w_ensure,w63Month,doMove,movePopup,locName,locP,routes63,w_clans,w_clan,w_news,w_shock,w_startWar,w_endWar,w_home,w_dis,w_tension,w_clansYear,w_mo,w_closed,moveCost,w_ourKind,w_jobKind,homeNat,w_label,leaveJob,sickPopup,get mapProv(){return mapProv},TIERN63,CJOB63,CTR63,VILL63},
  _v633:{HOUSE_DEF,hdef,house,houseName,houseRel,houseAlly,houseKid,vil,vilLog,vd,vAdd,kPow,vFlag,vStance,vilRoutes,vilReady,vilEnd,vilStart,vilQuan,vilFighters,vilYears,vPick,pickWho,KIEN,DUY,KRANK,achieve,cf,vBranch,vFi,VBR,hinfo,hnear,houseRefs,giftNorm,w_wed,w_mo,NEAR_MO,HOUSE_TIER},
  _v62:{willPopup,chunoPopup,debtTick,expelPopup2,doExpel,tumatPopup,oanPopup,tranhviPopup,ruleSlots,ruleWhy,addRule,dropRule,keugoiPopup,thiencoPopup,gateCheck,ttlPopup,wishPick,wishScore,obey,ctxOk,CTX,v62Month,v62Year,loveTick,outsTick,divorcePopup,vuotsinhPopup,rulepropPopup,ruleforcePopup,rulechgPopup,pieceF,jobDig,minDig}};
/* v6.4.1.1: cổng riêng cho trang admin (admin.js). Bản thường không dùng tới */
if(window.BNHELP)window.BNHELP.bind({S:()=>S,log,G});
if(window.BN_VQ){window.BN_VQ.bind(G);G.vq=window.BN_VQ}
if(window.BN_CD){window.BN_CD.bind(G,{offState,seatWh,seatTm,seatName,holderNp,npGet,officerDepose,mkHolder,famEnsure,famPerson,court,qtOf,qtAdd,qtJoin,qtLog,memP,dynEns,inKinh,placeOf,OFFICES,DX,FAC,FACK});G.cd=window.BN_CD}
if(window.BN_TL){window.BN_TL.bind(G);G.tl=window.BN_TL}
if(window.BN_BIET){window.D.GOODS=GOODS;window.BN_BIET.bind(G)}
G.hdef=hdef;G.npHouse=npHouse;
if(window.BN_TK){window.BN_TK.bind(G,{famEnsure,qtAdd,qtOf,qtJoin,memP,famPerson,court,officerDepose,npGet,npFam,npHouse});G.tk=window.BN_TK}
if(window.BN_CT){window.BN_CT.bind(G,{w_cause:(i,mo)=>ENGX.fn.w_cause(i,mo),w_tension:mo=>w_tension(mo),w_news,w_rel,w_endWar,seatWh,seatTm,leaveSeat,npGet,startMove,qtAdd});G.ct=window.BN_CT}
window.D.curNat=()=>(S&&S.loc&&PROV[S.loc.p])?PROV[S.loc.p].nat:'trieu';
G.brief=personBrief;Object.assign(G,{seatTm,seatWh,phTxt,voCapTen:c=>ARMY[c.flags.voCap!=null?c.flags.voCap:3][0],goOut,thiGan,rvKin,rvHo,mkMatch,landMat,landTot:()=>landTotal(),veKinh,voThiNhanh,askOk,traders,vacantSeat,seatFree,takeSeat,ctRank,ctName:(c,k)=>{const t=ctRank(c,k);return t>=0&&window.D.STITLE[k][t]?window.D.STITLE[k][t][1]||window.D.STITLE[k][t][0]:''},officeChurn,seatMan:(k,n)=>{const st=S.off&&S.off[k];if(!st||st.vac||st.holder||st.n!==n)return null;const p=holderNp(st);if(!p.vai||!p.vai.length)p.vai=['quan'];if(!p.st){const t=Math.round(clamp(st.ab||60,30,125));p.st={tri:t,vo:R(20,60),mi:R(35,70),eq:Math.round(clamp(t-10+R(-8,8),20,120))}}p.ky=p.ky||[];p.past=p.past||[];p.on=p.on||0;p.oan=p.oan||0;if(p.rel==null)p.rel=0;if(!p.nghe)p.nghe='quan đang giữ chức '+seatName(k);if(!p.sub&&G.npc&&G.npc.deepen){try{G.npc.deepen(p,{vai:p.vai,tier:Math.min(6,2+Math.floor((seatTm(k).r||0)/2)),nghe:p.nghe})}catch(e){}}if(!p.loc){const w=seatWh(k);if(w)p.loc=w.p}return p},seatPush:(k,why)=>{const st=S.off&&S.off[k];if(!st||st.vac||st.holder)return false;officerDepose({st},why);delete st.np;return true},buyOffice:{why:buyOfficeWhy,pay:buyPay,chance:buyChance,year:muaYear,price:()=>bribePrice(0)},bribe:{use:useBacker,price:bribePrice,backer:bribeBacker,ok:bribeOk,MAX_FREE:BRIBE_MAX_FREE},talent:c=>{if(!c)return false;try{if(pot(c,'tri')>=90||pot(c,'vo')>=90)return true;if(tsum(c,'exam')>=5||tsum(c,'growAll')>0)return true;const u=tsum2(c,'capUp');return Object.values(u).some(x=>x>0)}catch(e){return false}},candReg:(p,rel)=>{if(p){p._cand=1;if(rel)p._relTxt=rel;CAND[p.id]=p}return p},proFix,npTakeSeat,npFreeSeat,npSeatLost,potLine,placeOf,houseFor,houseSur,localOfficer,officerDepose,houseRel:(id,d)=>houseRel(id,d),provName:p=>provN(p)});G._adm={t2:{exileEnd,voThiNhanh,homeWhy,nhaKinhHop,doMove,moveTick,offState,gheHon,officeTick,landTot:()=>landTotal(),oNhaChan:(c,e)=>G.dt.oNhaChan(c,e),tuoiTho:(p,a)=>laoNam(p,a),laoHs,tuocCheck,grantTitle,monthTickFn:()=>{if(ENGX.fn.congMonth)ENGX.fn.congMonth()},moodTarget,lqYear,monthlyPerson,mm,mmCtx:(e,c,f)=>{const p=MMCTX,w=MMWHO;MMCTX=e;MMWHO=c;try{return f()}finally{MMCTX=p;MMWHO=w}},laViecQuan,ctTick,weddingPopup,doBirth,advance,showNext:()=>nextPopup(),becomeHead,moveBlock,achieve,phamSeats,eligible,arcMonth,assignPost,canPromote,noiGhe,officePopup},noi:{homeCost,homeUp,truongO,income,personalSpend,schoolPopup,schoolAuto,healthMul,kidLearn},brief:personBrief,xYear,xfn:ENGX.fn,tradeProbe:(c,tr)=>tradeReturn(c,tr,true),tradeRoutes:()=>routes(),tradePrice:g=>priceOf(g),wishPick,meets,setJob,JH_G,bigAvail:c=>bigAvail(c),bigDone:c=>bigDone(c),bigStart:(c,id)=>{const b=BIGS.find(x=>x.id===id);c.viec={id:b.id,start:S.t,end:S.t};},gbApply,avatarSVG,deathPopup,clanSupport,metaImport,phamSeats,letterLv,letterAdd,letterDue,letterLines,startScreen,historyMenu,personalSpend,crRes,wp:{year:wpYear,list:WP,card:wpCard,win:wpWin},openSheet,led:LEDAPI,isCtrl,rivalNote,holderGrudge,offState,purgeYear,seatTm,promoWhy,assignPost,bacOf,tigOk,land:()=>({tot:landTotal(),fld:farmArea(),clr:clrN(),use:projUsedAc(),wild:wildAcres(),right:landRight()}),pageRuong,farmMonth,projWhy,projDef,projSize,toEst,income,prob,monthlyPerson,kidLearn,natOf,pot,growDim,growStat,natGrowth,SCHOOL,mkPerson,childOf,waitTick,waitFill,pickSeats,termAuto,officePopup,canPromote,lawPopup,lawCase,lawApply,projStart,projMonth,projYear,projOn,arcStart,arcEnd,arcMonth,arcPool,finishGame,worldInit,historyMenu,metaEnd,migrate,rivalTick,hhSweep,schoolAuto,doBirth,enqueue,isCtrl,autoSplit,farBranch,branchName,DX,seatWh,newBranch,dischargePopup,whereP,lqSync,isArmyKid,kinhOff,postPopup,assignPost,eligibleWhy,previewScore,advance,render,renderTop,save,nextPopup,closeModal,modalOpen,eligible,EVENTS:()=>EVENTS,EVMAP:()=>EVMAP,migrate,
  slot:id=>ENGX.slot(id),rai:ENGX.rai,xMonth,
  getSel:()=>sel,setSel:v=>{sel=v},running:()=>running,speed:()=>speed,setRun:(r,sp)=>{running=!!r;if(sp)speed=sp;renderTop()},
  setS:st=>{S=st;sel=P(sel)?sel:S.head;O.hidden=true;M.innerHTML='';render();nextPopup()},page:()=>page,ensurePersona};
{const X={get S(){return S},R,chance,log,alive,inClan,P,head,later,enqueue,mm,mmF,nameOf,shuf,pick,clamp,provN,qtLog,age,fx,esc,money,dateStr,openModal,closeModal,infoPopup,inKinh,BIGS,get M(){return M},get EVENTS(){return EVENTS},get EVMAP(){return EVMAP},get DRY(){return DRY},get RELTR(){return RELTR},get mapProv(){return mapProv},get mapSel(){return mapSel},get qKind(){return qKind},get qOpenB(){return qOpenB},get qOpenT(){return qOpenT},get qProv(){return qProv},EC:{assignPost,holderNp,rivalNote,seatCands,bacOf,tigOk,barReason,kinPosts,myAb,gnTien,GIA_NHAN,discharge,nhaKinhHop,HOMES,homeWhy,incThem,voThiNhanh,isCtrl,retirePopup,ARMY_TRI,TUOC_PAY,tuocCheck,tuocNote,startMove,kidsOf,placeOf,matchmaker,mkGiven,nextPopup,truongO,tenTruong,dutTinh,schoolAuto,homeCost,homeUp,traders,mainHH,alive,inClan,isCtrl,esc,HH,P,RULES,chance,nextPopup,money,mm,enqueue,head,G,addRel,leaveSeat,setJob,addStat,log,nameOf,choicePopup,dOf,tuocCheck,cf,landDelta,age,WP,openModal,metaEnd,qtLog,infoPopup,gbLine,finishGame,tierNow,clamp,memSet,hdrEv,TIERS,famLine,closeModal,projOn,inheritTitle,inMain,fmt,fundAdd,spouseOf,gameOver,usU,usSteps,bar,US_N,shuf,usActors,R,clanSupport,court,US_COST,qtOf,qtSentence,qtAdd,kType,tmOf,home,homeP,PROV,US_START,usTarget,pmOpen,ARMY,thanHolder,elderOf,kin,relOf,isHead,canPunish,VWORK,vlv,ensurePersona,axv,VICES,rule,addHabit,HABITS,isVice,dropHabit,TK,tierIdx,married,KIN_N,FAME_SELF,cutVice,fx,shiftAx,VTXT,tsum,ledAdd,memAdd,yrs,qtDismiss,qtConfiscate,QT,die,LAWM,memHas,ROLES,stAge,ageEff,stfSnap,stfRemove,BIZ,stfEvent,STACC,stfHazard,BIZX,pick,wealth,giftRecent,M,save,vget,FAR_RE,BRK100,hashN,gateCap,charge,BRK_MID,SN,window,nextGate,hardCap,has,addTrait,achieve,dynEns,provN,relW,mkGiven,SURN,FACK,famProvs,inKinh,baseFollow,mkCfg,FM_CAP,projOf,projAc,wildAcres,projDef,projCost,projLed,projK,projN,projCap,HOUSE_DEF,termYears,house,hdef,relBase,houseName,clanSucc,w_news,hnear,outsiderName,w_mo,NEAR_MO,w_closed,SEATS,w_clans,I,hinfo,HOUSE_TIER,REGIONS,houseRelTxt,staffEff,skv,viceWork,offV,season,thanHas,staffTick,raiseReq,month,relJob,relNames,jobM,BM_NEED,JOBS,qlOf,QL_NEED,ownPerson,fundGet,stHealthTxt,ROLE_ST,bizOwnName,expandWhy,WPOL,bizHH,mgrWhy,jobName,MGR_QL,render,modalOpen,hirePopup,confirmBox,expandBiz,sellBiz,becomeChu,qtH,facN,CRIME_N,clanQuan,courtTick,mkStaff,wageFor,prob,popOpt,runOpt,letterAdd,letterLvEv,stt,AXKW,kidsOf,newBranch,ENGX,AUTO_K,vioOf,ruleG,obey,optOk,optTook,ruleHit,bizOf,wishOf,meets,jobFit,passion,interviewPopup,pathPopup,working,JOBMETA,growStat,gbItems,meta,U2,seatOfC,GPK,rinfo,w_genClan,LED_CAP,memP,mFind,LAB_RULES,MEM_CAP,ARC,arcSt,metaFlag,houseAlly,vilQuan,vilFighters,kPow,vAdd,KIEN,DUY,vWPick,KPOW,D_ok,vilReady,VBR,pickWho,routes,KRANK,cardInfo,avatarSVG,npGet,ID_N,ID_P,npCard,TRAITS,axLabels,setLabel,expressed,innateMap,innateGenes,catchUpYoung,capOf,viceAlert,BORDER,VILL63,w_sea,homeNat,NAT,w_rel,pairName63,DIS,disActive,clanLv,mmt,COMPOUND_SUR,HOUSE_TITLE,CTR63,cHeadFull,cname,GOODS,locP,mk,moveBlock,locName,w_label,dateStr,w_clan,giftPopup,giftNorm,cnameU,w_wealthTxt,NPCJ63,npcLv,w_kidJob,CJOB63,mkMatch,mkSpouse,marryOut,w_ensure,expenses,headBSync,w633Month,ctierC,relation,selfPerks,TUOC,ctChips,isOff,awayText,realTraits,traitChip,habChips,viceChips,axChips,statBlock,STATS,natOf,awayFromHome,whereP,keepTxt,offOf,CLANOFF,obeyWord,willTxt,thoughts,income,sideIncome,postOf,QST_N,selfEmp,pieceJob,nextReq,SCHOOL,bigAvail,BIGS,promoWhy,canOwn,canOpenAny,bizSkillWhy,OFFJ,EXAM_N,prefFocus,sideInc,FOCUS,affordFocus,focusCost,focusHold,loveNow,remarryOk,HOMES,hhCount,loveWord,wantsKid,spList,spTag,relWord,hKeep,mmn,viceOf,viceBy,SM,earnOf,mapSVG,tierName,tierScore,fameWhy,famLuck,TUOC_CONG,TIER_GATE,perksCard,thoiTheCard,famCard,usCard,wpCard,courtCard,CTRL_N,ctrlLv,uyWord,ensureEcon,EXPECT,econEst,clanKeeps,FLOWN,hhExpense,homeSVG,LIFE,GOP,clanFormed,offHolder,offOk,branches,branchLeader,vacantHomes,bookSweep,booksOf,landTotal,farmArea,clrN,projUsedAc,allocated,CROPS,landRight,landCost,toEst,TOLV,REG,projCard,priceOf,maxTrips,inPost,DX,seatWh,followers,seatTm,seatName,rankTxt,phTxt,OFFICES,RANKS,SALARY,offState,w_provPanel,w_situation,bizCalc,bizStaffInfo,clanTuoc,RULEREQ,RULEX_CONFLICT,vioAdd,RULE_HATE,dropRule,addRule,houseSur,npAge,npNew,FUNRE,CTX,protect,laborOk,ctStat,STITLE,ctRank,confer,ctEvents,CT_P,uid,rollGenes,rollTraitGenes,randomTraits,pot,innateStats,ensureNat,rollHealthTitle,NPC_TC,sphAdd,inlawLink,MS,STARTJOBS,jobOk,fitPick,setLove,usedGivens,MMID,FMID,MGIV,FGIV,standOf,miLoss,MTAL,innate,mjobFor,setNpcJob,STF_KEY,staffInit,KT_N,famEnsure,crRes,famPerson,ERA_A,ERA_B,famReign,dynSnap,later,crMonth,kingT,fundOf,kidCap},yearly:ENGX.yearly,monthly:ENGX.monthly,rai:ENGX.rai,slot:ENGX.slot,fn:ENGX.fn};(window.ENGX||[]).forEach(f=>{try{f(X)}catch(e){console.error(e)}});Object.assign(G._adm,ENGX.fn)} /* d9.10: nạp engine-x.js */
/* d.1.5.83 (chủ dự án 3/12: nâng admin để định đoạt ván và test sâu): bộ công cụ cho admin.js */
G._adm.tool={
  seatName:k=>{try{return seatName(k)}catch(e){return k}},
  /* mọi ghế của nước đang ở (kể cả ghế chưa tạo sổ): không tạo sổ khi chỉ liệt kê */
  seats:()=>{const out=[];for(const tid in OFFICES){let ks=[];try{ks=DX.seatKeys(tid)}catch(e){}ks.forEach(k=>{const w=seatWh(k),Tt=seatTm(k),st=S.off&&S.off[k];out.push({k,name:seatName(k),p:w?w.p:null,pn:w?provN(w.p):'',r:Tt?Tt.r:null,ar:Tt?Tt.ar:null,mil:!!(Tt&&Tt.mil),vac:!!st&&!!st.vac&&!st.holder,moi:!st,holder:st&&st.holder||null,hn:st&&st.holder?(P(st.holder)?nameOf(P(st.holder)):'?'):(st&&st.n)||''})})}return out},
  /* đặt người vào ghế bằng mọi giá: đuổi người đang ngồi (người nhà hoặc NPC), đổi nghề cho hợp */
  seatForce:(c,k)=>{const st=offState(k);if(!st)return 'Không có ghế này.';
    if(st.holder&&st.holder!==c.id){const o=P(st.holder);if(o&&o.dead==null){leaveSeat(o);setJob(o,'none')}}
    else if(!st.vac&&!st.holder){try{officerDepose({st},'admin');delete st.np}catch(e){}}
    st.holder=null;st.vac=true;
    const Tt=seatTm(k);if(Tt.mil){if(c.job!=='quan_ngu')setJob(c,'quan_ngu');c.lv=Tt.ar}else if(c.job!=='quan')setJob(c,'quan');c.exam=null;
    return assignPost(c,k,true)?'':'Không đặt được.'},
  leave:c=>{leaveSeat(c);return ''},
  setLoc:(p,t)=>{if(!PROV[p])return 'Không có tỉnh '+p;S.journey=null;w_setLoc(p,t||0);nhaKinhHop();return ''},
  setJob:(c,id)=>{if(!JOBS[id])return 'Không có nghề '+id;setJob(c,id);return ''},
  kill:(c,why)=>{die(c,why||'admin cho mất');return ''},
  head:c=>{becomeHead(c);return ''},
  quanXa,mainHH:()=>mainHH(),whereP:c=>whereP(c),noiGhe:c=>noiGhe(c)
};
Object.assign(G,{qtvNho,curEvSet,qtOf:c=>qtOf(c)});
window.BNTG=G;
buildEvents();

/* ================= khởi động ================= */
function start(data){
  if(data&&data.S&&!data.S.over){S=migrate(data.S);sel=data.sel||S.head;page=data.page||'giapha';running=false;centerNext=true;render();nextPopup()}else mainMenu();
}
if(window.claude&&window.claude.hot&&window.claude.hot.snapshot)window.claude.hot.snapshot(()=>({S,sel,page}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
})();
