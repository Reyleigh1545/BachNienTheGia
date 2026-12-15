/* Bách Niên Thế Gia · d.1.5.123 · HÒA ƯỚC NHIỀU ĐIỀU KHOẢN (Tin 75: "còn chiến tranh giữa các nước thì sao, đã đủ nặng chưa"; chủ dự án chọn qua hộp: hòa ước nhiều điều khoản).
   Hết chiến tranh (w_endWar ở engine-xc.js), ngoài cắt đất (BN_CT.ketCuc) còn ký hòa ước theo thế thắng thua:
     bồi thường bạc (trả một phần ngay, còn lại ba năm), bồi thường lương, cống nạp hằng năm theo phần thuế của bên thua, gửi hoàng tử làm con tin, gả công chúa hòa thân.
   Tiền, lương chuyển thật giữa quốc khố hai nước (S.kt.n[nước].bac, .luong). Bên thua khố âm thì thuế tự tăng (engine-tg.js), nên dân bên thua gánh thật.
   Mỗi năm: trả góp, nộp cống; nộp thiếu thì thành nợ; nợ nhiều thì bên được nộp nổi giận (căng thẳng biên giới tăng, thành nguyên cớ chiến tranh mới, con tin có thể bị giết).
   Đại Nguyễn thua thì con tin, công chúa là người thật trong hoàng tộc (S.dyn.fam); thắng thì nhận công chúa nước kia làm phi.
   Người nhà: quan văn từ Ngũ phẩm ở kinh có thể được cử đi sứ nghị hòa (hu_su_than); nhà từ Hương thân bị xin góp bạc bồi thường (hu_quyen_gop).
   Ghi: S.w.hu = [{id, i biên, thang, thua, t, lv, boi {tong, con, ky}, luong, cong {pct, den}, ct {id, n, den, ngoai}, ht {id, n, ngoai}, no, gian}]. */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
const S=()=>X.S;const G=()=>X.EC.G;const D=()=>window.D;const P=()=>window.D.PROV;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));const R=X.R;const chance=X.chance;
const tenN=n=>(D().NAT[n]||{}).n||n;
const news=(m,a,b)=>{try{X.EC.w_news(m,X.EC.w_rel(a,b))}catch(e){X.log(m,'hi')}};
const N=n=>{const s=S();return s.kt&&s.kt.n&&s.kt.n[n]};
const nhaNat=()=>{const s=S();return s.loc&&P()[s.loc.p]?P()[s.loc.p].nat:null};
function bac(v){v=Math.round(v);if(v>=1e4){const x=(v/1e4).toFixed(1).replace('.0','').replace('.',',');return x+' vạn lạng bạc'}return v.toLocaleString('vi-VN')+' lạng bạc'}
function thach(v){v=Math.round(v);return v>=1e4?(v/1e4).toFixed(1).replace('.0','').replace('.',',')+' vạn thạch lương':v.toLocaleString('vi-VN')+' thạch lương'}
const W=()=>{const w=S().w;w.hu=w.hu||[];return w};
/* chụp thế trận trước khi ketCuc trả đất */
function truoc(w){const ch=w.chiem||{};let na=0,nb=0;for(const p in ch){if(ch[p]===w.a)na++;else if(ch[p]===w.b)nb++}
  let sa=0,sb=0;try{sa=window.BN_CT.suc(w.a,w,null,false);sb=window.BN_CT.suc(w.b,w,null,false)}catch(e){}
  const chu={};for(const p in P())if(P()[p].nat===w.a||P()[p].nat===w.b)chu[p]=P()[p].nat;return {na,nb,sa,sb,diem:w.diem||0,chu}}
/* đất thật sự đổi chủ sau ketCuc: bên nhận đất là bên thắng hòa ước */
function datDoi(w,sn){let ga=0,gb=0;for(const p in (sn.chu||{})){const n=P()[p].nat;if(n===sn.chu[p])continue;if(n===w.a)ga++;else if(n===w.b)gb++}return ga-gb}
/* thế thắng: 0 ngang ngửa, 1 hơn, 2 hơn rõ, 3 đè bẹp */
function the(w,sn,why){const dd=datDoi(w,sn);const kiet=[w.a,w.b].find(n=>why&&why.indexOf(tenN(n))>=0&&/cạn lương|không còn sức|dân oán/.test(why));
  let d=(sn.na-sn.nb)*1.4+cl((sn.sa-sn.sb)/25,-1.5,1.5)+sn.diem*0.5+R(-10,10)/10;if(kiet)d+=kiet===w.a?-2:2;
  if(dd)d+=dd*1.2;let thang=d>=0?w.a:w.b;if(dd>0)thang=w.a;else if(dd<0)thang=w.b;const thua=thang===w.a?w.b:w.a;const m=Math.abs(d)*(dd&&(d>=0)!==(dd>0)?0.3:1);const lv=m<1.2?0:m<2.6?1:m<4.2?2:3;return {thang,thua,lv}}
