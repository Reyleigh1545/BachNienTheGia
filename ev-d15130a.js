/* Bách Niên Thế Gia · 7.0.0-d.1.5.130 · LIÊN MINH: VIỆC CỦA NGƯỜI NHÀ (world-lienminh.js hẹn).
   lm_su_ket: quan văn từ Ngũ phẩm ở kinh đi sứ kết minh. Thuyết bằng lợi hại, nhún nhường để nước nhà gánh lương khi bị gọi, lót tay quan bên kia, hay tâu xin thôi. Ký hay không là thật (BN_LM.ky).
   lm_vien_binh: đồng minh bị đánh, sai sứ xin viện binh; quan ở kinh được hỏi ý: xuất quân giữ tín, chỉ gửi lương, hay viện cớ hoãn binh (bội ước thật: minh ước tan, uy tín nước nhà giảm). */
window.EVF=window.EVF||[];
window.EVF.push(G=>{
const {fx,esc}=G;const S=()=>G.S();const m=v=>G.mm(v);const FM=v=>G.fmtMoney(v);const N=c=>esc(c.given);
const LM=()=>window.BN_LM;const tN=n=>esc(LM().tenN(n));
const tra=(ten,txt,tot)=>`<span class="fx"><span class="${tot?'up':'down'}">${ten} ${txt}</span></span>`;
const okKet=d=>!!(LM()&&d&&d.a&&d.b&&!LM().minhUoc(d.a,d.b)&&LM().dongMinh(d.a).length<2&&LM().dongMinh(d.b).length<2);
const war=d=>LM()&&d&&(S().w.wars||[]).find(w=>w.id===d.w)||null;
const daVao=(w,n)=>Object.values(w.vien||{}).some(L=>L.some(x=>x.n===n));
const okVien=d=>{const w=war(d);return !!w&&!!LM().minhUoc(d.n,d.ben)&&!daVao(w,d.n)};
const cam=d=>{const Wd=S().w;Wd.lmCam=Wd.lmCam||{};const k=d.a<d.b?d.a+'|'+d.b:d.b+'|'+d.a;Wd.lmCam[k]=S().t+60};
return [
{id:'lm_su_ket',t:'Đi sứ kết minh',k:'Quan trường',job:['quan'],fixed:1,tags:{},
 c:(c,d)=>okKet(d)&&c.job==='quan'&&!!c.seat,
 x:(c,d)=>okKet(d)?`Triều đình muốn kết minh với ${tN(d.b)}${d.z?` để cùng đề phòng ${tN(d.z)}`:''}: một bên bị đánh thì bên kia đem quân giúp. ${N(c)} được cử theo sứ đoàn sang bàn điều khoản.`:'Việc kết minh đã thôi.',
 o:(c,d)=>{if(!okKet(d))return [{l:'Thôi',f:()=>''}];const v=m(30);return [
  {l:'Lấy lợi hại hai nước mà thuyết',r:[{tri:0.6,khau:0.7},55],
   y:cc=>{LM().ky(d.a,d.b);LM().doiUy(d.a,5);return `Vua ${tN(d.b)} gật đầu, minh ước ký ngay tại điện.`+tra('Minh ước với '+tN(d.b),'đã ký',true)+fx(cc,{fame:5,fav:3,tam:3})},
   n:cc=>{cam(d);return 'Bên kia nghi ngại, tiễn sứ đoàn về tay không.'+tra('Minh ước','không thành',false)+fx(cc,{fav:-3,tam:-3})}},
  {l:'Nhún nhường, hứa nước nhà gánh phần lớn quân lương',f:cc=>{LM().ky(d.a,d.b,d.a);return 'Bên kia được lợi, ký ngay. Về sau mỗi lần phải giúp, nước nhà tốn gấp rưỡi.'+tra('Minh ước với '+tN(d.b),'đã ký, nước nhà gánh lương',true)+fx(cc,{fame:2,fav:1})}},
  {l:`Lót tay quan bên kia bằng tiền nhà (${FM(v)})`,c:()=>(c.purse||0)>=v||G.money()>=v,f:cc=>{LM().ky(d.a,d.b);return 'Rương bạc qua tay, mọi điều khoản trôi chảy.'+tra('Minh ước với '+tN(d.b),'đã ký',true)+fx(cc,Object.assign({liem:-3,risk:3},(cc.purse||0)>=v?{purse:-v}:{money:-v}))}},
  {l:'Thấy bên kia không đáng tin, tâu xin thôi',f:cc=>{cam(d);return 'Sứ đoàn về. Trong triều có người trách mình làm hỏng việc lớn.'+tra('Minh ước','không ký',false)+fx(cc,{fav:-2,fame:1})}}]}},
{id:'lm_vien_binh',t:'Đồng minh xin viện binh',k:'Quan trường',job:['quan'],fixed:1,tags:{},
 c:(c,d)=>okVien(d)&&c.job==='quan'&&!!c.seat,
 x:(c,d)=>okVien(d)?`${tN(d.dich)} đem quân đánh ${tN(d.ben)}. Theo minh ước, ${tN(d.ben)} sai sứ sang xin viện binh. Trong triều chia hai phe: giữ chữ tín hay giữ quân nhà. ${N(c)} được Hoàng thượng hỏi ý.`:'Chiến sự bên nước bạn đã yên.',
 o:(c,d)=>{if(!okVien(d))return [{l:'Thôi',f:()=>''}];const w=war(d);const xong=()=>{if(w.lmCho)delete w.lmCho[d.n]};return [
  {l:'Tâu nên xuất quân, giữ chữ tín',f:cc=>{xong();LM().vao(w,d.ben,d.n,false);return 'Chiếu xuất quân ban xuống. Đại quân lên đường sang nước bạn.'+tra('Nước nhà','đem quân giúp '+tN(d.ben),true)+fx(cc,{fame:3,fav:1})}},
  {l:'Tâu chỉ gửi lương thảo, không đưa quân',f:cc=>{xong();LM().vao(w,d.ben,d.n,true);LM().doiUy(d.n,-5);return 'Đoàn xe lương sang biên. Sứ nước bạn nhận mà mặt không vui.'+tra('Uy tín nước nhà','giảm',false)+fx(cc,{fav:1})}},
  {l:'Tâu nên viện cớ hoãn binh',f:cc=>{xong();LM().boi(d.n,d.ben);return 'Sứ nước bạn khóc giữa sân rồng mà về. Minh ước coi như bỏ.'+tra('Minh ước với '+tN(d.ben),'tan',false)+tra('Uy tín nước nhà','giảm mạnh',false)+fx(cc,{fame:-3,tam:-2})}}]}}
];});
