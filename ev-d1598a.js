/* Bách Niên Thế Gia · 7.0.0-d.1.5.98 · VIỆC RIÊNG CHO GHẾ THÁI Y VÀ GHẾ QUAN VÕ (chủ dự án 9/12, Tin 41: "làm những gì chưa cần tao duyệt trước đi";
   mục 11: "ghế Thái y và ghế võ chưa có" việc riêng như sáu loại ghế văn; Tin 38: mỗi loại ghế 12 việc).
   qtv_y, qtv_y2 … qtv_y12: ngự y đang ngồi ghế Thái y viện. Tác dụng: thông thạo nghề, danh vọng, ơn trên (qtOf(c).fav), túi riêng, quan hệ với NPC thật.
   qtv_vo, qtv_vo2 … qtv_vo12: quan võ đang ngồi ghế võ (Bách hộ trở lên). Tác dụng: chiến công, lòng quân (c.flags.qtam), võ, trật tự khu ghế đóng, túi riêng, quan hệ.
   engine-qt.js viecGhe bốc mỗi năm một việc hợp ghế chưa gặp gần đây, như ghế văn; người không do người chơi điều khiển thì tự quyết theo tính cách. */
window.EVF.push(G=>{
const {R,fx,esc}=G;const S=()=>G.S();const N=c=>esc(c.given);const FM=v=>G.fmtMoney(v);
const tra=(ten,v)=>`<span class="fx"><span class="${v>=0?'up':'down'}">${ten} ${v>=0?'+':'−'}${Math.abs(v)}</span></span>`;
const ghe=c=>c.seat&&G.seatTm&&G.seatTm(c.seat);const tag=c=>{const T=ghe(c);return T?T.tag:null};
const ten=c=>esc(G.seatName(c.seat));
const khu=c=>{const W=G.seatWh&&G.seatWh(c.seat);if(!W||!W.local)return null;const kt=G.kt&&G.kt.ensure?G.kt.ensure():S().kt;const k=kt&&kt.k&&kt.k[W.p];return k?{k,p:W.p}:null};
const trat=(c,v)=>{const K=khu(c);if(!K||!v)return '';K.k.trat=Math.max(0,Math.min(100,(K.k.trat||50)+v));return tra('Trật tự trong vùng',v)};
const longDan=(c,v)=>{const K=khu(c);if(!K||!v)return '';K.k.long=Math.max(0,Math.min(100,(K.k.long||50)+v));return tra('Lòng dân trong vùng',v)};
const on=(c,v)=>{try{const q=G.qtOf(c);q.fav=Math.max(0,Math.min(100,(q.fav==null?50:q.fav)+v))}catch(e){return ''}return tra('Ơn trên',v)};
const lq=(c,v)=>{c.flags.qtam=Math.max(0,Math.min(100,(c.flags.qtam==null?55:c.flags.qtam)+v));return tra('Lòng quân',v)};
const npc=(c,d,o)=>{if(d.npc){const n=G.tie.get(d.npc);if(n)return n}const n=G.tie.ensure(c,Object.assign({key:o.key+'_'+S().t,rel:R(-5,10)},o));d.npc=n.id;return n};
const ng=d=>d.npc&&G.tie.get(d.npc);
const rel=(n,v,why)=>{if(!n)return {};try{if(Math.abs(v)>=10&&G.qtvNho)G.qtvNho(n,v)}catch(e){} /* d.1.5.118: ghi việc ghế vào NPC để hộp ơn oán nhắc đúng việc cũ */try{if(v>=10&&G.tie.on)G.tie.on(n,Math.round(v/4));if(v<=-10&&G.tie.oan)G.tie.oan(n,Math.round(-v/2))}catch(e){}return {qh:G.tie.rel(n,v,why)}};
const F=(...a)=>Object.assign({},...a);
const bong=c=>{try{return (G.kc&&G.kc.bong&&G.kc.bong(c))||300}catch(e){return 300}};
const tui=(c,thang)=>Math.max(60,Math.round(bong(c)*thang));
/* ghế Thái y: chỉ ngự y; ghế võ: chỉ quan võ đang có ghế; loc 1 chỉ ghế võ ở khu (vệ, sở), rmin theo cấp quân */
const QY=o=>Object.assign({tags:{},k:'Thái y viện',job:['nguy'],fixed:1,c:c=>tag(c)==='y'},o);
const QVO=(o,f)=>{f=f||{};return Object.assign({tags:{},k:'Quân ngũ',job:['quan_ngu'],fixed:1,c:c=>{if(tag(c)!=='vo')return false;const W=G.seatWh&&G.seatWh(c.seat);if(f.loc===1&&!(W&&W.local))return false;if(f.amin!=null&&(c.lv||0)<f.amin)return false;return true}},o)};
return [
/* ================= THÁI Y VIỆN ================= */
QY({id:'qtv_y',t:'Phương thuốc cho quý nhân',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_y',vai:['quy_nhan'],nghe:'quan lớn trong triều bị phong thấp',g:'nam',age:R(55,70),tier:5,why:'chữa bệnh phong thấp'});return `${esc(n.n)}, một vị quan lớn, đau khớp gối tới không quỳ được ở buổi chầu. Thái y viện giao ${N(c)} lo thang thuốc.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Kê phương ôn hòa, chữa chậm mà chắc',f:cc=>'Ba tháng sau ông ấy đi lại được.'+fx(cc,F({m:2,fame:4},rel(n,10,'được chữa khỏi')))},
  {l:'Dùng phương mạnh cho mau thấy hiệu',r:[{_g:1,tri:0.7},55],y:cc=>'Một tuần đã quỳ được. Ông ấy khen khắp triều.'+on(cc,3)+fx(cc,F({fame:8,m:1},rel(n,16,'khỏi nhanh'))),n:cc=>'Thuốc mạnh làm ông ấy đau bụng mấy ngày.'+on(cc,-3)+fx(cc,F({fame:-5},rel(n,-12,'bị thuốc hành')))},
  {l:'Nhận lễ tạ trước rồi mới kê',h:1,ax:{tiet:-2},f:cc=>`Lễ vào túi, bệnh vẫn chữa như thường.`+fx(cc,F({purse:tui(cc,1),liem:-4},rel(n,-4,'bị đòi lễ')))}]}}),
