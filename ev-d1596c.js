/* Bách Niên Thế Gia · 7.0.0-d.1.5.96 · VIỆC RIÊNG GHẾ QUAN, PHẦN 3: ÁN VÀ HỌC (chủ dự án 7/12, Tin 38). qtv_an4 … qtv_an12, qtv_hoc4 … qtv_hoc12.
   Khuôn ở ev-d1596a.js (window.BN_QVH). */
window.EVF.push(G=>{
const {R,fx,esc}=G;const N=c=>esc(c.given);const FM=v=>G.fmtMoney(v);
const {ten,cong,vung,rel,bong,QV,QH,npc,ng,tui,thuy,coChi,chi,cap}=window.BN_QVH();
return [
/* ---------- án ---------- */
QV('an',{id:'qtv_an4',t:'Con giết cha',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an4',vai:['quen'],nghe:'người con bị tố giết cha',g:'nam',age:R(20,35),tier:0,why:'bị tố giết cha'});
  return `Ông lão chết với vết đập trên đầu; họ hàng tố ${esc(n.n)}, con trai ông, tội thập ác. Hắn một mực kêu hôm ấy đi chợ huyện.`},
 o:(c,d)=>{const n=ng(d);const tien=bong(c);return [
  {l:'Đi hỏi chợ huyện tìm người làm chứng',r:[{eq:0.5,tri:0.5},58],y:cc=>'Người ở chợ nhớ mặt anh ta. Họ hàng tố để chiếm ruộng.'+cong(cc,6)+vung(cc,2,1)+fx(cc,Object.assign({fame:4,suc:-2},rel(n,30,'được rửa oan'))),
   n:cc=>'Không ai ở chợ nhớ. Án phải trình lên trên.'+cong(cc,0)+fx(cc,{tam:-3,suc:-2})},
  {l:`Mời ngỗ tác giỏi của phủ về khám xác (${FM(tien)})`,c:()=>coChi(c,tien),f:cc=>'Ngỗ tác chỉ ra vết thương là do ngã vào cối đá. Người con được tha, họ hàng bị phạt vì vu cáo.'+cong(cc,5)+vung(cc,2,1)+fx(cc,Object.assign(chi(cc,tien),{fame:3},rel(n,25,'được rửa oan')))},
  {l:'Giam lại, trình lên trên xét',f:cc=>'Án tới tay quan trên. Một năm sau mới có hồi âm.'+cong(cc,1)+fx(cc,Object.assign({tam:-1},rel(n,-6,'bị giam chờ')))}]}},{loc:1}),
QV('an',{id:'qtv_an5',t:'Ngục chật',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an5',vai:['quen'],nghe:'cai ngục',g:'nam',age:R(35,55),tier:1,why:'trông ngục'});
  return `Ngục ba chục chỗ nay giam gần tám chục người, trời nóng đã chết hai. ${esc(n.n)}, cai ngục, xin tiền mở rộng.`},
 o:(c,d)=>{const n=ng(d);const tien=bong(c)*2;return [
  {l:'Xử gấp các án nhỏ, tha người đủ hạn',f:cc=>'Một tháng xử liền bốn chục án. Ngục vơi một nửa.'+cong(cc,7)+vung(cc,2,0)+fx(cc,{suc:-3,tam:-2,m:1})},
  {l:'Cho người nhà nộp tiền chuộc án nhỏ',f:cc=>'Nhà có tiền chuộc người ra. Ngục vơi, kho thêm bạc, nhà nghèo vẫn nằm đó.'+cong(cc,3)+vung(cc,-1,0)+fx(cc,{tam:-1})},
  {l:'Cho tù án nhẹ đi phu nạo mương, trừ ngày giam',r:[{eq:0.5,tri:0.5},52],y:cc=>'Ngục vơi, mương trong vùng được nạo sạch.'+cong(cc,4)+thuy(cc,3)+fx(cc,rel(n,4,'ngục bớt chật')),
   n:cc=>'Mấy tên tù trốn khỏi bãi mương, cướp một nhà gần đó.'+cong(cc,-1)+vung(cc,-1,-3)+fx(cc,{tam:-2})},
  {l:`Bỏ tiền dựng thêm trại giam (${FM(tien)})`,c:()=>coChi(c,tien),f:cc=>'Trại mới dựng xong trước hè. Không ai chết vì nóng nữa.'+cong(cc,3)+fx(cc,Object.assign(chi(cc,tien),rel(n,8,'có thêm trại')))}]}}),
QV('an',{id:'qtv_an6',t:'Con nhà quyền thế đánh người',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an6',vai:['quyen_the'],nghe:'quan lớn có con hư',g:'nam',age:R(45,62),tier:5,why:'xin cho con'});
  return `Con trai ${esc(n.n)} say rượu đánh chết người ở chợ, cả chợ làm chứng. Quản gia nhà ấy tới, xin ghi là "ẩu đả, hai bên cùng lỗi".`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Xử đúng luật, bắt đền mạng',r:[{eq:0.4,tri:0.3,mi:0.3},64],y:cc=>'Án xử đúng luật. Cả vùng truyền tên quan không sợ cường quyền.'+cong(cc,8)+vung(cc,5,3)+fx(cc,Object.assign({fame:8},rel(n,-40,'con bị xử'))),
   n:cc=>'Án vừa trình lên đã bị bộ Hình trả về, xử lại là ẩu đả. Mình mang tiếng mà không được gì.'+cong(cc,-1)+vung(cc,1,0)+fx(cc,Object.assign({fame:2},rel(n,-30,'con bị bắt')))},
  {l:'Gom chứng cứ, chờ Ngự sử đi tuần thì trao tận tay',r:[{tri:0.6,eq:0.4},58],y:cc=>'Ngự sử dâng sớ, con quan bị xử. Nhà ấy không biết ai đứng sau.'+cong(cc,5)+vung(cc,4,2)+fx(cc,Object.assign({fame:3},rel(n,-10,'con bị hặc'))),
   n:cc=>'Ngự sử lại là bạn cũ nhà ấy. Chứng cứ về tay họ, kèm tên người gom.'+cong(cc,-2)+fx(cc,Object.assign({tam:-3},rel(n,-30,'bị gom chứng')))},
  {l:'Bắt bồi thường hậu cho nhà nạn nhân, xử nhẹ',f:cc=>'Nhà nạn nhân nhận bạc, không kiện nữa. Dân chợ nói ra nói vào.'+cong(cc,1)+vung(cc,-2,0)+fx(cc,rel(n,8,'được nương tay'))},
  {l:'Ghi là ẩu đả',f:cc=>'Án khép nhẹ. Nhà quyền thế nhớ ơn.'+cong(cc,-3)+vung(cc,-5,-2)+fx(cc,Object.assign({liem:-6},rel(n,20,'được che con')))}]}},{loc:1}),
