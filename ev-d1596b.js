/* Bách Niên Thế Gia · 7.0.0-d.1.5.96 · VIỆC RIÊNG GHẾ QUAN, PHẦN 2: COI DÂN VÀ THUẾ (chủ dự án 7/12, Tin 38: "mỗi ghế 12 nghe còn được").
   Mỗi loại ghế đủ 12 việc: qtv_dan, qtv_dan2 … qtv_dan12; qtv_thue … qtv_thue12. Khuôn và hàm dùng chung ở ev-d1596a.js (window.BN_QVH).
   Đối số thứ ba của QV: loc 1 chỉ ghế địa phương, loc 0 chỉ ghế ở bộ; rmin, rmax theo bậc phẩm của ghế. */
window.EVF.push(G=>{
const {R,fx,esc}=G;const N=c=>esc(c.given);const FM=v=>G.fmtMoney(v);
const {ten,cong,vung,rel,bong,QV,QH,npc,ng,tui,thuy,coChi,chi,cap}=window.BN_QVH();
return [
/* ---------- coi dân ---------- */
QV('dan',{id:'qtv_dan4',t:'Năm đói giáp hạt',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan4',vai:['quyen_the'],nghe:'nhà giàu tích thóc trong vùng',g:'nam',age:R(40,62),tier:3,why:'găm thóc lúc đói'});
  return `Giáp hạt, giá gạo lên gấp ba, dân đào củ chuối mà ăn. Kho của ${esc(n.n)} đầy thóc vẫn đóng cửa chờ giá.`},
 o:(c,d)=>{const n=ng(d);const tien=bong(c)*2;return [
  {l:'Ép nhà giàu bán thóc theo giá thường',r:[{eq:0.5,mi:0.5},58],y:cc=>'Nhà giàu miễn cưỡng mở kho. Giá gạo hạ, qua được tháng giáp hạt.'+cong(cc,6)+vung(cc,6,2)+fx(cc,Object.assign({fame:4},rel(n,-18,'bị ép bán thóc'))),
   n:cc=>'Nhà giàu viện cớ kho hết. Quan không có chứng, đành thôi.'+cong(cc,0)+vung(cc,-2,0)+fx(cc,Object.assign({tam:-3},rel(n,-8,'bị ép')))},
  {l:'Mở nồi cháo trước cổng nha',f:cc=>'Mỗi sáng mấy trăm người xếp hàng. Không ai chết đói, nhưng kho nha cạn.'+cong(cc,4)+vung(cc,5,1)+fx(cc,{tam:-1,suc:-2})},
  {l:'Đổi thóc nhà giàu lấy giấy miễn phu dịch năm sau',r:[{mi:0.5,eq:0.5},52],y:cc=>'Nhà giàu mở kho đổi lấy giấy miễn phu. Dân có thóc, nhưng năm sau phu dịch dồn lên nhà nghèo.'+cong(cc,4)+vung(cc,3,1)+fx(cc,rel(n,6,'được miễn phu')),
   n:cc=>'Nhà giàu chê giấy miễn phu chẳng đáng mấy, kho vẫn đóng.'+cong(cc,0)+vung(cc,-1,0)+fx(cc,{tam:-2})},
  {l:`Bỏ tiền mua thóc phủ bên chở về bán rẻ (${FM(tien)})`,c:()=>coChi(c,tien),f:cc=>'Thuyền thóc về sau mười ngày. Giá gạo sụt, kho nhà giàu phải mở theo.'+cong(cc,4)+vung(cc,5,1)+fx(cc,Object.assign(chi(cc,tien),{fame:3},rel(n,-6,'phải hạ giá')))}]}},{loc:1}),
QV('dan',{id:'qtv_dan5',t:'Lưu dân xin đất',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan5',vai:['quen'],nghe:'người cầm đầu đám lưu dân',g:'nam',age:R(35,55),tier:0,why:'xin đất sống'});
  return `Hơn trăm lưu dân vùng lụt dựng lều ven sông. ${esc(n.n)}, người cầm đầu, xin khai bãi hoang, nhập sổ đinh; dân sở tại thì sợ trộm cắp.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Cho khai bãi hoang, nhập sổ, miễn thuế ba năm',f:cc=>{const sp=cap(cc);return 'Bãi hoang thành ruộng sau hai mùa. Ba năm đầu ngạch thuế vùng hụt một phần.'+cong(cc,4)+vung(cc,3,1)+fx(cc,Object.assign({fame:3},rel(n,20,'được cho đất'),sp?{qh:G.tie.rel(sp,-2,'ngạch thuế hụt')}:{}))}},
  {l:'Chia lưu dân về các làng làm thuê, làng nào nhận thì bớt phu',r:[{eq:0.6,tri:0.4},55],y:cc=>'Các làng nhận người làm mùa. Lưu dân có cơm ăn, làng có thêm tay làm.'+cong(cc,5)+vung(cc,2,2)+fx(cc,rel(n,8,'có việc làm')),
   n:cc=>'Các làng sợ trộm, không làng nào nhận. Lưu dân lang thang khắp vùng.'+cong(cc,0)+vung(cc,-1,-2)+fx(cc,rel(n,-4,'không có chỗ'))},
  {l:'Cấp lương đi đường, khuyên về quê',f:cc=>'Lưu dân nhận lương rồi đi. Làng sở tại yên lòng.'+cong(cc,1)+vung(cc,1,2)+fx(cc,rel(n,-2,'bị khuyên đi'))},
  {l:'Sai lính dỡ lều, đuổi đi',f:cc=>'Lều bị dỡ. Mấy tháng sau trong vùng có thêm một toán trộm.'+cong(cc,-3)+vung(cc,-3,-4)+fx(cc,rel(n,-20,'bị đuổi'))}]}},{loc:1}),
QV('dan',{id:'qtv_dan6',t:'Dịch trâu bò',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan6',vai:['thay_thuoc'],nghe:'thầy chữa trâu bò trong vùng',g:'nam',age:R(40,65),tier:1,why:'chữa dịch trâu'});
  return `Trâu bò chết hàng loạt trước mùa cày. ${esc(n.n)}, người chữa trâu, đòi đốt xác, cách ly xóm dịch; dân thì lén xẻ trâu chết đem bán.`},
 o:(c,d)=>{const n=ng(d);const tien=bong(c)*2;return [
  {l:'Nghe thầy, đốt xác, cấm bán thịt trâu chết',r:[{eq:0.6,tri:0.4},55],y:cc=>'Dịch dừng ở ba xóm. Mùa cày năm ấy kịp.'+cong(cc,6)+vung(cc,3,2)+fx(cc,Object.assign({m:1},rel(n,10,'được nghe lời'))),
   n:cc=>'Lệnh cấm không ai theo. Dịch lan thêm hai xóm nữa rồi mới tắt.'+cong(cc,1)+vung(cc,-2,0)+fx(cc,{tam:-3})},
  {l:'Xin trên cấp trâu giống cho xóm mất trâu',f:cc=>'Trâu giống về chậm. Nửa số ruộng phải cày bằng người kéo.'+cong(cc,2)+vung(cc,2,0)+fx(cc,{tam:-1})},
  {l:`Mua lại trâu chết của dân nửa giá rồi đốt (${FM(tien)})`,c:()=>coChi(c,tien),f:cc=>'Có tiền thì dân chẳng ai lén xẻ thịt nữa. Dịch tắt sau một tháng.'+cong(cc,5)+vung(cc,4,2)+fx(cc,Object.assign(chi(cc,tien),rel(n,8,'được nghe lời')))}]}},{loc:1}),
QV('dan',{id:'qtv_dan7',t:'Tranh chấp phân gia',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan7',vai:['quen'],nghe:'người anh trong vụ chia gia tài',g:'nam',age:R(35,55),tier:2,why:'tranh gia tài'});
  return `Cha chết không chúc thư, ${esc(n.n)}, con trưởng, giữ hết ruộng nhà. Mấy người em lên nha đòi chia, cả họ đánh nhau ngoài đình.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Chia theo luật: trưởng nam phần hương hỏa, còn lại chia đều',f:cc=>'Ai cũng nhận phần theo luật. Họ ấy thôi đánh nhau.'+cong(cc,5)+vung(cc,1,2)+fx(cc,rel(n,-6,'bị chia bớt'))},
  {l:'Mời trưởng họ về hòa giải',r:[{eq:0.7,mi:0.3},50],y:cc=>'Trưởng họ đứng ra, anh em ký giấy thuận. Họ ấy nhớ ơn quan.'+cong(cc,4)+vung(cc,2,2)+fx(cc,Object.assign({fame:2},rel(n,4,'được hòa giải'))),
   n:cc=>'Hòa giải không xong, lại phải xử. Kéo dài nửa năm.'+cong(cc,0)+fx(cc,{tam:-2})},
  {l:'Cho anh em bốc thăm chia ruộng trước đình',f:cc=>'Thăm bốc xong, ai được thửa nào nhận thửa ấy. Người anh mất phần ruộng tốt, ấm ức.'+cong(cc,3)+vung(cc,1,1)+fx(cc,rel(n,-10,'mất ruộng tốt'))}]}},{loc:1}),