QY({id:'qtv_y2',t:'Dịch trong cung',
 x:(c,d)=>`Mấy cung nữ ở hậu cung lên cơn sốt, nổi ban. Thái y viện sợ là dịch. ${N(c)} được cử vào xem.`,
 o:(c,d)=>[
  {l:'Xin cách ly cả dãy cung, đun thuốc phát cho mọi người',r:[{_g:1,tri:0.6,eq:0.3},55],y:cc=>'Dịch dừng ở một dãy cung. Hoàng hậu cho người ban thưởng.'+on(cc,5)+fx(cc,{fame:10,m:2,tam:3}),n:cc=>'Dịch vẫn lan sang hai cung khác, người ta trách lệnh cách ly làm rối hậu cung.'+on(cc,-3)+fx(cc,{fame:-4,tam:-4})},
  {l:'Tự vào chăm từng người',ax:{gan:2},f:cc=>'Ba tuần không về nhà. Cung nữ khỏi cả, người cũng gầy rộc.'+on(cc,3)+fx(cc,{fame:8,m:3,suc:-R(6,14)})},
  {l:'Tâu là phong hàn thường, đỡ rối cho bề trên',f:cc=>'Hậu cung yên. May mà bệnh nhẹ thật, tự lui.'+fx(cc,{tam:-1})}]}),
QY({id:'qtv_y3',t:'Đồng liêu kê sai thuốc',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_y3',vai:['quen'],nghe:'ngự y cùng viện',age:R(35,60),tier:4,why:'đồng liêu ở Thái y viện'});return `${N(c)} xem lại sổ thuốc, thấy ${esc(n.n)} kê nhầm vị phụ tử cho một vị phi đang có mang. Thuốc chưa sắc.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Lặng lẽ sửa đơn rồi nói riêng với người ấy',f:cc=>'Không ai biết. Người ấy nợ mình một lần.'+fx(cc,F({m:1},rel(n,18,'được che sai sót')))},
  {l:'Trình viện sứ theo đúng lệ',ax:{tiet:2},f:cc=>'Viện sứ khen cẩn thận. Người kia bị phạt bổng, ghi hận.'+on(cc,2)+fx(cc,F({fame:4,liem:2},rel(n,-18,'bị tố')))},
  {l:'Nói thẳng với người ấy, bắt tự trình lỗi',r:[{_g:1,eq:0.7},50],y:cc=>'Người ấy tự trình, chỉ bị phạt nhẹ. Viện sứ khen cả hai thật thà.'+on(cc,1)+fx(cc,F({fame:1},rel(n,-4,'phải tự trình'))),n:cc=>'Người ấy chối, còn bảo mình đọc nhầm đơn. Phải trình viện sứ, hai người thành thù.'+fx(cc,F({tam:-2},rel(n,-15,'bị bắt lỗi')))}]}}),
