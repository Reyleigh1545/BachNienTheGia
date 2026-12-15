/* Bách Niên Thế Gia · 7.0.0-d.1.5.120 · VIỆC GHẾ MỘ DÂN KHAI HOANG (cách B, chủ dự án chọn sau Tin 43; Tin 74).
   mdk_mo_dan: người nhà làm quan ở ghế địa phương, khu còn đất hoang (world-mo.js hẹn). Bốn cách: lấy kho khu mộ lưu dân (được lòng dân, trật tự, công khảo, nhưng rủi ro lưu dân làm loạn),
     dâng sớ xin triều đình cấp bạc (tài lời lẽ, tốn quốc khố, ít rủi ro), bỏ tiền riêng thuê người (tốn tiền, được danh), để yên (trật tự giảm).
   mdk_ket: 8–14 tháng sau, ruộng khu tăng thật (S.kt.k[p].dat) hay lưu dân làm loạn; bỏ khi đã rời ghế. */
window.EVF.push(G=>{
const {R,fx,esc,chance}=G;const S=()=>G.S();const m=v=>G.mm(v);const FM=v=>G.fmtMoney(v);const N=c=>esc(c.given);
const H=()=>window.BN_QVH(G);
const tra=(ten,v,dv)=>`<span class="fx"><span class="${v>=0?'up':'down'}">${ten} ${v>=0?'+':'−'}${Math.abs(v)}${dv||''}</span></span>`;
const khu=(c,d)=>{const p=d&&d.p;const kt=G.kt&&G.kt.ensure?G.kt.ensure():S().kt;const x=p&&kt&&kt.k&&kt.k[p];return x?{x,p}:null};
const tenP=p=>esc(((window.D.PROV||{})[p]||{}).n||p);
const cung=(c,d)=>!!(d&&d.seat&&c.seat===d.seat&&c.job==='quan');
const them0=x=>Math.max(0,Math.round(Math.min((x.datMax||0)-(x.dat||0),(x.dat||0)*0.025)));
const MK=o=>Object.assign({tags:{},k:'Quan trường',job:['quan'],fixed:1},o);
return [
MK({id:'mdk_mo_dan',t:'Mộ dân khai hoang',c:(c,d)=>cung(c,d)&&!!khu(c,d),
 x:(c,d)=>{const K=khu(c,d);const luu=K&&K.x.luu>0;return `Ven ${tenP(d.p)} còn nhiều bãi hoang chưa ai cày${luu?', lưu dân thì dạt về đầy các ngả':''}. ${N(c)} là ${esc(G.seatName(c.seat))}, có quyền mộ dân khai hoang.`},
 o:(c,d)=>{const K=khu(c,d);if(!K)return [{l:'Thôi',f:()=>''}];const h=H();const v=m(20);const pct=8;return [
  {l:'Mở kho khu cấp giống, mộ lưu dân khai hoang',ax:{gan:1},f:cc=>{const lay=Math.round(K.x.kho*pct/100);K.x.kho=Math.max(0,K.x.kho-lay);G.later(cc,'mdk_ket',R(8,14),{seat:d.seat,p:d.p,cach:1});
    return 'Lưu dân nhận giống, dựng lều ven bãi, ngày đêm vỡ đất.'+tra('Kho lương trong vùng',-pct,'%')+h.vung(cc,3,2)+h.cong(cc,4)}},
  {l:'Dâng sớ xin triều đình cấp bạc mộ dân',r:[{_g:1,tri:0.6,khau:0.6},50],y:cc=>{const o=S().kt&&S().kt.n&&S().kt.n[(window.D.PROV[d.p]||{}).nat];if(o)o.bac=Math.round(o.bac-them0(K.x)*4);G.later(cc,'mdk_ket',R(10,14),{seat:d.seat,p:d.p,cach:2});
    return 'Sớ được phê, bạc mộ dân xuống tới huyện.'+h.cong(cc,3)+fx(cc,{tam:2})},n:cc=>'Sớ bị gác lại ở bộ Hộ.'+fx(cc,{tam:-3})},
  {l:`Bỏ tiền riêng thuê người khai hoang (${FM(v)})`,c:()=>h.coChi(c,v),f:cc=>{G.later(cc,'mdk_ket',R(8,12),{seat:d.seat,p:d.p,cach:3});
    return 'Tiếng quan bỏ tiền nhà ra mộ dân lan khắp vùng.'+fx(cc,Object.assign({fame:4},h.chi(cc,v)))+h.cong(cc,2)}},
  {l:'Để yên, dân tự liệu',f:cc=>'Bãi hoang vẫn bỏ không, lưu dân lang thang trong vùng.'+h.vung(cc,0,-2)+fx(cc,{tam:1})}]}}),
MK({id:'mdk_ket',t:'Mùa khai hoang',c:(c,d)=>cung(c,d)&&!!khu(c,d),
 x:(c,d)=>`Một năm khai hoang ở ${tenP(d.p)} đã qua, ${N(c)} về xem bãi mới.`,
 o:(c,d)=>{const K=khu(c,d);if(!K)return [{l:'Thôi',f:()=>''}];const h=H();return [{l:'Xem kết quả',f:cc=>{const x=K.x;const them=them0(x);
  if(d.cach===1){const loan=chance(Math.max(0.08,Math.min(0.45,0.45-((x.trat||50)-40)/100)));
    if(loan){x.luu=(x.luu||0)+Math.round(them*0.2);return 'Lưu dân tụ lại đòi thêm thóc, phá kho, đánh cả nha lại.'+h.vung(cc,-4,-8)+fx(cc,{risk:6})+h.cong(cc,-3)}
    x.dat+=them;return `Thêm ${them.toLocaleString('vi-VN')} mẫu ruộng mới vào sổ, lưu dân thành dân có ruộng.`+h.vung(cc,3,2)+fx(cc,{lv:1,fame:2})}
  const g=Math.round(them*(d.cach===2?0.6:0.5));x.dat+=g;
  return `Thêm ${g.toLocaleString('vi-VN')} mẫu ruộng mới vào sổ.`+(d.cach===2?h.vung(cc,2,0)+h.cong(cc,3):fx(cc,{fame:3})+h.cong(cc,2))}}]}})
];});
