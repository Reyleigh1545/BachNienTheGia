/* Bách Niên Thế Gia · 7.0.0-d.1.5.96 · VIỆC RIÊNG GHẾ QUAN, PHẦN 3: ÁN VÀ HỌC (chủ dự án 7/12, Tin 38). qtv_an4 … qtv_an12, qtv_hoc4 … qtv_hoc12.
   Khuôn ở ev-d1596a.js (window.BN_QVH). */
window.EVF.push(G=>{
const {R,fx,esc}=G;const N=c=>esc(c.given);const FM=v=>G.fmtMoney(v);
const {ten,cong,vung,rel,bong,QV,QH,npc,ng,tui}=window.BN_QVH();
return [
/* ---------- án ---------- */
QV('an',{id:'qtv_an4',t:'Con giết cha',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an4',vai:['quen'],nghe:'người con bị tố giết cha',g:'nam',age:R(20,35),tier:0,why:'bị tố giết cha'});
  return `Một ông lão chết trong nhà, đầu có vết đập. Họ hàng tố ${esc(n.n)}, con trai ông, vì hai cha con hay cãi nhau chuyện ruộng. Tội thập ác, phải xử nặng nhất. ${esc(n.n)} một mực kêu hôm ấy đi chợ huyện.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Đi hỏi chợ huyện, khám lại xác',r:[{tri:0.7,eq:0.3},62],y:cc=>'Người ở chợ nhớ mặt anh ta. Vết thương là do ngã vào cối đá. Họ hàng tố để chiếm ruộng.'+cong(cc,7)+vung(cc,2,1)+fx(cc,Object.assign({fame:5},rel(n,30,'được rửa oan'))),
   n:cc=>'Không ai ở chợ nhớ. Án phải trình lên trên.'+cong(cc,0)+fx(cc,{tam:-3})},
  {l:'Giam lại, trình lên trên xét',f:cc=>'Án tới tay quan trên. Một năm sau mới có hồi âm.'+cong(cc,1)+fx(cc,{tam:-1})},
  {l:'Xử ngay cho dân yên',f:cc=>{if(n)n.oan=(n.oan||0)+1;return 'Án khép. Ruộng nhà ấy về tay họ hàng.'+cong(cc,2)+vung(cc,-2,1)+fx(cc,Object.assign({liem:-2},rel(n,-40,'bị xử oan')))}}]}},{loc:1}),
QV('an',{id:'qtv_an5',t:'Ngục chật',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an5',vai:['quen'],nghe:'cai ngục',g:'nam',age:R(35,55),tier:1,why:'trông ngục'});
  return `Ngục chứa ba chục người nay giam gần tám chục, phần nhiều là án nhỏ chờ xử. Trời nóng, đã có hai người chết. ${esc(n.n)}, cai ngục, xin thêm tiền mở rộng ngục.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Xử gấp các án nhỏ, tha người đủ hạn',f:cc=>'Một tháng xử liền bốn chục án. Ngục vơi một nửa.'+cong(cc,7)+vung(cc,2,0)+fx(cc,{suc:-3,tam:-2,m:1})},
  {l:'Cho người nhà nộp tiền chuộc án nhỏ',f:cc=>'Nhà có tiền chuộc người ra. Ngục vơi, kho thêm bạc, nhà nghèo vẫn nằm đó.'+cong(cc,3)+vung(cc,-1,0)+fx(cc,{tam:-1})},
  {l:'Mặc kệ',f:cc=>'Mùa hè thêm năm người chết trong ngục.'+cong(cc,-3)+vung(cc,-2,0)+fx(cc,rel(n,-3,'phải chịu'))}]}}),
QV('an',{id:'qtv_an6',t:'Con nhà quyền thế đánh người',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an6',vai:['quyen_the'],nghe:'quan lớn có con hư',g:'nam',age:R(45,62),tier:5,why:'xin cho con'});
  return `Con trai ${esc(n.n)} say rượu đánh chết người bán hàng ở chợ. Cả chợ làm chứng. Hôm sau, quản gia nhà ấy tới, nói ông nhà sẽ "nhớ ơn" nếu án ghi là ẩu đả, hai bên cùng lỗi.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Xử đúng luật, bắt đền mạng',r:[{eq:0.4,tri:0.3,mi:0.3},64],y:cc=>'Án xử đúng luật. Cả vùng truyền tên quan không sợ cường quyền.'+cong(cc,8)+vung(cc,5,3)+fx(cc,Object.assign({fame:8},rel(n,-40,'con bị xử'))),
   n:cc=>'Án vừa trình lên đã bị bộ Hình trả về, xử lại là ẩu đả. Mình mang tiếng mà không được gì.'+cong(cc,-1)+vung(cc,1,0)+fx(cc,Object.assign({fame:2},rel(n,-30,'con bị bắt')))},
  {l:'Bắt bồi thường hậu cho nhà nạn nhân, xử nhẹ',f:cc=>'Nhà nạn nhân nhận bạc, không kiện nữa. Dân chợ nói ra nói vào.'+cong(cc,1)+vung(cc,-2,0)+fx(cc,rel(n,8,'được nương tay'))},
  {l:'Ghi là ẩu đả',f:cc=>'Án khép nhẹ. Nhà quyền thế nhớ ơn.'+cong(cc,-3)+vung(cc,-5,-2)+fx(cc,Object.assign({liem:-6},rel(n,20,'được che con')))}]}},{loc:1}),
QV('an',{id:'qtv_an7',t:'Tù vượt ngục',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an7',vai:['doi_thu'],nghe:'tù nhân vượt ngục',g:'nam',age:R(25,40),tier:0,main:'vo',why:'vượt ngục'});
  return `Đêm qua ${esc(n.n)}, tên cướp đang chờ án, phá ngục trốn ra, đâm bị thương một lính canh. Nếu không bắt lại được, ${N(c)} sẽ bị quở vì để tù trốn.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Đích thân dẫn lính truy đuổi',r:[{vo:0.5,tri:0.5},58],y:cc=>'Đuổi tới bìa rừng thì bắt được.'+cong(cc,6)+vung(cc,0,3)+fx(cc,Object.assign({suc:-3},rel(n,-20,'bị bắt lại'))),
   n:cc=>'Hắn thoát vào rừng. Phải dán bảng truy nã.'+cong(cc,-3)+vung(cc,0,-2)+fx(cc,{suc:-3,tam:-3})},
  {l:'Dán bảng truy nã, treo thưởng',f:cc=>'Ba tháng sau có người báo. Bắt lại được, tốn tiền thưởng.'+cong(cc,2)+vung(cc,0,1)+fx(cc,{tam:-1})},
  {l:'Phạt lính canh, báo lên là đã đánh chết hắn',f:cc=>'Sổ khép. Nửa năm sau trong vùng có vụ cướp lớn, dấu tay quen.'+cong(cc,-2)+vung(cc,0,-3)+fx(cc,{liem:-3})}]}},{loc:1}),