QV('an',{id:'qtv_an7',t:'Tù vượt ngục',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an7',vai:['doi_thu'],nghe:'tù nhân vượt ngục',g:'nam',age:R(25,40),tier:0,main:'vo',why:'vượt ngục'});
  return `Đêm qua ${esc(n.n)}, tên cướp chờ án, phá ngục trốn, đâm bị thương lính canh. Không bắt lại được thì ${N(c)} bị quở.`},
 o:(c,d)=>{const n=ng(d);const tien=bong(c);return [
  {l:'Đích thân dẫn lính truy đuổi',r:[{vo:0.5,tri:0.5},58],y:cc=>'Đuổi tới bìa rừng thì bắt được.'+cong(cc,6)+vung(cc,0,3)+fx(cc,Object.assign({suc:-3},rel(n,-20,'bị bắt lại'))),
   n:cc=>'Hắn thoát vào rừng. Phải dán bảng truy nã.'+cong(cc,-3)+vung(cc,0,-2)+fx(cc,{suc:-3,tam:-3})},
  {l:'Cho người canh nhà vợ con hắn, chờ hắn về',r:[{tri:0.7,eq:0.3},55],y:cc=>'Đêm thứ năm hắn lẻn về thăm con, bị bắt ngay ở cửa.'+cong(cc,5)+vung(cc,0,2)+fx(cc,rel(n,-25,'bị bắt ở nhà')),
   n:cc=>'Hắn không về. Lính canh cả tháng, hàng xóm xì xào.'+cong(cc,-2)+vung(cc,-1,0)+fx(cc,{tam:-2})},
  {l:`Dán bảng truy nã, treo thưởng (${FM(tien)})`,c:()=>coChi(c,tien),f:cc=>'Ba tháng sau có người báo chỗ hắn trốn. Bắt lại được.'+cong(cc,2)+vung(cc,0,1)+fx(cc,Object.assign(chi(cc,tien),rel(n,-15,'bị báo chỗ trốn')))},
  {l:'Phạt lính canh, báo lên là đã đánh chết hắn',f:cc=>'Sổ khép. Nửa năm sau trong vùng có vụ cướp lớn, dấu tay quen.'+cong(cc,-2)+vung(cc,0,-3)+fx(cc,{liem:-3})}]}},{loc:1}),
