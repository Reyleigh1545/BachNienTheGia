/* Bách Niên Thế Gia · 7.0.0-d.1.5.85 · THẾ GIỚI CÓ KINH TẾ THẬT (chủ dự án 4/12, CLAUDE.md mục 10 ý 31 đến 41; nguyên văn ở y-kien-chu-du-an.md Tin 11, 12).
   Nguyên tắc: mọi con số sinh ra từ con số khác. Không con số nào tự nhích ngẫu nhiên; chỉ thời tiết (thiên tai) và người (vua, quan, tướng) là gốc bất định.
   S.kt.k[khu] = {dan, nong, tho, buon, dat, datMax, thuy, thanh, kho, thinh, trat, long, luu, doi, dich, hit, sx, can, thue}
     dan   dân số (người). nong/tho/buon: tỉ lệ nghề (cộng = 1).
     dat   số suất ruộng (một suất nuôi đủ một người làm nông). Nông nhiều hơn đất thì năng suất mỗi người giảm dần (dân tự chững lại khi chật đất).
     datMax đất có thể khai hoang tối đa theo diện tích và địa hình.
     thuy  thủy lợi 0..100 (năng suất), thanh thành lũy 0..100 (giữ khu khi bị đánh).
     kho   lương trong dân và kho khu (thạch). Ăn 2 thạch mỗi người mỗi năm.
     thinh độ thịnh vượng 0..100 (của cải dân), trat trật tự 0..100, long lòng dân 0..100.
     luu   lưu dân (người không nhà cửa, năm vừa rồi), doi mức đói năm vừa rồi 0..1, dich năm có dịch (số tháng còn), hit thiên tai năm nay {k,sev,crop}.
   S.kt.n[nước] = {bac quốc khố (bạc), luong kho lương (thạch), quan quân số, thue thuế suất, thu, chi (năm trước), no số năm vỡ nợ, chienT số tháng đánh trong năm}
   Vòng năm chạy tháng 10 (gặt xong). Chiến tranh tốn tiền, lương, người mỗi tháng.
   Người chơi: giá lúa ngô theo kho khu, thu nhập nghề tự làm theo độ thịnh, S.dyn (quốc khố, dân tình, loạn) của Đại Nguyễn lấy từ đây. */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
const {R,chance,log}=X;
const S=()=>X.S;const G=()=>X.EC.G;const D=()=>window.D;const P=()=>window.D.PROV;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const has=(p,L)=>(P()[p].dh||[]).some(x=>L.includes(x));
const ke=p=>((D().ADJ&&D().ADJ[p])||[]).map(x=>x[0]).filter(q=>P()[q]);
const natOf=p=>P()[p].nat;
const khuCua=n=>Object.keys(P()).filter(p=>P()[p].nat===n);
const news=(m,rel)=>{try{G()._v63.w_news(m,rel)}catch(e){}};
const tenP=p=>P()[p]?P()[p].n:p;
const tenN=n=>{try{return window.BN_CT?window.BN_CT.tenN(n):(D().NAT[n]||{}).n||n}catch(e){return (D().NAT[n]||{}).n||n}};
const nha=()=>S().loc&&S().loc.p;

/* ---------- hằng số địa hình ---------- */
const MAT={dongbang:2.2,song:1.8,ho:1.4,bien:1.1,dao:0.9,nui:0.6,rung:0.5,dam:0.6,thao:0.35,tuyet:0.2,samac:0.12}; /* mật độ dân */
const MAU={dongbang:2,song:1.6,ho:1.2,bien:0.7,dao:0.6,nui:0.45,rung:0.4,dam:0.5,thao:0.5,tuyet:0.15,samac:0.1}; /* độ màu đất */
const KB={kinh:1.6,phu:1.25,cang:1.3,bien:0.8,lang:1}; /* loại khu */
const NONG0={kinh:0.45,phu:0.65,cang:0.55,bien:0.72,lang:0.8};
const BUON0={kinh:0.3,phu:0.17,cang:0.28,bien:0.1,lang:0.06};
const THANH0={kinh:85,bien:72,phu:52,cang:42,lang:20};
const avg=(p,M)=>{const L=(P()[p].dh||[]).map(x=>M[x]).filter(x=>x!=null);return L.length?L.reduce((a,b)=>a+b,0)/L.length:1};
const AN=2; /* thạch mỗi người mỗi năm */
const NS=3.5; /* thạch mỗi suất ruộng khi đủ nông, thủy lợi tốt, yên ổn */
const GIA_LUA=0.6; /* bạc một thạch (GOODS.lua 600 đồng) */

/* ---------- dựng thế giới ---------- */
function dungKhu(p){const A=P()[p];const k=A.k||'lang';const m=avg(p,MAT),f=avg(p,MAU);const dt=A.dt||20;
  const dan=Math.round(dt*30000*m*(KB[k]||1)*(0.88+Math.random()*0.24));
  const nong=NONG0[k]||0.8,buon=BUON0[k]||0.06,tho=Math.max(0.05,1-nong-buon);
  const datMax=Math.round(dt*22000*f*1.6);
  const dat=Math.min(datMax,Math.round(dan*nong*(1.04+0.22*(1-Math.min(f,2)/2))));
  return {dan,nong,tho,buon,dat,datMax:Math.max(datMax,dat),thuy:R(55,75),thanh:THANH0[k]||20,kho:Math.round(dan*0.6),thinh:k==='kinh'?62:k==='lang'?40:50,trat:R(58,72),long:R(55,70),luu:0,doi:0,dich:0,hit:null,sx:0,can:0,lap:0}}
