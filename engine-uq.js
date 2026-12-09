/* Bách Niên Thế Gia · d.1.5.107 · ỦY QUYỀN THEO CHÍNH SÁCH (chủ dự án 9/12, Tin 49 ý 5: "ván dài thì mỗi tháng bật vài hộp ... Nên có ủy quyền theo chính sách.
   Người chơi đặt nguyên tắc cho cả nhà, việc vặt tự chạy, chỉ việc lớn mới hỏi"; trả lời qua hộp: cả hai cách quyết, nhóm đời thường con trẻ nghề và nhóm bệnh thai sản, chỉ nhật ký).
   Sổ S.opt.uq = {dt, benh}: mỗi nhóm 'hoi' (hỏi gia chủ), 'tinh' (người gặp tự quyết theo tính cách), 'nt' (theo nguyên tắc nhà); S.opt.nt = 'kiem' | 'tieng' | 'than' | 'lieu'.
   Nhóm dt: sự kiện ngẫu nhiên không cốt truyện, không kỳ ngộ, không cố định, loại việc đời thường, con trẻ, nghề; người gặp đang ở nhà, không gắn nghề quan, lính, giang hồ.
   Nhóm benh: sự kiện bệnh (ill_chua, benh_dich), hộp bệnh, hộp thai sản, đỡ đẻ.
   Vẫn hỏi: lựa chọn được chọn tốn từ một phần mười công quỹ; mọi việc ngoài hai nhóm. Việc đã giao chỉ ghi nhật ký; hậu quả lớn vẫn hiện hộp Tin nhà như người ở xa.
   Engine gọi: ENGX.fn.uqGiao (trước khi hiện hộp sự kiện), uqMuc (hộp bệnh, thai, đỡ đẻ), uqPick và uqCost (trong autoEv, autoChoice), uqCard (trang Gia tộc). */
