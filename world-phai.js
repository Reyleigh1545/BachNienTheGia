/* Bách Niên Thế Gia · d.1.5.99 · ĐỆ TỬ MÔN PHÁI LÀ NGƯỜI THẬT (chủ dự án 9/12, Tin 42 mục 4: "Làm người thật").
   Một việc duy nhất: mỗi môn phái giữ sổ đệ tử từng người (sc.dt), thay cho con số sc.ds. sc.ds vẫn còn (engine-tg.js tính thu chi, sức phái theo số này)
   nhưng luôn bằng số người trong sổ: con số đổi ở chỗ khác (chiêu mộ, đại lễ, thua trận) thì sổ thêm người mới hoặc bớt người cho khớp.
   Lưu gọn (cả thiên hạ có hàng nghìn đệ tử): mỗi người là một mảng số [id, tháng sinh, võ, trí, tư chất, bậc, chỉ số khu quê, tháng vào phái, giới 0 nam 1 nữ, id NPC nếu đã gặp nhà];
   tên sinh cố định từ id và phái (tenOf), không lưu. Bậc: 3 ngoại môn, 2 nội môn, 1 chân truyền. Ngoài file này đọc qua xem() (trả đối tượng) và sua().
   Mỗi năm (tháng 10, sau kinh tế phái): già thêm, luyện võ theo tư chất và bậc, lên bậc khi đủ võ và còn chỗ, xuất sư hay bỏ về, chết già, phản môn hiếm;
   phái đang đánh nhau (S.wr.gwar) mất người thật; trưởng lão mới (f.duoi do ev-d1551a.js sinh ngẫu nhiên) lấy từ chân truyền giỏi nhất.
   Người nhà đang trong phái có đồng môn thật (dongMon), gặp ở sự kiện thì thành NPC (toNpc). Sổ chung S.wphai = {n, tu:[người mới tử trận], phan:[kẻ phản môn]}.
   Mọi con số là tao chọn, chưa chơi tay. Xuất: window.BN_WPHAI. */