function vuaN(n){const s=S();if(n==='trieu'){const d=s.dyn;const k=d&&d.k||{};return {tai:k.tai||55,duc:k.duc||55,uy:k.uy||55,loai:G().kType?G().kType(k):'thu'}}
  const v=s.vq&&s.vq[n];const k=v&&v.vua||{};const duc=k.duc!=null?k.duc:55,tai=k.tai!=null?k.tai:55;return {tai,duc,uy:k.uy||55,loai:duc<30?'bao':tai<38&&duc<65?'hon':tai>=70&&duc>=60?'minh':'thu'}}
const THUE0={minh:0.08,thu:0.1,au:0.11,hon:0.14,bao:0.18};
function dungNuoc(n){const L=khuCua(n);const K=S().kt.k;const dan=L.reduce((a,p)=>a+K[p].dan,0);const quan=Math.round(dan*0.011);
  const o={bac:0,luong:quan*4,quan,thue:THUE0[vuaN(n).loai]||0.1,thu:0,chi:0,no:0,chienT:0,cuuT:0};o.bac=Math.round(thuDuKien(n,o)*0.9);return o}
function ensure(){const s=S();if(!s||!s.w)return null;if(s.kt&&s.kt.v===1)return s.kt;
  s.kt={v:1,k:{},n:{},nam:0,tin:[]};for(const p in P())s.kt.k[p]=dungKhu(p);
  for(const n in D().NAT)if(khuCua(n).length)s.kt.n[n]=dungNuoc(n);
  (s.wr&&s.wr.sects||[]).forEach(sc=>{if(sc.ktOk)return;sc.ds=Math.round(40*Math.exp((sc.pow||50)/25));sc.kho=Math.round(sc.ds*4*(0.6+Math.random()*0.8))*1000;sc.ktOk=1});
  return s.kt}
const K=p=>{const k=ensure();return k&&k.k[p]};
const N=n=>{const k=ensure();if(!k)return null;if(!k.n[n]&&khuCua(n).length)k.n[n]=dungNuoc(n);return k.n[n]};

/* ---------- sản xuất ---------- */
function sanLuong(p,x){const W=S().w;const dmg=(W.dmg&&W.dmg[p])||0;const tt=(S().kt.tt&&S().kt.tt[P()[p].r])||1;const crop=(x.hit?x.hit.crop:1)*tt;x.mua=crop;
  const y=NS*(0.6+0.4*x.thuy/100)*(0.72+0.28*x.trat/100)*crop*(1-dmg/150);
  const nongN=x.dan*x.nong;const ca=x.dan*(has(p,['dao'])?0.4:has(p,['bien'])?0.25:has(p,['ho','dam','song'])?0.1:0)*(x.hit&&x.hit.k==='bao'?0.5:1)*(0.7+0.3*x.trat/100);
  return Math.round(y*x.dat*(1-Math.exp(-nongN/Math.max(1,x.dat)))*1.582+ca)}
function hangHoa(p,x){const A=P()[p];const ks=ke(p);const kt=S().kt.k;
  const quanh=ks.length?ks.reduce((a,q)=>a+(kt[q]?kt[q].thinh:40),0)/ks.length:40;
  const tf=1+(A.k==='cang'?0.35:0)+(A.k==='kinh'?0.5:0)+0.06*ks.length*quanh/50;const dmg=(S().w.dmg&&S().w.dmg[p])||0;
  /* bạc mỗi năm: thợ 1,2, buôn 2 mỗi người làm, theo trật tự và giao thương */
  return x.dan*(x.tho*1.2+x.buon*2*tf)*(0.55+0.45*x.trat/100)*(1-dmg/120)}
function hieuThu(n,x){const v=vuaN(n);return cl(0.45+0.3*v.duc/100+0.25*x.trat/100,0.3,1)}
function thuDuKien(n,o){let t=0;for(const p of khuCua(n)){const x=S().kt.k[p];t+=(sanLuong(p,x)*o.thue*GIA_LUA+hangHoa(p,x)*o.thue*0.6)*hieuThu(n,x)}return t}
const phiLinh=(n,o)=>o.quan*(3*GIA_LUA+2)*(1+(o.chienT||0)/12*0.8); /* bạc mỗi năm */

