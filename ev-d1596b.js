/* Bách Niên Thế Gia · 7.0.0-d.1.5.96 · VIỆC RIÊNG GHẾ QUAN, PHẦN 2: COI DÂN VÀ THUẾ (chủ dự án 7/12, Tin 38: "mỗi ghế 12 nghe còn được").
   Mỗi loại ghế đủ 12 việc: qtv_dan, qtv_dan2 … qtv_dan12; qtv_thue … qtv_thue12. Khuôn và hàm dùng chung ở ev-d1596a.js (window.BN_QVH).
   Đối số thứ ba của QV: loc 1 chỉ ghế địa phương, loc 0 chỉ ghế ở bộ; rmin, rmax theo bậc phẩm của ghế. */
window.EVF.push(G=>{
const {R,fx,esc}=G;const N=c=>esc(c.given);const FM=v=>G.fmtMoney(v);
const {ten,cong,vung,rel,bong,QV,QH,npc,ng,tui}=window.BN_QVH();
return [
/* ---------- coi dân ---------- */
QV('dan',{id:'qtv_dan4',t:'Năm đói giáp hạt',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan4',vai:['quyen_the'],nghe:'nhà giàu tích thóc trong vùng',g:'nam',age:R(40,62),tier:3,why:'găm thóc lúc đói'});
  return `Tháng ba giáp hạt, giá gạo trong vùng ${ten(c)} lên gấp ba. Dân đào củ chuối mà ăn. Kho của ${esc(n.n)} đầy thóc nhưng đóng cửa, chờ giá lên nữa mới bán.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Ép nhà giàu bán thóc theo giá thường',r:[{eq:0.5,mi:0.5},58],y:cc=>'Nhà giàu miễn cưỡng mở kho. Giá gạo hạ, qua được tháng giáp hạt.'+cong(cc,6)+vung(cc,6,2)+fx(cc,Object.assign({fame:4},rel(n,-18,'bị ép bán thóc'))),
   n:cc=>'Nhà giàu viện cớ kho hết. Quan không có chứng, đành thôi.'+cong(cc,0)+vung(cc,-2,0)+fx(cc,Object.assign({tam:-3},rel(n,-8,'bị ép')))},
  {l:'Mở nồi cháo trước cổng nha',f:cc=>'Mỗi sáng mấy trăm người xếp hàng. Không ai chết đói, nhưng kho nha cạn.'+cong(cc,4)+vung(cc,5,1)+fx(cc,{tam:-1,suc:-1})},
  {l:'Để chợ tự lo',f:cc=>'Tháng ấy có người chết đói ở xóm ven đê. Dân bỏ làng đi nơi khác.'+cong(cc,-4)+vung(cc,-6,-3)+fx(cc,rel(n,4,'được để yên'))}]}},{loc:1}),
QV('dan',{id:'qtv_dan5',t:'Lưu dân xin đất',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan5',vai:['quen'],nghe:'người cầm đầu đám lưu dân',g:'nam',age:R(35,55),tier:0,why:'xin đất sống'});
  return `Hơn trăm người từ vùng lụt dắt díu nhau tới, dựng lều ven bãi sông. ${esc(n.n)}, người cầm đầu, quỳ trước nha ${ten(c)} xin cho khai bãi hoang, nhập sổ đinh. Người làng sở tại thì sợ lưu dân trộm cắp.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Cho khai bãi hoang, nhập sổ, miễn thuế ba năm',f:cc=>'Bãi hoang thành ruộng sau hai mùa. Sổ đinh thêm hơn trăm người.'+cong(cc,6)+vung(cc,3,1)+fx(cc,Object.assign({fame:3},rel(n,20,'được cho đất')))},
  {l:'Cấp lương đi đường, khuyên về quê',f:cc=>'Lưu dân nhận lương rồi đi. Làng sở tại yên lòng.'+cong(cc,1)+vung(cc,1,2)+fx(cc,rel(n,-2,'bị khuyên đi'))},
  {l:'Sai lính đuổi đi',f:cc=>'Lều bị dỡ. Mấy tháng sau trong vùng có thêm một toán trộm.'+cong(cc,-3)+vung(cc,-3,-4)+fx(cc,rel(n,-20,'bị đuổi'))}]}},{loc:1}),
QV('dan',{id:'qtv_dan6',t:'Dịch trâu bò',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan6',vai:['thay_thuoc'],nghe:'thầy thuốc thú y trong vùng',g:'nam',age:R(40,65),tier:1,why:'chữa dịch trâu'});
  return `Trâu bò trong vùng chết hàng loạt, sắp tới mùa cày. ${esc(n.n)}, người chữa trâu có tiếng, nói phải đốt xác, cách ly cả xóm có dịch; dân thì tiếc thịt, lén xẻ trâu chết đem bán.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Nghe thầy, đốt xác, cấm bán thịt trâu chết',r:[{eq:0.6,tri:0.4},55],y:cc=>'Dịch dừng ở ba xóm. Mùa cày năm ấy kịp.'+cong(cc,6)+vung(cc,3,2)+fx(cc,Object.assign({m:1},rel(n,10,'được nghe lời'))),
   n:cc=>'Lệnh cấm không ai theo. Dịch lan thêm hai xóm nữa rồi mới tắt.'+cong(cc,1)+vung(cc,-2,0)+fx(cc,{tam:-3})},
  {l:'Xin trên cấp trâu giống cho xóm mất trâu',f:cc=>'Trâu giống về chậm. Nửa số ruộng phải cày bằng người kéo.'+cong(cc,2)+vung(cc,2,0)+fx(cc,{tam:-1})},
  {l:'Để dân tự lo',f:cc=>'Dịch lan khắp vùng. Năm ấy lúa ít.'+cong(cc,-3)+vung(cc,-4,-1)+fx(cc,rel(n,-5,'không được nghe'))}]}},{loc:1}),
QV('dan',{id:'qtv_dan7',t:'Tranh chấp phân gia',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan7',vai:['quen'],nghe:'người anh trong vụ chia gia tài',g:'nam',age:R(35,55),tier:2,why:'tranh gia tài'});
  return `Cha chết không để lại chúc thư. ${esc(n.n)}, con trưởng, giữ cả ruộng lẫn nhà; mấy người em kéo nhau lên nha ${ten(c)} đòi chia. Cả họ chia hai phe, đánh nhau ngoài đình.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Chia theo luật: trưởng nam phần hương hỏa, còn lại chia đều',f:cc=>'Ai cũng nhận phần theo luật. Họ ấy thôi đánh nhau.'+cong(cc,5)+vung(cc,1,2)+fx(cc,rel(n,-6,'bị chia bớt'))},
  {l:'Mời trưởng họ về hòa giải',r:[{eq:0.7,mi:0.3},50],y:cc=>'Trưởng họ đứng ra, anh em ký giấy thuận. Họ ấy nhớ ơn quan.'+cong(cc,4)+vung(cc,2,2)+fx(cc,Object.assign({fame:2},rel(n,4,'được hòa giải'))),
   n:cc=>'Hòa giải không xong, lại phải xử. Kéo dài nửa năm.'+cong(cc,0)+fx(cc,{tam:-2})},
  {l:'Nhận lễ của người anh, xử cho anh giữ cả',f:cc=>'Mấy người em mất phần, kéo nhau đi nơi khác. Người anh thì mang ơn.'+cong(cc,-3)+vung(cc,-2,0)+fx(cc,Object.assign({purse:bong(cc)*2,liem:-5},rel(n,12,'được xử thắng')))}]}},{loc:1}),
