/* Bách Niên Thế Gia · d.1.5.130 · LIÊN MINH THẬT (chủ dự án chọn qua hộp 15/12, mảng 2 của chiến tranh giữa các nước).
   Minh ước phòng thủ giữa hai nước, hạn 10 năm; mỗi nước tối đa hai đồng minh.
     Ký: mỗi năm xét các cặp chung một mối đe dọa đủ rõ (điểm từ 1,5) (cùng giáp một nước đang căng thẳng từ 50, vừa đánh nhau trong 10 năm, hay mạnh hơn hẳn); hai nước không vừa đánh nhau, không bị cấm vì bội ước.
       Nước nhà ký mà có quan văn từ Ngũ phẩm ở kinh thì 55 phần trăm cử người ấy đi sứ (lm_su_ket), ký hay không do hộp.
     Bị đánh: đồng minh của bên bị đánh được gọi một lần đầu cuộc chiến. Giữ tín thì đem quân giúp (cộng sức trong BN_CT.suc tới 14), mỗi tháng tốn bạc, quân, thêm mỏi;
       bỏ mặc thì minh ước tan, uy tín nước ấy giảm 25, hai nước cấm kết lại 15 năm, bên bị bỏ có nguyên cớ chiến tranh. Đang có chiến sự khác thì được miễn.
       Nước nhà là đồng minh bị gọi mà có quan văn từ Ngũ phẩm ở kinh thì hộp lm_vien_binh (xuất quân, chỉ gửi lương, hoãn binh); không có thì triều đình tự quyết theo uy tín, khố, mỏi.
     Hết chiến tranh: đồng minh đã giúp mà bên mình thắng thì uy tín +10, minh ước gia hạn 5 năm.
     Răn đe: nước có đồng minh giáp biên với nước kia thì nguyên cớ chiến tranh nhẹ đi 0,2; hai nước đồng minh khó gây chiến với nhau, nguyên cớ trừ 1. Mỗi năm tối đa một minh ước mới (đo 50 năm: bật liên minh từng làm chiến tranh 5–6 cuộc còn 1).
   Ghi: S.w.lm [{id, a, b, t, den, ganh (nước gánh lương)}], S.w.uyN {nước: uy tín 0–100, mặc định 60, hồi 2 mỗi năm}, S.w.lmCam {cặp: tháng hết cấm}, S.w.lmBoi [{tu, bo, t}],
     trong cuộc chiến: w.vien {bên: [{n, nua}]}, w.lmXet (đã gọi đồng minh), w.lmCho {nước: tháng hết hạn chờ hộp}. */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
const S=()=>X.S;const P=()=>window.D.PROV;const D=()=>window.D;const cl=(v,a,b)=>Math.max(a,Math.min(b,v));const R=X.R;const chance=X.chance;
const tenN=n=>(D().NAT[n]||{}).n||n;
const N=n=>{const s=S();return s&&s.kt&&s.kt.n&&s.kt.n[n]};
const news=(m,a,b)=>{try{X.EC.w_news(m,X.EC.w_rel(a,b))}catch(e){X.log(m,'hi')}};
const W=()=>{const w=S().w;w.lm=w.lm||[];w.uyN=w.uyN||{};w.lmCam=w.lmCam||{};w.lmBoi=w.lmBoi||[];return w};
const key=(a,b)=>a<b?a+'|'+b:b+'|'+a;
const nhaNat=()=>{const s=S();return s.loc&&P()[s.loc.p]?P()[s.loc.p].nat:null};
const uy=n=>{const u=W().uyN[n];return u==null?60:u};
const doiUy=(n,v)=>{W().uyN[n]=cl(uy(n)+v,0,100)};
const dongMinh=n=>W().lm.filter(l=>l.a===n||l.b===n).map(l=>l.a===n?l.b:l.a);
const minhUoc=(a,b)=>W().lm.find(l=>(l.a===a&&l.b===b)||(l.a===b&&l.b===a))||null;
const giap=(a,b)=>D().BORDER.some(x=>(x[0]===a&&x[1]===b)||(x[0]===b&&x[1]===a));
const bIdx=(a,b)=>D().BORDER.findIndex(x=>(x[0]===a&&x[1]===b)||(x[0]===b&&x[1]===a));
const wars=()=>(S().w.wars||[]);
const danhNhau=(a,b)=>wars().some(w=>(w.a===a&&w.b===b)||(w.a===b&&w.b===a));
const dangDanh=n=>wars().some(w=>w.a===n||w.b===n);
const sucN=n=>{try{return window.BN_CT?window.BN_CT.suc(n,null,null,false):50}catch(e){return 50}};
function kinh(c){try{const Wh=X.EC.seatWh(c.seat);return !!Wh&&P()[Wh.p]&&P()[Wh.p].k==='kinh'}catch(e){return false}}
const suThan=()=>X.alive().filter(c=>X.inClan(c)&&c.job==='quan'&&c.seat&&(c.lv||0)>=4&&!c.away&&kinh(c)).sort((a,b)=>((b.eq||0)+(b.tri||0))-((a.eq||0)+(a.tri||0)))[0]||null;
/* ---------- ký, tan ---------- */
function ky(a,b,ganh){const s=S();const l={id:'lm'+s.t+'_'+R(1,9999),a,b,t:s.t,den:s.t+120,ganh:ganh||null};W().lm.push(l);
  const i=bIdx(a,b);if(i>=0&&s.w.ten)s.w.ten[i]=Math.max(0,(s.w.ten[i]||0)-15);
  news(`${tenN(a)} và ${tenN(b)} ký minh ước phòng thủ mười năm: một bên bị đánh thì bên kia đem quân giúp.`,a,b);return l}
