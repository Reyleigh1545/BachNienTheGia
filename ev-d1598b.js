/* Bách Niên Thế Gia · 7.0.0-d.1.5.98 · GIANG HỒ CÒN THIẾU (chủ dự án 9/12, Tin 41: "làm những gì chưa cần tao duyệt trước đi"; mục 11 "Giang hồ còn thiếu sau d.1.5.87").
   (1) Con của người giang hồ có chuyện riêng: ghc_con_sinh (người đang đi giang hồ có con mới sinh: về thăm, gửi tiền nuôi, để con theo mình, xin sư môn nhận làm đệ tử ký danh)
       và ghc_con_lon (khoảng tám tuổi, đọc việc đã chọn: dạy võ, cho lên núi theo phái, cho về quê đi học).
   (2) Đại hội anh hùng: người đứng đầu đại hội nhận thêm phần thưởng theo phái của mình (chính phái: tiếng cho cả nhà; tà phái: phái chia bạc, tiếng xấu;
       trung lập: phái truyền thêm công phu; độc hành: minh chủ tặng lộ phí). Làm bằng EVPATCH, giữ nguyên sự kiện gốc. */
window.EVF.push(G=>{
const {R,fx,esc}=G;const S=()=>G.S();const N=c=>esc(c.given);
const conNho=c=>(G.kidsOf(c)||[]).filter(k=>G.alive(k)&&k.dead==null&&G.age(k)<=1&&!(k.flags&&k.flags.ghcSinh));
const H=()=>G.gh;const sc=c=>H()&&H().sectOf?H().sectOf(c):null;
return [
{id:'ghc_con_sinh',t:'Tin con mới sinh',tags:{},k:'Giang hồ',job:['hiep'],age:[18,55],cd:24,w:1.4,
 c:c=>!!c.away&&conNho(c).length>0,
 x:(c,d)=>{const k=conNho(c)[0];d.who=k.id;d.kid=k.id;return `Thư nhà theo người đưa tin của phái tìm tới: ${N(c)} vừa có ${k.g==='nu'?'con gái':'con trai'}, đặt tên ${N(k)}. Đường giang hồ còn dài, đứa bé còn đỏ hỏn.`},
 o:(c,d)=>{const k=G.P(d.kid);const s=sc(c);const mk=()=>{if(k){k.flags=k.flags||{};k.flags.ghcSinh=1}};const hen=v=>{if(k)G.later(c,'ghc_con_lon',Math.max(12,(8-G.age(k))*12),{kid:k.id,cach:v})};
  const L=[
  {l:'Về quê thăm con một chuyến',f:cc=>{mk();hen('tham');if(s)cc.flags.ghDue=(cc.flags.ghDue||0)+1;return 'Bế con được nửa tháng rồi lại lên đường. Việc phái dồn lại chờ.'+fx(cc,{tam:8,purse:-G.mm(1),fame:-2})}},
  {l:'Gửi tiền về nuôi con, mình ở lại giang hồ',f:cc=>{mk();hen('gui');const v=Math.min(Math.max(0,cc.purse||0),G.mm(2));return (v?'Tiền gửi về tận tay người nhà.':'Trong túi chẳng còn gì để gửi, chỉ có lá thư.')+fx(cc,{purse:-v,money:v,tam:-3})}},
  {l:'Đón con theo mình trên đường',f:cc=>{mk();hen('theo');if(k){k.flags.ghTheo=cc.id}return 'Đứa bé lớn lên giữa quán trọ và ngựa xe, sớm quen tiếng binh khí.'+fx(cc,{tam:4,suc:-3})+(k?fx(k,{suc:-4}):'')}}];
  if(s&&(c.flags.gh||0)>=1)L.push({l:`Xin ${esc(s.n)} nhận con làm đệ tử ký danh`,f:cc=>{mk();hen('phai');if(k){k.flags.ghKy=s.id}if(s.pow!=null)s.pow=Math.min(100,s.pow+1);return `Chưởng môn ghi tên ${k?N(k):'đứa bé'} vào sổ ký danh. Từ nay con cũng là người của phái.`+fx(cc,{tam:5,fame:2})}});
  return L}},
{id:'ghc_con_lon',t:'Đứa con của người giang hồ',tags:{},k:'Giang hồ',fixed:1,
 c:(c,d)=>{const k=d&&G.P(d.kid);return !!k&&G.alive(k)&&k.dead==null},
 x:(c,d)=>{const k=G.P(d.kid);d.who=k.id;const cach=d.cach;
  const t=cach==='theo'?`${N(k)} theo ${N(c)} qua bao nhiêu bến đò, quán trọ, nay đã đứng tấn vững hơn đứa trẻ cùng tuổi.`:cach==='phai'?`${N(k)} là đệ tử ký danh. Phái gửi lời hỏi khi nào cho bé lên núi.`:cach==='tham'?`${N(k)} chỉ nhớ mang máng lần ${N(c)} về thăm. Mấy năm nay bé hỏi mãi sao ${N(c)} đi xa.`:`${N(k)} lớn lên ở quê bằng tiền ${N(c)} gửi về, chưa gặp mặt mấy lần.`;
  return t+` Đã tới lúc định đường cho con.`},
 o:(c,d)=>{const k=G.P(d.kid);const cach=d.cach;const kf=k&&k.flags&&k.flags.ghKy;const L=[
  {l:'Tự tay dạy võ cho con',f:cc=>`${N(k)} học được thế tấn, thế đỡ đầu tiên.`+fx(k,{vo:cach==='theo'?R(4,7):R(2,4),tam:3})+fx(cc,{tam:5})},
  {l:'Cho con về quê đi học chữ',f:cc=>{if(k&&k.flags)delete k.flags.ghTheo;return `${N(k)} về quê, cắp sách tới trường.`+fx(k,{tri:2,tam:cach==='theo'?-3:2})+fx(cc,{tam:-2})}}];
  if(kf){L.push({l:'Cho con lên núi theo phái',f:cc=>`${N(k)} được sư huynh đưa lên núi, ngày ngày gánh nước luyện công.`+fx(k,{vo:R(5,8),suc:-3,tam:-2})+fx(cc,{tam:2})})}
  if(cach==='tham'||cach==='gui')L.push({l:'Về hẳn nhà một năm ở với con',f:cc=>{if(sc(cc))cc.flags.ghDue=(cc.flags.ghDue||0)+1;return `Một năm ở nhà, ${cc.g==='nu'?'mẹ':'cha'} con mới thân nhau.`+fx(cc,{tam:8,fame:-3})+fx(k,{tam:8})}});
  return L}}
];});
window.EVPATCH=window.EVPATCH||[];
window.EVPATCH.push(function(E,G){
 const {fx,esc}=G;const N=c=>esc(c.given);
 const thuong=c=>{const H=G.gh;const s=H&&H.sectOf?H.sectOf(c):null;
  if(!s){const v=G.mm(6);return ' Minh chủ tặng người độc hành đứng đầu đại hội một túi lộ phí.'+fx(c,{purse:v})}
  if(s.al==='chinh')return ` ${esc(s.n)} là chính phái, tiếng thơm lan về tận quê nhà.`+fx(c,{cfame:6,fame:8});
  if(s.al==='ta'){const v=G.mm(10);return ` ${esc(s.n)} chia cho ${N(c)} một phần bạc của phái, nhưng chính phái từ nay dè chừng.`+fx(c,{purse:v,fame:-6})}
  if(s.pow!=null)s.pow=Math.min(100,s.pow+2);return ` ${esc(s.n)} giữ thế trung lập, chưởng môn truyền thêm một đoạn công phu.`+fx(c,{vo:2,m:4})};
 E.filter(e=>e.id==='gh_dai_hoi').forEach(e=>{const o0=e.o;if(typeof o0!=='function')return;e.o=function(c,d){const L=o0.call(this,c,d)||[];const a=L[0];if(a&&typeof a.y==='function'){const y0=a.y;a.y=function(cc){return y0.call(this,cc)+thuong(cc)}}return L}});
 return E});
