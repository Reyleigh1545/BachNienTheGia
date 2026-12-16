/* Bách Niên Thế Gia v6.5.3 · quân ngũ chia theo cấp, gia đình người đi lính
   Khóa lvr:[a,b] giới hạn sự kiện theo cấp trong quân (ARMY): 0 đến 2 binh sĩ, ngũ trưởng, thập trưởng; 3 đến 4 bách hộ, thiên hộ;
   5 đến 7 phó tướng, tướng quân, đại tướng quân. Có cả kỳ ngộ riêng cho từng nhóm cấp.
   lq_14_chon: con của lính đi theo vào doanh, tới 14 tuổi thì chọn học tiếp hay theo nghề binh. */
window.EVF.push(G=>{
const {R,pick,chance,fx,esc}=G;
const S=()=>G.S();const m=v=>G.mm(v);const N=c=>esc(c.given);const P=id=>G.P(id);
const Q=o=>Object.assign({k:'Quân ngũ',job:['quan_ngu'],cd:18,pcd:48},o);
const KY=o=>Object.assign({k:'Kỳ ngộ quân ngũ',job:['quan_ngu'],ky:1,good:1,u:'person',pcd:200,w:0.6},o);
return [
/* ---- con của lính tới 14 tuổi ---- */
{id:'lq_14_chon',t:'Tuổi mười bốn trong doanh trại',k:'Quân ngũ',fixed:1,
 x:(c,d)=>{const k=P(d.kid),w=P(d.w);return k&&w?`${esc(k.given)} đã mười bốn tuổi. Từ nhỏ ${k.g==='nam'?'cậu':'cô'} lớn lên trong doanh trại của ${esc(w.given)}, chỉ học được ở đây. Giờ là lúc chọn: cho học tiếp theo con đường sách vở ở nhà, hay để ${k.g==='nam'?'cậu':'cô'} theo cha mẹ học nghề binh.`:''},
 o:(c,d)=>{const k=P(d.kid);if(!k)return [{l:'Thôi',f:c=>''}];return [
  {l:'Theo nghề binh trong doanh',f:c=>{k.flags.armyTrain=1;k.focus='ren';return `${esc(k.given)} ở lại doanh trại, theo các thầy võ trong trại học nghề binh. Đủ mười sáu tuổi sẽ nhập ngũ.`+fx(k,{vo:R(2,4),suc:R(1,2)})}},
  {l:'Gửi về nhà chính học tiếp',f:c=>{const h=G.mainHH();k.away=null;k.hh=h;k.school='nha';return `${esc(k.given)} được đưa về nhà chính, học tiếp ở đó.`+fx(k,{tam:-2,tri:R(1,2)})}}]}},

/* ================= BINH SĨ, NGŨ TRƯỞNG, THẬP TRƯỞNG (cấp 0 đến 2) ================= */
Q({id:'qn653_dem_gac',t:'Đêm gác cổng',lvr:[0,2],
 x:c=>`Quá nửa đêm, có kẻ lạ cưỡi ngựa tới cổng doanh, xin qua gấp và dúi vào tay ${N(c)} một túi bạc.`,
 o:[{l:'Nhận bạc, mở cổng',f:c=>'Kẻ lạ mất hút trong đêm. Sáng ra, trong trại mất một bản đồ.'+fx(c,{money:m(8),fame:-8,tam:-4})},
    {l:'Giữ lại, báo cho đội trưởng',r:[{eq:0.6,vo:0.5},65],y:c=>'Kẻ lạ là thám tử của địch. Đội trưởng khen ngợi.'+fx(c,{merit:R(6,12),fame:5,tam:4}),n:c=>'Kẻ lạ rút dao, bỏ chạy. Mình bị đánh ngã.'+fx(c,{suc:-R(8,15),tam:-3})},
    {l:'Đuổi đi, không nhận gì',f:c=>'Bóng người đi khuất, trạm gác yên tới sáng.'+fx(c,{merit:1})}]}),
Q({id:'qn653_ngua_benh',t:'Ngựa chiến lên cơn bệnh',lvr:[0,2],
 x:c=>`Con ngựa ${N(c)} chăm bị đau bụng, nằm rên giữa chuồng. Thú y trong trại đã đi vắng.`,
 o:[{l:'Thức suốt đêm xoa bụng cho ngựa',r:[{suc:0.6,eq:0.3},60],y:c=>'Sáng ra ngựa đứng dậy được. Đội trưởng để ý.'+fx(c,{merit:R(2,5),fame:2}),n:c=>'Ngựa vẫn chết. Mình thức trắng cả đêm.'+fx(c,{suc:-4,tam:-4})},
    {l:'Báo đội trưởng rồi đi ngủ',f:c=>'Ngựa được người khác lo.'+fx(c,{tam:-1})}]}),
Q({id:'qn653_thu_nha',t:'Thư nhà',lvr:[0,2],
 x:c=>`Một lá thư nhà gửi tới doanh trại, nhờ người đi buôn chuyển. Trong thư, người nhà hỏi thăm ${N(c)} và kể chuyện làng.`,
 o:[{l:`Gửi về chút bạc để thay lời hỏi thăm`,gia:3,f:c=>'Người nhà ở quê nhận được, ai cũng mừng.'+fx(c,{money:-m(3),tam:6})},
    {l:'Đọc đi đọc lại, rồi cất kỹ',f:c=>'Đêm đó, ánh đèn trong lán sáng lâu hơn mọi khi.'+fx(c,{tam:3})}]}),
Q({id:'qn653_thi_cung',t:'Thi bắn cung trong trại',lvr:[0,2],
 x:c=>`Doanh trại mở cuộc thi bắn cung, người thắng được thưởng và ghi tên vào sổ khen.`,
 o:[{l:'Ghi tên dự thi',r:[{vo:1,suc:0.4},58],y:c=>'Mũi tên cắm giữa hồng tâm, cả trại reo.'+fx(c,{merit:R(4,8),fame:3,money:m(5)}),n:c=>'Bắn trượt, bị bạn đồng ngũ trêu mấy ngày.'+fx(c,{tam:-3})},
    {l:'Đứng xem',f:c=>'Xem người khác bắn, học được vài chiêu.'+fx(c,{vo:1})}]}),
Q({id:'qn653_hanh_quan_mua',t:'Hành quân đêm mưa',lvr:[0,2],
 x:c=>`Cả đội hành quân đêm trong mưa lớn. Đường lầy, giáp nặng, có người ngã xuống kêu không đi nổi nữa.`,
 o:[{l:'Cõng người ngã đi tiếp',r:[{suc:1,vo:0.3},55],y:c=>'Cả đội tới nơi an toàn. Người được cõng sẽ nhớ cả đời.'+fx(c,{merit:R(3,6),fame:4,eq:1}),n:c=>'Kiệt sức, cả hai cùng ngã bệnh.'+fx(c,{suc:-12,tam:-4})},
    {l:'Gọi người khác tới giúp',f:c=>'Việc xong, không ai trách.'+fx(c,{merit:1})}]}),
/* ================= BÁCH HỘ, THIÊN HỘ (cấp 3 đến 4) ================= */
Q({id:'qn653_duyet_doi',t:'Duyệt đội ngũ',lvr:[3,4],
 x:c=>`Đại tướng về duyệt các đội. Đội của ${N(c)} bị xếp thứ ba từ dưới lên.`,
 o:[{l:'Thức đêm luyện lại cả đội',r:[{vo:0.6,eq:0.8},58],y:c=>'Lần duyệt sau, đội leo lên hàng đầu.'+fx(c,{merit:R(10,18),fame:5}),n:c=>'Lính kêu ca, nhiều người mệt lả.'+fx(c,{tam:-5})},
    {l:'Xin dời kỳ duyệt',f:c=>'Quan trên không vui nhưng cũng chấp thuận.'+fx(c,{fame:-2})}]}),
Q({id:'qn653_an_chan',t:'Phó tướng bảo xén lương',lvr:[3,4],
 x:c=>`Phó tướng gọi ${N(c)} vào lều, bảo xén bớt phần lương của đội "cho đỡ thất thoát", chia lại cho ông một nửa.`,
 o:[{l:'Làm theo',f:c=>'Tiền vào túi, nhưng lính trong đội bắt đầu thì thầm sau lưng.'+fx(c,{money:m(25),fame:-10,eq:-1,tam:-3})},
    {l:'Từ chối khéo',r:[{eq:1,tri:0.5},55],y:c=>'Phó tướng cười gượng, không nhắc nữa.'+fx(c,{fame:5,tam:3}),n:c=>'Bị phó tướng ghim, hay bị giao việc nặng.'+fx(c,{tam:-5})},
    {l:'Tâu thẳng lên tướng quân',r:[{tri:0.7,eq:0.7},45],y:c=>'Phó tướng bị khiển trách. Mình được ghi công liêm khiết.'+fx(c,{merit:R(10,16),fame:10}),n:c=>'Lời tố không đủ chứng cứ, mình bị điều đi trấn đồn xa.'+fx(c,{fame:-4,tam:-6})}]}),
Q({id:'qn653_linh_bo_tron',t:'Lính trong đội bỏ trốn',lvr:[3,4],
 x:c=>`Sáng ra, đội của ${N(c)} thiếu ba người. Có dấu chân dẫn ra phía sau doanh.`,
 o:[{l:'Phái người đuổi theo, bắt về xử',f:c=>'Bắt được hai người, xử theo quân pháp. Cả đội rúng động.'+fx(c,{merit:R(3,6),tam:-3})},
    {l:'Tha, báo là chết bệnh',f:c=>chance(0.5)?'Không ai biết. Mình mang tiếng nhân hậu trong đội.'+fx(c,{fame:3}):'Bị thượng cấp tra ra, phải chịu phạt.'+fx(c,{fame:-8,merit:-3})}]}),
Q({id:'qn653_tiep_te',t:'Đoàn tiếp tế bị phục kích',lvr:[3,4],
 x:c=>`Tin báo đoàn xe lương đi qua hẻm núi bị giặc phục kích. ${N(c)} đang đóng gần đó.`,
 o:[{l:'Dẫn đội đi cứu',r:[{vo:0.8,tri:0.6,eq:0.4},55],y:c=>'Đánh tan toán phục kích, giữ lại xe lương.'+fx(c,{merit:R(18,30),fame:8,money:m(15)}),n:c=>'Cứu được nửa xe lương, mất mấy người.'+fx(c,{merit:5,suc:-10,tam:-6})},
    {l:'Giữ đội ở lại, báo về trại',f:c=>'Viện binh tới muộn, hàng mất quá nửa.'+fx(c,{fame:-4,tam:-3})}]}),
Q({id:'qn653_giam_quan',t:'Quan văn giám quân',lvr:[3,4],
 x:c=>`Triều đình cử một quan văn tới giám quân. Ông này khó tính, soi từng quyển sổ.`,
 o:[{l:'Chiêu đãi cho hết lòng',gia:8,f:c=>'Quan văn hài lòng, hứa nói tốt vài lời.'+fx(c,{money:-m(8),fame:3,eq:1})},
    {l:'Đối xử như mọi khách',f:c=>'Ông ta ghi nhận người thẳng thắn.'+fx(c,{fame:1})},
    {l:'Tìm lỗi trong sổ sách của ông để dìm',f:c=>chance(0.4)?'Ông bị nhắc nhở, quay ra nể mình.'+fx(c,{fame:2}):'Ông phát hiện ra, ghi hận.'+fx(c,{fame:-8,tam:-4})}]}),
Q({id:'qn653_chon_dat',t:'Chọn chỗ đóng quân',lvr:[3,4],
 x:c=>`${N(c)} được giao chọn chỗ dựng trại cho cả đội: gần nguồn nước nhưng dễ bị bao vây, hay trên đồi cao khó lấy nước.`,
 o:[{l:'Gần nước',f:c=>'Lính khỏe, ít bệnh, nhưng đêm nào cũng phải cắt cử người canh.'+fx(c,{tam:2})},
    {l:'Trên đồi cao',r:[{tri:1,vo:0.3},55],y:c=>'Đồi cao dễ thủ, địch không dám đánh thốc.'+fx(c,{merit:R(6,10),fame:3}),n:c=>'Thiếu nước, nhiều người bệnh.'+fx(c,{suc:-6,tam:-4})}]}),
/* ================= PHÓ TƯỚNG, TƯỚNG QUÂN, ĐẠI TƯỚNG QUÂN (cấp 5 đến 7) ================= */
Q({id:'qn653_trieu_hoi',t:'Triệu về kinh báo cáo',lvr:[5,7],cd:36,
 x:c=>`Triều đình triệu ${N(c)} về kinh báo cáo tình hình biên ải. Trong triều có người muốn nghe, có người chỉ chờ bắt lỗi.`,
 o:[{l:'Trình bày thẳng thắn, nêu cả chỗ yếu',r:[{tri:1,khau:0.6},55],y:c=>'Vua khen là người thật thà, ban lương thảo thêm.'+fx(c,{fame:R(8,14),merit:R(10,18)}),n:c=>'Có kẻ nắm chỗ yếu để dèm pha.'+fx(c,{fame:-6,tam:-5})},
    {l:'Chỉ báo điều tốt',f:c=>'Báo cáo trơn tru, nhưng vua không hỏi thêm.'+fx(c,{fame:2})}]}),
Q({id:'qn653_chia_quan',t:'Hai mặt trận cùng cầu viện',c:()=>!!G.war(),lvr:[5,7],cd:36,
 x:c=>`Hai tướng đóng ở hai cửa ải cùng xin thêm quân. Quân trong tay ${N(c)} chỉ đủ chia cho một nơi.`,
 o:[{l:'Dồn quân cho cửa ải trọng yếu hơn',r:[{tri:1,mi:0.0,eq:0.5},55],y:c=>'Giữ được cửa chính. Nơi kia tạm thất thủ nhưng sớm lấy lại.'+fx(c,{merit:R(20,35),fame:6}),n:c=>'Giữ cả hai nơi đều lỏng lẻo, đánh mất một ải.'+fx(c,{merit:-6,fame:-8,tam:-6})},
    {l:'Chia đôi quân',f:c=>'Cả hai nơi đều chống được, nhưng chẳng nơi nào thắng.'+fx(c,{merit:R(4,8)})}]}),
Q({id:'qn653_hang_tuong',t:'Tướng địch xin hàng',c:()=>!!G.war(),lvr:[5,7],cd:48,
 x:c=>`Một tướng địch dẫn tàn quân đến trước trại, xin quy phục. Các tướng bàn tán: nhận hay giết?`,
 o:[{l:'Nhận hàng, trọng đãi',r:[{eq:1,tri:0.6},60],y:c=>'Tướng hàng trung thành, còn dâng địa đồ địch.'+fx(c,{merit:R(20,35),fame:10}),n:c=>'Hắn là gian tế, mưu hại trong đêm.'+fx(c,{suc:-20,fame:-8,tam:-8})},
    {l:'Giết để răn',f:c=>'Quân địch kinh sợ, nhưng sau này khó có ai chịu hàng.'+fx(c,{merit:R(6,10),fame:-6})},
    {l:'Giải về kinh cho triều đình quyết',f:c=>'Triều đình ghi nhận người biết giữ quy củ.'+fx(c,{fame:3,merit:R(3,6)})}]}),
Q({id:'qn653_quan_phi',t:'Quân phí cạn',lvr:[5,7],cd:36,
 x:c=>`Quân phí trong kho chỉ còn đủ nuôi quân hai tháng. Triều đình chậm cấp, lính bắt đầu mổ ngựa ăn.`,
 o:[{l:'Bỏ tiền nhà ra nuôi quân',gia:60,f:c=>'Lính cảm động. Danh tiếng của mình vang xa.'+fx(c,{money:-m(60),fame:R(10,18),merit:R(6,10)})},
    {l:'Dâng sớ xin cấp gấp',r:[{tri:0.8,khau:0.6},55],y:c=>'Quân phí tới kịp, triều đình ghi nhận.'+fx(c,{fame:5,merit:R(4,8)}),n:c=>'Sớ bị gác lại, lòng quân dao động.'+fx(c,{fame:-5,tam:-6})},
    {l:'Cho lính tự kiếm ăn quanh vùng',f:c=>'Dân quanh vùng oán ghét quân đội.'+fx(c,{fame:-12})}]}),
Q({id:'qn653_vua_ban',t:'Vua ban thưởng kèm điều kiện',lvr:[5,7],cd:48,
 x:c=>`Triều đình ban thưởng hậu cho công lao của ${N(c)}, nhưng đi kèm lời nhắn: gửi một người con vào kinh làm thị vệ.`,
 o:[{l:'Gửi con vào kinh',c:c=>G.kinList(c,p=>G.kidsOf(c).some(k=>k.id===p.id)&&G.age(p)>=14&&G.age(p)<=30).length>0,go:(c,d)=>G.pickKin(c,{eyebrow:'Quân công',title:'Gửi ai vào kinh làm thị vệ',text:'Vua muốn một người con của nhà vào kinh làm thị vệ. Người ấy sẽ thật sự rời nhà, vào doanh trại cấm quân, bắt đầu từ lính. Chọn người nào?',filter:p=>G.kidsOf(c).some(k=>k.id===p.id)&&G.age(p)>=14&&G.age(p)<=30,cb:w=>{G.enlist(w,false);return `${N(w)} thu xếp hành lý, lên đường vào kinh làm thị vệ. Vua yên tâm hơn, tình nhà thêm xa cách.`+fx(c,{money:m(80),fame:8,tam:-4})+fx(w,{tam:-3})}})},
    {l:'Xin từ phần thưởng đó',r:[{eq:1,khau:0.6},50],y:c=>'Vua cười, bảo là người biết giữ mình.'+fx(c,{fame:6}),n:c=>'Vua nghi ngờ, từ đó để mắt đến.'+fx(c,{fame:-4,tam:-5})}]}),
];
});
