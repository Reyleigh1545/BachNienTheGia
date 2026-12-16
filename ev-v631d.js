/* Bách Niên Thế Gia v6.3.1 · lô D: kỳ ngộ theo vùng, mùa, tuổi, nghề và hoàn cảnh
   Mỗi kỳ ngộ có điều kiện đủ hẹp để không xuất hiện sai chỗ: kẻ chăn trâu không gặp thương nhân biển, người ở sa mạc không bắt được ngọc trai. */
window.EVF.push(G=>{
const {R,pick,chance,fx,esc,age,alive}=G;
const S=()=>G.S();
const m=v=>G.mm(v);
const N=c=>esc(c.given);
const fm=v=>G.fmtMoney(v);
const mr=(a,b)=>Math.round(m(a+(b-a)*Math.random()));
const DW=(p,e)=>Math.round(e-9*Math.log(p/(1-p)));
const reg=()=>S().region;
const kind=()=>{const P=G.D.PROV[S().loc&&S().loc.p];return P?P.k:'lang'};
const F=()=>S().farm;
const wet=()=>reg()!=='tay';
const coastal=()=>reg()==='dong'||kind()==='cang';
const alert=()=>{const w=S().w;return !!S().war||!!(w&&w.ph&&Object.values(w.ph).some(v=>v>=1))};
const tense=()=>{const w=S().w;return !!S().war||!!(w&&w.ph&&Object.values(w.ph).some(v=>v>=2))};
const here=()=>S().loc&&S().loc.p;
const disasterHere=()=>{const W=S().w;if(!W||!W.dis)return !!S().disaster;return W.dis.some(d=>S().t>=d.since-1&&S().t<d.until&&d.provs.includes(here()))||!!S().disaster};
const busy=(c,mo)=>{c.busyUntil=Math.max(c.busyUntil||0,S().t+mo);return ''};
const land=n=>G.landDelta(n);
const kho=(g,q)=>{S().kho[g]=(S().kho[g]||0)+q;return `<span class="fx"><span class="up">Kho: ${G.GOODS[g].n} +${q} ${G.GOODS[g].u}</span></span>`};
const civil=c=>!['quan','nguy','quan_ngu'].includes(c.job);
const V=o=>Object.assign({k:'Kỳ ngộ',ky:1,good:1,u:'person',pcd:200,w:1},o);
const VH=o=>Object.assign({k:'Kỳ ngộ hiếm',ky:1,good:1,u:'person',pcd:240,w:0.5},o);
return [
/* ============ TUỔI TRẺ: gặp thầy, gặp bạn, gặp người nâng đỡ ============ */
V({id:'d631_kiem_khach_ghe_lang',t:'Kiếm khách dừng chân',age:[12,22],c:c=>c.vo>=35&&['bac','tay','trung','nam'].includes(reg())&&civil(c),tier:[0,3],
 x:c=>`Một kiếm khách đeo gươm cũ dừng chân nghỉ ở quán nước đầu làng. Thấy ${N(c)} đang tập quyền ngoài sân, ông xem một lúc rồi lắc đầu, bảo "gân cốt khá, chỉ tiếc thế quyền sai".`,
 o:c=>[{l:'Xin được chỉ giáo',r:[{vo:0.6,suc:0.3,duyen:0.3},DW(0.55,50)],y:c=>{busy(c,2);return 'Ông ở lại mấy tuần, sửa từng thế quyền, dạy cách đứng tấn và hơi thở. Võ nghệ tiến lên hẳn một bậc.'+fx(c,{vo:R(3,6),suc:2,m:R(2,4),tam:5,fame:2})},n:c=>'Ông chỉ vài chiêu rồi tiếp tục lên đường, để lại một lời dặn.'+fx(c,{vo:R(1,2),tam:2})},
    {l:'Mời ông bát cơm, hỏi chuyện giang hồ',gia:0.8,s:`Tốn khoảng ${fm(m(0.8))}`,c:()=>G.money()>=m(0.8),f:c=>'Ông kể về đường xa, về các bài quyền khắp nơi.'+fx(c,{money:-m(0.8),tri:1,tam:4})},
    {l:'Lặng lẽ tập tiếp, không dám làm phiền',f:c=>'Múa tới lúc mồ hôi ướt lưng. Quay ra quán nước thì chiếc ghế của ông đã trống.'}]}),
V({id:'d631_nguoi_bao_tro_hoc',t:'Nhà hảo tâm đỡ đầu việc học',age:[10,18],c:c=>c.tri>=55,tier:[0,1],
 x:c=>`Thầy đồ trong vùng khen ${N(c)} với một thân hào giàu có, từng đỗ đạt thuở trước. Ông ta gọi hai bên gặp mặt, hỏi han bài vở, rồi ngỏ ý đỡ đầu.`,
 o:c=>[{l:'Nhận đỡ đầu, đến học nhà ông',s:'Được học đàng hoàng, có điều phải nhớ ơn',f:c=>{const n=G.tie.ensure(c,{key:'bao_tro_hoc_'+c.id,vai:['quy_nhan'],g:'nam',nghe:'thân hào đỡ đầu việc học',age:G.age(c)+35+Math.floor(Math.random()*15),main:'tri',tier:3,rel:40,why:'đỡ đầu việc học'});return 'Học trong thư phòng nhà ông. Sách quý, thầy giỏi, bạn học đàng hoàng. Cả nhà biết ơn.'+fx(c,{tri:R(6,10),eq:R(1,3),fame:R(2,4),cfame:1,over:1})}},
    {l:'Xin ông cấp sách, tự học ở nhà',f:c=>'Ông gửi sách quý. Học thiếu thầy nhưng ngày đêm cố gắng, người gầy rộc.'+fx(c,{tri:R(2,5),tam:2,suc:-2})},
    {l:'Cảm ơn nhưng cha mẹ không muốn nợ ân',f:c=>'Ông gật đầu, không giận, chỉ bảo tiếc. Con đứng sau cánh cửa, nghe hết.'+fx(c,{tam:-1})}]}),
V({id:'d631_quan_xe_sa_lay',t:'Xe quan sa bùn',age:[16,28],c:c=>c.tri>=45&&civil(c)&&!['thulai','nhadich','chu'].includes(c.job)&&['lang','phu'].includes(kind()),sea:['ha','thu','xuan'],
 x:c=>`Xe của một vị quan huyện sa bùn giữa đường làng sau trận mưa. Phu xe loay hoay, quan ngồi đợi trong xe. ${N(c)} đi ngang qua.`,
 o:c=>[{l:'Rủ vài người cùng đẩy xe lên',r:[{suc:0.4,eq:0.5,khau:0.2},DW(0.7,50)],y:c=>'Xe lên khỏi bùn. Quan hỏi tên và việc làm, khen có nghĩa khí.'+fx(c,{fame:R(3,6),eq:1,tam:4}),n:c=>'Xe vẫn lún, người lấm bùn khắp mình. Quan hơi ái ngại.'+fx(c,{suc:-3,fame:1})},
    {l:'Xin theo làm sai vặt trong nha môn',s:'Cơ hội vào cửa quan',r:[{tri:0.6,eq:0.5},DW(0.5,55)],y:c=>{G.setJob(c,'thulai');return 'Quan thấy nhanh nhẹn, biết chữ, nhận vào làm thư lại tập sự.'+fx(c,{fame:3,tam:6})},n:c=>'Quan bảo nha môn chưa thiếu người, nhưng ghi nhớ tên.'+fx(c,{fame:1})},
    {l:'Đứng xa nhìn',f:c=>'Phu xe hò nhau đẩy mãi mới lên được. Quan vén rèm nhìn một lượt, không dừng ở ai.'}]}),

/* ============ GIẢI CỨU, PHÁT HIỆN, MAY MẮN THEO VÙNG ============ */
V({id:'d631_bao_cat_thuong_doan',t:'Thương đoàn lạc trong bão cát',age:[18,55],c:c=>reg()==='tay'&&c.suc>=40,sea:['xuan','ha'],
 x:c=>`Gió cát nổi lên ngập trời suốt mấy ngày. Một thương đoàn mất phương hướng, lạc đàn lạc đà ở bìa ốc đảo nơi ${N(c)} ở.`,
 o:c=>[{l:'Dẫn họ về ốc đảo, chia nước và thức ăn',s:'Tốn nước quý',r:[{suc:0.4,eq:0.4,tri:0.4},DW(0.7,45)],y:c=>'Thương đoàn qua được bão. Chủ đoàn tặng vải, hương liệu và nhớ mãi ân tình.'+fx(c,{money:mr(8,16),fame:R(4,7),eq:1,tam:4}),n:c=>'Nước giếng vơi quá nhanh, cả làng thiếu nước mấy hôm.'+fx(c,{fame:R(3,5),suc:-4,tam:-2})},
    {l:'Chỉ đường cho họ đi tiếp',f:c=>'Chỉ cho họ lối men theo chân cồn. Trưởng đoàn dúi lại ít tiền rồi dắt lạc đà đi.'+fx(c,{money:mr(4,6),fame:1})},
    {l:'Đóng cửa trong nhà tránh bão',f:c=>'Cát rít ngoài vách suốt ba ngày. Có lúc nghe như có tiếng chuông lạc đà.'+fx(c,{tam:-1})}]}),
V({id:'d631_hang_duoc_lieu',t:'Hang đá có dược liệu quý',age:[18,55],sea:['xuan','ha'],c:c=>reg()==='nam'&&(['tieuphu','y','nong','hangrong','tho'].includes(c.job)||c.tri>=45),
 x:c=>`Lần theo suối vào rừng sâu, ${N(c)} tìm thấy một hang đá ẩm ướt. Trên vách mọc từng cụm nấm màu đỏ sẫm, lan rộng cả vách. Mùi hắc lạ.`,
 o:c=>[{l:'Hái cẩn thận, đem đến thầy thuốc xem',r:[{tri:0.5,eq:0.3,ky:0.4},DW(0.6,50)],y:c=>'Thầy thuốc xác nhận là linh chi rừng hiếm. Bán được món tiền lớn, lại được biết chỗ hái thêm lần sau.'+fx(c,{money:mr(25,50),fame:2,tam:8,sk:{ky:1}}),n:c=>'Nấm có độc nhẹ, hái xong bị buồn nôn mấy ngày. Đem bán chẳng ai mua.'+fx(c,{suc:-R(6,12),tam:-3})},
    {l:'Hái ít mang về cho nhà dùng',f:c=>chance(0.25)?'Hái lẫn mấy cây nấm độc, cả nhà đau bụng mấy hôm.'+fx(c,{suc:-4,tam:-2}):'Nhà có thêm thuốc bổ dùng mấy tháng.'+fx(c,{suc:2,tam:3})},
    {l:'Không dám động, sợ thần rừng',f:c=>'Lùi ra từng bước, vái ba vái trước cửa hang. Mùi hắc còn bám trên áo tới tối.'}]}),
VH({id:'d631_ngoc_trai',t:'Ngọc trong con trai',c:c=>coastal()&&['ngu','hangrong','tieunhi','khuanvac'].includes(c.job),sea:['ha','thu'],
 x:c=>`Mổ con trai biển cho bữa cơm, ${N(c)} chợt thấy một viên sáng loáng lăn ra. Tròn, óng, như ánh trăng.`,
 o:c=>[{l:'Mang đến thợ kim hoàn trong phố định giá',r:[{tri:0.5,eq:0.5},DW(0.65,50)],y:c=>'Quả là trân châu hiếm. Người mua trả giá cao.'+fx(c,{money:mr(30,80),tam:12,fame:1}),n:c=>'Chỉ là viên ngọc nhỏ, giá trị vừa phải.'+fx(c,{money:mr(4,8),tam:3})},
    {l:'Giữ làm của hồi môn / của để dành',f:c=>'Cất kỹ trong hộp gỗ. Có đồ phòng thân lúc hoạn nạn.'+fx(c,{purse:mr(10,20),tam:5})},
    {l:'Bán rẻ cho lái buôn đến thu mua gần đó',f:c=>'Lái buôn soi lên nắng rồi trả tiền rất nhanh. Nhanh quá nên cũng hơi ngờ.'+fx(c,{money:mr(10,20),tam:4})}]}),
VH({id:'d631_tang_sap_thom',t:'Tảng sáp thơm trôi dạt',c:c=>reg()==='dong'&&coastal(),sea:['ha','thu','dong'],
 x:c=>`Sau trận bão lớn, ${N(c)} đi dọc bãi nhặt đồ trôi dạt thì thấy một tảng sáp xám, mùi lạ vừa hôi vừa thơm khi cạy ra. Dân chài già bảo đây là thứ rất đắt.`,
 o:c=>[{l:'Mang đến thương nhân ngoại quốc hỏi giá',r:[{eq:0.5,khau:0.4,tri:0.3},DW(0.6,50)],y:c=>'Đúng là long diên hương. Thương nhân trả giá rất cao, còn mời lần sau mang hàng đến.'+fx(c,{money:mr(40,90),tam:10,fame:2}),n:c=>'Thương nhân biết người này không rành, ép giá thấp.'+fx(c,{money:mr(8,16),tam:-2})},
    {l:'Giữ lại cất kỹ, chờ người biết hàng',f:c=>chance(0.3)?'Cất mấy tháng thì sáp chảy nhão, mất mùi, chẳng ai mua.'+fx(c,{tam:-3}):'Cất mấy tháng, bán cho khách đến đúng giá.'+fx(c,{money:mr(20,40),tam:5})},
    {l:'Bán rẻ cho người quen trong làng',f:c=>'Tiền ít mà chắc, người quen nhớ cái tình.'+fx(c,{money:mr(5,10),fame:1})}]}),
V({id:'d631_ngua_hoang',t:'Đàn ngựa hoang ở thung lũng',age:[16,45],c:c=>['bac','tay'].includes(reg())&&c.vo>=40&&c.suc>=45,tier:[0,3],sea:['xuan','ha','thu'],
 x:c=>`Trên đường chăn thả, ${N(c)} thấy một đàn ngựa hoang gặm cỏ trong thung lũng. Con đầu đàn to khỏe, lông óng. Những con ngựa non tung tăng bên cạnh.`,
 o:c=>[{l:'Cùng người trong làng đặt bẫy dây bắt vài con non',s:'Rủi ro bị đá',r:[{vo:0.5,suc:0.3,ky:0.3},DW(0.55,55)],y:c=>'Bắt được hai con ngựa non khỏe mạnh. Thuần hóa vài tháng, đem nuôi hoặc bán.'+kho('ngua',R(1,2))+fx(c,{fame:R(2,4),tam:6}),n:c=>'Bị ngựa đá trúng ngực, bẫy hỏng.'+fx(c,{suc:-R(10,20)})},
    {l:'Chỉ ngắm, ghi nhớ chỗ để đi cùng đoàn khi khác',f:c=>'Bầy ngựa ngẩng lên nghe gió rồi phi qua sườn đồi. Đứng nhìn tới khi bụi lắng.'+fx(c,{tam:3})},
    {l:'Báo cho lái ngựa trong vùng, nhận tiền chỉ điểm',f:c=>'Lái ngựa đếm tiền, dặn chớ nói với ai. Tối ấy trong thung lũng có tiếng hí.'+fx(c,{money:mr(4,6)})}]}),
V({id:'d631_ban_hoc_lam_quan',t:'Bạn học cũ nay làm quan',age:[26,55],c:c=>c.tri>=55&&civil(c)&&!['thulai','nhadich','chu'].includes(c.job),tier:[0,3],
 x:c=>`Quan huyện mới đến nhậm chức, mặt quen quen. Ông cho gọi riêng ${N(c)} đến, hóa ra là bạn học cùng thầy đồ thuở nhỏ, nay đã thi đỗ làm quan.`,
 o:c=>[{l:'Nhắc chuyện cũ, nhờ giới thiệu việc nha môn',r:[{tri:0.5,eq:0.5},DW(0.6,50)],y:c=>{G.setJob(c,'thulai');return 'Quan nhớ tình cũ, cho vào làm thư lại. Tay nghề viết lách có chỗ dùng.'+fx(c,{fame:R(2,5),tam:6})},n:c=>'Quan vui vẻ hàn huyên, nhưng bảo hiện chưa có chỗ trống.'+fx(c,{fame:1,tam:2})},
    {l:'Chỉ ngồi uống chén rượu, không nhờ vả',f:c=>'Quan quý hơn vì không cầu cạnh. Từ đó thường ghé thăm.'+fx(c,{fame:R(2,4),eq:1,tam:4})},
    {l:'Từ chối khéo, bảo đã quen cảnh nhàn',f:c=>'Bạn cũ cười, rót trà, nhắc chuyện trốn học. Chuyện việc quan thì không nói nữa.'}]}),
V({id:'d631_ban_nho_cho_von',t:'Bạn thuở nhỏ cho vay vốn',age:[20,40],c:c=>['none','tieunhi','khuanvac','hau'].includes(c.job)&&c.eq>=45,tier:[0,1],
 x:c=>`Bạn thuở nhỏ của ${N(c)} nay đã làm ăn khấm khá ở chợ huyện, về thăm làng. Thấy bạn còn vất vả, anh ta muốn cho vay chút vốn để buôn gánh bán bưng.`,
 o:c=>[{l:'Nhận vốn, đi buôn nhỏ',r:[{eq:0.5,tri:0.4,duyen:0.2},DW(0.6,50)],y:c=>{G.setJob(c,'hangrong');return 'Bắt đầu với gánh hàng nhỏ, đi từng chợ. Bạn chỉ cách mặc cả, lấy hàng.'+fx(c,{money:mr(4,6),m:3,tam:8,eq:1})},n:c=>{G.setJob(c,'hangrong');return 'Buôn bán thua lỗ vài tháng đầu, nhưng học được nghề. Trả nợ bạn dần dần.'+fx(c,{money:-mr(1,2),m:2,tam:-2})}},
    {l:'Xin bạn giới thiệu việc khác',f:c=>'Bạn giới thiệu chỗ làm khác, vừa sức.'+fx(c,{tam:3,eq:1})},
    {l:'Không muốn mắc nợ bạn, từ chối',f:c=>'Không mắc nợ ai, lòng thanh thản.'+fx(c,{tam:4})}]}),
V({id:'d631_sach_co_trong_ruong',t:'Cuốn sách cổ trong rương',age:[18,60],c:c=>c.tri>=45&&civil(c),tier:[1,5],
 x:c=>`Dọn nhà cũ, ${N(c)} tìm thấy trong chiếc rương mục của tổ tiên một cuốn sách chép tay đã ố vàng, chữ thảo khó đọc.`,
 o:c=>[{l:'Ngồi đọc từng trang, chép lại',s:'Mất nhiều tháng',r:[{tri:0.8,mi:0.2},DW(0.6,50)],y:c=>{busy(c,3);return 'Hóa ra là sổ tay kinh nghiệm của một vị tổ tiên làm quan, đầy ví dụ xử việc và nhận người.'+fx(c,{tri:R(3,5),sk:{muu:R(2,4)},m:2,tam:6})},n:c=>{busy(c,3);return 'Chữ khó đọc, sách mục nhiều trang. Chỉ đọc được một nửa.'+fx(c,{tri:1,tam:-1})}},
    {l:'Đem bán cho người sưu tầm sách cổ',f:c=>'Người sưu tầm trả giá khá.'+fx(c,{money:mr(8,16),tam:2})},
    {l:'Cất kỹ, truyền cho con cháu',f:c=>'Để lại một vật gia bảo nhỏ.'+fx(c,{cfame:1,tam:3})}]}),
V({id:'d631_tui_hang_roi',t:'Túi hàng rơi bên đường',age:[16,60],tier:[0,2],c:c=>wet()&&civil(c),
 x:c=>`Trên đường đi chợ, ${N(c)} thấy một túi vải căng phồng rơi bên lề, chắc từ xe hàng nào đó. Ngó quanh không thấy ai.`,
 o:c=>[{l:'Mang đến đình làng, nhờ lý trưởng tìm chủ',f:c=>chance(0.6)?'Chủ hàng tìm đến nhận, hậu tạ.'+fx(c,{money:mr(4,6),fame:R(2,4),tam:4}):'Mấy hôm không ai nhận. Lý trưởng giữ lại, chia thưởng chút ít.'+fx(c,{money:mr(4,6),fame:1})},
    {l:'Chờ ở đó một lúc xem có ai quay lại tìm',f:c=>chance(0.55)?'Một gã lái buôn hớt hải quay lại, mừng rỡ.'+fx(c,{money:mr(4,6),fame:R(2,4),tam:5}):'Chờ lâu mà không ai đến, bỏ lỡ phiên chợ.'+fx(c,{tam:-2})},
    {l:'Giữ lấy dùng, coi như của trời cho',f:c=>chance(0.3)?'Hàng bị người quen nhận ra, tiếng xấu đồn xa.'+fx(c,{fame:-6,tam:-6}):'Có thêm ít đồ dùng trong nhà.'+fx(c,{money:mr(4,6),fame:-1})}]}),
V({id:'d631_cuu_nguoi_trong_lu',t:'Cứu người trong cơn lũ',age:[18,50],c:c=>c.suc>=45&&disasterHere()&&wet(),
 x:c=>`Nước lũ dâng cao đột ngột ban đêm. Có tiếng kêu cứu từ mái nhà bên kia, một gia đình bị cô lập giữa dòng nước chảy xiết.`,
 o:c=>[{l:'Lấy thuyền nhỏ hoặc mảng tre chèo ra cứu',s:'Rất nguy hiểm',r:[{suc:0.5,vo:0.4,ky:0.2},DW(0.6,55)],y:c=>'Cứu được cả nhà ra khỏi mái nhà, đưa vào nơi cao ráo. Cả vùng truyền tai nhau câu chuyện.'+fx(c,{fame:R(10,18),cfame:3,tam:8,suc:-4}),n:c=>'Cứu được hai người, rồi kiệt sức, phải bám vào cây giữa nước đến sáng.'+fx(c,{fame:R(4,8),suc:-R(12,24)}),nn:c=>chance(0.3)?'Thuyền lật giữa dòng, nước cuốn đi.'+fx(c,{suc:-R(40,60),lethal:1}):'Thuyền lật, được vớt lên khi gần ngất.'+fx(c,{suc:-R(25,40),hpMax:-R(2,4)})},
    {l:'Kêu gọi dân làng cùng bắc cầu tre đưa họ sang',r:[{khau:0.5,eq:0.5},DW(0.6,50)],y:c=>'Cả xóm chung tay, đưa được cả nhà sang an toàn.'+fx(c,{fame:R(5,9),cfame:2,eq:1,tam:5}),n:c=>'Cầu tre bị nước cuốn đi, đành chờ nước rút.'+fx(c,{tam:-4})},
    {l:'Chạy lên cao tìm người có thuyền',f:c=>'Người có thuyền đi cứu; thân mình không dám liều.'+fx(c,{fame:R(1,2),tam:-2})}]}),

/* ============ CHIẾN BINH: cơ duyên làm nên chiến công ============ */
V({id:'d631_chi_huy_nhan_tai',t:'Chỉ huy để mắt đến',job:['quan_ngu'],age:[17,45],c:c=>c.lv<=2&&c.vo>=60,
 x:c=>`Trong buổi thao luyện, ${N(c)} khiến cả đội phải trầm trồ bởi thế đao chuẩn xác và nhanh. Thiên hộ đứng trên đài cao nhìn xuống, hỏi tên.`,
 o:c=>[{l:'Xin thử sức trong cuộc tỷ thí trước ba quân',s:'Được hay thua đều gây tiếng',r:[{vo:0.8,suc:0.3},DW(0.6,60)],y:c=>'Thắng liền ba người. Thiên hộ ghi tên vào danh sách tiến cử.'+fx(c,{merit:R(40,70),fame:R(4,8),vo:1,tam:7}),n:c=>'Thua sát nút, nhưng thái độ khiêm tốn khiến thiên hộ ghi nhớ.'+fx(c,{merit:R(10,20),fame:2,suc:-4})},
    {l:'Xin làm người dạy cho đội',f:c=>'Thiên hộ cho thử. Đội nhờ đó tiến bộ, danh tiếng được lan.'+fx(c,{merit:R(15,30),fame:R(2,4),eq:1})},
    {l:'Khiêm nhường nhận lời khen rồi trở về hàng',f:c=>'Thiên hộ bảo thư lại ghi tên xuống. Đồng đội huých khuỷu tay trêu cả buổi.'+fx(c,{merit:R(5,10),tam:2})}]}),
V({id:'d631_lao_tuong_truyen_phap',t:'Lão tướng nghỉ hưu truyền binh pháp',job:['quan_ngu'],age:[20,50],c:c=>c.lv>=1&&c.tri>=50&&!tense(),
 x:c=>`Doanh trại có vị lão tướng đã về hưu, nay làm quân sư danh dự. Ông để ý ${N(c)} ham đọc sách binh thư, bèn mời tới nhà chơi, đem cuốn binh pháp tâm huyết ra giảng.`,
 o:c=>[{l:'Xin ở lại học mỗi tối trong nửa năm',s:'Mất nhiều tối, có thể tiến xa',r:[{tri:0.7,vo:0.2},DW(0.6,50)],y:c=>{busy(c,2);return 'Đọc hết, hiểu thấu cách bài binh bố trận. Ông còn viết thư giới thiệu với tướng trong triều.'+fx(c,{tri:R(3,5),sk:{muu:R(3,6)},merit:R(25,45),fame:R(3,5),m:3})},n:c=>{busy(c,2);return 'Lý thuyết nhiều, chưa thấm hết. Dù vậy ông cũng đánh giá cao sự chịu khó.'+fx(c,{tri:1,sk:{muu:1},merit:R(5,10)})}},
    {l:'Mượn sách về tự đọc',f:c=>'Tự đọc, lĩnh hội được một phần.'+fx(c,{tri:1,sk:{muu:1},merit:R(3,6)})},
    {l:'Cảm ơn ông, xin không đến vì còn nhiều việc quân',f:c=>'Lão tướng phẩy tay bảo việc quân là trước. Cuốn binh pháp lại cất vào tráp.'}]}),
V({id:'d631_cuu_tuong_bi_thuong',t:'Cứu sĩ quan bị thương',job:['quan_ngu'],age:[17,50],c:c=>tense()||!!S().war,pcd:120,
 x:c=>`Trong lúc giao tranh, một sĩ quan cấp cao trúng tên, ngã xuống ngay trước mặt ${N(c)}. Quân địch đang áp tới, người xung quanh đều đã tản.`,
 o:c=>[{l:'Xông ra cõng sĩ quan về trận',s:'Cực kỳ nguy hiểm',r:[{vo:0.5,suc:0.5},DW(0.5,60)],y:c=>'Cõng được về doanh. Sĩ quan hồi sức, ghi công đầu và đề nghị thăng cấp.'+fx(c,{merit:R(60,100),fame:R(8,14),tam:8,suc:-8}),n:c=>'Bị trúng tên vào vai khi chạy, nhưng vẫn kéo được người về.'+fx(c,{merit:R(30,50),fame:R(4,8),suc:-R(15,28)}),nn:c=>chance(0.3)?'Bị chém từ phía sau, ngã gục cạnh người mình định cứu.'+fx(c,{suc:-R(40,60),lethal:1}):'Bị chém trọng thương, được đồng đội cứu ngược lại.'+fx(c,{suc:-R(30,45),hpMax:-R(3,6)})},
    {l:'Gọi đồng đội cùng yểm trợ rồi kéo về',r:[{khau:0.4,eq:0.5,vo:0.3},DW(0.65,50)],y:c=>'Phối hợp nhịp nhàng, kéo được người về với ít thương vong. Công chia cho cả toán.'+fx(c,{merit:R(30,50),fame:R(3,6),eq:1}),n:c=>'Đồng đội không kịp phản ứng, sĩ quan nằm lại. Bị phạt vì chậm trễ.'+fx(c,{merit:-R(3,8),tam:-6})},
    {l:'Theo lệnh rút lui, giữ đội hình',f:c=>'Giữ nguyên tắc quân kỷ, nhưng lòng nặng trĩu.'+fx(c,{merit:R(2,5),tam:-4})}]}),

/* ============ GIA TỘC: những chuyện lâu mới gặp một lần ============ */
V({id:'d631_su_gia_tuyen_duong',u:'clan',cyc:[20,40],t:'Sứ giả tuyên dương gia đình hiếu nghĩa',head:1,fame:60,age:[30,80],c:c=>wet(),tier:[1,6],
 x:c=>`Sứ giả của huyện đến thăm các nhà trong vùng, lập sổ gia đình hiếu nghĩa. Nghe tiếng, ông ghé nhà ${N(c)}, hỏi han về nếp nhà.`,
 o:c=>[{l:'Mời ông vào nhà, trò chuyện về nếp nhà',r:[{eq:0.5,tri:0.4,khau:0.3},DW(0.6,55)],y:c=>'Ông ghi tên vào sổ, tặng bức hoành phi "Hiếu nghĩa truyền gia". Cả vùng nghe tiếng.'+fx(c,{fame:R(6,12),cfame:R(4,8),hung:2,tam:6}),n:c=>'Ông nghe qua loa, ghi vào sổ ở hạng thường.'+fx(c,{fame:R(1,3)})},
    {l:'Biếu lễ để mong xếp hạng cao',gia:5,s:`Tốn khoảng ${fm(m(5))}`,c:()=>G.money()>=m(5),f:c=>chance(0.4)?'Sứ giả nhận lễ, ghi hạng cao. Nhưng người làng biết chuyện, xì xào.'+fx(c,{money:-m(5),fame:R(6,10),cfame:3,liem:-3}):'Sứ giả từ chối, bảo nhà tự có đức, không cần lễ. Tiếng liêm chính thêm vang.'+fx(c,{fame:R(4,7),cfame:2})},
    {l:'Khiêm tốn từ chối',f:c=>'Sứ giả gấp sổ, nói nhà này lại càng nên ghi. Cuối cùng vẫn viết thêm một dòng nhỏ.'+fx(c,{fame:R(1,2)})}]}),
V({id:'d631_thuong_nhan_ngoai_quoc',t:'Thương nhân ngoại quốc bán hương liệu',age:[22,60],c:c=>reg()==='dong'&&['cang','phu','kinh'].includes(kind())&&civil(c),tier:[1,5],sea:['ha','thu'],pcd:120,
 x:c=>`Một chiếc thuyền buôn xa cập bến. Chủ thuyền, râu tóc lạ, bày hương liệu và vải vóc ngoại quốc, bán rẻ để nhanh đi chuyến sau. ${N(c)} nghe tin tìm đến.`,
 o:c=>[{l:'Mua lượng lớn về trữ để bán lại',gia:10,s:`Tốn khoảng ${fm(m(10))}`,c:()=>G.money()>=m(10),r:[{eq:0.5,tri:0.5},DW(0.65,55)],y:c=>'Hàng chất lượng tốt, mua với giá thấp hơn chợ nhiều.'+fx(c,{money:-m(10),tam:4})+kho('huong',2),n:c=>'Hàng lẫn tạp chất, mua phải giá cao hơn dự tính.'+fx(c,{money:-m(10),tam:-3})+kho('huong',1)},
    {l:'Mua ít cho nhà dùng',gia:2,s:`Tốn khoảng ${fm(m(2))}`,c:()=>G.money()>=m(2),f:c=>'Nhà có thêm ít hương liệu lạ cho bàn thờ và Tết.'+fx(c,{money:-m(2),tam:4})},
    {l:'Chỉ xem hàng, hỏi chuyện thuyền buôn',f:c=>'Chủ thuyền kể nhiều chuyện về các nước.'+fx(c,{tri:1,tam:3})}]}),
V({id:'d631_thuyen_nuoc_ngoai_mac_can',t:'Thủy thủ ngoại quốc mắc cạn',age:[20,55],c:c=>coastal()&&civil(c)&&(c.eq>=40||c.tri>=50),sea:['ha','thu'],
 x:c=>`Một chiếc thuyền ngoại quốc mắc cạn ngoài cửa biển sau trận bão. Thủy thủ khua tay múa chân nhưng không ai hiểu họ nói gì. ${N(c)} được gọi ra giúp.`,
 o:c=>[{l:'Dùng cử chỉ, vẽ hình để hiểu nhu cầu',r:[{eq:0.5,tri:0.5,khau:0.3},DW(0.6,50)],y:c=>'Hiểu được họ cần gỗ vá thuyền và nước ngọt. Giúp xong, chủ thuyền biếu một túi hương liệu và hứa đón lại lần sau.'+fx(c,{money:mr(5,10),tri:1,fame:R(3,6),cfame:1,tam:6})+kho('huong',1),n:c=>'Hai bên hiểu lầm một lúc, rồi tìm được thông dịch viên bến. Giúp cũng không nhận nhiều ơn.'+fx(c,{fame:R(1,2),tam:-1})},
    {l:'Gọi người giỏi tiếng ngoại đến giúp',f:c=>'Thông dịch viên giải quyết xong. Người bến cảm ơn đã nhanh trí.'+fx(c,{fame:1})},
    {l:'Đứng xem như mọi người',f:c=>'Thủy thủ khua tay mỏi thì ngồi xuống cát. Chiều ấy quan sở tại mới tới.'}]}),
VH({id:'d631_mach_quang_sat',u:'clan',cyc:[28,50],t:'Vỉa quặng sắt trên đồi nhà',head:1,tier:[1,5],age:[30,75],c:c=>reg()==='bac'&&(kind()==='lang'||kind()==='bien'||kind()==='phu'),
 x:c=>`Sau trận mưa lớn, sườn đồi nhà ${N(c)} lở một mảng, lộ vỉa đất đỏ sẫm, nặng tay khác thường. Thợ rèn trong vùng nhìn là biết, bảo đây là quặng sắt.`,
 o:c=>[{l:'Báo huyện đường, xin phép khai thác theo luật',r:[{eq:0.5,khau:0.4,tri:0.3},DW(0.6,55)],y:c=>'Quan huyện cấp phép, nhà góp vốn và nhận phần lợi nhỏ lâu dài, danh vọng vang xa.'+fx(c,{money:mr(15,30),fame:R(6,12),cfame:3,hung:2,bonus:0.05}),n:c=>'Thủ tục kéo dài, quan sai người đến đo đạc, thu một phần đất mà không bồi thường rõ ràng.'+fx(c,{fame:1,tam:-4,money:-mr(2,5)})},
    {l:'Bán đất cho thợ rèn có giấy phép',f:c=>'Thương lượng được giá tốt.'+fx(c,{money:mr(20,40),tam:6})},
    {l:'Kín đáo khai thác không phép',s:'Rủi ro rất lớn',r:[{khau:0.3,eq:0.3,duyen:0.5},DW(0.35,55)],y:c=>'Khai được mấy tháng, kiếm một món lớn rồi đóng lại.'+fx(c,{money:mr(40,80),liem:-5,fame:-2}),n:c=>'Quan sai phát hiện, tịch thu cả quặng và phạt nặng.'+fx(c,{money:-mr(15,30),fame:-R(8,14),liem:-8,tam:-8})}]}),
V({id:'d631_goa_phu_hien_dat',u:'clan',cyc:[15,30],t:'Bà góa hiến mảnh ruộng',head:1,tier:[0,3],age:[28,75],c:c=>wet()&&F().own<12,
 x:c=>`Bà cụ góa trong xóm không con cháu, bệnh lâu ngày, nhờ nhà ${N(c)} chăm sóc cơm nước. Trước khi mất, bà gọi cả xóm làm chứng, để lại mảnh ruộng nhỏ cho nhà này.`,
 o:c=>[{l:'Nhận, lo hương khói cho bà',gia:1.5,s:`Tốn khoảng ${fm(m(1.5))}`,c:()=>G.money()>=m(1.5),f:c=>'Lo đám tang chu đáo, cả làng thấy việc đó đúng đạo lý.'+land(R(1,2))+fx(c,{money:-m(1.5),fame:R(3,6),cfame:1,tam:4})},
    {l:'Từ chối, bảo nhà chăm bà không vì ruộng',f:c=>'Làng càng quý hơn. Cuối cùng ruộng được giao cho chùa.'+fx(c,{fame:R(4,8),cfame:2,tam:3})},
    {l:'Nhận ruộng, nhưng chia một nửa cho họ hàng bên chồng bà',f:c=>'Hợp tình hợp lý, họ hàng bên kia cảm kích.'+land(1)+fx(c,{fame:R(2,4),eq:1})}]}),
/* ============ HỘI TÀI VÀ NGHỀ THỦ CÔNG ============ */
V({id:'d631_hoi_thi_vo',t:'Hội thi võ trong huyện',age:[16,35],c:c=>['bac','tay','trung'].includes(reg())&&c.vo>=55&&civil(c),sea:['xuan','thu'],tier:[0,4],pcd:150,u:'free',
 x:c=>`Huyện mở hội thi võ nghệ thường niên, giải thưởng là tiền và tiếng tăm. Người từ khắp nơi đổ về. ${N(c)} nghe lời bạn bè ghi danh.`,
 o:c=>[{l:'Ghi danh thi đấu',r:[{vo:0.8,suc:0.4},DW(0.45,60)],y:c=>'Vào đến vòng chung kết, thắng giòn giã. Được trao giải trước dân chúng, nhiều người tìm đến làm quen.'+fx(c,{fame:R(10,18),money:mr(5,10),vo:R(1,2),tam:8,eq:1}),n:c=>'Thua ở vòng trong nhưng học được nhiều từ đối thủ giỏi.'+fx(c,{vo:R(1,2),suc:-R(3,8),fame:1,tam:-1}),nn:c=>'Bị thương nặng khi đối thủ ra đòn quá tay.'+fx(c,{suc:-R(20,35),hpMax:-R(1,3),tam:-5})},
    {l:'Đứng xem và học các thế võ',f:c=>'Quan sát được nhiều chiêu, nhớ để về tập.'+fx(c,{vo:1,tri:1})},
    {l:'Ở nhà lo việc',f:c=>'Ở nhà làm thêm, kiếm được ít tiền.'+fx(c,{purse:m(0.5)})}]}),
V({id:'d631_hoi_thi_hat',t:'Hội thi hát dịp xuân',age:[14,40],c:c=>c.mi>=60,sea:['xuan','thu'],tier:[0,4],pcd:150,u:'free',
 x:c=>`Làng tổ chức hội thi hát đối đáp giữa các xóm. Giọng ${N(c)} trong và cao, được cả bạn bè lẫn người lớn khuyến khích ghi danh.`,
 o:c=>[{l:'Lên hát, đối đáp cùng các xóm khác',r:[{mi:0.7,khau:0.3,duyen:0.3},DW(0.5,55)],y:c=>'Cả sân đình lặng đi nghe, rồi tiếng khen vỡ òa. Nhận giải nhất, nhiều người đến làm quen.'+fx(c,{fame:R(6,12),mi:1,eq:1,tam:8,duyen:2}),n:c=>'Hát hay nhưng bị đối thủ đối khéo hơn. Về nhì, vẫn được khen.'+fx(c,{fame:R(2,4),tam:2})},
    {l:'Hát cùng các chị em trong đội, không tranh giải',f:c=>'Góp tiền may áo đội. Vui cả buổi, tình thân trong xóm thêm bền.'+fx(c,{tam:7,eq:1,money:-m(1)})},
    {l:'Ngại, đứng dưới xem',f:c=>'Bài nào cũng thuộc, hát khẽ trong miệng. Người trên sân khấu hát sai một câu.'}]}),
V({id:'d631_hoc_nghe_gom',t:'Thợ gốm cần học việc',age:[12,22],c:c=>reg()==='trung'&&civil(c)&&!['tho'].includes(c.job)&&(kind()==='lang'||kind()==='phu'||kind()==='kinh'),tier:[0,2],
 x:c=>`Lò gốm trong vùng nổi tiếng với men ngọc, đang cần người học việc nhồi đất, nhặt củi. Cha mẹ ${N(c)} đắn đo về chuyện này.`,
 o:c=>[{l:'Cho học việc một năm',s:'Cực nhọc nhưng có nghề',r:[{ky:0.5,suc:0.3,mi:0.2},DW(0.65,45)],y:c=>{busy(c,11);return 'Học cách nhồi đất, vuốt hình, đo lửa. Một năm sau tay nghề khá, biết men.'+fx(c,{m:R(8,14),sk:{ky:R(4,6)},mi:1,money:mr(4,6),tam:4})},n:c=>{busy(c,11);return 'Mấy lần nung hỏng, bị chủ lò mắng và trừ công.'+fx(c,{m:R(3,5),suc:-3,tam:-4})}},
    {l:'Cho đi học những ngày nghỉ',f:c=>'Tay dính men, áo dính đất. Cái bát đầu tiên méo xệch mà vẫn mang về khoe.'+fx(c,{m:2,sk:{ky:1}})},
    {l:'Không cho, nhà cần người làm ruộng',f:c=>'Con ra đồng như mọi ngày. Đi qua lò gốm thì bước chậm lại.'}]}),
V({id:'d631_tho_san_gia_day_lan',t:'Thợ săn già truyền kinh nghiệm',age:[14,30],job:['tieuphu'],c:c=>['nam','bac','trung'].includes(reg()),
 x:c=>`Trong rừng, ${N(c)} gặp một thợ săn già lưng còng, dẫn con chó vàng. Ông thấy ${N(c)} lần theo dấu thú, bèn chỉ vài chỗ sai.`,
 o:c=>[{l:'Xin ông dẫn đi cùng một mùa',r:[{vo:0.3,suc:0.3,ky:0.4},DW(0.65,50)],y:c=>{busy(c,3);return 'Ông chỉ cách nhận dấu chân, đoán hướng gió, lần ổ thú. Thạo rừng hơn hẳn.'+fx(c,{vo:R(1,3),m:R(5,8),sk:{ky:R(2,4)},money:mr(4,6),tam:4})},n:c=>{busy(c,3);return 'Ông bệnh giữa chừng, chỉ kịp dạy vài điều.'+fx(c,{m:2,vo:1})}},
    {l:'Mời ông bát rượu, xin vài lời khuyên',gia:0.5,f:c=>'Rượu ngon, chuyện hay, ông dặn vài mẹo vào rừng.'+fx(c,{m:1,tam:3,money:-m(0.5)})},
    {l:'Cảm ơn rồi tiếp tục việc mình',f:c=>'Ông gật đầu, huýt gọi con chó vàng rồi khuất sau lùm cây.'}]}),
V({id:'d631_chua_an_duong',t:'Sư già mời ở nhà tăng',age:[62,90],c:c=>wet(),tier:[0,5],u:'person',w:0.6,
 x:c=>`Trụ trì chùa gần nhà quen biết ${N(c)} từ lâu, nay thấy tuổi già sức yếu, ngỏ ý mời lên chùa ở nhờ một thời gian cho tĩnh dưỡng, ăn chay niệm Phật.`,
 o:c=>[{l:'Lên chùa tĩnh dưỡng đến hết mùa',s:'Xa nhà một thời gian',f:c=>{busy(c,5);return 'Sống bên tiếng chuông mõ. Tâm tĩnh, ăn ngủ điều độ, người khỏe ra.'+fx(c,{tam:R(10,18),suc:R(2,5)})}},
    {l:'Chỉ lên chùa những dịp lễ',f:c=>'Rằm với mồng một lên chùa, ăn bữa cơm chay, ngồi nghe kệ. Về nhà ngủ ngon.'+fx(c,{tam:R(3,6)})},
    {l:'Cảm ơn sư, ở nhà với con cháu',f:c=>'Sư chắp tay bảo nhà có con cháu quây quần cũng là một ngôi chùa.'+fx(c,{tam:2,eq:1})}]}),
V({id:'d631_thu_nguoi_xua',t:'Người xưa gửi thư',age:[26,55],c:c=>civil(c),tier:[0,5],u:'person',w:0.4,
 x:c=>`Một lá thư gửi đến nhà ${N(c)} từ người quen cũ, chữ viết nắn nót. Thư kể về cuộc sống nơi xa và hỏi thăm ân cần.`,
 o:c=>[{l:'Viết thư hồi âm dài, kể chuyện nhà',f:c=>'Thư qua lại vài lượt, mỗi lần gửi kèm ít quà quê. Hai bên giữ được tình bạn lâu dài.'+fx(c,{eq:1,tam:6,tri:1,money:-m(1)})},
    {l:'Gửi lời hỏi thăm qua người đưa tin',f:c=>'Biếu người đưa tin ít tiền nước.'+fx(c,{tam:3,money:-m(0.5)})},
    {l:'Đọc xong cất đi, không hồi âm',f:c=>'Lá thư nằm dưới đáy hòm. Thỉnh thoảng mở nắp hòm lại nhìn thấy nét chữ ấy.'+fx(c,{tam:-1})}]}),
]
});