QV('dan',{id:'qtv_dan8',t:'Đường cái hỏng',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan8',vai:['thuong_nhan'],nghe:'chủ phường buôn trong vùng',g:'nam',age:R(38,60),tier:2,why:'xin sửa đường'});
  return `Đường cái lở sau mùa mưa, xe hàng sa lầy. ${esc(n.n)}, chủ phường buôn, xin nha bỏ phu sửa, phường góp tiền nếu được giảm lệ bến.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Bắt phu làm ngay lúc nông nhàn',f:cc=>'Đường sửa xong sau hai tháng. Xe hàng qua lại đều, dân thì mất mấy tuần đi phu.'+cong(cc,5)+vung(cc,-2,2)+fx(cc,Object.assign({suc:-2},rel(n,6,'được sửa đường')))},
  {l:'Nhận góp của phường buôn, giảm lệ bến',f:cc=>'Phường buôn góp tiền thuê thợ. Dân không phải đi phu. Kho nha thu ít đi một phần.'+cong(cc,3)+vung(cc,2,1)+fx(cc,rel(n,12,'được giảm lệ'))},
  {l:'Cho tù án nhẹ đi sửa đường, trừ ngày giam',r:[{eq:0.5,tri:0.5},52],y:cc=>'Tù làm đường, mỗi tháng trừ hai tháng giam. Đường xong mà dân không phải đi phu.'+cong(cc,4)+vung(cc,1,1)+fx(cc,rel(n,6,'được sửa đường')),
   n:cc=>'Ba tên tù trốn giữa đường. Đường sửa dở.'+cong(cc,-1)+vung(cc,0,-2)+fx(cc,{tam:-2})}]}},{loc:1}),
QV('dan',{id:'qtv_dan9',t:'Đền dâm từ',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan9',vai:['quen'],nghe:'ông đồng giữ đền',g:'nam',age:R(40,65),tier:1,why:'giữ đền dâm từ'});
  return `${esc(n.n)} làm ông đồng ở ngôi đền mới nổi, nói thần ban thuốc. Mấy đứa trẻ uống "nước thánh" ốm nặng.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Phá đền, bắt ông đồng',r:[{eq:0.5,vo:0.2,tri:0.3},56],y:cc=>'Đền bị dỡ, ông đồng bị đánh đòn đuổi khỏi vùng. Dân trở lại với thầy thuốc.'+cong(cc,6)+vung(cc,-1,3)+fx(cc,rel(n,-30,'bị phá đền')),
   n:cc=>'Dân kéo ra giữ đền. Lính phải lui. Tiếng xấu đồn khắp vùng.'+cong(cc,-1)+vung(cc,-4,-2)+fx(cc,Object.assign({fame:-3},rel(n,-20,'bị đến phá')))},
  {l:'Cấm bán nước thánh, để đền yên',f:cc=>'Đền vẫn khói hương, nhưng không ai dám bán thuốc. Trẻ ốm khỏi dần.'+cong(cc,3)+vung(cc,1,1)+fx(cc,rel(n,-5,'bị cấm bán thuốc'))},
  {l:'Mời thầy thuốc ngồi chữa không lấy tiền ngay cổng đền',r:[{mi:0.5,eq:0.5},52],y:cc=>'Trẻ uống thuốc thầy khỏi trước mắt mọi người. Đền vắng dần.'+cong(cc,4)+vung(cc,3,1)+fx(cc,rel(n,-8,'đền vắng khách')),
   n:cc=>'Dân vẫn tin nước thánh hơn thuốc đắng. Thầy thuốc ngồi không cả tháng.'+cong(cc,0)+fx(cc,{tam:-2})}]}},{loc:1}),
