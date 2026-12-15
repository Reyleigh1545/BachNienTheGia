/* Bách Niên Thế Gia · d.1.5.99, gọn lại ở d.1.5.100 · ĐỆ TỬ MÔN PHÁI LÀ NGƯỜI THẬT (chủ dự án 9/12, Tin 42 mục 4: "Làm người thật";
   Tin 45: "giới hạn sổ đệ tử, chỉ lưu chi tiết người nổi bật, còn lại để số lượng").
   Một việc duy nhất: sổ đệ tử của từng môn phái. Mỗi phái có
     sc.dk = [số chân truyền, số nội môn, số ngoại môn]  (tổng luôn bằng sc.ds; engine-tg.js tính thu chi, sức phái theo sc.ds),
     sc.dt = người nổi bật lưu chi tiết: mọi chân truyền, tối đa CAP2 nội môn giỏi nhất, người đã thành NPC của nhà mình, mầm tốt ngoại môn của năm.
   Người không nổi bật chỉ là số đếm; khi cần (đồng môn của người nhà, tử trận, mầm tốt) thì sinh tên từ số đếm rồi mới lưu.
   Mỗi người lưu là mảng số [id, tháng sinh, võ, trí, tư chất, bậc, chỉ số khu quê, tháng vào phái, giới 0 nam 1 nữ, id NPC]; tên sinh cố định từ id và phái.
   Bậc: 1 chân truyền, 2 nội môn, 3 ngoại môn. Ngoài file này đọc qua xem() (trả đối tượng), sửa qua sua().
   Mỗi năm (tháng 10): luyện, lên bậc, về quê, xuất sư, chết già, phản môn hiếm, tử trận khi phái đánh nhau (S.wr.gwar), trưởng lão mới lấy từ chân truyền giỏi nhất.
   Sổ chung S.wphai = {n, tu:[người tử trận gần đây], phan:[kẻ phản môn]}. Mọi con số là tao chọn, chưa chơi tay. Xuất: window.BN_WPHAI. */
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
const CAP2=40;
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
  const p=o.p!=null?o.p:R(35,95);const vung=[sc.p].concat(ke(sc.p)).filter(q=>P()[q]);const q=Math.random()<0.6?sc.p:pick(vung)||sc.p;
  return [w.n++,S().t-a*12-R(0,11),Math.round(cl(voNen(sc,k)+(p-65)/3+R(-8,8),12,170)),Math.round(cl(R(30,72)+(k===1?8:0),15,140)),p,k,qIdx(q),S().t-R(0,Math.max(0,(a-13)*12)),nu]}
const tong=sc=>sc.dk[0]+sc.dk[1]+sc.dk[2];
const soTen=(sc,k)=>sc.dt.filter(d=>d[K]===k).length;
const vo_danh=(sc,k)=>Math.max(0,sc.dk[k-1]-soTen(sc,k));
/* sổ lúc đầu: chân truyền khoảng 3%, nội môn khoảng 20%, còn lại ngoại môn; chỉ chân truyền và CAP2 nội môn có tên */
function ensure(sc){if(sc.dt&&sc.dk)return sc.dt;so();const n=Math.max(1,Math.round(sc.ds||15));const c1=Math.max(1,Math.round(n*0.03)),c2=Math.min(n-c1,Math.round(n*0.2));
  sc.dk=[c1,c2,n-c1-c2];const L=[];for(let i=0;i<c1;i++)L.push(moi(sc,1));for(let i=0;i<Math.min(c2,CAP2);i++)L.push(moi(sc,2));sc.dt=L;sc.ds=n;
  const f=fzOf(sc);if(f){(f.duoi||[]).forEach(z=>{if(!z.dt)z.dt='goc'});if(f.chu&&!f.chu.dt)f.chu.dt='goc'}return L}