QV('an',{id:'qtv_an8',t:'Thầy cãi lắm lời',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an8',vai:['quen'],nghe:'thầy cãi có tiếng',g:'nam',age:R(35,60),tier:2,main:'tri',why:'cãi án'});
  return `Vụ tranh ruộng tưởng xong thì ${esc(n.n)}, thầy cãi có tiếng, bênh bên thua bằng một tờ khế mới tìm thấy. Nha lại nói khế có thể giả.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Soi kỹ tờ khế và luật dẫn',r:[{tri:0.8,eq:0.2},62],y:cc=>'Tờ khế giả thật. Thầy cãi bị phạt, án giữ nguyên.'+cong(cc,6)+fx(cc,Object.assign({m:1},rel(n,-15,'bị vạch giả'))),
   n:cc=>'Không soi ra được. Đành xử lại theo tờ khế.'+cong(cc,-1)+fx(cc,rel(n,4,'thắng án'))},
  {l:'Mời cả hai bên đối chất trước làng',f:cc=>'Người làng nhớ ruộng ấy của ai. Thầy cãi rút đơn.'+cong(cc,4)+vung(cc,1,1)+fx(cc,Object.assign({suc:-1},rel(n,-6,'phải rút đơn')))},
  {l:'Mời thầy cãi về làm việc cho nha',r:[{mi:0.5,eq:0.5},55],y:cc=>'Thầy cãi nhận lời. Từ đó đơn từ trong vùng rõ ràng hơn, ít khế giả hơn.'+cong(cc,4)+fx(cc,Object.assign({m:1},rel(n,20,'được mời làm việc'))),
   n:cc=>'Thầy cãi cười khẩy, cho là quan sợ mình. Án vẫn phải xử lại.'+cong(cc,-1)+fx(cc,Object.assign({fame:-2},rel(n,-5,'coi thường quan')))}]}}),
QV('an',{id:'qtv_an9',t:'Ổ bạc trong thành',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an9',vai:['quyen_the'],nghe:'chủ sòng bạc',g:'nam',age:R(35,55),tier:2,why:'mở sòng'});
  return `${esc(n.n)} mở sòng bạc kèm cho vay nặng lãi sau chợ; một người đã treo cổ vì nợ. Sòng có người của nha lại giữ cửa.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Bất ngờ vây sòng',r:[{tri:0.5,vo:0.5},58],y:cc=>'Bắt gọn chủ sòng và cả nha lại giữ cửa. Giấy nợ bị đốt trước chợ.'+cong(cc,7)+vung(cc,4,4)+fx(cc,Object.assign({fame:4},rel(n,-30,'bị bắt'))),
   n:cc=>'Có người báo trước. Tới nơi chỉ thấy nhà không.'+cong(cc,0)+vung(cc,0,-1)+fx(cc,rel(n,-10,'bị vây'))},
  {l:'Trị nha lại giữ cửa trước, cắt tai mắt của sòng',r:[{tri:0.6,eq:0.4},55],y:cc=>'Nha lại bị đuổi, sòng mất người che. Tháng sau sòng tự dẹp.'+cong(cc,5)+vung(cc,2,3)+fx(cc,rel(n,-12,'mất người che')),
   n:cc=>'Nha lại bị đuổi liền chạy sang báo sòng. Sòng dời đi chỗ khác.'+cong(cc,1)+vung(cc,0,-1)+fx(cc,rel(n,-6,'phải dời sòng'))},
  {l:'Cấm cho vay nặng lãi, để sòng',f:cc=>'Sòng vẫn mở, lãi thì bớt. Có người vẫn mất ruộng.'+cong(cc,2)+vung(cc,1,0)+fx(cc,rel(n,-3,'bị cấm cho vay'))},
  {l:'Nhận phần hằng tháng',f:cc=>'Sòng mở cả ngày lẫn đêm.'+cong(cc,-4)+vung(cc,-4,-3)+fx(cc,Object.assign({purse:bong(cc)*2,liem:-6},rel(n,12,'được che')))}]}},{loc:1}),
