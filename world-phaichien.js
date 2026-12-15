/* Bách Niên Thế Gia · d.1.5.121 · CHIẾN TRANH GIỮA CÁC MÔN PHÁI, CÁCH C (chủ dự án chọn sau Tin 43; Tin 74 "làm tiếp các việc trên đi").
   Một việc duy nhất: chiến tranh phái nổ ra vì kinh tế, đánh bằng đoàn đệ tử thật trên bản đồ, kết thúc thì chia lại vùng thu phí.
   Nguyên cớ (timXung, xét mỗi năm khi giang hồ đã yên 5 năm):
     vung  hai phái cùng thu phí bảo hộ một khu (vùng thu của phái: khu gốc, khu kề khi sức từ 60, phân đà, vùng đã giành sc.ter)
     kho   phái cạn kho lấn sang khu của phái giàu ở gần
     ta    tà phái ép dân, khu sa sút, chính phái gần đó ra tay
     mc    minh chủ hiệu triệu võ lâm đánh tà phái
   Minh chủ: người nhà là minh chủ thì có việc riêng (pcm_xu xử tranh chấp trước khi khai chiến, pcm_hop triệu tập võ lâm, pcm_le thu lễ các phái, pcm_ta đánh tà phái; ev-d15121a.js);
     minh chủ NPC tự hòa giải (theo võ và sức phái mình), tự thu lễ, có khi hiệu triệu đánh tà phái mạnh.
   Đang chiến (S.wr.gwar của engine-x.js, thêm ly, vung, lien): mỗi tháng mỗi phái có thể xuất một đoàn đệ tử (tối đa hai đoàn đang đi) loại 'pchien' của world-lo.js,
     đi từ khu gốc tới khu tranh hay khu gốc của địch; hai đoàn khác phe vào cùng khu hay khu kề nhau thì đụng trận như đạo quân; tới nơi thì đánh vào người giữ nhà.
     Mỗi trận: người chết thật trong sổ đệ tử (BN_WPHAI.tuTran), thắng cộng điểm chiến (da, db) mà engine-x.js dùng để định thắng thua cuối cuộc.
     Người nhà trong một trong hai phái có thể gặp hộp phc_tran (một năm một lần mỗi người); đoàn đi vào khu nhà mình thì gặp wlo_pchien.
   Kết thúc (ket, engine-x.js gọi): bên thắng lấy khu tranh vào vùng thu phí (sc.ter, engine-tg.js monPhai thu phí ở đó), lấy nửa kho dương của bên thua;
     bên thua mất 20–40% đệ tử; còn dưới 30 người hay sức từ 12 trở xuống thì tan (sc.tan: 10 năm chỉ còn tàn dư, thu phí 20%, không thu thêm người; người nhà mất phái).
   Mọi con số là tao chọn, chưa chơi tay. Xuất: window.BN_WPC. */