QV('dan',{id:'qtv_dan10',t:'Hộ tịch man trá',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan10',vai:['huong_truong'],nghe:'lý trưởng khai gian sổ hộ',g:'nam',age:R(40,62),tier:1,why:'khai gian hộ tịch'});
  return `Làng của ${esc(n.n)} khai dân ít đi gần một phần ba dù chẳng có dịch, lụt. Người làng nói nhỏ: lý trưởng giấu đinh thu riêng.`},
 o:(c,d)=>{const n=ng(d);const tien=bong(c);return [
  {l:'Về tận làng đếm lại từng nhà',f:cc=>'Đếm ra thiếu hơn tám chục đinh. Lý trưởng bị cách, sổ được làm lại.'+cong(cc,6)+vung(cc,2,1)+fx(cc,Object.assign({suc:-3},rel(n,-25,'bị cách')))},
  {l:'Bắt lý trưởng tự khai bổ sung, tha tội',f:cc=>'Sổ thêm năm chục đinh. Lý trưởng giữ được chức, sợ quan một phép.'+cong(cc,3)+fx(cc,rel(n,4,'được tha'))},
  {l:`Treo thưởng cho ai chỉ ra đinh bị giấu (${FM(tien)})`,c:()=>coChi(c,tien),f:cc=>'Người làng tố nhau, sổ đủ đinh trong một tháng. Làng ấy từ đó nghi kỵ nhau.'+cong(cc,5)+vung(cc,-1,1)+fx(cc,Object.assign(chi(cc,tien),rel(n,-15,'bị dân tố')))}]}},{loc:1}),