QV('dan',{id:'qtv_dan8',t:'Đường cái hỏng',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan8',vai:['thuong_nhan'],nghe:'chủ phường buôn trong vùng',g:'nam',age:R(38,60),tier:2,why:'xin sửa đường'});
  return `Đường cái qua vùng ${ten(c)} lở mấy quãng sau mùa mưa, xe hàng sa lầy. ${esc(n.n)}, chủ phường buôn, xin nha bỏ phu sửa; phường sẵn lòng góp một phần nếu được giảm lệ thu ở bến.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Bắt phu làm ngay lúc nông nhàn',f:cc=>'Đường sửa xong sau hai tháng. Xe hàng qua lại đều.'+cong(cc,5)+vung(cc,-1,2)+fx(cc,Object.assign({suc:-2},rel(n,6,'được sửa đường')))},
  {l:'Nhận góp của phường buôn, giảm lệ bến',f:cc=>'Phường buôn góp tiền thuê thợ. Dân không phải đi phu. Kho nha thu ít đi một phần.'+cong(cc,3)+vung(cc,2,1)+fx(cc,rel(n,12,'được giảm lệ'))},
  {l:'Hoãn tới năm sau',f:cc=>'Xe hàng vòng đường khác. Chợ trong vùng thưa người.'+cong(cc,-3)+vung(cc,-1,0)+fx(cc,rel(n,-6,'không được nghe'))}]}},{loc:1}),
QV('dan',{id:'qtv_dan9',t:'Đền dâm từ',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan9',vai:['quen'],nghe:'ông đồng giữ đền',g:'nam',age:R(40,65),tier:1,why:'giữ đền dâm từ'});
  return `Ngoài bãi có ngôi đền mới nổi, ${esc(n.n)} làm ông đồng, nói thần ban thuốc. Dân bỏ thầy thuốc, đem tiền cúng; mấy đứa trẻ uống "nước thánh" ốm nặng.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Phá đền, bắt ông đồng',r:[{eq:0.5,vo:0.2,tri:0.3},56],y:cc=>'Đền bị dỡ, ông đồng bị đánh đòn đuổi khỏi vùng. Dân trở lại với thầy thuốc.'+cong(cc,6)+vung(cc,-1,3)+fx(cc,rel(n,-30,'bị phá đền')),
   n:cc=>'Dân kéo ra giữ đền. Lính phải lui. Tiếng xấu đồn khắp vùng.'+cong(cc,-1)+vung(cc,-4,-2)+fx(cc,Object.assign({fame:-3},rel(n,-20,'bị đến phá')))},
  {l:'Cấm bán nước thánh, để đền yên',f:cc=>'Đền vẫn khói hương, nhưng không ai dám bán thuốc. Trẻ ốm khỏi dần.'+cong(cc,3)+vung(cc,1,1)+fx(cc,rel(n,-5,'bị cấm bán thuốc'))},
  {l:'Mặc kệ, việc thần thánh không đụng tới',f:cc=>'Thêm hai đứa trẻ chết. Đền đông khách hơn.'+cong(cc,-3)+vung(cc,-2,-1)+fx(cc,{tam:-2})}]}},{loc:1}),