function tan(l,why){W().lm=W().lm.filter(x=>x!==l);if(why)news(why,l.a,l.b)}
function boi(tu,bo){const s=S();const l=minhUoc(tu,bo);if(l)W().lm=W().lm.filter(x=>x!==l);doiUy(tu,-25);W().lmCam[key(tu,bo)]=s.t+180;W().lmBoi.push({tu,bo,t:s.t});
  news(`${tenN(tu)} bỏ mặc đồng minh ${tenN(bo)} giữa lúc nguy, minh ước tan. Các nước chê ${tenN(tu)} bội tín.`,tu,bo)}
/* ---------- mối đe dọa chung ---------- */
function deDoa(a,b){const s=S();let sc=0;const L=[];
  for(const z of Object.keys(s.kt&&s.kt.n||{})){if(z===a||z===b)continue;let t=0;
    for(const n of [a,b]){const i=bIdx(n,z);if(i<0)continue;const ten=(s.w.ten||{})[i]||0;const last=(s.w.last||{})[i];t+=ten>=50?1:0;if(last!=null&&s.t-last<120)t+=0.6;if(danhNhau(n,z))t+=1.2}
    if(giap(a,z)&&giap(b,z))t+=0.5;if(t>0&&sucN(z)>1.25*Math.max(sucN(a),sucN(b)))t+=0.6;if(t>sc){sc=t;L[0]=z}}
  return {sc,z:L[0]||null}}
function nam(){const s=S();if(!s||!s.w||s.lmTat)return;const Wd=W();
  for(const n in Wd.uyN)Wd.uyN[n]=cl(Wd.uyN[n]+(Wd.uyN[n]<60?2:Wd.uyN[n]>60?-1:0),0,100);
  for(const l of Wd.lm.slice())if(s.t>=l.den){if(uy(l.a)>=50&&uy(l.b)>=50&&!danhNhau(l.a,l.b)&&chance(0.5)){l.den=s.t+120;news(`${tenN(l.a)} và ${tenN(l.b)} gia hạn minh ước thêm mười năm.`,l.a,l.b)}else tan(l,`Minh ước giữa ${tenN(l.a)} và ${tenN(l.b)} hết hạn, hai bên không ký lại.`)}
  const NA=Object.keys(S().kt&&S().kt.n||{});const cand=[];
  for(let i=0;i<NA.length;i++)for(let j=i+1;j<NA.length;j++){const a=NA[i],b=NA[j];if(minhUoc(a,b)||danhNhau(a,b))continue;if(dongMinh(a).length>=2||dongMinh(b).length>=2)continue;
    if((Wd.lmCam[key(a,b)]||0)>s.t)continue;const bi=bIdx(a,b);const last=bi>=0?(s.w.last||{})[bi]:null;if(last!=null&&s.t-last<96)continue;if(bi>=0&&((s.w.ten||{})[bi]||0)>=55)continue;
    if(!N(a)||!N(b))continue;const dd=deDoa(a,b);if(dd.sc<1.5)continue;const p=Math.min(0.15,0.04*dd.sc)*(uy(a)+uy(b))/120;cand.push({a,b,z:dd.z,p})}
  cand.sort((x,y)=>y.p-x.p);let moi=0;const nn=nhaNat();
  for(const c of cand){if(moi>=1)break;if(dongMinh(c.a).length>=2||dongMinh(c.b).length>=2)continue;if(!chance(c.p))continue;moi++;
    if((c.a===nn||c.b===nn)&&X.EVMAP&&X.EVMAP.lm_su_ket){const q=suThan();if(q&&chance(0.55)){X.enqueue('ev',q.id,{ev:'lm_su_ket',data:{a:nn,b:c.a===nn?c.b:c.a,z:c.z}});continue}}
    ky(c.a,c.b)}}
/* ---------- chiến tranh: gọi đồng minh, nuôi quân giúp ---------- */
function vao(w,ben,n,nua){w.vien=w.vien||{};(w.vien[ben]=w.vien[ben]||[]).push({n,nua:nua?1:0});const dich=ben===w.a?w.b:w.a;
  const i=bIdx(n,dich);if(i>=0&&S().w.ten)S().w.ten[i]=Math.min(100,(S().w.ten[i]||0)+20);
  news(nua?`${tenN(n)} giữ minh ước nửa vời: gửi lương thảo giúp ${tenN(ben)}, không đưa quân.`:`${tenN(n)} giữ minh ước, đem quân giúp ${tenN(ben)} đánh ${tenN(dich)}.`,n,ben)}