function famD(){const s=S();return s.dyn&&s.dyn.fam}
/* ký hòa ước; trả lời kể các điều khoản */
function ky(w,sn,why){const s=S();const Wd=W();if(!sn)sn=truoc(w);const {thang,thua,lv}=the(w,sn,why);const A=N(thang),B=N(thua);if(!A||!B)return '';
  Wd.hu=Wd.hu.filter(h=>!((h.thang===w.a&&h.thua===w.b)||(h.thang===w.b&&h.thua===w.a))); /* hòa ước cũ giữa hai nước bỏ */
  const h={id:(Wd.huId=(Wd.huId||0)+1),i:w.i,thang,thua,t:s.t,lv,no:0,gian:0};const L=[];
  /* ketCuc hết đất thì đã ghi "nộp cống mười năm" vào W.cong: gộp vào hòa ước */
  const ci=(Wd.cong||[]).findIndex(c=>c.tu===thua&&c.cho===thang&&c.den===s.t+120);let congCu=false;if(ci>=0){Wd.cong.splice(ci,1);congCu=true}
  const thu=Math.max(B.thu||0,2000);
  if(lv===0){h.boi={tong:Math.round(thu*0.08),con:0,ky:0};const tra=Math.max(0,Math.min(h.boi.tong,B.bac));B.bac-=h.boi.tong;A.bac+=h.boi.tong;
    L.push(`${tenN(thua)} chịu đền ${bac(h.boi.tong)} gọi là tạ lỗi`);if(tra<h.boi.tong)L.push('khố cạn, phải vay thêm mà trả')}
  else{const tong=Math.round(thu*[0,0.3,0.55,0.85][lv]);const ngay=Math.round(Math.min(tong*0.4,Math.max(0,B.bac)));B.bac-=ngay;A.bac+=ngay;h.boi={tong,con:tong-ngay,ky:3};
    L.push(`${tenN(thua)} bồi thường ${bac(tong)}, trả ngay ${bac(ngay)}, còn lại góp trong ba năm`);
    const lg=Math.round(Math.max(0,B.luong)*[0,0.08,0.14,0.2][lv]);if(lg>0){B.luong-=lg;A.luong+=lg;h.luong=lg;L.push(`nộp ${thach(lg)}`)}}
  if(lv>=2||congCu){h.cong={pct:lv>=3?0.12:congCu?0.08:0.08,den:s.t+12*(lv>=3?10:congCu?10:6)};if(!congCu)L.push(`mỗi năm nộp cống bằng ${Math.round(h.cong.pct*100)} phần trăm thuế thu được, trong ${(h.cong.den-s.t)/12} năm`)}
  if(lv>=3||(lv===2&&chance(0.4))){const nam=R(5,10);h.ct=conTin(thua,thang,nam);if(h.ct)L.push(h.ct.ngoai?`gửi ${h.ct.n} sang ${tenN(thang)} làm con tin ${nam} năm`:`gửi hoàng tử ${h.ct.n} sang ${tenN(thang)} làm con tin ${nam} năm`)}
  if(lv>=2&&chance(lv>=3?0.6:0.35)){h.ht=hoaThan(thua,thang);if(h.ht)L.push(h.ht.ngoai?`gả ${h.ht.n} cho vua ${tenN(thang)}`:`gả công chúa ${h.ht.n} sang ${tenN(thang)} hòa thân`)}
  Wd.hu.push(h);
  /* hòa ước nặng thì biên giới yên lâu hơn */
  if(Wd.ten&&Wd.ten[w.i]!=null)Wd.ten[w.i]=cl(Wd.ten[w.i]-lv*4-(h.ct?6:0)-(h.ht?6:0),0,100);
  /* người nhà: sứ thần, quyên góp */
  try{giaoNguoi(h)}catch(e){console.error(e)}
  return 'Hòa ước định: '+L.join('; ')}
