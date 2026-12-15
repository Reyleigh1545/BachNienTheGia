/* Bách Niên Thế Gia · 7.0.0-d.1.5.96 · VIỆC RIÊNG GHẾ QUAN, PHẦN 4: GIÁM SÁT VÀ GIẤY TỜ (chủ dự án 7/12, Tin 38). qtv_giam4 … qtv_giam12, qtv_kinh4 … qtv_kinh12.
   Giấy tờ gồm sổ sách, trạm dịch, đón sứ, thông sự (nhãn ghế sửa ở data-v64.js cùng bản). Khuôn ở ev-d1596a.js (window.BN_QVH). */
window.EVF.push(G=>{
const {R,fx,esc}=G;const N=c=>esc(c.given);const FM=v=>G.fmtMoney(v);
const {ten,cong,vung,rel,bong,QV,QH,npc,ng,tui,coChi,chi}=window.BN_QVH();
const sup=(c,d)=>{const s=c.flags.qtSup&&G.tie.get(c.flags.qtSup);d.sup=s?s.id:null;return s};
return [
/* ---------- giám sát ---------- */
QV('giam',{id:'qtv_giam4',t:'Đi tuần án',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_giam4',vai:['quan'],nghe:'tri huyện bị dân kêu',g:'nam',age:R(35,55),tier:3,why:'bị tuần án dò'});
  return `Mấy chục lá đơn kêu ${esc(n.n)}, tri huyện, bắt phu xây nhà riêng. Tri huyện ra tận đầu huyện đón, bày tiệc linh đình.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Từ chối tiệc, đi thẳng xuống làng hỏi dân',r:[{eq:0.5,tri:0.5},58],y:cc=>{if(n)n.oan=(n.oan||0)+1;return 'Dân kể rõ, có cả sổ phu. Tri huyện bị hặc.'+cong(cc,7)+fx(cc,Object.assign({fame:5,suc:-2},rel(n,-30,'bị hặc')))},
   n:cc=>'Lý trưởng đã được dặn, dân không ai dám nói.'+cong(cc,0)+fx(cc,Object.assign({suc:-2},rel(n,-8,'bị dò')))},
  {l:'Dự tiệc, lén sai người theo hầu xuống công trường đếm phu',r:[{tri:0.7,eq:0.3},55],y:cc=>{if(n)n.oan=(n.oan||0)+1;return 'Người theo hầu đếm được hơn trăm phu làm không công. Tri huyện bị hặc mà không biết ai làm lộ.'+cong(cc,6)+fx(cc,Object.assign({fame:3},rel(n,-15,'bị hặc')))},
   n:cc=>'Người theo hầu bị tay chân tri huyện bắt gặp, đuổi về. Tri huyện biết mình bị dò.'+cong(cc,0)+fx(cc,rel(n,-12,'bị dò'))},
  {l:'Gọi tri huyện ra hỏi thẳng, bắt trả công cho phu',f:cc=>'Tri huyện trả đủ công cho phu, không bị hặc. Dân có tiền, triều không biết chuyện.'+cong(cc,2)+vung(cc,2,0)+fx(cc,rel(n,-4,'phải trả công phu'))},
  {l:'Dự tiệc, nhận lễ, bỏ đơn',f:cc=>'Tri huyện tiễn ra tận bến. Dân vùng ấy thôi làm đơn.'+cong(cc,-4)+fx(cc,Object.assign({purse:bong(cc)*3,liem:-7},rel(n,15,'được bỏ qua')))}]}}),
QV('giam',{id:'qtv_giam5',t:'Sớ can vua',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_giam5',vai:['quan'],nghe:'đồng liêu đài gián',g:'nam',age:R(40,60),tier:4,why:'bàn chuyện can vua'});
  return `Vua sắp xây hành cung tốn bằng thuế ba tỉnh một năm. ${esc(n.n)}, đồng liêu ở đài, rủ ${N(c)} cùng ký sớ can.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Cùng ký sớ can',r:[{tri:0.5,eq:0.3,mi:0.2},62],y:cc=>'Vua đọc sớ, lặng hồi lâu rồi cho xây nhỏ lại. Hai người được khen là trực thần.'+cong(cc,8)+fx(cc,Object.assign({fame:8},rel(n,12,'cùng can'))),
   n:cc=>'Vua giận, phạt bổng cả hai nửa năm.'+cong(cc,1)+fx(cc,Object.assign({fame:4,purse:-bong(cc)*2},rel(n,10,'cùng chịu phạt')))},
  {l:'Viết sớ riêng, lời mềm hơn',f:cc=>'Vua không đáp, cũng không giận.'+cong(cc,3)+fx(cc,Object.assign({fame:2},rel(n,-3,'không ký chung')))},
  {l:'Dâng kế xây nhỏ lại bằng gỗ đá của cung cũ bỏ hoang',r:[{tri:0.8,eq:0.2},60],y:cc=>'Vua thấy kế vừa ý, cho làm theo. Hành cung vẫn có, thuế ba tỉnh giữ được quá nửa.'+cong(cc,6)+fx(cc,Object.assign({fame:3},rel(n,-2,'không cùng ký'))),
   n:cc=>'Bộ Công chê gỗ cũ mục, kế bị gạt. Đồng liêu ký sớ một mình.'+cong(cc,0)+fx(cc,rel(n,-8,'không cùng ký'))},
  {l:'Không ký',f:cc=>'Đồng liêu ký một mình, bị phạt. Người ta nhìn mình khác.'+cong(cc,-3)+fx(cc,Object.assign({fame:-3},rel(n,-15,'bị bỏ một mình')))}]}},{loc:0}),
