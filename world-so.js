/* Bách Niên Thế Gia · d.1.5.94 · SỐ LIỆU TỪNG NƠI Ở (chủ dự án 5/12, CLAUDE.md mục 10 ý 43, Tin 23: "tất cả phải riêng, có chức năng cụ thể, code riêng").
   Một việc duy nhất: cho mỗi làng, trấn, thành trên bản đồ (D.WORLD.st) bộ số liệu thật, sinh ra từ sổ kinh tế khu (S.kt của engine-tg.js), không tự nhích ngẫu nhiên.
     làng, trấn: dân, mức sống, người đứng đầu (trưởng làng, xã trưởng, lý trưởng phường).
     thành (và kinh): thêm kho lương của thành, binh giữ thành, ngân khố thành, quan lại đang ngồi ghế ở khu, tường thành, cổng thành, sĩ khí quân giữ thành, dân vọng.
   Nguồn: dân nơi ở = dân khu × phần dân của nơi ấy (st.s, dựng lúc vẽ bản đồ). Tường thành chính = thành lũy khu (S.kt.k[p].thanh). Cổng thành giữ riêng ở S.wso.cong[p] (chiến sự làm hỏng qua hong()).
   Quan lại tác động khu mỗi năm (quanNam): quan giỏi giữ trật tự, thủy lợi, tường; quan liêm giữ lòng dân; quan tham, kém làm ngược lại. Không quan nào thì khu tự trôi về mức nền.
   Xuất: G.wso = {noi, khu, quan, hong, cong, quanNam}; window.BN_WSO trỏ tới cùng đối tượng. Chỉ trả số thật; việc người chơi biết tới đâu là của world-tin.js. */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
const S=()=>X.S;const G=()=>X.EC.G;const D=()=>window.D;const WD=()=>window.D.WORLD;const P=()=>window.D.PROV;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const hs=s=>WD().hash(String(s));
const so=()=>{const s=S();if(!s)return null;if(!s.wso)s.wso={cong:{}};return s.wso};
const K=p=>{try{return G().kt.K(p)}catch(e){return null}};
const N=n=>{try{return G().kt.N(n)}catch(e){return null}};
const natOf=p=>P()[p]&&P()[p].nat;

/* ---------- quan lại đang ngồi ghế ở khu p (ghế địa phương lẫn ghế trung ương đặt ở kinh) ---------- */
function quan(p){const s=S();const out=[];if(!s||!s.off)return out;
  for(const k in s.off){const w=D().seatWhere?D().seatWhere(k):null;if(!w||w.p!==p)continue;const o=s.off[k];const T=D().OFFICES[k.split('|')[0]];if(!T||!o)continue;
    let n=null,ab=null,liem=null,nha=0;
    if(o.holder){const c=X.P(o.holder);if(c&&!c.dead){n=X.nameOf(c);ab=c.tri||60;liem=c.liem==null?60:c.liem;nha=1}}
    else if(!o.vac&&o.n){n=o.n;ab=o.ab||60;liem=o.liem==null?50:o.liem}
    out.push({k,ten:(D().seatLabel?D().seatLabel(k):T.n),chuc:T.n,r:T.r||0,local:w.local,n,ab,liem,nha,trong:!n})}
  return out.sort((a,b)=>b.r-a.r)}

/* ---------- quan đứng đầu một thành, trấn (d.1.5.95, Tin 34: thành, trấn không có lý trưởng) ----------
   thành và kinh: ghế địa phương cao nhất ở khu (tỉnh, phủ, châu), không có thì ghế trung ương cao nhất ở kinh;
   trấn: ghế huyện, ải, cảng được đặt ở trấn ấy (cùng cách chia của world-map noiNguoi), không có thì ghế huyện bất kỳ trong khu */
/* mọi ghế của một khu theo quan chế (S.off chỉ có ghế đã từng được tạo); tạo ghế ấy bằng offState của engine như trang Quan trường */
const KEYC={};function gheKhu(p){const n=natOf(p);const ck=p+'|'+n;if(KEYC[ck])return KEYC[ck];const out=[];const O=D().OFFICES;
  for(const tid in O){let ks=[];try{ks=D().seatKeys(tid,n)}catch(e){}for(const k of ks){const w=D().seatWhere(k);if(w&&w.p===p)out.push(k)}}return KEYC[ck]=out}