QV('an',{id:'qtv_an8',t:'Thầy cãi lắm lời',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an8',vai:['quen'],nghe:'thầy cãi có tiếng',g:'nam',age:R(35,60),tier:2,main:'tri',why:'cãi án'});
  return `Một vụ tranh ruộng tưởng xong thì ${esc(n.n)}, thầy cãi có tiếng, đứng ra bênh bên thua, viện ba điều luật cũ và một tờ khế mới tìm thấy. Nha lại nói nhỏ: tờ khế có thể là giả.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Soi kỹ tờ khế và luật dẫn',r:[{tri:0.8,eq:0.2},62],y:cc=>'Tờ khế giả thật. Thầy cãi bị phạt, án giữ nguyên.'+cong(cc,6)+fx(cc,Object.assign({m:1},rel(n,-15,'bị vạch giả'))),
   n:cc=>'Không soi ra được. Đành xử lại theo tờ khế.'+cong(cc,-1)+fx(cc,rel(n,4,'thắng án'))},
  {l:'Mời cả hai bên đối chất trước làng',f:cc=>'Người làng nhớ ruộng ấy của ai. Thầy cãi rút đơn.'+cong(cc,4)+vung(cc,1,1)+fx(cc,rel(n,-6,'phải rút đơn'))},
  {l:'Xử lại theo thầy cãi cho xong',f:cc=>'Án đổi. Bên được trước nay mất ruộng, kêu lên trên.'+cong(cc,-3)+vung(cc,-2,0)+fx(cc,rel(n,8,'thắng án'))}]}}),
QV('an',{id:'qtv_an9',t:'Ổ bạc trong thành',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an9',vai:['quyen_the'],nghe:'chủ sòng bạc',g:'nam',age:R(35,55),tier:2,why:'mở sòng'});
  return `${esc(n.n)} mở sòng bạc ngay sau chợ, có cả cho vay nặng lãi. Mấy nhà bán ruộng trả nợ sòng, một người treo cổ. Sòng có người của nha lại giữ cửa.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Bất ngờ vây sòng',r:[{tri:0.5,vo:0.5},58],y:cc=>'Bắt gọn chủ sòng và cả nha lại giữ cửa. Giấy nợ bị đốt trước chợ.'+cong(cc,7)+vung(cc,4,4)+fx(cc,Object.assign({fame:4},rel(n,-30,'bị bắt'))),
   n:cc=>'Có người báo trước. Tới nơi chỉ thấy nhà không.'+cong(cc,0)+vung(cc,0,-1)+fx(cc,rel(n,-10,'bị vây'))},
  {l:'Cấm cho vay nặng lãi, để sòng',f:cc=>'Sòng vẫn mở, lãi thì bớt. Có người vẫn mất ruộng.'+cong(cc,2)+vung(cc,1,0)+fx(cc,rel(n,-3,'bị cấm cho vay'))},
  {l:'Nhận phần hằng tháng',f:cc=>'Sòng mở cả ngày lẫn đêm.'+cong(cc,-4)+vung(cc,-4,-3)+fx(cc,Object.assign({purse:bong(cc)*2,liem:-6},rel(n,12,'được che')))}]}},{loc:1}),