QY({id:'qtv_y4',t:'Thái giám xin thuốc lạ',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_y4',vai:['quen'],nghe:'thái giám hầu cận trong cung',g:'nam',age:R(30,55),tier:3,why:'xin thuốc'});return `${esc(n.n)}, thái giám hầu cận, kín đáo xin ${N(c)} một liều thuốc "cho ngủ say", trả hậu, không nói cho ai.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Từ chối thẳng',ax:{tiet:2},f:cc=>'Hắn cười gượng bỏ đi.'+fx(cc,F({liem:2},rel(n,-8,'bị từ chối')))},
  {l:'Đưa thuốc an thần nhẹ, ghi sổ rõ ràng',f:cc=>'Thuốc nhẹ, không hại ai. Sổ có tên người xin.'+fx(cc,F({purse:tui(cc,0.5)},rel(n,6,'được thuốc')))},
  {l:'Nhận tiền, đưa đúng thứ hắn xin',h:1,ax:{tiet:-3},r:[{_g:1,muu:0.6},60],y:cc=>'Tiền vào túi. Không biết thuốc dùng vào việc gì.'+fx(cc,F({purse:tui(cc,3),liem:-8},rel(n,12,'được việc'))),n:cc=>{try{G.qtOf(cc).risk=Math.min(100,(G.qtOf(cc).risk||0)+20)}catch(e){}return 'Có người say thuốc ngã ở hành lang. Tra tới Thái y viện.'+on(cc,-8)+fx(cc,{fame:-10,liem:-8,tam:-8})}}]}}),
QY({id:'qtv_y5',t:'Hoàng thượng mất ngủ',
 x:(c,d)=>{const e=G.emperorNpc&&G.emperorNpc();if(e)d.npc=e.id;return `Mấy tháng nay hoàng thượng thức tới canh tư. Các ngự y lớn tuổi kê thuốc không khỏi. Viện sứ đẩy việc cho ${N(c)}.`},
 o:(c,d)=>[
  {l:'Xin bắt mạch hằng ngày, chữa từ gốc',r:[{_g:1,tri:0.7,eq:0.3},45],y:cc=>'Hoàng thượng ngủ lại được. Tên mình được nhắc trong cung.'+on(cc,10)+fx(cc,{fame:14,m:3}),n:cc=>'Thuốc chưa ăn thua, hoàng thượng đổi người.'+on(cc,-4)+fx(cc,{fame:-4,tam:-4})},
  {l:'Kê bài an thần quen thuộc, giữ an toàn cho mình',f:cc=>'Đỡ được ít đêm.'+on(cc,1)+fx(cc,{m:1})},
  {l:'Tâu rằng bệnh do lo việc nước, xin bớt tấu chương ban đêm',ax:{gan:2},r:[{_g:1,eq:0.8},45],y:cc=>'Hoàng thượng cười, nghe theo. Bệnh lui.'+on(cc,8)+fx(cc,{fame:10}),n:cc=>'Bị mắng là xen vào chính sự.'+on(cc,-8)+fx(cc,{tam:-6})}]}),
QY({id:'qtv_y6',t:'Kho dược liệu hụt',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_y6',vai:['quen'],nghe:'lại viên giữ kho thuốc',g:'nam',age:R(30,55),tier:2,why:'giữ kho thuốc'});return `Kiểm kho Ngự dược phòng, sâm và lộc nhung hụt gần một phần ba. Lại viên giữ kho ${esc(n.n)} nói là ẩm mốc phải đổ.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Tra sổ nhập xuất từng vị',r:[{_g:1,tri:0.8},50],y:cc=>'Tìm ra hắn bán sâm ra ngoài. Hắn bị giải đi.'+on(cc,3)+fx(cc,F({fame:6,liem:2},rel(n,-25,'bị tra ra'))),n:cc=>'Sổ bị sửa khéo, không tìm ra gì.'+fx(cc,{tam:-3})},
  {l:'Ghi hao hụt, bỏ qua lần này',f:cc=>'Kho yên. Lại viên nhớ ơn.'+fx(cc,F({liem:-2},rel(n,12,'được bỏ qua')))},
  {l:'Lấy một phần chia chác cho êm',h:1,f:cc=>'Hai bên cùng giữ miệng.'+fx(cc,F({purse:tui(cc,1.5),liem:-7},rel(n,8,'chia chác')))}]}}),