QV('dan',{id:'qtv_dan10',t:'Hộ tịch man trá',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan10',vai:['huong_truong'],nghe:'lý trưởng khai gian sổ hộ',g:'nam',age:R(40,62),tier:1,why:'khai gian hộ tịch'});
  return `Đối sổ hộ tịch, ${N(c)} thấy làng của ${esc(n.n)} khai dân ít đi gần một phần ba so với mười năm trước, dù làng chẳng có dịch hay lụt. Người trong làng nói nhỏ: lý trưởng giấu đinh để thu riêng.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Về tận làng đếm lại từng nhà',f:cc=>'Đếm ra thiếu hơn tám chục đinh. Lý trưởng bị cách, sổ được làm lại.'+cong(cc,6)+vung(cc,2,1)+fx(cc,Object.assign({suc:-2},rel(n,-25,'bị cách')))},
  {l:'Bắt lý trưởng tự khai bổ sung, tha tội',f:cc=>'Sổ thêm năm chục đinh. Lý trưởng giữ được chức, sợ quan một phép.'+cong(cc,3)+fx(cc,rel(n,4,'được tha'))},
  {l:'Lấy phần, để sổ như cũ',f:cc=>'Mỗi năm lý trưởng gửi lên một gói. Sổ hộ vẫn thiếu.'+cong(cc,-3)+fx(cc,Object.assign({purse:bong(cc)*2,liem:-5},rel(n,10,'được che')))}]}},{loc:1}),
QV('dan',{id:'qtv_dan11',t:'Tuần phủ về kinh lý',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan11',vai:['quan'],nghe:'quan trên về kinh lý',g:'nam',age:R(45,62),tier:5,why:'về kinh lý'});
  return `${esc(n.n)}, quan trên, sắp về kinh lý vùng ${ten(c)}. Nha lại xin bày cờ hoa, dời dân nghèo khỏi đường đi, bắt chợ dọn sạch, "cho quan trên vui".`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Để nguyên như ngày thường, dẫn đi xem cả chỗ khó',r:[{eq:0.5,tri:0.5},55],y:cc=>'Quan trên thấy tận mắt, khen là thật thà, xin trên cấp thêm tiền sửa đê.'+cong(cc,7)+vung(cc,3,0)+fx(cc,rel(n,10,'được thấy thật')),
   n:cc=>'Quan trên nhăn mặt vì đường lầy chợ bẩn, ghi vào sổ là "trị dân lỏng".'+cong(cc,-2)+fx(cc,rel(n,-6,'không vừa ý'))},
  {l:'Dọn dẹp vừa phải, không đuổi ai',f:cc=>'Quan trên đi một vòng, gật đầu rồi đi.'+cong(cc,3)+fx(cc,rel(n,3,'được đón tiếp'))},
  {l:'Bày đủ cờ hoa, đuổi dân nghèo đi chỗ khác',f:cc=>'Quan trên vui. Dân bị đuổi mất mấy ngày chợ.'+cong(cc,1)+vung(cc,-4,0)+fx(cc,rel(n,8,'được đón rước'))}]}},{loc:1}),
QV('dan',{id:'qtv_dan12',t:'Tờ trình lên bộ',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan12',vai:['quan'],nghe:'đồng liêu muốn đổi tờ trình',g:'nam',age:R(40,58),tier:4,why:'sửa tờ trình'});
  return `Cuối năm phải trình lên bộ số dân, số ruộng, số án đã xử. Số thật năm nay không đẹp. ${esc(n.n)}, đồng liêu cùng nha, bảo nơi khác đều tô lên cả, nhà mình trình thật thì thành kém nhất.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Trình đúng số thật, kèm lời giải vì sao',f:cc=>'Bộ hỏi lại mấy chỗ, nhưng ghi nhận là thật. Năm sau có thêm tiền cứu đói.'+cong(cc,3)+vung(cc,1,0)+fx(cc,Object.assign({fame:2},rel(n,-4,'không nghe')))},
  {l:'Tô nhẹ cho bằng nơi khác',f:cc=>'Tờ trình qua trót lọt. Không ai hỏi gì.'+cong(cc,2)+fx(cc,Object.assign({liem:-2},rel(n,4,'nghe lời')))},
  {l:'Tô thật đẹp để được khen',r:[{tri:0.7,eq:0.3},60],y:cc=>'Bộ khen vùng trị dân giỏi. Nha lại thì cười thầm.'+cong(cc,5)+fx(cc,Object.assign({liem:-4},rel(n,6,'cùng tô'))),
   n:cc=>'Khoa đạo dò ra số không khớp, quở trách cả nha.'+cong(cc,-5)+fx(cc,Object.assign({fame:-4,liem:-4},rel(n,-6,'bị liên lụy')))}]}},{rmin:2}),