QV('giam',{id:'qtv_giam6',t:'Kho quân thiếu',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_giam6',vai:['tuong'],nghe:'võ quan coi kho quân',g:'nam',age:R(38,58),tier:4,main:'vo',why:'kho quân thiếu'});
  return `Kho quân sổ ghi ngàn bộ giáp mà chỉ còn sáu trăm, nhiều bộ gỉ mục. ${esc(n.n)}, võ quan coi kho, đặt tay lên chuôi kiếm.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Ghi đúng số, trình lên',r:[{eq:0.4,tri:0.4,vo:0.2},60],y:cc=>'Bộ Binh sai người về tra. Võ quan bị giáng, kho được bù.'+cong(cc,7)+fx(cc,Object.assign({fame:4},rel(n,-35,'bị trình'))),
   n:cc=>'Võ quan có chỗ dựa trong bộ Binh. Tờ trình bị gác, mình bị ghét.'+cong(cc,0)+fx(cc,rel(n,-25,'bị trình'))},
  {l:'Cho ba tháng bù đủ rồi soát lại',f:cc=>'Ba tháng sau kho đủ số. Giáp mới hay cũ thì không rõ.'+cong(cc,3)+fx(cc,rel(n,4,'được cho hạn'))},
  {l:'Niêm phong kho, đếm lại trước mặt cả doanh',r:[{eq:0.5,vo:0.5},58],y:cc=>'Đếm công khai, võ quan không chối được, tự xin trừ bổng bù kho.'+cong(cc,6)+fx(cc,rel(n,-15,'bị đếm kho')),
   n:cc=>'Võ quan cho lính vây kho, không cho đếm. Hai bên giằng co, mình phải lui.'+cong(cc,-1)+fx(cc,Object.assign({tam:-3},rel(n,-20,'bị niêm kho')))},
  {l:'Ghi đủ số',f:cc=>'Sổ đẹp. Năm sau có giặc, quân thiếu giáp.'+cong(cc,-3)+fx(cc,Object.assign({liem:-4},rel(n,10,'được che')))}]}}),
QV('giam',{id:'qtv_giam7',t:'Người tố cáo xin che chở',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_giam7',vai:['quen'],nghe:'thư lại dám tố quan trên',g:'nam',age:R(28,45),tier:1,why:'tố cáo quan trên'});
  return `${esc(n.n)}, thư lại nhỏ, đêm tới nhà mang sổ chi thật của nha mình, xin được che chở nếu ra mặt tố.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Nhận sổ, giấu tên người tố, dâng sớ',r:[{tri:0.6,eq:0.4},58],y:cc=>'Sớ có chứng cứ rõ, quan kia bị tra. Người tố yên ổn.'+cong(cc,8)+fx(cc,Object.assign({fame:4},rel(n,25,'được che chở'))),
   n:cc=>'Quan kia đoán ra người tố. Thư lại bị đuổi việc, mình chỉ giữ được tính mạng cho hắn.'+cong(cc,2)+fx(cc,rel(n,8,'được giữ mạng'))},
  {l:'Nhận sổ, cất đó chờ dịp',f:cc=>'Sổ nằm trong rương. Thư lại thấy không có gì xảy ra, bỏ trốn khỏi vùng.'+cong(cc,0)+fx(cc,rel(n,-10,'bị bỏ mặc'))},
  {l:`Gửi thư lại sang làm ở nha xa cho an thân rồi mới dâng sớ (${FM(bong(c))})`,c:()=>coChi(c,bong(c)),f:cc=>'Thư lại đã yên chỗ mới. Sớ dâng lên có sổ, quan kia bị tra mà không biết ai tố.'+cong(cc,5)+fx(cc,Object.assign(chi(cc,bong(cc)),{fame:2},rel(n,20,'được che chở')))},
  {l:'Đuổi đi, không dính vào',f:cc=>'Thư lại đi. Một tháng sau nghe hắn bị bắt vì "trộm sổ".'+cong(cc,-3)+fx(cc,Object.assign({tam:-2},rel(n,-20,'bị đuổi')))}]}}),