QV('an',{id:'qtv_an10',t:'Án tồn của người trước',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an10',vai:['quan'],nghe:'quan tiền nhiệm',g:'nam',age:R(45,62),tier:4,why:'để lại án tồn'});
  return `Trong rương có hơn sáu chục án ${esc(n.n)}, người ngồi ghế trước, bỏ dở. Hắn nay làm quan nơi khác, nhắn "án cũ đừng lật".`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Xử hết, ghi rõ án nào bị bỏ dở',f:cc=>'Nửa năm thức khuya. Rương án tồn trống. Người trước thì mất mặt.'+cong(cc,8)+vung(cc,3,1)+fx(cc,Object.assign({suc:-3,tam:-2},rel(n,-15,'bị lật án tồn')))},
  {l:'Xử dần, không nêu tên người trước',f:cc=>'Mỗi tháng xử vài án. Không ai mất lòng.'+cong(cc,4)+vung(cc,1,0)+fx(cc,rel(n,4,'được giữ thể diện'))},
  {l:'Mở ngày nhận đơn công khai, ai còn kêu mới xử',r:[{eq:0.6,tri:0.4},52],y:cc=>'Hai chục người tới kêu. Số còn lại đã tự hòa hoặc bỏ đi. Rương án gọn hẳn.'+cong(cc,5)+vung(cc,3,0)+fx(cc,Object.assign({fame:2},rel(n,-6,'bị nhắc tới'))),
   n:cc=>'Người kêu kéo tới cả trăm, cổng nha chật ních mấy ngày.'+cong(cc,1)+vung(cc,0,-2)+fx(cc,{tam:-2,suc:-1})}]}}),
QV('an',{id:'qtv_an11',t:'Án lớn trình lên bộ Hình',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an11',vai:['quan'],nghe:'đồng liêu bộ Hình',g:'nam',age:R(40,58),tier:5,why:'xét án lớn'});
  return `Án tử từ tỉnh xa trình lên, lời khai ba lần thẩm giống nhau từng chữ. ${esc(n.n)}, đồng liêu, bảo cứ phê y án cho kịp kỳ.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Bác án, đòi thẩm lại',r:[{tri:0.7,eq:0.3},60],y:cc=>'Thẩm lại ra là án oan, quan tỉnh ép cung. Người tù được tha.'+cong(cc,8)+fx(cc,Object.assign({fame:5},rel(n,-6,'bị trái ý'))),
   n:cc=>'Tỉnh gửi lên y nguyên. Mình bị coi là làm khó.'+cong(cc,-1)+fx(cc,rel(n,-6,'bị trái ý'))},
  {l:'Xin đích thân xuống tỉnh ấy hỏi người tù',r:[{eq:0.6,tri:0.4},58],y:cc=>'Người tù kể lại chuyện bị ép cung, chỉ ra vết roi. Án được xử lại.'+cong(cc,7)+fx(cc,Object.assign({fame:4,suc:-4},rel(n,-4,'bị trái ý'))),
   n:cc=>'Người tù sợ, khai y như cũ. Đi một chuyến mất ba tháng.'+cong(cc,0)+fx(cc,{suc:-4,tam:-2})},
  {l:'Phê hoãn tới kỳ sau, ghi chỗ nghi',f:cc=>'Án hoãn một năm. Người tù sống thêm một năm.'+cong(cc,3)+fx(cc,{tam:-1})},
  {l:'Phê y án',f:cc=>'Án xong. Kỳ thu thẩm năm ấy kịp hạn.'+cong(cc,2)+fx(cc,rel(n,4,'cùng phê'))}]}},{loc:0}),
QV('an',{id:'qtv_an12',t:'Kẻ cướp xin hàng',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an12',vai:['doi_thu'],nghe:'đầu đảng xin ra hàng',g:'nam',age:R(30,48),tier:1,main:'vo',why:'xin hàng'});
  return `${esc(n.n)}, đầu đảng cướp trong núi, xin cả toán ra hàng nếu được tha tội chết và cho đất làm ăn. Dân bị cướp đòi xử trảm.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Nhận hàng, cho khai hoang ở chỗ xa',f:cc=>'Toán cướp thành dân khai hoang. Đường núi yên, dân bị cướp thì ấm ức.'+cong(cc,6)+vung(cc,-1,5)+fx(cc,rel(n,20,'được tha'))},
  {l:'Nhận hàng, sung cả toán làm hương dũng giữ đường núi',r:[{eq:0.5,vo:0.5},58],y:cc=>'Kẻ cướp cũ thuộc đường núi hơn ai hết. Mấy toán cướp khác không dám bén mảng.'+cong(cc,6)+vung(cc,0,6)+fx(cc,rel(n,25,'được trọng dụng')),
   n:cc=>'Có quan trong tay, toán ấy lén chặn xe hàng thu lệ.'+cong(cc,-2)+vung(cc,-2,-3)+fx(cc,rel(n,10,'được trọng dụng'))},
  {l:'Nhận hàng, xử riêng kẻ cầm đầu',r:[{eq:0.5,tri:0.5},55],y:cc=>'Toán cướp tan. Đầu đảng bị đày. Dân bị cướp hả lòng.'+cong(cc,5)+vung(cc,3,4)+fx(cc,rel(n,-25,'bị lừa')),
   n:cc=>'Biết tin, cả toán quay về núi, cướp dữ hơn.'+cong(cc,-3)+vung(cc,-1,-4)+fx(cc,rel(n,-30,'bị lừa'))},
  {l:'Không nhận, đem quân đánh',f:cc=>'Đánh ba lần mới tan. Lính chết mấy người.'+cong(cc,2)+vung(cc,0,2)+fx(cc,Object.assign({tam:-2},rel(n,-30,'bị đánh')))}]}},{loc:1}),