/* ---------- thuế ---------- */
QV('thue',{id:'qtv_thue4',t:'Thuế muối',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue4',vai:['thuong_nhan'],nghe:'diêm thương lớn',g:'nam',age:R(40,60),tier:4,why:'xin bớt ngạch muối'});
  return `${esc(n.n)}, diêm thương lớn nhất vùng, xin ${N(c)} ghi giảm số muối nhập kho năm nay, nói ruộng muối bị mưa. Người dò bảo ruộng muối nhà ấy vẫn làm đủ, chỉ là muối đã bán lậu sang nơi khác.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Cho người đong lại ruộng muối',r:[{tri:0.6,eq:0.4},58],y:cc=>'Đong ra số thật, diêm thương phải nộp đủ, kèm phạt.'+cong(cc,7)+fx(cc,Object.assign({fame:3},rel(n,-20,'bị đong lại'))),
   n:cc=>'Người đong bị mua chuộc, báo đúng như lời diêm thương.'+cong(cc,0)+fx(cc,{tam:-2})},
  {l:'Giảm một nửa số xin',f:cc=>'Diêm thương nộp gần đủ. Hai bên cùng giữ thể diện.'+cong(cc,2)+fx(cc,rel(n,4,'được giảm bớt'))},
  {l:'Nhận lễ, ghi giảm như xin',f:cc=>'Sổ muối năm ấy hụt. Lễ vào túi.'+cong(cc,-4)+fx(cc,Object.assign({purse:bong(cc)*3,liem:-7},rel(n,12,'được ghi giảm')))}]}}),
QV('thue',{id:'qtv_thue5',t:'Lúa thuế ẩm mốc',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue5',vai:['quen'],nghe:'thủ kho nhận lúa thuế',g:'nam',age:R(32,55),tier:1,why:'nhận lúa thuế'});
  return `Mùa thu thuế. ${esc(n.n)}, thủ kho, chê lúa nhà nghèo ẩm, bắt "đong bù" thêm một phần mười; lúa nhà giàu ướt hơn mà vẫn nhận. Dân xếp hàng trước kho, có người khóc.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Đích thân ngồi kho, đong một thước cho mọi nhà',f:cc=>'Mười ngày ngồi kho. Không ai phải đong bù. Thủ kho bị khiển trách.'+cong(cc,6)+vung(cc,4,0)+fx(cc,Object.assign({suc:-2},rel(n,-15,'bị khiển trách')))},
  {l:'Cho phơi lại lúa ngay ở sân kho',f:cc=>'Sân kho thành sân phơi. Thuế thu chậm nửa tháng nhưng đủ.'+cong(cc,3)+vung(cc,2,0)+fx(cc,{tam:-1})},
  {l:'Để thủ kho làm theo lệ',f:cc=>'Kho đầy hơn ngạch. Phần thừa đi đâu không ai hỏi.'+cong(cc,0)+vung(cc,-4,0)+fx(cc,Object.assign({liem:-2},rel(n,6,'được để yên')))}]}},{loc:1}),