QV('giam',{id:'qtv_giam8',t:'Quan thanh liêm bị vu',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_giam8',vai:['quan'],nghe:'quan thanh liêm bị tố',g:'nam',age:R(40,60),tier:4,why:'bị vu tham'});
  return `Đơn tố ${esc(n.n)}, quan nổi tiếng thanh liêm, nhận năm trăm lạng. Người làm đơn có thù với ông từ một vụ án cũ.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Tra cho ra lẽ cả hai đầu',r:[{tri:0.7,eq:0.3},60],y:cc=>'Tra ra đơn vu. Kẻ làm đơn bị phản tọa, ông quan được giữ tiếng.'+cong(cc,7)+fx(cc,Object.assign({fame:3},rel(n,25,'được minh oan'))),
   n:cc=>'Không ra chứng gì. Ông quan bị điều đi nơi khác cho yên.'+cong(cc,0)+fx(cc,rel(n,-5,'bị điều đi'))},
  {l:'Bác đơn vì người tố có thù',f:cc=>'Đơn bị bác. Ông quan yên, nhưng có người nói mình bênh phe.'+cong(cc,2)+fx(cc,rel(n,10,'được bênh'))},
  {l:'Cho người tố và ông quan đối chất trước công đường',r:[{eq:0.5,mi:0.5},55],y:cc=>'Người tố nói trước sau không khớp, tự lộ là vu. Cả nha được xem tận mắt.'+cong(cc,5)+fx(cc,Object.assign({fame:2},rel(n,15,'được minh oan'))),
   n:cc=>'Người tố khóc kể oan, người xem tin hắn. Ông quan mất tiếng dù chưa có tội.'+cong(cc,0)+fx(cc,rel(n,-12,'bị đem ra đối chất'))},
  {l:'Trình lên đúng như đơn',f:cc=>'Ông quan bị gọi về tra hơn nửa năm. Về sau trắng án mà mất ghế.'+cong(cc,1)+fx(cc,rel(n,-25,'bị trình'))}]}}),
QV('giam',{id:'qtv_giam9',t:'Quan đồng hương nhờ vả',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_giam9',vai:['quan'],nghe:'quan đồng hương',g:'nam',age:R(40,60),tier:4,why:'nhờ bỏ qua'});
  return `${esc(n.n)}, đồng hương đỗ cùng khoa, bị dò ra làm hao tiền đê. Tối ông tới nhà, nhắc chuyện xưa từng chung chiếu lên kinh thi.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Vẫn trình, nhưng xin xét nhẹ vì có công cũ',f:cc=>'Ông bị phạt bổng, giữ chức. Tình bạn thì nguội.'+cong(cc,4)+fx(cc,rel(n,-10,'vẫn bị trình'))},
  {l:'Bắt bù đủ tiền đê, không trình',f:cc=>'Ông bán ruộng bù tiền. Đê được sửa. Hai người không nhắc lại chuyện ấy nữa.'+cong(cc,1)+fx(cc,Object.assign({liem:-1},rel(n,6,'được che')))},
  {l:'Coi như chưa thấy',f:cc=>'Đê vỡ mùa lũ năm sau.'+cong(cc,-4)+fx(cc,Object.assign({liem:-5},rel(n,15,'được che')))}]}}),