QY({id:'qtv_y7',t:'Dân nghèo ngoài cửa viện',
 x:(c,d)=>`Năm nay rét đậm, ngoài cửa Thái y viện ngày nào cũng có dân nghèo bế con ốm đứng chờ. Lệ là ngự y không chữa cho dân.`,
 o:(c,d)=>[
  {l:'Mỗi sáng ra cửa xem bệnh một canh giờ, không lấy tiền',ax:{rong:2},f:cc=>'Tiếng lành đồn khắp kinh thành. Viện sứ không vui.'+on(cc,-1)+fx(cc,{fame:12,m:2,suc:-4})},
  {l:'Xin lập trạm phát thuốc ngoài cửa viện',r:[{_g:1,eq:0.6,tri:0.3},45],y:cc=>'Triều đình chuẩn. Dân lập bia ghi ơn.'+on(cc,4)+fx(cc,{fame:15,cfame:4}),n:cc=>'Tờ xin bị gác.'+fx(cc,{tam:-2})},
  {l:'Viết bài thuốc trị rét thường dán ở cửa viện cho dân tự bốc',f:cc=>'Dân chép bài thuốc đem về sắc, đỡ được nhiều đứa trẻ. Lệ không phạm, viện sứ không bắt bẻ được.'+fx(cc,{fame:5,m:1})}]}),
QY({id:'qtv_y8',t:'Soạn sách thuốc',
 x:(c,d)=>`Bộ Lễ muốn in một bộ sách thuốc phát cho các phủ. Thái y viện cử người soạn. ${N(c)} có tên.`,
 o:(c,d)=>[
  {l:'Nhận soạn, viết cả phương thuốc dân gian đã thử',r:[{_g:1,tri:0.9},50],y:cc=>'Sách in xong, ghi tên mình đầu quyển.'+on(cc,4)+fx(cc,{fame:16,m:4,tri:1}),n:cc=>'Viện sứ gạch quá nửa, sách ra nhạt nhẽo.'+fx(cc,{m:2,tam:-3})},
  {l:`Nhận soạn, bỏ tiền mời thầy lang các tỉnh góp phương (${FM(tui(c,1))})`,c:()=>(c.purse||0)>=tui(c,1),f:cc=>'Sách in xong, có cả phương của thầy lang ba tỉnh. Các phủ dùng sách ấy mấy chục năm.'+on(cc,2)+fx(cc,{purse:-tui(cc,1),fame:10,m:2})},
  {l:'Nhường cho người già hơn',f:cc=>'Viện sứ khen biết điều.'+on(cc,1)+fx(cc,{fame:2})}]}),
QY({id:'qtv_y9',t:'Thân vương mời chữa bệnh riêng',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_y9',vai:['quyen_the'],nghe:'quản gia một vương phủ',g:'nam',age:R(40,60),tier:4,why:'mời chữa bệnh'});return `${esc(n.n)}, quản gia một vương phủ, mời ${N(c)} tới chữa cho vương gia, hứa hậu lễ. Lệ cấm ngự y ra ngoài cung không có chỉ.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Xin chỉ của viện sứ rồi mới đi',f:cc=>'Đi muộn ba ngày, vương phủ không vui nhưng vẫn trả lễ.'+fx(cc,F({purse:tui(cc,1)},rel(n,2,'đến muộn')))},
  {l:'Lén đi trong đêm',h:1,r:[{_g:1,muu:0.6,tri:0.3},55],y:cc=>'Vương gia khỏi bệnh, lễ hậu, hứa nhớ ơn.'+fx(cc,F({purse:tui(cc,4),m:1},rel(n,18,'chữa lén'))),n:cc=>'Bị bắt gặp ở cửa cung lúc canh ba.'+on(cc,-10)+fx(cc,{fame:-8,tam:-6})},
  {l:'Từ chối khéo',f:cc=>'Vương phủ cho người khác tới.'+fx(cc,rel(n,-6,'bị từ chối'))}]}}),
