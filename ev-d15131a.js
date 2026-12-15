/* Bách Niên Thế Gia · 7.0.0-d.1.5.131 · TÙ BINH VÀ GIÁN ĐIỆP: VIỆC CỦA NGƯỜI NHÀ (world-tubinh.js, world-giandiep.js hẹn).
   tbb_giam: người nhà bị bắt làm tù binh. Tìm cách trốn, nhẫn nhịn giữ sức, kết thân lính canh, hay khai tin quân để được đối đãi tử tế.
   tbb_chieu_du: quan nước kia chiêu dụ làm nội gián để được thả. Giả nhận lời, cự tuyệt, hay nhận thật lấy bạc.
   tbb_chuoc: gia chủ nhận thư đòi tiền chuộc. Trả, mặc cả, dâng đơn xin vào danh sách đổi tù, hay nhờ người nhà giỏi võ lẻn sang cứu.
   gdi_hai_mang: tù binh đã giả nhận lời làm nội gián nay về doanh. Báo thượng quan, giữ im, làm thật, hay đưa tin giả.
   gdi_bat_gian: quan ở khu biên, nha dịch nghi một người là gián điệp. Bắt ngay, theo dõi lần ra cả ổ, cho tin giả lọt tới, hay nhận tiền lờ đi. Người bị nghi có khi vô can.
   gdi_moi_chao: người nhà buôn bán ở khu biên được người của nước kia mời làm tai mắt. Nhận, báo quan, giả nhận rồi báo, hay đuổi đi. */