/* ---------- vòng năm ---------- */
function nam(){const kt=ensure();if(!kt)return;const s=S();const W=s.w;kt.nam++;const tin=[];
  /* thời tiết từng vùng khí hậu năm nay: gốc bất định duy nhất cùng thiên tai */
  kt.tt={};for(const r in (D().REGIONS||{bac:1,trung:1,nam:1,dong:1,tay:1})){let g=0;for(let i=0;i<4;i++)g+=Math.random();kt.tt[r]=cl(1+(g-2)*0.16,0.72,1.22)}
  const KK=kt.k;const giac=p=>(W.wars||[]).some(w=>(w.front||[]).includes(p)||(w.chiem&&w.chiem[p]));
  const cuopO=p=>{const T=window.BN_TL;if(!T||!s.fz)return 0;return T.o(p).filter(f=>T.LOAI[f.loai].nh==='cuop').reduce((a,f)=>a+f.pow,0)};
  const phaiO=p=>(s.wr&&s.wr.sects||[]).filter(sc=>sc.p===p).reduce((a,sc)=>a+(sc.al==='ta'?-0.3:1)*(sc.pow||40),0);
  /* 1. sản xuất, thuế, ăn */
  for(const p in KK){const x=KK[p];const n=natOf(p);const o=N(n);x.sx=sanLuong(p,x);x.hang=Math.round(hangHoa(p,x));
    const h=hieuThu(n,x);x.thue=Math.round(x.sx*o.thue*h);const pn=window.BN_LK?window.BN_LK.phan(p):1; /* d.1.5.132: vùng cát cứ giữ lại thuế, tự trị nộp nửa */o.luong+=Math.round(x.thue*pn);o._thu=(o._thu||0)+(x.thue*GIA_LUA+x.hang*o.thue*0.6*h)*pn;
    x.can=x.dan*AN;x.kho=Math.round(x.kho*0.8+x.sx-x.thue)} /* lương để lâu hư hao 20% một năm */
  /* 2. buôn lương giữa khu kề nhau trong cùng nước, khu yên thì buôn được nhiều hơn */
  for(let vong=0;vong<2;vong++)for(const p in KK){const x=KK[p];for(const q of ke(p)){if(giac(p)||giac(q))continue;const ngoai=natOf(q)!==natOf(p);if(ngoai&&(W.wars||[]).some(w=>[w.a,w.b].includes(natOf(p))&&[w.a,w.b].includes(natOf(q))))continue;const y=KK[q];
    const a=x.kho/x.can,b=y.kho/y.can;if(a<=b)continue;const chuyen=Math.round((a-b)/2*Math.min(x.can,y.can)*0.25*(ngoai?0.5:1)*(0.5+0.5*Math.min(x.trat,y.trat)/100));if(chuyen>0){x.kho-=chuyen;y.kho+=chuyen}}}
  /* 3. nước cấp lương cho kinh đô và cứu đói */
  for(const n in kt.n){const o=kt.n[n];const v=vuaN(n);const L=khuCua(n);o.cuuT=0;
    const linhAn=Math.round(o.quan*3*(1+(o.chienT||0)/12*0.5));o.luong-=linhAn;
    for(const p of L){const x=KK[p];const thieu=x.can-x.kho;if(thieu<=0)continue;
      const kinh=P()[p].k==='kinh';const muon=kinh?1:v.duc>=65?0.8:v.duc>=45?0.5:v.duc>=30?0.25:0;const du=Math.max(0,o.luong-o.quan*1.5);
      let cap=Math.round(Math.min(thieu*muon,du));if(cap>0){o.luong-=cap;x.kho+=cap}
      const con=Math.round(thieu*muon-cap);if(con>0&&o.bac>(o.thu||0)*0.3){const mua=Math.min(con,Math.round((o.bac-(o.thu||0)*0.3)/(GIA_LUA*1.3)));if(mua>0){o.bac-=Math.round(mua*GIA_LUA*1.3);x.kho+=mua;cap+=mua}}
      if(cap>0&&!kinh){o.cuuT+=cap;x.cuu=cap}}
    /* d.1.5.96 (Tin 33: "kinh thành Thiên Kinh đáng lí ra phải là nơi giàu có trù phú nhất nhưng kho lại ít"): tào vận, mỗi năm lương thuế chở về kinh cho đủ một năm rưỡi ăn, lấy phần dư của quốc khố lương */
    for(const p of L){if(P()[p].k!=='kinh')continue;const x=KK[p];const muon=Math.round(x.can*1.5-x.kho);const du=Math.max(0,o.luong-o.quan*1.5);const tv=Math.round(Math.min(Math.max(0,muon),du*0.6));x.taoVan=tv;if(tv>0){o.luong-=tv;let di=false;try{di=!!(window.BN_WLO&&window.BN_WLO.taoVan(P()[p].nat,p,tv))}catch(e){console.error(e)}if(!di)x.kho+=tv}}} /* d.1.5.97 (Tin 39, Tin 33 còn thiếu): có sổ đoàn người thì tào vận là đoàn thuyền xe đi trên đường thật, tới nơi mới vào kho kinh, dọc đường có thể bị cướp */
  /* 4. đói, sinh tử, lưu dân, dịch */
  const dichMoi=[];
  for(const p in KK){const x=KK[p];const A=P()[p];x.kho-=x.can; /* dân ăn cả năm */
    if(x.kho>x.can*0.6)x.kho=Math.round(x.can*0.6+(x.kho-x.can*0.6)*0.5); /* dư nhiều thì bán đi, nấu rượu, nuôi gia súc */
    const doi=x.kho<0?cl(-x.kho/x.can,0,0.9):0;x.doi=doi;if(x.kho<0)x.kho=0;
    const duNo=x.kho/x.can;const sinh=0.034*(duNo>0.1?1:0.9)*(doi>0?0.8:1);let tu=0.026+doi*0.24;
    if(x.dich>0)tu+=0.025+0.02*(x.doi>0?1:0);if(giac(p))tu+=0.015;if(x.hit&&['bao','tuyet','lu'].includes(x.hit.k))tu+=0.004*x.hit.sev;
    const luu=Math.round(x.dan*(doi*0.12+(giac(p)?0.03:0)+(x.trat<30?0.02:0)));
    x.dan=Math.max(2000,Math.round(x.dan*(1+sinh-tu))-luu);x.luu=luu;
    /* lưu dân sang khu kề no đủ, yên ổn hơn; phần còn lại vào rừng làm cướp */
    const di=ke(p).filter(q=>KK[q]&&!giac(q)&&KK[q].doi<doi).sort((a,b)=>(KK[b].thinh+KK[b].trat)-(KK[a].thinh+KK[a].trat));
    if(luu>0&&di.length){const q=di[0];KK[q].dan+=Math.round(luu*0.65);KK[q]._nhan=(KK[q]._nhan||0)+Math.round(luu*0.65)}
    if(doi>0.08)tin.push({p,m:`Đói kém ở ${tenP(p)}${doi>0.3?', người chết đói đầy đường':''}${x.cuu?', triều đình mở kho phát chẩn':''}.`});
    /* dịch sinh ra từ đói, chiến, đông đúc, và lây từ khu kề */
    if(x.dich>0)x.dich=Math.max(0,x.dich-12);
    const lay=ke(p).some(q=>KK[q]&&KK[q].dich>0);const pd=0.008+doi*0.3+(A.k==='kinh'?0.015:0)+(giac(p)?0.04:0)+(lay?0.1:0)+(x.hit&&x.hit.k==='lam'?0.5:0);
    if(!x.dich&&Math.random()<pd)dichMoi.push(p)}
  dichMoi.forEach(p=>{KK[p].dich=R(6,14);tin.push({p,m:`Dịch bệnh lan ở ${tenP(p)}.`,dich:1})});
  /* 5. của cải, trật tự, lòng dân, đất, thủy lợi */
  for(const p in KK){const x=KK[p];const n=natOf(p);const o=kt.n[n];const v=vuaN(n);const A=P()[p];
    const no=cl(x.kho/x.can,0,1.2);const hangNg=x.hang/Math.max(1,x.dan);
    const tThinh=cl(15+25*Math.min(1,(no+0.15)/0.45)+45*Math.min(1.5,hangNg/0.45)-x.doi*60-cuopO(p)*0.1,0,100);x.thinh=Math.round(x.thinh+(tThinh-x.thinh)*0.3);
    const tran=tranKhu(p); /* lính trấn giữ trên nghìn dân ở khu này */
    const tTrat=cl(50+(v.tai-50)/4+Math.min(12,tran*0.9)-cuopO(p)*0.3+phaiO(p)*0.06-x.doi*70-(giac(p)?28:0)-(A.natGoc!==n?15:0)-(x.dich?8:0)+(x.long-50)/5-(x.thinh<30?6:0),0,100);
    x.trat=Math.round(x.trat+(tTrat-x.trat)*0.35);
    const tLong=cl(50+(v.duc-50)/2.5-(o.thue-0.1)*260-x.doi*55+(x.cuu?12:0)+(x.thinh-50)/6-(A.natGoc!==n?22:0)-(giac(p)?10:0)-(x.trat<40?6:0),0,100);
    x.long=Math.round(x.long+(tLong-x.long)*0.3);x.cuu=0;
    /* khai hoang khi chật đất và yên ổn; thủy lợi hư dần, quan tốt và kho dư thì sửa */
    if(x.dan*x.nong>x.dat*0.95&&x.trat>=45&&x.dat<x.datMax)x.dat=Math.min(x.datMax,Math.round(x.dat*(1+0.012*(x.trat/100))));
    x.thuy=cl(x.thuy-1.5,10,100);x.thanh=cl(x.thanh-0.8,5,100);
    /* nghề dịch chuyển chậm: thịnh và yên thì thêm thợ, buôn; đói thì về ruộng */
    const tBuon=(BUON0[A.k]||0.06)*(0.7+0.6*x.thinh/100);const tNong=cl((NONG0[A.k]||0.8)+(x.doi>0?0.05:0)-(x.thinh-50)/1000,0.35,0.9);
    x.buon=x.buon+(tBuon-x.buon)*0.1;x.nong=x.nong+(tNong-x.nong)*0.1;x.tho=Math.max(0.04,1-x.nong-x.buon);x.hit=null}
  /* 6. ngân sách từng nước */
  for(const n in kt.n){const o=kt.n[n];const v=vuaN(n);const L=khuCua(n);if(!L.length)continue;
    const dan=L.reduce((a,p)=>a+KK[p].dan,0);o._danN=dan;
    const thu=Math.round(o._thu||0);o._thu=0;
    /* lương thừa đem bán lấy bạc, thiếu thì mua (đắt hơn) */
    const canL=o.quan*4;if(o.luong>canL*2){const b=o.luong-canL*2;o.luong-=b;o.bac+=Math.round(b*GIA_LUA*0.8)}
    else if(o.luong<canL&&o.bac>0){const m=Math.min(canL-o.luong,Math.round(o.bac/(GIA_LUA*1.3)));o.luong+=m;o.bac-=Math.round(m*GIA_LUA*1.3)}
    const quanLai=dan*0.004,cung=dan*({minh:0.002,thu:0.003,au:0.003,hon:0.006,bao:0.008}[v.loai]||0.003)+Math.max(0,o.bac-thu*3)*({minh:0.05,thu:0.08,au:0.08,hon:0.2,bao:0.25}[v.loai]||0.08); /* khố đầy thì xây cung điện, ban thưởng, yến tiệc */
    const tienLinh=o.quan*2*(1+(o.chienT||0)/12*0.8);
    let congTrinh=0;const du=o.bac+thu-quanLai-cung-tienLinh;
    if(du>thu*0.8){const lo=cl(v.tai/80,0.3,1.1);congTrinh=Math.round((du-thu*0.8)*0.3*lo);const moi=congTrinh/L.length;for(const p of L){const x=KK[p];
      x.thuy=cl(x.thuy+Math.min(4*lo,moi/(x.dan/20000)*0.4),0,100);x.thanh=cl(x.thanh+Math.min(3*lo,moi/(x.dan/60000)*0.2),0,100)}}
    o.thu=thu;o.chi=Math.round(quanLai+cung+tienLinh+congTrinh);o.bac=Math.round(o.bac+thu-o.chi);
    /* quân: theo đe dọa và theo sức nuôi; tuyển từ nông, giải ngũ thì về ruộng */
    const dangDanh=(W.wars||[]).some(w=>w.a===n||w.b===n);const doa=Object.keys(W.ten||{}).some(i=>{const b=D().BORDER[i];return b&&(b[0]===n||b[1]===n)&&(W.ph[i]||0)>=1});
    const nuoi=Math.max(0,(thu*0.5))/(3*GIA_LUA+2);const muon=dan*(0.009+(doa?0.003:0)+(dangDanh?0.006:0));
    const dich=Math.min(muon,nuoi*(o.bac>0?1.1:0.8));o.quan=Math.max(Math.round(dan*0.003),Math.round(o.quan+(dich-o.quan)*0.2));
    /* thuế: theo tính vua, chiến sự, khố cạn */
    const tThue=(THUE0[v.loai]||0.1)+(dangDanh?0.04:0)+(o.bac<0?0.03:0)+(o.bac<-thu?0.03:0)-(o.bac>thu*2&&['minh','thu','au'].includes(v.loai)?0.025:0);o.thue=cl(o.thue+(tThue-o.thue)*0.5,0.05,0.32);
    /* vỡ nợ: quân bỏ trốn, lòng dân, trật tự tụt */
    if(o.bac<-thu*0.5){o.no++;o.quan=Math.round(o.quan*0.85);L.forEach(p=>{KK[p].trat=cl(KK[p].trat-6,0,100);KK[p].long=cl(KK[p].long-5,0,100)});
      if(o.no===1||o.no%3===0)tin.push({nat:n,m:`Quốc khố ${tenN(n)} cạn, lính bị nợ lương bỏ trốn nhiều.`})}else o.no=0;
    o.chienT=0}
  /* 7. ổ cướp và dân loạn sinh từ lưu dân, đói và trật tự kém */
  noiLoan(tin);
  /* 8. môn phái sống bằng bảo hộ và sản nghiệp */
  monPhai();
  /* tin: chỉ báo nơi nhà ở, khu kề, nước nhà */
  const h=nha();const hn=h&&natOf(h);
  tin.forEach(t=>{const gan=t.p?(t.p===h||ke(h).includes(t.p)):t.nat===hn;const cungNuoc=t.p?natOf(t.p)===hn:t.nat===hn;if(gan||cungNuoc)news(t.m,gan)});
  /* dịch ở nơi nhà ở */
  if(h&&KK[h].dich>0){s.epiRisk=Math.max(s.epiRisk||0,0.5);if(!s.epi&&Math.random()<0.5){s.epi=true;s.epiEnd=s.t+R(3,5)}}
  kt.tin=tin.slice(0,12);
  if(window.BN_TGEV)try{window.BN_TGEV(kt,tin)}catch(e){console.error(e)} /* d.1.5.86: sự kiện cho nhà ở khu đói, dịch, đê vỡ, dân loạn (ev-d1586a.js) */}