QV('dan',{id:'qtv_dan11',t:'Tuần phủ về kinh lý',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan11',vai:['quan'],nghe:'quan trên về kinh lý',g:'nam',age:R(45,62),tier:5,why:'về kinh lý'});
  return `${esc(n.n)}, quan trên, sắp về kinh lý. Nha lại xin bày cờ hoa, dời dân nghèo khỏi đường đi "cho quan trên vui".`},
 o:(c,d)=>{const n=ng(d);const tien=Math.max(bong(c)*2,40000); /* d.1.5.142 (Tin 87) */return [
  {l:'Để nguyên như ngày thường, dẫn đi xem cả chỗ khó',r:[{eq:0.5,tri:0.5},55],y:cc=>'Quan trên thấy tận mắt, khen là thật thà, xin trên cấp thêm tiền sửa đê.'+cong(cc,7)+vung(cc,3,0)+fx(cc,rel(n,10,'được thấy thật')),
   n:cc=>'Quan trên nhăn mặt vì đường lầy chợ bẩn, ghi vào sổ là "trị dân lỏng".'+cong(cc,-2)+fx(cc,rel(n,-6,'không vừa ý'))},
  {l:'Dọn dẹp vừa phải, không đuổi ai',f:cc=>'Quan trên đi một vòng, gật đầu rồi đi.'+cong(cc,3)+fx(cc,rel(n,3,'được đón tiếp'))},
  {l:`Đãi tiệc lớn, xin tiền sửa đê ngay bên mâm (${FM(tien)})`,c:()=>coChi(c,tien),r:[{mi:0.6,eq:0.4},55],y:cc=>'Rượu ngà ngà, quan trên phê luôn tờ xin tiền đê.'+cong(cc,4)+thuy(cc,3)+fx(cc,Object.assign(chi(cc,tien),rel(n,10,'được đãi tiệc'))),
   n:cc=>'Quan trên ăn uống vui vẻ rồi đi, tờ xin để lại trên bàn.'+cong(cc,1)+fx(cc,Object.assign(chi(cc,tien),rel(n,6,'được đãi tiệc')))},
  {l:'Bày đủ cờ hoa, đuổi dân nghèo đi chỗ khác',f:cc=>'Quan trên vui. Dân bị đuổi mất mấy ngày chợ.'+cong(cc,1)+vung(cc,-4,0)+fx(cc,rel(n,8,'được đón rước'))}]}},{loc:1}),