QV('an',{id:'qtv_an10',t:'Án tồn của người trước',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an10',vai:['quan'],nghe:'quan tiền nhiệm',g:'nam',age:R(45,62),tier:4,why:'để lại án tồn'});
  return `Nhận việc ít lâu, ${N(c)} thấy trong rương hơn sáu chục án ${esc(n.n)}, người ngồi ghế trước, bỏ dở. Có án đã năm năm. ${esc(n.n)} nay làm quan nơi khác, nhắn: "án cũ đừng lật, mất lòng nhau".`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Xử hết, ghi rõ án nào bị bỏ dở',f:cc=>'Nửa năm thức khuya. Rương án tồn trống. Người trước thì mất mặt.'+cong(cc,8)+vung(cc,3,1)+fx(cc,Object.assign({suc:-3,tam:-2},rel(n,-15,'bị lật án tồn')))},
  {l:'Xử dần, không nêu tên người trước',f:cc=>'Mỗi tháng xử vài án. Không ai mất lòng.'+cong(cc,4)+vung(cc,1,0)+fx(cc,rel(n,4,'được giữ thể diện'))},
  {l:'Để rương đó',f:cc=>'Án tồn thêm án mới. Người kêu oan đứng chật cổng.'+cong(cc,-3)+vung(cc,-3,0)+fx(cc,rel(n,6,'được để yên'))}]}}),