function xetGoi(w){const s=S();const ben=w.b;const dich=w.a;w.lmXet=1;w.lmCho=w.lmCho||{};const nn=nhaNat();
  for(const n of dongMinh(ben)){if(n===dich){const l=minhUoc(n,ben);if(l)tan(l,`${tenN(n)} trở mặt đánh chính đồng minh ${tenN(ben)}, minh ước tan.`);continue}
    if(dangDanh(n)){news(`${tenN(n)} đang bận chiến sự, xin lỗi đồng minh ${tenN(ben)} không thể đem quân giúp.`,n,ben);continue}
    if(n===nn&&X.EVMAP&&X.EVMAP.lm_vien_binh){const q=suThan();if(q){w.lmCho[n]=s.t+3;X.enqueue('ev',q.id,{ev:'lm_vien_binh',data:{w:w.id,n,ben,dich}});continue}}
    tuQuyet(w,n,ben)}}
function tuQuyet(w,n,ben){const o=N(n);const m=window.BN_MOI?window.BN_MOI.moi(n):0;let p=0.35+uy(n)/200-m/150-(o&&o.bac<0?0.25:0);const l=minhUoc(n,ben);if(l&&l.ganh===n)p-=0.1;
  if(chance(cl(p,0.05,0.95)))vao(w,ben,n,false);else if(chance(0.5)){vao(w,ben,n,true);doiUy(n,-5)}else boi(n,ben)}
function thang(){const s=S();if(!s||!s.w||s.lmTat)return;
  for(const w of wars()){if(!w.lmXet)xetGoi(w);
    for(const n in (w.lmCho||{})){if(w.lmCho[n]&&s.t>=w.lmCho[n]){delete w.lmCho[n];const da=Object.values(w.vien||{}).some(L=>L.some(x=>x.n===n));if(!da&&minhUoc(n,w.b))tuQuyet(w,n,w.b)}}
    for(const ben in (w.vien||{}))for(const v of w.vien[ben]){const o=N(v.n);if(!o)continue;const l=minhUoc(v.n,ben);const k=(v.nua?0.5:1)*(l&&l.ganh===v.n?1.6:1);
      o.bac-=Math.round((o.thu||o.quan*0.4||20000)/12*0.3*k); /* đầu ván chưa có thuế năm thì ước theo quân */if(!v.nua)o.quan=Math.round(o.quan*0.998);if(window.BN_MOI)window.BN_MOI.them(v.n,0.5*k)}}}
/* cộng sức cho bên được giúp (gọi từ BN_CT.suc) */
function vien(w,n){if(!w||!w.vien||!w.vien[n])return 0;let v=0;for(const x of w.vien[n]){if(!N(x.n))continue;v+=Math.min(14,sucN(x.n)*0.25)*(x.nua?0.4:1)}return Math.min(20,v)}
/* hết chiến tranh: đồng minh bên thắng được tiếng */
function ket(w,h){if(!w.vien)return;for(const ben in w.vien)for(const x of w.vien[ben]){if(h&&h.thang===ben){doiUy(x.n,10);const l=minhUoc(x.n,ben);if(l)l.den=Math.max(l.den,S().t+60)}}}
/* nguyên cớ chiến tranh */
function lyDo(pair){const s=S();const [a,b]=pair;let p=0,why=null;if(s.lmTat)return {p,why};if(minhUoc(a,b))p-=1;
  if(dongMinh(a).some(z=>z!==b&&giap(z,b))||dongMinh(b).some(z=>z!==a&&giap(z,a)))p-=0.2;
  const bo=W().lmBoi.find(x=>s.t-x.t<180&&((x.tu===a&&x.bo===b)||(x.tu===b&&x.bo===a)));if(bo){p+=0.6;why=`${tenN(bo.bo)} chưa quên ${tenN(bo.tu)} bội minh ước năm xưa`}
  return {p,why}}
function moTa(w){if(!w.vien)return '';const L=[];for(const ben in w.vien)for(const x of w.vien[ben])L.push(`${tenN(x.n)} ${x.nua?'gửi lương giúp':'đem quân giúp'} ${tenN(ben)}`);return L.length?' · '+L.join(', '):''}
function bang(){const s=S();const L=W().lm;if(!L.length)return '';const esc=X.EC.esc||(t=>t);
  return `<p class="kvline" style="margin-top:8px"><b>Minh ước</b></p><ul class="plain">${L.map(l=>`<li>${esc(tenN(l.a))} và ${esc(tenN(l.b))} · còn khoảng ${Math.max(1,Math.round((l.den-s.t)/12))} năm</li>`).join('')}</ul>`}
X.yearly.push(()=>{try{nam()}catch(e){console.error(e)}});
X.fn.lmThang=thang;X.fn.lmNam=nam;
window.BN_LM={thang,nam,ky,tan,boi,vao,tuQuyet,vien,ket,lyDo,moTa,bang,dongMinh,minhUoc,uy,doiUy,deDoa,tenN,nhaNat,get X(){return X}};
});