QV('giam',{id:'qtv_giam10',t:'Đàn hặc quyền thần',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_giam10',vai:['quyen_the'],nghe:'đại thần quyền thế',g:'nam',age:R(50,68),tier:6,why:'bị dò'});
  return `${N(c)} có chứng ${esc(n.n)}, đại thần đang được vua tin, cho người nhà chiếm đất dân ba huyện. Đàn hặc thắng thì nổi danh, thua thì mất chức.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Dâng sớ hặc',r:[{tri:0.5,eq:0.3,mi:0.2},68],y:cc=>{if(n)n.oan=(n.oan||0)+1;return 'Vua cho tra. Đất được trả, đại thần bị phạt bổng, người nhà bị đày.'+cong(cc,10)+fx(cc,Object.assign({fame:10},rel(n,-40,'bị hặc')))},
   n:cc=>{if(n)n.oan=(n.oan||0)+1;return 'Sớ bị giữ lại. Đại thần biết tên người hặc.'+cong(cc,-3)+fx(cc,Object.assign({fame:3},rel(n,-40,'bị hặc')))}},
  {l:'Chuyển chứng cho người phe đối địch',f:cc=>'Phe kia dâng sớ. Đại thần lung lay, không biết ai đưa chứng.'+cong(cc,2)+fx(cc,{liem:-1})},
  {l:'Đưa chứng cho dân ba huyện lên kinh đánh trống kêu oan',r:[{mi:0.5,eq:0.5},62],y:cc=>'Trống kêu oan vang tới tai vua. Đất được trả, không ai biết ai dắt dân lên.'+cong(cc,4)+fx(cc,{fame:3}),
   n:cc=>'Dân bị chặn ở cửa thành, mấy người cầm đầu bị bắt.'+cong(cc,-2)+fx(cc,{tam:-4})},
  {l:'Cất chứng đi',f:cc=>'Ba huyện vẫn mất đất.'+cong(cc,-3)+fx(cc,{tam:-2})}]}},{loc:0,rmin:3}),
QV('giam',{id:'qtv_giam11',t:'Cấp trên ra lệnh dò người',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_giam11',vai:['quan'],nghe:'quan bị cấp trên muốn hạ',g:'nam',age:R(38,58),tier:4,why:'bị cấp trên nhắm'});const s=sup(c,d);
  return `${s?esc(s.n):'Cấp trên'} giao dò ${esc(n.n)}, dặn "phải tìm ra lỗi". Ai cũng biết người ấy chỉ khác phe, việc làm không sai.`},
 o:(c,d)=>{const n=ng(d);const s=d.sup&&G.tie.get(d.sup);return [
  {l:'Dò đúng việc, báo là không có lỗi',f:cc=>'Tờ báo thẳng thắn. Cấp trên không vui, người kia nghe chuyện thì cảm phục.'+cong(cc,3)+fx(cc,QH(n&&G.tie.rel(n,12,'được báo công bằng'),s&&G.tie.rel(s,-10,'không làm theo ý')))},
  {l:'Báo vài lỗi nhỏ có thật',f:cc=>'Người kia bị khiển trách nhẹ. Cấp trên gật gù.'+cong(cc,2)+fx(cc,QH(n&&G.tie.rel(n,-6,'bị bới lỗi'),s&&G.tie.rel(s,4,'làm theo ý')))},
  {l:'Thêu dệt lỗi lớn',f:cc=>{if(n)n.oan=(n.oan||0)+1;return 'Người kia bị giáng. Cấp trên ghi nhớ công.'+cong(cc,1)+fx(cc,Object.assign({liem:-6},QH(n&&G.tie.rel(n,-35,'bị vu'),s&&G.tie.rel(s,10,'làm đúng ý'))))}}]}}),
QV('giam',{id:'qtv_giam12',t:'Sổ ngự sử bị lộ',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_giam12',vai:['quen'],nghe:'thư lại theo hầu',g:'nam',age:R(25,45),tier:1,why:'làm lộ sổ'});
  return `Sổ người đang bị dò trong rương ${N(c)} bị mở; hôm ấy chỉ có ${esc(n.n)}, thư lại theo hầu, ở đó. Mấy người trong sổ đã kịp lấp dấu.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Gài sổ giả xem tin lọt về đâu',r:[{tri:0.7,eq:0.3},58],y:cc=>'Tin giả lọt tới đúng nhà một quan bị dò. Thư lại khai ra người mua tin.'+cong(cc,7)+fx(cc,rel(n,-25,'bị gài')),
   n:cc=>'Thư lại không cắn câu. Đầu mối đứt.'+cong(cc,0)+fx(cc,{tam:-2})},
  {l:'Đuổi thư lại, đổi khóa rương',f:cc=>'Không còn lọt tin. Mấy vụ đang dò phải làm lại từ đầu.'+cong(cc,2)+fx(cc,rel(n,-20,'bị đuổi'))},
  {l:'Bỏ qua, giữ sổ trong người',f:cc=>'Tin vẫn lọt ra theo đường khác.'+cong(cc,-3)+fx(cc,{tam:-1})}]}}),