/* con tin: Đại Nguyễn thua thì là hoàng tử thật, không phải người nối ngôi */
function conTin(thua,thang,nam){const s=S();const f=famD();
  if(thua==='trieu'&&f){const heir=s.dyn.heir&&s.dyn.heir.id;const cr=s.dyn.cr||{};const L=(f.tu||[]).filter(p=>p.dead==null&&p.st==='tu'&&p.age>=8&&p.age<=22&&p.id!==heir&&!['a','b','c','d'].some(z=>cr[z]&&cr[z].id===p.id));
    if(!L.length)return {id:null,n:'một hoàng tôn',den:s.t+nam*12,ngoai:1};const p=L[Math.floor(Math.random()*L.length)];p.st='contin';p.contin={nat:thang,den:s.t+nam*12};return {id:p.id,n:p.n,den:s.t+nam*12}}
  return {id:null,n:thang==='trieu'?'vương tử nước '+tenN(thua):'một vương tử',den:s.t+nam*12,ngoai:1}}
function hoaThan(thua,thang){const s=S();const f=famD();
  if(thua==='trieu'&&f){const L=(f.cong||[]).filter(p=>p.dead==null&&!p.wed&&!p.hold&&p.age>=14&&p.age<=24);if(!L.length)return {id:null,n:'một quận chúa tông thất được phong công chúa',ngoai:1};
    const p=L[Math.floor(Math.random()*L.length)];p.wed='vua '+tenN(thang);p.hoaThan=thang;return {id:p.id,n:p.n}}
  if(thang==='trieu'&&f&&X.fn.famNew&&(f.phi||[]).length<5){const p=X.fn.famNew('phi',R(16,20),{sur:'',f:''});p.ngoai=thua;f.phi.push(p);return {id:p.id,n:'công chúa '+p.n+' nước '+tenN(thua),ngoai:1}}
  return {id:null,n:'công chúa nước '+tenN(thua),ngoai:1}}
/* ---------- mỗi năm: trả góp, nộp cống, nợ, con tin về ---------- */
const dangDanh=(a,b)=>(S().w.wars||[]).some(w=>(w.a===a&&w.b===b)||(w.a===b&&w.b===a));
function nop(h,can){const A=N(h.thang),B=N(h.thua);if(!A||!B||can<=0)return 0;
  /* khố đã âm sâu thì chỉ nộp được một nửa */
  const tra=Math.round(B.bac<-(B.thu||0)*0.5?can*0.5:can);B.bac-=tra;A.bac+=tra;h.no+=can-tra;return tra}
function nam(){const s=S();if(!s||!s.w||!s.kt)return;const Wd=W();
  for(const h of Wd.hu.slice()){const A=N(h.thang),B=N(h.thua);if(!A||!B){Wd.hu=Wd.hu.filter(x=>x!==h);continue}
    if(dangDanh(h.thang,h.thua)){ /* đánh lại thì hòa ước coi như xé bỏ; con tin gặp nạn */
      if(h.ct&&!h.ctXong){h.ctXong=1;if(chance(0.4))chetConTin(h,'hai nước lại động binh');else veConTin(h,'được trả về khi hai nước lại động binh')}
      Wd.hu=Wd.hu.filter(x=>x!==h);continue}
    let can=0;if(h.boi&&h.boi.con>0&&h.boi.ky>0){const k=Math.round(h.boi.con/h.boi.ky);h.boi.con-=k;h.boi.ky--;can+=k}
    if(h.cong&&s.t<h.cong.den)can+=Math.round((B.thu||0)*h.cong.pct);
    /* nợ cũ: trả dần một phần ba nếu khố dương */
    if(h.no>0&&B.bac>0){const tr=Math.min(h.no,Math.round(B.bac*0.15));B.bac-=tr;A.bac+=tr;h.no-=tr}
    const tra=nop(h,can);h.da=(h.da||0)+tra;
    /* nợ quá ba phần mười một năm thuế thì bên kia nổi giận */
    const thu=Math.max(B.thu||0,2000);if(h.no>thu*0.3){h.gian++;if(Wd.ten&&Wd.ten[h.i]!=null)Wd.ten[h.i]=cl(Wd.ten[h.i]+8+h.gian*3,0,100);Wd.why=Wd.why||{};Wd.why[h.i]=`${tenN(h.thua)} bỏ nộp ${h.cong?'cống':'tiền bồi thường'} theo hòa ước`;
      if(h.gian===1)news(`${tenN(h.thang)} gửi thư trách ${tenN(h.thua)} nộp thiếu ${bac(h.no)} theo hòa ước.`,h.thang,h.thua);
      if(h.ct&&!h.ctXong&&h.gian>=3&&chance(0.25)){h.ctXong=1;chetConTin(h,'bên kia nộp thiếu đã lâu')}}
    else if(h.gian>0&&h.no<thu*0.2)h.gian=0;
    if(h.ct&&!h.ctXong&&s.t>=h.ct.den){h.ctXong=1;veConTin(h,'mãn hạn')}
    const het=(!h.boi||h.boi.con<=0)&&(!h.cong||s.t>=h.cong.den)&&(!h.ct||h.ctXong);
    if(het&&(h.no<=0||s.t-h.t>240))Wd.hu=Wd.hu.filter(x=>x!==h)}}