QY({id:'qtv_y10',t:'Thử thuốc mới',
 x:(c,d)=>`Thuyền buôn phương Tây dâng một thứ bột trắng nói chữa được sốt rét. Triều đình giao Thái y viện thử.`,
 o:(c,d)=>[
  {l:'Thử trên chính mình trước',ax:{gan:2},r:[{_g:1,suc:0.5,tri:0.5},55],y:cc=>'Thuốc hiệu nghiệm. Tâu lên được khen.'+on(cc,5)+fx(cc,{fame:10,m:3}),n:cc=>'Nôn mửa ba ngày, thuốc chẳng ích gì.'+fx(cc,{suc:-R(8,16),m:1})},
  {l:'Thử trên tù nhân bị sốt ở ngục',ax:{rong:-2},f:cc=>'Ba người khỏi, một người chết. Thuốc được dùng.'+on(cc,2)+fx(cc,{m:2,tam:-3})},
  {l:'Tâu rằng thuốc lạ, không nên dùng',f:cc=>'Thuốc bị cất kho. Bề trên khen cẩn trọng.'+on(cc,1)+fx(cc,{fame:1})}]}),
QY({id:'qtv_y11',t:'Học trò xin theo',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_y11',vai:['mon_sinh'],nghe:'thầy thuốc trẻ ở kinh',age:R(18,25),tier:2,main:'tri',why:'xin theo học'});return `${esc(n.n)}, thầy thuốc trẻ ở kinh, quỳ ngoài cửa nhà ba ngày xin theo ${N(c)} học nghề.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Nhận làm học trò, dạy tận tâm',f:cc=>'Có thêm một người nối nghề.'+fx(cc,F({m:1,tam:3},rel(n,20,'được nhận làm học trò')))},
  {l:'Thử tài trước rồi mới nhận',r:[{_g:1,tri:0.5},50],y:cc=>`${esc(n.n)} qua được bài thử. Nhận.`+fx(cc,rel(n,14,'được nhận')),n:cc=>`${esc(n.n)} trượt bài thử, buồn bã ra về.`+fx(cc,rel(n,-6,'không được nhận'))},
  {l:'Không nhận học trò',f:cc=>'Cửa đóng.'+fx(cc,rel(n,-10,'bị từ chối'))}]}}),
QY({id:'qtv_y12',t:'Viện sứ sắp cáo lão',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_y12',vai:['quen'],nghe:'ngự y lâu năm cùng viện',g:'nam',age:R(45,60),tier:4,why:'tranh ghế viện sứ'});return `Viện sứ Thái y viện sắp cáo lão. ${esc(n.n)} và ${N(c)} đều có tên trong số người thay.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Chữa tốt việc của mình, để bề trên xét',f:cc=>'Viện sứ ghi một dòng tốt về mình trong tờ tiến cử.'+on(cc,3)+fx(cc,{fame:3})},
  {l:'Đi lại với quan bộ Lễ cho chắc',gia:6,r:[{_g:1,eq:0.8},50],y:cc=>'Tên mình đứng đầu danh sách.'+on(cc,5)+fx(cc,F({money:-G.mm(6)},rel(n,-10,'bị giành chỗ'))),n:cc=>'Quan bộ Lễ nhận quà mà không giúp.'+fx(cc,{money:-G.mm(6),tam:-4})},
  {l:'Nhường, nói tốt cho người kia',ax:{rong:2},f:cc=>`${esc(n.n)} nhớ ơn.`+fx(cc,F({fame:2},rel(n,20,'được nhường')))}]}}),
/* ================= GHẾ QUAN VÕ ================= */
QVO({id:'qtv_vo',t:'Lính đào ngũ',
 x:(c,d)=>`Trong vệ của ${N(c)} (${ten(c)}) có năm tên lính trốn về quê giữa mùa gặt. Lệ quân là chém.`,
 o:(c,d)=>[
  {l:'Bắt về, chém một tên làm gương',ax:{rong:-2},f:cc=>'Không ai dám trốn nữa. Quân sợ hơn là phục.'+lq(cc,-4)+fx(cc,{merit:4})},
  {l:'Bắt về, đánh đòn, cho về gặt xong rồi trở lại',ax:{rong:2},f:cc=>'Năm người trở lại đủ, kể khắp doanh.'+lq(cc,6)+fx(cc,{fame:2})},
  {l:'Báo lên trên, để thượng quan xử',f:cc=>'Thượng quan xử theo lệ.'+lq(cc,-1)}]}),