function dauQuan(st,tao){const s=S();if(!s||!D().seatWhere)return null;if(!s.off)s.off={};const p=st.p;const L=[];
  if(tao&&X.EC.offState){const want=st.t>=2?['P','F','C','K']:['H','A','G'];for(const k of gheKhu(p)){if(s.off[k])continue;const T0=D().OFFICES[k.split('|')[0]];if(!T0||T0.tag==='vo'||T0.mil)continue;const w=D().seatWhere(k);if(w&&want.includes(w.t))try{X.EC.offState(k)}catch(e){}}}
  for(const k in s.off){const w=D().seatWhere(k);if(!w||w.p!==p)continue;const T=D().OFFICES[k.split('|')[0]];if(!T||T.tag==='vo'||T.mil)continue;L.push({k,w,T})}
  const nguoi=o=>{const x=s.off[o.k];let n=null,nha=0;if(x&&x.holder){const c=X.P(x.holder);if(c&&!c.dead){n=X.nameOf(c);nha=1}}else if(x&&!x.vac&&x.n)n=x.n;return {chuc:o.T.n,n,nha}};
  const cao=A=>A.sort((a,b)=>(b.T.r||0)-(a.T.r||0))[0];
  if(st.t>=2){const loc=L.filter(o=>['P','F','C'].includes(o.w.t));const chinh=WD().thanhOf(p)===st;const kt=st.t===3&&loc.filter(o=>o.T.n==='Kinh triệu doãn');if(kt&&kt.length)return nguoi(kt[0]);
    const o=chinh?cao(loc.filter(o=>o.w.t==='P').length?loc.filter(o=>o.w.t==='P'):loc):cao(loc.filter(o=>o.w.t!=='P').length?loc.filter(o=>o.w.t!=='P'):loc);
    if(o)return nguoi(o);const k=cao(L.filter(o=>o.w.t==='K'));return k?nguoi(k):null}
  if(st.t===1){const H=L.filter(o=>['H','A','G'].includes(o.w.t));if(!H.length)return null;const tr=(WD().stOf[p]||[]).filter(z=>z.t===1);
    const cua=H.filter(o=>tr.length&&tr[WD().hash(String(o.k))%tr.length]===st);const A=cua.length?cua:H;const th=A.filter(o=>o.T.n==='Tri huyện');return nguoi(cao(th.length?th:A))}
  return null}

/* ---------- người đứng đầu làng, trấn, phường: đổi người theo nhiệm kỳ 15 đến 25 năm, không cần lưu ---------- */
const SURN=()=>X.EC.SURN||['Trần','Lê','Phạm'];
function dauNoi(st){const s=S();const h=hs(st.id);const ky=180+h%120;const t=(s?s.t:0)+(h>>>3)%ky;const lan=Math.floor(t/ky);const h2=hs(st.id+':'+lan);
  const L=SURN();const ho=L[h2%L.length];const MM=D().MMID||['Văn'],MG=D().MGIV||['Bình'];const ten=MM[(h2>>>7)%MM.length]+' '+MG[(h2>>>13)%MG.length];
  const tuoi=42+Math.floor((t%ky)/12)+(h2>>>5)%6;
  const chuc=st.t===0?'Trưởng làng':st.t===1?'Xã trưởng':'Lý trưởng phường';
  /* người đứng đầu nơi nhà đang ở là NPC thật trong sổ người quen (dauNp); có rồi thì lấy đúng người ấy */
  const np=timNp(st.id,lan);if(np){let a=tuoi;try{a=G().np.age(np)}catch(e){}return {n:np.n||np.name||ho+' '+ten,tuoi:a,chuc,np:np.id}}
  return {n:ho+' '+ten,tuoi,chuc,lan}}