/* bớt một người có tên khỏi sổ (và khỏi số đếm) */
function bo(sc,d){const L=sc.dt||[];const i=L.indexOf(d);if(i<0)return;L.splice(i,1);sc.dk[d[K]-1]=Math.max(0,sc.dk[d[K]-1]-1);sc.ds=tong(sc)}
/* bớt n người vô danh bậc k; trả số đã bớt */
function botVD(sc,k,n){const m=Math.min(n,vo_danh(sc,k));sc.dk[k-1]-=m;return m}
/* số đếm khớp với sc.ds: thêm người mới làm ngoại môn; bớt thì ngoại môn vô danh trước, rồi nội môn vô danh, rồi người có tên yếu nhất (người đã quen nhà mình bớt sau cùng) */
function khop(sc){ensure(sc);const muon=Math.max(0,Math.round(sc.ds||0));let lech=muon-tong(sc);
  if(lech>0)sc.dk[2]+=lech;
  else if(lech<0){let bot=-lech;bot-=botVD(sc,3,bot);bot-=botVD(sc,2,bot);
    if(bot>0){const r=sc.dt.slice().sort((a,b)=>(a[NP]?1:0)-(b[NP]?1:0)||b[K]-a[K]||a[V]-b[V]);for(const d of r){if(bot<=0)break;bo(sc,d);bot--}}}
  sc.ds=tong(sc);return sc.dt}
/* NPC đã gặp nhà mình: rời phái hay chết thì NPC đổi theo */
function npRoi(d,ly,chet){if(!d[NP])return;try{const n=G().np.get(d[NP]);if(!n)return;n.past=n.past||[];n.past.push({t:S().t,x:ly});if(chet&&G().npc&&G().npc.die)G().npc.die(n)}catch(e){}}
/* sinh một người có tên từ số đếm vô danh bậc k (không đổi số đếm) */
function goiTen(sc,k,o){if(vo_danh(sc,k)<=0)return null;const d=moi(sc,k,o);sc.dt.push(d);return d}
/* d.1.5.121: n đệ tử của phái tử trận (cả năm giao tranh lẫn từng trận của đoàn xuất chiến ở world-phaichien.js); trả số người thật đã mất */
function tuTran(sc,mat,ly){const w=so();if(!w||!sc)return 0;ensure(sc);khop(sc);const s=S();let da=0;
  for(let i=0;i<mat&&tong(sc)>3;i++){const r=Math.random();let k=r<0.1?1:r<0.4?2:3;if(sc.dk[k-1]<=0)k=sc.dk[2]>0?3:sc.dk[1]>0?2:1;
    let d=vo_danh(sc,k)>0&&(k===3||Math.random()<0.7)?goiTen(sc,k):pick(sc.dt.filter(z=>z[K]===k));if(!d)d=goiTen(sc,k);if(!d)continue;
    w.tu.unshift({t:s.t,n:tenOf(sc,d),k:d[K],sc:sc.id,scN:sc.n});npRoi(d,ly||('Tử trận khi '+sc.n+' giao tranh'),1);bo(sc,d);da++}w.tu=w.tu.slice(0,40);return da}