QVO({id:'qtv_vo2',t:'Lương quân bị khấu',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_vo2',vai:['quen'],nghe:'quan coi lương của vệ',g:'nam',age:R(30,55),tier:3,why:'khấu lương lính'});return `Lính trong vệ kêu tháng này lương thiếu ba phần. Quan coi lương ${esc(n.n)} nói kho chưa phát đủ.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Tra sổ lương',r:[{_g:1,tri:0.6,eq:0.3},50],y:cc=>'Hắn khấu lương lính. Bị giải lên trên, lính được bù.'+lq(cc,8)+fx(cc,F({fame:4},rel(n,-25,'bị tra ra'))),n:cc=>'Sổ sạch trơn, lính vẫn thiếu lương.'+lq(cc,-3)},
  {l:'Lấy tiền túi bù cho lính',f:cc=>'Lính không đói, nhưng việc vẫn chưa ra lẽ.'+lq(cc,6)+fx(cc,{purse:-tui(cc,1)})},
  {l:'Nhận phần chia của hắn',h:1,f:cc=>'Hai bên cùng im.'+lq(cc,-6)+fx(cc,F({purse:tui(cc,1.5),liem:-6},rel(n,10,'chia chác')))}]}}),
QVO({id:'qtv_vo3',t:'Cướp quấy vùng đóng quân',
 x:(c,d)=>{const T=window.BN_TL;const K=khu(c);const f=T&&K?T.o(K.p).find(z=>(T.LOAI[z.loai]||{}).nh==='cuop'):null;d.fz=f&&f.id;return `${f?esc(f.n):'Một toán cướp'} quấy các làng quanh nơi ${N(c)} đóng quân. Dân kéo tới doanh kêu.`},
 o:(c,d)=>{const f=d.fz&&window.BN_TL&&window.BN_TL.lay(d.fz);const fp=v=>{if(!f)return '';f.pow=Math.max(1,Math.min(100,f.pow+v));return tra('Thế '+f.n,v)};return [
  {l:'Đem quân đi tiễu',ax:{gan:2},r:[{_g:1,vo:0.7,tri:0.3},Math.max(30,62-Math.round((f?f.pow:40)/4))],y:cc=>'Phá được sào huyệt.'+fp(-10)+trat(cc,4)+longDan(cc,3)+fx(cc,{merit:20,fame:8}),n:cc=>'Trúng phục kích, mất vài lính.'+lq(cc,-5)+fx(cc,{merit:2,tam:-5})},
  {l:'Đặt chốt canh các ngả đường',f:cc=>'Cướp bớt quấy, nhưng vẫn còn.'+fp(-3)+trat(cc,2)+fx(cc,{merit:5})},
  {l:'Sai người chiêu hàng, cho đầu thú thì được cày ruộng đồn điền',r:[{_g:1,eq:0.5,mi:0.5},55],y:cc=>'Nửa toán ra hàng, nhận ruộng cày. Phần còn lại yếu hẳn.'+fp(-8)+trat(cc,3)+lq(cc,-2)+fx(cc,{merit:6}),n:cc=>'Cướp nhận lời rồi giết người đi chiêu hàng.'+lq(cc,-3)+fx(cc,{tam:-3})}]}}),
QVO({id:'qtv_vo4',t:'Thao diễn trước thượng quan',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_vo4',vai:['thuong_quan'],nghe:'thượng quan đi duyệt binh',g:'nam',age:R(45,62),tier:5,why:'duyệt binh'});return `${esc(n.n)} báo sẽ xuống duyệt binh ở vệ ${N(c)} trong tháng.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Luyện quân ngày đêm cho thật',r:[{_g:1,vo:0.6,eq:0.3},50],y:cc=>'Quân diễn đâu ra đấy, thượng quan khen.'+lq(cc,2)+fx(cc,F({merit:10,vo:1},rel(n,12,'duyệt binh tốt'))),n:cc=>'Một đội lóng ngóng, thượng quan nhíu mày.'+fx(cc,rel(n,-6,'duyệt binh kém'))},
  {l:'Mượn thêm quân vệ bên cạnh cho đông',h:1,r:[{_g:1,muu:0.6},55],y:cc=>'Quân trông đông và chỉnh tề.'+fx(cc,F({merit:6},rel(n,8,'quân đông'))),n:cc=>'Thượng quan đếm ra quân mượn.'+fx(cc,F({merit:-10,fame:-6},rel(n,-15,'bị lừa')))},
  {l:'Diễn như ngày thường',f:cc=>'Thượng quan ghi "tạm được".'+fx(cc,{merit:2})}]}}),
