/* Bách Niên Thế Gia · d.1.5.97 · ĐOÀN NGƯỜI CÓ LỘ TRÌNH (chủ dự án 7/12, Tin 39: "làm tiếp đợt tiếp theo"; đợt 3 của mục 10 ý 43:
   "NPC và sự kiện có lộ trình (thương đoàn, quan đi nhậm, sứ giả, toán cướp, đệ tử phái) gặp người chơi ở giao điểm"; thêm tào vận theo Tin 33 còn thiếu).
   Một việc duy nhất: các đoàn người đi trên đường thật của bản đồ, mỗi tháng một quãng; đi vào khu nhà mình đang ở thì nhà gặp (một hộp, mỗi đoàn một lần).
   Loại đoàn:
     buon  thương đoàn giữa hai thành, chủ đoàn là thương nhân thật (tạo khi gặp)
     quan  quan đi nhậm: người thật đang ngồi một ghế văn ở xa kinh, đi từ kinh tới nơi nhậm
     su    sứ đoàn nước khác lên kinh nước mình (hoặc sứ nước mình đi sang)
     cuop  toán cướp của một ổ cướp thật (BN_TL) đi đánh phá khu kề; sức theo ổ cướp
     phai  đệ tử một môn phái thật (BN_TL) đi làm việc của phái
     tao   tào vận: lương thuế chở về kinh (engine-tg.js giao số thóc); qua khu có ổ cướp mạnh có thể bị cướp, tới nơi mới vào kho kinh
   Sổ S.wlo = {l:[đoàn], n, gap: tháng nhà gặp gần nhất}. Mỗi đoàn: {id, loai, tu, muc, dg (đường như đạo quân), di, t0, gap, ...}.
   Mọi con số là tao chọn, chưa chơi tay. Xuất: window.BN_WLO = {month, ds, taoVan, cua, LOAI}. */