window.EVF=window.EVF||[];
window.EVF.push(G=>{
const {fx,esc,R}=G;const S=()=>G.S();const m=v=>G.mm(v);const FM=v=>G.fmtMoney(v);const N=c=>esc(c.given);
const TB=()=>window.BN_TB;const GD=()=>window.BN_GD;const tN=n=>esc(TB().tenN(n));
const tra=(ten,txt,tot)=>`<span class="fx"><span class="${tot?'up':'down'}">${ten} ${txt}</span></span>`;
const np=d=>d&&d.npc&&G.tie?G.tie.get(d.npc):null;const song=n=>!!n&&n.ok!==0&&n.dead==null;
const rel=(n,v,why)=>{if(n&&G.tie)G.tie.rel(n,v,why)};
const tu=c=>!!(TB()&&TB().tu(c));const tb=c=>c.flags.tuBinh;
const ai=id=>G.alive().find(p=>p.id===id)||null;
const nha=()=>TB().nhaNat();
const mang=(a,b,v,ten)=>{if(!GD()||!v)return '';GD().doi(a,b,v);return tra(ten,v>0?'mạnh thêm':'yếu đi',(a===nha())===(v>0))};
const cuuDuoc=tc=>G.alive().filter(p=>G.inClan(p)&&!p.away&&p.id!==tc.id&&(p.vo||0)>=90&&G.age(p)>=18&&G.age(p)<=55).sort((a,b)=>b.vo-a.vo)[0]||null;
const giaChuoc=c=>m(30+15*(c.lv||0));
const quanCo=c=>c.job==='quan'&&!!c.seat;
const thoi=[{l:'Thôi',f:()=>''}];
return [
{id:'tbb_giam',t:'Trong ngục giặc',k:'Quân ngũ',job:['quan_ngu'],fixed:1,tb:1,tags:{},
 c:c=>tu(c),
 x:c=>tu(c)?`${N(c)} bị giam trong ngục ${tN(tb(c).n)} đã mấy tháng. Cơm hai bữa một nắm, ban ngày bị lùa đi đắp lũy. Lính canh đổi phiên mỗi đêm, có một tên hay ngồi lại hút thuốc với tù.`:'Đã được thả.',
 o:c=>{if(!tu(c))return thoi;const t=tb(c);return [
  {l:'Rình lúc đổi phiên mà trốn',r:[{vo:0.6,tri:0.4},60],
   y:cc=>{TB().tha(cc,'trốn thoát khỏi ngục '+TB().tenN(t.n));return 'Ba đêm lội suối, mình đầy vết gai, rồi cũng thấy cờ quân nhà.'+fx(cc,{merit:R(8,14),fame:5,suc:-R(4,8),tam:8})},
   n:cc=>'Mới qua được hàng rào đã bị bắt lại. Bị đánh một trận thừa sống thiếu chết, từ đó bị xiềng chân.'+fx(cc,{suc:-R(12,20),tam:-8})},
  {l:'Nhẫn nhịn, giữ sức chờ ngày đổi tù',f:cc=>'Ngày ngày đắp lũy, đêm đêm nằm đếm sao. Thân còn, chí thì mòn dần.'+fx(cc,{suc:4,tam:-8})},
  {l:'Kết thân với tên lính canh',r:[{eq:0.7,mi:0.3},55],
   y:cc=>{let n=null;try{n=G.tie.ensure(cc,{key:'tbcanh:'+cc.id+':'+t.t,vai:'quen',nghe:'lính canh ngục '+TB().tenN(t.n),g:'nam',age:R(20,40),tier:1,main:'eq',noHouse:1,why:'canh ngục khi mình bị giam'})}catch(e){}
     if(n){t.canh=n.id;rel(n,25,'thân nhau trong ngục')}t.khai=t.khai||0;
     if(Math.random()<0.4){TB().tha(cc,'được tên lính canh lén mở cửa cho trốn');return 'Một đêm mưa, hắn đá nhẹ vào song cửa: "Đi đi, đừng ngoái lại."'+fx(cc,{tam:8,eq:1})}
     t.an=1;return 'Hắn lén dúi cho mình nắm xôi, cục muối. Có chút thức ăn, người khá lên.'+fx(cc,{suc:6,tam:2,eq:1})},
   n:cc=>'Hắn đem chuyện mình gạ gẫm báo lên trên. Mình bị đổi sang ngục khác, xa hơn.'+fx(cc,{suc:-6,tam:-5})},
  {l:'Khai tin quân nhà để được đối đãi tử tế',f:cc=>{t.khai=1;return 'Từ hôm ấy được ăn no, không phải đắp lũy. Đêm nằm không sao nhắm mắt.'+mang(t.n,nha(),15,'Tai mắt của '+tN(t.n)+' trong nước nhà')+fx(cc,{suc:5,tam:-6})}}]}},
{id:'tbb_chieu_du',t:'Bị chiêu dụ',k:'Quân ngũ',job:['quan_ngu'],fixed:1,tb:1,tags:{},
 c:(c,d)=>tu(c)&&song(np(d)),
 x:(c,d)=>{const n=np(d);if(!tu(c)||!n)return 'Đã được thả.';return `${esc(n.n)}, ${esc(n.nghe||'một viên quan')} của ${tN(tb(c).n)}, cho gọi ${N(c)} lên, rót chén rượu: "Ta thả ngươi về. Chỉ cần thỉnh thoảng cho ta biết quân các ngươi đóng ở đâu, bao nhiêu người."`},
 o:(c,d)=>{const n=np(d);if(!tu(c)||!n)return thoi;const t=tb(c);const v=m(30);return [
  {l:'Giả vờ nhận lời để được thả',f:cc=>{t.haiMang=1;rel(n,10,'tưởng đã chiêu dụ được');TB().tha(cc,'được thả về sau khi nhận lời làm tai mắt');return 'Hắn cười, sai người đưa mình ra tận biên.'+fx(cc,{tam:4})}},
  {l:'Cự tuyệt, hất đổ chén rượu',f:cc=>{rel(n,-20,'bị tù binh cự tuyệt');return 'Hắn sầm mặt, sai lính lôi mình ra đánh. Tin ấy về sau lọt tới doanh quân nhà.'+fx(cc,{suc:-R(8,14),fame:5,merit:R(4,8),tam:-4})}},
  {l:'Nhận lời thật, cầm bạc của hắn',f:cc=>{t.haiMang=2;rel(n,20,'nhận làm tai mắt');TB().tha(cc,'được thả về');cc.flags.gdThat={n:t.n,t:S().t};return 'Bạc nặng trong túi. Từ nay, mỗi tháng sẽ có người tìm tới hỏi chuyện.'+mang(t.n,nha(),10,'Tai mắt của '+tN(t.n)+' trong nước nhà')+fx(cc,{purse:v,tam:-3})}}]}},
{id:'tbb_chuoc',t:'Thư đòi tiền chuộc',k:'Gia đạo',fixed:1,tags:{},
 c:(c,d)=>{const q=ai(d&&d.tu);return !!q&&tu(q)&&c.id===S().head},
 x:(c,d)=>{const q=ai(d.tu);if(!q||!tu(q))return 'Người nhà đã về.';return `Có kẻ lạ đem tới một lá thư có dấu tay của ${N(q)}: người của ${tN(tb(q).n)} báo ${N(q)} còn sống trong ngục, đòi ${FM(giaChuoc(q))} thì thả.`},
 o:(c,d)=>{const q=ai(d.tu);if(!q||!tu(q))return thoi;const t=tb(q);const v=giaChuoc(q),nua=Math.round(v/2);const cu=cuuDuoc(q);const L=[
  {l:`Gom tiền trả đủ (${FM(v)})`,c:()=>G.money()>=v,f:cc=>{TB().tha(q,'được nhà chuộc về');return `Tiền trao ở chợ biên. Nửa tháng sau ${N(q)} lê bước về tới doanh.`+fx(cc,{quy:-v,tam:4})}},
  {l:`Nhờ người trung gian mặc cả (${FM(nua)})`,c:()=>G.money()>=nua,r:[{eq:0.6,khau:0.6},55],
   y:cc=>{TB().tha(q,'được nhà chuộc về');return 'Kẻ trung gian bớt được một nửa. Người về, tiền cũng còn.'+fx(cc,{quy:-nua,tam:3})},
   n:cc=>'Mặc cả mãi, bên kia nổi giận cắt đứt tin tức. Tiền đặt trước cũng mất.'+fx(cc,{quy:-Math.round(nua/3),tam:-5})},
  {l:'Dâng đơn xin quan trên đưa vào danh sách đổi tù',f:cc=>{if(t.giu){t.giu=Math.min(t.giu,S().t+R(6,12));}else t.uu=1;return 'Lá đơn qua mấy cửa nha môn. Người ta hứa sẽ ghi tên.'+tra(q.given,'có tên trong danh sách đổi tù',true)+fx(cc,{tam:-3,fame:1})}}];
  if(cu)L.push({l:`Để ${cu.given} lẻn sang cứu người`,r:[{vo:0.7,tri:0.3},62],
   y:cc=>{TB().tha(q,'được '+cu.given+' lẻn vào ngục cứu ra');return `${N(cu)} đi hai tháng, về dắt theo ${N(q)} gầy rộc.`+fx(cu,{fame:8,tam:6,suc:-R(3,6)})},
   n:cc=>`${N(cu)} bị lính tuần phát hiện, chém một nhát vào vai, chạy thoát về tay không.`+fx(cu,{suc:-R(15,25),tam:-6})});
  return L}},
{id:'gdi_hai_mang',t:'Lời hứa trong ngục',k:'Quân ngũ',job:['quan_ngu'],fixed:1,tags:{},
 c:(c,d)=>!!d&&!!d.n&&!tu(c)&&c.dead==null,
 x:(c,d)=>`Về tới doanh đã ít lâu, ${N(c)} vẫn chưa nói với ai chuyện đã hứa làm tai mắt cho ${tN(d.n)} để được thả. Đêm qua có kẻ lạ lảng vảng ngoài trại, hỏi tên mình.`,
 o:(c,d)=>[
  {l:'Kể hết với thượng quan',r:[{eq:0.5,khau:0.5},50],
   y:cc=>{delete cc.flags.gdThat;delete cc.flags.gdGia;return 'Thượng quan nghe xong, giao cho mình dẫn người bắt kẻ lảng vảng. Cả đầu mối bị nhổ.'+mang(d.n,nha(),-25,'Tai mắt của '+tN(d.n)+' trong nước nhà')+fx(cc,{merit:R(8,14),fame:3})},
   n:cc=>{delete cc.flags.gdThat;delete cc.flags.gdGia;return 'Thượng quan không tin hẳn, giam mình hỏi cung nửa tháng rồi mới thả.'+fx(cc,{suc:-R(6,10),tam:-8,merit:-3})}},
  {l:'Giữ im, coi như chưa từng hứa',f:cc=>{cc.flags.gdGia=1;return 'Mình tránh mặt kẻ lạ. Chuyện cũ chôn kín, nhưng không biết bao giờ bị khơi lên.'+fx(cc,{tam:-3})}},
  {l:`Làm tai mắt thật cho ${TB().tenN(d.n)}`,f:cc=>{cc.flags.gdThat={n:d.n,t:S().t};const v=m(10);return 'Kẻ lạ trao một túi bạc và cách để lại tin.'+mang(d.n,nha(),10,'Tai mắt của '+tN(d.n)+' trong nước nhà')+fx(cc,{purse:v,tam:-4})}},
  {l:'Nhận làm, nhưng toàn đưa tin giả',r:[{tri:0.7,eq:0.3},60],
   y:cc=>{cc.flags.gdGia=1;return 'Mấy lần tin giả khiến địch kéo quân đi chỗ trống.'+mang(nha(),d.n,12,'Tai mắt nước nhà ở '+tN(d.n))+mang(d.n,nha(),-10,'Tai mắt của '+tN(d.n)+' trong nước nhà')+fx(cc,{merit:R(6,12),tam:-2})},
   n:cc=>{cc.flags.gdGia=1;return 'Tin giả bị nhìn thấu. Bên kia bỏ mình, còn trong doanh bắt đầu có lời ra tiếng vào.'+fx(cc,{fame:-4,tam:-6})}}]},
{id:'gdi_bat_gian',t:'Kẻ khả nghi',k:'Thời thế',fixed:1,tags:{},
 c:(c,d)=>song(np(d))&&(quanCo(c)||c.job==='nhadich'),
 x:(c,d)=>{const n=np(d);if(!n)return 'Kẻ ấy đã đi khỏi.';return `Mấy tháng nay ${esc(n.n)}, ${esc(n.nghe||'một người lạ')}, hay lui tới quanh đồn biên, hỏi han số lính, ngày đổi phiên. Có người báo với ${N(c)} rằng kẻ ấy có thể là tai mắt của ${tN(d.n)}.`},
 o:(c,d)=>{const n=np(d);if(!n)return thoi;const tc=d.that;const thuong=cc=>quanCo(cc)?{fav:3,fame:3}:{fame:5};const L=[
  {l:'Bắt ngay về tra hỏi',f:cc=>{if(tc){rel(n,-40,'bị bắt vì làm gián điệp');return `Lục hành lý ${esc(n.n)} thấy bản vẽ đồn ải. Hắn khai ra hai đồng bọn.`+mang(d.n,nha(),-25,'Tai mắt của '+tN(d.n)+' trong nước nhà')+fx(cc,thuong(cc))}
    rel(n,-45,'bị bắt oan là gián điệp');return `Tra mấy ngày, ${esc(n.n)} chỉ là người làm ăn thật thà. Thả ra thì người đã thâm tím, hàng xóm bàn tán.`+fx(cc,{fame:-4,tam:-3})}},
  {l:'Cho người bám theo để lần ra cả ổ',r:[{tri:0.7,eq:0.3},60],
   y:cc=>{if(tc){rel(n,-40,'bị lần ra');return 'Bám theo ba tháng, lần ra cả một đường dây năm người. Bắt gọn trong một đêm.'+mang(d.n,nha(),-45,'Tai mắt của '+tN(d.n)+' trong nước nhà')+fx(cc,Object.assign(thuong(cc),{fame:6,tam:3}))}
     return 'Theo mấy tháng, hóa ra người ấy vô can. Mất công mà yên lòng.'+fx(cc,{tam:-2})},
   n:cc=>{rel(n,-10,'biết bị theo dõi');return `${esc(n.n)} biết có người bám, một sáng biến mất khỏi vùng.`+fx(cc,{tam:-4,fame:-1})}},
  {l:'Cố ý để tin giả lọt tới tay hắn',r:[{tri:0.6,khau:0.4},55],
   y:cc=>{if(tc)return 'Bên kia tin lời, dời quân đi chỗ khác. Đồn biên yên được mấy tháng.'+mang(nha(),d.n,12,'Tai mắt nước nhà ở '+tN(d.n))+mang(d.n,nha(),-10,'Tai mắt của '+tN(d.n)+' trong nước nhà')+fx(cc,thuong(cc));
     return 'Tin giả gửi đi mà chẳng thấy động tĩnh gì. Có lẽ người ấy chẳng dính dáng gì.'+fx(cc,{tam:-1})},
   n:cc=>{rel(n,-15,'nhận ra mưu');return 'Hắn nhận ra mưu, bặt tăm. Trên hỏi vì sao không bắt sớm.'+fx(cc,quanCo(cc)?{fav:-3,tam:-3}:{fame:-3,tam:-3})}}];
  if(tc&&(c.liem==null||c.liem<40))L.push({l:'Nhận tiền của hắn mà lờ đi',f:cc=>{const v=m(20);rel(n,20,'được lờ đi');cc.flags.gdGia=1;return 'Túi bạc đặt trên bàn. Từ đó đồn biên không ai hỏi tới người ấy nữa.'+mang(d.n,nha(),10,'Tai mắt của '+tN(d.n)+' trong nước nhà')+fx(cc,{purse:v,liem:-5,risk:4})}});
  return L}},
{id:'gdi_moi_chao',t:'Khách lạ mời chào',k:'Thời thế',fixed:1,tags:{},
 c:(c,d)=>song(np(d))&&!c.away&&!c.flags.gdThat,
 x:(c,d)=>{const n=np(d);if(!n)return 'Khách đã đi.';return `${esc(n.n)}, khách buôn từ ${tN(d.n)}, mua hàng của ${N(c)} mấy lần, trả hậu. Hôm nay hắn ngồi lâu, rồi hạ giọng: "Ngươi đi lại nhiều, hễ thấy quân đóng ở đâu, đường lương đi lối nào, kể cho ta. Bạc không thiếu."`},
 o:(c,d)=>{const n=np(d);if(!n)return thoi;const v=m(10);return [
  {l:'Nhận lời, lấy bạc của hắn',f:cc=>{cc.flags.gdThat={n:d.n,t:S().t};rel(n,15,'nhận làm tai mắt');return 'Từ nay mỗi tháng có một túi bạc nhỏ, đổi lấy vài câu chuyện.'+mang(d.n,nha(),10,'Tai mắt của '+tN(d.n)+' trong nước nhà')+fx(cc,{purse:v,tam:-2})}},
  {l:'Lên huyện báo quan',f:cc=>{rel(n,-50,'bị báo quan');return `Nha dịch tới bắt ${esc(n.n)}. Huyện khen, nhưng mấy hôm sau có hòn đá ném vỡ cửa.`+mang(d.n,nha(),-20,'Tai mắt của '+tN(d.n)+' trong nước nhà')+fx(cc,{fame:4,tam:-3})}},
  {l:'Giả nhận lời để dụ cả đường dây',r:[{tri:0.5,eq:0.5},58],
   y:cc=>{rel(n,-50,'bị gài bẫy');const v2=m(6);return 'Hắn dẫn mình gặp hai đồng bọn. Hôm sau quan quân bắt gọn cả ba, huyện thưởng bạc.'+mang(d.n,nha(),-35,'Tai mắt của '+tN(d.n)+' trong nước nhà')+fx(cc,{fame:6,purse:v2})},
   n:cc=>{rel(n,-40,'nhận ra bị gài');return 'Hắn sinh nghi, bỏ đi biệt. Ít lâu sau hàng của mình bị đốt một gian.'+fx(cc,{tam:-5,suc:-2})}},
  {l:'Đuổi hắn ra khỏi cửa',f:cc=>{rel(n,-10,'bị đuổi');return 'Hắn cười nhạt, phủi áo đi. Từ đó không ghé nữa.'+fx(cc,{tam:-1})}}]}}
];});