function tranKhu(p){const s=S();const n=natOf(p);const o=s.kt.n[n];if(!o)return 5;const w=q=>({bien:3,kinh:2.5}[P()[q].k]||1);
  const tong=khuCua(n).reduce((a,q)=>a+w(q)*s.kt.k[q].dan,0)||1;return o.quan*w(p)/tong*1000}
function noiLoan(tin){const s=S();const T=window.BN_TL;if(!T||!s.fz)return;const KK=s.kt.k;
  for(const p in KK){const x=KK[p];const cuop=T.o(p).filter(f=>T.LOAI[f.loai].nh==='cuop'||T.LOAI[f.loai].nh==='giao');
    /* lưu dân không có chỗ đi vào ổ cướp sẵn có, làm ổ ấy lớn lên */
    const vao=x.luu*0.35;if(cuop.length&&vao>0){const f=cuop.sort((a,b)=>b.pow-a.pow)[0];f.pow=cl(f.pow+Math.min(14,vao/Math.max(1,x.dan)*400),0,100);f._lu=1}
    /* ổ cướp cướp của dân; quân trấn giữ đè ổ cướp */
    cuop.forEach(f=>{x.kho=Math.round(x.kho*(1-f.pow/900));x.thinh=cl(x.thinh-f.pow/40,0,100);
      /* ổ cướp lớn lên nơi trật tự kém, đất hiểm, dân nghèo; bị quân trấn giữ đè. Đất hiểm thì khó dẹp tận gốc */
      const hiem=has(p,['nui','rung','dam','samac','bien'])?2:0;let tieu=0;const o=s.kt.n[natOf(p)];
      if(o&&f.pow>=45&&o.bac>(o.thu||0)*0.2&&!(s.w.wars||[]).some(w=>w.a===natOf(p)||w.b===natOf(p))){tieu=R(4,12)*(o.quan/Math.max(1,o._danN||1)*1000/10);o.bac-=Math.round(o.quan*0.05)}
      if(f._moi===s.t)return;f.pow=cl(f.pow+(55-x.trat)/9+(40-x.thinh)/20+hiem-Math.max(0,tranKhu(p)-8)*0.5-tieu-Math.max(0,f.pow-45)/8,0,100);if(tieu>=8&&f.pow<20)tin.push({p,m:`Quan quân tiễu trừ ${f.n}.`})});
    /* dân loạn nổi lên ở nơi không còn gì để mất */
    const nguy=(x.doi>0.15?1:0)+(x.long<25?1:0)+(x.trat<30?1:0);
    if(nguy>=2&&cuop.length<2&&Math.random()<0.25+0.15*nguy){const loai=x.long<20&&Math.random()<0.45?'hoigiao':has(p,['nui','rung'])?'sontac':has(p,['bien'])?'haitac':has(p,['samac'])?'macphi':'thophi';
      const L=T.LOAI[loai];const ten=(L.ten&&L.ten[Math.floor(Math.random()*L.ten.length)]||'Toán loạn dân')+' ở '+tenP(p);try{const f=T.lap?T.lap(loai,ten,p,cl(Math.round(20+x.luu/Math.max(1,x.dan)*900),20,60)):null;if(f){f._moi=s.t;s.fz.l.push(f);tin.push({p,loan:f.id,m:`${x.doi>0.15?'Dân đói':'Dân cùng quẫn'} ở ${tenP(p)} tụ lại thành ${L.n} (${f.n}).`})}}catch(e){}
      if(natOf(p)==='trieu'&&s.dyn)s.dyn.loan=cl((s.dyn.loan||0)+2,0,100)}}}