/* ---------- giấy tờ, trạm dịch, đón sứ ---------- */
QV('kinh',{id:'qtv_kinh4',t:'Ngựa trạm kiệt sức',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_kinh4',vai:['quen'],nghe:'phu trạm lâu năm',g:'nam',age:R(35,58),tier:0,why:'trông ngựa trạm'});
  return `Công văn khẩn dồn dập, ngựa trạm chết ba con, phu trốn hai người. ${esc(n.n)}, phu trạm lâu năm, xin cho ngựa nghỉ.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:`Thuê ngựa của nhà giàu trong vùng chạy thay (${FM(bong(c))})`,c:()=>coChi(c,bong(c)),f:cc=>'Ngựa thuê chạy tạm. Công văn không chậm ngày nào.'+cong(cc,5)+fx(cc,Object.assign(chi(cc,bong(cc)),rel(n,8,'được nghe')))},
  {l:'Chia lượt chạy, chỉ công văn khẩn mới đi ngay',f:cc=>'Công văn thường chậm vài ngày. Ngựa hồi sức.'+cong(cc,3)+fx(cc,rel(n,6,'được nghe'))},
  {l:'Bắt chạy như thường',f:cc=>'Thêm hai con ngựa chết. Một công văn khẩn chậm ba ngày, bị quở.'+cong(cc,-4)+fx(cc,rel(n,-10,'bị ép'))}]}},{loc:1}),
QV('kinh',{id:'qtv_kinh5',t:'Công văn khẩn đóng nhầm dấu',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_kinh5',vai:['quan'],nghe:'đồng liêu đóng nhầm dấu',g:'nam',age:R(30,52),tier:3,why:'đóng nhầm dấu'});
  return `${esc(n.n)}, đồng liêu, đóng nhầm dấu nha khác vào công văn đã gửi ba ngày; tới nơi sẽ bị trả về. Hắn xin đừng báo.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Phi ngựa đuổi theo đổi công văn',r:[{vo:0.3,tri:0.4,eq:0.3},55],y:cc=>'Đuổi kịp ở trạm thứ tư. Không ai biết chuyện.'+cong(cc,5)+fx(cc,Object.assign({suc:-3},rel(n,15,'được cứu'))),
   n:cc=>'Không kịp. Công văn bị trả về, cả nha bị quở.'+cong(cc,-2)+fx(cc,Object.assign({suc:-3},rel(n,6,'được giúp')))},
  {l:'Báo lên, nhận lỗi chung',f:cc=>'Cả hai cùng bị phạt nhẹ. Công văn gửi lại ngay.'+cong(cc,1)+fx(cc,rel(n,4,'được gánh cùng'))},
  {l:'Báo lên, nêu tên người đóng nhầm',f:cc=>'Đồng liêu bị phạt bổng. Mình được khen cẩn thận.'+cong(cc,3)+fx(cc,rel(n,-15,'bị nêu tên'))}]}}),