QV('thue',{id:'qtv_thue6',t:'Miễn thuế cho vùng lụt',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue6',vai:['quan'],nghe:'quan trên giữ ngạch thuế',g:'nam',age:R(45,62),tier:5,why:'giữ ngạch thuế'});
  return `Ba xã trong vùng ${ten(c)} mất trắng vì lụt. Dân dâng đơn xin miễn thuế năm nay. Nhưng ${esc(n.n)}, quan trên, đã dặn ngạch thuế cả tỉnh không được hụt.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Dâng tờ xin miễn cho ba xã',r:[{eq:0.5,tri:0.5},60],y:cc=>'Tờ xin được duyệt. Ba xã giữ được hạt giống cho mùa sau.'+cong(cc,5)+vung(cc,6,1)+fx(cc,Object.assign({fame:4},rel(n,-4,'bị xin miễn'))),
   n:cc=>'Tờ xin bị bác, còn bị quở là không biết lo cho ngạch.'+cong(cc,-2)+vung(cc,1,0)+fx(cc,rel(n,-8,'bị trái ý'))},
  {l:'Hoãn thu tới mùa sau',f:cc=>'Ngạch năm nay hụt, sang năm thu bù. Dân thở được một năm.'+cong(cc,1)+vung(cc,3,0)+fx(cc,rel(n,-3,'ngạch bị hụt'))},
  {l:'Thu đủ như lệ',f:cc=>'Ngạch đủ. Ba xã phải bán ruộng nộp thuế.'+cong(cc,3)+vung(cc,-7,-2)+fx(cc,rel(n,6,'giữ ngạch'))}]}},{loc:1}),
QV('thue',{id:'qtv_thue7',t:'Bạc thuế lẫn chì',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue7',vai:['quen'],nghe:'thợ nấu bạc của kho',g:'nam',age:R(35,60),tier:1,why:'nấu bạc thuế'});
  return `Bạc thuế nộp lên phải nấu lại thành thỏi. Dò mấy thỏi gần đây, ${N(c)} thấy nặng thì đủ mà màu xám, có lẫn chì. ${esc(n.n)}, thợ nấu bạc của kho, tái mặt khi bị gọi tới.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Tra cho ra kẻ đứng sau',r:[{tri:0.6,eq:0.4},62],y:cc=>'Thợ nấu khai ra một thư lại chia phần. Bạc được bù, kẻ đứng sau bị giải lên trên.'+cong(cc,8)+fx(cc,Object.assign({fame:4},rel(n,-10,'bị tra'))),
   n:cc=>'Thợ nấu nhận một mình rồi treo cổ trong ngục. Đầu mối đứt.'+cong(cc,1)+fx(cc,{tam:-4})},
  {l:'Đuổi thợ nấu, nấu lại toàn bộ',f:cc=>'Kho mất một tháng nấu lại. Bạc đủ tuổi, nhưng hao.'+cong(cc,3)+fx(cc,rel(n,-20,'bị đuổi'))},
  {l:'Bỏ qua, chuyển bạc lên như cũ',f:cc=>'Bạc lên tới kho trên. Chẳng ai dám chắc nó có quay về hay không.'+cong(cc,-3)+fx(cc,{liem:-3})}]}}),