/* ---------- học ---------- */
QV('hoc',{id:'qtv_hoc4',t:'Học trò lười, cha giàu',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc4',vai:['mon_sinh'],nghe:'học trò con nhà giàu ham chơi',g:'nam',age:R(14,18),tier:3,why:'học trò lười'});
  return `${esc(n.n)}, học trò con nhà giàu, trốn học đi chọi gà, bắt nạt bạn nghèo. Cha cậu góp tiền nhiều nhất cho nhà học.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Phạt như mọi trò, đánh thước, chép phạt',f:cc=>'Cậu ấm khóc về nhà. Cha cậu tới mắng thầy, nhưng từ đó cậu đi học đều.'+cong(cc,5)+fx(cc,Object.assign({fame:2,tam:-1},rel(n,-4,'bị phạt')))},
  {l:'Gọi riêng ra nói chuyện, giao việc trông lớp',r:[{eq:0.7,mi:0.3},55],y:cc=>'Được giao việc, cậu thấy mình lớn, bớt quấy.'+cong(cc,5)+fx(cc,rel(n,12,'được tin cậy')),
   n:cc=>'Cậu cười khẩy, quấy hơn.'+cong(cc,-1)+fx(cc,rel(n,-2,'bị nhắc'))},
  {l:'Mời cha cậu tới ngồi cuối lớp một buổi',r:[{mi:0.5,eq:0.5},55],y:cc=>'Thấy con trốn học bắt nạt bạn, người cha xấu hổ, về nhà đánh cho một trận. Cậu chừa hẳn.'+cong(cc,4)+fx(cc,rel(n,-6,'bị cha đánh')),
   n:cc=>'Người cha bênh con, mắng thầy dạy kém, đòi rút tiền góp.'+cong(cc,-1)+fx(cc,Object.assign({fame:-2},rel(n,4,'được cha bênh')))}]}}),
QV('hoc',{id:'qtv_hoc5',t:'Bài văn quá hay',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc5',vai:['mon_sinh'],nghe:'học trò nộp bài văn hay lạ',g:'nam',age:R(16,20),tier:1,main:'tri',why:'nghi chép bài'});
  return `Bài văn của ${esc(n.n)} hay vượt sức thường ngày. Có trò tố cậu chép bài của một ông cử trong làng.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Ra đề khác, cho làm ngay tại lớp',r:[{tri:0.6,eq:0.4},50],y:cc=>'Cậu viết bài mới cũng hay. Là tài thật, chỉ lâu nay giấu.'+cong(cc,5)+fx(cc,rel(n,15,'được tin')),
   n:cc=>'Bài mới kém hẳn. Cậu cúi đầu nhận chép.'+cong(cc,3)+fx(cc,rel(n,-5,'bị lộ'))},
  {l:'Tới tận nhà hỏi ông cử trong làng',r:[{eq:0.6,mi:0.4},50],y:cc=>'Ông cử nói chưa từng viết bài ấy, còn khen trò ấy hay chữ. Lời tố là do ghen.'+cong(cc,4)+fx(cc,Object.assign({suc:-1},rel(n,12,'được minh oan'))),
   n:cc=>'Ông cử ậm ừ, không nói có không. Chuyện vẫn mập mờ.'+cong(cc,1)+fx(cc,{suc:-1,tam:-1})},
  {l:'Chấm theo bài, không hỏi',f:cc=>'Bài đứng đầu. Lớp học xì xào mấy tháng.'+cong(cc,1)+fx(cc,rel(n,4,'được chấm cao'))}]}}),