QV('dan',{id:'qtv_dan12',t:'Tờ trình lên bộ',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan12',vai:['quan'],nghe:'đồng liêu muốn đổi tờ trình',g:'nam',age:R(40,58),tier:4,why:'sửa tờ trình'});
  return `Cuối năm phải trình số dân, số ruộng, số án; số thật không đẹp. ${esc(n.n)}, đồng liêu, bảo nơi khác đều tô lên cả.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Trình đúng số thật, xin thêm tiền cứu đói',f:cc=>'Bộ hỏi lại mấy chỗ, nhưng ghi nhận là thật. Năm sau có thêm tiền cứu đói.'+cong(cc,3)+vung(cc,1,0)+fx(cc,Object.assign({fame:2},rel(n,-4,'không nghe')))},
  {l:'Trình đúng số, kèm kế sách ba năm làm cho số đẹp lên',r:[{tri:0.8,eq:0.2},60],y:cc=>'Bộ khen có kế sách, chép gửi các phủ khác xem.'+cong(cc,5)+fx(cc,Object.assign({fame:3,m:1},rel(n,-2,'không cùng tô'))),
   n:cc=>'Kế sách bị chê viển vông, tờ trình bị trả về sửa.'+cong(cc,0)+fx(cc,Object.assign({fame:-1,tam:-2},rel(n,-2,'không cùng tô')))},
  {l:'Tô thật đẹp để được khen',r:[{tri:0.7,eq:0.3},60],y:cc=>'Bộ khen vùng trị dân giỏi. Nha lại thì cười thầm.'+cong(cc,5)+fx(cc,Object.assign({liem:-4},rel(n,6,'cùng tô'))),
   n:cc=>'Khoa đạo dò ra số không khớp, quở trách cả nha.'+cong(cc,-5)+fx(cc,Object.assign({fame:-4,liem:-4},rel(n,-6,'bị liên lụy')))}]}},{rmin:2}),
/* ---------- thuế ---------- */
QV('thue',{id:'qtv_thue4',t:'Thuế muối',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue4',vai:['thuong_nhan'],nghe:'diêm thương lớn',g:'nam',age:R(40,60),tier:4,why:'xin bớt ngạch muối'});
  return `${esc(n.n)}, diêm thương lớn nhất vùng, xin ghi giảm số muối nhập kho vì "mưa". Thật ra muối đã bán lậu sang nơi khác.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Cho người đong lại ruộng muối',r:[{tri:0.6,eq:0.4},58],y:cc=>'Đong ra số thật, diêm thương phải nộp đủ, kèm phạt.'+cong(cc,7)+fx(cc,Object.assign({fame:3},rel(n,-20,'bị đong lại'))),
   n:cc=>'Người đong bị mua chuộc, báo đúng như lời diêm thương.'+cong(cc,0)+fx(cc,{tam:-2})},
  {l:'Cho lính chặn đường muối lậu ra khỏi vùng',r:[{vo:0.4,tri:0.6},58],y:cc=>'Ba đêm sau bắt được thuyền muối lậu, sổ ghi rõ của ai. Diêm thương phải nộp đủ cả phần đã bán.'+cong(cc,7)+vung(cc,0,2)+fx(cc,Object.assign({suc:-2},rel(n,-25,'bị bắt muối lậu'))),
   n:cc=>'Lính chặn cả tháng không thấy thuyền nào. Có người đã báo trước.'+cong(cc,0)+fx(cc,{suc:-2,tam:-2})},
  {l:'Giảm một nửa số xin',f:cc=>'Diêm thương nộp gần đủ. Hai bên cùng giữ thể diện.'+cong(cc,2)+fx(cc,rel(n,4,'được giảm bớt'))},
  {l:'Nhận lễ, ghi giảm như xin',f:cc=>'Sổ muối năm ấy hụt. Lễ vào túi.'+cong(cc,-4)+fx(cc,Object.assign({purse:bong(cc)*3,liem:-7},rel(n,12,'được ghi giảm')))}]}}),