function monPhai(){const s=S();const KK=s.kt.k;const sects=(s.wr&&s.wr.sects)||[];
  for(const sc of sects){const x=KK[sc.p];if(!x)continue;const ds=sc.ds||100;
    /* phí bảo hộ: các làng quanh núi nộp theo dân và độ giàu; khu kề nộp một phần nếu phái đủ mạnh. Tà phái thu bằng cách ép, làm dân nghèo đi */
    const vung=[sc.p].concat((sc.pow||0)>=60?ke(sc.p).filter(q=>natOf(q)===natOf(sc.p)):[]).concat((sc.pd||[]).filter(q=>KK[q])).concat((sc.ter||[]).filter(q=>KK[q])); /* d.1.5.87: phân đà của phái người chơi lập thu như khu kề; d.1.5.121: vùng thu phí giành được sau chiến tranh phái (sc.ter) */
    const ter=new Set(sc.ter||[]);const tan=sc.tan!=null&&s.t-sc.tan<120;const biChiem=sects.some(z=>z!==sc&&(z.ter||[]).includes(sc.p)); /* phái tan còn tàn dư thu ít; nơi gốc bị phái khác chiếm thì thu nửa */
    const phan=q=>{const L=sects.filter(z=>z.p===q);const t=L.reduce((a,z)=>a+(z.pow||40),0)||1;return (sc.pow||40)/t};
    let phi=0;[...new Set(vung)].forEach((q,i)=>{const y=KK[q];phi+=y.dan*(sc.al==='chinh'?0.0016:0.0012)*(y.thinh/50)*(i===0?phan(q)*(biChiem?0.5:1):ter.has(q)?0.5:0.25)*(0.5+0.5*y.trat/100)*(tan?0.2:1);if(sc.al==='ta')y.thinh=cl(y.thinh-0.6,0,100)});
    /* sản nghiệp: chính phái ruộng chùa, tiêu cục, dược đường; trung lập buôn bán; tà phái buôn lậu, sòng bạc */
    const nghiep=ds*({chinh:1.0,trung:1.4,ta:1.3}[sc.al]||1.2)*(0.6+0.4*x.thinh/100);
    const nuoi=ds*4; /* bạc mỗi đệ tử mỗi năm: ăn mặc, binh khí, thuốc */
    const bongPC=(G().gh&&G().gh.bongNam)?G().gh.bongNam(sc):0; /* bổng người nhà mình trong phái, bạc */
    const kho=(sc.kho||0)/1000+phi+nghiep-nuoi-bongPC;sc.thu=Math.round(phi+nghiep);sc.chi=Math.round(nuoi+bongPC);
    /* đệ tử: kho dư thì thu thêm từ dân khu, kho âm thì đệ tử bỏ đi */
    let dsMoi=ds;if(tan&&kho>=0){}else if(sc.dsMax&&ds>=sc.dsMax){}else if(kho>nuoi*0.5)dsMoi=Math.round(ds+Math.min(ds*0.08,x.dan*0.0001,(kho-nuoi*0.5)/8));else if(kho<0)dsMoi=Math.round(ds*0.9);
    /* kho dư quá ba năm nuôi thì phái xây cất, mua dược liệu, đúc binh khí (tiêu đi, sức phái nhích lên chút) */
    let kho2=kho;if(kho2>nuoi*3){kho2=nuoi*3+(kho2-nuoi*3)*0.5;sc._xay=1}
    sc.ds=Math.max(15,sc.dsMax?Math.min(sc.dsMax,dsMoi):dsMoi);sc.kho=Math.round(Math.max(-nuoi*0.5,kho2)*1000);
    /* sức phái theo đệ tử, kho và người cầm đầu */
    const f=window.BN_TL&&s.fz&&s.fz.l.find(z=>z.sect===sc.id&&!z.chet);const vo=f&&f.chu&&f.chu.st?f.chu.st.vo||100:100;
    const tPow=cl(Math.round(22*Math.log(sc.ds/40)+cl((vo-120)/5,-8,8)+(kho>0?3:-6)+(sc._xay?3:0)+(sc.son?(sc.son-1)*3:0)),5,100);sc._xay=0;sc.pow=Math.round((sc.pow||50)+(tPow-(sc.pow||50))*0.25);if(f)f.pow=sc.pow}}