QV('an',{id:'qtv_an11',t:'Án lớn trình lên bộ Hình',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an11',vai:['quan'],nghe:'đồng liêu bộ Hình',g:'nam',age:R(40,58),tier:5,why:'xét án lớn'});
  return `Một án tử từ tỉnh xa trình lên. Lời khai của phạm nhân giống hệt nhau từng chữ ở ba lần thẩm, như có người viết sẵn. ${esc(n.n)}, đồng liêu, nói cứ phê y án cho kịp kỳ thu thẩm.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Bác án, đòi thẩm lại',r:[{tri:0.7,eq:0.3},60],y:cc=>'Thẩm lại ra là án oan, quan tỉnh ép cung. Người tù được tha.'+cong(cc,8)+fx(cc,Object.assign({fame:5},rel(n,-6,'bị trái ý'))),
   n:cc=>'Tỉnh gửi lên y nguyên. Mình bị coi là làm khó.'+cong(cc,-1)+fx(cc,rel(n,-6,'bị trái ý'))},
  {l:'Phê hoãn tới kỳ sau, ghi chỗ nghi',f:cc=>'Án hoãn một năm. Người tù sống thêm một năm.'+cong(cc,3)+fx(cc,{tam:-1})},
  {l:'Phê y án',f:cc=>'Án xong. Kỳ thu thẩm năm ấy kịp hạn.'+cong(cc,2)+fx(cc,rel(n,4,'cùng phê'))}]}},{loc:0}),
QV('an',{id:'qtv_an12',t:'Kẻ cướp xin hàng',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an12',vai:['doi_thu'],nghe:'đầu đảng xin ra hàng',g:'nam',age:R(30,48),tier:1,main:'vo',why:'xin hàng'});
  return `${esc(n.n)}, đầu đảng một toán cướp trong núi, gửi thư xin ra hàng: cả toán ba chục người hạ khí giới nếu được tha tội chết và cho đất làm ăn. Dân bị cướp thì đòi xử trảm.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Nhận hàng, cho khai hoang ở chỗ xa',f:cc=>'Toán cướp thành dân khai hoang. Đường núi yên.'+cong(cc,6)+vung(cc,-1,5)+fx(cc,rel(n,20,'được tha'))},
  {l:'Nhận hàng, xử riêng kẻ cầm đầu',r:[{eq:0.5,tri:0.5},55],y:cc=>'Toán cướp tan. Đầu đảng bị đày. Dân bị cướp hả lòng.'+cong(cc,5)+vung(cc,3,4)+fx(cc,rel(n,-25,'bị lừa')),
   n:cc=>'Biết tin, cả toán quay về núi, cướp dữ hơn.'+cong(cc,-3)+vung(cc,-1,-4)+fx(cc,rel(n,-30,'bị lừa'))},
  {l:'Không nhận, đem quân đánh',f:cc=>'Đánh ba lần mới tan. Lính chết mấy người.'+cong(cc,2)+vung(cc,0,2)+fx(cc,Object.assign({tam:-2},rel(n,-30,'bị đánh')))}]}},{loc:1}),