QV('thue',{id:'qtv_thue5',t:'Lúa thuế ẩm mốc',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue5',vai:['quen'],nghe:'thủ kho nhận lúa thuế',g:'nam',age:R(32,55),tier:1,why:'nhận lúa thuế'});
  return `${esc(n.n)}, thủ kho, chê lúa nhà nghèo ẩm, bắt đong bù một phần mười; lúa nhà giàu ướt hơn vẫn nhận.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Đích thân ngồi kho, đong một thước cho mọi nhà',f:cc=>'Mười ngày ngồi kho. Không ai phải đong bù. Thủ kho bị khiển trách.'+cong(cc,6)+vung(cc,4,0)+fx(cc,Object.assign({suc:-3},rel(n,-15,'bị khiển trách')))},
  {l:'Cho phơi lại lúa ngay ở sân kho',f:cc=>'Sân kho thành sân phơi. Thuế thu chậm nửa tháng nhưng đủ.'+cong(cc,2)+vung(cc,2,0)+fx(cc,{tam:-1})},
  {l:'Đổi thủ kho, đặt người khác',f:cc=>'Thủ kho mới đong đều tay. Thủ kho cũ đi rêu rao quan khó tính.'+cong(cc,4)+vung(cc,3,0)+fx(cc,Object.assign({fame:-1},rel(n,-25,'bị cách')))},
  {l:'Cho nhà nghèo nộp bằng tiền theo giá chợ',r:[{tri:0.6,eq:0.4},52],y:cc=>'Nhà nghèo bán lúa ẩm ngoài chợ lấy tiền nộp. Thủ kho hết cớ bắt bù.'+cong(cc,3)+vung(cc,3,0)+fx(cc,rel(n,-6,'hết cớ bắt bù')),
   n:cc=>'Giá chợ tháng ấy hạ, nhà nghèo bán lúa lỗ còn nặng hơn đong bù.'+cong(cc,0)+vung(cc,-2,0)+fx(cc,{tam:-2})}]}},{loc:1}),
QV('thue',{id:'qtv_thue6',t:'Miễn thuế cho vùng lụt',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue6',vai:['quan'],nghe:'quan trên giữ ngạch thuế',g:'nam',age:R(45,62),tier:5,why:'giữ ngạch thuế'});
  return `Ba xã mất trắng vì lụt, dân xin miễn thuế năm nay. Nhưng ${esc(n.n)}, quan trên, dặn ngạch thuế cả tỉnh không được hụt.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Dâng tờ xin miễn cho ba xã',r:[{eq:0.5,tri:0.5},60],y:cc=>'Tờ xin được duyệt. Ba xã giữ được hạt giống cho mùa sau.'+cong(cc,5)+vung(cc,6,1)+fx(cc,Object.assign({fame:4},rel(n,-4,'bị xin miễn'))),
   n:cc=>'Tờ xin bị bác, còn bị quở là không biết lo cho ngạch.'+cong(cc,-2)+vung(cc,1,0)+fx(cc,rel(n,-8,'bị trái ý'))},
  {l:'Hoãn thu tới mùa sau',f:cc=>'Ngạch năm nay hụt, sang năm thu bù. Dân thở được một năm.'+cong(cc,1)+vung(cc,3,0)+fx(cc,rel(n,-3,'ngạch bị hụt'))},
  {l:'Bắt nhà giàu trong ba xã gánh phần của dân lụt',r:[{eq:0.5,mi:0.5},58],y:cc=>'Nhà giàu kêu ca nhưng phải nộp. Ngạch đủ, dân lụt giữ được ruộng.'+cong(cc,4)+vung(cc,5,0)+fx(cc,Object.assign({fame:2},rel(n,4,'ngạch đủ'))),
   n:cc=>'Nhà giàu có người quen trên tỉnh, kêu lên tới quan trên.'+cong(cc,0)+vung(cc,1,0)+fx(cc,rel(n,-6,'bị nhà giàu kêu'))},
  {l:'Thu đủ như lệ',f:cc=>'Ngạch đủ. Ba xã phải bán ruộng nộp thuế.'+cong(cc,3)+vung(cc,-7,-2)+fx(cc,rel(n,6,'giữ ngạch'))}]}},{loc:1}),
QV('thue',{id:'qtv_thue7',t:'Bạc thuế lẫn chì',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue7',vai:['quen'],nghe:'thợ nấu bạc của kho',g:'nam',age:R(35,60),tier:1,why:'nấu bạc thuế'});
  return `Mấy thỏi bạc thuế nặng đủ mà màu xám, có lẫn chì. ${esc(n.n)}, thợ nấu bạc của kho, tái mặt khi bị gọi tới.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Giữ thợ nấu lại, lén theo xem hắn giao bạc cho ai',r:[{tri:0.7,eq:0.3},60],y:cc=>'Theo ba đêm, bắt được thư lại nhận bạc tận tay. Cả đường dây bị giải lên trên.'+cong(cc,8)+fx(cc,Object.assign({fame:4,suc:-2},rel(n,6,'được tha vì chỉ đường'))),
   n:cc=>'Thợ nấu sinh nghi, bỏ trốn khỏi vùng.'+cong(cc,0)+fx(cc,Object.assign({tam:-3},rel(n,-6,'bị theo dõi')))},
  {l:'Tra hình thợ nấu cho khai',r:[{eq:0.6,vo:0.4},55],y:cc=>'Thợ nấu khai ra thư lại chia phần. Bạc được bù.'+cong(cc,5)+fx(cc,Object.assign({liem:-2},rel(n,-20,'bị tra hình'))),
   n:cc=>'Thợ nấu nhận một mình rồi treo cổ trong ngục. Đầu mối đứt.'+cong(cc,1)+fx(cc,{tam:-4,liem:-2})},
  {l:'Đuổi thợ nấu, nấu lại toàn bộ',f:cc=>'Kho mất một tháng nấu lại. Bạc đủ tuổi, nhưng hao.'+cong(cc,3)+fx(cc,rel(n,-20,'bị đuổi'))}]}}),
QV('thue',{id:'qtv_thue8',t:'Thuế đò',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue8',vai:['quyen_the'],nghe:'kẻ thầu bến đò',g:'nam',age:R(35,55),tier:2,why:'thầu bến đò'});
  return `${esc(n.n)} thầu bến đò, thu gấp ba lệ định, ai cãi không cho sang sông. Nay hắn xin thầu tiếp, trả trước một năm.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Thôi cho thầu, nha tự đặt người thu',f:cc=>'Lệ đò về đúng định. Kho nha thu ít hơn, nhưng dân qua lại đông hơn.'+cong(cc,5)+vung(cc,4,1)+fx(cc,rel(n,-20,'mất bến'))},
  {l:'Cho làng ven sông tự chèo đò, nộp lệ về nha',r:[{eq:0.6,mi:0.4},55],y:cc=>'Làng chia lượt chèo đò, lệ nộp đủ. Kẻ thầu mất bến.'+cong(cc,4)+vung(cc,5,1)+fx(cc,rel(n,-20,'mất bến')),
   n:cc=>'Hai xóm tranh lượt chèo, đánh nhau ở bến.'+cong(cc,0)+vung(cc,0,-2)+fx(cc,rel(n,-10,'mất bến'))},
  {l:'Cho thầu tiếp, khắc bia lệ định ở bến',f:cc=>'Bia dựng ở đầu bến. Kẻ thầu thu bớt, nhưng vẫn quá lệ.'+cong(cc,2)+vung(cc,1,0)+fx(cc,rel(n,-4,'bị dựng bia'))},
  {l:'Cho thầu tiếp, nhận tiền trước',f:cc=>'Kho có tiền sớm. Lệ đò năm sau còn cao hơn.'+cong(cc,1)+vung(cc,-4,0)+fx(cc,Object.assign({purse:bong(cc),liem:-3},rel(n,10,'được thầu tiếp')))}]}},{loc:1}),