QV('hoc',{id:'qtv_hoc6',t:'Sách cấm trong lớp',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc6',vai:['mon_sinh'],nghe:'học trò giữ sách cấm',g:'nam',age:R(16,22),tier:1,main:'tri',why:'giữ sách cấm'});
  return `Trong rương của ${esc(n.n)}, trò giỏi nhất, có tập văn chép tay chê chính sự. Lộ ra thì cả nhà học bị vạ.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Đốt sách, dặn riêng trò ấy',f:cc=>'Sách thành tro. Trò ấy hiểu ý, nhớ ơn thầy.'+cong(cc,3)+fx(cc,rel(n,15,'được che chở'))},
  {l:'Giảng cho cả lớp biết vì sao văn ấy sai, vì sao đúng',r:[{tri:0.7,eq:0.3},60],y:cc=>'Học trò bàn sôi nổi. Văn bài năm ấy sắc hơn hẳn.'+cong(cc,5)+fx(cc,Object.assign({fame:2},rel(n,10,'được thầy bàn cùng'))),
   n:cc=>'Có trò về kể với cha là quan. Thầy bị gọi lên hỏi.'+cong(cc,-3)+fx(cc,Object.assign({fame:-3},rel(n,4,'được thầy bàn cùng')))},
  {l:'Nộp sách và tên trò lên trên',f:cc=>'Trò ấy bị đuổi học, cả nhà bị tra. Thầy được khen là cẩn thận.'+cong(cc,2)+fx(cc,rel(n,-40,'bị nộp lên'))}]}}),
QV('hoc',{id:'qtv_hoc7',t:'Văn miếu dột',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc7',vai:['quan'],nghe:'quan coi việc xây sửa',g:'nam',age:R(40,58),tier:4,why:'sửa văn miếu'});
  return `Mái Văn miếu dột, bài vị tiên hiền bị mưa. Tiền sửa đã xuống tay ${esc(n.n)} ba tháng mà thợ chưa tới.`},
 o:(c,d)=>{const n=ng(d);const tien=bong(c)*2;return [
  {l:'Viết tờ hỏi thẳng, sao chép gửi lên trên',f:cc=>'Tuần sau thợ tới. Người kia lạnh nhạt hẳn.'+cong(cc,5)+fx(cc,rel(n,-12,'bị hỏi thẳng'))},
  {l:'Gặp riêng nhắc khéo',r:[{eq:0.7,mi:0.3},50],y:cc=>'Người kia cười trừ, cho thợ tới.'+cong(cc,4)+fx(cc,rel(n,2,'được nhắc khéo')),
   n:cc=>'Người kia hứa rồi để đó. Mùa mưa tới.'+cong(cc,0)+fx(cc,{tam:-2})},
  {l:`Bỏ tiền túi thuê thợ lợp ngay (${FM(tien)})`,c:()=>tui(c,tien),f:cc=>'Thợ lợp xong trong năm ngày. Bài vị tiên hiền khô ráo trước mùa mưa.'+cong(cc,3)+fx(cc,{purse:-tien,fame:2})},
  {l:'Rủ học trò tự lợp tạm',f:cc=>'Học trò trèo mái cả tuần. Có một trò ngã gãy chân.'+cong(cc,2)+fx(cc,{tam:-2})}]}}),
QV('hoc',{id:'qtv_hoc8',t:'Trò nghèo xin miễn học phí',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc8',vai:['mon_sinh'],nghe:'trò nghèo có hiếu',g:'nam',age:R(13,17),tier:0,main:'tri',why:'xin miễn học phí'});
  return `${esc(n.n)}, con mẹ góa, ba tháng không nộp học phí nên bị xóa tên. Cậu quỳ ngoài cổng xin học tiếp, hứa làm công trả dần.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:`Lấy tiền túi đóng thay (${FM(bong(c))})`,c:()=>tui(c,bong(c)),f:cc=>{if(n)n.tri=Math.min(120,(n.tri||50)+4);return 'Cậu học tiếp, chăm hơn ai hết.'+cong(cc,4)+fx(cc,Object.assign({purse:-bong(cc),fame:2},rel(n,25,'được đóng học phí')))}},
  {l:'Cho cậu làm công quét lớp thay học phí',f:cc=>'Sáng quét lớp, chiều học. Cậu không phải bỏ học.'+cong(cc,4)+fx(cc,rel(n,15,'được ở lại'))},
  {l:'Viết thư xin nhà giàu trong làng nhận đỡ đầu',r:[{mi:0.6,eq:0.4},50],y:cc=>'Một nhà giàu nhận đỡ đầu, còn hứa gả con gái nếu cậu đỗ.'+cong(cc,4)+fx(cc,Object.assign({fame:1},rel(n,20,'có người đỡ đầu'))),
   n:cc=>'Không nhà nào nhận. Cậu đi làm thuê ở bến.'+cong(cc,-1)+fx(cc,Object.assign({tam:-1},rel(n,-4,'không ai đỡ đầu')))}]}}),