function timNp(id,lan){const s=S();const L=s&&s.np&&s.np.l;if(!L)return null;const k='dau:'+id+':'+lan;for(const q in L){const n=L[q];if(n&&n.key===k&&n.ok!==0&&n.dead==null)return n}return null}
/* tạo người đứng đầu nơi nhà đang ở thành NPC thật (chủ dự án: mọi người trong game là người thật). Gọi mỗi năm và khi sự kiện nhắc lý trưởng, trưởng làng, xã trưởng */
function dauNp(){const s=S();if(!s||!s.loc||!WD().stFor)return null;const st=WD().stFor(s.loc.p,s.loc.t,s.loc.v);if(!st)return null;
  const d=dauNoi(st);if(d.np){const L=s.np.l;return L[d.np]||null}
  const c=X.P(s.head);if(!c||!G().tie||!G().tie.ensure)return null;
  try{return G().tie.ensure(c,{key:'dau:'+st.id+':'+d.lan,name:d.n,g:'nam',age:d.tuoi,nghe:d.chuc.toLowerCase()+' '+st.n,vai:['quen'],tier:2,rel:0,why:d.chuc+' nơi nhà ở'})}catch(e){console.error(e);return null}}
X.yearly.push(()=>{try{dauNp()}catch(e){console.error(e)}});

/* ---------- mức sống một nơi: theo độ thịnh vượng của khu, nơi đô hội khá hơn, có sông có biển khá hơn ---------- */
function mucSong(st,x){const b={0:-5,1:3,2:6,3:12}[st.t]||0;const nuoc=(st.bien?3:0)+(st.song?2:0);const lech=((hs(st.id+'ms')%11)-5);
  return Math.round(cl((x?x.thinh:45)+b+nuoc+lech-(x&&x.doi>0.2?12:0),0,100))}
const MS_TXT=v=>v>=80?'sung túc':v>=62?'khá giả':v>=45?'đủ ăn':v>=28?'chật vật':'đói khổ';

/* ---------- số liệu một nơi ở ---------- */
/* xx: bản số liệu khu đã tới tay (world-tin.js, tin trễ); bỏ trống thì dùng số thật hiện tại */
function noi(id,xx){const st=typeof id==='string'?WD().stById[id]:id;if(!st)return null;const x0=K(st.p);const x=xx?Object.assign({},x0,xx):x0;const dan=Math.round((x?x.dan:0)*st.s);
  const o={id:st.id,ten:st.n,t:st.t,p:st.p,nat:natOf(st.p),dan,ms:mucSong(st,x),dau:dauNoi(st),bien:!!st.bien,song:!!st.song,b:st.b};
  o.msTxt=MS_TXT(o.ms);
  if(st.t>=2){Object.assign(o,thanh(st,x))}
  else if(st.t===1){o.tuong=x?Math.round(x.thanh*0.35):10;o.binh=Math.round((x&&x.binh!=null?x.binh:binhKhu(st.p))*0.06)}
  return o}
/* binh trấn giữ cả khu (engine-tg.js) */
const binhKhu=p=>{try{return G().kt.tranSo(p)}catch(e){return 0}};
function thanh(st,x){const p=st.p;const chinh=WD().thanhOf(p)===st;const kinh=st.t===3;
  const L=WD().stOf[p]||[];const phanThanh=chinh?1:(L.filter(s=>s.t>=2).length>1?0.35:1);
  const binh=Math.round((x&&x.binh!=null?x.binh:binhKhu(p))*(kinh?0.7:chinh?0.5:0.18));
  /* d.1.5.96 (Tin 33): ngân khố thành có thêm phần thuế buôn bán của khu; kinh đô giữ Thái thương (bốn phần mười lương cả nước) và kho bạc triều đình (bốn phần mười quốc khố) */
  const NN=N(natOf(p));const buon=x&&NN?(x.hang||0)*(NN.thue||0.1)*0.6*0.3:0;
  const kho=x?Math.round(x.kho*(kinh?0.45:0.3)*phanThanh+(kinh&&NN?Math.max(0,NN.luong)*0.4:0)):0;
  const nganKho=x?Math.round(((x.thue||0)*0.2+buon)*phanThanh+(kinh&&NN?Math.max(0,NN.bac)*0.4:0)):0;
  const tuong=x?Math.round(chinh?x.thanh:x.thanh*0.7):40;
  const ss=so();const cong=Math.round(ss&&ss.cong[st.id]!=null?ss.cong[st.id]:cl(tuong+8,0,100));
  const Q=quan(p);const co=Q.filter(q=>!q.trong);
  const liem=co.length?co.reduce((a,q)=>a+q.liem,0)/co.length:45;
  const dv=Math.round(cl((x?x.long:50)*0.6+liem*0.4-(x&&x.doi>0.2?10:0),0,100));
  const si=siKhi(p,x);
  return {chinh,kinh,binh,kho,nganKho,tuong,cong,quan:Q,dv,dvTxt:dv>=75?'rất được lòng dân':dv>=55?'được lòng dân':dv>=38?'dân dửng dưng':dv>=20?'dân oán':'dân căm phẫn',si,siTxt:si>=75?'hăng hái':si>=55?'vững':si>=38?'uể oải':'rã rời'}}