/* ---------- học ---------- */
QV('hoc',{id:'qtv_hoc4',t:'Học trò lười, cha giàu',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc4',vai:['mon_sinh'],nghe:'học trò con nhà giàu ham chơi',g:'nam',age:R(14,18),tier:3,why:'học trò lười'});
  return `${esc(n.n)}, học trò con nhà giàu, bỏ buổi đi chọi gà, còn bắt nạt bạn nghèo. Cha cậu là người góp nhiều tiền nhất cho nhà học.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Phạt như mọi trò, đánh thước, chép phạt',f:cc=>'Cậu ấm khóc về nhà. Cha cậu tới mắng thầy, nhưng từ đó cậu đi học đều.'+cong(cc,5)+fx(cc,Object.assign({fame:2},rel(n,-4,'bị phạt')))},
  {l:'Gọi riêng ra nói chuyện, giao việc trông lớp',r:[{eq:0.7,mi:0.3},55],y:cc=>'Được giao việc, cậu thấy mình lớn, bớt quấy.'+cong(cc,5)+fx(cc,rel(n,12,'được tin cậy')),
   n:cc=>'Cậu cười khẩy, quấy hơn.'+cong(cc,-1)+fx(cc,rel(n,-2,'bị nhắc'))},
  {l:'Lờ đi',f:cc=>'Học trò nghèo bỏ học dần.'+cong(cc,-3)+fx(cc,{tam:-1})}]}}),
QV('hoc',{id:'qtv_hoc5',t:'Bài văn quá hay',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc5',vai:['mon_sinh'],nghe:'học trò nộp bài văn hay lạ',g:'nam',age:R(16,20),tier:1,main:'tri',why:'nghi chép bài'});
  return `Bài văn của ${esc(n.n)} hay vượt hẳn sức thường ngày, lời lẽ như của người đã đỗ. Có trò tố cậu chép bài của một ông cử trong làng.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Ra đề khác, cho làm ngay tại lớp',r:[{tri:0.6,eq:0.4},50],y:cc=>'Cậu viết bài mới cũng hay. Là tài thật, chỉ lâu nay giấu.'+cong(cc,5)+fx(cc,rel(n,15,'được tin')),
   n:cc=>'Bài mới kém hẳn. Cậu cúi đầu nhận chép.'+cong(cc,3)+fx(cc,rel(n,-5,'bị lộ'))},
  {l:'Tin lời tố, đánh trượt',f:cc=>'Cậu bỏ học. Sau mới biết bài là của cậu.'+cong(cc,-2)+fx(cc,Object.assign({tam:-2},rel(n,-20,'bị nghi oan')))},
  {l:'Chấm theo bài, không hỏi',f:cc=>'Bài đứng đầu. Lớp học xì xào mấy tháng.'+cong(cc,1)+fx(cc,rel(n,4,'được chấm cao'))}]}}),
QV('hoc',{id:'qtv_hoc6',t:'Sách cấm trong lớp',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc6',vai:['mon_sinh'],nghe:'học trò giữ sách cấm',g:'nam',age:R(16,22),tier:1,main:'tri',why:'giữ sách cấm'});
  return `Soát lớp, ${N(c)} thấy trong rương của ${esc(n.n)}, trò giỏi nhất, một tập văn chép tay chê chính sự đương thời. Nếu lộ ra ngoài, cả nhà học bị vạ.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Đốt sách, dặn riêng trò ấy',f:cc=>'Sách thành tro. Trò ấy hiểu ý, nhớ ơn thầy.'+cong(cc,3)+fx(cc,rel(n,15,'được che chở'))},
  {l:'Giảng cho cả lớp biết vì sao văn ấy sai, vì sao đúng',r:[{tri:0.7,eq:0.3},60],y:cc=>'Học trò bàn sôi nổi. Văn bài năm ấy sắc hơn hẳn.'+cong(cc,5)+fx(cc,Object.assign({fame:2},rel(n,10,'được thầy bàn cùng'))),
   n:cc=>'Có trò về kể với cha là quan. Thầy bị gọi lên hỏi.'+cong(cc,-3)+fx(cc,Object.assign({fame:-3},rel(n,4,'được thầy bàn cùng')))},
  {l:'Nộp sách và tên trò lên trên',f:cc=>'Trò ấy bị đuổi học, cả nhà bị tra. Thầy được khen là cẩn thận.'+cong(cc,2)+fx(cc,rel(n,-40,'bị nộp lên'))}]}}),
QV('hoc',{id:'qtv_hoc7',t:'Văn miếu dột',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc7',vai:['quan'],nghe:'quan coi việc xây sửa',g:'nam',age:R(40,58),tier:4,why:'sửa văn miếu'});
  return `Mái Văn miếu dột, bài vị tiên hiền bị mưa. Tiền sửa đã xuống tay ${esc(n.n)}, quan coi xây sửa, ba tháng nay mà thợ chưa thấy tới.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Viết tờ hỏi thẳng, sao chép gửi lên trên',f:cc=>'Tuần sau thợ tới. Người kia lạnh nhạt hẳn.'+cong(cc,5)+fx(cc,rel(n,-12,'bị hỏi thẳng'))},
  {l:'Gặp riêng nhắc khéo',r:[{eq:0.7,mi:0.3},50],y:cc=>'Người kia cười trừ, cho thợ tới.'+cong(cc,4)+fx(cc,rel(n,2,'được nhắc khéo')),
   n:cc=>'Người kia hứa rồi để đó. Mùa mưa tới.'+cong(cc,0)+fx(cc,{tam:-2})},
  {l:'Rủ học trò tự lợp tạm',f:cc=>'Học trò trèo mái cả tuần. Có một trò ngã gãy chân.'+cong(cc,2)+fx(cc,{tam:-2})}]}}),