QV('kinh',{id:'qtv_kinh6',t:'Sứ thần đòi lễ lớn',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_kinh6',vai:['quan'],nghe:'sứ thần nước láng giềng',g:'nam',age:R(40,60),tier:5,why:'sang sứ'});
  return `Sứ thần ${esc(n.n)} của nước láng giềng đòi đón bằng lễ thân vương, trong khi lệ chỉ ngang Tam phẩm. ${N(c)} lo việc tiếp sứ.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Giữ đúng lệ, viện sách lễ ra giảng',r:[{tri:0.6,mi:0.4},60],y:cc=>'Sứ thần cãi không lại, đành vào theo lệ. Triều khen giữ được thể quốc.'+cong(cc,7)+fx(cc,Object.assign({fame:5},rel(n,-6,'bị bác'))),
   n:cc=>'Sứ thần ngồi lì ở dịch quán nửa tháng. Triều phải nhượng một nửa, mình bị quở.'+cong(cc,-2)+fx(cc,rel(n,-8,'bị làm khó'))},
  {l:'Nhượng nửa lễ, đãi tiệc lớn bù lại',f:cc=>'Sứ thần vui, vào kinh đúng hẹn.'+cong(cc,3)+fx(cc,rel(n,10,'được đãi'))},
  {l:'Nhượng hết',f:cc=>'Sứ thần vào kinh như thân vương. Có quan dâng sớ trách người tiếp sứ.'+cong(cc,-3)+fx(cc,Object.assign({fame:-3},rel(n,15,'được chiều')))}]}},{loc:0}),
QV('kinh',{id:'qtv_kinh7',t:'Khắc ấn giả',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_kinh7',vai:['quen'],nghe:'thợ khắc ấn',g:'nam',age:R(30,55),tier:1,why:'khắc ấn giả'});
  return `Ở ải bắt được giấy thông hành mang dấu nha mà sổ không ghi cấp. Dò ra ${esc(n.n)}, thợ khắc ấn từng sửa ấn cho nha.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Bắt thợ khắc, tra người đặt',r:[{tri:0.6,eq:0.4},58],y:cc=>'Tra ra một đường dây buôn người qua ải. Cả đường dây bị bắt.'+cong(cc,8)+fx(cc,Object.assign({fame:4},rel(n,-30,'bị bắt'))),
   n:cc=>'Thợ khắc chối, nói ấn bị trộm khuôn. Không đủ chứng.'+cong(cc,1)+fx(cc,rel(n,-12,'bị tra'))},
  {l:'Đổi ấn mới, báo các ải',f:cc=>'Ấn cũ hết hiệu lực. Mấy tờ giấy giả bị bắt thêm.'+cong(cc,4)+fx(cc,{tam:-1})},
  {l:'Lặng lẽ cho qua',f:cc=>'Giấy giả vẫn lưu hành. Năm sau có người bị bắt ở ải mang tên nha mình.'+cong(cc,-4)+fx(cc,{liem:-2})}]}}),