QV('thue',{id:'qtv_thue8',t:'Thuế đò',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue8',vai:['quyen_the'],nghe:'kẻ thầu bến đò',g:'nam',age:R(35,55),tier:2,why:'thầu bến đò'});
  return `Bến đò lớn trong vùng do ${esc(n.n)} thầu thu lệ. Dân kêu hắn thu gấp ba lệ định, ai cãi thì không cho sang sông. Hạn thầu sắp hết, hắn xin ${N(c)} cho thầu tiếp, trả trước một năm.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Thôi cho thầu, nha tự đặt người thu',f:cc=>'Lệ đò về đúng định. Kho nha thu ít hơn, nhưng dân qua lại đông hơn.'+cong(cc,5)+vung(cc,4,1)+fx(cc,rel(n,-20,'mất bến'))},
  {l:'Cho thầu tiếp, khắc bia lệ định ở bến',f:cc=>'Bia dựng ở đầu bến. Kẻ thầu thu bớt, nhưng vẫn quá lệ.'+cong(cc,2)+vung(cc,1,0)+fx(cc,rel(n,-4,'bị dựng bia'))},
  {l:'Cho thầu tiếp, nhận tiền trước',f:cc=>'Kho có tiền sớm. Lệ đò năm sau còn cao hơn.'+cong(cc,1)+vung(cc,-4,0)+fx(cc,Object.assign({purse:bong(cc),liem:-3},rel(n,10,'được thầu tiếp')))}]}},{loc:1}),
QV('thue',{id:'qtv_thue9',t:'Sổ thuế Hộ bộ lệch',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue9',vai:['quan'],nghe:'quan tỉnh nộp sổ thuế',g:'nam',age:R(42,60),tier:5,why:'nộp sổ thuế lệch'});
  return `Đối sổ thuế các tỉnh gửi về bộ, ${N(c)} thấy tỉnh của ${esc(n.n)} báo thu đủ mà bạc về kho thiếu hai phần. ${esc(n.n)} có người quen trong bộ, đã gửi thư nhắn "sổ sai là do thư lại chép nhầm".`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Tâu lên, xin tra tỉnh ấy',r:[{tri:0.6,eq:0.4},64],y:cc=>'Tra ra quan tỉnh giữ lại bạc cho vay lãi. Bạc được thu về, hắn bị giáng.'+cong(cc,8)+fx(cc,Object.assign({fame:5},rel(n,-30,'bị tâu'))),
   n:cc=>'Người quen trong bộ chặn tờ tâu ở giữa đường. Mình bị coi là gây chuyện.'+cong(cc,-2)+fx(cc,Object.assign({fame:-2},rel(n,-15,'bị tâu')))},
  {l:'Gửi công văn đòi nộp bù trong năm',f:cc=>'Tỉnh ấy nộp bù dần. Không ai mất mặt.'+cong(cc,3)+fx(cc,rel(n,2,'được nhắc riêng'))},
  {l:'Ghi là chép nhầm',f:cc=>'Sổ khớp. Kho bộ vẫn thiếu.'+cong(cc,-3)+fx(cc,Object.assign({liem:-3},rel(n,10,'được che')))}]}},{loc:0}),
QV('thue',{id:'qtv_thue10',t:'Hàng ngoại khai gian',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue10',vai:['thuong_nhan'],nghe:'chủ thuyền buôn ngoại quốc',g:'nam',age:R(35,55),tier:3,why:'khai gian hàng'});
  return `Thuyền của ${esc(n.n)} khai chở vải thường. Lính khám mở mấy kiện, thấy dưới lớp vải là thuốc lá Tây và đồng hồ, loại thuế nặng gấp mười. ${esc(n.n)} cười, đưa ra một túi bạc nặng.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Khám hết thuyền, đánh thuế đúng hàng',f:cc=>'Thuế thu gấp mười lần khai. Thuyền buôn ấy về sau khai thật hơn.'+cong(cc,7)+fx(cc,Object.assign({m:1},rel(n,-15,'bị khám hết')))},
  {l:'Đánh thuế phần đã thấy, không khám thêm',f:cc=>'Thu thêm được một phần. Hai bên đều hiểu ý.'+cong(cc,2)+fx(cc,rel(n,4,'được nương tay'))},
  {l:'Nhận túi bạc',f:cc=>'Thuyền cập bến dỡ hàng trong đêm.'+cong(cc,-4)+fx(cc,Object.assign({purse:bong(cc)*4,liem:-8},rel(n,14,'được thả')))}]}},{rmin:1}),