QV('thue',{id:'qtv_thue9',t:'Sổ thuế Hộ bộ lệch',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue9',vai:['quan'],nghe:'quan tỉnh nộp sổ thuế',g:'nam',age:R(42,60),tier:5,why:'nộp sổ thuế lệch'});
  return `Tỉnh của ${esc(n.n)} báo thu đủ mà bạc về kho thiếu hai phần. Hắn có người quen trong bộ, nhắn rằng "thư lại chép nhầm".`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Tâu lên, xin tra tỉnh ấy',r:[{tri:0.6,eq:0.4},64],y:cc=>'Tra ra quan tỉnh giữ lại bạc cho vay lãi. Bạc được thu về, hắn bị giáng.'+cong(cc,8)+fx(cc,Object.assign({fame:5},rel(n,-30,'bị tâu'))),
   n:cc=>'Người quen trong bộ chặn tờ tâu ở giữa đường. Mình bị coi là gây chuyện.'+cong(cc,-2)+fx(cc,Object.assign({fame:-2},rel(n,-15,'bị tâu')))},
  {l:'Xin đích thân xuống tỉnh ấy soát kho',r:[{tri:0.6,eq:0.4},58],y:cc=>'Soát ra sổ vay lãi giấu trong kho. Tỉnh ấy phải nộp đủ.'+cong(cc,7)+fx(cc,Object.assign({suc:-4},rel(n,-20,'bị soát kho'))),
   n:cc=>'Tới nơi thì kho đã được dọn sạch, sổ sách khớp từng đồng.'+cong(cc,0)+fx(cc,Object.assign({suc:-4,tam:-2},rel(n,-8,'bị soát kho')))},
  {l:'Gửi công văn đòi nộp bù trong năm',f:cc=>'Tỉnh ấy nộp bù dần. Không ai mất mặt.'+cong(cc,3)+fx(cc,rel(n,2,'được nhắc riêng'))},
  {l:'Ghi là chép nhầm',f:cc=>'Sổ khớp. Kho bộ vẫn thiếu.'+cong(cc,-3)+fx(cc,Object.assign({liem:-3},rel(n,10,'được che')))}]}},{loc:0}),