QV('hoc',{id:'qtv_hoc8',t:'Trò nghèo xin miễn học phí',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc8',vai:['mon_sinh'],nghe:'trò nghèo có hiếu',g:'nam',age:R(13,17),tier:0,main:'tri',why:'xin miễn học phí'});
  return `${esc(n.n)}, nhà chỉ có mẹ góa, đã ba tháng không nộp học phí. Nha lại theo lệ xóa tên. Cậu quỳ ngoài cổng từ sáng, xin được học tiếp, hứa làm công trả dần.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:`Lấy tiền túi đóng thay (${FM(bong(c))})`,c:()=>tui(c,bong(c)),f:cc=>{if(n)n.tri=Math.min(120,(n.tri||50)+4);return 'Cậu học tiếp, chăm hơn ai hết.'+cong(cc,4)+fx(cc,Object.assign({purse:-bong(cc),fame:2},rel(n,25,'được đóng học phí')))}},
  {l:'Cho cậu làm công quét lớp thay học phí',f:cc=>'Sáng quét lớp, chiều học. Cậu không phải bỏ học.'+cong(cc,4)+fx(cc,rel(n,15,'được ở lại'))},
  {l:'Theo lệ xóa tên',f:cc=>'Cậu đi làm thuê ở bến.'+cong(cc,-2)+fx(cc,Object.assign({tam:-1},rel(n,-10,'bị xóa tên')))}]}}),
QV('hoc',{id:'qtv_hoc9',t:'Thầy giáo say rượu',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc9',vai:['quen'],nghe:'thầy giáo dưới quyền nghiện rượu',g:'nam',age:R(40,62),tier:1,main:'tri',why:'say rượu bỏ lớp'});
  return `${esc(n.n)}, thầy giáo dưới quyền ${N(c)}, học rộng nhưng nghiện rượu, tuần nào cũng bỏ hai ba buổi. Phụ huynh làm đơn xin đổi thầy.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Răn riêng, cho thêm một cơ hội',r:[{eq:0.7,mi:0.3},55],y:cc=>'Thầy bỏ rượu thật. Lớp ấy năm sau đỗ nhiều.'+cong(cc,5)+fx(cc,rel(n,20,'được thêm cơ hội')),
   n:cc=>'Một tháng sau thầy lại say giữa buổi.'+cong(cc,-2)+fx(cc,rel(n,4,'được tha'))},
  {l:'Cho thôi dạy, tìm thầy khác',f:cc=>'Thầy mới dạy kém hơn nhưng không vắng buổi nào.'+cong(cc,3)+fx(cc,rel(n,-20,'bị cho thôi'))},
  {l:'Tự dạy thay những buổi thầy vắng',f:cc=>'Lớp không bị bỏ buổi, quan thì kiệt sức.'+cong(cc,4)+fx(cc,{suc:-3,tam:-2})}]}}),