QV('hoc',{id:'qtv_hoc9',t:'Thầy giáo say rượu',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc9',vai:['quen'],nghe:'thầy giáo dưới quyền nghiện rượu',g:'nam',age:R(40,62),tier:1,main:'tri',why:'say rượu bỏ lớp'});
  return `${esc(n.n)}, thầy giáo dưới quyền, học rộng nhưng nghiện rượu, tuần nào cũng bỏ buổi. Phụ huynh xin đổi thầy.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Răn riêng, cho thêm một cơ hội',r:[{eq:0.7,mi:0.3},55],y:cc=>'Thầy bỏ rượu thật. Lớp ấy năm sau đỗ nhiều.'+cong(cc,5)+fx(cc,rel(n,20,'được thêm cơ hội')),
   n:cc=>'Một tháng sau thầy lại say giữa buổi.'+cong(cc,-2)+fx(cc,rel(n,4,'được tha'))},
  {l:'Cho thôi dạy, tìm thầy khác',f:cc=>'Thầy mới dạy kém hơn nhưng không vắng buổi nào.'+cong(cc,3)+fx(cc,rel(n,-20,'bị cho thôi'))},
  {l:'Tự dạy thay những buổi thầy vắng',f:cc=>'Lớp không bị bỏ buổi, quan thì kiệt sức.'+cong(cc,4)+fx(cc,{suc:-3,tam:-2})}]}}),
QV('hoc',{id:'qtv_hoc10',t:'Chọn trò tiến cử',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc10',vai:['mon_sinh'],nghe:'trò giỏi nhà nghèo',g:'nam',age:R(17,22),tier:0,main:'tri',why:'được xét tiến cử'});
  return `Nhà học được cử một người vào Quốc tử giám. ${esc(n.n)} giỏi nhất nhưng nghèo, vụng; trò kia là cháu quan, kém hơn chút mà đường hoàng.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:`Tiến cử ${esc(n?n.n:'trò nghèo')}`,f:cc=>{if(n)n.tier=Math.max(n.tier||0,1);return 'Trò nghèo lên kinh. Vị quan trong tỉnh không vui.'+cong(cc,6)+fx(cc,Object.assign({fame:3},rel(n,30,'được tiến cử')))}},
  {l:'Cho hai trò thi lại một bài, công khai',r:[{tri:0.6,eq:0.4},50],y:cc=>'Trò nghèo thắng rõ. Không ai bắt bẻ được.'+cong(cc,6)+fx(cc,rel(n,20,'thắng thi lại')),
   n:cc=>'Trò nghèo run tay, làm bài kém. Cháu quan đi.'+cong(cc,1)+fx(cc,rel(n,-6,'thua thi lại'))},
  {l:'Tiến cử cháu quan, xin quan ấy nuôi trò nghèo ăn học',r:[{mi:0.5,eq:0.5},55],y:cc=>'Vị quan vui lòng, cho trò nghèo theo học ở tỉnh. Hai trò đều có đường.'+cong(cc,3)+fx(cc,rel(n,10,'được nuôi học')),
   n:cc=>'Vị quan nhận ơn rồi quên lời. Trò nghèo bỏ nhà học.'+cong(cc,0)+fx(cc,rel(n,-20,'bị gạt'))},
  {l:'Tiến cử cháu quan, nhận lễ',f:cc=>'Vị quan trong tỉnh gửi lễ cảm tạ. Trò nghèo bỏ nhà học.'+cong(cc,-2)+fx(cc,Object.assign({purse:bong(cc)*2,liem:-3},rel(n,-25,'bị gạt')))}]}}),