function famP(id){const f=famD();if(!f||!id)return null;return (f.tu||[]).concat(f.vuong||[],f.cong||[]).find(p=>p.id===id)||null}
function veConTin(h,ly){const p=famP(h.ct.id);if(p&&p.dead==null){p.st='tu';delete p.contin}news(`${h.ct.ngoai?h.ct.n:'Hoàng tử '+h.ct.n} làm con tin ở ${tenN(h.thang)} ${ly}, đã về nước.`,h.thang,h.thua)}
function chetConTin(h,ly){const p=famP(h.ct.id);if(p&&p.dead==null)p.dead=S().t;const Wd=W();if(Wd.ten&&Wd.ten[h.i]!=null)Wd.ten[h.i]=cl(Wd.ten[h.i]+25,0,100);Wd.why=Wd.why||{};Wd.why[h.i]=`${tenN(h.thang)} giết con tin của ${tenN(h.thua)}`;
  news(`${h.ct.ngoai?h.ct.n:'Hoàng tử '+h.ct.n} làm con tin ở ${tenN(h.thang)} bị giết vì ${ly}. Cả nước ${tenN(h.thua)} căm phẫn.`,h.thang,h.thua)}
/* nguyên cớ chiến tranh từ hòa ước (w_cause ở engine-xc.js): nợ cống làm dễ đánh, đang giữ con tin, có hòa thân thì ngại đánh */
function lyDo(pair){const Wd=S().w;if(!Wd||!Wd.hu)return null;const h=Wd.hu.find(x=>pair.includes(x.thang)&&pair.includes(x.thua));if(!h)return null;
  if(h.gian>0)return {p:0.5+h.gian*0.2,why:`${tenN(h.thua)} bỏ nộp ${h.cong?'cống':'tiền bồi thường'} theo hòa ước`};
  if((h.ct&&!h.ctXong)||h.ht)return {p:-0.5,why:null};return {p:-0.2,why:null}}
/* ---------- người nhà ---------- */
function giaoNguoi(h){const s=S();const nn=nhaNat();if(nn!==h.thang&&nn!==h.thua)return;
  const EV=X.EVMAP||{};
  /* sứ thần: quan văn từ Ngũ phẩm ở kinh, tài ăn nói khá */
  if(h.lv>=1&&EV.hu_su_than){const L=X.alive().filter(c=>X.inClan(c)&&c.job==='quan'&&c.seat&&(c.lv||0)>=4&&!c.away&&kinh(c));
    if(L.length&&chance(0.55)){const c=L.sort((a,b)=>((b.eq||0)+(b.tri||0))-((a.eq||0)+(a.tri||0)))[0];h.su=c.id;X.enqueue('ev',c.id,{ev:'hu_su_than',data:{hu:h.id}})}}
  /* nhà mình bên thua phải bồi thường, khố âm: xin các nhà khá góp bạc */
  if(nn===h.thua&&h.lv>=1){const B=N(h.thua);let tier=null;try{tier=X.EC.tierIdx()}catch(e){}if(B&&B.bac<0&&tier!=null&&tier>=3&&EV.hu_quyen_gop&&X.head()&&chance(0.6))X.later(X.head(),'hu_quyen_gop',R(2,5),{hu:h.id})}}
function kinh(c){try{const Wh=X.EC.seatWh(c.seat);return !!Wh&&P()[Wh.p]&&P()[Wh.p].k==='kinh'}catch(e){return false}}
const tim=id=>(S().w.hu||[]).find(h=>h.id===id)||null;
/* sứ thần đổi điều khoản: k>1 nặng thêm cho bên thua, k<1 nhẹ đi */
function doi(h,k){if(!h)return 0;let d=0;if(h.boi&&h.boi.con>0){const c0=h.boi.con;h.boi.con=Math.max(0,Math.round(h.boi.con*k));d+=h.boi.con-c0}
  if(h.cong){h.cong.pct=cl(h.cong.pct*k,0.02,0.2)}return d}
X.yearly.push(()=>{try{nam()}catch(e){console.error(e)}});
window.BN_HU={truoc,ky,nam,lyDo,tim,doi,bac,thach,tenN,ds:()=>(S().w&&S().w.hu)||[]};
X.fn.huNam=nam;
});
