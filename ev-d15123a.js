/* Bách Niên Thế Gia · 7.0.0-d.1.5.123 · HÒA ƯỚC: VIỆC CỦA NGƯỜI NHÀ (Tin 75, chủ dự án chọn hòa ước nhiều điều khoản).
   hu_su_than: quan văn từ Ngũ phẩm ở kinh được cử đi sứ bàn hòa ước (world-hoauoc.js hẹn). Đòi cứng (tài trí, lời lẽ), mềm mỏng giữ hòa khí, lót tay hay nhận lễ riêng.
     Đổi thật số bạc bồi thường còn phải trả và phần cống hằng năm (BN_HU.doi).
   hu_quyen_gop: nước nhà thua, phải bồi thường, quốc khố âm: nhà từ Hương thân bị xin góp bạc; bạc góp vào quốc khố thật. */
window.EVF.push(G=>{
const {fx,esc}=G;const S=()=>G.S();const m=v=>G.mm(v);const FM=v=>G.fmtMoney(v);const N=c=>esc(c.given);
const HU=()=>window.BN_HU;
const tra=(ten,txt,tot)=>`<span class="fx"><span class="${tot?'up':'down'}">${ten} ${txt}</span></span>`;
const nhaNat=()=>{const s=S();return s.loc&&window.D.PROV[s.loc.p]?window.D.PROV[s.loc.p].nat:null};
const tim=d=>HU()&&d&&HU().tim(d.hu);
/* đổi điều khoản rồi ghi dòng kết quả: k>1 bên thua nộp thêm */
function doi(h,k){const mt=h.thang===nhaNat();const pct0=h.cong?h.cong.pct:0;const d=HU().doi(h,k);const L=[];
  if(d)L.push(tra('Tiền bồi thường '+esc(HU().tenN(h.thua))+' còn phải nộp',(d>0?'tăng ':'giảm ')+HU().bac(Math.abs(d)),mt?d>0:d<0));
  if(h.cong&&Math.abs(h.cong.pct-pct0)>0.004){const t=h.cong.pct>pct0;L.push(tra('Cống hằng năm',(t?'tăng':'giảm')+' còn '+Math.round(h.cong.pct*100)+' phần trăm thuế',mt?t:!t))}
  return L.join('')}
const ten=(h,mt)=>`${esc(HU().tenN(mt?h.thua:h.thang))}`;
return [
{id:'hu_su_than',t:'Đi sứ nghị hòa',k:'Quan trường',job:['quan'],fixed:1,tags:{},
 c:(c,d)=>!!tim(d)&&c.job==='quan'&&!!c.seat,
 x:(c,d)=>{const h=tim(d);const mt=h.thang===nhaNat();return `Binh đao vừa dứt, triều đình cử ${N(c)} theo chánh sứ sang bàn hòa ước với ${ten(h,mt)}. ${mt?'Bên ta thắng thế, bên kia xin bớt tiền đền':'Bên ta thua, bên kia đòi đền nặng'}; lời nói nơi bàn nghị đổi được bạc vạn.`},
 o:(c,d)=>{const h=tim(d);if(!h)return [{l:'Thôi',f:()=>''}];const mt=h.thang===nhaNat();const v=m(30);const W=()=>S().w;return [
  {l:mt?'Giữ chặt từng điều, không bớt một lạng':'Cãi từng điều, đòi bớt cho bằng được',r:[{_g:1,tri:0.5,khau:0.7},58],
   y:cc=>(mt?'Sứ bên kia đuối lý, phải nhận thêm điều khoản.':'Lý lẽ sắc bén, sứ bên kia nhượng bộ.')+doi(h,mt?1.25:0.7)+fx(cc,{fame:4,fav:2,tam:3}),
   n:cc=>(mt?'Cứng quá hóa gãy, chánh sứ phải tự bớt cho êm.':'Nói quá lời, bên kia nổi giận đòi thêm.')+doi(h,mt?0.9:1.15)+fx(cc,{fav:-2,tam:-4})},
  {l:'Mềm mỏng, giữ hòa khí cho biên giới yên',f:cc=>{const w=W();if(w.ten&&w.ten[h.i]!=null)w.ten[h.i]=Math.max(0,w.ten[h.i]-10);
   return 'Hai bên chén tạc chén thù, hẹn giữ hòa lâu dài.'+doi(h,mt?0.85:0.95)+tra('Căng thẳng biên giới','giảm',true)+fx(cc,{fame:1,tam:2})}},
  mt?{l:'Nhận lễ riêng của sứ bên kia, nới tay một chút',f:cc=>'Rương bạc lặng lẽ chuyển vào phòng trọ.'+doi(h,0.8)+fx(cc,{purse:v,liem:-4,risk:3})}
    :{l:`Lót tay sứ bên kia bằng tiền nhà (${FM(v)})`,c:()=>(c.purse||0)>=v||G.money()>=v,f:cc=>'Sứ bên kia nhận lễ, giọng dịu hẳn.'+doi(h,0.8)+fx(cc,Object.assign({liem:-2,risk:2},(cc.purse||0)>=v?{purse:-v}:{money:-v}))}]}},
{id:'hu_quyen_gop',t:'Góp bạc bồi thường',k:'Gia tộc',fixed:1,the:1,tags:{},
 c:(c,d)=>!!tim(d)&&tim(d).thua===nhaNat()&&c.id===S().head,
 x:(c,d)=>{const h=tim(d);return `Nước nhà thua trận, phải đền ${esc(HU().tenN(h.thang))} nhiều bạc. Quốc khố cạn, quan huyện tới từng nhà khá giả xin góp.`},
 o:(c,d)=>{const h=tim(d);if(!h)return [{l:'Thôi',f:()=>''}];const a=m(100),b=m(30);const vao=v=>{const o=S().kt&&S().kt.n&&S().kt.n[h.thua];if(o)o.bac+=Math.round(v/1000)};return [
  {l:`Góp hậu (${FM(a)})`,c:()=>G.money()>=a,f:cc=>{vao(a);return 'Tên nhà được ghi đầu bảng quyên, quan huyện đích thân tới tạ.'+tra('Quốc khố','nhận '+HU().bac(a/1000),true)+fx(cc,{money:-a,fame:4,cfame:2})}},
  {l:`Góp vừa phải (${FM(b)})`,c:()=>G.money()>=b,f:cc=>{vao(b);return 'Nhà góp một phần như các nhà khác.'+tra('Quốc khố','nhận '+HU().bac(b/1000),true)+fx(cc,{money:-b,fame:1})}},
  {l:'Viện cớ làm ăn thua lỗ, xin khất',r:[{_g:1,khau:0.6,eq:0.4},50],y:cc=>'Quan huyện thở dài cho qua.'+fx(cc,{tam:1}),n:cc=>'Lời khất lộ ra là dối, cả huyện chê nhà keo kiệt lúc nước nguy.'+fx(cc,{fame:-4,cfame:-2,tam:-2})}]}}
];});