QV('hoc',{id:'qtv_hoc11',t:'Khắc in sách học',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc11',vai:['thuong_nhan'],nghe:'chủ nhà in sách',g:'nam',age:R(38,60),tier:2,why:'in sách học'});
  return `${esc(n.n)}, chủ nhà in, xin độc quyền in sách cho các nhà học trong vùng, hứa in kỹ và biếu thầy một phần lãi.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Đích thân hiệu đính, cho in, không lấy lãi',f:cc=>'Hai tháng ngồi soát chữ. Sách in ra sạch, học trò đọc dễ.'+cong(cc,6)+fx(cc,Object.assign({suc:-2,m:1},rel(n,6,'được in')))},
  {l:'Cho nhiều nhà cùng in, chọn bản tốt nhất',f:cc=>'Các nhà in đua nhau làm kỹ. Giá sách hạ.'+cong(cc,4)+fx(cc,rel(n,-4,'không được độc quyền'))},
  {l:'Cho độc quyền, nhận phần lãi',f:cc=>'Sách in đẹp mà đắt. Học trò nghèo chép tay.'+cong(cc,-1)+fx(cc,Object.assign({purse:bong(cc)*2,liem:-3},rel(n,12,'được độc quyền')))}]}}),
QV('hoc',{id:'qtv_hoc12',t:'Chấm khảo khoa thi',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc12',vai:['quan'],nghe:'đồng khảo trong trường thi',g:'nam',age:R(42,60),tier:5,why:'chấm thi'});
  return `Trong buồng chấm, ${esc(n.n)}, đồng khảo, chỉ một quyển có ký hiệu ở góc: "của người nhà quan lớn, chấm rộng tay".`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Chấm đúng sức bài',f:cc=>'Quyển ấy trượt. Đồng khảo nhìn mình khác hẳn.'+cong(cc,5)+fx(cc,Object.assign({fame:3},rel(n,-12,'không nghe')))},
  {l:'Lén báo chủ khảo về ký hiệu',r:[{eq:0.5,tri:0.5},62],y:cc=>'Chủ khảo cho rọc phách lại cả buồng. Vụ việc bị dẹp êm, nhưng không ai dám ra dấu nữa.'+cong(cc,7)+fx(cc,rel(n,-20,'bị tố')),
   n:cc=>'Chủ khảo là người cùng phe. Mình bị đổi sang buồng khác.'+cong(cc,-2)+fx(cc,rel(n,-25,'bị tố'))},
  {l:'Chấm rộng tay',f:cc=>'Quyển ấy đỗ. Có người sẽ nhớ ơn, có người sẽ nhớ chuyện.'+cong(cc,-2)+fx(cc,Object.assign({liem:-6},rel(n,10,'cùng chấm')))}]}},{rmin:2})
];
});