function nam(){const w=so();if(!w)return;const s=S();const gw=s.wr&&s.wr.gwar;w.tu=(w.tu||[]).filter(z=>s.t-z.t<36);
  for(const sc of sects()){ensure(sc);khop(sc);const f=fzOf(sc);
    /* ngoại môn có tên mà chưa quen nhà mình thì trả về số đếm */
    sc.dt=sc.dt.filter(d=>d[K]!==3||d[NP]);
    const xoa=new Set();
    for(const d of sc.dt){const a=tuoi(d);
      const tran=60+d[PT]*0.9+(d[K]===1?20:0);if(d[V]<tran)d[V]=Math.min(Math.round(tran),d[V]+Math.max(0,Math.round((d[PT]/40)*(d[K]===3?1:d[K]===2?1.4:1.6)*(a>45?0.4:1)+R(-1,1))));
      if(Math.random()<0.25)d[T]=Math.min(140,d[T]+1);
      if(a>=55&&Math.random()<(a>=75?0.18:a>=65?0.07:0.025)){npRoi(d,'Qua đời',1);xoa.add(d);continue}
      if(d[K]===3&&a>=28&&Math.random()<0.25){npRoi(d,'Rời '+sc.n+' về quê');xoa.add(d);continue}
      if(d[K]===2&&a>=35&&Math.random()<0.06){npRoi(d,'Xuất sư, rời '+sc.n);xoa.add(d);continue}
      /* phản môn: hiếm; tà phái hay phái túng thiếu dễ hơn */
      if(d[K]<=2&&Math.random()<(0.002+(sc.al==='ta'?0.002:0)+((sc.kho||0)<0?0.004:0))){w.phan.unshift({t:s.t,n:tenOf(sc,d),g:d[GD]?'nu':'nam',v:d[V],sc:sc.id,scN:sc.n,np:d[NP]||null,b:d[B]});w.phan=w.phan.slice(0,12);npRoi(d,'Phản môn, bỏ '+sc.n);xoa.add(d);
        const TL=window.BN_TL;const cu=TL&&TL.o?TL.o(sc.p).concat(...ke(sc.p).map(q=>TL.o(q))).find(z=>(TL.LOAI[z.loai]||{}).nh==='cuop'):null;if(cu)cu.pow=Math.min(100,cu.pow+2)}}
    xoa.forEach(d=>bo(sc,d));
    /* người vô danh: ngoại môn lớn tuổi về quê, nội môn xuất sư hay mất */
    botVD(sc,3,Math.round(vo_danh(sc,3)*0.06));botVD(sc,2,Math.round(vo_danh(sc,2)*0.03));
    /* lên bậc: nội môn có tên đủ võ lên chân truyền; ngoại môn vô danh lên nội môn theo chỗ */
    const n=tong(sc);const c1Max=Math.max(1,Math.round(n*0.04)),c2Max=Math.round(n*0.24);
    sc.dt.filter(d=>d[K]===2&&d[V]>=voNen(sc,1)).sort((a,b)=>b[V]-a[V]).forEach(d=>{if(sc.dk[0]<c1Max){d[K]=1;sc.dk[0]++;sc.dk[1]--}});
    const len=Math.min(Math.max(0,c2Max-sc.dk[1]),Math.round(vo_danh(sc,3)*0.08));sc.dk[2]-=len;sc.dk[1]+=len;
    /* nội môn có tên: giữ đủ CAP2 người giỏi nhất */
    while(soTen(sc,2)<CAP2&&goiTen(sc,2));
    /* phái đang đánh nhau: mất người thật, nhiều ngoại môn, đôi khi chân truyền; phái đang thua mất thêm */
    if(gw&&(gw.a===sc.id||gw.b===sc.id)){const thua=(gw.a===sc.id?(gw.da||0)<(gw.db||0):(gw.db||0)<(gw.da||0));tuTran(sc,Math.max(1,Math.round(tong(sc)*(0.02+Math.random()*0.04)*(thua?1.5:1))))}
    /* trưởng lão mới sinh ngẫu nhiên (ev-d1551a.js doiNguoi) thì thay bằng chân truyền giỏi nhất của phái */
    if(f&&f.duoi)f.duoi.forEach((z,ix)=>{if(z.dt)return;const best=sc.dt.filter(d=>d[K]===1).sort((a,b)=>b[V]-a[V])[0];if(!best){z.dt='moi';return}
      const ten=tenOf(sc,best);f.duoi[ix]={n:ten,g:best[GD]?'nữ':'nam',age:tuoi(best),bac:z.bac||2,st:{vo:best[V],tri:best[T],mi:R(35,70),eq:R(35,70),suc:R(60,90)},dt:'tu'+best[I],np:best[NP]||undefined};bo(sc,best);
      if(nha(sc))try{X.log(`${sc.n}: chân truyền ${ten} được cử làm ${(window.BN_TL&&window.BN_TL.goi?window.BN_TL.goi(f,z.bac||2):'trưởng lão')}.`,'gd')}catch(e){}});
    /* mầm tốt của năm: một ngoại môn tư chất cao có tên (cho hộp wph_mon_do) */
    if(Math.random()<0.4)goiTen(sc,3,{age:R(14,19),p:R(85,95)});
    sc.ds=tong(sc)}}