QV('thue',{id:'qtv_thue10',t:'Hàng ngoại khai gian',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue10',vai:['thuong_nhan'],nghe:'chủ thuyền buôn ngoại quốc',g:'nam',age:R(35,55),tier:3,why:'khai gian hàng'});
  return `Thuyền của ${esc(n.n)} khai chở vải, dưới lớp vải là thuốc lá Tây và đồng hồ thuế nặng gấp mười. Hắn cười, đưa ra một túi bạc.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Khám hết thuyền, đánh thuế đúng hàng',f:cc=>'Thuế thu gấp mười lần khai. Thuyền buôn ấy về sau khai thật hơn.'+cong(cc,7)+fx(cc,Object.assign({m:1},rel(n,-15,'bị khám hết')))},
  {l:'Tịch thu thuốc lá Tây, đồng hồ, dâng lên triều',f:cc=>{const sp=cap(cc);return 'Đồ lạ về tới kinh, có người khen là biết việc. Chủ thuyền thề không ghé bến này nữa.'+cong(cc,6)+fx(cc,Object.assign({fame:3},rel(n,-30,'bị tịch thu hàng'),sp?{qh:G.tie.rel(sp,4,'dâng đồ lạ')}:{}))}},
  {l:'Đánh thuế phần đã thấy, không khám thêm',f:cc=>'Thu thêm được một phần. Hai bên đều hiểu ý.'+cong(cc,2)+fx(cc,rel(n,4,'được nương tay'))},
  {l:'Nhận túi bạc',f:cc=>'Thuyền cập bến dỡ hàng trong đêm.'+cong(cc,-4)+fx(cc,Object.assign({purse:bong(cc)*4,liem:-8},rel(n,14,'được thả')))}]}},{rmin:1}),
QV('thue',{id:'qtv_thue11',t:'Ngạch thuế mới',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue11',vai:['quan'],nghe:'quan bộ bàn tăng thuế',g:'nam',age:R(45,62),tier:6,why:'bàn tăng thuế'});
  return `Quốc khố thiếu, triều bàn đặt thêm thuế. ${esc(n.n)} muốn đánh vào thuế đinh; ${N(c)} được hỏi nên thu ở đâu.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Đề nghị đánh vào thuế buôn, thuế muối của nhà giàu',r:[{tri:0.7,eq:0.3},60],y:cc=>'Ý được chọn. Quốc khố có thêm tiền mà dân nghèo không phải gánh.'+cong(cc,6)+fx(cc,Object.assign({fame:4},rel(n,-6,'bị bác ý'))),
   n:cc=>'Các nhà buôn lớn có người trong triều. Ý bị gạt, thuế đinh vẫn tăng.'+cong(cc,0)+fx(cc,rel(n,-4,'bị cãi'))},
  {l:'Đề nghị bớt chi trong cung thay vì thêm thuế',f:cc=>'Lời nói thẳng làm nhiều người khó chịu. Có người ghi nhớ.'+cong(cc,2)+fx(cc,Object.assign({fame:3},rel(n,-10,'bị nói thẳng')))},
  {l:'Đề nghị bán hàm hư cho nhà giàu nạp thóc',f:cc=>'Nhà giàu đua nhau nạp thóc lấy hàm. Quốc khố đủ, sĩ phu thì chê là bán tước.'+cong(cc,4)+fx(cc,Object.assign({fame:-3},rel(n,4,'được gỡ việc khó')))},
  {l:'Theo ý tăng thuế đinh',f:cc=>'Thuế đinh tăng. Năm sau dân trốn đinh nhiều hơn.'+cong(cc,1)+fx(cc,rel(n,8,'được theo'))}]}},{loc:0,rmin:3}),
QV('thue',{id:'qtv_thue12',t:'Thư lại xin tăng lệ phí',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue12',vai:['quen'],nghe:'thư lại lâu năm ở nha thuế',g:'nam',age:R(40,60),tier:1,why:'xin thêm lệ phí'});
  return `${esc(n.n)}, thư lại ba đời ở nha thuế, xin thu thêm "tiền giấy mực" mỗi biên lai, nói lương thư lại không đủ sống.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Không cho thu, xin trên tăng lương thư lại',r:[{eq:0.6,tri:0.4},55],y:cc=>'Trên cấp thêm chút lương. Thư lại bớt kêu, dân không phải nộp thêm.'+cong(cc,5)+vung(cc,2,0)+fx(cc,rel(n,6,'được tăng lương')),
   n:cc=>'Trên không cấp. Thư lại làm chậm, sổ thuế dồn đống.'+cong(cc,-1)+fx(cc,rel(n,-6,'không được gì'))},
  {l:'Bớt số thư lại, dồn lương cho người ở lại',r:[{tri:0.6,eq:0.4},55],y:cc=>'Năm người làm việc của bảy người, lương đủ sống. Không ai thu thêm nữa.'+cong(cc,4)+vung(cc,1,0)+fx(cc,rel(n,8,'được giữ lại')),
   n:cc=>'Hai thư lại bị cho thôi kéo bè, giấu sổ trước khi đi. Sổ thuế rối cả tháng.'+cong(cc,-2)+fx(cc,Object.assign({tam:-2},rel(n,-4,'đồng liêu bị đuổi')))},
  {l:'Cho thu một ít, công khai mức thu',f:cc=>'Mức thu dán ở cổng nha. Không ai thu quá được.'+cong(cc,3)+vung(cc,-1,0)+fx(cc,rel(n,4,'được thu'))}]}})
];
});
