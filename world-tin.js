/* Bách Niên Thế Gia · d.1.5.94 · BIẾT GÌ VỀ NƠI NÀO (chủ dự án 5/12, CLAUDE.md mục 10 ý 43, Tin 23: "tất cả phải riêng, có chức năng cụ thể, code riêng").
   Một việc duy nhất: quyết định nhà người chơi biết tới đâu về một khu, và tin ấy cũ bao lâu.
   Luật (ý 43, nguyên văn ở mục 10): nước khác "chỉ biết sơ sơ một chút"; nước mình "thông tin biết được là của vài tháng trước tính theo đường truyền tin";
   "dân thường thì chỉ biết tên và ước lượng"; "quan văn thì biết rõ hơn, chức quan càng lớn, vị trí càng liên quan đến thành nào thì thông tin về nơi đó lại càng cụ thể";
   "quan võ thì mới biết nhiều về các doanh trại, nơi mình đóng quân thì lại càng biết nhiều hơn, đường hành quân chỉ biết chút ít của những nơi khác".
   Mức biết (0..3) cho từng nhóm tin:
     dan  (dân, mức sống, trật tự, lòng dân, người đứng đầu)   kho (kho lương, ngân khố, quan lại)   binh (quân giữ, sĩ khí, tường, cổng)
     0 không rõ (chỉ tên) · 1 ước lượng bằng chữ · 2 số làm tròn · 3 tường tận (đang ở, đang giữ ghế hay đóng quân tại đó)
   Tin trễ: tháng = dặm đường / tốc độ truyền tin (dân nghe đồn 450 dặm một tháng, quan có công văn dịch trạm 1.500, quân có quân báo 1.200).
   Số liệu khu được chụp mỗi năm sau vòng kinh tế (S.wtin.h[p] giữ hai bản); xem tin thì lấy bản chụp đã tới tay theo số tháng trễ.
   Xuất: G.wtin = {biet, tre, chup, month, lamTron, uoc}; window.BN_WTIN cùng đối tượng. */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
const S=()=>X.S;const G=()=>X.EC.G;const D=()=>window.D;const P=()=>window.D.PROV;
const natOf=p=>P()[p]&&P()[p].nat;
const nha=()=>S()&&S().loc&&S().loc.p;
const whereP=c=>{try{return X.EC.whereP(c)}catch(e){return null}};
const nguoi=()=>X.alive().filter(c=>X.inClan(c));
const seatP=c=>{const k=c.seat||null;const w=k&&D().seatWhere?D().seatWhere(k):null;return w?w.p:(c.pst&&c.pst.p)||null};
const laQuanVan=c=>c.job==='quan';
const laQuanVo=c=>c.job==='quan_ngu';

/* ---------- mức biết ---------- */
function biet(p){const s=S();const out={dan:0,kho:0,binh:0,why:[]};if(!s||!P()[p])return out;
  const home=nha();const ta=natOf(home);const nuoc=natOf(p);const daO=window.BN_BIET?window.BN_BIET.daO(nuoc):false;
  const ke=(D().ADJ[home]||[]).some(z=>z[0]===p);
  if(p===home){out.dan=3;out.kho=1;out.binh=1;out.why.push('nhà đang ở đây')}
  else if(nuoc===ta){out.dan=1;out.why.push('nghe đồn trong nước')}
  else if(daO||ke){out.dan=1;out.why.push(daO?'nhà từng sống ở nước này':'khu giáp nhà')}
  for(const c of nguoi()){const o=whereP(c);
    if(o===p&&out.dan<3){out.dan=3;out.why.push(X.nameOf(c)+' đang ở đây')}
    if(laQuanVan(c)&&natOf(seatP(c)||home)===nuoc){const r=c.lv||0;const sp=seatP(c);
      if(sp===p){out.dan=3;out.kho=3;out.binh=Math.max(out.binh,2);out.why.push(X.nameOf(c)+' giữ ghế ở đây')}
      else{const kinh=sp&&P()[sp]&&P()[sp].k==='kinh';const cungVung=sp&&P()[sp]&&P()[sp].vuc&&P()[sp].vuc===P()[p].vuc;
        const m=r>=4&&kinh?2:r>=6?2:cungVung&&r>=2?2:1;out.dan=Math.max(out.dan,m);out.kho=Math.max(out.kho,m===2?2:r>=2?1:0);if(m===2)out.why.push('công văn qua tay '+X.nameOf(c))}}
    if(laQuanVo(c)&&natOf(o)===nuoc){const ke2=(D().ADJ[o]||[]).some(z=>z[0]===p);const r=c.lv||0;
      if(o===p){out.binh=3;out.why.push(X.nameOf(c)+' đóng quân ở đây')}
      else if(ke2||r>=5){out.binh=Math.max(out.binh,2);out.why.push('quân báo của '+X.nameOf(c))}
      else out.binh=Math.max(out.binh,1)}}
  return out}

/* ---------- tin trễ (tháng) ---------- */
function tre(p){const home=nha();if(!home||p===home)return 0;const b=biet(p);if(b.dan>=3)return 0;
  let toc=450;if(nguoi().some(c=>laQuanVan(c)))toc=1500;else if(nguoi().some(c=>laQuanVo(c)))toc=1200;
  if(natOf(p)!==natOf(home))toc=Math.min(toc,450);
  const r=D().route?D().route(home,p):null;const dam=r?r.dam:1500;return Math.max(1,Math.round(dam/toc))}

/* ---------- chụp số liệu khu mỗi năm ---------- */
const TRUONG=['dan','thinh','trat','long','kho','thanh','doi','dich','thuy'];
function so(){const s=S();if(!s.wtin)s.wtin={nam:-1,h:{}};return s.wtin}
function chup(){const s=S();if(!s||!s.kt)return;const w=so();for(const p in s.kt.k){const x=s.kt.k[p];const o={t:s.t};TRUONG.forEach(k=>o[k]=x[k]);
    try{o.binh=G().kt.tranSo(p)}catch(e){}const L=w.h[p]||(w.h[p]=[]);L.push(o);while(L.length>2)L.shift()}w.nam=s.kt.nam}
function month(){const s=S();if(!s||!s.kt)return;const w=so();if(w.nam!==s.kt.nam||!Object.keys(w.h).length)chup()}
/* bản số liệu đã tới tay: bản mới nhất có t <= bây giờ - trễ */
function banTin(p){const w=so();const L=w.h[p]||[];const d=tre(p);const s=S();let o=null;for(const b of L)if(b.t<=s.t-d)o=b;return {o:o||L[0]||null,tre:d}}

/* ---------- cách nói một con số theo mức biết ---------- */
function lamTron(v,muc){if(v==null)return null;if(muc>=3)return v;const sig=muc===2?2:1;if(v===0)return 0;const e=Math.pow(10,Math.max(0,Math.floor(Math.log10(Math.abs(v)))-sig+1));return Math.round(v/e)*e}
function uoc(v){if(v==null)return 'không rõ';if(v>=1e6)return 'hơn trăm vạn';if(v>=2e5)return 'vài chục vạn';if(v>=5e4)return 'mấy vạn';if(v>=1e4)return 'trên một vạn';if(v>=3000)return 'mấy nghìn';if(v>=800)return 'cỡ nghìn';if(v>=200)return 'vài trăm';return 'vài chục'}
const muc=(v,L)=>v>=80?L[0]:v>=60?L[1]:v>=40?L[2]:v>=20?L[3]:L[4];

const API={biet,tre,chup,month,banTin,lamTron,uoc,muc};
G().wtin=API;window.BN_WTIN=API;X.fn.wtinBiet=biet;
});