QVO({id:'qtv_vo5',t:'Ngựa chiến chết dịch',
 x:(c,d)=>`Dịch ngựa lan trong chuồng, mỗi ngày chết vài con. Mùa xuân lại có kỳ kiểm ngựa.`,
 o:(c,d)=>[
  {l:'Mời thầy chữa ngựa giỏi, đốt chuồng bệnh',gia:4,f:cc=>'Dịch dừng, mất một phần năm số ngựa.'+fx(cc,{money:-G.mm(4),merit:4})},
  {l:'Báo thật số ngựa chết lên trên',ax:{tiet:2},f:cc=>'Bị trách lơ là nhưng không bị tội.'+fx(cc,{merit:-4,liem:2})},
  {l:'Khai ngựa chết vì già, xin cấp ngựa mới',h:1,r:[{_g:1,muu:0.6},55],y:cc=>'Được cấp đủ ngựa.'+fx(cc,{merit:2,liem:-3}),n:cc=>'Quan kiểm ngựa mổ xác, ra bệnh dịch.'+fx(cc,{merit:-12,fame:-6})}]}),
QVO({id:'qtv_vo6',t:'Đồn điền quanh doanh',
 x:(c,d)=>`Ruộng đồn điền quanh doanh bỏ hoang một nửa vì lính không muốn cày.`,
 o:(c,d)=>[
  {l:'Chia lính thay phiên cày, cho giữ một phần thóc',f:cc=>'Ruộng xanh lại. Doanh bớt chờ lương.'+lq(cc,3)+fx(cc,{merit:6})},
  {l:'Cho dân quanh vùng thuê cày, thu tô',f:cc=>'Dân có ruộng làm, doanh có thóc.'+longDan(cc,3)+fx(cc,{merit:3,purse:tui(cc,0.5)})},
  {l:`Mua trâu, nông cụ, treo thưởng đội cày giỏi nhất (${FM(tui(c,1))})`,c:()=>(c.purse||0)>=tui(c,1),f:cc=>'Các đội thi nhau cày. Ruộng xanh hết, lính còn được thưởng.'+lq(cc,4)+fx(cc,{purse:-tui(cc,1),merit:5})}]}),
QVO({id:'qtv_vo7',t:'Con nhà quyền thế trong quân',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_vo7',vai:['quyen_the'],nghe:'con trai một vị thượng thư, mới vào quân',g:'nam',age:R(18,24),tier:5,why:'lính kiêu ngạo'});return `${esc(n.n)}, con một vị thượng thư, vào vệ làm Tổng kỳ, không thao luyện, uống rượu, đánh lính.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Phạt đúng quân luật',ax:{gan:2,tiet:2},f:cc=>'Lính phục. Nhà thượng thư ghi một mối.'+lq(cc,8)+fx(cc,F({fame:4},rel(n,-20,'bị phạt')))},
  {l:'Gọi riêng ra khuyên',r:[{_g:1,eq:0.8},45],y:cc=>'Cậu ta nghe ra, chịu thao luyện.'+lq(cc,3)+fx(cc,rel(n,12,'được khuyên')),n:cc=>'Cậu ta cười khẩy, vẫn như cũ.'+lq(cc,-3)},
  {l:'Làm ngơ, cho cậu ta việc nhàn',f:cc=>'Nhà thượng thư cảm ơn. Lính bất bình.'+lq(cc,-6)+fx(cc,rel(n,10,'được nuông'))}]}}),
QVO({id:'qtv_vo8',t:'Sửa lũy',
 x:(c,d)=>`Mưa lớn làm sụt một đoạn lũy doanh. Binh bộ chưa cấp tiền sửa.`,
 o:(c,d)=>[
  {l:'Bắt lính tự sửa trong mười ngày',f:cc=>'Lũy xong, lính mệt.'+lq(cc,-2)+fx(cc,{merit:4})},
  {l:'Bỏ tiền túi thuê thợ',f:cc=>'Lũy chắc hơn trước.'+fx(cc,{purse:-tui(cc,1),merit:6,fame:2})},
  {l:'Tâu xin tiền, chờ',f:cc=>'Ba tháng sau mới có tiền. Đoạn lũy sụt thêm.'+fx(cc,{merit:-2})}]}),
