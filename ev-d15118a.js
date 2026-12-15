/* Bách Niên Thế Gia · 7.0.0-d.1.5.118 · ƠN OÁN VIỆC GHẾ CÓ HỘP RIÊNG (Tin 43 chủ dự án chọn "Viết hộp riêng"; Tin 74 "làm tiếp các việc trên đi").
   Khi xử một việc ghế (qtv_*) làm NPC đổi quan hệ từ 10, engine ghi vào NPC: tên việc, ghế, người xử, cách xử, năm (G.qtvNho, n.qtv).
   Tới lúc NPC đạt mục tiêu báo ơn hay báo thù (engine-npc.js), nếu có việc ghế ấy thì hộp này ra thay np_bao_an, np_bao_thu, nhắc đúng việc cũ.
   np_qtv_on : người mang ơn trở lại, báo đáp đúng chỗ quan trường (ghi công khảo, giữ kín chuyện nha môn, lễ tạ, hay từ chối).
   np_qtv_oan: người mang oán đem việc cũ ra tố (đối chứng sổ sách, đền bù, nhờ cấp trên ém, mặc kệ). */
window.EVF.push(G=>{
const {R,fx,esc,chance}=G;const S=()=>G.S();const m=v=>G.mm(v);const FM=v=>G.fmtMoney(v);const N=c=>esc(c.given);
const T=d=>d&&d.npc?G.tie.get(d.npc):null;const nm=n=>esc(n?n.n:'người ấy');
const quan=c=>c.job==='quan'&&!!c.seat;
const boNgoac=s=>String(s||'').replace(/<[^>]*>/g,'').replace(/\s*\([^)]*\)/g,'').trim();
const thuong=s=>{s=boNgoac(s);return s?s[0].toLowerCase()+s.slice(1):s};
/* ai đã xử việc năm ấy, gọi thế nào với người đang nhận hộp */
const aiXu=(c,q)=>{if(!q||q.who===c.id)return N(c);const p=G.P(q.who);if(!p)return 'người nhà mình năm ấy';return esc(p.given)};
const nam=q=>q&&q.at!=null?`Năm ${Math.floor(q.at/12)+1}`:'Mấy năm trước';
const ke=(c,n)=>{const q=n.qtv;return `${nam(q)}, lúc ${aiXu(c,q)} làm ${esc(q.ghe||'quan')}, gặp việc "${esc(q.t||'việc nha môn')}" và đã chọn ${esc(thuong(q.l)||'cách của mình')}.`};
const gone=()=>[{l:'Thôi',f:()=>''}];
const NP=o=>Object.assign({tags:{},k:'Người quen',fixed:1,head:0,ms:1},o);
const qh=(n,v,why)=>{G.tie.rel(n,v,why);return {qh:[n.n,v]}};
return [
NP({id:'np_qtv_on',t:'Người nhớ việc năm xưa',c:(c,d)=>{const n=T(d);return !!(n&&n.qtv&&n.dead==null)},
 x:(c,d)=>{const n=T(d);if(!n||!n.qtv)return 'Có người tới tạ ơn.';return `${nm(n)} tìm tới nhà. ${ke(c,n)} ${nm(n)} nói chưa quên ơn ấy, nay muốn trả.`},
 o:(c,d)=>{const n=T(d);if(!n||!n.qtv)return gone();const le=m(R(12,22));const L=[];
  if(quan(c))L.push({l:'Nhờ nói giúp một lời với người xét công',f:cc=>{G.tie.on(n,-8);return `${nm(n)} quen người trong nha môn trên, lời khen về việc năm xưa tới đúng tai người xét công.`+fx(cc,Object.assign({lv:1,fame:2},qh(n,4,'nói giúp việc quan')))}});
  if(quan(c)&&(()=>{try{const q=G.qtOf(c);return (q.risk||0)+(q.cor||0)>=8}catch(e){return false}})())L.push({l:'Xin giữ kín chuyện cũ của nha môn',f:cc=>{G.tie.on(n,-8);return `${nm(n)} gật đầu. Những gì biết về nha môn năm ấy sẽ không ra khỏi miệng ${nm(n)}.`+fx(cc,Object.assign({risk:-12,cor:-3},qh(n,6,'giữ kín chuyện cũ')))}});
  L.push({l:'Nhận lễ tạ',f:cc=>{G.tie.on(n,-8);return `${nm(n)} để lại lễ rồi ra về nhẹ lòng.`+fx(cc,Object.assign({money:le,tam:2},qh(n,6,'đã tạ ơn')))}});
  L.push({l:'Từ chối, coi đó là việc bổn phận',f:cc=>{G.tie.on(n,-8);return `${nm(n)} cúi chào rất lâu. Chuyện quan ấy được kể lại khắp vùng.`+fx(cc,Object.assign({fame:5,liem:quan(cc)?2:0,tam:3},qh(n,14,'không nhận lễ')))}});
  return L}}),
NP({id:'np_qtv_oan',t:'Việc cũ bị đem ra tố',c:(c,d)=>{const n=T(d);return !!(n&&n.qtv&&n.dead==null)},
 x:(c,d)=>{const n=T(d);if(!n||!n.qtv)return 'Có người đem chuyện cũ ra tố.';return `${nm(n)} chưa quên. ${ke(c,n)} Nay ${nm(n)} đem việc ấy lên nha môn, tố nhà mình xử ức người ngay.`},
 o:(c,d)=>{const n=T(d);if(!n||!n.qtv)return gone();const den=m(12);const hit=cc=>quan(cc)?fx(cc,{risk:10,fame:-4,tam:-4}):fx(cc,{fame:-4,cfame:-2,tam:-4});return [
  {l:'Đem sổ sách năm ấy ra đối chứng',r:[{_g:1,tri:0.7,khau:0.5},48],y:cc=>{n.oan=Math.max(0,(n.oan||0)-10);return `Sổ sách khớp từng dòng. Nha môn bác đơn, ${nm(n)} bẽ mặt ra về.`+fx(cc,Object.assign({fame:4,eq:1},qh(n,-8,'thua kiện việc cũ')))},n:cc=>{n.oan=(n.oan||0)+4;return 'Sổ năm ấy thiếu mấy trang. Đơn tố được thụ lý.'+hit(cc)+fx(cc,qh(n,-4,'tố được việc cũ'))}},
  {l:`Tìm gặp, đền bù cho ${nm(n)} (${FM(den)})`,c:()=>G.money()>=den,f:cc=>{n.oan=Math.max(0,(n.oan||0)-18);return `${nm(n)} nhận tiền, rút đơn, không nói thêm một lời.`+fx(cc,Object.assign({money:-den,tam:-1},qh(n,14,'được đền bù việc cũ')))}},
  ...(quan(c)?[{l:'Nhờ cấp trên ém việc đi',f:cc=>{return `Đơn bị gác lại, nhưng việc ém đơn để lại vết trong sổ, còn ${nm(n)} càng hận.`+fx(cc,Object.assign({cor:5,risk:-4},qh(n,-10,'bị ém đơn')))}}]:[]),
  {l:'Mặc kệ',f:cc=>{if(chance(0.5)){n.oan=(n.oan||0)+3;return 'Đơn tố lan ra, người ta bàn tán.'+hit(cc)+fx(cc,qh(n,-3,'bị mặc kệ'))}n.oan=Math.max(0,(n.oan||0)-4);return `Không ai để ý lá đơn. ${nm(n)} dần thôi.`+fx(cc,{tam:1})}}]}})
];});
