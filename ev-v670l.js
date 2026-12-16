/* Bách Niên Thế Gia v6.7.0-d9.5 · Kỳ ngộ gia tộc (bản thêm): năm kỳ ngộ đến với cả nhà (u:'clan'), mỗi kỳ ngộ có chu kỳ riêng, chỉ gặp được ở nhà có gia thế vừa phải trở lên. */
window.EVF.push(G=>{
const {R,pick,chance,fx,esc}=G;
const S=()=>G.S();const m=v=>G.mm(v);const FM=v=>G.fmtMoney(v);const N=c=>esc(c.given);
const V=o=>Object.assign({k:'Kỳ ngộ',ky:1,good:1,u:'clan',pcd:200,w:1,head:1,age:[28,80],tier:[1,6],tags:{}},o);
return [
V({id:'kn_gia_pha_co',cyc:[25,45],t:'Cuốn gia phả cổ',tier:[2,6],
 x:c=>`Dọn nhà thờ, người nhà tìm thấy một cuốn gia phả cổ cất trong hộp gỗ, ghi tên tám đời tổ tiên của họ ${esc(S().surname)}. Chữ cũ mờ, nhưng đọc được nhiều chuyện chưa từng nghe.`,
 o:c=>[{l:'Cho chép lại, giữ bản gốc ở nhà thờ',gia:2,c:()=>G.money()>=m(2),f:c=>'Cả họ xúm vào chép, người già kể thêm. Con cháu biết rõ cội nguồn hơn.'+fx(c,{money:-m(2),fame:8,tam:5,hung:1})},
  {l:'Đọc cho cả họ nghe trong ngày giỗ tổ',f:c=>'Người trong họ thêm gắn bó. Có người bật khóc khi nghe tên ông cố.'+fx(c,{fame:3,tam:6})},
  {l:'Cất kỹ, không khoe',f:c=>'Cuốn gia phả bọc vải điều, cất lại vào hộp. Tám cái tên ấy chỉ trong nhà biết.'}]}),
V({id:'kn_gieng_co',cyc:[30,55],t:'Giếng cũ dưới gốc đa',tier:[1,5],
 x:c=>`Đào lại cái giếng cũ sau vườn, thợ đụng phải một chiếc hũ sành bịt kín. Mở ra, bên trong là bạc nén và vài món đồ cổ, không rõ của tổ tiên hay của ai bỏ lại.`,
 o:c=>[{l:'Báo quan, xin giữ phần chủ đất',r:[{eq:0.8,khau:0.6},60],y:c=>'Quan xét thấy vô chủ, chia cho nhà một nửa. Tiếng ngay thẳng lan ra.'+fx(c,{money:m(10),fame:8,tam:5}),n:c=>'Quan thu hết, chỉ thưởng suông.'+fx(c,{money:m(1),fame:4})},
  {l:'Lặng lẽ giữ lấy',r:[{khau:1,duyen:0.4},50],y:c=>'Không ai biết. Nhà khá lên thấy rõ.'+fx(c,{money:m(18),fame:-1,liem:-3}),n:c=>'Thợ đào lỡ miệng, cả làng đồn. Quan sai tới hỏi.'+fx(c,{money:m(4),fame:-8,tam:-6})},
  {l:'Lấp lại, coi như không thấy',f:c=>'Người ta bảo nhà này lạ đời.'+fx(c,{tam:2})}]}),
V({id:'kn_dong_ho_cu',cyc:[28,50],t:'Chi họ cũ đến nhận tổ',tier:[2,6],
 x:c=>`Một chi họ cùng gốc nhưng lưu lạc từ mấy đời trước đem lễ về nhận tổ. Họ nghe tiếng ${esc(S().surname)} ngày càng lớn nên muốn nối lại, cũng có người nói họ chỉ mượn danh.`,
 o:c=>[{l:'Mở tiệc nhận họ, ghi vào gia phả',gia:4,c:()=>G.money()>=m(4),r:[{eq:1,tri:0.4},62],y:c=>'Hai chi nối lại hương khói. Về sau có việc, nhà có thêm người đỡ đần.'+fx(c,{money:-m(4),fame:10,on:2,tam:5}),n:c=>'Nhận rồi mới biết họ chỉ muốn nhờ vả. Tiếng không hay.'+fx(c,{money:-m(4),fame:-3,tam:-4})},
  {l:'Tiếp lễ nhưng chưa nhận, chờ xem',f:c=>'Hai bên giữ lễ, không quá thân cũng không lạnh.'+fx(c,{fame:2})},
  {l:'Từ chối thẳng',f:c=>'Họ ra về, tiếng nặng nhẹ khó nói.'+fx(c,{fame:-3,tam:-2})}]}),
/* d9.6: thêm kỳ ngộ gia tộc (mục 11: kỳ ngộ gia tộc còn thêm được) */
V({id:'kn_bia_da',cyc:[30,55],t:'Bia đá cổ trong rẫy',tier:[1,6],
 x:c=>`Cày rẫy phía sau nhà, lưỡi cuốc chạm vào một phiến đá lớn. Lau bùn đi thì thấy chữ khắc đã mờ, có cả một dòng tên họ ${esc(S().surname)}. Người già nói chưa từng nghe tổ tiên kể chuyện này.`,
 o:c=>[{l:'Dựng bia lên, mời người biết chữ cổ đến đọc',gia:3,c:()=>G.money()>=m(3),f:c=>'Tấm bia ghi một đời tổ từng sống ở vùng này, làm nghề đưa đò. Cả họ ngồi nghe người đọc, người già rơm rớm nước mắt.'+fx(c,{money:-m(3),fame:5,tam:6,on:2})},
  {l:'Cất vào nhà thờ, để đó',f:c=>'Phiến đá được rửa sạch, dựng sau bàn thờ. Con cháu về sau hay hỏi chuyện.'+fx(c,{tam:2,fame:1})},
  {l:'Lấp lại, sợ động đất tổ',f:c=>'Cả nhà thắp hương xin lỗi rồi lấp. Nhiều người trong họ tiếc.'+fx(c,{tam:-2})}]}),
V({id:'kn_cay_co_thu',cyc:[25,50],t:'Cây cổ thụ trong vườn',tier:[0,5],
 x:c=>`Cây đa cổ thụ ở góc vườn nhà ${N(c)} to đến ba người ôm. Thợ mộc đi qua trả giá cao mua gỗ, nhưng người già trong họ bảo cây này có từ thuở lập nhà, đốn là mất phúc.`,
 o:c=>[{l:'Bán gỗ, đốn cây',f:c=>'Tiền vào ngay, thợ chở gỗ đi. Nhiều người trong họ nhìn gốc cây mà tiếc, mấy tháng sau nhà có chuyện không hay, người ta bảo vì đốn cây.'+fx(c,{money:m(25),fame:-2,tam:-3})},
  {l:'Giữ cây, dựng miếu nhỏ dưới gốc',gia:3,c:()=>G.money()>=m(3),f:c=>'Người trong làng đến thắp hương dưới gốc. Cây thành chỗ gặp gỡ, tiếng nhà mình thêm thơm.'+fx(c,{money:-m(3),fame:5,on:3,tam:4})},
  {l:'Chỉ tỉa cành, giữ nguyên',f:c=>'Không ai phật ý, không ai thêm hưởng lợi.'+fx(c,{tam:1})}]}),
V({id:'kn_phien_cho_lon',cyc:[10,22],t:'Phiên chợ lớn',tier:[0,6],w:0.8,
 x:c=>`Mỗi mấy năm một lần, huyện mở phiên chợ lớn ba ngày, thương nhân khắp nơi đổ về. Nhà ${N(c)} có thể mang hàng nhà làm ra đi bán, hoặc chỉ đến xem.`,
 o:c=>[{l:'Gom hàng cả nhà, dựng một sạp',c:()=>G.money()>=m(5),r:[{khau:1,eq:0.6},58],y:c=>'Ba ngày buôn bán hết hàng, kiếm gấp mấy lần ngày thường và quen thêm vài mối.'+fx(c,{money:-m(5)+m(35),fame:3,tam:5}),n:c=>'Hàng ế, trời lại mưa. Mất công, mất vốn.'+fx(c,{money:-m(5),tam:-4})},
  {l:'Đi một mình xem, học cách người ta bán',f:c=>'Ăn uống dọc đường mất ít tiền. Về nhà kể chuyện cả đêm, người trẻ nghe say mê.'+fx(c,{tri:1,eq:1,tam:3,money:-m(1)})},
  {l:'Ở nhà lo việc nhà',f:c=>'Ba ngày đường làng vắng tanh. Người đi chợ về kể, nghe cũng như được đi.'}]}),
V({id:'kn_xom_chay_nha',cyc:[15,35],t:'Cháy nhà trong xóm',tier:[0,5],w:0.9,good:0,
 x:c=>`Đêm khuya lửa bùng lên ở nhà hàng xóm, gió thổi sang cả dãy nhà tranh. Cả xóm chạy ra, ai cũng cuống. Nhà ${N(c)} ở ngay cạnh.`,
 o:c=>[{l:'Cả nhà xông ra dập lửa, cứu người cứu của',r:[{vo:0.6,suc:0.6,eq:0.4},60],y:c=>'Lửa tắt trước khi lan thêm. Nhà hàng xóm trắng tay nhưng còn người, nhớ ơn suốt đời.'+fx(c,{fame:8,suc:-3,tam:4}),n:c=>'Lửa lan nhanh, nhà mình cháy mất một góc, may không ai chết.'+fx(c,{money:-m(8),suc:-5,tam:-4})},
  {l:'Lo dọn đồ nhà mình ra trước',f:c=>'Nhà mình giữ được, nhưng người xóm nhìn mình bằng con mắt khác.'+fx(c,{fame:-4,tam:-2})},
  {l:'Mở cửa cho nhà bị cháy ở nhờ',f:c=>'Nhà hàng xóm sống nhờ mấy tháng, vất vả nhưng tình nghĩa đậm hơn.'+fx(c,{money:-m(4),fame:6,tam:3})}]}),
V({id:'kn_nguoi_la_dua_thu',cyc:[22,45],t:'Người lạ gửi lại lá thư cũ',tier:[1,6],
 x:c=>`Một người đi đường dừng chân, trao cho ${N(c)} một lá thư đã ố vàng: "Của người nhà ông gửi từ nhiều năm trước, tôi giữ mãi mà quên chuyển." Thư viết dở vài dòng nhắc việc nhà.`,
 o:c=>[{l:'Đọc cho cả nhà nghe',f:c=>'Thư kể một chuyện nhỏ về đời ông cố, khiến mấy người già bật cười rồi lại khóc.'+fx(c,{tam:5,fame:1})},
  {l:'Cất vào hộp gỗ cùng gia phả',f:c=>'Lá thư nằm cạnh gia phả, hàng năm giỗ tổ lại lấy ra đọc.'+fx(c,{tam:3,on:1})},
  {l:'Cảm ơn người ấy, mời bữa cơm',gia:1,f:c=>'Người lạ hơi ngượng, ăn xong rồi đi, nói còn nhiều thư như thế ở các nhà dọc đường.'+fx(c,{money:-m(1),fame:2,tam:3})}]})
]});