/* ---------- thiên tai (gọi từ w_dis khi tai họa ập xuống) ---------- */
function thienTai(d){const kt=ensure();if(!kt)return;const DIS=D().DIS||{};const D0=DIS[d.k]||{};
  d.provs.forEach(p=>{const x=kt.k[p];if(!x)return;const crop=cl(1-(1-(D0.crop!=null?D0.crop:0.7))*d.sev/2,0.2,1);
    x.hit={k:d.k,sev:d.sev,crop:Math.min(x.hit?x.hit.crop:1,crop)};
    if(d.k==='lu'||d.k==='bao')x.thuy=cl(x.thuy-8*d.sev,5,100);if(d.k==='lam')x.dich=Math.max(x.dich,R(4,8));
    if(['bao','tuyet','lu'].includes(d.k))x.kho=Math.round(x.kho*(1-0.08*d.sev))})}

/* ---------- chiến tranh ---------- */
function chienThang(){const kt=ensure();if(!kt)return;const W=S().W||S().w;(W.wars||[]).forEach(w=>{[w.a,w.b].forEach(n=>{const o=kt.n[n];if(!o)return;o.chienT=(o.chienT||0)+1;
  /* hành quân: tiền và lương thêm mỗi tháng */
  o.bac-=Math.round(o.quan*0.13);o.luong-=Math.round(o.quan*0.12)})});
  (W.xung||[]).forEach(x=>{[x.a,x.b].forEach(n=>{const o=kt.n[n];if(o){o.bac-=Math.round(o.quan*0.04);o.luong-=Math.round(o.quan*0.04)}})})}