QVO({id:'qtv_vo9',t:'Bắt được thám tử',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_vo9',vai:['quen'],nghe:'thám tử nước bên bị bắt',g:'nam',age:R(22,40),tier:1,why:'bị bắt làm thám tử'});return `Lính tuần bắt được ${esc(n.n)} vẽ sơ đồ doanh. Hắn khai là người buôn.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Tra hỏi tới cùng',ax:{rong:-2},r:[{_g:1,tri:0.6,muu:0.4},50],y:cc=>'Hắn khai ra hai tên nữa trong vùng. Bắt cả.'+trat(cc,3)+fx(cc,F({merit:15,fame:4},rel(n,-20,'bị tra'))),n:cc=>'Hắn chết trong ngục, không khai gì.'+fx(cc,{merit:2,tam:-2})},
  {l:'Giải lên trên',f:cc=>'Thượng quan ghi công bắt được.'+fx(cc,{merit:6})},
  {l:'Thả, cho mang tin giả về',r:[{_g:1,muu:0.8,tri:0.3},45],y:cc=>'Tin giả về tới bên kia, đồn bên ấy rút bớt quân khỏi ngả đường trước mặt.'+fx(cc,F({merit:20},rel(n,6,'được thả'))),n:cc=>'Hắn biết là tin giả. Thượng quan trách thả người.'+fx(cc,{merit:-8})}]}}),
QVO({id:'qtv_vo10',t:'Lính đánh dân',
 x:(c,d)=>`Mấy lính trong vệ say rượu đánh chủ quán ở chợ gần doanh. Dân kéo tới cổng doanh đòi xử.`,
 o:(c,d)=>[
  {l:'Xử lính trước mặt dân, bồi tiền cho quán',gia:2,ax:{tiet:2},f:cc=>'Dân hả giận. Lính có kẻ bất mãn.'+longDan(cc,5)+lq(cc,-3)+fx(cc,{money:-G.mm(2),fame:4})},
  {l:'Bồi tiền, phạt kín trong doanh',gia:2,f:cc=>'Êm chuyện.'+longDan(cc,2)+fx(cc,{money:-G.mm(2)})},
  {l:'Bênh lính, đuổi dân về',ax:{rong:-2},f:cc=>'Lính hả hê. Chợ ghét quân doanh.'+lq(cc,3)+longDan(cc,-6)+fx(cc,{fame:-4})}]}),
QVO({id:'qtv_vo11',t:'Binh khí kém',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_vo11',vai:['thuong_nhan'],nghe:'chủ lò rèn nhận thầu khí giới',g:'nam',age:R(35,55),tier:3,why:'thầu khí giới'});return `Đợt giáo mới do ${esc(n.n)} rèn gãy cả loạt trong buổi thao luyện. Hắn xin đổi lại, kèm "chút quà".`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Trả hàng, báo lên Binh bộ',ax:{tiet:2},f:cc=>'Hắn mất thầu.'+fx(cc,F({merit:4,liem:2},rel(n,-20,'mất thầu')))},
  {l:'Bắt rèn lại, không nhận quà',f:cc=>'Đợt sau tốt hơn.'+fx(cc,F({merit:2},rel(n,4,'được rèn lại')))},
  {l:'Nhận quà, nhận hàng',h:1,f:cc=>'Quà vào túi, giáo vẫn kém.'+lq(cc,-4)+fx(cc,F({purse:tui(cc,2),liem:-6},rel(n,12,'được nhận hàng')))}]}}),
QVO({id:'qtv_vo12',t:'Thư lính gửi nhà',
 x:(c,d)=>`Lính trong vệ phần lớn không biết chữ. Nhiều đứa ba năm chưa gửi được tin về nhà.`,
 o:(c,d)=>[
  {l:'Mời thầy đồ vào doanh viết thư hộ, mình trả công',f:cc=>'Thư bay về các làng. Lính nhớ ơn.'+lq(cc,6)+fx(cc,{purse:-tui(cc,0.5),fame:2})},
  {l:'Mở lớp chữ buổi tối trong doanh',r:[{_g:1,tri:0.5,eq:0.4},50],y:cc=>'Vài chục lính biết viết tên mình.'+lq(cc,5)+fx(cc,{fame:4}),n:cc=>'Lính mệt, lớp tan sau nửa tháng.'+fx(cc,{tam:-2})},
  {l:'Cho lính biết chữ viết thư hộ đồng đội, đổi lấy miễn một phiên gác',f:cc=>'Mấy chục lá thư gửi về quê. Phiên gác thưa đi một thời gian.'+lq(cc,3)+fx(cc,{merit:-1})}]})
];});