(function(){
let X=null;
const S=()=>X&&X.S;
const MUC=['hoi','tinh','nt'];const MUC_N={hoi:'Hỏi gia chủ',tinh:'Người gặp tự quyết theo tính',nt:'Theo nguyên tắc nhà'};
const NT=['kiem','tieng','than','lieu'];const NT_N={kiem:'Tiết kiệm',tieng:'Giữ tiếng',than:'Thận trọng',lieu:'Dám liều'};
const NT_D={kiem:'chọn cách ít tốn tiền',tieng:'chọn cách ngay thẳng, rộng lượng, không phạm gia quy',than:'chọn cách chắc ăn, tránh liều',lieu:'chọn cách dám làm, được ăn cả'};
const NHOM=[['dt','Đời thường, con trẻ, nghề'],['benh','Bệnh, thai sản']];
/* loại việc của nhóm đời thường; sự kiện không ghi loại cũng tính */
const DT_K=new Set(['Việc nghề','Nghề nghiệp','Con trẻ','Con nhỏ','Việc phụ','Gia đình','Đời thường','Họ hàng','Dệt thêu','Bà đỡ','Bếp núc','Địa lý','Việc nhà','Việc thường','Học việc','Tiền riêng','Gia sự','Tự làm','Hàng xóm','Làng xóm','Tự học','Gia giáo','Học nghề','Người quen']);
const NGHE_RIENG=new Set(['quan','quan_ngu','hiep','yquan','nguy']);
const BENH_ID=new Set(['ill_chua','benh_dich']);
const BENH_K=new Set(['Bệnh tật','Dịch bệnh']);
function opt(){const s=S();s.opt=s.opt||{};s.opt.uq=s.opt.uq||{};return s.opt}
function uqMuc(nhom){const s=S();if(!s)return 'hoi';const o=(s.opt&&s.opt.uq)||{};return MUC.includes(o[nhom])?o[nhom]:'hoi'}
function uqNt(){const s=S();const v=s&&s.opt&&s.opt.nt;return NT.includes(v)?v:'kiem'}
function nhomCua(c,ev,it){
  if(!ev||ev.arc||ev.ky||ev.opener)return null;
  if(BENH_ID.has(ev.id)||BENH_K.has(ev.k))return 'benh';
  if(ev.fixed||!it||!it.rnd||ev.vonce)return null;
  if(c.away)return null;
  const jobs=Array.isArray(ev.job)?ev.job:ev.job?[ev.job]:[];
  if(jobs.some(j=>NGHE_RIENG.has(j)))return null;
  if(ev.k&&!DT_K.has(ev.k))return null;
  return 'dt'}
/* giá một lựa chọn: lựa chọn có điều kiện đủ tiền thì dò ngưỡng tiền nhỏ nhất làm điều kiện đúng; không có thì đọc giá ghi trong nhãn */
function giaNhan(l){l=String(l||'');const m=l.match(/\(([^()]*(?:bạc|lạng|đồng)[^()]*)\)\s*$/);if(!m)return 0;const t=m[1];let v=0;
  const b=t.match(/([\d.,]+)\s*(?:bạc|lạng)/);if(b)v+=parseFloat(b[1].replace(/\./g,'').replace(',','.'))*1000;
  const d=t.match(/([\d.,]+)\s*đồng/);if(d)v+=parseFloat(d[1].replace(/\./g,'').replace(',','.'));return Math.round(v)||0}
function uqCost(c,o,d){const s=S();if(!o)return 0;let g=giaNhan(o.l);
  if(typeof o.c==='function'){const goc=s.money;try{
      const du=v=>{s.money=v;try{return !!o.c(c,d)}catch(e){return false}};
      if(goc>0&&du(goc)&&!du(0)){let lo=0,hi=goc;for(let i=0;i<24&&hi-lo>1;i++){const mid=Math.floor((lo+hi)/2);if(du(mid))hi=mid;else lo=mid}g=Math.max(g,hi)}}
    finally{s.money=goc}}
  return g}
/* chấm lựa chọn theo nguyên tắc nhà; dùng cùng dấu hiệu tính cách của engine (ax trên lựa chọn hoặc đoán từ nhãn) */
function uqPick(c,ok,probs,d){const nt=uqNt();const s=S();const EC=X.EC;const quy=Math.max(1,s.money);
  const sc=ok.map((o,i)=>{let v=0;const ax=o.ax||(X.fn.autoAx?X.fn.autoAx(o.l):null)||{};const p=probs[i];const gia=uqCost(c,o,d);
    let vio=null;try{vio=EC.vioOf?EC.vioOf(o):null}catch(e){}
    if(nt==='kiem'){v-=gia/quy*40;v+=(ax.tiet||0)*0.5;if(p!=null)v-=0.2}
    else if(nt==='tieng'){v+=(ax.thanh||0)*0.6+(ax.rong||0)*0.5+(ax.diem||0)*0.3;if(vio)v-=6;v-=gia/quy*8}
    else if(nt==='than'){if(p!=null)v+=(p-0.75)*5;else v+=0.6;v-=(ax.gan||0)*0.4;if(o.nn)v-=1;if(vio)v-=2;v-=gia/quy*6}
    else if(nt==='lieu'){if(p!=null)v+=1+(o.yy?0.6:0);v+=(ax.gan||0)*0.4+(ax.tv||0)*0.3;v-=gia/quy*4}
    return v+Math.random()*0.3});
  let bi=0;sc.forEach((v,i)=>{if(v>sc[bi])bi=i});return bi}
/* gọi trước khi hiện hộp sự kiện cho người gia chủ điều khiển; true là đã tự quyết xong */
function uqGiao(c,ev,it,d,ttl,txt,opts){if(!S()||!c||!ev)return false;const nhom=nhomCua(c,ev,it);if(!nhom)return false;const muc=uqMuc(nhom);if(muc==='hoi')return false;
  if(!X.fn.autoEv)return false;return !!X.fn.autoEv(c,ev,d,ttl,txt,opts,{uq:muc,max:Math.max(1,S().money)*0.1})}
/* đỡ đẻ: MW là danh sách [tên, giá/10 theo mmF, rủi ro, hại] của engine, người đỡ trong nhà đứng đầu nếu có.
   Tự quyết theo tính và Tiết kiệm, Dám liều: người trong nhà hoặc bà mụ; Giữ tiếng: bà đỡ có tiếng; Thận trọng: thầy thuốc giỏi. Không đủ tiền thì lùi xuống; tốn từ một phần mười quỹ thì hỏi. */
function uqDe(c,MW){const muc=uqMuc('benh');if(muc==='hoi'||!Array.isArray(MW)||!MW.length)return null;const s=S();const nha=MW.length>4;
  const goc=nha?1:0;let i=nha?0:goc+1;
  if(muc==='nt'){const nt=uqNt();if(nt==='tieng')i=goc+2;else if(nt==='than')i=goc+3}
  const gia=k=>MW[k][1]?X.mmF(MW[k][1]/10):0;
  while(i>0&&gia(i)>s.money)i--;
  if(gia(i)>0&&gia(i)>=Math.max(1,s.money)*0.1)return null;
  return MW[i]}
function uqCard(){if(!S())return '';const o=opt();const nt=uqNt();
  return `<section class="card"><span class="eyebrow">Ủy quyền</span><h2>Việc nào giao cho người nhà tự lo</h2><p class="kvline muted">Việc đã giao chỉ ghi vào nhật ký. Việc tốn từ một phần mười công quỹ, cốt truyện, kỳ ngộ, cưới xin, kế vị, công đường vẫn hỏi gia chủ.</p>
  ${NHOM.map(([k,n])=>`<p class="kvline"><b>${n}</b></p><div class="seg">${MUC.map(m=>`<button class="btn small" data-uq="${k}:${m}" aria-pressed="${uqMuc(k)===m}">${MUC_N[m]}</button>`).join('')}</div>`).join('')}
  <p class="kvline"><b>Nguyên tắc nhà</b> <small class="muted">· ${NT_D[nt]}</small></p><div class="seg">${NT.map(k=>`<button class="btn small" data-uqnt="${k}" aria-pressed="${nt===k}">${NT_N[k]}</button>`).join('')}</div></section>`}
function uqBind(root,done){if(!root)return;root.querySelectorAll('[data-uq]').forEach(b=>b.onclick=()=>{const [k,m]=b.dataset.uq.split(':');if(!MUC.includes(m))return;opt().uq[k]=m;done&&done()});
  root.querySelectorAll('[data-uqnt]').forEach(b=>b.onclick=()=>{const k=b.dataset.uqnt;if(!NT.includes(k))return;opt().nt=k;done&&done()})}
window.BN_UQ={nhomCua,uqMuc,uqNt,uqCost,giaNhan,NT,MUC,get X(){return X}};
window.ENGX=window.ENGX||[];window.ENGX.push(x=>{X=x;Object.assign(x.fn,{uqGiao,uqMuc,uqNt,uqPick,uqCost,uqCard,uqBind,uqDe})});
})();