QV('thue',{id:'qtv_thue11',t:'Ngạch thuế mới',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue11',vai:['quan'],nghe:'quan bộ bàn tăng thuế',g:'nam',age:R(45,62),tier:6,why:'bàn tăng thuế'});
  return `Quốc khố thiếu, triều bàn đặt thêm thuế. ${esc(n.n)} muốn đánh thêm vào thuế đinh, ai cũng phải nộp. ${N(c)} được hỏi ý: nên thu thêm ở đâu.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Đề nghị đánh vào thuế buôn, thuế muối của nhà giàu',r:[{tri:0.7,eq:0.3},60],y:cc=>'Ý được chọn. Quốc khố có thêm tiền mà dân nghèo không phải gánh.'+cong(cc,6)+fx(cc,Object.assign({fame:4},rel(n,-6,'bị bác ý'))),
   n:cc=>'Các nhà buôn lớn có người trong triều. Ý bị gạt, thuế đinh vẫn tăng.'+cong(cc,0)+fx(cc,rel(n,-4,'bị cãi'))},
  {l:'Đề nghị bớt chi trong cung thay vì thêm thuế',f:cc=>'Lời nói thẳng làm nhiều người khó chịu. Có người ghi nhớ.'+cong(cc,2)+fx(cc,Object.assign({fame:3},rel(n,-10,'bị nói thẳng')))},
  {l:'Theo ý tăng thuế đinh',f:cc=>'Thuế đinh tăng. Năm sau dân trốn đinh nhiều hơn.'+cong(cc,1)+fx(cc,rel(n,8,'được theo'))}]}},{loc:0,rmin:3}),
QV('thue',{id:'qtv_thue12',t:'Thư lại xin tăng lệ phí',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue12',vai:['quen'],nghe:'thư lại lâu năm ở nha thuế',g:'nam',age:R(40,60),tier:1,why:'xin thêm lệ phí'});
  return `${esc(n.n)}, thư lại ba đời ở nha thuế, xin ${N(c)} cho thu thêm "tiền giấy mực" mỗi biên lai, nói lương thư lại ít, không thu thì không ai chịu làm.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Không cho thu, xin trên tăng lương thư lại',r:[{eq:0.6,tri:0.4},55],y:cc=>'Trên cấp thêm chút lương. Thư lại bớt kêu, dân không phải nộp thêm.'+cong(cc,5)+vung(cc,2,0)+fx(cc,rel(n,6,'được tăng lương')),
   n:cc=>'Trên không cấp. Thư lại làm chậm, sổ thuế dồn đống.'+cong(cc,-1)+fx(cc,rel(n,-6,'không được gì'))},
  {l:'Cho thu một ít, công khai mức thu',f:cc=>'Mức thu dán ở cổng nha. Không ai thu quá được.'+cong(cc,3)+vung(cc,-1,0)+fx(cc,rel(n,4,'được thu'))},
  {l:'Cho thu, chia phần cho quan',f:cc=>'Mỗi tháng thư lại đưa lên một gói. Biên lai đắt dần.'+cong(cc,-2)+vung(cc,-3,0)+fx(cc,Object.assign({purse:bong(cc),liem:-4},rel(n,10,'được chia')))}]}})
];
});