function danhDuoc(n){const o=N(n);if(!o)return true;const thang=(o.thu||1)/12;return o.bac>=thang*4&&o.luong>=o.quan*1.5&&o.quan>=(o._danN||1)*0.005}
function kiet(w){for(const n of [w.a,w.b]){const o=N(n);if(!o)continue;const thang=(o.thu||1)/12;if(o.bac<-thang*8&&o.luong<o.quan*0.5)return `${tenN(n)} cạn lương, phải bãi binh`}return null}
function sucQ(n){const o=N(n);if(!o)return 1;const L=khuCua(n);const KK=S().kt.k;const long=L.length?L.reduce((a,p)=>a+KK[p].long*KK[p].dan,0)/Math.max(1,L.reduce((a,p)=>a+KK[p].dan,0)):50;
  const no=o.luong>=o.quan*1.5?1:o.luong>0?0.8:0.6;return o.quan*(0.6+0.4*long/100)*no*(o.bac<0?0.85:1)}
function suc(n,muc,thu){if(!ensure())return 0;const o=N(n);if(!o)return 0;const L=khuCua(n);const KK=S().kt.k;const dan=L.reduce((a,p)=>a+KK[p].dan,0)||1;
  const long=L.reduce((a,p)=>a+KK[p].long*KK[p].dan,0)/dan;const no=o.luong>=o.quan*1.5?1:o.luong>0?0.8:0.5;
  /* lương đủ, lòng dân, khố, số lính trên nghìn dân (so với mức 11) */
  let v=cl(12*(no-0.8)+(long-50)/5+(o.bac<0?-6:0)+(o.quan/dan*1000-11)*0.8,-16,16);if(thu&&muc&&K(muc)){const x=K(muc);v+=(x.thanh-40)/8+(x.long-50)/12}return v}
function tran(p,thang,thua,lay){const kt=ensure();if(!kt)return;const x=kt.k[p];const a=kt.n[thang],b=kt.n[thua];
  if(a)a.quan=Math.round(a.quan*(1-0.02-Math.random()*0.02));if(b)b.quan=Math.round(b.quan*(1-0.03-Math.random()*0.04));
  if(x){x.dan=Math.round(x.dan*(1-0.012-Math.random()*0.02));const cuop=Math.round(x.kho*0.4);x.kho-=cuop;if(a)a.luong+=Math.round(cuop*0.5);x.thuy=cl(x.thuy-6,5,100);x.thanh=cl(x.thanh-R(8,18),5,100);x.trat=cl(x.trat-12,0,100)}}
function giuDuoc(p,a,b){const kt=ensure();if(!kt)return;[a,b].forEach(n=>{const o=kt.n[n];if(o)o.quan=Math.round(o.quan*(1-0.01-Math.random()*0.015))});const x=kt.k[p];if(x){x.dan=Math.round(x.dan*0.992);x.thuy=cl(x.thuy-2,5,100);x.thanh=cl(x.thanh-R(3,8),5,100)}}
function xungDot(x){const kt=ensure();if(!kt)return;[x.a,x.b].forEach(n=>{const o=kt.n[n];if(o)o.quan=Math.round(o.quan*(1-0.005-Math.random()*0.008))});(x.front||[]).forEach(p=>{const y=kt.k[p];if(y){y.kho=Math.round(y.kho*0.9);y.trat=cl(y.trat-6,0,100)}})}
/* lý do gây chiến từ kinh tế: đói ở vùng biên, láng giềng yếu mà nhà giàu */
function lyDo(a,b,front){const kt=ensure();if(!kt)return null;const out={p:0,L:[]};
  const doi=(front||[]).map(p=>kt.k[p]).filter(x=>x&&x.doi>0.12);if(doi.length){out.p+=0.7;out.L.push('vùng biên đói kém, dân đói kéo sang bên kia cướp lương')}
  const sa=sucQ(a),sb=sucQ(b);const oa=N(a),ob=N(b);
  if(oa&&ob){const giau=n=>{const o=N(n);return o.bac>(o.thu||1)*0.8};if(sa>sb*1.5&&giau(a)&&!giau(b)){out.p+=0.5;out.L.push(`${tenN(a)} thấy bên kia binh yếu kho rỗng, muốn lấn đất`)}
    else if(sb>sa*1.5&&giau(b)&&!giau(a)){out.p+=0.5;out.L.push(`${tenN(b)} thấy bên kia binh yếu kho rỗng, muốn lấn đất`)}
    if(!danhDuoc(a)&&!danhDuoc(b)){out.p-=0.9;out.ngheo=1}}
  return out}

