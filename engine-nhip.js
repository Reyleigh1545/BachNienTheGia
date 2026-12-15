/* Bách Niên Thế Gia · d.1.5.124 · BỘ MÁY ĐIỀU NHỊP (Tin 75: "thêm các engine để xử lí các chức năng khác nhau của game, để game không bị quá cố định theo một mạch duy nhất";
   chủ dự án chọn qua hộp: bộ máy điều nhịp).
   Trước đây mọi chuyện đời thường đi qua một lần rút ngẫu nhiên theo trọng số trên cả kho (pickEvent ở engine.js): mạch nào nhiều sự kiện thì ra nhiều, tháng dồn tháng vắng tùy may.
   Bộ máy này làm ba việc:
   1. Đo nhịp: mỗi tháng ghi số hộp đã mở (việc hẹn, cốt truyện tính nặng hơn) và việc nặng (người nhà mất, chiến sự ở nước nhà, thiên tai ở khu nhà), so với mức hợp cỡ nhà.
   2. Điều nhịp: yên quá thì tăng xác suất gặp chuyện và ưu tiên sự kiện mở chuyện mới; yên lâu thì lần rút kế tiếp chỉ lấy sự kiện mở chuyện; dồn dập thì giảm, cho nghỉ.
   3. Chọn mạch: lần rút đời thường chọn mạch trước (gia đạo, đời sống, kinh tế, xã hội, quan trường, quân ngũ, giang hồ, thời thế, cốt truyện, học hành),
      mạch lâu chưa có chuyện được ưu tiên, mạch chiếm quá nhiều lần gần đây bị bớt, mạch nhiều sự kiện không lấn hết (trọng số mũ 0,6); rồi mới rút trong mạch như cũ.
   Kỳ ngộ không chia mạch. Tắt cả bộ máy: S.nhipTat = true (để đo so sánh).
   Ghi: S.nhip = {h [{t, n, nang}] 12 tháng gần nhất, mach {mạch: tháng gần nhất}, lich [mạch] 24 lần gần nhất, yen số tháng yên liền, mo cờ lần rút sau chỉ lấy mở chuyện, moSo, q, mul}. */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
const S=()=>X.S;const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const MACH={life:'đời sống',economy:'kinh tế',family:'gia đạo',society:'xã hội',government:'quan trường',official:'quan trường',military:'quân ngũ',jianghu:'giang hồ',dynasty:'thời thế',world:'thời thế',story:'cốt truyện',education:'học hành',encounter:'kỳ duyên'};
const machOf=e=>{const d=e&&e.meta&&e.meta.d;return d==='official'?'government':d==='world'?'dynasty':MACH[d]?d:'life'};
function st(){const s=S();if(!s)return null;if(!s.nhip)s.nhip={h:[],mach:{},lich:[],yen:0,mo:0,moSo:0,q:1,mul:1};return s.nhip}
function thangNay(N){const s=S();let o=N.h[N.h.length-1];if(!o||o.t!==s.t){o={t:s.t,n:0,nang:0};N.h.push(o);if(N.h.length>12)N.h.shift()}return o}
/* hộp đã mở (commitEv) */
function ghi(c,ev){const N=st();if(!N||!ev)return;const o=thangNay(N);o.n+=ev.fixed||ev.arc?1.3:1;
  if(!ev.fixed&&!ev.arc&&!ev.ky){const m=machOf(ev);N.mach[m]=S().t;N.lich.push(m);if(N.lich.length>24)N.lich.shift()}}
/* việc nặng tháng này */
function nang(){const s=S();let v=0;try{v+=s.people.filter(p=>p.dead===s.t&&X.inClan(p)).length*3}catch(e){}
  try{const hn=X.EC.homeNat();if((s.w.wars||[]).some(w=>w.a===hn||w.b===hn))v+=1}catch(e){}
  try{if((s.w.dis||[]).some(d=>d.provs&&d.provs.includes(s.loc.p)&&s.t>=d.since&&s.t<d.until))v+=1}catch(e){}return v}
/* gọi một lần mỗi tháng trước khi rút chuyện đời thường; trả hệ số cho sự kiện thường (mul) và kỳ ngộ (ky) */
function thang(){const s=S();const N=st();if(!N||s.nhipTat)return {mul:1,ky:1,mo:0};
  const o=thangNay(N);o.nang=nang();
  let nh=1;try{nh=X.alive().filter(p=>X.inClan(p)&&!p.away).length}catch(e){}
  const muc=cl(0.9+nh*0.07,1,3);const L=N.h.filter(x=>x.t<s.t&&x.t>=s.t-6);const w=L.reduce((a,x)=>a+(1-(s.t-x.t-1)*0.08)*(x.n+x.nang),0);const mau=L.reduce((a,x)=>a+(1-(s.t-x.t-1)*0.08),0)||1;
  const q=L.length>=3?(w/mau)/muc:1;N.q=Math.round(q*100)/100;
  const truoc=N.h.filter(x=>x.t===s.t-1)[0];if(!truoc||truoc.n+truoc.nang<0.5)N.yen++;else N.yen=0;
  let mul=1,ky=1;
  if(q<0.5){mul=1+Math.min(0.8,0.25+N.yen*0.1);ky=1.15}else if(q>1.6){mul=cl(1.6/q,0.45,1);ky=0.7}
  if(N.yen>=6&&!N.mo){N.mo=1;mul=Math.max(mul,1.8)}
  N.mul=Math.round(mul*100)/100;return {mul,ky,mo:N.mo}}
/* trọng số thêm cho từng sự kiện: nhà đang yên thì chuyện mở mạch mới dễ ra hơn */
function w(e){const N=S()&&S().nhip;if(!N||S().nhipTat)return 1;return e.opener&&N.q<0.6?1.8:1}
/* chọn mạch trước khi rút; trả tập con của pool */
function mach(pool,c,wt,ky){const s=S();const N=st();if(!N||s.nhipTat||ky||!pool||pool.length<2)return pool;
  if(N.mo){const op=pool.filter(e=>e.opener);N.mo=0;if(op.length){N.moSo++;return op}}
  const G={};for(const e of pool){const m=machOf(e);(G[m]=G[m]||[]).push(e)}const K=Object.keys(G);if(K.length<2)return pool;
  const dem={};N.lich.forEach(m=>dem[m]=(dem[m]||0)+1);const n=N.lich.length||1;
  const W=K.map(m=>{const tong=G[m].reduce((a,e)=>a+wt(e),0);if(!(tong>0))return 0;const lau=N.mach[m]==null?36:s.t-N.mach[m];
    const tuoi=cl(0.4+lau/18,0.4,2);const nhieu=dem[m]/n>0.35?0.6:1;return Math.pow(tong,0.6)*tuoi*nhieu});
  const T=W.reduce((a,v)=>a+v,0);if(!(T>0))return pool;let r=Math.random()*T;for(let i=0;i<K.length;i++){r-=W[i];if(r<=0)return G[K[i]]}return G[K[K.length-1]]}
function info(){const N=st();if(!N)return null;const dem={};N.lich.forEach(m=>dem[MACH[m]]=(dem[MACH[m]]||0)+1);return {q:N.q,mul:N.mul,yen:N.yen,moSo:N.moSo,mo:N.mo,lich:dem,h:N.h.map(x=>x.n+x.nang)}}
Object.assign(X.fn,{nhipThang:thang,nhipW:w,nhipMach:mach,nhipGhi:ghi,nhipInfo:info});
window.BN_NHIP={thang,w,mach,ghi,info,machOf,MACH};
});