/* sĩ khí quân giữ thành: quân có ăn đủ, có lương bổng, đang đánh lâu hay không, khu yên hay loạn */
function siKhi(p,x){const o=N(natOf(p));if(!o)return 55;const du=o.luong/Math.max(1,o.quan*0.5);
  return Math.round(cl(55+(o.bac>=0?10:-25)-(o.no||0)*8+(du>=1?10:du>=0.5?0:-15)-((o.chienT||0)>6?8:0)+((x?x.trat:50)-50)/5,0,100))}

/* ---------- toàn khu: dân và nơi ở ---------- */
function khu(p){const x=K(p);const L=(WD().stOf[p]||[]).slice().sort((a,b)=>b.t-a.t||b.s-a.s);const danNoi=L.reduce((a,s)=>a+(x?x.dan*s.s:0),0);
  return {p,dan:x?x.dan:0,danNoi:Math.round(danNoi),danRai:Math.round((x?x.dan:0)-danNoi),noi:L.map(s=>s.id),thanh:(WD().thanhOf(p)||{}).id||null}}

/* ---------- chiến sự làm hỏng tường, cổng (đợt 2 dùng): n là điểm 0..100 ---------- */
function hong(id,tuong,cong){const st=WD().stById[id];if(!st)return;const x=K(st.p);const ss=so();
  if(tuong&&x)x.thanh=cl(x.thanh-tuong,0,100);
  if(cong){const c0=ss.cong[id]!=null?ss.cong[id]:cl((x?x.thanh:40)+8,0,100);ss.cong[id]=cl(c0-cong,0,100)}}
function congSua(id,n){const ss=so();const st=WD().stById[id];const x=st&&K(st.p);const c0=ss.cong[id]!=null?ss.cong[id]:cl((x?x.thanh:40)+8,0,100);ss.cong[id]=cl(c0+n,0,100)}

/* ---------- mỗi năm: quan lại tác động khu mình cai quản ---------- */
function quanNam(){const s=S();if(!s||!s.kt)return;
  for(const p in P()){const x=K(p);if(!x)continue;const Q=quan(p).filter(q=>q.local&&!q.trong);
    if(!Q.length){x.trat=cl(x.trat+(50-x.trat)*0.04-1,0,100);continue}
    let w=0,ab=0,li=0;Q.forEach(q=>{const k=1+q.r*0.5;w+=k;ab+=q.ab*k;li+=q.liem*k});ab/=w;li/=w;
    x.trat=cl(x.trat+(ab-60)/15+(li-50)/25,0,100);
    x.long=cl(x.long+(li-50)/12+(ab-60)/30,0,100);
    x.thuy=cl(x.thuy+(ab-62)/20-(li<30?1:0),0,100);
    x.thanh=cl(x.thanh+(ab-65)/25+(li<30?-0.6:0),0,100);
    /* cổng thành hỏng được tu dần nếu quốc khố còn tiền */
    const ss=so();const th=WD().thanhOf(p);const o=N(natOf(p));if(th&&ss.cong[th.id]!=null&&o&&o.bac>0)ss.cong[th.id]=cl(ss.cong[th.id]+3+(ab-60)/10,0,100)}}
X.yearly.push(()=>{try{quanNam()}catch(e){console.error(e)}});

const API={noi,khu,quan,hong,congSua,quanNam,dauNoi,dauNp,dauQuan,MS_TXT};
G().wso=API;window.BN_WSO=API;X.fn.wsoNoi=noi;X.fn.wsoKhu=khu;
});