/* ---------- nối vào nhà người chơi ---------- */
/* giá lúa ngô theo kho khu (số tháng lương còn), mặc định khoảng 3,6 tháng là giá thường */
function giaMul(p,g){const x=K(p);if(!x)return 1;if(g==='lua'||g==='ngo'){const k=x.kho/Math.max(1,x.can||x.dan*AN);return cl(Math.pow(0.3/Math.max(0.04,k),0.3),0.75,2.2)}
  if(['to','gom','che','duong','huong'].includes(g))return cl(0.9+0.2*x.thinh/100,0.85,1.15);return 1}
/* thu nhập nghề tự làm theo độ thịnh khu đang ở; nghề nông theo được mùa */
const NGHE_NONG=['nong','tieu','chan','ngu','san'];
function thuMul(j){const h=nha();const x=h&&K(h);if(!x)return 1;if(['quan','quan_ngu','hiep','chu','none'].includes(j))return 1;
  if(NGHE_NONG.includes(j))return cl(0.85+0.15*Math.min(1.2,(x.sx||x.can)/Math.max(1,x.can))+(x.trat-50)/500,0.7,1.15);
  return cl(0.8+0.4*x.thinh/100,0.75,1.2)}
/* số liệu triều đình Đại Nguyễn lấy từ mô hình */
function dyn(d){const o=N('trieu');if(!o||!d)return;const L=khuCua('trieu');const KK=S().kt.k;const dan=L.reduce((a,p)=>a+KK[p].dan,0)||1;
  const long=L.reduce((a,p)=>a+KK[p].long*KK[p].dan,0)/dan,trat=L.reduce((a,p)=>a+KK[p].trat*KK[p].dan,0)/dan;
  d.qk=cl(Math.round(50+22*Math.log2(Math.max(0.05,(o.bac+o.luong*GIA_LUA)/Math.max(1,o.chi||o.thu||1)+0.0001))),0,100);
  d.dt=Math.round(long);d.loan=cl(Math.round((d.loan||0)+((100-trat)*0.5-(d.loan||0))*0.3),0,100)}
/* lời tả cho người chơi: chỉ khu nhà ở hoặc đã biết giá */
const muc=(v,L)=>L[v>=75?0:v>=55?1:v>=35?2:v>=18?3:4];
function danTxt(v){return v>=1e6?`khoảng ${(v/1e6).toFixed(1).replace('.',',')} triệu`:`khoảng ${Math.round(v/1e4)} vạn`}
function moTa(p){const x=K(p);if(!x)return '';const h=nha();const biet=p===h||(window.BN_BIET&&window.BN_BIET.coGia&&window.BN_BIET.coGia(p,'lua'));if(!biet)return '';
  const no=x.kho/Math.max(1,x.can||x.dan*AN);
  const mua=x.doi>0.12?'năm rồi đói kém':x.mua!=null&&x.mua<0.88?'năm rồi mất mùa':x.mua!=null&&x.mua>1.1?'năm rồi được mùa':'mùa màng tạm đủ';
  return `<p class="kvline">Dân ${danTxt(x.dan)} · ${mua} · kho lẫm ${no>=0.6?'đầy':no>=0.3?'vừa':no>=0.12?'vơi':'cạn'} · ${muc(x.thinh,['phồn thịnh','khá giả','tạm được','nghèo','xơ xác'])} · ${muc(x.trat,['yên bình','yên ổn','có trộm cướp','loạn lạc','hỗn loạn'])} · lòng dân ${muc(x.long,['rất thuận','thuận','dửng dưng','oán','căm phẫn'])}${x.dich>0?' · <span class="down">đang có dịch</span>':''}</p>`}
function moTaNuoc(n){const o=N(n);if(!o)return '';const th=(o.thu||1);const kho=o.bac/th;
  return `Quốc khố ${kho>=1.5?'dồi dào':kho>=0.6?'đủ dùng':kho>=0?'eo hẹp':'cạn, nợ lương lính'} · quân ${danTxt(o.quan).replace('khoảng ','khoảng ')} · thuế ${o.thue>=0.18?'nặng':o.thue>=0.12?'vừa':'nhẹ'}`}

/* thuế suất nước đang ở so với mức thường 10% */
function thueMul(){const h=nha();const o=h&&N(natOf(h));return o?cl(o.thue/0.1*(window.BN_LK?window.BN_LK.thueNha():1),0.6,2.2):1}
/* số lính trấn giữ thật ở một khu */
function tranSo(p){const x=K(p);return x?Math.round(tranKhu(p)*x.dan/1000):0}
/* ---------- tổng số để test và admin ---------- */
function tong(){const kt=ensure();if(!kt)return null;const out={};for(const n in kt.n){const L=khuCua(n);const o=kt.n[n];out[n]={khu:L.length,dan:L.reduce((a,p)=>a+kt.k[p].dan,0),bac:Math.round(o.bac),luong:Math.round(o.luong),quan:o.quan,thue:+o.thue.toFixed(3),thu:Math.round(o.thu),chi:Math.round(o.chi),no:o.no}}return out}

X.fn.ktNam=nam;X.fn.ktThang=chienThang;
G().kt={thueMul,tranSo,ke,natOf,ensure,K,N,nam,thienTai,chienThang,danhDuoc,kiet,suc,sucQ,tran,giuDuoc,xungDot,lyDo,giaMul,thuMul,dyn,moTa,moTaNuoc,tong,GIA_LUA};
});