(function(){
let X=null;
const S=()=>X&&X.S;const G=()=>X.EC.G;const P=()=>window.D.PROV;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const pick=L=>L[Math.floor(Math.random()*L.length)];
const ke=p=>(window.D.ADJ[p]||[]).map(z=>z[0]);
let KEYS=null;const keys=()=>KEYS||(KEYS=Object.keys(P()));const qIdx=p=>Math.max(0,keys().indexOf(p));const qKhu=i=>keys()[i];
const so=()=>{const s=S();if(!s)return null;if(!s.wphai)s.wphai={n:1,tu:[],phan:[]};return s.wphai};
const sects=()=>{const s=S();return (s&&s.wr&&s.wr.sects)||[]};
const fzOf=sc=>{const T=window.BN_TL;return T&&T.song?T.song().find(f=>f.sect===sc.id):null};
const BAC={1:'chân truyền',2:'nội môn',3:'ngoại môn'};
/* chỉ số trong mảng */
const I=0,B=1,V=2,T=3,PT=4,K=5,Q=6,J=7,GD=8,NP=9;
const tuoi=d=>Math.floor((S().t-d[B])/12);
/* tên cố định theo id và phái */
const HO=['Trần','Lê','Phạm','Hoàng','Vũ','Đỗ','Bùi','Đặng','Ngô','Dương','Lý','Mạc','Tạ','Lâm','Quách','Đinh','Hà','Kiều','Lục','Tôn','Diệp','Mộ Dung','Âu Dương','Tư Mã','Thượng Quan','Văn','Cao','Khổng','Triệu','Tiêu','Hàn','Cố','Tống','Lạc','Bạch','Vân','Tần','Phó','Lưu','Hồ'];
const DEM_NAM=['Văn','Đức','Minh','Quang','Thế','Hữu','Chí','Bá','Công','Gia','Trọng','Thanh','Đình','Tuấn','Khắc','Tử'];
const DEM_NU=['Thị','Ngọc','Thu','Thanh','Bích','Diệu','Mỹ','Uyển','Tuyết','Lệ'];
const TEN_NAM=['Hùng','Dũng','Phong','Kiên','Tùng','Sơn','Hải','Long','Bảo','Cường','Vĩnh','Lâm','Huy','Khang','Thắng','Trung','Nghĩa','Hào','Phát','Toàn','Viễn','Kiệt','Hiên','Đạt','Uy','Vũ','Tráng','Hoành','Chấn','Lôi'];
const TEN_NU=['Lan','Mai','Ngọc','Hà','Thu','Yến','Linh','Nga','Vân','Hương','Trúc','Quyên','Nhạn','Băng','Sương','Liên'];
function hs(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function tenOf(sc,d){const h=hs(sc.id+':'+d[I]);const nu=d[GD]===1;return HO[h%HO.length]+' '+(nu?DEM_NU:DEM_NAM)[(h>>>6)%(nu?DEM_NU:DEM_NAM).length]+' '+(nu?TEN_NU:TEN_NAM)[(h>>>11)%(nu?TEN_NU:TEN_NAM).length]}
/* võ theo bậc và sức phái (gần với chiSo của thế lực, ev-d1551a.js) */
function voNen(sc,k){const w=sc.pow||50;return k===1?60+w*0.5:k===2?42+w*0.35:26+w*0.22}
function moi(sc,k,o){o=o||{};const w=so();const nu=Math.random()<(sc.al==='ta'?0.2:0.15)?1:0;const a=o.age!=null?o.age:k===1?R(22,45):k===2?R(18,38):R(14,22);
  const p=R(35,95);const vung=[sc.p].concat(ke(sc.p)).filter(q=>P()[q]);const q=Math.random()<0.6?sc.p:pick(vung)||sc.p;
  return [w.n++,S().t-a*12-R(0,11),Math.round(cl(voNen(sc,k)+(p-65)/3+R(-8,8),12,170)),Math.round(cl(R(30,72)+(k===1?8:0),15,140)),p,k,qIdx(q),S().t-(o.age!=null?0:R(0,Math.max(0,(a-13)*12))),nu]}
/* sổ lúc đầu: chân truyền khoảng 3%, nội môn khoảng 20%, còn lại ngoại môn */
function ensure(sc){if(sc.dt)return sc.dt;so();const n=Math.max(1,Math.round(sc.ds||15));const L=[];const c1=Math.max(1,Math.round(n*0.03)),c2=Math.round(n*0.2);
  for(let i=0;i<n;i++)L.push(moi(sc,i<c1?1:i<c1+c2?2:3));sc.dt=L;sc.ds=L.length;const f=fzOf(sc);if(f){(f.duoi||[]).forEach(z=>{if(!z.dt)z.dt='goc'});if(f.chu&&!f.chu.dt)f.chu.dt='goc'}return L}
/* sổ khớp với con số: thêm người mới vào (ngoại môn) hoặc bớt người (ngoại môn yếu và lớn tuổi bỏ về trước; người đã quen nhà mình bớt sau cùng) */
function khop(sc){const L=ensure(sc);const muon=Math.max(0,Math.round(sc.ds||0));
  if(muon>L.length){const them=muon-L.length;for(let i=0;i<them;i++)L.push(moi(sc,3,{age:R(14,20)}))}
  else if(muon<L.length){let bot=L.length-muon;const ds=L.filter(d=>d[K]===3&&!d[NP]).sort((a,b)=>(a[V]-tuoi(a))-(b[V]-tuoi(b)));const xoa=new Set();for(const d of ds){if(bot<=0)break;xoa.add(d);bot--}
    if(bot>0){const r=L.filter(d=>!xoa.has(d)).sort((a,b)=>(a[NP]?1:0)-(b[NP]?1:0)||b[K]-a[K]||a[V]-b[V]);for(const d of r){if(bot<=0)break;xoa.add(d);bot--}}
    sc.dt=L.filter(d=>!xoa.has(d))}
  sc.ds=sc.dt.length;return sc.dt}
function bo(sc,d){const L=sc.dt||[];const i=L.indexOf(d);if(i>=0)L.splice(i,1);sc.ds=L.length}
/* NPC đã gặp nhà mình: rời phái hay chết thì NPC đổi theo */
function npRoi(d,ly,chet){if(!d[NP])return;try{const n=G().np.get(d[NP]);if(!n)return;n.past=n.past||[];n.past.push({t:S().t,x:ly});if(chet&&G().npc&&G().npc.die)G().npc.die(n)}catch(e){}}
function nam(){const w=so();if(!w)return;const s=S();const gw=s.wr&&s.wr.gwar;w.tu=(w.tu||[]).filter(z=>s.t-z.t<36);
  for(const sc of sects()){const L0=ensure(sc);const f=fzOf(sc);const xoa=new Set();
    for(const d of L0){const a=tuoi(d);
      /* luyện: tư chất cao lên nhanh, quá 45 tuổi chậm lại, có trần theo tư chất */
      const tran=60+d[PT]*0.9+(d[K]===1?20:0);if(d[V]<tran)d[V]=Math.min(Math.round(tran),d[V]+Math.max(0,Math.round((d[PT]/40)*(d[K]===3?1:d[K]===2?1.4:1.6)*(a>45?0.4:1)+R(-1,1))));
      if(Math.random()<0.25)d[T]=Math.min(140,d[T]+1);
      if(a>=55&&Math.random()<(a>=75?0.18:a>=65?0.07:0.025)){npRoi(d,'Qua đời',1);xoa.add(d);continue}
      if(d[K]===3&&a>=28&&Math.random()<0.25){npRoi(d,'Rời '+sc.n+' về quê');xoa.add(d);continue}
      if(d[K]===2&&a>=35&&Math.random()<0.06){npRoi(d,'Xuất sư, rời '+sc.n);xoa.add(d);continue}
      /* phản môn: hiếm; tà phái hay phái túng thiếu dễ hơn */
      if(d[K]<=2&&Math.random()<(0.002+(sc.al==='ta'?0.002:0)+((sc.kho||0)<0?0.004:0))){w.phan.unshift({t:s.t,n:tenOf(sc,d),g:d[GD]?'nu':'nam',v:d[V],sc:sc.id,scN:sc.n,np:d[NP]||null,b:d[B]});w.phan=w.phan.slice(0,12);npRoi(d,'Phản môn, bỏ '+sc.n);xoa.add(d);
        const TL=window.BN_TL;const cu=TL&&TL.o?TL.o(sc.p).concat(...ke(sc.p).map(q=>TL.o(q))).find(z=>(TL.LOAI[z.loai]||{}).nh==='cuop'):null;if(cu)cu.pow=Math.min(100,cu.pow+2)}}
    let L=L0.filter(d=>!xoa.has(d));sc.dt=L;
    /* lên bậc khi đủ võ và còn chỗ */
    const c1Max=Math.max(1,Math.round(L.length*0.04)),c2Max=Math.round(L.length*0.24);let n1=L.filter(d=>d[K]===1).length,n2=L.filter(d=>d[K]===2).length;
    L.filter(d=>d[K]===2&&d[V]>=voNen(sc,1)).sort((a,b)=>b[V]-a[V]).forEach(d=>{if(n1<c1Max){d[K]=1;n1++;n2--}});
    L.filter(d=>d[K]===3&&d[V]>=voNen(sc,2)&&tuoi(d)>=16).sort((a,b)=>b[V]-a[V]).forEach(d=>{if(n2<c2Max){d[K]=2;n2++}});
    /* phái đang đánh nhau: mất người thật, nhiều ngoại môn, đôi khi chân truyền; phái đang thua mất thêm */
    if(gw&&(gw.a===sc.id||gw.b===sc.id)){const thua=(gw.a===sc.id?(gw.da||0)<(gw.db||0):(gw.db||0)<(gw.da||0));const mat=Math.max(1,Math.round(L.length*(0.02+Math.random()*0.04)*(thua?1.5:1)));
      for(let i=0;i<mat&&L.length>3;i++){const r=Math.random();const pool=r<0.1?L.filter(d=>d[K]===1):r<0.4?L.filter(d=>d[K]===2):L.filter(d=>d[K]===3);const d=pick(pool.length?pool:L);w.tu.unshift({t:s.t,n:tenOf(sc,d),k:d[K],sc:sc.id,scN:sc.n});npRoi(d,'Tử trận khi '+sc.n+' giao tranh',1);bo(sc,d);L=sc.dt}w.tu=w.tu.slice(0,40)}
    /* trưởng lão mới sinh ngẫu nhiên (ev-d1551a.js doiNguoi) thì thay bằng chân truyền giỏi nhất của phái */
    if(f&&f.duoi)f.duoi.forEach((z,ix)=>{if(z.dt)return;const best=sc.dt.filter(d=>d[K]===1).sort((a,b)=>b[V]-a[V])[0];if(!best){z.dt='moi';return}
      const ten=tenOf(sc,best);f.duoi[ix]={n:ten,g:best[GD]?'nữ':'nam',age:tuoi(best),bac:z.bac||2,st:{vo:best[V],tri:best[T],mi:R(35,70),eq:R(35,70),suc:R(60,90)},dt:'tu'+best[I],np:best[NP]||undefined};bo(sc,best);
      if(nha(sc))try{X.log(`${sc.n}: chân truyền ${ten} được cử làm ${(window.BN_TL&&window.BN_TL.goi?window.BN_TL.goi(f,z.bac||2):'trưởng lão')}.`,'gd')}catch(e){}});
    sc.ds=sc.dt.length}}
function month(){const s=S();if(!s||!s.wr)return;for(const sc of sects()){ensure(sc);if(Math.round(sc.ds||0)!==sc.dt.length)khop(sc)}if((s.t%12)+1===10)nam()}
/* ---------- tra cứu cho sự kiện: đối tượng xem được, sửa qua sua() ---------- */
function xem(sc,d){if(!d)return null;return {i:d[I],n:tenOf(sc,d),g:d[GD]?'nu':'nam',k:d[K],v:d[V],t:d[T],p:d[PT],q:qKhu(d[Q]),tuoi:tuoi(d),np:d[NP]||null,sc:sc.id}}
const tho=(sc,i)=>ensure(sc).find(d=>d[I]===i);
function lay(sc,i){return xem(sc,tho(sc,i))}
function sua(sc,i,o){const d=tho(sc,i);if(!d)return null;if(o.dv)d[V]=cl(d[V]+o.dv,10,170);if(o.k)d[K]=o.k;if(o.np)d[NP]=o.np;if(o.bo){bo(sc,d);return null}return xem(sc,d)}
function top(sc,n,k){return ensure(sc).filter(d=>k==null||d[K]===k).slice().sort((a,b)=>a[K]-b[K]||b[V]-a[V]).slice(0,n||5).map(d=>xem(sc,d))}
function loc(sc,fn){return ensure(sc).map(d=>xem(sc,d)).filter(fn)}
/* nhà mình có người trong phái này */
function nha(sc){const s=S();return !!(s&&s.people.some(c=>c.dead==null&&c.flags&&c.flags.ghs===sc.id&&X.inClan(c)))}
/* đồng môn: người cùng bậc gần với bậc của người nhà (gh 0 1: ngoại môn, 2: nội môn, từ 3: chân truyền), ưu tiên người ngang tay */
function dongMon(c){const H=G().gh;const sc=H&&H.sectOf?H.sectOf(c):null;if(!sc)return null;const L=ensure(sc);const gh=(c.flags&&c.flags.gh)||0;const k=gh>=3?1:gh>=2?2:3;
  let pool=L.filter(d=>d[K]===k&&tuoi(d)>=14);if(!pool.length)pool=L;const gan=pool.filter(d=>Math.abs(d[V]-(c.vo||50))<=25);const d=pick(gan.length?gan:pool);return d?{sc,d:xem(sc,d)}:null}
/* đưa một đệ tử thành NPC thật trong sổ người quen (giữ tên, tuổi, võ) */
function toNpc(sc,v,c,why,vai){if(!v)return null;const d=tho(sc,v.i);if(!d)return null;try{if(d[NP]){const n=G().np.get(d[NP]);if(n&&n.dead==null)return n}
  const n=G().tie.ensure(c,{key:'dt:'+sc.id+':'+d[I],name:tenOf(sc,d),g:d[GD]?'nu':'nam',age:tuoi(d),tier:d[K]===1?3:2,main:'vo',noHouse:1,st:{vo:d[V],tri:d[T]},vai:vai||'quen',nghe:`đệ tử ${BAC[d[K]]} ${sc.n}`,why:why||'đồng môn'});
  if(n){d[NP]=n.id;n.dt={sc:sc.id,i:d[I]}}return n}catch(e){console.error(e);return null}}
const bacTxt=k=>BAC[k]||'đệ tử';
/* dòng tóm tắt cho hồ sơ phái */
function html(sc,esc){esc=esc||(x=>String(x));const L=ensure(sc);const c=k=>L.filter(d=>d[K]===k).length;const t=top(sc,4,1).concat(top(sc,3,2)).slice(0,5);
  return `${L.length} đệ tử: ${c(1)} chân truyền, ${c(2)} nội môn, ${c(3)} ngoại môn.`+(t.length?` Nổi bật: ${t.map(d=>esc(d.n)+' ('+BAC[d.k]+', '+d.tuoi+' tuổi)').join('; ')}.`:'')}
window.BN_WPHAI={month,nam,ensure,khop,top,lay,sua,loc,nha,dongMon,toNpc,bacTxt,html,tenOf,BAC,get X(){return X}};
window.ENGX=window.ENGX||[];window.ENGX.push(x=>{X=x;if(x.EC.G)x.EC.G.wphai=window.BN_WPHAI});
})();