QV('kinh',{id:'qtv_kinh8',t:'Dịch sai lời',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_kinh8',vai:['thuong_nhan'],nghe:'thương nhân ngoại quốc',g:'nam',age:R(30,55),tier:3,why:'bị dịch sai'});
  return `${esc(n.n)}, thương nhân ngoại quốc, bị quỵt tiền hàng; thông sự trước dịch sai nên án đã khép. Nay hắn tìm tới ${N(c)}.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Dịch lại cẩn thận, xin mở lại án',r:[{tri:0.6,mi:0.4},55],y:cc=>'Án mở lại, nhà buôn bản xứ phải trả. Thương nhân ngoại quốc kể khắp bến.'+cong(cc,6)+fx(cc,Object.assign({fame:3},rel(n,20,'được giúp'))),
   n:cc=>'Quan xử không muốn lật án cũ. Thương nhân về tay không.'+cong(cc,1)+fx(cc,rel(n,6,'được giúp'))},
  {l:'Khuyên hắn hòa giải lấy nửa tiền',f:cc=>'Nhà buôn bản xứ trả nửa. Hai bên thôi kiện.'+cong(cc,3)+fx(cc,rel(n,4,'được nửa tiền'))},
  {l:'Báo là án đã khép',f:cc=>'Thương nhân bỏ đi, kể với thuyền khác. Năm sau thuyền ngoại tới ít hơn.'+cong(cc,-3)+fx(cc,rel(n,-15,'bị bỏ mặc'))}]}}),
QV('kinh',{id:'qtv_kinh9',t:'Mưa ướt kho sổ',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_kinh9',vai:['quen'],nghe:'thư lại giữ kho sổ',g:'nam',age:R(30,55),tier:1,why:'giữ kho sổ'});
  return `Bão làm sập góc kho sổ, mấy rương địa bạ ngấm nước. ${esc(n.n)}, thư lại giữ kho, xin phơi ngay và chép lại trang nhòe.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Gọi cả nha phơi sổ, chép lại suốt đêm',f:cc=>'Cứu được chín phần sổ. Cả nha mệt lả.'+cong(cc,6)+fx(cc,Object.assign({suc:-3,tam:-1},rel(n,8,'cùng cứu sổ')))},
  {l:`Thuê học trò nghèo chép lại trang nhòe (${FM(bong(c))})`,c:()=>coChi(c,bong(c)),f:cc=>'Mười học trò chép trong một tháng. Sổ đủ, học trò có tiền đong gạo.'+cong(cc,4)+fx(cc,Object.assign(chi(cc,bong(cc)),rel(n,4,'được đỡ việc')))},
  {l:'Gọi lý trưởng các làng mang sổ làng lên đối chiếu',r:[{eq:0.6,tri:0.4},55],y:cc=>'Sổ làng khớp sổ nha, chép lại đủ. Còn lộ ra mấy thửa ruộng bị khai thiếu.'+cong(cc,5)+vung(cc,0,1)+fx(cc,rel(n,4,'được đỡ việc')),
   n:cc=>'Sổ làng mỗi nơi ghi một kiểu, đối chiếu không xong. Mấy làng nhân dịp sửa mốc ruộng.'+cong(cc,0)+vung(cc,-1,-1)+fx(cc,{tam:-2})},
  {l:'Báo lên là sổ mất do thiên tai',f:cc=>'Sổ mất được miễn trách. Nhà nào có ruộng không giấy tờ thì khốn.'+cong(cc,-2)+vung(cc,-2,-1)+fx(cc,{liem:-2})}]}},{loc:1}),