function month(){const s=S();if(!s||!s.wr)return;for(const sc of sects()){ensure(sc);if(Math.round(sc.ds||0)!==tong(sc))khop(sc)}if((s.t%12)+1===10)nam()}
/* ---------- tra cứu cho sự kiện: đối tượng xem được, sửa qua sua() ---------- */
function xem(sc,d){if(!d)return null;return {i:d[I],n:tenOf(sc,d),g:d[GD]?'nu':'nam',k:d[K],v:d[V],t:d[T],p:d[PT],q:qKhu(d[Q]),tuoi:tuoi(d),np:d[NP]||null,sc:sc.id}}
const tho=(sc,i)=>ensure(sc).find(d=>d[I]===i);
function lay(sc,i){return xem(sc,tho(sc,i))}
function sua(sc,i,o){const d=tho(sc,i);if(!d)return null;if(o.dv)d[V]=cl(d[V]+o.dv,10,170);if(o.k&&o.k!==d[K]){sc.dk[d[K]-1]--;sc.dk[o.k-1]++;d[K]=o.k}if(o.np)d[NP]=o.np;if(o.bo){bo(sc,d);return null}return xem(sc,d)}
function top(sc,n,k){return ensure(sc).filter(d=>k==null||d[K]===k).slice().sort((a,b)=>a[K]-b[K]||b[V]-a[V]).slice(0,n||5).map(d=>xem(sc,d))}
function loc(sc,fn){return ensure(sc).map(d=>xem(sc,d)).filter(fn)}
/* nhà mình có người trong phái này */
function nha(sc){const s=S();return !!(s&&s.people.some(c=>c.dead==null&&c.flags&&c.flags.ghs===sc.id&&X.inClan(c)))}
/* đồng môn: người cùng bậc với người nhà (gh 0 1: ngoại môn, 2: nội môn, từ 3: chân truyền), ưu tiên người ngang tay; ngoại môn thì gọi tên một người từ số đếm */
function dongMon(c){const H=G().gh;const sc=H&&H.sectOf?H.sectOf(c):null;if(!sc)return null;ensure(sc);const gh=(c.flags&&c.flags.gh)||0;const k=gh>=3?1:gh>=2?2:3;
  let pool=sc.dt.filter(d=>d[K]===k&&tuoi(d)>=14);const gan=pool.filter(d=>Math.abs(d[V]-(c.vo||50))<=25);
  let d=gan.length?pick(gan):null;if(!d&&vo_danh(sc,k)>0)d=goiTen(sc,k,k===3?{age:R(15,26)}:null);if(!d&&pool.length)d=pick(pool);if(!d&&sc.dt.length)d=pick(sc.dt);
  return d?{sc,d:xem(sc,d)}:null}
/* đưa một đệ tử thành NPC thật trong sổ người quen (giữ tên, tuổi, võ) */
function toNpc(sc,v,c,why,vai){if(!v)return null;const d=tho(sc,v.i);if(!d)return null;try{if(d[NP]){const n=G().np.get(d[NP]);if(n&&n.dead==null)return n}
  const n=G().tie.ensure(c,{key:'dt:'+sc.id+':'+d[I],name:tenOf(sc,d),g:d[GD]?'nu':'nam',age:tuoi(d),tier:d[K]===1?3:2,main:'vo',noHouse:1,st:{vo:d[V],tri:d[T]},vai:vai||'quen',nghe:`đệ tử ${BAC[d[K]]} ${sc.n}`,why:why||'đồng môn'});
  if(n){d[NP]=n.id;n.dt={sc:sc.id,i:d[I]}}return n}catch(e){console.error(e);return null}}
const bacTxt=k=>BAC[k]||'đệ tử';
/* dòng tóm tắt cho hồ sơ phái */
function html(sc,esc){esc=esc||(x=>String(x));ensure(sc);const t=top(sc,4,1).concat(top(sc,3,2)).slice(0,5);
  return `${tong(sc)} đệ tử: ${sc.dk[0]} chân truyền, ${sc.dk[1]} nội môn, ${sc.dk[2]} ngoại môn.`+(t.length?` Nổi bật: ${t.map(d=>esc(d.n)+' ('+BAC[d.k]+', '+d.tuoi+' tuổi)').join('; ')}.`:'')}
window.BN_WPHAI={month,nam,tuTran,ensure,khop,top,lay,sua,loc,nha,dongMon,toNpc,bacTxt,html,tenOf,BAC,CAP2,get X(){return X}};
window.ENGX=window.ENGX||[];window.ENGX.push(x=>{X=x;if(x.EC.G)x.EC.G.wphai=window.BN_WPHAI});
})();