(function(){
let X=null;
const S=()=>X&&X.S;const G=()=>X.EC.G;const WD=()=>window.D.WORLD;const P=()=>window.D.PROV;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const pick=L=>L[Math.floor(Math.random()*L.length)];
const tenN=n=>(window.D.NAT[n]||{}).n||n;const tenP=p=>(P()[p]||{}).n||p;
const so=()=>{const s=S();if(!s)return null;if(!s.wlo)s.wlo={l:[],n:1,gap:-99};return s.wlo};
const thang=()=>(S().t%12)+1;
const ke=p=>(window.D.ADJ[p]||[]).map(z=>z[0]);
const KK=p=>{try{const k=G().kt.ensure?G().kt.ensure():S().kt;return k&&k.k&&k.k[p]}catch(e){return null}};
const NO=n=>{try{return G().kt.N(n)}catch(e){return null}};
const kinhCua=n=>Object.keys(P()).find(p=>P()[p].nat===n&&P()[p].k==='kinh');
const LOAI={buon:{n:'Thương đoàn',moi:0.35},quan:{n:'Quan đi nhậm',moi:0.18},su:{n:'Sứ đoàn',moi:0.06},cuop:{n:'Toán cướp',moi:0.14},phai:{n:'Đệ tử môn phái',moi:0.12},tao:{n:'Đoàn tào vận',moi:0},pchien:{n:'Đệ tử phái xuất chiến',moi:0}}; /* d.1.5.121: pchien do world-phaichien.js xuất khi hai phái đánh nhau */
const TOI_DA=14;

/* ---------- đường đi (như đạo quân) ---------- */
function duong(tu,muc){const r=window.D.route&&window.D.route(tu,muc,thang());if(!r||!r.di||r.di.length<2)return null;const W=WD();let pts=[];
  for(let i=1;i<r.di.length;i++){const seg=W.road(r.di[i-1],r.di[i])||[];pts=pts.concat(i>1?seg.slice(1):seg)}
  const a=W.thanhOf(tu),b=W.thanhOf(muc);if(a)pts.unshift([a.x,a.y]);if(b)pts.push([b.x,b.y]);if(pts.length<2)return null;
  const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  return {pts,cum,len:cum[cum.length-1],thang:Math.max(1,r.thang),di:r.di}}
function diem(o){const {pts,cum}=o.dg;const d=o.di;if(d<=0)return pts[0];for(let i=1;i<cum.length;i++)if(cum[i]>=d){const u=(d-cum[i-1])/Math.max(1e-6,cum[i]-cum[i-1]);return [pts[i-1][0]+(pts[i][0]-pts[i-1][0])*u,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*u]}return pts[pts.length-1]}
function khuTai(o){const [x,y]=diem(o);return WD().ownerAt(x,y)}

/* ---------- sinh đoàn ---------- */
const nhaP=()=>{const s=S();return s&&s.loc&&!s.journey?s.loc.p:null};
/* bốn phần mười số đoàn chọn đường đi ngang khu nhà mình để nhà có dịp gặp */
function capQua(home,loai){if(!home)return null;const vong=new Set([home]);let rim=[home];for(let k=0;k<2;k++){const nx=[];for(const p of rim)for(const q of ke(p))if(!vong.has(q)){vong.add(q);nx.push(q)}rim=nx}
  const L=[...vong].filter(p=>p!==home);for(let i=0;i<8;i++){const a=pick(L),b=pick(L);if(!a||!b||a===b)continue;if(loai==='buon'&&(!WD().thanhOf(a)||!WD().thanhOf(b)))continue;const r=window.D.route(a,b,thang());if(r&&r.di&&r.di.includes(home))return [a,b]}return null}
function moi(loai){const s=S(),w=so();const home=nhaP();const nat=home?P()[home].nat:'trieu';let tu=null,muc=null,ex={};
  if(loai==='buon'){const qua=Math.random()<0.6?capQua(home,'buon'):null;if(qua)[tu,muc]=qua;else{const L=Object.keys(P()).filter(p=>WD().thanhOf(p));tu=pick(L);const kk=ke(tu).concat(...ke(tu).map(ke)).filter(q=>q!==tu&&WD().thanhOf(q));muc=pick(kk)}
    ex={hang:pick(['tơ lụa','trà','muối','gốm sứ','thuốc bắc','sắt','vải bông','hương liệu','ngựa','giấy mực']),xe:R(8,40)}}
  else if(loai==='quan'){const kinh=kinhCua(nat);if(!kinh||!X.EC.offState)return null;const O=window.D.OFFICES;const L=[];
    for(const tid in O){const T=O[tid];if(T.mil||(T.r||0)<2)continue;for(const k of (window.D.seatKeys(tid,nat)||[])){const wh=window.D.seatWhere(k);if(wh&&wh.local&&P()[wh.p]&&wh.p!==kinh)L.push(k)}}
    const qua=home?L.filter(k=>{const r=window.D.route(kinh,window.D.seatWhere(k).p,thang());return r&&r.di&&r.di.includes(home)}):[];
    let k=null;for(let i=0;i<6&&!k;i++){const c=pick(qua.length&&Math.random()<0.6?qua:L);if(!c)break;const st=X.EC.offState(c);if(st&&!st.vac&&!st.holder)k=c}
    if(!k)return null;tu=kinh;muc=window.D.seatWhere(k).p;ex={key:k}}
  else if(loai==='su'){const kinh=kinhCua(nat);const ngoai=Object.keys(window.D.NAT).filter(n=>n!==nat&&kinhCua(n));if(!kinh||!ngoai.length)return null;const n2=pick(ngoai);if((S().w.wars||[]).some(z=>[z.a,z.b].includes(n2)&&[z.a,z.b].includes(nat)))return null;tu=kinhCua(n2);muc=kinh;ex={nuoc:n2}}
  else if(loai==='cuop'){const T=window.BN_TL;if(!T)return null;const L=T.song().filter(f=>(T.LOAI[f.loai]||{}).nh==='cuop'&&f.pow>=25&&P()[f.p]);const gan=L.filter(f=>home&&(f.p===home||ke(home).includes(f.p)));const f=pick(gan.length&&Math.random()<0.5?gan:L);if(!f)return null;tu=f.p;
    const dich=ke(f.p).filter(q=>P()[q]);muc=home&&dich.includes(home)&&Math.random()<0.5?home:pick(dich);ex={fz:f.id,ng:R(20,60)+Math.round(f.pow)}}
  else if(loai==='phai'){const T=window.BN_TL;if(!T)return null;const L=T.song().filter(f=>(T.LOAI[f.loai]||{}).nh==='vo'&&P()[f.p]);const f=pick(L);if(!f)return null;tu=f.p;const qua=Math.random()<0.4?capQua(home):null;muc=qua&&qua[1]!==tu?qua[1]:pick(ke(f.p).concat(...ke(f.p).map(ke)).filter(q=>q!==f.p&&P()[q]));const W=window.BN_WPHAI;const sc=W&&f.sect!=null?((S().wr&&S().wr.sects)||[]).find(z=>z.id===f.sect):null;const dd=sc?(W.top(sc,6,2).concat(W.top(sc,2,1))):[];const d0=dd.length?pick(dd):null;
    ex={fz:f.id,dti:d0?d0.i:null,dtn:d0?d0.n:null,ng:R(3,8),viec:pick(['đi đưa thư cho phái bạn','đi tìm một đệ tử bỏ trốn','đi dự đại hội ở phái bạn','đi thu phí bảo hộ dọc đường','đi rèn luyện, tìm người thử võ'])}}
  if(!tu||!muc||tu===muc)return null;const dg=duong(tu,muc);if(!dg)return null;
  const o=Object.assign({id:'l'+(w.n++),loai,tu,muc,dg,di:0,t0:s.t,gap:0},ex);w.l.push(o);return o}
/* tào vận (engine-tg.js gọi mỗi năm): chọn khu dư lương nhất trong nước làm bến xuất, chở số thóc tv về kinh; chưa tới thì kinh chưa có */
function taoVan(nat,kinh,tv){const w=so();if(!w||!tv)return false;const L=Object.keys(P()).filter(p=>P()[p].nat===nat&&p!==kinh);let best=null;for(const p of L){const x=KK(p);if(!x)continue;const v=x.kho/Math.max(1,x.can||x.dan||1);if(!best||v>best.v)best={p,v}}
  if(!best)return false;const dg=duong(best.p,kinh);if(!dg)return false;w.l.push({id:'l'+(w.n++),loai:'tao',nat,tu:best.p,muc:kinh,dg,di:0,t0:S().t,gap:0,thoc:tv,goc:tv});return true}

/* ---------- mỗi tháng ---------- */
function cuopTren(o,p){const T=window.BN_TL;if(!T||!p)return null;const f=T.o(p).find(f=>(T.LOAI[f.loai]||{}).nh==='cuop'&&f.pow>=35);return f||null}
function month(){const s=S(),w=so();if(!s||!w)return;
  /* sinh đoàn mới */
  if(w.l.length<TOI_DA)for(const k in LOAI){if(!LOAI[k].moi)continue;if(Math.random()<LOAI[k].moi/1.5){try{moi(k)}catch(e){console.error(e)}}}
  const home=nhaP();
  for(const o of w.l.slice()){
    const [x,y]=diem(o);const toc=(window.BN_WQ&&window.BN_WQ.tocDo)?window.BN_WQ.tocDo(x,y):1;const p0=khuTai(o);o.di=Math.min(o.dg.len,o.di+o.dg.len/Math.max(1,o.dg.thang)*toc);const p1=khuTai(o);
    /* tào vận qua khu có ổ cướp mạnh */
    if(o.loai==='tao'&&p1&&p1!==p0){const f=cuopTren(o,p1);if(f&&!o.mat&&Math.random()<f.pow/260){const mat=Math.round(o.thoc*(0.3+Math.random()*0.3));o.thoc-=mat;o.mat=(o.mat||0)+mat;f.pow=Math.min(100,f.pow+3);o.bi=f.id;
      if(X.EC.w_news)X.EC.w_news(`Đoàn tào vận về ${tenP(o.muc)} bị ${f.n} chặn cướp ở ${tenP(p1)}, mất khoảng ${mat.toLocaleString('vi-VN')} thạch.`,!!(home&&(home===p1||ke(home).includes(p1))))}}
    /* chiến sự cắt đường: đoàn tào vận đi vào khu đã không còn thuộc nước mình (bị chiếm, cắt đất) hay khu đang có giặc vây thì quay về, thóc trả lại kho bến xuất */
    if(o.loai==='tao'&&p1&&(P()[p1].nat!==o.nat||(window.BN_WQ&&window.BN_WQ.dao().some(a=>a.nat!==o.nat&&a.p===p1)))){const x=KK(o.tu);if(x)x.kho+=o.thoc;w.l=w.l.filter(z=>z!==o);
      if(X.EC.w_news)X.EC.w_news(`Đường tào vận về ${tenP(o.muc)} bị chiến sự cắt ở ${tenP(p1)}, đoàn thuyền quay về ${tenP(o.tu)}.`,!!(home&&P()[home].nat===o.nat));continue}
    /* giao điểm: đi vào khu nhà mình */
    if(home&&!o.gap&&(p1===home||p0===home)&&s.t-w.gap>=6&&o.t0!==s.t){const ai=nguoiGap(o);if(ai){o.gap=s.t;w.gap=s.t;X.enqueue('ev',ai.id,{ev:'wlo_'+o.loai,data:{lo:o.id}})}}
    if(o.di>=o.dg.len-0.5)toi(o)}}
function toi(o){const w=so();w.l=w.l.filter(z=>z!==o);
  if(o.loai==='pchien'&&window.BN_WPC)try{window.BN_WPC.toi(o)}catch(e){console.error(e)}
  if(o.loai==='tao'){const x=KK(o.muc);if(x)x.kho+=o.thoc;const ta=nhaP()&&P()[nhaP()].nat===o.nat;if(ta&&X.EC.w_news&&o.mat)X.EC.w_news(`Đoàn tào vận về tới ${tenP(o.muc)}, chỉ còn ${o.thoc.toLocaleString('vi-VN')} trên ${o.goc.toLocaleString('vi-VN')} thạch.`,false)}
  /* d.1.5.98 (Tin 41, phần .97 còn thiếu): toán cướp tới khu đích có thể bị chặn đánh (trật tự khu cao, hay nhà mình đã giữ đầu đường): ổ cướp mất sức thật; cướp được thì ổ mạnh thêm chút */
  if(o.loai==='cuop'){const x=KK(o.muc);const T=window.BN_TL;const f=T&&o.fz&&T.lay(o.fz);const pB=o.chan?0.6:cl(((x&&x.trat)||50)/100-0.4,0.05,0.5);
    if(Math.random()<pB){if(f)f.pow=Math.max(1,f.pow-(3+Math.floor(Math.random()*4)));if(x)x.trat=cl((x.trat||50)+1,0,100);if(X.EC.w_news&&nhaP()&&(o.muc===nhaP()||ke(nhaP()).includes(o.muc)))X.EC.w_news(`Toán cướp${f?' của '+f.n:''} sang ${tenP(o.muc)} bị đánh đuổi.`,o.muc===nhaP())}
    else{const lay=x?Math.round(x.kho*0.01*(o.ng/40)):0;if(x){x.kho=Math.max(0,x.kho-lay);x.trat=cl((x.trat||50)-1,0,100)}if(f)f.pow=Math.min(100,f.pow+1)}}
  if(o.loai==='buon'){const x=KK(o.muc);if(x)x.thinh=cl((x.thinh||50)+0.2,0,100)}}
/* người nhà ra mặt khi đoàn ghé: theo loại đoàn */
function nguoiGap(o){const s=S();const ok=c=>c&&X.inClan(c)&&c.dead==null&&!c.away&&X.age(c)>=16;const L=X.alive().filter(ok);const hd=X.P(s.head);const chu=ok(hd)?hd:L.sort((a,b)=>X.age(b)-X.age(a))[0];if(!chu)return null;
  if(o.loai==='buon'){const t=G().traders?G().traders().find(ok):null;return t||chu}
  if(o.loai==='phai'||o.loai==='pchien'){const v=L.filter(c=>X.age(c)<=40).sort((a,b)=>(b.vo||0)-(a.vo||0))[0];return v&&(v.vo||0)>=45?v:chu}
  if(o.loai==='quan'||o.loai==='su'){const q=L.find(c=>c.job==='quan'&&c.seat);return q||chu}
  return chu}

/* ---------- cho bản đồ và sự kiện ---------- */
const cua=id=>(so()&&so().l||[]).find(o=>o.id===id);
/* chỉ hiện đoàn ở khu nhà và khu kề; tào vận của nước mình thì hiện khi nhà có người làm quan */
function ds(){const s=S(),w=so();if(!s||!w)return [];const home=s.loc&&s.loc.p;const gan=new Set(home?[home,...ke(home)]:[]);const quan=X.alive().some(c=>X.inClan(c)&&c.job==='quan'&&c.dead==null);const nat=home&&P()[home].nat;
  return w.l.map(o=>{const [x,y]=diem(o);const p=WD().ownerAt(x,y);const thay=gan.has(p)||(o.loai==='tao'&&quan&&o.nat===nat);if(!thay)return null;
    const con=[[x,y]];const {pts,cum}=o.dg;for(let i=0;i<pts.length;i++)if(cum[i]>o.di)con.push(pts[i]);return {id:o.id,loai:o.loai,n:LOAI[o.loai].n,x,y,p,tu:o.tu,muc:o.muc,con,o}}).filter(Boolean)}

/* người thật cầm đầu đoàn (tạo khi nhà gặp, giữ suốt): chủ thương đoàn, chính vị quan đang giữ ghế, chánh sứ, đầu mục ổ cướp, đệ tử phái, quan áp tải */
function npOf(o,c){const g=G();{const ex=o.np&&g.np&&g.np.get?g.np.get(o.np):null;if(ex&&ex.ok!==0)return ex}let n=null;const T=window.BN_TL;const f=o.fz&&T?T.lay(o.fz):null;
  try{if(o.loai==='quan'){const st=X.EC.offState(o.key);const np=st&&X.EC.holderNp(st);const T=window.D.OFFICES[o.key.split('|')[0]];if(np)n=g.tie.adopt?g.tie.adopt(np,{vai:['quan'],nghe:(T?T.n:'quan')+' mới nhậm',tier:4,key:'off:'+o.key,why:'gặp trên đường đi nhậm'}):np}
  else if(o.loai==='buon')n=g.tie.ensure(c,{key:'wlo:'+o.id,vai:'thuong_nhan',nghe:'chủ thương đoàn buôn '+o.hang,tier:3,main:'eq',why:'gặp khi thương đoàn ghé qua'});
  else if(o.loai==='su')n=g.tie.ensure(c,{key:'wlo:'+o.id,vai:'khach',nghe:'chánh sứ '+tenN(o.nuoc),g:'nam',age:R(40,62),tier:5,main:'tri',why:'gặp khi sứ đoàn đi ngang'});
  else if(o.loai==='cuop')n=g.tie.ensure(c,{key:'wlo:'+o.id,vai:'quen',nghe:'đầu mục '+(f?f.n:'toán cướp'),g:'nam',age:R(25,45),tier:1,main:'vo',st:{vo:R(60,80)+Math.round((f?f.pow:40)*0.3)},why:'toán cướp đi ngang'});
  else if(o.loai==='phai'||o.loai==='pchien'){const W=window.BN_WPHAI;const sc=W&&f&&f.sect!=null?((S().wr&&S().wr.sects)||[]).find(z=>z.id===f.sect):null;const d=sc&&o.dti!=null?W.lay(sc,o.dti):null; /* d.1.5.99: người cầm đầu là đệ tử thật trong sổ phái */
    n=d?W.toNpc(sc,d,c,'đệ tử phái đi ngang'):g.tie.ensure(c,{key:'wlo:'+o.id,vai:'quen',nghe:'đệ tử '+(f?f.n:'môn phái'),age:R(19,32),tier:2,main:'vo',why:'đệ tử phái đi ngang'})}
  else if(o.loai==='tao')n=g.tie.ensure(c,{key:'wlo:'+o.id,vai:'quan',nghe:'quan áp tải tào vận',g:'nam',age:R(34,55),tier:3,why:'đoàn tào vận ghé bến'})}catch(e){console.error(e)}
  if(n)o.np=n.id;return n}
window.BN_WLO={month,ds,taoVan,cua,moi,LOAI,duong,khuTai,npOf,toi,get X(){return X}};
window.ENGX=window.ENGX||[];window.ENGX.push(x=>{X=x;if(x.EC.G)x.EC.G.wlo=window.BN_WLO});
})();