(function(){
let X=null;
const S=()=>X&&X.S;const G=()=>X.EC.G;const P=()=>window.D.PROV;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const tenP=p=>(P()[p]||{}).n||p;
const ke=p=>(window.D.ADJ[p]||[]).map(z=>z[0]);
const sects=()=>{const s=S();return (s&&s.wr&&s.wr.sects)||[]};
const by=id=>sects().find(z=>z.id===id)||null;
const song=sc=>!!sc&&!(sc.tan!=null&&S().t-sc.tan<120);
const KK=p=>{try{const k=G().kt.ensure?G().kt.ensure():S().kt;return k&&k.k&&k.k[p]}catch(e){return null}};
const fzOf=sc=>{const T=window.BN_TL;return T&&T.song?T.song().find(f=>f.sect===sc.id):null};
const nuoi=sc=>(sc.ds||100)*4*1000; /* kho phái tính bằng đồng (bạc × 1000), nuôi mỗi đệ tử 4 bạc một năm */
const mcI=()=>{try{return G().gh&&G().gh.mcInfo?G().gh.mcInfo():null}catch(e){return null}};
const nhaP=()=>{const s=S();return s&&s.loc&&s.loc.p};
const gan=p=>{const h=nhaP();return !!(h&&p&&(h===p||ke(h).includes(p)))};
const nguoiPhai=sc=>X.alive().filter(c=>X.inClan(c)&&c.flags&&c.flags.ghs===sc.id&&(c.flags.gh||0)>=1);
const tin=(m,p,ai)=>{try{if(ai||gan(p)){if(X.EC.w_news)X.EC.w_news(m,gan(p));else X.log(m,'hi')}}catch(e){}};

/* ---------- vùng thu phí và nguyên cớ ---------- */
function vungPhi(sc){const nat=P()[sc.p]&&P()[sc.p].nat;return [...new Set([sc.p].concat((sc.pow||0)>=60?ke(sc.p).filter(q=>P()[q]&&P()[q].nat===nat):[]).concat(sc.pd||[]).concat(sc.ter||[]))].filter(q=>P()[q])}
function timXung(){const L=sects().filter(song);const out=[];
  for(const a of L)for(const b of L){if(a===b)continue;const A=vungPhi(a),B=vungPhi(b);const chung=A.filter(q=>B.includes(q));
    if(chung.length&&(a.pow||50)>=(b.pow||50)&&(a.pow||50)>=35)out.push({a,b,ly:'vung',vung:chung.includes(b.p)?b.p:chung[0],w:1+chung.length*0.3});
    if((a.kho||0)<0&&(b.kho||0)>nuoi(b)&&(b.p===a.p||ke(a.p).includes(b.p)||A.includes(b.p)))out.push({a,b,ly:'kho',vung:b.p,w:1.6});
    if(a.al==='chinh'&&b.al==='ta'){const x=KK(b.p);const gn=b.p===a.p||ke(a.p).includes(b.p)||ke(a.p).some(q=>ke(q).includes(b.p));if(gn&&x&&x.thinh<45&&(a.pow||50)>=(b.pow||50)-10)out.push({a,b,ly:'ta',vung:b.p,w:1.3})}}
  return out}
function chonW(L){const t=L.reduce((s,z)=>s+z.w,0);let r=Math.random()*t;for(const z of L){r-=z.w;if(r<=0)return z}return L[L.length-1]}
function lyTxt(w){if(!w)return 'vì địa bàn';const a=by(w.a),b=by(w.b);const v=w.vung?tenP(w.vung):'';
  if(w.ly==='vung')return `vì tranh quyền thu phí bảo hộ ở ${v}`;
  if(w.ly==='kho')return `vì ${a?a.n:'một phái'} cạn kho, lấn sang ${v} là đất của ${b?b.n:'phái kia'}`;
  if(w.ly==='ta')return `vì ${b?b.n:'tà phái'} ép dân ở ${v}, ${a?a.n:'chính phái'} ra tay`;
  if(w.ly==='mc')return `theo hiệu triệu của Võ lâm minh chủ đánh ${b?b.n:'tà phái'}`;
  return 'vì địa bàn'}

/* ---------- khai chiến, hòa giải ---------- */
function khai(a,b,ly,vung,o){const s=S();const W=s.wr;o=o||{};if(!W||W.gwar||!song(a)||!song(b)||a===b)return null;
  const w={a:a.id,b:b.id,t:s.t,len:R(2,4),yrs:0,da:o.da||0,db:0,ly,vung:vung||b.p,lien:o.lien?1:0};W.gwar=w;W.xuCho=null;dem('khai_'+ly);
  X.log(`Giang hồ dậy sóng: ${a.n} và ${b.n} khai chiến ${lyTxt(w)}.`,'hi');
  X.alive().filter(p=>X.inClan(p)&&p.flags&&(p.flags.ghs===a.id||p.flags.ghs===b.id)&&(p.flags.gh||0)>=1).forEach(p=>X.later(p,'gh_phai_chien',R(1,10)));
  return w}
function hoaGiai(k,ai){const s=S();const W=s.wr;dem('hoa');const yeu=(k.a.pow||50)<(k.b.pow||50)?k.a:k.b,manh=yeu===k.a?k.b:k.a;
  if((yeu.kho||0)>0){const v=Math.round(yeu.kho*0.15);yeu.kho-=v;manh.kho=(manh.kho||0)+v}W.gwarEnd=s.t;W.xuCho=null;
  tin(`${ai} đứng ra hòa giải ${k.a.n} và ${k.b.n}; ${yeu.n} chịu lép, nộp bồi cho ${manh.n}.`,k.vung,nguoiPhai(k.a).length+nguoiPhai(k.b).length>0)}
function nam(){const s=S();const W=s&&s.wr;if(!W||!W.sects||W.sects.length<2)return;
  for(const sc of W.sects)if(sc.tan!=null&&s.t-sc.tan>=120)sc.tan=null;
  if(W.xuCho!=null&&s.t-W.xuCho>12)W.xuCho=null;
  const m=mcI();
  if(m&&m.pc&&m.pc.dead==null)minhChuNha(m.pc,W);else if(m&&m.sc)minhChuNpc(m,W);
  if(W.gwar||s.t-(W.gwarEnd==null?-999:W.gwarEnd)<60||W.xuCho!=null)return;
  const L=timXung();if(!L.length||!X.chance(cl(0.06+L.length*0.03,0.06,0.3)))return;
  const k=chonW(L);
  if(m&&m.pc&&m.pc.dead==null&&k.ly!=='ta'){const ms=m.pc.flags&&m.pc.flags.ghs;if(ms!==k.a.id&&ms!==k.b.id){W.xuCho=s.t;X.later(m.pc,'pcm_xu',R(1,3),{a:k.a.id,b:k.b.id,ly:k.ly,vung:k.vung});return}}
  if(m&&!m.pc&&m.sc&&k.ly!=='ta'&&m.sc!==k.a&&m.sc!==k.b&&X.chance(cl(0.15+((m.vo||100)-100)/400+((m.sc.pow||50)-50)/200,0.05,0.5))){hoaGiai(k,'Võ lâm minh chủ '+m.n);return}
  khai(k.a,k.b,k.ly,k.vung)}

/* ---------- minh chủ ---------- */
function taManh(){return sects().filter(z=>song(z)&&z.al==='ta').sort((a,b)=>(b.pow||50)-(a.pow||50))[0]||null}
function minhChuNha(c,W){const s=S();if(s.t-(W.mcT==null?-999:W.mcT)<12||X.age(c)<16)return;
  const xep=(id,d)=>{W.mcT=s.t;X.later(c,id,R(1,4),d||{})};
  const ta=taManh();
  if(!W.gwar&&ta&&(ta.pow||50)>=50&&s.t-(W.mcTa==null?-999:W.mcTa)>=48&&X.chance(0.4)){W.mcTa=s.t;xep('pcm_ta',{s:ta.id});return}
  if(s.t-(W.mcLe==null?-999:W.mcLe)>=36&&X.chance(0.5)){W.mcLe=s.t;xep('pcm_le');return}
  if(s.t-(W.mcHop==null?-999:W.mcHop)>=60&&X.chance(0.35)){W.mcHop=s.t;xep('pcm_hop')}}
function minhChuNpc(m,W){const s=S();
  if(s.t-(W.mcLe==null?-999:W.mcLe)>=36){W.mcLe=s.t;sects().filter(z=>song(z)&&z!==m.sc&&(z.kho||0)>0).forEach(z=>{const v=Math.round(z.kho*0.02);z.kho-=v;m.sc.kho=(m.sc.kho||0)+v})}
  const ta=taManh();
  if(!W.gwar&&ta&&song(m.sc)&&m.sc.al==='chinh'&&(ta.pow||50)>=60&&s.t-(W.gwarEnd==null?-999:W.gwarEnd)>=36&&X.chance(0.12))khai(m.sc,ta,'mc',ta.p,{lien:1,da:2})}

/* ---------- đoàn xuất chiến và đụng trận ---------- */
function soLo(){const s=S();if(!s.wlo)s.wlo={l:[],n:1,gap:-99};return s.wlo}
function xuat(sc,dich,w){const lo=window.BN_WLO;if(!lo)return null;const s=S();const tu=sc.p;let muc=w.vung&&w.vung!==sc.p?w.vung:dich.p;if(muc===tu)muc=dich.p;if(muc===tu)return null;
  const dg=lo.duong(tu,muc);if(!dg)return null;const WL=soLo();const f=fzOf(sc);const Wp=window.BN_WPHAI;let d0=null;try{const dd=Wp?Wp.top(sc,4,1).concat(Wp.top(sc,4,2)):[];d0=dd.length?dd[Math.floor(Math.random()*dd.length)]:null}catch(e){}
  const ng=cl(Math.round((sc.ds||100)*(0.06+Math.random()*0.06)),5,120);
  const o={id:'l'+(WL.n++),loai:'pchien',sect:sc.id,dich:dich.id,tu,muc,dg,di:0,t0:s.t,gap:0,ng,ng0:ng,fz:f?f.id:null,dti:d0?d0.i:null,dtn:d0?d0.n:null,viec:'xuất chiến đánh '+dich.n};WL.l.push(o);return o}
function luc(ng,sc,w){return ng*(0.6+(sc.pow||50)/100)*(0.75+Math.random()*0.5)*(w.lien&&sc.id===w.a?1.15:1)}
function diem(w,sc,v){if(sc.id===w.a)w.da=(w.da||0)+v;else w.db=(w.db||0)+v}
function chet(sc,n){const Wp=window.BN_WPHAI;if(!n||!sc)return 0;if(Wp&&Wp.tuTran)return Wp.tuTran(sc,n,'Tử trận khi '+sc.n+' giao tranh');sc.ds=Math.max(15,(sc.ds||100)-n);return n}
function goiNguoi(sc,dich,p,thang,mat){const s=S();nguoiPhai(sc).forEach(c=>{if(c.dead!=null||X.age(c)<16||s.t-((c.flags.pcTranT)==null?-999:c.flags.pcTranT)<12||!X.chance(0.35))return;c.flags.pcTranT=s.t;X.enqueue('ev',c.id,{ev:'phc_tran',data:{s:sc.id,o:dich.id,p,thang:thang?1:0,mat}})})}
const dem=k=>{const W=S().wr;W.pcSo=W.pcSo||{};W.pcSo[k]=(W.pcSo[k]||0)+1}; /* sổ đếm cho admin: số trận, số lần đánh tới nơi, hòa giải, khai chiến theo nguyên cớ */
function tran(o,q,w){const A=by(o.sect),B=by(q.sect);if(!A||!B)return;dem('tran');const la=luc(o.ng,A,w),lb=luc(q.ng,B,w);const T=la>=lb?o:q,L=T===o?q:o;const sT=T===o?A:B,sL=T===o?B:A;
  const mT=Math.max(1,Math.round(T.ng*(0.08+Math.random()*0.15))),mL=Math.max(1,Math.round(L.ng*(0.35+Math.random()*0.35)));T.ng-=mT;L.ng-=mL;
  const cT=chet(sT,Math.round(mT*0.6)),cL=chet(sL,Math.round(mL*0.6));diem(w,sT,2);const p=o._p;
  tin(`Đệ tử ${sT.n} và ${sL.n} đụng nhau ở ${tenP(p)}; ${sT.n} thắng, ${sL.n} bỏ lại ${cL} xác.`,p);
  goiNguoi(sT,sL,p,1,cT);goiNguoi(sL,sT,p,0,cL);
  const WL=soLo();if(L.ng<3)WL.l=WL.l.filter(z=>z!==L);if(T.ng<3)WL.l=WL.l.filter(z=>z!==T)}
function month(){const s=S();if(!s)return;const W=s.wr;const w=W&&W.gwar;const lo=window.BN_WLO;if(!lo)return;const WL=soLo();
  if(!w){if(WL.l.some(o=>o.loai==='pchien'))WL.l=WL.l.filter(o=>o.loai!=='pchien');return}
  const a=by(w.a),b=by(w.b);if(!a||!b)return;
  for(const [sc,dich] of [[a,b],[b,a]]){const dang=WL.l.filter(o=>o.loai==='pchien'&&o.sect===sc.id).length;if(dang<2&&X.chance(0.25))try{xuat(sc,dich,w)}catch(e){console.error(e)}}
  const L=WL.l.filter(o=>o.loai==='pchien');L.forEach(o=>{try{o._p=lo.khuTai(o)}catch(e){o._p=null}});
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const o=L[i],q=L[j];if(o.sect===q.sect||!o._p||!q._p||(o._p!==q._p&&!ke(o._p).includes(q._p))||!WL.l.includes(o)||!WL.l.includes(q))continue;tran(o,q,w)}}
/* đoàn tới nơi (world-lo.js toi gọi): đánh vào người giữ khu của địch */
function toi(o){const s=S();const w=s.wr&&s.wr.gwar;if(!w)return;const sc=by(o.sect),dich=by(o.dich);if(!sc||!dich)return;
  /* đường đi ngắn thì đoàn đi trọn trong một tháng: đoàn địch đang đi cùng tuyến (chung một khu trên đường) chặn đánh trước khi tới nơi */
  {const WL=soLo();const tuyen=(o.dg&&o.dg.di)||[o.tu,o.muc];const q=WL.l.find(z=>z.loai==='pchien'&&z.sect===o.dich&&((z.dg&&z.dg.di)||[z.tu,z.muc]).some(p=>tuyen.includes(p)));
    if(q){const chung=((q.dg&&q.dg.di)||[q.tu,q.muc]).find(p=>tuyen.includes(p));o._p=chung;q._p=chung;WL.l.push(o);tran(o,q,w);if(!WL.l.includes(o))return;WL.l=WL.l.filter(z=>z!==o)}}
  dem('toi');const giu=Math.max(4,Math.round((dich.ds||100)*0.1));const la=luc(o.ng,sc,w),lb=luc(giu,dich,{})*(o.muc===dich.p?1.2:1);
  if(la>=lb){const m=Math.max(1,Math.round(giu*(0.3+Math.random()*0.3)));const c=chet(dich,Math.round(m*0.6));chet(sc,Math.round(o.ng*0.08));diem(w,sc,3);
    if((dich.kho||0)>0){const v=Math.round(dich.kho*0.08);dich.kho-=v;sc.kho=(sc.kho||0)+v}
    tin(`Đệ tử ${sc.n} đánh vào ${tenP(o.muc)}, ${dich.n} mất ${c} người, kho bị cướp một phần.`,o.muc);goiNguoi(sc,dich,o.muc,1,0);goiNguoi(dich,sc,o.muc,0,c)}
  else{const m=Math.max(1,Math.round(o.ng*(0.4+Math.random()*0.3)));const c=chet(sc,Math.round(m*0.6));diem(w,dich,2);
    tin(`Đệ tử ${sc.n} đánh vào ${tenP(o.muc)} bị ${dich.n} đẩy lui, mất ${c} người.`,o.muc);goiNguoi(sc,dich,o.muc,0,c)}}

/* ---------- kết thúc ---------- */
function ket(win,lose,w){const s=S();const v=w&&w.vung;
  if(v&&v!==win.p&&!(win.ter||[]).includes(v)){win.ter=(win.ter||[]).concat([v]);X.log(`${win.n} giành quyền thu phí bảo hộ ở ${tenP(v)}.`,'hi')}
  if(v)lose.ter=(lose.ter||[]).filter(q=>q!==v);
  if((lose.kho||0)>0){const k=Math.round(lose.kho*0.5);lose.kho-=k;win.kho=(win.kho||0)+k}
  const mat=Math.round((lose.ds||100)*(0.2+Math.random()*0.2));lose.ds=Math.max(15,(lose.ds||100)-mat);try{if(window.BN_WPHAI)window.BN_WPHAI.khop(lose)}catch(e){}
  if((lose.ds||0)<30||(lose.pow||50)<=12){lose.tan=s.t;lose.ds=15;lose.kho=0;lose.ter=[];lose.pd=[];try{if(window.BN_WPHAI)window.BN_WPHAI.khop(lose)}catch(e){}X.log(`${lose.n} tan rã sau cuộc chiến, chỉ còn mấy chục người giữ núi.`,'gd')}
  else X.log(`${lose.n} thua trận, đệ tử bỏ đi khoảng ${mat} người.`,'hi');
  const m=mcI();if(w&&w.lien&&m&&m.pc&&m.pc.dead==null&&win.id===w.a)X.fx(m.pc,{fame:8});
  const WL=soLo();WL.l=WL.l.filter(o=>o.loai!=='pchien')}

window.BN_WPC={nam,month,toi,ket,khai,hoaGiai,timXung,vungPhi,lyTxt,xuat,tran,song,minhChuNha,minhChuNpc,taManh,get X(){return X}};
window.ENGX=window.ENGX||[];window.ENGX.push(x=>{X=x;x.yearly.push(()=>{try{nam()}catch(e){console.error(e)}});x.fn.pcNam=nam;x.fn.pcMonth=month;if(x.EC.G)x.EC.G.wpc=window.BN_WPC});
})();