QV('kinh',{id:'qtv_kinh10',t:'Soạn chiếu',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_kinh10',vai:['quan'],nghe:'đại thần giao soạn chiếu',g:'nam',age:R(48,66),tier:6,why:'giao soạn chiếu'});
  return `${esc(n.n)}, đại thần, giao ${N(c)} soạn chiếu ân xá, dặn khéo đổi điều khoản để mấy người phe đối địch không được xá.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Soạn đúng lệ, không đổi điều khoản',f:cc=>'Chiếu ban ra công bằng. Đại thần lạnh nhạt hẳn.'+cong(cc,4)+fx(cc,Object.assign({fame:3},rel(n,-15,'không làm theo')))},
  {l:'Soạn hai bản, trình cả hai lên để trên chọn',r:[{tri:0.6,eq:0.4},58],y:cc=>'Vua chọn bản đúng lệ, khen người soạn chu đáo. Đại thần không bắt bẻ được.'+cong(cc,6)+fx(cc,rel(n,-6,'bị lách')),
   n:cc=>'Đại thần giữ lại bản đúng lệ, trình bản kia. Còn nhắc mình "đừng khôn quá".'+cong(cc,0)+fx(cc,rel(n,-10,'bị lách'))},
  {l:'Soạn theo ý đại thần',f:cc=>'Mấy người phe kia không được xá. Đại thần nhớ công.'+cong(cc,2)+fx(cc,Object.assign({liem:-5},rel(n,12,'được chiều ý')))}]}},{loc:0,rmin:3}),
QV('kinh',{id:'qtv_kinh11',t:'Sổ lương chậm',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_kinh11',vai:['tuong'],nghe:'võ quan đòi lương quân',g:'nam',age:R(38,58),tier:4,main:'vo',why:'đòi lương'});
  return `Lương quân chậm hai tháng vì thiếu chữ ký của bộ. ${esc(n.n)}, võ quan đóng gần đó, kéo lính tới cổng nha đòi.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Tạm ứng lương từ kho nha, chờ bộ ký sau',f:cc=>'Lính có lương. Kho nha hụt, bị bộ hỏi.'+cong(cc,3)+vung(cc,0,2)+fx(cc,rel(n,12,'được ứng lương'))},
  {l:'Phi thư lên bộ xin ký gấp',r:[{eq:0.6,tri:0.4},55],y:cc=>'Bộ ký trong mười ngày. Lương về đủ.'+cong(cc,5)+fx(cc,rel(n,6,'được lo')),
   n:cc=>'Thư đi chậm. Lính làm loạn một đêm ở chợ.'+cong(cc,-2)+vung(cc,0,-3)+fx(cc,rel(n,-4,'phải chờ'))},
  {l:'Đóng cổng, bảo đúng luật phải chờ',f:cc=>'Lính la ó ba ngày. Võ quan ghi thù.'+cong(cc,-1)+vung(cc,0,-2)+fx(cc,rel(n,-15,'bị đóng cổng'))}]}},{loc:1}),
QV('kinh',{id:'qtv_kinh12',t:'Thư lại xin con vào làm',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_kinh12',vai:['quen'],nghe:'thư lại già sắp nghỉ',g:'nam',age:R(55,68),tier:1,why:'xin cho con nối việc'});
  return `${esc(n.n)}, thư lại già sắp nghỉ, xin cho con trai chữ xấu, tính ẩu nối việc. Cùng lúc có học trò nghèo chữ đẹp xin vào.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Nhận học trò chữ đẹp, nói thật với thư lại già',f:cc=>'Sổ sách nha gọn gàng hẳn. Thư lại già buồn ra về.'+cong(cc,5)+fx(cc,rel(n,-10,'con không được nhận'))},
  {l:'Nhận cả hai, con thư lại làm việc chạy giấy',f:cc=>'Hai người cùng vào. Tốn thêm một suất công.'+cong(cc,3)+fx(cc,rel(n,10,'con được nhận'))},
  {l:'Nhận con thư lại cho trọn tình',f:cc=>'Thư lại già cảm tạ. Sổ sách năm ấy lắm chỗ sai.'+cong(cc,-2)+fx(cc,rel(n,15,'con được nhận'))}]}})
];
});