QV('hoc',{id:'qtv_hoc10',t:'Chọn trò tiến cử',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc10',vai:['mon_sinh'],nghe:'trò giỏi nhà nghèo',g:'nam',age:R(17,22),tier:0,main:'tri',why:'được xét tiến cử'});
  return `Năm nay nhà học được tiến cử một người vào Quốc tử giám. ${esc(n.n)} giỏi nhất nhưng nhà nghèo, ăn nói vụng. Trò thứ hai là cháu một vị quan trong tỉnh, giỏi kém hơn chút, cử chỉ đường hoàng.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:`Tiến cử ${esc(n?n.n:'trò nghèo')}`,f:cc=>{if(n)n.tier=Math.max(n.tier||0,1);return 'Trò nghèo lên kinh. Vị quan trong tỉnh không vui.'+cong(cc,6)+fx(cc,Object.assign({fame:3},rel(n,30,'được tiến cử')))}},
  {l:'Cho hai trò thi lại một bài, công khai',r:[{tri:0.6,eq:0.4},50],y:cc=>'Trò nghèo thắng rõ. Không ai bắt bẻ được.'+cong(cc,6)+fx(cc,rel(n,20,'thắng thi lại')),
   n:cc=>'Trò nghèo run tay, làm bài kém. Cháu quan đi.'+cong(cc,1)+fx(cc,rel(n,-6,'thua thi lại'))},
  {l:'Tiến cử cháu quan',f:cc=>'Vị quan trong tỉnh gửi lễ cảm tạ. Trò nghèo bỏ nhà học.'+cong(cc,-2)+fx(cc,Object.assign({purse:bong(cc)*2,liem:-3},rel(n,-25,'bị gạt')))}]}}),
QV('hoc',{id:'qtv_hoc11',t:'Khắc in sách học',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc11',vai:['thuong_nhan'],nghe:'chủ nhà in sách',g:'nam',age:R(38,60),tier:2,why:'in sách học'});
  return `Sách học trong vùng in xấu, sai chữ nhiều. ${esc(n.n)}, chủ nhà in, xin được độc quyền in sách cho các nhà học trong vùng, hứa in kỹ và biếu thầy một phần lãi.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Đích thân hiệu đính, cho in, không lấy lãi',f:cc=>'Hai tháng ngồi soát chữ. Sách in ra sạch, học trò đọc dễ.'+cong(cc,6)+fx(cc,Object.assign({suc:-2,m:1},rel(n,6,'được in')))},
  {l:'Cho nhiều nhà cùng in, chọn bản tốt nhất',f:cc=>'Các nhà in đua nhau làm kỹ. Giá sách hạ.'+cong(cc,4)+fx(cc,rel(n,-4,'không được độc quyền'))},
  {l:'Cho độc quyền, nhận phần lãi',f:cc=>'Sách in đẹp mà đắt. Học trò nghèo chép tay.'+cong(cc,-1)+fx(cc,Object.assign({purse:bong(cc)*2,liem:-3},rel(n,12,'được độc quyền')))}]}}),
QV('hoc',{id:'qtv_hoc12',t:'Chấm khảo khoa thi',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc12',vai:['quan'],nghe:'đồng khảo trong trường thi',g:'nam',age:R(42,60),tier:5,why:'chấm thi'});
  return `${N(c)} được cử làm khảo quan. Trong buồng chấm, ${esc(n.n)}, đồng khảo, chỉ vào một quyển có dấu ký hiệu nhỏ ở góc, nói khẽ: "quyển này của người nhà quan lớn, chấm rộng tay".`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Chấm đúng sức bài',f:cc=>'Quyển ấy trượt. Đồng khảo nhìn mình khác hẳn.'+cong(cc,5)+fx(cc,Object.assign({fame:3},rel(n,-12,'không nghe')))},
  {l:'Lén báo chủ khảo về ký hiệu',r:[{eq:0.5,tri:0.5},62],y:cc=>'Chủ khảo cho rọc phách lại cả buồng. Vụ việc bị dẹp êm, nhưng không ai dám ra dấu nữa.'+cong(cc,7)+fx(cc,rel(n,-20,'bị tố')),
   n:cc=>'Chủ khảo là người cùng phe. Mình bị đổi sang buồng khác.'+cong(cc,-2)+fx(cc,rel(n,-25,'bị tố'))},
  {l:'Chấm rộng tay',f:cc=>'Quyển ấy đỗ. Có người sẽ nhớ ơn, có người sẽ nhớ chuyện.'+cong(cc,-2)+fx(cc,Object.assign({liem:-6},rel(n,10,'cùng chấm')))}]}},{rmin:2})
];
});
